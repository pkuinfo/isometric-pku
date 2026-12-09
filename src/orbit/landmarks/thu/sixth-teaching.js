import * as T from 'three';
import {box,cylinder,part,pose,surface} from '../lib/geometry.js';
import {walls,cap,coping,offset,bayTexture,glass} from '../lib/massing.js';
import {deck,gear,roofMaterial} from '../lib/roof.js';
import {bikeRow,hedge,person} from '../lib/forecourt.js';
import {lampPost,planarUV} from '../lib/classical.js';

// 第六教学楼 (裕元楼, zones A/B/C), the busiest teaching building. From 6jiao.jpg, 6jiao_bridge.jpg
// (Baidu, reference only) and No.6_Teaching_Building_of_Tsinghua_University.jpg (そらみみ, CC BY-SA
// 4.0): smooth terracotta panel cladding (winter sun #BD8768, overcast #A4553F–#B37364, shade #53302B;
// painted darker because the scene light brightens sunlit walls ≈ 1.4×) wrapped round angular
// wedge volumes; deep punched windows and slits (some fronts have window bands in projecting
// frames: not modelled) with aluminium louvre blades; a recessed glazed ground floor on slim white round columns; glass sky-bridges.
// ESRI aerial: A is the big triangle with a curved glass atrium roof, B the northern wedge, C the
// half-drum with a light roof. Storey 3.9 m, band and fin sizes are photo estimates.
// Round 11 (critique 10 #11, refs/critique7/thu_liujiao_ref.jpg): the knife-edge prow is zone A's
// south-west corner; from the forecourt its sunlit south face carries the window bands in
// projecting frames, the north-west face plain punched windows, and a glazed bridge links C to A
// behind the prow over an open passage. The roof of A keeps its south third clear of plant so a
// low frame sees a clean edge; both bridges are glazed (the blue block read as a stair); the
// forecourt gets bike rows along the south face, lamps, a hedge and people.
const A=[[-41.7,45.5],[25.6,43.7],[41.7,25.6],[39.4,-45.5],[23.1,-28.1],[15.7,-19.2],[-16.2,16.1],[-22.8,23.9]];
const B=[[-48.3,-39.9],[22.6,-43.8],[15.1,-35.6],[7.3,-26.6],[-10.9,-6.2],[-23.5,-17.4]];
const C=[[-36.0,22.0],[-30.6,16.0],[-24.4,9.1],[-14.2,-2.0],[-27.2,-13.5],[-38.8,-24.4],[-46.1,-15.7],[-49.8,-5.7],[-48.8,4.4],[-43.1,15.6]];
const ST=3.9,GROUND=4.2;

export default {
  id:'thu-sixth-teaching',campus:'thu',replaces:['way/79701106','way/83690464','way/79701107'],
  build(ctx){
    const {detail,anchor}=ctx,g=new T.Group(),wall=[],bands=[],plain=[],decks=[],glazed=[],lobby=[];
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
      glass(c,1.15,1.2,5.05,1.8,{cols:5,rows:1,frame:'#9aa0a2',bar:.05,color:'rgba(52,66,74,.66)'});
    }});
    const southA=(i)=>i===0;
    // Round 81 (6jiao photos from the forecourt and the south stair): the recessed ground storey is
    // glazed — tall mullioned panes with a transom behind the white columns — not a blank slate
    // wall. One 3.6 m bay: three lights over a dark spandrel strip, light aluminium frames.
    const lobbyMap=bayTexture(ctx,{bay:3.6,storey:GROUND,px:detail>1?40:20,draw(c,bw,bh){
      c.fillStyle='#3d4a52';c.fillRect(0,0,bw,bh);
      glass(c,.12,.1,bw-.24,bh-.55,{cols:3,rows:1,frame:'#a7acab',bar:.07,color:'rgba(36,48,56,.88)'});
      c.fillStyle='#a7acab';c.fillRect(.12,bh*.66,bw-.24,.07);                            // transom
    }});
    // Round 28 (critique 30, 6jiao_bridge.jpg + No.6_Teaching_Building…jpg): the bands on that
    // front sit in deep projecting terracotta frames — a head slab sloping out and down like a
    // sun-shade, a sill and two side cheeks, ≈ 0.9 m proud — so the face reads in relief rather
    // than as a flat red block with window grids. One frame per bay and storey over the band.
    if(detail>0){
      const [a,b]=[A[0],A[1]],len=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/len,uz=(b[1]-a[1])/len,nx=-uz,nz=ux;   // n = outward (south)
      const ry=Math.atan2(-uz,ux),D=.9,FR=0x9c6150;
      const at=(u,d,y,w,h,dd,tilt=0)=>{const m=pose(a[0]+ux*u+nx*d,y,a[1]+uz*u+nz*d,ry);if(tilt)m.multiply(new T.Matrix4().makeRotationX(tilt));
        const bx=new T.BoxGeometry(w,h,dd);bx.translate(0,h/2,0);plain.push(part(bx,FR,m));};
      const nb=Math.floor(len/7.2),top=21.4;
      for(let k=0;k<nb;k++)for(let y=GROUND;y+3.9<=top+.01;y+=3.9){
        const u=k*7.2+3.6;
        at(u,D/2,y+.78,5.7,.22,D);                                   // sill
        at(u,D/2,y+3.0,5.7,.24,D+.15,.16);                          // sloping head / sun-shade
        for(const s of [-1,1])at(u+s*2.75,D/2,y+.78,.2,2.2,D);        // cheeks (stop under the head: no coplanar tops)
      }
    }
    for(const [pts,h,light] of [[A,21.4,false],[B,24.0,false],[C,22.1,true]]){
      // Recessed glazed ground floor with white columns, terracotta bands above.
      const inner=offset(pts,-1.2);
      // The voxel base (anchor.ground) lies up to ≈ 4.7 m above the terrain along the south and
      // west faces (terrain probe, round 11): the recessed glazed storey and its columns run on
      // down to the ground there instead of leaving a void under the walls.
      const dip=Math.min(0,...pts.map(([x,z])=>ctx.ground(anchor.center.x+x,anchor.center.z+z)-anchor.ground));
      lobby.push(walls(inner,dip,GROUND,{bay:3.6,storey:GROUND}));plain.push(cap(pts,GROUND,0x8c5a4c,true));
      wall.push(walls(pts,GROUND,h,{bay:7.2,storey:ST,v0:GROUND,skip:pts===A?southA:null}));
      if(pts===A)bands.push(walls(pts,GROUND,h,{bay:7.2,storey:ST,v0:GROUND,skip:i=>!southA(i)}));
      // Roofs: the shared membrane deck (lib/roof.js). The ESRI aerial (winter sun) has C's drum
      // roof #C7C0AA, a warm light beige ≈ 1.5× the brightness of B's #7F7865 membrane: C tints the
      // deck texture warmer and lighter; A keeps the atrium ring clear of plant.
      decks.push(deck(pts,h,[],light?'#ddd6c4':'#ffffff'));
      plain.push(...coping(pts,h,.5,0x7f4a3a,.1));
      plain.push(...gear(pts,h,{detail,seed:8+pts.length,heads:pts===B?1:0,rows:light?1:pts===A?1:2,tank:false,avoid:pts===A?[[-24,-28,36,32],[-45,20,45,50]]:[]}));
      if(detail>0)for(let i=0;i<pts.length;i++){
        const a=pts[i],b=pts[(i+1)%pts.length],len=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.floor(len/7.2);
        for(let k=1;k<n;k++){const t=k/n,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t,y0=Math.min(0,ctx.ground(anchor.center.x+x,anchor.center.z+z)-anchor.ground);plain.push(cylinder(.32,.32,GROUND-y0,0xeeece6,x,y0,z,detail>1?10:6));}
      }
    }
    // Curved glass atrium roof over zone A (aerial): a half-ring vault of grey-teal glazing in a
    // grey steel grid, rising 1.1 m over the ring's middle (round 28: the aerial shows a low,
    // uniform skylight; the 2.6 m white-gridded vault read as an odd clear-glass ring) (critique 9 #11: the flat sage disc). Painted
    // as 2 × 2 m panes, uv u round the ring (≈ 72 m), v across it (10 m); glass alpha < 1 lights at night.
    const vault=surface(detail>1?36:detail?20:12,detail>1?6:4,(u,v)=>{const a=Math.PI*u,r=18+10*v;
      return [5.5+Math.cos(a)*r,21.6+1.1*Math.sin(Math.PI*v),1.4+Math.sin(a)*r];},'#ffffff',[36,5]);
    {const n=vault.geometry.attributes.normal;let sy=0;for(let i=0;i<n.count;i++)sy+=n.getY(i);
      if(sy<0){const idx=vault.geometry.index.array;for(let i=0;i<idx.length;i+=3){const t=idx[i];idx[i]=idx[i+2];idx[i+2]=t;}vault.geometry.computeVertexNormals();}}
    glazed.push(vault);
    // Ring beam at the eaves (the radial ribs went: they floated above the lowered vault; the
    // glazing texture carries the grid).
    plain.push(box(.3,.5,.3,0x9aa19c,5.5+18,21.3,1.4),box(.3,.5,.3,0x9aa19c,5.5-18,21.3,1.4));
    // Glass sky-bridges at the second and third floors: B–A, and C–A behind the prow (photo).
    const glassMap=bayTexture(ctx,{bay:2,storey:2,px:detail>1?32:16,draw(c,bw,bh){glass(c,0,0,bw,bh,{cols:1,rows:1,frame:'#a9afad',bar:.05,color:'rgba(70,92,100,.72)'});}});
    for(const [w,len,x,z,ry] of [[4,12,9,-22,-.72],[4,15,-19.4,11.8,0]]){
      const b=box(w,7.4,len,0xffffff,x,GROUND+ST,z,ry);planarUV(b.geometry,2);glazed.push(b);
      plain.push(box(w+.3,.3,len+.2,0x8c5a4c,x,GROUND+ST+7.4,z,ry),box(w+.3,.3,len+.2,0x8c5a4c,x,GROUND+ST-.3,z,ry));
    }
    g.add(ctx.merge(wall,ctx.material({map,flat:true,snow:.3,glow:.9})),ctx.merge(bands,ctx.material({map:bandMap,flat:true,snow:.3,glow:.9})),ctx.merge(plain,ctx.material({snow:.8,flat:true})),ctx.merge(decks,roofMaterial(ctx)));
    g.add(ctx.merge(glazed,ctx.material({map:glassMap,snow:.5,glow:.9,side:T.DoubleSide})));
    g.add(ctx.merge(lobby,ctx.material({map:lobbyMap,flat:true,snow:.3,glow:.9})));
    g.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    // Forecourt south of A in the world frame, each piece on the terrain: bike rows along the
    // face, two lamps, a hedge at the road and (detail ≥ 1) a few people (photo; positions ±3 m).
    const root=new T.Group();root.add(g);
    const cx=anchor.center.x,cz=anchor.center.z,fc=[];
    for(const [x0,x1] of [[-38,-6],[-2,24]])bikeRow(fc,ctx,[cx+x0,cz+48.5],[cx+x1,cz+48.5],[0,1],detail,x0|0);
    for(const x of [-32,8])for(const q of lampPost({x:cx+x,y:ctx.ground(cx+x,cz+54),z:cz+54,h:4.5,detail}))fc.push(q);
    hedge(fc,ctx,[cx-45,cz+56.5],[cx+28,cz+56.5],.7,.7);
    if(detail>0)[[-20,52,.4],[-18.6,53,2.5],[4,51,1.2],[14,53.5,3.6]].forEach(([x,z,ry],k)=>person(fc,ctx,cx+x,cz+z,ry,k));
    root.add(ctx.merge(fc,ctx.material({snow:.6,flat:true})));
    return root;
  }
};
