import * as T from 'three';
import {shadowGLSL,environmentUniforms} from './orbit-shadow.js';
import {shedPosts} from './street-life-sheds.js';
import {quality,qualityFlags,onQualityChange} from './orbit-quality.js';

// Parked bicycles and bike shelters (tools/detail/street_life.py → art/environment/street-life.json).
// Bikes are one instanced draw: each is a side-view card whose wheels, frame and saddle are
// drawn procedurally (alpha-cut, widened with distance so a far row stays a soft line), plus
// a few 3D pieces — handlebar, saddle top and front basket — while zoomed in. The
// nearest bikes around the camera target are written into the instance buffer when the view
// settles; the low tier loads nothing. Mapped shelters (OSM bicycle_parking=shed) replace
// their voxel boxes with an open steel frame and an arched cyan roof.
const LIMITS={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}};
const CELL=48;
// City-bike side profile in metres (26" wheels, 1.05 m wheelbase). Card covers x ±.9, y 0–1.12.
const W=.9,H=1.12;
// Generic shared-bike colours (no logos): yellow, green, blue; private bikes are mostly dark.
const SHARED=[[.90,.70,.14],[.42,.64,.36],[.22,.44,.74]];
const PRIVATE=[[.09,.09,.10],[.09,.09,.10],[.12,.12,.13],[.20,.21,.23],[.28,.29,.31],[.70,.70,.68],[.52,.54,.56],[.42,.14,.13],[.17,.23,.38],[.30,.22,.26]];
// Share of shared bikes by row basis (OSM area, OSM point, shed, teaching, canteen, dorm): estimates.
const SHARE_BY_BASIS=[.25,.2,.06,.24,.28,.1];

// bikeScale: metres per CSS pixel of the current view (set in update()).
const uniforms={...environmentUniforms,bikeExtras:{value:1},bikeScale:{value:.05}};
const vertexShader=`
attribute vec4 iPose;attribute vec4 iColor;attribute float part;
uniform float bikeExtras,bikeScale;
varying vec2 vUv;varying vec3 vWorld,vNormal,vColor;varying float vPart,vAlong;
void main(){
  // part: 0 card, 1 handlebar, 2 saddle top, 3 basket (iColor.a flags a basket).
  if((part>.5&&bikeExtras<.5)||(part>2.5&&iColor.a<.5)){gl_Position=vec4(0.,0.,2.,1.);return;}
  float c=cos(iPose.w),s=sin(iPose.w);
  // Away from close-ups a card seen nearly edge-on is a vertical stick, and a row along the
  // view axis stacks into a black comb. Once a bike is under ~60 px long such cards turn to
  // the camera at front-view width (handlebar ≈ 0.6 m): a row parked nose to the wall then
  // reads as a continuous low band of wheels and frames.
  vec3 forward=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]);
  float facing=abs(dot(vec3(-s,0.,c),forward));
  // Looking along a row (cards face-on, the camera not overhead): see the fragment shader.
  vAlong=smoothstep(.72,.9,facing)*smoothstep(.8,.55,abs(forward.y))*smoothstep(.006,.012,bikeScale);
  if(part<.5 && bikeScale>.03 && facing<.4){
    vec2 right=normalize(vec2(viewMatrix[0][0],viewMatrix[2][0]));
    vec3 p=vec3(right.x*position.x*.34,position.y,right.y*position.x*.34)+iPose.xyz;
    vNormal=normalize(vec3(forward.x,0.,forward.z));
    vUv=uv;vWorld=p;vColor=iColor.rgb;vPart=part;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);return;
  }
  vec3 p=vec3(c*position.x-s*position.z,position.y,s*position.x+c*position.z)+iPose.xyz;
  vNormal=vec3(c*normal.x-s*normal.z,normal.y,s*normal.x+c*normal.z);
  vUv=uv;vWorld=p;vColor=iColor.rgb;vPart=part;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`;
const fragmentShader=`
${shadowGLSL}
varying vec2 vUv;varying vec3 vWorld,vNormal,vColor;varying float vPart,vAlong;
float seg(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.));}
void main(){
  vec3 ink;
  if(vPart<.5){
    vec2 q=vUv;
    // Lines never get thinner than ~0.9 px: far rows keep a silhouette instead of shimmering away.
    float px=max(length(dFdx(q)),length(dFdy(q)));
    // Mid zoom (a bike 15–45 px long): thick 0.9 px strokes turned every bike into black
    // spikes. Draw the averaged look instead: wheels as soft grey discs (tyre, spokes and the
    // ground seen through them), the frame in its colour, with no minimum stroke width.
    // A row seen along its length overlaps its bikes ≈ 4 deep on screen: drawn as wire wheels it
    // became a ladder of circles, a "tower" floating over the plaza (critique 4). Real wheels
    // behind the first ones blur into a dense mass: use the averaged look for those rows.
    float far=max(smoothstep(.035,.06,px),step(.5,vAlong));
    float grow=max(0.,px*.9-.03)*(1.-far);
    vec2 rear=vec2(-.525,.33),front=vec2(.525,.33),bb=vec2(-.03,.29),seat=vec2(-.2,.84),head=vec2(.39,.86),fork=vec2(.43,.68),bar=vec2(.31,1.01);
    float tyre=min(abs(length(q-rear)-.305),abs(length(q-front)-.305))-.028;
    float hub=min(length(q-rear),length(q-front))-.035;
    float spoke=min(abs(length(q-rear)-.2),abs(length(q-front)-.2))-.004;
    float frame=min(min(seg(q,rear,bb),seg(q,bb,seat)),min(seg(q,rear,seat+vec2(.02,-.06)),seg(q,bb,fork)));
    frame=min(frame,min(seg(q,fork,front),seg(q,fork,head)));
    frame=min(frame,seg(q,head,bar))-.026;
    float saddle=seg(q,vec2(-.29,.9),vec2(-.13,.92))-.035;
    float d=min(min(tyre,hub),min(frame,saddle));
    // Spokes only when they resolve; they read as a faint disc otherwise.
    if(px<.012)d=min(d,spoke);
    float disc=min(length(q-rear),length(q-front))-.32;
    if(far>.5){
      // Averaged: a disc per wheel at ~40 % tyre density, the frame strokes at their width.
      if(min(disc,frame+.01)>0.)discard;
      // Along a row the wheels behind blur with the ground seen through the spokes: lighter.
      ink=frame<=disc+.04?mix(vColor,vec3(.32,.32,.31),.25):mix(vec3(.34,.34,.33),vec3(.47,.47,.45),step(.5,vAlong));
    }else{
      if(d>grow)discard;
      ink=frame<=min(tyre,saddle)?vColor:vec3(.07,.07,.075);
      if(px>.05)ink=mix(ink,vColor,.35);   // distant rows keep their colour mix
    }
  }else if(vPart<1.5)ink=vec3(.12,.12,.13);
  else if(vPart<2.5)ink=vec3(.08,.08,.085);
  else ink=mix(vColor,vec3(.12),.55);
  vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
  gl_FragColor=vec4(sceneLight(ink,vWorld,n,.25,.4,.6),1.);
}`;

function bikeGeometry(){
  const pos=[],nor=[],uv=[],part=[];
  function quad(a,b,c,d,n,k,uvs){
    const corners=[a,b,c,d];
    for(const i of [0,1,2,0,2,3]){pos.push(...corners[i]);nor.push(...n);part.push(k);uv.push(...(uvs?uvs[i]:[0,0]));}
  }
  // Side card in the bike's plane (local z = 0).
  quad([-W,0,0],[W,0,0],[W,H,0],[-W,H,0],[0,0,1],0,[[-W,0],[W,0],[W,H],[-W,H]]);
  // Handlebar: a 0.56 m bar across the bike, shown from above and from the front.
  const hx=.31,hy=1.01;
  quad([hx-.02,hy,-.28],[hx+.02,hy,-.28],[hx+.02,hy,.28],[hx-.02,hy,.28],[0,1,0],1);
  quad([hx+.02,hy-.025,-.28],[hx+.02,hy-.025,.28],[hx+.02,hy+.005,.28],[hx+.02,hy+.005,-.28],[1,0,0],1);
  // Saddle top.
  quad([-.3,.935,-.08],[-.12,.935,-.05],[-.12,.935,.05],[-.3,.935,.08],[0,1,0],2);
  // Front basket: four sides and a floor, 0.32 × 0.34 m.
  const x0=.47,x1=.79,y0=.8,y1=.99,z=.17;
  quad([x0,y0,-z],[x1,y0,-z],[x1,y1,-z],[x0,y1,-z],[0,0,-1],3);
  quad([x1,y0,z],[x0,y0,z],[x0,y1,z],[x1,y1,z],[0,0,1],3);
  quad([x1,y0,-z],[x1,y0,z],[x1,y1,z],[x1,y1,-z],[1,0,0],3);
  quad([x0,y0,z],[x0,y0,-z],[x0,y1,-z],[x0,y1,z],[-1,0,0],3);
  quad([x0,y0,-z],[x0,y0,z],[x1,y0,z],[x1,y0,-z],[0,1,0],3);
  const g=new T.InstancedBufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setAttribute('part',new T.Float32BufferAttribute(part,1));
  return g;
}

// Open shelter: green steel posts and arched ribs every ~3.6 m under a shallow cyan barrel roof
// (Commons photo "Blue Bike Shelter, Peking University", 2010: roof ≈ #2FBFC0, steel ≈ #2C9A82).
// Eaves 2.3 m, crown +0.55 m; dimensions estimated from the photo, footprint from OSM.
function shedGeometry(sheds,height){
  const pos=[],col=[],nor=[];
  const roof=[.30,.72,.74],steel=[.17,.55,.47];
  for(const [cx,cz,ux,uz,length,width] of sheds){
    const vx=-uz,vz=ux,y0=height(cx,cz),eave=2.3,rise=.55;
    const at=(s,t,y)=>[cx+ux*s+vx*t,y0+y,cz+uz*s+vz*t];
    const arch=t=>eave+rise*Math.cos(Math.PI*t/width);
    const tri=(a,b,c,color)=>{
      const e1=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],e2=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];
      const n=[e1[1]*e2[2]-e1[2]*e2[1],e1[2]*e2[0]-e1[0]*e2[2],e1[0]*e2[1]-e1[1]*e2[0]];
      const l=Math.hypot(...n)||1;if(n[1]<0)n.forEach((_,i)=>n[i]=-n[i]);
      for(const v of [a,b,c]){pos.push(...v);col.push(...color);nor.push(n[0]/l,n[1]/l,n[2]/l);}
    };
    const quad=(a,b,c,d,color)=>{tri(a,b,c,color);tri(a,c,d,color);};
    const half=length/2,steps=6,ts=[...Array(steps+1)].map((_,i)=>-width/2+width*i/steps);
    for(let i=0;i<steps;i++){
      const [t0,t1]=[ts[i],ts[i+1]];
      quad(at(-half,t0,arch(t0)),at(half,t0,arch(t0)),at(half,t1,arch(t1)),at(-half,t1,arch(t1)),roof);
    }
    const bays=Math.max(2,Math.round(length/3.6)),posts=shedPosts([cx,cz,ux,uz,length,width],height);
    for(let k=0;k<=bays;k++){
      const s=-half+.15+(length-.3)*k/bays;
      for(const side of [0,1]){
        const [,foot,,,t]=posts[2*k+side],f=foot-y0;
        // Square 0.09 m post: two crossed faces suffice at this size.
        quad(at(s-.045,t,f),at(s+.045,t,f),at(s+.045,t,arch(t)),at(s-.045,t,arch(t)),steel);
        quad(at(s,t-.045,f),at(s,t+.045,f),at(s,t+.045,arch(t)),at(s,t-.045,arch(t)),steel);
      }
      for(let i=0;i<steps;i++){
        const [t0,t1]=[ts[i],ts[i+1]];
        quad(at(s-.04,t0,arch(t0)-.12),at(s+.04,t0,arch(t0)-.12),at(s+.04,t1,arch(t1)-.12),at(s-.04,t1,arch(t1)-.12),steel);
      }
    }
    // Eave beams along both sides.
    for(const side of [-1,1]){const t=side*(width/2-.25);quad(at(-half,t,arch(t)-.2),at(half,t,arch(t)-.2),at(half,t,arch(t)-.02),at(-half,t,arch(t)-.02),steel);}
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new T.Float32BufferAttribute(col,3));
  g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));
  g.computeBoundingSphere();
  return g;
}
const shedMaterial=()=>new T.ShaderMaterial({uniforms:environmentUniforms,vertexColors:true,side:T.DoubleSide,
  vertexShader:`varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}`,
  fragmentShader:`${shadowGLSL}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});

function hash(n){const s=Math.sin(n*12.9898)*43758.5453;return s-Math.floor(s);}

export function createStreetLife(scene,regions,height,refresh){
  const off=new URLSearchParams(location.hash.slice(1)).get('streetlife')==='0';
  const group=new T.Group();group.name='street-life';scene.add(group);
  let data=null,loading=false,bikes=null,grid=null,mesh=null,sheds=null,hidden=false,last=null,shownKey='';
  const limits=()=>off?null:LIMITS[quality.tier];
  function load(){
    if(loading||data||!limits())return;
    loading=true;
    fetch('art/environment/street-life.json').then(r=>{if(!r.ok)throw Error('street-life');return r.json();}).then(json=>{
      data=json;build();if(last)update(...last);
    }).catch(error=>{loading=false;console.warn('Street life',error);});
  }
  function build(){
    // Expand rows into parked bikes with deterministic gaps, yaw jitter and colours.
    const px=[],pz=[],py=[],yaw=[],colour=[];
    for(const [x,z,ux,uz,slots,basis,occupancy,seed,angle] of data.rows){
      const share=SHARE_BY_BASIS[basis]??.25;
      for(let k=0;k<slots;k++){
        const h=hash(seed*31.7+k*7.13+x*.01);
        if(h>occupancy)continue;
        const h2=hash(h*91.3+k),h3=hash(h2*57.1+seed);
        const bx=x+ux*k*data.pitch+(h3-.5)*.08,bz=z+uz*k*data.pitch;
        // Most bikes are pushed in nose first; a few are reversed or askew.
        const a=angle+(h2-.5)*.32+(h3<.08?Math.PI:0);
        const back=(h2-.5)*.24;
        const X=bx+Math.cos(angle)*back,Z=bz+Math.sin(angle)*back;
        px.push(X);pz.push(Z);py.push(height(X,Z));yaw.push(a);
        // Operators drop shared bikes in clusters: decide per group of ~6 slots, one brand per group.
        const group=hash(seed*3.1+Math.floor(k/6)*17.7),shared=group<share;
        const c=shared?SHARED[Math.floor(group/share*3)%3]:PRIVATE[Math.floor(h2*PRIVATE.length*.999)];
        colour.push(Math.round(c[0]*255),Math.round(c[1]*255),Math.round(c[2]*255),shared||h2>.62?255:0);
      }
    }
    bikes={px:Float32Array.from(px),pz:Float32Array.from(pz),py:Float32Array.from(py),yaw:Float32Array.from(yaw),colour:Uint8Array.from(colour),count:px.length};
    grid=new Map();
    for(let i=0;i<bikes.count;i++){
      const key=Math.floor(bikes.px[i]/CELL)+','+Math.floor(bikes.pz[i]/CELL);
      if(!grid.has(key))grid.set(key,[]);grid.get(key).push(i);
    }
    const g=bikeGeometry(),max=LIMITS.high.count;
    const pose=new T.InstancedBufferAttribute(new Float32Array(max*4),4),tint=new T.InstancedBufferAttribute(new Uint8Array(max*4),4,true);
    pose.setUsage(T.DynamicDrawUsage);tint.setUsage(T.DynamicDrawUsage);
    g.setAttribute('iPose',pose);g.setAttribute('iColor',tint);g.instanceCount=0;
    mesh=new T.Mesh(g,new T.ShaderMaterial({uniforms,vertexShader,fragmentShader,side:T.DoubleSide}));
    mesh.frustumCulled=false;mesh.visible=false;group.add(mesh);
    if(data.sheds.length){
      sheds=new T.Mesh(shedGeometry(data.sheds,height),shedMaterial());
      sheds.layers.enable(2);group.add(sheds);
    }
    applyTier();
  }
  function hideVoxels(on){
    if(!data||hidden===on)return;
    hidden=on;
    for(const id of data.hide)for(const r of regions)if(r.architecture?.replace(id,on))break;
  }
  function applyTier(){
    const l=limits();
    if(sheds)sheds.visible=!!l;
    hideVoxels(!!l);
    if(!l&&mesh)mesh.visible=false;
    shownKey='';refresh();
  }
  function update(target,span){
    last=[target.clone(),span];
    const l=limits();
    if(!l){if(mesh?.visible){mesh.visible=false;refresh();}return;}
    if(!data){load();return;}
    // Below ~15 px per bike the rows only add noise (and instances): hide them.
    const scale=span/Math.max(320,innerHeight);
    uniforms.bikeScale.value=scale;
    if(span>l.span || scale>.12){if(mesh.visible){mesh.visible=false;refresh();}return;}
    uniforms.bikeExtras.value=l.extras&&span<260?1:0;
    // Re-select only after the target moved a fifth of the radius or the zoom changed a lot.
    const radius=span*1.35+20,step=radius*.2;
    const key=[Math.round(target.x/step),Math.round(target.z/step),Math.round(Math.log2(span)*4),l.count].join('/');
    if(key===shownKey){if(!mesh.visible){mesh.visible=true;refresh();}return;}
    shownKey=key;
    const found=[];
    const x0=Math.floor((target.x-radius)/CELL),x1=Math.floor((target.x+radius)/CELL);
    const z0=Math.floor((target.z-radius)/CELL),z1=Math.floor((target.z+radius)/CELL);
    for(let cx=x0;cx<=x1;cx++)for(let cz=z0;cz<=z1;cz++){
      const list=grid.get(cx+','+cz);if(!list)continue;
      for(const i of list){const d=Math.hypot(bikes.px[i]-target.x,bikes.pz[i]-target.z);if(d<radius)found.push(d,i);}
    }
    let order=[];
    for(let k=0;k<found.length;k+=2)order.push(k);
    if(order.length>l.count)order=order.sort((a,b)=>found[a]-found[b]).slice(0,l.count);
    const g=mesh.geometry,pose=g.attributes.iPose,tint=g.attributes.iColor;
    order.forEach((k,n)=>{
      const i=found[k+1];
      pose.array.set([bikes.px[i],bikes.py[i],bikes.pz[i],bikes.yaw[i]],n*4);
      tint.array.set(bikes.colour.subarray(i*4,i*4+4),n*4);
    });
    g.instanceCount=order.length;
    pose.clearUpdateRanges();tint.clearUpdateRanges();
    pose.addUpdateRange(0,order.length*4);tint.addUpdateRange(0,order.length*4);
    pose.needsUpdate=tint.needsUpdate=true;
    mesh.visible=order.length>0;refresh();
  }
  onQualityChange(()=>{if(data)applyTier();else load();if(last)update(...last);});
  load();
  return {group,update,
    // Diagnostics for headless checks.
    stats:()=>({loaded:!!data,bikes:bikes?.count||0,shown:mesh?.visible?mesh.geometry.instanceCount:0,sheds:data?.sheds.length||0})};
}
