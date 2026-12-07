import {box,prism,lathe,part,pose,planarUV,lampPost} from '../lib/classical.js';
import {sovietBay} from './main-wings.js';
import {bayTexture,glass} from '../lib/massing.js';

// 中央主楼 (1959–66, Soviet-classical, 55.2 m to the mast): symmetrical grey-beige stone block on the
// OSM footprint — a 108 m south front, a 39 m wide central tower running back to an apsidal rear
// hall, 9-storey flanks and an 11-storey centre crowned by a flush glazed top storey and a plant room.
// Windows (1.8 × 2.2 m in a 2.6 × 3.6 m grid) are a repeating facade tile; the ground-floor
// arcade of square piers is real geometry. Bay pitch and floor height are photo estimates.
// Massing from the lawn photo (Main_building_of_Tsinghua_University.jpg): the tower's full 39 m
// front rises to the cornice; the links either side are a storey lower than the end blocks; a
// two-storey colonnade of 13 piers spans only the centre, over a broad flight of steps.
const TOWER=[[-19.7,38.9],[19.3,38.9],[19.3,-16.0],[19.3,-28.5],[15.0,-35.0],[9.3,-38.7],[2.3,-40.4],[-4.3,-40.0],[-10.6,-37.5],[-15.1,-34.0],[-19.7,-28.8],[-19.7,-18.7]];
const ENDS=[[[35.0,38.9],[53.7,38.9],[53.9,23.6],[53.8,15.5],[53.6,2.3],[40.8,2.3],[35.0,2.3]],
  [[-54.8,39.0],[-36.1,39.0],[-36.1,1.7],[-46.2,1.7],[-54.8,1.7],[-54.9,17.0],[-54.7,25.6]]];
const CREAM=0xffffff,TRIM=0xece5d3,ROOF=0x8a8d86;
const P=[[-54.8,39.0],[-1.1,38.9],[53.7,38.9],[53.9,23.6],[53.8,15.5],[53.6,2.3],[40.8,2.3],[35.0,2.3],[35.0,11.9],[19.1,12.0],[19.3,-16.0],[19.3,-28.5],[15.0,-35.0],[9.3,-38.7],[2.3,-40.4],[-4.3,-40.0],[-10.6,-37.5],[-15.1,-34.0],[-19.7,-28.8],[-19.7,-18.7],[-19.7,11.8],[-36.1,11.8],[-36.1,1.7],[-46.2,1.7],[-54.8,1.7],[-54.9,17.0],[-54.7,25.6]];

export default {
  id:'thu-main-building',campus:'thu',replaces:['way/79699845'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group(),walls=[],plain=[];
    const floor=3.6,base=1.4,linkH=base+8*floor,flankH=base+9*floor,centreH=base+11*floor;
    // Links: the full footprint to 8 storeys; end blocks to 9; the 39 m tower to 11.
    walls.push(prism(P,linkH,CREAM,0,0,0));
    for(const E of ENDS)walls.push(prism(E,flankH-linkH,CREAM,0,linkH,0));
    walls.push(prism(TOWER,centreH-linkH,CREAM,0,linkH,0));
    // Glazed top storey (lawn photo): the tower's full 39 m front rises flush to the top cornice,
    // its last ≈ 2 storeys one tall glazed panel per bay between the pilasters, not a set-back
    // punched attic. Taken over the tower's rectangular front part (z 38.9 → −16); its depth back
    // there is an estimate. The small plant-room box with the dome stays set back on top.
    const attic=[box(39,2*floor,54.9,CREAM,-.2,centreH,11.45)];
    plain.push(box(39.8,.8,55.7,TRIM,-.2,centreH+2*floor-.8,11.45),box(38.6,.3,54.5,ROOF,-.2,centreH+2*floor,11.45));
    plain.push(box(16,floor,24,0xa19a8d,0,centreH+2*floor,0),box(17,.5,25,TRIM,0,centreH+2*floor-.5,0));
    plain.push(box(110,.5,.8,TRIM,0,linkH-.5,39.3),box(40,.5,.8,TRIM,0,centreH-.5,39.3));
    for(const s of [1,-1])plain.push(box(19.4,.6,1.0,TRIM,s*45,flankH-.6,39.4));
    plain.push(prism(P.map(([x,z])=>[x*.985,z*.985]),.4,ROOF,0,linkH,0));
    for(const E of ENDS)plain.push(prism(E.map(([x,z])=>[x+(x>0?-.2:.2),z]),.4,ROOF,0,flankH,0));
    // Tower roofs: dark grey membrane (ESRI aerial), not the cream render; white radar domes on the
    // tower attic and on each end block (lawn photo and aerial; positions and Ø 3.5 m estimated).
    plain.push(prism(TOWER.map(([x,z])=>[x*.985,z*.985]),.3,ROOF,0,centreH,0));
    plain.push(box(15.6,.3,23.6,ROOF,0,centreH+3*floor,0));
    if(detail>0){
      const dome=[[1.75,0],[1.75,.5],[1.68,.95],[1.45,1.45],[1.05,1.85],[.55,2.1],[0,2.2]];
      for(const [x,y,z] of [[4,centreH+3*floor+.3,2],[-45,flankH+.4,22],[45,flankH+.4,22]])plain.push(lathe(dome,0xeeeeea,x,y,z,detail>1?14:8));
    }
    // Ground-floor arcade on the south front: square piers with a continuous lintel.
    const colH=base+2*floor-.7;
    for(let i=0;i<13;i++)plain.push(box(1.0,colH-base,1.0,TRIM,-31.2+i*5.2,base,41.2));
    plain.push(box(64,.7,3.4,TRIM,0,colH,40.4),box(64,base,4.2,0x9a9892,0,0,40.8));
    for(let i=0;i<7;i++)plain.push(box(44,.2,.45,0x9a9892,0,i*.2,42.9+3.15-i*.45));
    // Forecourt (thu_main_ref.jpg, Main_building_of_Tsinghua_University.jpg): the flag flies from
    // a 20 m mast on the plaza axis ≈ 18 m in front of the steps, not from the roof; the broad
    // stair spans the colonnade (7 risers, built above); two round granite fountain basins flank
    // the axis on the plaza (Ø 9 m, positions ± 30 m: ESRI aerial estimate), lamp posts with
    // paired globes line the plaza edge. Mast and basin sizes are estimates.
    plain.push(lathe([[.14,0],[.1,19.5],[.16,19.7],[0,20]],0xd8d8d8,0,0,64,detail?8:5));
    plain.push(lathe([[.9,0],[.9,.5],[.5,.5],[0,.6]],0x9a9892,0,0,64,detail?10:6));
    if(detail>0){
      const flag=new T.PlaneGeometry(3.0,2.0);flag.translate(1.6,0,0);
      plain.push(part(flag,0xc8201c,pose(0,17.2,64)));
      for(const sx of [-1,1]){
        const bx=sx*30,bz=68;
        plain.push(lathe([[4.5,0],[4.5,.55],[4.1,.55],[4.1,.1],[0,.1]],0xa8a49b,bx,0,bz,detail>1?24:12));
        plain.push(lathe([[4.0,0],[4.0,.4],[0,.4]],0x5f7f8a,bx,.12,bz,detail>1?24:12));          // water
        plain.push(lathe([[.5,0],[.35,.9],[.6,1.0],[0,1.05]],0xb4b0a6,bx,.4,bz,8));
        for(let i=0;i<5;i++)plain.push(...lampPost({x:sx*(8+i*10),y:0,z:58,h:3.6,detail}));
      }
    }
    // Same bay as the wings (critique #6: the old 2.6 m grid read dark and dense): pilaster strips,
    // one pale-framed window per 3.6 m bay.
    const map=sovietBay(ctx,detail);
    const mesh=ctx.merge(walls,ctx.material({map,snow:.5,flat:true}));
    planarUV(mesh.geometry,[3.6,floor],[1.8,-base]);
    const glazed=bayTexture(ctx,{bay:3.6,storey:2*floor,px:detail>1?40:detail?24:12,draw(c,bw,bh){
      c.fillStyle='#a19a8d';c.fillRect(0,0,bw,bh);
      c.fillStyle='#ada699';c.fillRect(0,0,.5,bh);
      c.fillStyle='rgba(0,0,0,.13)';c.fillRect(.5,0,.08,bh);
      glass(c,.78,.3,2.64,bh-.95,{cols:2,rows:3,frame:'#d8d3c7',bar:.08,color:'rgba(70,90,102,.62)'});
    }});
    const top=ctx.merge(attic,ctx.material({map:glazed,snow:.5,flat:true}));
    planarUV(top.geometry,[3.6,2*floor],[1.8,-centreH]);
    group.add(mesh,top,ctx.merge(plain,ctx.material({snow:.8,flat:true})));
    group.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    group.rotation.y=1.6*Math.PI/180;
    return group;
  }
};
