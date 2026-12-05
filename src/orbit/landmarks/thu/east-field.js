import * as T from 'three';
import {box,part,pose} from '../lib/geometry.js';
import {walls,bayTexture,glass,panel,rect} from '../lib/massing.js';
import {deck,roofMaterial} from '../lib/roof.js';

// 东大操场 stands. From 東操.jpg and 清華大學東區操場.jpg (葉又嘉, CC BY-SA 4.0) and the ESRI aerial:
// west side — 东区体育馆 (way/84832395), a long grey concrete building whose 60 m centre rises to a
// top gallery under a flat canopy carried on projecting beams, with the slogan 为祖国健康工作五十年
// in gold characters across its west front over a row of tall slit windows and a granite band;
// east side — the open grandstand over the 射击馆 (way/80716194): ≈ 18 concrete tiers above a
// ground storey with a long window band, stair aisles, small stair-head huts along the top, and
// ten orange banners with white characters spelling the same slogan. Tier count, heights (ground
// storey 2.6 m, top 10 m) and the centre block (13.5 m) are estimates from the photos.
// Both blocks run north–south, 1.97° off grid; local x = east, z = south, origin per stand.
const SLOGAN='为祖国健康工作五十年',CONCRETE=0xaeaaa1,TIER=0xa7a39a;

export default {
  id:'thu-east-field',campus:'thu',replaces:['way/84832395','way/1341534349','way/80716194','way/1341534350'],
  build(ctx){
    const {detail,anchor}=ctx,g=new T.Group();
    const px=detail>1?36:16;
    const map=bayTexture(ctx,{bay:3.6,storey:3.4,px,draw(c,bw,bh){
      c.fillStyle='#b0aca3';c.fillRect(0,0,bw,bh);c.fillStyle='rgba(0,0,0,.06)';c.fillRect(0,bh-.25,bw,.25);
      glass(c,.5,.8,2.6,1.6,{cols:4,rows:2,frame:'#5b5d5c',bar:.05,color:'rgba(56,66,72,.55)'});
    }});
    const slit=bayTexture(ctx,{bay:3.6,storey:5.4,px,draw(c,bw,bh){
      c.fillStyle='#b3afa6';c.fillRect(0,0,bw,bh);
      for(const x of [1.0,2.1])glass(c,x,.6,.45,3.0,{cols:1,rows:3,frame:'#6a6c6a',bar:.04,color:'rgba(56,66,72,.6)'});
    }});
    const wall=[],wall2=[],plain=[],signs=[],decks=[];   // decks: grey membrane roof (lib/roof.js)
    const place=(parts,x,z)=>parts.map(p=>({...p,matrix:pose(x,0,z,1.97*Math.PI/180).multiply(p.matrix||new T.Matrix4())}));
    // --- West stand: 东区体育馆 -------------------------------------------------------------
    {
      const W=[],P=[],S2=[];
      W.push(walls(rect(-10.5,-88.9,10.5,88.9),0,3.4,{bay:3.6,storey:3.4}));
      decks.push(deck(rect(-10.5,-88.9,10.5,88.9),9.6));
      // Wings above the ground storey (to 9.6 m) and the higher centre block (to 11.2 m + canopy).
      for(const [z0,z1,inner] of [[-88.9,-30,2],[30,88.9,0]])S2.push(walls(rect(-10.5,z0,10.5,z1),3.4,9.6,{bay:3.6,storey:5.4,v0:3.4,skip:i=>i===inner}));
      S2.push(walls(rect(-10.5,-30,10.5,30),3.8,9.2,{bay:3.6,storey:5.4,v0:3.8,skip:i=>i===0||i===2}));
      P.push(box(21.4,.4,60,0xb19f88,0,3.4,0));                        // granite band
      P.push(box(18,2.0,60,CONCRETE,.8,9.2,0),box(.4,1.2,60,0x2f3a40,-9.0,9.5,0));   // top gallery + its glazing
      P.push(box(24,.45,61,0xb4b0a7,-1.0,11.6,0));   // canopy
      if(detail>0)for(let i=0;i<=11;i++)P.push(box(2.6,1.3,.5,CONCRETE,-11.4,10.3,-27.5+i*5));      // projecting beams
      // Slogan band across the west front of the centre block.
      signs.push(panel(56,2.2,0,6.2,0,0));
      signs[0].matrix=pose(-10.53,0,0,-Math.PI/2);
      wall.push(...place(W,0,0));
      plain.push(...place(P,0,0));wall2.push(...place(S2,0,0));
      signs[0].matrix=pose(0,0,0,1.97*Math.PI/180).multiply(signs[0].matrix);
    }
    // --- East stand over the 射击馆 ----------------------------------------------------------
    {
      const ox=1964.06-1816.32,oz=-1387.95+1378.39;    // offset from the west stand's centre
      const W=[],P=[],B=[];
      W.push(walls(rect(-11.4,-91.2,11.4,91.2),0,2.6,{bay:3.6,storey:3.4}));
      const rows=detail>1?18:detail?9:4,rise=7.4/rows,run=15.6/rows;
      for(let i=0;i<rows;i++){
        const x0=-11.4+i*run;
        P.push(box(11.4-x0,2.6+(i+1)*rise-2.6,182.4,TIER,(x0+11.4)/2,2.6,0));
      }
      P.push(box(7.2,7.6+.9,182.4,CONCRETE,11.4-3.6+.0,2.6-0,0));      // top walkway block behind the tiers
      P.push(box(.3,1.1,182.4,0xd0ccc3,11.25,10.1,0));                   // back parapet
      if(detail>0){
        for(let k=0;k<6;k++)P.push(box(3.2,2.2,3.6,CONCRETE,8.5,10.1,-75+k*30));          // stair-head huts
        // Stair aisles: a lighter sloping strip every 30 m.
        const len=Math.hypot(15.6,7.4),aisle=new T.BoxGeometry(len,.12,1.4);aisle.rotateZ(Math.atan2(7.4,15.6));
        for(let k=0;k<7;k++)P.push(part(aisle.clone(),0xd2cec5,pose(-11.4+7.8,2.6+3.7+.15,-90+k*30)));
        // Ten orange banners facing the field, one character each.
        for(let k=0;k<10;k++){
          const z=-80+k*17.8,b=panel(2.6,3.4,0,0,0,-Math.PI/2);
          b.matrix=pose(-11.4+run*rows*.58,2.6+rise*rows*.58+.2,z);B.push({...b,k});
        }
      }
      wall.push(...place(W,ox,oz));plain.push(...place(P,ox,oz));
      const banner=ctx.canvas(1024,128,(c,w,h)=>{
        for(let k=0;k<10;k++){
          const x=k*w/10;c.fillStyle='#e35b2a';c.fillRect(x+2,0,w/10-4,h);
          c.fillStyle='#fff5e8';c.font='bold 70px "Noto Serif CJK SC","Noto Sans CJK SC",serif';c.textAlign='center';c.textBaseline='middle';
          c.fillText([...SLOGAN][k],x+w/20,h/2+2);
        }
      });
      if(B.length){
        // Each banner samples its own tenth of the strip (characters run north→south = left→right seen from the field).
        const parts=B.map(({k,...b})=>{const uv=b.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,(k+uv.getX(i))/10);return b;});
        g.add(ctx.merge(place(parts,ox,oz),ctx.material({map:banner,snow:.2,glow:0})));
      }
    }
    const sloganMap=ctx.canvas(1024,64,(c,w,h)=>{
      c.fillStyle='#b3afa6';c.fillRect(0,0,w,h);
      c.font='bold 50px "KaiTi","AR PL UKai CN","Noto Serif CJK SC",serif';c.textAlign='center';c.textBaseline='middle';
      [...SLOGAN].forEach((ch,i)=>{const x=w*(i+.5)/10;c.fillStyle='rgba(60,40,10,.7)';c.fillText(ch,x+2,h/2+3);c.fillStyle='#d6a83e';c.fillText(ch,x,h/2+1);});
    });
    g.add(ctx.merge(wall,ctx.material({map,flat:true,snow:.3,glow:.7})));
    g.add(ctx.merge(wall2,ctx.material({map:slit,flat:true,snow:.3,glow:.7})));
    g.add(ctx.merge(plain,ctx.material({snow:.8,flat:true,side:T.DoubleSide})));
    if(decks.length)g.add(ctx.merge(place(decks,0,0),roofMaterial(ctx)));
    if(detail>0)g.add(ctx.merge(signs,ctx.material({map:sloganMap,snow:0})));
    g.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    return g;
  }
};
