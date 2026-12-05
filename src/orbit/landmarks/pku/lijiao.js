// 理科教学楼 (理教, 黄廷方楼; built 1999, raised one storey 2011): a 72 × 72 m courtyard block, the
// courtyard roofed in glass as an atrium. From photos $S/refs/pku-daily/lijiao/01–06 (06 = CETL's
// front elevation): split-face grey stone-look brick, four brick storeys on a raised ground floor,
// a recessed fifth storey of continuous glazing between pale piers under a thin white cornice slab
// with a broad overhang and ochre soffit. The west (street) front is two brick wings either side
// of a recessed four-storey glass curtain wall with a dark steel canopy and a wide flight of steps;
// each wing front has two pairs of narrow slot windows and a wide two-light window rising through
// all floors, the "黄廷方楼 | NG TENG FONG BUILDING" letters at the top of the north wing (04), a
// boulder with a red inscription in front of it. The long fronts repeat one bay (02, 06 right): a
// window rising through floors 1–3 with dark spandrel panels, a separate fourth-floor window.
// Footprint, the 2.6° skew, the entrance position and the atrium come from the voxel model; storey
// heights and bay width (3.9 m) are photo estimates; the east front is not photographed and repeats
// the long-front bay (estimate).
import {atlas} from '../lib/paint.js';
import {box,sphere} from '../lib/geometry.js';
import {tiles,floor,ring} from '../lib/facade.js';
import {metres,elevation,brickWall,pane,letters,plate,band,eave} from '../lib/campus.js';
import {deck,gear,roofMaterial} from '../lib/roof.js';

const CX=264.6,CZ=193.2,SKEW=.045;
const BRICK=[148,145,140],PIER='#d4cbb6',WHITE='#ecebe6',SOFFIT='#cdb27a';
const W=36.25,D=35.5;                    // half extents: x along the west front (north → south), z towards the west
const E0=-15.2,E1=-4.2,ER=2;             // entrance glass between x E0…E1, recessed ER
const PL=1.4,FL=3.6,FR=.6,F5=3.0;         // plinth, storey, frieze, glazed top storey
const BRICK_TOP=PL+4*FL+FR;               // 16.4 m

export default {
  id:'pku-lijiao',campus:'pku',replaces:['way/444991872'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group();
    group.position.set(CX,anchor.ground,CZ);group.rotation.y=-Math.PI/2+SKEW;   // local +z = west, +x = south
    const A=atlas(ctx,1024);
    const wall=(c,w,h)=>{brickWall(c,0,0,w,h,{base:BRICK});c.fillStyle='rgba(255,255,255,.07)';c.fillRect(0,h-PL,w,.08);};
    // Long-front bay, plinth to frieze: tall window through floors 1–3 (dark spandrel panels between
    // the lights), separate fourth-floor window. Variants differ only in which rooms are lit at night.
    const LIT='rgba(58,74,86,.6)',DARK='rgba(52,64,72,.93)';
    const bay=(slot,lit=[1,1,1,1])=>metres(3.9,BRICK_TOP,(c,w,h)=>{
      wall(c,w,h);
      const y=y=>h-y;
      if(slot){pane(c,w/2-.3,y(14.8),.6,13.0,{rows:6,tint:lit[0]?LIT:DARK});return;}
      c.fillStyle='#3b3f42';c.fillRect(.85,y(12.0),2.2,9.4);
      for(let f=0;f<3;f++){const y0=PL+.9+f*FL;pane(c,.85,y(f<2?y0+FL-.55:12.0),2.2,(f<2?FL-.55:12.0-y0),{cols:2,tint:lit[f]?LIT:DARK});}
      pane(c,.85,y(15.1),2.2,2.3,{cols:2,tint:lit[3]?LIT:DARK});
    });
    const uvBays=[[1,1,0,1],[0,1,1,1],[1,0,1,0],[1,1,1,0]].map((lit,i)=>A.add('bay'+i,96,400,bay(false,lit)));
    const uvSlot=A.add('slot',96,400,bay(true)),uvBay=c=>uvBays[(c*7+3)%5%4];
    // West wing front (≈ 21 m): pair of slots, wide two-light window, pair of slots (06).
    const wing=(sign)=>metres(21,BRICK_TOP,(c,w,h)=>{
      wall(c,w,h);
      const y=y=>h-y;
      for(const x0 of [5.2,13.2])for(const dx of [0,1.5]){
        pane(c,x0+dx,y(10.3),.55,8.5,{rows:4});pane(c,x0+dx,y(14.7),.55,2.6,{rows:1});
      }
      pane(c,9.3,y(14.6),2.3,13.0,{cols:2,rows:6});
      if(sign){
        letters(c,'黄廷方楼',10.5,y(15.75),.95,'#d9dadb',{font:'"Noto Serif CJK SC","Noto Serif SC",serif',spacing:.08,align:'right'});
        c.fillStyle='#d9dadb';c.fillRect(11.05,y(16.2),.06,.9);
        letters(c,'NG TENG FONG BUILDING',11.6,y(15.75),.55,'#d9dadb',{align:'left',weight:'600'});
      }
    });
    const uvWing=A.add('wing',512,400,wing(true));
    const uvBrick=A.add('brick',128,128,metres(3.9,3.9,(c,w,h)=>brickWall(c,0,0,w,h,{base:BRICK,s:11})));
    // Fifth storey: continuous glazing between pale piers.
    const uvTop=A.add('top',128,96,metres(3.9,F5,(c,w,h)=>{c.fillStyle=PIER;c.fillRect(0,0,w,h);pane(c,.45,.25,3.0,h-.5,{cols:3,frame:'#30363a'});}));
    // Entrance: four-storey curtain wall (glass fins, tension rods), doors behind the canopy.
    const uvCurtain=A.add('curtain',264,400,metres(11,BRICK_TOP,(c,w,h)=>{
      pane(c,0,0,w,h,{cols:10,rows:9,tint:'rgba(70,96,110,.62)',frame:'#3a4246',bar:.07});
      c.fillStyle='#262a2d';c.fillRect(0,h-4.8,w,.35);
      pane(c,2.6,h-3.9,5.8,2.5,{cols:4,tint:'rgba(42,48,52,.5)',frame:'#22262a'});
      c.fillStyle='rgba(225,225,220,.5)';c.fillRect(3,h-3.6,5,2.2);   // drawn curtain behind the doors
      c.strokeStyle='rgba(40,44,48,.8)';c.lineWidth=.05;
      for(const x of [2.2,5.5,8.8]){c.beginPath();c.moveTo(x-1,h-5.2);c.lineTo(x,h-8.5);c.lineTo(x+1,h-5.2);c.stroke();}
    }));
    const uvAtrium=A.add('atrium',128,128,metres(3.6,3.6,(c,w,h)=>pane(c,0,0,w,h,{cols:3,rows:2,tint:'rgba(62,84,88,.72)',frame:'#c4c8c6',bar:.08})));
    const walls=[],plain=[];

    // Brick storeys. Front (west, +z): north wing, glass recess, south part.
    const brickBands=(uv)=>[[BRICK_TOP,uv]];
    walls.push(tiles([-W,D],[E0,D],0,BRICK_TOP,1,1,uvWing));
    walls.push(tiles([E0,D],[E0,D-ER],0,BRICK_TOP,1,1,uvBrick));
    walls.push(tiles([E0,D-ER],[E1,D-ER],0,BRICK_TOP,1,1,uvCurtain));
    walls.push(tiles([E1,D-ER],[E1,D],0,BRICK_TOP,1,1,uvBrick));
    walls.push(...elevation([E1,D],[W,D],0,3.9,brickBands((c,n)=>c===0||c===n-1?uvSlot:uvBay(c))));
    // South (+x), east (−z), north (−x) fronts: the long-front bay, slot windows at the corners.
    for(const [a,b] of [[[W,D],[W,-D]],[[W,-D],[-W,-D]],[[-W,-D],[-W,D]]])
      walls.push(...elevation(a,b,0,3.9,brickBands((c,n)=>c===0||c===n-1?uvSlot:uvBay(c))));
    // Recessed top storey with its pale piers, under the cornice.
    const outer=[[-W,D],[E0,D],[E0,D-ER],[E1,D-ER],[E1,D],[W,D],[W,-D],[-W,-D]];
    const top=[[-W+.6,D-.6],[E0-.6,D-.6],[E0-.6,D-ER-.6],[E1+.6,D-ER-.6],[E1+.6,D-.6],[W-.6,D-.6],[W-.6,-D+.6],[-W+.6,-D+.6]];
    walls.push(...ring(top,BRICK_TOP,F5,3.9,F5,uvTop));
    plain.push(plate(outer,BRICK_TOP,'#9d9891'));                                   // ledge in front of the glazing
    // Cornice: thin white slab, ochre soffit; courtyard (atrium) roofed in glass.
    const court=[[-22.2,19.6],[18.8,19.6],[18.8,-21.4],[-22.2,-21.4]];
    const cy=BRICK_TOP+F5;
    plain.push(...eave(outer,cy,cy+.55,1.5,WHITE,SOFFIT,[court]));
    plain.push(band(court,cy-.4,cy+.55,'#8d8984',true));
    walls.push(floor(court[0][0],court[2][1],court[1][0],court[0][1],cy-.4,11,11,uvAtrium));
    // Membrane roof ring round the atrium with its plant (lib/roof.js; critique 5 #1 — it was a
    // cream slab 15 m wide); a low parapet lip on the inner edge.
    const ringOut=[[-W+2,D-2],[W-2,D-2],[W-2,-D+2],[-W+2,-D+2]],ringIn=[[-24,21.4],[20.6,21.4],[20.6,-23.2],[-24,-23.2]];
    const decks=[deck(ringOut,cy+.6,[ringIn])];
    plain.push(band(ringIn,cy+.6,cy+1.1,'#9a9690',true),band(ringIn,cy+.6,cy+1.1,'#9a9690'));
    plain.push(...gear(ringOut,cy+.6,{detail,seed:3,avoid:[[-25,-24.2,21.6,22.4]]}));
    if(detail>0){
      // Entrance canopy, steps and cheek walls; plinth course; boulder; low hedges.
      plain.push(box(E1-E0+.6,.35,3.6,'#2a2e31',(E0+E1)/2,4.6,D-ER+1.8));
      plain.push(box(E1-E0,PL,2.4,'#b4b0a8',(E0+E1)/2,0,D-ER+1.2));                  // landing, then 8 steps
      for(let i=0;i<8;i++)plain.push(box(E1-E0,PL-(i+1)*.175,.4,'#b4b0a8',(E0+E1)/2,0,D-ER+2.6+i*.4));
      for(const x of [E0+.2,E1-.2])plain.push(box(.35,PL+.9,5.6,'#8f8a83',x,0,D-ER+2.8));
      plain.push(sphere(1.6,'#b2a898',-28.5,.7,D+3.2,8,6,1.7,.75,1.05,.3));
      if(detail>1){
        for(const [x0,x1] of [[-W+1,E0-1.2],[E1+1.2,W-1]])plain.push(box(x1-x0,.75,1.1,'#4f6a3e',(x0+x1)/2,0,D+1.6));
        for(let i=0;i<14;i++)plain.push(box(.05,.9,1.6,'#5b6064',E1+3+i*.8,0,D+5.5));   // bike-rack stands
      }
    }
    group.add(ctx.merge(walls,ctx.material({map:A.texture(),snow:.3,glow:.85,flat:true})));
    group.add(ctx.merge(plain,ctx.material({snow:.8,flat:true})));
    group.add(ctx.merge(decks,roofMaterial(ctx)));
    return group;
  },
};
