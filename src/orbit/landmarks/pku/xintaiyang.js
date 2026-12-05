// 新太阳学生中心 (16–18楼, 2014): three old E–W dormitory bars (16/17/18楼) and a N–S bar on the west,
// joined into one block around the glass-roofed 阳光大厅; two small courts open to the east. From
// photos $S/refs/places6/xintaiyang (xty_00/03 court fronts, xty_04 field side, xty_05 the hall) and
// 基建工程部 text: grey clear-water brick (清水灰砖), traditional four-slope grey tile roofs on the
// four-storey bars, a raised ground floor on a pale stone plinth, punched windows (one per bay) under a
// pale stone cornice band. Each court is closed by a three-storey wall of six pale stone piers framing
// two-storey window recesses over a glazed ground floor, "新太阳学生中心" in red on the stone band
// above, and a terrace with a wide stair and brick cheek walls stepping down to the plaza. The
// footprint, the 3° skew, the hall extent and the heights (ridge 23.2 m over the −3.1 m base) follow
// the voxel model; storey height (3.75 m), bay (3.7 m), pier count and window sizes are photo estimates.
import {atlas} from '../lib/paint.js';
import {box} from '../lib/geometry.js';
import {tiles,hipRoof,roofTiles,floor} from '../lib/facade.js';
import {metres,elevation,brickWall,pane,letters,plate,band} from '../lib/campus.js';
import {deck,gear,roofMaterial} from '../lib/roof.js';

const CX=66.5,CZ=486.2,SKEW=.053;
// BRICK = photographed clear-water brick (xty_03 sunlit ≈ #8a8e8c); the stone trims stay pale.
const BRICK=[104,108,109],STONE='#d6d3c9',TILE='#60646a',FRAME='#3a3d40';
const PL=1.6,FL=3.75,BAY=3.7,LEVELS=4,EAVE=PL+LEVELS*FL,RISE=5.2,HALL=PL+3*FL;
// Local frame = world minus (CX,CZ), +x east, +z south (the skew is applied by the group rotation).
const x=v=>v-CX,z=v=>v-CZ;
// Bars [x0,z0,x1,z1]: west, north, south (four storeys), middle (three storeys).
const WEST=[x(35),z(459.6),x(57.5),z(519.5)],NORTH=[x(54),z(449.6),x(93),z(466.5)],SOUTH=[x(58),z(506),x(96),z(523)],MID=[x(78),z(480),x(97),z(493)];
const HALL_X0=x(57.5),HALL_X1=x(78),COURT_X1=x(97);

export default {
  id:'pku-xintaiyang',campus:'pku',replaces:['way/445016209'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group();
    group.position.set(CX,anchor.ground,CZ);group.rotation.y=SKEW;
    const A=atlas(ctx,1024);
    const LIT='rgba(60,74,84,.6)',DARK='rgba(52,62,70,.92)';
    const wall=(c,w,h,s=5)=>brickWall(c,0,0,w,h,{base:BRICK,course:.075,unit:[.18,.3],jitter:9,joint:'rgba(58,60,60,.45)',s});
    // Upper-storey bay: one punched window with a stone sill (xty_04).
    const bay=(lit,s)=>metres(BAY,FL,(c,w,h)=>{wall(c,w,h,s);c.fillStyle=STONE;c.fillRect(.95,2.95,1.8,.14);pane(c,1.05,1.05,1.6,1.9,{cols:2,rows:2,frame:FRAME,tint:lit?LIT:DARK});});
    const uvBay=[A.add('b0',74,75,bay(1,5)),A.add('b1',74,75,bay(0,6)),A.add('b2',74,75,bay(1,7))];
    const pick=(c,r,k)=>uvBay[(c*5+r*3+k)%7%3];
    // Ground storey on the plinth: stone base, window over it.
    const uvGround=A.add('g',74,107,metres(BAY,PL+FL,(c,w,h)=>{wall(c,w,h,8);c.fillStyle=STONE;c.fillRect(0,h-PL,w,PL);c.fillStyle='rgba(0,0,0,.12)';for(let y=h-PL+.5;y<h;y+=.5)c.fillRect(0,y,w,.03);pane(c,1.05,1.05,1.6,1.9,{cols:2,rows:2,frame:FRAME,tint:LIT});}));
    const uvBlank=A.add('blank',74,75,metres(BAY,FL,(c,w,h)=>wall(c,w,h,9)));
    const uvCornice=A.add('cornice',74,16,metres(BAY,.8,(c,w,h)=>{c.fillStyle=STONE;c.fillRect(0,0,w,h);c.fillStyle='rgba(0,0,0,.15)';c.fillRect(0,h*.55,w,.05);}));
    // Court wall (hall end): 7 piers / 6 bays, two-storey recesses, glazed entrance, red sign (xty_03).
    const CW=13.5;
    const uvCourt=A.add('court',270,257,metres(CW,HALL,(c,w,h)=>{
      wall(c,w,h,11);
      const n=6,bw=(w-.6)/n;
      for(let k=0;k<n;k++){
        const bx=.3+k*bw;
        c.fillStyle='rgba(0,0,0,.35)';c.fillRect(bx+.55,1.3,bw-1.1,2*FL-.2);                 // recess
        pane(c,bx+.75,1.5,bw-1.5,FL-.6,{cols:2,rows:2,frame:FRAME,tint:k%2?LIT:DARK});
        pane(c,bx+.75,1.5+FL,bw-1.5,FL-.9,{cols:2,rows:2,frame:FRAME,tint:LIT});
        pane(c,bx+.6,h-FL+.3,bw-1.2,FL-.3-.01,{cols:2,rows:2,frame:'#2a2c2e',tint:'rgba(44,52,58,.55)'});   // glazed ground floor
      }
      c.fillStyle='#5c3a30';c.fillRect(w/2-1.4,h-2.6,2.8,2.6);c.fillStyle='rgba(170,180,190,.5)';c.fillRect(w/2-1.25,h-2.45,1.2,2.3);c.fillRect(w/2+.05,h-2.45,1.2,2.3);   // doors
      c.fillStyle=STONE;for(let k=0;k<=n;k++)c.fillRect(k<n?.3+k*bw:w-.9,0,.6,h);   // piers
      c.fillStyle=STONE;c.fillRect(0,0,w,1.2);
      letters(c,'新太阳学生中心',w/2,.62,.72,'#b8231f',{font:'"Noto Serif CJK SC","Noto Serif SC",serif',spacing:.22});
    }));
    // Court flank (wing side, 4 windows per floor) and the hall/court parapet band.
    const uvFlankG=A.add('fg',74,107,metres(BAY,PL+FL,(c,w,h)=>{wall(c,w,h,12);c.fillStyle=STONE;c.fillRect(0,h-PL,w,PL);pane(c,1.05,1.05,1.6,1.9,{cols:2,rows:2,frame:FRAME,tint:DARK});}));
    const uvSky=A.add('sky',128,128,metres(4,4,(c,w,h)=>pane(c,0,0,w,h,{cols:4,rows:4,tint:'rgba(120,150,165,.45)',frame:'#cfd3d3',bar:.09})));
    const uvRoof=A.add('roof',256,128,roofTiles(TILE,22,44));
    const uvWhite=A.add('white',8,8,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);});

    const walls=[],plain=[],decks=[];   // decks: grey membrane roofs (lib/roof.js)
    // A bar: outer walls with the ground band + upper bays, flat cap, hip roof.
    const barWalls=(b,top,levels,edges)=>{
      const [x0,z0,x1,z1]=b;
      const ring=[[x0,z1],[x1,z1],[x1,z0],[x0,z0]];   // outward normals (box front runs −x→+x at +z)
      ring.forEach((a,i)=>{
        if(edges && !edges[i])return;
        const e=ring[(i+1)%4];
        walls.push(...elevation(a,e,0,BAY,[[PL+FL,uvGround],...Array.from({length:levels-1},(_,r)=>[FL,(c)=>pick(c,r,i)]),[.8,uvCornice]]));
      });
      plain.push(plate([[x0,z0],[x1,z0],[x1,z1],[x0,z1]],top+.8,'#8c8a86'));
    };
    const roof=(b,eave,rise)=>{const [x0,z0,x1,z1]=b;plain.push(...hipRoof(x1-x0,z1-z0,rise,.9,(x0+x1)/2,eave,(z0+z1)/2,'#ffffff',uvRoof,'#56595c'));};   // white: the tile map carries the colour
    // West bar: all four sides but the inner (east) side where the hall abuts.
    barWalls(WEST,EAVE,LEVELS,[1,0,1,1]);roof(WEST,EAVE+.8,RISE);
    barWalls(NORTH,EAVE,LEVELS,[0,1,1,0]);roof(NORTH,EAVE+.8,RISE);
    barWalls(SOUTH,EAVE,LEVELS,[1,1,0,0]);roof(SOUTH,EAVE+.8,RISE);
    barWalls(MID,HALL,3,[0,1,0,0]);roof(MID,HALL+.8,3.2);
    // Top storey of the bars where they rise above the hall roof.
    const upper=(a,e,k)=>walls.push(...elevation(a,e,HALL,BAY,[[EAVE-HALL,(c)=>pick(c,3,k)],[.8,uvCornice]]));
    upper([HALL_X0,NORTH[3]],[HALL_X1,NORTH[3]],2);
    upper([HALL_X1,SOUTH[1]],[HALL_X0,SOUTH[1]],3);
    upper([HALL_X0,SOUTH[1]],[HALL_X0,NORTH[3]],4);
    // Court flanks: north bar south face (x 78…97), middle bar north + south faces, south bar north face.
    const flank=(a,e,levels)=>walls.push(...elevation(a,e,0,BAY,[[PL+FL,uvFlankG],...Array.from({length:levels-1},(_,r)=>[FL,(c)=>pick(c,r,5)]),[.8,uvCornice]]));
    flank([HALL_X1,NORTH[3]],[COURT_X1,NORTH[3]],LEVELS);
    flank([COURT_X1,MID[1]],[HALL_X1,MID[1]],3);
    flank([HALL_X1,MID[3]],[COURT_X1,MID[3]],3);
    flank([COURT_X1,SOUTH[1]],[HALL_X1,SOUTH[1]],LEVELS);
    // Court end walls (hall face) with the piers and sign; one per court.
    walls.push(tiles([HALL_X1,MID[1]],[HALL_X1,NORTH[3]],0,HALL,1,1,uvCourt));
    walls.push(tiles([HALL_X1,SOUTH[1]],[HALL_X1,MID[3]],0,HALL,1,1,uvCourt));
    // Hall: flat roof with the glass skylight (阳光大厅) and a stone parapet.
    const hall=[[HALL_X0,NORTH[3]],[HALL_X1,NORTH[3]],[HALL_X1,SOUTH[1]],[HALL_X0,SOUTH[1]]];
    const sky=[[HALL_X0+1.5,NORTH[3]+1.5],[HALL_X1-1.5,NORTH[3]+1.5],[HALL_X1-1.5,SOUTH[1]-1.5],[HALL_X0+1.5,SOUTH[1]-1.5]];
    decks.push(deck(hall,HALL+.2,[sky]));plain.push(...gear(hall,HALL+.2,{detail,seed:8,heads:0,tank:false,avoid:[[sky[0][0]-1,sky[0][1]-1,sky[2][0]+1,sky[2][1]+1]]}));
    walls.push(floor(sky[0][0],sky[0][1],sky[2][0],sky[2][1],HALL+.6,5,10,uvSky));
    plain.push(band(sky,HALL+.2,HALL+.6,'#b9bcbb'));
    plain.push(band(hall,HALL,HALL+.8,STONE));
    // Court terraces: plinth-high stone terrace, wide stair east, brick cheek walls, steel rails.
    for(const [z0,z1] of [[NORTH[3],MID[1]],[MID[3],SOUTH[1]]]){
      const zc=(z0+z1)/2,d=z1-z0;
      plain.push(box(8,PL,d-.4,'#c9c6bd',HALL_X1+4,0,zc));
      plain.push(plate([[HALL_X1,z0+.2],[HALL_X1+8,z0+.2],[HALL_X1+8,z1-.2],[HALL_X1,z1-.2]],PL+.01,'#c3c0b7'));
      for(let i=0;i<8;i++)plain.push(box(.5,PL-(i+1)*PL/8,7,'#bdbab1',HALL_X1+8+.25+i*.5,0,zc));
      if(detail>0)for(const s of [-1,1]){
        plain.push(box(5,PL+.9,.6,'#7c7e7c',HALL_X1+9.5,0,zc+s*(3.5+.3)));
        plain.push(box(4,.08,.05,'#44474a',HALL_X1+10,PL+1.0,zc+s*3.5));
      }
    }
    if(detail>1){   // skybridge between the north bar and the middle bar (xty2_21), boulder below
      plain.push(box(1.2,.3,MID[1]-NORTH[3],'#9c9c98',COURT_X1-3.2,PL+FL,(NORTH[3]+MID[1])/2));
      walls.push(tiles([COURT_X1-2.6,NORTH[3]],[COURT_X1-2.6,MID[1]],PL+FL+.3,2.6,4,1,uvSky));
      walls.push(tiles([COURT_X1-3.8,MID[1]],[COURT_X1-3.8,NORTH[3]],PL+FL+.3,2.6,4,1,uvSky));
      plain.push(box(1.2,.3,MID[1]-NORTH[3],'#9c9c98',COURT_X1-3.2,PL+FL+2.9,(NORTH[3]+MID[1])/2));
    }
    group.add(ctx.merge([...walls,...plain.map(p=>({...p,uv:p.uv||uvWhite}))],ctx.material({map:A.texture(),snow:.6,glow:.85,flat:true})));
    group.add(ctx.merge(decks,roofMaterial(ctx)));
    return group;
  },
};
