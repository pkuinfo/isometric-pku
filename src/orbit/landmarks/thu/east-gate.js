import * as T from 'three';
import {box,part,pose,cylinder,lathe} from '../lib/geometry.js';
import {walls,cap,coping,bayTexture,glass,panel} from '../lib/massing.js';
import {busShelter,railing} from '../lib/street.js';
import {person,car} from '../lib/forecourt.js';
import {column,entablature,masonryTexture,planarUV} from '../lib/classical.js';
import {deck,roofMaterial} from '../lib/roof.js';

// 清华东门 — the main gate at the north end of 中关村东路, facing south onto the 主楼 axis
// ("主校门位于清华园东南角，正对着主楼"; tsinghua.edu.cn/zjqh/syxx/zbjt.htm). OSM tags its gate nodes
// 东南门 (node/1363454895, 1363454897) and its two lodges way/1128051495, way/1128051496.
// From Main_gate_of_Tsinghua_University.JPG, …from_inner_side.jpg, Back_view_of_stele….JPG
// (Soramimi, CC BY-SA 4.0) and Beijing,_Sep-2016_(29343703250).jpg (Mitch Altman, CC BY-SA 2.0):
// two tall grey-granite pylons either side of the carriageway, each with a pair of big round
// columns on its north and south faces, a heavy cornice and attic block, and a round-arched
// niche on the road face; a flat concrete portal frame over each footway joins the pylon to a
// low flat-roofed granite lodge with glazed fronts. In front stands the long granite stele with
// 清華大學 in black calligraphy (自强不息 厚德载物 on its back): an upright slab ≈ 8.4 × 1.8 m on a
// low plinth, set along the straight north edge of a half-disc planter (white decorative
// railing) whose two quarter beds of daylilies are split by a brick path leading to the stele.
// Round the planter a fan of grey granite paving with darker concentric bands and radial joints
// (the Sep-2016 photo), and behind it a low hedge strip to the road. Pylon spacing (≈ 11.4 m
// road), pylon size (4.2 × 3.4 × 8.6 m), stele (11.6 × 1.85 m, round 36) and the planter (16 m, centre 27 m
// south of the pylons) are measured from the ESRI aerial (pylon shadows, planter ring) and the
// photos (±15 %); the paving fan radius (24 m) is an estimate.
const GRANITE=0x9d9a92,GRANITE_DARK=0x7f7c74;
const W=4.2,D=3.4,H=6.9;

export default {
  id:'thu-east-gate',campus:'thu',replaces:['way/1128051495','way/1128051496'],
  build(ctx){
    const {detail}=ctx,g=new T.Group(),stone=[],plain=[],lodge=[],green=[],decks=[];   // decks: grey membrane lodge roofs (lib/roof.js)
    const seg=detail>1?16:detail?10:6;
    // With the ashlar map (detail ≥ 1) the stone colour comes from the map.
    const STONE=detail?0xe6e4de:GRANITE,DARK=detail?0xc9c6be:GRANITE_DARK;
    for(const s of [-1,1]){
      const cx=s*(5.7+W/2),z=2.4;
      // Pylon body with the arched niche on the road face, plinth, cornice, attic.
      stone.push(box(W+.3,.6,D+.3,DARK,cx,0,z),box(W,H-.6,D,STONE,cx,.6,z));
      stone.push(...entablature({w:W+.2,d:D+.2,x:cx,y:H,z,h:1.1,color:STONE,detail}));
      stone.push(box(W-.2,.6,D-.2,STONE,cx,H+1.1+.15,z),box(W-.9,.25,D-.9,DARK,cx,H+1.85,z));
      if(detail>0){
        for(const f of [-1,1])for(const dx of [-.85,.85])
          stone.push(...column({r:.38,h:H-.6,order:'tuscan',detail,x:cx+dx,y:.6,z:z+f*(D/2+.2),color:STONE,plinth:detail>1}));
        // Niche: a dark arched recess on the road face.
        const sh=new T.Shape();sh.moveTo(-.75,0);sh.lineTo(.75,0);sh.lineTo(.75,2.4);sh.absarc(0,2.4,.75,0,Math.PI,false);sh.closePath();
        const ng=new T.ShapeGeometry(sh,seg);ng.rotateY(-s*Math.PI/2);
        plain.push(part(ng,0x4a4843,pose(cx-s*(W/2+.02),.9,z)));
        // Lamp on the road face (pair of globes at the arch), detail 2.
        if(detail>1)plain.push(box(.1,.8,.1,0x2b2b2b,cx-s*(W/2+.15),3.6,z+1.2),cylinder(.2,.2,.32,0xf1ead6,cx-s*(W/2+.15),4.4,z+1.2,8));
      }else stone.push(box(W+.4,H-.6,.4,STONE,cx,.6,z+D/2),box(W+.4,H-.6,.4,STONE,cx,.6,z-D/2));
      // Portal frame over the footway, from the pylon to the lodge.
      const x0=s*(5.7+W),x1=s*14.2,fx=(x0+x1)/2,fw=Math.abs(x1-x0);
      stone.push(box(fw,.9,2.6,STONE,fx,3.7,z+.4),box(.5,3.7,2.6,STONE,x1-s*.25,0,z+.4));
      // Lodge: front block and the deeper outer block, flat roofs with a parapet.
      const a=s*14.2,b=s*18.45,c=s*24.6;
      for(const pts of [[[a,-2.1],[b,-2.1],[b,4.0],[a,4.0]],[[b,-9.8],[c,-9.8],[c,4.0],[b,4.0]]]){
        lodge.push(walls(pts,0,3.6,{bay:3.0,storey:3.6}));
        decks.push(deck(pts,3.6));plain.push(...coping(pts,3.6,.45,GRANITE,.15));
      }
    }
    // Forecourt: a fan of granite paving round the planter (lifted 4 cm over the ground raster).
    const sz=27.4,sx=.7,R=8,FAN=24;
    const paving=ctx.canvas(512,512,(c,w,h)=>{
      // Polar fan, centre at the top middle: concentric bands every 2 m, radial joints every 6°.
      c.fillStyle='#a9a6a0';c.fillRect(0,0,w,h);
      const m=w/(2*FAN);
      c.strokeStyle='rgba(0,0,0,.18)';c.lineWidth=1.2;
      for(let r=R+2;r<FAN;r+=2){c.beginPath();c.arc(w/2,0,r*m,0,Math.PI);c.stroke();}
      c.strokeStyle='rgba(0,0,0,.12)';
      for(let a=0;a<=Math.PI+1e-6;a+=Math.PI/30){c.beginPath();c.moveTo(w/2+Math.cos(a)*R*m,Math.sin(a)*R*m);c.lineTo(w/2+Math.cos(a)*FAN*m,Math.sin(a)*FAN*m);c.stroke();}
      c.strokeStyle='#6f6c66';c.lineWidth=Math.max(2,.5*m);       // darker granite bands every 6 m
      for(let r=R+6;r<FAN;r+=6){c.beginPath();c.arc(w/2,0,r*m,0,Math.PI);c.stroke();}
      let s=11;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
      for(let i=0;i<2500;i++){const v=150+rnd()*40;c.fillStyle=`rgba(${v},${v},${v-6},.35)`;c.fillRect(rnd()*w,rnd()*h,2,2);}
    });
    {
      // Half-annulus (south half) from the planter edge to the fan radius, with the north strip
      // between stele and road left as the hedge bed.
      const sh=new T.Shape();sh.absarc(0,0,FAN,0,Math.PI,false);sh.absarc(0,0,R+.4,Math.PI,0,true);sh.closePath();
      const pg=new T.ShapeGeometry(sh,detail>1?48:20);
      // Shape y → world -z: the south half (positive local z) needs the arc mirrored.
      pg.rotateX(Math.PI/2);
      const uv=pg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,(uv.getX(i)+FAN)/(2*FAN),uv.getY(i)/FAN);
      pg.translate(sx,.15,sz);          // over the mapped service-road pieces (+.09): the plaza is pedestrian (photo)
      {const idx=pg.index.array;for(let i=0;i<idx.length;i+=3){const t=idx[i];idx[i]=idx[i+2];idx[i+2]=t;}}   // face up
      {const n=pg.attributes.normal;for(let i=0;i<n.count;i++)n.setXYZ(i,0,1,0);}
      g.add(ctx.merge([part(pg,0xffffff)],ctx.material({map:paving,snow:.9,wet:.7,side:T.DoubleSide})));
    }
    // Planter: a half-disc of beds south of the stele's line, kerb ring, brick path on the axis.
    {
      const kerb=new T.Shape();kerb.absarc(0,0,R,0,Math.PI,false);kerb.lineTo(-R,-1.2);kerb.lineTo(R,-1.2);kerb.closePath();
      const kg=new T.ExtrudeGeometry(kerb,{depth:.3,bevelEnabled:false,curveSegments:detail>1?40:16});
      kg.rotateX(Math.PI/2);kg.translate(sx,.3,sz);
      plain.push(part(kg,0xd8d6cf));
      const soil=new T.Shape();soil.absarc(0,0,R-.4,0,Math.PI,false);soil.lineTo(-R+.4,-1);soil.lineTo(R-.4,-1);soil.closePath();
      const sg=new T.ShapeGeometry(soil,detail>1?40:16);sg.rotateX(Math.PI/2);sg.translate(sx,.34,sz);
      const sp=sg.attributes.position,n=sg.attributes.normal;for(let i=0;i<n.count;i++)n.setXYZ(i,0,1,0);
      const idx=sg.index.array;for(let i=0;i<idx.length;i+=3){const t=idx[i];idx[i]=idx[i+2];idx[i+2]=t;}
      plain.push(part(sg,0x5a4a3a));
      plain.push(box(1.4,.06,R-.6,0x8e5a4a,sx,.36,sz+(R-.6)/2+.2));          // brick path to the stele
      // Daylily tufts: low green cones in rows over the two quarter beds (planting is an estimate).
      const nTuft=detail>1?140:detail?70:0;let s=5;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
      for(let i=0;i<nTuft;i++){
        const r=1.6+rnd()*(R-2.3),a=rnd()*Math.PI,x=Math.cos(a)*r,z=Math.sin(a)*r;
        if(Math.abs(x)<1.0)continue;
        green.push(lathe([[.45,0],[.38,.25],[.16,.5],[0,.6]],rnd()<.5?0x5f8a35:0x4f7a30,sx+x,.34,sz+z,detail>1?6:4));
      }
      // Hedge strip behind the stele up to the road (clipped box hedge ≈ 0.8 m).
      green.push(box(2*R-1.2,.8,1.3,0x3f6a34,sx,.3,sz-1.9));
    }
    // Stele: upright granite slab on a stepped plinth along the planter's straight side.
    // Round 36 (critique 35, thu_eastgate_ref.jpg): the slab is ≈ 0.74 of the planter's 16 m straight
    // side (645 px of the ≈ 870 px fence line behind it), so 11.6 × 1.85 m — wide enough to span
    // roughly the pylons' spacing, not the 8.4 m read earlier; five grey panels with dark joints.
    const SW=11.6;
    plain.push(box(SW+.5,.3,1.5,GRANITE_DARK,sx,.3,sz-.3),box(SW+.2,.3,1.1,GRANITE_DARK,sx,.6,sz-.3));
    stone.push(box(SW,1.85,.7,STONE,sx,.9,sz-.3));
    plain.push(box(SW+.1,.08,.8,GRANITE_DARK,sx,2.75,sz-.3));                    // darker weathered top edge
    if(detail>0){
      // White decorative railing round the half-disc and along the brick path (thu_eastgate_ref.jpg):
      // ≈ 0.7 m cast panels of hanging loops between a top and a bottom rail, posts every metre —
      // drawn as one cut-out strip (alpha) instead of loose posts.
      const fence=ctx.canvas(128,96,(c,w,h)=>{
        c.clearRect(0,0,w,h);c.fillStyle=c.strokeStyle='#f3f1ec';
        c.fillRect(0,4,w,6);c.fillRect(0,h-12,w,6);c.fillRect(0,0,7,h);   // rails and the post
        c.fillRect(1,0,5,4);
        c.lineWidth=4;
        for(let k=0;k<3;k++){
          const cx=12+(k+.5)*(w-14)/3,r=(w-14)/6-3;
          c.beginPath();c.arc(cx,10,r,0,Math.PI);c.stroke();               // loop hanging from the top rail
          c.beginPath();c.arc(cx,h-12,r*.55,Math.PI,0);c.stroke();         // small arch on the bottom rail
          c.fillRect(cx-2,10+r,4,h-22-r-r*.55);                            // spindle between them
        }
      });
      fence.wrapS=T.RepeatWrapping;
      const strip=[],H0=.3,H1=1.0;
      const ribbon=(pts)=>{
        const g=new T.BufferGeometry(),pos=[],uv=[];let u=0;
        for(let i=0;i+1<pts.length;i++){
          const [ax,az]=pts[i],[bx,bz]=pts[i+1],l=Math.hypot(bx-ax,bz-az),u1=u+l;
          pos.push(ax,H0,az,bx,H0,bz,bx,H1,bz, ax,H0,az,bx,H1,bz,ax,H1,az);
          uv.push(u,0,u1,0,u1,1, u,0,u1,1,u,1);u=u1;
        }
        g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
        strip.push(part(g,0xffffff));
      };
      const n=detail>1?40:20,arc=[];
      for(let i=0;i<=n;i++){const t=i/n*Math.PI;arc.push([sx+Math.cos(t)*(R+.25),sz+Math.sin(t)*(R+.25)]);}
      ribbon(arc);
      for(const s2 of [-1,1])ribbon([[sx+s2*.75,sz+.3],[sx+s2*.75,sz+R-.3]]);   // along the path edges
      g.add(ctx.merge(strip,ctx.material({map:fence,alphaTest:.5,snow:.4,fill:.6,side:T.DoubleSide})));
    }
    // Stele faces: 清華大學 (front, south) and 自强不息 厚德载物 (back), black brush characters.
    // Photo: mid-grey granite in five panels with dark joints; the four characters thin running
    // script ≈ 60 % of the slab height, spread at ≈ 0.2 / 0.4 / 0.6 / 0.8 of its width.
    const text=(str,size,spread)=>ctx.canvas(1260,192,(c,w,h)=>{
      c.fillStyle='#8f8b84';c.fillRect(0,0,w,h);
      for(const [i,v] of [[0,.04],[1,-.03],[2,.02],[3,-.04],[4,.03]]){c.fillStyle=v>0?`rgba(255,255,255,${v})`:`rgba(0,0,0,${-v})`;c.fillRect(i*w/5,0,w/5,h);}
      c.fillStyle='rgba(40,38,34,.45)';for(let x=w/5;x<w-1;x+=w/5)c.fillRect(x-1.5,0,3,h);
      c.fillStyle='#16140f';c.font=`${size}px "KaiTi","STKaiti","AR PL UKai CN","Noto Serif CJK SC",serif`;c.textAlign='center';c.textBaseline='middle';
      const ch=[...str];ch.forEach((k,i)=>c.fillText(k,spread?w*(.2+i*.2):w*(i+.5)/ch.length,h*.53));
    });
    const faces=[];
    faces.push(panel(SW-.1,1.75,sx,.95,sz-.3+.36));
    g.add(ctx.merge(faces,ctx.material({map:text('清華大學',118,true),snow:0,fill:.9})));
    if(detail>0){
      g.add(ctx.merge([panel(SW-.1,1.75,sx,.95,sz-.3-.36,Math.PI)],ctx.material({map:text('自强不息 厚德载物',96,false),snow:0,fill:.9})));
    }
    const lodgeMap=bayTexture(ctx,{bay:3.0,storey:3.6,px:detail>1?40:20,draw(c,bw,bh){
      c.fillStyle='#aca79c';c.fillRect(0,0,bw,bh);c.fillStyle='rgba(0,0,0,.10)';for(let y=.6;y<bh;y+=.6)c.fillRect(0,y,bw,.03);
      glass(c,.35,.5,2.3,2.4,{cols:3,rows:2,frame:'#3a3d40',bar:.06,color:'rgba(50,62,70,.55)'});
    }});
    // Pale granite keeps its tone in shade (fill, see index.js): the south faces are lit, the
    // north faces and the stele back were near-black.
    if(detail>0){const m=ctx.merge(stone,ctx.material({map:masonryTexture(ctx,{size:256,pitch:2.4,brick:[1.2,.6],joint:.03,mortar:'#9a958a',colors:['#ada89d','#a8a398','#b1aca1','#a49f94']}),snow:.7,fill:.9}));planarUV(m.geometry,2.4);g.add(m);}
    else g.add(ctx.merge(stone,ctx.material({snow:.7,fill:.9})));
    g.add(ctx.merge(lodge,ctx.material({map:lodgeMap,flat:true,snow:.3,glow:.6,fill:.4})));
    g.add(ctx.merge(plain,ctx.material({snow:.8,flat:true,fill:.5,side:T.DoubleSide})),ctx.merge(decks,roofMaterial(ctx)));
    if(green.length)g.add(ctx.merge(green,ctx.material({snow:.6,flat:true})));
    g.position.set(1930.7,ctx.ground(1930.7,-359.5),-359.5);
    g.rotation.y=2.76*Math.PI/180;
    // Street life on the apron (critique 9 #8; Main_gate_of_Tsinghua_University.jpg: a bus stop
    // and railings on the east pavement of 中关村东路, taxis at the kerb, people crossing to the
    // stele). World coordinates in a sibling group; counts and positions are estimates.
    const root=new T.Group();root.add(g);
    const life=[],X=1930.7,Z=-359.5;
    busShelter(life,ctx,X+21,Z+52,Math.PI/2,detail);
    railing(life,ctx,[X+16,Z+40],[X+16,Z+62],detail);
    railing(life,ctx,[X-16,Z+40],[X-16,Z+62],detail);
    if(detail>0){
      [[X+12.5,Z+44,Math.PI/2,0],[X+12.5,Z+50,Math.PI/2,5],[X-12.5,Z+47,Math.PI/2,1]].forEach(([x,z,ry,k])=>car(life,ctx,x,z,ry,k));
      [[X-3,Z+34,.3],[X+2,Z+36,2.9],[X+8,Z+30,1.2],[X-7,Z+41,-.4],[X+5,Z+44,2.2],[X+18,Z+48,0],[X+19.5,Z+50.5,.5],[X-10,Z+20,1.5]].forEach(([x,z,ry],i)=>person(life,ctx,x,z,ry,i));
    }
    root.add(ctx.merge(life,ctx.material({snow:.8,flat:true,fill:.4})));
    return root;
  }
};
