// Forecourts of the main PKU canteens — what the photos show in front of the doors and the
// landmark modules left empty: a sea of parked bikes nose-in to a clipped hedge, granite planters
// at the entrance ($S/refs/critique6/pku_jiayuan_ref.jpg, pku_xuewu_ref.jpg; 学五's breakfast stalls stand under
// parasols on the apron). Front lines come from the voxel footprints (art/3d/catalog.json) and
// the fronts the landmark modules face (view azimuths); bike counts and stall numbers are photo
// estimates (±30 %). World coordinates, +x east, +z south. 家园食堂 has no banners: none of the
// photos shows them, and drawn on this old front line (12 m south of the rebuilt colonnade) they
// stood as four unexplained red posts in the forecourt (critique V5).
import {bikeRow,hedge,planter,banner,parasol} from '../lib/forecourt.js';

// a→b runs along the front from west to east; out points away from the building (south).
const FRONTS={
  xuewu:{a:[-291,501.6],b:[-250,501.6],out:[0,1],door:.5,doorW:9,parasols:4,bikes:[[.04,.36],[.64,.96]]},
  xueyi:{a:[-233,651.1],b:[-158,651.1],out:[0,1],door:.5,doorW:8,bikes:[[.03,.4],[.6,.97]]},
  jiayuan:{a:[-229,599.1],b:[-157,599.1],out:[0,1],door:.52,doorW:14,bikes:[[.03,.3],[.74,.97]]},
};

function forecourt(ctx,parts,f){
  const {detail}=ctx,len=Math.hypot(f.b[0]-f.a[0],f.b[1]-f.a[1]),ux=(f.b[0]-f.a[0])/len,uz=(f.b[1]-f.a[1])/len;
  const at=(t,d)=>[f.a[0]+ux*t*len+f.out[0]*d,f.a[1]+uz*t*len+f.out[1]*d];
  const dl=(f.door*len-f.doorW/2)/len,dr=(f.door*len+f.doorW/2)/len;
  // Hedge along the front, broken at the entrance; planters at the door jambs.
  hedge(parts,ctx,at(.04,1.6),at(dl-.02,1.6));hedge(parts,ctx,at(dr+.02,1.6),at(.96,1.6));
  planter(parts,ctx,...at(dl+.012,2.3),detail);planter(parts,ctx,...at(dr-.012,2.3),detail);
  // Bikes nose-in to the hedge, both sides of the approach.
  for(const [t0,t1] of f.bikes)bikeRow(parts,ctx,at(t0,3.4),at(t1,3.4),f.out,detail,Math.round(t0*100));
  if(!detail)return;
  if(f.banners)for(let i=0;i<f.banners;i++){const t=f.door+(i-(f.banners-1)/2)*(f.doorW/len)*.9;banner(parts,ctx,...at(t,.1),f.out,2.2,4.0,.7);}
  if(f.parasols)for(let i=0;i<f.parasols;i++){const t=i<2?dl-.02-(i+.5)*(3.4/len):dr+.02+(i-1.5)*(3.4/len);parasol(parts,ctx,...at(t,7.5),detail,i);}
}

function module(id,key,at){
  return {id,campus:'pku',replaces:[],at,radius:48,
    build(ctx){
      const {THREE:T}=ctx,group=new T.Group(),parts=[];
      forecourt(ctx,parts,FRONTS[key]);
      group.add(ctx.merge(parts,ctx.material({snow:.9,flat:true,fill:.4})));
      return group;
    }};
}

export const XUEWU=module('pku-xuewu-front','xuewu',[-270.5,506]);
export const XUEYI=module('pku-xueyi-front','xueyi',[-195,656]);
export const JIAYUAN=module('pku-jiayuan-front','jiayuan',[-193,604]);
