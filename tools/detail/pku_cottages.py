"""Pitched tile roofs with eaves for PKU's flat-topped footprint reconstructions of historic houses.

    python3 tools/detail/pku_cottages.py

data/pku-cottages.json lists estates; every id is a footprint reconstruction (a flat-roofed box in
the published near model and overview). The walls of the near model and of its overview mesh are
cut at the eave and a roof at 30 degrees (COTTAGE_PITCH) with a 0.5 m overhang and soffit goes on top.

  roof "hipped" (燕东园's two-storey villas): tools/tsinghua/architecture.Mesh.hipped, the Tsinghua
      cottages' roof; ridge at the published peak, eave = peak - pitch x run (at least 6.2 m).
  roof "gable" (single-storey courtyard wings, "storeys": 1): eave at 3.3 m (one storey); a plan
      that is one wing (it fills at least 80% of its minimum rectangle) gets a gable roof with its
      ridge along the long axis, eave + pitch x half the depth high, the gable ends closed in wall
      colour; a plan of several wings (U, ring round a courtyard, holes) gets a hipped roof over
      every wing, inner rings sloping into the courtyards (the straight skeleton of the plan, by
      mitred insets from event to event).

Slopes are grey 筒瓦 (swatch 4), the ridge strip flat tile (6), soffits and gable ends the model's
dominant wall colour (x 0.7 under the eaves). The roof colour is the estate's roofSample (one
orthophoto median per estate, applied by building_tones.mjs). Idempotent: a model whose near file
already has sloped roof faces is skipped. Rewrites art/3d/models/<file>.bin.gz, campus.bin.gz and
the catalog rows (bounds, offsets, counts). Then re-run, in this order:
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
from shapely import affinity, constrained_delaunay_triangles
from shapely.geometry import LineString, Point, Polygon, shape
from shapely.geometry.polygon import orient
from shapely.ops import nearest_points, split, unary_union

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools/tsinghua'))
sys.path.insert(0, str(ROOT / 'tools/detail'))
from architecture import COTTAGE_EAVE, COTTAGE_PITCH, Mesh, hip_depth, offset_ring  # noqa: E402
from features import family  # noqa: E402
from overview_pack import read_overview, write_overview  # noqa: E402

OUT = ROOT / 'art/3d'
REC = np.dtype([('xyz', '<i2', (3, 3)), ('paint', 'u1', 4)])
WORLD = [85403.82, 0, 0, -111034.48, -116.304 * 85403.82, 39.992 * 111034.48]   # bake.local
TILE = (126, 124, 116)   # neutral grey; building_tones.mjs scales it to the estate's roof sample
STOREY = 3.3             # one storey (the OSM building:levels height used across the map)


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


def rebuild(rec, origin, geom, eave, peak, wall, roof='hipped'):
    tris = clip(rec, origin, eave)
    m = Mesh()
    if roof == 'hipped':
        m.hipped(geom, eave, peak, TILE, wall[:3])
        # Slopes and soffits as drawn; the ridge lid (swatch 6) keeps tile.
        m.tints = [(*c[:3], 13 if c[3] == 2 else c[3]) for c in m.tints]
        facing = [None] * len(m.tris)
    else:
        facing = courtyard_roof(m, geom, eave, wall)
    # Wind every slope to face up and every soffit down (the near decode lights by winding);
    # gable ends face out of the plan.
    for i, (a, b, c) in enumerate(m.tris):
        n = np.cross(np.subtract(b, a), np.subtract(c, a))
        want = facing[i] if facing[i] is not None else (0, -1 if m.tints[i][3] == 13 else 1, 0)
        if np.dot(n, want) < 0: m.tris[i] = (a, c, b)
    xyz = np.concatenate([np.array([t for t, _ in tris]).reshape(-1, 3, 3), np.array(m.tris, float).reshape(-1, 3, 3)])
    paint = np.concatenate([np.array([p for _, p in tris]).reshape(-1, 4), np.array(m.tints).reshape(-1, 4)]).astype(np.uint8)
    r = np.empty(len(xyz), REC)
    q = np.rint((xyz - origin) * 64); assert q.min() >= -32768 and q.max() <= 32767
    r['xyz'] = q; r['paint'] = paint
    return r, xyz


def single_wing(poly):
    return poly.area >= .8 * poly.minimum_rotated_rectangle.area and not poly.interiors


def ridge_height(geom, eave):
    """Ridge of a single-storey courtyard roof: eave + pitch x the deepest half-depth."""
    run = 0
    for poly in family(geom, 'Polygon'):
        poly = orient(poly.simplify(.05), sign=1)
        run = max(run, axes(poly)[3] if single_wing(poly) else hip_depth(poly))
    return eave + COTTAGE_PITCH * run


def axes(poly):
    """Centre, long axis, short axis and half-depth of the plan's minimum rectangle."""
    c = np.array(poly.minimum_rotated_rectangle.exterior.coords[:4])
    e1, e2 = c[1] - c[0], c[2] - c[1]
    u, v = (e1, e2) if np.linalg.norm(e1) >= np.linalg.norm(e2) else (e2, e1)
    return c.mean(axis=0), u / np.linalg.norm(u), v / np.linalg.norm(v), np.linalg.norm(v) / 2


def courtyard_roof(m, geom, eave, wall):
    """Single-storey roofs of courtyard houses: gable on a single wing, hipped over a multi-wing plan.
    Returns the wanted facing of every triangle (None: slope up / soffit down)."""
    facing = []
    tile, soffit, gable = (*TILE, 4), (*(int(c * .7) for c in wall[:3]), 13), (*wall[:3], 13)
    def tri(a, b, c, col, want=None):
        if np.linalg.norm(np.cross(np.subtract(b, a), np.subtract(c, a))) < 1e-4: return
        m.tris.append((a, b, c)); m.tints.append(col); facing.append(want)
    for poly in family(geom, 'Polygon'):
        poly = orient(poly.simplify(.05), sign=1)
        if single_wing(poly): gable_roof(poly, eave, tri, tile, soffit, gable)
        else:
            # Passages and notches under 1.6 m between wings sit under the same roof.
            plan = orient(poly.buffer(.8, join_style='mitre').buffer(-.8, join_style='mitre').simplify(.15), sign=1)
            stepped_hips(plan if plan.geom_type == 'Polygon' else poly, eave, tri, tile, soffit)
    return facing


def gable_roof(poly, eave, tri, tile, soffit, gable):
    c, u, v, w = axes(poly)
    ridge = eave + COTTAGE_PITCH * w
    h = lambda p: ridge - COTTAGE_PITCH * abs(np.dot(np.subtract(p, c), v))
    lift = lambda p: (p[0], h(p), p[1])
    outer = poly.buffer(COTTAGE_EAVE, join_style='mitre')
    line = LineString([c - u * 1e3, c + u * 1e3])
    # Slopes over the whole outline with its overhang, split along the ridge (each half is a plane).
    for half in family(split(outer, line), 'Polygon'):
        for t in constrained_delaunay_triangles(half).geoms:
            tri(*map(lift, list(t.exterior.coords)[:3]), tile)
    # Soffit: the overhang strip under the slopes.
    for half in family(split(outer.difference(poly), line), 'Polygon'):
        for t in constrained_delaunay_triangles(half).geoms:
            tri(*map(lift, list(t.exterior.coords)[:3]), soffit)
    # Gable ends and the wall above the eave where a narrower bay sits under the same roof.
    for ring in [poly.exterior, *poly.interiors]:
        pts = list(ring.coords)
        for a, b in zip(pts, pts[1:]):
            da, db = np.dot(np.subtract(a, c), v), np.dot(np.subtract(b, c), v)
            seg = [a, b]
            if da * db < 0:
                f = da / (da - db); seg = [a, tuple(np.add(a, f * np.subtract(b, a))), b]
            out = (b[1] - a[1], 0, -(b[0] - a[0]))   # right-hand normal of a CCW ring: out of the plan
            for p, q in zip(seg, seg[1:]):
                if h(p) - eave < .01 and h(q) - eave < .01: continue
                tri((p[0], eave, p[1]), (q[0], eave, q[1]), (q[0], h(q), q[1]), gable, out)
                tri((p[0], eave, p[1]), (q[0], h(q), q[1]), (p[0], h(p), p[1]), gable, out)


def stepped_hips(poly, eave, tri, tile, soffit):
    """Hipped roof over every wing of a right-angled plan, courtyards included: its straight skeleton,
    the outline inset (mitred, vertex for vertex) from one skeleton event to the next, each edge one plane."""
    low = eave - COTTAGE_PITCH * COTTAGE_EAVE
    for ring in [poly.exterior, *poly.interiors]:
        pts = list(ring.coords); out = offset_ring(pts, COTTAGE_EAVE)
        n = len(pts) - 1
        for i in range(n):
            a, b, oa, ob = pts[i], pts[(i + 1) % n], out[i], out[(i + 1) % n]
            for col in (tile, soffit):
                tri((oa[0], low, oa[1]), (ob[0], low, ob[1]), (b[0], eave, b[1]), col)
                tri((oa[0], low, oa[1]), (b[0], eave, b[1]), (a[0], eave, a[1]), col)
    level, y = poly, eave
    while not level.is_empty:
        nxt = []
        for part in family(level, 'Polygon'):
            part = orient(part, sign=1)
            rings = [list(r.coords) for r in [part.exterior, *part.interiors]]
            d = skeleton_step(part, rings)
            if d is None:   # a sliver left at the ridge: a flat lid
                for t in constrained_delaunay_triangles(part).geoms:
                    tri(*[(x, y, z) for x, z in list(t.exterior.coords)[:3]], (*TILE, 6))
                continue
            top = y + COTTAGE_PITCH * d
            for r in rings:
                o = offset_ring(r, -d); n = len(r) - 1
                for i in range(n):
                    a, b, u, w = r[i], r[(i + 1) % n], o[i], o[(i + 1) % n]
                    tri((a[0], y, a[1]), (b[0], y, b[1]), (w[0], top, w[1]), tile)
                    tri((a[0], y, a[1]), (w[0], top, w[1]), (u[0], top, u[1]), tile)
            inner = part.buffer(-d - 1e-3, join_style='mitre').simplify(.05)
            nxt.extend(q for q in family(inner, 'Polygon') if q.area > .05)
        level = unary_union(nxt) if nxt else Polygon()
        y = top if nxt else y


def skeleton_step(part, rings):
    """Largest inset that is still the vertex-for-vertex mitred offset of the part (no edge has
    collapsed, no wing has met another): one plane per edge up to the next skeleton event."""
    def valid(d):
        inner = part.buffer(-d, join_style='mitre')
        if inner.is_empty: return False
        moved = [offset_ring(r, -d) for r in rings]
        for r, o in zip(rings, moved):
            n = len(r) - 1
            for i in range(n):
                if np.dot(np.subtract(r[(i + 1) % n], r[i]), np.subtract(o[(i + 1) % n], o[i])) <= 0: return False
        poly = Polygon(moved[0], moved[1:])
        return abs(poly.area - inner.area) < .01 * inner.area + .02
    lo, hi = 0., math.sqrt(part.area)
    if not valid(.005): return None
    lo = .005
    for _ in range(24):
        mid = (lo + hi) / 2
        if valid(mid): lo = mid
        else: hi = mid
    return lo


def main():
    estates = json.loads((ROOT / 'data/pku-cottages.json').read_bytes())['estates']
    estate = {i: e for e in estates for i in e['ids']}
    features = {f['id']: f for f in json.loads((ROOT / 'data/campus.geojson').read_bytes())['features']}
    catalog = json.loads((OUT / 'catalog.json').read_bytes())
    far = read_overview(OUT / 'campus.bin.gz')
    rebuilt = {}
    for m in catalog['models']:
        if m['id'] not in estate: continue
        roof = estate[m['id']]['roof']
        path = OUT / 'models' / (m['file'] + '.bin.gz')
        near = np.frombuffer(gzip.decompress(path.read_bytes()), REC)
        p = near['xyz'].astype(float) / 64
        n = np.cross(p[:, 1] - p[:, 0], p[:, 2] - p[:, 0]); ny = n[:, 1] / np.maximum(np.linalg.norm(n, axis=1), 1e-9)
        if ((ny > .6) & (ny < .95)).sum() > 4: print('already pitched', m['id']); continue
        origin = np.array(m['origin']); peak = m['bounds'][4]
        geom = affine(features[m['id']])
        if roof == 'hipped':
            d = min(hip_depth(orient(q.simplify(.05), sign=1)) for q in family(geom, 'Polygon'))
            # Two storeys under the eave (≥ 6.2 m, as photos of the villas show); a lower pitch on wide plans.
            eave = max(2.8, peak - COTTAGE_PITCH * d, min(6.2, peak * .66))
        else:
            # Single-storey courtyard wings: the default 9.4 m (or 3.7 m) box comes down to one storey.
            eave = STOREY * estate[m['id']].get('storeys', 1); peak = ridge_height(geom, eave); d = (peak - eave) / COTTAGE_PITCH
        side = np.abs(ny) < .5
        area = collections.Counter()
        for paint, a in zip(map(tuple, near['paint'][side]), np.linalg.norm(n[side], axis=1)):
            if paint[3] != 12: area[paint[:3]] += a
        wall = area.most_common(1)[0][0]
        new_near, pts = rebuild(near, origin, geom, eave, peak, wall, roof)
        coarse = np.frombuffer(far[m['offset']:m['offset'] + m['count'] * REC.itemsize], REC)
        new_far, _ = rebuild(coarse, origin, geom, eave, peak, wall, roof)
        path.write_bytes(gzip.compress(new_near.tobytes(), compresslevel=9, mtime=0))
        lo = pts.reshape(-1, 3).min(axis=0); hi = pts.reshape(-1, 3).max(axis=0)
        top = np.maximum(hi, m['bounds'][3:])
        if roof != 'hipped': top[1] = hi[1]   # the box came down to one storey
        m['bounds'] = [round(float(v), 3) for v in (*np.minimum(lo, m['bounds'][:3]), *top)]
        m['detail'] = len(new_near)
        rebuilt[m['id']] = new_far.tobytes()
        print(m['id'], roof, f'eave {eave:.2f} peak {peak:.2f} run {d:.2f}', len(near), '->', len(new_near), 'near;', m['count'], '->', len(new_far), 'far')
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
