// 外文楼 (原燕京大学穆楼, Murphy 1920s) on the north side of the 办公楼 lawn; its twin 睿楼 = 化学北楼
// faces it across the lawn. From photos ($S/refs/yenching/waiwen: Commons "北京大学外国语学院.JPG"
// Gisling CC BY 3.0, Baidu 外文楼 set): two storeys of white plaster on a granite plinth, engaged red
// columns, a 庑殿 grey-tile roof with 正吻, two-tier blue-green 彩画 band; the lawn (south) front has
// seven column bays: three of two windows a storey either side of a wider centre bay (three windows
// over the door), a dark plaque 北京大学外国语学院 over the door. Footprint 55.4 × 20.3 m from OSM;
// storey heights, the 3-bay ends and the north side are estimates.
import {hall} from '../lib/yenching.js';

export const LAWN_HALL={plinth:.9,H:8.4,floor:4.3,style:'wudian',columns:'all'};
export function lawnHall(ctx,{L,D,cx,cz,ry,plaque}){
  const {THREE:T,anchor}=ctx,b=(L-L*.177)/6,c=L-6*b;   // centre bay ≈ 1.3 × the others (photo)
  const bays=[[b,'w2'],[b,'w2'],[b,'w2'],[c,'door'],[b,'w2'],[b,'w2'],[b,'w2']];
  const h=hall(ctx,{...LAWN_HALL,L,D,ridgeY:anchor.size.y-.5,front:bays,
    roof:{ridgeLength:L-D*.85},
    entrances:[{side:1,x:0,w:3.2,plaque}]});
  const group=h.finish();
  group.position.set(cx,anchor.ground,cz);group.rotation.y=ry;
  return group;
}

export default {
  id:'pku-waiwen',campus:'pku',replaces:['way/240832215'],
  build(ctx){
    return lawnHall(ctx,{L:55.4,D:20.3,cx:-355.9,cz:-193.55,ry:.018,plaque:['北京大学外国语学院','#2b2a26','#5fae8e']});
  },
};
