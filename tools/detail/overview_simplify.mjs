// Overview LOD of every model by quadric edge collapse of its detailed mesh (meshoptimizer).
//
// The overview used to be the detailed voxel mesh clustered on a coarse grid: vertices snapped to
// shared cells, so walls leaned, roofs slanted between storeys and floor slabs stuck out as fins
// (the "melted" look beyond the near-model range). Edge collapse keeps the planes of walls, eaves
// and ridges and spends the same triangle count on the silhouette instead. Window recesses and
// railings go first; the appearance atlas (appearance_faces.py) paints them back.
//
// Usage: bun tools/detail/overview_simplify.mjs <campus folder> <records out> <counts out.json>
//   Writes the overview as 22-byte records in catalog order (orbit_assets.PACK) and each model's
//   triangle count; tools/detail/overview_simplify.py updates catalog.json and packs the file.
import {MeshoptSimplifier as Simplifier, MeshoptEncoder as Encoder} from 'meshoptimizer';
import {readFileSync, writeFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {join} from 'node:path';

await Promise.all([Simplifier.ready, Encoder.ready]);
const [folder, output, countsPath] = process.argv.slice(2);
const scale = +(process.env.OVERVIEW_SCALE || 1);
const catalog = JSON.parse(readFileSync(join(folder, 'catalog.json'), 'utf8'));
const chunks = [], counts = {};
let errors = [];

for (const m of catalog.models) {
  const bytes = gunzipSync(readFileSync(join(folder, 'models', m.file + '.bin.gz')));
  const data = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength), faces = m.detail;
  // Weld identical corners (int16 in 1/64 m) into an indexed mesh.
  const ids = new Map(), welded = [];let index = new Uint32Array(faces * 3);
  for (let f = 0; f < faces; f++) for (let k = 0; k < 3; k++) {
    const o = f * 22 + k * 6, x = data.getInt16(o, true), y = data.getInt16(o + 2, true), z = data.getInt16(o + 4, true);
    const key = (x + 32768) * 4294967296 + (y + 32768) * 65536 + (z + 32768);
    let v = ids.get(key);
    if (v === undefined) {v = welded.length / 3; ids.set(key, v); welded.push(x, y, z);}
    index[f * 3 + k] = v;
  }
  let positions = Float32Array.from(welded, c => c / 64);
  // Triangle budget of the grid-clustered overview it replaces (orbit_assets.py coarse_budget):
  // ~27 per metre of the model's largest extent, 280–4200; the two big halls 15000.
  const extent = Math.max(m.bounds[3] - m.bounds[0], m.bounds[4] - m.bounds[1], m.bounds[5] - m.bounds[2]);
  // OVERVIEW_SCALE < 1 builds the first-frame preview (overview_preview.py) with a smaller budget.
  const full = m.id === 'way/33457546' || m.id === 'way/188711087' ? 15000 : Math.min(4200, Math.max(280, Math.floor(extent * 27)));
  const budget = Math.max(24, Math.round(full * scale));
  // A model already within its overview budget keeps its detailed mesh.
  let count = faces * 3;
  let path = 'detail';
  if (faces > budget) {
    const target = silhouettes(index, positions, index.length, m);
    // simplifyWithUpdate works in place: every attempt starts from a fresh copy. Every candidate is
    // snapped and scored by how much of the detailed model's silhouette (seen along x, y and z,
    // 0.5 m cells) it still covers: edge collapse can fold a wall of window holes away.
    const scored = (i, p, kept, error, name) => {snap(p, welded); return {i, p, kept, error, name, cover: coverage(target, silhouettes(i, p, kept, m))};};
    const collapse = flags => {
      const i = index.slice(), p = positions.slice(), none = new Float32Array(p.length / 3);
      const [kept, error] = Simplifier.simplifyWithUpdate(i, p, 3, none, 1, [0], null, budget * 3, 1, flags);
      return scored(i, p, kept, error, flags.length ? 'prune' : 'collapse');
    };
    const sloppy = () => {const [i, error] = Simplifier.simplifySloppy(index, positions, 3, null, budget * 3, 1); return scored(i, positions.slice(), i.length, error, 'sloppy');};
    // Plain edge collapse first. A model of many separate pieces (tiles, railings, roof boxes) can
    // stall above the budget; then Prune may drop small pieces; sloppy collapse (vertex clustering
    // on its own grid) always fits. The first that keeps ≥ 90 % of the silhouette wins, else the
    // one that keeps most.
    const candidates = [];
    const plain = collapse([]);
    if (plain.kept <= budget * 3 * 1.25) candidates.push(plain);
    candidates.push(collapse(['Prune']), sloppy());
    const fits = candidates.filter(c => c.kept >= 3 * Math.min(budget * .3, 60));
    const pool = fits.length ? fits : candidates;   // tiny preview budgets can undershoot every floor
    const best = pool.find(c => c.cover >= .9) || pool.reduce((x, y) => (y.cover > x.cover ? y : x));
    index = best.i;positions = best.p;count = best.kept;errors.push(best.error);path = best.name;
    if (process.env.VERBOSE) console.log(m.id, faces, budget, count / 3, best.error.toFixed(4), path, best.cover.toFixed(3));
  }
  const triangles = index.subarray(0, count);
  // Cache order: neighbouring triangles share corners (the indexed overview compresses better).
  // reorderMesh renumbers the vertices too, in first-use order.
  const [remap, unique] = Encoder.reorderMesh(triangles, true, false), ordered = new Float32Array(unique * 3);
  for (let v = 0; v < remap.length; v++) if (remap[v] !== 0xffffffff) ordered.set(positions.subarray(v * 3, v * 3 + 3), remap[v] * 3);
  chunks.push(records(triangles, ordered, bytes, faces));
  counts[m.id] = count / 3;
}
writeFileSync(output, Buffer.concat(chunks));
writeFileSync(countsPath, JSON.stringify(counts));
errors.sort((a, b) => a - b);
console.log(folder, catalog.models.length, 'models; relative error median', errors[errors.length >> 1]?.toFixed(4), 'p90', errors[Math.floor(errors.length * .9)]?.toFixed(4));

// Silhouettes of the first `count` corners' triangles seen along x, y and z: 0.5 m cells over the
// model's catalog box (relative to its origin), a cell set when its centre is inside a triangle or a
// triangle smaller than a cell has its centroid there.
function silhouettes(index, p, count, m) {
  const CELL_M = .5;
  const lo = [0, 1, 2].map(a => m.bounds[a] - m.origin[a]), hi = [0, 1, 2].map(a => m.bounds[a + 3] - m.origin[a]);
  return [[2, 1], [0, 2], [0, 1]].map(([u, v]) => {
    const W = Math.ceil((hi[u] - lo[u]) / CELL_M) + 1, H = Math.ceil((hi[v] - lo[v]) / CELL_M) + 1, grid = new Uint8Array(W * H);
    for (let t = 0; t < count; t += 3) {
      const P = [index[t], index[t + 1], index[t + 2]].map(k => [(p[k * 3 + u] - lo[u]) / CELL_M, (p[k * 3 + v] - lo[v]) / CELL_M]);
      const x0 = Math.max(0, Math.floor(Math.min(P[0][0], P[1][0], P[2][0]))), x1 = Math.min(W - 1, Math.floor(Math.max(P[0][0], P[1][0], P[2][0])));
      const y0 = Math.max(0, Math.floor(Math.min(P[0][1], P[1][1], P[2][1]))), y1 = Math.min(H - 1, Math.floor(Math.max(P[0][1], P[1][1], P[2][1])));
      const det = (P[1][0] - P[0][0]) * (P[2][1] - P[0][1]) - (P[2][0] - P[0][0]) * (P[1][1] - P[0][1]);
      if (Math.abs(det) < 1e-9) continue;
      let hit = false;
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        const px = x + .5 - P[0][0], py = y + .5 - P[0][1];
        const l = (px * (P[2][1] - P[0][1]) - (P[2][0] - P[0][0]) * py) / det, r = ((P[1][0] - P[0][0]) * py - px * (P[1][1] - P[0][1])) / det;
        if (l >= 0 && r >= 0 && l + r <= 1) {grid[y * W + x] = 1; hit = true;}
      }
      if (!hit) {
        const cx = Math.floor((P[0][0] + P[1][0] + P[2][0]) / 3), cy = Math.floor((P[0][1] + P[1][1] + P[2][1]) / 3);
        if (cx >= 0 && cy >= 0 && cx < W && cy < H) grid[cy * W + cx] = 1;
      }
    }
    return grid;
  });
}
// Smallest share, over the three views, of the detailed silhouette that the candidate covers.
function coverage(target, candidate) {
  return Math.min(...target.map((grid, k) => {
    let n = 0, both = 0;
    for (let i = 0; i < grid.length; i++) if (grid[i]) {n++; both += candidate[k][i];}
    return n ? both / n : 1;
  }));
}

// Collapsed vertices move to their optimal spot; put every coordinate back on the nearest value
// the detailed model uses on that axis, so walls, eaves and ridges sit on their exact planes and
// the overview compresses as well as before.
function snap(positions, welded) {
  const axes = [0, 1, 2].map(a => {
    const set = new Set();for (let i = a; i < welded.length; i += 3) set.add(welded[i] / 64);
    return Float64Array.from(set).sort();
  });
  for (let i = 0; i < positions.length; i++) {
    const values = axes[i % 3], x = positions[i];
    let lo = 0, hi = values.length - 1;
    while (hi - lo > 1) {const mid = (lo + hi) >> 1; if (values[mid] <= x) lo = mid; else hi = mid;}
    positions[i] = Math.abs(values[lo] - x) <= Math.abs(values[hi] - x) ? values[lo] : values[hi];
  }
}

// Each overview triangle takes the most common colour and material of the detailed faces it
// covers (sampled on a barycentric lattice; nearest face centroid facing the same axis), so it
// keeps a palette colour of the model instead of a blend.
function records(triangles, positions, bytes, faces) {
  const data = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const CELL = .5, grid = new Map(), centre = new Float32Array(faces * 3);
  const axisOf = (nx, ny, nz) => {const x = Math.abs(nx), y = Math.abs(ny), z = Math.abs(nz); return x >= y && x >= z ? 0 : y >= z ? 1 : 2;};
  const cellKey = (axis, x, y, z) => axis + ':' + Math.floor(x / CELL) + ',' + Math.floor(y / CELL) + ',' + Math.floor(z / CELL);
  for (let f = 0; f < faces; f++) {
    const p = [];for (let k = 0; k < 9; k++) p.push(data.getInt16(f * 22 + 2 * k, true) / 64);
    const ux = p[3] - p[0], uy = p[4] - p[1], uz = p[5] - p[2], vx = p[6] - p[0], vy = p[7] - p[1], vz = p[8] - p[2];
    for (let a = 0; a < 3; a++) centre[f * 3 + a] = (p[a] + p[3 + a] + p[6 + a]) / 3;
    const key = cellKey(axisOf(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx), centre[f * 3], centre[f * 3 + 1], centre[f * 3 + 2]);
    let list = grid.get(key);if (!list) grid.set(key, list = []);list.push(f);
  }
  const nearest = (x, y, z, axis) => {
    const cx = Math.floor(x / CELL), cy = Math.floor(y / CELL), cz = Math.floor(z / CELL);
    let best = -1, distance = Infinity;
    for (let r = 0; r <= 4 && best < 0; r++) for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) for (let k = -r; k <= r; k++) {
      if (Math.max(Math.abs(i), Math.abs(j), Math.abs(k)) !== r) continue;
      const list = grid.get(axis + ':' + (cx + i) + ',' + (cy + j) + ',' + (cz + k));if (!list) continue;
      for (const f of list) {
        const d = (centre[f * 3] - x) ** 2 + (centre[f * 3 + 1] - y) ** 2 + (centre[f * 3 + 2] - z) ** 2;
        if (d < distance) {distance = d; best = f;}
      }
    }
    return best;
  };
  const n = triangles.length / 3, out = new Uint8Array(n * 22), view = new DataView(out.buffer);
  for (let t = 0; t < n; t++) {
    const P = [0, 1, 2].map(k => [0, 1, 2].map(a => positions[triangles[t * 3 + k] * 3 + a]));
    for (let k = 0; k < 3; k++) for (let a = 0; a < 3; a++) view.setInt16(t * 22 + k * 6 + a * 2, Math.round(P[k][a] * 64), true);
    const ux = P[1][0] - P[0][0], uy = P[1][1] - P[0][1], uz = P[1][2] - P[0][2], vx = P[2][0] - P[0][0], vy = P[2][1] - P[0][1], vz = P[2][2] - P[0][2];
    const axis = axisOf(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx);
    const votes = new Map();
    const S = 4;
    for (let i = 0; i <= S; i++) for (let j = 0; j <= S - i; j++) {
      const b0 = (i + 1 / 3) / (S + 1), b1 = (j + 1 / 3) / (S + 1), b2 = 1 - b0 - b1;
      const f = nearest(...[0, 1, 2].map(a => P[0][a] * b0 + P[1][a] * b1 + P[2][a] * b2), axis);
      if (f < 0) continue;
      const key = bytes[f * 22 + 18] << 24 | bytes[f * 22 + 19] << 16 | bytes[f * 22 + 20] << 8 | bytes[f * 22 + 21];
      votes.set(key, (votes.get(key) || 0) + 1);
    }
    let best = 0xc8c8c80d, most = 0;   // light grey plain if nothing is near (never in practice)
    for (const [key, v] of votes) if (v > most) {most = v; best = key;}
    view.setUint32(t * 22 + 18, best >>> 0, false);
  }
  return out;
}
