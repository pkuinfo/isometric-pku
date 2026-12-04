"""Restore the PKU-3D label UVs and the photographed Shaoyuan restaurant fascia.

Run extract with the 1.5.6 checkout, release archive and site-effective checkout.
The compact UV table follows source triangle order, including clipped/curved signs.
"""
import argparse
import base64
import gzip
import hashlib
import io
import json
import zipfile
from collections import defaultdict
from pathlib import Path

import numpy as np
from PIL import Image
from bake import ROOT, write_json
from overview_pack import read_overview, write_overview
from fetch_mesh import manifest
from mesh_source import TRI, scene_buffers

# Photo comparison of the upper windows on these two octagonal residences.
OMIT = {'way/445014559', 'way/568832327'}
TABLE = ROOT/'data/sign-uv.json'
ATLAS = ROOT/'art/3d/signs.webp'
WIDTH, HEIGHT = 2048, 2112
UV_RECORD = np.dtype([('index','<u4'),('uv','<f4',(3,2))])


def image_uv(verts,r):
    uv=verts[:,6:]*r[26:28]+r[24:26]
    # Store image coordinates from the top left. The photo uses
    # an unflipped 1024 x 512 array layer in the source shader.
    if r[20]==54:
        uv[:,0]=np.clip(uv[:,0]*1024,.5,414-.5)
        uv[:,1]=2048+np.clip(uv[:,1]*512,.5,58-.5)
    else:
        uv[:,0]*=2048
        uv[:,1]=(1-uv[:,1])*2048
    return uv


def extract(tag, archive, effective):
    folder=effective/'app/assets/runtime-v46/scene'
    scenes=[manifest(tag),json.loads((folder/'site-effective.json').read_bytes())]
    catalog=json.loads((ROOT/'data/voxel-index.json').read_bytes())
    releases={r['id']:int(r['source'][7]) for r in catalog['buildings']+catalog['landscapes']
              if r.get('source','').startswith('PKU-3D ')}
    atlas_bytes=(folder/scenes[1]['atlas']).read_bytes()
    assert all(hashlib.sha256(atlas_bytes).hexdigest()==s['atlasSha256'] for s in scenes)
    atlas=Image.new('RGBA',(WIDTH,HEIGHT))
    atlas.paste(Image.open(io.BytesIO(atlas_bytes)),(0,0))
    src=(effective/'app/src/restaurant124-texture321.js').read_text()
    photo=json.JSONDecoder().raw_decode(src.split('const layer=',1)[1])[0]
    raw=base64.b64decode(photo['url'].split(',',1)[1])
    assert hashlib.sha256(raw).hexdigest()==photo['sha256']
    atlas.paste(Image.open(io.BytesIO(raw)).convert('RGBA'),(0,2048))
    atlas.save(ATLAS,lossless=True,method=6)
    table=defaultdict(list)
    with zipfile.ZipFile(archive) as z:
        for version,(repo,scene) in enumerate(zip([tag,effective],scenes),1):
            props=[f['properties'] for f in json.loads((repo/'app/data/campus.json').read_bytes())['features']]
            ids={int(p['pickId']):p['id'] for p in props if releases.get(p['id'])==version}
            view,vertices=scene_buffers(z,scene,folder if version==2 else None)
            for bucket in scene['buckets']:
                rows=view(bucket['data'],'<f4').reshape(-1,28)
                for r in rows[(rows[:,20]==8)|((rows[:,20]==54)&(rows[:,21]==124))]:
                    ident=ids.get(int(r[21]))
                    if ident is None:continue
                    uv=image_uv(vertices(bucket['mesh']),r)
                    table[ident].extend(uv.reshape(-1,6).round(4).tolist())
    write_json(TABLE,table)


def face_indices(faces):
    return np.flatnonzero((faces['mat']==8)|(faces['mat']==54))


def voxel_uv(tri_path, ident, faces, table):
    indices=face_indices(faces)
    if not len(indices):return
    uv=np.asarray(table[ident],dtype='f4').reshape(-1,3,2)
    if len(uv)!=len(indices):raise ValueError(f'Sign face count changed for {ident}')
    records=np.empty(len(indices),UV_RECORD)
    records['index']=indices
    records['uv']= -1 if ident in OMIT else uv
    records.tofile(str(tri_path)+'.uv')
    texture=tri_path.parent/'signs.rgba'
    if not texture.exists():texture.write_bytes(Image.open(ATLAS).convert('RGBA').tobytes())


def publish():
    from orbit_assets import OUT, PACK, write_gz
    table=json.loads(TABLE.read_bytes())
    catalog=json.loads((OUT/'catalog.json').read_bytes())
    if catalog.get('signTexture'):return
    far=np.frombuffer(read_overview(OUT/'campus.bin.gz'),PACK)
    result=bytearray()
    for m in catalog['models']:
        ident=m['id']; start=m['offset']//PACK.itemsize
        overview=far[start:start+m['count']]
        if ident in table:
            path=OUT/'models'/(m['file']+'.bin.gz')
            near=np.frombuffer(gzip.decompress(path.read_bytes()),PACK)
            # The sentinel comes directly from the source material; white plaster remains geometry.
            def label_faces(layer):
                return layer['surface']==254
            white=label_faces(near)
            uv=np.asarray(table[ident]).reshape(-1,3,2)
            if np.count_nonzero(white)!=len(uv):raise ValueError(f'Unexpected sign geometry: {ident}')
            if ident not in OMIT:
                xyz=near['xyz'][white].astype(int)
                m['signs']=np.concatenate([xyz,np.rint(uv*16).astype(int)],axis=2).ravel().tolist()
            near=near[~white];m['detail']=len(near)
            write_gz(path,near.tobytes())
            overview=overview[~label_faces(overview)]
            for part in m.get('parts',[]):
                path=OUT/'parts'/(m['file']+'-'+part[0]+'.bin.gz')
                a=np.frombuffer(gzip.decompress(path.read_bytes()),PACK)
                keep=~label_faces(a)
                if not keep.all():
                    write_gz(path,a[keep].tobytes());part[1]=int(keep.sum())
        m.update(offset=len(result),count=len(overview))
        result.extend(overview.tobytes())
    write_overview(OUT/'campus.bin.gz',result)
    catalog['geometryRevision']=hashlib.sha256(result).hexdigest()[:16]
    catalog['signTexture']={'file':ATLAS.name,'size':[WIDTH,HEIGHT]}
    write_json(OUT/'catalog.json',catalog)


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('command',choices=['extract','publish'])
    parser.add_argument('sources',nargs='*',type=Path)
    args=parser.parse_args()
    if args.command=='extract':extract(*args.sources)
    else:publish()
