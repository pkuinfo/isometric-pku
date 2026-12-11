"""Fill the white notches at the edge of the built-up area with the OSM buildings that stand there.

The Tsinghua models cover the campus, its annexes and the 清华园 street district (features.py
`extent`); the PKU-3D models cover 燕园 and its districts. Between and around them a few blocks
(东升大厦 and its neighbours at 五道口, the strip east of 中关村北大街 opposite PKU, two blocks south
of 圆明园) lay outside both, so the campus ground ended in white bays with nothing standing in
them. data/edge-buildings.json holds those blocks' OSM outlines and tags (Overpass, ODbL), picked
where the ground extent's 150 m closing (a notch) or its edge ramp covers at least a quarter or
a third of the footprint, and where no published building overlaps more than 10 %.

They become ordinary Tsinghua models: the same footprint extrusion and typology
(architecture.model), overview mesh, near file, plan and audit row as build_models.py writes,
so the atlas, overview windows, roof glass and wall tones (building_tones.mjs: the '*outside'
rule) treat them like their neighbours. Height: map levels × 3.3 m when tagged, otherwise the
median roof height of the off-campus models within 250 m (none of the raster caches that
build_models.py reads are needed). Roof colour: the median rendered roof colour of the same
neighbours (roofTone × roof luminance where a tone is set).

Idempotent: models already in the catalog are rebuilt in place. Then run
    python3 tools/detail/appearance_faces.py --folder art/tsinghua
    python3 tools/tsinghua/overview_windows.py
    bun tools/detail/roof_glass.mjs && bun tools/detail/building_tones.mjs
    python3 tools/detail/ground_extent.py

Usage: python3 tools/tsinghua/edge_buildings.py
"""
import csv
import json
import sys
from pathlib import Path

import numpy as np
from shapely import affinity, union_all
from shapely.geometry import Point, Polygon, mapping, shape

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools/tsinghua'))
sys.path.insert(0, str(ROOT / 'tools/detail'))
from features import DX, DZ, number, write  # noqa: E402
import refacade  # noqa: E402

OUT = ROOT / 'art/tsinghua'
REACH = 250.0
BASIS_LEVELS = '地图层数 × 3.3 米估算'
BASIS_NEAR = '按 250 米内两校校外楼栋屋面中位高估算，待核'
BASIS_SMALL = '小型附属建筑类型估高，待核'
BASIS_TOILET = '公厕按单层 3.3 米估算'


def local(g):
    return affinity.affine_transform(g, [DX, 0, 0, -DZ, -116.304 * DX, 39.992 * DZ])


def lonlat(g):
    return affinity.affine_transform(g, [1 / DX, 0, 0, -1 / DZ, 116.304, 39.992])


def main():
    data = json.loads((ROOT / 'data/edge-buildings.json').read_bytes())
    catalog = json.loads((OUT / 'catalog.json').read_bytes())
    audit = json.loads((OUT / 'buildings.json').read_bytes())
    geo = json.loads((OUT / 'campus.geojson').read_bytes())
    places = json.loads((OUT / 'places.json').read_bytes())
    features = geo['features']
    campus = local(shape(next(f for f in features if f['properties']['kind'] == 'campus')['geometry']))
    have = {m['id'] for m in catalog['models']}
    by_id = {a['id']: a for a in audit}
    # Neighbours: the off-campus models already published (their heights and rendered roofs).
    neigh = []
    edge = {b['id'] for b in data['buildings']}
    for m in catalog['models']:
        if m['id'] not in by_id or m['id'] in edge:
            continue
        c = Point(m['origin'][0], m['origin'][2])
        if campus.covers(c):
            continue
        a = by_id[m['id']]
        rgb = np.array(a['modelRoofRGB'], float)
        if m.get('roofTone'):
            lum = .2126 * rgb[0] + .7152 * rgb[1] + .0722 * rgb[2]
            rgb = np.clip(np.array(m['roofTone']) * lum, 0, 255)
        neigh.append((c, a['modelPeakM'], rgb))
    # PKU-3D blocks along 中关村北大街 inform the heights east and north of 燕园 (their voxel roofs
    # carry no single colour, so roofs come from the Tsinghua neighbours only).
    pku = [(Point(m['origin'][0], m['origin'][2]), m['bounds'][4] - m['bounds'][1])
           for m in json.loads((ROOT / 'art/3d/catalog.json').read_bytes())['models'] if 'bounds' in m]
    new = []
    for b in data['buildings']:
        ident, t = b['id'], dict(b['tags'])
        g = Polygon(b['outline'])
        geom = local(g)
        c = geom.centroid
        ranked = sorted(((p.distance(c), h, rgb) for p, h, rgb in neigh if p.distance(c) > 1), key=lambda r: r[0])
        near = [(h, rgb) for d, h, rgb in ranked if d <= REACH]
        if len(near) < 3:
            near = [(h, rgb) for _, h, rgb in ranked[:8]]
        heights = [n[0] for n in near] + [h for p, h in pku if 1 < p.distance(c) <= REACH and h > 3]
        levels = number(t.get('building:levels'))
        levels = int(levels) if levels and levels == int(levels) else levels
        if levels:
            h, basis = levels * 3.3, BASIS_LEVELS
        elif t.get('amenity') == 'toilets':
            h, basis = 3.3, BASIS_TOILET
        elif geom.area < 300:
            h, basis = 6.6, BASIS_SMALL
        else:
            # A small block is an annex, not a tower: at most four storeys.
            h, basis = float(np.median(heights)), BASIS_NEAR
            if geom.area < 600:
                h = min(h, 13.2)
        h = round(h * 2) / 2
        roof = tuple(int(v) for v in np.rint(np.median([n[1] for n in near], axis=0)))
        name = t.get('name')
        if name and t.get('amenity') == 'toilets': name += '公厕'
        source = 'https://www.openstreetmap.org/' + ident
        row = dict(id=ident, name=name or '未命名建筑 ' + ident.split('/')[1], modelPeakM=h, modelRoofRGB=list(roof),
                   basis=basis, source=source, osm=source, areaM2=round(geom.area, 1), levels=levels,
                   osmHeightM=number(t.get('height')), cnbhMedianM=None, cnbhPixels=0, edgeFill=True)
        feature = dict(type='Feature', id=ident, properties={**t, 'kind': 'building'}, geometry=mapping(g))
        pin = geom.representative_point()
        place = dict(id=ident, name=row['name'], aliases=[n for n in [name and '清华' + name] if n], district='清华建筑',
                     source=source, guide=source, major=False, point=[round(pin.x, 3), round(pin.y, 3)],
                     heightNote=f'{h:g} 米 · {basis}')
        new.append((ident, row, feature, place))
    ids = [n[0] for n in new]
    # Catalog rows (refacade fills origin, bounds, offset and counts); audit, geojson, places.
    for ident, row, feature, place in new:
        if ident not in have:
            catalog['models'].append(dict(id=ident, file=ident.replace('/', '-')))
            audit.append(row)
            last = max(i for i, f in enumerate(features) if f['properties']['kind'] == 'building')
            features.insert(last + 1, feature)
            last = max(i for i, p in enumerate(places) if p.get('district') == '清华建筑')
            places.insert(last + 1, place)
        else:
            by_id[ident].update(row)
            features[:] = [feature if f.get('id') == ident and f['properties']['kind'] == 'building' else f for f in features]
            places[:] = [place if p['id'] == ident else p for p in places]
    (OUT / 'catalog.json').write_text(json.dumps(catalog, ensure_ascii=False, separators=(',', ':')))
    write(OUT / 'buildings.json', audit)
    write(OUT / 'campus.geojson', geo)
    write(OUT / 'places.json', places)
    refacade.build(only=set(ids))
    # Refresh the CSV and the coverage counts from the rebuilt audit rows.
    audit = json.loads((OUT / 'buildings.json').read_bytes())
    # Append the new rows to the CSV (the published rows keep their formatting).
    with (OUT / 'buildings.csv').open(encoding='utf-8-sig', newline='') as f:
        listed = {r[0] for r in csv.reader(f)}
    with (OUT / 'buildings.csv').open('a', encoding='utf-8', newline='') as f:
        writer = csv.writer(f)
        for a in audit:
            if a['id'] in ids and a['id'] not in listed:
                writer.writerow([a[k] for k in ('id', 'name', 'modelPeakM', 'basis', 'areaM2', 'levels', 'osmHeightM', 'cnbhMedianM', 'cnbhPixels', 'source')])
    coverage = json.loads((OUT / 'coverage.json').read_bytes())
    from collections import Counter
    coverage['heightSources'] = dict(Counter(a['basis'] for a in audit))
    coverage['modelCount'] = len(audit)
    coverage['features']['building'] = sum(1 for f in features if f['properties']['kind'] == 'building')
    coverage['edgeBuildings'] = dict(source='data/edge-buildings.json', count=len(ids))
    write(OUT / 'coverage.json', coverage)
    for ident, row, _, _ in new:
        print(ident, row['name'], row['modelPeakM'], row['basis'], row['modelRoofRGB'])


if __name__ == '__main__':
    main()
