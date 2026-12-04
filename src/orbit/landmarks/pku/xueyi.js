// 学一食堂: single tall-storey canteen hall north of dorms 38 / 40 (canteen card: 宿舍38及40号楼北侧).
// From photos $S/refs/pku-daily/xue1/01–03 (the south entrance): pale grey stone cladding in large
// panels, window units with white frames in two tiers (transom) between plain piers, an entrance bay
// framed by two broad projecting piers with the red "学一食堂 / XUEYI SHITANG" letters over glazing and
// three glazed doors (curtained) above two or three low steps. The 7 + entrance + 7 bay rhythm, the
// high small windows of the north front, the east side door, the 2° skew and the 6.4 m height
// follow the voxel model; panel joints and window sizes are photo estimates.
import {atlas} from '../lib/paint.js';
import {box} from '../lib/geometry.js';
import {tiles} from '../lib/facade.js';
import {metres,elevation,pane,letters,plate,band} from '../lib/campus.js';

const CX=-196,CZ=638,SKEW=.033,L=76,D=19.5,H=6.4,E=8.2,STONE='#b8b8b8';

export default {
  id:'pku-xueyi',campus:'pku',replaces:['way/372945805'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group();
    group.position.set(CX,anchor.ground,CZ);group.rotation.y=SKEW;   // local +z = south
    const A=atlas(ctx,512);
    const panels=(c,w,h)=>{c.fillStyle=STONE;c.fillRect(0,0,w,h);c.fillStyle='rgba(60,56,56,.16)';for(let y=h;y>0;y-=.8)c.fillRect(0,y,w,.03);for(let x=0;x<=w;x+=1.25)c.fillRect(x,0,.03,h);};
    const unit=(c,x,y,w,h,lit=true)=>{   // white-framed window, two tiers
      c.fillStyle='#e9e9e6';c.fillRect(x-.12,y-.12,w+.24,h+.24);
      pane(c,x,y,w,h*.42,{cols:2,frame:'#f2f2ef',bar:.07,tint:lit?'rgba(62,76,84,.6)':'rgba(56,64,70,.92)'});
      pane(c,x,y+h*.5,w,h*.5,{cols:2,frame:'#f2f2ef',bar:.07,tint:lit?'rgba(62,76,84,.6)':'rgba(56,64,70,.92)'});
      c.fillStyle='#f2f2ef';c.fillRect(x,y+h*.42,w,h*.08);
    };
    const bay=lit=>metres(5,H,(c,w,h)=>{panels(c,w,h);unit(c,1.2,1.3,2.6,3.9,lit);c.fillStyle='rgba(0,0,0,.08)';c.fillRect(0,h-.35,w,.35);});
    const uvBay=[A.add('b0',80,104,bay(true)),A.add('b1',80,104,bay(false))];
    const uvHigh=A.add('high',80,104,metres(5,H,(c,w,h)=>{panels(c,w,h);unit(c,1.7,1.1,1.6,.9);}));
    const uvBlank=A.add('blank',80,104,metres(5,H,panels));
    const uvEntry=A.add('entry',160,128,metres(E,H,(c,w,h)=>{
      panels(c,w,h);
      c.fillStyle='rgba(0,0,0,.18)';c.fillRect(1.3,.5,w-2.6,h-.5);
      pane(c,1.4,.6,w-2.8,2.0,{cols:4,frame:'#f2f2ef',bar:.07});
      letters(c,'学一食堂',w/2,1.25,.78,'#c3242a',{font:'"Noto Serif CJK SC","Noto Serif SC",serif',spacing:.1});
      letters(c,'XUEYI SHITANG',w/2,2.15,.42,'#c3242a',{weight:'800'});
      pane(c,1.5,2.8,w-3,h-2.95,{cols:3,frame:'#c9c9c4',bar:.09,tint:'rgba(70,64,52,.55)'});
      c.fillStyle='rgba(216,196,150,.55)';for(let k=0;k<3;k++)c.fillRect(1.6+k*(w-3)/3,3.0,(w-3)/3-.2,h-3.3);   // curtains
    }));
    const uvDoor=A.add('door',80,104,metres(5,H,(c,w,h)=>{panels(c,w,h);pane(c,1.3,h-3.2,2.4,3.0,{cols:2,frame:'#c9c9c4',bar:.08});}));
    const uvWhite=A.add('white',8,8,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);});
    const walls=[],plain=[];
    walls.push(...elevation([-L/2,D/2],[-E/2,D/2],0,5,[[H,(c)=>uvBay[c%3?0:1]]]));
    walls.push(tiles([-E/2,D/2+.6],[E/2,D/2+.6],0,H,1,1,uvEntry));
    walls.push(...elevation([E/2,D/2],[L/2,D/2],0,5,[[H,(c)=>uvBay[c%4?0:1]]]));
    walls.push(...elevation([L/2,D/2],[L/2,-D/2],0,5,[[H,(c,n)=>c===Math.floor(n/2)?uvDoor:uvBlank]]));
    walls.push(...elevation([L/2,-D/2],[-L/2,-D/2],0,5,[[H,uvHigh]]));
    walls.push(...elevation([-L/2,-D/2],[-L/2,D/2],0,5,[[H,(c,n)=>c===0||c===n-1?uvBlank:uvBay[0]]]));
    // Entrance bay: broad piers, returns and soffit, steps.
    for(const s of [-1,1]){
      plain.push(box(1.3,H+.3,.9,STONE,s*(E/2-.65),0,D/2+.45));
    }
    plain.push(box(E,.5,.62,STONE,0,H-.2,D/2+.3));
    const foot=[[-L/2,D/2],[L/2,D/2],[L/2,-D/2],[-L/2,-D/2]];
    plain.push(plate(foot,H,'#8e8c88'));
    plain.push(band(foot,H,H+.45,'#c9c6c2'));
    if(detail>0)for(let i=0;i<3;i++)plain.push(box(E+2-i*.6,.15*(3-i),.5+(2-i)*.35,'#aeaba5',0,0,D/2+.9+(2-i)*.17));
    group.add(ctx.merge([...walls,...plain.map(p=>({...p,uv:uvWhite}))],ctx.material({map:A.texture(),snow:.6,glow:.8,flat:true})));
    return group;
  },
};
