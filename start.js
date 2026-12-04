// Both HTML routes can start directly, including the classic bundle on disk.
(() => {
  // A page that loaded resets the offline page's retry back-off.
  try { sessionStorage.removeItem('cloud-campus-retries'); } catch {}
  if (location.protocol === 'file:' && location.pathname.endsWith('/index.html')) {
    location.replace('pixel.html' + location.search + location.hash);
    return;
  }
  const app = document.getElementById('app');
  app.inert = document.documentElement.classList.contains('first-visit');
  const entry = document.createElement('script');
  if (location.protocol === 'file:') {
    entry.src = './app/file-pixel.js';
  } else {
    entry.type = 'module';
    entry.src = './app/app.js?v=recovery1';
  }
  entry.onerror = () => document.documentElement.classList.add('boot-failed');
  document.body.append(entry);
})();

if (location.protocol !== 'file:' && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./map-worker.js').catch(() => {});
  }, {once:true});
}
