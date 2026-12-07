// 燕京大学 "adaptive Chinese" hall (Henry K. Murphy, 1920s): the shared vocabulary of 外文楼, 化学北楼,
// 民主楼, 俄文楼, 德才均备斋 … read from photos ($S/refs/yenching/*): a granite plinth, two storeys of
// white plaster between engaged red columns, red-framed windows with a 步步锦 lattice transom over
// three-light casements, a two-tier blue-green 旋子彩画 beam band, a dark 斗拱 strip and a grey 筒瓦
// roof (庑殿 or 歇山) with 正吻. Everything except the roof tiles goes through ONE atlas, so a hall
// costs two draws. Local frame: x along the main front, +z = front, y up, metres, origin = footprint
// centre at the plinth foot.
import {atlas,caihua,plaque,bracketBand,barrelTiles,eaveTiles,granite,GOLD} from './paint.js';
import {box,cylinder} from './geometry.js';
import {roof,lion} from './timber.js';
import {tiles} from './facade.js';
import {metres,pane} from './campus.js';

export const PLASTER='#ebe7dc',COLUMN='#a2291f',FRAME='#9a2a20',GRANITE='#a9a59a';
const PPM=30;   // atlas pixels per metre for wall cells (scaled down with textureSize on weaker tiers)

// Red window: lattice transom (步步锦) over three casement lights. Glass alpha < 1 glows at night.
export function casement(c,x,y,w,h,{transom=.3,lights=3}={}){
  c.fillStyle=FRAME;c.fillRect(x-.1,y-.1,w+.2,h+.2);
  const th=h*transom;
  pane(c,x,y+th,w,h-th,{cols:lights,rows:1,frame:FRAME,bar:.09,tint:'rgba(52,62,70,.62)'});
  pane(c,x,y,w,th,{cols:Math.max(2,Math.round(w/.42)),rows:2,frame:FRAME,bar:.05,tint:'rgba(44,40,38,.7)',sky:false});
  c.fillStyle=FRAME;c.fillRect(x,y+th-.05,w,.1);
}
// Glazed double door with a lattice transom.
function doorway(c,x,y,w,h){
  c.fillStyle=FRAME;c.fillRect(x-.12,y-.12,w+.24,h+.12);
  pane(c,x,y,w,h*.24,{cols:4,rows:2,frame:FRAME,bar:.05,tint:'rgba(44,40,38,.75)',sky:false});
  for(const k of [0,.5]){
    c.fillStyle='#8e2219';c.fillRect(x+w*k,y+h*.24,w*.5,h*.76);
    pane(c,x+w*k+.14,y+h*.3,w*.5-.28,h*.38,{cols:2,rows:3,frame:'#8e2219',bar:.05,tint:'rgba(40,46,52,.7)'});
    c.fillStyle='rgba(0,0,0,.18)';c.fillRect(x+w*k+.14,y+h*.74,w*.5-.28,h*.2);
  }
  c.fillStyle='#5a1610';c.fillRect(x+w/2-.03,y+h*.24,.06,h*.76);
}

// Wall cell painter for one bay, w × H metres (H = both storeys above the plinth). kinds:
// w2 two windows a storey, w3 narrow-wide-narrow, w1 one window, door (w3 above, door below),
// grid (民主楼: one big lattice window a storey with a carved white panel between), wall (blank).
function bay(kind,w,H,floor,{columns=true}={}){
  return metres(w,H,(c)=>{
    c.fillStyle=PLASTER;c.fillRect(0,0,w,H);
    const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(0,0,0,.10)');g.addColorStop(.25,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(90,80,60,.06)');
    c.fillStyle=g;c.fillRect(0,0,w,H);
    // y is measured down from the beam band; storey 2 sits above `floor`, storey 1 below.
    const s2=[H-floor-.1-2.85-.55,2.85],s1=[H-.55-2.6-.25,2.6];   // [top,height]: sills at 0.9 / 0.55 m (photo estimates)
    const row=(xs,ww,[top,h])=>xs.forEach(x=>casement(c,x,top,ww,h));
    if(kind==='w2'||kind==='w1'){
      const n=kind==='w2'?2:1,ww=Math.min(2.7,(w-1.3)/n-.4),gap=(w-n*ww)/(n+1);
      const xs=[...Array(n)].map((_,i)=>gap+i*(ww+gap));
      row(xs,ww,s2);row(xs,ww,s1);
    }else if(kind==='tall'){
      // 第一体育馆 hall: one tall window a bay through the whole wall (lattice head, two casement tiers).
      const ww=Math.min(3.4,w-2.4),x=(w-ww)/2,top=.7,hh=H-1.4;
      casement(c,x,top,ww,hh*.5,{transom:.36,lights:4});casement(c,x,top+hh*.5+.12,ww,hh*.5-.12,{transom:0,lights:4});
    }else if(kind==='door3'){
      // 俄文楼: three windows above; below a double door between two single glazed doors.
      const wide=Math.min(2.6,w*.3),nar=Math.min(1.5,w*.17),gap=(w-wide-2*nar)/4,xs=[gap,2*gap+nar,3*gap+nar+wide];
      xs.forEach((x,i)=>casement(c,x,s2[0],i===1?wide:nar,s2[1]));
      xs.forEach((x,i)=>doorway(c,x+.05,H-floor+.45,(i===1?wide:nar)-.1,floor-.45));
    }else if(kind==='w3'||kind==='door'){
      const wide=Math.min(2.6,w*.28),nar=Math.min(1.5,w*.15),gap=(w-wide-2*nar)/4;
      const xs=[gap,2*gap+nar,3*gap+nar+wide];
      xs.forEach((x,i)=>casement(c,x,s2[0],i===1?wide:nar,s2[1]));
      if(kind==='w3')xs.forEach((x,i)=>casement(c,x,s1[0],i===1?wide:nar,s1[1]));
      else{
        casement(c,xs[0],s1[0],nar,s1[1]);casement(c,xs[2],s1[0],nar,s1[1]);
        doorway(c,xs[1]+.1,H-floor+.35,wide-.2,floor-.35);
      }
    }else if(kind==='grid'){
      const ww=w-2.2,x=1.1;
      casement(c,x,s2[0]-.4,ww,s2[1]+.6,{transom:.42,lights:6});
      casement(c,x,s1[0],ww,s1[1]+.3,{transom:.35,lights:6});
      c.fillStyle='#f2efe7';c.fillRect(x,s2[0]+s2[1]+.45,ww,s1[0]-s2[0]-s2[1]-.65);
      c.strokeStyle='rgba(120,112,98,.55)';c.lineWidth=.05;
      for(let k=0;k<3;k++){const cx=x+ww*(k+.5)/3,cy=(s2[0]+s2[1]+s1[0])/2+.1;c.beginPath();c.arc(cx-.18,cy,.2,0,6.3);c.arc(cx+.18,cy,.2,0,6.3);c.stroke();}
    }
    // Floor band between the storeys, plaster shadow line under the beam.
    c.fillStyle='rgba(0,0,0,.07)';c.fillRect(0,H-floor-.1,w,.12);
    if(columns && kind!=='wall'){c.fillStyle=COLUMN;c.fillRect(0,0,.32,H);c.fillRect(w-.32,0,.32,H);}
  });
}

// spec: {L,D,plinth,H,floor,beam?,bracket?,ridgeY,style,over?,front:[[w,kind],…],back?,ends?:[[w,kind],…],
//   columns?:'front'|'all'|'none', entrances:[{side:1|-1,x,w?,steps?,canopy?,plaque?:[text,ground,ink],lions?,yulu?}],
//   roof?:{…extra roof() options}}
// Returns {group,A,plain,walls,top} — call finish() after adding extra parts to merge everything.
export function hall(ctx,spec){
  const {THREE:T,detail}=ctx;
  const {L,D,plinth,H,floor}=spec,beam=spec.beam??1.2,bracket=spec.bracket??.5;
  const top=plinth+H,eaveY=top+beam+bracket;
  const A=spec.atlas??atlas(ctx,1024),id=spec.key??'';
  const cells=new Map();
  const cell=(kind,w0)=>{
    const w=Math.round(w0*4)/4;   // near-equal bays share a cell (the wall quad stretches it back)
    const key=kind+':'+w.toFixed(2)+':'+H+':'+floor;
    if(!cells.has(key))cells.set(key,A.rects[key]??A.add(key,Math.round(w*PPM),Math.round(H*PPM),bay(kind,w,H,floor,{columns:spec.columns!=='none'})));
    return cells.get(key);
  };
  const uvBeam=A.rects['beam']??A.add('beam',192,48,(c,w,h)=>{caihua(false)(c,w,h*.56);c.save();c.translate(0,h*.56);c.fillStyle='#a2291f';c.fillRect(0,0,w,h*.1);c.translate(0,h*.1);caihua(true,false)(c,w,h*.34);c.restore();});
  const uvBracket=A.rects['bracket']??A.add('bracket',192,24,bracketBand(24));
  const uvStone=A.rects['stone']??A.add('stone',96,96,granite(GRANITE));
  const uvWhite=A.rects['white']??A.add('white',8,8,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);});
  const walls=[],plain=[];
  // One side of bays from a to b along the local outline (outward normal on the left of a→b).
  function side(a,b,bays){
    const len=Math.hypot(b[0]-a[0],b[1]-a[1]),sum=bays.reduce((s,[w])=>s+w,0),k=len/sum;
    let t=0;
    for(const [w,kind] of bays){
      const p=[a[0]+(b[0]-a[0])*t/sum,a[1]+(b[1]-a[1])*t/sum],q=[a[0]+(b[0]-a[0])*(t+w)/sum,a[1]+(b[1]-a[1])*(t+w)/sum];
      walls.push(tiles(p,q,plinth,H,1,1,cell(kind,w*k)));t+=w;
    }
    walls.push(tiles(a,b,top,beam,Math.max(1,Math.round(len/4.2)),1,uvBeam));
    walls.push(tiles(a,b,top+beam,bracket,Math.max(1,Math.round(len/2.4)),1,uvBracket));
  }
  const front=spec.front,back=spec.back??front.map(([w,k])=>[w,k==='door'?'w3':k]);
  const ends=spec.ends??[[D/3,'w2'],[D/3,'w2'],[D/3,'w2']];
  side([-L/2,D/2],[L/2,D/2],front);
  side([L/2,-D/2],[-L/2,-D/2],[...back].reverse());
  side([L/2,D/2],[L/2,-D/2],spec.endsRight??ends);
  side([-L/2,-D/2],[-L/2,D/2],spec.endsLeft??ends);
  plain.push(box(L+.5,plinth,D+.5,'#ffffff',0,0,0,0,uvStone));
  plain.push(box(L+.6,.12,D+.6,'#d8d3c6',0,plinth-.12,0));
  // Engaged red columns at the bay lines (front/back) and the corners.
  if(detail>0 && spec.columns!=='none'){
    const seg=detail>1?8:6,h=H+beam*.1;
    // Columns stand on every bay line except the outer edges of blank 'wall' bays (民主楼's white ends).
    const line=(bays,z,sx)=>{let x=-L/2;const sum=bays.reduce((s,[w])=>s+w,0);for(let i=0;i<=bays.length;i++){
      const blank=(i===0 && bays[0][1]==='wall')||(i===bays.length && bays[i-1][1]==='wall');
      if(!blank){plain.push(cylinder(.3,.27,h,'#a2291f',sx*x,plinth,z,seg));plain.push(box(.75,.25,.75,'#b5b0a4',sx*x,plinth-.02,z));}
      if(i<bays.length)x+=bays[i][0]*L/sum;}};
    line(front,D/2+.08,1);
    if(spec.columns==='all')line(back,-D/2-.08,-1);
  }
  // Entrances: steps (optionally with a carved 御路 ramp), door canopy, plaque, lions.
  for(const e of spec.entrances??[]){
    const z0=e.side*D/2,w=e.w??3.6,n=e.steps??Math.max(2,Math.round(plinth/.16)),run=.34;
    for(let i=0;i<n;i++){
      const sh=plinth*(n-i)/n,d=(i+1)*run;
      plain.push(box(w+1.2,sh,run+.02,'#b4afa3',e.x,0,z0+e.side*(d-run/2)));
    }
    if(e.yulu)plain.push(box(1.0,.06,n*run,'#c4bfb2',e.x,plinth*.5,z0+e.side*n*run/2));
    const along=pz=>pz*e.side;
    if(e.canopy){
      const cy=plinth+floor-.35,cw=w+1.0;
      const uvC=A.add('canopy'+id+e.x,160,24,caihua(true,false));
      plain.push({...box(cw,.55,1.5,'#f1eee6',e.x,cy,z0+along(.75)),uv:uvWhite});
      walls.push({...box(cw+.02,.42,.04,'#ffffff',e.x,cy+.06,z0+along(1.52)),uv:uvC});
      plain.push({...box(cw+.2,.12,1.7,'#5d5f5b',e.x,cy+.55,z0+along(.8)),uv:uvWhite});
    }
    if(e.plaque){
      // [text, ground, ink, y?, width?]; an empty text leaves a blank board for a catalog sign (which
      // the sign layer draws on its own) to sit on.
      const [text,ground,ink,py,pw0]=e.plaque,pw=pw0??Math.min(w+1,text.length*.62+.6);
      const uvP=A.add('plaque'+id+e.x,Math.round(pw*60),48,text?plaque(text,undefined,ground,ink):(c,w,h)=>{c.fillStyle=ink;c.fillRect(0,0,w,h);c.fillStyle=ground;c.fillRect(3,3,w-6,h-6);});
      walls.push({...box(pw,.8,.08,'#ffffff',e.x,py??plinth+floor+(e.canopy?.35:-.05),z0+along(.06)),uv:uvP});
    }
    if(e.lions && detail>0)for(const s of [-1,1])plain.push(...lion(e.x+s*(w/2+1.6),0,z0+along(n*run+.4),e.side>0?0:Math.PI,detail,.62,'#9a978e',s<0));
  }
  // Roof: grey 筒瓦 over the whole block.
  // roofL / roofDX: a roof longer than the walls (德才均备斋 carry it over an open end loggia).
  const r=roof({width:(spec.roofL??L)+.3,depth:D+.3,eaveY,ridgeY:spec.ridgeY,overhang:spec.over??1.5,style:spec.style,detail:spec.roofDetail??detail,
    upturn:.28,flare:.22,breakV:.42,tileUV:[.24,.32],gableColor:'#a23128',rafterColor:'#2f4f6a',...spec.roof});
  if(spec.roofDX)for(const p of [...r.tiles,...r.trim])p.matrix=new T.Matrix4().makeTranslation(spec.roofDX,0,0).multiply(p.matrix??new T.Matrix4());
  const group=new T.Group();
  // Soffit and the top of the wall core (seen through the eave gap from above).
  plain.push(box((spec.roofL??L)+.2,.1,D+.2,'#3a3f45',spec.roofDX??0,eaveY-.08,0));
  // Everything for the atlas material (plain parts on the white cell), and the roof tiles.
  const atlasParts=()=>[...walls,...[...plain,...r.trim].map(p=>p.uv?p:{...p,uv:uvWhite})];
  return {group,A,walls,plain,uvWhite,uvBeam,uvStone,roof:r,eaveY,top,cell,atlasParts,
    finish(){
      group.add(ctx.merge(r.tiles,ctx.material({map:tileMap(ctx),roofTiles:1,snow:1})));
      group.add(ctx.merge(atlasParts(),ctx.material({map:A.texture(),snow:.5,glow:.6,flat:true})));
      return group;
    }};
}
// Grey 筒瓦 roof map: 3 tile rows + the 瓦当/滴水 eave row (see timber.roof).
export function tileMap(ctx){
  return ctx.canvas(128,512,c=>{
    const tile=barrelTiles('#6c6e6a','#464846'),eave=eaveTiles();
    for(let i=0;i<4;i++){c.save();c.translate(0,i*128);c.beginPath();c.rect(0,0,128,128);c.clip();tile(c,128,128);c.restore();}
    c.save();c.translate(0,448);eave(c,128,64);c.restore();
  });
}
