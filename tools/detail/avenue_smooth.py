"""Correct the traced lines of 中关村北大街 (data/zhongguancun-avenue.json).

zhongguancun.py traced the kerbs and the divider cell by cell and followed other paint where the
divider was hidden: the turn-lane island at 四通桥 (a 4 m kink at z ≈ 730–765) and vehicles south of
清华西门 (z ≈ -690). Along the rest of the survey the traced divider and Esri World Imagery (z19,
the same image) agree within 0.5 m, so the two are in one frame and need no offset. Here:

- the divider follows DIVIDER where it had left the real one (brightest ridge in the imagery, 5 m
  steps) and is smoothed (σ 10 m); it is not drawn in MEDIAN_GAPS, where the imagery shows none;
- each kerb keeps its distance from the divider, with bumps shorter than ~20 m removed;
- kerb lines are open only at KERB_OPENINGS (四通桥's side street opens the west kerb alone, and
  the divider runs on past it);
- the lane lines are laid again from the corrected divider (avenue_markings.py).

The surveyed kerb ends stay where the Tsinghua mesh joins them. Runs once per zhongguancun.py
build (it marks the file); then run tools/tsinghua/avenue_junctions.py and tools/build-ui.mjs.
Usage: python tools/detail/avenue_smooth.py
"""
import json
from pathlib import Path

import numpy as np
from scipy.ndimage import gaussian_filter1d, median_filter

from avenue_markings import markings

DATA = Path(__file__).resolve().parents[2] / 'data/zhongguancun-avenue.json'
DIVIDER = [  # z, x: measured in the imagery
    [(-713, 425.6), (-695, 425.84), (-690, 425.89), (-685, 426.1), (-680, 426.07), (-670, 426.11), (-660, 426.14), (-655, 426.2)],
    [(715, 524.25), (720, 524.52), (725, 524.86), (730, 525.0), (735, 525.14), (740, 525.38), (745, 525.57), (750, 525.67),
     (755, 525.77), (760, 525.8), (765, 525.9), (770, 526.0), (775, 526.14)]]
MEDIAN_GAPS = [[-713, -697], [-500, -482], [101, 167]]
KERB_OPENINGS = {'west': [[-500, -482], [101, 161], [723, 763]], 'east': [[-500, -482], [101, 161]]}
JUNCTION = (95, 170)     # 东门: its flares are real and keep their own shape


def main():
    data = json.loads(DATA.read_bytes())
    if data.get('smoothed'):
        raise SystemExit('already smoothed')
    rows = np.array(data['sections'], float)
    z, west, divider, east = rows.T
    half = {'west': divider - west, 'east': east - divider}
    fixed = divider.copy()
    for part in DIVIDER:
        pz, px = np.array(part).T
        at = (z >= pz[0]) & (z <= pz[-1])
        fixed[at] = np.interp(z[at], pz, px)
    # The jog inside the 东门 opening is not drawn: run straight across it.
    inside = (z > 101) & (z < 167)
    fixed[inside] = np.interp(z[inside], z[~inside], fixed[~inside])
    fixed = gaussian_filter1d(fixed, 5, mode='nearest')      # rows are 2 m apart
    flare = np.clip(np.minimum(z - JUNCTION[0] + 20, JUNCTION[1] + 20 - z) / 20, 0, 1)
    ends = np.clip(1 - np.minimum(z - z[0], z[-1] - z) / 30, 0, 1)
    out = {}
    for side, kerb, sign in (('west', west, -1), ('east', east, 1)):
        reach = abs(kerb - fixed)
        calm = gaussian_filter1d(median_filter(reach, 15, mode='nearest'), 6, mode='nearest')
        keep = np.maximum(flare, ends)
        soft = gaussian_filter1d(reach, 2, mode='nearest')
        soft[[0, -1]] = reach[[0, -1]]
        line = fixed + sign * (calm * (1 - keep) + soft * keep)
        line[[0, -1]] = kerb[[0, -1]]
        out[side] = line
        shift = abs(line - kerb)
        print(side, 'kerb moved: median', round(float(np.median(shift)), 2), 'max', round(float(shift.max()), 2), 'at z', z[shift.argmax()])
    print('divider moved: max', round(float(abs(fixed - divider).max()), 2))
    data['sections'] = np.stack([z, out['west'], fixed, out['east']], 1).round(2).tolist()
    data['markings'] = markings(data['sections'])
    data['medianGaps'], data['kerbOpenings'], data['smoothed'] = MEDIAN_GAPS, KERB_OPENINGS, True
    DATA.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')))


if __name__ == '__main__':
    main()
