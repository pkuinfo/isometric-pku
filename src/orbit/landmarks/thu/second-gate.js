import {column,pilaster,wall,box,cylinder,lathe,part,pose,planarUV,moulding} from '../lib/classical.js';
import {hipRoof} from '../lib/facade.js';
import {sphere} from '../lib/geometry.js';

// 二校门 (1909, rebuilt 1991): white stone gate with a round central arch between grey-brick piers,
// paired round columns on tall granite pedestals before each pier, and two low wings with a small
// arch, a scrolled shoulder and a brick end pier. "清華園" (那桐, read right to left) on the south
// face only.
//
// Proportions are measured from Commons photographs, scaled to the 11.6 m OSM footprint:
//   二校門內側雪景.jpg (2021-01-19, telephoto, square on from the north): width : height = 1.43, so
//     the attic blocks stand 8.15 m (the catalog's 7.3 m was an earlier fit); pedestal tops 1.65 m,
//     capital tops 5.55 m, architrave 5.9 m, brick frieze to 6.3 m, cornice top 6.95 m; arch 2.9 m
//     wide, crown 5.0 m; brick piers 1.75–3.42 m from the axis; wing coping 3.63 m, wing arch 1.0 m
//     wide and 2.57 m to the crown, scroll 0.66 m across, shoulder 4.33 m rising to 5.13 m;
//     flat paired pilasters on the north face, no lettering there.
//   Thu gate.JPG (2003-10-25) and 2019年清華二校門.jpg (2019-10-27), south face: round columns free of
//     the piers, the entablature breaking forward over each pair (white stepped architrave, brick
//     frieze, deep cornice), stepped attic with a taller block over each pair, keystone under a
//     three-slab plaque.
//   TsinghuaUniversityGate.JPG (2010-09-09) and 二校門.jpg (2023-04-30), obliques from either side:
//     depths (pedestals ≈ 1.1 m before the piers), the wing's thin wall and the scroll's flat face.
//   二校門雪景.jpg (2015-12-27), plaque close-up: small black 宣統辛亥 at the right end, 那桐 and two
//     faint seals at the left; no red squares beside the lettering.
// Depths (wall 1.2 m, piers 1.56 m) and the attic steps are ±15 %; the carved ornament is left out.
//
// Stone colour: the scene is exposed so that a sunlit south wall receives ≈ 1.35 × its own colour
// (sun .62 + sky and bounce), and everything above .86 rolls into the shared highlight shoulder. The
// classical library's STONE (#e7e3d8) therefore renders every lit face the same clipped white. The
// gate's stone is drawn at ≈ .66 so a sunlit face lands just under the shoulder (≈ #e6e2d8 on
// screen) and turned, shaded and under-cornice faces fall away from it, as in the photographs.
//
// Setting (2019年二校門.jpg, Former gate of Tsinghua University 2.JPG 2015-08-30, World Imagery):
// granite paving under and before the gate, five white footed planters in a row before it, stone
// bollards with chains, 清华路 past the kerb ≈ 5.5 m south with its centre railing and cones. East of
// the gate a granite-walled bed with a clipped hedge runs along the kerb (2019 photo; extent ±2 m).
// The two 招生办公室 either side are single-storey grey courtyard houses (OSM footprints; the roof
// form is an estimate). The hedge strips and flower beds drawn here before stood where the photos
// show paving and carriageway and are gone.
const WHITE=0xa8a7a2,WHITE_SHADE=0x9a9994,LID=0xe2e0d9,GRANITE=0x8e8c86,GRANITE_PANEL=0x7c7a75,BRICK_FLAT=0x5d5f62;
// Footprints of the two houses, world metres (catalog bounds), and the gate's centre.
const GATE=[1218.5,-856.3];
const HOUSES=[[1171.5,-870.5,1207.9,-842.7],[1232.5,-877.6,1256.6,-852.5]];

// Upward caps of the cornice, attic and copings. The shared shader paints plain grey flats above the
// base as roof membrane (luma .2–.86): the stone's tone qualified and the tops came out as grey
// speckled lids. A cap above that band stays plain stone; it only receives sun and sky, no bounce,
// so it renders the same white as the sunlit fronts.
const lid=(parts,i=parts.length-1)=>{parts[i]={...parts[i],color:LID};return parts;};
const rect=(x0,x1,z0,z1)=>[[Math.min(x0,x1),z0],[Math.max(x0,x1),z0],[Math.max(x0,x1),z1],[Math.min(x0,x1),z1]];

export default {
  id:'thu-second-gate',campus:'thu',replaces:['way/993282841','way/937833951','way/937833952'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group();
    const stone=[],brick=[],granite=[];
    const seg=detail>1?24:detail?14:8;
    // Half ring in the x–y plane (archivolt fascia), extruded d and centred on z.
    const ring=(r0,r1,d,x,y,z)=>{
      const shape=new T.Shape();shape.absarc(0,0,r1,0,Math.PI,false);shape.absarc(0,0,r0,Math.PI,0,true);shape.closePath();
      const g=new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:false,curveSegments:seg});g.translate(0,0,-d/2);
      return part(g,WHITE,pose(x,y,z));
    };
    // Planes, metres from the axis / the wall centre.
    const XA=1.75,XP=3.42,XE=3.68;                  // arch bay edge, brick pier edge, main block edge
    const ZC=.6,ZP=.78,ZR=1.64,ZB=1.0;              // bay face, pier face, column ressaut (south), pilaster entablature (north)
    const PED=1.65,CAP=5.55,ARC=5.9,FRZ=6.3,COR=6.95,ATT=7.7,TOP=8.15;
    const CX=[2.25,2.95],CZ=1.32,CR=.27;            // column pair

    // ---- Central bay: white wall with the round arch, moulded archivolt, imposts and keystone.
    const arch={x:0,w:2.9,h:5.02,round:true},spring=arch.h-arch.w/2;
    stone.push(wall({w:XA*2,h:FRZ,d:ZC*2,color:WHITE,openings:[arch],segments:seg}));
    for(const f of [-1,1]){
      stone.push(ring(arch.w/2,arch.w/2+.27,.1,0,spring,f*ZC),ring(arch.w/2+.27,arch.w/2+.35,.18,0,spring,f*ZC));
      stone.push(box(.34,.62,.24,WHITE,0,arch.h-.12,f*ZC));                       // keystone
    }
    for(const s of [-1,1]){
      stone.push(box(.42,.18,ZC*2+.14,WHITE,s*1.59,spring-.16,0));                // impost
      if(detail>0)stone.push(box(.36,.05,ZC*2+.08,WHITE,s*1.6,spring-.24,0));
      granite.push(box(.38,.9,ZC*2+.1,GRANITE,s*1.6,0,0));                        // jamb base
    }
    // Plaque: three marble slabs in a raised frame between the keystone and the cornice.
    stone.push(box(3.14,.7,.04,WHITE,0,5.5,ZC+.02));
    if(detail>0)stone.push(box(3.0,.5,.04,WHITE,0,5.6,-ZC-.02));                  // blank panel, north face

    // ---- Piers: grey brick on a granite base, a white strip at the outer corner, and the
    // entablature (architrave, brick frieze) breaking forward over the columns / pilasters.
    for(const s of [-1,1]){
      const X=(a,b)=>[s*(a+b)/2,Math.abs(b-a)];
      const bx=(list,color,x0,x1,y0,y1,z0,z1)=>list.push(box(X(x0,x1)[1],y1-y0,z1-z0,color,X(x0,x1)[0],y0,(z0+z1)/2));
      bx(granite,GRANITE,XA,XE+.04,0,.8,-ZP-.04,ZP+.04);
      bx(brick,0xffffff,XA,XP,.8,FRZ,-ZP,ZP);
      bx(stone,WHITE,XP,XE,.8,ARC,-ZP,ZP);
      bx(brick,0xffffff,XP,XE,ARC,FRZ,-ZP,ZP);
      bx(brick,0xffffff,1.9,3.3,ARC,FRZ,ZP,ZR);                                    // frieze over the columns
      bx(brick,0xffffff,XA,XE,ARC,FRZ,-ZB,-ZP);                                    // frieze over the pilasters
      // Architrave: three fasciae stepping out under the frieze.
      const fasciae=y=>[[-.07,y],[-.07,y+.11],[-.03,y+.11],[-.03,y+.22],[.02,y+.22],[.02,y+.29],[.07,y+.31,1],[.08,y+.35]];
      stone.push(...moulding(rect(s*1.9,s*3.3,ZP-.02,ZR),fasciae(CAP),WHITE,{top:false,bottom:true}));
      stone.push(...moulding(rect(s*XA,s*XE,-ZB,-ZP+.02),fasciae(CAP),WHITE,{top:false,bottom:true}));
      // South: free-standing round columns (Tuscan capital, torus base) on a granite pedestal.
      bx(granite,GRANITE,1.88,3.32,.12,PED-.1,ZP,1.9);
      bx(granite,GRANITE,1.83,3.37,0,.14,ZP,1.95);bx(granite,GRANITE,1.84,3.36,PED-.1,PED,ZP,1.94);
      if(detail>0)bx(granite,GRANITE_PANEL,2.12,3.08,.42,PED-.36,1.9,1.915);
      for(const c of CX)stone.push(...column({r:CR,h:CAP-PED,order:'doric',detail,x:s*c,y:PED,z:CZ,color:WHITE,plinth:true}));
      // North: flat paired pilasters on a shallower pedestal.
      bx(granite,GRANITE,1.88,3.32,.12,PED-.1,-1.32,-ZP);
      bx(granite,GRANITE,1.83,3.37,0,.14,-1.37,-ZP);bx(granite,GRANITE,1.84,3.36,PED-.1,PED,-1.36,-ZP);
      if(detail>0)bx(granite,GRANITE_PANEL,2.12,3.08,.42,PED-.36,-1.335,-1.32);
      for(const c of CX)stone.push(...pilaster({w:.55,h:CAP-PED,d:.2,x:s*c,y:PED,z:-ZP-.1,color:WHITE}));
    }
    // ---- Cornice: one swept profile round the broken plan (bed mouldings, soffit, corona, cyma).
    const plan=[[-XE,-ZB],[-XA,-ZB],[-XA,-ZC],[XA,-ZC],[XA,-ZB],[XE,-ZB],
      [XE,ZP],[3.3,ZP],[3.3,ZR],[1.9,ZR],[1.9,ZP],[XA,ZP],[XA,ZC],[-XA,ZC],[-XA,ZP],[-1.9,ZP],[-1.9,ZR],[-3.3,ZR],[-3.3,ZP],[-XE,ZP]];
    stone.push(...lid(moulding(plan,[[.03,FRZ],[.03,FRZ+.06],[.07,FRZ+.08,1],[.13,FRZ+.15,1],[.16,FRZ+.2],[.42,FRZ+.22],[.42,FRZ+.42],
      [.46,FRZ+.46,1],[.52,FRZ+.56,1],[.54,FRZ+.6],[.54,COR]],WHITE)));
    // ---- Attic: a low wall between two taller blocks over the column pairs, stepped tablets
    // under the flagpole, a lower step outside each block.
    stone.push(...lid(moulding(rect(-1.95,1.95,-.62,.72),[[.04,COR],[.04,COR+.1],[0,COR+.13],[0,ATT-.1],[.04,ATT-.07,1],[.06,ATT]],WHITE)));
    stone.push(...lid(moulding(rect(-1.5,1.5,-.5,.6),[[0,ATT],[0,ATT+.14],[.03,ATT+.17]],WHITE)));
    stone.push(...lid(moulding(rect(-.75,.75,-.42,.52),[[0,ATT+.17],[0,ATT+.3],[.03,ATT+.33]],WHITE)));
    for(const s of [-1,1]){
      stone.push(...lid(moulding(rect(s*1.95,s*3.3,-.86,1.3),[[.05,COR],[.05,COR+.12],[0,COR+.16],[0,TOP-.32],[.05,TOP-.28,1],[.08,TOP-.22],[.08,TOP-.14],[-.08,TOP-.12],[-.08,TOP]],WHITE)));
      stone.push(...lid(moulding(rect(s*3.3,s*3.58,-.6,.9),[[0,COR],[0,COR+.5],[.03,COR+.55]],WHITE)));
      if(detail>0)for(const f of [-1,1])stone.push(box(.7,.5,.03,WHITE_SHADE,s*2.625,COR+.34,f>0?1.3:-.86));
    }
    // Thin flagpole, ≈ 3.6 m (2003 and 2019 photos); pale grey, not a mast.
    stone.push(lathe([[.04,0],[.03,3.5],[.06,3.6]],0xa9a9a6,0,ATT+.33,.05,6));

    // ---- Wings: thin white wall with a small round arch, moulded coping, a brick end pier with
    // a white console, and above it the shoulder sweeping up to the main block from a scroll.
    const WH=3.41,WT=3.63,WD=.45,WX=5.05,WE=5.76,SX=5.36,SY=3.97,SR=.33;
    for(const s of [-1,1]){
      const mid=(XP+WX)/2,open={x:s*(4.22-mid),w:1.0,h:2.57,round:true};
      stone.push(wall({w:WX-XP,h:WH,d:WD*2,x:s*mid,color:WHITE,openings:[open],segments:seg}));
      for(const f of [-1,1]){
        stone.push(ring(.5,.7,.07,s*4.22,2.07,f*WD));
        if(detail>0)stone.push(box(.2,.42,.14,WHITE,s*4.22,2.5,f*WD));
      }
      stone.push(...lid(moulding(rect(s*XE,s*(WE+.02),-.6,.6),[[0,WH],[.03,WH+.02],[.03,WH+.09],[.08,WH+.12,1],[.1,WH+.19],[.1,WT]],WHITE,{bottom:true}),1));
      granite.push(box(.81,.78,1.2,GRANITE,s*(WX+WE)/2,0,0));
      brick.push(box(WE-WX,WH-.78,1.1,0xffffff,s*(WX+WE)/2,.78,0));
      if(detail>0)for(const f of [-1,1]){
        stone.push(box(.42,.62,.08,WHITE,s*(WX+WE)/2,2.7,f*.57),box(.5,.09,.12,WHITE,s*(WX+WE)/2,3.3,f*.57));
      }
      // Shoulder outline (x from the axis, y): along the coping to the scroll, over it, level at
      // 4.33 m, then a concave sweep up the side of the main block.
      const pts=[[XE-.05,WT],[SX,WT]];
      const n=detail>1?12:detail?8:4;
      for(let i=1;i<n;i++){const a=-Math.PI/2+i/n*Math.PI;pts.push([SX+Math.cos(a)*SR,SY+Math.sin(a)*SR]);}
      pts.push([SX,SY+SR+.03],[4.17,4.33]);
      for(let i=1;i<=n;i++){const t=i/n*Math.PI/2;pts.push([4.17-.49*Math.sin(t),5.13-.8*Math.cos(t)]);}
      pts.push([XE-.05,5.13]);
      const shape=new T.Shape(pts.map(([x,y])=>new T.Vector2(s*x,y)));
      const g=new T.ExtrudeGeometry(shape,{depth:.8,bevelEnabled:false});g.translate(0,0,-.4);
      stone.push(part(g,WHITE));
      // Scroll: a drum through the wall with its spiral as two raised turns on each face.
      const drum=new T.CylinderGeometry(SR,SR,.92,detail>1?20:detail?14:8);drum.rotateX(Math.PI/2);
      stone.push(part(drum,WHITE,pose(s*SX,SY,0)));
      if(detail>0)for(const f of [-1,1]){
        const turn=new T.TorusGeometry(.21,.045,detail>1?6:4,detail>1?18:12);
        stone.push(part(turn,WHITE,pose(s*SX,SY,f*.46)),sphere(.09,WHITE,s*SX,SY,f*.46,8,6,1,1,.6));
      }
    }
    // Turned and shaded faces carry the relief, so the bounce stays moderate (.45): a shaded
    // return keeps ≈ .55 of the sunlit front, the cornice soffit less.
    const material=ctx.material({fill:.45});
    group.add(ctx.merge((detail?stone:stone.concat(brick.map(p=>({...p,color:BRICK_FLAT})))).concat(granite),material));
    if(detail){
      // 青砖 in 7 cm courses with a recessed joint every sixth (the piers' banded rustication).
      const brickMap=ctx.canvas(256,256,(c,w,h)=>{
        let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
        c.fillStyle='#8a8c8d';c.fillRect(0,0,w,h);
        const rows=12,bh=h/rows,bw=w/4,tones=['#5c5e62','#55575b','#63656a','#4f5155','#5a5c5f'];
        for(let j=0;j<rows;j++)for(let i=-1;i<4;i++){
          c.fillStyle=j%6===0?'#3f4144':tones[Math.floor(rnd()*tones.length)];
          c.fillRect(i*bw+(j%2)*bw/2+1,j*bh+1.5,bw-2,bh-3);
        }
      });
      const brickMesh=ctx.merge(brick,ctx.material({map:brickMap,fill:.4}));
      planarUV(brickMesh.geometry,[.96,.84]);group.add(brickMesh);
    }
    // 清華園 right to left, one character per slab; 宣統辛亥 at the right end, 那桐 and two
    // faint seals at the left (二校門雪景.jpg). The ground is the stone's own tone.
    const plaque=ctx.canvas(960,192,(c,W,H)=>{
      c.fillStyle='#a8a7a2';c.fillRect(0,0,W,H);
      c.strokeStyle='#8d8a82';c.lineWidth=3;c.strokeRect(1.5,1.5,W-3,H-3);
      c.lineWidth=2;for(const x of [W/3,W*2/3]){c.beginPath();c.moveTo(x,4);c.lineTo(x,H-4);c.stroke();}
      c.fillStyle='#1d1d1c';c.textAlign='center';c.textBaseline='middle';
      const serif='"Noto Serif CJK SC","Songti SC","SimSun","Noto Sans CJK SC",serif';
      c.font='bold 132px '+serif;
      [...'園華清'].forEach((ch,i)=>c.fillText(ch,W*(.19+.31*i),H*.52));
      c.font='bold 26px '+serif;
      [...'宣統辛亥'].forEach((ch,i)=>c.fillText(ch,W*.955,H*(.2+.2*i)));
      [...'那桐'].forEach((ch,i)=>c.fillText(ch,W*.045,H*(.22+.2*i)));
      c.fillStyle='#b98a80';c.fillRect(W*.045-11,H*.6,22,22);c.fillRect(W*.045-11,H*.76,22,22);
    });
    plaque.wrapS=plaque.wrapT=T.ClampToEdgeWrapping;plaque.flipY=true;plaque.needsUpdate=true;
    group.add(ctx.merge([part(new T.PlaneGeometry(3.0,.6),0xffffff,pose(0,5.86,ZC+.07))],ctx.material({map:plaque,fill:.45})));
    // The wall centre sits 0.3 m north of the footprint's: the pedestals and columns take the south side.
    group.position.set(anchor.center.x,anchor.ground,anchor.center.z-.3);
    group.rotation.y=1.7*Math.PI/180;             // footprint edge bearing from OSM

    // ---- Setting, in world metres (own group so the gate's local frame stays as before).
    const setting=new T.Group(),plain=[],green=[],houses=[];
    const gy=anchor.ground,[gx,gz]=GATE;
    // Grey granite slabs, 1 m flags with tonal jitter: a step darker than the gate's stone, so the
    // white gate stands off its forecourt as in the photos (it was the same clipped white).
    const paving=ctx.canvas(256,256,(c,w,h)=>{
      let s=3;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
      c.fillStyle='#807d76';c.fillRect(0,0,w,h);                       // joints
      for(let j=0;j<8;j++)for(let i=0;i<8;i++){const v=150+rnd()*22;c.fillStyle=`rgb(${v},${v-1},${v-6})`;c.fillRect(i*w/8+1,j*h/8+1,w/8-2,h/8-2);}
      for(let i=0;i<500;i++){const v=130+rnd()*60;c.fillStyle=`rgba(${v},${v},${v-5},.35)`;c.fillRect(rnd()*w,rnd()*h,2,2);}
    });
    {
      // Apron: 16 × 13 m, from 7.5 m behind the gate to the kerb 5.5 m before it.
      const g=new T.PlaneGeometry(16,13,1,1);g.rotateX(-Math.PI/2);
      const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*2,uv.getY(i)*1.625);
      g.translate(gx,gy+.03,gz-1);
      setting.add(ctx.merge([part(g,0xffffff)],ctx.material({map:paving,snow:.9,wet:.7})));
    }
    // Kerb at the apron's south edge, then the zebra crossing (0.45 m bars at 1 m, 7.5 m across the
    // road); railing and cones from detail 1.
    plain.push(box(16.4,.14,.3,0xb4b1aa,gx,gy,gz+5.65));
    for(let i=-4;i<=4;i++)plain.push(box(.45,.02,7.5,0xe6e4de,gx+i*1.0,gy+.02,gz+10.2));
    if(detail>0){
      for(const s of [-1,1]){
        for(let k=0;k<16;k++)plain.push(box(.08,1.0,.08,0x3f6fb5,gx+s*(6+k*2.2),gy,gz+10.7));
        plain.push(box(34,.06,.06,0xf2f2f0,gx+s*(6+16.5),gy+.95,gz+10.7),box(34,.05,.05,0xf2f2f0,gx+s*(6+16.5),gy+.55,gz+10.7));
        for(let k=0;k<10;k++){const x=gx+s*(5.5+k*2.6);plain.push(cylinder(.15,.1,.75,0xe0b73a,x,gy,gz+6.3,6),box(.28,.07,.28,0x2a2a2a,x,gy+.38,gz+6.3));}
      }
      // Stone bollards with chains off the wings: three to the west, one before the east bed.
      for(const s of [-1,1])for(let k=0;k<(s<0?3:1);k++){
        const x=gx+s*(7.8+k*2.2),z=gz+3.2;
        plain.push(box(.3,.9,.3,0x9b9992,x,gy,z),box(.34,.08,.34,0x7f7d76,x,gy+.9,z));
        if(s<0 && k<2)plain.push(box(2.0,.05,.05,0x3a3a3a,x+s*1.1,gy+.7,z));
      }
    }
    // Five white footed planters in a row before the pedestals (2003, 2015 and 2019 photos:
    // one on the axis, one before each pedestal, one off each wing), each a clipped mound over
    // a skirt of lighter trailing leaves. The planting changes with the season; green only.
    for(const x0 of [-6.2,-3.1,0,3.1,6.2]){
      const x=gx+x0,z=gz+3.4;
      plain.push(lathe([[.3,0],[.3,.1],[.2,.16],[.17,.36],[.3,.46],[.52,.72],[.58,.86],[.55,.9]],WHITE,x,gy,z,detail>1?14:detail?9:7));
      green.push(sphere(.5,0x36542f,x,gy+.95,z,detail>1?10:detail?8:6,detail?6:4,1,.72,1),sphere(.62,0x5c7838,x,gy+.86,z,detail>1?10:detail?8:6,detail?5:3,1,.3,1));
    }
    // East bed (2019年二校門.jpg): a 0.5 m wall of granite blocks along the kerb with a rounded
    // south-west corner, a clipped hedge behind the wall; the cedars in it are scene trees. It
    // wraps the corner of the 研究生招生办公室 (the photo shows that house's wall behind the bed).
    const bx0=gx+9.2,bx1=gx+21.5,bz1=gz+5.6,by=ctx.ground(gx+15,gz+4.7);
    const corner=(x,z,r)=>{const p=[];const n=detail?6:3;for(let i=0;i<=n;i++){const a=Math.PI/2+i/n*Math.PI/2;p.push([x+r+Math.cos(a)*r,z-r+Math.sin(a)*r]);}return p;};
    const bed=[[bx0,gz+.8],[gx+13.7,gz+.8],[gx+13.7,gz+3.8],[bx1,gz+3.8],[bx1,bz1],...corner(bx0,bz1,1.4)];
    plain.push(...moulding(bed,[[0,by],[0,by+.5],[-.3,by+.5],[-.3,by+.38]],0x8e8c86,{top:false}));
    green.push(...moulding(bed,[[-.3,by+.36],[-.3,by+.4]],0x3d4a2c));              // shaded ground cover
    // Battered sides and a rounded shoulder, so the hedge reads as clipped foliage, not a slab.
    const hedge=[[bx0+.3,gz+4.1],[bx1-.3,gz+4.1],[bx1-.3,bz1-.3],...corner(bx0+.3,bz1-.3,1.1)];
    green.push(...moulding(hedge,[[0,by+.4],[-.04,by+.9],[-.12,by+1.06,1],[-.3,by+1.14,1],[-.5,by+1.16]],0x2f4a2a));
    // The two 招生办公室: grey-brick single-storey courtyard houses with grey tile hip roofs.
    for(const [x0,z0,x1,z1] of HOUSES){
      const w=x1-x0,d=z1-z0,cx=(x0+x1)/2,cz=(z0+z1)/2,hy=ctx.ground(cx,cz),eave=3.3;
      houses.push(box(w,eave,d,0x7a776f,cx,hy,cz));
      plain.push(box(w+.3,.25,d+.3,0x6a6760,cx,hy,cz));
      plain.push(...[hipRoof(w,d,1.7,.5,cx,hy+eave,cz,'#55585a',undefined,'#4a4a4c')].flat());
      if(detail>0){                                 // dark window strips on the long faces
        for(const f of [-1,1])for(let k=1;k<w/3.5;k++)plain.push(box(1.4,1.3,.08,0x2c3134,x0+k*3.5,hy+1.1,cz+f*(d/2+.02)));
      }
    }
    setting.add(ctx.merge(houses.concat(plain),ctx.material({snow:.8,flat:true,fill:.4})));
    setting.add(ctx.merge(green,ctx.material({snow:.5,flat:true})));
    const root=new T.Group();root.add(group,setting);
    return root;
  }
};
