// Grounding (tools/checks/grounding.mjs): no catalog model wall, landmark footing or bike-shed post
// hangs more than 0.15 m over the ground, on the published terrain as the renderer decodes it.
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {scene} from '../tools/checks/harness.mjs';
import {LIMIT,modelGaps,landmarkGaps,shedGaps} from '../tools/checks/grounding.mjs';

const s=scene();
const floaters=rows=>rows.filter(r=>r.gap>LIMIT).sort((a,b)=>b.gap-a.gap).map(r=>`${r.id} ${r.gap} m at ${r.at}`);

test('every catalog model stands on the ground along its walls',()=>{
  const rows=modelGaps(s);
  assert.ok(rows.length>1200);
  assert.deepEqual(floaters(rows),[]);
});

test('bike-shed posts reach the ground',()=>{
  assert.deepEqual(floaters(shedGaps(s)),[]);
});

test('landmark footings reach the ground',async()=>{
  const rows=await landmarkGaps(s);
  assert.ok(rows.length>100);
  assert.deepEqual(floaters(rows),[]);
});
