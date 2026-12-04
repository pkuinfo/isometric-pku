"""Metric sections of the Chengfu and Yiheyuan corridors in the registered orthophoto.

Columns after station are offsets from the local OSM axis in increasing x or z:
outside curb, two median edges and opposite curb. Equal inner edges denote paint.
"""
import numpy as np
from shapely.geometry import LineString, Polygon

PROFILES = [
  ('成府路','x', [
    (506,-16,-4.2,-3.2,7.2),(548,-15,-4.7,-3.3,5.0),(590,-13.4,-4.4,-2.7,4.8),
    (655,-13.7,-4.5,-2.7,4.6),(720,-13.0,-4.3,-2.5,5.0),(785,-13.2,-4.0,-2.0,5.5),
    (850,-13.2,-4.2,-2.3,5.5),(920,-13,-4.2,-2.2,5.6),(968,-13,-4,-2,6.1),(1008,-15,-4,-2,7)]),
  ('颐和园路','x', [
    (-1224,-13.0,-3,-3,3.8),(-1145,-13.2,-4,-4,3.7),(-1065,-12.8,-4.5,-4.5,3.4),
    (-975,-11.9,-3.4,-3.4,5.2),(-875,-11.1,-3.1,-3.1,6.1),(-820,-9.3,-1.3,-1.3,7.2),
    (-745,-6.2,1.8,1.8,10),(-670,-5.3,2.7,2.7,11),(-605,-4.6,3.5,3.5,12.4),
    (-545,-5.0,3.4,3.4,12.0),(-492,-6.8,2.7,2.7,12.8)]),
  ('颐和园路','z', [
    (-457,-10.3,-2.7,-2.7,5.0),(-405,-10.1,-2.5,-2.5,4.9),(-335,-9.6,-2.5,-2.5,4.0),
    (-260,-9.8,-2.4,-2.4,4.7),(-193,-10.4,-3.0,-3.0,4.5),(-117,-9.4,-2.7,-2.7,4.2),
    (-54,-9.2,-2.6,-2.6,4.9),(12,-9.8,-2.7,-2.7,5.1),(72,-10.5,-3.0,-3.0,5.5),
    (122,-11,-2.3,-2.3,6.3),(140,-11.5,-2.0,-2.0,8.6),(162,-13.5,-2.2,-2.2,12.2),
    (184,-16,-4.0,5.3,16.5),(214,-17.2,-5.1,7.7,18.7),(255,-18,-6.1,8.8,19.7),
    (295,-17.5,-5,8.5,19.5),(332,-17.1,-4.8,9.4,21),(420,-17.4,-5.1,8,21.0),
    (508,-18,-5.1,6.7,19.8),(585,-18.2,-5.6,7.2,20.8),(655,-18.0,-5.3,7.1,20.5),
    (725,-17.3,-5.2,7.2,20.4),(772,-17.8,-5.4,7.2,21)])]

def build(ways):
    results=[]
    for name,axis,ties in PROFILES:
        horizontal=axis=='x'
        matched=[(g,t) for g,t,_ in ways.values() if t.get('name')==name and t['highway'] in ('secondary','tertiary')]
        lines=[g for g,_ in matched]
        ties=np.array(ties);ss=np.r_[np.arange(ties[0,0],ties[-1,0],3.),ties[-1,0]]
        mm=[]
        for s in ss:
            cut=LineString([(s,-520),(s,220)]) if horizontal else LineString([(-550,s),(-372,s)])
            hits=[(p.y if horizontal else p.x) for g in lines if (p:=g.intersection(cut)).geom_type=='Point' and not p.is_empty]
            mm.append((min(hits)+max(hits))/2 if hits else np.nan)
        keep=np.isfinite(mm);mid=np.interp(ss,ss[keep],np.array(mm)[keep])
        # The east-west and north-south branches share one node at the northern bend.
        sections=np.stack([ss,*[mid+np.interp(ss,ties[:,0],ties[:,i]) for i in range(1,5)]],axis=-1).round(2)
        if name=='成府路':
            openings=[[550,565],[701,712],[810,829],[958,980]]
            crossings=[]; split=[[-1,509,1008],[1,510,1008]]
        elif horizontal:
            openings=[[-1075,-1064],[-983,-971],[-882,-870],[-776,-758],[-507,-492]]
            crossings=[-1071,-976,-876];split=[]
        else:
            openings=[[-457,-440],[-167,-149],[-45,-32],[120,138],[169,182],[265,288],[502,517],[753,768]]
            crossings=[269];split=[[-1,181,772],[1,189,772]]
        def coord(s,t):return (s,t) if horizontal else (t,s)
        banks=[LineString([coord(row[0],row[j]) for row in sections]) for j in (1,4)]
        envelope=Polygon(list(banks[0].coords)+list(banks[1].coords)[::-1]).buffer(0)
        divided_count=None
        if split:
            # Query only the carriageways inside this reconstructed corridor. The
            # same road name continues through other districts with different counts.
            lane_counts={int(t['lanes']) for g,t in matched if t.get('oneway')=='yes'
                         and t.get('lanes','').isdigit() and g.intersection(envelope).length>15}
            if len(lane_counts)!=1:
                raise ValueError(f'Review local divided carriageway counts for {name}: {lane_counts}')
            divided_count=lane_counts.pop()
        shoulder_openings=[[],[]];links=[]
        for ident,(g,tag,_) in ways.items():
            kind=tag['highway']
            if tag.get('bridge')=='yes' or tag.get('tunnel')=='yes' or tag.get('name') in ('中关村北大街',name):continue
            if kind not in ('service','residential','tertiary','secondary','unclassified','cycleway','footway'):continue
            if not g.intersects(envelope.buffer(3)):continue
            for side,bank in enumerate(banks):
                cut=bank.intersection(g.buffer(2.5 if kind in ('footway','cycleway') else 4.2))
                for piece in getattr(cut,'geoms',[cut]):
                    if piece.geom_type!='LineString' or piece.is_empty:continue
                    ax=0 if horizontal else 1
                    ss0,ss1=sorted([piece.coords[0][ax],piece.coords[-1][ax]])
                    if .2<ss1-ss0<20:shoulder_openings[side].append([round(ss0,1),round(ss1,1)])
            outside=g.intersection(envelope.buffer(48)).difference(envelope)
            for piece in getattr(outside,'geoms',[outside]):
                if piece.geom_type=='LineString' and piece.length>2:
                    links.append(dict(kind=kind,points=np.asarray(piece.coords).round(2).tolist()))
        results.append(dict(links=links,shoulderOpenings=shoulder_openings,name=name,axis=axis,sections=sections.tolist(),openings=openings,
                            crossingStations=crossings,dividedLanes=divided_count,dividedRuns=split))
    return results
