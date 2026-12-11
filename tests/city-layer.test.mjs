import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {test} from 'node:test';

// The simplified city (tools/detail/city_blocks.py) against the roads the map draws
// (art/environment/city-streets.bin.gz ribbons and the measured corridors): no block on a
// carriageway (reviewer W1), no street tree on a carriageway or in a junction's mouth (W9, W10).
const root=new URL('../',import.meta.url);
const gz=name=>{const b=gunzipSync(readFileSync(new URL(name,root)));return new DataView(b.buffer,b.byteOffset,b.byteLength);};
const json=name=>JSON.parse(readFileSync(new URL(name,root),'utf8'));

function streets(){
  const v=gz('art/environment/city-streets.bin.gz'),out=[];let at=4;
  for(let i=0,n=v.getInt32(0,true);i<n;i++){
    const count=v.getUint16(at,true),half=v.getUint8(at+5)/8;let x=v.getInt32(at+6,true),z=v.getInt32(at+10,true);at+=14;
    const pts=[[x/4,z/4]];
    for(let k=1;k<count;k++){x+=v.getInt16(at,true);z+=v.getInt16(at+2,true);at+=4;pts.push([x/4,z/4]);}
    at+=count-1;out.push({pts,half});
  }
  return out;
}
function blocks(){
  const v=gz('art/environment/city-blocks.bin.gz'),out=[];let at=4;
  for(let i=0,n=v.getInt32(0,true);i<n;i++){
    const count=v.getUint16(at,true),lift=v.getUint8(at+7)/10;let x=v.getInt32(at+8,true),z=v.getInt32(at+12,true);at+=16;
    const pts=[[x/4,z/4]];
    for(let k=1;k<count;k++){x+=v.getInt16(at,true);z+=v.getInt16(at+2,true);at+=4;pts.push([x/4,z/4]);}
    out.push({pts,lift});
  }
  return out;
}
function trees(){
  const v=gz('art/environment/city-trees.bin.gz'),out=[];
  for(let i=0,n=v.getInt32(0,true);i<n;i++)out.push({x:v.getInt16(4+6*i,true)/4,z:v.getInt16(6+6*i,true)/4,kind:v.getUint8(9+6*i)});
  return out;
}
// Measured carriageway outlines (city_streets.py corridors()).
function corridors(){
  const out=[];
  for(const road of json('art/3d/surfaces.json').citySections){
    const xy=road.axis==='x'?(s,o)=>[s,o]:(s,o)=>[o,s];
    out.push([...road.sections.map(r=>xy(r[0],r[1])),...road.sections.slice().reverse().map(r=>xy(r[0],r[4]))]);
  }
  const rows=json('data/zhongguancun-avenue.json').sections;
  out.push([...rows.map(r=>[r[1],r[0]]),...rows.slice().reverse().map(r=>[r[3],r[0]])]);
  return out;
}
function inside([x,z],ring){
  let c=false;
  for(let i=0,j=ring.length-1;i<ring.length;j=i++){const [ax,az]=ring[i],[bx,bz]=ring[j];
    if((az>z)!==(bz>z)&&x<(bx-ax)*(z-az)/(bz-az)+ax)c=!c;}
  return c;
}
function segDist([x,z],[ax,az],[bx,bz]){
  const dx=bx-ax,dz=bz-az,l=dx*dx+dz*dz||1,t=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/l));
  return Math.hypot(x-ax-t*dx,z-az-t*dz);
}
// Uniform grid over segments for distance queries.
function segmentGrid(roads,cell=40){
  const grid=new Map();
  for(const r of roads)for(let i=0;i<r.pts.length-1;i++){
    const [a,b]=[r.pts[i],r.pts[i+1]],pad=r.half+15;
    for(let gx=Math.floor((Math.min(a[0],b[0])-pad)/cell);gx<=Math.floor((Math.max(a[0],b[0])+pad)/cell);gx++)
      for(let gz=Math.floor((Math.min(a[1],b[1])-pad)/cell);gz<=Math.floor((Math.max(a[1],b[1])+pad)/cell);gz++){
        const k=gx+','+gz;if(!grid.has(k))grid.set(k,[]);grid.get(k).push({a,b,half:r.half});
      }
  }
  return p=>grid.get(Math.floor(p[0]/cell)+','+Math.floor(p[1]/cell))??[];
}

const roads=streets(),corr=corridors();

test('no city block stands on a drawn carriageway',()=>{
  // Sample every ribbon on a 1 m lattice, 0.5 m inside its edges, against the ground-standing
  // blocks (elevated rail decks span the road on purpose); and the corridor outlines' samples.
  const cell=30,grid=new Map();
  for(const b of blocks()){
    if(b.lift>0)continue;
    const xs=b.pts.map(p=>p[0]),zs=b.pts.map(p=>p[1]);
    b.box=[Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)];
    for(let gx=Math.floor(b.box[0]/cell);gx<=Math.floor(b.box[2]/cell);gx++)for(let gz=Math.floor(b.box[1]/cell);gz<=Math.floor(b.box[3]/cell);gz++){
      const k=gx+','+gz;if(!grid.has(k))grid.set(k,[]);grid.get(k).push(b);}
  }
  const hit=p=>(grid.get(Math.floor(p[0]/cell)+','+Math.floor(p[1]/cell))??[]).find(b=>p[0]>=b.box[0]&&p[0]<=b.box[2]&&p[1]>=b.box[1]&&p[1]<=b.box[3]&&inside(p,b.pts));
  const bad=new Map();
  for(const r of roads){
    const w=r.half-.5;if(w<=0)continue;
    for(let i=0;i<r.pts.length-1;i++){
      const [ax,az]=r.pts[i],[bx,bz]=r.pts[i+1],l=Math.hypot(bx-ax,bz-az);if(l<1e-3)continue;
      const ux=(bx-ax)/l,uz=(bz-az)/l;
      for(let s=0;s<=l;s+=1)for(let o=-w;o<=w+1e-6;o+=Math.max(.5,w/4)){
        const p=[ax+ux*s-uz*o,az+uz*s+ux*o],b=hit(p);
        if(b)bad.set(b,p.map(v=>Math.round(v)));
      }
    }
  }
  for(const ring of corr){
    const xs=ring.map(p=>p[0]),zs=ring.map(p=>p[1]);
    for(let x=Math.min(...xs);x<=Math.max(...xs);x+=1.5)for(let z=Math.min(...zs);z<=Math.max(...zs);z+=1.5){
      const p=[x,z];if(!inside(p,ring))continue;const b=hit(p);if(b)bad.set(b,[Math.round(x),Math.round(z)]);}
  }
  assert.deepEqual([...bad.values()].slice(0,20),[],`${bad.size} blocks on a carriageway (sample points shown)`);
});

test('no street tree on a carriageway or in a junction mouth',()=>{
  const near=segmentGrid(roads);
  // Junctions: a vertex shared by polylines where one passes through, or three or more meet.
  const at=new Map();
  for(const [ri,r] of roads.entries())r.pts.forEach((p,i)=>{
    const k=Math.round(p[0]*2)+','+Math.round(p[1]*2);if(!at.has(k))at.set(k,{p,uses:[],half:0});
    const e=at.get(k);e.uses.push({ri,end:i===0||i===r.pts.length-1});e.half=Math.max(e.half,r.half);});
  const junctions=[...at.values()].filter(e=>new Set(e.uses.map(u=>u.ri)).size>1&&(e.uses.length>2||e.uses.some(u=>!u.end)));
  const jgrid=new Map(),JC=60;
  for(const j of junctions){const k=Math.floor(j.p[0]/JC)+','+Math.floor(j.p[1]/JC);if(!jgrid.has(k))jgrid.set(k,[]);jgrid.get(k).push(j);}
  const onRoad=[],inMouth=[];
  for(const t of trees()){
    const p=[t.x,t.z];
    if(near(p).some(s=>segDist(p,s.a,s.b)<s.half+1.5)||corr.some(r=>inside(p,r)))onRoad.push(p);
    if(t.kind!==2)continue;
    for(let gx=-1;gx<=1;gx++)for(let gz=-1;gz<=1;gz++)for(const j of jgrid.get((Math.floor(p[0]/JC)+gx)+','+(Math.floor(p[1]/JC)+gz))??[])
      if(Math.hypot(p[0]-j.p[0],p[1]-j.p[1])<.95*Math.hypot(j.half+2.6,j.half+8))inMouth.push(p);
  }
  assert.deepEqual(onRoad.slice(0,20),[],`${onRoad.length} trees within 1.5 m of a carriageway`);
  assert.deepEqual(inMouth.slice(0,20),[],`${inMouth.length} kerb trees in a junction mouth`);
});
