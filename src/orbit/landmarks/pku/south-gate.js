// 南门 (五四路 south end): flat concrete portal — four square grey-granite piers ≈ 5 m high carrying
// a flat lintel with "北京大学" in dark calligraphy; three openings (centre ≈ 7 m for vehicles, ≈ 3 m
// each side). Faces south onto 海淀路.
// Evidence: $S/refs/pku-misc/South_Gate_of_Peking_University_(20171026133148).jpg,
// $S/refs/pku-dorm/south_gate.jpg and $S/refs/critique5/pku_southgate_ref.jpg (dimensions are
// photo estimates); position = OSM node 380722026. The 2017 photo shows nine poles on the lintel
// (four red flags each side of the taller national-flag pole) flown for a holiday week; on an
// ordinary day the poles stand bare, so flags appear only on 元旦 / 五四 / 国庆 (date from the hash,
// fixed at build time). The side bays are open: the glazed guard rooms stand ≈ 3 m inside, behind
// the piers, not in the openings. Street furniture at the gate from the same photo: a red-white
// barrier arm across the carriageway, granite bollards and white railings at the side bays,
// red-flower planters at the pier feet. The bus shelter on the south pavement of 海淀路 opposite
// is an estimate (the stop exists; its exact position is not surveyed).
import {box,cylinder} from '../lib/geometry.js';
import {atlas,plaque,granite} from '../lib/paint.js';

const AT=[124.39,747.26],CONCRETE='#a19e97',DARK='#7f7c75',GLASS_FRAME='#e9e7e1';

// Flags fly on national holidays; otherwise the nine poles stand bare (ordinary-day photos).
function holiday(){
  const d=new URLSearchParams(location.hash.slice(1)).get('date'),day=d?new Date(d+'T12:00:00'):new Date();
  const m=day.getMonth()+1,n=day.getDate();
  return (m===10 && n<=7)||(m===5 && n<=4)||(m===1 && n===1);
}

export default {
  id:'pku-south-gate',campus:'pku',replaces:[],place:'node/380722026',at:AT,radius:14,
  build(ctx){
    const {THREE:T,detail}=ctx;
    const group=new T.Group();
    group.position.set(AT[0],ctx.ground(...AT),AT[1]);   // local +z = south
    const A=atlas(ctx,512);
    const uvSign=A.add('sign',500,70,plaque('北 京 大 学','"KaiTi","STKaiti","Noto Serif CJK SC",serif','#8f8c84','#2a2a2a'));
    const uvStone=A.add('stone',120,120,granite(CONCRETE));
    const uvGlass=A.add('glass',120,160,(c,w,h)=>{
      c.fillStyle=GLASS_FRAME;c.fillRect(0,0,w,h);
      c.clearRect(8,8,w-16,h*.62);c.fillStyle='rgba(58,74,86,.62)';c.fillRect(8,8,w-16,h*.62);
      c.fillStyle=GLASS_FRAME;c.fillRect(w/2-3,8,6,h*.62);
    });
    const painted=[],plain=[];
    const pierW=1.3,pierD=1.6,pierH=5.0,centre=7.2,side=3.0;
    const xs=[-(centre/2+pierW+side+pierW/2),-(centre/2+pierW/2),centre/2+pierW/2,centre/2+pierW+side+pierW/2];
    for(const x of xs){
      painted.push(box(pierW,pierH,pierD,'#ffffff',x,0,0,0,uvStone));
      plain.push(box(pierW+.3,.25,pierD+.3,DARK,x,0,0));
    }
    const span=xs[3]-xs[0]+pierW+1.2;
    painted.push(box(span,1.25,pierD+1.2,'#ffffff',0,pierH,0,0,uvStone));
    plain.push(box(span+.2,.18,pierD+1.6,DARK,0,pierH+1.07,0));
    // Name board on the south face of the lintel.
    painted.push(box(8.2,.95,.1,'#ffffff',0,pierH+.15,pierD/2+.62,0,uvSign));
    if(detail>0){
      const flags=holiday();
      // Nine poles, the national flag's taller in the centre (photo count).
      for(let i=-4;i<=4;i++){
        const x=i*1.7,h=i?3.0:4.2;
        plain.push(cylinder(.04,.04,h,'#d8d6cf',x,pierH+1.25,0,5));
        if(flags)plain.push(box(.05,.9,1.1,'#c8291f',x,pierH+1.25+h-.9,.55));
      }
      // Glazed guard rooms 3 m inside the gate, behind the side bays, white frames and glass fronts.
      for(const sx of [-1,1]){
        const bx=sx*(centre/2+pierW+side/2+.3);
        painted.push(box(2.6,2.7,2.2,'#ffffff',bx,0,-pierD/2-3.2,0,uvGlass));
        plain.push(box(2.9,.12,2.5,DARK,bx,2.7,-pierD/2-3.2));
      }
      // Barrier arm across the carriageway (red-white boom on a yellow housing), south of the lintel.
      const bz=pierD/2+2.2;
      plain.push(box(.45,1.0,.35,'#d9b23a',-centre/2+.5,0,bz));
      for(let k=0;k<8;k++)plain.push(box(centre/8-.02,.09,.09,k%2?'#e6e3dc':'#c8291f',-centre/2+.75+(k+.5)*(centre-1.2)/8,.92,bz));
      // Granite bollards + white railing pieces in front of the side bays, planters at the piers.
      for(const sx of [-1,1]){
        const bx=sx*(centre/2+pierW+side/2);
        for(const dx of [-1.0,1.0])plain.push(cylinder(.14,.12,.75,'#9a9790',bx+dx,0,bz,6));
        plain.push(box(1.9,.05,.05,GLASS_FRAME,bx,.62,bz),box(1.9,.05,.05,GLASS_FRAME,bx,.32,bz));
        for(let k=0;k<4;k++)plain.push(box(.04,.6,.04,GLASS_FRAME,bx-.75+k*.5,.05,bz));
        const px=sx*(centre/2+pierW+side+pierW+.9);
        plain.push(box(1.4,.45,1.0,'#9a9790',px,0,pierD/2+.3),box(1.3,.3,.9,'#b8323a',px,.45,pierD/2+.3));
      }
    }
    if(detail>1){
      // Bus shelter on the south pavement of 海淀路 opposite (position estimated): grey steel frame,
      // translucent roof, a route board.
      const sz=22.5;
      for(const dx of [-2.2,2.2])plain.push(cylinder(.06,.06,2.6,'#6c7076',dx,0,sz,5));
      plain.push(box(5.0,.08,1.6,'#9fb0b8',0,2.6,sz-.3),box(4.6,.06,.06,'#6c7076',0,2.5,sz-1.0));
      plain.push(box(1.2,1.6,.08,'#eef0f2',1.6,.6,sz+.1),box(.08,2.2,.08,'#6c7076',-2.9,0,sz),box(.6,.3,.04,'#2a7fcf',-2.9,2.0,sz));
      plain.push(box(4.4,.06,.4,'#8a8a86',0,.45,sz-.2));
      for(const dx of [-1.8,1.8])plain.push(box(.06,.45,.4,'#8a8a86',dx,0,sz-.2));
    }
    group.add(ctx.merge(painted,ctx.material({map:A.texture(),snow:.6,flat:true,fill:.6,glow:.5})));
    group.add(ctx.merge(plain,ctx.material({snow:.6,flat:true,fill:.4})));
    return group;
  },
};
