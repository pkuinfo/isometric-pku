import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { gunzipSync } from 'node:zlib';

// First-frame stand-ins (tools/detail/first_frame.py) must follow their sources: a source that
// changed without re-running the tool would launch the map with stale data.
const root = new URL('../', import.meta.url);
const read = path => readFile(new URL(path, root));
const sha = bytes => createHash('sha256').update(bytes).digest('hex').slice(0, 16);
const manifest = JSON.parse(await read('art/first-frame.json'));

test('first-frame files match their sources and revisions', async () => {
  for (const [path, entry] of Object.entries(manifest)) {
    assert.equal(sha(await read(entry.source)), entry.sha, `${path}: ${entry.source} changed, run tools/detail/first_frame.py`);
    assert.equal(sha(await read(path)), entry.revision, `${path}: revision`);
  }
});

test('terrain-delta.dat decodes to terrain.dat', async () => {
  for (const folder of ['art/3d/', 'art/tsinghua/']) {
    const { cols, rows } = JSON.parse(await read(folder + 'geography.json'));
    const source = await read(folder + 'terrain.dat'), packed = await read(folder + 'terrain-delta.dat');
    const h = new Int16Array(packed.buffer.slice(packed.byteOffset, packed.byteOffset + packed.byteLength));
    // Same decoder as src/orbit/orbit-geography.js.
    for (let i = 1; i < cols; i++) h[i] += h[i - 1];
    for (let j = 1, k = cols; j < rows; j++) for (let i = 0; i < cols; i++, k++) h[k] += h[k - cols] + (i ? h[k - 1] - h[k - cols - 1] : 0);
    assert.ok(Buffer.from(h.buffer).equals(source), folder + 'terrain-delta.dat');
  }
});

test('first-frame overview lists every catalog model', async () => {
  const { models } = JSON.parse(await read('art/3d/catalog.json'));
  const data = gunzipSync(await read('art/3d/campus-first.bin.gz'));
  assert.equal(data.subarray(0, 8).toString(), 'PKUFRS01');
  assert.equal(data.readUInt32LE(8), models.length);
});
