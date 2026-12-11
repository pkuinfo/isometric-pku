"""Build the local orthometric terrain and independent, co-registered thematic layers."""
import argparse
import gzip
import json
from pathlib import Path

import contourpy
import numpy as np
import rasterio
from affine import Affine
from PIL import Image
from rasterio.features import rasterize
from rasterio.warp import reproject,Resampling
from scipy import ndimage
from shapely import make_valid
from shapely.geometry import LineString, Polygon, shape
from bake import ROOT,local
from road_edges import PavementProfiles

OUT=ROOT/'art/3d'
WEST,NORTH,EAST,SOUTH=-1224,-712,1008,772
STEP=4
PIXEL=2/3
DX,DZ=85403.82,111034.48
MAP=(round((SOUTH-NORTH)/PIXEL),round((EAST-WEST)/PIXEL))
AFF=Affine(PIXEL,0,WEST,0,PIXEL,NORTH)
def load(path):
    return json.loads(path.read_bytes())
def write(path,data):
    path.write_text(json.dumps(data,ensure_ascii=False,separators=(',',':'))+'\n')
def mask(rows):
    return rasterize(rows,out_shape=MAP,transform=AFF,dtype='uint8') if rows else np.zeros(MAP,'uint8')
def warp(src,step,w,h,offset=0,resampling=Resampling.bilinear):
    transform=Affine(step/DX,0,116.304+(WEST+offset)/DX,0,-step/DZ,39.992-(NORTH+offset)/DZ)
    dst=np.full((h,w),np.nan,'f4')
    with rasterio.open(src) as ds:
        reproject(rasterio.band(ds,1),dst,src_transform=ds.transform,src_crs=ds.crs,
                  dst_transform=transform,dst_crs='EPSG:4326',dst_nodata=np.nan,resampling=resampling)
    return dst
def tin_surface(relief,x,z):
    v=np.array(relief['vertices']).reshape(-1,3).astype(float);v[:,2]/=100
    field=np.full(x.shape,np.nan)
    for a,b,c in v[np.array(relief['triangles']).reshape(-1,3)]:
        xyz=np.array([a,b,c])
        col,row=np.maximum(0,np.ceil((xyz[:,:2].min(axis=0)-[WEST,NORTH])/STEP).astype(int))
        end_x,end_z=np.minimum([x.shape[1]-1,x.shape[0]-1],np.floor((xyz[:,:2].max(axis=0)-[WEST,NORTH])/STEP).astype(int))
        if col>end_x or row>end_z:continue
        area=np.s_[row:end_z+1,col:end_x+1]
        xx=x[area]-a[0];zz=z[area]-a[1];u=b-a;w=c-a
        det=u[0]*w[1]-w[0]*u[1]
        if abs(det)<1e-9:continue
        s=(xx*w[1]-zz*w[0])/det;t=(u[0]*zz-u[1]*xx)/det
        ok=(s>=-1e-8)&(t>=-1e-8)&(s+t<=1.00000001)
        field[area][ok]=(a[2]+s*u[2]+t*w[2])[ok]
    return field

def build(args):
    d=args.upstream/'app/data'
    relief=load(d/'campus-relief.json');survey=load(d/'site-survey.json')
    dataset=load(d/'campus.json');up={f['properties']['id']:f for f in dataset['features']}
    features=load(ROOT/'data/campus.geojson')['features']
    polygons={f['id']:local(f) for f in features}
    catalog=load(OUT/'catalog.json')
    boundary=polygons['map/extent'];land=mask([(boundary,255)])
    chm=warp(args.chm,PIXEL,MAP[1],MAP[0],resampling=Resampling.nearest)
    if not np.isfinite(chm[land>0]).all():raise ValueError('Canopy source does not cover campus')
    chm=np.nan_to_num(chm).clip(0,65).astype('u1');chm[land==0]=0
    island=up.get('precinct/531')
    if island:
        island_pixels=mask([(shape(island['geometry']),1)])>0
        ii,jj=np.where(island_pixels)
        chm[ii,jj]=chm[np.maximum(ii-3,0),np.maximum(jj-14,0)]
    profiles=PavementProfiles(args.imagery,args.metadata);profiles.chm=(chm,WEST,NORTH,PIXEL)
    write(ROOT/'data/registered-curbs.json',survey['curbs'])
    road_fits={}
    road=[];water=[];green=[];occupied=[];road_sources={};water_ids=[]
    widths={'footway':2.4,'path':1.9,'steps':2.2,'pedestrian':4.4,'cycleway':3.4,'service':5,'residential':6,'unclassified':6}
    for f in features:
        ident=f['id'];p=f['properties'];kind=p['kind'];g=polygons[ident]
        if kind=='building':occupied.append((g.buffer(1),1))
        elif kind in ('water','stream'):
            if kind=='stream':g=g.buffer(2.2 if p.get('waterway')=='canal' else .85)
            water.append((g,2 if kind=='stream' else 1));water_ids.append(ident)
        elif kind in ('green','sport'):
            green.append((g,(5 if p.get('leisure')=='track' else 6 if p.get('sport')=='tennis' else 7 if p.get('sport')=='basketball' else 4) if kind=='sport' else 2 if p.get('natural')=='wood' or p.get('landuse')=='forest' else 1))
        elif kind=='road' and p.get('tunnel') not in ('yes','building_passage'):
            upstream=up.get(ident,{});tags=upstream.get('properties',{});osm=tags.get('tags',{})
            hw=p.get('highway');surface=p.get('surface') or osm.get('surface')
            width=p.get('width') or osm.get('width')
            try:width=float(width);basis='OSM width'
            except (ValueError,TypeError):width=tags.get('width') or widths.get(hw,5);basis='class estimate'
            if ident in {c['id'] for c in dataset.get('manualCorrections37',{}).values() if 'id' in c}:
                g=shape(upstream['geometry']).intersection(boundary);basis+='; corrected centreline'
            if 'LineString' in g.geom_type:
                refined,edges=profiles.fit(g,width) if not (p.get('bridge') or osm.get('bridge')) else (None,[])
                if edges:road_fits[ident]=edges;basis+='; orthophoto edge profiles'
                g=refined if refined is not None else g.buffer(np.clip(width,1,18)/2,quad_segs=4)
            slot=3 if hw=='steps' else 1 if surface in ('asphalt','concrete') or (not surface and hw in ('service','tertiary','primary','secondary','residential','unclassified')) else 2
            if str(p.get('bridge') or osm.get('bridge') or 'no')!='no':slot=5
            road.append((g,slot));road_sources[ident]=[round(float(width),2),basis,slot]
    # Replace nominal road widths locally with the digitized pavement edges where available.
    for _,rings in survey['pavements']:
        road.append((make_valid(Polygon(rings[0],rings[1:])),2))
    boya=survey['boyaPaving']
    for key,slot in [('asphalt',1),('bed',0),('flags',4)]:
        for ring in ([boya[key]] if key=='bed' else boya[key]):road.append((Polygon(ring),slot))
    # The elevated walkways have their own connected decks. Keep paint and underlying carriageways at ground level.
    from street_paving import export_paving
    elevated={p['id'] for p in load(OUT/'surfaces.json')['bridges']}
    avenue=load(ROOT/'data/zhongguancun-avenue.json')
    replaced=elevated | set(avenue['sourceRoads'])
    road=[item for item,road_id in zip(road,list(road_sources)+[None]*(len(road)-len(road_sources))) if road_id not in replaced]
    section=avenue['sections']
    edge=[(w,z) for z,w,_,_ in section]+[(e,z) for z,_,_,e in reversed(section)]
    road.append((Polygon(edge).intersection(boundary),1))
    export_paving(road,OUT)
    roads=mask(road);waters=mask(water);greens=mask(green)
    buildings=mask(occupied)
    # Mask overlapping eaves / roof returns when inferring tree centres. Canopy edges can overhang paths.
    # Colour-based vegetation coverage only in mapped open ground, from the registered World Imagery classification.
    with Image.open(ROOT/'art/detail/ground-vegetation.png') as im:
        scene=json.loads((ROOT/'art/scene.js').read_text().split('=',1)[1].strip().rstrip(';'));ox,oy=scene['screenOrigin']
        a=.7071067812;b=.3535533906
        canopy_ground=im.getchannel('A').transform((MAP[1],MAP[0]),Image.Transform.AFFINE,
            (a*PIXEL,-a*PIXEL,ox/3+a*(WEST-NORTH),b*PIXEL,b*PIXEL,oy/3+b*(WEST+NORTH)),Image.Resampling.NEAREST)
    greens[(np.asarray(canopy_ground)>127)&(greens==0)&(buildings==0)&(waters==0)&(roads==0)]=3
    # Most of that class is tree crowns over paving: keep only planted ground (vegetation_patches.py).
    from vegetation_patches import planted
    planted(greens,PIXEL)
    Image.fromarray(np.stack([roads,waters,greens,land],-1)).save(OUT/'geography.webp',lossless=True,quality=100,method=6,exact=True)
    Image.fromarray(chm).save(OUT/'canopy.png',optimize=True)
    zs=np.arange(NORTH,SOUTH+1,STEP);xs=np.arange(WEST,EAST+1,STEP);x,z=np.meshgrid(xs,zs)
    h=tin_surface(relief,x,z);inside=np.isfinite(h)
    # Outside the campus TIN use only open-ground neighbourhoods from GLO-30 DSM.
    # Smooth across its edge; roof pixels cannot become individual landscaped hills.
    raw=warp(args.dem39,STEP,len(xs),len(zs),-STEP/2)
    other=warp(args.dem40,STEP,len(xs),len(zs),-STEP/2)
    raw=np.where(np.isfinite(raw),raw,other)
    if not np.isfinite(raw).all():raise ValueError('Missing DEM coverage')
    bare=ndimage.gaussian_filter(ndimage.percentile_filter(raw,20,size=21),5)-relief['datum']
    edge_dist,near=ndimage.distance_transform_edt(~inside,return_indices=True)
    h=np.where(inside,h,bare+(h[tuple(near)]-bare[tuple(near)])*np.exp(-edge_dist*STEP/45))
    from lawn_relief import refine
    lawn_fit=refine(h,x,z,polygons['way/1009052048'],[p for p,_ in occupied],chm,load(d/'campus-laser-controls.json'),
                    args.dem39,relief['datum'],WEST,NORTH,PIXEL,DX,DZ)
    write(ROOT/'data/east-gate-lawn.json',lawn_fit)
    # Apply the two dated roadway crossings without incorporating any holdout observations.
    survey_yiyuan=load(d/'yiyuan-road-survey.json')
    def terrain_sample(field,px,pz):
        return float(ndimage.map_coordinates(field,[[(pz-NORTH)/STEP],[(px-WEST)/STEP]],order=1,mode='nearest')[0])
    adjustment=np.zeros_like(h)
    for row in survey_yiyuan['fit']:
        px,pz=row['x'],row['z']
        correction=row['orthometric']-relief['datum']-terrain_sample(h,px,pz)
        radius=np.hypot(x-px,z-pz)
        t=np.clip((radius-16)/40,0,1)
        adjustment+=correction*(1-t*t*(3-2*t))
    # Building pads translate rigidly with their façades; blend the correction around the pad.
    patch=np.abs(adjustment)>.001
    px_area=Affine(STEP,0,WEST-STEP/2,0,STEP,NORTH-STEP/2)
    for f in features:
        if f['properties']['kind']!='building':continue
        g=polygons[f['id']]
        if not any(g.distance(shape({'type':'Point','coordinates':[r['x'],r['z']]}))<57 for r in survey_yiyuan['fit']):continue
        pad=rasterize([(g,1)],out_shape=h.shape,transform=px_area,dtype='uint8').astype(bool)
        if not (pad&patch).any():continue
        move=float(np.median(adjustment[pad]))
        dist=ndimage.distance_transform_edt(~pad)*STEP
        blend=np.clip(1-dist/8,0,1)
        adjustment=adjustment*(1-blend)+move*blend
    held=[]
    for row in survey_yiyuan['holdout']:
        args_xy=row['x'],row['z']
        held.append({'site':row['site'],'date':row['date'],'point':list(args_xy),'observed':row['orthometric'],
                     'original':round(terrain_sample(h,*args_xy)+relief['datum'],3),
                     'model':round(terrain_sample(h+adjustment,*args_xy)+relief['datum'],3)})
    h+=adjustment
    # Broadcast elevations to buildings using upstream level pads when present.
    anchors=dict(relief['anchors']);offsets={}
    def height(px,pz):
        return float(ndimage.map_coordinates(h,[[(pz-NORTH)/STEP],[(px-WEST)/STEP]],order=1,mode='nearest')[0])
    for m in catalog['models']:
        px,_,pz=m['origin'];pick=up.get(m['id'],{}).get('properties',{}).get('pickId')
        offsets[m['id']]=round(anchors[pick]/100+terrain_sample(adjustment,px,pz) if pick in anchors else height(px,pz),2)
    # Keep large lake interiors level. Preserve the shoreline and every mapped hole.
    def atmask(arr):
        return arr[np.minimum(((z-NORTH)/PIXEL).astype(int),MAP[0]-1),np.minimum(((x-WEST)/PIXEL).astype(int),MAP[1]-1)]
    lake_levels={}
    for ident,(g,slot) in zip(water_ids,water):
        if slot!=1:continue
        interior=atmask(mask([(g,1)]))>0
        if not interior.any():continue
        level=float(np.median(h[interior]));h[interior]=level;lake_levels[ident]=round(level+relief['datum'],2)
    # 湖心岛 is not part of the lake polygon and kept the TIN's lake bed, 1.1 m under the water:
    # raise such islands to their models' pad and re-anchor the models on them (island_ground.py).
    from island_ground import raise_islands,island_models,sampler
    lakes=[(g,lake_levels[i]-relief['datum']) for i,(g,slot) in zip(water_ids,water) if i in lake_levels]
    footprints=[(m['bounds'][0],m['bounds'][2],m['bounds'][3],m['bounds'][5],m['bounds'][1]+offsets[m['id']])
                for m in catalog['models'] if m['id'] in offsets]
    islands=raise_islands(h,x,z,lakes,footprints,STEP)
    h[:]=np.rint(h*100)/100
    offsets.update(island_models(sampler(h,WEST,NORTH,STEP),islands,catalog,offsets,WEST,NORTH,STEP))
    height_cm=np.rint(h*100).astype('<i2');(OUT/'terrain.dat').write_bytes(height_cm.tobytes())
    # Label positions lie on the very same contour field rendered by the GPU.
    level_labels=[]
    use=(atmask(land)>0)&(atmask(waters)==0)&(atmask(buildings)==0)
    contours=contourpy.contour_generator(x=xs,y=zs,z=np.ma.array(height_cm/100+relief['datum'],mask=~use))
    for level in range(int(np.floor(h.min()+relief['datum'])),int(np.ceil(h.max()+relief['datum']))+1):
        for line in contours.lines(level):
            seg=LineString(line)
            if seg.length<22:continue
            for dist in np.arange(min(70,seg.length*.5),seg.length,165):
                p=seg.interpolate(dist);level_labels.append([round(p.x,1),round(p.y,1),level])
    # Register existing crown hypotheses only where remote sensing or observed trunks support them.
    # Add unsampled crown peaks in woodland with logarithmic height-dependent spacing.
    exclusions=(buildings!=0)|(waters!=0)|(roads!=0)|(land==0)|(greens>=4)
    cover=ndimage.gaussian_filter(chm.astype('f4'),1.9)
    observed={t['id']:t for t in load(d/'weixiu-canopy.json')['trees']}
    placements=[];grid={};reasons={}
    def plant(px,pz,name,height_m,reason):
        cell=(int(np.floor(px/6)),int(np.floor(pz/6)))
        for i in range(cell[0]-1,cell[0]+2):
            for j in range(cell[1]-1,cell[1]+2):
                if any((px-a)**2+(pz-b)**2<max(3.8,min(7,.39*height_m))**2 for a,b in grid.get((i,j),[])):return
        grid.setdefault(cell,[]).append((px,pz));placements.append([name,round(px,2),round(pz,2),round(height_m/8.2,3)])
        reasons[reason]=reasons.get(reason,0)+1
    def ij(px,pz):return int((pz-NORTH)/PIXEL),int((px-WEST)/PIXEL)
    wood=load(ROOT/'data/garden-canopy.json')
    for t in sorted(wood,key=lambda t:t['id'] not in observed):
        px,pz=t['point'];i,j=ij(px,pz)
        if not(0<=i<MAP[0] and 0<=j<MAP[1]) or exclusions[i,j]:continue
        surveyed=t['id'] in observed
        if cover[i,j]<3 and not surveyed:continue
        kind='pine' if t['type'] in ('pine','conifer','cypress') else 'willow' if t['id'] in survey['willows'] else 'deciduous'
        plant(px,pz,kind+'-garden-'+str(t['id']%2),t['height'] if surveyed else min(32,max(3,float(cover[i,j]))),'documented' if surveyed else 'registered')
    peaks=(cover==ndimage.maximum_filter(cover,size=11)) & (cover>=4) & ~exclusions
    groups,num=ndimage.label(peaks)
    peak_rows=ndimage.maximum_position(cover,groups,range(1,num+1))
    for i,j in sorted(peak_rows,key=lambda pair:-float(cover[pair])):
        plant(WEST+(j+.5)*PIXEL,NORTH+(i+.5)*PIXEL,'deciduous-garden-'+str((i+j)%2),min(32,float(cover[i,j])),'CHM peak')
    laser={}
    def observations(value):
        if isinstance(value,list):
            for row in value:observations(row)
        elif isinstance(value,dict):
            zvalue=value.get('egm2008',value.get('orthometric'))
            if isinstance(zvalue,(int,float)) and 'x' in value and 'z' in value:
                granule=value.get('granule') or value.get('resource','')
                if 'ATL03_' in granule:
                    year=int(granule.split('ATL03_')[1][:4])
                    key=(round(value['x'],2),round(value['z'],2),round(zvalue,2),year)
                    laser[key]=[*key,granule,value.get('beam',''),value.get('role',value.get('site',''))]
            else:
                for child in value.values():observations(child)
    for source in ('campus-laser-controls','yiyuan-road-survey','boya-road-survey'):
        observations(load(d/(source+'.json')))
    info=dict(roadHoldouts=held,laser=list(laser.values()),bounds=[WEST,NORTH,EAST,SOUTH],step=STEP,datum=relief['datum'],cols=len(xs),rows=len(zs),
              terrainSourceBounds=[-1472,-960,768,1024],labels=level_labels,offsets=offsets,trees=placements,treeEvidence=reasons,
              lakeLevels=lake_levels,roads=len(road_sources),waters=len(water_ids),pavements=len(survey['pavements']))
    write(ROOT/'data/road-edge-observations.json',road_fits)
    write(OUT/'geography.json',info);write(ROOT/'data/road-widths.json',road_sources)
    print('Trees',reasons,'terrain range',round(h.min()+relief['datum'],2),round(h.max()+relief['datum'],2),'lakes',lake_levels,'elevation labels',len(level_labels))
if __name__=='__main__':
    parser=argparse.ArgumentParser()
    for arg in ('upstream','chm','dem39','dem40','imagery','metadata'):parser.add_argument(arg,type=Path)
    build(parser.parse_args())
