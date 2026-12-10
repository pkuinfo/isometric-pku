import{a as n8,b as u0,c as Q6,d as B6,e as H6,f as N6,g as V6}from"./app-mnbkwz3q.js";import{la as h3,ma as F8,na as y2,oa as Y6}from"./app-hfxnr8w7.js";import{pa as a3,qa as B5,ra as O3,sa as Z3,ua as J3,va as t3}from"./app-3k7vrh9e.js";import{Ja as j3,Ka as G3,La as n2,Ma as O2,Na as Z6,Oa as l3,Pa as $8,Qa as X6,Ra as K6,Ta as z3}from"./app-kmnrtnd8.js";import{rc as r}from"./app-ch9kdhag.js";function w0($,Z,Y,M,_){let Q=Y.heading*Math.PI/180,N=Y.span/_,H=($-M/2)*N,U=(Z-_/2)*N/Math.sin(Y.pitch*Math.PI/180);return[H*Math.cos(Q)+U*Math.sin(Q),U*Math.cos(Q)-H*Math.sin(Q)]}function g0([$,Z]){let Y=Z.x-$.x,M=Z.y-$.y;return{x:($.x+Z.x)/2,y:($.y+Z.y)/2,distance:Math.max(1,Math.hypot(Y,M)),angle:Math.atan2(M,Y)}}function M6($,Z,Y){if(Y)return"transform";let[M,_]=Z.map((H,U)=>({x:H.x-$[U].x,y:H.y-$[U].y})),Q=Math.hypot(M.x+_.x,M.y+_.y)/2,N=Math.hypot(M.x-_.x,M.y-_.y)/2;if(Q>=5&&Q>N*1.4&&M.x*_.x+M.y*_.y>0)return"orbit";if(N>=5)return"transform";return null}function G6($,Z,Y,M,_,Q,N,H){let U={...$},G=Z[0],P=Y[0];if(Y.length===2){if(G=g0(Z),P=g0(Y),M==="orbit")return U.heading-=(P.x-G.x)*0.3,U.pitch=Math.max(20,Math.min(65,$.pitch-(P.y-G.y)*0.22)),U;U.span=Math.min(H.max,Math.max(H.min,$.span*G.distance/P.distance));let W=P.angle-G.angle;if(!_)U.heading+=Math.atan2(Math.sin(W),Math.cos(W))*180/Math.PI}let K=w0(G.x,G.y,$,Q,N),V=w0(P.x,P.y,U,Q,N);return U.x+=K[0]-V[0],U.z+=K[1]-V[1],U}function x0($,{read:Z,apply:Y,limits:M,fixed:_,start:Q,end:N,pick:H}){let U=new Map,G=[],P=[],K=null,V=null,W=0,D=()=>Array.from(U.values());function F(){if(cancelAnimationFrame(W),W=0,!U.size||U.size>2)return;let w=D();if(w.every((j,a)=>j.x===G[a].x&&j.y===G[a].y))return;if(w.length===2){let j=M6(P,w,_());if(j)K=j,P=w;if(!K)return}if(w.length===1&&V)return;Y(G6(Z(),G,w,K,_(),$.clientWidth,$.clientHeight,M())),G=w}function T(){G=D(),P=G,K=null}function S(w){let j=$.getBoundingClientRect();return{x:w.clientX-j.left,y:w.clientY-j.top}}function I(w){if(w.pointerType!=="touch")return;w.stopImmediatePropagation(),F();let j=S(w);if(V=U.size===0?j:null,!U.size)Q();U.set(w.pointerId,j),$.setPointerCapture(w.pointerId),T()}function L(w){if(!U.has(w.pointerId))return;w.stopImmediatePropagation();let j=S(w);if(V&&Math.hypot(V.x-j.x,V.y-j.y)>4)V=null;if(U.set(w.pointerId,j),!W)W=requestAnimationFrame(F)}function q(w){if(!U.has(w.pointerId))return;if(w.stopImmediatePropagation(),w.type==="pointerup")L(w);else V=null;if(F(),U.delete(w.pointerId),T(),!U.size){if(N(),V)H(w.clientX,w.clientY)}V=null}function z(){cancelAnimationFrame(W),W=0,V=null;let w=[...U.keys()];U.clear(),T();for(let j of w)if($.hasPointerCapture(j))$.releasePointerCapture(j);if(w.length)N()}for(let[w,j]of Object.entries({pointerdown:I,pointermove:L,pointerup:q,pointercancel:q,lostpointercapture:q}))$.addEventListener(w,j,!0);return window.addEventListener("blur",z),{cancel:z}}import*as v2 from"three";import*as _2 from"three";var E1={envSun:{value:new _2.Vector3(0,1,0)},envBeam:{value:new _2.Vector3(1,1,1)},envSky:{value:new _2.Vector3(0.7,0.7,0.7)},envGround:{value:new _2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new _2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new _2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new _2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new _2.Vector4},envPhenology:{value:new _2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new _2.Vector3},envGlow:{value:new _2.Vector3},envFocus:{value:new _2.Vector3},envEye:{value:new _2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new _2.Matrix4},envNearInfo:{value:new _2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new _2.Matrix4},envTopInfo:{value:new _2.Vector4(640,200,0,0)},envHeightMask:{value:0}},U6=[0.085,0.16,0.33],D6=[0.05,0.06,0.07];function o3($,Z){let Y=Math.max($,-3),M=1/(Math.sin(Y*Math.PI/180)+0.15*Math.pow(Y+3.885,-1.253));return U6.map((_,Q)=>Math.exp(-(_+D6[Q]*(1+4*Z))*M))}var v0=($,Z,Y)=>{return $=Math.min(1,Math.max(0,($-Z)/(Y-Z))),$*$*(3-2*$)},n3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function i3({alt:$,cloud:Z,rain:Y,snow:M,haze:_,day:Q,twilight:N,daylight:H}){let U=(n,K1)=>Math.exp(-(((Q-n)/K1)**2)),G=U(205,60),P=U(15,50)+U(365,50),K=0.08+0.1*G-0.03*P+0.6*_+0.15*Y,V=o3(60,K),W=o3(Math.max($,-1),K).map((n,K1)=>(n/V[K1])**0.6),D=o3(Math.max($,6),K).map((n,K1)=>(n/V[K1])**0.6),F=n3(D),T=[1.42,0.88,0.47],S=1-v0($,-1,7),I=D.map((n,K1)=>n/F*(1-S)+T[K1]*S),L=v0($,-1,0.6),q=Math.max(n3(W),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),z=0.92+0.06*H,w=I.map((n)=>z*n*q*L*(1-Z*0.94)),j=Z*N*(0.3+0.08*H-0.07*Y+0.06*M),a=(0.72-0.14*H*(1-Z))*(1-Z)+Z,u=[(0.46+0.1*N+0.3*H)*a+j,(0.55+0.09*N+0.255*H)*a+j*0.97,(0.69+0.03*N+0.22*H)*a+j*0.9],J1=n3(u),Z1=Math.min(1,K*0.9+_*0.6);u=u.map((n,K1)=>n*(1-Z1)+J1*[1.03,1,0.96][K1]*Z1);let h=u.map((n,K1)=>n*[0.7,0.66,0.56][K1]+w[K1]*0.16*[1,0.96,0.88][K1]);return{beam:w,sky:u,ground:h}}function b0($,Z,Y){let M=null,_=0,Q=new _2.OrthographicCamera;Q.layers.set(2);let N=new _2.Color(16777215);return{render(H,U,G,P){if(_!==G)M?.dispose(),M=new _2.WebGLRenderTarget(G,G,{minFilter:_2.NearestFilter,magFilter:_2.NearestFilter,generateMipmaps:!1}),_=G;let K=new _2.Box3().setFromPoints(U),V=K.getCenter(new _2.Vector3);Q.position.set(V.x,K.max.y+10,V.z),Q.up.set(0,0,-1),Q.lookAt(V.x,K.min.y,V.z),Q.updateMatrixWorld();let W=Math.max(K.max.x-K.min.x,K.max.z-K.min.z);Object.assign(Q,{left:-W/2,right:W/2,top:W/2,bottom:-W/2,near:1,far:K.max.y-K.min.y+20}),Q.updateProjectionMatrix(),Z.envTopMatrix.value.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Z.envTopInfo.value.set(W,Q.far-Q.near,0,0);let{background:D,overrideMaterial:F}=H,T=$.getRenderTarget();H.background=N,H.overrideMaterial=Y;let S=(I)=>{$.setRenderTarget(I),$.render(H,Q)};if(P)P(M,S);else S(M);$.setRenderTarget(T),H.overrideMaterial=F,H.background=D,Z.envTop.value=M.texture},dispose(){M?.dispose(),Z.envTop.value=null}}}var t2=`
#include <packing>
uniform sampler2D envShadow,envLampMap,envCityMap,envTop;
// City map (4 m texels close up): cubic B-spline in four bilinear taps. Read bilinearly, its road,
// campus and land masks drew 45° chamfered stair steps one texel wide wherever a mask edge runs
// across the grid (燕东园 at 60 m and 315 m, r60); the B-spline gives smooth, round contours.
// Mip selection keeps the plain derivatives of uv, so far views read the same.
vec3 citySample(vec3 p){
  vec2 uv=(p.xz-vec2(${n8[0]}.0,${n8[1]}.0))/vec2(${n8[2]-n8[0]}.0,${n8[3]-n8[1]}.0);
  vec2 size=vec2(textureSize(envCityMap,0)),st=uv*size-.5,i=floor(st),f=st-i,f2=f*f,f3=f2*f;
  vec2 w0=(1.-3.*f+3.*f2-f3)/6.,w1=(4.-6.*f2+3.*f3)/6.,w2=(1.+3.*f+3.*f2-3.*f3)/6.,w3=f3/6.;
  vec2 g0=w0+w1,g1=w2+w3,h0=(i-.5+w1/g0)/size,h1=(i+1.5+w3/g1)/size;
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  return g0.y*(g0.x*textureGrad(envCityMap,vec2(h0.x,h0.y),dx,dy).rgb+g1.x*textureGrad(envCityMap,vec2(h1.x,h0.y),dx,dy).rgb)
        +g1.y*(g0.x*textureGrad(envCityMap,vec2(h0.x,h1.y),dx,dy).rgb+g1.x*textureGrad(envCityMap,vec2(h1.x,h1.y),dx,dy).rgb);
}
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
  // Joints per axis, each antialiased by its own footprint and faded out while the 0.6 m pitch
  // still spans ≈ 12 px (≥ 24 px in full): 1-px joints every 8 px read as a fine grid laid over the
  // plaza at 60 m (critique c59 #9). The speck (2.2 cm cells) fades by its own footprint.
  vec2 fw=max(fwidth(q),vec2(1e-4)),e=min(f,.6-f),w=max(vec2(.008),fw*.8);
  vec2 joints=(1.-smoothstep(w*.5,w*1.6,e))*min(vec2(1.),.012*1.6/w)*(1.-smoothstep(vec2(.025),vec2(.05),fw));
  slab*=1.+(grainNoise(floor(q*45.))-.5)*.05*(1.-smoothstep(.006,.02,px));
  return slab*(1.-.24*max(joints.x,joints.y));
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
// Overview buildings: sky visibility and sun share of the detailed model's recesses (orbit-scene.js).
float facadeSkyShade=1.,facadeSunShade=1.;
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
  float shadow=nDotL>0.?shadowTaps(p+shadowLift(normal),rich)*facadeSunShade:1.,ao=(rich?skyOcclusion(p,normal):1.)*facadeSkyShade;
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
`;var I6=40;function f0($,Z,Y){let M=new v2.Scene,_=new v2.Camera,Q=new v2.Frustum,N=new v2.Matrix4,H=Z.map(([L,q])=>new v2.Box3(new v2.Vector3(L,-12,q),new v2.Vector3(L+64,20,q+64))),U=matchMedia("(prefers-reduced-motion: reduce)"),G={...E1,frame:{value:null},crop:{value:new v2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new v2.Matrix4},upUV:{value:new v2.Vector2},ceiling:{value:1},texel:{value:new v2.Vector2(1,1)}},P=new v2.Vector4,K=new v2.ShaderMaterial({uniforms:G,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),V=new v2.Mesh(new v2.PlaneGeometry(2,2),K);V.frustumCulled=!1,M.add(V);let W,D;function F(){clearTimeout(W),cancelAnimationFrame(D)}function T(){if(document.hidden||!G.frame.value)return;if(G.seconds.value=performance.now()/1000,$.render(M,_),G.waves.value>0&&!U.matches)W=setTimeout(()=>{D=requestAnimationFrame(T)},40)}function S(L){return L.updateMatrixWorld(),Q.setFromProjectionMatrix(N.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse)),H.some((q)=>Q.intersectsBox(q))}function I(){if(F(),!document.hidden)Y()}return U.addEventListener("change",I),document.addEventListener("visibilitychange",I),{reach(L){return L.updateMatrixWorld(),P.set(0,1,0,0).applyMatrix4(L.matrixWorldInverse),2*I6*Math.abs(P.y)},eligible(L){return!U.matches&&!document.hidden&&S(L)},present(L,q,z){F(),G.frame.value=q.texture,G.crop.value.copy(q.crop),G.ceiling.value=q.ceiling??1;let w=q.texture.image;if(w?.width)G.texel.value.set(1/w.width,1/w.height);G.waves.value=z,G.toWorld.value.multiplyMatrices(L.matrixWorld,L.projectionMatrixInverse),P.set(0,1,0,0).applyMatrix4(L.matrixWorldInverse).applyMatrix4(L.projectionMatrix),G.upUV.value.set(P.x*0.5,P.y*0.5),T()},stop:F,release(){F(),G.frame.value=null}}}var O8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",A6={gate:O8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:O8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:O8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:O8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:O8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:O8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:O8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:O8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:O8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:O8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:O8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:O8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:O8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},L6=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function _6($="",Z=""){for(let Y of[$,Z])for(let[M,_]of L6)if(_.test(Y))return M;return"pin"}function y0($,Z){return A6[_6($,Z)]}function h0($,Z,Y){let[M,_,Q,N]=u0.bounds,H=360,U=Z.getAzimuthalAngle(),G=Z.getPolarAngle(),P=Math.sin(U),K=Math.cos(U),V=Math.max(0.1,Math.cos(G)),W=Math.sin(G)/V,D=($.right-$.left)/($.top-$.bottom),F=D*Math.abs(K)+Math.abs(P)/V,T=D*Math.abs(P)+Math.abs(K)/V,S=Math.min((Q-M-720)/F,(N-_-720)/T),I=Math.min(($.top-$.bottom)/$.zoom,S),L=Z.target,q=(n,K1,E)=>Math.max(K1,Math.min(E,n));L.y=q(L.y,-10,100);let z=I*F/2,w=I*T/2,j=L.y*W*P,a=L.y*W*K;L.x=q(L.x,Math.max(Y[0],M+360+z+j),Math.min(Y[2],Q-360-z+j)),L.z=q(L.z,Math.max(Y[1],_+360+w+a),Math.min(Y[3],N-360-w+a));let u=I*0.65*W+500,J1=Math.max(3600,u+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(J1).add(L);let Z1=($.top-$.bottom)/I,h=J1+u+400;if(Math.abs($.zoom-Z1)>0.0000000001||Math.abs($.far-h)>0.001)$.zoom=Z1,$.far=h,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as Y8 from"three";function p0($){let Z=new Y8.OrthographicCamera,Y=new Y8.Matrix4,M=new Y8.Matrix4,_=new Y8.Vector2,Q=new Y8.Vector4,N={texture:null,crop:Q,drawn:!1,ceiling:1},H=new Map,U=null,G="",P=!1,K=!1,V=[0,0,0,0],W=[],D=new Y8.Vector3;function F(S,I){let L=1/0,q=1/0,z=-1/0,w=-1/0;for(let j of W)for(let a=0;a<8;a++){D.set(a&1?j.max.x:j.min.x,a&2?j.max.y:j.min.y,a&4?j.max.z:j.min.z).applyMatrix4(M);let u=(D.x+1)/2*S,J1=(D.y+1)/2*I;L=Math.min(L,u),q=Math.min(q,J1),z=Math.max(z,u),w=Math.max(w,J1)}return L=Math.max(V[0],Math.floor(L)-2),q=Math.max(V[1],Math.floor(q)-2),z=Math.min(V[2],Math.ceil(z)+2),w=Math.min(V[3],Math.ceil(w)+2),z>L&&w>q?[L,q,z-L,w-q]:null}function T(S){Y.copy(M).multiply(S.matrixWorld).multiply(S.projectionMatrixInverse);let I=Y.elements;Q.set(I[0],I[5],(1+I[12]-I[0])/2,(1+I[13]-I[5])/2)}return{get damageDraw(){return Boolean(N.damageDraw)},invalidate(){P=!1,W.length=0},damage(S){if(!P)return;for(let I of S)W.push(I.clone())},get scissored(){return V[2]-V[0]<(U?.width||0)||V[3]-V[1]<(U?.height||0)},release(){for(let S of H.values())S.dispose();H.clear(),U=null,G="",N.texture=null,P=!1},capture(S,I,L=1,q=4,z=0){if(S.updateMatrixWorld(),$.getDrawingBufferSize(_),L<1)_.set(Math.max(1,Math.round(_.x*L)),Math.max(1,Math.round(_.y*L)));q=Math.min(q,$.capabilities.maxSamples);let w=L+"/"+q;if(w!==G)G=w,P=!1,U=H.get(G)||null;N.drawn=!1;let j=0.87,a=Math.ceil(_.y*(1/j-1)/2),u=z?Math.ceil(_.y*0.75):0,J1=(S.top-S.bottom)/S.zoom/_.y,Z1=z?Math.min(a+u,Math.max(a,Math.ceil(z/J1))):0,h=_.x+2*Math.ceil(_.x*(1/j-1)/2),n=_.y+2*a+u;if(!U){U=new Y8.WebGLRenderTarget(h,n,{minFilter:Y8.LinearFilter,magFilter:Y8.LinearFilter,generateMipmaps:!1,samples:q}),H.set(G,U);for(let[P1,_1]of H)if(H.size>2&&_1!==U)_1.dispose(),H.delete(P1)}else if(U.width!==h||U.height!==n)U.setSize(h,n),P=!1;if(P)T(S);if(P)Q.z=Math.round(Q.z*h)/h,Q.w=Math.round(Q.w*n)/n;let K1=Q.z*h,E=Q.w*n,B1=K1+Q.x*h,Y1=Math.min(n,E+Q.y*n+Z1),N1=16,Q1=!P||Z.quaternion.angleTo(S.quaternion)>0.000001||Math.abs(Q.x*h/_.x-1)>0.00001||Math.abs(Q.y*n/_.y-1)>0.00001;if(Q1||K1<V[0]+(z&&V[0]>0?N1:0)-0.001||E<V[1]-0.001||B1>V[2]-(z&&V[2]<h?N1:0)+0.001||Y1>V[3]+0.001||E+Q.y*n>V[3]+0.001){Z.copy(S),Z.left*=h/_.x,Z.right*=h/_.x;let P1=S.top+S.bottom+u*(S.top-S.bottom)/_.y/S.zoom,_1=(S.top-S.bottom)*(_.y+2*a+u)/_.y/2;Z.top=P1/2+_1,Z.bottom=P1/2-_1,Z.updateProjectionMatrix(),Z.updateMatrixWorld(),M.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse);let T1=(h-_.x)/2,R1=K&&Q1,h1=z?Math.min(n,2*a+_.y+Z1):n;if(R1)V.splice(0,4,Math.max(0,T1-(z?N1:0)),a,Math.min(h,T1+_.x+(z?N1:0)),z?h1:a+_.y);else V.splice(0,4,0,0,h,h1);let J2=$.getRenderTarget();U.scissor.set(V[0],V[1],V[2]-V[0],V[3]-V[1]),U.scissorTest=R1,$.setRenderTarget(U);try{I(Z)}finally{U.scissorTest=!1,U.scissor.set(0,0,h,n),$.setRenderTarget(J2)}P=!0,N.drawn=!0,W.length=0,T(S),K=!0}else if(W.length){let P1=F(h,n);if(W.length=0,P1){let _1=$.getRenderTarget();U.scissor.set(...P1),U.scissorTest=!0,$.setRenderTarget(U),N.damageDraw=!0;try{I(Z)}finally{N.damageDraw=!1,U.scissorTest=!1,U.scissor.set(0,0,h,n),$.setRenderTarget(_1)}N.drawn=!0}K=!1}else K=!1;return N.texture=U.texture,N.ceiling=V[3]/n,N}}}import*as m2 from"three";import*as c0 from"three";var m0={"art/3d/campus-first.bin.gz":{revision:"fef7eb6003a85723",scale:0.06,sha:"cb7c6726fcf81b6b",source:"art/3d/catalog.json",triangles:29177},"art/3d/geography-first.webp":{revision:"196b61d0c6010a53",sha:"5616a4f74312468a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"728b6ab0cd5db4f4",sha:"aa4312e76a170ebc",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"333e2278e7405dc2",sha:"0cb1b29662bbbfe5",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"efbaf5ba8fd248d2",sha:"f39c41cf124ed50b",source:"art/tsinghua/terrain.dat"}};function X8($,Z){let Y=globalThis.campusEarly,M=Y?.get($);if(M)return Y.delete($),M;return fetch($,Z)}function s3($){let Z=m0[$]?.revision;return Z?$+"?v="+Z:$}function V3($){let Z=s3($);return globalThis.campusEarly?.has(Z)?Z:null}function R3(){let $;return{promise:new Promise((Y)=>{$=Y}),open:$}}var d0=R3(),l0=R3(),o0=R3(),q3=d0.promise,f8=l0.promise,P6=o0.promise;function n0(){l0.open()}var $3=f8.then(()=>r8()),i0=R3(),W3=i0.promise.then(()=>r8());function s0(){i0.open()}function r0(){d0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function a0(){o0.open()}var r8=()=>P6.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function O6($,Z=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...Z&&{imageOrientation:"flipY"}})}catch{}let Y=URL.createObjectURL($);try{let M=new Image;return M.src=Y,await M.decode(),M}finally{URL.revokeObjectURL(Y)}}async function e2($,{priority:Z,cache:Y,flipY:M=!1}={}){let _={...Z&&{priority:Z},...Y&&{cache:Y}},Q=await(Z||Y?fetch($,_):X8($));if(!Q.ok)throw Error($+" "+Q.status);let N=await O6(await Q.blob(),M),H=new c0.Texture(N);return H.flipY=M&&!(globalThis.ImageBitmap&&N instanceof ImageBitmap),H.needsUpdate=!0,H}import*as W8 from"three";function T3($,Z,Y,M){let _=Y.reduce((D,F)=>D+F.position.length/3,0),Q=Object.fromEntries(Object.entries(M).map(([D,F])=>[D,new Float32Array(_*F)])),N=Object.fromEntries(Object.entries(Q).map(([D,F])=>[D,new W8.BufferAttribute(F,M[D])])),H=()=>{let D=new W8.BufferGeometry;for(let[F,T]of Object.entries(N))D.setAttribute(F,T);return D},U=[],G=Q.position,P=new W8.Vector3,K=0;for(let D of Y){let F=D.position.length/3;for(let[L,q]of Object.entries(Q))q.set(D[L],K*M[L]);let T=H();T.setDrawRange(K,F);let S=T.boundingBox=new W8.Box3;for(let L=K;L<K+F;L++)S.expandByPoint(P.fromArray(G,L*3));T.boundingSphere=S.getBoundingSphere(new W8.Sphere);let I=new W8.Mesh(T,Z);$.add(I),U.push(I),K+=F}let V=H();V.boundingBox=U.reduce((D,F)=>D.union(F.geometry.boundingBox),new W8.Box3),V.boundingSphere=V.boundingBox.getBoundingSphere(new W8.Sphere);let W=new W8.Mesh(V,Z);return W.visible=!1,$.add(W),{setWide(D){if(W.visible===D)return;W.visible=D;for(let F of U)F.visible=!D}}}var r3=null;function t0($){r3=$}function m8($,Z){if(!r3){Z();return}let Y=!1,M=()=>{if(!Y)Y=!0,Z()};r3($).then(M,M)}var c8=-1,S3=-0.5,e0=2.5;var $5="art/tsinghua/";async function P3($){return y2($5+$+".json",{options:{cache:"no-cache"},fetcher:X8})}async function J5(){await f8;let[$,Z,Y]=await Promise.all([y2($5+"street-mesh.bin.gz",{read:"blob"}),P3("field-lines"),P3("oneway")]),M=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(M.length%7)throw Error("Incomplete regional pavement mesh");return{packed:M,lines:Z,directions:Y}}function Z5($,Z,Y,M){let _=new m2.Group,Q=new Map,N=null,H=!1,U=()=>new m2.BufferGeometry().setAttribute("position",new m2.Float32BufferAttribute([],3)),G=new m2.Mesh(U(),new m2.MeshBasicMaterial({color:14737102,side:m2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1})),P=new m2.Mesh(U(),new m2.MeshBasicMaterial({color:16772013,side:m2.DoubleSide}));P.visible=!1,_.add(P),$.add(_,G),Promise.all([Y,r8()]).then(([V])=>K(V)).catch((V)=>console.error("Regional streets",V));function K({packed:V,lines:W,directions:D}){let F=new m2.ShaderMaterial({uniforms:Z.thematic,side:m2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${t2}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let I=0;I<V.length;I+=7){let L=V[I+6],q=Math.floor(V[I]/24000)+","+Math.floor(V[I+1]/24000);if(!Q.has(q))Q.set(q,{pos:[],kind:[]});let z=Q.get(q);for(let w=0;w<3;w++){let j=V[I+w*2]/100,a=V[I+w*2+1]/100,u=L===1?0.19:L===2?0.11:L===3?0.13:0.23+(L-4)*0.035;z.pos.push(j,Z.height(j,a)+u,a),z.kind.push(L)}}if(Q.size)N=T3(_,F,[...Q.values()].map((I)=>({position:I.pos,roadType:I.kind})),{position:3,roadType:1}),N.setWide(H),_.traverse((I)=>{if(I.isMesh)I.renderOrder=S3});let T=[];for(let I of W)for(let L=1;L<I.length;L++){let J1=function(Z1,h){let n=q[0]+(z[0]-q[0])*Z1+j*h,K1=q[1]+(z[1]-q[1])*Z1+a*h;return[n,Z.height(n,K1)+0.06,K1]},q=I[L-1],z=I[L],w=Math.hypot(z[0]-q[0],z[1]-q[1]);if(w<0.01)continue;let j=(z[1]-q[1])*0.09/w,a=(q[0]-z[0])*0.09/w,u=Math.ceil(w/3);for(let Z1=0;Z1<u;Z1++){let h=Z1/u,n=(Z1+1)/u;for(let K1 of[J1(h,-1),J1(n,-1),J1(n,1),J1(h,-1),J1(n,1),J1(h,1)])T.push(...K1)}}G.geometry.dispose(),G.geometry=new m2.BufferGeometry,G.geometry.setAttribute("position",new m2.Float32BufferAttribute(T,3));let S=[];for(let[I,L,q,z]of D)for(let[w,j]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let a=I+w*q-j*z,u=L+w*z+j*q;S.push(a,Z.height(a,u)+0.53,u)}P.geometry.dispose(),P.geometry=new m2.BufferGeometry,P.geometry.setAttribute("position",new m2.Float32BufferAttribute(S,3)),M()}return{roads:_,sports:G,guide:P,setWide(V){H=V,N?.setWide(V)}}}import*as w1 from"three";function F6($,Z,Y,M,_){let Q=document.createElement("canvas");Q.width=Q.height=$*2;let N=Q.getContext("2d");if(!N)return"none";N.scale(2,2),N.lineCap="round";let H=Y==="rain"||Y==="mixed"||Y==="hail",U=H?Z?14800:10500:Z?22500:16500,G=Math.round($*$*M/U),P=Math.ceil(Math.sqrt(G)),K=Math.ceil(G/P);for(let V=0;V<G;V++){let W=(V%P+0.09+Math.random()*0.82)*$/P,D=(Math.floor(V/P)+0.12+Math.random()*0.7)*$/K,F=0.65+Math.random()*0.35;if(N.globalAlpha=F,N.beginPath(),Y==="rain"||H&&V%3!==0){let T=(Z?10:6)*F;N.moveTo(W,D),N.lineTo(W+T*0.16,D+T),N.lineWidth=Z?1.1:0.9,N.strokeStyle=Z?"#eaf3f986":_?"#bdd6e85c":"#cbdce672",N.stroke()}else N.arc(W,D,(Y==="grains"||Y==="hail"?1.1:Z?1.9:1.25)*F,0,2*Math.PI),N.fillStyle=Z?"#fffef0ec":"#dfecf5bb",N.fill()}return"url("+Q.toDataURL()+")"}function X5($,Z){let Y=$.querySelector(".sky-wash"),M=matchMedia("(prefers-reduced-motion: reduce)"),_=new Map,Q="clear",N=!1,H=!1,U=!0;function G(){let{particles:P,rain:K,snow:V}=J3[Q],W=U&&!N&&!document.hidden&&!M.matches&&P&&$.isConnected;if(W){let D=Q+(H?"-night":"");if(Z.dataset.tile!==D){if(!_.has(D))_.set(D,[331,463].map((S,I)=>F6(S,I===1,P,(P==="rain"?0.75:0.45)+3.6*Math.max(K*K,V*V),H)));let[F,T]=_.get(D);Z.style.setProperty("--far-particles",F),Z.style.setProperty("--near-particles",T),Z.dataset.tile=D,Z.dataset.weather=["rain","hail"].includes(P)?"rain":"snow",Z.dataset.heavy=String(V>0.8)}}Z.hidden=!W}return document.addEventListener("visibilitychange",G),M.addEventListener("change",G),{update(P,K,V,W){Q=P,H=K<0.35,U=W,Y.hidden=!W;let D=J3[P],F=D.cloud>0.3||D.haze>0.7||D.snow>0.15||D.rain>0.25,T=(q,z,w)=>{return q=Math.min(1,Math.max(0,(q-z)/(w-z))),q*q*(3-2*q)},S=1-T(V,4,16),I=1-T(V,-4,0.5),L=1-T(V,-9,-4);Y.dataset.tone=F&&!H?D.snow>0.15?"snow":D.haze>0.7?"fog":D.rain>0.25?"rain":"cloud":"sky";for(let[q,z]of[["--golden",S],["--blue",I],["--night",F?1:L]])Y.style.setProperty(q,z.toFixed(3));G()},suspend(){N=!0,G()},resume(){N=!1,G()}}}var P2=w1.MathUtils.smoothstep,C6={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},R6=new w1.Vector3;function K5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let Z=Date.parse($+"T12:00:00Z");return Number.isFinite(Z)&&new Date(Z).toISOString().slice(0,10)===$}function Y5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var X3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function q6($){let Z=i3($),{alt:Y}=$,M=1+0.6*(1-P2(Y,2,12))*(1-P2(-Y,1.5,7));if(M>1){for(let V of["sky","ground"])Z[V]=Z[V].map((W)=>W*M);Z.beam=Z.beam.map((V)=>V*(1+(M-1)*0.5))}let _=P2(Y,3,14);if(_<=0)return Q5(Z,$);let Q=i3({...$,alt:Math.max(Y,55),daylight:1}),N=X3(Z.beam),H=X3(Q.beam);if(N>0.0001&&H>0.0001)Z.beam=Z.beam.map((V,W)=>V+(Q.beam[W]*N/H-V)*0.85*_);let U=(V)=>X3(V.beam)*Math.max(0,Math.sin(Y*Math.PI/180))+X3(V.sky),G=Math.max(0,Math.sin(55*Math.PI/180)),P=X3(Q.beam)*G+X3(Q.sky),K=1+(Math.min(1.25,Math.max(1,Math.sqrt(P/Math.max(0.05,U(Z)))))-1)*_;for(let V of["beam","sky","ground"])Z[V]=Z[V].map((W)=>W*K);return Q5(Z,$)}var M3=($,Z,Y)=>$.map((M,_)=>M+(Z[_]-M)*Y);function Q5($,{alt:Z,cloud:Y,rain:M,snow:_,haze:Q}){let N=Math.max(0,1-Y*1.6)*Math.max(0,1-M*2)*Math.max(0,1-_*2)*(1-0.5*Q),H=P2(Z,-8,-3.5)*(1-P2(Z,9,22))*N;if(H<=0)return $;let U=Math.min(1,Math.max(0,(Z-0.5)/14)),G=[1,0.56+0.35*U,0.27+0.5*U**1.3],P=X3(G),K=(1+0.32*P2(Z,0,8))*P2(Z,-1,3)*(1-Y*0.94),V=G.map((F)=>F/P*K),W=M3(M3([0.32,0.42,0.64],[0.44,0.46,0.55],P2(Z,-2.5,0.5)),[0.36,0.41,0.52],P2(Z,1,6)),D=W.map((F,T)=>F*[0.66,0.63,0.55][T]+V[T]*0.2*[1,0.93,0.8][T]);return{beam:M3($.beam,V,H),sky:M3($.sky,W,H),ground:M3($.ground,D,H)}}function T6({alt:$,cloud:Z,rain:Y,snow:M,haze:_}){let Q=Math.max(0,1-Z*1.6)*Math.max(0,1-Y*2)*Math.max(0,1-M*2),N=P2($,-3.5,0.5)*(1-P2($,7,18))*Q*(1+0.6*_);return M3([1,0.55,0.3],[1,0.78,0.52],P2($,-2,10)).map((H)=>H*N*(0.1+0.06*(1-P2($,2,9))))}function H5($,Z,Y,M,_,Q,N,H,U){let G=X5(H("view"),H("precipitation")),P=O3(),K=P.date,V=P.minutes,W="clear",D=!0,F=!0,T=!0,S=null,I,L=null,q=0,z=!0,w=0,j=null,a=!1,u="campus-weather-beijing-v2";try{let e=JSON.parse(localStorage.getItem(u));if(e)j=t3(e)}catch{}let J1=39.992,Z1=116.304,h="",n,K1,E="",B1=-1,Y1=new w1.Color,N1=new w1.Color(2898514),Q1=new w1.Color(15197654),P1=new w1.Color(11197178),_1=new w1.Color(14411241),T1=new w1.Color(13547952),R1=new w1.Color(14861988),h1=new w1.Color(4874902),J2=new w1.Color,o1=()=>Math.min(O2().shadowSize,Z.capabilities.maxTextureSize),K2=o1(),S1=new w1.WebGLRenderTarget(K2,K2,{minFilter:w1.NearestFilter,magFilter:w1.NearestFilter,generateMipmaps:!1}),G1=new w1.OrthographicCamera;G1.layers.set(2);let k=new w1.MeshDepthMaterial({depthPacking:w1.RGBADepthPacking,side:w1.DoubleSide}),I1=b0(Z,E1,k);$8(()=>{T=!0,Q()});let F1=new w1.Color(16777215),q1=new w1.Vector3(760,0,-900),m1=new w1.DataTexture(new Uint8Array([255,255,255,255]),1,1);m1.needsUpdate=!0;let c1=H("view").querySelector(".sky-wash"),t,j1=[],g1=[],b1=0,Y2=1,i=!1,$1="",U1,z1=new w1.Vector3;for(let e of[M.bounds[0],M.bounds[2]])for(let V1 of[M.bounds[1],M.bounds[3]])for(let $2 of[-20,150])j1.push(new w1.Vector3(e,$2,V1));E1.envShadow.value=S1.texture,E1.envMapSize.value=K2,E1.envShadowNear.value=m1;let C=new w1.OrthographicCamera;C.layers.set(2);let b=()=>O2().shadowSize>=2048?Math.min(O2().shadowSize,Z.capabilities.maxTextureSize):0,v=null,J="",B=0,O=!1,p=[],f=200,x=new w1.Matrix4,d=0,y=0,H1=250,X1=[],s=!1,l=!1,p1=!1,n1=0,s1="",I2=new w1.Scene,L1=new w1.OrthographicCamera(-1,1,1,-1,0,1),A1=new w1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});I2.add(new w1.Mesh(new w1.PlaneGeometry(2,2),A1)),I2.children[0].frustumCulled=!1;function W2(e,V1){if(!s){for(let e1=X1.length-1;e1>=0;e1--)if(X1[e1].into===e)X1[e1].staging.dispose(),X1.splice(e1,1);V1(e);return}let $2=X1.find((e1)=>e1.into===e);if(!$2)$2={into:e,staging:new w1.WebGLRenderTarget(e.width,e.height,{minFilter:w1.NearestFilter,magFilter:w1.NearestFilter,generateMipmaps:!1})},X1.push($2);$2.elapsed=0,$2.last=void 0,V1($2.staging)}function L2(){if(!X1.length)return;let e=performance.now(),V1=Z.getRenderTarget(),$2=Z.autoClear;Z.autoClear=!1;for(let e1=X1.length-1;e1>=0;e1--){let t1=X1[e1];t1.elapsed=(t1.elapsed||0)+(t1.last===void 0?0:Math.min(50,Math.max(0,e-t1.last))),t1.last=e;let M2=Math.min(1,t1.elapsed/H1);if(A1.uniforms.source.value=t1.staging.texture,A1.uniforms.level.value=M2,Z.setRenderTarget(t1.into),Z.render(I2,L1),M2>=1)t1.staging.dispose(),X1.splice(e1,1)}if(Z.setRenderTarget(V1),Z.autoClear=$2,X1.length&&!n1)n1=requestAnimationFrame(()=>{n1=0,Q()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:X1.length,near:J,region:$1,texel:E1.envShadowTexel.value,fade:E1.envNearInfo.value.w});let j2=new w1.Vector3,R2=new w1.Vector3,M8=new w1.Vector3,Q2=new w1.Vector3;$8(()=>{let e=b();if(v&&v.width!==e)v.dispose(),v=null,J="",E1.envNearInfo.value.z=0,E1.envShadowNear.value=m1,Q();let V1=o1();if(V1===S1.width)return;S1.setSize(V1,V1),E1.envMapSize.value=V1,T=!0,Q()});let x2=null;function k2(){x2??=f8.then(()=>e2("art/environment/lamps.webp")).then((e)=>{e.format=w1.RedFormat,E1.envLampMap.value=e,Q()},(e)=>{x2=null,console.warn("Lamp map",e)})}let[l2,b2,w2,B8]=M.bounds;E1.envLampBounds.value.set(l2,b2,w2-l2,B8-b2);let X2=new w1.BufferGeometry;X2.setAttribute("position",new w1.Float32BufferAttribute(M.lamps.flatMap(([e,V1])=>[e,_(e,V1)+5.2,V1]),3));let h2=new w1.Points(X2,new w1.ShaderMaterial({uniforms:E1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.5+projectionMatrix[1][1]*220.,2.5,9.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.72,.44),vec3(1.,.94,.79),core),envDark*(1.-.72*smoothstep(350.,1800.,envSpan))*(.70*core+.26*glow));}"}));$.add(h2);function c2(){K1=a3(K,V,J1,Z1);let e=K+" "+J1.toFixed(3)+" "+Z1.toFixed(3);if(e!==h)h=e,n=B5(K,J1,Z1),H("env-transit").textContent="太阳正午 "+Z3(n[2])+"　高度 "+a3(K,n[2],J1,Z1).apparent.toFixed(1)+"°";let V1=K1.apparent,$2=P2(V1,-8,5),e1=1-P2(V1,1,29),t1=J3[W],M2=L??t1.cloud,G2=t1.rain,q2=t1.snow,u2=t1.haze;if(S){let l1=P2(performance.now()-S.start,0,6000);if(M2=w1.MathUtils.lerp(S.from.x,M2,l1),G2=w1.MathUtils.lerp(S.from.y,G2,l1),q2=w1.MathUtils.lerp(S.from.z,q2,l1),u2=w1.MathUtils.lerp(S.from.w,u2,l1),clearTimeout(I),l1<1&&U()&&!document.hidden)I=setTimeout(c2,450);else S=null}if(z&&Number.isFinite(j?.bearing)&&Number.isFinite(j.wind)){let l1=j.bearing*Math.PI/180;E1.envWind.value.set(-Math.sin(l1),Math.cos(l1),j.wind)}else E1.envWind.value.set(0.86,0.51,2.5);let N8=P2(V1,4,35),A=(Date.parse(K+"T12:00Z")-Date.parse(K.slice(0,4)+"-01-01T12:00Z"))/86400000+1,g=A>=355||A<=46;E1.envIce.value=Number(g||!z&&W==="heavySnow");let m=q6({alt:V1,cloud:M2,rain:G2,snow:q2,haze:u2,day:A,twilight:$2,daylight:N8});E1.envSun.value.fromArray(K1.direction),E1.envBeam.value.fromArray(m.beam),E1.envSky.value.fromArray(m.sky),E1.envGround.value.fromArray(m.ground),E1.envGlow.value.fromArray(T6({alt:V1,cloud:M2,rain:G2,snow:q2,haze:u2}));let o=P2(V1,-6,-1.5)*(1-P2(V1,2,9))*(1-M2*0.82)*(1-u2*0.6);if(E1.envSky.value.x+=0.045*o,E1.envSky.value.y+=0.012*o,E1.envDark.value=1-P2(V1,-6,-0.5),E1.envDark.value>0.01)k2();let C1=1-P2(V1,-9,-2);if(C1>0)for(let[l1,U8]of[["envSky",[0.6,0.62,0.66]],["envGround",[0.58,0.58,0.6]]])E1[l1].value.set(...E1[l1].value.toArray().map((D8,E2)=>D8*(1-(1-U8[E2])*C1)));G.update(W,$2,V1,F),H("view").parentElement.classList.toggle("night-ui",F&&V1<-1.5),E1.envWeather.value.set(M2,G2,q2,u2);let O1=(Date.parse(K+"T12:00Z")-Date.parse(K.slice(0,4)+"-01-01T12:00Z"))/86400000+1,x1=P2(O1,68,114)*(1-P2(O1,285,325)),B2=P2(O1,64,90)*(1-P2(O1,99,135)),u1=P2(O1,245,295)*(1-P2(O1,306,331));E1.envPhenology.value.set(x1,B2,u1,1-x1),Y.season(x1,O1),Y1.copy(N1).lerp(P1,$2).lerp(T1,o*0.53).lerp(_1,M2*0.8*$2);let r1=Math.max(0,1-M2*1.6)*Math.max(0,1-G2*2)*Math.max(0,1-q2*2)*(1-0.5*u2);if(r1>0)J2.copy(N1).lerp(h1,P2(V1,-9,-4)).lerp(R1,P2(V1,-4,0.5)).lerp(P1,P2(V1,8,22)).lerp(_1,M2*0.8*$2),Y1.lerp(J2,r1);$.background=F?Y1:Q1,E1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),h2.visible=F&&E1.envDark.value>0.04,H("env-date-value").textContent=K,H("env-time-value").textContent=Z3(V),H("env-date").value=K,H("env-time").value=Z3(V),H("env-slider").value=V,H("env-weather").value=z?"auto":W;for(let l1 of document.querySelectorAll("#env-weather-chips button"))l1.setAttribute("aria-pressed",String(l1.dataset.value===(z?"auto":W)));H("env-slider").style.setProperty("--progress",V/1439*100+"%"),H("env-live").setAttribute("aria-pressed",String(D)),H("env-sun").textContent="太阳高度 "+K1.apparent.toFixed(1)+"°　方位 "+K1.azimuth.toFixed(1)+"°",H("env-events").textContent="日出 "+Z3(n[0])+"　日落 "+Z3(n[1]),H("env-shadow-length").textContent=V1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(V1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let A2=F?Math.min(1,0.6+0.4*$2):1;if(B1!==A2)B1=A2,$.traverse((l1)=>{if(l1.material?.isMeshBasicMaterial)l1.material.userData.dayColor??=l1.material.color.clone(),l1.material.color.copy(l1.material.userData.dayColor).multiplyScalar(A2**2)});let H2=[K,V,Math.round(Z1*10),Math.round(J1*10),x1,F].join("/");T=T||H2!==E,E=H2,Q()}function k8(e=!1){let V1=F&&K1.apparent>0;if(e){if(T||O||l||X1.length||V1&&Y.version!==B)Q();return}E1.envShadowOn.value=V1?1:0;let $2=F&&O2().ambientOcclusion&&g1.length>0&&b1<=1280;E1.envAO.value=$2&&i?Y2:0,s=!1;let e1=!p1||performance.now()-d>f&&!T;if(V1&&Y.version!==B)if(B=Y.version,s=e1,E1.envNearInfo.value.z>0)J="";else O=!0;if(l&&!T)l=!1,s=e1,T=O=!0;else if(T)l=!1;if((T||O)&&(V1||$2)){let t1=T;if(T=!1,O=!1,$2&&t1){let M2=s&&i;I1.render($,g1,1024,M2?W2:void 0),i=!0,E1.envAO.value=Y2}if(V1)Z2(),J=""}if(V1)p2();else E1.envNearInfo.value.z=0;s=!1,L2()}function w8(e,V1){let{background:$2,overrideMaterial:e1}=$,t1=Z.getRenderTarget();$.background=F1,$.overrideMaterial=k;let M2=Y.group;if(M2)M2.visible=!1;if(Z.setRenderTarget(e),Z.render($,V1),M2)M2.visible=!0;$.overrideMaterial=e1;let G2=E1.envShadow.value,q2=E1.envShadowNear.value;E1.envShadow.value=m1,E1.envShadowNear.value=m1,Y.renderShadow?.(Z,$,V1),E1.envShadow.value=G2,E1.envShadowNear.value=q2,Z.setRenderTarget(t1),$.background=$2}function p2(){let e=b(),V1=1/0,$2=-1/0,e1=1/0,t1=-1/0;for(let g of p)j2.copy(g).applyMatrix4(G1.matrixWorldInverse),V1=Math.min(V1,j2.x),$2=Math.max($2,j2.x),e1=Math.min(e1,j2.y),t1=Math.max(t1,j2.y);let M2=p.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max($2-V1,t1-e1)))):1/0,G2=e>0?M2/e/E1.envShadowTexel.value:1;if(G2>=0.75){E1.envNearInfo.value.z=0;return}E1.envNearInfo.value.w=P2(Math.log(0.75/G2),0,Math.log(1.875));let q2=M2/8,u2=Math.round((V1+$2)/2/q2)*q2,N8=Math.round((e1+t1)/2/q2)*q2,A=M2+"/"+u2+"/"+N8;if(A!==J||!v){let g=A===s1&&v;if(!v)v=new w1.WebGLRenderTarget(e,e,{minFilter:w1.NearestFilter,magFilter:w1.NearestFilter,generateMipmaps:!1});J=s1=A,C.position.copy(G1.position),C.quaternion.copy(G1.quaternion),C.updateMatrixWorld(),Object.assign(C,{left:u2-M2/2,right:u2+M2/2,bottom:N8-M2/2,top:N8+M2/2,near:G1.near,far:G1.far}),C.updateProjectionMatrix(),E1.envNearMatrix.value.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),E1.envShadowNear.value=m1,E1.envNearInfo.value.z=0;let m=s;s=s&&Boolean(g),W2(v,(o)=>w8(o,C)),s=m,E1.envShadowNear.value=v.texture,E1.envNearInfo.value.x=e}E1.envNearInfo.value.z=1}function Z2(){z1.copy(E1.envSun.value),G1.position.copy(q1).addScaledVector(E1.envSun.value,6200),G1.lookAt(q1),G1.updateMatrixWorld();let e=new w1.Box3().setFromPoints((g1.length?g1:j1).map((t1)=>t1.clone().applyMatrix4(G1.matrixWorldInverse))),V1=Math.max(e.max.x-e.min.x,e.max.y-e.min.y,1)*1.01/S1.width+4/S1.width,$2=Math.floor((e.min.x-2)/V1)*V1,e1=Math.floor((e.min.y-2)/V1)*V1;Object.assign(G1,{left:$2,right:$2+V1*S1.width,bottom:e1,top:e1+V1*S1.height,near:Math.max(0.1,-e.max.z-5),far:-e.min.z+5}),G1.updateProjectionMatrix(),E1.envShadowMatrix.value.multiplyMatrices(G1.projectionMatrix,G1.matrixWorldInverse),E1.envShadowTexel.value=(G1.right-G1.left)/S1.width,W2(S1,(t1)=>w8(t1,G1))}function G8(){clearTimeout(I),S=null,q++,a=!1,L=null,H("env-report").replaceChildren(),H("weather-details").hidden=!0}function d2(){D=!1,c2(),N()}H("env-date").onchange=(e)=>{if(K5(e.target.value))K=e.target.value;d2()},H("env-time").onchange=(e)=>{let V1=Y5(e.target.value);if(V1!==null)V=V1;d2()},H("env-slider").oninput=(e)=>{V=Number(e.target.value),d2()},H("env-weather").onchange=(e)=>{if(G8(),z=e.target.value==="auto",z)w=0,_8();else W=e.target.value;c2(),N()},H("env-presets").onchange=(e)=>{if(e.target.value)K=K.slice(0,4)+"-"+C6[e.target.value],e.target.value="",d2()},H("env-live").onclick=()=>{if(D=!D,D)({date:K,minutes:V}=O3());c2(),N()},H("env-noon").onclick=()=>{V=n[2],d2()},H("env-night").onclick=()=>{V=1260,d2()};function R8(e=""){let V1=H("env-report");if(!j){V1.textContent=e;return}W=j.key,L=j.cloud,H("weather-readings").replaceChildren(...j.measurements.flatMap(([t1,M2,G2])=>{let q2=document.createElement("dt"),u2=document.createElement("dd");return q2.textContent=t1,u2.textContent=M2+G2,[q2,u2]})),H("weather-details").hidden=!1;let e1=document.createElement("a");e1.href="https://open-meteo.com/en/docs",e1.target="_blank",e1.rel="noreferrer",e1.textContent="Open-Meteo",V1.replaceChildren(e1," · 校园网格 "+j.time.replace("T"," ")+" · "+j.label+" · "+j.temperature+" °C"+(e?" · "+e:""))}async function _8(){if(!z||!U()||document.hidden||a||Date.now()<w)return;a=!0;let e=++q;R8(j?"更新中":"正在读取校园网格天气…");try{let V1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),$2=await fetch("https://api.open-meteo.com/v1/forecast?"+V1,{signal:AbortSignal.timeout(9000)});if(!$2.ok)throw Error("weather");let{current:e1}=await $2.json();if(e!==q)return;let t1=t3(e1);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(t1.key!==W||Math.abs(t1.cloud-(L??J3[W].cloud))>0.03))S={from:E1.envWeather.value.clone(),start:performance.now()};j=t1;try{localStorage.setItem(u,JSON.stringify(e1))}catch{}w=Date.now()+900000,R8(),c2()}catch{if(e!==q)return;w=Date.now()+120000,R8(j?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(e===q)a=!1}}H("env-grid").onclick=()=>{G8(),z=!0,w=0,_8(),c2(),N()};let H8=H("env-button"),i2=H("env-panel");function E8(e){z3(i2,H8,e)}H8.onclick=()=>E8(H8.getAttribute("aria-expanded")!=="true"),H8.addEventListener("keydown",(e)=>{if(e.key==="Escape")E8(!1)}),H("view").parentElement.addEventListener("pointerdown",(e)=>{if(!i2.hidden&&!i2.contains(e.target)&&!H8.contains(e.target)&&!(j3()&&e.target.closest("#orbit-canvas,#pins"))&&!e.target.closest(".zoom,.orientation"))E8(!1)}),i2.addEventListener("keydown",(e)=>{if(e.key==="Escape")E8(!1),H8.focus()});let q8=()=>{if(!U()||document.hidden)return;if(_8(),!D)return;let e=O3();if(e.date!==K||e.minutes!==V)({date:K,minutes:V}=e),c2()};return setInterval(q8,1e4),document.addEventListener("visibilitychange",q8),c2(),{renderShadow:k8,suspend(){G.suspend(),clearTimeout(I),S=null},resume(){G.resume()},invalidate(){T=!0,B1=-1,c2()},recast(){l=!0,B1=-1,c2()},motion(e){p1=e},focus(e,V1){if(!x.equals(V1.matrixWorld)||V1.zoom!==y)x.copy(V1.matrixWorld),y=V1.zoom,d=performance.now();if(c1.dataset.tone==="sky"&&K1.apparent<16&&K1.apparent>-9){let o=Math.atan2(V1.position.x-e.x,V1.position.z-e.z),C1=Math.cos(o)*E1.envSun.value.x-Math.sin(o)*E1.envSun.value.z,O1=Math.round(50+C1*64);if(O1!==t)t=O1,c1.style.setProperty("--sun-side",O1+"%")}let $2=(V1.right-V1.left)/V1.zoom,e1=(V1.top-V1.bottom)/V1.zoom;if(E1.envSpan.value=e1,p.length=0,V1.matrixWorld.extractBasis(R2,M8,Q2),Q2.negate(),Q2.y<-0.05)for(let o of[V1.left,V1.right])for(let C1 of[V1.top,V1.bottom])for(let O1 of[-4,30]){let x1=j2.copy(V1.position).addScaledVector(R2,o/V1.zoom).addScaledVector(M8,C1/V1.zoom);p.push(x1.clone().addScaledVector(Q2,(e.y+O1-x1.y)/Q2.y))}let t1=1/Math.max(0.33,(V1.position.y-e.y)/V1.position.distanceTo(e)),M2=Math.max($2,e1*t1)+Math.min(1100,150/Math.max(0.07,E1.envSun.value.y)),G2=[320,640,1280,2560].find((o)=>o>=M2),q2=Math.min(1,Math.max(0,Math.log(M2/400)/Math.log(3.2)));Y2=1-q2*q2*(3-2*q2);let u2=G2?Math.round(e.x/(G2*0.75))*G2*0.75:0,N8=G2?Math.round(e.z/(G2*0.75))*G2*0.75:0,A=[G2,u2,N8].join("/");if(A!==$1){if($1=A,T=!0,i=!1,g1.length=0,b1=G2||0,G2)for(let o of[-G2,G2])for(let C1 of[-G2,G2])for(let O1 of[-20,150])g1.push(new w1.Vector3(u2+o,O1,N8+C1))}E1.envFocus.value.copy(e),E1.envEye.value.copy(R6.subVectors(e,V1.position).normalize());let g=39.992-e.z/111034.48,m=116.304+e.x/85403.82;if(Math.max(Math.abs(g-J1),Math.abs(m-Z1))>=0.0001)J1=g,Z1=m,c2(),clearTimeout(U1),U1=setTimeout(()=>{if(F&&K1.apparent>0&&z1.angleTo(E1.envSun.value)>0.0004)T=!0,Q()},180)},physical(e){F=e,E1.envPhysical.value=Number(e),T=!0,c2()},write(e){if(!D)e.set("date",K),e.set("time",Z3(V));if(!z)e.set("weather",W);if(!z&&L!==null)e.set("cloud",L)},restore(e){let V1=z;G8();let $2=Number(e.get("cloud"));if(e.has("cloud")&&Number.isFinite($2)&&$2>=0&&$2<=1)L=$2;let e1=Y5(e.get("time")),t1=K5(e.get("date"))?e.get("date"):null;if(D=e1===null&&!t1,{date:K,minutes:V}=O3(),t1)K=t1;if(e1!==null)V=e1;if(z=!Object.hasOwn(J3,e.get("weather")),W=z?j?.key||"clear":e.get("weather"),z){if(L=j?.cloud??null,!V1)w=0;R8(j?"":Date.now()<w?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),_8()}c2()}}}import*as a1 from"three";import*as e3 from"three";var N5=new Map;function k3($){let Z=N5.get($);if(!Z||Z.retryAt&&Date.now()>=Z.retryAt)Z={retryAt:0},Z.promise=e2("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((Y)=>{return Y.anisotropy=8,Y}).catch((Y)=>{throw Z.retryAt=Date.now()+30000,Y}),N5.set($,Z);return Z.promise}var $0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function V5(){E1.envTier.value=O2().surfaceDetail?G3.indexOf(n2.tier):0}V5();$8(V5);function W5($=O2()){let Z=$.textureSize>=1024;return{albedo:Z?"materials-1k":"materials-preview",normal:Z?"materials-normal-1k":null}}var S6=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],j6=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],M5={materialInfo:{value:S6.map(($)=>new e3.Vector4(...$))},materialMean:{value:j6.map(($)=>new e3.Vector4(...$))}},G5=`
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
`;import*as d1 from"three";async function J0($="art/3d/"){let Z=(k,I1)=>y2($+k,{read:I1,fetcher:X8}),Y=new d1.TextureLoader,M=["geography","sinolc"].map((k)=>V3($+k+"-first.webp")||$+k+".webp"),_=(k)=>F8((I1)=>e2(k,I1?{cache:"reload"}:void 0)),Q=$==="art/tsinghua/",[N,H,U,G,P,K,V,W]=await Promise.all([Z("geography.json","json"),y2(s3($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:X8}),...M.map(_),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((k)=>_($+k)),Q?_($+"ground-extent.png"):null]),D=new d1.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(D.needsUpdate=!0,W)W.format=d1.RedFormat,W.flipY=!1,W.generateMipmaps=!1,W.minFilter=d1.LinearFilter,W.magFilter=d1.LinearFilter,W.needsUpdate=!0;let F=()=>{},T=new Set;function S(k,I1,F1=!1){if(T.has(k))return;T.add(k),Y.load($+I1,(q1)=>{if(q1.flipY=!1,q1.generateMipmaps=!1,q1.minFilter=d1.NearestFilter,q1.magFilter=d1.NearestFilter,F1)q1.format=d1.RedFormat;q1.needsUpdate=!0,E[k].value=q1,F()},void 0,()=>T.delete(k))}let I=new Int16Array(H);if(I.length!==N.cols*N.rows)throw Error("Terrain dimensions");for(let k=1;k<N.cols;k++)I[k]+=I[k-1];for(let k=1,I1=N.cols;k<N.rows;k++)for(let F1=0;F1<N.cols;F1++,I1++)I[I1]+=I[I1-N.cols]+(F1?I[I1-1]-I[I1-N.cols-1]:0);let[L,q,z,w]=N.bounds,j=N.step;function a(k,I1){let F1=d1.MathUtils.clamp((k-L)/j,0,N.cols-1.00001),q1=d1.MathUtils.clamp((I1-q)/j,0,N.rows-1.00001),m1=Math.floor(F1),c1=Math.floor(q1),t=c1*N.cols+m1,j1=F1-m1,g1=q1-c1;if(j1+g1<=1)return(I[t]+(I[t+1]-I[t])*j1+(I[t+N.cols]-I[t])*g1)/100;let b1=t+N.cols+1;return(I[b1]+(I[b1-1]-I[b1])*(1-j1)+(I[b1-N.cols]-I[b1])*(1-g1))/100}let u=new Float32Array(I.length*3);for(let k=0;k<N.rows;k++)for(let I1=0;I1<N.cols;I1++){let F1=k*N.cols+I1;u[3*F1]=L+j*I1,u[3*F1+1]=I[F1]/100,u[3*F1+2]=q+j*k}let J1=new d1.BufferAttribute(u,3),Z1=new Int16Array(I.length*3);for(let k=0;k<N.rows;k++)for(let I1=0;I1<N.cols;I1++){let F1=k*N.cols+I1,q1=I1>0?F1-1:F1,m1=I1<N.cols-1?F1+1:F1,c1=k>0?F1-N.cols:F1,t=k<N.rows-1?F1+N.cols:F1,j1=(I[q1]-I[m1])/(100*j*(m1-q1||1)),g1=(I[c1]-I[t])/(100*j*((t-c1)/N.cols||1)),b1=Math.hypot(j1,1,g1);Z1[3*F1]=Math.round(j1/b1*32767),Z1[3*F1+1]=Math.round(32767/b1),Z1[3*F1+2]=Math.round(g1/b1*32767)}let h=new d1.BufferAttribute(Z1,3,!0);for(let k of[G,P,K,V])k.format=d1.RedFormat;for(let k of[U,G,P,K,V])k.flipY=!1,k.generateMipmaps=!1,k.minFilter=d1.NearestFilter,k.magFilter=d1.NearestFilter,k.needsUpdate=!0;if(M.some((k)=>k.includes("-first.webp")))$3.then(()=>Promise.all(["geography","sinolc"].map((k)=>_($+k+".webp")))).then(([k,I1])=>{I1.format=d1.RedFormat;for(let F1 of[k,I1])F1.flipY=!1,F1.generateMipmaps=!1,F1.minFilter=d1.NearestFilter,F1.magFilter=d1.NearestFilter,F1.needsUpdate=!0;E.cover.value.dispose(),E.sino.value.dispose(),E.cover.value=k,E.sino.value=I1,F()},(k)=>console.warn("Full class rasters",$,k));let n=!1,K1=!1,E={...E1,lawnField:{value:D},lawnReady:{value:0},sportCover:{value:V},sportGrain:{value:D},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:D},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new d1.Vector3(1,1,1))},sceneClass:{value:K},sino:{value:G},evidence:{value:P},compareWater:{value:!1},satellite:{value:D},baseline:{value:0},outlines:{value:!0},cover:{value:U},chm:{value:D},bounds:{value:new d1.Vector4(L,q,z-L,w-q)},base:{value:N.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:W||D}},B1=$==="art/tsinghua/"?{REGIONAL:1}:{},Y1=new d1.ShaderMaterial({uniforms:E,defines:B1,vertexShader:`
    uniform vec4 bounds;varying vec3 ground,smoothNormal;varying vec2 mapUV;
    void main(){ground=position;smoothNormal=normal;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${t2}
    uniform float sportReady,lawnReady;uniform sampler2D sportCover,sportGrain,lawnField;uniform vec4 bounds;uniform sampler2D cover,chm,satellite,sino,evidence,sceneClass,groundExtent;uniform bool compareWater;uniform float base,interval;uniform int baseline;uniform bool outlines;
    uniform float envIce;uniform bool roads,water,green,canopyHeights,contours,waterMask;
    varying vec3 ground,smoothNormal;varying vec2 mapUV;
    uniform bool districtView;uniform int activeZone;uniform vec3 zoneColors[12];uniform sampler2D districtTex;
    float noise(vec2 xy){vec3 q=fract(vec3(xy.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    void main(){
      vec4 layers=floor(texture2D(cover,mapUV)*255.+.5);
      #ifndef SOLID
      #ifdef REGIONAL
      // Tsinghua's grid leaves a hole for 燕园 (zero alpha inside the PKU map extent, 1.5 m cells)
      // and the PKU grid fills it from its own 0.67 m raster: along the boundary the two stair-steps
      // missed each other by up to a cell and the white backdrop showed through as a jagged dotted
      // line (颐和园路, 西门, the south wall). A hole cell beside surveyed cells draws its first
      // surveyed neighbour's classes, pushed ~2 m back in depth so the PKU ground wins wherever both
      // draw: only the crack shows it.
      float fillBias=0.;
      if(layers.a<1.){
        ivec2 coverSize=textureSize(cover,0),cell=ivec2(mapUV*vec2(coverSize));
        vec4 fill=vec4(0.);
        for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
          vec4 k=floor(texelFetch(cover,clamp(cell+ivec2(i,j),ivec2(0),coverSize-1),0)*255.+.5);
          if(k.a>=1. && fill.a<1.)fill=k;
        }
        if(fill.a<1.)discard;
        layers=fill;fillBias=1.;
      }
      #else
      if(layers.a<1.)discard;
      #endif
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
        // The 1.5 m raster's street edges still ran in 3–5 m bevels and steps (the plaza edge in
        // 燕东园): where the 5 × 5 cells hold a broad street body (> 8 street cells; thin paths keep
        // the 3 × 3 pick above) the edge is the 1/2 iso-line of a Gaussian (σ 1.4 cells) share.
        {
          float gs=0.,gw=0.,count=0.;
          for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){
            float kind=floor(texelFetch(cover,clamp(ivec2(c0)+ivec2(i,j),ivec2(0),size-1),0).r*255.+.5);
            vec2 dv=vec2(float(i),float(j))-t;float w=exp(-dot(dv,dv)/3.92);
            gw+=w;if(kind>0.){gs+=w;count+=1.;}
          }
          if(count>8.)share=gs/gw;
        }
        r=share>.5?(r>0.?r:street):0.;
      }
      #endif
      float lc=floor(texture2D(sino,mapUV).r*255.+.5);
      // The land-cover raster (lawn classes 2–4 against paving) is read nearest: where its lawn
      // cells meet paving the lawn tint ended in rectangular, stair-stepped patches (燕东园's plaza).
      // Close up, take the class by the quadratic B-spline share of lawn cells over 3 × 3 cells
      // (> 1/2 → the nearest lawn cell's class, else the nearest other cell's), as for the cover classes.
      if(envTier>.5 && baseline==0 && !contours && length(fwidth(ground.xz))<.9){
        ivec2 lsize=textureSize(sino,0);
        vec2 lq=mapUV*vec2(lsize)-.5,lc0=floor(lq+.5),lt=lq-lc0;
        #define LCELL(o) floor(texelFetch(sino,clamp(ivec2(lc0)+(o),ivec2(0),lsize-1),0).r*255.+.5)
        #define ISLAWN(v) ((v)>=2. && (v)<=4.)
        ivec2 lside=ivec2(lt.x<0.?-1:1,lt.y<0.?-1:1);
        float v0=LCELL(ivec2(0)),v1=LCELL(ivec2(lside.x,0)),v2=LCELL(ivec2(0,lside.y)),v3=LCELL(lside);
        float n4=(ISLAWN(v0)?1.:0.)+(ISLAWN(v1)?1.:0.)+(ISLAWN(v2)?1.:0.)+(ISLAWN(v3)?1.:0.);
        if(n4>0. && n4<4.){
          vec3 lwx=vec3(.5*(.5-lt.x)*(.5-lt.x),.75-lt.x*lt.x,.5*(.5+lt.x)*(.5+lt.x)),
               lwy=vec3(.5*(.5-lt.y)*(.5-lt.y),.75-lt.y*lt.y,.5*(.5+lt.y)*(.5+lt.y));
          float lshare=0.,dLawn=9.,dOther=9.,cLawn=lc,cOther=lc;
          for(int j=0;j<3;j++)for(int i=0;i<3;i++){
            ivec2 o=ivec2(i-1,j-1);float v=LCELL(o);vec2 dv=vec2(o)-lt;float d=dot(dv,dv);
            if(ISLAWN(v)){lshare+=lwx[i]*lwy[j];if(d<dLawn){dLawn=d;cLawn=v;}}
            else if(d<dOther){dOther=d;cOther=v;}
          }
          lc=lshare>.5?cLawn:cOther;
        }
        #undef LCELL
        #undef ISLAWN
      }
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
          // A track's outer edge is a long curve: the B-spline 1/2 iso-line of its 2 m cells still
          // waved in 2 m scallops. Where only track and unpainted cells meet, the edge is the 1/2
          // iso-line of a Gaussian (σ 1.4 cells) share over the 5 × 5 cells, as for broad streets.
          // Edges against pitches and courts keep the B-spline pick (square corners).
          if(mixed){
            bool track=false,bare=false,painted=false;float dTrack=9.;int tc=1;
            for(int j=0;j<3;j++)for(int i=0;i<3;i++){
              int v=int(cls[j*3+i]);vec2 dv=vec2(float(i-1),float(j-1))-t;float d=dot(dv,dv);
              if(v==1 || v==2){track=true;if(d<dTrack){dTrack=d;tc=v;}}
              else if(v==0)bare=true;else painted=true;
            }
            if(track && bare && !painted){
              float gs=0.,gw=0.;
              for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){
                int v=int(floor(texelFetch(sportCover,clamp(ivec2(c0)+ivec2(i,j),ivec2(0),size-1),0).r*255.+.5));
                vec2 dv=vec2(float(i),float(j))-t;float w=exp(-dot(dv,dv)/3.92);
                gw+=w;if(v==1 || v==2)gs+=w;
              }
              sport=gs>.5*gw?tc:0;
            }
          }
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
        // The track land-cover class (g 5) past the painted track's smooth edge is its 1.5 m cell
        // fringe: drawn as its own flat red it ringed tracks with saturated stair-steps.
        naturalPitch=sport==0 && (g==4. || g==5. || g==6.);
        if(sport==0 && g==5.)tint=vec3(.46,.58,.41);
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
        #ifndef REGIONAL
        // PKU's cover alpha is binary and its grid only draws where it is set (the discard above),
        // so every drawn texel is surveyed ground. Read bilinearly, the outermost half texel came out
        // as partial survey and took the pale city ink: a thin white seam along the boundary with
        // the Tsinghua grid's ground (颐和园路, 西门, the south wall).
        survey=1.;
        #endif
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
      // Water known only from the evidence raster (hydro 4, no mapped water) is drawn on campus
      // ground only: off it, dark roofs and shadows the classifier took for water stood as flat
      // blue-grey blocks on the pale city plane (west of 颐和园路).
      bool openWater=water && r!=5. && (w>0. || (hydro==4. && r==0. && detail>0.));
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
      #if defined(REGIONAL) && !defined(SOLID)
      gl_FragDepth=gl_FragCoord.z+fillBias*2e-4;
      #endif
    }`}),N1=new d1.Group,Q1=72,P1=[],_1=new Uint32Array((N.cols-1)*(N.rows-1)*6),T1=0,R1=new d1.BufferAttribute(_1,1);for(let k=0;k<N.rows-1;k+=Q1)for(let I1=0;I1<N.cols-1;I1+=Q1){let F1=Math.min(I1+Q1,N.cols-1),q1=Math.min(k+Q1,N.rows-1),m1=T1,c1=1/0,t=-1/0;for(let b1=k;b1<=q1;b1++)for(let Y2=I1;Y2<=F1;Y2++){let i=b1*N.cols+Y2;if(c1=Math.min(c1,I[i]),t=Math.max(t,I[i]),b1===q1||Y2===F1)continue;_1[T1++]=i,_1[T1++]=i+N.cols,_1[T1++]=i+1,_1[T1++]=i+N.cols,_1[T1++]=i+N.cols+1,_1[T1++]=i+1}let j1=new d1.BufferGeometry;j1.setAttribute("position",J1),j1.setAttribute("normal",h),j1.setIndex(R1),j1.setDrawRange(m1,T1-m1),j1.boundingBox=new d1.Box3(new d1.Vector3(L+I1*j,c1/100,q+k*j),new d1.Vector3(L+F1*j,t/100,q+q1*j)),j1.boundingSphere=j1.boundingBox.getBoundingSphere(new d1.Sphere);let g1=new d1.Mesh(j1,Y1);P1.push(g1),N1.add(g1)}let h1=new d1.ShaderMaterial({uniforms:E,defines:{...B1,SOLID:1},vertexShader:Y1.vertexShader,fragmentShader:Y1.fragmentShader}),J2=[];for(let k=0;k<N.rows-1;k+=Q1)for(let I1=0;I1<N.cols-1;I1+=Q1)J2.push([I1,k,Math.min(I1+Q1,N.cols-1),Math.min(k+Q1,N.rows-1)]);f8.then(()=>z6(U.image)).then((k)=>{if(!k)return;let I1=J2.map(([q1,m1,c1,t])=>{let j1=Math.max(0,Math.floor(q1/(N.cols-1)*k.width)-1),g1=Math.min(k.width-1,Math.ceil(c1/(N.cols-1)*k.width)+1),b1=Math.max(0,Math.floor(m1/(N.rows-1)*k.height)-1),Y2=Math.min(k.height-1,Math.ceil(t/(N.rows-1)*k.height)+1);for(let i=b1>>4;i<=Y2>>4;i++)for(let $1=j1>>4;$1<=g1>>4;$1++)if(!k.full[i*k.cols+$1])return!1;return!0});if(!I1.some(Boolean))return;let F1=new d1.Mesh(new d1.BufferGeometry,h1);F1.geometry.setAttribute("position",new d1.Float32BufferAttribute(new Float32Array(9),3)),F1.geometry.setAttribute("normal",new d1.Float32BufferAttribute(new Float32Array(9),3)),F1.frustumCulled=!1,m8(F1,()=>{F1.geometry.dispose(),P1.forEach((q1,m1)=>{if(I1[m1])q1.material=h1}),F()})}).catch((k)=>console.warn("Ground coverage",k));let o1=new d1.BufferGeometry;o1.setAttribute("position",J1),o1.setAttribute("normal",h),o1.setIndex(R1),o1.boundingBox=P1.reduce((k,I1)=>k.union(I1.geometry.boundingBox),new d1.Box3),o1.boundingSphere=o1.boundingBox.getBoundingSphere(new d1.Sphere);let K2=new d1.Mesh(o1,Y1);K2.visible=!1,N1.add(K2);let S1=new Map;function G1(k){if(S1.has(k))return S1.get(k);let I1=Math.ceil((N.cols-1)/k),F1=Math.ceil((N.rows-1)/k),q1=new Uint32Array(I1*F1*6),m1=0;for(let t=0;t<N.rows-1;t+=k)for(let j1=0;j1<N.cols-1;j1+=k){let g1=Math.min(j1+k,N.cols-1),b1=Math.min(t+k,N.rows-1),Y2=t*N.cols+j1,i=t*N.cols+g1,$1=b1*N.cols+j1,U1=b1*N.cols+g1;q1[m1++]=Y2,q1[m1++]=$1,q1[m1++]=i,q1[m1++]=$1,q1[m1++]=U1,q1[m1++]=i}let c1=new d1.BufferAttribute(q1.subarray(0,m1),1);return S1.set(k,c1),c1}return{mesh:N1,height:a,info:N,thematic:E,merge(k,I1=1){let F1=I1===!0?2:I1||1,q1=F1>1?G1(F1):R1;if(o1.index!==q1)o1.setIndex(q1);if(K2.visible===k)return;K2.visible=k;for(let m1 of P1)m1.visible=!k},detail(k,I1,F1){if(k<0.6&&!K1)K1=!0,F8(()=>e2($+"lawn-field.webp",{priority:"low"})).then((q1)=>{q1.format=d1.RedFormat,q1.generateMipmaps=!1,q1.minFilter=d1.LinearFilter,q1.magFilter=d1.LinearFilter,q1.needsUpdate=!0,E.lawnField.value=q1,E.lawnReady.value=1,F()}).catch(()=>{K1=!1});if(k>=0.16||E.sportReady.value||n)return;if(!N.sportsBounds?.some(([q1,m1,c1,t])=>I1.x+F1>=q1&&I1.x-F1<=c1&&I1.z+F1>=m1&&I1.z-F1<=t))return;n=!0,k3("athletics-grain").then((q1)=>{E.sportGrain.value=q1,E.sportReady.value=1,F()}).catch(()=>{}).finally(()=>{n=!1})},onChange(k){F=k},set(k,I1){if(k==="baseline"&&I1===1)S("satellite","sentinel-rgb.webp");if(k==="canopyHeights"&&I1)S("chm","canopy.png",!0);if((k==="contours"||k==="districtView")&&I1)S("districtTex","districts.png");E[k].value=I1}}}async function z6($){let Z=$?.width,Y=$?.height;if(!Z||!Y||typeof OffscreenCanvas!=="function")return null;let M=Math.ceil(Z/16),_=Math.ceil(Y/16),Q=new Uint8Array(M*_).fill(1),N=128,H=new OffscreenCanvas(Z,N),U=H.getContext("2d",{willReadFrequently:!0});if(!U)return null;for(let G=0;G<Y;G+=N){let P=Math.min(N,Y-G);U.clearRect(0,0,Z,N),U.drawImage($,0,G,Z,P,0,0,Z,P);let K=U.getImageData(0,0,Z,P).data;for(let V=0;V<P;V++){let W=(G+V>>4)*M,D=V*Z*4;for(let F=0;F<Z;F++)if(K[D+F*4+3]<1)Q[W+(F>>4)]=0}await new Promise((V)=>setTimeout(V,0))}return{width:Z,height:Y,cols:M,full:Q}}import*as C2 from"three";function U5($,Z){let{band:Y,stroke:M,crossing:_,polygon:Q,guideArrow:N}=Z;for(let H of $){let T=function(I,L,q){if(!F.has(I))F.set(I,{type:L,points:[]});F.get(I).points.push(q)},S=function(I=new Set){for(let[L,q]of F)if(!I.has(L)){if(q.points.length>=2)M(q.type,q.points);F.delete(L)}},U=H.sections,G=H.axis==="x",P=H.name==="成府路",K=(I,L)=>G?[I,L]:[L,I],V=(I)=>H.openings.some(([L,q])=>I>=L&&I<=q),W=(I,L,q)=>{let[z,w,j,a,u]=I;return K(z,L<0?w+(j-w)*q:a+(u-a)*q)};for(let I of H.links){let L=I.kind==="footway",q=I.kind==="cycleway";Z.link(I.points,L?2.2:q?3.3:I.kind==="service"?4.2:6,L?"#b9b2a2":q?"#93958d":"#777a76",L?2:1)}let D=(I,L)=>H.shoulderOpenings[I].some(([q,z])=>L>=q&&L<=z),F=new Map;for(let I=0;I<U.length;I++){let u=function(J1,Z1,h){a.add(J1),T(J1,Z1,h)},[L,q,z,w,j]=U[I];if(I){let[J1,Z1,h,n,K1]=U[I-1],E=(L+J1)/2,B1=(Y1,N1,Q1,P1,_1,T1,R1)=>Y(K(J1,Y1),K(J1,N1),K(L,Q1),K(L,P1),_1,T1,R1);B1(Z1,K1,j,q,"#757775",0.09,1);{if(!V(E)&&(n-h>0.45||w-z>0.45))B1(h,n,w,z,P?"#b5b2a5":"#9caa82",0.115,P?2:1);if(!G&&!D(1,E)){let Y1=(N1)=>N1<135?1.15+0.8*Math.max(0,(N1+460)/595):2.1;B1(K1,K1+Y1(J1),j+Y1(L),j,"#b8ad9c",0.074,2)}else if(P)for(let Y1 of[-1,1]){if(D(Y1<0?0:1,E))continue;let N1=Y1<0?Z1:K1,Q1=Y1<0?q:j;B1(N1,N1+Y1*1.5,Q1+Y1*1.5,Q1,"#a4a58a",0.092,1),B1(N1+Y1*1.5,N1+Y1*4.7,Q1+Y1*4.7,Q1+Y1*1.5,"#999a93",0.087,1)}}}if(V(L)){S();continue}let a=new Set;if(w-z<0.45)u("center","opposing",K(L,(w+z)/2));for(let J1 of[-1,1]){let Z1=J1<0?q:j;if(!D(J1<0?0:1,L))u("edge"+J1,"edge",K(L,Z1-J1*0.28));if(H.dividedRuns.some(([n,K1,E])=>n===J1&&L>=K1&&L<=E)){let n=H.dividedLanes;for(let K1=1;K1<n;K1++)u(J1+"lane"+K1,"lane",W(U[I],J1,K1/n))}else if(G)u("cycle"+J1,"edge",K(L,Z1-J1*2.65));if(I%22===12){let n=(G?1:-1)*J1;N(W(U[I],J1,0.5),G?[n,0]:[0,n])}}S(a)}S();for(let I of H.crossingStations){let L=U.findIndex((u)=>u[0]>=I);if(L<=0)continue;let q=U[L-1],z=U[L],w=(I-q[0])/(z[0]-q[0]),j=(u)=>q[u]+w*(z[u]-q[u]),a=j(3)-j(2)>1?[[j(1),j(2)],[j(3),j(4)]]:[[j(1),j(4)]];for(let[u,J1]of a)_([K(I,u+0.25),K(I,J1-0.25)],4);for(let u of[-1,1]){let J1=(G?1:-1)*u,Z1=I-J1*4.1,h=u<0?j(1):j(3),n=u<0?j(2):j(4);M("stop",[K(Z1,h+0.25),K(Z1,n-0.25)])}}if(!G){let I=U.find((j)=>j[0]>=144),L=U.find((j)=>j[0]>=168),q=(I[2]+I[3])/2,z=(L[2]+L[3])/2,w=(j)=>K(I[0]+(L[0]-I[0])*j,q+(z-q)*j);for(let j=1;j<11;j++){let a=j/11,[u,J1]=w(a),Z1=a*1.75;Q([[u-Z1,J1+0.85],[u+Z1,J1-0.85],[u+Z1,J1-0.55],[u-Z1,J1+1.15]],"#e2decd",0.158)}}}}function D5($,Z){let{stroke:Y,polygon:M,profile:_,atDistance:Q,flat:N,quad:H,beam:U}=Z;for(let G of $.edges)Y("seam",G);for(let G of $.observedEdges)Y("curbJoint",G);for(let G of $.parking)M(G.ring,"#96948b",0.074);for(let G of $.bikes)M(G.ring,"#b2aa9b",0.074);for(let G of $.parking)for(let P of G.rows)Y("parking",P);for(let G of $.bikes)for(let[P,K]of G.rows){let V=N(...P,0.73),W=N(...K,0.73);U(N(...P,0.07),V,0.052,"#827e72"),U(V,W,0.052,"#a29e92"),U(W,N(...K,0.07),0.052,"#827e72")}for(let G of $.stairs){let P=_(G.points,1.25),K=P.at(-1).d,V=G.count||Math.max(2,Math.round(K/0.43)),W=(T,S)=>[-1,1].map((I)=>N(T.x+I*T.nx*G.width/2,T.z+I*T.nz*G.width/2,S)),D=W(P[0],0.085),F;for(let T=1;T<=V;T++){let S=W(Q(P,T*K/V),0.085),I=Math.max(...[...D,...S].map((q)=>q[1])),L=([q,,z],w)=>[q,w,z];if(H(L(D[0],I),L(D[1],I),L(S[1],I),L(S[0],I),T%2?"#b1aa97":"#b9b19e"),F!==void 0)H(L(D[0],F),L(D[1],F),L(D[1],I),L(D[0],I),"#948d7c");F=I,D=S}}for(let G of $.fixtures){let[P,K]=G.p;if(G.type==="bollard"){U(N(P,K,0.04),N(P,K,0.85),0.18,"#787971");continue}let[V,W]=G.dir,D=(F,T,S)=>N(P+F*V-T*W,K+F*W+T*V,S);if(U(D(-1.4,0,0),D(-1.4,0,2.4),0.08,"#827f73"),U(D(-1.4,0,1.8),D(-1.4,0,2.35),0.34,"#78968c"),G.bench)U(D(-0.8,0,0.48),D(0.8,0,0.48),0.31,"#928978");if(G.shelter){for(let F of[-1.6,1.6])U(D(F,0.5,0),D(F,0.5,2.35),0.09,"#83887f");H(D(-2,-0.8,2.38),D(2,-0.8,2.38),D(2,0.8,2.48),D(-2,0.8,2.48),"#9caca6")}}}var w3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function I5($,Z,Y=w3.crosswalk.depth,M){let{bar:_,gap:Q}=w3.crosswalk,N=$.at(-1).d,H=Math.floor((N+Q)/(_+Q)),U=(N-(H-1)*(_+Q))/2,G=[];for(let P=0;P<H;P++){let K=Z($,U+P*(_+Q)),[V,W]=M||[K.nx,K.nz],D=Y/(2*Math.hypot(V,W));G.push([[-1,1].map((F)=>[K.x+F*V*D,K.z+F*W*D]),_])}return G}var k6={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function Z0({center:$,direction:Z,length:Y,movement:M}){let _=Math.hypot(...Z),Q=Z[0]/_,N=Z[1]/_;return k6[M].map(([H,U])=>[$[0]+Y*(U*Q+H*N),$[1]+Y*(U*N-H*Q)])}var a8="#eee9d9",g3="#c7c6b6",X0=new Map;function C8($){if(!X0.has($))X0.set($,[1,3,5].map((Z)=>parseInt($.slice(Z,Z+2),16)/255));return X0.get($)}var A5="#6b6d6a",w6="#999791";async function L5(){let $=V3("art/environment/city-first.webp"),[Z,Y,M]=await Promise.all([y2("art/3d/surfaces.json",{fetcher:X8}),y2("data/zhongguancun-avenue.json",{fetcher:X8}),F8((N)=>e2($||"art/environment/city-preview.webp?v=16200",N?{cache:"reload"}:void 0))]);M.anisotropy=4,E1.envCityMap.value=M,M.userData.standIn=Boolean($);let _=(N)=>y2(N,{read:"blob"}).then((H)=>new Response(H.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),Q=f8.then(()=>Promise.all([_("art/3d/paving.bin.gz"),_("art/3d/bridge-decks.bin.gz")])).then(([N,H])=>({packed:N,deckBuffer:H}));return{data:Z,avenue:Y,context:M,heavy:Q}}function _5($,Z,Y,M,{data:_,avenue:Q,context:N,heavy:H},U){let G=N,{height:P}=Z,K=new C2.Group,V=new C2.Group,W=new C2.Group,D=new Map;$.add(K,V),W.visible=!1,K.add(W);let[F,T,S,I]=n8,L=new C2.PlaneGeometry(S-F,I-T,180,150);L.rotateX(-Math.PI/2),L.translate((S+F)/2,0,(T+I)/2);let q=L.attributes.position;for(let E=0;E<q.count;E++)q.setY(E,M(q.getX(E),q.getZ(E))-0.7);let z=new C2.ShaderMaterial({uniforms:Z.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${t2}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),w=new C2.Mesh(L,z);w.renderOrder=e0,$.add(w);let j=!1,a=0;if(G.userData.standIn)$3.then(()=>F8(()=>e2("art/environment/city-preview.webp?v=16200"))).then((E)=>{if(E.anisotropy=4,E1.envCityMap.value===G)E1.envCityMap.value=E,Y();G.dispose(),G=E},(E)=>console.warn("City map",E));function u(E){let B1=O2().textureSize>=1024?6:3;if(j||E>B1||Date.now()<a)return;j=!0,W3.then(()=>e2("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((Y1)=>{Y1.anisotropy=4,E1.envCityMap.value=Y1,G.dispose(),Y()},()=>{j=!1,a=Date.now()+30000})}let J1=[],Z1=!1,n={data:_,roads:K,sports:V,outer:w,guide:W,detail:u,setWide:(E)=>{Z1=E;for(let B1 of J1)B1.setWide(E)}};Promise.all([H,r8()]).then(([E])=>K1(E)).catch((E)=>console.error("Campus surfaces",E));function K1({packed:E,deckBuffer:B1}){function Y1(C,b,v,J,B,O=0){let p=C.id+":"+Math.floor(b[0]/175)+","+Math.floor(b[2]/175),f=D.get(p);if(!f)f={group:C,p:[],c:[],k:[]},D.set(p,f);f.p.push(...b,...v,...J),f.c.push(...B,...B,...B),f.k.push(O,O,O)}function N1(C,b,v){return[C,P(C,b)+v,b]}function Q1(C,b,v,J,B,O,p=0){Y1(C,b,v,J,O,p),Y1(C,b,J,B,O,p)}let P1={groundExtent:U?.groundExtent??{value:null},extentBounds:U?.bounds??{value:new C2.Vector4(0,0,1,1)}},_1=new C2.ShaderMaterial({side:C2.DoubleSide,uniforms:{...Z.thematic,...P1},defines:U?.groundExtent?{GROUND_EXTENT:1}:{},vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    void main(){p=position;ink=tint;k=surface;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
    ${t2}
    varying vec3 ink,p;varying float k;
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
    }`});function T1(C,b=2.4){let v=[],J=0;for(let B=1;B<C.length;B++){let[O,p]=C[B-1],[f,x]=C[B],d=f-O,y=x-p,H1=Math.hypot(d,y);if(H1<0.003)continue;let X1=Math.ceil(H1/b);for(let s=0;s<X1;s++)v.push([O+d*s/X1,p+y*s/X1,J+H1*s/X1]);J+=H1}if(J)v.push([...C.at(-1),J]);return v.map(([B,O,p],f)=>{let x=v[Math.max(0,f-1)],d=v[Math.min(v.length-1,f+1)],y=d[0]-x[0],H1=d[1]-x[1],X1=Math.hypot(y,H1)||1;return{x:B,z:O,d:p,nx:-H1/X1,nz:y/X1}})}function R1(C,b,v){let J=C.x+b*C.nx,B=C.z+b*C.nz;return[J,v===null?P(J,B):v,B]}function h1(C,b,v){let J={};for(let B of["x","z","nx","nz","d"])J[B]=C[B]+(b[B]-C[B])*v;return J}function J2(C,b,v,J,B,O,p=0,f=null){let x=C8(B);for(let d=1;d<b.length;d++){let y=b[d-1],H1=b[d];if(H1.d<=y.d)continue;for(let X1=y.d;X1<H1.d-0.00001;){let s=f?f[0]+f[1]:1,l=X1-Math.floor((X1+0.0000001)/s)*s,p1=!f||l<f[0]-0.0000001,n1=f?Math.min(H1.d,X1-l+(p1?f[0]:s)):H1.d;if(p1){let s1=h1(y,H1,(X1-y.d)/(H1.d-y.d)),I2=h1(y,H1,(n1-y.d)/(H1.d-y.d)),L1=[[s1,-1],[s1,1],[I2,1],[I2,-1]].map(([A1,W2])=>{let L2=R1(A1,v+W2*J/2,null);return L2[1]+=O,L2});Q1(C,...L1,x,p)}X1=n1}}}function o1(C,b,v,J,B){let O=new C2.Vector3(...b),p=new C2.Vector3(...v),f=p.clone().sub(O).normalize(),x=new C2.Vector3().crossVectors(f,Math.abs(f.y)>0.9?new C2.Vector3(1,0,0):new C2.Vector3(0,1,0)).normalize().multiplyScalar(J/2),d=new C2.Vector3().crossVectors(f,x).normalize().multiplyScalar(J/2),y=(l)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([p1,n1])=>l.clone().addScaledVector(x,p1).addScaledVector(d,n1).toArray()),H1=y(O),X1=y(p),s=C8(B);for(let l=0;l<4;l++)Q1(C,H1[l],H1[(l+1)%4],X1[(l+1)%4],X1[l],s);Q1(C,...X1,s)}let K2=new DataView(E);for(let C=0;C<K2.byteLength;C+=14){let b=K2.getUint16(C+12,!0),v=[0,4,8].map((J)=>N1(K2.getInt16(C+J,!0)/16,K2.getInt16(C+J+2,!0)/16,0.032));Y1(K,...v,C8(b===1?A5:b===4?"#a09b90":w6),b)}let S1=new DataView(B1);for(let C=0;C<S1.byteLength;C+=40){if(S1.getUint8(C+39))continue;let b=[0,12,24].map((v)=>[0,4,8].map((J)=>S1.getFloat32(C+v+J,!0)));Y1(K,...b,[36,37,38].map((v)=>S1.getUint8(C+v)/255))}function G1(C,b){let v=1;while(v<C.length-1&&C[v].d<b)v++;let J=C[v-1],B=C[v];return h1(J,B,C2.MathUtils.clamp((b-J.d)/(B.d-J.d),0,1))}function k(C,b,v=0){let J=w3[C];J2(K,b,v,J.width,J.color||a8,J.lift??0.158,0,J.pattern)}function I1(C,b,v){for(let[J,B]of I5(T1(C,1),G1,b,v))J2(K,T1(J,1),0,B,"#dedbcc",0.162)}function F1(C,b,v){let J=C2.ShapeUtils.triangulateShape(C.map(([B,O])=>new C2.Vector2(B,O)),[]);for(let B of J)Y1(K,...B.map((O)=>N1(...C[O],v)),C8(b))}let q1=Q.sections,m1=(C)=>Q.openings.some(([b,v])=>C>=b&&C<=v);function c1(C,b,v){return N1(C,b,v)}function t(C,b){if(b<q1[0][0]||b>q1.at(-1)[0])return!1;let v=Math.min(q1.length-1,Math.round((b-q1[0][0])/2));return C>=q1[v][1]-0.45&&C<=q1[v][3]+0.45}function j1(C,b){let v=C.findIndex((p)=>p[0]>=b);if(v<=0)return v===0?C[0]:C.at(-1);let J=C[v-1],B=C[v],O=(b-J[0])/(B[0]-J[0]);return J.map((p,f)=>p+(B[f]-p)*O)}let g1=Q.junction.verges;for(let C=1;C<q1.length;C++){let[b,v,,J]=q1[C-1],[B,O,,p]=q1[C];if(b<g1[0][0]||B>g1.at(-1)[0]||m1((b+B)/2))continue;let[,f,x]=j1(g1,b),[,d,y]=j1(g1,B);for(let[H1,X1,s,l]of[[f,v,O,d],[J,x,y,p]])Q1(K,N1(H1,b,0.052),N1(X1,b,0.052),N1(s,B,0.052),N1(l,B,0.052),C8("#9a958b"),2)}for(let C of Q.sides){let b=T1(C.points,1.7),v=C.kind==="footway",J=C.kind==="cycleway";J2(K,b,0,v?2.45:J?3.1:4.4,v?"#9c968c":J?"#878883":A5,0.067,v?2:1)}for(let C=1;C<q1.length;C++){let[b,v,J,B]=q1[C-1],[O,p,f,x]=q1[C],d=(y,H1,X1,s,l,p1,n1)=>{let s1=Math.max(1,Math.ceil(Math.max(Math.abs(H1-y),Math.abs(X1-s))/2));for(let I2=0;I2<s1;I2++){let L1=I2/s1,A1=(I2+1)/s1;Q1(K,c1(y+(H1-y)*L1,b,l),c1(y+(H1-y)*A1,b,l),c1(s+(X1-s)*A1,O,l),c1(s+(X1-s)*L1,O,l),C8(p1),n1)}};if(d(v,J,f,p,0.09,"#767875",1),d(J,B,x,f,0.09,"#777975",1),!m1((b+O)/2))d(J-0.22,J+0.22,f+0.22,f-0.22,0.16,"#c2baa1",0),d(v-0.16,v+0.1,p+0.1,p-0.16,0.12,"#a8a596",0),d(B-0.1,B+0.16,x+0.16,x-0.1,0.12,"#a8a596",0);if(C%28===0&&!m1(b))for(let[y,H1]of[[(v+J)/2,1],[(J+B)/2,-1]]){let X1=(l,p1)=>N1(y+p1,b+H1*l,0.18),s=C8("#afd6d9");Q1(W,X1(-1.9,-0.18),X1(-1.9,0.18),X1(0.3,0.18),X1(0.3,-0.18),s),Y1(W,X1(0.3,-0.72),X1(0.3,0.72),X1(2,0),s)}}for(let C of Q.markings)if(C.type==="crosswalk")I1(C.points,C.depth,C.axis);else if(C.type==="arrow")F1(Z0(C),a8,0.16);else k(C.type,T1(C.points,1.4));let b1={profile:T1,atDistance:G1,flat:N1,crossing:I1,polygon:F1,link:(C,b,v,J)=>J2(K,T1(C,1.8),0,b,v,0.068,J),stroke:(C,b)=>k(C,T1(b,1.4)),beam:(C,b,v,J)=>o1(K,C,b,v,J),quad:(C,b,v,J,B)=>Q1(K,C,b,v,J,C8(B)),band:(C,b,v,J,B,O,p)=>{let f=Math.max(1,Math.ceil(Math.max(Math.hypot(b[0]-C[0],b[1]-C[1]),Math.hypot(v[0]-J[0],v[1]-J[1]))/2)),x=(d,y,H1)=>N1(d[0]+(y[0]-d[0])*H1/f,d[1]+(y[1]-d[1])*H1/f,O);for(let d=0;d<f;d++)Q1(K,x(C,b,d),x(C,b,d+1),x(J,v,d+1),x(J,v,d),C8(B),p)},guideArrow:(C,b)=>{let v=Z0({center:C,direction:b,length:3.6,movement:"through"}),J=C2.ShapeUtils.triangulateShape(v.map(([B,O])=>new C2.Vector2(B,O)),[]);for(let B of J)Y1(W,...B.map((O)=>N1(...v[O],0.18)),C8("#afd6d9"))}};U5(_.citySections,b1),D5(_.campusStreets,b1);function Y2(C,b){return _.citySections.some((v)=>{let[J,B]=v.axis==="x"?[C,b]:[b,C];if(J<v.sections[0][0]||J>v.sections.at(-1)[0])return!1;let[,O,,,p]=j1(v.sections,J);return B>=O-1&&B<=p+1&&v.crossingStations.some((f)=>Math.abs(f-J)<9)})}for(let{p:C,axis:b,width:v}of _.crossings){let[J,B]=C,[O,p]=b,f=-p,x=O;if(t(J,B)||Y2(J,B))continue;I1([[J-f*v/2,B-x*v/2],[J+f*v/2,B+x*v/2]],3.3)}for(let C of _.imagePaint.filter((b)=>!t(...b.points[0])))J2(K,T1(C.points),0,C.width,C.color,0.121);for(let[,C]of _.curbs){let b=T1(C,1);for(let v=1;v<b.length;v++){let J=b[v-1],B=b[v];o1(K,[J.x,P(J.x,J.z)+0.12,J.z],[B.x,P(B.x,B.z)+0.12,B.z],0.145,"#bab6a6")}}let i=[];for(let{p:C,axis:b,width:v}of _.signals){if(i.some((d)=>Math.hypot(d[0]-C[0],d[1]-C[1])<9))continue;i.push(C);let[J,B]=b,O=C[1]+J*(v/2+0.8),p=C[0]-B*(v/2+0.8);if(t(...C)){let[,d,,y]=j1(q1,O);p=B>0?d-0.7:y+0.7}let f=P(p,O);o1(K,[p,f,O],[p,f+4.5,O],0.14,g3);let x=[p+B*2.8,f+4.35,O-J*2.8];o1(K,[p,f+4.35,O],x,0.13,g3),o1(K,[x[0],x[1]-0.72,x[2]],x,0.3,"#404845");for(let d=0;d<3;d++){let y=[x[0]-J*0.17,x[1]-0.13-0.23*d,x[2]-B*0.17];o1(K,y,[y[0]-J*0.05,y[1],y[2]-B*0.05],0.13,["#ad7465","#a79764","#688b75"][d])}}let $1=new Map,U1=(C)=>C.join(",");for(let C of _.bridges.filter((b)=>b.part==="span")){let b=Math.max(...C.points.map(([v,J])=>P(v,J)))+5.15;for(let v of C.points)$1.set(U1(v),b)}for(let C of _.bridges){let b=C.part==="stairs",v=C.points,J=T1(v,b?0.38:1.4);if(!J.length)continue;let B=J.at(-1).d,O=$1.get(U1(v[0]))??P(...v[0])+5.15,p=P(...v.at(-1))+0.1,f=Math.max(1,Math.round((O-p)/0.155)),x=(y)=>b?O+(p-O)*Math.round(y/B*f)/f:O,d=-10;for(let y=0;y<J.length;y++){let H1=J[y],X1=x(H1.d);if(y){let s=J[y-1],l=x(s.d),p1=C8("#aea99b"),n1=C.width/2,s1=R1(s,-n1,l),I2=R1(s,n1,l),L1=R1(H1,n1,l),A1=R1(H1,-n1,l);if(Q1(K,s1,I2,L1,A1,p1),b&&l!==X1)Q1(K,A1,L1,R1(H1,n1,X1),R1(H1,-n1,X1),C8("#877f70"));for(let W2 of[-1,1]){let L2=W2*n1;Q1(K,R1(s,L2,l),R1(H1,L2,l),R1(H1,L2,X1-0.38),R1(s,L2,l-0.38),C8("#837d70"));for(let j2 of[0.52,1.08])o1(K,R1(s,L2,l+j2),R1(H1,L2,X1+j2),0.078,g3)}}if(H1.d-d>=2.05||y===J.length-1){for(let s of[-1,1])o1(K,R1(H1,s*C.width/2,X1),R1(H1,s*C.width/2,X1+1.08),0.086,g3);d=H1.d}}if(!b)for(let y of[J[0],J.at(-1)])o1(K,[y.x,P(y.x,y.z),y.z],[y.x,O-0.38,y.z],0.6,"#959184")}for(let[C,b]of _.sportsPaint)J2(V,T1(b,1.65),0,C,a8,0.082);for(let[C,b,v,J]of _.goals){let B=P((C[0]+b[0])/2,(C[1]+b[1])/2)+0.055,O=(p,f,x=0)=>[p[0]-v[0]*x,B+f,p[1]-v[1]*x];for(let p of[C,b])o1(V,O(p,0),O(p,J),0.1,a8),o1(V,O(p,J),O(p,J*0.77,1.1),0.07,a8),o1(V,O(p,J*0.77,1.1),O(p,0,1.5),0.07,a8);o1(V,O(C,J),O(b,J),0.1,a8),o1(V,O(C,J*0.77,1.1),O(b,J*0.77,1.1),0.07,a8)}let z1=new Map;for(let C of D.values()){if(!z1.has(C.group))z1.set(C.group,[]);z1.get(C.group).push({position:C.p,tint:C.c,surface:C.k})}for(let[C,b]of z1)J1.push(T3(C,_1,b,{position:3,tint:3,surface:1}));for(let C of J1)C.setWide(Z1);for(let C of[K,V])C.traverse((b)=>{if(b.isMesh)b.renderOrder=S3});D.clear(),Y()}return n}import*as U3 from"three";function E5($,Z,Y,M,_,Q,N){let H=window.CAMPUS,U=[],G=new U3.Vector3,P=null;function K(E){if(!N||E.button>0)return;P={id:E.currentTarget.dataset.id,x:E.clientX,y:E.clientY,pointer:E.pointerId},N.dispatchEvent(new PointerEvent("pointerdown",E)),E.preventDefault()}addEventListener("pointerup",(E)=>{if(!P||E.pointerId!==P.pointer)return;let{id:B1,x:Y1,y:N1}=P;if(P=null,B1&&Math.hypot(E.clientX-Y1,E.clientY-N1)<6)setTimeout(()=>_(B1))},!0),addEventListener("pointercancel",()=>{P=null});let V=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function W(E){let B1=Z.get(E.id);if(B1){let N1=E.campus==="thu"&&E.point;return new U3.Vector3(N1?N1[0]:B1.origin[0],B1.bounds[4]+1.3,N1?N1[1]:B1.origin[2])}let Y1=E.point;if(!Y1){let N1=(E.x-H.screenOrigin[0])/2.1213203436,Q1=(E.y-H.screenOrigin[1])/1.0606601718;Y1=[(N1+Q1)/2,(Q1-N1)/2]}return new U3.Vector3(Y1[0],M.height(...Y1)+0.5,Y1[1])}let D={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},F=Object.fromEntries(Object.entries(D).filter(([,E])=>E)),T=new Map;for(let E of $.values()){let B1=W(E);if(!Number.isFinite(B1.x)||!Number.isFinite(B1.z))continue;let Y1=V.indexOf(E.district);T.set(E.id,{id:E.id,name:E.name,short:F[E.id],district:E.district,pt:B1,rank:Y.has(E.id)||E.major?-1:Y1<0?6:Y1,known:!["未命名","待核","未核名","地图单体"].some((N1)=>E.name.includes(N1)),source:E.source,title:[E.name,...E.aliases||[]].join(" · ")})}let S=new Map,I=new Map,L=(E,B1)=>Math.floor(E/30)+","+Math.floor(B1/30);for(let E of T.values()){let B1=L(E.pt.x,E.pt.z);if(!I.has(B1))I.set(B1,[]);I.get(B1).push(E)}for(let E of T.values()){let B1=Math.floor(E.pt.x/30),Y1=Math.floor(E.pt.z/30);for(let N1=-1;N1<=1;N1++)for(let Q1=-1;Q1<=1;Q1++)for(let P1 of I.get(B1+N1+","+(Y1+Q1))||[]){if(P1===E||E.name.length<2||P1.name.length<2||!(E.name.includes(P1.name)||P1.name.includes(E.name)))continue;if((E.pt.x-P1.pt.x)**2+(E.pt.z-P1.pt.z)**2>900)continue;if(!S.has(E.id))S.set(E.id,[]);S.get(E.id).push(P1.id)}}let q=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],z=[...T.values()].sort((E,B1)=>E.rank-B1.rank),w=q.map(([E,B1])=>T.has(E)?{...T.get(E),name:B1||T.get(E).name,priority:!0}:null).filter(Boolean),j=new Set(w.map((E)=>E.id)),a=z.filter((E)=>$.get(E.id)?.major&&!j.has(E.id)),u=420,J1={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},Z1=[...T.values()].filter((E)=>E.known&&((E.id in D)||(E.district in J1))&&!j.has(E.id)&&E.name.length>=2&&E.name.length<=12).map((E)=>({...E,weight:E.id in D?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(E.name)?0.8:J1[E.district]})),h=M.info.labels.map(([E,B1,Y1])=>({pt:new U3.Vector3(E,Y1-M.info.datum+0.12,B1),n:Y1,name:Y1+" m"})),n=M.info.laser.map(([E,B1,Y1,N1,Q1,P1,_1])=>({pt:new U3.Vector3(E,M.height(E,B1)+0.3,B1),name:Y1.toFixed(2)+" m · "+N1,title:Q1+" · "+P1+" · "+_1}));function K1(E,B1,Y1,N1,Q1){let{clientWidth:P1,clientHeight:_1}=B1,T1=Q1.density==="major",R1=[],h1=new Set,J2=new Set,o1=0,K2=P1<600,S1=P1<600?12:28,G1=P1<600?42:55;function k(t,j1,g1=!1){if(!t)return;if(G.copy(t.pt),Q1.flat&&j1==="name")G.y=M.height(G.x,G.z)+0.5;if(G.project(E),G.z<-1||G.z>1||Math.abs(G.x)>1||G.y<-1||!g1&&G.y>1)return;let b1=j1==="minor";if(b1)j1="name";let Y2=b1?K2?10:12:j1==="name"?K2?10.5:13:j1==="zone"?12:6.5,i=j1==="name"?g1?18:6:16,$1=(G.x+1)*P1/2,U1=g1?Math.max(40,(1-G.y)*_1/2):(1-G.y)*_1/2,z1=(t.name.length*Y2+i)/2;if($1<z1||$1>P1-z1||U1<23||U1>_1-8)return;if(!g1&&T1&&j1==="name"&&(U1<Math.min(80,_1*0.16)||U1>_1-Math.min(95,_1*0.12)))return;let C=b1?6:T1?S1:4,b=b1?26:T1?G1:25;if(!g1&&(h1.has(t.name)||S.get(t.id)?.some((f)=>J2.has(f))||R1.some(([f,x,d])=>Math.abs(f-$1)<d+z1+C&&Math.abs(x-U1)<b)))return;let v=U[o1];if(!v)v=document.createElement("button"),v.type="button",v.onpointerdown=K,v.onclick=(f)=>{if((!N||f.detail===0)&&v.dataset.id)_(v.dataset.id)},U.push(v),Q.append(v);if(o1++,v.hidden)v.hidden=!1;let J=j1==="name"?"marker"+(t.id===N1?" selected":b1?" minor":""):"height-label "+j1;if(v.className!==J)v.className=J;if(v.textContent!==t.name)v.textContent=t.name;let B=t.title||t.name,O=t.id||"",p=j1==="name"?0:-1;if(v.title!==B)v.title=B;if(v.dataset.id!==O)v.dataset.id=O;if(v.tabIndex!==p)v.tabIndex=p;if(v.style.translate=Math.round($1)+"px "+Math.round(U1)+"px",R1.push([$1,U1,z1]),j1==="name"){if(h1.add(t.name),t.id)J2.add(t.id)}}let I1=Q1.density!=="none";if(I1&&Q1.zones)for(let t of Q1.zones)k(t,"zone");if(I1){let t=T.get(N1),j1=Q1.focusPin?.id===N1?Q1.focusPin.pt:null,g1=t&&Q1.top?.(N1);k(t&&j1?{...t,pt:j1}:t&&g1>t.pt.y-1.3?{...t,pt:t.pt.clone().setY(g1+1.3)}:t,"name",!0)}if(Q1.laser)for(let t of n)k(t,"laser");if(Q1.contours){for(let t of h)if(t.n%Q1.interval===0)k(t,"contour")}let F1=Z.get(N1)?.bounds||$.get(N1)?.bounds,q1=F1?(t)=>t.x>F1[0]-4&&t.x<F1[3]+4&&t.z>F1[2]-4&&t.z<F1[5]+4:()=>!1,m1=z;if(Q1.density==="major"){for(let t of a)G.copy(t.pt).project(E),t.distance=G.x**2+G.y**2;m1=[...w,...a.sort((t,j1)=>t.distance-j1.distance)]}let c1=Math.max(4,Math.min(10,Math.round(P1*_1/60000)+1));if(I1)for(let t of m1){if(Q1.density==="major"&&h1.size>=c1)break;if(!t.known||t.id===N1||q1(t.pt)||!t.priority&&(Y1>680&&t.rank>4||Y1>350&&t.rank>7))continue;k(t,"name")}if(I1&&Q1.density==="major"&&Y1<u){let t=Y1*1.3,j1=Q1.center?.x??0,g1=Q1.center?.z??0,b1=[];for(let $1 of Z1){if(Y1>260&&$1.weight>0.3||Math.abs($1.pt.x-j1)>t||Math.abs($1.pt.z-g1)>t||J2.has($1.id)||$1.id===N1||q1($1.pt))continue;if(G.copy($1.pt).project(E),Math.abs(G.x)>0.92||Math.abs(G.y)>0.92)continue;b1.push([$1.weight+Math.hypot(G.x,G.y*0.8),$1])}b1.sort(($1,U1)=>$1[0]-U1[0]);let Y2=P1<600?5:9,i=0;for(let[,$1]of b1){if(i>=Y2)break;let U1=o1;if(k($1.short?{...$1,name:$1.short}:$1,"minor"),o1>U1)i++}}for(let t=o1;t<U.length;t++)if(!U[t].hidden)U[t].hidden=!0}return{render:K1,anchor:W}}import{Controls as g6,MOUSE as I3,Quaternion as P5,Spherical as O5,TOUCH as D3,Vector2 as y8,Vector3 as d8,Plane as x6,Ray as v6,MathUtils as b6}from"three";var F5={type:"change"},Y0={type:"start"},R5={type:"end"},x3=new v6,C5=new x6,f6=Math.cos(70*b6.DEG2RAD),r2=new d8,A8=2*Math.PI,z2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},K0=0.000001;class Q0 extends g6{constructor($,Z=null){super($,Z);if(this.state=z2.NONE,this.enabled=!0,this.target=new d8,this.cursor=new d8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:I3.ROTATE,MIDDLE:I3.DOLLY,RIGHT:I3.PAN},this.touches={ONE:D3.ROTATE,TWO:D3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new d8,this._lastQuaternion=new P5,this._lastTargetPosition=new d8,this._quat=new P5().setFromUnitVectors($.up,new d8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new O5,this._sphericalDelta=new O5,this._scale=1,this._panOffset=new d8,this._rotateStart=new y8,this._rotateEnd=new y8,this._rotateDelta=new y8,this._panStart=new y8,this._panEnd=new y8,this._panDelta=new y8,this._dollyStart=new y8,this._dollyEnd=new y8,this._dollyDelta=new y8,this._dollyDirection=new d8,this._mouse=new y8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=u6.bind(this),this._onPointerDown=y6.bind(this),this._onPointerUp=h6.bind(this),this._onContextMenu=n6.bind(this),this._onMouseWheel=c6.bind(this),this._onKeyDown=d6.bind(this),this._onTouchStart=l6.bind(this),this._onTouchMove=o6.bind(this),this._onMouseDown=p6.bind(this),this._onMouseMove=m6.bind(this),this._interceptControlDown=i6.bind(this),this._interceptControlUp=s6.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(F5),this.update(),this.state=z2.NONE}update($=null){let Z=this.object.position;if(r2.copy(Z).sub(this.target),r2.applyQuaternion(this._quat),this._spherical.setFromVector3(r2),this.autoRotate&&this.state===z2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let Y=this.minAzimuthAngle,M=this.maxAzimuthAngle;if(isFinite(Y)&&isFinite(M)){if(Y<-Math.PI)Y+=A8;else if(Y>Math.PI)Y-=A8;if(M<-Math.PI)M+=A8;else if(M>Math.PI)M-=A8;if(Y<=M)this._spherical.theta=Math.max(Y,Math.min(M,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(Y+M)/2?Math.max(Y,this._spherical.theta):Math.min(M,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let _=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Q=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),_=Q!=this._spherical.radius}if(r2.setFromSpherical(this._spherical),r2.applyQuaternion(this._quatInverse),Z.copy(this.target).add(r2),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Q=null;if(this.object.isPerspectiveCamera){let N=r2.length();Q=this._clampDistance(N*this._scale);let H=N-Q;this.object.position.addScaledVector(this._dollyDirection,H),this.object.updateMatrixWorld(),_=!!H}else if(this.object.isOrthographicCamera){let N=new d8(this._mouse.x,this._mouse.y,0);N.unproject(this.object);let H=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),_=H!==this.object.zoom;let U=new d8(this._mouse.x,this._mouse.y,0);U.unproject(this.object),this.object.position.sub(U).add(N),this.object.updateMatrixWorld(),Q=r2.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Q!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Q).add(this.object.position);else if(x3.origin.copy(this.object.position),x3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(x3.direction))<f6)this.object.lookAt(this.target);else C5.setFromNormalAndCoplanarPoint(this.object.up,this.target),x3.intersectPlane(C5,this.target)}else if(this.object.isOrthographicCamera){let Q=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Q!==this.object.zoom)this.object.updateProjectionMatrix(),_=!0}if(this._scale=1,this._performCursorZoom=!1,_||this._lastPosition.distanceToSquared(this.object.position)>K0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>K0||this._lastTargetPosition.distanceToSquared(this.target)>K0)return this.dispatchEvent(F5),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return A8/60*this.autoRotateSpeed*$;else return A8/60/60*this.autoRotateSpeed}_getZoomScale($){let Z=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*Z)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,Z){r2.setFromMatrixColumn(Z,0),r2.multiplyScalar(-$),this._panOffset.add(r2)}_panUp($,Z){if(this.screenSpacePanning===!0)r2.setFromMatrixColumn(Z,1);else r2.setFromMatrixColumn(Z,0),r2.crossVectors(this.object.up,r2);r2.multiplyScalar($),this._panOffset.add(r2)}_pan($,Z){let Y=this.domElement;if(this.object.isPerspectiveCamera){let M=this.object.position;r2.copy(M).sub(this.target);let _=r2.length();_*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*_/Y.clientHeight,this.object.matrix),this._panUp(2*Z*_/Y.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/Y.clientWidth,this.object.matrix),this._panUp(Z*(this.object.top-this.object.bottom)/this.object.zoom/Y.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,Z){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let Y=this.domElement.getBoundingClientRect(),M=$-Y.left,_=Z-Y.top,Q=Y.width,N=Y.height;this._mouse.x=M/Q*2-1,this._mouse.y=-(_/N)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Z=this.domElement;this._rotateLeft(A8*this._rotateDelta.x/Z.clientHeight),this._rotateUp(A8*this._rotateDelta.y/Z.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let Z=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(A8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);Z=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-A8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);Z=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(A8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);Z=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-A8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);Z=!0;break}if(Z)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let Z=this._getSecondPointerPosition($),Y=0.5*($.pageX+Z.x),M=0.5*($.pageY+Z.y);this._rotateStart.set(Y,M)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let Z=this._getSecondPointerPosition($),Y=0.5*($.pageX+Z.x),M=0.5*($.pageY+Z.y);this._panStart.set(Y,M)}}_handleTouchStartDolly($){let Z=this._getSecondPointerPosition($),Y=$.pageX-Z.x,M=$.pageY-Z.y,_=Math.sqrt(Y*Y+M*M);this._dollyStart.set(0,_)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let Y=this._getSecondPointerPosition($),M=0.5*($.pageX+Y.x),_=0.5*($.pageY+Y.y);this._rotateEnd.set(M,_)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Z=this.domElement;this._rotateLeft(A8*this._rotateDelta.x/Z.clientHeight),this._rotateUp(A8*this._rotateDelta.y/Z.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let Z=this._getSecondPointerPosition($),Y=0.5*($.pageX+Z.x),M=0.5*($.pageY+Z.y);this._panEnd.set(Y,M)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let Z=this._getSecondPointerPosition($),Y=$.pageX-Z.x,M=$.pageY-Z.y,_=Math.sqrt(Y*Y+M*M);this._dollyEnd.set(0,_),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Q=($.pageX+Z.x)*0.5,N=($.pageY+Z.y)*0.5;this._updateZoomParameters(Q,N)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let Z=0;Z<this._pointers.length;Z++)if(this._pointers[Z]==$.pointerId){this._pointers.splice(Z,1);return}}_isTrackingPointer($){for(let Z=0;Z<this._pointers.length;Z++)if(this._pointers[Z]==$.pointerId)return!0;return!1}_trackPointer($){let Z=this._pointerPositions[$.pointerId];if(Z===void 0)Z=new y8,this._pointerPositions[$.pointerId]=Z;Z.set($.pageX,$.pageY)}_getSecondPointerPosition($){let Z=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Z]}_customWheelEvent($){let Z=$.deltaMode,Y={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(Z){case 1:Y.deltaY*=16;break;case 2:Y.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)Y.deltaY*=10;return Y}}function y6($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function u6($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function h6($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(R5),this.state=z2.NONE;break;case 1:let Z=this._pointers[0],Y=this._pointerPositions[Z];this._onTouchStart({pointerId:Z,pageX:Y.x,pageY:Y.y});break}}function p6($){let Z;switch($.button){case 0:Z=this.mouseButtons.LEFT;break;case 1:Z=this.mouseButtons.MIDDLE;break;case 2:Z=this.mouseButtons.RIGHT;break;default:Z=-1}switch(Z){case I3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=z2.DOLLY;break;case I3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=z2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=z2.ROTATE}break;case I3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=z2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=z2.PAN}break;default:this.state=z2.NONE}if(this.state!==z2.NONE)this.dispatchEvent(Y0)}function m6($){switch(this.state){case z2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case z2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case z2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function c6($){if(this.enabled===!1||this.enableZoom===!1||this.state!==z2.NONE)return;$.preventDefault(),this.dispatchEvent(Y0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(R5)}function d6($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function l6($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case D3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=z2.TOUCH_ROTATE;break;case D3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=z2.TOUCH_PAN;break;default:this.state=z2.NONE}break;case 2:switch(this.touches.TWO){case D3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=z2.TOUCH_DOLLY_PAN;break;case D3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=z2.TOUCH_DOLLY_ROTATE;break;default:this.state=z2.NONE}break;default:this.state=z2.NONE}if(this.state!==z2.NONE)this.dispatchEvent(Y0)}function o6($){switch(this._trackPointer($),this.state){case z2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case z2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case z2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case z2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=z2.NONE}}function n6($){if(this.enabled===!1)return;$.preventDefault()}function i6($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function s6($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as M1 from"three";import*as Q8 from"three";function q5($,Z,Y,M,_){let Q=!1,N=null,H=0,U=new Q8.Box3;for(let G of Z.models)if(G.signs)U.expandByPoint(new Q8.Vector3(...G.bounds.slice(0,3))),U.expandByPoint(new Q8.Vector3(...G.bounds.slice(3)));return function(P){let K=Z.signTexture;if(!K||N||Q||Date.now()<H||!P.intersectsBox(U))return;Q=!0,e2(Y+K.file+"?v="+Z.geometryRevision,{priority:"low"}).then((V)=>{V.anisotropy=8;let W=[],D=[];for(let S of Z.models){let I=S.signs;if(!I)continue;for(let L=0;L<I.length;L+=5){for(let q=0;q<3;q++)W.push(S.origin[q]+I[L+q]/64);D.push(I[L+3]/(16*K.size[0]),I[L+4]/(16*K.size[1]))}}let F=new Q8.BufferGeometry;F.setAttribute("position",new Q8.Float32BufferAttribute(W,3)),F.setAttribute("uv",new Q8.Float32BufferAttribute(D,2));let T=new Q8.ShaderMaterial({uniforms:{...M,lettering:{value:V}},side:Q8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          varying vec2 coord; varying vec3 world;
          void main(){coord=uv;world=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${t2}
          varying vec2 coord; varying vec3 world; uniform sampler2D lettering;
          void main(){
            vec4 ink=texture2D(lettering,coord);
            if(ink.a<.38)discard;
            vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
            gl_FragColor=vec4(sceneLight(ink.rgb,world,normal,.0,.55,.12),1.);
          }
        `});N=new Q8.Mesh(F,T),m8(N,()=>{$.add(N),_()})},()=>{Q=!1,H=Date.now()+5000})}}function T5($,Z,Y,M,_){let Q=null,N=null,H=null,U,G=[],P=new Map;function K(D){for(let F of D)M(F)}function V(){clearTimeout(U),H?.terminate(),H=null,K(G),G=[]}function W(D){if(D!==null&&Date.now()<(P.get(D)||0))D=null;if(D===N)return;if(V(),N=D,Q)K(Q.meshes),Q=null;if(D===null)return;U=setTimeout(()=>{let F=$[D],T=F.parts,S=0;H=new Worker("orbit-worker.js");let I=()=>{P.set(D,Date.now()+30000),V(),N=null,_()};function L(){let[q,z]=T[S];H.postMessage({key:D,url:"art/3d/parts/"+F.file+"-"+q+".bin.gz"+Z,roofs:!0,groups:[[{index:D,origin:F.origin,offset:0,count:z,retint:F.retint}]]})}H.onerror=I,H.onmessage=({data:q})=>{if(q.error){I();return}if(q.batch){let z=Y(q.batch);z.visible=!1,G.push(z)}if(q.done&&++S===T.length){Q={index:D,meshes:G},G=[],H.terminate(),H=null;for(let z of Q.meshes)z.visible=!0;_()}else if(q.done)L()},L()},180)}return{update:W,showing:(D)=>Q?.index===D,requested:()=>N,meshes:()=>Q?.meshes||[]}}import*as j8 from"three";var S5={},B0=6,j5=14;function v3(){return 0}function H0($){let Z=(Y)=>{let M=v3(Y)>0;if(M==="FACADES"in $.defines)return;if(M)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};Z(n2.tier),$8(Z)}function r6($,Z){let Y=S5[Z.includes("tsinghua")?"thu":"pku"]||{},M=new Float32Array($.length*B0*4);for(let[Q,N]of $.entries()){let H=Y[N.id];if(!H)continue;let U=Q*B0*4,G=H.ent||[],P=G[0]||[0,0,-1,0],K=G[1]||[0,0,-1,0];M.set([N.bounds[1],H.fh,H.g,H.st],U),M.set([H.wall[0]/255,H.wall[1]/255,H.wall[2]/255,H.sty+16*(H.flat||0)],U+4),M.set([H.w[0],H.w[1],H.w[2],H.w[3]],U+8),M.set([H.frame[0]/255,H.frame[1]/255,H.frame[2]/255,H.px],U+12),M.set([H.pz,P[0],P[1],P[2]*8+P[3]],U+16);let V=H.base?(H.base[0]>>3<<10|H.base[1]>>3<<5|H.base[2]>>3)*4+(H.bs||1):0;M.set([K[0],K[1],K[2]*8+K[3],V],U+20)}let _=new j8.DataTexture(M,B0,$.length,j8.RGBAFormat,j8.FloatType);return _.needsUpdate=!0,_}function z5($,Z){let Y={facadeTex:{value:r6($,Z)},facadeLevel:{value:v3(n2.tier)}};return $8((M)=>{Y.facadeLevel.value=v3(M)}),Y}var k5=`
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
}`;function g5($,Z,Y){let _=(S5[Y.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!_||!_.ent||v3(n2.tier)===0)return null;let Q=[],N=[],H=[0.8,0.79,0.76],U=[0.7,0.69,0.66];function G(K,V,W,D,F,T,S){let I=[[K,V,W],[D,V,W],[D,F,W],[K,F,W],[K,V,T],[D,V,T],[D,F,T],[K,F,T]],L=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[q,z,w,j]of L)for(let a of[q,z,w,q,w,j])Q.push(...I[a]),N.push(S[0]*255,S[1]*255,S[2]*255,j5)}for(let[K,V,W,D]of _.ent){let j=function(a,u,J1,Z1,h,n,K1){let E=[K+S*a+F*J1,K+S*u+F*J1,K+S*u+F*Z1,K+S*a+F*Z1],B1=[V+I*a+T*J1,V+I*u+T*J1,V+I*u+T*Z1,V+I*a+T*Z1];G(Math.min(...E),h,Math.min(...B1),Math.max(...E),n,Math.max(...B1),K1)},F=W===0?1:W===1?-1:0,T=W===3?1:W===4?-1:0,S=T,I=-F,L=$.bounds[1],q=D/2+0.7,z=D>3?2.2:1.6,w=Math.min(_.g-0.25,3.05);if(j(-q,q,-0.4,z,L+w-0.22,L+w,H),D>3)j(-q+0.15,-q+0.4,z-0.35,z-0.1,L,L+w-0.22,U),j(q-0.4,q-0.15,z-0.35,z-0.1,L,L+w-0.22,U);for(let a=0;a<3;a++)j(-q+0.2-a*0.12,q-0.2+a*0.12,-0.3,0.5+(a+1)*0.32,L-0.02,L+0.38-a*0.12,U)}let P=new j8.BufferGeometry;return P.setAttribute("position",new j8.BufferAttribute(new Float32Array(Q),3)),P.setAttribute("tint",new j8.BufferAttribute(new Uint8Array(N),4,!0)),P.setAttribute("owner",new j8.BufferAttribute(new Uint16Array(Q.length/3).fill(Z),1)),P.computeBoundingSphere(),P.computeBoundingBox(),P}import*as z8 from"three";function x5($,Z){let Y=1/0,M=1/0,_=1/0,Q=-1/0,N=-1/0,H=-1/0;for(let U=0;U<Z.length;U+=3){let G=Z[U],P=Z[U+1],K=Z[U+2];if(G<Y)Y=G;if(G>Q)Q=G;if(P<M)M=P;if(P>N)N=P;if(K<_)_=K;if(K>H)H=K}if(!(Y<=Q)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new z8.Box3(new z8.Vector3(Y,M,_),new z8.Vector3(Q,N,H)),$.boundingSphere=new z8.Sphere(new z8.Vector3((Y+Q)/2,(M+N)/2,(_+H)/2),Math.hypot(Q-Y,N-M,H-_)/2)}function v5($){let Z=1/0,Y=1/0,M=1/0,_=-1/0,Q=-1/0,N=-1/0;for(let H=0;H<$.length;H+=3){let U=$[H],G=$[H+1],P=$[H+2];if(U<Z)Z=U;if(U>_)_=U;if(G<Y)Y=G;if(G>Q)Q=G;if(P<M)M=P;if(P>N)N=P}return Z<=_?new z8.Box3(new z8.Vector3(Z,Y,M),new z8.Vector3(_,Q,N)):new z8.Box3}import*as y1 from"three";var a6=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],t6=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],e6=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],$7=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class N0 extends Error{}var F3=null;function J7(){if(F3)return F3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};F3=class{constructor(Y){this.real=Y,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let Z=F3.prototype;for(let Y of e6)if(Y in $)Z[Y]=function(...M){this.ops.push(1,Y,M)};for(let Y of a6)if(Y in $)Z[Y]=function(...M){if(this.ops.push(1,Y,M),this.mirror[Y](...M),Y==="save")this.stack.push({...this.state});else if(Y==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let Y of t6)if(Y in $)Z[Y]=function(...M){return this.real[Y](...M)};for(let Y of $7)if(Y in $)Object.defineProperty(Z,Y,{get(){return Y in this.state?this.state[Y]:this.real[Y]},set(M){this.state[Y]=M,this.ops.push(0,Y,M)}});for(let Y of Object.getOwnPropertyNames($))if(!(Y in Z)&&typeof Object.getOwnPropertyDescriptor($,Y).value==="function")Z[Y]=()=>{throw new N0(Y)};return F3}var b3=null;function b5($,Z,Y){let M=J7();if(!b3){let Q=document.createElement("canvas");Q.width=Q.height=1,b3=Q.getContext("2d")}b3.setTransform($.getTransform());let _=new M($);_.mirror=b3;try{Z(_,...Y)}catch(Q){if(Q instanceof N0)return null;throw Q}return _.ops}function f5($,Z,Y,M){let _=Y;while(_<Z.length){let Q=Math.min(Z.length,_+1536);for(;_<Q;_+=3)if(Z[_]===0)$[Z[_+1]]=Z[_+2];else $[Z[_+1]](...Z[_+2]);if(performance.now()>=M)break}return _}var i8=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-xkxmn6vg.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-yqvtsezy.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-n3nmqw6z.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-96fvzf35.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-caa3r8m7.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-aywcmeym.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-vgafjnt2.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-wmbs6ta9.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-h0dv8c0q.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-xmecfg8x.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-91j68rg2.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-yt14tbmj.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-8w7vhk6h.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-f8k38kna.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-r6sdncex.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-k3dbsty2.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-f46ce4aj.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-1sfsxtzx.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-qv4jg5dm.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-q62m398r.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-2f2mg2hy.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-9t66bk9m.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-kk7gs9ga.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-kk7gs9ga.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-cyz8heq9.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-rt7a526d.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-k5qhh3nz.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-xwyye3vp.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-07hdebnt.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-0h32y2es.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-zyb54d4k.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-xg5djzz0.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-9c1gbsd7.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-606ycfty.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-42f7y8za.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-qda7ztdz.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-sh5tcp8w.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-4bxag0ph.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-4q84cq81.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-n9a3hx1f.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-n9a3hx1f.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-n9a3hx1f.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-n9a3hx1f.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-bmqt16f4.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-mxtjmtbg.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-2mmmh2bh.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-mqcq13h6.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-18zc65mp.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-bc6pbftk.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-xqfha6jf.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-zmafgw3c.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-zzm8yn7f.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-vy8ddsrz.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-p8vrp0g3.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-dh1h2brj.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-db3nwr8d.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-gv0a33jq.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-kws5vkpm.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-jwf7zdv9.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-9qffk8x8.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-6jac0qyg.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-99yr7vtw.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-3r96gy1d.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-92yrr9h5.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-ypjbwrfn.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-w0qdfpad.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-vg4yfbk1.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-agcz4fnm.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-87zbvdrf.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-eg5gwkrk.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-mq10qrya.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-dz290sbv.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-zrr5xvae.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-4rqhfppk.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-s6kg9239.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-d4e1yhq0.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-erc9cscn.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-erc9cscn.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-cqma8dta.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-2gasf9kj.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-xeg6xrbh.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-zfn6dsp0.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-qdmetapp.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-535sbghx.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-p9r8gy4e.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-sn3ba42k.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-1veb9ypk.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-g6pwczhn.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-jkwn9dqq.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-depsps8v.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-7ddr9y68.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-8vct54f8.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-x5gw9qh9.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-15x2dq89.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-kaprnsea.js")}],V0=[8000,20000,40000],u5=[[453.4,134.8,7]];function M0($){let Z=i8.find((Y)=>Y.view&&(Y.replaces.includes($)||Y.place===$||Y.clip?.model===$));return Z?{tilt:25,...Z.view}:null}function y5($={}){let Z={...E1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new y1.Vector3(...p5($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new y1.Vector2(0,1)},flood:{value:new y1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new y1.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},Y={};if($.fine)Y.FINE=1;if($.flat)Y.FLAT=1;if($.batch)Y.BATCH=1;if($.vine)Y.VINE=1;if($.lawn)Y.LAWN=1;if($.roofTiles)Y.ROOF_TILES=1;return new y1.ShaderMaterial({uniforms:Z,vertexColors:!0,side:$.side??y1.FrontSide,defines:Y,vertexShader:`
      varying vec3 world,vNormal,vColor,vLocal;varying vec2 vUv;varying float vGlow;
      #ifdef BATCH
      attribute float glowAmount,slot;uniform sampler2D hiddenTex;uniform float hiddenCount;
      varying float vHide;
      #endif
      void main(){
        #ifdef BATCH
        // 255: the entry is shown up close (culled); 0–127: it keeps the dither ranks ≥ v/127,
        // 128–254 the ranks < (v−128)/126 (cross-fades, see setBatchFade / setBatchLow).
        vHide=floor(texture2D(hiddenTex,vec2((slot+.5)/hiddenCount,.5)).r*255.+.5);
        if(vHide>254.5){gl_Position=vec4(3.,3.,3.,1.);return;}
        vGlow=glowAmount;
        #else
        vGlow=0.;
        #endif
        vec4 w=modelMatrix*vec4(position,1.);world=w.xyz;vLocal=position;
        vNormal=normalize(mat3(modelMatrix)*normal);vColor=color;vUv=uv;
        gl_Position=projectionMatrix*viewMatrix*w;
      }`,fragmentShader:`
      ${t2}
      uniform sampler2D map;uniform float hasMap,snowCover,wetness,alphaCut,glow,fillAmount,groundLevel,planSide;uniform vec3 tintColor;uniform vec3 flood;
      varying vec3 world,vNormal,vColor,vLocal;varying vec2 vUv;varying float vGlow;
      uniform vec2 landmarkFade;uniform vec4 fineTo;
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
        bool fadeCut=vHide<127.5?vHide>.5 && fadeRank()<vHide/127.:fadeRank()>=(vHide-128.)/126.;
        #else
        bool fadeCut=(landmarkFade.x>0. || landmarkFade.y<1.) && (fadeRank()<landmarkFade.x || fadeRank()>=landmarkFade.y);
        #endif
        vec3 ink=vColor*tintColor;float lit=0.;
        #ifdef FINE
        {float px=max(length(dFdx(world)),length(dFdy(world)));ink=mix(fineTo.rgb*tintColor,ink,1.-smoothstep(fineTo.w*.6,fineTo.w*2.5,px));}
        #endif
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
            // Relief in full only while a barrel pitch spans ≥ 8 px, gone by ≈ 3.5 px (it faded from
            // 3.3 px to 1.8 px and beat into moiré stripes across the 图书馆 roof, critique c59 #9).
            float k=1.-smoothstep(.12,.28,fu),kv=1.-smoothstep(.12,.3,fv);
            float x=fract(vUv.x),course=rows-.5,rowf=fract(course);
            bool barrel=x<.72;
            float s=clamp(x/.72*2.-1.,-1.,1.),t=(x-.72)/.28*2.-1.;
            float tilt=barrel?s*.85:-t*.35;
            float ao=barrel?1.-.30*s*s*s*s:.70+.10*(1.-t*t);
            float lap=barrel?smoothstep(.84,.97,rowf)*.24*kv:0.;
            // Over its mean (≈ .90: barrels 72 % at ≈ 1.05 less laps, troughs at ≈ .58), so the roof
            // keeps its tone as the relief fades instead of brightening by a tenth while zooming out.
            float relief=mix(1.,(barrel?1.12:.76)*ao*(1.-lap)/.90,k);
            float kTile=1.-smoothstep(.2,.45,max(fu,fv*.6));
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
      }`})}var W0=new WeakMap;function h5($){if(W0.has($))return W0.get($);let Z=$.image,Y=Math.max(8,Math.min(256,Z?.width||0,Z?.height||0)),M=()=>[1,1,1,1];try{let _=document.createElement("canvas");_.width=_.height=Y;let Q=_.getContext("2d",{willReadFrequently:!0});Q.drawImage(Z,0,0,Y,Y);let N=Q.getImageData(0,0,Y,Y).data,H=new Float64Array((Y+1)*(Y+1)*4);for(let P=0;P<Y;P++)for(let K=0;K<Y;K++)for(let V=0;V<4;V++){let W=((P+1)*(Y+1)+K+1)*4+V;H[W]=N[(P*Y+K)*4+V]/255+H[W-4]+H[W-(Y+1)*4]-H[W-(Y+1)*4-4]}let U=(P,K,V,W,D)=>{let F=(V-P)*(W-K);for(let T=0;T<4;T++)D[T]+=H[(W*(Y+1)+V)*4+T]-H[(K*(Y+1)+V)*4+T]-H[(W*(Y+1)+P)*4+T]+H[(K*(Y+1)+P)*4+T];return F},G=(P,K)=>{if(K-P>=1)return[[0,Y]];let V=P-Math.floor(P),W=V+(K-P),D=Math.floor(V*Y),F=Math.max(D+1,Math.ceil(W*Y));return F<=Y?[[D,F]]:[[D,Y],[0,F-Y]]};M=(P,K,V,W)=>{let D=[0,0,0,0],F=0;if($.flipY){let T=1-W;W=1-K,K=T}for(let[T,S]of G(P,V))for(let[I,L]of G(K,W))F+=U(T,I,S,L,D);return D.map((T)=>T/Math.max(1,F))}}catch{}return W0.set($,M),M}function Z7($,Z){let Y=[],M=[],_=[],Q=[];$.updateMatrixWorld(!0);let N=new y1.Vector3;return $.traverse((H)=>{if(!H.isMesh)return;let U=H.geometry.index?H.geometry.toNonIndexed():H.geometry,G=H.material.uniforms||{},P=U.attributes.position,K=U.attributes.color,V=U.attributes.uv,W=G.hasMap?.value>0.5?G.map.value:null,D=W?h5(W):null,F=G.tintColor?.value||{x:1,y:1,z:1},T=G.glow?.value||0,S=G.flood?.value;for(let I=0;I+2<P.count;I+=3){let L=[1,1,1,1];if(D&&V){let q=[V.getX(I),V.getX(I+1),V.getX(I+2)],z=[V.getY(I),V.getY(I+1),V.getY(I+2)];L=D(Math.min(...q),Math.min(...z),Math.max(...q)+0.0001,Math.max(...z)+0.0001)}for(let q=I;q<I+3;q++){N.fromBufferAttribute(P,q).applyMatrix4(H.matrixWorld),Y.push(N.x,N.y,N.z);let z=K?K.getX(q):1,w=K?K.getY(q):1,j=K?K.getZ(q):1;M.push(z*F.x*L[0],w*F.y*L[1],j*F.z*L[2]);let a=S?.x>0?S.x*Math.exp(-Math.max(0,N.y-S.y)/S.z)*(0.3*z*F.x*L[0]+0.59*w*F.y*L[1]+0.11*j*F.z*L[2])*1.1:0;_.push(T*(1-L[3])+a),Q.push(Z)}}}),{pos:Y,col:M,glow:_,slots:Q}}function p5($){let Z=typeof $==="string"?parseInt($.slice(1),16):$;return[(Z>>16&255)/255,(Z>>8&255)/255,(Z&255)/255]}function X7($,Z){let Y=[],M=0;for(let K of $){let V=K.geometry;if(V.index)V=V.toNonIndexed();if(K.matrix)V=V.clone().applyMatrix4(K.matrix);if(!V.attributes.normal)V.computeVertexNormals();let W=V.attributes.position.array,D=V.attributes.normal.array,F=V.attributes.uv?.array,T=W.length/3;if(K.uv){let[S,I,L,q]=K.uv,z=new Float32Array(T*2);for(let w=0;w<T;w++){let j=F?Math.min(1,Math.max(0,F[2*w])):0.5,a=F?Math.min(1,Math.max(0,F[2*w+1])):0.5;z[2*w]=S+j*L,z[2*w+1]=I+(1-a)*q}F=z}Y.push({part:K,p:W,n:D,uv:F,count:T}),M+=T}let _=new Float32Array(M*3),Q=new Float32Array(M*3),N=new Float32Array(M*3),H=new Float32Array(M*2),U=0;for(let{part:K,p:V,n:W,uv:D,count:F}of Y){if(_.set(V,U*3),Q.set(W.length===V.length?W:W.subarray(0,V.length),U*3),K.colors)N.set(K.colors.length>F*3?K.colors.slice(0,F*3):K.colors,U*3);else{let[T,S,I]=p5(K.color??16777215);for(let L=U*3,q=(U+F)*3;L<q;L+=3)N[L]=T,N[L+1]=S,N[L+2]=I}if(D)H.set(D.length>F*2?D.subarray(0,F*2):D,U*2);U+=F}let G=new y1.BufferGeometry;G.setAttribute("position",new y1.BufferAttribute(_,3)),G.setAttribute("normal",new y1.BufferAttribute(Q,3)),G.setAttribute("color",new y1.BufferAttribute(N,3)),G.setAttribute("uv",new y1.BufferAttribute(H,2)),G.computeBoundingSphere(),G.computeBoundingBox();let P=new y1.Mesh(G,Z);return P.layers.enable(2),P}function K7($){let Z=0;return $.traverse((Y)=>{if(Y.isMesh){let M=Y.geometry;Z+=(M.index?M.index.count:M.attributes.position.count)/3}}),Z}function u8($){$.traverse((Z)=>{if(Z.geometry)Z.geometry.dispose();let Y=Array.isArray(Z.material)?Z.material:Z.material?[Z.material]:[];for(let M of Y){for(let _ of Object.keys(M.uniforms||{}))if(_==="map"&&M.uniforms.map.value)M.uniforms.map.value.dispose();M.dispose()}})}function m5($,Z,Y,M,_=()=>{}){let Q=0,N=120,H=()=>{if(!Q)Q=setTimeout(()=>{Q=0,_()},N)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let U=new y1.Group;U.name="landmarks",$.add(U);let G=new y1.Frustum,P=new y1.Matrix4,K=[];for(let J of i8){if(!J.load)continue;let B=Z.find((y)=>y.campus===J.campus);if(!B)continue;let O=J.replaces.map((y)=>B.models.find((H1)=>H1.id===y)).filter(Boolean);if(J.replaces.length&&!O.length)continue;let p=J.clip&&B.models.find((y)=>y.id===J.clip.model);if(J.clip&&!p)continue;if(p&&!O.length)O.push(p);let f=new y1.Box3;if(O.length&&!J.at)for(let y of O)f.expandByPoint(new y1.Vector3(...y.bounds.slice(0,3))),f.expandByPoint(new y1.Vector3(...y.bounds.slice(3)));else{let[y,H1]=J.at,X1=Y(y,H1),s=J.radius;f.set(new y1.Vector3(y-s,X1-1,H1-s),new y1.Vector3(y+s,X1+s*1.5,H1+s))}let x=O[0],d=x?{origin:x.origin,bounds:x.bounds,ground:x.bounds[1],center:{x:(x.bounds[0]+x.bounds[3])/2,z:(x.bounds[2]+x.bounds[5])/2},size:{x:x.bounds[3]-x.bounds[0],y:x.bounds[4]-x.bounds[1],z:x.bounds[5]-x.bounds[2]}}:{origin:[J.at[0],Y(...J.at),J.at[1]],bounds:f.min.toArray().concat(f.max.toArray()),ground:Y(...J.at),center:{x:J.at[0],z:J.at[1]},size:{x:J.radius*2,y:J.radius*1.5,z:J.radius*2}};K.push({spec:J,region:B,anchor:d,box:f,size:f.getSize(new y1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:K.length,baked:null})}let V=Math.max(1,K.length),W=new Uint8Array(V).fill(255),D=new y1.DataTexture(W,V,1,y1.RedFormat,y1.UnsignedByteType);D.needsUpdate=!0;let F=y5({batch:!0,flat:!0,side:y1.DoubleSide,snow:0.8,wet:0.4,hidden:D,hiddenCount:V}),T=new Map,S=!1;function I(J,B){return L(J,B?1:0)}function L(J,B){return z(J,B>=1?255:Math.round(Math.max(0,B)*127))}function q(J,B){return z(J,B<=0?255:B>=1?0:128+Math.round(B*126))}function z(J,B){if(W[J.slot]===B)return!1;return W[J.slot]=B,D.needsUpdate=!0,!0}function w(){for(let J of K)if(J.target==="far"&&J.shown!=="far"&&(J.shown!==null||!J.hidden)&&J1(J))n(J,"far")}let j=260,a=new Set,u=0,J1=(J)=>{let B=T.get(J.spec.campus);return Boolean(J.baked&&B?.mesh&&!B.dirty&&B.mesh.parent)};function Z1(J){let B=a.delete(J);J.fade=null;let O=J.built.get("prev");if(O&&J.shown!=="prev")J.built.delete("prev"),U.remove(O),u8(O),B=!0;for(let[p,f]of J.built){let x=p===J.shown,d=f.userData.fade?.value;if(f.visible!==x||d&&(d.x!==0||d.y!==1))B=!0;f.visible=x,d?.set(0,1)}return I(J,J.shown!=="far")||B}function h(J){u=0;for(let B of a){let O=B.fade;O.elapsed=(O.elapsed||0)+(O.last===void 0?0:Math.min(50,Math.max(0,J-O.last))),O.last=J;let p=Math.min(1,O.elapsed/O.duration);if(p>=1){if(Z1(B),B.clipAfter)B.clipAfter=!1,o1(B);if(O.voxels||O.from!=="far"&&O.from!==null)H();continue}if(O.voxels){let x=O.voxels!=="near";for(let[d,y]of B.built)if(y.visible=d===O.to,d===O.to)y.userData.fade?.value.set(...x?[0,p]:[1-p,1]);if(O.to!=="far")I(B,!0);else if(x)q(B,p);else L(B,1-p);continue}let f=O.to==="far"?1-p:p;for(let[x,d]of B.built){let y=x===O.to?!0:x===O.from?!1:null;if(d.visible=y!==null,y!==null)d.userData.fade?.value.set(...y===(O.to!=="far")?[0,f]:[f,1])}if(O.to==="far"||O.from==="far")L(B,f);else I(B,!0)}if(M(),a.size)u=requestAnimationFrame(h)}function n(J,B){if(J.fade?.to===B)return;if(J.ahead===B)J.ahead=void 0,j1.delete(J);let O=J.fade?J.fade.to:J.shown;if(O===null&&J.hidden&&W[J.slot]===0&&J1(J))O="far";let p=J.fade?Z1(J):!1,f=B==="far"?J1(J):J.built.has(B),x=O!==null&&(O==="far"?J1(J):J.built.has(O));if(B==="far"&&!f&&x){if(p)M();return}if(B==="far"&&!f&&O===null&&!J.hidden){if(p)M();return}if(O===null&&f&&K1(J,B))return;if(J.shown=B,O===B||!f||!x){if(Z1(J)||p)M();return}if(J.fade={from:O,to:B,start:performance.now(),duration:j},a.add(J),!u)u=requestAnimationFrame(h);if(B!=="far")H()}function K1(J,B){if(J.hidden&&(J.spec.replaces.length||J.spec.clip))return!1;let O=J.region.architecture,p=new Set(J.spec.replaces.map((d)=>O.level(d))),f=!J.spec.replaces.length||J.spec.clip?"none":p.size===1?[...p][0]:null;if(!f){if(J.voxelTries=(J.voxelTries||0)+1,J.voxelTries>4)return!1;for(let d of J.spec.replaces)if(O.level(d)==="near")O.yieldTo(d);return clearTimeout(J.voxelTimer),J.voxelTimer=setTimeout(()=>{if(J.shown===null&&J.target===B&&!J.fade)n(J,B)},j+80),!0}J.voxelTries=0;let x=j;if(J.spec.clip)J.clipAfter=!0;else{for(let d of J.spec.replaces)O.replace(d,!0,x);J.hidden=!0}if(J.shown=B,J.fade={from:null,to:B,start:performance.now(),duration:x,voxels:f},a.add(J),!u)u=requestAnimationFrame(h);return H(),!0}function E(){S=!1;for(let[J,B]of T){if(!B.dirty)continue;B.dirty=!1;let O=K.filter((l)=>l.spec.campus===J&&l.baked),p=O.reduce((l,p1)=>l+p1.baked.slots.length,0),f=new Float32Array(p*3),x=new Float32Array(p*3),d=new Float32Array(p),y=new Float32Array(p),H1=0;for(let l of O)f.set(l.baked.pos,H1*3),x.set(l.baked.col,H1*3),d.set(l.baked.glow,H1),y.set(l.baked.slots,H1),H1+=l.baked.slots.length;let X1=new y1.BufferGeometry;X1.setAttribute("position",new y1.BufferAttribute(f,3)),X1.setAttribute("color",new y1.BufferAttribute(x,3)),X1.setAttribute("glowAmount",new y1.BufferAttribute(d,1)),X1.setAttribute("slot",new y1.BufferAttribute(y,1)),X1.setAttribute("normal",new y1.BufferAttribute(new Float32Array(p*3),3)),X1.setAttribute("uv",new y1.BufferAttribute(new Float32Array(p*2),2));let s=new y1.Box3;for(let l of O)s.union(l.baked.box);if(X1.boundingBox=s,X1.boundingSphere=s.isEmpty()?new y1.Sphere:s.getBoundingSphere(new y1.Sphere),B.mesh)B.mesh.geometry.dispose(),B.mesh.geometry=X1;else{B.mesh=new y1.Mesh(X1,F),B.mesh.renderOrder=c8,B.mesh.layers.enable(2),B.mesh.userData.batch=J,B.mesh.frustumCulled=!0;let l=B.mesh;m8(l,()=>{U.add(l),w(),H(),M()})}}w(),H(),M()}function B1(J,B){let O=Z7(B,J.slot);return O.box=v5(O.pos),O.textureSize=O2().textureSize,u8(B),O}function Y1(J,B){J.baked=B?B1(J,B):J.prebaked,J.prebaked=null;let O=T.get(J.spec.campus)||{mesh:null,dirty:!1};if(T.set(J.spec.campus,O),O.dirty=!0,!S)S=!0,setTimeout(E,120)}function N1(J,B,O=!1){let f=O2().textureSize,x=[];return x.fade={value:new y1.Vector2(0,1)},{THREE:y1,detail:B,budget:V0[B],anchor:J.anchor,ground:Y,textureSize:f,paints:x,material:(d)=>y5({fade:x.fade,ground:J.anchor.ground,planSide:Math.min(J.anchor.size.x,J.anchor.size.z),...J.spec.floodlit?{flood:{strength:J.spec.floodlit,base:J.anchor.ground,reach:J.spec.floodReach}}:{},...d}),merge:X7,dispose:u8,canvas(d,y,H1){let X1=Math.min(1,f/Math.max(d,y)),s=document.createElement("canvas");s.width=Math.max(1,Math.round(d*X1)),s.height=Math.max(1,Math.round(y*X1));let l=s.getContext("2d",O?{willReadFrequently:!0}:void 0);l.scale(X1,X1);for(let n1 of[H1].flat())x.push({c:l,draw:n1,args:[d,y]});let p1=new y1.CanvasTexture(s);return x.textures=[...x.textures||[],p1],p1.flipY=!1,p1.anisotropy=4,p1.wrapS=p1.wrapT=y1.RepeatWrapping,p1}}}let Q1=null;function P1(J,B,O=!1){let p=O?"far":B,f=O2().textureSize,x=J.prebuilt.get(p);if(x){if(J.prebuilt.delete(p),x.textureSize===f)return x.object;u8(x.object)}if(Q1)return null;try{let d=N1(J,B,O),y=J.module.build(d);y.userData.fade=d.paints.fade;let H1=K7(y);if(H1>V0[B])console.warn("Landmark",J.spec.id,"detail",B,"uses",H1,"triangles (budget",V0[B]+")");let X1=[...d.paints];if(O)for(let s of d.paints.textures||[])X1.push(()=>h5(s));if(!X1.length)return y;return Q1={entry:J,key:p,object:y,steps:X1,textures:d.paints.textures||[],textureSize:f,bake:O},null}catch(d){return console.error("Landmark",J.spec.id,d),J.failed=Date.now()+60000,null}}function _1(J=8){let B=Q1,O=performance.now(),p=O+J;try{do{if(B.ops){if(B.at=f5(B.ops.c,B.ops.list,B.at,p),B.at<B.ops.list.length)break;B.ops=null;continue}if(performance.now()>Math.max(O+3,p-5))break;let f=B.steps.shift();if(typeof f==="function"){f();continue}let x=b5(f.c,f.draw,f.args);if(x)B.ops={c:f.c,list:x},B.at=0;else f.draw(f.c,...f.args)}while((B.steps.length||B.ops)&&performance.now()<p)}catch(f){return console.error("Landmark",B.entry.spec.id,f),B.entry.failed=Date.now()+60000,Q1=null,u8(B.object),!0}if(B.steps.length||B.ops)return!1;for(let f of B.textures)f.needsUpdate=!0;return Q1=null,B.entry.prebuilt.set(B.key,{object:B.object,textureSize:B.textureSize}),!0}let T1=(J)=>J.prebaked?.textureSize===O2().textureSize,R1=(J,B,O)=>{let p=O2().textureSize;if(O)return J.baked?.textureSize===p;return(J.pending.get(B)||J.built.get(B))?.userData.textureSize===p};function h1(J,B,O){let p=O?"far":B;if(J.target=p,J.shown===p&&R1(J,B,O))return;if(O){if(!R1(J,0,!0))if(T1(J))Y1(J,null);else{let f=P1(J,0,!0);if(!f)return;Y1(J,f)}n(J,"far")}else if(!R1(J,B,!1)){let f=P1(J,B);if(!f)return;if(J2(J,B,f),J.shown===null&&!J.baked)return;if(J.shown===null)n(J,"far")}else if(J.built.has(B))n(J,B);o1(J)}function J2(J,B,O,p=!1){O.userData.textureSize=O2().textureSize,O.name=J.spec.id,O.traverse((f)=>{if(f.isMesh){if(!f.userData.noShadow)f.layers.enable(2);if(f.userData.landmark=J,!f.material.transparent)f.renderOrder=c8}}),J.pending.set(B,O),m8(O,()=>{if(J.pending.get(B)!==O){u8(O);return}J.pending.delete(B);let f=J.built.get(B);if(f&&J.target!==B&&(J.shown===B||J.fade?.from===B||J.fade?.to===B)){u8(O);return}if(f){if(J.fade)Z1(J);if(J.shown===B&&J.target===B){let x=J.built.get("prev");if(x)U.remove(x),u8(x);J.built.set("prev",f),J.shown="prev"}else U.remove(f),u8(f)}if(J.built.set(B,O),O.visible=!1,U.add(O),p&&J.target!==B){J.ahead=B,j1.add(J);return}if(J.target===B){if(f&&J.shown===B)J.shown=null;n(J,B),o1(J)}H(),M()})}function o1(J){if(J.hidden||J.shown===null||J.clipAfter)return;J.hidden=!0;for(let B of J.spec.replaces)J.region.architecture.replace(B,!0);if(J.spec.clip){let B=J.anchor.ground;J.clipBoxes??=J.spec.clip.boxes.map(([O,p,f,x,d,y])=>[O,p+B,f,x,d+B,y]),J.region.architecture.clip(J.spec.clip.model,J.clipBoxes,!0)}H()}let K2=new Map,S1=0,G1=!1,k=0,I1=250,F1=new y1.Matrix4,q1=0,m1=()=>G1&&performance.now()-k<I1,c1=globalThis.requestIdleCallback?(J)=>requestIdleCallback(J,{timeout:250}):(J)=>setTimeout(J,30);function t(J){if(S1=0,Q1){let O=!m1()&&J?.timeRemaining?Math.min(40,Math.max(8,J.timeRemaining())):8;if(_1(O)){if(C)b(...C)}if(!S1&&(Q1||K2.size||!g1))S1=c1(t);return}let B=null;for(let[O,p]of K2)if(!B||p.priority>B[1].priority)B=[O,p];if(!B){if(m1()){S1=setTimeout(t,Math.max(40,I1-(performance.now()-k)));return}if($1())S1=c1(t);return}if(m1()&&!B[0].prebuilt.has(B[1].far?"far":B[1].detail)&&!R1(B[0],B[1].detail,B[1].far)&&!(B[1].far&&T1(B[0]))){S1=setTimeout(t,Math.max(40,I1-(performance.now()-k)));return}if(K2.delete(B[0]),h1(B[0],B[1].detail,B[1].far),K2.size||Q1||!g1)S1=c1(t)}let j1=new Set,g1=!1,b1=!1,Y2=new y1.Ray,i=new y1.Vector3;function $1(){if(g1||!C||Q1)return!1;let J=O2(),B=J.textureSize,O=J.landmarkAhead??0,p=Math.min(J.landmarkDetail,1),f=C[0];Y2.origin.setFromMatrixPosition(f.matrixWorld),f.getWorldDirection(Y2.direction);let x=K.filter((l)=>!(Date.now()<l.failed)&&!l.loading).map((l)=>[Math.sqrt(Y2.distanceSqToPoint(l.box.getCenter(i))),l]),d=x.sort((l,p1)=>l[0]-p1[0]).map((l)=>l[1]),y=x.map(([l,p1])=>[l/Math.max(p1.size,1),p1]).sort((l,p1)=>l[0]-p1[0]).slice(0,O).map((l)=>l[1]);if(j1.size>O){let l=null,p1=-1;for(let n1 of j1){let s1=n1.ahead;if(y.includes(n1)||n1.target===s1||n1.shown===s1||n1.fade?.to===s1||n1.fade?.from===s1)continue;let I2=Y2.distanceSqToPoint(n1.box.getCenter(i));if(I2>p1)p1=I2,l=n1}if(l){let n1=l.built.get(l.ahead);if(n1)U.remove(n1),u8(n1),l.built.delete(l.ahead);l.ahead=void 0,j1.delete(l)}}let H1=d.find((l)=>l.baked?.textureSize!==B&&l.prebaked?.textureSize!==B),X1=y.find((l)=>!l.built.has(p)&&!l.pending.has(p));b1=!b1;let s=X1&&(b1||!H1)?X1:H1;if(s){if(!s.module)return s.loading=!0,s.spec.load().then((l)=>{if(s.module=l.default,s.loading=!1,!S1)S1=c1(t)}).catch((l)=>{s.loading=!1,s.failed=Date.now()+30000,console.warn("Landmark module",s.spec.id,l)}),!0;if(s===H1){let l=P1(s,0,!0);if(l)s.prebaked=B1(s,l)}else{let l=P1(s,p);if(l)J2(s,p,l,!0)}return!0}return g1=!0,!1}function U1(J,B,O,p){if(R1(J,B,O)||O&&T1(J)){K2.delete(J),h1(J,B,O);return}if(J.shown===null&&J.hidden&&!J.fade){let f=[...J.built.keys()].filter((d)=>d!=="prev").sort((d,y)=>Math.abs(d-B)-Math.abs(y-B)),x=O&&J1(J)?"far":f.length?f[0]:J1(J)?"far":null;if(x!==null)J.target=x,n(J,x)}if(K2.set(J,{detail:B,far:O,priority:p}),!S1)S1=c1(t)}function z1(J){if(J.shown===null)return;J.target=null;let B=a.delete(J);J.fade=null;for(let O of J.built.values())B||=O.visible,O.visible=!1,O.userData.fade?.value.set(0,1);if(J.baked)B=I(J,!1)||B;if(J.shown=null,B)M()}let C=null;function b(J,B,O){if(C=[J,B,O],!F1.equals(J.matrixWorld)||J.zoom!==q1)F1.copy(J.matrixWorld),q1=J.zoom,k=performance.now(),g1=!1;P.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),G.setFromProjectionMatrix(P);let p=O2();for(let f of K){if(!G.intersectsBox(f.box)){K2.delete(f),z1(f);continue}let x=f.size*B.clientHeight/O,d=f.target??f.shown,y=d!==null&&d!=="far",H1=x<=(y?138.5:140),X1=Math.min(p.landmarkDetail,x>(d===2?515:520)?2:x>(y?138.5:140)?1:0);if(f.module){U1(f,X1,H1,x);continue}if(f.loading||Date.now()<f.failed)continue;f.loading=!0,f.spec.load().then((s)=>{if(f.module=s.default,f.loading=!1,C)b(...C)}).catch((s)=>{f.loading=!1,f.failed=Date.now()+30000,console.warn("Landmark module",f.spec.id,s)})}if(!S1&&!g1)S1=c1(t)}$8(()=>{let J=O2();g1=!1;for(let B of K){for(let[O,p]of B.built)if(O>J.landmarkDetail){if(U.remove(p),u8(p),B.built.delete(O),B.shown===O)B.shown=null}for(let O of B.pending.keys())if(O>J.landmarkDetail)B.pending.delete(O)}if(C)b(...C)});let v=new WeakMap;return{update:b,motion(J){if(G1=J,!J&&!S1&&(K2.size||Q1||!g1))S1=c1(t)},bakes(){let J=0,B=new Set,O=[];for(let p of j1){let f=J;p.built.get(p.ahead)?.traverse((x)=>{if(!x.isMesh)return;if(!B.has(x.geometry)){B.add(x.geometry);for(let y of Object.values(x.geometry.attributes))J+=y.array.byteLength;J+=x.geometry.index?.array.byteLength||0}let d=x.material.uniforms?.map?.value;if(d?.image&&!B.has(d))B.add(d),J+=d.image.width*d.image.height*4}),O.push(p.spec.id+":"+((J-f)/1e6).toFixed(1))}return{done:g1,ahead:j1.size,aheadMB:+(J/1e6).toFixed(1),list:O.join(" "),prebaked:K.filter((p)=>p.prebaked).length,baked:K.filter((p)=>p.baked).length,total:K.length,queued:K2.size,painting:Boolean(Q1)}},state(){let J=C;if(!J)return[];return K.filter((B)=>G.intersectsBox(B.box)).map((B)=>({id:B.spec.id,shown:B.shown,pixels:Math.round(B.size*J[1].clientHeight/J[2]),queued:K2.has(B),built:[...B.built.keys()],painting:Q1?.entry===B,hidden:B.hidden,batch:W[B.slot],fade:B.fade&&[B.fade.from,B.fade.to,B.fade.voxels||""].join(">"),levels:B.spec.replaces.map((O)=>B.region.architecture.level?.(O)).join(","),target:B.target,prebaked:Boolean(B.prebaked)}))},top(J){let B=K.find((p)=>p.spec.place===J||p.spec.replaces.includes(J)||p.spec.clip?.model===J),O=B&&[...B.built.values()].find((p)=>p.visible);if(!O)return null;if(!v.has(O))v.set(O,new y1.Box3().setFromObject(O).max.y);return v.get(O)},pick(J){let B=J.intersectObjects(U.children.filter((O)=>O.visible),!0);for(let O of B){let p=O.object.userData.landmark;if(O.object.userData.batch){if(p=K[O.object.geometry.attributes.slot.getX(O.face.a)],!p||W[p.slot])continue}if(!p)continue;let f=p.spec.place||p.spec.replaces[0]||p.spec.clip?.model;if(f)return{id:f,distance:O.distance}}},group:U}}import*as i1 from"three";var c5=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var G0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],A3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],d5=800,f3=c8+0.25,l5=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),L8={...E1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},y3=1.3,o5=Math.log(1.15),U0=`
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
    float cards=treeForce<0.?1.-smoothstep(c,c*${y3},span):treeForce;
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
${t2}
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
// Card mean / hull mean per species (display values, both lit at 10:00 in late September).
vec3 hullTint(float s){
  if(s<.5)return vec3(.97,1.01,1.);      // 国槐
  if(s<1.5)return vec3(1.04,.98,1.19);   // 毛白杨
  if(s<2.5)return vec3(1.21,1.14,1.05);  // 银杏
  if(s<3.5)return vec3(.96,.98,.91);     // 元宝枫
  if(s<4.5)return vec3(1.36,1.34,1.30);  // 旱柳
  if(s<5.5)return vec3(1.06,1.07,.94);   // 油松
  if(s<6.5)return vec3(1.29,1.24,1.43);  // 白皮松
  if(s<7.5)return vec3(1.);              // 桧柏
  if(s<8.5)return vec3(1.47,1.30,1.70);  // 雪松
  if(s<9.5)return vec3(.96,.93,.95);     // 玉兰 / 海棠
  return vec3(1.);                       // 法桐 (not in the measured frames)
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
  // Hulls take their card crown's mean tone at every span, per species (measured at the fade
  // spans with both looks forced, r64: 旱柳 cards ≈ 37 % brighter than their hull, 雪松 and 白皮松
  // paler and bluer), so neither the dissolve nor a crown joining the card set changes its colour.
  if(vKind>1.5&&vKind<2.5)color*=hullTint(vSpecies);
  DISCARD(fadeCut)
  gl_FragColor=vec4(color,frameAlpha(vWorld.y));
}`;async function Q7($){let Z=await y2("art/3d/"+$,{read:"blob"});return new Response(Z.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function B7($,Z,Y){let M=Z.templates[Y],Q=M.vertexCount,N=M.vertexOffset*16,H=new DataView($),U=new Float32Array(Q*3),G=new Int8Array(Q*3),P=new Uint16Array(Q*2),K=new Uint8Array(Q),V=new Uint8Array(Q),W=new Uint8Array(Q);for(let F=0;F<Q;F++){let T=N+F*16;for(let S=0;S<3;S++)U[3*F+S]=H.getInt16(T+2*S,!0)/64,G[3*F+S]=H.getInt8(T+6+S);K[F]=H.getUint8(T+9),P[2*F]=H.getUint16(T+10,!0),P[2*F+1]=H.getUint16(T+12,!0),V[F]=H.getUint8(T+14),W[F]=H.getUint8(T+15)}let D=new i1.BufferGeometry;return D.setAttribute("position",new i1.BufferAttribute(U,3)),D.setAttribute("normal",new i1.BufferAttribute(G,3,!0)),D.setAttribute("uv",new i1.BufferAttribute(P,2,!0)),D.setAttribute("kind",new i1.BufferAttribute(K,1)),D.setAttribute("drop",new i1.BufferAttribute(V,1)),D.setAttribute("ao",new i1.BufferAttribute(W,1)),D.setIndex(new i1.BufferAttribute(new Uint16Array($,Z.vertexBytes+M.indexOffset*2,M.indexCount),1)),D}function H7($){let Z=$.attributes.kind.array,Y=$.attributes.position.array,M=$.index.array,_=[],Q=[];for(let W=0;W<Z.length;W++)if(Z[W]===2)Q.push(W);for(let W=0;W<M.length;W+=3)if(Z[M[W]]===4)_.push(M[W],M[W+1],M[W+2]);if(Q.length<8)return null;let N=0,H=0,U=Q[0],G=Q[0];for(let W of Q){if(N+=Y[W*3],H+=Y[W*3+2],Y[W*3+1]>Y[U*3+1])U=W;if(Y[W*3+1]<Y[G*3+1])G=W}N/=Q.length,H/=Q.length;let P=[,,,,,,].fill(-1),K=[,,,,,,].fill(-1);for(let W of Q){if(W===U||W===G)continue;let D=Y[W*3]-N,F=Y[W*3+2]-H,T=D*D+F*F,S=Math.floor((Math.atan2(F,D)/Math.PI+1)*3)%6;if(T>K[S])K[S]=T,P[S]=W}let V=P.filter((W)=>W>=0);if(V.length<3)return null;for(let W=0;W<V.length;W++){let D=V[W],F=V[(W+1)%V.length];_.push(U,D,F,G,F,D)}return _}function N7($,Z,Y){let Q=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],N=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],H=[150,170,230,230,170,150],U=[0.5,0.75,0.5,0.6666666666666666],G=[],P=[],K=[],V=[],W=[],D=[],F=[],T=[];for(let L of $){let q=0,z=Math.abs(Math.sin(L[0][0]*12.9898+L[0][1]*78.233)*43758.5453)%1;for(let w=0;w<L.length;w++){let[j,a]=L[w],[u,J1]=L[Math.max(0,w-1)],[Z1,h]=L[Math.min(L.length-1,w+1)],n=Z1-u,K1=h-J1,E=Math.hypot(n,K1)||1;if(n/=E,K1/=E,w)q+=Math.hypot(j-u,a-J1);let B1=K1,Y1=-n,N1=Z(j,a),Q1=U[0]+(U[1]-U[0])*Math.abs(q/4%2-1),P1=G.length/3;if(Q.forEach(([_1,T1],R1)=>{G.push(j+B1*_1,N1+T1,a+Y1*_1),P.push(Math.round(B1*N[R1][0]*127),Math.round(N[R1][1]*127),Math.round(Y1*N[R1][0]*127)),K.push(Math.round(Q1*65535),Math.round((U[2]+(U[3]-U[2])*R1/5)*65535)),V.push(2),W.push(0),D.push(H[R1]),F.push(6,z,1)}),w)for(let _1=0;_1<5;_1++){let T1=P1-6+_1,R1=P1+_1;T.push(T1,R1,T1+1,T1+1,R1,R1+1)}}}let S=new i1.BufferGeometry;S.setAttribute("position",new i1.BufferAttribute(new Float32Array(G),3)),S.setAttribute("normal",new i1.BufferAttribute(new Int8Array(P),3,!0)),S.setAttribute("uv",new i1.BufferAttribute(new Uint16Array(K),2,!0)),S.setAttribute("kind",new i1.BufferAttribute(new Uint8Array(V),1)),S.setAttribute("drop",new i1.BufferAttribute(new Uint8Array(W),1)),S.setAttribute("ao",new i1.BufferAttribute(new Uint8Array(D),1)),S.setAttribute("treeInfo",new i1.BufferAttribute(new Float32Array(F),3)),S.setIndex(new i1.BufferAttribute(new Uint32Array(T),1)),S.computeBoundingSphere();let I=new i1.Mesh(S,Y);return I.renderOrder=f3,I.layers.enable(3),I}function I0($,Z,Y,M,_,Q,N=new Set,H=[]){let U=new i1.Group;$.add(U);let G=new Set(c5.map(([i,$1])=>i+","+$1)),P=(i)=>u5.some(([$1,U1,z1])=>(i[1]-$1)**2+(i[2]-U1)**2<z1*z1),K=[],V=[];Z.forEach((i,$1)=>{if(!G.has(i[1]+","+i[2])&&!P(i)&&!N.has(i))K.push(i),V.push(Number(_[$1])||0)});let W=new Uint8Array(K.length),D=new Uint8Array(K.length),F=new i1.ShaderMaterial({uniforms:L8,vertexShader:U0,fragmentShader:D0,side:i1.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:i1.EqualDepth,depthWrite:!1}),T=new i1.ShaderMaterial({uniforms:L8,vertexShader:U0,fragmentShader:D0,side:i1.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),S=new i1.ShaderMaterial({uniforms:L8,vertexShader:U0,fragmentShader:D0,side:i1.DoubleSide}),I=new i1.Object3D,L=new Map,q=new Map,z=!1,w,j=A3[O2().treeDetail]||A3[2],a=[],u=!1,J1=null,Z1=0,h=null,n=!1,K1=()=>!O2().treeDetail;L8.treeClumps.value=K1()?0:1;let E=new Set,B1=0,Y1=0,N1=0,Q1=0,P1=new Map,_1=new Float32Array(K.length),T1=(i)=>Math.abs(Math.round(i[1]*7+i[2]*13))%2,R1=(i)=>Math.abs(Math.sin(i[1]*12.9898+i[2]*78.233)*43758.5453)%1,h1=(i)=>{let[,$1,U1,z1]=i;return I.position.set($1,M($1,U1),U1),I.rotation.set(0,Math.abs($1*19+U1*37)%6.28,0),I.scale.setScalar(z1),I.updateMatrix(),I.matrix};function J2(i){let $1=V[i];return $1===1?5:$1===2?7:$1===3?4:$1===4?2:$1===5?9:0}let o1=f8.then(()=>Promise.all([Q7("trees-species.bin.gz"),y2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((i)=>i.ok?i.json():null).catch(()=>null),F8(()=>e2("art/3d/tree-atlas.webp")),r8()])).then(([i,$1,U1,z1])=>{z1.flipY=!1,z1.anisotropy=4,z1.generateMipmaps=!0,z1.minFilter=i1.LinearMipmapLinearFilter,L8.treeAtlas.value=z1,L8.treeBark.value=$1.barkCells.map((x)=>new i1.Vector4(...x));let C=new Map;Z.forEach((x,d)=>C.set(x,d)),K.forEach((x,d)=>{let y=U1?.species?.[C.get(x)];W[d]=y===void 0?J2(d):parseInt(y,36),D[d]=U1?.paint?.[C.get(x)]==="1"?16:0;let H1=U1?.scale?.[C.get(x)];if(H1)K[d]=[x[0],x[1],x[2],H1]});let b=K.map((x)=>x[3]).sort((x,d)=>x-d),v=b[b.length>>1]||1;K.forEach((x,d)=>{let y=Math.abs(Math.sin(x[1]*39.3468+x[2]*11.135)*24634.6345)%1;_1[d]=Math.min(1.1,Math.max(0.93,Math.sqrt(x[3]/v)))*(0.97+0.15*y)});let J=new Map,B=(x)=>{if(!J.has(x))J.set(x,B7(i,$1,x));return J.get(x)},O=(x,d)=>{let y=0,H1=0,X1=0,s=x.map((l2)=>{let b2=B(G0[W[l2]]+(d?"-farlow-":"-far-")+T1(K[l2]));return y+=b2.attributes.position.count,H1+=b2.index.count,b2.userData.coarse??=H7(b2)||Array.from(b2.index.array),X1+=b2.userData.coarse.length,b2}),l=new Float32Array(y*3),p1=new Int8Array(y*3),n1=new Uint16Array(y*2),s1=new Uint8Array(y),I2=new Uint8Array(y),L1=new Uint8Array(y),A1=new Float32Array(y*3),W2=new Uint32Array(H1),L2=new Uint32Array(X1),j2=new Map,R2=0,M8=0,Q2=0;x.forEach((l2,b2)=>{let w2=s[b2],B8=w2.attributes.position.count,X2=h1(K[l2]).elements,h2=w2.attributes.position.array,c2=w2.attributes.normal.array,k8=W[l2],w8=R1(K[l2]);for(let p2=0,Z2=3*R2;p2<B8;p2++,Z2+=3){let G8=h2[3*p2],d2=h2[3*p2+1],R8=h2[3*p2+2];l[Z2]=X2[0]*G8+X2[4]*d2+X2[8]*R8+X2[12],l[Z2+1]=X2[1]*G8+X2[5]*d2+X2[9]*R8+X2[13],l[Z2+2]=X2[2]*G8+X2[6]*d2+X2[10]*R8+X2[14];let _8=c2[3*p2],H8=c2[3*p2+1],i2=c2[3*p2+2],E8=X2[0]*_8+X2[4]*H8+X2[8]*i2,q8=X2[1]*_8+X2[5]*H8+X2[9]*i2,e=X2[2]*_8+X2[6]*H8+X2[10]*i2,V1=127/(Math.hypot(E8,q8,e)||1);p1[Z2]=Math.round(E8*V1),p1[Z2+1]=Math.round(q8*V1),p1[Z2+2]=Math.round(e*V1),A1[Z2]=k8,A1[Z2+1]=w8,A1[Z2+2]=1}n1.set(w2.attributes.uv.array,R2*2),s1.set(w2.attributes.kind.array,R2),I2.set(w2.attributes.drop.array,R2),L1.set(w2.attributes.ao.array,R2);for(let p2=0;p2<w2.index.count;p2++)W2[M8+p2]=w2.index.array[p2]+R2;for(let p2 of w2.userData.coarse)L2[Q2++]=p2+R2;j2.set(l2,{start:R2,count:B8,template:w2}),R2+=B8,M8+=w2.index.count});let x2=new i1.BufferGeometry;x2.setAttribute("position",new i1.BufferAttribute(l,3)),x2.setAttribute("normal",new i1.BufferAttribute(p1,3,!0)),x2.setAttribute("uv",new i1.BufferAttribute(n1,2,!0)),x2.setAttribute("kind",new i1.BufferAttribute(s1,1)),x2.setAttribute("drop",new i1.BufferAttribute(I2,1)),x2.setAttribute("ao",new i1.BufferAttribute(L1,1)),x2.setAttribute("treeInfo",new i1.BufferAttribute(A1,3)),x2.setIndex(new i1.BufferAttribute(W2,1));let k2=new i1.Mesh(x2,S);k2.renderOrder=f3,k2.layers.enable(3),k2.userData.full=x2.index,k2.userData.coarse=new i1.BufferAttribute(L2,1),x2.computeBoundingSphere();for(let l2 of j2.values())l2.mesh=k2;return{mesh:k2,refs:j2}},p=()=>{let x=new Map;return K.forEach((d,y)=>{let H1=[Math.floor(d[1]/d5),Math.floor(d[2]/d5)].join("/");if(!x.has(H1))x.set(H1,[]);x.get(H1).push(y)}),[...x.values()]},f=(x,d)=>{for(let y of a)U.remove(y),y.geometry.dispose();a=[],L.clear(),u=d,J1=null;for(let{mesh:y,refs:H1}of x){if(n)y.geometry.setIndex(y.userData.coarse);U.add(y),a.push(y);for(let[X1,s]of H1)L.set(X1,s)}for(let y of G1)K2(y,!1);for(let y of E)if(P1.has(y))m1(y,P1.get(y));else K2(y,!1)};if(h=(x,d=!1)=>{let y=++Z1,H1=p();if(!d){f(H1.map((l)=>O(l,x)),x);return}let X1=[];J1=x;let s=()=>{if(y!==Z1){for(let l of X1)l.mesh.geometry.dispose();return}if(X1.push(O(H1[X1.length],x)),X1.length<H1.length){l5(s);return}f(X1,x),Y()};l5(s)},h(K1()),H.length)U.add(N7(H,M,S));for(let x of G0)for(let d of[0,1]){let y=x+"-near-"+d,H1=B(y).clone();H1.setAttribute("treeInfo",new i1.InstancedBufferAttribute(new Float32Array(Math.max(3*A3[2].count,j.count)*3),3));let X1=new i1.InstancedMesh(H1,F,Math.max(3*A3[2].count,j.count));X1.renderOrder=f3,X1.layers.enable(3),X1.count=0,X1.frustumCulled=!1;let s=new i1.InstancedMesh(H1,T,X1.instanceMatrix.count);s.instanceMatrix=X1.instanceMatrix,s.renderOrder=f3-0.01,s.layers.enable(3),s.count=0,s.visible=!1,s.frustumCulled=!1,X1.userData.pre=s,U.add(s,X1),q.set(y,X1)}if(z=!0,Y(),Q?.(),S1)I1(S1);if(w)c1(...w)}).catch((i)=>console.warn("Trees",i));function K2(i,$1){let{mesh:U1,start:z1,count:C}=L.get(i),b=U1.geometry.attributes.kind,v=L.get(i).kinds??=b.array.slice(z1,z1+C);if($1)b.array.set(v,z1);else b.array.fill(9,z1,z1+C);b.addUpdateRange(z1,C),b.needsUpdate=!0}let S1=null,G1=new Set,k=(i)=>{let $1=i[1]-S1.x,U1=i[2]-S1.z,z1=$1*S1.dx+U1*S1.dz;return z1>-(S1.back??S1.r)&&z1<S1.length&&Math.abs($1*S1.dz-U1*S1.dx)<S1.r+3.4*i[3]};function I1(i){if(S1=i,!z)return;for(let $1 of G1)if(!E.has($1))K2($1,!0);if(G1=new Set,S1)K.forEach(($1,U1)=>{if(k($1)){if(G1.add(U1),!E.has(U1))K2(U1,!1)}});if(B1=0,w)c1(...w);Y()}let F1=(i)=>Math.max(1,Math.round(j.span*_1[i])),q1=1.24;function m1(i,$1){let{mesh:U1,start:z1,count:C}=L.get(i),b=U1.geometry.attributes.treeInfo,v=$1?-$1:1;for(let J=z1;J<z1+C;J++)b.array[3*J+2]=v;b.addUpdateRange(3*z1,3*C),b.needsUpdate=!0}function c1(i,$1,U1=w?.[2]){if(w=[i.clone(),$1,U1],!z)return;let{flat:z1,radius:C}=j,b=U1?Math.sin(U1.azimuth):0,v=U1?Math.cos(U1.azimuth):0,J=U1?Math.sin(U1.pitch):1,B=U1?Math.cos(U1.pitch):0,O=U1&&!z1?(L1)=>{let A1=L1[1]-i.x,W2=L1[2]-i.z;return Math.hypot(A1*v-W2*b,(A1*b+W2*v)*J-5.5*L1[3]*B)}:(L1)=>Math.hypot(L1[1]-i.x,L1[2]-i.z),p=12+0.2*$1,f=$1*(U1?.aspect||1)/2,x=$1/2,d=U1&&!z1?(L1)=>{let A1=L1[1]-i.x,W2=L1[2]-i.z;return Math.max(0,Math.abs(A1*v-W2*b)-f,Math.abs((A1*b+W2*v)*J-5.5*L1[3]*B)-x)}:()=>0,y=j.span*q1*y3,H1=z1?()=>$1<=j.span:(L1)=>$1<y*(E.has(L1)?1.5:1.25),X1=U1?.aspect||1,s=U1&&!z1?(L1)=>{let A1=L1[1]-i.x,W2=L1[2]-i.z;return Math.max(Math.abs(A1*v-W2*b)/X1,Math.abs((A1*b+W2*v)*J-5.5*L1[3]*B))}:O,l=K.map((L1,A1)=>[z1?O(L1):s(L1),A1,d(L1)]).filter(([L1,A1,W2])=>!G1.has(A1)&&H1(A1)&&(!z1||L1<C)&&W2<(E.has(A1)?2*p:p)).sort((L1,A1)=>E.has(A1[1])-E.has(L1[1])||L1[0]-A1[0]),p1=l.filter((L1)=>L1[2]===0);N1=p1.length,l.length=Math.min(l.length,3*j.count);let n1=(L1)=>(L1[1]-i.x)*b+(L1[2]-i.z)*v;l.sort(U1&&!z1?(L1,A1)=>n1(K[A1[1]])-n1(K[L1[1]]):(L1,A1)=>L1[0]-A1[0]);let s1=new Set(l.map(([,L1])=>L1));if(!z1){let L1=Math.exp(Math.round(Math.log($1)/o5)*o5),A1=L8.treeShadowSpan.value;if(L1!==A1){let W2=(L2)=>[...P1.values()].some((j2)=>L2>j2&&L2<j2*y3);if(L8.treeShadowSpan.value=L1,W2(A1)||W2(L1))Y1++,Y()}}if(Math.abs($1-B1)<B1*0.12&&s1.size===E.size&&[...s1].every((L1)=>E.has(L1)))return;for(let L1 of E)if(!s1.has(L1)){if(P1.has(L1))m1(L1,0),P1.delete(L1);K2(L1,!G1.has(L1))}for(let L1 of q.values())L1.count=0,L1.visible=!1;let I2=new Set;for(let[L1,A1]of l){let W2=K[A1],L2=q.get(G0[W[A1]]+"-near-"+T1(W2)),j2=L2.geometry.attributes.treeInfo;if(L2.count>=L2.instanceMatrix.count)continue;let R2=j.detail;if(z1){if(!E.has(A1))K2(A1,!1)}else{let M8=F1(A1),Q2=E.has(A1)?P1.get(A1):void 0,x2=Math.max(1,Math.floor($1/y3)),k2=Q2??M8;if(Q2===void 0&&x2<M8&&B1>0)k2=x2,t.add(A1);if(P1.get(A1)!==k2)m1(A1,k2),P1.set(A1,k2);R2+=2+k2,j1.set(A1,[L2,L2.count])}L2.visible=!0,I2.add(A1),j2.setXYZ(L2.count,W[A1]+D[A1],R1(W2),R2),j2.needsUpdate=!0,L2.setMatrixAt(L2.count++,h1(W2)),L2.instanceMatrix.needsUpdate=!0}for(let L1 of E)if(!I2.has(L1)&&s1.has(L1)){if(P1.has(L1))m1(L1,0),P1.delete(L1);K2(L1,!0)}for(let L1 of q.values())L1.userData.pre.count=L1.count,L1.userData.pre.visible=L1.visible;if(Q1=p1.filter((L1)=>!I2.has(L1[1])).length,E=I2,B1=$1,Y1++,Y(),t.size&&!b1)b1=setTimeout(Y2,g1)}let t=new Set,j1=new Map,g1=60,b1=0;function Y2(){b1=0;let i=w?.[1];for(let $1 of t){let U1=j1.get($1);if(!E.has($1)||!U1||!i){t.delete($1);continue}let z1=F1($1),C=P1.get($1)??z1,b=C>=i?z1:Math.min(z1,Math.max(C+1,Math.round(C*1.04)));if(b>=z1)b=z1,t.delete($1);m1($1,b),P1.set($1,b);let[v,J]=U1,B=v.geometry.attributes.treeInfo;B.setZ(J,j.detail+2+b),B.needsUpdate=!0}if(t.size)b1=setTimeout(Y2,g1);else Y1++;Y()}if($8((i,$1)=>{j=A3[$1.treeDetail]||A3[2],B1=0,L8.treeClumps.value=$1.treeDetail>0?1:0;let U1=!$1.treeDetail;if(h){if(U1===u)Z1++,J1=null;else if(U1!==J1)h(U1,!0)}if(w)c1(...w)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:L8,stats:()=>({kept:K.length,shown:E.size,wanted:N1,hullIn:Q1,rising:t.size,fading:P1.size,shadowSpan:L8.treeShadowSpan.value,c:[...P1.values()].sort((i,$1)=>i-$1)})};return{group:U,update:c1,get version(){return Y1},loaded:o1.then(()=>{},()=>{}),coarse(i){if(i===n)return;n=i;for(let $1 of a)$1.geometry.setIndex(i?$1.userData.coarse:$1.userData.full)},cut(i){if(i!==S1&&(i||S1))I1(i)},season(i,$1){if($1!==void 0)L8.treeDay.value=$1},renderShadow(i,$1,U1){if(!z)return;let z1=U1.layers.mask,C=$1.background,b=i.autoClear;L8.treeDepth.value=1,U1.layers.set(3),$1.background=null,i.autoClear=!1,i.render($1,U1),L8.treeDepth.value=0,U1.layers.mask=z1,$1.background=C,i.autoClear=b}}}var n5=()=>n2.tier!=="low",V7="2",u3=new Map;function W7($,Z){if(!u3.has($))u3.set($,y2($+"facade-layout.json"+i5(Z),{tries:3}).catch((Y)=>{throw u3.delete($),Y}));return u3.get($)}var i5=($)=>($?$+"&":"?")+"atlas="+V7;async function A0($,Z,Y,M){let _=["colour"+Y,"mask"+Y,...$.includes("tsinghua")?[]:["sky"]],[Q,...N]=await Promise.all([W7($,Z),..._.map((H)=>F8(()=>e2($+"facade-"+H+".webp"+i5(Z),{priority:M}),{tries:3}))]);for(let H of N)H.anisotropy=4;return{textures:N,layout:Q}}var s5="orbit-worker.js?v=overview11";async function L0($,Z){let Y=globalThis.campusWorkers?.pop()||null;if(!Y&&typeof Worker==="function")Y=new Worker(s5),Y.onerror=(K)=>{K.preventDefault?.(),Y.failed=!0};let M=await Z,_=M.geometryRevision?"?v="+encodeURIComponent(M.geometryRevision):"",Q=$+"campus.bin.gz"+_,N=()=>y2(Q,{read:"blob",options:{cache:"reload"},tries:3}),H=V3($+"campus-first.bin.gz"),U=y2(H||Q,{read:"blob",fetcher:X8}).then((K)=>({blob:K}),(K)=>({error:K}));return{catalog:M,geometry:U,appearance:()=>A0($,_,"-preview").then((K)=>({atlas:K,full:!1}),()=>A0($,_,"").then((K)=>({atlas:K,full:!0}))).catch((K)=>{return console.warn("Building appearance",$,K),null}),revision:_,reload:N,full:H?()=>y2(Q,{read:"blob",tries:3}):null,worker:Y}}function M7($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function _0($,Z,Y,M,_,Q,N,H,U=()=>""){let{catalog:G,revision:P}=Z,K=G.models,V=q5($,G,N,Q,Y),W=new Uint8Array(K.length),D=new M1.DataTexture(W,K.length,1,M1.RedFormat,M1.UnsignedByteType);D.needsUpdate=!0;let F=new M1.TextureLoader,T=()=>n2.tier==="low"?1:4,S=F.load("art/3d/materials-preview.webp",Y);S.anisotropy=T();let I=new M1.DataTexture(Uint8Array.from(K.flatMap((A)=>[$0[A.id]||0,Math.round(255*M7(U(A.id)))])),K.length,1,M1.RGFormat);I.needsUpdate=!0;let L=(A)=>K.flatMap((g)=>g[A]?[...g[A].map((m)=>Math.min(255,Math.round(m*128))),255]:[0,0,0,0]),q=K.flatMap((A)=>A.roofSw!==void 0?[A.roofSw,0,0,255]:[0,0,0,0]),z=new M1.DataTexture(Uint8Array.from([...L("tone"),...L("roofTone"),...q]),K.length,3,M1.RGBAFormat);z.needsUpdate=!0;let w=!1,j=!1,a=K.some((A)=>$0[A.id]),u={...Q,...M5,...z5(K,N),finishes:{value:I},tones:{value:z},masonry:{value:S},masonryReady:{value:0},palette:{value:S},paletteNormal:{value:S},paletteDetail:{value:0},visibility:{value:D},count:{value:K.length},clipLo:{value:Array.from({length:8},()=>new M1.Vector3)},clipHi:{value:Array.from({length:8},()=>new M1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},J1=new Float32Array(K.length*8),Z1=new Set(i8.flatMap((A)=>A.replaces||[]));for(let[A,g]of K.entries())J1.set(g.bounds.slice(0,3),A*8),J1[A*8+3]=Z1.has(g.id)?1:0,J1.set(g.bounds.slice(3).map((m,o)=>Math.max(0.01,m-g.bounds[o])),A*8+4);let h=new M1.DataTexture(J1,2,K.length,M1.RGBAFormat,M1.FloatType);h.needsUpdate=!0,Object.assign(u,{boxTexture:{value:h},facadeCrisp:{value:n5()},faceColour:{value:S},faceMask:{value:S},faceSky:{value:S},faceColourPrev:{value:S},faceMaskPrev:{value:S},faceSwap:{value:1},faceSkyWeight:{value:new M1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:S},faceGutter:{value:2},faceAtlas:{value:new M1.Vector2(1,1)}});let n=new Map;$8(()=>{u.facadeCrisp.value=n5(),n.clear(),S.anisotropy=T(),S.needsUpdate=!0,Y()});function K1(A,g,m){if(Date.now()<(n.get(A)||0))return;n.set(A,1/0),e2(g,{priority:"low",flipY:!0}).then((o)=>{if(s){o.dispose();return}o.anisotropy=T(),m(o),Y()},()=>n.set(A,Date.now()+30000))}let E=!1,B1=0;function Y1(A){if(A.value>0)return;let g=performance.now();A.value=0.001;let m=(o)=>{if(s)return;let C1=Math.min(1,Math.max(0,(o-g)/450));if(A.value=Math.max(0.001,1-(1-C1)*(1-C1)*(1-C1)),Y(),C1<1)requestAnimationFrame(m)};requestAnimationFrame(m)}function N1({textures:[A,g,m],layout:o}){if(u.faceReady.value){if(u.faceColourPrev.value!==S)u.faceColourPrev.value.dispose(),u.faceMaskPrev.value.dispose();if(u.faceColourPrev.value=u.faceColour.value,u.faceMaskPrev.value=u.faceMask.value,u.faceSky.value!==S)u.faceSky.value.dispose();let C1=performance.now(),O1=[u.faceColour.value,u.faceMask.value];u.faceSwap.value=0;let x1=(B2)=>{if(s)return;let u1=Math.min(1,Math.max(0,(B2-C1)/450));if(u.faceSwap.value=1-(1-u1)*(1-u1)*(1-u1),Y(),u1<1)return requestAnimationFrame(x1);if(u.faceColourPrev.value===O1[0]){for(let r1 of O1)r1.dispose();u.faceColourPrev.value=u.faceMaskPrev.value=S}};requestAnimationFrame(x1)}if(u.faceRects.value===S){let C1=new Map(o.ids.map((B2,u1)=>[B2,u1])),O1=new Float32Array(K.length*20);for(let[B2,u1]of K.entries()){let r1=C1.get(u1.id);if(r1!==void 0)O1.set(o.rects.slice(r1*20,r1*20+20),B2*20)}let x1=new M1.DataTexture(O1,5,K.length,M1.RGBAFormat,M1.FloatType);x1.needsUpdate=!0,u.faceRects.value=x1,u.faceAtlas.value.set(...o.size),u.faceGutter.value=o.gutter}u.faceColour.value=A,u.faceMask.value=g,u.faceSky.value=m||S,Y1(u.faceReady)}function Q1(A,g=!1){let m=A?N.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(g)m.SOLID=1;return new M1.ShaderMaterial({side:M1.DoubleSide,uniforms:u,defines:m,vertexShader:`
        attribute vec4 tint; attribute float owner;
        uniform sampler2D visibility,finishes,boxTexture,tones; varying float nearWeight; uniform float count; varying float finish,aboveBase,occupancy;
        varying vec4 wallTone,roofTone;
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;varying float roofSw,landmarked;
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
          wallTone=texture2D(tones,vec2((owner+.5)/count,1./6.))*vec4(vec3(255./128.),1.);
          roofTone=texture2D(tones,vec2((owner+.5)/count,.5))*vec4(vec3(255./128.),1.);
          #ifdef OVERVIEW
          vec4 roofRow=texture2D(tones,vec2((owner+.5)/count,5./6.));
          roofSw=roofRow.a>.5?floor(roofRow.r*255.+.5):-1.;
          #endif
          aboveBase=position.y-texture2D(boxTexture,vec2(.25,(owner+.5)/count)).y;
          #ifdef OVERVIEW
            if(nearWeight>=1.){gl_Position=vec4(3.,3.,3.,1.);return;}
            vec4 lowRow=texture2D(boxTexture,vec2(.25,(owner+.5)/count));
            vec3 low=lowRow.xyz;landmarked=lowRow.w;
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
        ${t2}
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;varying float roofSw,landmarked;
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
        uniform sampler2D faceColour,faceMask,faceSky,faceRects,faceColourPrev,faceMaskPrev;uniform float faceReady,faceGutter,faceSwap;uniform vec2 faceSkyWeight;uniform vec2 faceAtlas;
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
          #ifdef OVERVIEW
          // Decimation relabels roofs: glass (12, mirroring the sky pale blue) or tile (4-6) where
          // the detailed model has membrane or metal, so the roof changed when it took over (the
          // glass building south-east of the library: pale blue-grey tiles, then grey membrane).
          // Where the detailed roof is mostly membrane, concrete or panel (roofSw), the overview's
          // glass- and tile-labelled roof faces take that material. Tile roofs keep their labels
          // (relabelling glass to tile ribbed flat roofs), real glass roofs stay glass.
          if(roofSw>=0. && (roofSw<3.5 || roofSw>6.5) && n.y>.25 && aboveBase>3.5 && (sw==12. || sw>3.5 && sw<6.5))sw=roofSw;
          // A detailed roof of grey flat tile (6) whose overview lids carry glass, class 3 or tile
          // labels: their pale bluish tops kept their hue (the light-blue-roof exception below),
          // then turned grey membrane up close (燕东园, 614 -> 492 m). Those faces take the tile
          // class and the detailed model's own lid test (measured roof colour chroma < .13).
          bool tileLid=roofSw==6. && (sw==12. || sw==3. || sw==6.) && n.y>.6 && aboveBase>3.5;
          if(tileLid)sw=6.;
          #endif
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
          if(sw>3.5 && sw<6.5 && n.y>.25 && n.y<.95 && !tileLid)rgb*=.72;
          float atlasGlass=0.,atlasMatch=0.,atlasSlope=1.;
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
            if(faceSwap<1.)mask=mix(textureGrad(faceMaskPrev,sampleUV,dx,dy).rgb,mask,faceSwap);
            float gap=(mask.r-depth)*reach,tolerance=max(gap>0.?3.5:1.6,reach*.07);
            float match=mask.b*(1.-smoothstep(tolerance,tolerance*2.,abs(gap)))*step(.5,rect.z);
            // Walls hidden behind another part of the building in this side's projection (a
            // courtyard's far wing, a set-back storey) have no texels of their own, and the
            // decimated paint there is a patchwork of merged triangles (red and white wedges on
            // 老生物楼) that turned into windowed walls when the detailed model took over. They
            // borrow the front wall's texels instead: same storeys, same window rows.
            if(gap>0. && a.y<.3)match=max(match,mask.b*smoothstep(tolerance,tolerance*2.,gap)*step(.5,rect.z));
            vec3 face=textureGrad(faceColour,sampleUV,dx,dy).rgb;
            if(faceSwap<1.)face=mix(textureGrad(faceColourPrev,sampleUV,dx,dy).rgb,face,faceSwap);
            float pane=mask.g;
            // Roof slope of the detailed model under this roof texel: the top side's depth is its
            // height, so a central difference 1.6 m apart gives the gradient (n.y = atlasSlope).
            if(side==2. && n.y>.6 && n.y<.97 && mask.b>.5){
              vec2 ex=vec2(.8/boxSize.x,0.),ez=vec2(0.,.8/boxSize.z),o=(rect.xy+faceGutter)/faceAtlas;
              vec4 h=vec4(textureGrad(faceMask,o+inner*clamp(coord+ex,0.,1.),dx,dy).r,textureGrad(faceMask,o+inner*clamp(coord-ex,0.,1.),dx,dy).r,
                          textureGrad(faceMask,o+inner*clamp(coord+ez,0.,1.),dx,dy).r,textureGrad(faceMask,o+inner*clamp(coord-ez,0.,1.),dx,dy).r)*reach;
              vec2 grad=vec2(h.x-h.y,h.z-h.w)/1.6;
              atlasSlope=inversesqrt(1.+dot(grad,grad));
            }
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
            // Sky visibility of the detailed surface under this texel (tools/detail/appearance_faces.py):
            // the overview's flush shell faces the whole sky where the detailed model has recessed
            // glass, reveals, balconies, overhangs and light wells, which its renderer shades. It dims
            // ambient light and sky sheen, and as an open cone (V = sin² of its half-angle) blocks
            // the sun past that angle from the face normal. Then a promoted building keeps its tone.
            // faceSkyWeight (ambient, sun) is 0: same camera it cut the overview-vs-detailed error at
            // 393–614 m (library 2.38 -> 1.53 at 614 m with .6/.3), but every PKU zoom sweep got worse
            // (worst step 492 -> 393, library 5.26 -> 5.29 at .3/.15, 5.37 at .6/.3; 28楼 4.59 -> 4.66
            // / 4.82), on zoom-in steps only. Not the atlas level (full both ways), mips or landmarks.
            #ifndef PANES
            // Both weights 0 (every campus today): the shades stay exactly 1, so skip the fetch.
            if(faceSkyWeight.x>0. || faceSkyWeight.y>0.){
              float skyOpen=textureGrad(faceSky,sampleUV,dx,dy).r;
              float coneCos=sqrt(max(0.,1.-skyOpen)),sunCone=smoothstep(coneCos-.18,coneCos+.18,dot(n,envSun));
              facadeSkyShade=mix(1.,skyOpen,match*faceSkyWeight.x*(1.-landmarked));
              facadeSunShade=1.-.86*(1.-sunCone)*smoothstep(0.,.12,1.-skyOpen)*match*faceSkyWeight.y*(1.-landmarked);
            }
            #endif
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
          // Real slopes stay unmembraned, as on the detailed model (its lid test needs n.y > .9):
          // the 28楼 blocks' pale hipped ends turned mid-grey far out (201 -> 161 m).
          if(atlasSlope<.9 && atlasMatch>.5)lid=false;
          if(tileLid)lid=roofChroma<.13;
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
        }`})}let P1=Q1(!0),_1=Q1(!1),T1=Q1(!0,!0),R1=Q1(!1,!0);H0(_1),H0(R1);let h1=!1,J2=!1,o1=null;function K2(){if(J2||s)return;J2=!0;let A=new M1.BufferGeometry;A.setAttribute("position",new M1.Float32BufferAttribute(new Float32Array(9),3)),A.setAttribute("tint",new M1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),A.setAttribute("owner",new M1.Float32BufferAttribute(new Float32Array(3),1)),A.setAttribute("roofNormal",new M1.Int8BufferAttribute(new Int8Array(12),4,!0));let g=new M1.Group;g.add(new M1.Mesh(A,R1),new M1.Mesh(A,T1));for(let m of g.children)m.frustumCulled=!1;m8(g,()=>{if(A.dispose(),s)return;h1=!0,G1(),Y()})}let S1=()=>new Set(s1.map((A)=>A.owner));function G1(){if(!h1)return;let A=S1(),g=new Set;for(let O1 of X2.keys())g.add(O1);let m=(O1,x1)=>{let B2=!g.has(O1)&&W[O1]===255,u1=B2&&!A.has(O1)?R1:B2?F1(O1,x1):_1;if(!Array.isArray(u1)&&x1.geometry.groups.length)x1.geometry.clearGroups(),x1.geometry.userData.splitKey=null;if(x1.material!==u1){x1.material=u1;let r1=Array.isArray(u1)?_1:u1;for(let A2 of x1.children)if(A2.material===_1||A2.material===R1)A2.material=r1}};for(let[O1,x1]of b1)m(O1,x1);let o=Z2?.requested();if(o!=null&&Z2.showing(o))for(let O1 of Z2.meshes())m(o,O1);let C1=(O1)=>g.has(O1)||A.has(O1);if(o1)for(let[O1,x1]of g1.entries())I1(x1,o1[O1],C1);if(A1)I1(A1,null,C1,g.size+A.size)}let k=[T1,P1];function I1(A,g,m,o){let C1=A.geometry,O1=T1,x1=null,B2=g?g.some(m):o>0;if(B2&&!R2.size)O1=P1;else if(B2){O1=k,x1=[];let u1=(r1,A2)=>{let H2=R2.get(r1);if(!H2||!H2[1])return;let l1=x1.at(-1);if(l1&&l1[2]===A2&&l1[0]+l1[1]===H2[0])l1[1]+=H2[1];else x1.push([H2[0],H2[1],A2])};if(g)for(let r1 of g)u1(r1,m(r1)?1:0);else for(let r1 of R2.keys())u1(r1,m(r1)?1:0)}if(!x1&&!C1.groups.length){A.material=O1;return}if(C1.clearGroups(),x1)for(let[u1,r1,A2]of x1)C1.addGroup(u1,r1,A2);A.material=O1}function F1(A,g){let m=s1.slice(0,8).filter((x1)=>x1.owner===A).map((x1)=>x1.box),o=m.map((x1)=>x1.join(",")).join(";"),C1=g.geometry,O1=g.userData.split;if(O1?.key!==o){let x1=C1.getAttribute("position").array,B2=C1.index?.array,u1=B2?B2.length:C1.getAttribute("position").count,A2=[],H2=-1,l1=0,U8=(E2)=>{if(H2>=0&&H2<2&&E2>l1)A2.push([l1,E2-l1,H2])};for(let E2=0;E2<u1/3;E2++){let f2=B2?B2[E2*3]*3:E2*9,J8=B2?B2[E2*3+1]*3:E2*9+3,K3=B2?B2[E2*3+2]*3:E2*9+6,Y3=!0,Q3=!1;for(let F2 of m){let g8=!1,T8=!0;for(let N2=0;N2<3;N2++){let x8=x1[f2+N2],l8=x1[J8+N2],e8=x1[K3+N2];if(x8<F2[N2]-0.01&&l8<F2[N2]-0.01&&e8<F2[N2]-0.01||x8>F2[N2+3]+0.01&&l8>F2[N2+3]+0.01&&e8>F2[N2+3]+0.01)g8=!0;if(!(Math.min(x8,l8,e8)>F2[N2]+0.01&&Math.max(x8,l8,e8)<F2[N2+3]-0.01))T8=!1}if(T8){Q3=!0;break}if(!g8)Y3=!1}let f1=Q3?H2===1?1:2:Y3?0:1;if(f1!==H2)U8(E2*3),H2=f1,l1=E2*3}U8(u1);let D8=[];for(let E2 of A2){let f2=E2[2]===0&&E2[1]<3000?[E2[0],E2[1],1]:E2,J8=D8.at(-1);if(J8&&J8[2]===f2[2]&&f2[0]-J8[0]-J8[1]<=(f2[2]===1?3000:0))J8[1]=f2[0]+f2[1]-J8[0];else D8.push([...f2])}O1=g.userData.split={key:o,groups:D8,materials:O1?.materials||[R1,_1]}}if(C1.userData.splitKey!==o||!C1.groups.length){C1.clearGroups();for(let[x1,B2,u1]of O1.groups)C1.addGroup(x1,B2,u1);C1.userData.splitKey=o}return O1.materials}let q1=new M1.BufferGeometry;q1.setAttribute("position",new M1.Float32BufferAttribute(new Float32Array(9),3)),q1.setAttribute("tint",new M1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),q1.setAttribute("owner",new M1.Float32BufferAttribute(new Float32Array(3),1));let m1=new M1.Mesh(q1,P1);m1.frustumCulled=!1,$.add(m1);let c1,t=null,j1=0,g1=[],b1=new Map,Y2=new Map,i=new M1.Vector3,$1=new M1.Matrix4,U1=new M1.Frustum,z1=new M1.Frustum,C=new M1.Frustum,b=new M1.Matrix4,v=new M1.Vector3,J=new M1.Vector2,B=K.map((A)=>new M1.Box3(new M1.Vector3(...A.bounds.slice(0,3)),new M1.Vector3(...A.bounds.slice(3)))),O=B.map((A)=>A.getSize(new M1.Vector3).length()),p=new Map,f=3,x=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),d=new Set,y=[],H1=[],X1=new Set,s=!1,l=!1,p1=new Float64Array(K.length),n1=new Set,s1=[],I2=new Set;for(let A=0;A<K.length;A++){let g=K[A],m=Math.floor(g.origin[0]/180)+","+Math.floor(g.origin[2]/180);if(!Y2.has(m))Y2.set(m,[]);Y2.get(m).push({index:A,origin:g.origin,count:g.count,offset:g.offset,retint:g.retint,bounds:g.bounds})}function L1(A,g){let m=new M1.BufferGeometry;if(m.setAttribute("position",new M1.BufferAttribute(A.position,3)),m.setAttribute("tint",new M1.BufferAttribute(A.tint,4,!0)),m.setAttribute("owner",new M1.BufferAttribute(A.owner,1)),A.roof)m.setAttribute("roofNormal",new M1.BufferAttribute(A.roof,4,!0));if(A.index)m.setIndex(new M1.BufferAttribute(A.index,1));if(A.box&&A.box[0]<=A.box[3]){let C1=A.box;m.boundingBox=new M1.Box3(new M1.Vector3(C1[0],C1[1],C1[2]),new M1.Vector3(C1[3],C1[4],C1[5])),m.boundingSphere=m.boundingBox.getBoundingSphere(new M1.Sphere)}else x5(m,A.position);let o=new M1.Mesh(m,g);if(o.renderOrder=c8,g===P1)o.layers.enable(2),$.add(o);else m8(o,()=>{if(!o.userData.gone)$.add(o),Y()});return o}let A1=null,W2=!1;function L2(A,g,m){let o=new M1.BufferGeometry;o.setAttribute("position",new M1.BufferAttribute(A.position,3)),o.setAttribute("tint",new M1.BufferAttribute(A.tint,4,!0)),o.setAttribute("owner",new M1.BufferAttribute(A.owner,1));let C1=A.position;for(let[x1,[B2,u1]]of g.entries()){let r1=new M1.BufferGeometry;for(let l1 of["position","tint","owner"])r1.setAttribute(l1,o.getAttribute(l1));r1.setDrawRange(B2,u1);let A2=r1.boundingBox=new M1.Box3;if(m&&u1)A2.min.fromArray(m,x1*6),A2.max.fromArray(m,x1*6+3);else for(let l1=B2;l1<B2+u1;l1++)A2.expandByPoint(i.set(C1[l1*3],C1[l1*3+1],C1[l1*3+2]));r1.boundingSphere=A2.getBoundingSphere(new M1.Sphere);let H2=new M1.Mesh(r1,P1);H2.renderOrder=c8,H2.layers.enable(2),$.add(H2),g1.push(H2)}let O1=[...Y2.values()];if(O1.length===g.length)o1=O1.map((x1)=>x1.map((B2)=>B2.index));if(m){o.boundingBox=new M1.Box3;for(let x1 of g1)o.boundingBox.union(x1.geometry.boundingBox);o.boundingSphere=o.boundingBox.getBoundingSphere(new M1.Sphere)}else o.computeBoundingBox(),o.computeBoundingSphere();A1=new M1.Mesh(o,P1),A1.renderOrder=c8,A1.visible=!1,$.add(A1);for(let x1 of n1)x2(x1,!0);for(let x1 of new Set(s1.map((B2)=>B2.owner)))l2(x1)}let j2=new Map,R2=new Map;function M8(A=(g)=>K[g].count){R2.clear();let g=0;for(let m of Y2.values())for(let o of m){let C1=A(o.index);R2.set(o.index,[g,C1*3]),g+=C1*3}}M8();function Q2(A,g){let[m,o]=R2.get(g);A.addUpdateRange(m*3,o*3),A.needsUpdate=!0}function x2(A,g){if(!A1)return;let m=A1.geometry.getAttribute("position"),o=m.array,[C1,O1]=R2.get(A);if(g&&!j2.has(A)){if(!O1)return;j2.set(A,o.slice(C1*3,(C1+O1)*3));for(let x1=C1+1;x1<C1+O1;x1++)o.copyWithin(x1*3,C1*3,C1*3+3);Q2(m,A)}else if(!g&&j2.has(A))o.set(j2.get(A),C1*3),j2.delete(A),Q2(m,A)}let k2=new Map;function l2(A){if(!A1)return;let g=A1.geometry.getAttribute("position"),m=g.array,o=k2.get(A);if(o)o.idx.forEach((u1,r1)=>m.set(o.keep.subarray(r1*3,r1*3+3),u1*3)),k2.delete(A);let C1=s1.filter((u1)=>u1.owner===A).map((u1)=>u1.box),O1=[],[x1,B2]=R2.get(A);if(C1.length)for(let u1=x1;u1<x1+B2;u1+=3){let r1=(m[u1*3]+m[u1*3+3]+m[u1*3+6])/3,A2=(m[u1*3+1]+m[u1*3+4]+m[u1*3+7])/3,H2=(m[u1*3+2]+m[u1*3+5]+m[u1*3+8])/3;if(C1.some((l1)=>r1>l1[0]&&r1<l1[3]&&A2>l1[1]&&A2<l1[4]&&H2>l1[2]&&H2<l1[5]))O1.push(u1,u1+1,u1+2)}if(O1.length){let u1=new Float32Array(O1.length*3);O1.forEach((r1,A2)=>u1.set(m.subarray(r1*3,r1*3+3),A2*3));for(let r1=0;r1<O1.length;r1+=3){let A2=O1[r1]*3;for(let H2 of[O1[r1+1],O1[r1+2]])m.set(m.subarray(A2,A2+3),H2*3)}k2.set(A,{idx:O1,keep:u1})}Q2(g,A)}let b2=new Set,w2=0,B8=null,X2=new Map,h2=[];function c2(A,g){return A.elapsed=(A.elapsed||0)+(A.last===void 0?0:Math.min(50,Math.max(0,g-A.last))),A.last=g,A.elapsed}function k8(A){w2=0,h2.length=0,$.updateMatrixWorld();for(let[g,m]of X2){h2.push(B[g].clone().applyMatrix4($.matrixWorld));let o=Math.min(1,c2(m,A)/(m.duration||200));if(W[g]=Math.round(m.from+(m.to-m.from)*o),o===1){if(X2.delete(g),!m.to&&b1.has(g))b1.get(g).visible=!1;m.done?.()}}if(D.needsUpdate=!0,G1(),Y.damage)Y.damage(h2);else Y();if(X2.size)w2=requestAnimationFrame(k8)}function w8(A,g,m=0){if(n1.has(A))return;let o=g?255:0;if(X2.get(A)?.to===o||!X2.has(A)&&W[A]===o)return;if(m&&!o){if(X2.delete(A),W[A]=0,D.needsUpdate=!0,G1(),m>1)Y();return}if(X2.set(A,{from:W[A],to:o,start:performance.now(),duration:200}),G1(),!w2)w2=requestAnimationFrame(k8)}function p2(){G1();for(let A of b2){let g=b1.get(A);if(g)g.visible=!Z2.showing(A);let m=g||Z2.showing(A)?255:0;w8(A,m!==0)}Y()}let Z2=T5(K,P,(A)=>L1(A,_1),(A)=>{A.userData.gone=!0,$.remove(A),A.geometry.dispose()},p2);function G8(A){let g=b1.get(A);if(!g)return;g.userData.gone=!0,$.remove(g),g.geometry.dispose();for(let m of g.children)m.geometry.dispose();b1.delete(A),W[A]=0,D.needsUpdate=!0}function d2(){if(!H()||!l||s)return;while(d.size<f){let A=(o)=>!b1.has(o)&&!X1.has(o)&&!d.has(o),g=y.find(A)??H1.find(A);if(g===void 0)return;d.add(g);let m=K[g];c1.postMessage({key:g,url:N+"models/"+m.file+".bin.gz"+P,roofs:!0,glazing:!0,groups:[[{index:g,origin:m.origin,offset:0,count:m.detail,retint:m.retint}]]})}}function R8(A){if(s||l)return;if(++j1>=3){console.error(N+"campus.bin.gz",A),_();return}Z.full=null,console.warn("Retrying overview",N,A),setTimeout(()=>{if(s)return;Z.reload().then((g)=>{t={...t,compressed:g},c1.postMessage(t)},(g)=>{console.error(N+"campus.bin.gz",g),_()})},h3(j1))}function _8(){if(Z.worker?.failed)Z.worker.terminate();c1=Z.worker&&!Z.worker.failed?Z.worker:new Worker(s5),Z.worker=null,c1.onmessage=i2,c1.onerror=(A)=>{if(A.preventDefault?.(),c1.terminate(),s)return;if(++H8>=3){console.error("Geometry worker",N,A.message),_();return}setTimeout(()=>{if(s)return;if(_8(),d.clear(),!l&&t)c1.postMessage(t);else d2();if(E8&&!q8)$3.then(V1)},h3(H8))}}let H8=0;function i2({data:A}){if(s)return;if(A.error){if(A.key==="base"){R8(A.error);return}if(A.key==="full"){$2(A.error);return}let g=A.key,m=(p.get(g)||0)+1;if(p.set(g,m),X1.add(g),d.delete(g),m<3)setTimeout(()=>{X1.delete(g),d2()},m*1200);d2();return}if(A.batch){if(A.key==="base")$.remove(m1),q1.dispose();if(A.key==="full"){e1(A);return}if(A.key==="base"&&A.counts)M8((g)=>A.counts[g]);if(A.key==="base"&&A.ranges)L2(A.batch,A.ranges,A.boxes);else if(A.key==="base"){let g=L1(A.batch,P1);g1.push(g)}else if(y.includes(A.key)||H1.includes(A.key)){let g=y.includes(A.key),m=L1(A.batch,_1);if(b1.set(A.key,m),m.visible=g&&!Z2.showing(A.key),g)w8(A.key,!0);let o=g5(K[A.key],A.key,N);if(o){let C1=new M1.Mesh(o,_1);C1.renderOrder=c8,m.add(C1)}G1()}Y()}if(A.done){if(A.key==="full")return;if(A.key==="base"){if(!l)l=!0,M(),K2();if(Z.full&&!E8)E8=!0,$3.then(V1)}else d.delete(A.key);d2()}}let E8=!1,q8=!1,e=0;function V1(){if(s)return;Z.full().then((A)=>{if(!s)c1.postMessage({key:"full",compressed:A,groups:[...Y2.values()],merged:!0})},$2)}function $2(A){if(s)return;if(++e<3)setTimeout(V1,h3(e));else console.warn("Full overview",N,A?.message||A)}function e1({batch:A,ranges:g,boxes:m}){if(s||!A||q8)return;q8=!0;for(let o of g1)$.remove(o),o.geometry.dispose();if(g1.length=0,A1)$.remove(A1),A1.geometry.dispose(),A1=null;j2.clear(),k2.clear(),M8(),L2(A,g,m),A1.visible=W2;for(let o of g1)o.visible=!W2;G1(),Y()}_8(),Z.geometry.then(({blob:A,error:g})=>{if(g){console.error("Overview geometry",N,g),_();return}t={key:"base",compressed:A,groups:[...Y2.values()],merged:!0},c1.postMessage(t)});let t1=B.reduce((A,g)=>A.union(g),new M1.Box3),M2=null;function G2(){return M2??=Z.appearance().then((A)=>{if(!A||s)return;if(E){for(let g of A.atlas.textures)g.dispose();return}N1(A.atlas),E=A.full,Y()}),M2}Z.geometry=null;let q2=!1;function u2(){if(q2||!B8||s)return;q2=!0,queueMicrotask(()=>{if(q2=!1,!s)N8.update(...B8)})}let N8={inView(A){return A.updateMatrixWorld(),U1.setFromProjectionMatrix($1.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse)),U1.intersectsBox(t1)},requestAppearance:G2,surfaces(){return A1?{position:A1.geometry.getAttribute("position").array,owner:A1.geometry.getAttribute("owner").array,models:K}:null},setWide(A){if(W2=A,!A1||A1.visible===A)return;A1.visible=A;for(let g of g1)g.visible=!A},shadowPass(A){if(!A1)return;if(W2){if(A)A1.layers.enable(2);else A1.layers.disable(2);return}A1.visible=A;for(let g of g1)g.visible=!A;if(A)A1.layers.enable(2);else A1.layers.disable(2)},update(A,g,m,o){if(B8=[A,g,m,o],$1.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),U1.setFromProjectionMatrix($1),!M2&&U1.intersectsBox(t1))q3.then(G2);let C1=m/Math.max(1,g.clientHeight);if(l&&C1<1.5)V(U1);if(i.copy(v).project(A),v.copy(A.position),Math.hypot(i.x,i.y)<2)J.set(-i.x,-i.y);else J.set(0,0);if(J.lengthSq()>0.000001)J.normalize();b.makeScale(0.5555555555555556,0.5555555555555556,1),b.elements[12]=-J.x*0.35,b.elements[13]=-J.y*0.35,z1.setFromProjectionMatrix(b.multiply($1));let O1=[],x1=[];for(let f1=0;f1<K.length;f1++){let F2=K[f1];if(n1.has(f1)||I2.has(f1)||!z1.intersectsBox(B[f1]))continue;let g8=O[f1]*g.clientHeight/m,T8=b2.has(f1),N2=F2.id===o;if(g8<(T8?58:62)&&!N2)continue;i.fromArray(F2.origin).project(A);let x8=Math.hypot(i.x,i.y);if(!U1.intersectsBox(B[f1])){x1.push([g8/(1+0.8*x8)*(1+0.6*Math.max(0,(i.x*J.x+i.y*J.y)/Math.max(x8,0.001))),f1]);continue}O1.push([N2?1/0:g8,f1,T8])}O1.sort((f1,F2)=>F2[0]-f1[0]),x1.sort((f1,F2)=>F2[0]-f1[0]);let{triangleBudget:B2,nearModels:u1,textureSize:r1}=O2(),A2=r1>=1024;y=[];let H2=0;if(x)O1.length=x1.length=0;for(let[,f1]of O1){if(y.length&&(H2+K[f1].detail>B2||y.length>=u1))continue;y.push(f1),H2+=K[f1].detail}H1=[];let l1=0;for(let[,f1]of x1){if(H1.length>=u1/2||l1+K[f1].detail>B2*0.5)break;H1.push(f1),l1+=K[f1].detail}let U8=new Set(y);if(b2=U8,A2&&l&&!E&&Date.now()>=B1)B1=1/0,W3.then(()=>A0(N,P,"","low")).then((f1)=>{if(s)return;N1(f1),E=!0,Y()}).catch(()=>{B1=Date.now()+30000});if(l&&!j)j=!0,W3.then(()=>{if(s)return;let f1=W5();if(f1.albedo!=="materials-preview")K1(f1.albedo,"art/3d/"+f1.albedo+".webp",(F2)=>{u.palette.value=F2});if(f1.normal)K1(f1.normal,"art/3d/"+f1.normal+".webp",(F2)=>{u.paletteNormal.value=F2,Y1(u.paletteDetail)})});if(l&&a&&!u.masonryReady.value&&!w)w=!0,W3.then(()=>k3("campus-masonry")).then((f1)=>{if(s)return;u.masonry.value=f1,Y1(u.masonryReady),Y()}).catch(()=>{}).finally(()=>{w=!1});let D8=null,E2=1/0;if(C1<0.125)for(let f1 of y){if(!K[f1].parts)continue;i.fromArray(K[f1].origin).project(A);let F2=K[f1].id===o?0:Math.hypot(i.x,i.y)*(Z2.showing(f1)?0.8:1);if(F2<0.9&&F2<E2)E2=F2,D8=f1}Z2.update(D8);let f2=performance.now(),J8=new Set(H1);for(let f1 of y)p1[f1]=f2;let K3=[...b1.keys()].filter((f1)=>!U8.has(f1)&&!X2.has(f1)).sort((f1,F2)=>J8.has(F2)-J8.has(f1)||p1[F2]-p1[f1]),Y3=0,Q3=B2*(n2.tier==="low"?0.6:1);for(let f1 of K3)if((Y3+=K[f1].detail)>Q3)G8(f1);b.makeScale(0.7407407407407407,0.7407407407407407,1),C.setFromProjectionMatrix(b.multiply($1));for(let[f1,F2]of b1){let g8=U8.has(f1)||U1.intersectsBox(B[f1])?0:C.intersectsBox(B[f1])?2:1;w8(f1,U8.has(f1),g8),F2.visible=(U8.has(f1)||W[f1]>0)&&!Z2.showing(f1)}d2()},inspect(A){let g=K.findIndex((m)=>m.id===A);return{index:g,replaced:n1.has(g),mask:W[g],near:b1.has(g),nearVisible:b1.get(g)?.visible,parts:Z2.showing(g),partMeshes:Z2.meshes().length,desired:y.includes(g),ahead:H1.includes(g),pending:[...d]}},debugLevel(A){for(let[g,m]of b1)W[g]=A===null?b2.has(g)?255:0:A,m.visible=W[g]>0&&!Z2.showing(g);X2.clear(),D.needsUpdate=!0,G1(),Y()},streaming(){let A=(g)=>[...g].map((m)=>K[m].id);return{atlas:E?"full":u.faceReady.value>0?"preview":"none",desired:A(y),ahead:A(H1),near:A(b1.keys()),pending:A(d),failed:A(X1),triangles:y.reduce((g,m)=>g+K[m].detail,0),inView:K.map((g,m)=>[g.id,z1.intersectsBox(B[m]),U1.intersectsBox(B[m]),Math.round(O[m]*B8[1].clientHeight/B8[2]),g.detail,W[m],n1.has(m),g.file,g.bounds.map((o)=>Math.round(o))]).filter((g)=>g[2]).map((g)=>g.join("|"))}},level(A){let g=K.findIndex((m)=>m.id===A);if(g<0||n1.has(g)||X2.has(g)||Z2.showing(g)||Z2.requested()===g)return null;return W[g]===255&&b1.get(g)?.visible?"near":W[g]===0?"far":null},yieldTo(A){let g=K.findIndex((m)=>m.id===A);if(g<0||I2.has(g))return;I2.add(g),u2()},replace(A,g,m=0){let o=K.findIndex((O1)=>O1.id===A);if(o<0)return!1;I2.delete(o);let C1=g&&m?N8.level(A):null;if(C1){if(n1.add(o),y=y.filter((O1)=>O1!==o),b2.delete(o),C1==="far")G8(o);if(C1==="near")x2(o,!0),X2.set(o,{from:255,to:0,start:performance.now(),duration:m,done:()=>{if(n1.has(o))G8(o),W[o]=255,D.needsUpdate=!0,G1()}});else X2.set(o,{from:0,to:255,start:performance.now(),duration:m,done:()=>{if(n1.has(o))x2(o,!0),G1()}});if(G1(),!w2)w2=requestAnimationFrame(k8);return Y(),u2(),!0}if(g){if(n1.add(o),X2.delete(o),y=y.filter((O1)=>O1!==o),b2.delete(o),G8(o),W[o]=255,Z2.showing(o)||Z2.requested()===o)Z2.update(null);x2(o,!0)}else n1.delete(o),X2.delete(o),W[o]=0,x2(o,!1);return D.needsUpdate=!0,G1(),Y(),u2(),!0},clip(A,g,m){let o=K.findIndex((C1)=>C1.id===A);if(o<0)return!1;if(s1=s1.filter((C1)=>C1.owner!==o||!g.includes(C1.box)),m)for(let C1 of g)s1.push({owner:o,box:C1});if(s1.length>8)console.warn("Too many clip boxes",s1.length);return s1.slice(0,8).forEach((C1,O1)=>{u.clipLo.value[O1].fromArray(C1.box,0),u.clipHi.value[O1].fromArray(C1.box,3),u.clipOwner.value[O1]=C1.owner}),u.clipCount.value=Math.min(8,s1.length),l2(o),G1(),Y(),!0},pick(A){let g=A.intersectObjects([...b1.values()].filter((m)=>m.visible).concat(Z2.meshes(),g1),!1);for(let m of g){let o=m.object.geometry.getAttribute("owner").getX(m.face.a);if((m.object===A1||g1.includes(m.object))&&W[o])continue;return{id:K[o].id,distance:m.distance}}}};return N8}function r5($,Z,Y,M,_){let Q=Math.ceil(2*M/1.5),N=Z-M,H=Y-M,U=new Float32Array(Q*Q).fill(-1e4),G=new Float32Array(Q*Q).fill(-1e4),P=new Float32Array(Q*Q).fill(1e4),K=(W,D)=>[Math.floor((W-N)/1.5),Math.floor((D-H)/1.5)],V=(W,D,F,T,S,I)=>{let[L,q]=K(W,D),[z,w]=K(F,T);for(let j=Math.max(0,q);j<=Math.min(Q-1,w);j++)for(let a=Math.max(0,L);a<=Math.min(Q-1,z);a++){if(I&&!I(N+(a+0.5)*1.5,H+(j+0.5)*1.5))continue;let u=j*Q+a;if(S>U[u])U[u]=S}};for(let{position:W,owner:D,models:F}of $.meshes){let T=new Uint8Array(F.length);F.forEach((S,I)=>{if(_.has(S.id))T[I]=1});for(let S=0;S+8<W.length;S+=9){let I=W[S],L=W[S+2],q=W[S+3],z=W[S+5],w=W[S+6],j=W[S+8],a=Math.min(I,q,w),u=Math.max(I,q,w),J1=Math.min(L,z,j),Z1=Math.max(L,z,j);if(u<N||a>N+Q*1.5||Z1<H||J1>H+Q*1.5)continue;if(T[D[S/3]])continue;let h=(q-I)*(j-L)-(w-I)*(z-L);if(Math.abs(h)<0.0001)continue;let n=Math.max(W[S+1],W[S+4],W[S+7]);if(u-a<1.5&&Z1-J1<1.5){V(a,J1,u,Z1,n);continue}let K1=Math.sign(h);V(a,J1,u,Z1,n,(E,B1)=>K1*((q-I)*(B1-L)-(E-I)*(z-L))>=-0.6&&K1*((w-q)*(B1-z)-(E-q)*(j-z))>=-0.6&&K1*((I-w)*(B1-j)-(E-w)*(L-j))>=-0.6)}}for(let{id:W,bounds:D}of $.boxes||[]){if(_.has(W))continue;let F=(D[3]-D[0])*0.08,T=(D[5]-D[2])*0.08;V(D[0]+F,D[2]+T,D[3]-F,D[5]-T,D[4])}for(let[W,D,F,T,S]of $.trees||[]){if(Math.abs(W-Z)>M+S||Math.abs(D-Y)>M+S)continue;let[I,L]=K(W-S,D-S),[q,z]=K(W+S,D+S);for(let w=Math.max(0,L);w<=Math.min(Q-1,z);w++)for(let j=Math.max(0,I);j<=Math.min(Q-1,q);j++){let a=N+(j+0.5)*1.5-W,u=H+(w+0.5)*1.5-D;if(a*a+u*u>S*S)continue;let J1=w*Q+j;G[J1]=Math.max(G[J1],F),P[J1]=Math.min(P[J1],T)}}return{n:Q,x0:N,z0:H,solid:U,crown:G,crownLow:P}}function L3($,Z,Y,M,_=!0,Q=null){let N=Math.PI/180,H=Math.cos(M*N),U=[Math.sin(Y*N)*H,Math.sin(M*N),Math.cos(Y*N)*H],[G,P,K,V,W,D]=Z,F=Math.max(1,W-P),T=[],S=(h,n,K1,E,B1,Y1)=>{let N1=h*U[0]+n*U[2];if(N1<0.12)return;for(let Q1=0;Q1<5;Q1++)for(let[P1,_1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let T1=(Q1+0.5)/5,R1=Math.min(1.5,F*0.3);T.push([K1+(B1-K1)*T1+h*0.6,P+R1+(F-R1)*P1*0.9,E+(Y1-E)*T1+n*0.6,N1*_1])}};S(0,1,G,D,V,D),S(0,-1,G,K,V,K),S(1,0,V,K,V,D),S(-1,0,G,K,G,D);for(let h=0;h<3;h++)for(let n=0;n<3;n++)T.push([G+(V-G)*(h+0.5)/3,W+0.3,K+(D-K)*(n+0.5)/3,0.35]);if(Q)for(let h of[-3,0,3])for(let n of[1.2,3.5,Math.min(F,8)]){let K1=Q[0]+U[2]*h+U[0]*0.8,E=Q[1]-U[0]*h+U[2]*0.8;T.push([K1,P+n,E,3])}let{n:I,x0:L,z0:q,solid:z,crown:w,crownLow:j}=$,a=-1e4;for(let h=0;h<z.length;h++){if(z[h]>a)a=z[h];if(w[h]>a)a=w[h]}let u=1.0499999999999998/Math.max(0.2,Math.hypot(U[0],U[2])),J1=0,Z1=0;for(let[h,n,K1,E]of T){let B1=0;for(let Y1=u;;Y1+=u){let N1=h+U[0]*Y1,Q1=n+U[1]*Y1,P1=K1+U[2]*Y1;if(Q1>a)break;let _1=Math.floor((N1-L)/1.5),T1=Math.floor((P1-q)/1.5);if(_1<0||T1<0||_1>=I||T1>=I)break;let R1=T1*I+_1;if(Q1<z[R1]+2){B1=1;break}if(_&&Q1<w[R1]&&Q1>j[R1]){if(B1+=0.3,B1>=1){B1=1;break}}}J1+=B1*E,Z1+=E}return Z1?J1/Z1:0}var p3=35,m3=20,E0=14,P0=24;function a5($,Z,Y,M,{turn:_=!0,maxPitch:Q=p3,turnLimit:N=45,trees:H=!0,entrance:U=null}={}){let G=_?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((V)=>Math.abs(V)<=N):[0],P=[M];for(let V=Math.ceil((M+1)/5)*5;V<=Q;V+=5)P.push(V);let K={azimuth:Y,pitch:M,hidden:L3($,Z,Y,M,H,U),cost:0};if(K.cost=K.hidden,K.hidden<0.08)return K;for(let V of G)for(let W of P){if(!V&&W===M)continue;let D=L3($,Z,Y+V,W,H,U),F=D+0.0045*Math.abs(V)+0.006*(W-M);if(F<K.cost)K={azimuth:Y+V,pitch:W,hidden:D,cost:F}}return K}function t5($,Z,Y,{entrance:M=null,aspect:_=1,free:Q=1,shift:N=0,low:H=0.22,extent:U=0,least:G=22,wall:P=0,roof:K=1,over:V=K}={}){let W=Z*Math.PI/180,D=Y*Math.PI/180,F=Math.sin(W),T=Math.cos(W),S=Math.cos(W),I=-Math.sin(W),L=($[0]+$[3])/2,q=($[2]+$[5])/2,z=($[3]-$[0])/2,w=($[5]-$[2])/2,j=L,a=q;if(M)[j,a]=M;else if(Math.max(z,w)>10.5){let J2=0.92*Math.min(Math.abs(F)>0.001?z/Math.abs(F):1e9,Math.abs(T)>0.001?w/Math.abs(T):1e9);j=L+F*J2,a=q+T*J2}let u=0,J1=0,Z1=0;for(let J2 of[$[0],$[3]])for(let o1 of[$[2],$[5]])for(let K2 of[$[1],$[4]]){let S1=J2-j,G1=o1-a,k=S1*S+G1*I;u=Math.min(u,k),J1=Math.max(J1,k),Z1=Math.max(Z1,-(S1*F+G1*T)*Math.sin(D)+(K2-$[1])*Math.cos(D))}let n=1.08*Math.min(J1-u,M?90:1e9)/Math.max(_,0.8),K1=Z1/((0.47+H)*Q),E=U||Math.max(G,n,Math.min(K1,1.5*Math.max(n,40)*Math.max(1,0.75/Q))),B1=(P||$[4]-$[1])*Math.cos(D),Y1=Math.max(0,Z1-B1),N1=N-H*Q,Q1=(J2)=>Math.max(0,(0.5-N1)*J2-B1)/J2,_1=[((J2)=>Math.min(Y1/J2,Q1(J2)))(E),Q1(E)];if(_1[0]>V){if(E=Math.max(G,Math.min(E,B1/Math.max(0.05,0.5-N1-K))),Q1(E)>K)N1=Math.min(N+0.08,0.5-K-B1/E)}let T1=E*_,R1=Math.max(-T1/6,Math.min(T1/6,(u+J1)/2)),h1=-N1*E/Math.max(0.2,Math.sin(D));return{target:[j-F*h1+S*R1,$[1],a-T*h1+I*R1],extent:E,entrance:[j,a],width:J1-u,roof:[..._1,Q1(E)]}}import*as S2 from"three";var e5={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},_3=48,t8=0.9,c3=1.12,G7=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],$6=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],U7=[0.25,0.2,0.06,0.24,0.28,0.1],O0={...E1,bikeExtras:{value:1},bikeScale:{value:0.05}},D7=`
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
${t2}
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
}`;function A7(){let $=[],Z=[],Y=[],M=[];function _(W,D,F,T,S,I,L){let q=[W,D,F,T];for(let z of[0,1,2,0,2,3])$.push(...q[z]),Z.push(...S),M.push(I),Y.push(...L?L[z]:[0,0])}_([-t8,0,0],[t8,0,0],[t8,c3,0],[-t8,c3,0],[0,0,1],0,[[-t8,0],[t8,0],[t8,c3],[-t8,c3]]);let Q=0.31,N=1.01;_([Q-0.02,N,-0.28],[Q+0.02,N,-0.28],[Q+0.02,N,0.28],[Q-0.02,N,0.28],[0,1,0],1),_([Q+0.02,N-0.025,-0.28],[Q+0.02,N-0.025,0.28],[Q+0.02,N+0.005,0.28],[Q+0.02,N+0.005,-0.28],[1,0,0],1),_([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let H=0.47,U=0.79,G=0.8,P=0.99,K=0.17;_([H,G,-K],[U,G,-K],[U,P,-K],[H,P,-K],[0,0,-1],3),_([U,G,K],[H,G,K],[H,P,K],[U,P,K],[0,0,1],3),_([U,G,-K],[U,G,K],[U,P,K],[U,P,-K],[1,0,0],3),_([H,G,K],[H,G,-K],[H,P,-K],[H,P,K],[-1,0,0],3),_([H,G,-K],[H,G,K],[U,G,K],[U,G,-K],[0,1,0],3);let V=new S2.InstancedBufferGeometry;return V.setAttribute("position",new S2.Float32BufferAttribute($,3)),V.setAttribute("normal",new S2.Float32BufferAttribute(Z,3)),V.setAttribute("uv",new S2.Float32BufferAttribute(Y,2)),V.setAttribute("part",new S2.Float32BufferAttribute(M,1)),V}function L7($,Z){let Y=[],M=[],_=[],Q=[0.3,0.72,0.74],N=[0.17,0.55,0.47];for(let[U,G,P,K,V,W]of $){let D=-K,F=P,T=Z(U,G),L=(Z1,h,n)=>[U+P*Z1+D*h,T+n,G+K*Z1+F*h],q=(Z1)=>2.3+0.55*Math.cos(Math.PI*Z1/W),z=(Z1,h,n,K1)=>{let E=[h[0]-Z1[0],h[1]-Z1[1],h[2]-Z1[2]],B1=[n[0]-Z1[0],n[1]-Z1[1],n[2]-Z1[2]],Y1=[E[1]*B1[2]-E[2]*B1[1],E[2]*B1[0]-E[0]*B1[2],E[0]*B1[1]-E[1]*B1[0]],N1=Math.hypot(...Y1)||1;if(Y1[1]<0)Y1.forEach((Q1,P1)=>Y1[P1]=-Y1[P1]);for(let Q1 of[Z1,h,n])Y.push(...Q1),M.push(...K1),_.push(Y1[0]/N1,Y1[1]/N1,Y1[2]/N1)},w=(Z1,h,n,K1,E)=>{z(Z1,h,n,E),z(Z1,n,K1,E)},j=V/2,a=6,u=[...Array(7)].map((Z1,h)=>-W/2+W*h/6);for(let Z1=0;Z1<6;Z1++){let[h,n]=[u[Z1],u[Z1+1]];w(L(-j,h,q(h)),L(j,h,q(h)),L(j,n,q(n)),L(-j,n,q(n)),Q)}let J1=Math.max(2,Math.round(V/3.6));for(let Z1=0;Z1<=J1;Z1++){let h=-j+0.15+(V-0.3)*Z1/J1;for(let n of[-1,1]){let K1=n*(W/2-0.25);w(L(h-0.045,K1,0),L(h+0.045,K1,0),L(h+0.045,K1,q(K1)),L(h-0.045,K1,q(K1)),N),w(L(h,K1-0.045,0),L(h,K1+0.045,0),L(h,K1+0.045,q(K1)),L(h,K1-0.045,q(K1)),N)}for(let n=0;n<6;n++){let[K1,E]=[u[n],u[n+1]];w(L(h-0.04,K1,q(K1)-0.12),L(h+0.04,K1,q(K1)-0.12),L(h+0.04,E,q(E)-0.12),L(h-0.04,E,q(E)-0.12),N)}}for(let Z1 of[-1,1]){let h=Z1*(W/2-0.25);w(L(-j,h,q(h)-0.2),L(j,h,q(h)-0.2),L(j,h,q(h)-0.02),L(-j,h,q(h)-0.02),N)}}let H=new S2.BufferGeometry;return H.setAttribute("position",new S2.Float32BufferAttribute(Y,3)),H.setAttribute("color",new S2.Float32BufferAttribute(M,3)),H.setAttribute("normal",new S2.Float32BufferAttribute(_,3)),H.computeBoundingSphere(),H}var _7=()=>new S2.ShaderMaterial({uniforms:E1,vertexColors:!0,side:S2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${t2}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function d3($){let Z=Math.sin($*12.9898)*43758.5453;return Z-Math.floor(Z)}function J6($,Z,Y,M){let _=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",Q=new S2.Group;Q.name="street-life",$.add(Q);let N=null,H=!1,U=null,G=null,P=null,K=null,V=!1,W=null,D="",F=()=>_?null:e5[n2.tier];function T(){if(H||N||!F())return;H=!0,fetch("art/environment/street-life.json").then((z)=>{if(!z.ok)throw Error("street-life");return z.json()}).then((z)=>{if(N=z,S(),W)q(...W)}).catch((z)=>{H=!1,console.warn("Street life",z)})}function S(){let z=[],w=[],j=[],a=[],u=[];for(let[K1,E,B1,Y1,N1,Q1,P1,_1,T1]of N.rows){let R1=U7[Q1]??0.25;for(let h1=0;h1<N1;h1++){let J2=d3(_1*31.7+h1*7.13+K1*0.01);if(J2>P1)continue;let o1=d3(J2*91.3+h1),K2=d3(o1*57.1+_1),S1=K1+B1*h1*N.pitch+(K2-0.5)*0.08,G1=E+Y1*h1*N.pitch,k=T1+(o1-0.5)*0.32+(K2<0.08?Math.PI:0),I1=(o1-0.5)*0.24,F1=S1+Math.cos(T1)*I1,q1=G1+Math.sin(T1)*I1;z.push(F1),w.push(q1),j.push(Y(F1,q1)),a.push(k);let m1=d3(_1*3.1+Math.floor(h1/6)*17.7),c1=m1<R1,t=c1?G7[Math.floor(m1/R1*3)%3]:$6[Math.floor(o1*$6.length*0.999)];u.push(Math.round(t[0]*255),Math.round(t[1]*255),Math.round(t[2]*255),c1||o1>0.62?255:0)}}U={px:Float32Array.from(z),pz:Float32Array.from(w),py:Float32Array.from(j),yaw:Float32Array.from(a),colour:Uint8Array.from(u),count:z.length},G=new Map;for(let K1=0;K1<U.count;K1++){let E=Math.floor(U.px[K1]/_3)+","+Math.floor(U.pz[K1]/_3);if(!G.has(E))G.set(E,[]);G.get(E).push(K1)}let J1=A7(),Z1=e5.high.count,h=new S2.InstancedBufferAttribute(new Float32Array(Z1*4),4),n=new S2.InstancedBufferAttribute(new Uint8Array(Z1*4),4,!0);if(h.setUsage(S2.DynamicDrawUsage),n.setUsage(S2.DynamicDrawUsage),J1.setAttribute("iPose",h),J1.setAttribute("iColor",n),J1.instanceCount=0,P=new S2.Mesh(J1,new S2.ShaderMaterial({uniforms:O0,vertexShader:D7,fragmentShader:I7,side:S2.DoubleSide})),P.frustumCulled=!1,P.visible=!1,Q.add(P),N.sheds.length)K=new S2.Mesh(L7(N.sheds,Y),_7()),K.layers.enable(2),Q.add(K);L()}function I(z){if(!N||V===z)return;V=z;for(let w of N.hide)for(let j of Z)if(j.architecture?.replace(w,z))break}function L(){let z=F();if(K)K.visible=!!z;if(I(!!z),!z&&P)P.visible=!1;D="",M()}function q(z,w){W=[z.clone(),w];let j=F();if(!j){if(P?.visible)P.visible=!1,M();return}if(!N){T();return}let a=w/Math.max(320,innerHeight);if(O0.bikeScale.value=a,w>j.span||a>0.12){if(P.visible)P.visible=!1,M();return}O0.bikeExtras.value=j.extras&&w<260?1:0;let u=w*1.35+20,J1=u*0.2,Z1=[Math.round(z.x/J1),Math.round(z.z/J1),Math.round(Math.log2(w)*4),j.count].join("/");if(Z1===D){if(!P.visible)P.visible=!0,M();return}D=Z1;let h=[],n=Math.floor((z.x-u)/_3),K1=Math.floor((z.x+u)/_3),E=Math.floor((z.z-u)/_3),B1=Math.floor((z.z+u)/_3);for(let _1=n;_1<=K1;_1++)for(let T1=E;T1<=B1;T1++){let R1=G.get(_1+","+T1);if(!R1)continue;for(let h1 of R1){let J2=Math.hypot(U.px[h1]-z.x,U.pz[h1]-z.z);if(J2<u)h.push(J2,h1)}}let Y1=[];for(let _1=0;_1<h.length;_1+=2)Y1.push(_1);if(Y1.length>j.count)Y1=Y1.sort((_1,T1)=>h[_1]-h[T1]).slice(0,j.count);let N1=P.geometry,Q1=N1.attributes.iPose,P1=N1.attributes.iColor;Y1.forEach((_1,T1)=>{let R1=h[_1+1];Q1.array.set([U.px[R1],U.py[R1],U.pz[R1],U.yaw[R1]],T1*4),P1.array.set(U.colour.subarray(R1*4,R1*4+4),T1*4)}),N1.instanceCount=Y1.length,Q1.clearUpdateRanges(),P1.clearUpdateRanges(),Q1.addUpdateRange(0,Y1.length*4),P1.addUpdateRange(0,Y1.length*4),Q1.needsUpdate=P1.needsUpdate=!0,P.visible=Y1.length>0,M()}return $8(()=>{if(N)L();else T();if(W)q(...W)}),T(),{group:Q,update:q,stats:()=>({loaded:!!N,bikes:U?.count||0,shown:P?.visible?P.geometry.instanceCount:0,sheds:N?.sheds.length||0})}}async function x9($,Z,Y,M){let _=()=>$.isConnected,Q=(X)=>$.querySelector("#"+X),N=Q("orbit-status"),H=Q("view"),U=Q("view")?.querySelector(".sky-wash"),G=Q("orbit-canvas"),P=Q("place"),K=a1.MathUtils.clamp,V=a1.MathUtils.degToRad,W=a1.MathUtils.radToDeg,D={clientWidth:0,clientHeight:0};function F(){D.clientWidth=H.clientWidth,D.clientHeight=H.clientHeight}F();let T=new URLSearchParams(location.search).get("pixel")==="1",S=window.CAMPUS,I=new Map([...window.PKU_BUILDINGS,...S.landscapes,...S.places].map((X)=>[X.id,X])),L=new a1.Raycaster,q=new a1.Vector2,z;function w(X){Y?.(!1,X)}let j=(X)=>F8(X,{tries:2,onRetry:(R,c)=>console.warn("Retrying map data",c,R?.message||R)}),a=y2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:X8}),u=[L0("art/3d/",a),j(()=>J0()),y2("data/heritage-trees.json",{fetcher:X8}),y2("data/map-names.json",{fetcher:X8}),j(()=>J0("art/tsinghua/")),L0("art/tsinghua/",P3("catalog")),P3("places"),y2("art/environment/scene.json?v=20261203s",{fetcher:X8}),y2("art/environment/water-tiles.json",{fetcher:X8}),j(()=>L5())],J1=0,[Z1,h,n,K1,E,B1,Y1,N1,Q1,P1]=await Promise.all(u.map((X)=>X.then((R)=>{return M?.(30+Math.round(36*++J1/u.length),"正在载入地形与道路"),R})));Promise.all([Z1.geometry,B1.geometry]).then(r0);let _1=Z1.catalog,T1=B1.catalog,R1=(X,R)=>X>=h.info.bounds[0]&&R>=h.info.bounds[1]&&X<=h.info.bounds[2]&&R<=h.info.bounds[3],h1={...h,info:{...h.info,labels:[...h.info.labels,...E.info.labels]},height:(X,R)=>R1(X,R)?h.height(X,R):E.height(X,R),set:(X,R)=>{h.set(X,R),E.set(X,R)}};for(let X of Y1)if(!I.has(X.id))I.set(X.id,{...X,campus:"thu"});for(let X of K1){let R=I.get(X.id);I.set(X.id,{...R,...X,name:X.guide?X.name:R?.name||X.name,aliases:[...new Set([...X.aliases||[],X.name,R?.name].filter(Boolean))]})}H6(I),I.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let J2={...B6,...Q6(_1)};_1.models=_1.models.filter((X)=>!J2[X.id]);for(let X of Object.keys(J2))I.delete(X);for(let[X,R]of[[_1,h],[T1,E]])for(let c of X.models){let W1=R.info.offsets[c.id]??R.height(c.origin[0],c.origin[2]);c.origin[1]+=W1,c.bounds[1]+=W1,c.bounds[4]+=W1}try{z=await F8(()=>new a1.WebGLRenderer({canvas:G,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(X){throw Object.assign(Error("WebGL initialization failed",{cause:X}),{code:"graphics"})}K6(z.getContext());let o1=T&&new URLSearchParams(location.search).get("bake")==="1";if(o1)for(let X of G3)Object.assign(O2(X),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(o1)l3("high","override");z.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let K2=new a1.WebGLRenderTarget(1,1);t0((X)=>{let R=z.getRenderTarget();z.setRenderTarget(K2);try{return z.compileAsync(X,G1,S1)}finally{z.setRenderTarget(R)}});let S1=new a1.Scene;S1.background=new a1.Color(15197654);let G1=new a1.OrthographicCamera(-100,100,100,-100,0.1,1e4),k=new Q0(G1,G);function I1(X){k.mouseButtons.LEFT=X?a1.MOUSE.ROTATE:a1.MOUSE.PAN,k.mouseButtons.RIGHT=a1.MOUSE.ROTATE,Q("pan-mode").setAttribute("aria-pressed",String(!X)),Q("rotate-mode").setAttribute("aria-pressed",String(X));let R=T?"拖动平移":X?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",c=T?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";H.setAttribute("aria-label",(T?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?c:R+"。滚轮缩放。")),$.querySelector(".hint").textContent=R+"　/　滚轮缩放　/　点击建筑定位"}Q("pan-mode").onclick=()=>I1(!1),Q("rotate-mode").onclick=()=>I1(!0),I1(!1),k.minPolarAngle=V(25),k.maxPolarAngle=V(70),k.screenSpacePanning=!1,k.enableDamping=!1,k.rotateSpeed=0.65,k.zoomSpeed=1.05,k.zoomToCursor=!0;let F1=new Map([..._1.models,...T1.models].map((X)=>[X.id,X]));for(let X of I.values()){let R=X.members?.map((c)=>F1.get(c)).filter(Boolean);if(R?.length)X.bounds=[0,1,2].map((c)=>Math.min(...R.map((W1)=>W1.bounds[c]))).concat([3,4,5].map((c)=>Math.max(...R.map((W1)=>W1.bounds[c]))))}for(let X of _1.models)if(!I.has(X.id))I.set(X.id,{id:X.id,name:"未命名建筑 "+X.id.split("/").pop(),district:"未命名建筑"});let q1=new Intl.Collator("zh-CN",{numeric:!0}),m1=new Set(S.places.map((X)=>X.id)),c1=new Map;for(let X of[...I.values()].sort((R,c)=>q1.compare(R.name,c.name))){let R=m1.has(X.id)?"校园地标":X.district||"建筑";if(!c1.has(R)){let c=document.createElement("optgroup");c.label=R,c1.set(R,c)}c1.get(R).append(new Option(X.name,X.id))}if(c1.has("校园地标"))P.append(c1.get("校园地标"));for(let[X,R]of c1)if(X!=="校园地标")P.append(R);let t=!1,j1=null,g1=0,b1,Y2,i="",$1=!1,U1,z1,C,b,v,J,B=Q("place-card"),O=(X,R)=>[39.992-R/111034.48,116.304+X/85403.82];function p(X){let R=I.get(X),c=F1.get(X);if(c)return[c.origin[0],c.origin[2]];if(R?.bounds)return[(R.bounds[0]+R.bounds[3])/2,(R.bounds[2]+R.bounds[5])/2];if(R?.point)return R.point;let W1=n1.anchor(R);return[W1.x,W1.z]}function f(X){let R=I.get(X);if(!R){B.hidden=!0;return}let c=R.campus==="thu"||(R.district||"").startsWith("清华")?"清华大学":"北京大学",W1=m1.has(R.id)?"校园地标":R.district||"建筑";Q("place-kicker").textContent=W1.includes("清华")||W1.includes("北大")||W1==="校园地标"?W1+" · "+c:c+" · "+W1,Q("place-name").textContent=R.name;let D1=V6(R.name,R.aliases),k1=R.heightNote?"高度 "+R.heightNote:D1.length?"又称 "+D1.join(" · "):"",v1=Q("place-note");v1.textContent=k1,v1.hidden=!k1;let[T2,g2]=O(...p(X));B.dataset.coords=T2.toFixed(5)+", "+g2.toFixed(5);let U2=Q("place-copy");U2.lastChild.textContent="复制坐标",U2.title=B.dataset.coords,B.hidden=!1}function x(X){if(X===i&&B.hidden===!X)return;if(i=X,P.value=X,f(X),X)y(X)}function d(){try{let X=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(X)?X.filter((R)=>typeof R==="string"):[]}catch{return[]}}function y(X){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([X,...d().filter((R)=>R!==X)].slice(0,5)))}catch{}}Q("place-close").onclick=()=>{x(""),B8(),Q2(),clearTimeout(Y2),Y2=setTimeout(w2,100)},Q("place-locate").onclick=()=>{if(i)i2(i)},Q("place-sun").onclick=()=>{let X=Q("env-button");if(X.getAttribute("aria-expanded")!=="true")X.click()},Q("place-copy").onclick=async()=>{let X=Q("place-copy"),R=X.lastChild;try{await navigator.clipboard.writeText(B.dataset.coords),R.textContent="已复制"}catch{R.textContent=B.dataset.coords}clearTimeout(X._reset),X._reset=setTimeout(()=>{R.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(B.hidden?0:B.offsetHeight)+"px")}).observe(B);let H1=new a1.Group;S1.add(H1);let X1=p0(z),s=I0(S1,[...h.info.trees,...E.info.trees,...N1.extraTrees||[],...N1.streetTrees||[],...N1.avenueTrees||[]],Q2,h1.height,N1.forms,()=>l.invalidate(),n2.tier==="low"?new Set(N1.streetTrees||[]):new Set,N1.hedges||[]),l=H5(S1,z,s,N1,h1.height,Q2,()=>{clearTimeout(Y2),Y2=setTimeout(w2,180)},Q,_),p1={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(X)=>b?.top(X)},n1=E5(I,F1,m1,h1,i2,Q("pins"),G),s1=()=>200/G1.zoom,I2=f0(z,Q1,Q2),L1=Y6({onLost(){if(delete G.dataset.ready,cancelAnimationFrame(g1),g1=0,I2.stop(),n2.source!=="override"){let X=G3.indexOf(n2.tier);if(X>0)l3(G3[X-1],"recovery")}w("context")},onRestored(){delete G.dataset.ready,X1.invalidate(),l.invalidate(),Q2()},onGiveUp:()=>w("graphics")});if(o1)window.__bake={look:(X,R,c)=>h2(new a1.Vector3(X,0,R),45,30,c),ready:()=>$1&&Boolean(G.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:z,scene:S1,camera:G1,controls:k,env:l,frames:X1,drawScene:(X)=>A1(X),render:()=>x2(),motion:(X)=>{k2=X}};for(let X of["input","change"])$.addEventListener(X,()=>X1.invalidate(),!0);function A1(X){let R=s1(),c=R>900,{farDetail:W1}=O2(),D1=c&&(W1===0||R>1500&&W1<2),k1=!D1?1:W1===0&&R>1500?4:2;h.merge(c,k1),E.merge(c,k1),s.coarse(D1),C?.setWide(c),J?.setWide(c),U1?.setWide(c),z1?.setWide(c),l.focus(k.target,G1);let v1=R>=350;if(v1)U1?.shadowPass(!0),z1?.shadowPass(!0);try{l.renderShadow(X1.damageDraw)}finally{if(v1)U1?.shadowPass(!1),z1?.shadowPass(!1)}z.render(S1,X)}function W2(){if($1&&t&&_()&&!g1)g1=requestAnimationFrame(x2)}let L2=0,j2=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],R2=new Uint8Array(4096);function M8(){let X=z.getContext();if(!X||z.getRenderTarget())return;let R=G.getBoundingClientRect(),c=z.getPixelRatio();for(let W1 of j2){let D1=W1.getBoundingClientRect();if(!D1.width||D1.bottom<R.top||D1.top>R.bottom||D1.right<R.left||D1.left>R.right)continue;let k1=Math.min(32,Math.max(1,Math.round(D1.width*c))),v1=Math.min(32,Math.max(1,Math.round(D1.height*c))),T2=Math.round((D1.left-R.left+D1.width/2)*c-k1/2),g2=Math.round((R.bottom-D1.bottom+D1.height/2)*c-v1/2);try{X.readPixels(Math.max(0,T2),Math.max(0,g2),k1,v1,X.RGBA,X.UNSIGNED_BYTE,R2)}catch{return}let U2=0,D2=0,V2=0;for(let K8=0;K8<k1*v1*4;K8+=16){let v8=(R2[K8]*0.299+R2[K8+1]*0.587+R2[K8+2]*0.114)/255;U2+=v8,D2+=v8*v8,V2++}let s2=U2/V2,a2=Math.sqrt(Math.max(0,D2/V2-s2*s2)),o2=s2<0.64&&(s2>0.1||a2>0.06);if(window.__orbit)(window.__orbit.chrome??={})[W1.className.split(" ")[0]]={mean:+s2.toFixed(3),sd:+a2.toFixed(3),dense:o2};if(W1.dataset.backdrop==="dense"!==o2)if(o2)W1.dataset.backdrop="dense";else delete W1.dataset.backdrop}}function Q2(){X1.invalidate(),W2()}Q2.damage=(X)=>{X1.damage(X),W2()};function x2(){if(g1=0,!_())return;if(!L1.canDraw(z.getContext()))return;let X=h.thematic,R=O2(),c=$1&&!o1&&n2.tier!=="low"&&X.envPhysical.value&&X.water.value&&X.envIce.value<0.5&&s1()<850&&I2.eligible(G1)?1-a1.MathUtils.smoothstep(s1(),600,850):0,W1=X1.capture(G1,(U2)=>{h1.set("waterMask",!0),E1.envHeightMask.value=1;try{A1(U2)}finally{h1.set("waterMask",!1),E1.envHeightMask.value=0}},1,R.msaa,c>0?I2.reach(G1):0),D1=performance.now();if(I2.present(G1,W1,c),p1.center=k.target,n1.render(G1,H,s1(),i,p1),!k2&&D1-L2>280)L2=D1,M8();if(!G.dataset.ready)G.dataset.ready="true",N.textContent="",Y?.(!0),a0();if(p1.coordinates){let{x:U2,z:D2}=k.target,[V2,s2,a2,o2]=E.info.bounds,K8=U2>=V2&&U2<=a2&&D2>=s2&&D2<=o2;Q("ground-readout").textContent=(116.304+U2/85403.82).toFixed(5)+"° E　"+(39.992-D2/111034.48).toFixed(5)+"° N"+(K8?"　地形约 "+(h1.height(U2,D2)+h1.info.datum).toFixed(1)+" m":"")}let k1=W(k.getAzimuthalAngle()),v1=90-W(k.getPolarAngle()),T2=W(Math.atan2(Math.sin(V(k1)),Math.sin(V(v1))*Math.cos(V(k1))));Q("north").style.transform="rotate("+T2+"deg)";{let U2=Q("angle"),D2=Math.round(v1)+"°";if(U2.value!==D2)U2.value=D2,U2.setAttribute("aria-label","俯角 "+D2),U2.title="俯角 "+D2+"（视线与地面的夹角）"}let g2=T?"":(0.12+0.88*a1.MathUtils.smoothstep(s1(),220,1500)).toFixed(2);if(U&&U.style.opacity!==g2)U.style.opacity=g2;G.dataset.azimuth=k1.toFixed(2),G.dataset.pitch=v1.toFixed(2),G.dataset.span=s1().toFixed(2)}let k2=!1,l2;function b2(){if(!$1||!t||!_()||b1)return;b1=setTimeout(()=>{if(b1=0,!_())return;G1.updateMatrixWorld();let X=s1()/Math.max(1,D.clientHeight),R=(D.clientWidth+D.clientHeight)*X;for(let c of[h,E])c.detail(X,k.target,R);C?.detail(X),U1?.update(G1,D,s1(),i),z1?.update(G1,D,s1(),i),b?.update(G1,D,s1()),s.update(k.target,s1(),{azimuth:k.getAzimuthalAngle(),pitch:Math.PI/2-k.getPolarAngle(),aspect:G1.right/G1.top}),v?.update(k.target,s1())},k2?150:85)}function w2(){if(!_())return;let X=new URLSearchParams;if(l.write(X),i)X.set("place",i);if(n2.source==="override")X.set("quality",n2.tier);X.set("at",[k.target.x,k.target.y,k.target.z].map((c)=>c.toFixed(1)).join(",")),X.set("orbit",[W(k.getAzimuthalAngle()),90-W(k.getPolarAngle()),s1()].map((c)=>c.toFixed(1)).join(",")),history.replaceState(null,"","#"+X),Z?.();let R=Q("pixel-link");if(R.setAttribute("data-camera-link",""),R.href="index.html?pixel=1#"+X,Q("atlas-link").href="pixel.html#"+X,T)$.querySelector("nav [data-resume=orbit]").href="index.html#"+X}function B8(){if(j1)j1=null,s.cut(null)}function X2(){if(j1&&(i!==j1.id||s1()>320||Math.hypot(k.target.x-j1.tx,k.target.z-j1.tz)>45))B8();h0(G1,k,E.info.bounds),W2(),b2(),clearTimeout(Y2),Y2=setTimeout(w2,220)}k.addEventListener("change",X2);function h2(X,R,c,W1,D1=20){k.maxPolarAngle=V(90-D1);let k1=V(T?45:R),v1=V(T?30:K(c,D1,65)),T2=3600;k.target.copy(X),G1.position.set(X.x+T2*Math.sin(k1)*Math.cos(v1),X.y+T2*Math.sin(v1),X.z+T2*Math.cos(k1)*Math.cos(v1)),G1.zoom=K(200/W1,k.minZoom,k.maxZoom),G1.updateProjectionMatrix(),k.update(),X2()}let c2=new a1.Vector2;function k8(){if(!_())return;let{clientWidth:X,clientHeight:R}=D,c=X/R;G1.left=-100*c,G1.right=100*c,G1.top=100,G1.bottom=-100,k.minZoom=200/Math.max(5700,6000/c),k.maxZoom=50;let W1=O2(),D1=T?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,W1.maxDpr,Math.sqrt(W1.pixelBudget/(X*R)));G.style.imageRendering=T?"pixelated":"auto";let k1=z.getSize(c2);if(z.getPixelRatio()!==D1||k1.x!==X||k1.y!==R)z.setPixelRatio(D1),z.setSize(X,R,!1);X1.invalidate(),G1.updateProjectionMatrix(),X2()}k.addEventListener("start",()=>{if(clearTimeout(l2),k2)return;k2=!0,$.classList.add("manipulating"),b?.motion(!0),l.motion(!0)}),k.addEventListener("end",()=>{clearTimeout(l2),l2=setTimeout(()=>{if(k2=!1,$.classList.remove("manipulating"),b?.motion(!1),l.motion(!1),!_())return;b2(),W2()},360)});let w8=null,p2=null,Z2=null,G8=()=>{return w8??=[...h.info.trees,...E.info.trees,...N1.extraTrees||[],...N1.streetTrees||[],...N1.avenueTrees||[]].map(([,X,R,c])=>{let W1=h1.height(X,R);return[X,R,W1+8.3*c,W1+2.6*c,3.4*c]}),p2??=i8.flatMap((X)=>X.replaces.map((R)=>F1.get(R)).filter(Boolean).map((R)=>({id:R.id,bounds:R.bounds}))),{boxes:p2,trees:w8}},d2=null,R8=null;function _8(X){if(d2)return d2[X]||null;R8??=y2("data/building-fronts.json").then((R)=>{if(d2=R,Z2&&i===Z2.id&&Z2.view?.equals(G1.position)&&G1.zoom===Z2.zoom)i2(Z2.id)},()=>{d2={}});return}function H8(X,R,c){if(!R||H.clientWidth>=H.clientHeight)return{};if(X)return X.roof?{roof:X.roof,over:0,...X.near?{least:X.near}:{}}:{};return c<=P0+1?{roof:0.25,over:0.2}:{}}function i2(X){if(X==="thu/avenue"){G2("avenue");return}let R=I.get(X),c=R?.bounds?R.members.map((V8)=>F1.get(V8)).filter(Boolean):null,W1=F1.get(X)||(c?{bounds:R.bounds}:null);if(!R)return;x(X),Z2=null,B8();let D1=i8.find((V8)=>V8.place===X&&V8.at),k1,v1;if(W1)v1=W1.bounds,k1=c?new a1.Vector3((v1[0]+v1[3])/2,v1[1],(v1[2]+v1[5])/2):new a1.Vector3(...W1.origin);else if(D1){let[V8,S8]=D1.at,h8=h1.height(V8,S8),I8=D1.radius;k1=new a1.Vector3(V8,h8+1,S8),v1=[V8-I8*0.7,h8,S8-I8*0.7,V8+I8*0.7,h8+Math.max(3,Math.min(10,I8*0.6)),S8+I8*0.7]}else k1=n1.anchor(R),v1=[k1.x-3,k1.y-0.5,k1.z-3,k1.x+3,k1.y+3,k1.z+3];let T2=Math.max(0.95,H.clientWidth/H.clientHeight),g2=Math.hypot(v1[3]-v1[0],v1[5]-v1[2]),U2=v1[4]-v1[1],D2=Math.max(22,1.24*g2/T2,1.2*(g2*0.48+U2*0.85));if(!W1&&!D1)D2=X==="relation/21716245"?320:135;let V2=M0(X)||(c?.length?M0(c[0].id):null);if(V2?.phone&&H.clientWidth<H.clientHeight)V2={...V2,...V2.phone};let s2=!V2&&W1&&!c?_8(X):null,a2=V2?V2.azimuth:s2?s2[2]:W1||D1?0:W(k.getAzimuthalAngle()),o2=V2?V2.tilt:W1||D1?P0:Math.min(45,90-W(k.getPolarAngle())),K8=V2?.look||V2?.front||(s2?s2.slice(0,2):null);if(V2)D2=Math.max(D2,30);if(V2?.extent)D2=V2.extent;let v8=k1;if((W1||D1)&&!T){let V8=[U1?.surfaces(),z1?.surfaces()].filter(Boolean);Z2=V8.length<2||s2===void 0?{id:X}:null;let S8=r5({meshes:V8,...G8()},(v1[0]+v1[3])/2,(v1[2]+v1[5])/2,Math.min(260,Math.max(90,D2*1.6)),new Set([X,...(c||[]).map((p8)=>p8.id)])),h8=!!(V2||s2);if(!h8&&W1)a2=(v1[3]-v1[0]>=v1[5]-v1[2]?[0,180]:[-90,90]).map((b8)=>[b8,L3(S8,v1,b8,o2,!1)+(b8===0||b8===-90?0:0.04)]).sort((b8,N3)=>b8[1]-N3[1])[0][0];let I8=V2?.tilt<m3,o8=I8?{azimuth:a2,pitch:Math.max(E0,o2)}:a5(S8,v1,a2,K(o2,m3,p3),{turn:!0,maxPitch:p3,turnLimit:V2?30:h8?45:90,trees:!h8,entrance:K8});if(Math.abs(o8.azimuth-a2)>20)K8=null;a2=o8.azimuth,o2=o8.pitch;let P8=$2(),Z8=t5(v1,a2,o2,{entrance:K8,aspect:H.clientWidth/H.clientHeight,free:P8.free,shift:(P8.bottom-P8.top)/2/P8.height,extent:V2?.extent||0,least:V2?30:22,low:V2?.low,wall:V2?.wall,...H8(V2,W1&&!c,o2)});if(window.__orbit)window.__orbit.focus={id:X,azimuth:a2,pitch:o2,...Z8};D2=Z8.extent,v8=new a1.Vector3(...Z8.target);let H3=V2?.look?V2.front:Z8.entrance;p1.focusPin=V2?.front?{id:X,pt:new a1.Vector3(H3[0],v1[4]+1.3,H3[1])}:null;let E3=L3(S8,v1,a2,o2,!0,Z8.entrance);if(I8||E3-L3(S8,v1,a2,o2,!1,Z8.entrance)>0.05){let p8=V(a2);j1={id:X,x:Z8.entrance[0],z:Z8.entrance[1],dx:Math.sin(p8),dz:Math.cos(p8),r:I8?K(0.45*Z8.extent*H.clientWidth/H.clientHeight,4,40):K(0.3*Z8.width,4,14),tx:Z8.target[0],tz:Z8.target[2],...I8?{back:6}:{},length:K((I8?20:16)/Math.tan(V(o2)),25,I8?80:60)},s.cut(j1)}}if(h2(v8,a2,o2,D2,Math.min(m3,o2)),Z2)Z2.view=G1.position.clone(),Z2.zoom=G1.zoom}let E8=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],q8=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],e=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],V1=()=>H.clientWidth<H.clientHeight||H.clientHeight<600;function $2(){let X=H.getBoundingClientRect(),R=0,c=0;for(let W1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let D1=W1.getBoundingClientRect();if(!D1.height||D1.bottom<X.top||D1.top>X.bottom)continue;if((D1.top+D1.bottom)/2-X.top<X.height/2){if(!W1.matches(".location")||V1()&&D1.width>0.35*X.width)R=Math.max(R,D1.bottom-X.top)}else c=Math.max(c,X.bottom-D1.top)}if(!B.hidden){let W1=B.getBoundingClientRect(),D1=parseFloat(getComputedStyle(B).translate.split(" ")[1])||0;if(W1.height&&W1.width>0.5*X.width)c=Math.max(c,X.bottom-(W1.top-D1)+10)}return{height:X.height,top:R,bottom:c,free:K((X.height-R-c)/X.height,0.45,1)}}function e1(X,{pitch:R,from:c,to:W1,prefer:D1,side:k1,cost:v1,depth:T2=1.06}){let g2=H.clientWidth/H.clientHeight,U2=V(R),D2=null,{height:V2,top:s2,bottom:a2,free:o2}=$2();for(let o8=c;o8<=W1;o8+=5){let P8=V(o8),Z8=[Math.sin(P8)*Math.cos(U2),Math.sin(U2),Math.cos(P8)*Math.cos(U2)],H3=[Math.cos(P8),-Math.sin(P8)],E3=[Z8[1]*-Math.sin(P8),Z8[2]*Math.cos(P8)-Z8[0]*-Math.sin(P8),-Z8[1]*Math.cos(P8)],p8=1/0,b8=-1/0,N3=1/0,C3=-1/0;for(let[S0,j0]of X){let z0=S0*H3[0]+j0*H3[1],k0=S0*E3[0]+j0*E3[2];p8=Math.min(p8,z0),b8=Math.max(b8,z0),N3=Math.min(N3,k0),C3=Math.max(C3,k0)}let q0=Math.max((C3-N3)*T2/o2,(b8-p8)*k1/g2),T0=q0*(1+v1*Math.abs(o8-D1));if(!D2||T0<D2.cost)D2={a:o8,cost:T0,extent:q0,cx:(p8+b8)/2,cy:(N3+C3)/2,xs:H3,up:E3}}let{xs:K8,up:v8,cx:V8}=D2,S8=D2.cy+(s2-a2)/2/V2*D2.extent,h8=K8[0]*v8[2]-K8[1]*v8[0],I8=new a1.Vector3((V8*v8[2]-K8[1]*S8)/h8,0,(K8[0]*S8-V8*v8[0])/h8);h2(I8,D2.a,R,D2.extent)}function t1(){if(x(""),V1()){e1([...q8,...e],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let X=H.clientWidth/H.clientHeight;e1(E8,{pitch:59,from:-40,to:50,prefer:10,side:X<1?1.1:1.04,cost:X<1?0.001:0.003})}function M2(){let X=new URLSearchParams(location.hash.slice(1)),R=J2[X.get("place")]||X.get("place"),c=X6(location.hash);if(c)l3(c,"override"),n2.source="override";if(X.get("detail")==="lean"||X.get("detail")==="full")Z6(X.get("detail")==="lean");l.restore(X);let W1=X.get("at")?.split(",").map(Number),D1=X.get("orbit")?.split(",").map(Number);if(W1?.length===3&&D1?.length===3&&[...W1,...D1].every(Number.isFinite)&&D1[2]>0){x(I.has(R)?R:""),h2(new a1.Vector3(K(W1[0],E.info.bounds[0],E.info.bounds[2]),K(W1[1],-10,100),K(W1[2],E.info.bounds[1],E.info.bounds[3])),D1[0],D1[1],D1[2],K(D1[1],E0,20));return}if(X.get("view")==="avenue"){G2("avenue");return}if(X.get("view")==="thu"){G2("thu");return}if(X.get("view")==="pku"){G2("pku");return}if(X.get("view")==="all"){t1();return}if(I.has(R)){i2(R);return}t1()}function G2(X){if(x(""),X==="all"){t1();return}if(X==="avenue"){h2(new a1.Vector3(575,0,-950),0,64,Math.max(3470,850*H.clientHeight/H.clientWidth));return}if(V1()){let R=H.clientWidth<H.clientHeight;if(X==="thu")e1(e,{pitch:55,from:-25,to:25,prefer:10,side:R?0.92:1.06,cost:0.002});else e1(q8,{pitch:R?60:55,from:-10,to:40,prefer:20,side:R?0.8:1.1,cost:0.002});return}if(X==="thu")h2(new a1.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*H.clientHeight/H.clientWidth));else h2(new a1.Vector3(-130,0,0),38,53,Math.max(1680,2540*H.clientHeight/H.clientWidth))}Q("campus-view").onchange=(X)=>{G2(X.target.value),X.target.value=""},h.onChange(Q2),E.onChange(Q2),S1.add(h.mesh,E.mesh);let q2=0;function u2(){if(q2++,M?.(q2===2?96:85,q2===2?"正在绘制首帧":"正在组装校园建筑"),q2===2){if(l.invalidate(),$1=!0,Z2&&i===Z2.id&&Z2.view?.equals(G1.position)&&G1.zoom===Z2.zoom)i2(Z2.id)}b2(),Q2()}if(U1=_0(H1,Z1,Q2,u2,w,h.thematic,"art/3d/",_,(X)=>I.get(X)?.name),z1=_0(H1,B1,Q2,u2,w,E.thematic,"art/tsinghua/",_,(X)=>I.get(X)?.name),b=m5(H1,[{campus:"pku",models:_1.models,architecture:U1},{campus:"thu",models:T1.models,architecture:z1}],h1.height,Q2,()=>l.recast()),v=J6(S1,[{campus:"pku",architecture:U1},{campus:"thu",architecture:z1}],h1.height,Q2),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:U1,thuArchitecture:z1,landmarks:b,streetLife:v,scene:S1,camera:G1};C=_5(S1,h,Q2,h1.height,P1,E.thematic);let N8=J5();J=Z5(S1,E,N8,Q2),Promise.allSettled([P1.heavy,N8,s.loaded]).then(s0);let A,g=new Promise((X)=>{A=X});Promise.all([q3,g]).then(()=>{let X=[U1,z1].filter((R)=>R.inView(G1)).map((R)=>R.requestAppearance());return Promise.allSettled(X)}).then(n0),M?.(74,"正在组装校园建筑");{let X=new a1.WebGLRenderTarget(1,1);z.setRenderTarget(X),z.compileAsync(S1,G1).catch(()=>{}).finally(()=>X.dispose()),z.setRenderTarget(null)}let m=Q("zone-legend"),o=Q("zone-list"),C1=[[h,C.data.districts],[E,E.info.districts]].flatMap(([X,R])=>R.map((c,W1)=>{let D1=[1,3,5].map((v1)=>parseInt(c.color.slice(v1,v1+2),16)/255);X.thematic.zoneColors.value[W1].set(...D1);let k1=document.createElement("button");return k1.type="button",k1.textContent=c.name,k1.style.setProperty("--zone",c.color),o.append(k1),k1.setAttribute("aria-pressed","false"),k1.onclick=()=>{o.querySelectorAll("button").forEach((V2)=>V2.setAttribute("aria-pressed",String(V2===k1))),h.set("activeZone",-1),E.set("activeZone",-1),X.set("activeZone",W1+1),x("");let[v1,T2,g2,U2]=c.bounds,D2=new a1.Vector3((v1+g2)/2,h1.height(...c.center),(T2+U2)/2);h2(D2,0,64,Math.max((g2-v1)*H.clientHeight/H.clientWidth,U2-T2)*1.28+35)},{name:c.name,pt:new a1.Vector3(c.center[0],h1.height(...c.center)+2,c.center[1])}}));function O1(){h1.set("activeZone",0),o.querySelectorAll("button").forEach((X)=>X.setAttribute("aria-pressed","false")),t1()}Q("drive-arrows").onchange=(X)=>{C.guide.visible=X.target.checked,J.guide.visible=X.target.checked,Q2()},Q("zone-all").onclick=O1,Q("districts").onchange=(X)=>{let R=X.target.checked;if(m.hidden=!R,h1.set("districtView",R),p1.zones=R?C1:null,R)O1();E2(),Q2()};let x1=new a1.BufferGeometry,B2=[];for(let[X,R]of n.points)B2.push(X,h1.height(X,R)+0.15,R);x1.setAttribute("position",new a1.Float32BufferAttribute(B2,3));let u1=new a1.Points(x1,new a1.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));u1.visible=!1,u1.renderOrder=3,S1.add(u1),new ResizeObserver(()=>{F(),k8()}).observe(H),$8(()=>{k8(),b2(),Q2()});function r1(X,R=0){h2(k.target.clone(),W(k.getAzimuthalAngle())+X,90-W(k.getPolarAngle())+R,s1(),90-W(k.maxPolarAngle))}function A2(X){G1.zoom=K(G1.zoom*X,k.minZoom,k.maxZoom),G1.updateProjectionMatrix(),k.update(),X2()}P.onchange=()=>{let X=P.value;if(Q("find-place").value)Q("find-place").value="",B3();X?i2(X):t1()},Q("fit").onclick=t1,Q("north").onclick=()=>r1(-W(k.getAzimuthalAngle())),Q("plus").onclick=()=>A2(1.35),Q("minus").onclick=()=>A2(0.7407407407407407),Q("turn-left").onclick=()=>r1(-45),Q("turn-right").onclick=()=>r1(45);let H2=Q("map-layers"),l1=Q("layers-button"),U8;function D8(X){if(z3(H2,l1,X),!X)return;let R=I.get(i),c=Q("place-evidence");if(c.replaceChildren(),!R?.source)return;U8??=fetch("data/appearance-references.json").then((W1)=>{if(!W1.ok)throw Error(W1.status);return W1.json()}).catch(()=>{return U8=null,{}}),U8.then((W1)=>{let D1=W1[R.id];if(!D1||i!==R.id||H2.hidden||!c.isConnected)return;let k1=document.createElement("p");if(k1.textContent=D1.note+" ",D1.url){let v1=document.createElement("a");v1.href=D1.url,v1.target="_blank",v1.rel="noreferrer",v1.textContent="复核资料",k1.append(v1)}c.querySelector("[data-appearance]")?.remove(),k1.dataset.appearance="",c.append(k1)}),c.append(document.createTextNode(R.name+(R.heightNote?" · "+R.heightNote:"")+"。"+(R.formNote||"")+" "));for(let[W1,D1]of[[R.source,"位置来源"],[R.guide,R.heightNote?"标高依据":"校方导览"],[R.formSource,"立面资料"]]){if(!W1||!/^https?:/.test(W1))continue;let k1=document.createElement("a");k1.href=W1,k1.target="_blank",k1.rel="noreferrer",k1.textContent=D1,c.append(k1," ")}}l1.onclick=()=>D8(l1.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(X)=>{if(!H2.hidden&&!H2.contains(X.target)&&!l1.contains(X.target)&&!(j3()&&X.target.closest("#orbit-canvas,#pins"))&&!X.target.closest(".zoom,.orientation"))D8(!1)}),l1.addEventListener("keydown",(X)=>{if(X.key==="Escape")D8(!1)}),H2.addEventListener("keydown",(X)=>{if(X.key==="Escape")D8(!1),l1.focus()});function E2(){let X=Number(Q("basemap").value),R=X===0,c=R&&!p1.contours;Q("terrain-note").hidden=!p1.contours,p1.flat=!c,l.physical(c&&!Q("districts").checked&&!H2.querySelector("[data-layer=canopyHeights]").checked&&!H2.querySelector("[data-layer=compareWater]").checked),h1.set("baseline",X),H1.visible=c;let W1=H2.querySelector("[data-layer=roads]").checked;if(C.roads.visible=R&&W1,J.roads.visible=c&&W1,C.sports.visible=R,J.sports.visible=c,s.group.visible=c&&Q("trees").checked,Q("trees").disabled=!c,Q("outline-control").hidden=R,Q("baseline-credit").hidden=R,Q("raster-credit").hidden=R,Q("raster-credit").textContent=X===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",X===3)Q("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(X===1)Q("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(X===2)Q("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";Q2()}Q("source-photo").addEventListener("click",()=>{let{x:X,z:R}=k.target,c=Math.max(55,Math.min(650,s1()*0.54)),W1=[116.304+(X-c)/85403.82,39.992-(R+c)/111034.48,116.304+(X+c)/85403.82,39.992-(R-c)/111034.48],D1=new URLSearchParams({bbox:W1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});Q("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+D1}),Q("imagery-link").addEventListener("click",()=>{let{x:X,z:R}=k.target,c=new URL("https://www.arcgis.com/apps/mapviewer/index.html");c.search=new URLSearchParams({basemap:"satellite",center:[116.304+X/85403.82,39.992-R/111034.48].map((W1)=>W1.toFixed(6)).join(","),level:"18"}),Q("imagery-link").href=c.href}),Q("basemap").onchange=E2,Q("outlines").onchange=(X)=>{h1.set("outlines",X.target.checked),Q2()},Q("trees").onchange=E2,Q("name-density").onchange=(X)=>{p1.density=X.target.value,Q2()},Q("history-trees").onchange=(X)=>{u1.visible=X.target.checked,Q("history-legend").hidden=!u1.visible,Q2()},Q("coordinates").onchange=(X)=>{p1.coordinates=X.target.checked,Q("ground-readout").hidden=!X.target.checked,Q("map-centre").hidden=!X.target.checked,Q2()},Q("laser-points").onchange=(X)=>{p1.laser=X.target.checked,Q2()};for(let X of H2.querySelectorAll("[data-layer]"))X.onchange=()=>{let R=X.dataset.layer;if(h1.set(R,X.checked),R==="roads")C.roads.visible=X.checked&&Number(Q("basemap").value)===0,J.roads.visible=C.roads.visible&&!p1.contours;if(R==="contours")p1.contours=X.checked,Q("height-legend").hidden=!X.checked,E2();if(R==="canopyHeights"||R==="compareWater")E2();if(R==="canopyHeights")Q("canopy-legend").hidden=!X.checked;if(R==="compareWater")Q("water-legend").hidden=!X.checked;Q2()};Q("contour-step").onchange=(X)=>{p1.interval=Number(X.target.value),h1.set("interval",p1.interval),H2.querySelector("[data-layer=contours]").checked=!0,h1.set("contours",!0),p1.contours=!0,Q("height-legend").hidden=!1,E2(),Q2()};let f2=Q("find-place"),J8=[...P.options].filter((X)=>X.value),K3=new Map(J8.map((X)=>[X.value,X])),Y3=(X)=>!!i8.find((R)=>R.place===X||R.replaces.includes(X)||R.clip?.model===X)||!!I.get(X)?.members?.some((R)=>i8.some((c)=>c.replaces.includes(R))),Q3=N6(J8.map((X)=>I.get(X.value)||{id:X.value,name:X.textContent}),{landmark:Y3,featured:(X)=>m1.has(X.id)||!!X.major,locate:(X)=>{let R=F1.get(X.id),c=R?R.origin:n1.anchor(X);return R?[c[0],c[2]]:[c.x,c.z]}}),f1=(X,R,c)=>{let W1=!1;for(let D1=0,k1=X.length-1;D1<X.length;k1=D1++){let[v1,T2]=X[D1],[g2,U2]=X[k1];if(T2>c!==U2>c&&R<(g2-v1)*(c-T2)/(U2-T2)+v1)W1=!W1}return W1},F2=()=>{let{x:X,z:R}=k.target;return{campus:f1(e,X,R)?"thu":"pku",at:[X,R]}},g8={thu:"清华",pku:"北大"},T8=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),N2=Q("place-matches"),x8=new Map(J8.map((X)=>[X,X.parentElement])),l8=!1;function e8(X){if(!X)return;if(f2.value="",N2.hidden=!0,B3(),i2(X.value),f2.blur(),N2.contains(document.activeElement))H.focus({preventScroll:!0})}function B3(){let X=f2.value.trim().toLowerCase(),R=F2(),c=X?Q3(X,R).map((D1)=>K3.get(D1.id)):J8,W1=X?[]:d().map((D1)=>K3.get(D1)).filter(Boolean);if(!N2.hidden)N2.hidden=!X&&!W1.length;if((X||W1.length)&&document.activeElement===f2){N2.replaceChildren();let D1=new Map;if(!X)D1.set("最近",W1);for(let k1 of X?c.slice(0,8):[]){let v1=I.get(k1.value)?.campus==="thu"?"thu":"pku",T2=x8.get(k1).label,g2=v1===R.campus||T2.includes(g8[v1])?T2:T2+" · "+g8[v1];if(!D1.has(g2))D1.set(g2,[]);D1.get(g2).push(k1)}for(let[k1,v1]of D1){let T2=document.createElement("div");T2.className="match-section",T2.setAttribute("role","presentation"),T2.textContent=k1,N2.append(T2);for(let g2 of v1){let U2=document.createElement("button");U2.type="button",U2.title=g2.textContent,U2.setAttribute("aria-label",g2.textContent+"，"+k1);let D2=document.createElement("i"),V2=document.createElement("span"),s2=document.createElement("b");D2.className="match-glyph",D2.setAttribute("aria-hidden","true"),D2.innerHTML=y0(g2.textContent,x8.get(g2).label),s2.textContent=g2.textContent,V2.append(s2),U2.append(D2,V2),U2.onclick=()=>e8(g2),N2.append(U2)}}if(X&&!c.length){let k1=document.createElement("p");k1.textContent="没有匹配的地点",N2.append(k1)}if(!T8.matches){let k1=f2.closest(".location");N2.style.top=k1.offsetTop+k1.offsetHeight+8+"px",N2.style.left=k1.offsetLeft+"px",N2.style.width=Math.max(k1.offsetWidth,340)+"px"}N2.hidden=!1}if(!T8.matches||l8){if(X||l8){for(let D1 of c1.values())D1.replaceChildren();for(let D1 of T8.matches?J8:c)x8.get(D1).append(D1)}l8=!!X&&!T8.matches,P.options[0].textContent=X&&!c.length?"没有匹配的地点":"浏览校园",P.value=l8?"":i}return c[0]}function F0(){if(T8.matches&&document.activeElement===f2)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",F0),f2.onfocus=()=>{F0(),B3()},f2.oninput=B3,f2.onkeydown=(X)=>{if(X.isComposing)return;if(X.key==="Enter")e8(B3()),X.preventDefault();if(X.key==="ArrowDown"&&!N2.hidden)X.preventDefault(),N2.querySelector("button")?.focus();if(X.key==="Escape")N2.hidden=!0,f2.blur()};let C0=(X)=>{if(!N2.contains(X.relatedTarget)&&X.relatedTarget!==f2)N2.hidden=!0};f2.addEventListener("focusout",C0),N2.addEventListener("focusout",C0),N2.onkeydown=(X)=>{if(X.key==="Escape"){f2.focus(),N2.hidden=!0;return}if(X.key==="ArrowDown"||X.key==="ArrowUp"){X.preventDefault();let R=[...N2.querySelectorAll("button")],c=R.indexOf(X.target);(X.key==="ArrowDown"?R[c+1]:R[c-1]||f2)?.focus()}},T8.addEventListener("change",()=>{N2.hidden=!0,B3()});let s8=null;G.addEventListener("pointerdown",(X)=>{s8=X.isPrimary&&X.button===0&&!X.shiftKey?[X.clientX,X.clientY]:null}),G.addEventListener("pointercancel",()=>s8=null),G.addEventListener("pointermove",(X)=>{if(s8&&Math.hypot(s8[0]-X.clientX,s8[1]-X.clientY)>4)s8=null});function R0(X,R){if(!$1||!H1.visible)return;let c=G.getBoundingClientRect();q.set((X-c.left)/c.width*2-1,1-(R-c.top)/c.height*2),L.setFromCamera(q,G1);let W1=[U1.pick(L),z1.pick(L),b.pick(L)].filter(Boolean).sort((D1,k1)=>D1.distance-k1.distance)[0];if(W1)i2(W1.id)}G.addEventListener("pointerup",(X)=>{if(s8)R0(X.clientX,X.clientY);s8=null});let W6=x0(G,{read:()=>({x:k.target.x,z:k.target.z,heading:W(k.getAzimuthalAngle()),pitch:90-W(k.getPolarAngle()),span:s1()}),apply:(X)=>h2(new a1.Vector3(X.x,k.target.y,X.z),X.heading,X.pitch,X.span),limits:()=>({min:200/k.maxZoom,max:200/k.minZoom}),fixed:()=>T,start:()=>k.dispatchEvent({type:"start"}),end:()=>k.dispatchEvent({type:"end"}),pick:R0});return window.addEventListener("keydown",(X)=>{if(!_()||X.target.closest?.("select,input,a,button")||X.ctrlKey||X.metaKey)return;switch(X.key){case"ArrowLeft":r1(-10);break;case"ArrowRight":r1(10);break;case"ArrowUp":r1(0,5);break;case"ArrowDown":r1(0,-5);break;case"+":case"=":A2(1.25);break;case"-":A2(0.8);break;case"Home":t1();break;default:return}X.preventDefault()}),G.addEventListener("webglcontextlost",(X)=>{X.preventDefault(),L1.lose()}),G.addEventListener("webglcontextrestored",()=>L1.restore()),{resume(X){let R=new URLSearchParams(location.search).get("pixel")==="1",c=R&&new URLSearchParams(location.search).get("panel")==="weather"&&(!t||X);T=R,k.enableRotate=!T,$.classList.toggle("fixed-projection",T),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",T);for(let D1 of $.querySelectorAll("nav a"))if(D1.dataset.resume===(T?"pixel":"orbit"))D1.setAttribute("aria-current","page");else D1.removeAttribute("aria-current");if(T)I1(!1);else I1(Q("rotate-mode").getAttribute("aria-pressed")==="true");if(Q("north").disabled=T,T)document.title="云上校园 · 等距模式";if(l.resume(),F(),k8(),!t)h2(new a1.Vector3,40,34,320),t=!0,X=!0;if(X)M2();if(A(),c&&Q("env-panel").hidden)Q("env-button").click();w2(),b2(),Q2()},suspend(){if(W6.cancel(),l.suspend(),X1.release(),I2.release(),clearTimeout(l2),k2=!1,$.classList.remove("manipulating"),b?.motion(!1),l.motion(!1),clearTimeout(Y2),clearTimeout(b1),b1=0,cancelAnimationFrame(g1),g1=0,D8(!1),Q("env-button").getAttribute("aria-expanded")==="true")Q("env-button").click()},flush:w2}}export{x9 as mountOrbit};
