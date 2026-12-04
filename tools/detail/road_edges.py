"""Estimate widths only where both pavement edges recur in consecutive orthophoto profiles."""
import json

import numpy as np
from PIL import Image
from scipy import ndimage
from shapely.geometry import Polygon
from shapely.ops import unary_union

class PavementProfiles:
    def __init__(self,path,metadata):
        self.pixels=np.asarray(Image.open(path).convert('RGB'),dtype='f4')
        self.extent=json.loads(metadata.read_bytes())['extent']
        self.chm=None

    def sample(self,x,z):
        b=self.extent;h,w=self.pixels.shape[:2]
        px=(116.304+x/85403.82-b['xmin'])*w/(b['xmax']-b['xmin'])-.5
        py=(b['ymax']-39.992+z/111034.48)*h/(b['ymax']-b['ymin'])-.5
        return np.stack([ndimage.map_coordinates(self.pixels[:,:,i],[py,px],order=1,mode='constant',cval=np.nan) for i in range(3)],axis=-1)

    def fit(self,geom,width):
        if geom.geom_type!='LineString' or geom.length<12:return None,[]
        count=max(4,int(np.ceil(geom.length/3))+1)
        distances=np.linspace(0,geom.length,count)
        points=np.array([geom.interpolate(d).coords[0] for d in distances])
        direction=np.gradient(points,axis=0);norm=np.linalg.norm(direction,axis=1)
        if norm.min()<.05:return None,[]
        normals=np.stack([-direction[:,1],direction[:,0]],axis=1)/norm[:,None]
        step=.6;n=max(5,int(np.ceil(width*1.15/step)))
        offsets=np.arange(-n,n+1)*step
        coords=points[:,None,:]+normals[:,None,:]*offsets[None,:,None]
        rgb=self.sample(coords[:,:,0],coords[:,:,1])
        centre=np.median(rgb[:,n-1:n+2],axis=1)
        # Guard against shadow, crowns and roofs. Reject linear edges that appear on only one side.
        candidates=np.isfinite(centre).all(axis=1)&(centre.min(axis=1)>51)&(np.ptp(centre,axis=1)<49)
        dist=np.linalg.norm(rgb-centre[:,None,:],axis=2)
        def edge(sign):
            idx=n+sign*np.arange(1,n+1)
            strip=dist[:,idx];outer=np.minimum(strip[:,:-1],strip[:,1:])
            jumps=np.diff(np.c_[np.zeros(count),strip],axis=1)[:,:-1]
            hit=(outer>28)&(jumps>10)
            hit[:,np.arange(1,n)*step<max(.85,width*.23)]=False
            first=np.argmax(hit,axis=1)+1
            return np.where(hit.any(axis=1),(first-.35)*step,np.nan)
        left=edge(-1);right=edge(1)
        valid=candidates&np.isfinite(left+right)&(left+right>width*.6)&(left+right<width*1.75)&(abs(left-right)<width*.45)
        if self.chm is not None:
            chm,west,north,pixel=self.chm
            i=np.clip(((coords[:,:,1]-north)/pixel).astype(int),0,chm.shape[0]-1)
            j=np.clip(((coords[:,:,0]-west)/pixel).astype(int),0,chm.shape[1]-1)
            valid&=(np.max(chm[i,j][:,n-1:n+2],axis=1)<3)
        refined=np.zeros(count,bool)
        for k in range(1,count-1):
            ix=slice(k-1,k+2)
            if valid[ix].all() and np.ptp(left[ix])<=1.25 and np.ptp(right[ix])<=1.25:refined[ix]=True
        if not refined.any():return None,[]
        l=np.where(refined,left,width/2);r=np.where(refined,right,width/2)
        a=points-normals*l[:,None];b=points+normals*r[:,None]
        quads=[Polygon([a[i],a[i+1],b[i+1],b[i]]).buffer(0) for i in range(count-1)]
        edges=[[round(x,2),round(z,2),round(float(ll),2),round(float(rr),2)] for (x,z),ll,rr in zip(points[refined],l[refined],r[refined])]
        return unary_union(quads).union(geom.boundary.buffer(width/2,quad_segs=3)),edges
