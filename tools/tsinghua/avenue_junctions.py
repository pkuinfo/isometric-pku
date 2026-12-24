"""Hand edit of art/tsinghua/street-mesh.bin.gz: nothing lies across 中关村北大街's lanes (PUNCHLIST W12).

The mesh cannot be rebuilt here (carriageway.py needs the orthophoto cache), and streets.py left
three things on the avenue that no source shows. This tool applies the rules to the published mesh:

1. Signalised junctions are open. streets.py opened the avenue where a cross street passes within
   its half width + 3 m of the divider; a street that ends on the near carriageway and crosses on
   unnamed *_link ways was missed, so the divider and the lane dashes ran on across 清华西门,
   荷清路 and the z ≈ -1285 junction (at 清华西门 the divider also jogs 4 m to meet the surveyed
   section: the white curve). The opening is the span between the stop signals on the avenue's own
   lanes (OSM highway=traffic_signals); Esri World Imagery shows the stop lines at those stations
   and no divider between them at all three.
2. A kerb line stops at the mouth of a side street (asphalt just outside the kerb, ≤ MOUTH m long).
3. The surveyed avenue section (data/zhongguancun-avenue.json, drawn by orbit-surfaces.js) owns its
   carriageway: campus paths and side streets are clipped at its kerbs. Their triangles lie 2 to
   10 cm above it, so 三山五园绿道 showed as a paving strip across the lanes at z ≈ -700.

4. The divider between z ≈ -978 and 清华西门, and at 四通桥, stands where the imagery has it
   (DIVIDER). streets.py put it at the midpoint of OSM's paired carriageways: 3 to 4 m too far east
   in the north, 5 to 7 m too far west in the south. The imagery is in this frame (the surveyed
   avenue fits it within 0.5 m), so this is no image offset. Lane dashes keep their share of each
   carriageway; kerbs stay. Dashes on the turn-lane island south of 四通桥 are dropped.
5. 清华西门's two zebra crossings and stop lines, as the imagery shows them (PAINT).

6. data/avenue-divider.json: the resulting divider as z, x pairs, which the street scenes' centre
   railings stand on (src/orbit/avenue-divider.js).

Idempotent (street-sections.json marks step 4 as done). Re-run after any streets.py / bridge_ground.py / main_forecourt_paving.py run, then
tools/build-ui.mjs. Needs numpy and shapely ≥ 2.1.

Usage: python3 tools/tsinghua/avenue_junctions.py
"""
import gzip
import json
import xml.etree.ElementTree as ET
from pathlib import Path

import numpy as np
from shapely import STRtree, constrained_delaunay_triangles, polygons
from shapely.geometry import Point, Polygon

ROOT = Path(__file__).resolve().parents[2]
MESH = ROOT / 'art/tsinghua/street-mesh.bin.gz'
LON, LAT, MX, MZ = 116.304, 39.992, 85403.82, 111034.48   # local metres, as bake.local
MOUTH = 45      # longest side-street mouth, m: longer runs are parallel service lanes
STUB = 10       # m
STOP = 1.5      # the stop line lies this far before its signal node


DIVIDER = [     # z, x of the divider's bright ridge, z19
    [(-978.5, 430.6), (-970, 430.4), (-950, 430.28), (-920, 430.25), (-912, 430.0), (-900, 429.6), (-885, 429.45),
     (-870, 429.55), (-850, 429.74), (-830, 429.75), (-800, 429.72), (-756, 429.6)],
    [(775, 526.14), (785, 526.8), (795, 527.35), (836, 529.4)]]
ISLAND = (775, 800, 515.7, 520.6)               # z0, z1, x0, x1
ZEBRAS = [(413.6, 438.3, -751.2, 4.6), (413.2, 438.3, -723.7, 4.6)]    # x0, x1, z, depth
STOPS = [(413.0, 425.8, -756.4), (427.0, 438.3, -719.0)]               # x0, x1, z


def signals():
    with gzip.open(ROOT / 'art/tsinghua/source.osm.gz') as f:
        for node in ET.parse(f).getroot().findall('node'):
            if any(t.get('k') == 'highway' and t.get('v') == 'traffic_signals' for t in node.findall('tag')):
                yield (float(node.get('lon')) - LON) * MX, (LAT - float(node.get('lat'))) * MZ


def main():
    rec = np.frombuffer(gzip.decompress(MESH.read_bytes()), '<i4').reshape(-1, 7)
    kind, tri = rec[:, 6], rec[:, :6].reshape(-1, 3, 2) / 100
    info = json.loads((ROOT / 'art/tsinghua/street-sections.json').read_bytes())
    rows = np.array(info['sections'], float)    # distance, centre x z, normal x z, west, east, bus, opening
    centre, normal = rows[:, 1:3], rows[:, 3:5]

    def station(p):
        """Nearest section, metres along the avenue, metres right of its divider."""
        i = int(np.argmin(((centre - p) ** 2).sum(1)))
        d = np.asarray(p) - centre[i]
        return i, rows[i, 0] + d @ np.array([-normal[i, 1], normal[i, 0]]), d @ normal[i]

    # 1. Openings between the signals of each junction.
    stops = []
    for p in signals():
        i, s, o = station(p)
        if rows[i, 5] < o < rows[i, 6] and np.hypot(*(np.array(p) - centre[i])) < 40:
            stops.append(s)
    groups = []
    for s in sorted(stops):
        if groups and s - groups[-1][-1] < 60:
            groups[-1].append(s)
        else:
            groups.append([s])
    openings = [(g[0] - STOP, g[-1] + STOP) for g in groups if g[-1] - g[0] > 12]
    # A divider stub shorter than STUB between an opening and the end of the mesh goes with the opening.
    gap = np.where(np.diff(rows[:, 0]) > 10)[0]
    ends = [*rows[gap, 0], rows[-1, 0]]
    starts = [rows[0, 0], *rows[gap + 1, 0]]
    openings = [(next((e - 5 for e in starts if 0 <= a - e < STUB), a), next((e + 5 for e in ends if 0 <= e - b < STUB), b))
                for a, b in openings]

    # 2. Mouths: runs of asphalt 1.5 m outside a kerb.
    road = [Polygon(t) for t in tri[kind == 1]]
    asphalt = STRtree(road)
    mouths = {5: [], 6: []}
    for col, side in ((5, -1), (6, 1)):
        run = []
        for a, b in zip(rows[:-1], rows[1:]):
            for f in np.arange(0, 1, .125) if b[0] - a[0] < 5 else ():
                r = a + (b - a) * f
                p = Point(r[1:3] + r[3:5] * (r[col] + side * 1.5))
                if len(asphalt.query(p, predicate='within')):
                    run.append(r[0])
                    continue
                if run:
                    mouths[col].append((run[0] - .25, run[-1] + .25))
                run = []
    mouths = {k: [m for m in v if 2 < m[1] - m[0] <= MOUTH] for k, v in mouths.items()}

    drop = np.zeros(len(rec), bool)
    for j in np.where(kind >= 4)[0]:
        i, s, o = station(tri[j].mean(0))
        kerb = next((c for c in (5, 6) if kind[j] == 5 and abs(o - rows[i, c]) < .6), None)
        drop[j] = any(a < s < b for a, b in (mouths[kerb] if kerb else openings))
        # A stroke that jumps sideways between two stations (where the bus median starts or ends).
        edges = np.roll(tri[j], -1, 0) - tri[j]
        long = edges[np.argmax(np.hypot(*edges.T))]
        drop[j] |= kind[j] > 4 and kerb is None and abs(long @ normal[i]) > .35 * np.hypot(*long)
    print('openings', [tuple(round(v, 1) for v in o) for o in openings],
          'mouths', {k: len(v) for k, v in mouths.items()}, 'paint triangles dropped', int(drop.sum()))

    # 4. and 5.
    done = 'dividerFrom' in info
    paint = []
    tri = tri.copy()
    if not done:
        for j in np.where((kind >= 5) & ~drop)[0]:
            for part in DIVIDER:
                pz, px = np.array(part, float).T
                if tri[j][:, 1].min() < pz[0] - .5 or tri[j][:, 1].max() > pz[-1] + .5:
                    continue
                for v in tri[j]:
                    i, s, o = station(v)
                    if rows[i, 7]:
                        break
                    move = float(np.interp(v[1], pz, px) - np.interp(v[1], centre[:, 1], centre[:, 0]))
                    side = rows[i, 5] if o < 0 else rows[i, 6]
                    if abs(o) < .5:
                        share = 1.          # the divider keeps its width
                    else:
                        share = max(0., 1 - o / side)
                    v += normal[i] * move * share
            z0, z1, x0, x1 = ISLAND
            mx, mz = tri[j].mean(0)
            if kind[j] == 6 and z0 <= mz <= z1 and x0 < mx < x1:
                drop[j] = True
        rec = rec.copy()
        rec[:, :6] = np.rint(tri.reshape(-1, 6) * 100)
        info['dividerFrom'] = 'World Imagery z19 (avenue_junctions.py DIVIDER)'
        (ROOT / 'art/tsinghua/street-sections.json').write_text(json.dumps(info, ensure_ascii=False, separators=(',', ':')))

    # Laid on every run: step 1 has just cleared the opening, these marks included.
    def quad(x0, x1, z0, z1):
        for a in (((x0, z0), (x1, z0), (x1, z1)), ((x0, z0), (x1, z1), (x0, z1))):
            paint.append([*np.rint(np.array(a).ravel() * 100).astype(int), 6])
    for x0, x1, z, depth in ZEBRAS:
        for x in np.arange(x0, x1 - .3, 1.):
            quad(x, x + .4, z - depth / 2, z + depth / 2)
    for x0, x1, z in STOPS:
        quad(x0, x1, z - .2, z + .2)

    # 3. Clip campus ground at the surveyed carriageway.
    survey = json.loads((ROOT / 'data/zhongguancun-avenue.json').read_bytes())['sections']
    lanes = Polygon([(r[1], r[0]) for r in survey] + [(r[3], r[0]) for r in reversed(survey)])
    inner = lanes.buffer(-.03)     # clipped edges are rounded to 1 cm
    shapes = polygons(tri)
    ground = np.where(kind <= 3)[0]
    added = []
    for j in ground[STRtree(shapes[ground]).query(lanes, predicate='intersects')]:
        if shapes[j].intersection(inner).area < .02:
            continue
        drop[j] = True
        rest = shapes[j].difference(lanes)
        for face in constrained_delaunay_triangles(rest).geoms:
            if face.area > .02:
                added.append([*np.rint(np.array(face.exterior.coords)[:3].ravel() * 100).astype(int), kind[j]])
    print('ground triangles clipped', len(added))
    added += paint
    # 6. One divider for the drawn line and the railings.
    north, south = (dict(part) for part in DIVIDER)
    line = {**{z: x for z, x in north.items() if z < survey[0][0]},
            **{r[0]: r[2] for r in survey[4::5]}, **{z: x for z, x in south.items() if z > survey[-1][0]}}
    (ROOT / 'data/avenue-divider.json').write_text(json.dumps(sorted(line.items())) + '\n')
    out = np.concatenate([rec[~drop], np.array(added, '<i4').reshape(-1, 7)]).astype('<i4')
    if np.array_equal(out, rec):
        return
    MESH.write_bytes(gzip.compress(out.tobytes(), compresslevel=9, mtime=0))
    print('triangles', len(rec), '->', len(out))


if __name__ == '__main__':
    main()
