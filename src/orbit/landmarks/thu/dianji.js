import * as T from 'three';
import {box,cylinder,part,pose} from '../lib/geometry.js';
import {brickFill,glass,cap,offset,walls} from '../lib/massing.js';
import {hipRoof,gableRoof} from '../lib/classical.js';

// 电机工程馆 (1934–35; 文西楼 since 2002, 宏盟楼 since 2006, now 新闻与传播学院), south of 清华学堂.
// Identity: OSM way/85379553 (wikidata Q67932225, zh.wikipedia 清华大学文西楼: 3 storeys, 3,838 m²).
// Photos (Wikimedia Commons, geotagged): 清華大學電機館.jpg (葉又嘉, CC BY-SA 4.0, 2021-02-04 14:30,
// taken 35 m west of the hall = the front), 清華大學電機工程館.jpg (same author, oblique from the SW),
// 清華大學宏盟樓.jpg (doorway), 2019年清華大學電機館.jpg / …窗戶.jpg (CC0, 09:12 sun = the east side).
// What they show: a long three-storey hall of salmon-red face brick on a buff granite plinth, no
// white trim; dark multi-pane casements grouped in threes; the centre is a block of three groups
// that steps forward and ends in a flat brick parapet, its middle bay rising into a steep brick
// gable with a round white disc; the wings carry a low grey-tiled hipped roof on deep eaves with
// a row of timber brackets, and a small glazed roof dormer beside the centre block on each side;
// the door has a brown timber hood with a broken scroll top. The ESRI aerial confirms one hipped
// roof over the whole length, light grey, with small dormers on both slopes. The east side has the same gable bay
// with the oculus and bracketed eaves. Plan from OSM (60.4 × 19.8 m); the window rhythm of the
// wings, rear and ends, the roof pitch and all heights are photo estimates (≈ 40 px/m scale from
// 清華大學電機館.jpg: plinth 1.1 m, window rows at 1.1 / 5.4 / 9.5 m, wing eave 12.6 m, parapet
// 13.6 m, gable apex 15.8 m). Boston ivy covers much of the front in summer; not modelled.
const BRICK={colors:['#b56e57','#ab654f','#bd7860','#a25d49','#b3705a'],mortar:'#cbb9a5'};
const GRANITE='#c4b9a3',FRAME='#2a2826',ROOF=0x85847f,WOOD=0x7d6249,HOOD=0x5b4031;
const L=30.2,D=9.9,EAVE=12.6,PARA=13.6,APEX=15.8,RISE=4,OVER=1.1;
const BLOCK=9.8,BAY=3.1,FRONT=D+1.2,GABLE=FRONT+.35,REAR=-(D+1.2);
// Wall texture: one bay of three windows (0…13.8 m) and above it a window-less strip with the
// plinth (13.8…18.4 m), used for the ground floor of the entrance bay.
const TH=18.4,PLAIN=13.8;
const ROWS=[[1.1,2.4],[5.4,2.1],[9.5,2.0]];

export default {
  id:'thu-dianji',campus:'thu',replaces:['way/85379553'],
  build(ctx){
    const {detail,anchor}=ctx,g=new T.Group();
    const px=detail>1?40:detail?24:12;
    const map=ctx.canvas(256,Math.round(TH*px),(c,w,h)=>{
      c.scale(w/6.6,h/TH);
      const course=detail>1?.075:.15;
      brickFill(c,0,0,6.6,TH,{...BRICK,course});
      for(const y0 of [0,PLAIN]){c.fillStyle=GRANITE;c.fillRect(0,y0,6.6,1.1);c.fillStyle='rgba(0,0,0,.12)';c.fillRect(0,y0+.55,6.6,.03);c.fillRect(0,y0+1.06,6.6,.05);}
      for(const [y,hh] of ROWS)for(let k=0;k<3;k++){
        const x=.92+k*1.8;
        c.fillStyle='rgba(40,20,14,.22)';c.fillRect(x-.1,y-.08,1.35,hh+.24);             // reveal
        glass(c,x,y,1.15,hh,{cols:3,rows:4,frame:FRAME,bar:.05,color:'rgba(44,54,60,.5)'});
        c.fillStyle='#8f4f3e';c.fillRect(x-.08,y-.1,1.31,.1);c.fillRect(x-.08,y+hh,1.31,.16);   // brick sill, soldier lintel
      }
    });
    map.wrapS=map.wrapT=T.RepeatWrapping;
    const wall=[],plain=[];
    // One textured face from a to b (local x/z), outward normal n, n bays of three windows.
    const face=(a,b,y0,y1,n,nrm,vOff=0)=>{
      const len=Math.hypot(b[0]-a[0],b[1]-a[1]),bay=n?len/n:6.6;
      const q=[[a,y0,0],[b,y0,len/bay],[b,y1,len/bay],[a,y0,0],[b,y1,len/bay],[a,y1,0]];
      const cx=-(b[1]-a[1]),cz=b[0]-a[0];      // e1 × up
      const order=cx*nrm[0]+cz*nrm[1]<0?[0,2,1,3,5,4]:[0,1,2,3,4,5];
      const pos=[],uv=[],nor=[];
      for(const k of order){const [[x,z],y,u]=q[k];pos.push(x,y,z);uv.push(u,(y+vOff)/TH);nor.push(nrm[0],0,nrm[1]);}
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
      geo.setAttribute('normal',new T.Float32BufferAttribute(nor,3));
      geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      wall.push(part(geo,0xffffff));
    };
    const F=[0,1],B=[0,-1],E=[1,0],W=[-1,0];
    // Wings and ends (hipped roof at EAVE).
    face([-L,D],[-BLOCK,D],0,EAVE,3,F);face([BLOCK,D],[L,D],0,EAVE,3,F);
    face([-BAY,-D],[-L,-D],0,EAVE,4,B);face([L,-D],[BAY,-D],0,EAVE,4,B);
    face([L,D],[L,-D],0,EAVE,3,E);face([-L,-D],[-L,D],0,EAVE,3,W);
    // Centre block (parapet) and the two gable bays.
    face([-BLOCK,FRONT],[-BAY,FRONT],0,PARA,1,F);face([BAY,FRONT],[BLOCK,FRONT],0,PARA,1,F);
    face([-BLOCK,D],[-BLOCK,FRONT],0,PARA,0,W);face([BLOCK,FRONT],[BLOCK,D],0,PARA,0,E);
    face([-BAY,GABLE],[BAY,GABLE],4.6,PARA,1,F);face([-BAY,GABLE],[BAY,GABLE],0,4.6,1,F,PLAIN);
    face([-BAY,FRONT],[-BAY,GABLE],0,PARA,0,W);face([BAY,GABLE],[BAY,FRONT],0,PARA,0,E);
    face([BAY,REAR],[-BAY,REAR],0,PARA,1,B);
    face([-BAY,REAR],[-BAY,-D],0,PARA,0,W);face([BAY,-D],[BAY,REAR],0,PARA,0,E);
    // Main hipped roof, eave soffit and fascia.
    plain.push(hipRoof({w:2*L,d:2*D,rise:RISE,color:ROOF,overhang:OVER,x:0,y:EAVE,z:0}));
    const eavePts=offset([[-L,-D],[L,-D],[L,D],[-L,D]],OVER);
    plain.push(cap(eavePts,EAVE-.02,0x6e5f50,true),walls(eavePts,EAVE-.28,EAVE,{color:0x6b5c4d}));
    // Centre block: roof slab, brick parapet back, light coping.
    plain.push(box(2*BLOCK,.05,FRONT-D+.3,0x7f7b74,0,PARA-.35,(FRONT+D)/2-.15));
    plain.push(box(2*BLOCK+.1,.12,FRONT-D+.45,0xc0a690,0,PARA,(FRONT+D)/2-.15));
    plain.push(box(2*BLOCK,PARA-EAVE+.4,.3,0xad6852,0,EAVE-.4,D-.15));
    // Gables: brick triangle prisms with a tiled cross roof running back into the main roof.
    for(const [z0,z1] of [[1,GABLE],[REAR,-1]]){
      const len=z1-z0,shape=new T.Shape([new T.Vector2(-BAY,0),new T.Vector2(BAY,0),new T.Vector2(0,APEX-PARA)]);
      const tri=new T.ExtrudeGeometry(shape,{depth:len,bevelEnabled:false});tri.translate(0,PARA,z0);
      plain.push(part(tri,0xad6852));
      const r=gableRoof({w:len+.3,d:2*BAY,rise:APEX-PARA,color:ROOF,thick:.22,overhang:.18});
      r.matrix=pose(0,PARA+.12,(z0+z1)/2,Math.PI/2);plain.push(r);
      if(detail>0){   // round white disc in the gable
        const s=Math.sign(z1+z0),o=new T.CylinderGeometry(.55,.55,.12,detail>1?20:10);o.rotateX(Math.PI/2);
        plain.push(part(o,0xe9e4d8,pose(0,14.55,s>0?z1+.03:z0-.03)));
      }
    }
    if(detail>0){
      // Entrance: brown timber doorcase with transom and hood (scroll top simplified), a low step,
      // the black 宏盟楼 board to the left of the door.
      plain.push(box(3.2,3.5,.12,HOOD,0,1.1,GABLE+.05),box(2.4,2.55,.14,0x3d2c22,0,1.15,GABLE+.07));
      plain.push(box(2.6,.5,.16,0x2b3236,0,3.05,GABLE+.07));
      plain.push(box(3.9,1.0,.55,HOOD,0,4.6,GABLE+.27),box(4.1,.12,.62,0x4e372a,0,5.6,GABLE+.3));
      plain.push(box(1.6,.55,.4,HOOD,0,5.72,GABLE+.2));
      plain.push(box(3.6,.18,1.4,0xb7ad9b,0,0,GABLE+.7),box(1.1,1.6,.06,0x1c1c1c,-2.6,1.7,GABLE+.03));
      // Glazed dormers on the front roof slope next to the centre block; a chimney behind the gable.
      // ESRI aerial: two dormers on each wing's front slope, one near each end of the back slope.
      for(const [x,f] of [[-12,1],[12,1],[-19.5,1],[19.5,1],[-19.5,-1],[19.5,-1]]){
        const z=D-1.6,y=EAVE+RISE*(D+OVER-z)/(D+OVER),m=pose(0,0,0,f>0?0:Math.PI),at=(a,b,c)=>new T.Vector3(a,b,c).applyMatrix4(m);
        const p=at(x,y,z-.6),q=at(x,y,z+.52),ry=f>0?0:Math.PI;
        plain.push(box(2.6,1.1,2.2,0x6d6258,p.x,y-.5,p.z,ry),box(2.4,.62,.05,0x3a4448,q.x,y-.3,q.z,ry));
        const dr=gableRoof({w:2.6,d:2.9,rise:.7,color:0x6e6962,thick:.12,overhang:.12});dr.matrix=pose(p.x,y+.6,p.z,Math.PI/2);plain.push(dr);
      }
      plain.push(box(.8,2.2,.8,0x9e5c48,1.6,15.2,-1.5));
    }
    if(detail>1){
      // Timber brackets under the eaves (every ≈ 1.8 m, over the piers), and the flagpole.
      const row=(x0,z0,x1,z1,ry)=>{const len=Math.hypot(x1-x0,z1-z0),n=Math.round(len/1.8);for(let i=0;i<=n;i++){const t=(i+.5)/(n+1);plain.push(box(.2,.5,.95,WOOD,x0+(x1-x0)*t,EAVE-.75,z0+(z1-z0)*t,ry));}};
      const o=.47;
      row(-L,D+o,-BLOCK-.3,D+o,0);row(BLOCK+.3,D+o,L,D+o,0);
      row(-L,-D-o,-BAY-.3,-D-o,0);row(BAY+.3,-D-o,L,-D-o,0);
      row(L+o,-D,L+o,D,Math.PI/2);row(-L-o,-D,-L-o,D,Math.PI/2);
      plain.push(cylinder(.05,.035,4.2,0xb8b8b4,0,APEX-.1,GABLE-.4,6));
    }
    g.add(ctx.merge(wall,ctx.material({map,flat:true,snow:.4,glow:1})));
    g.add(ctx.merge(plain,ctx.material({snow:.8,flat:true})));
    g.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    g.rotation.y=-85.95*Math.PI/180;   // front (local +z) faces west; long axis 4° off north (OSM)
    return g;
  }
};
