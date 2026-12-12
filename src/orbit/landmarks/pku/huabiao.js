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

// Carved shaft (u around, v up): the coiled dragon as relief texture on white marble, not geometry
// (a tube coiled round the shaft read as a spiral band). The body is a broad scaled band winding
// 2.6 turns up the shaft with a slow sway, outlined by a soft shadow below and a highlight above;
// claws and cloud scrolls fill the field, and the head and a flaming pearl sit at the top.
function relief(c,w,h){
  c.fillStyle=MARBLE;c.fillRect(0,0,w,h);
  let s=11;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
  c.lineCap='round';c.lineJoin='round';
  // Background cloud scrolls.
  for(let i=0;i<60;i++){
    const x=rnd()*w,y=rnd()*h,r=4+rnd()*7;
    c.strokeStyle=`rgba(120,112,98,${.16+rnd()*.14})`;c.lineWidth=1.4;
    c.beginPath();c.arc(x,y,r,rnd()*6,rnd()*6+3.5);c.stroke();
  }
  // Dragon body: helix from the foot (canvas bottom) to the head (top), drawn with wrap copies.
  const turns=2.6,path=[];
  for(let i=0;i<=260;i++){const t=i/260;path.push([(t*turns*w+Math.sin(t*Math.PI*9)*w*.06),h*(.97-t*.9)]);}
  const along=(style,width,dx,dy)=>{
    c.strokeStyle=style;c.lineWidth=width;
    for(const k of [-3,-2,-1,0,1]){c.beginPath();path.forEach(([x,y],i)=>i?c.lineTo(x+k*w+dx,y+dy):c.moveTo(x+k*w+dx,y+dy));c.stroke();}
  };
  along('rgba(78,68,52,.75)',32,2,4);        // cast shadow under the relief
  along('rgba(255,253,248,.95)',28,-1.5,-2);    // lit upper edge
  along('#cfc7b5',24,0,0);                     // body
  // Scales: short arcs across the body.
  c.strokeStyle='rgba(98,86,68,.6)';c.lineWidth=1.4;
  for(let i=2;i<path.length-2;i+=2){
    const [x,y]=path[i];
    for(const k of [-3,-2,-1,0,1]){c.beginPath();c.arc(x+k*w,y,6,.2,2.9);c.stroke();}
  }
  // Dorsal ridge and claws.
  along('rgba(150,138,118,.6)',2,0,-9);
  for(let i=20;i<path.length-20;i+=34){
    const [x,y]=path[i];
    c.strokeStyle='rgba(96,86,70,.55)';c.lineWidth=3;
    for(const k of [-3,-2,-1,0,1]){c.beginPath();c.moveTo(x+k*w,y+8);c.lineTo(x+k*w+8,y+22);c.lineTo(x+k*w+14,y+20);c.stroke();}
  }
  // Head and pearl near the top.
  const [hx,hy]=path.at(-1);
  for(const k of [-1,0,1]){
    c.fillStyle='rgba(96,86,70,.5)';c.beginPath();c.ellipse(hx+k*w+2,hy+3,15,11,0,0,7);c.fill();
    c.fillStyle='#e0dacb';c.beginPath();c.ellipse(hx+k*w,hy,14,10,0,0,7);c.fill();
    c.fillStyle='rgba(96,86,70,.45)';c.beginPath();c.arc(hx+k*w+30,hy-4,6,0,7);c.fill();
  }
}

// 云板 outline in its own plane (x along the board, y up, centred on the shaft): a round cluster of
// cloud lobes on one end, a flat waist through the shaft, and a tapering tail curling up and out on
// the other (photos: the Bing image search 华表 云板 grid, $S/r112/bing_hb.jpeg; the PKU pair in
// $S/refs/pku-admin/huabiao_*.jpg show the same lobed end beside a pointed one). ≈ 2.4 m long.
function cloudBoard(T){
  const b=new T.Shape();
  b.moveTo(-.55,-.2);
  b.bezierCurveTo(-.75,-.42,-1.12,-.36,-1.12,-.1);   // lower lobe
  b.bezierCurveTo(-1.3,.0,-1.22,.38,-.98,.34);         // outer lobe
  b.bezierCurveTo(-.95,.58,-.62,.6,-.55,.38);          // upper lobe
  b.lineTo(.55,.2);
  b.bezierCurveTo(.85,.22,1.05,.32,1.25,.62);          // tail, rising
  b.bezierCurveTo(1.22,.36,1.0,.02,.55,-.14);
  b.lineTo(-.55,-.2);
  return b;
}

// Seated 犼 on the disc, facing +x of its frame: haunches, upright chest, raised head with muzzle and
// ears, straight forelegs, tail curled up behind. ≈ 0.85 m tall (photos), simple masses that keep
// the sitting-dog silhouette at 40 m.
function beast(x,y,z,face,seg){
  const f=face,P=(a,up,s=0)=>[x+a*f,y+up,z+s];
  const out=[];
  out.push(cylinder(.3,.3,.06,MARBLE,x,y,z,seg));
  out.push(sphere(.22,MARBLE,...P(-.08,.2),seg,5,1.15,.85,1.1));                 // haunches
  out.push(sphere(.17,MARBLE,...P(.05,.44),seg,5,1.0,1.55,.95));                 // chest
  out.push(sphere(.15,MARBLE,...P(.12,.7),seg,5,1.1,.95,1.0));                   // head
  out.push(box(.16,.1,.14,SHADE,...P(.27,.64),0));                               // muzzle
  for(const side of [-1,1]){
    out.push(cylinder(.045,.045,.36,MARBLE,...P(.15,.02,side*.08),5));           // forelegs
    out.push(cylinder(.05,.0,.12,MARBLE,...P(.08,.8,side*.08),4));               // ears
  }
  out.push(sphere(.08,MARBLE,...P(-.3,.34),5,4,1,1.4,1));                        // tail
  return out;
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
  // Heights from the photos scaled to the 8 m total: 云板 centred at 6.05 m, the disc 6.62–7.07 m,
  // the beast to ≈ 7.95 m; shaft ≈ 1.05 m across, disc ≈ 1.25 m.
  const base=top+1.24,head=y+6.62,shaftH=head-base;
  const shaft=lathe([[r*1.1,0],[r,.25],[r*.92,shaftH]],'#ffffff',x,base,z,seg);
  {const uv=shaft.geometry.attributes.uv,pos=shaft.geometry.attributes.position;   // v by height, not by profile point
    for(let i=0;i<uv.count;i++)uv.setY(i,pos.getY(i)/shaftH);}
  carved.push(shaft);
  // 云板: through the shaft, its broad face east-west (the pair is seen along the 办公楼 axis).
  const board=new T.ExtrudeGeometry(cloudBoard(T),{depth:.24,bevelEnabled:false,curveSegments:detail>1?6:detail?4:3});
  board.translate(0,0,-.12);
  plain.push(part(board,MARBLE,pose(x,y+6.05,z,Math.PI/2)));
  // 承露盘: a lotus tier swelling out from the shaft, then the flat round plate with a rim line.
  plain.push(lathe([[r*.9,0],[.46,.02],[.62,.1],[.68,.19],[.6,.26]],SHADE,x,head,z,seg));
  plain.push(lathe([[.6,0],[.66,.01],[.66,.17],[.6,.19],[.0,.19]],MARBLE,x,head+.26,z,seg));
  // Seated 犼, facing west, out along the axis away from 办公楼.
  plain.push(...beast(x,head+.45,z,-1,detail>1?8:6));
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
    const map=ctx.canvas(160,512,relief);
    group.add(ctx.merge(carved,ctx.material({map,snow:.5})));
    group.add(ctx.merge(plain,ctx.material({snow:.8,flat:true})));
    return group;
  },
};
