"""Ground extent: where the 3D map stands on campus ground (art/tsinghua/ground-extent.png).

The campus ground blends into the pale city plane at the survey edge. The survey rasters alone
end inside built-up land in places (燕东园 between the PKU and Tsinghua surveys, where Tsinghua's
cover alpha is still ramping out), and a short blend there left white voids between buildings.
This mask says where ground belongs: the full-alpha survey of both campuses, plus every modelled
building (catalog bounds) grown by BUILDING_MARGIN and the modelled municipal streets along the
campus edge (art/3d/surfaces.json `streets`, both kerbs plus STREET_MARGIN), closed over
CLOSE_RADIUS gaps and with holes filled. Wider bays along the edge stay open (BAY_RADIUS 0; they were
closed over 120 m while the city plane was white): the city ground beside the campus has the campus
paving's tone, so a bay reads as ground without being claimed as campus;
the edge-fill blocks once modelled there (tools/tsinghua/edge_buildings.py) are city, not campus
(catalog `outside`, tools/detail/campus_extent.py), and neither they nor the landmark street blocks
outside the campuses stand on the map or widen this ground. Mapped park
and wood land (art/environment/city-land.webp R, the city plane's park ink) outside Tsinghua's campus
boundary (art/tsinghua/campus.geojson, kind campus) and outside PKU's survey is then taken out again:
the street margin and Tsinghua's survey ran the campus granite ~30 m into 圆明园 west of 中关村北大街,
where the park wall stands on the park's mapped edge (reviewer V11). It is stored as a signed distance to that edge (metres × SCALE + 128, positive inside) on
the Tsinghua terrain grid's bounds at STEP metres, so the shader's bilinear read gives a smooth
curved edge at any zoom instead of cell stair-steps (orbit-geography.js `groundExtent`).

The city around the campuses recedes from that edge: art/environment/city-land.webp's blue channel
(R park land and G water stay as tools/detail/city_blocks.py wrote them) holds how present the
city ground is, 1 on the campus ground's edge falling smoothly to 0 at FADE metres out, where the
plane is the plain pale ink (orbit-shadow.js `cityInk`). Roads are drawn over it at full strength
at any distance (orbit-city-streets.js).

Usage: python3 tools/detail/ground_extent.py
"""
import json
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage
from rasterio.features import rasterize
from rasterio.transform import Affine
from shapely.geometry import Polygon

ROOT = Path(__file__).resolve().parents[2]
STEP = 4.0            # stored cell, metres
WORK = 2.0            # working cell, metres
BUILDING_MARGIN = 14.0
STREET_MARGIN = 12.0
CLOSE_RADIUS = 40.0
BAY_RADIUS = 0.0      # > 0 closes bays along the edge (120 m until the city layer was withdrawn)
SMOOTH = 4.0          # gaussian sigma on the distance field, metres (rounds bbox corners)
SCALE = 4.0           # stored units per metre (±32 m range)
MAPPED_SHARE = .5     # park pieces with fewer classified survey cells than this leave the ground
FADE = 420.0          # the city ground's presence falls to nothing this far from the campus ground
FADE_SMOOTH = 36.0    # gaussian sigma on that distance, metres (no crease along the medial lines)


def survey(folder, threshold, xs, zs):
    geo = json.loads((ROOT / folder / 'geography.json').read_text())
    alpha = np.asarray(Image.open(ROOT / folder / 'geography.webp').convert('RGBA'))[..., 3]
    west, north, east, south = geo['bounds']
    h, w = alpha.shape
    u = np.floor((xs - west) / (east - west) * w).astype(int)
    v = np.floor((zs - north) / (south - north) * h).astype(int)
    inside = (u[None, :] >= 0) & (u[None, :] < w) & (v[:, None] >= 0) & (v[:, None] < h)
    a = alpha[np.clip(v, 0, h - 1)[:, None], np.clip(u, 0, w - 1)[None, :]]
    return inside & (a >= threshold)


def park_outside_campus(xs, zs, mask):
    """Cells of mask on the city plane's park land (half-coverage contour) outside both campuses,
    taken by connected piece: only pieces whose Tsinghua survey cells are mostly unclassified ground
    (share of cells with any mapped class below MAPPED_SHARE). That is the strip the street margin and
    the survey ran into the park; the residential greens north of the campus (荷清园, 双清苑) are
    tagged parks too, but their lawns and paths are surveyed and stay campus ground."""
    meta = json.loads((ROOT / 'art/environment/city-blocks.json').read_text())
    w, n, _, _ = meta['region']
    step = meta['step']
    land = np.asarray(Image.open(ROOT / 'art/environment/city-land.webp').convert('RGB'))[..., 0] / 255
    # Bilinear on the 4 m cells (the shader's B-spline contour runs within a metre of this one).
    u = np.clip((xs - w) / step - .5, 0, land.shape[1] - 1.001)
    v = np.clip((zs - n) / step - .5, 0, land.shape[0] - 1.001)
    i, j = u.astype(int), v.astype(int)
    fu, fv = (u - i)[None, :], (v - j)[:, None]
    a = land[j[:, None], i[None, :]]
    b = land[j[:, None], i[None, :] + 1]
    c = land[j[:, None] + 1, i[None, :]]
    d = land[j[:, None] + 1, i[None, :] + 1]
    park = (a * (1 - fu) + b * fu) * (1 - fv) + (c * (1 - fu) + d * fu) * fv >= .5
    rings = [Polygon([((lon - 116.304) * 85403.82, (39.992 - lat) * 111034.48) for lon, lat in f['geometry']['coordinates'][0]])
             for f in json.loads((ROOT / 'art/tsinghua/campus.geojson').read_text())['features'] if f['properties'].get('kind') == 'campus']
    cell = xs[1] - xs[0]
    campus = rasterize(rings, out_shape=park.shape, transform=Affine(cell, 0, xs[0] - cell / 2, 0, cell, zs[0] - cell / 2), dtype='uint8') > 0
    pieces, count = ndimage.label(park & ~campus & ~survey('art/3d', 255, xs, zs) & mask)
    geo = json.loads((ROOT / 'art/tsinghua/geography.json').read_text())
    cover = np.asarray(Image.open(ROOT / 'art/tsinghua/geography.webp').convert('RGBA'))
    west, north, east, south = geo['bounds']
    h, w = cover.shape[:2]
    u = np.clip(np.floor((xs - west) / (east - west) * w).astype(int), 0, w - 1)
    v = np.clip(np.floor((zs - north) / (south - north) * h).astype(int), 0, h - 1)
    mapped = (cover[v[:, None], u[None, :], :3] > 0).any(axis=2)
    share = ndimage.mean(mapped, pieces, np.arange(1, count + 1))
    return np.isin(pieces, 1 + np.flatnonzero(share < MAPPED_SHARE))


def main():
    geo = json.loads((ROOT / 'art/tsinghua/geography.json').read_text())
    west, north, east, south = geo['bounds']
    xs = west + (np.arange(int((east - west) / WORK)) + .5) * WORK
    zs = north + (np.arange(int((south - north) / WORK)) + .5) * WORK
    mask = survey('art/3d', 255, xs, zs) | survey('art/tsinghua', 242, xs, zs)
    built = np.zeros_like(mask)
    for folder in ('art/3d', 'art/tsinghua'):
        for model in json.loads((ROOT / folder / 'catalog.json').read_text())['models']:
            if model.get('outside'):
                continue
            x0, _, z0, x1, _, z1 = model['bounds']
            i0, i1 = np.searchsorted(xs, [x0, x1])
            j0, j1 = np.searchsorted(zs, [z0, z1])
            built[j0:max(j1, j0 + 1), i0:max(i1, i0 + 1)] = True
    mask |= ndimage.distance_transform_edt(~built) * WORK <= BUILDING_MARGIN
    for street in json.loads((ROOT / 'art/3d/surfaces.json').read_text())['streets']:
        line = np.zeros_like(mask)
        for (ax, az), (bx, bz) in zip(street['points'], street['points'][1:]):
            t = np.linspace(0, 1, max(2, int(np.hypot(bx - ax, bz - az) / (WORK / 2)) + 1))
            i = np.clip(np.searchsorted(xs, ax + (bx - ax) * t), 0, len(xs) - 1)
            j = np.clip(np.searchsorted(zs, az + (bz - az) * t), 0, len(zs) - 1)
            line[j, i] = True
        mask |= ndimage.distance_transform_edt(~line) * WORK <= street['width'] / 2 + STREET_MARGIN
    # Closing (grow, then shrink by the same distance) bridges gaps between neighbouring blocks.
    grown = ndimage.distance_transform_edt(~mask) * WORK <= CLOSE_RADIUS
    mask = ndimage.distance_transform_edt(grown) * WORK > CLOSE_RADIUS
    mask = ndimage.binary_fill_holes(mask)
    if BAY_RADIUS:
        grown = ndimage.distance_transform_edt(~mask) * WORK <= BAY_RADIUS
        mask |= ndimage.distance_transform_edt(grown) * WORK > BAY_RADIUS
    mask &= ~park_outside_campus(xs, zs, mask)
    sd = (ndimage.distance_transform_edt(mask) - ndimage.distance_transform_edt(~mask)) * WORK
    sd = ndimage.gaussian_filter(sd, SMOOTH / WORK)
    k = int(STEP / WORK)
    sd = sd[:sd.shape[0] // k * k, :sd.shape[1] // k * k].reshape(sd.shape[0] // k, k, sd.shape[1] // k, k).mean((1, 3))
    out = np.clip(np.round(128 + sd * SCALE), 0, 255).astype(np.uint8)
    Image.fromarray(out, 'L').save(ROOT / 'art/tsinghua/ground-extent.png', optimize=True)
    print('ground-extent.png', out.shape, f'{(out >= 128).mean():.3f} inside')
    city_fade(xs, zs, mask)


def city_fade(xs, zs, mask):
    """Blue channel of city-land.webp: the city ground's presence by distance from the campus ground."""
    meta = json.loads((ROOT / 'art/environment/city-blocks.json').read_text())
    w, n, e, s = meta['region']
    step = meta['step']
    path = ROOT / 'art/environment/city-land.webp'
    land = np.asarray(Image.open(path).convert('RGB')).copy()
    h, wd = land.shape[:2]
    # The campus ground on the land raster's cells (cell centres; outside the working grid: none).
    cx = w + (np.arange(wd) + .5) * step
    cz = n + (np.arange(h) + .5) * step
    i = np.round((cx - xs[0]) / WORK).astype(int)
    j = np.round((cz - zs[0]) / WORK).astype(int)
    ok = ((i >= 0) & (i < len(xs)))[None, :] & ((j >= 0) & (j < len(zs)))[:, None]
    ground = ok & mask[np.clip(j, 0, len(zs) - 1)[:, None], np.clip(i, 0, len(xs) - 1)[None, :]]
    d = ndimage.gaussian_filter(ndimage.distance_transform_edt(~ground) * step, FADE_SMOOTH / step)
    t = np.clip(d / FADE, 0, 1)
    # Smootherstep: level at both ends, so neither the campus edge nor the far end shows a line.
    presence = 1 - t * t * t * (t * (t * 6 - 15) + 10)
    land[..., 2] = np.round(255 * presence).astype(np.uint8)
    Image.fromarray(land).save(path, lossless=True, method=6, exact=True)
    print('city-land.webp B', f'{(presence > 0).mean():.3f} of the region has city ground')


if __name__ == '__main__':
    main()
