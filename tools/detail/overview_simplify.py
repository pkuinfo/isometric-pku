"""Rebuild a campus overview (campus.bin.gz) by edge-collapse simplification of the detailed models.

Usage: python3 tools/detail/overview_simplify.py art/3d
Runs overview_simplify.mjs (bun + meshoptimizer), rewrites each model's `offset`/`count` and the
geometryRevision in catalog.json and packs the overview (overview_pack.write_overview). Re-run
appearance_faces.py afterwards only if the detailed models changed; the atlas does not depend on
the overview.
"""
import hashlib
import json
import subprocess
import sys
import tempfile
from pathlib import Path

from overview_pack import RECORD, read_overview, write_overview


def simplify(folder):
    folder = Path(folder)
    catalog_path, mesh = folder / 'catalog.json', folder / 'campus.bin.gz'
    with tempfile.TemporaryDirectory() as temp:
        records, counts = Path(temp) / 'overview.bin', Path(temp) / 'counts.json'
        subprocess.run(['bun', str(Path(__file__).with_name('overview_simplify.mjs')), str(folder), str(records), str(counts)], check=True)
        raw, counts = records.read_bytes(), json.loads(counts.read_bytes())
    catalog = json.loads(catalog_path.read_bytes())
    offset = 0
    for m in catalog['models']:
        m['offset'], m['count'] = offset, counts[m['id']]
        offset += m['count'] * RECORD
    assert offset == len(raw)
    write_overview(mesh, raw)
    assert read_overview(mesh) == raw
    catalog['geometryRevision'] = hashlib.sha256(mesh.read_bytes()).hexdigest()[:16]
    catalog_path.write_text(json.dumps(catalog, ensure_ascii=False, separators=(',', ':')))
    print(f'{mesh}: {len(raw) // RECORD} triangles, {mesh.stat().st_size} bytes, revision {catalog["geometryRevision"]}')


if __name__ == '__main__':
    for folder in sys.argv[1:] or ['art/3d']:
        simplify(folder)
