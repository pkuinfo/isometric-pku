import assert from 'node:assert/strict';
import {moonDisc} from '../src/shared/moon-disc.js';
import {moonPosition} from '../src/shared/moon-position.js';

// The lit area equals the illuminated fraction for every phase (half disc ± half ellipse).
for (const phase of [0, .1, .25, .4, .5, .6, .75, .9, .999]) {
  const disc = moonDisc(16, 16, 8, phase);
  const expected = (1 - Math.cos(phase * 2 * Math.PI)) / 2;
  assert.ok(Math.abs(disc.lit - expected) < 1e-9, 'lit fraction at ' + phase);
  assert.equal(disc.waxing, phase < .5, 'waxing at ' + phase);
  assert.match(disc.path, /^M16 8A8 8 0 0 [01] 16 24A[\d.]+ 8 0 0 [01] 16 8Z$/);
}
// Quarters: the terminator is a straight line (ellipse width collapses), limb on the lit side.
assert.ok(moonDisc(16, 16, 8, .25).rx < .2);
assert.ok(moonDisc(16, 16, 8, .75).rx < .2);
assert.match(moonDisc(16, 16, 8, .25).path, /A8 8 0 0 1 /, 'first quarter is lit on the right');
assert.match(moonDisc(16, 16, 8, .75).path, /A8 8 0 0 0 /, 'last quarter is lit on the left');
// Gibbous: the terminator bulges away from the lit limb; crescent: toward it.
assert.match(moonDisc(16, 16, 8, .4).path, /A[\d.]+ 8 0 0 1 16 8Z$/);
assert.match(moonDisc(16, 16, 8, .1).path, /A[\d.]+ 8 0 0 0 16 8Z$/);
// Consistent with the ephemeris: the 2026-09-23 evening moon is a waxing gibbous near 89 %.
const moon = moonPosition('2026-09-23', 21 * 60 + 30, 39.992, 116.304);
const disc = moonDisc(0, 0, 10, moon.phase);
assert.ok(Math.abs(disc.lit - moon.illumination) < .01);
assert.ok(disc.waxing && disc.lit > .8);
