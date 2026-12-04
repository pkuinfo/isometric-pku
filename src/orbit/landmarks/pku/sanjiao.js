// 第三教学楼 (三教, 刘卿楼): six-storey slab, 58 × 24 m (voxel footprint), 18.2 m. From the photo
// $S/refs/thu-modern/PKU_3jiao_liuqinglou.jpg (pkuef.org): warm grey-beige tile cladding, tall 2-light
// windows at a regular ≈ 3.6 m pitch with thin downpipes between pairs, a white band under a thin
// flat roof slab with a deep overhang; the west gable is blank apart from the "刘卿楼 Liu Qing
// Building" lettering, with a projecting five-storey glass stair tower (green-grey glazing, opening
// sashes) and below it the white entrance canopy on two round columns; a blank tile-clad core
// rises beside the tower. Bikes fill the forecourt (not modelled). Storey height (2.9 m) and the
// tower/core sizes are photo estimates; orientation (tower at the west end, by the 二教 link) is
// inferred from the voxel model's entrance canopy.
import {atlas} from '../lib/paint.js';
import {box,cylinder} from '../lib/geometry.js';
import {tiles,ring,rect,cap,cladding,windowBay,curtain,glass} from '../lib/facade.js';

const TILE='#b6ab9c',WHITE='#e9e7e1',EDGE='#4b4d50';

export default {
  id:'pku-sanjiao',campus:'pku',replaces:['way/240825556'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group();
    group.position.set(326,anchor.ground,468);   // local x = world x (west → east), +z = south
    const A=atlas(ctx,512);
    const win=windowBay({wall:TILE,frame:'#d9d7d0',tint:'#33414a',win:[.29,.14,.42,.66],mullions:[2,1],transom:.28});
    const uvWin=A.add('win',128,104,(c,w,h)=>{win(c,w,h);c.fillStyle='rgba(90,80,70,.35)';c.fillRect(w*.03,0,2,h);});
    const uvGround=A.add('ground',128,128,windowBay({wall:TILE,frame:'#d9d7d0',tint:'#33414a',win:[.22,.1,.56,.72],mullions:[2,1],transom:.25}));
    const uvBlank=A.add('blank',128,104,cladding(TILE,'rgba(70,60,50,.10)',.25,.25,9));
    const uvGlass=A.add('glass',128,104,(c,w,h)=>{curtain({frame:'#c9ccc8',tint:'#5d7a74',cols:3,rows:2,alpha:.6})(c,w,h);
      c.fillStyle='rgba(235,235,230,.85)';for(const x of [.12,.62])c.fillRect(w*x,h*.58,w*.22,h*.05);});   // open hopper sashes
    const uvName=A.add('name',256,64,(c,w,h)=>{c.fillStyle=TILE;c.fillRect(0,0,w,h);c.fillStyle='#5a4a3a';c.textAlign='center';
      c.font=`bold ${h*.48}px "KaiTi","STKaiti","Noto Serif CJK SC",serif`;c.fillText('刘 卿 楼',w/2,h*.48);
      c.font=`${h*.2}px sans-serif`;c.fillText('Liu Qing Building',w/2,h*.85);});
    const walls=[],plain=[];
    const L=58,D=24,storey=2.9,n=6,H=n*storey;
    // Long façades: windows; gables: blank cladding; then the white top band and roof slab.
    walls.push(tiles([-L/2,D/2],[L/2,D/2],0,H,16,n,(c,r)=>r===0?uvGround:uvWin));
    walls.push(tiles([L/2,-D/2],[-L/2,-D/2],0,H,16,n,(c,r)=>r===0?uvGround:uvWin));
    walls.push(tiles([L/2,D/2],[L/2,-D/2],0,H,6,n,uvBlank));
    walls.push(tiles([-L/2,-D/2],[-L/2,D/2],0,H,6,n,(c,r)=>r===4&&c===4?uvName:uvBlank));
    plain.push(box(L+.1,.9,D+.1,WHITE,0,H-.1,0));
    plain.push(box(L+2.2,.32,D+2.2,EDGE,0,H+.8,0));
    plain.push(cap(rect(0,0,L+2,D+2),H+1.125,'#8d8f90'));
    plain.push(box(L+.3,.45,D+.3,'#8f877b',0,0,0));                       // plinth
    if(detail>0)for(let k=1;k<16;k+=2)for(const z of [D/2+.05,-D/2-.05])plain.push(box(.12,H,.12,'#a39a8d',-L/2+k*L/16,0,z));   // downpipes
    // West end: glass stair tower (x −34.5…−29, z −2…6), blank core beside it, entrance canopy.
    const tx0=-L/2-5.5,tx1=-L/2,tz0=-2,tz1=6,th=5*storey+.6;
    walls.push(...ring([[tx0,tz1],[tx1,tz1],[tx1,tz0],[tx0,tz0]],3.4,th-3.4,2.7,2.9,uvGlass));
    plain.push(box(tx1-tx0+.3,.35,tz1-tz0+.3,'#9a9d9e',(tx0+tx1)/2,th,(tz0+tz1)/2));
    walls.push(...ring([[tx0+.5,tz1],[tx1,tz1],[tx1,tz0],[tx0+.5,tz0]],0,3.4,2.5,3.4,(c)=>c%2?uvGlass:uvGlass));
    walls.push(...ring(rect(-L/2-1.6,-6.5,3.2,7),0,H+.9,3.5,storey,uvBlank));
    plain.push(box(3.4,.3,7.2,EDGE,-L/2-1.6,H+.9,-6.5));
    plain.push(box(8.6,.75,9.6,WHITE,tx0-.6,3.4,(tz0+tz1)/2));                 // canopy slab
    for(const z of [tz0-.2,tz1+.2])plain.push(cylinder(.3,.3,3.4,WHITE,tx0-4.3,0,z,detail>1?12:8));
    for(let i=0;i<3;i++)plain.push(box(3.2-i*.4,.15,9,'#b9b6ae',tx0-2.4+i*.4,0,(tz0+tz1)/2+0)); // steps
    group.add(ctx.merge(walls,ctx.material({map:A.texture(),snow:.3,glow:.8,flat:true})));
    group.add(ctx.merge(plain,ctx.material({snow:.8,flat:true})));
    return group;
  },
};
