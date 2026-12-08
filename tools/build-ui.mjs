import { mkdir, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises';
import { basename, join, normalize, sep } from 'node:path';
import { randomUUID } from 'node:crypto';

const options = {
  target: 'browser',
  minify: true,
  jsx: { runtime: 'automatic', importSource: 'preact' },
};

// Compile both entry points in memory before touching the published site.
const [web, offline] = await Promise.all([
  Bun.build({
    ...options,
    entrypoints: ['src/ui/app.jsx'],
    splitting: true,
    format: 'esm',
    external: ['three'],
    naming: { entry: '[name].js', chunk: 'chunks/[name]-[hash].[ext]' },
  }),
  Bun.build({ ...options, entrypoints: ['src/ui/file-pixel.jsx'], format: 'iife' }),
]);
const outputs = new Map();
for (const build of [web, offline]) {
  if (!build.success) throw new AggregateError(build.logs, 'Browser build failed');
  for (const file of build.outputs) outputs.set(normalize(file.path), Buffer.from(await file.arrayBuffer()));
}
outputs.set('PREACT-LICENSE', await readFile('node_modules/preact/LICENSE'));

const check = process.argv.includes('--check');
const chunks = 'app/chunks';
const existing = await readdir(chunks).catch(error => {
  if (error.code === 'ENOENT') return [];
  throw error;
});
const obsolete = existing.filter(name => name.endsWith('.js') && !outputs.has(join('chunks', name)));
const changed = [];
// index.html starts the first-frame downloads of the 3D map before Three.js loads (claimed by
// early() in src/orbit/orbit-loading.js). Only these files gate the first frame; everything else
// waits until they have arrived. URLs and fetch options must match the loaders exactly.
// A wide start view (no `place` / `at`) fetches the lighter stand-ins of tools/detail/first_frame.py
// (art/first-frame.json) and the loaders swap in the full files after the first frame.
const firstFrame = JSON.parse(await readFile('art/first-frame.json', 'utf8'));
const versioned = path => {
  if (!firstFrame[path]) throw Error('Missing first-frame file ' + path + ' (run tools/detail/first_frame.py)');
  return path + '?v=' + firstFrame[path].revision;
};
const meshURLs = await Promise.all(['art/3d/', 'art/tsinghua/'].map(async folder => {
  const { geometryRevision } = JSON.parse(await readFile(folder + 'catalog.json', 'utf8'));
  return folder + 'campus.bin.gz' + (geometryRevision ? '?v=' + encodeURIComponent(geometryRevision) : '');
}));
const early = {
  // Meshes, terrain and rasters (`big`, `wide` / `close`) wait for the 3D scripts (index.html).
  big: [meshURLs[1], ...['art/3d/', 'art/tsinghua/'].map(folder => versioned(folder + 'terrain-delta.dat'))],
  all: [
    ...['art/3d/', 'art/tsinghua/'].flatMap(folder => [
      [folder + 'catalog.json', 'no-cache'], folder + 'geography.json',
      folder + 'water-evidence.webp', folder + 'sentinel-scl.png', folder + 'sports-cover.png',
    ]),
    'art/tsinghua/ground-extent.png', ['art/tsinghua/places.json', 'no-cache'], 'art/3d/surfaces.json', 'art/environment/scene.json?v=20261203s',
    'art/environment/water-tiles.json', 'data/heritage-trees.json', 'data/map-names.json', 'data/zhongguancun-avenue.json',
  ],
  wide: [
    versioned('art/3d/campus-first.bin.gz'),
    ...['art/3d/', 'art/tsinghua/'].flatMap(folder => [versioned(folder + 'geography-first.webp'), versioned(folder + 'sinolc-first.webp')]),
    versioned('art/environment/city-first.webp'),
  ],
  close: [
    meshURLs[0],
    ...['art/3d/', 'art/tsinghua/'].flatMap(folder => [folder + 'geography.webp', folder + 'sinolc.webp']),
    'art/environment/city-preview.webp?v=16200',
  ],
};
// The 3D view's own chunks and their static imports, preloaded with the entry so the first frame
// does not wait for app.js to parse before they are requested (index.html modulepreload).
const chunkNames = [...outputs.keys()].filter(name => name.startsWith('chunks' + sep)).map(name => basename(name));
const imports = name => [...outputs.get(join('chunks', name)).toString().matchAll(/(?:from|import)"\.\/([\w-]+\.js)"/g)].map(m => m[1]);
const orbitChunks = new Set(chunkNames.filter(name => /^orbit(?:-view)?-[a-z0-9]{8}\.js$/.test(name)));
if (orbitChunks.size !== 2) throw Error('Expected the orbit and orbit-view chunks, found ' + [...orbitChunks]);
for (const name of orbitChunks) for (const dep of imports(name)) orbitChunks.add(dep);
early.modules = [...orbitChunks].sort().map(name => './app/chunks/' + name);
// The overview geometry workers (src/orbit/orbit-scene.js WORKER), one per campus.
early.worker = (await readFile('src/orbit/orbit-scene.js', 'utf8')).match(/const WORKER='([^']+)'/)[1];
const html = await readFile('index.html', 'utf8');
const earlyList = /const early=\{[^\n]*\};/;
if (!earlyList.test(html)) throw Error('Missing early download list in index.html');
const page = html.replace(earlyList, 'const early=' + JSON.stringify(early) + ';');
if (page !== html) {
  changed.push('index.html');
  if (!check) await writeFile('index.html', page);
}
// Publish content-addressed dependencies before the entry points that import them.
for (const [name, bytes] of [...outputs].sort(([a], [b]) => Number(b.startsWith('chunks')) - Number(a.startsWith('chunks')))) {
  const path = join('app', name);
  const old = await readFile(path).catch(error => {
    if (error.code === 'ENOENT') return null;
    throw error;
  });
  if (old?.equals(bytes)) continue;
  changed.push(path);
  if (check) continue;
  await mkdir(chunks, { recursive: true });
  const temp = join('app', '.' + basename(name) + '.' + randomUUID());
  try {
    await Bun.write(temp, bytes);
    await rename(temp, path);
  } finally {
    await rm(temp, { force: true });
  }
}
if (check && (changed.length || obsolete.length)) {
  console.error('Run bun run build and commit the generated changes:', ...changed, ...obsolete.map(name => join(chunks, name)));
  process.exitCode = 1;
} else if (!check) {
  for (const name of obsolete) await rm(join(chunks, name), { force: true });
}
