// 理科楼群 (理科一、二、三、五号楼; 1990s, handed over 2000, 邵逸夫 funded: 理一 = 逸夫一楼, 理二 = 逸夫二楼 /
// 逸夫苑). From photos $S/refs/places7/like (like2_17: 理二 front 2005, lk_eecs: 信科 front 2025, lk_pkuef:
// a stepped end, lk_yifu: the 逸夫苑 end wall, like1_15/like1_02: 理一 over the trees, like2_18: a porch) and
// the OSM outlines: pale grey-white ceramic-tile walls, a dark glazed arcade on the ground floor between tile
// piers, regular wide punched windows (one per 3.6 m bay, dark frames, air-conditioner boxes), a top storey
// recessed as a loggia behind square tile piers under a deep concrete eave on exposed rafter ends, and a
// steep dark grey-brown tiled roof (a hip cut flat at ≈ 4.5 m) with two rows of dormers. The wing ends step
// down in storey-high terraces. Bars around the two / one courtyards follow the OSM rings (local frame turned
// 3° to the PKU grid); storey heights (4.2 m arcade, 3.5 m floors), the bay, the roof pitch, which ends step,
// the porch positions and the dormer spacing are photo estimates. 理科楼连接段 (relation/14962080) keeps its voxels.
import * as T from 'three';
import {atlas} from '../lib/paint.js';
import {box,cylinder} from '../lib/geometry.js';
import {tiles,roofTiles,noise} from '../lib/facade.js';
import {metres,elevation,pane,letters,plate} from '../lib/campus.js';
import {massing,mansard} from '../lib/blocks.js';

const SKEW=.0525;   // OSM edges run 3.0° off the axes (same as 新太阳)
// Photographed sunlit tile ≈ #cfcfcb, roof ≈ #6a6462, eave concrete ≈ #b8b5ae; painted at ≈ 1/1.4.
const TILE='#bcbcb8',TILE_SHADE='#adada9',ROOF='#4c4746',CONCRETE='#9b9993',FRAME='#2a2d30',PIER='#c4c4bf';
const GF=4.2,FL=3.5,LOG=3.5,EAVE=.9,BAY=3.6,RISE=4.5,RUN=4.2;

// Bars [x0,z0,x1,z1] in the local frame (+x east, +z south), `levels` = typical floors (full height when
// equal to the building's `typ`, a terrace when fewer). Courtyards come out of the bar layout, not holes.
const BUILDINGS=[
  {id:'pku-like-1',name:'理科一号楼',way:'relation/13059307',centre:[275.4,286.0],typ:5,
    bars:[[-41,-58.4,-21.3,56],[-41,-55,25.2,-33],[-41,-6,20.2,13],[-41,37.9,16.2,56],[8,13,20.2,56],[6,-33,24.8,-6],[24.8,-48,46.2,-18]],
    // Terraces at the free ends of the north-east arm and the south bar (lk_pkuef-style steps; which ends is an estimate).
    steps:[{bar:6,side:'+x',n:3},{bar:0,side:'-z',n:2},{bar:0,side:'+z',n:2}],
    porches:[{x:-41,z:0,face:'-x'},{x:46.2,z:-33,face:'+x'}],sign:null},
  {id:'pku-like-2',name:'理科二号楼',way:'relation/14962081',centre:[388.9,275.1],typ:4,
    bars:[[-29.8,-26.2,-17.9,33.5],[-17.9,-33.5,29.7,-16.4],[-17.9,10.8,29.7,33.5],[14.5,-16.4,29.7,10.8]],
    steps:[{bar:0,side:'-z',n:3},{bar:0,side:'+z',n:3},{bar:1,side:'+x',n:2},{bar:2,side:'+x',n:2}],
    porches:[{x:29.7,z:-2.8,face:'+x'},{x:-29.8,z:3.6,face:'-x'}],sign:{text:'逸夫苑',x:-29.8,z:-6,face:'-x'}},
  {id:'pku-like-3',name:'理科三号楼',way:'relation/11975585',centre:[385.6,181.7],typ:4,
    bars:[[-38.5,-22.4,-24.3,32.7],[-26,-33.5,14.4,-11.4],[-24.3,15.2,35.1,32.7],[2.5,-25.4,23.4,15.2],[23.3,11.3,38.4,24.7]],
    steps:[{bar:1,side:'+x',n:2},{bar:2,side:'+x',n:2},{bar:0,side:'-z',n:2}],
    porches:[{x:-38.5,z:5,face:'-x'},{x:38.4,z:18,face:'+x'}],sign:null},
  {id:'pku-like-5',name:'理科五号楼',way:'relation/3249764',centre:[391.1,403.1],typ:3,
    bars:[[-28.7,-20.6,-15.4,21.6],[-21.8,-28.5,22.2,-11.2],[-20.6,10.6,22.6,28.6],[14.7,-20.7,28.7,20.9]],
    steps:[{bar:1,side:'-x',n:2},{bar:2,side:'-x',n:2},{bar:3,side:'+z',n:2}],
    porches:[{x:0,z:28.6,face:'+z'},{x:0,z:-28.5,face:'-z'}],sign:null},
];

// Split `n` terrace slices (3.6 m deep, one storey lower each) off one end of a bar.
function withSteps(bars,steps,typ){
  const out=bars.map(b=>({x0:b[0],z0:b[1],x1:b[2],z1:b[3],levels:typ}));
  for(const {bar,side,n} of steps){
    const b=out[bar],D=BAY;
    for(let k=1;k<=n;k++){
      const lv=typ-k;if(lv<1)break;
      let s;
      if(side==='+x')s={x0:b.x1,z0:b.z0,x1:b.x1+D,z1:b.z1,levels:lv};
      else if(side==='-x')s={x0:b.x0-D,z0:b.z0,x1:b.x0,z1:b.z1,levels:lv};
      else if(side==='+z')s={x0:b.x0,z0:b.z1,x1:b.x1,z1:b.z1+D,levels:lv};
      else s={x0:b.x0,z0:b.z0-D,x1:b.x1,z1:b.z0,levels:lv};
      // Keep the OSM extent: shrink the bar by the slices instead of growing past the outline.
      if(side==='+x'){b.x1-=D;s.x0-=k*D;s.x1-=k*D;}
      else if(side==='-x'){b.x0+=D;s.x0+=k*D;s.x1+=k*D;}
      else if(side==='+z'){b.z1-=D;s.z0-=k*D;s.z1-=k*D;}
      else{b.z0+=D;s.z0+=k*D;s.z1+=k*D;}
      out.push(s);
    }
  }
  return out;
}

export const LIKE_SPEC=BUILDINGS.map(spec=>({
  id:spec.id,campus:'pku',replaces:[spec.way],
  build(ctx){
    const {detail,anchor}=ctx,typ=spec.typ;
    const group=new T.Group();
    group.position.set(spec.centre[0],anchor.ground,spec.centre[1]);group.rotation.y=SKEW;
    const A=atlas(ctx,detail>0?1024:512);
    const LIT='rgba(52,66,78,.62)',DARK='rgba(40,48,56,.9)';
    const tile=(c,w,h,s=3,base=TILE)=>{c.fillStyle=base;c.fillRect(0,0,w,h);noise(c,w,h,.05,s);c.fillStyle='rgba(0,0,0,.08)';for(let y=0;y<h;y+=.3)c.fillRect(0,y,w,.025);for(let x=0;x<w;x+=.3)c.fillRect(x,0,.02,h);};
    const px=detail>0?20:12;
    // Ground arcade: glazing recessed between 0.6 m tile piers, a dark soffit line under the first floor.
    const uvGround=A.add('g',BAY*px|0,GF*px|0,metres(BAY,GF,(c,w,h)=>{tile(c,w,h,4,TILE_SHADE);c.fillStyle='rgba(0,0,0,.3)';c.fillRect(.6,.25,w-1.2,h-.25);pane(c,.75,.4,w-1.5,h-.4,{cols:3,rows:2,frame:FRAME,tint:LIT,bar:.07});c.fillStyle=PIER;c.fillRect(0,0,.6,h);c.fillRect(w-.6,0,.6,h);}));
    const uvDoor=A.add('d',BAY*px|0,GF*px|0,metres(BAY,GF,(c,w,h)=>{tile(c,w,h,5,TILE_SHADE);c.fillStyle='rgba(0,0,0,.3)';c.fillRect(.6,.25,w-1.2,h-.25);pane(c,.75,.4,w-1.5,1.3,{cols:3,rows:1,frame:FRAME,tint:LIT});pane(c,.9,1.7,w-1.8,h-1.75,{cols:2,rows:1,frame:'#555a5e',tint:'rgba(70,84,96,.6)',bar:.1});c.fillStyle=PIER;c.fillRect(0,0,.6,h);c.fillRect(w-.6,0,.6,h);}));
    // Typical bay: one 2.4 × 1.6 m window on a thin sill, an air-conditioner box beside it (lk_eecs).
    const typical=(lit,s,ac)=>metres(BAY,FL,(c,w,h)=>{tile(c,w,h,s);c.fillStyle='rgba(0,0,0,.14)';c.fillRect(.55,.95,2.5,1.72);pane(c,.6,1.0,2.4,1.6,{cols:3,rows:1,frame:FRAME,tint:lit?LIT:DARK,bar:.07});c.fillStyle='#b5b3ad';c.fillRect(.5,2.62,2.6,.1);if(ac&&detail>0){c.fillStyle='#c9c8c3';c.fillRect(3.05,1.5,.45,.38);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(3.05,1.84,.45,.05);}});
    const uvTyp=[A.add('t0',BAY*px|0,FL*px|0,typical(1,6,1)),A.add('t1',BAY*px|0,FL*px|0,typical(0,7,0)),A.add('t2',BAY*px|0,FL*px|0,typical(1,8,1)),A.add('t3',BAY*px|0,FL*px|0,typical(0,9,1))];
    // Loggia storey: dark recess behind square tile piers, a pale slab line at the floor.
    const uvLog=A.add('l',BAY*px|0,LOG*px|0,metres(BAY,LOG,(c,w,h)=>{tile(c,w,h,10,TILE_SHADE);c.fillStyle='rgba(0,0,0,.42)';c.fillRect(.5,0,w-1,h-.3);pane(c,.9,.5,w-1.8,h-1.1,{cols:2,rows:1,frame:'#3a3d40',tint:'rgba(44,54,62,.55)',bar:.06});c.fillStyle=PIER;c.fillRect(0,0,.5,h);c.fillRect(w-.5,0,.5,h);c.fillStyle='#b0ada6';c.fillRect(0,h-.3,w,.3);}));
    // Eave slab with rafter ends (lk_pkuef: concrete beams every 1.2 m under the roof).
    const uvEave=A.add('e',BAY*px|0,EAVE*px|0,metres(BAY,EAVE,(c,w,h)=>{c.fillStyle=CONCRETE;c.fillRect(0,0,w,h);c.fillStyle='rgba(0,0,0,.28)';c.fillRect(0,h*.55,w,h*.45);c.fillStyle='#9d9b95';for(let x=.3;x<w;x+=1.2)c.fillRect(x,h*.5,.5,h*.5);}));
    const uvParapet=A.add('p',BAY*px|0,16,metres(BAY,.8,(c,w,h)=>{tile(c,w,h,11);c.fillStyle='#b5b3ad';c.fillRect(0,0,w,.12);}));
    const uvRoof=A.add('roof',256,128,roofTiles(ROOF,20,40));
    const uvWhite=A.add('white',8,8,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);});
    let uvSign=null;
    if(spec.sign&&detail>0)uvSign=A.add('sign',40,200,metres(2,10,(c,w,h)=>{tile(c,w,h,12);[...spec.sign.text].forEach((ch,i)=>letters(c,ch,1,1.6+i*3.3,1.5,'#b98d3a',{font:'"KaiTi","STKaiti","AR PL UKai CN","Noto Serif CJK SC",serif'}));}));

    const bars=withSteps(spec.bars,spec.steps,typ);
    const topOf=b=>b.levels>=typ?GF+typ*FL+LOG+EAVE:GF+b.levels*FL+.8;
    const bandsOf=(b,k)=>{
      const bands=[[GF,(c,n)=>(c===Math.floor(n/2)&&n>=3&&(k%3===0))?uvDoor:uvGround]];
      for(let f=0;f<b.levels;f++)bands.push([FL,(c)=>uvTyp[(c*7+f*3+k)%4]]);
      if(b.levels>=typ)bands.push([LOG,uvLog],[EAVE,uvEave]);else bands.push([.8,uvParapet]);
      return bands;
    };
    const walls=[],plain=[];
    for(const r of massing(bars,topOf)){
      const bands=bandsOf(bars[r.bar],r.bar);let y=0;const use=[];
      for(const [hh,uv] of bands){if(y>=r.y0-.01&&y+hh<=r.y1+.01)use.push([hh,uv]);y+=hh;}
      if(use.length)walls.push(...elevation(r.a,r.b,r.y0,BAY,use));
    }
    bars.forEach((b,k)=>{
      const top=topOf(b),w=b.x1-b.x0,d=b.z1-b.z0,cx=(b.x0+b.x1)/2,cz=(b.z0+b.z1)/2;
      if(b.levels>=typ){
        // Roof slab top under the roof, then the cut hip with its dormers.
        walls.push(mansard(w,d,RISE,RUN,1.1,cx,top,cz,uvRoof));
        if(detail>0){
          const rows=detail>1?[1.0,2.7]:[1.6];
          const dormers=(len,along)=>{
            for(const t of rows)for(let s=-len/2+BAY/2;s<len/2-1;s+=BAY){
              const up=t,inset=t;
              for(const side of [-1,1]){
                const px=along?cx+s:cx+side*(w/2+1.1-inset),pz=along?cz+side*(d/2+1.1-inset):cz+s;
                plain.push(box(along?1.4:.9,1.1,along?.9:1.4,'#8a8683',px,top+up,pz));
                plain.push(box(along?1.1:.08,.7,along?.08:1.1,'#394a52',px+(along?0:side*.5),top+up+.2,pz+(along?side*.5:0)));
              }
            }
          };
          if(w>=d)dormers(w-2*RUN,true);else dormers(d-2*RUN,false);
        }
      }else{
        plain.push(plate([[b.x0,b.z0],[b.x1,b.z0],[b.x1,b.z1],[b.x0,b.z1]],top+k*.004,'#8f8d88'));
        // Tiled slope capping the terrace parapet on its outer edges (lk_pkuef).
        if(detail>0)plain.push(box(w+.3,.25,d+.3,ROOF,cx,top-.25,cz));
      }
    });
    // Entrance porches: four round columns, a flat slab with a balustraded terrace, steps (like2_18).
    if(detail>0)for(const p of spec.porches){
      const out=p.face==='+x'?[1,0]:p.face==='-x'?[-1,0]:p.face==='+z'?[0,1]:[0,-1],alongX=out[0]===0;
      const px=p.x+out[0]*3.2,pz=p.z+out[1]*3.2;
      plain.push(box(alongX?10:6.4,.5,alongX?6.4:10,'#b3b0a9',px,GF-.5,pz));
      for(const u of [-3.4,-1.1,1.1,3.4])plain.push(cylinder(.3,.3,GF-.5,'#8e8a86',alongX?px+u:p.x+out[0]*5.6,0,alongX?p.z+out[1]*5.6:pz+u,detail>1?12:8));
      plain.push(box(alongX?10:.2,.9,alongX?.2:10,'#c8c5bd',alongX?px:p.x+out[0]*6.3,GF,alongX?p.z+out[1]*6.3:pz));
      for(let i=0;i<3;i++)plain.push(box(alongX?7:.35*(3-i),.15*(3-i),alongX?.35*(3-i):7,'#a9a69f',alongX?px:p.x+out[0]*(6.4+.17*(3-i)),0,alongX?p.z+out[1]*(6.4+.17*(3-i)):pz));
    }
    if(uvSign){
      const s=spec.sign,g=new T.PlaneGeometry(2,10);g.translate(0,5,0);
      if(s.face==='-x')g.rotateY(-Math.PI/2);else if(s.face==='+x')g.rotateY(Math.PI/2);else if(s.face==='-z')g.rotateY(Math.PI);
      g.translate(s.x+(s.face==='-x'?-.05:s.face==='+x'?.05:0),GF+.6,s.z+(s.face==='-z'?-.05:s.face==='+z'?.05:0));
      walls.push({geometry:g,color:'#ffffff',uv:uvSign});
    }
    group.add(ctx.merge([...walls,...plain.map(p=>({...p,uv:p.uv||uvWhite}))],ctx.material({map:A.texture(),snow:.7,glow:.8,flat:true})));
    return group;
  },
}));
