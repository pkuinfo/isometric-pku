// Grounding check (node, no browser): nothing the map draws may hang over the ground.
//   models:    every catalog model's wall feet (detail mesh) against the visible ground
//   landmarks: every landmark build (top detail): the lowest geometry per 0.5 m cell on its base
//              plane against the ground (the r96 browser audit's "gap")
//   sheds:     every bike-shed post foot
// A row's gap is the largest height of a wall / base / post foot over the ground (m).
// usage: node tools/checks/grounding.mjs [limit=0.15]   (exit 1 on a floater)
import {scene,surface,wallFeet,build,landmarks,readJSON} from './harness.mjs';
import {shedPosts} from '../../src/orbit/street-life-sheds.js';

export const LIMIT=.15;

export function modelGaps({height,regions}){
  const rows=[];
  for(const region of regions){
    const ground=surface(region,height);
    for(const m of region.models){
      const {feet,base}=wallFeet(region.folder,m);
      let gap=-Infinity,at=null;
      for(const [x,z] of feet){const d=base-ground(x,z);if(d>gap){gap=d;at=[+x.toFixed(1),+z.toFixed(1)];}}
      rows.push({kind:'model',campus:region.campus,id:m.id,gap:+gap.toFixed(2),at});
    }
  }
  return rows;
}

// Per 0.5 m cell lowest vertex; cells at or below the anchor level (+0.12 m) are meant to stand
// on the ground (higher ones are eaves, bridges, roofs).
export function objectGap(object,ground,level){
  const cells=new Map(),v=new object.position.constructor();
  object.traverse(o=>{
    if(!o.isMesh || !o.visible || !o.geometry.attributes.position)return;
    const P=o.geometry.attributes.position;
    for(let i=0;i<P.count;i++){
      v.fromBufferAttribute(P,i).applyMatrix4(o.matrixWorld);
      const k=Math.floor(v.x*2)+','+Math.floor(v.z*2);
      if(!(cells.get(k)<=v.y))cells.set(k,v.y);
    }
  });
  let base=Infinity;for(const y of cells.values())base=Math.min(base,y);
  let gap=-Infinity,at=null;
  for(const [k,y] of cells){
    if(y-level>.12)continue;
    const [i,j]=k.split(',').map(Number),x=(i+.5)/2,z=(j+.5)/2,d=y-ground(x,z);
    if(d>gap){gap=d;at=[+x.toFixed(1),+z.toFixed(1)];}
  }
  return {gap:+gap.toFixed(2),at,base:+base.toFixed(2)};
}

export async function landmarkGaps({height,regions},filter=()=>true){
  const rows=[];
  for(const spec of landmarks.REGISTRY){
    if(!spec.load || !filter(spec))continue;
    const region=regions.find(r=>r.campus===spec.campus);
    const object=await build(spec,regions,height,{detail:2});
    if(!object || !object.userData.footing)continue;   // footing:false: floats by design (lotus leaves)
    rows.push({kind:'landmark',id:spec.id,...objectGap(object,surface(region,height),object.userData.anchorGround)});
    landmarks.disposeObject(object);
  }
  return rows;
}

export function shedGaps({height}){
  const rows=[];
  for(const shed of readJSON('art/environment/street-life.json').sheds||[]){
    let gap=-Infinity,at=null;
    for(const [x,y,z] of shedPosts(shed,height)){const d=y-height(x,z);if(d>gap){gap=d;at=[+x.toFixed(1),+z.toFixed(1)];}}
    rows.push({kind:'shed',id:`shed@${shed[0].toFixed(0)},${shed[1].toFixed(0)}`,gap:+gap.toFixed(2),at});
  }
  return rows;
}

if(import.meta.url===`file://${process.argv[1]}`){
  const limit=Number(process.argv[2]??LIMIT),s=scene();
  const rows=[...modelGaps(s),...shedGaps(s),...await landmarkGaps(s)];
  const bad=rows.filter(r=>r.gap>limit).sort((a,b)=>b.gap-a.gap);
  for(const r of bad)console.log('FLOAT',r.kind,r.campus||'',r.id,'gap',r.gap,'at',JSON.stringify(r.at));
  const count=kind=>`${rows.filter(r=>r.kind===kind).length} ${kind}s, ${bad.filter(r=>r.kind===kind).length} over ${limit} m`;
  console.log(['model','landmark','shed'].map(count).join('; '));
  process.exitCode=bad.length?1:0;
}
