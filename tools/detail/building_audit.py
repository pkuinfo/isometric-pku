"""Compare each published mesh against map plans, BCL footprints and CNBH roof pixels.

Compile roof_grid.cpp as a shared library; pass paths to it, the directory containing
pku-bcl-X-Y.json and pku-cmab-X-Y.json tiles, the CNBH raster covering campus,
and the PKU-3D v2.0.0 checkout.
"""
import base64
import csv
import ctypes
import gzip
import json
import math
import sys
from pathlib import Path

import numpy as np
import rasterio
from affine import Affine
from rasterio.features import rasterize, shapes
from rasterio.mask import mask
from rasterio.warp import transform_geom
from shapely import STRtree, make_valid
from shapely.geometry import Polygon, GeometryCollection, mapping, shape
from shapely.ops import unary_union
from bake import ROOT, local
from orbit_assets import OUT, PACK
from overview_pack import read_overview

DATA = ROOT/'data'
BCL = 'https://www.beijingcitylab.org/beijingdata/'
GRID = .4
def load(path):
    return json.loads(path.read_bytes())

def decode_ring(encoded, scale):
    if isinstance(encoded, list):
        encoded, scale = encoded
    xy = [0, 0]
    result = []
    shift = value = 0
    for byte in base64.b64decode(encoded):
        value |= (byte & 127) << shift
        if byte & 128:
            shift += 7
            continue
        axis = len(result) % 2
        xy[axis] += (value >> 1) ^ -(value & 1)
        result.append(xy[axis] / scale)
        shift = value = 0
    assert not shift and len(result) % 2 == 0
    return np.array(result).reshape(-1, 2)

def footprints(folder, series):
    geometries, attributes = [], []
    groups = {}
    for path in sorted(folder.glob(f'pku-{series}-*-*.json')):
        tile = load(path)
        if 'geometry_codec' not in tile: continue
        x, y, z, extent = (tile[k] for k in ('x','y','z','extent'))
        for row in tile['features']:
            ident = row[0]
            is_cmab = series == 'cmab'
            raw_height = row[3][0] if is_cmab else row[1]
            polys = row[2] if is_cmab else [row[2]]
            url = (f'{BCL}data/cmab-repaired-20261124/14/{x}/{y}.json' if is_cmab
                   else f'{BCL}data/z14/{x}/{y}.precision-v1.json')
            for rings in polys:
                geometry = GeometryCollection()
                for encoded in rings:
                    pts = decode_ring(encoded, tile['geometry_codec']['scale'])
                    u, v = (pts/extent + [x,y]).T/(2**z)
                    angle = np.sinh(np.pi*(1-2*v))
                    lat = np.degrees(np.arctan(angle) if is_cmab else np.arcsin(angle))
                    xy = np.column_stack(((u*360-180-116.304)*85403.82,(39.992-lat)*111034.48))
                    if len(xy)>=3:geometry=geometry.symmetric_difference(make_valid(Polygon(xy)))
                if geometry.area:
                    group=groups.setdefault(ident,([],raw_height,url))
                    group[0].append(geometry)
    for ident,(parts,value,url) in groups.items():
        geometries.append(unary_union(parts) if len(parts)>1 else parts[0])
        attributes.append((ident,value,url))
    if not geometries:raise ValueError('No footprints loaded for '+series)
    return geometries, attributes, STRtree(geometries)

def compare(target, features, attrs, tree, series):
    if not target.area: return {}
    scores=[]
    for i in tree.query(target,predicate='intersects'):
        other=features[i]; shared=other.intersection(target).area
        if shared:
            scores.append((shared/(other.area+target.area-shared),int(i)))
    if not scores:return {}
    scores.sort(reverse=True)
    score,i=scores[0];ident,height,url=attrs[i]
    return {series+'_id':ident, series+'_iou':round(score,3),
            series+'_next_iou':round(scores[1][0],3) if len(scores)>1 else 0,
            series+'_centroid_m':round(target.centroid.distance(features[i].centroid),1),
            ('cmab_height_m' if series=='cmab' else 'bcl_raw'):round(height,2),
            series+'_url':url}

def cnbh_stats(src, feature):
    geom=transform_geom('EPSG:4326',src.crs,feature['geometry'])
    pixels,transform=mask(src,[geom],crop=True,filled=False)
    raw=pixels[0].compressed()
    wanted=rasterize([(geom,1)],out_shape=pixels.shape[1:],transform=transform).sum()
    values=raw[np.isfinite(raw)&(raw>0)]
    return dict(cnbh_pixels=int(len(values)),cnbh_centres=int(wanted),
                cnbh_median_m=round(float(np.median(values)),1) if len(values) else None,
                cnbh_p90_m=round(float(np.percentile(values,90)),1) if len(values) else None)

def read_packed(raw, count):
    assert len(raw)==count*PACK.itemsize
    return np.frombuffer(raw,dtype=PACK)

def audit(lib,tiles,raster,upstream):
    grid=ctypes.CDLL(str(lib.resolve())).roof_grid
    ptr=ctypes.c_void_p
    grid.argtypes=[ptr,ctypes.c_int,ptr,ctypes.c_double,ctypes.c_double,ctypes.c_double,ctypes.c_int,ctypes.c_int,ptr]
    grid.restype=None
    matches={series:footprints(tiles,series) for series in ("bcl","cmab")}
    buildings={f['id']:f for f in load(DATA/'campus.geojson')['features'] if f['properties']['kind']=='building'}
    index=load(DATA/'voxel-index.json'); metadata={r['id']:r for r in index['buildings']+index['landscapes']}
    ref=load(DATA/'model-reference.json')
    control=load(DATA/'building-controls.json')
    names={n['id']:n for n in load(DATA/'map-names.json')}
    original={f['properties']['id']:f['properties'] for f in load(upstream/'app/data/campus.json')['features']}
    aliases=load(DATA/'building-aliases.json')
    plans={}
    ground=load(OUT/'geography.json')['offsets']
    far=read_overview(OUT/'campus.bin.gz');rows=[]
    with rasterio.open(raster) as src:
        assert src.crs and src.res==(10,10)
        for m in load(OUT/'catalog.json')['models']:
            ident=m['id'];f=buildings.get(ident);p=f['properties'] if f else {}
            origin=np.array(m['origin'],dtype='f8'); name=m['file']
            fine=read_packed(gzip.decompress((OUT/'models'/(name+'.bin.gz')).read_bytes()),m['detail'])
            pos=m['offset'];coarse=read_packed(far[pos:pos+m['count']*22],m['count'])
            variants=[fine,coarse]
            if m.get('parts'):
                variants.append(np.concatenate([read_packed(gzip.decompress((OUT/'parts'/(name+'-'+part+'.bin.gz')).read_bytes()),n) for part,n in m['parts']]))
            bounds=[np.array([mesh['xyz'].min(axis=(0,1)),mesh['xyz'].max(axis=(0,1))])/64+origin for mesh in variants]
            lo=np.floor(np.min(bounds,axis=(0,1)))-1;hi=np.ceil(np.max(bounds,axis=(0,1)))+1
            west,north=lo[[0,2]];width,depth=np.ceil((hi-lo)[[0,2]]/GRID).astype(int)
            geom=make_valid(local(f)) if f else None
            transform=Affine(GRID,0,west,0,GRID,north)
            roof=[]
            for mesh in variants:
                arr=np.empty((depth,width),np.float32)
                grid(mesh.ctypes.data,len(mesh),origin.ctypes.data,west,north,GRID,width,depth,arr.ctypes.data)
                roof.append(arr)
            # Ignore low ground paving and stairs if the model represents a building.
            occupied=[a>(.7 if f else -math.inf) for a in roof]
            q=occupied[0]
            footprint=unary_union([shape(s) for s,v in shapes(q.astype('uint8'),mask=q,transform=transform)]) if q.any() else GeometryCollection()
            def iou(a,b):
                union=(a|b).sum()
                return round(float((a&b).sum()/union),3) if union else None
            info=metadata.get(ident,{})
            row=dict(id=ident,name=p.get('name') or info.get('name') or ref.get(ident,{}).get('name') or ident,
                     kind='建筑' if f else ('景观' if ident in metadata else '构件'),
                     model_source=info.get('source','场地构件'),roof_area_m2=round(footprint.area,1),
                     model_peak_m=round(bounds[0][1,1],2),far_peak_m=round(bounds[1][1,1],2),
                     far_plan_iou=iou(q,occupied[1]),east_west_m=round(bounds[0][1,0]-bounds[0][0,0],1),
                     north_south_m=round(bounds[0][1,2]-bounds[0][0,2],1),
                     parts_peak_m=round(bounds[2][1,1],2) if len(variants)>2 else None)
            roof_heights=roof[0][q]
            if len(roof_heights):
                row['model_roof_median_m']=round(float(np.median(roof_heights)),1)
                row['upper_fifth_plan_pct']=round(float((roof_heights>=bounds[0][1,1]*.8).mean()*100),1)
                row['far_upper_fifth_iou']=iou(roof[0]>=bounds[0][1,1]*.8,roof[1]>=bounds[0][1,1]*.8)
            # Store plan lines in the same local metre frame as the source meshes.
            def rings(g):
                if g.is_empty:return []
                polygons=[g] if g.geom_type=='Polygon' else [p for p in g.geoms if p.geom_type=='Polygon']
                return [[[round(x,1),round(z,1)] for x,z in ring.coords] for p in polygons for ring in [p.exterior,*p.interiors]]
            upper=roof[0]>=bounds[0][1,1]*.8
            high=unary_union([shape(s) for s,v in shapes(upper.astype('uint8'),mask=upper,transform=transform)])
            plans[ident]=dict(roof=rings(footprint.simplify(.4)),upper=rings(high.simplify(.3)),
                              map=rings(geom.simplify(.15)) if f else [])
            row['center']=[round(origin[0],1),round(origin[2],1)]
            row['ground_offset_m']=ground.get(ident,0)
            prop=original.get(ident,{})
            if row['name']==ident:
                row['name']=prop.get('label') or ('未具名建筑 '+ident.rsplit('/',1)[-1] if f else ident)
            row['scope_note']=prop.get('scopeNote','')
            row['model_limits']=prop.get('architecture',{}).get('limits','')
            if f:
                inter=footprint.intersection(geom).area
                row.update(map_area_m2=round(geom.area,1),map_iou=round(inter/(footprint.area+geom.area-inter),3),
                           map_centroid_m=round(footprint.centroid.distance(geom.centroid),1) if q.any() else None,
                           map_height_m=p.get('height_m'),map_height_source=p.get('height_source'),osm_height=p.get('height'),
                           osm_floors=p.get('building:levels'),map_url='https://www.openstreetmap.org/'+ident,
                           model_height_basis=(ref.get(ident,{}).get('heightBasis','') if row['model_source'].startswith('PKU-3D') else p.get('height_source','')),**cnbh_stats(src,f))
                for series,match in matches.items():row.update(compare(footprint,*match,series))
            if ident in aliases:row['represented_by']=aliases[ident]
            name_record=names.get(ident,{})
            if name_record.get('guide'):row['guide_url']=name_record['guide']
            if not f and name_record.get('source','').startswith('https://'):row['map_url']=name_record['source']
            if ident in control:row['document']=control[ident]
            rows.append(row)
    assert set(buildings)=={r['id'] for r in rows if r['kind']=='建筑'}
    assert len(rows)==len(set(r['id'] for r in rows))
    for r in rows:
        notes=[]
        if r.get('map_iou',1)<.5:notes.append('模型与校园地图平面差异大')
        if r['kind']=='建筑' and r.get('bcl_iou',0)<.65:notes.append('六环建筑图层对应关系待定')
        if abs(r['model_peak_m']-r['far_peak_m'])>1:notes.append('缩放最高点相差逾1米')
        if r.get('cnbh_pixels',0)>=4 and abs(r['model_roof_median_m']-r['cnbh_median_m'])>8:notes.append('与2020遥感中位高度差逾8米')
        if r.get('osm_height'):
            try:
                if abs(float(r['osm_height'])-r['model_peak_m'])>3:notes.append('与地图原始高度标签相差逾3米')
            except ValueError:pass
        if r.get('cmab_iou',0)>=.65 and r.get('cmab_next_iou',1)<=.2 and r.get('cmab_height_m',0)>0 and abs(r['model_roof_median_m']-r['cmab_height_m'])>6:
            notes.append('与匹配的CMAB高度相差逾6米')
        r['review']=notes
        source=r.get('document',{})
        if r.get('represented_by'):
            r['height_status']='参考轮廓，已并入主体'
        elif 'peak_m' in source:
            r['height_status']='最高点有公开标高'
            r['document_peak_delta_m']=round(r['model_peak_m']-source['peak_m'],2)
        elif r.get('map_height_source') in ('cmab-cnbh-roof-estimate','gba-cnbh-roof-estimate'):
            r['height_status']='两套资料支持的屋面估高'
        elif source:
            r['height_status']='局部资料可核，最高点待核'
        else:
            r['height_status']='缺少独立最高点标高'
    (DATA/'building-plans.json').write_text(json.dumps(plans,separators=(',',':'))+'\n')
    out=DATA/'building-audit.json';out.write_text(json.dumps(rows,ensure_ascii=False,separators=(',',':'))+'\n')
    columns={'id':'地图编号','name':'名称','kind':'类别','east_west_m':'模型东西向跨度（米）','north_south_m':'模型南北向跨度（米）',
             'model_peak_m':'模型近景最高（米）','far_peak_m':'模型远景最高（米）','parts_peak_m':'模型构件近景最高（米）',
             'document_peak_delta_m':'模型最高点减公开标高（米）',
             'roof_area_m2':'模型投影（平方米）','map_area_m2':'地图占地（平方米）','map_iou':'与地图交并比',
             'map_centroid_m':'与地图质心距离（米）','model_roof_median_m':'模型屋面中位高（米）',
             'cnbh_median_m':'CNBH估高中位数（米）','cnbh_pixels':'CNBH有效像元数','cmab_height_m':'CMAB候选估高（米，须结合交并比）',
             'cmab_iou':'CMAB候选交并比','bcl_iou':'六环候选交并比','height_status':'最高点核验状态','represented_by':'合并至主体（本行尺寸为历史网格）',
             'review':'差异提示','fact':'单体公开资料','url':'单体资料链接','map_url':'地图来源'}
    with (DATA/'building-audit.csv').open('w',encoding='utf-8-sig',newline='') as target:
        writer=csv.writer(target)
        writer.writerow(columns.values())
        for row in rows:
            values={**row,**row.get('document',{}),'review':' / '.join(row['review'])}
            writer.writerow(values.get(key) for key in columns)
    return rows

if __name__=='__main__':audit(*map(Path,sys.argv[1:]))
