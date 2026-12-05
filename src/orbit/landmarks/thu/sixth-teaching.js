import * as T from 'three';
import {box,cylinder,part,pose} from '../lib/geometry.js';
import {walls,cap,coping,offset,bayTexture,glass} from '../lib/massing.js';
import {deck,gear,roofMaterial} from '../lib/roof.js';

// 第六教学楼 (裕元楼, zones A/B/C), the busiest teaching building. From 6jiao.jpg, 6jiao_bridge.jpg
// (Baidu, reference only) and No.6_Teaching_Building_of_Tsinghua_University.jpg (そらみみ, CC BY-SA
// 4.0): smooth terracotta panel cladding (winter sun #BD8768, overcast #A4553F–#B37364, shade #53302B;
// painted darker because the scene light brightens sunlit walls ≈ 1.4×) wrapped round angular
// wedge volumes; deep punched windows and slits (some fronts have window bands in projecting
// frames: not modelled) with aluminium louvre blades; a recessed glazed ground floor on slim white round columns; glass sky-bridges.
// ESRI aerial: A is the big triangle with a curved glass atrium roof, B the northern wedge, C the
// half-drum with a light roof. Storey 3.9 m, band and fin sizes are photo estimates.
const A=[[-41.7,45.5],[25.6,43.7],[41.7,25.6],[39.4,-45.5],[23.1,-28.1],[15.7,-19.2],[-16.2,16.1],[-22.8,23.9]];
const B=[[-48.3,-39.9],[22.6,-43.8],[15.1,-35.6],[7.3,-26.6],[-10.9,-6.2],[-23.5,-17.4]];
const C=[[-36.0,22.0],[-30.6,16.0],[-24.4,9.1],[-14.2,-2.0],[-27.2,-13.5],[-38.8,-24.4],[-46.1,-15.7],[-49.8,-5.7],[-48.8,4.4],[-43.1,15.6]];
const ST=3.9,GROUND=4.2;

export default {
  id:'thu-sixth-teaching',campus:'thu',replaces:['way/79701106','way/83690464','way/79701107'],
  build(ctx){
    const {detail,anchor}=ctx,g=new T.Group(),wall=[],bands=[],plain=[],decks=[];
    // Solid terracotta panel walls with deep punched openings (critique 8 #11: the old full-width
    // glass band per storey read as red/blue stripes). Two-bay pattern (7.2 m) from 6jiao.jpg and
    // 6jiao_bridge.jpg: a 2 m window in a deep reveal with sloping aluminium louvre blades across
    // it, then two narrow full-storey slits; reveal shadow on the top and left (sun from the south).
    // Opening sizes are photo estimates.
    const map=bayTexture(ctx,{bay:7.2,storey:ST,px:detail>1?40:20,draw(c,bw,bh){
      c.fillStyle='#8c5a4c';c.fillRect(0,0,bw,bh);
      c.fillStyle='rgba(0,0,0,.05)';for(const x of [1.8,3.6,5.4])c.fillRect(x,0,.025,bh);c.fillRect(0,1.95,bw,.025);   // panel joints
      const slot=(x,y,w,h,louvres)=>{
        c.fillStyle='#4a2a22';c.fillRect(x-.06,y-.06,w+.12,h+.12);                    // reveal in shade
        glass(c,x+.16,y+.2,w-.16,h-.2,{cols:Math.max(1,Math.round(w/1)),rows:1,frame:'#9aa0a2',bar:.05,color:'rgba(40,52,60,.7)',reflect:false});
        if(louvres){c.fillStyle='#b3ada2';for(let k=0;k<4;k++){c.save();c.translate(x,y+.35+k*.45);c.transform(1,-.05,0,1,0,0);c.fillRect(-.1,0,w+.2,.09);c.restore();}}
      };
      slot(.6,.95,2.0,2.05,true);
      slot(4.4,.45,.55,3.0,false);slot(5.9,.45,.55,3.0,false);
      c.fillStyle='rgba(255,235,220,.08)';c.fillRect(0,3.55,bw,.08);                    // floor-line drip edge
    }});
    // The entrance front of zone A (south, the stair and the 第六教学楼 stone: Commons photo) has
    // window bands instead: 5 m glazed strips in deep reveals with a pale projecting head, broken
    // by 2.2 m terracotta piers (commons No.6_Teaching_Building…jpg).
    const bandMap=bayTexture(ctx,{bay:7.2,storey:ST,px:detail>1?40:20,draw(c,bw,bh){
      c.fillStyle='#8c5a4c';c.fillRect(0,0,bw,bh);
      c.fillStyle='#4a2a22';c.fillRect(1.0,1.0,5.2,2.0);
      glass(c,1.15,1.2,5.05,1.8,{cols:5,rows:1,frame:'#9aa0a2',bar:.05,color:'rgba(40,52,60,.7)',reflect:false});
      c.fillStyle='#d8d6cf';c.fillRect(.9,.92,5.4,.1);
    }});
    const southA=(i)=>i===0;
    for(const [pts,h,light] of [[A,21.4,false],[B,24.0,false],[C,22.1,true]]){
      // Recessed glazed ground floor with white columns, terracotta bands above.
      const inner=offset(pts,-1.2);
      plain.push(walls(inner,0,GROUND,{color:0x3d4a52}),cap(pts,GROUND,0x8c5a4c,true));
      wall.push(walls(pts,GROUND,h,{bay:7.2,storey:ST,v0:GROUND,skip:pts===A?southA:null}));
      if(pts===A)bands.push(walls(pts,GROUND,h,{bay:7.2,storey:ST,v0:GROUND,skip:i=>!southA(i)}));
      // Roofs: the shared membrane deck (lib/roof.js). The ESRI aerial (winter sun) has C's drum
      // roof #C7C0AA, a warm light beige ≈ 1.5× the brightness of B's #7F7865 membrane: C tints the
      // deck texture warmer and lighter; A keeps the atrium ring clear of plant.
      decks.push(deck(pts,h,[],light?'#ddd6c4':'#ffffff'));
      plain.push(...coping(pts,h,.5,0x7f4a3a,.1));
      plain.push(...gear(pts,h,{detail,seed:8+pts.length,heads:light?0:1,rows:light?1:2,tank:false,avoid:pts===A?[[-24,-28,36,32]]:[]}));
      if(detail>0)for(let i=0;i<pts.length;i++){
        const a=pts[i],b=pts[(i+1)%pts.length],len=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.floor(len/7.2);
        for(let k=1;k<n;k++){const t=k/n;plain.push(cylinder(.32,.32,GROUND,0xeeece6,a[0]+(b[0]-a[0])*t,0,a[1]+(b[1]-a[1])*t,detail>1?10:6));}
      }
    }
    // Curved glass atrium roof over zone A (aerial).
    const ring=new T.RingGeometry(18,28,detail>1?32:16,1,0,Math.PI);ring.rotateX(Math.PI/2);ring.translate(5.5,21.6,1.4);
    const n=ring.attributes.normal;for(let i=0;i<n.count;i++)n.setXYZ(i,0,1,0);
    {const idx=ring.index.array;for(let i=0;i<idx.length;i+=3){const t=idx[i];idx[i]=idx[i+2];idx[i+2]=t;}}
    // Dull grey-green glass (#7D8F83 in the aerial), not sky blue; steel ribs every 9°.
    plain.push(part(ring,0x6f7f78));
    if(detail>0)for(let k=1;k<20;k++){const a=k*Math.PI/20;
      plain.push(box(.18,.12,10,0x9aa19c,5.5+Math.cos(a)*23,21.62,1.4+Math.sin(a)*23,Math.PI/2-a));}
    // Glass sky-bridge between B and A at the second and third floors.
    if(detail>0)plain.push(box(4,7.4,12,0x7d98a8,9,GROUND+ST,-22,-.72),box(4.3,.3,12.2,0x8c5a4c,9,GROUND+ST+7.4,-22,-.72));
    g.add(ctx.merge(wall,ctx.material({map,flat:true,snow:.3,glow:.9})),ctx.merge(bands,ctx.material({map:bandMap,flat:true,snow:.3,glow:.9})),ctx.merge(plain,ctx.material({snow:.8,flat:true})),ctx.merge(decks,roofMaterial(ctx)));
    g.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    return g;
  }
};
