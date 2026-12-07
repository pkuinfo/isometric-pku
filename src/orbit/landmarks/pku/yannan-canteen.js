// 燕南食堂 (燕南美食, way/446944417): the east entrance front after the 2023 refit, from the
// 总务部 opening photo ($S/refs/pku-daily/yannan/01.jpg, zwb.pku.edu.cn 2023-12). Re-read in r29:
// the doors stand under a deep two-tier grey canopy (a thin lower fascia, a wider upper one that
// overhangs it) carried on four slender grey stone piers with dark joints — a wide centre bay of
// four glazed leaves and a narrow double door either side; the 燕南 characters (gold, ≈ 1.2 m)
// stand free ON the canopy against the wall above, whose face is pale stone under a grey-brick
// band up to the hall's parapet. Three granite steps run across the front, a planter at each end.
// The voxel model keeps the hall and its skylight roof; its old glazed porch in front of the door
// bay (x > 26.7 m, the 1.6 m projection on the plan) is clipped out (registry `clip`) and this
// module stands the new front in its place. Bay widths, canopy depth and the sign size are photo
// estimates (±10 %); the door bay is the plan's projecting block (z 305.4–316.2), the wall line
// x ≈ 26.5 from data/building-plans.json.
import {box,part,pose} from '../lib/geometry.js';
import {atlas} from '../lib/paint.js';
import {metres,letters,pane} from '../lib/campus.js';
import {planter} from '../lib/forecourt.js';

const WALL=26.5,Z0=305.2,Z1=316.4,STONE='#bdb7aa',GREY='#9fa09d',DARK='#2a2d30',GOLD='#caa347';
const PARAPET=8.07,CAN=3.6;   // hall parapet; canopy soffit over the doors

export default {
  id:'pku-yannan-canteen',campus:'pku',replaces:[],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx,group=new T.Group(),glazed=[],plain=[];
    const y0=anchor.ground;
    const A=atlas(ctx,512);
    const CAL='"Noto Serif CJK SC","AR PL UKai CN","Songti SC",serif';
    const glassBay=(leaves)=>metres(leaves*1.05,CAN,(c,w,h)=>{
      pane(c,0,0,w,h,{cols:leaves,rows:1,frame:'#8d9093',tint:'rgba(34,42,48,.7)',bar:.07});
      c.fillStyle='#8d9093';c.fillRect(0,.55,w,.07);                            // transom
      c.fillStyle='#c9c7c0';for(let i=0;i<leaves;i++)c.fillRect(i*1.05+.47,1.6,.06,.9);   // pull handles
    });
    const uvCentre=A.add('c',96,80,glassBay(4)),uvSide=A.add('s',48,80,glassBay(2));
    // Wall over the canopy: pale stone with joints, the grey-brick band at the top, the gold
    // characters standing on the canopy (a dark offset for the gap behind them).
    const WH=PARAPET-CAN-1.3;
    const uvWall=A.add('w',352,96,metres(Z1-Z0,WH,(c,w,h)=>{
      c.fillStyle=STONE;c.fillRect(0,0,w,h);c.fillStyle='rgba(0,0,0,.07)';for(let y=h-.6;y>.9;y-=.6)c.fillRect(0,y,w,.03);
      c.fillStyle='#8a867e';c.fillRect(0,0,w,.95);c.fillStyle='rgba(60,60,58,.35)';
      for(let y=.075;y<.95;y+=.15)c.fillRect(0,y,w,.025);
      letters(c,'燕南',w/2+.1,h-.72,1.25,'rgba(50,40,15,.45)',{font:CAL,spacing:2.4});
      letters(c,'燕南',w/2,h-.78,1.25,GOLD,{font:CAL,spacing:2.4});
    }));
    const uvWhite=A.add('white',8,8,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);});
    // Quad facing +x (east) from z=za to zb, y from ya up by h, at x.
    const quad=(uv,x,za,zb,ya,h)=>{
      const g=new T.PlaneGeometry(zb-za,h);g.translate(0,h/2,0);
      g.rotateY(Math.PI/2);   // +z face → +x; local x runs −z
      glazed.push({...part(g,'#ffffff',pose(x,ya,(za+zb)/2)),uv});
    };
    const front=WALL+1.7,door=front-.2;
    // The entrance block up to the parapet; doors on its face, piers in front of it.
    plain.push(box(door-WALL,PARAPET,Z1-Z0,STONE,(door+WALL)/2,y0,(Z0+Z1)/2));
    plain.push(box(door-WALL+.2,.2,Z1-Z0+.2,'#b9b5ab',(door+WALL)/2,y0+PARAPET,(Z0+Z1)/2));
    const piers=[Z0+.35,Z0+.35+2.9,Z1-.35-2.9,Z1-.35];
    for(const z of piers){
      plain.push(box(.6,CAN,.5,GREY,door+.45,y0,z));
      if(detail>0)for(const y of [1.2,2.4])plain.push(box(.62,.04,.52,'#8a8b89',door+.45,y0+y,z));   // stone joints
    }
    quad(uvSide,door+.01,piers[0]+.25,piers[1]-.25,y0,CAN);
    quad(uvCentre,door+.01,piers[1]+.25,piers[2]-.25,y0,CAN);
    quad(uvSide,door+.01,piers[2]+.25,piers[3]-.25,y0,CAN);
    // Two-tier canopy: a 0.7 m lower fascia, then a 0.6 m upper one projecting 0.35 m further.
    plain.push(box(1.45,.7,Z1-Z0+.2,GREY,door+.72,y0+CAN,(Z0+Z1)/2));
    plain.push(box(1.8,.6,Z1-Z0+.8,'#a9aaa7',door+.9,y0+CAN+.7,(Z0+Z1)/2));
    plain.push(box(1.82,.04,Z1-Z0+.82,'#8a8b89',door+.9,y0+CAN+.7,(Z0+Z1)/2));
    quad(uvWall,door+.01,Z0,Z1,y0+CAN+1.3,WH);
    // Three steps across the front and the end planters (01.jpg).
    for(let i=0;i<3;i++)plain.push(box(.4,.15*(3-i),Z1-Z0+1.2,'#a9a6a0',front+.2+i*.4,y0,(Z0+Z1)/2));
    for(const z of [Z0-1.4,Z1+1.4])planter(plain,ctx,front+.6,z,detail,.65);
    group.add(ctx.merge([...glazed,...plain.map(p=>({...p,uv:uvWhite}))],ctx.material({map:A.texture(),snow:.6,glow:.7,flat:true,fill:.6})));
    return group;
  },
};
