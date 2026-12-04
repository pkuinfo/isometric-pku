import {glass} from '../lib/massing.js';
import {rect} from '../lib/massing.js';
import {collegiate} from '../lib/collegiate.js';

// 西阶梯教室 (west lecture theatre) at the north-west corner of the 大草坪, between 科学馆 and the
// 大礼堂. No close photo in the reference set: treated as the lawn's red-brick-and-white-trim
// family (critique #5) — two tall storeys, a dark-grey hipped roof as in the ESRI aerial, tall
// windows lighting the raked hall, entrance on the east (lawn) side. Estimated throughout.
const BRICK={colors:['#b4644f','#a95a46','#bd6e57','#9f5541'],mortar:'#cdb9a8'};

export default {
  id:'thu-west-lecture',campus:'thu',replaces:['way/80716732'],
  build(ctx){
    const {THREE:T,anchor}=ctx;
    const g=new T.Group();
    const b=collegiate(ctx,{
      pts:rect(-9,-12.9,9,12.9),H:11.2,plinth:1.1,floors:[1.1,6.2],bay:3.6,brick:BRICK,
      win:{w:1.4,sill:.9,h:3.4,cols:2,rows:4,frame:'#2b2621'},courses:[5.9],
      roof:{type:'hip',rise:4.6,overhang:.9,color:0x6f706c,fascia:0xdcd7cb},
      entrance:{x:0,w:5,proud:.4,top:11.2,cap:0xdcd7cb,steps:[5,4.4],draw(c,w,h){
        c.fillStyle='#e2ded3';c.fillRect(w/2-1.7,1.1,3.4,4.4);
        c.fillStyle='#35261f';c.fillRect(w/2-1.1,1.1,2.2,3.3);
        glass(c,w/2-1.3,6.4,2.6,3.6,{cols:3,rows:5,frame:'#2b2621',bar:.06});
        c.fillStyle='#e2ded3';c.fillRect(0,h-.4,w,.4);
      }},
    });
    b.finish(g);
    g.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    g.rotation.y=(5.31+90)*Math.PI/180;
    return g;
  }
};
