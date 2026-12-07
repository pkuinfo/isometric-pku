import test from 'node:test';
import assert from 'node:assert/strict';
import {placeKind,placeGlyph} from '../src/ui/place-glyph.js';

test('search glyphs follow the kind of place', () => {
  assert.equal(placeKind('图书馆','校园地标'),'library');
  assert.equal(placeKind('图书馆南路','道路交通'),'road');
  assert.equal(placeKind('北大东门','校园地标'),'gate');
  assert.equal(placeKind('未名湖','校园地标'),'water');
  assert.equal(placeKind('东门站 A 口','交通'),'station');
  assert.equal(placeKind('蔡元培像','校园地标'),'monument');
  assert.equal(placeKind('理教','校园地标'),'pin');
  assert.match(placeGlyph('学一食堂','餐饮'),/^<svg /);
});
