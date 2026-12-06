// 燕南食堂 (燕南美食, way/446944417): the east entrance front after the 2023 refit, from the
// 总务部 opening photo ($S/refs/pku-daily/yannan/01.jpg, zwb.pku.edu.cn 2023-12): four pale
// stone pilasters two storeys high, three bays of full-height dark-framed glass doors between
// them, a flat parapet band over the pilasters carrying 燕南 in gold calligraphy (≈ 2 m
// characters, 1.5 m here), three granite steps across the whole front and a planter at each end. The voxel
// model keeps the hall and its skylight roof; its old glazed porch and canopy in front of the
// door bay (x > 26.7 m, the 1.6 m projection on the plan) are clipped out (registry `clip`) and
// this module stands the new front in their place. Bay widths, pilaster depth and the sign size
// are photo estimates (±10 %); the door bay position is the plan's projecting block
// (z 305.4–316.2) and the wall line x ≈ 26.5 comes from data/building-plans.json.
import {box,part,pose} from '../lib/geometry.js';
import {atlas} from '../lib/paint.js';
import {metres,letters,pane} from '../lib/campus.js';
import {planter} from '../lib/forecourt.js';

const WALL=26.5,Z0=305.2,Z1=316.4,STONE='#d6d1c4',DARK='#2a2d30',GOLD='#caa347';
const H=6.2;   // pilaster height; the parapet band above it ends at the hall's own parapet (8.07 m)

export default {
  id:'pku-yannan-canteen',campus:'pku',replaces:[],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx,group=new T.Group(),glazed=[],plain=[];
    const y0=anchor.ground;
    const A=atlas(ctx,256);
    const CAL='"Noto Serif CJK SC","AR PL UKai CN","Songti SC",serif';
    // Door bay: dark glazing, a transom at 3.2 m, a pair of doors with push bars at the bottom.
    const uvBay=A.add('bay',72,120,metres(3.3,5.2,(c,w,h)=>{
      pane(c,0,0,w,h,{cols:2,rows:1,frame:DARK,tint:'rgba(34,42,48,.72)',bar:.08});
      c.fillStyle=DARK;c.fillRect(0,h-3.2,w,.1);                       // transom
      pane(c,.25,h-3.0,w-.5,2.95,{cols:2,rows:1,frame:DARK,tint:'rgba(40,50,56,.6)',bar:.07});
      c.fillStyle='#b9b7b0';c.fillRect(w/2-.5,h-1.6,.4,.06);c.fillRect(w/2+.1,h-1.6,.4,.06);   // push bars
    }));
    // Parapet band with the gold characters (relief suggested by a dark offset).
    const uvSign=A.add('sign',176,32,metres(11.2,1.9,(c,w,h)=>{
      c.fillStyle=STONE;c.fillRect(0,0,w,h);c.fillStyle='rgba(0,0,0,.06)';c.fillRect(0,h-.12,w,.12);
      letters(c,'燕南',w/2+.06,h/2+.08,1.5,'rgba(60,45,10,.55)',{font:CAL,spacing:1.2});
      letters(c,'燕南',w/2,h/2,1.5,GOLD,{font:CAL,spacing:1.2});
    }));
    const uvWhite=A.add('white',8,8,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);});
    // Quad facing +x (east) from z=za to zb, y from ya up by h, at x.
    const quad=(uv,x,za,zb,ya,h)=>{
      const g=new T.PlaneGeometry(zb-za,h);g.translate(0,h/2,0);
      g.rotateY(Math.PI/2);   // +z face → +x; local x runs −z
      glazed.push({...part(g,'#ffffff',pose(x,ya,(za+zb)/2)),uv});
    };
    const front=WALL+1.7;
    // Pilasters (0.7 × 0.6 m) and the bays between them; the side returns of the vestibule.
    const piers=[Z0+.35,Z0+.35+3.5,Z1-.35-3.5,Z1-.35];
    for(const z of piers)plain.push(box(.6,H,.7,STONE,front-.3,y0,z));
    for(let k=0;k<3;k++){const za=piers[k]+.35,zb=piers[k+1]-.35;quad(uvBay,front-.2,za,zb,y0,5.2);}
    plain.push(box(front-.2-WALL,5.2,.12,'#3a3d40',(front-.2+WALL)/2,y0,Z0+.06));
    plain.push(box(front-.2-WALL,5.2,.12,'#3a3d40',(front-.2+WALL)/2,y0,Z1-.06));
    // Flat vestibule roof, the parapet band over it with the sign, a thin cornice.
    plain.push(box(front+.2-WALL,1.0,Z1-Z0+.3,STONE,(front+.2+WALL)/2,y0+5.2,(Z0+Z1)/2));
    plain.push(box(front+.3-WALL,1.9,Z1-Z0+.6,STONE,(front+.3+WALL)/2,y0+H,(Z0+Z1)/2));
    quad(uvSign,front+.32,Z0-.3,Z1+.3,y0+H,1.9);
    plain.push(box(front+.5-WALL,.18,Z1-Z0+.9,'#c3beb1',(front+.5+WALL)/2,y0+H+1.9,(Z0+Z1)/2));
    // Three steps across the front and the end planters (01.jpg).
    for(let i=0;i<3;i++)plain.push(box(.4,.15*(3-i),Z1-Z0+1.2,'#a9a6a0',front+.2+i*.4,y0,(Z0+Z1)/2));
    for(const z of [Z0-1.4,Z1+1.4])planter(plain,ctx,front+.6,z,detail,.65);
    group.add(ctx.merge([...glazed,...plain.map(p=>({...p,uv:uvWhite}))],ctx.material({map:A.texture(),snow:.6,glow:.7,flat:true,fill:.6})));
    return group;
  },
};
