// Device quality tiers shared by every 3D feature. Each feature reads its budget from
// qualityFlags() and re-reads it on onQualityChange(), so a weak phone degrades gracefully
// instead of dropping to a few frames per second.
//
// The tier starts from a guess about the device (GPU name, memory, cores, screen) and then
// follows measured frame times while the camera moves: sustained slow frames step it down,
// a long run of fast frames may step it back up once. `#…&quality=low|medium|high` pins it.

export const TIERS=['low','medium','high'];

const FLAGS={
  // Budget for integrated GPUs and older phones: one shadow cascade, no screen-space effects.
  // pixelBudget caps drawing-buffer pixels; msaa is the scene capture's sample count;
  // motionScale shrinks the capture while the camera moves (restored when it settles).
  low:{surfaceDetail:false,maxDpr:1,shadowSize:1024,ambientOcclusion:false,treeDetail:0,textureSize:512,landmarkDetail:0,triangleBudget:240000,glassBlur:false,
    pixelBudget:1400000,msaa:0,motionScale:.6,nearModels:12,farDetail:0},
  medium:{surfaceDetail:true,maxDpr:1.5,shadowSize:2048,ambientOcclusion:false,treeDetail:1,textureSize:1024,landmarkDetail:1,triangleBudget:700000,glassBlur:true,
    pixelBudget:1900000,msaa:2,motionScale:.75,nearModels:24,farDetail:1},
  high:{surfaceDetail:true,maxDpr:2,shadowSize:3072,ambientOcclusion:true,treeDetail:2,textureSize:2048,landmarkDetail:2,triangleBudget:760000,glassBlur:true,
    pixelBudget:2700000,msaa:4,motionScale:1,nearModels:28,farDetail:2},
};

export const quality={tier:'high',source:'default',lean:false};
const listeners=new Set();

// surfaceDetail = the per-pixel material extras (atlas + normal maps, occlusion, specular,
// soft penumbrae, ground octaves, edge smoothing, water mirror). `lean` switches them off
// within the current tier: the governor tries that before it drops a tier, and
// `#…&detail=lean` pins it for A/B runs.
const LEAN={...Object.fromEntries(Object.entries(FLAGS).map(([k,v])=>[k,{...v,surfaceDetail:false,ambientOcclusion:false}]))};
export function qualityFlags(tier=quality.tier){return (quality.lean?LEAN:FLAGS)[tier]||FLAGS.high;}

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

// Pure frame-time governor. Feed it the interval (ms) between consecutive full renders while
// the camera moves; it returns the tier it wants. Steps down after a window of slow frames,
// steps up only after a long run of fast frames and a cooldown, and stops trying to climb
// once an upgrade had to be undone.
// A climb rebuilds landmarks at the next detail and texture size, reallocates the shadow map and
// the capture at a higher pixel ratio and admits more near models: done mid-drag it was the
// close-zoom first-pan freeze (the first fast frames of a session asked for it at once). With
// `deferClimb`, record() only notes that a climb is due and settle() (camera at rest) takes it.
// The first upDelayMs after creation never climb (launch frames are not representative), and
// `ceiling` caps automatic climbs (phones stay at their device tier: DPR 3 and thermal limits).
export function createGovernor({tier='high',now=()=>Date.now(),window=10,slowMs=1000/26,fastMs=1000/52,
  upWindow=40,cooldownMs=4000,upDelayMs=20000,deferClimb=false,ceiling='high'}={}){
  const samples=[];
  const createdAt=now();
  let current=tier,changedAt=-Infinity,climbs=0,failedClimb=false,lastStep='',due=false;
  const median=list=>{const s=[...list].sort((a,b)=>a-b);return s[Math.floor(s.length/2)];};
  const canClimb=index=>!failedClimb && index<Math.min(TIERS.length-1,TIERS.indexOf(ceiling)) && climbs<2;
  function climb(t){
    current=TIERS[TIERS.indexOf(current)+1];changedAt=t;lastStep='up';climbs++;samples.length=0;due=false;
  }
  return {
    get tier(){return current;},
    record(ms){
      if(!(ms>0) || ms>400)return current;
      samples.push(ms);if(samples.length>upWindow)samples.shift();
      const t=now();
      if(t-changedAt<cooldownMs)return current;
      const recent=samples.slice(-window);
      const index=TIERS.indexOf(current);
      if(recent.length>=window && median(recent)>slowMs && index>0){
        if(lastStep==='up')failedClimb=true;
        current=TIERS[index-1];changedAt=t;lastStep='down';samples.length=0;due=false;
      }else if(canClimb(index) && samples.length>=upWindow && t-Math.max(changedAt,createdAt)>=upDelayMs && median(samples)<fastMs){
        if(deferClimb)due=true;else climb(t);
      }
      return current;
    },
    // Camera at rest: take a climb that record() found due.
    settle(){
      if(due && canClimb(TIERS.indexOf(current)))climb(now());
      due=false;
      return current;
    },
    reset(next){current=next;samples.length=0;changedAt=now();due=false;},
  };
}
