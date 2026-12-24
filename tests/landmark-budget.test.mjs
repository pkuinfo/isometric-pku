import assert from 'node:assert/strict';
import {test} from 'node:test';
import {buildBytes,freeGpu,nextToFree} from '../src/orbit/landmarks/budget.js';
import {TIERS,qualityFlags} from '../src/orbit/orbit-quality.js';

test('a build counts its buffers and its mipmapped textures, shared ones once',()=>{
  const map={image:{width:512,height:256}},geometry={attributes:{position:{array:new Float32Array(300)}},index:{array:new Uint16Array(50)}};
  const mesh={isMesh:true,geometry,material:{uniforms:{map:{value:map}}}},plain={isMesh:true,geometry,material:{}};
  const object={traverse(fn){[{},mesh,mesh,plain].forEach(fn);}};
  assert.equal(buildBytes(object),1200+100+Math.round(512*256*4*4/3));
});

test('over budget the longest unseen build goes, never one that is needed or just left',()=>{
  const now=100000,b=(id,bytes,age,keep=false)=>({id,bytes,used:now-age,keep});
  const builds=[b('shown',40,90000,true),b('old',30,60000),b('older',30,80000),b('recent',30,5000)];
  assert.equal(nextToFree(builds,130,now),null);
  assert.equal(nextToFree(builds,129,now).id,'older');
  assert.equal(nextToFree(builds.filter(x=>x.id!=='older'),90,now).id,'old');
  assert.equal(nextToFree([builds[0],builds[3]],10,now),null);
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
