"""Street-tree rows along 中关村北大街 between the two campuses.

The avenue's sidewalks and planted separators carry continuous rows of 国槐 and 毛白杨,
but the campus tree inventories (imagery-classified crowns inside each campus) stop at the
campus walls, so the 3D avenue was bare. This script plants rows in tree pits on both
sides, every 5.5 m (Beijing arterial practice is 5–6 m), and writes them to
art/environment/scene.json under `streetTrees` (+ `streetSpecies`, `streetBasis`).

Evidence and estimates:
  * cross section: curbs, junction openings, side paths and verges from
    data/zhongguancun-avenue.json (Esri imagery, January 2026);
  * row offset from the curb: per 66 m window, the offset with the highest share of
    canopy ≥ 5 m in the Tsinghua canopy-height raster (art/tsinghua/canopy.png); windows
    with no canopy at any offset get no trees (e.g. along building frontages);
  * species and size: canopy height at the pit — ≥ 15 m → 毛白杨, else 国槐 (estimate);
    scale = height / 8.4 m like the other mapped trees;
  * trunks are lime-washed (石灰涂白), as on all Beijing street trees.
Pits keep clear of carriageways, side paths, bridges, buildings and existing trees.
Run tools/detail/tree_assignment.py and tools/detail/tree_clearance.py afterwards.

    python tools/detail/street_trees.py
"""
import json
from collections import Counter

import numpy as np
from PIL import Image
from scipy.spatial import cKDTree
from shapely import STRtree, points
from shapely.geometry import LineString

from bake import ROOT, local, write_json

SPACING = 5.5
WINDOW = 66.0          # metres of avenue per offset decision (12 pits)
PIT = 1.5              # square tree pit (m)


def read(name): return json.loads((ROOT/name).read_bytes())


def canopy():
    west, north, east, south = read('art/tsinghua/geography.json')['bounds']
    chm = np.asarray(Image.open(ROOT/'art/tsinghua/canopy.png')).astype(float)
    def sample(x, z):
        i = np.clip(((np.asarray(x)-west)/(east-west)*chm.shape[1]).astype(int), 0, chm.shape[1]-1)
        j = np.clip(((np.asarray(z)-north)/(south-north)*chm.shape[0]).astype(int), 0, chm.shape[0]-1)
        return chm[j, i]
    return sample


def main():
    scene = read('art/environment/scene.json')
    avenue = read('data/zhongguancun-avenue.json')
    sec = np.array(avenue['sections']); stations, west, east = sec[:, 0], sec[:, 1], sec[:, 3]
    verge = np.array(avenue['junction']['verges'])
    chm = canopy()
    # Obstacles: buildings and water, side paths, service roads, bridges.
    solid = []
    for base in ('data', 'art/tsinghua'):
        for f in read(base+'/campus.geojson')['features']:
            if f['properties'].get('kind') in ('building', 'water'): solid.append(local(f).buffer(2.2))
    for side in avenue['sides']:
        solid.append(LineString(side['points']).buffer({'footway': 1.3, 'cycleway': 1.6}.get(side['kind'], 2.3)+.5))
    surfaces = read('art/3d/surfaces.json')
    for bridge in read('data/bridge-crossings.json')+surfaces['bridges']:
        solid.append(LineString(bridge['points']).buffer(bridge.get('width', 4)/2+1.5))
    blocked = STRtree(solid)
    existing = [t for d in ('art/3d', 'art/tsinghua') for t in read(d+'/geography.json')['trees']]+scene['extraTrees']
    others = cKDTree([[t[1], t[2]] for t in existing])

    trees, species, basis = [], [], Counter()
    for sign, curb, verge_col, phase in ((-1, west, 1, 0.), (1, east, 2, SPACING/2)):
        # Outer limit of the street corridor: surveyed verge, else 9 m beyond the curb.
        def outer(z):
            if verge[0, 0] <= z <= verge[-1, 0]:
                return abs(np.interp(z, verge[:, 0], verge[:, verge_col])-np.interp(z, stations, curb))
            return 9.
        for start in np.arange(stations[0], stations[-1], WINDOW):
            zs = np.arange(start+phase, min(start+WINDOW, stations[-1]), SPACING)
            if not len(zs): continue
            limit = min(outer(z) for z in zs)-1.2
            if limit < 1.6: continue
            offsets = np.arange(1.4, min(limit, 12.)+.01, .5)
            cx = np.interp(zs, stations, curb)
            cover = [float((chm(cx+sign*d, zs) >= 5).mean()) for d in offsets]
            k = int(np.argmax(cover))
            if cover[k] < .15:
                basis['窗口内无冠层，未种'] += len(zs); continue
            d = offsets[k]
            for z, x0 in zip(zs, cx):
                if any(lo-4 <= z <= hi+4 for lo, hi in avenue['openings']): continue
                x = x0+sign*d
                if len(blocked.query(points(x, z), predicate='intersects')): continue
                if others.query((x, z))[0] < 5: continue
                h = float(chm(np.array([x-3, x, x+3, x, x]), np.array([z, z, z, z-3, z+3])).max())
                if h < 4: h = 9.
                kind = 1 if h >= 15 else 0
                trees.append(['deciduous-street-0', round(float(x), 2), round(float(z), 2), round(float(np.clip(h, 7, 24)/8.4), 3)])
                species.append(kind)
                basis['冠层高 ≥15 m → 毛白杨' if kind else '国槐（北京行道树主种，推定）'] += 1
    scene['streetTrees'] = trees
    scene['streetSpecies'] = ''.join(str(s) for s in species)
    scene['streetBasis'] = dict(basis)
    # Seasonal form of every street tree: broad-leaved (kinds[0]); appended after the campus forms.
    base_forms = scene['forms'][:len(scene['forms'])-scene.get('streetCount', 0)] if scene.get('streetCount') else scene['forms']
    scene['forms'] = base_forms+'0'*len(trees)
    scene['streetCount'] = len(trees)
    write_json(ROOT/'art/environment/scene.json', scene)
    print(len(trees), 'street trees', Counter(species), dict(basis))


if __name__ == '__main__':
    main()
