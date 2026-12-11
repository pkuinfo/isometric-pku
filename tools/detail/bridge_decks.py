"""Bake bridge decks shared by the 3D and fixed-angle maps, in campus metres."""
import gzip
import numpy as np
from bridge_layout import ROOT, APPROACHES, ISLAND, FOOT, height_field, read
from bake import write_json

PACK=np.dtype([('xyz','<f4',(3,3)),('rgb','u1',3),('pixelOnly','u1')])
STONE=(176,169,151)
ASPHALT=(119,122,118)
SIDE=(133,132,119)


def ribbons(points,width,foot,edges=True,ground=None):
    pts=np.asarray(points)
    direction=np.diff(pts[:,[0,2]],axis=0)
    normal=direction[:,::-1]*[-1,1]
    normal/=np.maximum(np.linalg.norm(normal,axis=1,keepdims=True),1e-8)
    axis=np.r_[normal[:1],normal[:-1]+normal[1:],normal[-1:]]
    axis/=np.maximum(np.linalg.norm(axis,axis=1,keepdims=True),1e-8)
    # Use matching vertices at bends. Limit the miter for tight switchbacks.
    axis/=np.maximum(.5,np.sum(axis*np.r_[normal,normal[-1:]],axis=1,keepdims=True))
    off=np.zeros_like(pts);off[:,[0,2]]=axis*(width/2)
    left,right=pts-off,pts+off
    def strip(a,b,col):
        for i in range(1,len(a)):
            yield ([a[i-1],a[i],b[i]],col)
            yield ([a[i-1],b[i],b[i-1]],col)
    yield from strip(left,right,STONE if foot else ASPHALT)
    if ground:
        for border in (left,right):
            toe=border.copy()
            toe[:,1]=[ground((x,z)) for x,_,z in border]
            yield from strip(toe,border,(147,143,123))
    if edges:
        for border in (left,right):
            yield from strip(border+[0,-.22,0],border+[0,.35 if foot else .24,0],SIDE)


def at_grade(rows):
    """Road and cycle bridges over another carriageway (中关村大街 over 北四环 at 四通桥): the 3D map
    draws them at grade with the city's streets (tools/detail/city_streets.py, same rule), not as a
    short deck humping 5 m over 37 m."""
    return {r['id'] for r in rows if r['owner']=='deck' and r['crossedRoads'] and r['type'] not in ('footway','steps','path','pedestrian')}


def build():
    rows=read('data/bridge-crossings.json')
    # Ways a footbridge structure owns (its stairs and other sides, tools/detail/footbridges.py):
    # the 3D map draws them as flights and decks there; their flat ribbons stay in the pixel map.
    owned=set(read('art/3d/footbridges.json').get('owned',[]))|at_grade(rows)
    custom=read('art/3d/surfaces.json')['bridges']
    h=height_field('art/3d')
    mbase=read('art/3d/geography.json')['offsets']['heritage/lake-flat-bridge']
    tops={}
    for b in custom:
        if b['part']=='span':
            top=max(h(p) for p in b['points'])+5.15
            for p in b['points']:tops[tuple(p)]=top
    xyz=[];rgb=[];pixel=[]
    for row in rows:
        start=len(rgb)
        pieces=[]
        if row['owner']=='deck':
            pieces.append((row['deck'],row['width'],row['type'] in FOOT,True))
        elif row['id']==ISLAND:
            for i,path in enumerate(APPROACHES):
                y=[h(path[0])+.045,mbase+.29] if i==0 else [mbase+.9775,(mbase+.9775+h(path[-1]))/2,h(path[-1])+.045]
                ramp=[]
                for k,(a,b) in enumerate(zip(np.array(path),np.array(path)[1:])):
                    steps=int(np.ceil(np.linalg.norm(b-a)/.4))
                    for t in np.linspace(0,1,steps+1)[0 if k==0 else 1:]:
                        x,z=a+(b-a)*t
                        rise=max(h((x,z))+.045,y[k]*(1-t)+y[k+1]*t)
                        ramp.append([x,rise,z])
                pieces.append((ramp,2.75,True,False))
        elif row['owner']=='overpass':
            for b in custom:
                if b['id']!=row['id']:continue
                line=np.array(b['points']);ds=np.r_[0,np.cumsum(np.linalg.norm(np.diff(line,axis=0),axis=1))]
                top=tops.get(tuple(line[0]),h(line[0])+5.15)
                y=top+ds/ds[-1]*(h(line[-1])+.10-top) if b['part']=='stairs' else np.full_like(ds,top)
                pieces.append((np.column_stack([line[:,0],y,line[:,1]]),b['width'],True,True))
        for points,width,foot,edges in pieces:
            for face,col in ribbons(points,width,foot,edges,h if not edges else None):
                xyz.append(face);rgb.append(col);pixel.append(row['owner']=='overpass' or row['id'] in owned)
        row['faces']=[start,len(rgb)-start]
    result=np.zeros(len(rgb),PACK)
    result['xyz']=xyz;result['rgb']=rgb;result['pixelOnly']=pixel
    (ROOT/'art/3d/bridge-decks.bin.gz').write_bytes(gzip.compress(result.tobytes(),mtime=0))
    write_json(ROOT/'data/bridge-crossings.json',rows)
    return result


if __name__=='__main__':build()
