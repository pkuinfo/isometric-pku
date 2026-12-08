// Settling fades share one screen area. At rest, the cross-fades that start without the camera
// moving (voxel building detail swaps on both campuses, landmark looks) cover at most FADE_AREA px²
// of screen at once; the others wait their turn and start as fades end. One alone always may.
// A 1.2 s dither fade changes about 1/24 of its area per frame (50 ms steps), so 100k px² keeps a
// settling frame at ≤ ~3k px of change (the two looks mostly agree). In motion nothing waits.
export const FADE_AREA=100000;
const owners=new Set();
// area(): px² of this owner's running fades; drain(): start the waiting ones that now fit.
export function fadeOwner(area,drain){const o={area,drain};owners.add(o);return ()=>owners.delete(o);}
export function fadingArea(){let a=0;for(const o of owners)a+=o.area();return a;}
export function fadeFits(area){const a=fadingArea();return a===0 || a+area<=FADE_AREA;}
// A fade ended: every owner's waiting fades get a turn (oldest owner first), once per task.
let draining=false;
export function fadeEnded(){
  if(draining)return;draining=true;
  queueMicrotask(()=>{draining=false;for(const o of owners)o.drain();});
}
// Screen area of something `px` pixels across (its bounding diagonal): a building covers about
// a third of the square on it.
export const screenArea=px=>.35*px*px;
