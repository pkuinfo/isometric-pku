"""Reusable exterior voxels, site-specific gate wall and bicycle shelter."""
import math,random,subprocess,gzip
from pathlib import Path
import numpy as np
from PIL import Image
from mesh_source import TRI
from bake import DETAIL,VOX,ROOT,write_json

class Form:
    def __init__(self):self.v=[];self.c=[];self.m=[]
    def tri(self,a,b,c,col,mat=203):
        self.v.append([a,b,c]);self.c.append(col);self.m.append(mat)
    def quad(self,a,b,c,d,col,mat=203):
        self.tri(a,b,c,col,mat);self.tri(a,c,d,col,mat)
    def box(self,x,y,z,w,h,d,col,mat=203):
        q=[(x+((i&1)>0)*w,y+((i&2)>0)*h,z+((i&4)>0)*d) for i in range(8)]
        for ids in [(0,1,3,2),(4,6,7,5),(0,2,6,4),(1,5,7,3),(2,3,7,6),(0,4,5,1)]:
            self.quad(*(q[i] for i in ids),col,mat)
    def ellipsoid(self,x,y,z,rx,ry,rz,col,rng):
        rings=[]
        for j in range(7):
            lat=math.pi*(j/6-.5);ring=[]
            for k in range(10):
                phi=math.tau*k/10
                jitter=rng.uniform(.85,1.13)
                ring.append((x+rx*math.cos(lat)*math.cos(phi)*jitter,y+ry*math.sin(lat),z+rz*math.cos(lat)*math.sin(phi)*jitter))
            rings.append(ring)
        for j in range(6):
            for k in range(10):
                next_k=(k+1)%10
                shade=rng.uniform(.89,1.11)
                self.quad(rings[j][k],rings[j][next_k],rings[j+1][next_k],rings[j+1][k],np.array(col)*shade)
    def file(self,path):
        a=np.empty(len(self.v),TRI);a['pos']=self.v;a['tint']=np.clip(self.c,0,255);a['mat']=self.m;a.tofile(path)

def tree(style,seed):
    rng=random.Random(seed);f=Form();bark=[99,81,55]
    f.box(-.2,0,-.2,.4,4,.4,bark)
    f.box(-.21,0,-.21,.42,.92,.42,[184,180,158])
    pal={'pine':[62,99,78],'broad':[95,131,74],'upright':[108,141,79],'spreading':[120,146,80]}[style]
    if style=='pine':
        for j in range(5):
            rr=(5-j)*.46
            f.ellipsoid(0,3+j*1.05,0,rr,1.45,rr,pal,rng)
    else:
        radius={'upright':1.6,'spreading':3.4,'broad':2.8}[style]
        for branch in range(8):
            a=math.tau*branch/8;reach=radius*rng.uniform(.35,.7)
            for j in range(4):
                f.box(math.cos(a)*reach*j/4,2.4+j*.41,math.sin(a)*reach*j/4,.23,.55,.23,bark)
            x,z=math.cos(a)*reach,math.sin(a)*reach
            f.ellipsoid(x,5.35+rng.uniform(-.65,.95),z,radius*.67,1.8,radius*.68,pal,rng)
            f.ellipsoid(x-.35,6.1+rng.uniform(-.2,.4),z,radius*.47,1.35,radius*.42,np.array(pal)+[10,13,3],rng)
        f.ellipsoid(0,6.8,0,radius*.62,1.42,radius*.63,np.array(pal)+8,rng)
    return f

def site_props():
    f=Form();skin=[197,152,112];pants=[56,73,88]
    for x in [-.19,.05]:
        f.box(x,0,-.13,.18,.15,.34,[69,57,49]);f.box(x,.13,-.09,.18,.65,.2,pants)
    f.box(-.22,.76,-.12,.44,.54,.27,[150,75,52])
    for x in (-.31,.20):f.box(x,.80,-.1,.13,.45,.17,[179,117,84])
    f.box(-.14,1.3,-.12,.29,.29,.27,skin);f.box(-.15,1.53,-.13,.31,.17,.29,[65,50,45])
    yield 'person',f
    site=Image.open(DETAIL/'site-atlas.png').convert('RGB')
    # The street-facing inscription and actual paving are interpreted from the photo.
    f=Form(); f.box(-.53,0,-6.1,1.06,.38,12.2,[180,176,159]);f.box(-.39,.38,-5.9,.78,2.3,11.8,[145,144,135])
    tile=site.crop((0,0,site.width//2,site.height//2)).resize((58,13),Image.Resampling.BOX)
    for j in range(13):
        for i in range(58):
            f.box(-.47,.33+j*.18,-5.8+i*.20,.14,.18,.20,tile.getpixel((i,12-j)))
    for z in (6.4,10):f.box(-1.3,0,z,.22,3.2,.22,[75,84,81])
    f.box(-1.6,3.05,6.1,3.2,.2,4.3,[91,144,154],207)
    yield 'east-gate',f
    f=Form()
    for x in (-5,-2.5,0,2.5,5):
        for z in (-1.65,1.65):
            f.box(x,0,z,.16,2.35,.16,[124,128,118])
    for i in range(10):
        z=-1.95+i*.39;h=2.38+.6*math.sin((i+.5)*math.pi/10)
        f.box(-5.3,h,z,10.6,.16,.41,[99,115,111],207)
    bike_tile=site.crop((site.width//2,int(site.height*.29),site.width,int(site.height*.445))).resize((28,6),Image.Resampling.BOX)
    for side in (-1,1):
        for i in range(28):
            for j in range(6):
                col=bike_tile.getpixel((i,5-j)); shade=sum(col)/3
                if shade<107 or (j==0 and i%3==0):
                    f.box(-4.6+i*.33,.18+j*.18,side*.39,.29,.18,.18,col)
    yield 'cycle-shelter',f
    f=Form();f.box(-.75,.45,-.2,1.5,.12,.45,[136,105,74]);f.box(-.75,.64,-.24,1.5,.31,.09,[142,110,76])
    for x in (-.57,.47):f.box(x,0,-.14,.12,.5,.3,[69,74,69])
    yield 'bench',f

def build(work,exe):
    rows={}
    models=[(style+'-'+str(i),tree(style,1898+i)) for style in ('broad','pine','upright','spreading') for i in range(3)]+list(site_props())
    cfg=work/'prop-bounds';cfg.write_text('-20 -20 20 20 22')
    for name,f in models:
        base=work/('prop-'+name);f.file(base.with_suffix('.tri'))
        output=subprocess.check_output([str(exe),str(base.with_suffix('.tri')),str(base),str(work/'atlas.rgb'),str(cfg)])
        x,y,w,h,n=map(int,output.split())
        file='prop-'+name
        (DETAIL/'sprites'/(file+'.webp')).write_bytes(base.with_suffix('.webp').read_bytes())
        (VOX/(file+'.vxl.gz')).write_bytes(gzip.compress(base.with_suffix('.vxl').read_bytes(),compresslevel=4,mtime=0))
        rows[name]={'sprite':file,'px':[x,y,w,h],'voxels':n}
    write_json(work/'prop-index.json',rows)
if __name__=='__main__':
    import sys
    build(Path(sys.argv[1]),Path(sys.argv[2]))
