// 海淀路 in front of 南门: the street every photo of the south gate is taken from (the map ground
// outside the campus is blank). Centre line = OSM way/177353873 (tertiary, two-way), passing
// ≈ 12 m south of the gate. Cross-section (photo estimate, refs/pku-dorm/south_gate*.jpg and
// common Beijing practice): 4 m paved sidewalks, granite kerbs, an 18 m carriageway with a painted
// bike lane on each side (solid white), one dashed lane line per direction and a double yellow
// centre line. Ground only — no invented buildings across the road.
import {floor} from '../lib/facade.js';
import {atlas} from '../lib/paint.js';
import {box} from '../lib/geometry.js';

const LINE=[[-133.4,769.1],[-120.6,768.6],[16.7,763.6],[125.2,759.6],[145.9,758.9],[198.1,757.0],[207.3,756.7],[221.4,756.0],[281.1,754.1]];
const WIDTH=26,PX=24.6;   // metres across, pixels per metre in the cell

function section(c,w,h){
  const m=v=>v*PX;
  const walk=(y0,y1)=>{c.fillStyle='#b4b1a9';c.fillRect(0,m(y0),w,m(y1-y0));c.fillStyle='rgba(0,0,0,.10)';
    for(let x=0;x<w;x+=m(.5))c.fillRect(x,m(y0),1,m(y1-y0));for(let y=y0;y<y1;y+=.5)c.fillRect(0,m(y),w,1);};
  walk(0,4);walk(22,26);
  c.fillStyle='#d6d3cc';c.fillRect(0,m(4),w,m(.3));c.fillRect(0,m(21.7),w,m(.3));
  c.fillStyle='#505256';c.fillRect(0,m(4.3),w,m(17.4));
  let s=5;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let i=0;i<w*h/40;i++){const v=60+rnd()*50;c.fillStyle=`rgba(${v},${v},${v+3},.35)`;c.fillRect(rnd()*w,m(4.3)+rnd()*m(17.4),1.5,1.5);}
  c.fillStyle='#e8e6df';
  for(const y of [6.8,19.2])c.fillRect(0,m(y)-2,w,4);                       // bike lane edges
  for(const y of [10.1,15.9])c.fillRect(0,m(y)-2,m(6),4);                    // dashed lane lines (6 m on, 4 m off)
  c.fillStyle='#d9b23a';c.fillRect(0,m(12.85)-2,w,4);c.fillRect(0,m(13.15)-2,w,4);   // double yellow
}

export default {
  id:'pku-haidian-road',campus:'pku',replaces:[],
  build(ctx){
    const {THREE:T,detail}=ctx;
    const group=new T.Group();
    const A=atlas(ctx,1024);
    const uvRoad=A.add('road',256,Math.round(WIDTH*PX),section);
    const parts=[],plain=[];
    for(let i=0;i<LINE.length-1;i++){
      const [ax,az]=LINE[i],[bx,bz]=LINE[i+1],len=Math.hypot(bx-ax,bz-az),ry=-Math.atan2(bz-az,bx-ax);
      const pieces=Math.max(1,Math.round(len/20));
      for(let k=0;k<pieces;k++){
        const t0=k/pieces,t1=(k+1)/pieces,l=len/pieces;
        const mx=ax+(bx-ax)*(t0+t1)/2,mz=az+(bz-az)*(t0+t1)/2,y=ctx.ground(mx,mz)+.08;
        const f=floor(-l/2-.05,-WIDTH/2,l/2+.05,WIDTH/2,0,Math.max(1,Math.round(l/10)),1,uvRoad);
        f.matrix=new T.Matrix4().makeRotationY(ry).setPosition(mx,y,mz);
        parts.push(f);
        if(detail>0)for(const side of [-1,1]){   // kerb stones
          const kb=box(l+.1,.15,.3,'#cfccc4',0,0,side*(WIDTH/2-4.15));
          kb.matrix=new T.Matrix4().makeRotationY(ry).setPosition(mx,y,mz).multiply(kb.matrix);plain.push(kb);
        }
      }
    }
    group.add(ctx.merge(parts,ctx.material({map:A.texture(),snow:.9,wet:.8})));
    if(plain.length)group.add(ctx.merge(plain,ctx.material({snow:.8,flat:true})));
    return group;
  },
};
