import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {applyPlaceFixes,createPlaceSearch,PLACE_REDIRECTS} from '../src/shared/campus-place-aliases.js';
import {placeSummary,quarterOf,tidyName} from '../src/shared/place-names.js';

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

// What students type, in the opening view of both campuses → the first result.
// Sources for the everyday names are in SOURCES.md 「地点别名」.
const BOTH={campus:null};
const PKU=[
  ['图书馆','relation/3249649'],['总图','relation/3249649'],['北大图书馆','relation/3249649'],['理教','way/444991872'],
  ['一教','way/226702307'],['二教','way/240825557'],['2教','way/240825557'],['三教','way/240825556'],['北大四教','way/240825555'],
  ['文史','way/372944573'],['地学','way/445012603'],['电教','way/445012606'],['理科1号楼','relation/13059307'],['理科二号楼','relation/14962081'],
  ['百讲','way/188711087'],['新太阳','way/445016209'],['邱德拔','way/33457546'],['一体','way/240832226'],['二体','way/226703041'],['五四操场','relation/20442151'],
  ['学一','way/372945805'],['学五','way/240832243'],['学5','way/240832243'],['农园','relation/21822650'],['家园食堂','way/444894329'],['燕南食堂','way/446944417'],
  ['松林','way/444894328'],['佟园','way/445016204'],['勺园食堂','way/445016203'],['艺园','way/188712163'],
  ['36楼','way/240825543'],['28楼','way/240832247'],['42','way/240825542'],['45甲','way/272303337'],['34A','way/240825544'],
  ['61楼','way/849765891'],['畅春园60楼','way/849765894'],['畅春新园3号楼','way/1059201204'],['东门','node/2748949454'],['北大南门','node/380722026'],
  ['静园草坪','precinct/14'],['未名湖','relation/21716245'],['快递','node/10709405911'],['麦叔','node/13049621901'],
];
const THU=[
  ['紫操','way/32954864'],['东操','way/32954674'],['西操','way/32954848'],['综体','way/83799756'],['文图','way/226671429'],['法图','way/817157928'],
  ['北馆','way/852646108'],['西馆','relation/20779764'],['老馆','relation/20779765'],['清华图书馆','relation/20779765'],['美术图书馆','node/11106067177'],
  ['罗姆楼','way/155287911'],['伟伦楼','way/84653293'],['经管学院','way/84653293'],['FIT楼','relation/15536989'],['主楼','way/79699845'],
  ['五教','way/79701105'],['六教','group/thu-6jiao'],['清华三教','way/79701125'],['新清','way/158112141'],['大礼堂','way/33457842'],['C楼','way/79697037'],
  ['万人食堂','way/33432033'],['清芬','way/544328791'],['听涛','way/80342046'],['桃李','way/79696971'],['紫荆园','way/79696970'],['玉树','way/226936600'],['芝兰','way/226936599'],['十食堂','way/80342046'],
  ['气膜馆','way/83892658'],['艺博','way/451335313'],['游泳馆','way/79699801'],['二校门','way/993282841'],['清华东门','node/1363454895'],['清华蒙民伟楼','way/80341746'],
  ['紫荆1号楼','way/79696972'],['紫荆14','way/84644281'],['1号楼','way/84112067'],['14号楼','way/83892621'],['32号楼','way/79793749'],['37号楼','way/79793750'],['苏世民','relation/15774593'],['照澜院','way/1059596760'],
];
for(const [campus,table] of Object.entries({PKU,THU}))test(`${campus}: what students type finds the place first (${table.length} queries)`,()=>{
  const wrong=table.map(([q,id])=>[q,id,search(q,BOTH)[0]?.id]).filter(([,id,got])=>id!==got);
  assert.deepEqual(wrong,[],wrong.map(([q,id,got])=>`${q}: expected ${id} (${places.get(id)?.name}), got ${got} (${places.get(got)?.name})`).join('\n'));
});

test('every mapped dormitory number is found',()=>{
  const first=q=>search(q,BOTH)[0];
  // 北大: 33楼 and 61甲 are in use but not on the map.
  for(const n of [...Array(21).keys()].map(i=>i+28).filter(n=>n!==33))for(const q of [n+'楼','北大'+n+'楼']){
    const p=first(q);assert.ok(p && p.campus!=='thu' && quarterOf(p)?.name==='燕园' && p.name.includes(n),q+' → '+p?.name);
  }
  for(let n=57;n<=65;n++)assert.equal(quarterOf(first(n+'楼'))?.name,'畅春园',n+'楼');
  for(let n=1;n<=4;n++)assert.equal(quarterOf(first('畅春新园'+n+'号楼'))?.name,'畅春新园');
  for(let n=1;n<=9;n++)assert.match(first('勺园'+n+'号楼').name,new RegExp('^勺园'+n));
  for(let n=1;n<=37;n++){const p=first(n+'号楼');assert.ok(p.campus==='thu' && quarterOf(p)?.name==='南区' && p.name.includes(n),n+'号楼 → '+p.name);}
  for(let n=1;n<=23;n++)for(const q of ['紫荆'+n+'号楼','紫荆公寓'+n+'号楼','紫荆'+n+'号'])assert.equal(first(q)?.name,'紫荆学生公寓'+n+'号楼',q);
});

test('a plain name gives both campuses\' main places before places containing the word',()=>{
  assert.deepEqual(search('图书馆',BOTH).slice(0,2).map(p=>p.id),['relation/3249649','relation/20779765']);
  for(const q of ['一教','二教','三教','四教','东门','西门','南门','校医院','日晷'])assert.equal(new Set(search(q,BOTH).slice(0,2).map(p=>p.campus||'pku')).size,2,q);
});

test('unnamed, bare-number, English-note and epidemic entries stay out of search',()=>{
  const listed=search('').filter(p=>!p.unlisted);
  for(const p of listed)assert.doesNotMatch(p.name,/未命名|核酸|^\d+$|园区道路/,p.id);
  for(const q of ['核酸','未命名','chess','guard','18997426','保安'])assert.deepEqual(search(q,BOTH),[],q);
  assert.ok(!search('6楼',BOTH).some(p=>/[1-9]6楼/.test(p.name)));
  assert.equal(search('中关村北大街',BOTH).filter(p=>p.name==='中关村北大街').length,1);
  assert.deepEqual(tidyName({id:'way/1',name:'未命名建筑 1',district:'未命名建筑'}),{id:'way/1',name:'未命名建筑',aliases:[],unlisted:true,district:'建筑'});
});

test('the card line is plain, without data provenance',()=>{
  assert.equal(placeSummary({name:'电子工程馆',heightNote:'27.7 米 · CNBH 2020 屋面中位估高'},['罗姆楼']),'高约 28 米 · 又称 罗姆楼');
  assert.equal(placeSummary({name:'综合体育馆',heightNote:'29 米 · 施工文件公布双拱顶标高'}),'体育馆 · 高 29 米');
  assert.equal(placeSummary({name:'食品加工中心',heightNote:'9.6 米 · 类型默认估高，待核'}),'');
  for(const p of places.values())assert.doesNotMatch(placeSummary(p),/CNBH|CMAB|待核|估|undefined/,p.id);
});
