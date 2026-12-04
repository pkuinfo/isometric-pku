import * as T from 'three';
import {part} from './geometry.js';
import {tiles} from './facade.js';
import {offset} from './massing.js';

// Shared pieces for PKU's everyday post-1990 buildings (teaching blocks, canteens, dorm slabs):
// atlas cells painted in metres, walls composed of horizontal bands of atlas cells, slabs with a
// separate soffit colour and ring-shaped roof caps. Local frame as everywhere: x along the main
// façade, +z front, y up, metres.

// Atlas painter in metres: draw(c,w,h) gets a context where 1 unit = 1 m, origin top-left, y down.
export const metres=(bw,bh,draw)=>(c,w,h)=>{c.save();c.scale(w/bw,h/bh);draw(c,bw,bh);c.restore();};

// One wall a→b (outward normal on the left of a→b seen from above: a box front runs from −x to +x)
// as stacked bands [[height, uv | (col,cols)=>uv], …] from y0 up; cols = round(length / bay).
export function elevation(a,b,y0,bay,bands){
  const len=Math.hypot(b[0]-a[0],b[1]-a[1]),cols=Math.max(1,Math.round(len/bay)),parts=[];
  let y=y0;
  for(const [h,uv] of bands){
    parts.push(tiles(a,b,y,h,cols,1,typeof uv==='function'?(c)=>uv(c,cols):uv));
    y+=h;
  }
  return parts;
}

let seed=1;
const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
// Coursed brick / stone-look brick in metres: courses `course` high, units of random length,
// per-unit tint jitter (±jitter grey levels), thin dark joints.
export function brickWall(c,x,y,w,h,{base=[138,134,128],jitter=12,course=.1,unit=[.2,.42],joint='rgba(40,40,40,.28)',s=7}={}){
  seed=s;
  c.fillStyle=joint;c.fillRect(x,y,w,h);
  const rows=Math.max(1,Math.round(h/course)),ch=h/rows;
  for(let j=0;j<rows;j++){
    let u=x-rnd()*unit[1];
    while(u<x+w){
      const l=unit[0]+rnd()*(unit[1]-unit[0]),d=(rnd()-.5)*2*jitter,warm=(rnd()-.5)*jitter*.4;
      c.fillStyle=`rgb(${base[0]+d+warm|0},${base[1]+d|0},${base[2]+d-warm|0})`;
      c.fillRect(Math.max(x,u+.012),y+j*ch+ch*.09,Math.min(l-.024,x+w-u),ch*.82);
      u+=l;
    }
  }
}
// Glazing in metres; alpha < 1 so it glows at night (material({glow})). cols × rows lights.
export function pane(c,x,y,w,h,{tint='rgba(58,74,86,.6)',frame='#2d3236',cols=1,rows=1,bar=.06,sky=true}={}){
  c.clearRect(x,y,w,h);c.fillStyle=tint;c.fillRect(x,y,w,h);
  if(sky){const g=c.createLinearGradient(x,y,x+w*.7,y+h);g.addColorStop(0,'rgba(200,214,226,.26)');g.addColorStop(.55,'rgba(200,214,226,0)');c.fillStyle=g;c.fillRect(x,y,w,h);}
  c.fillStyle=frame;
  c.fillRect(x,y,w,bar);c.fillRect(x,y+h-bar,w,bar);c.fillRect(x,y,bar,h);c.fillRect(x+w-bar,y,bar,h);
  for(let i=1;i<cols;i++)c.fillRect(x+w*i/cols-bar/2,y,bar,h);
  for(let j=1;j<rows;j++)c.fillRect(x,y+h*j/rows-bar/2,w,bar);
}
// Flat text in metres (cell context, y down).
export function letters(c,str,x,y,size,color,{font='"Noto Sans CJK SC","Noto Sans SC",sans-serif',weight='bold',align='center',spacing=0}={}){
  c.save();c.translate(x,y);const k=.01;c.scale(k,k);
  c.fillStyle=color;c.font=`${weight} ${size/k}px ${font}`;c.textAlign=align;c.textBaseline='middle';
  if('letterSpacing' in c)c.letterSpacing=(spacing/k)+'px';
  c.fillText(str,0,0);c.restore();
}

// Horizontal plate over polygon `outer` with optional holes, at height y (up or down facing).
export function plate(outer,y,color,holes=[],down=false){
  const shape=new T.Shape(outer.map(([x,z])=>new T.Vector2(x,-z)));
  for(const h of holes)shape.holes.push(new T.Path(h.map(([x,z])=>new T.Vector2(x,-z))));
  const g=new T.ShapeGeometry(shape).toNonIndexed();g.rotateX(-Math.PI/2);
  if(down){const p=g.attributes.position.array;for(let i=0;i<p.length;i+=9)for(let k=0;k<3;k++){const t=p[i+3+k];p[i+3+k]=p[i+6+k];p[i+6+k]=t;}}
  g.translate(0,y,0);g.computeVertexNormals();
  return part(g,color);
}
// Plain vertical band around a polygon (any winding), outward facing (or inward: courtyards).
export function band(pts,y0,y1,color,inward=false){
  const a=pts.reduce((s,[x,z],i)=>{const [x2,z2]=pts[(i+1)%pts.length];return s+x*z2-x2*z;},0);
  const p=(a>0)!==inward?[...pts].reverse():pts,pos=[];
  for(let i=0;i<p.length;i++){
    const [ax,az]=p[i],[bx,bz]=p[(i+1)%p.length];
    pos.push(ax,y0,az,bx,y0,bz,bx,y1,bz, ax,y0,az,bx,y1,bz,ax,y1,az);
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.computeVertexNormals();
  return part(g,color);
}
// Eave / cornice slab: `over` metres beyond the polygon, y0…y1, own soffit colour.
export function eave(pts,y0,y1,over,color,soffit=color,holes=[]){
  const o=offset(pts,over);
  return [band(o,y0,y1,color),plate(o,y1,color,holes),plate(o,y0,soffit,holes,true)];
}
