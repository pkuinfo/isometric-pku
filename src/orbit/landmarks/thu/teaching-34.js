import * as T from 'three';
import {box,part,pose} from '../lib/geometry.js';
import {walls,bayTexture,glass} from '../lib/massing.js';
import {flatRoof,roofMaterial} from '../lib/roof.js';

// 第三教学楼 (三教 一、二段 + 三段) and 第四教学楼 (四教, 真维斯楼), the everyday lecture blocks east of
// 学堂路. From 3jiao.jpg (Baidu, reference only) and 清華第四教學樓(真維斯樓).jpg (葉又嘉, CC BY-SA 4.0):
// 三教 — cream-grey render (#BCB2A6), regular white-framed windows ≈ 1.4 × 1.8 m at 3.3 m centres,
// AC units, flat roofs (aerial: an E-shaped plan round two light-well courts), ground-floor entrance
// recessed under the projecting first floor on square piers with a wide flight of steps.
// 四教 — beige render bays between pinkish-brown brick towers / pilasters, wide 4-light windows,
// a glazed entrance at the foot of the brick stair tower with the vertical name 第四教学楼.
// Footprints from OSM; storeys (3.6 m) and entrance positions are estimates.
const SJ=[[-30.5,-21.4],[-28.7,23.8],[30.5,21.4],[29.8,3.3],[-19.1,5.3],[-19.7,-7.3],[28.9,-9.2],[28.3,-23.8]];
const SJ3=[[-56.4,-39.1],[26.3,-42.1],[25.7,-58.8],[-57.0,-55.8]];
const SI=[[-143.7,23.3],[-106.5,21.2],[-106.0,30.6],[-88.3,29.5],[-89.2,13.7],[-95.2,14.0],[-95.8,3.3],[-144.7,6.1]];
const ST=3.6;

export default {
  id:'thu-teaching-34',campus:'thu',replaces:['way/79701125','way/79701097','way/79700261'],
  build(ctx){
    const {detail,anchor}=ctx,g=new T.Group(),w3=[],w4=[],plain=[],decks=[];
    const px=detail>1?36:16;
    const map3=bayTexture(ctx,{bay:3.3,storey:ST,px,draw(c,bw,bh){
      c.fillStyle='#a69e93';c.fillRect(0,0,bw,bh);c.fillStyle='rgba(0,0,0,.05)';c.fillRect(0,bh-.3,bw,.3);   // lit ≈ #c4bbaf after the scene light
      glass(c,.95,.95,1.4,1.8,{cols:2,rows:2,frame:'#eeece6',bar:.07,color:'rgba(60,74,84,.5)'});
      if(detail>1){c.fillStyle='#d9d8d4';c.fillRect(2.5,.6,.7,.5);}
    }});
    const map4=bayTexture(ctx,{bay:7.2,storey:ST,px,draw(c,bw,bh){
      c.fillStyle='#d6ccb8';c.fillRect(0,0,bw,bh);
      c.fillStyle='#9a7466';c.fillRect(0,0,1.0,bh);c.fillStyle='rgba(0,0,0,.1)';for(let y=0;y<bh;y+=.15)c.fillRect(0,y,1.0,.02);
      glass(c,1.8,.9,4.6,1.9,{cols:4,rows:2,frame:'#e9e5dc',bar:.07,color:'rgba(52,70,64,.55)'});
    }});
    // Grey membrane roofs with plant (lib/roof.js, critique 6 #1); the parapet is the wall colour, not white.
    const build=(pts,h,list,bay,wall,seed)=>{list.push(walls(pts,0,h,{bay,storey:ST}));const r=flatRoof(ctx,pts,h,{parapet:.45,coping:wall,over:.12,seed});decks.push(...r.deck);plain.push(...r.plain);};
    build(SJ,15.9,w3,3.3,'#a69e93',1);build(SJ3,9.9,w3,3.3,'#a69e93',2);build(SI,15.3,w4,7.2,'#cfc5b1',3);
    // 三教 south entrance: projecting first floor on piers over a recessed glazed lobby and steps.
    plain.push(box(16,.5,4.5,0xe4ded2,0,3.6,26.0),box(15,3.4,.1,0x3d4c56,0,.2,23.95));
    for(const x of [-7.6,-2.5,2.5,7.6])plain.push(box(.6,3.6,.6,0xd7d0c4,x,0,27.9));
    for(let i=0;i<4;i++)plain.push(box(12,.15,.4*(4-i)+1.6,0xa9a59d,0,i*.15,28.4+(.4*(4-i))/2));
    // 四教: brick stair tower at the west end of the north block with the glazed entrance.
    plain.push(box(6,18.5,6,0x9a7466,-140.5,0,20.5,.05),box(6.4,.4,6.4,0xd6ccb8,-140.5,18.5,20.5,.05));
    if(detail>0){
      plain.push(box(3.4,3.0,.1,0x3d4c56,-140.4,.1,23.55,.05),box(4.4,.35,1.6,0xd6ccb8,-140.4,3.1,24.3,.05));
      const name=ctx.canvas(48,256,(c,w,h)=>{c.fillStyle='#9a7466';c.fillRect(0,0,w,h);c.fillStyle='#e8dfc8';c.font='bold 36px "Noto Serif CJK SC",serif';c.textAlign='center';c.textBaseline='middle';[...'第四教学楼'].forEach((ch,i)=>c.fillText(ch,w/2,h*(i+.5)/5));});
      const p=new T.PlaneGeometry(.9,4.8);const uv=p.attributes.uv;for(let i=0;i<uv.count;i++)uv.setY(i,1-uv.getY(i));
      p.translate(0,0,0);
      g.add(ctx.merge([{geometry:p,matrix:pose(-142.0,8,23.55,.05)}],ctx.material({map:name,snow:0})));
    }
    g.add(ctx.merge(w3,ctx.material({map:map3,flat:true,snow:.3,glow:.8})),ctx.merge(w4,ctx.material({map:map4,flat:true,snow:.3,glow:.8})),ctx.merge(plain,ctx.material({snow:.8,flat:true})),ctx.merge(decks,roofMaterial(ctx)));
    g.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    return g;
  }
};
