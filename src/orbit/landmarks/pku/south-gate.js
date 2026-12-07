// 南门 (五四路 south end): flat concrete portal — four square grey-granite piers ≈ 5 m high carrying
// a flat lintel with "北京大学" in dark calligraphy; three openings (centre ≈ 7 m for vehicles, ≈ 3 m
// each side). Faces south onto 海淀路.
// Evidence: $S/refs/pku-misc/South_Gate_of_Peking_University_(20171026133148).jpg,
// $S/refs/pku-dorm/south_gate.jpg and $S/refs/critique5/pku_southgate_ref.jpg (dimensions are
// photo estimates); position = OSM node 380722026. The 2017-10-26 photo shows nine poles on the
// lintel (four red flags each side of the taller national flag) put up for the 19th Party Congress
// week; the ordinary-day photos ($S/refs/pku-dorm/south_gate.jpg, south_gate2.jpg, summer, leaves
// out) show no flags and no poles at all — only a row of small globe lamps along the canopy edge —
// so poles and flags appear only on 元旦 / 五四 / 国庆 (date from the hash, fixed at build time).
// Canopy (same photos): a deep flat slab of grey granite panels overhanging front and back, dark
// downlights in its soffit; under it, between the centre piers, a recessed black-granite frieze
// with gilt "北京大学" and the round PKU badge (dark disc, gold rim) over each side bay; the piers'
// heads are wrapped in a dark bronze band; the piers are panelled grey granite — a mid grey
// (≈ #a4a5a2 under overcast in south_gate.jpg), darker than the white guard rooms, never near-white. The side bays are open: the glazed guard rooms stand ≈ 3 m inside, behind
// the piers, not in the openings. Street furniture at the gate from the same photo: a red-white
// barrier arm across the carriageway, granite bollards and white railings at the side bays,
// red-flower planters at the pier feet. The bus shelter on the south pavement of 海淀路 opposite
// is an estimate (the stop exists; its exact position is not surveyed).
import {box,cylinder} from '../lib/geometry.js';
import {atlas,granite} from '../lib/paint.js';

const AT=[124.39,747.26],CONCRETE='#868581',DARK='#6f6c66',GLASS_FRAME='#e9e7e1';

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
    const uvSign=A.add('sign',500,80,(c,w,h)=>{c.fillStyle='#1c2023';c.fillRect(0,0,w,h);c.fillStyle='#d2ad52';c.font=`${h*.62}px "KaiTi","STKaiti","AR PL UKai CN","Noto Serif CJK SC",serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('北 京 大 学',w/2,h*.54);});
    const uvStone=A.add('stone',120,120,granite(CONCRETE));
    const uvGlass=A.add('glass',120,160,(c,w,h)=>{
      c.fillStyle=GLASS_FRAME;c.fillRect(0,0,w,h);
      c.clearRect(8,8,w-16,h*.62);c.fillStyle='rgba(58,74,86,.62)';c.fillRect(8,8,w-16,h*.62);
      c.fillStyle=GLASS_FRAME;c.fillRect(w/2-3,8,6,h*.62);
    });
    const uvAshlar=A.add('ashlar',120,200,(c,w,h)=>{
      // Granite panels ≈ 0.65 × 0.6 m (piers 1.3 m wide: two panels across), pale joints.
      granite(CONCRETE)(c,w,h);
      for(let k=0;k<2;k++)for(let j=0;j<8;j++){const v=(j*7+k*3)%5;c.fillStyle=`rgba(${v<2?255:0},${v<2?255:0},${v<2?255:0},${.02+.008*v})`;c.fillRect(k*w/2,j*h/8,w/2,h/8);}
      c.fillStyle='rgba(190,188,182,.4)';
      for(let j=1;j<8;j++)c.fillRect(0,j*h/8-1,w,2);
      c.fillRect(w/2-1,0,2,h);
    });
    const uvBadge=A.add('badge',96,96,(c,w,h)=>{
      c.fillStyle='#1c2023';c.fillRect(0,0,w,h);
      c.strokeStyle='#c9a54a';c.lineWidth=5;c.beginPath();c.arc(w/2,h/2,w*.36,0,7);c.stroke();
      c.lineWidth=2;c.beginPath();c.arc(w/2,h/2,w*.26,0,7);c.stroke();
      c.fillStyle='#c9a54a';c.font=`bold ${w*.22}px "Noto Serif CJK SC",serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('北大',w/2,h/2+2);
    });
    const uvSoffit=A.add('soffit',128,64,(c,w,h)=>{
      c.fillStyle='#a19f99';c.fillRect(0,0,w,h);
      c.fillStyle='#3a3c3e';for(const x of [.2,.5,.8])c.fillRect(w*x-9,h*.4,18,h*.2);   // downlights
    });
    const painted=[],plain=[];
    const pierW=1.3,pierD=1.6,pierH=5.4,centre=7.2,side=3.0,SLAB=.9,OV=.6;
    const xs=[-(centre/2+pierW+side+pierW/2),-(centre/2+pierW/2),centre/2+pierW/2,centre/2+pierW+side+pierW/2];
    for(const x of xs){
      painted.push(box(pierW,pierH,pierD,'#ffffff',x,0,0,0,uvAshlar));
      plain.push(box(pierW+.3,.25,pierD+.3,DARK,x,0,0));
      plain.push(box(pierW+.06,.55,pierD+.06,'#4d4237',x,pierH-.85,0));          // bronze head band
      if(detail>1)for(const dx of [-.33,0,.33])plain.push(box(.05,.55,pierD+.1,'#6b5c4a',x+dx,pierH-.85,0));
    }
    const span=xs[3]-xs[0]+pierW+1.2;
    // Canopy slab: panelled fascia all round, soffit with downlights, overhanging both faces.
    painted.push(box(span,SLAB,pierD+2*OV,'#ffffff',0,pierH,0,0,uvStone));
    const sof=new T.PlaneGeometry(span-.1,pierD+2*OV-.1);sof.rotateX(Math.PI/2);sof.translate(0,pierH-.01,0);
    const suv=sof.attributes.uv;for(let i=0;i<suv.count;i++)suv.setXY(i,uvSoffit[0]+suv.getX(i)*uvSoffit[2],uvSoffit[1]+suv.getY(i)*uvSoffit[3]);
    painted.push({geometry:sof,color:'#ffffff'});
    plain.push(box(span+.06,.06,pierD+2*OV+.06,'#a3a19b',0,pierH+SLAB,0),box(span-.5,.07,pierD+2*OV-.5,'#7c7a75',0,pierH+SLAB,0));   // coping, grey top
    for(let j=1;j<8;j++)for(const f of [-1,1])plain.push(box(.04,SLAB-.1,.02,'#a9a7a1',-span/2+j*span/8,pierH+.05,f*(pierD/2+OV+.01)));
    // Frieze between the centre piers (and over the side bays), set back under the slab.
    const fy=pierH-1.15;
    painted.push(box(centre,1.15,.25,'#ffffff',0,fy,pierD/2-.1,0,uvSign));
    for(const sx of [-1,1]){
      const bx=sx*(centre/2+pierW+side/2);
      plain.push(box(side,1.15,.25,'#1f2427',bx,fy,pierD/2-.1));
      painted.push(box(.95,.95,.06,'#ffffff',bx,fy+.1,pierD/2+.06,0,uvBadge));
      plain.push(box(side,.25,pierD-.4,'#8f8c84',bx,fy-.05,0));
    }
    plain.push(box(centre,.2,pierD-.4,'#8f8c84',0,fy-.05,0));
    if(detail>0){
      const flags=holiday();
      if(flags){
        // Holiday weeks only: nine temporary poles, the national flag's taller in the centre (2017 photo).
        for(let i=-4;i<=4;i++){
          const x=i*1.7,h=i?3.0:4.2;
          plain.push(cylinder(.04,.04,h,'#d8d6cf',x,pierH+SLAB,0,5));
          plain.push(box(i?1.1:1.7,i?.9:1.3,.05,'#c8291f',x+(i?.58:.88),pierH+SLAB+h-(i?.9:1.3),0));   // hanging flat, face-on
        }
      }
      // Globe lamps along the canopy's top edges (ordinary-day photos), 0.9 m apart.
      const n=Math.floor(span/.9);
      for(let k=0;k<=n;k++)for(const f of [-1,1])plain.push(cylinder(.1,.1,.16,'#ecebe6',-span/2+.3+k*(span-.6)/n,pierH+SLAB,f*(pierD/2+OV-.2),detail>1?6:4));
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
    group.add(ctx.merge(painted,ctx.material({map:A.texture(),snow:.6,flat:true,fill:.45,glow:.5})));
    group.add(ctx.merge(plain,ctx.material({snow:.6,flat:true,fill:.4})));
    return group;
  },
};
