import {STONE,column,pilaster,entablature,wall,archivolt,box,lathe,part,pose,masonryTexture,plaqueTexture,planarUV} from '../lib/classical.js';

// 二校门 (1909, rebuilt 1991): white stone three-arch gate on a grey-brick base. Measurements fit
// the 11.6 × 3.7 m footprint and the 7.3 m map height to the photos in SOURCES.md: a 3.4 m
// central arch with paired Doric columns on pedestals, two 1.3 m side arches under volute
// shoulders, "清華園" (那桐, read right to left) above the keystone, flat pilasters on the back.
// Arch widths, column diameter and parapet steps are estimates (±10 %).
const GREY_BRICK_MAP=0xffffff,GREY_BRICK_FLAT=0x6a6760;

export default {
  id:'thu-second-gate',campus:'thu',replaces:['way/993282841'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group();
    const stone=[],brick=[],GREY_BRICK=detail?GREY_BRICK_MAP:GREY_BRICK_FLAT;
    const W=7.0,D=2.4,H=6.05;                       // central block: width, wall depth, cornice top
    const arch={x:0,w:3.4,h:4.4,round:true};
    stone.push(wall({w:W,h:H,d:D,openings:[arch]}));
    for(const face of [-1,1]){
      stone.push(...archivolt({w:arch.w,h:arch.h,band:.32,d:.14,z:face*D/2,keystone:true,segments:detail?20:10}));
      // Paired columns (front) / pilasters (back) stand on 0.95 m pedestals in front of grey-brick piers.
      for(const s of [-1,1]){
        brick.push(box(1.25,H-.3,.2,GREY_BRICK,s*2.6,0,face*(D/2+.1)));
        if(face>0){
          stone.push(box(1.5,.95,.75,STONE,s*2.6,0,D/2+.42));
          stone.push(box(1.62,.1,.86,STONE,s*2.6,.95,D/2+.42));
          for(const c of [2.2,3.0])stone.push(...column({r:.26,h:4.35,order:'doric',detail,x:s*c,y:1.05,z:D/2+.42,plinth:true}));
        }else{
          for(const c of [2.2,3.0])stone.push(...pilaster({w:.5,h:5.4,d:.16,x:s*c,y:0,z:-D/2-.25}));
        }
      }
    }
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
    // Thin steel rod on the attic (real: refs/thu-gates/2019年二校門.jpg); dark grey, not white.
    if(detail>0)stone.push(lathe([[.05,0],[.04,5.5],[.07,5.6]],0x77787a,0,H+1.4,0,6));
    const material=ctx.material({});
    const stoneMesh=ctx.merge(detail?stone:stone.concat(brick),material);group.add(stoneMesh);
    if(detail){
      const brickMap=masonryTexture(ctx,{size:detail>1?256:128,pitch:1,brick:[.24,.075],mortar:'#8d8a82',colors:['#66635c','#5d5a53','#716e66','#5a5751']});
      const brickMesh=ctx.merge(brick,ctx.material({map:brickMap}));
      planarUV(brickMesh.geometry,1);group.add(brickMesh);
    }
    // Inscription band between the keystone and the architrave, on both faces.
    const plaque=plaqueTexture(ctx,{text:'清華園',w:768,h:192,seals:true,pad:.08});
    const signs=[];
    for(const face of [-1,1]){
      const g=new T.PlaneGeometry(2.6,.6);if(face<0)g.rotateY(Math.PI);
      signs.push(part(g,0xffffff,pose(0,H-.65-.32,face*(D/2+.03))));
    }
    if(detail)group.add(ctx.merge(signs,ctx.material({map:plaque})));
    group.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    group.rotation.y=1.7*Math.PI/180;             // footprint edge bearing from OSM
    return group;
  }
};
