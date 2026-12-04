"""Fit the main arena to published dimensions before voxelization and LOD generation."""
import numpy as np
from shapely.geometry import MultiPoint

def calibrate(faces):
    glass=faces['pos'][faces['mat']==28].reshape(-1,3)
    dome=glass[glass[:,1]>24.7].astype(float)
    spring=dome[:,1].min()
    rise=dome[:,1].max()-spring
    rim=np.unique(dome[np.isclose(dome[:,1],spring,atol=.01)][:,[0,2]],axis=0)
    if len(rim)!=48 or not 3.7<rise<3.9:raise ValueError('Unexpected source dome')
    centre=rim.mean(0)
    variance,axes=np.linalg.eigh(np.cov(rim.T,bias=True)*2)
    radii=np.sqrt(variance)
    shell=faces['pos'][faces['mat']==43].reshape(-1,3)
    corners=np.array(MultiPoint(shell[:,[0,2]]).minimum_rotated_rectangle.exterior.coords)[:4]
    sides=corners[1:3]-corners[0:2];lengths=np.linalg.norm(sides,axis=1)
    frame=sides/lengths[:,None]
    targets=np.where(abs(frame[:,0])>abs(frame[:,1]),72.,93.6)
    # The outer shell follows the source bearing and the main hall's published
    # dimensions. Morph the roof transition so the central 24 m rim is circular.
    pts=faces['pos'].reshape(-1,3).astype(float)
    xy=pts[:,[0,2]]-centre
    outer=(xy@frame.T*(targets/lengths))@frame
    circular=(xy@axes*(12/radii))@axes.T
    radius=np.linalg.norm(circular,axis=1)
    blend=np.clip((radius-12)/18,0,1)
    blend=blend**2*(3-2*blend)
    fitted=circular+(outer-circular)*blend[:,None]
    pts[:,[0,2]]=centre+fitted
    y=pts[:,1]
    # Keep the fitted spring line at its prior elevation; the works record
    # supplies an eave height but no absolute elevation for the central ring.
    y+=np.interp(y,[0,14,20.6,spring],[0,0,1.3,0],left=0,right=0)
    def cap(r,h):
        sphere=(12**2+h*h)/(2*h)
        return np.sqrt(np.maximum(0,sphere*sphere-r*r))-(sphere-h)
    inside=(radius<12)&(y>=spring-.08)
    y[inside]+=cap(radius[inside],7)-cap(radius[inside],rise)
    faces['pos']=pts.reshape(-1,3,3)
