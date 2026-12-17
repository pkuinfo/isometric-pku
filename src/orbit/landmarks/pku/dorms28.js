// 28 / 29 / 30 / 32楼 — the south dormitory quarter west of 五四路: four six-storey grey-brick blocks
// with white balcony fronts under low hipped roofs.
// Sources (SOURCES.md, U10):
// - Plans: dorm.pku.edu.cn 各公寓楼平面图 (首层 / 标层 2–6层 for each block, 2018–2022). 28楼 is a C
//   open to the west, main hall and porch in the middle of the east front, a stair exit in the
//   middle of the court side; 29 and 30楼 are double-loaded bars, 19 room bays to the south with the
//   hall and steps in the south front, two stair exits on the north side, an exit at each end; the
//   30楼 标层 plan outlines a continuous balcony along the south rooms; 32楼 is a C open to the
//   north, hall in the middle of the south front, a stair exit on the court side. All four have
//   floors 1–6 (rooms 1xx–6xx).
// - Photos: Sina 实拍北京大学的学生宿舍楼 / 来北京大学的学生公寓楼转一圈 (k.sina.cn/article_6429455323_17f39b3db001007kdn.html,
//   via Bing image search 2026-12-17). The court photo has a recessed bar between two wings with a
//   brick stair bay and a door under a small tiled hood in its middle, five room bays each side:
//   the plan of 28楼's court. It shows six storeys, dark grey-brown brick, every room bay an open
//   balcony in a white frame (slab edge, solid white parapet, white cross walls), white-framed
//   windows, white grilles on the two lowest floors, and a white cornice slab.
// - Roofs: Esri World Imagery 2026-01-11: every wing has its own low hip, pale grey sheet with a
//   white eave band (sunlit slopes near white, east/west slopes about (150,155,160)); 32楼 is one
//   long hip over the bar and a square hip over each north stub.
// Estimates: bay pitch (plan: 19 bays on 66 m), storey 3.2 m, roof rise, hood size. Which room
// fronts other than the photographed court carry balconies follows the plans' room sides; the
// north (corridor-side) fronts of 29 / 30楼 and the wet-room and stair ends are drawn as plain
// brick with windows. Bikes stand by the doors as in the photos.
import * as T from 'three';
import {box,part,pose} from '../lib/geometry.js';
import {atlas} from '../lib/paint.js';
import {metres,elevation,brickWall,pane} from '../lib/campus.js';
import {hipRoof} from '../lib/facade.js';
import {bikeRow} from '../lib/forecourt.js';

const ST=3.2,LEVELS=6,BAY=3.45,PLINTH=.6;
const BRICK=[108,102,98],WHITE='#ecebe6',ROOF='#868b8e',HOOD='#4c4e52';
// doors: [x,z,main]; svc(mx,mz,ns): this wall (midpoint, runs north–south?) has no room balconies.
const BLOCKS=[
  {id:'28楼',pts:[[-14.1,504.8],[-13.4,524.1],[0.6,523.6],[1.9,562.9],[-12.1,563.4],[-11.4,581.5],[19.9,580.4],[19.3,561.7],[20.4,561.7],[19.9,546.6],[19.1,522.4],[18.0,522.4],[17.4,503.8]],
    doors:[[19.75,542.0,1],[1.25,542.9,0]],svc:(mx,mz,ns)=>ns&&(mz<523.5||mz>562.5),
    roofs:[[-14.1,504.8,19.1,523.6],[1.9,522.4,19.9,562.9],[-12.1,562.9,19.9,581.5]]},
  {id:'29楼',pts:[[-93.2,508.0],[-92.5,527.5],[-64.8,526.4],[-27.0,525.0],[-27.7,505.6]],
    doors:[[-61.7,526.3,1],[-77.4,507.4,0],[-47.5,506.3,0],[-27.35,515.22,0],[-92.85,517.7,0]],svc:(mx,mz,ns)=>ns||mz<515,roofs:[[-93.2,505.6,-27.0,527.5]]},
  {id:'30楼',pts:[[-91.0,566.7],[-90.2,586.3],[-24.5,583.5],[-25.3,564.0],[-61.6,565.5]],
    doors:[[-59.4,584.95,1],[-75.1,566.05,0],[-45.1,564.8,0],[-24.87,573.75,0],[-90.62,576.52,0]],svc:(mx,mz,ns)=>ns||mz<575,roofs:[[-91.0,564.0,-24.5,586.3]]},
  {id:'32楼',pts:[[-44.5,602.9],[-42.9,641.8],[-10.2,640.5],[22.5,639.2],[21.0,600.0],[2.2,600.8],[2.9,620.4],[-25.0,621.5],[-25.8,602.1]],
    doors:[[-8.8,640.45,1],[-9.5,621.0,0],[-35.1,602.5,0],[11.55,600.39,0]],svc:(mx,mz,ns)=>!ns&&mz<603,
    roofs:[[-44.5,602.1,-25.4,621.5],[-44.5,620.4,22.5,641.8],[2.2,600.0,22.5,621.5]]},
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
    const wall=(c,w,h,s)=>brickWall(c,0,0,w,h,{base:BRICK,course:.075,unit:[.18,.3],jitter:9,joint:'rgba(60,58,56,.5)',s});
    const LIT='rgba(66,80,88,.6)',DARK='rgba(48,56,62,.9)';
    const win=(c,x,y,w,h,lit,o={})=>{c.fillStyle='#f1f0ec';c.fillRect(x-.08,y-.08,w+.16,h+.16);pane(c,x,y,w,h,{cols:2,frame:'#f4f3ef',bar:.06,tint:lit?LIT:DARK,...o});};
    // Room bay: an open balcony in a white frame (cross wall, slab edge, solid parapet) before the
    // brick back wall with a window and the balcony door; grille: the white bars of the low floors.
    const balcony=(lit,s,grille)=>metres(BAY,ST,(c,w,h)=>{
      wall(c,w,h,s);c.fillStyle='rgba(0,0,0,.3)';c.fillRect(0,0,w,.55);                 // shade under the slab above
      win(c,.55,.55,1.45,1.5,lit);win(c,2.3,.4,.8,1.7,lit,{cols:1,rows:2});
      if(grille){c.fillStyle='#f4f4f0';for(let x=.32;x<w;x+=.17)c.fillRect(x,.22,.035,h-1.3);c.fillRect(.2,1.1,w-.2,.05);}
      c.fillStyle=WHITE;c.fillRect(0,h-1.1,w,1.1);c.fillRect(0,0,.24,h);c.fillRect(0,0,w,.2);
      c.fillStyle='rgba(0,0,0,.1)';c.fillRect(.24,h-1.1,w-.24,.05);c.fillRect(0,.2,w,.04);
    });
    const uvBal=[A.add('b0',...cell(BAY,ST),balcony(1,3,0)),A.add('b1',...cell(BAY,ST),balcony(0,4,0))];
    const uvLow=[A.add('g0',...cell(BAY,ST),balcony(0,5,1)),A.add('g1',...cell(BAY,ST),balcony(1,6,1))];
    // Plain brick bay with one white-framed window (corridor side, wet rooms, ends); stair bay.
    const uvWin=[A.add('w0',...cell(BAY,ST),metres(BAY,ST,(c,w,h)=>{wall(c,w,h,7);win(c,1.0,.8,1.4,1.55,1);})),
      A.add('w1',...cell(BAY,ST),metres(BAY,ST,(c,w,h)=>{wall(c,w,h,8);win(c,1.0,.8,1.4,1.55,0);}))];
    const uvStair=A.add('st',...cell(BAY,ST),metres(BAY,ST,(c,w,h)=>{wall(c,w,h,9);win(c,.95,1.9,1.5,1.1,1);}));
    const uvBlank=A.add('bl',...cell(BAY,ST),metres(BAY,ST,(c,w,h)=>wall(c,w,h,10)));
    const uvPlinth=A.add('pl',...cell(BAY,PLINTH),metres(BAY,PLINTH,(c,w,h)=>{c.fillStyle='#8d8a82';c.fillRect(0,0,w,h);c.fillStyle='rgba(0,0,0,.14)';for(let x=0;x<w;x+=1.1)c.fillRect(x,0,.03,h);}));
    const uvDoor=A.add('door',...cell(BAY,ST),metres(BAY,ST,(c,w,h)=>{wall(c,w,h,11);c.fillStyle='#3a2f2a';c.fillRect(.8,.75,1.85,2.45);pane(c,.9,.85,1.65,1.5,{cols:2,frame:'#3a2f2a',bar:.07,tint:DARK});c.fillStyle='rgba(0,0,0,.35)';c.fillRect(1.7,.75,.05,2.45);}));
    const uvCornice=A.add('co',8,8,(c,w,h)=>{c.fillStyle=WHITE;c.fillRect(0,0,w,h);});
    const uvWhite=A.add('white',8,8,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);});
    const walls=[],plain=[],street=[];
    for(const b of BLOCKS){
      const y0=Math.min(...b.pts.map(([x,z])=>ctx.ground(x,z))),eave=PLINTH+LEVELS*ST,P=pose(0,y0,0);
      const pts=area(b.pts)>0?[...b.pts].reverse():b.pts;   // elevation(): outward normal on the left of a→b
      const doorEdges=b.doors.map(d=>nearestEdge(b.pts,d));
      pts.forEach((a,i)=>{
        const e=pts[(i+1)%pts.length],dx=e[0]-a[0],dz=e[1]-a[1],len=Math.hypot(dx,dz);
        if(len<2)return;
        const cols=Math.max(1,Math.round(len/BAY));
        const rooms=len>=8&&!b.svc((a[0]+e[0])/2,(a[1]+e[1])/2,Math.abs(dz)>Math.abs(dx));
        // Door bay: the column under a door point on this edge; the stair windows run up above it.
        const doorCol=doorEdges.map(d=>{const t=((d.q[0]-a[0])*dx+(d.q[1]-a[1])*dz)/(len*len);return t>=0&&t<=1&&Math.hypot(d.q[0]-(a[0]+dx*t),d.q[1]-(a[1]+dz*t))<.5?Math.min(cols-1,Math.floor(t*cols)):-1;}).filter(c=>c>=0);
        const bands=[[PLINTH,uvPlinth]];
        for(let f=0;f<LEVELS;f++)bands.push([ST,(c)=>doorCol.includes(c)?(f===0?uvDoor:uvStair):
          rooms?(f<2?uvLow:uvBal)[(c*7+f*3+i)%5?0:1]:len<8?uvBlank:(c*5+f*3+i)%7===6?uvBlank:uvWin[(c*7+f+i)%4?0:1]]);
        bands.push([.45,uvCornice]);
        const parts=elevation(a,e,0,BAY,bands);for(const p of parts)p.matrix=P;walls.push(...parts);
      });
      // Roof: a white eave slab and a low pale-grey hip over each wing (aerial).
      for(const [x0,z0,x1,z1] of b.roofs){
        const w=x1-x0,d=z1-z0,rise=Math.min(w,d)*.17+.4;
        plain.push(...hipRoof(w,d,rise,.7,(x0+x1)/2,y0+eave+.45,(z0+z1)/2,ROOF,null,'#e6e5e0'));
      }
      // Doors: a small tiled hood over each (court photo); the main hall has the plan's wide steps.
      for(let k=0;k<b.doors.length;k++){
        const e=doorEdges[k],[nx,nz]=e.n,[ux,uz]=e.u,x=e.q[0],z=e.q[1],y=ctx.ground(x,z),ry=Math.atan2(-uz,ux),main=b.doors[k][2];
        const at=(o,s)=>[x+nx*o+ux*s,z+nz*o+uz*s];
        const [hx,hz]=at(.8,0);
        plain.push(...hipRoof(main?4.4:3.0,1.6,.5,.2,hx,y+PLINTH+2.75,hz,HOOD,null,'#3c3d40').map(p=>({...p,matrix:pose(hx,y+PLINTH+2.75,hz,ry).multiply(pose(-hx,-(y+PLINTH+2.75),-hz)).multiply(p.matrix)})));
        const n=main?3:2;
        for(let i=0;i<n;i++){const [sx,sz]=at(.5+i*.4,0);plain.push(box(main?6.4:3.0,.2*(n-i),.4,'#a39f98',sx,y,sz,ry));}
        if(detail>0)for(const s of [-1,1])bikeRow(street,ctx,at(1.2,s*(main?4.4:2.6)),at(1.2,s*(main?13:9)),[-nx,-nz],detail,s>0?8:9);
      }
    }
    group.add(ctx.merge([...walls,...plain.map(p=>({...p,uv:p.uv||uvWhite}))],ctx.material({map:A.texture(),snow:.6,glow:.8,flat:true,fill:.5})));
    if(street.length)group.add(ctx.merge(street,ctx.material({snow:.8,flat:true,fill:.4})));
    return group;
  },
};
