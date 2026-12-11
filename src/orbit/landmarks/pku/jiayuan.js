// 家园食堂 (餐饮综合楼, opened 2022): four dining storeys in a near-square block of dark grey brick
// under a low dark hipped roof ringed by a flat roof terrace and parapet. From photos
// $S/refs/pku-daily/jiayuan/01–05: the south entrance is a deep two-storey colonnade of square
// dark-brick piers on pale stone bases, glazing and doors behind, a dark band carrying the
// "家园食堂" characters in white above it (01); blank brick walls with tall paired slot windows
// either side (02, 05); a long front with horizontal ribbon windows over pale balcony bands and an
// exterior stair (03, 04), the "家园食堂 JIA YUAN CANTEEN" sign at its end. Which front carries what
// (colonnade south, slots and tall windows north, window grid west, ribbons + stair + sign east),
// the footprint, the 2° skew and the heights (parapet 20.9 m, terrace 19.8 m, ridge 24.1 m) follow
// the voxel model; pier count, band heights and window sizes are photo / model estimates.
import {atlas} from '../lib/paint.js';
import * as T from 'three';
import {box,part} from '../lib/geometry.js';
import {tiles} from '../lib/facade.js';
import {metres,brickWall,pane,letters,plate,band} from '../lib/campus.js';
import {deck,gear,roofMaterial} from '../lib/roof.js';

const CX=-194,CZ=549.2,SKEW=.035;
const W=34.5,D=37.75,H=20.9,TER=19.8,PORCH=13,DEPTH=3;
const BRICK=[104,104,99],STONE='#bfbbb1',PX=11;
const C0=-15.8,C1=27.2;   // colonnade on the south front

// A hipped ring: the slopes rise from the outer rectangle o (eaves at y) to the inner rectangle i
// (y + rise), mitred along the corner hips; the inner edge drops in a short wall to the court.
function hipRing(o,i,y,rise,color,fascia){
  const [ox0,oz0,ox1,oz1]=o,[ix0,iz0,ix1,iz1]=i,t=y+rise;
  const O=[[ox0,oz1],[ox1,oz1],[ox1,oz0],[ox0,oz0]],I=[[ix0,iz1],[ix1,iz1],[ix1,iz0],[ix0,iz0]];
  const pos=[],wall=[];
  for(let k=0;k<4;k++){
    const a=O[k],b=O[(k+1)%4],c=I[(k+1)%4],d=I[k];
    pos.push(a[0],y,a[1],b[0],y,b[1],c[0],t,c[1], a[0],y,a[1],c[0],t,c[1],d[0],t,d[1]);
    wall.push(d[0],t,d[1],c[0],t,c[1],c[0],y,c[1], d[0],t,d[1],c[0],y,c[1],d[0],y,d[1]);
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.computeVertexNormals();
  const w=new T.BufferGeometry();w.setAttribute('position',new T.Float32BufferAttribute(wall,3));w.computeVertexNormals();
  return [part(g,color),part(w,fascia),band(O,y-.35,y,fascia)];
}

export default {
  id:'pku-jiayuan',campus:'pku',replaces:['way/444894329'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group();
    group.position.set(CX,anchor.ground,CZ);group.rotation.y=SKEW;   // local +z = south
    const A=atlas(ctx,1024);
    const wall=(c,w,h,s=5)=>{brickWall(c,0,0,w,h,{base:BRICK,course:.12,unit:[.25,.4],jitter:9,joint:'rgba(50,50,48,.55)',s});c.fillStyle=STONE;c.fillRect(0,0,w,.5);c.fillRect(0,h-.6,w,.6);};
    const LIT='rgba(66,80,88,.58)',DARK='rgba(56,64,70,.93)';
    const slots=(c,h,xs)=>{for(const x of xs)for(const dx of [0,.9])pane(c,x+dx,h-15.2,.55,13.4,{rows:5,frame:'#2c2e30'});};
    // Fronts painted whole (11 px/m): y down from the parapet top.
    const front=(w,draw)=>A.add('f'+w,Math.round(w*PX),Math.round(H*PX),metres(w,H,(c,ww,hh)=>{wall(c,ww,hh,Math.round(w));draw(c,ww,hh);}));
    const uvN=front(2*W,(c,w,h)=>{
      slots(c,h,[6.2,61.3]);
      for(let k=0;k<7;k++)pane(c,15.5+k*5.7,h-12.5,3.1,11.4,{cols:2,rows:4,frame:'#2c2e30',tint:k%3?LIT:DARK});
      c.fillStyle='#4f5152';c.fillRect(13.5,h-16.6,42,2.6);pane(c,14,h-16.3,41,2,{cols:12,frame:'#2c2e30'});
    });
    const uvSL=front(C0+W,(c,w,h)=>slots(c,h,[9.3,12.1]));
    const uvW=front(2*D,(c,w,h)=>{
      for(let i=0;i<10;i++)for(let j=0;j<4;j++)pane(c,1.9+i*7.55,h-(1.4+j*4.6)-3.2,3.8,3.2,{cols:2,rows:2,frame:'#2c2e30',tint:(i*3+j)%4?LIT:DARK});
    });
    const uvSR=front(W-C1,(c,w,h)=>slots(c,h,[2.4]));
    const uvE=front(2*D,(c,w,h)=>{
      c.fillStyle='rgba(40,40,40,.2)';c.fillRect(12,0,52,h);
      pane(c,12,h-4.2,52,3.6,{cols:13,frame:'#2c2e30'});
      for(const y of [5.2,9.9,14.6]){c.fillStyle=STONE;c.fillRect(12,h-y,52,.55);pane(c,12.4,h-y-2.1,51.2,1.9,{cols:16,frame:'#2c2e30',tint:y>10?LIT:DARK});}
      c.strokeStyle='#3a3c3e';c.lineWidth=.45;                          // exterior scissor stair
      c.beginPath();c.moveTo(34,h-.6);c.lineTo(46,h-10);c.moveTo(46,h-.6);c.lineTo(34,h-10);c.stroke();
      slots(c,h,[66,70.5]);
      letters(c,'家园食堂',69.5,1.6,1.25,'#e9e8e4',{font:'"Noto Serif CJK SC","Noto Serif SC",serif',spacing:.1});
      letters(c,'JIA YUAN CANTEEN',69.5,2.8,.42,'#e9e8e4',{weight:'600'});
    });
    // Behind the colonnade: glazed ground floor with doors, pale mezzanine band, glazing above.
    const uvPorch=A.add('porch',Math.round((C1-C0)*PX),Math.round(PORCH*PX),metres(C1-C0,PORCH,(c,w,h)=>{
      c.fillStyle='#d9d6ce';c.fillRect(0,0,w,h);
      pane(c,.3,h-5.2,w-.6,5.0,{cols:21,rows:2,tint:'rgba(44,52,58,.55)',frame:'#3d3a3c'});
      c.fillStyle='#d6d3cb';c.fillRect(0,h-7,w,1.6);
      pane(c,.3,1.2,w-.6,h-8.4,{cols:21,rows:2,tint:LIT,frame:'#3d3a3c'});
      for(let k=0;k<7;k++){c.fillStyle='#5a4a52';c.fillRect(2.2+k*6.14,h-3.2,1.6,3.0);}       // door leaves
    }));
    const uvSU=A.add('su',Math.round((C1-C0)*PX),Math.round((H-PORCH-3)*PX),metres(C1-C0,H-PORCH-3,(c,w,h)=>{wall(c,w,h,8);pane(c,1,1.2,w-2,1.8,{cols:14,frame:'#2c2e30'});}));
    const uvPlaque=A.add('plaque',512,72,metres(C1-C0,3,(c,w,h)=>{
      c.fillStyle='#4a4c4e';c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.06)';for(let x=0;x<w;x+=.6)c.fillRect(x,0,.05,h);
      letters(c,'家 园 食 堂',w/2,h/2,1.9,'#f0efea',{font:'"Noto Serif CJK SC","Noto Serif SC",serif',spacing:.4});
    }));
    const uvWhite=A.add('white',8,8,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);});
    const walls=[],plain=[];
    // South front: brick ends, recessed colonnade, plaque band, brick above.
    walls.push(tiles([-W,D],[C0,D],0,H,1,1,uvSL));
    walls.push(tiles([C1,D],[W,D],0,H,1,1,uvSR));
    walls.push(tiles([C0,D-DEPTH],[C1,D-DEPTH],0,PORCH,1,1,uvPorch));
    walls.push(tiles([C0,D],[C1,D],PORCH+3,H-PORCH-3,1,1,uvSU));
    walls.push(tiles([C0,D+.05],[C1,D+.05],PORCH,3,1,1,uvPlaque));
    plain.push(box(C1-C0,3,DEPTH,'#4a4c4e',(C0+C1)/2,PORCH,D-DEPTH/2));
    for(const [x,s] of [[C0,1],[C1,-1]])plain.push(box(.01,PORCH,DEPTH,'#6c6c66',x+s*.005,0,D-DEPTH/2));
    walls.push(tiles([W,D],[W,-D],0,H,1,1,uvE));
    walls.push(tiles([W,-D],[-W,-D],0,H,1,1,uvN));
    walls.push(tiles([-W,-D],[-W,D],0,H,1,1,uvW));
    // Piers: dark brick on pale stone bases, 7 bays.
    for(let k=0;k<=7;k++){
      const x=C0+.7+k*(C1-C0-1.4)/7;
      plain.push(box(1.4,3,1.4,STONE,x,0,D-.7));
      plain.push(box(1.4,PORCH-3,1.4,'#62625d',x,3,D-.7));
    }
    plain.push(plate([[C0,D],[C1,D],[C1,D-DEPTH],[C0,D-DEPTH]],PORCH,'#d4d2cc',[],true));
    // Roof: terrace inside the parapet; the dark hipped roof is only a ring (World Imagery
    // 2026-01-11, critique V7): four slopes rising from the terrace to a high inner edge, mitred at
    // the corners, round an open flat court with roof terraces and a glazed skylight over the light
    // well. Ring and skylight extents are measured on that image (±1 m); the ring's pitch (the
    // model's 4.3 m rise) and the skylight's 0.6 m upstand are estimates.
    const foot=[[-W,D],[W,D],[W,-D],[-W,-D]];
    const decks=[deck(foot,TER)];   // membrane terrace round and inside the ring (lib/roof.js)
    const RO=[-32.5,-35.5,30,26],RI=[-19.5,-25.5,19,19.5],RISE=4.3;   // outer / inner x0,z0,x1,z1
    plain.push(...gear(foot,TER,{detail,seed:10,heads:0,tank:false,rows:2,avoid:[RO]}));
    plain.push(band(foot.map(([x,z])=>[x*.985,z*.986]),TER,H,'#77756f',true));
    plain.push(...hipRing(RO,RI,TER,RISE,'#55585b','#3f4143'));
    {
      const [x0,z0,x1,z1]=[-3,-12,18.5,6],SH=.6;   // skylight over the light well
      plain.push(box(x1-x0,SH,z1-z0,'#3f4143',(x0+x1)/2,TER,(z0+z1)/2));
      plain.push(box(x1-x0-.4,.06,z1-z0-.4,'#7f939c',(x0+x1)/2,TER+SH,(z0+z1)/2));
      for(let k=1;k<6;k++)plain.push(box(.12,.08,z1-z0-.4,'#4a4f52',x0+k*(x1-x0)/6,TER+SH,(z0+z1)/2));
      plain.push(box(x1-x0-.4,.08,.12,'#4a4f52',(x0+x1)/2,TER+SH,(z0+z1)/2));
    }
    if(detail>0){
      for(let i=0;i<3;i++)plain.push(box(C1-C0+2-i*.6,.15*(3-i),1.0+(2-i)*.45,'#b2aea6',(C0+C1)/2,0,D+.5+(2-i)*.22));
    }
    group.add(ctx.merge([...walls,...plain.map(p=>({...p,uv:uvWhite}))],ctx.material({map:A.texture(),snow:.6,glow:.8,flat:true})));
    group.add(ctx.merge(decks,roofMaterial(ctx)));
    return group;
  },
};
