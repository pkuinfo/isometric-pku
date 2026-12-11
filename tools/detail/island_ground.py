"""Lift dry land enclosed by a levelled lake above its water: 湖心岛 in 未名湖.

geography.py levels every lake interior to its median height, but the island inside 未名湖 is
not part of the lake polygon and kept the campus TIN's lake-bed value (−2.23 m local, 1.1 m
*below* the water at −1.13 m). The PKU-3D models standing on it (鲁斯亭 way/272349096, the
北京大学星 and 百年纪念 stones) are anchored to the upstream island pad, 4.65 m above that value
(+2.42 m local, 3.55 m above the water), so they floated 4.65 m over the drawn ground.

Rule: a connected patch of dry ground next to a lake and below its surface is an island. It is
graded from FREEBOARD above the water at its outermost grid points (the stone revetment) up to
the level its largest model stands on (the upstream pad) SHORE metres further in. Ground is only
ever raised; the largest model keeps a level pad PAD metres beyond its box. Models on the island are then re-anchored to the lowest ground under their
footprint (island_models), so the small stones at its tip stand on the bank instead of the pad.

`raise_islands` is shared with geography.py; run this file to apply the rule to the committed
terrain, then regenerate terrain-delta.dat with first_frame.py.
"""
import json

import numpy as np
from scipy import ndimage
from shapely import contains_xy

from bake import ROOT, local

SHORE = 8.0      # metres from the island's edge to its full level
PAD = 2.0        # level pad margin around the island's largest model
FREEBOARD = .6   # island edge above the water


def raise_islands(h, x, z, lakes, models, step):
    """h: local heights (m) on grid points x, z. lakes: [(polygon, level)] levelled lakes.
    models: [(x0, z0, x1, z1, base)] anchored model footprints. Returns [(level, base, cells)]."""
    wet = np.zeros(h.shape, bool)
    level = np.full(h.shape, np.nan)
    for poly, lake in lakes:
        inside = contains_xy(poly, x, z)
        wet |= inside
        level[inside] = lake
    if not wet.any():
        return []
    dist, (iz, ix) = ndimage.distance_transform_edt(np.isnan(level), return_indices=True)
    near = level[iz, ix]
    low = ~wet & (dist * step <= 40) & (h < near - .2)
    labels, count = ndimage.label(low)
    done = []
    for k in range(1, count + 1):
        cells = labels == k
        # Ignore isolated grid points (interpolation dips along banks).
        if cells.sum() < 8:
            continue
        water = float(np.median(near[cells]))
        # The island is everything dry that is enclosed with it: grow over neighbouring dry points
        # still below the water
        # (strictly below it: a bridge channel graded to the water level does not join the bank).
        island = ndimage.binary_propagation(cells, mask=~wet & (h < water - .01))
        standing = [((x1 - x0) * (z1 - z0), b, (x0, z0, x1, z1)) for x0, z0, x1, z1, b in models if b > water + FREEBOARD
                    and island[np.clip(round(((z0 + z1) / 2 - z[0, 0]) / step), 0, h.shape[0] - 1),
                               np.clip(round(((x0 + x1) / 2 - x[0, 0]) / step), 0, h.shape[1] - 1)]]
        # The largest model on the island (its building) carries the upstream pad level.
        edge = water + FREEBOARD
        top = max(max(standing)[1] if standing else edge, edge)
        # Distance from the island's own outline: its outermost points are one grid step in.
        t = np.clip(ndimage.distance_transform_edt(island)[island] * step / SHORE - step / SHORE, 0, 1)
        target = edge + (top - edge) * t * t * (3 - 2 * t)
        h[island] = np.maximum(h[island], target)
        if standing:
            # Its building keeps a level pad (as geography.py keeps building pads rigid).
            x0, z0, x1, z1 = max(standing)[2]
            pad = island & (x >= x0 - PAD) & (x <= x1 + PAD) & (z >= z0 - PAD) & (z <= z1 + PAD)
            h[pad] = np.maximum(h[pad], top)
        done.append((round(water, 2), round(top, 2), int(island.sum()), island))
    return done


def sampler(h, west, north, step):
    """Terrain height at a world point, on the same triangle split as orbit-geography.js height()."""
    rows, cols = h.shape
    def height(px, pz):
        u = min(max((px - west) / step, 0), cols - 1.00001)
        v = min(max((pz - north) / step, 0), rows - 1.00001)
        i, j = int(u), int(v)
        a, b = u - i, v - j
        if a + b <= 1:
            return h[j, i] + (h[j, i + 1] - h[j, i]) * a + (h[j + 1, i] - h[j, i]) * b
        return h[j + 1, i + 1] + (h[j + 1, i] - h[j + 1, i + 1]) * (1 - a) + (h[j, i + 1] - h[j + 1, i + 1]) * (1 - b)
    return height


def island_models(height, islands, catalog, offsets, west, north, step):
    """Re-anchor models standing on a raised island to the lowest ground under their footprint
    (the inner quarter points: an octagonal plinth leaves its box corners empty). Returns {id: new offset} for the models it moved."""
    moved = {}
    for m in catalog['models']:
        if m['id'] not in offsets:
            continue
        x0, y0, z0, x1, _, z1 = m['bounds']
        i = int(round(((x0 + x1) / 2 - west) / step))
        j = int(round(((z0 + z1) / 2 - north) / step))
        if not any(0 <= j < mask.shape[0] and 0 <= i < mask.shape[1] and mask[j, i] for *_, mask in islands):
            continue
        ground = min(height(x0 + (x1 - x0) * u, z0 + (z1 - z0) * v) for u in (.25, .5, .75) for v in (.25, .5, .75))
        offset = round(float(ground) - y0, 2)
        if offset != offsets[m['id']]:
            moved[m['id']] = offset
    return moved


def apply():
    info = json.loads((ROOT / 'art/3d/geography.json').read_bytes())
    path = ROOT / 'art/3d/terrain.dat'
    cm = np.fromfile(path, '<i2').reshape(info['rows'], info['cols'])
    h = cm / 100
    z, x = np.indices(h.shape)
    x = x * info['step'] + info['bounds'][0]
    z = z * info['step'] + info['bounds'][1]
    features = json.loads((ROOT / 'data/campus.geojson').read_bytes())['features']
    lakes = [(local(f), info['lakeLevels'][f['id']] - info['datum']) for f in features
             if f['properties'].get('kind') == 'water' and f['id'] in info['lakeLevels']]
    catalog = json.loads((ROOT / 'art/3d/catalog.json').read_bytes())
    models = [(*m['bounds'][0:1], m['bounds'][2], m['bounds'][3], m['bounds'][5],
               m['bounds'][1] + info['offsets'][m['id']]) for m in catalog['models'] if m['id'] in info['offsets']]
    done = raise_islands(h, x, z, lakes, models, info['step'])
    h = np.rint(h * 100) / 100
    path.write_bytes(np.rint(h * 100).astype('<i2').tobytes())
    print('islands (water, level, grid points):', [d[:3] for d in done])
    moved = island_models(sampler(h, x[0, 0], z[0, 0], info['step']), done, catalog, info['offsets'],
                          x[0, 0], z[0, 0], info['step'])
    print('re-anchored', {k: (info['offsets'][k], v) for k, v in moved.items()})
    if moved:
        # Rewrite only the changed offsets, keeping the file's own formatting.
        text = (ROOT / 'art/3d/geography.json').read_text()
        for ident, value in moved.items():
            old = f'"{ident}":{info["offsets"][ident]}'
            assert text.count(old) == 1, old
            text = text.replace(old, f'"{ident}":{value}')
        (ROOT / 'art/3d/geography.json').write_text(text)


if __name__ == '__main__':
    apply()
