// The offline document, plus a cache-first copy of content-addressed files for repeat visits:
// hashed bundle chunks, the versioned vendor script and `/art/…?v=<16 hex>` map data (immutable;
// the URL changes when the file does). Everything else (pages, entry scripts, catalogs and
// unversioned data) stays on the network and the HTTP cache.
const offlineURL = new URL('offline.html', self.registration.scope).href;
const cacheName = 'cloud-campus-offline-v2:' + self.registration.scope;
const assetCache = 'cloud-campus-assets-v1:' + self.registration.scope;
const ASSET_LIMIT = 900;   // entries (detail models are ~20–60 kB each); oldest leave first
const scopePath = new URL(self.registration.scope).pathname;
function immutable(url) {
  if (url.origin !== self.location.origin || !url.pathname.startsWith(scopePath)) return false;
  const path = url.pathname.slice(scopePath.length);
  if (/^app\/chunks\/[\w-]+\.js$/.test(path) || /^vendor\/three-[\d.]+\.module\.js$/.test(path)) return url.search === '';
  return path.startsWith('art/') && /^\?v=[0-9a-f]{16}(?:&|$)/.test(url.search);
}
let trimming = null;
function trim() {
  trimming ??= (async () => {
    const cache = await caches.open(assetCache), keys = await cache.keys();
    for (const key of keys.slice(0, Math.max(0, keys.length - ASSET_LIMIT))) await cache.delete(key);
  })().catch(() => {}).finally(() => { trimming = null; });
}
async function cached(event) {
  const cache = await caches.open(assetCache);
  // A retry after a truncated transfer asks for a fresh copy (cache: 'reload'): skip the stored one.
  const hit = ['reload', 'no-cache', 'no-store'].includes(event.request.cache) ? null : await cache.match(event.request);
  if (hit) return hit;
  const response = await fetch(event.request);
  if (response.status === 200 && response.type === 'basic') {
    event.waitUntil(cache.put(event.request, response.clone()).then(trim).catch(() => {}));
  }
  return response;
}

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.add(new Request(offlineURL, {cache:'reload'}))));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await self.registration.navigationPreload?.enable();
    for (const key of await caches.keys()) if (key !== cacheName && key !== assetCache && key.endsWith(':' + self.registration.scope)) await caches.delete(key);
    await self.clients.claim();
  })());
});

// A dropped connection on the way to the server often succeeds on the next attempt, so a
// navigation is retried twice before the offline page is shown.
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
async function navigate(event) {
  try {
    const preloaded = await event.preloadResponse;
    if (preloaded) return preloaded;
  } catch {}
  for (let attempt = 0; ; attempt++) {
    try {
      return await fetch(event.request);
    } catch (error) {
      if (attempt >= 2) throw error;
      await pause(600 * (attempt + 1));
    }
  }
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method === 'GET' && request.mode !== 'navigate' && !request.headers?.has('range') && immutable(new URL(request.url))) {
    event.respondWith(cached(event).catch(() => fetch(request)));
    return;
  }
  if (request.mode !== 'navigate' || request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !/\/(?:[^/.]*|[^/]+\.html)$/.test(url.pathname)) return;
  event.respondWith((async () => {
    try {
      return await navigate(event);
    } catch {
      const cache = await caches.open(cacheName);
      return await cache.match(offlineURL) || Response.error();
    }
  })());
});
