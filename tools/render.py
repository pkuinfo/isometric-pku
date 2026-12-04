"""Bake WGS84 campus features into deterministic, fixed 2:1 pixel artwork."""
import json
import math
import random
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw
from shapely import affinity, union_all
from shapely.geometry import Point, Polygon, shape
from shapely.geometry.polygon import orient
from shapely.ops import nearest_points
from shapely.prepared import prep
from contextlib import contextmanager

ROOT = Path(__file__).resolve().parents[1]
SCALE = 3.0
LON, LAT = 116.304, 39.992
MX, MY = 85403.82, 111034.48
RNG = random.Random(1898)
data = json.loads((ROOT/'data/campus.geojson').read_bytes())
refs = json.loads((ROOT/'data/roof-reference.json').read_bytes())['buildings']
items=[]
for f in data['features']:
    geo = affinity.affine_transform(shape(f['geometry']), [MX,0,0,MY,-LON*MX,-LAT*MY])
    items.append((f['id'], f['properties'], geo))

def group(layer):
    return [(i,p,g) for i,p,g in items if p['kind']==layer]

def parts(g):
    if g.is_empty: return []
    return list(g.geoms) if hasattr(g,'geoms') else [g]

campus = group('boundary')[0][2]
def projected(x,y,z=0):
    return SCALE*(x+y)*0.70710678, SCALE*((x-y)*0.35355339-z*0.8660254)

corners=[projected(x,y) for piece in parts(campus) for x,y in piece.exterior.coords]
ox=48-min(x for x,y in corners)
oy=132-min(y for x,y in corners)
size=(math.ceil(max(x for x,y in corners)+ox+48),math.ceil(max(y for x,y in corners)+oy+60))
def screen(x,y,z=0):
    px,py=projected(x,y,z)
    return round(px+ox),round(py+oy)

def line(draw,coords,fill,width=1,z=0):
    points=[screen(x,y,z) for x,y in coords]
    if len(points)>1: draw.line(points,fill=fill,width=width,joint='curve')

def paint(image,g,color,z=0,edge=None):
    """A local mask preserves polygon holes without painting over lower layers."""
    for poly in parts(g):
        if poly.geom_type!='Polygon': continue
        ext=[screen(x,y,z) for x,y in poly.exterior.coords]
        if poly.interiors:
            left,top=min(x for x,y in ext),min(y for x,y in ext)
            w,h=max(x for x,y in ext)-left+1,max(y for x,y in ext)-top+1
            mask=Image.new('1',(w,h))
            md=ImageDraw.Draw(mask)
            md.polygon([(x-left,y-top) for x,y in ext],fill=1)
            for ring in poly.interiors:
                pts=[screen(x,y,z) for x,y in ring.coords]
                md.polygon([(x-left,y-top) for x,y in pts],fill=0)
            image.paste(color,(left,top,left+w,top+h),mask)
        else: ImageDraw.Draw(image).polygon(ext,fill=color)
        if edge:
            draw=ImageDraw.Draw(image)
            for ring in [poly.exterior,*poly.interiors]: line(draw,ring.coords,edge,z=z)

def tint(rgb,offset):
    return tuple(max(0,min(255,int(v+offset))) for v in rgb)

def rgb(s):
    return tuple(bytes.fromhex(s.strip('#')))

def width(p):
    try: return max(1,min(16,float(p['width'])))
    except (KeyError,ValueError): return {'footway':2.4,'path':1.9,'steps':2.2,'pedestrian':4.4,'cycleway':3.4,'service':5,'residential':6,'unclassified':6}.get(p.get('highway'),5)

def roadshape(g,p):
    return g if 'Polygon' in g.geom_type else g.buffer(width(p)/2,quad_segs=2)

art=Image.new('RGBA',size)
draw=ImageDraw.Draw(art)
for depth,col in [(-6,'#474c3f'),(-4.5,'#856d51'),(-2.5,'#aa9470'),(-0.9,'#727d50'),(0,'#b8c582')]:
    paint(art,campus,col,z=depth)
land=Image.new('L',size)
paint(land,campus,1)
for _,p,g in sorted(group('green'),key=lambda it:-it[2].area):
    is_lawn=p.get('landuse')=='grass'
    paint(art,g,'#a8bd73' if is_lawn else '#98b478')
    paint(land,g,2 if is_lawn else 3)
lakes=group('water')
for _,p,g in lakes:
    paint(art,g,'#64a79d',edge='#788c65')
    for inset,color in [(1.6,'#8cbba0'),(3.2,'#73afa2'),(6.3,'#5ca69f'),(12,'#529a98')]:
        inner=g.buffer(-inset,quad_segs=2)
        paint(art,inner,color)
    paint(land,g,4)
for _,p,g in group('stream'):
    for s in parts(g): line(draw,s.coords,'#65a7a1',4)
# Shallow highlights and tufts are applied in the pixel plane, preserving lake islands.
for _ in range(size[0]*size[1]//33):
    x,y=RNG.randrange(size[0]),RNG.randrange(size[1])
    code=land.getpixel((x,y))
    if code==4 and RNG.random()<.39:
        length=RNG.choice([2,3,4,7,10])
        if land.getpixel((min(size[0]-1,x+length),y))==4:
            draw.line((x,y,x+length,y),fill=RNG.choice(['#70ada5','#67a49c','#92bdb0','#49948f']))
    elif code in (1,2,3) and RNG.random()<.60:
        col=RNG.choice({1:['#afbf7a','#c2cc8d'],2:['#a2b96e','#b6c77a'],3:['#90a96c','#a6b97b']}[code])
        draw.line((x,y,x+2,y-1),fill=col)
shore=prep(union_all([g for _,p,g in lakes]).buffer(14))
roads=[(p,roadshape(g,p)) for _,p,g in group('road')]
for p,g in roads:
    paint(art,g,'#e4d6ad' if p.get('highway') in ('footway','path','steps') else '#c8bda5')
    paint(land,g,0)
for _,p,g in sorted(group('sport'),key=lambda it:-it[2].area):
    track=p.get('leisure')=='track'
    paint(art,g,'#b97659' if track else '#87aa73',edge='#d6c69c')
    paint(land,g,0)
    if track:
        for k in (1.5,3.2,5.0,6.8):
            for piece in parts(g):
                for ring in parts(Polygon(piece.exterior).buffer(-k)):
                    line(draw,ring.exterior.coords,'#dca890')
    elif p.get('leisure')=='pitch':
        for piece in parts(g.buffer(-1.6)):
            line(draw,piece.exterior.coords,'#cfcea0',2)
            rect=list(piece.minimum_rotated_rectangle.exterior.coords)
            edges=sorted(zip(rect,rect[1:]),key=lambda e:-math.dist(*e))[:2]
            mids=[((a[0]+b[0])/2,(a[1]+b[1])/2) for a,b in edges]
            line(draw,mids,'#cbd09e',2)
            if p.get('sport')=='soccer':
                center=piece.centroid
                line(draw,center.buffer(8.8,quad_segs=12).exterior.coords,'#d7d6a6',2)
                for a,b in sorted(zip(rect,rect[1:]),key=lambda e:math.dist(*e))[:2]:
                    left,right=[(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f) for f in (.23,.77)]
                    mid=Point((a[0]+b[0])/2,(a[1]+b[1])/2)
                    length=mid.distance(center)
                    dx,dy=(center.x-mid.x)*14/length,(center.y-mid.y)*14/length
                    line(draw,[left,(left[0]+dx,left[1]+dy),(right[0]+dx,right[1]+dy),right],'#d7d6a6',2)

buildings=group('building')
objects=[]
shadow=Image.new('L',size)
def tree_shadow(x,y,r):
    sx,sy=screen(x,y)
    ImageDraw.Draw(shadow).ellipse((sx-r,sy-r*.08,sx+r*1.13,sy+r*.48),fill=69)
for i,p,g in buildings:
    for poly in parts(g):
        paint(land,poly.buffer(2),0)
        h=p.get('extrusion_height_m',p['height_m'])
        delta=affinity.translate(poly,xoff=h*.39,yoff=-h*.11)
        paint(shadow,delta,90)
        c=poly.centroid
        objects.append((projected(c.x,c.y)[1], 'building',(i,p,orient(poly,sign=1))))
# Deterministic vegetation placement. Only open terrain receives decorative trees.
xmin,ymin,xmax,ymax=campus.bounds

for ix in range(math.floor(xmin/10),math.ceil(xmax/10)):
    for iy in range(math.floor(ymin/10),math.ceil(ymax/10)):
        x,y=ix*10+RNG.uniform(-4,4),iy*10+RNG.uniform(-4,4)
        sx,sy=screen(x,y)
        if not (0<=sx<size[0] and 0<=sy<size[1]): continue
        code=land.getpixel((sx,sy))
        chance={1:.105,2:.028,3:.39}.get(code,0)
        if code==1 and y>0: chance=.25
        if RNG.random()>=chance: continue
        r=RNG.uniform(3,5.7)
        seed=RNG.getrandbits(32)
        objects.append((projected(x,y)[1],'tree',(x,y,r,seed)))
        tree_shadow(x,y,r*SCALE)
alpha=art.getchannel('A')
art=Image.composite(Image.new('RGBA',size,'#52634a'),art,shadow)
art.putalpha(alpha)
draw=ImageDraw.Draw(art)

def tree(x,y,r,seed):
    rng=random.Random(seed)
    sx,sy=screen(x,y)
    r=round(SCALE*r)
    h=int(r*rng.uniform(1.55,2.1))
    draw.line((sx,sy,sx,sy-h*.55),fill='#574e39',width=max(2,r//4))
    draw.line((sx-1,sy-2,sx-1,sy-h*.5),fill='#957c51')
    pal=rng.choice([['435f4c','527c57','77a065','97b575'],['4b6549','648250','91a65e','afbe73'],['566c48','76905a','9ba762','c3be77'],['455f4e','59826a','78a184','9dba8c']])
    cy=sy-h+r*.22
    def blob(cx,cy,rad,color):
        pts=[]
        for j in range(12):
            a=math.tau*j/12
            rr=rad*rng.uniform(.85,1.10)
            pts.append((round(cx+math.cos(a)*rr),round(cy+math.sin(a)*rr*.84)))
        draw.polygon(pts,fill='#'+color)
    silhouette=rng.random()
    if silhouette<.18:
        # Upright cypress, with irregular tiers rather than a conical outline.
        for level in range(4):
            base=sy-h*.20-level*r*.40
            w=r*(.64-level*.12)
            top=base-r*(1.13-level*.10)
            draw.polygon([(sx-w,base-2),(sx-w*.73,base-5),(sx+1,top),
                          (sx+w*.82,base-5),(sx+w,base-1),(sx,base+2)],fill='#'+pal[0])
            draw.polygon([(sx-w*.92,base-2),(sx,top+2),(sx+w*.12,base-3)],fill='#'+pal[1])
            draw.line((sx-w*.63,base-4,sx-w*.2,base-6),fill='#'+pal[2])
        return
    if silhouette<.50 and shore.contains(Point(x,y)):
        for j in range(13):
            xx=sx+r*rng.uniform(-.8,.8)
            start=cy-r*rng.uniform(.05,.40)
            draw.line((xx,start,xx-1,start+r*rng.uniform(.6,1.05)),fill='#'+pal[j%3],width=2)
    blob(sx,cy,r,pal[0])
    for dx,dy,rr in [(.29,.06,.62),(-.28,-.1,.74),(.08,-.36,.69)]:
        blob(sx+r*dx,cy+r*dy,r*rr,pal[1])
    for dx,dy,rr in [(-.36,-.22,.48),(-.04,-.46,.44),(.34,-.27,.25)]:
        blob(sx+r*dx,cy+r*dy,r*rr,pal[2])
    for _ in range(8):
        px=sx+r*rng.uniform(-.68,.21);py=cy+r*rng.uniform(-.64,-.18)
        draw.line((px,py,px+rng.randint(1,3),py),fill='#'+pal[3])

def pagoda(poly):
    c=poly.centroid
    def ring(radius,z):
        return [screen(c.x+math.cos(i*math.pi/4)*radius,c.y+math.sin(i*math.pi/4)*radius,z) for i in range(8)]
    def tier(r1,z1,r2,z2,pal):
        a,b=ring(r1,z1),ring(r2,z2)
        for k in sorted(range(8),key=lambda k:a[k][1]+a[(k+1)%8][1]):
            n=(k+1)%8
            draw.polygon([a[k],a[n],b[n],b[k]],fill=pal[k%len(pal)])
        draw.polygon(b,fill=pal[-1])
    stone=['#aca180','#b5a887','#d5c6a2','#c8bc9b','#d6c9ac','#a69b81','#918975','#a99b82']
    slate=['#596063','#53595b','#81807a','#918e81']
    tier(7,0,6.2,2,stone)
    tier(5.4,2,4.5,10.2,stone)
    for dx,dy in [(3.5,-3.5),(4.8,0)]:
        sx,sy=screen(c.x+dx,c.y+dy,6.1)
        draw.rectangle((sx-1,sy-3,sx+1,sy+2),fill='#645f50')
    for j in range(13):
        z=10.2+1.83*j
        r=5.8-j*.255
        tier(r*.71,z-.5,r*.72,z+.55,stone)
        tier(r*.75,z+.42,r,z+.73,slate)
        tier(r,z+.73,r*.63,z+1.38,slate)
    tier(2.5,33.8,.7,35.7,stone)
    sx,sy=screen(c.x,c.y,37)
    draw.line((sx,sy,sx,sy+6),fill='#6a5b49',width=2)

def mixpoint(a,b,t):
    return (a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t)

def west_gate(poly):
    # Three red portals under a long tiled gable, attached to the surveyed gate footprint.
    center=poly.centroid
    x,y=center.x,center.y
    for off in (-7.1,-2.6,2.6,7.1):
        a=screen(x+1.7,y+off)
        b=screen(x+1.7,y+off,4.5)
        draw.line([a,b],fill='#924b39',width=4)
        draw.line([a,(a[0],a[1]-2)],fill='#c5b598',width=5)
    for z,col,w in [(3.6,'#9d5740',3),(4.25,'#775a3b',3),(4.65,'#a98e62',2)]:
        line(draw,[(x+2,y-8),(x+2,y+8)],col,w,z)
    for side,color in [(-1,'#596963'),(1,'#718381')]:
        draw.polygon([screen(x+side*3.5,y-9,4.8),screen(x+side*3.5,y+9,4.8),
                      screen(x,y+8,6.6),screen(x,y-8,6.6)],fill=color)
        line(draw,[(x+side*3.5,y-9),(x+side*3.5,y+9)],'#535951',2,4.8)
    line(draw,[(x,y-8.8),(x,y+8.8)],'#a8a68e',2,6.7)
    sx,sy=screen(x+2.9,y,4.3)
    draw.rectangle((sx-4,sy-1,sx+4,sy+1),fill='#393e35')
    draw.line((sx-2,sy,sx+2,sy),fill='#c8ae73')

def library_hall(poly,h):
    # Schematic raised hall of the East Library, kept inside the eastern wing.
    xmin,ymin,xmax,ymax=poly.bounds
    x=xmin+(xmax-xmin)*.68
    y=(ymin+ymax)/2
    hall=Polygon([(x-8,y-20),(x+8,y-20),(x+8,y+20),(x-8,y+20)]).intersection(poly)
    for g in parts(hall):
        if g.geom_type!='Polygon': continue
        for a,b in zip(g.exterior.coords,list(g.exterior.coords)[1:]):
            draw.polygon([screen(*a,h),screen(*b,h),screen(*b,h+2.3),screen(*a,h+2.3)],fill='#c0b6a2')
        paint(art,g,'#657776',z=h+2.3,edge='#535f60')
        for side,col in [(-1,'#586b6b'),(1,'#7b8d87')]:
            draw.polygon([screen(x+side*8,y-20,h+2.3),screen(x+side*8,y+20,h+2.3),
                          screen(x,y+14,h+5.5),screen(x,y-14,h+5.5)],fill=col)
        line(draw,[(x,y+14),(x,y-14)],'#b1af96',2,h+5.5)

def building(ident,p,poly):
    if p.get('name')=='北大西门':
        west_gate(poly)
        return
    if p.get('name')=='博雅塔':
        pagoda(poly)
        return
    treatment,style=refs.get(ident,['',''])
    roof=p.get('roof:shape') or treatment
    pitched=any(s in roof for s in ('hip','gable','coiled','pitched','pyramid','wudian','xieshan','saltbox','barrel','eave','mansard'))
    historic=any(s in style for s in ('heritage','courtyard','traditional','gallery','xieshan','wudian')) or p.get('name')=='北大西门'
    wall=rgb('c7bda4')
    walltag=p.get('building:colour','')
    if 'red' in style or walltag=='red' or walltag=='#b66943': wall=rgb('b7755e')
    elif historic or 'brick' in style: wall=rgb('aaa997')
    elif 'glass' in style: wall=rgb('9bb2ac')
    elif walltag=='#fff0b8': wall=rgb('d8be8f')
    h=p.get('extrusion_height_m',p['height_m'])
    # Both the outer facade and inward-facing courtyard facades are visible.
    rise=min(4.5,h*.27) if pitched else .55
    eave=max(2,h-rise)
    edges=[]
    for ring in [poly.exterior,*poly.interiors]:
        for a,b in zip(ring.coords,list(ring.coords)[1:]):
            dx,dy=b[0]-a[0],b[1]-a[1]
            if dx+dy>.05: edges.append((projected(*mixpoint(a,b,.5))[1],a,b))
    for _,a,b in sorted(edges):
        dx,dy=b[0]-a[0],b[1]-a[1]
        length=math.hypot(dx,dy)
        shade=-17*dy/length+10*dx/length
        draw.polygon([screen(*v,z) for v,z in [(a,0),(b,0),(b,eave),(a,eave)]],fill=tint(wall,shade),outline=tint(wall,shade-34))
        floors=max(1,min(12,round(eave/3.6)))
        bays=int(length/(3.8 if historic else 3.5))
        for level in range(floors):
            z=(level+.47)*eave/floors
            if z>2.5: line(draw,[a,b],tint(wall,shade-13),z=z-eave/floors*.37)
            for j in range(bays):
                left=mixpoint(a,b,(j+.23)/bays);right=mixpoint(a,b,(j+.71)/bays)
                wh=min(1.7,eave/floors*.49)
                draw.polygon([screen(*v,zz) for v,zz in [(left,z),(right,z),(right,z+wh),(left,z+wh)]],fill='#815c4b' if historic else '#667c7a')
                line(draw,[left,right],'#c8c4aa',z=z-.1)
    # Offset roof contours approximate ridges on arbitrary footprints, including holes.
    roofbase=rgb('687b7a' if pitched else 'aaa697')
    if 'red' in p.get('roof:colour','') or 'red-pitch' in style: roofbase=rgb('a2634c')
    if pitched:
        paint(art,poly,tint(roofbase,-13),z=eave,edge='#505955')
        inset=min(7.5,max(1.7,poly.minimum_rotated_rectangle.length/18))
        inner=poly.buffer(-inset,join_style='mitre')
        while inner.is_empty and inset>.22:
            inset*=.65
            inner=poly.buffer(-inset,join_style='mitre')
        if inner.is_empty: return
        ridge=inner.boundary
        for ring in [poly.exterior,*poly.interiors]:
            for a,b in zip(ring.coords,list(ring.coords)[1:]):
                length=math.dist(a,b)
                if length<.25: continue
                # Subdivision follows concave corners without bridging a courtyard.
                steps=max(1,math.ceil(length/4))
                for j in range(steps):
                    l=mixpoint(a,b,j/steps);r=mixpoint(a,b,(j+1)/steps)
                    il=nearest_points(Point(l),ridge)[1].coords[0];ir=nearest_points(Point(r),ridge)[1].coords[0]
                    if max(math.dist(l,il),math.dist(r,ir))>inset*2.4: continue
                    col=tint(roofbase,19*((b[0]-a[0])-(b[1]-a[1]))/length)
                    quad=[screen(*l,eave),screen(*r,eave),screen(*ir,h),screen(*il,h)]
                    draw.polygon(quad,fill=col)
                    draw.line([quad[0],quad[3]],fill=tint(col,-8))
        paint(art,inner,tint(roofbase,12),z=h,edge=tint(roofbase,-4))
        if p.get('name')=='北京大学图书馆': library_hall(poly,h)
    else:
        paint(art,poly,roofbase,z=eave,edge=tint(roofbase,-34))
        core=poly.buffer(-1.15,join_style='mitre')
        paint(art,core,tint(roofbase,9),z=eave+.2,edge=tint(roofbase,20))
        if poly.area>220:
            c=poly.representative_point()
            for j in range(2 if poly.area>650 else 1):
                px,py=c.x+j*5,c.y
                box=Polygon([(px,py),(px+3.2,py),(px+3.2,py+2.3),(px,py+2.3)])
                if core.contains(box):
                    paint(art,box,'#85897f',z=eave+.4)
                    paint(art,box,'#c8c3af',z=eave+1.1,edge='#95978b')

@contextmanager
def sprite_canvas(bounds):
    """Draw in a small translated pixel buffer using the same world projection."""
    global art, draw, ox, oy
    left,top,right,bottom=bounds
    base,base_draw,base_x,base_y=art,draw,ox,oy
    try:
        art=Image.new('RGBA',(right-left,bottom-top))
        draw=ImageDraw.Draw(art)
        ox-=left
        oy-=top
        yield art
    finally:
        art,draw,ox,oy=base,base_draw,base_x,base_y

layers=ROOT/'art/layers'
layers.mkdir(exist_ok=True)
art.save(layers/'ground.png',optimize=True)
sprites=[]
for depth,kind,args in sorted(objects,key=lambda o:o[0]):
    if kind=='tree':
        x,y,r,seed=args
        sx,sy=screen(x,y)
        bounds=(sx-32,sy-66,sx+32,sy+10)
        key='tree/'+str(seed)
    else:
        ident,p,poly=args
        key=ident
        x,y=poly.centroid.coords[0]
        base=[screen(*v) for v in poly.exterior.coords]
        height_pixels=math.ceil((p['height_m']+12)*SCALE)
        bounds=(min(v[0] for v in base)-15,min(v[1] for v in base)-height_pixels,
                max(v[0] for v in base)+16,max(v[1] for v in base)+16)
    with sprite_canvas(bounds) as surface:
        if kind=='tree': tree(*args)
        else: building(*args)
    crop=surface.getbbox()
    if not crop: continue
    sprite=surface.crop(crop)
    pos=(bounds[0]+crop[0],bounds[1]+crop[1])
    art.alpha_composite(sprite,pos)
    sprites.append((sprite,{'id':key,'kind':kind,'at':list(pos),
                            'ground_m':[round(x,3),round(y,3)],'depth_px':round(depth,3)}))

atlas_w=max(2048,max(im.width+2 for im,_ in sprites))
ax=ay=row_h=1
for im,obj in sorted(sprites,key=lambda item:-item[0].height):
    if ax+im.width+1>atlas_w:
        ax=1
        ay+=row_h+1
        row_h=0
    obj['rect']=[ax,ay,im.width,im.height]
    ax+=im.width+1
    row_h=max(row_h,im.height)
sprite_atlas=Image.new('RGBA',(atlas_w,ay+row_h+1))
for im,obj in sprites:
    sprite_atlas.paste(im,tuple(obj['rect'][:2]))
sprite_atlas.save(layers/'sprites.png',optimize=True)
(layers/'objects.json').write_text(json.dumps([obj for _,obj in sprites],separators=(',',':'))+'\n')

art.save(ROOT/'art/yanyuan.png',optimize=True)
miniature=art.copy()
miniature.thumbnail((384,256),Image.Resampling.LANCZOS)
miniature.save(ROOT/'art/overview.png')
places=[('relation/21716245','未名湖'),('way/240825562','博雅塔'),('relation/3249649','图书馆'),
        ('way/226703926','北大西门'),('way/226703004','静园'),('way/188711087','百周年纪念讲堂'),
        ('relation/15596323','新奥工学大楼'),('relation/11823279','物理学院楼'),('way/849765892','畅春园62号楼'),('way/531129099','燕南园'),('way/240832216','贝公楼')]
index={i:(p,g) for i,p,g in items}
places.extend((i,p['label']) for i,p,g in group('district') if p['label']!='燕园')
places += [(i,'五四体育场') for i,p,g in group('sport') if p.get('name')=='五四体育场']
marks=[]
for i,label in places:
    p,g=index[i]
    pt=g.representative_point() if p['kind'] in ('water','district') else g.centroid
    px,py=screen(pt.x,pt.y,p.get('height_m',0))
    marks.append({'id':i,'name':label,'x':px,'y':py,'lon':round(pt.x/MX+LON,6),'lat':round(pt.y/MY+LAT,6)})
manifest={'width':size[0],'height':size[1],'originLonLat':[LON,LAT],'metersPerDegree':[MX,MY],
          'screenOrigin':[ox,oy],'pixelsPerMeter':SCALE,'places':marks}
(ROOT/'art/scene.js').write_text('window.CAMPUS = '+json.dumps(manifest,ensure_ascii=False,separators=(',',':'))+';\n')
print('Map',size,'with',len(objects),'drawn objects and',len(marks),'landmarks')
