import {useLayoutEffect, useRef, useState} from 'preact/hooks';
import {mountGlass} from './liquid-glass.js';
const paths = {
  camera: 'M3 7h9m4 0h5M3 17h3m4 0h11M16 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm-6 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
  orbit: 'm12 2 8.5 5v10L12 22l-8.5-5V7L12 2Zm0 10 8.5-5M12 12 3.5 7M12 12v10',
  pixel: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0Z',
  layers: 'm12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 5 9 5 9-5',
  pin: 'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0ZM14.4 10a2.4 2.4 0 1 1-4.8 0 2.4 2.4 0 1 1 4.8 0Z',
  search: 'M16.5 16.5 21 21M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Z',
  down: 'm6 9 6 6 6-6',
  close: 'm6 6 12 12m0-12L6 18',
  minus: 'M5 12h14',
  plus: 'M5 12h14m-7-7v14',
  'turn-left': 'M4 5v6h6m-6-1a8 8 0 1 1 1 9',
  'turn-right': 'M20 5v6h-6m6-1a8 8 0 1 0-1 9',
  rotate: 'M4 6v5h5m-5-1a8 8 0 1 1 1 9',
  pan: 'M12 3v18M3 12h18m-12-6 3-3 3 3m-6 12 3 3 3-3M6 9l-3 3 3 3m12-6 3 3-3 3',
  fit: 'M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5',
  name: 'M4 5h16v12h-7l-4 4v-4H4zM8 10h8',
  info: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 11v6m0-10v.5',
  copy: 'M9 9h10v11H9zM5 15V4h10',
};
export function Icon({ name }) {
  return (
    <svg
      class="icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
const routes = [
  ['pixel', './pixel.html', '等距模式'],
  ['orbit', './index.html', '3D模式'],
];
function Navigation({ mode }) {
  return (
    <nav aria-label="校园视图" class="view-switch glass">
      {routes.map(([key, url, text]) => (
        <a
          key={key}
          href={mode==='orbit' && key==='pixel'?'./index.html?pixel=1':url}
          id={
            key === 'pixel' && mode === 'orbit'
              ? 'pixel-link'
              : key === 'orbit' && mode === 'pixel'
                ? 'orbit-link'
                : undefined
          }
          draggable={false}
          data-resume={key}
          aria-current={mode === key ? 'page' : undefined}
        >
          <Icon name={key} />
          {text}
        </a>
      ))}
    </nav>
  );
}
function Action({ id, icon, label, controls, pressed }) {
  return (
    <button
      type="button"
      id={id}
      aria-label={label}
      title={label}
      aria-controls={controls}
      aria-expanded={controls ? 'false' : undefined}
      aria-pressed={pressed}
    >
      <Icon name={icon} />
      <span>{label}</span>
    </button>
  );
}
export function Header({ mode }) {
  const header = useRef(null);
  useLayoutEffect(() => mountGlass(header.current.closest('.view-root')), []);
  return (
    <header class="map-header" ref={header}>
      <div class="brand glass">
        <img class="campus-mark" src="./art/brand/cloud-campus.svg" width="36" height="36" alt="" />
        <h1>云上校园</h1>
        <label class="campus-picker">
          <Icon name="pin" />
          <select aria-label="切换校园" id={mode === 'orbit' ? 'campus-view' : 'pixel-campus'}>
            <option value="" hidden>
              校园定位
            </option>
            <option value="pku">北京大学</option>
            <option value="thu">清华大学</option>
            {mode === 'orbit' && <option value="avenue">中关村北大街</option>}
            <option value="all">两校全景</option>
          </select>
          <Icon name="down" />
        </label>
      </div>
      <Navigation mode={mode} />
      <div class="header-actions glass">
        {mode === 'orbit' ? (
          <>
            <Action id="env-button" icon="sun" label="日照与天气" controls="env-panel" />
            <Action id="layers-button" icon="layers" label="图层" controls="map-layers" />
          </>
        ) : (
          <>
            <a
              id="pixel-environment"
              href="./index.html?pixel=1&panel=weather"
              aria-label="日照与天气"
              title="日照与天气"
            >
              <Icon name="sun" />
              <span>日照与天气</span>
            </a>
            <Action id="labels" icon="name" label="地名" pressed="true" />
            <Action id="info" icon="info" label="资料" />
          </>
        )}
      </div>
    </header>
  );
}
export function CameraTools({children}) {
  const button = useRef(null);
  const [open, setOpen] = useState(false);
  useLayoutEffect(() => {
    const toolbar = button.current.closest('.zoom');
    const root = toolbar.closest('.view-root');
    const close = () => setOpen(false);
    const outside = event => { if (!toolbar.contains(event.target)) close(); };
    const escape = event => {
      if (event.key === 'Escape' && button.current.getAttribute('aria-expanded') === 'true') {
        close();
        button.current.focus({preventScroll:true});
      }
    };
    const media = matchMedia('(max-width:730px), (max-height:500px) and (max-width:960px)');
    root.addEventListener('pointerdown', outside);
    root.addEventListener('keydown', escape);
    media.addEventListener('change', close);
    return () => {
      root.removeEventListener('pointerdown', outside);
      root.removeEventListener('keydown', escape);
      media.removeEventListener('change', close);
    };
  }, []);
  return (
    <div id="camera-tools" class="zoom" role="group" aria-label="镜头工具">
      <button ref={button} class="camera-toggle" type="button" aria-label={open ? '收起镜头工具' : '展开镜头工具'}
        aria-controls="camera-actions" aria-expanded={open} onClick={() => setOpen(value => !value)}>
        <Icon name={open ? 'down' : 'camera'} />{!open && <span>镜头</span>}
      </button>
      <div id="camera-actions">{children}</div>
    </div>
  );
}
export function PanelTitle({ title, button, extra }) {
  const close = (e) => {
    const trigger = e.currentTarget.closest('.view-root').querySelector('#' + button);
    trigger.click();
    trigger.focus();
  };
  return (
    <div class="panel-title">
      <button type="button" class="sheet-grip" aria-label="展开面板" aria-expanded="false"><i /></button>
      <h2>{title}</h2>
      {extra}
      <button type="button" aria-label={'关闭' + title} onClick={close}>
        <Icon name="close" />
      </button>
    </div>
  );
}
export function MapFooter({ mode }) {
  return (
    <footer class="map-credit">
      <span class="status">
        <i />
        北京 · 海淀
      </span>
      <span class="hint">
        {mode === 'orbit' ? '拖动平移　/　右键旋转　/　滚轮缩放' : '拖动平移　/　滚轮缩放'}
      </span>
      {mode === 'orbit' && <><a id="atlas-link" href="pixel.html">像素图集</a><span id="raster-credit" hidden /></>}
      <a
        href={mode === 'orbit' ? 'licenses/PKU-3D-DATA.md' : 'https://www.openstreetmap.org/copyright'}
        target="_blank"
        rel="noreferrer"
      >
        {mode === 'orbit' ? 'PKU-3D · ' : ''}© OpenStreetMap<span class="credit-tail"> contributors</span>
      </a>
    </footer>
  );
}
