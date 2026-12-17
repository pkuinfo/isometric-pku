"""Hand edit of art/tsinghua/geography.webp: remove one service-way stripe (PUNCHLIST X5).

ground.py stamps every OSM highway into the 1.5 m class raster's R channel (1 = carriageway).
OSM way/1149696622 (highway=service, no other tags; the ramp to the underground car park of
东升大厦 at 成府路 / 中关村东路) came out as a 3-cell asphalt stripe across the plaza, where the
imagery shows plain paving. The raster cannot be rebuilt on a machine without the SinoLC / canopy /
DEM base data, so this tool repaints just that stripe to the cells beside it (plaza = 0, or the
footway class 2 where the stripe cut a footway), from the way's own geometry:

- cells with R == 1 within REACH m of the way's centre line (nodes below, OSM 2023-02-26, v1),
- north of the east–west lane it joins (z < JOIN), so that lane keeps its full width.

G, B (water, green) and A (intensity) are untouched. Idempotent. Re-run after any ground.py
rebuild until ground.py itself skips the way, then run tools/detail/first_frame.py --skip-mesh.

Usage: python3 tools/tsinghua/drop_service_stripe.py
"""
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
RASTER = ROOT / 'art/tsinghua/geography.webp'
WEST, NORTH, CELL = -1704, -3168, 1.5          # geography.json bounds, ground.py PIX
DX, DZ = 85403.82, 111034.48                   # features.py xy()
WAY = [(116.3282918, 39.9915074), (116.3282536, 39.9915901), (116.3282187, 39.9916478),
       (116.3281491, 39.9917845), (116.3280613, 39.9918310)]   # way/1149696622, south → north
REACH = 4.0    # m from the centre line: the 4.5 m stripe plus one cell of rasterising slack
JOIN = 51.0    # m: north edge of the lane the way meets (row 2146)


def main():
    pixels = np.array(Image.open(RASTER))
    line = np.array([((lon - 116.304) * DX, (39.992 - lat) * DZ) for lon, lat in WAY])
    lo, hi = line.min(0) - REACH, line.max(0) + REACH
    c0, c1 = int((lo[0] - WEST) // CELL), int((hi[0] - WEST) // CELL) + 1
    r0, r1 = int((lo[1] - NORTH) // CELL), int((hi[1] - NORTH) // CELL) + 1
    cols, rows = np.meshgrid(np.arange(c0, c1), np.arange(r0, r1))
    x, z = WEST + (cols + .5) * CELL, NORTH + (rows + .5) * CELL
    near = np.zeros(x.shape, bool)
    for (ax, az), (bx, bz) in zip(line[:-1], line[1:]):
        t = np.clip(((x - ax) * (bx - ax) + (z - az) * (bz - az)) / ((bx - ax) ** 2 + (bz - az) ** 2), 0, 1)
        near |= np.hypot(x - ax - t * (bx - ax), z - az - t * (bz - az)) <= REACH
    red = pixels[r0:r1, c0:c1, 0]
    stripe = near & (red == 1) & (z < JOIN)
    for j in np.unique(np.nonzero(stripe)[0]):
        run = np.nonzero(stripe[j])[0]
        left, right = run.min() - 1, run.max() + 1
        beside = {int(red[j, left]) if left >= 0 else 0, int(red[j, right]) if right < red.shape[1] else 0}
        red[j, run] = 2 if beside == {2} else 0
    Image.fromarray(pixels).save(RASTER, lossless=True, quality=100, method=6, exact=True)
    print('cells repainted:', int(stripe.sum()))


if __name__ == '__main__':
    main()
