"""Draw field lines inside mapped sports footprints, and resolve named paved areas."""
import math
from shapely import affinity
from shapely.geometry import Point, LineString, box
from shapely.ops import unary_union
from features import family
def markings(t,g,ident=None):
    polygons=family(g,'Polygon')
    if not polygons:return []
    poly=max(polygons,key=lambda x:x.area)
    ring=list(poly.minimum_rotated_rectangle.exterior.coords)
    a,b,c=ring[:3];dx=b[0]-a[0];dz=b[1]-a[1];length=math.hypot(dx,dz);width=math.dist(b,c)
    if width>length:a,b,c=ring[1:4];dx=b[0]-a[0];dz=b[1]-a[1];length,width=width,length
    if length<10 or width<4:return []
    u,v=dx/length,dz/length
    f=1 if (c[0]-b[0])*(-v)+(c[1]-b[1])*u>0 else -1
    sport=t.get('sport');paint=[]
    if t.get('leisure')=='track' and poly.interiors:
        for r in poly.interiors:
            lanes=8 if ident=='relation/19720777' else int(t.get('lanes') or 6)
            for i in range(1,lanes):paint.append(poly.intersection(r.buffer(i*1.22).boundary))
        return paint
    if sport not in ('soccer','football','tennis','basketball','volleyball') or abs(poly.area/(width*length)-1)>.22:return []
    # Avoid drawing a single fictitious court over a multi-court complex.
    if sport=='soccer' or sport=='football':
        if not(35<length<130 and 18<width<90):return []
    elif length>37 or width>22:return []
    L=length-1.4;B=width-1.4;mark=[box(0,0,L,B).boundary,LineString([(L/2,0),(L/2,B)])]
    if sport in ('soccer','football'):
        mark.append(Point(L/2,B/2).buffer(min(9.15,L*.095)).boundary)
        for depth,wide in [(min(16.5,L*.16),B*.59),(min(5.5,L*.055),B*.26)]:
            for x,sign in [(0,1),(L,-1)]:mark.append(LineString([(x,(B-wide)/2),(x+sign*depth,(B-wide)/2),(x+sign*depth,(B+wide)/2),(x,(B+wide)/2)]))
    elif sport=='tennis':
        for y in (B*.125,B*.875):mark.append(LineString([(0,y),(L,y)]))
        for x in (.23*L,.77*L):mark.append(LineString([(x,B*.125),(x,B*.875)]))
        mark.append(LineString([(L*.23,B/2),(L*.77,B/2)]))
    elif sport=='basketball':
        mark.append(Point(L/2,B/2).buffer(1.8).boundary)
        for x,sign in [(0,1),(L,-1)]:mark.append(box(min(x,x+sign*L*.18),B*.34,max(x,x+sign*L*.18),B*.66).boundary)
    else:
        for x in (L/3,2*L/3):mark.append(LineString([(x,0),(x,B)]))
    for line in mark:
        paint.append(affinity.affine_transform(line,[u,-v*f,v,u*f,a[0]+.7*(u-v*f),a[1]+.7*(v+u*f)]).intersection(poly))
    return paint
