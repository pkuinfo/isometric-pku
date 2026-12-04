"""Refresh the existing PKU pyramid only where a bridge or an approach changed."""
import math
from pathlib import Path
from tempfile import TemporaryDirectory
from PIL import Image, ImageDraw
from shapely.geometry import LineString, box
from shapely.ops import unary_union
from shapely import affinity
from bridge_layout import ROOT, CHANNEL, APPROACHES, read
import tiles


def rebuild():
    tiles.setup()
    scene=tiles.scene
    ox,oy=scene['screenOrigin'];a=3*.7071067812;b=3*.3535533906
    shapes=[CHANNEL.buffer(1)]
    for row in read('data/bridge-crossings.json'):
        if 'pku' in row['regions']:
            shapes.append(LineString(row['points']).buffer(row['width']/2+2))
    for piece in read('art/3d/surfaces.json')['bridges']:
        shapes.append(LineString(piece['points']).buffer(piece['width']/2+2))
    for path in APPROACHES:shapes.append(LineString(path).buffer(2))
    footprint=affinity.affine_transform(unary_union(shapes),[a,-a,b,b,ox,oy])
    # Deck relief can extend several image pixels above its ground projection.
    footprint=footprint.union(affinity.translate(footprint,yoff=-16)).buffer(3)
    refresh(footprint)


def refresh(footprint):
    """Refresh a region expressed in fixed-camera overview pixels."""
    original=tiles.OUT
    overview=Image.open(ROOT/'art/yanyuan.png').convert('RGBA')
    def clip(tile,x,y,scale):
        left=x*512/scale;top=y*512/scale
        region=footprint.intersection(box(left,top,left+512/scale,top+512/scale))
        mask=Image.new('L',(512,512));pen=ImageDraw.Draw(mask)
        for part in getattr(region,'geoms',[region]):
            if part.geom_type!='Polygon' or part.is_empty:continue
            for j,ring in enumerate([part.exterior,*part.interiors]):
                pen.polygon([((px-left)*scale,(py-top)*scale) for px,py in ring.coords],fill=0 if j else 255)
        dest=original/str(scale)/f'{x}_{y}.webp'
        base=Image.open(dest).convert('RGBA');base.paste(tile,(0,0),mask);base.save(dest,quality=86,method=3)
        if scale==1:overview.paste(tile,(x*512,y*512),mask)
    native=set()
    for path in (original/'8').glob('*.webp'):
        x,y=map(int,path.stem.split('_'))
        if footprint.intersects(box(x*64,y*64,(x+1)*64,(y+1)*64)):native.add((x,y))
    with TemporaryDirectory() as temp:
        tiles.OUT=Path(temp);(tiles.OUT/'8').mkdir()
        for x,y in sorted({(x//4,y//4) for x,y in native}):tiles.block((x,y))
        for x,y in native:
            path=tiles.filepath(8,x,y)
            if path.exists():clip(Image.open(path).convert('RGBA'),x,y,8)
    tiles.OUT=original
    touched=native
    for scale in [4,2,1,.5]:
        touched={(x//2,y//2) for x,y in touched}
        for x,y in touched:
            if not tiles.filepath(scale,x,y).exists():continue
            sheet=Image.new('RGBA',(1024,1024))
            for dx in range(2):
                for dy in range(2):
                    src=tiles.filepath(int(scale*2),2*x+dx,2*y+dy)
                    if src.exists():sheet.paste(Image.open(src),(dx*512,dy*512))
            clip(sheet.resize((512,512),Image.Resampling.LANCZOS),x,y,scale)
    overview.save(ROOT/'art/yanyuan.png')
    overview.thumbnail((1400,1400),Image.Resampling.LANCZOS);overview.save(ROOT/'art/detail/preview.webp',quality=84)
    overview.thumbnail((640,400),Image.Resampling.LANCZOS);overview.save(ROOT/'art/overview.png')
    print(len(native),'native tiles and their lower levels refreshed')


if __name__=='__main__':rebuild()
