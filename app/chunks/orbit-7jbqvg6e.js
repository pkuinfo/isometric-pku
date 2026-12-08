import{a as d8,b as u0,c as Y6,d as B6,e as M6,f as H6,g as N6}from"./app-mnbkwz3q.js";import{la as f3,ma as L8,na as z2,oa as K6}from"./app-hfxnr8w7.js";import{pa as r3,qa as B5,ra as L3,sa as $3,ua as e8,va as a3}from"./app-3k7vrh9e.js";import{Ja as T3,Ka as N3,La as u2,Ma as P2,Na as Z6,Oa as c3,Pa as s2,Qa as X6,Ra as Q6,Ta as S3}from"./app-4c34shaw.js";import{rc as i}from"./app-ch9kdhag.js";function w0($,X,Q,N,I){let K=Q.heading*Math.PI/180,M=Q.span/I,B=($-N/2)*M,D=(X-I/2)*M/Math.sin(Q.pitch*Math.PI/180);return[B*Math.cos(K)+D*Math.sin(K),D*Math.cos(K)-B*Math.sin(K)]}function g0([$,X]){let Q=X.x-$.x,N=X.y-$.y;return{x:($.x+X.x)/2,y:($.y+X.y)/2,distance:Math.max(1,Math.hypot(Q,N)),angle:Math.atan2(N,Q)}}function W6($,X,Q){if(Q)return"transform";let[N,I]=X.map((B,D)=>({x:B.x-$[D].x,y:B.y-$[D].y})),K=Math.hypot(N.x+I.x,N.y+I.y)/2,M=Math.hypot(N.x-I.x,N.y-I.y)/2;if(K>=5&&K>M*1.4&&N.x*I.x+N.y*I.y>0)return"orbit";if(M>=5)return"transform";return null}function G6($,X,Q,N,I,K,M,B){let D={...$},V=X[0],W=Q[0];if(Q.length===2){if(V=g0(X),W=g0(Q),N==="orbit")return D.heading-=(W.x-V.x)*0.3,D.pitch=Math.max(20,Math.min(65,$.pitch-(W.y-V.y)*0.22)),D;D.span=Math.min(B.max,Math.max(B.min,$.span*V.distance/W.distance));let G=W.angle-V.angle;if(!I)D.heading+=Math.atan2(Math.sin(G),Math.cos(G))*180/Math.PI}let Y=w0(V.x,V.y,$,K,M),H=w0(W.x,W.y,D,K,M);return D.x+=Y[0]-H[0],D.z+=Y[1]-H[1],D}function b0($,{read:X,apply:Q,limits:N,fixed:I,start:K,end:M,pick:B}){let D=new Map,V=[],W=[],Y=null,H=null,G=0,_=()=>Array.from(D.values());function P(){if(cancelAnimationFrame(G),G=0,!D.size||D.size>2)return;let k=_();if(k.every((T,m)=>T.x===V[m].x&&T.y===V[m].y))return;if(k.length===2){let T=W6(W,k,I());if(T)Y=T,W=k;if(!Y)return}if(k.length===1&&H)return;Q(G6(X(),V,k,Y,I(),$.clientWidth,$.clientHeight,N())),V=k}function S(){V=_(),W=V,Y=null}function z(k){let T=$.getBoundingClientRect();return{x:k.clientX-T.left,y:k.clientY-T.top}}function U(k){if(k.pointerType!=="touch")return;k.stopImmediatePropagation(),P();let T=z(k);if(H=D.size===0?T:null,!D.size)K();D.set(k.pointerId,T),$.setPointerCapture(k.pointerId),S()}function A(k){if(!D.has(k.pointerId))return;k.stopImmediatePropagation();let T=z(k);if(H&&Math.hypot(H.x-T.x,H.y-T.y)>4)H=null;if(D.set(k.pointerId,T),!G)G=requestAnimationFrame(P)}function q(k){if(!D.has(k.pointerId))return;if(k.stopImmediatePropagation(),k.type==="pointerup")A(k);else H=null;if(P(),D.delete(k.pointerId),S(),!D.size){if(M(),H)B(k.clientX,k.clientY)}H=null}function R(){cancelAnimationFrame(G),G=0,H=null;let k=[...D.keys()];D.clear(),S();for(let T of k)if($.hasPointerCapture(T))$.releasePointerCapture(T);if(k.length)M()}for(let[k,T]of Object.entries({pointerdown:U,pointermove:A,pointerup:q,pointercancel:q,lostpointercapture:q}))$.addEventListener(k,T,!0);return window.addEventListener("blur",R),{cancel:R}}import*as T2 from"three";import*as G2 from"three";var U1={envSun:{value:new G2.Vector3(0,1,0)},envBeam:{value:new G2.Vector3(1,1,1)},envSky:{value:new G2.Vector3(0.7,0.7,0.7)},envGround:{value:new G2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new G2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new G2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new G2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new G2.Vector4},envPhenology:{value:new G2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new G2.Vector3},envGlow:{value:new G2.Vector3},envFocus:{value:new G2.Vector3},envEye:{value:new G2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new G2.Matrix4},envNearInfo:{value:new G2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new G2.Matrix4},envTopInfo:{value:new G2.Vector4(640,200,0,0)},envHeightMask:{value:0}},D6=[0.085,0.16,0.33],U6=[0.05,0.06,0.07];function l3($,X){let Q=Math.max($,-3),N=1/(Math.sin(Q*Math.PI/180)+0.15*Math.pow(Q+3.885,-1.253));return D6.map((I,K)=>Math.exp(-(I+U6[K]*(1+4*X))*N))}var v0=($,X,Q)=>{return $=Math.min(1,Math.max(0,($-X)/(Q-X))),$*$*(3-2*$)},n3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function o3({alt:$,cloud:X,rain:Q,snow:N,haze:I,day:K,twilight:M,daylight:B}){let D=(o,p)=>Math.exp(-(((K-o)/p)**2)),V=D(205,60),W=D(15,50)+D(365,50),Y=0.08+0.1*V-0.03*W+0.6*I+0.15*Q,H=l3(60,Y),G=l3(Math.max($,-1),Y).map((o,p)=>(o/H[p])**0.6),_=l3(Math.max($,6),Y).map((o,p)=>(o/H[p])**0.6),P=n3(_),S=[1.42,0.88,0.47],z=1-v0($,-1,7),U=_.map((o,p)=>o/P*(1-z)+S[p]*z),A=v0($,-1,0.6),q=Math.max(n3(G),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),R=0.92+0.06*B,k=U.map((o)=>R*o*q*A*(1-X*0.94)),T=X*M*(0.3+0.08*B-0.07*Q+0.06*N),m=(0.72-0.14*B*(1-X))*(1-X)+X,r=[(0.46+0.1*M+0.3*B)*m+T,(0.55+0.09*M+0.255*B)*m+T*0.97,(0.69+0.03*M+0.22*B)*m+T*0.9],t=n3(r),a=Math.min(1,Y*0.9+I*0.6);r=r.map((o,p)=>o*(1-a)+t*[1.03,1,0.96][p]*a);let y=r.map((o,p)=>o*[0.7,0.66,0.56][p]+k[p]*0.16*[1,0.96,0.88][p]);return{beam:k,sky:r,ground:y}}function x0($,X,Q){let N=null,I=0,K=new G2.OrthographicCamera;K.layers.set(2);let M=new G2.Color(16777215);return{render(B,D,V){if(I!==V)N?.dispose(),N=new G2.WebGLRenderTarget(V,V,{minFilter:G2.NearestFilter,magFilter:G2.NearestFilter,generateMipmaps:!1}),I=V;let W=new G2.Box3().setFromPoints(D),Y=W.getCenter(new G2.Vector3);K.position.set(Y.x,W.max.y+10,Y.z),K.up.set(0,0,-1),K.lookAt(Y.x,W.min.y,Y.z),K.updateMatrixWorld();let H=Math.max(W.max.x-W.min.x,W.max.z-W.min.z);Object.assign(K,{left:-H/2,right:H/2,top:H/2,bottom:-H/2,near:1,far:W.max.y-W.min.y+20}),K.updateProjectionMatrix(),X.envTopMatrix.value.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),X.envTopInfo.value.set(H,K.far-K.near,0,0);let{background:G,overrideMaterial:_}=B,P=$.getRenderTarget();B.background=M,B.overrideMaterial=Q,$.setRenderTarget(N),$.render(B,K),$.setRenderTarget(P),B.overrideMaterial=_,B.background=G,X.envTop.value=N.texture},dispose(){N?.dispose(),X.envTop.value=null}}}var o2=`
#include <packing>
uniform sampler2D envShadow,envLampMap,envCityMap,envTop;
vec3 citySample(vec3 p){return texture2D(envCityMap,(p.xz-vec2(${d8[0]}.0,${d8[1]}.0))/vec2(${d8[2]-d8[0]}.0,${d8[3]-d8[1]}.0)).rgb;}
uniform float envSpan;
// Neutral pale grey: the city around the campuses is concrete and asphalt, not sand.
// Same ink at every zoom (no lighter far roads): nothing may change colour with the view span.
vec3 cityInk(vec3 c,bool roads){return vec3(.90,.90,.885)-vec3(.48,.455,.396)*(roads?c.r:0.)*(.50+.50*c.g);}
// Inside the campus the city map's open ground is paving, not the cream city plane: road ink
// over a warm granite grey (lit ≈ #A29E96; photographed paving #9C9A94, dry asphalt #8E8B84).
// The granite tone holds at every view span: the overview used to blend the campus ground back
// to the map's light cream between 250 m and 700 m extent, so the far view read pale and the
// ground changed colour while zooming. groundNear() stays for its callers and is now constant.
float groundNear(){return 1.;}
vec3 campusInk(vec3 c,bool roads){
  return mix(cityInk(c,roads),mix(vec3(.475,.47,.455),vec3(.40,.41,.39),roads?c.r*(.50+.50*c.g):0.),groundNear());
}
uniform mat4 envShadowMatrix,envTopMatrix;
uniform vec4 envWeather,envPhenology,envLampBounds,envTopInfo;
uniform vec3 envSun,envBeam,envSky,envGround,envHaze,envGlow,envFocus,envEye;
uniform float envDark,envShadowOn,envMapSize,envPhysical,envTier,envAO,envHeightMask;
// Frame alpha of an upright surface (buildings, landmarks, trees) while the water pass
// captures the scene: world height −12…68 m encoded as .96 → .66 (≈ 1 m steps), between
// the water levels (≤ .64) and flat ground (.97). orbit-water.js walks this to mirror
// what stands above each lake pixel; plain 1.0 means "not mirrored". Tall = low alpha,
// so a leaf edge resolved against the sky or lawn (alpha ≈ 1) decodes *lower*, never as
// a phantom tower.
float frameAlpha(float y){return envHeightMask>.5?.96-.30*clamp((y+12.)/80.,0.,1.):1.;}
float lampPool(vec3 p){
  vec2 uv=(p.xz-envLampBounds.xy)/envLampBounds.zw;
  if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.))))return 0.;
  return texture2D(envLampMap,uv).r;
}
float screenHash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float shadowDepthTest(sampler2D map,ivec2 at,float z){
  return step(unpackRGBAToDepth(texelFetch(map,clamp(at,ivec2(0),textureSize(map,0)-1),0))+.00015,z);
}
// Filtered depth tests weighted by where the point falls between texel centres. Unweighted
// taps (four box taps, or eight Poisson taps on the high tier) gave every edge the texel
// staircase of the map (0.3–1.5 m on the ground) in four or eight grey steps: the stepped,
// dithered blotches along tree and wall shadows in every close view. Weighted taps run the
// edge as a smooth line through the texels instead.
float mapOcclusion(sampler2D map,float size,vec3 uv,bool smooth9){
  vec2 st=uv.xy*size-.5;
  if(!smooth9){
    // Bilinear: the four nearest texels (same fetch count as the old box taps), a one-texel ramp.
    ivec2 i0=ivec2(floor(st));vec2 f=st-floor(st);
    float a=shadowDepthTest(map,i0,uv.z),b=shadowDepthTest(map,i0+ivec2(1,0),uv.z),
          c=shadowDepthTest(map,i0+ivec2(0,1),uv.z),d=shadowDepthTest(map,i0+ivec2(1,1),uv.z);
    return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
  }
  // High tier: quadratic B-spline over 3 × 3 texels, a smooth (C1) two-texel penumbra.
  vec2 c0=floor(st+.5),t=st-c0;
  vec3 wx=vec3(.5*(.5-t.x)*(.5-t.x),.75-t.x*t.x,.5*(.5+t.x)*(.5+t.x)),
       wy=vec3(.5*(.5-t.y)*(.5-t.y),.75-t.y*t.y,.5*(.5+t.y)*(.5+t.y));
  float occlusion=0.;
  for(int j=0;j<3;j++)for(int i=0;i<3;i++)occlusion+=wx[i]*wy[j]*shadowDepthTest(map,ivec2(c0)+ivec2(i-1,j-1),uv.z);
  return occlusion;
}
// Close views (medium/high tier) add a near map fitted to what the camera sees (≈0.1 m
// texels instead of the region map's 0.3–0.45 m, whose texel staircase showed along every
// building and tree shadow). Its window is snapped to its own texel grid, so the edges hold
// still while panning; it fades into the region map over its outer 4 %, never on screen.
uniform sampler2D envShadowNear;uniform mat4 envNearMatrix;uniform vec4 envNearInfo;
float shadowTaps(vec3 p,bool soft){
  if(envShadowOn<.5)return 1.;
  vec4 w=vec4(p+vec3(0.,.22,0.),1.);
  bool smooth9=soft && envTier>1.5;
  float near=0.,occlusion=0.;
  if(envNearInfo.z>.5){
    vec3 nv=(envNearMatrix*w).xyz*.5+.5;
    vec2 e=min(nv.xy,1.-nv.xy);
    if(nv.z>0. && nv.z<1.)near=envNearInfo.w*smoothstep(0.,.04,min(e.x,e.y));
    // Every surface takes the B-spline here: magnified up to ~8 px per texel, the bilinear ramp
    // drew each sunfleck under the trees as a sharp little diamond.
    if(near>0.)occlusion=near*mapOcclusion(envShadowNear,envNearInfo.x,nv,true);
  }
  if(near<1.){
    vec3 uv=(envShadowMatrix*w).xyz*.5+.5;
    if(all(greaterThanEqual(uv,vec3(0.))) && all(lessThanEqual(uv,vec3(1.))))occlusion+=(1.-near)*mapOcclusion(envShadow,envMapSize,uv,smooth9);
  }
  return 1.-.86*occlusion;
}
// Normal offset for shadow lookups: one and a half shadow texels along the surface normal.
// A fixed depth bias cannot cover a texel that spans metres (the whole-campus shadow map);
// without it sloped and flat roofs show a diagonal acne hatch.
uniform float envShadowTexel;
vec3 shadowLift(vec3 n){return n*min(1.5*envShadowTexel,.8);}
// Four box taps everywhere; the high tier's rich surfaces (buildings, ground) refine the
// penumbra. Foliage cards stay on four taps: their dappled edges are everywhere.
float lightAt(vec3 p){return shadowTaps(p,false);}
// Height-field ambient occlusion from the top-down map: columns rising above the surface
// within ~3 m close off part of the sky. Walls only look outward from their own face.
float skyOcclusion(vec3 p,vec3 n){
  if(envAO<.001)return 1.;
  vec3 origin=p+n*.45;
  vec4 q=envTopMatrix*vec4(origin,1.);
  vec3 uv=q.xyz*.5+.5;
  if(any(lessThan(uv.xy,vec2(.02)))||any(greaterThan(uv.xy,vec2(.98))))return 1.;
  // Two taps at graded radii (the high tier renders at DPR 2, so each tap is costly);
  // walls look outward along their face, ground looks along two fixed diagonals.
  vec2 face=n.xz;bool wall=abs(n.y)<.5;
  vec2 d0=wall?normalize(face+vec2(.35,-.35)):vec2(.71,.71),d1=wall?normalize(face-vec2(.35,-.35)):vec2(-.71,-.71);
  float far0=unpackRGBAToDepth(texture2D(envTop,uv.xy+d0*1.5/envTopInfo.x));
  float far1=unpackRGBAToDepth(texture2D(envTop,uv.xy+d1*3.0/envTopInfo.x));
  // Columns less than 0.6 m higher (the next voxel step, neighbouring leaves) do not count.
  // Lower columns (or empty sky, depth 1) must not count; a negative rise would flip the ratio.
  float rise0=max(0.,(uv.z-far0)*envTopInfo.y-.6),rise1=max(0.,(uv.z-far1)*envTopInfo.y-.6);
  float occlusion=rise0/(rise0+1.65)+rise1/(rise1+3.3);
  // envAO is a 0–1 weight: the occlusion fades out towards the edge of its region size.
  return 1.-.35*occlusion*envAO;
}
float snowGrain(vec2 cell){
  vec3 q=fract(cell.xyx*vec3(.1031,.0973,.1099));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float snowPatch(vec2 point){
  vec2 cell=floor(point),f=fract(point);
  f=f*f*(3.-2.*f);
  return mix(mix(snowGrain(cell),snowGrain(cell+vec2(1.,0.)),f.x),
             mix(snowGrain(cell+vec2(0.,1.)),snowGrain(cell+1.),f.x),f.y);
}
// Snow lying on roofs (critique 9 #5: under snow the ground whitened while every roof stayed
// bare). Roofs are colder than the ground and hold snow from the first flakes: the upward faces
// of buildings and landmarks take a cover that thins with slope (flat and gently pitched roofs
// fill, glazed tile sheds it from ~55°, walls never hold it), broken into drifts and bare patches
// while the fall is light and closing up as it gets heavy. n = the face normal (not the bump
// normal); q = metres in the roof plane. 0 without snow or on the plain map.
float roofSnow(vec3 n,vec2 q){
  float fall=envWeather.z;
  if(fall<=0. || envPhysical<.5)return 0.;
  float hold=smoothstep(.52,.84,n.y);
  if(hold<=0.)return 0.;
  // A light fall is an even frosting with 20-40 cm flecks of bare roof (averaged out where a pixel
  // spans more than ~0.4 m), thinning a little in broad 8 m patches; heavy snow closes it up.
  float px=length(fwidth(q)),flecks=1.-smoothstep(.12,.45,px);
  float fine=mix(.5,snowPatch(q*2.3)*.5+snowPatch(q*5.7+3.)*.5,flecks);
  float cover=smoothstep(0.,.45,fall)*(.80+.20*snowPatch(q*.13))-(1.-fine)*(1.-smoothstep(.3,.85,fall))*.55;
  return hold*clamp(cover,0.,1.);
}
const vec3 ROOF_SNOW=vec3(.86,.87,.89);
// Ground detail shared by terrain, paving and path shaders. Every pattern fades with the
// pixel footprint (metres per pixel) so distant views keep a calm, unshimmering tone.
float grainNoise(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float softNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(grainNoise(i),grainNoise(i+vec2(1.,0.)),f.x),mix(grainNoise(i+vec2(0.,1.)),grainNoise(i+1.),f.x),f.y);}
// The low tier keeps one cheap grain octave per surface; broad variation needs the
// smooth octaves, which only the medium and high tiers evaluate.
// Each octave is evaluated only while its fade weight is non-zero, so wide views (where
// the terrain covers most of the screen) skip the hashing entirely.
// One smooth value-noise octave (−.5….5) faded by its own footprint: fully on at ≥ 5.5 px per
// period, gone below ~3, so it never breaks into per-pixel speckle. Per-cell hashes (grain,
// aggregate, speck) stay only while a cell spans ≥ ~2 px: at 3–15 cm pixels (street-level desktop
// zooms) they had turned lawns and paving into pixel noise.
float detailOctave(vec2 p,float freq,float px){
  float w=1.-smoothstep(.18,.36,px*freq);
  return w>0.?(softNoise(p*freq)-.5)*w:0.;
}
vec3 asphaltDetail(vec3 base,vec2 p,float px){
  float fine=1.-smoothstep(.012,.03,px),broad=1.-smoothstep(.3,2.5,px);
  if(broad<=0.)return base;
  float aggregate=fine>0.?(grainNoise(floor(p*22.))-.5)*.07*fine:0.;
  if(envTier<.5)return base*(1.+aggregate);
  // Stone and binder at 20 cm, ravelled and patched wear at 0.8 m.
  aggregate+=detailOctave(p+4.,5.,px)*.08+detailOctave(p.yx+1.3,1.3,px)*.09;
  float patches=(softNoise(p*.21)-.5)*.10+(grainNoise(floor(p*.047))-.5)*.05;
  return base*(1.+aggregate+patches*broad);
}
vec3 slabDetail(vec3 base,vec2 p,vec2 size,float joint,float px,float bond){
  // Map swatches are paler than granite and brick paving in sun (#9C9A94, #747373).
  base*=.80;
  float fine=1.-smoothstep(.03,.22,px),broad=1.-smoothstep(.2,1.2,px);
  if(broad<=0.)return base;
  vec2 cell=p/size;cell.x+=bond*mod(floor(cell.y),2.);
  vec2 id=floor(cell),f=fract(cell);
  float tone=(grainNoise(id)-.5)*.12+(grainNoise(id+31.)-.5)*.05;
  if(fine<=0.)return base*(1.+tone*broad);
  vec2 edge=min(f,1.-f)*size;
  // A 1 cm joint under a 5–12 cm pixel was point-sampled: foreshortened walks aliased into hard
  // stripes (the "pylons" either side of 清华西门 at 25° pitch). Widen it to the footprint and fade
  // it by the share of the pixel it really covers.
  float w=max(joint,px*.8);
  float seam=(1.-smoothstep(w*.5,w*1.6,min(edge.x,edge.y)))*min(1.,joint*1.6/w);
  float speck=(grainNoise(floor(p*40.))-.5)*.05*(1.-smoothstep(.007,.018,px));
  vec3 colour=base*(1.+tone*broad+speck);
  return colour*(1.-.26*seam*fine);
}
// Flat roofs (critique 8 #1: large modern roofs read as blank grey or khaki planes from the
// search frames). membrane is the roof's grey; q the roof-plane coordinates in metres (world
// xz for voxel buildings, the landmark's own frame for rebuilt ones, so seams follow the
// building); px the pixel footprint. Layers, each fading with the footprint: dust and ponding
// stains over 2-10 m, 1 m roll seams with staggered laps, gravel grain. Hashes and value noise
// only, no texture fetch; stains and seams on medium/high only.
// The painted roof plant of rounds 8-38 (condenser boxes with flat shadows, skylights, vents on a
// 7 m lattice) is gone: flat swatches on a flat roof read as dark and pale mosaic squares, not
// as equipment (critique 38, 清芬园 / 主楼 / the blocks across 海淀路). Real roof plant is geometry.
// Weathering only (dust and ponding stains), for roofs that already carry a membrane texture.
vec3 roofStains(vec3 c,vec2 q,float px,float salt){
  float broad=1.-smoothstep(.8,3.,px);
  if(envTier<.5 || broad<=0.)return c;
  float stain=softNoise(q*.11+salt)*.65+softNoise(q*.37+salt*1.7)*.35;
  return c*(1.+(stain-.5)*.26*broad);
}
vec3 roofDetail(vec3 membrane,vec2 q,float px,float salt){
  float fine=1.-smoothstep(.04,.16,px),broad=1.-smoothstep(.8,3.,px);
  vec3 c=membrane;
  if(fine>0.)c*=1.+(grainNoise(floor(q*14.)+salt)-.5)*.10*fine;
  if(envTier<.5 || broad<=0.)return c;
  c=roofStains(c,q,px,salt);
  // Roll seams every metre across z, laps every ~6.5 m along x staggered by row. Each family is
  // antialiased and faded by the footprint across its own lines (fwidth per axis): the isotropic
  // footprint of a foreshortened roof widened the 1 m seams into soft streaks a metre apart that
  // ran down every gently pitched roof (critique 38, 28楼). A family fades out once its spacing
  // spans fewer than ~8 px, so it never beats into moiré.
  vec2 fw=max(fwidth(q),vec2(1e-4));
  float lapFade=1.-smoothstep(.45,.85,fw.x),rollFade=1.-smoothstep(.07,.13,fw.y);
  if(lapFade+rollFade>0.){
    vec2 cell=vec2(q.x/6.5+.37*floor(q.y),q.y);
    vec2 e=(.5-abs(fract(cell)-.5))*vec2(6.5,1.);
    float lap=(1.-smoothstep(.02,.02+fw.x,e.x))*lapFade,roll=(1.-smoothstep(.02,.02+fw.y,e.y))*rollFade;
    c*=1.+.06*max(lap,roll);
  }
  return c;
}
// Pedestrian plazas and forecourts (critique 8 #10): sawn granite slabs on a 0.6 m grid with a
// 3.6 m band of darker stone every sixth course, a slight pink-grey to grey tone per slab
// (photographed THU / PKU forecourts), and fine speck. q in metres; fades with the footprint.
vec3 plazaDetail(vec3 base,vec2 q,float px){
  float fine=1.-smoothstep(.03,.16,px),broad=1.-smoothstep(.15,1.,px);
  if(broad<=0.)return base;
  vec2 cell=floor(q/.6),f=fract(q/.6)*.6;
  float tone=grainNoise(cell)-.5;
  vec3 slab=base*(1.+tone*.06*broad)*mix(vec3(1.),vec3(1.04,.99,.97),step(.62,grainNoise(cell+7.)));
  // Banding: every sixth course in both directions is a darker grey granite strip.
  vec2 band=step(mod(cell,6.),vec2(.5));
  slab*=1.-.07*max(band.x,band.y)*broad;
  if(fine<=0.)return slab;
  float w=max(.008,px*.8),e=min(min(f.x,.6-f.x),min(f.y,.6-f.y));
  float joint=(1.-smoothstep(w*.5,w*1.6,e))*min(1.,.012*1.6/w);
  slab*=1.+(grainNoise(floor(q*45.))-.5)*.05*fine;
  return slab*(1.-.24*joint*fine);
}
// Lawns are continuous turf: every octave is smooth value noise (per-cell tints at 1.8 m read
// as a two-tone chessboard, critique 6 #2), from 3.5 cm blades to 20 m swales of lusher, bluer
// and drier, yellower grass, worn patches and, on some lawns, faint 1.6 m mowing stripes.
// Between the blades and the swales, sunlit turf seen from a few metres is mottled: tufts of
// 10–30 cm with dark gaps between them and 0.5–2 m patches of greener and yellower grass (the
// lawn read as flat lime plastic at street-level zooms). Each octave fades by its own footprint
// (detailOctave), and the dark side is weighted more than the light side, as shadowed blade
// bases are in photos.
vec3 grassDetail(vec3 base,vec2 p,float px){
  float fine=1.-smoothstep(.006,.024,px),mid=1.-smoothstep(.12,.7,px),broad=1.-smoothstep(.5,3.,px);
  // Campus lawns are a deeper, cooler green than the flat map swatch: sunlit turf in
  // photos sits near #566826, so the swatch is pulled down toward it (lighter, for a map).
  base*=vec3(.64,.72,.58);
  if(broad<=0.)return base;
  float blades=fine>0.?(grainNoise(floor(p*28.))-.5)*.12:0.;
  if(envTier<.5)return base*(1.+blades*fine);
  // Tufts (9 cm, 26 cm) and patches (0.9 m, 1.9 m, 4.8 m), rotated against each other so no grid shows.
  vec2 r=mat2(.8,.6,-.6,.8)*p;
  float tufts=detailOctave(p+3.,11.,px)*.55+detailOctave(r+9.,3.8,px)*.45;
  float patches=detailOctave(r*1.3+5.,1.1,px)*.5+detailOctave(p+1.7,.52,px)*.35+detailOctave(r+8.3,.21,px)*.45;
  float shade=tufts<0.?tufts*1.5:tufts*.8;
  float swale=softNoise(p*.05+11.),patchy=softNoise(p*.13+2.);
  vec3 colour=base*(1.+blades*fine+shade*.36+patches*.20);
  // Greener (bluer, deeper) and yellower patches of different grass, independent of brightness.
  colour*=1.+detailOctave(r*.9+2.,1.6,px)*vec3(.14,-.02,-.20);
  // Lush (deeper, bluer) to dry (paler, yellower) turf over tens of metres.
  colour*=mix(vec3(1.05,1.04,.90),vec3(.91,.97,.97),smoothstep(.2,.8,swale)*broad+.5*(1.-broad));
  float stripes=mid*smoothstep(.55,.75,swale)*(smoothstep(-.35,.35,sin(p.x*1.96))-.5)*.05;
  colour*=1.+stripes;
  float worn=smoothstep(.62,.9,patchy)*.14;
  return mix(colour,colour*vec3(1.08,.98,.82),worn*broad);
}
// Highlight shoulder above .86, applied to the brightest channel and scaled through the others
// so a lit surface keeps its hue: under the near-white noon sun this is the old per-channel
// roll-off, but a golden-hour key on white render or pale stone stays cream-amber instead of
// clipping each channel to the same white.
vec3 shoulder(vec3 c){
  float m=max(c.r,max(c.g,c.b));
  return m>.86?c*((.86+(m-.86)/(1.+(m-.86)*5.))/m):c;
}
// Aerial perspective: distance and weather haze toward the haze colour, plus (golden hour
// only, envGlow > 0) warm light scattered toward the viewer on the side of the low sun.
vec3 airLight(vec3 color,vec3 p){
  float away=clamp(.30+dot(p-envFocus,envEye)/max(170.,envSpan*1.35),0.,1.);
  // No span-driven aerial haze: it whitened the overview (up to 23 % toward envHaze) and made
  // every colour shift with zoom. Weather haze below remains.
  float aerial=0.;
  // Fog and haze thicken with depth even in a close view (the far bank of the moat whitens
  // behind 西门), not only with the map extent.
  float depth=clamp(.40+dot(p-envFocus,envEye)/max(120.,envSpan*.9),0.,1.);
  color=mix(color,envHaze,envWeather.w*(.08+.30*away+.42*depth*depth)+aerial);
  if(envGlow.r>0.){
    float toward=.5+.5*dot(normalize(envEye.xz+vec2(1e-4)),normalize(envSun.xz+vec2(1e-4)));
    color+=envGlow*(.30+.70*toward*toward)*(.35+.65*depth);
  }
  return color;
}
// Golden hour: the half of the sky around the low sun is bright and amber, the far half blue.
// Up-facing surfaces see both (a warm-neutral fill on lawns and roofs); walls turned to the
// sunset see the warm half, walls turned away keep the blue fill. Zero when envGlow is.
vec3 warmSky(vec3 n){
  float facing=dot(n.xz,normalize(envSun.xz+vec2(1e-4)));
  return envGlow*(.65*max(0.,n.y)+1.4*max(0.,facing));
}
// Low tier: the original single-hemisphere model (sky + sun, four shadow taps, snow, wet
// darkening, lamps, haze) — no occlusion, specular, sheen or tone curve.
vec3 lowTierLight(vec3 ink,vec3 p,vec3 normal,float snowCover,float wet,float pools){
  float slope=clamp(normal.y,0.,1.);
  if(envWeather.z>0. && snowCover>0.){
    float shelter=.74*snowPatch(p.xz*.069)+.26*snowPatch(p.xz*.23);
    float dust=envWeather.z*snowCover*smoothstep(.25,.9,slope)*smoothstep(.25,.83,shelter);
    float packed=smoothstep(.58,1.,envWeather.z)*smoothstep(.07,.68,slope)*snowCover;
    dust=max(dust,packed*(.82+.18*shelter));
    ink=mix(ink,vec3(.80,.82,.85),clamp(dust,0.,1.));
  }
  float soak=smoothstep(0.,.62,envWeather.y)*wet*(.18+.36*slope);
  ink*=1.-soak;
  float sun=max(0.,dot(normal,envSun));
  vec3 illumination=envSky*(.80+.20*slope)+warmSky(normal)+envBeam*sun*(sun>0.?lightAt(p+shadowLift(normal)):1.);
  illumination+=envSky*envWeather.y*wet*smoothstep(.55,1.,slope)*.16;
  float skyFace=.5+.5*dot(normal,vec3(-.56,.65,.51));
  illumination+=envSky*(skyFace-.45)*(.10*envWeather.x+.28*envDark);
  vec3 color=ink*illumination+envDark*(.22+.78*skyFace)*vec3(.074,.093,.122);
  color+=vec3(.042,.055,.066)*envWeather.y*wet*(.25+.75*slope);
  if(envDark>.01 && pools>0.){
    float light=lampPool(p),spread=1.+1.3*smoothstep(250.,1200.,envSpan);
    color+=(vec3(.44,.29,.14)*light*spread+vec3(.39,.34,.22)*light*light)*envDark*pools*(.72+.28*wet);
  }
  color=shoulder(color);
  return airLight(color,p);
}
// Physically motivated surface response in display space: hemisphere ambient with ground
// bounce, sun with soft shadows, roughness-driven specular and a Fresnel sky sheen.
vec3 surfaceLightFill(vec3 ink,vec3 p,vec3 normal,float snowCover,float wet,float pools,float rough,float f0,float fill,bool rich){
  if(envPhysical<.5)return ink;
  if(envTier<.5)return lowTierLight(ink,p,normal,snowCover,wet,pools);
  float slope=clamp(normal.y,0.,1.);
  if(envWeather.z>0. && snowCover>0.){
    // Broad, continuous patches follow the surface in world space as the camera moves.
    float shelter=.74*snowPatch(p.xz*.069)+.26*snowPatch(p.xz*.23);
    float dust=envWeather.z*snowCover*smoothstep(.25,.9,slope)*smoothstep(.25,.83,shelter);
    float packed=smoothstep(.58,1.,envWeather.z)*smoothstep(.07,.68,slope)*snowCover;
    dust=max(dust,packed*(.82+.18*shelter));
    dust=clamp(dust,0.,1.);
    // Snow albedo is ~0.9, but under the bright overcast skylight a display value near
    // 0.8 keeps drifts, tracks and eaves readable instead of clipping to white.
    ink=mix(ink,vec3(.80,.82,.85),dust);
    rough=mix(rough,.92,dust);f0=mix(f0,.02,dust);
  }
  // Rain: wet paving and asphalt go dark and a little more saturated (water fills the pores;
  // photographed wet granite holds ≈ 0.55 of its dry value), walls less so, and the flat
  // surfaces then mirror the bright overcast sky as a soft sheen — that sheen, not grey, is
  // what reads as "wet" from above.
  // Any steady rain soaks the ground within minutes: drizzle already darkens it most of the way
  // (light rain at .45 used to leave the paving almost dry-looking on desktop, critique 7 #10).
  float wetness=smoothstep(0.,.62,envWeather.y)*wet;
  float soak=wetness*(.24+.46*slope);
  ink=mix(ink,ink*ink*2.1,soak*.35);
  ink*=1.-soak;
  // Puddles gather in the low spots of paving and asphalt (medium/high tier): a broad
  // world-space noise picks them, and they mirror the sky almost fully below.
  // Only hard surfaces hold puddles (paving and roads pass wet ≥ .8; lawns, roofs and water
  // less or more): turf soaks them up, and on the lawns they read as patches of snow.
  float puddle=0.;
  // The noise is only evaluated where puddles can show (a footprint under 1.6 m, steady rain):
  // overviews in rain paid for both octaves on every paved pixel and kept none of it.
  if(rich && envTier>.5 && envWeather.y>.5 && slope>.9 && wet>.75 && wet<.95){
    float px=length(dFdx(p.xz))+length(dFdy(p.xz));
    if(px<1.6)puddle=smoothstep(.74,.86,softNoise(p.xz*.23)+.25*softNoise(p.xz*1.1))*smoothstep(.5,1.,envWeather.y)*(1.-smoothstep(.4,1.6,px));
  }
  rough=mix(rough,.22,wetness*.8);f0=mix(f0,.04,wetness*.7);
  vec3 view=-envEye;
  float nDotL=dot(normal,envSun),nDotV=clamp(dot(normal,view),0.,1.);
  // The shadow only scales the sun terms (diffuse and specular), both zero facing away from the
  // sun: those pixels skip the map taps (same output, a third of the walls in most views).
  float shadow=nDotL>0.?shadowTaps(p+shadowLift(normal),rich):1.,ao=rich?skyOcclusion(p,normal):1.;
  // Masonry walls also see the sunlit ground and neighbouring facades; display-space photos
  // of shaded 青砖 and brick hold ~0.6 of the sunlit value, so vertical faces get extra fill.
  // Foliage passes fill 0: its shaded flanks should stay deep.
  vec3 ambient=mix(envGround,envSky,.5+.5*normal.y)*ao*(1.+fill*(1.-abs(normal.y))*(1.-envDark))+warmSky(normal)*ao;
  vec3 illumination=ambient+envBeam*max(0.,nDotL)*shadow;
  // Horizon glow: within an hour of sunrise/sunset the sky around the sun is bright and warm,
  // and vertical faces turned towards it pick that up even where a building further along
  // blocks the disc itself (六教 at 18:05 sat in the shadow of the blocks west of it and went a
  // flat blue-grey while 45甲, with open ground to its west, glowed; photos show both warm).
  // Falls off by ~14° altitude; no term when the sun is down.
  float horizon=(1.-smoothstep(.02,.25,envSun.y))*smoothstep(-.02,.0,envSun.y);
  if(horizon>0.){
    vec2 towards=normalize(envSun.xz+vec2(1e-4));
    illumination+=envBeam*.28*horizon*max(0.,dot(normalize(normal.xz+vec2(1e-4)),towards))*(1.-abs(normal.y))*ao;
  }
  float skyFace=.5+.5*dot(normal,vec3(-.56,.65,.51));
  illumination+=envSky*(skyFace-.45)*(.10*envWeather.x+.28*envDark);
  vec3 color=ink*illumination+envDark*(.22+.78*skyFace)*ao*vec3(.074,.093,.122);
  float gloss=1.-rough;
  // The low tier keeps the diffuse terms only.
  if(rich && envTier>.5 && nDotL>0. && gloss>.02){
    vec3 halfVec=normalize(envSun+view);
    float nDotH=max(0.,dot(normal,halfVec)),vDotH=max(0.,dot(view,halfVec));
    float power=exp2(1.+9.*gloss);
    float fresnel=f0+(1.-f0)*pow(1.-vDotH,5.);
    color+=envBeam*shadow*fresnel*(power+2.)*.125*pow(nDotH,power)*min(1.,nDotL*4.);
  }
  if(rich && envTier>.5){
    float sheen=(f0+(1.-f0)*pow(1.-nDotV,5.))*gloss*gloss;
    color+=mix(envGround,envSky,.5+.5*normal.y)*sheen*ao*(1.-.6*envDark);
  }
  // Sky mirrored in the film of water on near-horizontal surfaces (Fresnel grows as the
  // view grazes), plus the wave pass's puddle glints at night from the lamps.
  float film=wetness*smoothstep(.55,1.,slope);
  color+=envSky*film*(.06+.22*pow(1.-nDotV,3.))*ao*(1.-.5*envDark);
  // Wet paving and asphalt (critique 9 #14: dry-looking grey roads in heavy rain): the water film
  // is a glossy sky mirror, uneven in long smears along the view (one value noise, hard surfaces
  // only, medium/high tier). It lifts the darkened stone toward the sky colour, more as the view
  // grazes, so a rainy street reads wet and not just dark.
  if(rich && envTier>.5 && film>0. && wet>.75 && wet<.95){
    vec2 look=normalize(envEye.xz+vec2(1e-4));
    float smear=.55+.45*softNoise(vec2(dot(p.xz,vec2(-look.y,look.x))*.9,dot(p.xz,look)*.12));
    color=mix(color,envSky*ao*vec3(.90,.96,1.03)*(1.-.6*envDark),film*smear*(.16+.34*pow(1.-nDotV,2.)));
  }
  // A puddle seen from 25–60° above mirrors only a few per cent of the sky (water's Fresnel
  // there is .03–.10) over the dark wet ground below it: a darker, glossy, slightly sky-tinted
  // patch, brighter only toward grazing views, never the white sky itself.
  if(puddle>0.){
    float mirror=.18+.62*pow(1.-nDotV,3.);
    vec3 water=mix(color*.62,envSky*ao*vec3(.92,.97,1.04)*.82*(1.-.5*envDark),mirror);
    color=mix(color,water,puddle*.80);
  }
  color+=vec3(.030,.040,.050)*wetness*(.25+.75*slope)*(1.-film);
  if(envDark>.01 && pools>0.){
    // The lamp map is mipmapped: from the overview a 3–5 m pool averages into a pixel and its
    // peak falls away; the eye still sees each lamp's glow there, so wide views lift it.
    float light=lampPool(p),spread=1.+1.3*smoothstep(250.,1200.,envSpan);
    vec3 artificial=vec3(.44,.29,.14)*light*spread+vec3(.39,.34,.22)*light*light;
    // Wet ground throws the lamp light back as a streak toward the viewer.
    artificial*=1.+film*1.2;
    color+=artificial*envDark*pools*(.72+.28*wet);
  }
  // Roll bright paint, glints and road markings into a smooth highlight shoulder, then a
  // gentle contrast curve: real photographs of the campus hold deeper shade than flat shading.
  color=shoulder(color);
  // The curve steepens mid-tones only: shade on walls keeps its brick and window detail
  // (photos of shaded 青砖 sit near #4A4A46, not black).
  color=mix(color,color*color*(3.-2.*color),.18*smoothstep(.12,.42,color));
  color=mix(vec3(dot(color,vec3(.3,.59,.11))),color,1.10);
  return airLight(color,p);
}
vec3 surfaceLight(vec3 ink,vec3 p,vec3 normal,float snowCover,float wet,float pools,float rough,float f0){
  return surfaceLightFill(ink,p,normal,snowCover,wet,pools,rough,f0,.30,true);
}
vec3 sceneLight(vec3 ink,vec3 p,vec3 normal,float snowCover,float wet,float pools){
  // Foliage, signs and landmark parts: matte, no occlusion taps (leaf cards overdraw a lot).
  return surfaceLightFill(ink,p,normal,snowCover,wet,pools,.86,.02,0.,false);
}
// The city around the modelled campuses, shaded once for every layer that draws it (the
// backdrop plane, the terrain outside the campus detail, municipal street meshes fading out):
// with separate lighting the terrain's lobed outline and the street ends showed as hard tonal
// steps wherever weather, snow or night pulled the layers apart (critique 8 #3).
// Lit as level ground, whatever normal the caller passes: beyond the campus survey the terrain
// grids are surface models (buildings and tree crowns in the heights), and a low sun picked
// their 100–300 m humps out as soft grey-and-cream "cloud" blotches over the Tsinghua-side city
// while the flat backdrop beside it stayed even (haze31).
vec3 cityGround(vec3 c,vec3 p,vec3 n,bool roads){
  vec3 ink=cityInk(c,roads),lit=sceneLight(ink,p,vec3(0.,1.,0.),.35,.65,0.);
  // The plane stands in for blocks it does not model. Under a low sun the street canyons fall
  // into shade (less open sky) and the walls turned to the sun catch the warm beam: a flat
  // plane under that light came out a neutral mauve-grey at 17:16 where photos of the city
  // read warm. Zero from ~33° up (noon unchanged) and once the disc is down (blue hour, night).
  float low=(1.-smoothstep(.15,.55,envSun.y))*smoothstep(-.02,.04,envSun.y)*(1.-envDark);
  if(low>0.)lit+=ink*low*(envBeam*.15-envSky*.17*(1.-envWeather.x));
  // Streets outside the campus lamp map: a sodium-white glow along the road ink at night.
  if(envDark>.01 && envPhysical>.5)lit+=envDark*(roads?c.r:0.)*(.50+.50*c.g)*vec3(.30,.21,.12)*(.55+.45*smoothstep(400.,1600.,envSpan));
  return lit;
}
vec3 leafColor(vec3 ink,float form,float variant){
  bool evergreen=form>.5 && form<2.5;
  if(evergreen)return mix(ink,vec3(.23,.38,.30),.35+.16*(1.-envPhenology.x));
  vec3 spring=mix(vec3(.60,.74,.39),vec3(.86,.72,.73),step(4.5,form));
  vec3 fall=mix(vec3(.70,.48,.25),vec3(.83,.67,.33),variant);
  if(form>2.5 && form<3.5)fall=vec3(.66,.63,.30);
  if(form>3.5 && form<4.5)fall=vec3(.86,.72,.31);
  float shade=clamp(dot(ink,vec3(.3,.59,.11))*2.,.60,1.18);
  return mix(mix(ink,spring*shade,envPhenology.y*.76),fall*shade,envPhenology.z);
}
`;var I6=40;function y0($,X,Q){let N=new T2.Scene,I=new T2.Camera,K=new T2.Frustum,M=new T2.Matrix4,B=X.map(([A,q])=>new T2.Box3(new T2.Vector3(A,-12,q),new T2.Vector3(A+64,20,q+64))),D=matchMedia("(prefers-reduced-motion: reduce)"),V={...U1,frame:{value:null},crop:{value:new T2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new T2.Matrix4},upUV:{value:new T2.Vector2},ceiling:{value:1},texel:{value:new T2.Vector2(1,1)}},W=new T2.Vector4,Y=new T2.ShaderMaterial({uniforms:V,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
      void main(){uvMap=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`uniform sampler2D frame;
      uniform mat4 toWorld;uniform vec4 crop;uniform float waves;
      uniform float seconds,envDark,envTier,ceiling;uniform vec2 upUV,texel;
      uniform vec3 envEye,envSun,envBeam,envWind,envSky;
      uniform vec4 envWeather;
      varying vec2 uvMap;
      float h21(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      // Value noise with its analytic gradient: xy = gradient, z = value (0–1).
      vec3 noised(vec2 p){
        vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f),du=6.*f*(1.-f);
        float a=h21(i),b=h21(i+vec2(1.,0.)),c=h21(i+vec2(0.,1.)),d=h21(i+1.);
        return vec3(du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx),a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y);
      }
      // Height above the water (level) of the upright surface in frame pixel uv (frameAlpha
      // encoding); water (≤ .64), ground (.97) and unmarked pixels (1) decode far below it.
      float stands(vec2 uv,float level){float a=texture2D(frame,uv).a;return a>.655?(.96-a)/.30*80.-12.-level:-1e3;}
      // A surface at uv stands at least h above the water. Anti-aliased edges against the water
      // (MSAA resolve, bilinear taps) blend the water's low alpha in and decode as phantom towers:
      // the shore line read 40 m tall and every march step that landed on it drew a dark line
      // across the lake, a different one at each zoom. A real surface is also there one texel
      // further up the screen; a phantom edge has the bank (or nothing that tall) above it.
      bool hits(vec2 uv,float h,float level,vec2 nudge){
        return uv.y<ceiling-1.5*texel.y && stands(uv,level)>=h && stands(uv+nudge,level)>=h;
      }
      void main(){
        vec4 base=texture2D(frame,uvMap*crop.xy+crop.zw);
        if(waves<=0. || base.a>.64 || base.a<.12){gl_FragColor=vec4(base.rgb,1.);return;}
        vec3 nearPoint=(toWorld*vec4(uvMap*2.-1.,-1.,1.)).xyz;
        bool channel=base.a>.38;
        float level=(base.a-.16-(channel?.40:0.))/.002;
        vec2 p=nearPoint.xz+envEye.xz*((level-nearPoint.y)/envEye.y);
        float scale=length(dFdx(nearPoint.xz))+length(dFdy(nearPoint.xz));

        // Calm-lake ripples (critique 8 #6: three fixed sinusoids drew a repeating white
        // "fish-scale" hatch). Four octaves of gradient value noise, each turned a little off the
        // wind and stretched along the crests, drift downwind at their own speeds, so the field
        // never tiles; slow catspaw patches decide where the breeze roughens the water and where
        // it lies glassy and mirrors the sky and the bank. No crest whitening: ripples only tilt
        // the mirrored sky (lighter and darker by a few per cent) and break up the reflections.
        float t=seconds*(.35+min(envWind.z,12.)*.06+.25*envWeather.y);
        vec2 dir=channel?vec2(.35,.94):normalize(envWind.xy+vec2(1e-4));
        vec2 side=vec2(-dir.y,dir.x);
        vec2 v=vec2(dot(p,dir),dot(p,side));
        float fine=1.-smoothstep(.25,1.6,scale);
        vec2 grad=vec2(0.);
        float wl=6.5,amp=1.;
        for(int k=0;k<4;k++){
          float fade=k<2?1.:fine;
          if(fade<=0.)break;
          float a=.31*float(k)-.4;
          mat2 turn=mat2(cos(a),sin(a),-sin(a),cos(a));
          vec2 q=turn*v;
          // Crests run across the wind: stretched 2.2× along them.
          vec3 n=noised(vec2(q.x,q.y*.45)/wl+vec2(-t*(.55-.08*float(k)),float(k)*17.3));
          grad+=amp*fade*(transpose(turn)*vec2(n.x,n.y*.45));
          wl*=.43;amp*=.62;
        }
        // Catspaws: 25–60 m patches of ruffled water drifting slowly downwind; rain roughens all.
        float patchField=noised(v*vec2(.026,.040)-vec2(t*.05,0.)).z*.7+noised(v*vec2(.07,.11)+vec2(3.1-t*.09,5.7)).z*.3;
        float breeze=clamp(.15+min(envWind.z,10.)*.06,0.,.8);
        float rough=mix(.22,1.,smoothstep(.62-breeze*.5,.95-breeze*.4,patchField));
        rough=min(1.,rough+.8*envWeather.y);
        vec2 slope2=grad*rough*.06;
        vec3 normal=normalize(vec3(-(slope2.x*dir.x+slope2.y*side.x),1.,-(slope2.x*dir.y+slope2.y*side.y)));
        // Signed tilt toward the viewer: facets turned to the camera mirror higher (deeper) sky.
        vec2 look=normalize(envEye.xz+vec2(1e-4));
        float slope=dot(normal.xz,look)*9.;
        float sparkle=pow(max(dot(normal,normalize(envSun-envEye)),0.),300.)*rough*rough;
        float light=-.018*slope*(1.-smoothstep(1.6,5.,scale));
        vec3 color=base.rgb*(1.+light);
        color+=vec3(1.,.92,.74)*sparkle*length(envBeam)*.18;
        float crest=smoothstep(.15,.6,-slope)*rough;
        // Fresnel sky reflection: the lake mirrors more sky where the view grazes the surface.
        float facing=clamp(dot(normal,-envEye),0.,1.);
        float fresnel=.02+.98*pow(1.-facing,5.);
        color=mix(color,envSky*(.62+.38*facing),fresnel*.5*(1.-envDark));
        if(envTier>.5 && envDark<.85){
          // Screen-space planar mirror (medium/high tier). With an orthographic camera a
          // point h metres above the water mirrors into the pixel 2h metres (screen-up)
          // below it, whatever its distance from the bank. Upright surfaces wrote their
          // world height into the frame's alpha (frameAlpha in orbit-shadow.js), so the ray
          // is marched up the screen in growing steps until the surface there stands at
          // least as high as the ray, then refined; the colour at that pixel is the mirror
          // image. Trees at the bank mirror at the shore, 博雅塔 right across 未名湖.
          vec2 frameUV=uvMap*crop.xy+crop.zw,stepUV=upUV*crop.xy;
          // One texel up the screen, for the phantom-edge test.
          vec2 nudge=stepUV/max(length(stepUV),1e-9)*1.5*texel.y;
          float lo=0.,hi=0.;
          for(int i=1;i<=12;i++){
            float h=float(i)*float(i)*.36;
            vec2 at=frameUV+stepUV*2.*h;
            // Past the rows drawn above the viewport (orbit-gesture.js draws a fixed world height
            // there) the capture holds nothing: stop, rather than clamp the edge row into streaks.
            if(at.y>=ceiling-1.5*texel.y)break;
            if(hits(at,h,level,nudge)){hi=h;break;}
            lo=h;
          }
          if(hi>0.){
            // Refine to a capture pixel, not a fixed four halvings: those left up to half a metre
            // of height (12 px at 60 m span), so a run of lake rows repeated one bank pixel as a
            // vertical smear that grew with every zoom step in.
            float pxPerMetre=2.*length(stepUV)/texel.y;
            for(int i=0;i<10;i++){
              if((hi-lo)*pxPerMetre<.75)break;
              float mid=(lo+hi)*.5;
              if(hits(frameUV+stepUV*2.*mid,mid,level,nudge))hi=mid;else lo=mid;
            }
            // Ripples shear the image more the taller the reflection; it dims with height
            // (chop breaks a tower's image up, a bank of willows stays solid) and at night
            // gives way to the lamp-lit water.
            vec2 shear=vec2(dot(normal.xz,vec2(1.,0.))*4.+.04*rough*sin(v.y*.9-t*1.3),0.)*length(stepUV)*min(2.2,.25+hi*.12);
            vec4 mirrored=texture2D(frame,frameUV+stepUV*2.*hi+shear);
            if((mirrored.a>.655?(.96-mirrored.a)/.30*80.-12.-level:-1e3)>-11.){
              // Calm water mirrors a tall tower almost as clearly as the bank (pku_lake_ref.jpg:
              // 博雅塔's image is dark and whole); the old fall-off left it faint at 未名湖's frame.
              float strength=(.76-.12*smoothstep(10.,50.,hi))*(1.-smoothstep(.45,.85,envDark));
              // Only an object taller than the drawn rows allow (very close zoom) reaches the
              // ceiling: its image fades out there instead of ending in a hard edge.
              strength*=1.-smoothstep(ceiling-40.*texel.y,ceiling-2.*texel.y,frameUV.y+stepUV.y*2.*hi);
              vec3 seen=mirrored.rgb*vec3(.82,.88,.92);
              color=mix(color,seen,strength);
            }
          }
        }
        // Warm shore reflections pulse across travelling wave faces at night.
        color+=vec3(.20,.12,.05)*envDark*crest*clamp((base.r-base.b+.14)*5.,0.,1.);
        gl_FragColor=vec4(mix(base.rgb,color,waves),1.);
      }`}),H=new T2.Mesh(new T2.PlaneGeometry(2,2),Y);H.frustumCulled=!1,N.add(H);let G,_;function P(){clearTimeout(G),cancelAnimationFrame(_)}function S(){if(document.hidden||!V.frame.value)return;if(V.seconds.value=performance.now()/1000,$.render(N,I),V.waves.value>0&&!D.matches)G=setTimeout(()=>{_=requestAnimationFrame(S)},40)}function z(A){return A.updateMatrixWorld(),K.setFromProjectionMatrix(M.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse)),B.some((q)=>K.intersectsBox(q))}function U(){if(P(),!document.hidden)Q()}return D.addEventListener("change",U),document.addEventListener("visibilitychange",U),{reach(A){return A.updateMatrixWorld(),W.set(0,1,0,0).applyMatrix4(A.matrixWorldInverse),2*I6*Math.abs(W.y)},eligible(A){return!D.matches&&!document.hidden&&z(A)},present(A,q,R){P(),V.frame.value=q.texture,V.crop.value.copy(q.crop),V.ceiling.value=q.ceiling??1;let k=q.texture.image;if(k?.width)V.texel.value.set(1/k.width,1/k.height);V.waves.value=R,V.toWorld.value.multiplyMatrices(A.matrixWorld,A.projectionMatrixInverse),W.set(0,1,0,0).applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix),V.upUV.value.set(W.x*0.5,W.y*0.5),S()},stop:P,release(){P(),V.frame.value=null}}}var A8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",_6={gate:A8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:A8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:A8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:A8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:A8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:A8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:A8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:A8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:A8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:A8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:A8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:A8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:A8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},A6=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function L6($="",X=""){for(let Q of[$,X])for(let[N,I]of A6)if(I.test(Q))return N;return"pin"}function f0($,X){return _6[L6($,X)]}function h0($,X,Q){let[N,I,K,M]=u0.bounds,B=360,D=X.getAzimuthalAngle(),V=X.getPolarAngle(),W=Math.sin(D),Y=Math.cos(D),H=Math.max(0.1,Math.cos(V)),G=Math.sin(V)/H,_=($.right-$.left)/($.top-$.bottom),P=_*Math.abs(Y)+Math.abs(W)/H,S=_*Math.abs(W)+Math.abs(Y)/H,z=Math.min((K-N-720)/P,(M-I-720)/S),U=Math.min(($.top-$.bottom)/$.zoom,z),A=X.target,q=(o,p,E)=>Math.max(p,Math.min(E,o));A.y=q(A.y,-10,100);let R=U*P/2,k=U*S/2,T=A.y*G*W,m=A.y*G*Y;A.x=q(A.x,Math.max(Q[0],N+360+R+T),Math.min(Q[2],K-360-R+T)),A.z=q(A.z,Math.max(Q[1],I+360+k+m),Math.min(Q[3],M-360-k+m));let r=U*0.65*G+500,t=Math.max(3600,r+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(t).add(A);let a=($.top-$.bottom)/U,y=t+r+400;if(Math.abs($.zoom-a)>0.0000000001||Math.abs($.far-y)>0.001)$.zoom=a,$.far=y,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as Q8 from"three";function p0($){let X=new Q8.OrthographicCamera,Q=new Q8.Matrix4,N=new Q8.Matrix4,I=new Q8.Vector2,K=new Q8.Vector4,M={texture:null,crop:K,drawn:!1,ceiling:1},B=new Map,D=null,V="",W=!1,Y=!1,H=[0,0,0,0],G=[],_=new Q8.Vector3;function P(z,U){let A=1/0,q=1/0,R=-1/0,k=-1/0;for(let T of G)for(let m=0;m<8;m++){_.set(m&1?T.max.x:T.min.x,m&2?T.max.y:T.min.y,m&4?T.max.z:T.min.z).applyMatrix4(N);let r=(_.x+1)/2*z,t=(_.y+1)/2*U;A=Math.min(A,r),q=Math.min(q,t),R=Math.max(R,r),k=Math.max(k,t)}return A=Math.max(H[0],Math.floor(A)-2),q=Math.max(H[1],Math.floor(q)-2),R=Math.min(H[2],Math.ceil(R)+2),k=Math.min(H[3],Math.ceil(k)+2),R>A&&k>q?[A,q,R-A,k-q]:null}function S(z){Q.copy(N).multiply(z.matrixWorld).multiply(z.projectionMatrixInverse);let U=Q.elements;K.set(U[0],U[5],(1+U[12]-U[0])/2,(1+U[13]-U[5])/2)}return{invalidate(){W=!1,G.length=0},damage(z){if(!W)return;for(let U of z)G.push(U.clone())},get scissored(){return H[2]-H[0]<(D?.width||0)||H[3]-H[1]<(D?.height||0)},release(){for(let z of B.values())z.dispose();B.clear(),D=null,V="",M.texture=null,W=!1},capture(z,U,A=1,q=4,R=0){if(z.updateMatrixWorld(),$.getDrawingBufferSize(I),A<1)I.set(Math.max(1,Math.round(I.x*A)),Math.max(1,Math.round(I.y*A)));q=Math.min(q,$.capabilities.maxSamples);let k=A+"/"+q;if(k!==V)V=k,W=!1,D=B.get(V)||null;M.drawn=!1;let T=0.87,m=Math.ceil(I.y*(1/T-1)/2),r=R?Math.ceil(I.y*0.75):0,t=(z.top-z.bottom)/z.zoom/I.y,a=R?Math.min(m+r,Math.max(m,Math.ceil(R/t))):0,y=I.x+2*Math.ceil(I.x*(1/T-1)/2),o=I.y+2*m+r;if(!D){D=new Q8.WebGLRenderTarget(y,o,{minFilter:Q8.LinearFilter,magFilter:Q8.LinearFilter,generateMipmaps:!1,samples:q}),B.set(V,D);for(let[I1,Q1]of B)if(B.size>2&&Q1!==D)Q1.dispose(),B.delete(I1)}else if(D.width!==y||D.height!==o)D.setSize(y,o),W=!1;if(W)S(z);if(W)K.z=Math.round(K.z*y)/y,K.w=Math.round(K.w*o)/o;let p=K.z*y,E=K.w*o,Z1=p+K.x*y,J1=Math.min(o,E+K.y*o+a),e=16,V1=!W||X.quaternion.angleTo(z.quaternion)>0.000001||Math.abs(K.x*y/I.x-1)>0.00001||Math.abs(K.y*o/I.y-1)>0.00001;if(V1||p<H[0]+(R&&H[0]>0?e:0)-0.001||E<H[1]-0.001||Z1>H[2]-(R&&H[2]<y?e:0)+0.001||J1>H[3]+0.001||E+K.y*o>H[3]+0.001){X.copy(z),X.left*=y/I.x,X.right*=y/I.x;let I1=z.top+z.bottom+r*(z.top-z.bottom)/I.y/z.zoom,Q1=(z.top-z.bottom)*(I.y+2*m+r)/I.y/2;X.top=I1/2+Q1,X.bottom=I1/2-Q1,X.updateProjectionMatrix(),X.updateMatrixWorld(),N.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse);let j1=(y-I.x)/2,z1=Y&&V1,F1=R?Math.min(o,2*m+I.y+a):o;if(z1)H.splice(0,4,Math.max(0,j1-(R?e:0)),m,Math.min(y,j1+I.x+(R?e:0)),R?F1:m+I.y);else H.splice(0,4,0,0,y,F1);let d1=$.getRenderTarget();D.scissor.set(H[0],H[1],H[2]-H[0],H[3]-H[1]),D.scissorTest=z1,$.setRenderTarget(D);try{U(X)}finally{D.scissorTest=!1,D.scissor.set(0,0,y,o),$.setRenderTarget(d1)}W=!0,M.drawn=!0,G.length=0,S(z),Y=!0}else if(G.length){let I1=P(y,o);if(G.length=0,I1){let Q1=$.getRenderTarget();D.scissor.set(...I1),D.scissorTest=!0,$.setRenderTarget(D);try{U(X)}finally{D.scissorTest=!1,D.scissor.set(0,0,y,o),$.setRenderTarget(Q1)}M.drawn=!0}Y=!1}else Y=!1;return M.texture=D.texture,M.ceiling=H[3]/o,M}}}import*as b2 from"three";import*as c0 from"three";var m0={"art/3d/campus-first.bin.gz":{revision:"fef7eb6003a85723",scale:0.06,sha:"3f1eba0f8886b699",source:"art/3d/catalog.json",triangles:29177},"art/3d/geography-first.webp":{revision:"196b61d0c6010a53",sha:"5616a4f74312468a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"728b6ab0cd5db4f4",sha:"aa4312e76a170ebc",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"333e2278e7405dc2",sha:"0cb1b29662bbbfe5",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"efbaf5ba8fd248d2",sha:"f39c41cf124ed50b",source:"art/tsinghua/terrain.dat"}};function e2($,X){let Q=globalThis.campusEarly,N=Q?.get($);if(N)return Q.delete($),N;return fetch($,X)}function i3($){let X=m0[$]?.revision;return X?$+"?v="+X:$}function B3($){let X=i3($);return globalThis.campusEarly?.has(X)?X:null}function O3(){let $;return{promise:new Promise((Q)=>{$=Q}),open:$}}var d0=O3(),l0=O3(),n0=O3(),C3=d0.promise,w8=l0.promise,P6=n0.promise;function o0(){l0.open()}var t8=w8.then(()=>n8()),i0=O3(),M3=i0.promise.then(()=>n8());function s0(){i0.open()}function r0(){d0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function a0(){n0.open()}var n8=()=>P6.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function F6($,X=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...X&&{imageOrientation:"flipY"}})}catch{}let Q=URL.createObjectURL($);try{let N=new Image;return N.src=Q,await N.decode(),N}finally{URL.revokeObjectURL(Q)}}async function i2($,{priority:X,cache:Q,flipY:N=!1}={}){let I={...X&&{priority:X},...Q&&{cache:Q}},K=await(X||Q?fetch($,I):e2($));if(!K.ok)throw Error($+" "+K.status);let M=await F6(await K.blob(),N),B=new c0.Texture(M);return B.flipY=N&&!(globalThis.ImageBitmap&&M instanceof ImageBitmap),B.needsUpdate=!0,B}import*as N8 from"three";function R3($,X,Q,N){let I=Q.reduce((_,P)=>_+P.position.length/3,0),K=Object.fromEntries(Object.entries(N).map(([_,P])=>[_,new Float32Array(I*P)])),M=Object.fromEntries(Object.entries(K).map(([_,P])=>[_,new N8.BufferAttribute(P,N[_])])),B=()=>{let _=new N8.BufferGeometry;for(let[P,S]of Object.entries(M))_.setAttribute(P,S);return _},D=[],V=K.position,W=new N8.Vector3,Y=0;for(let _ of Q){let P=_.position.length/3;for(let[A,q]of Object.entries(K))q.set(_[A],Y*N[A]);let S=B();S.setDrawRange(Y,P);let z=S.boundingBox=new N8.Box3;for(let A=Y;A<Y+P;A++)z.expandByPoint(W.fromArray(V,A*3));S.boundingSphere=z.getBoundingSphere(new N8.Sphere);let U=new N8.Mesh(S,X);$.add(U),D.push(U),Y+=P}let H=B();H.boundingBox=D.reduce((_,P)=>_.union(P.geometry.boundingBox),new N8.Box3),H.boundingSphere=H.boundingBox.getBoundingSphere(new N8.Sphere);let G=new N8.Mesh(H,X);return G.visible=!1,$.add(G),{setWide(_){if(G.visible===_)return;G.visible=_;for(let P of D)P.visible=!_}}}var s3=null;function t0($){s3=$}function x8($,X){if(!s3){X();return}let Q=!1,N=()=>{if(!Q)Q=!0,X()};s3($).then(N,N)}var y8=-1,q3=-0.5,e0=2.5;var $5="art/tsinghua/";async function A3($){return z2($5+$+".json",{options:{cache:"no-cache"},fetcher:e2})}async function J5(){await w8;let[$,X,Q]=await Promise.all([z2($5+"street-mesh.bin.gz",{read:"blob"}),A3("field-lines"),A3("oneway")]),N=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(N.length%7)throw Error("Incomplete regional pavement mesh");return{packed:N,lines:X,directions:Q}}function Z5($,X,Q,N){let I=new b2.Group,K=new Map,M=null,B=!1,D=()=>new b2.BufferGeometry().setAttribute("position",new b2.Float32BufferAttribute([],3)),V=new b2.Mesh(D(),new b2.MeshBasicMaterial({color:14737102,side:b2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1})),W=new b2.Mesh(D(),new b2.MeshBasicMaterial({color:16772013,side:b2.DoubleSide}));W.visible=!1,I.add(W),$.add(I,V),Promise.all([Q,n8()]).then(([H])=>Y(H)).catch((H)=>console.error("Regional streets",H));function Y({packed:H,lines:G,directions:_}){let P=new b2.ShaderMaterial({uniforms:X.thematic,side:b2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${o2}
      varying float kind;varying vec3 p;uniform bool waterMask;
      void main(){float near=groundNear();vec3 c=mix(vec3(.48,.49,.46),vec3(.42,.43,.41),near);
        // Paths and plazas: granite grey slabs (lit ≈ #A29E96), steps a shade darker.
        float px=max(length(dFdx(p.xz)),length(dFdy(p.xz)));
        if(kind==2.)c=near>0.?mix(vec3(.69,.66,.59),slabDetail(vec3(.595,.59,.57),p.xz,vec2(.60,.30),.012,px,.5),near):vec3(.69,.66,.59);
        if(kind==3.)c=mix(vec3(.62,.60,.54),vec3(.50,.49,.47),near);
        if(kind==4.)c=vec3(.45,.46,.44);if(kind==5.)c=vec3(.69,.68,.60);
        if(kind==6.)c=vec3(.89,.88,.81);if(kind==7.)c=vec3(.83,.75,.51);
        vec3 city=citySample(p);float inCampus=smoothstep(.05,.98,city.g);
        if(envPhysical>.5)c=mix(campusInk(city,true),c,inCampus);
        vec3 lit=sceneLight(c,p,vec3(0.,1.,0.),.42,.82,1.);
        // Streets leaving the campus fade into the city plane's own shading (cityGround).
        if(envPhysical>.5 && inCampus<1.)lit=mix(cityGround(city,p,vec3(0.,1.,0.),true),lit,inCampus);
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let U=0;U<H.length;U+=7){let A=H[U+6],q=Math.floor(H[U]/24000)+","+Math.floor(H[U+1]/24000);if(!K.has(q))K.set(q,{pos:[],kind:[]});let R=K.get(q);for(let k=0;k<3;k++){let T=H[U+k*2]/100,m=H[U+k*2+1]/100,r=A===1?0.19:A===2?0.11:A===3?0.13:0.23+(A-4)*0.035;R.pos.push(T,X.height(T,m)+r,m),R.kind.push(A)}}if(K.size)M=R3(I,P,[...K.values()].map((U)=>({position:U.pos,roadType:U.kind})),{position:3,roadType:1}),M.setWide(B),I.traverse((U)=>{if(U.isMesh)U.renderOrder=q3});let S=[];for(let U of G)for(let A=1;A<U.length;A++){let t=function(a,y){let o=q[0]+(R[0]-q[0])*a+T*y,p=q[1]+(R[1]-q[1])*a+m*y;return[o,X.height(o,p)+0.06,p]},q=U[A-1],R=U[A],k=Math.hypot(R[0]-q[0],R[1]-q[1]);if(k<0.01)continue;let T=(R[1]-q[1])*0.09/k,m=(q[0]-R[0])*0.09/k,r=Math.ceil(k/3);for(let a=0;a<r;a++){let y=a/r,o=(a+1)/r;for(let p of[t(y,-1),t(o,-1),t(o,1),t(y,-1),t(o,1),t(y,1)])S.push(...p)}}V.geometry.dispose(),V.geometry=new b2.BufferGeometry,V.geometry.setAttribute("position",new b2.Float32BufferAttribute(S,3));let z=[];for(let[U,A,q,R]of _)for(let[k,T]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let m=U+k*q-T*R,r=A+k*R+T*q;z.push(m,X.height(m,r)+0.53,r)}W.geometry.dispose(),W.geometry=new b2.BufferGeometry,W.geometry.setAttribute("position",new b2.Float32BufferAttribute(z,3)),N()}return{roads:I,sports:V,guide:W,setWide(H){B=H,M?.setWide(H)}}}import*as y1 from"three";function O6($,X,Q,N,I){let K=document.createElement("canvas");K.width=K.height=$*2;let M=K.getContext("2d");if(!M)return"none";M.scale(2,2),M.lineCap="round";let B=Q==="rain"||Q==="mixed"||Q==="hail",D=B?X?14800:10500:X?22500:16500,V=Math.round($*$*N/D),W=Math.ceil(Math.sqrt(V)),Y=Math.ceil(V/W);for(let H=0;H<V;H++){let G=(H%W+0.09+Math.random()*0.82)*$/W,_=(Math.floor(H/W)+0.12+Math.random()*0.7)*$/Y,P=0.65+Math.random()*0.35;if(M.globalAlpha=P,M.beginPath(),Q==="rain"||B&&H%3!==0){let S=(X?10:6)*P;M.moveTo(G,_),M.lineTo(G+S*0.16,_+S),M.lineWidth=X?1.1:0.9,M.strokeStyle=X?"#eaf3f986":I?"#bdd6e85c":"#cbdce672",M.stroke()}else M.arc(G,_,(Q==="grains"||Q==="hail"?1.1:X?1.9:1.25)*P,0,2*Math.PI),M.fillStyle=X?"#fffef0ec":"#dfecf5bb",M.fill()}return"url("+K.toDataURL()+")"}function X5($,X){let Q=$.querySelector(".sky-wash"),N=matchMedia("(prefers-reduced-motion: reduce)"),I=new Map,K="clear",M=!1,B=!1,D=!0;function V(){let{particles:W,rain:Y,snow:H}=e8[K],G=D&&!M&&!document.hidden&&!N.matches&&W&&$.isConnected;if(G){let _=K+(B?"-night":"");if(X.dataset.tile!==_){if(!I.has(_))I.set(_,[331,463].map((z,U)=>O6(z,U===1,W,(W==="rain"?0.75:0.45)+3.6*Math.max(Y*Y,H*H),B)));let[P,S]=I.get(_);X.style.setProperty("--far-particles",P),X.style.setProperty("--near-particles",S),X.dataset.tile=_,X.dataset.weather=["rain","hail"].includes(W)?"rain":"snow",X.dataset.heavy=String(H>0.8)}}X.hidden=!G}return document.addEventListener("visibilitychange",V),N.addEventListener("change",V),{update(W,Y,H,G){K=W,B=Y<0.35,D=G,Q.hidden=!G;let _=e8[W],P=_.cloud>0.3||_.haze>0.7||_.snow>0.15||_.rain>0.25,S=(q,R,k)=>{return q=Math.min(1,Math.max(0,(q-R)/(k-R))),q*q*(3-2*q)},z=1-S(H,4,16),U=1-S(H,-4,0.5),A=1-S(H,-9,-4);Q.dataset.tone=P&&!B?_.snow>0.15?"snow":_.haze>0.7?"fog":_.rain>0.25?"rain":"cloud":"sky";for(let[q,R]of[["--golden",z],["--blue",U],["--night",P?1:A]])Q.style.setProperty(q,R.toFixed(3));V()},suspend(){M=!0,V()},resume(){M=!1,V()}}}var U2=y1.MathUtils.smoothstep,C6={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},R6=new y1.Vector3;function Q5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let X=Date.parse($+"T12:00:00Z");return Number.isFinite(X)&&new Date(X).toISOString().slice(0,10)===$}function K5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var J3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function q6($){let X=o3($),{alt:Q}=$,N=1+0.6*(1-U2(Q,2,12))*(1-U2(-Q,1.5,7));if(N>1){for(let H of["sky","ground"])X[H]=X[H].map((G)=>G*N);X.beam=X.beam.map((H)=>H*(1+(N-1)*0.5))}let I=U2(Q,3,14);if(I<=0)return Y5(X,$);let K=o3({...$,alt:Math.max(Q,55),daylight:1}),M=J3(X.beam),B=J3(K.beam);if(M>0.0001&&B>0.0001)X.beam=X.beam.map((H,G)=>H+(K.beam[G]*M/B-H)*0.85*I);let D=(H)=>J3(H.beam)*Math.max(0,Math.sin(Q*Math.PI/180))+J3(H.sky),V=Math.max(0,Math.sin(55*Math.PI/180)),W=J3(K.beam)*V+J3(K.sky),Y=1+(Math.min(1.25,Math.max(1,Math.sqrt(W/Math.max(0.05,D(X)))))-1)*I;for(let H of["beam","sky","ground"])X[H]=X[H].map((G)=>G*Y);return Y5(X,$)}var H3=($,X,Q)=>$.map((N,I)=>N+(X[I]-N)*Q);function Y5($,{alt:X,cloud:Q,rain:N,snow:I,haze:K}){let M=Math.max(0,1-Q*1.6)*Math.max(0,1-N*2)*Math.max(0,1-I*2)*(1-0.5*K),B=U2(X,-8,-3.5)*(1-U2(X,9,22))*M;if(B<=0)return $;let D=Math.min(1,Math.max(0,(X-0.5)/14)),V=[1,0.56+0.35*D,0.27+0.5*D**1.3],W=J3(V),Y=(1+0.32*U2(X,0,8))*U2(X,-1,3)*(1-Q*0.94),H=V.map((P)=>P/W*Y),G=H3(H3([0.32,0.42,0.64],[0.44,0.46,0.55],U2(X,-2.5,0.5)),[0.36,0.41,0.52],U2(X,1,6)),_=G.map((P,S)=>P*[0.66,0.63,0.55][S]+H[S]*0.2*[1,0.93,0.8][S]);return{beam:H3($.beam,H,B),sky:H3($.sky,G,B),ground:H3($.ground,_,B)}}function T6({alt:$,cloud:X,rain:Q,snow:N,haze:I}){let K=Math.max(0,1-X*1.6)*Math.max(0,1-Q*2)*Math.max(0,1-N*2),M=U2($,-3.5,0.5)*(1-U2($,7,18))*K*(1+0.6*I);return H3([1,0.55,0.3],[1,0.78,0.52],U2($,-2,10)).map((B)=>B*M*(0.1+0.06*(1-U2($,2,9))))}function M5($,X,Q,N,I,K,M,B,D){let V=X5(B("view"),B("precipitation")),W=L3(),Y=W.date,H=W.minutes,G="clear",_=!0,P=!0,S=!0,z=null,U,A=null,q=0,R=!0,k=0,T=null,m=!1,r="campus-weather-beijing-v2";try{let $1=JSON.parse(localStorage.getItem(r));if($1)T=a3($1)}catch{}let t=39.992,a=116.304,y="",o,p,E="",Z1=-1,J1=new y1.Color,e=new y1.Color(2898514),V1=new y1.Color(15197654),I1=new y1.Color(11197178),Q1=new y1.Color(14411241),j1=new y1.Color(13547952),z1=new y1.Color(14861988),F1=new y1.Color(4874902),d1=new y1.Color,u1=()=>Math.min(P2().shadowSize,X.capabilities.maxTextureSize),o1=u1(),i1=new y1.WebGLRenderTarget(o1,o1,{minFilter:y1.NearestFilter,magFilter:y1.NearestFilter,generateMipmaps:!1}),A1=new y1.OrthographicCamera;A1.layers.set(2);let J=new y1.MeshDepthMaterial({depthPacking:y1.RGBADepthPacking,side:y1.DoubleSide}),F=x0(X,U1,J);s2(()=>{S=!0,K()});let v=new y1.Color(16777215),O=new y1.Vector3(760,0,-900),b=new y1.DataTexture(new Uint8Array([255,255,255,255]),1,1);b.needsUpdate=!0;let c=B("view").querySelector(".sky-wash"),w,s=[],G1=[],H1=0,T1=1,P1=!1,w1="",j,d=new y1.Vector3;for(let $1 of[N.bounds[0],N.bounds[2]])for(let D1 of[N.bounds[1],N.bounds[3]])for(let l1 of[-20,150])s.push(new y1.Vector3($1,l1,D1));U1.envShadow.value=i1.texture,U1.envMapSize.value=o1,U1.envShadowNear.value=b;let g=new y1.OrthographicCamera;g.layers.set(2);let f=()=>P2().shadowSize>=2048?Math.min(P2().shadowSize,X.capabilities.maxTextureSize):0,x=null,X1="",K1=0,_1=!1,k1=[];if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({near:X1,region:w1,texel:U1.envShadowTexel.value,fade:U1.envNearInfo.value.w});let E1=new y1.Vector3,h=new y1.Vector3,Y1=new y1.Vector3,O1=new y1.Vector3;s2(()=>{let $1=f();if(x&&x.width!==$1)x.dispose(),x=null,X1="",U1.envNearInfo.value.z=0,U1.envShadowNear.value=b,K();let D1=u1();if(D1===i1.width)return;i1.setSize(D1,D1),U1.envMapSize.value=D1,S=!0,K()});let L1=null;function g1(){L1??=w8.then(()=>i2("art/environment/lamps.webp")).then(($1)=>{$1.format=y1.RedFormat,U1.envLampMap.value=$1,K()},($1)=>{L1=null,console.warn("Lamp map",$1)})}let[D2,s1,r1,I2]=N.bounds;U1.envLampBounds.value.set(D2,s1,r1-D2,I2-s1);let b1=new y1.BufferGeometry;b1.setAttribute("position",new y1.Float32BufferAttribute(N.lamps.flatMap(([$1,D1])=>[$1,I($1,D1)+5.2,D1]),3));let k2=new y1.Points(b1,new y1.ShaderMaterial({uniforms:U1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.5+projectionMatrix[1][1]*220.,2.5,9.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.72,.44),vec3(1.,.94,.79),core),envDark*(1.-.72*smoothstep(350.,1800.,envSpan))*(.70*core+.26*glow));}"}));$.add(k2);function B2(){p=r3(Y,H,t,a);let $1=Y+" "+t.toFixed(3)+" "+a.toFixed(3);if($1!==y)y=$1,o=B5(Y,t,a),B("env-transit").textContent="太阳正午 "+$3(o[2])+"　高度 "+r3(Y,o[2],t,a).apparent.toFixed(1)+"°";let D1=p.apparent,l1=U2(D1,-8,5),n1=1-U2(D1,1,29),Q2=e8[G],t1=A??Q2.cloud,H2=Q2.rain,a1=Q2.snow,S2=Q2.haze;if(z){let L=U2(performance.now()-z.start,0,6000);if(t1=y1.MathUtils.lerp(z.from.x,t1,L),H2=y1.MathUtils.lerp(z.from.y,H2,L),a1=y1.MathUtils.lerp(z.from.z,a1,L),S2=y1.MathUtils.lerp(z.from.w,S2,L),clearTimeout(U),L<1&&D()&&!document.hidden)U=setTimeout(B2,450);else z=null}if(R&&Number.isFinite(T?.bearing)&&Number.isFinite(T.wind)){let L=T.bearing*Math.PI/180;U1.envWind.value.set(-Math.sin(L),Math.cos(L),T.wind)}else U1.envWind.value.set(0.86,0.51,2.5);let h2=U2(D1,4,35),Y8=(Date.parse(Y+"T12:00Z")-Date.parse(Y.slice(0,4)+"-01-01T12:00Z"))/86400000+1,P8=Y8>=355||Y8<=46;U1.envIce.value=Number(P8||!R&&G==="heavySnow");let R8=q6({alt:D1,cloud:t1,rain:H2,snow:a1,haze:S2,day:Y8,twilight:l1,daylight:h2});U1.envSun.value.fromArray(p.direction),U1.envBeam.value.fromArray(R8.beam),U1.envSky.value.fromArray(R8.sky),U1.envGround.value.fromArray(R8.ground),U1.envGlow.value.fromArray(T6({alt:D1,cloud:t1,rain:H2,snow:a1,haze:S2}));let j2=U2(D1,-6,-1.5)*(1-U2(D1,2,9))*(1-t1*0.82)*(1-S2*0.6);if(U1.envSky.value.x+=0.045*j2,U1.envSky.value.y+=0.012*j2,U1.envDark.value=1-U2(D1,-6,-0.5),U1.envDark.value>0.01)g1();let U8=1-U2(D1,-9,-2);if(U8>0)for(let[L,u]of[["envSky",[0.6,0.62,0.66]],["envGround",[0.58,0.58,0.6]]])U1[L].value.set(...U1[L].value.toArray().map((n,B1)=>n*(1-(1-u[B1])*U8)));V.update(G,l1,D1,P),B("view").parentElement.classList.toggle("night-ui",P&&D1<-1.5),U1.envWeather.value.set(t1,H2,a1,S2);let y2=(Date.parse(Y+"T12:00Z")-Date.parse(Y.slice(0,4)+"-01-01T12:00Z"))/86400000+1,V8=U2(y2,68,114)*(1-U2(y2,285,325)),u8=U2(y2,64,90)*(1-U2(y2,99,135)),s8=U2(y2,245,295)*(1-U2(y2,306,331));U1.envPhenology.value.set(V8,u8,s8,1-V8),Q.season(V8,y2),J1.copy(e).lerp(I1,l1).lerp(j1,j2*0.53).lerp(Q1,t1*0.8*l1);let q8=Math.max(0,1-t1*1.6)*Math.max(0,1-H2*2)*Math.max(0,1-a1*2)*(1-0.5*S2);if(q8>0)d1.copy(e).lerp(F1,U2(D1,-9,-4)).lerp(z1,U2(D1,-4,0.5)).lerp(I1,U2(D1,8,22)).lerp(Q1,t1*0.8*l1),J1.lerp(d1,q8);$.background=P?J1:V1,U1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),k2.visible=P&&U1.envDark.value>0.04,B("env-date-value").textContent=Y,B("env-time-value").textContent=$3(H),B("env-date").value=Y,B("env-time").value=$3(H),B("env-slider").value=H,B("env-weather").value=R?"auto":G;for(let L of document.querySelectorAll("#env-weather-chips button"))L.setAttribute("aria-pressed",String(L.dataset.value===(R?"auto":G)));B("env-slider").style.setProperty("--progress",H/1439*100+"%"),B("env-live").setAttribute("aria-pressed",String(_)),B("env-sun").textContent="太阳高度 "+p.apparent.toFixed(1)+"°　方位 "+p.azimuth.toFixed(1)+"°",B("env-events").textContent="日出 "+$3(o[0])+"　日落 "+$3(o[1]),B("env-shadow-length").textContent=D1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(D1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let I8=P?Math.min(1,0.6+0.4*l1):1;if(Z1!==I8)Z1=I8,$.traverse((L)=>{if(L.material?.isMeshBasicMaterial)L.material.userData.dayColor??=L.material.color.clone(),L.material.color.copy(L.material.userData.dayColor).multiplyScalar(I8**2)});let r8=[Y,H,Math.round(a*10),Math.round(t*10),V8,P].join("/");S=S||r8!==E,E=r8,K()}function O2(){let $1=P&&p.apparent>0;U1.envShadowOn.value=$1?1:0;let D1=P&&P2().ambientOcclusion&&G1.length>0&&H1<=1280;if(U1.envAO.value=D1&&P1?T1:0,$1&&Q.version!==K1)if(K1=Q.version,U1.envNearInfo.value.z>0)X1="";else _1=!0;if((S||_1)&&($1||D1)){let l1=S;if(S=!1,_1=!1,D1&&l1)F.render($,G1,1024),P1=!0,U1.envAO.value=T1;if($1)x2(),X1=""}if($1)d2();else U1.envNearInfo.value.z=0}function _2($1,D1){let{background:l1,overrideMaterial:n1}=$,Q2=X.getRenderTarget();$.background=v,$.overrideMaterial=J;let t1=Q.group;if(t1)t1.visible=!1;if(X.setRenderTarget($1),X.render($,D1),t1)t1.visible=!0;$.overrideMaterial=n1;let H2=U1.envShadow.value,a1=U1.envShadowNear.value;U1.envShadow.value=b,U1.envShadowNear.value=b,Q.renderShadow?.(X,$,D1),U1.envShadow.value=H2,U1.envShadowNear.value=a1,X.setRenderTarget(Q2),$.background=l1}function d2(){let $1=f(),D1=1/0,l1=-1/0,n1=1/0,Q2=-1/0;for(let P8 of k1)E1.copy(P8).applyMatrix4(A1.matrixWorldInverse),D1=Math.min(D1,E1.x),l1=Math.max(l1,E1.x),n1=Math.min(n1,E1.y),Q2=Math.max(Q2,E1.y);let t1=k1.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(l1-D1,Q2-n1)))):1/0,H2=$1>0?t1/$1/U1.envShadowTexel.value:1;if(H2>=0.75){U1.envNearInfo.value.z=0;return}U1.envNearInfo.value.w=U2(Math.log(0.75/H2),0,Math.log(1.875));let a1=t1/8,S2=Math.round((D1+l1)/2/a1)*a1,h2=Math.round((n1+Q2)/2/a1)*a1,Y8=t1+"/"+S2+"/"+h2;if(Y8!==X1||!x){if(!x)x=new y1.WebGLRenderTarget($1,$1,{minFilter:y1.NearestFilter,magFilter:y1.NearestFilter,generateMipmaps:!1});X1=Y8,g.position.copy(A1.position),g.quaternion.copy(A1.quaternion),g.updateMatrixWorld(),Object.assign(g,{left:S2-t1/2,right:S2+t1/2,bottom:h2-t1/2,top:h2+t1/2,near:A1.near,far:A1.far}),g.updateProjectionMatrix(),U1.envNearMatrix.value.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),U1.envShadowNear.value=b,U1.envNearInfo.value.z=0,_2(x,g),U1.envShadowNear.value=x.texture,U1.envNearInfo.value.x=$1}U1.envNearInfo.value.z=1}function x2(){d.copy(U1.envSun.value),A1.position.copy(O).addScaledVector(U1.envSun.value,6200),A1.lookAt(O),A1.updateMatrixWorld();let $1=new y1.Box3().setFromPoints((G1.length?G1:s).map((Q2)=>Q2.clone().applyMatrix4(A1.matrixWorldInverse))),D1=Math.max($1.max.x-$1.min.x,$1.max.y-$1.min.y,1)*1.01/i1.width+4/i1.width,l1=Math.floor(($1.min.x-2)/D1)*D1,n1=Math.floor(($1.min.y-2)/D1)*D1;Object.assign(A1,{left:l1,right:l1+D1*i1.width,bottom:n1,top:n1+D1*i1.height,near:Math.max(0.1,-$1.max.z-5),far:-$1.min.z+5}),A1.updateProjectionMatrix(),U1.envShadowMatrix.value.multiplyMatrices(A1.projectionMatrix,A1.matrixWorldInverse),U1.envShadowTexel.value=(A1.right-A1.left)/i1.width,_2(i1,A1)}function $8(){clearTimeout(U),z=null,q++,m=!1,A=null,B("env-report").replaceChildren(),B("weather-details").hidden=!0}function M2(){_=!1,B2(),M()}B("env-date").onchange=($1)=>{if(Q5($1.target.value))Y=$1.target.value;M2()},B("env-time").onchange=($1)=>{let D1=K5($1.target.value);if(D1!==null)H=D1;M2()},B("env-slider").oninput=($1)=>{H=Number($1.target.value),M2()},B("env-weather").onchange=($1)=>{if($8(),R=$1.target.value==="auto",R)k=0,J8();else G=$1.target.value;B2(),M()},B("env-presets").onchange=($1)=>{if($1.target.value)Y=Y.slice(0,4)+"-"+C6[$1.target.value],$1.target.value="",M2()},B("env-live").onclick=()=>{if(_=!_,_)({date:Y,minutes:H}=L3());B2(),M()},B("env-noon").onclick=()=>{H=o[2],M2()},B("env-night").onclick=()=>{H=1260,M2()};function e1($1=""){let D1=B("env-report");if(!T){D1.textContent=$1;return}G=T.key,A=T.cloud,B("weather-readings").replaceChildren(...T.measurements.flatMap(([Q2,t1,H2])=>{let a1=document.createElement("dt"),S2=document.createElement("dd");return a1.textContent=Q2,S2.textContent=t1+H2,[a1,S2]})),B("weather-details").hidden=!1;let n1=document.createElement("a");n1.href="https://open-meteo.com/en/docs",n1.target="_blank",n1.rel="noreferrer",n1.textContent="Open-Meteo",D1.replaceChildren(n1," · 校园网格 "+T.time.replace("T"," ")+" · "+T.label+" · "+T.temperature+" °C"+($1?" · "+$1:""))}async function J8(){if(!R||!D()||document.hidden||m||Date.now()<k)return;m=!0;let $1=++q;e1(T?"更新中":"正在读取校园网格天气…");try{let D1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),l1=await fetch("https://api.open-meteo.com/v1/forecast?"+D1,{signal:AbortSignal.timeout(9000)});if(!l1.ok)throw Error("weather");let{current:n1}=await l1.json();if($1!==q)return;let Q2=a3(n1);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(Q2.key!==G||Math.abs(Q2.cloud-(A??e8[G].cloud))>0.03))z={from:U1.envWeather.value.clone(),start:performance.now()};T=Q2;try{localStorage.setItem(r,JSON.stringify(n1))}catch{}k=Date.now()+900000,e1(),B2()}catch{if($1!==q)return;k=Date.now()+120000,e1(T?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if($1===q)m=!1}}B("env-grid").onclick=()=>{$8(),R=!0,k=0,J8(),B2(),M()};let v2=B("env-button"),r2=B("env-panel");function X2($1){S3(r2,v2,$1)}v2.onclick=()=>X2(v2.getAttribute("aria-expanded")!=="true"),v2.addEventListener("keydown",($1)=>{if($1.key==="Escape")X2(!1)}),B("view").parentElement.addEventListener("pointerdown",($1)=>{if(!r2.hidden&&!r2.contains($1.target)&&!v2.contains($1.target)&&!(T3()&&$1.target.closest("#orbit-canvas,#pins"))&&!$1.target.closest(".zoom,.orientation"))X2(!1)}),r2.addEventListener("keydown",($1)=>{if($1.key==="Escape")X2(!1),v2.focus()});let w2=()=>{if(!D()||document.hidden)return;if(J8(),!_)return;let $1=L3();if($1.date!==Y||$1.minutes!==H)({date:Y,minutes:H}=$1),B2()};return setInterval(w2,1e4),document.addEventListener("visibilitychange",w2),B2(),{renderShadow:O2,suspend(){V.suspend(),clearTimeout(U),z=null},resume(){V.resume()},invalidate(){S=!0,Z1=-1,B2()},focus($1,D1){if(c.dataset.tone==="sky"&&p.apparent<16&&p.apparent>-9){let j2=Math.atan2(D1.position.x-$1.x,D1.position.z-$1.z),U8=Math.cos(j2)*U1.envSun.value.x-Math.sin(j2)*U1.envSun.value.z,y2=Math.round(50+U8*64);if(y2!==w)w=y2,c.style.setProperty("--sun-side",y2+"%")}let l1=(D1.right-D1.left)/D1.zoom,n1=(D1.top-D1.bottom)/D1.zoom;if(U1.envSpan.value=n1,k1.length=0,D1.matrixWorld.extractBasis(h,Y1,O1),O1.negate(),O1.y<-0.05)for(let j2 of[D1.left,D1.right])for(let U8 of[D1.top,D1.bottom])for(let y2 of[-4,30]){let V8=E1.copy(D1.position).addScaledVector(h,j2/D1.zoom).addScaledVector(Y1,U8/D1.zoom);k1.push(V8.clone().addScaledVector(O1,($1.y+y2-V8.y)/O1.y))}let Q2=1/Math.max(0.33,(D1.position.y-$1.y)/D1.position.distanceTo($1)),t1=Math.max(l1,n1*Q2)+Math.min(1100,150/Math.max(0.07,U1.envSun.value.y)),H2=[320,640,1280,2560].find((j2)=>j2>=t1),a1=Math.min(1,Math.max(0,Math.log(t1/400)/Math.log(3.2)));T1=1-a1*a1*(3-2*a1);let S2=H2?Math.round($1.x/(H2*0.75))*H2*0.75:0,h2=H2?Math.round($1.z/(H2*0.75))*H2*0.75:0,Y8=[H2,S2,h2].join("/");if(Y8!==w1){if(w1=Y8,S=!0,P1=!1,G1.length=0,H1=H2||0,H2)for(let j2 of[-H2,H2])for(let U8 of[-H2,H2])for(let y2 of[-20,150])G1.push(new y1.Vector3(S2+j2,y2,h2+U8))}U1.envFocus.value.copy($1),U1.envEye.value.copy(R6.subVectors($1,D1.position).normalize());let P8=39.992-$1.z/111034.48,R8=116.304+$1.x/85403.82;if(Math.max(Math.abs(P8-t),Math.abs(R8-a))>=0.0001)t=P8,a=R8,B2(),clearTimeout(j),j=setTimeout(()=>{if(P&&p.apparent>0&&d.angleTo(U1.envSun.value)>0.0004)S=!0,K()},180)},physical($1){P=$1,U1.envPhysical.value=Number($1),S=!0,B2()},write($1){if(!_)$1.set("date",Y),$1.set("time",$3(H));if(!R)$1.set("weather",G);if(!R&&A!==null)$1.set("cloud",A)},restore($1){let D1=R;$8();let l1=Number($1.get("cloud"));if($1.has("cloud")&&Number.isFinite(l1)&&l1>=0&&l1<=1)A=l1;let n1=K5($1.get("time")),Q2=Q5($1.get("date"))?$1.get("date"):null;if(_=n1===null&&!Q2,{date:Y,minutes:H}=L3(),Q2)Y=Q2;if(n1!==null)H=n1;if(R=!Object.hasOwn(e8,$1.get("weather")),G=R?T?.key||"clear":$1.get("weather"),R){if(A=T?.cloud??null,!D1)k=0;e1(T?"":Date.now()<k?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),J8()}B2()}}}import*as c1 from"three";import*as t3 from"three";var H5=new Map;function j3($){let X=H5.get($);if(!X||X.retryAt&&Date.now()>=X.retryAt)X={retryAt:0},X.promise=i2("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((Q)=>{return Q.anisotropy=8,Q}).catch((Q)=>{throw X.retryAt=Date.now()+30000,Q}),H5.set($,X);return X.promise}var e3={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function N5(){U1.envTier.value=P2().surfaceDetail?N3.indexOf(u2.tier):0}N5();s2(N5);function V5($=P2()){let X=$.textureSize>=1024;return{albedo:X?"materials-1k":"materials-preview",normal:X?"materials-normal-1k":null}}var S6=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],j6=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],W5={materialInfo:{value:S6.map(($)=>new t3.Vector4(...$))},materialMean:{value:j6.map(($)=>new t3.Vector4(...$))}},G5=`
uniform sampler2D palette,paletteNormal;uniform float paletteDetail;
uniform vec4 materialInfo[16],materialMean[16];
struct MaterialSample{vec3 albedo;vec3 normal;float rough;float f0;float detail;};
// Callers lower this where another source (the overview facade atlas) already draws the detail.
float materialDamp=1.;
// Planar projection per dominant axis with a tangent frame. Roof tile rows run down the
// fall line of each pitch; detail fades with the pixel footprint so far views stay calm.
MaterialSample sampleMaterial(float sw,vec3 world,vec3 n,vec3 base){
  int i=int(sw);vec4 info=materialInfo[i],meanInfo=materialMean[i];
  // Low tier: voxel colour and the material's roughness only — no projection, no fetches.
  if(envTier<.5){MaterialSample q;q.albedo=base;q.normal=n;q.rough=info.y;q.f0=info.z;q.detail=0.;return q;}
  vec3 a=abs(n);
  vec2 uv;vec3 tangent,bitangent;
  if(a.y>max(a.x,a.z)){
    uv=world.xz;tangent=vec3(1.,0.,0.);bitangent=vec3(0.,0.,1.);
    if(sw>=4. && sw<=6.){
      float down=n.z;
      if(a.x>a.z){uv=vec2(world.z,world.x);tangent=vec3(0.,0.,1.);bitangent=vec3(1.,0.,0.);down=n.x;}
      if(down<0.){uv.y=-uv.y;bitangent=-bitangent;}
    }
  }else if(a.x>a.z){uv=vec2(world.z,-world.y);tangent=vec3(0.,0.,1.);bitangent=vec3(0.,-1.,0.);}
  else{uv=vec2(world.x,-world.y);tangent=vec3(1.,0.,0.);bitangent=vec3(0.,-1.,0.);}
  vec2 coords=uv/info.x;
  vec2 tile=vec2(mod(sw,4.),3.-floor(sw/4.));
  vec2 atlasUV=(tile+.004+.992*fract(coords))*.25;
  vec2 dx=dFdx(coords)*.248,dy=dFdy(coords)*.248;
  float footprint=max(length(dFdx(uv)),length(dFdy(uv)));
  // Atlas detail stops once a metre spans fewer than ~3 px; the fetches are skipped beyond it.
  float detail=(1.-smoothstep(.07,.36,footprint))*materialDamp;
  // Courses narrower than ~3 px read as moiré stripes: soften the pattern toward its mean.
  float fine=1.-.7*smoothstep(meanInfo.w*.35,meanInfo.w*.8,footprint);
  // Relief needs its finest feature (tile rib, brick course) ≥ 4 px: normal-map ribs between
  // 2 and 4 px wide alias into bright moiré lines under the sun's specular lobe.
  float relief=(1.-smoothstep(meanInfo.w*.25,meanInfo.w*.5,footprint))*materialDamp;
  MaterialSample m;
  m.normal=n;m.rough=info.y;m.f0=info.z;m.detail=detail;
  // Far surfaces keep the voxel colour exactly; skip both atlas fetches.
  if(detail<=0.){m.albedo=base;return m;}
  vec3 tex=textureGrad(palette,atlasUV,dx,dy).rgb;
  vec3 mean=meanInfo.rgb;
  vec3 scaled=base*tex/mean;
  float luma=dot(base,vec3(.3,.59,.11))/dot(mean,vec3(.3,.59,.11));
  m.albedo=mix(base,mix(scaled,tex*luma,info.w),detail*.62*fine);
  // paletteDetail: 0 until the normal atlas arrives, then fades to 1 (orbit-scene.js fadeIn).
  if(paletteDetail>0. && relief>.01){
    vec3 bump=textureGrad(paletteNormal,atlasUV,dx,dy).rgb;
    vec2 slope=(bump.xy*2.-1.)*relief*paletteDetail;
    m.normal=normalize(n+tangent*slope.x-bitangent*slope.y);
    m.rough=mix(m.rough,bump.z,detail*paletteDetail);
  }
  return m;
}
`;import*as f1 from"three";async function $0($="art/3d/"){let X=(J,F)=>z2($+J,{read:F,fetcher:e2}),Q=new f1.TextureLoader,N=["geography","sinolc"].map((J)=>B3($+J+"-first.webp")||$+J+".webp"),I=(J)=>L8((F)=>i2(J,F?{cache:"reload"}:void 0)),K=$==="art/tsinghua/",[M,B,D,V,W,Y,H,G]=await Promise.all([X("geography.json","json"),z2(i3($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:e2}),...N.map(I),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((J)=>I($+J)),K?I($+"ground-extent.png"):null]),_=new f1.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(_.needsUpdate=!0,G)G.format=f1.RedFormat,G.flipY=!1,G.generateMipmaps=!1,G.minFilter=f1.LinearFilter,G.magFilter=f1.LinearFilter,G.needsUpdate=!0;let P=()=>{},S=new Set;function z(J,F,v=!1){if(S.has(J))return;S.add(J),Q.load($+F,(O)=>{if(O.flipY=!1,O.generateMipmaps=!1,O.minFilter=f1.NearestFilter,O.magFilter=f1.NearestFilter,v)O.format=f1.RedFormat;O.needsUpdate=!0,E[J].value=O,P()},void 0,()=>S.delete(J))}let U=new Int16Array(B);if(U.length!==M.cols*M.rows)throw Error("Terrain dimensions");for(let J=1;J<M.cols;J++)U[J]+=U[J-1];for(let J=1,F=M.cols;J<M.rows;J++)for(let v=0;v<M.cols;v++,F++)U[F]+=U[F-M.cols]+(v?U[F-1]-U[F-M.cols-1]:0);let[A,q,R,k]=M.bounds,T=M.step;function m(J,F){let v=f1.MathUtils.clamp((J-A)/T,0,M.cols-1.00001),O=f1.MathUtils.clamp((F-q)/T,0,M.rows-1.00001),b=Math.floor(v),c=Math.floor(O),w=c*M.cols+b,s=v-b,G1=O-c;if(s+G1<=1)return(U[w]+(U[w+1]-U[w])*s+(U[w+M.cols]-U[w])*G1)/100;let H1=w+M.cols+1;return(U[H1]+(U[H1-1]-U[H1])*(1-s)+(U[H1-M.cols]-U[H1])*(1-G1))/100}let r=new Float32Array(U.length*3);for(let J=0;J<M.rows;J++)for(let F=0;F<M.cols;F++){let v=J*M.cols+F;r[3*v]=A+T*F,r[3*v+1]=U[v]/100,r[3*v+2]=q+T*J}let t=new f1.BufferAttribute(r,3),a=new Int16Array(U.length*3);for(let J=0;J<M.rows;J++)for(let F=0;F<M.cols;F++){let v=J*M.cols+F,O=F>0?v-1:v,b=F<M.cols-1?v+1:v,c=J>0?v-M.cols:v,w=J<M.rows-1?v+M.cols:v,s=(U[O]-U[b])/(100*T*(b-O||1)),G1=(U[c]-U[w])/(100*T*((w-c)/M.cols||1)),H1=Math.hypot(s,1,G1);a[3*v]=Math.round(s/H1*32767),a[3*v+1]=Math.round(32767/H1),a[3*v+2]=Math.round(G1/H1*32767)}let y=new f1.BufferAttribute(a,3,!0);for(let J of[V,W,Y,H])J.format=f1.RedFormat;for(let J of[D,V,W,Y,H])J.flipY=!1,J.generateMipmaps=!1,J.minFilter=f1.NearestFilter,J.magFilter=f1.NearestFilter,J.needsUpdate=!0;if(N.some((J)=>J.includes("-first.webp")))t8.then(()=>Promise.all(["geography","sinolc"].map((J)=>I($+J+".webp")))).then(([J,F])=>{F.format=f1.RedFormat;for(let v of[J,F])v.flipY=!1,v.generateMipmaps=!1,v.minFilter=f1.NearestFilter,v.magFilter=f1.NearestFilter,v.needsUpdate=!0;E.cover.value.dispose(),E.sino.value.dispose(),E.cover.value=J,E.sino.value=F,P()},(J)=>console.warn("Full class rasters",$,J));let o=!1,p=!1,E={...U1,lawnField:{value:_},lawnReady:{value:0},sportCover:{value:H},sportGrain:{value:_},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:_},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new f1.Vector3(1,1,1))},sceneClass:{value:Y},sino:{value:V},evidence:{value:W},compareWater:{value:!1},satellite:{value:_},baseline:{value:0},outlines:{value:!0},cover:{value:D},chm:{value:_},bounds:{value:new f1.Vector4(A,q,R-A,k-q)},base:{value:M.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:G||_}},Z1=$==="art/tsinghua/"?{REGIONAL:1}:{},J1=new f1.ShaderMaterial({uniforms:E,defines:Z1,vertexShader:`
    uniform vec4 bounds;varying vec3 ground,smoothNormal;varying vec2 mapUV;
    void main(){ground=position;smoothNormal=normal;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${o2}
    uniform float sportReady,lawnReady;uniform sampler2D sportCover,sportGrain,lawnField;uniform vec4 bounds;uniform sampler2D cover,chm,satellite,sino,evidence,sceneClass,groundExtent;uniform bool compareWater;uniform float base,interval;uniform int baseline;uniform bool outlines;
    uniform float envIce;uniform bool roads,water,green,canopyHeights,contours,waterMask;
    varying vec3 ground,smoothNormal;varying vec2 mapUV;
    uniform bool districtView;uniform int activeZone;uniform vec3 zoneColors[12];uniform sampler2D districtTex;
    float noise(vec2 xy){vec3 q=fract(vec3(xy.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    void main(){
      vec4 layers=floor(texture2D(cover,mapUV)*255.+.5);
      #ifndef SOLID
      if(layers.a<1.)discard;
      #endif
      // Close up, the 1 m class grid reads as stair-steps along lawn, path and shore edges.
      // Re-pick the class by kind (water, lawn, sports, other): the kind with the largest
      // quadratic B-spline share over the 3 × 3 cells around the pixel wins. That share is C1, so
      // its 1/2 iso-line runs as smooth curves and straight diagonals along the photographed
      // edges; the former 2 × 2 bilinear share still left 1 m scallops and kinked diagonals, and
      // cells alone shrink to soft dots. Straight cell-aligned edges stay where they were.
      // The 2 × 2 nearest cells hold ≥ 0.77 of the B-spline weight, so where they agree the pick
      // is theirs and the ring of five more fetches is skipped. Medium/high tier, ≤ 0.9 m/pixel.
      if(envTier>.5 && baseline==0 && !contours && length(fwidth(ground.xz))<.9){
        ivec2 size=textureSize(cover,0);
        vec2 q=mapUV*vec2(size)-.5,c0=floor(q+.5),t=q-c0;
        ivec2 at=ivec2(c0),side=ivec2(t.x<0.?-1:1,t.y<0.?-1:1);
        // Kinds: water 2, lawn 1, sports grounds 3, other 0.
        #define KIND(k) (k.g>0.?2.:k.r==0.&&k.b>=4.?3.:k.b>0.&&k.b<4.&&k.r==0.?1.:0.)
        #define CELL(o) floor(texelFetch(cover,clamp(at+(o),ivec2(0),size-1),0)*255.+.5)
        vec4 k0=CELL(ivec2(0)),k1=CELL(ivec2(side.x,0)),k2=CELL(ivec2(0,side.y)),k3=CELL(side);
        float kind0=KIND(k0);
        if(KIND(k1)!=kind0 || KIND(k2)!=kind0 || KIND(k3)!=kind0){
          vec3 wx=vec3(.5*(.5-t.x)*(.5-t.x),.75-t.x*t.x,.5*(.5+t.x)*(.5+t.x)),
               wy=vec3(.5*(.5-t.y)*(.5-t.y),.75-t.y*t.y,.5*(.5+t.y)*(.5+t.y));
          float share[4];share[0]=share[1]=share[2]=share[3]=0.;   // per kind 0..3
          vec4 pick[4];pick[0]=pick[1]=pick[2]=pick[3]=k0;
          float nearest[4];nearest[0]=nearest[1]=nearest[2]=nearest[3]=9.;
          for(int j=0;j<3;j++)for(int i=0;i<3;i++){
            ivec2 o=ivec2(i-1,j-1);
            vec4 k=CELL(o);
            int kind=int(KIND(k));
            float wgt=wx[i]*wy[j];
            share[kind]+=wgt;
            // Each kind keeps its cell nearest to the pixel (its own colour and sub-class).
            float d=dot(vec2(o)-t,vec2(o)-t);
            if(k.a>=1. && d<nearest[kind]){nearest[kind]=d;pick[kind]=k;}
          }
          int best=0;
          for(int k=1;k<4;k++)if(share[k]>share[best])best=k;
          // Lawn against plain ground: cut the smooth lawn edge field (tools/detail/lawn_edges.py)
          // at ½ instead. The B-spline share still steps along shallow diagonals of the class grid;
          // the field runs straight and curved at any zoom. A faint noise frays the turf line.
          if(lawnReady>.5 && best<2 && share[2]+share[3]<.25 && nearest[1]<9. && nearest[0]<9.){
            float edge=texture2D(lawnField,mapUV).r+(softNoise(ground.xz*1.7)-.5)*.06;
            best=edge>.5?1:0;
          }
          if(pick[best].a>=1.)layers=pick[best];
        }else if(k0.a>=1.)layers=k0;
      }
      float r=layers.r,w=layers.g,g=layers.b;
      #ifdef REGIONAL
      // Past the full-alpha survey (燕东园) streets come from this 1.5 m class raster, not the
      // street mesh, and the kind re-pick above counts them as plain ground: their edges were
      // 1.5 m stair-steps. Close up, a street is where the quadratic B-spline share of street
      // cells over the 3 × 3 cells passes 1/2 (smooth edges, as for the other kinds).
      if(envTier>.5 && baseline==0 && !contours && layers.a<254. && length(fwidth(ground.xz))<.9){
        ivec2 size=textureSize(cover,0);
        vec2 q=mapUV*vec2(size)-.5,c0=floor(q+.5),t=q-c0;
        vec3 wx=vec3(.5*(.5-t.x)*(.5-t.x),.75-t.x*t.x,.5*(.5+t.x)*(.5+t.x)),
             wy=vec3(.5*(.5-t.y)*(.5-t.y),.75-t.y*t.y,.5*(.5+t.y)*(.5+t.y));
        float share=0.,heaviest=0.,street=0.;
        for(int j=0;j<3;j++)for(int i=0;i<3;i++){
          float kind=floor(texelFetch(cover,clamp(ivec2(c0)+ivec2(i-1,j-1),ivec2(0),size-1),0).r*255.+.5);
          float weight=wx[i]*wy[j];
          if(kind>0.){share+=weight;if(weight>heaviest){heaviest=weight;street=kind;}}
        }
        r=share>.5?(r>0.?r:street):0.;
      }
      #endif
      float lc=floor(texture2D(sino,mapUV).r*255.+.5);
      float scl=floor(texture2D(sceneClass,mapUV).r*255.+.5);
      float hydro=floor(texture2D(evidence,mapUV).r*255.+.5);
      // Unclassified campus ground is hard landscaping (granite, brick, compacted paths). Sun and
      // sky lift a horizontal swatch ~1.33×: this one lights to ≈ #A29E96, the photographed
      // granite/brick paving (#9C9A94), not the former cream (#E8DEC1).
      float near=groundNear();
      // Far off it is a light warm concrete: the former sandy cream (.77,.75,.67) ringed the campus
      // with a beige halo where the detail fades out, browning under the rain's wet darkening.
      vec3 tint=mix(vec3(.80,.79,.75),vec3(.475,.47,.455),near);
      // Lawn evidence from the 4 m Sentinel scene classes: close up, threshold its quadratic
      // B-spline indicator (3 × 3 cells) at 1/2 instead of taking the nearest cell, so lawn edges
      // run as smooth curves rather than 4 m stair-steps or the saw-tooth diagonals a bilinear
      // indicator leaves (medium/high tier, candidate pixels only; the 2 × 2 nearest cells decide
      // alone where they agree, as for the cover classes above).
      float pixelSize=max(length(dFdx(ground.xz)),length(dFdy(ground.xz)));
      bool lawnScl=scl==4.;
      if(envTier>.5 && envSpan<400. && pixelSize<.9 && green && g==0. && w==0. && r==0. && (lc==2. || lc==3. || lc==4.)){
        ivec2 size=textureSize(sceneClass,0);
        vec2 q=mapUV*vec2(size)-.5,c0=floor(q+.5),t=q-c0;
        ivec2 at=ivec2(c0),side=ivec2(t.x<0.?-1:1,t.y<0.?-1:1);
        #define LAWN(o) (floor(texelFetch(sceneClass,clamp(at+(o),ivec2(0),size-1),0).r*255.+.5)==4.?1.:0.)
        float l0=LAWN(ivec2(0)),l1=LAWN(ivec2(side.x,0)),l2=LAWN(ivec2(0,side.y)),l3=LAWN(side);
        if(l0+l1+l2+l3==0. || l0+l1+l2+l3==4.)lawnScl=l0>.5;
        else{
          vec3 wx=vec3(.5*(.5-t.x)*(.5-t.x),.75-t.x*t.x,.5*(.5+t.x)*(.5+t.x)),
               wy=vec3(.5*(.5-t.y)*(.5-t.y),.75-t.y*t.y,.5*(.5+t.y)*(.5+t.y));
          float share=0.;
          for(int j=0;j<3;j++)for(int i=0;i<3;i++)share+=wx[i]*wy[j]*LAWN(ivec2(i-1,j-1));
          // A noise-shifted threshold bends the 4 m cell curves into irregular turf outlines.
          lawnScl=share>.5+(softNoise(ground.xz*.31+7.)-.5)*.34;
        }
      }
      if(g==4.)tint=vec3(.46,.58,.41);
      if(g==5.)tint=vec3(.55,.27,.21);
      if(g==6.)tint=vec3(.42,.56,.49);
      if(g==7.)tint=vec3(.60,.54,.44);
      if(green && g>0. && g<4.) tint=g==2.?vec3(.46,.56,.37):g==3.?vec3(.61,.67,.48):vec3(.65,.70,.49);
      // Map new vegetation only where independent land-cover products agree.
      if(green && g==0. && w==0. && r==0. && lawnScl){
        // The mapped lawns' tone (g 1/3), a shade deeper under the tree-cover class: the former
        // darker swatch met them along 4 m cell edges as a two-tone patchwork.
        if(lc==2.)tint=vec3(.57,.645,.45);
        if(lc==3. || lc==4.)tint=vec3(.62,.68,.48);
      }
      float pattern=sin(ground.x*.28+ground.z*.19)*sin(ground.z*.21)*.009;
      float pixel=max(length(dFdx(ground.xz)),length(dFdy(ground.xz)));
      bool naturalPitch=false;
      if(baseline==0 && w==0. && r==0. && g>=4.){
        int sport=int(texture2D(sportCover,mapUV).r*255.+.5);
        if(envTier>.5 && pixel<.9){
          // 2 m class cells: pick the class with the largest quadratic B-spline share over the
          // 3 × 3 cells around the pixel. Its 1/2 iso-line runs smoothly along court and track
          // edges (the 2 × 2 bilinear share still left 2 m scallops on curves and diagonals).
          ivec2 size=textureSize(sportCover,0);
          vec2 q=mapUV*vec2(size)-.5,c0=floor(q+.5),t=q-c0;
          vec3 wx=vec3(.5*(.5-t.x)*(.5-t.x),.75-t.x*t.x,.5*(.5+t.x)*(.5+t.x)),
               wy=vec3(.5*(.5-t.y)*(.5-t.y),.75-t.y*t.y,.5*(.5+t.y)*(.5+t.y));
          float cls[9],wt[9];bool mixed=false;
          for(int j=0;j<3;j++)for(int i=0;i<3;i++){
            ivec2 at=clamp(ivec2(c0)+ivec2(i-1,j-1),ivec2(0),size-1);
            cls[j*3+i]=floor(texelFetch(sportCover,at,0).r*255.+.5);wt[j*3+i]=wx[i]*wy[j];
            mixed=mixed || cls[j*3+i]!=cls[0];
          }
          if(mixed){
            float top=-1.;
            for(int a=0;a<9;a++){
              float share=0.;
              for(int b=0;b<9;b++)share+=cls[b]==cls[a]?wt[b]:0.;
              if(share>top){top=share;sport=int(cls[a]);}
            }
          }else sport=int(cls[0]);
        }
        // Surfaces as photographed in sun ÷ ~1.33 (the light lifts a flat swatch): tracks are a
        // brick-red polyurethane (~#8C4234 in shade, #A9473A lit); acrylic courts are worn green
        // (#3E7A5A) or blue (#3D6A8C) with white lines; the imagery's 'pink' class is faded red
        // acrylic. Former swatches were up to 30 % more saturated (pink #EDB2CB, blue #68A5CC).
        // Critique 4 (2026-12): still the loudest colours on the map. Recalibrated (lit ≈ 1.33 ×
        // these) between the ESRI winter aerial (THU 东大操场 track #B68B6C, 紫荆 turf #578346,
        // basketball blue #516E8D, dusty pink court #AB878E, tennis olive-khaki #78765D–#A3A486)
        // and low-sun photos of 五四操场 (track #814B30, court #85876A): browner tracks,
        // greyer green courts, pink not salmon, pools less cyan.
        // Critique 5: 东操场's artificial turf still read as a saturated flat green beside the
        // lawns; the two 一体 pitches are a dustier, slightly bluer green in the aerial.
        // 11: the grey asphalt apron between a track and its stands (东大操场 aerial ≈ #85827A lit).
        const vec3 colors[11]=vec3[11](vec3(124,82,62),vec3(72,94,122),vec3(68,96,64),
          vec3(82,98,80),vec3(116,78,66),vec3(64,88,112),vec3(126,98,100),
          vec3(150,137,110),vec3(74,128,138),vec3(176,164,136),vec3(100,98,92));
        if(sport>0 && sport<=11)tint=colors[sport-1]/255.;
        if(sport==11)tint=asphaltDetail(tint,ground.xz,pixel);
        // Green sports land with no painted surface (school grounds, 紫荆学生区 between the
        // courts) is grass and lawn in the aerial: it takes the lawns' seasons below.
        naturalPitch=sport==0 && (g==4. || g==6.);
        // …in the mapped lawns' tone and grain: the sports-land swatch (a pale mint, lit) framed
        // 紫荆's courts and pitches as hard-edged rectangles beside the lawns.
        if(naturalPitch && green)tint=vec3(.62,.68,.48);
        if(envPhysical>.5){
          // Artificial turf does not go straw, but dust and the low sun dull it in winter.
          if(sport==3)tint=mix(tint,vec3(.42,.45,.36),envPhenology.w*.40);
          // Outdoor pools are open about June–August (here: leaves out, spring flush over, autumn
          // not begun ≈ 15 May – 2 Sep); otherwise drained: a pale, dusty painted basin.
          float open=step(.99,envPhenology.x)*step(envPhenology.y,.05)*step(envPhenology.z,.05);
          if(sport==9)tint=mix(vec3(.49,.53,.54),tint,open);
        }
        if(sportReady>.5 && sport>=1 && sport<=3 && pixel<.15){
          bool turf=sport==3;
          vec2 q=ground.xz/(turf?.62:.32);
          vec2 atlas=vec2((fract(q.x)*.99+.005+float(turf))*.5,fract(q.y)*.99+.005);
          vec3 grain=textureGrad(sportGrain,atlas,dFdx(q)*vec2(.495,.99),dFdy(q)*vec2(.495,.99)).rgb;
          float luma=dot(grain,vec3(.299,.587,.114));
          pattern+=(luma-(turf?.33:.36))*.70*(1.-smoothstep(.04,.15,pixel));
        }
      }
      if(water && (w>0. || hydro==4.)){
        tint=w==2.?vec3(.38,.54,.51):vec3(.32,.51,.50);
        // Faint, non-repeating ripple tone (the former 1 m sine stripes tiled visibly where the
        // animated wave pass is off: low tier, wide views, reduced motion).
        pattern=(softNoise(vec2(ground.x*.9+ground.z*.4,ground.z*2.6-ground.x*.3))-.5)*.022*(1.-smoothstep(.1,.9,pixel));
      }
      bool drawRoads=roads;
      #ifdef REGIONAL
      // Pavement in the core is drawn as metre-coordinate vector geometry.
      if(layers.a>=254. && baseline==0 && !contours)drawRoads=false;
      #endif
      if(drawRoads && r>0. && (w==0. || !water || r==5.)){
        tint=mix(r==1.?vec3(.48,.49,.46):r==4.?vec3(.76,.73,.66):vec3(.69,.66,.58),
                 r==1.?vec3(.42,.43,.41):r==4.?vec3(.61,.60,.57):vec3(.595,.59,.57),near);
        tint=r==1.?asphaltDetail(tint,ground.xz,pixel):slabDetail(tint,ground.xz,vec2(.60,.30),.012,pixel,.5);
      }
      if(canopyHeights){
        float m=texture2D(chm,mapUV).r*255.;
        if(m>=2.)tint=mix(tint,mix(vec3(.68,.82,.35),vec3(.04,.31,.23),smoothstep(2.,24.,m)),.82);
      }
      if(green && (g>0. && g<4. || naturalPitch || (lc==2. || lc==3.) && lawnScl) && w==0. && r==0.)tint=grassDetail(tint,ground.xz,pixel);
      tint+=pattern;
      vec3 n=normalize(smoothNormal);
      if(envPhysical>.5 && green && (g>0. && g<4. || naturalPitch || (lc==2. || lc==3.) && lawnScl) && r==0. && w==0.){
        vec3 meadow=tint*mix(vec3(.96,1.03,.99),vec3(1.10,1.07,.94),envPhenology.y);
        meadow=mix(meadow,tint*vec3(1.19,.99,.79),envPhenology.z);
        tint=mix(meadow,vec3(.68,.64,.50)*(.82+.20*tint.g),envPhenology.w*.72);
      }
      if(baseline==1)tint=texture2D(satellite,mapUV).rgb;
      if(baseline==2){
        tint=vec3(.77,.75,.68);
        if(lc==1.)tint=vec3(.65,.35,.28);
        if(lc==2.)tint=vec3(.21,.43,.29);
        if(lc==3.)tint=vec3(.53,.64,.32);
        if(lc==4. || lc==5.)tint=vec3(.71,.78,.51);
        if(lc==6.)tint=vec3(.67,.65,.60);
        if(lc==9.)tint=vec3(.28,.54,.67);
        if(lc==10.)tint=vec3(.33,.67,.61);
      }
      if(baseline==3){
        tint=scl==4.?vec3(.26,.54,.32):scl==6.?vec3(.25,.51,.68):
             scl==5.?vec3(.75,.64,.49):vec3(.64,.64,.64);
      }
      if(compareWater){
        if(hydro==1.)tint=mix(tint,vec3(.12,.55,.62),.73);
        if(hydro==2.)tint=mix(tint,vec3(.98,.64,.21),.86);
        if(hydro>=3.)tint=mix(tint,vec3(.58,.37,.79),.82);
      }
      if(baseline!=0 && outlines){
        vec2 d=max(fwidth(mapUV)*.9,vec2(.00028,.00042));
        vec2 a=texture2D(cover,mapUV+vec2(d.x,0.)).rg;
        vec2 b=texture2D(cover,mapUV-vec2(d.x,0.)).rg;
        vec2 c=texture2D(cover,mapUV+vec2(0.,d.y)).rg;
        vec2 e=texture2D(cover,mapUV-vec2(0.,d.y)).rg;
        vec2 edges=(max(max(a,b),max(c,e))-min(min(a,b),min(c,e)))*255.;
        if(roads && edges.x>.5)tint=mix(tint,vec3(.96,.78,.41),.78);
        if(water && edges.y>.5)tint=vec3(.38,.87,.98);
      }
      if(contours && w==0.){
        float elev=ground.y+base,d=abs(elev-interval*floor(elev/interval+.5));
        float aa=fwidth(elev);
        float major=1.-step(.1,abs(mod(interval*floor(elev/interval+.5)+2.5,5.)-2.5));
        float t=clamp((floor(elev/interval)*interval-42.)/12.,0.,1.);
        vec3 band=t<.5?mix(vec3(.40,.66,.60),vec3(.91,.85,.53),t*2.):mix(vec3(.91,.85,.53),vec3(.68,.34,.25),(t-.5)*2.);
        tint=mix(tint,band,.83);
        float building=texture2D(districtTex,mapUV).b;
        tint=mix(tint,vec3(.43,.40,.33),building*.24);
        float line=aa>.00005?1.-smoothstep(aa*.45,aa*(1.55+.85*major),d):0.;
        tint=mix(tint,mix(vec3(.40,.32,.24),vec3(.21,.15,.11),major),line*.96);
      }
      if(districtView){
        vec2 zone=texture2D(districtTex,mapUV).rg;int id=int(zone.r*255.+.5);
        if(id>0){
          float alpha=activeZone==0 || activeZone==id?.71:.22;
          tint=mix(tint,zoneColors[id-1],alpha*(w>0.?.35:1.));
          if(zone.g>.5)tint=mix(tint,vec3(.24,.22,.19),.82);
        }
      }
      // Outside the campus detail the terrain is the city plane: it takes the backdrop's own
      // shading (cityGround) below, so its lobed outline never shows against the backdrop.
      float detail=1.;vec3 city=vec3(0.);
      if(baseline==0 && !contours && !districtView && !canopyHeights && !compareWater){
        city=citySample(ground);
        // The survey edge: Tsinghua's cover alpha ramps out over ~350 m (a ≈ .85 about 25 m and
        // .78 about 40 m outside the full-alpha line). Blending the whole ramp left a wide grey band
        // around both campuses in the overview; the campus ground now ends within ≈ 15–40 m of
        // the data edge, at every zoom (PKU's cover alpha is binary and unaffected).
        // The class raster is sampled nearest; its alpha is read bilinearly here (4 texels) so the
        // short band follows a smooth curve instead of 1.5 m stair-steps close up.
        ivec2 coverSize=textureSize(cover,0);
        vec2 cq=mapUV*vec2(coverSize)-.5,cf=fract(cq);ivec2 c0=ivec2(floor(cq));
        #define COVER_A(o) texelFetch(cover,clamp(c0+(o),ivec2(0),coverSize-1),0).a
        float coverA=mix(mix(COVER_A(ivec2(0,0)),COVER_A(ivec2(1,0)),cf.x),mix(COVER_A(ivec2(0,1)),COVER_A(ivec2(1,1)),cf.x),cf.y);
        #undef COVER_A
        float survey=smoothstep(.78,.95,coverA);
        detail=smoothstep(.05,.98,city.g)*survey;
        #ifdef REGIONAL
        // Where buildings and the edge streets stand, the ground is campus ground even past the
        // survey's full alpha (燕东园 between the surveys) and the city map's soft 13.5 m campus
        // mask (紫荆's fields read washed out): ground-extent.png, a signed distance to that
        // built-up edge (4 units per metre around 128), ends it over the last 10 m outside.
        float built=smoothstep(-10.,0.,(texture2D(groundExtent,mapUV).r*255.-128.)*.25);
        survey=max(survey,built);detail=max(detail,built);
        #endif
        vec3 ink=mix(cityInk(city,roads),campusInk(city,roads),survey);
        tint=mix(ink,tint,detail);
      }
      bool openWater=water && r!=5. && (w>0. || (hydro==4. && r==0.));
      bool frozen=openWater && envPhysical>.5 && envIce>.5;
      if(frozen){
        vec2 stepUV=vec2(2.8)/bounds.zw;
        float edge=min(min(texture2D(cover,mapUV+vec2(stepUV.x,0.)).g,texture2D(cover,mapUV-vec2(stepUV.x,0.)).g),
                       min(texture2D(cover,mapUV+vec2(0.,stepUV.y)).g,texture2D(cover,mapUV-vec2(0.,stepUV.y)).g));
        float frost=snowPatch(ground.xz*.105)+.35*snowPatch(ground.xz*.027);
        float vein=abs(sin(ground.x*.19+ground.z*.33+4.*snowPatch(ground.xz*.17)));
        float seam=(1.-smoothstep(.008,.035+pixel*.18,vein))*(1.-smoothstep(.15,1.,pixel));
        tint=mix(vec3(.65,.77,.79),vec3(.86,.90,.91),smoothstep(.15,1.25,frost+(edge<.001?.25:0.)));
        tint-=vec3(.10,.09,.07)*seam;
      }
      vec3 lit;
      if(detail<=0. && !openWater && envPhysical>.5)lit=cityGround(city,ground,n,roads);
      else{
        // Relief only where the ground is surveyed: in the fade toward the city plane the grid is
        // a surface model (blocks and crowns in the heights), lit as level ground like the city.
        vec3 relief=detail<1. && envPhysical>.5?normalize(mix(vec3(0.,1.,0.),n,detail*detail)):n;
        #ifdef REGIONAL
        // Tsinghua's 12 m grid is a filtered 30 m surface model, not a survey: its 2–4 m humps are
        // smoothed blocks, and a low sun lit them as cream and grey smudges across a campus that is
        // level in fact. A third of the tilt keeps the gentle fall of the land.
        if(envPhysical>.5 && !openWater)relief=normalize(vec3(relief.x*.3,relief.y,relief.z*.3));
        #endif
        lit=surfaceLight(tint,ground,relief,openWater?0.:r>0.?.2:.78,openWater?1.:.65,1.,openWater?.92:r==1.?.90:.80,openWater?0.:.02);
        if(detail<1. && !openWater && envPhysical>.5)lit=mix(cityGround(city,ground,n,roads),lit,detail);
      }
      if(openWater && !frozen && envPhysical>.5){
        // Still, slightly turbid lake water: a dark olive body colour seen through the
        // surface plus the sky dome it mirrors. Wind ripples tilt facets toward grazing
        // angles, so the mean reflectance sits well above flat-water Fresnel (~6 % at the
        // usual 34° pitch). Clear skies turn the lake blue, overcast grey-green (#757775).
        // The orthographic view would spread a mirrored sun over the whole lake, so the
        // diffuse call above carries no specular; the wave pass adds the rippled glitter.
        // Colour (critique 7 #14, refs/pku-boya-lake/秋季的未名湖和博雅塔.jpg, Weiming_Lake_
        // Panoramic_View.jpg, thu-misc/The_lotus_pond_in_Tsinghua_University.jpg): under a
        // clear Beijing sky the open lake is a greyed green-blue (#4a6a72–#5d7a7c), the shaded
        // and weedy parts olive (#4c5e48), never the saturated teal the old mix gave; the
        // mirrored sky is desaturated by the turbid water (haze and silt), so its blue is
        // damped and the body tint carries green over blue.
        // Critique 9 #9 (pku_lake_ref.jpg, clear October morning): the open lake is a sky mirror,
        // mid blue near the viewer and paler toward the far bank where the view grazes; the bank
        // margins are shallow and show the lighter, greener bed. The orthographic view has a
        // single angle, so the grazing gradient follows depth into the frame (as the haze does):
        // farther water mirrors more sky. Clear skies keep more of their blue, cloud greys it.
        float facing=clamp(-envEye.y,0.,1.);
        float away=clamp(.45+dot(ground-envFocus,envEye)/max(90.,envSpan*.8),0.,1.);
        float reflectance=.44+.46*pow(1.-facing,5.)+.26*away*away;
        // Near water mirrors the high sky (a deeper blue than the hemisphere's mean), far water the
        // pale sky over the horizon.
        // Under cloud the dome is one grey (#757775 on overcast photos): no deep zenith blue.
        vec3 zenith=mix(envSky*vec3(.66,.86,1.20),envSky*vec3(.80,.84,.86),envWeather.x);
        vec3 dome=mix(zenith,envSky*vec3(1.02,1.07,1.12),away*away*(1.-.5*envWeather.x));
        dome=mix(dome,vec3(dot(dome,vec3(.3,.59,.11))),.10+.75*envWeather.x);
        // Shallow margins: water share of eight cover taps 4 and 9 m around (medium/high tier).
        float shallow=0.;
        if(envTier>.5 && pixel<1.5){
          vec2 r1=vec2(4.)/bounds.zw,r2=vec2(9.)/bounds.zw;
          float wet=0.;
          #define WATERTAP(o) step(.5,texture2D(cover,mapUV+(o)).g*255.)
          wet+=WATERTAP(vec2(r1.x,0.))+WATERTAP(vec2(-r1.x,0.))+WATERTAP(vec2(0.,r1.y))+WATERTAP(vec2(0.,-r1.y));
          wet+=WATERTAP(r2*.7)+WATERTAP(-r2*.7)+WATERTAP(vec2(r2.x,-r2.y)*.7)+WATERTAP(vec2(-r2.x,r2.y)*.7);
          shallow=(1.-wet/8.)*(1.-smoothstep(.6,1.5,pixel));
        }
        vec3 body=lit*mix(vec3(.32,.42,.46),vec3(.66,.74,.60),shallow);
        vec3 lake=mix(body,dome,reflectance*(1.-.45*shallow));
        lit=mix(lit,lake,1.-envDark);
      }
      if(openWater && !frozen && envPhysical>.5 && envDark>.01){
        // Sample the existing shore-light map along the view direction. Reflections
        // break up across world-space ripples and fade away from mapped lamps.
        vec2 look=envEye.xz/max(length(envEye.xz),.01);
        float shore=0.;
        for(int i=1;i<=5;i++){
          float distance=float(i)*3.4;
          shore+=lampPool(ground+vec3(look.x,0.,look.y)*distance)*(1.-float(i)*.12);
        }
        float phase=ground.z*2.8+ground.x*.33+sin(ground.x*.51);
        float ripple=.55+.45*sin(phase)*(1.-smoothstep(.4,2.8,fwidth(phase)));
        float chop=(ripple-.55)*.11+.038*sin(ground.x*.18+ground.z*.31+sin(ground.z*.07));
        float horizon=pow(clamp(1.+envEye.y+chop,0.,1.),2.);
        vec3 skyReflection=mix(vec3(.12,.22,.31),vec3(.30,.44,.54),horizon);
        vec3 lake=mix(lit,skyReflection,.52);
        lake+=vec3(.40,.26,.12)*min(1.,shore*.55)*ripple;
        lit=mix(lit,lake,envDark);
      }
      // The cached frame uses alpha to identify visible water after depth testing, and marks
      // dry ground .97 so the water pass mirrors only upright things (trees, buildings).
      float mask=!waterMask?1.:openWater && !frozen ? .16+clamp(ground.y,-12.,20.)*.002+(w==2.?.40:0.) : .97;
      gl_FragColor=vec4(lit,mask);
    }`}),e=new f1.Group,V1=72,I1=[],Q1=new Uint32Array((M.cols-1)*(M.rows-1)*6),j1=0,z1=new f1.BufferAttribute(Q1,1);for(let J=0;J<M.rows-1;J+=V1)for(let F=0;F<M.cols-1;F+=V1){let v=Math.min(F+V1,M.cols-1),O=Math.min(J+V1,M.rows-1),b=j1,c=1/0,w=-1/0;for(let H1=J;H1<=O;H1++)for(let T1=F;T1<=v;T1++){let P1=H1*M.cols+T1;if(c=Math.min(c,U[P1]),w=Math.max(w,U[P1]),H1===O||T1===v)continue;Q1[j1++]=P1,Q1[j1++]=P1+M.cols,Q1[j1++]=P1+1,Q1[j1++]=P1+M.cols,Q1[j1++]=P1+M.cols+1,Q1[j1++]=P1+1}let s=new f1.BufferGeometry;s.setAttribute("position",t),s.setAttribute("normal",y),s.setIndex(z1),s.setDrawRange(b,j1-b),s.boundingBox=new f1.Box3(new f1.Vector3(A+F*T,c/100,q+J*T),new f1.Vector3(A+v*T,w/100,q+O*T)),s.boundingSphere=s.boundingBox.getBoundingSphere(new f1.Sphere);let G1=new f1.Mesh(s,J1);I1.push(G1),e.add(G1)}let F1=new f1.ShaderMaterial({uniforms:E,defines:{...Z1,SOLID:1},vertexShader:J1.vertexShader,fragmentShader:J1.fragmentShader}),d1=[];for(let J=0;J<M.rows-1;J+=V1)for(let F=0;F<M.cols-1;F+=V1)d1.push([F,J,Math.min(F+V1,M.cols-1),Math.min(J+V1,M.rows-1)]);w8.then(()=>z6(D.image)).then((J)=>{if(!J)return;let F=d1.map(([O,b,c,w])=>{let s=Math.max(0,Math.floor(O/(M.cols-1)*J.width)-1),G1=Math.min(J.width-1,Math.ceil(c/(M.cols-1)*J.width)+1),H1=Math.max(0,Math.floor(b/(M.rows-1)*J.height)-1),T1=Math.min(J.height-1,Math.ceil(w/(M.rows-1)*J.height)+1);for(let P1=H1>>4;P1<=T1>>4;P1++)for(let w1=s>>4;w1<=G1>>4;w1++)if(!J.full[P1*J.cols+w1])return!1;return!0});if(!F.some(Boolean))return;let v=new f1.Mesh(new f1.BufferGeometry,F1);v.geometry.setAttribute("position",new f1.Float32BufferAttribute(new Float32Array(9),3)),v.geometry.setAttribute("normal",new f1.Float32BufferAttribute(new Float32Array(9),3)),v.frustumCulled=!1,x8(v,()=>{v.geometry.dispose(),I1.forEach((O,b)=>{if(F[b])O.material=F1}),P()})}).catch((J)=>console.warn("Ground coverage",J));let u1=new f1.BufferGeometry;u1.setAttribute("position",t),u1.setAttribute("normal",y),u1.setIndex(z1),u1.boundingBox=I1.reduce((J,F)=>J.union(F.geometry.boundingBox),new f1.Box3),u1.boundingSphere=u1.boundingBox.getBoundingSphere(new f1.Sphere);let o1=new f1.Mesh(u1,J1);o1.visible=!1,e.add(o1);let i1=new Map;function A1(J){if(i1.has(J))return i1.get(J);let F=Math.ceil((M.cols-1)/J),v=Math.ceil((M.rows-1)/J),O=new Uint32Array(F*v*6),b=0;for(let w=0;w<M.rows-1;w+=J)for(let s=0;s<M.cols-1;s+=J){let G1=Math.min(s+J,M.cols-1),H1=Math.min(w+J,M.rows-1),T1=w*M.cols+s,P1=w*M.cols+G1,w1=H1*M.cols+s,j=H1*M.cols+G1;O[b++]=T1,O[b++]=w1,O[b++]=P1,O[b++]=w1,O[b++]=j,O[b++]=P1}let c=new f1.BufferAttribute(O.subarray(0,b),1);return i1.set(J,c),c}return{mesh:e,height:m,info:M,thematic:E,merge(J,F=1){let v=F===!0?2:F||1,O=v>1?A1(v):z1;if(u1.index!==O)u1.setIndex(O);if(o1.visible===J)return;o1.visible=J;for(let b of I1)b.visible=!J},detail(J,F,v){if(J<0.6&&!p)p=!0,L8(()=>i2($+"lawn-field.webp",{priority:"low"})).then((O)=>{O.format=f1.RedFormat,O.generateMipmaps=!1,O.minFilter=f1.LinearFilter,O.magFilter=f1.LinearFilter,O.needsUpdate=!0,E.lawnField.value=O,E.lawnReady.value=1,P()}).catch(()=>{p=!1});if(J>=0.16||E.sportReady.value||o)return;if(!M.sportsBounds?.some(([O,b,c,w])=>F.x+v>=O&&F.x-v<=c&&F.z+v>=b&&F.z-v<=w))return;o=!0,j3("athletics-grain").then((O)=>{E.sportGrain.value=O,E.sportReady.value=1,P()}).catch(()=>{}).finally(()=>{o=!1})},onChange(J){P=J},set(J,F){if(J==="baseline"&&F===1)z("satellite","sentinel-rgb.webp");if(J==="canopyHeights"&&F)z("chm","canopy.png",!0);if((J==="contours"||J==="districtView")&&F)z("districtTex","districts.png");E[J].value=F}}}async function z6($){let X=$?.width,Q=$?.height;if(!X||!Q||typeof OffscreenCanvas!=="function")return null;let N=Math.ceil(X/16),I=Math.ceil(Q/16),K=new Uint8Array(N*I).fill(1),M=128,B=new OffscreenCanvas(X,M),D=B.getContext("2d",{willReadFrequently:!0});if(!D)return null;for(let V=0;V<Q;V+=M){let W=Math.min(M,Q-V);D.clearRect(0,0,X,M),D.drawImage($,0,V,X,W,0,0,X,W);let Y=D.getImageData(0,0,X,W).data;for(let H=0;H<W;H++){let G=(V+H>>4)*N,_=H*X*4;for(let P=0;P<X;P++)if(Y[_+P*4+3]<1)K[G+(P>>4)]=0}await new Promise((H)=>setTimeout(H,0))}return{width:X,height:Q,cols:N,full:K}}import*as C2 from"three";function D5($,X){let{band:Q,stroke:N,crossing:I,polygon:K,guideArrow:M}=X;for(let B of $){let S=function(U,A,q){if(!P.has(U))P.set(U,{type:A,points:[]});P.get(U).points.push(q)},z=function(U=new Set){for(let[A,q]of P)if(!U.has(A)){if(q.points.length>=2)N(q.type,q.points);P.delete(A)}},D=B.sections,V=B.axis==="x",W=B.name==="成府路",Y=(U,A)=>V?[U,A]:[A,U],H=(U)=>B.openings.some(([A,q])=>U>=A&&U<=q),G=(U,A,q)=>{let[R,k,T,m,r]=U;return Y(R,A<0?k+(T-k)*q:m+(r-m)*q)};for(let U of B.links){let A=U.kind==="footway",q=U.kind==="cycleway";X.link(U.points,A?2.2:q?3.3:U.kind==="service"?4.2:6,A?"#b9b2a2":q?"#93958d":"#777a76",A?2:1)}let _=(U,A)=>B.shoulderOpenings[U].some(([q,R])=>A>=q&&A<=R),P=new Map;for(let U=0;U<D.length;U++){let r=function(t,a,y){m.add(t),S(t,a,y)},[A,q,R,k,T]=D[U];if(U){let[t,a,y,o,p]=D[U-1],E=(A+t)/2,Z1=(J1,e,V1,I1,Q1,j1,z1)=>Q(Y(t,J1),Y(t,e),Y(A,V1),Y(A,I1),Q1,j1,z1);Z1(a,p,T,q,"#757775",0.09,1);{if(!H(E)&&(o-y>0.45||k-R>0.45))Z1(y,o,k,R,W?"#b5b2a5":"#9caa82",0.115,W?2:1);if(!V&&!_(1,E)){let J1=(e)=>e<135?1.15+0.8*Math.max(0,(e+460)/595):2.1;Z1(p,p+J1(t),T+J1(A),T,"#b8ad9c",0.074,2)}else if(W)for(let J1 of[-1,1]){if(_(J1<0?0:1,E))continue;let e=J1<0?a:p,V1=J1<0?q:T;Z1(e,e+J1*1.5,V1+J1*1.5,V1,"#a4a58a",0.092,1),Z1(e+J1*1.5,e+J1*4.7,V1+J1*4.7,V1+J1*1.5,"#999a93",0.087,1)}}}if(H(A)){z();continue}let m=new Set;if(k-R<0.45)r("center","opposing",Y(A,(k+R)/2));for(let t of[-1,1]){let a=t<0?q:T;if(!_(t<0?0:1,A))r("edge"+t,"edge",Y(A,a-t*0.28));if(B.dividedRuns.some(([o,p,E])=>o===t&&A>=p&&A<=E)){let o=B.dividedLanes;for(let p=1;p<o;p++)r(t+"lane"+p,"lane",G(D[U],t,p/o))}else if(V)r("cycle"+t,"edge",Y(A,a-t*2.65));if(U%22===12){let o=(V?1:-1)*t;M(G(D[U],t,0.5),V?[o,0]:[0,o])}}z(m)}z();for(let U of B.crossingStations){let A=D.findIndex((r)=>r[0]>=U);if(A<=0)continue;let q=D[A-1],R=D[A],k=(U-q[0])/(R[0]-q[0]),T=(r)=>q[r]+k*(R[r]-q[r]),m=T(3)-T(2)>1?[[T(1),T(2)],[T(3),T(4)]]:[[T(1),T(4)]];for(let[r,t]of m)I([Y(U,r+0.25),Y(U,t-0.25)],4);for(let r of[-1,1]){let t=(V?1:-1)*r,a=U-t*4.1,y=r<0?T(1):T(3),o=r<0?T(2):T(4);N("stop",[Y(a,y+0.25),Y(a,o-0.25)])}}if(!V){let U=D.find((T)=>T[0]>=144),A=D.find((T)=>T[0]>=168),q=(U[2]+U[3])/2,R=(A[2]+A[3])/2,k=(T)=>Y(U[0]+(A[0]-U[0])*T,q+(R-q)*T);for(let T=1;T<11;T++){let m=T/11,[r,t]=k(m),a=m*1.75;K([[r-a,t+0.85],[r+a,t-0.85],[r+a,t-0.55],[r-a,t+1.15]],"#e2decd",0.158)}}}}function U5($,X){let{stroke:Q,polygon:N,profile:I,atDistance:K,flat:M,quad:B,beam:D}=X;for(let V of $.edges)Q("seam",V);for(let V of $.observedEdges)Q("curbJoint",V);for(let V of $.parking)N(V.ring,"#96948b",0.074);for(let V of $.bikes)N(V.ring,"#b2aa9b",0.074);for(let V of $.parking)for(let W of V.rows)Q("parking",W);for(let V of $.bikes)for(let[W,Y]of V.rows){let H=M(...W,0.73),G=M(...Y,0.73);D(M(...W,0.07),H,0.052,"#827e72"),D(H,G,0.052,"#a29e92"),D(G,M(...Y,0.07),0.052,"#827e72")}for(let V of $.stairs){let W=I(V.points,1.25),Y=W.at(-1).d,H=V.count||Math.max(2,Math.round(Y/0.43)),G=(S,z)=>[-1,1].map((U)=>M(S.x+U*S.nx*V.width/2,S.z+U*S.nz*V.width/2,z)),_=G(W[0],0.085),P;for(let S=1;S<=H;S++){let z=G(K(W,S*Y/H),0.085),U=Math.max(...[..._,...z].map((q)=>q[1])),A=([q,,R],k)=>[q,k,R];if(B(A(_[0],U),A(_[1],U),A(z[1],U),A(z[0],U),S%2?"#b1aa97":"#b9b19e"),P!==void 0)B(A(_[0],P),A(_[1],P),A(_[1],U),A(_[0],U),"#948d7c");P=U,_=z}}for(let V of $.fixtures){let[W,Y]=V.p;if(V.type==="bollard"){D(M(W,Y,0.04),M(W,Y,0.85),0.18,"#787971");continue}let[H,G]=V.dir,_=(P,S,z)=>M(W+P*H-S*G,Y+P*G+S*H,z);if(D(_(-1.4,0,0),_(-1.4,0,2.4),0.08,"#827f73"),D(_(-1.4,0,1.8),_(-1.4,0,2.35),0.34,"#78968c"),V.bench)D(_(-0.8,0,0.48),_(0.8,0,0.48),0.31,"#928978");if(V.shelter){for(let P of[-1.6,1.6])D(_(P,0.5,0),_(P,0.5,2.35),0.09,"#83887f");B(_(-2,-0.8,2.38),_(2,-0.8,2.38),_(2,0.8,2.48),_(-2,0.8,2.48),"#9caca6")}}}var z3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function I5($,X,Q=z3.crosswalk.depth,N){let{bar:I,gap:K}=z3.crosswalk,M=$.at(-1).d,B=Math.floor((M+K)/(I+K)),D=(M-(B-1)*(I+K))/2,V=[];for(let W=0;W<B;W++){let Y=X($,D+W*(I+K)),[H,G]=N||[Y.nx,Y.nz],_=Q/(2*Math.hypot(H,G));V.push([[-1,1].map((P)=>[Y.x+P*H*_,Y.z+P*G*_]),I])}return V}var k6={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function J0({center:$,direction:X,length:Q,movement:N}){let I=Math.hypot(...X),K=X[0]/I,M=X[1]/I;return k6[N].map(([B,D])=>[$[0]+Q*(D*K+B*M),$[1]+Q*(D*M-B*K)])}var o8="#eee9d9",k3="#c7c6b6",Z0=new Map;function E8($){if(!Z0.has($))Z0.set($,[1,3,5].map((X)=>parseInt($.slice(X,X+2),16)/255));return Z0.get($)}var _5="#6b6d6a",w6="#999791";async function A5(){let $=B3("art/environment/city-first.webp"),[X,Q,N]=await Promise.all([z2("art/3d/surfaces.json",{fetcher:e2}),z2("data/zhongguancun-avenue.json",{fetcher:e2}),L8((M)=>i2($||"art/environment/city-preview.webp?v=16200",M?{cache:"reload"}:void 0))]);N.anisotropy=4,U1.envCityMap.value=N,N.userData.standIn=Boolean($);let I=(M)=>z2(M,{read:"blob"}).then((B)=>new Response(B.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),K=w8.then(()=>Promise.all([I("art/3d/paving.bin.gz"),I("art/3d/bridge-decks.bin.gz")])).then(([M,B])=>({packed:M,deckBuffer:B}));return{data:X,avenue:Q,context:N,heavy:K}}function L5($,X,Q,N,{data:I,avenue:K,context:M,heavy:B}){let D=M,{height:V}=X,W=new C2.Group,Y=new C2.Group,H=new C2.Group,G=new Map;$.add(W,Y),H.visible=!1,W.add(H);let[_,P,S,z]=d8,U=new C2.PlaneGeometry(S-_,z-P,180,150);U.rotateX(-Math.PI/2),U.translate((S+_)/2,0,(P+z)/2);let A=U.attributes.position;for(let p=0;p<A.count;p++)A.setY(p,N(A.getX(p),A.getZ(p))-0.7);let q=new C2.ShaderMaterial({uniforms:X.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${o2}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),R=new C2.Mesh(U,q);R.renderOrder=e0,$.add(R);let k=!1,T=0;if(D.userData.standIn)t8.then(()=>L8(()=>i2("art/environment/city-preview.webp?v=16200"))).then((p)=>{if(p.anisotropy=4,U1.envCityMap.value===D)U1.envCityMap.value=p,Q();D.dispose(),D=p},(p)=>console.warn("City map",p));function m(p){let E=P2().textureSize>=1024?6:3;if(k||p>E||Date.now()<T)return;k=!0,M3.then(()=>i2("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((Z1)=>{Z1.anisotropy=4,U1.envCityMap.value=Z1,D.dispose(),Q()},()=>{k=!1,T=Date.now()+30000})}let r=[],t=!1,y={data:I,roads:W,sports:Y,outer:R,guide:H,detail:m,setWide:(p)=>{t=p;for(let E of r)E.setWide(p)}};Promise.all([B,n8()]).then(([p])=>o(p)).catch((p)=>console.error("Campus surfaces",p));function o({packed:p,deckBuffer:E}){function Z1(j,d,g,f,x,X1=0){let K1=j.id+":"+Math.floor(d[0]/175)+","+Math.floor(d[2]/175),_1=G.get(K1);if(!_1)_1={group:j,p:[],c:[],k:[]},G.set(K1,_1);_1.p.push(...d,...g,...f),_1.c.push(...x,...x,...x),_1.k.push(X1,X1,X1)}function J1(j,d,g){return[j,V(j,d)+g,d]}function e(j,d,g,f,x,X1,K1=0){Z1(j,d,g,f,X1,K1),Z1(j,d,f,x,X1,K1)}let V1=new C2.ShaderMaterial({side:C2.DoubleSide,uniforms:X.thematic,vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    void main(){p=position;ink=tint;k=surface;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
    ${o2}
    varying vec3 ink,p;varying float k;
    uniform bool contours,districtView,waterMask;uniform sampler2D districtTex;uniform vec4 bounds;uniform vec3 zoneColors[12];uniform int activeZone;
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
      if(envPhysical>.5)color=mix(campusInk(city,true),color,inCampus);
      vec3 n=normalize(cross(dFdx(p),dFdy(p)));if(n.y<0.)n=-n;
      vec3 lit=surfaceLight(color,p,n,.42,.82,1.,asphalt?.90:.78,.02);
      // Streets running out of the campus fade into the city plane's own shading (cityGround).
      if(envPhysical>.5 && inCampus<1.)lit=mix(cityGround(city,p,n,true),lit,inCampus);
      // Flat paving is marked .97 in the water capture: water must not mirror it (orbit-water).
      gl_FragColor=vec4(lit,waterMask && k>.5 && k<4.5?.97:1.);
    }`});function I1(j,d=2.4){let g=[],f=0;for(let x=1;x<j.length;x++){let[X1,K1]=j[x-1],[_1,k1]=j[x],E1=_1-X1,h=k1-K1,Y1=Math.hypot(E1,h);if(Y1<0.003)continue;let O1=Math.ceil(Y1/d);for(let L1=0;L1<O1;L1++)g.push([X1+E1*L1/O1,K1+h*L1/O1,f+Y1*L1/O1]);f+=Y1}if(f)g.push([...j.at(-1),f]);return g.map(([x,X1,K1],_1)=>{let k1=g[Math.max(0,_1-1)],E1=g[Math.min(g.length-1,_1+1)],h=E1[0]-k1[0],Y1=E1[1]-k1[1],O1=Math.hypot(h,Y1)||1;return{x,z:X1,d:K1,nx:-Y1/O1,nz:h/O1}})}function Q1(j,d,g){let f=j.x+d*j.nx,x=j.z+d*j.nz;return[f,g===null?V(f,x):g,x]}function j1(j,d,g){let f={};for(let x of["x","z","nx","nz","d"])f[x]=j[x]+(d[x]-j[x])*g;return f}function z1(j,d,g,f,x,X1,K1=0,_1=null){let k1=E8(x);for(let E1=1;E1<d.length;E1++){let h=d[E1-1],Y1=d[E1];if(Y1.d<=h.d)continue;for(let O1=h.d;O1<Y1.d-0.00001;){let L1=_1?_1[0]+_1[1]:1,g1=O1-Math.floor((O1+0.0000001)/L1)*L1,D2=!_1||g1<_1[0]-0.0000001,s1=_1?Math.min(Y1.d,O1-g1+(D2?_1[0]:L1)):Y1.d;if(D2){let r1=j1(h,Y1,(O1-h.d)/(Y1.d-h.d)),I2=j1(h,Y1,(s1-h.d)/(Y1.d-h.d)),b1=[[r1,-1],[r1,1],[I2,1],[I2,-1]].map(([k2,B2])=>{let O2=Q1(k2,g+B2*f/2,null);return O2[1]+=X1,O2});e(j,...b1,k1,K1)}O1=s1}}}function F1(j,d,g,f,x){let X1=new C2.Vector3(...d),K1=new C2.Vector3(...g),_1=K1.clone().sub(X1).normalize(),k1=new C2.Vector3().crossVectors(_1,Math.abs(_1.y)>0.9?new C2.Vector3(1,0,0):new C2.Vector3(0,1,0)).normalize().multiplyScalar(f/2),E1=new C2.Vector3().crossVectors(_1,k1).normalize().multiplyScalar(f/2),h=(g1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([D2,s1])=>g1.clone().addScaledVector(k1,D2).addScaledVector(E1,s1).toArray()),Y1=h(X1),O1=h(K1),L1=E8(x);for(let g1=0;g1<4;g1++)e(j,Y1[g1],Y1[(g1+1)%4],O1[(g1+1)%4],O1[g1],L1);e(j,...O1,L1)}let d1=new DataView(p);for(let j=0;j<d1.byteLength;j+=14){let d=d1.getUint16(j+12,!0),g=[0,4,8].map((f)=>J1(d1.getInt16(j+f,!0)/16,d1.getInt16(j+f+2,!0)/16,0.032));Z1(W,...g,E8(d===1?_5:d===4?"#a09b90":w6),d)}let u1=new DataView(E);for(let j=0;j<u1.byteLength;j+=40){if(u1.getUint8(j+39))continue;let d=[0,12,24].map((g)=>[0,4,8].map((f)=>u1.getFloat32(j+g+f,!0)));Z1(W,...d,[36,37,38].map((g)=>u1.getUint8(j+g)/255))}function o1(j,d){let g=1;while(g<j.length-1&&j[g].d<d)g++;let f=j[g-1],x=j[g];return j1(f,x,C2.MathUtils.clamp((d-f.d)/(x.d-f.d),0,1))}function i1(j,d,g=0){let f=z3[j];z1(W,d,g,f.width,f.color||o8,f.lift??0.158,0,f.pattern)}function A1(j,d,g){for(let[f,x]of I5(I1(j,1),o1,d,g))z1(W,I1(f,1),0,x,"#dedbcc",0.162)}function J(j,d,g){let f=C2.ShapeUtils.triangulateShape(j.map(([x,X1])=>new C2.Vector2(x,X1)),[]);for(let x of f)Z1(W,...x.map((X1)=>J1(...j[X1],g)),E8(d))}let F=K.sections,v=(j)=>K.openings.some(([d,g])=>j>=d&&j<=g);function O(j,d,g){return J1(j,d,g)}function b(j,d){if(d<F[0][0]||d>F.at(-1)[0])return!1;let g=Math.min(F.length-1,Math.round((d-F[0][0])/2));return j>=F[g][1]-0.45&&j<=F[g][3]+0.45}function c(j,d){let g=j.findIndex((K1)=>K1[0]>=d);if(g<=0)return g===0?j[0]:j.at(-1);let f=j[g-1],x=j[g],X1=(d-f[0])/(x[0]-f[0]);return f.map((K1,_1)=>K1+(x[_1]-K1)*X1)}let w=K.junction.verges;for(let j=1;j<F.length;j++){let[d,g,,f]=F[j-1],[x,X1,,K1]=F[j];if(d<w[0][0]||x>w.at(-1)[0]||v((d+x)/2))continue;let[,_1,k1]=c(w,d),[,E1,h]=c(w,x);for(let[Y1,O1,L1,g1]of[[_1,g,X1,E1],[f,k1,h,K1]])e(W,J1(Y1,d,0.052),J1(O1,d,0.052),J1(L1,x,0.052),J1(g1,x,0.052),E8("#9a958b"),2)}for(let j of K.sides){let d=I1(j.points,1.7),g=j.kind==="footway",f=j.kind==="cycleway";z1(W,d,0,g?2.45:f?3.1:4.4,g?"#9c968c":f?"#878883":_5,0.067,g?2:1)}for(let j=1;j<F.length;j++){let[d,g,f,x]=F[j-1],[X1,K1,_1,k1]=F[j],E1=(h,Y1,O1,L1,g1,D2,s1)=>{let r1=Math.max(1,Math.ceil(Math.max(Math.abs(Y1-h),Math.abs(O1-L1))/2));for(let I2=0;I2<r1;I2++){let b1=I2/r1,k2=(I2+1)/r1;e(W,O(h+(Y1-h)*b1,d,g1),O(h+(Y1-h)*k2,d,g1),O(L1+(O1-L1)*k2,X1,g1),O(L1+(O1-L1)*b1,X1,g1),E8(D2),s1)}};if(E1(g,f,_1,K1,0.09,"#767875",1),E1(f,x,k1,_1,0.09,"#777975",1),!v((d+X1)/2))E1(f-0.22,f+0.22,_1+0.22,_1-0.22,0.16,"#c2baa1",0),E1(g-0.16,g+0.1,K1+0.1,K1-0.16,0.12,"#a8a596",0),E1(x-0.1,x+0.16,k1+0.16,k1-0.1,0.12,"#a8a596",0);if(j%28===0&&!v(d))for(let[h,Y1]of[[(g+f)/2,1],[(f+x)/2,-1]]){let O1=(g1,D2)=>J1(h+D2,d+Y1*g1,0.18),L1=E8("#afd6d9");e(H,O1(-1.9,-0.18),O1(-1.9,0.18),O1(0.3,0.18),O1(0.3,-0.18),L1),Z1(H,O1(0.3,-0.72),O1(0.3,0.72),O1(2,0),L1)}}for(let j of K.markings)if(j.type==="crosswalk")A1(j.points,j.depth,j.axis);else if(j.type==="arrow")J(J0(j),o8,0.16);else i1(j.type,I1(j.points,1.4));let s={profile:I1,atDistance:o1,flat:J1,crossing:A1,polygon:J,link:(j,d,g,f)=>z1(W,I1(j,1.8),0,d,g,0.068,f),stroke:(j,d)=>i1(j,I1(d,1.4)),beam:(j,d,g,f)=>F1(W,j,d,g,f),quad:(j,d,g,f,x)=>e(W,j,d,g,f,E8(x)),band:(j,d,g,f,x,X1,K1)=>{let _1=Math.max(1,Math.ceil(Math.max(Math.hypot(d[0]-j[0],d[1]-j[1]),Math.hypot(g[0]-f[0],g[1]-f[1]))/2)),k1=(E1,h,Y1)=>J1(E1[0]+(h[0]-E1[0])*Y1/_1,E1[1]+(h[1]-E1[1])*Y1/_1,X1);for(let E1=0;E1<_1;E1++)e(W,k1(j,d,E1),k1(j,d,E1+1),k1(f,g,E1+1),k1(f,g,E1),E8(x),K1)},guideArrow:(j,d)=>{let g=J0({center:j,direction:d,length:3.6,movement:"through"}),f=C2.ShapeUtils.triangulateShape(g.map(([x,X1])=>new C2.Vector2(x,X1)),[]);for(let x of f)Z1(H,...x.map((X1)=>J1(...g[X1],0.18)),E8("#afd6d9"))}};D5(I.citySections,s),U5(I.campusStreets,s);function G1(j,d){return I.citySections.some((g)=>{let[f,x]=g.axis==="x"?[j,d]:[d,j];if(f<g.sections[0][0]||f>g.sections.at(-1)[0])return!1;let[,X1,,,K1]=c(g.sections,f);return x>=X1-1&&x<=K1+1&&g.crossingStations.some((_1)=>Math.abs(_1-f)<9)})}for(let{p:j,axis:d,width:g}of I.crossings){let[f,x]=j,[X1,K1]=d,_1=-K1,k1=X1;if(b(f,x)||G1(f,x))continue;A1([[f-_1*g/2,x-k1*g/2],[f+_1*g/2,x+k1*g/2]],3.3)}for(let j of I.imagePaint.filter((d)=>!b(...d.points[0])))z1(W,I1(j.points),0,j.width,j.color,0.121);for(let[,j]of I.curbs){let d=I1(j,1);for(let g=1;g<d.length;g++){let f=d[g-1],x=d[g];F1(W,[f.x,V(f.x,f.z)+0.12,f.z],[x.x,V(x.x,x.z)+0.12,x.z],0.145,"#bab6a6")}}let H1=[];for(let{p:j,axis:d,width:g}of I.signals){if(H1.some((E1)=>Math.hypot(E1[0]-j[0],E1[1]-j[1])<9))continue;H1.push(j);let[f,x]=d,X1=j[1]+f*(g/2+0.8),K1=j[0]-x*(g/2+0.8);if(b(...j)){let[,E1,,h]=c(F,X1);K1=x>0?E1-0.7:h+0.7}let _1=V(K1,X1);F1(W,[K1,_1,X1],[K1,_1+4.5,X1],0.14,k3);let k1=[K1+x*2.8,_1+4.35,X1-f*2.8];F1(W,[K1,_1+4.35,X1],k1,0.13,k3),F1(W,[k1[0],k1[1]-0.72,k1[2]],k1,0.3,"#404845");for(let E1=0;E1<3;E1++){let h=[k1[0]-f*0.17,k1[1]-0.13-0.23*E1,k1[2]-x*0.17];F1(W,h,[h[0]-f*0.05,h[1],h[2]-x*0.05],0.13,["#ad7465","#a79764","#688b75"][E1])}}let T1=new Map,P1=(j)=>j.join(",");for(let j of I.bridges.filter((d)=>d.part==="span")){let d=Math.max(...j.points.map(([g,f])=>V(g,f)))+5.15;for(let g of j.points)T1.set(P1(g),d)}for(let j of I.bridges){let d=j.part==="stairs",g=j.points,f=I1(g,d?0.38:1.4);if(!f.length)continue;let x=f.at(-1).d,X1=T1.get(P1(g[0]))??V(...g[0])+5.15,K1=V(...g.at(-1))+0.1,_1=Math.max(1,Math.round((X1-K1)/0.155)),k1=(h)=>d?X1+(K1-X1)*Math.round(h/x*_1)/_1:X1,E1=-10;for(let h=0;h<f.length;h++){let Y1=f[h],O1=k1(Y1.d);if(h){let L1=f[h-1],g1=k1(L1.d),D2=E8("#aea99b"),s1=j.width/2,r1=Q1(L1,-s1,g1),I2=Q1(L1,s1,g1),b1=Q1(Y1,s1,g1),k2=Q1(Y1,-s1,g1);if(e(W,r1,I2,b1,k2,D2),d&&g1!==O1)e(W,k2,b1,Q1(Y1,s1,O1),Q1(Y1,-s1,O1),E8("#877f70"));for(let B2 of[-1,1]){let O2=B2*s1;e(W,Q1(L1,O2,g1),Q1(Y1,O2,g1),Q1(Y1,O2,O1-0.38),Q1(L1,O2,g1-0.38),E8("#837d70"));for(let _2 of[0.52,1.08])F1(W,Q1(L1,O2,g1+_2),Q1(Y1,O2,O1+_2),0.078,k3)}}if(Y1.d-E1>=2.05||h===f.length-1){for(let L1 of[-1,1])F1(W,Q1(Y1,L1*j.width/2,O1),Q1(Y1,L1*j.width/2,O1+1.08),0.086,k3);E1=Y1.d}}if(!d)for(let h of[f[0],f.at(-1)])F1(W,[h.x,V(h.x,h.z),h.z],[h.x,X1-0.38,h.z],0.6,"#959184")}for(let[j,d]of I.sportsPaint)z1(Y,I1(d,1.65),0,j,o8,0.082);for(let[j,d,g,f]of I.goals){let x=V((j[0]+d[0])/2,(j[1]+d[1])/2)+0.055,X1=(K1,_1,k1=0)=>[K1[0]-g[0]*k1,x+_1,K1[1]-g[1]*k1];for(let K1 of[j,d])F1(Y,X1(K1,0),X1(K1,f),0.1,o8),F1(Y,X1(K1,f),X1(K1,f*0.77,1.1),0.07,o8),F1(Y,X1(K1,f*0.77,1.1),X1(K1,0,1.5),0.07,o8);F1(Y,X1(j,f),X1(d,f),0.1,o8),F1(Y,X1(j,f*0.77,1.1),X1(d,f*0.77,1.1),0.07,o8)}let w1=new Map;for(let j of G.values()){if(!w1.has(j.group))w1.set(j.group,[]);w1.get(j.group).push({position:j.p,tint:j.c,surface:j.k})}for(let[j,d]of w1)r.push(R3(j,V1,d,{position:3,tint:3,surface:1}));for(let j of r)j.setWide(t);for(let j of[W,Y])j.traverse((d)=>{if(d.isMesh)d.renderOrder=q3});G.clear(),Q()}return y}import*as V3 from"three";function E5($,X,Q,N,I,K,M){let B=window.CAMPUS,D=[],V=new V3.Vector3,W=null;function Y(E){if(!M||E.button>0)return;W={id:E.currentTarget.dataset.id,x:E.clientX,y:E.clientY,pointer:E.pointerId},M.dispatchEvent(new PointerEvent("pointerdown",E)),E.preventDefault()}addEventListener("pointerup",(E)=>{if(!W||E.pointerId!==W.pointer)return;let{id:Z1,x:J1,y:e}=W;if(W=null,Z1&&Math.hypot(E.clientX-J1,E.clientY-e)<6)setTimeout(()=>I(Z1))},!0),addEventListener("pointercancel",()=>{W=null});let H=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function G(E){let Z1=X.get(E.id);if(Z1){let e=E.campus==="thu"&&E.point;return new V3.Vector3(e?e[0]:Z1.origin[0],Z1.bounds[4]+1.3,e?e[1]:Z1.origin[2])}let J1=E.point;if(!J1){let e=(E.x-B.screenOrigin[0])/2.1213203436,V1=(E.y-B.screenOrigin[1])/1.0606601718;J1=[(e+V1)/2,(V1-e)/2]}return new V3.Vector3(J1[0],N.height(...J1)+0.5,J1[1])}let _={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},P=Object.fromEntries(Object.entries(_).filter(([,E])=>E)),S=new Map;for(let E of $.values()){let Z1=G(E);if(!Number.isFinite(Z1.x)||!Number.isFinite(Z1.z))continue;let J1=H.indexOf(E.district);S.set(E.id,{id:E.id,name:E.name,short:P[E.id],district:E.district,pt:Z1,rank:Q.has(E.id)||E.major?-1:J1<0?6:J1,known:!["未命名","待核","未核名","地图单体"].some((e)=>E.name.includes(e)),source:E.source,title:[E.name,...E.aliases||[]].join(" · ")})}let z=new Map,U=new Map,A=(E,Z1)=>Math.floor(E/30)+","+Math.floor(Z1/30);for(let E of S.values()){let Z1=A(E.pt.x,E.pt.z);if(!U.has(Z1))U.set(Z1,[]);U.get(Z1).push(E)}for(let E of S.values()){let Z1=Math.floor(E.pt.x/30),J1=Math.floor(E.pt.z/30);for(let e=-1;e<=1;e++)for(let V1=-1;V1<=1;V1++)for(let I1 of U.get(Z1+e+","+(J1+V1))||[]){if(I1===E||E.name.length<2||I1.name.length<2||!(E.name.includes(I1.name)||I1.name.includes(E.name)))continue;if((E.pt.x-I1.pt.x)**2+(E.pt.z-I1.pt.z)**2>900)continue;if(!z.has(E.id))z.set(E.id,[]);z.get(E.id).push(I1.id)}}let q=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],R=[...S.values()].sort((E,Z1)=>E.rank-Z1.rank),k=q.map(([E,Z1])=>S.has(E)?{...S.get(E),name:Z1||S.get(E).name,priority:!0}:null).filter(Boolean),T=new Set(k.map((E)=>E.id)),m=R.filter((E)=>$.get(E.id)?.major&&!T.has(E.id)),r=420,t={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},a=[...S.values()].filter((E)=>E.known&&((E.id in _)||(E.district in t))&&!T.has(E.id)&&E.name.length>=2&&E.name.length<=12).map((E)=>({...E,weight:E.id in _?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(E.name)?0.8:t[E.district]})),y=N.info.labels.map(([E,Z1,J1])=>({pt:new V3.Vector3(E,J1-N.info.datum+0.12,Z1),n:J1,name:J1+" m"})),o=N.info.laser.map(([E,Z1,J1,e,V1,I1,Q1])=>({pt:new V3.Vector3(E,N.height(E,Z1)+0.3,Z1),name:J1.toFixed(2)+" m · "+e,title:V1+" · "+I1+" · "+Q1}));function p(E,Z1,J1,e,V1){let{clientWidth:I1,clientHeight:Q1}=Z1,j1=V1.density==="major",z1=[],F1=new Set,d1=new Set,u1=0,o1=I1<600,i1=I1<600?12:28,A1=I1<600?42:55;function J(w,s,G1=!1){if(!w)return;if(V.copy(w.pt),V1.flat&&s==="name")V.y=N.height(V.x,V.z)+0.5;if(V.project(E),V.z<-1||V.z>1||Math.abs(V.x)>1||V.y<-1||!G1&&V.y>1)return;let H1=s==="minor";if(H1)s="name";let T1=H1?o1?10:12:s==="name"?o1?10.5:13:s==="zone"?12:6.5,P1=s==="name"?G1?18:6:16,w1=(V.x+1)*I1/2,j=G1?Math.max(40,(1-V.y)*Q1/2):(1-V.y)*Q1/2,d=(w.name.length*T1+P1)/2;if(w1<d||w1>I1-d||j<23||j>Q1-8)return;if(!G1&&j1&&s==="name"&&(j<Math.min(80,Q1*0.16)||j>Q1-Math.min(95,Q1*0.12)))return;let g=H1?6:j1?i1:4,f=H1?26:j1?A1:25;if(!G1&&(F1.has(w.name)||z.get(w.id)?.some((E1)=>d1.has(E1))||z1.some(([E1,h,Y1])=>Math.abs(E1-w1)<Y1+d+g&&Math.abs(h-j)<f)))return;let x=D[u1];if(!x)x=document.createElement("button"),x.type="button",x.onpointerdown=Y,x.onclick=(E1)=>{if((!M||E1.detail===0)&&x.dataset.id)I(x.dataset.id)},D.push(x),K.append(x);if(u1++,x.hidden)x.hidden=!1;let X1=s==="name"?"marker"+(w.id===e?" selected":H1?" minor":""):"height-label "+s;if(x.className!==X1)x.className=X1;if(x.textContent!==w.name)x.textContent=w.name;let K1=w.title||w.name,_1=w.id||"",k1=s==="name"?0:-1;if(x.title!==K1)x.title=K1;if(x.dataset.id!==_1)x.dataset.id=_1;if(x.tabIndex!==k1)x.tabIndex=k1;if(x.style.translate=Math.round(w1)+"px "+Math.round(j)+"px",z1.push([w1,j,d]),s==="name"){if(F1.add(w.name),w.id)d1.add(w.id)}}let F=V1.density!=="none";if(F&&V1.zones)for(let w of V1.zones)J(w,"zone");if(F){let w=S.get(e),s=V1.focusPin?.id===e?V1.focusPin.pt:null,G1=w&&V1.top?.(e);J(w&&s?{...w,pt:s}:w&&G1>w.pt.y-1.3?{...w,pt:w.pt.clone().setY(G1+1.3)}:w,"name",!0)}if(V1.laser)for(let w of o)J(w,"laser");if(V1.contours){for(let w of y)if(w.n%V1.interval===0)J(w,"contour")}let v=X.get(e)?.bounds||$.get(e)?.bounds,O=v?(w)=>w.x>v[0]-4&&w.x<v[3]+4&&w.z>v[2]-4&&w.z<v[5]+4:()=>!1,b=R;if(V1.density==="major"){for(let w of m)V.copy(w.pt).project(E),w.distance=V.x**2+V.y**2;b=[...k,...m.sort((w,s)=>w.distance-s.distance)]}let c=Math.max(4,Math.min(10,Math.round(I1*Q1/60000)+1));if(F)for(let w of b){if(V1.density==="major"&&F1.size>=c)break;if(!w.known||w.id===e||O(w.pt)||!w.priority&&(J1>680&&w.rank>4||J1>350&&w.rank>7))continue;J(w,"name")}if(F&&V1.density==="major"&&J1<r){let w=J1*1.3,s=V1.center?.x??0,G1=V1.center?.z??0,H1=[];for(let w1 of a){if(J1>260&&w1.weight>0.3||Math.abs(w1.pt.x-s)>w||Math.abs(w1.pt.z-G1)>w||d1.has(w1.id)||w1.id===e||O(w1.pt))continue;if(V.copy(w1.pt).project(E),Math.abs(V.x)>0.92||Math.abs(V.y)>0.92)continue;H1.push([w1.weight+Math.hypot(V.x,V.y*0.8),w1])}H1.sort((w1,j)=>w1[0]-j[0]);let T1=I1<600?5:9,P1=0;for(let[,w1]of H1){if(P1>=T1)break;let j=u1;if(J(w1.short?{...w1,name:w1.short}:w1,"minor"),u1>j)P1++}}for(let w=u1;w<D.length;w++)if(!D[w].hidden)D[w].hidden=!0}return{render:p,anchor:G}}import{Controls as g6,MOUSE as G3,Quaternion as P5,Spherical as F5,TOUCH as W3,Vector2 as g8,Vector3 as f8,Plane as b6,Ray as v6,MathUtils as x6}from"three";var O5={type:"change"},Q0={type:"start"},R5={type:"end"},w3=new v6,C5=new b6,y6=Math.cos(70*x6.DEG2RAD),c2=new f8,G8=2*Math.PI,R2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},X0=0.000001;class K0 extends g6{constructor($,X=null){super($,X);if(this.state=R2.NONE,this.enabled=!0,this.target=new f8,this.cursor=new f8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:G3.ROTATE,MIDDLE:G3.DOLLY,RIGHT:G3.PAN},this.touches={ONE:W3.ROTATE,TWO:W3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new f8,this._lastQuaternion=new P5,this._lastTargetPosition=new f8,this._quat=new P5().setFromUnitVectors($.up,new f8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new F5,this._sphericalDelta=new F5,this._scale=1,this._panOffset=new f8,this._rotateStart=new g8,this._rotateEnd=new g8,this._rotateDelta=new g8,this._panStart=new g8,this._panEnd=new g8,this._panDelta=new g8,this._dollyStart=new g8,this._dollyEnd=new g8,this._dollyDelta=new g8,this._dollyDirection=new f8,this._mouse=new g8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=u6.bind(this),this._onPointerDown=f6.bind(this),this._onPointerUp=h6.bind(this),this._onContextMenu=o6.bind(this),this._onMouseWheel=c6.bind(this),this._onKeyDown=d6.bind(this),this._onTouchStart=l6.bind(this),this._onTouchMove=n6.bind(this),this._onMouseDown=p6.bind(this),this._onMouseMove=m6.bind(this),this._interceptControlDown=i6.bind(this),this._interceptControlUp=s6.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(O5),this.update(),this.state=R2.NONE}update($=null){let X=this.object.position;if(c2.copy(X).sub(this.target),c2.applyQuaternion(this._quat),this._spherical.setFromVector3(c2),this.autoRotate&&this.state===R2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let Q=this.minAzimuthAngle,N=this.maxAzimuthAngle;if(isFinite(Q)&&isFinite(N)){if(Q<-Math.PI)Q+=G8;else if(Q>Math.PI)Q-=G8;if(N<-Math.PI)N+=G8;else if(N>Math.PI)N-=G8;if(Q<=N)this._spherical.theta=Math.max(Q,Math.min(N,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(Q+N)/2?Math.max(Q,this._spherical.theta):Math.min(N,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let I=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let K=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),I=K!=this._spherical.radius}if(c2.setFromSpherical(this._spherical),c2.applyQuaternion(this._quatInverse),X.copy(this.target).add(c2),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let K=null;if(this.object.isPerspectiveCamera){let M=c2.length();K=this._clampDistance(M*this._scale);let B=M-K;this.object.position.addScaledVector(this._dollyDirection,B),this.object.updateMatrixWorld(),I=!!B}else if(this.object.isOrthographicCamera){let M=new f8(this._mouse.x,this._mouse.y,0);M.unproject(this.object);let B=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),I=B!==this.object.zoom;let D=new f8(this._mouse.x,this._mouse.y,0);D.unproject(this.object),this.object.position.sub(D).add(M),this.object.updateMatrixWorld(),K=c2.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(K!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(K).add(this.object.position);else if(w3.origin.copy(this.object.position),w3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(w3.direction))<y6)this.object.lookAt(this.target);else C5.setFromNormalAndCoplanarPoint(this.object.up,this.target),w3.intersectPlane(C5,this.target)}else if(this.object.isOrthographicCamera){let K=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),K!==this.object.zoom)this.object.updateProjectionMatrix(),I=!0}if(this._scale=1,this._performCursorZoom=!1,I||this._lastPosition.distanceToSquared(this.object.position)>X0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>X0||this._lastTargetPosition.distanceToSquared(this.target)>X0)return this.dispatchEvent(O5),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return G8/60*this.autoRotateSpeed*$;else return G8/60/60*this.autoRotateSpeed}_getZoomScale($){let X=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*X)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,X){c2.setFromMatrixColumn(X,0),c2.multiplyScalar(-$),this._panOffset.add(c2)}_panUp($,X){if(this.screenSpacePanning===!0)c2.setFromMatrixColumn(X,1);else c2.setFromMatrixColumn(X,0),c2.crossVectors(this.object.up,c2);c2.multiplyScalar($),this._panOffset.add(c2)}_pan($,X){let Q=this.domElement;if(this.object.isPerspectiveCamera){let N=this.object.position;c2.copy(N).sub(this.target);let I=c2.length();I*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*I/Q.clientHeight,this.object.matrix),this._panUp(2*X*I/Q.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/Q.clientWidth,this.object.matrix),this._panUp(X*(this.object.top-this.object.bottom)/this.object.zoom/Q.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,X){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let Q=this.domElement.getBoundingClientRect(),N=$-Q.left,I=X-Q.top,K=Q.width,M=Q.height;this._mouse.x=N/K*2-1,this._mouse.y=-(I/M)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let X=this.domElement;this._rotateLeft(G8*this._rotateDelta.x/X.clientHeight),this._rotateUp(G8*this._rotateDelta.y/X.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let X=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(G8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);X=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-G8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);X=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(G8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);X=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-G8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);X=!0;break}if(X)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),Q=0.5*($.pageX+X.x),N=0.5*($.pageY+X.y);this._rotateStart.set(Q,N)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),Q=0.5*($.pageX+X.x),N=0.5*($.pageY+X.y);this._panStart.set(Q,N)}}_handleTouchStartDolly($){let X=this._getSecondPointerPosition($),Q=$.pageX-X.x,N=$.pageY-X.y,I=Math.sqrt(Q*Q+N*N);this._dollyStart.set(0,I)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let Q=this._getSecondPointerPosition($),N=0.5*($.pageX+Q.x),I=0.5*($.pageY+Q.y);this._rotateEnd.set(N,I)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let X=this.domElement;this._rotateLeft(G8*this._rotateDelta.x/X.clientHeight),this._rotateUp(G8*this._rotateDelta.y/X.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),Q=0.5*($.pageX+X.x),N=0.5*($.pageY+X.y);this._panEnd.set(Q,N)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let X=this._getSecondPointerPosition($),Q=$.pageX-X.x,N=$.pageY-X.y,I=Math.sqrt(Q*Q+N*N);this._dollyEnd.set(0,I),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let K=($.pageX+X.x)*0.5,M=($.pageY+X.y)*0.5;this._updateZoomParameters(K,M)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let X=0;X<this._pointers.length;X++)if(this._pointers[X]==$.pointerId){this._pointers.splice(X,1);return}}_isTrackingPointer($){for(let X=0;X<this._pointers.length;X++)if(this._pointers[X]==$.pointerId)return!0;return!1}_trackPointer($){let X=this._pointerPositions[$.pointerId];if(X===void 0)X=new g8,this._pointerPositions[$.pointerId]=X;X.set($.pageX,$.pageY)}_getSecondPointerPosition($){let X=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[X]}_customWheelEvent($){let X=$.deltaMode,Q={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(X){case 1:Q.deltaY*=16;break;case 2:Q.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)Q.deltaY*=10;return Q}}function f6($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function u6($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function h6($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(R5),this.state=R2.NONE;break;case 1:let X=this._pointers[0],Q=this._pointerPositions[X];this._onTouchStart({pointerId:X,pageX:Q.x,pageY:Q.y});break}}function p6($){let X;switch($.button){case 0:X=this.mouseButtons.LEFT;break;case 1:X=this.mouseButtons.MIDDLE;break;case 2:X=this.mouseButtons.RIGHT;break;default:X=-1}switch(X){case G3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=R2.DOLLY;break;case G3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=R2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=R2.ROTATE}break;case G3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=R2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=R2.PAN}break;default:this.state=R2.NONE}if(this.state!==R2.NONE)this.dispatchEvent(Q0)}function m6($){switch(this.state){case R2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case R2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case R2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function c6($){if(this.enabled===!1||this.enableZoom===!1||this.state!==R2.NONE)return;$.preventDefault(),this.dispatchEvent(Q0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(R5)}function d6($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function l6($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case W3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=R2.TOUCH_ROTATE;break;case W3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=R2.TOUCH_PAN;break;default:this.state=R2.NONE}break;case 2:switch(this.touches.TWO){case W3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=R2.TOUCH_DOLLY_PAN;break;case W3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=R2.TOUCH_DOLLY_ROTATE;break;default:this.state=R2.NONE}break;default:this.state=R2.NONE}if(this.state!==R2.NONE)this.dispatchEvent(Q0)}function n6($){switch(this._trackPointer($),this.state){case R2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case R2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case R2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case R2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=R2.NONE}}function o6($){if(this.enabled===!1)return;$.preventDefault()}function i6($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function s6($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as N1 from"three";import*as K8 from"three";function q5($,X,Q,N,I){let K=!1,M=null,B=0,D=new K8.Box3;for(let V of X.models)if(V.signs)D.expandByPoint(new K8.Vector3(...V.bounds.slice(0,3))),D.expandByPoint(new K8.Vector3(...V.bounds.slice(3)));return function(W){let Y=X.signTexture;if(!Y||M||K||Date.now()<B||!W.intersectsBox(D))return;K=!0,i2(Q+Y.file+"?v="+X.geometryRevision,{priority:"low"}).then((H)=>{H.anisotropy=8;let G=[],_=[];for(let z of X.models){let U=z.signs;if(!U)continue;for(let A=0;A<U.length;A+=5){for(let q=0;q<3;q++)G.push(z.origin[q]+U[A+q]/64);_.push(U[A+3]/(16*Y.size[0]),U[A+4]/(16*Y.size[1]))}}let P=new K8.BufferGeometry;P.setAttribute("position",new K8.Float32BufferAttribute(G,3)),P.setAttribute("uv",new K8.Float32BufferAttribute(_,2));let S=new K8.ShaderMaterial({uniforms:{...N,lettering:{value:H}},side:K8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          varying vec2 coord; varying vec3 world;
          void main(){coord=uv;world=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${o2}
          varying vec2 coord; varying vec3 world; uniform sampler2D lettering;
          void main(){
            vec4 ink=texture2D(lettering,coord);
            if(ink.a<.38)discard;
            vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
            gl_FragColor=vec4(sceneLight(ink.rgb,world,normal,.0,.55,.12),1.);
          }
        `});M=new K8.Mesh(P,S),x8(M,()=>{$.add(M),I()})},()=>{K=!1,B=Date.now()+5000})}}function T5($,X,Q,N,I){let K=null,M=null,B=null,D,V=[],W=new Map;function Y(_){for(let P of _)N(P)}function H(){clearTimeout(D),B?.terminate(),B=null,Y(V),V=[]}function G(_){if(_!==null&&Date.now()<(W.get(_)||0))_=null;if(_===M)return;if(H(),M=_,K)Y(K.meshes),K=null;if(_===null)return;D=setTimeout(()=>{let P=$[_],S=P.parts,z=0;B=new Worker("orbit-worker.js");let U=()=>{W.set(_,Date.now()+30000),H(),M=null,I()};function A(){let[q,R]=S[z];B.postMessage({key:_,url:"art/3d/parts/"+P.file+"-"+q+".bin.gz"+X,roofs:!0,groups:[[{index:_,origin:P.origin,offset:0,count:R,retint:P.retint}]]})}B.onerror=U,B.onmessage=({data:q})=>{if(q.error){U();return}if(q.batch){let R=Q(q.batch);R.visible=!1,V.push(R)}if(q.done&&++z===S.length){K={index:_,meshes:V},V=[],B.terminate(),B=null;for(let R of K.meshes)R.visible=!0;I()}else if(q.done)A()},A()},180)}return{update:G,showing:(_)=>K?.index===_,requested:()=>M,meshes:()=>K?.meshes||[]}}import*as O8 from"three";var S5={},Y0=6,j5=14;function g3(){return 0}function B0($){let X=(Q)=>{let N=g3(Q)>0;if(N==="FACADES"in $.defines)return;if(N)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};X(u2.tier),s2(X)}function r6($,X){let Q=S5[X.includes("tsinghua")?"thu":"pku"]||{},N=new Float32Array($.length*Y0*4);for(let[K,M]of $.entries()){let B=Q[M.id];if(!B)continue;let D=K*Y0*4,V=B.ent||[],W=V[0]||[0,0,-1,0],Y=V[1]||[0,0,-1,0];N.set([M.bounds[1],B.fh,B.g,B.st],D),N.set([B.wall[0]/255,B.wall[1]/255,B.wall[2]/255,B.sty+16*(B.flat||0)],D+4),N.set([B.w[0],B.w[1],B.w[2],B.w[3]],D+8),N.set([B.frame[0]/255,B.frame[1]/255,B.frame[2]/255,B.px],D+12),N.set([B.pz,W[0],W[1],W[2]*8+W[3]],D+16);let H=B.base?(B.base[0]>>3<<10|B.base[1]>>3<<5|B.base[2]>>3)*4+(B.bs||1):0;N.set([Y[0],Y[1],Y[2]*8+Y[3],H],D+20)}let I=new O8.DataTexture(N,Y0,$.length,O8.RGBAFormat,O8.FloatType);return I.needsUpdate=!0,I}function z5($,X){let Q={facadeTex:{value:r6($,X)},facadeLevel:{value:g3(u2.tier)}};return s2((N)=>{Q.facadeLevel.value=g3(N)}),Q}var k5=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,w5=`
flat varying float fOwner;
uniform sampler2D facadeTex;
uniform float facadeLevel;
vec4 fA,fB,fC,fD,fE,fF;
float facadeHash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
// Antialiased box coverage: 1 inside the rectangle, soft edges one footprint wide.
float facadeBox(vec2 d,vec2 hs,float aa){
  vec2 c=smoothstep(hs+aa,hs-aa,abs(d));
  return c.x*c.y;
}
struct Facade{vec3 rgb;float glass;float lit;float door;};
// paint = original voxel colour, rgb = colour after grain/micro detail.
Facade facadeShade(vec3 paint,vec3 rgb,vec3 world,vec3 n,float sw,float footprint){
  Facade f;f.rgb=rgb;f.glass=0.;f.lit=-1.;f.door=0.;
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${j5}.)return f;
  int row=int(fOwner+.5);
  fA=texelFetch(facadeTex,ivec2(0,row),0);
  if(fA.w<.5)return f;
  fB=texelFetch(facadeTex,ivec2(1,row),0);fC=texelFetch(facadeTex,ivec2(2,row),0);
  fD=texelFetch(facadeTex,ivec2(3,row),0);fE=texelFetch(facadeTex,ivec2(4,row),0);
  fF=texelFetch(facadeTex,ivec2(5,row),0);
  vec3 a=abs(n);
  bool xFace=a.x>a.z;
  float u=xFace?world.z:world.x;
  float phase=xFace?fE.x:fD.w;
  float v=world.y-fA.x;
  float ground=fA.z,storeyH=fA.y,storeys=fA.w;
  float bay=fC.x,winW=fC.y,winH=fC.z,sill=fC.w;
  int style=int(mod(fB.w+.5,16.));
  // Flat repaint keeps half the material grain so rendered walls do not look quilted.
  vec3 wall=fB.rgb+(rgb-paint)*.5;
  bool flatWall=fB.w>=16.||sw==12.||sw==13.;
  if(!flatWall)wall=rgb;
  if(style==5)wall=mix(wall,fB.rgb,.5);
  if(fF.w>0.){
    float packed=floor(fF.w/4.),baseStoreys=fF.w-packed*4.;
    vec3 baseRGB=vec3(floor(packed/1024.),floor(mod(packed,1024.)/32.),mod(packed,32.))/31.;
    if(v<fA.z+(baseStoreys-1.)*fA.y-.02)wall=baseRGB+(rgb-paint)*.5;
  }
  // Grid fade: once the window is a couple of pixels wide draw the average instead.
  float fade=1.-smoothstep(winW*.18,winW*.55,footprint);
  if(fade<=0.){
    float cover=winW*min(winH,storeyH-.6)/(bay*storeyH);
    f.rgb=mix(wall,fB.rgb*.55,cover*.9);f.glass=cover*.6;return f;
  }
  float aa=max(footprint*.8,.01);
  // Storey index: a taller ground storey, then regular floors, parapet above the last.
  float fi=v<ground?0.:1.+floor((v-ground)/storeyH);
  float sBase=fi<.5?0.:ground+(fi-1.)*storeyH;
  float sH=fi<.5?ground:storeyH;
  float dv=v-sBase;
  float ci=floor((u-phase)/bay+.5);
  float du=u-phase-ci*bay;
  bool parapet=fi>=storeys-.5 && v>sBase+sH-.05 || v>ground+storeyH*(storeys-1.)+.02;
  // Entrances: a door replaces the ground-floor window on the matching wall.
  float dir=xFace?(n.x>0.?0.:1.):(n.z>0.?3.:4.);
  float doorMask=0.,doorHalf=0.,doorU=0.;
  for(int k=0;k<2;k++){
    vec4 e=k==0?vec4(fE.yzw,0.):vec4(fF.xyz,0.);
    float code=e.z;if(code<0.)continue;
    float edir=floor(code/8.),ew=code-edir*8.;
    if(abs(edir-dir)>.5)continue;
    float eu=xFace?e.y:e.x;
    float m=facadeBox(vec2(u-eu,v-1.4),vec2(ew*.5,1.4),aa);
    if(m>doorMask){doorMask=m;doorHalf=ew*.5;doorU=eu;}
    float beside=facadeBox(vec2(u-eu,v-1.6),vec2(ew*.5+.9,1.8),aa);
    if(beside>0.&&fi<.5)du=99.;      // no window right beside the door
  }
  vec3 frame=fD.rgb;
  vec3 col=wall;
  // Ground-floor base course: stone plinth or darker band under the first windows.
  if(v<.55 && style!=1)col=mix(col,col*vec3(.78,.78,.80),facadeBox(vec2(0.,v-.275),vec2(99.,.275),aa));
  if(!parapet){
    float wH=fi<.5?min(winH*1.25,sH-sill-.5):min(winH,sH-sill-.3);
    float wW=winW;
    if(style==5){wW=bay-.28;}                  // curtain wall: glazing band between slim piers
    vec2 d=vec2(du,dv-sill-wH*.5);
    vec2 hs=vec2(wW*.5,wH*.5);
    float opening=facadeBox(d,hs,aa);
    if(opening>0.){
      // Window surround / sill: white or red reveal for the brick styles.
      float surround=facadeBox(d,hs+.13,aa)-opening;
      float inner=facadeBox(d,hs-.07,aa);
      vec3 glassBase=mix(vec3(.30,.36,.40),vec3(.40,.46,.50),facadeHash(vec2(ci,fi)+fA.xy));
      float h=facadeHash(vec2(ci*3.1,fi*7.7)+fB.xy);
      vec3 room=glassBase;
      if(facadeLevel>1.5){
        // Curtains and blinds behind some of the glass.
        float curtain=step(.80,h);
        float blind=step(.93,h);
        float drop=smoothstep(-.1,.1,(d.y+hs.y)-(wH*(.35+.5*fract(h*13.))));
        room=mix(room,vec3(.62,.58,.52),curtain*(1.-drop)*.6);
        // Slats only while they resolve; further out a blind is a flat pale panel.
        float slats=mix(.5,.5+.5*sin(d.y*62.),1.-smoothstep(.02,.05,footprint));
        room=mix(room,mix(vec3(.56,.55,.52),vec3(.70,.69,.66),slats),blind*.7);
        // Mullions: a centre post on paired leaves, a transom on tall openings.
        float mull=0.;
        if(wW>1.15)mull=max(mull,facadeBox(vec2(d.x,0.),vec2(.035,99.),aa));
        if(style==5)mull=max(mull,facadeBox(vec2(fract(d.x/1.4+.5)-.5,0.)*vec2(1.4,1.),vec2(.03,99.),aa));
        if(wH>(style==1?1.45:1.7))mull=max(mull,facadeBox(vec2(0.,d.y-hs.y*.3),vec2(99.,.035),aa));
        room=mix(room,frame,mull*inner);
      }
      vec3 win=mix(frame,room,inner);
      col=mix(col,win,opening);
      f.glass=inner*(1.-((facadeLevel>1.5&&h>.93)?.6:0.));
      f.lit=step(.42,facadeHash(vec2(ci*5.3,fi*2.9)+fB.zw));
      if(facadeLevel>1.5&&(style==1||style==2||style==6))col=mix(col,frame*(style==1?.85:1.),surround*.9);
    }
    // Sill ledge with its shadow line, and storey bands; the low tier skips both.
    if(facadeLevel>1.5){
      float ledge=facadeBox(vec2(du,dv-sill+.06),vec2(wW*.5+.12,.06),aa);
      float ledgeShade=facadeBox(vec2(du,dv-sill-.08),vec2(wW*.5+.12,.05),aa);
      if(style!=5){col=mix(col,mix(frame,wall,.45)*1.04,ledge*.65);col=mix(col,col*.88,ledgeShade*(1.-opening));}
      // Storey bands for 1990s tile and office blocks.
      if((style==4||style==7)&&fi>.5)col=mix(col,col*.90,facadeBox(vec2(0.,dv-.12),vec2(99.,.12),aa));
    }
  }
  if(doorMask>0.){
    float dframe=facadeBox(vec2(u-doorU,v-1.4),vec2(doorHalf-.09,1.33),aa);
    vec3 leaf=style==1||style==3?vec3(.36,.24,.16):vec3(.25,.29,.32);
    vec3 door=mix(frame*.8,leaf,dframe);
    if(facadeLevel>1.5 && doorHalf>1.3)door=mix(door,frame*.8,facadeBox(vec2(u-doorU,0.),vec2(.03,99.),aa)*dframe);
    col=mix(col,door,doorMask);
    f.glass=max(f.glass,dframe*doorMask*(style==1||style==3?0.:.9));
    f.door=doorMask;f.lit=max(f.lit,doorMask);
  }
  f.rgb=mix(wall,col,fade);
  f.glass*=fade;
  return f;
}
// Glass after lighting: sky reflection by Fresnel, a sun glint, and warm rooms at night.
vec3 facadeGlass(vec3 lit,vec3 world,vec3 n,Facade f,vec3 sky,vec3 beam,vec3 sun,float dark,float physical){
  if(f.glass<=0.001)return lit;
  vec3 view=normalize(cameraPosition-world);
  float fres=.05+.40*pow(1.-max(dot(n,view),0.),3.);
  vec3 reflection=sky*(.55+.45*max(0.,n.y+.4))*(1.-dark*.8);
  vec3 halfVec=normalize(sun+view);
  reflection+=beam*pow(max(0.,dot(n,halfVec)),40.)*.6*(1.-dark);
  vec3 colour=mix(lit,reflection,fres*f.glass*physical);
  if(dark>0.&&f.lit>=0.){
    vec3 warm=mix(vec3(.66,.44,.22),vec3(.56,.52,.40),facadeHash(world.xz));
    colour+=f.glass*dark*(f.lit*.9+.08)*warm;
  }
  return colour;
}`;function g5($,X,Q){let I=(S5[Q.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!I||!I.ent||g3(u2.tier)===0)return null;let K=[],M=[],B=[0.8,0.79,0.76],D=[0.7,0.69,0.66];function V(Y,H,G,_,P,S,z){let U=[[Y,H,G],[_,H,G],[_,P,G],[Y,P,G],[Y,H,S],[_,H,S],[_,P,S],[Y,P,S]],A=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[q,R,k,T]of A)for(let m of[q,R,k,q,k,T])K.push(...U[m]),M.push(z[0]*255,z[1]*255,z[2]*255,j5)}for(let[Y,H,G,_]of I.ent){let T=function(m,r,t,a,y,o,p){let E=[Y+z*m+P*t,Y+z*r+P*t,Y+z*r+P*a,Y+z*m+P*a],Z1=[H+U*m+S*t,H+U*r+S*t,H+U*r+S*a,H+U*m+S*a];V(Math.min(...E),y,Math.min(...Z1),Math.max(...E),o,Math.max(...Z1),p)},P=G===0?1:G===1?-1:0,S=G===3?1:G===4?-1:0,z=S,U=-P,A=$.bounds[1],q=_/2+0.7,R=_>3?2.2:1.6,k=Math.min(I.g-0.25,3.05);if(T(-q,q,-0.4,R,A+k-0.22,A+k,B),_>3)T(-q+0.15,-q+0.4,R-0.35,R-0.1,A,A+k-0.22,D),T(q-0.4,q-0.15,R-0.35,R-0.1,A,A+k-0.22,D);for(let m=0;m<3;m++)T(-q+0.2-m*0.12,q-0.2+m*0.12,-0.3,0.5+(m+1)*0.32,A-0.02,A+0.38-m*0.12,D)}let W=new O8.BufferGeometry;return W.setAttribute("position",new O8.BufferAttribute(new Float32Array(K),3)),W.setAttribute("tint",new O8.BufferAttribute(new Uint8Array(M),4,!0)),W.setAttribute("owner",new O8.BufferAttribute(new Uint16Array(K.length/3).fill(X),1)),W.computeBoundingSphere(),W.computeBoundingBox(),W}import*as C8 from"three";function b5($,X){let Q=1/0,N=1/0,I=1/0,K=-1/0,M=-1/0,B=-1/0;for(let D=0;D<X.length;D+=3){let V=X[D],W=X[D+1],Y=X[D+2];if(V<Q)Q=V;if(V>K)K=V;if(W<N)N=W;if(W>M)M=W;if(Y<I)I=Y;if(Y>B)B=Y}if(!(Q<=K)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new C8.Box3(new C8.Vector3(Q,N,I),new C8.Vector3(K,M,B)),$.boundingSphere=new C8.Sphere(new C8.Vector3((Q+K)/2,(N+M)/2,(I+B)/2),Math.hypot(K-Q,M-N,B-I)/2)}function v5($){let X=1/0,Q=1/0,N=1/0,I=-1/0,K=-1/0,M=-1/0;for(let B=0;B<$.length;B+=3){let D=$[B],V=$[B+1],W=$[B+2];if(D<X)X=D;if(D>I)I=D;if(V<Q)Q=V;if(V>K)K=V;if(W<N)N=W;if(W>M)M=W}return X<=I?new C8.Box3(new C8.Vector3(X,Q,N),new C8.Vector3(I,K,M)):new C8.Box3}import*as p1 from"three";var x5=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];import*as x1 from"three";var t6=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],e6=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],$7=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],J7=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class M0 extends Error{}var E3=null;function Z7(){if(E3)return E3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};E3=class{constructor(Q){this.real=Q,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let X=E3.prototype;for(let Q of $7)if(Q in $)X[Q]=function(...N){this.ops.push(1,Q,N)};for(let Q of t6)if(Q in $)X[Q]=function(...N){if(this.ops.push(1,Q,N),this.mirror[Q](...N),Q==="save")this.stack.push({...this.state});else if(Q==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let Q of e6)if(Q in $)X[Q]=function(...N){return this.real[Q](...N)};for(let Q of J7)if(Q in $)Object.defineProperty(X,Q,{get(){return Q in this.state?this.state[Q]:this.real[Q]},set(N){this.state[Q]=N,this.ops.push(0,Q,N)}});for(let Q of Object.getOwnPropertyNames($))if(!(Q in X)&&typeof Object.getOwnPropertyDescriptor($,Q).value==="function")X[Q]=()=>{throw new M0(Q)};return E3}var b3=null;function y5($,X,Q){let N=Z7();if(!b3){let K=document.createElement("canvas");K.width=K.height=1,b3=K.getContext("2d")}b3.setTransform($.getTransform());let I=new N($);I.mirror=b3;try{X(I,...Q)}catch(K){if(K instanceof M0)return null;throw K}return I.ops}function f5($,X,Q,N){let I=Q;while(I<X.length){let K=Math.min(X.length,I+1536);for(;I<K;I+=3)if(X[I]===0)$[X[I+1]]=X[I+2];else $[X[I+1]](...X[I+2]);if(performance.now()>=N)break}return I}var X3=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-xkxmn6vg.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-yqvtsezy.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-n3nmqw6z.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-96fvzf35.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-caa3r8m7.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-aywcmeym.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-vgafjnt2.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-wmbs6ta9.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-h0dv8c0q.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-xmecfg8x.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-91j68rg2.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-sf2ccrvj.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-8w7vhk6h.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-f8k38kna.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-p3y53xcv.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-k3dbsty2.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-f46ce4aj.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-7p44wkhd.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-7p44wkhd.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-7p44wkhd.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-7p44wkhd.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-7p44wkhd.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-7p44wkhd.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-3bh8vqyc.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-qv4jg5dm.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-q62m398r.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-2f2mg2hy.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-9t66bk9m.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-kk7gs9ga.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-kk7gs9ga.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-cyz8heq9.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-rt7a526d.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-k5qhh3nz.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-tfsw0eb7.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-cv3y03m0.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-z7j7z06b.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-y0y0yecw.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-q75h152h.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-148t5kf6.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-606ycfty.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-42f7y8za.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-qda7ztdz.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-d0v01s9r.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-cp9dty0c.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-4q84cq81.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-4gvxs4t7.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-4gvxs4t7.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-4gvxs4t7.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-4gvxs4t7.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-4gvxs4t7.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-4gvxs4t7.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-4gvxs4t7.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-4gvxs4t7.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-4gvxs4t7.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-4gvxs4t7.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-2j6yw9sg.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-2j6yw9sg.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-2j6yw9sg.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-2j6yw9sg.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-2j6yw9sg.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-2j6yw9sg.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-4qbc32rf.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-4qbc32rf.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-4qbc32rf.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-4qbc32rf.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-1vx2tna0.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-mxtjmtbg.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-2mmmh2bh.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-d8g8ccg1.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-18zc65mp.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-bc6pbftk.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-xqfha6jf.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-zmafgw3c.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-zzm8yn7f.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-xymxtsz2.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-p8vrp0g3.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-ftdmf5kx.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-db3nwr8d.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-2c5gwqfs.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-kws5vkpm.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-ra1fpxd0.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-453mk0t1.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-q1g080wd.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-78qa7zt9.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-d6r96p2y.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-k6mjtpgy.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-09x893wt.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-88z76v0j.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-nsp93q0e.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-h744zp48.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-r2dcd0ty.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-wtr62acr.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-wxdw4td9.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-681hxpgp.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-6v30xsjp.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-4rqhfppk.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-s6kg9239.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-d4e1yhq0.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-erc9cscn.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-erc9cscn.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-cqma8dta.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-2gasf9kj.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-z9vt3n54.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-zfn6dsp0.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-qdmetapp.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-v6m4vxpv.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-r9sbdx7v.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-raexwqv9.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-gc3z81qg.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-g6pwczhn.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-s3s2v9ze.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-depsps8v.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-nd62mkmw.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-sqp91fyc.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-x1bhpn4r.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-vm9nw4dp.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-kaprnsea.js")}],H0=[8000,20000,40000],h5=[[453.4,134.8,7]];function V0($){let X=X3.find((Q)=>Q.view&&(Q.replaces.includes($)||Q.place===$||Q.clip?.model===$));return X?{tilt:25,...X.view}:null}function u5($={}){let X={...U1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new x1.Vector3(...m5($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new x1.Vector2(0,1)},flood:{value:new x1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0}},Q={};if($.flat)Q.FLAT=1;if($.batch)Q.BATCH=1;if($.vine)Q.VINE=1;if($.lawn)Q.LAWN=1;if($.roofTiles)Q.ROOF_TILES=1;return new x1.ShaderMaterial({uniforms:X,vertexColors:!0,side:$.side??x1.FrontSide,defines:Q,vertexShader:`
      varying vec3 world,vNormal,vColor,vLocal;varying vec2 vUv;varying float vGlow;
      #ifdef BATCH
      attribute float glowAmount,slot;uniform sampler2D hiddenTex;uniform float hiddenCount;
      varying float vHide;
      #endif
      void main(){
        #ifdef BATCH
        // 1: the entry is shown up close (culled); between 0 and 1 it is cross-fading (dither).
        vHide=texture2D(hiddenTex,vec2((slot+.5)/hiddenCount,.5)).r;
        if(vHide>.998){gl_Position=vec4(3.,3.,3.,1.);return;}
        vGlow=glowAmount;
        #else
        vGlow=0.;
        #endif
        vec4 w=modelMatrix*vec4(position,1.);world=w.xyz;vLocal=position;
        vNormal=normalize(mat3(modelMatrix)*normal);vColor=color;vUv=uv;
        gl_Position=projectionMatrix*viewMatrix*w;
      }`,fragmentShader:`
      ${o2}
      uniform sampler2D map;uniform float hasMap,snowCover,wetness,alphaCut,glow,fillAmount,groundLevel,planSide;uniform vec3 tintColor;uniform vec3 flood;
      varying vec3 world,vNormal,vColor,vLocal;varying vec2 vUv;varying float vGlow;
      uniform vec2 landmarkFade;
      #ifdef BATCH
      varying float vHide;
      #endif
      // Ordered 4 × 4 dither rank (the voxel buildings' near/far fade uses the same pattern).
      float fadeRank(){return fract(dot(mod(floor(gl_FragCoord.xy),4.),vec2(.3125,.25))+.03125);}
      void main(){
        // The fade decides here but discards at the end: flat normals come from screen-space
        // derivatives, which are undefined beside fragments that already discarded (the shaded
        // half of the dither then rendered black).
        #ifdef BATCH
        bool fadeCut=vHide>.002 && fadeRank()<vHide;
        #else
        bool fadeCut=(landmarkFade.x>0. || landmarkFade.y<1.) && (fadeRank()<landmarkFade.x || fadeRank()>=landmarkFade.y);
        #endif
        vec3 ink=vColor*tintColor;float lit=0.;
        #ifndef BATCH
        // Untextured glass parts (dark blue-grey vertex colour: classical GLASS #394a52, 学堂 #30363a)
        // light up like painted glass; neutral grey brick and stone never match.
        float glassy=hasMap<.5?smoothstep(.015,.04,ink.b-ink.r)*(1.-smoothstep(.28,.38,dot(ink,vec3(.3,.59,.11)))):0.;
        #endif
        #ifndef ROOF_TILES
        if(hasMap>.5){vec4 t=texture2D(map,vUv);if(alphaCut>0. && t.a<alphaCut)discard;ink*=t.rgb;lit=1.-t.a;}
        #endif
        #ifdef LAWN
        // Turf and earth mounds (opts.lawn): green parts take the campus lawns' seasons
        // (orbit-geography.js meadow tint): lime in spring, warm in autumn, dry straw in winter.
        if(envPhysical>.5 && ink.g>ink.r+.04 && ink.g>ink.b+.04){
          vec3 meadow=ink*mix(vec3(.96,1.03,.99),vec3(1.10,1.07,.94),envPhenology.y);
          meadow=mix(meadow,ink*vec3(1.19,.99,.79),envPhenology.z);
          ink=mix(meadow,vec3(.68,.64,.50)*(.82+.20*ink.g),envPhenology.w*.72);
        }
        #endif
        #ifdef VINE
        // Deciduous climbers (opts.vine): leaf-green parts (g clearly above r and b) and wisteria
        // purple parts (b above g, r above g) follow the shared phenology. Bloom when the leaf-out
        // is nearly done while the spring flush is still on: ≈ 20 Apr – 10 May in Beijing.
        // Leaves May–Oct, yellow in autumn; bare otherwise. Other colours (posts, trellis) stay.
        {
          float x=envPhenology.x,bloom=smoothstep(.85,.97,x)*smoothstep(.12,.25,envPhenology.y),leaf=envPhenology.z>.05?smoothstep(.40,.50,x):smoothstep(.93,.99,x);   // autumn: hold until ≈ 1 Nov
          bool green=ink.g>ink.r+.04 && ink.g>ink.b+.04,purple=ink.b>ink.g+.04 && ink.r>ink.g;
          if(purple && bloom<.5){
            if(leaf<.5 || dot(ink,vec3(.3,.59,.11))>.6)discard;   // racemes (pale) go with the bloom
            ink=vec3(.36,.50,.23);green=true;
          }
          if(green){if(leaf<.5)discard;ink=mix(ink,vec3(.60,.55,.29),.85*envPhenology.z);}
        }
        #endif
        #ifdef FLAT
        // The derivative normal's sign follows the triangle's screen orientation, not the face; a
        // visible face always looks at the camera, so point it against the view direction (六教's
        // walls lit as if facing away: critique 6 #12).
        vec3 n=normalize(cross(dFdx(world),dFdy(world)));if(dot(n,envEye)>0.)n=-n;
        #else
        vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
        #endif
        #ifdef ROOF_TILES
        // Grey 筒瓦 roofs (opts.roofTiles; uv = tile pitches across, v = map units of 4 courses up
        // from the eave, see timber.roof). The map gives the 瓦当/滴水 eave course and the roof's own
        // tone; the courses above are drawn here so they run unbroken from eave to ridge (repeating
        // the map put a dark eave band across the slope every fourth course), as rounded barrels
        // whose normals turn with the sun, dark 板瓦 troughs between them and a faint lap shadow
        // per tile. The relief fades out while a barrel pitch still spans ~2 px; rain streaks down
        // the slope, sooty lower courses and per-tile tone keep a far roof from reading as one
        // flat grey sheet (photographed 燕园 / 工字厅 roofs).
        {
          float rows=vUv.y*4.;
          vec2 g1=dFdx(vUv),g2=dFdy(vUv);
          float fu=length(vec2(g1.x,g2.x)),fv=length(vec2(g1.y,g2.y))*4.;
          vec3 mean=textureLod(map,vec2(.5),12.).rgb,eave=texture2D(map,vec2(vUv.x,1.-vUv.y)).rgb;
          // Screen derivatives outside the branches (undefined in non-uniform control flow).
          vec3 dp1=dFdx(world),dp2=dFdy(world);
          if(rows<.5){
            ink*=eave;
          }else{
            float k=1.-smoothstep(.30,.55,fu),kv=1.-smoothstep(.25,.5,fv);
            float x=fract(vUv.x),course=rows-.5,rowf=fract(course);
            bool barrel=x<.72;
            float s=clamp(x/.72*2.-1.,-1.,1.),t=(x-.72)/.28*2.-1.;
            float tilt=barrel?s*.85:-t*.35;
            float ao=barrel?1.-.30*s*s*s*s:.70+.10*(1.-t*t);
            float lap=barrel?smoothstep(.84,.97,rowf)*.24*kv:0.;
            float relief=mix(1.,(barrel?1.12:.76)*ao*(1.-lap),k);
            float kTile=1.-smoothstep(.45,.9,max(fu,fv*.6));
            float tone=(grainNoise(vec2(floor(vUv.x),floor(course))+fract(groundLevel*.37)*50.)-.5)*.10*kTile;
            float streak=softNoise(vec2(vUv.x*.45,course*.035)+fract(groundLevel*.37)*50.)*.65+softNoise(vec2(vUv.x*.13,course*.012)+3.)*.35;
            float patchy=softNoise(world.xz*.11+7.);
            float grime=.12*exp(-course*.16);
            ink*=mean*relief*(1.+tone+(streak-.5)*.30+(patchy-.5)*.08)*(1.-grime);
            ink*=mix(vec3(1.),vec3(1.03,1.,.93),smoothstep(.58,.85,streak)*.7);
            if(k>0.){
              vec3 p2=cross(dp2,n),p1=cross(n,dp1);
              vec3 gu=(p2*g1.x+p1*g2.x)*sign(dot(dp1,p2));
              if(dot(gu,gu)>1e-12)n=normalize(n+normalize(gu)*tilt*k);
            }
          }
        }
        #endif
        #ifndef BATCH
        // Plain (untextured) grey flat parts: roofs above the base take the shared membrane, parts at
        // the base the granite plaza grid, in the landmark's own frame
        // (orbit-shadow.js roofDetail / plazaDetail; critique 8 #1, #10).
        // Membrane decks already textured by lib/roof.js take the stains only.
        if(hasMap>.5 && n.y>.92 && envPhysical>.5 && groundLevel>-1e3 && world.y-groundLevel>2.5)
          ink=roofStains(ink,vLocal.xz,max(length(dFdx(vLocal.xz)),length(dFdy(vLocal.xz))),fract(groundLevel*.37)*50.);
        if(hasMap<.5 && glassy<.5 && n.y>.92 && envPhysical>.5 && groundLevel>-1e3){
          float chroma=max(max(ink.r,ink.g),ink.b)-min(min(ink.r,ink.g),ink.b),l=dot(ink,vec3(.3,.59,.11));
          float px=max(length(dFdx(vLocal.xz)),length(dFdy(vLocal.xz))),above=world.y-groundLevel;
          if(above>2.5 && chroma<.045 && l>.2 && l<.86)ink=roofDetail(ink,vLocal.xz,px,fract(groundLevel*.37)*50.);
          else if(above>-1. && above<.9 && chroma<.16 && l>.25 && l<.92)ink=plazaDetail(ink,vLocal.xz,px);
        }
        #endif
        // Snow on roofs, eaves and ledges above the base (orbit-shadow.js roofSnow); the far batch
        // (no base level) takes it on every upward face, which from there are roofs.
        if(envWeather.z>0. && (groundLevel<-1e3 || world.y-groundLevel>.6)){
          float lid=roofSnow(n,world.xz);
          #ifndef BATCH
          lid*=1.-glassy*.6;
          #endif
          ink=mix(ink,ROOF_SNOW,lid);
        }
        // sceneLight() with the material's own fill term; normal + sunward offset against self-shadow acne.
        vec3 c=surfaceLightFill(ink,world+n*.14+envSun*.4,n,snowCover,wetness,.12,.86,.02,fillAmount,false);
        #ifndef BATCH
        // Night: the same rooms-on-a-hash window light as the voxel buildings (orbit-scene.js),
        // on painted glass (map alpha < 1, scaled by the module's glow) and untextured glass.
        float pane=max(sqrt(glow)*smoothstep(.04,.30,lit),glassy*(hasMap<.5?1.:0.));
        if(envDark>0. && pane>.001 && abs(n.y)<.4){
          vec2 room=floor(vec2(dot(world.xz,vec2(.73,.68))/3.5,world.y/3.2));
          float occupied=step(.42,fract(sin(dot(room,vec2(17.13,87.31)))*17319.7));
          float warmth=fract(sin(dot(room,vec2(4.31,29.73)))*1457.);
          vec3 windowLight=mix(vec3(.63,.39,.19),vec3(.52,.46,.33),warmth);
          c+=pane*envDark*mix(occupied,.30,smoothstep(180.,850.,envSpan))*windowLight;
        }
        // Floodlit gates: warm light from ground lamps washes up the walls and columns.
        if(flood.x>0. && envDark>0.){
          float rise=max(0.,world.y-flood.y);
          c+=flood.x*envDark*ink*vec3(1.,.70,.40)*exp(-rise/flood.z)*(abs(n.y)<.5?1.:.35);
        }
        #endif
        c+=vGlow*envDark*vec3(.80,.56,.28);
        if(fadeCut)discard;
        gl_FragColor=vec4(c,frameAlpha(world.y));
      }`})}var N0=new WeakMap;function p5($){if(N0.has($))return N0.get($);let X=$.image,Q=Math.max(8,Math.min(256,X?.width||0,X?.height||0)),N=()=>[1,1,1,1];try{let I=document.createElement("canvas");I.width=I.height=Q;let K=I.getContext("2d",{willReadFrequently:!0});K.drawImage(X,0,0,Q,Q);let M=K.getImageData(0,0,Q,Q).data,B=new Float64Array((Q+1)*(Q+1)*4);for(let W=0;W<Q;W++)for(let Y=0;Y<Q;Y++)for(let H=0;H<4;H++){let G=((W+1)*(Q+1)+Y+1)*4+H;B[G]=M[(W*Q+Y)*4+H]/255+B[G-4]+B[G-(Q+1)*4]-B[G-(Q+1)*4-4]}let D=(W,Y,H,G,_)=>{let P=(H-W)*(G-Y);for(let S=0;S<4;S++)_[S]+=B[(G*(Q+1)+H)*4+S]-B[(Y*(Q+1)+H)*4+S]-B[(G*(Q+1)+W)*4+S]+B[(Y*(Q+1)+W)*4+S];return P},V=(W,Y)=>{if(Y-W>=1)return[[0,Q]];let H=W-Math.floor(W),G=H+(Y-W),_=Math.floor(H*Q),P=Math.max(_+1,Math.ceil(G*Q));return P<=Q?[[_,P]]:[[_,Q],[0,P-Q]]};N=(W,Y,H,G)=>{let _=[0,0,0,0],P=0;if($.flipY){let S=1-G;G=1-Y,Y=S}for(let[S,z]of V(W,H))for(let[U,A]of V(Y,G))P+=D(S,U,z,A,_);return _.map((S)=>S/Math.max(1,P))}}catch{}return N0.set($,N),N}function X7($,X){let Q=[],N=[],I=[],K=[];$.updateMatrixWorld(!0);let M=new x1.Vector3;return $.traverse((B)=>{if(!B.isMesh)return;let D=B.geometry.index?B.geometry.toNonIndexed():B.geometry,V=B.material.uniforms||{},W=D.attributes.position,Y=D.attributes.color,H=D.attributes.uv,G=V.hasMap?.value>0.5?V.map.value:null,_=G?p5(G):null,P=V.tintColor?.value||{x:1,y:1,z:1},S=V.glow?.value||0,z=V.flood?.value;for(let U=0;U+2<W.count;U+=3){let A=[1,1,1,1];if(_&&H){let q=[H.getX(U),H.getX(U+1),H.getX(U+2)],R=[H.getY(U),H.getY(U+1),H.getY(U+2)];A=_(Math.min(...q),Math.min(...R),Math.max(...q)+0.0001,Math.max(...R)+0.0001)}for(let q=U;q<U+3;q++){M.fromBufferAttribute(W,q).applyMatrix4(B.matrixWorld),Q.push(M.x,M.y,M.z);let R=Y?Y.getX(q):1,k=Y?Y.getY(q):1,T=Y?Y.getZ(q):1;N.push(R*P.x*A[0],k*P.y*A[1],T*P.z*A[2]);let m=z?.x>0?z.x*Math.exp(-Math.max(0,M.y-z.y)/z.z)*(0.3*R*P.x*A[0]+0.59*k*P.y*A[1]+0.11*T*P.z*A[2])*1.1:0;I.push(S*(1-A[3])+m),K.push(X)}}}),{pos:Q,col:N,glow:I,slots:K}}function m5($){let X=typeof $==="string"?parseInt($.slice(1),16):$;return[(X>>16&255)/255,(X>>8&255)/255,(X&255)/255]}function Q7($,X){let Q=[],N=0;for(let Y of $){let H=Y.geometry;if(H.index)H=H.toNonIndexed();if(Y.matrix)H=H.clone().applyMatrix4(Y.matrix);if(!H.attributes.normal)H.computeVertexNormals();let G=H.attributes.position.array,_=H.attributes.normal.array,P=H.attributes.uv?.array,S=G.length/3;if(Y.uv){let[z,U,A,q]=Y.uv,R=new Float32Array(S*2);for(let k=0;k<S;k++){let T=P?Math.min(1,Math.max(0,P[2*k])):0.5,m=P?Math.min(1,Math.max(0,P[2*k+1])):0.5;R[2*k]=z+T*A,R[2*k+1]=U+(1-m)*q}P=R}Q.push({part:Y,p:G,n:_,uv:P,count:S}),N+=S}let I=new Float32Array(N*3),K=new Float32Array(N*3),M=new Float32Array(N*3),B=new Float32Array(N*2),D=0;for(let{part:Y,p:H,n:G,uv:_,count:P}of Q){if(I.set(H,D*3),K.set(G.length===H.length?G:G.subarray(0,H.length),D*3),Y.colors)M.set(Y.colors.length>P*3?Y.colors.slice(0,P*3):Y.colors,D*3);else{let[S,z,U]=m5(Y.color??16777215);for(let A=D*3,q=(D+P)*3;A<q;A+=3)M[A]=S,M[A+1]=z,M[A+2]=U}if(_)B.set(_.length>P*2?_.subarray(0,P*2):_,D*2);D+=P}let V=new x1.BufferGeometry;V.setAttribute("position",new x1.BufferAttribute(I,3)),V.setAttribute("normal",new x1.BufferAttribute(K,3)),V.setAttribute("color",new x1.BufferAttribute(M,3)),V.setAttribute("uv",new x1.BufferAttribute(B,2)),V.computeBoundingSphere(),V.computeBoundingBox();let W=new x1.Mesh(V,X);return W.layers.enable(2),W}function K7($){let X=0;return $.traverse((Q)=>{if(Q.isMesh){let N=Q.geometry;X+=(N.index?N.index.count:N.attributes.position.count)/3}}),X}function Z3($){$.traverse((X)=>{if(X.geometry)X.geometry.dispose();let Q=Array.isArray(X.material)?X.material:X.material?[X.material]:[];for(let N of Q){for(let I of Object.keys(N.uniforms||{}))if(I==="map"&&N.uniforms.map.value)N.uniforms.map.value.dispose();N.dispose()}})}function c5($,X,Q,N,I=()=>{}){let K=0,M=()=>{clearTimeout(K),K=setTimeout(I,700)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let B=new x1.Group;B.name="landmarks",$.add(B);let D=new x1.Frustum,V=new x1.Matrix4,W=[];for(let J of X3){if(!J.load)continue;let F=X.find((s)=>s.campus===J.campus);if(!F)continue;let v=J.replaces.map((s)=>F.models.find((G1)=>G1.id===s)).filter(Boolean);if(J.replaces.length&&!v.length)continue;let O=J.clip&&F.models.find((s)=>s.id===J.clip.model);if(J.clip&&!O)continue;if(O&&!v.length)v.push(O);let b=new x1.Box3;if(v.length&&!J.at)for(let s of v)b.expandByPoint(new x1.Vector3(...s.bounds.slice(0,3))),b.expandByPoint(new x1.Vector3(...s.bounds.slice(3)));else{let[s,G1]=J.at,H1=Q(s,G1),T1=J.radius;b.set(new x1.Vector3(s-T1,H1-1,G1-T1),new x1.Vector3(s+T1,H1+T1*1.5,G1+T1))}let c=v[0],w=c?{origin:c.origin,bounds:c.bounds,ground:c.bounds[1],center:{x:(c.bounds[0]+c.bounds[3])/2,z:(c.bounds[2]+c.bounds[5])/2},size:{x:c.bounds[3]-c.bounds[0],y:c.bounds[4]-c.bounds[1],z:c.bounds[5]-c.bounds[2]}}:{origin:[J.at[0],Q(...J.at),J.at[1]],bounds:b.min.toArray().concat(b.max.toArray()),ground:Q(...J.at),center:{x:J.at[0],z:J.at[1]},size:{x:J.radius*2,y:J.radius*1.5,z:J.radius*2}};W.push({spec:J,region:F,anchor:w,box:b,size:b.getSize(new x1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:W.length,baked:null})}let Y=Math.max(1,W.length),H=new Uint8Array(Y).fill(255),G=new x1.DataTexture(H,Y,1,x1.RedFormat,x1.UnsignedByteType);G.needsUpdate=!0;let _=u5({batch:!0,flat:!0,side:x1.DoubleSide,snow:0.8,wet:0.4,hidden:G,hiddenCount:Y}),P=new Map,S=!1;function z(J,F){return U(J,F?1:0)}function U(J,F){let v=Math.round(F*255);if(H[J.slot]===v)return!1;return H[J.slot]=v,G.needsUpdate=!0,!0}function A(){for(let J of W)if(J.target==="far"&&J.shown!=="far"&&J.shown!==null&&T(J))t(J,"far")}let q=260,R=new Set,k=0,T=(J)=>{let F=P.get(J.spec.campus);return Boolean(J.baked&&F?.mesh&&!F.dirty&&F.mesh.parent)};function m(J){let F=R.delete(J);J.fade=null;for(let[v,O]of J.built){let b=v===J.shown,c=O.userData.fade?.value;if(O.visible!==b||c&&(c.x!==0||c.y!==1))F=!0;O.visible=b,c?.set(0,1)}return z(J,J.shown!=="far")||F}function r(J){k=0;for(let F of R){let v=F.fade,O=Math.min(1,(J-v.start)/q);if(O>=1){m(F);continue}let b=v.to==="far"?1-O:O;for(let[c,w]of F.built){let s=c===v.to?!0:c===v.from?!1:null;if(w.visible=s!==null,s!==null)w.userData.fade?.value.set(...s===(v.to!=="far")?[0,b]:[b,1])}if(v.to==="far"||v.from==="far")U(F,b);else z(F,!0)}if(N(),R.size)k=requestAnimationFrame(r)}function t(J,F){let v=J.fade?J.fade.to:J.shown,O=J.fade?m(J):!1,b=F==="far"?T(J):J.built.has(F),c=v!==null&&(v==="far"?T(J):J.built.has(v));if(F==="far"&&!b&&c){if(O)N();return}if(J.shown=F,v===F||!b||!c){if(m(J)||O)N();return}if(J.fade={from:v,to:F,start:performance.now()},R.add(J),!k)k=requestAnimationFrame(r)}function a(){S=!1;for(let[J,F]of P){if(!F.dirty)continue;F.dirty=!1;let v=W.filter((P1)=>P1.spec.campus===J&&P1.baked),O=v.reduce((P1,w1)=>P1+w1.baked.slots.length,0),b=new Float32Array(O*3),c=new Float32Array(O*3),w=new Float32Array(O),s=new Float32Array(O),G1=0;for(let P1 of v)b.set(P1.baked.pos,G1*3),c.set(P1.baked.col,G1*3),w.set(P1.baked.glow,G1),s.set(P1.baked.slots,G1),G1+=P1.baked.slots.length;let H1=new x1.BufferGeometry;H1.setAttribute("position",new x1.BufferAttribute(b,3)),H1.setAttribute("color",new x1.BufferAttribute(c,3)),H1.setAttribute("glowAmount",new x1.BufferAttribute(w,1)),H1.setAttribute("slot",new x1.BufferAttribute(s,1)),H1.setAttribute("normal",new x1.BufferAttribute(new Float32Array(O*3),3)),H1.setAttribute("uv",new x1.BufferAttribute(new Float32Array(O*2),2));let T1=new x1.Box3;for(let P1 of v)T1.union(P1.baked.box);if(H1.boundingBox=T1,H1.boundingSphere=T1.isEmpty()?new x1.Sphere:T1.getBoundingSphere(new x1.Sphere),F.mesh)F.mesh.geometry.dispose(),F.mesh.geometry=H1;else{F.mesh=new x1.Mesh(H1,_),F.mesh.renderOrder=y8,F.mesh.layers.enable(2),F.mesh.userData.batch=J,F.mesh.frustumCulled=!0;let P1=F.mesh;x8(P1,()=>{B.add(P1),A(),M(),N()})}}A(),M(),N()}function y(J,F){J.baked=X7(F,J.slot),J.baked.box=v5(J.baked.pos),J.baked.textureSize=P2().textureSize,Z3(F);let v=P.get(J.spec.campus)||{mesh:null,dirty:!1};if(P.set(J.spec.campus,v),v.dirty=!0,!S)S=!0,setTimeout(a,120)}function o(J,F,v=!1){let b=P2().textureSize,c=[];return c.fade={value:new x1.Vector2(0,1)},{THREE:x1,detail:F,budget:H0[F],anchor:J.anchor,ground:Q,textureSize:b,paints:c,material:(w)=>u5({fade:c.fade,ground:J.anchor.ground,planSide:Math.min(J.anchor.size.x,J.anchor.size.z),...J.spec.floodlit?{flood:{strength:J.spec.floodlit,base:J.anchor.ground,reach:J.spec.floodReach}}:{},...w}),merge:Q7,dispose:Z3,canvas(w,s,G1){let H1=Math.min(1,b/Math.max(w,s)),T1=document.createElement("canvas");T1.width=Math.max(1,Math.round(w*H1)),T1.height=Math.max(1,Math.round(s*H1));let P1=T1.getContext("2d",v?{willReadFrequently:!0}:void 0);P1.scale(H1,H1);for(let j of[G1].flat())c.push({c:P1,draw:j,args:[w,s]});let w1=new x1.CanvasTexture(T1);return c.textures=[...c.textures||[],w1],w1.flipY=!1,w1.anisotropy=4,w1.wrapS=w1.wrapT=x1.RepeatWrapping,w1}}}let p=null;function E(J,F,v=!1){let O=v?"far":F,b=P2().textureSize,c=J.prebuilt.get(O);if(c){if(J.prebuilt.delete(O),c.textureSize===b)return c.object;Z3(c.object)}if(p)return null;try{let w=o(J,F,v),s=J.module.build(w);s.userData.fade=w.paints.fade;let G1=K7(s);if(G1>H0[F])console.warn("Landmark",J.spec.id,"detail",F,"uses",G1,"triangles (budget",H0[F]+")");let H1=[...w.paints];if(v)for(let T1 of w.paints.textures||[])H1.push(()=>p5(T1));if(!H1.length)return s;return p={entry:J,key:O,object:s,steps:H1,textures:w.paints.textures||[],textureSize:b,bake:v},null}catch(w){return console.error("Landmark",J.spec.id,w),J.failed=Date.now()+60000,null}}function Z1(){let J=p,F=performance.now(),v=F+8;try{do{if(J.ops){if(J.at=f5(J.ops.c,J.ops.list,J.at,v),J.at<J.ops.list.length)break;J.ops=null;continue}if(performance.now()>F+3)break;let O=J.steps.shift();if(typeof O==="function"){O();continue}let b=y5(O.c,O.draw,O.args);if(b)J.ops={c:O.c,list:b},J.at=0;else O.draw(O.c,...O.args)}while((J.steps.length||J.ops)&&performance.now()<v)}catch(O){return console.error("Landmark",J.entry.spec.id,O),J.entry.failed=Date.now()+60000,p=null,Z3(J.object),!0}if(J.steps.length||J.ops)return!1;for(let O of J.textures)O.needsUpdate=!0;return p=null,J.entry.prebuilt.set(J.key,{object:J.object,textureSize:J.textureSize}),!0}let J1=(J,F,v)=>{let O=P2().textureSize;if(v)return J.baked?.textureSize===O;return(J.pending.get(F)||J.built.get(F))?.userData.textureSize===O};function e(J,F,v){let O=v?"far":F;if(J.target=O,J.shown===O&&J1(J,F,v))return;if(v){if(!J1(J,0,!0)){let b=E(J,0,!0);if(!b)return;y(J,b)}t(J,"far")}else if(!J1(J,F,!1)){let b=P2().textureSize,c=E(J,F);if(!c)return;if(c.userData.textureSize=b,c.name=J.spec.id,c.traverse((w)=>{if(w.isMesh){if(!w.userData.noShadow)w.layers.enable(2);if(w.userData.landmark=J,!w.material.transparent)w.renderOrder=y8}}),J.pending.set(F,c),x8(c,()=>{if(J.pending.get(F)!==c){Z3(c);return}J.pending.delete(F);let w=J.built.get(F);if(w){if(J.fade)m(J);B.remove(w),Z3(w)}if(J.built.set(F,c),c.visible=!1,B.add(c),J.target===F){if(w&&J.shown===F)J.shown=null;t(J,F),V1(J)}M(),N()}),J.shown===null&&!J.baked)return;if(J.shown===null)t(J,"far")}else t(J,F);V1(J)}function V1(J){if(J.hidden||J.shown===null)return;J.hidden=!0;for(let F of J.spec.replaces)J.region.architecture.replace(F,!0);if(J.spec.clip){let F=J.anchor.ground;J.clipBoxes??=J.spec.clip.boxes.map(([v,O,b,c,w,s])=>[v,O+F,b,c,w+F,s]),J.region.architecture.clip(J.spec.clip.model,J.clipBoxes,!0)}M()}let I1=new Map,Q1=0,j1=!1,z1=globalThis.requestIdleCallback?(J)=>requestIdleCallback(J,{timeout:250}):(J)=>setTimeout(J,30);function F1(){if(Q1=0,p){if(Z1()){if(o1)i1(...o1)}if(p||I1.size)Q1=z1(F1);return}let J=null;for(let[F,v]of I1)if(!J||v.priority>J[1].priority)J=[F,v];if(!J)return;if(j1&&!J[0].prebuilt.has(J[1].far?"far":J[1].detail)&&!J1(J[0],J[1].detail,J[1].far)){Q1=setTimeout(F1,200);return}if(I1.delete(J[0]),e(J[0],J[1].detail,J[1].far),I1.size||p)Q1=z1(F1)}function d1(J,F,v,O){if(J1(J,F,v)){I1.delete(J),e(J,F,v);return}if(I1.set(J,{detail:F,far:v,priority:O}),!Q1)Q1=z1(F1)}function u1(J){if(J.shown===null)return;J.target=null;let F=R.delete(J);J.fade=null;for(let v of J.built.values())F||=v.visible,v.visible=!1,v.userData.fade?.value.set(0,1);if(J.baked)F=z(J,!1)||F;if(J.shown=null,F)N()}let o1=null;function i1(J,F,v){o1=[J,F,v],V.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),D.setFromProjectionMatrix(V);let O=P2();for(let b of W){if(!D.intersectsBox(b.box)){I1.delete(b),u1(b);continue}let c=b.size*F.clientHeight/v,w=b.target??b.shown,s=w!==null&&w!=="far",G1=c<=(s?110:140),H1=Math.min(O.landmarkDetail,c>(w===2?440:520)?2:c>(s?110:140)?1:0);if(b.module){d1(b,H1,G1,c);continue}if(b.loading||Date.now()<b.failed)continue;b.loading=!0,b.spec.load().then((T1)=>{if(b.module=T1.default,b.loading=!1,o1)i1(...o1)}).catch((T1)=>{b.loading=!1,b.failed=Date.now()+30000,console.warn("Landmark module",b.spec.id,T1)})}}s2(()=>{let J=P2();for(let F of W){for(let[v,O]of F.built)if(v>J.landmarkDetail){if(B.remove(O),Z3(O),F.built.delete(v),F.shown===v)F.shown=null}for(let v of F.pending.keys())if(v>J.landmarkDetail)F.pending.delete(v)}if(o1)i1(...o1)});let A1=new WeakMap;return{update:i1,motion(J){j1=J},state(){let J=o1;if(!J)return[];return W.filter((F)=>D.intersectsBox(F.box)).map((F)=>({id:F.spec.id,shown:F.shown,pixels:Math.round(F.size*J[1].clientHeight/J[2]),queued:I1.has(F),built:[...F.built.keys()],painting:p?.entry===F}))},top(J){let F=W.find((O)=>O.spec.place===J||O.spec.replaces.includes(J)||O.spec.clip?.model===J),v=F&&[...F.built.values()].find((O)=>O.visible);if(!v)return null;if(!A1.has(v))A1.set(v,new x1.Box3().setFromObject(v).max.y);return A1.get(v)},pick(J){let F=J.intersectObjects(B.children.filter((v)=>v.visible),!0);for(let v of F){let O=v.object.userData.landmark;if(v.object.userData.batch){if(O=W[v.object.geometry.attributes.slot.getX(v.face.a)],!O||H[O.slot])continue}if(!O)continue;let b=O.spec.place||O.spec.replaces[0]||O.spec.clip?.model;if(b)return{id:b,distance:v.distance}}},group:B}}var W0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],D3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],d5=800,v3=y8+0.25,l5=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),D8={...U1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},x3=1.3,n5=Math.log(1.15),G0=`
attribute float kind,drop,ao;attribute vec3 treeInfo;
#ifdef INSTANCED
#define TREE_MATRIX (modelMatrix*instanceMatrix)
#else
#define TREE_MATRIX modelMatrix
#endif
uniform float treeDay,treeDepth,envSpan,treeShadowSpan,treeForce;uniform vec4 treeBark[7];varying vec2 vDither;
varying vec3 vWorld,vNormal;varying vec2 vUv;varying float vKind,vAo,vSeed,vSpecies,vSpring,vAutumn,vLeaf,vBase,vBud;
// Beijing phenology by species (day of year, non-leap): a = leaf-out start, leaf full, colour
// start; b = colour full, drop start, drop end. Calibrated to the Beijing Botanical Garden record
// (植物生态学报 42(9) 2018: fastest leaf fall in the pentads ≈ Oct 30–Nov 24, 92.6 % of 120
// deciduous species bare by ≈ Nov 24; 旱柳 first to leaf, 国槐 among the last), ginkgo peak
// early–mid Nov with lawns under fallen leaves by Nov 12 (2025/2026 Beijing reports), willows keeping
// yellow leaves into early December and 法桐 holding brown leaves longest. Per-species dates
// are estimates within those bounds (SOURCES.md).
void season(float s,out float leaf,out float spring,out float autumn,out float flower,out float bud){
  vec3 a,b;bud=0.;flower=0.;
  if(s<.5){a=vec3(105.,125.,290.);b=vec3(312.,306.,326.);}       // 国槐: leaves late April, yellow early Nov, bare ≈ Nov 22
  else if(s<1.5){a=vec3(88.,108.,286.);b=vec3(308.,300.,322.);   // 毛白杨: catkins March before the leaves
    bud=smoothstep(60.,68.,treeDay)*(1.-smoothstep(88.,98.,treeDay));}
  else if(s<2.5){a=vec3(95.,115.,292.);b=vec3(308.,310.,328.);}  // 银杏: gold ≈ Nov 1–10, bare by ≈ Nov 24
  else if(s<3.5){a=vec3(92.,112.,280.);b=vec3(302.,298.,320.);}  // 元宝枫: red late Oct, first to drop
  else if(s<4.5){a=vec3(68.,92.,296.);b=vec3(326.,318.,346.);    // 垂柳: yellow-green buds from early March, last to drop
    bud=smoothstep(55.,68.,treeDay)*(1.-smoothstep(68.,80.,treeDay));}
  else if(s<8.5){leaf=1.;spring=0.;autumn=0.;return;}            // conifers
  else if(s<9.5){a=vec3(90.,108.,288.);b=vec3(310.,302.,322.);   // 玉兰 (late Mar, before leaves) then 海棠 (mid Apr)
    flower=smoothstep(80.,88.,treeDay)*(1.-smoothstep(110.,118.,treeDay));bud=1.-smoothstep(96.,104.,treeDay);}
  else{a=vec3(104.,124.,296.);b=vec3(318.,312.,350.);}           // 法桐: brown leaves hang on into December
  leaf=smoothstep(a.x,a.y,treeDay)*(1.-smoothstep(b.y,b.z,treeDay));
  spring=smoothstep(a.x,a.y,treeDay)*(1.-smoothstep(a.y+6.,a.y+30.,treeDay));
  autumn=smoothstep(a.z,b.x,treeDay);
}
void main(){
  // treeInfo.x = species + 16 when the trunk is lime-washed (avenue trees).
  // treeInfo.z: card share (0–1, no fade); 2 + c + share for a fading card crown; −c for the hull
  // of a crown that is fading (c = span in metres where the fade to cards completes).
  float species=mod(treeInfo.x,16.),code=treeInfo.z,detail=code<0.?1.:code>=2.?fract(code):code;
  vDither=vec2(1.);
  if(code>=2. || code<0.){
    float c=code<0.?-code:floor(code)-2.,span=treeDepth>.5?treeShadowSpan:envSpan;
    float cards=treeForce<0.?1.-smoothstep(c,c*${x3},span):treeForce;
    if(code<0.?cards>.999:cards<.001){gl_Position=vec4(0.,0.,2.,1.);return;}
    vDither=vec2(cards,code<0.?-1.:1.);
  }
  float leaf,spring,autumn,flower,bud;season(species,leaf,spring,autumn,flower,bud);
  // The shadow pass thins cards and twigs to half: the dappled shadow reads the same at a
  // fraction of the alpha-tested fill.
  // Conifers (油松, 白皮松, 桧柏, 雪松) are dense evergreen masses: thinned to the medium/low share of
  // cards they turned into a red trunk in a grey-green haze. They keep ≈ 45 % more cards.
  if(species>4.5&&species<8.5)detail=min(1.,detail*1.45);
  float order=drop/255.,visible=1.;detail*=1.-.5*treeDepth;
  if(kind>.5&&kind<1.5)visible=step(order+.002,detail*leaf);
  else if(kind>1.5&&kind<2.5)visible=step(.3,leaf);
  else if(kind>2.5&&kind<3.5)visible=step(order,detail)*step(.08,flower);
  else if(kind>8.5)visible=0.;
  else if(kind>4.5)visible=1.-step(.55,leaf);
  else if(kind>3.5)visible=(1.-step(.55,leaf))*step(order,max(detail,.999*step(drop,.5)));
  if(visible<.5){gl_Position=vec4(0.,0.,2.,1.);return;}
  mat4 m=TREE_MATRIX;vec4 p=m*vec4(position,1.);
  vWorld=p.xyz;vNormal=normalize(mat3(m)*normal);
  bool bark=kind<.5||kind>4.5;
#ifdef INSTANCED
  vBase=treeInfo.x>15.5?position.y*length(m[1].xyz):99.;
#else
  vBase=99.;
#endif
  vUv=uv;vKind=bark?0.:kind;vAo=ao/255.;vSeed=treeInfo.y;vSpecies=species;vSpring=spring;vAutumn=autumn;vLeaf=leaf;vBud=bud;
  if(bark){vec4 cell=treeBark[int(ao+.5)];vUv=cell.xy+fract(uv*16.)*cell.zw;}
  gl_Position=projectionMatrix*viewMatrix*p;
}`,D0=`
${o2}
// Card crowns draw twice: TREE_PREPASS lays down the alpha-tested depth with a bare shader, then
// TREE_EQUAL shades only the front fragment of each pixel (depth equal and no depth writes, so the
// early depth test holds despite the alpha cut, which stays: a cut-away texel of a crossing card
// at the same depth must not win). Same pixels as one pass, without shading hidden leaf cards.
#define DISCARD(c) if(c)discard;
uniform sampler2D treeAtlas;uniform float treeDepth,treeClumps;
varying vec3 vWorld,vNormal;varying vec2 vUv;varying float vKind,vAo,vSeed,vSpecies,vSpring,vAutumn,vLeaf,vBase,vBud;varying vec2 vDither;
float leafHash(vec3 c){return fract(sin(dot(c,vec3(127.1,311.7,74.7)))*43758.5453);}
float leafNoise(vec3 p){
  vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(mix(leafHash(i),leafHash(i+vec3(1.,0.,0.)),f.x),mix(leafHash(i+vec3(0.,1.,0.)),leafHash(i+vec3(1.,1.,0.)),f.x),f.y),
             mix(mix(leafHash(i+vec3(0.,0.,1.)),leafHash(i+vec3(1.,0.,1.)),f.x),mix(leafHash(i+vec3(0.,1.,1.)),leafHash(i+1.),f.x),f.y),f.z);
}
// Lit autumn colour (research/trees.md photo samples) and how far the last leaves brown
// before they drop: ginkgo falls still gold, 法桐 hangs on brown.
vec4 autumnTint(float s){
  if(s<.5)return vec4(.84,.74,.32,.45);
  if(s<1.5)return vec4(.86,.74,.30,.35);
  if(s<2.5)return vec4(1.,.78,.14,0.);
  if(s<3.5)return vec4(.88,.36,.12,.3);
  if(s<4.5)return vec4(.84,.80,.38,.1);
  if(s>9.5)return vec4(.80,.54,.26,.75);
  return vec4(.84,.58,.22,.4);
}
void main(){
  // Cross-fade: the card crown keeps the 4 × 4 ranks below its share, its hull the rest. Decided
  // here, discarded at the end (derivatives below need the whole quad).
  float rank=fract(dot(mod(floor(gl_FragCoord.xy),4.),vec2(.3125,.25))+.03125);
  bool fadeCut=vDither.y>0.?rank>=vDither.x:rank<vDither.x;
  vec4 t=texture2D(treeAtlas,vUv);
  // Twig cards are thin lines: as they shrink, their mip alpha falls below one half and an
  // ordinary cut leaves isolated dots. Lower the cut with the texel footprint so a far bare
  // crown keeps a continuous, soft-edged silhouette instead of speckles.
  vec2 texel=vUv*vec2(1024.,1536.);
  float footprint=max(length(dFdx(texel)),length(dFdy(texel)));
  float cut=vKind>3.5?mix(.5,.3,clamp(log2(max(footprint,1.))*.5,0.,1.)):.5;
  // Night willows: the ropes' soft leaf margins count as leaf, so the curtain closes into a mass
  // instead of thin strands over the dark ground (critique 9 #14).
  if(vKind>.5&&vKind<1.5&&vSpecies>3.5&&vSpecies<4.5)cut-=.26*envDark;
  DISCARD(vKind>.5&&vKind!=2.&&t.a<cut)
#ifndef TREE_EQUAL
  if(vKind>1.5&&vKind<2.5){
    // Far hull: a crown is a cluster of leaf clumps, not a ball. World-space cells of ≈0.6 m carve
    // its rim — the silhouette frays into clumps with sky between them — and in the depth pass two
    // fifths of the cells are left out everywhere, so a canopy shadow comes dappled and lighter than
    // a wall's. The rim cut fades where a pixel spans more than a metre (overview) to avoid speckle.
    float cell=fract(sin(dot(floor(vWorld*1.6)+vSeed*17.,vec3(12.9898,78.233,37.719)))*43758.5453);
    if(treeDepth>.5){if(cell<.4)discard;}
    else{
      vec3 toCamera=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]);
      float rim=1.-abs(dot(normalize(vNormal),toCamera)),metre=length(fwidth(vWorld));
      if(cell<rim*rim*rim*.85*(1.-smoothstep(.5,1.5,metre)))discard;
    }
  }
#endif
#ifdef TREE_PREPASS
  DISCARD(fadeCut)
  gl_FragColor=vec4(0.);return;
#endif
  if(treeDepth>.5){DISCARD(fadeCut)gl_FragColor=packDepthToRGBA(gl_FragCoord.z);return;}
  vec3 ink=t.rgb;
  // Golden hour (envGlow > 0 only for a clear low sun, orbit-environment.js sunGlow): 1 below
  // ≈ 12°, 0 by ≈ 18° and at noon/night, so the softening below never touches the day look.
  float golden=smoothstep(0.,.06,envGlow.r);
  // Close up (a pixel under ~12 cm) the hull's atlas cell stretched over metre-wide facets into a
  // camouflage pattern (critique 9 #4: 二校门's foreground crown, 清华学堂, 28楼). There the hull is
  // shaded as packed leaf clusters: ≈0.5 m clumps around jittered 3D cell points, each rounded
  // toward the sun with its own tint, dark creases where clumps meet (light passing into the
  // crown) and a leaf-scale speckle; the colour is the atlas cell's local mean, so season and
  // species tints still apply below. Only those pixels pay for the eight cell hashes.
  vec3 clumpN=vec3(0.);float clumpOn=0.;
  if(treeClumps>.5&&vKind>1.5&&vKind<2.5){
    // The pixel's size across the view (the smaller axis: facets seen edge-on stretch the other).
    float metre=min(length(dFdx(vWorld)),length(dFdy(vWorld)));
    clumpOn=1.-smoothstep(.06,.14,metre);
    if(clumpOn>0.){
      vec3 q=vWorld*1.25+vSeed*31.,base=floor(q-.5);
      float f1=9.,f2=9.,id=0.;vec3 nearest=vec3(0.);
      for(int k=0;k<8;k++){
        vec3 c=base+vec3(float(k&1),float((k>>1)&1),float(k>>2));
        vec3 h=fract(sin(vec3(dot(c,vec3(127.1,311.7,74.7)),dot(c,vec3(269.5,183.3,246.1)),dot(c,vec3(113.5,271.9,124.6))))*43758.5453);
        vec3 d=c+.15+.7*h-q;float r=dot(d,d);
        if(r<f1){f2=f1;f1=r;id=h.x;nearest=d;}else if(r<f2)f2=r;
      }
      float inner=smoothstep(0.,.55,sqrt(f2)-sqrt(f1));
      clumpN=normalize(-nearest+normalize(vNormal)*.5);
      // A low sun grazes every clump at a different angle: halve the per-clump lobe and gap
      // contrast then, or sunlit crowns turn into high-frequency speckle.
      float lobe=.66+.34*(1.-.45*golden)*max(0.,dot(clumpN,envSun))+.08*golden;
      // Leaves: two octaves of value noise; low values open gaps into the dark crown, more of
      // them toward a clump's edge, so outlines fray instead of drawing cells.
      float leaf=leafNoise(vWorld*7.)*.6+leafNoise(vWorld*17.+5.)*.4;
      float gap=smoothstep(.30,.52,leaf+.22*inner-.10);
      vec3 mean=textureLod(treeAtlas,vUv,5.).rgb;
      // Floor .48 (was .36): creases between clumps stay readable but the crown no longer goes
      // near-black inside — photos (未名湖 autumn, 博雅塔) show light reaching well into the mass.
      vec3 leafy=mean*(.84+.30*(1.-.5*golden)*id+.075*golden)*lobe*mix(.48+.20*golden,1.06-.06*golden,gap)*(.86+.28*(1.-.5*golden)*leaf+.07*golden);
      ink=mix(ink,leafy,clumpOn);
    }
  }
  // 石灰涂白: avenue trunks are lime-washed to about 1.1 m, with a slightly ragged edge.
  if(vKind<.5&&vBase<1.1+.08*sin(vWorld.x*9.+vWorld.z*7.))ink=vec3(.84,.84,.80)*(.9+.1*t.g);
  bool foliage=vKind>.5&&vKind<2.5;
  // Bare season: 毛白杨 catkins hang purple-grey on the twigs in March; willow whips turn
  // yellow-green a fortnight before the leaves; 玉兰 opens white before 海棠's pink.
  if(vKind>3.5&&vSpecies<4.5)ink=mix(ink,vSpecies<1.5?vec3(.46,.36,.36):vec3(.62,.70,.30),vBud*.6);
  if(vKind>2.5&&vKind<3.5)ink=mix(ink,vec3(.95,.93,.90)*(.8+.2*t.g),vBud);
  if(foliage){
    float lum=dot(ink,vec3(.3,.59,.11));
    // Fresh spring flush (willow buds #A8C44F, young ginkgo #B9D668), then the species'
    // autumn colour over the texture's own shading, browning as the last leaves hang on.
    ink=mix(ink,vec3(.70,.85,.34)*(lum*1.1+.55),vSpring*.85);
    vec4 fall=autumnTint(vSpecies);
    ink=mix(ink,fall.rgb*(lum*1.5+.13),vAutumn);
    ink=mix(ink,vec3(.56,.40,.22)*(lum*1.5+.13),vAutumn*fall.a*(1.-smoothstep(.2,.9,vLeaf)));
    ink*=.86+.28*fract(vSeed*7.31);
    // Crown occlusion floor .60 (was .52): inner foliage in the photos is mid green, not black.
    ink*=mix(.60,1.,vAo);
    ink.g*=1.+.08*(fract(vSeed*3.17)-.5);
  }
  vec3 n=normalize(vNormal);
  if(vKind<.5&&!gl_FrontFacing)n=-n;
  if(clumpOn>0.)n=normalize(mix(n,clumpN,.6*clumpOn*(1.-.4*golden)));
  if(foliage && envDark>0.){
    // Night: without the sun and the light through the leaves, card-to-card normal and occlusion
    // steps were all that showed, and a willow's hanging curtain read as vertical stripes
    // (critique 9 #14). Under the sky and the lamps a crown reads as one soft mass: the normal
    // turns toward the sky and the occlusion contrast halves (most for willows).
    float soften=envDark*(vSpecies>3.5&&vSpecies<4.5?.85:.55);
    n=normalize(mix(n,vec3(0.,1.,0.),soften*.75));
    ink=mix(ink,ink/mix(.60,1.,vAo)*mix(.80,1.,vAo),soften);
    // The leaf texture's own light-dark banding along each hanging rope evens out toward its
    // local mean (mip 4), so strands melt into one mass instead of striping.
    vec3 lum=vec3(.3,.59,.11);
    float even=clamp(dot(textureLod(treeAtlas,vUv,4.).rgb,lum)/max(dot(t.rgb,lum),.03),.5,2.);
    ink*=mix(1.,even,soften);
  }
  float snow=foliage?(vSpecies>4.5&&vSpecies<8.5?1.:.6):.5;
  vec3 color=sceneLight(ink,vWorld,n,snow,.18,.14);
  if(foliage){
    // Thin leaves pass sunlight: brighten cards whose shading normal faces away from the sun.
    // Sun behind the crowns (looking toward the sun across the map; envEye = camera → focus,
    // compared on the ground plane since the camera looks down): the thin outer leaves glow along
    // each silhouette as in back-lit photos; nothing when the sun is behind the viewer.
    float facing=max(0.,dot(normalize(envEye.xz+1e-4),normalize(envSun.xz+1e-4)))*smoothstep(0.,.15,envSun.y);
    // The shadow at the leaf itself is only read by these terms: back-lit cards, the rim glow and
    // the golden-hour sun side. A card facing the sun with the sun behind the viewer skips its taps.
    float nl=dot(n,envSun);
    float lit=nl<0. || facing>0. || golden>0. && nl>0.?lightAt(vWorld):0.,back=max(0.,-nl)*lit;
    float rim=1.-abs(dot(n,envEye));
    // In the golden hour the light through and around the leaves is a warm olive-amber, not the
    // beam's colour on green ink (that summed to neon lime), and a little weaker.
    vec3 lum3=vec3(.3,.59,.11);
    vec3 through=mix(envBeam,vec3(dot(envBeam,lum3))*vec3(.88,.70,.36),golden)*(1.-.35*golden);
    color+=ink*through*(back*.28*vAo+facing*rim*rim*.34*lit);
    // Skylight bounced up from the lawn and paving lifts the undersides (and a little the sides).
    color+=ink*envSky*(max(0.,-n.y)*.16+.05*(1.-abs(n.y)));
    if(golden>0.){
      // Keep chroma in check: deep green in the shade, a warm olive/golden cast only where the
      // low sun reaches (sun-facing edges), never saturated yellow-green.
      float L=dot(color,lum3),sun=clamp(dot(n,envSun)*2.,0.,1.)*lit;
      vec3 calm=(vec3(L)+(color-vec3(L))*.80)*vec3(.92,.97,1.);
      vec3 olive=L*vec3(1.02,1.,.50)*.78;
      color=mix(color,mix(calm,olive,sun*.42),golden);
    }
  }
  // A fading hull leans toward its card crown's mean (measured at the fade spans: the hull renders
  // ≈ 7 % redder and bluer, i.e. paler), in step with the card share, so the dissolve keeps the tone.
  if(vDither.y<0. && foliage)color*=mix(vec3(1.),vec3(.93,.98,.92),vDither.x);
  DISCARD(fadeCut)
  gl_FragColor=vec4(color,frameAlpha(vWorld.y));
}`;async function Y7($){let X=await z2("art/3d/"+$,{read:"blob"});return new Response(X.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function B7($,X,Q){let N=X.templates[Q],K=N.vertexCount,M=N.vertexOffset*16,B=new DataView($),D=new Float32Array(K*3),V=new Int8Array(K*3),W=new Uint16Array(K*2),Y=new Uint8Array(K),H=new Uint8Array(K),G=new Uint8Array(K);for(let P=0;P<K;P++){let S=M+P*16;for(let z=0;z<3;z++)D[3*P+z]=B.getInt16(S+2*z,!0)/64,V[3*P+z]=B.getInt8(S+6+z);Y[P]=B.getUint8(S+9),W[2*P]=B.getUint16(S+10,!0),W[2*P+1]=B.getUint16(S+12,!0),H[P]=B.getUint8(S+14),G[P]=B.getUint8(S+15)}let _=new p1.BufferGeometry;return _.setAttribute("position",new p1.BufferAttribute(D,3)),_.setAttribute("normal",new p1.BufferAttribute(V,3,!0)),_.setAttribute("uv",new p1.BufferAttribute(W,2,!0)),_.setAttribute("kind",new p1.BufferAttribute(Y,1)),_.setAttribute("drop",new p1.BufferAttribute(H,1)),_.setAttribute("ao",new p1.BufferAttribute(G,1)),_.setIndex(new p1.BufferAttribute(new Uint16Array($,X.vertexBytes+N.indexOffset*2,N.indexCount),1)),_}function M7($){let X=$.attributes.kind.array,Q=$.attributes.position.array,N=$.index.array,I=[],K=[];for(let G=0;G<X.length;G++)if(X[G]===2)K.push(G);for(let G=0;G<N.length;G+=3)if(X[N[G]]===4)I.push(N[G],N[G+1],N[G+2]);if(K.length<8)return null;let M=0,B=0,D=K[0],V=K[0];for(let G of K){if(M+=Q[G*3],B+=Q[G*3+2],Q[G*3+1]>Q[D*3+1])D=G;if(Q[G*3+1]<Q[V*3+1])V=G}M/=K.length,B/=K.length;let W=[,,,,,,].fill(-1),Y=[,,,,,,].fill(-1);for(let G of K){if(G===D||G===V)continue;let _=Q[G*3]-M,P=Q[G*3+2]-B,S=_*_+P*P,z=Math.floor((Math.atan2(P,_)/Math.PI+1)*3)%6;if(S>Y[z])Y[z]=S,W[z]=G}let H=W.filter((G)=>G>=0);if(H.length<3)return null;for(let G=0;G<H.length;G++){let _=H[G],P=H[(G+1)%H.length];I.push(D,_,P,V,P,_)}return I}function H7($,X,Q){let K=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],M=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],B=[150,170,230,230,170,150],D=[0.5,0.75,0.5,0.6666666666666666],V=[],W=[],Y=[],H=[],G=[],_=[],P=[],S=[];for(let A of $){let q=0,R=Math.abs(Math.sin(A[0][0]*12.9898+A[0][1]*78.233)*43758.5453)%1;for(let k=0;k<A.length;k++){let[T,m]=A[k],[r,t]=A[Math.max(0,k-1)],[a,y]=A[Math.min(A.length-1,k+1)],o=a-r,p=y-t,E=Math.hypot(o,p)||1;if(o/=E,p/=E,k)q+=Math.hypot(T-r,m-t);let Z1=p,J1=-o,e=X(T,m),V1=D[0]+(D[1]-D[0])*Math.abs(q/4%2-1),I1=V.length/3;if(K.forEach(([Q1,j1],z1)=>{V.push(T+Z1*Q1,e+j1,m+J1*Q1),W.push(Math.round(Z1*M[z1][0]*127),Math.round(M[z1][1]*127),Math.round(J1*M[z1][0]*127)),Y.push(Math.round(V1*65535),Math.round((D[2]+(D[3]-D[2])*z1/5)*65535)),H.push(2),G.push(0),_.push(B[z1]),P.push(6,R,1)}),k)for(let Q1=0;Q1<5;Q1++){let j1=I1-6+Q1,z1=I1+Q1;S.push(j1,z1,j1+1,j1+1,z1,z1+1)}}}let z=new p1.BufferGeometry;z.setAttribute("position",new p1.BufferAttribute(new Float32Array(V),3)),z.setAttribute("normal",new p1.BufferAttribute(new Int8Array(W),3,!0)),z.setAttribute("uv",new p1.BufferAttribute(new Uint16Array(Y),2,!0)),z.setAttribute("kind",new p1.BufferAttribute(new Uint8Array(H),1)),z.setAttribute("drop",new p1.BufferAttribute(new Uint8Array(G),1)),z.setAttribute("ao",new p1.BufferAttribute(new Uint8Array(_),1)),z.setAttribute("treeInfo",new p1.BufferAttribute(new Float32Array(P),3)),z.setIndex(new p1.BufferAttribute(new Uint32Array(S),1)),z.computeBoundingSphere();let U=new p1.Mesh(z,Q);return U.renderOrder=v3,U.layers.enable(3),U}function U0($,X,Q,N,I,K,M=new Set,B=[]){let D=new p1.Group;$.add(D);let V=new Set(x5.map(([O,b])=>O+","+b)),W=(O)=>h5.some(([b,c,w])=>(O[1]-b)**2+(O[2]-c)**2<w*w),Y=[],H=[];X.forEach((O,b)=>{if(!V.has(O[1]+","+O[2])&&!W(O)&&!M.has(O))Y.push(O),H.push(Number(I[b])||0)});let G=new Uint8Array(Y.length),_=new Uint8Array(Y.length),P=new p1.ShaderMaterial({uniforms:D8,vertexShader:G0,fragmentShader:D0,side:p1.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:p1.EqualDepth,depthWrite:!1}),S=new p1.ShaderMaterial({uniforms:D8,vertexShader:G0,fragmentShader:D0,side:p1.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),z=new p1.ShaderMaterial({uniforms:D8,vertexShader:G0,fragmentShader:D0,side:p1.DoubleSide}),U=new p1.Object3D,A=new Map,q=new Map,R=!1,k,T=D3[P2().treeDetail]||D3[2],m=[],r=!1,t=null,a=0,y=null,o=!1,p=()=>!P2().treeDetail;D8.treeClumps.value=p()?0:1;let E=new Set,Z1=0,J1=0,e=new Map,V1=new Float32Array(Y.length),I1=(O)=>Math.abs(Math.round(O[1]*7+O[2]*13))%2,Q1=(O)=>Math.abs(Math.sin(O[1]*12.9898+O[2]*78.233)*43758.5453)%1,j1=(O)=>{let[,b,c,w]=O;return U.position.set(b,N(b,c),c),U.rotation.set(0,Math.abs(b*19+c*37)%6.28,0),U.scale.setScalar(w),U.updateMatrix(),U.matrix};function z1(O){let b=H[O];return b===1?5:b===2?7:b===3?4:b===4?2:b===5?9:0}let F1=w8.then(()=>Promise.all([Y7("trees-species.bin.gz"),z2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((O)=>O.ok?O.json():null).catch(()=>null),L8(()=>i2("art/3d/tree-atlas.webp")),n8()])).then(([O,b,c,w])=>{w.flipY=!1,w.anisotropy=4,w.generateMipmaps=!0,w.minFilter=p1.LinearMipmapLinearFilter,D8.treeAtlas.value=w,D8.treeBark.value=b.barkCells.map((g)=>new p1.Vector4(...g));let s=new Map;X.forEach((g,f)=>s.set(g,f)),Y.forEach((g,f)=>{let x=c?.species?.[s.get(g)];G[f]=x===void 0?z1(f):parseInt(x,36),_[f]=c?.paint?.[s.get(g)]==="1"?16:0;let X1=c?.scale?.[s.get(g)];if(X1)Y[f]=[g[0],g[1],g[2],X1]});let G1=Y.map((g)=>g[3]).sort((g,f)=>g-f),H1=G1[G1.length>>1]||1;Y.forEach((g,f)=>{let x=Math.abs(Math.sin(g[1]*39.3468+g[2]*11.135)*24634.6345)%1;V1[f]=Math.min(1.1,Math.max(0.93,Math.sqrt(g[3]/H1)))*(0.97+0.15*x)});let T1=new Map,P1=(g)=>{if(!T1.has(g))T1.set(g,B7(O,b,g));return T1.get(g)},w1=(g,f)=>{let x=0,X1=0,K1=0,_1=g.map((_2)=>{let d2=P1(W0[G[_2]]+(f?"-farlow-":"-far-")+I1(Y[_2]));return x+=d2.attributes.position.count,X1+=d2.index.count,d2.userData.coarse??=M7(d2)||Array.from(d2.index.array),K1+=d2.userData.coarse.length,d2}),k1=new Float32Array(x*3),E1=new Int8Array(x*3),h=new Uint16Array(x*2),Y1=new Uint8Array(x),O1=new Uint8Array(x),L1=new Uint8Array(x),g1=new Float32Array(x*3),D2=new Uint32Array(X1),s1=new Uint32Array(K1),r1=new Map,I2=0,b1=0,k2=0;g.forEach((_2,d2)=>{let x2=_1[d2],$8=x2.attributes.position.count,M2=j1(Y[_2]).elements,e1=x2.attributes.position.array,J8=x2.attributes.normal.array,v2=G[_2],r2=Q1(Y[_2]);for(let X2=0,w2=3*I2;X2<$8;X2++,w2+=3){let $1=e1[3*X2],D1=e1[3*X2+1],l1=e1[3*X2+2];k1[w2]=M2[0]*$1+M2[4]*D1+M2[8]*l1+M2[12],k1[w2+1]=M2[1]*$1+M2[5]*D1+M2[9]*l1+M2[13],k1[w2+2]=M2[2]*$1+M2[6]*D1+M2[10]*l1+M2[14];let n1=J8[3*X2],Q2=J8[3*X2+1],t1=J8[3*X2+2],H2=M2[0]*n1+M2[4]*Q2+M2[8]*t1,a1=M2[1]*n1+M2[5]*Q2+M2[9]*t1,S2=M2[2]*n1+M2[6]*Q2+M2[10]*t1,h2=127/(Math.hypot(H2,a1,S2)||1);E1[w2]=Math.round(H2*h2),E1[w2+1]=Math.round(a1*h2),E1[w2+2]=Math.round(S2*h2),g1[w2]=v2,g1[w2+1]=r2,g1[w2+2]=1}h.set(x2.attributes.uv.array,I2*2),Y1.set(x2.attributes.kind.array,I2),O1.set(x2.attributes.drop.array,I2),L1.set(x2.attributes.ao.array,I2);for(let X2=0;X2<x2.index.count;X2++)D2[b1+X2]=x2.index.array[X2]+I2;for(let X2 of x2.userData.coarse)s1[k2++]=X2+I2;r1.set(_2,{start:I2,count:$8,template:x2}),I2+=$8,b1+=x2.index.count});let B2=new p1.BufferGeometry;B2.setAttribute("position",new p1.BufferAttribute(k1,3)),B2.setAttribute("normal",new p1.BufferAttribute(E1,3,!0)),B2.setAttribute("uv",new p1.BufferAttribute(h,2,!0)),B2.setAttribute("kind",new p1.BufferAttribute(Y1,1)),B2.setAttribute("drop",new p1.BufferAttribute(O1,1)),B2.setAttribute("ao",new p1.BufferAttribute(L1,1)),B2.setAttribute("treeInfo",new p1.BufferAttribute(g1,3)),B2.setIndex(new p1.BufferAttribute(D2,1));let O2=new p1.Mesh(B2,z);O2.renderOrder=v3,O2.layers.enable(3),O2.userData.full=B2.index,O2.userData.coarse=new p1.BufferAttribute(s1,1),B2.computeBoundingSphere();for(let _2 of r1.values())_2.mesh=O2;return{mesh:O2,refs:r1}},j=()=>{let g=new Map;return Y.forEach((f,x)=>{let X1=[Math.floor(f[1]/d5),Math.floor(f[2]/d5)].join("/");if(!g.has(X1))g.set(X1,[]);g.get(X1).push(x)}),[...g.values()]},d=(g,f)=>{for(let x of m)D.remove(x),x.geometry.dispose();m=[],A.clear(),r=f,t=null;for(let{mesh:x,refs:X1}of g){if(o)x.geometry.setIndex(x.userData.coarse);D.add(x),m.push(x);for(let[K1,_1]of X1)A.set(K1,_1)}for(let x of o1)d1(x,!1);for(let x of E)if(e.has(x))F(x,e.get(x));else d1(x,!1)};if(y=(g,f=!1)=>{let x=++a,X1=j();if(!f){d(X1.map((k1)=>w1(k1,g)),g);return}let K1=[];t=g;let _1=()=>{if(x!==a){for(let k1 of K1)k1.mesh.geometry.dispose();return}if(K1.push(w1(X1[K1.length],g)),K1.length<X1.length){l5(_1);return}d(K1,g),Q()};l5(_1)},y(p()),B.length)D.add(H7(B,N,z));for(let g of W0)for(let f of[0,1]){let x=g+"-near-"+f,X1=P1(x).clone();X1.setAttribute("treeInfo",new p1.InstancedBufferAttribute(new Float32Array(Math.max(3*D3[2].count,T.count)*3),3));let K1=new p1.InstancedMesh(X1,P,Math.max(3*D3[2].count,T.count));K1.renderOrder=v3,K1.layers.enable(3),K1.count=0,K1.frustumCulled=!1;let _1=new p1.InstancedMesh(X1,S,K1.instanceMatrix.count);_1.instanceMatrix=K1.instanceMatrix,_1.renderOrder=v3-0.01,_1.layers.enable(3),_1.count=0,_1.visible=!1,_1.frustumCulled=!1,K1.userData.pre=_1,D.add(_1,K1),q.set(x,K1)}if(R=!0,Q(),K?.(),u1)A1(u1);if(k)v(...k)}).catch((O)=>console.warn("Trees",O));function d1(O,b){let{mesh:c,start:w,count:s}=A.get(O),G1=c.geometry.attributes.kind,H1=A.get(O).kinds??=G1.array.slice(w,w+s);if(b)G1.array.set(H1,w);else G1.array.fill(9,w,w+s);G1.addUpdateRange(w,s),G1.needsUpdate=!0}let u1=null,o1=new Set,i1=(O)=>{let b=O[1]-u1.x,c=O[2]-u1.z,w=b*u1.dx+c*u1.dz;return w>-(u1.back??u1.r)&&w<u1.length&&Math.abs(b*u1.dz-c*u1.dx)<u1.r+3.4*O[3]};function A1(O){if(u1=O,!R)return;for(let b of o1)if(!E.has(b))d1(b,!0);if(o1=new Set,u1)Y.forEach((b,c)=>{if(i1(b)){if(o1.add(c),!E.has(c))d1(c,!1)}});if(Z1=0,k)v(...k);Q()}let J=(O)=>Math.max(1,Math.round(T.span*V1[O]));function F(O,b){let{mesh:c,start:w,count:s}=A.get(O),G1=c.geometry.attributes.treeInfo,H1=b?-b:1;for(let T1=w;T1<w+s;T1++)G1.array[3*T1+2]=H1;G1.addUpdateRange(3*w,3*s),G1.needsUpdate=!0}function v(O,b,c=k?.[2]){if(k=[O.clone(),b,c],!R)return;let{flat:w,radius:s}=T,G1=c?Math.sin(c.azimuth):0,H1=c?Math.cos(c.azimuth):0,T1=c?Math.sin(c.pitch):1,P1=c?Math.cos(c.pitch):0,w1=c&&!w?(h)=>{let Y1=h[1]-O.x,O1=h[2]-O.z;return Math.hypot(Y1*H1-O1*G1,(Y1*G1+O1*H1)*T1-5.5*h[3]*P1)}:(h)=>Math.hypot(h[1]-O.x,h[2]-O.z),j=12+0.2*b,d=b*(c?.aspect||1)/2,g=b/2,f=c&&!w?(h)=>{let Y1=h[1]-O.x,O1=h[2]-O.z;return Math.max(0,Math.abs(Y1*H1-O1*G1)-d,Math.abs((Y1*G1+O1*H1)*T1-5.5*h[3]*P1)-g)}:()=>0,x=(h)=>b<J(h)*x3?1:0,X1=w?()=>b<=T.span:(h)=>b<J(h)*x3*(E.has(h)?1.5:1.25),K1=Y.map((h,Y1)=>[w1(h),Y1,f(h)]).filter(([h,Y1,O1])=>!o1.has(Y1)&&X1(Y1)&&(!w||h<s)&&O1<(E.has(Y1)?2*j:j)).sort((h,Y1)=>E.has(Y1[1])-E.has(h[1])||(w?0:x(Y1[1])-x(h[1]))||h[0]-Y1[0]).slice(0,3*T.count),_1=(h)=>(h[1]-O.x)*G1+(h[2]-O.z)*H1;K1.sort(c&&!w?(h,Y1)=>_1(Y[Y1[1]])-_1(Y[h[1]]):(h,Y1)=>h[0]-Y1[0]);let k1=new Set(K1.map(([,h])=>h));if(!w){let h=Math.exp(Math.round(Math.log(b)/n5)*n5),Y1=D8.treeShadowSpan.value;if(h!==Y1){let O1=(L1)=>[...e.values()].some((g1)=>L1>g1&&L1<g1*x3);if(D8.treeShadowSpan.value=h,O1(Y1)||O1(h))J1++,Q()}}if(Math.abs(b-Z1)<Z1*0.12&&k1.size===E.size&&[...k1].every((h)=>E.has(h)))return;for(let h of E)if(!k1.has(h)){if(e.has(h))F(h,0),e.delete(h);d1(h,!o1.has(h))}for(let h of q.values())h.count=0,h.visible=!1;let E1=new Set;for(let[h,Y1]of K1){let O1=Y[Y1],L1=q.get(W0[G[Y1]]+"-near-"+I1(O1)),g1=L1.geometry.attributes.treeInfo;if(L1.count>=L1.instanceMatrix.count)continue;let D2=T.detail;if(w){if(!E.has(Y1))d1(Y1,!1)}else{let s1=J(Y1);if(e.get(Y1)!==s1)F(Y1,s1),e.set(Y1,s1);D2+=2+s1}L1.visible=!0,E1.add(Y1),g1.setXYZ(L1.count,G[Y1]+_[Y1],Q1(O1),D2),g1.needsUpdate=!0,L1.setMatrixAt(L1.count++,j1(O1)),L1.instanceMatrix.needsUpdate=!0}for(let h of E)if(!E1.has(h)&&k1.has(h)){if(e.has(h))F(h,0),e.delete(h);d1(h,!0)}for(let h of q.values())h.userData.pre.count=h.count,h.userData.pre.visible=h.visible;E=E1,Z1=b,J1++,Q()}if(s2((O,b)=>{T=D3[b.treeDetail]||D3[2],Z1=0,D8.treeClumps.value=b.treeDetail>0?1:0;let c=!b.treeDetail;if(y){if(c===r)a++,t=null;else if(c!==t)y(c,!0)}if(k)v(...k)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:D8,stats:()=>({kept:Y.length,shown:E.size,fading:e.size,shadowSpan:D8.treeShadowSpan.value,c:[...e.values()].sort((O,b)=>O-b)})};return{group:D,update:v,get version(){return J1},loaded:F1.then(()=>{},()=>{}),coarse(O){if(O===o)return;o=O;for(let b of m)b.geometry.setIndex(O?b.userData.coarse:b.userData.full)},cut(O){if(O!==u1&&(O||u1))A1(O)},season(O,b){if(b!==void 0)D8.treeDay.value=b},renderShadow(O,b,c){if(!R)return;let w=c.layers.mask,s=b.background,G1=O.autoClear;D8.treeDepth.value=1,c.layers.set(3),b.background=null,O.autoClear=!1,O.render(b,c),D8.treeDepth.value=0,c.layers.mask=w,b.background=s,O.autoClear=G1}}}var o5=()=>u2.tier!=="low",N7="2",y3=new Map;function V7($,X){if(!y3.has($))y3.set($,z2($+"facade-layout.json"+i5(X),{tries:3}).catch((Q)=>{throw y3.delete($),Q}));return y3.get($)}var i5=($)=>($?$+"&":"?")+"atlas="+N7;async function I0($,X,Q,N){let[I,...K]=await Promise.all([V7($,X),...["colour","mask"].map((M)=>L8(()=>i2($+"facade-"+M+Q+".webp"+i5(X),{priority:N}),{tries:3}))]);for(let M of K)M.anisotropy=4;return{textures:K,layout:I}}var s5="orbit-worker.js?v=overview11";async function _0($,X){let Q=globalThis.campusWorkers?.pop()||null;if(!Q&&typeof Worker==="function")Q=new Worker(s5),Q.onerror=(Y)=>{Y.preventDefault?.(),Q.failed=!0};let N=await X,I=N.geometryRevision?"?v="+encodeURIComponent(N.geometryRevision):"",K=$+"campus.bin.gz"+I,M=()=>z2(K,{read:"blob",options:{cache:"reload"},tries:3}),B=B3($+"campus-first.bin.gz"),D=z2(B||K,{read:"blob",fetcher:e2}).then((Y)=>({blob:Y}),(Y)=>({error:Y}));return{catalog:N,geometry:D,appearance:()=>I0($,I,"-preview").then((Y)=>({atlas:Y,full:!1}),()=>I0($,I,"").then((Y)=>({atlas:Y,full:!0}))).catch((Y)=>{return console.warn("Building appearance",$,Y),null}),revision:I,reload:M,full:B?()=>z2(K,{read:"blob",tries:3}):null,worker:Q}}function W7($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function A0($,X,Q,N,I,K,M,B,D=()=>""){let{catalog:V,revision:W}=X,Y=V.models,H=q5($,V,M,K,Q),G=new Uint8Array(Y.length),_=new N1.DataTexture(G,Y.length,1,N1.RedFormat,N1.UnsignedByteType);_.needsUpdate=!0;let P=new N1.TextureLoader,S=()=>u2.tier==="low"?1:4,z=P.load("art/3d/materials-preview.webp",Q);z.anisotropy=S();let U=new N1.DataTexture(Uint8Array.from(Y.flatMap((L)=>[e3[L.id]||0,Math.round(255*W7(D(L.id)))])),Y.length,1,N1.RGFormat);U.needsUpdate=!0;let A=(L)=>Y.flatMap((u)=>u[L]?[...u[L].map((n)=>Math.min(255,Math.round(n*128))),255]:[0,0,0,0]),q=new N1.DataTexture(Uint8Array.from([...A("tone"),...A("roofTone")]),Y.length,2,N1.RGBAFormat);q.needsUpdate=!0;let R=!1,k=!1,T=Y.some((L)=>e3[L.id]),m={...K,...W5,...z5(Y,M),finishes:{value:U},tones:{value:q},masonry:{value:z},masonryReady:{value:0},palette:{value:z},paletteNormal:{value:z},paletteDetail:{value:0},visibility:{value:_},count:{value:Y.length},clipLo:{value:Array.from({length:8},()=>new N1.Vector3)},clipHi:{value:Array.from({length:8},()=>new N1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},r=new Float32Array(Y.length*8);for(let[L,u]of Y.entries())r.set(u.bounds.slice(0,3),L*8),r.set(u.bounds.slice(3).map((n,B1)=>Math.max(0.01,n-u.bounds[B1])),L*8+4);let t=new N1.DataTexture(r,2,Y.length,N1.RGBAFormat,N1.FloatType);t.needsUpdate=!0,Object.assign(m,{boxTexture:{value:t},facadeCrisp:{value:o5()},faceColour:{value:z},faceMask:{value:z},faceReady:{value:0},faceRects:{value:z},faceGutter:{value:2},faceAtlas:{value:new N1.Vector2(1,1)}});let a=new Map;s2(()=>{m.facadeCrisp.value=o5(),a.clear(),z.anisotropy=S(),z.needsUpdate=!0,Q()});function y(L,u,n){if(Date.now()<(a.get(L)||0))return;a.set(L,1/0),i2(u,{priority:"low",flipY:!0}).then((B1)=>{if(L1){B1.dispose();return}B1.anisotropy=S(),n(B1),Q()},()=>a.set(L,Date.now()+30000))}let o=!1,p=0;function E(L){if(L.value>0)return;let u=performance.now();L.value=0.001;let n=(B1)=>{if(L1)return;let q1=Math.min(1,(B1-u)/450);if(L.value=Math.max(0.001,1-(1-q1)*(1-q1)*(1-q1)),Q(),q1<1)requestAnimationFrame(n)};requestAnimationFrame(n)}function Z1({textures:[L,u],layout:n}){if(m.faceReady.value)m.faceColour.value.dispose(),m.faceMask.value.dispose();if(m.faceRects.value===z){let B1=new Map(n.ids.map((v1,J2)=>[v1,J2])),q1=new Float32Array(Y.length*20);for(let[v1,J2]of Y.entries()){let m1=B1.get(J2.id);if(m1!==void 0)q1.set(n.rects.slice(m1*20,m1*20+20),v1*20)}let h1=new N1.DataTexture(q1,5,Y.length,N1.RGBAFormat,N1.FloatType);h1.needsUpdate=!0,m.faceRects.value=h1,m.faceAtlas.value.set(...n.size),m.faceGutter.value=n.gutter}m.faceColour.value=L,m.faceMask.value=u,E(m.faceReady)}function J1(L,u=!1){let n=L?M.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(u)n.SOLID=1;return new N1.ShaderMaterial({side:N1.DoubleSide,uniforms:m,defines:n,vertexShader:`
        attribute vec4 tint; attribute float owner;
        uniform sampler2D visibility,finishes,boxTexture,tones; varying float nearWeight; uniform float count; varying float finish,aboveBase,occupancy;
        varying vec4 wallTone,roofTone;
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;
        #else
        attribute vec4 roofNormal;varying vec4 vRoof;
        #endif
        varying vec3 world; varying vec4 paint; varying float vOwner;
        #ifdef FACADES
        ${k5}
        #endif
        void main(){
          world=position; paint=tint; vOwner=owner;
          #ifdef FACADES
          facadeFetch(owner,count);
          #endif
          nearWeight=texture2D(visibility,vec2((owner+.5)/count,.5)).r;
          vec2 finishRow=texture2D(finishes,vec2((owner+.5)/count,.5)).rg;
          finish=finishRow.r*255.;occupancy=finishRow.g;
          wallTone=texture2D(tones,vec2((owner+.5)/count,.25))*vec4(vec3(255./128.),1.);
          roofTone=texture2D(tones,vec2((owner+.5)/count,.75))*vec4(vec3(255./128.),1.);
          aboveBase=position.y-texture2D(boxTexture,vec2(.25,(owner+.5)/count)).y;
          #ifdef OVERVIEW
            if(nearWeight>=1.){gl_Position=vec4(3.,3.,3.,1.);return;}
            vec3 low=texture2D(boxTexture,vec2(.25,(owner+.5)/count)).xyz;
            boxSize=texture2D(boxTexture,vec2(.75,(owner+.5)/count)).xyz;
            localBox=(position-low)/boxSize;
          #else
            vRoof=roofNormal;
            if(nearWeight<=0.){gl_Position=vec4(3.,3.,3.,1.);return;}
          #endif
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
          #ifndef OVERVIEW
          // Panes and frames often share the plane of a decimated wall (about half the glass of
          // the library's wings) or of each other. Equal depths went to whichever rounded nearer,
          // so windows turned from glass to blind wall and back with the zoom, and between the
          // whole model and its close-up parts. Glass (12) sits 2 cm and frames, doors and trims
          // (8, 9, 10, 15) 4 cm toward the camera in depth only: walls < glass < mullions, as
          // photographed, at every zoom. Voxel walls are whole 10 cm cells: nothing else moves
          // through. Orthographic camera: projectionMatrix[2][2] is depth per metre.
          float joinery=floor(tint.a*255.+.5);
          float bias=joinery==12.?.02:(joinery==8.||joinery==9.||joinery==10.||joinery==15.?.04:0.);
          gl_Position.z-=bias*abs(projectionMatrix[2][2])*gl_Position.w;
          #endif
        }`,fragmentShader:`
        ${o2}
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;
        uniform float facadeCrisp;
        #else
        varying vec4 vRoof;
        #endif
        ${G5}
        #ifdef FACADES
        ${w5}
        #endif
        varying vec3 world; varying vec4 paint;varying float finish,aboveBase,occupancy; uniform sampler2D districtTex,masonry;uniform float masonryReady;
        varying float nearWeight,vOwner;varying vec4 wallTone,roofTone;
        uniform vec3 clipLo[8],clipHi[8];uniform float clipOwner[8];uniform int clipCount;
        #ifdef OVERVIEW
        uniform sampler2D faceColour,faceMask,faceRects;uniform float faceReady,faceGutter;uniform vec2 faceAtlas;
        #endif
        uniform bool districtView;uniform int activeZone;uniform vec4 bounds;uniform vec3 zoneColors[12];
        void main(){
          bool clipCut=false;
          #ifndef SOLID
          for(int i=0;i<8;i++){
            if(i>=clipCount)break;
            if(abs(vOwner-clipOwner[i])<.5 && all(greaterThan(world,clipLo[i])) && all(lessThan(world,clipHi[i])))clipCut=true;
          }
          #endif
          vec3 n=normalize(cross(dFdx(world),dFdy(world)));
          // Shadow lookups on a smoothed roof step off the stairs (10 cm voxel steps otherwise
          // shadow each other); sceneLight adds the texel-sized normal offset for every surface.
          float lift=0.,tiled=0.;
          #ifndef OVERVIEW
          // Stepped voxel roofs shade and texture by their roof plane, not by tread and riser.
          if(vRoof.w>.5 && dot(vRoof.xyz,vRoof.xyz)>.25){
            vec3 plane=normalize(vRoof.xyz);
            if(plane.y>.25 && n.y>-.5){n=plane;lift=.15;tiled=1.;}
          }
          #endif
          float sw=floor(paint.a*255.+.5);
          // Tile grooves shadow part of every course (the stepped facets used to darken it); in
          // sun the smoothed voxel roofs then match the photographed 办公楼 tiles (~#5C5F5A).
          vec3 rgb=paint.rgb*(1.-.28*tiled);
          float glass=sw==12.?1.:0.;
          vec3 a=abs(n);
          // Near/far dither fade: decided here, discarded at the end. Texture gradients and footprints
          // below use screen-space derivatives, which are undefined beside fragments that already
          // discarded (wrong mip levels and dark speckle in the fading half).
          bool fadeCut=false;
          #ifndef SOLID
          if(nearWeight>0. && nearWeight<1.){
            float sampleRank=fract(dot(mod(floor(gl_FragCoord.xy),4.),vec2(.3125,.25))+.03125);
            #ifdef OVERVIEW
            fadeCut=sampleRank<nearWeight;
            #else
            fadeCut=sampleRank>=nearWeight;
            #endif
          }
          #endif
          #ifdef OVERVIEW
          // Tile roofs darken by the groove shade of the smoothed near roofs, so a roof keeps its
          // tone when the detailed model takes over. The atlas has the near colours baked in
          // (tools/detail/near_tints.mjs); this is for the voxel paint where it does not match.
          if(sw>3.5 && sw<6.5 && n.y>.25 && n.y<.95)rgb*=.72;
          float atlasGlass=0.,atlasMatch=0.;
          if(faceReady>0.){
            float side,depth,reach;vec2 coord;
            if(a.y>max(a.x,a.z)){
              side=2.;coord=localBox.xz;depth=localBox.y;reach=boxSize.y;
            }else if(a.x>a.z){
              side=n.x>0.?0.:1.;coord=localBox.zy;depth=n.x>0.?localBox.x:1.-localBox.x;reach=boxSize.x;
            }else{
              side=n.z>0.?3.:4.;coord=localBox.xy;depth=n.z>0.?localBox.z:1.-localBox.z;reach=boxSize.z;
            }
            // Texel rectangle of this face in the full-size atlas (facade-layout.json, same layout
            // for the half-size previews): x, y, width, height, with a gutter of faceGutter texels.
            vec4 rect=texelFetch(faceRects,ivec2(int(side+.5),int(vOwner+.5)),0);
            vec2 inner=(rect.zw-2.*faceGutter)/faceAtlas;
            vec2 sampleUV=(rect.xy+faceGutter)/faceAtlas+inner*clamp(coord,0.,1.);
            // Derive gradients before the tile offset; adjacent buildings occupy unrelated atlas cells.
            vec2 dx=dFdx(coord)*inner,dy=dFdy(coord)*inner;
            // Close up, one atlas texel (≈ 0.8 m of wall) spans several pixels and bilinear filtering
            // smears the model's windows into blobs. Sample it 'sharp-bilinear' instead: nearest texel
            // inside, a one-pixel blend across texel borders. Windows, mullions and glass then keep the
            // detailed model's rectangles, and the swap to it is no longer a jump from blur to crisp.
            // Same fetch count; every tier but low (the lean switch keeps it).
            #ifndef PANES
            // The blend weight follows the texel's pixel size, so the windows sharpen continuously
            // with the zoom (a gate at 260 m switched them). Beyond ~500 m a texel is under 1.5 px
            // on any screen and the weight is 0: the gate there only skips the work.
            if(facadeCrisp>.5 && envSpan<520.){
              vec2 texSize=vec2(textureSize(faceColour,0)),texel=sampleUV*texSize-.5;
              float crisp=1.-smoothstep(.30,.65,max(length(dx*texSize),length(dy*texSize)));
              vec2 cell=floor(texel),f=clamp((texel-cell-.5)/max((abs(dx)+abs(dy))*texSize,vec2(1e-3))+.5,0.,1.);
              sampleUV=mix(sampleUV,(cell+f+.5)/texSize,crisp);
            }
            #endif
            vec3 mask=textureGrad(faceMask,sampleUV,dx,dy).rgb;
            float gap=(mask.r-depth)*reach,tolerance=max(gap>0.?3.5:1.6,reach*.07);
            float match=mask.b*(1.-smoothstep(tolerance,tolerance*2.,abs(gap)))*step(.5,rect.z);
            // Walls hidden behind another part of the building in this side's projection (a
            // courtyard's far wing, a set-back storey) have no texels of their own, and the
            // decimated paint there is a patchwork of merged triangles (red and white wedges on
            // 老生物楼) that turned into windowed walls when the detailed model took over. They
            // borrow the front wall's texels instead: same storeys, same window rows.
            if(gap>0. && a.y<.3)match=max(match,mask.b*smoothstep(tolerance,tolerance*2.,gap)*step(.5,rect.z));
            vec3 face=textureGrad(faceColour,sampleUV,dx,dy).rgb;
            float pane=mask.g;
            #ifdef PANES
            // The atlas (≈ 0.85 m a texel) blurs the 2.2 × 1.9 m panes into grey-brown smudges.
            // Its glass coverage is box-filtered, so its ½ level traces the pane edges: threshold it
            // (antialiased) while a pane (2–3 texels) spans ≥ 2 px, and split the texel colour back
            // into plain wall and pane glass (#677A80). Farther out the filtered blend stays.
            if(facadeCrisp>.5){
              vec2 texSize=vec2(textureSize(faceMask,0));
              float sharp=1.-smoothstep(.8,1.4,max(length(dx*texSize),length(dy*texSize)));
              vec3 paneColour=vec3(103.,122.,128.)/255.;
              vec3 wall=mask.g<.85?clamp((face-mask.g*paneColour)/(1.-mask.g),0.,1.):paint.rgb;
              pane=mix(mask.g,clamp((mask.g-.5)/max(fwidth(mask.g),1e-3)+.5,0.,1.),sharp);
              face=mix(wall,paneColour,pane);
            }
            #endif
            match*=faceReady;
            rgb=mix(rgb,face,match);
            glass=mix(glass,pane,match);atlasGlass=pane;atlasMatch=match;
            // The atlas already carries the wall's own pattern; the material grid must not fight it.
            materialDamp=1.-.8*match;
          }
          #endif
          // Flat roofs of the voxel buildings (concrete 11, membrane 7, render 2 and panel 13 tops
          // above the ground floor) take a grey membrane with roll seams and weathering instead of
          // the pale wall colour: from the air a roof is never the brightest surface (critique 5
          // #1; aerials ≈ #6a6a66–#8b8a84). Detail from roofDetail() (no texture fetch), fading
          // with distance. Dark roofs (l < .3) already read right and keep their colour.
          // Flat lids in the tile class 6 (Tsinghua's footprint models, PKU's city blocks such as
          // 方正大厦 and 物理学院楼) carry the orthophoto's sunlit roof mean (≈ #C3BCAD) and read as
          // blank cream boxes beside the landmarks (critique 7 #6): grey ones take the membrane too;
          // coloured glazed tile (chroma) keeps its hue.
          // Measured roof colour (catalog roofTone, orthophoto median): up-facing faces at their own
          // luminance, before the flat-lid membrane below, near and far alike.
          if(n.y>.5 && roofTone.a>.5 && !districtView)rgb=roofTone.rgb*dot(rgb,vec3(.2126,.7152,.0722));
          float roofChroma=max(max(rgb.r,rgb.g),rgb.b)-min(min(rgb.r,rgb.g),rgb.b),surfaceSw=sw;
          bool lid=n.y>.9 && (sw==11.||sw==7.||sw==2.||sw==13.||sw==6. && roofChroma<.13);
          #ifdef OVERVIEW
          // Edge collapse leans flat lids (n.y down to ~.6) and relabels much of them: most
          // overview lids carry class 3 (paint a greenish cream, chroma ≈ .15) or 15 where the detailed
          // model has concrete, render or grey tile (6), and the atlas paints a cream-green top that failed the chroma test.
          // Those lids stayed pale cream while the detailed model's are membrane, so roofs changed
          // tone when it took over (燕东园, 28楼 blocks). Chroma is read from the voxel paint here,
          // as on the detailed model; tile classes keep the strict test (their pitches are real).
          float paintChroma=max(max(paint.r,paint.g),paint.b)-min(min(paint.r,paint.g),paint.b);
          // Class 3 lids judge by the atlas top, which carries the detailed model's colours: the
          // cream-green tops (chroma ≈ .15) are membrane up close, orange and tan ones are not.
          // Grey 'glass' lids (12) are decimation labels too; their sky sheen read pale cyan.
          // Bluish or pinkish pale tops (light-blue roofs) keep their hue.
          bool plain=sw==11.||sw==7.||sw==2.||sw==13.||sw==15. && paintChroma<.13||(sw==3.||sw==12.) && roofChroma<.2 && paintChroma<.22 && rgb.b<rgb.g+.02 && rgb.r<rgb.g+.06;
          lid=n.y>.9 && (plain || sw==6. && paintChroma<.13) || n.y>.6 && plain;
          #endif
          if(lid && aboveBase>3.5){
            // A membrane lid of the tile class samples the concrete swatch, not the barrel tiles:
            // up close the tile atlas turned those roofs pink-brown with ribs (critique 38, 清芬园).
            if(sw==6. || sw==3. || sw==15. || sw==12.)surfaceSw=11.;
            glass=0.;
            float l=dot(rgb,vec3(.3,.59,.11));
            float fp=max(length(dFdx(world.xz)),length(dFdy(world.xz)));
            vec3 membrane=vec3(.43,.43,.42)*(.80+.30*min(l,1.));
            // Stains, seams and gravel (orbit-shadow.js roofDetail).
            membrane=roofDetail(membrane,world.xz,fp,mod(vOwner,97.));
            rgb=mix(rgb,membrane,smoothstep(.30,.45,l));
          }
          vec3 baseColour=rgb;
          vec2 uv=a.y>max(a.x,a.z)?world.xz:(a.x>a.z?vec2(world.z,-world.y):vec2(world.x,-world.y));
          float footprint=max(length(dFdx(uv)),length(dFdy(uv)));
          // Atlas albedo keeps the voxel colour as its base; the normal map adds brick, tile
          // and panel relief to the lighting at close range (see orbit-materials.js).
          MaterialSample m=sampleMaterial(surfaceSw,world,n,rgb);
          rgb=m.albedo;
          #ifdef OVERVIEW
          // The decimated overview labels whole wall strips as glass (material 12, mirror-like);
          // where the atlas matches, its window mask decides how glossy the wall is instead.
          // Otherwise sky sheen turns those walls into pale translucent-looking shells.
          m.rough=mix(m.rough,mix(.76,materialInfo[12].y,atlasGlass),atlasMatch);
          m.f0=mix(m.f0,mix(.02,materialInfo[12].z,atlasGlass),atlasMatch);
          #endif
          if(masonryReady>0. && finish>.5 && a.y<.35 && (sw==2. || sw==15.)){
            bool brick=finish<1.5 ? paint.r>paint.g*1.14 :
              (max(max(paint.r,paint.g),paint.b)<.70 && abs(paint.r-paint.b)<.15);
            if(brick){
              vec2 plane=vec2(dot(world.xz,normalize(vec2(n.z,-n.x))),world.y)/vec2(.92,.82);
              vec2 tileUV=fract(plane)*.992+.004;
              vec2 atlas=vec2((tileUV.x+step(1.5,finish))*.5,tileUV.y);
              vec3 grain=textureGrad(masonry,atlas,dFdx(plane)*vec2(.496,.992),dFdy(plane)*vec2(.496,.992)).rgb;
              float value=dot(grain,vec3(.299,.587,.114));
              float centre=finish<1.5?.30:.36;
              rgb=mix(rgb,baseColour+clamp(value-centre,-.20,.20)*.45,(1.-smoothstep(.065,.20,footprint))*masonryReady);
            }
          }
          if(districtView){
            int zone=int(texture2D(districtTex,(world.xz-bounds.xy)/bounds.zw).r*255.+.5);
            if(zone>0)rgb=mix(rgb,zoneColors[zone-1],activeZone==0 || zone==activeZone?.55:.13);
          }
          #ifdef FACADES
          Facade fac=facadeShade(baseColour,rgb,world,n,sw,footprint);
          rgb=fac.rgb;glass=max(glass,fac.glass);
          #endif
          // Measured wall colour (catalog tone) after any facade repaint: walls only, at their own
          // luminance, so trims and grain stay; clear glass keeps its colour. The far atlas texel is a
          // filtered wall/pane blend (glass = pane coverage, often .3–.6 on a residential wall), so
          // only mostly-glass texels are spared.
          if(abs(n.y)<.5 && wallTone.a>.5 && !districtView)rgb=mix(rgb,wallTone.rgb*dot(rgb,vec3(.2126,.7152,.0722)),1.-smoothstep(.55,.9,glass));
          // Snow on roofs and ledges (orbit-shadow.js roofSnow): it hides the tile relief and gloss.
          float snowLid=aboveBase>.6?roofSnow(n,world.xz):0.;
          if(snowLid>0.){
            rgb=mix(rgb,ROOF_SNOW,snowLid);glass*=1.-snowLid;
            m.rough=mix(m.rough,.92,snowLid);m.f0=mix(m.f0,.02,snowLid);m.normal=normalize(mix(m.normal,n,snowLid*.8));
          }
          // Contact shade along the base of walls stands buildings on the ground.
          float contact=1.-.30*(1.-a.y)*exp(-max(0.,aboveBase)/2.4);
          vec3 outColor=surfaceLight(rgb*contact,world+n*lift,m.normal,.82,.55,.12,m.rough,m.f0);
          #ifdef FACADES
          outColor=facadeGlass(outColor,world,n,fac,envSky,envBeam,envSun,envDark,envPhysical);
          if(fac.lit>=0.)glass=0.;
          #endif
          // Night windows: rooms lit on a hash at the building's evening occupancy (dorms bright,
          // offices sparse). Farther out a pane is under a pixel and the atlas mask averages to
          // little or nothing, so walls take the mean pane share above the ground floor and the
          // occupancy, a touch brighter: the warm speckle of a campus at night from the air.
          float distant=smoothstep(180.,850.,envSpan);
          float paneShare=max(glass,distant*.34*smoothstep(1.,3.,aboveBase));
          if(envPhysical>.5 && envDark>.0 && paneShare>.001 && abs(n.y)<.4){
            vec2 room=floor(vec2(dot(world.xz,vec2(.73,.68))/3.5,world.y/3.2));
            float occupied=step(1.-occupancy,fract(sin(dot(room,vec2(17.13,87.31)))*17319.7));
            float warmth=fract(sin(dot(room,vec2(4.31,29.73)))*1457.);
            vec3 windowLight=mix(vec3(.63,.39,.19),vec3(.52,.46,.33),warmth);
            // Rooms stay a speckle while one spans ≥ 3 px (well into the overview), then blur to the mean.
            float blur=1.-smoothstep(1.5,3.,3.2/max(footprint,1e-3));
            outColor+=paneShare*envDark*mix(occupied,occupancy,blur)*(1.+2.3*distant)*windowLight;
          }
          if(fadeCut || clipCut)discard;
          gl_FragColor=vec4(outColor,frameAlpha(world.y));
        }`})}let e=J1(!0),V1=J1(!1),I1=J1(!0,!0),Q1=J1(!1,!0);B0(V1),B0(Q1);let j1=!1,z1=!1,F1=null;function d1(){if(z1||L1)return;z1=!0;let L=new N1.BufferGeometry;L.setAttribute("position",new N1.Float32BufferAttribute(new Float32Array(9),3)),L.setAttribute("tint",new N1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),L.setAttribute("owner",new N1.Float32BufferAttribute(new Float32Array(3),1)),L.setAttribute("roofNormal",new N1.Int8BufferAttribute(new Int8Array(12),4,!0));let u=new N1.Group;u.add(new N1.Mesh(L,Q1),new N1.Mesh(L,I1));for(let n of u.children)n.frustumCulled=!1;x8(u,()=>{if(L.dispose(),L1)return;j1=!0,o1(),Q()})}let u1=()=>new Set(r1.map((L)=>L.owner));function o1(){if(!j1)return;let L=u1(),u=new Set;for(let h1 of X2.keys())u.add(h1);let n=(h1,v1)=>{let J2=!u.has(h1)&&G[h1]===255,m1=J2&&!L.has(h1)?Q1:J2?J(h1,v1):V1;if(!Array.isArray(m1)&&v1.geometry.groups.length)v1.geometry.clearGroups(),v1.geometry.userData.splitKey=null;if(v1.material!==m1){v1.material=m1;let Z2=Array.isArray(m1)?V1:m1;for(let A2 of v1.children)if(A2.material===V1||A2.material===Q1)A2.material=Z2}};for(let[h1,v1]of s)n(h1,v1);let B1=n1?.requested();if(B1!=null&&n1.showing(B1))for(let h1 of n1.meshes())n(B1,h1);let q1=(h1)=>u.has(h1)||L.has(h1);if(F1)for(let[h1,v1]of w.entries())A1(v1,F1[h1],q1);if(b1)A1(b1,null,q1,u.size+L.size)}let i1=[I1,e];function A1(L,u,n,B1){let q1=L.geometry,h1=I1,v1=null,J2=u?u.some(n):B1>0;if(J2&&!_2.size)h1=e;else if(J2){h1=i1,v1=[];let m1=(Z2,A2)=>{let L2=_2.get(Z2);if(!L2||!L2[1])return;let N2=v1.at(-1);if(N2&&N2[2]===A2&&N2[0]+N2[1]===L2[0])N2[1]+=L2[1];else v1.push([L2[0],L2[1],A2])};if(u)for(let Z2 of u)m1(Z2,n(Z2)?1:0);else for(let Z2 of _2.keys())m1(Z2,n(Z2)?1:0)}if(!v1&&!q1.groups.length){L.material=h1;return}if(q1.clearGroups(),v1)for(let[m1,Z2,A2]of v1)q1.addGroup(m1,Z2,A2);L.material=h1}function J(L,u){let n=r1.slice(0,8).filter((v1)=>v1.owner===L).map((v1)=>v1.box),B1=n.map((v1)=>v1.join(",")).join(";"),q1=u.geometry,h1=u.userData.split;if(h1?.key!==B1){let v1=q1.getAttribute("position").array,J2=q1.index?.array,m1=J2?J2.length:q1.getAttribute("position").count,A2=[],L2=-1,N2=0,Z8=(V2)=>{if(L2>=0&&L2<2&&V2>N2)A2.push([N2,V2-N2,L2])};for(let V2=0;V2<m1/3;V2++){let a2=J2?J2[V2*3]*3:V2*9,B8=J2?J2[V2*3+1]*3:V2*9+3,h8=J2?J2[V2*3+2]*3:V2*9+6,S8=!0,p2=!1;for(let W2 of n){let M8=!1,p8=!0;for(let l2=0;l2<3;l2++){let m8=v1[a2+l2],a8=v1[B8+l2],j8=v1[h8+l2];if(m8<W2[l2]-0.01&&a8<W2[l2]-0.01&&j8<W2[l2]-0.01||m8>W2[l2+3]+0.01&&a8>W2[l2+3]+0.01&&j8>W2[l2+3]+0.01)M8=!0;if(!(Math.min(m8,a8,j8)>W2[l2]+0.01&&Math.max(m8,a8,j8)<W2[l2+3]-0.01))p8=!1}if(p8){p2=!0;break}if(!M8)S8=!1}let S1=p2?L2===1?1:2:S8?0:1;if(S1!==L2)Z8(V2*3),L2=S1,N2=V2*3}Z8(m1);let T8=[];for(let V2 of A2){let a2=V2[2]===0&&V2[1]<3000?[V2[0],V2[1],1]:V2,B8=T8.at(-1);if(B8&&B8[2]===a2[2]&&a2[0]-B8[0]-B8[1]<=(a2[2]===1?3000:0))B8[1]=a2[0]+a2[1]-B8[0];else T8.push([...a2])}h1=u.userData.split={key:B1,groups:T8,materials:h1?.materials||[Q1,V1]}}if(q1.userData.splitKey!==B1||!q1.groups.length){q1.clearGroups();for(let[v1,J2,m1]of h1.groups)q1.addGroup(v1,J2,m1);q1.userData.splitKey=B1}return h1.materials}let F=new N1.BufferGeometry;F.setAttribute("position",new N1.Float32BufferAttribute(new Float32Array(9),3)),F.setAttribute("tint",new N1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),F.setAttribute("owner",new N1.Float32BufferAttribute(new Float32Array(3),1));let v=new N1.Mesh(F,e);v.frustumCulled=!1,$.add(v);let O,b=null,c=0,w=[],s=new Map,G1=new Map,H1=new N1.Vector3,T1=new N1.Matrix4,P1=new N1.Frustum,w1=new N1.Frustum,j=new N1.Frustum,d=new N1.Matrix4,g=new N1.Vector3,f=new N1.Vector2,x=Y.map((L)=>new N1.Box3(new N1.Vector3(...L.bounds.slice(0,3)),new N1.Vector3(...L.bounds.slice(3)))),X1=x.map((L)=>L.getSize(new N1.Vector3).length()),K1=new Map,_1=3,k1=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),E1=new Set,h=[],Y1=[],O1=new Set,L1=!1,g1=!1,D2=new Float64Array(Y.length),s1=new Set,r1=[];for(let L=0;L<Y.length;L++){let u=Y[L],n=Math.floor(u.origin[0]/180)+","+Math.floor(u.origin[2]/180);if(!G1.has(n))G1.set(n,[]);G1.get(n).push({index:L,origin:u.origin,count:u.count,offset:u.offset,retint:u.retint,bounds:u.bounds})}function I2(L,u){let n=new N1.BufferGeometry;if(n.setAttribute("position",new N1.BufferAttribute(L.position,3)),n.setAttribute("tint",new N1.BufferAttribute(L.tint,4,!0)),n.setAttribute("owner",new N1.BufferAttribute(L.owner,1)),L.roof)n.setAttribute("roofNormal",new N1.BufferAttribute(L.roof,4,!0));if(L.index)n.setIndex(new N1.BufferAttribute(L.index,1));if(L.box&&L.box[0]<=L.box[3]){let q1=L.box;n.boundingBox=new N1.Box3(new N1.Vector3(q1[0],q1[1],q1[2]),new N1.Vector3(q1[3],q1[4],q1[5])),n.boundingSphere=n.boundingBox.getBoundingSphere(new N1.Sphere)}else b5(n,L.position);let B1=new N1.Mesh(n,u);if(B1.renderOrder=y8,u===e)B1.layers.enable(2),$.add(B1);else x8(B1,()=>{if(!B1.userData.gone)$.add(B1),Q()});return B1}let b1=null,k2=!1;function B2(L,u,n){let B1=new N1.BufferGeometry;B1.setAttribute("position",new N1.BufferAttribute(L.position,3)),B1.setAttribute("tint",new N1.BufferAttribute(L.tint,4,!0)),B1.setAttribute("owner",new N1.BufferAttribute(L.owner,1));let q1=L.position;for(let[v1,[J2,m1]]of u.entries()){let Z2=new N1.BufferGeometry;for(let N2 of["position","tint","owner"])Z2.setAttribute(N2,B1.getAttribute(N2));Z2.setDrawRange(J2,m1);let A2=Z2.boundingBox=new N1.Box3;if(n&&m1)A2.min.fromArray(n,v1*6),A2.max.fromArray(n,v1*6+3);else for(let N2=J2;N2<J2+m1;N2++)A2.expandByPoint(H1.set(q1[N2*3],q1[N2*3+1],q1[N2*3+2]));Z2.boundingSphere=A2.getBoundingSphere(new N1.Sphere);let L2=new N1.Mesh(Z2,e);L2.renderOrder=y8,L2.layers.enable(2),$.add(L2),w.push(L2)}let h1=[...G1.values()];if(h1.length===u.length)F1=h1.map((v1)=>v1.map((J2)=>J2.index));if(n){B1.boundingBox=new N1.Box3;for(let v1 of w)B1.boundingBox.union(v1.geometry.boundingBox);B1.boundingSphere=B1.boundingBox.getBoundingSphere(new N1.Sphere)}else B1.computeBoundingBox(),B1.computeBoundingSphere();b1=new N1.Mesh(B1,e),b1.renderOrder=y8,b1.visible=!1,$.add(b1);for(let v1 of s1)$8(v1,!0);for(let v1 of new Set(r1.map((J2)=>J2.owner)))e1(v1)}let O2=new Map,_2=new Map;function d2(L=(u)=>Y[u].count){_2.clear();let u=0;for(let n of G1.values())for(let B1 of n){let q1=L(B1.index);_2.set(B1.index,[u,q1*3]),u+=q1*3}}d2();function x2(L,u){let[n,B1]=_2.get(u);L.addUpdateRange(n*3,B1*3),L.needsUpdate=!0}function $8(L,u){if(!b1)return;let n=b1.geometry.getAttribute("position"),B1=n.array,[q1,h1]=_2.get(L);if(u&&!O2.has(L)){if(!h1)return;O2.set(L,B1.slice(q1*3,(q1+h1)*3));for(let v1=q1+1;v1<q1+h1;v1++)B1.copyWithin(v1*3,q1*3,q1*3+3);x2(n,L)}else if(!u&&O2.has(L))B1.set(O2.get(L),q1*3),O2.delete(L),x2(n,L)}let M2=new Map;function e1(L){if(!b1)return;let u=b1.geometry.getAttribute("position"),n=u.array,B1=M2.get(L);if(B1)B1.idx.forEach((m1,Z2)=>n.set(B1.keep.subarray(Z2*3,Z2*3+3),m1*3)),M2.delete(L);let q1=r1.filter((m1)=>m1.owner===L).map((m1)=>m1.box),h1=[],[v1,J2]=_2.get(L);if(q1.length)for(let m1=v1;m1<v1+J2;m1+=3){let Z2=(n[m1*3]+n[m1*3+3]+n[m1*3+6])/3,A2=(n[m1*3+1]+n[m1*3+4]+n[m1*3+7])/3,L2=(n[m1*3+2]+n[m1*3+5]+n[m1*3+8])/3;if(q1.some((N2)=>Z2>N2[0]&&Z2<N2[3]&&A2>N2[1]&&A2<N2[4]&&L2>N2[2]&&L2<N2[5]))h1.push(m1,m1+1,m1+2)}if(h1.length){let m1=new Float32Array(h1.length*3);h1.forEach((Z2,A2)=>m1.set(n.subarray(Z2*3,Z2*3+3),A2*3));for(let Z2=0;Z2<h1.length;Z2+=3){let A2=h1[Z2]*3;for(let L2 of[h1[Z2+1],h1[Z2+2]])n.set(n.subarray(A2,A2+3),L2*3)}M2.set(L,{idx:h1,keep:m1})}x2(u,L)}let J8=new Set,v2=0,r2=null,X2=new Map,w2=[];function $1(L){v2=0,w2.length=0,$.updateMatrixWorld();for(let[u,n]of X2){w2.push(x[u].clone().applyMatrix4($.matrixWorld));let B1=Math.min(1,(L-n.start)/200);if(G[u]=Math.round(n.from+(n.to-n.from)*B1),B1===1){if(X2.delete(u),!n.to&&s.has(u))s.get(u).visible=!1}}if(_.needsUpdate=!0,o1(),Q.damage)Q.damage(w2);else Q();if(X2.size)v2=requestAnimationFrame($1)}function D1(L,u,n=0){let B1=u?255:0;if(X2.get(L)?.to===B1||!X2.has(L)&&G[L]===B1)return;if(n&&!B1){if(X2.delete(L),G[L]=0,_.needsUpdate=!0,o1(),n>1)Q();return}if(X2.set(L,{from:G[L],to:B1,start:performance.now()}),o1(),!v2)v2=requestAnimationFrame($1)}function l1(){o1();for(let L of J8){let u=s.get(L);if(u)u.visible=!n1.showing(L);let n=u||n1.showing(L)?255:0;D1(L,n!==0)}Q()}let n1=T5(Y,W,(L)=>I2(L,V1),(L)=>{L.userData.gone=!0,$.remove(L),L.geometry.dispose()},l1);function Q2(L){let u=s.get(L);if(!u)return;u.userData.gone=!0,$.remove(u),u.geometry.dispose();for(let n of u.children)n.geometry.dispose();s.delete(L),G[L]=0,_.needsUpdate=!0}function t1(){if(!B()||!g1||L1)return;while(E1.size<_1){let L=(B1)=>!s.has(B1)&&!O1.has(B1)&&!E1.has(B1),u=h.find(L)??Y1.find(L);if(u===void 0)return;E1.add(u);let n=Y[u];O.postMessage({key:u,url:M+"models/"+n.file+".bin.gz"+W,roofs:!0,glazing:!0,groups:[[{index:u,origin:n.origin,offset:0,count:n.detail,retint:n.retint}]]})}}function H2(L){if(L1||g1)return;if(++c>=3){console.error(M+"campus.bin.gz",L),I();return}X.full=null,console.warn("Retrying overview",M,L),setTimeout(()=>{if(L1)return;X.reload().then((u)=>{b={...b,compressed:u},O.postMessage(b)},(u)=>{console.error(M+"campus.bin.gz",u),I()})},f3(c))}function a1(){if(X.worker?.failed)X.worker.terminate();O=X.worker&&!X.worker.failed?X.worker:new Worker(s5),X.worker=null,O.onmessage=h2,O.onerror=(L)=>{if(L.preventDefault?.(),O.terminate(),L1)return;if(++S2>=3){console.error("Geometry worker",M,L.message),I();return}setTimeout(()=>{if(L1)return;if(a1(),E1.clear(),!g1&&b)O.postMessage(b);else t1();if(Y8&&!P8)t8.then(j2)},f3(S2))}}let S2=0;function h2({data:L}){if(L1)return;if(L.error){if(L.key==="base"){H2(L.error);return}if(L.key==="full"){U8(L.error);return}let u=L.key,n=(K1.get(u)||0)+1;if(K1.set(u,n),O1.add(u),E1.delete(u),n<3)setTimeout(()=>{O1.delete(u),t1()},n*1200);t1();return}if(L.batch){if(L.key==="base")$.remove(v),F.dispose();if(L.key==="full"){y2(L);return}if(L.key==="base"&&L.counts)d2((u)=>L.counts[u]);if(L.key==="base"&&L.ranges)B2(L.batch,L.ranges,L.boxes);else if(L.key==="base"){let u=I2(L.batch,e);w.push(u)}else if(h.includes(L.key)||Y1.includes(L.key)){let u=h.includes(L.key),n=I2(L.batch,V1);if(s.set(L.key,n),n.visible=u&&!n1.showing(L.key),u)D1(L.key,!0);let B1=g5(Y[L.key],L.key,M);if(B1){let q1=new N1.Mesh(B1,V1);q1.renderOrder=y8,n.add(q1)}o1()}Q()}if(L.done){if(L.key==="full")return;if(L.key==="base"){if(!g1)g1=!0,N(),d1();if(X.full&&!Y8)Y8=!0,t8.then(j2)}else E1.delete(L.key);t1()}}let Y8=!1,P8=!1,R8=0;function j2(){if(L1)return;X.full().then((L)=>{if(!L1)O.postMessage({key:"full",compressed:L,groups:[...G1.values()],merged:!0})},U8)}function U8(L){if(L1)return;if(++R8<3)setTimeout(j2,f3(R8));else console.warn("Full overview",M,L?.message||L)}function y2({batch:L,ranges:u,boxes:n}){if(L1||!L||P8)return;P8=!0;for(let B1 of w)$.remove(B1),B1.geometry.dispose();if(w.length=0,b1)$.remove(b1),b1.geometry.dispose(),b1=null;O2.clear(),M2.clear(),d2(),B2(L,u,n),b1.visible=k2;for(let B1 of w)B1.visible=!k2;o1(),Q()}a1(),X.geometry.then(({blob:L,error:u})=>{if(u){console.error("Overview geometry",M,u),I();return}b={key:"base",compressed:L,groups:[...G1.values()],merged:!0},O.postMessage(b)});let V8=x.reduce((L,u)=>L.union(u),new N1.Box3),u8=null;function s8(){return u8??=X.appearance().then((L)=>{if(!L||L1)return;if(o){for(let u of L.atlas.textures)u.dispose();return}Z1(L.atlas),o=L.full,Q()}),u8}X.geometry=null;let q8=!1;function I8(){if(q8||!r2||L1)return;q8=!0,queueMicrotask(()=>{if(q8=!1,!L1)r8.update(...r2)})}let r8={inView(L){return L.updateMatrixWorld(),P1.setFromProjectionMatrix(T1.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse)),P1.intersectsBox(V8)},requestAppearance:s8,surfaces(){return b1?{position:b1.geometry.getAttribute("position").array,owner:b1.geometry.getAttribute("owner").array,models:Y}:null},setWide(L){if(k2=L,!b1||b1.visible===L)return;b1.visible=L;for(let u of w)u.visible=!L},shadowPass(L){if(!b1)return;if(k2){if(L)b1.layers.enable(2);else b1.layers.disable(2);return}b1.visible=L;for(let u of w)u.visible=!L;if(L)b1.layers.enable(2);else b1.layers.disable(2)},update(L,u,n,B1){if(r2=[L,u,n,B1],T1.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),P1.setFromProjectionMatrix(T1),!u8&&P1.intersectsBox(V8))C3.then(s8);let q1=n/Math.max(1,u.clientHeight);if(g1&&q1<1.5)H(P1);if(H1.copy(g).project(L),g.copy(L.position),Math.hypot(H1.x,H1.y)<2)f.set(-H1.x,-H1.y);else f.set(0,0);if(f.lengthSq()>0.000001)f.normalize();d.makeScale(0.5555555555555556,0.5555555555555556,1),d.elements[12]=-f.x*0.35,d.elements[13]=-f.y*0.35,w1.setFromProjectionMatrix(d.multiply(T1));let h1=[],v1=[];for(let S1=0;S1<Y.length;S1++){let W2=Y[S1];if(s1.has(S1)||!w1.intersectsBox(x[S1]))continue;let M8=X1[S1]*u.clientHeight/n,p8=J8.has(S1),l2=W2.id===B1;if(M8<(p8?41:62)&&!l2)continue;H1.fromArray(W2.origin).project(L);let m8=Math.hypot(H1.x,H1.y);if(!P1.intersectsBox(x[S1])){v1.push([M8/(1+0.8*m8)*(1+0.6*Math.max(0,(H1.x*f.x+H1.y*f.y)/Math.max(m8,0.001))),S1]);continue}h1.push([l2?1/0:M8,S1,p8])}h1.sort((S1,W2)=>W2[0]-S1[0]),v1.sort((S1,W2)=>W2[0]-S1[0]);let{triangleBudget:J2,nearModels:m1,textureSize:Z2}=P2(),A2=Z2>=1024;h=[];let L2=0;if(k1)h1.length=v1.length=0;for(let S1 of[!0,!1])for(let[W2,M8,p8]of h1){if(p8!==S1&&W2!==1/0||h.includes(M8))continue;if(h.length&&(L2+Y[M8].detail>J2||h.length>=m1))continue;h.push(M8),L2+=Y[M8].detail}Y1=[];let N2=0;for(let[,S1]of v1){if(Y1.length>=m1/2||N2+Y[S1].detail>J2*0.5)break;Y1.push(S1),N2+=Y[S1].detail}let Z8=new Set(h);if(J8=Z8,A2&&g1&&!o&&Date.now()>=p)p=1/0,M3.then(()=>I0(M,W,"","low")).then((S1)=>{if(L1)return;Z1(S1),o=!0,Q()}).catch(()=>{p=Date.now()+30000});if(g1&&!k)k=!0,M3.then(()=>{if(L1)return;let S1=V5();if(S1.albedo!=="materials-preview")y(S1.albedo,"art/3d/"+S1.albedo+".webp",(W2)=>{m.palette.value=W2});if(S1.normal)y(S1.normal,"art/3d/"+S1.normal+".webp",(W2)=>{m.paletteNormal.value=W2,E(m.paletteDetail)})});if(g1&&T&&!m.masonryReady.value&&!R)R=!0,M3.then(()=>j3("campus-masonry")).then((S1)=>{if(L1)return;m.masonry.value=S1,E(m.masonryReady),Q()}).catch(()=>{}).finally(()=>{R=!1});let T8=null,V2=1/0;if(q1<0.125)for(let S1 of h){if(!Y[S1].parts)continue;H1.fromArray(Y[S1].origin).project(L);let W2=Y[S1].id===B1?0:Math.hypot(H1.x,H1.y)*(n1.showing(S1)?0.8:1);if(W2<0.9&&W2<V2)V2=W2,T8=S1}n1.update(T8);let a2=performance.now(),B8=new Set(Y1);for(let S1 of h)D2[S1]=a2;let h8=[...s.keys()].filter((S1)=>!Z8.has(S1)&&!X2.has(S1)).sort((S1,W2)=>B8.has(W2)-B8.has(S1)||D2[W2]-D2[S1]),S8=0,p2=J2*(u2.tier==="low"?0.6:1);for(let S1 of h8)if((S8+=Y[S1].detail)>p2)Q2(S1);d.makeScale(0.7407407407407407,0.7407407407407407,1),j.setFromProjectionMatrix(d.multiply(T1));for(let[S1,W2]of s){let M8=Z8.has(S1)||P1.intersectsBox(x[S1])?0:j.intersectsBox(x[S1])?2:1;D1(S1,Z8.has(S1),M8),W2.visible=(Z8.has(S1)||G[S1]>0)&&!n1.showing(S1)}t1()},inspect(L){let u=Y.findIndex((n)=>n.id===L);return{index:u,replaced:s1.has(u),mask:G[u],near:s.has(u),nearVisible:s.get(u)?.visible,parts:n1.showing(u),partMeshes:n1.meshes().length,desired:h.includes(u),ahead:Y1.includes(u),pending:[...E1]}},streaming(){let L=(u)=>[...u].map((n)=>Y[n].id);return{desired:L(h),ahead:L(Y1),near:L(s.keys()),pending:L(E1),failed:L(O1),triangles:h.reduce((u,n)=>u+Y[n].detail,0),inView:Y.map((u,n)=>[u.id,w1.intersectsBox(x[n]),P1.intersectsBox(x[n]),Math.round(X1[n]*r2[1].clientHeight/r2[2]),u.detail,G[n],s1.has(n),u.file,u.bounds.map((B1)=>Math.round(B1))]).filter((u)=>u[2]).map((u)=>u.join("|"))}},replace(L,u){let n=Y.findIndex((B1)=>B1.id===L);if(n<0)return!1;if(u){if(s1.add(n),X2.delete(n),h=h.filter((B1)=>B1!==n),J8.delete(n),Q2(n),G[n]=255,n1.showing(n)||n1.requested()===n)n1.update(null);$8(n,!0)}else s1.delete(n),G[n]=0,$8(n,!1);return _.needsUpdate=!0,o1(),Q(),I8(),!0},clip(L,u,n){let B1=Y.findIndex((q1)=>q1.id===L);if(B1<0)return!1;if(r1=r1.filter((q1)=>q1.owner!==B1||!u.includes(q1.box)),n)for(let q1 of u)r1.push({owner:B1,box:q1});if(r1.length>8)console.warn("Too many clip boxes",r1.length);return r1.slice(0,8).forEach((q1,h1)=>{m.clipLo.value[h1].fromArray(q1.box,0),m.clipHi.value[h1].fromArray(q1.box,3),m.clipOwner.value[h1]=q1.owner}),m.clipCount.value=Math.min(8,r1.length),e1(B1),o1(),Q(),!0},pick(L){let u=L.intersectObjects([...s.values()].filter((n)=>n.visible).concat(n1.meshes(),w),!1);for(let n of u){let B1=n.object.geometry.getAttribute("owner").getX(n.face.a);if((n.object===b1||w.includes(n.object))&&G[B1])continue;return{id:Y[B1].id,distance:n.distance}}}};return r8}function r5($,X,Q,N,I){let K=Math.ceil(2*N/1.5),M=X-N,B=Q-N,D=new Float32Array(K*K).fill(-1e4),V=new Float32Array(K*K).fill(-1e4),W=new Float32Array(K*K).fill(1e4),Y=(G,_)=>[Math.floor((G-M)/1.5),Math.floor((_-B)/1.5)],H=(G,_,P,S,z,U)=>{let[A,q]=Y(G,_),[R,k]=Y(P,S);for(let T=Math.max(0,q);T<=Math.min(K-1,k);T++)for(let m=Math.max(0,A);m<=Math.min(K-1,R);m++){if(U&&!U(M+(m+0.5)*1.5,B+(T+0.5)*1.5))continue;let r=T*K+m;if(z>D[r])D[r]=z}};for(let{position:G,owner:_,models:P}of $.meshes){let S=new Uint8Array(P.length);P.forEach((z,U)=>{if(I.has(z.id))S[U]=1});for(let z=0;z+8<G.length;z+=9){let U=G[z],A=G[z+2],q=G[z+3],R=G[z+5],k=G[z+6],T=G[z+8],m=Math.min(U,q,k),r=Math.max(U,q,k),t=Math.min(A,R,T),a=Math.max(A,R,T);if(r<M||m>M+K*1.5||a<B||t>B+K*1.5)continue;if(S[_[z/3]])continue;let y=(q-U)*(T-A)-(k-U)*(R-A);if(Math.abs(y)<0.0001)continue;let o=Math.max(G[z+1],G[z+4],G[z+7]);if(r-m<1.5&&a-t<1.5){H(m,t,r,a,o);continue}let p=Math.sign(y);H(m,t,r,a,o,(E,Z1)=>p*((q-U)*(Z1-A)-(E-U)*(R-A))>=-0.6&&p*((k-q)*(Z1-R)-(E-q)*(T-R))>=-0.6&&p*((U-k)*(Z1-T)-(E-k)*(A-T))>=-0.6)}}for(let{id:G,bounds:_}of $.boxes||[]){if(I.has(G))continue;let P=(_[3]-_[0])*0.08,S=(_[5]-_[2])*0.08;H(_[0]+P,_[2]+S,_[3]-P,_[5]-S,_[4])}for(let[G,_,P,S,z]of $.trees||[]){if(Math.abs(G-X)>N+z||Math.abs(_-Q)>N+z)continue;let[U,A]=Y(G-z,_-z),[q,R]=Y(G+z,_+z);for(let k=Math.max(0,A);k<=Math.min(K-1,R);k++)for(let T=Math.max(0,U);T<=Math.min(K-1,q);T++){let m=M+(T+0.5)*1.5-G,r=B+(k+0.5)*1.5-_;if(m*m+r*r>z*z)continue;let t=k*K+T;V[t]=Math.max(V[t],P),W[t]=Math.min(W[t],S)}}return{n:K,x0:M,z0:B,solid:D,crown:V,crownLow:W}}function U3($,X,Q,N,I=!0,K=null){let M=Math.PI/180,B=Math.cos(N*M),D=[Math.sin(Q*M)*B,Math.sin(N*M),Math.cos(Q*M)*B],[V,W,Y,H,G,_]=X,P=Math.max(1,G-W),S=[],z=(y,o,p,E,Z1,J1)=>{let e=y*D[0]+o*D[2];if(e<0.12)return;for(let V1=0;V1<5;V1++)for(let[I1,Q1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let j1=(V1+0.5)/5,z1=Math.min(1.5,P*0.3);S.push([p+(Z1-p)*j1+y*0.6,W+z1+(P-z1)*I1*0.9,E+(J1-E)*j1+o*0.6,e*Q1])}};z(0,1,V,_,H,_),z(0,-1,V,Y,H,Y),z(1,0,H,Y,H,_),z(-1,0,V,Y,V,_);for(let y=0;y<3;y++)for(let o=0;o<3;o++)S.push([V+(H-V)*(y+0.5)/3,G+0.3,Y+(_-Y)*(o+0.5)/3,0.35]);if(K)for(let y of[-3,0,3])for(let o of[1.2,3.5,Math.min(P,8)]){let p=K[0]+D[2]*y+D[0]*0.8,E=K[1]-D[0]*y+D[2]*0.8;S.push([p,W+o,E,3])}let{n:U,x0:A,z0:q,solid:R,crown:k,crownLow:T}=$,m=-1e4;for(let y=0;y<R.length;y++){if(R[y]>m)m=R[y];if(k[y]>m)m=k[y]}let r=1.0499999999999998/Math.max(0.2,Math.hypot(D[0],D[2])),t=0,a=0;for(let[y,o,p,E]of S){let Z1=0;for(let J1=r;;J1+=r){let e=y+D[0]*J1,V1=o+D[1]*J1,I1=p+D[2]*J1;if(V1>m)break;let Q1=Math.floor((e-A)/1.5),j1=Math.floor((I1-q)/1.5);if(Q1<0||j1<0||Q1>=U||j1>=U)break;let z1=j1*U+Q1;if(V1<R[z1]+2){Z1=1;break}if(I&&V1<k[z1]&&V1>T[z1]){if(Z1+=0.3,Z1>=1){Z1=1;break}}}t+=Z1*E,a+=E}return a?t/a:0}var u3=35,h3=20,L0=14,E0=24;function a5($,X,Q,N,{turn:I=!0,maxPitch:K=u3,turnLimit:M=45,trees:B=!0,entrance:D=null}={}){let V=I?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((H)=>Math.abs(H)<=M):[0],W=[N];for(let H=Math.ceil((N+1)/5)*5;H<=K;H+=5)W.push(H);let Y={azimuth:Q,pitch:N,hidden:U3($,X,Q,N,B,D),cost:0};if(Y.cost=Y.hidden,Y.hidden<0.08)return Y;for(let H of V)for(let G of W){if(!H&&G===N)continue;let _=U3($,X,Q+H,G,B,D),P=_+0.0045*Math.abs(H)+0.006*(G-N);if(P<Y.cost)Y={azimuth:Q+H,pitch:G,hidden:_,cost:P}}return Y}function t5($,X,Q,{entrance:N=null,aspect:I=1,free:K=1,shift:M=0,low:B=0.22,extent:D=0,least:V=22,wall:W=0,roof:Y=1,over:H=Y}={}){let G=X*Math.PI/180,_=Q*Math.PI/180,P=Math.sin(G),S=Math.cos(G),z=Math.cos(G),U=-Math.sin(G),A=($[0]+$[3])/2,q=($[2]+$[5])/2,R=($[3]-$[0])/2,k=($[5]-$[2])/2,T=A,m=q;if(N)[T,m]=N;else if(Math.max(R,k)>10.5){let d1=0.92*Math.min(Math.abs(P)>0.001?R/Math.abs(P):1e9,Math.abs(S)>0.001?k/Math.abs(S):1e9);T=A+P*d1,m=q+S*d1}let r=0,t=0,a=0;for(let d1 of[$[0],$[3]])for(let u1 of[$[2],$[5]])for(let o1 of[$[1],$[4]]){let i1=d1-T,A1=u1-m,J=i1*z+A1*U;r=Math.min(r,J),t=Math.max(t,J),a=Math.max(a,-(i1*P+A1*S)*Math.sin(_)+(o1-$[1])*Math.cos(_))}let o=1.08*Math.min(t-r,N?90:1e9)/Math.max(I,0.8),p=a/((0.47+B)*K),E=D||Math.max(V,o,Math.min(p,1.5*Math.max(o,40)*Math.max(1,0.75/K))),Z1=(W||$[4]-$[1])*Math.cos(_),J1=Math.max(0,a-Z1),e=M-B*K,V1=(d1)=>Math.max(0,(0.5-e)*d1-Z1)/d1,Q1=[((d1)=>Math.min(J1/d1,V1(d1)))(E),V1(E)];if(Q1[0]>H){if(E=Math.max(V,Math.min(E,Z1/Math.max(0.05,0.5-e-Y))),V1(E)>Y)e=Math.min(M+0.08,0.5-Y-Z1/E)}let j1=E*I,z1=Math.max(-j1/6,Math.min(j1/6,(r+t)/2)),F1=-e*E/Math.max(0.2,Math.sin(_));return{target:[T-P*F1+z*z1,$[1],m-S*F1+U*z1],extent:E,entrance:[T,m],width:t-r,roof:[...Q1,V1(E)]}}import*as F2 from"three";var e5={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},I3=48,i8=0.9,p3=1.12,G7=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],$6=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],D7=[0.25,0.2,0.06,0.24,0.28,0.1],P0={...U1,bikeExtras:{value:1},bikeScale:{value:0.05}},U7=`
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
}`,I7=`
${o2}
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
}`;function _7(){let $=[],X=[],Q=[],N=[];function I(G,_,P,S,z,U,A){let q=[G,_,P,S];for(let R of[0,1,2,0,2,3])$.push(...q[R]),X.push(...z),N.push(U),Q.push(...A?A[R]:[0,0])}I([-i8,0,0],[i8,0,0],[i8,p3,0],[-i8,p3,0],[0,0,1],0,[[-i8,0],[i8,0],[i8,p3],[-i8,p3]]);let K=0.31,M=1.01;I([K-0.02,M,-0.28],[K+0.02,M,-0.28],[K+0.02,M,0.28],[K-0.02,M,0.28],[0,1,0],1),I([K+0.02,M-0.025,-0.28],[K+0.02,M-0.025,0.28],[K+0.02,M+0.005,0.28],[K+0.02,M+0.005,-0.28],[1,0,0],1),I([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let B=0.47,D=0.79,V=0.8,W=0.99,Y=0.17;I([B,V,-Y],[D,V,-Y],[D,W,-Y],[B,W,-Y],[0,0,-1],3),I([D,V,Y],[B,V,Y],[B,W,Y],[D,W,Y],[0,0,1],3),I([D,V,-Y],[D,V,Y],[D,W,Y],[D,W,-Y],[1,0,0],3),I([B,V,Y],[B,V,-Y],[B,W,-Y],[B,W,Y],[-1,0,0],3),I([B,V,-Y],[B,V,Y],[D,V,Y],[D,V,-Y],[0,1,0],3);let H=new F2.InstancedBufferGeometry;return H.setAttribute("position",new F2.Float32BufferAttribute($,3)),H.setAttribute("normal",new F2.Float32BufferAttribute(X,3)),H.setAttribute("uv",new F2.Float32BufferAttribute(Q,2)),H.setAttribute("part",new F2.Float32BufferAttribute(N,1)),H}function A7($,X){let Q=[],N=[],I=[],K=[0.3,0.72,0.74],M=[0.17,0.55,0.47];for(let[D,V,W,Y,H,G]of $){let _=-Y,P=W,S=X(D,V),A=(a,y,o)=>[D+W*a+_*y,S+o,V+Y*a+P*y],q=(a)=>2.3+0.55*Math.cos(Math.PI*a/G),R=(a,y,o,p)=>{let E=[y[0]-a[0],y[1]-a[1],y[2]-a[2]],Z1=[o[0]-a[0],o[1]-a[1],o[2]-a[2]],J1=[E[1]*Z1[2]-E[2]*Z1[1],E[2]*Z1[0]-E[0]*Z1[2],E[0]*Z1[1]-E[1]*Z1[0]],e=Math.hypot(...J1)||1;if(J1[1]<0)J1.forEach((V1,I1)=>J1[I1]=-J1[I1]);for(let V1 of[a,y,o])Q.push(...V1),N.push(...p),I.push(J1[0]/e,J1[1]/e,J1[2]/e)},k=(a,y,o,p,E)=>{R(a,y,o,E),R(a,o,p,E)},T=H/2,m=6,r=[...Array(7)].map((a,y)=>-G/2+G*y/6);for(let a=0;a<6;a++){let[y,o]=[r[a],r[a+1]];k(A(-T,y,q(y)),A(T,y,q(y)),A(T,o,q(o)),A(-T,o,q(o)),K)}let t=Math.max(2,Math.round(H/3.6));for(let a=0;a<=t;a++){let y=-T+0.15+(H-0.3)*a/t;for(let o of[-1,1]){let p=o*(G/2-0.25);k(A(y-0.045,p,0),A(y+0.045,p,0),A(y+0.045,p,q(p)),A(y-0.045,p,q(p)),M),k(A(y,p-0.045,0),A(y,p+0.045,0),A(y,p+0.045,q(p)),A(y,p-0.045,q(p)),M)}for(let o=0;o<6;o++){let[p,E]=[r[o],r[o+1]];k(A(y-0.04,p,q(p)-0.12),A(y+0.04,p,q(p)-0.12),A(y+0.04,E,q(E)-0.12),A(y-0.04,E,q(E)-0.12),M)}}for(let a of[-1,1]){let y=a*(G/2-0.25);k(A(-T,y,q(y)-0.2),A(T,y,q(y)-0.2),A(T,y,q(y)-0.02),A(-T,y,q(y)-0.02),M)}}let B=new F2.BufferGeometry;return B.setAttribute("position",new F2.Float32BufferAttribute(Q,3)),B.setAttribute("color",new F2.Float32BufferAttribute(N,3)),B.setAttribute("normal",new F2.Float32BufferAttribute(I,3)),B.computeBoundingSphere(),B}var L7=()=>new F2.ShaderMaterial({uniforms:U1,vertexColors:!0,side:F2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${o2}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function m3($){let X=Math.sin($*12.9898)*43758.5453;return X-Math.floor(X)}function J6($,X,Q,N){let I=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",K=new F2.Group;K.name="street-life",$.add(K);let M=null,B=!1,D=null,V=null,W=null,Y=null,H=!1,G=null,_="",P=()=>I?null:e5[u2.tier];function S(){if(B||M||!P())return;B=!0,fetch("art/environment/street-life.json").then((R)=>{if(!R.ok)throw Error("street-life");return R.json()}).then((R)=>{if(M=R,z(),G)q(...G)}).catch((R)=>{B=!1,console.warn("Street life",R)})}function z(){let R=[],k=[],T=[],m=[],r=[];for(let[p,E,Z1,J1,e,V1,I1,Q1,j1]of M.rows){let z1=D7[V1]??0.25;for(let F1=0;F1<e;F1++){let d1=m3(Q1*31.7+F1*7.13+p*0.01);if(d1>I1)continue;let u1=m3(d1*91.3+F1),o1=m3(u1*57.1+Q1),i1=p+Z1*F1*M.pitch+(o1-0.5)*0.08,A1=E+J1*F1*M.pitch,J=j1+(u1-0.5)*0.32+(o1<0.08?Math.PI:0),F=(u1-0.5)*0.24,v=i1+Math.cos(j1)*F,O=A1+Math.sin(j1)*F;R.push(v),k.push(O),T.push(Q(v,O)),m.push(J);let b=m3(Q1*3.1+Math.floor(F1/6)*17.7),c=b<z1,w=c?G7[Math.floor(b/z1*3)%3]:$6[Math.floor(u1*$6.length*0.999)];r.push(Math.round(w[0]*255),Math.round(w[1]*255),Math.round(w[2]*255),c||u1>0.62?255:0)}}D={px:Float32Array.from(R),pz:Float32Array.from(k),py:Float32Array.from(T),yaw:Float32Array.from(m),colour:Uint8Array.from(r),count:R.length},V=new Map;for(let p=0;p<D.count;p++){let E=Math.floor(D.px[p]/I3)+","+Math.floor(D.pz[p]/I3);if(!V.has(E))V.set(E,[]);V.get(E).push(p)}let t=_7(),a=e5.high.count,y=new F2.InstancedBufferAttribute(new Float32Array(a*4),4),o=new F2.InstancedBufferAttribute(new Uint8Array(a*4),4,!0);if(y.setUsage(F2.DynamicDrawUsage),o.setUsage(F2.DynamicDrawUsage),t.setAttribute("iPose",y),t.setAttribute("iColor",o),t.instanceCount=0,W=new F2.Mesh(t,new F2.ShaderMaterial({uniforms:P0,vertexShader:U7,fragmentShader:I7,side:F2.DoubleSide})),W.frustumCulled=!1,W.visible=!1,K.add(W),M.sheds.length)Y=new F2.Mesh(A7(M.sheds,Q),L7()),Y.layers.enable(2),K.add(Y);A()}function U(R){if(!M||H===R)return;H=R;for(let k of M.hide)for(let T of X)if(T.architecture?.replace(k,R))break}function A(){let R=P();if(Y)Y.visible=!!R;if(U(!!R),!R&&W)W.visible=!1;_="",N()}function q(R,k){G=[R.clone(),k];let T=P();if(!T){if(W?.visible)W.visible=!1,N();return}if(!M){S();return}let m=k/Math.max(320,innerHeight);if(P0.bikeScale.value=m,k>T.span||m>0.12){if(W.visible)W.visible=!1,N();return}P0.bikeExtras.value=T.extras&&k<260?1:0;let r=k*1.35+20,t=r*0.2,a=[Math.round(R.x/t),Math.round(R.z/t),Math.round(Math.log2(k)*4),T.count].join("/");if(a===_){if(!W.visible)W.visible=!0,N();return}_=a;let y=[],o=Math.floor((R.x-r)/I3),p=Math.floor((R.x+r)/I3),E=Math.floor((R.z-r)/I3),Z1=Math.floor((R.z+r)/I3);for(let Q1=o;Q1<=p;Q1++)for(let j1=E;j1<=Z1;j1++){let z1=V.get(Q1+","+j1);if(!z1)continue;for(let F1 of z1){let d1=Math.hypot(D.px[F1]-R.x,D.pz[F1]-R.z);if(d1<r)y.push(d1,F1)}}let J1=[];for(let Q1=0;Q1<y.length;Q1+=2)J1.push(Q1);if(J1.length>T.count)J1=J1.sort((Q1,j1)=>y[Q1]-y[j1]).slice(0,T.count);let e=W.geometry,V1=e.attributes.iPose,I1=e.attributes.iColor;J1.forEach((Q1,j1)=>{let z1=y[Q1+1];V1.array.set([D.px[z1],D.py[z1],D.pz[z1],D.yaw[z1]],j1*4),I1.array.set(D.colour.subarray(z1*4,z1*4+4),j1*4)}),e.instanceCount=J1.length,V1.clearUpdateRanges(),I1.clearUpdateRanges(),V1.addUpdateRange(0,J1.length*4),I1.addUpdateRange(0,J1.length*4),V1.needsUpdate=I1.needsUpdate=!0,W.visible=J1.length>0,N()}return s2(()=>{if(M)A();else S();if(G)q(...G)}),S(),{group:K,update:q,stats:()=>({loaded:!!M,bikes:D?.count||0,shown:W?.visible?W.geometry.instanceCount:0,sheds:M?.sheds.length||0})}}async function g9($,X,Q,N){let I=()=>$.isConnected,K=(Z)=>$.querySelector("#"+Z),M=K("orbit-status"),B=K("view"),D=K("view")?.querySelector(".sky-wash"),V=K("orbit-canvas"),W=K("place"),Y=c1.MathUtils.clamp,H=c1.MathUtils.degToRad,G=c1.MathUtils.radToDeg,_={clientWidth:0,clientHeight:0};function P(){_.clientWidth=B.clientWidth,_.clientHeight=B.clientHeight}P();let S=new URLSearchParams(location.search).get("pixel")==="1",z=window.CAMPUS,U=new Map([...window.PKU_BUILDINGS,...z.landscapes,...z.places].map((Z)=>[Z.id,Z])),A=new c1.Raycaster,q=new c1.Vector2,R;function k(Z){Q?.(!1,Z)}let T=(Z)=>L8(Z,{tries:2,onRetry:(C,l)=>console.warn("Retrying map data",l,C?.message||C)}),m=z2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:e2}),r=[_0("art/3d/",m),T(()=>$0()),z2("data/heritage-trees.json",{fetcher:e2}),z2("data/map-names.json",{fetcher:e2}),T(()=>$0("art/tsinghua/")),_0("art/tsinghua/",A3("catalog")),A3("places"),z2("art/environment/scene.json?v=20261203s",{fetcher:e2}),z2("art/environment/water-tiles.json",{fetcher:e2}),T(()=>A5())],t=0,[a,y,o,p,E,Z1,J1,e,V1,I1]=await Promise.all(r.map((Z)=>Z.then((C)=>{return N?.(30+Math.round(36*++t/r.length),"正在载入地形与道路"),C})));Promise.all([a.geometry,Z1.geometry]).then(r0);let Q1=a.catalog,j1=Z1.catalog,z1=(Z,C)=>Z>=y.info.bounds[0]&&C>=y.info.bounds[1]&&Z<=y.info.bounds[2]&&C<=y.info.bounds[3],F1={...y,info:{...y.info,labels:[...y.info.labels,...E.info.labels]},height:(Z,C)=>z1(Z,C)?y.height(Z,C):E.height(Z,C),set:(Z,C)=>{y.set(Z,C),E.set(Z,C)}};for(let Z of J1)if(!U.has(Z.id))U.set(Z.id,{...Z,campus:"thu"});for(let Z of p){let C=U.get(Z.id);U.set(Z.id,{...C,...Z,name:Z.guide?Z.name:C?.name||Z.name,aliases:[...new Set([...Z.aliases||[],Z.name,C?.name].filter(Boolean))]})}M6(U),U.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let d1={...B6,...Y6(Q1)};Q1.models=Q1.models.filter((Z)=>!d1[Z.id]);for(let Z of Object.keys(d1))U.delete(Z);for(let[Z,C]of[[Q1,y],[j1,E]])for(let l of Z.models){let M1=C.info.offsets[l.id]??C.height(l.origin[0],l.origin[2]);l.origin[1]+=M1,l.bounds[1]+=M1,l.bounds[4]+=M1}try{R=await L8(()=>new c1.WebGLRenderer({canvas:V,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Z){throw Object.assign(Error("WebGL initialization failed",{cause:Z}),{code:"graphics"})}Q6(R.getContext());let u1=S&&new URLSearchParams(location.search).get("bake")==="1";if(u1)for(let Z of N3)Object.assign(P2(Z),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(u1)c3("high","override");R.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let o1=new c1.WebGLRenderTarget(1,1);t0((Z)=>{let C=R.getRenderTarget();R.setRenderTarget(o1);try{return R.compileAsync(Z,A1,i1)}finally{R.setRenderTarget(C)}});let i1=new c1.Scene;i1.background=new c1.Color(15197654);let A1=new c1.OrthographicCamera(-100,100,100,-100,0.1,1e4),J=new K0(A1,V);function F(Z){J.mouseButtons.LEFT=Z?c1.MOUSE.ROTATE:c1.MOUSE.PAN,J.mouseButtons.RIGHT=c1.MOUSE.ROTATE,K("pan-mode").setAttribute("aria-pressed",String(!Z)),K("rotate-mode").setAttribute("aria-pressed",String(Z));let C=S?"拖动平移":Z?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",l=S?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";B.setAttribute("aria-label",(S?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?l:C+"。滚轮缩放。")),$.querySelector(".hint").textContent=C+"　/　滚轮缩放　/　点击建筑定位"}K("pan-mode").onclick=()=>F(!1),K("rotate-mode").onclick=()=>F(!0),F(!1),J.minPolarAngle=H(25),J.maxPolarAngle=H(70),J.screenSpacePanning=!1,J.enableDamping=!1,J.rotateSpeed=0.65,J.zoomSpeed=1.05,J.zoomToCursor=!0;let v=new Map([...Q1.models,...j1.models].map((Z)=>[Z.id,Z]));for(let Z of U.values()){let C=Z.members?.map((l)=>v.get(l)).filter(Boolean);if(C?.length)Z.bounds=[0,1,2].map((l)=>Math.min(...C.map((M1)=>M1.bounds[l]))).concat([3,4,5].map((l)=>Math.max(...C.map((M1)=>M1.bounds[l]))))}for(let Z of Q1.models)if(!U.has(Z.id))U.set(Z.id,{id:Z.id,name:"未命名建筑 "+Z.id.split("/").pop(),district:"未命名建筑"});let O=new Intl.Collator("zh-CN",{numeric:!0}),b=new Set(z.places.map((Z)=>Z.id)),c=new Map;for(let Z of[...U.values()].sort((C,l)=>O.compare(C.name,l.name))){let C=b.has(Z.id)?"校园地标":Z.district||"建筑";if(!c.has(C)){let l=document.createElement("optgroup");l.label=C,c.set(C,l)}c.get(C).append(new Option(Z.name,Z.id))}if(c.has("校园地标"))W.append(c.get("校园地标"));for(let[Z,C]of c)if(Z!=="校园地标")W.append(C);let w=!1,s=null,G1=0,H1,T1,P1="",w1=!1,j,d,g,f,x,X1,K1=K("place-card"),_1=(Z,C)=>[39.992-C/111034.48,116.304+Z/85403.82];function k1(Z){let C=U.get(Z),l=v.get(Z);if(l)return[l.origin[0],l.origin[2]];if(C?.bounds)return[(C.bounds[0]+C.bounds[3])/2,(C.bounds[2]+C.bounds[5])/2];if(C?.point)return C.point;let M1=I2.anchor(C);return[M1.x,M1.z]}function E1(Z){let C=U.get(Z);if(!C){K1.hidden=!0;return}let l=C.campus==="thu"||(C.district||"").startsWith("清华")?"清华大学":"北京大学",M1=b.has(C.id)?"校园地标":C.district||"建筑";K("place-kicker").textContent=M1.includes("清华")||M1.includes("北大")||M1==="校园地标"?M1+" · "+l:l+" · "+M1,K("place-name").textContent=C.name;let W1=N6(C.name,C.aliases),C1=C.heightNote?"高度 "+C.heightNote:W1.length?"又称 "+W1.join(" · "):"",R1=K("place-note");R1.textContent=C1,R1.hidden=!C1;let[E2,q2]=_1(...k1(Z));K1.dataset.coords=E2.toFixed(5)+", "+q2.toFixed(5);let K2=K("place-copy");K2.lastChild.textContent="复制坐标",K2.title=K1.dataset.coords,K1.hidden=!1}function h(Z){if(Z===P1&&K1.hidden===!Z)return;if(P1=Z,W.value=Z,E1(Z),Z)O1(Z)}function Y1(){try{let Z=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(Z)?Z.filter((C)=>typeof C==="string"):[]}catch{return[]}}function O1(Z){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([Z,...Y1().filter((C)=>C!==Z)].slice(0,5)))}catch{}}K("place-close").onclick=()=>{h(""),$1(),e1(),clearTimeout(T1),T1=setTimeout(w2,100)},K("place-locate").onclick=()=>{if(P1)j2(P1)},K("place-sun").onclick=()=>{let Z=K("env-button");if(Z.getAttribute("aria-expanded")!=="true")Z.click()},K("place-copy").onclick=async()=>{let Z=K("place-copy"),C=Z.lastChild;try{await navigator.clipboard.writeText(K1.dataset.coords),C.textContent="已复制"}catch{C.textContent=K1.dataset.coords}clearTimeout(Z._reset),Z._reset=setTimeout(()=>{C.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(K1.hidden?0:K1.offsetHeight)+"px")}).observe(K1);let L1=new c1.Group;i1.add(L1);let g1=p0(R),D2=U0(i1,[...y.info.trees,...E.info.trees,...e.extraTrees||[],...e.streetTrees||[],...e.avenueTrees||[]],e1,F1.height,e.forms,()=>s1.invalidate(),u2.tier==="low"?new Set(e.streetTrees||[]):new Set,e.hedges||[]),s1=M5(i1,R,D2,e,F1.height,e1,()=>{clearTimeout(T1),T1=setTimeout(w2,180)},K,I),r1={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Z)=>f?.top(Z)},I2=E5(U,v,b,F1,j2,K("pins"),V),b1=()=>200/A1.zoom,k2=y0(R,V1,e1),B2=K6({onLost(){if(delete V.dataset.ready,cancelAnimationFrame(G1),G1=0,k2.stop(),u2.source!=="override"){let Z=N3.indexOf(u2.tier);if(Z>0)c3(N3[Z-1],"recovery")}k("context")},onRestored(){delete V.dataset.ready,g1.invalidate(),s1.invalidate(),e1()},onGiveUp:()=>k("graphics")});if(u1)window.__bake={look:(Z,C,l)=>l1(new c1.Vector3(Z,0,C),45,30,l),ready:()=>w1&&Boolean(V.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:R,scene:i1,camera:A1,controls:J,env:s1,frames:g1,drawScene:(Z)=>O2(Z),render:()=>J8(),motion:(Z)=>{v2=Z}};for(let Z of["input","change"])$.addEventListener(Z,()=>g1.invalidate(),!0);function O2(Z){let C=b1(),l=C>900,{farDetail:M1}=P2(),W1=l&&(M1===0||C>1500&&M1<2),C1=!W1?1:M1===0&&C>1500?4:2;y.merge(l,C1),E.merge(l,C1),D2.coarse(W1),g?.setWide(l),X1?.setWide(l),j?.setWide(l),d?.setWide(l),s1.focus(J.target,A1);let R1=C>=350;if(R1)j?.shadowPass(!0),d?.shadowPass(!0);try{s1.renderShadow()}finally{if(R1)j?.shadowPass(!1),d?.shadowPass(!1)}R.render(i1,Z)}function _2(){if(w1&&w&&I()&&!G1)G1=requestAnimationFrame(J8)}let d2=0,x2=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],$8=new Uint8Array(4096);function M2(){let Z=R.getContext();if(!Z||R.getRenderTarget())return;let C=V.getBoundingClientRect(),l=R.getPixelRatio();for(let M1 of x2){let W1=M1.getBoundingClientRect();if(!W1.width||W1.bottom<C.top||W1.top>C.bottom||W1.right<C.left||W1.left>C.right)continue;let C1=Math.min(32,Math.max(1,Math.round(W1.width*l))),R1=Math.min(32,Math.max(1,Math.round(W1.height*l))),E2=Math.round((W1.left-C.left+W1.width/2)*l-C1/2),q2=Math.round((C.bottom-W1.bottom+W1.height/2)*l-R1/2);try{Z.readPixels(Math.max(0,E2),Math.max(0,q2),C1,R1,Z.RGBA,Z.UNSIGNED_BYTE,$8)}catch{return}let K2=0,Y2=0,$2=0;for(let X8=0;X8<C1*R1*4;X8+=16){let z8=($8[X8]*0.299+$8[X8+1]*0.587+$8[X8+2]*0.114)/255;K2+=z8,Y2+=z8*z8,$2++}let m2=K2/$2,n2=Math.sqrt(Math.max(0,Y2/$2-m2*m2)),f2=m2<0.64&&(m2>0.1||n2>0.06);if(window.__orbit)(window.__orbit.chrome??={})[M1.className.split(" ")[0]]={mean:+m2.toFixed(3),sd:+n2.toFixed(3),dense:f2};if(M1.dataset.backdrop==="dense"!==f2)if(f2)M1.dataset.backdrop="dense";else delete M1.dataset.backdrop}}function e1(){g1.invalidate(),_2()}e1.damage=(Z)=>{g1.damage(Z),_2()};function J8(){if(G1=0,!I())return;if(!B2.canDraw(R.getContext()))return;let Z=y.thematic,C=P2(),l=w1&&!u1&&u2.tier!=="low"&&Z.envPhysical.value&&Z.water.value&&Z.envIce.value<0.5&&b1()<850&&k2.eligible(A1)?1-c1.MathUtils.smoothstep(b1(),600,850):0,M1=g1.capture(A1,(K2)=>{F1.set("waterMask",!0),U1.envHeightMask.value=1;try{O2(K2)}finally{F1.set("waterMask",!1),U1.envHeightMask.value=0}},1,C.msaa,l>0?k2.reach(A1):0),W1=performance.now();if(k2.present(A1,M1,l),r1.center=J.target,I2.render(A1,B,b1(),P1,r1),!v2&&W1-d2>280)d2=W1,M2();if(!V.dataset.ready)V.dataset.ready="true",M.textContent="",Q?.(!0),a0();if(r1.coordinates){let{x:K2,z:Y2}=J.target,[$2,m2,n2,f2]=E.info.bounds,X8=K2>=$2&&K2<=n2&&Y2>=m2&&Y2<=f2;K("ground-readout").textContent=(116.304+K2/85403.82).toFixed(5)+"° E　"+(39.992-Y2/111034.48).toFixed(5)+"° N"+(X8?"　地形约 "+(F1.height(K2,Y2)+F1.info.datum).toFixed(1)+" m":"")}let C1=G(J.getAzimuthalAngle()),R1=90-G(J.getPolarAngle()),E2=G(Math.atan2(Math.sin(H(C1)),Math.sin(H(R1))*Math.cos(H(C1))));K("north").style.transform="rotate("+E2+"deg)";{let K2=K("angle"),Y2=Math.round(R1)+"°";if(K2.value!==Y2)K2.value=Y2,K2.setAttribute("aria-label","俯角 "+Y2),K2.title="俯角 "+Y2+"（视线与地面的夹角）"}let q2=S?"":(0.12+0.88*c1.MathUtils.smoothstep(b1(),220,1500)).toFixed(2);if(D&&D.style.opacity!==q2)D.style.opacity=q2;V.dataset.azimuth=C1.toFixed(2),V.dataset.pitch=R1.toFixed(2),V.dataset.span=b1().toFixed(2)}let v2=!1,r2;function X2(){if(!w1||!w||!I()||H1)return;H1=setTimeout(()=>{if(H1=0,!I())return;A1.updateMatrixWorld();let Z=b1()/Math.max(1,_.clientHeight),C=(_.clientWidth+_.clientHeight)*Z;for(let l of[y,E])l.detail(Z,J.target,C);g?.detail(Z),j?.update(A1,_,b1(),P1),d?.update(A1,_,b1(),P1),f?.update(A1,_,b1()),D2.update(J.target,b1(),{azimuth:J.getAzimuthalAngle(),pitch:Math.PI/2-J.getPolarAngle(),aspect:A1.right/A1.top}),x?.update(J.target,b1())},v2?150:85)}function w2(){if(!I())return;let Z=new URLSearchParams;if(s1.write(Z),P1)Z.set("place",P1);if(u2.source==="override")Z.set("quality",u2.tier);Z.set("at",[J.target.x,J.target.y,J.target.z].map((l)=>l.toFixed(1)).join(",")),Z.set("orbit",[G(J.getAzimuthalAngle()),90-G(J.getPolarAngle()),b1()].map((l)=>l.toFixed(1)).join(",")),history.replaceState(null,"","#"+Z),X?.();let C=K("pixel-link");if(C.setAttribute("data-camera-link",""),C.href="index.html?pixel=1#"+Z,K("atlas-link").href="pixel.html#"+Z,S)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Z}function $1(){if(s)s=null,D2.cut(null)}function D1(){if(s&&(P1!==s.id||b1()>320||Math.hypot(J.target.x-s.tx,J.target.z-s.tz)>45))$1();h0(A1,J,E.info.bounds),_2(),X2(),clearTimeout(T1),T1=setTimeout(w2,220)}J.addEventListener("change",D1);function l1(Z,C,l,M1,W1=20){J.maxPolarAngle=H(90-W1);let C1=H(S?45:C),R1=H(S?30:Y(l,W1,65)),E2=3600;J.target.copy(Z),A1.position.set(Z.x+E2*Math.sin(C1)*Math.cos(R1),Z.y+E2*Math.sin(R1),Z.z+E2*Math.cos(C1)*Math.cos(R1)),A1.zoom=Y(200/M1,J.minZoom,J.maxZoom),A1.updateProjectionMatrix(),J.update(),D1()}let n1=new c1.Vector2;function Q2(){if(!I())return;let{clientWidth:Z,clientHeight:C}=_,l=Z/C;A1.left=-100*l,A1.right=100*l,A1.top=100,A1.bottom=-100,J.minZoom=200/Math.max(5700,6000/l),J.maxZoom=50;let M1=P2(),W1=S?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,M1.maxDpr,Math.sqrt(M1.pixelBudget/(Z*C)));V.style.imageRendering=S?"pixelated":"auto";let C1=R.getSize(n1);if(R.getPixelRatio()!==W1||C1.x!==Z||C1.y!==C)R.setPixelRatio(W1),R.setSize(Z,C,!1);g1.invalidate(),A1.updateProjectionMatrix(),D1()}J.addEventListener("start",()=>{if(clearTimeout(r2),v2)return;v2=!0,$.classList.add("manipulating"),f?.motion(!0)}),J.addEventListener("end",()=>{clearTimeout(r2),r2=setTimeout(()=>{if(v2=!1,$.classList.remove("manipulating"),f?.motion(!1),!I())return;X2(),_2()},360)});let t1=null,H2=null,a1=null,S2=()=>{return t1??=[...y.info.trees,...E.info.trees,...e.extraTrees||[],...e.streetTrees||[],...e.avenueTrees||[]].map(([,Z,C,l])=>{let M1=F1.height(Z,C);return[Z,C,M1+8.3*l,M1+2.6*l,3.4*l]}),H2??=X3.flatMap((Z)=>Z.replaces.map((C)=>v.get(C)).filter(Boolean).map((C)=>({id:C.id,bounds:C.bounds}))),{boxes:H2,trees:t1}},h2=null,Y8=null;function P8(Z){if(h2)return h2[Z]||null;Y8??=z2("data/building-fronts.json").then((C)=>{if(h2=C,a1&&P1===a1.id&&a1.view?.equals(A1.position)&&A1.zoom===a1.zoom)j2(a1.id)},()=>{h2={}});return}function R8(Z,C,l){if(!C||B.clientWidth>=B.clientHeight)return{};if(Z)return Z.roof?{roof:Z.roof,over:0,...Z.near?{least:Z.near}:{}}:{};return l<=E0+1?{roof:0.25,over:0.2}:{}}function j2(Z){if(Z==="thu/avenue"){L("avenue");return}let C=U.get(Z),l=C?.bounds?C.members.map((H8)=>v.get(H8)).filter(Boolean):null,M1=v.get(Z)||(l?{bounds:C.bounds}:null);if(!C)return;h(Z),a1=null,$1();let W1=X3.find((H8)=>H8.place===Z&&H8.at),C1,R1;if(M1)R1=M1.bounds,C1=l?new c1.Vector3((R1[0]+R1[3])/2,R1[1],(R1[2]+R1[5])/2):new c1.Vector3(...M1.origin);else if(W1){let[H8,F8]=W1.at,b8=F1.height(H8,F8),W8=W1.radius;C1=new c1.Vector3(H8,b8+1,F8),R1=[H8-W8*0.7,b8,F8-W8*0.7,H8+W8*0.7,b8+Math.max(3,Math.min(10,W8*0.6)),F8+W8*0.7]}else C1=I2.anchor(C),R1=[C1.x-3,C1.y-0.5,C1.z-3,C1.x+3,C1.y+3,C1.z+3];let E2=Math.max(0.95,B.clientWidth/B.clientHeight),q2=Math.hypot(R1[3]-R1[0],R1[5]-R1[2]),K2=R1[4]-R1[1],Y2=Math.max(22,1.24*q2/E2,1.2*(q2*0.48+K2*0.85));if(!M1&&!W1)Y2=Z==="relation/21716245"?320:135;let $2=V0(Z)||(l?.length?V0(l[0].id):null);if($2?.phone&&B.clientWidth<B.clientHeight)$2={...$2,...$2.phone};let m2=!$2&&M1&&!l?P8(Z):null,n2=$2?$2.azimuth:m2?m2[2]:M1||W1?0:G(J.getAzimuthalAngle()),f2=$2?$2.tilt:M1||W1?E0:Math.min(45,90-G(J.getPolarAngle())),X8=$2?.look||$2?.front||(m2?m2.slice(0,2):null);if($2)Y2=Math.max(Y2,30);if($2?.extent)Y2=$2.extent;let z8=C1;if((M1||W1)&&!S){let H8=[j?.surfaces(),d?.surfaces()].filter(Boolean);a1=H8.length<2||m2===void 0?{id:Z}:null;let F8=r5({meshes:H8,...S2()},(R1[0]+R1[3])/2,(R1[2]+R1[5])/2,Math.min(260,Math.max(90,Y2*1.6)),new Set([Z,...(l||[]).map((v8)=>v8.id)])),b8=!!($2||m2);if(!b8&&M1)n2=(R1[3]-R1[0]>=R1[5]-R1[2]?[0,180]:[-90,90]).map((k8)=>[k8,U3(F8,R1,k8,f2,!1)+(k8===0||k8===-90?0:0.04)]).sort((k8,Y3)=>k8[1]-Y3[1])[0][0];let W8=$2?.tilt<h3,c8=W8?{azimuth:n2,pitch:Math.max(L0,f2)}:a5(F8,R1,n2,Y(f2,h3,u3),{turn:!0,maxPitch:u3,turnLimit:$2?30:b8?45:90,trees:!b8,entrance:X8});if(Math.abs(c8.azimuth-n2)>20)X8=null;n2=c8.azimuth,f2=c8.pitch;let _8=s8(),t2=t5(R1,n2,f2,{entrance:X8,aspect:B.clientWidth/B.clientHeight,free:_8.free,shift:(_8.bottom-_8.top)/2/_8.height,extent:$2?.extent||0,least:$2?30:22,low:$2?.low,wall:$2?.wall,...R8($2,M1&&!l,f2)});if(window.__orbit)window.__orbit.focus={id:Z,azimuth:n2,pitch:f2,...t2};Y2=t2.extent,z8=new c1.Vector3(...t2.target);let K3=$2?.look?$2.front:t2.entrance;r1.focusPin=$2?.front?{id:Z,pt:new c1.Vector3(K3[0],R1[4]+1.3,K3[1])}:null;let _3=U3(F8,R1,n2,f2,!0,t2.entrance);if(W8||_3-U3(F8,R1,n2,f2,!1,t2.entrance)>0.05){let v8=H(n2);s={id:Z,x:t2.entrance[0],z:t2.entrance[1],dx:Math.sin(v8),dz:Math.cos(v8),r:W8?Y(0.45*t2.extent*B.clientWidth/B.clientHeight,4,40):Y(0.3*t2.width,4,14),tx:t2.target[0],tz:t2.target[2],...W8?{back:6}:{},length:Y((W8?20:16)/Math.tan(H(f2)),25,W8?80:60)},D2.cut(s)}}if(l1(z8,n2,f2,Y2,Math.min(h3,f2)),a1)a1.view=A1.position.clone(),a1.zoom=A1.zoom}let U8=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],y2=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],V8=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],u8=()=>B.clientWidth<B.clientHeight||B.clientHeight<600;function s8(){let Z=B.getBoundingClientRect(),C=0,l=0;for(let M1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let W1=M1.getBoundingClientRect();if(!W1.height||W1.bottom<Z.top||W1.top>Z.bottom)continue;if((W1.top+W1.bottom)/2-Z.top<Z.height/2){if(!M1.matches(".location")||u8()&&W1.width>0.35*Z.width)C=Math.max(C,W1.bottom-Z.top)}else l=Math.max(l,Z.bottom-W1.top)}if(!K1.hidden){let M1=K1.getBoundingClientRect(),W1=parseFloat(getComputedStyle(K1).translate.split(" ")[1])||0;if(M1.height&&M1.width>0.5*Z.width)l=Math.max(l,Z.bottom-(M1.top-W1)+10)}return{height:Z.height,top:C,bottom:l,free:Y((Z.height-C-l)/Z.height,0.45,1)}}function q8(Z,{pitch:C,from:l,to:M1,prefer:W1,side:C1,cost:R1,depth:E2=1.06}){let q2=B.clientWidth/B.clientHeight,K2=H(C),Y2=null,{height:$2,top:m2,bottom:n2,free:f2}=s8();for(let c8=l;c8<=M1;c8+=5){let _8=H(c8),t2=[Math.sin(_8)*Math.cos(K2),Math.sin(K2),Math.cos(_8)*Math.cos(K2)],K3=[Math.cos(_8),-Math.sin(_8)],_3=[t2[1]*-Math.sin(_8),t2[2]*Math.cos(_8)-t2[0]*-Math.sin(_8),-t2[1]*Math.cos(_8)],v8=1/0,k8=-1/0,Y3=1/0,F3=-1/0;for(let[S0,j0]of Z){let z0=S0*K3[0]+j0*K3[1],k0=S0*_3[0]+j0*_3[2];v8=Math.min(v8,z0),k8=Math.max(k8,z0),Y3=Math.min(Y3,k0),F3=Math.max(F3,k0)}let q0=Math.max((F3-Y3)*E2/f2,(k8-v8)*C1/q2),T0=q0*(1+R1*Math.abs(c8-W1));if(!Y2||T0<Y2.cost)Y2={a:c8,cost:T0,extent:q0,cx:(v8+k8)/2,cy:(Y3+F3)/2,xs:K3,up:_3}}let{xs:X8,up:z8,cx:H8}=Y2,F8=Y2.cy+(m2-n2)/2/$2*Y2.extent,b8=X8[0]*z8[2]-X8[1]*z8[0],W8=new c1.Vector3((H8*z8[2]-X8[1]*F8)/b8,0,(X8[0]*F8-H8*z8[0])/b8);l1(W8,Y2.a,C,Y2.extent)}function I8(){if(h(""),u8()){q8([...y2,...V8],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Z=B.clientWidth/B.clientHeight;q8(U8,{pitch:59,from:-40,to:50,prefer:10,side:Z<1?1.1:1.04,cost:Z<1?0.001:0.003})}function r8(){let Z=new URLSearchParams(location.hash.slice(1)),C=d1[Z.get("place")]||Z.get("place"),l=X6(location.hash);if(l)c3(l,"override"),u2.source="override";if(Z.get("detail")==="lean"||Z.get("detail")==="full")Z6(Z.get("detail")==="lean");s1.restore(Z);let M1=Z.get("at")?.split(",").map(Number),W1=Z.get("orbit")?.split(",").map(Number);if(M1?.length===3&&W1?.length===3&&[...M1,...W1].every(Number.isFinite)&&W1[2]>0){h(U.has(C)?C:""),l1(new c1.Vector3(Y(M1[0],E.info.bounds[0],E.info.bounds[2]),Y(M1[1],-10,100),Y(M1[2],E.info.bounds[1],E.info.bounds[3])),W1[0],W1[1],W1[2],Y(W1[1],L0,20));return}if(Z.get("view")==="avenue"){L("avenue");return}if(Z.get("view")==="thu"){L("thu");return}if(Z.get("view")==="pku"){L("pku");return}if(Z.get("view")==="all"){I8();return}if(U.has(C)){j2(C);return}I8()}function L(Z){if(h(""),Z==="all"){I8();return}if(Z==="avenue"){l1(new c1.Vector3(575,0,-950),0,64,Math.max(3470,850*B.clientHeight/B.clientWidth));return}if(u8()){let C=B.clientWidth<B.clientHeight;if(Z==="thu")q8(V8,{pitch:55,from:-25,to:25,prefer:10,side:C?0.92:1.06,cost:0.002});else q8(y2,{pitch:C?60:55,from:-10,to:40,prefer:20,side:C?0.8:1.1,cost:0.002});return}if(Z==="thu")l1(new c1.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*B.clientHeight/B.clientWidth));else l1(new c1.Vector3(-130,0,0),38,53,Math.max(1680,2540*B.clientHeight/B.clientWidth))}K("campus-view").onchange=(Z)=>{L(Z.target.value),Z.target.value=""},y.onChange(e1),E.onChange(e1),i1.add(y.mesh,E.mesh);let u=0;function n(){if(u++,N?.(u===2?96:85,u===2?"正在绘制首帧":"正在组装校园建筑"),u===2){if(s1.invalidate(),w1=!0,a1&&P1===a1.id&&a1.view?.equals(A1.position)&&A1.zoom===a1.zoom)j2(a1.id)}X2(),e1()}if(j=A0(L1,a,e1,n,k,y.thematic,"art/3d/",I,(Z)=>U.get(Z)?.name),d=A0(L1,Z1,e1,n,k,E.thematic,"art/tsinghua/",I,(Z)=>U.get(Z)?.name),f=c5(L1,[{campus:"pku",models:Q1.models,architecture:j},{campus:"thu",models:j1.models,architecture:d}],F1.height,e1,()=>s1.invalidate()),x=J6(i1,[{campus:"pku",architecture:j},{campus:"thu",architecture:d}],F1.height,e1),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:j,thuArchitecture:d,landmarks:f,streetLife:x,scene:i1,camera:A1};g=L5(i1,y,e1,F1.height,I1);let B1=J5();X1=Z5(i1,E,B1,e1),Promise.allSettled([I1.heavy,B1,D2.loaded]).then(s0);let q1,h1=new Promise((Z)=>{q1=Z});Promise.all([C3,h1]).then(()=>{let Z=[j,d].filter((C)=>C.inView(A1)).map((C)=>C.requestAppearance());return Promise.allSettled(Z)}).then(o0),N?.(74,"正在组装校园建筑");{let Z=new c1.WebGLRenderTarget(1,1);R.setRenderTarget(Z),R.compileAsync(i1,A1).catch(()=>{}).finally(()=>Z.dispose()),R.setRenderTarget(null)}let v1=K("zone-legend"),J2=K("zone-list"),m1=[[y,g.data.districts],[E,E.info.districts]].flatMap(([Z,C])=>C.map((l,M1)=>{let W1=[1,3,5].map((R1)=>parseInt(l.color.slice(R1,R1+2),16)/255);Z.thematic.zoneColors.value[M1].set(...W1);let C1=document.createElement("button");return C1.type="button",C1.textContent=l.name,C1.style.setProperty("--zone",l.color),J2.append(C1),C1.setAttribute("aria-pressed","false"),C1.onclick=()=>{J2.querySelectorAll("button").forEach(($2)=>$2.setAttribute("aria-pressed",String($2===C1))),y.set("activeZone",-1),E.set("activeZone",-1),Z.set("activeZone",M1+1),h("");let[R1,E2,q2,K2]=l.bounds,Y2=new c1.Vector3((R1+q2)/2,F1.height(...l.center),(E2+K2)/2);l1(Y2,0,64,Math.max((q2-R1)*B.clientHeight/B.clientWidth,K2-E2)*1.28+35)},{name:l.name,pt:new c1.Vector3(l.center[0],F1.height(...l.center)+2,l.center[1])}}));function Z2(){F1.set("activeZone",0),J2.querySelectorAll("button").forEach((Z)=>Z.setAttribute("aria-pressed","false")),I8()}K("drive-arrows").onchange=(Z)=>{g.guide.visible=Z.target.checked,X1.guide.visible=Z.target.checked,e1()},K("zone-all").onclick=Z2,K("districts").onchange=(Z)=>{let C=Z.target.checked;if(v1.hidden=!C,F1.set("districtView",C),r1.zones=C?m1:null,C)Z2();S8(),e1()};let A2=new c1.BufferGeometry,L2=[];for(let[Z,C]of o.points)L2.push(Z,F1.height(Z,C)+0.15,C);A2.setAttribute("position",new c1.Float32BufferAttribute(L2,3));let N2=new c1.Points(A2,new c1.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));N2.visible=!1,N2.renderOrder=3,i1.add(N2),new ResizeObserver(()=>{P(),Q2()}).observe(B),s2(()=>{Q2(),X2(),e1()});function Z8(Z,C=0){l1(J.target.clone(),G(J.getAzimuthalAngle())+Z,90-G(J.getPolarAngle())+C,b1(),90-G(J.maxPolarAngle))}function T8(Z){A1.zoom=Y(A1.zoom*Z,J.minZoom,J.maxZoom),A1.updateProjectionMatrix(),J.update(),D1()}W.onchange=()=>{let Z=W.value;if(K("find-place").value)K("find-place").value="",Q3();Z?j2(Z):I8()},K("fit").onclick=I8,K("north").onclick=()=>Z8(-G(J.getAzimuthalAngle())),K("plus").onclick=()=>T8(1.35),K("minus").onclick=()=>T8(0.7407407407407407),K("turn-left").onclick=()=>Z8(-45),K("turn-right").onclick=()=>Z8(45);let V2=K("map-layers"),a2=K("layers-button"),B8;function h8(Z){if(S3(V2,a2,Z),!Z)return;let C=U.get(P1),l=K("place-evidence");if(l.replaceChildren(),!C?.source)return;B8??=fetch("data/appearance-references.json").then((M1)=>{if(!M1.ok)throw Error(M1.status);return M1.json()}).catch(()=>{return B8=null,{}}),B8.then((M1)=>{let W1=M1[C.id];if(!W1||P1!==C.id||V2.hidden||!l.isConnected)return;let C1=document.createElement("p");if(C1.textContent=W1.note+" ",W1.url){let R1=document.createElement("a");R1.href=W1.url,R1.target="_blank",R1.rel="noreferrer",R1.textContent="复核资料",C1.append(R1)}l.querySelector("[data-appearance]")?.remove(),C1.dataset.appearance="",l.append(C1)}),l.append(document.createTextNode(C.name+(C.heightNote?" · "+C.heightNote:"")+"。"+(C.formNote||"")+" "));for(let[M1,W1]of[[C.source,"位置来源"],[C.guide,C.heightNote?"标高依据":"校方导览"],[C.formSource,"立面资料"]]){if(!M1||!/^https?:/.test(M1))continue;let C1=document.createElement("a");C1.href=M1,C1.target="_blank",C1.rel="noreferrer",C1.textContent=W1,l.append(C1," ")}}a2.onclick=()=>h8(a2.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Z)=>{if(!V2.hidden&&!V2.contains(Z.target)&&!a2.contains(Z.target)&&!(T3()&&Z.target.closest("#orbit-canvas,#pins"))&&!Z.target.closest(".zoom,.orientation"))h8(!1)}),a2.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")h8(!1)}),V2.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")h8(!1),a2.focus()});function S8(){let Z=Number(K("basemap").value),C=Z===0,l=C&&!r1.contours;K("terrain-note").hidden=!r1.contours,r1.flat=!l,s1.physical(l&&!K("districts").checked&&!V2.querySelector("[data-layer=canopyHeights]").checked&&!V2.querySelector("[data-layer=compareWater]").checked),F1.set("baseline",Z),L1.visible=l;let M1=V2.querySelector("[data-layer=roads]").checked;if(g.roads.visible=C&&M1,X1.roads.visible=l&&M1,g.sports.visible=C,X1.sports.visible=l,D2.group.visible=l&&K("trees").checked,K("trees").disabled=!l,K("outline-control").hidden=C,K("baseline-credit").hidden=C,K("raster-credit").hidden=C,K("raster-credit").textContent=Z===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Z===3)K("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Z===1)K("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Z===2)K("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";e1()}K("source-photo").addEventListener("click",()=>{let{x:Z,z:C}=J.target,l=Math.max(55,Math.min(650,b1()*0.54)),M1=[116.304+(Z-l)/85403.82,39.992-(C+l)/111034.48,116.304+(Z+l)/85403.82,39.992-(C-l)/111034.48],W1=new URLSearchParams({bbox:M1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});K("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+W1}),K("imagery-link").addEventListener("click",()=>{let{x:Z,z:C}=J.target,l=new URL("https://www.arcgis.com/apps/mapviewer/index.html");l.search=new URLSearchParams({basemap:"satellite",center:[116.304+Z/85403.82,39.992-C/111034.48].map((M1)=>M1.toFixed(6)).join(","),level:"18"}),K("imagery-link").href=l.href}),K("basemap").onchange=S8,K("outlines").onchange=(Z)=>{F1.set("outlines",Z.target.checked),e1()},K("trees").onchange=S8,K("name-density").onchange=(Z)=>{r1.density=Z.target.value,e1()},K("history-trees").onchange=(Z)=>{N2.visible=Z.target.checked,K("history-legend").hidden=!N2.visible,e1()},K("coordinates").onchange=(Z)=>{r1.coordinates=Z.target.checked,K("ground-readout").hidden=!Z.target.checked,K("map-centre").hidden=!Z.target.checked,e1()},K("laser-points").onchange=(Z)=>{r1.laser=Z.target.checked,e1()};for(let Z of V2.querySelectorAll("[data-layer]"))Z.onchange=()=>{let C=Z.dataset.layer;if(F1.set(C,Z.checked),C==="roads")g.roads.visible=Z.checked&&Number(K("basemap").value)===0,X1.roads.visible=g.roads.visible&&!r1.contours;if(C==="contours")r1.contours=Z.checked,K("height-legend").hidden=!Z.checked,S8();if(C==="canopyHeights"||C==="compareWater")S8();if(C==="canopyHeights")K("canopy-legend").hidden=!Z.checked;if(C==="compareWater")K("water-legend").hidden=!Z.checked;e1()};K("contour-step").onchange=(Z)=>{r1.interval=Number(Z.target.value),F1.set("interval",r1.interval),V2.querySelector("[data-layer=contours]").checked=!0,F1.set("contours",!0),r1.contours=!0,K("height-legend").hidden=!1,S8(),e1()};let p2=K("find-place"),S1=[...W.options].filter((Z)=>Z.value),W2=new Map(S1.map((Z)=>[Z.value,Z])),M8=(Z)=>!!X3.find((C)=>C.place===Z||C.replaces.includes(Z)||C.clip?.model===Z)||!!U.get(Z)?.members?.some((C)=>X3.some((l)=>l.replaces.includes(C))),p8=H6(S1.map((Z)=>U.get(Z.value)||{id:Z.value,name:Z.textContent}),{landmark:M8,featured:(Z)=>b.has(Z.id)||!!Z.major,locate:(Z)=>{let C=v.get(Z.id),l=C?C.origin:I2.anchor(Z);return C?[l[0],l[2]]:[l.x,l.z]}}),l2=(Z,C,l)=>{let M1=!1;for(let W1=0,C1=Z.length-1;W1<Z.length;C1=W1++){let[R1,E2]=Z[W1],[q2,K2]=Z[C1];if(E2>l!==K2>l&&C<(q2-R1)*(l-E2)/(K2-E2)+R1)M1=!M1}return M1},m8=()=>{let{x:Z,z:C}=J.target;return{campus:l2(V8,Z,C)?"thu":"pku",at:[Z,C]}},a8={thu:"清华",pku:"北大"},j8=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),g2=K("place-matches"),d3=new Map(S1.map((Z)=>[Z,Z.parentElement])),P3=!1;function F0(Z){if(!Z)return;if(p2.value="",g2.hidden=!0,Q3(),j2(Z.value),p2.blur(),g2.contains(document.activeElement))B.focus({preventScroll:!0})}function Q3(){let Z=p2.value.trim().toLowerCase(),C=m8(),l=Z?p8(Z,C).map((W1)=>W2.get(W1.id)):S1,M1=Z?[]:Y1().map((W1)=>W2.get(W1)).filter(Boolean);if(!g2.hidden)g2.hidden=!Z&&!M1.length;if((Z||M1.length)&&document.activeElement===p2){g2.replaceChildren();let W1=new Map;if(!Z)W1.set("最近",M1);for(let C1 of Z?l.slice(0,8):[]){let R1=U.get(C1.value)?.campus==="thu"?"thu":"pku",E2=d3.get(C1).label,q2=R1===C.campus||E2.includes(a8[R1])?E2:E2+" · "+a8[R1];if(!W1.has(q2))W1.set(q2,[]);W1.get(q2).push(C1)}for(let[C1,R1]of W1){let E2=document.createElement("div");E2.className="match-section",E2.setAttribute("role","presentation"),E2.textContent=C1,g2.append(E2);for(let q2 of R1){let K2=document.createElement("button");K2.type="button",K2.title=q2.textContent,K2.setAttribute("aria-label",q2.textContent+"，"+C1);let Y2=document.createElement("i"),$2=document.createElement("span"),m2=document.createElement("b");Y2.className="match-glyph",Y2.setAttribute("aria-hidden","true"),Y2.innerHTML=f0(q2.textContent,d3.get(q2).label),m2.textContent=q2.textContent,$2.append(m2),K2.append(Y2,$2),K2.onclick=()=>F0(q2),g2.append(K2)}}if(Z&&!l.length){let C1=document.createElement("p");C1.textContent="没有匹配的地点",g2.append(C1)}if(!j8.matches){let C1=p2.closest(".location");g2.style.top=C1.offsetTop+C1.offsetHeight+8+"px",g2.style.left=C1.offsetLeft+"px",g2.style.width=Math.max(C1.offsetWidth,340)+"px"}g2.hidden=!1}if(!j8.matches||P3){if(Z||P3){for(let W1 of c.values())W1.replaceChildren();for(let W1 of j8.matches?S1:l)d3.get(W1).append(W1)}P3=!!Z&&!j8.matches,W.options[0].textContent=Z&&!l.length?"没有匹配的地点":"浏览校园",W.value=P3?"":P1}return l[0]}function O0(){if(j8.matches&&document.activeElement===p2)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",O0),p2.onfocus=()=>{O0(),Q3()},p2.oninput=Q3,p2.onkeydown=(Z)=>{if(Z.isComposing)return;if(Z.key==="Enter")F0(Q3()),Z.preventDefault();if(Z.key==="ArrowDown"&&!g2.hidden)Z.preventDefault(),g2.querySelector("button")?.focus();if(Z.key==="Escape")g2.hidden=!0,p2.blur()};let C0=(Z)=>{if(!g2.contains(Z.relatedTarget)&&Z.relatedTarget!==p2)g2.hidden=!0};p2.addEventListener("focusout",C0),g2.addEventListener("focusout",C0),g2.onkeydown=(Z)=>{if(Z.key==="Escape"){p2.focus(),g2.hidden=!0;return}if(Z.key==="ArrowDown"||Z.key==="ArrowUp"){Z.preventDefault();let C=[...g2.querySelectorAll("button")],l=C.indexOf(Z.target);(Z.key==="ArrowDown"?C[l+1]:C[l-1]||p2)?.focus()}},j8.addEventListener("change",()=>{g2.hidden=!0,Q3()});let l8=null;V.addEventListener("pointerdown",(Z)=>{l8=Z.isPrimary&&Z.button===0&&!Z.shiftKey?[Z.clientX,Z.clientY]:null}),V.addEventListener("pointercancel",()=>l8=null),V.addEventListener("pointermove",(Z)=>{if(l8&&Math.hypot(l8[0]-Z.clientX,l8[1]-Z.clientY)>4)l8=null});function R0(Z,C){if(!w1||!L1.visible)return;let l=V.getBoundingClientRect();q.set((Z-l.left)/l.width*2-1,1-(C-l.top)/l.height*2),A.setFromCamera(q,A1);let M1=[j.pick(A),d.pick(A),f.pick(A)].filter(Boolean).sort((W1,C1)=>W1.distance-C1.distance)[0];if(M1)j2(M1.id)}V.addEventListener("pointerup",(Z)=>{if(l8)R0(Z.clientX,Z.clientY);l8=null});let V6=b0(V,{read:()=>({x:J.target.x,z:J.target.z,heading:G(J.getAzimuthalAngle()),pitch:90-G(J.getPolarAngle()),span:b1()}),apply:(Z)=>l1(new c1.Vector3(Z.x,J.target.y,Z.z),Z.heading,Z.pitch,Z.span),limits:()=>({min:200/J.maxZoom,max:200/J.minZoom}),fixed:()=>S,start:()=>J.dispatchEvent({type:"start"}),end:()=>J.dispatchEvent({type:"end"}),pick:R0});return window.addEventListener("keydown",(Z)=>{if(!I()||Z.target.closest?.("select,input,a,button")||Z.ctrlKey||Z.metaKey)return;switch(Z.key){case"ArrowLeft":Z8(-10);break;case"ArrowRight":Z8(10);break;case"ArrowUp":Z8(0,5);break;case"ArrowDown":Z8(0,-5);break;case"+":case"=":T8(1.25);break;case"-":T8(0.8);break;case"Home":I8();break;default:return}Z.preventDefault()}),V.addEventListener("webglcontextlost",(Z)=>{Z.preventDefault(),B2.lose()}),V.addEventListener("webglcontextrestored",()=>B2.restore()),{resume(Z){let C=new URLSearchParams(location.search).get("pixel")==="1",l=C&&new URLSearchParams(location.search).get("panel")==="weather"&&(!w||Z);S=C,J.enableRotate=!S,$.classList.toggle("fixed-projection",S),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",S);for(let W1 of $.querySelectorAll("nav a"))if(W1.dataset.resume===(S?"pixel":"orbit"))W1.setAttribute("aria-current","page");else W1.removeAttribute("aria-current");if(S)F(!1);else F(K("rotate-mode").getAttribute("aria-pressed")==="true");if(K("north").disabled=S,S)document.title="云上校园 · 等距模式";if(s1.resume(),P(),Q2(),!w)l1(new c1.Vector3,40,34,320),w=!0,Z=!0;if(Z)r8();if(q1(),l&&K("env-panel").hidden)K("env-button").click();w2(),X2(),e1()},suspend(){if(V6.cancel(),s1.suspend(),g1.release(),k2.release(),clearTimeout(r2),v2=!1,$.classList.remove("manipulating"),f?.motion(!1),clearTimeout(T1),clearTimeout(H1),H1=0,cancelAnimationFrame(G1),G1=0,h8(!1),K("env-button").getAttribute("aria-expanded")==="true")K("env-button").click()},flush:w2}}export{g9 as mountOrbit};
