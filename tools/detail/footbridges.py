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
# City footbridges beyond both campuses, each checked against the imagery before it is drawn (the
# city layer, tools/detail/city_blocks.py, stands around them now):
#   way/32954930  成府路 at 蓝旗营 (reviewer W6): Esri 0.23 m/px shows a red H — one deck across the
#                 road at x ≈ 1242, ramps east along both kerbs to x ≈ 1293, steps west (OSM 121511481/3).
CITY_CHECKED = {'way/32954930'}
RAMP_GAP = .5        # clear gap between switchback legs, metres
COLUMN_STEP = 10.0
FOOT = {'footway', 'steps', 'path', 'pedestrian', 'cycleway'}
# The street crossings campus_surfaces.py surveys (its MAJOR): skywalks between buildings over a
# residential lane are not street footbridges.
MAJOR = {'primary', 'secondary', 'tertiary', 'trunk', 'motorway', 'primary_link', 'secondary_link', 'trunk_link', 'motorway_link'}


def roads():
    """Motor carriageways at grade, and the footway/steps ways on bridges (pieces of footbridges
    that surfaces.json does not list: OSM's stair ways at the deck ends). Both OSM snapshots: the
    Tsinghua one covers 中关村北大街 north of 清华西门, beyond the PKU snapshot's belt."""
    out, foot, seen = [], [], set()
    roads.major = []
    for file in ('data/source.osm.gz', 'art/tsinghua/source.osm.gz'):
        src = ET.parse(gzip.open(ROOT / file))
        nodes = {n.get('id'): ((float(n.get('lon')) - 116.304) * 85403.82, (39.992 - float(n.get('lat'))) * 111034.48)
                 for n in src.findall('node')}
        for w in src.findall('way'):
            if w.get('id') in seen:
                continue
            t = {x.get('k'): x.get('v') for x in w.findall('tag')}
            refs = [n.get('ref') for n in w.findall('nd')]
            if not all(r in nodes for r in refs) or len(refs) < 2:
                continue
            seen.add(w.get('id'))
            p = [nodes[r] for r in refs]
            if t.get('highway') in MOTOR and t.get('bridge') in (None, 'no') and t.get('tunnel') in (None, 'no'):
                out.append(LineString(p))
                if t.get('highway') in MAJOR:
                    roads.major.append(LineString(p))
            elif t.get('highway') == 'steps' or (t.get('highway') in FOOT and t.get('bridge') not in (None, 'no')):
                foot.append(('way/' + w.get('id'), t.get('highway'), [[round(x, 2), round(z, 2)] for x, z in p]))
    return out, foot


def outside(pieces, road, foot):
    """Footbridges beyond the PKU belt that surfaces.json (tools/detail/campus_surfaces.py) does not
    survey — the 中关村北大街 crossings north of 清华西门 (critique V9): baked as flat ribbons until
    now. Same rule as campus_surfaces.py: a bridge foot way that crosses a motor carriageway (away
    from its own ends) is a span; a bridge foot way that meets a span's vertex is split there into
    stair pieces."""
    known = {p['id'] for p in pieces}
    # Only ways the 3D map draws (data/bridge-crossings.json, tools/detail/bridge_layout.py): the
    # city's own footbridges beyond both campuses are not part of the street layer.
    drawn = {r['id'] for r in json.loads((ROOT / 'data/bridge-crossings.json').read_text()) if r['owner'] == 'deck'}
    drawn |= CITY_CHECKED
    cand = [(i, k, pts) for i, k, pts in foot if k in ('footway', 'path', 'pedestrian') and i not in known and i in drawn]
    def crossing(pts):
        line = LineString(pts)
        for r in roads.major:
            if not line.crosses(r):
                continue
            hit = line.intersection(r)
            if all(Point(e).distance(hit) >= 1 for e in (pts[0], pts[-1])):
                return True
        return False
    spans = [(i, pts) for i, k, pts in cand if crossing(pts)]
    # Any span vertex: OSM joins the stairs down to a median bus stop (中关村北大街's centre bus
    # lanes) mid-deck.
    ends = {tuple(q) for _, pts in spans for q in pts}
    out = [{'id': i, 'part': 'span', 'points': pts, 'width': 3.4} for i, pts in spans]
    span_ids = {i for i, _ in spans}
    for i, k, pts in cand:
        if i in span_ids:
            continue
        for ix, q in enumerate(pts):
            if tuple(q) not in ends:
                continue
            for seq in (pts[:ix + 1][::-1], pts[ix:]):
                if len(seq) > 1:
                    out.append({'id': i, 'part': 'stairs', 'points': seq, 'width': 2.65})
    return out


def attached(pieces, foot):
    """Bridge foot ways that start or end on a footbridge's own points belong to that footbridge:
    OSM maps the other sides of a deck as separate footways (the 四通桥 ring): they join the bridge
    as spans. Steps are attached later, to deck vertices only (stairs())."""
    known = {p['id'] for p in pieces}
    ends = [tuple(q) for p in pieces for q in p['points']]
    extra = []
    for ident, kind, pts in foot:
        if ident in known or kind == 'steps':
            continue
        for k in (0, -1):
            hit = next((e for e in ends if math.dist(e, pts[k]) < .3), None)
            if hit is None:
                continue
            pts = pts if k == 0 else pts[::-1]
            pts[0] = list(hit)
            extra.append({'id': ident, 'part': 'stairs' if kind == 'steps' else 'span', 'points': pts,
                          'width': 2.3 if kind == 'steps' else 3.0})
            break
    return extra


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


def stairs(decks, steps, width):
    """Steps ways that start on a deck vertex are the bridge's stair flights (OSM maps them as
    separate ways, bridge-tagged or not: 中关村北大街 south, the 四通桥 ring)."""
    out, used = [], []
    vertices = [tuple(p) for d in decks for p in d]
    for ident, _, pts in steps:
        for k in (0, -1):
            hit = next((v for v in vertices if math.dist(v, pts[k]) < .3), None)
            if hit is None:
                continue
            far = pts[-1] if k == 0 else pts[0]
            d = unit(hit, far)
            out.append({'at': list(hit), 'dir': [round(d[0], 4), round(d[1], 4)], 'width': 2.3})
            used.append(ident)
            break
    return out, used


def build():
    road, foot = roads()
    pieces = json.loads((ROOT / 'art/3d/surfaces.json').read_text())['bridges']
    extra = attached(pieces, foot)
    pieces += extra
    beyond = outside(pieces, road, foot)
    pieces += beyond
    extra += beyond
    crosses = lambda a, b: any(LineString([a, b]).crosses(r) for r in road)
    result, steps_owned = [], []
    known = {p['id'] for p in pieces}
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
            # An arm too short to be a ramp (< 3 m, a corner of a ring) stays part of the deck.
            if sum(math.dist(a, b) for a, b in zip(pts, pts[1:first + 1])) < 3:
                first = 0
            if sum(math.dist(a, b) for a, b in zip(pts[last + 1:], pts[last + 2:])) < 3:
                last = len(over) - 1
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
        found, used = stairs(decks, [f for f in foot if f[1] == 'steps' and f[0] not in known], width)
        # The same flight already given by a stairs piece of surfaces.json.
        found = [f for f in found if not any(math.dist(f['at'], g['at']) < 1 and f['dir'][0] * g['dir'][0] + f['dir'][1] * g['dir'][1] > .8 for g in flights)]
        flights += found
        steps_owned.extend(used)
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
    owned = sorted({p['id'] for p in extra} | set(steps_owned))
    (ROOT / 'art/3d/footbridges.json').write_text(json.dumps({'bridges': result, 'owned': owned}, ensure_ascii=False, separators=(',', ':')) + '\n')
    for b in result:
        print(b['id'], len(b['decks']), 'decks', len(b['flights']), 'flights', len(b['ramps']), 'ramps', len(b['piers']), 'piers')


if __name__ == '__main__':
    build()
