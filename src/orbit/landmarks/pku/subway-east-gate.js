// 地铁4号线 北京大学东门站 exits A–D. Positions are the OSM railway=subway_entrance nodes
// 1362276505 (A), 1362276495 (B), 1362276494 (C), 1362276488 (D) projected to map metres; A and D
// sit on the west pavement of 中关村北大街 beside the campus fence (A ≈ 60 m north of 东门, D ≈ 115 m
// south), B and C on the east side. A and D are moved ≤ 6 m east so the stair box stands on the
// pavement between the fence and the kerb (data/zhongguancun-avenue.json west edge x ≈ 464 / 478).
// Form: the standard Line 4 street exit — a glass-and-steel barrel canopy (≈ 9 × 4.6 m, 3.6 m to
// the crown) over a stair pit, grey granite kerb round the pit, low glass balustrades, a dark-blue
// totem with the white "北京地铁" ring logo, the teal Line 4 badge and the exit letter at the street end,
// and a grey fascia over the stair mouth with the Line 4 teal block, 北京大学东门站 and the letter. Dimensions are
// estimates from photographs of the line's exits (±15 %).
import {box,surface,loft,v3} from '../lib/geometry.js';
import {atlas} from '../lib/paint.js';

const EXITS=[
  {ref:'A',x:459.0,z:76.0,ry:0},       // stairs descend southward, canopy along the pavement
  {ref:'B',x:527.0,z:102.2,ry:0},
  {ref:'C',x:544.2,z:152.6,ry:0},
  {ref:'D',x:473.0,z:250.2,ry:0},
];
const LINE4='#008e9c',STEEL=0x7d838a,GRANITE=0x9d9a92,PIT=0x2e3134,GLASS=0x9fb6c2,TOTEM=0x16327a;

export default {
  id:'pku-subway-east-gate',campus:'pku',replaces:[],
  build(ctx){
    const {THREE:T,detail}=ctx;
    const group=new T.Group();
    const frame=[],glass=[],plain=[];
    const L=9.0,Wd=4.6,Hc=3.6;
    // Totem faces: one atlas cell per exit letter (dark blue board, white ring logo, the letter).
    const A=atlas(ctx,512);
    const cell=ref=>(c,w,h)=>{
      c.fillStyle='#16327a';c.fillRect(0,0,w,h);
      c.strokeStyle='#ffffff';c.lineWidth=w*.06;c.beginPath();c.arc(w/2,h*.17,w*.24,0,Math.PI*2);c.stroke();
      c.fillStyle='#ffffff';c.fillRect(w/2-w*.03,h*.05,w*.06,h*.24);
      c.font=`bold ${w*.3}px "Noto Sans CJK SC","Noto Sans SC",sans-serif`;c.textAlign='center';c.textBaseline='middle';
      c.fillText('北京地铁',w/2,h*.4);
      // Line 4 badge in the line colour, then the exit letter.
      c.fillStyle=LINE4;c.fillRect(w*.22,h*.49,w*.56,h*.17);
      c.fillStyle='#ffffff';c.font=`bold ${w*.4}px "Noto Sans",sans-serif`;c.fillText('4',w/2,h*.58);
      c.font=`bold ${w*.5}px "Noto Sans","Noto Sans CJK SC",sans-serif`;c.fillText(ref,w/2,h*.83);
    };
    // Fascia over the stair mouth: grey steel board, Line 4 teal block with the line number,
    // the station name in white and the exit letter (as on the line's street exits).
    const fascia=ref=>(c,w,h)=>{
      c.fillStyle='#4a5057';c.fillRect(0,0,w,h);
      c.fillStyle=LINE4;c.fillRect(0,0,h*1.1,h);c.fillRect(0,h*.86,w,h*.14);
      c.fillStyle='#ffffff';c.textAlign='center';c.textBaseline='middle';
      c.font=`bold ${h*.62}px "Noto Sans",sans-serif`;c.fillText('4',h*.55,h*.45);
      c.font=`bold ${h*.42}px "Noto Sans CJK SC","Noto Sans SC",sans-serif`;c.fillText('北京大学东门站',w*.5,h*.44);
      c.fillStyle='#ffffff';c.fillRect(w-h*1.0,h*.1,h*.7,h*.66);
      c.fillStyle='#16327a';c.font=`bold ${h*.52}px "Noto Sans",sans-serif`;c.fillText(ref,w-h*.65,h*.45);
    };
    const uvOf={},fasciaOf={};
    for(const e of EXITS)uvOf[e.ref]=A.add(e.ref,120,240,cell(e.ref));
    for(const e of EXITS)fasciaOf[e.ref]=A.add('f'+e.ref,480,60,fascia(e.ref));
    const labels=[];
    for(const e of EXITS){
      const y0=ctx.ground(e.x,e.z);
      const at=(w,h,d,color,x,y,z)=>{const p=box(w,h,d,color,x,y,z);p.matrix=new T.Matrix4().makeRotationY(e.ry).setPosition(e.x,y0,e.z).multiply(p.matrix);return p;};
      // Granite kerb and the dark stair pit (the stairs themselves are below the pavement).
      plain.push(at(Wd+.6,.18,L+.6,GRANITE,0,0,0));
      plain.push(at(Wd-.4,.05,L-1.6,PIT,0,.19,.4));
      if(detail>0)for(let k=0;k<6;k++)plain.push(at(Wd-.5,.02,.12,0x6f7378,0,.21,-L/2+1.3+k*1.1));   // step nosings
      // Side walls: low glass balustrades on a steel rail, uprights every 1.5 m.
      for(const s of [-1,1]){
        glass.push(at(.06,1.1,L-1.2,GLASS,s*(Wd/2-.1),.18,.3));
        frame.push(at(.08,.08,L-1.0,STEEL,s*(Wd/2-.1),1.28,.3));
        for(let k=0;k<=5;k++)frame.push(at(.1,Hc-1.1-.18,.1,STEEL,s*(Wd/2-.05),.18,-L/2+.8+k*(L-1.6)/5));   // up to the canopy's edge
      }
      // Barrel canopy: glass sheet with steel ribs, closed at the street end by a glass gable.
      const n=detail>1?10:6;
      const arc=t=>{const a=Math.PI*t;return [Math.cos(a)*Wd/2,Hc-1.1+Math.sin(a)*1.1];};
      const sheet=surface(n,1,(u,v)=>{const [x,y]=arc(u);return [x,y,-L/2+.6+v*(L-1.2)];},GLASS);
      sheet.matrix=new T.Matrix4().makeRotationY(e.ry).setPosition(e.x,y0,e.z);glass.push(sheet);
      if(detail>0)for(let k=0;k<=5;k++){
        const z=-L/2+.6+k*(L-1.2)/5,path=[];
        for(let i=0;i<=n;i++){const [x,y]=arc(i/n);path.push(v3(x,y+.04,z));}
        const rib=loft([[-.05,0],[.05,0],[.05,.08],[-.05,.08]],path,STEEL);
        rib.matrix=new T.Matrix4().makeRotationY(e.ry).setPosition(e.x,y0,e.z);frame.push(rib);
      }
      frame.push(at(Wd+.1,.12,.12,STEEL,0,Hc-1.15,-L/2+.6),at(Wd+.1,.12,.12,STEEL,0,Hc-1.15,L/2-.6));
      // Sign board across the stair mouth at the totem end, on the spring-line beam.
      const sign=box(Wd+.1,.6,.1,0xffffff,0,0,0,0,fasciaOf[e.ref]);
      sign.matrix=new T.Matrix4().makeRotationY(e.ry).setPosition(e.x,y0,e.z).multiply(new T.Matrix4().setPosition(0,Hc-1.03,-L/2+.5));
      labels.push(sign);
      // Totem at the street end with the exit letter.
      const tx=Wd/2+.7,tz=-L/2-.4;
      plain.push(at(.5,.3,.5,GRANITE,tx,0,tz));
      const totem=box(.42,2.6,.42,0xffffff,0,0,0,0,uvOf[e.ref]);
      const tm=new T.Matrix4().makeRotationY(e.ry).setPosition(e.x,y0,e.z);
      totem.matrix=tm.clone().multiply(new T.Matrix4().setPosition(tx,.3,tz));
      labels.push(totem);
      if(detail>0)plain.push(at(.46,.08,.46,STEEL,tx,2.9,tz));
    }
    group.add(ctx.merge(frame.concat(plain),ctx.material({snow:.7,flat:true,fill:.4})));
    group.add(ctx.merge(glass,ctx.material({snow:.2,flat:true,side:T.DoubleSide,fill:.5,color:0xffffff})));
    group.add(ctx.merge(labels,ctx.material({map:A.texture(),snow:.4,flat:true,fill:.3})));
    return group;
  },
};
