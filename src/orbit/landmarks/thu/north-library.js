import * as T from 'three';
import {box,part,pose} from '../lib/geometry.js';
import {walls,coping,offset,bayTexture,glass,panel} from '../lib/massing.js';
import {deck,gear,roofMaterial} from '../lib/roof.js';

// 李文正馆 (图书馆北馆, 2016, 关肇邺; 5 floors above ground + 2 below, 22.3 m). From lwz_front.jpg,
// lwz_court.jpg (Baidu, reference only), 清華大學圖書館北館.jpg (葉又嘉) and
// Tsinghua_University_Mochtar_Riady_Library,_Feb_2023.jpg (Lining Huo, CC BY-SA 4.0): a grid of
// terracotta-tan stone piers and spandrels (lit ≈ #c9977a in lwz_front.jpg; painted #c3946e, the
// scene light lifts sunlit walls) with deep glazing filling most of every bay, a recessed cream
// top storey with continuous glass, a five-bay two-storey glazed entrance lobby with black frames
// and the black-and-gold 李文正馆 plaque, cast-iron lamp standards and a red/grey granite
// check-pattern forecourt. The entrance is on the north side (OSM entrance node). Roofs: grey
// membrane (aerial lwz.jpg) with the atrium skylight as a dark glazed box under a timber trellis
// — round 5 drew it sky-blue (critique 6 #6). Bay 3.6 m and storey 4.2 m are estimates.
const P=[[49.0,25.2],[49.6,-14.4],[40.5,-24.5],[20.8,-24.8],[-9.1,-25.2],[-9.5,1.4],[-33.0,1.1],[-33.0,-1.7],[-49.2,-1.9],[-49.6,24.9],[-32.8,25.2],[-32.6,15.5],[-4.8,15.9],[-4.9,23.5],[4.2,23.5],[4.4,13.5],[36.7,14.0],[36.5,25.0]];
const ST=4.2,H=4*ST+.4,TOP=H+3.9;

export default {
  id:'thu-north-library',campus:'thu',replaces:['way/852646108'],
  build(ctx){
    const {detail,anchor}=ctx,g=new T.Group(),wall=[],plain=[],tex=[];
    const map=bayTexture(ctx,{bay:3.6,storey:ST,px:detail>1?40:20,draw(c,bw,bh){
      c.fillStyle='#c3946e';c.fillRect(0,0,bw,bh);
      c.fillStyle='#b4845f';c.fillRect(0,0,bw,.75);c.fillStyle='rgba(255,255,255,.07)';c.fillRect(0,0,.5,bh);
      glass(c,.55,.85,bw-.7,bh-.95,{cols:2,rows:2,frame:'#2a2c2e',bar:.07,color:'rgba(56,72,84,.55)'});
    }});
    wall.push(walls(P,0,H,{bay:3.6,storey:ST,v0:.4}));
    const decks=[deck(P,H)];
    plain.push(...coping(P,H,.35,0xc3946e,.12));
    // Recessed top storey: cream frame with continuous glazing, over the main (eastern) block.
    const top=[[46.5,22.5],[46.8,-12.8],[39.5,-21.8],[-6.5,-22.4],[-6.6,11.0],[34,11.5],[34,22.5]];
    plain.push(walls(top,H,TOP,{color:0xe1d6c0}),...coping(top,TOP,.35,0xe6dcc8,.15));
    decks.push(deck(top,TOP));
    plain.push(walls(offset(top,.03),H+.5,TOP-.6,{color:0x40505a}));
    // Atrium skylight: dark glazing in a low frame under a timber trellis (lwz.jpg aerial).
    plain.push(box(16,.9,12,0x3a4a50,22,TOP,0),box(16.4,.12,12.4,0x6e6a62,22,TOP+.9,0));
    if(detail>0)for(let x=-7.5;x<=7.5;x+=1.0)plain.push(box(.14,.16,12.6,0x8a6a48,22+x,TOP+1.3,0));
    if(detail>0)for(const z of [-6,6])plain.push(box(16.6,.3,.3,0x8a6a48,22,TOP+1.0,z));
    plain.push(...gear(P,H,{detail,seed:17,heads:1,tank:false,avoid:[[-8,-24,48,13]]}));
    // North entrance: two-storey glazed lobby, black frame, plaque; forecourt and lamps.
    const ex=19,fz=-24.8;
    plain.push(box(19,8.6,1.6,0x2a2c2e,ex,0,fz-.3),box(18.2,8,.1,0x46606e,ex,.2,fz-1.12));
    if(detail>0){
      for(let x=ex-9;x<=ex+9.01;x+=1.5)plain.push(box(.12,8,.14,0x1d1e20,x,.2,fz-1.15));
      plain.push(box(18.2,.14,.14,0x1d1e20,ex,4.2,fz-1.15));
      const sign=ctx.canvas(256,96,(c,w,h)=>{c.fillStyle='#141414';c.fillRect(0,0,w,h);c.fillStyle='#c9a651';c.font='bold 54px "Noto Serif CJK SC","AR PL UKai CN",serif';c.textAlign='center';c.textBaseline='middle';c.fillText('李文正馆',w/2,h/2+2);});
      const p=panel(3.6,1.35,0,0,0,Math.PI);p.matrix=pose(ex-12.3,2.4,fz-.05);
      tex.push([p,sign]);
      for(const x of [ex-12,ex+12,ex-4,ex+4])plain.push(box(.16,4.2,.16,0x1f1f1f,x,0,fz-6),box(.5,.5,.5,0xf3f0e6,x,4.2,fz-6));
      const pave=ctx.canvas(128,128,(c,w,h)=>{c.fillStyle='#9a6458';c.fillRect(0,0,w,h);c.fillStyle='#b9b0a4';c.fillRect(0,0,w,8);c.fillRect(0,0,8,h);c.fillStyle='#a8766a';c.fillRect(12,12,52,52);c.fillRect(70,70,52,52);});
      const slab=new T.PlaneGeometry(44,18);slab.rotateX(-Math.PI/2);
      const uv=slab.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*44/6,uv.getY(i)*18/6);
      tex.push([part(slab,0xffffff,pose(ex,.06,fz-10.5)),pave]);
    }
    g.add(ctx.merge(wall,ctx.material({map,flat:true,snow:.3,glow:.9,fill:.45})),ctx.merge(plain,ctx.material({snow:.8,flat:true})),ctx.merge(decks,roofMaterial(ctx)));
    for(const [p,m] of tex)g.add(ctx.merge([p],ctx.material({map:m,snow:.5})));
    g.position.set(anchor.center.x-.71,anchor.ground,anchor.center.z-.51);
    g.rotation.y=4.06*Math.PI/180;
    return g;
  }
};
