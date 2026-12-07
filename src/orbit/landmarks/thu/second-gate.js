import {STONE,column,pilaster,entablature,wall,archivolt,box,cylinder,lathe,part,pose,masonryTexture,plaqueTexture,planarUV} from '../lib/classical.js';
import {hipRoof} from '../lib/facade.js';
import {sphere} from '../lib/geometry.js';

// 二校门 (1909, rebuilt 1991): white stone three-arch gate on a grey-brick base. Measurements fit
// the 11.6 × 3.7 m footprint and the 7.3 m map height to the photos in SOURCES.md: a 3.4 m
// central arch with paired Doric columns on pedestals, two 1.3 m side arches under volute
// shoulders, "清華園" (那桐, read right to left) above the keystone, flat pilasters on the back.
// Arch widths, column diameter and parapet steps are estimates (±10 %).
//
// Setting (refs/critique5/thu_ermen_ref.jpg, refs/thu-gates/2019年二校門.jpg, 二校門雪景.jpg,
// art/tsinghua/buildings.csv rows 937833951/52): the gate stands on grey granite paving with a
// row of white planter urns (yellow flowers) and stone bollards with chains in front; tall cedars
// (雪松) and pines close in on both sides so the two 招生办公室 behind them — single-storey grey
// courtyard houses, ≈ 5 m to the ridge — are only glimpsed (the cedars are scene trees:
// art/environment/scene.json extraTrees, photo/9–14); clipped hedges edge the lawns. The
// flagpole on the attic is thin and ≈ 4 m (the photos), not a mast. The houses' plan is their
// OSM footprint; the roof form (grey tile hips) is an estimate.
// Round 11 (critique 10 #10): the forecourt read as one asphalt grey. In 2019年二校門.jpg and the
// Esri aerial the granite apron ends ≈ 5.5 m south of the gate at a kerb, where 清华路 runs past:
// a zebra crossing leads straight on across it, a white pipe railing on blue posts runs along the
// road's centre line to both sides of the crossing, and yellow-black bollard cones stand in rows
// along the kerb. Slabs are drawn as 1 m granite flags with tonal jitter. Positions ±2 m.
const GREY_BRICK_MAP=0xffffff,GREY_BRICK_FLAT=0x6a6760;
// Footprints of the two houses, world metres (catalog bounds), and the gate's centre.
const GATE=[1218.5,-856.3];
const HOUSES=[[1171.5,-870.5,1207.9,-842.7],[1232.5,-877.6,1256.6,-852.5]];

export default {
  id:'thu-second-gate',campus:'thu',replaces:['way/993282841','way/937833951','way/937833952'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group();
    const stone=[],brick=[],granite=[],GREY_BRICK=detail?GREY_BRICK_MAP:GREY_BRICK_FLAT,GRANITE_TONE=0xa9a69e;
    const W=7.0,D=2.4,H=6.05;                       // central block: width, wall depth, cornice top
    const arch={x:0,w:3.4,h:4.4,round:true};
    stone.push(wall({w:W,h:H,d:D,openings:[arch]}));
    for(const face of [-1,1]){
      stone.push(...archivolt({w:arch.w,h:arch.h,band:.32,d:.14,z:face*D/2,keystone:true,segments:detail?20:10}));
      // Paired columns (front) / pilasters (back) stand on 0.95 m pedestals in front of grey-brick piers.
      for(const s of [-1,1]){
        // Grey brick fills the pier face round the columns (2019 photo: visible between the arch
        // and the inner column and outside the outer one), above the granite base course.
        brick.push(box(1.75,H-.3-.95,.2,GREY_BRICK,s*2.62,.95,face*(D/2+.1)));
        if(face>0){
          // Pedestals: grey granite with a sunk panel (2019 photo), not the white stone above.
          granite.push(box(1.5,.95,.75,GRANITE_TONE,s*2.6,0,D/2+.42),box(1.62,.1,.86,GRANITE_TONE,s*2.6,.95,D/2+.42));
          if(detail>0)granite.push(box(1.1,.6,.03,0x8f8c85,s*2.6,.18,D/2+.8));
          for(const c of [2.2,3.0])stone.push(...column({r:.26,h:4.35,order:'doric',detail,x:s*c,y:1.05,z:D/2+.42,plinth:true}));
        }else{
          for(const c of [2.2,3.0])stone.push(...pilaster({w:.5,h:5.4,d:.16,x:s*c,y:0,z:-D/2-.25}));
        }
      }
    }
    // Granite base course round the main block and wings (2019 photo), 0.95 m.
    for(const s of [-1,1])granite.push(box(W/2-1.7+.03,.95,D+.06,GRANITE_TONE,s*(W/2+1.7)/2,0,0));
    stone.push(...entablature({w:W+.5,d:D+1.5,y:H-.65,h:.65,dentils:true,detail}));
    // Attic parapet with the raised central block and corner blocks.
    stone.push(box(W+.2,.5,D+.4,STONE,0,H+.06,0));
    stone.push(box(3.3,.95,D+.5,STONE,0,H+.5,0),box(3.6,.12,D+.8,STONE,0,H+1.13,0),box(1.6,.14,D*.5,STONE,0,H+1.25,0));
    for(const s of [-1,1])stone.push(box(1.1,.42,D+.5,STONE,s*(W/2-.4),H+.5,0));
    // Side wings: lower white walls with a small round arch and a dark brick spandrel panel.
    const wingW=2.3,wingH=3.7,wingD=1.6;
    for(const s of [-1,1]){
      const cx=s*(W/2+wingW/2);
      stone.push(wall({w:wingW,h:wingH,d:wingD,x:cx,openings:[{x:0,w:1.3,h:2.7,round:true}]}));
      stone.push(box(wingW+.3,.3,wingD+.3,STONE,cx,wingH,0));
      for(const face of [-1,1]){
        stone.push(...archivolt({w:1.3,h:2.7,band:.2,d:.1,x:cx,z:face*wingD/2,keystone:detail>0,segments:detail?14:8}));
        brick.push(box(.55,wingH-.6,.1,GREY_BRICK,cx+s*.8,0,face*(wingD/2+.05)));
      }
      // Volute shoulder: an S-curved console rising from the wing coping to the main block.
      const shape=new T.Shape();
      shape.moveTo(0,0);shape.lineTo(wingW-.1,0);
      shape.bezierCurveTo(wingW-.1,.9,wingW*.45,.9,wingW*.45,1.3);
      shape.bezierCurveTo(wingW*.45,1.6,0,1.55,0,1.7);shape.closePath();
      const g=new T.ExtrudeGeometry(shape,{depth:.6,bevelEnabled:false,curveSegments:detail?10:4});
      g.translate(0,0,-.3);if(s<0)g.scale(-1,1,1);
      stone.push(part(g,STONE,pose(s*W/2,wingH+.3,0)));
      if(detail>0){
        const t=new T.TorusGeometry(.32,.13,detail>1?8:5,detail>1?16:8);t.rotateY(Math.PI/2);
        stone.push(part(t,STONE,pose(s*(W/2+wingW-.55),wingH+.68,0)));
      }
    }
    // Thin flagpole on the attic, ≈ 4 m (refs/thu-gates/2019年二校門.jpg); pale grey, not a mast.
    if(detail>0)stone.push(lathe([[.04,0],[.03,3.9],[.06,4.0]],0xd9d9d6,0,H+1.4,0,6));
    // Pale stone keeps its tone in shade: the gate faces south, its back is shaded all day.
    // fill .55 (was .9): the shaded returns, arch soffits and cornice undersides now read darker
    // than the lit fronts, which is where the gate's relief shows in the photos (critique 8 #7).
    // fill .42 (r29): the columns stand frontlit from the south at search time; less bounce on their
    // turned flanks lets the shafts read round against the grey-brick piers (2019 photo).
    const material=ctx.material({fill:.42});
    const stoneMesh=ctx.merge((detail?stone:stone.concat(brick)).concat(granite),material);group.add(stoneMesh);
    if(detail){
      const brickMap=masonryTexture(ctx,{size:detail>1?256:128,pitch:1,brick:[.24,.075],mortar:'#8d8a82',colors:['#66635c','#5d5a53','#716e66','#5a5751']});
      const brickMesh=ctx.merge(brick,ctx.material({map:brickMap,fill:.4}));
      planarUV(brickMesh.geometry,1);group.add(brickMesh);
    }
    // Inscription band between the keystone and the architrave, on both faces.
    // Carved characters, dark grey, straight on the white frieze (no plaque ground).
    const plaque=plaqueTexture(ctx,{text:'清華園',w:768,h:192,seals:true,pad:.03,paper:'#e7e3d8',ink:'#3d3d3a'});
    const signs=[];
    for(const face of [-1,1]){
      const g=new T.PlaneGeometry(3.3,.82);if(face<0)g.rotateY(Math.PI);
      signs.push(part(g,0xffffff,pose(0,H-.65-.5,face*(D/2+.17))));   // over the keystone, below the architrave
    }
    if(detail)group.add(ctx.merge(signs,ctx.material({map:plaque,fill:.9})));
    group.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    group.rotation.y=1.7*Math.PI/180;             // footprint edge bearing from OSM

    // ---- Setting, in world metres (own group so the gate's local frame stays as before).
    const setting=new T.Group(),plain=[],green=[],houses=[];
    const gy=anchor.ground,[gx,gz]=GATE;
    // Granite paving apron under and before the gate (lifted over the ground raster): 16 × 22 m,
    // with joint lines every metre.
    // Light grey granite slabs (refs/critique7/thu_ermen_ref.jpg: pale, almost white in sun;
    // the old #9d9b95 read as asphalt, critique 7 #7).
    const paving=ctx.canvas(256,256,(c,w,h)=>{
      let s=3;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
      c.fillStyle='#9a978f';c.fillRect(0,0,w,h);                       // joints
      for(let j=0;j<8;j++)for(let i=0;i<8;i++){const v=176+rnd()*26;c.fillStyle=`rgb(${v},${v-1},${v-6})`;c.fillRect(i*w/8+1,j*h/8+1,w/8-2,h/8-2);}
      for(let i=0;i<500;i++){const v=150+rnd()*70;c.fillStyle=`rgba(${v},${v},${v-5},.35)`;c.fillRect(rnd()*w,rnd()*h,2,2);}
    });
    {
      // Apron: 16 × 13 m, from 7.5 m behind the gate to the kerb 5.5 m before it (1 m flags).
      const g=new T.PlaneGeometry(16,13,1,1);g.rotateX(-Math.PI/2);
      const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*2,uv.getY(i)*1.625);
      g.translate(gx,gy+.03,gz-1);
      setting.add(ctx.merge([part(g,0xffffff)],ctx.material({map:paving,snow:.9,wet:.7})));
    }
    // Kerb at the apron's south edge, then the zebra crossing (0.45 m bars at 1 m, 7.5 m across the
    // road) straight on from the gate; railing and cones from detail 1.
    plain.push(box(16.4,.14,.3,0xb4b1aa,gx,gy,gz+5.65));
    for(let i=-4;i<=4;i++)plain.push(box(.45,.02,7.5,0xe6e4de,gx+i*1.0,gy+.02,gz+10.2));
    if(detail>0){
      for(const s of [-1,1]){
        for(let k=0;k<16;k++)plain.push(box(.08,1.0,.08,0x3f6fb5,gx+s*(6+k*2.2),gy,gz+10.7));
        plain.push(box(34,.06,.06,0xf2f2f0,gx+s*(6+16.5),gy+.95,gz+10.7),box(34,.05,.05,0xf2f2f0,gx+s*(6+16.5),gy+.55,gz+10.7));
        for(let k=0;k<10;k++){const x=gx+s*(5.5+k*2.6);plain.push(cylinder(.15,.1,.75,0xe0b73a,x,gy,gz+6.3,6),box(.28,.07,.28,0x2a2a2a,x,gy+.38,gz+6.3));}
      }
    }
    if(detail>0){
      // Planter urns in a row before the gate: pale granite bowls (not white cups) holding a
      // mound of clipped greenery; the yellow chrysanthemums are drawn only at detail 2 and as
      // small dots in the mound, so from the search zoom they read as planted urns, not as a row
      // of tennis balls (critique 7 #7). Bollards with chains outside them.
      for(let i=-3;i<=3;i++){
        const x=gx+i*2.0,z=gz+4.2;
        plain.push(lathe([[.26,0],[.24,.06],[.2,.3],[.36,.46],[.42,.56],[.4,.6]],0xb3afa6,x,gy,z,detail>1?10:7));
        green.push(sphere(.42,0x4a6d3c,x,gy+.62,z,detail>1?9:7,5,1,.55,1));
        if(detail>1)for(let k=0;k<5;k++){const a=k*1.26+i;green.push(sphere(.09,0xd9b43a,x+Math.cos(a)*.26,gy+.78,z+Math.sin(a)*.26,4,3));}
      }
      for(const s of [-1,1])for(let k=0;k<3;k++){
        const x=gx+s*(7.8+k*2.2),z=gz+3.2;
        plain.push(box(.3,.9,.3,0x9b9992,x,gy,z),box(.34,.08,.34,0x7f7d76,x,gy+.9,z));
        if(k<2)plain.push(box(2.0,.05,.05,0x3a3a3a,x+s*1.1,gy+.7,z));
      }
      // Clipped hedges along the lawn edges either side of the paving, and the low flower beds
      // with box edging that flank the forecourt in the 2019 photo (bed size is an estimate).
      for(const s of [-1,1]){
        green.push(box(.8,.55,10,0x3a6030,gx+s*9.4,gy,gz-1));
        green.push(box(6,.4,.7,0x3a6030,gx+s*12,gy,gz+7.2));
        plain.push(box(6.4,.12,2.2,0x8c8880,gx+s*12,gy,gz+8.4));green.push(box(6,.3,1.8,0x55703e,gx+s*12,gy+.12,gz+8.4));
      }
    }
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
