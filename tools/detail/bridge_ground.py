"""Remove elevated ways from ground surfaces while retaining independent lower roads."""
import gzip
from shapely import STRtree, set_precision
import numpy as np
from PIL import Image
from affine import Affine
from rasterio.features import rasterize
from shapely import constrained_delaunay_triangles, get_parts, get_coordinates, polygons, union_all
from shapely.geometry import LineString
from bridge_layout import ROOT, CHANNEL, NORTH_PATH, features, read
from street_paving import PACK


def road_geometry(g,width):
    return g.buffer(width/2,quad_segs=4) if 'LineString' in g.geom_type else g


def repair():
    pku=features('data/campus.geojson')
    thu=features('art/tsinghua/campus.geojson')
    widths=read('data/road-widths.json')
    published={b['id'] for b in read('data/bridge-crossings.json') if b['owner']!='context'}
    old_path=next(g for i,p,g in pku if i==NORTH_PATH)
    # The last metre of the old approach and the oblique former road both fell
    # inside the bridge works. Use the model's actual outer stair endpoints.
    work=CHANNEL
    old_area=road_geometry(old_path,widths[NORTH_PATH][0])
    old_triangles=get_coordinates(get_parts(constrained_delaunay_triangles(old_area.segmentize(3.5)))).reshape(-1,4,2)[:,:3]
    def key(face):return tuple(sorted(map(tuple,face)))
    obsolete={key(face) for face in np.rint(old_triangles*16).astype('i2')}
    packed=ROOT/'art/3d/paving.bin.gz'
    tr=np.frombuffer(gzip.decompress(packed.read_bytes()),PACK)
    tr=tr[tr['slot']!=5]
    # Match the actual baked faces of this single approach. Cutting a circular
    # hole at its shared endpoint would bite into the independent main road.
    nearby=(abs(tr['coords'][:,0,0]/16+81)<5)&(abs(tr['coords'][:,0,1]/16+200)<8)
    keep=np.ones(len(tr),bool)
    for index in np.flatnonzero(nearby):
        if key(tr['coords'][index]) in obsolete:keep[index]=False
    tr=tr[keep]
    xy=tr['coords']/16
    west,north,east,south=work.bounds
    use=(xy[:,:,0].min(1)<=east)&(xy[:,:,0].max(1)>=west)&(xy[:,:,1].min(1)<=south)&(xy[:,:,1].max(1)>=north)
    kept=[tr[~use]]
    for face,points in zip(tr[use],xy[use]):
        poly=polygons(points)
        if not poly.is_valid or not poly.intersects(work):
            kept.append(np.array([face],PACK));continue
        pieces=get_parts(constrained_delaunay_triangles(poly.difference(work)))
        if len(pieces):
            rows=np.empty(len(pieces),PACK)
            rows['coords']=np.rint(get_coordinates(pieces).reshape(-1,4,2)[:,:3]*16)
            rows['slot']=face['slot'];kept.append(rows)
    packed.write_bytes(gzip.compress(np.concatenate(kept).tobytes(),mtime=0))
    for folder,source,regional in [('art/3d',pku,False),('art/tsinghua',thu,True)]:
        path=ROOT/folder/'geography.webp'
        rgba=np.array(Image.open(path))
        w,n,e,s=read(folder+'/geography.json')['bounds']
        transform=Affine((e-w)/rgba.shape[1],0,w,0,(s-n)/rgba.shape[0],n)
        def stamp(shapes):
            return rasterize(shapes,out_shape=rgba.shape[:2],transform=transform,dtype='uint8')
        old=[];lower=[];ground_ways=[]
        for i,t,g in source:
            if t['kind']!='road' or t.get('tunnel') in ('yes','building_passage'):continue
            hw=t.get('highway')
            if regional:
                try:width=float(t.get('width') or 0)
                except ValueError:width=0
                if not width:
                    try:width=float(t.get('lanes',''))*3.25+1
                    except ValueError:width={'motorway':13,'trunk':12,'primary':11,'secondary':9,'tertiary':7,'residential':5.5,'service':4.5,'cycleway':3,'steps':2.3,'footway':2,'path':1.8,'pedestrian':5}.get(hw,4)
                slot=1 if hw in ('motorway','trunk','primary','secondary','tertiary','unclassified','residential','service') else 3 if hw=='steps' else 2
            else:
                width,_,slot=widths.get(i,[2,'',2])
            area=road_geometry(g,width)
            if i in published or (not regional and i==NORTH_PATH):old.append((area,1))
            else:
                lower.append((area,slot));ground_ways.append((i,g,area))
        mask=stamp(old)>0
        if not regional:mask|=rgba[:,:,0]==5
        truth=stamp(sorted(lower,key=lambda item:-item[1]))
        rgba[:,:,0][mask]=truth[mask]
        if not regional:
            rgba[:,:,0][stamp([(work,1)])>0]=0
            rgba[:,:,1][stamp([(CHANNEL,1)])>0]=1
        # Rounded caps of a connected approach can meet in the middle of a
        # short span. Clip them flush at the abutment but preserve any road
        # passing independently below the bridge.
        lowers=[(i,g,area) for i,g,area in ground_ways]
        index=STRtree([a for _,_,a in lowers])
        edits=[]
        for b in read('data/bridge-crossings.json'):
            if b['owner']=='context' or ('thu' if regional else 'pku') not in b['regions']:continue
            line=LineString(b['points'])
            strip=line.buffer(b['width']/2,cap_style='flat',join_style='mitre')
            protected=[];caps=[]
            for j in index.query(strip,predicate='intersects'):
                _,axis,area=lowers[j]
                if axis.geom_type=='LineString' and any(
                    np.linalg.norm(np.array(a)-c)<.25 for a in [axis.coords[0],axis.coords[-1]] for c in [line.coords[0],line.coords[-1]]):
                    caps.append(area)
                else:protected.append(area)
            if caps:edits.append(strip.intersection(union_all(caps)).difference(union_all(protected)))
        cut=union_all(edits)
        if not cut.is_empty:
            rgba[:,:,0][stamp([(cut,1)])>0]=0
            meshfile=ROOT/folder/('street-mesh.bin.gz' if regional else 'paving.bin.gz')
            dtype=np.dtype([('coords','<i4',(3,2)),('slot','<i4')]) if regional else PACK
            scale=100 if regional else 16
            faces=np.frombuffer(gzip.decompress(meshfile.read_bytes()),dtype)
            shapes=polygons(faces['coords']/scale)
            ix=STRtree(shapes)
            remove=set();replacement=[]
            for geom in get_parts(set_precision(cut,1/scale)):
                if geom.geom_type!='Polygon':continue
                remove.update(ix.query(geom,predicate='intersects'))
            for j in sorted(remove):
                if not shapes[j].is_valid:continue
                triangles=get_parts(constrained_delaunay_triangles(set_precision(shapes[j],1/scale).difference(cut)))
                if not len(triangles):continue
                patch=np.empty(len(triangles),dtype)
                patch['coords']=np.rint(get_coordinates(triangles).reshape(-1,4,2)[:,:3]*scale)
                patch['slot']=faces[j]['slot'];replacement.append(patch)
            keep=np.ones(len(faces),bool);keep[list(remove)]=False
            meshfile.write_bytes(gzip.compress(np.concatenate([faces[keep],*replacement]).tobytes(),mtime=0))
        Image.fromarray(rgba).save(path,optimize=True)
    info=read('art/3d/geography.json')
    ht_path=ROOT/'art/3d/terrain.dat'
    ht=np.fromfile(ht_path,'<i2').reshape(info['rows'],-1)
    z,x=np.indices(ht.shape)
    x=x*info['step']+info['bounds'][0];z=z*info['step']+info['bounds'][1]
    west,north,east,south=CHANNEL.bounds
    ht[(x>=west)&(x<=east)&(z>=north)&(z<=south)]=round((info['lakeLevels']['relation/21716245']-info['datum'])*100)
    ht.tofile(ht_path)


if __name__=='__main__':repair()
