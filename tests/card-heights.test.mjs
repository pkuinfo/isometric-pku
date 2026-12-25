// A place card must not quote a height its landmark visibly contradicts.
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {cardHeights} from '../tools/checks/card-heights.mjs';

test('cards agree with the landmarks they describe',async()=>{
  assert.deepEqual((await cardHeights()).map(w=>`${w.name}: card ${w.card} m, landmark ${w.height} m`),[],
    'run node tools/checks/card-heights.mjs --write, then the build');
});
