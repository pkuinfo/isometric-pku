"""Preserve road edges as triangulated metric polygons for close views."""
import gzip
import numpy as np
from shapely import constrained_delaunay_triangles, get_parts, get_coordinates, make_valid
PACK=np.dtype([('coords','<i2',(3,2)),('slot','<u2')])
def export_paving(roads,out):
    pieces=[]
    for g,slot in roads:
        if g.is_empty:continue
        # Subdivide long boundaries so the triangles follow the underlying relief.
        triangulated=constrained_delaunay_triangles(make_valid(g).segmentize(3.5))
        parts=get_parts(triangulated)
        if not len(parts):continue
        xy=get_coordinates(parts).reshape(-1,4,2)[:,:3]
        data=np.empty(len(xy),PACK);data['coords']=np.rint(xy*16).astype('<i2');data['slot']=slot
        pieces.append(data)
    (out/'paving.bin.gz').write_bytes(gzip.compress(np.concatenate(pieces).tobytes(),compresslevel=6,mtime=0))
