"""Digitize the changing arterial cross section and visible markings in registered imagery."""
import sys
import gzip
import json
import xml.etree.ElementTree as ET
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage
from avenue_markings import markings
from shapely.geometry import LineString
from geography import ROOT, DX, DZ, load, write
from road_paint import RoadImage

# Cross sections picked on the georeferenced image, relative to the OSM carriageway midpoint.
# Columns are south station, west curb, divider, east curb. Extra stations describe the gate junction flares.
SECTIONS=[
(-713,-19,-3,13),(-650,-17,-3,12),(-605,-16,-3,10),(-560,-16,-3,12),(-515,-17,-3,12),
(-490,-18,-3,12),(-470,-17,-2.8,12),(-425,-17,-2,12),(-380,-16,-1.9,12),
(-335,-16,-1.8,13),(-290,-16,-1.8,13),(-245,-16,-2,12),(-200,-16,-2.3,13),
(-155,-16,-1.1,12),(-110,-17,-.3,13),(-65,-24,-1.6,13),(-20,-22,0,14),
(13,-25,.6,16),(58,-22,-.3,16),(92,-24,.2,16),(111,-25,.5,17),(122,-28,.5,22),
(135,-28,.5,32),(148,-22,.8,23),(162,-19,1,13),(193,-17,1.1,11),(238,-16,.5,12),
(283,-17,.6,13),(328,-17,.2,14),(373,-15,.2,13),(418,-13,.6,12),(463,-14,.1,12),
(508,-12,.4,13),(553,-12,.4,13),(598,-12,.2,14),(643,-12,.4,14),(680,-12,.4,14),
(702,-13,.6,17),(723,-15,.2,16),(738,-15,0,16),(775,-24,-1,17)]
# No continuous median through these junction openings. Use real intersecting street geometry below them.
OPENINGS=[(-500,-482),(101,161),(723,748)]
def raw_ways():
    src=ET.fromstring(gzip.open(ROOT/'data/source.osm.gz').read())
    nodes={n.get('id'):((float(n.get('lon'))-116.304)*DX,(39.992-float(n.get('lat')))*DZ) for n in src.findall('node')}
    ways=[]
    for w in src.findall('way'):
        tags={e.get('k'):e.get('v') for e in w.findall('tag')}
        if not tags.get('highway') or tags.get('tunnel')=='yes':continue
        g=LineString([nodes[e.get('ref')] for e in w.findall('nd')])
        if g.bounds[2]>355 and g.bounds[0]<620:ways.append((w.get('id'),tags,g))
    return ways

def build(directory):
    metadata=load(directory/'metadata.json');source=metadata['source']
    image=RoadImage(directory/'imagery.jpg',metadata['extent'])
    stamp=str(source['SRC_DATE'])
    if source['SRC_DATE']!=20260111:
        print('Image date changed; recheck the January 2026 cross-sections and junction markings.')
    ways=raw_ways()
    carriageways=[g for _,t,g in ways if t['highway']=='primary' and t.get('name')=='中关村北大街']
    step=.25;stations=np.arange(-713.,775.1,step);offsets=np.arange(-40.,40.1,step)
    def middle(z):
        cross=LineString([(330,z),(610,z)])
        hits=[p.x for g in carriageways if (p:=g.intersection(cross)).geom_type=='Point' and not p.is_empty]
        return (min(hits)+max(hits))/2
    zz=np.arange(-715,781,5);mids=np.interp(stations,zz,[middle(z) for z in zz])
    off,z=np.meshgrid(offsets,stations);rgb=image.sample(off+mids[:,None],z)
    lum=rgb.mean(axis=2)
    spec=np.array(SECTIONS);guess=np.vstack([np.interp(stations,spec[:,0],spec[:,c]) for c in (1,2,3)])
    def sample_edge(initial,median):
        # Constrain the image trace to the observer-selected curb/median corridor.
        across=ndimage.gaussian_filter(lum,(5,1))
        score=across-(np.roll(across,5,axis=1)+np.roll(across,-5,axis=1))*.5 if median else np.abs(np.gradient(across,axis=1))
        prior=np.maximum(0,abs(off-initial[:,None])-.35)
        score=np.minimum(score,35)-prior*(5 if median else 3.5)
        score[abs(off-initial[:,None])>(1.7 if median else 2.6)]=-1e5
        prev=score[0];back=np.zeros(score.shape,'i1')
        for i in range(1,len(stations)):
            # Maximum lateral motion 0.25 m per 0.25 m station; discourage jumping between nearby paint edges.
            options=np.stack([np.roll(prev,1)-4,prev,np.roll(prev,-1)-4])
            choice=options.argmax(0);back[i]=choice-1;prev=score[i]+options.max(0)
        ix=np.empty(len(stations),'i4');ix[-1]=prev.argmax()
        for i in range(len(stations)-1,0,-1):ix[i-1]=ix[i]+back[i,ix[i]]
        return ndimage.gaussian_filter1d(offsets[ix],4)
    west,median,east=[sample_edge(row,i==1) for i,row in enumerate(guess)]
    west, east = (ndimage.gaussian_filter1d(edge, 13, mode="nearest") for edge in (west,east))
    selected=np.unique(np.r_[np.arange(0,len(stations),8),len(stations)-1])
    sections=np.stack([stations,mids+west,mids+median,mids+east],axis=1)[selected].round(2).tolist()
    corridor=LineString(np.c_[mids,stations]).buffer(32)
    sides=[]
    for wid,t,g in ways:
        if t['highway'] not in ('footway','cycleway','service','path') or t.get('bridge')=='yes':continue
        cut=g.intersection(corridor)
        for seg in getattr(cut,'geoms',[cut]):
            if seg.geom_type!='LineString' or seg.length<8:continue
            pts=np.array(seg.coords);dx,dz=np.ptp(pts,axis=0)
            if dz<dx*1.6 or seg.length<dz*.87:continue
            lateral=pts[:,0]-np.interp(pts[:,1],stations,mids)
            if abs(np.median(lateral))<12:continue
            sides.append(dict(id='way/'+wid,kind=t['highway'],points=pts.round(2).tolist()))
    from avenue_junction import junction
    detail=junction()
    outer=np.array(detail['verges'])
    detail['verges']=[[float(row[0]),round(float(mid+row[1]),2),round(float(mid+row[2]),2)] for row,mid in zip(outer,np.interp(outer[:,0],stations,mids))]
    obj=dict(junction=detail,source='Esri World Imagery',frame=load(directory/'metadata.json')['extent'],sections=sections,openings=OPENINGS,
             markings=markings(sections),sides=sides,sourceSections=SECTIONS,
             imageDate=f'{stamp[:4]}-{stamp[4:6]}-{stamp[6:]}',nativeResolutionM=source['SRC_RES'],providerAccuracyM=source['SRC_ACC'],imageProvider=source['NICE_NAME'],
             sourceRoads=['way/'+wid for wid,t,g in ways if t.get('name')=='中关村北大街' and t['highway']=='primary'],
             cityProject='https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html')
    write(ROOT/'data/zhongguancun-avenue.json',obj)
    print(len(obj['markings']),'reviewed marking modules;',len(sections),'render sections;',len(sides),'side paths')
if __name__=='__main__':build(Path(sys.argv[1]))
