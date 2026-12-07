// 理科教学楼 (理教, 黄廷方楼; built 1999, raised one storey 2011): a 72 × 72 m courtyard block, the
// courtyard roofed in glass as an atrium. From photos $S/refs/pku-daily/lijiao/01–06 (06 = CETL's
// front elevation): split-face grey stone-look brick, four brick storeys on a raised ground floor,
// a recessed fifth storey (set back 1.3 m) of continuous dark glazing between pale piers under a
// thin white eave slab (0.5 m) overhanging ≈ 2.5 m with a flat pale-yellow soffit and a very low grey hip above. The west (street) front is two brick wings either side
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
import {metres,elevation,brickWall,pane,letters,plate,band} from '../lib/campus.js';
import {deck,gear,roofMaterial,hipSlopes} from '../lib/roof.js';

const CX=264.6,CZ=193.2,SKEW=.045;
const BRICK=[148,145,140],PIER='#d9d2bf',WHITE='#f3f2ed',SOFFIT='#e4d283',CAP='#827f79',FASCIA='#e3cf8c',RIM='#c9c2aa';   // round 42: CAP lifted (aerial: pale grey hips), up-facing RIM ≈ 1.5× → cream   // up-facing plain faces render ≈ 1.5× brighter: this reads mid grey
const W=36.25,D=35.5;                    // half extents: x along the west front (north → south), z towards the west
const E0=-15.2,E1=-4.2,ER=2;             // entrance glass between x E0…E1, recessed ER
const PL=1.4,FL=3.6,FR=.6,F5=3.3,SET=1.3; // plinth, storey, frieze, glazed top storey and its set-back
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
    const uvTop=A.add('top',128,96,metres(3.9,F5,(c,w,h)=>{c.fillStyle=PIER;c.fillRect(0,0,w,h);pane(c,.4,.2,3.1,h-.4,{cols:3,tint:'rgba(34,46,54,.9)',frame:'#262b2e',bar:.06});}));
    // Entrance: four-storey curtain wall (glass fins, tension rods), doors behind the canopy.
    const uvCurtain=A.add('curtain',264,400,metres(11,BRICK_TOP,(c,w,h)=>{
      pane(c,0,0,w,h,{cols:10,rows:9,tint:'rgba(70,96,110,.62)',frame:'#3a4246',bar:.07});
      c.fillStyle='#262a2d';c.fillRect(0,h-4.8,w,.35);
      pane(c,2.6,h-3.9,5.8,2.5,{cols:4,tint:'rgba(42,48,52,.5)',frame:'#22262a'});
      c.fillStyle='rgba(225,225,220,.5)';c.fillRect(3,h-3.6,5,2.2);   // drawn curtain behind the doors
      c.strokeStyle='rgba(40,44,48,.8)';c.lineWidth=.05;
      for(const x of [2.2,5.5,8.8]){c.beginPath();c.moveTo(x-1,h-5.2);c.lineTo(x,h-8.5);c.lineTo(x+1,h-5.2);c.stroke();}
    }));
    const uvAtrium=A.add('atrium',128,128,metres(3.6,3.6,(c,w,h)=>pane(c,0,0,w,h,{cols:2,rows:2,tint:'rgba(58,70,74,.9)',frame:'#8e9290',bar:.05})));   // kept quiet: it must not read as the roof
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
    const top=[[-W+SET,D-SET],[E0-SET,D-SET],[E0-SET,D-ER-SET],[E1+SET,D-ER-SET],[E1+SET,D-SET],[W-SET,D-SET],[W-SET,-D+SET],[-W+SET,-D+SET]];
    walls.push(...ring(top,BRICK_TOP,F5,3.9,F5,uvTop));
    plain.push(plate(outer,BRICK_TOP,'#bdb9b1'));                                   // pale parapet ledge in front of the glazing
    // Roof (2011 raise; ESRI aerial $S/refs/places9/lijiao_aerial.jpg, OSM roof:shape=quadruple_saltbox,
    // roof:colour=grey): three pale grey hip roofs, one over each wing (north wing across the whole
    // block, west and east wings running north–south), each on its own broad white eave whose ochre
    // soffit flares up to a thin edge (photos 01, 02, 06: the eaves stop at the glass recess, rooftop
    // units show between them). The middle is a flat roof with the plant, and the glass-roofed atrium
    // (05) between the side wings. Wing and atrium sizes are measured on the aerial (≈ 0.23 m/px);
    // The hips are very low (≈ 7°, pale grey, plain — round 13: the 17° metal hips read as a plant
    // roof from the search frame) on a 0.5 m white slab overhanging 2 m, so from the street the
    // silhouette is slab + a sliver of roof, as in 02.
    // $S/refs/pku-teaching/lijiao_east.jpg (glazed dormers in sloped roofs) is the 1999 building
    // before the raise, which turned that mansard into today's glazed fifth storey.
    // Round 36 (critique 35): p9_lijiao_refs.jpg (top left, 02) shows the soffit as a deep, flat,
    // pale-yellow plane (≈ 0.75 of the 3.3 m glazed storey out from it, ≈ 2.5 m), not ochre.
    const cy=BRICK_TOP+F5,SLAB=.5,ey=cy+SLAB,OV=2.5;
    const WZ=13.6,EZ=-13.8;                                                      // side wings' inner faces
    const wings=[[-W,-D,E0,D,{n:OV,w:OV,e:OV}],[E1,WZ,W,D,{s:OV,w:OV}],[E1,-D,W,EZ,{s:OV,e:OV}]];
    for(const [x0,z0,x1,z1,o] of wings){
      const X0=x0-(o.n||0),X1=x1+(o.s||0),Z0=z0-(o.e||0),Z1=z1+(o.w||0);
      // Soffit: from the wall line at cy up to the fascia at the eave edge (ochre, faces down).
      const inner=[[x0,cy,z0],[x1,cy,z0],[x1,cy,z1],[x0,cy,z1]],outer=[[X0,cy,Z0],[X1,cy,Z0],[X1,cy,Z1],[X0,cy,Z1]];
      const sof=[];
      for(let i=0;i<4;i++){const a=inner[i],b=inner[(i+1)%4],c=outer[(i+1)%4],d=outer[i];sof.push(...a,...c,...b,...a,...d,...c);}
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(sof,3));g.computeVertexNormals();
      plain.push({geometry:g,color:SOFFIT});
      // Round 42 (critique 41: "no cream overhanging eaves" from the search views, which look down on
      // the roof): 01/02/06 show the slab edge as a pale-yellow fascia under a white lip, and the
      // slab's flat top runs ≈ 1.5 m in before the low hip starts — so from above each wing reads
      // as a pale cream rim round a mid-grey roof. Fascia split yellow/white; flat cream margin.
      const R=[[X0,Z0],[X1,Z0],[X1,Z1],[X0,Z1]],M=1.6,IN=[[X0+M,Z0+M],[X1-M,Z0+M],[X1-M,Z1-M],[X0+M,Z1-M]];
      plain.push(band(R,cy,cy+.32,FASCIA),band(R,cy+.32,ey,WHITE));
      plain.push(plate(R,ey,RIM,[IN]));
      const rise=Math.min(X1-X0,Z1-Z0)/2*.12;
      plain.push(hipSlopes(X0+M,Z0+M,X1-M,Z1-M,ey,rise,CAP));
    }
    // Flat middle: the strip behind the glass recess and the court between the side wings, round
    // the atrium (glass at the old court level, steel frame).
    const court=[[3,10],[28,10],[28,-10.5],[3,-10.5]];
    const mid=[[E0,D-ER],[E0,-D],[E1,-D],[E1,EZ],[W,EZ],[W,WZ],[E1,WZ],[E1,D-ER]];
    const decks=[deck(mid,cy,[court])];
    plain.push(band(mid,cy,cy+.5,'#a7a39c'),band(court,cy-.4,cy+.5,'#8d8984',true));
    plain.push(band(court,cy+.5,cy+.9,'#8d8984'),plate([[court[0][0]-.4,court[0][1]+.4],[court[1][0]+.4,court[1][1]+.4],[court[2][0]+.4,court[2][1]-.4],[court[3][0]-.4,court[3][1]-.4]],cy+.9,'#9b9893',[court]));   // parapet lip round the skylight
    walls.push(floor(court[0][0],court[2][1],court[1][0],court[0][1],cy-.4,7,6,uvAtrium));
    plain.push(...gear(mid,cy,{detail,seed:3,avoid:[[2,-11.5,29,11]],heads:2,tank:false}));   // no tank: from the entrance forecourt it stood over the eave (critique 10 #7)
    if(detail>0){
      // Entrance canopy, steps and cheek walls; plinth course; boulder; low hedges.
      plain.push(box(E1-E0+.6,.35,3.6,'#2a2e31',(E0+E1)/2,4.6,D-ER+1.8));
      plain.push(box(E1-E0,PL,2.4,'#b4b0a8',(E0+E1)/2,0,D-ER+1.2));                  // landing, then 8 steps
      for(let i=0;i<8;i++)plain.push(box(E1-E0,PL-(i+1)*.175,.4,'#b4b0a8',(E0+E1)/2,0,D-ER+2.6+i*.4));
      for(const x of [E0+.2,E1-.2])plain.push(box(.35,PL+.9,5.6,'#8f8a83',x,0,D-ER+2.8));
      plain.push(sphere(1.6,'#b2a898',-28.5,.7,D+3.2,8,6,1.7,.75,1.05,.3));
      // Red carved inscription on the boulder's street face (p9_lijiao_refs.jpg 01, 04, 06: a red
      // brush character on the boulder by the steps; too small in the photos to read, so drawn as
      // generic brush strokes, not a specific character). Strokes sit on the sphere's west bulge.
      {
        const bz=D+3.2+1.55,red='#b3261e';
        for(const [x,y,w,h,r] of [[-.1,1.22,.7,.09,.06],[-.15,1.02,.1,.42,0],[.15,1.0,.09,.4,-.3],[0,.8,.6,.08,-.04]]){
          const g=new T.BoxGeometry(w,h,.25);g.rotateZ(r);g.translate(-28.5+x,y,bz);plain.push({geometry:g,color:red});
        }
      }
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
