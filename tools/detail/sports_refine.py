"""Clean the 2 m sports surface classes (art/*/sports-cover.png) without the imagery.

sports_appearance.py picks court colours from registered imagery, 2 m cell by cell. Shadows,
worn paint and winter turf left ragged islands: a 400 m track's football infield came out as red
and buff court blotches (清华东大操场), and courts as red/buff jigsaws (北大二体). This pass:
1. inside a running track's inner ring, court colours become turf (the infield of a 400 m track is
   a football pitch on both campuses' photos and aerials);
2. each imagery-coloured court takes its majority court class over all its cells (one colour per
   court: two-tone courts kept ragged 2 m class borders that followed shadows and worn paint);
3. a sports ground whose layout a photo or aerial settles (APRON_SITES) is drawn from its track ring
   instead of the imagery classes: the ring red, its infield turf, the rest of the ground the grey
   asphalt apron. Shadows of the stands, the winter dome over the pitch and blue-grey corners had
   turned 清华东大操场 into red and blue blotches over the whole 2.4 ha ground;
4. a running track mapped as one filled oval (no inner ring: the newer OSM tracks at 清华附中 and
   东北 grounds) or as a line (a sprint straight) is a track surface wherever no pitch or court mapped
   inside it set a class. They were left
   unpainted, so the land-cover track class showed through: a flat, lighter red band without the
   track grain, its outer edge in 1.5 m land-cover stair-steps.
sports_appearance.py runs it after each bake; run it alone to refine the committed rasters:
  python tools/detail/sports_refine.py
"""
import json

import numpy as np
from PIL import Image, ImageDraw
from shapely.geometry import LineString
from scipy import ndimage

from bake import ROOT, local, write_json

RED_TRACK, BLUE_TRACK, TURF, APRON = 1, 2, 3, 11
BLUE_TRACKS = {'relation/19720779', 'relation/20957464'}   # sports_appearance.py
SOLID_TRACK = '地图跑道面（实心环）；场内球场保留'
TRACK_LINE = '地图跑道直道（按 4 米宽）'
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
    """One court colour per imagery court: its majority class over the court's cells.

    The former 5 × 5 majority filter and 12 % absorption still left two-tone courts whose class
    border followed shadows and worn paint, 2 m cell by cell: ragged buff and grey-green islands
    with jagged edges (critique 38, 紫荆网球场). The 2 m imagery cannot place the real lines
    between a court and its run-off, so the whole court takes its dominant surface colour."""
    court = inside & np.isin(cls, COURTS)
    if court.sum() < 8:
        return
    counts = [np.count_nonzero(court & (cls == k)) for k in COURTS]
    cls[court] = COURTS[int(np.argmax(counts))]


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
            rec['basis'] = IMAGERY + '；整片取众数'
            rec['classes'] = [int(v) for v in np.unique(cls[inside & (cls > 0)])]
    solid_tracks(cls, features, west, north, report)
    aprons(cls, features, west, north, report)
    return cls


def solid_tracks(cls, features, west, north, report=None):
    """Filled-oval tracks and mapped straights: their unclassified cells (the lanes, D-zones and run-off; pitches and
    courts inside keep their own classes) take the track colour."""
    for f, geom in features:
        t = f['properties']
        if t.get('leisure') != 'track':
            continue
        line = 'LineString' in geom.geom_type
        if line:
            geom = geom.buffer(2)   # a mapped straight: as the land cover draws it (tools/tsinghua/ground.py)
        if not polygons(geom) or any(p.interiors for p in polygons(geom)):
            continue
        # Pitches and courts mapped inside the oval keep their classes; a ground mapped around it
        # (紫荆操场's turf under the whole 2 ha) does not cover the lanes and D-zones.
        inner = [g for o, g in features if o['id'] != f['id'] and o['properties'].get('leisure') != 'track'
                 and 0 < g.area < geom.area and g.intersects(geom)]
        m = area(geom, cls.shape, west, north) & np.isin(cls, (0, TURF))
        if inner:
            m &= ~raster([(p.exterior.coords, 1) for g in inner for p in polygons(g)], cls.shape, west, north)
        # A turf ground mapped around the oval (紫荆操场) is the track's red apron out to its edge in
        # the aerial: its turf left a 1–3 cell green rim, stair-stepped against the red.
        around = [g for o, g in features if o['properties'].get('leisure') != 'track'
                  and g.area > geom.area and g.contains(geom.centroid)]
        for g in around:
            rim = area(g, cls.shape, west, north) & (cls == TURF)
            others = [h for o, h in features if o['properties'].get('leisure') != 'track'
                      and 0 < h.area < g.area and h.intersects(g) and not h.equals(g)]
            if others:
                rim &= ~raster([(p.exterior.coords, 1) for h in others for p in polygons(h)], cls.shape, west, north)
            m |= rim
        if not m.any():
            continue
        cls[m] = BLUE_TRACK if f['id'] in BLUE_TRACKS else RED_TRACK
        if report is not None and f['id'] in report:
            report[f['id']]['basis'] = TRACK_LINE if line else SOLID_TRACK
            report[f['id']]['classes'] = [int(v) for v in np.unique(cls[area(geom, cls.shape, west, north) & (cls > 0)])]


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


def court_aprons(cls, min_cells=400, margin=4.0):
    """A mapped tennis/court block is one OSM rectangle painted a single colour: from the air a 5000 m²
    slab of blue. Real court blocks are a coloured playing surface inside a grey run-off apron, so a
    big single-colour court block gets a `margin` m grey asphalt rim (sports-cover cells are 2 m).
    Idempotent: a block already ringed by asphalt is left alone."""
    for k in (4, 6, 7, 8):   # not 5: a big red block is a baseball field, not courts
        islands, count = ndimage.label(cls == k)
        for i, size in enumerate(np.bincount(islands.ravel())[1:], 1):
            if size < min_cells:
                continue
            block = islands == i
            if (ndimage.binary_dilation(block, iterations=2) & (cls == APRON)).any():
                continue
            rim = block & (ndimage.distance_transform_edt(ndimage.binary_fill_holes(block)) <= margin / 2)
            cls[rim] = APRON


def main():
    report_path = ROOT / 'data/sports-appearance.json'
    report = json.loads(report_path.read_bytes())
    for folder, geojson in [('art/3d', 'data/campus.geojson'), ('art/tsinghua', 'art/tsinghua/campus.geojson')]:
        west, north, _, _ = json.loads((ROOT / folder / 'geography.json').read_bytes())['bounds']
        fs = [(f, local(f)) for f in json.loads((ROOT / geojson).read_bytes())['features'] if f['properties']['kind'] == 'sport']
        path = ROOT / folder / 'sports-cover.png'
        cls = np.array(Image.open(path))
        refine(cls, fs, west, north, report)
        if folder == 'art/tsinghua':
            court_aprons(cls)
        Image.fromarray(cls).save(path, optimize=True)
    write_json(report_path, report)


if __name__ == '__main__':
    main()
