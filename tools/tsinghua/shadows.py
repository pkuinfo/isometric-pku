"""Bake regional building shadows from the published geometry, using the map light direction."""
import gzip
import json
import struct
import subprocess
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from features import OUT,ROOT,write
from ground import W,N,E,S,STEP
def build(cache):
    exe=cache/'sun-depth';subprocess.run(['c++','-O3',str(ROOT/'tools/detail/sun_depth.cpp'),'-o',str(exe)],check=True)
    info=json.loads((OUT/'geography.json').read_bytes());models=json.loads((OUT/'catalog.json').read_bytes())['models']
    z=np.fromfile(OUT/'terrain.dat','<i2').reshape(info['rows'],info['cols'])/100
    def height(x,y):
        u=(x-W)/STEP;v=(y-N)/STEP;i=int(u);j=int(v);a=u-i;b=v-j
        if a+b<=1:return z[j,i]+a*(z[j,i+1]-z[j,i])+b*(z[j+1,i]-z[j,i])
        return z[j+1,i+1]+(1-a)*(z[j+1,i]-z[j+1,i+1])+(1-b)*(z[j,i+1]-z[j+1,i+1])
    lo,top=290,-2780;step=.85;w,h=3350,3520
    raw=cache/'sun.raw'
    with raw.open('wb') as f,subprocess.Popen([exe],stdin=subprocess.PIPE,stdout=f) as child:
        child.stdin.write(f'{w} {h} {lo} {top} {step} -.72 -.52\n'.encode())
        for m in models:
            x,y,s=m['origin'];y+=info['offsets'].get(m['id'],height(x,s))   # model_ground.py offsets, as orbit.js places them
            payload=gzip.decompress((OUT/'models'/(m['file']+'.bin.gz')).read_bytes())
            child.stdin.write(struct.pack('<I3f',m['detail'],x,y,s));child.stdin.write(payload)
        child.stdin.close()
    if child.returncode:raise RuntimeError(child.returncode)
    buf=np.fromfile(raw,'<u2').reshape(h,w);Image.fromarray(np.stack([buf>>8,buf&255,np.zeros_like(buf)],axis=2).astype('u1')).save(OUT/'sun-depth.png')
    info['sunBounds']=[lo,top,w*step,h*step];write(OUT/'geography.json',info)
if __name__=='__main__':build(Path(sys.argv[1]))
