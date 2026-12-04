import assert from 'node:assert/strict';
import test from 'node:test';
import {pairIntent,touchStep} from '../src/orbit/touch-camera.js';

const camera={x:0,z:0,heading:0,pitch:40,span:200};
const limits={min:4,max:2000};
const step=(a,b,fixed=false)=>touchStep(camera,a,b,a.length===2?pairIntent(a,b,fixed):null,fixed,400,600,limits);
const pts=(...pairs)=>pairs.map(([x,y])=>({x,y}));
const horizontal=pts([150,300],[250,300]);

test('single touch moves the map under the finger',()=>{
  const next=step(pts([200,300]),pts([260,300]));
  assert.equal(next.x,-20);assert.equal(next.heading,0);assert.equal(next.pitch,40);
});
test('a centered twist and pinch rotates and zooms around the same location',()=>{
  const next=step(horizontal,pts([200,200],[200,400]));
  assert.deepEqual(next,{...camera,heading:90,span:100});
  assert.deepEqual(step(horizontal,pts([200,200],[200,400]),true),{...camera,span:100});
});
test('two fingers sliding down flatten the view and sliding up tilts toward overhead',()=>{
  const up=pts([150,100],[250,100]),down=pts([150,500],[250,500]);
  assert.equal(pairIntent(horizontal,up,false),'orbit');
  assert.deepEqual(step(horizontal,pts([150,350],[250,350])),{...camera,pitch:29});
  assert.deepEqual(step(horizontal,pts([150,250],[250,250])),{...camera,pitch:51});
  assert.deepEqual(step(horizontal,down),{...camera,pitch:20});
  assert.deepEqual(step(horizontal,up),{...camera,pitch:65});
});
test('small finger jitter alone does not select a two-finger gesture',()=>{
  assert.equal(pairIntent(horizontal,pts([151,301],[249,299]),false),null);
});
