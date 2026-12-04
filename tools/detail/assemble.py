"""Assemble the fixed-camera game scene from local metre geometry and voxel sprites."""
import json
import math
import sys
import numpy as np
from collections import Counter
from pathlib import Path
from PIL import Image
from shapely.geometry import Point
from shapely.ops import unary_union
from shapely.strtree import STRtree
from bridge_layout import ISLAND, NORTH_PATH, walk_line
from bake import ROOT, DETAIL, local, write_json

def read(path):
    return json.loads(path.read_bytes())

def assemble(work):
    scene=json.loads((ROOT/'art/scene.js').read_text().split('=',1)[1].strip().rstrip(';'))
    ox,oy=scene['screenOrigin']
    def project(e,s):
        return [ox+3*.7071067812*(e-s),oy+3*.3535533906*(e+s)]
    def pair(x,y):
        return [round(x,2),round(y,2)]
    features=read(ROOT/'data/campus.geojson')['features']
    geo={f['id']:local(f) for f in features}
    properties={f['id']:f['properties'] for f in features}
    models=read(work/'model-index.json')+read(work/'fallback-index.json')
    props=read(work/'prop-index.json')
    fine=read(ROOT/'data/landmark-detail.json')
    upgrades={m['id']:m for m in fine if m['kind']=='building'}
    models=[upgrades.get(m['id'],m) for m in models]
    sites_detail=[m for m in fine if m['kind']=='landscape']
    props.update(read(DETAIL/'garden-props.json'))
    objects=[]
    aliases=read(ROOT/'data/building-aliases.json')
    scene['buildingAliases']=aliases
    for m in [*models,*sites_detail]:
        if m['id'] in aliases:continue
        x,y,w,h=m['px']; e,s=m['center']
        objects.append([m['sprite'],*pair(ox+x/8,oy+y/8),w/8,h/8,round(e+s,2)])
    def add(name,e,s,scale=1):
        x,y=project(e,s); p=props[name]; dx,dy,w,h=p['px']
        objects.append([p['sprite'],*pair(x+dx*scale/8,y+dy*scale/8),
                        *pair(w*scale/8,h*scale/8),round(e+s,2)])
    bldgs=unary_union([g for k,g in geo.items() if properties[k]['kind']=='building'])
    water=unary_union([g for k,g in geo.items() if properties[k]['kind']=='water'])
    obstacles=bldgs.union(water)
    # Keep the mapped monument platforms and bridge decks clear of schematic trees.
    landscape_clear=unary_union([Point(*m['center']).buffer(2.4 if m['voxels']<100000 else 4) for m in sites_detail])
    no_tree=obstacles.union(landscape_clear)
    canopy=[]
    for t in read(ROOT/'data/garden-canopy.json'):
        e,s=t['point'];pt=Point(e,s)
        if pt.intersects(no_tree) or not geo['map/extent'].covers(pt):continue
        kind=t['type'];zone=t.get('zoneLabel','')
        if kind in ('pine','conifer','cypress'):style='pine-garden'
        elif '未名湖' in zone and pt.distance(water)<12 and kind in ('spreading','broad'):style='willow-garden'
        else:style='deciduous-garden'
        add(style+'-'+str(t['id']%2),e,s,t['height']/8.2)
        canopy.append(pt)
    index=STRtree(canopy)
    for t in read(ROOT/'art/layers/objects.json'):
        if t['kind']!='tree':continue
        e,n=t['ground_m']; s=-n;pt=Point(e,s)
        if pt.intersects(no_tree) or pt.distance(canopy[index.nearest(pt)])<15:continue
        number=int(t['id'].split('/')[-1]); style=('broad','upright','spreading','pine')[number%4]
        add(style+'-'+str(number%3),e,s,.74+.055*(number%12))
    sites=[('east-gate','燕东新园西门',116.30979,39.99267),('cycle-shelter','畅春园自行车棚',116.2973,39.99257)]
    for name,label,lon,lat in sites:
        e=(lon-116.304)*85403.82;s=(39.992-lat)*111034.48
        add(name,e,s)
        x,y=project(e,s)
        scene['places']=[p for p in scene['places'] if p['id']!=name]
        scene['places'].append(dict(id=name,name=label,x=round(x),y=round(y),lon=lon,lat=lat))
    scene['places']=[p for p in scene['places'] if not p.get('landscape')]
    for m in sites_detail:
        if m['name'] not in ('钟亭','石舫','校友桥','未名湖石','翻尾石鱼'):continue
        e,s=m['center'];x,y=project(e,s)
        scene['places'].append(dict(id=m['id'],name=m['name'],x=round(x),y=round(y),landscape=True))
    scene['fineBounds']={m['id']:[*pair(ox+m['px'][0]/8,oy+m['px'][1]/8),m['px'][2]/8,m['px'][3]/8] for m in fine}
    scene['landscapes']=[dict(id=m['id'],name=m['name'],x=round(project(*m['center'])[0]),y=round(project(*m['center'])[1]),district='园林与文物') for m in sites_detail]
    (ROOT/'art/scene.js').write_text('window.CAMPUS='+json.dumps(scene,ensure_ascii=False,separators=(',',':'))+';\n')
    from places import build_places
    build_places()
    objects.sort(key=lambda a:a[-1])
    widths={'footway':2.4,'path':1.9,'steps':2.2,'pedestrian':4.4,'cycleway':3.4,'service':5,'residential':6,'unclassified':6}
    materials=[]; nodes=[];edges=[]; nodes_by_key={}; stand=[]
    def node(x,y,grade):
        key=(round(x,2),round(y,2),grade)
        if key not in nodes_by_key:
            nodes_by_key[key]=len(nodes);nodes.append(key)
        return nodes_by_key[key]
    deck_ids={r['id'] for r in read(ROOT/'data/bridge-crossings.json') if 'pku' in r['regions']}|{NORTH_PATH}
    for ident,g in geo.items():
        p=properties[ident]
        if p['kind']!='road' or p.get('tunnel') in ('yes','building_passage'):continue
        hw=p.get('highway'); surface=p.get('surface','')
        try:width=float(p['width'])
        except (ValueError,KeyError):width=widths.get(hw,5)
        width=max(1,min(16,width))
        if hw=='steps':mat='steps'
        elif surface in ('asphalt','concrete') or (not surface and hw in ('residential','service','tertiary','unclassified','secondary','primary')):mat='asphalt'
        else:mat='paving'
        surface_geom=g if 'Polygon' in g.geom_type else g.buffer(width/2,quad_segs=3)
        for poly in getattr(surface_geom,'geoms',[surface_geom]):
            rings=[[pair(*project(*v)) for v in ring.coords] for ring in [poly.exterior,*poly.interiors]]
            pts=rings[0]
            if ident in deck_ids:continue
            materials.append([mat,[min(v[0] for v in pts),min(v[1] for v in pts),max(v[0] for v in pts),max(v[1] for v in pts)],rings])
        if hw not in ('footway','steps','pedestrian','path','living_street','service','residential') or p.get('access') in ('no','private') or p.get('foot')=='no' or 'LineString' not in g.geom_type:continue
        bridge=p.get('bridge') not in (None,'no')
        g=walk_line(ident,g)
        allowed=g.difference(bldgs if bridge else obstacles)
        grade='0' if ident==ISLAND else p.get('layer','0')
        # Preserve source vertices so shared OSM intersections become shared nodes.
        for seg in getattr(allowed,'geoms',[allowed]):
            if seg.geom_type!='LineString' or seg.length<1:continue
            coords=list(seg.coords);ids=[node(x,y,grade) for x,y in coords]
            edges.extend([a,b,ident] for a,b in zip(ids,ids[1:]) if a!=b)
            for i in range(max(1,math.ceil(seg.length/5))):
                pt=seg.interpolate(min((i+.5)*5,seg.length/2 if seg.length<5 else seg.length))
                stand.append(pair(*project(pt.x,pt.y)))
    data=dict(objects=objects,roads=materials,stand=stand,person=props['person']['px'])

    write_json(ROOT/'data/walk-network.json',dict(axes=['east_m','south_m','osm_layer'],nodes=nodes,edges=edges))
    write_json(ROOT/'data/voxel-index.json',dict(default_cell_m=.2,cell_m=.2,sprite_pixels_per_m=24,buildings=models,landscapes=sites_detail,props=props))
    # Offline overview uses the same poses and painter order as the close-up.
    base=Image.open(ROOT/'art/layers/ground.png').convert('RGBA')
    cache={}
    occlusion=np.full((base.height,base.width),-1e5,dtype=np.float32)
    from tree_clearance import OUTPUT, accepted_sprites
    for name,x,y,w,h,depth in accepted_sprites(objects,read(OUTPUT)['sprites']):
        dims=(max(1,round(w)),max(1,round(h)));key=(name,dims)
        if key in cache:im=cache[key]
        else:
            with Image.open(DETAIL/'sprites'/(name+'.webp')) as raw:
                im=raw.convert('RGBA').resize(dims,Image.Resampling.LANCZOS)
            if name.startswith('prop-'):cache[key]=im
        left,top=round(x),round(y)
        base.alpha_composite(im,(left,top))
        mask=np.asarray(im.getchannel('A'))>105
        r,b=min(base.width,left+im.width),min(base.height,top+im.height)
        l,t=max(0,left),max(0,top)
        if l<r and t<b:
            occlusion[t:b,l:r][mask[t-top:b-top,l-left:r-left]]=depth
    # Mark standpoints where the torso and feet are visible from the fixed camera.
    def visible_foot(p):
        x,y=map(round,p)
        return 1<=x<base.width-1 and 6<y<base.height and np.max(occlusion[y-4:y+1,x-1:x+2]) < (p[1]-oy)/(3*.3535533906)
    data['stand']=[p for p in stand if visible_foot(p)]
    # The engineering parcel has no published OSM paths. Keep open paved
    # viewpoints separate from connected network edges.
    paved=Image.open(DETAIL/'ground-hardscape.png').getchannel('A')
    courts=[]
    for ident,area in geo.items():
        if properties[ident].get('label')!='燕东新园 · 工学片区':continue
        free=area.buffer(-3).difference(obstacles.buffer(2.5))
        l,t,r,b=free.bounds
        for e in range(math.ceil(l),math.floor(r),6):
            for south in range(math.ceil(t),math.floor(b),6):
                if not free.contains(Point(e,south)):continue
                pt=pair(*project(e,south))
                px,py=[round(v/3) for v in pt]
                if paved.getpixel((px,py))<225 or not visible_foot(pt):continue
                courts.append([e,south])
                data['stand'].append(pt)
    write_json(ROOT/'data/courtyard-viewpoints.json',{'source':'OSM parcel, footprint clearance, World Imagery hardscape classification and fixed-camera visibility','axes':['east_m','south_m'],'points':courts})
    (DETAIL/'world.js').write_text('window.PKU_DETAIL='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';\n')
    (DETAIL/'walk.js').write_text('window.PKU_WALK='+json.dumps({'stand':data['stand'],'person':data['person']},separators=(',',':'))+';\n')
    base.save(ROOT/'art/yanyuan.png')
    preview=base.copy()
    preview.thumbnail((1400,1400),Image.Resampling.LANCZOS)
    preview.save(DETAIL/'preview.webp',quality=84)
    base.thumbnail((640,400),Image.Resampling.LANCZOS);base.save(ROOT/'art/overview.png')
    print(len(objects),'objects;',Counter(m['source'] for m in models),len(nodes),'walk nodes;',len(edges),'edges',flush=True)

if __name__=='__main__':
    assemble(Path(sys.argv[1]))
