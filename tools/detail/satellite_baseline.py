"""Clip Sentinel-2 L2A by georeferenced windows; preserve scene date and SCL on campus."""
import json
import sys
from pathlib import Path

import numpy as np
import rasterio
from affine import Affine
from PIL import Image
from rasterio.warp import transform_bounds,reproject,Resampling
from rasterio.windows import from_bounds
from bake import ROOT

def build(stac,item_id):
    scene=next(s for s in json.loads(stac.read_bytes())['features'] if s['id']==item_id)
    out=ROOT/'art/3d'
    info=json.loads((out/'geography.json').read_bytes());west,north,east,south=info['bounds']
    w,h=round((east-west)/4),round((south-north)/4)
    transform=Affine(4/85403.82,0,116.304+west/85403.82,0,-4/111034.48,39.992-north/111034.48)
    extent=rasterio.transform.array_bounds(h,w,transform)
    def band(key):
        url=scene['assets'][key]['href']
        with rasterio.open(url) as src:
            bounds=transform_bounds('EPSG:4326',src.crs,*extent)
            win=from_bounds(*bounds,src.transform).round_offsets()
            win=rasterio.windows.Window(win.col_off-2,win.row_off-2,int(win.width)+5,int(win.height)+5)
            data=src.read(window=win)
            projected=np.zeros((src.count,h,w),data.dtype)
            reproject(data,projected,src_transform=src.window_transform(win),src_crs=src.crs,
                      dst_transform=transform,dst_crs='EPSG:4326',resampling=Resampling.nearest)
            return projected
    with rasterio.Env(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR',GDAL_HTTP_TIMEOUT='25',GDAL_HTTP_MAX_RETRY='2'):
        visual=band('visual')
        scl=band('scl')[0]
    cover=Image.open(out/'geography.webp').resize((w,h),Image.Resampling.NEAREST)
    land=np.asarray(cover)[:,:,3]>0
    bad=np.isin(scl,[0,1,3,8,9,10,11])
    if (bad & land).sum()/land.sum()>.02:raise ValueError('Campus cloud/shadow threshold exceeded')
    Image.fromarray(np.moveaxis(visual,0,-1)).save(out/'sentinel-rgb.webp',lossless=True)
    # Preserve ESA scene labels as delivered. Native 20 m classes have no subpixel shore information.
    Image.fromarray(scl).save(out/'sentinel-scl.png')
    Image.fromarray(((scl==6)*255).astype('u1')).save(out/'sentinel-water.png')
    meta={'item':item_id,'datetime':scene['properties']['datetime'],'gsd_m':10,'scl_gsd_m':20,
          'campusCloudOrShadowFraction':round(float(bad[land].mean()),5),'assets':{k:scene['assets'][k]['href'] for k in ('visual','scl')},
          'source':'https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/'+item_id,
          'credit':'Contains modified Copernicus Sentinel data 2026'}
    (out/'satellite.json').write_text(json.dumps(meta,indent=2)+'\n')
    print(item_id,meta['campusCloudOrShadowFraction'])
if __name__=='__main__':build(Path(sys.argv[1]),sys.argv[2])
