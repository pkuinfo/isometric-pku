// 静园六院: the six courtyards framing the 静园 lawn. The voxel courtyards stay (they are detailed
// models); this adds what identifies them from the lawn: each courtyard's small red gatehouse
// (灰顶红色小门楼 — grey brick jambs, a bright red door leaf, a tiny grey-tiled gable roof with
// painted beam) and the wisteria (紫藤) trellis over each gate (bloom late April – early May, leaves
// May–October, bare stems in winter: opts.vine in landmarks/index.js). The low grey "tiger-skin" rubble
// walls (灰色石砌虎皮矮墙) joining them are already in the voxel models and are kept.
// Official description: https://zys.pku.edu.cn/wwbh/wwxx/6bazys352.htm; photos
// $S/refs/pku-courts/jingyuan_*.jpg, pku-daily/jingyuan/jy1.jpg, pku-misc/Jingyuan_Garden_*.jpg.
// Gate positions = the gate structures found in the voxel models (centre of each lawn-side wall);
// gatehouse size (6.6 × 4.2 m, ridge 5.4 m) and the trellis are photo estimates.
import {atlas,caihua,door,TILE} from '../lib/paint.js';
import {box,sphere,pose} from '../lib/geometry.js';
import {roof} from '../lib/timber.js';
import {cladding} from '../lib/facade.js';

// [edge x of the lawn side, gate z, model z0, z1, facing +1 = east (west row) / -1 = west]
const COURTS=[
  [-200.6,128.5,109.8,147.2,1],[-200.4,180.7,162.6,199.8,1],[-199.3,232.5,213.7,251.6,1],     // 一 二 三院
  [-125.9,231.9,213.8,248.9,-1],[-127.1,178.9,159.2,198.8,-1],[-127.0,126.4,107.3,144.8,-1],  // 四 五 六院
];

export default {
  id:'pku-jingyuan',campus:'pku',replaces:[],
  build(ctx){
    const {THREE:T,detail}=ctx;
    const group=new T.Group();
    const A=atlas(ctx,512);
    const uvDoor=A.add('door',96,160,door(0,0,false));
    const uvBeam=A.add('beam',256,40,caihua(false,false));
    const uvBrick=A.add('brick',128,128,cladding('#82817b','rgba(40,40,40,.18)',.25,.125,7));
    const tiles=ctx.canvas(32,128,(c,w,h)=>{c.fillStyle='#5f625e';c.fillRect(0,0,w,h);c.fillStyle='#4a4d4a';for(let x=0;x<w;x+=8)c.fillRect(x,0,3,h);});
    const painted=[],plain=[],roofs=[],leaves=[];
    for(const [ex,gz,z0,z1,face] of COURTS){
      const y=ctx.ground(ex+face*2,gz),local=new T.Group();
      // Local frame for this gate: x along the wall (= −face × world z), +z towards the lawn.
      const m=new T.Matrix4().compose(new T.Vector3(ex,y,gz),new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),face>0?Math.PI/2:-Math.PI/2),new T.Vector3(1,1,1));
      const at=p=>{p.matrix=p.matrix?m.clone().multiply(p.matrix):m.clone();return p;};
      // Gatehouse: brick jambs, red door recessed, painted beam, gable roof.
      const W=6.6,Dp=4.2,zc=-1.3;   // covers the voxel gate (2.5–3.4 m behind the lawn-side edge)
      for(const s of [-1,1])painted.push(at(box(2.0,3.4,Dp,'#ffffff',s*2.2,0,zc,0,uvBrick)));
      painted.push(at(box(2.4,.6,Dp,'#ffffff',0,2.8,zc,0,uvBrick)));
      painted.push(at(box(2.1,2.8,.12,'#ffffff',0,0,zc+.2,0,uvDoor)));
      plain.push(at(box(2.5,.12,.6,'#7c7a74',0,0,zc+.7)));                       // stone threshold
      painted.push(at(box(W,.45,.2,'#ffffff',0,3.4,zc+Dp/2+.02,0,uvBeam)));
      plain.push(at(box(W+.2,.5,Dp+.2,'#7a2f24',0,3.4,zc)));
      const r=roof({width:W-.4,depth:Dp-.4,eaveY:3.9,ridgeY:5.4,overhang:.55,style:'yingshan',detail:Math.min(detail,1),
        upturn:.1,flare:.1,tileUV:[.22,.3],rafterColor:'#7a2f24'});
      for(const p of r.tiles)roofs.push(at(p));
      // Drop the palace-size 正吻 blocks (≈ 1 m) roof() puts at the ridge ends; a 门楼 has small ones.
      const kiss=p=>{const q=p.geometry.parameters;return q && [.42,.26,.22].includes(q.width) && [.95,.34,.22].includes(q.height);};
      for(const p of r.trim)if(!kiss(p))plain.push(at(p));
      for(const s of [-1,1])plain.push(at(box(.25,.35,.25,'#3c3f3c',s*(W/2-.3),5.3,0)));
      // Wisteria trellis on the lawn side of the gate: four posts, beams, a mass of vine.
      if(detail>0){
        const tz=zc+Dp/2+1.8;
        for(const sx of [-1,1])for(const sz of [-1,1])plain.push(at(box(.18,2.9,.18,'#5b4636',sx*3.6,0,tz+sz*1.4)));
        for(const sz of [-1,1])plain.push(at(box(7.6,.16,.2,'#5b4636',0,2.9,tz+sz*1.4)));
        let seed=Math.round(gz*7);const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
        const n=detail>1?30:14;
        for(let i=0;i<n;i++){
          const x=-3.7+7.4*rnd(),z=tz-1.6+3.2*rnd(),purple=rnd()<.4;
          leaves.push(at(sphere(.45+rnd()*.35,purple?'#9c88c6':(rnd()<.5?'#5d7f3a':'#6f8f44'),x,3.0+rnd()*.45,z,6,4,1.4,.6,1.2)));
          if(purple && detail>1)leaves.push(at(sphere(.16,'#b9a6dc',x,2.55,z,5,3,1,2.2,1)));   // hanging racemes
        }
        // Vine climbing the gate jambs and roof edge.
        for(const sx of [-1,1])leaves.push(at(sphere(.9,'#55763a',sx*2.7,2.0,zc+Dp/2+.2,6,4,.8,1.6,.5)));
        // Woody stems (all year; the leaves and bloom above follow the season, opts.vine): two
        // trunks twisting up the front posts, then runners along the beams and across the top.
        {
          for(const sx of [-1,1]){
            for(let k=0;k<3;k++)plain.push(at(box(.11,1.0,.11,'#4b3f35',sx*3.45+.08*Math.sin(k*2.1),k*.95,tz+1.25,.4*k)));
            plain.push(at(box(.08,.08,2.9,'#4b3f35',sx*(1.2+rnd()*1.8),3.0,tz)));
          }
          for(const sz of [-1,1])plain.push(at(box(7.2,.09,.09,'#4b3f35',0,3.02,tz+sz*1.32)));
        }
      }
    }
    group.add(ctx.merge(roofs,ctx.material({map:tiles,roofTiles:1,snow:1})));
    group.add(ctx.merge(painted,ctx.material({map:A.texture(),snow:.5,flat:true})));
    group.add(ctx.merge([...plain,...leaves],ctx.material({snow:.8,flat:true,vine:true})));
    return group;
  },
};
