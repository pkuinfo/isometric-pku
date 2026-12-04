"""Prepare native-scale paved paths, lake edges and shared near-field trees."""
import json
from pathlib import Path

import numpy as np
import shapely
from shapely.geometry import Polygon
from bake import ROOT,local

def publish(base,fine):
    from orbit_assets import OUT,TRI,encode,write_gz
    scene=json.loads((ROOT/'art/scene.js').read_text().split('=',1)[1].strip().rstrip(';'))
    world=json.loads((ROOT/'art/detail/world.js').read_text().split('=',1)[1].strip().rstrip(';'))
    ox,oy=scene['screenOrigin']
    surface=[]; keys=[]
    def add(poly,slot):
        for geom in shapely.get_parts(shapely.make_valid(poly)):
            if geom.geom_type!='Polygon' or geom.is_empty:continue
            tri=shapely.constrained_delaunay_triangles(geom)
            for t in tri.geoms:
                surface.append(np.asarray(t.exterior.coords)[:3])
                keys.append(slot)
    for mat,b,rings in world['roads']:
        def inverse(ring):
            p=np.asarray(ring);a=(p[:,0]-ox)/(3*.7071067812);b=(p[:,1]-oy)/(3*.3535533906)
            return np.column_stack(((a+b)/2,(b-a)/2))
        add(Polygon(inverse(rings[0]),[inverse(r) for r in rings[1:]]),{'asphalt':1,'paving':2,'steps':3}[mat])
    for f in json.loads((ROOT/'data/campus.geojson').read_text())['features']:
        if f['properties']['kind']!='water':continue
        poly=local(f)
        for margin,slot in [(0,4),(1.1,5),(4,6),(10,7)]:
            add(poly.buffer(-margin,quad_segs=3),slot)
    # Store planar world positions in centimetres as signed 32-bit coordinates.
    n=len(keys); buf=np.zeros((n,7),dtype='<i4')
    buf[:,:6]=np.rint(np.array(surface).reshape(-1,6)*100);buf[:,6]=keys
    write_gz(OUT/'paths.bin.gz',buf.tobytes())
    props=json.loads((ROOT/'data/voxel-index.json').read_text())['props']; records={}; payload=bytearray()
    for name in props:
        if name in ('east-gate','cycle-shelter','person','bench'):continue
        src=(fine/(name+'.tri')) if 'garden' in name else (base/('prop-'+name+'.tri'))
        tri=np.fromfile(src,dtype=TRI)
        packed=encode(tri,np.zeros(3),.085,6500)
        records[name]={'offset':len(payload),'count':len(packed)}
        payload.extend(packed.tobytes())
    write_gz(OUT/'trees.bin.gz',payload);(OUT/'trees.json').write_text(json.dumps(records,separators=(',',':')))
if __name__=='__main__':
    import sys
    publish(*map(Path,sys.argv[1:]))
