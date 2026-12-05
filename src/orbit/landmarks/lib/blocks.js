import * as T from 'three';
import {part,pose} from './geometry.js';

// Block massing for buildings made of overlapping rectangular bars (courtyard blocks, stepped wings):
// bars = [{x0,z0,x1,z1,…}] in the module's local frame, topOf(bar) = wall-top height. The bars are
// rasterised into a height grid and every exposed wall run comes out once, from the neighbour's top to
// the bar's own top, so overlaps, courtyards and terraces need no special casing. Runs carry the bar
// index so a module can pick each bar's bands (lib/campus.js elevation()).

// Rasterise the bars into a height grid and emit the exposed wall runs (greedy, one quad strip per run of
// cells with the same own/neighbour height), so overlapping bars and courtyards need no special casing.
export function massing(bars,topOf,CELL=.5){
  let X0=1e9,Z0=1e9,X1=-1e9,Z1=-1e9;
  for(const b of bars){X0=Math.min(X0,b.x0);Z0=Math.min(Z0,b.z0);X1=Math.max(X1,b.x1);Z1=Math.max(Z1,b.z1);}
  X0=Math.floor(X0/CELL)*CELL-CELL;Z0=Math.floor(Z0/CELL)*CELL-CELL;
  const W=Math.ceil((X1-X0)/CELL)+2,H=Math.ceil((Z1-Z0)/CELL)+2;
  const h=new Float32Array(W*H),id=new Int16Array(W*H).fill(-1);
  bars.forEach((b,k)=>{
    const t=topOf(b);
    const i0=Math.round((b.x0-X0)/CELL),i1=Math.round((b.x1-X0)/CELL),j0=Math.round((b.z0-Z0)/CELL),j1=Math.round((b.z1-Z0)/CELL);
    for(let j=j0;j<j1;j++)for(let i=i0;i<i1;i++){const c=j*W+i;if(t>h[c]){h[c]=t;id[c]=k;}}
  });
  const at=(i,j)=>(i<0||j<0||i>=W||j>=H)?0:h[j*W+i];
  const runs=[];   // {a,b,y0,y1,bar}
  // Faces normal ∓z: scan rows.
  for(let j=0;j<H;j++)for(const dz of [-1,1]){
    let start=-1,key='';
    const flush=(end)=>{
      if(start<0)return;
      const [hs,hn,bar]=key.split('|').map(Number);
      const z=Z0+(dz<0?j:j+1)*CELL,xa=X0+start*CELL,xb=X0+end*CELL;
      runs.push(dz<0?{a:[xb,z],b:[xa,z],y0:hn,y1:hs,bar}:{a:[xa,z],b:[xb,z],y0:hn,y1:hs,bar});
      start=-1;
    };
    for(let i=0;i<W;i++){
      const c=j*W+i,hs=h[c],hn=at(i,j+dz);
      const k=hs>hn+.01?`${hs}|${hn}|${id[c]}`:'';
      if(k!==key){flush(i);key=k;if(k)start=i;}
    }
    flush(W);
  }
  // Faces normal ∓x: scan columns.
  for(let i=0;i<W;i++)for(const dx of [-1,1]){
    let start=-1,key='';
    const flush=(end)=>{
      if(start<0)return;
      const [hs,hn,bar]=key.split('|').map(Number);
      const x=X0+(dx<0?i:i+1)*CELL,za=Z0+start*CELL,zb=Z0+end*CELL;
      runs.push(dx<0?{a:[x,za],b:[x,zb],y0:hn,y1:hs,bar}:{a:[x,zb],b:[x,za],y0:hn,y1:hs,bar});
      start=-1;
    };
    for(let j=0;j<H;j++){
      const c=j*W+i,hs=h[c],hn=at(i+dx,j);
      const k=hs>hn+.01?`${hs}|${hn}|${id[c]}`:'';
      if(k!==key){flush(j);key=k;if(k)start=j;}
    }
    flush(H);
  }
  return runs;
}

// Hip roof cut flat: four slopes rising `rise` over a horizontal run `run`, a flat top, eave `over` outside w×d.
export function mansard(w,d,rise,run,over,x,y,z,uv,color='#ffffff'){
  const hw=w/2+over,hd=d/2+over,iw=Math.max(.5,hw-run),idp=Math.max(.5,hd-run);
  const A=[-hw,0,hd],B=[hw,0,hd],C=[hw,0,-hd],D=[-hw,0,-hd],a=[-iw,rise,idp],b=[iw,rise,idp],c=[iw,rise,-idp],d2=[-iw,rise,-idp];
  const pos=[],uvs=[];
  const quad=(p,q,r,s)=>{for(const v of [p,q,r,p,r,s])pos.push(...v);uvs.push(0,0,1,0,1,1,0,0,1,1,0,1);};   // one atlas cell per face
  quad(A,B,b,a);quad(B,C,c,b);quad(C,D,d2,c);quad(D,A,a,d2);quad(a,b,c,d2);
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));g.computeVertexNormals();
  return {...part(g,color,pose(x,y,z)),uv};
}

