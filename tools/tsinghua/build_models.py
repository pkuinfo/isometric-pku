"""Publish individually selectable buildings with near/far meshes and per-building evidence."""
from collections import Counter
from pathlib import Path
import gzip
import hashlib
import json
import sys
import numpy as np
from PIL import Image
from shapely import affinity, contains_xy, union_all
from shapely.geometry import mapping,Point
from shapely.ops import nearest_points
import rasterio
from rasterio.mask import mask
from rasterio.warp import transform_geom
from features import *
from ground import W,N,PIX  # also puts tools/detail on sys.path
from overview_pack import write_overview
from architecture import model
from dining import FLOORS, QINGFEN_PLAN, SPECIAL, estimates
from orthophoto import Orthophoto
from building_audit import footprints,compare

GUIDE='https://www.tsinghua.edu.cn/zjqh/xyfg/xydt.htm'
AUDITORIUM='https://www.thad.com.cn/front/page/roll_info?id=160578'
MAIN='https://jzgc.cug.edu.cn/__local/1/7A/CB/4CC74B9D3937D180DE4E98083D8_8522433B_2CCCB4.pdf'
ERMEN_LOW='单层院落平房：2026-01-11 World Imagery 中两楼北侧未见长于约 8 米的阴影（同图二校门 7.3 米投影约 11 米），2019 年二校门照片门后仅见雪松下的低矮灰色房屋；CNBH 读到的是雪松树冠。高度为估算'
ERMEN_PHOTO='https://commons.wikimedia.org/wiki/File:2019年二校門.jpg'
CONTROL={
    '清芬园餐厅':(17.2,'2012 年报审方案建筑高度，竣工标高待核',QINGFEN_PLAN),
    '李兆基科技大楼':(44.45,'设计院公布局部女儿墙标高','https://www.sohu.com/a/200484596_654296'),
    '清华大学物理楼':(18,'设计者公布建筑高度','https://www.tsinghua.edu.cn/newspdf/101qi.pdf'),
    'way/937482182':(30,'学校基金会公布建筑高度','https://www.tuef.tsinghua.edu.cn/info/1072/2664.htm'),
    '综合体育馆':(29,'施工文件公布双拱顶标高','https://shigongdaquan.max.book118.com/02.房建工程施工组织设计/体育中心施工组织设计.pdf'),
    '苏世民书院':(22.6,'招标文件公布分区屋脊标高','https://qccdata.qichacha.com/tenderV2Attach/4973fefc645955d65b502e790154d97b.pdf'),
    'way/852646108':(22.3,'设计院公布建筑高度','https://www.thad.com.cn/front/page/roll_info?id=160571'),
    '中央主楼':(55.22,'改造项目公布局部最高点',MAIN),
    '北体育馆':(17.75,'校方公布建筑高度','https://www.tsinghua.org.cn/__local/4/7F/DB/08342DE525951C126CEC697A74B_E599FA3D_3C87CA.pdf'),
    '新清华学堂':(32.6,'校方公布局部台塔标高','https://www.tsinghua.org.cn/info/1954/15001.htm'),
    '大礼堂':(27,'修缮项目公布建筑高度',AUDITORIUM),
    # 双清苑 slabs: see SOURCES.md (CNBH reads 27–29 m for blocks the photo shows with 18 storeys).
    **{i:(52.2,'百科照片数得 18 层 × 2.9 米估算（照片中两栋相接板楼，五单元与六单元）','https://baike.baidu.com/item/双清苑二期/23072362') for i in ('way/852490437','way/852490438')},
    **{i:(49.3,'与 9、10 号楼同式，影像立面倾斜长度为其 0.96 倍，折 17 层 × 2.9 米估算','https://baike.baidu.com/item/双清苑二期/23072362') for i in ('way/852490440','way/852490441')},
    # Beside 二校门 CNBH (3 pixels) reads the cedar canopy as a 21–24 m roof; see SOURCES.md.
    'way/937833951':(5,ERMEN_LOW,ERMEN_PHOTO),
    'way/937833952':(5,ERMEN_LOW,ERMEN_PHOTO),
}
FACADES={
    '二校门':('南面并列圆柱与右起题名、背面壁柱、三处通拱及卷涡肩部按现状照片和重建对照图拟合。柱径、通道深度与题字笔画为近似。','https://www.tsinghua.org.cn/info/4114/43190.htm'),
    '清华学堂':('二层青砖红瓦依据清华档案馆记载。坡屋脊沿地图三翼折转，檐高、窗位和屋脊标高为估计。','https://dag.tsinghua.edu.cn/info/1062/2582.htm'),
    '大礼堂':('27 米为修缮项目公布的建筑总高度。四柱门廊、山花与穹顶按公开外观建模，各构件标高为拟合。','https://www.tsinghua.edu.cn/info/1182/92151.htm')
}
LANDMARKS={'大礼堂','中央主楼','清华学堂','工字厅','二校门','近春园','荷花池','近春园荷塘','水木清华池','新清华学堂','清华大学艺术博物馆','西门','紫荆学生公寓','北体育馆','清华大学图书馆','科学馆','综合体育馆','清华西门'}
def roof_rgb(g,ortho):
    w,n,e,s=g.bounds;step=max(1.5,max(e-w,s-n)/35)
    x,z=np.meshgrid(np.arange(w+step/2,e,step),np.arange(n+step/2,s,step));inside=contains_xy(g,x,z)
    rgb=ortho.sample(x[inside],z[inside]).astype(float)
    chosen=rgb[(rgb.mean(axis=1)>55)&(rgb.mean(axis=1)<228)&(rgb[:,1]<rgb[:,0]*1.12+6)]
    if len(chosen)<3:return (143,144,135)
    median=np.median(chosen,axis=0)
    return tuple(np.rint(np.clip(median*.76+39,74,222)).astype(int))
def cnbh(geom,sources):
    lon=affinity.affine_transform(geom,[1/DX,0,0,-1/DZ,116.304,39.992])
    vals=[]
    for ds in sources:
        loc=transform_geom('EPSG:4326',ds.crs,mapping(lon))
        try:raw=mask(ds,[loc],crop=True,filled=False)[0][0].compressed()
        except ValueError:continue
        vals.extend(raw[raw>0].tolist())
    return (round(float(np.median(vals)),1),len(vals)) if vals else (None,0)
def build(cache,base):
    main,extent,artery,fs=collect(cache)
    from infill import add_city_footprints
    add_city_footprints(fs,extent,cache,base)
    published={f['id'] for f in json.load(open(ROOT/'data/campus.geojson'))['features'] if f['properties']['kind']=='building'}
    cmab=footprints(cache,'cmab')
    sources=[rasterio.open(base/'pku-cnbh-117Y39.tif'),rasterio.open(cache/'cnbh41.tif')]
    ortho=Orthophoto(cache/'imagery')
    catalog=[];places=[];seen=set();audit=[];plans={};far=bytearray()
    (OUT/'models').mkdir(exist_ok=True)
    pfiles=[(g,t) for _,kind,t,g in fs if kind=='part']
    # Streets within reach decide which wall gets the entrance (architecture.Mesh.facade, refacade.py).
    from shapely import STRtree
    roads=[g for _,kind,t,g in fs if kind=='road' and g.geom_type=='LineString' and t.get('highway') not in ('steps','path')]
    road_tree=STRtree(roads)
    buildings=[(i,t,g) for i,k,t,g in fs if k=='building' and i not in published]
    for ident,t,g in buildings:
        geom=union_all(family(g,'Polygon'));name=t.get('name') or t.get('name:zh')
        if geom.is_empty:continue
        match=compare(geom,*cmab,'cmab');remote,count=cnbh(geom,sources)
        levels=number(t.get('building:levels'));measured=number(t.get('height'))
        source=t.get('cityUrl') or 'https://www.openstreetmap.org/'+ident
        control=CONTROL.get(ident) or CONTROL.get(name)
        if control:h,basis,guide=control
        elif ident=='relation/20779764':
            h,basis,guide=22,'按设计者与礼堂圆顶的约 5 米高差推算','https://libmonth.lib.tsinghua.edu.cn/bngq/info/1023/1024.htm'
        elif name=='熙春园餐厅':
            h,basis,guide=7.2,'根据校方约 500 平方米建筑面积、地图基底与徽派低层体量估算；檐脊待测',SPECIAL
        elif name=='二校门':h,basis,guide=7.3,'按校史馆照片拟合','https://xsg.tsinghua.edu.cn/info/1003/3153.htm'
        elif name in FLOORS and measured is None and levels is None:
            h,basis,guide=estimates(name)
        elif t.get('cityUrl'):h,basis,guide=t['cityHeight'],'CMAB 2023 补充轮廓与估高',source
        elif measured and measured>0:h,basis,guide=measured,'地图标注高度',source
        elif name=='工字厅' and match.get('cmab_centroid_m',100)<1 and match.get('cmab_iou',0)>.55:
            h,basis,guide=match['cmab_height_m'],'单层古建，按同心 CMAB 候选轮廓估高',match['cmab_url']
        elif t.get('building')=='bungalow' and not levels:
            h,basis,guide=4.2,'单层平房类型估高，待核',source
        elif levels:h,basis,guide=levels*3.3,'地图层数 × 3.3 米估算',source
        elif match.get('cmab_iou',0)>=.65 and match.get('cmab_next_iou',1)<.25 and (match.get('cmab_height_m') or 0)>2:
            h,basis,guide=match['cmab_height_m'],'CMAB 2023 匹配楼栋估高',match['cmab_url']
        elif count>=3 and remote>=3:h,basis,guide=remote,'CNBH 2020 屋面中位估高','https://zenodo.org/records/7923866'
        else:h,basis,guide=(4 if geom.area<65 else 9),'类型默认估高，待核',source
        h=round(float(h),2);roof=roof_rgb(geom,ortho)
        parts=[(p.intersection(geom),top,number(pt.get('min_height')) or 0) for p,pt in pfiles if geom.covers(p.representative_point()) and (top:=(number(pt.get('height')) or (number(pt.get('building:levels')) or 0)*3.3))>0]
        if levels:t={**t,'building:levels':str(levels)}
        t={**t,'modelId':ident}
        near_roads=road_tree.query(geom.buffer(45))
        t['_street']=union_all([roads[i] for i in near_roads]) if len(near_roads) else None
        far_mesh=model(geom,t,h,roof,False,parts);near_mesh=model(geom,t,h,roof,True,parts)
        if not far_mesh.tris:raise ValueError(ident)
        xyz=np.asarray(far_mesh.tris);lo=xyz.min(axis=(0,1));hi=xyz.max(axis=(0,1))
        centre=np.round((lo+hi)/2,3);key=ident.replace('/','-');offset=len(far);far.extend(far_mesh.pack(centre))
        (OUT/'models'/(key+'.bin.gz')).write_bytes(gzip.compress(near_mesh.pack(centre),compresslevel=5,mtime=0))
        catalog.append(dict(id=ident,file=key,origin=centre.tolist(),bounds=[*lo.tolist(),*hi.tolist()],offset=offset,count=len(far_mesh.tris),detail=len(near_mesh.tris)))
        library={'way/162966747':'蓝旗营社区','way/937482182':'建华楼（清华经管新楼）','relation/20779764':'清华图书馆西馆（逸夫馆）','relation/20779765':'清华图书馆老馆','way/852646108':'清华图书馆北馆（李文正馆）'}
        display=library.get(ident) or name or '未命名建筑 '+ident.split('/')[1]
        # The middle of a U-shaped bounding box may land on the next building.
        # Keep that centre for framing, but place the name inside its own footprint.
        pin=Point(centre[0],centre[2])
        if not geom.covers(pin):
            inset=geom.buffer(-min(4,geom.area**.5*.08))
            pin=geom.representative_point() if inset.is_empty else nearest_points(pin,inset)[1]
        places.append(dict(id=ident,name=display,aliases=[n for n in [name if display!=name else None,t.get('name:en'),t.get('alt_name'),'清华'+name if name else None] if n],district='清华建筑',source=source,guide=guide,major=name in LANDMARKS,point=[round(pin.x,3),round(pin.y,3)],heightNote=f'{h:g} 米 · {basis}'))
        if name in FACADES:places[-1]['formNote'],places[-1]['formSource']=FACADES[name]
        audit.append(dict(id=ident,name=display,modelPeakM=round(float(hi[1]),2),modelRoofRGB=list(map(int,roof)),basis=basis,source=guide,osm=source,areaM2=round(geom.area,1),levels=levels,osmHeightM=measured,cnbhMedianM=remote,cnbhPixels=count,**match))
        def rings(area):
            return [[[round(x,2),round(z,2)] for x,z in ring.coords] for p in family(area,'Polygon') for ring in [p.exterior,*p.interiors]]
        high=[];outline=[]
        for tri in far_mesh.tris:
            face=Polygon([(v[0],v[2]) for v in tri])
            if face.area<=.00001:continue
            outline.append(face)
            cutoff=hi[1]*.8
            clipped=[]
            for u,v in zip(tri,[*tri[1:],tri[0]]):
                if u[1]>=cutoff:clipped.append((u[0],u[2]))
                if (u[1]>=cutoff)!=(v[1]>=cutoff):
                    f=(cutoff-u[1])/(v[1]-u[1]);clipped.append((u[0]+f*(v[0]-u[0]),u[2]+f*(v[2]-u[2])))
            if len(clipped)>=3:high.append(Polygon(clipped))
        roof_plan=union_all(outline).simplify(.025)
        plans[ident]=dict(map=rings(geom),roof=rings(roof_plan),upper=rings(union_all(high).simplify(.06)))
        audit[-1]['roofM2']=round(roof_plan.area,1)
        if control:audit[-1]['publishedM']=control[0]
        seen.add(ident)
    for ident,kind,t,g in fs:
        name=t.get('name')
        if not name or ident in seen or (kind=='road' and name not in ('清华路','学堂路','中关村北大街','近春路')):continue
        if kind not in ('place','water','channel','green','sport','zone','road'):continue
        if ident=='node/1363454897':continue   # second pin of the same main gate (东门), see node/1363454895
        original_name=name
        if ident=='relation/1260420':name='近春园荷塘'
        if ident=='node/380418396':name='清华西门'
        if ident=='node/13239886792':name=original_name='蓝旗营'   # OSM says 正蓝旗; the gate sign reads 蓝旗营社区 (Commons photo 2021)
        if ident=='node/1363454895':name='清华东门'   # the main gate facing 中关村东路 (主楼 axis); OSM names it 东南门
        pt=g.representative_point();cat={'water':'水系','channel':'水系','road':'道路交通','zone':'园区'}.get(kind,'清华地点')
        places.append(dict(id=ident,name=name,point=[round(pt.x,2),round(pt.y,2)],major=name in LANDMARKS,district=cat,aliases=[original_name,'清华大学'+original_name]+(['东门','清华大学东门','主校门','正门'] if ident=='node/1363454895' else []),source=t.get('cityUrl') or 'https://www.openstreetmap.org/'+ident,guide=GUIDE))
        seen.add(ident)
    for ds in sources:ds.close()
    write_overview(OUT/'campus.bin.gz',far)
    write(OUT/'plans.json',plans);write(OUT/'catalog.json',dict(models=catalog,geometryRevision=hashlib.sha256((OUT/'campus.bin.gz').read_bytes()).hexdigest()[:16]));write(OUT/'places.json',places);write(OUT/'buildings.json',audit)
    write(OUT/'coverage.json',dict(campusRelation=CAMPUS_ID,annexWays=sorted(ANNEXES),contextBoundary="relation/17151665",mappedCampusAreaM2=round(extent.area),mainPolygonAreaM2=round(main.area),arterialBounds=artery.bounds,
         primaryCarriagewayLengthM=round(artery.length),features=dict(Counter(k for _,k,_,_ in fs)),heightSources=dict(Counter(a['basis'] for a in audit)),modelCount=len(catalog)))
    # The exchange file uses WGS84 longitude/latitude, not the renderer's local axes.
    def feature(ident,kind,t,g):
        coords=affinity.affine_transform(g,[1/DX,0,0,-1/DZ,116.304,39.992])
        return dict(type='Feature',id=ident,properties={**t,'kind':kind},geometry=mapping(coords))
    geo=[feature(CAMPUS_ID,'campus',{'name':'清华大学校门内边界'},main),feature('thu/display','extent',{'name':'清华园与相邻地块展示范围'},extent)]
    geo.extend(feature(ident,kind,t,g) for ident,kind,t,g in fs)
    write(OUT/'campus.geojson',dict(type='FeatureCollection',features=geo))
    import csv
    with (OUT/'buildings.csv').open('w',encoding='utf-8-sig',newline='') as f:
        writer=csv.writer(f);writer.writerow(['编号','名称','模型峰值（米）','依据','地图占地（平方米）','原始层数','原始高度（米）','CNBH 估高（米）','CNBH 有效像元','来源'])
        for a in audit:writer.writerow([a[k] for k in ('id','name','modelPeakM','basis','areaM2','levels','osmHeightM','cnbhMedianM','cnbhPixels','source')])
    print(len(catalog),len(places),Counter(a['basis'] for a in audit),flush=True)
    # Windows the appearance atlas cannot reach (courtyards, inner sides of U/C plans) join the overview.
    from overview_windows import publish
    publish(OUT)
if __name__=='__main__':build(*map(Path,sys.argv[1:]))
