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

// Everyday street life for the search frames (critique 9 #6, #8, #13): people, benches, notice
// boards, parked cars and e-bikes. All are the cheapest shapes that read at map scale (a person
// is 3 parts ≈ 40 triangles) and all take world coordinates like the helpers above.
const SHIRTS=[0xe8e4dc,0x2f3a52,0xc8432f,0x6f8fb8,0x3a3a3a,0xf0c75e,0x8a5a8a,0x4f7a4a];
const TROUSERS=[0x2b2f3a,0x3d4652,0x6b6b6b,0x2b2b2b,0x8a8378];
// One pedestrian at (x,z) facing `ry`: legs, torso, head. `k` varies the colours.
export function person(parts,ctx,x,z,ry,k=0){
  const y=ctx.ground(x,z);
  parts.push(box(.34,.78,.22,TROUSERS[k%TROUSERS.length],x,y,z,ry));
  parts.push(box(.42,.62,.26,SHIRTS[k%SHIRTS.length],x,y+.78,z,ry));
  parts.push(sphere(.12,0xd9b38c,x,y+1.52,z,6,5));
}
// Park bench (slatted timber on dark cast ends), 1.8 m, back along +local z.
export function bench(parts,ctx,x,z,ry){
  const y=ctx.ground(x,z);
  parts.push(box(1.8,.06,.45,0x8a6a44,x,y+.42,z,ry),box(1.8,.4,.05,0x8a6a44,x+Math.sin(ry)*.22,y+.5,z+Math.cos(ry)*.22,ry));
  for(const s of [-.8,.8])parts.push(box(.06,.42,.42,0x2f3032,x+Math.cos(ry)*s,y,z-Math.sin(ry)*s,ry));
}
// Glazed notice board (宣传栏) on two posts, `w` wide, pale frame, white paper inside.
export function noticeBoard(parts,ctx,x,z,ry,w=2.4,detail=1){
  const y=ctx.ground(x,z);
  for(const s of [-w/2+.1,w/2-.1])parts.push(box(.08,2.2,.08,0x4b4f54,x+Math.cos(ry)*s,y,z-Math.sin(ry)*s,ry));
  parts.push(box(w,1.3,.08,0xe9e7e0,x,y+.9,z,ry),box(w+.1,.08,.14,0x4b4f54,x,y+2.2,z,ry));
  if(detail>1)for(let i=0;i<4;i++)parts.push(box(w/5,.9,.02,[0xd94a3a,0x3a6fb8,0xf0c75e,0x3f8f5a][i],x+Math.cos(ry)*((i-1.5)*w/4.5)+Math.sin(ry)*.05,y+1.1,z-Math.sin(ry)*((i-1.5)*w/4.5)+Math.cos(ry)*.05,ry));
}
// Parked car at (x,z), length along `ry` (two boxes, dark glass band), colours cycle with `k`.
const CARS=[0xe9e9e6,0x1f2124,0x8b8f94,0xd8d8d6,0x2b3a5a,0x6a1f1f,0xe9e9e6];
export function car(parts,ctx,x,z,ry,k=0){
  const y=ctx.ground(x,z)+.25,c=CARS[k%CARS.length];
  parts.push(box(4.4,.55,1.75,c,x,y,z,ry),box(2.4,.55,1.55,0x2a3238,x-Math.cos(ry)*.2,y+.55,z+Math.sin(ry)*.2,ry));
  parts.push(box(2.3,.08,1.5,c,x-Math.cos(ry)*.2,y+1.1,z+Math.sin(ry)*.2,ry));
  for(const s of [-1.4,1.4])for(const t of [-.8,.8]){const w=cylinder(.3,.3,.2,0x1a1a1a,0,0,0,6);w.geometry.rotateX(Math.PI/2);w.matrix=pose(x+Math.cos(ry)*s-Math.sin(ry)*t,y-.25+.3,z-Math.sin(ry)*s-Math.cos(ry)*t,ry).multiply(w.matrix);parts.push(w);}
}
// Parked e-bike / scooter (the campus's other vehicle): body, seat, bars.
export function scooter(parts,ctx,x,z,ry,k=0){
  const y=ctx.ground(x,z)+.15;
  parts.push(box(1.5,.35,.45,[0x2a2a2a,0xd8d8d4,0xc23a2a,0x3a6fb8][k%4],x,y+.2,z,ry),box(.6,.1,.3,0x1a1a1a,x-Math.cos(ry)*.2,y+.55,z+Math.sin(ry)*.2,ry),box(.06,.5,.5,0x3a3a3a,x+Math.cos(ry)*.6,y+.35,z-Math.sin(ry)*.6,ry));
}
