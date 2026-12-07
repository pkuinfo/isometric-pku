// 燕南园 (1920s Yenching staff houses 50–66, Beijing historic buildings 2019, restored 2022–23).
// From photos $S/refs/places6/yannan (yannan_10 = 51号, yannan_05/yannan2_18 = 66号, yannan_22,
// yannan_03, yannan2_17 villas; yannan_06/17/11 single-storey courtyards; yannan2_19 site map) and
// the 燕园文物 text: two families share one vocabulary — grey brick (青砖) walls in stretcher courses,
// grey tile roofs on exposed rafters, red-brown painted window frames (six-pane sashes) on pale stone
// sills. The two-storey Western villas (51, 52, 54, 60, 62 here) carry low hipped roofs with deep eaves,
// a chimney and a dormer; 51 has a brick entry porch with a round arch (yannan_10). The one-storey
// Chinese courtyards (50, 55, 56, 59, 61) are L / U plans of low brick wings under 硬山 gable roofs
// with red doors. Footprints are the OSM outlines split into rectangles; storey height, window rhythm
// (one 1.2 × 1.5 m window per 3 m) and which face carries the door are estimates. Roof colour per house
// follows the evidence: the PKU-3D voxel models give 51 and 52 red-orange tile (yannan_22 shows such a
// red-roofed villa with two dormers), 62 a tan-brown roof, the rest grey. 53, 57, 58, 63–66 are not
// separate models in the catalog and keep their voxels.
import * as T from 'three';
import {atlas} from '../lib/paint.js';
import {box,part,pose} from '../lib/geometry.js';
import {tiles,hipRoof} from '../lib/facade.js';
import {metres,elevation,brickWall,pane,plate} from '../lib/campus.js';
import {deck,roofMaterial} from '../lib/roof.js';

const BRICK=[150,152,150],TILE='#6e7274',RED_TILE='#b9704f',TAN_TILE='#9c8468',FRAME='#9a3a2c',SILL='#cfc9bc';
const FL=3.2,PL=.6;
// id, way, storeys, rectangles [x0,z0,x1,z1] (world metres), options {porch:[x0,x1,z] south porch, eaveColor}
const HOUSES=[
  ['51','way/866277593',2,[[-126.5,320.5,-107.2,341.2]],{porch:[-119.6,-113.6,341.2],eave:'#3e5a44',tile:RED_TILE}],
  ['52','way/866277594',2,[[-90.9,330.1,-75.4,342.4],[-95.2,323.9,-83.4,330.3]],{eave:'#8a3a2c',tile:RED_TILE}],
  ['54','way/866277599',2,[[-51.1,357,-33,369.4],[-57.8,350.1,-51.1,365.8],[-52.5,369.4,-38.4,377.2]],{eave:'#3e5a44'}],
  ['60','way/866277595',2,[[-86.2,383.6,-74.4,395.8]],{eave:'#8a3a2c'}],
  ['62','way/866277604',2,[[-126.4,427.7,-114.1,449.1]],{eave:'#3e5a44',tile:TAN_TILE}],
  ['55','way/866277606',1,[[-30.3,390.1,-13.8,394.3],[-23.3,394.3,-12.1,398.7],[-19,398.7,-12.1,414.7],[-31.6,397.8,-18.9,405.8]],{}],
  ['56','way/866277600',1,[[-57.6,396.5,-37.5,409.4],[-57.6,409.4,-49.9,417.2],[-42.5,409.4,-37.5,412.6]],{}],
  ['59','way/866277597',1,[[-87.5,416.3,-71.3,422],[-79.8,422,-71.7,433.8],[-87.5,426.7,-81.2,442.8]],{}],
  ['61','way/866277605',1,[[-161.3,422.5,-145.8,432.4],[-161.3,432.4,-153,440.7],[-161.3,440.7,-144.4,448.8]],{}],
  ['50','way/866277607',1,[[-194.2,328.9,-171.8,339.2],[-197.3,333.1,-187.5,345],[-179.6,339.1,-171.8,345.4]],{}],
];

// 硬山 gable roof over w × d (ridge along the longer side): two slopes, two brick gables, ridge cap.
function gableRoof(w,d,rise,over,x,y,z,color,uv,gable){
  const along=w>=d,L=(along?w:d)+2*over,S=(along?d:w)+2*over,hs=S/2;
  const g=new T.BufferGeometry(),pos=[],uvs=[];
  const quad=(a,b,c,e)=>{for(const v of [a,b,c,a,c,e]){pos.push(...v);}uvs.push(0,1,1,1,1,0,0,1,1,0,0,0);};
  quad([-L/2,0,hs],[L/2,0,hs],[L/2,rise,0],[-L/2,rise,0]);
  quad([L/2,0,-hs],[-L/2,0,-hs],[-L/2,rise,0],[L/2,rise,0]);
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));g.computeVertexNormals();
  const ry=along?0:Math.PI/2,parts=[{...part(g,color,pose(x,y,z,ry)),uv}];
  // Gable walls (brick) and ridge.
  const tri=new T.BufferGeometry();
  const tp=[],tu=[];
  for(const s of [-1,1]){const xx=s*(L/2-over);const v=[[xx,0,hs-over],[xx,0,-hs+over],[xx,rise-.02,0]];if(s<0)v.reverse();for(const q of v){tp.push(...q);}tu.push(0,0,1,0,.5,1);}
  tri.setAttribute('position',new T.Float32BufferAttribute(tp,3));tri.setAttribute('uv',new T.Float32BufferAttribute(tu,2));tri.computeVertexNormals();
  parts.push({...part(tri,gable,pose(x,y,z,ry)),uv:null});
  parts.push(box(L+.2,.22,.5,'#55585a',x,y+rise-.05,z,ry));
  return parts;
}

export const HOUSES_SPEC=HOUSES.map(([num,way,storeys,rects,opt])=>({
  id:'pku-yannan-'+num,campus:'pku',replaces:[way],
  build(ctx){
    const {THREE:T3,detail,anchor}=ctx;
    const group=new T3.Group();group.position.set(0,anchor.ground,0);
    const A=atlas(ctx,512);
    const LIT='rgba(64,78,86,.6)',DARK='rgba(50,58,64,.92)';
    const wall=(c,w,h,s)=>brickWall(c,0,0,w,h,{base:BRICK,course:.07,unit:[.16,.26],jitter:10,joint:'rgba(90,92,90,.45)',s});
    const win=(c,x,y,w,h,lit)=>{c.fillStyle=SILL;c.fillRect(x-.16,y+h,w+.32,.12);c.fillStyle=FRAME;c.fillRect(x-.12,y-.12,w+.24,h+.24);pane(c,x,y,w,h,{cols:2,rows:3,frame:FRAME,bar:.08,tint:lit?LIT:DARK});};
    const bay=(lit,s)=>metres(3,FL,(c,w,h)=>{wall(c,w,h,s);win(c,.9,.8,1.2,1.5,lit);});
    const uvBay=[A.add('b0',96,102,bay(1,3)),A.add('b1',96,102,bay(0,4)),A.add('b2',96,102,bay(1,5))];
    const uvBlank=A.add('bl',96,102,metres(3,FL,(c,w,h)=>wall(c,w,h,6)));
    const uvDoor=A.add('door',96,102,metres(3,FL,(c,w,h)=>{wall(c,w,h,7);c.fillStyle='#b0352a';c.fillRect(.95,.9,1.1,2.2);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(1.48,.9,.04,2.2);c.fillStyle='#d9c08a';c.fillRect(1.3,1.9,.08,.08);c.fillRect(1.62,1.9,.08,.08);}));
    const uvPlinth=A.add('pl',96,20,metres(3,PL,(c,w,h)=>{c.fillStyle='#a8a49a';c.fillRect(0,0,w,h);c.fillStyle='rgba(0,0,0,.15)';c.fillRect(0,h*.5,w,.04);}));
    // Roofs in the tile colour: a tile map stretched once over each slope smeared into streaks (critique 38).
    const roofColour=opt.tile||TILE;
    // Porch front: brick with a round-arched opening on a stone band (yannan_10).
    const uvPorch=A.add('porch',120,80,metres(6,4,(c,w,h)=>{wall(c,w,h,8);c.fillStyle=SILL;c.fillRect(0,0,w,.35);c.fillStyle='#2e2826';c.beginPath();c.moveTo(1.2,h);c.lineTo(1.2,2.1);c.arc(3,2.1,1.8,Math.PI,0);c.lineTo(4.8,h);c.closePath();c.fill();c.strokeStyle=SILL;c.lineWidth=.14;c.beginPath();c.arc(3,2.1,1.87,Math.PI,0);c.stroke();}));
    const uvWhite=A.add('white',8,8,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);});
    const walls=[],plain=[],decks=[];
    const eaveY=PL+storeys*FL,eaveColor=opt.eave||'#8a3a2c';
    rects.forEach(([x0,z0,x1,z1],k)=>{
      const ring=[[x0,z1],[x1,z1],[x1,z0],[x0,z0]];
      ring.forEach((a,i)=>{
        const e=ring[(i+1)%4];
        const bands=[[PL,uvPlinth]];
        for(let f=0;f<storeys;f++)bands.push([FL,(c,n)=>(k===0&&i===0&&f===0&&c===Math.floor(n/2))?uvDoor:(c*5+f*3+i+k)%4===3?uvBlank:uvBay[(c*7+f+i)%3]]);
        walls.push(...elevation(a,e,0,3,bands));
      });
      plain.push(plate([[x0,z0],[x1,z0],[x1,z1],[x0,z1]],eaveY,'#8c8a86'));
      const w=x1-x0,d=z1-z0,over=.7,rise=storeys>1?Math.min(w,d)*.17+.5:Math.min(w,d)*.3;
      if(storeys>1)plain.push(...hipRoof(w,d,rise,over,(x0+x1)/2,eaveY,(z0+z1)/2,roofColour,null,eaveColor));
      else plain.push(...gableRoof(w,d,rise,over,(x0+x1)/2,eaveY,(z0+z1)/2,roofColour,null,'#8e908e'));
      if(storeys>1&&k===0&&detail>0){
        plain.push(box(.9,rise+1.2,.9,'#8a8c8a',x0+w*.3,eaveY,z0+d*.35));                 // chimney
        plain.push(box(2,1.1,1.6,'#9a9c9a',x0+w*.65,eaveY+rise*.45,z1-d*.3));            // dormer
        plain.push(box(2.4,.3,2,TILE,x0+w*.65,eaveY+rise*.45+1.1,z1-d*.3));
      }
      // Eave board under the roof edge (painted), deep eaves on the villas.
      if(storeys>1)plain.push(box(w+2*over,.28,d+2*over,eaveColor,(x0+x1)/2,eaveY-.1,(z0+z1)/2));
    });
    if(opt.porch){   // 51: brick porch with a round arch, stone band, three steps (yannan_10)
      const [px0,px1,pz]=opt.porch,pw=px1-px0,pc=(px0+px1)/2;
      const pd=2.8;
      plain.push(box(.6,4,pd,'#9a9c9a',px0+.3,0,pz+pd/2));plain.push(box(.6,4,pd,'#9a9c9a',px1-.3,0,pz+pd/2));
      walls.push(tiles([px0,pz+pd],[px1,pz+pd],0,4,1,1,uvPorch));
      decks.push(deck([[px0,pz],[px1,pz],[px1,pz+pd],[px0,pz+pd]],4));   // membrane porch roof (lib/roof.js)
      plain.push(box(pw+.4,.35,pd+.4,SILL,pc,4,pz+pd/2));
      if(detail>0)for(let i=0;i<3;i++)plain.push(box(pw-.6,.16*(3-i),.35,'#b3afa6',pc,0,pz+pd+.2+i*.35));
    }
    group.add(ctx.merge([...walls,...plain.map(p=>({...p,uv:p.uv||uvWhite}))],ctx.material({map:A.texture(),snow:.75,glow:.8,flat:true})));
    if(decks.length)group.add(ctx.merge(decks,roofMaterial(ctx)));
    return group;
  },
}));
