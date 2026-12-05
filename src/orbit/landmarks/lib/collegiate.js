import * as T from 'three';
import {box,part,pose} from './geometry.js';
import {walls,cap,coping,offset,bayTexture,brickFill,glass,panel} from './massing.js';
import {hipRoof} from './classical.js';
import {deck,gear,roofMaterial} from './roof.js';

// Tsinghua's 1910s–30s collegiate brick buildings (科学馆, 化学馆, 机械馆, 生物馆, 同方部 …):
// face brick (red, or grey 青砖) over a granite plinth, white stone sills/string courses/cornice,
// tall dark-framed multi-pane windows, and an entrance bay painted as one canvas. Everything comes
// from a spec so each module stays a page of measured numbers:
//   pts        footprint (local frame, front = +z)
//   H          wall height to the eave / parapet top;   plinth  granite base height
//   floors     floor levels (m) for the window rows;     bay     window module along the wall
//   win        {w,h,sill,pair:0|gap,cols,rows,frame,arch}  sill = height above the floor level
//   brick      colours for brickFill;  trim  white stone colour;  courses  string-course heights
//   roof       {type:'hip',rise,overhang,color,brackets} | {type:'flat',parapet,cornice,color}
//   entrance   {x,w,h,proud,top:height of the bay, draw(c,w,h) painter in metres (y up), steps}
// Returns {group, parts:{wall,plain}} — modules may push extra plain parts before calling finish().
export function collegiate(ctx,spec){
  const {THREE,detail}=ctx;
  const {pts,H,plinth=1.0,floors,bay=3.6,win,brick,trim='#e7e3d8',courses=[],roof}=spec;
  const wall=[],entry=[],plain=[],decks=[];   // decks: grey membrane flat roofs (lib/roof.js)
  const px=detail>1?40:detail?26:14;
  const wallMap=bayTexture(ctx,{bay,storey:H,px,draw(c,bw,bh){
    brickFill(c,0,plinth,bw,bh-plinth,{...brick,course:detail>1?.075:.15});
    c.fillStyle=spec.granite||'#8f8c85';c.fillRect(0,0,bw,plinth);
    c.fillStyle='rgba(0,0,0,.12)';for(let y=plinth/2;y<plinth;y+=plinth/2)c.fillRect(0,y,bw,.03);
    c.fillStyle=trim;c.fillRect(0,plinth-.08,bw,.1);
    for(const y of courses)c.fillRect(0,y,bw,.12);
    for(const f of floors){
      const y=f+win.sill,hh=typeof win.h==='function'?win.h(f):win.h;
      const n=win.pair?2:1,ww=win.w,gap=win.pair||0,x0=(bw-(n*ww+(n-1)*gap))/2;
      for(let k=0;k<n;k++){
        const x=x0+k*(ww+gap);
        if(win.recess){c.fillStyle='rgba(0,0,0,.10)';c.fillRect(x-.12,y-.1,ww+.24,hh+.2);}
        glass(c,x,y,ww,hh,{cols:win.cols||2,rows:win.rows||3,frame:win.frame||'#2b2621',bar:.05,color:'rgba(48,58,62,.45)'});
        c.fillStyle=trim;c.fillRect(x-.08,y-.12,ww+.16,.12);                           // stone sill
        if(win.lintel!==false){c.fillStyle=win.lintel||'rgba(0,0,0,.14)';c.fillRect(x-.06,y+hh,ww+.12,.18);}
      }
    }
  }});
  wall.push(walls(pts,0,H,{bay,storey:H,u0:spec.u0||0}));
  if(roof.type!=='hip'){
    // Flat roofs (机械馆, 土木馆, 同方部): the shared grey membrane and plant (lib/roof.js).
    decks.push(deck(pts,H-.02));
    plain.push(...gear(pts,H-.02,{detail,seed:H*7|0,heads:0,tank:false,drains:false,rows:1}));
    if(roof.type==='flat')plain.push(...coping(pts,H,roof.parapet??.5,roof.cornice??trim,roof.over??.25));
  }else{
    plain.push(cap(pts,H-.02,spec.roofFlat||0x8b8a84));
    // Hip roofs over the footprint bounds or over roof.rects ([[x0,z0,x1,z1],…] for L/U plans);
    // broad eaves with a fascia band.
    const xs=pts.map(p=>p[0]),zs=pts.map(p=>p[1]);
    const rects=roof.rects||[[Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)]];
    const o=roof.overhang??1.2;
    for(const [x0,z0,x1,z1] of rects){
      const w=x1-x0,d=z1-z0,cx=(x0+x1)/2,cz=(z0+z1)/2,along=w>=d;
      const r=hipRoof({w:along?w:d,d:along?d:w,rise:roof.rise,color:roof.color??0x8f8d86,overhang:o});
      r.matrix=pose(cx,H,cz,along?0:Math.PI/2);plain.push(r);
    }
    plain.push(...slabBand(offset(pts,o),H-.25,H,roof.fascia??0x5b625d));
  }
  // Bracket / modillion row under the eave or cornice (detail 2).
  if(roof.brackets && detail>1){
    const s=sideSign(pts),out=roof.type==='hip'?.45:.25;
    for(const [a,b] of edges(pts)){
      const len=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.floor(len/(roof.bracketPitch??1.1)),ang=Math.atan2(b[1]-a[1],b[0]-a[0]);
      const nx=(b[1]-a[1])/len,nz=-(b[0]-a[0])/len;
      for(let i=1;i<n;i++){const t=i/n,x=a[0]+(b[0]-a[0])*t+nx*s*out,z=a[1]+(b[1]-a[1])*t+nz*s*out;plain.push(box(.16,.3,out*2,roof.bracketColor??0x6a716b,x,H-.55,z,-ang+Math.PI/2));}
    }
  }
  const finish=(group)=>{
    group.add(ctx.merge(wall,ctx.material({map:wallMap,flat:true,snow:.4,glow:1})));
    if(entry.length)group.add(ctx.merge(entry,ctx.material({map:spec.entryMap,snow:.3,glow:.4})));
    group.add(ctx.merge(plain,ctx.material({snow:.8,flat:true})));
    if(decks.length)group.add(ctx.merge(decks,roofMaterial(ctx)));
    return group;
  };
  // Entrance bay: a proud brick block with its front painted as one canvas.
  if(spec.entrance){
    const e=spec.entrance,front=Math.max(...pts.map(p=>p[1]));
    const din=e.depth??3;
    plain.push(box(e.w,e.top,e.proud+din,spec.bayColor??brick.colors[0],e.x,0,front+(e.proud-din)/2-.01));
    spec.entryMap=ctx.canvas(Math.round(e.w*(detail>1?48:24)),Math.round(e.top*(detail>1?48:24)),(c,w,h)=>{
      c.translate(0,h);c.scale(w/e.w,-h/e.top);
      brickFill(c,0,0,e.w,e.top,{...brick,course:detail>1?.075:.15});
      e.draw(c,e.w,e.top);
    });
    spec.entryMap.wrapS=spec.entryMap.wrapT=T.ClampToEdgeWrapping;
    entry.push(panel(e.w,e.top,e.x,0,front+e.proud+.01));
    if(e.cap)plain.push(box(e.w+.3,.35,e.proud+.3,e.cap,e.x,e.top-.2,front+e.proud/2));
    if(e.steps){
      const [n,w]=e.steps;
      for(let i=0;i<n;i++)plain.push(box(w,.16,.36*(n-i),0x9b978e,e.x,i*.16,front+e.proud+.36*(n-i)/2));
    }
  }
  return {wall,plain,entry,finish};
}
// Text in a y-up painter context (the entrance canvas): un-flips locally.
export function upText(c,str,x,y,size,color,font='"Noto Serif CJK SC","Noto Sans CJK SC",serif',spacing=0){
  const k=Math.abs(c.getTransform().a)||1;
  c.save();c.translate(x,y);c.scale(1/k,-1/k);c.fillStyle=color;c.font='bold '+(size*k)+'px '+font;c.textAlign='center';c.textBaseline='middle';
  if('letterSpacing' in c)c.letterSpacing=(spacing*k)+'px';
  c.fillText(str,0,0);c.restore();
}
function edges(pts){return pts.map((p,i)=>[p,pts[(i+1)%pts.length]]);}
function sideSign(pts){return Math.sign(pts.reduce((s,[x,z],i)=>{const [x2,z2]=pts[(i+1)%pts.length];return s+x*z2-x2*z;},0))||1;}
function slabBand(pts,y0,y1,color){return [walls(pts,y0,y1,{color}),cap(pts,y0,color,true)];}
