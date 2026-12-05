import {wall,box,lathe,part,pose,masonryTexture,planarUV} from '../lib/classical.js';
import {lion} from '../lib/timber.js';

// 西校门 (1933 campus gate, the main gate on 中关村北大街): stepped Art-Deco portal in grey-beige
// granite, a tall central arch (≈ 6 × 9 m) with incised vertical grooves, lower stepped wings with
// a pedestrian opening each, gold "清华大学" across the attic and a flagpole on top. The voxel
// footprint only holds the 4 × 11 m centre; the wings are added from photos (estimates ±15 %).
// Photos (West_gate_of_Tsinghua_University_(May_2017).jpg): one warm grey-beige granite throughout,
// gold calligraphic 清華大学 (traditional 華, simplified 学, as carved),
// laid in large ashlar blocks; the square-headed opening has jambs that step back twice.
// Colours sampled from that photo in sun: pale granite #C4B7A4–#CCBFAA. The west front is in shade
// all morning; landmark materials used to get no ground bounce (fill 0, the foliage response), so
// at 10:00 the shaded stone rendered #605a4e (critique 5). Photos keep shaded granite near
// #C7BBA6 — the pale paving and the sunlit wings bounce light back — hence `fill:.7` here (the
// voxel buildings use .3). Bright gilt cursive characters span ≈ 55 % of
// the attic; a white flagpole ≈ 5.5 m with a red flag stands on the attic; a pair of stone lions
// sits before the wing walls; the wing passages are low (≈ 1.8 × 3 m) — all estimated from the
// 2011 and 2017 photos (the 6 m opening width as scale).
const GRANITE=0xc0b7a9;

export default {
  id:'thu-west-gate',campus:'thu',replaces:['way/1369111543'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group(),stone=[],trim=[];
    const G=detail?0xffffff:GRANITE;                 // detail ≥ 1: colour comes from the ashlar map
    const W=11.2,D=4,H=10.2;
    stone.push(wall({w:W,h:H,d:D,color:G,openings:[{x:0,w:5.8,h:8.0,round:false}]}));
    // Stepped attic: three tiers narrowing upward, with the groove ornament on the front.
    stone.push(box(W-1.2,.9,D-.4,G,0,H,0),box(W-3.2,.8,D-.9,G,0,H+.9,0),box(3.2,.7,D-1.4,G,0,H+1.7,0));
    // Jambs stepping back twice into the opening, and a stepped lintel, on both faces.
    for(const face of [-1,1])for(const [i,inset] of [[0,.35],[1,.7]]){
      for(const sx of [-1,1])stone.push(box(.35,8.0-i*.35,.5,G,sx*(2.9-.175-i*.35),0,face*(D/2-.25-i*.5)));
      stone.push(box(5.8-i*.7,.35,.5,G,0,8.0-.35-i*.35,face*(D/2-.25-i*.5)));
    }
    // Shallow pilaster strips framing the opening (the photos' vertical set-backs).
    for(const face of [-1,1])for(const sx of [-1,1])stone.push(box(1.2,H-.4,.16,G,sx*(W/2-1.2),0,face*(D/2+.08)));
    // Wings: lower, stepped down twice, each with a 2.2 m pedestrian opening.
    for(const s of [-1,1]){
      const x=s*(W/2+3.2);
      stone.push(wall({w:6.4,h:7.0,d:2.6,x,color:G,openings:[{x:-s*.6,w:1.8,h:3.0,round:false}]}));
      stone.push(box(6.0,.5,2.2,G,x,7.0,0),box(3.0,.5,2.0,G,x-s*1.5,7.5,0));
      stone.push(box(2.4,4.4,1.8,G,s*(W/2+7.4),0,0),box(2.0,.4,1.6,G,s*(W/2+7.4),4.4,0));
    }
    // Flagpole and flag (the flag drawn flying along the facade so it reads from the street).
    trim.push(lathe([[.07,0],[.05,5.5],[.1,5.6],[0,5.75]],detail?0xeeeeea:0xd8d8d8,0,H+2.4,0,detail>1?8:5));
    const flag=new T.PlaneGeometry(1.9,1.27,detail>1?3:1,1);flag.translate(.97,0,0);
    if(detail>1){const q=flag.attributes.position;for(let i=0;i<q.count;i++)q.setZ(i,Math.sin(q.getX(i)*2.6)*.12);flag.computeVertexNormals();}
    trim.push(part(flag,0xb81812,pose(0,H+2.4+5.5-.66,0)));
    // Stone lions before the wing walls, facing the street.
    for(const s of [-1,1])for(const q of lion(s*(W/2+5.6),0,2.3,0,detail,.95,'#b3a999',s>0))trim.push(q);
    if(detail){
      const map=masonryTexture(ctx,{size:256,pitch:3.0,brick:[1.5,.75],joint:.035,mortar:'#aea496',colors:['#bfb6a8','#bbb2a4','#c3baac','#b8afa1']});
      const mesh=ctx.merge(stone,ctx.material({map,snow:.7,fill:.7,side:T.DoubleSide}));planarUV(mesh.geometry,3.0);group.add(mesh);
    }else group.add(ctx.merge(stone,ctx.material({snow:.7,fill:.7,side:T.DoubleSide})));
    group.add(ctx.merge(trim,ctx.material({side:T.DoubleSide})));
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
    for(const face of [-1,1]){const g=new T.PlaneGeometry(6.0,1.5);if(face<0)g.rotateY(Math.PI);signs.push(part(g,0xffffff,pose(0,H-.5,face*(D/2+.04))));}
    if(detail)group.add(ctx.merge(signs,ctx.material({map:sign,alphaTest:.45,snow:0})));
    group.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    group.rotation.y=-Math.PI/2;                    // facade runs north–south, front faces west
    return group;
  }
};
