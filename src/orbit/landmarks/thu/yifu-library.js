// 逸夫馆 (清华大学图书馆西馆 / 新馆, 关肇邺 1991; four storeys, a fifth over the central reading room;
// peak ≈ 22 m). From photos $S/refs/places7/yifu (yf_sina1 / yf_ctrip1 / yf_haokan: the round-arched
// entrance on the fountain court, yf_lib2: the stone sign with the wings behind, yf_sina2/3: the court
// fronts) and $S/refs/thu-misc/Yifu_Library_Tsinghua_University.jpg: warm orange-tan face brick to match
// the 1919 老馆 beside it, pale stone floor bands and a broad stone parapet, paired rectangular windows on
// stone sills, a continuous round-arched arcade of windows on the wings' top storey, and a dark red-brown
// metal roof over the central hall; the entrance is a two-storey brick arch filled with glazing beside a
// glass curtain wall, up a short granite flight from the fountain court. Wings and the central block
// follow the OSM outline (local frame turned 3.9°); the 3.9 m storey, the bay, the arch size and the
// entrance position on the south front are photo estimates.
import * as T from 'three';
import {atlas} from '../lib/paint.js';
import {box,part,pose} from '../lib/geometry.js';
import {noise} from '../lib/facade.js';
import {metres,elevation,brickWall,pane,plate,band} from '../lib/campus.js';
import {massing,mansard} from '../lib/blocks.js';
import {deck,gear,roofMaterial} from '../lib/roof.js';

const SKEW=.0688,CX=1152.1,CZ=-1289.7;
// Sunlit brick in the photos ≈ #c8a57a, stone ≈ #dcd6c6; painted at ≈ 1/1.2.
const BRICK=[166,132,92],STONE='#b8b3a4',FRAME='#2e2a26',ROOF='#4e3a34';
const FL=3.9,PAR=1.4,BAY=3.6;
const BARS=[
  [-33.5,-42,-22,43,4],       // west wing
  [-33.5,-42,25.5,-27,4],     // north wing
  [12,-43.5,25.5,42.5,4],     // east wing
  [-33.5,27,22.5,43,4],       // south wing (entrance front)
  [22.5,0,36.7,15.5,4],       // south-east annexe towards 老馆
  [7.6,10.5,12,27,4],[-22,24.5,12,27,4],   // light-court surrounds
  [-22,-27,12,10.5,5],        // central reading room
].map(([x0,z0,x1,z1,levels])=>({x0,z0,x1,z1,levels}));
const ARCH_X=10,FRONT_Z=43;

export default {
  id:'thu-yifu-library',campus:'thu',replaces:['relation/20779764'],
  build(ctx){
    const {detail,anchor}=ctx;
    const group=new T.Group();
    group.position.set(CX,anchor.ground,CZ);group.rotation.y=SKEW;
    const A=atlas(ctx,detail>0?1024:512);
    const px=detail>0?20:12;
    const LIT='rgba(52,62,70,.6)',DARK='rgba(36,42,48,.9)';
    const wall=(c,w,h,s)=>brickWall(c,0,0,w,h,{base:BRICK,course:.075,unit:[.2,.32],jitter:11,joint:'rgba(120,96,70,.5)',s});
    // Typical bay: two 1.1 × 2.1 m windows on a stone sill, a stone band at the floor (yf_sina1).
    const bay=(lit,s)=>metres(BAY,FL,(c,w,h)=>{wall(c,w,h,s);for(const x of [.5,2.0]){c.fillStyle=STONE;c.fillRect(x-.1,2.95,1.3,.14);pane(c,x,.85,1.1,2.1,{cols:1,rows:2,frame:FRAME,tint:lit?LIT:DARK,bar:.07});}c.fillStyle=STONE;c.fillRect(0,h-.3,w,.3);});
    const uvBay=[A.add('b0',BAY*px|0,FL*px|0,bay(1,3)),A.add('b1',BAY*px|0,FL*px|0,bay(0,4)),A.add('b2',BAY*px|0,FL*px|0,bay(1,5))];
    // Top storey of the wings: round-arched window arcade (老馆 motif, yf_lib2 right).
    const uvArcade=A.add('a',BAY*px|0,FL*px|0,metres(BAY,FL,(c,w,h)=>{
      wall(c,w,h,6);
      for(const x of [.45,1.95]){
        c.fillStyle=STONE;c.beginPath();c.moveTo(x-.12,3.0);c.lineTo(x-.12,1.1);c.arc(x+.6,1.1,.72,Math.PI,0);c.lineTo(x+1.32,3.0);c.closePath();c.fill();
        c.fillStyle='rgba(44,50,56,.9)';c.beginPath();c.moveTo(x,3.0);c.lineTo(x,1.1);c.arc(x+.6,1.1,.6,Math.PI,0);c.lineTo(x+1.2,3.0);c.closePath();c.fill();
        pane(c,x,1.1,1.2,1.9,{cols:2,rows:2,frame:FRAME,tint:LIT,bar:.06,sky:false});
      }
      c.fillStyle=STONE;c.fillRect(0,h-.3,w,.3);
    }));
    const uvGround=A.add('g',BAY*px|0,FL*px|0,metres(BAY,FL,(c,w,h)=>{wall(c,w,h,7);c.fillStyle='#8f8a80';c.fillRect(0,h-.6,w,.6);for(const x of [.5,2.0]){c.fillStyle=STONE;c.fillRect(x-.1,2.75,1.3,.14);pane(c,x,.6,1.1,2.15,{cols:1,rows:2,frame:FRAME,tint:LIT,bar:.07});}}));
    const uvParapet=A.add('p',BAY*px|0,PAR*px|0,metres(BAY,PAR,(c,w,h)=>{c.fillStyle=STONE;c.fillRect(0,0,w,h);noise(c,w,h,.04,8);c.fillStyle='rgba(0,0,0,.14)';c.fillRect(0,.35,w,.05);c.fillRect(0,h-.25,w,.05);}));
    const uvRoof=A.add('roof',128,64,(c,w,h)=>{c.fillStyle=ROOF;c.fillRect(0,0,w,h);noise(c,w,h,.07,9);c.fillStyle='rgba(255,255,255,.07)';for(let x=0;x<w;x+=6)c.fillRect(x,0,1.2,h);});
    const uvGlass=A.add('gl',64,96,metres(4,6,(c,w,h)=>pane(c,0,0,w,h,{cols:4,rows:4,frame:'#3a3836',tint:'rgba(40,52,60,.55)',bar:.07})));
    const uvBrick=A.add('br',96,96,metres(4,4,(c,w,h)=>wall(c,w,h,10)));
    const uvWhite=A.add('white',8,8,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);});

    const topOf=b=>b.levels*FL+PAR;
    const bandsOf=(b,k)=>{
      const bands=[[FL,uvGround]];
      for(let f=1;f<b.levels;f++)bands.push([FL,(c)=>(f===3&&b.levels===4)?uvArcade:uvBay[(c*5+f*3+k)%3]]);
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
      if(b.levels===5){   // central hall: low dark metal roof with a clerestory band under it
        plain.push(plate(poly,top-PAR+.05,'#6a5a52'));
        walls.push(mansard(b.x1-b.x0,b.z1-b.z0,2.6,5,.9,(b.x0+b.x1)/2,top-PAR+.3,(b.z0+b.z1)/2,uvRoof));
      }else{decks.push(deck(poly,top-PAR+.05+k*.004));if(k<4)plain.push(...gear(poly,top-PAR+.05,{detail,seed:30+k,heads:0,tank:false,drains:false,rows:1}));}
    });
    // Entrance: projecting brick bay with a two-storey round arch, glazed inside, glass wall west of it, steps.
    {
      const w=8,h0=2*FL+.6,r=2.6,x=ARCH_X,z=FRONT_Z+1.2;
      walls.push({...box(w,h0,2.4,'#ffffff',x,0,FRONT_Z+1.2),uv:uvBrick});
      plain.push(box(w+.4,.4,2.8,STONE,x,h0,z));
      // Arch opening: dark glazing panel and a brick ring (torus half) with a stone keystone band.
      walls.push({geometry:(()=>{const g=new T.PlaneGeometry(2*r-.4,h0-.5);g.translate(0,(h0-.5)/2+.2,0);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setY(i,1-uv.getY(i));g.translate(x,0,z+1.21);return g;})(),color:'#ffffff',uv:uvGlass});
      const ring=new T.TorusGeometry(r,.32,4,detail>1?20:10,Math.PI);ring.translate(x,h0-r-.6,z+1.25);
      plain.push(part(ring,0x8a6a4a));
      for(const s of [-1,1])plain.push(box(.5,h0-r-.6,.3,0x8a6a4a,x+s*(r+.05),0,z+1.25));
      plain.push(box(.7,.5,.4,STONE,x,h0-.7,z+1.3));
      // Glass curtain wall to the west of the arch bay (yf_sina1 left), in a stone frame.
      walls.push({geometry:(()=>{const g=new T.PlaneGeometry(9,2*FL);g.translate(0,FL,0);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setY(i,1-uv.getY(i));g.translate(x-w/2-4.6,0,FRONT_Z+.06);return g;})(),color:'#ffffff',uv:uvGlass});
      if(detail>0){
        for(let i=0;i<4;i++)plain.push(box(w+10,.16*(4-i),.4,'#9c968c',x-2,0,z+1.2+.2+i*.4));
        plain.push(box(w+10,.7,1.2,'#a9a399',x-2,0,z+1.2+.6));
        // Fountain basin on the court (yf_sina1): a low stone rim and the cast-iron fountain.
        if(detail>1){plain.push(box(9,.5,5,'#9a958c',x,0,z+11));plain.push(box(8.4,.55,4.4,'#5c7a78',x,0,z+11));plain.push(box(.5,2.6,.5,'#2e2f2c',x,0,z+11));}
      }
    }
    group.add(ctx.merge([...walls,...plain.map(p=>({...p,uv:p.uv||uvWhite}))],ctx.material({map:A.texture(),snow:.75,glow:.8,flat:true})));
    group.add(ctx.merge(decks,roofMaterial(ctx)));
    return group;
  },
};
