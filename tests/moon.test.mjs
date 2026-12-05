// Phase anchors are eclipses (geocentric syzygy to a fraction of a degree) and a published
// quarter; positions are checked for consistency with the sun and for rise/set bracketing.
import assert from 'node:assert/strict';
import {moonPosition, moonEvents, phaseName} from '../src/shared/moon-position.js';
import {sunPosition} from '../src/shared/solar-position.js';

const latitude = 39.992, longitude = 116.304;
const civil = utc => { const d = new Date(Date.parse(utc) + 8 * 3600000); return [d.toISOString().slice(0, 10), d.getUTCHours() * 60 + d.getUTCMinutes()]; };
const anchors = [
  ['2024-04-08T18:18:00Z', 0, '新月'],   // total solar eclipse (new moon)
  ['2026-08-12T17:46:00Z', 0, '新月'],   // total solar eclipse
  ['2026-03-03T11:34:00Z', .5, '满月'],  // total lunar eclipse (full moon)
  ['2025-09-07T18:12:00Z', .5, '满月'],  // total lunar eclipse
  ['2026-09-18T20:44:00Z', .25, '上弦月'], // first quarter
];
for (const [utc, phase, name] of anchors) {
  const [date, minutes] = civil(utc);
  const moon = moonPosition(date, minutes, latitude, longitude);
  const error = Math.min(Math.abs(moon.phase - phase), 1 - Math.abs(moon.phase - phase));
  assert.ok(error < .003, utc + ' phase ' + moon.phase);
  assert.equal(phaseName(moon.phase), name);
  assert.ok(Math.abs(moon.illumination - (phase === 0 ? 0 : phase === .5 ? 1 : .5)) < .01, utc + ' illumination');
  assert.ok(Math.abs(Math.hypot(...moon.direction) - 1) < 1e-9);
}
// During the Beijing lunar eclipse of 2026-03-03 (19:34 CST) the full moon stands opposite
// the sun: its azimuth is the sun's plus ~180° and it is above the horizon in the east.
{
  const [date, minutes] = civil('2026-03-03T11:34:00Z');
  const moon = moonPosition(date, minutes, latitude, longitude), sun = sunPosition(date, minutes, latitude, longitude);
  assert.ok(Math.abs(((moon.azimuth - sun.azimuth - 180) % 360 + 540) % 360 - 180) < 3, 'eclipse opposition');
  assert.ok(moon.altitude > 5 && moon.altitude < 30, 'eclipse altitude ' + moon.altitude);
  assert.ok(Math.abs(moon.altitude + sun.altitude) < 4, 'altitudes mirror');
}
// Rise and set bracket the time above the horizon.
{
  const {rise, set} = moonEvents('2026-09-23', latitude, longitude);
  assert.ok(rise > 900 && rise < 1080, 'waxing moon rises in the afternoon: ' + rise);
  assert.ok(set > 60 && set < 240, 'and sets after midnight: ' + set);
  assert.ok(moonPosition('2026-09-23', rise + 30, latitude, longitude).altitude > 0);
  assert.ok(moonPosition('2026-09-23', rise - 30, latitude, longitude).altitude < 0);
  assert.ok(moonPosition('2026-09-23', set + 30, latitude, longitude).altitude < 0);
}
console.log('5 lunar phase anchors, the 2026-03-03 eclipse geometry and moonrise/moonset passed.');
