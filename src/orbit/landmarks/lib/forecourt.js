import {box,cylinder,sphere,lathe,pose} from './geometry.js';

// Street-level dressing shared by the canteen and gate forecourts: parked bikes, hedge strips,
// planters, red banners and café parasols. Everything is built in WORLD coordinates (metres,
// +x east, +z south, y from ctx.ground) and pushed into `parts` for one ctx.merge(); the detail-0
// build keeps only the cheap bands. Sizes are the usual campus ones (bike 1.7 m, hedge 0.6 m,
// parasol 2.6 m) — counts per place are photo estimates.
// Bike colours: mostly dark private bikes, a few shared-bike yellows/greens/blues (no logos).
export const BIKES=[0x25262a,0x2c2d31,0x3b3d42,0x8f9296,0x25262a,0xd1a92a,0x6ea35a,0x3b6fb5,0x25262a,0x5a2422];
const SADDLE=0x3a3a3c,HEDGE=0x4a7340,PLANTER=0xa6a29a,RED=0xc0282b,POLE=0x6c6f72,TABLE=0xd8d4ca;

// One bike at (x,z) facing direction (dx,dz): two thin wheels, a frame bar, saddle, handlebar.
export function bike(parts,ctx,x,z,dx,dz,color,detail){
  const y=ctx.ground(x,z)+.17,ry=Math.atan2(-dz,dx);
  for(const s of [-.52,.52]){
    const w=cylinder(.33,.33,.04,color,0,0,0,detail>1?10:7);w.geometry.rotateX(Math.PI/2);
    w.matrix=pose(x+dx*s,y+.33,z+dz*s,ry).multiply(w.matrix);parts.push(w);
  }
  parts.push(box(1.0,.05,.05,color,x,y+.62,z,ry));
  parts.push(box(.26,.08,.14,SADDLE,x-dx*.16,y+.86,z-dz*.16,ry));
  parts.push(box(.06,.06,.5,color,x+dx*.44,y+.95,z+dz*.44,ry));
}

// A row of bikes from a to b ([x,z]), noses pointing along `out` ([nx,nz] unit) reversed, i.e.
// parked nose-in towards whatever the row stands against. pitch 0.62 m (OSM rows).
export function bikeRow(parts,ctx,a,b,out,detail,seed=0){
  const len=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/len,uz=(b[1]-a[1])/len;
  if(!detail){
    const cx=(a[0]+b[0])/2,cz=(a[1]+b[1])/2,ry=Math.atan2(-uz,ux);
    parts.push(box(len,.8,1.7,0x2a2b2d,cx,ctx.ground(cx,cz)+.17,cz,ry));return;
  }
  const n=Math.floor(len/.62);
  for(let i=0;i<n;i++){
    const t=(.31+i*.62),jit=(((i+seed)*7919)%13)/13-.5;
    bike(parts,ctx,a[0]+ux*t-out[0]*jit*.25,a[1]+uz*t-out[1]*jit*.25,-out[0],-out[1],BIKES[((i+seed)*31)%BIKES.length],detail);
  }
}

// Clipped hedge from a to b, w wide, h high.
export function hedge(parts,ctx,a,b,w=.6,h=.6){
  const len=Math.hypot(b[0]-a[0],b[1]-a[1]);if(len<.5)return;
  const cx=(a[0]+b[0])/2,cz=(a[1]+b[1])/2,ry=Math.atan2(-(b[1]-a[1]),b[0]-a[0]);
  parts.push(box(len,h,w,HEDGE,cx,ctx.ground(cx,cz)+.1,cz,ry));
}

// Round granite planter with a clipped shrub.
export function planter(parts,ctx,x,z,detail,r=.6){
  const y=ctx.ground(x,z)+.1;
  parts.push(cylinder(r,r*.9,.5,PLANTER,x,y,z,detail?12:8));
  parts.push(sphere(r*.8,HEDGE,x,y+.85,z,detail?10:7,6,1,.75,1));
}

// Vertical red banner hung on a facade at (x,z), face normal `out`, bottom at y0.
export function banner(parts,ctx,x,z,out,y0=2.0,h=3.6,w=.8){
  const ry=Math.atan2(-out[1],out[0])+Math.PI/2;   // the banner's width runs along the facade
  parts.push(box(w,h,.05,RED,x+out[0]*.12,ctx.ground(x,z)+y0,z+out[1]*.12,ry));
}

// Café parasol with a round table and four stools (cream and red canopies alternate).
export function parasol(parts,ctx,x,z,detail,k=0){
  const y=ctx.ground(x,z)+.1,color=k%2?RED:0xe4dccb;
  parts.push(cylinder(.04,.04,2.3,POLE,x,y,z,5));
  parts.push(lathe([[0,2.3],[1.0,2.05],[1.35,1.9],[1.35,1.86]],color,x,y,z,detail>1?12:8));
  parts.push(cylinder(.55,.55,.04,TABLE,x,y+.72,z,detail>1?12:8),cylinder(.04,.04,.72,POLE,x,y,z,5));
  for(const [sx,sz] of [[.85,0],[-.85,0],[0,.85],[0,-.85]])parts.push(box(.34,.42,.34,0x5d6164,x+sx,y,z+sz));
}
