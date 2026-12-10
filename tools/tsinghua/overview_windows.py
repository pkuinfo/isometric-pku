"""Give the Tsinghua overview the near models' windows on walls the appearance atlas cannot paint.

A Tsinghua near model is its overview mesh plus window panes (glass quads 6.5 cm proud of the wall)
and an 8 cm cornice band (architecture.Mesh.walls, detail=True); shapes, roofs and colours are the
same triangles. The overview paints windows from the facade atlas instead (appearance_faces.py):
one orthographic image per box side, matched by depth. A courtyard wall, the inside of a U or C
plan and a wing behind another wing are hidden in that projection, so far away they showed blank
plaster and gained every window when the near model streamed in. Those panes (about 6 % of all)
are now overview triangles too; walls the atlas does reach keep their atlas windows.

The test mirrors the overview shader (orbit-scene.js, OVERVIEW): the side whose axis dominates the
face normal, the outermost surface's depth there (appearance_faces.cpp at RES metres per texel)
and the same depth tolerance. A detail triangle is kept when any of its sample points fails on
both sides of its axis. The overview becomes base ∪ kept details in near-file order, so the tool
is idempotent and the selection depends on the near model only.

Usage: python3 tools/tsinghua/overview_windows.py    (after build_models.py / height_override.py)
"""
import ctypes
import gzip
import hashlib
import json
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools/detail'))
from overview_pack import RECORD, read_overview, write_overview  # noqa: E402

THU = ROOT / 'art/tsinghua'
RES = .25           # metres per texel of the occlusion images (atlas: ~0.85, bilinear)
AXES = [(2, 1, 0), (2, 1, 0), (0, 2, 1), (0, 1, 2), (0, 1, 2)]   # appearance_faces.cpp
PAD = 4
REC = np.dtype([('p', '<i2', (3, 3)), ('t', 'u1', 4)])
# Barycentric sample points: centroid and towards each corner.
SAMPLES = np.array([[1 / 3, 1 / 3, 1 / 3], [.6, .2, .2], [.2, .6, .2], [.2, .2, .6]])


def projector(temp):
    lib = Path(temp) / 'faces.so'
    subprocess.run(['c++', '-std=c++17', '-O3', '-shared', '-fPIC', str(ROOT / 'tools/detail/appearance_faces.cpp'), '-o', str(lib)], check=True)
    project = ctypes.CDLL(str(lib)).project_faces
    project.argtypes = [ctypes.c_char_p, ctypes.c_int] + [ctypes.c_void_p] * 5   # …, pixels, heights (sky term)
    project.restype = None
    return project


def hidden(project, near, m):
    """Mask of near faces the atlas leaves unpainted (shader match below one half)."""
    faces = np.frombuffer(near, REC)
    lo = np.array(m['bounds'][:3], 'f4') - np.array(m['origin'], 'f4')
    hi = np.array(m['bounds'][3:], 'f4') - np.array(m['origin'], 'f4')
    size = np.maximum(.01, hi - lo)
    dims = np.array([[int(np.ceil(size[a] / RES)) + 2 * PAD, int(np.ceil(size[b] / RES)) + 2 * PAD] for a, b, _ in AXES], np.int32)
    pixels = np.zeros(int((dims[:, 0] * dims[:, 1]).sum()) * 6, 'u1')
    heights = np.zeros(pixels.size // 6, 'f4')   # outward depth per texel; unused here
    project(near, len(faces), lo.ctypes.data, hi.ctypes.data, dims.ctypes.data, pixels.ctypes.data, heights.ctypes.data)
    images, at = [], 0
    for w, h in dims:
        images.append(pixels[at:at + w * h * 6].reshape(h, w, 6))
        at += w * h * 6
    p = faces['p'].astype('f4') / 64
    normal = np.abs(np.cross(p[:, 1] - p[:, 0], p[:, 2] - p[:, 0]))
    roof = normal[:, 1] > np.maximum(normal[:, 0], normal[:, 2])
    xwall = ~roof & (normal[:, 0] > normal[:, 2])
    points = (np.einsum('sk,fka->fsa', SAMPLES, p) - lo) / size    # faces × samples × xyz in 0..1
    painted = np.zeros(points.shape[:2], bool)
    for side, (u, v, d) in enumerate(AXES):
        faces_here = roof if side == 2 else xwall if side < 2 else ~roof & ~xwall
        if not faces_here.any():
            continue
        w, h = dims[side]
        q = points[faces_here]
        x = np.clip((PAD + q[..., u] * (w - 2 * PAD)).astype(int), 0, w - 1)
        y = np.clip((PAD + q[..., v] * (h - 2 * PAD)).astype(int), 0, h - 1)
        depth = 1 - q[..., d] if side in (1, 4) else q[..., d]
        texel = images[side][y, x]
        reach = size[d]
        gap = (texel[..., 3] / 255 - depth) * reach
        tolerance = np.maximum(np.where(gap > 0, 3.5, 1.6), reach * .07)
        # smoothstep(tolerance, 2·tolerance, |gap|) < 0.5
        painted[faces_here] |= (texel[..., 5] > 0) & (np.abs(gap) < 1.5 * tolerance)
    return ~painted.all(axis=1)


def publish(folder=THU):
    catalog_path, mesh = folder / 'catalog.json', folder / 'campus.bin.gz'
    catalog = json.loads(catalog_path.read_bytes())
    raw = read_overview(mesh)
    chunks, added = [], 0
    with tempfile.TemporaryDirectory() as temp:
        project = projector(temp)
        for m in catalog['models']:
            base = raw[m['offset']:m['offset'] + m['count'] * RECORD]
            have = {base[i:i + RECORD] for i in range(0, len(base), RECORD)}
            near = gzip.decompress((folder / 'models' / (m['file'] + '.bin.gz')).read_bytes())
            records = [near[i:i + RECORD] for i in range(0, len(near), RECORD)]
            if not have <= set(records):
                raise ValueError(f"{m['id']}: overview triangles missing from the near model")
            # Only glass joins the overview: frames, sills, balconies and canopies are near detail.
            keep = hidden(project, near, m) & (np.frombuffer(near, REC)['t'][:, 3] == 12)
            out = [r for r, k in zip(records, keep) if k or r in have]
            added += len(out) - m['count']
            m['offset'], m['count'] = sum(map(len, chunks)), len(out)
            chunks.append(b''.join(out))
    write_overview(mesh, b''.join(chunks))
    assert read_overview(mesh) == b''.join(chunks)
    catalog['geometryRevision'] = hashlib.sha256(mesh.read_bytes()).hexdigest()[:16]
    catalog_path.write_text(json.dumps(catalog, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    total = sum(m['count'] for m in catalog['models'])
    print(f'{mesh}: {total} triangles ({added:+d}), {mesh.stat().st_size} bytes, revision {catalog["geometryRevision"]}')


if __name__ == '__main__':
    publish()
