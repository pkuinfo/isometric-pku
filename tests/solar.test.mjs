// Independent reference from pvlib's NREL SPA, 50 m, delta T 69 s.
// Pairs are geometric altitude and azimuth in degrees, in local civil time.
import assert from 'node:assert/strict';
import {sunPosition, solarEvents, civilNow, clockText} from '../src/shared/solar-position.js';

const latitude = 39.992, longitude = 116.304;
const minutes = [0, 360, 480, 720, 960, 1080, 1439];
const reference = [
  ['2024-02-29', [410, 1086, 747], [[-57.420, 347.360], [-10.280, 91.724], [12.169, 111.321], [41.794, 170.933], [21.607, 238.583], [0.211, 259.741], [-57.012, 347.114]]],
  ['2026-03-20', [379, 1106, 742], [[-50.055, 351.233], [-4.466, 86.607], [18.290, 106.447], [49.508, 171.388], [26.381, 245.232], [4.205, 266.359], [-49.642, 351.033]]],
  ['2026-06-21', [286, 1187, 737], [[-26.458, 355.793], [11.835, 69.230], [34.221, 86.715], [73.082, 166.868], [40.550, 268.024], [17.843, 285.983], [-26.439, 355.482]]],
  ['2026-09-23', [363, 1091, 727], [[-49.843, 357.111], [-1.391, 88.791], [21.200, 108.989], [49.909, 177.176], [23.721, 248.171], [1.270, 268.722], [-50.224, 356.835]]],
  ['2026-12-22', [453, 1013, 733], [[-73.223, 349.675], [-17.199, 106.490], [3.466, 124.817], [26.494, 176.622], [7.494, 230.654], [-12.408, 249.695], [-73.166, 348.505]]]
];
for (const [date, events, positions] of reference) {
  const result = solarEvents(date, latitude, longitude);
  events.forEach((expected, i) => assert.ok(Math.abs(result[i] - expected) <= 1, date + ' event ' + i));
  positions.forEach(([altitude, azimuth], i) => {
    const sun = sunPosition(date, minutes[i], latitude, longitude);
    assert.ok(Math.abs(sun.altitude - altitude) < .02, date + ' altitude at ' + minutes[i]);
    assert.ok(Math.abs((sun.azimuth - azimuth + 540) % 360 - 180) < .02, date + ' azimuth at ' + minutes[i]);
    assert.ok(Math.abs(Math.hypot(...sun.direction) - 1) < 1e-10);
  });
}
assert.deepEqual(civilNow(Date.parse('2024-02-29T16:00:00Z')), {date:'2024-03-01', minutes:0});
assert.equal(clockText(7 * 60 + 3), '07:03');
console.log('35 sun positions, 15 solar events and Beijing date rollover passed.');

// Golden hours bracket sunrise and sunset and update with the date.
{
  const {goldenHours} = await import('../src/shared/solar-position.js');
  for (const date of ['2026-03-20', '2026-06-21', '2026-09-23', '2026-12-22']) {
    const [rise, set] = solarEvents(date, latitude, longitude), [am, pm] = goldenHours(date, latitude, longitude);
    assert.ok(am[0] < rise && rise < am[1] && am[1] - am[0] > 50 && am[1] - am[0] < 120, date + ' morning ' + am);
    assert.ok(pm[0] < set && set < pm[1] && pm[1] - pm[0] > 50 && pm[1] - pm[0] < 120, date + ' evening ' + pm);
  }
}
