// 第三教学楼 (三教, 刘卿楼): five-storey slab, 58 × 24 m (voxel footprint), 18.2 m. From the photo
// $S/refs/thu-modern/PKU_3jiao_liuqinglou.jpg (pkuef.org; critique-6 ref): grey-beige tile cladding
// (sunlit ≈ #b5afa6), tall white-framed 2-light windows at a regular ≈ 3.6 m pitch, a thin white
// eave slab with a deep overhang over a flat membrane roof; the west gable is blank apart from the
// "刘卿楼 Liu Qing Building" lettering, with a projecting five-storey square glass stair box
// (green-grey glazing, opening sashes) and below it the white entrance canopy on two round columns;
// a blank tile-clad core rises beside the box. An enclosed glazed sky-bridge at first-floor level
// joins the stair box to the south end of 二教's west wing (photo, left). Bikes fill the forecourt
// (not modelled). Five storeys of 3.6 m (photo: ground + 4, 18 m ≈ the voxel height; round 5 drew
// six), the box / core / bridge sizes are photo estimates; orientation (box at the west end, by the
// 二教 link) is inferred from the voxel model's entrance canopy.
import {atlas} from '../lib/paint.js';
import {box,cylinder} from '../lib/geometry.js';
import {tiles,ring,rect,cladding,windowBay,curtain} from '../lib/facade.js';
import {deck,gear,roofMaterial} from '../lib/roof.js';

const TILE='#979189',WHITE='#e9e7e1',EDGE='#4b4d50';   // the scene light lifts sunlit walls ≈ 1.3×: paints ≈ #b5afa6 in sun

export default {
  id:'pku-sanjiao',campus:'pku',replaces:['way/240825556'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group();
    group.position.set(326,anchor.ground,468);   // local x = world x (west → east), +z = south
    const A=atlas(ctx,512);
    const win=windowBay({wall:TILE,frame:'#e4e2dc',tint:'#33414a',win:[.3,.16,.4,.62],mullions:[2,1],transom:.3});
    const uvWin=A.add('win',128,128,(c,w,h)=>{win(c,w,h);c.fillStyle='rgba(60,54,48,.3)';c.fillRect(w*.03,0,2,h);});   // downpipe shadow line
    const uvGround=A.add('ground',128,128,windowBay({wall:TILE,frame:'#e4e2dc',tint:'#33414a',win:[.24,.12,.52,.7],mullions:[2,1],transom:.26}));
    const uvBlank=A.add('blank',128,128,cladding(TILE,'rgba(70,60,50,.10)',.25,.25,9));
    const uvGlass=A.add('glass',128,128,(c,w,h)=>{curtain({frame:'#c9ccc8',tint:'#5d7a74',cols:3,rows:2,alpha:.6})(c,w,h);
      c.fillStyle='rgba(235,235,230,.85)';for(const x of [.12,.62])c.fillRect(w*x,h*.58,w*.22,h*.05);});   // open hopper sashes
    const uvBridge=A.add('bridge',128,64,curtain({frame:'#bfc3c0',tint:'#5d7a74',cols:4,rows:1,alpha:.6}));
    const uvName=A.add('name',256,64,(c,w,h)=>{c.fillStyle=TILE;c.fillRect(0,0,w,h);c.fillStyle='#5a4a3a';c.textAlign='center';
      c.font=`bold ${h*.48}px "KaiTi","STKaiti","Noto Serif CJK SC",serif`;c.fillText('刘 卿 楼',w/2,h*.48);
      c.font=`${h*.2}px sans-serif`;c.fillText('Liu Qing Building',w/2,h*.85);});
    const walls=[],plain=[],decks=[];
    const L=58,D=24,storey=3.6,n=5,H=n*storey;
    // Long façades: windows; gables: blank cladding; then the thin white eave slab and the membrane roof.
    walls.push(tiles([-L/2,D/2],[L/2,D/2],0,H,16,n,(c,r)=>r===0?uvGround:uvWin));
    walls.push(tiles([L/2,-D/2],[-L/2,-D/2],0,H,16,n,(c,r)=>r===0?uvGround:uvWin));
    walls.push(tiles([L/2,D/2],[L/2,-D/2],0,H,6,n,uvBlank));
    walls.push(tiles([-L/2,-D/2],[-L/2,D/2],0,H,6,n,(c,r)=>r===3&&c===4?uvName:uvBlank));
    plain.push(box(L+2.2,.6,D+2.2,WHITE,0,H-.1,0));                       // eave slab, deep overhang
    plain.push(box(L+2.4,.2,D+2.4,EDGE,0,H+.5,0));                        // dark cap
    const roofPoly=rect(0,0,L+2,D+2);
    decks.push(deck(roofPoly,H+.72));
    plain.push(...gear(roofPoly,H+.72,{detail,seed:9,heads:1,tank:false,avoid:[[-L/2-2,-8,-L/2+4,8]]}));
    plain.push(box(L+.3,.45,D+.3,'#8f877b',0,0,0));                       // plinth
    if(detail>0)for(let k=1;k<16;k+=2)for(const z of [D/2+.05,-D/2-.05])plain.push(box(.12,H,.12,'#a39a8d',-L/2+k*L/16,0,z));   // downpipes
    // West end: square glass stair box (x −34.5…−29, z −2…6), blank core beside it, entrance canopy.
    const tx0=-L/2-5.5,tx1=-L/2,tz0=-2,tz1=6,th=H+.6;
    walls.push(...ring([[tx0,tz1],[tx1,tz1],[tx1,tz0],[tx0,tz0]],3.4,th-3.4,2.7,storey,uvGlass));
    plain.push(box(tx1-tx0+.3,.35,tz1-tz0+.3,'#9a9d9e',(tx0+tx1)/2,th,(tz0+tz1)/2));
    walls.push(...ring([[tx0+.5,tz1],[tx1,tz1],[tx1,tz0],[tx0+.5,tz0]],0,3.4,2.5,3.4,uvGlass));
    walls.push(...ring(rect(-L/2-1.6,-6.5,3.2,7),0,H+.6,3.5,storey,uvBlank));
    plain.push(box(3.4,.3,7.2,EDGE,-L/2-1.6,H+.6,-6.5));
    plain.push(box(8.6,.75,9.6,WHITE,tx0-.6,3.4,(tz0+tz1)/2));                 // canopy slab
    for(const z of [tz0-.2,tz1+.2])plain.push(cylinder(.3,.3,3.4,WHITE,tx0-4.3,0,z,detail>1?12:8));
    for(let i=0;i<3;i++)plain.push(box(3.2-i*.4,.15,9,'#b9b6ae',tx0-2.4+i*.4,0,(tz0+tz1)/2+0)); // steps
    // Sky-bridge to 二教 (photo left): a glazed box at first-floor level from the stair box west
    // face to the wing's east face ≈ 13.5 m away, dark floor and roof slabs, two round posts.
    {
      const bx0=tx0-13.5,bx1=tx0,bz0=-1.7,bz1=1.7,y0=storey,bh=3.0;
      walls.push(...ring([[bx0,bz1],[bx1,bz1],[bx1,bz0],[bx0,bz0]],y0+.3,bh-.6,3.4,bh-.6,uvBridge));
      plain.push(box(bx1-bx0,.3,bz1-bz0+.2,EDGE,(bx0+bx1)/2,y0,0),box(bx1-bx0,.3,bz1-bz0+.2,EDGE,(bx0+bx1)/2,y0+bh-.3,0));
      if(detail>0)for(const x of [bx0+3,bx0+9])plain.push(cylinder(.22,.22,y0,'#8d8f90',x,0,0,8));
    }
    group.add(ctx.merge(walls,ctx.material({map:A.texture(),snow:.3,glow:.8,flat:true})));
    group.add(ctx.merge(plain,ctx.material({snow:.8,flat:true})));
    group.add(ctx.merge(decks,roofMaterial(ctx)));
    return group;
  },
};
