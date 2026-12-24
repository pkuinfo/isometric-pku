"""Measured cross-sections of campus roads: carriageway, kerbs and planted beds.

The street mesh (streets.py) draws every campus road as one flat strip whose width is guessed from
its OSM class. A road in SECTIONS has been measured instead, and gets the section it really has:
a carriageway of the measured width and surface, granite kerbs, and the planted bed between kerb
and footway. Kerbs and beds open wherever a mapped road or path meets the carriageway, by that
way's half width + OPENING: on 学堂路 this rule puts the openings where the satellite image shows
them (stations 789, 855, 896, 922, 972, 1030, 1119, 1202 and 1289 m, all within 5 m).
A parallel footway or cycleway narrows the bed to its edge.

Only roads with evidence belong in SECTIONS (SOURCES.md, 学堂路). To add one, measure the kerb
distance on a winter World Imagery release (Wayback 2023-12-07 shows Tsinghua's avenues without
leaves) and find a photo for the surface.

Writes art/tsinghua/road-sections.json (src/orbit/campus-roads.js) and moves what stood by the old,
narrower strip: model trees off the carriageway (geography.json) and kerb hedges behind the kerb
(scene.json). Running it twice changes nothing; run it after ground.py or avenue_rows.py.

    python3 tools/tsinghua/road_sections.py
"""
import json
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OPENING = 1.0        # m added to half the width of a way that crosses the kerb
STEP = 5.0           # m between drape points
# name: half width between kerbs, surface, measured part of the centreline (from, to),
# beds: (from, to, width), bare: kerb without a bed (side, from, to; -1 west, 1 east),
# hedge: (from, to, distance from the centreline) along every bed there.
SECTIONS = {
    '学堂路': dict(half=4.25, surface='concrete', run=(12, 1640), beds=[(12, 1433, 3.0)],
                 bare=[(1, 857, 922)], hedge=(725, 1433, 4.95)),
}
# Paint and paving read directly from the image beside those roads (world x, z; ± 2 m).
# West of 学堂路 at 四教: the white frame of a bicycle bay, on the releases of 2023-12, 2026-05 and 2026-12.
FRAMES = [[[1491.3, -1069.0], [1494.8, -1069.2], [1496.5, -1047.0], [1493.0, -1046.8]]]
# East of it: the asphalt forecourt of the lane beside 三教 (2023-12, 2026-05).
APRONS = [[[1512.9, -1068.3], [1530.0, -1068.8], [1530.5, -1058.5], [1513.6, -1058.6]]]
WIDTH = {'primary': 11, 'secondary': 9, 'tertiary': 7, 'residential': 5.5, 'service': 4.5,
         'cycleway': 3, 'steps': 2.3, 'footway': 2, 'path': 1.8, 'pedestrian': 5}


def read(name): return json.loads((ROOT / name).read_text())
def write(name, data): (ROOT / name).write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')) + '\n')
def local(c): return ((c[0] - 116.304) * 85403.82, (39.992 - c[1]) * 111034.48)


class Line:
    def __init__(self, points):
        self.points, self.at = points, [0.]
        for a, b in zip(points, points[1:]): self.at.append(self.at[-1] + math.dist(a, b))

    def foot(self, p):
        """(signed offset, station, unit direction) of the nearest centreline point; + is left of travel turned east."""
        best = None
        for (ax, az), (bx, bz), s in zip(self.points, self.points[1:], self.at):
            n = math.hypot(bx - ax, bz - az); ux, uz = (bx - ax) / n, (bz - az) / n
            t = max(0, min(n, (p[0] - ax) * ux + (p[1] - az) * uz)); x, z = ax + ux * t, az + uz * t
            d = math.hypot(p[0] - x, p[1] - z)
            if best is None or d < abs(best[0]): best = (math.copysign(d, (p[1] - z) * ux - (p[0] - x) * uz), s + t, (ux, uz))
        return best

    def point(self, s):
        k = next((i for i in range(1, len(self.at)) if self.at[i] >= s), len(self.at) - 1)
        a, b = self.points[k - 1], self.points[k]; f = (s - self.at[k - 1]) / (self.at[k] - self.at[k - 1])
        return a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f

    def beside(self, s, offset):
        # The normal of a 6 m chord, so an offset line has no notch at a map vertex.
        a, b, p = self.point(max(0, s - 3)), self.point(min(self.at[-1], s + 3)), self.point(s)
        n = math.dist(a, b)
        return [round(p[0] - (b[1] - a[1]) / n * offset, 2), round(p[1] + (b[0] - a[0]) / n * offset, 2)]


def samples(a, b):
    n = max(1, math.ceil((b - a) / STEP))
    return [a + (b - a) * k / n for k in range(n + 1)]


def main():
    ways = []
    for f in read('art/tsinghua/campus.geojson')['features']:
        p, g = f['properties'], f['geometry']
        if p.get('kind') == 'road' and g['type'] == 'LineString' and not p.get('tunnel'):
            ways.append((p.get('name'), WIDTH.get(p.get('highway'), 4), [local(c) for c in g['coordinates']]))
    geography, scene = read('art/tsinghua/geography.json'), read('art/environment/scene.json')
    out = dict(roads=[], kerbs=[], beds=[], frames=FRAMES, aprons=APRONS)
    moved = 0
    for name, section in SECTIONS.items():
        half, line = section['half'], Line(max((g for n, _, g in ways if n == name), key=len))
        start, end = section['run']
        out['roads'].append(dict(name=name, half=half, surface=section['surface'], from_=start,
                                 line=[line.beside(s, 0) for s in samples(start, end)]))
        # Where other ways cross each kerb, and how near the parallel ones run.
        gaps, near = {-1: [], 1: []}, {-1: [], 1: []}
        for other, width, g in ways:
            if other == name: continue
            for a, b in zip(g, g[1:]):
                n = math.dist(a, b)
                if n < .01: continue
                direction = (b[0] - a[0]) / n, (b[1] - a[1]) / n
                for k in range(math.ceil(n) + 1):
                    p = [a[i] + (b[i] - a[i]) * min(1, k / n) for i in (0, 1)]
                    off, s, u = line.foot(p)
                    if abs(off) > half + 6: continue
                    across = abs(direction[0] * u[1] - direction[1] * u[0]) > .5
                    side = 1 if off > 0 else -1
                    if across and abs(off) < half + 2.5: gaps[side].append((s - width / 2 - OPENING, s + width / 2 + OPENING))
                    elif not across and abs(off) > half: near[side].append((s, abs(off) - width / 2 - half))
        hedges = []
        for side in (-1, 1):
            merged = []
            for a, b in sorted(gaps[side]):
                if merged and a <= merged[-1][1] + 3: merged[-1][1] = max(b, merged[-1][1])
                else: merged.append([a, b])
            for first, last, wide in section['beds']:
                cuts = [first] + [v for a, b in merged for v in (a, b)] + [last]
                runs = [(max(a, first), min(b, last)) for a, b in zip(cuts[::2], cuts[1::2])]
                # A stretch without a bed is a run of its own.
                for sd, a0, b0 in section['bare']:
                    if sd == side:
                        runs = [r for a, b in runs for r in ((a, min(b, a0)), (max(a, a0), min(b, b0)), (max(a, b0), b)) if r[1] > r[0]]
                for a, b in runs:
                    if b - a < 3: continue
                    stations = samples(a, b)
                    out['kerbs'].append([line.beside(s, side * half) for s in stations])
                    bare = any(sd == side and a >= a0 - .1 and b <= b0 + .1 for sd, a0, b0 in section['bare'])
                    widths = [min([wide] + [w for at, w in near[side] if abs(at - s) < 6]) for s in stations]
                    if bare or min(widths) < .8: continue
                    out['beds'].append([[line.beside(s, side * half), line.beside(s, side * (half + w))] for s, w in zip(stations, widths)])
                    h0, h1, offset = section['hedge']
                    lo, hi = max(a + .6, h0), min(b - .6, h1)
                    if hi - lo > 3: hedges.append([line.beside(s, side * offset) for s in samples(lo, hi)])
        # The road's old kerb hedges stood on the new kerb line.
        def own(run): return all(abs(line.foot(p)[0]) < half + 1.2 for p in run)
        at = next((i for i, h in enumerate(scene['hedges']) if own(h)), len(scene['hedges']))
        rest = [h for h in scene['hedges'] if not own(h)]
        scene['hedges'] = rest[:at] + hedges + rest[at:]
        # Trunks stand just behind the kerb (photo), none on the carriageway.
        for trees in (geography['trees'], scene['avenueTrees'], scene['extraTrees']):
            for t in trees:
                off, s, _ = line.foot((t[1], t[2]))
                if start <= s <= end and abs(off) < half + .6:
                    t[1:3] = [round(v, 1) for v in line.beside(s, math.copysign(half + .85, off))]
                    moved += 1
    for road in out['roads']: road['from'] = road.pop('from_')
    write('art/tsinghua/road-sections.json', out)
    write('art/tsinghua/geography.json', geography); write('art/environment/scene.json', scene)
    print(len(out['kerbs']), 'kerb runs', len(out['beds']), 'beds', moved, 'trees moved off the carriageway')


if __name__ == '__main__':
    main()
