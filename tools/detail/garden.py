"""Build reusable forked pine, deciduous and pendulous shoreline crown silhouettes."""
import math
import random
import gzip
import subprocess
import shutil
from pathlib import Path
import numpy as np
from props import Form
from bake import DETAIL, VOX, write_json

def branch(form,start,end,r0,r1,color):
    a=np.array(start);b=np.array(end);axis=b-a;axis=axis/np.linalg.norm(axis)
    cross=np.cross(axis,[0,0,1] if abs(axis[2])<.9 else [1,0,0]);cross/=np.linalg.norm(cross)
    normal=np.cross(axis,cross)
    ends=[[],[]]
    for i in range(6):
        v=cross*math.cos(i*math.tau/6)+normal*math.sin(i*math.tau/6)
        ends[0].append(a+r0*v);ends[1].append(b+r1*v)
    for i in range(6):form.quad(ends[0][i],ends[0][(i+1)%6],ends[1][(i+1)%6],ends[1][i],color,210)

def crown(kind,seed):
    f=Form();r=random.Random(seed);pine=kind=='pine';willow=kind=='willow'
    bark=[85,72,59] if pine else [105,98,75]
    root=[0,0,0];fork=[.18,2.7,.08]
    branch(f,root,fork,.35,.24,bark)
    for i in range(9 if pine else 12):
        theta=i*2.4+r.uniform(-.2,.2);rad=r.uniform(1.5,3.4)
        level=r.uniform(3.4,6.3)
        elbow=[math.cos(theta)*rad*.55,level,math.sin(theta)*rad*.55]
        end=[math.cos(theta)*rad,level+r.uniform(.4,1.3),math.sin(theta)*rad]
        branch(f,fork,elbow,.17,.10,bark);branch(f,elbow,end,.10,.055,bark)
        col=np.array([62,91,69] if pine else ([114,136,78] if willow else [99,128,71]))
        for k in range(5):
            phi=k*math.tau/5
            x=end[0]+math.cos(phi)*r.uniform(.35,.97);z=end[2]+math.sin(phi)*r.uniform(.35,.97);y=end[1]+r.uniform(-.1,.52)
            foliage=col*r.uniform(.85,1.1)
            f.ellipsoid(x,y,z,1.10 if pine else .79,.43 if pine else .81,.86,foliage,r)
            if willow:
                for j in range(3):
                    ang=phi+r.uniform(-.3,.3);length=r.uniform(1.8,3.9)
                    t0=[x,y,z]
                    for n in range(1,5):
                        t=n/4
                        t1=[x+math.cos(ang)*(.9*t+.22*math.sin(t*math.pi)),y-t*length,z+math.sin(ang)*.76*t]
                        branch(f,t0,t1,.10*(1-t)+.04,.055,foliage*.85)
                        f.ellipsoid(t1[0],t1[1]+.18,t1[2],.16,.48,.20,foliage,r)
                        t0=t1
    return f

def bake_garden(work,exe,atlas):
    rows={};cfg=work/'garden.bounds';cfg.write_text('-8 -8 8 8 15')
    for kind in ['willow','pine','deciduous']:
        for i in range(2):
            key=kind+'-garden-'+str(i);f=crown(kind,418+i)
            base=work/key;f.file(base.with_suffix('.tri'))
            result=subprocess.check_output([str(exe),str(base.with_suffix('.tri')),str(base),str(atlas),str(cfg),'.10'])
            x,y,w,h,n=map(int,result.split());stem='prop-'+key
            shutil.copyfile(base.with_suffix('.webp'),DETAIL/'sprites'/(stem+'.webp'))
            (VOX/(stem+'.vxl.gz')).write_bytes(gzip.compress(base.with_suffix('.vxl').read_bytes(),mtime=0))
            rows[key]=dict(sprite=stem,px=[x,y,w,h],cell_m=.10,voxels=n)
    write_json(DETAIL/'garden-props.json',rows)
