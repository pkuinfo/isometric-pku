"""Ground every catalog model on the lowest terrain under its walls.

A model stood at the terrain under its origin (Tsinghua) or at its upstream pad (PKU). On a slope
the downhill walls then hung over the ground: the grounding audit (r96) found ~450 Tsinghua models
and some PKU ones with a gap > 0.15 m under part of their walls. A real building on a slope has
its ground floor at the lowest ground along its walls and the slope rises against the uphill
walls, so:

- the wall feet are the bottom edges of the detail mesh's wall triangles (two corners at the
  model's base, the third above it), sampled every metre;
- Tsinghua: base = the lowest terrain along them (offset written for every model);
- PKU: the curated upstream pads stay unless a wall foot would hang more than GAP over the
  ground; such models are lowered to the lowest terrain along their walls, unless that buries
  more than half their height (small stones on a steep bank keep their pad).

Under a levelled lake the walls meet the water surface, not the lake bed.

Terrain heights use the renderer's triangle split (island_ground.sampler). Writes the offsets into
<campus>/geography.json; tests/grounding.test.mjs checks the result against terrain-delta.dat.

Usage: python3 tools/detail/model_ground.py   (after building_pads.py / geography.py)
"""
import gzip
import json
import re
import sys
from pathlib import Path

import numpy as np
import shapely
from shapely import affinity
from shapely.geometry import shape

sys.path.insert(0, str(Path(__file__).parent))
from island_ground import sampler  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
GAP = .15
WORLD = [85403.82, 0, 0, -111034.48, -116.304 * 85403.82, 39.992 * 111034.48]


def wall_feet(folder, model):
    """World (x, z) points along the bottom edges of the model's walls and its local base y."""
    raw = gzip.decompress((ROOT / folder / 'models' / (model['file'] + '.bin.gz')).read_bytes())
    n = len(raw) // 22
    rec = np.frombuffer(raw[:n * 22], np.uint8).reshape(n, 22)
    xyz = rec[:, :18].copy().view('<i2').reshape(n, 3, 3).astype(float) / 64
    xyz += np.array(model['origin'])
    y = xyz[:, :, 1]
    base = y.min()
    low = np.abs(y - base) < .05
    walls = (low.sum(1) == 2) & (y.max(1) > base + .3)
    points = []
    for tri, lw in zip(xyz[walls], low[walls]):
        a, b = tri[lw]
        length = np.hypot(b[0] - a[0], b[2] - a[2])
        for t in np.linspace(0, 1, max(2, int(length) + 2)):
            points.append((a[0] + (b[0] - a[0]) * t, a[2] + (b[2] - a[2]) * t))
    if not points:   # no walls (a slab, a flat sign): its base outline
        flat = xyz[low.all(1)].reshape(-1, 3)
        points = [(p[0], p[2]) for p in flat] or [(model['origin'][0], model['origin'][2])]
    return np.array(points), base


def water(folder, info):
    """(polygon, local water level) of each levelled lake."""
    source = ROOT / ('data/campus.geojson' if folder == 'art/3d' else folder + '/campus.geojson')
    out = []
    for f in json.loads(source.read_bytes())['features']:
        if f['id'] in info.get('lakeLevels', {}):
            g = affinity.affine_transform(shape(f['geometry']), WORLD)
            shapely.prepare(g)
            out.append((g, info['lakeLevels'][f['id']] - info['datum']))
    return out


def ground(folder, lower_only):
    path = ROOT / folder / 'geography.json'
    info = json.loads(path.read_bytes())
    h = np.fromfile(ROOT / folder / 'terrain.dat', '<i2').reshape(info['rows'], info['cols']) / 100
    height = sampler(h, info['bounds'][0], info['bounds'][1], info['step'])
    catalog = json.loads((ROOT / folder / 'catalog.json').read_bytes())
    offsets = dict(info['offsets'])
    moved = {}
    lakes = water(folder, info)
    for m in catalog['models']:
        feet, base = wall_feet(folder, m)
        ground = np.array([height(x, z) for x, z in feet])
        for lake, level in lakes:   # under a lake the water surface is what the walls meet
            inside = shapely.contains_xy(lake, feet[:, 0], feet[:, 1])
            ground[inside] = np.maximum(ground[inside], level)
        lowest = ground.min()
        current = offsets.get(m['id'], height(m['origin'][0], m['origin'][2]))
        # base is the mesh's base with origin[1] as stored (no offset yet): offset = target - base.
        target = round(float(lowest - base), 2)
        if lower_only and current - target <= GAP:
            continue
        # A prop on a bank steeper than itself (the 湖心岛 tip stones) would vanish into it.
        if lower_only and current - target > (m['bounds'][4] - m['bounds'][1]) / 2:
            continue
        if offsets.get(m['id']) != target:
            moved[m['id']] = (offsets.get(m['id']), target)
        offsets[m['id']] = target
    text = path.read_text()
    blob = json.dumps(offsets, separators=(',', ':'))
    text, count = re.subn(r'"offsets":\{[^{}]*\}', lambda _: '"offsets":' + blob, text, count=1)
    assert count == 1
    path.write_text(text)
    return moved


def main():
    for folder, lower_only in (('art/tsinghua', False), ('art/3d', True)):
        moved = ground(folder, lower_only)
        drops = sorted(((old if old is not None else 0) - new, k) for k, (old, new) in moved.items() if old is not None)
        print(folder, len(moved), 'offsets set; largest drops', [(k, round(d, 2)) for d, k in drops[-6:]])


if __name__ == '__main__':
    main()
