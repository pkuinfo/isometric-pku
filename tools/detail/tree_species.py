"""Generate species-specific campus trees: a leaf/bark atlas and card-tree templates.

Every asset here is procedural (no third-party textures or models). Silhouettes follow
the common Beijing campus species (Sophora, poplar, ginkgo, maple, weeping willow,
Chinese pine, lacebark pine, juniper, deodar cedar, crabapple/magnolia blossom);
proportions are estimates from reference photographs, not measured individuals.

Output (art/3d/):
  tree-atlas.webp         1024x1536 RGBA leaf cards, twig cards and tileable bark
  trees-species.bin.gz    interleaved 16-byte vertices + uint16 indices for all templates
  trees-species.json      template table (vertex/index ranges, heights, kinds, atlas cells)

Vertex layout (little endian): int16 x,y,z (1/64 m) · int8 nx,ny,nz · uint8 kind ·
uint16 u,v (1/65535) · uint8 drop · uint8 ao.  kind: 0 bark, 1 leaf card, 2 opaque far
hull, 3 blossom card (spring only), 4 twig card (bare season only), 5 bark outside the
leaf mass (bare season only).  drop is the random
order in which a card is thinned for distance LOD or autumn leaf fall; bark stores its
atlas cell index in ao.  Templates are 8.3 m tall at scale 1 (matching the previous
garden templates), so existing per-tree scales keep their canopy heights.
"""
import gzip
import json
import math
import struct
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'art/3d'
H0 = 8.3  # template height in metres at instance scale 1
ATLAS_W, ATLAS_H = 1024, 1536
# name -> (x, y, w, h) pixel rectangles in the atlas
CELLS = {
    'sophora': (0, 0, 256, 256), 'poplar': (256, 0, 256, 256), 'ginkgo': (512, 0, 256, 256), 'maple': (768, 0, 256, 256),
    'pine': (0, 256, 256, 256), 'juniper': (256, 256, 256, 256), 'lacebark': (512, 256, 256, 256), 'flowers': (768, 256, 256, 256),
    'willow': (0, 512, 256, 512), 'willow-bare': (256, 512, 256, 512),
    'blossom-leaf': (512, 512, 256, 256), 'twigs': (768, 512, 256, 256),
    'hull-broad': (512, 768, 256, 256), 'hull-needle': (768, 768, 256, 256),
    'cedar': (0, 1024, 256, 256), 'hull-willow': (0, 1280, 256, 256), 'plane': (256, 1280, 256, 256),
    'willow-crown': (640, 1280, 256, 256),
}
BARK = ['bark-sophora', 'bark-poplar', 'bark-lacebark', 'bark-pine', 'bark-willow', 'bark-ginkgo', 'bark-plane']
for i, name in enumerate(BARK):
    CELLS[name] = (256 + 128 * i, 1024, 128, 256) if i < 6 else (512 + 128 * (i - 6), 1280, 128, 256)
rng = np.random.default_rng(7)

# ---------------------------------------------------------------- atlas painting
def fbm(shape, octaves=5, seed=0, persistence=.55, tile=True):
    """Tileable value noise in [0,1]."""
    r = np.random.default_rng(seed)
    out = np.zeros(shape, float); amp = 1; total = 0
    for o in range(octaves):
        n = 2 ** (o + 2)
        grid = r.random((n, n))
        ys = np.linspace(0, n, shape[0], endpoint=False); xs = np.linspace(0, n, shape[1], endpoint=False)
        y0 = np.floor(ys).astype(int); x0 = np.floor(xs).astype(int)
        fy = (ys - y0)[:, None]; fx = (xs - x0)[None, :]
        fy = fy * fy * (3 - 2 * fy); fx = fx * fx * (3 - 2 * fx)
        y1 = (y0 + 1) % n; x1 = (x0 + 1) % n
        v = (grid[y0][:, x0] * (1 - fy) * (1 - fx) + grid[y0][:, x1] * (1 - fy) * fx +
             grid[y1][:, x0] * fy * (1 - fx) + grid[y1][:, x1] * fy * fx)
        out += amp * v; total += amp; amp *= persistence
    return out / total

def leaf_polygon(kind, length, width, r):
    """Outline of one leaf in local coordinates (tip along +x)."""
    t = np.linspace(0, 1, 18)
    if kind == 'oval':      # Sophora leaflet, crabapple leaf
        half = width * np.sin(np.pi * t) ** .75 * (1 - .25 * t)
    elif kind == 'lance':   # willow
        half = width * np.sin(np.pi * t) ** .55 * (1 - .4 * t)
    elif kind == 'heart':   # poplar: broad base, pointed tip
        half = width * np.sin(np.pi * t ** .7) ** .9 * (1 - .55 * t) * (1 + .18 * np.sin(11 * t * np.pi))
    elif kind == 'maple':   # five pointed lobes
        a = np.linspace(-np.pi, np.pi, 60)
        rr = length * (.52 + .48 * np.cos(5 * a) ** 2 * (np.cos(a) > -.6)) * .5
        return [(float(rr[i] * np.cos(a[i])), float(rr[i] * np.sin(a[i]))) for i in range(60)]
    elif kind == 'fan':     # ginkgo: a sector with a notch and a stalk
        a = np.linspace(-.85, .85, 24)
        pts = [(0, 0)] + [(float(length * np.cos(x) * (1 - .12 * abs(np.sin(8 * x)))), float(length * np.sin(x))) for x in a]
        return pts
    elif kind == 'petal':
        half = width * np.sin(np.pi * t) ** .6
    else:
        half = width * np.sin(np.pi * t)
    top = [(float(length * x), float(h)) for x, h in zip(t, half)]
    bottom = [(float(length * x), float(-h)) for x, h in zip(t[::-1], half[::-1])]
    return top + bottom

def place(poly, cx, cy, angle):
    c, s = math.cos(angle), math.sin(angle)
    return [(cx + x * c - y * s, cy + x * s + y * c) for x, y in poly]

def paint_cluster(cell, spec, seed):
    """Draw a cluster of leaves whose density falls off toward the card edge."""
    x0, y0, w, h = CELLS[cell]
    r = np.random.default_rng(seed)
    img = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    base = np.array(spec['colour'], float)
    count = spec['count']
    for i in range(count):
        # Gaussian in the centre, sparse near the edge.
        px = w / 2 + r.normal(0, w * spec.get('spread', .2)); py = h / 2 + r.normal(0, h * spec.get('spread', .2))
        if not (0 <= px < w and 0 <= py < h): continue
        depth = r.random()
        shade = .62 + .55 * depth ** 1.4 + r.normal(0, .05)
        tint = base * shade * np.array([1 + r.normal(0, .035), 1 + r.normal(0, .035), 1 + r.normal(0, .05)])
        if spec.get('yellowish', 0): tint = tint * (1 - depth * spec['yellowish']) + np.array([1.0, .95, .55]) * 180 * depth * spec['yellowish']
        colour = tuple(int(np.clip(v, 0, 255)) for v in tint) + (255,)
        length = spec['length'] * (.75 + .5 * r.random()); width = spec['width'] * (.8 + .4 * r.random())
        angle = r.uniform(0, 2 * math.pi)
        # Hanging foliage: leaf tips point down the card (image +y), fanned ±35°.
        if spec.get('hang'): angle = math.pi / 2 + r.normal(0, .6)
        if spec['shape'] == 'needles':
            n = int(r.integers(10, 22)); ox, oy = px, py
            body = tuple(int(v * .55) for v in colour[:3]) + (255,)
            draw.ellipse([ox - length * .45, oy - length * .3, ox + length * .45, oy + length * .3], fill=body)
            for _ in range(n):
                a = angle + r.normal(0, .7); L = length * (.6 + .6 * r.random())
                draw.line([(ox, oy), (ox + L * math.cos(a), oy + L * math.sin(a))], fill=colour, width=max(1, int(round(width))))
        elif spec['shape'] == 'scales':
            for _ in range(5):
                a = angle + r.normal(0, .8); L = length * (.5 + .5 * r.random())
                draw.line([(px, py), (px + L * math.cos(a), py + L * math.sin(a))], fill=colour, width=int(width))
                draw.ellipse([px + L * math.cos(a) - width, py + L * math.sin(a) - width, px + L * math.cos(a) + width, py + L * math.sin(a) + width], fill=colour)
        elif spec['shape'] == 'pinnate':
            # a rachis with paired oval leaflets (Sophora japonica)
            n = int(r.integers(7, 13)); dx, dy = math.cos(angle), math.sin(angle)
            draw.line([(px, py), (px + dx * length, py + dy * length)], fill=tuple(int(v * .7) for v in colour[:3]) + (255,), width=1)
            for k in range(n):
                t = (k + 1) / (n + 1); side = 1 if k % 2 else -1
                lx, ly = px + dx * length * t, py + dy * length * t
                leaf = leaf_polygon('oval', width * 2.6, width * .9, r)
                draw.polygon(place(leaf, lx, ly, angle + side * (1.0 + r.normal(0, .15))), fill=colour)
        elif spec['shape'] == 'flower':
            petals = 5; rad = length
            for k in range(petals):
                a = angle + k * 2 * math.pi / petals
                draw.polygon(place(leaf_polygon('petal', rad, rad * .55, r), px, py, a), fill=colour)
            draw.ellipse([px - 2, py - 2, px + 2, py + 2], fill=(230, 190, 60, 255))
        else:
            poly = leaf_polygon(spec['shape'], length, width, r)
            draw.polygon(place(poly, px, py, angle), fill=colour)
            if spec['shape'] in ('heart', 'oval', 'maple') and length > 14:
                # mid-rib
                vein = tuple(int(v * .78) for v in colour[:3]) + (255,)
                ex = px + length * .8 * math.cos(angle); ey = py + length * .8 * math.sin(angle)
                if spec['shape'] == 'maple': ex, ey = px + length * .35 * math.cos(angle), py + length * .35 * math.sin(angle)
                draw.line([(px, py), (ex, ey)], fill=vein, width=1)
    return img

def paint_willow(cell, bare, seed):
    """垂柳 curtain card (critique 8 #14: 26 thin parallel full-length strands with dark stems
    read as rain streaks on a phone). Strands now hang in five to seven leafy ropes from a dense
    band at the top: each rope sways as one, holds 7-12 strands of its own lengths (most end
    halfway, a few reach the hem, so ropes taper), and its narrow leaves point down the strand
    and overlap, so the rope stays solid when the card is minified while the gaps between
    ropes let light through. Stems are leaf-coloured, not dark lines."""
    x0, y0, w, h = CELLS[cell]
    r = np.random.default_rng(seed)
    if bare: return paint_bare_willow(w, h, r)
    img = Image.new('RGBA', (w * SS, h * SS), (0, 0, 0, 0)); draw = ImageDraw.Draw(img)
    W, Hh = w * SS, h * SS
    nb = int(r.integers(5, 8))
    leaves = []
    for b in range(nb):
        cx = W * ((b + .5) / nb + r.normal(0, .035))
        width = W * (.035 + .03 * r.random())
        amp = SS * (3 + 6 * r.random()); freq = 2.5 + 3 * r.random(); ph = r.uniform(0, 6.3)
        flare = r.normal(0, .05) * W
        rope_end = .55 + .45 * r.random()
        tone = .8 + .35 * r.random()
        for s in range(int(r.integers(7, 13))):
            sx = cx + r.normal(0, width * .5)
            end = rope_end * (.45 + .55 * r.random() ** .6)
            top = Hh * .03 * r.random()
            n = 36
            pts = [(sx + flare * t * t + amp * math.sin(t * freq + ph) * t + SS * 1.5 * math.sin(t * 13 + s), top + (Hh * end - top) * t)
                   for t in np.linspace(0, 1, n)]
            depth = r.random(); shade = (.66 + .44 * depth) * tone
            stem = tuple(int(v * shade) for v in (118, 140, 66)) + (255,)
            draw.line(pts, fill=stem, width=SS)
            for k in range(1, n):
                t = k / (n - 1)
                for side in (-1, 1):
                    if r.random() < .12 + .38 * t: continue
                    px, py = pts[k]
                    base = np.array([136, 170, 74], float) * (shade * (1.06 - .24 * t) + r.normal(0, .05)) * np.array([.92 + .16 * r.random(), 1, .85 + .25 * r.random()])
                    colour = tuple(int(np.clip(v, 0, 255)) for v in base) + (255,)
                    a = math.pi / 2 + side * (.25 + .4 * r.random())
                    L = SS * (12 + 7 * r.random()) * (1 - .3 * t)
                    leaves.append((depth, place(leaf_polygon('lance', L, SS * 2.3, r), px, py, a), colour))
    # A dense band of hanging leaf sprays along the top joins the curtain to the crown mass.
    for _ in range(300):
        px = W * r.random(); py = Hh * .15 * r.random() ** 1.5
        depth = r.random()
        base = np.array([132, 166, 72], float) * (.62 + .5 * depth + r.normal(0, .05))
        colour = tuple(int(np.clip(v, 0, 255)) for v in base) + (255,)
        a = math.pi / 2 + r.normal(0, .5)
        leaves.append((depth, place(leaf_polygon('lance', SS * (12 + 6 * r.random()), SS * 2.3, r), px, py, a), colour))
    for _, poly, colour in sorted(leaves, key=lambda l: l[0]):
        draw.polygon(poly, fill=colour)
    return soft(img)

SS = 3  # supersampling for line work: soft coverage instead of 1-px aliased dots

def soft(img):
    """Downsample a supersampled RGBA drawing with premultiplied alpha (no light fringes)."""
    return img.convert('RGBa').resize((img.width // SS, img.height // SS), Image.LANCZOS).convert('RGBA')

def paint_bare_willow(w, h, r):
    """Winter willow whips: straw-yellow (#B8A860 in the West Gate winter photo), hanging in
    loose bundles, drawn supersampled so the thin strands stay continuous when minified."""
    img = Image.new('RGBA', (w * SS, h * SS), (0, 0, 0, 0)); draw = ImageDraw.Draw(img)
    for s in range(30):
        sx = w * SS * (.5 + r.normal(0, .16)); drift = r.normal(0, .14)
        depth = r.random(); shade = .78 + .3 * depth
        colour = tuple(int(min(255, v * shade)) for v in (162, 152, 108)) + (255,)
        end = .62 + .38 * r.random()
        pts = [(sx + drift * w * SS * t * t + 3 * SS * math.sin(t * 7 + s), h * SS * (.01 + end * t)) for t in np.linspace(0, 1, 30)]
        draw.line(pts, fill=colour, width=int(SS * (1.6 if depth > .5 else 1.2)))
    return soft(img)

def paint_twigs(cell, seed):
    """Bare crown: limbs fan up and out from the lower middle and fork into fine twigs. One
    neutral grey-brown (Beijing winter crowns read grey, #4D4439 for 槐/杨), supersampled."""
    x0, y0, w, h = CELLS[cell]
    r = np.random.default_rng(seed)
    img = Image.new('RGBA', (w * SS, h * SS), (0, 0, 0, 0)); draw = ImageDraw.Draw(img)
    def grow(x, y, a, L, wd, level):
        ex, ey = x + L * math.cos(a), y + L * math.sin(a)
        c = int(96 + 12 * r.random()); draw.line([(x, y), (ex, ey)], fill=(c, c - 5, c - 10, 255), width=max(SS, int(wd)))
        if level >= 5 or L < 4 * SS: return
        for k in range(2 if r.random() < .75 else 3):
            # forks keep rising: Beijing street trees are ascending, not radial
            na = a + r.normal(0, .42); na = na * .85 + (-math.pi / 2) * .15
            grow(ex, ey, na, L * (.64 + .16 * r.random()), wd * .68, level + 1)
    for s in range(10):
        a = -math.pi / 2 + r.normal(0, .9)
        grow(w * SS / 2 + r.normal(0, 14 * SS), h * SS * .8 + r.normal(0, 10 * SS), a, (30 + 14 * r.random()) * SS, 2.6 * SS, 0)
    return soft(img)

def paint_bark(cell, kind, seed):
    x0, y0, w, h = CELLS[cell]
    r = np.random.default_rng(seed)
    yy, xx = np.mgrid[0:h, 0:w] / np.array([[[h]], [[w]]])
    n = fbm((h, w), 5, seed)
    fine = fbm((h, w), 6, seed + 1, .7)
    if kind == 'sophora' or kind == 'willow':
        furrow = fbm((h, w // 8), 4, seed + 2)
        furrow = np.repeat(furrow, 8, axis=1)[:, :w]
        ridges = .5 + .5 * np.sin(xx * 2 * np.pi * 9 + 6 * furrow + 2 * n)
        v = .22 + .34 * ridges ** 1.6 + .15 * fine
        base = np.array([96, 84, 70]) if kind == 'sophora' else np.array([116, 104, 86])
        rgb = base[None, None] * (v[..., None] * 2.2)
    elif kind == 'poplar':
        v = .78 + .12 * n + .06 * fine
        rgb = np.array([168, 170, 156])[None, None] * v[..., None]
        # dark diamond lenticels
        for _ in range(26):
            cx, cy = r.random() * w, r.random() * h; rw, rh = 5 + 6 * r.random(), 3 + 3 * r.random()
            d = (np.abs((xx * w - cx) / rw) + np.abs((yy * h - cy) / rh))
            for off in (-w, 0, w):
                dd = (np.abs((xx * w - cx + off) / rw) + np.abs((yy * h - cy) / rh))
                d = np.minimum(d, dd)
            rgb[d < 1] *= .42
    elif kind in ('lacebark', 'plane'):
        # Pinus bungeana: smooth bark flaking into pale patches of cream, grey-green and white.
        # London plane (法桐): the same jigsaw flaking in olive-grey, khaki and cream.
        cells = []
        for _ in range(60): cells.append((r.random() * w, r.random() * h, r.random()))
        best = np.full((h, w), 1e9); idx = np.zeros((h, w), int)
        for i, (cx, cy, _) in enumerate(cells):
            for off in (-w, 0, w):
                d = ((xx * w - cx + off) / w) ** 2 + ((yy * h - cy) / h) ** 2 + .02 * n
                m = d < best; best[m] = d[m]; idx[m] = i
        palette = np.array([[212, 210, 196], [184, 190, 168], [200, 194, 176], [166, 174, 152], [224, 222, 210], [190, 182, 166]])
        if kind == 'plane':
            palette = np.array([[150, 146, 122], [196, 190, 160], [128, 126, 102], [212, 204, 172], [110, 110, 90], [172, 166, 136]])
        rgb = palette[np.array([int(c[2] * 6) % 6 for c in cells])[idx]] * (.9 + .2 * fine)[..., None]
    elif kind == 'pine':
        v = .30 + .35 * np.clip(np.sin(xx * 2 * np.pi * 6 + 4 * n) * .5 + .5, 0, 1) ** 1.3 + .2 * fine
        rgb = np.array([132, 86, 62])[None, None] * (v[..., None] * 1.6)
        plates = fbm((h, w), 3, seed + 5) > .55
        rgb[plates] *= .6
    else:  # ginkgo: grey-brown, shallow furrows
        v = .45 + .3 * (.5 + .5 * np.sin(xx * 2 * np.pi * 7 + 5 * n)) + .15 * fine
        rgb = np.array([128, 118, 104])[None, None] * (v[..., None] * 1.5)
    rgb = np.clip(rgb, 0, 255).astype(np.uint8)
    img = Image.fromarray(np.dstack([rgb, np.full((h, w), 255, np.uint8)]), 'RGBA')
    return img

def dilate_colour(img, passes=10):
    """Bleed opaque colours into transparent texels so mip levels keep clean edges."""
    a = np.asarray(img).astype(np.int32)
    rgb, alpha = a[..., :3], a[..., 3]
    filled = alpha > 0
    for _ in range(passes):
        if filled.all(): break
        acc = np.zeros_like(rgb); cnt = np.zeros(alpha.shape, np.int32)
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1), (1, 1), (-1, -1), (1, -1), (-1, 1)):
            sh = np.roll(np.roll(rgb, dy, 0), dx, 1); fm = np.roll(np.roll(filled, dy, 0), dx, 1)
            acc += sh * fm[..., None]; cnt += fm
        new = (~filled) & (cnt > 0)
        rgb[new] = acc[new] // cnt[new][:, None]
        filled = filled | new
    return Image.fromarray(np.dstack([rgb, alpha]).astype(np.uint8), 'RGBA')

LEAVES = {
    'sophora': dict(shape='pinnate', count=170, length=34, width=4.2, colour=(96, 134, 62), spread=.19),
    'poplar': dict(shape='heart', count=150, length=22, width=11, colour=(104, 132, 76), spread=.2),
    'ginkgo': dict(shape='fan', count=190, length=18, width=10, colour=(118, 152, 66), spread=.2),
    'maple': dict(shape='maple', count=120, length=30, width=15, colour=(92, 128, 56), spread=.2),
    'plane': dict(shape='maple', count=90, length=42, width=20, colour=(88, 124, 54), spread=.21),
    'pine': dict(shape='needles', count=150, length=24, width=1.6, colour=(72, 104, 62), spread=.21),
    'juniper': dict(shape='scales', count=330, length=9, width=2, colour=(66, 92, 60), spread=.2),
    'lacebark': dict(shape='needles', count=140, length=20, width=1.5, colour=(104, 138, 100), spread=.2),
    'cedar': dict(shape='needles', count=190, length=13, width=1.4, colour=(96, 126, 106), spread=.21),
    'flowers': dict(shape='flower', count=160, length=7, width=4, colour=(246, 206, 214), spread=.2),
    'blossom-leaf': dict(shape='oval', count=170, length=20, width=8, colour=(98, 136, 70), spread=.2),
    'hull-broad': dict(shape='oval', count=900, length=18, width=7, colour=(96, 132, 64), spread=.36),
    'hull-needle': dict(shape='needles', count=500, length=16, width=1.5, colour=(76, 106, 68), spread=.36),
    'hull-willow': dict(shape='lance', count=1400, length=16, width=2.4, colour=(126, 160, 72), spread=.36),
    # 垂柳 crown cards: short hanging sprays of lance leaves (tips down), not the curtain strip.
    'willow-crown': dict(shape='lance', count=720, length=15, width=2.3, colour=(122, 158, 70), spread=.21, hang=True, yellowish=.12),
}

def build_atlas():
    atlas = Image.new('RGBA', (ATLAS_W, ATLAS_H), (0, 0, 0, 0))
    for i, (name, spec) in enumerate(LEAVES.items()):
        img = paint_cluster(name, spec, 100 + i)
        if name.startswith('hull'):
            # Tileable, fully opaque texture for the far hull: wrap the drawing and
            # fill gaps with a dark interior colour.
            arr = np.asarray(img).copy()
            dark = np.array(spec['colour']) * .45
            a = arr[..., 3:4] / 255
            arr[..., :3] = (arr[..., :3] * a + dark * (1 - a)).astype(np.uint8); arr[..., 3] = 255
            img = Image.fromarray(arr, 'RGBA')
        atlas.paste(dilate_colour(img), CELLS[name][:2])
    atlas.paste(dilate_colour(paint_willow('willow', False, 31)), CELLS['willow'][:2])
    atlas.paste(dilate_colour(paint_willow('willow-bare', True, 32)), CELLS['willow-bare'][:2])
    atlas.paste(dilate_colour(paint_twigs('twigs', 33)), CELLS['twigs'][:2])
    for name in BARK:
        atlas.paste(paint_bark(name, name.split('-')[1], 40 + BARK.index(name)), CELLS[name][:2])
    atlas.save(OUT / 'tree-atlas.webp', quality=82, alpha_quality=90, method=6)
    return atlas

# ---------------------------------------------------------------- geometry
class Mesh:
    def __init__(self):
        self.v = []  # (x,y,z, nx,ny,nz, kind, u,v, drop, ao)
        self.i = []
    def quad(self, corners, normal, kind, uv, drop, ao):
        base = len(self.v)
        for (x, y, z), (u, w) in zip(corners, uv):
            self.v.append((x, y, z, *normal, kind, u, w, drop, ao))
        self.i += [base, base + 1, base + 2, base, base + 2, base + 3]
    def tube(self, a, b, r0, r1, sides, cell, vscale=1.0, seg=0, kind=0):
        """Tapered cylinder between a and b with tileable bark uvs."""
        a = np.asarray(a, float); b = np.asarray(b, float)
        axis = b - a; L = np.linalg.norm(axis)
        if L < 1e-4: return
        axis /= L
        helper = np.array([0, 0, 1.0]) if abs(axis[2]) < .9 else np.array([1.0, 0, 0])
        t1 = np.cross(axis, helper); t1 /= np.linalg.norm(t1); t2 = np.cross(axis, t1)
        base = len(self.v)
        for end, (p, rad) in enumerate(((a, r0), (b, r1))):
            for k in range(sides + 1):
                ang = 2 * math.pi * k / sides
                n = t1 * math.cos(ang) + t2 * math.sin(ang)
                q = p + n * rad
                self.v.append((*q, *n, kind, k / sides * max(1, round(rad * 4)), (seg + end * L) * vscale, 0, cell))
        for k in range(sides):
            i0 = base + k; i1 = base + k + 1; j0 = base + sides + 1 + k; j1 = j0 + 1
            self.i += [i0, j0, i1, i1, j0, j1]

def unit(v):
    v = np.asarray(v, float); return v / (np.linalg.norm(v) + 1e-9)

def rotate_about(v, axis, ang):
    axis = unit(axis); c, s = math.cos(ang), math.sin(ang)
    return v * c + np.cross(axis, v) * s + axis * np.dot(axis, v) * (1 - c)

def envelope(species, y, H, r):
    """Crown radius at absolute height y (metres) for a tree of height H."""
    t = y / H
    s = SPECIES[species]
    lo, hi = s['crown']
    if t <= lo or t >= 1.0: return 0.0
    u = (t - lo) / (1 - lo)
    if s['profile'] == 'round':
        return s['width'] * H * math.sin(math.pi * u ** .85) ** .7
    if s['profile'] == 'oval':       # poplar: tall ellipse with pointed top
        return s['width'] * H * math.sin(math.pi * u ** .9) ** .9 * (1 - .25 * u)
    if s['profile'] == 'cone':       # ginkgo / cedar / juniper
        return s['width'] * H * (1 - u) ** s.get('taper', .8) * min(1, u * 8 + .15)
    if s['profile'] == 'tiers':      # Chinese pine: flat-topped layers
        return s['width'] * H * (1 - .5 * u) * (.75 + .25 * math.cos(u * math.pi * 6))
    if s['profile'] == 'vase':       # spreading, widest near the top
        return s['width'] * H * math.sin(math.pi * u ** .6) ** .5
    return s['width'] * H

SPECIES = {
    # id, crown span (relative heights), width (crown radius / H), profile, foliage cell, bark cell,
    # card size (m at H0), card count for the near template, branch character.
    'sophora':  dict(id=0, crown=(.33, 1.0), width=.44, profile='round', leaf='sophora', bark='bark-sophora', card=1.55, cards=330, trunk=.14, scaffolds=5, ascend=.55, droop=.1, twist=1.0),
    'poplar':   dict(id=1, crown=(.22, 1.0), width=.19, profile='oval', leaf='poplar', bark='bark-poplar', card=1.35, cards=300, trunk=.11, scaffolds=8, ascend=.82, droop=0, twist=.6, leader=True),
    'ginkgo':   dict(id=2, crown=(.28, 1.0), width=.24, profile='cone', taper=.9, leaf='ginkgo', bark='bark-ginkgo', card=1.25, cards=320, trunk=.10, scaffolds=8, ascend=.25, droop=0, twist=.5, leader=True),
    'maple':    dict(id=3, crown=(.30, 1.0), width=.40, profile='round', leaf='maple', bark='bark-sophora', card=1.4, cards=300, trunk=.12, scaffolds=4, ascend=.6, droop=.05, twist=1.0),
    'willow':   dict(id=4, crown=(.40, 1.0), width=.46, profile='round', leaf='willow-crown', bark='bark-willow', card=1.45, cards=170, trunk=.17, scaffolds=4, ascend=.55, droop=.3, twist=1.0, curtains=96),
    'pine':     dict(id=5, crown=(.42, 1.0), width=.40, profile='tiers', leaf='pine', bark='bark-pine', card=1.5, cards=260, trunk=.13, scaffolds=5, ascend=.35, droop=.15, twist=1.3, layers=3),
    'lacebark': dict(id=6, crown=(.30, 1.0), width=.38, profile='round', leaf='lacebark', bark='bark-lacebark', card=1.4, cards=280, trunk=.12, scaffolds=3, ascend=.7, droop=0, twist=.9, stems=3),
    'juniper':  dict(id=7, crown=(.05, 1.0), width=.14, profile='cone', taper=.55, leaf='juniper', bark='bark-pine', card=.9, cards=260, trunk=.07, scaffolds=0, ascend=.9, droop=0, twist=0),
    'cedar':    dict(id=8, crown=(.15, 1.0), width=.32, profile='cone', taper=.75, leaf='cedar', bark='bark-pine', card=1.5, cards=300, trunk=.12, scaffolds=9, ascend=.05, droop=.3, twist=.4, leader=True),
    # 法桐 London plane: broad vase of arching limbs over the road (Tsinghua 新民路 photos).
    'plane':    dict(id=10, crown=(.30, 1.0), width=.44, profile='vase', leaf='plane', bark='bark-plane', card=1.75, cards=230, trunk=.16, scaffolds=4, ascend=.5, droop=.05, twist=1.0),
    'blossom':  dict(id=9, crown=(.25, 1.0), width=.42, profile='vase', leaf='blossom-leaf', bark='bark-ginkgo', card=1.2, cards=240, trunk=.09, scaffolds=4, ascend=.65, droop=0, twist=1.1, flowers=True),
}
def cell_uv(cell, u, v):
    x, y, w, h = CELLS[cell]
    return ((x + u * w) / ATLAS_W, (y + v * h) / ATLAS_H)

def card_uv(cell):
    return [cell_uv(cell, 0, 1), cell_uv(cell, 1, 1), cell_uv(cell, 1, 0), cell_uv(cell, 0, 0)]

def skeleton(species, r, H=H0):
    """Branch segments (a, b, r0, r1, level) for one tree."""
    s = SPECIES[species]
    segs = []
    lo = s['crown'][0]
    top = H * (.93 if s.get('leader') or species == 'juniper' else .72 + .18 * r.random())
    lean = r.normal(0, .035, 2)
    stems = s.get('stems', 1)
    trunk_r = s['trunk'] * H / 8.3
    for st in range(stems):
        a = np.array([0, 0, 0.0]) if stems == 1 else np.array([r.normal(0, .25), 0, r.normal(0, .25)])
        d = unit([lean[0] + (a[0] * .35 if stems > 1 else 0), 1, lean[1] + (a[2] * .35 if stems > 1 else 0)])
        # trunk in 3 bent pieces
        p = a; rad = trunk_r / (stems ** .5)
        n_pieces = 3
        for k in range(n_pieces):
            end = p + d * top / n_pieces
            d = unit(d + np.array([r.normal(0, .05), 0, r.normal(0, .05)]))
            segs.append((p, end, rad * (1 - .28 * k), rad * (1 - .28 * (k + 1)), 0, False))
            # scaffold branches leave the trunk between crown base and top
            p = end
        # scaffolds
        for j in range(s['scaffolds']):
            u = r.random()
            h = H * (lo + (1 - lo) * (.02 + .78 * u ** .9)) if not s.get('leader') else H * (lo + (1 - lo) * (j + .5) / s['scaffolds'])
            if h > top: h = top - .3
            az = j * 2.399 + r.normal(0, .3) + (st * 2.1)
            start = a + np.array([lean[0], 1, lean[1]]) * h
            out = np.array([math.cos(az), 0, math.sin(az)])
            want = envelope(species, h + .5, H, r) * (.9 if s['profile'] != 'tiers' else 1.0)
            asc = s['ascend'] * (1 if not s.get('leader') else (1 - .6 * (h / H)))
            d2 = unit(out * (1 - asc) + np.array([0, asc, 0]))
            L = max(.8, want / max(.35, np.linalg.norm(d2[[0, 2]])) * (.85 + .2 * r.random()))
            L = min(L, H * .5)
            branch(segs, start, d2, L, trunk_r * .5 * (1 - .4 * (h / H)), 1, s, r, H, species)
    return segs

def inside_crown(species, q, H):
    """True when q lies inside the leaf mass (with a margin), so no bare branch tip pokes
    out of a summer crown."""
    lo = SPECIES[species]['crown'][0]
    y = min(max(q[1], H * lo + .05), H * .99)
    R = envelope(species, y, H, None)
    return q[1] <= H * .97 and math.hypot(q[0], q[2]) <= .97 * max(R, .25)

def branch(segs, p, d, L, rad, level, s, r, H, species, bare=False):
    """Recursive limb. Pieces that leave the leaf mass (and everything beyond them) are
    tagged bare: they render only in the leafless season, so no branch tip pokes out of a
    summer crown while winter keeps the full silhouette."""
    pieces = 2
    for k in range(pieces):
        end = p + d * (L / pieces)
        bare = bare or not inside_crown(species, end, H)
        d = unit(d + np.array([r.normal(0, .12), -s['droop'] * .35 + r.normal(0, .05), r.normal(0, .12)]))
        segs.append((p, end, rad * (1 - .35 * k), rad * (1 - .35 * (k + 1)), level, bare))
        p = end
        if level < 3:
            n = 2 if level < 2 else 2
            for j in range(n):
                ang = (.55 + .35 * r.random()) * (1 if j % 2 else -1) * s['twist'] + r.normal(0, .25)
                cd = rotate_about(d, [0, 1, 0], ang)
                cd = unit(cd + np.array([0, (.15 - s['droop']) * r.random() + .05, 0]))
                branch(segs, p, cd, L * (.55 + .15 * r.random()), rad * .62, level + 1, s, r, H, species, bare)

def crown_points(species, n, r, H, shell=.55):
    """Random points inside the crown, biased to its outer shell."""
    s = SPECIES[species]
    pts = []; tries = 0
    lo = s['crown'][0]
    while len(pts) < n and tries < n * 40:
        tries += 1
        y = H * (lo + (1 - lo) * r.random())
        R = envelope(species, y, H, r)
        if R <= .05: continue
        if s['profile'] == 'tiers':
            # pines: bunch foliage on a few flat plates
            layer = int(r.integers(0, s['layers'])); u = (y - H * lo) / (H * (1 - lo))
            u = (layer + .35 + .5 * r.random() ** 2) / s['layers']; y = H * (lo + (1 - lo) * u)
            R = envelope(species, y, H, r)
        rad = R * (1 - shell * (1 - r.random() ** .5)) if shell else R * r.random() ** .5
        if s['profile'] == 'cone' and species != 'juniper': rad = R * (.6 + .4 * r.random())
        az = r.uniform(0, 2 * math.pi)
        pts.append(np.array([rad * math.cos(az), y, rad * math.sin(az)]))
    return pts

def build_near(species, seed, mesh, H=H0):
    r = np.random.default_rng(seed)
    s = SPECIES[species]
    segs = skeleton(species, r, H)
    # Branch tubes: trunk 7 sides, scaffolds 5, finer 4 (twigs 3).
    for a, b, r0, r1, level, bare in segs:
        sides = (7, 5, 4, 3)[min(level, 3)]
        mesh.tube(a, b, r0, r1, sides, BARK.index(s['bark']), vscale=.5, kind=5 if bare else 0)
    centre = np.array([0, H * (s['crown'][0] + .55 * (1 - s['crown'][0])), 0])
    n_cards = s['cards']
    cell = s['leaf']
    pts = crown_points(species, n_cards, r, H)
    card_pts = []
    for p in pts:
        R = envelope(species, p[1], H, r)
        outward = unit([p[0], (p[1] - centre[1]) * .5, p[2]])
        ao = 1 - min(1, math.hypot(p[0], p[2]) / max(R, .1))
        # Card plane: random, with a bias to face outward (round crowns) or upward (plates).
        if s['profile'] == 'tiers' or species == 'cedar':
            normal = unit(np.array([0, 1, 0]) * 1.6 + r.normal(0, .35, 3))
        else:
            normal = unit(outward * .9 + r.normal(0, .55, 3) + np.array([0, .25, 0]))
        size = s['card'] * H / H0 * (.8 + .45 * r.random())
        helper = np.array([0, 1, 0]) if abs(normal[1]) < .85 else np.array([1, 0, 0])
        t1 = unit(np.cross(normal, helper)); t2 = np.cross(normal, t1)
        rot = r.uniform(0, 2 * math.pi)
        t1, t2 = t1 * math.cos(rot) + t2 * math.sin(rot), -t1 * math.sin(rot) + t2 * math.cos(rot)
        corners = [p - t1 * size / 2 - t2 * size / 2, p + t1 * size / 2 - t2 * size / 2, p + t1 * size / 2 + t2 * size / 2, p - t1 * size / 2 + t2 * size / 2]
        shade = unit(outward * .75 + np.array([0, .45, 0]))
        drop = int(r.integers(0, 256))
        mesh.quad(corners, shade, 1, card_uv(cell), drop, int(255 * (.35 + .65 * ao)))
        card_pts.append((p, shade, size, drop))
        if s.get('flowers'):
            mesh.quad(corners, shade, 3, card_uv('flowers'), drop, int(255 * (.35 + .65 * ao)))
    if s.get('curtains'):
        # Weeping willow: long leaf curtains hang from the crown surface to ~1.2 m above ground.
        for k in range(s['curtains']):
            # Most curtains hang from the outer crown (the skirt); a few inner ones fill it.
            az = r.uniform(0, 2 * math.pi); y = H * (s['crown'][0] + (1 - s['crown'][0]) * (.40 + .55 * r.random()))
            R = envelope(species, y, H, r) * (.75 + .3 * r.random() if k % 4 else .45 + .3 * r.random())
            top_pt = np.array([R * math.cos(az), y, R * math.sin(az)])
            # Irregular hem: lengths vary from a third of the drop to the full ~1.2 m clearance.
            length = (y - H * .12) * (.38 + .62 * r.random() ** .7)
            width = 1.1 * H / H0 * (.7 + .7 * r.random())
            # Tangent to the crown (±30°): the curtains wrap it instead of crossing it, and their
            # hems flare outward so the skirt is a bell, not a cylinder.
            yaw = az + math.pi / 2 + r.normal(0, .5)
            t1 = np.array([math.cos(yaw), 0, math.sin(yaw)]) * width / 2
            hem = np.array([math.cos(az), 0, math.sin(az)]) * length * (.10 + .14 * r.random()) - [0, length, 0]
            c = [top_pt - t1 + hem, top_pt + t1 + hem, top_pt + t1, top_pt - t1]
            shade = unit([math.cos(az), .35, math.sin(az)])
            drop = int(r.integers(0, 256)); ao = int(255 * (.55 + .45 * R / max(.1, envelope(species, y, H, r))))
            mesh.quad(c, shade, 1, card_uv('willow'), drop, ao)
            mesh.quad(c, shade, 4, card_uv('willow-bare'), drop, ao)
    if species not in ('pine', 'lacebark', 'juniper', 'cedar') and not s.get('curtains'):
        # Winter twig cards fill the crown so bare trees keep a lacy mass, not just scaffolds.
        for p, shade, size, drop in card_pts[::5]:
            normal = unit(r.normal(0, 1, 3) + np.array([0, 0, 0]))
            helper = np.array([0, 1, 0]) if abs(normal[1]) < .85 else np.array([1, 0, 0])
            t1 = unit(np.cross(normal, helper)); t2 = np.cross(normal, t1)
            sz = size * 1.6
            corners = [p - t1 * sz / 2 - t2 * sz / 2, p + t1 * sz / 2 - t2 * sz / 2, p + t1 * sz / 2 + t2 * sz / 2, p - t1 * sz / 2 + t2 * sz / 2]
            mesh.quad(corners, shade, 4, card_uv('twigs'), drop, 200)

# Far-hull profiles: crown radius (fraction of H) at ring heights u (0 = crown base, 1 = top),
# drawn from the species silhouettes in research/trees.md §4: columnar 毛白杨, upright-oval
# 银杏, broad-domed 国槐, conical 雪松 with a wide skirt, slim 桧柏 spire, flat-topped 油松.
FAR_PROFILES = {
    'sophora':  [(0, .28), (.12, .39), (.35, .44), (.6, .42), (.82, .31), (.95, .16), (1, .02)],
    'poplar':   [(0, .10), (.1, .15), (.3, .18), (.55, .175), (.78, .14), (.93, .08), (1, .01)],
    'ginkgo':   [(0, .14), (.12, .22), (.35, .25), (.6, .22), (.8, .16), (.94, .08), (1, .01)],
    'maple':    [(0, .25), (.12, .36), (.35, .40), (.6, .37), (.82, .28), (.95, .14), (1, .02)],
    'plane':    [(0, .21), (.15, .34), (.4, .43), (.65, .44), (.85, .35), (.96, .17), (1, .02)],
    'blossom':  [(0, .22), (.15, .34), (.4, .41), (.65, .40), (.85, .31), (.96, .15), (1, .02)],
    'lacebark': [(0, .24), (.15, .34), (.4, .38), (.65, .35), (.85, .26), (.96, .12), (1, .02)],
    'pine':     [(0, .30), (.18, .40), (.4, .34), (.58, .40), (.8, .36), (.95, .22), (1, .04)],
    'cedar':    [(0, .30), (.05, .33), (.28, .25), (.5, .17), (.72, .10), (.9, .04), (1, .0)],
    'juniper':  [(0, .12), (.1, .14), (.35, .12), (.6, .085), (.8, .05), (.94, .02), (1, .0)],
}
# Six rings, and four on the low tier.
FAR_RINGS = {'poplar': [0, 1, 3, 4, 5, 6]}
FAR_LOW_RINGS = {'cedar': [0, 1, 3, 6], 'juniper': [0, 1, 3, 6], 'poplar': [0, 2, 4, 6]}

def build_far(species, seed, mesh, H=H0, low=False):
    """Opaque hull on a short trunk plus two crossed twig cards for winter. The outline gets
    two smooth lobes per tree (no per-vertex noise, which read as lumps); 6 sides × 6 rings
    (≈ 62 triangles with trunk and twig cards, was 70) and 6 × 4 on the low tier (≈ 34)."""
    r = np.random.default_rng(seed)
    s = SPECIES[species]
    lo = s['crown'][0]
    trunk_r = s['trunk'] * H / 8.3
    mesh.tube([0, 0, 0], [0, H * (lo + .12), 0], trunk_r, trunk_r * .7, 3 if low else 5, BARK.index(s['bark']), vscale=.5)
    if species == 'willow':
        # Mushroom: cap plus a skirt of hanging foliage down to ~0.15 H.
        levels = [(H * .15, .55), (H * .40, .8), (H * .62, 1.0), (H * .80, .95), (H * .93, .6), (H, .05)]
        radii = [envelope(species, H * .80, H, r) * f for _, f in levels]
        ys = [y for y, _ in levels]
        if low: ys, radii = [ys[k] for k in (0, 2, 3, 5)], [radii[k] for k in (0, 2, 3, 5)]
    else:
        prof = FAR_PROFILES[species]
        prof = [prof[k] for k in (FAR_LOW_RINGS.get(species, [0, 2, 4, 6]) if low else FAR_RINGS.get(species, [0, 2, 3, 4, 5, 6]))]
        ys = [H * (lo + (1 - lo) * u) for u, _ in prof]
        radii = [max(.05, f * H) for _, f in prof]
    segs = 6  # even, so the mirrored texture u peaks on a vertex rather than a zero-width face
    cell = 'hull-willow' if species == 'willow' else ('hull-needle' if species in ('pine', 'lacebark', 'juniper', 'cedar') else 'hull-broad')
    base = len(mesh.v)
    phase = r.uniform(0, 2 * math.pi, 3); amp = r.uniform(.07, .13, 2)
    cy = H * (lo + (1 - lo) * .5)
    # Layered crown (critique #14: "a ball on a stick"): each ring is lobed by two and three
    # harmonics and its vertices rise and dip by up to ±4.5 % of H around the ring, so the
    # silhouette steps like foliage layers rather than a sphere. Conifer spires stay smooth.
    layered = species not in ('juniper', 'cedar')
    for k, (y, rad) in enumerate(zip(ys, radii)):
        twist = .25 * k / len(ys)
        for j in range(segs + 1):
            ang = 2 * math.pi * j / segs
            rr = rad * (1 + amp[0] * math.sin(2 * ang + phase[0] + twist) + amp[1] * math.sin(3 * ang + phase[1]))
            x, z = rr * math.cos(ang), rr * math.sin(ang)
            # sin(3·ang) is periodic over the ring, so the seam vertex (j = segs) matches vertex 0.
            yj = y + H * .045 * math.sin(3 * ang + phase[2] + 1.9 * k) if layered and 0 < k < len(ys) - 1 else y
            # Smooth outward normal from the crown centre line.
            nrm = unit([x, (yj - cy) * .6, z]) if k not in (0, len(ys) - 1) else (np.array([0, -1, 0.]) if k == 0 else np.array([0, 1, 0.]))
            # Mirrored around the crown, so the atlas cell never wraps backwards across a face.
            u, v = cell_uv(cell, 1 - abs(2 * j / segs - 1), 1 - k / (len(ys) - 1))
            mesh.v.append((x, yj, z, *nrm, 2, u, v, 0, int(255 * (.6 + .4 * (k / (len(ys) - 1))))))
    for k in range(len(ys) - 1):
        for j in range(segs):
            i0 = base + k * (segs + 1) + j; i1 = i0 + 1; j0 = i0 + segs + 1; j1 = j0 + 1
            if k > 0: mesh.i += [i0, i1, j0]
            if k < len(ys) - 2: mesh.i += [i1, j1, j0]
    if species in ('pine', 'lacebark', 'juniper', 'cedar'): return
    # Winter: two crossed twig cards spanning the crown.
    cy0, cy1 = H * lo, H
    w = max(radii) * 1.05
    cell = 'willow-bare' if species == 'willow' else 'twigs'
    for ang in (0.3, 0.3 + math.pi / 2):
        t = np.array([math.cos(ang), 0, math.sin(ang)]) * w
        c = [np.array([0, cy0, 0]) - t, np.array([0, cy0, 0]) + t, np.array([0, cy1, 0]) + t, np.array([0, cy1, 0]) - t]
        mesh.quad(c, unit([math.sin(ang), .4, -math.cos(ang)]), 4, card_uv(cell), 0, 220)

def pack(mesh):
    out = bytearray()
    for x, y, z, nx, ny, nz, kind, u, v, drop, ao in mesh.v:
        n = np.clip(np.array([nx, ny, nz]) * 127, -127, 127).astype(int)
        if kind in (0, 5): u, v = (u % 16) / 16, (v % 16) / 16  # bark tiles: the shader wraps uv*16 inside its cell
        out += struct.pack('<hhhbbbBHHBB', int(round(x * 64)), int(round(y * 64)), int(round(z * 64)), int(n[0]), int(n[1]), int(n[2]), kind,
                           int(u * 65535), int(v * 65535), min(255, drop), min(255, max(0, ao)))
    return out

def main():
    if '--geometry-only' not in sys.argv: build_atlas()  # the atlas is unchanged by hull edits; keep its shipped bytes
    vertices = bytearray(); indices = bytearray(); table = {}
    for species in SPECIES:
        for variant in range(2):
            for lod, builder in (('near', build_near), ('far', build_far), ('farlow', lambda *a: build_far(*a, low=True))):
                m = Mesh(); builder(species, 1000 * SPECIES[species]['id'] + variant, m)
                assert len(m.v) < 65536
                name = f'{species}-{lod}-{variant}'
                table[name] = {'vertexOffset': len(vertices) // 16, 'vertexCount': len(m.v), 'indexOffset': len(indices) // 2, 'indexCount': len(m.i),
                               'radius': round(float(max(math.hypot(v[0], v[2]) for v in m.v)), 2)}
                vertices += pack(m); indices += np.asarray(m.i, '<u2').tobytes()
    if len(vertices) % 4: vertices += b'\0' * (4 - len(vertices) % 4)
    (OUT / 'trees-species.bin.gz').write_bytes(gzip.compress(bytes(vertices) + bytes(indices), compresslevel=9, mtime=0))
    meta = {'height': H0, 'vertexBytes': len(vertices), 'indexBytes': len(indices), 'species': {k: v['id'] for k, v in SPECIES.items()},
            'barkCells': [[c / ATLAS_W if i % 2 == 0 else c / ATLAS_H for i, c in enumerate(CELLS[b])] for b in BARK], 'templates': table}
    (OUT / 'trees-species.json').write_text(json.dumps(meta, separators=(',', ':')) + '\n')
    tris = {k: v['indexCount'] // 3 for k, v in table.items()}
    print('near tris', {k: v for k, v in tris.items() if 'near' in k})
    print('far tris', {k: v for k, v in tris.items() if 'far' in k})
    print('bin', (OUT / 'trees-species.bin.gz').stat().st_size, 'atlas', (OUT / 'tree-atlas.webp').stat().st_size)

if __name__ == '__main__':
    main()
