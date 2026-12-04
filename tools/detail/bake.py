"""Bake native 20 cm building surfaces and their 24 px/m colour sprites."""
import concurrent.futures
import gzip
import hashlib
import json
import os
import subprocess
import shutil
import sys
from pathlib import Path
from PIL import Image
from shapely import affinity
from shapely.geometry import shape

ROOT=Path(__file__).resolve().parents[2]
DETAIL=ROOT/'art/detail'
VOX=ROOT/'data/voxels'
WORLD=[85403.82,0,0,-111034.48,-116.304*85403.82,39.992*111034.48]
def local(f):return affinity.affine_transform(shape(f['geometry']),WORLD)
def filename(ident):return ident.replace('/','-')
def write_json(path,data):path.write_text(json.dumps(data,ensure_ascii=False,separators=(',',':'))+'\n')

def bake(work,exe,mode):
    (DETAIL/'sprites').mkdir(exist_ok=True)
    VOX.mkdir(exist_ok=True)
    metadata=json.loads((work/'mesh.json').read_bytes())
    features=json.loads((ROOT/'data/campus.geojson').read_bytes())['features']
    rows=[f for f in features if f['properties']['kind']=='building' and ((f['id'] in metadata)==(mode=='model'))]
    rawatlas=work/'atlas.rgb'
    rawatlas.write_bytes(Image.open(DETAIL/'material-atlas.png').convert('RGB').resize((256,256),Image.Resampling.BOX).tobytes())
    def one(f):
        ident=f['id']; stem=filename(ident); geom=local(f); p=f['properties']
        minx,minz,maxx,maxz=geom.bounds
        prefix=work/stem
        previous=work/(stem+'.json')
        if os.environ.get('RESUME_BAKE')=='1' and previous.exists() and (DETAIL/'sprites'/(stem+'.webp')).exists() and (VOX/(stem+'.vxl.gz')).exists():
            return json.loads(previous.read_bytes())
        meta=metadata.get(ident)
        if meta:
            triangles=work/(str(meta['pick'])+'.tri')
        else:
            from facade import make_building
            triangles=work/(stem+'.tri')
            make_building(f,geom,triangles)
        height=max(float((meta or {}).get('height') or 0),p['height_m'],20)
        cfg=work/(stem+'.bounds')
        cfg.write_text(f'{minx-16} {minz-16} {maxx+16} {maxz+16} {height*1.7+12}')
        result=subprocess.run([str(exe),str(triangles),str(prefix),str(rawatlas),str(cfg)],capture_output=True)
        if meta and result.returncode==6:
            # All source triangles fell outside this footprint. Keep the OSM building
            # and explicitly downgrade this object instead of moving a remote mesh.
            from facade import make_building
            triangles=work/(stem+'.tri')
            make_building(f,geom,triangles)
            meta=None
            result=subprocess.run([str(exe),str(triangles),str(prefix),str(rawatlas),str(cfg)],capture_output=True)
        if result.returncode:raise RuntimeError(f'{ident}: native bake {result.returncode}: '+result.stderr.decode())
        x,y,w,h,n=map(int,result.stdout.split())
        (VOX/(stem+'.vxl.gz')).write_bytes(gzip.compress(prefix.with_suffix('.vxl').read_bytes(),compresslevel=4,mtime=0))
        shutil.copyfile(prefix.with_suffix('.webp'),DETAIL/'sprites'/(stem+'.webp'))
        row={'id':ident,'sprite':stem,'px':[x,y,w,h],'voxels':n,'center':[round(geom.centroid.x,2),round(geom.centroid.y,2)],
             'source':'PKU-3D 1.5.6' if meta else 'footprint reconstruction'}
        write_json(work/(stem+'.json'),row)
        return row
    with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
        result=[]
        for n,row in enumerate(pool.map(one,rows),1):
            result.append(row)
            if n%50==0:print(mode,n,'/',len(rows),flush=True)
    write_json(work/(mode+'-index.json'),result)
    print('Completed',len(result),'in',mode,flush=True)

if __name__=='__main__':bake(Path(sys.argv[1]),Path(sys.argv[2]),sys.argv[3])
