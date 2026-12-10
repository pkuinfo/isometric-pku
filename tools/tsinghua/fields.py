"""Draw field lines inside mapped sports footprints, and resolve named paved areas."""
import math
from shapely import affinity
from shapely.geometry import Point, LineString, box
from shapely.ops import unary_union
from features import family
# Standard 400 m tracks whose bend centres are fitted to the mapped outer ring (least-squares circles
# through the OSM arc vertices): ident → (bend centre, other bend centre, lanes). 东大操场: centres
# 84.1 m apart (standard 84.39), 8 lanes in the ESRI aerial and 東操.jpg; the inner ring in OSM is the
# pitch rectangle, so offsetting it drew a rounded rectangle of 5 lines instead of the oval.
OVALS={'relation/15098303':((1892.70,-1339.83),(1889.52,-1423.90),8)}

def oval(c1,c2,r,step=math.radians(4)):
    """Closed lane line: two straights joined by half circles of radius r about c1 and c2."""
    ax,az=c1[0]-c2[0],c1[1]-c2[1];n=math.hypot(ax,az);ax,az=ax/n,az/n
    base=math.atan2(-ax,az)   # angle of the right-hand normal (-az… turned so both bends run the same way)
    pts=[]
    for c,start in ((c1,base),(c2,base+math.pi)):
        k=int(math.pi/step)
        for i in range(k+1):
            a=start+math.pi*i/k
            pts.append((c[0]+r*math.cos(a),c[1]+r*math.sin(a)))
    pts.append(pts[0])
    return LineString(pts)

def markings(t,g,ident=None):
    if ident in OVALS:
        c1,c2,lanes=OVALS[ident]
        # Kerb line, lane lines every 1.22 m, outer line (IAAF lane width).
        return [oval(c1,c2,36.5+1.22*i) for i in range(lanes+1)]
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
    if t.get('leisure')=='track' and not poly.interiors:
        # A track mapped as one filled oval: the lanes run along its outer edge (outer line 0.4 m
        # in, lines every 1.22 m); the pitch and courts inside are mapped on their own.
        lanes=int(t.get('lanes') or (4 if poly.area<6000 else 6))
        return [r for i in range(lanes+1) for p in family(poly.buffer(-.4-1.22*i,quad_segs=16),'Polygon') for r in [LineString(p.exterior.coords)]]
    if t.get('leisure')=='track' and poly.interiors:
        for r in poly.interiors:
            lanes=8 if ident=='relation/19720777' else int(t.get('lanes') or 6)
            for i in range(1,lanes):paint.append(poly.intersection(r.buffer(i*1.22).boundary))
        return paint
    if sport not in ('soccer','football','tennis','basketball','volleyball') or abs(poly.area/(width*length)-1)>.22:return []
    # Avoid drawing a single fictitious court over a multi-court complex.
    if sport=='soccer' or sport=='football':
        if not(35<length<130 and 18<width<90):return []
    elif length>37 or width>22:return block(sport,poly,a,(u,v),f,length,width,ident)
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


# A mapped block of courts (紫荆网球场, 东操篮球场): standard courts side by side, as many as the block
# holds with their run-off (court length × width envelopes below), each court centred in an equal
# share of the block. Their direction is the one that fits more courts (along the block on a tie).
ENVELOPE={'tennis':(36.6,18.3,23.77,10.97),'basketball':(32.,19.,28.,15.),'volleyball':(24.,15.,18.,9.)}
def painted(ident):
    """Whether the court has a surface colour in sports-cover (tools/detail/sports_appearance.py)."""
    global PAINTED
    if PAINTED is None:
        import json
        from features import ROOT
        report=json.loads((ROOT/'data/sports-appearance.json').read_bytes())
        PAINTED={k for k,r in report.items() if r.get('classes')}
    return ident in PAINTED
PAINTED=None
def block(sport,poly,a,axes,f,length,width,ident=None):
    # Lines on a court block the imagery left unpainted would stand on the lawn.
    if not painted(ident):return []
    el,ew,cl,cw=ENVELOPE[sport];u,v=axes
    along,across=int(length//el),int(width//ew)
    turned=int(length//ew)*int(width//el)>along*across
    if turned:along,across=int(length//ew),int(width//el)
    if along*across<1 or along*across*el*ew<.45*length*width:return []
    def at(x,y):return (a[0]+u*x-v*f*y,a[1]+v*x+u*f*y)
    paint=[]
    for i in range(along):
        for j in range(across):
            cx,cy=(i+.5)*length/along,(j+.5)*width/across
            sx,sy=length/along,width/across
            # (x along the court, y across it) in block axes
            L=min(cl,(sy if turned else sx)-1);W=min(cw,(sx if turned else sy)-1)
            def pt(x,y):return at(cx+y,cy+x) if turned else at(cx+x,cy+y)
            def line(*q):paint.append(LineString([pt(x,y) for x,y in q]).intersection(poly))
            l,w=L/2,W/2
            line((-l,-w),(l,-w),(l,w),(-l,w),(-l,-w));line((0,-w),(0,w))
            if sport=='tennis':
                for sign in (-1,1):
                    line((-l,sign*w*.75),(l,sign*w*.75));line((sign*l*.54,-w*.75),(sign*l*.54,w*.75))
                line((-l*.54,0),(l*.54,0))
            elif sport=='basketball':
                paint.append(LineString([pt(1.8*math.cos(t/8*math.pi),1.8*math.sin(t/8*math.pi)) for t in range(17)]).intersection(poly))
                for sign in (-1,1):line((sign*l,-2.45),(sign*(l-5.8),-2.45),(sign*(l-5.8),2.45),(sign*l,2.45))
            else:
                for sign in (-1,1):line((sign*3,-w),(sign*3,w))
    return paint
