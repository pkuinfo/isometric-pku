// 建筑馆 (School of Architecture, 1990s; five storeys, 16.5 m). From photos $S/refs/places7/jianzhuguan
// (arch_3: the south front in winter, arch_sohu: the same in summer, arch_2: the stone entrance portal
// with the 建筑馆 plaque) and the OSM outline: an E-plan of five-storey bars in pale grey-white ceramic
// tile, the long south front symmetrical about a recessed centre with a gabled parapet, taller
// pavilions at both ends, windows as tall narrow slots in groups of three per bay, a glazed one-storey
// pavilion added across the middle of the front, and a stone entrance portal behind it. The 3.3 m
// storey, the slot windows and the pavilion size are photo estimates (local frame turned 2.2°).
import * as T from 'three';
import {atlas} from '../lib/paint.js';
import {box} from '../lib/geometry.js';
import {noise} from '../lib/facade.js';
import {metres,elevation,pane,letters,plate,band} from '../lib/campus.js';
import {deck,gear,roofMaterial} from '../lib/roof.js';
import {massing} from '../lib/blocks.js';

const SKEW=.0391,CX=2001.2,CZ=-694.1;
// Sunlit tile in the photos ≈ #d5d3cc; painted at ≈ 1/1.2.
const TILE='#b4b2ab',TILE_SHADE='#a6a49d',FRAME='#30343a';
const FL=3.3,PAR=.8,BAY=3.6;
const BARS=[
  [-38,17.7,34.9,37,5],       // south front bar
  [-53,17.7,-38,37,6],        // south-west pavilion
  [34.9,2.5,53.2,37,6],       // south-east pavilion
  [-53,-39,-23,17.7,5],       // west bar
  [-53,-39,15.8,-21,5],       // north bar
  [-24,-21,-11,17.7,5],       // spine
].map(([x0,z0,x1,z1,levels])=>({x0,z0,x1,z1,levels}));
const FRONT_Z=37;

export default {
  id:'thu-architecture-hall',campus:'thu',replaces:['way/80342017'],
  build(ctx){
    const {detail,anchor}=ctx;
    const group=new T.Group();
    group.position.set(CX,anchor.ground,CZ);group.rotation.y=SKEW;
    const A=atlas(ctx,detail>0?1024:512);
    const px=detail>0?20:12;
    const LIT='rgba(50,62,72,.6)',DARK='rgba(36,42,50,.9)';
    const tile=(c,w,h,s,base=TILE)=>{c.fillStyle=base;c.fillRect(0,0,w,h);noise(c,w,h,.05,s);c.fillStyle='rgba(0,0,0,.08)';for(let y=0;y<h;y+=.3)c.fillRect(0,y,w,.025);for(let x=0;x<w;x+=.2)c.fillRect(x,0,.015,h);};
    // Typical bay: three 0.7 × 2.2 m slot windows (arch_3).
    const bay=(lit,s)=>metres(BAY,FL,(c,w,h)=>{tile(c,w,h,s);for(const x of [.45,1.45,2.45]){c.fillStyle='rgba(0,0,0,.16)';c.fillRect(x-.06,.5,.82,2.32);pane(c,x,.55,.7,2.2,{cols:1,rows:3,frame:FRAME,tint:lit?LIT:DARK,bar:.06});}});
    const uvBay=[A.add('b0',BAY*px|0,FL*px|0,bay(1,3)),A.add('b1',BAY*px|0,FL*px|0,bay(0,4)),A.add('b2',BAY*px|0,FL*px|0,bay(1,5))];
    const uvBlank=A.add('bl',BAY*px|0,FL*px|0,metres(BAY,FL,(c,w,h)=>tile(c,w,h,6)));
    const uvGround=A.add('g',BAY*px|0,FL*px|0,metres(BAY,FL,(c,w,h)=>{tile(c,w,h,7,TILE_SHADE);pane(c,.4,.5,w-.8,h-.8,{cols:3,rows:2,frame:FRAME,tint:LIT,bar:.07});}));
    const uvParapet=A.add('p',BAY*px|0,PAR*px|0,metres(BAY,PAR,(c,w,h)=>{tile(c,w,h,8);c.fillStyle='#c6c4bd';c.fillRect(0,0,w,.15);}));
    const uvGlass=A.add('gl',96,48,metres(6,3,(c,w,h)=>pane(c,0,0,w,h,{cols:6,rows:1,frame:'#8a8d90',tint:'rgba(150,175,190,.35)',bar:.05})));
    const uvPortal=A.add('po',160,160,metres(8,8,(c,w,h)=>{c.fillStyle='#9a8f80';c.fillRect(0,0,w,h);noise(c,w,h,.06,9);c.fillStyle='rgba(0,0,0,.35)';c.fillRect(1.6,2.2,4.8,5.8);pane(c,1.8,3.2,4.4,4.8,{cols:3,rows:2,frame:'#4a4440',tint:'rgba(40,46,52,.6)'});c.fillStyle='#c9c2b2';c.fillRect(2.3,.6,3.4,1.2);letters(c,'建筑馆',4,1.2,.8,'#3a332c',{font:'"KaiTi","STKaiti","AR PL UKai CN","Noto Serif CJK SC",serif',spacing:.2});}));
    const uvWhite=A.add('white',8,8,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);});

    const topOf=b=>b.levels*FL+PAR;
    const bandsOf=(b,k)=>{
      const bands=[[FL,uvGround]];
      for(let f=1;f<b.levels;f++)bands.push([FL,(c,n)=>(b.levels===6&&(c===0||c===n-1))?uvBlank:uvBay[(c*5+f*3+k)%3]]);
      bands.push([PAR,uvParapet]);
      return bands;
    };
    const walls=[],plain=[],decks=[];   // decks: grey membrane roofs (lib/roof.js)
    for(const r of massing(BARS,topOf)){
      const bands=bandsOf(BARS[r.bar],r.bar);let y=0;const use=[];
      for(const [hh,uv] of bands){if(y>=r.y0-.01&&y+hh<=r.y1+.01)use.push([hh,uv]);y+=hh;}
      if(use.length)walls.push(...elevation(r.a,r.b,r.y0,BAY,use));
    }
    BARS.forEach((b,k)=>{
      const top=topOf(b),poly=[[b.x0,b.z0],[b.x1,b.z0],[b.x1,b.z1],[b.x0,b.z1]];
      decks.push(deck(poly,top-PAR+.05+k*.004));if(k===0)plain.push(...gear(poly,top-PAR+.05,{detail,seed:13,heads:0,tank:false,drains:false,rows:2}));
    });
    // Gabled parapet over the centre of the front (arch_3) and the stair heads.
    {
      const top=topOf(BARS[0]);
      const g=new T.BufferGeometry();
      const w=14,h=2.2;
      g.setAttribute('position',new T.Float32BufferAttribute([-w/2,0,0, w/2,0,0, 0,h,0, w/2,0,-.4, -w/2,0,-.4, 0,h,-.4],3));
      g.setIndex([0,1,2, 3,4,5, 0,2,5, 0,5,4, 1,3,5, 1,5,2]);g.computeVertexNormals();
      g.translate(0,top,FRONT_Z);
      plain.push({geometry:g.toNonIndexed(),color:TILE});
      if(detail>0)for(const x of [-30,20])plain.push(box(5,2.6,3.5,'#a5a39c',x,top-PAR,27));
    }
    // Glazed one-storey pavilion across the middle of the front, stone portal behind it.
    {
      const w=30,d=6,z=FRONT_Z+d/2;
      walls.push({...box(w,FL-.3,d,'#ffffff',0,0,z),uv:uvGlass});
      plain.push(box(w+.4,.35,d+.4,'#9a9b98',0,FL-.3,z));
      const p=new T.PlaneGeometry(8,8);p.translate(0,4,0);const uv=p.attributes.uv;for(let i=0;i<uv.count;i++)uv.setY(i,1-uv.getY(i));p.translate(0,0,FRONT_Z+.08);
      walls.push({geometry:p,color:'#ffffff',uv:uvPortal});
      if(detail>0)for(let i=0;i<3;i++)plain.push(box(w+4,.15*(3-i),.4,'#a9a69f',0,0,z+d/2+.2+i*.4));
    }
    group.add(ctx.merge([...walls,...plain.map(p=>({...p,uv:p.uv||uvWhite}))],ctx.material({map:A.texture(),snow:.75,glow:.8,flat:true})));
    group.add(ctx.merge(decks,roofMaterial(ctx)));
    return group;
  },
};
