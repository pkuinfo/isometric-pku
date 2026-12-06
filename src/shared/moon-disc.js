// The lit part of the moon's disc as an SVG path. The terminator is the projection of a great
// circle: a half-ellipse whose width is |cos(2π·phase)|·r. Phase 0 is new, .5 full; while
// waxing (phase < .5) the lit limb is on the right, as seen from the northern hemisphere.
export function moonDisc(cx, cy, r, phase) {
  const p = ((phase % 1) + 1) % 1;
  const c = Math.cos(p * 2 * Math.PI), waxing = p < .5;
  const rx = Math.max(.02, Math.abs(c)) * r;
  // Limb arc on the lit side; the terminator bulges toward the lit side when the moon is a
  // crescent (c > 0) and away from it when gibbous (c < 0).
  const limb = waxing ? 1 : 0, bulge = (c < 0) === waxing ? 1 : 0;
  const f = n => +n.toFixed(2);
  const path = `M${f(cx)} ${f(cy - r)}A${f(r)} ${f(r)} 0 0 ${limb} ${f(cx)} ${f(cy + r)}A${f(rx)} ${f(r)} 0 0 ${bulge} ${f(cx)} ${f(cy - r)}Z`;
  // Lit fraction of the disc area (half the disc plus or minus the half-ellipse).
  const lit = (1 - c) / 2;
  return {path, lit, waxing, rx};
}
