import * as T from 'three';
import {box} from '../lib/geometry.js';
import {glass,panel,brickFill} from '../lib/massing.js';
import {collegiate} from '../lib/collegiate.js';

// 新水利馆 (New Hydraulic Engineering Building), north of 大礼堂 across the 校河: a U plan open
// to the south, three grey hipped roofs (ESRI aerial). From 清華大學新水利館.jpg (葉又嘉, CC BY-SA 4.0):
// four storeys of salmon-red face brick over a low granite base, dark-framed casements with a
// square-grid lattice, bays of paired windows over beige stone spandrel panels, a deep eave with a
// bracket row; the entrance is three tall round arches in stone surrounds (glazed doors under
// transom panels with carved rosettes, round-headed windows above), pilasters with capitals,
// a broad granite flight and globe-cluster lamp posts. The entrance is placed at the centre of
// the courtyard (south) face — an estimate; storeys (3.6 m) and the 3.6 m bay are estimates.
const BRICK={colors:['#c27e66','#b9755e','#c88870','#b06c56','#bf7c64'],mortar:'#d8c6b6'};
const PTS=[[-52.5,33.2],[-31.8,32.3],[-31.6,-4.5],[32.8,-5.0],[33.3,30.4],[53.7,30.3],[54.6,-33.1],[-53.6,-32.1]];
const FRAME='#2b2724';

export default {
  id:'thu-new-hydraulics',campus:'thu',replaces:['way/85379557'],
  build(ctx){
    const {detail,anchor}=ctx,g=new T.Group(),H=15.2;
    const b=collegiate(ctx,{
      pts:PTS,H,plinth:.7,floors:[.7,4.3,7.9,11.5],bay:3.6,brick:BRICK,granite:'#a7a196',
      win:{w:1.0,pair:.24,sill:.85,h:2.2,cols:2,rows:3,frame:FRAME,recess:true,lintel:'#cdbba2'},
      courses:[H-.9],
      roof:{type:'hip',rise:3.6,overhang:1.2,color:0x6c6b67,brackets:true,bracketPitch:1.2,bracketColor:0x9a8f80,fascia:0xcdbfa8,
        rects:[[-53.6,-33,-31.7,33],[32.9,-33,54.6,30.4],[-31.7,-33,32.9,-4.6]]},
    });
    // Courtyard entrance: a proud stone-framed bay with three round arches, painted as one canvas.
    const ew=12.6,eh=8.6,ez=-4.6+.6;
    b.plain.push(box(ew,eh,.6,0xbb7a62,.6,0,ez-.3),box(ew+.4,.35,.9,0xcdbfa8,.6,eh,ez-.3));
    const map=ctx.canvas(Math.round(ew*(detail>1?40:20)),Math.round(eh*(detail>1?40:20)),(c,w,h)=>{
      c.translate(0,h);c.scale(w/ew,-h/eh);
      brickFill(c,0,0,ew,eh,{...BRICK,course:detail>1?.076:.15});
      for(let k=0;k<3;k++){
        const m=ew/2+(k-1)*3.7,r=1.35;
        c.fillStyle='#c4b59c';c.fillRect(m-1.9,.7,.4,7.4);c.fillRect(m+1.5,.7,.4,7.4);c.fillRect(m-2.0,8.0,.6,.3);c.fillRect(m+1.4,8.0,.6,.3);   // stone pilasters + caps
        c.fillStyle='#1f1c1a';c.fillRect(m-1.1,.7,2.2,3.2);                                         // glazed door
        glass(c,m-1.0,.8,2.0,3.0,{cols:2,rows:3,frame:FRAME,bar:.06,color:'rgba(40,48,52,.6)'});
        c.fillStyle='#b9aa92';c.fillRect(m-1.2,3.9,2.4,1.0);
        c.fillStyle='#9d8e77';c.beginPath();c.arc(m,4.4,.3,0,7);c.fill();                          // rosette
        glass(c,m-r,5.0,2*r,1.6,{cols:3,rows:2,frame:FRAME,bar:.06});
        c.save();c.beginPath();c.arc(m,6.6,r,0,Math.PI);c.closePath();c.clip();
        c.clearRect(m-r,6.6,2*r,r);c.fillStyle='rgba(44,52,56,.55)';c.fillRect(m-r,6.6,2*r,r);
        c.fillStyle=FRAME;c.fillRect(m-.03,6.6,.06,r);c.fillRect(m-r,7.2,2*r,.06);c.restore();
        c.strokeStyle='#c4b59c';c.lineWidth=.35;c.beginPath();c.arc(m,6.6,r+.2,0,Math.PI);c.stroke();
      }
      c.fillStyle='#a7a196';c.fillRect(0,0,ew,.7);
    });
    const entry=[panel(ew,eh,.6,0,ez+.01)];
    for(let i=0;i<5;i++)b.plain.push(box(ew-1,.15,.4*(5-i),0x9d988e,.6,i*.15,ez+.2+.2*(5-i)));
    if(detail>0)for(const x of [-6.2,7.4])b.plain.push(box(.22,3.4,.22,0x2b2b2b,x,0,ez+2.6),box(.7,.4,.7,0xf1ead6,x,3.4,ez+2.6));
    b.finish(g);
    g.add(ctx.merge(entry,ctx.material({map,snow:.3,glow:.6})));
    g.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    g.rotation.y=3*Math.PI/180;
    return g;
  }
};
