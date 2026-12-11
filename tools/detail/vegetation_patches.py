"""Keep only planted ground from the imagery vegetation class (art/3d/geography.webp, blue channel 3).

geography.py marks unmapped open ground as vegetation (class 3) where the registered World
Imagery classification sees vegetation colour. Checked against the imagery (中关村北大街 verges,
物理楼 forecourt, north of 第一体育场), most of it is tree crowns over paving: free-floating
patches of a few to a few hundred m² that the map drew as paint-splotch lawn blobs on hard
ground (reviewer V13, V4). Planted strips and beds wide enough to read as ground (the verge
strips of 中关村北大街, courtyard beds) are kept, with a clean edge.

Rule: an opening with a 3 m disc (drops parts narrower than ~6 m and rounds ragged edges),
then only connected patches of ≥ MIN_M2 remain. Mapped lawns (classes 1, 2) and sports
grounds are untouched; removed cells become plain ground.

Called by geography.py after the vegetation stamp; for the published raster run
    python tools/detail/vegetation_patches.py        (then lawn_edges.py)
"""
import numpy as np
from PIL import Image
from scipy import ndimage

from bake import ROOT

VEGETATION = 3
RADIUS_M = 3.0
MIN_M2 = 300.0


def planted(greens, metres):
    """Class-3 cells that survive the opening and the area floor; others are set to 0 in place."""
    veg = greens == VEGETATION
    k = RADIUS_M / metres
    r = int(np.ceil(k))
    yy, xx = np.mgrid[-r:r + 1, -r:r + 1]
    opened = ndimage.binary_opening(veg, xx * xx + yy * yy <= k * k)
    labels, n = ndimage.label(opened)
    area = np.bincount(labels.ravel()) * metres * metres
    area[0] = 0
    keep = area[labels] >= MIN_M2
    greens[veg & ~keep] = 0
    return int(veg.sum() - keep.sum())


def main():
    import json
    path = ROOT / 'art/3d/geography.webp'
    west, _, east, _ = json.loads((ROOT / 'art/3d/geography.json').read_bytes())['bounds']
    cover = np.array(Image.open(path).convert('RGBA'))
    dropped = planted(cover[..., 2], (east - west) / cover.shape[1])
    Image.fromarray(cover).save(path, lossless=True, quality=100, method=6, exact=True)
    print('vegetation cells removed', dropped)


if __name__ == '__main__':
    main()
