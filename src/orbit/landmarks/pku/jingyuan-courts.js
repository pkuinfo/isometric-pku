// 静园六院: the six courtyard compounds on the 静园 lawn (一–三院 on the west side, 四–六院 on the east;
// official text https://zys.pku.edu.cn/wwbh/wwxx/6bazys352.htm: wooden structure, carved beams, a grey-
// roofed red gatehouse each, low grey rubble "tiger-skin" walls). Photos $S/refs/pku-courts/jingyuan_
// hall/row/gable/door.jpg and pku-daily/jingyuan/jy1.jpg: grey brick (青砖 #7A7873) halls on a stone
// plinth, deep-red (#B3241F) lattice windows and doors, red eave boards, grey 筒瓦 roofs; the main hall
// has two storeys, the side halls one, their 硬山 gables face the lawn. Layout per compound from the
// voxel models (all six identical, mirrored east/west): main hall 11 m deep across the back, 35 m long,
// eave ≈ 8 m, ridge ≈ 12.4 m, hipped ends; two 5.4 m side halls (ridge ≈ 6.5 m) running toward the
// lawn; a rubble wall 2.5 m behind the lawn edge with the gate in the middle (the gatehouse and
// wisteria are pku/jingyuan.js). Bay widths, window sizes and storey heights are photo estimates.
import {atlas,lattice} from '../lib/paint.js';
import {box} from '../lib/geometry.js';
import {roof} from '../lib/timber.js';
import {tiles} from '../lib/facade.js';
import {metres,brickWall,pane} from '../lib/campus.js';
import {tileMap} from '../lib/yenching.js';

const RED='#a8281f',RED_DARK='#7e1d16',BRICK=[122,121,116];
// [model id, lawn-edge x, facing: +1 = lawn to the east (west row), −1 = lawn to the west]
const COURTS=[['way/272364819',-200.6,1],['way/272364820',-200.4,1],['way/272364821',-199.3,1],
  ['way/272364822',-125.9,-1],['way/272364823',-127.1,-1],['way/272364824',-127.0,-1]];
const PL=.6,HD=11,HH=7.2,FL=3.6,WW=5.4,WH=3.6;

// Red lattice window (步步锦 head over casements); glass alpha < 1 glows at night.
function win(c,x,y,w,h){
  c.fillStyle=RED;c.fillRect(x-.12,y-.12,w+.24,h+.24);
  pane(c,x,y+h*.32,w,h*.68,{cols:4,rows:2,frame:RED,bar:.07,tint:'rgba(48,56,62,.62)'});
  pane(c,x,y,w,h*.32,{cols:Math.round(w/.3),rows:2,frame:RED,bar:.05,tint:'rgba(40,36,34,.75)',sky:false});
}
function wall(c,w,h,band){
  brickWall(c,0,0,w,h,{base:BRICK,course:.1,unit:[.22,.3],jitter:9,joint:'rgba(70,70,68,.45)'});
  c.fillStyle='#8f8c84';c.fillRect(0,h-.35,w,.35);                         // stone plinth course
  if(band)c.fillStyle='#86847d',c.fillRect(0,h-band-.18,w,.18);              // floor band
}

// Boston ivy over brick (jy2.jpg, Grass,_Jingyuan_Garden,_Peking_University.JPG: the halls' gable
// ends toward the lawn are green to the eaves, a few windows left clear): overlapping leaf clumps in
// three greens, denser low down, a ragged top edge. Coverage is a photo estimate. A cut-out sheet over
// the painted brick (opts.vine), so the wall and its stems show once the leaves are down. The empty part keeps a
// trace of green: texels that blend into it stay green, not black.
function ivy(c,w,h,seed,cover=.9){
  c.clearRect(0,0,w,h);c.fillStyle='rgba(78,122,58,.06)';c.fillRect(0,0,w,h);
  let s=seed;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  const n=Math.round(w*h*34);
  for(let i=0;i<n;i++){
    const x=r()*w,y=r()*h,top=(1-cover)*h+Math.sin(x*1.7+seed)*.35*h*(1-cover);
    if(y<top && r()<.85)continue;
    const g=r();c.fillStyle=g<.4?'#3c6230':g<.8?'#4e7a3a':'#62873f';
    c.beginPath();c.arc(x,y,.1+r()*.14,0,7);c.fill();
  }
}

// What the leaves leave behind: a brown web of stems over the brick, as on the gable still bare on
// 21 April 2014 (Commons, Grass,_Jingyuan_Garden,_Peking_University.JPG; mean colour there #655a3a–#706146).
function stems(c,w,h,seed,cover=.9){
  let s=seed+31;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  const n=Math.round(w*h*30);
  for(let i=0;i<n;i++){
    const x=r()*w,y=r()*h,l=.12+r()*.3,a=-Math.PI/2+(r()-.5)*2.2,g=r();
    if(y<(1-cover)*h && r()<.85)continue;
    c.strokeStyle=g<.4?'rgba(84,68,46,.8)':g<.8?'rgba(116,96,68,.8)':'rgba(150,126,92,.7)';c.lineWidth=.02+r()*.03;
    c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke();
  }
}
// Twin arched windows of a side hall's gable, pale brick surround (same photo; sizes scaled from it).
function twinArch(c,w,h){
  for(const x of [w/2-.5,w/2+.5])for(const [half,color] of [[.4,'#a39a88'],[.32,'#2f2c29']]){
    c.fillStyle=color;c.beginPath();c.moveTo(x-half,h-1.95);c.lineTo(x-half,h-2.95);c.arc(x,h-2.95,half,Math.PI,0);c.lineTo(x+half,h-1.95);c.closePath();c.fill();
  }
}

function court([id,ex,face],k){return {
  id:'pku-jingyuan-court-'+k,campus:'pku',replaces:[id],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const [x0,,z0,x1,,z1]=anchor.bounds,span=z1-z0;
    const back=face>0?ex-x0:x1-ex;               // lawn edge → outer eave of the main hall
    const L=span-2,hz=-(back-1-HD/2),front=hz+HD/2,wingZ=span/2-3.5,wingEnd=-9.4,wingL=wingEnd-front;
    const A=atlas(ctx,1024);
    const hallBay=A.add('hb',136,288,metres(3.4,HH,(c,w,h)=>{wall(c,w,h,FL);for(const f of [0,FL])win(c,.6,h-f-FL+.75,2.2,2.25);}));
    const hallDoor=A.add('hd',136,288,metres(3.4,HH,(c,w,h)=>{
      wall(c,w,h,FL);win(c,.6,h-2*FL+.75,2.2,2.25);
      c.fillStyle=RED;c.fillRect(.5,h-3.25,2.4,3.25);
      pane(c,.62,h-3.15,2.16,.7,{cols:6,rows:2,frame:RED,bar:.05,tint:'rgba(40,36,34,.75)',sky:false});
      for(const s of [0,1.08]){c.fillStyle=RED_DARK;c.fillRect(.62+s+.12,h-2.3,.84,2.1);}
    }));
    const hallBlank=A.add('hn',136,288,metres(3.4,HH,(c,w,h)=>{wall(c,w,h,FL);stems(c,w,h,7+k,.8);win(c,1.0,h-2*FL+1.0,1.4,1.6);}));
    const hallIvy=A.add('ih',136,288,metres(3.4,HH,(c,w,h)=>ivy(c,w,h,7+k,.8)));
    const wingBay=A.add('wb',120,144,metres(3.0,WH,(c,w,h)=>{wall(c,w,h,0);win(c,.55,h-WH+.7,1.9,2.0);}));
    const wingEndCell=A.add('we',216,144,metres(5.4,WH,(c,w,h)=>{
      wall(c,w,h,0);stems(c,w,h,3+k,1);twinArch(c,w,h);
    }));
    const endIvy=A.add('ie',216,144,metres(5.4,WH,(c,w,h)=>ivy(c,w,h,3+k,1)));
    const gable=A.add('gb',96,48,metres(5.4,2.7,(c,w,h)=>{wall(c,w,h,0);stems(c,w,h,5+k,.9);c.fillStyle='#2f2c29';c.beginPath();c.arc(w/2,h-.65,.17,0,7);c.fill();}));
    const gableIvy=A.add('ig',96,48,metres(5.4,2.7,(c,w,h)=>ivy(c,w,h,5+k,.75)));
    const rubble=A.add('rb',128,32,metres(4,1,(c,w,h)=>{
      c.fillStyle='#d7d3c8';c.fillRect(0,0,w,h);
      let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;
      for(let i=0;i<46;i++){const v=96+r()*50|0;c.fillStyle=`rgb(${v},${v-2|0},${v-6|0})`;c.beginPath();
        const x=r()*w,y=r()*h*.85,a=.18+r()*.22;c.moveTo(x,y);c.lineTo(x+a*1.3,y+a*.2);c.lineTo(x+a*1.1,y+a);c.lineTo(x-.05,y+a*.8);c.fill();}
      c.fillStyle='#8e8b84';c.fillRect(0,0,w,.12);                                // brick coping
    }));
    const eaveBoard=A.add('eb',128,16,lattice(16,1,RED));
    const white=A.add('w',8,8,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);});
    const walls=[],plain=[],roofTiles=[],leaves=[],OUT=.06;   // leaves: ivy sheets OUT in front of the brick
    // Main hall (local frame of the compound: x along the lawn edge, +z toward the lawn).
    const nb=Math.max(7,Math.round(L/3.4)|1),mid=(nb-1)/2;
    const hallCell=(c)=>c===mid?hallDoor:hallBay;
    const a=[-L/2,front],b=[L/2,front],bb=[L/2,hz-HD/2],ba=[-L/2,hz-HD/2];
    walls.push(tiles(a,b,PL,HH,nb,1,hallCell),tiles(bb,ba,PL,HH,nb,1,()=>hallBay));
    walls.push(tiles(b,bb,PL,HH,3,1,()=>hallBlank),tiles(ba,a,PL,HH,3,1,()=>hallBlank));
    leaves.push(tiles([L/2+OUT,front],[L/2+OUT,hz-HD/2],PL,HH,3,1,()=>hallIvy),tiles([-L/2-OUT,hz-HD/2],[-L/2-OUT,front],PL,HH,3,1,()=>hallIvy));
    for(const [p,q,n] of [[a,b,12],[bb,ba,12],[b,bb,4],[ba,a,4]])walls.push(tiles(p,q,PL+HH,.35,n,1,eaveBoard));
    plain.push(box(L+.5,PL,HD+.5,'#8f8c84',0,0,hz));
    plain.push(box(L,.1,HD,'#3a3c3d',0,PL+HH+.3,hz));
    const r=roof({width:L+.2,depth:HD+.2,eaveY:PL+HH+.55,ridgeY:anchor.size.y-.2,overhang:1.0,style:'xieshan',detail:Math.min(detail,1),
      breakV:.4,upturn:.22,flare:.18,gableHalf:L/2-1.6,tileUV:[.24,.32],gableColor:'#8a8780',rafterColor:RED});
    const atHall=new T.Matrix4().makeTranslation(0,0,hz),moved=p=>({...p,matrix:atHall.clone().multiply(p.matrix??new T.Matrix4())});
    roofTiles.push(...r.tiles.map(moved));plain.push(...r.trim.map(moved));
    // Central steps to the hall door.
    for(let i=0;i<3;i++)plain.push(box(4.2-i*.3,PL*(3-i)/3,.36,'#a7a296',0,0,front+.18+(2-i)*.36));
    // Side halls: one storey, gable end toward the lawn.
    for(const s of [-1,1]){
      const xc=s*wingZ,zc=(front+wingEnd)/2,w2=WW/2;
      const p=[xc-w2,wingEnd],q=[xc+w2,wingEnd],qq=[xc+w2,front],pp=[xc-w2,front];
      const nw=Math.max(3,Math.round(wingL/3.0));
      walls.push(tiles(p,q,PL*.5,WH,1,1,wingEndCell));                         // lawn-side end
      leaves.push(tiles([xc-w2,wingEnd+OUT],[xc+w2,wingEnd+OUT],PL*.5,WH,1,1,endIvy));
      walls.push(s<0?tiles(q,qq,PL*.5,WH,nw,1,()=>wingBay):tiles(pp,p,PL*.5,WH,nw,1,()=>wingBay));   // courtyard side
      walls.push(s<0?tiles(pp,p,PL*.5,WH,nw,1,()=>wingBay):tiles(q,qq,PL*.5,WH,nw,1,()=>wingBay));
      plain.push(box(WW+.3,PL*.5,wingL,'#8f8c84',xc,0,zc));
      const wr=roof({width:wingL,depth:WW,eaveY:PL*.5+WH+.25,ridgeY:6.5,overhang:.45,style:'yingshan',detail:Math.min(detail,1),
        upturn:.06,flare:.05,tileUV:[.22,.3],gableColor:'#8a8780',rafterColor:RED});
      const turn=new T.Matrix4().makeRotationY(Math.PI/2).premultiply(new T.Matrix4().makeTranslation(xc,0,zc));
      for(const part of wr.tiles)roofTiles.push({...part,matrix:turn.clone().multiply(part.matrix??new T.Matrix4())});
      for(const part of wr.trim)plain.push({...part,matrix:turn.clone().multiply(part.matrix??new T.Matrix4())});
      // Brick gable triangle on the lawn end (硬山).
      const tri=new T.BufferGeometry(),gy=PL*.5+WH,gz=wingEnd-.02;
      tri.setAttribute('position',new T.Float32BufferAttribute([xc-w2-.2,gy,gz,xc+w2+.2,gy,gz,xc,6.4,gz],3));
      tri.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,.5,1],2));tri.computeVertexNormals();
      walls.push({geometry:tri,color:'#ffffff',uv:gable});
      const leafy=tri.clone();leafy.translate(0,0,OUT);leaves.push({geometry:leafy,color:'#ffffff',uv:gableIvy});
    }
    // Rubble wall along the lawn side (gate gap in the middle) and back to the side halls.
    const wz=-2.5,gap=1.7,wallH=1.0;
    for(const s of [-1,1]){
      const outer=s*(wingZ+WW/2);
      walls.push(s<0?tiles([outer,wz],[-gap,wz],0,wallH,6,1,rubble):tiles([gap,wz],[outer,wz],0,wallH,6,1,rubble));
      plain.push(box(Math.abs(outer)-gap,.12,.5,'#8e8b84',s*(gap+outer*s)/2,wallH,wz));
      const side=[[outer,wingEnd],[outer,wz]],front=s<0?[[outer,wz],[-gap,wz]]:[[gap,wz],[outer,wz]];
      if(s>0)side.reverse();
      walls.push(tiles(...side,0,wallH,2,1,rubble),tiles(side[1],side[0],0,wallH,2,1,rubble),tiles(front[1],front[0],0,wallH,6,1,rubble));   // both faces
    }
    // Court paving, creepers and gate posts are metres across: every level carries them (the far
    // bake left them out and the court turned pale and green at 393 → 315 m, critique c59 #3).
    plain.push(box(2*(wingZ-WW/2)-.4,.05,front-wz-.6,'#9b978e',0,0,(front+wz)/2));   // paved court
    // Creepers (jy1.jpg: Boston ivy over the rubble wall and the hall's end bays, a wisteria
    // tumbling over the gate): low green mounds along the lawn face of the wall, a thicker
    // canopy on the gate posts. Bare in winter (opts.vine); extents are estimates.
    const green=[];
    {
      for(const s of [-1,1]){
        const outer=s*(wingZ+WW/2),len=Math.abs(outer)-gap-1.2,xc=s*(gap+1.2+len/2);
        green.push(box(len*.8,wallH+.5,.7,0x4a7338,xc+s*len*.08,.15,wz+.35));
        green.push(box(.5,WH*.8,wingL*.5,0x4d7a3b,outer-s*.1,.2,(front+wingEnd)/2));
      }
      green.push(box(2*gap+2.6,.9,2.2,0x4f7a44,0,wallH+.9,wz+.2));                         // wisteria over the gate
      green.push(box(.35,wallH+.9,.6,0x6b6d64,-gap-.2,0,wz),box(.35,wallH+.9,.6,0x6b6d64,gap+.2,0,wz));   // gate posts
    }
    const group=new T.Group();
    group.add(ctx.merge(roofTiles,ctx.material({map:tileMap(ctx),roofTiles:1,snow:1})));
    const map=A.texture();
    group.add(ctx.merge([...walls,...plain.map(p=>p.uv?p:{...p,uv:white})],ctx.material({map,snow:.6,glow:.6,flat:true})));
    // Shaded as the brick they grew on when both were one painting (default fill), so summer is unchanged.
    group.add(ctx.merge(leaves,ctx.material({map,alphaTest:.5,vine:true,snow:.6,flat:true,fill:.3})));
    group.add(ctx.merge(green,ctx.material({flat:true,vine:true,snow:.7,fill:0})));
    group.position.set(ex,anchor.ground,(z0+z1)/2);group.rotation.y=face*Math.PI/2;
    return group;
  },
};}

export const COURT=COURTS.map(court);
export default COURT[0];
