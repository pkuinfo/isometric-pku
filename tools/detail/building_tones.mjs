// Wall colour gains for PKU-3D models whose voxel walls carry a placeholder colour
// (data/building-tones.json). For each model: the dominant non-glass wall colour (area weighted,
// as the geometry worker decodes it, catalog `retint` applied); if it is one of a rule's `from`
// colours and the model's footprint lies in that rule's district, the catalog row gets
// `tone: [r,g,b]` = target / luminance(dominant). orbit-scene.js paints every non-glass wall of
// the model as tone × its own luminance, in the near models and on the overview's baked atlas alike.
// Every model also gets `wallLum`, the luminance of that dominant wall colour (after the tone).
// Usage: bun tools/detail/building_tones.mjs   (rewrites art/3d and art/tsinghua catalog.json in place)
import {readFileSync, writeFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {join} from 'node:path';

const root = new URL('../../', import.meta.url).pathname;
const source = readFileSync(join(root, 'orbit-worker.js'), 'utf8');
const {geometry} = new Function('self', 'postMessage', source + ';return {geometry};')({}, () => {});
const {rules} = JSON.parse(readFileSync(join(root, 'data/building-tones.json'), 'utf8'));

const rings = g => g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : [];
function inside([x, y], geom) {
  let hit = false;
  for (const poly of rings(geom)) for (const ring of poly)
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [xi, yi] = ring[i], [xj, yj] = ring[j];
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) hit = !hit;
    }
  return hit;
}
// Metres from a point to the nearest outline edge (local equirectangular scale at 40° N).
function edgeDistance([x, y], geom) {
  let best = Infinity;
  for (const poly of rings(geom)) for (const ring of poly) for (let i = 1; i < ring.length; i++) {
    const ax = (ring[i - 1][0] - x) * 85300, ay = (ring[i - 1][1] - y) * 111000;
    const bx = (ring[i][0] - x) * 85300, by = (ring[i][1] - y) * 111000;
    const dx = bx - ax, dy = by - ay, k = Math.max(0, Math.min(1, -(ax * dx + ay * dy) / (dx * dx + dy * dy || 1)));
    best = Math.min(best, Math.hypot(ax + k * dx, ay + k * dy));
  }
  return best;
}
const centre = g => {
  const ring = rings(g)[0]?.[0] || [];
  return ring.reduce((s, p) => [s[0] + p[0] / ring.length, s[1] + p[1] / ring.length], [0, 0]);
};
// Orthophoto roof medians per building (data/appearance-review.csv, Esri World Imagery 2026-01-11).
const roofSamples = new Map(readFileSync(join(root, 'data/appearance-review.csv'), 'utf8').replace(/^\uFEFF/, '').split('\n').slice(1)
  .map(l => l.split(',')).filter(c => /^\d+ \d+ \d+$/.test(c[11] || '')).map(c => [c[0], c[11].split(' ').map(Number)]));
// PKU historic houses with pitched tile roofs (tools/detail/pku_cottages.py): one roof sample per estate.
const cottages = new Map(JSON.parse(readFileSync(join(root, 'data/pku-cottages.json'), 'utf8')).estates
  .flatMap(e => e.ids.map(id => [id, e.roofSample])));
// A house whose own sample is clearly red (red tile, r - g > 30: 燕东园 30号) keeps its own.
const cottageRoof = id => {
  const own = roofSamples.get(id);
  return !cottages.has(id) ? undefined : own && own[0] - own[1] > 30 ? own : cottages.get(id);
};
const {roof: roofRule} = JSON.parse(readFileSync(join(root, 'data/building-tones.json'), 'utf8'));
const hex = h => [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16));

// Dominant non-glass colour of the walls (|n.y| < .5) or of the roof faces (n.y > .5).
function dominantWall(folder, m, roof = false) {
  const bytes = gunzipSync(readFileSync(join(folder, 'models', m.file + '.bin.gz')));
  const data = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const {position: p, tint} = geometry(data, [{index: 0, origin: [0, 0, 0], offset: 0, count: m.detail, retint: m.retint}]);
  const area = new Map();
  for (let f = 0; f < p.length / 9; f++) {
    const o = f * 9, u = [p[o + 3] - p[o], p[o + 4] - p[o + 1], p[o + 5] - p[o + 2]], v = [p[o + 6] - p[o], p[o + 7] - p[o + 1], p[o + 8] - p[o + 2]];
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], a = Math.hypot(...n);
    if (!a || (Math.abs(n[1]) / a > .5) !== roof || (roof && n[1] < 0) || tint[f * 12 + 3] === 12) continue;
    const key = [0, 1, 2].map(c => tint[f * 12 + c].toString(16).padStart(2, '0')).join('');
    area.set(key, (area.get(key) || 0) + a);
  }
  return [...area].sort((a, b) => b[1] - a[1])[0]?.[0];
}

// Packs: PKU (PKU-3D voxels; districts, audit names) and Tsinghua (footprint models; zones).
const PACKS = {
  pku: {folder: 'art/3d', geojson: 'data/campus.geojson', areas: ['district'], campus: f => f.id === 'way/1330709889',
    names: ['data/building-audit.csv']},
  thu: {folder: 'art/tsinghua', geojson: 'art/tsinghua/campus.geojson', areas: ['zone'], campus: f => f.properties.kind === 'campus',
    names: ['art/tsinghua/buildings.csv']},
};
const counts = {};
for (const [pack, spec] of Object.entries(PACKS)) {
  const folder = join(root, spec.folder);
  const catalog = JSON.parse(readFileSync(join(folder, 'catalog.json'), 'utf8'));
  const features = JSON.parse(readFileSync(join(root, spec.geojson), 'utf8')).features;
  const district = new Map(features.filter(f => spec.areas.includes(f.properties.kind)).map(f => [f.id, f.geometry]));
  const campus = features.find(spec.campus).geometry;
  const footprint = new Map(features.filter(f => f.properties.kind === 'building').map(f => [f.id, f.geometry]));
  // Audit names (编号,名称,…) for the rules' `match` patterns.
  const names = new Map(spec.names.flatMap(file => readFileSync(join(root, file), 'utf8').replace(/^\uFEFF/, '').split('\n').slice(1).map(l => l.split(',', 2))));
  const packRules = rules.filter(r => (r.pack || 'pku') === pack);
  const inArea = (r, c) => [r.district, ...(r.districts || [])].some(id => district.has(id) && inside(c, district.get(id)));
  for (const m of catalog.models) {
    delete m.tone; delete m.roofTone; delete m.wallLum;
    const wall = dominantWall(folder, m);
    // `wallLum`: luminance (0–1) of the model's dominant wall colour as drawn (after any tone below).
    // orbit-scene.js reads it, the same for the near model and the overview, to darken the panes
    // of pale walls in shade (window rows otherwise fade into a pale wall far out).
    const wallLum = c => Math.round(100 * (.2126 * c[0] + .7152 * c[1] + .0722 * c[2]) / 255) / 100;
    if (wall) m.wallLum = wallLum(hex(wall));
    const geom = footprint.get(m.id);
    if (!geom) continue;
    const c = centre(geom);
    let rule = packRules.find(r => (!r.from || r.from.includes(wall)) && (r.ids ? r.ids.includes(m.id) :
      r.district === '*campus' ? inside(c, campus) :
      r.district === '*outside' ? !inside(c, campus) :
      inArea(r, c) || (r.match && new RegExp(r.match).test(names.get(m.id) || ''))));
    // An unnamed block just outside a mapped estate's outline (≤ 35 m) belongs to that estate.
    if (rule?.district === '*outside' && /^未具名/.test(names.get(m.id) || '')) {
      const near = packRules.find(r => r.from?.includes(wall) && district.has(r.district) && edgeDistance(c, district.get(r.district)) < 35);
      if (near) rule = near;
    }
    // Roofs of the off-campus blocks and of every toned (placeholder) model: the orthophoto median,
    // white-balanced like the ground and scaled to the campus roofs' tone (roof rule in the JSON).
    // A rule's roofSample (one orthophoto roof colour for the estate, as photos show one tile)
    // replaces the per-building medians, which pick up the trees over small cottages.
    const sample = rule?.roofSample || cottageRoof(m.id) || roofSamples.get(m.id);
    if (sample && (!inside(c, campus) || rule || cottages.has(m.id))) {
      const src = hex(dominantWall(folder, m, true) || '808080');
      const lum = .2126 * src[0] + .7152 * src[1] + .0722 * src[2];
      m.roofTone = sample.map((s, i) => Math.round(1000 * Math.min(1.99, s * roofRule.scale * roofRule.balance[i] / Math.max(lum, 1))) / 1000);
      counts['roof: ' + pack] = (counts['roof: ' + pack] || 0) + 1;
    }
    // A roof-only rule (no `wall`, no `from`: listed ids) sets the roof colour and keeps the walls.
    if (!rule || !rule.wall) continue;
    const from = hex(wall), to = hex(rule.wall);
    // Tone on luminance: every wall colour of the model (body, trim, plinth) takes the target hue
    // at its own relative brightness, so pale trims stay pale instead of tinting toward pink.
    const lum = .2126 * from[0] + .7152 * from[1] + .0722 * from[2];
    m.tone = to.map(t => Math.round(1000 * Math.min(1.99, t / Math.max(lum, 1))) / 1000);
    m.wallLum = wallLum(to);
    counts[rule.name] = (counts[rule.name] || 0) + 1;
  }
  writeFileSync(join(folder, 'catalog.json'), JSON.stringify(catalog));
}
console.log(counts);
