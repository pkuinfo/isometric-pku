"""Render nearshore depth bands, water ripples and mapped paths at native tile resolution."""
import math
import numpy as np
from PIL import Image, ImageDraw
from bake import local
from bridge_layout import CHANNEL

def water_regions(features,scene):
    ox,oy=scene['screenOrigin']
    def project(x,z):return (ox+3*.7071067812*(x-z),oy+3*.3535533906*(x+z))
    bands=[]
    for feature in features:
        if feature['properties']['kind']!='water':continue
        geom=local(feature)
        if feature['id']=='relation/21716245':geom=geom.union(CHANNEL)
        for margin,shade in [(0,0),(.9,1),(2.8,2),(6.5,3),(12,4)]:
            part=geom if not margin else geom.buffer(-margin,quad_segs=3)
            for poly in getattr(part,'geoms',[part]):
                if poly.is_empty or poly.geom_type!='Polygon':continue
                rings=[[project(*p) for p in r.coords] for r in [poly.exterior,*poly.interiors]]
                xx,yy=zip(*rings[0])
                bands.append((shade,(min(xx),min(yy),max(xx),max(yy)),rings))
    return bands

def polygons(rows,l,t,side,px,select):
    mask=Image.new('L',(px,px))
    dr=ImageDraw.Draw(mask);scale=px/side
    for key,(x,y,r,b),rings in rows:
        if x>=l+side or r<=l or y>=t+side or b<=t:continue
        value=select(key)
        if value is None:continue
        for i,ring in enumerate(rings):
            dr.polygon([((a-l)*scale,(b-t)*scale) for a,b in ring],fill=value if i==0 else 0)
    return mask

def paint_water(base,bands,l,t,side):
    density=base.width/side
    # Each source water polygon has a narrow bank; water colours vary continuously
    # at the metre scale while polygon rings keep bridges and islands legible.
    mask=polygons(bands,l,t,side,base.width,lambda k:k+1)
    bbox=mask.getbbox()
    if not bbox:return
    crop=mask.crop(bbox);m=np.asarray(crop);h,w=m.shape
    palette=np.array([[0,0,0],[129,150,121],[106,139,119],[88,127,114],[77,119,112],[70,111,109]],dtype='int16')
    x=(np.arange(w,dtype='float32')[None,:]+bbox[0])/density+l
    y=(np.arange(h,dtype='float32')[:,None]+bbox[1])/density+t
    broad=np.sin(x*.12+y*.25)*2+np.sin(y*.73+np.sin(x*.085))*1.7
    crest=np.maximum(0,np.sin(y*3.2+.8*np.sin(x*.18)+.6*np.sin(x*.43)))**6
    streak=crest*np.maximum(0,np.sin(x*.63+y*.81))**3*11
    tint=np.rint(broad+streak).astype('int16')
    rgb=np.clip(palette[m]+tint[:,:,None],0,255).astype('uint8')
    base.paste(Image.fromarray(rgb),bbox[:2],crop.point(lambda p:255 if p else 0))
