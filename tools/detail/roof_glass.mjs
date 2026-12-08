// Roof glazing of the detailed models, for the overview (data texture row 2 in orbit-scene.js).
// The overview's decimation labels many metal and membrane roofs as glass (material 12): they
// mirrored the sky pale blue and turned grey metal when the detailed model took over (the glass
// building south-east of the library), or tile where the detailed roof is membrane. For each model:
// the area share of glass among its roof faces (n.y > .25 above the ground storey, the geometry
// worker's decode) and their dominant other material. A model whose roof is < 30 % glass gets
// `roofSw` = that material in its catalog row; the overview draws its glass-labelled roof faces in
// it, and its tile-labelled ones unless it is tile. Real glass roofs (atriums, greenhouses) get
// nothing and stay glass.
// Usage: bun tools/detail/roof_glass.mjs [id…]   (rewrites art/3d and art/tsinghua catalog.json in
// place; with ids, prints their shares and writes nothing)
import {readFileSync, writeFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {join} from 'node:path';

const root = new URL('../../', import.meta.url).pathname;
const source = readFileSync(join(root, 'orbit-worker.js'), 'utf8');
const {geometry} = new Function('self', 'postMessage', source + ';return {geometry};')({}, () => {});
const probe = process.argv.slice(2);

function roofMaterials(folder, m) {
  const bytes = gunzipSync(readFileSync(join(folder, 'models', m.file + '.bin.gz')));
  const data = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const {position: p, tint} = geometry(data, [{index: 0, origin: m.origin, offset: 0, count: m.detail, retint: m.retint}]);
  // World heights (decoded at the model's origin), so the ground-storey cut is bounds[1] + 3.5.
  const area = new Map(), floor = m.bounds[1] + 3.5;
  for (let f = 0; f < p.length / 9; f++) {
    const o = f * 9, u = [p[o + 3] - p[o], p[o + 4] - p[o + 1], p[o + 5] - p[o + 2]], v = [p[o + 6] - p[o], p[o + 7] - p[o + 1], p[o + 8] - p[o + 2]];
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], a = Math.hypot(...n);
    // Up-facing above the ground storey (winding is not consistent: |n.y|).
    if (!a || Math.abs(n[1]) / a < .25 || Math.min(p[o + 1], p[o + 4], p[o + 7]) < floor) continue;
    const sw = tint[f * 12 + 3];
    area.set(sw, (area.get(sw) || 0) + a);
  }
  return area;
}

const counts = {};
for (const folder of ['art/3d', 'art/tsinghua'].map(f => join(root, f))) {
  const catalog = JSON.parse(readFileSync(join(folder, 'catalog.json'), 'utf8'));
  for (const m of catalog.models) {
    if (probe.length && !probe.includes(m.id)) continue;
    delete m.roofSw;
    let area;
    try { area = roofMaterials(folder, m); } catch { continue; }
    const total = [...area.values()].reduce((s, a) => s + a, 0);
    if (!total) continue;
    const glass = (area.get(12) || 0) / total;
    const other = [...area].filter(([sw]) => sw !== 12).sort((a, b) => b[1] - a[1])[0]?.[0];
    if (probe.length) console.log(m.id, 'glass', glass.toFixed(3), JSON.stringify(Object.fromEntries([...area].map(([k, v]) => [k, Math.round(v / 2)]))));
    if (glass < .3 && other !== undefined) { m.roofSw = other; counts[folder.split('/').pop()] = (counts[folder.split('/').pop()] || 0) + 1; }
  }
  if (!probe.length) writeFileSync(join(folder, 'catalog.json'), JSON.stringify(catalog));
}
console.log(counts);
