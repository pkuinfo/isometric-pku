"""Neutral-grey `retint` for the sage-green roof colours of PKU-3D halls (catalog.json).

Usage: python3 tools/detail/roof_retint.py <k> <model id>...   (e.g. 0.7 way/445012603)

The PKU-3D voxels give the grey 筒瓦 roofs of the 1950s halls and their siblings a pale
green-grey (#80867C–#A1A594) that renders mint next to the rebuilt landmark roofs. A colour of a
model is swapped when it is a low-chroma green-grey (g ≥ r, channel spread < 26, max < 0xB0),
≥ 80 % of its area lies in the top 45 % of the model's height (so wall colours are kept) and it
covers ≥ 1 % of that roof band. Colours of the high-detail roof part (art/3d/parts/*-roof) are
all roof. The replacement is a warm neutral grey at k × the colour's luminance; k = 0.7 matches
the photographed tile (~#5C5F5A in sun) under the scene light. The geometry worker applies
`retint` at decode (near, overview and parts); model files are unchanged. The overview's appearance
atlas has it baked in: re-run appearance_faces.py after changing a retint.
"""
import collections
import gzip
import json
import struct
import sys
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[2]
CATALOG = ROOT/'art/3d/catalog.json'


def load(path):
    data = gzip.open(path).read()
    if data[:8] == b'PKUPLN01':
        n = struct.unpack('<I', data[8:12])[0]
        pos = np.frombuffer(data, dtype='<i2', offset=12, count=9*n).reshape(9, n).T.astype(float)/64
        tint = np.frombuffer(data, dtype='u1', offset=12+18*n, count=4*n).reshape(4, n).T
    else:
        n = len(data)//22
        raw = np.frombuffer(data, dtype='u1').reshape(n, 22)
        pos = raw[:, :18].copy().view('<i2').astype(float)/64
        tint = raw[:, 18:22]
    return pos.reshape(n, 3, 3), tint


def histogram(path, frac):
    pos, tint = load(path)
    cy = pos.mean(1)[:, 1]
    lo, hi = pos[..., 1].min(), pos[..., 1].max()
    area = np.linalg.norm(np.cross(pos[:, 1]-pos[:, 0], pos[:, 2]-pos[:, 0]), axis=1)/2
    upper = cy > lo+frac*(hi-lo)
    total, top = collections.Counter(), collections.Counter()
    for colour, a, u in zip(map(lambda t: tuple(int(x) for x in t[:3]), tint), area, upper):
        total[colour] += a
        if u:
            top[colour] += a
    return total, top


def sage(r, g, b):
    return g >= r and max(r, g, b)-min(r, g, b) < 26 and max(r, g, b) < 0xb0


def grey(r, g, b, k):
    y = (.3*r+.59*g+.11*b)*k
    return '%02x%02x%02x' % (round(y*1.01), round(y), round(y*.97))


def main():
    k = float(sys.argv[1])
    catalog = json.loads(CATALOG.read_text())
    rows = {m['id']: m for m in catalog['models']}
    for model in sys.argv[2:]:
        row = rows[model]
        retint = dict(row.get('retint', {}))
        total, top = histogram(ROOT/'art/3d/models'/(row['file']+'.bin.gz'), .55)
        band = sum(top.values())
        for colour, a in top.items():
            if a/band >= .01 and a/total[colour] >= .8 and sage(*colour):
                retint['%02x%02x%02x' % colour] = grey(*colour, k)
        if any(part == 'roof' for part, _ in row.get('parts', [])):
            part, _ = histogram(ROOT/'art/3d/parts'/(row['file']+'-roof.bin.gz'), 0)
            whole = sum(part.values())
            for colour, a in part.items():
                if a/whole >= .005 and sage(*colour):
                    retint['%02x%02x%02x' % colour] = grey(*colour, k)
        if retint:
            row['retint'] = retint
        print(model, retint)
    CATALOG.write_text(json.dumps(catalog, ensure_ascii=False, separators=(',', ':')))


if __name__ == '__main__':
    main()
