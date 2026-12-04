import {box} from '../lib/geometry.js';
import {rect,glass} from '../lib/massing.js';
import {collegiate,upText} from '../lib/collegiate.js';

// 化学馆 (1933, 沈理源), entrance on the south front. From 清華大學化學館.jpg (葉又嘉) and
// Chemistry_Building_of_Tsinghua_University.jpg (CC BY-SA 4.0): pinkish-red face brick on a raised
// granite basement, three storeys above it, Art-Deco brick piers with carved stone caps, windows
// grouped in threes in the centre bay, a pale stone entrance frame carrying the white board 化學館
// (black characters, read right→left), a dark recessed doorway and a long, steep granite stair;
// Boston ivy over much of the front. Hipped light-grey roof with skylights from the ESRI aerial.
// Storey heights and the 3.4 m bay are estimates.
const BRICK={colors:['#c07a66','#b66f5b','#c9846f','#ad6754','#bb7662'],mortar:'#d6c5b8'};

export default {
  id:'thu-chemistry',campus:'thu',replaces:['way/83801034'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const g=new T.Group(),H=13.4;
    const b=collegiate(ctx,{
      pts:rect(-36.4,-10.3,36.4,10.3),H,plinth:2.0,floors:[.4,2.2,6.1,9.8],bay:3.4,brick:BRICK,granite:'#a7a198',
      win:{w:1.3,sill:.15,h:f=>f<1?1.1:2.3,cols:2,rows:3,frame:'#3a2a22',recess:true},
      roof:{type:'hip',rise:3.4,overhang:.7,color:0x96948d,fascia:0xcfc8bb},
      entrance:{x:0,w:7.6,proud:.6,top:H+1.2,cap:0xcfc8bb,steps:[12,8.4],draw(c,w,h){
        const m=w/2;
        c.fillStyle='#bdb5a6';c.fillRect(m-2.6,2.0,5.2,3.9);                    // stone entrance frame
        c.fillStyle='#1e1a17';c.fillRect(m-1.3,2.0,2.6,3.0);
        c.fillStyle='#f0ede4';c.fillRect(m-2.2,5.05,4.4,.75);
        upText(c,'館學化',m,5.43,.5,'#26221d',undefined,.25);
        for(const dx of [-1.1,0,1.1]){glass(c,m+dx-.45,6.4,.9,2.4,{cols:2,rows:3,frame:'#3a2a22',bar:.05});glass(c,m+dx-.45,10.1,.9,2.4,{cols:2,rows:3,frame:'#3a2a22',bar:.05});}
        c.fillStyle='rgba(255,255,255,.12)';for(const x of [m-1.62,m-.52,m+.58,m+1.68])c.fillRect(x-.08,6.2,.16,6.6);
        c.fillStyle='#cfc8bb';c.fillRect(m-.5,13.0,1,1.4);c.beginPath();c.arc(m,13.6,.55,0,Math.PI*2);c.fill();   // shell ornament
        c.fillStyle='#cfc8bb';c.fillRect(0,h-.35,w,.35);
      }},
    });
    for(const s of [-1,1])b.plain.push(box(1,2.2,4.4,0xa29b90,s*4.7,0,10.3+.6+2.2));
    if(detail>1)for(const x of [-2.9,2.9])b.plain.push(box(.3,.55,.3,0x1f1f1d,x,3.2,10.3+.6+.2));
    b.finish(g);
    g.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    g.rotation.y=3.6*Math.PI/180;
    return g;
  }
};
