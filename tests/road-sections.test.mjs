import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const json=path=>JSON.parse(readFileSync(new URL('../'+path,import.meta.url)));
const data=json('art/tsinghua/road-sections.json');
function offset([x,z],line){
  let best=Infinity;
  for(let i=1;i<line.length;i++){
    const [ax,az]=line[i-1],[bx,bz]=line[i],n=(bx-ax)**2+(bz-az)**2,t=Math.max(0,Math.min(1,((x-ax)*(bx-ax)+(z-az)*(bz-az))/n));
    best=Math.min(best,Math.hypot(x-ax-(bx-ax)*t,z-az-(bz-az)*t));
  }
  return best;
}
// tools/tsinghua/road_sections.py must run again after ground.py or avenue_rows.py.
test('no tree or hedge stands on a measured carriageway',()=>{
  const scene=json('art/environment/scene.json'),trees=[...json('art/tsinghua/geography.json').trees,...scene.avenueTrees,...scene.extraTrees];
  for(const road of data.roads){
    // The ends of the centreline are square: only what lies beside it counts.
    const beside=p=>{const d=offset(p,road.line);return d<road.half+.25 && Math.min(...[road.line[0],road.line.at(-1)].map(e=>Math.hypot(p[0]-e[0],p[1]-e[1])))>road.half+1;};
    assert.deepEqual(trees.filter(t=>beside([t[1],t[2]])).map(t=>t.slice(0,3)),[],road.name);
    assert.deepEqual(scene.hedges.filter(run=>run.some(beside)),[],road.name);
  }
});
test('kerbs follow the edge of the carriageway',()=>{
  for(const run of data.kerbs)for(const p of run){
    const d=Math.min(...data.roads.map(road=>Math.abs(offset(p,road.line)-road.half)));
    assert.ok(d<.12,p.join(',')+' is '+d.toFixed(2)+' m off the kerb line');
  }
});
