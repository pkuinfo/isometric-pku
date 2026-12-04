// 东门 (中关村北大街 / 科学路 east end, next to 东门 metro): free-standing grey-brick pylons with
// white-stone moulded bases and pyramid caps topped by a ball; the two central pylons carry
// vertical white plaques reading "北京大学" (stacked), a black wrought-iron arched gate ≈ 7 m
// between them, low grey-brick walls with white coping to the outer pylons, a marble lion pair.
// Evidence: $S/refs/pku-east-gate/*.jpg (dimensions are photo estimates); OSM node 2748949454.
import {box,cylinder,sphere,loft,v3,lathe} from '../lib/geometry.js';
import {atlas,plaque,brick,granite} from '../lib/paint.js';
import {lion} from '../lib/timber.js';

const AT=[453.43,134.83],WHITE='#e6e2da',IRON='#2a2a2c';

export default {
  id:'pku-east-gate',campus:'pku',replaces:[],place:'node/2748949454',at:AT,radius:16,
  build(ctx){
    const {THREE:T,detail}=ctx;
    const group=new T.Group();
    group.position.set(AT[0],ctx.ground(...AT),AT[1]);
    group.rotation.y=Math.PI/2;   // local +z = east
    const A=atlas(ctx,512);
    const uvBrick=A.add('brick',300,300,brick('#80838a',14));
    const uvPlaque=A.add('plaque',70,330,(c,w,h)=>{
      c.fillStyle=WHITE;c.fillRect(0,0,w,h);c.fillStyle='#1d1d1d';c.textAlign='center';c.textBaseline='middle';
      c.font='bold 52px "KaiTi","STKaiti","Noto Serif CJK SC",serif';
      [...'北京大学'].forEach((ch,i)=>c.fillText(ch,w/2,h*(.14+i*.24)));
    });
    const uvStone=A.add('stone',120,120,granite(WHITE));
    const painted=[],plain=[];
    function pylon(x,big){
      const w=big?1.9:1.5,h=big?5.6:4.2;
      painted.push(box(w+.5,.5,w+.5,'#ffffff',x,0,0,0,uvStone));
      painted.push(box(w+.25,.3,w+.25,'#ffffff',x,.5,0,0,uvStone));
      painted.push(box(w,h-1.6,w,'#ffffff',x,.8,0,0,uvBrick));
      painted.push(box(w+.3,.35,w+.3,'#ffffff',x,h-.8,0,0,uvStone));
      plain.push(lathe([[w*.58,0],[w*.58,.1],[.12,.75]],WHITE,x,h-.45,0,4));
      plain.push(sphere(.22,WHITE,x,h+.45,0,8,6));
      if(big)for(const sz of [1,-1])painted.push(box(.5,2.6,.1,'#ffffff',x,2.0,sz*(w/2+.06),0,uvPlaque));
    }
    const gate=7.2,xsBig=[-(gate/2+.95),gate/2+.95],xsOuter=[-(gate/2+1.9+6.5),gate/2+1.9+6.5],xsSmall=[-(gate/2+1.9+11.5),gate/2+1.9+11.5];
    for(const x of xsBig)pylon(x,true);
    for(const x of xsOuter)pylon(x,true);
    for(const x of xsSmall)pylon(x,false);
    // Walls between the pylons, with white coping.
    for(const [a,b] of [[xsBig[0],xsOuter[0]],[xsBig[1],xsOuter[1]],[xsOuter[0],xsSmall[0]],[xsOuter[1],xsSmall[1]]]){
      const cx=(a+b)/2,w=Math.abs(a-b);
      painted.push(box(w,1.5,.5,'#ffffff',cx,0,0,0,uvBrick));
      painted.push(box(w,.2,.7,'#ffffff',cx,1.5,0,0,uvStone));
    }
    // Wrought-iron gate: bars and the scrolled arch over the central opening.
    if(detail>0){
      for(let i=0;i<=16;i++)plain.push(cylinder(.03,.03,3.2,IRON,-gate/2+.3+i*(gate-.6)/16,0,0,4));
      plain.push(box(gate,.08,.08,IRON,0,3.2,0));plain.push(box(gate,.08,.08,IRON,0,1.0,0));
    }
    const arc=[];for(let i=0;i<=12;i++){const t=i/12,x=-gate/2+gate*t;arc.push(v3(x,3.3+1.6*Math.sin(Math.PI*t)+.6*Math.sin(Math.PI*t)**6,0));}
    plain.push(loft([[-.05,0],[.05,0],[.05,.14],[-.05,.14]],arc,IRON));
    for(const x of [-gate/2+.9,gate/2-.9])plain.push(cylinder(.05,.05,3.8,IRON,x,0,0,4));
    // Marble lion pair on the south side of the gate, outside, facing the street.
    for(const sx of [-1,1])plain.push(...lion(sx*(gate/2+1.9+3.2),0,2.2,0,detail,.9,'#d6d2c8',sx<0));
    group.add(ctx.merge(painted,ctx.material({map:A.texture(),snow:.6,flat:true})));
    group.add(ctx.merge(plain,ctx.material({snow:.6,flat:true})));
    return group;
  },
};
