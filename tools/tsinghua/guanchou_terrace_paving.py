"""Hand edit of art/tsinghua/geography.webp and street-mesh.bin.gz: 观畴园's south terrace (PUNCHLIST Y8 a).

Esri World Imagery (four dates, 2025–2026) shows an open paved terrace along the whole south wall, its south
edge bowed out in the middle, with a path from the middle into the yard and a ramp running south at each end.
The map has only a footway along the wall (way/1178530405) and two short ways at the ends (way/1178530403,
way/1178530404, tagged steps). No source gives the terrace's height, so it is pale paving on the ground.

Outline: read off the 0.23 m/px image and moved 1 m west and 2.6 m south onto the map frame (the image's two
end ramps against the two mapped ways); ± 0.7 m. The two layers are those of main_forecourt_paving.py:
class raster R = 2 (paving) and paving triangles (kind 2) in the close-range mesh; triangles of the mapped
steps inside the ramps become paving, as the images show plain ramps.

Idempotent. Re-run after any ground.py / streets.py rebuild, then tools/detail/first_frame.py --skip-mesh and
tools/build-ui.mjs.

Usage: python3 tools/tsinghua/guanchou_terrace_paving.py
"""
import gzip
from pathlib import Path

import numpy as np
from PIL import Image
from shapely import constrained_delaunay_triangles, contains_xy, union_all
from shapely.geometry import Polygon

ROOT = Path(__file__).resolve().parents[2]
RASTER = ROOT / 'art/tsinghua/geography.webp'
MESH = ROOT / 'art/tsinghua/street-mesh.bin.gz'
WEST, NORTH, CELL = -1704, -3168, 1.5          # geography.json bounds, ground.py PIX

# South wall of the footprint (way/33432033), then the bowed edge from east to west.
TERRACE = Polygon([(1005.8, -1478.9), (1066.0, -1482.9), (1066.0, -1478.0), (1060.4, -1477.5), (1055.8, -1476.7),
                   (1047.6, -1476.3), (1040.4, -1474.8), (1034.7, -1474.3), (1026.5, -1474.7), (1019.5, -1473.8),
                   (1012.6, -1473.8), (1008.0, -1473.6)])
RAMPS = [Polygon([(1008.0, -1476.5), (1011.6, -1476.5), (1011.6, -1465.9), (1008.0, -1465.9)]),
         Polygon([(1062.2, -1480.0), (1065.8, -1480.0), (1065.8, -1469.6), (1062.2, -1469.6)])]
PATH = Polygon([(1034.2, -1475.2), (1040.0, -1475.4), (1040.0, -1467.4), (1034.2, -1467.8)])


def pave(packed, area):
    """The mesh with the terrace paved. Everything is found by position, never by index, so any version of
    the mesh works; paving already inside the area (mapped or from an earlier run) is replaced, not added to."""
    packed = packed.copy()
    x, z = packed[:, 0:6:2] / 100, packed[:, 1:6:2] / 100
    packed[(packed[:, 6] == 3) & contains_xy(union_all(RAMPS).buffer(1.2), x.mean(1), z.mean(1)), 6] = 2
    inside = contains_xy(area.buffer(.03), x.ravel(), z.ravel()).reshape(-1, 3).all(1)
    # Low-priority paths go first in the mesh (streets.py).
    new = [[round(v * 100) for p in list(t.exterior.coords)[:3] for v in p] + [2]
           for g in ([area] if area.geom_type == 'Polygon' else area.geoms)
           for t in constrained_delaunay_triangles(g.segmentize(7)).geoms]
    return np.concatenate([np.array(new, dtype='<i4'), packed[~(inside & (packed[:, 6] == 2))]])


def main():
    area = union_all([TERRACE, PATH, *RAMPS])
    pixels = np.array(Image.open(RASTER))
    x0, z0, x1, z1 = area.bounds
    c0, c1 = int((x0 - WEST) / CELL), int((x1 - WEST) / CELL) + 1
    r0, r1 = int((z0 - NORTH) / CELL), int((z1 - NORTH) / CELL) + 1
    cx, cz = np.meshgrid(WEST + (np.arange(c0, c1) + .5) * CELL, NORTH + (np.arange(r0, r1) + .5) * CELL)
    cell = pixels[r0:r1, c0:c1]
    paved = contains_xy(area, cx, cz) & (cell[..., 0] != 2)
    cell[..., 0][paved] = 2
    cell[..., 2][paved] = 0
    if paved.any():
        Image.fromarray(pixels).save(RASTER, lossless=True, quality=100, method=6, exact=True)
    print('cells paved:', int(paved.sum()))

    old = np.frombuffer(gzip.decompress(MESH.read_bytes()), dtype='<i4').reshape(-1, 7)
    out = pave(old, area)
    if not np.array_equal(out, old):
        with MESH.open('wb') as f, gzip.GzipFile(fileobj=f, mode='wb', compresslevel=9, mtime=0) as g:
            g.write(out.tobytes())
    print('pavement triangles:', len(old), '->', len(out))


if __name__ == '__main__':
    main()
