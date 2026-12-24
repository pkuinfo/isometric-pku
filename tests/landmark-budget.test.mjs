import assert from 'node:assert/strict';
import {test} from 'node:test';
import {buildBytes,freeGpu,toFree} from '../src/orbit/landmarks/budget.js';
import {TIERS,qualityFlags} from '../src/orbit/orbit-quality.js';

test('a build counts its buffers and its mipmapped textures, shared ones once',()=>{
  const map={image:{width:512,height:256}},geometry={attributes:{position:{array:new Float32Array(300)}},index:{array:new Uint16Array(50)}};
  const mesh={isMesh:true,geometry,material:{uniforms:{map:{value:map}}}},plain={isMesh:true,geometry,material:{}};
  const object={traverse(fn){[{},mesh,mesh,plain].forEach(fn);}};
  assert.equal(buildBytes(object),1200+100+Math.round(512*256*4*4/3));
});

test('over budget the longest unseen builds go until the rest fits, never one that must stay',()=>{
  const b=(id,bytes,used,keep=false)=>({id,bytes,used,keep}),ids=list=>list.map(x=>x.id);
  const builds=[b('shown',40,1,true),b('old',30,20),b('older',30,10),b('recent',30,30)];
  assert.deepEqual(ids(toFree(builds,130)),[]);
  assert.deepEqual(ids(toFree(builds,129)),['older']);
  assert.deepEqual(ids(toFree(builds,71)),['older','old']);
  assert.deepEqual(ids(toFree(builds,10)),['older','old','recent']);
});

test('every tier has a landmark memory budget, the low tier the smallest',()=>{
  const mb=TIERS.map(t=>qualityFlags(t).landmarkMemory);
  assert.ok(mb.every(v=>v>0) && mb[0]<mb[1] && mb[1]<=mb[2],String(mb));
});

test('freeing the GPU copy keeps the build: buffers and textures go, materials stay',()=>{
  const gone=[],part=name=>({dispose:()=>gone.push(name)});
  const mesh={isMesh:true,geometry:part('geometry'),material:{uniforms:{map:{value:part('map')}},...part('material')}};
  const plain={isMesh:true,geometry:part('plain'),material:part('material')};
  freeGpu({traverse(fn){[{},mesh,plain].forEach(fn);}});
  assert.deepEqual(gone,['geometry','map','plain']);
});
