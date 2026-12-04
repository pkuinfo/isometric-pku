"""Build georeferenced street, neighbourhood and sports overlays from the project OSM snapshot."""
from pathlib import Path
import gzip
import xml.etree.ElementTree as ET
import numpy as np
from PIL import Image
from shapely.geometry import LineString, Point, Polygon
from rasterio.features import rasterize
from affine import Affine
from scipy.ndimage import distance_transform_edt,maximum_filter,minimum_filter,gaussian_filter
from geography import ROOT,OUT,DX,DZ,WEST,NORTH,SOUTH,EAST,load,write,local

COLORS=['#c9ac63','#ba8099','#749f79','#848bc1','#ba845c','#d49c69','#679ca9','#75b2b4','#b58bb7','#b2aa6c','#7197c0','#ce9378']
MAJOR={'primary','secondary','tertiary','trunk','motorway','primary_link','secondary_link','trunk_link','motorway_link'}
DRIVE=MAJOR|{'residential','unclassified','service','living_street'}
def coords(g):return [[round(x,2),round(z,2)] for x,z in g.coords]
def lines(g):
    if g.geom_type=='LineString':return [g] if g.length>.15 else []
    return [line for part in getattr(g,'geoms',[]) for line in lines(part)]
def tags(x):return {t.get('k'):t.get('v') for t in x.findall('tag')}
def number(value,default):
    try:return float(value)
    except (ValueError,TypeError):return default

def build():
    f=load(ROOT/'data/campus.geojson')['features'];campus=local(f[0]);belt=campus.buffer(85)
    root=ET.fromstring(gzip.open(ROOT/'data/source.osm.gz').read())
    nodes={n.get('id'):((float(n.get('lon'))-116.304)*DX,(39.992-float(n.get('lat')))*DZ) for n in root.findall('node')}
    ways={};related={};bg=[];context_land=[];streets=[];bridges=[];crossings=[];districts=[];polys=[]
    widths=load(ROOT/'data/road-widths.json')
    for el in root.findall('way'):
        t=tags(el);kind=t.get('highway');refs=[p.get('ref') for p in el.findall('nd')]
        if len(refs)>=4 and refs[0]==refs[-1]:
            block=1 if t.get('building') else 2 if t.get('natural')=='water' else 3 if t.get('landuse') in ('grass','forest','meadow') or t.get('leisure') in ('park','garden') else 0
            if block:context_land.append((Polygon([nodes[r] for r in refs]),block))
        if not kind or len(refs)<2 or kind in ('proposed','construction') or t.get('tunnel')=='yes':continue
        g=LineString([nodes[i] for i in refs]);wid=el.get('id');ways[wid]=(g,t,refs)
        if kind in DRIVE:
            for i in refs:related.setdefault(i,[]).append(wid)
            if kind in MAJOR or kind in ('residential','unclassified','living_street') or kind=='service' and g.length>22:
                bg.append((g,3 if kind in MAJOR else 2 if kind!='service' else 1))
    # Propagate explicit lane counts only along connected same-name, same-class one-way carriageways.
    # Keep inferred segments distinguishable in the archive.
    declared={k:int(number(t.get('lanes'),0)) for k,(g,t,_) in ways.items() if t.get('oneway')=='yes' and number(t.get('lanes'),0)>=2}
    known=dict(declared);adj={}
    for k,(g,t,refs) in ways.items():
        if t.get('oneway')=='yes' and t.get('name') and t.get('highway') in MAJOR:
            for node in [refs[0],refs[-1]]:adj.setdefault((node,t['name'],t['highway']),[]).append(k)
    for _ in range(6):
        new={}
        for key,parts in adj.items():
            counts={known[k] for k in parts if k in known}
            if len(parts)==2 and len(counts)==1:
                for k in parts:
                    if k not in known and not ways[k][1].get('lanes'):new[k]=next(iter(counts))
        if not new:break
        known.update(new)
    def direction(g,d):
        a=g.interpolate(max(0,d-2));b=g.interpolate(min(g.length,d+2))
        v=np.array([b.x-a.x,b.y-a.y]);return v/max(.001,np.linalg.norm(v))
    node_tags={n.get('id'):tags(n) for n in root.findall('node') if n.find('tag') is not None}
    signals=[]
    for k,count in known.items():
        g,t,refs=ways[k]
        if not g.intersects(belt):continue
        width=number(t.get('width'),count*3.35)
        for part in lines(g.intersection(belt)):
            if part.length<4:continue
            breaks=[];stop=[]
            for i in refs:
                pt=Point(nodes[i])
                if part.distance(pt)>.25:continue
                d=part.project(pt);nt=node_tags.get(i,{})
                light=nt.get('highway')=='traffic_signals' or nt.get('crossing')=='traffic_signals'
                crossing=nt.get('highway')=='crossing'
                junction=any(ways[r][1].get('name')!=t.get('name') and ways[r][1]['highway'] in MAJOR for r in related.get(i,[]) if r!=k)
                if junction or crossing or light:
                    radius=6.5 if junction else 2.35
                    breaks.append([round(max(0,d-radius),2),round(min(part.length,d+radius),2)])
                    if light and d>radius+2:stop.append(round(d-radius-1,2))
                if light:signals.append(dict(p=list(nodes[i]),axis=direction(part,d).round(4).tolist(),width=width))
            streets.append(dict(id='way/'+k,lanes=count,width=width,points=coords(part),name=t.get('name',''),
                                laneSource='OSM lanes' if k in declared else 'adjacent mapped carriageway',oneway=True,breaks=breaks,stop=stop))
    def crossing(p,align,width,ident,marked):
        if any(p.distance(Point(r['p']))<2 for r in crossings):return
        crossings.append(dict(p=[round(p.x,2),round(p.y,2)],axis=align.round(4).tolist(),width=round(width,2),id=ident,marked=marked))
    for i,t in node_tags.items():
        p=Point(nodes[i])
        if t.get('highway')!='crossing' or not belt.covers(p):continue
        if t.get('crossing') in ('unmarked','no') or t.get('crossing:markings')=='no':continue
        rr=[ways[k] for k in related.get(i,[])];rr.sort(key=lambda row:row[1].get('highway') not in MAJOR)
        if not rr:continue
        g,rt,_=rr[0];lanes=number(rt.get('lanes'),0)
        width=number(rt.get('width'),lanes*3.35 or widths.get('way/'+related[i][0],[5])[0])
        crossing(p,direction(g,g.project(p)),width,'node/'+i,t.get('crossing','location only'))
    # At a marked crossing way the footpath direction establishes the paint orientation.
    for wid,(g,t,refs) in ways.items():
        if t.get('footway')!='crossing' or t.get('crossing')=='unmarked' or not g.intersects(belt):continue
        for i in refs:
            p=Point(nodes[i])
            if not belt.covers(p):continue
            for rid in related.get(i,[]):
                road,rt,_=ways[rid];w=number(rt.get('width'),number(rt.get('lanes'),0)*3.35 or widths.get('way/'+rid,[5])[0])
                crossing(p,direction(road,road.project(p)),w,'way/'+wid,t.get('crossing','crossing way'))
    # A pedestrian span crossing a mapped motor carriageway is distinct from the many garden water bridges.
    drive=[g for g,t,refs in ways.values() if t['highway'] in MAJOR and g.intersects(belt)]
    candidates={k:v for k,v in ways.items() if v[1].get('bridge')=='yes' and v[1]['highway'] in ('footway','path','steps','cycleway') and v[0].intersects(belt)}
    spans={k for k,(g,t,_) in candidates.items() if any(g.crosses(r) for r in drive)}
    ends={i for k in spans for i in (ways[k][2][0],ways[k][2][-1])}
    for wid,(g,t,refs) in candidates.items():
        if wid in spans:bridges.append(dict(id='way/'+wid,part='span',points=coords(g),width=number(t.get('width'),3.4)))
        elif any(i in ends for i in refs):
            for ix,i in enumerate(refs):
                if i not in ends:continue
                for seq in [refs[:ix+1][::-1],refs[ix:]]:
                    if len(seq)>1:bridges.append(dict(id='way/'+wid,part='stairs',points=coords(LineString([nodes[j] for j in seq])),width=number(t.get('width'),2.65)))
    # Extend only contextual municipal road linework, fading with distance to the school.
    west,north,east,south=-2120,-1520,1770,1430;step=3
    shape=(int((south-north)/step),int((east-west)/step));aff=Affine(step,0,west,0,step,north)
    land=rasterize([(campus,1)],out_shape=shape,transform=aff).astype(bool)
    dist=distance_transform_edt(~land)*step
    blend=np.clip(1-dist/650,0,1)**1.4
    edge=np.minimum.reduce(np.broadcast_arrays(np.arange(shape[1])[None,:],np.arange(shape[0])[:,None],(shape[1]-1-np.arange(shape[1]))[None,:],(shape[0]-1-np.arange(shape[0]))[:,None]))
    blend*=np.clip(edge*step/220,0,1)
    cover=rasterize([(g.buffer({3:5.8,2:3.3,1:2.0}[k]),k) for g,k in sorted(bg,key=lambda r:r[1])],out_shape=shape,transform=aff,dtype='uint8')
    block=rasterize(context_land,out_shape=shape,transform=aff,dtype='uint8')
    tones=np.array([[229,227,215],[205,203,191],[180,198,191],[205,214,192]],dtype='f4')[block]
    for k,col in [(1,[183,184,175]),(2,[166,169,159]),(3,[138,144,137])]:tones[cover==k]=col
    soft=gaussian_filter(tones,(1.1,1.1,0));blur=np.clip(dist/450,.16,.85)[:,:,None]
    rgb=np.dstack([tones*(1-blur)+soft*blur,blend*255]).clip(0,255).astype('uint8')
    Image.fromarray(rgb).save(OUT/'outer-roads.webp',lossless=True)
    for feature in f:
        if feature['properties']['kind']!='district':continue
        g=local(feature);i=len(districts)+1;c=g.representative_point()
        districts.append(dict(name=feature['properties']['label'],id=feature['id'],color=COLORS[i-1],center=[round(c.x,1),round(c.y,1)],bounds=[round(n,1) for n in g.bounds]))
        polys.append((g,i))
    ds=2;index=rasterize(polys,out_shape=((SOUTH-NORTH)//ds,(EAST-WEST)//ds),transform=Affine(ds,0,WEST,0,ds,NORTH),dtype='uint8')
    border=maximum_filter(index,3)!=minimum_filter(index,3)
    buildings=[(local(feature),1) for feature in f if feature['properties']['kind']=='building']
    footprint=rasterize(buildings,out_shape=index.shape,transform=Affine(ds,0,WEST,0,ds,NORTH),dtype='uint8')*255
    Image.fromarray(np.stack([index,border.astype('u1')*255,footprint],axis=2)).save(OUT/'districts.png')
    from field_lines import fields
    paint,goals,courts=fields(f)
    from road_paint import observed_stripes
    image_paint=observed_stripes(ways,widths,clip=campus)
    survey_file=ROOT/'data/registered-curbs.json'
    if survey_file.exists():curbs=load(survey_file)
    else:curbs=[]
    # Tie the two campus-side crossings to the January 2026 image, including the east-side stairs.
    deck_points={'way/32954938':[[433.7,-271.4],[476.2,-273.8]],'way/121778745':[[476.1,295.5],[515.1,293.7]]}
    stair_points={'way/128624226':[[432.1,-287.4],[435.1,-251.4]],
                  'way/128624230':[[474.7,-291.3],[477.2,-256.3]],
                  'way/121778747':[[473.3,262.2],[477.5,314.6]],
                  'way/121778748':[[513.2,269.3],[517.3,317.6]]}
    by_stair={'way/128624226':('way/32954938',0),'way/128624230':('way/32954938',1),
              'way/121778747':('way/121778745',0),'way/121778748':('way/121778745',1)}
    for piece in bridges:
        k=piece['id']
        if k in deck_points:piece.update(points=deck_points[k],width=4.0)
        if k in stair_points:
            deck,side=by_stair[k];north=piece['points'][-1][1]<piece['points'][0][1]
            piece.update(points=[deck_points[deck][side],stair_points[k][0 if north else 1]],width=2.85)
    streets=[r for r in streets if r['name']!='中关村北大街']
    extra={'curbs':curbs,'imagePaint':image_paint,'signals':signals,'sportsPaint':paint,'goals':goals,'courts':courts,'streets':streets,'bridges':bridges,'crossings':crossings,'districts':districts,'outerBounds':[west,north,west+shape[1]*step,north+shape[0]*step],'outerWays':len(bg),'contextPolygons':len(context_land)}
    from city_sections import build as city_sections
    from campus_streets import build as campus_streets
    extra['citySections']=city_sections(ways)
    extra['campusStreets']=campus_streets(f,ways,nodes,node_tags,root,campus,widths,{p['id'] for p in bridges})
    write(OUT/'surfaces.json',extra)
    print(len(streets),'carriageways',len(crossings),'crossings',len(spans),'spans',len(bridges),'deck/approach pieces',len(bg),'context roads')
if __name__=='__main__':build()
