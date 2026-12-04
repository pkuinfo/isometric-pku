// 化学北楼 (原燕京大学睿楼, Murphy 1920s): twin of 外文楼 across the 办公楼 lawn, its front faces north
// onto the lawn. Photos ($S/refs/yenching/huaxue: 北京大学基建工程部 restoration photo, Baidu set) show the
// same seven column bays, 庑殿 roof and 彩画 band as 外文楼, plaque 大雅堂 (gold on black, read right to left) over the
// north door — its lettering comes from the catalog sign layer, the module only adds the board. Footprint 59.7 × 23.8 m from OSM; heights as 外文楼 (estimates).
import {lawnHall} from './waiwen.js';
export default {
  id:'pku-huaxue-north',campus:'pku',replaces:['way/226704221'],
  build(ctx){
    return lawnHall(ctx,{L:59.7,D:23.8,cx:-355.6,cz:-98.5,ry:Math.PI-.005,plaque:['','#18181a','#b8953e',4.08,3.4]});
  },
};
