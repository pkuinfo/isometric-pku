"""Derive per-building façade parameters for the shader-drawn windows and entrances.

Reads each near-view voxel model, measures where its glazing rows and columns sit,
combines that with map data (storeys, building type, colour) and a small table of
researched buildings, and writes data/facades.json for both campuses.

    python tools/detail/facades.py            # both campuses
    python tools/detail/facades.py --folder art/tsinghua

Everything not listed in RESEARCHED is a heuristic fit and is flagged src:"model"
(grid measured from the voxel model) or src:"estimate" (type-based module).
"""
import argparse,gzip,json,math,re
from pathlib import Path
import numpy as np
from shapely.geometry import LineString,MultiLineString,Polygon,Point,shape
from shapely.ops import unary_union
from shapely import affinity

ROOT=Path(__file__).resolve().parents[2]
DX,DZ=85403.82,111034.48            # metres per degree at 116.304°E / 39.992°N (geography.py)
REC=np.dtype([('xyz','<i2',(3,3)),('paint','u1',4)])
GLASS={12,13}                        # material swatches that carry glazing in every model source

# Window styles understood by src/orbit/orbit-facades.js (keep the numbering in sync).
STYLE={'none':0,'yanyuan-grey':1,'red-brick':2,'soviet':3,'tile':4,'curtain':5,'dorm-red':6,'concrete':7}

# Researched buildings: storeys, module (bay, window width, window height, sill), style and
# finishes come from photographs and published data (see docs in the commit message and
# SOURCES.md). Values are metres. 'ground' is the taller ground storey where one exists.
RESEARCHED={
  # 北京大学 — 1990s red-brick dormitories south-east of the campus (45甲/46/47楼): six storeys,
  # paired aluminium windows per room with white-painted concrete surrounds and sills.
  'way/272303337':dict(storeys=6,module=(3.3,1.5,1.5,.95),style='dorm-red',wall=(174,106,70),frame=(236,232,224)),
  'way/986745069':dict(storeys=6,module=(3.3,1.5,1.5,.95),style='dorm-red',wall=(174,106,70),frame=(236,232,224)),
  'way/986745070':dict(storeys=6,module=(3.3,1.5,1.5,.95),style='dorm-red',wall=(174,106,70),frame=(236,232,224)),
  # 1950s 南门宿舍群 (28–35楼, 中苏结合): grey brick, red paired casements with transom 1.2 × 1.6 m at
  # 3.3 m centres, small tiled entrance canopy over a red double door (refs/pku-dorm/south_dorm_entrance.jpg).
  **{k:dict(module=(3.3,1.2,1.6,.9),style='yanyuan-grey',wall=(141,131,125),frame=(165,42,30)) for k in
     ('way/240825539','way/240825540','way/240825541','way/240825542','way/240825544','way/240825545','way/240825546')},
  # 畅春园 51–56号楼 (2000s): pale beige tile, 3.0 m storeys, narrow paired windows.
  **{k:dict(module=(3.2,1.4,1.5,.9),style='tile',wall=(222,214,196),frame=(90,92,96)) for k in
     ('way/637244943','way/849765896','way/849765897','way/849765898','way/849765900','way/849765901')},
  # 第二教学楼 李兆基楼: grey brick with white concrete window surrounds under a painted-eave tiled
  # roof, tall storeys, colonnaded entrance porch with balustrade (refs/pku-teaching/jiaoxue2.jpg).
  'way/240825557':dict(storeys=4,module=(3.6,2.0,2.3,.8),style='yanyuan-grey',wall=(152,152,146),frame=(232,230,224)),
  # 理科教学楼 黄廷方楼 (2006): grey stone cladding, continuous window bands, 5 storeys.
  'way/444991872':dict(storeys=5,module=(4.2,3.2,2.1,.9),style='curtain',wall=(150,154,152),frame=(60,66,72)),
  # 第三教学楼 刘卿楼: 6 floors, warm grey-beige panels, 2-light windows 1.4 × 1.7 m at 3.3 m,
  # white slab canopy on two round pillars (refs/thu-modern/PKU_3jiao_liuqinglou.jpg).
  'way/240825556':dict(storeys=6,module=(3.3,1.4,1.7,.9),style='tile',wall=(205,197,182),frame=(74,76,80)),
  # 第一教学楼 (1950s 民族形式 group): grey brick, red paired 3-light casements, 1 m stone plinth.
  'way/226702307':dict(storeys=4,module=(3.4,1.2,1.7,.9),style='yanyuan-grey',wall=(142,138,132),frame=(165,42,30)),
  # 第四教学楼: grey brick, 4 storeys.
  'way/240825555':dict(storeys=4,module=(3.6,2.0,2.0,.9),style='yanyuan-grey',wall=(168,163,152),frame=(128,66,48)),
  # 清华大学 — 紫荆学生公寓 (2002): 3.2 m storeys, 4.2 m room bays; white render with grey storey
  # bands over two terracotta-tiled lower floors; wide 3-light windows (≈2.0 × 1.7 m, estimated from
  # the courtyard photo) in dark grey aluminium frames (refs/thu-modern/zijing_court.jpg, 清华新闻).
  **{k:dict(floor=3.2,module=(4.2,2.0,1.7,.8),style='tile',wall=(226,226,222),frame=(78,82,88),base=(184,86,58),baseStoreys=2) for k in
     ('way/79696955','way/79696956','way/79696957','way/79696958','way/79696959','way/79696964','way/79696965',
      'way/79696966','way/79696968','way/79696969','way/79696972','way/79696973','way/79696974','way/79698948',
      'way/79698950','way/79698952','way/79698956','way/79698958','way/79698971','way/79698988','way/84644273')},
  # 第六教学楼 裕元楼 (2003): dull red-brown terracotta panel cladding (refs/thu-modern/6jiao.jpg),
  # long horizontal glazing and louvres in grey frames.
  **{k:dict(floor=4.2,module=(4.5,3.2,2.0,.9),style='red-brick',wall=(162,80,62),frame=(120,122,124)) for k in
     ('way/79701106','way/79701107','way/83690464')},
  # 清华三教 (1950s): cream-grey render, white-framed 1.4 × 1.8 m windows at 3.3 m centres.
  **{k:dict(module=(3.3,1.4,1.8,.9),style='soviet',wall=(188,178,166),frame=(236,232,220)) for k in
     ('way/79701097','way/79701125')},
}

def xz(lon,lat):return ((lon-116.304)*DX,(39.992-lat)*DZ)

def to_local(geom):return affinity.affine_transform(shape(geom),[DX,0,0,-DZ,-116.304*DX,39.992*DZ])

def load_map(folder):
    path=ROOT/('data/campus.geojson' if folder.name=='3d' else 'art/tsinghua/campus.geojson')
    features=json.loads(path.read_bytes())['features']
    foot={};roads=[]
    for f in features:
        p=f.get('properties') or {}
        if p.get('building') and f['geometry']['type'] in ('Polygon','MultiPolygon'):
            foot[f['id']]=(to_local(f['geometry']),p)
        elif p.get('highway') and f['geometry']['type']=='LineString' and p.get('highway') not in ('steps',):
            roads.append(to_local(f['geometry']))
    if folder.name=='3d':
        walk=json.loads((ROOT/'data/walk-network.json').read_bytes())
        nodes=[(n[0],n[1]) for n in walk['nodes']]
        for a,b,*_ in walk['edges']:roads.append(LineString([nodes[a],nodes[b]]))
    return foot,unary_union(roads)

def period(signal,step,lo,hi):
    """Dominant repeat of a 1-D occupancy signal via autocorrelation, in metres."""
    s=signal-signal.mean()
    if len(s)<int(hi/step)*2 or s.std()<1e-6:return None
    ac=np.correlate(s,s,'full')[len(s)-1:];ac/=ac[0]
    a,b=int(lo/step),min(int(hi/step),len(ac)-2)
    if b<=a:return None
    k=a+int(np.argmax(ac[a:b]))
    if ac[k]<.25 or not(ac[k]>=ac[k-1] and ac[k]>=ac[k+1]):return None
    return k*step

def run_extent(mask,step):
    """Average run length and start phase of True runs."""
    edges=np.flatnonzero(np.diff(np.r_[False,mask,False].astype(np.int8)))
    starts,ends=edges[::2],edges[1::2]
    if len(starts)==0:return None,None
    return float(np.median(ends-starts))*step,starts

def analyse(raw,m):
    rec=np.frombuffer(raw[:m['detail']*22],dtype=REC)
    xyz=rec['xyz'].astype('f4')/64+np.array(m['origin'],'f4')
    paint=rec['paint']
    n=np.cross(xyz[:,1]-xyz[:,0],xyz[:,2]-xyz[:,0])
    area=np.linalg.norm(n,axis=1)*.5
    axis=np.argmax(np.abs(n),axis=1)
    wall=axis!=1
    base,top=m['bounds'][1],m['bounds'][4]
    out={'base':round(float(base),2),'top':round(float(top),2)}
    if wall.sum()<24:return out
    glass=wall&np.isin(paint[:,3],list(GLASS))
    plain=wall&~glass
    if plain.sum():
        c=paint[plain,:3].astype(float)
        out['wall']=[int(v) for v in np.median(c,axis=0)]
        out['wallVar']=round(float(c.std(axis=0).mean()),1)
    if glass.sum()>=12:
        c=paint[glass,:3].astype(float);out['glassRGB']=[int(v) for v in np.median(c,axis=0)]
    out['glassShare']=round(float(area[glass].sum()/max(1e-6,area[wall].sum())),3)
    # Row/column fitting only makes sense on voxel surfaces (many small faces); the
    # Tsinghua generated meshes are a few large quads with window panels on top.
    voxel=wall.sum()>=2000 and float(np.median(area[wall]))<.3
    step=.1
    centre=xyz.mean(axis=1)
    y=centre[:,1]
    bins=np.arange(base,top+step,step)
    if voxel and glass.sum()>=40:
        hg,_=np.histogram(y[glass],bins);hw,_=np.histogram(y[wall],bins)
        share=hg/np.maximum(hw,1)
        p=period(share,step,2.5,5.2)
        if p:
            # Sill and head: the window band inside one period, measured on the summed profile.
            k=int(round(p/step));folded=np.zeros(k)
            for i,v in enumerate(share):folded[i%k]+=v
            band=folded>folded.max()*.45
            # rotate so the band is contiguous
            if band[0] and band[-1]:
                shift=int(np.argmin(band));band=np.roll(band,-shift)
            else:shift=0
            idx=np.flatnonzero(band)
            if len(idx):
                sill=((idx[0]+shift)%k)*step;height=len(idx)*step
                out['floor']=round(p,2);out['sill']=round(sill,2);out['winH']=round(min(height,p-.6),2)
        # Column rhythm per wall orientation: x-facing walls run along z and vice versa.
        for ax,key in ((0,'z'),(2,'x')):
            sel=wall&(axis==ax)
            if (sel&glass).sum()<30:continue
            u=centre[:,2 if ax==0 else 0]
            lo,hi=u[sel].min(),u[sel].max()
            ub=np.arange(lo,hi+step,step)
            hg,_=np.histogram(u[sel&glass],ub);hw,_=np.histogram(u[sel],ub)
            share=hg/np.maximum(hw,1)
            q=period(share,step,1.6,7.5)
            if not q:continue
            k=int(round(q/step));folded=np.zeros(k)
            for i,v in enumerate(share):folded[i%k]+=v
            band=folded>folded.max()*.45
            if band[0] and band[-1]:
                shift=int(np.argmin(band));band=np.roll(band,-shift)
            else:shift=0
            idx=np.flatnonzero(band)
            if not len(idx):continue
            width=min(len(idx)*step,q-.5)
            # phase: world coordinate of the first window centre
            start=lo+((idx[0]+shift)%k)*step
            out['module'+key]=[round(q,2),round(width,2),round(start+width/2,3)]
    return out

def classify(ident,name,props,campus,analysis,height):
    """Pick a façade style and default module from type, era hints in the name and colour."""
    name=name or ''
    kind=props.get('building','yes')
    home=kind in ('residential','apartments','dormitory','house') or re.search(r'宿舍|公寓|楼$',name) and re.match(r'^\d+',name)
    red=(props.get('building:colour') or '').lower()
    wall=analysis.get('wall')
    reddish=wall and wall[0]>wall[1]*1.18 and wall[0]>wall[2]*1.3
    if re.search(r'食堂|餐厅',name):style='concrete';module=(4.0,2.6,2.0,1.0)
    elif campus=='thu' and re.search(r'紫荆|公寓',name):style='dorm-red';module=(4.2,2.0,1.5,.9)
    elif campus=='thu' and re.search(r'教学楼|^第.教',name):style='red-brick';module=(4.2,2.8,2.4,.8)
    elif campus=='thu' and reddish:style='red-brick';module=(3.8,2.0,1.9,.9)
    elif campus=='thu' and re.search(r'楼|馆|中心|大厦',name) and height>36:style='curtain';module=(4.2,3.2,2.2,.8)
    elif re.search(r'(^|\D)(2[0-9]|3[0-9]|4[0-8])楼',name) and campus=='pku':
        # Yanyuan dormitories south of 五四路: grey brick (1950s–70s blocks) or red brick (1990s).
        style='dorm-red' if (reddish or 'b66943' in red or red=='red') else 'yanyuan-grey';module=(3.3,1.5,1.5,.9)
    elif re.search(r'畅春|中关新园|燕北|万柳|勺园',name):style='tile';module=(3.3,1.6,1.6,.9)
    elif re.search(r'斋$|故居|院落|燕南园|燕东园',name):style='yanyuan-grey';module=(3.4,1.4,1.7,.9)
    elif reddish:style='red-brick';module=(3.6,1.8,1.8,.9)
    elif re.search(r'大厦|中心|大楼|科技|科研|医院|理科|学院|管理|法学|经济|光华',name) and height>18:style='curtain';module=(4.2,3.0,2.1,.9)
    elif re.search(r'教学楼|^第.教|教$',name):style='yanyuan-grey';module=(3.6,2.1,2.0,.9)
    elif home:style='tile';module=(3.3,1.6,1.5,.9)
    elif height<7:style='yanyuan-grey';module=(3.4,1.4,1.6,.9)
    else:style='soviet';module=(3.6,1.8,1.8,.9)
    return style,module

def entrances(ident,footprint,roads,base):
    """Doors sit on the footprint edges that face a path, centred where a path meets the wall."""
    if footprint is None:return []
    polys=list(getattr(footprint,'geoms',[footprint]))
    poly=max(polys,key=lambda p:p.area)
    ring=list(poly.exterior.coords)
    candidates=[]
    for a,b in zip(ring,ring[1:]):
        length=math.dist(a,b)
        if length<4:continue
        seg=LineString([a,b])
        mid=seg.interpolate(.5,normalized=True)
        # outward normal: polygons are oriented CCW in (east, south) = clockwise on screen, test both
        dx,dz=(b[0]-a[0])/length,(b[1]-a[1])/length
        probe=[(mid.x+dz*1.5,mid.y-dx*1.5),(mid.x-dz*1.5,mid.y+dx*1.5)]
        outward=probe[0] if not poly.contains(Point(*probe[0])) else probe[1]
        nx,nz=outward[0]-mid.x,outward[1]-mid.y
        d=roads.distance(mid) if not roads.is_empty else 99
        # Prefer the point of the edge nearest a path end, else the middle.
        nearest=roads.interpolate(roads.project(mid)) if not roads.is_empty else mid
        t=max(.25,min(.75,seg.project(nearest,normalized=True)))
        door=seg.interpolate(t,normalized=True)
        candidates.append((d-length*.03,length,door,(nx,nz)))
    candidates.sort(key=lambda c:c[0])
    doors=[]
    for score,length,door,(nx,nz) in candidates[:3]:
        if score>28:break
        facing=0 if abs(nx)>abs(nz) and nx>0 else 1 if abs(nx)>abs(nz) else 3 if nz>0 else 4
        if any(abs(d[0]-door.x)+abs(d[1]-door.y)<14 for d in doors):continue
        doors.append([round(door.x,2),round(door.y,2),facing,2.4 if length<30 else 3.6])
        if len(doors)==2:break
    return doors

def landmark_ids():
    """Models rebuilt or clipped by a procedural landmark (src/orbit/landmarks/index.js)."""
    src=(ROOT/'src/orbit/landmarks/index.js').read_text()
    return set(re.findall(r"'((?:way|relation|node)/\d+)'",src))

def build(folder):
    campus='pku' if folder.name=='3d' else 'thu'
    catalog=json.loads((folder/'catalog.json').read_bytes())
    aliases=catalog.get('buildingAliases',{})
    foot,roads=load_map(folder)
    names={}
    if campus=='pku':
        for row in json.loads((ROOT/'data/building-audit.json').read_bytes()):names[row['id']]=row
    else:
        for row in json.loads((folder/'buildings.json').read_bytes()):names[row['id']]=row
    result={};landmarks=landmark_ids()
    for m in catalog['models']:
        ident=m['id']
        if ident in aliases or m.get('parts') or ident in landmarks:continue   # hero landmarks keep their own detail
        info=names.get(ident,{})
        name=info.get('name') or (foot.get(ident,(None,{}))[1].get('name')) or ''
        if re.search(r'西门|塔$|亭|桥|华表|石舫|门$|雕塑|碑',name):continue
        props=foot.get(ident,(None,{}))[1]
        raw=gzip.decompress((folder/'models'/(m['file']+'.bin.gz')).read_bytes())
        a=analyse(raw,m)
        height=a['top']-a['base']
        if height<3.2 or 'wall' not in a:continue
        levels=props.get('building:levels') or info.get('osm_floors') or info.get('levels')
        try:levels=int(float(levels)) if levels else None
        except ValueError:levels=None
        research=RESEARCHED.get(ident,{})
        style,module=classify(ident,name,props,campus,a,height)
        if 'style' in research:style=research['style']
        module=research.get('module',module)
        src='estimate'
        storeys=research.get('storeys') or levels
        floor=research.get('floor')
        if not floor and a.get('floor') and (not storeys or abs(height/a['floor']-storeys)<=1.2):
            floor=a['floor'];src='model'
        parapet=.4 if style in ('curtain','tile','concrete','dorm-red') else .25
        if not floor:
            if not storeys:
                typical=3.0 if style in ('dorm-red','tile') else 3.9 if style in ('curtain','red-brick') else 3.4
                storeys=max(1,round((height-parapet)/typical))
            floor=(height-parapet)/storeys
        if not storeys:storeys=max(1,round((height-parapet)/floor))
        floor=max(2.6,min(5.2,floor))
        if research:src='research'
        bay,winW,winH,sill=module
        if src=='model':
            if a.get('winH'):winH=min(max(a['winH'],1.0),floor-.8)
            if a.get('sill') is not None:sill=max(.4,min(a['sill'],floor-winH-.3))
        winH=min(winH,floor-.7);sill=min(sill,floor-winH-.2)
        wall=list(research.get('wall',a['wall']))
        if style=='curtain' and not research.get('wall'):wall=[int(v*.96) for v in wall]
        frame=list(research.get('frame',{'yanyuan-grey':(132,70,50),'red-brick':(228,226,220),'soviet':(96,84,70),
                'tile':(88,90,94),'curtain':(62,66,72),'dorm-red':(230,228,220),'concrete':(100,102,104)}[style]))
        # Generated meshes (footprint reconstructions, every Tsinghua block) carry window and
        # frame paint at the old positions; repaint those walls flat under the shader grid.
        generated=campus=='thu' or info.get('model_source')=='footprint reconstruction' or a.get('wallVar',99)<4
        entry={'flat':1 if generated else 0,'st':int(storeys),'fh':round(float(floor),2),'b':a['base'],'g':round(float(max(floor,min(4.6,floor*1.25 if style in ('curtain','red-brick') else floor))),2),
               'w':[round(bay,2),round(winW,2),round(winH,2),round(sill,2)],'sty':STYLE[style],'wall':wall,'frame':frame,'src':src}
        # Column phase per axis from the model where it was measured; else centred on the bounds.
        for key,lo,hi in (('x',m['bounds'][0],m['bounds'][3]),('z',m['bounds'][2],m['bounds'][5])):
            mod=a.get('module'+key)
            if mod and src!='research' and abs(mod[0]-bay)<bay*.6:
                entry['p'+key]=round(mod[2]-mod[0]*math.floor(mod[2]/mod[0]),3)
                entry['w'][0]=round(mod[0],2)
            else:
                centre=(lo+hi)/2
                entry['p'+key]=round(centre-bay*math.floor(centre/bay),3)
        if research.get('base'):entry['base']=list(research['base']);entry['bs']=research.get('baseStoreys',1)
        doors=entrances(ident,foot.get(ident,(None,))[0],roads,a['base'])
        if doors:entry['ent']=doors
        result[ident]=entry
    return result

def main():
    ap=argparse.ArgumentParser();ap.add_argument('--folder',action='append')
    args=ap.parse_args()
    folders=[ROOT/f for f in (args.folder or ['art/3d','art/tsinghua'])]
    out=ROOT/'data/facades.json'
    data=json.loads(out.read_bytes()) if out.exists() else {}
    for folder in folders:
        built=build(folder)
        key='pku' if folder.name=='3d' else 'thu'
        data[key]=built
        srcs={}
        for e in built.values():srcs[e['src']]=srcs.get(e['src'],0)+1
        print(key,len(built),'buildings',srcs,'with doors',sum('ent' in e for e in built.values()),flush=True)
    out.write_text(json.dumps(data,ensure_ascii=False,separators=(',',':'))+'\n')

if __name__=='__main__':main()
