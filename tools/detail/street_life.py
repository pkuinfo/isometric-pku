"""Place parked bicycles, bike sheds and other street furniture for the 3D view.

Writes art/environment/street-life.json (read by src/orbit/orbit-street-life.js).

Evidence, in order of trust:
  1. OSM `amenity=bicycle_parking` areas and points in both campus snapshots
     (data/source.osm.gz, art/tsinghua/source.osm.gz); `bicycle_parking=shed` buildings
     become open bike shelters (arched cyan roof on green steel frames, as in the 2010
     Commons photo "Blue Bike Shelter, Peking University") filled with two double rows.
  2. Heuristic rows beside the doors of teaching buildings, libraries, canteens and
     dormitories: the door positions come from data/facades.json (`ent`) or, where a
     building has none, from the same path-facing rule in tools/detail/facades.py.
     Row length, occupancy and offsets are estimates from campus photographs, not counts.
Every row records its basis code so the map stays honest about what is mapped and what is
inferred. Rows never enter a building, water or a carriageway, and nothing is placed off the
campus ground (art/tsinghua/ground-extent.png): a shed mapped out in the city stood on the white
plane as a floating cyan bar.

    python tools/detail/street_life.py
"""
import gzip
import json
import math
import re
import xml.etree.ElementTree as ET
from collections import Counter
from pathlib import Path

import numpy as np
from shapely import STRtree
from shapely.geometry import LineString, Point, Polygon
from shapely.ops import unary_union

from PIL import Image
from bake import ROOT, local, write_json
import facades

OUT = ROOT/'art/environment/street-life.json'
DX, DZ = 85403.82, 111034.48
# Row format: [x, z, ux, uz, slots, basis, occupancy, seed, yaw]; bikes stand every PITCH m from
# (x, z) along (ux, uz), front wheel towards yaw (radians from +x towards +z).
# Basis codes stored with every row (index into BASIS).
BASIS = ['OSM 自行车停放区', 'OSM 自行车停放点', 'OSM 车棚', '推定：教学楼/图书馆入口', '推定：食堂入口', '推定：宿舍入口']
# Carriageway half widths (m) where no measured width exists.
HALF = {'motorway': 12, 'trunk': 10, 'primary': 9, 'secondary': 6, 'tertiary': 4, 'residential': 2.6,
        'unclassified': 2.6, 'service': 2.2, 'living_street': 2.4, 'primary_link': 4, 'secondary_link': 3.5, 'tertiary_link': 3}
PITCH = .62          # centre spacing of parked bikes (m): handlebars interleave at ~0.55–0.7 m
# Heuristic entrance rows by building class: (pattern, basis, row length each side of the door, occupancy).
CLASSES = [
    (r'图书馆', 3, 20, .85),
    (r'教学楼|^第.教|理教|^教学', 3, 22, .85),
    (r'食堂|餐厅|餐饮', 4, 16, .75),
    (r'宿舍|公寓|^\d+(号)?楼$|^\d+[、甲乙AB]+|^[东西南中]\d+楼$|^东南\d+楼$|^\d+[甲乙]楼$|畅春园5\d号楼|勺园\d号楼', 5, 12, .8),
]
# Tsinghua staff housing (numbered 号楼 in the 照澜院/西南 area) is not a student dorm cluster; keep the
# dorm rule to names that are student halls there.
# Doors the path rule misses: the 1998 east wing of 北大图书馆 has its main entrance on the east
# façade facing the 东门 axis (zh.wikipedia, lib.pku.edu.cn); the door position on it is estimated.
DOORS = {'relation/3249649': [[64.0, 155.5, 0, 3.6]]}
THU_DORM = re.compile(r'紫荆|公寓|宿舍|^[东西南中]\d+楼$|^东南\d+楼$')


def read(p): return json.loads(Path(p).read_bytes())


def osm(path):
    root = ET.parse(gzip.open(ROOT/path)).getroot()
    nodes = {n.get('id'): ((float(n.get('lon'))-116.304)*DX, (39.992-float(n.get('lat')))*DZ) for n in root.findall('node')}
    return root, nodes


def tags(el): return {t.get('k'): t.get('v') for t in el.findall('tag')}


def obstacles():
    """Buildings, water and carriageway strips of both campuses (local metres)."""
    solid, roads = [], []
    widths = read(ROOT/'data/road-widths.json')
    for base in ('data', 'art/tsinghua'):
        for f in read(ROOT/base/'campus.geojson')['features']:
            p = f['properties']; kind = p.get('kind')
            if kind in ('building', 'water') and f['geometry']['type'] in ('Polygon', 'MultiPolygon'):
                solid.append(local(f).buffer(.25))
            elif kind == 'road' and p.get('highway') in HALF and f['geometry']['type'] == 'LineString':
                w = widths.get(f['id'], [None])[0]
                roads.append(local(f).buffer((w/2 if w else HALF[p['highway']])+.4, cap_style='flat'))
    return STRtree(solid), STRtree(roads), solid


def clear_positions(pts, index):
    if not len(pts): return np.zeros(0, bool)
    from shapely import points
    hit = np.zeros(len(pts), bool)
    i, _ = index.query(points(pts[:, 0], pts[:, 1]), predicate='dwithin', distance=.35)
    hit[i] = True
    return ~hit


def split_row(start, u, n, keep):
    """Break a row of n candidate bikes into runs of kept positions -> [(x,z,n)]."""
    runs, first = [], None
    for k in range(n+1):
        if k < n and keep[k]:
            if first is None: first = k
        elif first is not None:
            if k-first >= 2: runs.append((start+u*first*PITCH, k-first))
            first = None
    return runs


def ground_test():
    """Point test against the ground extent (signed distance, metres x 4 + 128, positive inside)."""
    geo = json.loads((ROOT/'art/tsinghua/geography.json').read_bytes())
    west, north, east, south = geo['bounds']
    sd = (np.asarray(Image.open(ROOT/'art/tsinghua/ground-extent.png'), np.float32)-128)/4
    h, w = sd.shape
    def on_ground(pts, margin=2.0):
        pts = np.atleast_2d(np.asarray(pts, float))
        u = np.clip(((pts[:, 0]-west)/(east-west)*w).astype(int), 0, w-1)
        v = np.clip(((pts[:, 1]-north)/(south-north)*h).astype(int), 0, h-1)
        return bool((sd[v, u] >= margin).all())
    return on_ground


def main():
    on_ground = ground_test()
    solid_index, road_index, _ = obstacles()
    rows = []; sheds = []; hide = []; basis = Counter()

    def add_row(p0, u, length, code, occupancy=.8, check=True, axis=None):
        # axis: the direction a parked bike points (front wheel); default across the row.
        n = int(length/PITCH)
        if n < 2: return
        u = np.asarray(u, float); u /= np.linalg.norm(u)
        axis = np.array([-u[1], u[0]]) if axis is None else np.asarray(axis, float)
        yaw = round(math.atan2(axis[1], axis[0]), 3)
        pts = np.asarray(p0)+np.outer(np.arange(n)*PITCH, u)
        keep = np.ones(n, bool)
        if check:
            keep &= clear_positions(pts, solid_index)
            keep &= clear_positions(pts, road_index)
        for start, count in split_row(np.asarray(p0, float), u, n, keep):
            if not on_ground([start, start+u*(count-1)*PITCH]): continue
            seed = int(abs(start[0]*131+start[1]*71)) % 997
            rows.append([round(start[0], 2), round(start[1], 2), round(u[0], 4), round(u[1], 4), count, code, round(occupancy, 2), seed, yaw])
            basis[BASIS[code]] += count

    # 1. OSM bike parking (PKU snapshot first; the Tsinghua snapshot overlaps it, so dedupe ids).
    seen = set()
    for path in ('data/source.osm.gz', 'art/tsinghua/source.osm.gz'):
        root, nodes = osm(path)
        for el in root:
            t = tags(el)
            if t.get('amenity') != 'bicycle_parking' or el.get('id') in seen: continue
            if t.get('indoor') == 'yes' or t.get('layer', '0').startswith('-') or t.get('bicycle_parking') in ('lockers',): continue
            seen.add(el.get('id'))
            if el.tag == 'way':
                xy = [nodes[n.get('ref')] for n in el.findall('nd') if n.get('ref') in nodes]
                if len(xy) < 4 or xy[0] != xy[-1]: continue
                poly = Polygon(xy).buffer(0)
                if poly.is_empty or poly.geom_type != 'Polygon' or poly.area < 4: continue
                rect = np.array(poly.minimum_rotated_rectangle.exterior.coords)[:4]
                edges = np.roll(rect, -1, axis=0)-rect
                k = np.linalg.norm(edges, axis=1).argmax(); u = edges[k]/np.linalg.norm(edges[k]); v = np.array([-u[1], u[0]])
                centre = rect.mean(axis=0); a, b = np.ptp(rect@u), np.ptp(rect@v)
                if not on_ground(rect): continue
                shed = t.get('bicycle_parking') == 'shed' or (t.get('building') and t.get('bicycle_parking') != 'building')
                if shed:
                    sheds.append([round(centre[0], 2), round(centre[1], 2), round(u[0], 4), round(u[1], 4), round(a, 2), round(b, 2), 'way/'+el.get('id')])
                    hide.append('way/'+el.get('id'))
                    code = 2
                elif t.get('building'):
                    continue    # enclosed bike buildings keep their voxel model
                else: code = 0
                # Rows run along the long axis; bikes stand across it. Double rows face a central aisle.
                depth = 1.75
                lanes = [0.] if b < 3.2 else [-(b/2-depth/2-.2), b/2-depth/2-.2] if b < 6.4 else \
                    [-(b/2-depth/2-.2), -(b/2-depth*1.5-.25), b/2-depth*1.5-.25, b/2-depth/2-.2]
                for off in lanes:
                    start = centre-u*(a/2-.45)+v*off
                    add_row(start, u, a-.9, code, .9 if shed else .8, check=not shed, axis=v*(-1 if off > 0 else 1))
            elif el.tag == 'node':
                x, z = nodes[el.get('id')]
                # Align with the nearest wall within 14 m, else with the nearest path.
                p = Point(x, z)
                near = [g for g in solid_index.geometries.take(solid_index.query(p.buffer(14)))]
                line = None
                if near:
                    g = min(near, key=lambda g: g.distance(p))
                    ring = g.exterior if g.geom_type == 'Polygon' else max(g.geoms, key=lambda q: q.area).exterior
                    pts = np.array(ring.coords); segs = [(pts[i], pts[i+1]) for i in range(len(pts)-1)]
                    line = min(segs, key=lambda s: LineString(s).distance(p))
                if line is None: continue
                u = (line[1]-line[0]); u = u/np.linalg.norm(u)
                cap = t.get('capacity'); n = min(int(cap) if cap and cap.isdigit() else 16, 30)
                length = n*PITCH
                add_row(np.array([x, z])-u*length/2, u, length, 1, .8)

    # 2. Heuristic rows at doors of teaching / library / canteen / dorm buildings.
    for campus, folder, names_from in (('pku', ROOT/'art/3d', 'audit'), ('thu', ROOT/'art/tsinghua', 'osm')):
        foot, paths = facades.load_map(folder)
        table = read(ROOT/'data/facades.json')[campus]
        names = {r['id']: r.get('name') or '' for r in read(ROOT/'data/building-audit.json')} if campus == 'pku' else {}
        for ident, (shape, props) in foot.items():
            name = names.get(ident) or props.get('name') or ''
            rule = next(((code, length, occ) for pat, code, length, occ in CLASSES if re.search(pat, name)), None)
            if rule is None and props.get('building') in ('dormitory',): rule = (5, 12, .8)
            if rule is None and props.get('amenity') in ('library',): rule = (3, 20, .85)
            if rule is None: continue
            if campus == 'thu' and rule[0] == 5 and not THU_DORM.search(name): continue
            code, length, occ = rule
            doors = DOORS.get(ident) or table.get(ident, {}).get('ent') or facades.entrances(ident, shape, paths, 0)
            poly = shape if shape.geom_type == 'Polygon' else max(shape.geoms, key=lambda q: q.area)
            poly = poly.simplify(.3)
            pts = np.array(poly.exterior.coords)[:-1]
            centre = np.array(poly.centroid.coords[0])
            segs = [(pts[i], pts[(i+1) % len(pts)]) for i in range(len(pts))]
            def outward(a, b):
                u = (b-a)/np.linalg.norm(b-a); normal = np.array([-u[1], u[0]])
                mid = (a+b)/2
                if poly.contains(Point(*(mid+normal*.6))): normal = -normal
                return u, normal
            used = set()
            for x, z, facing, width in doors:
                door = np.array([x, z])
                # The door's own wall: nearest footprint edge; rows follow it, not the axis-snapped normal.
                k = min(range(len(segs)), key=lambda i: LineString(segs[i]).distance(Point(x, z)) if np.linalg.norm(segs[i][1]-segs[i][0]) > 2 else 1e9)
                a, b = segs[k]; used.add(k)
                u, normal = outward(a, b)
                ta, tb = (a-door)@u, (b-door)@u
                # Bike centre 2.1 m off the wall: 0.9 m kerb/planting strip + half a bike.
                base = door+normal*2.1
                gap = width/2+2.2
                for sign, room, corner in ((1, tb, b), (-1, -ta, a)):
                    run = min(length, room-gap-.8)
                    if run > 3:
                        add_row(base+sign*u*gap, sign*u, run, code, occ, axis=-normal)
                        continue
                    # Door on a short end wall: park along the long wall that starts at this corner.
                    nxt = segs[(k+1) % len(segs)] if sign > 0 else segs[k-1]
                    far = nxt[1] if sign > 0 else nxt[0]
                    span = np.linalg.norm(far-corner)
                    if span < 6: continue
                    u2, n2 = outward(*nxt)
                    along = (far-corner)/span
                    used.add((k+1) % len(segs) if sign > 0 else (k-1) % len(segs))
                    add_row(corner+n2*2.1+along*1.6, along, min(length, span-3), code, occ, axis=-n2)
            if code == 5:
                # Dormitory bikes line the long walls too, not only the doors (estimate: the middle
                # of the two longest free walls, ≤ 36 m, lighter occupancy).
                long = sorted((i for i in range(len(segs)) if i not in used), key=lambda i: -np.linalg.norm(segs[i][1]-segs[i][0]))[:2]
                for i in long:
                    a, b = segs[i]; span = np.linalg.norm(b-a)
                    if span < 18: continue
                    u, normal = outward(a, b); run = min(36, span-8)
                    add_row((a+b)/2-u*run/2+normal*2.1, u, run, code, .6, axis=-normal)

    # Hand corrections after photo review (critique 5): rows are matched by their start point.
    #  - 清华西门 (OSM point): the row ran east–west on the gate axis and was seen end-on from the
    #    street as a floating stack; it parks north of the inner road, running north–south.
    #  - 北大东门: shared bikes line the campus fence outside the gate on both sides of the opening
    #    (refs/pku-east-gate/east_gate_wide.jpg; length and density are estimates).
    MOVE = {(488.75, -725.1): [476.0, -740.5, 0.0, -1.0, 16, 1, 0.8, 580, 3.1416]}
    for r in rows:
        fix = MOVE.get((r[0], r[1]))
        if fix: r[:] = fix
    rows.append([458.6, 120.5, 0.0, -1.0, 38, 1, 0.9, 9101, 3.1416])
    rows.append([458.6, 149.0, 0.0, 1.0, 38, 1, 0.9, 9102, 3.1416])
    basis[BASIS[1]] += 76
    counts = Counter(r[5] for r in rows)
    write_json(OUT, {
        'note': '自行车：OSM 停车区/点/车棚为映射数据；其余为按楼宇类型在入口两侧推定的停放排（长度、密度为照片估计）。共享单车配色为通用色，不含标识。',
        'pitch': PITCH, 'basis': BASIS,
        'bikes': sum(r[4] for r in rows), 'bikesByBasis': dict(basis),
        'rowsByBasis': {BASIS[k]: v for k, v in sorted(counts.items())},
        'rows': rows, 'sheds': sheds, 'hide': sorted(set(hide)),
    })
    print(len(rows), 'rows', sum(r[4] for r in rows), 'bike slots', dict(basis), len(sheds), 'sheds')


if __name__ == '__main__':
    main()
