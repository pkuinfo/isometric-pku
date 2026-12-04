"""Reconstruct the arterial cross-section on the normal to its map-aligned centreline."""
from pathlib import Path
import numpy as np
from scipy import ndimage as nd
from shapely import line_merge,union_all
from shapely.ops import nearest_points
from shapely.geometry import LineString
from orthophoto import Orthophoto
from features import *
def axis(rows):
    lines=line_merge(union_all([g for _,kind,t,g in rows if kind=='road' and t.get('name')=='中关村北大街' and t.get('highway')=='primary']))
    spans=sorted(family(lines,'LineString'),key=lambda x:-x.length)
    long=spans[0]
    if long.coords[0][1]>long.coords[-1][1]:long=LineString(list(long.coords)[::-1])
    opposite=union_all(spans[1:]);distance=np.arange(0,long.length+.5,1)
    result=[];spacings=[]
    for d in distance:
        p=long.interpolate(d);q=nearest_points(p,opposite)[1]
        result.append([(p.x+q.x)/2,(p.y+q.y)/2]);spacings.append(p.distance(q))
    centre=nd.gaussian_filter1d(np.array(result),3,axis=0,mode='nearest')
    direct=np.gradient(centre,axis=0);direct/=np.linalg.norm(direct,axis=1,keepdims=True)
    return distance,centre,np.column_stack([direct[:,1],-direct[:,0]]),np.array(spacings)
def profiles(cache,rows):
    dist,centre,norm,spacing=axis(rows);ofs=np.arange(-38,38.1,.36)
    coords=centre[:,None,:]+norm[:,None,:]*ofs[None,:,None]
    img=Orthophoto(cache/'imagery').sample(coords[:,:,0],coords[:,:,1])
    return dist,centre,norm,spacing,ofs,img
