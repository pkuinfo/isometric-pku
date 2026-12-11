// Sign orientation (tools/checks/signs.mjs): every text a landmark paints reads the right way up
// and is not mirrored on the face it is mapped to.
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {signReport} from '../tools/checks/signs.mjs';

test('no landmark text is flipped or mirrored',async()=>{
  const rows=await signReport();
  const texts=rows.flatMap(r=>r.texts.map(t=>({...t,id:r.id})));
  assert.ok(texts.length>500,'the sign finder found the lettering');
  assert.deepEqual(texts.filter(t=>t.bad).map(t=>`${t.id} ${t.text}${t.mirror?' mirrored':' flipped'} at ${t.world}`),[]);
});
