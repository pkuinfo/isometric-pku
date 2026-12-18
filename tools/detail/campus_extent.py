"""Campus extent: which modelled buildings stand on a campus, and which stand in the city around it.

The 3D map draws the two campuses; the city around them is only roads on a calm ground that fades
out from the campus edge (orbit-shadow.js `cityInk`). The rule for "campus":

  * 北京大学: the PKU-3D map area (data/campus.geojson, kind `boundary`, which the survey raster
    art/3d/geography.webp fills): 燕园 with 畅春园, 畅春新园, 蔚秀园, 承泽园, 燕东园, 中关园 and
    中关新园. Every model of art/3d/catalog.json is part of that map and stays.
  * 清华大学: the mapped campus area (art/tsinghua/campus.geojson, kind `extent`): the campus
    relation (relation/7469216) with the university's annex estates listed in
    art/tsinghua/coverage.json `annexWays` (蓝旗营, 东南小区, 荷清苑, 双清苑, …).

A model of art/tsinghua/catalog.json with less than half of its footprint (its bounds where the
map has no outline for it) inside either area gets `"outside": true`: the viewer does not draw it
(orbit.js), and tools/detail/ground_extent.py leaves it out of the campus ground. Those are the
edge-fill blocks of data/edge-buildings.json (五道口 东升大厦 and its neighbours, the strip east of
中关村北大街 opposite 燕园, the blocks south of 成府路 and south of 圆明园), which were city context.

Then run python3 tools/detail/ground_extent.py.

Usage: python3 tools/detail/campus_extent.py
"""
import json
from pathlib import Path

from shapely import union_all
from shapely.geometry import box, shape
from shapely.affinity import affine_transform

ROOT = Path(__file__).resolve().parents[2]
DX, DZ = 85403.82, 111034.48
SHARE = .5


def local(g):
    return affine_transform(g, [DX, 0, 0, -DZ, -116.304 * DX, 39.992 * DZ])


def campus_areas():
    """(PKU map area, Tsinghua mapped campus area) in local metres (x east, z south)."""
    pku = json.loads((ROOT / 'data/campus.geojson').read_text())['features']
    thu = json.loads((ROOT / 'art/tsinghua/campus.geojson').read_text())['features']
    return (union_all([local(shape(f['geometry'])) for f in pku if f['properties']['kind'] == 'boundary']),
            union_all([local(shape(f['geometry'])) for f in thu if f['properties']['kind'] == 'extent']))


def main():
    pku, thu = campus_areas()
    campus = pku | thu
    features = json.loads((ROOT / 'art/tsinghua/campus.geojson').read_text())['features']
    outlines = {f.get('id'): local(shape(f['geometry'])) for f in features if f['properties']['kind'] == 'building' and f.get('id')}
    path = ROOT / 'art/tsinghua/catalog.json'
    catalog = json.loads(path.read_bytes())
    out = []
    for m in catalog['models']:
        x0, _, z0, x1, _, z1 = m['bounds']
        g = outlines.get(m['id']) or box(x0, z0, x1, z1)
        if not g.is_valid:
            g = g.buffer(0)
        m.pop('outside', None)
        if g.intersection(campus).area < SHARE * g.area:
            m['outside'] = True
            out.append(m['id'])
    path.write_text(json.dumps(catalog, ensure_ascii=False, separators=(',', ':')))
    edge = {b['id'] for b in json.loads((ROOT / 'data/edge-buildings.json').read_text())['buildings']}
    print(f'{len(out)} of {len(catalog["models"])} Tsinghua models outside the campus areas;',
          f'{len(set(out) - edge)} of them not edge-fill blocks, {len(edge - set(out))} edge-fill blocks inside')


if __name__ == '__main__':
    main()
