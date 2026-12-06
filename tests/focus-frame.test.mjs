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

test('a deep hall on a phone opens on its front, not its roof (critique 9 #1)',()=>{
  const box=[1001.9,0,-1538.7,1073,12.7,-1478.8];   // 观畴园, seen from the east
  const opts={entrance:[1072,-1492],aspect:390/844,free:.83,shift:0,wall:13.2};
  const wide=frontFrame(box,90,25,opts),near=frontFrame(box,90,25,{...opts,roof:.25,over:.2});
  assert.ok(wide.roof[0]>.3 && wide.roof[2]>.45,'uncapped: mostly roof '+wide.roof);
  assert.ok(near.roof[2]<=.25+1e-6,'capped roof share '+near.roof);
  assert.ok(near.extent<wide.extent && near.extent>=22,'closer, not closer than least: '+near.extent);
  // The door stays on screen, below the eave and above the bottom edge.
  const [x,y]=screen([1072,0,-1492],near.target,90,25,near.extent);
  assert.ok(Math.abs(x)<390/844/2 && y>-.45 && y<.1,'door on screen: '+[x,y]);
  // A shallow block or a fixed landmark extent under the limit is left alone.
  const flat=frontFrame([0,0,0,40,10,8],0,24,{aspect:.46,free:.83,roof:.25,over:.2});
  assert.equal(flat.roof[1],flat.roof[2]);
});
