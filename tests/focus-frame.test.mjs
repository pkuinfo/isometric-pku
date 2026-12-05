import test from 'node:test';
import assert from 'node:assert/strict';
import {frontFrame} from '../src/orbit/orbit-focus.js';

// Screen position (fractions of the extent, +y up) of a world point for an orbit camera.
function screen(p,target,azimuth,pitch,extent){
  const r=azimuth*Math.PI/180,t=pitch*Math.PI/180,dx=Math.sin(r),dz=Math.cos(r);
  const px=p[0]-target[0],py=p[1]-target[1],pz=p[2]-target[2];
  return [(px*Math.cos(r)-pz*Math.sin(r))/extent,(-(px*dx+pz*dz)*Math.sin(t)+py*Math.cos(t))/extent];
}

test('the entrance sits in the lower middle and the building fits above it',()=>{
  const box=[227,0,155,301,23,230];   // 理教
  for(const aspect of [390/844,1440/900]){
    const f=frontFrame(box,-90,22,{aspect,free:.8,shift:0});
    const [x,y]=screen([f.entrance[0],0,f.entrance[1]],f.target,-90,22,f.extent);
    assert.ok(Math.abs(x)*f.extent<=f.extent*aspect/6+1e-6,'entrance in the middle third');
    assert.ok(y<-.1 && y>-.4,'entrance below the centre: '+y);
    assert.ok(Math.abs(f.entrance[0]-227*.92-264*.08)<4,'west face');
    const [,top]=screen([301,23,155],f.target,-90,22,f.extent);
    assert.ok(top<.5,'roof inside the frame');
  }
});

test('a given door is used and a small gate is framed on itself',()=>{
  const f=frontFrame([0,0,0,100,20,40],0,24,{entrance:[10,40],aspect:1});
  assert.deepEqual(f.entrance,[10,40]);
  const g=frontFrame([-5,0,-5,5,8,5],0,25,{aspect:.46,least:30});
  assert.deepEqual(g.entrance,[0,0]);
  assert.equal(g.extent,30);
});
