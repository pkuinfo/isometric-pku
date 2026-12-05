"""Assign a species to every modelled tree from the evidence we have, and say how.

Reads the seasonal forms in art/environment/scene.json (imagery-classified crown forms
plus OSM-tagged individuals), the water polygons of both campuses, the 2006 heritage
tree symbols and the tree scales (canopy height). Everything beyond a tagged
individual is a heuristic; the basis counts are written next to the result so the
map can be honest about it. Output: art/environment/tree-species.json with one
digit per tree in the renderer's order (PKU, Tsinghua, extra OSM trees, street rows).

Species ids: 0 国槐 Sophora, 1 毛白杨 poplar, 2 银杏 ginkgo, 3 元宝枫 maple, 4 垂柳 willow,
5 油松 Chinese pine, 6 白皮松 lacebark pine, 7 桧柏/侧柏 juniper, 8 雪松 cedar, 9 海棠/玉兰 blossom,
a (10) 法桐 London plane — one base-36 character per tree. `paint` flags lime-washed trunks.
"""
import json
from collections import Counter
import numpy as np
from scipy.spatial import cKDTree
from shapely import STRtree
from shapely.geometry import Point
from bake import ROOT, local, write_json

def read(p): return json.loads(p.read_bytes())

def main():
    scene = read(ROOT / 'art/environment/scene.json')
    # Street rows (中关村北大街) and avenue rows (campus avenues, OSM tree rows, 未名湖 shore) come
    # last with their own species; both are 'street' here.
    avenue_rows = scene.get("avenueTrees", [])
    street = scene.get("streetTrees", []) + avenue_rows
    street_species = scene.get('streetSpecies', '') + scene.get('avenueSpecies', '')
    street_paint = '1' * len(scene.get('streetTrees', [])) + scene.get('avenuePaint', '')
    trees = [t for d in ('art/3d', 'art/tsinghua') for t in read(ROOT / d / 'geography.json')['trees']] + scene['extraTrees'] + street
    forms = scene['forms']
    assert len(forms) == len(trees), (len(forms), len(trees))
    xy = np.array([[t[1], t[2]] for t in trees]); scale = np.array([t[3] for t in trees])
    # Trees placed from photographs (tools/detail/photo_trees.py) sit at the end of extraTrees;
    # leave them out of the random draws and row detection so every other tree keeps its species.
    ids = scene['extraNodeIds'] + [''] * len(scene['extraTrees'])
    geo = len(trees) - len(street) - len(scene['extraTrees'])
    photo_new = {geo + k for k, ident in enumerate(ids[:len(scene['extraTrees'])]) if str(ident).startswith('photo/')}
    # Existing campus trees standing in an avenue row take the row's species (data/avenue-rows.json).
    rows_file = read(ROOT / 'data/avenue-rows.json') if (ROOT / 'data/avenue-rows.json').exists() else {'reassign': []}
    in_row = {}
    if rows_file['reassign']:
        row_tree = cKDTree(xy[:len(trees) - len(street)])
        for x, z, sp, lime in rows_file['reassign']:
            d, i = row_tree.query((x, z))
            if d < .05: in_row[int(i)] = (sp, lime)
    r = np.random.default_rng(2026)
    stable = [i for i in range(len(trees)) if i not in photo_new]
    draw = np.zeros(len(trees)); draw[stable] = r.random(len(stable))
    # Species read from photographs: the nearest campus tree within 5 m (or the added tree).
    photo = {}; photo_scale = {}
    campus = cKDTree(xy[:len(trees) - len(street)])
    for n, p in enumerate(read(ROOT / 'data/photo-trees.json')['trees']):
        d, i = campus.query((p['x'], p['z']))
        if d > 5: continue
        photo[int(i)] = p['species']
        if 'h' in p and scale[i] * 8.3 < .85 * p['h']: photo_scale[int(i)] = round(p['h'] / 8.3, 3)
    # Lakes and ponds large enough to carry a willow fringe (unnamed ditches excluded).
    water = [local(f) for base in ('data', 'art/tsinghua') for f in read(ROOT / base / 'campus.geojson')['features']
             if f['properties'].get('kind') == 'water']
    lakes = [w for w in water if w.area > 1500]
    shore = STRtree([w.exterior for w in lakes])
    # Named avenues with photo evidence (CC0 Wikimedia photos by 清華匿名學生, 2019):
    # 新民路 is a London-plane tunnel; 清华路 by the 校河 bridge has lime-washed ginkgo rows.
    avenues = {}
    for f in read(ROOT / 'art/tsinghua/campus.geojson')['features']:
        name = f['properties'].get('name')
        if f['properties'].get('kind') == 'road' and name in ('新民路', '清华路'):
            avenues.setdefault(name, []).append(local(f))
    avenue_index = {name: STRtree(lines) for name, lines in avenues.items()}
    heritage = cKDTree([p[:2] for p in read(ROOT / 'data/heritage-trees.json')['points'] if p[2] == '针叶树形'])
    # Avenue rows: a tree with neighbours on opposite sides at street-tree spacing.
    # Street rows keep their own species; leave them out so campus row groups stay unchanged.
    base = len(trees) - len(street)
    # Photo additions follow every campus tree, so building the index without them keeps the
    # positions (and the query order that decides the row unions) of all campus trees.
    tree_index = cKDTree(xy[:base - len(photo_new)]); parent = list(range(len(trees)))
    def find(i):
        while parent[i] != i: parent[i] = parent[parent[i]]; i = parent[i]
        return i
    for i, p in enumerate(xy[:base]):
        if i in photo_new: continue
        near = [j for j in tree_index.query_ball_point(p, 15) if j != i]
        vectors = [(j, xy[j] - p) for j in near if 4.5 <= np.hypot(*(xy[j] - p)) <= 15]
        for a, (j, u) in enumerate(vectors):
            for k, v in vectors[a + 1:]:
                cos = np.dot(u, v) / (np.linalg.norm(u) * np.linalg.norm(v))
                if cos < -.94:
                    parent[find(i)] = find(j); parent[find(i)] = find(k)
    rows = Counter(find(i) for i in range(len(trees)))
    out = []; paint = []; basis = Counter()
    for i, (t, form) in enumerate(zip(trees, forms)):
        s = scale[i]; pt = Point(*xy[i]); d = draw[i]; avenue = False
        if i >= len(trees) - len(street):
            # Street rows (tools/detail/street_trees.py) carry their own species and are lime-washed.
            k = i - (len(trees) - len(street))
            species = int(street_species[k], 36)
            out.append(species); paint.append(street_paint[k])
            basis['行道树：道路断面 + 冠层高度（位置推定）' if k < len(street) - len(avenue_rows) else '行道树：校园大道成行补植（avenue_rows.py）'] += 1
            continue
        if i >= len(trees) - len(street) - len(scene['extraTrees']):
            why = 'OSM 单株标签'
        else:
            why = None
        if form == '3': species = 4
        elif form == '4': species = 2
        elif form == '5': species = 9
        elif form == '1': species = 5; why = why or '冬季影像常绿 + 原模板针叶'
        elif form == '2':
            if s >= 1.75: species = 8 if d < .6 else 5; why = why or '冬季影像常绿，高大 → 雪松/油松（推定）'
            elif heritage.query(xy[i])[0] <= 30: species = 6; why = why or '冬季影像常绿，靠近 2006 年古树针叶符号 → 白皮松（推定）'
            else: species = 7 if d < .55 else (6 if d < .75 else 5); why = why or '冬季影像常绿，小型 → 桧柏/白皮松/油松（推定）'
        elif len(avenue_index['新民路'].query_nearest(pt, max_distance=12)):
            species = 10; avenue = True; why = why or '阔叶，新民路两侧 12 m 内 → 法桐（照片）'
        elif len(avenue_index['清华路'].query_nearest(pt, max_distance=12)):
            species = 2; avenue = True; why = why or '阔叶，清华路两侧 12 m 内 → 银杏（照片，路段推定）'
        else:
            nearest = shore.query_nearest(pt, return_distance=True, max_distance=16)
            if len(nearest[0]):
                species = 4 if d < .82 else 0; why = why or '阔叶，距湖岸 ≤16 m → 垂柳（推定）'
            elif s >= 2.15:
                species = 1 if d < .8 else 0; why = why or '阔叶，冠高 ≥18 m → 毛白杨（推定）'
            elif rows[find(i)] >= 4:
                h = (find(i) * 2654435761) % 1000 / 1000
                species = 0 if h < .5 else 2 if h < .72 else 1 if h < .88 else 3
                why = why or '阔叶，行道树序列 → 国槐/银杏/毛白杨/元宝枫（按行推定）'
            else:
                species = 0 if d < .52 else 3 if d < .68 else 2 if d < .78 else 1 if d < .86 else (9 if s < 1.3 else 0)
                why = why or '阔叶，散植 → 国槐为主（推定）'
        if i in in_row:
            species, lime_row = in_row[i]; avenue = True; why = '行道树行内原有树，改为该行树种（avenue_rows.py）'
        if i in photo:
            species = photo[i]; why = '照片 + 冬季影像核定（data/photo-trees.json）'
        if why is None: why = '原模板形态'
        # 石灰涂白: street rows of 国槐/毛白杨/银杏/元宝枫 get lime-washed trunks (Beijing practice,
        # seen on 清华路 ginkgo); plane trunks on 新民路 are left bare in the photos.
        lime = (rows[find(i)] >= 4 or avenue) and species in (0, 1, 2, 3) and form not in ('1', '2', '3')
        if i in in_row: lime = bool(in_row[i][1]) and species in (0, 1, 2, 3)
        out.append(species); paint.append('1' if lime else '0'); basis[why] += 1
    write_json(ROOT / 'art/environment/tree-species.json', {
        'species': ''.join(np.base_repr(v, 36).lower() for v in out),
        'paint': ''.join(paint),
        # Canopy heights raised to the photographed size (index → instance scale, 8.3 m per unit).
        'scale': {str(i): v for i, v in sorted(photo_scale.items())},
        'names': ['国槐', '毛白杨', '银杏', '元宝枫', '垂柳', '油松', '白皮松', '桧柏', '雪松', '海棠玉兰', '法桐'],
        'counts': dict(Counter(out)), 'basis': dict(basis),
        'note': '除 OSM 单株标签和有照片的新民路、清华路外均为推定：湖岸垂柳、按冠高推定毛白杨、行道树按行随机分配，古树符号附近常绿为白皮松；paint 标记行道树树干涂白。'})
    print(Counter(out), basis)

if __name__ == '__main__':
    main()
