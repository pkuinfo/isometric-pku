"""Measure the mapped Weiming Lake shore against the exposed northern edge in the reference image."""
import hashlib
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter1d
from shapely.geometry import Point
from bake import ROOT, local

def check(image):
    ref = json.loads((ROOT / 'data/roof-samples.json').read_bytes())
    if hashlib.sha256(image.read_bytes()).hexdigest() != ref['sha256']:
        raise ValueError('The fixed transects refer to the registered World Imagery export')
    rgb = np.asarray(Image.open(image).convert('RGB'), dtype=float)
    height, width = rgb.shape[:2]
    box = ref['extent']
    features = json.loads((ROOT / 'data/campus.geojson').read_bytes())['features']
    lake = local(next(f for f in features if f['id'] == 'relation/21716245'))
    samples = []
    # An uninterrupted bright bank above dark water is visible in rows 513–540.
    # Pick the strongest transition before using the mapped geometry.
    for col in range(1558, 1719, 20):
        strip = rgb[513:541, col-1:col+2].mean(axis=(1, 2))
        row = 513 + int(np.argmax(-np.diff(gaussian_filter1d(strip, 1)))) + .5
        lon = box['xmin'] + (col+.5)/width * (box['xmax']-box['xmin'])
        lat = box['ymax'] - (row+.5)/height * (box['ymax']-box['ymin'])
        point = Point((lon-116.304)*85403.82, (39.992-lat)*111034.48)
        samples.append({'pixel':[col,row], 'lon':round(lon,7), 'lat':round(lat,7),
                        'toMapM':round(lake.exterior.distance(point),2)})
    result = {'feature':'relation/21716245', 'imageSha256':ref['sha256'],
              'shore':'exposed northern bank, 9 image transects; nearest mapped outer shore',
              'points':samples}
    (ROOT / 'data/weiming-shore-check.json').write_text(json.dumps(result, indent=2)+'\n')
    print([p['toMapM'] for p in samples])

if __name__ == '__main__':
    check(Path(sys.argv[1]))
