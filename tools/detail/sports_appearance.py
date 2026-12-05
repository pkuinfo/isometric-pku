"""Register discrete surface classes to mapped sports polygons, with no photo tiles in the app."""
import argparse
from functools import lru_cache
import json
from pathlib import Path

import numpy as np
from affine import Affine
from PIL import Image
from rasterio.features import rasterize
from scipy import ndimage
from bake import ROOT,local,write_json
from sports_refine import refine

# Palette indices are shared with orbit-geography and the offline atlas.
RED_TRACK,BLUE_TRACK,TURF,GREEN_COURT,RED_COURT,BLUE_COURT,PINK_COURT,BUFF,POOL,SAND,APRON=range(1,12)
BLUE_TRACKS={'relation/19720779','relation/20957464'}
# A winter cover or a temporary event platform can conceal the playing surface.
KNOWN_TURF={'way/226702532','way/1101754966','way/32954848','way/32954864','way/1341538866','way/1442584525'}
PALETTE=np.array([[0,0,0],[159,92,73],[83,110,158],[101,139,86],[104,138,116],
                  [172,111,89],[83,123,152],[175,133,153],[181,164,124],[99,164,164],[194,180,145],[133,130,121]],'u1')

@lru_cache(maxsize=10)
def tile(folder,row,col):
    return np.asarray(Image.open(folder/f'{row}-{col}.jpg').convert('RGB'))

def sample(x,z,grids):
    x,z=np.broadcast_arrays(x,z)
    rgb=np.zeros(x.shape+(3,),dtype='u1')
    for folder,west,north,size,nrows,ncols in grids:
        i=np.floor((116.304+x/85403.82-west)*size/.006).astype(int)
        j=np.floor((north-39.992+z/111034.48)*size/.006).astype(int)
        keys=(j//size)*100+i//size
        for key in np.unique(keys):
            row,col=divmod(int(key),100)
            if 0<=row<nrows and 0<=col<ncols:
                used=keys==key
                rgb[used]=tile(folder,row,col)[j[used]%size,i[used]%size]
    return rgb

def surface_classes(ident,t,geom,rgb,inside):
    sport=t.get('sport','');leisure=t.get('leisure','')
    if leisure=='swimming_pool':return POOL,'地图泳池边界'
    if '沙滩' in t.get('name',''):return SAND,'场地名称及影像'
    if leisure=='track' and geom.geom_type=='Polygon' and geom.interiors:
        return (BLUE_TRACK if ident in BLUE_TRACKS else RED_TRACK),'地图跑道环及影像配色'
    if ident in KNOWN_TURF or sport in ('soccer','football','futsal'):return TURF,'球场范围；草面纹理示意'
    if sport not in ('basketball','volleyball','tennis','handball','skateboard','multi','baseball') and ident!='way/880624092':
        return 0,'设施或复用边界，保留原地表'
    # Select only broad paint colours. Dark shadows, overhanging leaves and white
    # markings cannot set a local material. Fill those gaps from the same court.
    src=rgb.astype('f4')
    r,g,b=src.transpose(2,0,1)
    valid=inside & (src.mean(axis=2)>62) & (src.mean(axis=2)<208)
    colors=np.zeros(inside.shape,'u1')
    colors[valid & (g>r*1.08) & (g>b*1.05)]=GREEN_COURT
    colors[valid & (b>r*1.09) & (b>g*.98)]=BLUE_COURT
    colors[valid & (r>g*1.13) & (r>b*1.19)]=RED_COURT
    colors[valid & (r>g*1.08) & (b>g*1.02) & (r<b*1.6)]=PINK_COURT
    colors[valid & (r>g*1.03) & (r<g*1.14) & (g>b*1.17)]=BUFF
    # Remove isolated classes. The output is a cartographic classification at
    # 2 metre spacing, not a miniature copy of the source photograph.
    for k in range(GREEN_COURT,BUFF+1):
        islands,count=ndimage.label(colors==k)
        sizes=np.bincount(islands.ravel());small=sizes<4;small[0]=False
        colors[small[islands]]=0
    if np.count_nonzero(colors)<max(4,inside.sum()*.06):return 0,'影像遮挡或低饱和度，保留原地表'
    ii=ndimage.distance_transform_edt(colors==0,return_distances=False,return_indices=True)
    return colors[tuple(ii)],'配准影像约 2 米分区取色'

def build(grids, regions=('pku','thu')):
    report_path=ROOT/'data/sports-appearance.json'
    report=json.loads(report_path.read_bytes()) if len(regions)<2 and report_path.exists() else {}
    for folder,geojson in [('art/3d','data/campus.geojson'),('art/tsinghua','art/tsinghua/campus.geojson')]:
        if ('pku' if folder=='art/3d' else 'thu') not in regions:continue
        area=ROOT/folder
        w,n,e,s=json.loads((area/'geography.json').read_bytes())['bounds']
        width,height=round((e-w)/2),round((s-n)/2)
        result=np.zeros((height,width),'u1')
        fs=[(f,local(f)) for f in json.loads((ROOT/geojson).read_bytes())['features'] if f['properties']['kind']=='sport']
        def priority(pair):
            f,g=pair
            return (int(f['properties'].get('leisure')=='track' and g.geom_type=='Polygon' and bool(g.interiors)),-g.area)
        for f,geom in sorted(fs,key=priority):
            ident=f['id'];t=f['properties']
            record=report[ident]={'name':t.get('name') or t.get('sport') or t.get('leisure'),'geometry':geom.geom_type,'areaM2':round(geom.area)}
            if geom.area<3:
                record['basis']='线状标记；无面层';continue
            x0,z0,x1,z1=geom.bounds
            left=max(0,int(np.floor((x0-w)/2)));top=max(0,int(np.floor((z0-n)/2)))
            right=min(width,int(np.ceil((x1-w)/2)));bottom=min(height,int(np.ceil((z1-n)/2)))
            if left>=right or top>=bottom:
                record['basis']='范围外';continue
            crop=result[top:bottom,left:right];x=w+left*2;z=n+top*2
            inside=rasterize([(geom,1)],out_shape=crop.shape,transform=Affine(2,0,x,0,2,z)).astype(bool)
            rgb=sample(x+1+np.arange(crop.shape[1])[None,:]*2,z+1+np.arange(crop.shape[0])[:,None]*2,grids)
            classes,basis=surface_classes(ident,t,geom,rgb,inside)
            record['basis']=basis
            classes=np.broadcast_to(classes,crop.shape)
            mask=inside & (classes>0);crop[mask]=classes[mask]
            record['classes']=[int(v) for v in np.unique(classes[mask])]
            record['imagerySamples']=int(np.count_nonzero(inside & (rgb.max(axis=2)>0)))
        info=json.loads((area/'geography.json').read_bytes())
        info['sportsBounds']=[[round(v) for v in geom.bounds] for f,geom in fs if report[f['id']].get('classes')]
        write_json(area/'geography.json',info)
        refine(result,fs,w,n,report)   # turf infields, majority-smoothed courts
        Image.fromarray(result).save(area/'sports-cover.png',optimize=True)
    write_json(ROOT/'data/sports-appearance.json',report)

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('pku_tiles',type=Path);parser.add_argument('thu_tiles',type=Path)
    args=parser.parse_args()
    build([(args.thu_tiles,116.306,40.018,1536,6,6),(args.pku_tiles,116.289,39.999,1856,3,5)])
