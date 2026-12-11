import {bounds as cityBounds} from '../../art/environment/city-extent.json';
import {retry,fetchRetry} from './orbit-retry.js';
import * as T from 'three';
import {early,secondary,refinements,afterPaint,imageTexture,standIn,upgrades} from './orbit-loading.js';
import {qualityFlags} from './orbit-quality.js';
import {tiledMesh} from './orbit-chunks.js';
import {municipalStreets,campusStreets} from './orbit-road-network.js';
import {markingStyles, crossingBars, arrowOutline} from './road-markings.js';
import {shadowGLSL,environmentUniforms} from './orbit-shadow.js';
import {GROUND_COVER,BACKDROP} from './orbit-warm.js';

const paint='#eee9d9', metal='#c7c6b6';
const palette=new Map();
function rgb(hex){
  if(!palette.has(hex))palette.set(hex,[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255));
  return palette.get(hex);
}
// Paving swatches: slabDetail scales them by 0.8 and sun + sky lift a horizontal swatch ~1.33×,
// so stone lights to ≈ #A29E96 (granite / brick paving in photos #9C9A94) and asphalt to
// ≈ #8E908B (dry asphalt #8E8B84), instead of the former cream.
const asphalt='#6b6d6a', stone='#999791';

// Street and district outlines and the city map arrive with the first frame (the terrain shader
// takes its detail mask from the city map's green channel); paving and bridge decks download
// after the building appearance and are built once the first frame is on screen (orbit-loading.js).
export async function loadSurfaceData(){
  // A wide start view draws its first frame with a lighter encoding of the same map (city-first.webp).
  const first=standIn('art/environment/city-first.webp');
  const [data,avenue,context]=await Promise.all([
    fetchRetry('art/3d/surfaces.json',{fetcher:early}),fetchRetry('data/zhongguancun-avenue.json',{fetcher:early}),
    retry(attempt=>imageTexture(first||'art/environment/city-preview.webp?v=16200',attempt?{cache:'reload'}:undefined))]);
  context.anisotropy=4;environmentUniforms.envCityMap.value=context;context.userData.standIn=Boolean(first);
  const gz=url=>fetchRetry(url,{read:'blob'}).then(blob=>new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  const heavy=secondary.then(()=>Promise.all([gz('art/3d/paving.bin.gz'),gz('art/3d/bridge-decks.bin.gz')]))
    .then(([packed,deckBuffer])=>({packed,deckBuffer}));
  return {data,avenue,context,heavy};
}

// All ground pieces sample the same height function as the camera and contour lines.
export function createSurfaces(scene,terrain,refresh,contextHeight,{data,avenue,context:firstContext,heavy},regional){
  let context=firstContext;
  const {height}=terrain,roads=new T.Group(),sports=new T.Group(),guide=new T.Group(),buffers=new Map();
  scene.add(roads,sports);guide.visible=false;roads.add(guide);
  // The city backdrop is part of the first frame. The road and sports groups exist from the start
  // (layer toggles set their visibility); their meshes follow it.
  const [west,north,east,south]=cityBounds;
  const backdrop=new T.PlaneGeometry(east-west,south-north,180,150);
  backdrop.rotateX(-Math.PI/2);backdrop.translate((east+west)/2,0,(north+south)/2);
  const coords=backdrop.attributes.position;
  for(let i=0;i<coords.count;i++)coords.setY(i,contextHeight(coords.getX(i),coords.getZ(i))-.7);
  // The backdrop draws after every other opaque layer, pushed 60 m back along the view so the
  // terrain (whose 4 m grid dips below this coarse plane at the lakes) always wins the depth
  // test: it is shaded only where nothing else covers the screen, not under the whole campus.
  const backdropMaterial=new T.ShaderMaterial({uniforms:terrain.thematic,depthWrite:false,
    vertexShader:`varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}`,
    fragmentShader:`${shadowGLSL}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`});
  const outer=new T.Mesh(backdrop,backdropMaterial);
  outer.renderOrder=BACKDROP;scene.add(outer);
  let full=false,retryAfter=0;
  if(context.userData.standIn)upgrades.then(()=>retry(()=>imageTexture('art/environment/city-preview.webp?v=16200'))).then(tex=>{
    tex.anisotropy=4;
    // The 4 m map may already have replaced the stand-in (close range): keep it, the preview waits.
    if(environmentUniforms.envCityMap.value===context){environmentUniforms.envCityMap.value=tex;refresh();}
    context.dispose();context=tex;
  },error=>console.warn('City map',error));
  // The 4 m city map (2.7 MB, ~55 MB of GPU memory) replaces the 13.5 m preview at close range;
  // tiers on the preview atlases (orbit-quality textureSize) only switch when much closer.
  function detail(metresPerPixel){
    const limit=qualityFlags().textureSize>=1024?6:3;
    if(full||metresPerPixel>limit||Date.now()<retryAfter)return;
    full=true;
    refinements.then(()=>imageTexture('art/environment/city-roads.webp?v=16200',{priority:'low'})).then(tex=>{
      tex.anisotropy=4;environmentUniforms.envCityMap.value=tex;context.dispose();refresh();
    },()=>{full=false;retryAfter=Date.now()+30000;});
  }
  // 175 m paving tiles; wide views draw each group in one call (orbit-chunks.js).
  const tiled=[];let wide=false;
  const setWide=on=>{wide=on;for(const t of tiled)t.setWide(on);};
  const surface={data,roads,sports,outer,guide,detail,setWide};
  Promise.all([heavy,afterPaint()]).then(([assets])=>build(assets)).catch(error=>console.error('Campus surfaces',error));
  function build({packed,deckBuffer}){
  // across: per vertex, the vector from a painted line's centre to that vertex (sports lines only).
  function tri(group,a,b,c,color,kind=0,across=null){
    const key=group.id+':'+Math.floor(a[0]/175)+','+Math.floor(a[2]/175);
    let buf=buffers.get(key);if(!buf){buf={group,p:[],c:[],k:[],a:[]};buffers.set(key,buf);}
    buf.p.push(...a,...b,...c);buf.c.push(...color,...color,...color);buf.k.push(kind,kind,kind);
    if(group===sports)buf.a.push(...(across?across.flat():[0,0,0,0,0,0,0,0,0]));
  }
  function flat(x,z,y){return [x,height(x,z)+y,z];}
  function quad(group,a,b,c,d,col,kind=0,across=null){
    tri(group,a,b,c,col,kind,across&&[across[0],across[1],across[2]]);tri(group,a,c,d,col,kind,across&&[across[0],across[2],across[3]]);
  }
  // The campus ground ends at the Tsinghua grid's ground extent (tools/detail/ground_extent.py,
  // a signed distance in metres × 4 + 128). The city map's campus mask is the wider OSM university
  // land, so corridor pieces past the ground (颐和园路 west of 畅春园, side streets off the
  // corridors) stood on the white plane as grey strips and stubs; they now fade with the ground.
  const extent={groundExtent:regional?.groundExtent??{value:null},extentBounds:regional?.bounds??{value:new T.Vector4(0,0,1,1)}};
  // Painted sports lines (5–12 cm) are far thinner than a pixel beyond ~150 m spans: the
  // multisampled raster caught them on some pixels only, so lanes and pitch lines broke into dotted,
  // stair-stepped dashes (critique r96: tracks jagged from far). The line material widens each line
  // to LINE_PX (2) pixels when it is thinner and draws it with the coverage it lost as opacity, so a
  // distant line keeps its average brightness as a continuous faint stroke (blended over the ground,
  // keeping the frame's alpha channel, which the water pass reads as height).
  const LINE_PX=2,linePixel={value:0},drawSize=new T.Vector2();
  const groundMaterial=lines=>new T.ShaderMaterial({side:T.DoubleSide,uniforms:{...terrain.thematic,...extent,...(lines?{linePixel}:{})},
    defines:{...(regional?.groundExtent?{GROUND_EXTENT:1}:{}),...(lines?{LINES:1}:{})},
    ...(lines?{transparent:true,depthWrite:false,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,
      blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor}:{}),vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    #ifdef LINES
    attribute vec3 across;uniform float linePixel;varying float cover;
    #endif
    void main(){
      p=position;ink=tint;k=surface;
      #ifdef LINES
      // Half width in metres against the half width LINE_PX pixels need here (linePixel: metres
      // per pixel of the orthographic view, 0 when unknown).
      float hw=length(across),need=.5*${LINE_PX.toFixed(2)}*linePixel;cover=1.;
      if(hw>0. && hw<need){p+=across*(need/hw-1.);cover=hw/need;}
      #endif
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
    fragmentShader:`
    ${shadowGLSL}
    varying vec3 ink,p;varying float k;
    #ifdef LINES
    varying float cover;
    #endif
    uniform bool contours,districtView,waterMask;uniform sampler2D districtTex,groundExtent;uniform vec4 bounds,extentBounds;uniform vec3 zoneColors[12];uniform int activeZone;
    float noise(vec2 xy){vec3 q=fract(vec3(xy.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    void main(){
      vec3 color=ink;
      float px=max(length(dFdx(p.xz)),length(dFdy(p.xz)));
      bool asphalt=k>.5 && k<1.5;
      // Granite/asphalt tones are close-range; overviews keep the former light map swatches.
      if(k>.5 && k<4.5)color*=mix(asphalt?vec3(1.11):vec3(1.20,1.17,1.10),vec3(1.),groundNear());
      if(asphalt)color=asphaltDetail(color,p.xz,px);
      else if(k>1.5 && k<4.5)color=slabDetail(color,p.xz,vec2(.60,.30),.012,px,.5);
      if(contours && k>.5)discard;
      if(districtView){vec2 uv=(p.xz-bounds.xy)/bounds.zw;
        if(all(greaterThanEqual(uv,vec2(0.))) && all(lessThanEqual(uv,vec2(1.)))){
          int i=int(texture2D(districtTex,uv).r*255.+.5);
          if(i>0 && k>.5)color=mix(color,zoneColors[i-1],activeZone==0 || activeZone==i?.5:.15);
        }}
      vec3 city=citySample(p);
      float inCampus=smoothstep(.05,.98,city.g);
      #ifdef GROUND_EXTENT
      // Same ramp as the terrain's own edge (orbit-geography.js, built): the last 10 m outside.
      vec2 extentUV=(p.xz-extentBounds.xy)/extentBounds.zw;
      inCampus=min(inCampus,smoothstep(-10.,0.,(texture2D(groundExtent,extentUV).r*255.-128.)*.25));
      #endif
      if(envPhysical>.5)color=mix(campusInk(city,true),color,inCampus);
      vec3 n=normalize(cross(dFdx(p),dFdy(p)));if(n.y<0.)n=-n;
      vec3 lit=surfaceLight(color,p,n,.42,.82,1.,asphalt?.90:.78,.02);
      // Streets running out of the campus fade into the city plane's own shading (cityGround).
      if(envPhysical>.5 && inCampus<1.)lit=mix(cityGround(city,p,n,true),lit,inCampus);
      // Flat paving is marked .97 in the water capture: water must not mirror it (orbit-water).
      gl_FragColor=vec4(lit,waterMask && k>.5 && k<4.5?.97:1.);
      #ifdef LINES
      gl_FragColor.a=cover;
      #endif
    }`});
  const material=groundMaterial(false),lineMaterial=groundMaterial(true);
  // Metres per pixel of the target being drawn (an orthographic view: the same everywhere).
  function measureLines(renderer,scene,camera){
    if(!camera.isOrthographicCamera){linePixel.value=0;return;}
    const target=renderer.getRenderTarget(),h=target?target.height:renderer.getDrawingBufferSize(drawSize).y;
    linePixel.value=(camera.top-camera.bottom)/camera.zoom/Math.max(1,h);
  }
  function profile(points,maxStep=2.4){
    const out=[];let total=0;
    for(let i=1;i<points.length;i++){
      const [ax,az]=points[i-1],[bx,bz]=points[i],dx=bx-ax,dz=bz-az,len=Math.hypot(dx,dz);
      if(len<.003)continue;
      const n=Math.ceil(len/maxStep);
      for(let j=0;j<n;j++)out.push([ax+dx*j/n,az+dz*j/n,total+len*j/n]);
      total+=len;
    }
    if(total)out.push([...points.at(-1),total]);
    return out.map(([x,z,d],i)=>{
      const a=out[Math.max(0,i-1)],b=out[Math.min(out.length-1,i+1)];
      const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1;
      return {x,z,d,nx:-dz/l,nz:dx/l};
    });
  }
  function pos(p,offset,y){const x=p.x+offset*p.nx,z=p.z+offset*p.nz;return [x,y===null?height(x,z):y,z];}
  function between(a,b,t){const p={};for(const k of ['x','z','nx','nz','d'])p[k]=a[k]+(b[k]-a[k])*t;return p;}
  function strip(group,path,offset,width,color,lift,kind=0,pattern=null){
    const col=rgb(color);
    for(let i=1;i<path.length;i++){
      const a=path[i-1],b=path[i];if(b.d<=a.d)continue;
      for(let d=a.d;d<b.d-1e-5;){
        const period=pattern ? pattern[0]+pattern[1] : 1;
        const phase=d-Math.floor((d+1e-7)/period)*period;
        const painted=!pattern || phase<pattern[0]-1e-7;
        const end=pattern ? Math.min(b.d,d-phase+(painted?pattern[0]:period)) : b.d;
        if(painted){
          const p=between(a,b,(d-a.d)/(b.d-a.d)),q=between(a,b,(end-a.d)/(b.d-a.d));
          const ends=[[p,-1],[p,1],[q,1],[q,-1]];
          const vertices=ends.map(([s,sign])=>{const v=pos(s,offset+sign*width/2,null);v[1]+=lift;return v;});
          quad(group,...vertices,col,kind,group===sports?ends.map(([s,sign])=>[s.nx*sign*width/2,0,s.nz*sign*width/2]):null);
        }
        d=end;
      }
    }
  }
  function beam(group,aa,bb,thick,color){
    const a=new T.Vector3(...aa),b=new T.Vector3(...bb),v=b.clone().sub(a).normalize();
    const u=new T.Vector3().crossVectors(v,Math.abs(v.y)>.9?new T.Vector3(1,0,0):new T.Vector3(0,1,0)).normalize().multiplyScalar(thick/2);
    const w=new T.Vector3().crossVectors(v,u).normalize().multiplyScalar(thick/2);
    const ring=pt=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([s,t])=>pt.clone().addScaledVector(u,s).addScaledVector(w,t).toArray());
    const lo=ring(a),hi=ring(b),col=rgb(color);
    for(let j=0;j<4;j++)quad(group,lo[j],lo[(j+1)%4],hi[(j+1)%4],hi[j],col);
    quad(group,...hi,col);
  }
  const raw=new DataView(packed);
  for(let at=0;at<raw.byteLength;at+=14){
    const slot=raw.getUint16(at+12,true);
    const pts=[0,4,8].map(d=>flat(raw.getInt16(at+d,true)/16,raw.getInt16(at+d+2,true)/16,.032));
    tri(roads,...pts,rgb(slot===1?asphalt:slot===4?'#a09b90':stone),slot);
  }
  // The overpasses below own their separate stair and railing geometry.
  const decks=new DataView(deckBuffer);
  for(let at=0;at<decks.byteLength;at+=40){
    if(decks.getUint8(at+39))continue;
    const points=[0,12,24].map(d=>[0,4,8].map(k=>decks.getFloat32(at+d+k,true)));
    tri(roads,...points,[36,37,38].map(k=>decks.getUint8(at+k)/255));
  }
  function atDistance(path,d){
    let i=1;while(i<path.length-1 && path[i].d<d)i++;
    const a=path[i-1],b=path[i];
    return between(a,b,T.MathUtils.clamp((d-a.d)/(b.d-a.d),0,1));
  }
  function stroke(type,path,offset=0){
    const style=markingStyles[type];
    strip(roads,path,offset,style.width,style.color||paint,style.lift??.158,0,style.pattern);
  }
  function crossing(points,depth,axis){
    for(const [ends,width] of crossingBars(profile(points,1),atDistance,depth,axis))
      strip(roads,profile(ends,1),0,width,'#dedbcc',.162);
  }
  function surfacePolygon(points,color,lift){
    const faces=T.ShapeUtils.triangulateShape(points.map(([x,z])=>new T.Vector2(x,z)),[]);
    for(const face of faces)tri(roads,...face.map(i=>flat(...points[i],lift)),rgb(color));
  }
  const section=avenue.sections;
  const opening=z=>avenue.openings.some(([a,b])=>z>=a && z<=b);
  function sectionPoint(x,z,dy){return flat(x,z,dy);}
  function inAvenue(x,z){
    if(z<section[0][0] || z>section.at(-1)[0])return false;
    const i=Math.min(section.length-1,Math.round((z-section[0][0])/2));
    return x>=section[i][1]-.45 && x<=section[i][3]+.45;
  }
  function interpolated(rows,z){
    const i=rows.findIndex(r=>r[0]>=z);
    if(i<=0)return i===0?rows[0]:rows.at(-1);
    const a=rows[i-1],b=rows[i],t=(z-a[0])/(b[0]-a[0]);
    return a.map((value,j)=>value+(b[j]-value)*t);
  }
  const verge=avenue.junction.verges;
  for(let i=1;i<section.length;i++){
    const [z,w,,e]=section[i-1],[zz,ww,,ee]=section[i];
    if(z<verge[0][0] || zz>verge.at(-1)[0] || opening((z+zz)/2))continue;
    const [,vw,ve]=interpolated(verge,z),[,vww,vee]=interpolated(verge,zz);
    for(const [a,b,c,d] of [[vw,w,ww,vww],[e,ve,vee,ee]]){
      quad(roads,flat(a,z,.052),flat(b,z,.052),flat(c,zz,.052),flat(d,zz,.052),rgb('#9a958b'),2);
    }
  }
  for(const side of avenue.sides){
    const p=profile(side.points,1.7),walk=side.kind==='footway',cycle=side.kind==='cycleway';
    strip(roads,p,0,walk?2.45:cycle?3.1:4.4,walk?'#9c968c':cycle?'#878883':asphalt,.067,walk?2:1);
  }
  for(let i=1;i<section.length;i++){
    const [z,w,m,e]=section[i-1],[zz,ww,mm,ee]=section[i];
    const piece=(a,b,c,d,dy,color,kind)=>{
      const n=Math.max(1,Math.ceil(Math.max(Math.abs(b-a),Math.abs(c-d))/2));
      for(let k=0;k<n;k++){
        const left=k/n,right=(k+1)/n;
        quad(roads,sectionPoint(a+(b-a)*left,z,dy),sectionPoint(a+(b-a)*right,z,dy),
          sectionPoint(d+(c-d)*right,zz,dy),sectionPoint(d+(c-d)*left,zz,dy),rgb(color),kind);
      }
    };
    piece(w,m,mm,ww,.09,'#767875',1);piece(m,e,ee,mm,.09,'#777975',1);
    if(!opening((z+zz)/2)){
      piece(m-.22,m+.22,mm+.22,mm-.22,.16,'#c2baa1',0);
      piece(w-.16,w+.10,ww+.10,ww-.16,.12,'#a8a596',0);
      piece(e-.10,e+.16,ee+.16,ee-.10,.12,'#a8a596',0);
    }
    if(i%28===0 && !opening(z)){
      for(const [center,sign] of [[(w+m)/2,1],[(m+e)/2,-1]]){
        const a=(along,across)=>flat(center+across,z+sign*along,.18),color=rgb('#afd6d9');
        quad(guide,a(-1.9,-.18),a(-1.9,.18),a(.3,.18),a(.3,-.18),color);
        tri(guide,a(.3,-.72),a(.3,.72),a(2,0),color);
      }
    }
  }
  for(const marking of avenue.markings){
    if(marking.type==='crosswalk')crossing(marking.points,marking.depth,marking.axis);
    else if(marking.type==='arrow')surfacePolygon(arrowOutline(marking),paint,.16);
    else stroke(marking.type,profile(marking.points,1.4));
  }
  const draw={
    profile,atDistance,flat,crossing,polygon:surfacePolygon,
    link:(points,width,color,kind)=>strip(roads,profile(points,1.8),0,width,color,.068,kind),
    stroke:(type,points)=>stroke(type,profile(points,1.4)),
    beam:(a,b,w,col)=>beam(roads,a,b,w,col),
    quad:(a,b,c,d,col)=>quad(roads,a,b,c,d,rgb(col)),
    band:(a,b,c,d,col,lift,kind)=>{
      const n=Math.max(1,Math.ceil(Math.max(Math.hypot(b[0]-a[0],b[1]-a[1]),Math.hypot(c[0]-d[0],c[1]-d[1]))/2));
      const vertex=(p,q,k)=>flat(p[0]+(q[0]-p[0])*k/n,p[1]+(q[1]-p[1])*k/n,lift);
      for(let i=0;i<n;i++)quad(roads,vertex(a,b,i),vertex(a,b,i+1),vertex(d,c,i+1),vertex(d,c,i),rgb(col),kind);
    },
    guideArrow:(center,direction)=>{
      const points=arrowOutline({center,direction,length:3.6,movement:'through'});
      const faces=T.ShapeUtils.triangulateShape(points.map(([x,z])=>new T.Vector2(x,z)),[]);
      for(const face of faces)tri(guide,...face.map(i=>flat(...points[i],.18)),rgb('#afd6d9'));
    }
  };
  municipalStreets(data.citySections,draw);
  campusStreets(data.campusStreets,draw);
  function ownsCityCrossing(x,z){
    return data.citySections.some(road=>{
      const [s,t]=road.axis==='x'?[x,z]:[z,x];
      if(s<road.sections[0][0] || s>road.sections.at(-1)[0])return false;
      const [,low,,,high]=interpolated(road.sections,s);
      return t>=low-1 && t<=high+1 && road.crossingStations.some(k=>Math.abs(k-s)<9);
    });
  }
  for(const {p,axis,width} of data.crossings){
    const [x,z]=p,[dx,dz]=axis,nx=-dz,nz=dx;
    if(inAvenue(x,z) || ownsCityCrossing(x,z))continue;
    crossing([[x-nx*width/2,z-nz*width/2],[x+nx*width/2,z+nz*width/2]],3.3);
  }
  for(const item of data.imagePaint.filter(item=>!inAvenue(...item.points[0])))strip(roads,profile(item.points),0,item.width,item.color,.121);
  for(const [,points] of data.curbs){
    const path=profile(points,1.);
    for(let i=1;i<path.length;i++){
      const a=path[i-1],b=path[i];
      beam(roads,[a.x,height(a.x,a.z)+.12,a.z],[b.x,height(b.x,b.z)+.12,b.z],.145,'#bab6a6');
    }
  }
  const signalSites=[];
  for(const {p,axis,width} of data.signals){
    if(signalSites.some(v=>Math.hypot(v[0]-p[0],v[1]-p[1])<9))continue;
    signalSites.push(p);
    const [dx,dz]=axis,z=p[1]+dx*(width/2+.80);
    let x=p[0]-dz*(width/2+.80);
    if(inAvenue(...p)){
      const [,west,,east]=interpolated(section,z);x=dz>0?west-.70:east+.70;
    }
    const base=height(x,z);
    beam(roads,[x,base,z],[x,base+4.5,z],.14,metal);
    const end=[x+dz*2.8,base+4.35,z-dx*2.8];beam(roads,[x,base+4.35,z],end,.13,metal);
    beam(roads,[end[0],end[1]-.72,end[2]],end,.30,'#404845');
    for(let i=0;i<3;i++){
      const pos=[end[0]-dx*.17,end[1]-.13-.23*i,end[2]-dz*.17];
      beam(roads,pos,[pos[0]-dx*.05,pos[1],pos[2]-dz*.05],.13,['#ad7465','#a79764','#688b75'][i]);
    }
  }
  const spanHeight=new Map(),ptKey=p=>p.join(',');
  for(const b of data.bridges.filter(b=>b.part==='span')){
    const floor=Math.max(...b.points.map(([x,z])=>height(x,z)))+5.15;
    for(const pt of b.points)spanHeight.set(ptKey(pt),floor);
  }
  for(const bridge of data.bridges){
    const stairs=bridge.part==='stairs',points=bridge.points,path=profile(points,stairs?.38:1.4);
    if(!path.length)continue;
    const length=path.at(-1).d,top=spanHeight.get(ptKey(points[0]))??(height(...points[0])+5.15);
    const bottom=height(...points.at(-1))+.10,rise=Math.max(1,Math.round((top-bottom)/.155));
    const floor=d=>stairs?top+(bottom-top)*Math.round(d/length*rise)/rise:top;
    let lastPost=-10;
    for(let j=0;j<path.length;j++){
      const p=path[j],y=floor(p.d);
      if(j){
        const q=path[j-1],yp=floor(q.d),col=rgb('#aea99b'),half=bridge.width/2;
        const a=pos(q,-half,yp),b=pos(q,half,yp),c=pos(p,half,yp),d=pos(p,-half,yp);
        quad(roads,a,b,c,d,col);
        if(stairs && yp!==y)quad(roads,d,c,pos(p,half,y),pos(p,-half,y),rgb('#877f70'));
        for(const sign of [-1,1]){
          const off=sign*half;quad(roads,pos(q,off,yp),pos(p,off,yp),pos(p,off,y-.38),pos(q,off,yp-.38),rgb('#837d70'));
          for(const dy of [.52,1.08])beam(roads,pos(q,off,yp+dy),pos(p,off,y+dy),.078,metal);
        }
      }
      if(p.d-lastPost>=2.05 || j===path.length-1){
        for(const sign of [-1,1])beam(roads,pos(p,sign*bridge.width/2,y),pos(p,sign*bridge.width/2,y+1.08),.086,metal);
        lastPost=p.d;
      }
    }
    if(!stairs)for(const pt of [path[0],path.at(-1)]){
      beam(roads,[pt.x,height(pt.x,pt.z),pt.z],[pt.x,top-.38,pt.z],.6,'#959184');
    }
  }
  for(const [width,line] of data.sportsPaint)strip(sports,profile(line,1.65),0,width,paint,.082);
  for(const [a,b,inward,h] of data.goals){
    const floor=height((a[0]+b[0])/2,(a[1]+b[1])/2)+.055;
    const point=(p,dy,off=0)=>[p[0]-inward[0]*off,floor+dy,p[1]-inward[1]*off];
    for(const p of [a,b]){
      beam(sports,point(p,0),point(p,h),.10,paint);beam(sports,point(p,h),point(p,h*.77,1.1),.07,paint);
      beam(sports,point(p,h*.77,1.1),point(p,0,1.5),.07,paint);
    }
    beam(sports,point(a,h),point(b,h),.10,paint);
    beam(sports,point(a,h*.77,1.1),point(b,h*.77,1.1),.07,paint);
  }
  const byGroup=new Map();
  for(const buf of buffers.values()){
    if(!byGroup.has(buf.group))byGroup.set(buf.group,[]);
    byGroup.get(buf.group).push({position:buf.p,tint:buf.c,surface:buf.k,...(buf.group===sports?{across:buf.a}:{})});
  }
  for(const [group,pieces] of byGroup)tiled.push(group===sports?tiledMesh(group,lineMaterial,pieces,{position:3,tint:3,surface:1,across:3}):
    tiledMesh(group,material,pieces,{position:3,tint:3,surface:1}));
  sports.traverse(m=>{if(m.isMesh)m.onBeforeRender=measureLines;});
  for(const t of tiled)t.setWide(wide);
  // Paving draws before the terrain it lies on, so early depth skips the terrain shading under it.
  for(const group of [roads,sports])group.traverse(m=>{if(m.isMesh)m.renderOrder=GROUND_COVER;});
  buffers.clear();refresh();
  }
  return surface;
}
