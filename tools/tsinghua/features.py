"""Extract the Beijing campus, its annexes and the complete named arterial in the PKU metre grid."""
import gzip
import json
import xml.etree.ElementTree as ET
from collections import defaultdict
from pathlib import Path

from shapely import make_valid, union_all
from shapely.geometry import LineString, Point, Polygon, box, mapping, shape
from shapely.ops import polygonize

ROOT=Path(__file__).resolve().parents[2]
OUT=ROOT/'art/tsinghua'
DX,DZ=85403.82,111034.48
# Includes context around both campuses, the Fourth Ring and Xiangbaiqi Bridge.
BOUNDS=(-1704,-3168,3420,1344)
FRAME=box(*BOUNDS)
CAMPUS_ID='relation/7469216'
ANNEXES={'265789821','358643556','847134627','979545181','1317315310','852490409','638127847','1348056240','33460500'}
ANNEXES.update('226684173 385514039 412298166 226670880 226670876 226671070 226671071 409368388 628038926 1348056237 1348056239 1348056241 1348056242 1382339978'.split())
def xy(lon,lat):return ((float(lon)-116.304)*DX,(39.992-float(lat))*DZ)
def tags(el):return {t.get('k'):t.get('v') for t in el.findall('tag')}
def write(path,data):path.write_text(json.dumps(data,ensure_ascii=False,separators=(',',':'))+'\n')
def number(s):
    try:return float(str(s).removesuffix('m').strip())
    except (TypeError,ValueError):return None
def family(g,kind):
    if g.is_empty:return []
    if g.geom_type==kind:return [g]
    return [p for s in getattr(g,'geoms',[]) for p in family(s,kind)]
def category(t):
    if t.get('building:part') not in (None,'no'):return 'part'
    if t.get('building') not in (None,'no','construction','proposed','ruins'):return 'building'
    if t.get('man_made')=='ceremonial_gate':return 'building'
    if t.get('natural')=='water' or t.get('waterway')=='riverbank' or t.get('landuse') in ('reservoir','basin'):return 'water'
    if t.get('waterway') in ('river','canal','stream','ditch','drain') and t.get('tunnel') not in ('yes','culvert'):return 'channel'
    if t.get('highway') and t.get('highway') not in ('construction','proposed','platform','elevator','bus_stop','corridor') and t.get('tunnel') not in ('yes','building_passage') and t.get('indoor')!='yes':return 'road'
    if t.get('leisure') in ('pitch','track','playground','swimming_pool'):return 'sport'
    if t.get('leisure') in ('park','garden') or t.get('landuse') in ('grass','meadow','forest','flowerbed','village_green') or t.get('natural') in ('wood','grassland','scrub'):return 'green'
    if t.get('landuse') in ('residential','education','commercial') and t.get('name'):return 'zone'
    if t.get('leisure')=='stadium' and t.get('name'):return 'place'
def collect(cache):
    root=ET.parse(cache/'campus.osm')
    nodes={n.get('id'):xy(n.get('lon'),n.get('lat')) for n in root.findall('node')}
    ways={w.get('id'):w for w in root.findall('way')}
    def line(w):return LineString([nodes[n.get('ref')] for n in w.findall('nd')])
    def rel_area(r):
        parts=defaultdict(list);seen=[]
        for m in r.findall('member'):
            role=m.get('role') or 'outer';ref=m.get('ref')
            if m.get('type')=='way' and role in ('outer','inner') and ref in ways:
                parts[role].append(line(ways[ref]));seen.append(ref)
        return union_all(list(polygonize(parts['outer']))).difference(union_all(list(polygonize(parts['inner'])))),seen
    main,_=rel_area(root.find("relation[@id='7469216']"))
    annex=[make_valid(Polygon(line(ways[i]).coords)) for i in ANNEXES]
    # The 2025 printed map also draws housing, schools and the southeast blocks beyond
    # the gated polygon. The adjoining Qinghuayuan street district supplies block
    # edges in that area; it is a display extent and does not denote university title.
    district,_=rel_area(root.find("relation[@id='17151665']"))
    extent=union_all([main,district,*annex])
    primary=[line(w) for w in ways.values() if tags(w).get('name')=='中关村北大街' and tags(w).get('highway')=='primary']
    artery=union_all(primary)
    core=extent.union(artery.buffer(42))
    records=[];parts=set()
    keys='name name:zh name:en alt_name building building:part building:levels building:colour roof:shape roof:colour height min_height building:min_level highway lanes width oneway access bus cycleway bridge layer surface service water waterway natural landuse leisure sport area man_made'.split()
    def add(ident,t,g,kind):
        if g.is_empty or not FRAME.intersects(g):return
        if kind=='road':
            if not core.intersects(g) and t.get('highway') not in ('trunk','motorway','primary','secondary','tertiary','residential','unclassified','service','cycleway'):return
            g=g.intersection(FRAME)
        elif kind in ('water','channel','green','sport','zone','place'):
            g=g.intersection(extent)
        elif kind in ('building','part'):
            if not extent.covers(g.representative_point()) and extent.intersection(g).area<g.area*.5:return
        if g.is_empty or (g.area<.25 and g.geom_type not in ('LineString','MultiLineString','Point')):return
        records.append((ident,kind,{k:t[k] for k in keys if k in t},g))
    for rel in root.findall('relation'):
        t=tags(rel);kind=category(t)
        if t.get('type')=='multipolygon' and kind:
            g,refs=rel_area(rel)
            if not g.is_empty:
                add('relation/'+rel.get('id'),t,g,kind)
                parts.update((i,kind) for i in refs)
    for i,w in ways.items():
        t=tags(w);kind=category(t)
        if not kind or (i,kind) in parts:continue
        g=line(w)
        if g.is_ring and (kind not in ('road','channel') or t.get('area')=='yes'):g=make_valid(Polygon(g.coords))
        elif kind not in ('road','channel','sport'):continue
        add('way/'+i,t,g,kind)
    for node in root.findall('node'):
        t=tags(node)
        if t.get('name') and (t.get('amenity')=='library' or t.get('tourism') in ('attraction','artwork','museum','viewpoint') or t.get('historic') or t.get('barrier')=='gate' or t.get('natural')=='water' or (t.get('amenity')=='shelter' and t.get('name','').endswith('亭'))):
            add('node/'+node.get('id'),t,Point(nodes[node.get('id')]),'place')
    present={i for i,_,_,_ in records}
    with gzip.open(ROOT/'data/source.osm.gz','rb') as data:western=ET.parse(data)
    west_nodes={n.get('id'):xy(n.get('lon'),n.get('lat')) for n in western.findall('node')}
    for way in western.findall('way'):
        ident='way/'+way.get('id');t=tags(way)
        if ident in present or category(t)!='road':continue
        coords=[west_nodes[n.get('ref')] for n in way.findall('nd')]
        if not coords or max(x for x,z in coords)>0:continue
        add(ident,t,LineString(coords),'road')
    # Retain source coordinate precision in the archived OSM subset.
    with gzip.GzipFile(OUT/'source.osm.gz','wb',mtime=0) as f:f.write((cache/'campus.osm').read_bytes())
    return main,extent,artery,records
