"""Extract the Yanyuan campus from a WGS84 OSM map response."""
import gzip
import json
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

from shapely import make_valid, union_all
from shapely import affinity
from shapely.geometry import LineString, Point, Polygon, mapping
from shapely.ops import polygonize

ROOT = Path(__file__).resolve().parents[1]
BOUNDARY = '1330709889'
TAGS = ('name', 'building', 'building:levels', 'building:colour', 'height',
        'roof:shape', 'roof:colour', 'highway', 'waterway', 'leisure', 'landuse',
        'natural', 'water', 'sport', 'surface', 'width', 'bridge', 'area', 'layer', 'access', 'foot', 'tunnel', 'level')

def tags(el):
    return {t.get('k'): t.get('v') for t in el.findall('tag')}

def layer(t):
    if t.get('building') not in (None, 'no'): return 'building'
    if t.get('natural') == 'water' or t.get('landuse') == 'reservoir': return 'water'
    if t.get('leisure') == 'swimming_pool': return 'water'
    if t.get('waterway') in ('stream','river','canal','ditch'): return 'stream'
    if t.get('highway') and t['highway'] not in ('construction','proposed','elevator'): return 'road'
    if t.get('leisure') in ('pitch','track','playground'): return 'sport'
    if t.get('landuse') in ('grass','forest','meadow','village_green','flowerbed') or t.get('natural') in ('wood','grassland','scrub') or t.get('leisure') in ('park','garden'): return 'green'
    if t.get('natural') == 'tree': return 'tree'

def numeric(value):
    match = re.fullmatch(r'(\d+(?:\.\d+)?)\s*(?:m)?', value or '')
    return float(match[1]) if match else None

def extract(raw):
    estimates=json.loads((ROOT/'data/building-height-estimates.json').read_bytes())
    root = ET.fromstring(raw)
    nodes = {n.get('id'): (float(n.get('lon')),float(n.get('lat'))) for n in root.findall('node')}
    ways = {w.get('id'):w for w in root.findall('way')}
    def coords(w):
        return [nodes[n.get('ref')] for n in w.findall('nd')]
    # Components of the host campus plus the adjacent PKU districts. The east
    # teaching precinct is named by PKU; the two cadastral geometries have older names.
    districts = [(ways[BOUNDARY], '燕园', Polygon(coords(ways[BOUNDARY]))),
                 (ways['628052920'], '畅春新园', Polygon(coords(ways['628052920'])))]
    relations = {r.get('id'):r for r in root.findall('relation')}
    group_ids = {'蔚秀园':'17308235','畅春园':'17308236','承泽园':'17308238',
                 '承泽园国发院':'17308239','燕东新园 · 物理学院':'17308240',
                 '燕东新园 · 工学片区':'17308242','燕东园':'17308243',
                 '中关园北区':'17308245','中关新园':'17308247','中关园南区':'17308248'}
    for label,ident in group_ids.items():
        rel=relations[ident]
        rings={}
        for role in ('outer','inner'):
            lines=[LineString(coords(ways[m.get('ref')])) for m in rel.findall('member')
                   if m.get('role')==role and m.get('ref') in ways]
            rings[role]=union_all(list(polygonize(lines)))
        area=rings['outer'].difference(rings['inner'])
        if area.is_empty:raise ValueError('Missing district '+label)
        districts.append((rel,label,area))
    # PKU identifies the publisher and the eastern teaching buildings as part of
    # the new precinct. This envelope is a display extent, not a property boundary.
    east_ids=['270313356','392552189','866277616']
    eastern=union_all([Polygon(coords(ways[i])) for i in east_ids]+
                      [g for el,k,g in districts if k.startswith('燕东新园')]).convex_hull
    # Include mapped streets between adjoining precincts and the intervening
    # urban fabric. Work in local metres so the joining distance is isotropic.
    to_m=[85403.82,0,0,111034.48,-116.304*85403.82,-39.992*111034.48]
    from_m=[1/85403.82,0,0,1/111034.48,116.304,39.992]
    metric=affinity.affine_transform(union_all([row[2] for row in districts]+[eastern]),to_m)
    joined=metric.buffer(76,quad_segs=3).buffer(-68,quad_segs=3)
    boundary=affinity.affine_transform(joined.union(metric),from_m)
    features = []
    def add(el, kind, geom):
        t = tags(el)
        if geom.is_empty or not geom.intersects(boundary): return
        geom = make_valid(geom)
        inside = geom.intersection(boundary)
        if kind=='building' and inside.area==0: return
        if kind!='building': geom=inside
        family = 'LineString' if kind in ('road','stream') and geom.geom_type not in ('Polygon','MultiPolygon') else 'Polygon'
        if kind=='tree': family='Point'
        def pieces(g):
            if g.geom_type == family and not g.is_empty: yield g
            elif hasattr(g,'geoms'):
                for part in g.geoms: yield from pieces(part)
        parts = list(pieces(geom))
        if not parts: return
        geom = union_all(parts)
        props = {k:t[k] for k in TAGS if k in t}
        props['kind'] = kind
        if kind == 'building':
            h, levels = numeric(t.get('height')), numeric(t.get('building:levels'))
            if t.get('name')=='博雅塔': height, source = 37,'pku-heritage'
            elif h: height, source = h,'osm-height'
            elif levels: height, source = levels*3.3,'osm-levels'
            else: height, source = (4 if t.get('building') in ('shed','garage','roof') else 9),'default'
            identity=el.tag+'/'+el.get('id')
            documented={'relation/15596323':(5,4.6),'relation/11823279':(6,4.0),'way/866277616':(5,4.0)}
            if identity in documented:
                floors,rise=documented[identity]
                props['documented_levels']=floors
                height,source=floors*rise,'pku-levels-estimate'
            if source=='default' and identity in estimates:
                height,source=estimates[identity]['roof_height_m'],estimates[identity].get('method','cmab-cnbh-roof-estimate')
            if identity=='way/33457546':
                props.update(documented_levels=4,eave_height_m=21.9,annex_eave_height_m=7,
                             height_url='https://zjw.beijing.gov.cn/bjjs/kjcxytg/jzyxjsyysfgc/ysgs/743807816/index.shtml')
                height,source=21.9,'beijing-published-main-eave'
            if identity=='way/445012606':
                props.update(documented_levels=4,extrusion_height_m=16.5,local_levels=5,
                             height_url='https://www.pkuef.org/info/1018/5064.htm')
                height,source=20.7,'pku-published-maximum'
            if identity=='way/188711087':
                # The footprint includes two-storey wings below the theatre tower.
                props.update(extrusion_height_m=10.5,documented_levels=3,
                             height_url='https://pkuhall.pku.edu.cn/gyjt/cdyl/index.htm')
                height,source=34.8,'pku-published-maximum'
            props.update(height_m=round(height,2),height_source=source)
        features.append(dict(type='Feature', id=el.tag+'/'+el.get('id'),properties=props,geometry=mapping(geom)))
    features.append(dict(type='Feature',id='map/extent',properties={'kind':'boundary','name':'游戏地图覆盖范围'},geometry=mapping(boundary)))
    for el,label,area in districts:
        add(el,'district',area)
        features[-1]['properties']['label']=label
    members = set()
    for r in root.findall('relation'):
        t = tags(r)
        kind = layer(t)
        if t.get('type')!='multipolygon' or not kind: continue
        rings = {'outer':[], 'inner':[]}
        refs = []
        for m in r.findall('member'):
            role = m.get('role') or 'outer'
            if role not in rings or m.get('type')!='way': continue
            w = ways.get(m.get('ref'))
            if w is None: continue
            rings[role].append(LineString(coords(w)))
            refs.append(w.get('id'))
        shell = union_all(list(polygonize(rings['outer'])))
        holes = union_all(list(polygonize(rings['inner'])))
        if shell.intersects(boundary):
            if 'name' not in t:
                names = {tags(ways[m.get('ref')]).get('name') for m in r.findall('member')
                         if m.get('role')=='outer' and m.get('ref') in ways} - {None}
                if len(names)==1:
                    ET.SubElement(r,'tag',k='name',v=names.pop())
            add(r,kind,shell.difference(holes))
            members.update((ref,kind) for ref in refs)
    for i,w in ways.items():
        t=tags(w)
        kind=layer(t)
        if not kind or (i,kind) in members or i==BOUNDARY: continue
        pts=coords(w)
        if kind in ('road','stream') and t.get('area')!='yes': geom=LineString(pts)
        elif len(pts)>=4 and pts[0]==pts[-1]: geom=make_valid(Polygon(pts))
        elif kind=='sport' and t.get('leisure')=='track': continue
        else: continue
        add(w,kind,geom)
    for n in root.findall('node'):
        if layer(tags(n))=='tree': add(n,'tree',Point(nodes[n.get('id')]))
    return {'type':'FeatureCollection','name':'北京大学燕园','license':'ODbL-1.0',
            'attribution':'© OpenStreetMap contributors','features':features}

if __name__=='__main__':
    path=Path(sys.argv[1]) if len(sys.argv)>1 else ROOT/'data/source.osm.gz'
    raw=gzip.decompress(path.read_bytes()) if path.suffix=='.gz' else path.read_bytes()
    scene=extract(raw)
    (ROOT/'data/campus.geojson').write_text(json.dumps(scene,ensure_ascii=False,separators=(',',':'))+'\n')
    from collections import Counter
    print(Counter(f['properties']['kind'] for f in scene['features']))
