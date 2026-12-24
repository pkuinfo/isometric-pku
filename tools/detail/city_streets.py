"""City streets: the road network outside the campus ground as vector centrelines.

The city plane around both campuses used to carry its roads only as a soft 4 m raster
(art/environment/city-roads.webp, tools/detail/context_roads.py) drawn as a pale grey ghost that
dissolved with distance from the campus: 北四环, 中关村大街, 颐和园路 and the rest were hard to find.
Off the campus ground the map now simplifies buildings and land cover, not roads: every street from
residential up keeps its real carriageway as asphalt with the campus streets' look, drawn from these
centrelines by src/orbit/orbit-city-streets.js (identical at every zoom: the ribbon is widened to at
least about a pixel and its contrast scaled by the true width, never swapped for another layer).

Input: the OSM map API tiles cached by context_roads.py (same BOUNDS). Output:
art/environment/city-streets.bin.gz, a list of polylines

    header  int32 count
    per polyline: uint16 points, uint8 class, uint8 lanes, uint8 flags, uint8 halfWidth×8,
                  int32 x×4, int32 z×4 (first point), then int16 deltas×4 per further point,
                  then one uint8 per segment: 1 = lane markings, 0 = junction (no markings).

class 0 major (motorway, trunk, primary, secondary and their links), 1 tertiary, 2 minor
(unclassified, residential, living_street). flags bit 0 oneway, bits 1–3 draw layer (bridge/layer),
bit 4 overpass drawn at grade (see at_grade()), bit 5 drawn across the campus ground, bit 6 slip road
(highway=*_link: drawn under the carriageways of its layer, whatever its class).

Behind the polylines stand the deck heights of 北四环's interchanges (tools/detail/city_ramps.py,
run at the end of this tool).

Overpasses: the city's road bridges over another carriageway (中关村大街 over 北四环 at 四通桥, the
G7 over 信息路) are drawn at grade, whole, over the road they cross (the higher layer wins the depth
test): the image an orthophoto gives, with no deck floating on stubs. Their baked campus decks
(tools/detail/bridge_decks.py, same rule) are left to the fixed-angle map, and their ribbons are not
cut at the campus ground, which has no street of its own there.

Centrelines are cut where the campus ground (ground-extent.png signed distance > INSIDE m) draws a
carriageway of its own (carriageways()): there the campus street meshes draw the road, and the city
ribbon runs INSIDE metres under the ground's own fading edge, so the two meet with no gap. A street
the ground has no carriageway mesh for runs on across it (flag bit 5), instead of ending at its edge
and leaving only the terrain's faint ink band.

Usage: python3 tools/detail/city_streets.py <osm tile cache>
"""
import argparse
import gzip
import json
import struct
import xml.etree.ElementTree as ET
from collections import defaultdict
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage
from shapely.geometry import LineString, MultiLineString, Point, box, shape
from shapely.ops import unary_union
from rasterio.features import shapes
from affine import Affine

ROOT = Path(__file__).resolve().parents[2]
BOUNDS = (-7500, -7650, 8700, 5850)
INSIDE = 9.0        # metres the city ribbon runs under the campus ground's edge
MERGE = 30.0        # degrees: ways meeting a road within this angle merge into it (no junction)
DRAWN = 2           # metres a campus carriageway is widened when cutting city ribbons at it
CLASS = {'motorway': 0, 'trunk': 0, 'primary': 0, 'secondary': 0, 'tertiary': 1,
         'unclassified': 2, 'residential': 2, 'living_street': 2}
# Default lanes (all directions) where OSM has no lanes tag; one-way carriageways in brackets.
LANES = {'motorway': (3, 3), 'trunk': (6, 3), 'primary': (4, 3), 'secondary': (4, 2), 'tertiary': (2, 2),
         'unclassified': (2, 1), 'residential': (2, 1), 'living_street': (1, 1)}
LANE_WIDTH = {0: 3.5, 1: 3.25, 2: 2.9}


def width_of(tags, hw, oneway, lanes):
    raw = tags.get('width', '').replace('m', '').strip()
    try:
        w = float(raw)
        if 3 <= w <= 60:
            return w
    except ValueError:
        pass
    cls = CLASS[hw]
    if hw == 'living_street':
        return 4.5
    return lanes * LANE_WIDTH[cls] + (1.0 if oneway else 1.5)


def ground_inside():
    """Polygon where the campus ground stands more than INSIDE m in (ground-extent.png)."""
    geo = json.loads((ROOT / 'art/tsinghua/geography.json').read_text())
    west, north, east, south = geo['bounds']
    sd = (np.asarray(Image.open(ROOT / 'art/tsinghua/ground-extent.png').convert('L'), dtype=np.float32) - 128) / 4
    h, w = sd.shape
    inside = (sd > INSIDE).astype(np.uint8)
    t = Affine((east - west) / w, 0, west, 0, (south - north) / h, north)
    polys = [shape(g) for g, v in shapes(inside, mask=inside > 0, transform=t) if v == 1]
    return unary_union(polys).buffer(0)


def carriageways(ground):
    """Where the campus ground draws a carriageway of its own: the Tsinghua street mesh's
    carriageways (art/tsinghua/street-mesh.bin.gz style 1), PKU's asphalt paving
    (art/3d/paving.bin.gz slot 1) and the measured PKU streets (art/3d/surfaces.json streets),
    widened DRAWN metres and kept inside the ground. Elsewhere on the ground (双清路's south section,
    清华西路 to 清华西门, 清华南路, 海淀路 west of 北大南门) no campus mesh draws the road and the terrain
    showed only a faint ink band: the city ribbon runs on through there instead of stopping at the
    ground's edge."""
    from rasterio.features import rasterize
    from shapely.geometry import Polygon
    geo = json.loads((ROOT / 'art/tsinghua/geography.json').read_text())
    west, north, east, south = geo['bounds']
    w, h = east - west, south - north           # 1 m cells
    t = Affine(1, 0, west, 0, 1, north)
    tri = np.frombuffer(gzip.decompress((ROOT / 'art/tsinghua/street-mesh.bin.gz').read_bytes()), '<i4').reshape(-1, 7)
    thu = tri[tri[:, 6] == 1, :6].reshape(-1, 3, 2) / 100
    pack = np.dtype([('coords', '<i2', (3, 2)), ('slot', '<u2')])
    pav = np.frombuffer(gzip.decompress((ROOT / 'art/3d/paving.bin.gz').read_bytes()), pack)
    pku = pav['coords'][pav['slot'] == 1] / 16
    q = np.concatenate([thu, pku])
    area = (q[:, 1, 0] - q[:, 0, 0]) * (q[:, 2, 1] - q[:, 0, 1]) - (q[:, 1, 1] - q[:, 0, 1]) * (q[:, 2, 0] - q[:, 0, 0])
    geoms = [Polygon(t) for t in q[np.abs(area) > 1e-3]]
    for street in json.loads((ROOT / 'art/3d/surfaces.json').read_text())['streets']:
        geoms.append(LineString(street['points']).buffer(street['width'] / 2, cap_style=2))
    mask = rasterize(((g, 1) for g in geoms), out_shape=(h, w), transform=t, all_touched=True, dtype='uint8')
    mask = ndimage.binary_dilation(mask, iterations=DRAWN).astype(np.uint8)
    polys = [shape(g) for g, v in shapes(mask, mask=mask > 0, transform=t) if v == 1]
    shape_ = unary_union(polys).buffer(0).simplify(.5).intersection(ground)
    return [g for g in getattr(shape_, 'geoms', [shape_]) if g.geom_type == 'Polygon' and g.area > 1]


def corridors():
    """Measured carriageways the campus street meshes draw (the 颐和园路 / 成府路 cross-sections and
    中关村北大街, art/3d/surfaces.json and data/zhongguancun-avenue.json). They continue past the
    campus ground's edge, where the city ribbon used to take over with its own estimated width and
    tone: a step in the road's edge and shade at the ground's last metres."""
    from shapely.geometry import Polygon
    polys = []
    for road in json.loads((ROOT / 'art/3d/surfaces.json').read_text())['citySections']:
        rows = road['sections']
        xy = (lambda s_, o: (s_, o)) if road['axis'] == 'x' else (lambda s_, o: (o, s_))
        ring = [xy(r[0], r[1]) for r in rows] + [xy(r[0], r[4]) for r in rows[::-1]]
        polys.append(Polygon(ring).buffer(0))
    rows = json.loads((ROOT / 'data/zhongguancun-avenue.json').read_text())['sections']
    polys.append(Polygon([(r[1], r[0]) for r in rows] + [(r[3], r[0]) for r in rows[::-1]]).buffer(0))
    return unary_union(polys)


def at_grade():
    """Way ids of road and cycle bridges that cross another road (data/bridge-crossings.json)."""
    rows = json.loads((ROOT / 'data/bridge-crossings.json').read_text())
    return {r['id'].removeprefix('way/') for r in rows
            if r['owner'] == 'deck' and r['crossedRoads'] and r['type'] not in ('footway', 'steps', 'path', 'pedestrian')}


def ways(cache):
    coords, seen = {}, {}
    for file in sorted(cache.glob('city-roads-*.osm.gz')):
        raw = ET.parse(gzip.open(file))
        for r in raw.findall('node'):
            coords[r.get('id')] = ((float(r.get('lon')) - 116.304) * 85403.82, (39.992 - float(r.get('lat'))) * 111034.48)
        for way in raw.findall('way'):
            ident = way.get('id')
            if ident in seen:
                continue
            t = {v.get('k'): v.get('v') for v in way.findall('tag')}
            link = t.get('highway', '').endswith('_link')
            hw = t.get('highway', '').removesuffix('_link')
            if hw not in CLASS or t.get('area') == 'yes' or t.get('tunnel') in ('yes', 'building_passage'):
                continue
            if t.get('access') == 'private' and CLASS[hw] == 2:
                continue
            refs = [r.get('ref') for r in way.findall('nd')]
            seen[ident] = (t, hw, link, refs, ident)
    return coords, seen


def attributes(t, hw, link):
    oneway = t.get('oneway') in ('yes', '1', '-1') or hw == 'motorway' or t.get('junction') == 'roundabout'
    try:
        lanes = max(1, min(10, int(float(t.get('lanes', '').split(';')[0]))))
    except ValueError:
        lanes = 1 if link else LANES[hw][1 if oneway else 0]
    # lanes=1 on a two-way tertiary or larger road is a tagging slip (双清路's south section: one
    # lane in OSM, a divided multi-lane road in the imagery): the class default instead.
    if lanes == 1 and not oneway and not link and CLASS[hw] <= 1:
        lanes = LANES[hw][0]
    try:
        layer = max(0, min(7, int(t.get('layer', '0')) + (1 if t.get('bridge') not in (None, 'no') else 0)))
    except ValueError:
        layer = 1 if t.get('bridge') not in (None, 'no') else 0
    return CLASS[hw], lanes, oneway, layer, round(width_of(t, hw, oneway, lanes) / 2, 2)


def chains(coords, raw):
    """Ways with the same cross-section that simply continue each other become one polyline, so
    lane markings and the ribbon run on through OSM's way splits instead of breaking there."""
    items = []
    over = at_grade()
    for t, hw, link, refs, ident in raw.values():
        refs = [r for r in refs if r in coords]
        if len(refs) < 2:
            continue
        if t.get('oneway') == '-1':
            refs = refs[::-1]
        items.append([attributes(t, hw, link) + (ident in over, link), refs])
    use = defaultdict(int)
    for _, refs in items:
        for r in set(refs):
            use[r] += 1
    ends = defaultdict(list)
    for k, (_, refs) in enumerate(items):
        ends[refs[0]].append(k)
        ends[refs[-1]].append(k)
    alive = [True] * len(items)
    for node, ks in list(ends.items()):
        ks = [k for k in ks if alive[k]]
        if use[node] != 2 or len(ks) != 2 or ks[0] == ks[1]:
            continue
        i, j = ks
        A, B = items[i], items[j]
        if A[0] != B[0]:
            continue
        # Not through a sharp turn (a ramp joining its road at a node): the mitred join there
        # spiked into an arrowhead up to twice the road's width.
        def heading(refs):
            a, b = (refs[1], refs[0]) if refs[0] == node else (refs[-2], refs[-1])
            dx, dz = coords[b][0] - coords[a][0], coords[b][1] - coords[a][1]
            l = float(np.hypot(dx, dz)) or 1.0
            return dx / l, dz / l
        ha, hb = heading(A[1]), heading(B[1])
        # Both headings point away from the node: a straight run has them opposite.
        if ha[0] * hb[0] + ha[1] * hb[1] > -.64:
            continue
        oneway = A[0][2]
        ra, rb = A[1], B[1]
        if ra[-1] == node and rb[0] == node:
            merged = ra + rb[1:]
        elif rb[-1] == node and ra[0] == node:
            merged = rb + ra[1:]
        elif oneway:
            continue
        elif ra[-1] == node and rb[-1] == node:
            merged = ra + rb[::-1][1:]
        else:
            merged = ra[::-1] + rb[1:]
        A[1] = merged
        alive[j] = False
        for e in (merged[0], merged[-1]):
            ends[e] = [i if k == j else k for k in ends[e]]
    items = [it for k, it in enumerate(items) if alive[k]]
    use = defaultdict(int)
    for _, refs in items:
        for r in refs:
            use[r] += 1
    return items, use


def deck_fill(items, coords):
    """One deck under each group of at-grade overpass carriageways: OSM maps 四通桥's deck as six
    separate ways (main lanes, side lanes, ramps) a few metres apart, and drawn alone they read as
    loose strips. The group's ribbons are joined (gaps under 8 m closed) and the outline filled with
    unmarked 3 m strips along the group's direction, drawn under the carriageways."""
    lines = [(LineString([coords[r] for r in refs]), a[4], a[3]) for a, refs in items if a[5]]
    if not lines:
        return []
    shape_ = unary_union([l.buffer(h, cap_style=2) for l, h, _ in lines]).buffer(4, join_style=2).buffer(-4, join_style=2)
    out = []
    for poly in getattr(shape_, 'geoms', [shape_]):
        mine = [(l, lay) for l, h, lay in lines if l.intersects(poly)]
        # Mean direction of the group's ways.
        dx = sum((l.coords[-1][0] - l.coords[0][0]) * (1 if (l.coords[-1][1] - l.coords[0][1]) >= 0 else -1) for l, _ in mine)
        dz = sum(abs(l.coords[-1][1] - l.coords[0][1]) for l, _ in mine)
        n = float(np.hypot(dx, dz)) or 1
        ux, uz = dx / n, dz / n
        cx, cz = poly.centroid.x, poly.centroid.y
        reach = float(np.hypot(poly.bounds[2] - poly.bounds[0], poly.bounds[3] - poly.bounds[1]))
        layer = max(lay for _, lay in mine)
        k = -reach
        while k <= reach:
            ox, oz = cx - uz * k, cz + ux * k
            seg = LineString([(ox - ux * reach, oz - uz * reach), (ox + ux * reach, oz + uz * reach)]).intersection(poly.buffer(-1.5))
            for part in getattr(seg, 'geoms', [seg]):
                if part.is_empty or part.geom_type != 'LineString' or part.length < 3:
                    continue
                q = [tuple(c) for c in part.coords]
                out.append((2, 1, 1 | (layer << 1) | 16, 1.6, q, [0] * (len(q) - 1)))
            k += 2.8
    return out


def build(cache):
    coords, raw = ways(cache)
    ground = ground_inside()
    # The ground's own carriageways; the rest of the ground (sd > 0) is where ribbons now run on.
    drawn = carriageways(ground)
    from shapely import STRtree
    drawn_tree = STRtree(drawn)
    onground = ground.buffer(INSIDE)
    world = box(*BOUNDS)
    items, use = chains(coords, raw)
    widest = defaultdict(float)
    for attrs, refs in items:
        for r in refs:
            widest[r] = max(widest[r], attrs[4])
    measured = corridors()
    # Undirected tangents of every polyline at each of its nodes: where all the other ways at a node
    # run within MERGE of this one (a slip road merging or diverging, a way split where the lane
    # count changes), the node is no junction for this road. Cut there, the main carriageway lost
    # every line (edge and lane paint) for its half width + 4 m each side of the ramp's node, ~25 m
    # of blank asphalt on 北四环 at each merge (reviewer V15); aerial photos show the main road's
    # lane lines running on up to the gore.
    tangents = defaultdict(list)
    for k, (_, refs) in enumerate(items):
        for i, r in enumerate(refs):
            a, b = coords[refs[max(0, i - 1)]], coords[refs[min(len(refs) - 1, i + 1)]]
            dx, dz = b[0] - a[0], b[1] - a[1]
            l = float(np.hypot(dx, dz)) or 1.0
            tangents[r].append((k, dx / l, dz / l))

    def merging(k, r):
        mine = [(x, z) for j, x, z in tangents[r] if j == k]
        if not mine:
            return False
        tx, tz = mine[0]
        return all(abs(tx * x + tz * z) > np.cos(np.radians(MERGE)) for j, x, z in tangents[r] if j != k)
    out, total, segs = [], 0, 0
    for item, ((cls, lanes, oneway, layer, hwid, over, link), refs) in enumerate(items):
        pts = [coords[r] for r in refs]
        # Junction stretches: no lane markings within the crossing road's half width + 2 m.
        line = LineString(pts)
        if line.length < 1:
            continue
        cuts = []
        acc = [0.0]
        for a, b in zip(pts, pts[1:]):
            acc.append(acc[-1] + float(np.hypot(b[0] - a[0], b[1] - a[1])))
        for k, r in enumerate(refs):
            if r in coords and use[r] > 1 and not merging(item, r):
                cuts.append((acc[min(k, len(acc) - 1)], widest[r] + 4.0))
        piece = line.intersection(world)
        if not over:
            # The ribbon's end runs on half a width (orbit-city-streets.js): stop that much short
            # of a measured carriageway, so the two meet edge to edge.
            near = drawn_tree.query(piece)
            if len(near):
                piece = piece.difference(unary_union([drawn[k] for k in near]))
            piece = piece.difference(measured.buffer(hwid, join_style=2))
        parts = list(piece.geoms) if isinstance(piece, MultiLineString) else [piece] if not piece.is_empty and piece.geom_type == 'LineString' else []
        for part in parts:
            if part.length < 2:
                continue
            p = [tuple(c) for c in part.coords]
            # Re-measure the junction stations along this part.
            start = line.project(Point(p[0]))
            stations = [(d - start, r) for d, r in cuts]
            # Split segments at junction-zone boundaries so each segment's marking flag is constant.
            q, flags, at = [p[0]], [], 0.0
            for a, b in zip(p, p[1:]):
                L = float(np.hypot(b[0] - a[0], b[1] - a[1]))
                if L < 1e-3:
                    continue
                marks = sorted({x for d, r in stations for x in (d - r, d + r) if at + .05 < x < at + L - .05})
                last = at
                for x in marks + [at + L]:
                    f = (x - at) / L
                    q.append((a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f))
                    mid = (last + x) / 2
                    flags.append(0 if any(abs(mid - d) < r for d, r in stations) else 1)
                    last = x
                at += L
            if len(q) < 2:
                continue
            # Flag 32: the ribbon crosses the campus ground (drawn there, not cut at its edge).
            inner = 32 if not over and part.intersects(onground) and part.intersection(onground).length > 1 else 0
            out.append((cls, lanes, (1 if oneway else 0) | (layer << 1) | (16 if over else 0) | inner | (64 if link else 0), hwid, q, flags))
            total += part.length
            segs += len(q) - 1
    out += deck_fill(items, coords)
    # Draw order: minor first, then by layer (bridges last), so major roads cover minor ends.
    out.sort(key=lambda r: ((r[2] >> 1) & 7, -r[0]))
    blob = bytearray(struct.pack('<i', len(out)))
    for cls, lanes, flags, hwid, q, marks in out:
        blob += struct.pack('<HBBBB', len(q), cls, lanes, flags, min(255, round(hwid * 8)))
        x0, z0 = round(q[0][0] * 4), round(q[0][1] * 4)
        blob += struct.pack('<ii', x0, z0)
        px, pz = x0, z0
        for x, z in q[1:]:
            xi, zi = round(x * 4), round(z * 4)
            dx, dz = xi - px, zi - pz
            # Long straight segments: deltas fit int16 (±8 km at 0.25 m).
            blob += struct.pack('<hh', dx, dz)
            px, pz = xi, zi
        blob += bytes(marks)
    dest = ROOT / 'art/environment/city-streets.bin.gz'
    dest.write_bytes(gzip.compress(bytes(blob), compresslevel=9, mtime=0))
    print(len(out), 'polylines', segs, 'segments', round(total / 1000), 'km', len(blob), 'bytes raw', dest.stat().st_size, 'gz')
    from city_ramps import apply
    apply(coords, raw, attributes)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('cache', type=Path)
    build(parser.parse_args().cache)
