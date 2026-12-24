import assert from 'node:assert/strict';
import {existsSync,readFileSync,readdirSync} from 'node:fs';
import {gunzipSync,inflateSync} from 'node:zlib';
import {test} from 'node:test';
import {terrainGrid} from '../src/orbit/terrain-grid.js';

// The map draws the two campuses only. Off the campus ground there are no buildings, trees or park
// paths: just the roads, on a calm ground that fades out from the campus edge (orbit-shadow.js
// `cityInk`). "Campus" is the PKU-3D map area (data/campus.geojson `boundary`) and Tsinghua's
// mapped campus area (art/tsinghua/campus.geojson `extent`); tools/detail/campus_extent.py flags
// catalog models outside both. These tests hold that rule on the shipped data and sources.
const root=new URL('../',import.meta.url);
const text=name=>readFileSync(new URL(name,root),'utf8');
const json=name=>JSON.parse(text(name));
const local=([lon,lat])=>[(lon-116.304)*85403.82,(39.992-lat)*111034.48];

function inside([x,z],ring){
  let c=false;
  for(let i=0,j=ring.length-1;i<ring.length;j=i++){const [ax,az]=ring[i],[bx,bz]=ring[j];
    if((az>z)!==(bz>z)&&x<(bx-ax)*(z-az)/(bz-az)+ax)c=!c;}
  return c;
}
// Campus areas as outer rings in local metres (neither source has holes).
const pkuArea=json('data/campus.geojson').features.filter(f=>f.properties.kind==='boundary').map(f=>f.geometry.coordinates[0].map(local));
const thuArea=json('art/tsinghua/campus.geojson').features.filter(f=>f.properties.kind==='extent').flatMap(f=>f.geometry.coordinates.map(p=>p[0].map(local)));
const campus=[...pkuArea,...thuArea];
const onCampus=p=>campus.some(ring=>inside(p,ring));
// Share of a footprint inside the campus areas, on a lattice of at least ~200 samples.
function share(ring){
  const xs=ring.map(p=>p[0]),zs=ring.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...zs),z1=Math.max(...zs);
  const step=Math.max(.25,Math.sqrt((x1-x0)*(z1-z0)/400));
  let all=0,inCampus=0;
  for(let x=x0+step/2;x<x1;x+=step)for(let z=z0+step/2;z<z1;z+=step){
    if(!inside([x,z],ring))continue;
    all++;if(onCampus([x,z]))inCampus++;
  }
  return all?inCampus/all:Number(onCampus([(x0+x1)/2,(z0+z1)/2]));
}
const box=([x0,,z0,x1,,z1])=>[[x0,z0],[x1,z0],[x1,z1],[x0,z1]];

// art/tsinghua/ground-extent.png: 8-bit grey, signed distance to the campus ground's edge
// (metres × 4 + 128) on the Tsinghua terrain bounds.
function groundExtent(){
  const png=readFileSync(new URL('art/tsinghua/ground-extent.png',root));
  const width=png.readUInt32BE(16),height=png.readUInt32BE(20);
  assert.deepEqual([png[24],png[25],png[28]],[8,0,0],'8-bit grey, not interlaced');
  const chunks=[];
  for(let at=8;at<png.length;){const n=png.readUInt32BE(at);if(png.toString('latin1',at+4,at+8)==='IDAT')chunks.push(png.subarray(at+8,at+8+n));at+=12+n;}
  const raw=inflateSync(Buffer.concat(chunks)),px=new Uint8Array(width*height);
  for(let y=0;y<height;y++){
    const type=raw[y*(width+1)],row=raw.subarray(y*(width+1)+1,(y+1)*(width+1)),up=y?px.subarray((y-1)*width,y*width):null;
    for(let x=0;x<width;x++){
      const a=x?px[y*width+x-1]:0,b=up?up[x]:0,c=x&&up?up[x-1]:0;
      const paeth=()=>{const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);return pa<=pb&&pa<=pc?a:pb<=pc?b:c;};
      px[y*width+x]=(row[x]+[0,a,b,(a+b)>>1,paeth()][type])&255;
    }
  }
  const [w,n,e,s]=json('art/tsinghua/geography.json').bounds;
  return (x,z)=>{
    const u=Math.floor((x-w)/(e-w)*width),v=Math.floor((z-n)/(s-n)*height);
    return u<0||v<0||u>=width||v>=height?-99:(px[v*width+u]-128)/4;
  };
}

function streets(){
  const b=gunzipSync(readFileSync(new URL('art/environment/city-streets.bin.gz',root))),v=new DataView(b.buffer,b.byteOffset,b.byteLength),out=[];let at=4;
  for(let i=0,n=v.getInt32(0,true);i<n;i++){
    const count=v.getUint16(at,true),half=v.getUint8(at+5)/8;let x=v.getInt32(at+6,true),z=v.getInt32(at+10,true);at+=14;
    const pts=[[x/4,z/4]];
    for(let k=1;k<count;k++){x+=v.getInt16(at,true);z+=v.getInt16(at+2,true);at+=4;pts.push([x/4,z/4]);}
    at+=count-1;out.push({pts,half});
  }
  // Deck heights of 北四环's interchanges (tools/detail/city_ramps.py), metres above the terrain.
  for(let k=v.getInt32(at,true),i=at+4;k>0;k--){
    const r=out[v.getInt32(i,true)],n=r.pts.length;i+=4;
    r.lift=Array.from({length:n},(_,j)=>v.getUint16(i+2*j,true)/100);i+=2*n;r.edges=b.subarray(i,i+n-1);i+=n-1;at=i;
  }
  assert.equal(at,b.length,'city-streets.bin.gz read to its end');
  return out;
}

const thu=json('art/tsinghua/catalog.json').models,pku=json('art/3d/catalog.json').models;
const outlines=new Map(json('art/tsinghua/campus.geojson').features.filter(f=>f.properties.kind==='building'&&f.id).map(f=>[f.id,f.geometry.coordinates[0].map(local)]));

test('no building, tree or park-path layer ships for the city around the campuses',()=>{
  for(const name of ['art/environment/city-blocks.bin.gz','art/environment/city-trees.bin.gz','art/environment/city-paths.bin.gz','src/orbit/orbit-city-blocks.js'])
    assert.ok(!existsSync(new URL(name,root)),`${name} is back`);
  const sources=readdirSync(new URL('src/orbit/',root)).filter(f=>f.endsWith('.js'));
  for(const f of sources)assert.doesNotMatch(text('src/orbit/'+f),/city-(blocks|trees|paths)\.bin|createCity(Blocks|Trees|Paths)/,`src/orbit/${f} loads a city layer`);
  // The roads are still drawn, by their own module.
  assert.match(text('src/orbit/orbit.js'),/createCityStreets\(/);
});

test('every Tsinghua model stands on the campus, or is flagged outside and not drawn',()=>{
  const wrong=[];
  for(const m of thu){
    const s=share(outlines.get(m.id)??box(m.bounds));
    if((s<.5)!==Boolean(m.outside))wrong.push(`${m.id} share ${s.toFixed(2)} outside=${Boolean(m.outside)}`);
  }
  assert.deepEqual(wrong,[]);
  // The flagged models are exactly the edge-fill blocks once added as city context.
  const edge=json('data/edge-buildings.json').buildings.map(b=>b.id).sort();
  assert.deepEqual(thu.filter(m=>m.outside).map(m=>m.id).sort(),edge);
  // The viewer hides them and leaves them out of the place list.
  const orbit=text('src/orbit/orbit.js');
  assert.match(orbit,/if\(m\.outside\)a\.replace\(m\.id,true\)/);
  assert.match(orbit,/!offCampus\.has\(p\.id\)/);
});

test('every PKU model belongs to the PKU map area',()=>{
  // The PKU-3D models are the PKU map: none is flagged, and each stands in or against the map
  // area (some twenty blocks on its rim reach over the hand-drawn boundary line, 资源宾馆 and
  // 博雅国际酒店 farthest; none lies beyond 80 m of it).
  assert.deepEqual(pku.filter(m=>m.outside).map(m=>m.id),[]);
  const ring=pkuArea[0],far=[];
  const dist=([x,z])=>{let d=Infinity;for(let i=0;i<ring.length;i++){const [ax,az]=ring[i],[bx,bz]=ring[(i+1)%ring.length],dx=bx-ax,dz=bz-az,t=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz||1)));d=Math.min(d,Math.hypot(x-ax-t*dx,z-az-t*dz));}return d;};
  for(const m of pku){const c=[(m.bounds[0]+m.bounds[3])/2,(m.bounds[2]+m.bounds[5])/2];if(!inside(c,ring)&&dist(c)>80)far.push(`${m.id} ${c.map(Math.round)} ${Math.round(dist(c))} m out`);}
  assert.deepEqual(far,[]);
});

test('landmark street blocks stand on a campus',()=>{
  // Coarse blocks drawn by the street-scene landmarks (lib/street.js cityBlock): `pts` outlines.
  const bad=[];let blocks=0;
  for(const dir of ['pku','thu'])for(const f of readdirSync(new URL(`src/orbit/landmarks/${dir}/`,root))){
    const src=text(`src/orbit/landmarks/${dir}/${f}`);
    if(!/cityBlock\(/.test(src))continue;
    for(const m of src.matchAll(/\{pts:(\[\[[-\d.,\[\]]+\]\])/g)){
      blocks++;const s=share(JSON.parse(m[1]));
      if(s<.5)bad.push(`${dir}/${f} ${m[1].slice(0,40)}… share ${s.toFixed(2)}`);
    }
  }
  assert.ok(blocks>=4,`blocks checked: ${blocks}`);
  assert.deepEqual(bad,[]);
});

test('the campus ground holds the campus models and not the blocks outside',()=>{
  const sd=groundExtent(),off=[],claimed=[];
  // 博雅国际酒店's block stands inside 圆明园's mapped park outline, which ground_extent.py cuts out.
  const ON_PARK=new Set(['way/880624074']);
  for(const m of [...pku,...thu]){
    const c=[m.origin[0],m.origin[2]],d=sd(...c);
    // The shader runs the ground 10 m past the stored edge (orbit-geography.js `built`).
    if(!m.outside&&d<-10&&!ON_PARK.has(m.id))off.push(`${m.id} ${c.map(Math.round)} ${d} m`);
  }
  assert.deepEqual(off,[],'models standing off the campus ground');
  // 五道口's 东升大厦 block (the widest group of former edge-fill models) is city ground again.
  for(const id of ['way/33457835','way/207890268','way/1004693616']){
    const m=thu.find(m=>m.id===id);assert.ok(m?.outside,id);
    if(sd(m.origin[0],m.origin[2])>=0)claimed.push(id);
  }
  assert.deepEqual(claimed,[],'former edge-fill blocks still on campus ground');
});

test('the city ground fades by distance and the roads do not fade with it',()=>{
  const shadow=text('src/orbit/orbit-shadow.js'),roads=text('src/orbit/orbit-city-streets.js');
  // Ground, park and lamp pools follow city-land's fade channel (land.b).
  assert.match(shadow,/mix\(mix\(CITY_PALE,CITY_NIGHT,night\),mix\(CITY_GROUND,CITY_PARK,land\.r\*CITY_PARK_SHARE\),land\.b\)/);
  // So do its gloss and occlusion: the campus granite's own light at the ground's edge (no tone step
  // there, U8), matte city far out.
  assert.match(shadow,/surfaceLightFill\(ink,p,vec3\(0\.,1\.,0\.\),mix\(\.35,\.78,land\.b\),\.65,land\.b\*land\.b,\.80,\.02\*land\.b,\.30\*land\.b,land\.b>0\.\)/);
  // The street ribbons read neither the land raster nor the view span for their own ink.
  assert.doesNotMatch(roads,/landSample|envLandMap/);
  assert.match(text('tools/detail/ground_extent.py'),/def city_fade\(/);
});

test('the roads run on well past both campuses',()=>{
  const all=streets();
  assert.ok(all.length>5000,`street ribbons: ${all.length}`);
  // Carriageway length more than 300 m off either campus area's bounding box, by side.
  const xs=campus.flat().map(p=>p[0]),zs=campus.flat().map(p=>p[1]);
  const hull=[Math.min(...xs)-300,Math.min(...zs)-300,Math.max(...xs)+300,Math.max(...zs)+300];
  const beyond={west:0,north:0,east:0,south:0};
  for(const r of all)for(let i=1;i<r.pts.length;i++){
    const [ax,az]=r.pts[i-1],[bx,bz]=r.pts[i],l=Math.hypot(bx-ax,bz-az),x=(ax+bx)/2,z=(az+bz)/2;
    if(x<hull[0])beyond.west+=l;else if(x>hull[2])beyond.east+=l;
    if(z<hull[1])beyond.north+=l;else if(z>hull[3])beyond.south+=l;
  }
  for(const [side,metres] of Object.entries(beyond))assert.ok(metres>20000,`${side}: ${Math.round(metres)} m of road beyond the campuses`);
  // The measured arterial corridors beside the campuses are still in the data.
  const names=json('art/3d/surfaces.json').citySections.map(s=>s.name??s.id??'');
  assert.ok(json('art/3d/surfaces.json').citySections.length>=3,`city corridors: ${names}`);
  assert.ok(json('data/zhongguancun-avenue.json').sections.length>50);
});

test('interchange decks clear the roads under them and meet the roads they join',()=>{
  const raw=readFileSync(new URL('art/tsinghua/terrain-delta.dat',root));
  const {height}=terrainGrid(json('art/tsinghua/geography.json'),raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.length));
  const roads=streets().filter(r=>r.pts.some(([x,z])=>x>-1800&&x<200&&z>600&&z<1600));
  const level=(r,i,t=0)=>{
    const [x,z]=r.pts[i],a=height(x,z)+(r.lift?.[i]??0);if(!t)return a;
    const [u,w]=r.pts[i+1];return a+(height(u,w)+(r.lift?.[i+1]??0)-a)*t;
  };
  const lifted=roads.filter(r=>r.lift);assert.ok(lifted.length>=40,`lifted ribbons: ${lifted.length}`);
  const low=[],apart=[];let crossings=0;
  for(const r of lifted){
    for(const o of roads){
      if(o===r)continue;
      for(let i=1;i<r.pts.length;i++)for(let j=1;j<o.pts.length;j++){
        const [a,b]=[r.pts[i-1],r.pts[i]],[c,d]=[o.pts[j-1],o.pts[j]];
        const rx=b[0]-a[0],rz=b[1]-a[1],sx=d[0]-c[0],sz=d[1]-c[1],cross=rx*sz-rz*sx;
        if(Math.abs(cross)<=.2*Math.hypot(rx,rz)*Math.hypot(sx,sz))continue;
        const t=((c[0]-a[0])*sz-(c[1]-a[1])*sx)/cross,u=((c[0]-a[0])*rz-(c[1]-a[1])*rx)/cross;
        if(t<.001||t>.999||u<.001||u>.999)continue;
        const gap=Math.abs(level(r,i-1,t)-level(o,j-1,u));
        // Either one road passes over the other (3.5 m at least: a 2 m signed limit plus the girder)
        // or they cross at the same level.
        crossings++;if(gap>.3&&gap<3.5)low.push(`${a.map(Math.round)} gap ${gap.toFixed(1)}`);
      }
    }
    for(const i of [0,r.pts.length-1]){
      const p=r.pts[i],near=roads.filter(o=>o!==r).flatMap(o=>o.pts.flatMap((q,k)=>Math.hypot(q[0]-p[0],q[1]-p[1])<.5?[level(o,k)]:[]));
      if(near.length&&!near.some(y=>Math.abs(y-level(r,i))<.15))apart.push(`${p.map(Math.round)} ${level(r,i).toFixed(2)} vs ${near.map(y=>y.toFixed(2))}`);
    }
  }
  assert.ok(crossings>=50,`crossings checked: ${crossings}`);
  assert.deepEqual(low,[],'crossings without clearance');
  assert.deepEqual(apart,[],'ribbons whose ends do not meet');
});
