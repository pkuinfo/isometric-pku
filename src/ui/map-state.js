import {finishLaunch} from './launch.js';

const surface = document.getElementById('map-state');
const app = document.getElementById('app');
const actions = surface.querySelector('.state-actions');
const alternate = actions.querySelector('a');
const heading = surface.querySelector('.state-error h2');
const description = surface.querySelector('.state-error p');
let slowTimer;

function recovery(mode) {
  const usePixel = mode === 'orbit';
  alternate.href = usePixel ? './pixel.html' : './art/detail/preview.webp';
  alternate.textContent = usePixel ? '打开轻量等距地图' : '查看燕园概览图';
}

export function loadingMap(mode) {
  clearTimeout(window.campusBootTimer);
  document.documentElement.classList.remove('boot-slow');
  clearTimeout(slowTimer);
  surface.hidden = false;
  surface.dataset.state = 'loading';
  recovery(mode);
  app.inert = true;
  slowTimer = setTimeout(() => {
    finishLaunch(false);
    surface.dataset.state = 'slow';
    app.inert = true;
  }, 20000);
}

export function mapResult(mode, ready, reason) {
  clearTimeout(slowTimer);
  finishLaunch(ready);
  surface.hidden = ready;
  app.inert = !ready || document.documentElement.classList.contains('first-visit');
  if (ready) return;
  surface.dataset.state = 'error';
  recovery(mode);
  if (!navigator.onLine) {
    heading.textContent = '网络连接已断开';
    description.textContent = '恢复网络连接后，可以在这里重新加载地图。';
  } else if (reason === 'context') {
    heading.textContent = '3D 画面正在恢复';
    description.textContent = '设备的图形资源暂时不足，画面恢复后会自动重绘。也可以重新加载，或改用轻量等距地图。';
  } else if (reason === 'graphics') {
    heading.textContent = '3D 画面暂不可用';
    description.textContent = '浏览器未能提供 3D 图形支持，可以改用轻量等距地图浏览校园。';
  } else {
    heading.textContent = '地图资源加载失败';
    description.textContent = '部分地图文件未能载入。请重新加载，或选择下方的其他浏览方式。';
  }
  heading.focus({preventScroll:true});
}
