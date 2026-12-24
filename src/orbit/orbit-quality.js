// Device quality tiers shared by every 3D feature. Each feature reads its budget from
// qualityFlags() and re-reads it on onQualityChange(), so a weak phone degrades gracefully
// instead of dropping to a few frames per second.
//
// The tier is chosen once per session from a guess about the device (GPU name, memory, cores,
// screen); `#…&quality=low|medium|high` pins it. It never changes while the map is in use: every
// tier switch (and the earlier mid-drag "lean" switch) changed the lighting path, the façade
// atlases or the landmark builds, so buildings visibly changed colour, sharpness and shape while
// the user zoomed. Only a lost WebGL context steps it down (orbit.js), with the map reloading anyway.

export const TIERS=['low','medium','high'];

const FLAGS={
  // Budget for integrated GPUs: plain materials, no screen-space effects. Geometry and shadow maps
  // are not where these GPUs are short: an Intel UHD 630 pans at 60 fps with the budget below. At
  // 240k triangles three buildings used it up and every other one in a close view stayed on its
  // ~470-triangle overview mesh (crumpled walls, no windows); at 1024 px the whole-campus shadow
  // map drew an acne hatch over the roofs. Phones on this tier take LITE instead.
  // Close landmarks take detail 1 as on medium: detail 0 is the far look, which leaves the windows of
  // several (清华学堂's courtyard) to the distance. All 127 at detail 1 are 660k triangles, ≤ 1.9 MB
  // of 512 px textures each.
  // pixelBudget caps drawing-buffer pixels; msaa is the scene capture's sample count. Frames in
  // motion render at the same resolution as frames at rest (no dynamic resolution: it read as blur
  // and mosaic during zoom).
  low:{surfaceDetail:false,maxDpr:1,shadowSize:2048,ambientOcclusion:false,treeDetail:0,textureSize:512,landmarkDetail:1,landmarkAhead:4,triangleBudget:1300000,glassBlur:false,
    pixelBudget:1400000,msaa:0,nearModels:32,farDetail:0,midModels:true,landmarkMemory:40},
  medium:{surfaceDetail:true,maxDpr:1.5,shadowSize:2048,ambientOcclusion:false,treeDetail:1,textureSize:1024,landmarkDetail:1,landmarkAhead:8,triangleBudget:950000,glassBlur:true,
    pixelBudget:1900000,msaa:2,nearModels:32,farDetail:1,landmarkMemory:60},
  high:{surfaceDetail:true,maxDpr:2,shadowSize:3072,ambientOcclusion:true,treeDetail:2,textureSize:2048,landmarkDetail:2,landmarkAhead:40,triangleBudget:950000,glassBlur:true,
    pixelBudget:2700000,msaa:4,nearModels:32,farDetail:2,landmarkMemory:60},
};

// Low-tier phones, and any device reporting 2 GB of memory or less: the geometry and shadow budget
// is limited by memory there, not by fill rate.
const LITE={...FLAGS.low,shadowSize:1536,triangleBudget:480000};
const small=()=>!!quality.device && (quality.device.mobile || (quality.device.memory>0 && quality.device.memory<=2));

export const quality={tier:'high',source:'default',lean:false};
const listeners=new Set();

// landmarkAhead = how many landmarks near the view keep their first close-up level built ahead
// of a zoom-in (landmarks/index.js ahead()): ~3-6 MB of canvas and geometry each, so phones
// (medium) keep 8, desktops 40.
// landmarkMemory = MB of GPU memory for close-up landmark builds that were on screen: over it the
// longest unseen are taken off the GPU (landmarks/budget.js).
// surfaceDetail = the per-pixel material extras (atlas + normal maps, occlusion, specular,
// soft penumbrae, ground octaves, edge smoothing, water mirror). `lean` switches them off
// within the current tier; only `#…&detail=lean` sets it (A/B runs), never the running map.
const LEAN={...Object.fromEntries(Object.entries(FLAGS).map(([k,v])=>[k,{...v,surfaceDetail:false,ambientOcclusion:false}]))};
export function qualityFlags(tier=quality.tier){if(tier==='low' && small())return LITE;return (quality.lean?LEAN:FLAGS)[tier]||FLAGS.high;}

export function setQualityLean(lean){
  lean=!!lean;
  if(lean===quality.lean)return;
  quality.lean=lean;
  const root=globalThis.document?.documentElement;
  if(root)root.dataset.detail=lean?'lean':'full';
  for(const listener of listeners)listener(quality.tier,qualityFlags());
}

export function setQualityTier(tier,source='manual'){
  if(!FLAGS[tier] || tier===quality.tier)return;
  quality.tier=tier;quality.source=source;
  const root=globalThis.document?.documentElement;
  if(root)root.dataset.quality=tier;
  for(const listener of listeners)listener(tier,qualityFlags(tier));
}

export function onQualityChange(listener){listeners.add(listener);return()=>listeners.delete(listener);}

// `quality=low|medium|high` in the URL hash (or query) pins the tier for testing.
export function qualityOverride(text=''){
  const value=new URLSearchParams(String(text).replace(/^[#?]/,'')).get('quality');
  return FLAGS[value]?value:null;
}

// Weak GPUs by renderer string. Desktop discrete parts below the GTX 750 class and every
// integrated or software renderer start on low; mid mobile GPUs start on medium.
const SOFTWARE=/swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/i;
const LOW_GPU=new RegExp([
  'mali-[gt]?[0-9]{2}\\b','mali-4','mali-t','mali-g(?:31|51|52|57|68)\\b','adreno \\(tm\\) [1-5][0-9]{2}\\b','adreno [1-5][0-9]{2}\\b',
  'adreno \\(tm\\) 6[01][0-9]\\b','powervr','sgx','videocore','vivante','intel.*(?:hd|gma|uhd) graphics(?: [1-6][0-9]{2})?\\b',
  'intel\\(r\\) (?:hd|uhd) graphics','gtx (?:[4-6][0-9]0|7[0-4]0)\\b','gt [1-7][0-9]{2}\\b','geforce [1-9][0-9]{2}m?\\b',
  'mx ?[1-2][0-9]{2}\\b','radeon (?:hd|r[579])\\b','radeon\\(tm\\) (?:r[2-7]|vega [3-8])\\b','apple a(?:[89]|1[0-2])\\b',
].join('|'),'i');
const MID_GPU=/adreno \(tm\) 6[2-9][0-9]|adreno 6[2-9][0-9]|mali-g(?:7[1-8]|610|615)|xclipse|apple a1[3-5]|iris|radeon(?:\(tm\))? graphics|gtx (?:7[5-9]|9[0-9]|10[5-6])0|vega (?:9|10|11)\b/i;

// Pure: guess a tier from device facts. Missing facts never downgrade on their own.
export function guessTier({renderer='',memory,cores,width=0,height=0,dpr=1,mobile=false}={}){
  const gpu=String(renderer);
  if(SOFTWARE.test(gpu))return 'low';
  let tier=LOW_GPU.test(gpu)?'low':MID_GPU.test(gpu)?'medium':'high';
  // Phones with an unknown or recent GPU still pay for DPR 3 screens and thermal limits.
  if(mobile && tier==='high')tier='medium';
  if((memory && memory<=2) || (cores && cores<=2))tier='low';
  else if(tier==='high' && ((memory && memory<=4) || (cores && cores<=4)))tier='medium';
  // A large drawing buffer on a mid GPU is the main fill-rate risk.
  if(tier==='medium' && !mobile && width*height*dpr*dpr>6e6)tier='low';
  return tier;
}

export function readDevice(gl){
  const nav=globalThis.navigator||{},scr=globalThis.screen||{};
  let renderer='';
  try{
    const info=gl?.getExtension('WEBGL_debug_renderer_info');
    renderer=String((info&&gl.getParameter(info.UNMASKED_RENDERER_WEBGL))||gl?.getParameter(gl.RENDERER)||'');
  }catch{}
  const mobile=nav.userAgentData?.mobile ?? /Android|iPhone|iPad|iPod|Mobile/i.test(nav.userAgent||'');
  return {renderer,memory:nav.deviceMemory,cores:nav.hardwareConcurrency,
    width:scr.width||globalThis.innerWidth||0,height:scr.height||globalThis.innerHeight||0,
    dpr:globalThis.devicePixelRatio||1,mobile:!!mobile};
}

// Choose the starting tier: URL override, else the device guess.
export function initQuality(gl,hash=globalThis.location?.hash||''){
  const pinned=qualityOverride(hash);
  const device=readDevice(gl);
  const tier=pinned||guessTier(device),before=quality.tier;
  quality.tier=tier;quality.source=pinned?'override':'device';quality.device=device;
  const root=globalThis.document?.documentElement;
  if(root)root.dataset.quality=tier;
  // Modules that synced at import (the glass chrome, shader tier) saw the default 'high': tell
  // them now. Otherwise a medium phone kept the high-tier glass lens until the first lean switch
  // mid-drag, which then restyled every glass surface in a 50–70 ms task (critique 9 jank).
  if(tier!==before)for(const listener of listeners)listener(tier,qualityFlags(tier));
  return tier;
}
