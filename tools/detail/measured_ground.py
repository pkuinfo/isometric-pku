"""Stamp ground measured on the imagery that OSM does not map into the ground-cover rasters.

Canal stretches (art/*/geography.webp, water channel):

万泉河 (OSM way/23426825, waterway=canal) runs along the south side of the 圆明园 wall road from the
west to 清华西门. OSM maps it as a centre line only; its water polygon (way/1378009832) starts
at 清华西门 (x ≈ 451). PKU's ground raster buffers it as a 4.4 m stream inside the campus extent
only, and Tsinghua's (tools/tsinghua/features.py) clips channels to the Tsinghua extent, so between
朗润园 and 清华西门 the canal was plain ground: a grey band between the road and 朗润园 (reviewer V2).

Width: Esri World Imagery, measured at x = 135 and 300 (map metres): the dark water between the
stone banks is 12–14 m wide, and its centre lies within 1–3 m of the OSM line; the channel runs
unbroken at that width from x = −420 to 清华西门. Stamped as a 14 m ribbon on the OSM line (water
class 2, channel) where the raster draws ground (alpha > 0), not over roads or bridges (red
channel), clearing lawn under it. Other stretches of the canal are not measured and stay as they are.


"""
import gzip
import json
import xml.etree.ElementTree as ET

import numpy as np
from PIL import Image
from rasterio.features import rasterize
from affine import Affine
from shapely.geometry import LineString, Polygon, box

from bake import ROOT

DX, DZ = 85403.82, 111034.48
CHANNELS = [('23426825', 14.0, (-420, -900, 451, -400))]   # way, measured width (m), stretch box
BUFF, GREEN_COURT = 8, 4      # sports-cover classes (sports_appearance.py)
SURFACES = [([(134, -313), (201.5, -317), (202.5, -285), (137, -279)], BUFF),
            ([(201.5, -323), (217.5, -323), (217.5, -283), (201.5, -283)], GREEN_COURT)]
PITCH = 'way/226702532'


def lines():
    root = ET.parse(gzip.open(ROOT / 'data/source.osm.gz')).getroot()
    nodes = {n.get('id'): ((float(n.get('lon')) - 116.304) * DX, (39.992 - float(n.get('lat'))) * DZ)
             for n in root.iter('node') if n.get('lat')}
    ways = {w.get('id'): w for w in root.iter('way')}
    for ident, width, stretch in CHANNELS:
        g = LineString([nodes[n.get('ref')] for n in ways[ident].iter('nd')]).intersection(box(*stretch))
        yield g.buffer(width / 2, quad_segs=6)


def surfaces(cover, west, north, px):
    """Sports class 4 in the cover raster and the surface class in sports-cover.png."""
    features = json.loads((ROOT / 'data/campus.geojson').read_bytes())['features']
    from bake import local
    pitch = next(local(f) for f in features if f['id'] == PITCH)
    shapes = [(Polygon(ring).difference(pitch), cls) for ring, cls in SURFACES]
    field = rasterize([(s, 1) for s, _ in shapes], out_shape=cover.shape[:2],
                      transform=Affine(px, 0, west, 0, px, north), dtype='uint8') > 0
    stamp = field & (cover[..., 3] > 0) & (cover[..., 0] == 0) & (cover[..., 1] == 0)
    cover[..., 2][stamp] = 4
    path = ROOT / 'art/3d/sports-cover.png'
    sport = np.array(Image.open(path))
    step = (px * cover.shape[1]) / sport.shape[1]
    classes = rasterize(shapes, out_shape=sport.shape, transform=Affine(step, 0, west, 0, step, north), dtype='uint8')
    sport[classes > 0] = classes[classes > 0]
    Image.fromarray(sport).save(path, optimize=True)
    return int(stamp.sum())


def main():
    shapes = list(lines())
    for folder in ('art/3d', 'art/tsinghua'):
        path = ROOT / folder / 'geography.webp'
        west, north, east, south = json.loads((ROOT / folder / 'geography.json').read_bytes())['bounds']
        cover = np.array(Image.open(path).convert('RGBA'))
        px = (east - west) / cover.shape[1]
        ribbon = rasterize([(s, 1) for s in shapes], out_shape=cover.shape[:2],
                           transform=Affine(px, 0, west, 0, px, north), dtype='uint8') > 0
        stamp = ribbon & (cover[..., 3] > 0) & (cover[..., 0] == 0) & ((cover[..., 1] == 0) | (cover[..., 1] == 2))
        cover[..., 1][stamp] = 2
        cover[..., 2][stamp] = 0
        field = surfaces(cover, west, north, px) if folder == 'art/3d' else 0
        Image.fromarray(cover).save(path, lossless=True, quality=100, method=6, exact=True)
        print(folder, 'canal cells', int(stamp.sum()), 'surface cells', field)


if __name__ == '__main__':
    main()
