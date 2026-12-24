import test from 'node:test';
import assert from 'node:assert/strict';
import {gpuQueue} from '../src/orbit/gpu-queue.js';

// A WebGL2 stand-in whose fences signal only when the test says so.
function fakeGL(){
  const gl={SYNC_GPU_COMMANDS_COMPLETE:1,SYNC_STATUS:2,SIGNALED:3,lost:false,made:[],deleted:0,
    fenceSync(){const s={done:false};gl.made.push(s);return s;},flush(){},isContextLost:()=>gl.lost,
    getSyncParameter:s=>s.done?3:0,deleteSync(){gl.deleted++;}};
  return gl;
}

test('a new frame waits while two earlier ones are still on the GPU',()=>{
  const gl=fakeGL(),q=gpuQueue(gl);
  assert.equal(q.full(),false);
  q.push();assert.equal(q.full(),false);
  q.push();assert.equal(q.full(),true);
  gl.made[0].done=true;
  assert.equal(q.full(),false);assert.equal(gl.deleted,1);
});

test('a lost context never blocks drawing',()=>{
  const gl=fakeGL(),q=gpuQueue(gl);
  q.push();q.push();gl.lost=true;
  assert.equal(q.full(),false);
  q.push();gl.lost=false;assert.equal(q.full(),false);
});

test('a fence that never signals stops blocking after five seconds',t=>{
  const gl=fakeGL(),q=gpuQueue(gl);let now=1000;
  t.mock.method(performance,'now',()=>now);
  q.push();q.push();
  now+=4900;assert.equal(q.full(),true);
  now+=200;assert.equal(q.full(),false);
});
