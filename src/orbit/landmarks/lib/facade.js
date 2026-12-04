import * as T from 'three';
import {part,pose} from './geometry.js';

// Atlas-tiled walls for the everyday (non-palace) buildings. A wall is a grid of quads, each quad
// mapped onto one painted atlas cell (one bay × one storey), so a whole building shares a single
// texture and draw call however many window types it has. Local frame as everywhere: x along the
// main facade, +z front, y up, metres. Glass painted with alpha < 1 lights up at night (glow).

// Vertical wall from plan point a=[x,z] to b=[x,z] (outward normal = left of a→b seen from above,
// i.e. a box front runs from -x to +x), y0…y0+h, split into cols × rows cells mapped to `uv`.
// uv may be a function (col,row) → rect to vary cells (doors on the ground floor, blank bays…).
export function tiles(a,b,y0,h,cols,rows,uv,color='#ffffff'){
  const pos=[],uvs=[],tag=[];
  const dx=(b[0]-a[0])/cols,dz=(b[1]-a[1])/cols,dh=h/rows;
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
    const x0=a[0]+dx*c,z0=a[1]+dz*c,x1=x0+dx,z1=z0+dz,ya=y0+dh*r,yb=ya+dh;
    pos.push(x0,ya,z0,x1,ya,z1,x1,yb,z1, x0,ya,z0,x1,yb,z1,x0,yb,z0);
    uvs.push(0,0,1,0,1,1, 0,0,1,1,0,1);
    tag.push(c,r);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(remap(uvs,tag,uv),2));
  g.computeVertexNormals();
  return part(g,color);
}
// Atlas remap done here (not by merge's part.uv) so every cell may pick its own rect.
function remap(uvs,tag,uv){
  const out=new Float32Array(uvs.length);
  for(let q=0;q<tag.length/2;q++){
    const rect=typeof uv==='function'?uv(tag[2*q],tag[2*q+1]):uv;
    for(let k=0;k<6;k++){
      const i=(q*6+k)*2,[ax,ay,aw,ah]=rect;
      out[i]=ax+uvs[i]*aw;out[i+1]=ay+(1-uvs[i+1])*ah;
    }
  }
  return out;
}

// Walls around a closed plan polygon [[x,z],…] (either winding). Cells are ≈ `bay` wide and
// `storey` high; uv(col,row,edge) picks the cell.
export function ring(poly,y0,h,bay,storey,uv,color){
  const parts=[];
  const pts=area(poly)>0?[...poly].reverse():poly;   // outward normals need negative shoelace area in x/z (as rect())
  const rows=Math.max(1,Math.round(h/storey));
  pts.forEach((a,i)=>{
    const b=pts[(i+1)%pts.length],len=Math.hypot(b[0]-a[0],b[1]-a[1]);
    if(len<.05)return;
    const cols=Math.max(1,Math.round(len/bay));
    parts.push(tiles(a,b,y0,h,cols,rows,typeof uv==='function'?(c,r)=>uv(c,r,i,cols):uv,color));
  });
  return parts;
}
function area(p){let s=0;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];s+=a[0]*b[1]-b[0]*a[1];}return s/2;}

// Rectangle plan centred at (x,z), w along x, d along z, as a polygon for ring()/flatRoof().
export const rect=(x,z,w,d)=>[[x-w/2,z+d/2],[x+w/2,z+d/2],[x+w/2,z-d/2],[x-w/2,z-d/2]];

// Horizontal polygon (roof slab, podium top) at height y, facing up, plain colour.
export function cap(poly,y,color){
  const shape=new T.Shape(poly.map(([x,z])=>new T.Vector2(x,-z)));
  const g=new T.ShapeGeometry(shape);g.rotateX(-Math.PI/2);g.translate(0,y,0);
  return part(g.toNonIndexed(),color);
}
// Horizontal grid of nx × nz cells over [x0,x1]×[z0,z1] at height y, each cell mapped to `uv`
// (paving, plaza inlays). uv may be a function (i,j) → rect.
export function floor(x0,z0,x1,z1,y,nx,nz,uv,color='#ffffff'){
  const pos=[],uvs=[],tag=[],dx=(x1-x0)/nx,dz=(z1-z0)/nz;
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
    const xa=x0+i*dx,xb=xa+dx,za=z0+j*dz,zb=za+dz;
    pos.push(xa,y,zb,xb,y,zb,xb,y,za, xa,y,zb,xb,y,za,xa,y,za);
    uvs.push(0,0,1,0,1,1, 0,0,1,1,0,1);tag.push(i,j);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(remap(uvs,tag,uv),2));
  g.computeVertexNormals();
  return part(g,color);
}

// Hip roof over rectangle w×d with `overhang`, eave at y, ridge `rise` higher, ridge along the
// longer side. Slopes get uv 0-1 across each face (pair with an atlas roof cell). ~8 triangles
// plus a thin fascia box.
export function hipRoof(w,d,rise,overhang,x,y,z,color,uv,fascia='#4a4a4c'){
  const hw=w/2+overhang,hd=d/2+overhang,along=hw>=hd,r=Math.abs(hw-hd);
  const A=[-hw,0,hd],B=[hw,0,hd],C=[hw,0,-hd],D=[-hw,0,-hd];
  const P=along?[-r,rise,0]:[0,rise,r],Q=along?[r,rise,0]:[0,rise,-r];
  const tri=along?[[A,B,Q],[A,Q,P],[B,C,Q],[C,D,P],[C,P,Q],[D,A,P]]:[[A,B,P],[B,C,Q],[B,Q,P],[C,D,Q],[D,A,P],[D,P,Q]];
  const pos=[],uvs=[];
  for(const t of tri)for(const v of t){pos.push(v[0],v[1],v[2]);uvs.push((v[0]+hw)/(2*hw),(v[2]+hd)/(2*hd));}
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));
  g.computeVertexNormals();
  const parts=[{...part(g,color,pose(x,y,z)),uv}];
  const box=new T.BoxGeometry(2*hw,.35,2*hd);box.translate(0,-.17,0);
  parts.push(part(box,fascia,pose(x,y,z)));
  return parts;
}

// ---- Painters for atlas cells (draw(c,w,h) like lib/paint.js). Canvas top = top of the cell. ----

export function noise(c,w,h,amount=.06,seed=3){
  let s=seed;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let i=0;i<w*h/30;i++){const v=Math.floor(rnd()*255);c.fillStyle=`rgba(${v},${v},${v},${amount})`;c.fillRect(rnd()*w,rnd()*h,1.5,1.5);}
}
// Stone / tile cladding: base colour, joints every `jx` × `jy` (fractions of the cell).
export function cladding(color,joint='rgba(0,0,0,.12)',jx=.5,jy=.25,seed=5){
  return (c,w,h)=>{
    c.fillStyle=color;c.fillRect(0,0,w,h);noise(c,w,h,.035,seed);
    // Joints 2 px wide on whole pixels: hairlines alias into diagonal moiré once mipmapped.
    c.fillStyle=joint;
    for(let y=jy;y<.999;y+=jy)c.fillRect(0,Math.round(y*h)-1,w,2);
    for(let x=0;x<.999;x+=jx)c.fillRect(Math.round(x*w),0,2,h);
  };
}
// Glass pane with alpha (glows at night). Optional reflections stripe.
export function glass(c,x,y,w,h,tint='#2c3540',alpha=.55){
  c.clearRect(x,y,w,h);
  c.fillStyle=tint;c.globalAlpha=alpha;c.fillRect(x,y,w,h);
  c.globalAlpha=alpha*.5;c.fillStyle='#9fb3c0';c.fillRect(x,y,w,h*.22);
  c.globalAlpha=1;
}
// One storey bay with a punched window. All sizes as fractions of the cell (window x,y,w,h).
// opts: wall, frame, mullions [cols,rows], sill (true adds a light sill), surround colour.
export function windowBay({wall='#d8d2c4',frame='#e8e6e0',tint='#2c3540',win=[.25,.25,.5,.5],mullions=[2,1],sill=null,surround=null,transom=0,noiseSeed=7}={}){
  return (c,w,h)=>{
    c.fillStyle=wall;c.fillRect(0,0,w,h);noise(c,w,h,.06,noiseSeed);
    const [fx,fy,fw,fh]=win,x=fx*w,y=fy*h,ww=fw*w,hh=fh*h,f=Math.max(1.5,w*.022);
    if(surround){c.fillStyle=surround;c.fillRect(x-f*2.2,y-f*2.2,ww+f*4.4,hh+f*4.4);}
    c.fillStyle='rgba(0,0,0,.25)';c.fillRect(x-f,y-f,ww+2*f,hh+2*f);
    glass(c,x,y,ww,hh,tint);
    c.fillStyle=frame;
    c.fillRect(x,y,ww,f);c.fillRect(x,y+hh-f,ww,f);c.fillRect(x,y,f,hh);c.fillRect(x+ww-f,y,f,hh);
    for(let i=1;i<mullions[0];i++)c.fillRect(x+ww*i/mullions[0]-f/2,y,f,hh);
    for(let j=1;j<mullions[1];j++)c.fillRect(x,y+hh*j/mullions[1]-f/2,ww,f);
    if(transom)c.fillRect(x,y+hh*transom-f/2,ww,f);
    if(sill){c.fillStyle=sill;c.fillRect(x-f*2,y+hh,ww+f*4,f*1.6);}
  };
}
// Curtain wall: mullion grid over glass, optional pair of doors at the bottom.
export function curtain({frame='#2a2c2f',tint='#28323a',cols=4,rows=3,doors=false,alpha=.55}={}){
  return (c,w,h)=>{
    glass(c,0,0,w,h,tint,alpha);
    c.fillStyle=frame;const f=Math.max(1.5,w*.012);
    for(let i=0;i<=cols;i++)c.fillRect(Math.min(w-f,i*w/cols-f/2),0,f*(i%cols?1:2),h);
    for(let j=0;j<=rows;j++)c.fillRect(0,Math.min(h-f,j*h/rows-f/2),w,f*(j%rows?1:2));
    if(doors){
      const dw=w*.36,x=(w-dw)/2,y=h*.62;
      c.fillStyle=frame;c.fillRect(x-f,y-f,dw+2*f,h-y+f);
      glass(c,x,y,dw,h-y-f,'#1d2328',.5);
      c.fillStyle=frame;c.fillRect(x+dw/2-f/2,y,f,h-y);
      c.fillStyle='#b9b9b2';c.fillRect(x+dw/2-f*3,y+(h-y)*.45,f*2,(h-y)*.2);c.fillRect(x+dw/2+f,y+(h-y)*.45,f*2,(h-y)*.2);
    }
  };
}
// Tiled roof seen from afar: base colour with fine courses (rows) and seams (cols).
export function roofTiles(color='#4f5154',rows=24,cols=48){
  return (c,w,h)=>{
    c.fillStyle=color;c.fillRect(0,0,w,h);noise(c,w,h,.08,13);
    c.fillStyle='rgba(0,0,0,.18)';for(let j=0;j<rows;j++)c.fillRect(0,j*h/rows,w,Math.max(1,h/rows*.25));
    c.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<cols;i++)c.fillRect(i*w/cols,0,Math.max(1,w/cols*.3),h);
  };
}
// Carved inscription panel (light stone, sunk border, characters left to right).
export function inscription(text,{ground='#cfc7b8',ink='#7d776c',font='"Noto Serif CJK SC","Songti SC",serif'}={}){
  return (c,w,h)=>{
    c.fillStyle=ground;c.fillRect(0,0,w,h);noise(c,w,h,.08,17);
    c.strokeStyle=ink;c.lineWidth=Math.max(1,h*.05);c.strokeRect(h*.08,h*.08,w-h*.16,h-h*.16);
    c.fillStyle=ink;c.textAlign='center';c.textBaseline='middle';
    c.font=`bold ${Math.min(h*.42,(w*.82)/[...text].length)}px ${font}`;c.fillText(text,w/2,h*.5);
  };
}

// 虎皮墙 rubble masonry of the campus wall: irregular grey stones in pale mortar (one 6 × 2.5 m tile).
export function rubble(c,w,h){
  c.fillStyle='#cfcac0';c.fillRect(0,0,w,h);
  let s=29;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
  const rows=6;
  for(let j=0;j<rows;j++){
    let x=-rnd()*20;
    while(x<w){
      const sw=18+rnd()*26,y=j*h/rows,sh=h/rows;
      const v=92+rnd()*46,tint=rnd()*10;
      c.fillStyle=`rgb(${v+tint},${v+tint*.6},${v})`;
      c.beginPath();
      c.moveTo(x+2+rnd()*3,y+2);c.lineTo(x+sw-2-rnd()*3,y+1+rnd()*3);c.lineTo(x+sw-1,y+sh-2-rnd()*3);c.lineTo(x+1+rnd()*4,y+sh-2);
      c.closePath();c.fill();
      x+=sw;
    }
  }
}
