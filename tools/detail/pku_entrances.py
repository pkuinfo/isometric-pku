"""Unit entrances (单元门) on PKU residential and dormitory slabs, written into the published near models.

    python3 tools/detail/pku_entrances.py [--list]

As on the Tsinghua housing slabs (tools/tsinghua/typology.py `units`, architecture.Mesh.unit_entrance,
commit cfa490a): Beijing 1950s-2000s 板楼 have their stair cores and 单元门 on the north long side,
one per ~UNITS m. Each door is a dark leaf in a shallow recess (two cheeks and a lintel) under a thin
concrete canopy with two steps; above it the stair window of each half landing, offset half a storey
from the flats' windows. The PKU ordinary buildings are published models (PKU-3D voxel meshes and
footprint reconstructions) with no footprint-rebuild tool, so, as tools/detail/pku_cottages.py does,
this edits art/3d/models/<file>.bin.gz in place: the flats' windows in the stair column are covered by
a wall panel (the model's dominant wall paint, so the building tone applies to it), and the entrance
geometry goes on top. Only the near model changes; the overview keeps its shell (the atlas bake of
appearance_faces.py carries the doors and stair windows into the far colours).

Which buildings: PKU catalog models in the residential estates (ESTATES, OSM district outlines in
data/campus.geojson) and the apartment/dormitory blocks on campus, that are single slabs (the plan
fills >= 80 % of its minimum rectangle, long side >= MIN_LONG m, depth <= MAX_DEEP m), at least
two storeys, not replaced by a landmark module (src/orbit/landmarks/pku/*.js `replaces`), not a
cottage (data/pku-cottages.json), not named as a canteen/shop/school, and showing no entrance
canopy already (a protruding lid 2-3.8 m above the ground on a long side, as the PKU-3D models of
蔚秀园 have). Side: the north long side (outward normal pointing north); where the slab runs
north-south, the east side. Door positions are snapped to the window columns measured on the wall.

data/pku-entrances.json records the result (doors per model). Idempotent: a model whose near file
already carries the entrance paint marker is skipped. Then re-run:
    python3 tools/detail/appearance_faces.py --folder art/3d
    bun tools/detail/roof_glass.mjs && bun tools/detail/building_tones.mjs
    python3 tools/detail/first_frame.py
"""
import argparse
import collections
import gzip
import json
import math
import re
import sys
from pathlib import Path

import numpy as np
from shapely import affinity
from shapely.geometry import Point, shape

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools/tsinghua'))
from architecture import Mesh  # noqa: E402

OUT = ROOT / 'art/3d'
REC = np.dtype([('xyz', '<i2', (3, 3)), ('paint', 'u1', 4)])
WORLD = [85403.82, 0, 0, -111034.48, -116.304 * 85403.82, 39.992 * 111034.48]   # bake.local
ESTATES = {'relation/17308236': '畅春园', 'way/628052920': '畅春新园', 'relation/17308235': '蔚秀园',
           'relation/17308238': '承泽园', 'relation/17308245': '中关园北区', 'relation/17308248': '中关园南区',
           'relation/17308243': '燕东园'}
CAMPUS = 'way/1330709889'
HOUSING = ('apartments', 'dormitory', 'residential')
NOT_HOUSING = re.compile('食堂|超市|幼儿园|学院|研究|商|中心|餐|实验|办公|战略')
UNITS = 14.0        # one 单元 per ~14 m (Tsinghua housing, cfa490a)
# Measured on Esri World Imagery (2026-01-11): the red-roofed stair heads on the north edge of the
# 蔚秀园 slabs stand ~16 m apart (four on a 64 m slab); 中关园's ~14 m.
ESTATE_UNITS = {'蔚秀园': 16.0}
REAL_CANOPY = 5.0   # m² of entrance lids on one side: modelled entrances (PKU-3D); below it, the
                    # footprint reconstructions' single generic door canopy (about 3.9 m²)
MIN_LONG = 25.0
MAX_DEEP = 20.0
MARK = (52, 58, 63)  # door leaf paint (one unit off the Tsinghua (52,58,62)): marks an edited model


def pack(raw):
    """gzip as the published near files are (zopfli when installed; plain level 9 is ~20 % larger)."""
    try:
        import zopfli.gzip
        return zopfli.gzip.compress(raw, numiterations=5)
    except ImportError:
        return gzip.compress(raw, compresslevel=9, mtime=0)


def affine(feature):
    return affinity.affine_transform(shape(feature['geometry']), WORLD)


def landmark_ids():
    ids = set()
    for f in (ROOT / 'src/orbit/landmarks/pku').glob('*.js'):
        for block in re.findall(r'replaces:\s*\[([^\]]*)\]', f.read_text()):
            ids.update(re.findall(r"'((?:way|relation|node)/\d+)'", block))
        # changchunxin.js builds one module per bar from its BARS table.
        if 'replaces:[way]' in f.read_text():
            ids.update(re.findall(r"'(way/\d+)'", f.read_text()))
    return ids


def candidates():
    features = {f['id']: f for f in json.loads((ROOT / 'data/campus.geojson').read_bytes())['features']}
    districts = {k: affine(f) for k, f in features.items() if f['properties']['kind'] == 'district'}
    names = {r['id']: r.get('name') for r in json.loads((ROOT / 'data/map-names.json').read_bytes())}
    skip = landmark_ids() | {i for e in json.loads((ROOT / 'data/pku-cottages.json').read_bytes())['estates'] for i in e['ids']}
    catalog = json.loads((OUT / 'catalog.json').read_bytes())
    out = []
    for m in catalog['models']:
        f = features.get(m['id'])
        if f is None or m['id'] in skip: continue
        geom = affine(f)
        if geom.geom_type != 'Polygon': continue
        c = geom.representative_point()
        estate = next((n for k, n in ESTATES.items() if districts[k].contains(c)), None)
        tag = f['properties'].get('building')
        name = names.get(m['id']) or f['properties'].get('name') or ''
        if estate is None or tag not in HOUSING + ('yes',): continue
        if NOT_HOUSING.search(name): continue
        rect = geom.minimum_rotated_rectangle
        q = np.array(rect.exterior.coords[:4])
        e1, e2 = q[1] - q[0], q[2] - q[1]
        long, deep = max(np.linalg.norm(e1), np.linalg.norm(e2)), min(np.linalg.norm(e1), np.linalg.norm(e2))
        if geom.area < .8 * rect.area or long < MIN_LONG or deep > MAX_DEEP: continue
        out.append((m, geom, estate or '燕园', name))
    return catalog, out


def measure(m, geom, rec):
    """The entrance wall of a slab model: its outward normal, the wall plane and the u span on it,
    the window columns and rows measured on that wall, the dominant wall paint."""
    p = rec['xyz'].astype(float) / 64 + np.array(m['origin'])
    n = np.cross(p[:, 1] - p[:, 0], p[:, 2] - p[:, 0]); area = np.linalg.norm(n, axis=1) / 2
    nn = n / np.maximum(2 * area, 1e-9)[:, None]
    c = p.mean(axis=1)
    rect = np.array(geom.minimum_rotated_rectangle.exterior.coords[:4])
    e1, e2 = rect[1] - rect[0], rect[2] - rect[1]
    u, v = (e1, e2) if np.linalg.norm(e1) >= np.linalg.norm(e2) else (e2, e1)
    u, v = u / np.linalg.norm(u), v / np.linalg.norm(v)
    centre = rect.mean(axis=0)
    # Outward normal of the entrance side: north (−z), or east (+x) for a north-south slab.
    if abs(v[1]) >= .5: out = v if v[1] < 0 else -v
    else: out = v if v[0] > 0 else -v
    along = np.array([-out[1], out[0]])          # (nx, nz) = (dz, −dx)/L is outward for a → b along this
    # Facet normals come from screen derivatives (double-sided, any winding): match by axis only.
    side = (np.abs(nn[:, 1]) < .3) & (np.abs(nn[:, 0] * out[0] + nn[:, 2] * out[1]) > .95)
    s = (c[:, 0] - centre[0]) * out[0] + (c[:, 2] - centre[1]) * out[1]
    side = side & (s > 0)
    t = (c[:, 0] - centre[0]) * along[0] + (c[:, 2] - centre[1]) * along[1]
    paints = [tuple(x) for x in rec['paint']]
    wall_area = collections.Counter()
    for i in np.flatnonzero(np.abs(nn[:, 1]) < .3):
        if paints[i][3] not in (12,): wall_area[paints[i]] += area[i]
    wall = wall_area.most_common(1)[0][0]
    is_wall = np.array([q == wall for q in paints])
    # The entrance wall: the footprint's outer edge on that side and its span along the wall.
    fp = np.array(geom.exterior.coords)
    fs = (fp[:, 0] - centre[0]) * out[0] + (fp[:, 1] - centre[1]) * out[1]
    ft = (fp[:, 0] - centre[0]) * along[0] + (fp[:, 1] - centre[1]) * along[1]
    edge = float(fs.max())
    plane = local_plane(edge, side & is_wall, s, area)
    on = side & (np.abs(s - plane) < .6)
    lo_t, hi_t = float(ft.min()) + .3, float(ft.max()) - .3
    base = float(p[:, :, 1].min())
    if abs(base) < .25: base = 0.0
    top = float(p[:, :, 1].max())
    # Windows on that wall: the other paints in front of or just behind the plane.
    win = on & ~is_wall & (c[:, 1] > base + .4) & (c[:, 1] < top - .5)
    cols = peaks(t[win], area[win], .25, 1.2)
    rows = peaks(c[win, 1], area[win], .2, 1.6)
    return dict(out=out, along=along, centre=centre, plane=plane, edge=edge, sidewall=side & is_wall, t=(lo_t, hi_t), base=base, top=top, wall=wall,
                cols=cols, rows=rows, wint=t[win], winy=c[win, 1], wins=s[win], area=area, nn=nn, s=s, c=c, p=p)


def local_plane(edge, sel, s, area, near=None):
    """The outward offset of the wall surface carrying most wall area within 2 m inside `edge`."""
    sel = sel & (s > edge - 2) & (s < edge + 1.5)
    if near is not None: sel = sel & near
    if not sel.any(): return edge
    acc = collections.Counter()
    for b, a in zip(np.round(s[sel] / .05) * .05, area[sel]): acc[b] += a
    return float(max(acc, key=acc.get))


def peaks(x, w, step, gap):
    """Centres of the clusters of x (weighted by w): runs of occupied bins, split at gaps >= gap m."""
    if not len(x): return []
    order = np.argsort(x); x, w = x[order], w[order]
    groups, cur = [], [0]
    for i in range(1, len(x)):
        if x[i] - x[i - 1] > max(step, gap * .5): groups.append(cur); cur = [i]
        else: cur.append(i)
    groups.append(cur)
    return [(float(np.average(x[g], weights=w[g] + 1e-9)), float(x[g].min()), float(x[g].max()), float(w[g].sum())) for g in groups if w[g].sum() > .3]


def canopies(g):
    """Entrance canopies already modelled, per long side (entrance side, opposite side): area of
    level lids 2-3.8 m above the ground standing 0.3-2.5 m proud of the wall, less any similar
    lids one storey higher on that side (balconies)."""
    nn, s, c, area = g['nn'], g['s'], g['c'], g['area']
    lid = np.abs(nn[:, 1]) > .9
    def band(y0, y1, sign):
        d = sign * s - g['edge']
        return area[lid & (c[:, 1] > g['base'] + y0) & (c[:, 1] < g['base'] + y1) & (d > .3) & (d < 2.5)].sum()
    return [float(band(2.0, 3.8, k) if band(5.0, 7.0, k) < .3 * band(2.0, 3.8, k) else 0) for k in (1, -1)]


def generic_door(g):
    """Along-wall position of a reconstruction's generic canopy on the entrance side, else None."""
    nn, s, c, area = g['nn'], g['s'], g['c'], g['area']
    d = s - g['edge']
    hit = (np.abs(nn[:, 1]) > .9) & (c[:, 1] > g['base'] + 2) & (c[:, 1] < g['base'] + 3.8) & (d > .3) & (d < 2.5)
    if area[hit].sum() < .8: return None
    t = (c[:, 0] - g['centre'][0]) * g['along'][0] + (c[:, 2] - g['centre'][1]) * g['along'][1]
    return float(np.average(t[hit], weights=area[hit]))


def doors(g, units=UNITS):
    """Door positions along the wall; a reconstruction's generic door on this side counts as one
    of them (it stays, nothing is drawn there)."""
    lo, hi = g['t']; length = hi - lo
    n = max(1, round(length / units)) if length >= units * 1.5 else 1
    targets = [lo + (j + .5) * length / n for j in range(n)]
    cols = [x for x in g['cols'] if lo + 1.5 < x[0] < hi - 1.5]
    if len(cols) >= 2 * n:
        targets = sorted({min(cols, key=lambda q: abs(q[0] - t))[0] for t in targets})
    old = generic_door(g)
    if old is not None:
        k = min(range(len(targets)), key=lambda i: abs(targets[i] - old))
        targets = [t for i, t in enumerate(targets) if i != k and abs(t - old) > 3.5]
    return targets


def storeys(g):
    rows = [r[0] for r in g['rows']]
    h = g['top'] - g['base']
    if len(rows) >= 2:
        rise = float(np.median(np.diff(rows)))
        if 2.5 < rise < 4.2: return len(rows), rise
    k = max(1, round((h - .6) / 3.0))
    return k, (h - .6) / k


def build(g, positions):
    """Cover panels over the stair column, then the Tsinghua unit entrance on each door."""
    m = Mesh()
    out, along = g['out'], g['along']
    tt = (g['c'][:, 0] - g['centre'][0]) * along[0] + (g['c'][:, 2] - g['centre'][1]) * along[1]
    floors, rise = storeys(g)
    base, top = g['base'], g['top']
    wall = g['wall'][:3]
    covers = []
    for du in positions:
        # The wall plane right at this door (setbacks and projecting bays differ along the slab).
        plane = local_plane(g['edge'], g['sidewall'], g['s'], g['area'], np.abs(tt - du) < 2.5)
        o = g['centre'] + out * plane
        # The window column under the door: its measured width (else 1.8 m) and how far it stands proud.
        near = np.abs(g['wint'] - du) < 1.4
        w = (float(g['wint'][near].max() - g['wint'][near].min()) + .5) if near.any() else 1.8
        w = min(max(w, 1.8), 2.6)
        proud = float(np.max(g['wins'][near]) - plane) if near.any() else 0
        lift = min(max(.02, proud + .03), .35)
        def pt(uu, y, off=0, lift=lift):
            q = o + along * uu + out * (off + lift - .02)
            return (float(q[0]), float(y), float(q[1]))
        hi = min(top - .35, max([r[2] for r in g['rows']] + [base]) + .9) if g['rows'] else top - .6
        m.quad(pt(du - w / 2, base + .02, .02), pt(du + w / 2, base + .02, .02), pt(du + w / 2, hi, .02), pt(du - w / 2, hi, .02), wall, g['wall'][3])
        m.unit_entrance(pt, du, base, rise, floors, top, wall, (88, 90, 94), (84, 108, 118))
        covers.append((round(du, 2), round(w, 2), round(lift, 2)))
    # The door leaf carries the marker paint (idempotence).
    m.tints = [(*MARK, 12) if t[:3] == (52, 58, 62) else t for t in m.tints]
    # The canopy lid in plain concrete (swatch 2): PKU's swatch 6 is roof tile and drew red courses.
    m.tints = [(*t[:3], 2) if t[3] == 6 else t for t in m.tints]
    return m, floors, rise, covers


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--list', action='store_true')
    args = ap.parse_args()
    catalog, found = candidates()
    record = {}
    for m, geom, estate, name in found:
        path = OUT / 'models' / (m['file'] + '.bin.gz')
        rec = np.frombuffer(gzip.decompress(path.read_bytes()), REC)
        if (rec['paint'][:, :3] == MARK).all(axis=1).any():
            print('already done', m['id']); continue
        g = measure(m, geom, rec)
        north, south = canopies(g)
        why = f'canopy {north:.1f}/{south:.1f}' if max(north, south) >= REAL_CANOPY else None
        floors, rise = storeys(g)
        if floors < 2: why = why or 'one storey'
        pos = doors(g, ESTATE_UNITS.get(estate, UNITS))
        print(f"{m['id']:18s} {estate:6s} {name[:14]:14s} L {g['t'][1]-g['t'][0]:5.1f} H {g['top']:4.1f} floors {floors} rise {rise:.2f} cols {len(g['cols'])} doors {len(pos)} {why or ''}")
        if why or args.list: continue
        mesh, floors, rise, covers = build(g, pos)
        origin = np.array(m['origin'])
        xyz = np.array(mesh.tris, float).reshape(-1, 3, 3)
        add = np.empty(len(xyz), REC)
        q = np.rint((xyz - origin) * 64); assert q.min() >= -32768 and q.max() <= 32767
        add['xyz'] = q; add['paint'] = np.array(mesh.tints, np.uint8)
        new = np.concatenate([rec, add])
        path.write_bytes(pack(new.tobytes()))
        # Bounds stay as published: the canopies and steps stand at most ~1.6 m proud of one wall, and
        # growing the boxes would repack the whole far atlas (appearance_faces lays faces out by bounds).
        m['detail'] = len(new)
        side = 'north' if abs(g['out'][1]) >= .5 else 'east'
        record[m['id']] = dict(name=name, estate=estate, side=side, floors=floors, rise=round(rise, 2),
                               doors=[[round(float(v), 2) for v in g['centre'] + g['out'] * g['edge'] + g['along'] * d] for d in pos])
    if args.list or not record: return
    (OUT / 'catalog.json').write_text(json.dumps(catalog, separators=(',', ':')))
    old = {}
    f = ROOT / 'data/pku-entrances.json'
    if f.exists(): old = json.loads(f.read_bytes())['models']
    old.update(record)
    f.write_text(json.dumps(dict(about='PKU unit entrances added by tools/detail/pku_entrances.py: per model the side, storeys, storey rise and door positions (world x, z on the wall plane).', models=old), ensure_ascii=False, indent=0) + '\n')
    print(len(record), 'models,', sum(len(r['doors']) for r in record.values()), 'doors')


if __name__ == '__main__':
    main()
