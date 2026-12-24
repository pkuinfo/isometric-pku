// Dimensions are in metres. The municipal project examples and image epoch are in SOURCES.md.
// The measured city streets (中关村北大街 and its bridge deck, 颐和园路, 成府路) are the asphalt of the
// city streets (orbit-city-streets.js) and Tsinghua's roads (orbit-tsinghua.js) they continue as:
// vec3(.375,.38,.375). They were a paler grey and met those along hard, notched steps, where aerial
// photos show no change. PKU's own roads stay paler (World Imagery, in sun: 五四路, 理教西路 and
// 勺园路 ≈ 125–134, the avenue ≈ 95).
export const CARRIAGEWAY = '#606160', CAMPUS_ROAD = '#6b6d6a';
export const markingStyles = {
  lane: {width: .15, pattern: [6, 9]},
  approach: {width: .15},
  edge: {width: .20},
  stop: {width: .40},
  opposing: {width: .15, color: '#d5be78'},
  parking: {width: .11, color: '#dfddd1'},
  seam: {width: .11, color: '#888980', lift: .048},
  curbJoint: {width: .15, color: '#aba99a', lift: .063},
  crosswalk: {bar: .40, gap: .60, depth: 5},
};

// A zebra crossing is painted as one straight band square to the road it crosses (PKU 东门, X4: a
// traced kerb-to-kerb polyline drawn as such bent the band into a curve, and a fixed skew left it
// at an angle to the kerb). The band runs perpendicular to the road axis through the trace's mean
// station, from its first to its last point projected onto that line; with no axis, the chord.
export function straightCrossing(points, axis) {
  if (points.length < 2) return points;
  const [ax, az] = axis || (([a, b]) => [b[1] - a[1], a[0] - b[0]])([points[0], points.at(-1)]);
  const l = Math.hypot(ax, az), dx = ax / l, dz = az / l, nx = -dz, nz = dx;
  let along = 0;
  for (const [x, z] of points) along += x * dx + z * dz;
  along /= points.length;
  const across = points.map(([x, z]) => x * nx + z * nz);
  const ends = [Math.min(...across), Math.max(...across)];
  if (points[0][0] * nx + points[0][1] * nz > points.at(-1)[0] * nx + points.at(-1)[1] * nz) ends.reverse();
  return ends.map(t => [along * dx + t * nx, along * dz + t * nz]);
}

// A crossing is traced from curb to curb. Center the repeat, keeping both ends
// inside that trace. This also supports skewed and gently curved crossings.
export function crossingBars(path, sample, depth = markingStyles.crosswalk.depth, axis) {
  const {bar, gap} = markingStyles.crosswalk;
  const length = path.at(-1).d;
  const count = Math.floor((length + gap) / (bar + gap));
  const first = (length - (count - 1) * (bar + gap)) / 2;
  const bars = [];
  for (let i = 0; i < count; i++) {
    const p = sample(path, first + i * (bar + gap));
    const [dx,dz] = axis || [p.nx,p.nz];
    const half = depth / (2 * Math.hypot(dx,dz));
    bars.push([[-1, 1].map(sign => [p.x + sign * dx * half, p.z + sign * dz * half]), bar]);
  }
  return bars;
}

// Compact road-paint silhouettes. Local u points to the driver's left, v forwards.
const silhouettes = {
  through: [[-.045,-.5],[.045,-.5],[.045,.15],[.155,.06],[0,.5],[-.155,.06],[-.045,.15]],
  left: [[-.045,-.5],[.045,-.5],[.045,-.05],[.16,.09],[.16,-.02],[.34,.24],
         [.14,.36],[.15,.25],[-.045,.04]],
};
export function arrowOutline({center, direction, length, movement}) {
  const norm = Math.hypot(...direction);
  const dx = direction[0] / norm, dz = direction[1] / norm;
  return silhouettes[movement].map(([u,v]) => [
    center[0] + length * (v*dx + u*dz), center[1] + length * (v*dz - u*dx),
  ]);
}
