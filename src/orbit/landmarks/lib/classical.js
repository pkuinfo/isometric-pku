import * as T from 'three';
import {pose,part,box,cylinder,lathe,surface,prism} from './geometry.js';
import {offset,cap} from './massing.js';

// Western-classical and red-brick vocabulary shared by the Tsinghua landmarks (1909–1931 Murphy /
// Fischer campus) and reusable elsewhere. Every builder returns parts for ctx.merge(); the local
// frame is x along the facade, y up, +z towards the viewer (front). Metres. Proportions follow
// the Tuscan/Doric/Ionic rules of thumb (column 7–9 diameters, entablature ≈ 1/4 column) unless a
// photo-measured value is passed in.

export const STONE=0xe7e3d8, STONE_SHADE=0xd9d4c6, GRANITE=0x8a8880, BRONZE=0x3a3028, GLASS=0x394a52;

// Column with entasis. order: tuscan | doric | ionic. Flutes only at detail 2 (24 flutes).
export function column({r=.3,h=4,order='tuscan',detail=1,x=0,y=0,z=0,color=STONE,flutes=false,plinth=true}){
  const parts=[],seg=detail>1?20:detail?12:8,cap=r*.42;
  const shaftH=h-cap-(plinth?r*.5:0),y0=y+(plinth?r*.5:0);
  if(plinth){
    parts.push(box(r*2.3,r*.25,r*2.3,color,x,y,z));
    parts.push(lathe([[r*1.05,r*.25],[r*1.35,r*.3],[r*1.35,r*.42],[r*1.05,r*.5]],color,x,y,z,seg));
  }
  // Entasis: full diameter for the lower third, then a gentle taper to .82 r at the neck.
  const profile=t=>r*(t<.33?1:1-.18*((t-.33)/.67)**1.6);
  if(flutes && detail>1){
    const n=24;
    parts.push({...surface(n*2,6,(u,v)=>{
      const a=u*Math.PI*2,rr=profile(v)*(1-.06*Math.max(0,Math.cos(a*n))**2);
      return [x+Math.cos(a)*rr,y0+v*shaftH,z-Math.sin(a)*rr];
    },color)});
  }else{
    const prof=[];for(let i=0;i<=4;i++)prof.push([profile(i/4),y0-y+i/4*shaftH]);
    parts.push(lathe(prof,color,x,y,z,seg));
  }
  const top=y0+shaftH,neck=profile(1);
  if(order==='ionic'){
    parts.push(lathe([[neck,0],[neck*1.15,cap*.25],[neck*1.3,cap*.4]],color,x,top,z,seg));
    parts.push(box(neck*2.9,cap*.22,neck*2.1,color,x,top+cap*.4,z));
    // Volutes: a pair of scrolls on the front and back faces of the capital.
    const vr=neck*.42;
    for(const side of [-1,1])for(const face of [-1,1]){
      const g=new T.TorusGeometry(vr,vr*.36,detail>1?6:4,detail>1?12:8);
      g.rotateX(Math.PI/2);g.rotateZ(Math.PI/2);
      parts.push(part(g,color,pose(x+side*neck*1.05,top+cap*.42,z+face*neck*.75)));
    }
    parts.push(box(neck*2.9,cap*.38,neck*2.2,color,x,top+cap*.62,z));
  }else if(order==='doric'){
    parts.push(lathe([[neck,0],[neck*1.05,cap*.25],[neck*1.4,cap*.6],[neck*1.42,cap*.62]],color,x,top,z,seg));
    parts.push(box(neck*2.9,cap*.38,neck*2.9,color,x,top+cap*.62,z));
  }else{
    parts.push(lathe([[neck,0],[neck*1.08,cap*.2],[neck*1.3,cap*.55]],color,x,top,z,seg));
    parts.push(box(neck*2.7,cap*.45,neck*2.7,color,x,top+cap*.55,z));
  }
  return parts;
}

// Flat pilaster strip with a small cap, used on the back of 二校门 and on brick facades.
export function pilaster({w=.5,h=4,d=.12,x=0,y=0,z=0,color=STONE}){
  return [box(w,h,d,color,x,y,z),box(w*1.3,h*.06,d*1.5,color,x,y+h*.94,z),box(w*1.2,h*.04,d*1.3,color,x,y,z)];
}

// Architrave + frieze + projecting cornice. dentils at detail ≥ 1.
export function entablature({w,d,x=0,y=0,z=0,h=1,color=STONE,dentils=false,detail=1,frieze=color}){
  const a=h*.3,f=h*.35,c=h-a-f,parts=[];
  parts.push(box(w,a,d,color,x,y,z));
  parts.push(box(w,f,d*.98,frieze,x,y+a,z));
  parts.push(box(w+c*.6,c*.4,d+c*.6,color,x,y+a+f,z));
  parts.push(box(w+c*1.4,c*.6,d+c*1.4,color,x,y+a+f+c*.4,z));
  if(dentils && detail>0){
    const pitch=.28,n=Math.floor((w+c*.4)/pitch);
    for(let i=0;i<n;i++){
      const px=x-(n-1)*pitch/2+i*pitch;
      parts.push(box(pitch*.5,c*.3,.1,color,px,y+a+f+c*.05,z+d/2+c*.3));
      parts.push(box(pitch*.5,c*.3,.1,color,px,y+a+f+c*.05,z-d/2-c*.3));
    }
  }
  return parts;
}

// Triangular pediment: tympanum slab + raking cornice. rise = height of the apex above the base.
export function pediment({w,rise,d,x=0,y=0,z=0,color=STONE,tympanum=color,band=.28}){
  const shape=new T.Shape();shape.moveTo(-w/2,0);shape.lineTo(w/2,0);shape.lineTo(0,rise);shape.closePath();
  const g=new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:false});g.translate(0,0,-d/2);
  const parts=[part(g,tympanum,pose(x,y,z))];
  const len=Math.hypot(w/2,rise),angle=Math.atan2(rise,w/2);
  for(const s of [-1,1]){
    const b=new T.BoxGeometry(len+band,band,d+band*1.2);
    b.translate(0,band/2,0);
    const m=new T.Matrix4().makeTranslation(x+s*w/4,y+rise/2-band*.1,z).multiply(new T.Matrix4().makeRotationZ(-s*angle));
    parts.push(part(b,color,m));
  }
  parts.push(box(w+band*1.6,band*.8,d+band*1.2,color,x,y-band*.8,z));
  return parts;
}

// Wall slab with arched / flat openings, built from one extruded shape with holes.
// openings: [{x, w, h (crown height), round:true|false, sill:0}]
export function wall({w,h,d,x=0,y=0,z=0,ry=0,color=STONE,openings=[],segments=16}){
  const shape=new T.Shape();shape.moveTo(-w/2,0);shape.lineTo(w/2,0);shape.lineTo(w/2,h);shape.lineTo(-w/2,h);shape.closePath();
  for(const o of openings){
    const hole=new T.Path(),sill=o.sill||0,r=o.w/2,spring=o.round?o.h-r:o.h;
    hole.moveTo(o.x-r,sill);hole.lineTo(o.x+r,sill);hole.lineTo(o.x+r,spring);
    if(o.round)hole.absarc(o.x,spring,r,0,Math.PI,false);else hole.lineTo(o.x-r,spring);
    hole.closePath();shape.holes.push(hole);
  }
  const g=new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:false,curveSegments:segments});g.translate(0,0,-d/2);
  return part(g,color,pose(x,y,z,ry));
}

// Moulded archivolt (voussoir ring) around a semicircular opening, plus a keystone.
export function archivolt({w,h,band=.3,d=.12,x=0,y=0,z=0,color=STONE,keystone=true,segments=18}){
  const r=w/2,spring=h-r,shape=new T.Shape();
  shape.absarc(0,0,r+band,0,Math.PI,false);shape.absarc(0,0,r,Math.PI,0,true);shape.closePath();
  const g=new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:false,curveSegments:segments});g.translate(0,0,-d/2);
  const parts=[part(g,color,pose(x,y+spring,z))];
  for(const s of [-1,1])parts.push(box(band*1.25,band*.5,d*1.3,color,x+s*(r+band/2),y+spring-band*.5,z));
  if(keystone)parts.push(box(band*1.1,band*1.55,d*1.6,color,x,y+h-band*.45,z));
  return parts;
}

// Flight of steps rising towards -z (into the building). Front edge at z, top landing at z-n*tread.
export function steps({w,n=5,rise=.16,tread=.34,x=0,y=0,z=0,color=GRANITE,cheeks=false}){
  const parts=[];
  for(let i=0;i<n;i++)parts.push(box(w,rise,(n-i)*tread,color,x,y+i*rise,z-(n-i)*tread/2));
  if(cheeks)for(const s of [-1,1])parts.push(box(.45,n*rise+.3,n*tread+.2,color,x+s*(w/2+.22),y,z-n*tread/2-.1));
  return parts;
}

// Window with a white stone surround, dark frame, recessed glazing and mullions (detail ≥ 1).
export function window_({w=1.2,h=2.2,x=0,y=0,z=0,d=.18,frame=BRONZE,glass=GLASS,surround=STONE,sill=true,arched=false,cols=2,rows=3,detail=1,lintel=true}){
  const parts=[];
  parts.push(box(w,h,.02,glass,x,y,z-d));
  const f=.07;
  parts.push(box(w,f,d,frame,x,y,z-d/2),box(w,f,d,frame,x,y+h-f,z-d/2),box(f,h,d,frame,x-w/2+f/2,y,z-d/2),box(f,h,d,frame,x+w/2-f/2,y,z-d/2));
  if(detail>1){
    for(let i=1;i<cols;i++)parts.push(box(.05,h,d*.6,frame,x-w/2+i*w/cols,y,z-d*.7));
    for(let j=1;j<rows;j++)parts.push(box(w,.05,d*.6,frame,x,y+j*h/rows,z-d*.7));
  }
  if(surround!==null && detail>0){
    const b=.16;
    parts.push(box(b,h+(arched?0:b),.08,surround,x-w/2-b/2,y-(sill?0:0),z+.04),box(b,h+(arched?0:b),.08,surround,x+w/2+b/2,y,z+.04));
    if(sill)parts.push(box(w+b*2.6,.12,.22,surround,x,y-.12,z+.1));
    if(arched)parts.push(...archivolt({w,h,band:b,d:.1,x,y,z:z+.04,color:surround,keystone:detail>0}));
    else if(lintel && detail>1)parts.push(box(w+b*2,b,.1,surround,x,y+h,z+.05));
  }
  return parts;
}

// Balustrade with turned balusters between a plinth and a coping rail.
export function balustrade({w,h=.95,x=0,y=0,z=0,color=STONE,detail=1,pitch=.26}){
  const parts=[box(w,.1,.3,color,x,y,z),box(w,.09,.32,color,x,y+h-.09,z)];
  if(detail>0){
    const n=Math.max(1,Math.floor(w/pitch)),seg=detail>1?8:5;
    for(let i=0;i<n;i++){
      const px=x-(n-1)*pitch/2+i*pitch;
      parts.push(lathe([[.05,0],[.09,.12],[.045,.4],[.07,.6],[.045,.78]],color,px,y+.1,z,seg));
    }
  }else parts.push(box(w,h-.19,.14,color,x,y+.1,z));
  return parts;
}

// Dome from a profile (sphere segment flattened by `squash`) sitting on a drum of n sides.
export function dome({r,h,x=0,y=0,z=0,color,seg=24,rings=10,ribs=0,ribColor=color}){
  const prof=[];
  for(let i=0;i<=rings;i++){const a=i/rings*Math.PI/2;prof.push([Math.cos(a)*r,Math.sin(a)*h]);}
  const parts=[lathe(prof,color,x,y,z,seg)];
  for(let i=0;i<ribs;i++){
    const a=i/ribs*Math.PI*2;
    for(let j=0;j<rings-1;j++){
      const a0=j/rings*Math.PI/2,a1=(j+1)/rings*Math.PI/2;
      const p0=new T.Vector3(x+Math.cos(a)*Math.cos(a0)*r,y+Math.sin(a0)*h,z-Math.sin(a)*Math.cos(a0)*r);
      const p1=new T.Vector3(x+Math.cos(a)*Math.cos(a1)*r,y+Math.sin(a1)*h,z-Math.sin(a)*Math.cos(a1)*r);
      parts.push(beam(p0,p1,.08,ribColor));
    }
  }
  return parts;
}

// Square-section beam between two points.
export function beam(a,b,t,color){
  const delta=b.clone().sub(a),g=new T.BoxGeometry(t,delta.length(),t);
  const m=new T.Matrix4().compose(a.clone().add(b).multiplyScalar(.5),new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),delta.clone().normalize()),new T.Vector3(1,1,1));
  return part(g,color,m);
}

// Regular polygon prism (drum). Flat-shaded sides.
export function polygonPrism({sides=8,r,h,x=0,y=0,z=0,color,rot=0}){
  const g=new T.CylinderGeometry(r,r,h,sides,1);g.translate(0,h/2,0);g.rotateY(rot);
  return part(g,color,pose(x,y,z));
}

// A gabled roof slab (two pitched planes with a thin edge), ridge along x.
export function gableRoof({w,d,rise,x=0,y=0,z=0,color,thick=.2,overhang=.4}){
  // Counter-clockwise profile so the extruded slopes face outward.
  const shape=new T.Shape(),low=-overhang*rise/(d/2);
  shape.moveTo(-d/2-overhang,low-thick);shape.lineTo(0,rise-thick);shape.lineTo(d/2+overhang,low-thick);
  shape.lineTo(d/2+overhang,low);shape.lineTo(0,rise);shape.lineTo(-d/2-overhang,low);shape.closePath();
  const g=new T.ExtrudeGeometry(shape,{depth:w,bevelEnabled:false});
  g.rotateY(Math.PI/2);g.translate(-w/2,0,0);
  return part(g,color,pose(x,y,z));
}

// Hipped roof (four slopes) over a w×d rectangle with ridge along x; ridgeLen 0 = pyramid.
export function hipRoof({w,d,rise,x=0,y=0,z=0,color,overhang=.5,ridge=w-d}){
  const hw=w/2+overhang,hd=d/2+overhang,rl=Math.max(0,ridge)/2;
  const g=new T.BufferGeometry();
  const base=[[-hw,0,hd],[hw,0,hd],[hw,0,-hd],[-hw,0,-hd]],top=[[-rl,rise,0],[rl,rise,0]];
  const tri=[];
  const push=(...p)=>{for(const q of p)tri.push(...q);};
  push(base[0],base[1],top[1],base[0],top[1],top[0]);
  push(base[1],base[2],top[1]);
  push(base[2],base[3],top[0],base[2],top[0],top[1]);
  push(base[3],base[0],top[0]);
  g.setAttribute('position',new T.Float32BufferAttribute(tri,3));g.computeVertexNormals();
  return part(g,color,pose(x,y,z));
}

// Lamp standard: a cast-iron post with a frosted globe (the pair at the 大礼堂 steps).
export function lampPost({x=0,y=0,z=0,h=3.4,detail=1}){
  const seg=detail>1?10:6;
  return [box(.5,.12,.5,GRANITE,x,y,z),lathe([[.16,0],[.18,.35],[.07,.6],[.06,h-.5],[.09,h-.4]],0x2a2a2a,x,y+.12,z,seg),
    {...lathe([[0,0],[.19,.08],[.24,.25],[.19,.42],[0,.5]],0xf2efe6,x,y+h-.3,z,seg)}];
}

// Moulded band swept round a plan polygon ([[x,z],…], any winding; ressauts and returns welcome):
// profile = [[out,y,smooth?],…] bottom to top, `out` metres beyond the plan line. Mitred plan
// corners stay sharp; profile points flagged smooth share one normal, so cymas and ovolos shade as
// continuous curves instead of stacked slabs. `top` caps the last ring flat, `bottom` the first.
export function moulding(pts,profile,color,{top=true,bottom=false}={}){
  const area=pts.reduce((s,[x,z],i)=>{const [x2,z2]=pts[(i+1)%pts.length];return s+x*z2-x2*z;},0),sg=Math.sign(area)||1;
  const rings=profile.map(([o])=>offset(pts,o)),pos=[],nor=[],m=pts.length;
  // Profile normals in (out, up): per segment, averaged at smooth points.
  const seg=[];for(let k=0;k+1<profile.length;k++){const [o0,y0]=profile[k],[o1,y1]=profile[k+1],l=Math.hypot(o1-o0,y1-y0)||1;seg.push([(y1-y0)/l,-(o1-o0)/l]);}
  const pn=(k,side)=>{                                    // normal of segment k at its end `side` (0 start, 1 end)
    const i=k+side,own=seg[k],o=side?seg[k+1]:seg[k-1];
    if(!profile[i][2]||!o)return own;
    const a=own[0]+o[0],b=own[1]+o[1],l=Math.hypot(a,b)||1;return [a/l,b/l];
  };
  for(let k=0;k<seg.length;k++){
    const y0=profile[k][1],y1=profile[k+1][1],r0=rings[k],r1=rings[k+1],na=pn(k,0),nb=pn(k,1);
    if(Math.abs(y1-y0)<1e-6 && Math.abs(profile[k+1][0]-profile[k][0])<1e-6)continue;
    for(let i=0;i<m;i++){
      const j=(i+1)%m,ex=pts[j][0]-pts[i][0],ez=pts[j][1]-pts[i][1],el=Math.hypot(ex,ez)||1,nx=ez*sg/el,nz=-ex*sg/el;
      const A=[r0[i][0],y0,r0[i][1]],B=[r0[j][0],y0,r0[j][1]],C=[r1[j][0],y1,r1[j][1]],D=[r1[i][0],y1,r1[i][1]];
      const NA=[nx*na[0],na[1],nz*na[0]],NB=[nx*nb[0],nb[1],nz*nb[0]];
      // wind outward: check (B-A)×(D-A) against the face normal
      const ux=B[0]-A[0],uz=B[2]-A[2],vx=D[0]-A[0],vy=D[1]-A[1],vz=D[2]-A[2];
      const cx=0*vz-uz*vy,cy=uz*vx-ux*vz,cz=ux*vy-0*vx,flip=cx*(nx*na[0]+nx*nb[0])+cy*(na[1]+nb[1])+cz*(nz*na[0]+nz*nb[0])<0;
      const tri=flip?[[A,NA],[D,NB],[C,NB],[A,NA],[C,NB],[B,NA]]:[[A,NA],[B,NA],[C,NB],[A,NA],[C,NB],[D,NB]];
      for(const [p,n] of tri){pos.push(...p);nor.push(...n);}
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));
  const parts=[part(g,color)];
  if(top)parts.push(cap(rings[rings.length-1],profile[profile.length-1][1],color));
  if(bottom)parts.push(cap(rings[0],profile[0][1],color,true));
  return parts;
}

// Planar (box) UV projection in metres/pitch, so a repeating map reads at true size.
// pitch may be [across, up] for facade tiles whose bay and storey differ.
export function planarUV(geometry,pitch=1,offset=[0,0]){
  const [pu,pv]=Array.isArray(pitch)?pitch:[pitch,pitch];
  const p=geometry.attributes.position.array,n=geometry.attributes.normal.array,uv=new Float32Array(p.length/3*2);
  for(let i=0;i<p.length;i+=3){
    const ax=Math.abs(n[i]),ay=Math.abs(n[i+1]),az=Math.abs(n[i+2]);
    let u,v;
    if(ay>ax && ay>az){u=p[i];v=p[i+2];}else if(ax>az){u=p[i+2]*Math.sign(n[i]||1);v=p[i+1];}else{u=p[i]*-Math.sign(n[i+2]||1);v=p[i+1];}
    uv[i/3*2]=(u+offset[0])/pu;uv[i/3*2+1]=(v+offset[1])/pv;
  }
  geometry.setAttribute('uv',new T.BufferAttribute(uv,2));
  return geometry;
}

// One facade bay as a repeating tile (bay × storey metres): wall, a punched window with surround
// and sill shadow, optional round head. Canvas y is flipped so the tile reads upright with the
// framework's flipY=false textures. Use with planarUV(geometry,[bay,storey]).
export function facadeTexture(ctx,{size=128,bay=3.6,storey=3.6,window:[ww,wh]=[1.8,2.2],sill=.9,wall='#dcd1b8',surround='#efe9dc',frame='#3a3630',glass='#4a5560',arched=false,bands=0,bandColor='#c9c0ac',mullions=[2,2],shade=.18}={}){
  const W=size,H=Math.round(size*storey/bay);
  const texture=ctx.canvas(W,H,(c,w,h)=>{
    c.translate(0,h);c.scale(1,-1);
    c.fillStyle=wall;c.fillRect(0,0,w,h);
    const sx=w/bay,sy=h/storey,x0=(bay-ww)/2*sx,y0=sill*sy,x1=x0+ww*sx,y1=y0+wh*sy;
    if(surround){c.fillStyle=surround;c.fillRect(x0-sx*.14,y0-sy*.1,(ww+.28)*sx,(wh+.2)*sy);}
    c.fillStyle='rgba(0,0,0,'+shade+')';c.fillRect(x0-sx*.14,y0-sy*.18,(ww+.28)*sx,sy*.1);
    c.fillStyle=frame;c.fillRect(x0,y0,x1-x0,y1-y0);
    c.fillStyle=glass;c.fillRect(x0+sx*.06,y0+sy*.06,x1-x0-sx*.12,y1-y0-sy*.12);
    if(arched){c.fillStyle=frame;c.beginPath();c.arc((x0+x1)/2,y1,(x1-x0)/2,0,Math.PI);c.fill();c.fillStyle=glass;c.beginPath();c.arc((x0+x1)/2,y1,(x1-x0)/2-sx*.06,0,Math.PI);c.fill();}
    c.fillStyle=frame;
    for(let i=1;i<mullions[0];i++)c.fillRect(x0+(x1-x0)*i/mullions[0]-sx*.025,y0,sx*.05,y1-y0);
    for(let j=1;j<mullions[1];j++)c.fillRect(x0,y0+(y1-y0)*j/mullions[1]-sy*.025,x1-x0,sy*.05);
    c.fillStyle='rgba(0,0,0,'+shade*.7+')';c.fillRect(x0,y1-sy*.12,x1-x0,sy*.12);
    for(let b=0;b<bands;b++){c.fillStyle=bandColor;c.fillRect(0,h*(b+1)/(bands+1)-sy*.06,w,sy*.12);}
  });
  texture.wrapS=texture.wrapT=T.RepeatWrapping;
  return texture;
}

// Procedural masonry map: `rows` courses with running bond and mortar joints.
// Tile covers pitch×pitch metres (pass to planarUV). Colours in display sRGB.
export function masonryTexture(ctx,{size=256,pitch=1,brick=[.84,.17],mortar='#c8bfb0',colors=['#a65c48','#9c5140','#b06a52','#8f4a3c'],flemish=false,joint=.16}={}){
  return ctx.canvas(size,size,(c,w,h)=>{
    c.fillStyle=mortar;c.fillRect(0,0,w,h);
    // Whole bricks per tile so the pattern repeats seamlessly. Flemish bond = stretcher + header
    // alternating along each course, courses offset by three quarters of a stretcher.
    const unit=flemish?1.5:1,rows=Math.max(2,2*Math.round(h/(brick[1]/pitch*h)/2)),bh=h/rows;
    const units=Math.max(1,Math.round(w/(brick[0]*unit/pitch*w))),bw=w/units/unit,gap=Math.max(1,bh*joint);
    let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
    for(let j=0;j<rows;j++){
      const shift=(j%2)*(flemish?bw*.75:bw/2);
      for(let i=-1;i<=units;i++)for(const [o,len] of flemish?[[0,bw],[bw,bw*.5]]:[[0,bw]]){
        const x=i*bw*unit+o+shift;
        c.fillStyle=colors[Math.floor(rnd()*colors.length)];
        c.fillRect(x+gap/2,j*bh+gap/2,len-gap,bh-gap);
        if(len<bw){c.fillStyle='rgba(0,0,0,.10)';c.fillRect(x+gap/2,j*bh+gap/2,len-gap,bh-gap);}   // darker headers
        c.fillStyle='rgba(0,0,0,'+(.04+rnd()*.07)+')';c.fillRect(x+gap/2,j*bh+bh-gap*1.5,len-gap,gap);
      }
    }
  });
}

// Horizontal text plaque (Chinese read right to left when rtl). Returns {texture, w, h}.
export function plaqueTexture(ctx,{text,w=512,h=128,rtl=true,ink='#1a1a1a',paper='#f1ede2',border=null,font='serif',pad=.12,seals=false}){
  const chars=[...text];
  const texture=ctx.canvas(w,h,(c,W,H)=>{
    c.fillStyle=paper;c.fillRect(0,0,W,H);
    if(border){c.strokeStyle=border;c.lineWidth=H*.05;c.strokeRect(H*.04,H*.04,W-H*.08,H-H*.08);}
    const n=chars.length,cell=Math.min((W*(1-pad*2))/n,H*(1-pad*2));
    c.fillStyle=ink;c.font='bold '+cell*.86+'px "Noto Serif CJK SC","Songti SC","SimSun","Noto Sans CJK SC",serif';
    c.textAlign='center';c.textBaseline='middle';
    for(let i=0;i<n;i++){
      const k=rtl?n-1-i:i;
      c.fillText(chars[k],W/2+(i-(n-1)/2)*cell,H/2+cell*.04);
    }
    if(seals){
      c.font=cell*.18+'px serif';c.fillStyle='#b03a2e';
      c.fillRect(W*pad*.35,H*.3,cell*.2,cell*.2);c.fillRect(W-W*pad*.35-cell*.2,H*.32,cell*.2,cell*.3);
    }
  });
  texture.wrapS=texture.wrapT=T.ClampToEdgeWrapping;texture.flipY=true;texture.needsUpdate=true;
  return texture;
}

export {pose,part,box,cylinder,lathe,surface,prism};
