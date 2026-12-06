import * as T from 'three';
import {box,sphere,part} from '../lib/geometry.js';
import {bikeRow,person,bench} from '../lib/forecourt.js';
import {offset} from '../lib/massing.js';
import {plate,band} from '../lib/campus.js';
import {rubble,tiles} from '../lib/facade.js';
import {atlas} from '../lib/paint.js';
import {metres} from '../lib/campus.js';

// 三角地: the triangular island at the fork of the roads south of 百年讲堂, by the north-west
// corner of 新太阳. Its notice-board fence (refs pku-daily/sanjiaodi/01, 03: poster boards on iron
// frames along the island's kerb, under the pines) was removed on 31 Oct 2007, the shops round it
// were demolished on 19 Jan 2017 (澎湃新闻 2017-01-19: "规划为绿化道路，原则上不再修建新建筑"),
// and PKU's 基建工程简讯 (Dec 2017 – Mar 2018) lists "三角地围墙整治工程：完成南侧虎皮墙重新砌筑".
// So today it is what the 2010 Commons photo (PKUSanjiaodi.JPG, $S/refs/places9) already shows
// without the boards: a kerbed island of old 油松 and 圆柏 over bare earth and lawn, behind a low
// black hoop fence, now with a 虎皮墙 (rubble granite, white joints) on the south side. Outline =
// OSM way/1100981978 (leisure=garden). The pines and junipers are scene trees
// (data/photo-trees.json); fence and wall heights, the shrubs and which edge counts as "south"
// (the one facing 新太阳) are estimates. No stone or sign marks the place today (none in any photo).
// The poster wall is kept on purpose (critique 10 #5): what every alumnus remembers of 三角地 is
// the continuous run of paper-plastered notice boards along the kerb under the pines
// (refs/pku-daily/sanjiaodi/01, 03, 04 and pku_sanjiaodi_ref.jpg: boards ≈ 1.6 m high on iron
// frames, ≈ 20 m on each road side, posters overlapping edge to edge). They stand 0.6 m off the
// ground on the north and west kerbs, the sides the roads and the search frame look at.
const A=[24.19,438.73],B=[41.26,437.59],C=[25.02,457.56];
const KERB=0xa9a69e,EARTH=0x6f6150,LAWN=0x5f7a44,IRON=0x26282a,SHRUB=0x56603a;

export default {
  id:'pku-sanjiaodi',campus:'pku',replaces:[],place:'way/1100981978',at:[30.2,444.6],radius:16,
  build(ctx){
    const {detail}=ctx,g=new T.Group();
    const y0=Math.min(...[A,B,C].map(p=>ctx.ground(...p)));
    g.position.set(0,y0,0);
    const tri=[A,B,C],plain=[],walls=[];
    // Granite kerb .18 m proud of the road, island ground just inside it.
    const kerb=offset(tri,.25);
    plain.push(band(kerb,-.05,.18,KERB),plate(kerb,.18,KERB,[tri]));
    plain.push(plate(tri,.16,EARTH));
    if(detail>0){
      // Lawn patches between the trees (the island's middle stays bare under the pines).
      const inner=offset(tri,-1.4),mid=[(A[0]+B[0]+C[0])/3,(A[1]+B[1]+C[1])/3];
      const ring=inner.map(p=>[(p[0]*2+mid[0])/3,(p[1]*2+mid[1])/3]);
      plain.push(plate(inner,.17,LAWN,[ring]));
      // Low hoop fence .5 m inside the kerb (posts 1.5 m apart, top and bottom rails).
      const fence=offset(tri,-1.2);   // behind the poster boards
      for(let i=0;i<3;i++){
        if(i===1)continue;   // the B–C side has the rubble wall instead
        const a=fence[i],b=fence[(i+1)%3],len=Math.hypot(b[0]-a[0],b[1]-a[1]),ry=Math.atan2(-(b[1]-a[1]),b[0]-a[0]);
        const n=Math.max(2,Math.round(len/1.5));
        for(let k=0;k<=n;k++){const t=k/n;plain.push(box(.04,.55,.04,IRON,a[0]+(b[0]-a[0])*t,.16,a[1]+(b[1]-a[1])*t));}
        for(const h of [.62,.28])plain.push(box(len,.03,.03,IRON,(a[0]+b[0])/2,.16+h,(a[1]+b[1])/2,ry));
        if(detail>1)for(let k=0;k<n*3;k++){   // hoops: short uprights between the posts
          const t=(k+.5)/(n*3);plain.push(box(.02,.34,.02,IRON,a[0]+(b[0]-a[0])*t,.16+.28,a[1]+(b[1]-a[1])*t));
        }
      }
      // Clumps of low shrubs (forsythia / lilac) along the fence.
      const shrubs=[[.2,.15],[.55,.1],[.15,.6],[.3,.45]];
      for(const [u,v] of shrubs){
        const x=A[0]+(B[0]-A[0])*u+(C[0]-A[0])*v,z=A[1]+(B[1]-A[1])*u+(C[1]-A[1])*v;
        plain.push(sphere(.9,SHRUB,x,.7,z,detail>1?9:7,5,1,.7,1));
      }
    }
    // 虎皮墙 on the side facing 新太阳: 1.1 m, 0.45 m thick, with a cement coping.
    const len=Math.hypot(C[0]-B[0],C[1]-B[1]),ry=Math.atan2(-(C[1]-B[1]),C[0]-B[0]);
    const nx=(C[1]-B[1])/len,nz=-(C[0]-B[0])/len;   // outward (away from the island)
    const cx=(B[0]+C[0])/2+nx*.05,cz=(B[1]+C[1])/2+nz*.05;
    const wall=new T.BoxGeometry(len,1.1,.45);wall.translate(0,.55,0);
    const uv=wall.attributes.uv,pos=wall.attributes.position;
    for(let i=0;i<uv.count;i++)uv.setXY(i,(pos.getX(i)+len/2)/6,(pos.getY(i))/2.5);
    walls.push(part(wall,0xffffff,new T.Matrix4().makeRotationY(ry).setPosition(cx,.1,cz)));
    plain.push(box(len+.1,.08,.55,0xbdb8ae,cx,1.2,cz,ry));
    // Poster wall (see the header): one continuous board, 1.6 m high from 0.6 m up, 0.5 m inside
    // the kerb on the A–B (north) and C–A (west) sides, posters on the road face, dark green back,
    // iron posts every 2 m and a 5 cm cap rail. Texture: a 6 × 1.6 m paper mosaic cell.
    const A2=atlas(ctx,detail>1?512:256),posters=[];
    const uvPosters=A2.add('p',detail>1?480:240,detail>1?128:64,metres(6,1.6,(c,w,h)=>{
      c.fillStyle='#3c4a3a';c.fillRect(0,0,w,h);
      let s=41;const r=()=>(s=(s*16807)%2147483647)/2147483647;
      const paper=['#f4f1e8','#efe9d6','#f6d9d4','#f3e6a8','#dfe9f2','#f8f4ee','#e8f0dc','#f1c9c4'];
      for(let i=0;i<230;i++){
        const big=r()<.18,pw=big?.42+r()*.3:.2+r()*.1,ph=big?.6+r()*.3:.28+r()*.06,x=r()*(w+.2)-.2,y=r()*(h-ph*.6)-.02;
        c.fillStyle=paper[Math.floor(r()*paper.length)];c.fillRect(x,y,pw,ph);
        c.fillStyle='rgba(0,0,0,.08)';c.fillRect(x,y+ph-.012,pw,.012);
        if(big){c.fillStyle=r()<.5?'#c0282b':'#223a6a';c.fillRect(x+pw*.1,y+.05,pw*.8,.09);}
        c.fillStyle='rgba(40,40,46,.55)';for(let l=0;l<(big?6:3);l++)c.fillRect(x+pw*.1,y+(big?.2:.07)+l*(big?.065:.06),pw*(.5+r()*.35),.018);
      }
      c.fillStyle='rgba(0,0,0,.18)';c.fillRect(0,0,w,.03);c.fillRect(0,h-.03,w,.03);
    }));
    {
      const mid=[(A[0]+B[0]+C[0])/3,(A[1]+B[1]+C[1])/3],inner=offset(tri,-.5);
      for(const [i,j] of [[0,1],[2,0]]){   // A–B (north kerb), C–A (west kerb)
        let a=inner[i],b=inner[j];
        const ex=b[0]-a[0],ez=b[1]-a[1],nx=-ez,nz=ex;   // tiles(): outward normal = left of a→b
        if(nx*((a[0]+b[0])/2-mid[0])+nz*((a[1]+b[1])/2-mid[1])<0)[a,b]=[b,a];
        const len=Math.hypot(ex,ez),ry=Math.atan2(-(b[1]-a[1]),b[0]-a[0]),cx=(a[0]+b[0])/2,cz=(a[1]+b[1])/2;
        const ox=-(b[1]-a[1])/len,oz=(b[0]-a[0])/len;   // outward unit normal
        posters.push(tiles([a[0]+ox*.04,a[1]+oz*.04],[b[0]+ox*.04,b[1]+oz*.04],.16+.6,1.6,Math.max(1,Math.round(len/6)),1,uvPosters));
        plain.push(box(len,1.6,.06,0x3c4a3a,cx,.16+.6,cz,ry),box(len+.1,.05,.14,IRON,cx,.16+2.2,cz,ry));
        const n=Math.max(2,Math.round(len/2));
        for(let k=0;k<=n;k++){const t=k/n;plain.push(box(.06,2.25,.06,IRON,a[0]+(b[0]-a[0])*t-ox*.06,.16,a[1]+(b[1]-a[1])*t-oz*.06));}
      }
    }
    // Lived-in (critique 9 #13): bikes nose-in to the kerb on the road sides (every day, as the
    // 2004 and 2010 photos show the island used from the road), a bench on the 新太阳 side and a
    // few people on the corner. World coordinates, placed in a sibling group; counts are estimates.
    const life=[];
    if(detail>0){
      bikeRow(life,ctx,[A[0]+1.5,A[1]-1.4],[B[0]-1.5,B[1]-1.4],[0,-1],detail,2);
      const ux=(C[0]-A[0]),uz=(C[1]-A[1]),l=Math.hypot(ux,uz);
      bikeRow(life,ctx,[A[0]-1.4+ux/l*2,A[1]+uz/l*2],[A[0]-1.4+ux/l*(l-3),A[1]+uz/l*(l-3)],[-1,0],detail,6);
      bench(life,ctx,34.5,449.2,Math.atan2(-(C[1]-B[1]),C[0]-B[0])+Math.PI);
      [[22.2,436.5,.4],[44,440,-1.2],[27,460,2.6],[42.5,452,1.9]].forEach(([x,z,ry],i)=>person(life,ctx,x,z,ry,i));
    }
    g.add(ctx.merge(plain,ctx.material({flat:true,lawn:true,snow:.9})));
    g.add(ctx.merge(posters,ctx.material({map:A2.texture(),flat:true,snow:.2,fill:.5})));
    if(life.length){const lg=new T.Group();lg.add(ctx.merge(life,ctx.material({snow:.9,flat:true,fill:.4})));lg.position.y=-y0;g.add(lg);}
    if(detail>0){
      const map=ctx.canvas(384,160,(c,w,h)=>rubble(c,w,h));
      map.wrapS=map.wrapT=T.RepeatWrapping;
      g.add(ctx.merge(walls,ctx.material({map,color:0xa9a59d,flat:true,snow:.4})));
    }else g.add(ctx.merge(walls.map(p=>({...p,color:0x8e8a82})),ctx.material({flat:true,snow:.4})));
    return g;
  },
};
