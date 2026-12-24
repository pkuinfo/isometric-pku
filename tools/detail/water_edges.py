"""Smooth water edges: the signed distance to the mapped shoreline (art/*/ground-field.webp, green).

The ground rasters hold water as cells (0.67 m PKU, 1.5 m Tsinghua). Drawn cell by cell a bank runs in
stairs, on shallow diagonals 5-10 m long (reviewer X9: 万泉河 north of 朗润园, 水木清华, 荷塘 streams).
The cells are rasterised from OSM outlines and centre lines (geography.py, tsinghua/ground.py,
measured_ground.py), so the outlines themselves give the bank: this stores the distance to them in
metres x 16 + 128 (below 128 is water, +-8 m), which the shader reads bilinearly and cuts at 0. Distance is
linear across an edge, so 1.5 m cells place even a 2 m channel's banks to a few centimetres.

The outlines and the raster agree cell for cell (main() checks it) except where a path is stamped over
a ribbon and where cells were edited by hand: there the smoothed outline of the cells is used. A path
that only grazes the bank by part of a cell does not cut into it (the path's own mesh lies on top).
At the campus border both fields use one shape, PKU's water inside map/extent and Tsinghua's outside.

A pixel on the land side of the bank may lie in a water cell, so water cells near the shore carry the
class (road, green) of the nearest land cell; they are still water (green channel) everywhere else.
Thin rims of channel class along a river polygon take the polygon's class (one water tone).

Run after measured_ground.py and lawn_edges.py, then first_frame.py --skip-mesh. Idempotent.
"""
import json
import sys

import numpy as np
import shapely
from affine import Affine
from PIL import Image
from rasterio.features import rasterize
from scipy import ndimage

from bake import ROOT, local
from lawn_edges import save_field, smooth
from measured_ground import lines

UNIT, REACH = 16, 8.0        # field steps per metre, metres
SLIVER = 1.0                 # a path's cells this shallow in the water are its raster steps, not an overlap (m)
BAND = 4                     # water cells next to land that carry its class


def outlines():
    pku, thu = [], []
    features = json.loads((ROOT / 'data/campus.geojson').read_bytes())['features']
    for f in features:
        p, g = f['properties'], local(f)
        if p['kind'] == 'water':
            pku.append(g)
        elif p['kind'] == 'stream':                                    # widths as in geography.py
            pku.append(g.buffer(2.2 if p.get('waterway') == 'canal' else .85))
    for f in json.loads((ROOT / 'art/tsinghua/campus.geojson').read_bytes())['features']:
        p, g = f['properties'], local(f)
        if p['kind'] == 'water':
            thu.append(g)
        elif p['kind'] == 'channel':                                   # widths as in tsinghua/ground.py
            thu.append(g.buffer(float(p.get('width') or (9 if p.get('waterway') in ('river', 'canal') else 2)) / 2))
    ribbons = list(lines())
    extent = next(local(f) for f in features if f['id'] == 'map/extent')
    return shapely.union_all([shapely.union_all(pku + ribbons).intersection(extent),
                              shapely.union_all(thu + ribbons).difference(extent)])


def distance(shape, x, z):
    """Signed distance (m, negative inside) at the points, exact within REACH."""
    shapely.prepare(shape)
    points = shapely.points(x, z)
    d = shapely.distance(shape.boundary, points)
    return np.where(shapely.contains(shape, points), -d, d)


def cells_distance(mask, px):
    """Signed distance to the outline of raster cells, corners rounded over about a metre, area kept."""
    k = 4
    soft = ndimage.gaussian_filter(np.repeat(np.repeat(mask.astype('f4'), k, 0), k, 1), k * max(1, 1 / px))
    fine = soft > np.partition(soft.ravel(), -int(mask.sum()) * k * k)[-int(mask.sum()) * k * k]
    d = (ndimage.distance_transform_edt(~fine) - ndimage.distance_transform_edt(fine)) * px / k
    return d.reshape(mask.shape[0], k, mask.shape[1], k).mean((1, 3))


def main():
    shape = outlines()
    for folder in ('art/3d', 'art/tsinghua'):
        path = ROOT / folder / 'geography.webp'
        west, north, east, _ = json.loads((ROOT / folder / 'geography.json').read_bytes())['bounds']
        cover = np.array(Image.open(path).convert('RGBA'))
        rows, cols = cover.shape[:2]
        px = (east - west) / cols
        drawn, wet = cover[..., 3] > 0, cover[..., 1] > 0
        vector = rasterize([(shape, 1)], out_shape=(rows, cols), transform=Affine(px, 0, west, 0, px, north), dtype='uint8') > 0
        cut, extra = vector & drawn & ~wet, wet & drawn & ~vector
        if (cut & (cover[..., 0] == 0)).any():
            sys.exit(f'{folder}: water outlines cover open ground the raster does not draw as water')

        near = ndimage.distance_transform_edt(vector == ndimage.binary_erosion(vector)) * px < REACH + 3
        field = np.where(vector, -REACH, REACH).astype('f4')
        j, i = np.nonzero(near)
        field[j, i] = distance(shape, west + (i + .5) * px, north + (j + .5) * px)
        for mask, join in ((cut, lambda f, d: np.maximum(f, -d)), (extra, np.minimum)):
            labels, count = ndimage.label(mask, np.ones((3, 3)))
            for k, box in enumerate(ndimage.find_objects(labels), 1):
                if mask is cut and (-field[box])[labels[box] == k].max() < SLIVER:
                    continue
                pad = int(REACH / px) + 4
                window = tuple(slice(max(0, s.start - pad), s.stop + pad) for s in box)
                field[window] = join(field[window], cells_distance(labels[window] == k, px))
        agree = (field < 0) == wet
        off = np.abs(field[drawn & ~agree])
        print(folder, 'water cells', int((wet & drawn).sum()), 'moved', off.size, 'by at most', round(float(off.max(initial=0)), 2), 'm')

        # Channel rims thinner than 6 m that touch a mapped water polygon.
        channel = cover[..., 1] == 2
        body = ndimage.binary_dilation(ndimage.distance_transform_edt(np.pad(channel, 1))[1:-1, 1:-1] * px > 3, iterations=int(4 / px))
        labels, count = ndimage.label(channel & ~body, np.ones((3, 3)))
        touching = np.unique(labels[ndimage.binary_dilation(cover[..., 1] == 1, iterations=1) & (labels > 0)])
        sizes = np.bincount(labels.ravel(), minlength=count + 1)
        edge_on = np.bincount(labels[ndimage.binary_dilation(cover[..., 1] == 1) & (labels > 0)], minlength=count + 1)
        rims = [k for k in touching if edge_on[k] > .3 * sizes[k]]
        rim = np.isin(labels, rims)
        cover[..., 1][rim] = 1

        # Land classes under the water's edge.
        land = drawn & ~wet & (cover[..., 0] != 5)
        gap, index = ndimage.distance_transform_edt(~land, return_indices=True)
        shore = wet & drawn & (gap <= BAND) & (cover[..., 0] != 5)
        for c in (0, 2):
            cover[..., c][shore] = cover[..., c][tuple(index)][shore]
        print('  channel rims', int(rim.sum()), 'shore cells', int(shore.sum()))
        Image.fromarray(cover).save(path, lossless=True, quality=100, method=6, exact=True)

        # The lawn field used to end at the water cells: take it up to the bank.
        _, edge, _, _ = smooth(cover, px)
        old = save_field(folder, None, None)
        half = old.shape[0] != rows
        shoreline = ndimage.distance_transform_edt(~wet) * px < 5
        if half:
            shrink = lambda a, order: ndimage.zoom(a.astype('f4'), .5, order=order, grid_mode=True, mode='nearest')
            edge, shoreline, field = shrink(edge, 1), shrink(shoreline, 1) > 0, shrink(field, 1)
        lawn = np.where(shoreline, np.round(edge * 255), old[..., 0]).astype('u1')
        save_field(folder, 0, lawn)
        save_field(folder, 1, np.clip(np.round(field * UNIT + 128), 0, 255).astype('u1'))
        print('  field', (ROOT / folder / 'ground-field.webp').stat().st_size, 'bytes')


if __name__ == '__main__':
    main()
