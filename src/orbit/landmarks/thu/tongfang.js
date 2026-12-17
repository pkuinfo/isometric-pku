import * as T from 'three';
import {box,part,pose,cylinder} from '../lib/geometry.js';
import {rect,glass} from '../lib/massing.js';
import {gableRoof,beam} from '../lib/classical.js';
import {collegiate,upText} from '../lib/collegiate.js';

// 同方部 (1917, the old assembly hall next to 清华学堂): a single-storey grey-brick (青砖) hall
// under a gabled roof, entrance in the west gable. From The_Tongfang_Hall_of_Tsinghua_University_2006.jpg
// (Dquai, CC BY-SA 4.0): the gable front is three bays framed by brick pilasters with banded
// (rusticated) courses, two tall windows with a lattice transom and dark-brown frames, a central
// door under the white board 同方部 (black characters, right→left), a round vent in the gable and
// red-brown eave boards with rafter tails. Eave ≈ 6.2 m, ridge ≈ 10.6 m (30° pitch) — estimates;
// the side-wall window rhythm is assumed.
const GREY={colors:['#6f6b65','#66625c','#78746d','#5f5b56','#6c6862'],mortar:'#8f8a82'};
const FRAME='#3a2a22';

export default {
  id:'thu-tongfang',campus:'thu',replaces:['way/226633636'],
  build(ctx){
    const {THREE:T3,detail,anchor}=ctx;
    const g=new T3.Group(),H=6.2,ridge=10.6;
    const b=collegiate(ctx,{
      pts:rect(-7.9,-13.8,7.9,13.8),H,plinth:.5,floors:[.5],bay:3.9,brick:GREY,granite:'#77736c',
      win:{w:1.6,sill:.9,h:3.5,cols:3,rows:5,frame:FRAME},courses:[H-.5],
      roof:{type:'none'},bayColor:'#6a665f',
      entrance:{x:0,w:15.8,proud:.12,depth:.1,top:H,steps:[3,3.2],draw(c,w,h){
        // Banded courses and pilasters.
        c.fillStyle='rgba(0,0,0,.18)';for(let y=.9;y<4.9;y+=.42)c.fillRect(0,y,w,.07);
        c.fillStyle='rgba(255,255,255,.07)';for(const x of [0,4.7,6.3,9.5,11.1,15.1])c.fillRect(x,0,.7,h-.6);
        c.fillStyle='#77736c';c.fillRect(0,0,w,.5);
        for(const x of [2.4,13.4]){
          glass(c,x-.85,1.0,1.7,2.7,{cols:3,rows:4,frame:FRAME,bar:.07,color:'rgba(210,214,208,.55)'});
          glass(c,x-.85,3.8,1.7,.9,{cols:3,rows:1,frame:FRAME,bar:.07,color:'rgba(210,214,208,.55)'});
          c.fillStyle='#8a857c';c.fillRect(x-1,.88,2,.12);
        }
        c.fillStyle=FRAME;c.fillRect(w/2-.85,.5,1.7,3.0);
        c.fillStyle='rgba(30,40,40,.8)';c.fillRect(w/2-.7,1.9,.6,1.3);c.fillRect(w/2+.1,1.9,.6,1.3);
        c.fillStyle='#f1eee6';c.fillRect(w/2-1,3.6,2,.75);c.strokeStyle='#2b2620';c.lineWidth=.05;c.strokeRect(w/2-1,3.6,2,.75);
        upText(c,'部方同',w/2,3.98,.46,'#1d1b18');
        glass(c,w/2-.85,4.45,1.7,.6,{cols:3,rows:1,frame:FRAME,bar:.06,color:'rgba(210,214,208,.55)'});
        c.fillStyle='#5f5b56';c.fillRect(0,h-.55,w,.55);
      }},
    });
    // Gable triangles (front and back) with the round vent, gabled roof and red-brown eave boards.
    for(const s of [-1,1]){
      const sh=new T3.Shape([new T3.Vector2(-7.9,H),new T3.Vector2(7.9,H),new T3.Vector2(0,ridge)]);
      const ge=new T3.ExtrudeGeometry(sh,{depth:.4,bevelEnabled:false});ge.translate(0,0,s>0?13.8-.4+.12:-13.8);
      b.plain.push(part(ge,0x6c6862));
    }
    b.plain.push({...cylinder(.62,.62,.12,0x8a3b2c,0,0,0,detail>1?16:8),matrix:new T3.Matrix4().makeTranslation(0,8.55,14.0).multiply(new T3.Matrix4().makeRotationX(Math.PI/2))});
    // Red clay tile, as 清华学堂 beside it (Esri World Imagery 2026-01-11; THAD's 2025 photo of 张剑辉楼, where 同方部 stands on the right).
    const r=gableRoof({w:28.6,d:15.8,rise:ridge-H,color:0x9c4e40,thick:.25,overhang:.75});
    r.matrix=pose(0,H,0,Math.PI/2);b.plain.push(r);
    // Red-brown barge boards along both rakes of the west (entrance) gable.
    const drop=.75*(ridge-H)/7.9;
    for(const sx of [-1,1])b.plain.push(beam(new T3.Vector3(sx*(7.9+.75),H-drop+.05,14.4),new T3.Vector3(0,ridge+.17,14.4),.3,0x7a3a2a));
    b.finish(g);
    g.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    g.rotation.y=(4.9-90)*Math.PI/180;
    return g;
  }
};
