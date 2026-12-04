"""Regenerate the Tsinghua building meshes from the published data, without the raster caches.

build_models.py needs the CNBH and imagery caches to decide heights and roof colours. Those decisions
are published (buildings.json: modelPeakM, modelRoofRGB; campus.geojson: footprints, tags, parts),
so a facade change in architecture.py can be re-baked from the checkout alone:

    python3 tools/tsinghua/refacade.py            # every model
    python3 tools/tsinghua/refacade.py --check    # rebuild into memory and report which models differ

Writes the near files, the overview (campus.bin.gz, far meshes in catalog order), catalog bounds and
counts, plans.json and the per-model triangle counts in buildings.json. Then run
    python3 tools/detail/appearance_faces.py --folder art/tsinghua
    python3 tools/tsinghua/overview_windows.py
so the far atlas and the hidden-wall panes follow the new near models (see overview_windows.py).
"""
import argparse
import gzip
import hashlib
import json
import sys
from pathlib import Path

import numpy as np
from shapely import STRtree, affinity, union_all
from shapely.geometry import Polygon, shape

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools/tsinghua'))
sys.path.insert(0, str(ROOT / 'tools/detail'))
from features import DX, DZ, family, number, write  # noqa: E402
from architecture import model  # noqa: E402
from overview_pack import read_overview, write_overview  # noqa: E402

OUT = ROOT / 'art/tsinghua'


def local(geometry):
    return affinity.affine_transform(shape(geometry), [DX, 0, 0, -DZ, -116.304 * DX, 39.992 * DZ])


def inputs():
    features = json.loads((OUT / 'campus.geojson').read_bytes())['features']
    audit = {a['id']: a for a in json.loads((OUT / 'buildings.json').read_bytes())}
    parts = [(local(f['geometry']), f['properties']) for f in features if f['properties']['kind'] == 'part']
    roads = [local(f['geometry']) for f in features if f['properties']['kind'] == 'road' and f['geometry']['type'] == 'LineString' and f['properties'].get('highway') not in ('steps', 'path')]
    tree = STRtree(roads)
    rows = []
    for f in features:
        t = f['properties']
        if t['kind'] != 'building' or f['id'] not in audit:
            continue
        geom = union_all(family(local(f['geometry']), 'Polygon'))
        if geom.is_empty:
            continue
        a = audit[f['id']]
        t = {k: v for k, v in t.items() if k != 'kind'}
        if a.get('levels'):
            t['building:levels'] = str(a['levels'])
        t['modelId'] = f['id']
        # Streets within reach decide which wall gets the entrance (architecture.Mesh.facade).
        near = tree.query(geom.buffer(45))
        t['_street'] = union_all([roads[i] for i in near]) if len(near) else None
        pfiles = [(p.intersection(geom), top, number(pt.get('min_height')) or 0) for p, pt in parts
                  if geom.covers(p.representative_point()) and (top := (number(pt.get('height')) or (number(pt.get('building:levels')) or 0) * 3.3)) > 0]
        rows.append((f['id'], t, geom, float(a['modelPeakM']), tuple(a['modelRoofRGB']), pfiles))
    return rows, audit


def rings(area):
    return [[[round(x, 2), round(z, 2)] for x, z in ring.coords] for p in family(area, 'Polygon') for ring in [p.exterior, *p.interiors]]


def plan(geom, far_mesh, peak):
    high, outline = [], []
    for tri in far_mesh.tris:
        face = Polygon([(v[0], v[2]) for v in tri])
        if face.area <= .00001:
            continue
        outline.append(face)
        cutoff = peak * .8
        clipped = []
        for u, v in zip(tri, [*tri[1:], tri[0]]):
            if u[1] >= cutoff:
                clipped.append((u[0], u[2]))
            if (u[1] >= cutoff) != (v[1] >= cutoff):
                f = (cutoff - u[1]) / (v[1] - u[1])
                clipped.append((u[0] + f * (v[0] - u[0]), u[2] + f * (v[2] - u[2])))
        if len(clipped) >= 3:
            high.append(Polygon(clipped))
    roof_plan = union_all(outline).simplify(.025)
    return dict(map=rings(geom), roof=rings(roof_plan), upper=rings(union_all(high).simplify(.06))), roof_plan.area


def build(check=False, only=None):
    catalog = json.loads((OUT / 'catalog.json').read_bytes())
    order = {m['id']: i for i, m in enumerate(catalog['models'])}
    rows, audit = inputs()
    rows.sort(key=lambda r: order[r[0]])
    assert [r[0] for r in rows] == [m['id'] for m in catalog['models']], 'catalog and geojson disagree'
    plans = json.loads((OUT / 'plans.json').read_bytes())
    far = bytearray()
    previous = read_overview(OUT / 'campus.bin.gz') if only else b''
    changed = []
    for m, (ident, t, geom, h, roof, pfiles) in zip(catalog['models'], rows):
        far_mesh = model(geom, t, h, roof, False, pfiles)
        near_mesh = model(geom, t, h, roof, True, pfiles)
        xyz = np.asarray(far_mesh.tris)
        lo = xyz.min(axis=(0, 1))
        hi = xyz.max(axis=(0, 1))
        centre = np.round((lo + hi) / 2, 3)
        near = near_mesh.pack(centre)
        path = OUT / 'models' / (m['file'] + '.bin.gz')
        if only and ident not in only:
            # Keep the published overview records (far mesh plus merged hidden panes) of untouched models.
            m['offset'], far = len(far), far + previous[m['offset']:m['offset'] + m['count'] * 22]
            continue
        old = gzip.decompress(path.read_bytes()) if path.exists() else b''
        if old != near:
            changed.append(ident)
        if check:
            continue
        offset = len(far)
        far.extend(far_mesh.pack(centre))
        path.write_bytes(gzip.compress(near, compresslevel=9, mtime=0))
        m.update(origin=centre.tolist(), bounds=[*lo.tolist(), *hi.tolist()], offset=offset, count=len(far_mesh.tris), detail=len(near_mesh.tris))
        plans[ident], roof_area = plan(geom, far_mesh, hi[1])
        audit[ident]['roofM2'] = round(roof_area, 1)
        audit[ident]['modelPeakM'] = round(float(hi[1]), 2)
    if check:
        print(len(changed), 'models differ:', ' '.join(changed[:20]))
        return changed
    write_overview(OUT / 'campus.bin.gz', bytes(far))
    catalog['geometryRevision'] = hashlib.sha256((OUT / 'campus.bin.gz').read_bytes()).hexdigest()[:16]
    (OUT / 'catalog.json').write_text(json.dumps(catalog, ensure_ascii=False, separators=(',', ':')))
    (OUT / 'plans.json').write_text(json.dumps(plans, ensure_ascii=False, separators=(',', ':')) + '\n')
    write(OUT / 'buildings.json', [audit[m['id']] for m in catalog['models']])
    print(len(changed), 'models rebuilt;', sum(m['count'] for m in catalog['models']), 'overview triangles,', sum(m['detail'] for m in catalog['models']), 'near triangles')
    return changed


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    parser.add_argument('--check', action='store_true', help='report which models the current architecture.py would change')
    parser.add_argument('ids', nargs='*', help='rebuild only these model ids')
    args = parser.parse_args()
    build(args.check, set(args.ids) or None)
