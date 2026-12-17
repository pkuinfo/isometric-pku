import {atlas} from '../lib/paint.js';
import {box,part} from '../lib/geometry.js';
import {metres,brickWall} from '../lib/campus.js';

// 西阶梯教室 (west lecture theatre, 高田芳行馆) north-west of the 大草坪, between 科学馆 and the 大礼堂.
// Sources (SOURCES.md, U10): Wikimedia Commons File:West Lecture Hall of Tsinghua University.JPG
// (そらみみ, 2015, CC BY-SA 4.0) and File:清華大學西階.jpg (葉又嘉, 2020, CC BY-SA 4.0); the 2019 forum
// photo on lanjinger.com/d/113530; Esri World Imagery 2026-01-11.
// What they show: one broad low-pitched gable over the whole 18 m front, deep eaves with a pale
// concrete verge; the front is a dark glass wall with a pale spandrel band at mid height between
// two red-brick end bays, the brick largely under Boston ivy, and in its middle a tall red-brick
// round arch round the doors; four wide steps. The aerial has the ridge along the long (east–west)
// axis and a grey sheet roof, so the gable front is the east end, on the paved court.
// Footprint 25.8 × 18 m (OSM way/80716732). Eave 6 m and apex 10 m are read from the photos against
// the doors (± 10 %). The long side walls and the west end are not in any photo: plain brick, no
// openings drawn.
const W=18,D=25.8,EAVE=6,APEX=10,OVER=1.6,VERGE=1.4;
const BRICK=[142,88,68],ROOF='#8a8d8e',VERGE_C='#d6d3c9';

export default {
  id:'thu-west-lecture',campus:'thu',replaces:['way/80716732'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const g=new T.Group();
    const A=atlas(ctx,detail>1?1024:512),px=detail>1?40:detail?26:14;
    const brick=(c,w,h,s)=>brickWall(c,0,0,w,h,{base:BRICK,course:.075,unit:[.2,.26],jitter:12,joint:'rgba(205,190,175,.45)',s});
    // East front, one canvas (18 × 10 m, top = apex): brick, ivy on the end bays, glass wall, arch.
    const uvFront=A.add('front',Math.round(W*px),Math.round(APEX*px),metres(W,APEX,(c,w,h)=>{
      brick(c,w,h,3);
      const gx=4.4,gw=w-2*gx,top=h-EAVE-2.6;                       // glass wall between the brick bays
      c.fillStyle='#232a30';c.fillRect(gx,top,gw,h-top);
      c.fillStyle='rgba(120,150,170,.22)';c.fillRect(gx,top,gw,(h-top)*.45);
      c.fillStyle='#b9bcb8';c.fillRect(gx,h-4.1,gw,.7);                                   // spandrel band
      c.fillStyle='#14181b';for(let x=gx;x<=gx+gw+.01;x+=gw/8)c.fillRect(x-.04,top,.08,h-top);
      for(const y of [h-2.6,h-5.6,h-7.0])c.fillRect(gx,y,gw,.07);
      // Brick arch: 4.8 m wide, springing 6.3 m up, round head; glass inside, doors at its foot.
      const ax=w/2,r=2.4,sp=h-6.3,t=.55;
      c.fillStyle='#b06a50';c.beginPath();c.moveTo(ax-r,h);c.lineTo(ax-r,sp);c.arc(ax,sp,r,Math.PI,0);c.lineTo(ax+r,h);c.closePath();c.fill();
      c.fillStyle='#232a30';c.beginPath();c.moveTo(ax-r+t,h);c.lineTo(ax-r+t,sp);c.arc(ax,sp,r-t,Math.PI,0);c.lineTo(ax+r-t,h);c.closePath();c.fill();
      c.fillStyle='#14181b';c.fillRect(ax-.04,sp-r+t,.08,h-sp+r-t);for(const y of [h-2.6,h-4.4,sp])c.fillRect(ax-r+t,y,2*(r-t),.07);
      c.fillStyle='#3a2f2a';c.fillRect(ax-1.1,h-2.4,2.2,2.4);
      // Ivy over the brick bays (all three photos), thinning to the top and to the outer corners.
      let s=11;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
      for(let i=0;i<(detail?1500:400);i++){
        const side=rnd()<.5?0:1,x=side?w-gx+rnd()*gx*.92:gx*.08+rnd()*gx*.92,y=h-rnd()*(EAVE+1.2);
        if(rnd()<(h-y)/(EAVE+1.2)*.5)continue;
        c.fillStyle=rnd()<.5?'#3f6a33':'#557f3d';c.beginPath();c.arc(x,y,.1+rnd()*.14,0,7);c.fill();
      }
    }));
    const uvSide=A.add('side',Math.round(D*px*.5),Math.round(EAVE*px*.5),metres(D,EAVE,(c,w,h)=>{brick(c,w,h,5);c.fillStyle='#8d8a82';c.fillRect(0,h-.5,w,.5);}));
    const uvBack=A.add('back',Math.round(W*px*.5),Math.round(APEX*px*.5),metres(W,APEX,(c,w,h)=>{brick(c,w,h,7);c.fillStyle='#8d8a82';c.fillRect(0,h-.5,w,.5);}));
    const uvWhite=A.add('white',8,8,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);});
    // Triangles [x,y,z, u,v] (v up) → a part with its UVs placed in an atlas cell (top = v 1).
    const mesh=(tris,rect,color='#ffffff')=>{
      const pos=[],uv=[];
      for(const [x,y,z,u,v] of tris){pos.push(x,y,z);uv.push(rect[0]+u*rect[2],rect[1]+(1-v)*rect[3]);}
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
      geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      geo.computeVertexNormals();
      return part(geo,color);
    };
    const hw=W/2,hd=D/2,parts=[];
    // Gable ends: a pentagon (wall + gable) facing ±z.
    const gable=(z,s,rect)=>{
      const P=(x,y)=>[s*x,y,z,(x+hw)/W,y/APEX];
      return mesh([P(-hw,0),P(hw,0),P(hw,EAVE), P(-hw,0),P(hw,EAVE),P(-hw,EAVE), P(-hw,EAVE),P(hw,EAVE),P(0,APEX)],rect);
    };
    parts.push(gable(hd,1,uvFront),gable(-hd,-1,uvBack));
    for(const s of [1,-1]){                                         // long side walls
      const Q=(z,y)=>[s*hw,y,-s*z,(z+hd)/D,y/EAVE];
      parts.push(mesh([Q(-hd,0),Q(hd,0),Q(hd,EAVE), Q(-hd,0),Q(hd,EAVE),Q(-hd,EAVE)],uvSide));
    }
    // Roof: two sheet slopes with deep eaves, pale verge boards on both gables and eave fascias.
    const k=(APEX-EAVE)/hw,ex=hw+OVER,ey=EAVE-OVER*k,zf=hd+VERGE,TH=.4;
    for(const s of [1,-1]){
      const R=(x,z)=>[s*x,x===0?APEX+.12:ey+.12,s*z,.5,.5];
      parts.push(mesh([R(ex,zf),R(ex,-zf),R(0,-zf), R(ex,zf),R(0,-zf),R(0,zf)],uvWhite,ROOF));
      for(const e of [1,-1]){                                        // verge board on gable e
        const V=(x,dy)=>[s*x,(x===0?APEX+.12:ey+.12)-dy,e*zf,.5,.5];
        const quad=[V(ex,0),V(0,0),V(0,TH), V(ex,0),V(0,TH),V(ex,TH)];
        parts.push(mesh(s*e>0?quad:[quad[0],quad[2],quad[1],quad[3],quad[5],quad[4]],uvWhite,VERGE_C));
      }
      parts.push({...box(.2,TH,2*zf,VERGE_C,s*ex,ey+.12-TH,0),uv:uvWhite});
    }
    // Four wide steps before the front.
    for(let i=0;i<4;i++)parts.push({...box(11+i*1.2,.15*(4-i),.45,'#a9a69f',0,0,hd+.25+i*.45),uv:uvWhite});
    g.add(ctx.merge(parts,ctx.material({map:A.texture(),snow:.7,flat:true})));
    g.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    g.rotation.y=(5.31+90)*Math.PI/180;
    return g;
  },
};
