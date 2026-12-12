// Launch order for the 3D map. On a slow link every byte competes for the same bandwidth, so
// the first frame (terrain + both campus overviews) downloads alone; everything else waits
// for `critical` (its downloads) or `painted` (its CPU work) instead of slowing the first frame.
import * as T from 'three';
import firstFrameFiles from '../../art/first-frame.json';

// index.html starts the first-frame downloads while the bundles load (list in tools/build-ui.mjs).
// Each early response is handed out once; later requests for the same URL go to the network.
export function early(url,init){
  const started=globalThis.campusEarly;
  const response=started?.get(url);
  if(response){started.delete(url);return response;}
  return fetch(url,init);
}

// Versioned URL of a first-frame derivative (tools/detail/first_frame.py, listed in art/first-frame.json).
export function firstFrameURL(path){
  const revision=firstFrameFiles[path]?.revision;
  return revision?path+'?v='+revision:path;
}
// A wide start view (index.html: no `place` or `at`) draws its first frame from smaller stand-ins and
// swaps in the full files after the appearance atlases. The stand-in's URL when index.html started it.
export function standIn(path){
  const url=firstFrameURL(path);
  return globalThis.campusEarly?.has(url)?url:null;
}

function gate(){
  let open;
  const promise=new Promise(resolve=>{open=resolve;});
  return {promise,open};
}
const criticalGate=gate(),secondaryGate=gate(),paintedGate=gate();
// Resolved by orbit.js once every first-frame download has arrived, once the building appearance
// atlases and city backdrop that follow it have arrived, and once the first frame is drawn.
export const critical=criticalGate.promise;
export const secondary=secondaryGate.promise;
export const painted=paintedGate.promise;
export function secondaryLoaded(){secondaryGate.open();}
// Full files that replace first-frame stand-ins: after the appearance atlases, once the frame is up.
export const upgrades=secondary.then(()=>afterPaint());
// Close-range refinements (full-resolution atlases, the 4 m city map) wait until the paving,
// pavement and tree downloads have settled, then go out at low priority.
const refinementGate=gate();
export const refinements=refinementGate.promise.then(()=>afterPaint());
export function refinementsAllowed(){refinementGate.open();}
export function criticalLoaded(){
  criticalGate.open();
  // Anything the HTML started but nobody claimed is a stale list entry: say so (it cost bandwidth).
  setTimeout(()=>{
    for(const url of globalThis.campusEarly?.keys()||[])console.warn('Unused early download',url);
  },20000);
}
export function firstFramePainted(){paintedGate.open();}
// After the first frame, give the browser a moment to present it before more main-thread work.
export const afterPaint=()=>painted.then(()=>new Promise(resolve=>{
  if(globalThis.requestIdleCallback)requestIdleCallback(()=>resolve(),{timeout:400});
  else setTimeout(resolve,60);
}));

// Dissolves on screen (landmark cross-fades, voxel blends; see fade-clock.js) by source. The big
// one-shot builds of the loading phase (paving, streets, city blocks, trees: 0.3–4 s of main
// thread each on a slow phone) wait for them to finish and for the finished look to be drawn:
// started mid-fade, they froze the half-dissolved frame on screen for seconds (O9). Fades are
// short (≤ ~1 s of wall time), so the wait is too; it never exceeds FADE_WAIT_MS (a hidden tab,
// whose frames stop, then builds anyway).
const fadeSources=new Set();let fadeWaiters=[],flushing=false;const FADE_WAIT_MS=1500;
export function fadeSource(source,on){
  if(on){fadeSources.add(source);return;}
  if(!fadeSources.delete(source) || fadeSources.size)return;
  // Two frames: the last fade step's look is rendered and presented before the build runs.
  flushing=true;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    flushing=false;if(fadeSources.size)return;
    const waiters=fadeWaiters;fadeWaiters=[];for(const resolve of waiters)resolve();
  }));
}
// Resolves with `value` once no fade is on screen (passes a Promise.all result through).
export function fadesSettled(value){
  if(!fadeSources.size && !flushing)return Promise.resolve(value);
  return new Promise(resolve=>{
    let done=false;const go=()=>{if(!done){done=true;resolve(value);}};
    fadeWaiters.push(go);setTimeout(go,FADE_WAIT_MS);
  });
}

// Image textures decoded off the main thread (createImageBitmap) instead of synchronously at
// the first upload. Same pixels as TextureLoader with flipY=false: no premultiplication and no
// colour conversion (three uploads NoColorSpace / sRGB-primaries images with conversion NONE).
// Every texture loaded here is used with flipY=false.
async function decode(blob,flip=false){
  if(typeof createImageBitmap==='function'){
    try{return await createImageBitmap(blob,{premultiplyAlpha:'none',colorSpaceConversion:'none',...flip&&{imageOrientation:'flipY'}});}catch{}
  }
  const url=URL.createObjectURL(blob);
  try{
    const image=new Image();image.src=url;
    await image.decode();
    return image;
  }finally{URL.revokeObjectURL(url);}
}
// flipY: the image is used the way TextureLoader uploads it by default (rows flipped). An
// ImageBitmap ignores the upload flip, so it is decoded flipped instead.
export async function imageTexture(url,{priority,cache,flipY=false}={}){
  const init={...priority&&{priority},...cache&&{cache}};
  const response=await (priority||cache?fetch(url,init):early(url));
  if(!response.ok)throw Error(url+' '+response.status);
  const image=await decode(await response.blob(),flipY);
  const texture=new T.Texture(image);
  texture.flipY=flipY && !(globalThis.ImageBitmap && image instanceof ImageBitmap);texture.needsUpdate=true;
  return texture;
}
