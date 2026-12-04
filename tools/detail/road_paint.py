"""Trace bright longitudinal paint only when repeatable along a registered motor road."""
import os
from pathlib import Path
import numpy as np
from scipy.ndimage import map_coordinates, binary_closing, label
from PIL import Image
from bake import ROOT
from geography import load,DX,DZ

class RoadImage:
    def __init__(self,path,meta):
        self.rgb=np.asarray(Image.open(path).convert('RGB'))
        self.b=meta
    def sample(self,x,z):
        b=self.b;h,w=self.rgb.shape[:2]
        col=(116.304+x/DX-b['xmin'])*w/(b['xmax']-b['xmin'])-.5
        row=(b['ymax']-39.992+z/DZ)*h/(b['ymax']-b['ymin'])-.5
        return np.stack([map_coordinates(self.rgb[:,:,i],[row,col],order=1,mode='constant') for i in range(3)],axis=-1).astype('f4')

def observed_stripes(ways,widths,clip):
    import json
    # The archive contains vectors only. Supply the georeferenced source used for the stored extraction.
    directory=os.environ.get('PKU_ROAD_IMAGERY')
    if not directory:
        path=ROOT/'data/road-image-markings.json'
        return load(path) if path.exists() else []
    path=Path(directory)
    image=RoadImage(path/'imagery.jpg',load(path/'metadata.json')['extent'])
    rows=[]
    for wid,(g,t,_) in ways.items():
        ident='way/'+wid
        if ident not in widths or t['highway'] not in ('residential','service','unclassified','tertiary','primary','secondary'):continue
        width=widths[ident][0]
        if width<4.3 or g.length<9 or t.get('bridge')=='yes':continue
        trimmed=g.intersection(clip)
        for seg in getattr(trimmed,'geoms',[trimmed]):
            if seg.geom_type!='LineString' or seg.length<9:continue
            stations=np.arange(0,seg.length,.65)
            if len(stations)<13:continue
            points=np.array([seg.interpolate(float(d)).coords[0] for d in stations])
            dirs=np.gradient(points,axis=0);dirs/=np.maximum(.01,np.linalg.norm(dirs,axis=1))[:,None]
            norms=np.stack([-dirs[:,1],dirs[:,0]],axis=1)
            offsets=np.arange(-min(width*.36,5),min(width*.36,5)+.1,.25)
            xy=points[:,None,:]+norms[:,None,:]*offsets[None,:,None]
            samples=image.sample(xy[:,:,0],xy[:,:,1]);lum=samples.mean(2)
            for j in range(4,len(offsets)-4):
                left=lum[:,j-4:j-2].mean(1);right=lum[:,j+3:j+5].mean(1)
                v=lum[:,j];yellow=(samples[:,j,0]-samples[:,j,2]>26)&(samples[:,j,1]-samples[:,j,2]>13)
                clear=(v>np.maximum(left,right)+17)&(v>85)&(abs(left-right)<27)&(np.minimum(left,right)>45)
                top=(v>=lum[:,j-1])&(v>lum[:,j+1])
                keep=clear & (top | (v>=np.maximum(lum[:,j-1],lum[:,j+1])-1.6))
                groups,n=label(binary_closing(keep,structure=np.ones(4)))
                for s in range(1,n+1):
                    idx=np.where(groups==s)[0]
                    if len(idx)<15 or keep[idx].mean()<.73:continue
                    if any(row['id']==ident and abs(row['offset']-offsets[j])<.85 and row['start']<stations[idx[-1]] and row['end']>stations[idx[0]] for row in rows):continue
                    pts=xy[idx[::2],j,:];rows.append(dict(id=ident,offset=round(float(offsets[j]),2),start=round(float(stations[idx[0]]),2),end=round(float(stations[idx[-1]]),2),width=.16,
                        color='#d9b65a' if yellow[idx].mean()>.7 else '#e5e1ce',points=pts.round(2).tolist()))
    (ROOT/'data/road-image-markings.json').write_text(json.dumps(rows,separators=(',',':'))+'\n')
    return rows
