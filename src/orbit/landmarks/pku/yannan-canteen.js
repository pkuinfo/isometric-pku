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

const WALL=26.5,Z0=305.2,Z1=316.4,STONE='#bdb7aa',BRICK='#686b6e',GREY='#9fa09d',DARK='#2a2d30',GOLD='#caa347';
const PARAPET=8.07,CAN=3.6;   // hall parapet; canopy soffit over the doors

export default {
  id:'pku-yannan-canteen',campus:'pku',replaces:[],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx,group=new T.Group(),glazed=[],plain=[],skylight=[];
    const y0=anchor.ground;
    const A=atlas(ctx,512);
    const CAL='"Noto Serif CJK SC","AR PL UKai CN","Songti SC",serif';
    const glassBay=(leaves)=>metres(leaves*1.05,CAN,(c,w,h)=>{
      pane(c,0,0,w,h,{cols:leaves,rows:1,frame:'#8d9093',tint:'rgba(34,42,48,.7)',bar:.07});
      c.fillStyle='#8d9093';c.fillRect(0,.55,w,.07);                            // transom
      c.fillStyle='#c9c7c0';for(let i=0;i<leaves;i++)c.fillRect(i*1.05+.47,1.6,.06,.9);   // pull handles
    });
    const uvCentre=A.add('c',96,80,glassBay(4)),uvSide=A.add('s',48,80,glassBay(2));
    // Wall over the canopy: grey brick, the gold characters standing on the canopy (a dark offset
    // for the gap behind them).
    const WH=PARAPET-CAN-1.3;
    const uvWall=A.add('w',352,96,metres(Z1-Z0,WH,(c,w,h)=>{
      // Reviewer round 4 (Y9; ameblo.jp/yorinoto/entry-12831528882, 2023-12): the wall behind the
      // letters is the hall's dark grey brick from the canopy to the coping, not pale stone. BRICK is
      // the hall's wall tone (data/building-tones.json 燕南食堂), so front and hall are one wall.
      c.fillStyle=BRICK;c.fillRect(0,0,w,h);c.fillStyle='rgba(30,32,34,.3)';
      for(let y=.075;y<h;y+=.15)c.fillRect(0,y,w,.025);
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
    // Round 36 (critique 35): each pier is a pair of slim stone shafts with a dark joint between
    // them (01.jpg: the two piers flanking the centre bay read as twin slabs).
    for(const z of piers)for(const dz of [-.14,.14]){
      plain.push(box(.6,CAN,.24,GREY,door+.45,y0,z+dz));
      if(detail>0)for(const y of [1.2,2.4])plain.push(box(.62,.04,.26,'#8a8b89',door+.45,y0+y,z+dz));   // stone joints
    }
    quad(uvSide,door+.01,piers[0]+.25,piers[1]-.25,y0,CAN);
    quad(uvCentre,door+.01,piers[1]+.25,piers[2]-.25,y0,CAN);
    quad(uvSide,door+.01,piers[2]+.25,piers[3]-.25,y0,CAN);
    // Two-tier canopy: a 0.7 m lower fascia, then a 0.6 m upper one projecting 0.35 m further.
    plain.push(box(1.45,.7,Z1-Z0+.2,GREY,door+.72,y0+CAN,(Z0+Z1)/2));
    plain.push(box(1.8,.6,Z1-Z0+.8,'#a9aaa7',door+.9,y0+CAN+.7,(Z0+Z1)/2));
    plain.push(box(1.82,.04,Z1-Z0+.82,'#8a8b89',door+.9,y0+CAN+.7,(Z0+Z1)/2));
    quad(uvWall,door+.01,Z0,Z1,y0+CAN+1.3,WH);
    // Canopy fascia: grey panels with dark vertical joints running through both tiers (01.jpg:
    // ≈ 1.5 m panels across the front).
    if(detail>0)for(let z=Z0+.4+1.4;z<Z1-.6;z+=1.4){
      plain.push(box(.03,.7,.05,'#5f6163',door+.72+.73,y0+CAN,z));
      plain.push(box(.03,.6,.05,'#5f6163',door+.9+.91,y0+CAN+.7,z));
    }
    // Skylight (critique 35): the voxel hall's glazed roof had misaligned panes and a dark hole; a
    // clean low glazed gable is laid over it on a pale curb. Extent, ridge line (z 309.1, along x)
    // and its 1 m rise are measured on the voxel model (x 3.1–21.1, z 302.1–316.2, roof at 7.7 m).
    {
      const X0=2.9,X1=21.3,SZ0=301.9,SZ1=316.4,ZR=309.15,yb=y0+7.62,yc=y0+8.12,yr=y0+9.05;
      for(const [w,d,x,z] of [[X1-X0,.3,(X0+X1)/2,SZ0+.15],[X1-X0,.3,(X0+X1)/2,SZ1-.15],[.3,SZ1-SZ0,X0+.15,(SZ0+SZ1)/2],[.3,SZ1-SZ0,X1-.15,(SZ0+SZ1)/2]])
        plain.push(box(w,yc-yb,d,'#d7d5cf',x,yb,z));
      const g=new T.BufferGeometry(),pos=[],uvs=[];
      const slope=(za,zb)=>{   // eave at za (curb top) up to the ridge at zb, uv in 1.5 m panes
        const a=[X0+.15,yc,za],b=[X1-.15,yc,za],c=[X1-.15,yr,zb],d=[X0+.15,yr,zb];
        const nx=(X1-X0)/1.5,ny=Math.hypot(zb-za,yr-yc)/1.5,up=za<zb;
        if(up){pos.push(...a,...c,...b,...a,...d,...c);uvs.push(0,0,nx,ny,nx,0,0,0,0,ny,nx,ny);}
        else{pos.push(...a,...b,...c,...a,...c,...d);uvs.push(0,0,nx,0,nx,ny,0,0,nx,ny,0,ny);}
      };
      slope(SZ0+.15,ZR);slope(SZ1-.15,ZR);
      // gable ends (glass triangles, east and west)
      for(const x of [X0+.15,X1-.15]){
        const e=x<10;const A=[x,yc,SZ0+.15],B=[x,yc,SZ1-.15],C=[x,yr,ZR];
        if(e)pos.push(...A,...B,...C);else pos.push(...A,...C,...B);uvs.push(0,0,(SZ1-SZ0)/1.5,0,(ZR-SZ0)/1.5,.8);
      }
      g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));g.computeVertexNormals();
      skylight.push(part(g,'#ffffff'));
      plain.push(box(X1-X0-.3,.12,.18,'#c9c8c3',(X0+X1)/2,yr-.04,ZR));   // ridge cap
    }
    // Three steps across the front and the end planters (01.jpg).
    for(let i=0;i<3;i++)plain.push(box(.4,.15*(3-i),Z1-Z0+1.2,'#a9a6a0',front+.2+i*.4,y0,(Z0+Z1)/2));
    for(const z of [Z0-1.4,Z1+1.4])planter(plain,ctx,front+.6,z,detail,.65);
    group.add(ctx.merge([...glazed,...plain.map(p=>({...p,uv:uvWhite}))],ctx.material({map:A.texture(),snow:.6,glow:.7,flat:true,fill:.6})));
    const glass=ctx.canvas(64,64,(c,w,h)=>{c.fillStyle='#e3e4e1';c.fillRect(0,0,w,h);c.fillStyle='#86a3aa';c.fillRect(3,3,w-6,h-6);c.fillStyle='rgba(255,255,255,.16)';c.fillRect(3,3,w-6,(h-6)*.4);});
    glass.wrapS=glass.wrapT=T.RepeatWrapping;
    group.add(ctx.merge(skylight,ctx.material({map:glass,snow:.9,glow:.3,flat:true,side:T.DoubleSide})));
    return group;
  },
};
