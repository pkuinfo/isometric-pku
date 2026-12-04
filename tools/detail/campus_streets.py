"""Campus pavement edges, marked parking, stairs and map-recorded street furniture."""
from pathlib import Path
import numpy as np
from shapely.geometry import LineString, Point, Polygon
from shapely import STRtree
from geography import local, load, ROOT
from campus_surfaces import coords, lines, tags, number, DRIVE

# Rectified January image. Each entry describes one visible row in the long-axis
# frame of the mapped parking lot: longitudinal limits and transverse position
# are fractions of the surveyed OSM rectangle, relative to its centre.
PARKING_ROWS={
 '369335410':[(-.40,.38,-.26)],
 '467677789':[(-.30,.35,-.31),(-.40,.36,.0),(-.32,.40,.30)],
 '1101754976':[(-.41,.38,.22)],
 '1153752215':[(-.40,.30,.12)], '1153752216':[(-.43,.34,-.22)],
 '1160970983':[(-.42,.27,-.06)],
}
# Ground-level bike ranks identifiable in the image (other mapped sites may be covered).
RACKS={'1100981097','1151226553','1159153753'}

def build(features,ways,nodes,node_tags,root,campus,widths,bridge_ids):
    edges=load(ROOT/'data/road-edge-observations.json');detail={'edges':[],'stairs':[],'parking':[],'bikes':[],'fixtures':[]}
    roads=[]
    for f in features:
        if f['properties']['kind']!='road' or f['id'] not in widths:continue
        p=f['properties'];k=p.get('highway');g=local(f)
        if k not in DRIVE|{'footway','cycleway','pedestrian','path'} or p.get('bridge') or p.get('tunnel'):continue
        for l in lines(g):
            if l.length>1:roads.append((f['id'],l,widths[f['id']][0],k))
    tree=STRtree([r[1] for r in roads])
    for i,(key,g,width,k) in enumerate(roads):
        if k not in {'service','unclassified','residential','living_street'} or g.length<6:continue
        # A tonal seam at the asphalt boundary. Remove segments shared with any
        # joining road or walkway so side entrances and plazas remain open.
        for sign in (-1,1):
            for side in lines(g.offset_curve(sign*width*.5,quad_segs=4,join_style='round')):
                outline=side
                for j in tree.query(side.buffer(10)):
                    if i==j:continue
                    _,adj,w,_=roads[j]
                    if side.distance(adj)<=w/2+.25:
                        outline=outline.difference(adj.buffer(w/2+.25,quad_segs=3))
                for part in lines(outline):
                    if part.length>=3:detail['edges'].append(coords(part.simplify(.16)))
    # Where both banks were independently identified in the image, use the actual edge
    # for the stone curb; omit the nominal seam for those portions in the renderer.
    detail['observedEdges']=[]
    for key,obs in edges.items():
        if not key.startswith('way/') or key[4:] not in ways:continue
        g,t,_=ways[key[4:]]
        if t['highway'] not in ('residential','service','unclassified'):continue
        for sign in (-1,1):
            run=[]
            for x,z,a,b in obs:
                d=g.project(Point(x,z));a0=g.interpolate(max(0,d-1));b0=g.interpolate(min(g.length,d+1))
                v=np.array([a0.y-b0.y,b0.x-a0.x]);v/=max(.001,np.linalg.norm(v))
                pt=np.array([x,z])+v*(a if sign<0 else b)*sign
                if run and np.linalg.norm(pt-run[-1])>5:
                    if len(run)>2:detail['observedEdges'].append(np.array(run).round(2).tolist())
                    run=[]
                run.append(pt)
            if len(run)>2:detail['observedEdges'].append(np.array(run).round(2).tolist())
    for wid,(g,t,_) in ways.items():
        if t['highway']=='steps' and 'way/'+wid not in bridge_ids and t.get('bridge')!='yes':
            for part in lines(g.intersection(campus)):
                if part.length>=1.2:detail['stairs'].append(dict(points=coords(part),width=number(t.get('width'),widths.get('way/'+wid,[2])[0]),count=int(number(t.get('step_count'),0))))
    for el in root.findall('way'):
        t=tags(el);kind=t.get('amenity');wid=el.get('id')
        if kind not in ('parking','bicycle_parking') or t.get('parking') in ('underground','multi-storey') or t.get('building'):continue
        xy=[nodes[r.get('ref')] for r in el.findall('nd')]
        if len(xy)<4 or xy[0]!=xy[-1]:continue
        poly=Polygon(xy).buffer(0)
        if poly.geom_type!='Polygon' or poly.is_empty or not campus.covers(poly.representative_point()):continue
        rect=np.array(poly.minimum_rotated_rectangle.exterior.coords)[:4]
        dif=np.roll(rect,-1,axis=0)-rect;u=dif[np.linalg.norm(dif,axis=1).argmax()];u=u/np.linalg.norm(u)
        v=np.array([-u[1],u[0]]);m=rect.mean(axis=0);a,b=np.ptp(rect@u),np.ptp(rect@v)
        item=dict(id=wid,ring=coords(poly.exterior)[:-1],rows=[])
        if kind=='bicycle_parking':
            if wid in RACKS:
                for d in np.arange(-a*.36,a*.36,1.05):
                    end=m+d*u;bar=[end-v*.38,end+v*.38]
                    if poly.covers(LineString(bar)):item['rows'].append(np.round(bar,2).tolist())
            detail['bikes'].append(item)
        else:
            for low,high,side in PARKING_ROWS.get(wid,[]):
                for d in np.arange(a*low,a*high,2.55):
                    end=m+d*u+v*b*side;stripe=LineString([end-v*2.35,end+v*2.35]).intersection(poly.buffer(-.18))
                    if stripe.geom_type=='LineString' and stripe.length>3.7:item['rows'].append(coords(stripe))
            detail['parking'].append(item)
    for nid,t in node_tags.items():
        p=Point(nodes[nid])
        if not campus.covers(p):continue
        if t.get('barrier')=='bollard':detail['fixtures'].append(dict(type='bollard',p=nodes[nid]));continue
        if t.get('highway')!='bus_stop':continue
        roads_here=[g for g,rt,_ in ways.values() if rt['highway'] in DRIVE and g.distance(p)<26]
        if not roads_here:continue
        g=min(roads_here,key=p.distance);d=g.project(p)
        a=g.interpolate(max(0,d-1));b=g.interpolate(min(g.length,d+1));v=np.array([b.x-a.x,b.y-a.y]);v/=max(.01,np.linalg.norm(v))
        detail['fixtures'].append(dict(type='bus',p=nodes[nid],dir=v.round(4).tolist(),bench=t.get('bench')=='yes',shelter=t.get('shelter')=='yes'))
    return detail
