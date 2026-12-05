import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {applyPlaceFixes,createPlaceSearch,PLACE_REDIRECTS} from '../src/shared/campus-place-aliases.js';

// Rebuild the 3D view's place index the way src/orbit/orbit.js does.
const root=new URL('../',import.meta.url);
const read=path=>readFileSync(new URL(path,root),'utf8');
const sandbox={window:{}};
vm.runInNewContext(read('art/scene.js'),sandbox);
vm.runInNewContext(read('art/detail/places.js'),sandbox);
const fixed=sandbox.window.CAMPUS;
const places=new Map([...sandbox.window.PKU_BUILDINGS,...fixed.landscapes,...fixed.places].map(p=>[p.id,p]));
for(const p of JSON.parse(read('art/tsinghua/places.json')))if(!places.has(p.id))places.set(p.id,{...p,campus:'thu'});
for(const p of JSON.parse(read('data/map-names.json'))){
  const previous=places.get(p.id);
  places.set(p.id,{...previous,...p,name:p.guide?p.name:(previous?.name||p.name),aliases:[...new Set([...(p.aliases||[]),p.name,previous?.name].filter(Boolean))]});
}
applyPlaceFixes(places);
// Landmark ids from the registry source (replaces / place / clip model), as isLandmark() in orbit.js.
const registry=read('src/orbit/landmarks/index.js').split('export const REGISTRY=[')[1].split('\n];')[0];
const landmarkIds=new Set([...registry.matchAll(/'((?:way|node|relation)\/\d+)'/g)].map(m=>m[1]));
const featured=new Set(fixed.places.map(p=>p.id));
const search=createPlaceSearch([...places.values()],{
  landmark:id=>landmarkIds.has(id) || !!places.get(id)?.members?.some(m=>landmarkIds.has(m)),
  featured:p=>featured.has(p.id) || !!p.major});

const EXPECTED=[
  ['东门','node/2748949454'],['北京大学东门','node/2748949454'],['北大东门','node/2748949454'],
  ['南门','node/380722026'],['西门','way/226703926'],['北京大学西门','way/226703926'],['北大西门','way/226703926'],
  ['主楼','way/79699845'],['中央主楼','way/79699845'],
  ['学五','way/240832243'],['学一','way/372945805'],['理教','way/444991872'],['理科教学楼','way/444991872'],
  ['一教','way/226702307'],['二教','way/240825557'],['三教','way/240825556'],['四教','way/240825555'],
  ['清华一教','way/79701306'],['清华二教','way/79701309'],['清华四教','way/79700261'],
  ['图书馆','relation/3249649'],['清华图书馆','relation/20779765'],
  ['紫荆公寓','way/1382339978'],['紫荆学生公寓','way/1382339978'],
  ['荷塘月色亭','node/9756407865'],['荷塘月色','node/9756407865'],['荷塘','relation/1260420'],
  ['清华南门','node/7959888855'],['清华东门','node/1363454895'],['清华西门','way/1369111543'],
  ['德才均备斋','group/decaijunbei'],['百年讲堂','way/188711087'],['讲堂','way/188711087'],['百讲','way/188711087'],
  ['未名湖','relation/21716245'],['博雅塔','way/240825562'],['二校门','way/993282841'],['大礼堂','way/33457842'],
  ['清华学堂','way/83805067'],['新清华学堂','way/158112141'],['六教','group/thu-6jiao'],['观畴园','way/33432033'],
  ['西体育馆','way/226623363'],['西体','way/226623363'],['闻亭','node/7988927186'],
  ['二体','way/226703041'],['一体','way/240832226'],['五四','relation/20442151'],['邱德拔','way/33457546'],
  ['新太阳','way/445016209'],['勺园','node/13787235273'],['农园','relation/21822650'],['家园','way/444894329'],
  ['燕南','way/446944417'],['艺园','way/188712163'],['小西门','node/2485149510'],['西南门','node/2485149510'],
  ['东南门','node/6018578781'],['办公楼','way/240832216'],['贝公楼','way/240832216'],['日晷','node/14285776653'],['清华日晷','node/941370303'],
  ['工字厅','way/659826161'],
  ['静园六院','group/jingyuan'],['静园','group/jingyuan'],['静园五院','way/272364823'],['五院','way/272364823'],
  ['电机馆','way/85379553'],['电机工程馆','way/85379553'],['清华电机馆','way/85379553'],
  ['北门','node/371156344'],['清华北门','node/371156344'],
];

test('everyday names resolve to the right place',()=>{
  const wrong=EXPECTED.map(([q,id])=>[q,id,search(q)[0]?.id]).filter(([,id,got])=>id!==got);
  assert.deepEqual(wrong,[],wrong.map(([q,id,got])=>`${q}: expected ${id} (${places.get(id)?.name}), got ${got} (${places.get(got)?.name})`).join('\n'));
});

test('matches never span a joined alias string',()=>{
  // "清华大学五四广场" contains 学五 only across the campus prefix.
  assert.ok(!search('学五').some(p=>p.id==='node/7072425652'));
});

test('水木清华池 carries one label, 荷塘月色 names the pavilion only',()=>{
  const near=[...places.values()].filter(p=>p.point && Math.hypot(p.point[0]-1064,p.point[1]+1123)<40).map(p=>p.name);
  assert.ok(!near.includes('荷塘月色'),near.join(','));
  assert.deepEqual([...places.values()].filter(p=>/荷塘月色/.test(p.name)).map(p=>p.id),['node/9756407865']);
  assert.ok(!places.get('way/659826163').aliases.includes('荷塘月色'));
});

test('redirected duplicates are out of the index',()=>{
  for(const id of Object.keys(PLACE_REDIRECTS))assert.ok(!places.has(id),id);
});

test('the campus in view comes first, exact names before it, then the nearer place',()=>{
  const pkuView={campus:'pku',at:[0,150]},thuView={campus:'thu',at:[1250,-1100]};
  assert.equal(search('图书馆',pkuView)[0].id,'relation/3249649');
  assert.equal(search('图书馆',thuView)[0].id,'relation/20779765');
  // Over 燕园 every 北大 match precedes the Tsinghua libraries.
  const pku=search('图书馆',pkuView).map(p=>p.campus==='thu'?'thu':'pku');
  assert.equal(pku.indexOf('thu'),pku.lastIndexOf('pku')+1);
  assert.equal(search('日晷',thuView)[0].id,'node/941370303');
  assert.equal(search('日晷',pkuView)[0].id,'node/14285776653');
  // A campus named in the query wins over the view.
  assert.equal(search('清华一教',pkuView)[0].id,'way/79701306');
});
