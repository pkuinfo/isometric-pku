// GPU memory of close-up landmark builds. Every landmark shown close up used to keep its buffers and
// façade textures on the GPU for the rest of the visit, so memory grew with each place opened.

// GPU bytes of a build: vertex buffers, and textures with their mipmap chain. Shared ones count once.
export function buildBytes(object){
  let bytes=0;const seen=new Set();
  object.traverse(o=>{
    if(!o.isMesh)return;
    const g=o.geometry,map=o.material.uniforms?.map?.value,image=map?.image;
    if(!seen.has(g)){seen.add(g);for(const a of [...Object.values(g.attributes),g.index])bytes+=a?.array.byteLength||0;}
    if(image && !seen.has(map)){seen.add(map);bytes+=image.width*image.height*4*4/3;}
  });
  return Math.round(bytes);
}

// Give up a build's GPU copy; the build stays whole and uploads itself when it is drawn next.
// Materials keep their programs (nothing to link again).
export function freeGpu(object){
  object.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.uniforms?.map?.value?.dispose();}});
}

// builds: [{bytes, used (ms, last on screen), keep}]. The one to free next: the longest unseen that
// may go, while the total is over budget; null when it fits. Builds seen within `grace` ms stay
// even over budget: turning back at once uploads nothing.
export function nextToFree(builds,budget,now,grace=20000){
  let total=0,oldest=null;
  for(const b of builds){
    total+=b.bytes;
    if(!b.keep && now-b.used>=grace && (!oldest || b.used<oldest.used))oldest=b;
  }
  return total>budget?oldest:null;
}
