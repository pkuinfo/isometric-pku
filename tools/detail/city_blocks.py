"""City blocks: the simplified city around both campuses (buildings and land outside the campus ground).

WITHDRAWN (2026-12-18): the map draws the campuses only. Off the campus ground there are no
buildings, trees or park paths any more, just the roads on a calm ground that fades out from the
campus edge (orbit-shadow.js `cityInk`; the fade is city-land.webp's blue channel, written by
tools/detail/ground_extent.py). With MASSES False this script writes only what the map still
reads: city-land.webp's park (R) and water (G) channels, city-lamps.json, lamps.webp and the
region in city-blocks.json. The block, tree and path writers below are kept for reference.

Off the campus ground the map used to be a pale, near-white plane with only the road ribbons on it
(city_streets.py), so the blocks along 颐和园路, 中关村北大街, 成府路 and 北四环 read as white voids
next to the road. The rule there: roads stay as they are; buildings and land are present but
simplified, clearly secondary to the campuses, with no facade detail and nothing invented.

Inputs (all public):
  * the OSM map API tiles cached by context_roads.py (same tiles as city_streets.py; ODbL):
    building outlines and land use;
  * CNBH 2020 10 m building heights (Wu et al., zenodo.org/records/7923866), the source the campus
    models use: tiles CNBH10m_X117Y39.tif (MD5 84f14a91d8ccdf11364dbb23f8b51b52, to 40.004° N) and
    CNBH10m_X117Y41.tif (MD5 9ebe1d70c7d4b3f7abe4dc5f7461219a, north of it).

Outputs:
  * art/environment/city-blocks.bin.gz: building footprints outside the campus ground, inside
    REGION, as

        header  int32 count
        per building: uint16 points, uint16 height × 10 (metres), uint8 r, g, b (wall colour),
                      uint8 base × 10 (metres; 0 = standing on the ground, else the underside of an
                      elevated mass), int32 x×4, int32 z×4 (first point), then int16 deltas×4 per
                      further point.

    Height: the median CNBH pixel inside the footprint (≥ 2 pixels), else OSM height or levels × 3 m,
    else the median of the measured buildings within NEIGHBOUR m, else by building type. Colour: a
    muted, desaturated tone per building type (OSM building:colour when tagged), with a small
    per-building variation; roofs are drawn as a grey membrane by the shader.
  * art/environment/city-trees.bin.gz: calm street trees (street_trees): int32 count, then per tree
    int16 x×4, int16 z×4, uint8 crown radius × 10, uint8 kind (0 OSM tree, 1 OSM tree row, 2 kerb row).
  * art/environment/city-land.webp (RGB, STEP m cells over REGION): R park and wood land, G water,
    B the region's soft outer edge (1 inside, 0 beyond FEATHER at the border), read by
    orbit-shadow.js `cityInk`.

Buildings already modelled (both catalogs, and the street blocks the landmark modules draw:
`pts:[[x, z], …]` outlines in src/orbit/landmarks) are skipped, and so are underground ones (OSM
layer < 0: the 13号线 / 15号线 station boxes under 学院路 and 颐和园路). No block stands on a road
(reviewer W1): a footprint overlapping a drawn carriageway (roads(): the OSM ribbons at
city_streets.py's widths, bridges included as the map draws them at grade, and its measured corridors) by more than DROP_SHARE of its area is
dropped (OSM's toll canopies and roofs over the lanes); a smaller overlap is clipped away
(CLEAR m off the ribbon); a clipped remnant under SMALL m² and any footprint under SMALL m² within
KIOSK_REACH m of a carriageway (footway kiosks, reviewer X6) are not drawn, and no footprint under
SMALL m² rises above SMALL_CAP m. tests/city-layer.test.mjs checks the outputs.

Parks (reviewer X1): park_network draws the OSM path network in and around the parks
(art/environment/city-paths.bin.gz, orbit-city-blocks.js createCityPaths) and cuts plazas, courts
and car parks out of the park green; park_trees places simplified tree cover in the parks and woods
by rule (kind 3 in city-trees.bin.gz); data/city-water.json.gz keeps the water outlines for the test.

Night (reviewer X2): city_lamps puts lamps along the city's arterials (art/environment/city-lamps.json,
drawn as beacons by orbit-environment.js) and repaints art/environment/lamps.webp with the campus
lamps (scene.json) and these; orbit-city-blocks.js lights windows on the blocks.

Elevated rail (reviewer W2): 13号线 runs on a viaduct over 成府路 and the 五道口 station deck spans the
road (photos: a single-column concrete viaduct with car parks under it, the station's curved roof
above the street). OSM railway=subway ways tagged bridge=viaduct become a VIADUCT_WIDTH m deck from
VIADUCT_UNDER to VIADUCT_TOP m, and OSM train_station buildings with layer ≥ 1 an elevated box from
VIADUCT_UNDER m up to their CNBH roof; both stand on PIER m square columns along the track every
PIER_STEP m, none on a carriageway. On the campus ground (ground-extent.png,
signed distance > -EXCLUDE m at the footprint's centroid) a footprint is kept only when no catalog
model's box comes within ISOLATED m of it (a building neither campus models).

Usage: python3 tools/detail/city_blocks.py <osm tile cache> CNBH10m_X117Y39.tif CNBH10m_X117Y41.tif
"""
import argparse
import gzip
import json
import struct
import xml.etree.ElementTree as ET
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage
from shapely.geometry import LineString, Polygon, box
from shapely.ops import unary_union, polygonize
from shapely.strtree import STRtree

ROOT = Path(__file__).resolve().parents[2]
MASSES = False        # True writes city-blocks/-trees/-paths.bin.gz again (no longer drawn)
DX, DZ = 85403.82, 111034.48
# The Tsinghua terrain grid ([-1704, -3168, 3420, 1344], where the camera target may go) and
# about a kilometre around it: what any view centred on the campuses sees.
REGION = (-2700, -4200, 4400, 2400)
FEATHER = 700.0       # outer edge of the region: blocks and land fade into the pale plane
STEP = 4              # land raster cell, metres (B-spline read, edge drawn at the half-coverage contour)
HSTEP = 5.0           # height sampling grid, metres
EXCLUDE = 4.0         # metres of campus ground at a footprint's centroid that skip it
ISOLATED = 2.0        # …unless no catalog model's box comes within this many metres of it
NEIGHBOUR = 200.0
MIN_AREA = 12.0
SIMPLIFY = .6
GREEN = {('leisure', 'park'), ('leisure', 'garden'), ('leisure', 'golf_course'), ('leisure', 'nature_reserve'),
         ('landuse', 'grass'), ('landuse', 'forest'), ('landuse', 'meadow'), ('landuse', 'village_green'),
         ('landuse', 'recreation_ground'), ('landuse', 'orchard'), ('landuse', 'cemetery'),
         ('natural', 'wood'), ('natural', 'scrub'), ('natural', 'grassland')}
WATER = {('natural', 'water'), ('waterway', 'riverbank'), ('landuse', 'reservoir'), ('landuse', 'basin')}
# Muted wall tones (display RGB 0–255) per OSM building type: Beijing's residential slabs in
# beige and buff render, offices and shops in light cool grey, schools pale, single-storey courtyard
# houses grey brick. Desaturated so the campuses keep the colour.
TONES = {
    'residential': (196, 186, 168), 'apartments': (196, 186, 168), 'dormitory': (192, 182, 166),
    'house': (176, 172, 164), 'bungalow': (170, 167, 160), 'detached': (176, 172, 164),
    'office': (184, 187, 188), 'commercial': (186, 186, 182), 'retail': (190, 186, 178), 'hotel': (192, 188, 180),
    'school': (198, 192, 178), 'university': (196, 190, 178), 'college': (196, 190, 178), 'kindergarten': (200, 192, 176),
    'hospital': (200, 198, 192), 'industrial': (176, 176, 172), 'warehouse': (172, 172, 168),
    'service': (174, 173, 168), 'garage': (168, 168, 164), 'garages': (168, 168, 164), 'roof': (170, 170, 166),
}
DEFAULT_TONE = (188, 183, 172)
SMALL, SMALL_CAP = 100.0, 9.0   # footprints under SMALL m² rise at most SMALL_CAP m
KIOSK_REACH = 5.0     # …and are not drawn within this many metres of a carriageway (footway kiosks)
DROP_SHARE = .25      # a footprint this much on a carriageway is a roof over the road: dropped
CLEAR = .4            # clipped footprints keep this far off the carriageway edge
VIADUCT_WIDTH = 10.0  # double-track deck, Esri 0.46 m/px at 五道口 (dark track bed ≈ 10–12 m)
VIADUCT_UNDER = 7.0   # deck underside: ~4–5 car heights in the 五道口 car-park photos
VIADUCT_TOP = 9.0
PIER = 1.8
PIER_STEP = 30.0      # spans in the same photos
TYPE_HEIGHT = {'house': 4, 'bungalow': 4, 'detached': 6, 'garage': 3, 'garages': 3, 'roof': 4, 'service': 4,
               'kiosk': 3, 'toilets': 3, 'shed': 3, 'hut': 3}


def local(lon, lat):
    return (lon - 116.304) * DX, (39.992 - lat) * DZ


def read_osm(cache):
    nodes, ways, rels = {}, {}, {}
    for file in sorted(cache.glob('city-roads-*.osm.gz')):
        root = ET.parse(gzip.open(file)).getroot()
        for n in root.iter('node'):
            nodes[n.get('id')] = local(float(n.get('lon')), float(n.get('lat')))
            if any(t.get('k') == 'natural' and t.get('v') == 'tree' for t in n.findall('tag')):
                TREES[n.get('id')] = nodes[n.get('id')]
        for w in root.iter('way'):
            ways[w.get('id')] = ([r.get('ref') for r in w.findall('nd')], {t.get('k'): t.get('v') for t in w.findall('tag')})
        for r in root.iter('relation'):
            rels[r.get('id')] = ([(m.get('type'), m.get('ref'), m.get('role')) for m in r.findall('member')],
                                 {t.get('k'): t.get('v') for t in r.findall('tag')})
    return nodes, ways, rels


def ring(nodes, refs):
    pts = [nodes[r] for r in refs if r in nodes]
    if len(pts) < 4 or len(pts) != len(refs) or refs[0] != refs[-1]:
        return None
    p = Polygon(pts)
    return p if p.is_valid else p.buffer(0)


def areas(nodes, ways, rels):
    """(polygon, tags) for every closed way and complete multipolygon relation."""
    out = []
    for refs, tags in ways.values():
        p = ring(nodes, refs)
        if p is not None and not p.is_empty:
            out.append((p, tags))
    for members, tags in rels.values():
        if tags.get('type') != 'multipolygon':
            continue
        lines = []
        for kind, ref, role in members:
            if kind == 'way' and role != 'inner' and ref in ways:
                pts = [nodes[r] for r in ways[ref][0] if r in nodes]
                if len(pts) == len(ways[ref][0]) and len(pts) > 1:
                    lines.append(pts)
        if not lines:
            continue
        from shapely.geometry import MultiLineString
        poly = unary_union(list(polygonize(unary_union(MultiLineString(lines)))))
        if not poly.is_empty:
            out.append((poly, tags))
    return out


def ground_sd():
    geo = json.loads((ROOT / 'art/tsinghua/geography.json').read_text())
    west, north, east, south = geo['bounds']
    sd = (np.asarray(Image.open(ROOT / 'art/tsinghua/ground-extent.png').convert('L'), dtype=np.float32) - 128) / 4
    h, w = sd.shape

    def at(x, z):
        u, v = (x - west) / (east - west) * w - .5, (z - north) / (south - north) * h - .5
        if u < 0 or v < 0 or u > w - 1 or v > h - 1:
            return -99.0
        return float(ndimage.map_coordinates(sd, [[v], [u]], order=1)[0])
    return at


def heights_grid(tifs):
    import rasterio
    from rasterio.warp import reproject, Resampling
    from affine import Affine
    w, n, e, s = REGION
    cols, rows = int((e - w) / HSTEP), int((s - n) / HSTEP)
    transform = Affine(HSTEP / DX, 0, 116.304 + w / DX, 0, -HSTEP / DZ, 39.992 - n / DZ)
    out = np.zeros((rows, cols), np.float32)
    for tif in tifs:
        part = np.zeros_like(out)
        with rasterio.open(tif) as src:
            reproject(rasterio.band(src, 1), part, dst_transform=transform, dst_crs='EPSG:4326', resampling=Resampling.nearest)
        part[~np.isfinite(part)] = 0
        out = np.maximum(out, part)
    return out


def number(v):
    try:
        return float(str(v).split(';')[0].replace('m', '').strip())
    except ValueError:
        return None


def tone(tags, salt):
    rgb = TONES.get(tags.get('building', 'yes'), DEFAULT_TONE)
    colour = tags.get('building:colour', '')
    if colour.startswith('#') and len(colour) == 7:
        raw = np.array([int(colour[i:i + 2], 16) for i in (1, 3, 5)], float)
        grey = raw @ [.3, .59, .11]
        raw = grey + (raw - grey) * .35              # desaturated
        raw = 150 + (raw - 150) * .5                 # and calmed toward a mid tone
        rgb = tuple(raw)
    # Calmer than the campus walls: half the type tone's saturation, a little darker.
    raw = np.array(rgb, float)
    grey = raw @ [.3, .59, .11]
    raw = (grey + (raw - grey) * CALM) * DIM
    jitter = ((salt * 2654435761) % 1000) / 1000 - .5
    return tuple(int(np.clip(round(c * (1 + .06 * jitter)), 0, 255)) for c in raw)


def read_streets():
    """City street centrelines (city_streets.py output): (LineString, class, layer, half width)."""
    raw = gzip.decompress((ROOT / 'art/environment/city-streets.bin.gz').read_bytes())
    count, at, out = struct.unpack_from('<i', raw)[0], 4, []
    for _ in range(count):
        n, cls, lanes, flags, half = struct.unpack_from('<HBBBB', raw, at)
        at += 6
        x, z = struct.unpack_from('<ii', raw, at)
        at += 8
        pts = [(x / 4, z / 4)]
        for _ in range(n - 1):
            dx, dz = struct.unpack_from('<hh', raw, at)
            at += 4
            x, z = x + dx, z + dz
            pts.append((x / 4, z / 4))
        at += n - 1
        out.append((LineString(pts), cls, (flags >> 1) & 7, half / 8))
    return out


def roads(cache):
    """Drawn carriageways (the overlap rule above): the OSM road ribbons that city_streets.py
    draws (uncut at the campus ground, where the campus streets draw the same roads; bridges too,
    since the map draws them at grade), buffered to its half widths, plus its measured corridors. Also the junction nodes
    (shared by two or more of those ways) with the widest half width meeting there."""
    import city_streets as cs
    from collections import defaultdict
    coords, raw = cs.ways(cache)
    polys, use, half = [], defaultdict(set), defaultdict(float)
    for t, hw, link, refs, _ in raw.values():
        pts = [coords[r] for r in refs if r in coords]
        if len(pts) < 2:
            continue
        cls, lanes, oneway, layer, h = cs.attributes(t, hw, link)
        polys.append(LineString(pts).buffer(h, cap_style='flat'))
        for r in set(refs):
            if r in coords:
                use[r].add((ident(t), refs.index(r) in (0, len(refs) - 1)))
                half[r] = max(half[r], h)
    # A junction: three or more ways meet, or two differently named roads (a plain way split,
    # two ends of the same road, is not one).
    junctions = [(coords[r], half[r]) for r, ws in use.items()
                 if len(ws) > 2 or (len(ws) == 2 and len({w[0] for w in ws}) == 2) or (len(ws) == 2 and not all(w[1] for w in ws))]
    roads.ribbons = polys
    return unary_union(polys + [cs.corridors()]), junctions


def ident(t):
    return t.get('name') or t.get('ref') or t.get('highway')


def landmark_outlines():
    """Street blocks the landmark modules draw themselves (`pts:[[x,z],…]` in their BLOCKS lists)."""
    import re
    out = []
    for f in sorted((ROOT / 'src/orbit/landmarks').rglob('*.js')):
        for m in re.finditer(r'pts:\[(\[\s*-?[\d.]+\s*,\s*-?[\d.]+\s*\](?:\s*,\s*\[\s*-?[\d.]+\s*,\s*-?[\d.]+\s*\])+)\]', f.read_text()):
            pts = [tuple(map(float, q)) for q in re.findall(r'\[\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\]', m.group(1))]
            if len(pts) >= 3:
                p = Polygon(pts)
                out.append(p if p.is_valid else p.buffer(0))
    return out


def elevated_rail(nodes, ways, road, stations):
    """13号线's viaduct decks and piers, and the elevated station boxes (see the module notes):
    (polygon, height, base, rgb) blocks."""
    lines = []
    for refs, tags in ways.values():
        if tags.get('railway') == 'subway' and tags.get('bridge') in ('viaduct', 'yes'):
            pts = [nodes[r] for r in refs if r in nodes]
            if len(pts) > 1:
                lines.append(LineString(pts))
    if not lines:
        return []
    region = box(*REGION)
    deck = unary_union([l.buffer(VIADUCT_WIDTH / 2, cap_style='flat', join_style='mitre') for l in lines]).buffer(.5).buffer(-.5)
    station_area = unary_union([p for p, _ in stations]) if stations else None
    if station_area is not None:
        deck = deck.difference(station_area)
    deck = deck.intersection(region)
    concrete = (168, 167, 162)
    out = []
    # Deck pieces of at most ~60 m (short rings: the renderer triangulates each as one roof).
    for part in getattr(deck, 'geoms', [deck]):
        if part.area < MIN_AREA:
            continue
        x0, z0, x1, z1 = part.bounds
        along_z = (z1 - z0) >= (x1 - x0)
        lo, hi = (z0, z1) if along_z else (x0, x1)
        k = lo
        while k < hi:
            cut = box(x0 - 1, k, x1 + 1, min(hi, k + 60)) if along_z else box(k, z0 - 1, min(hi, k + 60), z1 + 1)
            piece = part.intersection(cut)
            for q in getattr(piece, 'geoms', [piece]):
                if q.geom_type == 'Polygon' and q.area >= MIN_AREA:
                    out.append((Polygon(q.exterior).simplify(SIMPLIFY), VIADUCT_TOP, VIADUCT_UNDER, concrete))
            k += 60
    for p, h in stations:
        out.append((p, max(h, VIADUCT_TOP + 3), VIADUCT_UNDER, (190, 190, 186)))
    # Piers on the track centre (the mean of the two tracks), none on a carriageway.
    clear = road.buffer(1.0)
    seen = []
    for l in lines:
        n = int(l.length // PIER_STEP)
        for i in range(n + 1):
            q = l.interpolate(i * PIER_STEP)
            if not region.contains(q) or any(q.distance(s) < PIER_STEP * .6 for s in seen):
                continue
            # Centre between the two tracks: the nearest point on the other lines.
            others = [o for o in lines if o is not l and o.distance(q) < 12]
            if others:
                o = min(others, key=lambda o: o.distance(q))
                r = o.interpolate(o.project(q))
                q = type(q)((q.x + r.x) / 2, (q.y + r.y) / 2)
            pier = box(q.x - PIER / 2, q.y - PIER / 2, q.x + PIER / 2, q.y + PIER / 2)
            seen.append(q)
            if pier.intersects(clear):
                continue
            out.append((pier, VIADUCT_UNDER + .2, 0, concrete))
    return out


def street_trees(nodes, ways, found, models, sd_at, water, green, road, junctions):
    """Calm street trees off the campus ground: OSM trees and tree rows, and kerb rows along the
    major and tertiary streets (Beijing's arterials are planted along both kerbs; OSM maps few of
    those rows), every KERB_STEP m, KERB_OFFSET m outside the carriageway. Nothing on a carriageway,
    a bridge's reach, a junction, a building, water or the campus ground."""
    from shapely.geometry import Point
    from shapely.ops import substring
    streets = read_streets()
    region = box(*REGION)
    carriage = unary_union([l.buffer(h + 1.2, cap_style='flat') for l, _, _, h in streets if l.intersects(region)])
    bridges = unary_union([l.buffer(h + 14) for l, _, layer, h in streets if layer > 0 and l.intersects(region)])
    # Footbridges (art/3d/footbridges.json): no tree on a deck, ramp or stair flight.
    spans = []
    for b in json.loads((ROOT / 'art/3d/footbridges.json').read_text())['bridges']:
        for line in b['decks'] + [r['points'] for r in b['ramps']]:
            spans.append(LineString(line).buffer(b['width'] / 2 + 1.5))
        for f in b['flights']:
            (x, z), (dx, dz) = f['at'], f['dir']
            spans.append(LineString([(x, z), (x + dx * 12, z + dz * 12)]).buffer(f['width'] / 2 + 1.5))
    blocked = unary_union([p.buffer(2.0) for p, _ in found] + [m.buffer(2.0) for m in models] + spans)
    from shapely.prepared import prep
    # No trunk within TREE_CLEAR m of any drawn carriageway (roads(): every drawn ribbon and the
    # measured corridors, not only the city-drawn pieces), and no kerb tree in a junction's mouth:
    # within MOUTH of a junction node, sized by the widest road meeting there (reviewer W9, W10).
    carriage = carriage.union(road.buffer(TREE_CLEAR))
    # Plus the junctions of the drawn polylines themselves (tests/city-layer.test.mjs's rule: a
    # vertex shared by two polylines where one passes through, or three or more meet).
    from collections import defaultdict
    shared = defaultdict(list)
    for ri, (l, _, _, h) in enumerate(streets):
        cs_ = list(l.coords)
        for i, (x, z) in enumerate(cs_):
            shared[(round(x * 2), round(z * 2))].append((ri, i in (0, len(cs_) - 1), h, (x, z)))
    for uses in shared.values():
        if len({u[0] for u in uses}) > 1 and (len(uses) > 2 or any(not u[1] for u in uses)):
            junctions = junctions + [(uses[0][3], max(u[2] for u in uses))]
    mouths = unary_union([Point(p).buffer(float(np.hypot(h + KERB_OFFSET, h + MOUTH)), 12) for p, h in junctions])
    carriage, bridges, blocked, mouths = prep(carriage), prep(bridges), prep(blocked), prep(mouths)
    w, n, e, s = REGION
    rows, cols = water.shape

    def land(x, z, a):
        i, j = int((z - n) / STEP), int((x - w) / STEP)
        return a[i, j] if 0 <= i < rows and 0 <= j < cols else 0

    cand = []
    for nid, (x, z) in TREE_NODES(nodes):
        cand.append((x, z, 0))
    for refs, tags in ways.values():
        if tags.get('natural') != 'tree_row':
            continue
        pts = [nodes[r] for r in refs if r in nodes]
        if len(pts) < 2:
            continue
        line = LineString(pts)
        k = max(1, int(line.length / ROW_STEP))
        for i in range(k + 1):
            q = line.interpolate(i / k, normalized=True)
            cand.append((q.x, q.y, 1))
    for line, cls, layer, half in streets:
        if cls > 0 or layer > 0 or not line.intersects(region) or line.length < 2 * KERB_STEP:
            continue
        for side in (-1, 1):
            off = line.offset_curve(side * (half + KERB_OFFSET), join_style='mitre', mitre_limit=2)
            for part in getattr(off, 'geoms', [off]):
                k = int(part.length / KERB_STEP)
                for i in range(1, k):
                    q = part.interpolate(i * KERB_STEP)
                    cand.append((q.x, q.y, 2))
    # 中关村北大街 from 清华西门 north (AVENUE_NORTH) runs on the Tsinghua ground raster, so its kerb
    # rows fell on 'campus ground' and were dropped: the imagery shows trees along both kerbs the
    # whole way (reviewer V11). Kerb pits there are kept where that raster draws open ground (no
    # road, path or water) and no campus tree stands within 4 m.
    thu = json.loads((ROOT / 'art/tsinghua/geography.json').read_text())
    tw, tn, te, _ = thu['bounds']
    cover = np.asarray(Image.open(ROOT / 'art/tsinghua/geography.webp').convert('RGBA'))
    tpx = (te - tw) / cover.shape[1]
    from scipy.spatial import cKDTree
    campus_trees = cKDTree([(t[1], t[2]) for t in thu['trees']])

    def kerb_on_campus(x, z):
        if not (AVENUE_NORTH[0] < x < AVENUE_NORTH[2] and AVENUE_NORTH[1] < z < AVENUE_NORTH[3]):
            return False
        i, j = int((z - tn) / tpx), int((x - tw) / tpx)
        if not (0 <= i < cover.shape[0] and 0 <= j < cover.shape[1]) or cover[i, j, 0] or cover[i, j, 1]:
            return False
        return campus_trees.query((x, z))[0] > 4

    # Its kerbs are the measured cross-sections (art/tsinghua/street-sections.json: centre, normal,
    # left and right kerb offsets every 4 m). Behind most of them the raster draws a side road or
    # paving; the pit goes KERB_OFFSET m behind the kerb, or where that is paved, 1 m past the
    # outer edge of the paving (searched up to 14 m out), never on it.
    avenue = json.loads((ROOT / 'art/tsinghua/street-sections.json').read_text())['sections']

    def open_at(x, z):
        i, j = int((z - tn) / tpx), int((x - tw) / tpx)
        return 0 <= i < cover.shape[0] and 0 <= j < cover.shape[1] and not cover[i, j, 0] and not cover[i, j, 1]
    last = None
    for d, cx, cz, nx, nz, left, right, *_ in avenue:
        if not (AVENUE_NORTH[1] < cz < AVENUE_NORTH[3]) or (last is not None and d - last < KERB_STEP):
            continue
        last = d
        for kerb, out in ((left, -1), (right, 1)):
            for step in [KERB_OFFSET] + list(range(2, 15)):
                off = kerb + out * step
                x, z = cx + nx * off, cz + nz * off
                if open_at(x, z) and (step == KERB_OFFSET or open_at(x - nx * out, z - nz * out) is False):
                    if step != KERB_OFFSET:
                        x, z = x + nx * out, z + nz * out
                    cand.append((x, z, 2))
                    break

    # A median narrower than MEDIAN m (carriageways on opposite sides of the trunk, edge to edge
    # within MEDIAN - KERB_OFFSET): OSM draws carriageways narrower than they are, and on the
    # 万泉河 interchange and dual carriageways a kerb row there stood on the real lanes (W9).
    ribbons = roads.ribbons
    rtree = STRtree(ribbons)

    def between(pt):
        near = [ribbons[i] for i in rtree.query(pt.buffer(MEDIAN))]
        dirs = []
        for r in near:
            d = r.exterior.distance(pt) if r.geom_type == 'Polygon' else r.distance(pt)
            if d > MEDIAN:
                continue
            from shapely.ops import nearest_points
            q = nearest_points(r.boundary, pt)[0]
            v = np.array([q.x - pt.x, q.y - pt.y])
            n = np.linalg.norm(v)
            if n > 1e-6:
                dirs.append(v / n)
        return any(a @ b < -.5 for i, a in enumerate(dirs) for b in dirs[i + 1:])

    kept, grid = [], {}
    for x, z, kind in cand:
        if not (w + 20 < x < e - 20 and n + 20 < z < s - 20):
            continue
        pt = Point(x, z)
        on_campus = sd_at(x, z) > -6 and not (kind == 2 and kerb_on_campus(x, z))
        if on_campus or land(x, z, water) > .3 or carriage.contains(pt) or blocked.contains(pt):
            continue
        if kind == 2 and (bridges.contains(pt) or mouths.contains(pt) or between(pt)):
            continue
        cell = (int(x // 4), int(z // 4))
        if any((cell[0] + a, cell[1] + b) in grid for a in (-1, 0, 1) for b in (-1, 0, 1)):
            continue
        grid[cell] = True
        kept.append((x, z, kind))
    return kept, grid


def write_trees(kept):
    out = bytearray(struct.pack('<i', len(kept)))
    for i, (x, z, kind) in enumerate(kept):
        salt = ((i + 1) * 2654435761) % 1000 / 1000
        radius = 3.0 + 1.0 * salt if kind < 3 else PARK_CROWN[0] + PARK_CROWN[1] * salt
        out += struct.pack('<hhBB', round(x * 4), round(z * 4), int(round(radius * 10)), kind)
    if MASSES:
        (ROOT / 'art/environment/city-trees.bin.gz').write_bytes(gzip.compress(bytes(out), 9, mtime=0))
    counts = {k: sum(1 for t in kept if t[2] == i) for i, k in enumerate(('osm', 'row', 'kerb', 'park'))}
    print('trees', counts)
    return counts


def park_network(nodes, ways, rels, green, land, wet, sd_at, road):
    """Paths and plazas in the city's parks (reviewer X1): OSM footways, paths, cycleways, steps,
    tracks and pedestrian streets within PATH_REACH m of park land (service roads only inside it),
    off the campus ground and off the drawn carriageways, as (LineString, half width); pieces
    shorter than PATH_MIN m are dropped (no free-floating stub). Plazas: OSM squares, pedestrian
    areas, area highways, car parks, pitches, courts and playgrounds touching park land, as
    polygons (cut from the park green in city-land, so they read as paving)."""
    from shapely.prepared import prep
    zone = green.buffer(PATH_REACH)
    reach, inside = prep(zone), prep(green)
    cut = road.buffer(1.2)
    cut_p, wet_p = prep(cut), prep(wet)
    from shapely import clip_by_rect
    out = []
    for refs, tags in ways.values():
        hw = tags.get('highway')
        if hw not in PATH_HALF or tags.get('area') == 'yes' or tags.get('access') in ('private', 'no'):
            continue
        if str(tags.get('layer', '0')).startswith('-') or tags.get('tunnel') not in (None, 'no'):
            continue
        pts = [nodes[r] for r in refs if r in nodes]
        if len(pts) < 2:
            continue
        line = LineString(pts)
        if not reach.intersects(line):
            continue
        half = PATH_HALF[hw]
        wd = number(tags.get('width'))
        if wd and 1.0 <= wd <= 8.0:
            half = wd / 2
        x0, z0, x1, z1 = line.bounds
        rest = line.intersection(clip_by_rect(zone, x0 - 1, z0 - 1, x1 + 1, z1 + 1))
        if cut_p.intersects(rest):
            rest = rest.difference(clip_by_rect(cut, x0 - 1, z0 - 1, x1 + 1, z1 + 1))
        if tags.get('bridge') in (None, 'no') and wet_p.intersects(rest):
            # Not across open water (ice and ferry lines, mapping slips): only bridges.
            rest = rest.difference(clip_by_rect(wet, x0 - 1, z0 - 1, x1 + 1, z1 + 1))
        for part in getattr(rest, 'geoms', [rest]):
            if part.geom_type != 'LineString' or part.length < PATH_MIN:
                continue
            mid = part.interpolate(.5, normalized=True)
            if hw == 'service' and not inside.contains(mid):
                continue
            # Trim the ends where they enter the campus ground.
            keep = [p for p in part.coords if sd_at(*p) <= -2]
            if len(keep) >= 2 and LineString(keep).length >= PATH_MIN:
                out.append((LineString(keep).simplify(.3), half))
    plazas = []
    for geom, tags in areas(nodes, ways, rels):
        keys = set(tags.items())
        if not (keys & PLAZA or (tags.get('highway') in ('pedestrian', 'footway') and tags.get('area') == 'yes') or 'area:highway' in tags):
            continue
        if geom.intersects(land):
            c = geom.representative_point()
            if sd_at(c.x, c.y) <= -4:
                plazas.append(geom)
    print('park paths', len(out), f'{sum(l.length for l, _ in out) / 1000:.1f} km', 'plazas', len(plazas))
    return out, plazas


def park_trees(green_kinds, fine, water, paths, plazas, found, models, sd_at, road, taken):
    """Tree cover in the city's parks and woods (reviewer X1), placed by rule: a 4 m jittered
    lattice thinned to each land kind's spacing (SPACING: woods densest, lawns and golf courses
    sparse), with glades where a GLADE m value noise is low; no trunk on a path (its half width +
    PATH_CLEAR), a plaza, water (+ WATER_CLEAR), a building, a carriageway or the campus ground,
    and none within PARK_GAP m of another park tree (4 m of a street tree). Crowns PARK_CROWN:
    mature park trees, fewer and larger than the kerb rows, so the cover costs fewer triangles. Returns (x, z, 3) rows; the same input gives the same trees."""
    from shapely import contains_xy
    w, n, e, s = REGION
    step = 4.0
    xs, zs = np.arange(w + 30, e - 30, step), np.arange(n + 30, s - 30, step)
    I, J = np.meshgrid(np.arange(len(xs), dtype=np.uint64), np.arange(len(zs), dtype=np.uint64))
    X, Z = np.meshgrid(xs, zs)

    def hash01(a, b, k):
        with np.errstate(over='ignore'):
            h = (a * np.uint64(73856093)) ^ (b * np.uint64(19349663)) ^ np.uint64(k * 83492791)
            h = (h ^ (h >> np.uint64(13))) * np.uint64(0x5bd1e995)
            h = h ^ (h >> np.uint64(15))
        return (h & np.uint64(0xffffff)).astype(np.float64) / float(0xffffff)
    X = X + (hash01(I, J, 1) - .5) * step * .9
    Z = Z + (hash01(I, J, 2) - .5) * step * .9
    r = ((Z - n) / fine).astype(int).clip(0, green_kinds.shape[0] - 1)
    c = ((X - w) / fine).astype(int).clip(0, green_kinds.shape[1] - 1)
    sp = green_kinds[r, c].astype(np.float64)
    ok = sp > 0
    # Glades: smooth value noise on a GLADE m lattice (bilinear, smoothstepped).
    gx, gz = (X - w) / GLADE, (Z - n) / GLADE
    gi, gj = np.floor(gx), np.floor(gz)
    fx, fz = gx - gi, gz - gj
    fx, fz = fx * fx * (3 - 2 * fx), fz * fz * (3 - 2 * fz)
    gi, gj = gi.astype(np.uint64), gj.astype(np.uint64)
    v = lambda a, b: hash01(a, b, 7)
    one = np.uint64(1)
    noise = (v(gi, gj) * (1 - fx) + v(gi + one, gj) * fx) * (1 - fz) + (v(gi, gj + one) * (1 - fx) + v(gi + one, gj + one) * fx) * fz
    cover = np.clip((noise - GLADE_LOW) / GLADE_RAMP, 0, 1)
    keep = np.zeros_like(ok)
    keep[ok] = hash01(I[ok], J[ok], 3) < (step / sp[ok]) ** 2 * cover[ok]
    px, pz = X[keep], Z[keep]
    print('park tree candidates', len(px))
    wet = ndimage.binary_dilation(water > 0, iterations=int(np.ceil(WATER_CLEAR / fine)))
    m = ~wet[((pz - n) / fine).astype(int).clip(0, water.shape[0] - 1), ((px - w) / fine).astype(int).clip(0, water.shape[1] - 1)]
    px, pz = px[m], pz[m]
    streets = [l.buffer(h + TREE_CLEAR + .5) for l, _, _, h in read_streets()]
    blocked = unary_union([l.buffer(h + PATH_CLEAR) for l, h in paths] + [p.buffer(1.5) for p in plazas] + streets
                          + [p.buffer(2.0) for p, _ in found] + [b.buffer(2.0) for b in models] + [road.buffer(TREE_CLEAR + 1)])
    m = ~contains_xy(blocked, px, pz)
    px, pz = px[m], pz[m]
    m = np.array([sd_at(x, z) < -6 for x, z in zip(px, pz)], bool)
    px, pz = px[m], pz[m]
    out, near = [], {}
    for x, z in zip(px, pz):
        cell = (int(x // 4), int(z // 4))
        if any((cell[0] + a, cell[1] + b) in taken for a in (-1, 0, 1) for b in (-1, 0, 1)):
            continue
        big = (int(x // PARK_GAP), int(z // PARK_GAP))
        if any(np.hypot(x - u, z - v) < PARK_GAP for a in (-1, 0, 1) for b in (-1, 0, 1) for u, v in near.get((big[0] + a, big[1] + b), ())):
            continue
        taken[cell] = True
        near.setdefault(big, []).append((x, z))
        out.append((float(x), float(z), 3))
    return out


def paint_lamps(sites):
    """The night lamp-pool map (art/environment/lamps.webp, LAMP_STEP m over LAMP_BOUNDS, read by
    orbit-shadow.js lampPool): a Gaussian pool (exp(-d²/60), d in metres) per lamp, max-combined.
    Shared with environment_data.py, which places the campus lamps."""
    w, n, e, s = LAMP_BOUNDS
    img = np.zeros(((s - n) // LAMP_STEP, (e - w) // LAMP_STEP), 'u1')
    for x, z in sites:
        u, v = (x - w) / LAMP_STEP, (z - n) / LAMP_STEP
        x0, x1 = max(0, int(u) - 10), min(img.shape[1], int(u) + 11)
        y0, y1 = max(0, int(v) - 10), min(img.shape[0], int(v) + 11)
        if x0 >= x1 or y0 >= y1:
            continue
        yy, xx = np.mgrid[y0:y1, x0:x1]
        d = np.hypot(xx + .5 - u, yy + .5 - v) * LAMP_STEP
        val = np.rint(255 * np.exp(-d * d / 60)).astype('u1')
        img[y0:y1, x0:x1] = np.maximum(img[y0:y1, x0:x1], val)
    return img


def city_lamps(sd_at, campus):
    """Street lamps along the city's arterials (reviewer X2): the campus rule (environment_data.py)
    on the city's major and tertiary streets (city_streets.py polylines): every LAMP_GAP m on the
    kerb (half width + LAMP_KERB m off the centreline), on both kerbs (staggered) where the road is
    wider than LAMP_BOTH m, else on one; none deep in the campus ground (its own lamps), none within
    15 m of another lamp (campus lamps first), only inside the lamp map's bounds."""
    w, n, e, s = LAMP_BOUNDS
    occupied, sites = {}, []
    cell = lambda x, z: (int(np.floor(x / 20)), int(np.floor(z / 20)))
    for x, z in campus:
        occupied.setdefault(cell(x, z), []).append((x, z))
    for line, cls, layer, half in sorted(read_streets(), key=lambda q: (q[1], -q[0].length)):
        if cls > 1 or line.length < 20:
            continue
        gap = LAMP_GAP[cls]
        sides = (1, -1) if 2 * half > LAMP_BOTH else (1,)
        for k, side in enumerate(sides):
            for d in np.arange(gap * (.5 + .5 * k), line.length, gap):
                pt, a, b = line.interpolate(d), line.interpolate(d - .5), line.interpolate(d + .5)
                norm = np.hypot(b.x - a.x, b.y - a.y)
                if norm < .1:
                    continue
                off = side * (half + LAMP_KERB)
                x, z = pt.x + (b.y - a.y) * off / norm, pt.y - (b.x - a.x) * off / norm
                if not (w + 10 < x < e - 10 and n + 10 < z < s - 10) or sd_at(x, z) > 12:
                    continue
                i, j = cell(x, z)
                if any(np.hypot(x - u, z - v) < 15 for p in range(i - 1, i + 2) for q in range(j - 1, j + 2) for u, v in occupied.get((p, q), ())):
                    continue
                sites.append((round(float(x), 2), round(float(z), 2)))
                occupied.setdefault((i, j), []).append((x, z))
    print('city lamps', len(sites))
    return sites


LAMP_BOUNDS = (-1704, -3168, 3420, 1344)   # environment_data.py BOUNDS
LAMP_STEP = 2
LAMP_GAP = {0: 35.0, 1: 41.0}               # environment_data.py: primary/secondary 35 m, others 41 m
LAMP_KERB = .8
LAMP_BOTH = 20.0


# Park land kinds: trunk spacing in metres (one tree per spacing² of land before glades).
SPACING = {('natural', 'wood'): 11.5, ('landuse', 'forest'): 11.5, ('landuse', 'orchard'): 11.5,
           ('leisure', 'park'): 13.5, ('leisure', 'garden'): 13.0, ('leisure', 'nature_reserve'): 13.0,
           ('landuse', 'cemetery'): 14.0, ('natural', 'scrub'): 14.5, ('landuse', 'village_green'): 17.0,
           ('landuse', 'recreation_ground'): 17.0, ('landuse', 'grass'): 19.0, ('landuse', 'meadow'): 25.0,
           ('natural', 'grassland'): 25.0, ('leisure', 'golf_course'): 30.0}
PARK_CROWN = (4.2, 1.6)  # park crown radius: from 4.2 m, up to 1.6 m more (mature park trees)
PARK_GAP = 6.5        # no two park trunks closer than this
# Land that carries a path network (lawn and verge polygons, landuse=grass, do not).
PATH_PARKS = {('leisure', 'park'), ('leisure', 'garden'), ('leisure', 'nature_reserve'), ('leisure', 'golf_course'),
              ('landuse', 'forest'), ('natural', 'wood'), ('landuse', 'recreation_ground'), ('landuse', 'cemetery'),
              ('landuse', 'village_green')}
PLAZA = {('place', 'square'), ('amenity', 'parking'), ('leisure', 'pitch'), ('leisure', 'playground'),
         ('leisure', 'track'), ('leisure', 'sports_centre'), ('leisure', 'stadium')}
PATH_HALF = {'footway': 1.25, 'path': 1.0, 'cycleway': 1.25, 'steps': 1.0, 'track': 1.5, 'bridleway': 1.0,
             'pedestrian': 2.5, 'service': 1.75}
PATH_REACH = 3.0      # paths within this many metres of park land belong to the park network
PATH_MIN = 12.0       # shorter path pieces after clipping are dropped
PATH_CLEAR = 1.2      # trunk to the path edge
WATER_CLEAR = 3.0     # trunk to the water edge
GLADE = 40.0          # glade noise lattice, metres
GLADE_LOW = .10       # noise below this is open glade; full cover from GLADE_LOW + GLADE_RAMP
GLADE_RAMP = .35


KERB_STEP = 9.0
TREE_CLEAR = 2.0      # trunk to the nearest carriageway edge, metres
MEDIAN = 11.0         # see street_trees: carriageways closer than this on both sides
MOUTH = 8.0           # kerb-corner radius past a junction's widest half width
AVENUE_NORTH = (380, -1960, 820, -736)   # 中关村北大街, 清华西门 to the map's north edge (x0, z0, x1, z1)
KERB_OFFSET = 2.6
ROW_STEP = 7.0
CALM = .5
DIM = .80


def TREE_NODES(nodes):
    return TREES.items()


TREES = {}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('cache', type=Path)
    ap.add_argument('cnbh', type=Path, nargs='+')
    args = ap.parse_args()
    nodes, ways, rels = read_osm(args.cache)
    region = box(*REGION)
    sd_at = ground_sd()
    models = []
    for folder in ('art/3d', 'art/tsinghua'):
        for m in json.loads((ROOT / folder / 'catalog.json').read_text())['models']:
            x0, _, z0, x1, _, z1 = m['bounds']
            models.append(box(x0, z0, x1, z1))
    drawn = landmark_outlines()
    models += drawn
    model_tree = STRtree(models)
    road, junctions = roads(args.cache)
    from shapely.prepared import prep
    road_p = prep(road)
    road_clear = road.buffer(CLEAR, join_style='mitre')
    road_tree = STRtree(list(getattr(road_clear, 'geoms', [road_clear])))

    # Buildings.
    found, stations, dropped, clipped, kiosks = [], [], 0, 0, 0
    for (geom, tags) in areas(nodes, ways, rels):
        if 'building' not in tags or tags.get('building') in ('no', 'construction') or tags.get('location') == 'underground':
            continue
        if not geom.intersects(region):
            continue
        layer = number(tags.get('layer')) or 0
        if layer < 0:
            continue
        for part in getattr(geom, 'geoms', [geom]):
            if part.area < MIN_AREA:
                continue
            if any(part.intersection(m).area > .2 * part.area for m in drawn if m.intersects(part)):
                continue
            if layer >= 1 and tags.get('building') == 'train_station':
                stations.append((Polygon(part.exterior).simplify(SIMPLIFY), tags))
                continue
            c = part.representative_point()
            if sd_at(c.x, c.y) > -EXCLUDE:
                # On the campus ground the catalogs draw the buildings. A footprint that no catalog
                # model comes within ISOLATED m of is one neither campus models (the school and
                # 加速器楼 inside 清华西南门, the sheds north-west of 清华西门): a plain block too,
                # so the ground there is not a featureless void (reviewer V3, V6).
                near = part.buffer(ISOLATED)
                if any(near.intersects(models[i]) for i in model_tree.query(near)):
                    continue
            else:
                overlap = sum(part.intersection(models[i]).area for i in model_tree.query(part))
                if overlap > .2 * part.area:
                    continue
            part = Polygon(part.exterior).simplify(SIMPLIFY)
            if road_p.intersects(part):
                near = [road_tree.geometries[i] for i in road_tree.query(part)]
                over = sum(part.intersection(g).area for g in near)
                if over > DROP_SHARE * part.area:
                    dropped += 1
                    continue
                if over > .05:
                    clipped += 1
                    rest = part.difference(unary_union(near))
                    for q in getattr(rest, 'geoms', [rest]):
                        # A small remnant beside the road is the footway part of a footprint that
                        # OSM draws over the lanes (reviewer X6): dropped with the rest.
                        if q.geom_type == 'Polygon' and q.area >= SMALL:
                            found.append((Polygon(q.exterior).simplify(SIMPLIFY), tags))
                    continue
            if part.area < SMALL and any(part.distance(road_tree.geometries[i]) < KIOSK_REACH for i in road_tree.query(part.buffer(KIOSK_REACH))):
                # A kiosk or booth on the footway, in the kerb tree row (reviewer X6): not drawn.
                kiosks += 1
                continue
            found.append((part, tags))
    print(kiosks, 'small footprints on a footway')
    print(len(found), 'buildings', dropped, 'dropped on a road', clipped, 'clipped', len(stations), 'elevated stations')

    grid = heights_grid(args.cnbh)
    w, n, e, s = REGION
    from rasterio.features import rasterize
    from affine import Affine
    ids = rasterize([(p, i + 1) for i, (p, _) in enumerate(found)], out_shape=grid.shape,
                    transform=Affine(HSTEP, 0, w, 0, HSTEP, n), dtype='int32')
    flat_ids, flat_h = ids.ravel(), grid.ravel()
    order = np.argsort(flat_ids, kind='stable')
    bounds = np.searchsorted(flat_ids[order], np.arange(len(found) + 2))
    measured = np.full(len(found), np.nan)
    for i in range(len(found)):
        vals = flat_h[order[bounds[i + 1]:bounds[i + 2]]]
        vals = vals[vals > 0]
        if len(vals) >= 2:
            measured[i] = float(np.median(vals))
    sources = {'cnbh': 0, 'osm': 0, 'neighbour': 0, 'type': 0, 'default': 0}
    cents = np.array([[p.centroid.x, p.centroid.y] for p, _ in found])
    good = ~np.isnan(measured)
    from scipy.spatial import cKDTree
    tree = cKDTree(cents[good])
    hs = []
    for i, (p, tags) in enumerate(found):
        h = None
        kind = tags.get('building', 'yes')
        tagged = number(tags.get('height')) or (number(tags.get('building:levels')) or 0) * 3.0 or None
        if kind in TYPE_HEIGHT and not tagged:
            h, src = TYPE_HEIGHT[kind], 'type'
            if good[i] and measured[i] < 9:
                h, src = measured[i], 'cnbh'
        elif good[i]:
            h, src = measured[i], 'cnbh'
        elif tagged:
            h, src = tagged, 'osm'
        else:
            near = tree.query_ball_point(cents[i], NEIGHBOUR)
            if len(near) >= 3:
                h, src = float(np.median(measured[good][near])), 'neighbour'
            else:
                h, src = 9.0, 'default'
        if p.area < SMALL + 3:   # (+3: the outline is stored in quarter metres)
            # Under ~one CNBH pixel: the median is the neighbours' roofs (a kiosk on the 五道口
            # corner stood 21 m tall, reviewer W2), and so is a neighbour or default height
            # (thin 20 m pillars in the 成府路 kerb rows, reviewer X6): any source.
            h = min(h, SMALL_CAP)
        sources[src] += 1
        hs.append(float(np.clip(h, 3, 120)))
    print('heights', sources, 'median', np.median(hs))

    # Elevated stations: roof from CNBH like the rest (median inside the footprint).
    st = []
    for p, tags in stations:
        mask = rasterize([(p, 1)], out_shape=grid.shape, transform=Affine(HSTEP, 0, w, 0, HSTEP, n), dtype='uint8')
        vals = grid[(mask > 0) & (grid > 0)]
        st.append((p, float(np.median(vals)) if len(vals) >= 2 else VIADUCT_TOP + 3))
    rail = elevated_rail(nodes, ways, road, st)
    print('elevated rail', len(rail), 'pieces')
    rows_out = [(p, h, 0, tone(tags, i + 1)) for i, ((p, tags), h) in enumerate(zip(found, hs))] + rail
    out = bytearray(struct.pack('<i', len(rows_out)))
    verts = 0
    for p, h, base, (r, g, b) in rows_out:
        pts = list(p.exterior.coords)[:-1]
        if not p.exterior.is_ccw:
            pts = pts[::-1]
        q = [(round(x * 4), round(z * 4)) for x, z in pts]
        out += struct.pack('<HHBBBBii', len(q), int(round(h * 10)), r, g, b, int(round(base * 10)), *q[0])
        for (ax, az), (bx, bz) in zip(q, q[1:]):
            out += struct.pack('<hh', bx - ax, bz - az)
        verts += len(q)
    if MASSES:
        (ROOT / 'art/environment/city-blocks.bin.gz').write_bytes(gzip.compress(bytes(out), 9, mtime=0))
    print('blocks', len(rows_out), 'outline points', verts, 'bytes', len(out))

    # Land: park/wood and water, rasterised at 2 m and box-averaged to STEP.
    fine = 2
    cols, rows = int((e - w) / fine), int((s - n) / fine)
    tr = Affine(fine, 0, w, 0, fine, n)
    green, water, green_tags = [], [], []
    for geom, tags in areas(nodes, ways, rels):
        if not geom.intersects(region):
            continue
        keys = set(tags.items())
        if keys & WATER:
            water.append(geom)
        elif keys & GREEN:
            green.append(geom)
            green_tags.append((geom, tags))
    Gf = rasterize(green, out_shape=(rows, cols), transform=tr, dtype='uint8') if green else np.zeros((rows, cols), 'uint8')
    Wf = rasterize(water, out_shape=(rows, cols), transform=tr, dtype='uint8') if water else np.zeros((rows, cols), 'uint8')
    # Parks: paths, plazas (cut from the green: paving) and tree cover (park_network, park_trees).
    green_area = unary_union([g.buffer(0) for g in green]).intersection(region) if green else Polygon()
    parks = [g.buffer(0) for g, t in green_tags if set(t.items()) & PATH_PARKS]
    wet_area = unary_union([g.buffer(0) for g in water]).intersection(region) if water else Polygon()
    paths, plazas = park_network(nodes, ways, rels, unary_union(parks).intersection(region) if parks else Polygon(), green_area, wet_area, sd_at, road)
    if plazas:
        Gf[rasterize(plazas, out_shape=(rows, cols), transform=tr, dtype='uint8') > 0] = 0
    spaced = sorted(((g, min(SPACING[k] for k in set(t.items()) & SPACING.keys())) for g, t in green_tags
                     if set(t.items()) & SPACING.keys()), key=lambda q: -q[1])
    kinds = rasterize([(g, int(sp * 10)) for g, sp in spaced], out_shape=(rows, cols), transform=tr, dtype='uint16') / 10.0
    kinds[(Gf == 0) | (Wf > 0)] = 0
    k = STEP // fine
    down = lambda a: a[:rows // k * k, :cols // k * k].reshape(rows // k, k, cols // k, k).mean((1, 3))
    G, W = down(Gf.astype(np.float32)), down(Wf.astype(np.float32))
    yy, xx = np.mgrid[:G.shape[0], :G.shape[1]]
    edge = np.minimum(np.minimum(yy, G.shape[0] - 1 - yy), np.minimum(xx, G.shape[1] - 1 - xx)) * STEP
    feather = np.clip(edge / FEATHER, 0, 1)
    feather = feather * feather * (3 - 2 * feather)
    img = np.rint(np.stack([G, W, feather], 2) * 255).astype(np.uint8)
    # Blue is the city ground's fade from the campus edge (ground_extent.py city_fade): keep it.
    land_path = ROOT / 'art/environment/city-land.webp'
    if land_path.exists():
        kept_blue = np.asarray(Image.open(land_path).convert('RGB'))[..., 2]
        if kept_blue.shape == img.shape[:2]:
            img[..., 2] = kept_blue
    Image.fromarray(img).save(land_path, lossless=True, method=6, exact=True)
    standing = found + [(p, None) for p, *_ in rail]
    kept, taken = street_trees(nodes, ways, standing, models, sd_at, W, G, road, junctions)
    kept += park_trees(kinds, fine, Wf, paths, plazas, standing, models, sd_at, road, taken)
    trees = write_trees(kept)
    write_paths(paths)
    # Street lamps on the city's arterials, and the lamp-pool map repainted with the campus lamps.
    campus = [tuple(p) for p in json.loads((ROOT / 'art/environment/scene.json').read_text())['lamps']]
    lamps = city_lamps(sd_at, campus)
    (ROOT / 'art/environment/city-lamps.json').write_text(json.dumps({'source': 'tools/detail/city_blocks.py city_lamps', 'lamps': lamps}, separators=(',', ':')) + '\n')
    Image.fromarray(paint_lamps(campus + lamps)).save(ROOT / 'art/environment/lamps.webp', lossless=True, quality=100, method=6, exact=True)
    # Water outlines (once the reference for the park-tree test; written only with MASSES).
    wet = wet_area.simplify(.5)
    ring = lambda r: [[round(x, 1), round(z, 1)] for x, z in r.coords]
    polys = [[ring(poly.exterior)] + [ring(h) for h in poly.interiors] for poly in getattr(wet, 'geoms', [wet]) if poly.geom_type == 'Polygon' and poly.area > 20]
    if MASSES:
        (ROOT / 'data/city-water.json.gz').write_bytes(gzip.compress(json.dumps({'source': 'tools/detail/city_blocks.py: OSM water areas in the city region, [outline, …islands] (test reference)', 'polygons': polys}, separators=(',', ':')).encode(), 9, mtime=0))
    meta = {'region': list(REGION), 'step': STEP, 'blocks': len(found), 'elevated': len(rail), 'droppedOnRoad': dropped,
            'clippedOffRoad': clipped, 'footwayKiosks': kiosks, 'heights': sources, 'trees': trees, 'parkPaths': len(paths), 'plazas': len(plazas)}
    (ROOT / 'art/environment/city-blocks.json').write_text(json.dumps(meta) + '\n')
    print('land', img.shape, f'{G.mean():.3f} green {W.mean():.3f} water')


def write_paths(paths):
    """art/environment/city-paths.bin.gz: int32 count, then per path uint16 points, uint8 half width × 8,
    int32 x×4, int32 z×4 (first point), int16 deltas×4 per further point."""
    out, count = bytearray(struct.pack('<i', 0)), 0
    for line, half in paths:
        q = [(round(x * 4), round(z * 4)) for x, z in line.coords]
        q = [p for i, p in enumerate(q) if i == 0 or p != q[i - 1]]
        if len(q) < 2:
            continue
        count += 1
        out += struct.pack('<HBii', len(q), int(round(half * 8)), *q[0])
        for (ax, az), (bx, bz) in zip(q, q[1:]):
            out += struct.pack('<hh', bx - ax, bz - az)
    struct.pack_into('<i', out, 0, count)
    if MASSES:
        (ROOT / 'art/environment/city-paths.bin.gz').write_bytes(gzip.compress(bytes(out), 9, mtime=0))

if __name__ == '__main__':
    main()
