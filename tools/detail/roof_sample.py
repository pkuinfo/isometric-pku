"""Reduce a georeferenced World Imagery export to per-footprint colour evidence."""
from pathlib import Path
import hashlib,json,sys
import numpy as np
from PIL import Image,ImageDraw
from shapely.geometry import shape
from shapely import affinity
from bake import ROOT,write_json

def sample(image,metadata):
    im=Image.open(image).convert('RGB')
    meta=json.loads(Path(metadata).read_bytes())
    assert im.size==(meta['width'],meta['height'])
    b=meta['extent'];sx=im.width/(b['xmax']-b['xmin']);sy=-im.height/(b['ymax']-b['ymin'])
    rows={}
    for f in json.loads((ROOT/'data/campus.geojson').read_bytes())['features']:
        if f['properties']['kind']!='building':continue
        g=affinity.affine_transform(shape(f['geometry']),[sx,0,0,sy,-sx*b['xmin'],-sy*b['ymax']]).buffer(-2)
        if g.is_empty:continue
        x,y,r,s=map(int,g.bounds)
        if r<=x or s<=y or min(x,y)<0 or r>=im.width or s>=im.height:continue
        mask=Image.new('1',(r-x,s-y));d=ImageDraw.Draw(mask)
        for p in getattr(g,'geoms',[g]):
            d.polygon([(a-x,b-y) for a,b in p.exterior.coords],1)
            for hole in p.interiors:d.polygon([(a-x,b-y) for a,b in hole.coords],0)
        pixels=np.array(im.crop((x,y,r,s)))[np.asarray(mask)]
        if len(pixels)<12:continue
        v=pixels.astype(float);light=v.mean(axis=1)
        chosen=v[(v[:,1]<v[:,0]*1.15+8)&(light>np.percentile(light,27))&(light<np.percentile(light,91)+1)]
        if len(chosen)<8:continue
        rows[f['id']]={'rgb':np.rint(np.median(chosen,axis=0)).astype(int).tolist(),'pixels':len(chosen)}
    write_json(ROOT/'data/roof-samples.json',{'provider':'Esri World Imagery / imagery providers','extent':b,'imageSize':im.size,'sha256':hashlib.sha256(Path(image).read_bytes()).hexdigest(),'buildings':rows})
    print('Roof samples:',len(rows))
if __name__=='__main__':sample(*sys.argv[1:3])
