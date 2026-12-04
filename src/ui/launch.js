const surface = document.getElementById('campus-launch');
let finished = false;

let current=0;
export function launchProgress(value,label) {
  if(finished || !surface || value<=current)return;
  current=value;
  surface.style.setProperty('--progress',String(value/100));
  surface.querySelector('[role="progressbar"]').setAttribute('aria-valuenow',String(value));
  surface.querySelector('[data-launch-percent]').textContent=value+'%';
  const status=surface.querySelector('[data-launch-status]');
  if(status.textContent!==label)status.textContent=label;
}

export function finishLaunch(ready) {
  if (finished || !surface) return;
  if(ready)launchProgress(100,'地图已就绪');
  finished = true;
  function dismiss() {
    document.getElementById('app').inert = document.getElementById('map-state')?.hidden === false;
    surface.remove();
    document.documentElement.classList.remove('first-visit','launching');
  }
  if (!ready) {
    dismiss();
    return;
  }
  try { sessionStorage.setItem('cloud-campus:visited', '1'); } catch {}
  if (!document.documentElement.classList.contains('first-visit')) {
    surface.dataset.phase='open';
    setTimeout(dismiss,220);
    return;
  }
  const wing = surface.querySelector('.launch-wing');
  const start = getComputedStyle(wing).transform;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  surface.dataset.phase = 'open';
  if (!reduced) {
    wing.animate([{ transform: start }, { transform: 'rotateY(0deg)' }], {
      duration: 610, easing: 'cubic-bezier(.2,.76,.21,1)', fill: 'both',
    });
  }
  const fallback = setTimeout(dismiss, reduced ? 200 : 950);
  surface.addEventListener('animationend', event => {
    if (event.target === surface) {
      clearTimeout(fallback);
      dismiss();
    }
  });
}
