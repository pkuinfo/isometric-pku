"""Bake overview colours, window masks and a sky-visibility term from each registered near building."""
import argparse
import ctypes
import json
import subprocess
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt

ROOT=Path(__file__).resolve().parents[2]
# Atlas size per campus (unchanged GPU memory) and the gutter around every face, in texels.
ATLAS={'3d':(1920,1960),'tsinghua':(1920,3520)}
GUTTER=2
SUPER=2
# Axes (across, up, outward) of each side's projection, as in appearance_faces.cpp.
AXES=((2,1,0),(2,1,0),(0,2,1),(0,1,2),(0,1,2))
PAD=4
# Horizon search for the sky term: eight directions, out to 3.5 m.
REACH=(.2,.4,.6,.9,1.3,1.8,2.5,3.5)
SKY_QUALITY=75


def sky_visibility(height, across, up):
    """Cosine-weighted share of the open hemisphere each texel of one side sees, from the
    detailed model's own outward height field (metres; -inf where the side is empty).

    The overview is a decimated shell: its walls stand at the outermost surface, so recessed
    glass, reveals, floors under balconies and overhangs, light wells and the roof behind a
    parapet face the whole sky there. The detailed model has those recesses and the renderer
    shades them (shadow map, height-field occlusion). A horizon search per texel (eight
    directions, horizon-based AO with the local slope taken off, so a pitched roof does not
    occlude itself) measures how much of the hemisphere the detailed surface sees within 3.5 m;
    larger features (courtyards, wings) are in the overview geometry as well and stay out of it.
    View- and sun-independent: the shader turns it into an ambient/sky-reflection factor and an
    open cone for the sun."""
    H,W=height.shape
    valid=np.isfinite(height)
    base=np.where(valid,height,0.)
    # Local slope from a ±2 texel central difference; steps (window reveals, parapets) are no slope.
    def shift(a,dy,dx,fill):
        out=np.full_like(a,fill)
        if abs(dy)>=H or abs(dx)>=W:return out
        ys,yd=(slice(dy,None),slice(None,H-dy)) if dy>=0 else (slice(None,H+dy),slice(-dy,None))
        xs,xd=(slice(dx,None),slice(None,W-dx)) if dx>=0 else (slice(None,W+dx),slice(-dx,None))
        out[yd,xd]=a[ys,xs]
        return out
    gx=(shift(base,0,2,0.)-shift(base,0,-2,0.))/(4*across)
    gy=(shift(base,2,0,0.)-shift(base,-2,0,0.))/(4*up)
    steep=(np.abs(gx)>1.5)|(np.abs(gy)>1.5)
    gx[steep]=0;gy[steep]=0
    occluded=np.zeros_like(base)
    for k in range(8):
        c,s=np.cos(k*np.pi/4),np.sin(k*np.pi/4)
        # The horizon starts at the surface's own tangent: a slope falling away occludes nothing.
        slope=gx*c+gy*s
        best=slope.copy()
        for r in REACH:
            dx,dy=int(round(r*c/across)),int(round(r*s/up))
            if dx==0 and dy==0:continue
            far=shift(height,dy,dx,-np.inf)
            dist=np.hypot(dx*across,dy*up)
            with np.errstate(invalid='ignore'):
                rise=(far-base)/dist
            best=np.maximum(best,np.nan_to_num(rise,nan=-1e9,neginf=-1e9))
        occluded+=np.sin(np.arctan(best))-np.sin(np.arctan(slope))
    return np.where(valid,np.clip(1.-occluded/8,0.,1.),1.)


def side_extents(m):
    # Metres across (u) and up (v) each face: ±x walls (z, y), roof (x, z), ±z walls (x, y).
    b=m['bounds'];L,H,W=(max(.01,b[k+3]-b[k]) for k in range(3))
    return [(W,H),(W,H),(L,W),(L,H),(L,H)]


def layout(models, width, height):
    """Shelf-pack every face at one density (metres per texel) so a long wall gets as many
    texels per metre as a short one. A fixed square cell per face used to give an 80 m façade
    2 m per texel across and a quarter of that up, which smeared the window columns away.
    Rectangles are even-sized on an even grid so the half-size previews stay inside them."""
    faces=[(i,s,u,v) for i,m in enumerate(models) for s,(u,v) in enumerate(side_extents(m))]
    def rects(scale):
        size=lambda metres:2*int(np.ceil((max(2,int(np.ceil(metres/scale)))+2*GUTTER)/2))
        boxes=sorted(((size(v),size(u),i,s) for i,s,u,v in faces),reverse=True)
        out={};x=y=shelf=0
        for h,w,i,s in boxes:
            w=min(w,width)
            if x+w>width:x,y,shelf=0,y+shelf,0
            out[i,s]=(x,y,w,h);x+=w;shelf=max(shelf,h)
        return out,y+shelf
    lo,hi=.05,10.
    for _ in range(40):
        mid=(lo+hi)/2
        if rects(mid)[1]<=height:hi=mid
        else:lo=mid
    packed,_=rects(hi)
    print('  layout',round(hi,3),'m per texel',flush=True)
    return [list(packed[i,s]) for i in range(len(models)) for s in range(5)]


def bake(folder, project, tints):
    # Face colours as the near renderer paints them (retint, smoothed tiled roofs, groove shade).
    subprocess.run(['bun',str(Path(__file__).with_name('near_tints.mjs')),str(folder),str(tints)],check=True)
    catalog=json.loads((folder/'catalog.json').read_bytes())
    # The map drops search aliases from its model list (orbit.js); they get no atlas space.
    models=[m for m in catalog['models'] if m['id'] not in catalog.get('buildingAliases',{})]
    width,height=ATLAS[folder.name]
    rects=layout(models,width,height)
    out=np.zeros((height,width,7),np.uint8)
    for i,m in enumerate(models):
        raw=(tints/(m['file']+'.bin')).read_bytes()
        bounds=np.array(m['bounds'],dtype='f').reshape(2,3)-np.array(m['origin'],dtype='f')
        boxes=rects[5*i:5*i+5]
        dims=np.array([[SUPER*w,SUPER*h] for x,y,w,h in boxes],dtype=np.int32)
        texels=int((dims[:,0]*dims[:,1]).sum())
        pixels=np.zeros(texels*6,'u1');heights=np.zeros(texels,'f')
        project(raw,m['detail'],bounds[0].ctypes.data,bounds[1].ctypes.data,dims.ctypes.data,pixels.ctypes.data,heights.ctypes.data)
        extent=np.maximum(.01,bounds[1]-bounds[0])
        at=0
        for side,((x,y,w,h),(W,H)) in enumerate(zip(boxes,dims)):
            img=np.zeros((H,W,7),'u1');img[:,:,:6]=pixels[6*at:6*(at+W*H)].reshape(H,W,6)
            depth=heights[at:at+W*H].reshape(H,W).astype('f8');at+=W*H
            valid=img[:,:,5]>0
            if not valid.any():continue
            u,v,d=AXES[side]
            sky=sky_visibility(np.where(valid,depth*extent[d],-np.inf),extent[u]/(W-2*PAD),extent[v]/(H-2*PAD))
            img[:,:,6]=np.round(sky*255)
            # Extend colour/depth/sky into the gutter; coverage remains on the actual silhouette.
            gap,(yy,xx)=distance_transform_edt(~valid,return_indices=True)
            keep=[0,1,2,3,4,6]
            img[:,:,keep]=img[yy,xx][:,:,keep]
            # The sky term only needs the bilinear margin; open sky beyond it compresses to nothing.
            img[:,:,6][gap>2*SUPER]=255
            out[y:y+h,x:x+w]=img.reshape(h,SUPER,w,SUPER,7).mean(axis=(1,3)).round().astype('u1')
    Image.fromarray(out[:,:,:3]).save(folder/'facade-colour.webp',quality=89,method=5)
    # The sky term is its own grey image at the previews' resolution (one value per 2 x 2 texels,
    # ≈ 1.6 m: the overview needs the average shade of a few windows, not each reveal), shared by
    # the preview and full atlases: ≈ +6 % atlas bytes; as a lossless channel of the mask it was
    # +170 %, and in the colour atlas's alpha it shifted the colours (libwebp weighs chroma by alpha).
    sky=out[:,:,6].reshape(height//2,2,width//2,2).mean(axis=(1,3)).round().astype('u1')
    # Tsinghua's near models are the overview shell with panes: nothing recessed to shade.
    if folder.name!='tsinghua':
        Image.fromarray(sky).convert('RGB').save(folder/'facade-sky.webp',quality=SKY_QUALITY,method=6)
    Image.fromarray(out[:,:,3:6]).save(folder/'facade-mask.webp',lossless=True,method=5)
    # Texel rectangle [x, y, width, height] of each model's five faces, read by orbit-scene.js by
    # model id (the map drops search aliases from its model list); the previews are the same
    # layout at half size.
    (folder/'facade-layout.json').write_text(json.dumps({'size':[width,height],'gutter':GUTTER,'ids':[m['id'] for m in models],'rects':sum(rects,[])},separators=(',',':')))
    print(folder.name,len(models),out.shape[:2],flush=True)


def preview(folder):
    # Each 2x2 box stays inside its 40-pixel atlas cell. UVs, coverage and
    # normalized depth match the full atlas with no sampling across buildings.
    for layer in ('colour','mask'):
        with Image.open(folder/f'facade-{layer}.webp') as full:
            small=full.resize((full.width//2,full.height//2),Image.Resampling.BOX)
            small.save(folder/f'facade-{layer}-preview.webp',lossless=layer=='mask',quality=86,method=5)


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--previews-only',action='store_true',help='derive previews from the published full-resolution atlases')
    parser.add_argument('--folder',help='bake one campus only (art/3d or art/tsinghua)')
    args=parser.parse_args()
    folders=[ROOT/args.folder] if args.folder else [ROOT/'art/3d',ROOT/'art/tsinghua']
    if args.previews_only:
        for folder in folders:preview(folder)
        raise SystemExit
    with tempfile.TemporaryDirectory() as temp:
        lib=Path(temp)/'faces.so'
        subprocess.run(['c++','-std=c++17','-O3','-shared','-fPIC',str(Path(__file__).with_suffix('.cpp')),'-o',str(lib)],check=True)
        project=ctypes.CDLL(str(lib)).project_faces
        project.argtypes=[ctypes.c_char_p,ctypes.c_int]+[ctypes.c_void_p]*5
        project.restype=None
        for folder in folders:
            bake(folder,project,Path(temp)/folder.name)
            preview(folder)
