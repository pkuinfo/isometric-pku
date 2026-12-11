"""Pedestrian overpasses (天桥) as structures: decks, stair flights, switchback ramps and piers.

OSM maps each footbridge as footway centrelines tagged bridge=yes (art/3d/surfaces.json `bridges`,
tools/detail/campus_surfaces.py): a span way across the road, often continuing down its ramps, and
short "stairs" pieces from the deck ends to the pavement. The 3D map drew every span way flat at
deck height and every stairs piece as one long slope: the switchback ramps of the 中关村北大街,
万泉河路 and 颐和园路 bridges stood as flat rounded slabs with railings at deck height, and the stair
pieces (15–90 m of footway, not the flights themselves) became long ramps.

The rule here, for every bridge:
- the deck is the stretch of the bridge's ways that crosses a mapped carriageway (OSM motor roads
  within the map), flat at the deck height, square across the road on a pier at each end;
- a span way's remaining arms are ramps: they descend from the deck end to the ground at their far
  end along their length, the legs of a switchback pushed apart side by side (OSM draws the legs on
  top of each other) and joined by a flat landing at each turn, carried on columns every ~10 m;
- a stairs piece is a stair flight leaving the deck end along the piece's direction: 0.15 m risers,
  0.30 m treads, a 1.5 m landing halfway, as long as the rise needs (the rest of the piece is
  pavement); a stairs piece that itself crosses a carriageway (北四环) is deck.

Output: art/3d/footbridges.json — per bridge {id, width, decks: [polyline], flights: [{at, dir,
width}], ramps: [{points, width, landings}], piers: [[x, z]]}; heights are the renderer's
(src/orbit/orbit-surfaces.js), from the terrain under the deck.

Usage: python3 tools/detail/footbridges.py
"""
import gzip
import json
import math
import xml.etree.ElementTree as ET
from pathlib import Path

from shapely.geometry import LineString, Point

ROOT = Path(__file__).resolve().parents[2]
MOTOR = {'motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'unclassified', 'residential',
         'motorway_link', 'trunk_link', 'primary_link', 'secondary_link', 'tertiary_link'}
RAMP_GAP = .5        # clear gap between switchback legs, metres
COLUMN_STEP = 10.0


def roads():
    src = ET.parse(gzip.open(ROOT / 'data/source.osm.gz'))
    nodes = {n.get('id'): ((float(n.get('lon')) - 116.304) * 85403.82, (39.992 - float(n.get('lat'))) * 111034.48)
             for n in src.findall('node')}
    out = []
    for w in src.findall('way'):
        t = {x.get('k'): x.get('v') for x in w.findall('tag')}
        if t.get('highway') in MOTOR and t.get('bridge') in (None, 'no') and t.get('tunnel') in (None, 'no'):
            p = [nodes[n.get('ref')] for n in w.findall('nd') if n.get('ref') in nodes]
            if len(p) > 1:
                out.append(LineString(p))
    return out


def groups(pieces):
    """Pieces that share an end point belong to one bridge."""
    key = lambda p: (round(p[0], 1), round(p[1], 1))
    parent = list(range(len(pieces)))

    def find(i):
        while parent[i] != i:
            parent[i] = parent[parent[i]]
            i = parent[i]
        return i
    ends = {}
    for i, piece in enumerate(pieces):
        for p in piece['points']:
            k = key(p)
            if k in ends:
                parent[find(i)] = find(ends[k])
            else:
                ends[k] = i
    out = {}
    for i in range(len(pieces)):
        out.setdefault(find(i), []).append(pieces[i])
    return list(out.values())


def unit(a, b):
    dx, dz = b[0] - a[0], b[1] - a[1]
    l = math.hypot(dx, dz) or 1
    return dx / l, dz / l


def separate(arm, width):
    """Push the legs of a switchback apart so they stand side by side, not on top of each other."""
    pts = [list(p) for p in arm]
    legs = []
    # Legs: runs of segments within 45° of each other.
    start = 0
    for k in range(1, len(pts) - 1):
        a, b = unit(pts[k - 1], pts[k]), unit(pts[k], pts[k + 1])
        if a[0] * b[0] + a[1] * b[1] < .7:
            legs.append((start, k))
            start = k
    legs.append((start, len(pts) - 1))
    long_legs = [(s, e) for s, e in legs if math.dist(pts[s], pts[e]) > 6]
    for (s0, e0), (s1, e1) in zip(long_legs, long_legs[1:]):
        d0, d1 = unit(pts[s0], pts[e0]), unit(pts[s1], pts[e1])
        if d0[0] * d1[0] + d0[1] * d1[1] > -.8:
            continue
        line = LineString([pts[s0], pts[e0]])
        mid = [(pts[s1][0] + pts[e1][0]) / 2, (pts[s1][1] + pts[e1][1]) / 2]
        n = (-d0[1], d0[0])
        side = (mid[0] - pts[s0][0]) * n[0] + (mid[1] - pts[s0][1]) * n[1]
        sep = abs(side)
        need = width + RAMP_GAP
        if sep >= need:
            continue
        sign = 1 if side >= 0 else -1
        shift = (need - sep) * sign
        # The turn and everything after it moves out; the turn becomes a landing as wide as both legs.
        for k in range(e0, len(pts)):
            f = 1.0 if k >= s1 else .5
            pts[k][0] += n[0] * shift * f
            pts[k][1] += n[1] * shift * f
    return [[round(x, 2), round(z, 2)] for x, z in pts]


def build():
    road = roads()
    pieces = json.loads((ROOT / 'art/3d/surfaces.json').read_text())['bridges']
    crosses = lambda a, b: any(LineString([a, b]).crosses(r) for r in road)
    result = []
    for group in groups(pieces):
        width = max(p['width'] for p in group if p['part'] == 'span') if any(p['part'] == 'span' for p in group) else 3.4
        decks, flights, ramps, piers = [], [], [], []
        for piece in group:
            pts = piece['points']
            over = [crosses(a, b) for a, b in zip(pts, pts[1:])]
            if piece['part'] == 'stairs' and not any(over):
                d = unit(pts[0], pts[-1])
                flights.append({'at': pts[0], 'dir': [round(d[0], 4), round(d[1], 4)], 'width': piece['width']})
                continue
            if not any(over):
                over = [True] * len(over)
            first, last = over.index(True), len(over) - 1 - over[::-1].index(True)
            deck = pts[first:last + 2]
            decks.append(deck)
            for arm in (pts[:first + 1][::-1], pts[last + 1:]):
                if len(arm) < 2 or sum(math.dist(a, b) for a, b in zip(arm, arm[1:])) < 3:
                    continue
                ramps.append({'points': separate(arm, piece['width']), 'width': piece['width']})
        # An arm that joins two decks is part of the deck (the corner of an L-shaped bridge).
        ends = lambda: [tuple(d[0]) for d in decks] + [tuple(d[-1]) for d in decks]
        for ramp in list(ramps):
            if tuple(ramp['points'][-1]) in ends() and tuple(ramp['points'][0]) in ends():
                ramps.remove(ramp)
                decks.append(ramp['points'])
        # Too short to ramp at 1:8 (a 5 m rise needs ~40 m): a stair flight along the arm instead.
        for ramp in list(ramps):
            pts = ramp['points']
            if sum(math.dist(a, b) for a, b in zip(pts, pts[1:])) < 40:
                ramps.remove(ramp)
                d = unit(pts[0], pts[1])
                flights.append({'at': pts[0], 'dir': [round(d[0], 4), round(d[1], 4)], 'width': max(2.65, ramp['width'] - .6)})
        # A deck end with nothing attached and no other deck there gets a flight straight on.
        used = [tuple(f['at']) for f in flights] + [tuple(r['points'][0]) for r in ramps]
        for deck in decks:
            for end, prev in ((deck[0], deck[1]), (deck[-1], deck[-2])):
                if tuple(end) in used or [tuple(end) for e in ends() if e == tuple(end)].__len__() > 1:
                    continue
                d = unit(prev, end)
                flights.append({'at': end, 'dir': [round(d[0], 4), round(d[1], 4)], 'width': 2.85})
                used.append(tuple(end))
        piers = [p for d in decks for p in (d[0], d[-1])]
        for ramp in ramps:
            # Columns every ~10 m (the renderer drops those where the ramp is near the ground).
            pts = ramp['points']
            ramp['columns'] = []
            for a, b in zip(pts, pts[1:]):
                n = max(1, int(math.dist(a, b) // COLUMN_STEP))
                for k in range(1, n + 1):
                    ramp['columns'].append([round(a[0] + (b[0] - a[0]) * k / n, 2), round(a[1] + (b[1] - a[1]) * k / n, 2)])
        result.append({'id': group[0]['id'], 'width': width, 'decks': decks, 'flights': flights, 'ramps': ramps,
                       'piers': [[round(x, 2), round(z, 2)] for x, z in piers]})
    (ROOT / 'art/3d/footbridges.json').write_text(json.dumps({'bridges': result}, ensure_ascii=False, separators=(',', ':')) + '\n')
    for b in result:
        print(b['id'], len(b['decks']), 'decks', len(b['flights']), 'flights', len(b['ramps']), 'ramps', len(b['piers']), 'piers')


if __name__ == '__main__':
    build()
