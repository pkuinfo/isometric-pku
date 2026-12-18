"""Cut baked 3D frames (tools/pixel_bake/bake.mjs) into the pixel map's WebP tile pyramid.

    python tools/pixel_bake/tiles.py pku [--level 8] [--frame 4] [--quality 80] [--region tx0,ty0,tx1,ty1]

The bake level's tiles are cropped from the frames; each lower level is the 2×2 box-filtered
mosaic of the level above, so every level is a supersampled view of the same render. A tile is
written only when it is listed in the published tile list (art/detail/tiles.js or
art/tsinghua/pixel.js) and every frame under it has been rendered. Its alpha (the campus
island's edge, where the city basemap shows through) is kept from the tile it replaces; Tsinghua's
is rebuilt from the current ground extent and edge buildings as one mask over the whole map
(thu_mask): cut at the half-coverage contour, with notches and gaps narrower than ~80 m (also
those against PKU's island) closed, then softened by a pixel, so no tile shows a half-transparent
band and tile borders agree.
--region limits the output to tiles of the bake level inside [tx0, tx1] × [ty0, ty1] (and their
ancestors that the region fully covers).

--extras (PKU, after a full bake) rebuilds the stills made from the level-1 tiles, as
tools/detail/assemble.py did for the drawn tiles: the downloadable map art/yanyuan.png, the
underlay art/detail/preview.webp drawn while tiles load, and art/overview.png; for Tsinghua (run
it after PKU's) the map navigator art/tsinghua/overview.webp, as tools/tsinghua/pixel.py built it.
"""
import argparse
import json
import re
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
SIDE = 512


def tile_lists(campus):
    """{level: set((tx, ty))} of the published tiles, and the folder they are served from."""
    if campus == 'pku':
        text = (ROOT / 'art/detail/tiles.js').read_text()
        folder = re.search(r'PKU_TILESET="([^"]+)"', text).group(1)
        tiles = json.loads(text.split('PKU_TILES=', 1)[1].strip().rstrip(';'))
        return {float(l): {(i % 128, i // 128) for i in v} for l, v in tiles.items()}, ROOT / 'art/detail' / folder
    text = (ROOT / 'art/tsinghua/pixel.js').read_text()
    tiles = json.loads(text.split('=', 1)[1].strip().rstrip(';'))['tiles']
    return {float(l): {tuple(map(int, s.split('_'))) for s in v} for l, v in tiles.items()}, ROOT / 'art/tsinghua/pixel'


def level_name(level):
    return str(int(level)) if level == int(level) else str(level)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('campus', choices=['pku', 'thu'])
    ap.add_argument('--level', type=float)
    ap.add_argument('--frame', type=int, default=4)
    ap.add_argument('--quality', type=int, default=80)
    ap.add_argument('--region')
    ap.add_argument('--out', help='write here instead of over the published tiles')
    ap.add_argument('--extras', action='store_true')
    a = ap.parse_args()
    if a.extras:
        extras(a.campus)
        return
    bake = a.level or (8 if a.campus == 'pku' else 4)
    lists, folder = tile_lists(a.campus)
    out = Path(a.out) if a.out else folder
    frames = ROOT / '.cache/pixel-bake' / a.campus / level_name(bake)
    F = a.frame
    region = tuple(map(int, a.region.split(','))) if a.region else None

    cache = {}

    def frame(fx, fy):
        key = (fx, fy)
        if key not in cache:
            path = frames / f'{fx}_{fy}.png'
            cache[key] = np.asarray(Image.open(path).convert('RGB')) if path.exists() else None
            if len(cache) > 12:
                cache.pop(next(iter(cache)))
        return cache[key]

    def base_tile(tx, ty):
        f = frame(tx // F, ty // F)
        if f is None:
            return None
        x, y = (tx % F) * SIDE, (ty % F) * SIDE
        return f[y:y + SIDE, x:x + SIDE].astype(np.float32)

    levels = sorted(l for l in lists if l <= bake)
    coarsest = levels[0]
    stats = {'written': 0, 'skipped': 0, 'before': 0, 'after': 0}

    def overlaps(level, tx, ty, whole=False):
        if region is None:
            return True
        k = bake / level
        x0, y0, x1, y1 = tx * k, ty * k, (tx + 1) * k - 1, (ty + 1) * k - 1
        if whole:
            return x0 >= region[0] and x1 <= region[2] and y0 >= region[1] and y1 <= region[3]
        return x1 >= region[0] and x0 <= region[2] and y1 >= region[1] and y0 <= region[3]

    mask = thu_mask(lists, folder) if a.campus == 'thu' else None

    def write(level, tx, ty, img):
        rgb = np.clip(np.rint(img), 0, 255).astype(np.uint8)
        old = folder / level_name(level) / f'{tx}_{ty}.webp'
        alpha = None
        if old.exists():
            stats['before'] += old.stat().st_size
            with Image.open(old) as o:
                if o.mode in ('RGBA', 'LA') or 'transparency' in o.info:
                    alpha = o.convert('RGBA').getchannel('A')
        if mask is not None:
            alpha = Image.fromarray(mask(level, tx, ty))
        im = Image.fromarray(rgb)
        if alpha is not None and alpha.getextrema()[0] < 255:
            im = im.convert('RGBA')
            im.putalpha(alpha)
        dest = out / level_name(level)
        dest.mkdir(parents=True, exist_ok=True)
        im.save(dest / f'{tx}_{ty}.webp', 'WEBP', quality=a.quality, method=6)
        stats['after'] += (dest / f'{tx}_{ty}.webp').stat().st_size
        stats['written'] += 1

    # Depth first from the coarsest level: each tile is the 2×2 box filter of its children, and
    # only one branch of the pyramid is in memory at a time.
    def tile(level, tx, ty):
        if level == bake:
            img = base_tile(tx, ty)
        else:
            kids = [tile(level * 2, 2 * tx + i, 2 * ty + j) if overlaps(level * 2, 2 * tx + i, 2 * ty + j) else None
                    for j in (0, 1) for i in (0, 1)]
            if any(k is None for k in kids):
                img = None
            else:
                whole = np.concatenate([np.concatenate(kids[:2], axis=1), np.concatenate(kids[2:], axis=1)], axis=0)
                img = whole.reshape(SIDE, 2, SIDE, 2, 3).mean(axis=(1, 3))
        if (tx, ty) in lists.get(level, ()) and overlaps(level, tx, ty, whole=True):
            if img is None:
                stats['skipped'] += 1
            else:
                write(level, tx, ty, img)
        return img

    roots = set()
    for level in levels:
        k = int(round(level / coarsest))
        roots |= {(tx // k, ty // k) for tx, ty in lists[level]}
    for tx, ty in sorted(roots, key=lambda t: (t[1], t[0])):
        if overlaps(coarsest, tx, ty):
            tile(coarsest, tx, ty)
    written, skipped, before, after = stats['written'], stats['skipped'], stats['before'], stats['after']
    print(f'{written} tiles written, {skipped} skipped (frames missing); '
          f'replaced tiles {before / 2**20:.2f} MiB -> {after / 2**20:.2f} MiB')


def thu_mask(lists, folder):
    """(level, tx, ty) -> uint8 alpha of a Tsinghua tile, cut from one mask over the whole map.

    The 3D frames hold the full scene (campus, city blocks, kerb trees), so wherever the island's
    alpha is partial a city block shows as a half-transparent ghost over the basemap. The mask is
    therefore binary at level 1 (Tsinghua's finest): the old tile's alpha or the ground extent at
    half coverage, or an edge building (thu_island). Its notches and the gaps between it and PKU's
    island (drawn above it) narrower than CLOSE metres are closed and small enclosed holes filled,
    at a quarter of level 1; then each tile's alpha is the mask blurred by a pixel (box-filtered
    for the coarser levels), read across tile borders so neighbours agree."""
    from scipy import ndimage as nd
    island = thu_island()
    span = {}
    for level, tiles in lists.items():
        k = int(round(1 / level))
        for tx, ty in tiles:
            for j in range(ty * k, ty * k + k):
                for i in range(tx * k, tx * k + k):
                    span[(i, j)] = True
    x0 = min(i for i, _ in span); y0 = min(j for _, j in span)
    x1 = max(i for i, _ in span); y1 = max(j for _, j in span)
    M = np.zeros(((y1 - y0 + 1) * SIDE, (x1 - x0 + 1) * SIDE), bool)
    built = np.zeros_like(M)
    pku = np.zeros_like(M)
    pku_lists, pku_folder = tile_lists('pku')
    for tx, ty in span:
        old = folder / '1' / f'{tx}_{ty}.webp'
        a = np.zeros((SIDE, SIDE), np.float32)
        if old.exists():
            with Image.open(old) as o:
                a = np.asarray(o.convert('RGBA').getchannel('A'), np.float32)
        ground, b = island(1.0, tx, ty)
        Y, X = (ty - y0) * SIDE, (tx - x0) * SIDE
        M[Y:Y + SIDE, X:X + SIDE] = (np.maximum(a, ground) >= 128) | (b >= 128)
        built[Y:Y + SIDE, X:X + SIDE] = b >= 128
        p = pku_folder / '1' / f'{tx}_{ty}.webp'
        if (tx, ty) in pku_lists.get(1.0, ()) and p.exists():
            with Image.open(p) as o:
                pku[Y:Y + SIDE, X:X + SIDE] = np.asarray(o.convert('RGBA').getchannel('A')) >= 128
    f = 4
    H, W = M.shape
    low = (M | pku).reshape(H // f, f, W // f, f).mean(axis=(1, 3)) >= .5
    r = int(round(CLOSE * 2.1 / f / 2))          # level 1 draws ~2.1 px per metre
    disk = np.hypot(*np.mgrid[-r:r + 1, -r:r + 1]) <= r
    closed = nd.binary_closing(np.pad(low, r), disk)[r:-r, r:-r]
    holes, n = nd.label(~closed)
    if n:
        size = nd.sum(np.ones(holes.shape), holes, range(1, n + 1))
        edge = set(np.unique(np.concatenate([holes[0], holes[-1], holes[:, 0], holes[:, -1]])))
        small = [i + 1 for i in range(n) if size[i] < HOLE / f ** 2 and i + 1 not in edge]
        closed |= np.isin(holes, small)
    add = nd.binary_dilation(closed & ~low) & closed
    M |= nd.zoom(add.astype(np.float32), f, order=1) > .5
    del pku, low, closed, holes, add

    def alpha(level, tx, ty):
        k = int(round(1 / level))
        Y, X = (ty * k - y0) * SIDE, (tx * k - x0) * SIDE
        pad = 4
        y_0, x_0 = max(Y - pad, 0), max(X - pad, 0)
        crop = M[y_0:Y + k * SIDE + pad, x_0:X + k * SIDE + pad].astype(np.float32)
        soft = nd.gaussian_filter(crop, 1.0)[Y - y_0:Y - y_0 + k * SIDE, X - x_0:X - x_0 + k * SIDE]
        soft = np.maximum(soft, built[Y:Y + k * SIDE, X:X + k * SIDE])
        if k > 1:
            soft = soft.reshape(SIDE, k, SIDE, k).mean(axis=(1, 3))
        return np.rint(soft * 255).astype(np.uint8)
    return alpha


CLOSE = 80      # metres: notches and gaps of the Tsinghua island narrower than this are closed
HOLE = 80000    # level-1 px: enclosed holes smaller than this are filled


def thu_island():
    """(level, tx, ty) -> (ground, buildings) alpha of Tsinghua's island in that tile, from the current data.

    Ground: art/tsinghua/geography.webp's alpha (the display extent, feathered into the city) at the
    terrain point under each pixel, as tools/tsinghua/pixel.py drew it. Buildings: the edge models of
    data/edge-buildings.json (outside that extent) as opaque prisms from their ground offset to their
    roof, dilated by a pixel. Old tiles stay as they were where these add nothing."""
    from PIL import ImageDraw
    from scipy import ndimage as nd
    scene = json.loads((ROOT / 'art/scene.js').read_text().split('=', 1)[1].strip().rstrip(';'))
    ox, oy = scene['screenOrigin']
    A = 3 / np.sqrt(2); B = A / 2; H = 3 * np.sqrt(.75)
    info = json.loads((ROOT / 'art/tsinghua/geography.json').read_text())
    W, N, E, S = info['bounds']; step = info['step']; pix = 1.5
    survey = np.fromfile(ROOT / 'art/tsinghua/terrain.dat', '<i2').reshape(info['rows'], info['cols']) / 100
    cover = np.asarray(Image.open(ROOT / 'art/tsinghua/geography.webp').getchannel('A'))

    def height(x, z):
        return nd.map_coordinates(survey, [(z - N) / step, (x - W) / step], order=1, mode='nearest')
    catalog = {m['id']: m for m in json.loads((ROOT / 'art/tsinghua/catalog.json').read_text())['models']}
    prisms = []
    for b in json.loads((ROOT / 'data/edge-buildings.json').read_text())['buildings']:
        m = catalog.get(b['id'])
        if not m:
            continue
        ring = np.array(b['outline'], float)
        x = (ring[:, 0] - 116.304) * 85403.82; z = -(ring[:, 1] - 39.992) * 111034.48
        base = info['offsets'].get(b['id'], float(height(np.array([x.mean()]), np.array([z.mean()]))[0]))
        top = base + m['bounds'][4]
        u = ox + A * (x - z); v = oy + B * (x + z)
        prisms.append((u, v - H * (base - 1), v - H * (top + 1)))

    def alpha(level, tx, ty):
        l, t = tx * SIDE / level, ty * SIDE / level
        qx, qy = np.meshgrid((l + (np.arange(SIDE) + .5) / level - ox) / A, (t + (np.arange(SIDE) + .5) / level - oy) / B)
        u = (qy + qx) / 2; v = (qy - qx) / 2
        d = height(u, v) * H / (2 * B); u = u + d; v = v + d
        ii = ((u - W) / pix).astype(int); jj = ((v - N) / pix).astype(int)
        ground = cover[jj.clip(0, cover.shape[0] - 1), ii.clip(0, cover.shape[1] - 1)].copy()
        ground[(u < W) | (u >= E) | (v < N) | (v >= S)] = 0
        mask = Image.new('L', (SIDE, SIDE))
        pen = ImageDraw.Draw(mask)
        for pu, low, high in prisms:
            px = (pu - l) * level
            if px.max() < -2 or px.min() > SIDE + 2:
                continue
            lo, hi = (low - t) * level, (high - t) * level
            if lo.max() < -2 or hi.min() > SIDE + 2:
                continue
            pen.polygon(list(zip(px, lo)), fill=255)
            pen.polygon(list(zip(px, hi)), fill=255)
            for i in range(len(px) - 1):
                pen.polygon([(px[i], lo[i]), (px[i + 1], lo[i + 1]), (px[i + 1], hi[i + 1]), (px[i], hi[i])], fill=255)
        built = nd.maximum_filter(np.asarray(mask), 3)
        return ground.astype(np.float32), built.astype(np.float32)
    return alpha


def extras(campus):
    if campus == 'thu':
        return navigator()
    lists, folder = tile_lists(campus)
    art = Image.open(ROOT / 'art/yanyuan.png').convert('RGBA')
    for tx, ty in lists[1.0]:
        with Image.open(folder / '1' / f'{tx}_{ty}.webp') as t:
            tile = t.convert('RGBA')
        box = (tx * SIDE, ty * SIDE, min(art.width, (tx + 1) * SIDE), min(art.height, (ty + 1) * SIDE))
        art.paste(tile.crop((0, 0, box[2] - box[0], box[3] - box[1])), box[:2])
    art.save(ROOT / 'art/yanyuan.png', optimize=True)
    preview = art.copy()
    preview.thumbnail((1400, 1400), Image.Resampling.LANCZOS)
    preview.save(ROOT / 'art/detail/preview.webp', quality=84)
    art.thumbnail((640, 400), Image.Resampling.LANCZOS)
    art.save(ROOT / 'art/overview.png')
    for name in ('art/yanyuan.png', 'art/detail/preview.webp', 'art/overview.png'):
        print(name, f'{(ROOT / name).stat().st_size / 2**20:.2f} MiB')



def navigator():
    """The pixel map's navigator: Tsinghua's level-⅛ tiles under PKU's preview, at 0.075 scale."""
    lists, folder = tile_lists('thu')
    w, n, e, s = json.loads((ROOT / 'art/tsinghua/pixel.js').read_text().split('=', 1)[1].strip().rstrip(';'))['bounds']
    scene = json.loads((ROOT / 'art/scene.js').read_text().split('=', 1)[1].strip().rstrip(';'))
    factor = .075
    mini = Image.new('RGBA', (int(np.ceil((e - w) * factor)), int(np.ceil((s - n) * factor))))
    for i, j in lists[0.125]:
        with Image.open(folder / '0.125' / f'{i}_{j}.webp') as tile:
            mini.alpha_composite(tile.convert('RGBA').resize((308, 308), Image.Resampling.LANCZOS),
                                 (round((i * 4096 - w) * factor), round((j * 4096 - n) * factor)))
    with Image.open(ROOT / 'art/detail/preview.webp') as orig:
        size = (round(scene['width'] * factor), round(scene['height'] * factor))
        mini.alpha_composite(orig.convert('RGBA').resize(size, Image.Resampling.LANCZOS), (round(-w * factor), round(-n * factor)))
    mini.save(ROOT / 'art/tsinghua/overview.webp', quality=85)
    print('art/tsinghua/overview.webp', f'{(ROOT / "art/tsinghua/overview.webp").stat().st_size / 2**20:.2f} MiB')


if __name__ == '__main__':
    main()
