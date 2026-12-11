import * as T from 'three';
import {part} from './geometry.js';

// Massing helpers for everyday buildings rebuilt from their OSM footprint: open wall loops with
// continuous façade uvs (u = metres along the perimeter / bay, v = metres up / storey, so a bay
// texture never smears round corners), flat caps, parapet copings and a bay-texture painter.
// Footprints are local-frame polygons [[x,z],…] (any winding); the module rotates its group.

const area=pts=>pts.reduce((s,[x,z],i)=>{const [x2,z2]=pts[(i+1)%pts.length];return s+x*z2-x2*z;},0)/2;

// Outward offset of a simple polygon by d metres (mitred corners).
export function offset(pts,d){
  const s=Math.sign(area(pts))||1,n=pts.length;
  return pts.map((p,i)=>{
    const a=pts[(i-1+n)%n],b=pts[(i+1)%n];
    const n1=norm([(p[1]-a[1])*s,-(p[0]-a[0])*s]),n2=norm([(b[1]-p[1])*s,-(b[0]-p[0])*s]);
    const m=norm([n1[0]+n2[0],n1[1]+n2[1]]),k=d/Math.max(.35,m[0]*n1[0]+m[1]*n1[1]);
    return [p[0]+m[0]*k,p[1]+m[1]*k];
  });
}
function norm([x,z]){const l=Math.hypot(x,z)||1;return [x/l,z/l];}

// Side walls of a footprint from y0 to y1, outward facing. bay/storey = texture tile size in metres;
// u0 shifts the bay pattern; v0 = height (metres) where texture row 0 sits.
export function walls(pts,y0,y1,{bay=3.6,storey=3.6,u0=0,v0=0,color=0xffffff,skip=null}={}){
  const pos=[],uv=[],nor=[],s=Math.sign(area(pts))||1;let run=u0;
  for(let i=0;i<pts.length;i++){
    const a=pts[i],b=pts[(i+1)%pts.length],len=Math.hypot(b[0]-a[0],b[1]-a[1]);
    if(skip && skip(i,a,b)){run+=len;continue;}
    const nx=(b[1]-a[1])*s/len,nz=-(b[0]-a[0])*s/len;
    const ua=run/bay,ub=(run+len)/bay,va=(y0-v0)/storey,vb=(y1-v0)/storey;run+=len;
    // Wind so the face points outward (checked against the edge normal).
    const quad=[[a,y0,ua,va],[b,y0,ub,va],[b,y1,ub,vb],[a,y0,ua,va],[b,y1,ub,vb],[a,y1,ua,vb]];
    const e1=[b[0]-a[0],0,b[1]-a[1]],e2=[0,1,0],cx=e1[1]*e2[2]-e1[2]*e2[1],cz=e1[0]*e2[1]-e1[1]*e2[0];
    const flip=cx*nx+cz*nz<0;
    const order=flip?[0,2,1,3,5,4]:[0,1,2,3,4,5];
    for(const k of order){const [[x,z],y,u,v]=quad[k];pos.push(x,y,z);uv.push(u,v);nor.push(nx,0,nz);}
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  return part(g,color);
}

// Flat horizontal cap (roof slab top or soffit) at height y.
export function cap(pts,y,color,down=false){
  const shape=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,-z)));
  const g=new T.ShapeGeometry(shape);g.rotateX(down?Math.PI/2:-Math.PI/2);
  if(down)g.scale(1,1,-1);
  g.translate(0,y,0);
  const n=g.attributes.normal;for(let i=0;i<n.count;i++)n.setXYZ(i,0,down?-1:1,0);
  if(down){const idx=g.index.array;for(let i=0;i<idx.length;i+=3){const t=idx[i];idx[i]=idx[i+2];idx[i+2]=t;}}
  return part(g,color);
}

// Parapet coping: a ring of height h around the roof edge (outer face overhangs by `over`, inner
// face `width` inside the wall line), with its top.
export function coping(pts,y,h,color,over=.15,width=.3){
  const o=offset(pts,over),inner=offset(pts,-width);
  const shape=new T.Shape(o.map(([x,z])=>new T.Vector2(x,-z)));
  shape.holes.push(new T.Path(inner.map(([x,z])=>new T.Vector2(x,-z))));
  const g=new T.ShapeGeometry(shape);g.rotateX(-Math.PI/2);g.translate(0,y+h,0);
  const n=g.attributes.normal;for(let i=0;i<n.count;i++)n.setXYZ(i,0,1,0);
  const back=walls(inner,y-.01,y+h,{color});flipFaces(back.geometry);
  return [walls(o,y,y+h,{color}),part(g,color),back];
}
export function flipFaces(g){
  const p=g.attributes.position.array,n=g.attributes.normal.array,uv=g.attributes.uv?.array;
  const swap=(a,i,j,k)=>{for(let c=0;c<k;c++){const t=a[i*k+c];a[i*k+c]=a[j*k+c];a[j*k+c]=t;}};
  for(let i=0;i<p.length/3;i+=3){swap(p,i+1,i+2,3);swap(n,i+1,i+2,3);if(uv)swap(uv,i+1,i+2,2);}
  for(let i=0;i<n.length;i++)n[i]=-n[i];
}

// Slab: walls + top (and soffit when lifted) — canopies, bands, plinths.
export function slab(pts,y0,y1,color){
  const parts=[walls(pts,y0,y1,{color}),cap(pts,y1,color)];
  if(y0>.05)parts.push(cap(pts,y0,color,true));
  return parts;
}
export const rect=(x0,z0,x1,z1)=>[[x0,z0],[x1,z0],[x1,z1],[x0,z1]];

// Repeating bay texture painted in metres: draw(c,bay,storey) gets a context scaled so that
// 1 unit = 1 m, origin at the bottom-left of the tile, y up (flipY=false textures put canvas row 0
// at v = 0, i.e. at the bottom of the wall, so no flip is needed). Glass painted through glass() keeps
// alpha < 1 so the landmark material lights it at night (material({glow})).
export function bayTexture(ctx,{bay,storey,px=40,draw}){
  const W=Math.min(512,Math.max(32,Math.round(bay*px))),H=Math.min(512,Math.max(32,Math.round(storey*px)));
  const tex=ctx.canvas(W,H,(c,w,h)=>{c.scale(w/bay,h/storey);draw(c,bay,storey);});
  tex.wrapS=tex.wrapT=T.RepeatWrapping;
  return tex;
}
// Brick courses with per-brick tint jitter (running bond), clipped to a rect in metres.
export function brickFill(c,x,y,w,h,{colors=['#b0624a','#a65a43','#ba6c52','#9e5540'],mortar='#c9b9a6',course=.075,length=.24,seed=3}={}){
  c.fillStyle=mortar;c.fillRect(x,y,w,h);
  let s=seed;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  const rows=Math.max(1,Math.round(h/course)),ch=h/rows,cols=Math.max(1,Math.round(w/length)),cw=w/cols;
  for(let j=0;j<rows;j++)for(let i=-1;i<cols;i++){
    c.fillStyle=colors[Math.floor(r()*colors.length)];
    const bx=x+i*cw+(j%2)*cw/2;
    c.fillRect(Math.max(x,bx+cw*.04),y+j*ch+ch*.12,Math.min(cw*.92,x+w-bx),ch*.8);
  }
}
export function glass(c,x,y,w,h,{color='rgba(52,66,76,.55)',frame='#3a3a38',cols=2,rows=1,bar=.06,reflect=true}={}){
  c.clearRect(x,y,w,h);c.fillStyle=color;c.fillRect(x,y,w,h);
  if(reflect){const g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'rgba(190,210,225,.22)');g.addColorStop(.6,'rgba(190,210,225,0)');c.fillStyle=g;c.fillRect(x,y,w,h);}
  c.fillStyle=frame;
  c.fillRect(x,y,w,bar);c.fillRect(x,y+h-bar,w,bar);c.fillRect(x,y,bar,h);c.fillRect(x+w-bar,y,bar,h);
  for(let i=1;i<cols;i++)c.fillRect(x+w*i/cols-bar/2,y,bar,h);
  for(let j=1;j<rows;j++)c.fillRect(x,y+h*j/rows-bar/2,w,bar);
}
// Vertical or horizontal raised-metal/stone name characters as a canvas plaque texture.
export function signTexture(ctx,{text,vertical=false,ink='#8a6a2a',ground=null,px=96,font='"Noto Serif CJK SC","AR PL UKai CN",serif'}){
  const n=[...text].length,W=vertical?px:px*n,H=vertical?px*n:px;
  const tex=ctx.canvas(W,H,(c,w,h)=>{
    if(ground){c.fillStyle=ground;c.fillRect(0,0,w,h);}else c.clearRect(0,0,w,h);
    c.fillStyle=ink;c.font='bold '+Math.round(px*.82)+'px '+font;c.textAlign='center';c.textBaseline='middle';
    [...text].forEach((ch,i)=>{
      const x=vertical?w/2:px*(i+.5),y=vertical?px*(i+.5):h/2;
      c.fillStyle='rgba(0,0,0,.35)';c.fillText(ch,x+px*.03,y+px*.03);c.fillStyle=ink;c.fillText(ch,x,y);
    });
  });
  tex.wrapS=tex.wrapT=T.ClampToEdgeWrapping;
  return tex;
}
// A vertical quad facing +z (width w, height h, bottom-left-centred at x,y,z), for signs and glazing.
export function panel(w,h,x,y,z,ry=0,color=0xffffff){
  const g=new T.PlaneGeometry(w,h);g.translate(0,h/2,0);
  // Flip v so canvas row 0 (top) lands at the top: framework textures use flipY=false. For a quad
  // with its own texture only: an atlas cell (part.uv) is remapped by merge, which flips v itself.
  const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setY(i,1-uv.getY(i));
  g.rotateY(ry);g.translate(x,y,z);
  return part(g,color);
}
