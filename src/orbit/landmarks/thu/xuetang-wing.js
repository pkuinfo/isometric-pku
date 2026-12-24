import * as T from 'three';
import {box,part} from '../lib/geometry.js';
import {walls,cap,rect,bayTexture} from '../lib/massing.js';
import {flatRoof,roofMaterial} from '../lib/roof.js';

// 蒙民伟音乐厅 and 校史馆: the L-shaped wing north-west of 新清华学堂 (reviewer round 4, Y3 a). Both
// stand in the drum's own frame (thu/new-xuetang.js: origin = the drum's catalog origin, turned 3°;
// x east, z south), on the same stone terrace 1.9 m above the road, in the same terracotta.
// Plans: OSM ways 226671400 and 226671389, which are axis-parallel in that frame.
//
// 蒙民伟音乐厅 — south front (a frontal view, bjd.com.cn oblique, Commons 2019 from the
// south-west; the front is 33.7 m wide, which sets the scale of the front view at 14.9 px/m, and
// that gives 13.5 m from terrace to parapet = the catalog's 15.4 m less the terrace):
//   15 glazed inverted triangles 1.15 m wide between 9.0 and 10.9 m above the terrace, 1.82 m
//   apart, the first 5.0 m from the west corner; under each a recess of the triangle's width that
//   tapers to a point 3.2 m above the terrace, its west side in shade; 12 dark openings 2.55 m
//   high under triangles 1-3, 5-7, 9-11 and 13-15; the name in gold, vertical, 3.3 m from the
//   west corner between 4.0 and 8.5 m.
//   A taller block stands behind the front and reaches 5 m further west (OSM's west step): in the
//   Commons photo its corner is 1.22 x the front's height at the same distance (18.6 m), and in
//   the Esri 2026-01 aerial its shadow on the roof north of it is 8 m long where the 5.8 m
//   pylons throw 14 m (3.3 m above the 15.4 m roof), so 18.6 m; its east and north limits are
//   read off the aerial (± 2 m). A dark glazed strip runs up its south face beside the front.
//   A podium at terrace level, 3.2 m deep, carries on west of the stairs along the front (Commons
//   photo, aerial). Not built: the glass balustrade on it, the stepped parapet and the five
//   tapering recesses of the tall block's west face (one oblique photo, positions not measurable).
// 校史馆 — court front (museum front view at 22 px/m from the eight risers, Commons 2021): from the
// hall's east wall a 6.4 m louvred block, a 6.5 m glazed bay set back 1.5 m with a gold arch
// 4.4 m wide and 10 m high standing on eight risers (1.2 m), then louvres on to the drum;
//   louvres = terracotta bars over dark glazing from 6.7 to 13.5 m above the court, a plain fascia
//   above with the name in gold over the bay; east of the bay three glazed openings 7 m wide from
//   1.7 to 5.25 m. Five roof lights in a row (aerial, site plan bjd.com.cn; ≈ 1.4 m high from
//   their shadows). Not built: the ramp and rails beside the steps, the calligrapher's signature.
// Every other face is plain cladding: no photo shows it.
const BRICK='#97523d',SHADE='#5e3022',COPING='#9c5440',GOLD='#c9a44a',PAVING=0x7c7872,STEP=0x74706a;
const OX=1656.569,OZ=-926.133,TURN=3*Math.PI/180,TH=1.9;
const KAI='"KaiTi","STKaiti","AR PL UKai CN","Noto Serif CJK SC","Noto Sans CJK SC",serif';

// Terracotta planks as on the drum: 0.6 m courses of 1.5 m panels with a slight tint jitter,
// painted in metres (y up) over a rectangle; courses count from the ground so joints line up.
function clad(c,x0,y0,w,h,seed=7){
  c.fillStyle=BRICK;c.fillRect(x0,y0,w,h);
  let s=seed;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  const j0=Math.floor(y0/.6),j1=Math.ceil((y0+h)/.6);
  for(let j=j0;j<j1;j++){
    const ya=Math.max(y0,j*.6),yb=Math.min(y0+h,(j+1)*.6);
    for(let x=x0-(j%2?.75:0);x<x0+w;x+=1.5){
      c.fillStyle=`rgba(${r()>.5?255:0},${r()>.5?200:0},${r()>.5?160:0},${(.01+r()*.02).toFixed(3)})`;
      const xa=Math.max(x0,x),xb=Math.min(x0+w,x+1.5);if(xb>xa)c.fillRect(xa,ya,xb-xa,yb-ya);
    }
    c.fillStyle='rgba(0,0,0,.09)';c.fillRect(x0,ya,w,.03);
  }
}
const poly=(c,pts,fill)=>{c.fillStyle=fill;c.beginPath();c.moveTo(...pts[0]);for(const p of pts.slice(1))c.lineTo(...p);c.closePath();c.fill();};
// Upright characters on a y-up canvas: the context is flipped back for each glyph, so the
// lettering reads left to right / top to bottom from outside the wall.
function letters(c,text,x,y,size,vertical){
  [...text].forEach((ch,i)=>{
    c.save();c.translate(vertical?x:x+(i+.5)*size,vertical?y-(i+.5)*size:y);c.scale(size/64,-size/64);
    c.font='bold 54px '+KAI;c.textAlign='center';c.textBaseline='middle';
    c.fillStyle='rgba(40,14,6,.55)';c.fillText(ch,2.5,3);c.fillStyle='#d9b65c';c.fillText(ch,0,0);
    c.restore();
  });
}
function glazing(c,x,y,w,h,cols,rows){
  const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#232b2c');g.addColorStop(.55,'#33403f');g.addColorStop(1,'#5d6c6a');
  c.fillStyle=g;c.fillRect(x,y,w,h);c.fillStyle='#191d1e';
  for(let i=0;i<=cols;i++)c.fillRect(x+w*i/cols-.04,y,.08,h);
  for(let j=0;j<=rows;j++)c.fillRect(x,y+h*j/rows-.04,w,.08);
}
// One painted wall: a metre-scaled canvas (y up from the ground) and quads cut from it. a → b runs
// left to right as seen from outside, so the canvas is never mirrored.
function sheet(ctx,wm,hm,draw){
  const W=1536,H=Math.round(W*hm/wm);
  const map=ctx.canvas(W,H,(c,w,h)=>{c.scale(w/wm,h/hm);draw(c);});
  map.wrapS=map.wrapT=T.ClampToEdgeWrapping;
  const parts=[];
  const quad=(a,b,u0,u1,y0,y1)=>{
    const g=new T.BufferGeometry(),n=[-(b[1]-a[1]),0,b[0]-a[0]],l=Math.hypot(n[0],n[2]);
    g.setAttribute('position',new T.Float32BufferAttribute([a[0],y0,a[1], b[0],y0,b[1], b[0],y1,b[1], a[0],y0,a[1], b[0],y1,b[1], a[0],y1,a[1]],3));
    g.setAttribute('normal',new T.Float32BufferAttribute(Array(6).fill([n[0]/l,0,n[2]/l]).flat(),3));
    g.setAttribute('uv',new T.Float32BufferAttribute([u0/wm,y0/hm, u1/wm,y0/hm, u1/wm,y1/hm, u0/wm,y0/hm, u1/wm,y1/hm, u0/wm,y1/hm],2));
    parts.push(part(g,0xffffff));
  };
  return {map,parts,quad};
}
const tile=ctx=>bayTexture(ctx,{bay:3,storey:1.2,px:ctx.detail>1?40:24,draw(c,bw,bh){clad(c,0,0,bw,bh);}});
const place=(group,anchor)=>{group.position.set(OX,anchor.ground,OZ);group.rotation.y=TURN;return group;};
const roofs=(ctx,decks,plain,pts,y,opts={})=>{const r=flatRoof(ctx,pts,y,{parapet:.5,coping:COPING,heads:0,rows:0,tank:false,...opts});decks.push(...r.deck);plain.push(...r.plain);};

// 蒙民伟音乐厅. FRONT = the front and the low roofs round the tall block (15.4 m), TALL = the block.
const HX0=-100.7,HX1=-67,HZ0=-53.4,HZ1=-16.8,HH=15.4,TALLH=18.6,TX0=-105.7,TX1=-72,TZ0=-42.5,TZ1=-24.1;
const FRONT=[[HX0,HZ1],[HX1,HZ1],[HX1,HZ0],[HX0,HZ0],[HX0,TZ0],[TX1,TZ0],[TX1,TZ1],[HX0,TZ1]];
const TALL=rect(TX0,TZ0,TX1,TZ1);
export const MUSIC={
  id:'thu-music-hall',campus:'thu',replaces:['way/226671400'],
  build(ctx){
    const {anchor}=ctx,group=new T.Group(),wall=[],plain=[],decks=[];
    // Edge 0 is the painted south front; edges 4-6 lie against the tall block.
    wall.push(walls(FRONT,0,HH,{bay:3,storey:1.2,skip:i=>i===0||(i>=4&&i<=6)}),walls(TALL,0,TALLH,{bay:3,storey:1.2}));
    roofs(ctx,decks,plain,FRONT,HH);roofs(ctx,decks,plain,TALL,TALLH);
    const W=HX1-HX0,front=sheet(ctx,W,HH,c=>{
      clad(c,0,0,W,HH,11);
      for(let i=0;i<15;i++){
        const x=5.02+i*1.817,hw=.575,top=TH+10.9,tip=TH+9.0,foot=TH+3.2;
        poly(c,[[x-hw,top],[x+hw,top],[x,foot]],'#874734');                       // recess, lit side
        poly(c,[[x-hw,top],[x+.08,top],[x,foot]],SHADE);                           // its west side in shade
        const g=c.createLinearGradient(0,tip,0,top);g.addColorStop(0,'#2a3433');g.addColorStop(1,'#8b9a97');
        poly(c,[[x-hw,top],[x+hw,top],[x,tip]],'#1f2526');
        poly(c,[[x-hw+.1,top-.06],[x+hw-.1,top-.06],[x,tip+.14]],g);
        c.fillStyle='#1f2526';c.fillRect(x-hw+.3,top-.95,2*hw-.6,.05);             // the glazing bar
        if(i%4!==3){c.fillStyle='#3a1f17';c.fillRect(x-hw,TH,2*hw,2.55);c.fillStyle='#222829';c.fillRect(x-hw+.1,TH,2*hw-.2,2.45);}
      }
      letters(c,'蒙民伟音乐厅',3.3,TH+8.5,.75,true);
    });
    front.quad([HX0,HZ1],[HX1,HZ1],0,W,0,HH);
    plain.push(box(1.1,12.5,.1,0x303233,HX0-.65,4,TZ1+.03));                       // glazed strip on the tall block (a neutral dark: a bluish one is lit at night by the material, and no night photo shows it lit)
    plain.push(box(-87-HX0,TH-.06,3.2,BRICK,(HX0-87)/2,0,HZ1+1.6),box(-87-HX0,.06,3.2,PAVING,(HX0-87)/2,TH-.06,HZ1+1.6));   // podium west of the stairs
    const m=ctx.material({map:tile(ctx),snow:.4,flat:true});
    group.add(ctx.merge(wall,m),ctx.merge(front.parts,ctx.material({map:front.map,snow:.4,flat:true})),
      ctx.merge(plain,ctx.material({snow:.8,flat:true})),ctx.merge(decks,roofMaterial(ctx)));
    return place(group,anchor);
  }
};

// 校史馆. The court front runs from the hall's east wall (x = MX0) to the drum; the bay is a notch.
const MX0=-67.1,MX1=42,MZ0=-58.7,MZ1=-37.3,MH=17.5,BX0=-60.7,BX1=-54.2,BZ=MZ1-1.5,EAST=-19;
const HALL=[[MX0,MZ1],[BX0,MZ1],[BX0,BZ],[BX1,BZ],[BX1,MZ1],[MX1,MZ1],[MX1,MZ0],[MX0,MZ0]];
export const MUSEUM={
  id:'thu-history-museum',campus:'thu',replaces:['way/226671389'],
  build(ctx){
    const {anchor}=ctx,group=new T.Group(),wall=[],plain=[],decks=[];
    // Painted: edge 0 (west block), 2 (the bay's glass) and the west 35 m of edge 4; the rest of
    // edge 4 is inside the drum and the stage block.
    wall.push(walls(HALL,0,MH,{bay:3,storey:1.2,skip:i=>i===0||i===2||i===4}));
    const lights=[-44.2,-28.2,-12.2,3.8,19.8].map(x=>[x-3.75,-50.5,x+3.75,-42.5]);
    roofs(ctx,decks,plain,rect(MX0,MZ0,MX1,MZ1),MH,{parapet:.6,avoid:lights});
    for(const [x0,z0,x1,z1] of lights)plain.push(box(x1-x0,1.4,z1-z0,0xb8b2a6,(x0+x1)/2,MH,(z0+z1)/2),box(x1-x0-1.4,.08,z1-z0-1.4,0x5c5f5f,(x0+x1)/2,MH+1.4,(z0+z1)/2));
    const W=EAST-MX0,C=TH,top=C+13.5,b0=BX0-MX0,b1=BX1-MX0,front=sheet(ctx,W,MH,c=>{
      clad(c,0,0,W,MH,5);
      const louvres=(x,w)=>{c.fillStyle='#262b2c';c.fillRect(x,C+6.7,w,6.8);c.fillStyle='#8f4d39';for(let k=0;k<18;k++)c.fillRect(x,C+6.7+k*.378+.09,w,.2);
        c.fillStyle='rgba(255,220,200,.10)';for(let k=0;k<18;k++)c.fillRect(x,C+6.7+k*.378+.25,w,.04);};
      louvres(0,b0);louvres(b1,W-b1);
      glazing(c,b0,0,b1-b0,top,6,11);                                              // the bay's glass wall
      for(let k=0;k<4;k++){c.fillStyle='#14181a';c.fillRect((b0+b1)/2-1.7+k*.85,C+1.2,.85,2.6);c.fillStyle='#3a4648';c.fillRect((b0+b1)/2-1.7+k*.85+.08,C+1.28,.69,2.44);}
      for(const x of [b1+1.4,b1+9.4,b1+17.1]){c.fillStyle=SHADE;c.fillRect(x-.08,C+1.62,7.06,3.71);glazing(c,x,C+1.7,6.9,3.55,6,3);}
      letters(c,'清華大學校史館',(b0+b1)/2-3.5*.76,C+14.6,.76,false);
    });
    front.quad([MX0,MZ1],[BX0,MZ1],0,b0,0,MH);
    front.quad([BX0,BZ],[BX1,BZ],b0,b1,0,top);
    front.quad([BX0,MZ1],[BX1,MZ1],b0,b1,top,MH);                                  // fascia over the bay
    front.quad([BX1,MZ1],[EAST,MZ1],b1,W,0,MH);
    plain.push(cap(rect(BX0,BZ,BX1,MZ1),top,BRICK,true));                           // soffit of the fascia
    // The gold arch on the door sill, 0.35 m clear of the glass.
    {
      const s=new T.Shape(),R=2.2,legs=10-R;
      s.moveTo(-R,0);s.lineTo(-R,legs);s.absarc(0,legs,R,Math.PI,0,true);s.lineTo(R,0);s.lineTo(R-.55,0);s.lineTo(R-.55,legs);s.absarc(0,legs,R-.55,0,Math.PI,false);s.lineTo(-R+.55,0);s.lineTo(-R,0);
      const g=new T.ExtrudeGeometry(s,{depth:.6,bevelEnabled:false,curveSegments:ctx.detail?14:8});g.translate((BX0+BX1)/2,C+1.2,BZ+.35);
      plain.push(part(g,GOLD));
    }
    // The eight risers to the door (the court's paving is part of thu/xuetang-plaza.js).
    plain.push(box(BX1-BX0,1.2,MZ1-BZ,STEP,(BX0+BX1)/2,C,(BZ+MZ1)/2));
    for(let i=0;i<7;i++)plain.push(box(9.4,1.05-i*.15,.32,STEP,(BX0+BX1)/2,C,MZ1+(i+.5)*.32));
    group.add(ctx.merge(wall,ctx.material({map:tile(ctx),snow:.4,flat:true})),ctx.merge(front.parts,ctx.material({map:front.map,snow:.4,flat:true})),
      ctx.merge(plain,ctx.material({snow:.8,flat:true})),ctx.merge(decks,roofMaterial(ctx)));
    return place(group,anchor);
  }
};
