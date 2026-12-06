// 28 / 29 / 30 / 32楼 — the south dormitory quarter west of 五四路 — a TYPE-BASED ESTIMATE
// (critique 7 #5: the voxel slabs read as pale grey boxes with a window grid, no brick, no
// floors, nothing at the doors). What is known: the OSM footprints (data/campus.geojson; 28楼 and
// 32楼 are C-shaped round a court open to the west, 29/30楼 are 66 × 20 m bars facing each other
// across a court), the PKU-3D heights (22.5 m) and the models' own wall tint (data/facades.json:
// 28/29楼 ≈ #939E95 grey, 30楼 darker grey, 32楼 warm grey), six storeys of 3.2 m, and the
// entrance positions from the model (facades.json `ent`). The look is the 1980s–90s 燕园 dorm
// slab (refs/pku-dorm/dorm_balcony.jpg, south_dorm_entrance.jpg; refs/pku-daily/dorm-old/old1.jpg):
// grey-beige tile cladding with a dark plinth, one 1.5 × 1.5 m window per 3.3 m room bay with a
// white frame and a concrete sill, an air-conditioner box under every second window, laundry at
// some sills, a flat roof with a pale parapet, and at each door a flat concrete canopy over
// three steps with bikes parked along the wall on both sides. Bay pitch, canopy size, bike
// counts and the court trees (data/photo-trees.json) are estimates; no entrance-side photo of
// these four blocks was found.
import {box,pose} from '../lib/geometry.js';
import {walls,cap,bayTexture,glass} from '../lib/massing.js';
import {bikeRow,noticeBoard,bench,scooter,person} from '../lib/forecourt.js';

const ST=3.2,LEVELS=6,BAY=3.3,PLINTH=.6;
const BLOCKS=[
  {id:'28楼',pts:[[-14.1,504.8],[-13.4,524.1],[0.6,523.6],[1.9,562.9],[-12.1,563.4],[-11.4,581.5],[19.9,580.4],[19.3,561.7],[20.4,561.7],[19.9,546.6],[19.1,522.4],[18.0,522.4],[17.4,503.8]],
    tint:0xc4c7bf,doors:[[20.01,550.37],[19.47,534.38]]},
  {id:'29楼',pts:[[-93.2,508.0],[-92.5,527.5],[-64.8,526.4],[-27.0,525.0],[-27.7,505.6]],tint:0xc4c7bf,doors:[[-60.46,506.78],[-27.35,515.22]]},
  {id:'30楼',pts:[[-91.0,566.7],[-90.2,586.3],[-24.5,583.5],[-25.3,564.0],[-61.6,565.5]],tint:0xa9b0ab,doors:[[-24.87,573.75],[-90.62,576.52]]},
  {id:'32楼',pts:[[-44.5,602.9],[-42.9,641.8],[-10.2,640.5],[22.5,639.2],[21.0,600.0],[2.2,600.8],[2.9,620.4],[-25.0,621.5],[-25.8,602.1]],tint:0xc3b9b0,doors:[[-43.69,622.37],[11.55,600.39]]},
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

export default {
  id:'pku-dorms28',campus:'pku',replaces:['way/240832247','way/240832245','way/240832246','way/240825546'],
  build(ctx){
    const {THREE:T,detail}=ctx;
    const group=new T.Group();
    const px=detail>1?36:detail?22:12;
    // One room bay: tile cladding, window with white frame and sill, AC box under every second
    // window (two bays per cell so the units alternate), laundry at a third of the sills.
    const map=bayTexture(ctx,{bay:BAY*2,storey:ST,px,draw(c,bw,bh){
      c.fillStyle='#d9d7cf';c.fillRect(0,0,bw,bh);
      c.fillStyle='rgba(0,0,0,.07)';for(let x=0;x<bw;x+=.3)c.fillRect(x,0,.02,bh);for(let y=0;y<bh;y+=.3)c.fillRect(0,y,bw,.02);
      c.fillStyle='#b9b6ad';c.fillRect(0,bh-.25,bw,.25);                        // floor band
      for(let k=0;k<2;k++){
        const x=k*BAY+.9;
        c.fillStyle='#f3f2ee';c.fillRect(x-.08,.95,1.66,1.62);                 // frame
        glass(c,x,1.05,1.5,1.45,{cols:2,rows:1,frame:'#f3f2ee',bar:.05,color:k?'rgba(58,70,80,.55)':'rgba(70,84,94,.5)'});
        c.fillStyle='#c7c4bb';c.fillRect(x-.15,.85,1.8,.12);                   // sill
        if(k){c.fillStyle='#e9e9e6';c.fillRect(x+.35,.2,.8,.55);c.fillStyle='#9a9b98';c.fillRect(x+.4,.25,.7,.1);}   // AC box
        else{c.fillStyle='#d8aa5a';c.fillRect(x+.1,.45,.4,.35);c.fillStyle='#5a7fb0';c.fillRect(x+.6,.4,.3,.4);}   // laundry
      }
    }});
    const ground=bayTexture(ctx,{bay:BAY*2,storey:ST+PLINTH,px,draw(c,bw,bh){
      c.fillStyle='#d9d7cf';c.fillRect(0,0,bw,bh);
      c.fillStyle='#6d6b66';c.fillRect(0,0,bw,PLINTH);                           // dark plinth
      for(let k=0;k<2;k++){
        const x=k*BAY+.9;
        c.fillStyle='#f3f2ee';c.fillRect(x-.08,PLINTH+.9,1.66,1.62);
        glass(c,x,PLINTH+1.0,1.5,1.45,{cols:2,rows:1,frame:'#f3f2ee',bar:.05,color:'rgba(58,70,80,.55)'});
        c.fillStyle='#f6f6f2';for(let g=0;g<9;g++)c.fillRect(x+.08+g*.17,PLINTH+1.0,.03,1.45);   // security grille
      }
    }});
    const wall=[],base=[],plain=[],street=[];
    for(const b of BLOCKS){
      const y0=Math.min(...b.pts.map(([x,z])=>ctx.ground(x,z))),top=PLINTH+LEVELS*ST,P=pose(0,y0,0);
      const g=walls(b.pts,0,PLINTH+ST,{bay:BAY*2,storey:ST+PLINTH,color:b.tint});g.matrix=P;base.push(g);
      const w=walls(b.pts,PLINTH+ST,top,{bay:BAY*2,storey:ST,v0:PLINTH+ST,color:b.tint});w.matrix=P;wall.push(w);
      const r=cap(b.pts,top+.5,0x6f6d68);r.matrix=P;plain.push(r);
      const pp=walls(b.pts,top,top+.5,{color:0xe4e2dc});pp.matrix=P;plain.push(pp);
      // Entrances: canopy, steps, dark door; bikes along the wall both sides (detail ≥ 1).
      for(const d of b.doors){
        const e=nearestEdge(b.pts,d),[nx,nz]=e.n,[ux,uz]=e.u,x=e.q[0],z=e.q[1],y=ctx.ground(x,z),ry=Math.atan2(-uz,ux);
        plain.push(box(3.6,.25,2.0,0xb8b6ae,x+nx*1.0,y+PLINTH+2.6,z+nz*1.0,ry));
        plain.push(box(2.4,2.2,.12,0x3a3634,x+nx*.08,y+PLINTH+.1,z+nz*.08,ry));
        plain.push(box(3.2,.45,1.3,0x9c9a93,x+nx*.7,y,z+nz*.7,ry));
        if(detail>0){
          for(const s of [-1,1])bikeRow(street,ctx,[x+ux*s*3,z+uz*s*3],[x+ux*s*12,z+uz*s*12],[-nx,-nz],detail,s>0?8:9);
          // What the court photo shows beside every dorm door (pku_dorm_court_ref.jpg): a glazed
          // 宣传栏 by the door, scooters among the bikes, a bench under the trees, someone wheeling a bike.
          const ry=Math.atan2(nx,nz);
          noticeBoard(street,ctx,x+ux*2.4+nx*.5,z+uz*2.4+nz*.5,ry,2.4,detail);
          for(const t of [13.5,14.6])scooter(street,ctx,x+ux*t+nx*1.6,z+uz*t+nz*1.6,ry+Math.PI/2,Math.round(t));
          bench(street,ctx,x-ux*15+nx*5,z-uz*15+nz*5,ry);
          person(street,ctx,x+nx*4.5,z+nz*4.5,ry+2.4,Math.round(x));
        }
      }
    }
    group.add(ctx.merge(wall,ctx.material({map,flat:true,snow:.5,glow:.85,fill:.5})));
    group.add(ctx.merge(base,ctx.material({map:ground,flat:true,snow:.5,glow:.5,fill:.5})));
    group.add(ctx.merge(plain.concat(street),ctx.material({snow:.8,flat:true,fill:.4})));
    return group;
  },
};
