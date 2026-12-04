"""Fetch reproducible, registered World Imagery windows for local feature interpretation."""
import argparse
import hashlib
import io
import json
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, urlopen

from PIL import Image

def build(directory):
    directory.mkdir(exist_ok=True,parents=True)
    west,north,step=116.289,39.999,.006
    size,cols,rows=1856,5,3
    service='https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export'
    def fetch(pair):
        row,col=pair;p=directory/f'{row}-{col}.jpg';x=west+col*step;y=north-row*step
        params=dict(bbox=','.join(f'{v:.8f}' for v in [x,y-step,x+step,y]),bboxSR=4326,imageSR=4326,size=f'{size},{size}',format='jpg',f='image')
        if not p.exists():
            req=Request(service+'?'+urlencode(params),headers={'User-Agent':'PKU-campus-map/1.0'})
            with urlopen(req,timeout=45) as response:raw=response.read()
            with Image.open(io.BytesIO(raw)) as tile:
                if tile.size!=(size,size):raise ValueError(p.name)
            tmp=p.with_suffix('.part');tmp.write_bytes(raw);tmp.replace(p)
        return row,col,p
    mosaic=Image.new('RGB',(cols*size,rows*size));tiles={}
    with ThreadPoolExecutor(max_workers=4) as pool:
        for row,col,p in pool.map(fetch,[(r,c) for r in range(rows) for c in range(cols)]):
            with Image.open(p) as tile:mosaic.paste(tile,(col*size,row*size))
            tiles[p.name]=hashlib.sha256(p.read_bytes()).hexdigest()
    mosaic.save(directory/'imagery.jpg',quality=96)
    meta={'extent':dict(xmin=west,xmax=west+cols*step,ymin=north-rows*step,ymax=north),
          'service':service,'sha256':tiles}
    query=urlencode(dict(geometry='116.3084,39.9849,116.3108,39.99855',geometryType='esriGeometryEnvelope',inSR=4326,
                         spatialRel='esriSpatialRelIntersects',outFields='SRC_DATE,SRC_RES,SRC_ACC,NICE_NAME,MinMapLevel,MaxMapLevel',returnGeometry='false',f='json'))
    with urlopen(service.rsplit('/',1)[0]+'/4/query?'+query,timeout=30) as response:sources=json.load(response)['features']
    meta['source']=max((r['attributes'] for r in sources),key=lambda r:r['MaxMapLevel'])
    (directory/'metadata.json').write_text(json.dumps(meta,indent=2)+'\n')
if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('output',type=Path)
    build(parser.parse_args().output)
