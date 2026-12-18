// 北京大学图书馆东楼 (1998, rebuilt 2020): the east façade facing the 东门 plaza. Partial rebuild — the
// voxel model (relation/3249649, all wings) stays; its plain hip roof and brown entrance canopy are cut
// out and replaced by: a Tang-style grey 庑殿 roof with deep eaves, a heavy ridge and two curled 鸱吻,
// the recessed attic loggia under it (white posts and 人字拱, the gold-on-dark "北京大学图书馆" plaque),
// and the dark segmental-arched canopy over the three entrance doors.
// Evidence: $S/refs/pku-lib/west_wing_front.jpg, plaque_eave.jpg (photos of the east wing front) and
// $S/research/pku-landmarks.md §5 / D. Roof footprint, eave (≈ 25 m) and ridge (≈ 31.5 m) heights,
// attic and canopy extents are measured from the voxel model itself; the 15-bay attic rhythm and the
// 3.0 m 鸱吻 are photo estimates.
import {atlas,plaque,barrelTiles,eaveTiles,GOLD} from '../lib/paint.js';
import {box,surface,loft,v3,part,pose} from '../lib/geometry.js';
import {dome} from '../lib/classical.js';
import {roof,chiwei} from '../lib/timber.js';
import {tiles as wallTiles} from '../lib/facade.js';
import {metres,brickWall,pane} from '../lib/campus.js';

const CX=15.65,CZ=152.5;   // world centre of the roof's eave rectangle (x -4…35.3, z 120.3…184.7)

// East-block stone fronts. The voxel walls are near-white with sky-blue glass; the photos
// ($S/refs/pku-lib/west_wing_front.jpg, east_wing.jpg) show grey granite cladding, dark grey
// spandrel panels and dark-framed windows. Cladding panels stand just proud of the voxel walls
// (local frame, see build): the two side blocks (front at world x 37.0, z 117.9…137.5 and
// 167.6…187.9, 20.5 m high) and the centre recessed 8 m between them (world x 29.2, 20.4 m to the
// attic loggia). Window counts from the photos: side blocks ground + 3 storeys (≈ 5 m) of
// narrow · wide · narrow windows between broad piers; the centre has 4 storeys (≈ 3.7 m) over the
// entrance: three wide bays of many-light windows over grey spandrels, flanked by recessed
// balcony bays with dark railings. Side returns (not photographed head-on) repeat a wide bay.
const STONE=[143,144,141],PLINTH=[131,132,129],SPANDREL='#5f6366',FRAME='#24282b';
const LIT='rgba(46,56,62,.82)',DIM='rgba(36,44,50,.92)';
const SIDE_H=20.5,MID_H=20.4,GF=5.0;            // side-block height, centre height (to the loggia), ground floor
const ashlar=(c,x,y,w,h,s=3,base=STONE,course=.62)=>brickWall(c,x,y,w,h,{base,jitter:4,course,unit:[1.0,1.5],joint:'rgba(70,72,72,.55)',s});
// Side-block wall elevation, x from 0 (one edge) to w, given window columns [[x0,width,lites],…].
function sideWall(cols,lit){
  return (c,w,h)=>{
    const y=v=>h-v;
    ashlar(c,0,0,w,h,3);
    ashlar(c,0,y(GF),w,GF,5,PLINTH,.5);                     // rusticated ground floor
    c.fillStyle='rgba(255,255,255,.10)';c.fillRect(0,y(GF)-.05,w,.22);   // plinth string course
    c.fillStyle='rgba(255,255,255,.08)';c.fillRect(0,0,w,.5);           // cornice band
    c.fillStyle='rgba(0,0,0,.16)';c.fillRect(0,.5,w,.1);
    let k=0;
    for(const [x0,cw,lites] of cols){
      // Ground floor: tall windows set into the rustication.
      pane(c,x0,y(4.3),cw,3.1,{cols:lites,rows:2,tint:lit[k++%lit.length]?LIT:DIM,frame:FRAME,bar:.09});
      for(let f=0;f<3;f++){
        const b=GF+f*5;
        c.fillStyle='rgba(225,226,222,.35)';c.fillRect(x0-.18,y(b+4.45),cw+.36,4.05);   // pale surround
        c.fillStyle=SPANDREL;c.fillRect(x0,y(b+1.55),cw,1.1);                           // spandrel panel
        c.fillStyle='rgba(255,255,255,.10)';c.fillRect(x0,y(b+1.55),cw,.08);
        pane(c,x0,y(b+4.3),cw,2.75,{cols:lites,rows:2,tint:lit[k++%lit.length]?LIT:DIM,frame:FRAME,bar:.09});
      }
    }
  };
}
// Centre elevation: balcony bay, three wide bays, balcony bay (photo), 30.1 m.
function centreWall(c,w,h){
  const y=v=>h-v;
  ashlar(c,0,0,w,h,7);
  ashlar(c,0,y(GF+.6),w,GF+.6,9,PLINTH,.5);
  const bal=3.0,pier=1.3,edge=(w-2*bal-4*pier-3*5.9)/2;
  const wide=[0,1,2].map(i=>edge+bal+pier+i*(5.9+pier));
  for(const [i,x0] of wide.entries()){
    for(let f=0;f<4;f++){
      const b=GF+.6+f*3.7;
      c.fillStyle=SPANDREL;c.fillRect(x0,y(b+1.05),5.9,1.05);
      c.fillStyle='rgba(20,22,24,.35)';for(let r=0;r<4;r++)c.fillRect(x0,y(b+1.0-r*.24),5.9,.05);   // ribbed spandrel
      pane(c,x0,y(b+3.65),5.9,2.6,{cols:6,rows:2,tint:(i+f)%3?LIT:DIM,frame:FRAME,bar:.09});
    }
  }
  for(const x0 of [edge,w-edge-bal]){
    c.fillStyle='#3a3e41';c.fillRect(x0,y(h-.3),bal,h-GF-.9);                   // deep balcony recess
    for(let f=0;f<4;f++){
      const b=GF+.6+f*3.7;
      pane(c,x0+.35,y(b+3.4),bal-.7,2.6,{cols:2,rows:1,tint:f%2?LIT:DIM,frame:FRAME,bar:.08});
      c.fillStyle='#8d8f8c';c.fillRect(x0,y(b+.12),bal,.18);                    // balcony slab edge
      c.fillStyle='rgba(28,30,32,.85)';c.fillRect(x0,y(b+1.15),bal,.07);         // railing top
      for(let r=x0+.15;r<x0+bal;r+=.22)c.fillRect(r,y(b+1.15),.04,1.0);
    }
  }
  // Ground floor either side of the entrance hall: two broad windows each.
  for(const x0 of [edge+.6,w-edge-6.2])pane(c,x0,y(4.3),5.6,3.1,{cols:5,rows:2,tint:LIT,frame:FRAME,bar:.09});
}
// Entrance hall front under the canopy: three glazed double doors between stone piers.
function entrance(c,w,h){
  const y=v=>h-v;
  ashlar(c,0,0,w,h,11,PLINTH,.5);
  c.fillStyle='#2c2f31';c.fillRect(0,0,w,.5);
  for(let i=0;i<3;i++){
    const x0=w/2-8.1+i*5.6;
    pane(c,x0,y(4.1),5.0,4.1,{cols:4,rows:3,tint:'rgba(44,46,44,.8)',frame:'#1f2224',bar:.1,sky:false});
  }
}

// One attic bay: white posts at both edges, a 人字拱 (inverted V) strut between, beam above, rail below.
function atticBay(c,w,h){
  c.fillStyle='#2e3134';c.fillRect(0,0,w,h);
  c.fillStyle='#3b3f43';c.fillRect(0,h*.30,w,h*.48);           // glazing behind the loggia
  c.fillStyle='rgba(150,170,180,.25)';c.fillRect(0,h*.30,w,h*.08);
  c.fillStyle='#ddd8cc';
  c.fillRect(0,0,w,h*.16);                                     // 额枋 beam
  c.fillStyle=GOLD;c.fillRect(0,h*.13,w,h*.025);
  c.fillStyle='#ddd8cc';
  c.fillRect(0,0,w*.07,h);c.fillRect(w*.93,0,w*.07,h);          // posts
  c.lineWidth=h*.05;c.strokeStyle='#ddd8cc';c.beginPath();
  c.moveTo(w*.18,h*.30);c.lineTo(w*.5,h*.17);c.lineTo(w*.82,h*.30);c.stroke();   // 人字拱
  c.fillRect(w*.47,h*.16,w*.06,h*.12);
  c.fillRect(0,h*.80,w,h*.05);c.fillRect(0,h*.93,w,h*.07);       // rail and floor slab
  for(let k=1;k<8;k++)c.fillRect(w*k/8-w*.006,h*.80,w*.012,h*.13);
}

export default {
  id:'pku-library',campus:'pku',replaces:[],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group();
    // Local frame: x along the east façade (world −z), +z = front (east), y up from the model base.
    group.position.set(CX,anchor.ground,CZ);
    group.rotation.y=Math.PI/2;

    const A=atlas(ctx,512);
    const uvBay=A.add('bay',200,160,atticBay);
    const uvPlaque=A.add('plaque',420,90,plaque('北京大学图书馆','"KaiTi","STKaiti","AR PL UKai CN","Noto Serif CJK SC",serif','#202226',GOLD));
    const tiles=ctx.canvas(128,512,c=>{
      const tile=barrelTiles('#62655f','#3c3f3d'),eave=eaveTiles();
      for(let i=0;i<4;i++){c.save();c.translate(0,i*128);c.beginPath();c.rect(0,0,128,128);c.clip();tile(c,128,128);c.restore();}
      c.save();c.translate(0,448);eave(c,128,64);c.restore();
    });
    const painted=[],plain=[];

    // Attic loggia (voxel attic: world x 3.5…30.1, z 128…177, y 20.6…25), enclosed slightly larger.
    const ax0=-24.7,ax1=24.7,az0=-12.35,az1=14.65,ay0=20.4,ay1=25.0,ah=ay1-ay0;
    plain.push(box(ax1-ax0-.3,ah,az1-az0-.3,'#55585a',0,ay0,(az0+az1)/2));
    const bays=15,bw=(ax1-ax0)/bays;
    for(let i=0;i<bays;i++){
      const x=ax0+(i+.5)*bw;
      painted.push(box(bw,ah,.12,'#ffffff',x,ay0,az1,0,uvBay));
      painted.push(box(bw,ah,.12,'#ffffff',-x,ay0,az0,Math.PI,uvBay));
    }
    const sideBays=Math.round((az1-az0)/bw),sw=(az1-az0)/sideBays;
    for(let i=0;i<sideBays;i++){
      const z=az0+(i+.5)*sw;
      painted.push(box(sw,ah,.12,'#ffffff',ax1,ay0,z,Math.PI/2,uvBay));
      painted.push(box(sw,ah,.12,'#ffffff',ax0,ay0,-z+(az0+az1),-Math.PI/2,uvBay));
    }
    painted.push(box(7.2,1.5,.16,'#ffffff',0,ay0+ah*.40,az1+.12,0,uvPlaque));

    // Tang-style 庑殿 roof: eave rectangle 64.4 × 39.3 m (as the voxel roof), 2.6 m eaves, ridge 42 m.
    const eaveY=24.9,ridgeY=31.4,over=2.6;
    const r=roof({width:64.4-2*over,depth:39.3-2*over,eaveY,ridgeY,overhang:over,style:'wudian',ridgeLength:42,
      detail,upturn:.45,flare:.35,tileUV:[.30,.36],rafterColor:'#cfc8b8'});
    plain.push(...r.trim);
    // Heavy Tang ridge with the two 鸱吻 curling inward.
    const rect=(w,h)=>[[-w/2,0],[w/2,0],[w/2,h],[-w/2,h]];
    plain.push(loft(rect(.75,1.05),[v3(-21.1,ridgeY-.35,0),v3(21.1,ridgeY-.35,0)],'#3d403f'));
    for(const sx of [-1,1])plain.push(chiwei(sx*21.15,ridgeY+.55,0,sx,3.0,'#3d403f',.6));

    // Entrance canopy (voxel: world x 38.6…42.8, z 138.3…166.7, y 5.2…7.6): dark segmental arch.
    const half=14.4,cz0=21.4,cz1=27.4,rise=2.4,base=5.6,R=(half*half+rise*rise)/(2*rise);
    const arc=x=>base+rise-R+Math.sqrt(R*R-x*x);
    const nu=detail>1?24:detail>0?14:8;
    // Round 28: the canopy is white metal with a pale soffit in every photo ($S/refs/pku-teaching/
    // lijiao_front.jpg — mislabelled, it is this east front — and critique7/pku_library_ref.jpg),
    // not dark: pale top, white fascia, light-grey underside.
    // Reviewer round 4 (Y10): the canopy is glazed, not a solid slab. Baidu Baike 北京大学图书馆 (the
    // view down on the east front: a pale gridded vault inside a deep white edge), nipic 9865058
    // (from the plaza: white frame, light coming through) and the Esri aerial (a green-tinted glass
    // grid, about 12 panes along the front). Up close the roof is a white steel grid (an arched
    // rib every 2.4 m, three purlins) under translucent glass that the hall front and doors show
    // through; the far bake, which cannot blend, takes the glass tone as a solid. Extent, rise and
    // the white fascia are unchanged; the rib spacing follows the aerial's pane count (± 2).
    const FRAME='#e4e4df',GLASS_TINT='#bcd0c8';
    if(detail>0){
      const shell=ctx.merge([surface(nu,1,(u,v)=>{const x=(u*2-1)*half;return [x,arc(x)+.68,cz0+(cz1-cz0)*v];},GLASS_TINT)],ctx.material({snow:.5,flat:true,side:T.DoubleSide}));
      // Constant-alpha blend: the frame's alpha channel carries the height mask the lakes read, so
      // the glass leaves it alone.
      Object.assign(shell.material,{transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.ConstantAlphaFactor,blendDst:T.OneMinusConstantAlphaFactor,
        blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,blendAlpha:.46});
      shell.userData.noShadow=true;shell.renderOrder=1;
      group.add(shell);
      const ribs=12;
      for(let i=1;i<ribs;i++){const x=-half+2*half*i/ribs;plain.push(box(.12,.16,cz1-cz0,FRAME,x,arc(x)+.56,(cz0+cz1)/2));}
      for(const z of [cz0+.06,cz0+(cz1-cz0)/3,cz0+(cz1-cz0)*2/3]){
        const path=[];for(let i=0;i<=nu;i++){const x=-half+2*half*i/nu;path.push(v3(x,arc(x)+.56,z));}
        plain.push(loft([[-.06,0],[.06,0],[.06,.16],[-.06,.16]],path,FRAME));
      }
    }else plain.push(surface(nu,1,(u,v)=>{const x=(u*2-1)*half;return [x,arc(x)+.75,cz0+(cz1-cz0)*v];},'#a9b7b1'));
    plain.push(surface(nu,1,(u,v)=>{const x=(1-u*2)*half;return [x,arc(x)+.75*(1-v),cz1];},FRAME));
    for(const sx of [-1,1])plain.push(box(.4,.75,cz1-cz0,FRAME,sx*half,arc(half),(cz0+cz1)/2));
    // Granite entrance terrace and the broad flight down to the plaza (same photos: the terrace
    // runs between the side blocks, five-odd risers across the whole centre; sizes estimated).
    const TER=.75,tz1=29.0,tw=29.8;
    plain.push(box(tw,TER+.3,tz1-14.5,'#b3b2ad',-.05,-.3,(14.5+tz1)/2));
    plain.push(box(tw+.1,.08,.3,'#c9c8c3',-.05,TER-.05,tz1-.15));                       // nosing of the top step
    for(let i=1;i<=5;i++)plain.push(box(tw+4,TER*(1-i/6)+.3,.42,'#aeada8',-.05,-.3,tz1+i*.42-.21));
    for(const sx of [-1,1])plain.push(box(1.2,TER+.35,2.6,'#a3a29d',sx*(tw/2+2.6),-.3,tz1+1.25));   // cheek blocks

    // Stone fronts of the east block (see sideWall). Local x = world −z, local z = world x − CX.
    const F=atlas(ctx,1024),walls=[];
    const sideCols=[[1.9,2.3,2],[6.6,6.4,5],[15.4,2.3,2]];            // narrow · wide · narrow, 19.6 m front
    const uvFrontN=F.add('frontN',400,418,metres(20.05,SIDE_H,sideWall(sideCols,[1,1,0,1,0,1,1,1,0,1,1,0])));
    const uvFrontS=F.add('frontS',414,418,metres(20.75,SIDE_H,sideWall(sideCols.map(([x,w,l])=>[x+.35,w,l]),[1,0,1,1,1,0,1,1,1,0,1,1])));
    const uvReturn=F.add('return',160,418,metres(7.55,SIDE_H,sideWall([[2.7,2.2,2]],[1,0])));
    const uvFlank=F.add('flank',480,418,metres(26.8,SIDE_H,sideWall([[1.6,4.6,4],[8.3,4.6,4],[14.9,4.6,4],[21.0,4.6,4]],[1,1,0,1,1,0,1])));
    const uvCentre=F.add('centre',540,366,metres(30.1,MID_H,centreWall));
    const uvDoor=F.add('door',400,102,metres(19.8,5.0,entrance));
    const FZ=22.05,MZ=14.5;                                           // front planes (world x 37.7, 30.15)
    walls.push(wallTiles([14.85,FZ],[34.9,FZ],0,SIDE_H,1,1,uvFrontN));
    walls.push(wallTiles([-35.7,FZ],[-14.95,FZ],0,SIDE_H,1,1,uvFrontS));
    walls.push(wallTiles([34.9,FZ],[34.9,-4.75],0,SIDE_H,1,1,uvFlank));      // north flank (world z 117.6)
    walls.push(wallTiles([-35.7,-4.75],[-35.7,FZ],0,SIDE_H,1,1,uvFlank));    // south flank (world z 188.2)
    walls.push(wallTiles([14.85,MZ],[14.85,FZ],0,SIDE_H,1,1,uvReturn));
    walls.push(wallTiles([-14.95,FZ],[-14.95,MZ],0,SIDE_H,1,1,uvReturn));
    walls.push(wallTiles([-14.95,MZ],[14.85,MZ],0,MID_H,1,1,uvCentre));
    // Entrance hall reaching out under the canopy: door front, stone sides, dark flat top.
    walls.push(wallTiles([-9.9,21.3],[9.9,21.3],0,5.0,1,1,uvDoor));
    const hall='#'+STONE.map(v=>(v-12).toString(16)).join('');
    plain.push(box(.4,5.0,21.3-MZ,hall,-9.9,0,(MZ+21.3)/2),box(.4,5.0,21.3-MZ,hall,9.9,0,(MZ+21.3)/2));
    plain.push(box(20.2,.35,21.3-MZ+.2,'#4a4d4f',0,5.0,(MZ+21.3)/2));
    // Relief: cornice and plinth string course of the side blocks, proud of the painted wall.
    const corn='#'+STONE.map(v=>(v+8).toString(16)).join('');
    for(const [x0,x1] of [[14.85,34.9],[-35.7,-14.95]]){
      plain.push(box(x1-x0+.5,.5,.45,corn,(x0+x1)/2,SIDE_H-.5,FZ+.2));
      plain.push(box(x1-x0+.3,.22,.25,corn,(x0+x1)/2,GF-.05,FZ+.1));
    }
    plain.push(box(.45,.5,FZ+4.75+.5,corn,34.9+.2,SIDE_H-.5,(FZ-4.75)/2),box(.45,.5,FZ+4.75+.5,corn,-35.7-.2,SIDE_H-.5,(FZ-4.75)/2));
    group.add(ctx.merge(walls,ctx.material({map:F.texture(),snow:.2,glow:.55,flat:true})));

    group.add(ctx.merge(r.tiles,ctx.material({map:tiles,roofTiles:1,snow:1,side:T.DoubleSide})));
    group.add(ctx.merge(painted,ctx.material({map:A.texture(),snow:.3,glow:.6,flat:true})));
    // The west wing's skylight dome (阳光大厅): the voxel cap is a pale aqua egg (critique 9 #15);
    // this dark-glazed ribbed dome (Ø 17.4 m, the egg's width; the aerial's dome ≈ 15–16 m; 4.8 m high) covers it. Centre: the voxel egg's, measured
    // on a top-down render (−29.6, 173.9 world; the Esri aerial puts the one dome ≈ 4 m from there),
    // base at the wing's 15.3 m roof (data/building-audit.csv 模型屋面中位高); the glass tone is the
    // aerials' blue-grey; rib count is an estimate. The group is turned a quarter (local x = world −z,
    // local z = world x): the world offset was once used unrotated, which stood the dome on the
    // flat roof south-east of the hip roof (≈ 27, 198) and left the aqua egg showing as a second,
    // mint-green dome (reviewer W13).
    const dx=CZ-173.9,dz=-29.6-CX;
    const dp=dome({r:8.7,h:4.8,x:dx,y:15.1,z:dz,color:0x4a5c68,seg:detail>1?36:detail?24:12,rings:detail?8:4,ribs:detail>1?24:detail?16:0,ribColor:0xd3d7d6});
    plain.push(...dp,box(18,.4,18,'#7c7b77',dx,14.95,dz));
    group.add(ctx.merge(plain,ctx.material({snow:.8,flat:true,side:T.DoubleSide})));
    return group;
  },
};
