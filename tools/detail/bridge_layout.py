"""Resolve deck ownership against the shipped OSM snapshots and measured terrain."""
import json
from collections import Counter

import numpy as np
from shapely import STRtree, union_all
from shapely.geometry import LineString, Point, box
from bake import ROOT, local, write_json

# PKU-3D landscape-v42: opening between the two mapped banks, in campus metres.
CHANNEL = box(-92, -197.9, -70, -191.0)
ISLAND = 'way/1098805615'
HERITAGE = {ISLAND: 'heritage/lake-flat-bridge', 'way/835960151': 'heritage/alumni-bridge'}
# Connect the outermost modeled stair treads to the unchanged public path nodes.
NORTH_PATH = 'way/1098805614'
APPROACHES = [[[-82.19264,-203.40406],[-80.775,-201.399]],
              [[-80.775,-189.414],[-79.8,-188.1],[-75.06996,-184.76137]]]
FOOT = {'footway','pedestrian','steps','path','cycleway','bridleway'}
MOTOR = {'motorway','trunk','primary','secondary','tertiary','residential','service','unclassified','living_street'}


def walk_line(ident, original):
    if ident==NORTH_PATH:return LineString(APPROACHES[0])
    if ident==ISLAND:return LineString([APPROACHES[0][-1],*APPROACHES[1]])
    return original


def read(path):
    return json.loads((ROOT/path).read_bytes())


def height_field(folder):
    info=read(folder+'/geography.json')
    west,north,*_=info['bounds']
    step=info['step']
    grid=np.fromfile(ROOT/folder/'terrain.dat','<i2').reshape(info['rows'],info['cols'])/100
    def height(p):
        x,z=np.clip((np.array(p)-[west,north])/step,0,np.array(grid.shape[::-1])-1.00001)
        i,j=int(x),int(z)
        a,b=x-i,z-j
        if a+b<=1:return grid[j,i]*(1-a-b)+grid[j,i+1]*a+grid[j+1,i]*b
        return grid[j+1,i+1]*(a+b-1)+grid[j+1,i]*(1-a)+grid[j,i+1]*(1-b)
    return height


def features(path):
    return [(f['id'],f['properties'],local(f)) for f in read(path)['features']]


def layout():
    pku=features('data/campus.geojson')
    thu=features('art/tsinghua/campus.geojson')
    widths=read('data/road-widths.json')
    custom=read('art/3d/surfaces.json')['bridges']
    special={b['id'] for b in custom}
    roads={i:(p,g) for i,p,g in thu+pku if p['kind']=='road'}
    road_ids=list(roads)
    index=STRtree([roads[i][1] for i in road_ids])
    hydro=union_all([g for _,p,g in pku+thu if p['kind'] in ('water','channel','stream')]+[CHANNEL])
    regions={}
    records={}
    def add(i,region,points,width):
        regions.setdefault(i,[]).append(region)
        records[i]=(points,width)
    for b in read('art/tsinghua/bridges.json'):add(b['id'],'thu',b['points'],b['width'])
    for i,p,g in pku:
        if p.get('bridge') not in (None,'no') and p['kind']=='road':
            add(i,'pku',np.round(g.coords,4).tolist(),widths[i][0])
    for b in custom:
        if b['id'] not in records:add(b['id'],'pku',b['points'],b['width'])
        elif 'pku' not in regions[b['id']]:regions[b['id']].append('pku')
    heights={r:height_field(folder) for r,folder in [('pku','art/3d'),('thu','art/tsinghua')]}
    out=[]
    for i,(pts,width) in sorted(records.items()):
        line=LineString(pts)
        p=roads.get(i,({},None))[0]
        crossing=[]
        for j in index.query(line,predicate='crosses'):
            other=road_ids[j]
            tag,geom=roads[other]
            if tag.get('highway') not in MOTOR or tag.get('tunnel') or tag.get('bridge'):continue
            hit=line.intersection(geom)
            # Shared intersections and ramp junctions are at grade.
            if any(Point(end).distance(hit)<1 for end in (pts[0],pts[-1])):continue
            crossing.append(other)
        owner=HERITAGE.get(i,'overpass' if i in special else 'deck')
        row=dict(id=i,regions=regions[i],owner=owner,type=p.get('highway','footway'),width=width,
                 water=round(line.intersection(hydro).length,2),crossedRoads=sorted(crossing),points=pts)
        out.append(row)
    # Sample every centerline in metres. Anchor bridge chains to one height
    # at each shared node, tapering corrections into both neighbouring decks.
    nodes={}
    for b in out:
        if b['owner']!='deck':continue
        h=heights['pku' if 'pku' in b['regions'] else 'thu']
        points=np.array(b['points'],float)
        line=LineString(points)
        ds=np.r_[0,np.cumsum(np.linalg.norm(np.diff(points,axis=0),axis=1))]
        stations=set(ds)|set(np.linspace(0,line.length,max(3,int(np.ceil(line.length))+1)))
        controls=[]
        for other in b['crossedRoads']:
            for pt in getattr((hit:=line.intersection(roads[other][1])),'geoms',[hit]):
                if pt.geom_type=='Point':
                    d=line.project(pt);stations.add(d);controls.append((d,h(pt.coords[0])+4.8))
        heights_at_ends=[h(p)+.055 for p in [points[0],points[-1]]]
        lift=4.8 if controls else .42 if b['water']>0 else .12
        run=min(line.length*.46,18 if controls else 4)
        deck=[]
        for d in sorted(stations):
            x,z=line.interpolate(d).coords[0]
            end_level=np.interp(d,[0,line.length],heights_at_ends)
            y=end_level+lift*min(1,d/run,(line.length-d)/run)
            # Preserve clearance at an actual lower carriageway including
            # crossings close to the end of a short mapped segment.
            for station,clear in controls:
                factor=min(1,d/max(station,.001),(line.length-d)/max(line.length-station,.001))
                y=max(y,end_level+(clear-end_level)*factor)
            deck.append([round(x,3),round(max(y,h((x,z))+.045),3),round(z,3)])
        b['deck']=deck
        for k in [0,-1]:
            nodes.setdefault(tuple(np.round(points[k],1)),[]).append((b,k,lift))
    for ends in nodes.values():
        if len(ends)<2:continue
        top=max(b['deck'][k][1]+lift for b,k,lift in ends)
        for b,k,_ in ends:
            deck=b['deck'] if k==0 else b['deck'][::-1]
            dist=np.r_[0,np.cumsum(np.linalg.norm(np.diff(np.array(deck)[:,[0,2]],axis=0),axis=1))]
            run=min(12,dist[-1]/2)
            delta=top-deck[0][1]
            for pt,d in zip(deck,dist):
                if d>=run:break
                pt[1]=round(pt[1]+delta*(1-d/run),3)
    # Context roads beyond the detailed campuses only appear in the faded basemap.
    for i,p,g in thu:
        if i not in records and p['kind']=='road' and p.get('bridge') not in (None,'no'):
            out.append(dict(id=i,regions=['thu'],owner='context',type=p.get('highway'),points=np.round(g.coords,3).tolist()))
    return out


if __name__=='__main__':
    rows=layout()
    write_json(ROOT/'data/bridge-crossings.json',rows)
    print(len(rows),'unique mapped ways',Counter(b['owner'] for b in rows))
