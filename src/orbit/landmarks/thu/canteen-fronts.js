// Forecourts of the main Tsinghua canteens: bike seas nose-in to a clipped hedge, planters at
// the doors (U10: the parasols once drawn on 清芬园's apron are gone — no photo of the entrance shows
// any; its forecourt is a timber deck with planters), and at 桃李园 only bikes and planters, since its glazed front is a curve the hedge line would not
// follow. Front lines come from the voxel footprints (art/tsinghua/catalog.json) and the side each
// landmark module faces; counts are photo estimates (±30 %). World coordinates, +x east, +z south.
import {bikeRow,hedge,planter,parasol} from '../lib/forecourt.js';

const FRONTS={
  guanchou:{a:[1073.8,-1536],b:[1073.8,-1481],out:[1,0],door:.5,doorW:10,bikes:[[.04,.36],[.64,.96]]},
  qingfen:{a:[1517.8,-1444],b:[1517.8,-1351],out:[-1,0],door:.5,doorW:10,bikes:[[.04,.34],[.66,.96]]},
  taoli:{a:[1390.6,-2000],b:[1390.6,-1938],out:[1,0],door:.5,doorW:12,noHedge:true,bikes:[[.04,.34],[.66,.96]]},
};

function forecourt(ctx,parts,f){
  const {detail}=ctx,len=Math.hypot(f.b[0]-f.a[0],f.b[1]-f.a[1]),ux=(f.b[0]-f.a[0])/len,uz=(f.b[1]-f.a[1])/len;
  const at=(t,d)=>[f.a[0]+ux*t*len+f.out[0]*d,f.a[1]+uz*t*len+f.out[1]*d];
  const dl=(f.door*len-f.doorW/2)/len,dr=(f.door*len+f.doorW/2)/len;
  if(!f.noHedge){hedge(parts,ctx,at(.04,1.6),at(dl-.02,1.6));hedge(parts,ctx,at(dr+.02,1.6),at(.96,1.6));}
  planter(parts,ctx,...at(dl+.012,2.3),detail);planter(parts,ctx,...at(dr-.012,2.3),detail);
  for(const [t0,t1] of f.bikes)bikeRow(parts,ctx,at(t0,3.4),at(t1,3.4),f.out,detail,Math.round(t0*100));
  if(!detail)return;
  if(f.parasols)for(let i=0;i<f.parasols;i++){const t=i<2?dl-.02-(i+.5)*(3.4/len):dr+.02+(i-1.5)*(3.4/len);parasol(parts,ctx,...at(t,7.5),detail,i);}
}

function module(id,key,at){
  return {id,campus:'thu',replaces:[],at,radius:52,
    build(ctx){
      const {THREE:T}=ctx,group=new T.Group(),parts=[];
      forecourt(ctx,parts,FRONTS[key]);
      group.add(ctx.merge(parts,ctx.material({snow:.9,flat:true,fill:.4})));
      return group;
    }};
}

export const GUANCHOU=module('thu-guanchou-front','guanchou',[1079,-1508]);
export const QINGFEN=module('thu-qingfen-front','qingfen',[1512,-1398]);
export const TAOLI=module('thu-taoli-front','taoli',[1396,-1969]);
