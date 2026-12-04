"""Drape continuous vector pavements and station-based markings on the campus terrain."""
from pathlib import Path
import sys,gzip
import numpy as np
from scipy import ndimage as nd
from shapely import constrained_delaunay_triangles,union_all
from shapely.geometry import box,LineString,Polygon,Point
from features import *
from ground import width
from carriageway import profiles
from bake import local
# Street-normal offsets of the outer curb edges picked on the registered orthophoto
# cross sections, metres from the midpoint of the paired map carriageways.
SECTIONS=[(0,-12,17),(45,-13,16),(165,-12,14),(285,-14,14),(405,-15,14),
          (525,-16,13),(645,-18,14),(765,-15,13),(885,-15,13),(1005,-14,14),
          (1125,-14,13),(1245,-17,12),(1365,-17,13),(1485,-16,13),(1605,-15,13),
          (1725,-15,13),(1845,-16,13),(1965,-16,14),(2085,-15,13),(2205,-22,13),
          (2325,-17,14),(3600,-13,14),(3680,-18,16),(3790,-25,18),(3900,-22,17)]
def build(cache):
    _,extent,artery,rows=collect(cache);dist,cent,norm,spacing,offsets,rgb=profiles(cache,rows)
    core=extent.union(artery.buffer(42));old=local(next(f for f in json.load(open(ROOT/'data/campus.geojson'))['features'] if f['id']=='map/extent'))
    usable=core.difference(old)
    western_survey=box(328,-713,616,775);main=artery.buffer(25)
    skip=western_survey.union(main)
    by_class={};junctions=[];bus=[]
    for ident,kind,t,g in rows:
        if kind!='road' or not g.intersects(usable):continue
        if t.get('name')=='中关村北大街' and t.get('highway')=='service':bus.append(g)
        if t.get('name') not in ('中关村北大街','中关村北大街辅路') and t['highway'] in ('primary','secondary','tertiary','unclassified','residential') and g.intersects(artery.buffer(4)):
            junctions.append(g.buffer(width(t)/2+3))
        if t.get('bridge') not in (None,'no'):continue
        hw=t['highway'];cls=1 if hw in ('motorway','trunk','primary','secondary','tertiary','unclassified','residential','service') else 2 if hw!='steps' else 3
        area=g if 'Polygon' in g.geom_type else g.buffer(width(t)/2,quad_segs=4)
        area=area.intersection(usable)
        if '中关村北大街' in t.get('name',''):area=area.difference(skip)
        if area.is_empty:continue
        by_class.setdefault(cls,[]).append(area)
    # Use a brightness gradient only close to the picked curb; shadows and vehicles cannot move a whole street.
    samples=np.array(SECTIONS);luminance=nd.gaussian_filter(rgb.astype('f4').mean(axis=2),(4,1))
    edges=np.abs(np.gradient(luminance,axis=1))
    def fit(col):
        prior=np.interp(dist,samples[:,0],samples[:,col]);error=np.abs(offsets[None,:]-prior[:,None])
        score=np.minimum(edges,27)-error*5;score[error>2.0]=-1e4
        return nd.gaussian_filter1d(offsets[score.argmax(axis=1)],5)
    west,east=fit(1),fit(2)
    # Both ends share the exact curb and median vertices of the existing avenue.
    surveyed=json.loads((ROOT/'data/zhongguancun-avenue.json').read_bytes())['sections']
    for z,left_x,median_x,right_x in [surveyed[0],surveyed[-1]]:
        k=2*int(np.argmin(abs(cent[::2,1]-z)))
        weight=np.clip(1-abs(dist-dist[k])/30,0,1)
        weight=weight*weight*(3-2*weight)
        cent+=weight[:,None]*(np.array([median_x,z])-cent[k])
        norm+=(np.array([1.,0.])-norm)*weight[:,None]
        norm/=np.linalg.norm(norm,axis=1)[:,None]
        west+=weight*(left_x-median_x-west[k])
        east+=weight*(right_x-median_x-east[k])
    busline=union_all(bus);junction=union_all(junctions)
    busdist=np.array([Point(p).distance(busline) for p in cent])
    has_bus=nd.median_filter((busdist<5.5).astype('u1'),size=9).astype(bool)
    med=np.where(has_bus,3.55,.65)
    opening=np.array([junction.covers(Point(p)) for p in cent])
    # The existing hand-registered western section has its own road/marking mesh.
    publish=(cent[:,1]<=surveyed[0][0])|(cent[:,1]>=surveyed[-1][0])
    active=~opening
    records=[];styles=[]
    def triangles(g,style):
        for poly in family(g,'Polygon'):
            if poly.area<.03:continue
            for face in constrained_delaunay_triangles(poly.segmentize(7)).geoms:
                coords=list(face.exterior.coords)[:3];records.append(coords);styles.append(style)
    # Merge coincident pavements and submit low-priority paths first.
    for cls in [2,3,1]:
        if cls in by_class:triangles(union_all(by_class[cls]),cls)
    def points(k,ofs):return cent[k]+norm[k]*ofs
    def ribbon(i,j,left,right,style):
        a=points(i,left[i]);b=points(j,left[j]);c=points(j,right[j]);d=points(i,right[i])
        records.extend(((a,b,c),(a,c,d)));styles.extend((style,style))
    N=len(cent);section_count=0
    def stroke(i,j,offset,half,style):ribbon(i,j,offset-half,offset+half,style)
    middle=np.zeros(N)
    nlanes=[]
    for curb,divider in ((west,-med),(east,med)):
        clear=np.abs(curb-divider)
        count=1+(clear>=6.5).astype(float)+(clear>=10.6).astype(float)
        # Suppress spurious extra lanes at isolated trees or curb notches.
        count=nd.median_filter(count,size=75,mode='nearest')
        nlanes.append(nd.gaussian_filter1d(count,12,mode='nearest'))

    for i in range(0,N-1,2):
        j=min(N-1,i+2)
        if not (publish[i] and publish[j]):continue
        ribbon(i,j,west,east,1);section_count+=1
        if not active[i]:continue
        if has_bus[i]:
            ribbon(i,j,-med,med,4)
            stroke(i,j,-med,.19,5);stroke(i,j,med,.19,5)
            if dist[i]%15<6:stroke(i,j,middle,.075,7)
        else:stroke(i,j,middle,.22,5)
        for idx,(curb,divider) in enumerate([(west,-med),(east,med)]):
            stroke(i,j,curb,.17,5)
            # OSM's divided carriageways have changing approach widths. Stripe within each carriageway.
            if dist[i]%15<6:
                for lane in (1,2):
                    if nlanes[idx][i]-lane<.24:continue
                    stripe=divider+(curb-divider)*lane/nlanes[idx]
                    stroke(i,j,stripe,.085,6)
    # 3x metre-grid (x,z) pairs + material. Triangle heights are sampled from the same terrain at runtime.
    rec=np.zeros((len(records),7),dtype='<i4')
    rec[:,:6]=np.rint(np.asarray(records).reshape(-1,6)*100);rec[:,6]=styles
    arrows=[]
    for ident,kind,t,g in rows:
        if kind!='road' or t.get('oneway') not in ('yes','-1') or not core.intersects(g) or g.geom_type!='LineString':continue
        for s in np.arange(35,g.length-6,90):
            p=g.interpolate(s);q=g.interpolate(s+2)
            if western_survey.covers(p) or not core.covers(p) or old.covers(p):continue
            dx,dz=q.x-p.x,q.y-p.y;length=np.hypot(dx,dz)
            if length<.1:continue
            sign=-1 if t['oneway']=='-1' else 1
            arrows.append([round(p.x,2),round(p.y,2),round(sign*dx/length,4),round(sign*dz/length,4)])
    write(OUT/'oneway.json',arrows)
    (OUT/'street-mesh.bin.gz').write_bytes(gzip.compress(rec.tobytes(),compresslevel=6,mtime=0))
    write(OUT/'street-sections.json',dict(frame='PKU local x,z metres',method='OSM paired lines; image-guided curb profiles; lane division and dash phase approximated',units='metres',roadId='中关村北大街',oldSurveyZ=[-713,775],sections=[
        [round(float(dist[i]),1),*np.round(cent[i],2),*np.round(norm[i],5),round(float(west[i]),2),round(float(east[i]),2),bool(has_bus[i]),bool(opening[i])] for i in range(0,N,4) if publish[i]],triangles=len(rec),newSpanPairs=section_count))
    print(len(rec),section_count)
if __name__=='__main__':build(Path(sys.argv[1]))
