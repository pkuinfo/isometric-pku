"""Classify exposed land from World Imagery; export game material masks, not imagery."""
import json
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from shapely.ops import unary_union
from bake import ROOT, DETAIL, local

def build(image,metadata):
    scene=json.loads((ROOT/'art/scene.js').read_text().split('=',1)[1].strip().rstrip(';'))
    ox,oy=scene['screenOrigin']; dx,dy=scene['metersPerDegree']
    lon,lat=scene['originLonLat']; w,h=scene['width'],scene['height']
    shrink=3
    size=((w+shrink-1)//shrink,(h+shrink-1)//shrink)
    meta=json.loads(Path(metadata).read_bytes()); box=meta['extent']
    photo=Image.open(image).convert('RGB').filter(ImageFilter.GaussianBlur(1.5))
    def to_image(x,y):
        u=(x*shrink-ox)/(3*.7071067812);v=(y*shrink-oy)/(3*.3535533906)
        e=(v+u)/2;s=(v-u)/2
        return ((lon+e/dx-box['xmin'])*photo.width/(box['xmax']-box['xmin']),
                (box['ymax']-lat+s/dy)*photo.height/(box['ymax']-box['ymin']))
    a,b=to_image(0,0);c,d=to_image(1,0);e,f=to_image(0,1)
    obs=photo.transform(size,Image.Transform.AFFINE,(c-a,e-a,a,d-b,f-b,b),Image.Resampling.BILINEAR)
    rgb=np.asarray(obs).astype(float);red,green,blue=rgb.transpose(2,0,1)
    vegetation=(green>red*.99+2)&(green>blue*1.12+4)
    features=json.loads((ROOT/'data/campus.geojson').read_bytes())['features']
    def draw_geom(mask,geom,val):
        draw=ImageDraw.Draw(mask)
        def points(ring):
            return [((ox+3*.7071067812*(x-z))/shrink,(oy+3*.3535533906*(x+z))/shrink) for x,z in ring.coords]
        for poly in getattr(geom,'geoms',[geom]):
            if poly.geom_type!='Polygon':continue
            draw.polygon(points(poly.exterior),fill=val)
            for ring in poly.interiors:draw.polygon(points(ring),fill=0)
    land=Image.new('L',size)
    draw_geom(land,local(features[0]),255)
    for f in features:
        k=f['properties']['kind'];g=local(f)
        if k in ('water','sport','building','stream'):
            if k=='stream':g=g.buffer(2)
            draw_geom(land,g,0)
    for key,cls in [('vegetation',vegetation),('hardscape',~vegetation)]:
        arr=(cls*(np.asarray(land)>0)*255).astype('u1')
        alpha=Image.fromarray(arr).filter(ImageFilter.MedianFilter(3))
        out=Image.new('LA',size,(255,0));out.putalpha(alpha)
        out.save(DETAIL/('ground-'+key+'.png'),optimize=True)
if __name__=='__main__':build(*sys.argv[1:3])
