// 28 / 29 / 30 / 32楼 — the south dormitory quarter west of 五四路, 1950s 燕园 dorm blocks.
// What is known: the OSM footprints (data/campus.geojson; 28楼 and 32楼 are C-shaped round a
// court open to the west, 29/30楼 are 66 × 20 m bars facing each other across a court) and the
// entrance positions from the model (data/facades.json `ent`). The look follows the court photo
// of the quarter (refs/critique7/pku_dorm_court_ref.jpg = refs/pku-dorm/south_dorm_court.jpg) and
// the Commons photo of the old women's dormitory (refs/pku-daily/dorm-old/old1.jpg, CC BY-SA 4.0
// 葉又嘉), as critique 10 #16 asked: a grey-brick (青砖) block, not the voxel model's pale slab —
// SIX storeys (r29): the 2020 dorm.pku.edu.cn 文明宿舍 list (docs/20201210094450637823.pdf) has 28楼
// rooms on floors 1–6 (e.g. 654) and 32楼 on 1–6, and data/model-reference.json records official
// six-storey plans for all four blocks (3.2 m storey, 19.2 m wall) — the four storeys taken from the
// court photo (which shows another south dorm) were wrong. One 1.5 × 1.8 m window per 3.3 m room bay in a red-brown frame
// on a stone sill, a stone plinth, a low hipped grey-tile roof on a plain eave, and at each door
// a Chinese entrance porch: a grey-tile 歇山-style hood on two red columns over three steps, the
// doors painted red. Bikes stand along the wall both sides of every porch, the gable ends carry
// Boston ivy. Bay pitch, porch size, ivy extent and bike counts are estimates. No photo identifies which of the four blocks it shows; the type is applied to all four.
import * as T from 'three';
import {box,cylinder,part,pose} from '../lib/geometry.js';
import {atlas} from '../lib/paint.js';
import {metres,elevation,brickWall,pane,letters} from '../lib/campus.js';
import {hipRoof} from '../lib/facade.js';
import {bikeRow,noticeBoard,bench,scooter,person} from '../lib/forecourt.js';

const ST=3.2,LEVELS=6,BAY=3.3,PLINTH=.7;
const BRICK=[118,121,120],FRAME='#8e3a2a',SILL='#cfc9bc',TILE='#5e6264',RED='#a8322a';
const BLOCKS=[
  {id:'28楼',pts:[[-14.1,504.8],[-13.4,524.1],[0.6,523.6],[1.9,562.9],[-12.1,563.4],[-11.4,581.5],[19.9,580.4],[19.3,561.7],[20.4,561.7],[19.9,546.6],[19.1,522.4],[18.0,522.4],[17.4,503.8]],
    doors:[[20.01,550.37],[19.47,534.38]],roofs:[[-14.1,504.8,19.1,523.6],[1.9,522.4,19.9,562.9],[-12.1,562.9,19.9,581.5]]},
  {id:'29楼',pts:[[-93.2,508.0],[-92.5,527.5],[-64.8,526.4],[-27.0,525.0],[-27.7,505.6]],doors:[[-60.46,506.78],[-27.35,515.22]],roofs:[[-93.2,505.6,-27.0,527.5]]},
  {id:'30楼',pts:[[-91.0,566.7],[-90.2,586.3],[-24.5,583.5],[-25.3,564.0],[-61.6,565.5]],doors:[[-24.87,573.75],[-90.62,576.52]],roofs:[[-91.0,564.0,-24.5,586.3]]},
  {id:'32楼',pts:[[-44.5,602.9],[-42.9,641.8],[-10.2,640.5],[22.5,639.2],[21.0,600.0],[2.2,600.8],[2.9,620.4],[-25.0,621.5],[-25.8,602.1]],
    doors:[[-43.69,622.37],[11.55,600.39]],roofs:[[-44.5,602.1,2.9,621.5],[-25.8,620.4,22.5,641.8],[2.2,600.0,22.5,621.5]]},
];

// Outward unit normal of the polygon edge nearest to p, and the point on it.
function nearestEdge(pts,p){
  let best=null;
  const s=Math.sign(pts.reduce((a,[x,z],i)=>{const [x2,z2]=pts[(i+1)%pts.length];return a+x*z2-x2*z;},0))||1;
  for(let i=0;i<pts.length;i++){
    const a=pts[i],b=pts[(i+1)%pts.length],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
    const t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dz)/(len*len)));
    const q=[a[0]+dx*t,a[1]+dz*t],d=Math.hypot(p[0]-q[0],p[1]-q[1]);
    if(!best || d<best.d)best={d,q,n:[dz*s/len,-dx*s/len],u:[dx/len,dz/len]};
  }
  return best;
}
const area=pts=>pts.reduce((s,[x,z],i)=>{const [x2,z2]=pts[(i+1)%pts.length];return s+x*z2-x2*z;},0)/2;

export default {
  id:'pku-dorms28',campus:'pku',replaces:['way/240832247','way/240832245','way/240832246','way/240825546'],
  build(ctx){
    const {detail}=ctx;
    const group=new T.Group();
    const A=atlas(ctx,detail>1?1024:512),px=detail>1?32:detail?22:12;
    const cell=(w,h)=>[Math.round(w*px),Math.round(h*px)];
    const wall=(c,w,h,s)=>brickWall(c,0,0,w,h,{base:BRICK,course:.075,unit:[.18,.3],jitter:9,joint:'rgba(70,72,70,.5)',s});
    const LIT='rgba(66,80,88,.6)',DARK='rgba(48,56,62,.9)';
    const win=(c,x,y,w,h,lit)=>{c.fillStyle=SILL;c.fillRect(x-.14,y+h,w+.28,.12);c.fillStyle=FRAME;c.fillRect(x-.1,y-.1,w+.2,h+.2);pane(c,x,y,w,h,{cols:2,rows:2,frame:FRAME,bar:.07,tint:lit?LIT:DARK});};
    // One room bay (3.3 × 3.2 m): brick, window, now and then a drying rack or an air-conditioner.
    const bay=(lit,s,extra)=>metres(BAY,ST,(c,w,h)=>{wall(c,w,h,s);win(c,.9,.75,1.5,1.8,lit);
      if(extra===1){c.fillStyle='#e9e9e6';c.fillRect(.15,1.9,.6,.5);c.fillStyle='#9a9b98';c.fillRect(.2,1.95,.5,.1);}      // AC box beside the window
      if(extra===2){c.fillStyle='#d8aa5a';c.fillRect(1.0,.2,.4,.4);c.fillStyle='#5a7fb0';c.fillRect(1.5,.15,.35,.45);}     // laundry at the sill
    });
    const uvBay=[A.add('b0',...cell(BAY,ST),bay(1,3,0)),A.add('b1',...cell(BAY,ST),bay(0,4,1)),A.add('b2',...cell(BAY,ST),bay(1,5,2)),A.add('b3',...cell(BAY,ST),bay(0,6,0))];
    const uvBlank=A.add('bl',...cell(BAY,ST),metres(BAY,ST,(c,w,h)=>wall(c,w,h,7)));
    // Boston ivy over the brick (gable ends): leaf clumps in two greens, thinning towards the top.
    const uvIvy=A.add('ivy',...cell(BAY,ST),metres(BAY,ST,(c,w,h)=>{wall(c,w,h,8);let s=19;const r=()=>(s=(s*16807)%2147483647)/2147483647;
      for(let i=0;i<260;i++){const y=r()*h,x=r()*w;if(r()<y/h*.9)continue;c.fillStyle=r()<.5?'#3f6a33':'#55803f';c.beginPath();c.arc(x,y,.08+r()*.12,0,7);c.fill();}}));
    const uvPlinth=A.add('pl',...cell(BAY,PLINTH),metres(BAY,PLINTH,(c,w,h)=>{c.fillStyle='#8d8a82';c.fillRect(0,0,w,h);c.fillStyle='rgba(0,0,0,.14)';for(let x=0;x<w;x+=1.1)c.fillRect(x,0,.03,h);c.fillRect(0,h*.5,w,.03);}));
    const uvDoor=A.add('door',...cell(BAY,ST),metres(BAY,ST,(c,w,h)=>{wall(c,w,h,9);c.fillStyle=RED;c.fillRect(.75,.5,1.8,2.7);c.fillStyle='rgba(0,0,0,.3)';c.fillRect(1.63,.5,.05,2.7);c.fillStyle='#d9c08a';c.fillRect(1.42,1.9,.08,.08);c.fillRect(1.78,1.9,.08,.08);
      c.fillStyle=SILL;c.fillRect(.6,.4,2.1,.1);}));
    const uvWhite=A.add('white',8,8,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);});
    const uvNum=(id)=>A.add('n'+id,32,32,metres(1,1,(c,w,h)=>{c.fillStyle='#2b3a6a';c.fillRect(0,0,w,h);letters(c,id.replace('楼',''),w/2,h/2,.6,'#f4f1e8');}));
    const walls=[],plain=[],street=[];
    for(const b of BLOCKS){
      const y0=Math.min(...b.pts.map(([x,z])=>ctx.ground(x,z))),eave=PLINTH+LEVELS*ST,P=pose(0,y0,0);
      const pts=area(b.pts)>0?[...b.pts].reverse():b.pts;   // elevation(): outward normal on the left of a→b
      const doorEdges=b.doors.map(d=>nearestEdge(b.pts,d));
      pts.forEach((a,i)=>{
        const e=pts[(i+1)%pts.length],len=Math.hypot(e[0]-a[0],e[1]-a[1]);
        if(len<2)return;
        const short=len<12;   // gable ends and the short court returns carry the ivy
        // Door bay: the column whose cell centre lies within 1.7 m of a door point on this edge.
        const cols=Math.max(1,Math.round(len/BAY));
        const doorCol=doorEdges.map(d=>{const t=((d.q[0]-a[0])*(e[0]-a[0])+(d.q[1]-a[1])*(e[1]-a[1]))/(len*len);return t>=0&&t<=1&&Math.hypot(d.q[0]-(a[0]+(e[0]-a[0])*t),d.q[1]-(a[1]+(e[1]-a[1])*t))<.5?Math.floor(t*cols):-1;}).filter(c=>c>=0);
        const bands=[[PLINTH,uvPlinth]];
        for(let f=0;f<LEVELS;f++)bands.push([ST,(c,n)=>(f===0&&doorCol.includes(c))?uvDoor:(short&&(c*5+f*3+i)%7<3)?uvIvy:(c*5+f*3+i)%9===8?uvBlank:uvBay[(c*7+f+i)%4]]);
        const parts=elevation(a,e,0,BAY,bands);for(const p of parts)p.matrix=P;walls.push(...parts);
      });
      // Roof: a plain eave slab, hipped grey-tile roofs over each wing (low: 17 % of the width), in
      // the tile colour: one stretched tile map per slope smeared into streaks (critique 38).
      for(const [x0,z0,x1,z1] of b.roofs){
        const w=x1-x0,d=z1-z0,rise=Math.min(w,d)*.17+.4;
        const r=hipRoof(w,d,rise,.7,(x0+x1)/2,y0+eave,(z0+z1)/2,TILE,null,'#6f6a62');
        plain.push(...r);
      }
      // Porch at each door: tile hood (4.2 × 2.6 m) on two red columns over three steps; a blue
      // number plate on the wall beside the door; bikes, scooters and a notice board (detail ≥ 1).
      for(let k=0;k<b.doors.length;k++){
        const e=doorEdges[k],[nx,nz]=e.n,[ux,uz]=e.u,x=e.q[0],z=e.q[1],y=ctx.ground(x,z),ry=Math.atan2(-uz,ux);
        const at=(o,s)=>[x+nx*o+ux*s,z+nz*o+uz*s];
        for(const s of [-1.6,1.6]){const [cx,cz]=at(2.2,s);plain.push(cylinder(.14,.14,3.0,RED,cx,y+PLINTH-.1,cz,detail?8:6));}
        const [hx,hz]=at(1.4,0);
        plain.push(box(4.6,.3,3.0,'#5a5048',hx,y+PLINTH+2.9,hz,ry));                              // eave beam
        plain.push(...hipRoof(4.6,3.0,.9,.5,hx,y+PLINTH+3.2,hz,TILE,null,'#4a4a4c'));
        for(let i=0;i<3;i++){const [sx,sz]=at(.6+i*.4,0);plain.push(box(3.6,.18*(3-i),.4,'#a39f98',sx,y,sz,ry));}
        const [px0,pz0]=at(.06,2.0);plain.push(box(.5,.5,.04,'#ffffff',px0,y+PLINTH+1.9,pz0,ry,uvNum(b.id)));
        if(detail>0){
          for(const s of [-1,1])bikeRow(street,ctx,at(1.2,s*3.2),at(1.2,s*13),[-nx,-nz],detail,s>0?8:9);
          const rb=Math.atan2(nx,nz);
          noticeBoard(street,ctx,...at(.5,-2.8),rb,2.0,detail);
          for(const t of [14,15.1])scooter(street,ctx,...at(1.6,t),rb+Math.PI/2,Math.round(t));
          bench(street,ctx,...at(5,-15),rb);
          person(street,ctx,...at(4.5,0),rb+2.4,Math.round(x));
        }
      }
    }
    group.add(ctx.merge([...walls,...plain.map(p=>({...p,uv:p.uv||uvWhite}))],ctx.material({map:A.texture(),snow:.6,glow:.8,flat:true,fill:.5})));
    if(street.length)group.add(ctx.merge(street,ctx.material({snow:.8,flat:true,fill:.4})));
    return group;
  },
};
