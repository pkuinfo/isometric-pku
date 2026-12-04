import * as T from 'three';
import {box,part,pose,cylinder} from '../lib/geometry.js';
import {walls,cap,coping,bayTexture,glass,panel} from '../lib/massing.js';
import {column,entablature,masonryTexture,planarUV} from '../lib/classical.js';

// 清华东门 — the main gate at the north end of 中关村东路, facing south onto the 主楼 axis
// ("主校门位于清华园东南角，正对着主楼"; tsinghua.edu.cn/zjqh/syxx/zbjt.htm). OSM tags its gate nodes
// 东南门 (node/1363454895, 1363454897) and its two lodges way/1128051495, way/1128051496.
// From Main_gate_of_Tsinghua_University.JPG, …from_inner_side.jpg, Back_view_of_stele….JPG
// (Soramimi, CC BY-SA 4.0) and Beijing,_Sep-2016_(29343703250).jpg (Mitch Altman, CC BY-SA 2.0):
// two tall grey-granite pylons either side of the carriageway, each with a pair of big round
// columns on its north and south faces, a heavy cornice and attic block, and a round-arched
// niche on the road face; a flat concrete portal frame over each footway joins the pylon to a
// low flat-roofed granite lodge with glazed fronts. In front, in a round planter (white
// decorative railing, brick path), the long granite stele with 清華大學 in black calligraphy;
// on its back 自强不息 厚德载物. Pylon spacing (≈ 11.4 m road), pylon size (4.2 × 3.4 × 8.6 m),
// stele (8.4 × 1.7 m) and the planter (16 m, centre 27 m south of the pylons) are measured from
// the ESRI aerial (pylon shadows, planter ring) and the photos (±15 %).
const GRANITE=0xa9a499,GRANITE_DARK=0x8d897f;
const W=4.2,D=3.4,H=6.9;

export default {
  id:'thu-east-gate',campus:'thu',replaces:['way/1128051495','way/1128051496'],
  build(ctx){
    const {detail}=ctx,g=new T.Group(),stone=[],plain=[],lodge=[];
    const seg=detail>1?16:detail?10:6;
    // With the ashlar map (detail ≥ 1) the stone colour comes from the map.
    const STONE=detail?0xf4f2ec:GRANITE,DARK=detail?0xd9d6ce:GRANITE_DARK;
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
        plain.push(cap(pts,3.6,0x8b8a84),...coping(pts,3.6,.45,GRANITE,.15));
      }
    }
    // Stele in its round planter, 27 m south, with the brick path through the planter.
    const sz=27.4,sx=.7;
    const ring=new T.CylinderGeometry(8,8,.35,detail>1?40:16,1,true);ring.translate(sx,.175,sz);
    plain.push(part(ring,0xd8d6cf),box(8.4,.5,1.2,GRANITE_DARK,sx,0,sz));
    const top=new T.CircleGeometry(7.9,detail>1?40:16);top.rotateX(-Math.PI/2);top.translate(sx,.28,sz);plain.push(part(top,0x5f8a45));
    plain.push(box(1.6,.06,16,0x8e5a4a,sx,.3,sz));
    stone.push(box(8.4,1.75,.75,STONE,sx,.5,sz));
    if(detail>0){
      // White decorative railing round the planter (posts + rail), split at the path.
      const n=detail>1?48:24;
      for(let i=0;i<n;i++){
        const t=i/n*Math.PI*2;if(Math.abs(Math.sin(t))>.995)continue;
        plain.push(box(.08,.7,.08,0xf3f1ec,sx+Math.cos(t)*8.3,0,sz+Math.sin(t)*8.3));
      }
      const rail=new T.TorusGeometry(8.3,.04,4,detail>1?48:20);rail.rotateX(Math.PI/2);rail.translate(sx,.62,sz);plain.push(part(rail,0xf3f1ec));
    }
    // Stele faces: 清華大學 (front, south) and 自强不息 厚德载物 (back), black brush characters.
    const text=(str,size)=>ctx.canvas(1024,192,(c,w,h)=>{
      c.fillStyle='#b4afa3';c.fillRect(0,0,w,h);
      c.fillStyle='rgba(0,0,0,.08)';for(let x=w/5;x<w;x+=w/5)c.fillRect(x,0,2,h);
      c.fillStyle='#16140f';c.font=`bold ${size}px "KaiTi","STKaiti","AR PL UKai CN","Noto Serif CJK SC",serif`;c.textAlign='center';c.textBaseline='middle';
      const ch=[...str];ch.forEach((k,i)=>c.fillText(k,w*(i+.5)/ch.length,h*.55));
    });
    const faces=[];
    faces.push(panel(8.3,1.65,sx,.55,sz+.38));
    g.add(ctx.merge(faces,ctx.material({map:text('清華大學',150),snow:0})));
    if(detail>0){
      g.add(ctx.merge([panel(8.3,1.65,sx,.55,sz-.38,Math.PI)],ctx.material({map:text('自强不息 厚德载物',96),snow:0})));
    }
    const lodgeMap=bayTexture(ctx,{bay:3.0,storey:3.6,px:detail>1?40:20,draw(c,bw,bh){
      c.fillStyle='#aca79c';c.fillRect(0,0,bw,bh);c.fillStyle='rgba(0,0,0,.10)';for(let y=.6;y<bh;y+=.6)c.fillRect(0,y,bw,.03);
      glass(c,.35,.5,2.3,2.4,{cols:3,rows:2,frame:'#3a3d40',bar:.06,color:'rgba(50,62,70,.55)'});
    }});
    if(detail>0){const m=ctx.merge(stone,ctx.material({map:masonryTexture(ctx,{size:256,pitch:2.4,brick:[1.2,.6],joint:.03,mortar:'#9a958a',colors:['#ada89d','#a8a398','#b1aca1','#a49f94']}),snow:.7}));planarUV(m.geometry,2.4);g.add(m);}
    else g.add(ctx.merge(stone,ctx.material({snow:.7})));
    g.add(ctx.merge(lodge,ctx.material({map:lodgeMap,flat:true,snow:.3,glow:.6})));
    g.add(ctx.merge(plain,ctx.material({snow:.8,flat:true,side:T.DoubleSide})));
    g.position.set(1930.7,ctx.ground(1930.7,-359.5),-359.5);
    g.rotation.y=2.76*Math.PI/180;
    return g;
  }
};
