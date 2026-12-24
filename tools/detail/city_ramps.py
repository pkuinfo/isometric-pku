"""Deck heights of the grade-separated interchanges on 北四环 (万泉河桥, 海淀桥, 彩和坊桥).

city-streets.bin.gz draws every road on the ground. At these three structures the main lanes and
the ramps run over other roads on decks (satellite imagery; OSM bridge=yes, layer=1/2), and drawn
flat they crossed the carriageways below at grade (reviewer V15). This tool gives the ribbons there
a height and stores it behind the polylines (see write()).

What is sourced and what is assumed:
  plan        OSM centrelines, as every city street; checked against satellite imagery.
  deck order  OSM layer tags. They give the order of the decks only, not their heights.
  clearance   the signed limit of the road underneath where OSM has maxheight (2–4 m there) plus
              SIGN_MARGIN; otherwise CLEARANCE, the 4.5 m standard for urban trunk roads. Assumed.
  structure   DEPTH for girder and paving. Assumed.
  approaches  the deck falls from the crossing at GRADE until it meets the ground. Assumed.
So a deck stands no higher than the crossing under it needs: its height is a consistent minimum,
not a survey. Bridges that only cross 万泉河 stay on the ground, as do all other interchanges and
四通桥, where the ring road runs in a cutting under a street at ground level.

Usage: python3 tools/detail/city_ramps.py <osm tile cache>     (city_streets.py runs it too)
"""
import argparse
import gzip
import heapq
import json
import struct
from collections import defaultdict
from pathlib import Path

import numpy as np
from shapely import STRtree
from shapely.geometry import LineString, Point, box

ROOT = Path(__file__).resolve().parents[2]
FILE = ROOT / 'art/environment/city-streets.bin.gz'
REGION = box(-1700, 640, 60, 1500)   # both interchanges with their approaches
CLEARANCE = 4.5
SIGN_MARGIN = .3     # metres a deck's soffit stands above the signed limit
DEPTH = 1.5
GRADE = .04          # main lanes and ramps alike
STEEP = .08          # steepest fall allowed where a ramp has to reach a street at ground level
STEP = 4.0           # sampling along the centrelines
SPAN = 22.0          # metres between piers
MIN_WALL = .5        # no parapet or wall where the road is lower than this
FLAT = .05


def terrain():
    """The shipped terrain grid, interpolated as src/orbit/terrain-grid.js does."""
    info = json.loads((ROOT / 'art/tsinghua/geography.json').read_text())
    d = np.frombuffer((ROOT / 'art/tsinghua/terrain-delta.dat').read_bytes(), '<i2').reshape(info['rows'], info['cols'])
    h = np.cumsum(np.cumsum(d.astype(np.int64), 0), 1).astype(np.int16) / 100.0
    west, north = info['bounds'][:2]
    step, rows, cols = info['step'], info['rows'], info['cols']

    def height(x, z):
        u = min(max((x - west) / step, 0), cols - 1.00001)
        v = min(max((z - north) / step, 0), rows - 1.00001)
        i, j = int(u), int(v)
        a, b = u - i, v - j
        if a + b <= 1:
            return h[j, i] + (h[j, i + 1] - h[j, i]) * a + (h[j + 1, i] - h[j, i]) * b
        k = h[j + 1, i + 1]
        return k + (h[j + 1, i] - k) * (1 - a) + (h[j, i + 1] - k) * (1 - b)
    return height


def solve(coords, raw, attributes):
    """Samples of every drawn road in REGION: [x, z, y, ground, half, layer, class, link, way]."""
    ground = terrain()
    P, ways, nodes = [], [], defaultdict(list)
    for t, hw, link, refs, ident in raw.values():
        refs = [r for r in refs if r in coords]
        if len(refs) < 2 or not LineString([coords[r] for r in refs]).intersects(REGION):
            continue
        cls, lanes, oneway, layer, half = attributes(t, hw, link)
        if t.get('oneway') == '-1':
            refs = refs[::-1]
        way = {'id': ident, 'tags': t, 'free': link or cls == 0 and hw in ('motorway', 'trunk'), 'layer': layer,
               'half': half, 'key': (cls, layer, link), 'name': t.get('name', ''), 'samples': [], 'nodes': set(refs),
               'line': LineString([coords[r] for r in refs]), 'hw': hw}
        # Side streets keep to the ground; only main lanes, slip roads and road-over-road bridges rise.
        for a, b in zip(refs, refs[1:]):
            (ax, az), (bx, bz) = coords[a], coords[b]
            n = max(1, int(np.ceil(np.hypot(bx - ax, bz - az) / STEP)))
            for k in range(n + 1):
                if k == 0 and way['samples']:
                    continue
                x, z = ax + (bx - ax) * k / n, az + (bz - az) * k / n
                way['samples'].append(len(P))
                if k in (0, n):
                    nodes[a if k == 0 else b].append(len(P))
                P.append((x, z, len(ways)))
        ways.append(way)
    xy = np.array([p[:2] for p in P])
    owner = np.array([p[2] for p in P])
    g = np.array([ground(x, z) for x, z in xy])
    half = np.array([ways[o]['half'] for o in owner])

    lines = [w['line'] for w in ways]
    tree = STRtree(lines)
    crossings = []       # upper way, sample range, lower way, clearance
    for u, w in enumerate(ways):
        if not w['layer']:
            continue
        for v in tree.query(w['line']):
            low = ways[v]
            if low['layer'] >= w['layer'] or w['nodes'] & low['nodes']:
                continue
            hit = w['line'].intersection(low['line'])
            for p in getattr(hit, 'geoms', [hit]):
                if p.is_empty or p.geom_type != 'Point':
                    continue
                try:
                    sign = float(low['tags'].get('maxheight', ''))
                except ValueError:
                    sign = None
                clear = sign + SIGN_MARGIN if sign else CLEARANCE
                s = np.array(w['samples'])
                near = s[np.hypot(*(xy[s] - (p.x, p.y)).T) < low['half'] + 3]
                if not len(near):
                    near = s[[np.argmin(np.hypot(*(xy[s] - (p.x, p.y)).T))]]
                t = np.array(low['samples'])
                below = t[np.argmin(np.hypot(*(xy[t] - (p.x, p.y)).T))]
                crossings.append((u, near, v, below, clear, sign, (p.x, p.y)))
    for u, *_ in crossings:
        ways[u]['free'] = True
    free = np.array([ways[o]['free'] for o in owner])

    # Links between samples: along a way, at shared nodes, and across carriageways that lie side by
    # side (a ramp still beside its main road at the gore must share its height).
    links = defaultdict(list)

    def link(a, b, d):
        links[a].append((b, d))
        links[b].append((a, d))
    for w in ways:
        for a, b in zip(w['samples'], w['samples'][1:]):
            link(a, b, float(np.hypot(*(xy[a] - xy[b]))))
    for ids in nodes.values():
        for a, b in zip(ids, ids[1:]):
            link(a, b, 0.0)
    pts = [Point(*p) for p in xy]
    ptree = STRtree(pts)
    direction = np.zeros_like(xy)
    for w in ways:
        s = w['samples']
        for i, k in enumerate(s):
            d = xy[s[min(i + 1, len(s) - 1)]] - xy[s[max(i - 1, 0)]]
            direction[k] = d / (np.hypot(*d) or 1)
    crossing_pairs = {(u, v) for u, _, v, *_ in crossings} | {(v, u) for u, _, v, *_ in crossings}
    beside = []
    for k in np.nonzero(free)[0]:
        for j in ptree.query(pts[k].buffer(14)):
            if j <= k or owner[j] == owner[k] or not free[j] or (owner[k], owner[j]) in crossing_pairs:
                continue
            d = xy[j] - xy[k]
            # Touching carriageways that run together, abreast of each other.
            if abs(direction[k] @ direction[j]) > .9 and np.hypot(*d) < half[k] + half[j] + .6 and abs(d @ direction[k]) < STEP * .8:
                beside.append((k, j))
    for a, b in beside:
        link(a, b, 0.0)

    y = g.copy()

    def spread(seeds, value, slope, sign):
        """Largest (sign 1) or smallest (-1) field through the seeds that changes by slope at most."""
        best = np.full(len(xy), -np.inf)
        heap = []
        for s, v in zip(seeds, value):
            if sign * v > best[s]:
                best[s] = sign * v
                heapq.heappush(heap, (-best[s], s))
        while heap:
            v, s = heapq.heappop(heap)
            if -v < best[s]:
                continue
            for t, d in links[s]:
                if not free[t] or t == s:
                    continue
                w = best[s] - slope * d
                if w > best[t] + 1e-6:
                    best[t] = w
                    heapq.heappush(heap, (-w, t))
        return sign * best

    # Free samples at a node of a street that keeps to the ground are pinned there.
    pins = {i for ids in nodes.values() if any(not free[i] for i in ids) for i in ids if free[i]}
    pins = np.array(sorted(pins), int)
    ceiling = spread(pins, g[pins], STEEP, -1) if len(pins) else np.full(len(xy), np.inf)
    ceiling = np.where(np.isfinite(ceiling), ceiling, np.inf)
    spans = defaultdict(list)       # per bridge way: the sample ranges of its crossings
    for u, near, *_ in crossings:
        spans[u].append(near)
    need = {}
    for _ in range(6):
        need = {}
        for u, near, v, below, clear, sign, p in crossings:
            for k in near:
                need[k] = max(need.get(k, -np.inf), y[below] + clear + DEPTH)
        # A bridge does not touch down between two of its crossings: it runs level from one to the
        # next, at the lower of the two heights above ground.
        for u, ranges in spans.items():
            ranges = sorted(ranges, key=min)
            for a, b in zip(ranges, ranges[1:]):
                rise = min(min(need[k] - g[k] for k in a), min(need[k] - g[k] for k in b))
                for k in range(max(a) + 1, min(b)):
                    need[k] = max(need.get(k, -np.inf), g[k] + rise)
        seeds = list(need)
        high = spread(seeds, [need[k] for k in seeds], GRADE, 1)
        new = np.maximum(g, np.minimum(high, ceiling))
        new[~free] = g[~free]
        if np.abs(new - y).max() < .01:
            break
        y = new
    # Round the breaks in the profile (vertical curves), never below a crossing's clearance.
    floor = np.array([need.get(k, -np.inf) for k in range(len(xy))])
    base = y.copy()
    order = np.nonzero(free)[0]
    pinned = set(pins.tolist())
    for _ in range(60):
        nxt = y.copy()
        for k in order:
            if k in pinned or not links[k]:
                continue
            nxt[k] = .4 * y[k] + .6 * np.mean([y[t] for t, d in links[k] if free[t]] or [y[k]])
        y = np.maximum(np.maximum(nxt, floor), g)
        y = np.minimum(y, np.maximum(base + .6, g))
    y = np.where(free, y, g)
    # One height per shared node: ribbons that run on into each other meet without a hairline step.
    for ids in nodes.values():
        up = [k for k in ids if free[k]]
        if up and not pinned & set(up):
            y[up] = max(y[k] for k in up)
    return dict(xy=xy, y=y, g=g, half=half, owner=owner, ways=ways, crossings=crossings, direction=direction,
                free=free, ceiling=ceiling, need=need)


def read(blob):
    n = struct.unpack_from('<i', blob)[0]
    at, out = 4, []
    for _ in range(n):
        count, cls, lanes, flags, half = struct.unpack_from('<HBBBB', blob, at)
        x, z = struct.unpack_from('<ii', blob, at + 6)
        at += 14
        pts = [(x / 4, z / 4)]
        for k in range(count - 1):
            dx, dz = struct.unpack_from('<hh', blob, at)
            at += 4
            x += dx
            z += dz
            pts.append((x / 4, z / 4))
        marks = list(blob[at:at + count - 1])
        at += count - 1
        out.append([cls, lanes, flags, half, pts, marks])
    return out


def write(roads, lifts):
    """The polyline list of city_streets.py, then the lifted ones: int32 count and per polyline
    int32 index, uint16 per point (cm above the terrain grid), uint8 per segment (bit 0 parapet on
    the left edge, bit 1 on the right edge, bit 2 a pier under the segment's start)."""
    blob = bytearray(struct.pack('<i', len(roads)))
    for cls, lanes, flags, half, pts, marks in roads:
        blob += struct.pack('<HBBBB', len(pts), cls, lanes, flags, half)
        q = [(round(x * 4), round(z * 4)) for x, z in pts]
        blob += struct.pack('<ii', *q[0])
        for (ax, az), (bx, bz) in zip(q, q[1:]):
            blob += struct.pack('<hh', bx - ax, bz - az)
        blob += bytes(marks)
    blob += struct.pack('<i', len(lifts))
    for index, (cm, edges) in sorted(lifts.items()):
        blob += struct.pack('<i', index) + struct.pack(f'<{len(cm)}H', *cm) + bytes(edges)
    FILE.write_bytes(gzip.compress(bytes(blob), compresslevel=9, mtime=0))
    print(len(lifts), 'lifted polylines,', sum(len(c) for c, _ in lifts.values()), 'points;', len(blob), 'bytes raw', FILE.stat().st_size, 'gz')


def apply(coords, raw, attributes):
    s = solve(coords, raw, attributes)
    xy, y, g, owner, ways, direction = (s[k] for k in ('xy', 'y', 'g', 'owner', 'ways', 'direction'))
    ground = terrain()
    roads = read(gzip.decompress(FILE.read_bytes()))
    by_key = defaultdict(list)
    for k, o in enumerate(owner):
        by_key[ways[o]['key']].append(k)
    trees = {key: (np.array(ids), STRtree([Point(*xy[i]) for i in ids])) for key, ids in by_key.items()}

    def at(key, x, z, d):
        """Deck height at a point of a drawn ribbon, from the samples of its own OSM ways."""
        ids, tree = trees[key]
        near = ids[tree.query(Point(x, z).buffer(STEP * 1.6))]
        near = [k for k in near if abs(direction[k] @ d) > .8]
        best = None
        for k in near:
            r = xy[k] - (x, z)
            lateral = abs(r[0] * direction[k][1] - r[1] * direction[k][0])
            if lateral > .6:
                continue
            if np.hypot(*r) < .3:
                return y[k]
            w = 1 / (np.hypot(*r) + .05)
            best = (best[0] + w * y[k], best[1] + w) if best else (w * y[k], w)
        return None if best is None else best[0] / best[1]

    lifts, shapes = {}, {}
    for index, road in enumerate(roads):
        cls, lanes, flags, half, pts, marks = road
        key = (cls, (flags >> 1) & 7, bool(flags & 64))
        if key not in trees or flags & 16 or not LineString(pts).intersects(REGION):
            continue
        q, m = [pts[0]], []
        for a, b, mark in zip(pts, pts[1:], marks):
            n = max(1, int(np.ceil(np.hypot(b[0] - a[0], b[1] - a[1]) / 6)))
            for k in range(1, n + 1):
                p = (round((a[0] + (b[0] - a[0]) * k / n) * 4) / 4, round((a[1] + (b[1] - a[1]) * k / n) * 4) / 4)
                if p != q[-1]:
                    q.append(p)
                    m.append(mark)
        if len(q) < 2:
            continue
        ys = []
        for i, p in enumerate(q):
            d = np.subtract(q[min(i + 1, len(q) - 1)], q[max(i - 1, 0)])
            v = at(key, *p, d / (np.hypot(*d) or 1))
            ys.append(ground(*p) if v is None else max(v, ground(*p)))
        lift = np.array([a - ground(*p) for a, p in zip(ys, q)])
        if lift.max() < FLAT * 2:
            continue
        roads[index] = [cls, lanes, flags, half, q, m]
        shapes[index] = (np.array(q), np.array(ys), lift, half / 8)
    # Parapets: none where another carriageway runs on past the edge at the same height (gores,
    # merges), so no wall stands across a lane.
    segs = [(LineString([a, b]), i, k) for i, r in enumerate(roads) if LineString(r[4]).intersects(REGION)
            for k, (a, b) in enumerate(zip(r[4], r[4][1:]))]
    stree = STRtree([v[0] for v in segs])
    piers = 0
    for index, (q, ys, lift, half) in shapes.items():
        layer = (roads[index][2] >> 1) & 7
        edges, run = [], SPAN / 2
        for k in range(len(q) - 1):
            d = q[k + 1] - q[k]
            L = float(np.hypot(*d)) or 1
            n = np.array([-d[1], d[0]]) / L
            bits = 0
            mid, level = (q[k] + q[k + 1]) / 2, (ys[k] + ys[k + 1]) / 2

            def covered(p, reach, height):
                for j in stree.query(Point(*p).buffer(12)):
                    line, i, t = segs[j]
                    if i == index:
                        continue
                    if line.distance(Point(*p)) < roads[i][3] / 8 + reach:
                        other = (shapes[i][1][t] + shapes[i][1][t + 1]) / 2 if i in shapes else ground(*p)
                        if height(other):
                            return True
                return False
            if (lift[k] + lift[k + 1]) / 2 > MIN_WALL:
                for bit, sign in ((1, -1), (2, 1)):
                    p = mid + n * sign * (half + .4)
                    if not covered(p, .5, lambda o: abs(o - level) < 1.3):
                        bits |= bit
                run += L
                # Piers by rule every SPAN, clear of the carriageways underneath.
                if layer and run >= SPAN and lift[k] > 2.5 and not covered(q[k], 1.2, lambda o: o < ys[k] - 1.3):
                    bits |= 4
                    piers += 1
                    run = 0
            edges.append(bits)
        lifts[index] = ([int(round(max(0, v) * 100)) for v in lift], edges)
    write(roads, lifts)
    print(piers, 'piers')
    return s, roads, shapes


def report(s):
    ways, y, g = s['ways'], s['y'], s['g']
    print('crossings (upper way over lower way: clearance to the deck surface, need)')
    for u, near, v, below, clear, sign, p in s['crossings']:
        k = near[np.argmin(np.hypot(*(s['xy'][near] - p).T))]
        gap = y[k] - y[below]
        flag = '' if gap > clear + DEPTH - .25 else '  LOW'
        print(f"  {ways[u]['id']} L{ways[u]['layer']} over {ways[v]['id']} L{ways[v]['layer']} {ways[v]['name'] or ways[v]['hw']} at {p[0]:.0f},{p[1]:.0f}:"
              f" {gap:.1f} (need {clear + DEPTH:.1f}, {'signed ' + str(sign) if sign else 'standard'}), {y[k] - g[k]:.1f} above ground{flag}")
    steep = []
    for w in ways:
        i = w['samples']
        for a, b in zip(i, i[1:]):
            d = float(np.hypot(*(s['xy'][a] - s['xy'][b])))
            if s['free'][a] and d > 1.5 and max(y[a] - g[a], y[b] - g[b]) > .3:
                steep.append((abs(y[a] - y[b]) / d, w['id'], tuple(np.round(s['xy'][a]))))
    steep.sort(reverse=True)
    print('steepest', [(f'{v:.3f}', i, p) for v, i, p in steep[:12]])


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('cache', type=Path)
    from city_streets import attributes, ways as osm
    report(apply(*osm(parser.parse_args().cache), attributes)[0])
