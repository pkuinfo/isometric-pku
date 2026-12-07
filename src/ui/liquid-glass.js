import {compactSheet,mountCompactSheet} from './compact-sheet.js';
import {quality,onQualityChange} from '../orbit/orbit-quality.js';
// The backdrop is the live map. This normal map describes only the curved lip of the glass.
const svgNS = 'http://www.w3.org/2000/svg';
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
let nextLens = 0;

const edgeMaps = new Map();
function edgeMap(width, height, radius) {
  const key = width + 'x' + height + 'r' + Math.round(radius);
  const cached = edgeMaps.get(key);
  if (cached) return cached;
  const scale = Math.min(1, 340 / Math.max(width, height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(width * scale));
  canvas.height = Math.max(1, Math.round(height * scale));
  const ctx = canvas.getContext('2d');
  const pixels = ctx.createImageData(canvas.width, canvas.height);
  const lip = Math.min(13, radius * .7);
  for (let y = 0; y < canvas.height; y++) {
    for (let x = 0; x < canvas.width; x++) {
      const px = (x + .5) / canvas.width * width - width / 2;
      const py = (y + .5) / canvas.height * height - height / 2;
      const dx = Math.max(0, Math.abs(px) - width / 2 + radius);
      const dy = Math.max(0, Math.abs(py) - height / 2 + radius);
      const distance = Math.hypot(dx, dy);
      const depth = radius - distance;
      const bend = distance && depth >= 0 && depth < lip
        ? (1 - depth / lip) ** 1.35 / distance : 0;
      const i = (y * canvas.width + x) * 4;
      pixels.data[i] = 128 - 126 * dx * Math.sign(px) * bend;
      pixels.data[i + 1] = 128 - 126 * dy * Math.sign(py) * bend;
      pixels.data[i + 2] = 128;
      pixels.data[i + 3] = 255;
    }
  }
  ctx.putImageData(pixels, 0, 0);
  const url = canvas.toDataURL();
  if (edgeMaps.size > 24) edgeMaps.clear();
  edgeMaps.set(key, url);
  return url;
}

function svgElement(name, attrs = {}) {
  const node = document.createElementNS(svgNS, name);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  return node;
}

// A segmented control can be tapped or scrubbed. Native links and buttons still own activation.
function scrubSegments(group) {
  let start, dragging = false, blockClick = false;
  function down(e) {
    if (!e.isPrimary || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    blockClick = false;
    start = {x:e.clientX, id:e.pointerId};
  }
  function fraction(x) {
    const rect = group.getBoundingClientRect();
    return Math.max(0, Math.min(1, (x - rect.left - rect.width / 4) / (rect.width / 2)));
  }
  function move(e) {
    if (!start || e.pointerId !== start.id) return;
    if (!dragging && Math.abs(e.clientX - start.x) < 5) return;
    if (!dragging) { dragging = true; group.setPointerCapture(e.pointerId); }
    const t = fraction(e.clientX);
    group.style.setProperty('--scrub-offset', (100*t)+'%');
    group.style.setProperty('--scrub-width', String(1 + .11*Math.sin(Math.PI*t)));
    group.setAttribute('data-scrubbing','');
  }
  function finish(e) {
    if (!start || e.pointerId !== start.id) return;
    const select = dragging && e.type === 'pointerup';
    blockClick = dragging;
    start = null; dragging = false;
    group.removeAttribute('data-scrubbing');
    if (group.hasPointerCapture(e.pointerId)) group.releasePointerCapture(e.pointerId);
    if (select) group.querySelectorAll('a,button')[Math.round(fraction(e.clientX))]?.click();
  }
  function leave() { if (!dragging) start = null; }
  function click(e) {
    if (blockClick && e.isTrusted && e.detail) {
      e.preventDefault(); e.stopImmediatePropagation(); blockClick = false;
    }
  }
  const events = {pointerdown:down,pointermove:move,pointerup:finish,pointercancel:finish,
    lostpointercapture:finish,pointerleave:leave};
  for (const [type, listener] of Object.entries(events)) group.addEventListener(type,listener);
  group.addEventListener('click',click,true);
  return () => {
    for (const [type, listener] of Object.entries(events)) group.removeEventListener(type,listener);
    group.removeEventListener('click',click,true);
  };
}

export function mountGlass(root) {
  const segmentCleanups = [...root.querySelectorAll('.view-switch,.drag-mode')].map(scrubSegments);
  const sheetCleanups=[...root.querySelectorAll('#map-layers,#env-panel')].map(mountCompactSheet);
  const surfaces = [...root.querySelectorAll('.glass,.location,.zoom,.orientation,.compass,#map-layers,#env-panel')];
  const svg = svgElement('svg', {width: 0, height: 0, 'aria-hidden': 'true'});
  svg.style.position = 'absolute';
  const defs = svgElement('defs');
  svg.append(defs);
  root.append(svg);
  function dismissWithEscape(e) {
    if(e.key!=='Escape' || e.defaultPrevented || root.querySelector(':popover-open'))return;
    const trigger=root.querySelector('.header-actions [aria-controls][aria-expanded=true]');
    if(trigger){trigger.click();trigger.focus({preventScroll:true});}
  }
  root.addEventListener('keydown',dismissWithEscape);
  const lenses = new Map();
  // Building a lens map paints a canvas and encodes it (toDataURL), several ms each. The chrome
  // resizes continuously while it steps aside during a drag, so maps are rebuilt only while the
  // lens is shown and the map is not being dragged; a size missed meanwhile is caught up after.
  let lensShown = false;
  function fitLens(surface) {
    const lens = lenses.get(surface);
    if (!lens) return;
    const w = surface.offsetWidth, h = surface.offsetHeight;
    if (!w || !h || (lens.w === w && lens.h === h)) return;
    if (!lensShown || 'interacting' in root.dataset) { lens.stale = true; return; }
    const radius = Math.min(w / 2, h / 2, parseFloat(getComputedStyle(surface).borderTopLeftRadius));
    lens.image.setAttribute('href', edgeMap(w, h, radius));
    lens.w = w; lens.h = h; lens.stale = false;
  }
  function fitStaleLenses() { for (const [surface, lens] of lenses) if (lens.stale) fitLens(surface); }
  const resize = new ResizeObserver(entries => { for (const {target} of entries) fitLens(target); });
  // The lens (SVG displacement inside backdrop-filter) is the costliest part of the
  // material: the compositor re-samples the live map under every surface. Only the
  // high tier pays for it; medium keeps the blur, low gets a dense tint and no sampling.
  const canRefract = window.chrome && CSS.supports('backdrop-filter', 'url(#lens)');
  for (const surface of surfaces) surface.classList.add('liquid-surface');
  function applyTier(tier) {
    // Unchanged on a lean toggle: rewriting it would restyle every glass surface mid-drag.
    if (document.documentElement.dataset.quality !== tier) document.documentElement.dataset.quality = tier;
    const lensOn = canRefract && tier === 'high';
    lensShown = lensOn;
    for (const surface of surfaces) {
      let lens = lenses.get(surface);
      if (lensOn && !lens) {
        const id = 'map-lens-' + ++nextLens;
        const filter = svgElement('filter', {id, x:'0%', y:'0%', width:'100%', height:'100%',
          'color-interpolation-filters':'sRGB'});
        const image = svgElement('feImage', {x:'0%', y:'0%', width:'100%', height:'100%', preserveAspectRatio:'none', result:'lip'});
        filter.append(image, svgElement('feDisplacementMap', {in:'SourceGraphic', in2:'lip',
          xChannelSelector:'R', yChannelSelector:'G', scale:26}));
        defs.append(filter);
        lens = {image, filter, id};
        lenses.set(surface, lens);
        resize.observe(surface);
      }
      if (!lens) continue;
      if (lensOn) surface.style.setProperty('--lens', 'url("#' + lens.id + '")');
      else surface.style.removeProperty('--lens');
    }
    if (lensOn) fitStaleLenses();
  }
  applyTier(quality.tier);
  // Tier changes (WebGL context-loss recovery) arrive inside a render: restyling every glass
  // surface there made that frame a 60–90 ms task on phones. Apply them in a task of their own
  // and settle the style there (the read below), so the next frame only draws.
  let tierTimer = 0;
  let appliedTier = quality.tier;
  const stopQuality = onQualityChange(tier => {
    // The lean switch (same tier) changes nothing here; the forced style read below would then
    // only cost a 40-60 ms recalc in the middle of a drag.
    if (tier === appliedTier) return;
    appliedTier = tier;
    clearTimeout(tierTimer);
    tierTimer = setTimeout(() => { applyTier(tier); void document.documentElement.offsetHeight; });
  });
  // Chrome steps aside while the map itself is being dragged or wheeled.
  let interacting = 0;
  function interactionStart(e) {
    if (e.target.closest?.('.liquid-surface,[popover],dialog,.place-results')) return;
    if (e.type === 'pointerdown' && !e.isPrimary) return;
    root.dataset.interacting = '';
    clearTimeout(interacting);
    if (e.type === 'wheel') interacting = setTimeout(interactionEnd, 650);
  }
  function interactionEnd() { clearTimeout(interacting); interacting = setTimeout(() => { delete root.dataset.interacting; setTimeout(fitStaleLenses, 260); }, 420); }
  root.addEventListener('pointerdown', interactionStart, {passive:true});
  root.addEventListener('wheel', interactionStart, {passive:true});
  root.addEventListener('pointerup', interactionEnd, {passive:true});
  root.addEventListener('pointercancel', interactionEnd, {passive:true});
  // Press glow: the material lights from under the fingertip.
  function press(e) {
    const target = e.target.closest?.('.liquid-surface');
    if (!target || reducedMotion()) return;
    const rect = target.getBoundingClientRect();
    target.style.setProperty('--glint-x', (e.clientX - rect.left) + 'px');
    target.style.setProperty('--glint-y', (e.clientY - rect.top) + 'px');
    target.setAttribute('data-pressed', '');
  }
  function release() { for (const s of root.querySelectorAll('.liquid-surface[data-pressed]')) s.removeAttribute('data-pressed'); }
  root.addEventListener('pointerdown', press, {passive:true});
  root.addEventListener('pointerup', release, {passive:true});
  root.addEventListener('pointercancel', release, {passive:true});
  let hovered, point, frame = 0;
  function track(event) {
    const target = event.target.closest?.('.liquid-surface');
    if (target !== hovered) hovered?.removeAttribute('data-lit');
    hovered = target;
    if (!target || reducedMotion()) return;
    point = event;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (!hovered) return;
      const rect = hovered.getBoundingClientRect();
      hovered.style.setProperty('--glint-x', (point.clientX - rect.left) + 'px');
      hovered.style.setProperty('--glint-y', (point.clientY - rect.top) + 'px');
      hovered.setAttribute('data-lit','');
    });
  }
  function clear() { hovered?.removeAttribute('data-lit'); hovered = null; }
  root.addEventListener('pointermove', track, {passive:true});
  root.addEventListener('pointerdown', track, {passive:true});
  root.addEventListener('pointerleave', clear);
  root.addEventListener('pointerup', releaseTouch);
  root.addEventListener('pointercancel', clear);
  function releaseTouch(e) { if (e.pointerType !== 'mouse') clear(); }
  return () => {
    stopQuality(); clearTimeout(tierTimer); clearTimeout(interacting); delete root.dataset.interacting;
    root.removeEventListener('pointerdown', interactionStart); root.removeEventListener('wheel', interactionStart);
    root.removeEventListener('pointerup', interactionEnd); root.removeEventListener('pointercancel', interactionEnd);
    root.removeEventListener('pointerdown', press); root.removeEventListener('pointerup', release); root.removeEventListener('pointercancel', release);
    sheetCleanups.forEach(cleanup=>cleanup());
    segmentCleanups.forEach(cleanup => cleanup());
    root.removeEventListener('keydown',dismissWithEscape);
    resize.disconnect(); cancelAnimationFrame(frame); svg.remove();
    root.removeEventListener('pointermove', track); root.removeEventListener('pointerdown', track);
    root.removeEventListener('pointerup', releaseTouch); root.removeEventListener('pointercancel', clear);
    root.removeEventListener('pointerleave', clear);
  };
}

// One reversible timeline links the control and its popover, including rapid repeat taps.
const transitions = new WeakMap();
export function showGlassPanel(panel, button, open) {
  const wasOpen = button.getAttribute('aria-expanded') === 'true';
  if (open) {
    const root = panel.closest('.view-root');
    const other = root.querySelector('.header-actions [aria-controls][aria-expanded=true]');
    if (other && other !== button) showGlassPanel(root.querySelector('#'+other.getAttribute('aria-controls')), other, false);
  }
  button.setAttribute('aria-expanded', String(open));
  if(!open)panel.querySelectorAll('[popover]:popover-open').forEach(sheet=>sheet.hidePopover());
  panel.inert = !open;
  const sheet=compactSheet(panel);
  if(sheet){if(open!==wasOpen || open===panel.hidden)sheet.show(open);return;}
  const playing = transitions.get(panel);
  if (reducedMotion() || !panel.isConnected) {
    playing?.cancel(); transitions.delete(panel); panel.hidden = !open; return;
  }
  if (playing) {
    if (open !== wasOpen) playing.reverse();
    return;
  }
  if (open === !panel.hidden) return;
  panel.hidden = false;
  const from = button.getBoundingClientRect(), to = panel.getBoundingClientRect();
  const dx = from.left - to.left, dy = from.top - to.top;
  const folded = 'translate('+dx+'px,'+dy+'px) scale('+from.width/to.width+','+from.height/to.height+')';
  const anim = panel.animate([
    {transform:folded, opacity:.25, borderRadius:'40px', easing:'cubic-bezier(.20,.75,.25,1)'},
    {transform:'translate(0,1px) scale(1.004,1.008)', opacity:1, offset:.78},
    {transform:'none', opacity:1},
  ], {duration:300, fill:'both', direction:'normal'});
  transitions.set(panel, anim);
  if (!open) { anim.currentTime = 300; anim.reverse(); }
  anim.onfinish = () => {
    panel.hidden = button.getAttribute('aria-expanded') !== 'true';
    transitions.delete(panel); anim.cancel();
  };
}

export function glideNavigation(nav, previous) {
  const active = nav?.querySelector('[aria-current=page]')?.dataset.resume;
  if (!previous || !active || previous === active || reducedMotion()) return;
  const x = key => key === 'orbit' ? 'translateX(calc(100% + var(--segment-gap)))' : 'translateX(0)';
  nav.animate([{transform:x(previous)}, {transform:x(active)}], {
    pseudoElement:'::before', duration:370, easing:'cubic-bezier(.18,.9,.22,1.08)',
  });
}
