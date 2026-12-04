"""Render the fixed isometric tile overlay in the existing pixel map's screen coordinates."""
import ctypes
import gzip
import json
import math
import subprocess
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
from features import ROOT,OUT,write
from ground import W,N,E,S,STEP,PIX
SCALE=3
A=SCALE/np.sqrt(2);B=A/2;H=SCALE*np.sqrt(.75)
atlas=json.loads((ROOT/'art/scene.js').read_text().split('=',1)[1].strip().rstrip(';'))
OX,OY=atlas['screenOrigin']
def load(name):return json.loads((OUT/name).read_bytes())
def build(cache,bridge_only=False,tree_changes=None,tree_exclusions=None):
    partial=bridge_only or tree_changes is not None
    lib=cache/'pixel_faces.so'
    subprocess.run(['c++','-O3','-shared','-fPIC',str(Path(__file__).with_name('pixel_tri.cpp')),'-o',str(lib)],check=True)
    draw=ctypes.CDLL(str(lib.resolve())).faces;ptr=ctypes.c_void_p
    draw.argtypes=[ptr,ptr,ctypes.c_int,ctypes.c_int,ctypes.c_int,ctypes.c_int,ptr,ptr];draw.restype=None
    out=OUT/'pixel';out.mkdir(exist_ok=True)
    info=load('geography.json');catalog=load('catalog.json')['models']
    survey=np.fromfile(OUT/'terrain.dat','<i2').reshape(info['rows'],info['cols'])/100
    def h(x,z):return nd.map_coordinates(survey,[(z-N)/STEP,(x-W)/STEP],order=1,mode='nearest')
    cover=np.asarray(Image.open(OUT/'geography.webp'));lc=np.asarray(Image.open(OUT/'sinolc.webp').convert('L'));scl=np.asarray(Image.open(OUT/'sentinel-scl.png').resize((cover.shape[1],cover.shape[0]),Image.Resampling.NEAREST))
    color=np.empty((*cover.shape[:2],4),'u1');color[:,:,:3]=[196,191,171];color[:,:,3]=cover[:,:,3]
    r,w,g,_=cover.transpose(2,0,1)
    for value,rgb in enumerate([(167,179,126),(124,147,97),(158,171,125),(141,166,120),(174,114,89),(122,158,142),(158,143,116)],1):color[g==value,:3]=rgb
    from sports_appearance import PALETTE
    sport_map=OUT/'sports-cover.png'
    if sport_map.exists():
        sport=np.asarray(Image.open(sport_map).resize((cover.shape[1],cover.shape[0]),Image.Resampling.NEAREST))
        use=(sport>0)&(g>=4)
        color[use,:3]=PALETTE[sport[use]]
    color[(g==0)&(scl==4)&(lc==2),:3]=[126,151,100]
    color[(w>0)|((scl==6)&(lc==9)),:3]=[84,129,128]
    color[(r==1)&(w==0),:3]=[127,129,120];color[(r>1)&(w==0),:3]=[175,169,149]
    # Include mapped sports markings at source grid resolution.
    from PIL import ImageDraw
    paint=Image.new('L',(color.shape[1],color.shape[0]));pen=ImageDraw.Draw(paint)
    for line in load('field-lines.json'):pen.line([((x-W)/PIX,(z-N)/PIX) for x,z in line],fill=160)
    use=np.asarray(paint)>0;color[use,:3]=(color[use,:3]*.55+np.array([226,224,199])*.45).astype('u1')
    # Low-pass only the surrounding streets, leaving the campus and main avenue crisp.
    exterior=(cover[:,:,3]>0)&(cover[:,:,3]<255)
    weight=(1-cover[:,:,3][exterior]/255.)**.65
    for channel in range(3):
        band=color[:,:,channel]
        smooth=nd.gaussian_filter(band,3.5)
        band[exterior]=np.rint(band[exterior]*(1-weight)+smooth[exterior]*weight)
    del smooth,weight,exterior,lc,scl,paint,pen,use
    palette=color
    tris=[];cols=[]
    def add(pos,rgb):
        norm=np.cross(pos[:,1]-pos[:,0],pos[:,2]-pos[:,0]);norm/=np.maximum(np.linalg.norm(norm,axis=1,keepdims=True),1e-8)
        # Winding varies on coplanar mapped roofs; orient face normals towards the camera.
        norm*=np.where(norm@np.array([1,.817,1])<0,-1,1)[:,None]
        light=.76+.12*np.abs(norm[:,1])+.23*np.maximum(0,norm@np.array([-.53,.72,-.47]))
        pts=np.empty_like(pos);pts[:,:,0]=OX+A*(pos[:,:,0]-pos[:,:,2]);pts[:,:,1]=OY+B*(pos[:,:,0]+pos[:,:,2])-H*pos[:,:,1];pts[:,:,2]=pos[:,:,1]
        tris.append(pts);cols.append(np.clip(rgb*light[:,None],0,255).astype('u1'))
    src=np.dtype([('xyz','<i2',(3,3)),('rgba','u1',4)])
    roads=np.frombuffer(gzip.decompress((OUT/'street-mesh.bin.gz').read_bytes()),'<i4').reshape(-1,7)
    xy=roads[:,:6].reshape(-1,3,2)/100
    roadpos=np.empty((len(roads),3,3),'f4');roadpos[:,:,0]=xy[:,:,0];roadpos[:,:,2]=xy[:,:,1]
    roadpos[:,:,1]=h(xy[:,:,0],xy[:,:,1])+.20+.04*np.maximum(roads[:,6,None]-3,0)
    shades=np.array([[0,0,0],[123,126,118],[176,168,150],[159,153,138],[115,117,109],[179,175,155],[232,229,211],[217,197,139]])
    add(roadpos,shades[roads[:,6]])
    from bridge_decks import PACK as deck_format
    faces=np.frombuffer(gzip.decompress((ROOT/'art/3d/bridge-decks.bin.gz').read_bytes()),deck_format)
    dirty=set()
    for crossing in json.loads((ROOT/'data/bridge-crossings.json').read_bytes()):
        if 'thu' not in crossing['regions']:continue
        first,count=crossing['faces']
        if count:
            part=faces[first:first+count]
            add(part['xyz'],part['rgb'])
            if bridge_only:
                # Include the previous ground projection as well as the raised
                # mesh, so removed pavement also refreshes at tile boundaries.
                points=tris[-1][:,:,:2].reshape(-1,2)
                lo,hi=np.floor((points.min(0)-32)/512).astype(int),np.floor((points.max(0)+32)/512).astype(int)
                dirty.update((i,j) for i in range(lo[0],hi[0]+1) for j in range(lo[1],hi[1]+1))
    for m in catalog:
        data=np.frombuffer(gzip.decompress((OUT/'models'/(m['file']+'.bin.gz')).read_bytes()),src)
        origin=np.array(m['origin']);origin[1]+=h(np.array([origin[0]]),np.array([origin[2]]))[0]
        add((data['xyz']/64+origin).astype('f4'),data['rgba'][:,:3])
    # Use the same low-poly crown arrangement and measured canopy scale as the orbit view.
    treepos=[];treecol=[]
    def crown(x,y,z,r,height,angle,col):
        points=[(x+r*math.cos(angle+i*math.pi/3),y,z+r*math.sin(angle+i*math.pi/3)) for i in range(6)]
        for i in range(6):
            treepos.extend([[(x,y+height,z),points[i],points[(i+1)%6]],[(x,y-height*.75,z),points[(i+1)%6],points[i]]]);treecol.extend([col,col])
    if tree_exclusions is None:
        tree_exclusions={tuple(p) for p in json.loads((ROOT/'data/tree-clearance.json').read_bytes())['orbit']}
    for _,x,z,s in info['trees']:
        if tree_changes is not None and (x,z) in tree_changes:
            # Bound the full old/new crown in fixed-camera pixels, including terrain elevation.
            floor=float(h(np.array([x]),np.array([z]))[0])
            u,v=OX+A*(x-z),OY+B*(x+z)-H*floor
            radius=4*s
            x0,x1=math.floor((u-2*A*radius-2)/512),math.floor((u+2*A*radius+2)/512)
            y0,y1=math.floor((v-2*B*radius-H*9*s-2)/512),math.floor((v+2*B*radius+2)/512)
            dirty.update((i,j) for i in range(x0,x1+1) for j in range(y0,y1+1))
        if (x,z) in tree_exclusions:continue
        floor=h(np.array([x]),np.array([z]))[0];rot=abs(x*19+z*37)%6.28
        crown(x,floor+1.9*s,z,.35*s,2*s,rot,(111,97,76))
        for j in range(4):
            a=rot+j*2.094;off=0 if j==3 else 1.16*s
            crown(x+math.cos(a)*off,floor+(6.45 if j==3 else 4.8)*s,z+math.sin(a)*off,2.2*s,2.05*s,a,(109+j*3,134+j*4,84+j*2))
    add(np.array(treepos,'f4'),np.array(treecol,'u1'))
    del treepos,treecol,roadpos,roads,xy
    tris=np.concatenate(tris);cols=np.concatenate(cols)
    lows=tris[:,:,:2].min(axis=1);highs=tris[:,:,:2].max(axis=1)
    active=cover[:,:,3]>6
    rows=np.flatnonzero(active.any(axis=1))
    first=active.argmax(axis=1)[rows];last=active.shape[1]-1-active[:,::-1].argmax(axis=1)[rows]
    yy=np.r_[rows,rows];xx=np.r_[first,last]
    xs=OX+A*(W+PIX*xx-N-PIX*yy);ys=OY+B*(W+PIX*xx+N+PIX*yy)
    left,top=math.floor(xs.min()/512),math.floor((ys.min()-160)/512)
    right,bottom=math.ceil(xs.max()/512),math.ceil((ys.max()+80)/512)
    valid={}
    previous={}
    if partial:
        metadata=(OUT/'pixel.js').read_text().split('=',1)[1].strip().rstrip(';')
        previous=json.loads(metadata)['tiles']
    for level in (1,.5,.25,.125):
        folder=out/str(level);folder.mkdir(exist_ok=True)
        tiles={tuple(map(int,key.split('_'))) for key in previous.get(str(level),[])}
        if level==1:
            for j in range(top,bottom):
                for i in range(left,right):
                    if partial and (i,j) not in dirty:continue
                    l,t=i*512,j*512
                    qx,qy=np.meshgrid((l+np.arange(512)+.5-OX)/A,(t+np.arange(512)+.5-OY)/B)
                    u=(qy+qx)/2;v=(qy-qx)/2
                    height=h(u,v);d=height*H/(2*B)
                    u+=d;v+=d;height=h(u,v).astype('f4')
                    ii=((u-W)/PIX).astype(int);jj=((v-N)/PIX).astype(int)
                    ignore=(u<W)|(u>=E)|(v<N)|(v>=S)
                    tile=palette[jj.clip(0,palette.shape[0]-1),ii.clip(0,palette.shape[1]-1)].copy()
                    tile[ignore,3]=0
                    ids=(lows[:,0]<l+512)&(highs[:,0]>=l)&(lows[:,1]<t+512)&(highs[:,1]>=t)
                    if ids.any():
                        p=np.ascontiguousarray(tris[ids]);c=np.ascontiguousarray(cols[ids])
                        draw(p.ctypes.data,c.ctypes.data,len(p),l,t,512,height.ctypes.data,tile.ctypes.data)
                    if tile[:,:,3].max()<5:continue
                    img=Image.fromarray(tile);img.save(folder/f'{i}_{j}.webp',quality=88,method=3);tiles.add((i,j))
        else:
            prev=valid[2*level]
            dirty={(i//2,j//2) for i,j in dirty}
            for i,j in {(x//2,y//2) for x,y in prev}:
                if partial and (i,j) not in dirty:continue
                img=Image.new('RGBA',(1024,1024))
                for x in range(2):
                    for y in range(2):
                        if (2*i+x,2*j+y) not in prev:continue
                        with Image.open(out/str(1 if level==.5 else level*2)/f'{2*i+x}_{2*j+y}.webp') as child:img.paste(child,(512*x,512*y))
                img.resize((512,512),Image.Resampling.LANCZOS).save(folder/f'{i}_{j}.webp',quality=90,method=3);tiles.add((i,j))
        valid[level]=tiles
    places=load('places.json');models={m['id']:m for m in catalog}
    for loc in places:
        x,z=loc['point'];m=models.get(loc['id'])
        loc['x']=round(OX+A*(x-z),1);loc['y']=round(OY+B*(x+z)-H*((m['bounds'][4] if m else 0)+h(np.array([x]),np.array([z]))[0]),1)
    from shapely.geometry import shape
    from shapely import affinity
    network=[]
    for f in load('campus.geojson')['features']:
        props=f['properties']
        if props.get('kind')!='road' or props.get('highway') not in ('footway','pedestrian','path','cycleway','residential'):continue
        geom=affinity.affine_transform(shape(f['geometry']),[85403.82,0,0,-111034.48,-116.304*85403.82,39.992*111034.48])
        for line in ([geom] if geom.geom_type=='LineString' else list(geom.geoms) if geom.geom_type=='MultiLineString' else []):
            for station in np.arange(0,line.length+1,10):
                pt=line.interpolate(station);x,z=pt.x,pt.y
                if not (W<=x<E and N<=z<S) or cover[int((z-N)/PIX),int((x-W)/PIX),3]!=255:continue
                elev=h(np.array([x]),np.array([z]))[0];network.append([round(OX+A*(x-z)),round(OY+B*(x+z)-H*elev)])
    payload=dict(walk=network,bounds=[min(0,left*512),min(0,top*512),max(atlas['width'],right*512),max(atlas['height'],bottom*512)],tiles={str(k):[f'{x}_{y}' for x,y in sorted(v)] for k,v in valid.items()},places=[{k:l[k] for k in ('id','name','x','y','district','major')} for l in places])
    (OUT/'pixel.js').write_text('window.THU_PIXEL='+json.dumps(payload,ensure_ascii=False,separators=(',',':'))+';\n')
    # Composite map navigator uses identical bounds to the pan limits.
    w,n,e,s=payload['bounds'];factor=.075
    mini=Image.new('RGBA',(math.ceil((e-w)*factor),math.ceil((s-n)*factor)))
    for i,j in valid[.125]:
        with Image.open(out/'0.125'/f'{i}_{j}.webp') as tile:
            mini.alpha_composite(tile.convert('RGBA').resize((308,308)),(round((i*4096-w)*factor),round((j*4096-n)*factor)))
    with Image.open(ROOT/'art/detail/preview.webp') as orig:mini.alpha_composite(orig.convert('RGBA').resize((round(atlas['width']*factor),round(atlas['height']*factor))),(round(-w*factor),round(-n*factor)))
    mini.save(OUT/'overview.webp',quality=85)
if __name__=='__main__':build(Path(sys.argv[1]),'--bridges' in sys.argv[2:])
