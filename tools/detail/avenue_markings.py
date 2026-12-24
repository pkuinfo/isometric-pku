"""Reconstruct paint from reviewed lane boundaries in the January orthophoto.

Station increases south; offsets increase east from the smoothed physical divider.
Each longitudinal run owns its start/end and carries the same dash phase across
intermediate vertices. Unreadable turn movements have no arrow assignment.
"""
import numpy as np
from scipy.ndimage import gaussian_filter1d


def markings(sections):
    section = np.asarray(sections)
    stations = section[:, 0]
    divider = gaussian_filter1d(section[:, 2], 6, mode='nearest')
    records = []

    def point(z, offset):
        return [round(float(np.interp(z, stations, divider) + offset), 2), round(z, 2)]

    def lane(kind, start, end, offset):
        zz = np.r_[start, stations[(stations > start) & (stations < end)][::4], end]
        points = [point(z, offset) for z in zz]
        records.append(dict(type=kind, points=points))

    # The central three lines on each approach are visible in successive image strips.
    # OSM also records four through lanes on the northern approach before the flare.
    # Leave the two other surface junctions clear between their stop/crossing bands.
    for offset in [-3.55, -6.8, -10.05, 3.3, 6.45, 9.6]:
        southbound = offset < 0
        # South of the 四通桥 side street the northbound dashes run on; the southbound lanes fan out
        # round the turn-lane island, where only the line between the two left-turn lanes keeps
        # this offset.
        runs = [(-713, -498), (-482, 62 if southbound else 111),
                (156 if southbound else 207, 719 if southbound else 775)]
        if offset == -3.55:
            runs.append((750, 775))
        for start, end in runs:
            lane('lane', start, end, offset)
        if southbound:
            lane('approach', 62, 107.5 - offset*.047, offset)
        else:
            lane('approach', 156, 207, offset)

    # Additional southbound approach boundaries have their own measured extents.
    # They do not change the number of lanes along the entire avenue.
    for offset, start in [(-13.0, -142), (-16.2, -106), (-19.4, -76)]:
        lane('lane', start, 62, offset)
        lane('approach', 62, 109.6 + (-offset-10)*.056, offset)

    # Distinct head shapes at the repeated rows (west carriageway travels south).
    for z in [-80, 10, 68]:
        dx = float(np.interp(z+2, stations, divider) - np.interp(z-2, stations, divider))
        for offset, movement in [(-14.6, 'through'), (-11.4, 'through'),
                                 (-5.1, 'left'), (-1.95, 'left')]:
            records.append(dict(type='arrow', center=point(z, offset), direction=[round(dx/4, 3), 1],
                                movement=movement, length=4.5))

    # Stop bars span incoming traffic only. North approach stop position is
    # slightly staggered; the northern lamp gantry at station 86 is not paint.
    for points in [[[465.5,110.3],[477.8,109.6]], [[477.8,108.0],[488.3,107.5]],
                   [[489.2,155.6],[499.4,155.5]]]:
        records.append(dict(type='stop', points=points))

    for trace, width in [
        ([point(-489.4,-15.2),point(-489.6,0),point(-490.4,9.5)], 4.1),
        ([[462.4,120.2],[477.2,119.7],[487.4,118.8],[492.0,117.3],[495.1,114.8]], 4.3),
        ([[468.8,147.3],[479.3,147.1],[489.0,148.2],[497.9,149.6]], 4.1),
    ]:
        records.append(dict(type='crosswalk', points=trace, depth=width, axis=[.08,1]))

    return records
