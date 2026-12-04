import { mkdir, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises';
import { basename, join, normalize } from 'node:path';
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
const meshURLs = await Promise.all(['art/3d/', 'art/tsinghua/'].map(async folder => {
  const { geometryRevision } = JSON.parse(await readFile(folder + 'catalog.json', 'utf8'));
  return folder + 'campus.bin.gz' + (geometryRevision ? '?v=' + encodeURIComponent(geometryRevision) : '');
}));
const earlyFetches = [
  ...meshURLs,
  ...['art/3d/', 'art/tsinghua/'].flatMap(folder => [
    [folder + 'catalog.json', 'no-cache'], folder + 'terrain.dat', folder + 'geography.json',
    folder + 'geography.webp', folder + 'sinolc.webp',
  ]),
  'art/environment/city-preview.webp?v=16200',
];
const html = await readFile('index.html', 'utf8');
const earlyList = /const earlyFetches=\[[^\n]*\];/;
if (!earlyList.test(html)) throw Error('Missing early download list in index.html');
const page = html.replace(earlyList, 'const earlyFetches=' + JSON.stringify(earlyFetches) + ';');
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
