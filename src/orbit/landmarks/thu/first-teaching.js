import {box} from '../lib/geometry.js';
import {rect} from '../lib/massing.js';
import {collegiate} from '../lib/collegiate.js';

// 第一教学楼 (一教), north-west of 二校门, long side on the road to 大礼堂 (east). From
// No.1_Teaching_Building_of_Tsinghua_University.JPG (Soramimi, CC BY-SA 4.0): three storeys of
// smooth cream render (#D8C8AC) over a high pale granite base (≈ 1.3 m, large blocks), single tall
// dark-framed casements at a regular bay, a grey hipped roof on a deep plain eave; on the south end
// a door at raised floor level reached by a side flight with a stone balustrade, wall lamps either
// side; bike rows along the east side (map). Storeys (3.5 m) and bay (3.4 m) are estimates.
const RENDER={colors:['#d2c6b1','#cfc3ae','#d5c9b4','#ccc0ab'],mortar:'#cbbfaa'};

export default {
  id:'thu-first-teaching',campus:'thu',replaces:['way/79701306'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const g=new T.Group(),H=11.6;
    const b=collegiate(ctx,{
      pts:rect(-8,-29.8,8,29.8),H,plinth:1.3,floors:[1.3,4.8,8.2],bay:3.4,brick:{...RENDER,length:.9},granite:'#c3beb3',
      win:{w:1.15,sill:.75,h:2.15,cols:2,rows:3,frame:'#2e2a26',lintel:'rgba(0,0,0,.06)'},
      roof:{type:'hip',rise:3.6,overhang:1.0,color:0x6f6e69,fascia:0xd8cbb2},
      entrance:{x:-3.4,w:3.6,proud:.12,depth:.1,top:4.6,draw(c,w,h){
        c.fillStyle='#c3beb3';c.fillRect(0,0,w,1.3);
        c.fillStyle='#4a2f25';c.fillRect(w/2-.65,1.3,1.3,2.5);
        c.fillStyle='#d2c3a7';c.fillRect(w/2-.85,3.8,1.7,.2);
        c.fillStyle='rgba(0,0,0,.08)';c.fillRect(0,h-.2,w,.2);
      }},
    });
    // South end: landing at floor level and a side flight rising from the west with balustrades.
    const fz=29.8+.12;
    b.plain.push(box(2.6,1.3,1.6,0xc3beb3,-3.4,0,fz+.8));
    for(let i=0;i<8;i++)b.plain.push(box(.3,.16*(i+1),1.4,0xb9b4a9,-4.7-(7-i)*.3-.15,0,fz+.8));
    if(detail>0){
      b.plain.push(box(5.0,.16,.22,0xd6d1c5,-5.2,1.3+.85,fz+1.55),box(.3,1.0,.3,0xd6d1c5,-2.2,1.3,fz+1.55),box(.3,1.0,.3,0xd6d1c5,-7.6,0,fz+1.55));
      for(const x of [-4.5,-2.3])b.plain.push(box(.2,.4,.2,0x2a2a2a,x,3.3,fz+.12));   // wall lamps
    }
    b.finish(g);
    g.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    g.rotation.y=2.48*Math.PI/180;
    return g;
  }
};
