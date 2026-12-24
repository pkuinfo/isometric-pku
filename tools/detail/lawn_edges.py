"""Smooth the lawn edges of the ground-cover rasters (art/*/geography.webp, blue channel) and write
their continuous edge field (art/*/ground-field.webp, red channel; green is water_edges.py's).

The lawn classes come from imagery classified cell by cell (0.67 m PKU, 1.5 m Tsinghua): their edges
run as 2–4 m saw-teeth and single-cell notches that the shader's B-spline class pick (orbit-geography.js)
can only round, so close views showed stepped lawn borders (critique 6 #2). Here the lawn indicator is
Gaussian-blurred (σ = 1 m) and re-thresholded at ½ — a mean-curvature step that removes teeth and
notches under ~1.5 m while keeping strips wider than ~1.4 m, straight kerbs and corners rounder than
1 m. Only cells between lawn and plain ground change: roads, water, sports grounds and the
off-campus area are untouched. Cells that become lawn take the nearest lawn cell's class.
A re-thresholded raster still steps along shallow diagonals (runs of 3–5 cells), so the blurred
field itself is kept as an 8-bit channel (0 outside free ground, ½ on the edge): the shader
samples it bilinearly where lawn meets plain ground and cuts it at ½, a straight or gently curved
edge at any zoom. The field is σ ≥ 1 m smooth, so the cell grid does not show in it; it is steepened
×2 about ½ (the ramp stays ≥ 1.5 cells wide) and PKU's is stored at half resolution (1.33 m),
which keeps the edge within ≈ 0.2 m and the file near 150 kB.
Idempotent within a cell or two; rerun after a ground bake:  python tools/detail/lawn_edges.py
(then water_edges.py).
"""
import numpy as np
from PIL import Image
from scipy import ndimage

from bake import ROOT

SIGMA_M = 1.0
LAWN = (1, 2, 3)          # green classes in the blue channel (4+ are sports grounds)


def smooth(cover, metres):
    r, w, g, a = (cover[..., k] for k in range(4))
    lawn = np.isin(g, LAWN) & (r == 0) & (w == 0)
    free = (r == 0) & (w == 0) & ((g == 0) | lawn) & (a > 0)
    # Water cells at the shore carry the land's class (water_edges.py): the field runs up to the bank.
    turf = np.isin(g, LAWN) & (r == 0)
    field = ndimage.gaussian_filter(turf.astype("f4"), max(SIGMA_M, metres) / metres, mode="nearest")   # ≥ 1 cell (Tsinghua 1.5 m)
    new = (field > .5) & free
    out = cover.copy()
    gained, lost = new & ~lawn, lawn & ~new & free
    if gained.any():
        idx = ndimage.distance_transform_edt(~lawn, return_distances=False, return_indices=True)
        out[..., 2][gained] = g[tuple(idx)][gained]
    out[..., 2][lost] = 0
    edge = np.where((r == 0) & (g < 4) & (a > 0), np.clip((field - .5) * 2 + .5, 0, 1), 0)
    return out, edge, int(gained.sum()), int(lost.sum())


def save_field(folder, channel, values):
    """Replace one channel of ground-field.webp (0 lawn, 1 shore distance); returns the image."""
    path = ROOT / folder / 'ground-field.webp'
    image = np.array(Image.open(path).convert('RGB')) if path.exists() else np.zeros((*values.shape, 3), 'u1')
    if channel is not None:
        image[..., channel] = values
        Image.fromarray(image).save(path, lossless=True, quality=100, method=6)
    return image


def main():
    import json
    for folder in ('art/3d', 'art/tsinghua'):
        path = ROOT / folder / 'geography.webp'
        info = json.loads((ROOT / folder / 'geography.json').read_bytes())
        cover = np.array(Image.open(path).convert('RGBA'))
        west, north, east, _ = info['bounds']
        out, edge, gained, lost = smooth(cover, (east - west) / cover.shape[1])
        Image.fromarray(out).save(path, lossless=True, quality=100, method=6, exact=True)
        if (east - west) / cover.shape[1] < 1:     # fine grids: half resolution is enough for a σ 1 m field
            edge = ndimage.zoom(edge, .5, order=1, grid_mode=True, mode='nearest')
        save_field(folder, 0, np.round(edge * 255).astype('u1'))
        print(folder, 'lawn cells +', gained, '−', lost)


if __name__ == '__main__':
    main()
