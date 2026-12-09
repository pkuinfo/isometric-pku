"""Ground extent: where the 3D map stands on campus ground (art/tsinghua/ground-extent.png).

The campus ground blends into the pale city plane at the survey edge. The survey rasters alone
end inside built-up land in places (燕东园 between the PKU and Tsinghua surveys, where Tsinghua's
cover alpha is still ramping out), and a short blend there left white voids between buildings.
This mask says where ground belongs: the full-alpha survey of both campuses, plus every modelled
building (catalog bounds) grown by BUILDING_MARGIN and the modelled municipal streets along the
campus edge (art/3d/surfaces.json `streets`, both kerbs plus STREET_MARGIN), closed over
CLOSE_RADIUS gaps and with holes filled. Bays narrower than about 2 × BAY_RADIUS that remain along the edge
(the plaza south of 圆明园 between the campuses, blocks with no mapped building east and west of 燕园)
are closed as well, so the ground edge runs past them instead of leaving a white notch in the city;
the edge blocks with mapped buildings are modelled (tools/tsinghua/edge_buildings.py). It is stored as a signed distance to that edge (metres × SCALE + 128, positive inside) on
the Tsinghua terrain grid's bounds at STEP metres, so the shader's bilinear read gives a smooth
curved edge at any zoom instead of cell stair-steps (orbit-geography.js `groundExtent`).

Usage: python3 tools/detail/ground_extent.py
"""
import json
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = Path(__file__).resolve().parents[2]
STEP = 4.0            # stored cell, metres
WORK = 2.0            # working cell, metres
BUILDING_MARGIN = 14.0
STREET_MARGIN = 12.0
CLOSE_RADIUS = 40.0
BAY_RADIUS = 120.0    # closes white bays along the edge; 150 m would bridge to the north-east annex
SMOOTH = 4.0          # gaussian sigma on the distance field, metres (rounds bbox corners)
SCALE = 4.0           # stored units per metre (±32 m range)
# Buildings drawn by landmarks rather than catalog models (local x0, z0, x1, z1 bounds): the
# single-storey service blocks and toilet outside 圆明园南门 (OSM ways 171504586–90; the first four
# are src/orbit/landmarks/thu/west-street.js), which otherwise stood on the white city plane.
LANDMARK_BUILT = [(290.6, -839.6, 409.2, -768.0)]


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


def main():
    geo = json.loads((ROOT / 'art/tsinghua/geography.json').read_text())
    west, north, east, south = geo['bounds']
    xs = west + (np.arange(int((east - west) / WORK)) + .5) * WORK
    zs = north + (np.arange(int((south - north) / WORK)) + .5) * WORK
    mask = survey('art/3d', 255, xs, zs) | survey('art/tsinghua', 242, xs, zs)
    built = np.zeros_like(mask)
    for folder in ('art/3d', 'art/tsinghua'):
        for model in json.loads((ROOT / folder / 'catalog.json').read_text())['models']:
            x0, _, z0, x1, _, z1 = model['bounds']
            i0, i1 = np.searchsorted(xs, [x0, x1])
            j0, j1 = np.searchsorted(zs, [z0, z1])
            built[j0:max(j1, j0 + 1), i0:max(i1, i0 + 1)] = True
    for x0, z0, x1, z1 in LANDMARK_BUILT:
        i0, i1 = np.searchsorted(xs, [x0, x1])
        j0, j1 = np.searchsorted(zs, [z0, z1])
        built[j0:j1, i0:i1] = True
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
    grown = ndimage.distance_transform_edt(~mask) * WORK <= BAY_RADIUS
    mask |= ndimage.distance_transform_edt(grown) * WORK > BAY_RADIUS
    sd = (ndimage.distance_transform_edt(mask) - ndimage.distance_transform_edt(~mask)) * WORK
    sd = ndimage.gaussian_filter(sd, SMOOTH / WORK)
    k = int(STEP / WORK)
    sd = sd[:sd.shape[0] // k * k, :sd.shape[1] // k * k].reshape(sd.shape[0] // k, k, sd.shape[1] // k, k).mean((1, 3))
    out = np.clip(np.round(128 + sd * SCALE), 0, 255).astype(np.uint8)
    Image.fromarray(out, 'L').save(ROOT / 'art/tsinghua/ground-extent.png', optimize=True)
    print('ground-extent.png', out.shape, f'{(out >= 128).mean():.3f} inside')


if __name__ == '__main__':
    main()
