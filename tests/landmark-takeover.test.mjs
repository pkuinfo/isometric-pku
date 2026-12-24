// A landmark takes over from the catalog models it replaces. The two must never stay on screen
// together: 紫荆's dormitories (13 models) once showed their blurry overview brick through the
// rebuilt fronts, for good, when the models needed long to agree on one level.
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {scene,landmarks,Canvas,T} from '../tools/checks/harness.mjs';

globalThis.document??={createElement:()=>new Canvas()};
globalThis.CanvasRenderingContext2D??=new Canvas().getContext('2d').constructor;
globalThis.requestAnimationFrame??=fn=>setTimeout(()=>fn(performance.now()),4);
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const {regions,height}=scene();

// Stand-in for createArchitecture(): records what is replaced; `level` decides how each model draws.
function architecture(level){
  const replaced=new Set();
  return {replaced,level:id=>replaced.has(id)?null:level(id),yieldTo(){},clip(){return true;},replace(id,on){on?replaced.add(id):replaced.delete(id);return true;}};
}
async function arrive(id,level){
  const spec=landmarks.REGISTRY.find(s=>s.id===id),mock=architecture(level),group=new T.Group();
  const own=regions.map(r=>({campus:r.campus,architecture:r.campus===spec.campus?mock:architecture(()=>'far'),
    models:r.models.filter(m=>spec.replaces.includes(m.id))}));
  const view=createView(own.find(r=>r.campus===spec.campus).models);
  const map=landmarks.createLandmarks(group,own,height,()=>{});
  const entry=()=>map.state().find(e=>e.id===id);
  // The visitor has been elsewhere long enough for every build ahead of need to be done; until then
  // each finished one runs update(), which hid the fault on a fresh page.
  const until=performance.now()+40000;
  const elsewhere=view[0].clone();elsewhere.position.x+=6000;elsewhere.updateMatrixWorld();elsewhere.matrixWorldInverse.copy(elsewhere.matrixWorld).invert();
  map.update(elsewhere,view[1],view[2]);
  do await pause(20);while(!map.bakes().done && performance.now()<until);
  map.update(...view);   // once: the camera rests, as after a place has opened
  do await pause(20);while((entry().shown===null || entry().fade || entry().queued || entry().painting) && performance.now()<until);
  await pause(100);
  return {entry:entry(),replaced:mock.replaced,spec};
}
function createView(models){
  const box=new T.Box3();
  for(const m of models){box.expandByPoint(new T.Vector3(...m.bounds.slice(0,3)));box.expandByPoint(new T.Vector3(...m.bounds.slice(3)));}
  const c=box.getCenter(new T.Vector3()),s=box.getSize(new T.Vector3()),camera=new T.OrthographicCamera(-s.x/2,s.x/2,s.z/2,-s.z/2,.1,10000);
  camera.position.set(c.x,c.y+2000,c.z+1);camera.lookAt(c);camera.updateMatrixWorld();camera.updateProjectionMatrix();
  camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
  return [camera,{clientWidth:800,clientHeight:600},s.z];
}

test('models at one level give way to the landmark',async()=>{
  const {entry,replaced,spec}=await arrive('thu-teaching-34',()=>'far');
  assert.notEqual(entry.shown,null);
  assert.equal(replaced.size,spec.replaces.length);
});

test('models that never settle on one level give way too',async()=>{
  const {entry,replaced,spec}=await arrive('thu-teaching-34',id=>id==='way/79701125'?null:'far');
  assert.notEqual(entry.shown,null);
  assert.equal(replaced.size,spec.replaces.length,'landmark shown, its catalog models still drawn');
});
