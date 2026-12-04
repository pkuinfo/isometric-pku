import {pavilion} from '../lib/pavilion.js';

// 荷塘月色亭 (1982), on the earth hill east of the 近春园 lotus pond (tsinghua.edu.cn/zjqh/xyfg/xyjg.htm);
// placed at the OSM 荷塘月色 node/9756407865 on that hill — the exact spot is an estimate. From
// 荷塘月色亭.jpg (葉又嘉, CC BY-SA 4.0): a hexagonal pavilion like 闻亭 — six red columns, 苏式 beams,
// green lattice 倒挂楣子 and seat railings, grey 攒尖 roof with upturned corners and a tall 宝顶 —
// on a stone base with steps, with the black board 荷塘月色 (gold characters, read right→left)
// under the front beam; no bell. Sizes and the side it opens to (towards the pond) are estimates.
export default {
  id:'thu-moonlight-pavilion',campus:'thu',replaces:[],
  build(ctx){
    const g=pavilion(ctx,{sides:6,R:2.2,COL:2.9,mound:1.0,board:'色月塘荷'});
    const {anchor}=ctx,cx=anchor.center.x,cz=anchor.center.z;
    g.position.set(cx,ctx.ground(cx,cz),cz);
    g.rotation.y=-135*Math.PI/180;   // open side towards the pond (north-west)
    return g;
  }
};
