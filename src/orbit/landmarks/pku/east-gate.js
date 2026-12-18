// 东门 (中关村北大街 / 科学路 east end, next to 东门 metro): free-standing grey-brick pylons with
// white-stone moulded bases and flared white cornice caps with a drum-and-dome finial; the two central pylons carry
// vertical white plaques reading "北京大学" (stacked), a black wrought-iron arched gate ≈ 7 m
// between them, low grey-brick walls with white coping to the outer pylons, a marble lion pair.
// Evidence: $S/refs/pku-east-gate/*.jpg (dimensions are photo estimates); OSM node 2748949454.
import {box,cylinder,sphere,loft,v3} from '../lib/geometry.js';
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
    // White marble plaque in a thin grey border, "北京大学" stacked in black brush script. Reviewer
    // round 4 (Y7): four photos show black characters on the white stone (Baidu Baike 北京大学东门,
    // jjgcb.pku.edu.cn/sylm/zbyd/142333.htm, cpc.pku.edu.cn); the maroon read off east_gate_pylon.jpg
    // was that photo's warm cast.
    const uvPlaque=A.add('plaque',72,330,(c,w,h)=>{
      c.fillStyle='#9a9b98';c.fillRect(0,0,w,h);c.fillStyle='#f1efe9';c.fillRect(3,3,w-6,h-6);
      c.fillStyle='#1b1a19';c.textAlign='center';c.textBaseline='middle';
      c.font='bold 54px "KaiTi","STKaiti","AR PL UKai CN","Noto Serif CJK SC",serif';
      [...'北京大学'].forEach((ch,i)=>c.fillText(ch,w/2,h*(.14+i*.24)));
    });
    const uvStone=A.add('stone',120,120,granite(WHITE));
    const painted=[],plain=[];
    // Square frustum (half-widths a0 → a1 over h) aligned with the walls: a 4-segment cylinder
    // turned 45° so its faces, not its corners, face the street.
    const frustum=(a0,a1,h,color,x,y)=>{const g=new T.CylinderGeometry(a1*Math.SQRT2,a0*Math.SQRT2,h,4,1);g.rotateY(Math.PI/4);g.translate(0,h/2,0);plain.push({geometry:g,color,matrix:new T.Matrix4().makeTranslation(x,y,0)});};
    function pylon(x,big){
      // Pylon photo (east_gate_pylon.jpg, a 1.7 m guard as scale): the central pylons are ≈ 2.0 m
      // square, 7.6 m to the finial; white stone base ≈ 1 m in two mouldings; grey 青砖 shaft with a
      // raised brick frame round the plaque; a white cornice that flares out ≈ 0.45 m (cavetto,
      // three facets here) under a thin slab, white "ear" blocks dropping at the four corners, a
      // low square plinth and a round drum-and-dome finial. Outer pylons are the same, end ones lower.
      const w=big?2.0:1.5,h=big?6.0:4.4,a=w/2;
      painted.push(box(w+.5,.45,w+.5,'#ffffff',x,0,0,0,uvStone));
      painted.push(box(w+.3,.25,w+.3,'#ffffff',x,.45,0,0,uvStone));
      painted.push(box(w+.18,.35,w+.18,'#ffffff',x,.7,0,0,uvStone));
      painted.push(box(w,h-1.05,w,'#ffffff',x,1.05,0,0,uvBrick));
      for(const sx of [-1,1])for(const sz of [-1,1])plain.push(box(.32,.55,.32,WHITE,x+sx*(a-.12),h-.55,sz*(a-.12)));   // corner ears
      frustum(a+.02,a+.12,.22,WHITE,x,h);
      frustum(a+.12,a+.3,.22,WHITE,x,h+.22);
      frustum(a+.3,a+.47,.18,WHITE,x,h+.44);
      plain.push(box(w+.98,.14,w+.98,WHITE,x,h+.62,0));
      plain.push(box(w*.55,.22,w*.55,WHITE,x,h+.76,0));
      plain.push(cylinder(.3,.3,.26,WHITE,x,h+.98,0,detail>1?12:8));
      plain.push(sphere(.3,WHITE,x,h+1.24,0,detail>1?12:8,6,1,.75,1));
      if(big)for(const sz of [1,-1]){
        const f=sz*(a+.03);
        // Raised brick frame (darker courses) round the plaque, then the white plaque itself.
        plain.push(box(.95,.12,.06,'#6f7277',x,1.55,f),box(.95,.12,.06,'#6f7277',x,4.95,f));
        plain.push(box(.12,3.52,.06,'#6f7277',x-.42,1.55,f),box(.12,3.52,.06,'#6f7277',x+.42,1.55,f));
        painted.push(box(.7,3.2,.1,'#ffffff',x,1.7,sz*(a+.02),0,uvPlaque));
      }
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
