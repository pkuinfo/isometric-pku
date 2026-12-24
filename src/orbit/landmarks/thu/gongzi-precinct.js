import {box,part,pose} from '../lib/geometry.js';
import {bayTexture} from '../lib/massing.js';

// The 工字厅 / 古月堂 precinct (熙春园 courtyards west and south of 水木清华): every building here is a
// single-storey Qing courtyard hall — grey 筒瓦 硬山 roofs, red columns along a shallow front
// verandah, red-framed green lattice above a grey-brick dado, grey brick back and gable walls
// (critique #1; aerial: ESRI World Imagery shows only pitched grey roofs around small yards).
// The map had them as 9–20 m flat slabs and 古月堂 as one 23 m block. Each OSM footprint is split
// into rectangles (L/U plans → wings) by a script over plans.json; ridges run along the long side.
// Halls running east–west face south (坐北朝南); north–south side halls face the more open side.
// 古月堂's OSM outline is the whole compound, so it is built as four halls round a yard with a
// 垂花门 on the south. Eave 3.4 m, ridge from a ~30° pitch (≈ 5.5–6.5 m) — estimates, no survey.
const HALLS=[[1.8,-32.2,19.1,8.6,-5.0,1],[59.7,-74.0,13.6,6.5,-4.9,1],[34.8,-74.5,31.3,6.2,-4.6,1],[34.6,-47.5,26.7,7.4,-4.6,1],[22.9,-60.4,20.0,5.4,85.4,-1],[130.1,-62.5,9.2,8.7,86.7,1],[119.3,-70.0,29.3,6.9,-3.3,1],[120.2,-27.9,25.0,7.6,-3.5,1],[119.6,-50.6,23.6,7.2,-3.5,1],[128.6,-39.9,15.3,6.8,86.5,1],[61.3,-47.6,17.6,6.8,-4.8,1],[47.9,-35.0,14.1,9.3,86.1,1],[131.2,-4.1,36.1,7.4,86.0,-1],[119.4,-5.7,15.9,6.8,-4.0,1],[119.3,11.6,18.5,6.6,-4.0,1],[62.6,-21.6,19.4,7.3,-2.4,1],[62.7,-1.2,19.1,7.5,-3.9,1],[42.0,5.4,17.8,8.4,-3.7,1],[41.2,-16.9,18.1,7.8,-2.5,1],[88.9,-19.1,23.6,7.9,-4.3,1],[105.1,-3.1,18.6,6.3,86.3,1],[78.5,-1.9,17.9,7.2,85.9,-1],[91.9,13.8,30.8,9.2,-3.3,1]];
const IDS=['way/856849934',...Array.from({length:16},(_,i)=>'way/'+(1059165152+i))];
const GREY=0x7d7c77,STONE=0x9a968d,TILE=0x5e605d,RIDGE=0x4c4e4c,RED=0x8e2a1f,BAY=3.3,EAVE=3.4,BASE=.45;

export default {
  id:'thu-gongzi-precinct',campus:'thu',replaces:IDS,
  build(ctx){return courtyards(ctx,{halls:HALLS,guyuetang:true});}
};

// Shared by other single-storey courtyard precincts (照澜院): opts.halls rows
// [cx,cz,len,depth,angleDeg,front], opts.front(c,bay,eave) bay painter, opts.verandah (default true),
// opts.wall grey-brick colour, opts.guyuetang adds the 古月堂 compound. A 7th field {plain:true} leaves
// the front as plain brick (no bay painting: houses whose fronts are in no photo).
export function courtyards(ctx,opts){
  {
    const {THREE:T,detail,anchor}=ctx;
    const g=new T.Group(),tiles=[],fronts=[],plain=[];
    const tileMap=ctx.canvas(64,64,(c,w,h)=>{
      // 0.6 × 0.6 m: two barrel-tile ribs with shadowed gutters, a course line.
      c.fillStyle='#6a6c69';c.fillRect(0,0,w,h);
      for(let i=0;i<2;i++){const x=i*w/2;c.fillStyle='#4f514f';c.fillRect(x,0,w*.12,h);c.fillStyle='#7b7d7a';c.fillRect(x+w*.14,0,w*.2,h);c.fillStyle='#8a8c88';c.fillRect(x+w*.2,0,w*.08,h);}
      c.fillStyle='rgba(0,0,0,.18)';c.fillRect(0,h*.92,w,h*.08);
    });
    tileMap.wrapS=tileMap.wrapT=T.RepeatWrapping;
    const frontMap=bayTexture(ctx,{bay:BAY,storey:EAVE,px:detail>1?40:24,draw:opts.front||function(c,bw,bh){
      c.fillStyle='#7a7974';c.fillRect(0,0,bw,bh);                       // grey brick dado
      c.fillStyle='#8f2b20';c.fillRect(0,0,.28,bh);                     // red post at the bay line
      c.fillStyle='#8f2b20';c.fillRect(.28,.95,bw-.28,bh-.95);            // red window frame
      c.clearRect(.45,1.1,bw-.62,bh-1.75);c.fillStyle='rgba(38,74,60,.62)';c.fillRect(.45,1.1,bw-.62,bh-1.75);
      c.strokeStyle='#2f7a5c';c.lineWidth=.05;                           // 步步锦 lattice, simplified
      for(let x=.45;x<bw-.2;x+=.32){c.beginPath();c.moveTo(x,1.1);c.lineTo(x,bh-.65);c.stroke();}
      for(let y=1.1;y<bh-.6;y+=.36){c.beginPath();c.moveTo(.45,y);c.lineTo(bw-.17,y);c.stroke();}
      c.fillStyle='#1f4f8a';c.fillRect(0,bh-.5,bw,.22);c.fillStyle='#2d7a57';c.fillRect(0,bh-.28,bw,.16);   // beam with blue/green paint
      c.fillStyle='#c9a54a';c.fillRect(bw*.42,bh-.48,bw*.16,.18);
    }});
    const hall=(cx,cz,L,D,deg,front,{gate=false,both=false,plain:bare=false}={})=>{
      const ridge=EAVE+BASE+Math.min(3.6,D/2*.62),eave=EAVE+BASE,o=.75,m=pose(cx,0,cz,-deg*Math.PI/180+(front<0?Math.PI:0));
      const add=(list,p)=>{p.matrix=p.matrix?m.clone().multiply(p.matrix):m.clone();list.push(p);};
      add(plain,box(L+.7,BASE,D+.7,STONE,0,0,0));
      const verandah=detail>0 && opts.verandah!==false?1.1:0,wallZ=D/2-verandah;
      // Back + gables in grey brick; the front is the painted bay wall.
      add(plain,box(L,EAVE,D-verandah*(both?2:1),opts.wall??GREY,0,BASE,both?0:-verandah/2));
      for(const s of bare?[]:both?[1,-1]:[1]){
        const fg=new T.PlaneGeometry(L,EAVE);fg.translate(0,EAVE/2,0);
        const uv=fg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*L/BAY,uv.getY(i));
        add(fronts,part(fg,0xffffff,pose(0,BASE,s*(wallZ+.02),s>0?0:Math.PI)));
        if(verandah){
          const n=Math.max(2,Math.round(L/BAY));
          for(let i=0;i<=n;i++)add(plain,box(.26,EAVE,.26,RED,-L/2+.2+i*(L-.4)/n,BASE,s*(D/2-.2)));
          add(plain,box(L,.42,.3,0x1f4f8a,0,BASE+EAVE-.42,s*(D/2-.2)));
        }
      }
      // 硬山 roof: two tiled slopes with eave overhang front and back, gable walls flush, ridge.
      const slope=(sz)=>{
        const ge=new T.BufferGeometry(),x=L/2+.25,z0=sz*(D/2+o),y0=eave-o*(ridge-eave)/(D/2);
        const run=Math.hypot(D/2+o,ridge-y0);
        const P=[[-x,y0,z0],[x,y0,z0],[x,ridge,0],[-x,ridge,0]],U=[[0,0],[2*x/.6,0],[2*x/.6,run/.6],[0,run/.6]];
        const idx=sz>0?[0,1,2,0,2,3]:[0,2,1,0,3,2];
        ge.setAttribute('position',new T.Float32BufferAttribute(idx.flatMap(k=>P[k]),3));
        ge.setAttribute('uv',new T.Float32BufferAttribute(idx.flatMap(k=>U[k]),2));
        ge.computeVertexNormals();
        add(tiles,part(ge,0xffffff));
      };
      slope(1);slope(-1);
      for(const s of [-1,1]){
        const sh=new T.Shape([new T.Vector2(-D/2-.1,eave),new T.Vector2(D/2+.1,eave),new T.Vector2(0,ridge+.05)]);
        const ge=new T.ExtrudeGeometry(sh,{depth:.5,bevelEnabled:false});ge.rotateY(Math.PI/2);ge.translate(s*(L/2+.25)-.25,0,0);
        add(plain,part(ge,GREY));
      }
      add(plain,box(L+.6,.38,.42,RIDGE,0,ridge-.12,0));
      if(detail>1)for(const s of [-1,1])add(plain,box(.5,.62,.5,RIDGE,s*(L/2+.1),ridge-.12,0));
      if(gate){
        // 垂花门: a small gabled gate pavilion standing proud of the south hall, red posts.
        add(plain,box(3.6,BASE+.1,3.2,STONE,0,0,D/2+1.2));
        for(const x of [-1.4,1.4])for(const z of [D/2,D/2+2.4])add(plain,box(.24,3.2,.24,RED,x,BASE,z));
        add(plain,box(3.4,.4,3,0x1f4f8a,0,BASE+3.2,D/2+1.2));
        add(plain,box(4.2,.35,3.8,TILE,0,BASE+3.6,D/2+1.2),box(4.3,.3,.4,RIDGE,0,BASE+4.6,D/2+1.2));
        const roofG=new T.CylinderGeometry(1.9,1.9,4.2,3,1);roofG.rotateZ(Math.PI/2);roofG.scale(1,.5,1);
        add(plain,part(roofG,TILE,pose(0,BASE+4.05,D/2+1.2)));
      }
    };
    for(const [cx,cz,L,D,deg,front,own] of opts.halls){
      // Courtyard rule: east–west halls face south; side halls keep the open-side guess.
      // Halls on the 水木清华 pond edge show lattice fronts to the water as well.
      // An optional 7th field {front?,both?} overrides the rule (garden halls, 近春园).
      if(own)hall(cx,cz,L,D,deg,own.front??front,{both:!!own.both,plain:!!own.plain});
      else hall(cx,cz,L,D,deg,Math.abs(deg)<45?1:front,{both:Math.abs(deg)<45 && cz<-65});
    }
    // 古月堂 compound (51.9 × 28.5 m, rotated −3.9°): main hall north, 倒座 with the 垂花门 south,
    // side halls east and west, an open paved yard in the middle.
    if(opts.guyuetang){
    const a=-3.9*Math.PI/180,rot=(x,z)=>[x*Math.cos(a)-z*Math.sin(a),x*Math.sin(a)+z*Math.cos(a)];
    const gy=(x,z,L,D,deg,front,o)=>{const [wx,wz]=rot(x,z);hall(wx,wz,L,D,deg,front,o);};
    gy(0,-10.2,51.9,8,-3.9,1);
    gy(0,11.2,51.9,6,-3.9,-1,{gate:true});
    gy(-22.9,.5,14.4,6,86.1,1);
    gy(22.9,.5,14.4,6,86.1,-1);
    {const [px,pz]=rot(0,.5);plain.push(box(36,.08,13,0x8e8a82,px,.02,pz,-a));}
    }
    g.add(ctx.merge(tiles,ctx.material({map:tileMap,snow:1,flat:true})));
    g.add(ctx.merge(fronts,ctx.material({map:frontMap,snow:.2,glow:.6})));
    g.add(ctx.merge(plain,ctx.material({snow:.8,flat:true})));
    g.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    return g;
  }
}
