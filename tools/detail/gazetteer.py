"""Extract named map objects in the project boundary, keeping original IDs and geometries."""
import gzip
import json
import sys
from pathlib import Path
from xml.etree import ElementTree as ET

from shapely.geometry import Point,LineString,Polygon,shape
from shapely import make_valid
from bake import ROOT,local

GUIDE='https://www.pku.edu.cn/visit.html'
MATH='https://math.pku.edu.cn/docs/2026-03/20260310093250361146.pdf'
GARDENS={'淑春园','勺园','朗润园','镜春园','鸣鹤园','蔚秀园','畅春园','承泽园'}
def kind(tags):
    for key,group in [('historic','文物景点'),('tourism','文物景点'),('barrier','出入口'),('entrance','出入口'),
                      ('building','建筑'),('waterway','水系'),('natural','自然景观'),('highway','道路交通'),
                      ('public_transport','道路交通'),('railway','道路交通'),('shop','生活服务'),('amenity','公共设施'),
                      ('office','机构'),('leisure','体育园林'),('place','园区'),('man_made','公共设施')]:
        if tags.get(key):return group
    return None
def generate(upstream):
    osm=ET.fromstring(gzip.decompress((ROOT/'data/source.osm.gz').read_bytes()))
    features=json.loads((ROOT/'data/campus.geojson').read_bytes())['features']
    clip=shape(features[0]['geometry']);local_clip=local(features[0])
    nodes={n.get('id'):(float(n.get('lon')),float(n.get('lat'))) for n in osm.findall('node')}
    geo={f['id']:shape(f['geometry']) for f in features}
    entries=[];seen=set();names={}
    def add(ident,name,category,pt,source,aliases=(),guide=None):
        if not name or any(k in name for k in ('地图单体','未命名','未核名','待核')) or ident in seen:return
        if not local_clip.covers(pt):return
        name=name.strip();key=(name,category)
        # Collapse adjacent segments of a named road and co-located duplicate POIs.
        near=names.setdefault(key,[])
        if any(pt.distance(other)<(130 if category=='道路交通' else 18) for other in near):return
        near.append(pt);seen.add(ident)
        item=dict(id=ident,name=name,district=category,point=[round(pt.x,2),round(pt.y,2)],source=source)
        if aliases:item['aliases']=list(dict.fromkeys(s for s in aliases if s and s!=name))
        if guide:item['guide']=guide
        elif name in GARDENS:item['guide']=GUIDE
        entries.append(item)
    def locate(g):
        if 'LineString' in g.geom_type:return g.interpolate(.5,normalized=True)
        return g.representative_point()
    def metric(pt):return Point((pt.x-116.304)*85403.82,(39.992-pt.y)*111034.48)
    for tag in ('relation','way','node'):
        for e in osm.findall(tag):
            ident=tag+'/'+e.get('id');t={k.get('k'):k.get('v') for k in e.findall('tag')}
            name=t.get('name:zh-Hans') or t.get('name:zh') or t.get('name')
            category=kind(t)
            if not name or not category:continue
            g=geo.get(ident)
            if g is None:
                if tag=='node':g=Point(nodes[e.get('id')])
                elif tag=='way':
                    coords=[nodes[n.get('ref')] for n in e.findall('nd') if n.get('ref') in nodes]
                    if len(coords)<2:continue
                    g=make_valid(Polygon(coords)) if len(coords)>3 and coords[0]==coords[-1] else LineString(coords)
                else:continue
            if not g.intersects(clip):continue
            g=g.intersection(clip)
            if g.is_empty:continue
            aliases=[t.get(k) for k in ('name','short_name','alt_name','name:en')]
            aliases=[s.replace('Arhaeology','Archaeology') if s else s for s in aliases]   # OSM name:en typo (赛克勒博物馆)
            if name=='智华楼':aliases+=['丁石孙教室']; guide=MATH
            else:guide=None
            add(ident,name,category,metric(locate(g)),'https://www.openstreetmap.org/'+ident,aliases,guide)
    campus=json.loads((upstream/'app/data/campus.json').read_bytes())
    classes={'precinct':'园区','water':'水系','gate':'出入口','heritage':'文物景点','landscape':'自然景观','building':'建筑','sport':'体育园林','road':'道路交通'}
    for f in campus['features']:
        p=f['properties'];group=classes.get(p['kind']);name=p.get('name','')
        if not group or not name or ('用户' in p.get('source','') and not p.get('url')):continue
        point=locate(shape(f['geometry']))
        add(p['id'],name,group,point,p.get('url') or 'https://github.com/sldyns/PKU-3D/blob/v2.0.0/app/data/campus.json')
    # Match school-tour names to an already positioned point or building.
    official={'way/188711087':'百年讲堂','way/272349096':'鲁斯亭','node/9137846355':'北京大学革命烈士纪念碑',
              'node/8134204428':'斯诺墓','node/8156964567':'葛利普墓','node/9706378261':'梅石碑',
              'node/8156964568':'西南联合大学纪念碑','way/272349094':'石舫遗迹','relation/3249649':'图书馆',
              'way/226703926':'西门','way/445012606':'智华楼'}
    official_set={'三角地','治贝子园','燕南园','未名湖','钟亭','勺海','校史馆','博雅塔','档案馆',
                  '翻尾石鱼','蔡元培像','李大钊像','校友桥','生物标本馆','华表'}
    for e in entries:
        name=official.get(e['id'])
        if name or e['name'] in official_set:e['guide']=GUIDE
        if name:
            e['aliases']=list(dict.fromkeys([e['name'],*e.get('aliases',[])]))
            e['name']=name
            if name=='智华楼':
                e['guide']=MATH;e['aliases']+=['丁石孙教室']
    # PKU describes a pair of steles at the two north corners of the mapped lawn.
    # Use the actual corners as approximate search anchors and state this scope.
    lawn=next(f for f in features if f['id']=='way/226703004')
    ring=list(local(lawn).exterior.coords);north=min(z for x,z in ring)
    corners=[p for p in ring if p[1]<north+8]
    for suffix,point,label in [('west',min(corners),'西北角'),('east',max(corners),'东北角')]:
        add('guide/hangai-'+suffix,'杭爱碑（静园'+label+'附近）','文物景点',Point(point),
            'https://zys.pku.edu.cn/wwbh/wwxx/6bazys342.htm',['杭爱碑'],GUIDE)
    bridge=next(f for f in features if f['id']=='way/272351545')
    add(bridge['id'],'鹊桥','文物景点',local(bridge).interpolate(.5,normalized=True),
        'https://www.openstreetmap.org/way/272351545',[],GUIDE)
    qualify(entries,features)
    (ROOT/'data/map-names.json').write_text(json.dumps(entries,ensure_ascii=False,separators=(',',':'))+'\n')
    from collections import Counter
    print(len(entries),Counter(e['district'] for e in entries))
def qualify(entries,features):
    """A bare gate name that repeats (西门: PKU's west gate and the 燕东园 gate, OSM node/3957789229)
    takes the name of the mapped district enclosing the other gate, so search lists 西门 once."""
    official={'way/226703926'}
    districts=[(f['properties']['name'],local(f)) for f in features
               if f['properties'].get('kind')=='district' and f['properties'].get('name') and f['properties']['name']!='北京大学']
    from collections import Counter
    count=Counter(e['name'] for e in entries)
    for e in entries:
        if e['district']!='出入口' or count[e['name']]<2 or e['id'] in official:continue
        pt=Point(e['point'])
        inside=sorted((g.area,name) for name,g in districts if g.geom_type in ('Polygon','MultiPolygon') and g.covers(pt))
        if not inside:continue
        short=inside[0][1].removeprefix('北京大学')
        e['aliases']=list(dict.fromkeys([*e.get('aliases',[]),e['name']]))
        e['name']=short+e['name']
if __name__=='__main__':
    if sys.argv[1:]==['--qualify']:
        # Apply the duplicate-gate rule to the committed gazetteer (no upstream checkout needed).
        entries=json.loads((ROOT/'data/map-names.json').read_bytes())
        qualify(entries,json.loads((ROOT/'data/campus.geojson').read_bytes())['features'])
        (ROOT/'data/map-names.json').write_text(json.dumps(entries,ensure_ascii=False,separators=(',',':'))+'\n')
    else:generate(Path(sys.argv[1]))
