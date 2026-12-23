import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { gzipSync } from 'node:zlib';

const script = await readFile(new URL('../orbit-worker.js', import.meta.url), 'utf8');

for (const overview of [true, false]) {
  test(overview ? 'transfer the prefetched overview to the worker' : 'fetch detail geometry in the worker', async () => {
    const triangle = Buffer.alloc(22);
    triangle.writeInt16LE(64, 6);
    triangle.writeInt16LE(64, 14);
    const gzip = new Blob([gzipSync(triangle)]);
    let requests = 0;
    const messages = [];
    const worker = { self: {}, Response, DecompressionStream, postMessage: message => messages.push(message),
      fetch: async url => { requests++; assert.equal(url, 'mesh.gz'); return new Response(gzip); } };
    runInNewContext(script, worker);
    await worker.self.onmessage({ data: { key: 'model', ...(overview ? { compressed: gzip } : { url: 'mesh.gz' }),
      groups: [[{ index: 7, origin: [0, 0, 0], offset: 0, count: 1 }]] } });
    assert.equal(requests, overview ? 0 : 1);
    assert.deepEqual([...messages[0].batch.position], [0,0,0,1,0,0,0,1,0]);
    assert.equal(messages[1].done, true);
  });
}

test('merged overview reports the bounds of every tile range', async () => {
  const triangle = Buffer.alloc(22);
  triangle.writeInt16LE(64, 6);
  triangle.writeInt16LE(-128, 16);
  const gzip = new Blob([gzipSync(Buffer.concat([triangle, triangle]))]);
  const messages = [];
  const worker = { self: {}, Response, DecompressionStream, postMessage: message => messages.push(message) };
  runInNewContext(script, worker);
  await worker.self.onmessage({ data: { key: 'base', compressed: gzip, merged: true, groups: [
    [{ index: 0, origin: [0, 0, 0], offset: 0, count: 1 }], [{ index: 1, origin: [10, 5, 0], offset: 22, count: 1 }]] } });
  assert.equal(JSON.stringify(messages[0].ranges), '[[0,3],[3,3]]');
  assert.deepEqual([...messages[0].boxes], [0, 0, -2, 1, 0, 0, 10, 5, -2, 11, 5, 0]);
});

test('planar overview payload decodes like the record layout', async () => {
  // Two 22-byte records, then the same triangles as planes (tools/detail/overview_pack.py).
  const records = Buffer.alloc(44);
  for (let r = 0; r < 2; r++) {
    for (let k = 0; k < 9; k++) records.writeInt16LE((r + 1) * (k - 4) * 64, r * 22 + k * 2);
    for (let c = 0; c < 4; c++) records[r * 22 + 18 + c] = 10 * r + c;
  }
  const planes = Buffer.alloc(12 + 44);
  planes.write('PKUPLN01', 0, 'latin1');
  planes.writeUInt32LE(2, 8);
  for (let r = 0; r < 2; r++) {
    for (let k = 0; k < 9; k++) planes.writeInt16LE(records.readInt16LE(r * 22 + k * 2), 12 + (k * 2 + r) * 2);
    for (let c = 0; c < 4; c++) planes[12 + 36 + c * 2 + r] = records[r * 22 + 18 + c];
  }
  const decode = async payload => {
    const messages = [];
    const worker = { self: {}, Response, DecompressionStream, postMessage: message => messages.push(message) };
    runInNewContext(script, worker);
    await worker.self.onmessage({ data: { key: 'base', compressed: new Blob([gzipSync(payload)]), merged: true, groups: [
      [{ index: 3, origin: [1, 2, 3], offset: 22, count: 1 }], [{ index: 4, origin: [0, 0, 0], offset: 0, count: 1 }]] } });
    assert.equal(messages[0].error, undefined);
    return ['position', 'tint', 'owner'].map(name => [...messages[0].batch[name]]);
  };
  const expected = await decode(records);
  assert.deepEqual(await decode(planes), expected);
  assert.deepEqual(expected[2], [3, 3, 3, 4, 4, 4]);
  // Indexed layout: the six corners are six distinct vertices (deltas), codes high-water − index,
  // the last corner through the escape list.
  const vertices = [];
  for (let r = 0; r < 2; r++) for (let k = 0; k < 3; k++) vertices.push([0, 1, 2].map(a => records.readInt16LE(r * 22 + k * 6 + a * 2)));
  const indexed = Buffer.alloc(20 + 6 * 6 + 6 * 2 + 4 + 8);
  indexed.write('PKUIDX01', 0, 'latin1');
  indexed.writeUInt32LE(2, 8); indexed.writeUInt32LE(6, 12); indexed.writeUInt32LE(1, 16);
  for (let a = 0; a < 3; a++) for (let i = 0; i < 6; i++) indexed.writeInt16LE(vertices[i][a] - (i ? vertices[i - 1][a] : 0), 20 + (a * 6 + i) * 2);
  for (let i = 0; i < 6; i++) indexed.writeUInt16LE(i < 5 ? 0 : 65535, 56 + i * 2);
  indexed.writeUInt32LE(5, 68);
  for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) indexed[72 + c * 2 + r] = records[r * 22 + 18 + c];
  assert.deepEqual(await decode(indexed), expected);
});

test('stepped tile roofs get the roof-plane normal, other faces none', async () => {
  // 30 steps 0.1 m high and 0.2 m deep, 2 m wide, descending toward +z; windings alternate as
  // in the voxel meshes. Area-weighted tread + riser normals give the slope normal (0, 2, 1)/√5.
  const records = [];
  const face = (a, b, c, flip, sw) => {
    const r = Buffer.alloc(22);
    (flip ? [a, c, b] : [a, b, c]).forEach((p, k) => p.forEach((v, i) => r.writeInt16LE(Math.round(v * 64), k * 6 + i * 2)));
    r[18] = 90; r[19] = 90; r[20] = 90; r[21] = sw;
    records.push(r);
  };
  for (let s = 0; s < 30; s++) {
    const y = 6 - s * .1, z = s * .2;
    face([0, y, z], [2, y, z], [2, y, z + .2], s % 2, 4); face([0, y, z], [2, y, z + .2], [0, y, z + .2], s % 3, 4);
    face([0, y, z + .2], [2, y, z + .2], [2, y - .1, z + .2], s % 2, 4); face([0, y, z + .2], [2, y - .1, z + .2], [0, y - .1, z + .2], 1 - s % 2, 4);
  }
  face([0, 0, 0], [1, 0, 0], [0, 1, 0], 0, 2);
  const messages = [];
  const worker = { self: {}, Response, DecompressionStream, postMessage: message => messages.push(message),
    fetch: async () => new Response(new Blob([gzipSync(Buffer.concat(records))])) };
  runInNewContext(script, worker);
  await worker.self.onmessage({ data: { key: 1, url: 'roof.gz', roofs: true,
    groups: [[{ index: 0, origin: [0, 0, 0], offset: 0, count: records.length }]] } });
  // Detailed models come indexed (indexVertices): expand back to one vertex per corner.
  const { batch } = messages[0], soup = (a, w) => batch.index.reduce((o, i, k) => { for (let j = 0; j < w; j++) o[k * w + j] = a[i * w + j]; return o; }, new a.constructor(batch.index.length * w));
  assert.equal(batch.index.length, records.length * 3);
  assert.ok(batch.position.length < records.length * 9);  // shared corners merged
  const roof = soup(batch.roof, 4), position = soup(batch.position, 3);
  const v = 60 * 3;  // a vertex in the middle of the roof (step 15)
  assert.ok(position[v * 3 + 2] > 2 && position[v * 3 + 2] < 4);
  const n = [roof[v * 4], roof[v * 4 + 1], roof[v * 4 + 2]].map(x => x / 127);
  assert.ok(Math.abs(n[0]) < .05 && Math.abs(n[1] - .894) < .06 && Math.abs(n[2] - .447) < .08, String(n));
  assert.equal(roof[(records.length - 1) * 12 + 3], 0);  // the wall triangle keeps its facet normal
});

test('first-frame overview replaces the catalog rows with its own counts', async () => {
  const triangle = Buffer.alloc(22);
  triangle.writeInt16LE(64, 6);
  const head = Buffer.alloc(20);
  head.write('PKUFRS01');head.writeUInt32LE(2, 8);head.writeUInt32LE(0, 12);head.writeUInt32LE(2, 16);
  const gzip = new Blob([gzipSync(Buffer.concat([head, triangle, triangle]))]);
  const messages = [];
  const worker = { self: {}, Response, DecompressionStream, postMessage: message => messages.push(message) };
  runInNewContext(script, worker);
  // Catalog rows (full overview) say one triangle each; the stand-in has none for model 0, two for model 1.
  await worker.self.onmessage({ data: { key: 'base', compressed: gzip, merged: true, groups: [
    [{ index: 0, origin: [0, 0, 0], offset: 0, count: 1 }], [{ index: 1, origin: [10, 0, 0], offset: 22, count: 1 }]] } });
  assert.equal(messages[0].error, undefined);
  assert.equal(JSON.stringify(messages[0].ranges), '[[0,0],[0,6]]');
  assert.deepEqual([...messages[0].counts], [0, 2]);
  assert.deepEqual([...messages[0].batch.owner], [1, 1, 1, 1, 1, 1]);
});

test('detail glazing: each pane takes one tone', async () => {
  // A 4 × 3 m wall (cream, split into eight triangles: small models are left alone) and one
  // 1 × 1 m window of two glass cells (different greys, material 12) in the same plane.
  const tri = (corners, rgb, sw) => {
    const b = Buffer.alloc(22);
    corners.flat().forEach((v, i) => b.writeInt16LE(Math.round(v * 64), i * 2));
    b.set([...rgb, sw], 18);
    return b;
  };
  const glass = [tri([[1, 1, 0], [1.5, 1, 0], [1.5, 2, 0]], [60, 60, 60], 12), tri([[1.5, 1, 0], [2, 1, 0], [2, 2, 0]], [130, 130, 130], 12)];
  const wall = [0, 1, 2, 3].flatMap(x => [tri([[x, 0, 0], [x + 1, 0, 0], [x + 1, 3, 0]], [208, 192, 176], 13), tri([[x, 0, 0], [x + 1, 3, 0], [x, 3, 0]], [208, 192, 176], 13)]);
  const gzip = new Blob([gzipSync(Buffer.concat([...glass, ...wall]))]);
  const messages = [];
  const worker = { self: {}, Response, DecompressionStream, postMessage: message => messages.push(message) };
  runInNewContext(script, worker);
  await worker.self.onmessage({ data: { key: 'model', compressed: gzip, glazing: true,
    groups: [[{ index: 0, origin: [0, 0, 0], offset: 0, count: 10 }]] } });
  const tint = messages[0].batch.tint;
  assert.deepEqual([...tint.slice(24, 28)], [208, 192, 176, 13]);
  assert.deepEqual([...tint.slice(0, 3)], [...tint.slice(12, 15)]);
  assert.equal(tint[0], 95);
});

test('reduced models decode to indexed vertices with their shading normals', async () => {
  // One triangle, format at pack() in tools/detail/mid_simplify.mjs. Corners: tiled roof (length
  // 127), turned face (64), plain facet (0).
  const v = 3, n = 1, file = Buffer.alloc(16 + 6 * v + 6 * n + 7 * v);
  file.write('PKUMID01', 'latin1');file.writeUInt32LE(n, 8);file.writeUInt32LE(v, 12);
  [0, 64, -64, 0, 0, 128, 0, 0, 0].forEach((d, i) => file.writeInt16LE(d, 16 + 2 * i));   // x, y, z planes
  // Corner codes 0, 0, 0: every corner opens a new vertex.
  const planes = [200, 0, 0, 100, 0, 0, 50, 0, 0, 5, 6, 1, 0, 0, 0, 127, -63, -64, 0, 0, 0];
  planes.forEach((d, i) => file[16 + 6 * v + 6 * n + i] = d);
  const messages = [];
  const worker = { self: {}, Response, DecompressionStream, postMessage: message => messages.push(message) };
  runInNewContext(script, worker);
  await worker.self.onmessage({ data: { key: 'model', compressed: new Blob([gzipSync(file)]), glazing: true, roofs: true,
    groups: [[{ index: 7, origin: [10, 0, 0], offset: 0, count: 1 }]] } });
  const { position, tint, roof, owner, index } = messages[0].batch;
  assert.deepEqual([...position], [10, 0, 0, 11, 0, 0, 10, 2, 0]);
  assert.deepEqual([...index], [0, 1, 2]);
  assert.deepEqual([...owner], [7, 7, 7]);
  assert.deepEqual([...tint.slice(0, 8)], [200, 100, 50, 5, 200, 100, 50, 11]);
  assert.deepEqual([3, 7, 11].map(i => roof[i]), [127, 40, 0]);
});
