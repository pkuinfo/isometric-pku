"""Bake selected architecture and previously omitted landscape objects at individual detail scales."""
import gzip
import json
import shutil
import struct
import subprocess
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from bake import ROOT, DETAIL, VOX, filename, write_json, local
from mesh_source import TRI

# Known source IDs with individually authored architecture in the released scene.
PICKS={1,45,54,96,105,108,154,163,165,166,167,168,169,170,195,224,870,983,8,15,18,48,90,91,92,101,138,181,183,184,185,187,249,337,804,117,124,126,127,192,193}
SMALL_PLAQUES={1103,1118,1120,1122,1125,1126,1129,1133}

def read(path):
    return json.loads(path.read_bytes())

def prepare_atlas(work):
    image=Image.open(DETAIL/'landmark-materials.png').convert('RGB').resize((256,256),Image.Resampling.BOX)
    values=np.array(image,dtype='float32')
    for i in range(16):
        y,x=divmod(i,4)
        tile=values[y*64:y*64+64,x*64:x*64+64]
        tile+=128-tile.mean(axis=(0,1))
    path=work/'landmark.rgb'
    np.clip(values,0,255).astype('u1').tofile(path)
    return path

def refine(work,exe):
    attrs=read(work/'mesh.json')
    landscape=read(work/'landscape.json')
    buildings={f['id']:f for f in read(ROOT/'data/campus.geojson')['features'] if f['properties']['kind']=='building'}
    atlas=prepare_atlas(work)
    from garden import bake_garden
    bake_garden(work,exe,atlas)
    tasks=[(k,v,False) for k,v in attrs.items() if v['pick'] in PICKS]
    tasks.extend((k,v,True) for k,v in landscape.items())
    from engineering import engineering_mesh
    engineering='relation/15596323'
    engineering_mesh(local(buildings[engineering]),work/'engineering-custom.tri')
    tasks.append((engineering,{'name':'新奥工学大楼','pick':None},False))
    results=[]
    for ident,meta,is_site in tasks:
        pos=meta['pick']; stem=filename(ident)
        tri_file=work/(str(pos)+'.tri') if pos else work/'engineering-custom.tri'
        arr=np.memmap(tri_file,dtype=TRI,mode='r')
        points=arr['pos'].reshape(-1,3)
        if is_site:
            e,s=meta['center'];bounds=(e-32,s-32,e+32,s+32)
            center=meta['center']
        else:
            geo=local(buildings[ident]);l,t,r,b=geo.bounds;bounds=(l-16,t-16,r+16,b+16)
            center=[round(geo.centroid.x,2),round(geo.centroid.y,2)]
        l,t,r,b=bounds
        valid=points[(points[:,0]>=l)&(points[:,0]<=r)&(points[:,2]>=t)&(points[:,2]<=b)&(points[:,1]>=-3)&(points[:,1]<=75)]
        if not len(valid):raise ValueError('Geometry outside '+ident)
        extent=np.ptp(valid,axis=0)
        # Bound peak working memory while keeping the finest geometry on small carvings.
        target=.05 if is_site or pos in (54,96) else .10
        cell=next(c for c in [target,.08,.10,.125,.15,.16,.18,.2] if c>=target and np.prod(np.ceil(extent/c)+5)<172000000)
        cfg=work/'fine.bounds';cfg.write_text(' '.join(str(n) for n in (*bounds,75)))
        dest=work/'fine-baked'
        res=subprocess.check_output([str(exe),str(tri_file),str(dest),str(atlas),str(cfg),str(cell)])
        x,y,w,h,n=map(int,res.split())
        if not is_site:
            prev=DETAIL/'sprites'/(stem+'.webp')
            before=work/('before-'+stem+'.webp')
            if prev.exists() and not before.exists():shutil.copyfile(prev,before)
        shutil.copyfile(dest.with_suffix('.webp'),DETAIL/'sprites'/(stem+'.webp'))
        with open(VOX/(stem+'.vxl.gz'),'wb') as file:
            with gzip.GzipFile(fileobj=file,mode='wb',compresslevel=4,mtime=0) as output,open(dest.with_suffix('.vxl'),'rb') as src:
                shutil.copyfileobj(src,output)
        row=dict(id=ident,name=meta['name'],sprite=stem,px=[x,y,w,h],voxels=n,cell_m=cell,center=center,
                 source=('OSM + site-specific engineering reconstruction' if pos is None else 'PKU-3D 2.0.0 · site-effective'),
                 kind='landscape' if is_site else 'building')
        results.append(row)
        print(row['name'],cell,n,flush=True)
    write_json(ROOT/'data/landmark-detail.json',results)
    trees=read(work/'site-trees.json')
    write_json(ROOT/'data/garden-canopy.json',[{k:t[k] for k in ('id','type','point','height','zoneLabel') if k in t} for t in trees])
if __name__=='__main__':refine(Path(sys.argv[1]),Path(sys.argv[2]))
