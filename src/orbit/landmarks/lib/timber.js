// Qing official-style timber-frame vocabulary (清式营造), parametric and reusable across landmarks.
// Dimensions follow the 清工部《工程做法则例》 proportions loosely; real bay counts and sizes
// come from each landmark's own research notes.
import * as T from 'three';
import {box,cylinder,sphere,surface,loft,part,pose,v3,lerp,flat} from './geometry.js';
import {TILE,TILE_DARK,RED,STONE,GOLD} from './paint.js';

export const RIDGE='#3c3f3c',WOOD='#7a2f24',MARBLE='#d9d6cb';

// Curved tiled roof. style: 'xieshan' (歇山 hip-and-gable), 'wudian' (庑殿 hip), 'yingshan' (硬山 gable).
// width/depth = column grid (檐柱 to 檐柱); the eave overhangs by `overhang`. Returns
// {tiles:[parts with tile-pitch uvs], trim:[parts for the atlas material]}.
// tileUV: [pitch across, length down] in metres; the tile map must hold 4 rows, the last the eave row.
export function roof({width,depth,eaveY,ridgeY,overhang=1.1,style='xieshan',ridgeLength,gableHalf,breakV=.40,
  upturn=.32,flare=.28,detail=1,tileUV=[.22,.30],tileColor='#ffffff',ridgeColor=RIDGE,gableColor='#8a3a30',rafterColor='#5d3b2b',gableBoard=true,
  rafterCap=null}){   // rafterCap: colour of the painted rafter-end square (e.g. gold 万字), detail 2 only
  const H=ridgeY-eaveY,ze=depth/2+overhang,xe=width/2+overhang;
  const xg=gableHalf??(width/2-.25),xu=xg+.55;
  const xr=ridgeLength!=null?ridgeLength/2:style==='xieshan'?xu-.12:style==='yingshan'?xe-.05:width/2-overhang*.4-depth*.22;
  const g=v=>v*(1.25-.25*v);
  const y=v=>ridgeY-H*g(v);
  const seg=detail>1?[18,16]:detail>0?[12,10]:[6,6];
  const tiles=[],trim=[];
  const lift=(t,v)=>Math.pow(Math.max(0,(Math.abs(t)-.55)/.45),2.2)*v*v*v;
  const slopeLen=Math.hypot(ze,H),rows=Math.max(4,Math.round(slopeLen/tileUV[1]/4)*4);
  const halfX=v=>style==='xieshan'?(v<=breakV?xu:lerp(xg,xe,(v-breakV)/(1-breakV))):style==='yingshan'?xe:lerp(xr,xe,v);
  // Main slopes: one surface each for front (+z) and back (-z).
  for(const sz of [1,-1]){
    const vs=style==='xieshan'?[[0,breakV],[breakV,1]]:[[0,1]];
    for(const [v0,v1] of vs){
      const corner=style!=='yingshan' && v1===1;
      const nu=Math.round(seg[0]*(v1-v0+.4)),nv=Math.max(2,Math.round(seg[1]*(v1-v0)));
      const s=surface(nu,nv,(u,v)=>{
        const vv=lerp(v0,v1,v),t=2*u-1,X=halfX(vv),e=corner?lift(t,vv):0;
        return [X*t+flare*e*Math.sign(t)*.707,y(vv)+upturn*e,sz*(ze*vv+flare*e*.707)];
      },tileColor,[2*halfX(v1)/tileUV[0],rows*(v1-v0)/4]);
      if(sz<0)s.geometry.scale(-1,1,1);
      s.geometry.computeVertexNormals();
      // v counts tile rows up from the eave (4 rows per map unit): the eave row of the map lands
      // on the eave edge once, and the roof-tile shader (landmarkMaterial roofTiles) draws the
      // courses above it continuous up to the ridge.
      // u from the plan position, not the patch parameter: courses lie parallel across the slope
      // and run on unbroken past the 歇山 break (per-patch u stepped the barrels there).
      const uv=s.geometry.attributes.uv,pos=s.geometry.attributes.position;
      for(let i=0;i<uv.count;i++)uv.setXY(i,pos.getX(i)/tileUV[0],rows/4-uv.getY(i)-rows*v0/4);
      tiles.push(s);
    }
    if(style==='yingshan')continue;
    // Hip slopes at the gable ends (xieshan: below the break only).
    const v0=style==='xieshan'?breakV:0;
    const nu=Math.max(3,Math.round(seg[0]*.6)),nv=Math.max(2,Math.round(seg[1]*(1-v0)));
    const hip=surface(nu,nv,(u,v)=>{
      const vv=lerp(v0,1,v),t=2*u-1,X=halfX(vv),e=lift(t,vv);
      return [sz*(X+flare*e*.707),y(vv)+upturn*e,ze*vv*t+flare*e*Math.sign(t)*.707];
    },tileColor,[2*ze/tileUV[0],rows*(1-v0)/4]);
    if(sz>0)hip.geometry.scale(1,1,-1);
    hip.geometry.computeVertexNormals();
    const uv=hip.geometry.attributes.uv,pos=hip.geometry.attributes.position;
    for(let i=0;i<uv.count;i++)uv.setXY(i,pos.getZ(i)/tileUV[0],rows/4-uv.getY(i)-rows*v0/4);
    tiles.push(hip);
    if(style==='xieshan'){
      // 山花 gable face and 博风板 bargeboard under the upper roof.
      const face=surface(2,6,(u,v)=>{const vv=v*breakV;return [sz*xg,y(vv)-.02,ze*vv*(2*u-1)];},gableColor);
      if(sz<0)face.geometry.scale(1,1,-1);face.geometry.computeVertexNormals();
      // The 山花 must show from outside at both ends whatever the surface winding: add the reverse side.
      const back=face.geometry.clone(),idx=back.index;
      if(idx){const a=idx.array;for(let i=0;i<a.length;i+=3){const t=a[i+1];a[i+1]=a[i+2];a[i+2]=t;}}
      back.computeVertexNormals();
      trim.push(face,{...face,geometry:back});
      if(gableBoard){
        const path=[];
        for(let i=-6;i<=6;i++){const vv=Math.abs(i)/6*breakV;path.push(v3(sz*xu,y(vv)-.03,ze*vv*Math.sign(i)));}
        trim.push(loft([[0,0],[sz*.06,0],[sz*.06,-.26],[0,-.26]],path,'#4a3a2c'));
      }
    }
  }
  // Ridges: 正脊 along the top, 垂脊 / 戗脊 down the edges, with 吻兽 and small 走兽.
  const rect=(w,h)=>[[-w/2,0],[w/2,0],[w/2,h],[-w/2,h]];
  trim.push(loft(rect(.26,.52),[v3(-xr,ridgeY-.08,0),v3(xr,ridgeY-.08,0)],ridgeColor));
  for(const sx of [1,-1]){
    // 正吻: a block with a curled tail facing inward.
    trim.push(box(.42,.95,.34,ridgeColor,sx*(xr-.02),ridgeY-.05,0));
    trim.push(box(.26,.34,.22,ridgeColor,sx*(xr-.3),ridgeY+.62,0));
    trim.push(box(.22,.22,.30,ridgeColor,sx*(xr+.12),ridgeY+.84,0));
    if(style==='yingshan')continue;
    for(const sz of [1,-1]){
      const path=[];
      if(style==='xieshan'){
        for(let i=0;i<=5;i++){const vv=breakV*i/5;path.push(v3(sx*xu,y(vv)+.02,sz*ze*vv));}
        trim.push(loft(rect(.2,.3),path,ridgeColor));
        trim.push(box(.26,.42,.26,ridgeColor,sx*xu,y(breakV)-.02,sz*ze*breakV));
      }
      const v0=style==='xieshan'?breakV:0,hipPath=[];
      const n=detail>0?8:4;
      for(let i=0;i<=n;i++){
        const vv=lerp(v0,1,i/n),e=vv*vv*vv,X=halfX(vv);
        hipPath.push(v3(sx*(X+flare*e*.707),y(vv)+upturn*e+.02,sz*(ze*vv+flare*e*.707)));
      }
      trim.push(loft(rect(.18,.26),hipPath,ridgeColor));
      if(detail>1){
        // 仙人 + 走兽 along the corner ridge, biggest first.
        for(let k=0;k<4;k++){
          const vv=lerp(v0,1,1-.05-k*.085),e=vv*vv*vv,X=halfX(vv);
          const s=k?.16:.2;
          trim.push(box(s,s*1.5,s,ridgeColor,sx*(X+flare*e*.707),y(vv)+upturn*e+.24,sz*(ze*vv+flare*e*.707)));
        }
      }
    }
  }
  // 连檐 fascia along the eaves.
  const eavePath=[],edge=(sx,sz,t,v)=>{
    const e=lift(t,v),X=halfX(v);return v3(sx*(X+flare*e*.707),y(v)+upturn*e,sz*(ze*v+flare*e*.707));
  };
  if(style==='yingshan'){
    for(const sz of [1,-1])trim.push(loft([[0,0],[0,-.12],[.12,-.12],[.12,0]],[v3(-xe,y(1),sz*ze),v3(xe,y(1),sz*ze)],'#5a3a2a'));
  }else{
    const n=detail>0?10:5;
    for(let i=-n;i<=n;i++)eavePath.push(edge(1,1,i/n,1));
    const ring=[];
    const side=(sx,sz)=>{const p=[];for(let i=-n;i<=n;i++){const t=i/n,e=lift(t,1),X=halfX(1);p.push(v3(sx*(X+flare*e*.707),y(1)+upturn*e,sz*(ze+flare*e*.707)*t));}return p;};
    ring.push(...eavePath);
    ring.push(...side(1,1).reverse().slice(1));
    for(let i=n;i>=-n;i--)ring.push(edge(1,-1,i/n,1));
    ring.push(...side(-1,-1).reverse().slice(1));
    ring.push(ring[0].clone());
    trim.push(loft([[-.08,-.02],[.08,-.02],[.08,-.16],[-.08,-.16]],ring,'#4b3a2e'));
  }
  // 椽子 rafter ends under the eaves.
  if(detail>0){
    const pitch=.30,len=overhang+.55;
    const slope=Math.atan2(y(1-.08)-y(1),ze*.08);
    for(const sz of [1,-1]){
      const n=Math.floor((2*halfX(1)-.4)/pitch);
      for(let i=0;i<=n;i++){
        const x=-halfX(1)+.2+i*pitch,t=x/halfX(1),e=lift(t,1);
        const r=box(.09,.09,len,rafterColor,x,y(1)+upturn*e-.21+Math.tan(slope)*len/2,sz*(ze-len/2));
        r.matrix=pose(x,y(1)-.22+upturn*e,sz*(ze-len/2)).multiply(new T.Matrix4().makeRotationX(-sz*slope));
        trim.push(r);
        if(rafterCap && detail>1){const c=box(.1,.1,.03,rafterCap,0,-.005,sz*(len/2+.012));c.matrix=r.matrix.clone().multiply(c.matrix);trim.push(c);}
      }
      if(style==='yingshan')continue;
      const m=Math.floor((2*ze-.4)/pitch);
      for(let i=0;i<=m;i++){
        const z=-ze+.2+i*pitch,t=z/ze,e=lift(t,1);
        const r=box(.09,.09,len,rafterColor,0,0,0);
        r.matrix=pose(sz*(halfX(1)-len/2),y(1)-.22+upturn*e,z).multiply(new T.Matrix4().makeRotationY(Math.PI/2)).multiply(new T.Matrix4().makeRotationX(-sz*slope));
        trim.push(r);
        if(rafterCap && detail>1){const c=box(.1,.1,.03,rafterCap,0,-.005,sz*(len/2+.012));c.matrix=r.matrix.clone().multiply(c.matrix);trim.push(c);}
      }
    }
  }
  return {tiles,trim,eaveY:y(1),xe,ze};
}

// 斗拱 bracket set: 坐斗 block, two tiers of arms and small 升 blocks. ~80 triangles.
export function bracketSet(x,y,z,ry=0,color='#2f5f8f',gold=GOLD){
  const parts=[];
  const add=(w,h,d,c,dx,dy,dz)=>{const b=box(w,h,d,c,0,0,0);b.matrix=pose(x,y,z,ry).multiply(pose(dx,dy,dz));parts.push(b);};
  add(.30,.20,.30,color,0,0,0);
  add(.80,.13,.13,gold,0,.20,0);add(.13,.13,.62,color,0,.20,.12);
  add(.12,.10,.12,gold,-.34,.33,0);add(.12,.10,.12,gold,.34,.33,0);add(.12,.10,.12,gold,0,.33,.32);
  add(1.10,.13,.13,color,0,.43,0);add(.13,.13,.86,gold,0,.43,.22);
  add(.12,.10,.12,gold,-.49,.56,0);add(.12,.10,.12,gold,.49,.56,0);add(.12,.10,.12,gold,0,.56,.55);
  return parts;
}

export function column(x,y,z,h,r=.22,color=RED,seg=8){
  return [cylinder(r*1.25,r*1.25,.12,STONE,x,y,z,seg),cylinder(r,r*.92,h,color,x,y+.12,z,seg)];
}

// 台基 platform with steps on the given sides ('front','back','left','right').
export function platform(w,d,h,x,y,z,color=STONE,steps=3,sides=['front']){
  const parts=[box(w,h,d,color,x,y,z)];
  const rise=h/steps,run=.32;
  for(const side of sides)for(let i=1;i<=steps;i++){
    const t=i*run,sh=h-i*rise;
    if(side==='front')parts.push(box(Math.min(w,4.2),sh,run,color,x,y,z+d/2+t-run/2));
    if(side==='back')parts.push(box(Math.min(w,4.2),sh,run,color,x,y,z-d/2-t+run/2));
    if(side==='left')parts.push(box(run,sh,Math.min(d,4.2),color,x-w/2-t+run/2,y,z));
    if(side==='right')parts.push(box(run,sh,Math.min(d,4.2),color,x+w/2+t-run/2,y,z));
  }
  return parts;
}

// 石狮 seated stone lion facing +z, about 1.9 m tall on a 0.9 m pedestal. detail 0 ≈ 150 tris, 2 ≈ 900.
export function lion(x,y,z,ry=0,detail=1,scale=1,color='#8d8d86',male=true){
  const parts=[];
  const s=detail>1?[10,7]:detail>0?[8,6]:[6,4];
  const add=p=>{p.matrix=pose(x,y,z,ry,scale).multiply(p.matrix);parts.push(p);};
  // 须弥座 pedestal
  add(box(1.3,.18,1.5,color,0,0,0));add(box(1.1,.5,1.3,'#7f7f78',0,.18,0));add(box(1.3,.22,1.5,color,0,.68,0));
  add(box(1.0,.1,1.2,color,0,.9,0));
  // body, haunches, chest
  add(sphere(.48,color,0,1.62,-.18,s[0],s[1],1,1.05,1.32));
  add(sphere(.33,color,-.27,1.22,-.35,s[0],s[1],1,.9,1.1));add(sphere(.33,color,.27,1.22,-.35,s[0],s[1],1,.9,1.1));
  add(sphere(.36,color,0,1.75,.22,s[0],s[1],1.05,1,.8));
  // front legs and paws
  for(const sx of [-1,1]){
    add(cylinder(.14,.12,.95,color,sx*.28,1.0,.42,detail?8:5));
    add(box(.30,.16,.42,color,sx*.30,1.0,.52));
  }
  // head, ears, muzzle, mane curls
  add(sphere(.38,color,0,2.32,.30,s[0],s[1],1.02,.95,1));
  add(box(.42,.2,.3,color,0,2.12,.56));
  add(sphere(.08,color,-.22,2.62,.26,5,4));add(sphere(.08,color,.22,2.62,.26,5,4));
  if(detail>0){
    const n=detail>1?10:7;
    for(let i=0;i<n;i++){
      const a=Math.PI*(.15+.7*i/(n-1))+Math.PI,r=.44;
      add(sphere(.11,color,Math.cos(a)*r,2.36+Math.sin(a)*.3,.14+Math.sin(a*2)*.05,6,4));
    }
    // eyes brow ridges and jaw
    add(box(.34,.06,.12,'#6f6f69',0,2.42,.62));
  }
  // ball under the right paw (male) or a cub (female)
  if(male)add(sphere(.17,color,.34,1.08,.72,s[0],s[1]));
  else add(sphere(.16,color,-.34,1.08,.70,s[0],s[1],1,.8,1.3));
  add(cylinder(.07,.05,.5,color,0,1.4,-.72,5));
  return parts;
}

// 栏杆 white-marble balustrade along a straight run from a to b.
export function balustrade(a,b,y,detail=1,color=MARBLE){
  const parts=[],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),ry=Math.atan2(dx,dz)-Math.PI/2;
  const n=Math.max(1,Math.round(len/1.6)),step=len/n;
  for(let i=0;i<=n;i++){
    const t=i/n,x=a[0]+dx*t,z=a[1]+dz*t;
    parts.push(box(.22,1.05,.22,color,x,y,z,ry));
    if(detail>0)parts.push(sphere(.13,color,x,y+1.14,z,6,4));
    if(i<n){
      const cx=a[0]+dx*(t+.5/n),cz=a[1]+dz*(t+.5/n);
      parts.push(box(step-.22,.72,.1,color,cx,y+.08,cz,ry));
      parts.push(box(step-.22,.12,.2,color,cx,y+.80,cz,ry));
    }
  }
  return parts;
}

// 华表 ornamental column: lotus base, octagonal shaft with cloud boards, round plate, crouching beast.
export function huabiao(x,y,z,detail=1,color='#cfccc1',height=8){
  const parts=[],seg=detail>1?12:8;
  parts.push(box(2.2,.3,2.2,color,x,y,z));
  parts.push(cylinder(.95,.75,.5,color,x,y+.3,z,seg));
  parts.push(cylinder(.72,.9,.35,color,x,y+.8,z,seg));
  const shaft=height-2.6;
  parts.push(cylinder(.34,.26,shaft,color,x,y+1.15,z,8));
  // 云板 cloud boards crossing the shaft near the top.
  parts.push(box(1.9,.5,.12,color,x,y+1.15+shaft*.78,z));
  // 承露盘 plate and the 望天犼 beast.
  parts.push(cylinder(.28,.62,.14,color,x,y+1.15+shaft,z,seg));
  parts.push(cylinder(.62,.55,.08,color,x,y+1.29+shaft,z,seg));
  parts.push(sphere(.24,color,x,y+1.6+shaft,z,8,6,1,.9,1.4));
  parts.push(sphere(.14,color,x,y+1.82+shaft,z+.22,6,4));
  return parts;
}
export {flat};

// Facade strip between two plan points, uv repeating `bays` times across and once up (for repeat maps).
export function wallStrip(x0,z0,x1,z1,y,h,bays,color='#ffffff'){
  return surface(1,1,(u,v)=>[lerp(x0,x1,u),y+h*v,lerp(z0,z1,u)],color,[bays,1]);
}

// 鸱尾 / 鸱吻 Tang-style ridge-end fin: a tall slab rising at the ridge end whose top curls back
// toward the ridge centre, with a serrated inner edge. sx = +1 at the +x end, -1 at the -x end.
// Base sits on y; `h` = total height (Tang/Liao halls ≈ 0.12-0.15 × ridge height above ground).
export function chiwei(x,y,z,sx=1,h=2.6,color=RIDGE,thick=.45){
  const s=h/2.6;
  const pts=[[-1.05,0],[.42,0],[.46,.5],[.40,1.5],[.28,2.15],[.05,2.55],[-.28,2.62],[-.62,2.42],[-.78,2.12],
    [-.55,2.18],[-.42,2.02],[-.66,1.86],[-.52,1.62],[-.80,1.46],[-.66,1.18],[-.95,1.0],[-.85,.70],[-1.05,.48]];
  const shape=new T.Shape(pts.map(([px,py])=>new T.Vector2(px*s,py*s)));
  const g=new T.ExtrudeGeometry(shape,{depth:thick,bevelEnabled:false,curveSegments:1});
  g.translate(0,0,-thick/2);
  if(sx<0)g.rotateY(Math.PI);   // mirror by rotation keeps the winding (front faces stay front)
  return part(g.index?g.toNonIndexed():g,color,pose(x,y,z));
}
