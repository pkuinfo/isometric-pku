"""Compare WHU SinoLC-1, actual Sentinel water pixels, and mapped shorelines in one frame."""
import hashlib
import json
import sys
from pathlib import Path

import numpy as np
import rasterio
from PIL import Image
from rasterio.enums import Resampling
from rasterio.windows import from_bounds
from bake import ROOT,local
from geography import MAP,WEST,NORTH,EAST,SOUTH,PIXEL,DX,DZ,OUT,mask,load,write
from rasterio.transform import from_bounds as gridtransform
from rasterio.warp import reproject

def build(archive,vintage):
    with archive.open('rb') as f:
        if hashlib.file_digest(f,'md5').hexdigest()!='2f5cb24a4a588274b012a2487152771e':
            raise ValueError('SinoLC-1 Beijing archive does not match the published MD5')
    bounds=(116.304+WEST/DX,39.992-SOUTH/DZ,116.304+EAST/DX,39.992-NORTH/DZ)
    with rasterio.open('zip://'+str(archive.resolve())+'!North_Beijing.tif') as src:
        if src.crs.to_epsg()!=4326:raise ValueError('Review source coordinates')
        win=from_bounds(*bounds,src.transform).round_offsets()
        win=rasterio.windows.Window(win.col_off-2,win.row_off-2,int(win.width)+5,int(win.height)+5)
        crop=src.read(1,window=win)
        classes=np.zeros(MAP,dtype='uint8')
        reproject(crop,classes,src_transform=src.window_transform(win),src_crs=src.crs,
                  dst_transform=gridtransform(*bounds,MAP[1],MAP[0]),dst_crs='EPSG:4326',resampling=Resampling.nearest)
    with rasterio.open(vintage) as ds:year=int(next(ds.sample([(116.304,39.992)]))[0])
    Image.fromarray(classes).save(OUT/'sinolc.webp',lossless=True,quality=100,method=6,exact=True)
    original=np.asarray(Image.open(OUT/'geography.webp'))
    land=original[:,:,3]>0
    mapped=(original[:,:,1]>0)&land
    classified=(classes==9)&land
    s2=np.asarray(Image.open(OUT/'sentinel-water.png').resize((MAP[1],MAP[0]),Image.Resampling.NEAREST))>0
    scl=np.asarray(Image.open(OUT/'sentinel-scl.png').resize((MAP[1],MAP[0]),Image.Resampling.NEAREST))
    # Preserve the original mapped shoreline; flag agreement across the two satellite products.
    # Do not redraw small islands or thin waterways based on 10/20 m satellite pixels.
    evidence=np.zeros(MAP,'uint8')
    evidence[mapped&classified]=1;evidence[mapped&~classified]=2
    evidence[~mapped&classified]=3;evidence[~mapped&classified&s2]=4
    Image.fromarray(evidence).save(OUT/'water-evidence.webp',lossless=True,quality=100,method=6,exact=True)
    features=load(ROOT/'data/campus.geojson')['features']
    lakes=[]
    for f in features:
        if f['properties']['kind']!='water':continue
        g=local(f);area=mask([(g,1)])>0;neighbour=mask([(g.buffer(8),1)])>0
        inside=np.count_nonzero(area&classified);border=np.count_nonzero(neighbour&classified&~area)
        lakes.append(dict(id=f['id'],name=f['properties'].get('name') or f['id'],mapAreaM2=round(g.area),
           classifiedWaterFraction=round(inside/max(1,area.sum()),3),additionalWaterIn8mBandM2=round(border*PIXEL**2),
           sentinelWaterFraction=round(np.count_nonzero(s2&area)/max(1,area.sum()),3)))
    info=load(OUT/'geography.json');centres=info['trees']
    rows=[int((t[2]-NORTH)/PIXEL) for t in centres];cols=[int((t[1]-WEST)/PIXEL) for t in centres]
    canopy_agree=np.isin(classes[rows,cols],[2,3])
    # A time-separated classification is evidence, not a field count or a reason to silently remove trees.
    stats={'source':'https://doi.org/10.5281/zenodo.7709035','imageYearAtCampus':year,'gsdMetres':1,
           'archiveMD5':'2f5cb24a4a588274b012a2487152771e','treeCentresOnSinoWoodyCover':int(canopy_agree.sum()),
           'treeCentresOnSentinelVegetation':int((scl[rows,cols]==4).sum()),'treeCentres':len(centres),'classes':{str(k):int(((classes==k)&land).sum()) for k in np.unique(classes[land])},
           'lakes':lakes,'waterEvidenceM2':{str(k):round((evidence==k).sum()*PIXEL**2) for k in range(1,5)}}
    write(ROOT/'data/landcover-check.json',stats)
    print('Tree-centre agreement',int(canopy_agree.sum()),len(centres))
    print(next(r for r in lakes if r['id']=='relation/21716245'))
if __name__=='__main__':build(*map(Path,sys.argv[1:]))
