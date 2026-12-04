"""Refine the east side-gate lawn from screened original GLO-30 cells and ground photons."""
import numpy as np
import rasterio
from shapely.geometry import Point
from scipy.interpolate import LinearNDInterpolator, NearestNDInterpolator
from scipy.ndimage import distance_transform_edt
from rasterio.features import rasterize
from affine import Affine

def refine(h,x,z,lawn,buildings,chm,laser,dem,datum,west,north,pixel,dx,dz):
    from shapely.ops import unary_union
    walls=unary_union([g for g in buildings if g.distance(lawn)<35])
    observations=[r for r in laser['dryGround']['observations'] if r['area']=='lawn']
    fit=[r for r in observations if r['role']=='fit']
    controls=[]; heights=[]
    with rasterio.open(dem) as ds:
        x0,z0,x1,z1=lawn.bounds
        r0,c0=ds.index(116.304+x0/dx,39.992-z0/dz);r1,c1=ds.index(116.304+x1/dx,39.992-z1/dz)
        for row in range(r0,r1+1):
            for col in range(c0,c1+1):
                lon,lat=ds.xy(row,col);px=(lon-116.304)*dx;pz=(39.992-lat)*dz;p=Point(px,pz)
                if not lawn.contains(p) or walls.distance(p)<18:continue
                j=round((pz-north)/pixel);i=round((px-west)/pixel)
                if (chm[j-15:j+16,i-15:i+16]>3).mean()>.20:continue
                controls.append([px,pz]);heights.append(float(ds.read(1,window=((row,row+1),(col,col+1)))[0,0]))
    pts=np.array(controls);hs=np.array(heights)
    if len(pts)<4 or len(fit)<2:raise ValueError('Insufficient lawn control')
    bias=np.median([hs[np.linalg.norm(pts-[r['x'],r['z']],axis=1).argmin()]-r['egm2008'] for r in fit])
    val=np.r_[hs-bias,[r['egm2008'] for r in fit]]-datum
    xy=np.vstack([pts,[[r['x'],r['z']] for r in fit]])
    step=x[0,1]-x[0,0]
    region=rasterize([(lawn,1)],out_shape=h.shape,transform=Affine(step,0,west-step/2,0,step,north-step/2)).astype(bool)
    sampled=LinearNDInterpolator(xy,val)(x[region],z[region])
    inner=np.isfinite(sampled);inside=np.zeros(h.shape,bool);inside[region]=inner
    nearest=NearestNDInterpolator(xy,val)
    sampled[~inner]=nearest(x[region][~inner],z[region][~inner])
    # Taper both at the property edge and beyond the observations' convex hull.
    blend=np.clip((distance_transform_edt(region)[region]*step-2)/16,0,1)
    blend*=np.clip(1-distance_transform_edt(~inside)[region]*step/24,0,1)
    h[region]+=blend*(sampled-h[region])
    return dict(feature='way/1009052048',datum='EGM2008',nativeDEM='Copernicus GLO-30',biasM=round(float(bias),3),
                demPoints=[[round(float(a),2),round(float(b),2),round(float(c),3)] for (a,b),c in zip(pts,hs)],
                laser=observations,modelRangeM=np.round([h[region].min()+datum,h[region].max()+datum],2).tolist())
