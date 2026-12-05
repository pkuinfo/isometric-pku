// 中关村北大街 in front of 清华西门 (critique 7 #2): the frame opened from the street side was
// 60 % empty carriageway. What is there (OSM, Overpass 2026-12; refs/thu-gates/West_gate_of_
// Tsinghua_University_(May_2017).jpg, refs/critique7/thu_westgate_ref.jpg): the gate faces west
// onto the 4-lane street whose two carriageways (OSM ways 136968705 / 138684426, x ≈ 426 and
// 438) are split by a white steel railing, a service road (辅路, x ≈ 418) and the 海淀三山五园
// 绿道 on the west side, a bike lane along the campus wall (x ≈ 445), the 清华西路 T-junction
// (z ≈ -732) with signals at its four OSM traffic_signals nodes, the 清华大学西门 bus stop on
// the east pavement south of the gate (northbound lines 129, 305, 320, …: tsinghua.edu.cn
// 校园交通; shelter position is an estimate), sophora rows on both pavements (photo-trees.json),
// and the single-storey service blocks outside 圆明园南门 to the north-west (OSM ways
// 171504586–89, grey, storey count estimated). The railing stops at the junction and the gate
// crossing; lamp spacing (35 m) is the usual arterial pitch.
import {box} from '../lib/geometry.js';
import {bikeRow} from '../lib/forecourt.js';
import {trafficLight,railing,busShelter,streetLamp,pavement,blockTexture,cityBlock} from '../lib/street.js';

const BLOCKS=[
  {pts:[[361.3,-780.8],[357.2,-803.3],[405.0,-812.1],[409.2,-789.6]],levels:1},
  {pts:[[319.7,-810.9],[317.3,-825.3],[342.0,-829.4],[344.4,-815.0]],levels:1},
  {pts:[[310.5,-774.3],[305.5,-801.7],[354.4,-810.5],[359.4,-783.0]],levels:2},
  {pts:[[348.0,-815.7],[345.4,-830.2],[398.2,-839.6],[400.9,-825.2]],levels:1},
];

export default {
  id:'thu-west-street',campus:'thu',replaces:[],
  build(ctx){
    const {THREE:T,detail}=ctx;
    const group=new T.Group(),plain=[],wall=[];
    for(const b of BLOCKS){const r=cityBlock(ctx,b.pts,{levels:b.levels,storey:3.4,style:'office',roof:0x5c5a56,parapet:0xa8a49c});wall.push(...r.wall);plain.push(...r.plain);}
    group.add(ctx.merge(wall,ctx.material({map:blockTexture(ctx,'office',detail),flat:true,snow:.4,glow:.6,fill:.5})));
    // Centre railing between the carriageways (x ≈ 432), broken at the junction and the gate.
    railing(plain,ctx,[432,-700],[432,-722],detail);
    railing(plain,ctx,[432,-748],[432,-800],detail);
    railing(plain,ctx,[432,-660],[432,-690],detail);
    // Signals: the four OSM nodes of the 清华西路 junction; arms over the carriageway they face.
    trafficLight(plain,ctx,438.6,-719.0,Math.PI,detail);
    trafficLight(plain,ctx,426.7,-754.3,0,detail);
    trafficLight(plain,ctx,416.8,-754.4,0,detail,4);
    trafficLight(plain,ctx,403.7,-732.3,-Math.PI/2,detail,4);
    // Lamps on both pavements, the bus shelter on the east pavement south of the gate.
    for(const z of [-690,-725,-760,-795])streetLamp(plain,ctx,447.5,z,Math.PI,detail);
    for(const z of [-705,-775,-810])streetLamp(plain,ctx,413.5,z,0,detail);
    busShelter(plain,ctx,447.3,-700,Math.PI/2,detail);
    pavement(plain,ctx,446,-712,449.3,-688);
    if(detail>0){   // bikes along the campus wall either side of the gate (every photo)
      bikeRow(plain,ctx,[448.3,-760],[448.3,-745],[-1,0],detail,6);
      bikeRow(plain,ctx,[448.3,-722],[448.3,-712],[-1,0],detail,7);
    }
    group.add(ctx.merge(plain,ctx.material({snow:.8,flat:true})));
    return group;
  },
};
