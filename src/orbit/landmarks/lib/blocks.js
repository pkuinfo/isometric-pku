import * as T from 'three';
import {part,pose} from './geometry.js';

// Block massing for buildings made of overlapping rectangular bars (courtyard blocks, stepped wings):
// bars = [{x0,z0,x1,z1,base?,…}] in the module's local frame, topOf(bar) = wall-top height; a bar with a
// `base` hangs from that height (cantilevered storeys over a lower terrace). The bars are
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
  // Two layers: bars standing on the ground, and bars with a `base` (cantilevered storeys over a terrace).
  const g={top:new Float32Array(W*H),id:new Int16Array(W*H).fill(-1)};
  const o={top:new Float32Array(W*H),base:new Float32Array(W*H),id:new Int16Array(W*H).fill(-1)};
  bars.forEach((b,k)=>{
    const t=topOf(b),L=b.base>0?o:g;
    const i0=Math.round((b.x0-X0)/CELL),i1=Math.round((b.x1-X0)/CELL),j0=Math.round((b.z0-Z0)/CELL),j1=Math.round((b.z1-Z0)/CELL);
    for(let j=j0;j<j1;j++)for(let i=i0;i<i1;i++){const c=j*W+i;if(t>L.top[c]){L.top[c]=t;L.id[c]=k;if(L===o)o.base[c]=b.base;}}
  });
  const inside=(i,j)=>i>=0&&j>=0&&i<W&&j<H;
  // Own wall range at a cell against the neighbour cell n: grounded layer walls from the neighbour's grounded
  // top; raised layer walls from its base, or from a neighbour that covers it there.
  const face=(c,n)=>{
    const out=[];
    if(g.top[c]>0){const hn=n<0?0:g.top[n];if(g.top[c]>hn+.01)out.push([hn,g.top[c],g.id[c]]);}
    if(o.top[c]>0){
      let hn=o.base[c];
      if(n>=0){if(g.top[n]>hn+.01)hn=g.top[n];if(o.top[n]>0&&o.base[n]<=o.base[c]+.01&&o.top[n]>hn)hn=o.top[n];}
      if(o.top[c]>hn+.01)out.push([hn,o.top[c],o.id[c]]);
    }
    return out;
  };
  const runs=[];   // {a,b,y0,y1,bar}
  // Faces normal ∓z (rows) and ∓x (columns), one run per stretch of cells with the same wall ranges.
  const emit=(dirZ)=>{
    const cross=dirZ?H:W,len=dirZ?W:H;
    for(let s=0;s<cross;s++)for(const d of [-1,1]){
      let start=-1,key='',ranges=[];
      const flush=(end)=>{
        if(start<0)return;
        for(const [y0,y1,bar] of ranges){
          if(dirZ){const z=Z0+(d<0?s:s+1)*CELL,xa=X0+start*CELL,xb=X0+end*CELL;runs.push(d<0?{a:[xb,z],b:[xa,z],y0,y1,bar}:{a:[xa,z],b:[xb,z],y0,y1,bar});}
          else{const x=X0+(d<0?s:s+1)*CELL,za=Z0+start*CELL,zb=Z0+end*CELL;runs.push(d<0?{a:[x,za],b:[x,zb],y0,y1,bar}:{a:[x,zb],b:[x,za],y0,y1,bar});}
        }
        start=-1;
      };
      for(let t=0;t<len;t++){
        const i=dirZ?t:s,j=dirZ?s:t,c=j*W+i,qi=dirZ?i:i+d,qj=dirZ?j+d:j,n=inside(qi,qj)?qj*W+qi:-1;
        const faces=face(c,n),k=faces.map(f=>f.join('|')).join('/');
        if(k!==key){flush(t);key=k;ranges=faces;if(k)start=t;}
      }
      flush(len);
    }
  };
  emit(true);emit(false);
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

