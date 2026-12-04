"""Re-height Tsinghua flat-roof models in place, without the CNBH/imagery caches of build_models.py.

A model whose CONTROL height (build_models.py) changed after the last full build is rescaled
vertically: near file art/tsinghua/models/<id>.bin.gz and its overview records in
art/tsinghua/campus.bin.gz (same face count, so every catalog offset stays valid), catalog origin and
bounds, and the published audit rows (buildings.csv/json, places.json, model-checks, appearance
review). Only for extruded flat-roof models (vertical scale keeps their shape).

usage: python3 tools/tsinghua/height_override.py way/937833951 5 "<依据>" <来源 URL> [...]
"""
import csv
import gzip
import io
import json
import sys
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[2]
THU = ROOT / 'art/tsinghua'
REC = np.dtype([('p', '<i2', (9,)), ('t', 'u1', (4,))])


def rescale(raw, base, old_y, new_y, k):
    """Records hold (vertex − origin) × 64; heights scale about the model base."""
    faces = np.frombuffer(raw, dtype=REC).copy()
    p = faces['p'].reshape(-1, 3, 3).astype(float) / 64
    p[..., 1] = base + (p[..., 1] + old_y - base) * k - new_y
    faces['p'] = np.round(p * 64).astype('<i2').reshape(-1, 9)
    return faces.tobytes()


def apply(ident, height, basis, source):
    catalog = json.loads((THU / 'catalog.json').read_text())
    row = next(m for m in catalog['models'] if m['id'] == ident)
    old_h = row['bounds'][4] - row['bounds'][1]
    k = height / old_h
    old_y, base = row['origin'][1], row['bounds'][1]
    new_y = round(base + (old_y - base) * k, 3)
    near = THU / 'models' / (row['file'] + '.bin.gz')
    near.write_bytes(gzip.compress(rescale(gzip.open(near).read(), base, old_y, new_y, k), 9, mtime=0))
    far_path = THU / 'campus.bin.gz'
    far = bytearray(gzip.open(far_path).read())
    a, b = row['offset'], row['offset'] + row['count'] * 22
    far[a:b] = rescale(bytes(far[a:b]), base, old_y, new_y, k)
    far_path.write_bytes(gzip.compress(bytes(far), 9, mtime=0))
    row['origin'][1] = new_y
    row['bounds'][4] = round(base + height, 3)
    (THU / 'catalog.json').write_text(json.dumps(catalog, ensure_ascii=False, separators=(',', ':')))

    def edit_csv(path, key, fields):
        text = path.read_text(encoding='utf-8-sig', newline='')
        rows = list(csv.reader(io.StringIO(text)))
        for r in rows:
            if r and r[0] == ident:
                for col, val in fields.items():
                    r[rows[0].index(col)] = val
        out = io.StringIO()
        csv.writer(out, lineterminator='\r\n' if '\r\n' in text else '\n').writerows(rows)
        path.write_text(out.getvalue(), encoding='utf-8-sig', newline='')

    edit_csv(THU / 'buildings.csv', ident, {'模型峰值（米）': f'{height:g}', '依据': basis, '来源': source})
    edit_csv(ROOT / 'data/appearance-review.csv', ident, {'近景最高点 m': f'{height:.3f}', '远景最高点 m': f'{height:.3f}', '高度依据': basis, '公开资料': source})
    for name, update in [('buildings.json', lambda r: r.update(modelPeakM=height, basis=basis, source=source)),
                         ('places.json', lambda r: r.update(guide=source, heightNote=f'{height:g} 米 · {basis}'))]:
        path = THU / name
        data = json.loads(path.read_text())
        for r in data if isinstance(data, list) else data.get('places', data.get('buildings', [])):
            if r.get('id') == ident:
                update(r)
        path.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')))
    checks = json.loads((ROOT / 'data/model-checks.json').read_text())
    if ident in checks:
        checks[ident].update(nearM=round(height, 3), farM=round(height, 3), roofMedianM=round(height, 2))
        (ROOT / 'data/model-checks.json').write_text(json.dumps(checks, ensure_ascii=False, separators=(',', ':')))
    print(f'{ident}: {old_h:.2f} → {height} m')


if __name__ == '__main__':
    args = sys.argv[1:]
    for i in range(0, len(args), 4):
        apply(args[i], float(args[i + 1]), args[i + 2], args[i + 3])
