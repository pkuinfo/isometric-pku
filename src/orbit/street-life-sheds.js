// Bike-shed post feet (orbit-street-life.js shedGeometry; tests/grounding.test.mjs).
// shed: [cx, cz, ux, uz, length, width] (street-life.json). The shed hangs from its centre's
// ground level; each post reaches down to the ground under its own foot (on a slope the downhill
// posts hung 0.15–0.3 m in the air, audit r96), never above the shed's level.
export function shedPosts([cx,cz,ux,uz,length,width],height){
  const vx=-uz,vz=ux,y0=height(cx,cz),half=length/2,bays=Math.max(2,Math.round(length/3.6)),out=[];
  for(let k=0;k<=bays;k++){
    const s=-half+.15+(length-.3)*k/bays;
    for(const side of [-1,1]){
      const t=side*(width/2-.25),x=cx+ux*s+vx*t,z=cz+uz*s+vz*t;
      out.push([x,Math.min(y0,height(x,z)-.03),z,s,t]);
    }
  }
  return out;
}
