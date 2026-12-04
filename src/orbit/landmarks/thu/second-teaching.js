import {box} from '../lib/geometry.js';
import {glass} from '../lib/massing.js';
import {collegiate} from '../lib/collegiate.js';

// 第二教学楼 (二教), west side of the 大草坪 north of 科学馆, entrance facing the lawn (east).
// From No.2_Teaching_Building_of_Tsinghua_University.jpg (そらみみ, CC BY-SA 4.0): two tall storeys
// of orange-red face brick on a high white stone base, tall single dark-framed windows, a white
// stone entrance with pilasters and a carved panel, granite steps with cheek walls; the ESRI aerial
// shows an L plan under two light-grey hipped roofs. Storey heights and bay are estimates.
const BRICK={colors:['#bb6b55','#b0604b','#c47660','#a85a46','#b86a54'],mortar:'#d2c0b0'};
const PTS=[[-20.8,11.9],[20.8,11.9],[20.8,-2.3],[-4.9,-2.3],[-4.9,-11.9],[-20.8,-11.9]];

export default {
  id:'thu-second-teaching',campus:'thu',replaces:['way/79701309'],
  build(ctx){
    const {THREE:T,anchor}=ctx;
    const g=new T.Group();
    const b=collegiate(ctx,{
      pts:PTS,H:10.6,plinth:1.6,floors:[1.6,6.1],bay:3.6,brick:BRICK,granite:'#d7d2c6',
      win:{w:1.35,sill:.7,h:f=>f<2?3.0:3.1,cols:2,rows:4,frame:'#2b2621'},courses:[6.0],
      roof:{type:'hip',rise:4.4,overhang:.9,color:0x8f8e89,rects:[[-20.8,-2.3,20.8,11.9],[-20.8,-11.9,-4.9,-2.3]],fascia:0xd9d4c8},
      entrance:{x:4,w:5.6,proud:.5,top:10.6,cap:0xddd8cc,steps:[8,5.2],draw(c,w,h){
        c.fillStyle='#e3dfd4';c.fillRect(0,0,w,h);
        c.fillStyle='rgba(0,0,0,.08)';for(const x of [.5,w-.9])c.fillRect(x,1.6,.4,h-2.4);
        c.fillStyle='#3a2620';c.fillRect(w/2-1,1.6,2,3.3);
        glass(c,w/2-1.3,6.1,2.6,3,{cols:3,rows:4,frame:'#2b2621',bar:.06});
        c.fillStyle='#cfc9bb';c.fillRect(w/2-1.6,5.1,3.2,.7);
        c.fillStyle='rgba(0,0,0,.12)';c.fillRect(w/2-1.3,5.25,2.6,.4);   // carved panel
      }},
    });
    for(const s of [-1,1])b.plain.push(box(.6,1.3,2.6,0xd2cdc1,4+s*2.9,0,11.9+.5+1.3));
    b.finish(g);
    g.position.set(anchor.center.x-.59,anchor.ground,anchor.center.z);
    g.rotation.y=(2.62+90)*Math.PI/180;
    return g;
  }
};
