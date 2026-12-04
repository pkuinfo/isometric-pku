import {weatherTypes} from '../shared/weather.js';
// Paint each transparent tile once. Only its compositor transform moves during precipitation.
function particleTile(size, near, kind, density, dark) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size * 2;
  const ctx = canvas.getContext('2d');
  if (!ctx) return 'none';
  ctx.scale(2, 2);
  ctx.lineCap = 'round';
  const rain = kind === 'rain' || kind === 'mixed' || kind === 'hail';
  const areaPerParticle = rain ? (near ? 14800 : 10500) : (near ? 22500 : 16500);
  const count = Math.round(size * size * density / areaPerParticle);
  // Jittered cells keep gaps between particles and avoid noticeable clusters in the repeating tile.
  const cols = Math.ceil(Math.sqrt(count)), rows = Math.ceil(count / cols);
  for (let i = 0; i < count; i++) {
    const x = (i % cols + .09 + Math.random() * .82) * size / cols;
    const y = (Math.floor(i / cols) + .12 + Math.random() * .70) * size / rows;
    const strength = .65 + Math.random() * .35;
    ctx.globalAlpha = strength;
    ctx.beginPath();
    if (kind === 'rain' || (rain && i % 3 !== 0)) {
      const length = (near ? 10 : 5) * strength;
      ctx.moveTo(x, y); ctx.lineTo(x + length * .16, y + length);
      ctx.lineWidth = near ? 1.2 : .85;
      ctx.strokeStyle = near ? '#e4eff8ae' : dark ? '#b7d2e764' : '#b4cfdc83';
      ctx.stroke();
    } else {
      ctx.arc(x, y, (kind === 'grains' || kind === 'hail' ? 1.1 : near ? 1.9 : 1.25) * strength, 0, 2 * Math.PI);
      ctx.fillStyle = near ? '#fffef0ec' : '#dfecf5bb';
      ctx.fill();
    }
  }
  return 'url(' + canvas.toDataURL() + ')';
}

export function createAtmosphere(view, precipitation) {
  const sky = view.querySelector('.sky-wash');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const tiles = new Map();
  let weather = 'clear', paused = false, dark = false, physical = true;

  function sync() {
    const {particles,rain,snow} = weatherTypes[weather];
    const on = physical && !paused && !document.hidden && !motion.matches &&
      particles && view.isConnected;
    if (on) {
      const key = weather + (dark ? '-night' : '');
      if (precipitation.dataset.tile !== key) {
        if (!tiles.has(key)) tiles.set(key, [331, 463].map((size, i) =>
          particleTile(size, i === 1, particles, .45 + 3.6*Math.max(rain*rain,snow*snow), dark)));
        const [far, near] = tiles.get(key);
        precipitation.style.setProperty('--far-particles', far);
        precipitation.style.setProperty('--near-particles', near);
        precipitation.dataset.tile = key;
        precipitation.dataset.weather = ['rain','hail'].includes(particles) ? 'rain' : 'snow';
        precipitation.dataset.heavy = String(snow>.8);
      }
    }
    precipitation.hidden = !on;
  }
  document.addEventListener('visibilitychange', sync);
  motion.addEventListener('change', sync);
  return {
    update(condition, sunlight, altitude, enabled) {
      weather = condition;
      dark = sunlight < .35;
      physical = enabled;
      sky.hidden = !enabled;
      const profile=weatherTypes[condition];
      sky.dataset.tone = dark ? 'night' : altitude < 10 ? 'dusk' : profile.snow>.15 ? 'snow' :
        profile.haze>.7 ? 'fog' : profile.rain>.25 ? 'rain' : profile.cloud>.3 ? 'cloud' : 'clear';
      sync();
    },
    suspend() { paused = true; sync(); },
    resume() { paused = false; sync(); },
  };
}
