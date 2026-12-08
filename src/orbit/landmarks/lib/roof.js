import * as T from 'three';
import {box,cylinder,part,pose} from './geometry.js';
import {offset,coping} from './massing.js';

// Shared flat-roof treatment (critique 5 #1: at the map's 25–35° pitch a roof is half of every
// building and the rebuilt landmarks had blank bright slabs on top). Beijing campus flat roofs
// (ESRI / Google aerials of 桃李园, 紫荆园, 观畴园, 六教, 理教, 二教; $S/refs/thu-aerial) are grey
// bituminous membrane or grey tile-on-membrane ≈ #6a6a66–#8b8a84 with 1 m roll seams, puddle
// stains and dust, a parapet with a pale coping, drains along it, and plant on top: stair and lift
// heads, condenser rows, a water tank, vent stacks, on some roofs solar water heaters in rows.
//   roofTexture(ctx)              one 16 × 16 m membrane tile (cached per build context)
//   deck(poly,y,holes)            the roof plane, uvs in metres / 16 → pair with roofTexture()
//   gear(poly,y,opts)             plain parts: heads, condensers, tank, vents, drains, solar rows
//   flatRoof(ctx,poly,y,opts)     deck + parapet coping + gear; returns {deck:[…],plain:[…]}
// All sizes are typical, not surveyed; counts scale with the roof area and ctx.detail.
// Local frame as everywhere: x along the façade, +z front, y up, metres.

const TILE=16;
export function roofTexture(ctx){
  if(ctx.paints?.roofTexture)return ctx.paints.roofTexture;
  const px=ctx.detail>1?14:ctx.detail?9:5,N=Math.round(TILE*px);
  const tex=ctx.canvas(N,N,(c,w,h)=>{
    c.scale(w/TILE,h/TILE);
    // Grey membrane; the scene light lifts flat roofs ≈ 1.3× in sun, so paint ≈ #6c6b67 → #8a8985.
    c.fillStyle='#6c6b67';c.fillRect(0,0,TILE,TILE);
    let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;
    for(let i=0;i<2600;i++){const v=Math.floor(80+r()*80);c.fillStyle=`rgba(${v},${v},${v-2},.10)`;c.fillRect(r()*TILE,r()*TILE,.15+r()*.5,.15+r()*.5);}
    // Dust and faint puddle marks at the metre scale (soft: a roof reads as one grey from the air).
    for(let i=0;i<9;i++){c.fillStyle=i%3?'rgba(0,0,0,.035)':'rgba(255,255,255,.04)';c.beginPath();c.ellipse(r()*TILE,r()*TILE,.6+r()*1.8,.5+r()*1.2,r()*3,0,7);c.fill();}
    // Roll seams every metre with a staggered end lap every 6–8 m.
    c.fillStyle='rgba(255,255,255,.11)';
    for(let y=0;y<TILE;y+=1){c.fillRect(0,y,TILE,.045);const x0=(y*2.7)%TILE;c.fillRect(x0,y,.045,1);c.fillRect((x0+7.3)%TILE,y,.045,1);}
    c.fillStyle='rgba(0,0,0,.08)';for(let y=0;y<TILE;y+=1)c.fillRect(0,y+.045,TILE,.03);
  });
  tex.wrapS=tex.wrapT=T.RepeatWrapping;
  if(ctx.paints)ctx.paints.roofTexture=tex;
  return tex;
}

// Roof plane over `poly` (any winding) with optional holes, facing up, uv = metres / 16.
export function deck(poly,y,holes=[],color='#ffffff'){
  const shape=new T.Shape(poly.map(([x,z])=>new T.Vector2(x,-z)));
  for(const h of holes)shape.holes.push(new T.Path(h.map(([x,z])=>new T.Vector2(x,-z))));
  const g=new T.ShapeGeometry(shape);g.rotateX(-Math.PI/2);g.translate(0,y,0);
  const p=g.attributes.position,uv=g.attributes.uv,n=g.attributes.normal;
  for(let i=0;i<p.count;i++){uv.setXY(i,p.getX(i)/TILE,p.getZ(i)/TILE);n.setXYZ(i,0,1,0);}
  return part(g,color);
}

// Point-in-polygon with a clearance from every edge (metres).
export function inside(poly,x,z,margin=0){
  let hit=false;
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
    const [xi,zi]=poly[i],[xj,zj]=poly[j];
    if((zi>z)!==(zj>z) && x<(xj-xi)*(z-zi)/(zj-zi)+xi)hit=!hit;
    if(margin>0){
      const dx=xj-xi,dz=zj-zi,t=Math.max(0,Math.min(1,((x-xi)*dx+(z-zi)*dz)/(dx*dx+dz*dz||1)));
      if(Math.hypot(x-xi-dx*t,z-zi-dz*t)<margin)return false;
    }
  }
  return hit;
}
const area=pts=>Math.abs(pts.reduce((s,[x,z],i)=>{const [x2,z2]=pts[(i+1)%pts.length];return s+x*z2-x2*z;},0)/2);
const bbox=pts=>pts.reduce((b,[x,z])=>[Math.min(b[0],x),Math.min(b[1],z),Math.max(b[2],x),Math.max(b[3],z)],[Infinity,Infinity,-Infinity,-Infinity]);

// Rooftop plant. opts: detail (0-2), seed, solar (rows of collectors), avoid [[x0,z0,x1,z1],…]
// (skylights, towers the module places itself), heads (override count), drains (default on).
// Small plant (0.5 m boxes, pads, vent stubs) is on every close-up level, not only level 2: it
// popped in at the level 1 → 2 swap (critique c59 #7). The far bake (level 0) leaves it out.
export function gear(poly,y,{detail=1,seed=0,solar=false,avoid=[],heads=null,drains=true,tank=null,rows=null}={}){
  const out=[],A=area(poly),bb=bbox(poly);
  let s=(Math.round(A*7+seed*131)%2147483646)+1;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  const clear=(x,z,w,d)=>{
    for(const [ax0,az0,ax1,az1] of avoid)if(x+w/2>ax0 && x-w/2<ax1 && z+d/2>az0 && z-d/2<az1)return false;
    for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1],[0,0]])if(!inside(poly,x+u*w/2,z+v*d/2,1.2))return false;
    return true;
  };
  const place=(w,d,tries=24)=>{
    for(let k=0;k<tries;k++){const x=bb[0]+r()*(bb[2]-bb[0]),z=bb[1]+r()*(bb[3]-bb[1]);if(clear(x,z,w,d)){avoid.push([x-w/2-1,z-d/2-1,x+w/2+1,z+d/2+1]);return [x,z];}}
    return null;
  };
  // Stair / lift heads sit at corners: try the inset polygon's vertices first.
  const corners=offset(poly,-3.6).sort(()=>r()-.5);
  const nHeads=heads??(A<250?0:Math.min(3,Math.max(1,Math.round(A/1800))));
  for(let i=0,made=0;i<corners.length && made<nHeads;i++){
    const [x,z]=corners[i];if(!clear(x,z,3.4,3.0))continue;
    avoid.push([x-2.7,z-2.5,x+2.7,z+2.5]);made++;
    out.push(box(3.4,3.0,3.0,'#c6c3bc',x,y,z),box(3.7,.18,3.3,'#9c9993',x,y+3.0,z));
    out.push(box(.9,2.1,.06,'#4b4d4f',x+(r()<.5?-1:1)*.6,y,z+1.52));
    if(detail>0)out.push(box(.5,.5,.5,'#8d8f8d',x-1.1,y+3.18,z-.9));
  }
  if(detail>0){
    // Condenser rows (3–5 units each) and air handlers.
    const nRows=rows??Math.min(4,Math.max(1,Math.round(A/700)));
    for(let k=0;k<nRows;k++){
      const n=3+Math.floor(r()*3),along=r()<.5,w=along?n*1.1:.9,d=along?.9:n*1.1,at=place(w,d);
      if(!at)continue;
      for(let i=0;i<n;i++){const x=at[0]+(along?(i-(n-1)/2)*1.1:0),z=at[1]+(along?0:(i-(n-1)/2)*1.1);
        out.push(box(.9,.78,.36,'#b5b7b5',x,y+.1,z,along?0:Math.PI/2),box(.74,.04,.26,'#53565a',x,y+.88,z,along?0:Math.PI/2));
        if(detail>0)out.push(box(1.0,.1,.5,'#8a8c8a',x,y,z,along?0:Math.PI/2));}
    }
    // Stainless water tank on a plinth (larger roofs).
    if(tank??A>900){const at=place(3,3);if(at)out.push(box(2.8,.3,2.8,'#9a9893',at[0],y,at[1]),cylinder(1.15,1.15,2.1,'#c5c7c6',at[0],y+.3,at[1],detail>1?14:8),cylinder(1.2,1.2,.12,'#b0b2b1',at[0],y+2.38,at[1],detail>1?14:8));}
    // Solar water heaters: tilted collector rows facing south (+z in the local frame: callers
    // whose front is not south rotate the group, which is close enough for a roof pattern).
    if(solar){
      const cols=Math.max(1,Math.floor((bb[2]-bb[0]-6)/2.3)),rowsS=Math.max(1,Math.floor((bb[3]-bb[1]-6)/3.2));
      for(let j=0;j<rowsS;j++)for(let i=0;i<cols;i++){
        const x=bb[0]+3+1.15+i*2.3,z=bb[1]+3+1.6+j*3.2;
        if(!clear(x,z,2.1,1.9))continue;
        const g=new T.BoxGeometry(2.0,.06,1.6);g.rotateX(-.55);g.translate(0,.62,0);
        out.push(part(g,'#263650',pose(x,y,z)),box(2.0,.1,.1,'#9fa3a6',x,y+.02,z-.8),box(.08,1.0,.08,'#9fa3a6',x-.9,y,z+.6),box(.08,1.0,.08,'#9fa3a6',x+.9,y,z+.6));
      }
    }
  }
  // Vent stacks and drains along the parapet.
  if(detail>0)for(let i=0;i<Math.min(8,Math.round(A/400));i++){const at=place(.5,.5,8);if(at)out.push(cylinder(.16,.14,.9,'#8d8f8d',at[0],y,at[1],6));}
  if(drains && detail>0){
    const ring=offset(poly,-.7);
    for(let i=0;i<ring.length;i++){
      const a=ring[i],b=ring[(i+1)%ring.length],len=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.floor(len/12);
      for(let k=0;k<n;k++){const t=(k+.5)/n;out.push(cylinder(.14,.14,.03,'#3a3a38',a[0]+(b[0]-a[0])*t,y,a[1]+(b[1]-a[1])*t,6));}
    }
  }
  return out;
}

// Deck + parapet coping + plant. opts: holes, parapet (height, 0 = none), coping colour, over,
// plus everything gear() takes. Returns {deck:[…], plain:[…]}; merge the deck with
// ctx.material({map:roofTexture(ctx),flat:true,snow:1}) and the plain parts with the module's own.
export function flatRoof(ctx,poly,y,opts={}){
  const {holes=[],parapet=.5,coping:cc='#c4c0b8',over=.15,width=.3}=opts;
  const plain=[];
  if(parapet>0)plain.push(...coping(poly,y,parapet,cc,over,width));
  plain.push(...gear(poly,y,{detail:ctx.detail,...opts,avoid:[...(opts.avoid||[]),...holes.map(bbox)]}));
  return {deck:[deck(poly,y,holes)],plain};
}
export const roofMaterial=ctx=>ctx.material({map:roofTexture(ctx),flat:true,snow:1,wet:.5});

// Pitched sheet-metal roofs (理教's 2011 hip roofs over the wings): a pale grey standing-seam
// tile, 8 × 8 m, seams every 0.6 m running down the slope (uv u = across, v = down).
const METAL=8;
export function metalTexture(ctx,{base='#85827b',seam='rgba(255,255,255,.16)',shade='rgba(0,0,0,.10)'}={}){
  if(ctx.paints?.metalTexture)return ctx.paints.metalTexture;
  const px=ctx.detail>1?32:ctx.detail?18:8,N=Math.round(METAL*px);
  const tex=ctx.canvas(N,N,(c,w,h)=>{
    c.scale(w/METAL,h/METAL);
    c.fillStyle=base;c.fillRect(0,0,METAL,METAL);
    let s=5;const r=()=>(s=(s*16807)%2147483647)/2147483647;
    // Panel-to-panel tone drift (weathered sheets) and a little dust down the slope.
    for(let x=0;x<METAL;x+=.6){const v=r();c.fillStyle=v<.5?`rgba(0,0,0,${.05*v})`:`rgba(255,255,255,${.05*(v-.5)})`;c.fillRect(x,0,.6,METAL);}
    for(let i=0;i<40;i++){c.fillStyle='rgba(90,84,72,.05)';c.fillRect(r()*METAL,r()*METAL,.08,.6+r()*2);}
    for(let x=0;x<METAL;x+=.6){c.fillStyle=seam;c.fillRect(x,0,.05,METAL);c.fillStyle=shade;c.fillRect(x+.05,0,.06,METAL);}
  });
  tex.wrapS=tex.wrapT=T.RepeatWrapping;
  if(ctx.paints)ctx.paints.metalTexture=tex;
  return tex;
}
export const metalMaterial=ctx=>ctx.material({map:metalTexture(ctx),flat:true,snow:1,wet:.6});

// Hip roof over the rectangle [x0,x1]×[z0,z1] with its eave at y and the ridge `rise` higher, ridge
// along the longer side; uvs in metres / 8 for metalTexture() (u along the eave, v down the slope).
// Faces wound to face up and out, so the roof also casts shadows correctly.
export function hipSlopes(x0,z0,x1,z1,y,rise,color='#ffffff'){
  const along=x1-x0>=z1-z0,h=Math.min(x1-x0,z1-z0)/2,xc=(x0+x1)/2,zc=(z0+z1)/2,Y=y+rise;
  const P=along?[x0+h,Y,zc]:[xc,Y,z0+h],Q=along?[x1-h,Y,zc]:[xc,Y,z1-h];
  const A=[x0,y,z0],B=[x1,y,z0],C=[x1,y,z1],D=[x0,y,z1];
  const faces=along?[[A,B,Q,P,'z'],[C,D,P,Q,'z'],[D,A,P,'x'],[B,C,Q,'x']]:[[B,C,Q,P,'x'],[D,A,P,Q,'x'],[A,B,P,'z'],[C,D,Q,'z']];
  const pos=[],uvs=[];
  const push=(tri,axis,ref)=>{
    const [a,b,c]=tri,ny=(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]);   // y of (b−a)×(c−a)
    const t=ny<0?[a,c,b]:tri;
    for(const v of t){pos.push(...v);const u=axis==='z'?v[0]:v[2],d=axis==='z'?Math.abs(v[2]-ref):Math.abs(v[0]-ref);uvs.push(u/METAL,d*Math.hypot(1,rise/h)/METAL);}
  };
  for(const f of faces){
    const axis=f[f.length-1],pts=f.slice(0,-1),ref=axis==='z'?pts[0][2]:pts[0][0];
    push([pts[0],pts[1],pts[2]],axis,ref);
    if(pts.length===4)push([pts[0],pts[2],pts[3]],axis,ref);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));
  g.computeVertexNormals();
  return part(g,color);
}
