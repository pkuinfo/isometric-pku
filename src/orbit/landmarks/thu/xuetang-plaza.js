import * as T from 'three';
import {box,prism} from '../lib/geometry.js';

// The raised plaza of 新清华学堂, 蒙民伟音乐厅 and 校史馆: terrace, flights, pylons and the court
// between the hall and the drum. A landmark of its own (registry: at + radius over the whole
// plaza, base = the drum's model), because as part of the drum it was only drawn while the
// drum's own box was in view: close to the concert hall the terrace, steps and pylons vanished
// and the hall's podium hung in the air. Frame = the drum's (thu/new-xuetang.js): origin at the
// drum's catalog origin, turned 3°, x east, z south.
// Reviewer round 4, Y3 b. The hall's floor stands above the road to
// the west: two broad granite flights with a landing between climb to a stone terrace in front
// of the door, and four brick pylons with dark steel cage lanterns stand in a row on the landing.
// Esri World Imagery (2026-01): terrace from the wing's south wall (z ≈ -940) to z ≈ -890; its
// west edge at x ≈ 1570; the flights at x 1565.5–1570 and 1557–1561.5 (each with its handrails
// running east–west); the four pylons on the landing at (1564,-926), (1564.5,-914), (1565,-902),
// (1565.5,-890), 12 m apart, each with a 14 m shadow. Photo tsinghua.edu.cn/info/1181/94400.htm:
// ten risers below the landing and nine above; with the two people on the landing as scale the
// flights rise ≈ 1.0 m and ≈ 0.9 m, the pylon shafts are ≈ 1.1 m square and ≈ 4.4 m tall, the
// lanterns ≈ 1.4 m; the lobby under its pale gold frame is ≈ 2.3 people (≈ 3.9 m) high; the
// flights turn the south-west corner in a curve and carry on along the south side. Not built:
// the handrails.
// South side (Y3, second pass). Five more pylons of the same design stand in a row along it:
// four aerial captures of different dates (feet clear of the tree shadow in three) put
// them at (1576,-880), (1588,-880.6), (1600,-881.2), (1612,-881.8), (1624,-882.4), ± 1-2 m,
// 12 m apart = local x -82.9 + 12 i, z 41.9. In the same tiles the handrails of the upper
// flight lie ≈ 10 m north of that row and those of the lower flight ≈ 4.5 m south of it, so
// the south landing is wider than the west one (≈ 7.6 m, the pylons in it) and the lower
// flight starts 3.6 m further out; bjd.com.cn's view from the south-west shows the same:
// the pylons on the landing, a flight below them and one behind, the steps passing the
// easternmost pylon. The flights therefore run on east to the terrace's end (x -29).
const BRICK='#97523d',OX=1656.569,OZ=-926.133,TH=1.9,LAND=1.0;

export default {
  id:'thu-xuetang-plaza',campus:'thu',replaces:[],
  build(ctx){
    const {detail,anchor}=ctx,group=new T.Group(),plain=[];
    const X0=-87,X1=-40,Z0=-18.5,Z1=32.4,STEP=0x74706a;
    // One level of the stair: the terrace outline pushed out d metres to the west and south, the
    // south-west corner rounded with that radius.
    const level=(d,y,color,s=0)=>{
      const pts=[[-29,Z0],[-29,Z1+d+s]];
      for(let i=0;i<=6;i++){const a=Math.PI/2+i/6*Math.PI/2;pts.push([X0+Math.cos(a)*d,Z1+Math.sin(a)*(d+s)]);}
      pts.push([X0-d,Z0]);
      return prism(d>0?pts:[[X1,Z0],[X1,Z1],[X0,Z1],[X0,Z0]],y,color,0,0,0);
    };
    plain.push(level(0,TH,0x7c7872),box(X1+29,TH,Z1-Z0,0x7c7872,(X1-29)/2,0,(Z0+Z1)/2));   // terrace, carried on under the drum
    for(let i=1;i<9;i++)plain.push(level(4*i/9,TH-i*(TH-LAND)/9,STEP));               // upper flight, 9 risers
    plain.push(level(8,LAND,0x7c7872,3.6));                                           // landing, wider on the south
    for(let i=1;i<10;i++)plain.push(level(8+4.5*i/10,LAND-i*LAND/10,STEP,3.6));       // lower flight, 10 risers
    for(const [x,z] of [...[-4.7,7.3,19.3,31.3].map(z=>[-92.6,z]),...[0,1,2,3,4].map(i=>[-82.9+12*i,41.9])]){
      plain.push(box(1.1,4.4,1.1,BRICK,x,LAND,z),box(1.2,.12,1.2,0x2c2a28,x,LAND+4.4,z));
      if(detail>0){
        plain.push(box(.8,1.05,.8,0xd6dad4,x,LAND+4.6,z));
        for(const [w,y] of [[1.05,4.5],[1.25,5.15],[1.45,5.8]])for(const s of [-1,1])
          plain.push(box(w,.09,.09,0x2c2a28,x,LAND+y,z+s*w/2),box(.09,.09,w,0x2c2a28,x+s*w/2,LAND+y,z));
        for(const sx of [-1,1])for(const sz of [-1,1])plain.push(box(.09,1.4,.09,0x2c2a28,x+sx*.62,LAND+4.5,z+sz*.62));
      }else plain.push(box(1.3,1.35,1.3,0xb4b8b4,x,LAND+4.5,z));   // the far lantern in the mean tone of the pale glass and its dark cage (was dark grey: it changed colour between levels)
    }
    // Court between the hall's east wall and the drum, at terrace level (aerial: one paved surface
    // with the plaza; it runs on under the drum).
    plain.push(box(49.1,TH,18.8,0x7c7872,-42.55,0,-27.9));
    group.add(ctx.merge(plain,ctx.material({snow:.8,flat:true})));
    group.position.set(OX,anchor.ground,OZ);
    group.rotation.y=3.0*Math.PI/180;
    return group;
  }
};
