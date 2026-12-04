"""Build a repeatable city road backdrop from the OSM map API, in the campus metre grid."""
import argparse
import gzip
import json
import time
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

import numpy as np
from PIL import Image
from rasterio.features import rasterize
from affine import Affine
from scipy.ndimage import distance_transform_edt, gaussian_filter
from shapely.geometry import LineString, Polygon, box
from shapely.ops import unary_union
from bake import ROOT, local

# Grid covers the full all-campus camera and padding on all four sides.
BOUNDS=(-7500,-7650,8700,5850)
STEP=4
WIDTH={'motorway':15,'trunk':13,'primary':11,'secondary':9,'tertiary':7,'unclassified':6,
       'residential':5.5,'living_street':4.5,'service':4,'pedestrian':4,'cycleway':2.5,'footway':2.2,'path':1.8}
def tiles(cache):
    w,n,e,s=BOUNDS
    # Retain the original 4 × 4 tile indices and add one ring on every side.
    for i in range(-1,5):
        for j in range(-1,5):
            xx=[-4800+2700*k for k in (i,i+1)];zz=[-5400+2250*k for k in (j,j+1)]
            bbox=[116.304+xx[0]/85403.82,39.992-zz[1]/111034.48,116.304+xx[1]/85403.82,39.992-zz[0]/111034.48]
            file=cache/f'city-roads-{i}-{j}.osm.gz'
            if not file.exists():
                url='https://api.openstreetmap.org/api/0.6/map?bbox='+','.join(f'{v:.7f}' for v in bbox)
                req=urllib.request.Request(url,headers={'User-Agent':'IsometricCampusMap/1.0 (OSM educational map)'})
                with urllib.request.urlopen(req,timeout=65) as r:raw=r.read()
                ET.fromstring(raw)
                file.write_bytes(gzip.compress(raw,compresslevel=3));time.sleep(.4)
            yield file
def build(cache):
    w,n,e,s=BOUNDS;transform=Affine(STEP,0,w,0,STEP,n);dims=((s-n)//STEP,(e-w)//STEP)
    def mask(items):
        return rasterize(items,out_shape=dims,transform=transform,dtype='uint8')
    roads={};named=set()
    for file in tiles(cache):
        raw=ET.parse(gzip.open(file));coords={r.get('id'):((float(r.get('lon'))-116.304)*85403.82,(39.992-float(r.get('lat')))*111034.48) for r in raw.findall('node')}
        for way in raw.findall('way'):
            ident=way.get('id')
            if ident in roads:continue
            t={v.get('k'):v.get('v') for v in way.findall('tag')};hw=t.get('highway','').removesuffix('_link')
            if hw not in WIDTH or t.get('area')=='yes' or t.get('tunnel')=='yes':continue
            pts=[coords[r.get('ref')] for r in way.findall('nd') if r.get('ref') in coords]
            if len(pts)<2:continue
            line=LineString(pts)
            if not line.intersects(box(w,n,e,s)):continue
            name=t.get('name','')
            if name:named.add(name)
            minor=hw in ('service','cycleway','pedestrian','living_street','footway','path')
            roads[ident]=(line.buffer(WIDTH[hw]*.58,quad_segs=2),115 if minor else 175 if WIDTH[hw]<8 else 245)
    pku=json.loads((ROOT/'data/campus.geojson').read_bytes())['features']
    thu=json.loads((ROOT/'art/tsinghua/campus.geojson').read_bytes())['features']
    # Districts include satellite residential gardens beyond the main PKU gate.
    source=ET.parse(gzip.open(ROOT/'data/source.osm.gz'))
    nodes={r.get('id'):((float(r.get('lon'))-116.304)*85403.82,(39.992-float(r.get('lat')))*111034.48) for r in source.findall('node')}
    boundary=source.find("way[@id='1330709889']")
    main=Polygon([nodes[r.get('ref')] for r in boundary.findall('nd')])
    artery=[local(f).buffer(36) for f in thu if f['properties'].get('kind')=='road' and f['properties'].get('name')=='中关村北大街']
    core=unary_union([main]+[local(f) for f in pku if f['properties'].get('kind')=='district']+
                     [local(f) for f in thu if f['properties'].get('kind')=='campus']+artery)
    inside=mask([(core,1)])
    distance=distance_transform_edt(inside==0,sampling=STEP).astype('f4')
    strength=np.exp(-(np.maximum(distance-18,0)/420)**1.15)
    lines=mask(sorted(roads.values(),key=lambda r:r[1])).astype('f4')
    soft=gaussian_filter(lines,.45)*strength+(.25*lines+.75*gaussian_filter(lines,1.25))*(1-strength)
    # Keep major routes legible in remote neighbourhoods and dissolve the world perimeter.
    yy,xx=np.ogrid[:dims[0],:dims[1]]
    edge=np.minimum(np.minimum(yy,dims[0]-1-yy),np.minimum(xx,dims[1]-1-xx))*STEP
    feather=np.clip(edge/570,0,1);feather=feather**2*(3-2*feather)
    out=ROOT/'art/environment'
    img=np.stack([soft,(strength*255),feather*255],axis=2)
    texture=Image.fromarray(np.rint(img).astype('u1'))
    texture.save(out/'city-roads.webp',lossless=True,method=4)
    texture.resize((1200,1000),Image.Resampling.BOX).save(out/'city-preview.webp',lossless=True,method=4)
    # A ready-coloured raster for the fixed isometric view, behind its transparent tiles.
    strength=img[:,:,1]/255
    lines=(img[:,:,0]/255*(.69+.31*strength)*img[:,:,2]/255)
    rgb=np.array([231,229,214])-lines[:,:,None]*np.array([122,116,101])
    Image.fromarray(np.rint(rgb).astype('u1')).resize((1800,1500),Image.Resampling.LANCZOS).save(out/'city-pixel.webp',quality=88,method=5)
    (out/'city-extent.json').write_text(json.dumps({'bounds':BOUNDS,'step':STEP,'ways':len(roads)})+'\n')
    print(len(roads),'ways',len(named),'road names',core.area,'m² core',flush=True)
if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('cache',type=Path);build(parser.parse_args().cache)
