// Face colours of each detailed model as the near renderer paints them, for the overview's
// appearance atlas (appearance_faces.py). Runs the geometry worker's own decode (catalog
// `retint`) and roofNormals() (tiled roofs take their neighbourhood's mean colour), then applies
// the near shader's tile-groove shade (orbit-scene.js: `tiled`, ×0.72 where a smoothed roof plane
// replaces the facet normal). The far atlas then matches the near model, so the swap shows no
// roof colour jump.
// Usage: bun tools/detail/near_tints.mjs <campus folder> <output folder>
//   writes <output>/<file>.bin: the model's 22-byte face records with the rendered colours.
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {join} from 'node:path';

const [folder, out] = process.argv.slice(2);
const source = readFileSync(new URL('../../orbit-worker.js', import.meta.url), 'utf8');
const {geometry, roofNormals} = new Function('self', 'postMessage', source + ';return {geometry,roofNormals};')({}, () => {});
const catalog = JSON.parse(readFileSync(join(folder, 'catalog.json'), 'utf8'));
mkdirSync(out, {recursive: true});
for (const m of catalog.models) {
  const bytes = gunzipSync(readFileSync(join(folder, 'models', m.file + '.bin.gz')));
  const data = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const batch = geometry(data, [{index: 0, origin: [0, 0, 0], offset: 0, count: m.detail, retint: m.retint}]);
  const roof = roofNormals(batch), tint = batch.tint;
  const records = new Uint8Array(bytes);
  for (let f = 0; f < m.detail; f++) {
    for (let c = 0; c < 3; c++) {
      let sum = 0;
      for (let k = 0; k < 3; k++) {
        const v = f * 3 + k, r = v * 4;
        // Near shader: vRoof.w > .5 and a roof plane with y > .25 → paint × (1 − .28).
        const plane = roof[r + 3] > 63 && roof[r + 1] / Math.hypot(roof[r], roof[r + 1], roof[r + 2]) > .25;
        sum += tint[r + c] * (plane ? .72 : 1);
      }
      records[f * 22 + 18 + c] = Math.round(sum / 3);
    }
  }
  writeFileSync(join(out, m.file + '.bin'), records);
}
console.log(folder, catalog.models.length, 'models');
