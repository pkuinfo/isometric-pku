"""Construct a measured-footprint exterior when no detailed source mesh exists."""
import json,math
from functools import lru_cache
from pathlib import Path
import numpy as np
from PIL import Image
from shapely import constrained_delaunay_triangles
from shapely.geometry import Polygon,Point
from shapely.geometry.polygon import orient
from shapely.ops import nearest_points
from mesh_source import TRI,ROOT

@lru_cache
def evidence():return json.loads((ROOT/'data/roof-samples.json').read_bytes())['buildings']

@lru_cache
def window_palette(tile):
    im=Image.open(ROOT/'art/detail/material-atlas.png').convert('RGB');w,h=im.size
    left=tile%4*w//4; top=tile//4*h//4
    return np.asarray(im.crop((left,top,left+w//4,top+h//4)).resize((6,6),Image.Resampling.BOX))

def make_building(feature,geom,dest):
    p=feature['properties'];ident=feature['id']; h=p['height_m']
    academic=ident in ('relation/15596323','relation/11823279','way/866277616')
    home=p.get('building') in ('residential','apartments','dormitory','house')
    floors=int(float(p.get('building:levels') or max(1,round(h/3.35))))
    if ident=='relation/15596323':floors,h=5,23
    if ident=='relation/11823279':floors,h=6,24
    if ident=='way/866277616':floors,h=5,20
    base=np.array([161,157,147] if academic else [194,183,157]); tile=12 if academic else 13
    if p.get('building:colour')=='red':base=np.array([161,105,87])
    roof=evidence().get(ident,{}).get('rgb',[130,135,132])
    pitched=p.get('roof:shape') in ('hipped','gabled','pyramidal','hipped-and-gabled')
    eave=h-min(h*.20,3) if pitched else h
    tris=[]; colors=[]; mats=[]
    def tri(a,b,c,color,mat):
        tris.append((a,b,c));colors.append(color);mats.append(mat)
    def quad(a,b,c,d,color,mat):
        tri(a,b,c,color,mat);tri(a,c,d,color,mat)
    def lid(g,y,color,mat):
        for piece in constrained_delaunay_triangles(g).geoms:
            coords=list(piece.exterior.coords)[:3];tri(*[(a,y,b) for a,b in coords],color,mat)
    for poly in getattr(geom,'geoms',[geom]):
        poly=orient(poly,sign=1)
        rings=[poly.exterior,*poly.interiors]
        longest=max(math.dist(a,b) for a,b in zip(poly.exterior.coords,list(poly.exterior.coords)[1:]))
        door_made=False
        for ring in rings:
            for a,b in zip(ring.coords,list(ring.coords)[1:]):
                dx,dz=b[0]-a[0],b[1]-a[1];length=math.hypot(dx,dz)
                if length<.1:continue
                def P(u,y,n=0):
                    return a[0]+u*dx/length+n*dz/length,y,a[1]+u*dz/length-n*dx/length
                def panel(x,y,w,hh,off,col,mat):
                    quad(P(x,y,off),P(x+w,y,off),P(x+w,y+hh,off),P(x,y+hh,off),col,mat)
                panel(0,0,length,eave,0,base,203 if academic else 202)
                panel(0,0,length,.65,.10,base*.76,203)
                panel(0,eave-.36,length,.40,.18,base*1.08,203)
                if length<3:continue
                is_front=ring is rings[0] and not door_made and length>=longest*.90
                bays=max(1,round(length/(3.55 if academic else 3.12)))
                bay=length/bays
                if is_front:door_made=True
                for floor in range(floors):
                    rise=eave/floors
                    y=floor*rise+.85
                    if floor and (home or academic):panel(0,floor*rise-.16,length,.19,.14,base*.91,203)
                    for k in range(bays):
                        left=k*bay+bay*.18; w=bay*.62; wh=min(2,rise*.53)
                        door=is_front and floor==0 and k==bays//2
                        mat=15 if door else tile
                        if door:y=.05;wh=2.45
                        else:y=floor*rise+.85
                        panel(left-.13,y-.13,w+.26,wh+.26,.15,base*.79,203)
                        palette=window_palette(mat)
                        for ix in range(6):
                            for iy in range(6):
                                panel(left+w*ix/6,y+wh*(5-iy)/6,w/6,wh/6,.23,palette[iy,ix],200+mat)
                        panel(left-.17,y-.16,w+.34,.14,.36,base*1.04,203)
                        if door:
                            quad(P(left-.5,2.68,.1),P(left+w+.5,2.68,.1),P(left+w+.5,2.68,1.4),P(left-.5,2.68,1.4),base*1.05,203)
                            for stair in range(3):
                                advance=.55+stair*.33
                                quad(P(left-.35,.42-stair*.13,.1),P(left+w+.35,.42-stair*.13,.1),P(left+w+.35,.42-stair*.13,advance),P(left-.35,.42-stair*.13,advance),base,203)
        lid(poly,eave,roof,204 if pitched else 206)
        if pitched:
            inset=poly.buffer(-min(3.8,poly.area**.5*.12),join_style='mitre')
            if not inset.is_empty:
                for ring in rings:
                    for a,b in zip(ring.coords,list(ring.coords)[1:]):
                        ia=nearest_points(Point(a),inset.boundary)[1].coords[0]
                        ib=nearest_points(Point(b),inset.boundary)[1].coords[0]
                        quad((a[0],eave,a[1]),(b[0],eave,b[1]),(ib[0],h,ib[1]),(ia[0],h,ia[1]),roof,204)
                lid(inset,h,roof,204)
        else:
            inner=poly.buffer(-.32)
            if not inner.is_empty:lid(poly.difference(inner),h+.43,base*1.05,203)
    out=np.empty(len(tris),TRI)
    out['pos']=tris;out['tint']=np.clip(colors,0,255);out['mat']=mats;out.tofile(dest)
