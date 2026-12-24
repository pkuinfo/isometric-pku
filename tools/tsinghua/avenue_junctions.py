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

Idempotent. Re-run after any streets.py / bridge_ground.py / main_forecourt_paving.py run, then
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
    print('openings', [tuple(round(v, 1) for v in o) for o in openings],
          'mouths', {k: len(v) for k, v in mouths.items()}, 'paint triangles dropped', int(drop.sum()))

    # 3. Clip campus ground at the surveyed carriageway.
    survey = json.loads((ROOT / 'data/zhongguancun-avenue.json').read_bytes())['sections']
    lanes = Polygon([(r[1], r[0]) for r in survey] + [(r[3], r[0]) for r in reversed(survey)])
    shapes = polygons(tri)
    ground = np.where(kind <= 3)[0]
    added = []
    for j in ground[STRtree(shapes[ground]).query(lanes, predicate='intersects')]:
        if shapes[j].intersection(lanes).area < .02:
            continue
        drop[j] = True
        rest = shapes[j].difference(lanes)
        for face in constrained_delaunay_triangles(rest).geoms:
            if face.area > .02:
                added.append([*np.rint(np.array(face.exterior.coords)[:3].ravel() * 100).astype(int), kind[j]])
    print('ground triangles clipped', len(added))
    if not drop.any():
        return
    out = np.concatenate([rec[~drop], np.array(added, '<i4').reshape(-1, 7)]).astype('<i4')
    MESH.write_bytes(gzip.compress(out.tobytes(), compresslevel=9, mtime=0))
    print('triangles', len(rec), '->', len(out))


if __name__ == '__main__':
    main()
