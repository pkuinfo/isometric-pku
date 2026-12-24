// 中关村北大街 outside 东门 (critique 7 #7, "the asphalt sea"): the 40 m avenue in front of the
// gate (data/zhongguancun-avenue.json: west verge x ≈ 464, centre x ≈ 488, east verge x ≈ 504
// at the gate; the 成府路 junction opens at z 101–161) and what stands across it. From OSM
// (Overpass, 2026-12): the six traffic_signals nodes of the 成府路 / 中关村北大街 junction,
// 方正大厦 (way 270313356, office tower south-east of the junction), 北京大学化学学院 D 区 (way
// 295073722) on the north side of 成府路, two school blocks north of the junction (ways
// 392552186/87). Furniture the photos show (refs/pku-east-gate/east_gate_wide.jpg): the white
// centre railing, cantilever signals, arterial lamps, railings on the kerb at the crossing.
// Storey counts are estimates (the OSM outline of 方正大厦 is its whole podium, taken as 9 × 3.6 m
// so the 44 × 160 m block does not wall off the avenue; 化学学院 blocks 5–6); the pavements' street
// trees come from data/photo-trees.json. The Line 4 exits are in subway-east-gate.js.
import {dividerLine} from '../../avenue-divider.js';
import {trafficLight,railing,streetLamp,blockTexture,cityBlock} from '../lib/street.js';

const BLOCKS=[
  {pts:[[569.1,168.5],[572.6,212.8],[557.0,214.2],[561.4,288.4],[570.9,288.1],[572.6,311.3],[568.9,317.3],[563.4,321.5],[548.0,322.5],[543.5,319.1],[538.9,313.9],[538.4,305.9],[535.4,305.4],[529.1,181.5],[533.9,181.0],[538.1,173.4],[545.7,166.0],[551.7,162.7],[552.0,165.4],[557.4,166.1],[556.9,159.9],[565.0,160.4],[568.7,162.5]],levels:9,name:'方正大厦'},
  {pts:[[596.7,163.8],[597.8,183.6],[671.6,180.4],[670.7,161.2]],levels:6,name:'化学学院D区'},
  {pts:[[518.8,-41.6],[520.2,-9.4],[528.5,-9.7],[528.2,-18.1],[573.1,-20.0],[572.1,-43.9]],levels:5,name:'way/392552187'},
  {pts:[[620.9,-27.8],[621.6,-9.2],[683.8,-11.8],[683.1,-30.3]],levels:5,name:'way/392552186'},
];
const SIGNALS=[[495.6,155.6,Math.PI],[481.9,110.6,0],[516.6,119.2,-Math.PI/2],[517.1,127.6,Math.PI/2],[506.1,155.6,Math.PI],[466.9,114.5,0]];

export default {
  id:'pku-east-street',campus:'pku',replaces:[],
  build(ctx){
    const {THREE:T,detail}=ctx;
    const group=new T.Group(),plain=[],wall=[];
    for(const b of BLOCKS){const r=cityBlock(ctx,b.pts,{levels:b.levels,storey:3.6,style:'office',roof:0x5c5a56,parapet:0xa8a49c});wall.push(...r.wall);plain.push(...r.plain);}
    group.add(ctx.merge(wall,ctx.material({map:blockTexture(ctx,'office',detail),flat:true,snow:.4,glow:.6,fill:.5})));
    // Centre railing on the avenue's measured divider, open at the junction.
    for(const [from,to] of [[-40,95],[168,330]]){
      const line=dividerLine(from,to);
      for(let i=1;i<line.length;i++)railing(plain,ctx,line[i-1],line[i],detail);
    }
    for(const [x,z,ry] of SIGNALS)trafficLight(plain,ctx,x,z,ry,detail,5);
    // Kerb railings at the crossing corners (white, 1.05 m) and lamps on both verges.
    railing(plain,ctx,[466,96],[466,80],detail);railing(plain,ctx,[466,166],[466,182],detail);
    for(const z of [-30,5,40,75,185,220,255,290])streetLamp(plain,ctx,465.5,z,0,detail);
    for(const z of [-10,25,60,200,235,270,305])streetLamp(plain,ctx,504.5+(z>160?2:0),z,Math.PI,detail);
    group.add(ctx.merge(plain,ctx.material({snow:.8,flat:true})));
    return group;
  },
};
