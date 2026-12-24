"""Bake footprint roofs, courtyards, facade bays and landmark volumes in metres."""
import json
import math
from pathlib import Path
import numpy as np
from shapely import affinity, constrained_delaunay_triangles
from shapely.geometry import Point, Polygon, box
from shapely.geometry.polygon import orient
from shapely.ops import nearest_points
from features import family
from dining import FLOORS
from typology import TYPES,assign

def apex_pt(pt,apex,y):return pt(apex[0],y,apex[1])

BRICK=(164,110,93); STONE=(213,205,179); GLASS=(103,122,128)
# Brick cottages with hipped tile roofs and eaves (胜因院, 新林院): data/tsinghua-cottages.json.
COTTAGES=set(json.loads((Path(__file__).resolve().parents[2]/'data/tsinghua-cottages.json').read_text())['ids'])
COTTAGE_PITCH=math.tan(math.radians(30));COTTAGE_EAVE=.5

def hip_depth(poly):
    """Run of a hipped roof: the mitred inset at which the footprint shrinks to its ridge lines."""
    lo,hi=0.,math.sqrt(poly.area)
    for _ in range(18):
        mid=(lo+hi)/2;s=poly.buffer(-mid,join_style='mitre')
        if s.is_empty or s.area<.05:hi=mid
        else:lo=mid
    return max(lo-.12,.3)

def offset_ring(coords,d):
    """Mitred outward offset of a counter-clockwise ring, vertex for vertex."""
    pts=np.array(coords[:-1],float);n=len(pts);out=[]
    for i in range(n):
        p,a,b=pts[i],pts[i-1],pts[(i+1)%n]
        e1=(p-a)/max(np.linalg.norm(p-a),1e-9);e2=(b-p)/max(np.linalg.norm(b-p),1e-9)
        n1=np.array([e1[1],-e1[0]]);n2=np.array([e2[1],-e2[0]])
        m=n1+n2;k=np.dot(m,n1)
        out.append(p+d*n1 if abs(k)<.2 else p+d*m/k)
    return out
def long_axis(poly):
    """Unit vector along the long side of a footprint, and that side's length."""
    sides=np.diff(np.array(poly.minimum_rotated_rectangle.exterior.coords[:3]),axis=0);n=np.linalg.norm(sides,axis=1);k=n.argmax()
    return sides[k]/n[k],n[k]
class Mesh:
    def __init__(self):self.tris=[];self.tints=[]
    def tri(self,a,b,c,col,mat=2):
        self.tris.append((a,b,c));self.tints.append((*col,mat))
    def quad(self,a,b,c,d,col,mat=2):
        self.tri(a,b,c,col,mat);self.tri(a,c,d,col,mat)
    def lid(self,g,h,col):
        for t in constrained_delaunay_triangles(g).geoms:
            self.tri(*[(x,h,z) for x,z in list(t.exterior.coords)[:3]],col,6)
    def walls(self,g,base,h,col,roof,detail,floors,windows=True,spec=None,street=None):
        """Extruded walls with a lid; with detail the facade of `spec` (typology.TYPES) is drawn on them."""
        if detail and windows and h-base>=2.6:
            spec=dict(spec or {**TYPES['academic'],'wall':col,'entrance':'door'})
            if spec.get('wall') is None:spec['wall']=col
            return self.facade(g,base,h,spec,roof,floors,street)
        for poly in family(g,'Polygon'):
            poly=orient(poly,sign=1)
            self.lid(poly,h,roof)
            gable=windows and spec and spec.get('gable');along=long_axis(poly)[0] if gable else None
            for ring in [poly.exterior,*poly.interiors]:
                for a,b in zip(ring.coords,list(ring.coords)[1:]):
                    dx,dz=b[0]-a[0],b[1]-a[1];length=math.hypot(dx,dz)
                    if length<.02:continue
                    # The same wall colour as facade() below: the far mesh is a subset of the near one.
                    paint=gable['wall'] if gable and abs(dx*along[0]+dz*along[1])<.5*length else col
                    self.quad((a[0],base,a[1]),(b[0],base,b[1]),(b[0],h,b[1]),(a[0],h,a[1]),paint,2)
    def facade(self,g,base,h,spec,roof,floors=0,street=None):
        """Typology facade: storeys, punched/ribbon/curtain/zigzag windows with frames, plinth, bands,
        eave, balconies, one street entrance and a roof stair head. All proud of the wall by a few cm
        so the far mesh (the plain walls) stays a subset. Window counts follow the bay module of the
        type, not the wall length: short walls get few or no windows (typology.py)."""
        kind=spec['kind'];wall=spec['wall'];frame=spec['frame'];bay=spec['bay'];ww,wh=spec['win'];sill=spec['sill']
        storey=spec['storey'];glass=spec.get('glass',GLASS)
        floors=spec.get('floors') or floors
        if not floors or not 2.6<=(h-base)/floors<=5.2:floors=max(1,round((h-base)/storey))
        rise=(h-base)/floors
        ground=spec.get('ground')   # (height, glazing height) of a taller ground storey (canteens)
        plinth_h,plinth_col=spec.get('plinth',(0,None))
        eave=spec.get('eave');bands=spec.get('bands');tile=spec.get('base');balcony=spec.get('balcony');panel=spec.get('panel')
        crown=spec.get('crown');belt=spec.get('belt');gable=spec.get('gable')
        door=None
        for poly in family(g,'Polygon'):
            poly=orient(poly,sign=1)
            self.lid(poly,h,roof)
            along,span=long_axis(poly)
            if spec.get('heads'):
                # One lift head per stair unit along the ridge, north of the middle (photo and aerial: ≈ 5 × 7 m, 4 m high).
                c=np.array(poly.centroid.coords[0]);n=max(1,round(span/spec['units']))
                across=np.array([-along[1],along[0]]);across=across if across[1]<0 else -across
                for i in range(n):
                    q=c+along*((i+.5)/n-.5)*span+across*2.4
                    head=Polygon([tuple(q+along*u+across*v) for u,v in ((-2.5,-3.2),(2.5,-3.2),(2.5,3.2),(-2.5,3.2))])
                    self.walls(head,h,h+4,spec['heads'],roof,False,1)
            elif h-base>9 and kind!='curtain':
                # Stair head on the flat roof, in the corner farthest from the street.
                inset=poly.buffer(-3.2,join_style='mitre')
                if not inset.is_empty and inset.area>30:
                    c=inset.representative_point()
                    self.walls(box(c.x-2.2,c.y-1.5,c.x+2.2,c.y+1.5),h,h+2.4,(150,146,138),(128,126,120),False,1)
            # Entrance wall: the long exterior edge nearest the street, else the longest south-facing one.
            edges=[(a,b) for a,b in zip(poly.exterior.coords,list(poly.exterior.coords)[1:]) if math.hypot(b[0]-a[0],b[1]-a[1])>=7]
            if edges and spec.get('units'):
                # Unit doors go on a long side, never a gable end.
                longest=max(math.hypot(b[0]-a[0],b[1]-a[1]) for a,b in edges);edges=[e for e in edges if math.dist(*e)>=.6*longest]
            if edges and door is None:
                def score(e):
                    (ax,az),(bx,bz)=e;L=math.hypot(bx-ax,bz-az);nx,nz=(bz-az)/L,-(bx-ax)/L
                    mid=Point((ax+bx)/2+nx*2,(az+bz)/2+nz*2)
                    # Slabs with south balconies (housing, 紫荆 tile type) have their stair cores and unit
                    # doors on the north side (Beijing 板楼), whichever side the nearest street is on.
                    north=60 if (balcony or spec.get('rear')) and spec.get('units') and nz<-.5 else 0
                    if street is not None:return street.distance(mid)-north
                    return (0 if nz>.3 else 50)-L*.1
                best=min(edges,key=score)
                if street is None or score(best)<45:door=best
            for ring in [poly.exterior,*poly.interiors]:
                for a,b in zip(ring.coords,list(ring.coords)[1:]):
                    dx,dz=b[0]-a[0],b[1]-a[1];length=math.hypot(dx,dz)
                    if length<.02:continue
                    nx,nz=dz/length,-dx/length
                    def pt(u,y,off=0):return (a[0]+dx*u/length+off*nx,y,a[1]+dz*u/length+off*nz)
                    def panel_(left,right,bottom,top,colour,slot,off):self.quad(pt(left,bottom,off),pt(right,bottom,off),pt(right,top,off),pt(left,top,off),colour,slot)
                    end=gable and abs(dx*along[0]+dz*along[1])<.5*length
                    panel_(0,length,base,h,gable['wall'] if end else wall,2,0)
                    if belt:
                        # 双清苑: white cornice over the cream storeys, white belt under the grey crown.
                        panel_(0,length,base,base+tile[0]*rise,tile[1],2,.02)
                        panel_(0,length,base+tile[0]*rise-belt[0],base+tile[0]*rise,belt[1],2,.05)
                        if crown:
                            top=h-crown[0]*rise
                            if end:panel_(0,length,top,h,crown[2],2,.02)
                            elif nz>.5:
                                # Grey between the brick piers of each stair unit.
                                k=max(1,round(length/spec['units']));w=length/k
                                for i in range(k):panel_((i+.5)*w-.35*w,(i+.5)*w+.35*w,top,h,crown[1],2,.02)
                            panel_(0,length,top-belt[0],top,belt[1],2,.05)
                    if length<2.5:continue
                    if end and gable.get('blank'):continue
                    south=nz>.5
                    # Shopfronts (底商): ground storey of a street-facing wall of a shop or commercial block.
                    shop=spec.get('shopfront') and length>=6 and (street.distance(Point(*pt(length/2,0,3)[::2]))<25 if street is not None else nz>.3)
                    if plinth_h and plinth_col:panel_(0,length,base,base+plinth_h,plinth_col,2,.05)
                    if tile and not belt:panel_(0,length,base+plinth_h,base+tile[0]*rise,tile[1],2,.04)
                    if eave:panel_(0,length,h-eave[0],h,eave[1],2,.08)
                    if bands:
                        for f in range(1,floors):
                            for k in range(bands[0]):panel_(0,length,base+f*rise-.12-k*.42,base+f*rise-.12-k*.42+bands[1],bands[2],2,.05)
                    # Street entrance on this edge: door, canopy or glazed lobby; no window beside it.
                    entrance=None;doors=[length/2]
                    if door and not shop and (a[0],a[1])==tuple(door[0]) and (b[0],b[1])==tuple(door[1]):
                        entrance=spec.get('entrance','door')
                        doors=self.unit_doors(length,spec,kind,bay)
                    for du in doors if entrance else ():
                        dark=(58,68,72)
                        if entrance=='unit':
                            self.unit_entrance(pt,du,base,rise,floors,h,wall,frame,glass)
                            continue
                        if entrance=='glazed':
                            w=min(8,length*.5);panel_(du-w/2,du+w/2,base+.1,base+min(h-base-.6,(ground[0] if ground else rise)+rise*.6),glass,12,.07)
                            panel_(du-1.3,du+1.3,base+.1,base+2.5,dark,12,.09)
                        else:panel_(du-1.3,du+1.3,base+.05,base+2.6,dark,12,.07)
                        canopy=dict(canopy=(4.6,2.0),porch=(5.2,2.6),door=(3.2,1.3),glazed=(0,0))[entrance]
                        if canopy[0]:
                            cw,cd=canopy;y=base+(3.3 if entrance=='porch' else 3.0)
                            corners=[pt(du-cw/2,y,.02),pt(du+cw/2,y,.02),pt(du+cw/2,y,cd),pt(du-cw/2,y,cd)]
                            top=[(x,y+.28,z) for x,_,z in corners]
                            col=eave[1] if eave else (218,214,204)
                            self.quad(*top,col,6);self.quad(*corners[::-1],col,2)
                            for i in range(4):
                                p1,p2=corners[i],corners[(i+1)%4];self.quad(p1,p2,(p2[0],y+.28,p2[2]),(p1[0],y+.28,p1[2]),col,2)
                            if entrance=='porch':
                                for u in (du-cw/2+.35,du+cw/2-.35):
                                    x,_,z=pt(u,0,cd-.4);self.column(x,z,.22,base,y,col,8)
                            # Steps: two low treads in front of the door.
                            for i,(d0,d1) in enumerate([(0,.7),(.7,1.3)]):
                                tread=[pt(du-cw/2-.2,base,d0),pt(du+cw/2+.2,base,d0),pt(du+cw/2+.2,base,d1),pt(du-cw/2-.2,base,d1)]
                                yt=base+.3-.15*i
                                self.quad(*[(x,yt,z) for x,_,z in tread],(150,146,138),2)
                                self.quad(tread[2],tread[3],(tread[3][0],yt,tread[3][2]),(tread[2][0],yt,tread[2][2]),(150,146,138),2)
                    if kind=='plain' and length<6:continue
                    if kind in('ribbon','curtain'):
                        n=max(1,round(length/max(bay,3)));bw=length/n
                        for f in range(floors):
                            y=base+f*rise;top=y+rise-(.9 if kind=='curtain' else max(.5,rise-sill-wh))
                            lo=y+(.9 if kind=='curtain' else sill)
                            if entrance and f==0:
                                # Glazing stops either side of the entrance (ribbon types: one door).
                                for l,r in [(.25,length/2-3.4),(length/2+3.4,length-.25)]:
                                    if r-l>1:panel_(l,r,lo,top,glass,12,.065)
                            else:panel_(.25,length-.25,lo,top,glass,12,.065)
                            for j in range(1,n):panel_(j*bw-.05,j*bw+.05,lo,top,frame,2,.08)
                            panel_(.25,length-.25,lo-.08,lo,frame,2,.08);panel_(.25,length-.25,top,top+.08,frame,2,.08)
                        continue
                    n=max(1,round(length/bay)) if kind!='plain' else max(1,int(length//bay));bw=length/n
                    if bw<ww+.5:
                        n=max(1,int(length//(ww+.9)));bw=length/n
                        if bw<ww+.5:continue
                    for f in range(floors):
                        y=base+f*rise;wtop=min(wh,rise-sill-.35)
                        if shop and f==0:
                            self.shopfront(pt,length,y,rise,frame,glass,wall)
                            continue
                        if ground and f==0:
                            # Tall glazed ground storey (dining halls): one wide pane per bay.
                            for j in range(n):
                                cu=(j+.5)*bw
                                if entrance and min(abs(cu-u) for u in doors)<3.4:continue
                                panel_(cu-bw/2+.4,cu+bw/2-.4,y+.5,y+.5+ground[1],frame,2,.045);panel_(cu-bw/2+.47,cu+bw/2-.47,y+.57,y+.43+ground[1],glass,12,.065)
                            continue
                        for j in range(n):
                            cu=(j+.5)*bw
                            if entrance and min(abs(cu-u) for u in doors)<(1.0 if entrance=='unit' else 3.4) and (f==0 or entrance=='unit'):continue
                            if kind=='plain' and f==0 and j%2:continue
                            if kind=='zigzag':
                                # Sawtooth bay window: two angled panes meeting 0.5 m proud of the wall.
                                u0,u1=cu-ww/2,cu+ww/2;lo,hi=y+sill,y+sill+wtop
                                apex=(cu,.5);self.quad(pt(u0,lo,.02),apex_pt(pt,apex,lo),apex_pt(pt,apex,hi),pt(u0,hi,.02),glass,12)
                                self.quad(apex_pt(pt,apex,lo),pt(u1,lo,.02),pt(u1,hi,.02),apex_pt(pt,apex,hi),glass,12)
                                for yy,c in [(lo,frame),(hi,frame)]:self.tri(pt(u0,yy,.02),pt(u1,yy,.02),apex_pt(pt,apex,yy),c,2)
                                self.tri(pt(u0,lo-.05,.02),pt(u1,lo-.05,.02),apex_pt(pt,apex,lo-.05),wall,2)
                                continue
                            if panel:panel_(cu-panel[0]/2,cu+panel[0]/2,y+sill-.3,y+sill-.3+min(panel[1],rise-.5),panel[2],2,.03)
                            if spec.get('frames',True):panel_(cu-ww/2-.06,cu+ww/2+.06,y+sill-.06,y+sill+wtop+.06,frame,2,.045)
                            panel_(cu-ww/2,cu+ww/2,y+sill,y+sill+wtop,glass,12,.065)
                            # Enclosed balconies sit on every other bay (the living rooms); open ones on every bay.
                            if balcony and south and f>0 and not (entrance and f==0) and (len(balcony)<4 or j%2==0):
                                # Slab top, slab front and railing front only: the faces seen from above.
                                bd,rh,bc=balcony[:3];y0=y+.02
                                c0,c1=pt(cu-bw/2+.3,y0,.02),pt(cu+bw/2-.3,y0,.02);d0,d1=pt(cu-bw/2+.3,y0,bd),pt(cu+bw/2-.3,y0,bd)
                                lift=lambda p,dy:(p[0],p[1]+dy,p[2])
                                self.quad(lift(c0,.14),lift(c1,.14),lift(d1,.14),lift(d0,.14),bc,2)
                                self.quad(d0,d1,lift(d1,.14+rh),lift(d0,.14+rh),bc,2)
                                side=tuple(int(v*.9) for v in bc)
                                if len(balcony)>3:
                                    # Enclosed (封闭阳台): glazing over the parapet up to the slab above, side walls
                                    # full height, a lid on the top storey.
                                    top=y+rise-.02 if f<floors-1 else y+rise-.3;head=y+rise-.4
                                    at=lambda p,yy:(p[0],yy,p[2])
                                    self.quad(lift(d0,.14+rh),lift(d1,.14+rh),at(d1,head),at(d0,head),glass,12)
                                    self.quad(at(d0,head),at(d1,head),at(d1,top),at(d0,top),bc,2)
                                    # Two mullions: the casements of an enclosed balcony, not one sheet of glass.
                                    for k in (1,2):
                                        m0=pt(cu-bw/2+.3+(bw-.6)*k/3-.05,y0,bd+.03);m1=pt(cu-bw/2+.3+(bw-.6)*k/3+.05,y0,bd+.03)
                                        self.quad(at(m0,y0+.14+rh),at(m1,y0+.14+rh),at(m1,head),at(m0,head),frame,2)
                                    self.quad(d1,(d1[0],top,d1[2]),(c1[0],top,c1[2]),c1,side,2)
                                    self.quad(c0,(c0[0],top,c0[2]),(d0[0],top,d0[2]),d0,side,2)
                                    if f==floors-1:self.quad((c0[0],top,c0[2]),(c1[0],top,c1[2]),(d1[0],top,d1[2]),(d0[0],top,d0[2]),bc,2)
                                else:self.quad(d1,lift(d1,.14+rh),lift(c1,.14+rh),c1,side,2)
        return self
    def shopfront(self,pt,length,y,rise,frame,glass,wall):
        """Ground-floor shops: a glazed front per 3–4.5 m bay in a dark frame under a fascia board, one
        signboard colour per shop of two or three bays, the whole storey a few cm proud of the wall."""
        def face(l,r,lo,hi,off,col,slot=2):self.quad(pt(l,lo,off),pt(r,lo,off),pt(r,hi,off),pt(l,hi,off),col,slot)
        n=max(1,round(length/3.8));bw=length/n;top=y+min(rise-.25,3.4)
        signs=((150,52,44),(52,78,120),(62,104,74),(196,176,120),(170,162,150),(122,60,40))
        face(.2,length-.2,y+.02,top-.75,.05,(48,52,56))
        k=int(abs(pt(0,0)[0]*7+pt(0,0)[2]*3))   # a fixed per-wall start in the colour cycle
        j=0
        while j<n:
            w=2+(k+j)%2;col=signs[(k+j)%len(signs)]
            face(j*bw+.2,min(n,j+w)*bw-.2,top-.7,top-.05,.14,col)
            j+=w
        for j in range(n):
            face(j*bw+.35,(j+1)*bw-.35,y+.12,top-.85,.08,glass,12)
    @staticmethod
    def unit_doors(length,spec,kind,bay):
        """Positions along the entrance wall of its doors: one per `units` metres (单元门 of a housing
        slab, the stair doors of a long dormitory), each on the centre of a window bay; else the middle."""
        units=spec.get('units')
        if not units or kind not in ('punched','zigzag') or length<units*1.5:return [length/2]
        n=max(1,round(length/units));nb=max(1,round(length/bay));bw=length/nb
        return sorted({(min(nb-1,int((j+.5)*length/n/bw))+.5)*bw for j in range(n)})
    def unit_entrance(self,pt,du,base,rise,floors,h,wall,frame,glass):
        """单元门: a dark door in a shallow recess (two cheeks and a lintel), a thin concrete canopy,
        two steps, and above it the stair window of each half landing, offset half a storey from the flats'."""
        def face(l,r,lo,hi,off,col,slot=2):self.quad(pt(l,lo,off),pt(r,lo,off),pt(r,hi,off),pt(l,hi,off),col,slot)
        cheek=tuple(int(v*.82) for v in wall);dark=(52,58,62);slab=(196,192,184);stone=(150,146,138)
        face(du-.75,du+.75,base+.05,base+2.25,.03,dark,12)
        for u in (du-.95,du+.95):self.quad(pt(u,base,.02),pt(u,base,.42),pt(u,base+2.55,.42),pt(u,base+2.55,.02),cheek,2)
        face(du-.95,du+.95,base+2.25,base+2.55,.42,cheek)
        # Canopy slab: top, front and the two ends.
        y=base+2.55;cw,cd=1.45,1.25
        corners=[pt(du-cw,y,.02),pt(du+cw,y,.02),pt(du+cw,y,cd),pt(du-cw,y,cd)]
        up=lambda p:(p[0],y+.16,p[2])
        self.quad(*[up(c) for c in corners],slab,6);self.quad(*corners[::-1],slab,2)
        self.quad(corners[3],corners[2],up(corners[2]),up(corners[3]),slab,2)
        for i,j in ((0,3),(2,1)):self.quad(corners[i],corners[j],up(corners[j]),up(corners[i]),slab,2)
        for i,(d0,d1) in enumerate([(0,.75),(.75,1.15)]):
            tread=[pt(du-1.2,base,d0),pt(du+1.2,base,d0),pt(du+1.2,base,d1),pt(du-1.2,base,d1)];yt=base+.3-.15*i
            self.quad(*[(x,yt,z) for x,_,z in tread],stone,2)
            self.quad(tread[2],tread[3],(tread[3][0],yt,tread[3][2]),(tread[2][0],yt,tread[2][2]),stone,2)
        for f in range(1,floors-1):
            lo=base+(f+.5)*rise+.45;hi=min(lo+1.0,h-.6)
            if hi-lo<.5:break
            face(du-.66,du+.66,lo-.06,hi+.06,.045,frame);face(du-.6,du+.6,lo,hi,.065,glass,12)
    def pitched(self,g,low,high,colour):
        for poly in family(g,'Polygon'):
            inset=poly.buffer(-min(3.3,math.sqrt(poly.area)*.10),join_style='mitre')
            if inset.is_empty:continue
            self.lid(inset,high,colour)
            for ring in [poly.exterior,*poly.interiors]:
                for a,b in zip(ring.coords,list(ring.coords)[1:]):
                    u=nearest_points(Point(a),inset.boundary)[1];v=nearest_points(Point(b),inset.boundary)[1]
                    self.quad((a[0],low,a[1]),(b[0],low,b[1]),(v.x,high,v.y),(u.x,high,u.y),colour,4)
    def hipped(self,g,eave,high,colour,wall):
        """Hipped roof at COTTAGE_PITCH from the eave line to the ridge lines (the footprint's mitred
        inset at hip_depth), carried out COTTAGE_EAVE beyond the walls with a soffit underneath."""
        for poly in family(g,'Polygon'):
            poly=orient(poly.simplify(.05),sign=1)
            d=hip_depth(poly);inset=poly.buffer(-d,join_style='mitre')
            if inset.is_empty:continue
            for part in family(inset,'Polygon'):self.lid(part,high,colour)
            low=eave-(high-eave)*COTTAGE_EAVE/d
            ring=list(poly.exterior.coords);outer=offset_ring(ring,COTTAGE_EAVE)
            n=len(ring)-1
            for i in range(n):
                a,b=ring[i],ring[(i+1)%n];oa,ob=outer[i],outer[(i+1)%n]
                u=nearest_points(Point(a),inset.boundary)[1];v=nearest_points(Point(b),inset.boundary)[1]
                self.quad((oa[0],low,oa[1]),(ob[0],low,ob[1]),(v.x,high,v.y),(u.x,high,u.y),colour,4)
                self.quad((a[0],eave,a[1]),(b[0],eave,b[1]),(ob[0],low,ob[1]),(oa[0],low,oa[1]),tuple(int(c*.7) for c in wall),2)
    def column(self,x,z,r,low,high,col,n=12):
        self.walls(Point(x,z).buffer(r,quad_segs=max(2,n//4)),low,high,col,col,False,1)
    def dome(self,cx,cz,r,base,rise,n=32):
        def vertex(i,j):
            a=2*math.pi*i/n;b=math.pi*j/16
            return cx+r*math.cos(b)*math.cos(a),base+rise*math.sin(b),cz+r*math.cos(b)*math.sin(a)
        for j in range(8):
            for i in range(n):
                self.quad(vertex(i,j),vertex(i+1,j),vertex(i+1,j+1),vertex(i,j+1),(120,146,132),7)
    def gate(self,g,height,detail):
        # Local x points east and positive depth faces south, towards Qinghua Road.
        corners=np.array(g.minimum_rotated_rectangle.exterior.coords[:4])
        sides=np.roll(corners,-1,axis=0)-corners
        lengths=np.linalg.norm(sides,axis=1)
        axis=sides[lengths.argmax()]/max(lengths)
        if axis[0]<0:axis=-axis
        outward=np.array([-axis[1],axis[0]])
        centre=corners.mean(axis=0);width=max(lengths);depth=min(lengths)/2
        chalk=(222,222,212);brick=(110,118,119);trim=(203,205,200)
        def p(x,y,d):
            xz=centre+x*width*axis+d*depth*outward
            return (xz[0],y*height,xz[1])
        def block(x1,x2,y1,y2,d1,d2,col):
            footprint=Polygon([(v[0],v[2]) for v in [p(x1,0,d1),p(x2,0,d1),p(x2,0,d2),p(x1,0,d2)]])
            self.walls(footprint,y1*height,y2*height,col,col,False,1)
        def strip(x1,x2,lo1,lo2,hi1,hi2,d,col):
            for face in [-d,d]:
                self.quad(p(x1,lo1,face),p(x2,lo2,face),p(x2,hi2,face),p(x1,hi1,face),col)
            self.quad(p(x1,hi1,-d),p(x2,hi2,-d),p(x2,hi2,d),p(x1,hi1,d),col)
            self.quad(p(x1,lo1,-d),p(x2,lo2,-d),p(x2,lo2,d),p(x1,lo1,d),col)
        # Dimensions below are proportions fitted to Fig. 3 (front/back) and Fig. 4
        # (reconstruction comparison), not independent survey measurements.
        for cx,r,span,spring,top,d in [(0,.131,.269,.442,.865,.72),
                                        (-.377,.055,.108,.245,.435,.46),(.377,.055,.108,.245,.435,.46)]:
            for sign in [-1,1]:
                a,b=sorted([cx+sign*r,cx+sign*span]);block(a,b,0,top,-d,d,brick)
            arc=np.linspace(math.pi,0,19)
            for a,b in zip(arc,arc[1:]):
                x1,x2=cx+r*math.cos(a),cx+r*math.cos(b)
                y1,y2=spring+r*width/height*math.sin(a),spring+r*width/height*math.sin(b)
                strip(x1,x2,y1,y2,top,top,d,chalk)
                strip(x1,x2,y1,y2,y1+.022,y2+.022,d+.035,trim)
        for sign in [-1,1]:
            def span(a,b):return sorted([sign*a,sign*b])
            block(*span(.127,.269),0,.199,-.93,.96,trim)
            for frac in [.159,.229]:
                x,z=p(sign*frac,0,.73)[::2]
                self.column(x,z,.021*width,.198*height,.764*height,chalk,16)
                block(*span(frac-.023,frac+.023),.20,.765,-.86,-.70,chalk)
                block(*span(frac-.028,frac+.028),.758,.796,-.92,.98,chalk)
            # The side walls are thinner than the main piers. A curved shoulder
            # descends from each central pier to a small outward-facing scroll.
            xs=np.linspace(.257,.452,14)
            def shoulder(x):return .461+.27*(1-(x-.257)/.195)**2.7
            for a,b in zip(xs,xs[1:]):
                x1,x2=sign*a,sign*b
                strip(x1,x2,.430,.430,shoulder(a),shoulder(b),.48,chalk)
            block(*span(.267,.495),.405,.435,-.54,.54,trim)
            for y in [.08,.185,.29,.379]:
                block(*span(.435,.481),y,y+.014,-.52,.52,trim)
            angles=np.linspace(0,math.tau,21)
            def rim(a,d):return p(sign*(.45+.024*math.cos(a)),.469+.024*width/height*math.sin(a),d)
            for a,b in zip(angles,angles[1:]):
                self.quad(rim(a,-.50),rim(b,-.50),rim(b,.50),rim(a,.50),chalk)
                for d in [-.50,.50]:self.tri(p(sign*.45,.469,d),rim(a,d),rim(b,d),chalk)
            for face in [-.515,.515]:
                # Spiral moulding in the plane of the facade.
                spiral=np.linspace(0,math.tau*1.3,27)
                for a,b in zip(spiral,spiral[1:]):
                    def scroll(t,offset):
                        radius=(.024-.0026*t)*width+offset
                        return p(sign*(.45+math.cos(t)*radius/width),.469+math.sin(t)*radius/height,face)
                    self.quad(scroll(a,-.026),scroll(b,-.026),scroll(b,.026),scroll(a,.026),trim)
        for span_x,lo,hi,d in [(.283,.8,.833,.92),(.303,.856,.893,.99),(.257,.891,.948,.79),(.249,.948,.969,.83)]:
            block(-span_x,span_x,lo,hi,-d,d,chalk)
        for x in [-.21,0,.21]:block(x-.046,x+.046,.968,1,-.73,.73,chalk)
        block(-.143,.143,.65,.786,.72,.77,chalk)
        if detail:
            # Right-to-left lettering. Typeset approximation of the inscription.
            from PIL import Image,ImageDraw,ImageFont
            font=ImageFont.truetype('NotoSerifCJK-Regular.ttc',28,index=2)
            mask=Image.new('L',(84,32))
            ImageDraw.Draw(mask).text((42,16),'園華清',anchor='mm',font=font,fill=255)
            for row,line in enumerate(np.array(mask)>75):
                breaks=np.flatnonzero(np.diff(np.pad(line.astype(int),(1,1))))
                for a,b in zip(breaks[::2],breaks[1::2]):
                    x1=-.103+.206*a/84;x2=-.103+.206*b/84;y=.761-row*.082/32
                    self.quad(p(x1,y,.775),p(x2,y,.775),p(x2,y-.082/32,.775),p(x1,y-.082/32,.775),(59,63,62))
    def pack(self,centre):
        rec=np.empty(len(self.tris),dtype=[('xyz','<i2',(3,3)),('paint','u1',4)])
        xyz=np.rint((np.array(self.tris)-centre)*64)
        assert xyz.min()>=-32768 and xyz.max()<=32767
        rec['xyz']=xyz;rec['paint']=np.clip(self.tints,0,255);return rec.tobytes()

def model(g,t,height,roof,detail,parts):
    m=Mesh();name=t.get('name');floors=max(1,round(float(t.get('building:levels') or height/3.45)))
    if t.get('modelId')=='way/937482182':floors=6
    if name in FLOORS:floors=FLOORS[name][0]
    if name=='熙春园餐厅':
        # Long courtyard-side range, with a ridge parallel to its long walls.
        eave=height*.69;tile=(88,86,82)
        m.walls(g,0,eave,(211,206,194),tile,detail,1)
        corners=np.array(g.minimum_rotated_rectangle.exterior.coords[:4])
        if np.linalg.norm(corners[1]-corners[0])>np.linalg.norm(corners[2]-corners[1]):
            corners=np.roll(corners,1,axis=0)
        a,b,c,d=corners
        lift=lambda xy,y:(xy[0],y,xy[1])
        for left,right in [(a,d),(b,c)]:
            m.quad(lift(left,eave),lift(right,eave),lift((c+d)/2,height),lift((a+b)/2,height),tile,4)
        for left,right in [(a,b),(d,c)]:
            m.tri(lift(left,eave),lift(right,eave),lift((left+right)/2,height),(211,206,194),2)
        return m
    if name=='清芬园餐厅':
        # Seven atrium lights, approximately registered against the overhead image.
        deck=height-1.8
        brick=(162,104,78)
        wing=g.intersection(box(1500,-1460,1575,-1419.2))
        main=g.difference(wing)
        # The east-west public passage passes through the ground storey.
        passage=main.intersection(box(1500,-1378.8,1575,-1374.6))
        court=Polygon([(1545.4,-1370.9),(1552.3,-1371.1),
                       (1552.8,-1360.4),(1546.0,-1360.1)])
        m.walls(main.difference(passage).difference(court),0,deck,brick,roof,detail,3)
        m.walls(court,0,deck-4.1,brick,(100,100,87),False,2)
        m.walls(passage,4.1,deck,brick,roof,detail,2)
        m.walls(wing,0,deck,brick,roof,False,3)
        # The west elevation repeats broad glazed bays between stepped brick
        # piers. Their positions follow roof breaks in the registered image.
        for z,wide in [(-1417.1,9.4),(-1406.5,10.1),(-1394.3,10.1),
                       (-1382.1,9.7),(-1365.8,10.4)]:
            def west(d,y,inset=0):
                return (1518.69+(z+d+1418.02)*.0518+inset,y,z+d)
            m.quad(west(0,deck,-.12),west(wide,deck,-.12),
                   west(wide,deck+.25,5.8),west(0,height-.12,5.8),brick,4)
            m.quad(west(0,deck),west(0,height-.12,5.8),
                   west(0,height-.12,6.05),west(0,deck,6.05),brick,2)
            if detail:
                for low,high in [(1.0,3.8),(7.0,9.6),(11.9,14.5)]:
                    m.quad(west(.9,low,-.22),west(wide-.65,low,-.22),
                           west(wide-.65,high,-.22),west(.9,high,-.22),GLASS,12)
                    for d in np.arange(1.6,wide-.7,.83):
                        m.quad(west(d,low,-.24),west(d+.09,low,-.24),
                               west(d+.09,high,-.24),west(d,high,-.24),(83,82,74),2)
        # Pale panelled canopy and the dark recessed rectangle are distinct in
        # the southern roof image. Panel size and courtyard depth are estimates.
        canopy=Polygon([(1527.6,-1370.8),(1544.7,-1371.1),
                        (1545.4,-1358.0),(1528.2,-1357.5)])
        m.walls(canopy,deck,deck+.28,(163,163,150),(196,196,177),False,1)
        if detail:
            for x in np.arange(1529.7,1544.7,2):
                m.lid(canopy.intersection(box(x,-1380,x+.09,-1350)),deck+.30,(144,147,136))
            for z in np.arange(-1369.4,-1358,2):
                m.lid(canopy.intersection(box(1520,z,1555,z+.09)),deck+.30,(144,147,136))
        for x,z,rx,rz in [(1534,-1413.4,3.3,1.25),(1540,-1413.9,2.1,1.30),
                          (1533.6,-1406.8,3.55,1.56),(1539.1,-1408.2,2.2,1.50),
                          (1536.3,-1400.5,4.9,1.38),(1537,-1393.9,4.6,1.2),
                          (1536.6,-1387.3,5.2,1.85)]:
            rim=Polygon([(x-rx,z-.65*rz),(x+.72*rx,z-rz),(x+rx,z+.52*rz),
                         (x+.35*rx,z+rz),(x-.9*rx,z+.86*rz)])
            m.walls(rim,deck,deck+1.35,(171,170,159),(130,151,153),False,1)
            for a,b in zip(rim.exterior.coords,list(rim.exterior.coords)[1:]):
                m.tri((a[0],deck+1.35,a[1]),(b[0],deck+1.35,b[1]),(x,height,z),(187,196,192),12)
        return m
    if name=='二校门':m.gate(g,height,detail);return m
    if name=='大礼堂':
        x,z=g.centroid.x,g.centroid.y-2
        front=box(g.bounds[0]-1,g.bounds[3]-6.8,g.bounds[2]+1,g.bounds[3]+1)
        hall=g.difference(front)
        m.walls(hall,0,13.2,BRICK,STONE,detail,2)
        porch=g.intersection(front);m.walls(porch,10.3,12.2,STONE,STONE,False,1)
        w,n,e,s=porch.bounds
        # Align the pediment and the four columns with the mapped southern edge.
        ring=list(porch.exterior.coords)
        a,b=max(zip(ring,ring[1:]),key=lambda edge:(edge[0][1]+edge[1][1])/2)
        left,right=sorted([np.array(a),np.array(b)],key=lambda pt:pt[0])
        centre=(left+right)/2;axis=right-left;axis=axis/np.linalg.norm(axis)
        north=np.array([axis[1],-axis[0]])
        def pt(xz,y):return (xz[0],y,xz[1])
        for t_col in np.linspace(.065,.935,4):
            xx,zz=left+(right-left)*t_col+north*.85
            m.column(xx,zz,.72,0,.48,STONE);m.column(xx,zz,.56,.48,9.85,STONE)
            m.column(xx,zz,.72,9.85,10.4,STONE)
        for d in [0,5.8]:
            m.tri(pt(left+d*north,12.2),pt(right+d*north,12.2),pt(centre+d*north,15.35),STONE)
        for edge in [left,right]:
            m.quad(pt(edge,12.2),pt(centre,15.35),pt(centre+5.8*north,15.35),pt(edge+5.8*north,12.2),roof,4)
        m.walls(Point(x,z).buffer(10.15,quad_segs=2),12.6,height-9.15,BRICK,(159,154,137),detail,1)
        m.dome(x,z,9.15,height-9.15,9.15);return m
    if name=='李兆基科技大楼':
        # The architect locates the ten-storey wing on the south side of the court.
        m.walls(g,0,27.8,STONE,roof,detail,6)
        w,n,e,s=g.bounds
        south=g.intersection(Polygon([(w-1,-378.5),(e+1,-383.7),(e+1,s+1),(w-1,s+1)]))
        m.walls(south,27.8,height,STONE,roof,detail,4)
        return m
    if name=='人文社科图书馆（凯风楼）':
        # Rounded stone drum on a recessed glazed ground floor (refs/facades/Library_for_social_science_
        # in_Tsinghua_University_2.jpg): three rows of tall deep-set windows between stone piers. The
        # piers and floor bands stand 0.5 m proud of the glazing plane so the far wall stays a subset of
        # the near mesh. Module 2.4 m, window 1.1 × 3.0 m, storey 4.5 m, ground storey 4.6 m: estimates.
        stone=(182,170,152);dark=(48,58,62);lobby=4.6;storey=(height-lobby)/3
        m.walls(g,0,height,stone,roof,False,1)
        if not detail:return m
        for poly in family(g,'Polygon'):
            poly=orient(poly,sign=1)
            for ring in [poly.exterior,*poly.interiors]:
                for a,b in zip(ring.coords,list(ring.coords)[1:]):
                    dx,dz=b[0]-a[0],b[1]-a[1];length=math.hypot(dx,dz)
                    if length<1:continue
                    nx,nz=dz/length,-dx/length
                    def pt(u,y,off=0):return (a[0]+dx*u/length+off*nx,y,a[1]+dz*u/length+off*nz)
                    def face(l,r,lo,hi,off,col,slot=2):m.quad(pt(l,lo,off),pt(r,lo,off),pt(r,hi,off),pt(l,hi,off),col,slot)
                    def jamb(u,lo,hi,col):m.quad(pt(u,lo,.02),pt(u,lo,.5),pt(u,hi,.5),pt(u,hi,.02),col,2)
                    def ledge(l,r,y,col):m.quad(pt(l,y,.02),pt(r,y,.02),pt(r,y,.5),pt(l,y,.5),col,2)
                    face(.1,length-.1,.1,lobby-.3,.03,dark,12)
                    for u in np.arange(2.4,length-1,4.8):
                        x,_,z=pt(u,0,.2);m.column(x,z,.28,0,lobby,(96,96,94),8)
                    # Upper body: proud piers and spandrels frame the glazing left at the wall plane.
                    face(0,length,lobby-.3,lobby+.6,.5,stone);ledge(0,length,lobby-.3,(150,140,124));ledge(0,length,lobby+.6,stone)
                    n=max(1,round(length/2.4));bw=length/n
                    for f in range(3):
                        y0=lobby+f*storey+.6;y1=y0+min(3.0,storey-1.5);top=lobby+(f+1)*storey+.6
                        if top>height-.2:top=height
                        face(0,length,y1,top,.5,stone);ledge(0,length,y1,(150,140,124))
                        if top<height:ledge(0,length,top,stone)
                        for j in range(n):
                            l=j*bw;r=l+bw-1.1
                            face(l,r,y0,y1,.5,stone);jamb(l,y0,y1,(150,140,124));jamb(r,y0,y1,(166,154,138))
                            face(r,l+bw,y0,y1,.02,GLASS,12)
        return m
    if t.get('building')=='bungalow' and t.get('modelId') not in COTTAGES:
        m.walls(g,0,min(height,3.35),(188,180,162),roof,detail,1)
        if height>3.35:m.pitched(g,3.35,height,roof)
        return m
    if t.get('building')=='roof':
        m.walls(g,height-.3,height,STONE,roof,False,1)
        for poly in family(g,'Polygon'):
            for x,z in list(poly.exterior.coords)[:-1]:m.column(x,z,.22,0,height-.3,STONE)
        return m
    if name=='中央主楼':
        w,n,e,s=g.bounds
        front=g.intersection(box(w,n+(s-n)*.57,e,s))
        m.walls(g,0,17,STONE,roof,detail,4)
        m.walls(front,17,30,STONE,roof,detail,4)
        centre=front.intersection(box(w+.26*(e-w),n,e-.25*(e-w),s-3))
        m.walls(centre,30,45.02,STONE,roof,detail,4)
        upper=centre.buffer(-3,join_style='mitre')
        m.walls(upper,45.02,52.4,STONE,roof,detail,2)
        m.walls(upper.buffer(-3.3,join_style='mitre'),52.4,height,STONE,roof,False,1);return m
    if name=='苏世民书院':
        # Roof colour breaks on the aerial image locate the two low entrance wings to the east.
        w,n,e,s=g.bounds
        low=g.intersection(box(w+.74*(e-w),n-1,e+1,s+1))
        for shape,eave,ridge,floors in [(g.difference(low),18.4,height,5),(low,12,15,3)]:
            m.walls(shape,0,eave,(179,173,160),roof,detail,floors)
            m.pitched(shape,eave,ridge,roof)
        return m
    if t.get('modelId')=='relation/20779764':
        w,n,e,s=g.bounds
        m.walls(g,0,17.7,BRICK,roof,detail,4)
        upper=g.buffer(-6,join_style='mitre')
        if not upper.is_empty:
            m.walls(upper,17.7,height-1.2,BRICK,roof,detail,1)
            m.pitched(upper,height-1.2,height,roof)
        return m
    if t.get('modelId')=='way/852646108':
        m.walls(g,0,height-2,BRICK,roof,detail,5)
        m.pitched(g,height-2,height,roof)
        return m
    if name=='综合体育馆':
        # Oriented footprint axes; the two parallel concrete arches run east-west.
        corners=np.array(g.minimum_rotated_rectangle.exterior.coords[:4])
        sides=np.roll(corners,-1,axis=0)-corners
        u=sides[np.argmax(abs(sides[:,0]))];u=u/np.linalg.norm(u)
        v=np.array([-u[1],u[0]]);centre=corners.mean(axis=0)
        def point(x,z,y):
            q=centre+u*x+v*z
            return (q[0],y,q[1])
        m.walls(g,0,6.5,(188,186,174),roof,detail,1)
        circle=Point(0,0).buffer(1,quad_segs=24)
        oval=affinity.affine_transform(circle,[u[0]*45,v[0]*38,u[1]*45,v[1]*38,*centre])
        m.walls(oval,6.5,15,STONE,roof,detail,2)
        # Shallow curved metal roof below the exposed twin arch crowns.
        for j in range(12):
            for k in range(64):
                def canopy(j,k):
                    r=j/12;a=k*math.tau/64
                    return point(45*r*math.cos(a),38*r*math.sin(a),15+7*(1-r*r))
                m.quad(canopy(j,k),canopy(j+1,k),canopy(j+1,k+1),canopy(j,k+1),roof,7)
        halfspan=54
        radius=(halfspan**2+height**2)/(2*height)
        for z in [-9,9]:
            for j in range(48):
                def section(j):
                    x=halfspan*(2*j/48-1)
                    top=height-radius+math.sqrt(radius**2-x**2)
                    bottom=max(0,top-(1.8+2.7*(x/halfspan)**2))
                    return [point(x,z+dz,y) for dz,y in [(-.6,top),(.6,top),(.6,bottom),(-.6,bottom)]]
                a,b=section(j),section(j+1)
                for k in range(4):m.quad(a[k],b[k],b[(k+1)%4],a[(k+1)%4],STONE)
        return m
    if name=='新清华学堂':
        w,n,e,s=g.bounds
        m.walls(g,0,23.6,STONE,roof,detail,4)
        stage=g.intersection(box(w+(e-w)*.64,n+(s-n)*.29,w+(e-w)*.89,n+(s-n)*.72))
        m.walls(stage,23.6,height,(176,167,150),roof,detail,1);return m
    if name in ('陈明游泳馆','北体育馆','气膜体育馆'):
        w,n,e,s=g.bounds;middle=(w+e)/2
        low=height*(.60 if name in ('气膜体育馆','综合体育馆') else .69)
        m.walls(g,0,low,(189,185,171),roof,detail,2)
        def vault(x0,z0,x1,z1,peak,colour):
            if x1<=x0 or z1<=z0:return
            strips=24
            def point(x,f):return (x,low+(peak-low)*math.sin(math.pi*f)**.8,z0+f*(z1-z0))
            for i in range(strips):
                a=i/strips;b=(i+1)/strips
                m.quad(point(x0,a),point(x1,a),point(x1,b),point(x0,b),colour,7)
                for x in (x0,x1):m.quad((x,low,z0+a*(z1-z0)),point(x,a),point(x,b),(x,low,z0+b*(z1-z0)),STONE)
        if name=='北体育馆':
            vault(w+(e-w)*.38,n+2,e-2,s-(s-n)*.23,height,(189,189,179))
            cx=w+(e-w)*.17
            for f in (.42,.66):m.dome(cx,n+(s-n)*f,min((e-w)*.11,(s-n)*.21),low,height-low,12)
        else:vault(w+1,n+1,e-1,s-(s-n)*(.21 if name=='陈明游泳馆' else .04),height,(191,193,186))
        return m
    if name=='清华大学艺术博物馆' and height>17:
        w,n,e,s=g.bounds;terracotta=(178,128,100)
        lower=g.intersection(box(w+(e-w)*.045,n,e,s-(s-n)*.14))
        m.walls(lower,0,17,terracotta,roof,detail,3)
        m.walls(g,17,height,terracotta,roof,detail,1)
        for x in np.arange(w+3,e-2,6):
            if g.covers(Point(x,s-3)):m.column(x,s-3,.59,0,17,terracotta)
        return m
    if name=='清华学堂':
        # The mapped U-shaped building has two storeys. Pair the inner and outer
        # eaves across each wing to carry a continuous ridge around both bends.
        eave=height*.67;wall=(128,126,122);tile=(158,96,75)
        m.walls(g,0,eave,wall,tile,detail,2)
        if g.geom_type=='Polygon' and len(g.exterior.coords)==13:
            pts=np.array(g.exterior.coords[:-1])
            pts=np.roll(pts,-int(np.argmin(pts[:,0])),axis=0)
            if np.linalg.norm(pts[-1]-pts[0])<np.linalg.norm(pts[1]-pts[0]):pts=pts[(-np.arange(12))%12]
            sections=[]
            for i in range(6):
                a,b=pts[(-i)%12],pts[1+i]
                mid=(a+b)/2
                sections.append([(a[0],eave,a[1]),(mid[0],height,mid[1]),(b[0],eave,b[1])])
            for prev,nxt in zip(sections,sections[1:]):
                for k in [0,1]:m.quad(prev[k],nxt[k],nxt[k+1],prev[k+1],tile,4)
            for end in (sections[0],sections[-1]):m.tri(*end,wall)
        else:m.pitched(g,eave,height,tile)
        return m
    pitched=t.get('roof:shape') in ('gabled','hipped','pyramidal') or name in ('工字厅','第二教学楼')
    key,spec=assign(t.get('modelId',''),t,height)
    if t.get('modelId') in COTTAGES and not parts:
        # Walls to the eave, then the hipped roof; ridge at the published peak height.
        wall=(188,180,162) if t.get('building')=='bungalow' else spec['wall'] or (188,180,162)
        spec={**spec,'wall':wall,'eave':None,'balcony':None}
        d=min(hip_depth(orient(p.simplify(.05),sign=1)) for p in family(g,'Polygon'))
        # A wide block (the 4400 m² hall in 胜因院) keeps 55 % of its height as wall: a lower pitch.
        eave=max(2.8,height-COTTAGE_PITCH*d,height*.55)
        storeys=max(1,min(floors,round(eave/3.2)))
        m.walls(g,0,eave,wall,roof,detail,storeys,spec=spec,street=t.get('_street'))
        m.hipped(g,eave,height,roof,wall)
        return m
    wall=BRICK if name=='第二教学楼' or t.get('building:colour')=='red' else (spec['wall'] or (188,180,162))
    spec['wall']=wall
    street=t.get('_street')
    base_shape=g
    if parts:
        from shapely import union_all
        base_shape=g.difference(union_all([p for p,h,low in parts if low==0]))
        for p,h,low in parts:m.walls(p,low,h,wall,roof,detail,max(1,round((h-low)/3.4)),spec=spec,street=street)
    eave=height-min(3.5,height*.25) if pitched else height
    if pitched:spec={**spec,'eave':None}
    m.walls(base_shape,0,eave,wall,roof,detail,floors,spec=spec,street=street)
    if pitched:m.pitched(base_shape,eave,height,roof)
    return m
