// Mid-detail mesh of every heavy model, for the low quality tier (src/orbit/orbit-scene.js).
//
// Detailed models hold up to 165k triangles, so a phone's triangle budget covers three or four of
// them and the rest of a close view stays on the ~470-triangle overview mesh. These meshes keep
// walls, eaves, window openings and paint borders where they are at a fraction of the triangles.
//
// They are cut from the finished mesh, after the paint corrections, glass tones and smoothed roof
// normals the worker derives from the voxels (orbit-worker.js): derived from the reduced mesh, the
// roof colours came out in blotches. The files therefore carry final vertices and load without
// that work. Steps:
//   1. Drop faces no camera or sun position can see (all look down): undersides, interiors and the
//      slab under a paved court, which a collapse would otherwise merge with what lies on it.
//   2. Tiled roofs are 10 cm staircases that already shade by their smoothed plane: collapse them
//      within ROOF metres, walls locked.
//   3. Collapse everything within WALL metres, well under one voxel: railings, mullions and
//      columns stay, pinned where the collapse would lose them.
//   4. Drop what that has hidden.
//   5. Give every face the paint of the detailed faces it stands for, and, where it ended up
//      facing another way than they do, their normal to shade by.
//
// Usage: bun tools/detail/mid_simplify.mjs art/3d [model id …]
//   Writes models/<file>.mid.bin.gz (format: midMesh in orbit-worker.js) and sets `mid`, its
//   triangle count, and `midRevision` in catalog.json. With ids, only those are rebuilt. Re-run
//   after a detailed model, its `retint` or the worker's roof and glass steps change.
//   Then run first_frame.py, which records the catalog.
import {createHash} from 'node:crypto';
import {existsSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {availableParallelism} from 'node:os';
import {join} from 'node:path';
import {runInNewContext} from 'node:vm';
import {gunzipSync, gzipSync} from 'node:zlib';
import {MeshoptEncoder as Encoder, MeshoptSimplifier as Simplifier} from 'meshoptimizer';

const FROM = 8000;               // lighter models stream as they are
const ROOF = .1;                 // metres
const WALL = .02;                // keeps every window bar; at 7 cm thin ones merge with the panes and slender columns go
const FACET = 64;                // length of a stored facet normal (a tiled roof's is 127)
const WEIGHTS = [.5, .5, .5, .5, .15, .15, .15];   // metres of error for a full-scale change of colour, material, normal

const path = folder => join(folder, 'catalog.json');
if (Bun.isMainThread) {
  const [folder, ...only] = process.argv.slice(2);
  const catalog = JSON.parse(readFileSync(path(folder), 'utf8'));
  const jobs = catalog.models.filter(m => m.detail > FROM && (!only.length || only.includes(m.id)));
  if (!only.length) for (const m of catalog.models) {
    delete m.mid;
    const file = join(folder, 'models', m.file + '.mid.bin.gz');
    if (existsSync(file)) rmSync(file);
  }
  const queue = [...jobs];
  await Promise.all(Array.from({length: Math.min(6, availableParallelism(), jobs.length)}, () => new Promise((resolve, reject) => {
    const worker = new Worker(import.meta.url);
    const next = () => {const m = queue.shift(); if (m) worker.postMessage({folder, m}); else {worker.terminate(); resolve();}};
    worker.onerror = reject;
    worker.onmessage = ({data}) => {
      if (data.ready) return next();
      catalog.models.find(m => m.id === data.id).mid = data.count;
      if (process.env.VERBOSE) console.log(data.id, ...data.steps, data.bytes);
      next();
    };
  })));
  const hash = createHash('sha256');let before = 0, after = 0, size = 0, files = 0;
  for (const m of catalog.models) if (m.mid) {
    const file = readFileSync(join(folder, 'models', m.file + '.mid.bin.gz'));
    hash.update(file);before += m.detail;after += m.mid;size += file.length;files++;
  }
  catalog.midRevision = hash.digest('hex').slice(0, 16);   // cache key of the files
  writeFileSync(path(folder), JSON.stringify(catalog));
  console.log(`${folder}: ${files} models, ${before} → ${after} triangles, ${(size / 1e6).toFixed(1)} MB`);
} else {
  await Promise.all([Simplifier.ready, Encoder.ready]);
  const finish = {self: {}};
  runInNewContext(readFileSync(new URL('../../orbit-worker.js', import.meta.url), 'utf8'), finish);
  self.onmessage = ({data: {folder, m}}) => {
    const mesh = build(finish, folder, m);
    const packed = gzipSync(pack(mesh), {level: 9});packed[9] = 255;   // gzip OS byte: same file on every machine
    writeFileSync(join(folder, 'models', m.file + '.mid.bin.gz'), packed);
    postMessage({id: m.id, count: mesh.index.length / 3, steps: mesh.steps, bytes: packed.length});
  };
  postMessage({ready: true});
}

function build(finish, folder, m) {
  const bytes = gunzipSync(readFileSync(join(folder, 'models', m.file + '.bin.gz')));
  const batch = finish.geometry(new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength), [{index: 0, origin: [0, 0, 0], offset: 0, count: m.detail, retint: m.retint}]);
  finish.glazing(batch);
  batch.roof = finish.roofNormals(batch);
  const faces = m.detail, soup = {position: batch.position, tint: batch.tint, roof: batch.roof};
  finish.indexVertices(batch);
  const {position, tint, roof} = batch, n = position.length / 3, paint = new Float32Array(n * 7), wall = new Uint8Array(n);
  const p = Float32Array.from(position), roofed = v => roof[v * 4 + 3] > 0;
  for (let v = 0; v < n; v++) {
    for (let a = 0; a < 3; a++) {paint[v * 7 + a] = tint[v * 4 + a] / 255;paint[v * 7 + 4 + a] = roof[v * 4 + a] / 127;}
    paint[v * 7 + 3] = tint[v * 4 + 3] / 8;
    wall[v] = roofed(v) ? 0 : 1;
  }
  const nearest = lookup(soup, faces);
  const reduce = (index, lock, error) => Simplifier.simplifyWithAttributes(index, p, 3, paint, 7, WEIGHTS, lock, 0, error, ['ErrorAbsolute'])[0];
  const steps = [faces];
  let index = visible(Uint32Array.from(batch.index), p, .01);steps.push(index.length / 3);
  index = reduce(index, wall, ROOF);steps.push(index.length / 3);
  // The error is averaged over neighbouring faces, so slender columns and rails can still vanish:
  // pin the corners of every face with nothing left where it was, and reduce again.
  const pinned = new Uint8Array(n), before = index;
  for (let pass = 0; pass < 6; pass++) {
    index = reduce(before, pinned, WALL);
    const missing = lost(before, index, p);
    if (!missing.length) break;
    for (const v of missing) pinned[v] = 1;
  }
  index = visible(index, p, .03);steps.push(index.length / 3);

  // A collapse across a paint border moves corners onto the other paint: faces smear, or turn
  // whole (a brick court took the colour of its joints). Roof tones may vary over a face; any
  // other face takes the one paint most of it had in the detailed mesh.
  // Roofs of loose overlapping strips and railings also collapse into steep slivers, which shaded
  // as dark streaks: a face turned away from the surface it stands for shades by that surface.
  let area = 0, turned = 0;
  const corners = [], ids = new Map(), out = new Uint32Array(index.length);
  for (let t = 0; t < index.length; t += 3) {
    const v = [index[t], index[t + 1], index[t + 2]];
    let from = v.map(k => [tint, roof, k]);
    if (!v.every(k => roofed(k) && tint[k * 4 + 3] === tint[v[0] * 4 + 3])) {
      const P = v.map(k => p.subarray(k * 3, k * 3 + 3)), away = tilted(nearest, soup.position, P), f = vote(nearest, soup.tint, P, away);
      const size = Math.hypot(...normal(...P));area += size;if (away) turned += size;
      if (f >= 0) from = [0, 1, 2].map(k => [soup.tint, soup.roof, f * 3 + (soup.roof[f * 12 + 3] > 0 ? k : 0)]);
      if (f >= 0 && away && !(soup.roof[f * 12 + 3] > 0)) {
        const facet = shade(normal(...corner(soup.position, f)), normal(...P));
        from = [0, 1, 2].map(() => [soup.tint, facet, f * 3]);
      }
      else from = [from[0], from[0], from[0]];
    }
    for (let k = 0; k < 3; k++) {
      const [ti, ro, s] = from[k];
      const row = [...[0, 1, 2].map(a => Math.round(p[v[k] * 3 + a] * 64)), ...ti.subarray(s * 4, s * 4 + 4), ...(ro.length === 3 ? ro : ro.subarray(s * 4, s * 4 + 3))], key = row.join();
      let id = ids.get(key);
      if (id === undefined) {ids.set(key, id = corners.length);corners.push(row);}
      out[t + k] = id;
    }
  }
  steps.push((turned / (area || 1)).toFixed(3));
  const [remap, unique] = Encoder.reorderMesh(out, true, false), vertices = new Array(unique);
  for (let v = 0; v < remap.length; v++) if (remap[v] !== 0xffffffff) vertices[remap[v]] = corners[v];
  return {index: out, vertices, steps};
}

// 'PKUMID01', uint32 triangles n, uint32 vertices v; int16 x/y/z planes (delta coded, 1/64 m from
// the model origin); 3n corner codes (high-water mark − index), uint16, or uint32 above 65535
// vertices; uint8 planes red, green, blue, material, and int8 planes of the normal to shade by
// x, y, z, delta coded: length 127 on a tiled roof, FACET on a turned face, 0 for the facet's own.
function pack({index, vertices}) {
  const v = vertices.length, n = index.length / 3;
  const wide = v > 65535 ? 4 : 2;
  const out = Buffer.alloc(16 + 6 * v + 3 * wide * n + 7 * v);
  out.write('PKUMID01', 'latin1');out.writeUInt32LE(n, 8);out.writeUInt32LE(v, 12);
  let o = 16;
  for (let a = 0; a < 3; a++) for (let i = 0, last = 0; i < v; i++, o += 2) {out.writeInt16LE((vertices[i][a] - last) << 16 >> 16, o);last = vertices[i][a];}
  for (let i = 0, high = 0; i < index.length; i++, o += wide) {out.writeUIntLE(high - index[i], o, wide);if (index[i] >= high) high = index[i] + 1;}
  for (let a = 3; a < 10; a++) for (let i = 0, last = 0; i < v; i++) {out[o++] = vertices[i][a] - last & 255;last = vertices[i][a];}
  return out;
}

// Faces seen from any of 16 headings at 12–90° elevation (the camera stays above 20°), 0.1 m pixels.
function visible(index, p, near) {
  const count = index.length / 3, seen = new Uint8Array(count), PX = .1;
  for (const elevation of [12, 25, 45, 65, 90]) for (let h = 0; h < (elevation === 90 ? 1 : 16); h++) {
    const e = elevation * Math.PI / 180, a = (h + .5) * Math.PI / 8;
    const to = [Math.cos(e) * Math.sin(a), Math.sin(e), Math.cos(e) * Math.cos(a)], right = [Math.cos(a), 0, -Math.sin(a)];
    const up = [to[1] * right[2] - to[2] * right[1], to[2] * right[0] - to[0] * right[2], to[0] * right[1] - to[1] * right[0]];
    const s = new Float32Array(p.length);let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const v of index) {
      const q = v * 3, x = (p[q] * right[0] + p[q + 1] * right[1] + p[q + 2] * right[2]) / PX, y = (p[q] * up[0] + p[q + 1] * up[1] + p[q + 2] * up[2]) / PX;
      s[q] = x;s[q + 1] = y;s[q + 2] = p[q] * to[0] + p[q + 1] * to[1] + p[q + 2] * to[2];
      if (x < x0) x0 = x;if (x > x1) x1 = x;if (y < y0) y0 = y;if (y > y1) y1 = y;
    }
    const W = Math.ceil(x1 - x0) + 2, H = Math.ceil(y1 - y0) + 2, depth = new Float32Array(W * H).fill(-Infinity);
    // Two passes: depth, then every face within `near` metres of the front counts as seen.
    for (const mark of [false, true]) for (let t = 0; t < count; t++) {
      if (mark && seen[t]) continue;
      const A = index[t * 3] * 3, B = index[t * 3 + 1] * 3, C = index[t * 3 + 2] * 3;
      const ax = s[A] - x0, ay = s[A + 1] - y0, bx = s[B] - x0 - ax, by = s[B + 1] - y0 - ay, cx = s[C] - x0 - ax, cy = s[C + 1] - y0 - ay, det = bx * cy - cx * by;
      if (Math.abs(det) < 1e-6) continue;
      const test = (x, y, l, r) => {
        const z = s[A + 2] + l * (s[B + 2] - s[A + 2]) + r * (s[C + 2] - s[A + 2]), i = y * W + x;
        if (!mark) {if (z > depth[i]) depth[i] = z;} else if (z > depth[i] - near) seen[t] = 1;
      };
      let hit = false;
      const u0 = Math.max(0, Math.floor(ax + Math.min(0, bx, cx))), u1 = Math.min(W - 1, Math.floor(ax + Math.max(0, bx, cx)));
      const v0 = Math.max(0, Math.floor(ay + Math.min(0, by, cy))), v1 = Math.min(H - 1, Math.floor(ay + Math.max(0, by, cy)));
      for (let y = v0; y <= v1; y++) for (let x = u0; x <= u1; x++) {
        const px = x + .5 - ax, py = y + .5 - ay, l = (px * cy - cx * py) / det, r = (bx * py - px * by) / det;
        if (l >= 0 && r >= 0 && l + r <= 1) {hit = true;test(x, y, l, r);}
      }
      // Thinner than a pixel: judged at its centre, never hides others.
      if (!hit && mark) test(Math.floor(ax + (bx + cx) / 3), Math.floor(ay + (by + cy) / 3), 1 / 3, 1 / 3);
    }
  }
  const out = [];
  for (let t = 0; t < count; t++) if (seen[t]) out.push(index[t * 3], index[t * 3 + 1], index[t * 3 + 2]);
  return Uint32Array.from(out);
}

// The detailed face closest to a point among those facing the same axis: every 1 m cell lists the
// faces whose box touches it (by centre, a large paving face lost to the small trim around it).
function lookup({position}, faces) {
  const grid = new Map();
  for (let f = 0; f < faces; f++) {
    const P = corner(position, f), axis = facing(...P), lo = [0, 1, 2].map(a => Math.floor(Math.min(P[0][a], P[1][a], P[2][a]))), hi = [0, 1, 2].map(a => Math.floor(Math.max(P[0][a], P[1][a], P[2][a])));
    for (let x = lo[0]; x <= hi[0]; x++) for (let y = lo[1]; y <= hi[1]; y++) for (let z = lo[2]; z <= hi[2]; z++) {
      const k = axis + ':' + x + ',' + y + ',' + z, list = grid.get(k);
      if (list) list.push(f);else grid.set(k, [f]);
    }
  }
  const result = {face: -1, distance: 0};   // squared metres
  return (axis, x, y, z, reach = Infinity) => {
    let best = -1, distance = reach * reach;
    const cx = Math.floor(x), cy = Math.floor(y), cz = Math.floor(z);
    for (const i of [0, -1, 1]) for (const j of [0, -1, 1]) for (const k of [0, -1, 1]) {
      // A cell farther than the best face so far cannot improve on it.
      const gap = (c, o, v) => o < 0 ? v - c : o > 0 ? c + 1 - v : 0;
      if (gap(cx, i, x) ** 2 + gap(cy, j, y) ** 2 + gap(cz, k, z) ** 2 >= distance) continue;
      for (const f of grid.get(axis + ':' + (cx + i) + ',' + (cy + j) + ',' + (cz + k)) || []) {
        const d = away([x, y, z], ...corner(position, f));
        if (d < distance) {distance = d;best = f;}
      }
    }
    result.face = best;result.distance = distance;
    return result;
  };
}
function corner(position, f) {return [0, 3, 6].map(k => position.subarray(f * 9 + k, f * 9 + k + 3));}
// Squared distance from point to triangle.
function away(p, a, b, c) {
  const sub = (u, v) => [u[0] - v[0], u[1] - v[1], u[2] - v[2]], dot = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
  const ab = sub(b, a), ac = sub(c, a), ap = sub(p, a), n = [ab[1] * ac[2] - ab[2] * ac[1], ab[2] * ac[0] - ab[0] * ac[2], ab[0] * ac[1] - ab[1] * ac[0]], nn = dot(n, n);
  if (nn > 1e-12) {
    const d00 = dot(ab, ab), d01 = dot(ab, ac), d11 = dot(ac, ac), d20 = dot(ap, ab), d21 = dot(ap, ac), l = (d11 * d20 - d01 * d21) / nn, r = (d00 * d21 - d01 * d20) / nn;
    if (l >= 0 && r >= 0 && l + r <= 1) return dot(ap, n) ** 2 / nn;
  }
  let best = Infinity;
  for (const [u, v] of [[a, b], [b, c], [c, a]]) {
    const e = sub(v, u), t = Math.max(0, Math.min(1, dot(sub(p, u), e) / (dot(e, e) || 1))), q = sub(p, [u[0] + e[0] * t, u[1] + e[1] * t, u[2] + e[2] * t]);
    best = Math.min(best, dot(q, q));
  }
  return best;
}
function facing(a, b, c) {
  const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
  const x = Math.abs(uy * vz - uz * vy), y = Math.abs(uz * vx - ux * vz), z = Math.abs(ux * vy - uy * vx);
  return x >= y && x >= z ? 0 : y >= z ? 1 : 2;
}
// Corners of the faces of `index` with a part farther than 5 cm from any face of `reduced` along the
// same axis.
function lost(index, reduced, p) {
  const soup = new Float32Array(reduced.length * 3), out = [];
  reduced.forEach((v, i) => soup.set(p.subarray(v * 3, v * 3 + 3), i * 3));
  const nearest = lookup({position: soup}, reduced.length / 3);
  for (let t = 0; t < index.length; t += 3) {
    const v = [index[t], index[t + 1], index[t + 2]], P = v.map(k => p.subarray(k * 3, k * 3 + 3));
    if (Math.hypot(...normal(...P)) < 1e-6) continue;
    const axis = facing(...P);
    if ([[1, 1, 1], [4, 1, 1], [1, 4, 1], [1, 1, 4]].some(w => {
      const sum = w[0] + w[1] + w[2];
      return nearest(axis, ...[0, 1, 2].map(a => (P[0][a] * w[0] + P[1][a] * w[1] + P[2][a] * w[2]) / sum), .05).face < 0;
    })) out.push(...v);
  }
  return out;
}
// Whether a face looks a way no detailed face within 15 cm does (more than 25° off).
function tilted(nearest, soup, P) {
  const n = normal(...P), size = Math.hypot(...n), c = [0, 1, 2].map(a => (P[0][a] + P[1][a] + P[2][a]) / 3);
  if (size < 1e-6) return false;
  const own = facing(...P);
  return ![own, (own + 1) % 3, (own + 2) % 3].some(axis => {
    const f = nearest(axis, ...c, .15).face;if (f < 0) return false;
    const m = normal(...corner(soup, f));
    return Math.abs(n[0] * m[0] + n[1] * m[1] + n[2] * m[2]) > .9 * size * Math.hypot(...m);
  });
}
// Unit normal of the detailed face, on the side the turned one shows to a camera above it.
function shade(m, n) {
  const size = Math.hypot(...m) || 1, up = n[1] < 0 ? -1 : 1;
  const side = Math.abs(m[1]) > .3 * size ? m[1] : up * (m[0] * n[0] + m[2] * n[2]);
  return m.map(x => Math.round(x / size * FACET * (side < 0 ? -1 : 1)));
}
function normal(a, b, c) {
  const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
  return [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
}
// The detailed face whose paint covers most of a face: among those facing the same axis, or for a
// turned face the closest of any axis, a tread rather than the riser beside it. Glass counts
// double: where the bars of a window merged with its panes, both halves read as window.
const GLASS = 12;
function vote(nearest, tint, P, turned) {
  const edge = Math.max(...[0, 1, 2].map(k => Math.hypot(...[0, 1, 2].map(a => P[k][a] - P[(k + 1) % 3][a]))));
  const S = Math.max(1, Math.min(8, Math.ceil(edge / .1)));   // a sample every 10 cm or so
  const own = facing(...P), votes = new Map();let best = -1, most = 0;
  for (let i = 0; i <= S; i++) for (let j = 0; j <= S - i; j++) {
    const b0 = (i + 1 / 3) / (S + 1), b1 = (j + 1 / 3) / (S + 1), b2 = 1 - b0 - b1;
    const at = [0, 1, 2].map(a => P[0][a] * b0 + P[1][a] * b1 + P[2][a] * b2);
    let f = -1, axis = own;
    if (turned) {
      let closest = Infinity;
      for (const a of [1, 0, 2]) {
        const hit = nearest(a, ...at, .4);if (hit.face < 0) continue;
        const d = Math.sqrt(hit.distance) + (a === 1 ? 0 : .05);
        if (d < closest) {closest = d;f = hit.face;axis = a;}
      }
    }
    if (f < 0) f = nearest(axis, ...at, .4).face;
    if (f < 0) f = nearest(axis, ...at).face;
    if (f < 0) continue;
    const key = axis + ':' + tint.subarray(f * 12, f * 12 + 4).join(), v = (votes.get(key) || 0) + (tint[f * 12 + 3] === GLASS ? 2 : 1);
    votes.set(key, v);
    if (v > most) {most = v;best = f;}
  }
  return best;
}
