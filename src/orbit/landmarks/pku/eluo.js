// 俄文楼 (Yenching hall south of 未名湖, now 燕京学堂 / Yenching Academy). Photo Commons "俄文樓.jpg"
// (葉又嘉, CC BY-SA 4.0, taken from the paved square on the west): two storeys of white plaster between
// red columns on a granite plinth, outer bays of two windows a storey with a plain white spandrel
// panel between, a wider centre bay with three windows over three doors (a double door between two
// single ones), a deep dark-blue 彩画 band with brackets, grey 筒瓦 歇山 roof (the voxel model's red
// gables; three windows a storey on the ends). Footprint 21.0 × 44.8 m from OSM; the bay count (three
// each side of the centre), storey heights and the ridge (photo proportions; the model's 13.8 m top
// looks low) are estimates.
import {hall} from '../lib/yenching.js';

export default {
  id:'pku-eluo',campus:'pku',replaces:['way/272361848'],
  build(ctx){
    const {anchor}=ctx,L=44.8,D=21,b=6.05,c=L-6*b;
    const front=[[b,'w2'],[b,'w2'],[b,'w2'],[c,'door3'],[b,'w2'],[b,'w2'],[b,'w2']];
    const h=hall(ctx,{L,D,plinth:1.0,H:7.8,floor:4.0,beam:1.5,bracket:.8,ridgeY:15.3,style:'xieshan',columns:'all',front,
      ends:[[7,'w1'],[7,'w1'],[7,'w1']],roof:{gableHalf:L/2-2.2},
      entrances:[{side:1,x:0,w:7,steps:4}]});
    const group=h.finish();
    group.position.set(-118.05,anchor.ground,43.3);group.rotation.y=-Math.PI/2+.022;   // local +z = west
    return group;
  },
};
