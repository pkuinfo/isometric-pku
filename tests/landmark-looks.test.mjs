// The landmarks' far looks ship with the map (src/orbit/landmarks/far-file.js): the overview must
// show every landmark as its module builds it, so nothing changes shape when a zoom brings it close.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {test} from 'node:test';
import {gunzipSync} from 'node:zlib';
import {read,readJSON,landmarks} from '../tools/checks/harness.mjs';
import {landmarkKeys} from '../tools/checks/landmark-keys.mjs';
import {encodeLooks,decodeLooks} from '../src/orbit/landmarks/far-file.js';

const file=read('art/3d/landmarks-far.bin.gz'),raw=gunzipSync(file);
const looks=decodeLooks(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.length));

test('the far-look file round-trips',()=>{
  const pos=Float32Array.of(0,0,0, 10,0,0, 10,5,-3, 10,5,-3, 10,0,0, 700.5,1,2),paint=Uint8Array.from({length:24},(_,i)=>(i*37)%256);
  const out=decodeLooks(encodeLooks([{id:'a',key:'k',pos,paint},{id:'empty',key:'e',pos:new Float32Array(0),paint:new Uint8Array(0)}]).buffer);
  assert.deepEqual(out.get('a').paint,paint);
  out.get('a').pos.forEach((v,i)=>assert.ok(Math.abs(v-pos[i])<.012,i+' '+v));
  assert.equal(out.get('empty').pos.length,0);
});

test('every landmark has its current far look',async()=>{
  assert.equal(createHash('sha256').update(file).digest('hex').slice(0,16),readJSON('art/3d/landmarks-far.json').revision);
  const keys=await landmarkKeys(),built=landmarks.REGISTRY.filter(s=>s.load).map(s=>s.id);
  assert.deepEqual([...looks.keys()].sort(),built.sort());
  const stale=Object.keys(keys).filter(id=>looks.get(id)?.key!==keys[id]);
  assert.deepEqual(stale,[],'stale far looks: run tools/detail/landmark_looks.mjs, then the build');
});
