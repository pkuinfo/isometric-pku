import test from 'node:test';
import assert from 'node:assert/strict';
import {displayAliases} from '../src/shared/campus-place-aliases.js';

test('alias line never repeats the place name or itself', () => {
  assert.deepEqual(displayAliases('贝公楼', ['办公楼（贝公楼）', '办公楼']), ['办公楼']);
  assert.deepEqual(displayAliases('贝公楼', ['办公楼(贝公楼)']), ['办公楼']);
  assert.deepEqual(displayAliases('图书馆', ['北大图书馆', '图书馆', 'Library']), ['Library']);
  assert.deepEqual(displayAliases('二教', ['第二教学楼', 'Teaching Building 2', '第二教学楼']), ['第二教学楼', 'Teaching Building 2']);
  assert.deepEqual(displayAliases('未名湖', []), []);
});
