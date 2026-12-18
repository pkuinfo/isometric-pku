"""Hand edit of art/tsinghua/geography.webp and street-mesh.bin.gz: 主楼's front plaza is paving (PUNCHLIST Y1).

ground.py stamps every OSM highway into the 1.5 m class raster's R channel (1 = carriageway), so
清华路 (way/993282842) and the service arc in front of 主楼 (way/83690611) came out as asphalt bands
across the plaza. Esri World Imagery (2026-01) shows one gridded stone plaza from the building's
front (z ≈ -921) to the lawn's north path (z ≈ -859.5), x 1869 … 1956.5, with the two tree clumps
at its north corners and asphalt only on the roads beside it. The raster cannot be rebuilt on a
machine without the SinoLC / canopy / DEM base data, so this tool repaints just that rectangle:

- R 1 (carriageway) → 2 (pedestrian paving),
- cells with no class at all (R, G, B = 0) → R 2, so the paving reaches the building.

Green (B), water (G), the steps (R 3) and A (intensity) are untouched.

The close-range pavement mesh (art/tsinghua/street-mesh.bin.gz, 7 int32 per triangle: three x, z
pairs in cm and a kind) draws the same carriageways as asphalt triangles; it cannot be rebuilt here
either (carriageway.py needs the orthophoto cache). Triangles of kind 1 (carriageway) whose centroid
is inside the rectangle become kind 2 (paving). The plaza has no lane paint (kinds 4–7).

Idempotent. Re-run after any ground.py / streets.py rebuild until they know the plaza themselves,
then run tools/detail/first_frame.py --skip-mesh and tools/build-ui.mjs.

Usage: python3 tools/tsinghua/main_forecourt_paving.py
"""
import gzip
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
RASTER = ROOT / 'art/tsinghua/geography.webp'
MESH = ROOT / 'art/tsinghua/street-mesh.bin.gz'
WEST, NORTH, CELL = -1704, -3168, 1.5          # geography.json bounds, ground.py PIX
X0, X1, Z0, Z1 = 1869.0, 1956.5, -921.0, -859.5  # plaza, local metres (World Imagery)


def main():
    pixels = np.array(Image.open(RASTER))
    c0, c1 = round((X0 - WEST) / CELL), round((X1 - WEST) / CELL)
    r0, r1 = round((Z0 - NORTH) / CELL), round((Z1 - NORTH) / CELL)
    cell = pixels[r0:r1, c0:c1]
    road = cell[..., 0] == 1
    bare = (cell[..., 0] == 0) & (cell[..., 1] == 0) & (cell[..., 2] == 0)
    cell[..., 0][road | bare] = 2
    Image.fromarray(pixels).save(RASTER, lossless=True, quality=100, method=6, exact=True)
    print('carriageway cells repaved:', int(road.sum()), ' bare cells paved:', int(bare.sum()))

    packed = np.frombuffer(gzip.decompress(MESH.read_bytes()), dtype='<i4').reshape(-1, 7).copy()
    cx, cz = packed[:, 0:6:2].mean(1) / 100, packed[:, 1:6:2].mean(1) / 100
    lanes = (packed[:, 6] == 1) & (cx > X0) & (cx < X1) & (cz > Z0) & (cz < Z1)
    packed[lanes, 6] = 2
    if lanes.any():
        with MESH.open('wb') as f, gzip.GzipFile(fileobj=f, mode='wb', compresslevel=9, mtime=0) as z:
            z.write(packed.tobytes())
    print('carriageway triangles repaved:', int(lanes.sum()))


if __name__ == '__main__':
    main()
