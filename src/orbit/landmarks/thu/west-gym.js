import * as T from 'three';
import {box,part,pose} from '../lib/geometry.js';
import {walls,cap,offset,bayTexture,brickFill,glass,panel} from '../lib/massing.js';
import {column,hipRoof,gableRoof,entablature} from '../lib/classical.js';

// 西体育馆 (West Gymnasium), west side of the 西大操场, front facing the field (east). 前馆 by
// Murphy & Dana 1916–19 (Doric granite colonnade in front, brick-red walls), 后馆 joined ≈ 1931 in
// the same style [tsinghua.edu.cn/info/1366/81489.htm]. From the 2017 news lead photo (front, low
// sun) and 清華大學西操.jpg / 清華大學西大操場.jpg (葉又嘉, CC BY-SA 4.0): a 30 m centre block, its
// front wall rising to ≈ 9.6 m as three low brick gables, each with a large semicircular lunette
// window (≈ 4.9 × 2.9 m, small panes, red-painted arch rings and a red string course), corner piers
// with ball finials, a long glazed skylight on the upper roof slope and a flagpole on the balcony;
// across its foot a one-storey colonnade of 12 bays (granite Doric columns, paired at the ends)
// carrying a balcony with a rail; two-storey wings either side (eave ≈ 7.6 m) under grey hipped
// roofs, paired windows; behind, the 后馆 under one big hipped roof (ESRI aerial). Plan from the
// OSM footprint; heights scaled from the front photo (centre block width as scale), ±15 %.
const BRICK={colors:['#a85a47','#9e5241','#b2634e','#96503f','#a65846'],mortar:'#c7b2a2'};
const RED='#b0372b',GRANITE=0xa8a398,ROOF=0x6b675f,FRAME='#2a2522';
// Local frame: x runs north along the front, +z = east (the field side). Footprint pieces (m).
const REAR=[[-23,-40.8],[17.6,-40.8],[17.6,-6.1],[22,-6.1],[22,14],[-23,14]];
const SOUTH=[[-37.5,19],[-16,19],[-16,36.5],[-37.5,36.5]];
const NORTH=[[14.2,19.2],[33.1,19.2],[33.1,36.9],[14.2,36.9]];
const C0=-16,C1=14.2,CW=C1-C0,CX=(C0+C1)/2,CZ0=14,CZ1=37,H=9.6,RIDGE=13.6,WING=7.6;

export default {
  id:'thu-west-gym',campus:'thu',replaces:['way/226623363'],
  build(ctx){
    const {detail,anchor}=ctx,g=new T.Group(),wall=[],face=[],plain=[];
    const px=detail>1?40:detail?24:12;
    // Brick wall with paired windows, one bay = 3.6 m, one storey = 3.8 m (the 后馆 reuses it with
    // a taller storey, i.e. taller gym windows).
    const map=bayTexture(ctx,{bay:3.6,storey:3.8,px,draw(c,bw,bh){
      brickFill(c,0,0,bw,bh,{...BRICK,course:detail>1?.076:.15});
      for(const x of [.65,1.95])glass(c,x,1.0,1.0,2.1,{cols:2,rows:3,frame:FRAME,bar:.05,color:'rgba(46,56,60,.55)'});
      c.fillStyle='#d9d2c4';c.fillRect(.55,.88,2.5,.12);
      c.fillStyle='rgba(0,0,0,.14)';c.fillRect(.6,3.1,2.4,.16);
    }});
    wall.push(walls(SOUTH,0,WING,{bay:3.6,storey:3.8}),walls(NORTH,0,WING,{bay:3.6,storey:3.8}));
    wall.push(walls(REAR,0,9.4,{bay:3.6,storey:4.7,u0:.4}));
    // Centre block side and back walls (the front is the painted facade below).
    const centre=[[C0,CZ0],[C1,CZ0],[C1,CZ1],[C0,CZ1]];
    wall.push(walls(centre,0,H,{bay:3.6,storey:4.8,skip:i=>i===2}));
    // Hipped roofs: wings, 后馆, and a lower flat link roof between 后馆 and the centre block.
    const hip=(pts,y,rise,o=.8)=>{
      const xs=pts.map(p=>p[0]),zs=pts.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...zs),z1=Math.max(...zs);
      const w=x1-x0,d=z1-z0,along=w>=d;
      const r=hipRoof({w:along?w:d,d:along?d:w,rise,color:ROOF,overhang:o});r.matrix=pose((x0+x1)/2,y,(z0+z1)/2,along?0:Math.PI/2);
      plain.push(r,cap(offset(pts,o),y-.02,0x5d5852),box(w+2*o,.3,d+2*o,0x6d675f,(x0+x1)/2,y-.3,(z0+z1)/2));
    };
    hip(SOUTH,WING,3.4);hip(NORTH,WING,3.4);
    hip([[-23,-40.8],[22,-40.8],[22,4],[-23,4]],9.4,4.6,.9);
    plain.push(cap(REAR,9.4,0x77716a),box(45,.4,10,0x8a857c,-.5,9.0,9));
    // Centre block: gable roof (ridge north–south) with the long skylight on the field slope.
    const roof=gableRoof({w:CW+1.2,d:CZ1-CZ0,rise:RIDGE-H,color:ROOF,thick:.3,overhang:.7});
    roof.matrix=pose(CX,H,(CZ0+CZ1)/2);plain.push(roof);
    const slope=Math.atan2(RIDGE-H,(CZ1-CZ0)/2);
    const sky=new T.BoxGeometry(CW-2.5,.14,5.4);sky.rotateX(slope);
    plain.push(part(sky,0x2e3a40,pose(CX,RIDGE-3.1*(RIDGE-H)/((CZ1-CZ0)/2)+.12,(CZ0+CZ1)/2+3.1)));
    // Three low brick gables on the front wall, a cross roof behind each.
    const gw=CW/3,grise=1.9;
    const tri=new T.Shape([new T.Vector2(-gw/2,0),new T.Vector2(gw/2,0),new T.Vector2(0,grise)]);
    for(let k=0;k<3;k++){
      const x=C0+gw*(k+.5);
      const ge=new T.ExtrudeGeometry(tri,{depth:.5,bevelEnabled:false});ge.translate(0,0,-.5);
      plain.push(part(ge,0xa65846,pose(x,H,CZ1+.02)));
      plain.push(box(gw+.1,.22,.6,0xa65846,x,H-.1,CZ1-.2));
      const cr=gableRoof({w:4,d:gw,rise:grise,color:ROOF,thick:.25,overhang:.25});cr.matrix=pose(x,H,CZ1-2.2,Math.PI/2);plain.push(cr);
      if(detail>1)for(const s of [-1,1])plain.push(box(.2,.5,.35,0x2b2b2b,x+s*(gw/2-.6),6.4,CZ1+.2));   // lamp brackets
    }
    // Corner piers with ball finials.
    for(const x of [C0+.35,C1-.35]){
      plain.push(box(.9,H+2.1,.9,0xa65846,x,0,CZ1-.2),box(1.05,.2,1.05,0xd5cfc2,x,H+2.1,CZ1-.2));
      plain.push({...sphereish(.42,0xd5cfc2,x,H+2.75,CZ1-.2,detail)});
    }
    // Painted front of the centre block: brick, lunettes, red string course, doors behind the colonnade.
    const fmap=ctx.canvas(Math.round(CW*(detail>1?40:20)),Math.round(H*(detail>1?40:20)),(c,w,h)=>{
      c.translate(0,h);c.scale(w/CW,-h/H);
      brickFill(c,0,0,CW,H,{...BRICK,course:detail>1?.076:.15});
      c.fillStyle='#8f8a80';c.fillRect(0,0,CW,.5);
      c.fillStyle=RED;c.fillRect(0,8.55,CW,.14);
      for(let k=0;k<3;k++){
        const m=gw*(k+.5),r=2.45,y=5.35;
        c.fillStyle=RED;c.beginPath();c.arc(m,y,r+.18,0,Math.PI);c.lineTo(m-r-.18,y-.12);c.lineTo(m+r+.18,y-.12);c.fill();
        c.save();c.beginPath();c.arc(m,y,r,0,Math.PI);c.closePath();c.clip();
        c.clearRect(m-r,y,2*r,r);c.fillStyle='rgba(44,52,56,.55)';c.fillRect(m-r,y,2*r,r);
        c.fillStyle=FRAME;for(let i=-4;i<=4;i++)c.fillRect(m+i*r/4.5-.03,y,.06,r);for(let j=1;j<4;j++)c.fillRect(m-r,y+j*r/3.6,2*r,.06);
        c.restore();
        // Ground floor behind the colonnade: doors and windows.
        c.fillStyle='#3a2c24';c.fillRect(m-.9,.5,1.8,2.9);
        for(const s of [-1,1])glass(c,m+s*2.6-.6,1.1,1.2,2.0,{cols:2,rows:3,frame:FRAME,bar:.05});
      }
    });
    face.push(panel(CW,H,CX,0,CZ1+.01));
    // Colonnade (12 bays, paired end columns), entablature, balcony and rail.
    const front=CZ1+3.8,colH=3.9,bays=12,pitch=(CW-1.6)/bays;
    plain.push(box(CW+.6,.45,4.4,GRANITE,CX,0,CZ1+2.0));
    if(detail>0){
      for(let i=0;i<=bays;i++){
        const x=C0+.8+i*pitch;
        plain.push(...column({r:.24,h:colH,order:'doric',detail,x,y:.45,z:front,color:GRANITE,plinth:detail>1}));
        if(i===0||i===bays)plain.push(...column({r:.24,h:colH,order:'doric',detail,x:x-Math.sign(i-.5)*.55,y:.45,z:front,color:GRANITE,plinth:detail>1}));
      }
      plain.push(...entablature({w:CW+.4,d:.7,x:CX,y:.45+colH,z:front,h:.6,color:GRANITE,detail}));
    }else{
      plain.push(box(CW,colH,.5,0x8f8a80,CX,.45,front),box(CW+.4,.6,.7,GRANITE,CX,.45+colH,front));
    }
    const deck=.45+colH+.6;
    plain.push(box(CW+.4,.25,4.3,0x9d988d,CX,deck-.1,CZ1+2.0));
    if(detail>0){
      plain.push(box(CW+.4,.12,.18,0xd8d2c6,CX,deck+1.0,front+.25));
      for(let i=0;i<=bays;i++)plain.push(box(.4,1.1,.4,0xd8d2c6,C0+.8+i*pitch,deck,front+.25));
      if(detail>1)for(let i=0;i<bays;i++)for(let k=1;k<6;k++)plain.push(box(.04,.95,.04,0x2b2b2b,C0+.8+(i+k/6)*pitch,deck+.05,front+.25));
      // Flagpole on the balcony with the national flag.
      plain.push(box(.1,8.5,.1,0xe2e2de,CX,deck,front-.6));
      const flag=new T.PlaneGeometry(1.8,1.2);flag.translate(.9,0,0);plain.push(part(flag,0xc3241b,pose(CX,deck+7.8,front-.6,Math.PI/2)));
      // Steps up to the colonnade.
      for(let i=0;i<2;i++)plain.push(box(CW-4,.15,.4*(2-i),GRANITE,CX,i*.15-.3+.3,CZ1+4.4+.2*(2-i)));
    }
    g.add(ctx.merge(wall,ctx.material({map,flat:true,snow:.4,glow:1})));
    g.add(ctx.merge(face,ctx.material({map:fmap,snow:.3,glow:.7})));
    g.add(ctx.merge(plain,ctx.material({snow:.8,flat:true,side:T.DoubleSide})));
    g.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    g.rotation.y=94.5*Math.PI/180;
    return g;
  }
};
function sphereish(r,color,x,y,z,detail){
  const s=new T.SphereGeometry(r,detail>1?10:6,detail>1?8:4);
  return part(s,color,pose(x,y,z));
}
