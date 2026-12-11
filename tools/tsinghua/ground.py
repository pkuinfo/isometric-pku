"""Create the co-registered regional terrain, land cover and context road layers."""
from pathlib import Path
import json
import math
import numpy as np
import rasterio
from affine import Affine
from PIL import Image
from rasterio.enums import Resampling
from rasterio.features import rasterize
from rasterio.warp import reproject, transform_bounds
from rasterio.windows import from_bounds, Window
from scipy import ndimage as nd
from shapely.geometry import Polygon, box
from shapely import union_all
from features import BOUNDS, DX, DZ, OUT, ROOT, family, number, write
import sys
sys.path.insert(0,str(ROOT/'tools/detail'))
from bake import local

W,N,E,S=BOUNDS
PIX=1.5
SHAPE=(round((S-N)/PIX),round((E-W)/PIX))
STEP=12
GSHAPE=((S-N)//STEP+1,(E-W)//STEP+1)
def map_aff(step,centre=False):
    shift=step/2 if centre else 0
    return Affine(step/DX,0,116.304+(W-shift)/DX,0,-step/DZ,39.992-(N-shift)/DZ)
def stamp(rows,step=PIX,dims=SHAPE,centre=False):
    shift=step/2 if centre else 0
    return rasterize(rows,out_shape=dims,transform=Affine(step,0,W-shift,0,step,N-shift),dtype='uint8') if rows else np.zeros(dims,'u1')
def warp(path,step,dims,band=1,nearest=True,centre=False):
    aff=map_aff(step,centre);h,w=dims
    with rasterio.open(path) as ds:
        b=transform_bounds('EPSG:4326',ds.crs,*rasterio.transform.array_bounds(h,w,aff))
        win=from_bounds(*b,ds.transform).round_offsets()
        win=Window(win.col_off-2,win.row_off-2,int(win.width)+6,int(win.height)+6)
        src=ds.read(band,window=win,boundless=True,fill_value=0)
        out=np.zeros(dims,src.dtype if nearest else 'f4')
        reproject(src,out,src_transform=ds.window_transform(win),src_crs=ds.crs,dst_transform=aff,dst_crs='EPSG:4326',src_nodata=0,resampling=Resampling.nearest if nearest else Resampling.bilinear)
    return out
def width(t):
    lanes=number(t.get('lanes'))
    return number(t.get('width')) or (3.25*lanes+1 if lanes else {'motorway':13,'trunk':12,'primary':11,'secondary':9,'tertiary':7,'residential':5.5,'service':4.5,'cycleway':3,'steps':2.3,'footway':2,'path':1.8,'pedestrian':5}.get(t.get('highway'),4))
def context_roads(roads, intensity):
    # Precompute the outer road fade in metres, keeping the fragment shader to one fetch.
    half=(roads.shape[1]//2,roads.shape[0]//2)
    mask=np.asarray(Image.fromarray((roads>0).astype('u1')*255).resize(half,Image.Resampling.BOX),dtype='f4')
    core=np.asarray(Image.fromarray(intensity).resize(half,Image.Resampling.BILINEAR),dtype='f4')/255
    smooth=core*nd.gaussian_filter(mask,.65)+(1-core)*nd.gaussian_filter(mask,2.5)
    Image.fromarray(np.rint(smooth).astype('u1')).save(OUT/'outer-road-density.png')

def ground(cache,base,extent,artery,rows):
    pku=local(next(f for f in json.load(open(ROOT/'data/campus.geojson'))['features'] if f['id']=='map/extent'))
    core=extent.union(artery.buffer(40)).union(pku)
    lands=stamp([(core,255)])
    intensity=np.rint(255*np.exp(-nd.distance_transform_edt(lands==0,sampling=PIX)/125)).astype('u1')
    intensity[intensity<4]=0
    intensity[stamp([(pku,1)])!=0]=0
    road=[];water=[];green=[];build=[];zones=[];lakes=[];bridges=[];roadinfo=[]
    for ident,kind,t,g in rows:
        if kind=='road':
            hw=t['highway'];w=width(t)
            area=g.buffer(w/2,quad_segs=3) if 'LineString' in g.geom_type else g
            cls=1 if hw in ('motorway','trunk','primary','secondary','tertiary','unclassified','residential','service') else 3 if hw=='steps' else 2
            road.append((area,cls))
            if core.intersects(g):
                roadinfo.append(dict(id=ident,name=t.get('name'),type=hw,width=round(w,2),widthBasis='地图宽度' if t.get('width') else '车道数推算' if t.get('lanes') else '按道路类型估计',lanes=t.get('lanes'),oneway=t.get('oneway'),bridge=t.get('bridge')))
                if t.get('bridge') not in (None,'no') and (g.intersects(extent) or g.intersects(artery.buffer(36))):
                    for line in family(g,'LineString'):
                        if line.length>2:bridges.append(dict(id=ident,points=np.round(line.coords,2).tolist(),width=w,type=hw,raised=t.get('layer') in ('1','2') or hw in ('footway','cycleway','motorway','steps')))
        if kind in ('water','channel'):
            area=g.buffer((number(t.get('width')) or (9 if t.get('waterway') in ('river','canal') else 2))/2) if kind=='channel' else g
            water.append((area,2 if kind=='channel' else 1))
            if kind=='water' and area.area>300:lakes.append((ident,area))
        if kind in ('green','sport'):
            v=2 if t.get('natural')=='wood' or t.get('landuse')=='forest' else 1
            if kind=='sport':v=5 if t.get('leisure')=='track' else 6 if t.get('sport')=='tennis' else 7 if t.get('sport')=='basketball' else 4
            if 'LineString' in g.geom_type:g=g.buffer(2)
            green.append((g,v))
        if kind=='building':build.append((g,1))
        if kind=='zone' and g.area>12000:zones.append((ident,t['name'],g))
    avenues=json.loads((ROOT/'data/zhongguancun-avenue.json').read_bytes())['sections']
    l=[(x,z) for z,x,_,_ in avenues];r=[(x,z) for z,_,_,x in avenues]
    road.append((Polygon(l+r[::-1]),1))
    from fields import markings
    stripes=[]
    for ident,kind,t,g in rows:
        if kind=='sport':
            for line in markings(t,g,ident):
                for seg in family(line,'LineString'):
                    if seg.length>.5:stripes.append(np.round(seg.coords,2).tolist())
    write(OUT/'field-lines.json',stripes)
    roads,waters,greens,built=map(stamp,[sorted(road,key=lambda r:-r[1]),sorted(water,key=lambda r:-r[1]),sorted(green,key=lambda r:r[1]),build])
    p=PIX
    cover=warp('zip://'+str((base/'pku-sinolc-beijing.zip').resolve())+'!North_Beijing.tif',p,SHAPE)
    chm=warp(base/'pku-canopy-v2.tif',p,SHAPE)
    Image.fromarray(cover).save(OUT/'sinolc.webp',lossless=True,quality=100,method=6,exact=True)
    Image.fromarray(chm).save(OUT/'canopy.png')
    small=((S-N)//6,(E-W)//6)
    rgb=np.stack([warp(cache/'visual.tif',6,small,b) for b in (1,2,3)],axis=2)
    scl=warp(cache/'scl.tif',6,small)
    Image.fromarray(rgb).save(OUT/'sentinel-rgb.webp',lossless=True)
    Image.fromarray(scl).save(OUT/'sentinel-scl.png')
    scl_large=np.asarray(Image.fromarray(scl).resize((SHAPE[1],SHAPE[0]),Image.Resampling.NEAREST))
    evidence=np.zeros(SHAPE,'u1')
    evidence[(waters>0)&(cover==9)]=1;evidence[(waters>0)&(cover!=9)]=2
    evidence[(waters==0)&(cover==9)]=3;evidence[(waters==0)&(cover==9)&(scl_large==6)]=4
    Image.fromarray(evidence).save(OUT/'water-evidence.webp',lossless=True,quality=100,method=6,exact=True)
    Image.fromarray(np.stack([roads,waters,greens,intensity],axis=-1)).save(OUT/'geography.webp',lossless=True,quality=100,method=6,exact=True)
    context_roads(roads,intensity)
    # Distributed along a strict campus mask; a crown maximum is a candidate, not a surveyed stem.
    region=stamp([(extent,1)])!=0
    woody=(cover==2)|(scl_large==4)|(greens==1)|(greens==2)|(chm>=8)
    allowed=region&woody&(built==0)&(roads==0)&(waters==0)&(greens<4)&(intensity>220)
    maxima=(chm==nd.maximum_filter(chm,size=9))&(chm>=4)&allowed
    components,count=nd.label(maxima)
    trees=[]
    for j,i in nd.center_of_mass(maxima,components,range(1,count+1)):
        a,b=round(j),round(i)
        if not allowed[a,b]:continue
        x=W+(b+.5)*p;z=N+(a+.5)*p
        trees.append(['deciduous-garden-'+str((a+b)%2),round(x,1),round(z,1),round(min(2.9,chm[a,b]/8.5),3)])
    dem=[warp(base/f'pku-dem-{lat}.tif',STEP,GSHAPE,nearest=False,centre=True) for lat in (39,40)]
    heights=np.where(dem[0]>0,dem[0],dem[1]);assert np.all(heights>0)
    heights=nd.gaussian_filter(nd.percentile_filter(heights,20,size=7),1.4)-44.5
    lakelevels={}
    for ident,g in lakes:
        pixels=stamp([(g,1)],STEP,GSHAPE,True)>0
        if pixels.any():level=np.median(heights[pixels]);heights[pixels]=level;lakelevels[ident]=round(float(level+44.5),2)
    # Match the established western campus terrain along its published rectangle.
    old=json.loads((ROOT/'art/3d/geography.json').read_bytes());oldH=np.fromfile(ROOT/'art/3d/terrain.dat','<i2').reshape(old['rows'],old['cols'])/100
    jj,ii=np.indices(GSHAPE);x=W+ii*STEP;z=N+jj*STEP
    w,n,e,s=old['bounds'];dx=np.maximum(np.maximum(w-x,0),x-e);dz=np.maximum(np.maximum(n-z,0),z-s)
    factor=np.exp(-np.hypot(dx,dz)/38)
    seam=nd.map_coordinates(oldH,[(z-n)/old['step'],(x-w)/old['step']],order=1,mode='nearest')
    heights=(1-factor)*heights+factor*seam
    # Take the roofs' humps out of the surface model (building_pads.py).
    from building_pads import pad
    heights=pad(heights,dict(bounds=BOUNDS,step=STEP,rows=GSHAPE[0],cols=GSHAPE[1]),[g for g,_ in build],[g for g,v in water if v==1],old['bounds'])
    np.rint(heights*100).astype('<i2').tofile(OUT/'terrain.dat')
    ds=[('清华园',extent,'#a694c1')]
    palette=['#d6a66a','#91ac8e','#84aabb','#be9991','#c2b579','#8db9a7','#b399ba','#9ea3bb','#b2bb8e','#c79474','#8cb7b9']
    for ident,name,g in sorted(zones,key=lambda r:-r[2].area):
        if len(ds)>=12:break
        ds.append((name,g,palette[len(ds)-1]))
    zone=stamp([(g,idx) for idx,(_,g,_) in enumerate(ds,1)])
    outline=(nd.maximum_filter(zone,3)!=nd.minimum_filter(zone,3)).astype('u1')*255
    Image.fromarray(np.stack([zone,outline,built*255],axis=2)).save(OUT/'districts.png')
    Image.new('RGB',(1,1)).save(OUT/'sun-depth.png')
    labels=[]
    for j in range(12,GSHAPE[0]-12,18):
        for i in range(12,GSHAPE[1]-12,18):
            xx,zz=W+i*STEP,N+j*STEP
            if not region[int((zz-N)/PIX),int((xx-W)/PIX)]:continue
            # Label an actual crossing of an integer contour along a terrain edge.
            y0,y1=heights[j,i]+44.5,heights[j,i+1]+44.5
            for level in range(math.ceil(min(y0,y1)),math.floor(max(y0,y1))+1):
                if y1!=y0:labels.append([round(xx+(level-y0)*STEP/(y1-y0),2),zz,level])
    info=dict(bounds=BOUNDS,step=STEP,datum=44.5,cols=GSHAPE[1],rows=GSHAPE[0],labels=labels,laser=[],offsets={},trees=trees,lakeLevels=lakelevels,
              districts=[dict(name=name,bounds=list(g.bounds),center=list(g.representative_point().coords[0]),color=color) for name,g,color in ds])
    write(OUT/'geography.json',info);write(OUT/'bridges.json',bridges);write(OUT/'roads.json',roadinfo)
    return heights,cover
