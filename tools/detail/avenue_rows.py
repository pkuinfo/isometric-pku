"""Avenue tree rows and kerb hedges on the named campus avenues, OSM tree rows and the 未名湖 shore.

The campus tree inventories come from a canopy-height raster: a closed row of street trees
reads as one long crown there, so the great avenues (五四路, 学堂路, 清华路, 新民路 …) got one
model tree every 20–30 m instead of a tree every 5–7 m on both kerbs. This script plants the
missing pits, regularly spaced along each kerb as the rows really are, and writes them to
art/environment/scene.json under `avenueTrees` (+ `avenueSpecies`, `avenuePaint`, `avenueForms`,
`avenueBasis`) with clipped kerb hedges under `hedges`. Existing model trees close to a row
keep their place but take the row's species (data/avenue-rows.json → tree_assignment.py).

Evidence and estimates (SOURCES.md, research/trees7.md):
  * OSM `natural=tree_row` ways inside either campus: a tree every 6 m on the mapped line;
  * 新民路 法桐 and the 清华路 银杏 by 二校门: CC0 photos (2019年清華路秋景, 清華落葉);
  * a Tsinghua avenue with double 毛白杨/银杏 rows behind a clipped kerb hedge
    (Commons: Streetview of Tsinghua University, 2024) — taken as the pattern of 学堂路;
  * 西门内 ginkgo (办公楼前华表旁, bjnews 2024) → 西门路 rows;
  * 未名湖 shore: a near-continuous willow fringe (Commons: Weiming Lake in spring);
  * everything else is 推定: 国槐 is Beijing's default street tree, pits every 6 m, trunks
    lime-washed as on all Beijing street rows; hedges 0.75 m high (photos show 0.7–1.0 m).
Row offsets are width/2 + 1.6 m from the centreline (tree pit behind the kerb). Heights come
from the canopy raster at the pit (≥ 4 m) and otherwise the species' usual street size.
Run tools/detail/tree_assignment.py and tools/detail/tree_clearance.py afterwards.

    python tools/detail/avenue_rows.py
"""
import gzip
import json
import xml.etree.ElementTree as ET
from collections import Counter

import numpy as np
from PIL import Image
from scipy.spatial import cKDTree
from shapely import STRtree, points
from shapely.geometry import LineString, Point, Polygon
from shapely.ops import linemerge, unary_union

from bake import ROOT, local, write_json

SOPHORA, POPLAR, GINKGO, MAPLE, WILLOW, PINE, LACEBARK, JUNIPER, CEDAR, BLOSSOM, PLANE = range(11)
NAMES = ['国槐', '毛白杨', '银杏', '元宝枫', '垂柳', '油松', '白皮松', '桧柏', '雪松', '海棠玉兰', '法桐']
# Street size per species: (min, max, default when the canopy raster shows nothing), metres.
HEIGHT = {SOPHORA: (9, 16, 12), POPLAR: (14, 24, 19), GINKGO: (8, 16, 12), PLANE: (10, 18, 14), WILLOW: (7, 12, 9), JUNIPER: (4, 9, 6), MAPLE: (7, 12, 9)}
CLASS_WIDTH = {'primary': 14, 'secondary': 12, 'tertiary': 9, 'residential': 7, 'unclassified': 6, 'living_street': 5, 'service': 4.5, 'pedestrian': 5}
H0 = 8.3
TEMPLATE = {WILLOW: 'willow-garden-0', JUNIPER: 'pine-garden-0'}


def read(name): return json.loads((ROOT / name).read_bytes())


def canopy(folder):
    west, north, east, south = read(folder + '/geography.json')['bounds']
    chm = np.asarray(Image.open(ROOT / folder / 'canopy.png')).astype(float)
    def sample(x, z):
        i = np.clip(((np.asarray(x) - west) / (east - west) * chm.shape[1]).astype(int), 0, chm.shape[1] - 1)
        j = np.clip(((np.asarray(z) - north) / (south - north) * chm.shape[0]).astype(int), 0, chm.shape[0] - 1)
        return chm[j, i]
    return sample, (west, north, east, south)


def osm_tree_rows():
    rows = {}
    for file in ('data/source.osm.gz', 'art/tsinghua/source.osm.gz'):
        root = ET.parse(gzip.open(ROOT / file))
        nodes = {n.get('id'): ((float(n.get('lon')) - 116.304) * 85403.82, (39.992 - float(n.get('lat'))) * 111034.48) for n in root.findall('node')}
        for w in root.findall('way'):
            t = {i.get('k'): i.get('v') for i in w.findall('tag')}
            if t.get('natural') != 'tree_row': continue
            pts = [nodes[r.get('ref')] for r in w.findall('nd') if r.get('ref') in nodes]
            if len(pts) >= 2: rows[w.get('id')] = (LineString(pts), t)
    return rows


def mixed(*pattern):
    """Species along a row by pit index, e.g. mixed(POPLAR, POPLAR, GINKGO)."""
    return lambda k, x, z: pattern[k % len(pattern)]


def main():
    scene = read('art/environment/scene.json')
    widths = read('data/road-widths.json')
    roads, cores, water, buildings = [], [], [], []
    by_name, seen = {}, set()
    for base in ('data', 'art/tsinghua'):
        for f in read(base + '/campus.geojson')['features']:
            p = f['properties']; kind = p.get('kind')
            if kind == 'road':
                g = local(f)
                if g.geom_type != 'LineString' or p.get('bridge') or p.get('tunnel') or f['id'] in seen: continue
                seen.add(f['id'])
                hw = p.get('highway'); w = widths.get(f['id'], [CLASS_WIDTH.get(hw, 3)])[0]
                roads.append((f['id'], g, w, hw))
                if p.get('name'): by_name.setdefault(p['name'], []).append((g, w, f['id']))
            elif kind == 'building' and f['id'] not in seen: seen.add(f['id']); buildings.append(local(f))
            elif kind == 'water': water.append((p.get('name'), f['id'], local(f)))
            elif kind in ('district', 'campus') and p.get('name') in ('北京大学', '清华大学校门内边界'): cores.append(local(f))
    campus = unary_union(cores)
    carriageway = STRtree([g.buffer(w / 2 + .6, quad_segs=2) for _, g, w, _ in roads])
    blocked = STRtree([b.buffer(2.5, quad_segs=2) for b in buildings] + [g.buffer(.5, quad_segs=2) for _, _, g in water])
    existing = [t for d in ('art/3d', 'art/tsinghua') for t in read(d + '/geography.json')['trees']] + scene['extraTrees'] + scene.get('streetTrees', [])
    others = cKDTree([[t[1], t[2]] for t in existing])
    chm = {base: canopy(folder) for base, folder in (('data', 'art/3d'), ('art/tsinghua', 'art/tsinghua'))}
    rng = np.random.default_rng(7)

    # 二校门 splits 清华路: poplars to the west, the ginkgo rows around the gate, planes east (推定 beyond the gate).
    ermen = next(local(f).centroid for f in read('art/tsinghua/campus.geojson')['features'] if f['id'] == 'way/993282841')
    # The gate's axis stays open from the arch across 清华路 (World Imagery: an open paved forecourt
    # south of the gate, the ginkgo rows only to either side; critique V8). Pits that fall in front of
    # the arch are left out; the rng draw is still spent so every other tree keeps its size.
    # 5 m either side of the gate (was 3): the pit 4.2 m west of it stood on the landing of the
    # crossing there, and its bare crown crossed the arch in the search view (data/tree-clearance.json
    # leaves that tree out until this script is run again).
    gx0, gz0, gx1, gz1 = local(next(f for f in read('art/tsinghua/campus.geojson')['features'] if f['id'] == 'way/993282841')).bounds
    ermen_axis = Polygon([(gx0 - 5, gz1), (gx1 + 5, gz1), (gx1 + 5, gz1 + 28), (gx0 - 5, gz1 + 28)])
    # 主楼 forecourt (reviewer Y1): 清华路 crosses the paved plaza in front of 主楼 with no kerb and
    # no trees. Esri World Imagery (2026-01) shows open paving from the steps to the half-round
    # lawn, tree clumps only at the plaza's north-west and north-east corners (the campus canopy
    # trees there stay), and open asphalt at the two side junctions; photos from the south
    # (redocn 11251385, nipic 37333599, Baidu Baike 清华大学主楼) show the lawn running up to the
    # paving. Both rows are left out between the side roads (x 1846–1981, the row's own line
    # z −882…−858); the rng draw is still spent so every other tree keeps its size.
    main_forecourt = Polygon([(1846, -882), (1981, -882), (1981, -858), (1846, -858)])
    def qinghua_lu(k, x, z):
        if abs(x - ermen.x) < 170: return GINKGO
        return POPLAR if x < ermen.x else PLANE
    AVENUES = [
        # campus, road name, species by pit, spacing (m), kerb hedge, basis
        ('data', '五四路', mixed(SOPHORA, SOPHORA, SOPHORA, POPLAR), 6, False, '国槐为主夹毛白杨，推定'),
        ('data', '西门路', mixed(GINKGO), 6, False, '西门内银杏（办公楼前华表旁，新京报 2024）'),
        ('data', '燕南路', mixed(SOPHORA), 6, False, '国槐，推定'),
        ('data', '勺园路', mixed(SOPHORA), 6, False, '国槐，推定'),
        ('art/tsinghua', '学堂路', mixed(POPLAR, POPLAR, GINKGO), 5, True, '毛白杨夹银杏、路缘绿篱（Commons 清华街景 2024，路名推定）'),
        ('art/tsinghua', '清华路', qinghua_lu, 6, True, '二校门两侧银杏（照片）；西段毛白杨、东段法桐推定'),
        ('art/tsinghua', '新民路', mixed(PLANE), 7, False, '法桐（CC0 照片 2019）'),
        ('art/tsinghua', '至善路', mixed(SOPHORA), 6, True, '国槐、路缘绿篱，推定'),
        ('art/tsinghua', '明德路', mixed(SOPHORA, SOPHORA, GINKGO), 6, True, '国槐夹银杏、路缘绿篱，推定'),
        ('art/tsinghua', '熙春路', mixed(SOPHORA), 6, False, '国槐，推定'),
        ('art/tsinghua', '紫荆路', mixed(SOPHORA), 6, False, '国槐，推定'),
        ('art/tsinghua', '日新路', mixed(SOPHORA), 6, False, '国槐，推定'),
        ('art/tsinghua', '近春路', mixed(SOPHORA), 6, False, '国槐，推定'),
    ]
    gates = [local(f) for f in read('art/tsinghua/campus.geojson')['features'] if f['id'] in ('way/1369111543',)]
    trees, species, paint, basis, hedges, reassign = [], [], [], Counter(), [], []
    placed = []  # xz of new pits, to keep rows from doubling where avenues meet

    def height(base, x, z, sp):
        lo, hi, default = HEIGHT.get(sp, HEIGHT[SOPHORA])
        h = float(chm[base][0](np.array([x - 2, x, x + 2, x, x]), np.array([z, z, z, z - 2, z + 2])).max())
        if h < 4: h = default
        return float(np.clip(h, lo, hi)) * (.94 + .12 * rng.random())

    def plant(base, x, z, sp, lime, why, spacing):
        if not campus.covers(Point(x, z)): return False
        if len(carriageway.query(points(x, z), predicate='intersects')) or len(blocked.query(points(x, z), predicate='intersects')): return False
        if any((x - u) ** 2 + (z - v) ** 2 < (spacing * .7) ** 2 for u, v in placed[-40:]): return False
        d, j = others.query((x, z))
        if d < 4.5:
            t = existing[j]
            reassign.append([t[1], t[2], sp, lime]); basis[why + '（原有树改种）'] += 1
            return False
        h = height(base, x, z, sp)
        if ermen_axis.covers(Point(x, z)): basis['二校门轴线留空（World Imagery）'] += 1; return False
        if main_forecourt.covers(Point(x, z)): basis['主楼前广场留空（World Imagery）'] += 1; return False
        trees.append([TEMPLATE.get(sp, 'deciduous-street-0'), round(x, 2), round(z, 2), round(h / H0, 3)])
        species.append(sp); paint.append(lime); basis[why] += 1; placed.append((x, z))
        return True

    for base, name, pick, spacing, hedge, why in AVENUES:
        parts = by_name.get(name, [])
        if not parts: print('no road named', name); continue
        width = max(w for _, w, _ in parts); own = {i for _, _, i in parts}
        merged = linemerge([g for g, _, _ in parts])
        lines = [merged] if merged.geom_type == 'LineString' else list(merged.geoms)
        for line in lines:
            for sign, phase in ((-1, 0.), (1, spacing / 2)):
                kerb = line.offset_curve(sign * (width / 2 + 1.6), quad_segs=2)
                for k, d in enumerate(np.arange(phase + 2, kerb.length - 2, spacing)):
                    p = kerb.interpolate(d + rng.uniform(-.5, .5)); a = kerb.interpolate(max(0, d - 1)); b = kerb.interpolate(min(kerb.length, d + 1))
                    n = np.array([a.y - b.y, b.x - a.x]); n /= max(1e-6, np.linalg.norm(n))
                    off = rng.uniform(-.3, .3)
                    sp = pick(k, p.x, p.y)
                    plant(base, p.x + n[0] * off, p.y + n[1] * off, sp, 1 if sp in (SOPHORA, POPLAR, GINKGO, MAPLE) else 0, name + '：' + why, spacing)
                if hedge:
                    strip = line.offset_curve(sign * (width / 2 + .7), quad_segs=2)
                    for other_id, g, w, _ in roads:
                        if other_id in own: continue
                        if g.distance(strip) < w / 2 + 2.5: strip = strip.difference(g.buffer(w / 2 + 2.5, quad_segs=2))
                    for b in buildings:
                        if b.distance(strip) < 1.2: strip = strip.difference(b.buffer(1.2, quad_segs=2))
                    # Gate passages stay open: no kerb hedge within 12 m of a campus gate (清华西门: the
                    # photos through the opening show the bare road; a hedge there read as a green
                    # ribbon framed in the arch, critique 8 #8).
                    for g in gates:
                        if g.distance(strip) < 12: strip = strip.difference(g.buffer(12, quad_segs=2))
                    strip = strip.difference(main_forecourt)   # 主楼's plaza: no kerb, so no kerb hedge either
                    for part in ([strip] if strip.geom_type == 'LineString' else list(getattr(strip, 'geoms', []))):
                        if part.geom_type == 'LineString' and part.length >= 4 and campus.covers(part.centroid):
                            hedges.append(np.round(np.array(part.simplify(.3).coords), 2).tolist())
    # OSM tree rows inside either campus (species from the tag when given, 国槐 otherwise).
    for ident, (line, t) in osm_tree_rows().items():
        if not campus.covers(line.centroid): continue
        base = 'data' if line.centroid.x < 400 else 'art/tsinghua'
        sp = JUNIPER if t.get('leaf_type') == 'needleleaved' else SOPHORA
        for d in np.arange(1, line.length, 6):
            p = line.interpolate(d)
            plant(base, p.x, p.y, sp, 0 if sp == JUNIPER else 1, 'OSM tree_row 每 6 m（树种推定）' if sp == SOPHORA else 'OSM tree_row 每 6 m（针叶标签）', 6)
    # 未名湖 shore willows every 9 m, 3 m back from the water (Commons spring photo: a near-continuous fringe).
    lake = next(g for name, _, g in water if name == '未名湖')
    rings = [lake.exterior] + list(lake.interiors)
    for ring in rings:
        shore = Polygon(ring).buffer(3, quad_segs=2).exterior
        for d in np.arange(0, shore.length, 9):
            p = shore.interpolate(d + rng.uniform(-1, 1))
            if lake.distance(p) < 1.5: continue
            plant('data', p.x, p.y, WILLOW, 0, '未名湖岸垂柳每 9 m（Commons 春景照片，位置推定）', 9)

    scene['avenueTrees'] = trees
    scene['avenueSpecies'] = ''.join(np.base_repr(s, 36).lower() for s in species)
    scene['avenuePaint'] = ''.join(str(p) for p in paint)
    scene['avenueForms'] = ''.join('3' if s == WILLOW else '1' if s == JUNIPER else '0' for s in species)
    scene['avenueBasis'] = dict(basis)
    scene['hedges'] = hedges
    base_len = len(scene['forms']) - scene.get('avenueCount', 0)
    scene['forms'] = scene['forms'][:base_len] + scene['avenueForms']
    scene['avenueCount'] = len(trees)
    write_json(ROOT / 'art/environment/scene.json', scene)
    write_json(ROOT / 'data/avenue-rows.json', {
        'note': '行道树行内 4.5 m 内的原有树改为该行树种（x, z, 树种, 涂白）；由 tools/detail/avenue_rows.py 生成，tree_assignment.py 读取。',
        'reassign': [[round(x, 2), round(z, 2), s, l] for x, z, s, l in reassign]})
    print(len(trees), 'avenue trees', {NAMES[k]: v for k, v in Counter(species).items()}, len(hedges), 'hedge runs',
          round(sum(LineString(h).length for h in hedges)), 'm;', len(reassign), 'existing trees reassigned')
    for k, v in sorted(basis.items(), key=lambda i: -i[1]): print(' ', v, k)


if __name__ == '__main__':
    main()
