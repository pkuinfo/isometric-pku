import {wall,box,lathe,part,pose,masonryTexture,planarUV,gableRoof,moulding} from '../lib/classical.js';
import {rect} from '../lib/massing.js';
import {sphere,cylinder} from '../lib/geometry.js';
import {lion} from '../lib/timber.js';

// 西校门 (1933 campus gate, the main gate on 中关村北大街): a stepped Art-Deco portal in grey-beige
// granite ashlar. Measured on West_gate_of_Tsinghua_University_(May_2017).jpg (frontal, the 6 m
// opening as scale, ±8 %) and West_school_gate…2011042203.jpg (CC0): the centre is one mass whose
// silhouette steps in twice towards the top — 14.2 m wide to 10.0 m, 12.6 m to 11.0 m, 9.6 m to
// 13.0 m — with a square-headed 6 × 9 m opening whose jambs step inward twice under the lintel.
// Each wing is a lower stepped block (3.0 m × 9.2 m with a 1.7 × 5 m pedestrian passage and a
// sunk vertical groove above it), a 2.4 m × 7.8 m outer block and a 1 m × 4.6 m stub; beyond
// the stubs the campus wall runs on, with the guard room (grey tiled roof) on the north side and
// a sentry booth on the south. Gold cursive "清華大学" (traditional 華, simplified 学, as carved)
// spans the attic; a white flagpole with a red flag stands on top; a pair of pale stone lions on
// 须弥座 plinths sits before the stubs; two white stone urns with red flowers flank the opening and
// (festive red lanterns, 2011 only, are not modelled). The voxel footprint only holds
// the 4 × 11 m centre. Ashlar: ≈ 2 × 0.9 m blocks with fine, barely darker joints — the 2011
// close-up shows the joints as hairlines, not a brick grid. Sunlit granite ≈ #C4B8A3, shaded
// ≈ #A9A397; block tones vary only ±2–3 % (2017 photo: a few blocks warmer, most even) (the pale paving and the sunlit wings bounce light back, hence `fill:.7`).
const GRANITE=0xb5afa3,DARK=0x9a9387,LION='#cfcac0';

export default {
  id:'thu-west-gate',campus:'thu',replaces:['way/1369111543'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group(),stone=[],trim=[],cut=[];
    const G=detail?0xffffff:GRANITE;                 // detail ≥ 1: colour comes from the ashlar map
    const W0=14.2,H0=10.0,W1=12.6,H1=11.0,W2=9.6,H2=13.0,D=4.0;
    const OW=6.0,OH=9.0;
    // Centre: three nested slabs, each projecting 0.1 m beyond the one below so the set-backs
    // read as clean vertical lines; the opening is cut through all three.
    for(const [w,h,d] of [[W0,H0,D],[W1,H1,D+.2],[W2,H2,D+.4]])
      stone.push(wall({w,h,d,color:G,openings:[{x:0,w:OW,h:OH,round:false}]}));
    // Round 42 (critique 41: "voxel stair-step silhouette"): the steps are real (2017 photo), but
    // their up-facing tops carried the ashlar grid and lit ≈ 1.5× brighter than the walls, so every
    // set-back flashed as a white block edge. Each top now gets a plain, slightly projecting coping
    // (the photo shows a thin flush cap line), toned down so lit tops match the sunlit face.
    // Round 57: the plain .2 m coping boxes still read as stacked voxel plates from the search
    // view (25° down, every 4 m-deep top lit flat). Each top is now a moulded coping swept round
    // its block — a thin drip fillet, a rounded nosing and a top that falls 3 cm to the edges
    // (weathered stone, 2011 close-up) — so every step ends in a soft highlight line, not a box edge.
    const COPE=0x9d978b,cope=[];
    const coping=(w,d,h,x=0)=>cope.push(...moulding(rect(x-w/2,-d/2,x+w/2,d/2),[[0,h-.02],[.07,h],[.07,h+.1],[.06,h+.13,1],[.03,h+.16,1],[-.04,h+.18],[-.3,h+.2]],COPE));
    for(const [w,h,d] of [[W0,H0,D],[W1,H1,D+.2],[W2,H2,D+.4]])coping(w,d,h);
    for(const s of [-1,1])coping(3.0,2.8,9.2,s*(W0/2+1.5)),coping(2.4,2.4,7.8,s*(W0/2+4.2)),coping(1.0,1.8,4.6,s*(W0/2+5.9));
    // Jambs stepping inward twice under the lintel, on both faces.
    for(const face of [-1,1])for(const sx of [-1,1]){
      stone.push(box(.4,1.1,D+.4,G,sx*(OW/2-.2),OH-1.1,0));
      stone.push(box(.5,.5,D+.4,G,sx*(OW/2-.45),OH-.5,0));
    }
    // Incised vertical grooves on the pilaster strips (2011 photo): two per strip, both faces.
    if(detail)for(const face of [-1,1])for(const sx of [-1,1])for(const k of [0,1])
      cut.push(box(.08,H1-1.6,.03,DARK,sx*(W2/2+.5+k*.55),.9,face*(D/2+.1+.005)));
    // Wings: inner block with the passage and a sunk groove, outer block, stub.
    for(const s of [-1,1]){
      const xi=s*(W0/2+1.5),xo=s*(W0/2+3.0+1.2),xs=s*(W0/2+5.4+.5);
      stone.push(wall({w:3.0,h:9.2,d:2.8,x:xi,color:G,openings:[{x:0,w:1.7,h:5.0,round:false}]}));
      if(detail)for(const face of [-1,1])cut.push(box(.5,2.6,.03,DARK,xi,5.6,face*(1.4+.005)));
      stone.push(box(2.4,7.8,2.4,G,xo,0,0));
      stone.push(box(1.0,4.6,1.8,G,xs,0,0));
      // Campus wall running on from the stub (grey ashlar, coping), 2.2 m high.
      stone.push(box(14,2.2,.5,G,s*(W0/2+5.9+7),0,-.8));
      trim.push(box(14.2,.18,.7,0xb8b2a6,s*(W0/2+5.9+7),2.2,-.8));
    }
    // Guard room north of the gate behind the wall (white-grey walls, grey tiled gable roof) and
    // the sentry booth south, in front of the wall — both sized from the 2017 photo (±20 %).
    const gx=-(W0/2+5.9+5.5);
    trim.push(box(5.2,3.0,4.2,0xd9d5cc,gx,0,-3.6));
    trim.push(...[gableRoof({w:5.8,d:4.9,rise:1.1,x:gx,y:3.0,z:-3.6,color:0x6c6b69,thick:.14,overhang:.35})].flat());
    trim.push(box(1.0,1.3,.06,0x3a4a5a,gx+1.2,1.0,-1.47));   // window on the street face
    const bx=W0/2+5.9+2.2;
    trim.push(box(1.8,2.5,1.8,0xe4e1da,bx,0,1.4),box(2.2,.16,2.2,0x5a5e62,bx,2.5,1.4),box(1.0,1.2,.04,0x3a4a5a,bx,1.0,2.32));
    // Flagpole and flag (the flag drawn flying along the facade so it reads from the street).
    trim.push(lathe([[.07,0],[.05,5.5],[.1,5.6],[0,5.75]],detail?0xeeeeea:0xd8d8d8,0,H2,0,detail>1?8:5));
    const flag=new T.PlaneGeometry(1.9,1.27,detail>1?3:1,1);flag.translate(.97,0,0);
    if(detail>1){const q=flag.attributes.position;for(let i=0;i<q.count;i++)q.setZ(i,Math.sin(q.getX(i)*2.6)*.12);flag.computeVertexNormals();}
    trim.push(part(flag,0xb81812,pose(0,H2+5.5-.66,0)));
    // Stone lions before the stubs, facing the street.
    for(const s of [-1,1])for(const q of lion(s*(W0/2+5.9+.9),0,2.0,0,detail,1.0,LION,s>0))trim.push(q);
    if(detail){
      // White stone urns with red flowers flanking the opening. Round 34 (critique 32): the red
        // lanterns are gone — they hang only for festivals (the April 2011 centenary photo, with its
        // 热烈 banner); the May 2017 photo shows the opening clear.
      for(const s of [-1,1]){
        const ux=s*4.6,uz=D/2+1.6;
        trim.push(lathe([[.5,0],[.5,.12],[.32,.2],[.3,.55],[.62,.85],[.7,.95],[.62,1.0]],0xe6e2d8,ux,0,uz,detail>1?14:9));
        // Flowers: a green mound with a red crown, so the urns don't read as red bowls.
        trim.push(sphere(.66,0x3f6534,ux,1.02,uz,detail>1?10:7,6,1,.5,1),sphere(.5,0xc8262a,ux,1.2,uz,detail>1?10:7,5,1,.42,1));
      }
    }
    if(detail){
      // Tones within ±2.5 % and a slightly darker hairline joint: the 2017/2011 photos read as one
      // even warm-grey mass with drawn joints, not a patchwork of light and dark blocks.
      const map=masonryTexture(ctx,{size:detail>1?512:256,pitch:8.0,brick:[2.0,.9],joint:.03,mortar:'#9c968b',colors:['#b6b0a4','#b2aca0','#b9b3a7','#b4aea2']});
      const mesh=ctx.merge(stone,ctx.material({map,snow:.7,fill:.7,side:T.DoubleSide}));planarUV(mesh.geometry,8.0);group.add(mesh);
    }else group.add(ctx.merge(stone,ctx.material({snow:.7,fill:.7,side:T.DoubleSide})));
    group.add(ctx.merge(trim.concat(cut),ctx.material({side:T.DoubleSide,fill:.5})));
    group.add(ctx.merge(cope,ctx.material({snow:.9,fill:.7})));
    // Gilt characters on the attic: cut-out letters (alpha), a calligraphic face where the device has
    // one, with a thin dark relief edge so they stay readable against the pale stone.
    const sign=ctx.canvas(512,128,(c,w,h)=>{
      c.clearRect(0,0,w,h);
      const chars=[...'清華大学'],cell=w*.84/chars.length;
      c.font=`bold ${h*.82}px "KaiTi","STKaiti","Kaiti SC","AR PL UKai CN","Noto Serif CJK SC","Songti SC",serif`;
      c.textAlign='center';c.textBaseline='middle';
      chars.forEach((ch,i)=>{
        const x=w/2+(i-(chars.length-1)/2)*cell,y=h*.53;
        c.fillStyle='rgba(70,50,15,.9)';c.fillText(ch,x+3,y+3);
        const g=c.createLinearGradient(0,y-h*.4,0,y+h*.4);g.addColorStop(0,'#f4d982');g.addColorStop(.5,'#d9b04a');g.addColorStop(1,'#b98d2c');
        c.fillStyle=g;c.fillText(ch,x,y);
      });
    });
    sign.flipY=true;sign.needsUpdate=true;
    const signs=[];
    for(const face of [-1,1]){const g=new T.PlaneGeometry(5.4,1.35);if(face<0)g.rotateY(Math.PI);signs.push(part(g,0xffffff,pose(0,H1-.1,face*((D+.4)/2+.04))));}
    if(detail)group.add(ctx.merge(signs,ctx.material({map:sign,alphaTest:.45,snow:0})));
    // Name plate (round 36, critique 35; thu_westgate_ref.jpg): a small yellow plate on the street
    // face of the centre's left (north) pier, ≈ 1.1 × 0.85 m with its centre ≈ 2 m up, about 5.9 m
    // north of the axis (measured against the 6 m opening, ±15 %): 清华园 over 西门 with a line of
    // small print under them, dark characters on yellow.
    if(detail){
      const plateMap=ctx.canvas(128,96,(c,w,h)=>{
        c.fillStyle='#d9ad3c';c.fillRect(0,0,w,h);c.strokeStyle='#9c7a26';c.lineWidth=4;c.strokeRect(2,2,w-4,h-4);
        c.fillStyle='#2a2118';c.textAlign='center';c.textBaseline='middle';
        c.font='bold 26px "Noto Serif CJK SC","Songti SC",serif';c.fillText('清华园',w/2,h*.28);
        c.font='bold 22px "Noto Serif CJK SC","Songti SC",serif';c.fillText('西门',w/2,h*.58);
        c.fillStyle='rgba(42,33,24,.75)';c.fillRect(w*.2,h*.78,w*.6,3);c.fillRect(w*.28,h*.86,w*.44,2);
      });
      // Own flipY=false canvas: flip v so canvas row 0 is the plate's top (it read upside down).
      const pg=new T.PlaneGeometry(1.1,.85);{const t=pg.attributes.uv;for(let i=0;i<t.count;i++)t.setY(i,1-t.getY(i));}
      group.add(ctx.merge([part(pg,0xffffff,pose(-5.9,2.0,(D+.2)/2+.06))],ctx.material({map:plateMap,snow:0,fill:.6})));
      group.add(ctx.merge([box(1.16,.91,.05,0x8c6d22,-5.9,2.0-.455,(D+.2)/2+.03)],ctx.material({fill:.5})));
    }
    group.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    group.rotation.y=-Math.PI/2;                    // facade runs north–south, front faces west
    return group;
  }
};
