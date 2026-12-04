"""Procedural 4 × 4 material atlas for the 3D campus (albedo + normal/roughness).

Swatch codes follow voxel.cpp: 0 青砖 grey brick · 1 red brick · 2 render · 3 ashlar stone ·
4 grey 筒瓦 · 5 green glazed tile · 6 terracotta tile · 7 dark membrane roof · 8 彩绘 beam ·
9 red lacquer · 10 wood · 11 flat concrete roof · 12 glass · 13 white panel · 14 metal cladding ·
15 grey paving. Every tile covers REPEAT[sw] metres (see INFO in orbit-materials.js).
Dimensions with evidence: fired brick 240 × 53 mm, 10 mm joints (GB/T 5101); 筒瓦 courses lap
压七露三. Tile pitch, slab sizes and colours are estimates from campus photographs.
Outputs are CC0 generated art; no third-party assets are used.
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter

ROOT=Path(__file__).resolve().parents[2]
OUT=ROOT/'art/3d'
N=512
REPEAT=[1.32,1.32,2.4,1.8,1.05,1.05,1.05,2.8,1.55,1.8,1.8,1.45,4.2,2.2,2.0,1.8]
rng=np.random.default_rng(7)

def grid(n=N):
    v,u=np.mgrid[0:n,0:n]/n
    return u,v

def hash2(ix,iy,seed=0):
    h=(ix.astype(np.int64)*73856093)^(iy.astype(np.int64)*19349663)^(seed*83492791)
    h=(h^(h>>13))*1274126177
    return ((h^(h>>16))&0xffffffff)/4294967295.

def value_noise(u,v,freq,seed=0):
    """Periodic value noise, tileable in [0,1)²."""
    x=u*freq;y=v*freq
    ix=np.floor(x).astype(np.int64);iy=np.floor(y).astype(np.int64)
    fx=x-ix;fy=y-iy;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy)
    f=int(freq)
    a=hash2(ix%f,iy%f,seed);b=hash2((ix+1)%f,iy%f,seed)
    c=hash2(ix%f,(iy+1)%f,seed);d=hash2((ix+1)%f,(iy+1)%f,seed)
    return (a*(1-fx)+b*fx)*(1-fy)+(c*(1-fx)+d*fx)*fy

def fbm(u,v,freq=4,octaves=5,gain=.5,seed=0):
    out=np.zeros_like(u);amp=1;total=0
    for i in range(octaves):
        out+=amp*value_noise(u,v,freq*2**i,seed+i);total+=amp;amp*=gain
    return out/total

def cells(u,v,nx,ny,offset=.5,seed=0):
    """Running-bond cell ids, edge distance (in cell units) and per-cell random."""
    y=v*ny;iy=np.floor(y).astype(np.int64)
    x=u*nx+offset*(iy%2);ix=np.floor(x).astype(np.int64)
    fx=x-ix;fy=y-iy
    rand=hash2(ix%nx,iy%ny,seed)
    return ix,iy,fx,fy,rand

def bricks(u,v,nx,ny,joint,base,tint_sd,mortar,seed,bevel=.5):
    """Masonry: per-brick tint, mortar joints and a height field with soft edges."""
    ix,iy,fx,fy,rand=cells(u,v,nx,ny,.5,seed)
    jx=joint*nx;jy=joint*ny   # joint half-widths in cell units
    edge=np.minimum(np.minimum(fx,1-fx)/jx,np.minimum(fy,1-fy)/jy)
    mortar_mask=np.clip(1-edge,0,1)
    r2=hash2(ix%nx,iy%ny,seed+9);r3=hash2(ix%nx,iy%ny,seed+17)
    colour=np.array(base)[None,None,:]*(1+tint_sd*(rand[...,None]-.5)*2)
    colour=colour*(1+.05*(r2[...,None]-.5))
    colour[...,0]*=1+.06*(r3-.5)
    grain=fbm(u,v,32,4,seed=seed+3)-.5
    colour=colour*(1+.18*grain[...,None])
    albedo=colour*(1-mortar_mask[...,None])+np.array(mortar)[None,None,:]*(1+.12*grain[...,None])*mortar_mask[...,None]
    height=np.clip(edge,0,bevel)/bevel*.6+.4*(1-mortar_mask)   # brick face above the joint
    height=height*(1+.08*(rand-.5))+.05*grain
    rough=.82-.1*mortar_mask
    return albedo,height,rough

def tiles_roof(u,v,base,rib,rough_base,gloss=False,seed=0):
    """筒瓦 roof: half-round caps every 0.21 m across the slope over concave 板瓦 troughs,
    courses lapped every 0.14 m down the slope (v grows downslope) with a cast shadow
    under each course edge. Tile pitch is an estimate from campus photographs."""
    pitch=5          # caps per 1.05 m tile
    x=u*pitch;ix=np.floor(x).astype(np.int64);fx=x-ix
    inCap=np.abs(fx-.5)<.25
    capH=np.sqrt(np.clip(1-((fx-.5)/.25)**2,0,1))*inCap      # 筒瓦 cap ~0.10 m wide
    trough=(1-np.cos((fx-.5)*2*np.pi))*.5*(~inCap)            # 板瓦 concave between caps
    courses=7.5
    y=v*courses;iy=np.floor(y).astype(np.int64);fy=y-iy
    shadow=np.clip(1-fy/.14,0,1)                              # upper course shades the next
    lip=np.clip((fy-.95)/.05,0,1)                             # exposed lower edge (瓦口)
    height=capH*1.0+(1-trough)*.10-fy*.16+lip*.12
    rand=hash2(ix%pitch,iy%8,seed)
    grain=fbm(u,v,24,4,seed=seed+5)-.5
    colour=np.array(base)[None,None,:]*(1+.14*(rand[...,None]-.5)+.16*grain[...,None])
    shade=np.where(inCap,.60+.50*capH,.78+.22*(1-trough))
    shade=shade*(1-.52*shadow)*(1+.12*lip)
    colour=colour*shade[...,None]
    colour=np.where(inCap[...,None],colour*np.array(rib)[None,None,:]/np.array(base)[None,None,:],colour)
    rough=np.full_like(u,rough_base)-.12*inCap*gloss
    if not gloss:
        lime=np.clip(fbm(u,v,8,3,seed=seed+11)-.56,0,1)*3
        colour=colour*(1-lime[...,None]*.1)+np.array([.78,.78,.72])*lime[...,None]*.1
    return colour,height,rough

def flat(u,v,base,noise_amount,freq=16,seed=0,rough=.8):
    g=fbm(u,v,freq,5,seed=seed)-.5
    albedo=np.array(base)[None,None,:]*(1+noise_amount*g[...,None])
    return albedo,g*.5,np.full_like(u,rough)

def panels(u,v,nx,ny,joint,base,seed,depth=.6,rough=.7,tint_sd=.04):
    ix,iy,fx,fy,rand=cells(u,v,nx,ny,0,seed)
    edge=np.minimum(np.minimum(fx,1-fx)/(joint*nx),np.minimum(fy,1-fy)/(joint*ny))
    gap=np.clip(1-edge,0,1)
    g=fbm(u,v,16,4,seed=seed+2)-.5
    albedo=np.array(base)[None,None,:]*(1+tint_sd*(rand[...,None]-.5)*2+.05*g[...,None])
    albedo=albedo*(1-.35*gap[...,None])
    return albedo,np.clip(edge,0,1)*depth+.04*g,np.full_like(u,rough)+.1*gap

def wood(u,v,base,seed):
    planks=6;x=u*planks;ix=np.floor(x).astype(np.int64);fx=x-ix
    rand=hash2(ix%planks,np.zeros_like(ix),seed)
    ring=np.sin((v*7+.6*fbm(u,v,4,3,seed=seed+1)+rand*3)*2*np.pi*1.5+fx*2)*.5+.5
    streak=fbm(u*1,v*1,64,3,seed=seed+4)-.5
    albedo=np.array(base)[None,None,:]*(1-.18*ring[...,None]+.12*streak[...,None]+.1*(rand[...,None]-.5))
    edge=np.minimum(fx,1-fx)/(.015*planks);gap=np.clip(1-edge,0,1)
    albedo=albedo*(1-.4*gap[...,None])
    return albedo,np.clip(edge,0,1)*.5+.08*ring,np.full_like(u,.65)

def painted_beam(u,v,seed):
    """旋子彩画 stylisation: blue and green bands separated by gold fillets."""
    bands=np.array([[.20,.30,.46],[.24,.42,.37],[.20,.30,.46],[.50,.42,.24],[.24,.42,.37]])
    y=v*5;iy=np.floor(y).astype(np.int64)%5;fy=y-np.floor(y)
    albedo=bands[iy]
    fillet=(fy<.06)|(fy>.94)
    albedo=np.where(fillet[...,None],np.array([.78,.64,.30]),albedo)
    swirl=np.sin(u*2*np.pi*6+np.sin(v*2*np.pi*5)*1.4)*np.cos(v*2*np.pi*5)
    motif=np.clip(swirl*3-1.2,0,1)*(~fillet)
    albedo=albedo*(1-motif[...,None]*.5)+np.array([.80,.66,.32])*motif[...,None]*.5
    wear=fbm(u,v,12,4,seed=seed)-.5
    albedo=albedo*(1+.16*wear[...,None])
    return albedo,.1*wear+.15*motif,np.full_like(u,.5)+.2*motif

def lacquer(u,v,seed):
    streak=fbm(u*.3,v,48,3,seed=seed)-.5
    wear=np.clip(fbm(u,v,6,4,seed=seed+1)-.6,0,1)*2.5
    albedo=np.array([.56,.17,.12])[None,None,:]*(1+.1*streak[...,None])
    albedo=albedo*(1-wear[...,None]*.3)+np.array([.42,.24,.16])*wear[...,None]*.3
    return albedo,.04*streak,np.full_like(u,.32)+.3*wear

def glass(u,v,seed):
    """Curtain wall: 1.4 m mullions, 1.05 m transoms, slightly bowed panes."""
    nx,ny=3,4
    ix,iy,fx,fy,rand=cells(u,v,nx,ny,0,seed)
    bar=np.minimum(np.minimum(fx,1-fx)*nx,np.minimum(fy,1-fy)*ny)
    frame=np.clip(1-bar/.03,0,1)
    pane=np.array([.46,.56,.62])[None,None,:]*(1+.08*(rand[...,None]-.5))
    pane=pane*(1-.1*fy[...,None])
    albedo=pane*(1-frame[...,None])+np.array([.22,.23,.24])*frame[...,None]
    bow=((fx-.5)**2+(fy-.5)**2)*.3
    return albedo,-bow+.4*frame,np.full_like(u,.06)+.5*frame

def metal(u,v,seed):
    ribs=5;x=u*ribs;fx=x-np.floor(x)
    seam=np.clip(1-np.abs(fx-.5)/.05,0,1)
    g=fbm(u*.5,v,32,3,seed=seed)-.5
    albedo=np.array([.50,.51,.50])[None,None,:]*(1+.08*g[...,None])*(1-.2*seam[...,None])
    return albedo,seam*.6+.03*g,np.full_like(u,.42)

def paving(u,v,seed):
    nx,ny=3,6   # 0.6 × 0.3 m granite slabs
    ix,iy,fx,fy,rand=cells(u,v,nx,ny,.5,seed)
    edge=np.minimum(np.minimum(fx,1-fx)/(.012*nx),np.minimum(fy,1-fy)/(.012*ny))
    gap=np.clip(1-edge,0,1)
    g=fbm(u,v,48,3,seed=seed+1)-.5
    speck=(fbm(u,v,128,1,seed=seed+3)>.78)*.08
    albedo=np.array([.60,.60,.58])[None,None,:]*(1+.14*(rand[...,None]-.5)+.14*g[...,None]+speck[...,None])
    albedo=albedo*(1-.4*gap[...,None])
    return albedo,np.clip(edge,0,1)*.4+.03*g,np.full_like(u,.75)

def membrane(u,v,seed):
    g=fbm(u,v,24,5,seed=seed)-.5
    seams=np.clip(1-np.abs((v*3)%1-.5)/.012,0,1)
    albedo=np.array([.30,.30,.30])[None,None,:]*(1+.14*g[...,None]+.12*seams[...,None])
    return albedo,.05*g+.15*seams,np.full_like(u,.85)

def concrete_roof(u,v,seed):
    g=fbm(u,v,32,5,seed=seed)-.5
    gravel=np.clip(value_noise(u,v,128,seed+2)-.55,0,1)*2
    stain=np.clip(fbm(u,v,4,3,seed=seed+4)-.5,-.5,.5)
    albedo=np.array([.62,.61,.57])[None,None,:]*(1+.1*g[...,None]+.1*gravel[...,None]-.12*stain[...,None])
    return albedo,.03*g+.08*gravel,np.full_like(u,.9)

def material(sw):
    u,v=grid()
    if sw==0:return bricks(u,v,5,25,.010/REPEAT[0]*1.32,[.50,.51,.51],.10,[.69,.68,.63],1)
    if sw==1:return bricks(u,v,5,25,.010/REPEAT[1]*1.32,[.60,.32,.25],.12,[.74,.71,.66],2)
    if sw==2:return flat(u,v,[.80,.77,.70],.06,12,3,.85)
    if sw==3:return bricks(u,v,2,4,.012/REPEAT[3]*1.8,[.68,.64,.56],.06,[.58,.56,.50],4,bevel=.35)
    if sw==4:return tiles_roof(u,v,[.44,.46,.46],[.46,.47,.47],.78,False,5)
    if sw==5:return tiles_roof(u,v,[.19,.44,.33],[.22,.46,.34],.28,True,6)
    if sw==6:return tiles_roof(u,v,[.62,.38,.27],[.66,.42,.30],.72,False,7)
    if sw==7:return membrane(u,v,8)
    if sw==8:return painted_beam(u,v,9)
    if sw==9:return lacquer(u,v,10)
    if sw==10:return wood(u,v,[.46,.35,.24],11)
    if sw==11:return concrete_roof(u,v,12)
    if sw==12:return glass(u,v,13)
    if sw==13:return panels(u,v,2,2,.006,[.84,.83,.79],14,.4,.6,.02)
    if sw==14:return metal(u,v,15)
    if sw==15:return paving(u,v,16)

def normal_map(height,metres,strength):
    """Height field (metres × strength) → tangent-space normal, periodic gradients."""
    h=gaussian_filter(height,.7,mode='wrap')*strength
    texel=metres/N
    dx=(np.roll(h,-1,1)-np.roll(h,1,1))/(2*texel)
    dy=(np.roll(h,-1,0)-np.roll(h,1,0))/(2*texel)
    n=np.dstack([-dx,-dy,np.ones_like(h)])
    return n/np.linalg.norm(n,axis=2,keepdims=True)

def build():
    albedo=np.zeros((4*N,4*N,3));normal=np.zeros((4*N,4*N,3));means=[]
    for sw in range(16):
        a,h,r=material(sw)
        strength=[.012,.012,.004,.02,.07,.07,.07,.006,.004,.002,.012,.006,.003,.01,.012,.012][sw]
        n=normal_map(h,REPEAT[sw],strength)
        row=sw//4;col=sw%4
        a=np.clip(a,0,1)
        albedo[row*N:(row+1)*N,col*N:(col+1)*N]=a
        normal[row*N:(row+1)*N,col*N:(col+1)*N]=np.dstack([n[...,0]*.5+.5,n[...,1]*.5+.5,np.clip(r,0,1)])
        means.append(a.reshape(-1,3).mean(0).round(3).tolist())
    return albedo,normal,means

def save(img,path,size,quality):
    im=Image.fromarray((np.clip(img,0,1)*255+.5).astype(np.uint8))
    if size!=im.size[0]:im=im.resize((size,size),Image.Resampling.LANCZOS)
    im.save(path,quality=quality,method=6)

def publish():
    albedo,normal,means=build()
    save(albedo,OUT/'materials-1k.webp',1024,82)
    save(albedo,OUT/'materials-preview.webp',512,78)
    save(normal,OUT/'materials-normal-1k.webp',1024,84)
    print('tile means',means)

if __name__=='__main__':
    publish()
