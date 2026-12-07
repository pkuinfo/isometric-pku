// 第一体育馆 (一体; 燕京大学男生体育馆, 1920s), east of 未名湖 by the 第一体育场 field. Audit note: 比赛大厅有
// 错落的灰色屋顶、红柱粉墙和彩画 (https://fdcb.pku.edu.cn/yyww/wwxx/9793e64c44e74f3c8589a7fa573427e5.htm).
// Photos ($S/refs/yenching/yiti: Baidu 一体 set — east side from the field, the corner by the road, an end
// front): a tall granite basement with small square windows; the long middle hall carries five tall
// red-framed windows a side between red columns under a 彩画 band and a grey 庑殿 roof; at both ends a
// lower block (granite ground storey with an arched door in the end front, one white storey of paired
// windows between red columns) with its own 庑殿 roof whose ridge runs across. Plan (three parts,
// rotated 14.5°) from OSM; heights from the voxel model (17.2 m) and photo proportions, estimates.
import {atlas} from '../lib/paint.js';
import {box,cylinder,pose} from '../lib/geometry.js';
import {hall,tileMap} from '../lib/yenching.js';

const U=[-.2505,-.9681],C=[124.1,-218.36];   // long axis (pointing north) and plan centre

export default {
  id:'pku-yiti',campus:'pku',replaces:['way/240832226'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const A=atlas(ctx,1024),tilesOut=[],rest=[];
    const add=(h,m)=>{
      for(const p of h.roof.tiles)tilesOut.push({...p,matrix:m.clone().multiply(p.matrix??new T.Matrix4())});
      for(const p of h.atlasParts())rest.push({...p,matrix:m.clone().multiply(p.matrix??new T.Matrix4())});
    };
    // Middle hall: x along the gym axis, front (+z) toward the field (east).
    const mid=hall(ctx,{atlas:A,L:35.6,D:24.4,plinth:3.2,H:7.0,floor:7.0,beam:1.2,bracket:.5,ridgeY:anchor.size.y-.5,style:'wudian',columns:'all',roofDetail:Math.min(detail,1),
      front:[[7.12,'tall'],[7.12,'tall'],[7.12,'tall'],[7.12,'tall'],[7.12,'tall']],ends:[[24.4,'wall']],roof:{ridgeLength:35.6-24.4*.55}});
    add(mid,new T.Matrix4().makeTranslation(-.3,0,0));
    // End blocks: front = the end of the gym; long side (17.6 m) across the axis.
    for(const [x,len,ry] of [[24.3,13.6,Math.PI/2],[-24.0,11.8,-Math.PI/2]]){
      const b=hall(ctx,{atlas:A,L:17.6,D:len,plinth:3.2,H:4.4,floor:4.4,beam:1.0,bracket:.4,ridgeY:anchor.size.y-2.6,style:'wudian',columns:'front',roofDetail:0,
        front:[[3.52,'w2'],[3.52,'w2'],[3.52,'w2'],[3.52,'w2'],[3.52,'w2']],ends:[[len/2,'w2'],[len/2,'w2']],roof:{ridgeLength:17.6-len*.7}});
      // Arched door in the granite ground storey of the end front.
      b.plain.push(box(2.4,2.5,.12,'#5a2a20',0,0,len/2+.25));
      if(detail>0)b.plain.push({...cylinder(1.2,1.2,.12,'#5a2a20',0,2.5,len/2+.25,detail>1?14:8),matrix:pose(0,2.5,len/2+.31).multiply(new T.Matrix4().makeRotationX(Math.PI/2))});
      if(detail>0)for(const s of [-1,1])b.plain.push(box(1.0,1.0,.1,'#3c4248',s*5,1.5,len/2+.26));
      add(b,new T.Matrix4().makeTranslation(x,0,0).multiply(new T.Matrix4().makeRotationY(ry)));
    }
    // Small square basement windows along the middle hall.
    if(detail>0)for(const z of [12.45,-12.45])for(let i=0;i<5;i++)rest.push({...box(1.1,1.0,.1,'#3c4248',-.3-14.24+i*7.12,1.4,z),uv:mid.uvWhite});
    const group=new T.Group();
    group.add(ctx.merge(tilesOut,ctx.material({map:tileMap(ctx),roofTiles:1,snow:1})));
    group.add(ctx.merge(rest,ctx.material({map:A.texture(),snow:.5,glow:.6,flat:true})));
    group.position.set(C[0]+U[0]*.6,anchor.ground,C[1]+U[1]*.6);
    group.rotation.y=Math.atan2(-U[1],U[0]);   // local +x → U, local +z → east of the axis (the field)
    return group;
  },
};
