import {box,cylinder,part,pose} from '../lib/geometry.js';
import {walls,cap,coping,rect,bayTexture,brickFill,glass,signTexture,panel} from '../lib/massing.js';
import {deck,gear,roofMaterial} from '../lib/roof.js';

// 观畴园 (清华大学饮食广场, 3 floors, 13 250 m², north of the 西大操场; tsinghua.edu.cn/ysfwzx).
// From 清華大學萬人食堂_观畴园.jpg (葉又嘉, CC BY-SA 4.0): orange-red face brick with thin white stone
// string courses and white copings; two brick corner pylons, taller than the main block, frame a
// two-storey recessed glass curtain wall with a white round column, under a solid brick band; a
// steel-and-glass canopy with tie rods over the doors, a white membrane canopy beside it, granite
// plinth and a broad flight of steps; the name 观畴园 in raised bronze characters down the pylon.
// The entrance front is put on the east side (paved forecourt there in the aerial) — orientation is
// an estimate, as are the window grid of the side walls and storey height (4.3 m).
// Round 34 (critique 32): the old brick rendered salmon (≈ #e9876a lit); the photo's face brick in
// full sun is a deep terracotta (≈ #b85a3c lit, #9c4a32 shade), so the swatches drop ≈ 20 %.
const BRICK=['#994b31','#8f452e','#a05236','#8a422c','#964a30'];
const W=33.8,D=27.7,H=13.2,PY=15.6,STOREY=4.3;

export default {
  id:'thu-guanchou',campus:'thu',replaces:['way/33432033'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const g=new T.Group(),win=[],plainBrick=[],curtain=[],plain=[];
    // Side-wall bay: brick, white string course at each floor line, a tall window with white sill.
    const winMap=bayTexture(ctx,{bay:3.6,storey:STOREY,px:detail>1?48:28,draw(c,bw,bh){
      brickFill(c,0,0,bw,bh,{colors:BRICK});
      c.fillStyle='#e9e5dc';c.fillRect(0,0,bw,.14);
      glass(c,1.05,1.0,1.5,2.5,{cols:2,rows:2,frame:'#3b3936',bar:.07});
      c.fillStyle='#ebe7de';c.fillRect(.95,.86,1.7,.14);
    }});
    const brickMap=bayTexture(ctx,{bay:3.6,storey:STOREY,px:detail>1?48:28,draw(c,bw,bh){
      brickFill(c,0,0,bw,bh,{colors:BRICK,seed:9});c.fillStyle='#e9e5dc';c.fillRect(0,0,bw,.12);
    }});
    const glassMap=bayTexture(ctx,{bay:1.95,storey:4.3,px:40,draw(c,bw,bh){
      glass(c,0,0,bw,bh,{color:'rgba(46,62,70,.5)',frame:'#8e9497',bar:.08,cols:1,rows:1});
      c.fillStyle='#8e9497';c.fillRect(0,2.2,bw,.06);
    }});
    // Main block (east face between the pylons is the glass front).
    const body=rect(-W,-D,W,D);
    win.push(walls(body,0,H,{bay:3.6,storey:STOREY,skip:i=>i===1}));
    // Membrane roof (lib/roof.js) under the plant blocks below; drains and a couple of vents only.
    const decks=[deck(body,H)];
    plain.push(...coping(body,H,.45,0xe6e2d8,.12));
    plain.push(...gear(body,H,{detail,seed:7,heads:0,rows:0,tank:false,avoid:[[-12,-18,8,6],[-27,-16,-14,0],[-21,15,6,21]]}));
    // Pylons at the east corners, proud of the front by 0.6 m, granite plinth.
    for(const s of [-1,1]){
      const p=rect(W-8.2,s>0?19.5:-D-.4,W+.6,s>0?D+.4:-19.5);
      plainBrick.push(walls(p,1.1,PY,{bay:3.6,storey:STOREY,v0:1.1}));
      plain.push(...coping(p,PY,.55,0xe6e2d8,.14),cap(p,PY,0x8d8b86));
      plain.push(...[walls(p.map(([x,z])=>[x+(x>0?.08:-.08),z+(z>0?.08:-.08)]),0,1.1,{color:0x8f8c86})]);
    }
    // Curtain wall under the brick band (reviewer round 4, Y8 b). It is not flat: in zhihu 485977344
    // (THAD, the whole front from the south-east) and sohu 249684038 (close, from the east) the glass
    // stands deep under the soffit beside the south pylon, behind the white column, and sweeps
    // forward in a curve until it meets the fascia line a little past the middle of the front; from
    // there to the north pylon it runs just behind the fascia. Recess 4.3 m at the south end, 0.5 m
    // along the north part: read off the soffit depth in the two photos (± 0.7 m). The column stands
    // close to the south pylon (≈ 1/6 along the front), not at 1/3 as before.
    const rx=W-4.5,recess=t=>.5+3.8*Math.max(0,1-t/.62)**2;   // t: 0 at the south pylon → 1 at the north
    {
      const n=detail?26:10,pos=[],uv=[];let len=0;
      for(let i=0;i<n;i++){
        const t0=i/n,t1=(i+1)/n,x0=W-recess(t0),x1=W-recess(t1),z0=19.5-39*t0,z1=19.5-39*t1,l=Math.hypot(x1-x0,z1-z0);
        const u0=len/1.95,u1=(len+l)/1.95;len+=l;
        pos.push(x0,0,z0,x1,0,z1,x1,8.6,z1,x0,0,z0,x1,8.6,z1,x0,8.6,z0);
        uv.push(u0,2,u1,2,u1,0,u0,2,u1,0,u0,0);
      }
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
      curtain.push({geometry:g,color:0xffffff});
      if(detail>0)for(let k=1;k<10;k++){const t=k/10;plain.push(box(.1,8.6,.1,0x8e9497,W-recess(t)+.08,0,19.5-39*t));}
    }
    plainBrick.push(walls([[W,-19.5],[W,19.5],[rx,19.5],[rx,-19.5]],8.6,H,{bay:3.6,storey:STOREY,skip:i=>i!==0,v0:8.6}));
    plain.push(cap(rect(rx,-19.5,W,19.5),8.6,0xe4e1d9,true),box(4.5,.2,39,0xe4e1d9,rx+2.25,8.4,0));
    plain.push(cylinder(.6,.6,8.6,0xe8e4da,W-.9,0,13,detail>1?16:8));
    // Forecourt: entrance landing and a broad flight up to the doors.
    plain.push(box(4.7,.75,39,0xa8a49b,rx+2.35,0,0));
    for(let i=0;i<5;i++)plain.push(box(.38*(5-i),.15,39+(5-i)*.6,0xb0aca3,W+.38*(5-i)/2,i*.15,0));
    // Glass canopy with tie rods over the doors (south part, by the column) and the white membrane canopy (north).
    plain.push(box(3.6,.14,15,0xc4d0d2,W+1.6,4.2,11.5));
    if(detail>1)for(const z of [16,7]){
      const rod=new T.CylinderGeometry(.03,.03,4.6,4);rod.rotateZ(Math.atan2(3.2,3.4));
      plain.push(part(rod,0x777a7c,pose(W+1.7,5.9,z)));
    }
    if(detail>0){
      const tent=new T.BufferGeometry(),x0=W,x1=W+6.2,y0=3.4,y1=4.6,z0=-19,z1=-1;
      // Pitched membrane falling away from the wall.
      tent.setAttribute('position',new T.Float32BufferAttribute([x0,y1,z0,x1,y0,z1,x1,y0,z0,x0,y1,z0,x0,y1,z1,x1,y0,z1],3));
      tent.computeVertexNormals();
      plain.push(part(tent,0xf2f0ea));
      for(let z=z0;z<=z1+.01;z+=(z1-z0)/3)plain.push(box(.1,y0,.1,0xd8d8d6,x1-.1,0,z));
    }
    // Rooftop plant seen in the aerial: a raised central block and AC/air-handler boxes.
    plain.push(box(16,2.8,20,0x908e88,-2,H,-6),...coping(rect(-10,-16,6,4),H+2.8,.3,0xe0dcd2,.08));
    if(detail>0){
      for(let i=0;i<4;i++)for(let j=0;j<3;j++)plain.push(box(2.2,1.2,1.3,0xb9bcbc,-24+j*2.8,H,-14+i*3));
      for(let i=0;i<4;i++)plain.push(box(2.6,1.4,1.8,0xc2c4c3,-18+i*5.5,H,18));
    }
    // Raised bronze characters down the south pylon's east face.
    const mat=(map,glow)=>ctx.material({map,flat:true,snow:.4,glow});
    const meshes=[ctx.merge(win,mat(winMap,.7)),ctx.merge(plainBrick,mat(brickMap,0)),ctx.merge(curtain,ctx.material({map:glassMap,snow:0,glow:.9})),ctx.merge(plain,ctx.material({snow:.8,flat:true})),ctx.merge(decks,roofMaterial(ctx))];
    for(const m of meshes)g.add(m);
    if(detail>0){
      const sign=signTexture(ctx,{text:'观畴园',vertical:true,ink:'#8d7238',px:detail>1?96:48});
      // 2.1 m characters (critique 5 #5: the 1.5 m panel was unreadable at the search zoom).
      g.add(ctx.merge([panel(2.1,6.3,W+.64,6.4,23.4,Math.PI/2)],ctx.material({map:sign,alphaTest:.5,snow:0})));
    }
    g.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    g.rotation.y=3.82*Math.PI/180;
    return g;
  }
};
