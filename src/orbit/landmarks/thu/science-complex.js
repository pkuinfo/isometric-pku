import * as T from 'three';
import {box,part,pose,cylinder} from '../lib/geometry.js';
import {walls,cap,coping,offset,bayTexture,brickFill,glass,panel,flipFaces} from '../lib/massing.js';
import {hipRoof} from '../lib/classical.js';

// 理科楼 (Science Building group, 蒙民伟理科馆), west campus north of 西体育馆. From the ESRI aerial
// and 清華大學理科樓.jpg (葉又嘉, CC BY-SA 4.0): a U of three-storey orange face-brick wings, much of
// it under Boston ivy, around a courtyard holding a sunken lawn amphitheatre (grass tiers rising to
// the wings, side stairs, a paved podium with a stage block on the open north side); a round-arched
// passage through the middle of the south wing; pale grey-green sloped roofs with green dormer
// boxes; flat-roofed brick annexes east (round a light court) and west, and a green-roofed
// octagonal hall at the south-west corner. Plan from OSM relation/20710857 (simplified); storeys
// (3.8 m), heights of the annexes and the tier count (5) are estimates.
const BRICK={colors:['#bf7a54','#b5714d','#c6845e','#ad6a47','#bb7752'],mortar:'#d2bda8'};
const IVY='#3f5a33',FRAME='#2c2825',ROOF=0x767d74,DORMER=0x4f8a6c;
const U=[[-47,-48],[-38.5,-48],[-38.5,8],[31.5,8],[31.5,-54],[40,-54],[40,23],[-47,23]];
const WEST=[[-76,-27.5],[-47,-27.5],[-47,6],[-76,6]];
const EAST=[[40,-34],[72,-34],[72,13],[40,13]],COURT=[[43.5,-24],[61,-24],[61,-6],[43.5,-6]];
const SE=[[38,17],[49,17],[49,37],[76,37],[76,53],[40,53]];

export default {
  id:'thu-science-complex',campus:'thu',replaces:['relation/20710857'],
  build(ctx){
    const {detail,anchor}=ctx,g=new T.Group(),wall=[],plain=[],face=[];
    const H=12.4,HA=11.4;
    const map=bayTexture(ctx,{bay:3.4,storey:3.8,px:detail>1?40:20,draw(c,bw,bh){
      brickFill(c,0,0,bw,bh,{...BRICK,course:detail>1?.076:.15});
      glass(c,.95,1.0,1.5,1.9,{cols:2,rows:2,frame:FRAME,bar:.06,color:'rgba(46,56,62,.55)'});
      c.fillStyle='rgba(255,255,255,.18)';c.fillRect(.85,.9,1.7,.1);
    }});
    // Ivy: darker green patches over parts of the U (seen on the courtyard faces), as a second map.
    const ivy=bayTexture(ctx,{bay:3.4,storey:3.8,px:detail>1?40:20,draw(c,bw,bh){
      brickFill(c,0,0,bw,bh,{...BRICK,course:detail>1?.076:.15});
      let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;
      for(let i=0;i<70;i++){c.fillStyle=r()<.5?IVY:'#4d6a3c';c.beginPath();c.arc(r()*bw,r()*bh,.25+r()*.45,0,7);c.fill();}
      glass(c,.95,1.0,1.5,1.9,{cols:2,rows:2,frame:FRAME,bar:.06,color:'rgba(46,56,62,.55)'});
    }});
    const ivyWalls=[walls(U,0,H,{bay:3.4,storey:3.8,skip:i=>!(i===1||i===2||i===3)})];
    wall.push(walls(U,0,H,{bay:3.4,storey:3.8,skip:i=>i===1||i===2||i===3}));
    for(const pts of [WEST,EAST,SE])wall.push(walls(pts,0,HA,{bay:3.4,storey:3.8}));
    const court=walls(COURT,0,HA,{bay:3.4,storey:3.8});flipFaces(court.geometry);wall.push(court);
    // Roofs: sloped pale roofs on the U wings with dormer boxes; flat roofs with parapets on the annexes.
    const hip=(x0,z0,x1,z1)=>{
      const w=x1-x0,d=z1-z0,along=w>=d,r=hipRoof({w:along?w:d,d:along?d:w,rise:3.6,color:ROOF,overhang:.5});
      r.matrix=pose((x0+x1)/2,H,(z0+z1)/2,along?0:Math.PI/2);plain.push(r);
      if(detail>0){
        const n=Math.floor((along?w:d)/9);
        for(let i=0;i<n;i++){
          const t=(i+.5)/n;
          for(const s of [-1,1]){
            const x=along?x0+w*t:(x0+x1)/2+s*(w/2-1.6),z=along?(z0+z1)/2+s*(d/2-1.6):z0+d*t;
            plain.push(box(along?2.6:1.4,1.6,along?1.4:2.6,DORMER,x,H+.2,z));
          }
        }
      }
    };
    hip(-47,8,40,23);hip(-47,-48,-38.5,8);hip(31.5,-54,40,8);
    plain.push(cap(U,H-.02,0x77786f));
    for(const pts of [WEST,SE])plain.push(cap(pts,HA,0x7d7c76),...coping(pts,HA,.5,0xc08560,.1));
    {const shape=new T.Shape(EAST.map(([x,z])=>new T.Vector2(x,-z)));shape.holes.push(new T.Path(COURT.map(([x,z])=>new T.Vector2(x,-z))));
      const r=new T.ShapeGeometry(shape);r.rotateX(-Math.PI/2);r.translate(0,HA,0);plain.push(part(r,0x6f706b));
      plain.push(walls(offset(EAST,.1),HA,HA+.5,{color:0xc08560}));}
    // Octagonal hall with its green roof (south-west corner).
    const oct=cylinder(9,9,8.6,0xbb7752,-59,0,32,8);oct.geometry.rotateY(Math.PI/8);plain.push(oct);
    const cone=cylinder(10.2,.8,4.2,0x3f8a6e,-59,8.6,32,8);cone.geometry.rotateY(Math.PI/8);plain.push(cone);
    plain.push(cylinder(1.2,.3,1.2,0x3f8a6e,-59,12.8,32,8));
    // Arched passage through the south wing (both faces), stone ring, dark opening.
    const arch=ctx.canvas(256,256,(c,w,h)=>{
      c.translate(0,h);c.scale(w/6,-h/6);
      brickFill(c,0,0,6,6,{...BRICK,course:.15});
      c.fillStyle='#d8c6ad';c.beginPath();c.arc(3,3.4,2.4,0,Math.PI);c.lineTo(.6,0);c.lineTo(5.4,0);c.lineTo(5.4,3.4);c.fill();
      c.fillStyle='#24211e';c.beginPath();c.arc(3,3.4,2.05,0,Math.PI);c.lineTo(.95,0);c.lineTo(5.05,0);c.lineTo(5.05,3.4);c.fill();
    });
    face.push(panel(6,6,-2,0,23.03),panel(6,6,-2,0,7.97,Math.PI));
    // Courtyard: lawn, grass tiers rising to the wings on three sides, side stairs, the paved
    // podium and stage block on the open north side.
    plain.push(box(66,.14,52,0x58823f,-3.5,0,-20));
    const tiers=detail>1?5:detail?3:2,th=1.6/tiers,run=7/tiers;
    for(let i=0;i<tiers;i++){
      const h=(i+1)*th,d=(tiers-1-i)*run;        // the highest tier stands against the wing
      plain.push(box(70-2*d,h,run,0x5a8642,-3.5,0,8-run/2-d));
      for(const s of [-1,1])plain.push(box(run,h,48-d,0x5a8642,-3.5+s*(35-run/2-d),0,-16-d/2));
      if(detail>0)plain.push(box(70-2*d,.06,.14,0xd8d2c4,-3.5,h,8-run-d+.07));   // stone tread edge
    }
    if(detail>0)for(const x of [-25,18])for(let k=0;k<8;k++)plain.push(box(2.2,.2*(k+1),7/8,0xcfc8b9,x,0,1+(k+.5)*7/8));
    plain.push(box(62,1.2,10,0xb7a690,-3.5,0,-50),box(16,1.9,5.5,0xc9b9a3,-3.5,0,-47));
    g.add(ctx.merge(wall,ctx.material({map,flat:true,snow:.4,glow:1})));
    g.add(ctx.merge(ivyWalls,ctx.material({map:ivy,flat:true,snow:.4,glow:.7})));
    g.add(ctx.merge(face,ctx.material({map:arch,snow:.2,glow:0})));
    g.add(ctx.merge(plain,ctx.material({snow:.8,flat:true,side:T.DoubleSide})));
    g.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    return g;
  }
};
