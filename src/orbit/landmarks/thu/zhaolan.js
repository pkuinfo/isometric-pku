import {courtyards} from './gongzi-precinct.js';

// 照澜院 (1910s–50s faculty courtyard houses south of 二校门, partly 历史建筑): single-storey grey-brick
// houses (#8A8B79) under grey tile roofs, red-painted doors and window frames with green
// 灯笼框 lattice, set round small yards and the central green (ESRI aerial: pitched roofs only).
// From refs/thu-zhaolan/*.jpg (Baidu, [B] notes) and 清華大學照瀾院.jpg. The OSM outlines (9–18 m flat
// boxes in the map) are split into wings by the same script as the 工字厅 precinct; slivers under
// 2.5 m dropped. No verandahs here: the bay is a red door or a red-framed lattice window in grey brick.
const IDS=["way/1378009826", "way/1378009799", "way/1378009800", "way/1378009813", "way/1378009814", "way/1378009815", "way/1378009823", "way/1378009824", "way/1378009827", "way/1378009828", "way/1378009829", "way/1378009830", "relation/18997426"];
const HALLS=[[-126.5,-30.6,12.2,7.0,-89.3,-1],[-103.9,-30.3,12.2,4.6,-89.3,1],[-115.2,-31.9,9.3,8.9,-89.3,1],[-115.1,-39.1,8.9,4.3,0.7,-1],[-61.8,-42.1,6.1,4.2,3.3,-1],[-62.0,-34.9,6.6,4.5,3.3,1],[-62.0,-26.9,8.9,7.5,-86.7,-1],[-51.1,-34.3,8.5,4.5,3.3,-1],[-51.5,-27.8,8.5,5.9,3.3,1],[-39.6,-27.5,14.5,5.2,3.3,1],[-36.7,-33.5,7.0,4.5,3.3,-1],[-35.9,-22.4,6.5,3.0,3.3,1],[-28.7,9.1,29.4,10.0,-83.5,-1],[-19.3,10.4,9.4,8.0,-83.5,1],[-22.8,20.6,8.0,3.4,-83.5,1],[-31.0,41.2,27.2,7.3,-85.1,-1],[-22.4,41.7,9.5,9.4,4.9,-1],[-26.3,51.8,6.8,3.4,-85.1,1],[-81.3,-27.9,25.6,7.5,1.0,1],[-82.6,-35.7,7.8,7.6,1.0,-1],[-72.5,-34.2,8.1,4.9,1.0,-1],[-71.6,-22.2,6.0,3.5,1.0,1],[-62.3,43.5,15.1,6.9,1.8,-1],[-67.3,52.3,7.2,5.7,-88.2,1],[-81.9,42.8,23.9,6.9,1.8,-1],[-78.0,51.9,7.2,5.9,-88.2,-1],[-5.4,44.5,18.8,6.9,14.8,1],[0.0,0.0,23.0,7.1,3.3,1],[1.3,-13.5,23.1,7.1,3.3,1],[2.4,-26.8,23.1,7.1,3.3,-1],[3.9,-45.6,23.0,7.1,3.3,-1],[-2.6,32.9,16.8,12.9,16.1,-1]];
// relation/18997426, the walled compound at the north-west corner of the quarter (inside OSM landuse
// 照澜院, way/1059596760; the map had it as one 19 m slab, its yards as pits in the roof). ESRI World
// Imagery shows four east–west rows of pitched grey roofs with short north–south wings round small
// yards: one hall per roof read off the image (shifted 2.5 m east onto the OSM outline, which the
// image misses by that much), lean-to sheds under 3 m left out. No photo of this compound: eave,
// ridge, brick and tile are those of the houses above (same quarter, same roofs from the air), and
// the fronts stay plain brick, with no painted doors or windows.
const WEST=[[-122.1,-8.2,13.0,7.2,2.5,1],[-104.6,-8.2,9.2,7.2,2.5,1],[-113.0,3.9,32.1,6.9,2.5,1],[-113.1,21.1,32.2,7.3,2.5,1],[-117.8,40.2,14.1,7.3,2.5,1],[-99.8,40.2,10.3,7.3,2.5,1],[-111.1,-6.1,11.4,5.3,-87.5,1],[-96.8,-3.3,11.1,5.6,-87.5,-1],[-126.9,12.8,8.0,5.0,-87.5,1],[-112.5,13.5,9.5,5.2,-87.5,1],[-96.8,13.7,9.2,5.0,-87.5,-1],[-126.5,30.5,7.6,4.2,-87.5,1],[-112.9,31.7,8.4,5.1,-87.5,1],[-96.9,31.9,11.8,5.3,-87.5,-1],[-107.8,47.9,17.9,5.7,-87.5,1],[-96.2,51.7,9.5,5.3,-87.5,-1]].map(h=>[...h,{plain:true}]);

export default {
  id:'thu-zhaolan',campus:'thu',replaces:IDS,
  build(ctx){return courtyards(ctx,{halls:[...HALLS,...WEST],verandah:false,wall:0x86877a,front(c,bw,bh){
    c.fillStyle='#86877a';c.fillRect(0,0,bw,bh);
    c.fillStyle='rgba(0,0,0,.08)';for(let y=0;y<bh;y+=.12)c.fillRect(0,y,bw,.015);
    c.fillStyle='#b3241f';c.fillRect(.7,.9,1.9,1.7);                                      // red window frame
    c.clearRect(.82,1.02,1.66,1.46);c.fillStyle='rgba(40,70,58,.6)';c.fillRect(.82,1.02,1.66,1.46);
    c.strokeStyle='#2f7a5c';c.lineWidth=.05;c.strokeRect(1.1,1.3,1.1,.9);
    c.beginPath();c.moveTo(1.65,1.02);c.lineTo(1.65,2.48);c.moveTo(.82,1.75);c.lineTo(2.48,1.75);c.stroke();
    c.fillStyle='#d8d4c8';c.fillRect(.6,.8,2.1,.1);
    c.fillStyle='#5b5c55';c.fillRect(0,bh-.3,bw,.3);
  }});}
};
