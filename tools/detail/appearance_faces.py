"""Bake overview colours and window masks from each registered near building."""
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
ATLAS={'3d':(1920,1960),'tsinghua':(1920,3360)}
GUTTER=2
SUPER=2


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
    out=np.zeros((height,width,6),np.uint8)
    for i,m in enumerate(models):
        raw=(tints/(m['file']+'.bin')).read_bytes()
        bounds=np.array(m['bounds'],dtype='f').reshape(2,3)-np.array(m['origin'],dtype='f')
        boxes=rects[5*i:5*i+5]
        dims=np.array([[SUPER*w,SUPER*h] for x,y,w,h in boxes],dtype=np.int32)
        pixels=np.zeros(int((dims[:,0]*dims[:,1]).sum())*6,'u1')
        project(raw,m['detail'],bounds[0].ctypes.data,bounds[1].ctypes.data,dims.ctypes.data,pixels.ctypes.data)
        at=0
        for (x,y,w,h),(W,H) in zip(boxes,dims):
            img=pixels[at:at+W*H*6].reshape(H,W,6);at+=W*H*6
            valid=img[:,:,5]>0
            if not valid.any():continue
            # Extend colour/depth into the gutter; coverage remains on the actual silhouette.
            yy,xx=distance_transform_edt(~valid,return_distances=False,return_indices=True)
            img[:,:,:5]=img[yy,xx,:5]
            out[y:y+h,x:x+w]=img.reshape(h,SUPER,w,SUPER,6).mean(axis=(1,3)).round().astype('u1')
    Image.fromarray(out[:,:,:3]).save(folder/'facade-colour.webp',quality=89,method=5)
    Image.fromarray(out[:,:,3:]).save(folder/'facade-mask.webp',lossless=True,method=5)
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
        project.argtypes=[ctypes.c_char_p,ctypes.c_int,ctypes.c_void_p,ctypes.c_void_p,ctypes.c_void_p,ctypes.c_void_p]
        project.restype=None
        for folder in folders:
            bake(folder,project,Path(temp)/folder.name)
            preview(folder)
