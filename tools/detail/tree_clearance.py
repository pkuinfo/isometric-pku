"""Test tree trunks against the final metric road surfaces used by both maps."""
import argparse
import gzip
import json
from pathlib import Path

import numpy as np
from PIL import Image
from shapely import STRtree, make_valid, points, polygons, union_all
from shapely.geometry import LineString, Polygon, box

from bake import ROOT, write_json
from street_paving import PACK

OUTPUT=ROOT/'data/tree-clearance.json'
AX, AY = 3*.7071067812, 3*.3535533906


def read(name):
    return json.loads((ROOT/name).read_bytes())


def read_js(name):
    return json.loads((ROOT/name).read_text().split('=',1)[1].strip().rstrip(';'))


def ground_xy(u,v,origin):
    a=(u-origin[0])/AX
    b=(v-origin[1])/AY
    return (a+b)/2,(b-a)/2


def strip(line,width):
    return LineString(line).buffer(width/2,cap_style='flat',join_style='mitre')


def model_roads():
    """Base road layers, later overlays, and planted median interiors."""
    base=[]
    for file,dtype,scale in [('art/3d/paving.bin.gz','<i2',16),('art/tsinghua/street-mesh.bin.gz','<i4',100)]:
        rows=np.frombuffer(gzip.decompress((ROOT/file).read_bytes()),dtype).reshape(-1,7)
        base.extend(polygons(rows[rows[:,6]>0,:6].reshape(-1,3,2)/scale))
    overlays=[]; beds=[]
    surfaces=read('art/3d/surfaces.json')
    for road in surfaces['citySections']:
        horizontal=road['axis']=='x'
        def xy(station,offset):
            return (station,offset) if horizontal else (offset,station)
        for a,b in zip(road['sections'],road['sections'][1:]):
            station=(a[0]+b[0])/2
            def band(la,ra,lb,rb):
                return Polygon([xy(a[0],la),xy(a[0],ra),xy(b[0],rb),xy(b[0],lb)])
            opening=any(lo<=station<=hi for lo,hi in road['openings'])
            # The painted splitter nose ends at the first open intersection.
            planted=road['name']=='颐和园路' and not horizontal and station>182 and not opening
            if planted:
                beds.append(band(a[2],a[3],b[2],b[3]))
                overlays.extend([band(a[1],a[2],b[1],b[2]),band(a[3],a[4],b[3],b[4])])
            else:overlays.append(band(a[1],a[4],b[1],b[4]))
            if opening:continue
            for side in (0,1):
                if any(lo<=station<=hi for lo,hi in road['shoulderOpenings'][side]):continue
                if road['name']=='成府路':
                    j=1 if side==0 else 4
                    # 1.5 m roadside separator followed by the actual cycleway.
                    sign=-1 if side==0 else 1
                    overlays.append(band(a[j]+sign*1.5,a[j]+sign*4.7,b[j]+sign*1.5,b[j]+sign*4.7))
                elif not horizontal and side==1:
                    def width(z):return 1.15+.8*max(0,(z+460)/595) if z<135 else 2.1
                    overlays.append(band(a[4],a[4]+width(a[0]),b[4],b[4]+width(b[0])))
        for link in road['links']:
            overlays.append(strip(link['points'],{'footway':2.2,'cycleway':3.3,'service':4.2}.get(link['kind'],6)))
    avenue=read('data/zhongguancun-avenue.json')
    sec=avenue['sections']
    overlays.append(Polygon([(w,z) for z,w,_,_ in sec]+[(e,z) for z,_,_,e in reversed(sec)]))
    verge=np.array(avenue['junction']['verges'])
    # Street-tree pits (tools/detail/street_trees.py): 1.5 m squares cut into the sidewalk.
    pits=[box(x-.75,z-.75,x+.75,z+.75) for key in ('streetTrees','avenueTrees') for _,x,z,_ in read('art/environment/scene.json').get(key,[])]
    pit_area=union_all(pits) if pits else None
    beds.extend(pits)
    for a,b in zip(sec,sec[1:]):
        mid=(a[0]+b[0])/2
        if a[0]<verge[0,0] or b[0]>verge[-1,0] or any(lo<=mid<=hi for lo,hi in avenue['openings']):continue
        for j,k in [(1,1),(3,2)]:
            offsets=np.interp([a[0],b[0]],verge[:,0],verge[:,k])
            side=Polygon([(a[j],a[0]),(b[j],b[0]),(offsets[1],b[0]),(offsets[0],a[0])])
            overlays.append(side.difference(pit_area) if pit_area is not None else side)
    for link in avenue['sides']:
        overlays.append(strip(link['points'],{'footway':2.45,'cycleway':3.1}.get(link['kind'],4.4)))
    campus=surfaces['campusStreets']
    for site in campus['parking']+campus['bikes']:overlays.append(Polygon(site['ring']))
    for stairs in campus['stairs']:overlays.append(strip(stairs['points'],stairs['width']))
    for bridge in read('data/bridge-crossings.json')+surfaces['bridges']:
        if bridge.get('owner')=='context':continue
        overlays.append(strip(bridge['points'],bridge['width']))
    # A zero-slot polygon at Boya is the explicit planting bed cut into the paving.
    data=np.frombuffer(gzip.decompress((ROOT/'art/3d/paving.bin.gz').read_bytes()),PACK)
    beds.extend(polygons(data[data['slot']==0]['coords']/16))
    return STRtree(base), STRtree(overlays), union_all(beds)


def hits(index,pts,radii):
    found=np.zeros(len(pts),bool)
    i,_=index.query(pts,predicate='dwithin',distance=radii)
    found[i]=True
    return found


def inspect(candidates,roads,extra_pavement=None):
    if not candidates:return np.empty(0,bool)
    x,z,scales=np.array([r[1:] for r in candidates]).T
    pts=points(x,z)
    # The broad/pine templates have a 0.29–0.38 m basal radius at unit scale.
    # Include the trunk at all LODs. Branches and the crown may overhang a road.
    radii=.38*scales
    base,overlays,beds=roads
    blocked=hits(base,pts,radii)
    # Include painted roads in the raster context outside the regional vector core.
    for folder in ['art/3d','art/tsinghua']:
        west,north,east,south=read(folder+'/geography.json')['bounds']
        with Image.open(ROOT/folder/'geography.webp') as im:
            layer=np.asarray(im)
            i=np.floor((x-west)*im.width/(east-west)).astype(int)
            j=np.floor((z-north)*im.height/(south-north)).astype(int)
            valid=(i>=0)&(j>=0)&(i<im.width)&(j<im.height)
            rows=layer[j[valid],i[valid]]
            visible=(rows[:,3]>0)&(rows[:,0]>0)
            if folder.endswith('tsinghua'):visible &= rows[:,3]<254
            blocked[valid]|=visible
    if extra_pavement is not None:blocked |= hits(extra_pavement,pts,radii)
    # Internal seams between adjacent median sections cannot cut a planting bed.
    from shapely import contains, distance
    planted=contains(beds,pts)&(distance(beds.boundary,pts)>radii)
    return (blocked & ~planted) | hits(overlays,pts,radii)


def sprite_candidates(world,scene):
    props={v['sprite']:v['px'] for k,v in read('data/voxel-index.json')['props'].items()
           if k.startswith(('willow-','pine-','deciduous-','upright-','broad-','spreading-'))}
    rows=[];trees=[]
    for obj in world['objects']:
        name,x,y,w,*_=obj
        if name not in props:continue
        dx,dy,width,_=props[name]
        scale=w*8/width
        e,s=ground_xy(x-dx*scale/8,y-dy*scale/8,scene['screenOrigin'])
        rows.append(obj);trees.append([name,e,s,scale])
    areas=[]
    for _,_,rings in world['roads']:
        local=[]
        for ring in rings:
            u,v=np.array(ring).T
            local.append(np.column_stack(ground_xy(u,v,scene['screenOrigin'])))
        areas.append(make_valid(Polygon(local[0],local[1:])))
    return rows,trees,STRtree(areas)


def sprite_key(row):
    return tuple(row[:3])


def accepted_sprites(rows,exclusions):
    blocked={tuple(key) for key in exclusions}
    return [r for r in rows if sprite_key(r) not in blocked]


def publish(refresh=False):
    previous=read(OUTPUT) if OUTPUT.exists() else {'orbit':[],'sprites':[]}
    roads=model_roads()
    sources=[read('art/3d/geography.json')['trees'],read('art/tsinghua/geography.json')['trees'],
             read('art/environment/scene.json')['extraTrees'],read('art/environment/scene.json').get('streetTrees',[]),read('art/environment/scene.json').get('avenueTrees',[])]
    excluded=set()
    for name,group in zip(('PKU','THU','additional mapped','street rows'),sources):
        flags=inspect(group,roads)
        excluded.update((r[1],r[2]) for r,flag in zip(group,flags) if flag)
        print(name,len(group),int(flags.sum()),flush=True)
    world=read_js('art/detail/world.js');scene=read_js('art/scene.js')
    objects,trees,pavement=sprite_candidates(world,scene)
    flags=inspect(trees,roads,pavement)
    sprites=sorted(sprite_key(row) for row,flag in zip(objects,flags) if flag)
    published=dict(orbit=[list(p) for p in sorted(excluded)],sprites=[list(key) for key in sprites])
    print('PKU isometric sprites',len(objects),len(sprites),flush=True)
    if not refresh:
        if published!=previous:raise SystemExit('Tree clearance has changed. Rebuild with --refresh.')
        return
    from refresh_bridge_tiles import refresh as refresh_tiles
    import tiles
    changed=set(sprites)^{tuple(k) for k in previous['sprites']}
    if changed:
        tiles.setup(sprite_exclusions=sprites)
        dirty=[box(x-2,y-2,x+w+2,y+h+2) for key,x,y,w,h,_ in objects if (key,x,y) in changed]
        refresh_tiles(union_all(dirty))
    regional={tuple(r[1:3]) for r in sources[1]}
    changed=regional & (excluded ^ {tuple(p) for p in previous['orbit']})
    if changed or sprites!=[tuple(row) for row in previous['sprites']]:
        from tempfile import TemporaryDirectory
        import sys
        sys.path.insert(0,str(ROOT/'tools/tsinghua'))
        from pixel import build
        with TemporaryDirectory() as tmp:
            build(Path(tmp),tree_changes=changed,tree_exclusions=excluded)
    # Keep the previous selection available for retries until all dependent tiles exist.
    write_json(OUTPUT,published)


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--refresh',action='store_true',help='publish the checked positions and rebake affected tiles')
    args=parser.parse_args()
    publish(args.refresh)
