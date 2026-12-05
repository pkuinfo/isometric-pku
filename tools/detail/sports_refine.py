"""Clean the 2 m sports surface classes (art/*/sports-cover.png) without the imagery.

sports_appearance.py picks court colours from registered imagery, 2 m cell by cell. Shadows,
worn paint and winter turf left ragged islands: a 400 m track's football infield came out as red
and buff court blotches (清华东大操场), and courts as red/buff jigsaws (北大二体). This pass:
1. inside a running track's inner ring, court colours become turf (the infield of a 400 m track is
   a football pitch on both campuses' photos and aerials);
2. on each imagery-coloured court, a 5 × 5 majority filter (two rounds) smooths the class map,
   then classes under 12 % of the court are absorbed by their nearest neighbours;
3. a sports ground whose layout a photo or aerial settles (APRON_SITES) is drawn from its track ring
   instead of the imagery classes: the ring red, its infield turf, the rest of the ground the grey
   asphalt apron. Shadows of the stands, the winter dome over the pitch and blue-grey corners had
   turned 清华东大操场 into red and blue blotches over the whole 2.4 ha ground.
sports_appearance.py runs it after each bake; run it alone to refine the committed rasters:
  python tools/detail/sports_refine.py
"""
import json

import numpy as np
from PIL import Image, ImageDraw
from shapely.geometry import LineString
from scipy import ndimage

from bake import ROOT, local, write_json

RED_TRACK, TURF, APRON = 1, 3, 11
COURTS = np.arange(4, 9)          # GREEN_COURT … BUFF (sports_appearance.py palette)
IMAGERY = '配准影像约 2 米分区取色'
# Ground → its track ring. 东大操场 (ESRI winter aerial, 東操.jpg): a red ring (rectangle with notched
# corners on the OSM ring, D-zones red) around the turf pitch, grey asphalt between the ring and the stands.
# The OSM inner ring is the pitch rectangle, 74 × 110 m: its corners reach 2.6 m past the kerb of the
# standard track, so the turf is clipped to the kerb (bend centres as in tools/tsinghua/fields.py OVALS).
APRON_SITES = {'way/32954674': ('relation/15098303', ((1892.70, -1339.83), (1889.52, -1423.90)))}
KERB = 36.5
APRON_BASIS = '跑道环、内场与沥青外场按航拍布局'


def polygons(geom):
    return list(geom.geoms) if geom.geom_type == 'MultiPolygon' else [geom] if geom.geom_type == 'Polygon' else []


def raster(rings, shape, west, north):
    """Cells (2 m) whose area the rings cover; rings = [(coords, fill)] drawn in order."""
    img = Image.new('L', (shape[1], shape[0]), 0)
    d = ImageDraw.Draw(img)
    for coords, fill in rings:
        pts = [((x - west) / 2, (z - north) / 2) for x, z in coords]
        if len(pts) > 2:
            d.polygon(pts, fill=fill)
    return np.asarray(img) > 0


def infield(geom, shape, west, north):
    return raster([(r.coords, 1) for p in polygons(geom) for r in p.interiors], shape, west, north)


def area(geom, shape, west, north):
    rings = []
    for p in polygons(geom):
        rings.append((p.exterior.coords, 1))
        rings += [(r.coords, 0) for r in p.interiors]
    return raster(rings, shape, west, north)


def smooth(cls, inside):
    """Majority of court classes in a 5 × 5 window, inside one court only."""
    court = inside & np.isin(cls, COURTS)
    if court.sum() < 8:
        return
    for _ in range(2):
        counts = np.stack([ndimage.uniform_filter(((cls == k) & court).astype('f4'), 5, mode='constant') for k in COURTS])
        best = COURTS[np.argmax(counts, axis=0)]
        cls[court] = best[court]
    shares = {k: np.count_nonzero(court & (cls == k)) / court.sum() for k in COURTS}
    keep = court & np.isin(cls, [k for k, s in shares.items() if s >= .12])
    if keep.any():
        ii = ndimage.distance_transform_edt(~keep, return_distances=False, return_indices=True)
        cls[court] = cls[tuple(ii)][court]


def refine(cls, features, west, north, report=None):
    """features: [(feature, local shapely geometry)] of kind 'sport'. Edits cls in place."""
    for f, geom in features:
        t = f['properties']
        if t.get('leisure') == 'track' and any(p.interiors for p in polygons(geom)):
            m = infield(geom, cls.shape, west, north) & np.isin(cls, COURTS)
            if m.any():
                cls[m] = TURF
                if report is not None and f['id'] in report:
                    report[f['id']]['infieldTurfCells'] = int(m.sum())
    for f, geom in features:
        rec = (report or {}).get(f['id'], {})
        if report is not None and rec.get('basis', '').split('；')[0] != IMAGERY:
            continue
        inside = area(geom, cls.shape, west, north)
        smooth(cls, inside)
        if report is not None and f['id'] in report:
            rec['basis'] = IMAGERY + '；5×5 众数平滑'
            rec['classes'] = [int(v) for v in np.unique(cls[inside & (cls > 0)])]
    aprons(cls, features, west, north, report)
    return cls


def aprons(cls, features, west, north, report=None):
    byid = {f['id']: geom for f, geom in features}
    for site, (track, bends) in APRON_SITES.items():
        if site not in byid or track not in byid:
            continue
        ground, ring = area(byid[site], cls.shape, west, north), byid[track]
        kerb = LineString(bends).buffer(KERB, 64)
        inner = infield(ring, cls.shape, west, north) & raster([(kerb.exterior.coords, 1)], cls.shape, west, north)
        outer = raster([(p.exterior.coords, 1) for p in polygons(ring)], cls.shape, west, north)
        cls[ground & ~outer] = APRON
        cls[outer & ~inner] = RED_TRACK
        cls[inner] = TURF
        if report is not None and site in report:
            report[site]['basis'] = APRON_BASIS
            report[site]['classes'] = [int(v) for v in np.unique(cls[ground & (cls > 0)])]


def main():
    report_path = ROOT / 'data/sports-appearance.json'
    report = json.loads(report_path.read_bytes())
    for folder, geojson in [('art/3d', 'data/campus.geojson'), ('art/tsinghua', 'art/tsinghua/campus.geojson')]:
        west, north, _, _ = json.loads((ROOT / folder / 'geography.json').read_bytes())['bounds']
        fs = [(f, local(f)) for f in json.loads((ROOT / geojson).read_bytes())['features'] if f['properties']['kind'] == 'sport']
        path = ROOT / folder / 'sports-cover.png'
        cls = np.array(Image.open(path))
        refine(cls, fs, west, north, report)
        Image.fromarray(cls).save(path, optimize=True)
    write_json(report_path, report)


if __name__ == '__main__':
    main()
