"""New Engineering Building: OSM ring, imagery-aligned roof wings and courtyard."""
import math
import numpy as np
from shapely.geometry import Polygon, box
from shapely.geometry.polygon import orient
from shapely import constrained_delaunay_triangles
from props import Form

def engineering_mesh(footprint,dest):
    a=np.asarray(footprint.exterior.coords)
    u=a[1]-a[0];u=u/np.linalg.norm(u);v=np.array([-u[1],u[0]])
    origin=np.array([506.,-187.])
    def uv(ring):return (np.asarray(ring.coords)-origin)@np.array([u,v]).T
    g=orient(Polygon(uv(footprint.exterior),[uv(r) for r in footprint.interiors]),sign=1)
    form=Form()
    steel=[67,73,74];glass=[77,107,119];stone=[134,134,128];brick=[126,123,116]
    def deck(poly,h,color,mat):
        for face in constrained_delaunay_triangles(poly).geoms:
            form.tri(*[(x,h,z) for x,z in list(face.exterior.coords)[:3]],color,mat)
    # Northern and western wings frame the low central court. Shared edges get
    # only the exposed height difference, so the terrace steps remain open.
    strips=[(box(-10,-10,38,100),23),(box(38,-10,160,28),22.6),
            (box(139,28,160,100),21.8),(box(38,28,139,100),18.5)]
    pieces=[]
    for clip,h in strips:
        for part in getattr(g.intersection(clip),'geoms',[g.intersection(clip)]):
            if part.geom_type=='Polygon' and part.area>1:pieces.append((orient(part,1),h))
    for part,h in pieces:
        deck(part,h,[161,159,145],207)
        for ring in [part.exterior,*part.interiors]:
            for a,b in zip(ring.coords,list(ring.coords)[1:]):
                dx,dz=b[0]-a[0],b[1]-a[1];length=math.hypot(dx,dz)
                if length<.15:continue
                nx,nz=dz/length,-dx/length
                def point(t,y,d=0):return a[0]+dx*t/length+d*nx,y,a[1]+dz*t/length+d*nz
                def panel(t0,t1,y0,y1,d,color,mat):
                    if t1-t0>.015 and y1-y0>.015:
                        form.quad(point(t0,y0,d),point(t1,y0,d),point(t1,y1,d),point(t0,y1,d),color,mat)
                from shapely.geometry import Point
                probe=Point(a[0]+dx*.5+.2*nx,a[1]+dz*.5+.2*nz)
                neighbor=next((y for other,y in pieces if other is not part and other.covers(probe)),None)
                if neighbor is not None:
                    panel(0,length,neighbor,h+.4,0,stone,214);continue
                mid=point(length/2,0);court=32<mid[0]<144 and 22<mid[2]<78
                n=max(1,round(length/(4.3 if court else 3.85)));bay=length/n;floors=4 if h<20 else 5
                entry=dz<0 and nx<-.8 and length>30
                curtain=length>34 and (court and abs(nz)>.7 or (nz>.7 and not court))
                for j in range(floors):
                    low=j*h/floors;top=(j+1)*h/floors
                    sill=low+(.12 if curtain or (court and j==0) else 1.0)
                    head=top-(.30 if curtain else .54)
                    panel(0,length,low,sill,.02,brick,200)
                    panel(0,length,head,top,.04,brick,200)
                    for k in range(n):
                        l,r=k*bay,(k+1)*bay
                        opaque=entry and k>=n*.68 and k<n*.86
                        if opaque:panel(l,r,low,top,.08,brick,200);continue
                        glazed=curtain and (n*.32<k<n*.70 if court else n*.23<k<n*.76)
                        side=.16 if glazed else bay*.235
                        panel(l,l+side,sill,head,.04,brick,200)
                        panel(r-side,r,sill,head,.04,brick,200)
                        L,R=l+side,r-side
                        # Return faces connect the brick reveal to recessed glazing.
                        for t in [L,R]:
                            form.quad(point(t,sill,.04),point(t,head,.04),point(t,head,-.32),point(t,sill,-.32),[100,101,96],214)
                        form.quad(point(L,sill,.04),point(R,sill,.04),point(R,sill,-.32),point(L,sill,-.32),stone,213)
                        tone=(((k*7+j*3)%9)-4)*2
                        panel(L,R,sill,head,-.31,[glass[0]+tone,glass[1]+tone,glass[2]+tone],212)
                        for t in [L,(L+R)/2,R-.11]:
                            panel(t,t+.11,sill,head,-.19,steel,215)
                        panel(L,R,head-.65,head-.54,-.18,steel,215)
                        if curtain:panel(l,r,low,low+.14,.13,steel,215)
                panel(0,length,h,h+.44,.08,[148,149,142],213)
    # The overhead strip and long banks of rooftop plant are visible in the imagery.
    form.box(82,10.8,27,12.3,.65,46,stone,213)
    for x in [82,94.1]:
        form.box(x,11.45,27,.16,1.1,46,steel,215)
        form.box(x,12.53,27,.20,.12,46,steel,215)
    form.box(82,12.66,27,12.3,.26,46,[151,154,149],207)
    for x,z,h,count in [(44,12,22.6,8),(56,77.4,18.5,13),(5,10,23,3)]:
        for j in range(count):
            k=x+4.8*j
            form.box(k,h,z,3.1,1.3,2.35,[157,157,149],213)
            for gap in range(3):form.box(k+.27+.89*gap,h+1.3,z+.32,.64,.11,1.65,steel,215)
    for x,z,w,d,h in [(3,73,26,6,23),(40,19,29,4,22.6),(142,32,4,13,21.8)]:
        form.box(x,h,z,w,.65,d,[99,113,115],212)
        for j in range(1,max(2,round(w/2.3))):form.box(x+j*2.3,h+.65,z,.12,.10,d,steel,215)
    court=Polygon(g.interiors[0])
    deck(court,-2.4,[151,150,143],203)
    for x,z,w,d in [(49,43,17,5),(102,54,23,6),(66,62,11,3)]:
        form.box(x,-2.35,z,w,.48,d,[126,131,118],211)
        form.box(x+.35,-1.87,z+.35,w-.7,.13,d-.7,[91,112,65],210)
    for j in range(14):
        form.box(115,-2.45,63+j*.59,12,.17*(j+1),.59,[170,169,159],202)
    # The street-facing brick bay carries a vertical white inscription.
    from PIL import Image, ImageDraw, ImageFont
    from pathlib import Path
    fontpath=next(p for p in [Path('/usr/share/fonts/noto-cjk/NotoSansCJK-Medium.ttc'),Path('/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc')] if p.exists())
    font=ImageFont.truetype(str(fontpath),27)
    for j,char in enumerate('新奥工学大楼'):
        ink=Image.new('L',(30,30));ImageDraw.Draw(ink).text((15,15),char,font=font,fill=255,anchor='mm')
        for py,px in zip(*np.where(np.asarray(ink)>100)):
            form.box(-.14,18.8-j*1.22-py*.04,18.1+px*.04,.14,.045,.045,[221,216,200],213)
    # Young deciduous trees in the sunken beds; spacing and crown spread are fitted.
    for n,(x,z) in enumerate([(53,45),(61,45),(109,57),(119,57)]):
        form.box(x,-1.8,z,.24,3.3,.24,[104,93,74],210)
        for j in range(6):
            theta=j*math.tau/6+n
            for i in range(5):
                reach=.24*i
                form.box(x+reach*math.cos(theta),.30+i*.30,z+reach*math.sin(theta),.17,.48,.18,[101,91,73],210)
            form.ellipsoid(x+math.cos(theta),2.9+.25*math.sin(theta),z+math.sin(theta),.73,1.05,.68,[103,121,77],__import__('random').Random(n*17+j))
    # Move back to the original GIS axes before baking or indexing the building.
    arr=np.asarray(form.v)
    world=arr[:,:,[0,2]]@np.array([u,v])+origin
    arr[:,:,0]=world[:,:,0];arr[:,:,2]=world[:,:,1];form.v=arr
    form.file(dest)
