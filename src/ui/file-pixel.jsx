// Classic-script entry for opening the published pixel map directly from disk.
import { render } from 'preact';
import { PixelView } from './pixel-view.jsx';
import { mountPixel } from '../pixel/map.js';
import { mapData } from './resources.js';
import { launchProgress } from './launch.js';
import { loadingMap, mapResult } from './map-state.js';
const root = document.getElementById('app');
root.className = 'view-root pixel-root';
loadingMap('pixel');
render(<PixelView />, root);
mapData(true,fraction=>launchProgress(Math.round(5+fraction*60),'正在读取地点索引'))
  .then(() => {
    mountPixel(root, undefined, launchProgress).resume(true);
    root.addEventListener('click', (event) => {
      const a = event.target.closest('a[href]');
      if (!a) return;
      const url = new URL(a.href);
      if (url.protocol !== 'file:' || !/index\.html$/.test(url.pathname)) return;
      event.preventDefault();
      location.href = 'http://127.0.0.1:8764/' + url.pathname.split('/').pop() + url.search + url.hash;
    });
  })
  .catch(() => {
    mapResult('pixel', false);
  });
