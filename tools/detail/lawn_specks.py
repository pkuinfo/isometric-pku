"""Remove isolated lawn specks from PKU's land-cover raster (art/3d/sinolc.webp, PUNCHLIST W14).

Where no lawn is mapped the terrain shader (orbit-geography.js) draws turf on ground that both
SinoLC (classes 2-4) and the Sentinel-2 scene class 4 call green. Where the two overlap by a corner
that left round green flecks of 1-2 m² on plain paving, such as the two beside 颐和园路 in front of
北大西门, where imagery shows paving. A patch under MIN_M2 that touches no other lawn is finer than
either source resolves (Sentinel's classes are 20 m), so its cells take the nearest other class.

Idempotent. Re-run after landcover_baseline.py, then first_frame.py --skip-mesh and build-ui.mjs.
Usage: python tools/detail/lawn_specks.py
"""
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

FOLDER = Path(__file__).resolve().parents[2] / 'art/3d'
MIN_M2 = 5


def main():
    path = FOLDER / 'sinolc.webp'
    image = Image.open(path)
    pixels = np.array(image)
    classes = pixels if pixels.ndim == 2 else pixels[..., 0]
    cover = np.array(Image.open(FOLDER / 'geography.webp'))
    if classes.shape != cover.shape[:2]:
        raise SystemExit('sinolc.webp and geography.webp must share a grid')
    scene = np.array(Image.open(FOLDER / 'sentinel-scl.png').convert('L').resize(classes.shape[::-1], Image.Resampling.NEAREST))
    road, water, ground = (cover[..., i] for i in range(3))
    green = np.isin(classes, (2, 3, 4))
    evidence = (road == 0) & (water == 0) & (ground == 0) & green & (scene == 4)
    lawn = evidence | ((ground >= 1) & (ground <= 3))
    label, count = ndimage.label(lawn, np.ones((3, 3)))
    area = np.bincount(label.ravel(), minlength=count + 1) * (2 / 3) ** 2
    speck = evidence & (area[label] < MIN_M2)
    nearest = ndimage.distance_transform_edt(green, return_distances=False, return_indices=True)
    out = pixels.copy()
    out[speck] = pixels[tuple(nearest)][speck]
    if speck.any():
        Image.fromarray(out).save(path, lossless=True, quality=100, method=6, exact=True)
    print('specks', len(np.unique(label[speck])), 'cells', int(speck.sum()))


if __name__ == '__main__':
    main()
