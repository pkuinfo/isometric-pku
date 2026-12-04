"""Transport layout of the campus overview meshes (art/3d/ and art/tsinghua/campus.bin.gz).

The tools work on the record layout: one 22-byte record per triangle (3 x int16 xyz in 1/64 m,
then 4 tint bytes), and catalog offsets count bytes in it. On disk the overview is stored as
planes (or, smaller once corners are shared, indexed: see to_indexed) instead: b'PKUPLN01', uint32 triangle count, the 9 int16 coordinate planes, the 4 tint
planes. The same bytes in another order gzip about 27 % smaller (PKU: 3.02 -> 2.20 MB with
zopfli), and the overview is the largest download before the 3D map's first frame. A small
overview that compresses better as records (Tsinghua) is written as records.
orbit-worker.js reads both layouts. Near-model files (models/*.bin.gz) keep the record layout.

Repack in place (also refreshes catalog.json geometryRevision):
    python3 tools/detail/overview_pack.py art/3d art/tsinghua
"""
import gzip
import hashlib
import re
import struct
import sys
import zlib
from pathlib import Path

import numpy as np

MAGIC = b'PKUPLN01'
RECORD = 22


def to_planes(raw):
    raw = bytes(raw)
    n = len(raw) // RECORD
    if len(raw) != n * RECORD:
        raise ValueError('overview is not a whole number of 22-byte records')
    rec = np.frombuffer(raw, np.uint8).reshape(n, RECORD)
    coords = rec[:, :18].copy().view('<i2').reshape(n, 9)
    return MAGIC + struct.pack('<I', n) + coords.T.tobytes() + rec[:, 18:].T.tobytes()


INDEXED = b'PKUIDX01'
ESCAPE = 65535


def to_indexed(raw):
    """Indexed layout: corners shared by triangles are stored once. b'PKUIDX01', uint32 triangle
    count n, vertex count v, escape count e; three int16 planes of vertex deltas (x, y, z, each
    from the previous vertex, vertices in first-use order); 3n uint16 corner codes, each
    high-water - index (high-water = 1 + largest index so far; 65535 = take the next uint32
    escape instead); e uint32 escapes (absolute indices); the four tint planes."""
    raw = bytes(raw)
    n = len(raw) // RECORD
    rec = np.frombuffer(raw, np.uint8).reshape(n, RECORD)
    corners = rec[:, :18].copy().view('<i2').reshape(n * 3, 3)
    _, first, inverse = np.unique(corners, axis=0, return_index=True, return_inverse=True)
    order = np.argsort(first)
    rank = np.empty_like(order)
    rank[order] = np.arange(len(order))
    index = rank[inverse.ravel()].astype(np.int64)
    vertices = corners[first[order]].astype(np.int32)
    deltas = np.diff(vertices, axis=0, prepend=np.zeros((1, 3), np.int32)).astype('<i2')
    high = np.concatenate([[0], np.maximum.accumulate(index)[:-1] + 1])
    code = high - index
    escape = code >= ESCAPE
    codes = np.where(escape, ESCAPE, code).astype('<u2')
    return (INDEXED + struct.pack('<III', n, len(vertices), int(escape.sum())) + deltas.T.tobytes() +
            codes.tobytes() + index[escape].astype('<u4').tobytes() + rec[:, 18:].T.tobytes())


def from_indexed(payload):
    n, v, e = struct.unpack_from('<III', payload, 8)
    at = 20
    vertices = np.cumsum(np.frombuffer(payload, '<i2', 3 * v, at).reshape(3, v).T.astype(np.int32), axis=0).astype('<i2')
    at += 6 * v
    codes = np.frombuffer(payload, '<u2', 3 * n, at).astype(np.int64)
    at += 6 * n
    escapes = np.frombuffer(payload, '<u4', e, at)
    at += 4 * e
    index = np.empty(3 * n, np.int64)
    high, k = 0, 0
    for i, c in enumerate(codes):
        if c == ESCAPE:
            j = int(escapes[k]); k += 1
        else:
            j = high - int(c)
        index[i] = j
        high = max(high, j + 1)
    rec = np.empty((n, RECORD), np.uint8)
    rec[:, :18] = np.ascontiguousarray(vertices[index].reshape(n, 9)).view(np.uint8).reshape(n, 18)
    rec[:, 18:] = np.frombuffer(payload, np.uint8, 4 * n, at).reshape(4, n).T
    return rec.tobytes()


def from_planes(payload):
    """Record layout of an overview payload in any layout."""
    if payload[:8] == INDEXED:
        return from_indexed(payload)
    if len(payload) % RECORD != 12 or payload[:8] != MAGIC:
        return payload
    n = struct.unpack_from('<I', payload, 8)[0]
    coords = np.frombuffer(payload, '<i2', 9 * n, 12).reshape(9, n).T
    tints = np.frombuffer(payload, np.uint8, 4 * n, 12 + 18 * n).reshape(4, n).T
    rec = np.empty((n, RECORD), np.uint8)
    rec[:, :18] = np.ascontiguousarray(coords).view(np.uint8).reshape(n, 18)
    rec[:, 18:] = tints
    return rec.tobytes()


def compress(payload):
    try:
        import zopfli.gzip
        return zopfli.gzip.compress(payload, numiterations=5)
    except ImportError:
        return gzip.compress(payload, compresslevel=9, mtime=0)


def read_overview(path):
    return from_planes(gzip.decompress(Path(path).read_bytes()))


def write_overview(path, raw):
    # Planes win on large overviews (PKU); a small one can compress better as records (Tsinghua).
    # The indexed layout wins once the overview shares corners (overview_simplify.mjs).
    raw = bytes(raw)
    quick = lambda payload: len(zlib.compress(payload, 6))
    Path(path).write_bytes(compress(min((raw, to_planes(raw), to_indexed(raw)), key=quick)))


def repack(folder):
    folder = Path(folder)
    mesh, catalog = folder / 'campus.bin.gz', folder / 'catalog.json'
    original = mesh.read_bytes()
    raw = read_overview(mesh)
    write_overview(mesh, raw)
    assert read_overview(mesh) == raw
    before = len(original)
    if mesh.stat().st_size >= before:
        mesh.write_bytes(original)
        print(f'{mesh}: kept ({before} bytes)')
        return
    revision = hashlib.sha256(mesh.read_bytes()).hexdigest()[:16]
    text = catalog.read_text(encoding='utf-8')
    text, count = re.subn(r'("geometryRevision":\s*")[0-9a-f]+"', lambda m: m.group(1) + revision + '"', text)
    if count != 1:
        raise ValueError(f'{catalog}: geometryRevision not found')
    catalog.write_text(text, encoding='utf-8')
    print(f'{mesh}: {before} -> {mesh.stat().st_size} bytes, revision {revision}')


if __name__ == '__main__':
    for folder in sys.argv[1:] or ['art/3d', 'art/tsinghua']:
        repack(folder)
