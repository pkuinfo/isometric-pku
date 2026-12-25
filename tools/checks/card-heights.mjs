// Heights the place cards quote (art/tsinghua/places.json `heightNote`) against the landmarks the
// map draws. Most card figures come from satellite height rasters, which read the tree canopy over
// low courtyards (古月堂 was "23 m") and blur small halls; where a landmark was rebuilt from photos
// the card has to follow it. Every height is above the landmark's own ground, inside the footprint.
//
//   node tools/checks/card-heights.mjs [--write]     lists, or rewrites, the cards that disagree
import {readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {scene,build,landmarks,readJSON} from './harness.mjs';

export const LIMIT=3;   // metres: beyond the rasters' own error
const PUBLISHED=/公布|报审|设计者/;
// Figures a source or the module states outright, and what they measure.
export const STATED={
  'way/83799756':[48.25,'工程项目牌公布双拱顶高度'],
  'way/451335313':[24.4,'按正面照片中柱廊与人高比例估算'],
  'way/993282841':[8.15,'按 2021 年正面照片宽高比估算'],
};

const inside=(x,z,ring)=>{
  let c=false;
  for(let i=0,j=ring.length-1;i<ring.length;j=i++){
    const [a,b]=ring[i],[d,e]=ring[j];
    if((b>z)!==(e>z) && x<(d-a)*(z-b)/(e-b)+a)c=!c;
  }
  return c;
};

// Roof heights over a footprint, seen from above: {middle (median), main (90th percentile), peak}.
function roof(triangles,rings,ground){
  const xs=rings[0].map(p=>p[0]),zs=rings[0].map(p=>p[1]),x0=Math.min(...xs),z0=Math.min(...zs);
  const w=Math.max(...xs)-x0,d=Math.max(...zs)-z0,step=Math.max(.4,Math.sqrt(w*d/6000));
  const nx=Math.ceil(w/step),nz=Math.ceil(d/step),top=new Float64Array(nx*nz).fill(-Infinity);
  for(const [A,B,C] of triangles){
    const area=(B[2]-C[2])*(A[0]-C[0])+(C[0]-B[0])*(A[2]-C[2]);
    if(Math.abs(area)<1e-6)continue;
    const cell=(v,o)=>Math.floor((v-o)/step-.5);
    const i0=Math.max(0,cell(Math.min(A[0],B[0],C[0]),x0)),i1=Math.min(nx-1,cell(Math.max(A[0],B[0],C[0]),x0)+1);
    const j0=Math.max(0,cell(Math.min(A[2],B[2],C[2]),z0)),j1=Math.min(nz-1,cell(Math.max(A[2],B[2],C[2]),z0)+1);
    for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){
      const x=x0+(i+.5)*step-C[0],z=z0+(j+.5)*step-C[2];
      const u=((B[2]-C[2])*x+(C[0]-B[0])*z)/area,v=((C[2]-A[2])*x+(A[0]-C[0])*z)/area;
      if(u<0 || v<0 || u+v>1)continue;
      top[j*nx+i]=Math.max(top[j*nx+i],u*A[1]+v*B[1]+(1-u-v)*C[1]-ground);
    }
  }
  const heights=[];
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
    const x=x0+(i+.5)*step,z=z0+(j+.5)*step,h=top[j*nx+i];
    if(h>2.5 && inside(x,z,rings[0]) && !rings.slice(1).some(r=>inside(x,z,r)))heights.push(h);   // above any yard paving
  }
  if(!heights.length)return null;
  heights.sort((a,b)=>a-b);
  const at=f=>heights[Math.floor(f*(heights.length-1))];
  return {middle:at(.5),main:at(.9),peak:at(1)};
}

// [{id, name, card, height, basis}] for every card that disagrees with its landmark.
export async function cardHeights({regions,height}=scene()){
  const plans=readJSON('art/tsinghua/plans.json'),places=new Map(readJSON('art/tsinghua/places.json').map(p=>[p.id,p]));
  const region=regions.find(r=>r.campus==='thu'),wrong=[];
  for(const spec of landmarks.REGISTRY){
    if(!spec.load || spec.campus!=='thu' || !spec.replaces.length)continue;
    const object=await build(spec,regions,height,{detail:0});
    if(!object)continue;
    object.updateMatrixWorld(true);
    const triangles=[];
    object.traverse(mesh=>{
      if(!mesh.isMesh)return;
      const p=mesh.geometry.attributes.position,index=mesh.geometry.index?.array,m=mesh.matrixWorld.elements;
      const corner=i=>{const x=p.getX(i),y=p.getY(i),z=p.getZ(i);return [0,1,2].map(k=>m[k]*x+m[k+4]*y+m[k+8]*z+m[k+12]);};
      for(let i=0,n=index?index.length:p.count;i<n;i+=3)triangles.push([0,1,2].map(k=>corner(index?index[i+k]:i+k)));
    });
    for(const id of spec.replaces){
      const place=places.get(id),rings=plans[id]?.map,row=region.models.find(m=>m.id===id);
      if(!place?.heightNote || !rings || !row)continue;
      const card=parseFloat(place.heightNote),stated=STATED[id];
      if(stated){if(card!==stated[0])wrong.push({id,name:place.name,card,height:stated[0],basis:stated[1]});continue;}
      const drawn=PUBLISHED.test(place.heightNote)?null:roof(triangles,rings,row.bounds[1]);
      if(drawn && (card>drawn.peak+LIMIT || card<drawn.middle-LIMIT))
        wrong.push({id,name:place.name,card,height:Math.round(drawn.main*10)/10,basis:'按参考照片与航片建模的主屋面估高，未实测'});
    }
  }
  return wrong;
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const wrong=await cardHeights();
  for(const w of wrong)console.log(`${w.name} (${w.id}): card ${w.card} m, landmark ${w.height} m`);
  if(process.argv.includes('--write')){
    const url=new URL('../../art/tsinghua/places.json',import.meta.url),places=JSON.parse(readFileSync(url));
    for(const w of wrong){
      const place=places.find(p=>p.id===w.id);
      place.heightNote=`${w.height} 米 · ${w.basis}`;
      delete place.guide;   // it linked the source of the old figure
    }
    writeFileSync(url,JSON.stringify(places)+(readFileSync(url,'utf8').endsWith('\n')?'\n':''));
  }
}
