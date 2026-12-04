"""Publish geographically aligned, two-resolution geometry for the orbit camera."""
import gzip
import json
import struct
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from bake import ROOT, local
from mesh_source import TRI
from overview_pack import write_overview

OUT = ROOT / 'art/3d'
PACK = np.dtype([('xyz','<i2',(3,3)),('rgb','u1',(3,)),('surface','u1')])
SCALE = 64  # signed local coordinates, in 1/64 metre
def read(path):
    return json.loads(path.read_bytes())

def write_gz(path, payload):
    path.write_bytes(gzip.compress(payload, compresslevel=4, mtime=0))

def encode(tris, centre, step, budget, keep_above=None):
    p = tris['pos']
    normal = np.cross(p[:,1]-p[:,0],p[:,2]-p[:,0])
    # Collapse shared vertices together; never punch holes by discarding small faces by area.
    fine = len(tris)<=budget
    relative=(p-centre).astype('f4')
    for _ in range(16):
        grid = 1/SCALE if fine else step
        cells=np.rint(relative/grid).astype('i4')
        if keep_above is not None:
            cells=np.rint(cells*(grid*SCALE)).astype('i4')
            upper = p[:,:,1] >= keep_above
            cells[upper] = np.rint(relative[upper]*SCALE).astype('i4')
        delta=np.cross(cells[:,1]-cells[:,0],cells[:,2]-cells[:,0])
        keep=np.flatnonzero(delta.any(axis=1))
        if len(keep)<=budget:break
        step *= max(1.25,min(2.5,(len(keep)/budget)**.5))
    packed = np.empty(len(keep),dtype=PACK)
    packed['xyz'] = cells[keep] if keep_above is not None else np.rint(cells[keep]*(grid*SCALE)).astype('<i2')
    rgb = tris['tint'][keep].astype('f4')
    mat = tris['mat'][keep]
    dominant = np.abs(normal[keep]).argmax(axis=1)
    swatch = np.where(dominant==1,11,2)
    swatch = np.where(mat==18,np.where(rgb[:,0]>rgb[:,1]*1.18,1,0),swatch)
    swatch = np.where(np.isin(mat,[19,25]),np.where(rgb[:,1]>rgb[:,0]*1.18,5,np.where(rgb[:,0]>rgb[:,1]*1.26,6,4)),swatch)
    swatch = np.where(mat==20,np.where(rgb[:,2]>rgb[:,0]*1.1,8,np.where(rgb[:,0]>rgb[:,1]*1.5,9,10)),swatch)
    for types,value in [([5,28,44],12),([9,29,32,37,43],15),([24],13)]:
        swatch = np.where(np.isin(mat,types),value,swatch)
    packed['surface'] = np.where((mat>=200)&(mat<=215),mat-200,swatch)
    # Keep source label faces identifiable until UVs are attached at publication.
    packed['surface'][np.isin(mat,[8,54])]=254
    packed['rgb'] = tris['tint'][keep]
    return packed

def preserve_roof_levels(coarse, detail, keep_above=None):
    # The landmark has a documented peak and several broad low roofs. Keep the
    # overview topology, but snap each vertical bin to an actual roof elevation.
    y = coarse['xyz'][:,:,1]
    levels = np.unique(y).astype(int)
    points = detail['xyz'].astype(float)
    heights = points[:,:,1].astype(int)
    areas = np.abs(np.cross(points[:,1]-points[:,0], points[:,2]-points[:,0])[:,1])
    weights = np.repeat(areas * (np.ptp(heights,axis=1) <= 2), 3)
    heights = heights.ravel()
    bins = np.searchsorted((levels[:-1]+levels[1:])/2, heights)
    corrected = levels.copy()
    for i in range(1,len(levels)-1):
        if keep_above is not None and levels[i]>=keep_above:break
        use = (bins==i) & (weights>0)
        if use.any():
            observed = heights[use]
            corrected[i] = observed.min()+np.bincount(observed-observed.min(), weights[use]).argmax()
    corrected[0],corrected[-1] = heights.min(),heights.max()
    y[:] = corrected[np.searchsorted(levels,y)]

def export(base, fine):
    OUT.mkdir(exist_ok=True)
    detail=OUT/'models'; detail.mkdir(exist_ok=True)
    geo=read(ROOT/'data/voxel-index.json')
    features={f['id']:f for f in read(ROOT/'data/campus.geojson')['features']}
    meta=read(base/'mesh.json')
    upgraded={**read(fine/'mesh.json'),**read(fine/'landscape.json')}
    scene=json.loads((ROOT/'art/scene.js').read_text().split('=',1)[1].strip().rstrip(';'))
    world=json.loads((ROOT/'art/detail/world.js').read_text().split('=',1)[1].strip().rstrip(';'))
    rows=[*geo['buildings'],*geo['landscapes']]
    ox,oy=scene['screenOrigin']
    def ground(x,y):
        a=(x-ox)/(3*.7071067812); b=(y-oy)/(3*.3535533906)
        return [(b+a)/2,(b-a)/2]
    assets=[]; instances=[]
    props={p['sprite']:p for p in geo['props'].values()}
    for name,x,y,w,h,_ in world['objects']:
        if name not in props:continue
        dx,dy,width,_=props[name]['px']; scale=w*8/width
        e,s=ground(x-dx*scale/8,y-dy*scale/8)
        if name in ('prop-east-gate','prop-cycle-shelter'):
            rows.append(dict(id=name[5:],sprite=name,prop=True,center=[e,s]))
        else:instances.append([name[5:],round(e,2),round(s,2),round(scale,3)])
    far=bytearray()
    for row_index,row in enumerate(rows):
        if row_index%30==0:print('Geometry',row_index,'/',len(rows),flush=True)
        ident=row['id']; stem=row['sprite']
        external=row.get('prop',False)
        if ident=='relation/15596323':src=fine/'engineering-custom.tri'
        elif external or row.get('source')=='footprint reconstruction':src=base/(stem+'.tri')
        elif row.get('source','').startswith('PKU-3D 2'):src=fine/(str(upgraded[ident]['pick'])+'.tri')
        else:src=base/(str(meta[ident]['pick'])+'.tri')
        tris=np.fromfile(src,dtype=TRI)
        e,s=row['center']
        if external:
            tris['pos'] += [e,0,s]
        else:
            # Published voxel header gives the exact world-space bounds used by the map.
            with gzip.open(ROOT/'data/voxels'/(stem+'.vxl.gz')) as f:
                _,*bounds,cell=struct.unpack('<4s6if',f.read(32))
            low=np.array(bounds[:3])*cell; high=low+np.array(bounds[3:])*cell
            tris=tris[((tris['pos']>=low-.01)&(tris['pos']<=high+.01)).all(axis=(1,2))]
        if ident in features and features[ident]['properties']['kind']=='building' and (not len(tris) or np.ptp(tris['pos'][:,:,1])<.35):
            from facade import make_building
            feature=features[ident]; fallback=base/(stem+'-orbit.tri')
            make_building(feature,local(feature),fallback)
            tris=np.fromfile(fallback,dtype=TRI)
        points=tris['pos'].reshape(-1,3)
        lo=points.min(axis=0);hi=points.max(axis=0);centre=np.round((lo+hi)/2,3)
        size=float((hi-lo).max())
        coarse_budget = 15000 if ident in ('way/33457546','way/188711087') else min(4200,max(280,int(size*27)))
        hall = ident=='way/188711087'
        coarse=encode(tris,centre,max(.14,size/145),coarse_budget,keep_above=24 if hall else None)
        if not len(coarse):coarse=encode(tris,centre,.02,2400)
        fine_mesh=encode(tris,centre,max(.025,size/1200),165000)
        if hall:preserve_roof_levels(coarse,fine_mesh,(24-centre[1])*SCALE)
        else:
            from overview_roofs import register
            register(coarse,fine_mesh)
        assert len(coarse) and len(fine_mesh) and np.max(np.abs(points-centre))*SCALE<32767,ident
        record=dict(id=ident,origin=centre.tolist(),bounds=np.round(np.r_[lo,hi],3).tolist(),
                    offset=len(far),count=len(coarse),detail=len(fine_mesh),file=stem)
        assets.append(record);far.extend(coarse.tobytes())
        write_gz(detail/(stem+'.bin.gz'),fine_mesh.tobytes())
    write_overview(OUT/'campus.bin.gz',far)
    # Invert the fixed-camera ground projection once. The ground has no baked buildings or trees.
    ground_img=Image.open(ROOT/'art/layers/ground.png').convert('RGBA')
    span=3000; pixels=3072; metres=span/pixels
    image=ground_img.transform((pixels,pixels),Image.Transform.AFFINE,
        (3*.7071067812*metres,-3*.7071067812*metres,ox,
         3*.3535533906*metres,3*.3535533906*metres,oy-span*3*.3535533906),
        resample=Image.Resampling.BILINEAR)
    image.save(OUT/'ground.webp',quality=90)
    # The 3D material atlases (albedo + normal/roughness, three sizes) are procedural.
    from material_atlas import publish as publish_materials
    publish_materials()
    (OUT/'catalog.json').write_text(json.dumps(dict(models=assets,trees=instances,groundSpan=span,buildingAliases=read(ROOT/'data/building-aliases.json')),separators=(',',':')))
    from roof_lod import publish as publish_roofs
    publish_roofs()
    from building_parts import publish as publish_parts
    publish_parts(fine)
    from orbit_landscape import publish
    publish(base,fine)
    from sign_surfaces import publish as publish_signs
    publish_signs()
    print(len(assets),'models;',len(instances),'trees;',len(far)//PACK.itemsize,'overview triangles')
if __name__=='__main__':
    export(*map(Path,sys.argv[1:]))
