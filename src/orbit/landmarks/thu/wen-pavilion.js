import {pavilion} from '../lib/pavilion.js';

// 闻亭 (named for 闻一多), the bell pavilion on the wooded mound south of the 校河, north-west of
// 大礼堂 (OSM node/7988927186). From 清華大學聞亭.jpg, 聞亭古鐘.jpg and 聞亭與清華校河.jpg (葉又嘉,
// CC BY-SA 4.0): a hexagonal pavilion, six red-lacquered columns, a green 步步锦 倒挂楣子 under the
// beams, 苏式彩画 beams with a landscape 包袱 medallion and blue/green 箍头, red rafters with gold 万字
// ends, a grey-tiled 攒尖 roof with upturned corners, 垂脊 and a round 宝顶; low red-framed seat
// railings with green lattice on five sides; the old bronze bell (≈ 1.6 m, dark green-grey patina)
// hangs in the middle. The mound is rock-terraced on the river side. Plan radius 2.3 m, column
// 3.0 m and the mound (≈ 1.6 m) are estimates from the photos (bell height as scale).
export default {
  id:'thu-wen-pavilion',campus:'thu',replaces:[],
  build(ctx){
    const g=pavilion(ctx,{sides:6,R:2.3,COL:3.0,mound:1.6,bell:true});
    const {anchor}=ctx,cx=anchor.center.x,cz=anchor.center.z;
    g.position.set(cx,ctx.ground(cx,cz),cz);
    // Open (seatless) side and rock steps face south, towards the path from 大礼堂 (estimate).
    return g;
  }
};
