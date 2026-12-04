// Cache only the offline document. Normal navigation, map data and tiles stay on the network.
const offlineURL = new URL('offline.html', self.registration.scope).href;
const cacheName = 'cloud-campus-offline-v2:' + self.registration.scope;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.add(new Request(offlineURL, {cache:'reload'}))));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await self.registration.navigationPreload?.enable();
    for (const key of await caches.keys()) if (key !== cacheName && key.endsWith(':' + self.registration.scope)) await caches.delete(key);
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
