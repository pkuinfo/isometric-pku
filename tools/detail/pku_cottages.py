"""Hipped tile roofs with eaves for PKU's flat-topped footprint reconstructions of historic villas.

    python3 tools/detail/pku_cottages.py

For every id in data/pku-cottages.json (a footprint reconstruction, flat-roofed box in the
published near model and overview), the walls of the near model and of its overview mesh are cut at
the eave and the roof of tools/tsinghua/architecture.Mesh.hipped (30 degrees, 0.5 m overhang, soffit)
is put on top: ridge at the published peak, eave = peak - pitch x run (at least two storeys, 6.2 m),
the Tsinghua cottages' roof. Slopes are grey 筒瓦 (swatch 4), the ridge strip flat tile (6),
the soffit the model's dominant wall colour x 0.7. The roof colour is the list's roofSample
(data/pku-cottages.json, applied by building_tones.mjs). Idempotent: a model whose near file already
has sloped roof faces is skipped. Rewrites art/3d/models/<file>.bin.gz, campus.bin.gz and the
catalog rows (bounds, offsets, counts). Then re-run, in this order:
    python3 tools/detail/appearance_faces.py --folder art/3d
    bun tools/detail/roof_glass.mjs && bun tools/detail/building_tones.mjs
    python3 tools/detail/first_frame.py   (needs meshoptimizer for overview_simplify.mjs)
"""
import collections
import gzip
import hashlib
import json
import math
import sys
from pathlib import Path

import numpy as np
from shapely import affinity
from shapely.geometry import shape
from shapely.geometry.polygon import orient

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools/tsinghua'))
sys.path.insert(0, str(ROOT / 'tools/detail'))
from architecture import COTTAGE_PITCH, Mesh, hip_depth  # noqa: E402
from features import family  # noqa: E402
from overview_pack import read_overview, write_overview  # noqa: E402

OUT = ROOT / 'art/3d'
REC = np.dtype([('xyz', '<i2', (3, 3)), ('paint', 'u1', 4)])
WORLD = [85403.82, 0, 0, -111034.48, -116.304 * 85403.82, 39.992 * 111034.48]   # bake.local
TILE = (126, 124, 116)   # neutral grey; building_tones.mjs scales it to the estate's roof sample


def clip(rec, origin, eave):
    """Triangles cut to y <= eave (world metres), as float corner arrays with their paint."""
    p = rec['xyz'].astype(float) / 64 + origin
    out = []
    for tri, paint in zip(p, rec['paint']):
        if tri[:, 1].max() <= eave + 1e-4:
            out.append((tri, paint)); continue
        poly = []
        for i in range(3):
            u, v = tri[i], tri[(i + 1) % 3]
            if u[1] <= eave: poly.append(u)
            if (u[1] <= eave) != (v[1] <= eave):
                f = (eave - u[1]) / (v[1] - u[1]); poly.append(u + f * (v - u))
        for k in range(1, len(poly) - 1):
            t = np.array([poly[0], poly[k], poly[k + 1]])
            if np.linalg.norm(np.cross(t[1] - t[0], t[2] - t[0])) > 1e-6: out.append((t, paint))
    return out


def rebuild(rec, origin, geom, eave, peak, wall):
    tris = clip(rec, origin, eave)
    m = Mesh(); m.hipped(geom, eave, peak, TILE, wall)
    # Slopes and soffits as drawn; the ridge lid (swatch 6) keeps tile.
    m.tints = [(*c[:3], 13 if c[3] == 2 else c[3]) for c in m.tints]
    # Wind every slope to face up and every soffit down (the near decode lights by winding).
    for i, (a, b, c) in enumerate(m.tris):
        ny = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2])
        if (ny < 0) == (m.tints[i][3] != 13): m.tris[i] = (a, c, b)
    xyz = np.concatenate([np.array([t for t, _ in tris]).reshape(-1, 3, 3), np.array(m.tris, float).reshape(-1, 3, 3)])
    paint = np.concatenate([np.array([p for _, p in tris]).reshape(-1, 4), np.array(m.tints).reshape(-1, 4)]).astype(np.uint8)
    r = np.empty(len(xyz), REC)
    q = np.rint((xyz - origin) * 64); assert q.min() >= -32768 and q.max() <= 32767
    r['xyz'] = q; r['paint'] = paint
    return r, xyz


def main():
    ids = json.loads((ROOT / 'data/pku-cottages.json').read_bytes())['ids']
    features = {f['id']: f for f in json.loads((ROOT / 'data/campus.geojson').read_bytes())['features']}
    catalog = json.loads((OUT / 'catalog.json').read_bytes())
    far = read_overview(OUT / 'campus.bin.gz')
    rebuilt = {}
    for m in catalog['models']:
        if m['id'] not in ids: continue
        path = OUT / 'models' / (m['file'] + '.bin.gz')
        near = np.frombuffer(gzip.decompress(path.read_bytes()), REC)
        p = near['xyz'].astype(float) / 64
        n = np.cross(p[:, 1] - p[:, 0], p[:, 2] - p[:, 0]); ny = n[:, 1] / np.maximum(np.linalg.norm(n, axis=1), 1e-9)
        if ((ny > .6) & (ny < .95)).sum() > 4: print('already pitched', m['id']); continue
        origin = np.array(m['origin']); peak = m['bounds'][4]
        geom = affine(features[m['id']])
        d = min(hip_depth(orient(q.simplify(.05), sign=1)) for q in family(geom, 'Polygon'))
        # Two storeys under the eave (≥ 6.2 m, as photos of the villas show); a lower pitch on wide plans.
        eave = max(2.8, peak - COTTAGE_PITCH * d, min(6.2, peak * .66))
        side = np.abs(ny) < .5
        area = collections.Counter()
        for paint, a in zip(map(tuple, near['paint'][side]), np.linalg.norm(n[side], axis=1)):
            if paint[3] != 12: area[paint[:3]] += a
        wall = area.most_common(1)[0][0]
        new_near, pts = rebuild(near, origin, geom, eave, peak, wall)
        coarse = np.frombuffer(far[m['offset']:m['offset'] + m['count'] * REC.itemsize], REC)
        new_far, _ = rebuild(coarse, origin, geom, eave, peak, wall)
        path.write_bytes(gzip.compress(new_near.tobytes(), compresslevel=9, mtime=0))
        lo = pts.reshape(-1, 3).min(axis=0); hi = pts.reshape(-1, 3).max(axis=0)
        m['bounds'] = [round(float(v), 3) for v in (*np.minimum(lo, m['bounds'][:3]), *np.maximum(hi, m['bounds'][3:]))]
        m['detail'] = len(new_near)
        rebuilt[m['id']] = new_far.tobytes()
        print(m['id'], f'eave {eave:.2f} peak {peak:.2f} run {d:.2f}', len(near), '->', len(new_near), 'near;', m['count'], '->', len(new_far), 'far')
    if not rebuilt: return
    out = bytearray()
    for m in catalog['models']:
        chunk = rebuilt.get(m['id'], far[m['offset']:m['offset'] + m['count'] * REC.itemsize])
        m['offset'] = len(out); m['count'] = len(chunk) // REC.itemsize; out.extend(chunk)
    write_overview(OUT / 'campus.bin.gz', bytes(out))
    catalog['geometryRevision'] = hashlib.sha256((OUT / 'campus.bin.gz').read_bytes()).hexdigest()[:16]
    (OUT / 'catalog.json').write_text(json.dumps(catalog, separators=(',', ':')))
    print(len(rebuilt), 'models;', sum(m['count'] for m in catalog['models']), 'overview triangles')


def affine(feature):
    return affinity.affine_transform(shape(feature['geometry']), WORLD)


if __name__ == '__main__':
    main()
