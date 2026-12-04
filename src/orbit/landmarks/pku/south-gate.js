// 南门 (五四路 south end): flat concrete portal — four square grey piers ≈ 5 m high carrying a flat
// lintel with "北京大学" in dark calligraphy; three openings (centre ≈ 7 m for vehicles, ≈ 3 m each
// side), a row of flag poles on the lintel, guard booths behind. Faces south onto 海淀路.
// Evidence: $S/refs/pku-misc/South_Gate_of_Peking_University_(20171026133148).jpg and
// $S/refs/pku-dorm/south_gate.jpg (dimensions are photo estimates); position = OSM node 380722026.
import {box,cylinder} from '../lib/geometry.js';
import {atlas,plaque,granite} from '../lib/paint.js';

const AT=[124.39,747.26],CONCRETE='#9d9a92',DARK='#7f7c75';

export default {
  id:'pku-south-gate',campus:'pku',replaces:[],place:'node/380722026',at:AT,radius:14,
  build(ctx){
    const {THREE:T,detail}=ctx;
    const group=new T.Group();
    group.position.set(AT[0],ctx.ground(...AT),AT[1]);   // local +z = south
    const A=atlas(ctx,512);
    const uvSign=A.add('sign',500,70,plaque('北 京 大 学','"KaiTi","STKaiti","Noto Serif CJK SC",serif','#8f8c84','#2a2a2a'));
    const uvStone=A.add('stone',120,120,granite(CONCRETE));
    const painted=[],plain=[];
    const pierW=1.3,pierD=1.6,pierH=5.0,centre=7.2,side=3.0;
    const xs=[-(centre/2+pierW+side+pierW/2),-(centre/2+pierW/2),centre/2+pierW/2,centre/2+pierW+side+pierW/2];
    for(const x of xs){
      painted.push(box(pierW,pierH,pierD,'#ffffff',x,0,0,0,uvStone));
      plain.push(box(pierW+.3,.25,pierD+.3,DARK,x,0,0));
    }
    const span=xs[3]-xs[0]+pierW+1.2;
    painted.push(box(span,1.25,pierD+1.2,'#ffffff',0,pierH,0,0,uvStone));
    plain.push(box(span+.2,.18,pierD+1.6,DARK,0,pierH+1.07,0));
    // Name board on the south face of the lintel.
    painted.push(box(8.2,.95,.1,'#ffffff',0,pierH+.15,pierD/2+.62,0,uvSign));
    if(detail>0){
      // Flag poles with red flags, the national flag taller in the centre.
      for(let i=-4;i<=4;i++){
        const x=i*1.7,h=i?3.0:4.2;
        plain.push(cylinder(.04,.04,h,'#d8d6cf',x,pierH+1.25,0,5));
        plain.push(box(.05,.9,1.1,'#c8291f',x,pierH+1.25+h-.9,.55));
      }
      // Guard booths inside the side openings.
      for(const sx of [-1,1])plain.push(box(1.6,2.6,1.4,'#b9b5aa',sx*(centre/2+pierW+side/2),0,-pierD/2-1.2));
    }
    group.add(ctx.merge(painted,ctx.material({map:A.texture(),snow:.6,flat:true})));
    group.add(ctx.merge(plain,ctx.material({snow:.6,flat:true})));
    return group;
  },
};
