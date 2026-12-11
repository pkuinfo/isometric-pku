"""Building pads: take the building humps out of the regional terrain.

The regional terrain (ground.py) is a surface model filtered to 12 m nodes, so every large roof
left a smooth hump: 7-9 m over 艺术博物馆 / 美术学院 (relation/19719020), 5 m over 六教. The
models stand at the terrain under their origin, i.e. on the hump's crest, and their walls hung
up to 8.8 m over its flanks (grounding audit r96).

Rule: ground near a building (nodes within REACH of a footprint, and water) is the bare earth
around it: a harmonic fill from the open nodes outside that reach. A node takes the fill where
the fill is lower (humps go, real hollows stay). Water is left as it is, and the PKU rectangle
(drawn from the PKU grid) and its blend seam are untouched.

ground.py calls pad() before writing terrain.dat; run directly, it pads the published
art/tsinghua/terrain.dat in place (idempotent: a padded grid has no humps left to remove).
Then: python3 tools/detail/model_ground.py && python3 tools/detail/first_frame.py --skip-mesh.
"""
import json
import math
import sys
from pathlib import Path

import numpy as np
from scipy import ndimage as nd
from scipy.sparse import lil_matrix
from scipy.sparse.linalg import spsolve
import shapely
from shapely.geometry import Point, shape
from shapely import affinity

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'art/tsinghua'
WORLD = [85403.82, 0, 0, -111034.48, -116.304 * 85403.82, 39.992 * 111034.48]
REACH = 36      # m: a roof's hump spreads this far past its walls (7-node percentile, σ 17 m blur)
BANK = .5       # m: least height of a bank over the water level next to it
FINE = 3        # m: raster for footprint distances


def node_grid(info):
    w, n, _, _ = info['bounds']
    jj, ii = np.indices((info['rows'], info['cols']))
    return w + ii * info['step'], n + jj * info['step']


def pad(heights, info, buildings, waters, pku_bounds):
    """heights: (rows, cols) metres; buildings / waters: shapely polygons in map metres."""
    x, z = node_grid(info)
    w, n, e, s = info['bounds']
    # Footprint distance on a FINE raster, read at the nodes.
    fx = np.arange(w, e + FINE, FINE)
    fz = np.arange(n, s + FINE, FINE)
    FX, FZ = np.meshgrid(fx, fz)
    union = shapely.union_all(buildings)
    shapely.prepare(union)
    inside = shapely.contains_xy(union, FX, FZ)
    # Footprints smaller than a raster cell still count.
    for b in buildings:
        c = b.representative_point()
        inside[int(round((c.y - n) / FINE)), int(round((c.x - w) / FINE))] = True
    dist = nd.distance_transform_edt(~inside) * FINE
    near = dist[np.rint((z - n) / FINE).astype(int), np.rint((x - w) / FINE).astype(int)] <= REACH
    wet = np.zeros_like(near)
    if waters:
        water = shapely.union_all(waters)
        shapely.prepare(water)
        wet = shapely.contains_xy(water, x, z)
    # PKU rectangle and the 38 m blend seam ground.py lays along it stay as they are.
    pw, pn, pe, ps = pku_bounds
    seam = np.hypot(np.maximum(np.maximum(pw - x, 0), x - pe), np.maximum(np.maximum(pn - z, 0), z - ps)) < 120
    unknown = (near | wet) & ~seam
    unknown[0, :] = unknown[-1, :] = unknown[:, 0] = unknown[:, -1] = False
    fill = harmonic(heights, unknown)
    out = heights.copy()
    take = unknown & ~wet & (fill < heights)
    out[take] = fill[take]
    # Banks stay above the water beside them (the lakes are levelled in ground.py).
    if wet.any():
        gap, (wj, wi) = nd.distance_transform_edt(~wet, return_indices=True)
        floor = np.minimum(heights, h_at(heights, wj, wi) + BANK)
        bank = ~wet & (gap * info['step'] <= 36)
        out[bank] = np.maximum(out[bank], floor[bank])
    return out


def h_at(h, j, i):
    return h[j, i]


def harmonic(h, unknown):
    """Solve the discrete Laplace equation on `unknown` nodes, the rest fixed."""
    rows, cols = h.shape
    idx = -np.ones(h.shape, int)
    jj, ii = np.nonzero(unknown)
    idx[jj, ii] = np.arange(len(jj))
    A = lil_matrix((len(jj), len(jj)))
    b = np.zeros(len(jj))
    for k, (j, i) in enumerate(zip(jj, ii)):
        A[k, k] = 4
        for dj, di in ((-1, 0), (1, 0), (0, -1), (0, 1)):
            q = idx[j + dj, i + di]
            if q >= 0:
                A[k, q] = -1
            else:
                b[k] += h[j + dj, i + di]
    out = h.copy()
    out[jj, ii] = spsolve(A.tocsr(), b)
    return out


def local(feature):
    return affinity.affine_transform(shape(feature['geometry']), WORLD)


def main():
    info = json.loads((OUT / 'geography.json').read_bytes())
    h = np.fromfile(OUT / 'terrain.dat', '<i2').reshape(info['rows'], info['cols']) / 100
    features = json.loads((OUT / 'campus.geojson').read_bytes())['features']
    buildings = [local(f) for f in features if f['properties'].get('kind') == 'building']
    waters = [local(f) for f in features if f['properties'].get('kind') == 'water']
    pku = json.loads((ROOT / 'art/3d/geography.json').read_bytes())['bounds']
    out = pad(h, info, [b for b in buildings if b.is_valid and b.area > 0], [w for w in waters if w.is_valid], pku)
    change = out - h
    print(f'pads: {np.count_nonzero(change < -.01)} nodes lowered, max {-change.min():.2f} m')
    np.rint(out * 100).astype('<i2').tofile(OUT / 'terrain.dat')
    # Contour labels on the new heights (ground.py's rule; the campus extent tested per raster cell).
    extent = next(local(f) for f in features if f['properties'].get('kind') == 'extent')
    info['labels'] = labels(np.rint(out * 100) / 100, info, extent)
    text = (OUT / 'geography.json').read_text()
    start = text.index('"labels":')
    end = text.index(']]', start) + 2
    (OUT / 'geography.json').write_text(text[:start] + '"labels":' + json.dumps(info['labels'], separators=(',', ':')) + text[end:])


def labels(heights, info, extent, pix=1.5):
    w, n, _, _ = info['bounds']
    step, rows, cols = info['step'], info['rows'], info['cols']
    out = []
    for j in range(12, rows - 12, 18):
        for i in range(12, cols - 12, 18):
            xx, zz = w + i * step, n + j * step
            cx, cz = w + (int((xx - w) / pix) + .5) * pix, n + (int((zz - n) / pix) + .5) * pix
            if not extent.contains(Point(cx, cz)):
                continue
            y0, y1 = heights[j, i] + info['datum'], heights[j, i + 1] + info['datum']
            for level in range(math.ceil(min(y0, y1)), math.floor(max(y0, y1)) + 1):
                if y1 != y0:
                    out.append([round(float(xx + (level - y0) * step / (y1 - y0)), 2), zz, level])
    return out


if __name__ == '__main__':
    sys.exit(main())
