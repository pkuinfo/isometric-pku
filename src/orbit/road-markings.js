// Dimensions are in metres. The municipal project examples and image epoch are in SOURCES.md.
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
