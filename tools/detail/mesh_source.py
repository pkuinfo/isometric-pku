"""Decode the published PKU-3D 1.5.6 package and collect building triangles."""
from collections import defaultdict
from functools import lru_cache
import gzip
import hashlib
import json
import sys
import subprocess
import zipfile
from pathlib import Path

import numpy as np
from shapely.geometry import shape
from fetch_mesh import manifest

ROOT=Path(__file__).resolve().parents[2]
TRI=np.dtype([('pos','<f4',(3,3)),('tint','u1',(3,)),('mat','u1')])

def scene_buffers(z, scene, scene_dir=None):
    expected={f['path']:f['sha256'] for f in json.loads(z.read('manifest.json'))['files']}
    @lru_cache(maxsize=14)
    def chunk(n):
        c=scene['chunks'][n]
        if scene_dir is not None:
            raw=(scene_dir/c['file']).read_bytes()
        else:
            digest=expected['app/'+scene['base']+c['file']]
            raw=z.read('blobs/'+digest)
            if hashlib.sha256(raw).hexdigest()!=digest:raise ValueError(c['file'])
        buf=gzip.decompress(raw)
        stride=c['shuffle']
        if stride:
            # Some chunk lengths are not multiples of the transpose stride.
            restored=np.empty(len(buf),np.uint8); src=np.frombuffer(buf,np.uint8); start=0
            for i in range(stride):
                dest=restored[i::stride]; dest[:]=src[start:start+len(dest)];start+=len(dest)
            buf=restored.tobytes()
        if hashlib.sha256(buf).hexdigest()!=c['sha256']:raise ValueError('Decoded '+c['file'])
        return buf
    def view(ref,dtype):
        return np.frombuffer(chunk(ref['chunk']),dtype,offset=ref['offset'],count=int(ref['length']*4/np.dtype(dtype).itemsize))
    @lru_cache(maxsize=64)
    def vertices(mesh_id):
        mesh=scene['meshes'][mesh_id]
        verts=view(mesh['buffer'],'<f4').reshape(-1,8)
        if mesh.get('indices'):verts=verts[view(mesh['indices'],'<u2' if mesh['indexType']=='uint16' else '<u4')]
        return verts
    return view, vertices

def prepare(repo,archive,work,landscape=False,effective=False):
    work.mkdir(parents=True,exist_ok=True)
    scene=manifest(repo)
    if effective:
        scene_dir=repo/'app/assets/runtime-v46/scene'
        scene=json.loads((scene_dir/'site-effective.json').read_bytes())
    records=json.loads((repo/'app/data/campus.json').read_bytes())['features']
    gis=json.loads((ROOT/'data/campus.geojson').read_text())['features']
    footprint={f['id']:shape(f['geometry']) for f in gis if f['properties']['kind']=='building'}
    matched={int(f['properties']['pickId']):f['properties'] for f in records
             if f['properties']['kind']=='building' and f['properties']['id'] in footprint}
    if landscape:
        matched={int(f['properties']['pickId']):f['properties'] for f in records
                 if f['properties']['kind']=='heritage' or f['properties']['id']=='way/272349094'}
    if effective and not landscape:
        from landmarks import PICKS
        matched={k:v for k,v in matched.items() if k in PICKS}
    with zipfile.ZipFile(archive) as z:
        view, vertices=scene_buffers(z,scene,scene_dir if effective else None)
        outputs={i:open(work/(str(i)+'.tri'),'wb') for i in matched}
        counts=defaultdict(int)
        from sign_surfaces import voxel_uv, image_uv
        sign_uv=defaultdict(list)
        hall_batches=[]
        def emit(ident,verts,instances):
            for begin in range(0,len(instances),max(1,400000//len(verts))):
                rows=instances[begin:begin+max(1,400000//len(verts))]
                mats=rows[:,:16].reshape(-1,4,4)
                world=verts[:,:3]@mats[:,:3,:3]+mats[:,None,3,:3]
                out=np.empty((len(rows),len(verts)//3),dtype=TRI)
                out['pos']=world.reshape(len(rows),-1,3,3)
                out['tint']=np.clip(rows[:,None,16:19]*255,0,255).astype(np.uint8)
                out['mat']=np.clip(rows[:,None,20],0,255).astype(np.uint8)
                if ident==1119:
                    from carving_texture import face_colours
                    for i in np.flatnonzero((rows[:,20]>=48)&(rows[:,20]<=53)):
                        out['tint'][i]=face_colours(repo,verts,rows[i])
                for row in rows[(rows[:,20]==8)|((rows[:,20]==54)&(rows[:,21]==124))]:
                    sign_uv[ident].extend(image_uv(verts,row).reshape(-1,6))
                out.tofile(outputs[ident]);counts[ident]+=out.size
        for bucket in scene['buckets']:
            inst=view(bucket['data'],'<f4').reshape(-1,28)
            # iMeta.y is the source building picking ID.
            ids=inst[:,21].astype(int)
            owners=set(ids)&matched.keys()
            if not owners:continue
            verts=vertices(bucket['mesh'])
            if len(verts)==0:continue
            for ident in owners:
                instances=inst[ids==ident]
                if effective and ident==45:
                    hall_batches.append((bucket['mesh'],bucket['key'],instances))
                else:
                    emit(ident,verts,instances)
        if hall_batches:
            payload=[dict(key=key,rows=rows.tolist()) for _,key,rows in hall_batches]
            result=subprocess.run(['node',str(Path(__file__).with_name('hall_frames.cjs')),str(repo)],
                                  input=json.dumps(payload),capture_output=True,text=True)
            if result.returncode:raise RuntimeError(result.stderr)
            for (mesh,_,rows),fitted in zip(hall_batches,json.loads(result.stdout),strict=True):
                emit(45,vertices(mesh),np.asarray(fitted,dtype=rows.dtype))
        for f in outputs.values():f.close()
        for ident,coords in sign_uv.items():
            path=work/(str(ident)+'.tri')
            owner=matched[ident]['id']
            voxel_uv(path,owner,np.memmap(path,TRI,mode='r'),{owner:coords})
        if effective and 187 in outputs:
            # Four-storey wings retain their 16.5 m roof. Only the local fifth
            # storey rises to the 20.7 m maximum recorded at acceptance.
            path=work/'187.tri'
            faces=np.fromfile(path,dtype=TRI)
            y=faces['pos'][:,:,1]
            top=float(y.max())
            y+=np.maximum(y-16.5,0)*(20.7-top)/(top-16.5)
            faces.tofile(path)
        if 40 in outputs:
            from gym_roof import calibrate
            gym_path=work/'40.tri'
            faces=np.fromfile(gym_path,dtype=TRI)
            calibrate(faces)
            faces.tofile(gym_path)
    meta={p['id']:{'pick':i,'tris':counts[i],'name':p.get('name',''),
                   'height':p.get('height'),'heightBasis':p.get('heightSource',''),
                   'style':p.get('architecture',{}).get('style',''),
                   'source':p.get('source',''),'roof':p.get('roofTreatment','')}
          for i,p in matched.items() if counts[i]}
    if landscape:
        for f in records:
            ident=f['properties']['id']
            if ident in meta:
                c=shape(f['geometry']).centroid
                meta[ident]['center']=[round(c.x,3),round(c.y,3)]
        (work/'landscape.json').write_text(json.dumps(meta,ensure_ascii=False))
        if effective:
            (work/'site-trees.json').write_text(json.dumps(scene['campus']['trees'],ensure_ascii=False))
        print(len(meta),'landscapes;',sum(counts.values()),'triangles')
        return
    (work/'mesh.json').write_text(json.dumps(meta,ensure_ascii=False))
    if effective:return
    (ROOT/'data/model-reference.json').write_text(json.dumps(meta,ensure_ascii=False,separators=(',',':')))
    (work/'trees.json').write_text(json.dumps(scene['campus']['trees'],ensure_ascii=False))
    print(len(meta),'models;',sum(counts.values()),'triangles')

if __name__=='__main__':prepare(*map(Path,sys.argv[1:4]),landscape='--landscape' in sys.argv,effective='--effective' in sys.argv)
