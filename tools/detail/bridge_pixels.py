"""Project the same released bridge triangles into the northwestern campus tiles."""
import gzip
import numpy as np
from PIL import ImageDraw
from shapely.geometry import Polygon
from bridge_layout import ROOT, CHANNEL, NORTH_PATH, features, height_field, read
from bridge_decks import PACK


def prepare(scene, roads):
    ox,oy=scene['screenOrigin']
    def screen(x,z):return (ox+3*.7071067812*(x-z),oy+3*.3535533906*(x+z))
    crossings=read('data/bridge-crossings.json')
    ids={r['id'] for r in crossings if 'pku' in r['regions']}|{NORTH_PATH}
    # The legacy cartographic material rows precede feature IDs in world.js.
    # Their quantized rings are a stable way to match the shipped older atlas.
    boxes=set()
    widths={'footway':2.4,'path':1.9,'steps':2.2,'pedestrian':4.4,'cycleway':3.4,'service':5,'residential':6,'unclassified':6}
    for i,p,g in features('data/campus.geojson'):
        if i not in ids:continue
        try:width=float(p.get('width'))
        except (TypeError,ValueError):width=widths.get(p['highway'],5)
        area=g.buffer(np.clip(width,1,16)/2,quad_segs=3)
        points=np.array([screen(*v) for v in area.exterior.coords])
        boxes.add(tuple(np.r_[points.min(0),points.max(0)].round(2)))
    roads=[r for r in roads if tuple(r[1]) not in boxes]
    h=height_field('art/3d')
    faces=np.frombuffer(gzip.decompress((ROOT/'art/3d/bridge-decks.bin.gz').read_bytes()),PACK)
    paint=[]
    for row in crossings:
        if 'pku' not in row['regions']:continue
        start,count=row['faces']
        for face in faces[start:start+count]:
            points=[];xyz=face['xyz']
            for x,y,z in xyz:
                u,v=screen(float(x),float(z))
                points.append((u,v-(y-h((x,z)))*3*np.sqrt(.75)))
            ink=tuple(map(int,face['rgb']))
            paint.append((float(np.mean(xyz[:,0]+xyz[:,2]+xyz[:,1])),Polygon(points).bounds,points,ink))
    paint.sort(key=lambda r:r[0])
    return roads,paint


def draw(base,paint,left,top,side):
    pen=ImageDraw.Draw(base);scale=base.width/side
    for _,(w,n,e,s),pts,ink in paint:
        if w>left+side or e<left or n>top+side or s<top:continue
        pen.polygon([((x-left)*scale,(y-top)*scale) for x,y in pts],fill=ink)
