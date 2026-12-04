import {box,cylinder} from '../lib/geometry.js';
import {glass} from '../lib/massing.js';
import {collegiate,upText} from '../lib/collegiate.js';

// 机械工程馆 (1932), south of the 大草坪 area. From 清華大學機械工程館.jpg (葉又嘉, CC BY-SA 4.0):
// grey brick (青砖) in two tall storeys on a pinkish granite base, tall windows with rust-red
// multi-pane frames, a white projecting cornice on a row of modillions over a flat roof (white in
// the ESRI aerial), and a centre bay rising a storey higher with its own white cornice, red carved
// panels and red pilaster strips; a white portico of two round columns carrying a lintel engraved
// 機械工程館 (read right→left) over the green double door and a broad granite stair. Plan from OSM
// (south bar + east wing); storey heights and bay are estimates.
const GREY={colors:['#757571','#6c6c68','#7d7d78','#666662','#71716d'],mortar:'#94928c'};
const PTS=[[-46.9,26.5],[30.4,26.5],[30.4,15.3],[46.9,15.3],[46.9,-26.5],[30.1,-26.5],[30.1,9.6],[-46.9,9.6]];

export default {
  id:'thu-mechanical',campus:'thu',replaces:['way/83810378'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const g=new T.Group(),H=10.4,ex=-8.2,front=26.5;
    const b=collegiate(ctx,{
      pts:PTS,H,plinth:1.1,floors:[1.1,5.6],bay:3.9,brick:GREY,granite:'#c7ada0',trim:'#ebe7dd',
      win:{w:1.5,sill:.9,h:f=>f<2?3.1:2.9,cols:3,rows:5,frame:'#8a4a33'},courses:[],
      roof:{type:'flat',parapet:.7,cornice:0xebe7dd,over:.55,brackets:true,bracketPitch:1.4,bracketColor:0xe2ded4},
      entrance:{x:ex,w:9,proud:.4,top:14.4,depth:6,draw(c,w,h){
        const m=w/2;
        c.fillStyle='#c7ada0';c.fillRect(0,0,w,1.1);
        c.fillStyle='#2f4b4a';c.fillRect(m-1.2,1.1,2.4,3.0);
        glass(c,m-1.2,4.1,2.4,.8,{cols:2,rows:1,frame:'#2f4b4a',bar:.06});
        for(const y of [6.1,9.8])for(const dx of [-.9,.9])glass(c,m+dx-.65,y,1.3,2.6,{cols:3,rows:5,frame:'#8a4a33',bar:.05});
        c.fillStyle='#a8452f';for(const x of [.7,w-1.1])c.fillRect(x,9.3,.4,2.6);
        c.fillStyle='#ebe7dd';c.fillRect(0,12.6,w,1.8);
        c.fillStyle='#a8452f';c.fillRect(m-1.4,13.3,2.8,.55);c.fillRect(.6,13.3,1,.4);c.fillRect(w-1.6,13.3,1,.4);
      }},
    });
    // Portico: two white columns, lintel with the engraved name, steps.
    const pz=front+.4+1.6;
    for(const dx of [-1.8,1.8])b.plain.push(cylinder(.34,.3,4.3,0xebe7dd,ex+dx,1.1,pz,detail>1?14:8),box(.85,.3,.85,0xebe7dd,ex+dx,1.1,pz));
    b.plain.push(box(5,1.0,2.4,0xebe7dd,ex,5.4,pz-.6),box(5.4,.35,2.7,0xebe7dd,ex,6.4,pz-.6));
    for(let i=0;i<7;i++)b.plain.push(box(5.8+(6-i)*.5,.16,.36*(7-i)+2.2,0xb9a99f,ex,i*.16,front+.4+(.36*(7-i)+2.2)/2));
    if(detail>0){
      const name=ctx.canvas(256,48,(c,w,h)=>{c.fillStyle='#ebe7dd';c.fillRect(0,0,w,h);c.fillStyle='#6b6358';c.font='bold 34px "Noto Serif CJK SC",serif';c.textAlign='center';c.textBaseline='middle';c.fillText('館程工械機',w/2,h/2);});
      const p=new T.PlaneGeometry(3.6,.62);
      const uv=p.attributes.uv;for(let i=0;i<uv.count;i++)uv.setY(i,1-uv.getY(i));
      p.translate(ex,5.9,pz+.61);
      g.add(ctx.merge([{geometry:p}],ctx.material({map:name,snow:0})));
    }
    // Tower cornice (white, projecting) above the parapet line.
    b.plain.push(box(9.8,.45,6.8,0xebe7dd,ex,14.4,front-2.6),box(8.4,.9,5.6,0xebe7dd,ex,14.85,front-2.6));
    b.finish(g);
    g.position.set(anchor.center.x-.74,anchor.ground,anchor.center.z+.01);
    g.rotation.y=3.4*Math.PI/180;
    return g;
  }
};
