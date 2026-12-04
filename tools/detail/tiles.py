"""Bake visible surfaces once, then build a power-of-two WebP tile pyramid."""
import json
import math
import sys
from collections import OrderedDict
from multiprocessing import get_context
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
import bridge_pixels
from shore import polygons, water_regions, paint_water
from bake import ROOT, DETAIL

OUT=DETAIL/'tiles-landmarks'
SIDE=512
BLOCK=256
STRIDE=8
CACHE_BYTES=125_000_000
objects=[]
cache=OrderedDict()
cache_bytes=0

def read_js(path):
    return json.loads(path.read_text().split('=',1)[1].strip().rstrip(';'))

def image_for(key,w,h):
    global cache_bytes
    k=(key,w,h)
    if k in cache:
        cache.move_to_end(k)
        return cache[k]
    with Image.open(DETAIL/'sprites'/(key+'.webp')) as src:
        im=src.convert('RGBA')
    if im.size!=(w,h):im=im.resize((w,h),Image.Resampling.NEAREST)
    cost=im.width*im.height*4
    while cache and cache_bytes+cost>CACHE_BYTES:
        _,old=cache.popitem(last=False)
        cache_bytes-=old.width*old.height*4
    cache[k]=im;cache_bytes+=cost
    return im

def setup(sprite_exclusions=None):
    global ground,layers,objects,scene,roads,shore_bands,deck_paint
    scene=read_js(ROOT/'art/scene.js')
    world=read_js(DETAIL/'world.js')
    ground=Image.open(ROOT/'art/layers/ground.png').convert('RGBA')
    from tree_clearance import accepted_sprites, OUTPUT
    if sprite_exclusions is None:sprite_exclusions=json.loads(OUTPUT.read_bytes())['sprites']
    objects=accepted_sprites(world['objects'],sprite_exclusions)
    site=Image.open(DETAIL/'site-atlas.png').convert('RGB')
    mat=Image.open(DETAIL/'material-atlas.png').convert('RGB')
    roads,deck_paint=bridge_pixels.prepare(scene,world['roads'])
    shore_bands=water_regions(json.loads((ROOT/'data/campus.geojson').read_bytes())['features'],scene)
    roadmask=Image.new('L',(1,1))
    layers=[]
    for name,src,frac,mask,alpha in [
            ('lawn',mat,(.76,.51,.98,.73),Image.open(DETAIL/'ground-vegetation.png').getchannel('A'),.54),
            ('yard',mat,(.01,.51,.23,.73),Image.open(DETAIL/'ground-hardscape.png').getchannel('A'),.72),
            ('paving',site,(.065,.57,.425,.93),roadmask.point(lambda p:255 if p==140 else 0),.82),
            ('asphalt',site,(.565,.57,.925,.93),roadmask.point(lambda p:255 if p==230 else 0),.9)]:
        crop=src.crop(tuple(round(v*(src.width if j%2==0 else src.height)) for j,v in enumerate(frac))).resize((128,128),Image.Resampling.BOX)
        # Periodic ground plane mapped onto the fixed 2:1 projection.
        yy,xx=np.indices((68,136))
        u=np.floor((xx/136+yy/68)*128).astype(int)%128
        v=np.floor((-xx/136+yy/68)*128).astype(int)%128
        stamp=np.asarray(crop)[v,u]
        mask=mask.point(lambda p:round(p*alpha))
        layers.append((name,Image.fromarray(stamp),mask))

def filepath(scale,tx,ty):
    return OUT/str(scale)/(str(tx)+'_'+str(ty)+'.webp')

def save(im,scale,x,y):
    im.save(filepath(scale,x,y),'WEBP',quality=78,method=1)

def block(pos):
    col,row=pos;l,t=col*BLOCK,row*BLOCK;r,b=l+BLOCK,t+BLOCK
    selected=[o for o in objects if o[1]<r and o[2]<b and o[1]+o[3]>l and o[2]+o[4]>t]
    base=ground.crop((l,t,r,b))
    if not base.getbbox() and not selected:return 0
    size=BLOCK*STRIDE
    base=base.resize((size,size),Image.Resampling.NEAREST)
    for name,stamp,mask in layers:
        if name in ('lawn','yard'):
            m=mask.transform((size,size),Image.Transform.AFFINE,(1/24,0,l/3,0,1/24,t/3),Image.Resampling.BILINEAR)
        else:
            if name=='paving':paint_water(base,shore_bands,l,t,BLOCK)
            m=polygons(roads,l,t,BLOCK,size,lambda material:232 if (material=='asphalt')==(name=='asphalt') else None)
        if not m.getbbox():continue
        sx=(-l*8)%stamp.width;sy=(-t*8)%stamp.height
        tex=Image.new('RGB',(size,size))
        for y in range(sy-stamp.height,size,stamp.height):
            for x in range(sx-stamp.width,size,stamp.width):
                tex.paste(stamp,(x,y))
        base.paste(tex,mask=m)
    bridge_pixels.draw(base,deck_paint,l,t,BLOCK)
    for key,x,y,w,h,_ in selected:
        im=image_for(key,max(1,round(w*8)),max(1,round(h*8)))
        base.alpha_composite(im,(round(x*8)-l*8,round(y*8)-t*8))
    for j in range(4):
        for i in range(4):
            tile=base.crop((i*SIDE,j*SIDE,(i+1)*SIDE,(j+1)*SIDE))
            if tile.getbbox():save(tile,8,col*4+i,row*4+j)
    return 1

def pyramid():
    for level in [4,2,1,.5]:
        sources=list((OUT/str(int(level*2))).glob('*.webp'))
        tiles={tuple(int(n)//2 for n in p.stem.split('_')) for p in sources}
        for x,y in tiles:
            sheet=Image.new('RGBA',(SIDE*2,SIDE*2))
            for dx in range(2):
                for dy in range(2):
                    path=filepath(int(level*2),x*2+dx,y*2+dy)
                    if path.exists():
                        with Image.open(path) as im:sheet.paste(im,(SIDE*dx,SIDE*dy))
            save(sheet.resize((SIDE,SIDE),Image.Resampling.LANCZOS),level,x,y)
    manifest={}
    for scale in [.5,1,2,4,8]:
        files=list((OUT/str(scale)).glob('*.webp'))
        manifest[str(scale)]=sorted(int(p.stem.split('_')[1])*128+int(p.stem.split('_')[0]) for p in files)
    # Publish the manifest only once all native and downsampled tiles exist.
    manifest_path=DETAIL/'tiles-next.js'
    manifest_path.write_text('window.PKU_TILESET='+json.dumps(OUT.name)+';window.PKU_TILES='+json.dumps(manifest,separators=(',',':'))+';\n')
    manifest_path.replace(DETAIL/'tiles.js')
    print('tiles',[(k,len(v)) for k,v in manifest.items()],flush=True)

if __name__=='__main__':
    for scale in [.5,1,2,4,8]:(OUT/str(scale)).mkdir(parents=True,exist_ok=True)
    scene=read_js(ROOT/'art/scene.js')
    cols=math.ceil(scene['width']/BLOCK); rows=math.ceil(scene['height']/BLOCK)
    with get_context('fork').Pool(2,initializer=setup) as workers:
        for i,_ in enumerate(workers.imap_unordered(block,[(x,y) for y in range(rows) for x in range(cols)]),1):
            if i%50==0:print('blocks',i,'/',cols*rows,flush=True)
    pyramid()
