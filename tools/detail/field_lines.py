"""Sports markings fitted to mapped court envelopes and the registered field imagery."""
import numpy as np
from shapely.geometry import LineString
from bake import local

# Number of playing areas in each mapped enclosure, counted in the reference image.
# Each entry gives the subdivisions along the long and short axes, and the direction of play.
SITES={
 'way/226702532':('football',2,1,False), 'way/880624093':('football',3,1,False),
 'way/1101754966':('football',1,1,True),'way/1498960708':('football',1,1,True),
 'way/226702940':('tennis',5,1,False),'way/369334188':('tennis',2,1,True),
 'way/880624092':('tennis',3,1,False),'way/880624094':('basketball',8,1,False),
 'way/226703020':('basketball',4,1,False),'way/1348018206':('basketball',1,1,True),
 'way/531129100':('volleyball',2,2,True)}
def fields(features):
    paths=[];goals=[];courts=[]
    def add(points,width=.13):
        paths.append([width,np.asarray(points).round(2).tolist()])
    for f in features:
        name=f['id'];p=f['properties']
        if p['kind']!='sport':continue
        g=local(f)
        if p.get('sport')=='running' and g.geom_type=='Polygon' and g.interiors:
            from shapely.geometry import Polygon
            inside=Polygon(g.interiors[0])
            for offset in np.arange(.16,12,1.22):
                ring=inside.buffer(offset).exterior
                cut=ring.intersection(g.buffer(-.05))
                if cut.length<ring.length*.8:break
                for seg in getattr(cut,'geoms',[cut]):
                    if seg.geom_type=='LineString':add(seg.coords,.09)
            continue
        if name not in SITES:continue
        kind,along,across,longplay=SITES[name]
        box=np.asarray(g.minimum_rotated_rectangle.exterior.coords[:-1])
        if np.linalg.norm(box[1]-box[0])<np.linalg.norm(box[3]-box[0]):box=np.roll(box,1,axis=0)
        a,b=box[1]-box[0],box[3]-box[0]
        for i in range(along):
            for j in range(across):
                ctr=box[0]+(i+.5)*a/along+(j+.5)*b/across
                u,v=(a/along,b/across) if longplay else (b/across,a/along)
                length,width=np.linalg.norm(u),np.linalg.norm(v);u=u/length;v=v/width
                if kind=='football':
                    L=min(105,length-3.8);W=min(68,width-3.6)
                elif kind=='tennis':L=min(23.77,length-1);W=min(10.97,width-1)
                elif kind=='basketball':L=min(28,length-1);W=min(15,width-1)
                else:L=min(18,length-1);W=min(9,width-1)
                def pt(x,z):return ctr+u*x+v*z
                def line(*pts):add([pt(x,z) for x,z in pts],.14 if kind=='football' else .09)
                def rect(l,r,t,b):line((l,t),(r,t),(r,b),(l,b),(l,t))
                def arc(x,z,r,a=0,b=360):
                    theta=np.radians(np.linspace(a,b,max(9,int(abs(b-a)/7)+1)))
                    add([pt(x+r*np.cos(t),z+r*np.sin(t)) for t in theta])
                l=L/2;w=W/2;rect(-l,l,-w,w);line((0,-w),(0,w))
                courts.append([name,kind,[pt(x,z).round(2).tolist() for x,z in [(-l,-w),(l,-w),(l,w),(-l,w)]]])
                if kind=='football':
                    radius=min(9.15,w*.29);arc(0,0,radius)
                    for sign in [-1,1]:
                        depth=min(16.5,L*.155);area=min(20.16,w*.67);goal=min(3.66,w*.19)
                        for d,vw in [(depth,area),(depth/3,goal+depth/3)]:
                            line((sign*l,-vw),(sign*(l-d),-vw),(sign*(l-d),vw),(sign*l,vw))
                        goals.append([pt(sign*l,-goal).round(2).tolist(),pt(sign*l,goal).round(2).tolist(),(-u*sign).round(4).tolist(),min(2.44,goal*.8)])
                elif kind=='tennis':
                    for sign in [-1,1]:
                        line((-l,sign*w*.75),(l,sign*w*.75))
                        line((sign*l*.54,-w*.75),(sign*l*.54,w*.75))
                    line((-l*.54,0),(l*.54,0))
                elif kind=='basketball':
                    arc(0,0,1.8)
                    for sign in [-1,1]:
                        line((sign*l,-2.45),(sign*(l-5.8),-2.45),(sign*(l-5.8),2.45),(sign*l,2.45))
                        arc(sign*(l-5.8),0,1.8)
                        arc(sign*(l-1.57),0,min(6.75,w-.35),90 if sign>0 else -90,270 if sign>0 else 90)
                else:
                    for sign in [-1,1]:line((sign*3,-w),(sign*3,w))
    return paths,goals,courts
