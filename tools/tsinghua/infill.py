"""Fill gaps in volunteer footprints only where two city outlines and the current roof image agree."""
import numpy as np
from shapely import STRtree, contains_xy
from features import ROOT
from orthophoto import Orthophoto
import sys
sys.path.insert(0,str(ROOT/'tools/detail'))
from building_audit import footprints,compare
def add_city_footprints(rows,extent,cache,base):
    city,attrs,_=footprints(cache,'cmab')
    beijing=footprints(base,'bcl')
    obstacles=[g.buffer(2) if k=='road' and 'LineString' in g.geom_type else g for _,k,t,g in rows if k in ('road','water','channel','building','sport')]
    index=STRtree(obstacles);ortho=Orthophoto(cache/'imagery');added=[]
    for g,(ident,height,url) in zip(city,attrs):
        if not 70<g.area<12000 or not 3<height<100 or not extent.covers(g):continue
        if any(g.intersection(obstacles[j]).area/g.area>.06 for j in index.query(g,predicate='intersects')):continue
        other=compare(g,*beijing,'bcl')
        if other.get('bcl_iou',0)<.68:continue
        # Sample inside the polygon; reject dark canopy, lawns and empty geometries.
        w,n,e,s=g.bounds;x,z=np.meshgrid(np.arange(w+1,e,2),np.arange(n+1,s,2));inside=contains_xy(g,x,z)
        rgb=ortho.sample(x[inside],z[inside]).astype(float)
        if len(rgb)<12:continue
        roof=(rgb.mean(axis=1)>75)&(rgb[:,1]<rgb[:,0]*1.07+5)&(rgb[:,1]<rgb[:,2]*1.23+6)
        if roof.mean()<.72:continue
        added.append(('cmab/'+str(ident),'building',{'building':'yes','cityHeight':float(height),'cityUrl':url,'bclIoU':other['bcl_iou']},g))
    rows.extend(added)
