import * as T from 'three';
import {box,cylinder,sphere,part,pose} from './geometry.js';
import {walls,cap,bayTexture,glass} from './massing.js';

// Street scene dressing outside the campus gates (critique 7 #2): the city blocks across the
// road, traffic signals, centre railings, bus shelters and street lamps. Everything is built in
// WORLD metres (+x east, +z south, y from ctx.ground) into `parts` arrays for one ctx.merge()
// per material. The blocks are coarse massing from OSM footprints with painted bay textures:
// a shop row (glazed shopfronts with signboards under tiled upper floors), an office slab
// (ribbon windows) and a residential bar (balconied flats) — the common Beijing street types;
// storey counts without an OSM `building:levels` are estimates and say so in the caller.
export const RAIL=0xe6e8e6,RAIL_GREEN=0x3d7a4a,POLE=0x4b4f54,LAMP=0x6b7076;

// Cantilever traffic signal at (x,z): pole, arm `arm` metres long turned by `ry`, three-lamp head
// at the end plus a pedestrian head on the pole (detail ≥ 1); detail 0 keeps the pole and head.
export function trafficLight(parts,ctx,x,z,ry,detail,arm=5.5){
  const y=ctx.ground(x,z);
  parts.push(cylinder(.14,.11,6.2,POLE,x,y,z,detail?7:5));
  const a=box(arm,.16,.16,POLE,0,5.9,0);a.matrix=pose(x,y,z,ry).multiply(pose(arm/2,0,0));parts.push(a);
  const head=box(.42,1.25,.36,0x2b2c2e,0,4.55,0);head.matrix=pose(x,y,z,ry).multiply(pose(arm-.3,0,0));parts.push(head);
  if(detail>0){
    for(const [k,c] of [[0,0xd63a2e],[1,0xe3b53a],[2,0x3fae5a]]){
      const l=box(.26,.26,.06,c,0,5.5-k*.36,.19);l.matrix=pose(x,y,z,ry).multiply(pose(arm-.3,0,0));parts.push(l);
    }
    parts.push(box(.3,.6,.22,0x2b2c2e,x,y+2.6,z));
  }
}

// Steel centre railing from a to b ([x,z]): posts every 2 m and, instead of two 5 cm rails that
// vanish at any zoom, a pale translucent-looking lattice panel (a thin full-height slab) — the
// dense white bars of Beijing's lane railings read as a continuous pale band in every photo.
export function railing(parts,ctx,a,b,detail,color=RAIL,h=1.05){
  const len=Math.hypot(b[0]-a[0],b[1]-a[1]);if(len<1)return;
  const ux=(b[0]-a[0])/len,uz=(b[1]-a[1])/len,ry=Math.atan2(-uz,ux);
  const cx=(a[0]+b[0])/2,cz=(a[1]+b[1])/2,y=ctx.ground(cx,cz);
  parts.push(box(len,h-.2,.04,0xd4d8d6,cx,y+.12,cz,ry));
  parts.push(box(len,.07,.09,color,cx,y+h-.07,cz,ry));
  if(!detail)return;
  const n=Math.floor(len/2);
  for(let i=0;i<=n;i++){const t=Math.min(len,i*2);parts.push(box(.09,h,.09,color,a[0]+ux*t,y,a[1]+uz*t,ry));}
}

// Bus shelter at (x,z), 5 m along the road (direction `ry`), the open side towards the road
// (+local z): grey steel posts, translucent roof, a back panel with a route board.
export function busShelter(parts,ctx,x,z,ry,detail){
  const y=ctx.ground(x,z),P=p=>{p.matrix=pose(x,y,z,ry).multiply(p.matrix);parts.push(p);};
  for(const dx of [-2.2,2.2])P(cylinder(.06,.06,2.6,0x6c7076,dx,0,-.5,5));
  P(box(5.0,.08,1.8,0x9fb0b8,0,2.6,0));P(box(4.6,.06,.06,0x6c7076,0,2.5,-.9));
  P(box(4.4,1.7,.06,0xdfe3e6,0,.5,-1.2));           // back panel (ad / route board)
  if(detail>0){
    P(box(.08,2.8,.08,0x6c7076,-2.9,0,-.9));P(box(.6,.32,.05,0x2a7fcf,-2.9,2.1,-.9));
    P(box(4.0,.06,.4,0x8a8a86,0,.45,-.6));for(const dx of [-1.8,1.8])P(box(.06,.45,.4,0x8a8a86,dx,0,-.6));
    P(box(1.4,1.1,.03,0xc8322c,1.2,.8,-1.17));          // poster
  }
}

// Street lamp: single-arm, 9 m (Beijing arterial type), lamp head over the carriageway.
export function streetLamp(parts,ctx,x,z,ry,detail){
  const y=ctx.ground(x,z);
  parts.push(cylinder(.12,.08,8.8,LAMP,x,y,z,detail?6:4));
  const arm=box(2.0,.1,.1,LAMP,0,8.7,0);arm.matrix=pose(x,y,z,ry).multiply(pose(1.0,0,0));parts.push(arm);
  const head=box(.7,.14,.3,0xd9dcdc,0,8.6,0);head.matrix=pose(x,y,z,ry).multiply(pose(2.0,0,0));parts.push(head);
}

// Kerbed pavement slab (granite grey) from (x0,z0) to (x1,z1), lifted over the map's own paving.
export function pavement(parts,ctx,x0,z0,x1,z1,color=0xb2afa7,lift=.12){
  const cx=(x0+x1)/2,cz=(z0+z1)/2;
  parts.push(box(Math.abs(x1-x0),.04,Math.abs(z1-z0),color,cx,ctx.ground(cx,cz)+lift,cz));
}

// Bay textures for the three block types; `style` picks one. Each cell is one bay × one storey
// (metres as in lib/massing bayTexture); the ground floor of a shop row is drawn separately
// with `shopfront(...)` because its bay differs from the upper floors.
export function blockTexture(ctx,style,detail){
  const px=detail>1?28:detail?18:10;
  if(style==='shops')return bayTexture(ctx,{bay:4.0,storey:3.3,px,draw(c,bw,bh){
    c.fillStyle='#c9c2b4';c.fillRect(0,0,bw,bh);                   // beige tile upper floor
    c.fillStyle='rgba(0,0,0,.08)';for(let x=0;x<bw;x+=.6)c.fillRect(x,0,.03,bh);
    glass(c,.7,.9,2.6,1.5,{cols:2,rows:1,frame:'#6a6560',bar:.06,color:'rgba(60,72,80,.55)'});
    c.fillStyle='#8f8a82';c.fillRect(.6,.8,2.8,.08);                 // lintel
    c.fillStyle='#b7b0a2';c.fillRect(0,bh-.3,bw,.3);                 // floor band
  }});
  if(style==='office')return bayTexture(ctx,{bay:3.6,storey:3.6,px,draw(c,bw,bh){
    c.fillStyle='#bdb7ad';c.fillRect(0,0,bw,bh);                     // beige stone-clad spandrels
    glass(c,.3,.6,bw-.6,2.0,{cols:2,rows:1,frame:'#5a5852',bar:.05,color:'rgba(70,84,96,.5)'});
    c.fillStyle='#a39e94';c.fillRect(0,bh-.22,bw,.22);
  }});
  return bayTexture(ctx,{bay:3.6,storey:3.0,px,draw(c,bw,bh){            // 'flats'
    c.fillStyle='#d8cfc0';c.fillRect(0,0,bw,bh);                     // cream render
    glass(c,.5,.9,1.6,1.4,{cols:2,rows:1,frame:'#f2f0ea',bar:.06,color:'rgba(60,72,80,.5)'});
    c.fillStyle='#b8b0a0';c.fillRect(2.4,.0,1.0,1.1);                 // balcony parapet
    c.fillStyle='rgba(0,0,0,.18)';c.fillRect(2.4,1.1,1.0,.9);         // recess behind it
    c.fillStyle='#e9e4da';c.fillRect(0,bh-.18,bw,.18);
  }});
}

// Shopfront strip for the ground floor of a shop row: glazed fronts and a white signboard per
// bay with red (or blue / green) characters, as the boards over the doors opposite 南门 are
// (pku_southgate_ref.jpg: small white fascias at door height), roller doors.
// Generic trade names (the shops are not surveyed): the usual row outside a Beijing campus gate.
// An empty name leaves that bay's sign band blank (no invented lettering where no photo shows it).
export const SHOP_NAMES=['便利店','打印复印','奶茶','眼镜','药店','水果','书店','理发','快餐','手机维修','文具','面馆'];
export function shopfrontTexture(ctx,detail,names=SHOP_NAMES){
  const B=4.0,n=names.length,bay=B*n,storey=4.2;
  // Painted straight through ctx.canvas (bayTexture caps at 512 px, too few for the names):
  // 32 px per metre at the high tier, 1 unit = 1 m, y up (flipY=false), text drawn mirrored.
  const W=Math.min(ctx.textureSize||1024,detail>1?2048:detail?1024:512),H=Math.round(W*storey/bay);
  const tex=ctx.canvas(W,H,(c,w,h)=>{
    c.scale(w/bay,h/storey);
    c.fillStyle='#8c8780';c.fillRect(0,0,bay,storey);
    const inks=['#b8322a','#2d5aa8','#b8322a','#2f7a4a','#b8322a','#2d5aa8'];
    for(let k=0;k<n;k++){
      const x=k*B,ink=inks[k%inks.length];
      glass(c,x+.25,.1,B-.5,2.6,{cols:3,rows:1,frame:'#2f3134',bar:.06,color:'rgba(30,40,50,.6)'});
      c.fillStyle=ink;c.fillRect(x+.1,2.9,B-.2,1.1);c.fillStyle='#f4f2ec';c.fillRect(x+.16,2.96,B-.32,.98);
      if(names[k])c.save(),c.translate(x+B/2,3.45),c.scale(1,-1),c.fillStyle=ink,c.font='bold .62px "Noto Sans CJK SC","Noto Sans SC",sans-serif',c.textAlign='center',c.textBaseline='middle',c.fillText(names[k],0,0),c.restore();
    }
    c.fillStyle='#6f6b66';c.fillRect(0,storey-.15,bay,.15);
  });
  tex.wrapS=tex.wrapT=T.RepeatWrapping;
  return tex;
}
// Fascia board over one shop bay: a box `h` high standing .22 m proud of the wall between plan
// points p0 and p1 (outward normal `out`), its front face mapped onto the shopfront texture's
// sign band (uv u0–u1 along, v0–v1 up) so the board shows the same name as the wall behind it.
export function fasciaBoard(front,plain,p0,p1,out,y,h,[u0,u1],[v0,v1]){
  const len=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]),cx=(p0[0]+p1[0])/2,cz=(p0[1]+p1[1])/2,ry=Math.atan2(-(p1[1]-p0[1]),p1[0]-p0[0]);
  plain.push(box(len,h,.18,0x3a3a3c,cx+out[0]*.11,y,cz+out[1]*.11,ry));
  const o=.22,a=[p0[0]+out[0]*o,p0[1]+out[1]*o],b=[p1[0]+out[0]*o,p1[1]+out[1]*o];
  const pos=[],uv=[],nor=[];
  // When p0→p1 runs right-to-left as seen from outside (north faces seen from the gate) the
  // texture's characters would mirror: swap u so the names read.
  const e=[b[0]-a[0],b[1]-a[1]],flip=(-e[1]*out[0]+e[0]*out[1])<0;
  if(flip)[u0,u1]=[u1,u0];
  const quad=[[a,y,u0,v0],[b,y,u1,v0],[b,y+h,u1,v1],[a,y,u0,v0],[b,y+h,u1,v1],[a,y+h,u0,v1]];
  for(const k of (flip?[0,2,1,3,5,4]:[0,1,2,3,4,5])){const [[x,z],yy,u,v]=quad[k];pos.push(x,yy,z);uv.push(u,v);nor.push(out[0],0,out[1]);}
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  front.push(part(g,0xffffff));
}
// Striped shop awning over a bay: a sloping flap `w` wide, `d` deep, hinged at height y on the
// wall point (x,z) whose outward normal is (nx,nz).
export function awning(parts,x,z,nx,nz,y,w,d,color){
  const ry=Math.atan2(nx,nz);
  const g=new T.BoxGeometry(w,.06,d);g.translate(0,0,d/2);g.rotateX(.42);g.rotateY(ry);g.translate(x+nx*.05,y,z+nz*.05);
  parts.push({geometry:g,color});
}
// Rooftop signboard along a parapet edge from a to b: a 2 m board on short posts, painted on
// both faces by the caller's texture (uv 0-1 along the board).
export function roofBoard(parts,a,b,y,h=.9,color=0xffffff){
  const len=Math.hypot(b[0]-a[0],b[1]-a[1]),cx=(a[0]+b[0])/2,cz=(a[1]+b[1])/2,ry=Math.atan2(-(b[1]-a[1]),b[0]-a[0]);
  // Two single-sided panels back to back (a box's rear face would show the text mirrored).
  for(const s of [1,-1]){
    const g=new T.PlaneGeometry(len,h);g.translate(0,h/2,0);
    const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setY(i,1-uv.getY(i));
    g.rotateY(ry+(s>0?0:Math.PI));g.translate(cx+Math.sin(ry)*.05*s,y+.6,cz+Math.cos(ry)*.05*s);
    parts.push({geometry:g,color});
  }
  const n=Math.max(2,Math.round(len/4));
  for(let i=0;i<=n;i++){const t=i/n;parts.push(box(.1,.6,.1,0x4b4f54,a[0]+(b[0]-a[0])*t,y,a[1]+(b[1]-a[1])*t,ry));}
}

// One block: polygon `pts` (world [x,z], any winding), `levels` storeys of `storey` metres on a
// `base` metre ground floor; returns {wall:[...], plain:[...]} parts (wall needs the style map).
export function cityBlock(ctx,pts,{levels=2,storey=3.3,base=0,style='shops',roof=0x807d78,parapet=0xc4bfb4,bay=null,caps=true}={}){
  const y0=Math.min(...pts.map(([x,z])=>ctx.ground(x,z)));
  const top=base+levels*storey;
  const wall=[],plain=[];
  const w=walls(pts,base,top,{bay:bay??(style==='shops'?4.0:3.6),storey,v0:base});
  w.matrix=pose(0,y0,0);wall.push(w);
  if(caps){
    const c=cap(pts,top,roof);c.matrix=pose(0,y0,0);plain.push(c);
    const pp=walls(pts,top,top+.6,{color:parapet});pp.matrix=pose(0,y0,0);plain.push(pp);
  }
  return {wall,plain,y0,top};
}
