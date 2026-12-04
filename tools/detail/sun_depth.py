"""Bake static visibility for the roofs, bridge decks and ground from the released orbit meshes."""
import gzip
import struct
import subprocess
import sys
import tempfile
import numpy as np
from PIL import Image
from geography import OUT,load
from orbit_assets import PACK

def build(exe):
    info=load(OUT/'geography.json');catalog=load(OUT/'catalog.json')
    models=[m for m in catalog['models'] if m['id'] not in catalog.get('buildingAliases',{})]
    west,north,_,_=info['bounds'];h=np.fromfile(OUT/'terrain.dat','<i2').reshape(info['rows'],info['cols'])/100
    def ground(x,z):return h[np.clip(round((z-north)/4),0,h.shape[0]-1),np.clip(round((x-west)/4),0,h.shape[1]-1)]
    width,height=3904,2592
    with tempfile.TemporaryFile() as result:
        with subprocess.Popen([exe],stdin=subprocess.PIPE,stdout=result) as child:
            writer=child.stdin;writer.write(f'{width} {height} -1264 -752 0.625 -0.72 -0.52\n'.encode())
            for m in models:
                x,y,z=m['origin'];y+=info['offsets'].get(m['id'],ground(x,z))
                data=gzip.decompress((OUT/'models'/(m['file']+'.bin.gz')).read_bytes())
                assert len(data)==m['detail']*22
                writer.write(struct.pack('<I3f',m['detail'],x,y,z));writer.write(data)
            deck=[]
            for b in load(OUT/'surfaces.json')['bridges']:
                if b['part']!='span':continue
                p=np.array(b['points']);level=max(ground(*v) for v in p)+5.15
                for a,c in zip(p,p[1:]):
                    d=c-a;n=np.array([-d[1],d[0]])/np.linalg.norm(d)*b['width']/2
                    q=np.array([[v[0],level,v[1]] for v in [a+n,a-n,c-n,c+n]])
                    deck.extend(q[[[0,1,2],[0,2,3]]])
            for tri in deck:
                origin=tri.mean(axis=0);out=np.zeros(1,PACK);out['xyz']=np.rint((tri-origin)*64)
                writer.write(struct.pack('<I3f',1,*origin));writer.write(out.tobytes())
            writer.close()
        if child.returncode:raise RuntimeError('depth rasterization failed')
        result.seek(0);arr=np.fromfile(result,'<u2').reshape(height,width)
        Image.fromarray(np.stack([arr>>8,arr&255,np.zeros_like(arr)],axis=2).astype('u1')).save(OUT/'sun-depth.png')
if __name__=='__main__':build(sys.argv[1])
