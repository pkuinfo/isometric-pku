import { render } from 'preact';
import { useLayoutEffect, useRef } from 'preact/hooks';
import { glideNavigation } from './liquid-glass.js';
import { launchProgress } from './launch.js';
import { loadingMap, mapResult } from './map-state.js';
import { mapData } from './resources.js';

const base = new URL('./', location.href);
const paths = new Map([
  ['', 'orbit'],
  ['index.html', 'orbit'],
  ['pixel.html', 'pixel'],
]);
function routeOf(url) {
  if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) return;
  return paths.get(url.pathname.slice(base.pathname.length));
}
const titles = { orbit: '3D模式', pixel: '等距模式' };
const views = {
  orbit: () => import('./orbit-view.jsx'),
  pixel: () => import('./pixel-view.jsx'),
};

function App() {
  const outlet = useRef(null);
  useLayoutEffect(() => {
    // Each scene owns its canvas and interaction state. Only the active root is in the document.
    const slots = new Map();
    let current = null,
      serial = 0;
    function remember(flush) {
      if (!current) return;
      if (flush) current.engine?.flush?.();
      if (flush) current.url = new URL(location.href);
      current.engine?.suspend?.();
    }
    async function show(url, keyboard = false) {
      const mode = routeOf(url);
      if (!mode) return;
      let slot = slots.get(mode);
      if (!slot) {
        slot = { mode, node: document.createElement('div'), engine: null, url, initialized: false };
        slot.node.className = 'view-root ' + mode + '-root';
        slots.set(mode, slot);
      }
      const linked = !slot.initialized || slot.url.href !== url.href;
      const switched = current !== slot;
      const previousSegment = current?.node.querySelector('nav [aria-current=page]')?.dataset.resume;
      slot.url = url;
      current = slot;
      const generation = ++serial;
      if (switched) outlet.current.replaceChildren(slot.node);
      document.title = '云上校园 · ' + titles[mode];
      if (slot.firstFrame === undefined) loadingMap(mode);
      else mapResult(mode, slot.firstFrame, slot.failure);
      const progress=(value,label)=>{if(current===slot)launchProgress(value,label);};
      progress(5,'正在载入地图');
      try {
        const [module, engine] = await Promise.all([
          views[mode](),
          mode === 'orbit' ? import('../orbit/orbit.js') : import('../pixel/map.js'),
          mapData(mode === 'pixel',fraction=>progress(Math.round(5+fraction*20),'正在读取地点索引')),
        ]);
        if (generation !== serial) return;
        progress(mode==='pixel'?65:30,mode==='pixel'?'正在准备等距底图':'正在读取两校地图');
        slot.component = module.OrbitView || module.PixelView;
        const View = slot.component;
        if (!slot.starting) {
          render(<View />, slot.node);
          slot.starting = Promise.resolve(
            (engine.mountOrbit || engine.mountPixel)(slot.node, () => {
              if (current === slot) slot.url = new URL(location.href);
            }, (ready, reason) => {
              slot.firstFrame = ready;
              slot.failure = reason;
              if (current === slot) mapResult(mode, ready, reason);
            }, progress),
          );
        }
        slot.engine = await slot.starting;
        if (generation !== serial) return;
        slot.engine.resume(linked);
        if (switched) glideNavigation(slot.node.querySelector('nav'), previousSegment);
        slot.initialized = true;
        if (keyboard && switched && document.activeElement === document.body)
          slot.node.querySelector('nav [aria-current=page]')?.focus({ preventScroll: true });
      } catch (error) {
        if (generation !== serial) return;
        console.error(error);
        slot.firstFrame = false;
        slot.failure = error?.code;
        mapResult(mode, false, slot.failure);
      }
    }
    function click(e) {
      const a = e.target.closest?.('a[href]');
      if (
        !a ||
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey ||
        a.hasAttribute('download') ||
        (a.target && a.target !== '_self')
      )
        return;
      // Refresh camera/time links even when clicked before the debounced URL write.
      if (a.dataset.resume && current?.mode === 'orbit') current.engine?.flush?.();
      let url = new URL(a.href);
      const mode = routeOf(url);
      if (!mode) return;
      e.preventDefault();
      if (a.dataset.resume && a.getAttribute('aria-current') === 'page') return;
      const previous = slots.get(mode);
      if (a.dataset.resume && previous && !a.hasAttribute('data-camera-link') &&
          previous.url.searchParams.get('pixel') === url.searchParams.get('pixel'))
        url = new URL(previous.url);
      remember(true);
      if (url.href !== location.href) history.pushState(null, '', url);
      show(url, e.detail === 0);
    }
    let lastTraversal = '';
    function traversal() {
      if (location.href === lastTraversal) return;
      lastTraversal = location.href;
      queueMicrotask(() => {
        lastTraversal = '';
      });
      remember(false);
      show(new URL(location.href));
    }
    document.addEventListener('click', click);
    window.addEventListener('popstate', traversal);
    // Native hash edits also fire popstate in current browsers. Ignore the subsequent duplicate event.
    function hash() {
      if (current?.url.href !== location.href) traversal();
    }
    window.addEventListener('hashchange', hash);
    const initial = new URL(location.href);
    if (routeOf(initial) === 'orbit' && new URLSearchParams(initial.hash.slice(1)).get('view') === 'human') {
      initial.pathname = new URL('pixel.html', base).pathname;
      history.replaceState(null, '', initial);
    }
    show(initial);
    return () => {
      document.removeEventListener('click', click);
      window.removeEventListener('popstate', traversal);
      window.removeEventListener('hashchange', hash);
    };
  }, []);
  return <div class="route-outlet" ref={outlet} />;
}
render(<App />, document.getElementById('app'));
