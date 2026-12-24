// Render the pixel map's tiles from the 3D view: headless Chromium on the real GPU opens
// `index.html?pixel=1&bake=1` (the 3D engine locked to the pixel map's projection: azimuth 45°,
// pitch 30°, orthographic, 3 map px per metre) and captures square frames of F×F tiles at the
// bake level. tools/pixel_bake/tiles.py then cuts them into the WebP tile pyramid.
//
//   bun tools/pixel_bake/bake.mjs --campus pku [--level 8] [--frame 4] [--region tx0,ty0,tx1,ty1]
//
// Serve the repository root first (`bun run dev`, or --base http://127.0.0.1:<port>/).
// Frames land in .cache/pixel-bake/<campus>/<level>/<fx>_<fy>.png; existing frames are skipped,
// so an interrupted bake resumes. Run it niced, one Chromium at a time: see docs/architecture.md
// (等距瓦片烘焙).
import {chromium} from 'playwright-core';
import {mkdir, readFile, stat, writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {tilesFor} from './tiles.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const args = Object.fromEntries(process.argv.slice(2).join(' ').split('--').filter(Boolean).map(a => {
  const [k, ...v] = a.trim().split(/\s+/);
  return [k, v.join(' ') || true];
}));
const campus = args.campus || 'pku';
const level = Number(args.level || (campus === 'pku' ? 8 : 4));
const F = Number(args.frame || 4), SIDE = 512, W = F * SIDE;
const base = (args.base || 'http://127.0.0.1:8764/').replace(/\/?$/, '/');
// Early-autumn morning, clear sky (the Sentinel-2 scene's date): full green canopy, the sun in the
// south-east, so shadows fall away from the viewer (the camera looks north-west) and the
// facades facing it are lit.
const environment = args.env || 'date=2026-09-23&time=10:00&weather=clear&cloud=0';
const out = root + '.cache/pixel-bake/' + campus + '/' + level + '/';
await mkdir(out, {recursive: true});

const scene = JSON.parse((await readFile(root + 'art/scene.js', 'utf8')).split('=').slice(1).join('=').trim().replace(/;$/, ''));
const [ox, oy] = scene.screenOrigin;
// Map px (the pixel map's level-1 frame) → ground point (y = 0) under it.
const ground = (px, py) => {
  const u = (px - ox) / (3 * Math.SQRT1_2), v = (py - oy) / (3 * Math.SQRT1_2 / 2);
  return [(u + v) / 2, (v - u) / 2];
};

// Every frame that covers a listed tile at any level of this campus's pyramid.
const levels = await tilesFor(root, campus);
const frames = new Map();
for (const [l, tiles] of levels) {
  if (l > level) continue;
  const k = level / l;
  for (const [tx, ty] of tiles) {
    for (let y = Math.floor(ty * k / F); y <= Math.floor(((ty + 1) * k - 1) / F); y++)
      for (let x = Math.floor(tx * k / F); x <= Math.floor(((tx + 1) * k - 1) / F); x++) frames.set(x + '_' + y, [x, y]);
  }
}
let todo = [...frames.values()].sort((a, b) => a[1] - b[1] || a[0] - b[0]);
if (args.region) {
  const [x0, y0, x1, y1] = String(args.region).split(',').map(Number);
  todo = todo.filter(([x, y]) => x * F + F > x0 && x * F <= x1 && y * F + F > y0 && y * F <= y1);
}
const missing = [];
for (const f of todo) { try { await stat(out + f.join('_') + '.png'); } catch { missing.push(f); } }
console.log(`${campus} level ${level}: ${frames.size} frames of ${F}×${F} tiles, ${todo.length} selected, ${missing.length} to render`);
if (!missing.length) process.exit(0);

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || '/usr/bin/chromium', headless: true,
  // Headless Chromium falls back to SwiftShader unless ANGLE is pointed at desktop GL.
  args: ['--no-sandbox', '--ignore-gpu-blocklist', '--hide-scrollbars', '--use-angle=' + (args.angle || 'gl')],
});
const page = await browser.newPage({viewport: {width: W, height: W}, deviceScaleFactor: 1});
const errors = [];
page.on('console', m => { if (m.type() === 'error') errors.push(m.text().slice(0, 300)); });
page.on('pageerror', e => errors.push(String(e).slice(0, 300)));
// Idle = no request in flight and no frame drawn for a while (models decode in a worker, then draw).
let inflight = 0, lastActivity = Date.now();
page.on('request', () => { inflight++; lastActivity = Date.now(); });
for (const e of ['requestfinished', 'requestfailed']) page.on(e, () => { inflight--; lastActivity = Date.now(); });
await page.addInitScript(() => {
  window.__drawn = 0;
  const raf = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = cb => raf(t => { cb(t); window.__drawn++; });
});
const [x0, z0] = ground((missing[0][0] + .5) * W / level, (missing[0][1] + .5) * W / level);
const extent = W / (3 * level);
await page.goto(`${base}index.html?pixel=1&bake=1#${environment}&quality=high&detail=full&debug=1&at=${x0.toFixed(2)},0,${z0.toFixed(2)}&orbit=45,30,${extent}`, {timeout: 120000});
// Only the map: no header, labels, sky wash or credits; the view fills the frame exactly.
await page.addStyleTag({content: `.view-root #view{position:fixed!important;inset:0!important;width:${W}px!important;height:${W}px!important}
  body *{visibility:hidden!important} #orbit-canvas{visibility:visible!important}`});
await page.waitForFunction(() => window.__bake?.ready(), null, {timeout: 180000, polling: 500});

// Still building: a landmark in view that is queued, painting, cross-fading or not shown yet, or
// catalog models still streaming in. Landmark builds and painting run in idle slices that draw
// nothing until they swap in, so a quiet canvas alone let frames capture the voxel stand-ins
// (化学北楼 and 华表 were missing from the first 2026-12-17 bake).
const building = () => page.evaluate(() => {
  const iso = window.__iso;
  if (!iso) return false;
  if (iso.landmarks.state().some(e => e.queued || e.painting || e.fade || e.shown === null || e.shown !== e.target)) return true;
  return [iso.architecture, iso.thuArchitecture].some(a => {
    const s = a?.streaming?.();
    return s && (s.pending.length > 0 || s.atlas !== 'full');
  });
});
async function settle(quiet = 1500, limit = 90000) {
  const start = Date.now();
  let drawn = await page.evaluate(() => window.__drawn), quietSince = Date.now();
  while (Date.now() - start < limit) {
    await page.waitForTimeout(250);
    const now = await page.evaluate(() => window.__drawn);
    if (now !== drawn || inflight > 0 || await building()) { drawn = now; quietSince = Date.now(); }
    if (Date.now() - Math.max(quietSince, lastActivity) >= quiet) return true;
  }
  return false;
}
const started = Date.now();
let done = 0;
// A long bake restarts the browser every --limit frames (cached models add up); run it again
// until it reports nothing left to render.
const limit = Number(args.limit || Infinity);
for (const [fx, fy] of missing.slice(0, limit)) {
  // Frame centre in map px, then the ground point under it.
  const [x, z] = ground((fx + .5) * F * SIDE / level, (fy + .5) * F * SIDE / level);
  await page.evaluate(([x, z, e]) => window.__bake.look(x, z, e), [x, z, extent]);
  const settled = await settle();
  const png = await page.screenshot({clip: {x: 0, y: 0, width: W, height: W}});
  // A lost WebGL context leaves a blank canvas, and later the page reloads itself: never keep that
  // frame. Exit code 3: run the bake again, it goes on from here.
  if (!await page.evaluate(() => Boolean(window.__bake?.ready())).catch(() => false)) {
    console.log(`${fx}_${fy} dropped: the 3D view lost its context`);
    await browser.close();
    process.exit(3);
  }
  await writeFile(out + fx + '_' + fy + '.png', png);
  done++;
  const per = (Date.now() - started) / done / 1000;
  console.log(`${fx}_${fy} ${settled ? '' : '(timed out waiting for idle) '}${done}/${Math.min(limit, missing.length)} of ${missing.length}, ${per.toFixed(1)} s/frame, ` +
    `~${Math.round(per * (Math.min(limit, missing.length) - done) / 60)} min left, heap ${await page.evaluate(() => Math.round((performance.memory?.usedJSHeapSize || 0) / 1048576))} MB`);
}
if (errors.length) console.log('console errors:\n' + errors.join('\n'));
await browser.close();
