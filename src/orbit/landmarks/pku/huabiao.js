// 华表 pair west of 办公楼 (from 圆明园 安佑宫, ≤ 1742). Official: white marble, ≈ 8 m overall, on an
// eight-sided 须弥座 1.24 m high; dragons coil around the shafts; the two columns differ slightly in
// thickness (https://zys.pku.edu.cn/wwbh/wwxx/6bazys346.htm). Photos ($S/refs/pku-admin/huabiao_*.jpg):
// a low square marble terrace with balustrade panels and four corner posts carrying small seated
// beasts, the octagonal plinth on it, the carved shaft with a coiled dragon in high relief, the 云板
// cloud board crossing the shaft near the top, a round lotus 承露盘 and the crouching 犼 on top; a
// black iron railing ≈ 0.9 m high around a ≈ 6 m square. Positions are the OSM nodes (voxel models
// node/4754165059 south, node/8074560691 north); terrace and railing sizes are photo estimates.
import {box,cylinder,sphere,lathe,part,pose} from '../lib/geometry.js';

const MARBLE='#e6e2d7',SHADE='#d2cdc1',IRON='#1f2122';
const PAIR=[{x:-387.55,z:-133.0,r:.52},{x:-386.85,z:-155.65,r:.48}];   // south one slightly thicker

// Carved shaft: cloud scrolls in shallow grey relief on white marble (u around, v up).
function relief(c,w,h){
  c.fillStyle=MARBLE;c.fillRect(0,0,w,h);
  let s=11;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
  c.lineCap='round';
  for(let i=0;i<70;i++){
    const x=rnd()*w,y=rnd()*h,r=4+rnd()*9;
    c.strokeStyle=`rgba(120,112,98,${.18+rnd()*.18})`;c.lineWidth=1.5+rnd()*1.5;
    c.beginPath();c.arc(x,y,r,rnd()*6,rnd()*6+3.5);c.stroke();
    c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1;
    c.beginPath();c.arc(x-1,y-1,r*.6,0,3);c.stroke();
  }
}

function column(ctx,x,y,z,r,detail){
  const {THREE:T}=ctx,carved=[],plain=[];
  const seg=detail>1?16:detail?10:8;
  // Terrace 4.4 m square, 0.55 m, with balustrade and corner posts with beasts.
  plain.push(box(4.6,.18,4.6,SHADE,x,y,z),box(4.4,.4,4.4,MARBLE,x,y+.18,z));
  const top=y+.58;
  if(detail>0)for(const [sx,sz] of [[1,1],[1,-1],[-1,1],[-1,-1]]){
    plain.push(box(.26,.85,.26,MARBLE,x+sx*2.05,top,z+sz*2.05));
    plain.push(sphere(.17,MARBLE,x+sx*2.05,top+1.0,z+sz*2.05,6,5,1,1.2,1));
    for(const along of [0,1]){
      const px=along?x+sx*2.05:x,pz=along?z:z+sz*2.05;
      plain.push(box(along?.1:3.84,.46,along?3.84:.1,MARBLE,px,top+.06,pz));
      plain.push(box(along?.16:3.84,.08,along?3.84:.16,MARBLE,px,top+.52,pz));
    }
  }
  // Octagonal 须弥座 1.24 m: plinth, recessed waist, crowning mouldings.
  plain.push(lathe([[1.15,0],[1.15,.16],[1.0,.24],[.86,.34],[.86,.86],[1.0,.96],[1.12,1.08],[1.12,1.24],[.0,1.24]],MARBLE,x,top,z,8));
  const base=top+1.24,shaftH=8-(base-y)-1.25;
  // Shaft with gentle taper, carved map; coiled dragon as a helical tube in relief.
  const shaft=lathe([[r*1.12,0],[r,.25],[r*.92,shaftH]],'#ffffff',x,base,z,seg);
  carved.push(shaft);
  if(detail>0){
    const pts=[],turns=2.6,n=detail>1?70:36;
    for(let i=0;i<=n;i++){const t=i/n,a=t*turns*Math.PI*2;pts.push(new T.Vector3(x+Math.cos(a)*r*1.02,base+.35+t*(shaftH-1.4),z+Math.sin(a)*r*1.02));}
    const tube=new T.TubeGeometry(new T.CatmullRomCurve3(pts),n,r*.36,detail>1?6:4,false);
    carved.push(part(tube,'#f0ece2'));
    plain.push(sphere(r*.42,'#f0ece2',pts[n].x,pts[n].y+.15,pts[n].z,7,5,1.2,1,1));   // head
  }
  // 云板 cloud board through the shaft near the top.
  const cloud=new T.Shape();
  cloud.moveTo(-.85,0);cloud.bezierCurveTo(-1.05,.15,-1.0,.55,-.7,.5);cloud.bezierCurveTo(-.5,.62,-.3,.42,0,.46);
  cloud.bezierCurveTo(.3,.42,.5,.62,.7,.5);cloud.bezierCurveTo(1.0,.55,1.05,.15,.85,0);cloud.lineTo(-.85,0);
  const board=new T.ExtrudeGeometry(cloud,{depth:.14,bevelEnabled:false,curveSegments:detail>1?6:3});board.translate(0,0,-.07);
  plain.push(part(board.toNonIndexed(),MARBLE,pose(x,base+shaftH-1.15,z,Math.PI/2)));
  // 承露盘 (lotus plate) and the crouching 犼.
  const head=base+shaftH;
  plain.push(lathe([[r*.92,0],[.62,.18],[.62,.30],[.5,.36],[0,.36]],MARBLE,x,head,z,seg));
  plain.push(sphere(.28,MARBLE,x,head+.62,z-.05,7,5,.8,.85,1.2));
  plain.push(sphere(.17,MARBLE,x,head+.88,z+.2,6,5));
  plain.push(cylinder(.08,.06,.3,MARBLE,x,head+.88,z-.32,5));
  // Black iron railing, ≈ 6.2 m square, 0.9 m.
  if(detail>0){
    const R=3.1,n=4;
    for(const [ax,az,bx,bz] of [[-R,R,R,R],[R,R,R,-R],[R,-R,-R,-R],[-R,-R,-R,R]]){
      for(let i=0;i<n;i++){const t=i/n;plain.push(box(.07,.9,.07,IRON,x+ax+(bx-ax)*t,y,z+az+(bz-az)*t));}
      const len=Math.hypot(bx-ax,bz-az),ry=Math.atan2(bx-ax,bz-az);
      for(const h of [.82,.35]){const b=box(.05,.05,len,IRON,0,0,0);b.matrix=pose(x+(ax+bx)/2,y+h,z+(az+bz)/2,ry);plain.push(b);}
    }
  }
  return {carved,plain};
}

export default {
  id:'pku-huabiao',campus:'pku',replaces:['node/4754165059','node/8074560691'],
  build(ctx){
    const {THREE:T,detail}=ctx;
    const group=new T.Group(),carved=[],plain=[];
    for(const c of PAIR){
      const y=ctx.ground(c.x,c.z);
      const p=column(ctx,c.x,y,c.z,c.r,detail);carved.push(...p.carved);plain.push(...p.plain);
    }
    const map=ctx.canvas(128,512,relief);
    group.add(ctx.merge(carved,ctx.material({map,snow:.5})));
    group.add(ctx.merge(plain,ctx.material({snow:.8,flat:true})));
    return group;
  },
};
