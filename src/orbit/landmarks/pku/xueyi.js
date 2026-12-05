// 学一食堂: single tall-storey canteen hall north of dorms 38 / 40 (canteen card: 宿舍38及40号楼北侧).
// From photos $S/refs/pku-daily/xue1/01–03 (the south entrance, critique 5 #5): a tall projecting
// entrance block in large white stone tiles, wider and higher than the hall, with a stepped parapet;
// its upper tier is glazing in white mullions carrying the big red calligraphy 学一食堂 and the red
// block letters XUEYI SHITANG, flanked by two white-framed windows; below, a white floor band, three
// door openings hung with brown quilted curtains under a glass transom, a window each side, and two
// or three low steps. The hall itself is pale grey stone panels with white two-tier window units
// between plain piers. The 7 + entrance + 7 bay rhythm, the high small windows of the north front,
// the east side door, the 2° skew and the 6.4 m height follow the voxel model; the block's 12.6 m
// width, 8 m height, panel joints and window sizes are photo estimates. Roof: shared flat-roof
// treatment (lib/roof.js) plus two kitchen exhaust stacks at the back (typical, not surveyed).
import {atlas} from '../lib/paint.js';
import {box,cylinder} from '../lib/geometry.js';
import {tiles} from '../lib/facade.js';
import {metres,elevation,pane,letters} from '../lib/campus.js';
import {flatRoof,roofMaterial} from '../lib/roof.js';

const CX=-196,CZ=638,SKEW=.033,L=76,D=19.5,H=6.4,E=12.6,HE=8.0,PROUD=1.4,STONE='#b8b8b8',WHITE='#e4e3df',RED='#c8262b';

export default {
  id:'pku-xueyi',campus:'pku',replaces:['way/372945805'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group();
    group.position.set(CX,anchor.ground,CZ);group.rotation.y=SKEW;   // local +z = south
    const A=atlas(ctx,detail>0?1024:512);
    const panels=(c,w,h,j=.8,k=1.25)=>{c.fillStyle=STONE;c.fillRect(0,0,w,h);c.fillStyle='rgba(60,56,56,.16)';for(let y=h;y>0;y-=j)c.fillRect(0,y,w,.03);for(let x=0;x<=w;x+=k)c.fillRect(x,0,.03,h);};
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
    // Entrance block front, painted in metres (y down from the parapet top).
    const px=detail>1?40:26;
    const uvEntry=A.add('entry',Math.round(E*px),Math.round(HE*px),metres(E,HE,(c,w,h)=>{
      panels(c,w,h,.6,.6);
      const win=(x,y,ww,hh)=>{c.fillStyle='#ececea';c.fillRect(x-.1,y-.1,ww+.2,hh+.2);pane(c,x,y,ww,hh*.3,{cols:2,frame:'#f2f2ef',bar:.06});pane(c,x,y+hh*.3,ww,hh*.7,{cols:2,frame:'#f2f2ef',bar:.06});};
      // Upper tier: glazing with white mullions behind the sign, a window each side.
      pane(c,3.1,1.0,w-6.2,2.7,{cols:5,frame:'#eeeeeb',bar:.07,tint:'rgba(72,84,92,.55)'});
      win(.9,1.1,1.8,2.4);win(w-2.7,1.1,1.8,2.4);
      letters(c,'学一食堂',w/2,1.9,1.25,RED,{font:'"Ma Shan Zheng","Liu Jian Mao Cao","AR PL UKai CN","KaiTi","Noto Serif CJK SC",serif',spacing:.45});
      letters(c,'XUEYI SHITANG',w/2,3.2,.62,RED,{weight:'900',font:'"Arial Black","Noto Sans CJK SC",sans-serif',spacing:.03});
      c.fillStyle='#e6e6e2';c.fillRect(0,3.75,w,.5);                                // floor band
      // Lower tier: doors behind brown quilted curtains under a glass transom, a window each side.
      c.fillStyle='rgba(0,0,0,.2)';c.fillRect(3.3,4.35,w-6.6,h-4.35);
      pane(c,3.4,4.4,w-6.8,.9,{cols:6,frame:'#d8d8d4',bar:.06});
      for(let k=0;k<3;k++){const x=3.5+k*(w-7)/3,dw=(w-7)/3-.25;c.fillStyle='#8c7b5f';c.fillRect(x,5.35,dw,h-5.35);c.fillStyle='rgba(0,0,0,.12)';for(let s=x+.3;s<x+dw;s+=.6)c.fillRect(s,5.35,.05,h-5.35);c.fillStyle='rgba(255,255,255,.18)';c.fillRect(x+dw*.3,5.8,dw*.4,.55);}
      c.fillStyle='#cfcfcb';for(let k=0;k<4;k++)c.fillRect(3.4+k*(w-6.8)/3-.05,4.4,.1,h-4.4);
      win(.8,4.9,1.9,2.4);win(w-2.7,4.9,1.9,2.4);
      c.fillStyle='rgba(0,0,0,.08)';c.fillRect(0,h-.3,w,.3);
    }));
    const uvDoor=A.add('door',80,104,metres(5,H,(c,w,h)=>{panels(c,w,h);pane(c,1.3,h-3.2,2.4,3.0,{cols:2,frame:'#c9c9c4',bar:.08});}));
    const uvWhite=A.add('white',8,8,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);});
    const walls=[],plain=[];
    walls.push(...elevation([-L/2,D/2],[-E/2,D/2],0,5,[[H,(c)=>uvBay[c%3?0:1]]]));
    walls.push(...elevation([E/2,D/2],[L/2,D/2],0,5,[[H,(c)=>uvBay[c%4?0:1]]]));
    walls.push(...elevation([L/2,D/2],[L/2,-D/2],0,5,[[H,(c,n)=>c===Math.floor(n/2)?uvDoor:uvBlank]]));
    walls.push(...elevation([L/2,-D/2],[-L/2,-D/2],0,5,[[H,uvHigh]]));
    walls.push(...elevation([-L/2,-D/2],[-L/2,D/2],0,5,[[H,(c,n)=>c===0||c===n-1?uvBlank:uvBay[0]]]));
    // Entrance block: painted front, stone returns, stepped parapet (centre raised), steps.
    const zf=D/2+PROUD;
    walls.push(tiles([-E/2,zf],[E/2,zf],0,HE,1,1,uvEntry));
    walls.push(tiles([E/2,zf],[E/2,D/2-.5],0,HE,1,1,uvBlank));
    walls.push(tiles([-E/2,D/2-.5],[-E/2,zf],0,HE,1,1,uvBlank));
    plain.push(box(E,.3,PROUD+.5,'#9c9a96',0,HE-.3,D/2+PROUD/2-.25));            // block roof slab
    plain.push(box(E+.2,.25,PROUD+.7,WHITE,0,HE,D/2+PROUD/2-.25));               // coping
    plain.push(box(5.4,.9,PROUD+.4,STONE,0,HE,D/2+PROUD/2-.3),box(5.6,.2,PROUD+.6,WHITE,0,HE+.9,D/2+PROUD/2-.3));   // raised centre
    plain.push(box(E,.08,.2,WHITE,0,3.75,zf+.04));                                 // floor-band drip
    if(detail>0)for(let i=0;i<3;i++)plain.push(box(E-1.2-i*.6,.15*(3-i),.5+(2-i)*.35,'#aeaba5',0,0,zf+.3+(2-i)*.17));
    // Flat roof: membrane deck, coping, stair head, condensers, tank, drains; kitchen exhaust stacks at the back.
    const foot=[[-L/2,D/2],[L/2,D/2],[L/2,-D/2],[-L/2,-D/2]];
    const roof=flatRoof(ctx,foot,H,{parapet:.45,coping:'#c9c6c2',over:.1,seed:1,avoid:[[-E/2-1,D/2-4,E/2+1,D/2+1]]});
    plain.push(...roof.plain);
    if(detail>0)for(const x of [-14,9])plain.push(cylinder(.4,.38,2.4,'#9a9c9a',x,H,-D/2+3.2,detail>1?10:6),cylinder(.55,.5,.25,'#7c7e7c',x,H+2.4,-D/2+3.2,detail>1?10:6));
    group.add(ctx.merge([...walls,...plain.map(p=>({...p,uv:uvWhite}))],ctx.material({map:A.texture(),snow:.6,glow:.8,flat:true})));
    group.add(ctx.merge(roof.deck,roofMaterial(ctx)));
    return group;
  },
};
