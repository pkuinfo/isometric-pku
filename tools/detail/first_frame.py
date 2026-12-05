"""First-frame derivatives of the 3D map's launch files (index.html downloads them before the bundles).

A wide start view (no `place` / `at` in the URL) draws its first frame from smaller stand-ins and
swaps in the full files once that frame is on screen (src/orbit/orbit-loading.js `firstFrame`):

- `<campus>/geography-first.webp`, `sinolc-first.webp`: class rasters sampled every STRIDE-th cell
  (nearest, as the shader samples them; ~2 m / 4.5 m cells instead of 0.67 m / 1.5 m).
- `art/3d/campus-first.bin.gz`: the PKU overview simplified to a quarter of its triangle budget
  (overview_simplify.mjs, OVERVIEW_SCALE): 'PKUFRS01', uint32 model count m, m uint32 triangle
  counts (catalog order), then an overview payload (overview_pack layouts), gzip as a whole.
- `art/environment/city-first.webp`: the 13.5 m city map at half size (27 m), WebP quality CITY_QUALITY.

Every view also reads `<campus>/terrain-delta.dat` instead of terrain.dat (which the Python tools
keep using): the same int16 grid as 2-D differences (x[j,i] − x[j,i−1] − x[j−1,i] + x[j−1,i−1],
first row / column 1-D), which compresses to about half on the wire. Lossless.

`art/first-frame.json` records the source hashes; tests/first-frame.test.mjs fails when a source
changed without re-running this tool.

Usage: python3 tools/detail/first_frame.py [--skip-mesh]
"""
import gzip
import hashlib
import io
import json
import struct
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image

sys.path.insert(0, str(Path(__file__).parent))
from overview_pack import RECORD, compress, to_indexed, to_planes  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
STRIDE = {'art/3d': 4, 'art/tsinghua': 4}
CITY_QUALITY = 80
MESH_SCALE = .06
MANIFEST = ROOT / 'art/first-frame.json'


def sha(path):
    return hashlib.sha256((ROOT / path).read_bytes()).hexdigest()[:16]


def lossless(image, path):
    buffer = io.BytesIO()
    image.save(buffer, 'WEBP', lossless=True, quality=100, method=6, exact=True)
    (ROOT / path).write_bytes(buffer.getvalue())


def rasters(folder, entries):
    for name in ('geography', 'sinolc'):
        source, target = f'{folder}/{name}.webp', f'{folder}/{name}-first.webp'
        pixels = np.asarray(Image.open(ROOT / source))[::STRIDE[folder], ::STRIDE[folder]]
        lossless(Image.fromarray(np.ascontiguousarray(pixels)), target)
        entries[target] = {'source': source, 'sha': sha(source), 'stride': STRIDE[folder]}


def terrain(folder, entries):
    source, target = f'{folder}/terrain.dat', f'{folder}/terrain-delta.dat'
    info = json.loads((ROOT / folder / 'geography.json').read_bytes())
    h = np.fromfile(ROOT / source, '<i2').reshape(info['rows'], info['cols']).astype(np.int32)
    d = h.copy()
    d[0, 1:] = np.diff(h[0])
    d[1:, 0] = np.diff(h[:, 0])
    d[1:, 1:] = h[1:, 1:] - h[1:, :-1] - h[:-1, 1:] + h[:-1, :-1]
    # int16 wrap-around is undone by the decoder's int16 accumulation (same modular sums).
    (ROOT / target).write_bytes(d.astype('<i2').tobytes())
    entries[target] = {'source': source, 'sha': sha(source)}


def city(entries):
    source, target = 'art/environment/city-preview.webp', 'art/environment/city-first.webp'
    buffer = io.BytesIO()
    image = Image.open(ROOT / source).convert('RGB')
    image.resize((image.width // 2, image.height // 2), Image.LANCZOS).save(buffer, 'WEBP', quality=CITY_QUALITY, method=6)
    (ROOT / target).write_bytes(buffer.getvalue())
    entries[target] = {'source': source, 'sha': sha(source), 'quality': CITY_QUALITY, 'scale': .5}


def mesh(entries):
    folder = 'art/3d'
    catalog = json.loads((ROOT / folder / 'catalog.json').read_bytes())
    with tempfile.TemporaryDirectory() as temp:
        records, counts = Path(temp) / 'first.bin', Path(temp) / 'counts.json'
        subprocess.run(['bun', str(Path(__file__).with_name('overview_simplify.mjs')), str(ROOT / folder), str(records), str(counts)],
                       check=True, env={**__import__('os').environ, 'OVERVIEW_SCALE': str(MESH_SCALE)})
        raw, counts = records.read_bytes(), json.loads(counts.read_bytes())
    order = [counts[m['id']] for m in catalog['models']]
    assert sum(order) * RECORD == len(raw)
    quick = lambda payload: len(gzip.compress(payload, 6))
    payload = min((raw, to_planes(raw), to_indexed(raw)), key=quick)
    head = b'PKUFRS01' + struct.pack(f'<I{len(order)}I', len(order), *order)
    target = f'{folder}/campus-first.bin.gz'
    (ROOT / target).write_bytes(compress(head + payload))
    source = f'{folder}/catalog.json'
    entries[target] = {'source': source, 'sha': sha(source), 'scale': MESH_SCALE, 'triangles': sum(order)}


def main():
    entries = json.loads(MANIFEST.read_bytes()) if MANIFEST.exists() else {}
    for folder in STRIDE:
        rasters(folder, entries)
        terrain(folder, entries)
    city(entries)
    if '--skip-mesh' not in sys.argv:
        mesh(entries)
    for path, entry in entries.items():
        entry['revision'] = sha(path)   # served as ?v=<revision> (immutable at the edge)
    MANIFEST.write_text(json.dumps(entries, indent=1, sort_keys=True) + '\n')
    for path in entries:
        print(f'{path}: {(ROOT / path).stat().st_size} bytes')


if __name__ == '__main__':
    main()
