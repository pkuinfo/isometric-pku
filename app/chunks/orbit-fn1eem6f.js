import{a as s8,b as h0,c as V6,d as W6,e as M6,f as G6,g as U6}from"./app-mnbkwz3q.js";import{la as p3,ma as R8,na as x2,oa as N6}from"./app-hfxnr8w7.js";import{pa as t3,qa as W5,ra as F3,sa as X3,ua as Z3,va as e3}from"./app-3k7vrh9e.js";import{Ja as z3,Ka as U3,La as i2,Ma as O2,Na as Q6,Oa as o3,Pa as $8,Qa as B6,Ra as H6,Ta as k3}from"./app-kmnrtnd8.js";import{rc as J1}from"./app-ch9kdhag.js";function g0($,Z,Y,M,D){let Q=Y.heading*Math.PI/180,N=Y.span/D,H=($-M/2)*N,G=(Z-D/2)*N/Math.sin(Y.pitch*Math.PI/180);return[H*Math.cos(Q)+G*Math.sin(Q),G*Math.cos(Q)-H*Math.sin(Q)]}function x0([$,Z]){let Y=Z.x-$.x,M=Z.y-$.y;return{x:($.x+Z.x)/2,y:($.y+Z.y)/2,distance:Math.max(1,Math.hypot(Y,M)),angle:Math.atan2(M,Y)}}function I6($,Z,Y){if(Y)return"transform";let[M,D]=Z.map((H,G)=>({x:H.x-$[G].x,y:H.y-$[G].y})),Q=Math.hypot(M.x+D.x,M.y+D.y)/2,N=Math.hypot(M.x-D.x,M.y-D.y)/2;if(Q>=5&&Q>N*1.4&&M.x*D.x+M.y*D.y>0)return"orbit";if(N>=5)return"transform";return null}function A6($,Z,Y,M,D,Q,N,H){let G={...$},U=Z[0],L=Y[0];if(Y.length===2){if(U=x0(Z),L=x0(Y),M==="orbit")return G.heading-=(L.x-U.x)*0.3,G.pitch=Math.max(20,Math.min(65,$.pitch-(L.y-U.y)*0.22)),G;G.span=Math.min(H.max,Math.max(H.min,$.span*U.distance/L.distance));let W=L.angle-U.angle;if(!D)G.heading+=Math.atan2(Math.sin(W),Math.cos(W))*180/Math.PI}let K=g0(U.x,U.y,$,Q,N),V=g0(L.x,L.y,G,Q,N);return G.x+=K[0]-V[0],G.z+=K[1]-V[1],G}function v0($,{read:Z,apply:Y,limits:M,fixed:D,start:Q,end:N,pick:H}){let G=new Map,U=[],L=[],K=null,V=null,W=0,I=()=>Array.from(G.values());function C(){if(cancelAnimationFrame(W),W=0,!G.size||G.size>2)return;let k=I();if(k.every((O,t)=>O.x===U[t].x&&O.y===U[t].y))return;if(k.length===2){let O=I6(L,k,D());if(O)K=O,L=k;if(!K)return}if(k.length===1&&V)return;Y(A6(Z(),U,k,K,D(),$.clientWidth,$.clientHeight,M())),U=k}function T(){U=I(),L=U,K=null}function z(k){let O=$.getBoundingClientRect();return{x:k.clientX-O.left,y:k.clientY-O.top}}function A(k){if(k.pointerType!=="touch")return;k.stopImmediatePropagation(),C();let O=z(k);if(V=G.size===0?O:null,!G.size)Q();G.set(k.pointerId,O),$.setPointerCapture(k.pointerId),T()}function E(k){if(!G.has(k.pointerId))return;k.stopImmediatePropagation();let O=z(k);if(V&&Math.hypot(V.x-O.x,V.y-O.y)>4)V=null;if(G.set(k.pointerId,O),!W)W=requestAnimationFrame(C)}function S(k){if(!G.has(k.pointerId))return;if(k.stopImmediatePropagation(),k.type==="pointerup")E(k);else V=null;if(C(),G.delete(k.pointerId),T(),!G.size){if(N(),V)H(k.clientX,k.clientY)}V=null}function j(){cancelAnimationFrame(W),W=0,V=null;let k=[...G.keys()];G.clear(),T();for(let O of k)if($.hasPointerCapture(O))$.releasePointerCapture(O);if(k.length)N()}for(let[k,O]of Object.entries({pointerdown:A,pointermove:E,pointerup:S,pointercancel:S,lostpointercapture:S}))$.addEventListener(k,O,!0);return window.addEventListener("blur",j),{cancel:j}}import*as b2 from"three";import*as _2 from"three";var F1={envSun:{value:new _2.Vector3(0,1,0)},envBeam:{value:new _2.Vector3(1,1,1)},envSky:{value:new _2.Vector3(0.7,0.7,0.7)},envGround:{value:new _2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new _2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new _2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new _2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new _2.Vector4},envPhenology:{value:new _2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new _2.Vector3},envGlow:{value:new _2.Vector3},envFocus:{value:new _2.Vector3},envEye:{value:new _2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new _2.Matrix4},envNearInfo:{value:new _2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new _2.Matrix4},envTopInfo:{value:new _2.Vector4(640,200,0,0)},envHeightMask:{value:0}},E6=[0.085,0.16,0.33],_6=[0.05,0.06,0.07];function n3($,Z){let Y=Math.max($,-3),M=1/(Math.sin(Y*Math.PI/180)+0.15*Math.pow(Y+3.885,-1.253));return E6.map((D,Q)=>Math.exp(-(D+_6[Q]*(1+4*Z))*M))}var b0=($,Z,Y)=>{return $=Math.min(1,Math.max(0,($-Z)/(Y-Z))),$*$*(3-2*$)},i3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function s3({alt:$,cloud:Z,rain:Y,snow:M,haze:D,day:Q,twilight:N,daylight:H}){let G=(l,Y1)=>Math.exp(-(((Q-l)/Y1)**2)),U=G(205,60),L=G(15,50)+G(365,50),K=0.08+0.1*U-0.03*L+0.6*D+0.15*Y,V=n3(60,K),W=n3(Math.max($,-1),K).map((l,Y1)=>(l/V[Y1])**0.6),I=n3(Math.max($,6),K).map((l,Y1)=>(l/V[Y1])**0.6),C=i3(I),T=[1.42,0.88,0.47],z=1-b0($,-1,7),A=I.map((l,Y1)=>l/C*(1-z)+T[Y1]*z),E=b0($,-1,0.6),S=Math.max(i3(W),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),j=0.92+0.06*H,k=A.map((l)=>j*l*S*E*(1-Z*0.94)),O=Z*N*(0.3+0.08*H-0.07*Y+0.06*M),t=(0.72-0.14*H*(1-Z))*(1-Z)+Z,y=[(0.46+0.1*N+0.3*H)*t+O,(0.55+0.09*N+0.255*H)*t+O*0.97,(0.69+0.03*N+0.22*H)*t+O*0.9],$1=i3(y),e=Math.min(1,K*0.9+D*0.6);y=y.map((l,Y1)=>l*(1-e)+$1*[1.03,1,0.96][Y1]*e);let u=y.map((l,Y1)=>l*[0.7,0.66,0.56][Y1]+k[Y1]*0.16*[1,0.96,0.88][Y1]);return{beam:k,sky:y,ground:u}}function f0($,Z,Y){let M=null,D=0,Q=new _2.OrthographicCamera;Q.layers.set(2);let N=new _2.Color(16777215);return{render(H,G,U,L){if(D!==U)M?.dispose(),M=new _2.WebGLRenderTarget(U,U,{minFilter:_2.NearestFilter,magFilter:_2.NearestFilter,generateMipmaps:!1}),D=U;let K=new _2.Box3().setFromPoints(G),V=K.getCenter(new _2.Vector3);Q.position.set(V.x,K.max.y+10,V.z),Q.up.set(0,0,-1),Q.lookAt(V.x,K.min.y,V.z),Q.updateMatrixWorld();let W=Math.max(K.max.x-K.min.x,K.max.z-K.min.z);Object.assign(Q,{left:-W/2,right:W/2,top:W/2,bottom:-W/2,near:1,far:K.max.y-K.min.y+20}),Q.updateProjectionMatrix(),Z.envTopMatrix.value.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Z.envTopInfo.value.set(W,Q.far-Q.near,0,0);let{background:I,overrideMaterial:C}=H,T=$.getRenderTarget();H.background=N,H.overrideMaterial=Y;let z=(A)=>{$.setRenderTarget(A),$.render(H,Q)};if(L)L(M,z);else z(M);$.setRenderTarget(T),H.overrideMaterial=C,H.background=I,Z.envTop.value=M.texture},dispose(){M?.dispose(),Z.envTop.value=null}}}var n2=`
#include <packing>
uniform sampler2D envShadow,envLampMap,envCityMap,envTop;
// City map (4 m texels close up): cubic B-spline in four bilinear taps. Read bilinearly, its road,
// campus and land masks drew 45° chamfered stair steps one texel wide wherever a mask edge runs
// across the grid (燕东园 at 60 m and 315 m, r60); the B-spline gives smooth, round contours.
// Mip selection keeps the plain derivatives of uv, so far views read the same.
vec3 citySample(vec3 p){
  vec2 uv=(p.xz-vec2(${s8[0]}.0,${s8[1]}.0))/vec2(${s8[2]-s8[0]}.0,${s8[3]-s8[1]}.0);
  vec2 size=vec2(textureSize(envCityMap,0)),st=uv*size-.5,i=floor(st),f=st-i,f2=f*f,f3=f2*f;
  vec2 w0=(1.-3.*f+3.*f2-f3)/6.,w1=(4.-6.*f2+3.*f3)/6.,w2=(1.+3.*f+3.*f2-3.*f3)/6.,w3=f3/6.;
  vec2 g0=w0+w1,g1=w2+w3,h0=(i-.5+w1/g0)/size,h1=(i+1.5+w3/g1)/size;
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  return g0.y*(g0.x*textureGrad(envCityMap,vec2(h0.x,h0.y),dx,dy).rgb+g1.x*textureGrad(envCityMap,vec2(h1.x,h0.y),dx,dy).rgb)
        +g1.y*(g0.x*textureGrad(envCityMap,vec2(h0.x,h1.y),dx,dy).rgb+g1.x*textureGrad(envCityMap,vec2(h1.x,h1.y),dx,dy).rgb);
}
uniform float envSpan;
// Neutral pale grey: the city around the campuses is concrete and asphalt, not sand.
// Same ink at every zoom: nothing may change colour with the view span. The city's streets are no
// longer inked from the soft road raster (a pale ghost that dissolved away from the campus): they
// are drawn as asphalt from their centrelines (orbit-city-streets.js), so the plane is plain.
vec3 cityInk(vec3 c,bool roads){return vec3(.90,.90,.885);}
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
  // Streets outside the campus lamp map glow at night on their own ribbons (orbit-city-streets.js).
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
`;var P6=40;function y0($,Z,Y){let M=new b2.Scene,D=new b2.Camera,Q=new b2.Frustum,N=new b2.Matrix4,H=Z.map(([E,S])=>new b2.Box3(new b2.Vector3(E,-12,S),new b2.Vector3(E+64,20,S+64))),G=matchMedia("(prefers-reduced-motion: reduce)"),U={...F1,frame:{value:null},crop:{value:new b2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new b2.Matrix4},upUV:{value:new b2.Vector2},ceiling:{value:1},texel:{value:new b2.Vector2(1,1)}},L=new b2.Vector4,K=new b2.ShaderMaterial({uniforms:U,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),V=new b2.Mesh(new b2.PlaneGeometry(2,2),K);V.frustumCulled=!1,M.add(V);let W,I;function C(){clearTimeout(W),cancelAnimationFrame(I)}function T(){if(document.hidden||!U.frame.value)return;if(U.seconds.value=performance.now()/1000,$.render(M,D),U.waves.value>0&&!G.matches)W=setTimeout(()=>{I=requestAnimationFrame(T)},40)}function z(E){return E.updateMatrixWorld(),Q.setFromProjectionMatrix(N.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse)),H.some((S)=>Q.intersectsBox(S))}function A(){if(C(),!document.hidden)Y()}return G.addEventListener("change",A),document.addEventListener("visibilitychange",A),{reach(E){return E.updateMatrixWorld(),L.set(0,1,0,0).applyMatrix4(E.matrixWorldInverse),2*P6*Math.abs(L.y)},eligible(E){return!G.matches&&!document.hidden&&z(E)},present(E,S,j){C(),U.frame.value=S.texture,U.crop.value.copy(S.crop),U.ceiling.value=S.ceiling??1;let k=S.texture.image;if(k?.width)U.texel.value.set(1/k.width,1/k.height);U.waves.value=j,U.toWorld.value.multiplyMatrices(E.matrixWorld,E.projectionMatrixInverse),L.set(0,1,0,0).applyMatrix4(E.matrixWorldInverse).applyMatrix4(E.projectionMatrix),U.upUV.value.set(L.x*0.5,L.y*0.5),T()},stop:C,release(){C(),U.frame.value=null}}}var F8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",L6={gate:F8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:F8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:F8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:F8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:F8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:F8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:F8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:F8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:F8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:F8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:F8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:F8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:F8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},O6=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function F6($="",Z=""){for(let Y of[$,Z])for(let[M,D]of O6)if(D.test(Y))return M;return"pin"}function u0($,Z){return L6[F6($,Z)]}function p0($,Z,Y){let[M,D,Q,N]=h0.bounds,H=360,G=Z.getAzimuthalAngle(),U=Z.getPolarAngle(),L=Math.sin(G),K=Math.cos(G),V=Math.max(0.1,Math.cos(U)),W=Math.sin(U)/V,I=($.right-$.left)/($.top-$.bottom),C=I*Math.abs(K)+Math.abs(L)/V,T=I*Math.abs(L)+Math.abs(K)/V,z=Math.min((Q-M-720)/C,(N-D-720)/T),A=Math.min(($.top-$.bottom)/$.zoom,z),E=Z.target,S=(l,Y1,P)=>Math.max(Y1,Math.min(P,l));E.y=S(E.y,-10,100);let j=A*C/2,k=A*T/2,O=E.y*W*L,t=E.y*W*K;E.x=S(E.x,Math.max(Y[0],M+360+j+O),Math.min(Y[2],Q-360-j+O)),E.z=S(E.z,Math.max(Y[1],D+360+k+t),Math.min(Y[3],N-360-k+t));let y=A*0.65*W+500,$1=Math.max(3600,y+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar($1).add(E);let e=($.top-$.bottom)/A,u=$1+y+400;if(Math.abs($.zoom-e)>0.0000000001||Math.abs($.far-u)>0.001)$.zoom=e,$.far=u,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as Y8 from"three";function m0($){let Z=new Y8.OrthographicCamera,Y=new Y8.Matrix4,M=new Y8.Matrix4,D=new Y8.Vector2,Q=new Y8.Vector4,N={texture:null,crop:Q,drawn:!1,ceiling:1},H=new Map,G=null,U="",L=!1,K=!1,V=[0,0,0,0],W=[],I=new Y8.Vector3;function C(z,A){let E=1/0,S=1/0,j=-1/0,k=-1/0;for(let O of W)for(let t=0;t<8;t++){I.set(t&1?O.max.x:O.min.x,t&2?O.max.y:O.min.y,t&4?O.max.z:O.min.z).applyMatrix4(M);let y=(I.x+1)/2*z,$1=(I.y+1)/2*A;E=Math.min(E,y),S=Math.min(S,$1),j=Math.max(j,y),k=Math.max(k,$1)}return E=Math.max(V[0],Math.floor(E)-2),S=Math.max(V[1],Math.floor(S)-2),j=Math.min(V[2],Math.ceil(j)+2),k=Math.min(V[3],Math.ceil(k)+2),j>E&&k>S?[E,S,j-E,k-S]:null}function T(z){Y.copy(M).multiply(z.matrixWorld).multiply(z.projectionMatrixInverse);let A=Y.elements;Q.set(A[0],A[5],(1+A[12]-A[0])/2,(1+A[13]-A[5])/2)}return{get damageDraw(){return Boolean(N.damageDraw)},invalidate(){L=!1,W.length=0},damage(z){if(!L)return;for(let A of z)W.push(A.clone())},get scissored(){return V[2]-V[0]<(G?.width||0)||V[3]-V[1]<(G?.height||0)},release(){for(let z of H.values())z.dispose();H.clear(),G=null,U="",N.texture=null,L=!1},capture(z,A,E=1,S=4,j=0){if(z.updateMatrixWorld(),$.getDrawingBufferSize(D),E<1)D.set(Math.max(1,Math.round(D.x*E)),Math.max(1,Math.round(D.y*E)));S=Math.min(S,$.capabilities.maxSamples);let k=E+"/"+S;if(k!==U)U=k,L=!1,G=H.get(U)||null;N.drawn=!1;let O=0.87,t=Math.ceil(D.y*(1/O-1)/2),y=j?Math.ceil(D.y*0.75):0,$1=(z.top-z.bottom)/z.zoom/D.y,e=j?Math.min(t+y,Math.max(t,Math.ceil(j/$1))):0,u=D.x+2*Math.ceil(D.x*(1/O-1)/2),l=D.y+2*t+y;if(!G){G=new Y8.WebGLRenderTarget(u,l,{minFilter:Y8.LinearFilter,magFilter:Y8.LinearFilter,generateMipmaps:!1,samples:S}),H.set(U,G);for(let[N1,V1]of H)if(H.size>2&&V1!==G)V1.dispose(),H.delete(N1)}else if(G.width!==u||G.height!==l)G.setSize(u,l),L=!1;if(L)T(z);if(L)Q.z=Math.round(Q.z*u)/u,Q.w=Math.round(Q.w*l)/l;let Y1=Q.z*u,P=Q.w*l,H1=Y1+Q.x*u,B1=Math.min(l,P+Q.y*l+e),h=16,r=!L||Z.quaternion.angleTo(z.quaternion)>0.000001||Math.abs(Q.x*u/D.x-1)>0.00001||Math.abs(Q.y*l/D.y-1)>0.00001;if(r||Y1<V[0]+(j&&V[0]>0?h:0)-0.001||P<V[1]-0.001||H1>V[2]-(j&&V[2]<u?h:0)+0.001||B1>V[3]+0.001||P+Q.y*l>V[3]+0.001){Z.copy(z),Z.left*=u/D.x,Z.right*=u/D.x;let N1=z.top+z.bottom+y*(z.top-z.bottom)/D.y/z.zoom,V1=(z.top-z.bottom)*(D.y+2*t+y)/D.y/2;Z.top=N1/2+V1,Z.bottom=N1/2-V1,Z.updateProjectionMatrix(),Z.updateMatrixWorld(),M.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse);let G1=(u-D.x)/2,_1=K&&r,j1=j?Math.min(l,2*t+D.y+e):l;if(_1)V.splice(0,4,Math.max(0,G1-(j?h:0)),t,Math.min(u,G1+D.x+(j?h:0)),j?j1:t+D.y);else V.splice(0,4,0,0,u,j1);let l1=$.getRenderTarget();G.scissor.set(V[0],V[1],V[2]-V[0],V[3]-V[1]),G.scissorTest=_1,$.setRenderTarget(G);try{A(Z)}finally{G.scissorTest=!1,G.scissor.set(0,0,u,l),$.setRenderTarget(l1)}L=!0,N.drawn=!0,W.length=0,T(z),K=!0}else if(W.length){let N1=C(u,l);if(W.length=0,N1){let V1=$.getRenderTarget();G.scissor.set(...N1),G.scissorTest=!0,$.setRenderTarget(G),N.damageDraw=!0;try{A(Z)}finally{N.damageDraw=!1,G.scissorTest=!1,G.scissor.set(0,0,u,l),$.setRenderTarget(V1)}N.drawn=!0}K=!1}else K=!1;return N.texture=G.texture,N.ceiling=V[3]/l,N}}}import*as m2 from"three";import*as d0 from"three";var c0={"art/3d/campus-first.bin.gz":{revision:"37efeee555b60e46",scale:0.06,sha:"349a557f8d69b866",source:"art/3d/catalog.json",triangles:29048},"art/3d/geography-first.webp":{revision:"196b61d0c6010a53",sha:"5616a4f74312468a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"85965cd9deb3eecf",sha:"381e8d171cccb149",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"333e2278e7405dc2",sha:"0cb1b29662bbbfe5",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"efbaf5ba8fd248d2",sha:"f39c41cf124ed50b",source:"art/tsinghua/terrain.dat"}};function X8($,Z){let Y=globalThis.campusEarly,M=Y?.get($);if(M)return Y.delete($),M;return fetch($,Z)}function r3($){let Z=c0[$]?.revision;return Z?$+"?v="+Z:$}function W3($){let Z=r3($);return globalThis.campusEarly?.has(Z)?Z:null}function q3(){let $;return{promise:new Promise((Y)=>{$=Y}),open:$}}var l0=q3(),o0=q3(),n0=q3(),T3=l0.promise,C8=o0.promise,R6=n0.promise;function i0(){o0.open()}var J3=C8.then(()=>c8()),s0=q3(),M3=s0.promise.then(()=>c8());function r0(){s0.open()}function a0(){l0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function t0(){n0.open()}var c8=()=>R6.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function q6($,Z=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...Z&&{imageOrientation:"flipY"}})}catch{}let Y=URL.createObjectURL($);try{let M=new Image;return M.src=Y,await M.decode(),M}finally{URL.revokeObjectURL(Y)}}async function e2($,{priority:Z,cache:Y,flipY:M=!1}={}){let D={...Z&&{priority:Z},...Y&&{cache:Y}},Q=await(Z||Y?fetch($,D):X8($));if(!Q.ok)throw Error($+" "+Q.status);let N=await q6(await Q.blob(),M),H=new d0.Texture(N);return H.flipY=M&&!(globalThis.ImageBitmap&&N instanceof ImageBitmap),H.needsUpdate=!0,H}import*as M8 from"three";function S3($,Z,Y,M){let D=Y.reduce((I,C)=>I+C.position.length/3,0),Q=Object.fromEntries(Object.entries(M).map(([I,C])=>[I,new Float32Array(D*C)])),N=Object.fromEntries(Object.entries(Q).map(([I,C])=>[I,new M8.BufferAttribute(C,M[I])])),H=()=>{let I=new M8.BufferGeometry;for(let[C,T]of Object.entries(N))I.setAttribute(C,T);return I},G=[],U=Q.position,L=new M8.Vector3,K=0;for(let I of Y){let C=I.position.length/3;for(let[E,S]of Object.entries(Q))S.set(I[E],K*M[E]);let T=H();T.setDrawRange(K,C);let z=T.boundingBox=new M8.Box3;for(let E=K;E<K+C;E++)z.expandByPoint(L.fromArray(U,E*3));T.boundingSphere=z.getBoundingSphere(new M8.Sphere);let A=new M8.Mesh(T,Z);$.add(A),G.push(A),K+=C}let V=H();V.boundingBox=G.reduce((I,C)=>I.union(C.geometry.boundingBox),new M8.Box3),V.boundingSphere=V.boundingBox.getBoundingSphere(new M8.Sphere);let W=new M8.Mesh(V,Z);return W.visible=!1,$.add(W),{setWide(I){if(W.visible===I)return;W.visible=I;for(let C of G)C.visible=!I}}}var a3=null;function e0($){a3=$}function d8($,Z){if(!a3){Z();return}let Y=!1,M=()=>{if(!Y)Y=!0,Z()};a3($).then(M,M)}var l8=-1,j3=-0.5,$5=2.5;var J5="art/tsinghua/";async function O3($){return x2(J5+$+".json",{options:{cache:"no-cache"},fetcher:X8})}async function Z5(){await C8;let[$,Z,Y]=await Promise.all([x2(J5+"street-mesh.bin.gz",{read:"blob"}),O3("field-lines"),O3("oneway")]),M=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(M.length%7)throw Error("Incomplete regional pavement mesh");return{packed:M,lines:Z,directions:Y}}function X5($,Z,Y,M){let D=new m2.Group,Q=new Map,N=null,H=!1,G=()=>new m2.BufferGeometry().setAttribute("position",new m2.Float32BufferAttribute([],3)),U=new m2.Mesh(G(),new m2.MeshBasicMaterial({color:14737102,side:m2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1})),L=new m2.Mesh(G(),new m2.MeshBasicMaterial({color:16772013,side:m2.DoubleSide}));L.visible=!1,D.add(L),$.add(D,U),Promise.all([Y,c8()]).then(([V])=>K(V)).catch((V)=>console.error("Regional streets",V));function K({packed:V,lines:W,directions:I}){let C=new m2.ShaderMaterial({uniforms:Z.thematic,side:m2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${n2}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let A=0;A<V.length;A+=7){let E=V[A+6],S=Math.floor(V[A]/24000)+","+Math.floor(V[A+1]/24000);if(!Q.has(S))Q.set(S,{pos:[],kind:[]});let j=Q.get(S);for(let k=0;k<3;k++){let O=V[A+k*2]/100,t=V[A+k*2+1]/100,y=E===1?0.19:E===2?0.11:E===3?0.13:0.23+(E-4)*0.035;j.pos.push(O,Z.height(O,t)+y,t),j.kind.push(E)}}if(Q.size)N=S3(D,C,[...Q.values()].map((A)=>({position:A.pos,roadType:A.kind})),{position:3,roadType:1}),N.setWide(H),D.traverse((A)=>{if(A.isMesh)A.renderOrder=j3});let T=[];for(let A of W)for(let E=1;E<A.length;E++){let $1=function(e,u){let l=S[0]+(j[0]-S[0])*e+O*u,Y1=S[1]+(j[1]-S[1])*e+t*u;return[l,Z.height(l,Y1)+0.06,Y1]},S=A[E-1],j=A[E],k=Math.hypot(j[0]-S[0],j[1]-S[1]);if(k<0.01)continue;let O=(j[1]-S[1])*0.09/k,t=(S[0]-j[0])*0.09/k,y=Math.ceil(k/3);for(let e=0;e<y;e++){let u=e/y,l=(e+1)/y;for(let Y1 of[$1(u,-1),$1(l,-1),$1(l,1),$1(u,-1),$1(l,1),$1(u,1)])T.push(...Y1)}}U.geometry.dispose(),U.geometry=new m2.BufferGeometry,U.geometry.setAttribute("position",new m2.Float32BufferAttribute(T,3));let z=[];for(let[A,E,S,j]of I)for(let[k,O]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let t=A+k*S-O*j,y=E+k*j+O*S;z.push(t,Z.height(t,y)+0.53,y)}L.geometry.dispose(),L.geometry=new m2.BufferGeometry,L.geometry.setAttribute("position",new m2.Float32BufferAttribute(z,3)),M()}return{roads:D,sports:U,guide:L,setWide(V){H=V,N?.setWide(V)}}}import*as Q8 from"three";var K5=1.5;function T6($){let Z=new DataView($),Y=Z.getInt32(0,!0),M=[],D=4;for(let Q=0;Q<Y;Q++){let N=Z.getUint16(D,!0),H=Z.getUint8(D+2),G=Z.getUint8(D+3),U=Z.getUint8(D+4),L=Z.getUint8(D+5)/8;D+=6;let K=Z.getInt32(D,!0),V=Z.getInt32(D+4,!0);D+=8;let W=[[K/4,V/4]];for(let C=1;C<N;C++)K+=Z.getInt16(D,!0),V+=Z.getInt16(D+2,!0),D+=4,W.push([K/4,V/4]);let I=new Uint8Array($,D,N-1).slice();D+=N-1,M.push({points:W,cls:H,lanes:G,oneway:U&1,layer:U>>1,half:L,marks:I})}return M}async function Y5(){await C8;let $=await x2("art/environment/city-streets.bin.gz",{read:"blob"});return T6(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function Q5($,Z,Y,M,D,Q){let N={...M.thematic,viewport:{value:new Q8.Vector2(1,1)},depthScale:{value:0.0001}},H=new Q8.ShaderMaterial({uniforms:N,side:Q8.DoubleSide,vertexShader:`
    uniform vec2 viewport;
    attribute vec2 miter;attribute vec4 road;attribute vec3 meta;
    varying vec3 p;varying vec2 lateral;varying vec3 info;varying float along,mark;
    void main(){
      float hw=road.x,side=road.y;
      vec3 m=vec3(miter.x,0.,miter.y);
      vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(position+m,1.);
      // Pixels per metre across the road (the miter vector is ≥ 1 m long): the ribbon is the
      // carriageway plus a margin of ${K5} px for the fragment shader's box filter.
      float ppm=max(length((b.xy/b.w-a.xy/a.w)*viewport*.5),1e-4);
      float reach=hw+${K5}/ppm;
      p=position+m*side*reach;
      lateral=vec2(side*reach,hw);along=road.z;mark=road.w;info=meta;
      vec4 v=modelViewMatrix*vec4(p,1.);
      // Drawn over the city plane (and its surface-model humps between the 12 m samples): pulled
      // toward the eye in depth only, which leaves the orthographic image where it is.
      v.z+=.35+.04*(2.-meta.z);
      gl_Position=projectionMatrix*v;
    }`,fragmentShader:`
    ${n2}
    uniform bool roads,waterMask;uniform sampler2D groundExtent;uniform vec4 bounds;uniform float depthScale;
    varying vec3 p;varying vec2 lateral;varying vec3 info;varying float along,mark;
    // Share of a pixel footprint f (centred at offset d) covered by a band of width w around 0.
    float band(float d,float w,float f){f=max(f,1e-4);return clamp((min(d+f*.5,w*.5)-max(d-f*.5,-w*.5))/f,0.,1.);}
    // Share of [s-f/2, s+f/2] covered by dashes of length D repeating every P.
    float dashes(float s,float D,float P,float f){
      f=max(f,1e-4);float a=s-f*.5,b=s+f*.5;
      float A=floor(a/P)*D+min(a-floor(a/P)*P,D),B=floor(b/P)*D+min(b-floor(b/P)*P,D);
      return clamp((B-A)/f,0.,1.);
    }
    void main(){
      if(!roads)discard;
      // The campus ground draws its own streets: end on its edge (signed distance, positive inside).
      vec2 extentUV=(p.xz-bounds.xy)/bounds.zw;
      float sd=all(greaterThanEqual(extentUV,vec2(0.))) && all(lessThanEqual(extentUV,vec2(1.)))?(texture2D(groundExtent,extentUV).r*255.-128.)*.25:-99.;
      if(sd>0.)discard;
      float u=lateral.x,hw=lateral.y,fu=fwidth(u),fs=fwidth(along);
      float px=max(length(dFdx(p.xz)),length(dFdy(p.xz)));
      float cover=band(u,2.*hw,fu);
      // In the ground's fading edge (its last 10 m) the ground under a soft road edge is not the
      // city plane: the edge is cut at half coverage there instead of blended toward the plane.
      if(sd>-12.){if(cover<.5)discard;cover=1.;}
      // The campus asphalt's lit tone (≈ #80857F beside 中关村北大街): the campus streets also take the
      // ground's occlusion fill, so the same swatch lit here came out a step paler and greener.
      vec3 colour=asphaltDetail(vec3(.375,.38,.375),p.xz,px);
      // Paint: edge lines on every road with lanes to mark, lane lines and the centre line on major
      // and tertiary roads (Beijing urban marking: 6 m dashes on 9 m gaps, 15 cm lines).
      float lanes=info.x,oneway=info.y,cls=info.z;
      if(mark>.5 && cls<1.5 && hw>2.6){
        float white=0.,yellow=0.,inner=hw-.45;
        white=max(white,band(abs(u)-inner,.15,fu));
        if(oneway>.5){
          for(int k=1;k<8;k++){
            if(float(k)>=lanes)break;
            float at=-inner+2.*inner*float(k)/lanes;
            white=max(white,band(u-at,.15,fu)*dashes(along,6.,15.,fs));
          }
        }else{
          float each=max(1.,floor(lanes*.5));
          yellow=lanes>=4.?max(band(u-.15,.15,fu),band(u+.15,.15,fu)):band(u,.15,fu)*dashes(along,6.,15.,fs);
          for(int k=1;k<4;k++){
            if(float(k)>=each)break;
            float at=.3+(inner-.3)*float(k)/each;
            white=max(white,max(band(u-at,.15,fu),band(u+at,.15,fu))*dashes(along,6.,15.,fs));
          }
        }
        colour=mix(colour,vec3(.80,.70,.36),yellow);
        colour=mix(colour,vec3(.83,.83,.80),white);
      }
      vec3 up=vec3(0.,1.,0.);
      vec3 lit=surfaceLight(colour,p,up,.42,.82,1.,.90,.02);
      // Sodium-white street light at night (the city plane's own former road glow).
      if(envDark>.01 && envPhysical>.5)lit+=envDark*vec3(.30,.21,.12)*(cls<.5?1.:cls<1.5?.75:.5)*(.55+.45*smoothstep(400.,1600.,envSpan));
      vec3 c=citySample(p);
      vec3 plane=envPhysical>.5?cityGround(c,p,up,false):vec3(.90,.90,.885);
      vec3 colourOut=mix(envHaze,mix(plane,lit,cover),c.b);
      gl_FragColor=vec4(colourOut,waterMask?.97:1.);
      // Margin pixels sit a little behind the carriageway: where ribbons overlap at junctions the
      // solid road wins over a neighbour's soft edge, whatever the draw order.
      gl_FragDepth=gl_FragCoord.z+(1.-cover)*depthScale;
    }`}),G=new Q8.Mesh(new Q8.BufferGeometry,H);G.frustumCulled=!1,G.visible=!1;let U=new Q8.Vector2;G.onBeforeRender=(K,V,W)=>{K.getDrawingBufferSize(U);let I=K.getRenderTarget();if(I)U.set(I.width,I.height);N.viewport.value.copy(U),N.depthScale.value=0.2/Math.max(1,W.far-W.near)},$.add(G),Promise.all([D,c8()]).then(([K])=>L(K)).catch((K)=>console.error("City streets",K));function L(K){let[V,W,I,C]=Y,T=[],z=[],A=[],E=[],S=[];for(let k of K){let O=[],t=[];for(let h=1;h<k.points.length;h++){let[r,N1]=k.points[h-1],[V1,G1]=k.points[h],_1=Math.hypot(V1-r,G1-N1),j1=Math.max(r,V1)>V-50&&Math.min(r,V1)<I+50&&Math.max(N1,G1)>W-50&&Math.min(N1,G1)<C+50,l1=Math.max(1,Math.ceil(_1/(j1?12:400)));for(let f1=h===1?0:1;f1<=l1;f1++)if(O.push([r+(V1-r)*f1/l1,N1+(G1-N1)*f1/l1]),f1>0)t.push(k.marks[h-1])}if(O.length<2)continue;let y=[0];for(let h=1;h<O.length;h++)y.push(y[h-1]+Math.hypot(O[h][0]-O[h-1][0],O[h][1]-O[h-1][1]));let $1=O.map(([h,r])=>Z(h,r)),e=new Float32Array(O.length);for(let h=1;h<O.length;h++){let[r,N1]=O[h-1],[V1,G1]=O[h],_1=y[h]-y[h-1],j1=Math.ceil(_1/3),l1=0;if(_1<60)for(let f1=1;f1<j1;f1++){let e1=f1/j1;l1=Math.max(l1,Z(r+(V1-r)*e1,N1+(G1-N1)*e1)-($1[h-1]+($1[h]-$1[h-1])*e1))}e[h-1]=Math.max(e[h-1],l1),e[h]=Math.max(e[h],l1)}let u=k.half,l=(h,r)=>{let N1=r[0]-h[0],V1=r[1]-h[1],G1=Math.hypot(N1,V1)||1;return[N1/G1,V1/G1]},Y1=l(O[0],O[1]),P=l(O.at(-2),O.at(-1)),H1=[],B1=O.length-1;H1.push([O[0][0]-Y1[0]*u,O[0][1]-Y1[1]*u,$1[0]+e[0],-Y1[1],Y1[0],-u]);for(let h=0;h<=B1;h++){let r=l(O[Math.max(0,h-1)],O[h===0?1:h]),N1=l(O[h===B1?h-1:h],O[Math.min(B1,h+1)]),V1=-(r[1]+N1[1]),G1=r[0]+N1[0],_1=Math.hypot(V1,G1);if(_1<0.001)V1=-r[1],G1=r[0];else V1/=_1,G1/=_1;let j1=Math.max(0.5,V1*-r[1]+G1*r[0]);H1.push([O[h][0],O[h][1],$1[h]+e[h],V1/j1,G1/j1,y[h]])}H1.push([O[B1][0]+P[0]*u,O[B1][1]+P[1]*u,$1[B1]+e[B1],-P[1],P[0],y[B1]+u]);for(let h=1;h<H1.length;h++){let r=h===1||h===H1.length-1?0:t[h-2],N1=T.length/3;for(let[V1,G1,_1,j1,l1,f1]of[H1[h-1],H1[h]])for(let e1 of[-1,1])T.push(V1,_1,G1),z.push(j1,l1),A.push(k.half,e1,f1,r),E.push(k.lanes,k.oneway,k.cls);S.push(N1,N1+1,N1+2,N1+1,N1+3,N1+2)}}let j=G.geometry;j.setAttribute("position",new Q8.Float32BufferAttribute(T,3)),j.setAttribute("miter",new Q8.Float32BufferAttribute(z,2)),j.setAttribute("road",new Q8.Float32BufferAttribute(A,4)),j.setAttribute("meta",new Q8.Float32BufferAttribute(E,3)),j.setIndex(S),G.visible=!0,Q()}return{mesh:G}}import*as g1 from"three";function S6($,Z,Y,M,D){let Q=document.createElement("canvas");Q.width=Q.height=$*2;let N=Q.getContext("2d");if(!N)return"none";N.scale(2,2),N.lineCap="round";let H=Y==="rain"||Y==="mixed"||Y==="hail",G=H?Z?14800:10500:Z?22500:16500,U=Math.round($*$*M/G),L=Math.ceil(Math.sqrt(U)),K=Math.ceil(U/L);for(let V=0;V<U;V++){let W=(V%L+0.09+Math.random()*0.82)*$/L,I=(Math.floor(V/L)+0.12+Math.random()*0.7)*$/K,C=0.65+Math.random()*0.35;if(N.globalAlpha=C,N.beginPath(),Y==="rain"||H&&V%3!==0){let T=(Z?10:6)*C;N.moveTo(W,I),N.lineTo(W+T*0.16,I+T),N.lineWidth=Z?1.1:0.9,N.strokeStyle=Z?"#eaf3f986":D?"#bdd6e85c":"#cbdce672",N.stroke()}else N.arc(W,I,(Y==="grains"||Y==="hail"?1.1:Z?1.9:1.25)*C,0,2*Math.PI),N.fillStyle=Z?"#fffef0ec":"#dfecf5bb",N.fill()}return"url("+Q.toDataURL()+")"}function B5($,Z){let Y=$.querySelector(".sky-wash"),M=matchMedia("(prefers-reduced-motion: reduce)"),D=new Map,Q="clear",N=!1,H=!1,G=!0;function U(){let{particles:L,rain:K,snow:V}=Z3[Q],W=G&&!N&&!document.hidden&&!M.matches&&L&&$.isConnected;if(W){let I=Q+(H?"-night":"");if(Z.dataset.tile!==I){if(!D.has(I))D.set(I,[331,463].map((z,A)=>S6(z,A===1,L,(L==="rain"?0.75:0.45)+3.6*Math.max(K*K,V*V),H)));let[C,T]=D.get(I);Z.style.setProperty("--far-particles",C),Z.style.setProperty("--near-particles",T),Z.dataset.tile=I,Z.dataset.weather=["rain","hail"].includes(L)?"rain":"snow",Z.dataset.heavy=String(V>0.8)}}Z.hidden=!W}return document.addEventListener("visibilitychange",U),M.addEventListener("change",U),{update(L,K,V,W){Q=L,H=K<0.35,G=W,Y.hidden=!W;let I=Z3[L],C=I.cloud>0.3||I.haze>0.7||I.snow>0.15||I.rain>0.25,T=(S,j,k)=>{return S=Math.min(1,Math.max(0,(S-j)/(k-j))),S*S*(3-2*S)},z=1-T(V,4,16),A=1-T(V,-4,0.5),E=1-T(V,-9,-4);Y.dataset.tone=C&&!H?I.snow>0.15?"snow":I.haze>0.7?"fog":I.rain>0.25?"rain":"cloud":"sky";for(let[S,j]of[["--golden",z],["--blue",A],["--night",C?1:E]])Y.style.setProperty(S,j.toFixed(3));U()},suspend(){N=!0,U()},resume(){N=!1,U()}}}var L2=g1.MathUtils.smoothstep,j6={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},z6=new g1.Vector3;function H5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let Z=Date.parse($+"T12:00:00Z");return Number.isFinite(Z)&&new Date(Z).toISOString().slice(0,10)===$}function N5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var K3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function k6($){let Z=s3($),{alt:Y}=$,M=1+0.6*(1-L2(Y,2,12))*(1-L2(-Y,1.5,7));if(M>1){for(let V of["sky","ground"])Z[V]=Z[V].map((W)=>W*M);Z.beam=Z.beam.map((V)=>V*(1+(M-1)*0.5))}let D=L2(Y,3,14);if(D<=0)return V5(Z,$);let Q=s3({...$,alt:Math.max(Y,55),daylight:1}),N=K3(Z.beam),H=K3(Q.beam);if(N>0.0001&&H>0.0001)Z.beam=Z.beam.map((V,W)=>V+(Q.beam[W]*N/H-V)*0.85*D);let G=(V)=>K3(V.beam)*Math.max(0,Math.sin(Y*Math.PI/180))+K3(V.sky),U=Math.max(0,Math.sin(55*Math.PI/180)),L=K3(Q.beam)*U+K3(Q.sky),K=1+(Math.min(1.25,Math.max(1,Math.sqrt(L/Math.max(0.05,G(Z)))))-1)*D;for(let V of["beam","sky","ground"])Z[V]=Z[V].map((W)=>W*K);return V5(Z,$)}var G3=($,Z,Y)=>$.map((M,D)=>M+(Z[D]-M)*Y);function V5($,{alt:Z,cloud:Y,rain:M,snow:D,haze:Q}){let N=Math.max(0,1-Y*1.6)*Math.max(0,1-M*2)*Math.max(0,1-D*2)*(1-0.5*Q),H=L2(Z,-8,-3.5)*(1-L2(Z,9,22))*N;if(H<=0)return $;let G=Math.min(1,Math.max(0,(Z-0.5)/14)),U=[1,0.56+0.35*G,0.27+0.5*G**1.3],L=K3(U),K=(1+0.32*L2(Z,0,8))*L2(Z,-1,3)*(1-Y*0.94),V=U.map((C)=>C/L*K),W=G3(G3([0.32,0.42,0.64],[0.44,0.46,0.55],L2(Z,-2.5,0.5)),[0.36,0.41,0.52],L2(Z,1,6)),I=W.map((C,T)=>C*[0.66,0.63,0.55][T]+V[T]*0.2*[1,0.93,0.8][T]);return{beam:G3($.beam,V,H),sky:G3($.sky,W,H),ground:G3($.ground,I,H)}}function w6({alt:$,cloud:Z,rain:Y,snow:M,haze:D}){let Q=Math.max(0,1-Z*1.6)*Math.max(0,1-Y*2)*Math.max(0,1-M*2),N=L2($,-3.5,0.5)*(1-L2($,7,18))*Q*(1+0.6*D);return G3([1,0.55,0.3],[1,0.78,0.52],L2($,-2,10)).map((H)=>H*N*(0.1+0.06*(1-L2($,2,9))))}function M5($,Z,Y,M,D,Q,N,H,G){let U=B5(H("view"),H("precipitation")),L=F3(),K=L.date,V=L.minutes,W="clear",I=!0,C=!0,T=!0,z=null,A,E=null,S=0,j=!0,k=0,O=null,t=!1,y="campus-weather-beijing-v2";try{let X1=JSON.parse(localStorage.getItem(y));if(X1)O=e3(X1)}catch{}let $1=39.992,e=116.304,u="",l,Y1,P="",H1=-1,B1=new g1.Color,h=new g1.Color(2898514),r=new g1.Color(15197654),N1=new g1.Color(11197178),V1=new g1.Color(14411241),G1=new g1.Color(13547952),_1=new g1.Color(14861988),j1=new g1.Color(4874902),l1=new g1.Color,f1=()=>Math.min(O2().shadowSize,Z.capabilities.maxTextureSize),e1=f1(),S1=new g1.WebGLRenderTarget(e1,e1,{minFilter:g1.NearestFilter,magFilter:g1.NearestFilter,generateMipmaps:!1}),I1=new g1.OrthographicCamera;I1.layers.set(2);let w=new g1.MeshDepthMaterial({depthPacking:g1.RGBADepthPacking,side:g1.DoubleSide}),P1=f0(Z,F1,w);$8(()=>{T=!0,Q()});let R1=new g1.Color(16777215),T1=new g1.Vector3(760,0,-900),c1=new g1.DataTexture(new Uint8Array([255,255,255,255]),1,1);c1.needsUpdate=!0;let d1=H("view").querySelector(".sky-wash"),Z1,z1=[],x1=[],y1=0,Q2=1,s=!1,K1="",A1,k1=new g1.Vector3;for(let X1 of[M.bounds[0],M.bounds[2]])for(let M1 of[M.bounds[1],M.bounds[3]])for(let Z2 of[-20,150])z1.push(new g1.Vector3(X1,Z2,M1));F1.envShadow.value=S1.texture,F1.envMapSize.value=e1,F1.envShadowNear.value=c1;let R=new g1.OrthographicCamera;R.layers.set(2);let b=()=>O2().shadowSize>=2048?Math.min(O2().shadowSize,Z.capabilities.maxTextureSize):0,v=null,J="",B=0,F=!1,m=[],f=200,x=new g1.Matrix4,o=0,p=0,W1=250,Q1=[],a=!1,n=!1,m1=!1,i1=0,r1="",I2=new g1.Scene,O1=new g1.OrthographicCamera(-1,1,1,-1,0,1),L1=new g1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});I2.add(new g1.Mesh(new g1.PlaneGeometry(2,2),L1)),I2.children[0].frustumCulled=!1;function W2(X1,M1){if(!a){for(let J2=Q1.length-1;J2>=0;J2--)if(Q1[J2].into===X1)Q1[J2].staging.dispose(),Q1.splice(J2,1);M1(X1);return}let Z2=Q1.find((J2)=>J2.into===X1);if(!Z2)Z2={into:X1,staging:new g1.WebGLRenderTarget(X1.width,X1.height,{minFilter:g1.NearestFilter,magFilter:g1.NearestFilter,generateMipmaps:!1})},Q1.push(Z2);Z2.elapsed=0,Z2.last=void 0,M1(Z2.staging)}function E2(){if(!Q1.length)return;let X1=performance.now(),M1=Z.getRenderTarget(),Z2=Z.autoClear;Z.autoClear=!1;for(let J2=Q1.length-1;J2>=0;J2--){let $2=Q1[J2];$2.elapsed=($2.elapsed||0)+($2.last===void 0?0:Math.min(50,Math.max(0,X1-$2.last))),$2.last=X1;let M2=Math.min(1,$2.elapsed/W1);if(L1.uniforms.source.value=$2.staging.texture,L1.uniforms.level.value=M2,Z.setRenderTarget($2.into),Z.render(I2,O1),M2>=1)$2.staging.dispose(),Q1.splice(J2,1)}if(Z.setRenderTarget(M1),Z.autoClear=Z2,Q1.length&&!i1)i1=requestAnimationFrame(()=>{i1=0,Q()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:Q1.length,near:J,region:K1,texel:F1.envShadowTexel.value,fade:F1.envNearInfo.value.w});let j2=new g1.Vector3,R2=new g1.Vector3,G8=new g1.Vector3,Y2=new g1.Vector3;$8(()=>{let X1=b();if(v&&v.width!==X1)v.dispose(),v=null,J="",F1.envNearInfo.value.z=0,F1.envShadowNear.value=c1,Q();let M1=f1();if(M1===S1.width)return;S1.setSize(M1,M1),F1.envMapSize.value=M1,T=!0,Q()});let v2=null;function k2(){v2??=C8.then(()=>e2("art/environment/lamps.webp")).then((X1)=>{X1.format=g1.RedFormat,F1.envLampMap.value=X1,Q()},(X1)=>{v2=null,console.warn("Lamp map",X1)})}let[l2,f2,w2,H8]=M.bounds;F1.envLampBounds.value.set(l2,f2,w2-l2,H8-f2);let K2=new g1.BufferGeometry;K2.setAttribute("position",new g1.Float32BufferAttribute(M.lamps.flatMap(([X1,M1])=>[X1,D(X1,M1)+5.2,M1]),3));let h2=new g1.Points(K2,new g1.ShaderMaterial({uniforms:F1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.5+projectionMatrix[1][1]*220.,2.5,9.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.72,.44),vec3(1.,.94,.79),core),envDark*(1.-.72*smoothstep(350.,1800.,envSpan))*(.70*core+.26*glow));}"}));$.add(h2);function c2(){Y1=t3(K,V,$1,e);let X1=K+" "+$1.toFixed(3)+" "+e.toFixed(3);if(X1!==u)u=X1,l=W5(K,$1,e),H("env-transit").textContent="太阳正午 "+X3(l[2])+"　高度 "+t3(K,l[2],$1,e).apparent.toFixed(1)+"°";let M1=Y1.apparent,Z2=L2(M1,-8,5),J2=1-L2(M1,1,29),$2=Z3[W],M2=E??$2.cloud,G2=$2.rain,q2=$2.snow,u2=$2.haze;if(z){let n1=L2(performance.now()-z.start,0,6000);if(M2=g1.MathUtils.lerp(z.from.x,M2,n1),G2=g1.MathUtils.lerp(z.from.y,G2,n1),q2=g1.MathUtils.lerp(z.from.z,q2,n1),u2=g1.MathUtils.lerp(z.from.w,u2,n1),clearTimeout(A),n1<1&&G()&&!document.hidden)A=setTimeout(c2,450);else z=null}if(j&&Number.isFinite(O?.bearing)&&Number.isFinite(O.wind)){let n1=O.bearing*Math.PI/180;F1.envWind.value.set(-Math.sin(n1),Math.cos(n1),O.wind)}else F1.envWind.value.set(0.86,0.51,2.5);let V8=L2(M1,4,35),_=(Date.parse(K+"T12:00Z")-Date.parse(K.slice(0,4)+"-01-01T12:00Z"))/86400000+1,g=_>=355||_<=46;F1.envIce.value=Number(g||!j&&W==="heavySnow");let c=k6({alt:M1,cloud:M2,rain:G2,snow:q2,haze:u2,day:_,twilight:Z2,daylight:V8});F1.envSun.value.fromArray(Y1.direction),F1.envBeam.value.fromArray(c.beam),F1.envSky.value.fromArray(c.sky),F1.envGround.value.fromArray(c.ground),F1.envGlow.value.fromArray(w6({alt:M1,cloud:M2,rain:G2,snow:q2,haze:u2}));let i=L2(M1,-6,-1.5)*(1-L2(M1,2,9))*(1-M2*0.82)*(1-u2*0.6);if(F1.envSky.value.x+=0.045*i,F1.envSky.value.y+=0.012*i,F1.envDark.value=1-L2(M1,-6,-0.5),F1.envDark.value>0.01)k2();let q1=1-L2(M1,-9,-2);if(q1>0)for(let[n1,D8]of[["envSky",[0.6,0.62,0.66]],["envGround",[0.58,0.58,0.6]]])F1[n1].value.set(...F1[n1].value.toArray().map((I8,P2)=>I8*(1-(1-D8[P2])*q1)));U.update(W,Z2,M1,C),H("view").parentElement.classList.toggle("night-ui",C&&M1<-1.5),F1.envWeather.value.set(M2,G2,q2,u2);let C1=(Date.parse(K+"T12:00Z")-Date.parse(K.slice(0,4)+"-01-01T12:00Z"))/86400000+1,v1=L2(C1,68,114)*(1-L2(C1,285,325)),B2=L2(C1,64,90)*(1-L2(C1,99,135)),p1=L2(C1,245,295)*(1-L2(C1,306,331));F1.envPhenology.value.set(v1,B2,p1,1-v1),Y.season(v1,C1),B1.copy(h).lerp(N1,Z2).lerp(G1,i*0.53).lerp(V1,M2*0.8*Z2);let a1=Math.max(0,1-M2*1.6)*Math.max(0,1-G2*2)*Math.max(0,1-q2*2)*(1-0.5*u2);if(a1>0)l1.copy(h).lerp(j1,L2(M1,-9,-4)).lerp(_1,L2(M1,-4,0.5)).lerp(N1,L2(M1,8,22)).lerp(V1,M2*0.8*Z2),B1.lerp(l1,a1);$.background=C?B1:r,F1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),h2.visible=C&&F1.envDark.value>0.04,H("env-date-value").textContent=K,H("env-time-value").textContent=X3(V),H("env-date").value=K,H("env-time").value=X3(V),H("env-slider").value=V,H("env-weather").value=j?"auto":W;for(let n1 of document.querySelectorAll("#env-weather-chips button"))n1.setAttribute("aria-pressed",String(n1.dataset.value===(j?"auto":W)));H("env-slider").style.setProperty("--progress",V/1439*100+"%"),H("env-live").setAttribute("aria-pressed",String(I)),H("env-sun").textContent="太阳高度 "+Y1.apparent.toFixed(1)+"°　方位 "+Y1.azimuth.toFixed(1)+"°",H("env-events").textContent="日出 "+X3(l[0])+"　日落 "+X3(l[1]),H("env-shadow-length").textContent=M1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(M1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let A2=C?Math.min(1,0.6+0.4*Z2):1;if(H1!==A2)H1=A2,$.traverse((n1)=>{if(n1.material?.isMeshBasicMaterial)n1.material.userData.dayColor??=n1.material.color.clone(),n1.material.color.copy(n1.material.userData.dayColor).multiplyScalar(A2**2)});let H2=[K,V,Math.round(e*10),Math.round($1*10),v1,C].join("/");T=T||H2!==P,P=H2,Q()}function g8(X1=!1){let M1=C&&Y1.apparent>0;if(X1){if(T||F||n||Q1.length||M1&&Y.version!==B)Q();return}F1.envShadowOn.value=M1?1:0;let Z2=C&&O2().ambientOcclusion&&x1.length>0&&y1<=1280;F1.envAO.value=Z2&&s?Q2:0,a=!1;let J2=!m1||performance.now()-o>f&&!T;if(M1&&Y.version!==B)if(B=Y.version,a=J2,F1.envNearInfo.value.z>0)J="";else F=!0;if(n&&!T)n=!1,a=J2,T=F=!0;else if(T)n=!1;if((T||F)&&(M1||Z2)){let $2=T;if(T=!1,F=!1,Z2&&$2){let M2=a&&s;P1.render($,x1,1024,M2?W2:void 0),s=!0,F1.envAO.value=Q2}if(M1)X2(),J=""}if(M1)p2();else F1.envNearInfo.value.z=0;a=!1,E2()}function x8(X1,M1){let{background:Z2,overrideMaterial:J2}=$,$2=Z.getRenderTarget();$.background=R1,$.overrideMaterial=w;let M2=Y.group;if(M2)M2.visible=!1;if(Z.setRenderTarget(X1),Z.render($,M1),M2)M2.visible=!0;$.overrideMaterial=J2;let G2=F1.envShadow.value,q2=F1.envShadowNear.value;F1.envShadow.value=c1,F1.envShadowNear.value=c1,Y.renderShadow?.(Z,$,M1),F1.envShadow.value=G2,F1.envShadowNear.value=q2,Z.setRenderTarget($2),$.background=Z2}function p2(){let X1=b(),M1=1/0,Z2=-1/0,J2=1/0,$2=-1/0;for(let g of m)j2.copy(g).applyMatrix4(I1.matrixWorldInverse),M1=Math.min(M1,j2.x),Z2=Math.max(Z2,j2.x),J2=Math.min(J2,j2.y),$2=Math.max($2,j2.y);let M2=m.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(Z2-M1,$2-J2)))):1/0,G2=X1>0?M2/X1/F1.envShadowTexel.value:1;if(G2>=0.75){F1.envNearInfo.value.z=0;return}F1.envNearInfo.value.w=L2(Math.log(0.75/G2),0,Math.log(1.875));let q2=M2/8,u2=Math.round((M1+Z2)/2/q2)*q2,V8=Math.round((J2+$2)/2/q2)*q2,_=M2+"/"+u2+"/"+V8;if(_!==J||!v){let g=_===r1&&v;if(!v)v=new g1.WebGLRenderTarget(X1,X1,{minFilter:g1.NearestFilter,magFilter:g1.NearestFilter,generateMipmaps:!1});J=r1=_,R.position.copy(I1.position),R.quaternion.copy(I1.quaternion),R.updateMatrixWorld(),Object.assign(R,{left:u2-M2/2,right:u2+M2/2,bottom:V8-M2/2,top:V8+M2/2,near:I1.near,far:I1.far}),R.updateProjectionMatrix(),F1.envNearMatrix.value.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),F1.envShadowNear.value=c1,F1.envNearInfo.value.z=0;let c=a;a=a&&Boolean(g),W2(v,(i)=>x8(i,R)),a=c,F1.envShadowNear.value=v.texture,F1.envNearInfo.value.x=X1}F1.envNearInfo.value.z=1}function X2(){k1.copy(F1.envSun.value),I1.position.copy(T1).addScaledVector(F1.envSun.value,6200),I1.lookAt(T1),I1.updateMatrixWorld();let X1=new g1.Box3().setFromPoints((x1.length?x1:z1).map(($2)=>$2.clone().applyMatrix4(I1.matrixWorldInverse))),M1=Math.max(X1.max.x-X1.min.x,X1.max.y-X1.min.y,1)*1.01/S1.width+4/S1.width,Z2=Math.floor((X1.min.x-2)/M1)*M1,J2=Math.floor((X1.min.y-2)/M1)*M1;Object.assign(I1,{left:Z2,right:Z2+M1*S1.width,bottom:J2,top:J2+M1*S1.height,near:Math.max(0.1,-X1.max.z-5),far:-X1.min.z+5}),I1.updateProjectionMatrix(),F1.envShadowMatrix.value.multiplyMatrices(I1.projectionMatrix,I1.matrixWorldInverse),F1.envShadowTexel.value=(I1.right-I1.left)/S1.width,W2(S1,($2)=>x8($2,I1))}function U8(){clearTimeout(A),z=null,S++,t=!1,E=null,H("env-report").replaceChildren(),H("weather-details").hidden=!0}function d2(){I=!1,c2(),N()}H("env-date").onchange=(X1)=>{if(H5(X1.target.value))K=X1.target.value;d2()},H("env-time").onchange=(X1)=>{let M1=N5(X1.target.value);if(M1!==null)V=M1;d2()},H("env-slider").oninput=(X1)=>{V=Number(X1.target.value),d2()},H("env-weather").onchange=(X1)=>{if(U8(),j=X1.target.value==="auto",j)k=0,P8();else W=X1.target.value;c2(),N()},H("env-presets").onchange=(X1)=>{if(X1.target.value)K=K.slice(0,4)+"-"+j6[X1.target.value],X1.target.value="",d2()},H("env-live").onclick=()=>{if(I=!I,I)({date:K,minutes:V}=F3());c2(),N()},H("env-noon").onclick=()=>{V=l[2],d2()},H("env-night").onclick=()=>{V=1260,d2()};function T8(X1=""){let M1=H("env-report");if(!O){M1.textContent=X1;return}W=O.key,E=O.cloud,H("weather-readings").replaceChildren(...O.measurements.flatMap(([$2,M2,G2])=>{let q2=document.createElement("dt"),u2=document.createElement("dd");return q2.textContent=$2,u2.textContent=M2+G2,[q2,u2]})),H("weather-details").hidden=!1;let J2=document.createElement("a");J2.href="https://open-meteo.com/en/docs",J2.target="_blank",J2.rel="noreferrer",J2.textContent="Open-Meteo",M1.replaceChildren(J2," · 校园网格 "+O.time.replace("T"," ")+" · "+O.label+" · "+O.temperature+" °C"+(X1?" · "+X1:""))}async function P8(){if(!j||!G()||document.hidden||t||Date.now()<k)return;t=!0;let X1=++S;T8(O?"更新中":"正在读取校园网格天气…");try{let M1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),Z2=await fetch("https://api.open-meteo.com/v1/forecast?"+M1,{signal:AbortSignal.timeout(9000)});if(!Z2.ok)throw Error("weather");let{current:J2}=await Z2.json();if(X1!==S)return;let $2=e3(J2);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&($2.key!==W||Math.abs($2.cloud-(E??Z3[W].cloud))>0.03))z={from:F1.envWeather.value.clone(),start:performance.now()};O=$2;try{localStorage.setItem(y,JSON.stringify(J2))}catch{}k=Date.now()+900000,T8(),c2()}catch{if(X1!==S)return;k=Date.now()+120000,T8(O?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(X1===S)t=!1}}H("env-grid").onclick=()=>{U8(),j=!0,k=0,P8(),c2(),N()};let N8=H("env-button"),s2=H("env-panel");function L8(X1){k3(s2,N8,X1)}N8.onclick=()=>L8(N8.getAttribute("aria-expanded")!=="true"),N8.addEventListener("keydown",(X1)=>{if(X1.key==="Escape")L8(!1)}),H("view").parentElement.addEventListener("pointerdown",(X1)=>{if(!s2.hidden&&!s2.contains(X1.target)&&!N8.contains(X1.target)&&!(z3()&&X1.target.closest("#orbit-canvas,#pins"))&&!X1.target.closest(".zoom,.orientation"))L8(!1)}),s2.addEventListener("keydown",(X1)=>{if(X1.key==="Escape")L8(!1),N8.focus()});let S8=()=>{if(!G()||document.hidden)return;if(P8(),!I)return;let X1=F3();if(X1.date!==K||X1.minutes!==V)({date:K,minutes:V}=X1),c2()};return setInterval(S8,1e4),document.addEventListener("visibilitychange",S8),c2(),{renderShadow:g8,suspend(){U.suspend(),clearTimeout(A),z=null},resume(){U.resume()},invalidate(){T=!0,H1=-1,c2()},recast(){n=!0,H1=-1,c2()},motion(X1){m1=X1},focus(X1,M1){if(!x.equals(M1.matrixWorld)||M1.zoom!==p)x.copy(M1.matrixWorld),p=M1.zoom,o=performance.now();if(d1.dataset.tone==="sky"&&Y1.apparent<16&&Y1.apparent>-9){let i=Math.atan2(M1.position.x-X1.x,M1.position.z-X1.z),q1=Math.cos(i)*F1.envSun.value.x-Math.sin(i)*F1.envSun.value.z,C1=Math.round(50+q1*64);if(C1!==Z1)Z1=C1,d1.style.setProperty("--sun-side",C1+"%")}let Z2=(M1.right-M1.left)/M1.zoom,J2=(M1.top-M1.bottom)/M1.zoom;if(F1.envSpan.value=J2,m.length=0,M1.matrixWorld.extractBasis(R2,G8,Y2),Y2.negate(),Y2.y<-0.05)for(let i of[M1.left,M1.right])for(let q1 of[M1.top,M1.bottom])for(let C1 of[-4,30]){let v1=j2.copy(M1.position).addScaledVector(R2,i/M1.zoom).addScaledVector(G8,q1/M1.zoom);m.push(v1.clone().addScaledVector(Y2,(X1.y+C1-v1.y)/Y2.y))}let $2=1/Math.max(0.33,(M1.position.y-X1.y)/M1.position.distanceTo(X1)),M2=Math.max(Z2,J2*$2)+Math.min(1100,150/Math.max(0.07,F1.envSun.value.y)),G2=[320,640,1280,2560].find((i)=>i>=M2),q2=Math.min(1,Math.max(0,Math.log(M2/400)/Math.log(3.2)));Q2=1-q2*q2*(3-2*q2);let u2=G2?Math.round(X1.x/(G2*0.75))*G2*0.75:0,V8=G2?Math.round(X1.z/(G2*0.75))*G2*0.75:0,_=[G2,u2,V8].join("/");if(_!==K1){if(K1=_,T=!0,s=!1,x1.length=0,y1=G2||0,G2)for(let i of[-G2,G2])for(let q1 of[-G2,G2])for(let C1 of[-20,150])x1.push(new g1.Vector3(u2+i,C1,V8+q1))}F1.envFocus.value.copy(X1),F1.envEye.value.copy(z6.subVectors(X1,M1.position).normalize());let g=39.992-X1.z/111034.48,c=116.304+X1.x/85403.82;if(Math.max(Math.abs(g-$1),Math.abs(c-e))>=0.0001)$1=g,e=c,c2(),clearTimeout(A1),A1=setTimeout(()=>{if(C&&Y1.apparent>0&&k1.angleTo(F1.envSun.value)>0.0004)T=!0,Q()},180)},physical(X1){C=X1,F1.envPhysical.value=Number(X1),T=!0,c2()},write(X1){if(!I)X1.set("date",K),X1.set("time",X3(V));if(!j)X1.set("weather",W);if(!j&&E!==null)X1.set("cloud",E)},restore(X1){let M1=j;U8();let Z2=Number(X1.get("cloud"));if(X1.has("cloud")&&Number.isFinite(Z2)&&Z2>=0&&Z2<=1)E=Z2;let J2=N5(X1.get("time")),$2=H5(X1.get("date"))?X1.get("date"):null;if(I=J2===null&&!$2,{date:K,minutes:V}=F3(),$2)K=$2;if(J2!==null)V=J2;if(j=!Object.hasOwn(Z3,X1.get("weather")),W=j?O?.key||"clear":X1.get("weather"),j){if(E=O?.cloud??null,!M1)k=0;T8(O?"":Date.now()<k?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),P8()}c2()}}}import*as t1 from"three";import*as $0 from"three";var G5=new Map;function w3($){let Z=G5.get($);if(!Z||Z.retryAt&&Date.now()>=Z.retryAt)Z={retryAt:0},Z.promise=e2("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((Y)=>{return Y.anisotropy=8,Y}).catch((Y)=>{throw Z.retryAt=Date.now()+30000,Y}),G5.set($,Z);return Z.promise}var J0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function U5(){F1.envTier.value=O2().surfaceDetail?U3.indexOf(i2.tier):0}U5();$8(U5);function D5($=O2()){let Z=$.textureSize>=1024;return{albedo:Z?"materials-1k":"materials-preview",normal:Z?"materials-normal-1k":null}}var g6=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],x6=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],I5={materialInfo:{value:g6.map(($)=>new $0.Vector4(...$))},materialMean:{value:x6.map(($)=>new $0.Vector4(...$))}},A5=`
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
`;import*as o1 from"three";async function Z0($="art/3d/"){let Z=(w,P1)=>x2($+w,{read:P1,fetcher:X8}),Y=new o1.TextureLoader,M=["geography","sinolc"].map((w)=>W3($+w+"-first.webp")||$+w+".webp"),D=(w)=>R8((P1)=>e2(w,P1?{cache:"reload"}:void 0)),Q=$==="art/tsinghua/",[N,H,G,U,L,K,V,W]=await Promise.all([Z("geography.json","json"),x2(r3($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:X8}),...M.map(D),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((w)=>D($+w)),Q?D($+"ground-extent.png"):null]),I=new o1.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(I.needsUpdate=!0,W)W.format=o1.RedFormat,W.flipY=!1,W.generateMipmaps=!1,W.minFilter=o1.LinearFilter,W.magFilter=o1.LinearFilter,W.needsUpdate=!0;let C=()=>{},T=new Set;function z(w,P1,R1=!1){if(T.has(w))return;T.add(w),Y.load($+P1,(T1)=>{if(T1.flipY=!1,T1.generateMipmaps=!1,T1.minFilter=o1.NearestFilter,T1.magFilter=o1.NearestFilter,R1)T1.format=o1.RedFormat;T1.needsUpdate=!0,P[w].value=T1,C()},void 0,()=>T.delete(w))}let A=new Int16Array(H);if(A.length!==N.cols*N.rows)throw Error("Terrain dimensions");for(let w=1;w<N.cols;w++)A[w]+=A[w-1];for(let w=1,P1=N.cols;w<N.rows;w++)for(let R1=0;R1<N.cols;R1++,P1++)A[P1]+=A[P1-N.cols]+(R1?A[P1-1]-A[P1-N.cols-1]:0);let[E,S,j,k]=N.bounds,O=N.step;function t(w,P1){let R1=o1.MathUtils.clamp((w-E)/O,0,N.cols-1.00001),T1=o1.MathUtils.clamp((P1-S)/O,0,N.rows-1.00001),c1=Math.floor(R1),d1=Math.floor(T1),Z1=d1*N.cols+c1,z1=R1-c1,x1=T1-d1;if(z1+x1<=1)return(A[Z1]+(A[Z1+1]-A[Z1])*z1+(A[Z1+N.cols]-A[Z1])*x1)/100;let y1=Z1+N.cols+1;return(A[y1]+(A[y1-1]-A[y1])*(1-z1)+(A[y1-N.cols]-A[y1])*(1-x1))/100}let y=new Float32Array(A.length*3);for(let w=0;w<N.rows;w++)for(let P1=0;P1<N.cols;P1++){let R1=w*N.cols+P1;y[3*R1]=E+O*P1,y[3*R1+1]=A[R1]/100,y[3*R1+2]=S+O*w}let $1=new o1.BufferAttribute(y,3),e=new Int16Array(A.length*3);for(let w=0;w<N.rows;w++)for(let P1=0;P1<N.cols;P1++){let R1=w*N.cols+P1,T1=P1>0?R1-1:R1,c1=P1<N.cols-1?R1+1:R1,d1=w>0?R1-N.cols:R1,Z1=w<N.rows-1?R1+N.cols:R1,z1=(A[T1]-A[c1])/(100*O*(c1-T1||1)),x1=(A[d1]-A[Z1])/(100*O*((Z1-d1)/N.cols||1)),y1=Math.hypot(z1,1,x1);e[3*R1]=Math.round(z1/y1*32767),e[3*R1+1]=Math.round(32767/y1),e[3*R1+2]=Math.round(x1/y1*32767)}let u=new o1.BufferAttribute(e,3,!0);for(let w of[U,L,K,V])w.format=o1.RedFormat;for(let w of[G,U,L,K,V])w.flipY=!1,w.generateMipmaps=!1,w.minFilter=o1.NearestFilter,w.magFilter=o1.NearestFilter,w.needsUpdate=!0;if(M.some((w)=>w.includes("-first.webp")))J3.then(()=>Promise.all(["geography","sinolc"].map((w)=>D($+w+".webp")))).then(([w,P1])=>{P1.format=o1.RedFormat;for(let R1 of[w,P1])R1.flipY=!1,R1.generateMipmaps=!1,R1.minFilter=o1.NearestFilter,R1.magFilter=o1.NearestFilter,R1.needsUpdate=!0;P.cover.value.dispose(),P.sino.value.dispose(),P.cover.value=w,P.sino.value=P1,C()},(w)=>console.warn("Full class rasters",$,w));let l=!1,Y1=!1,P={...F1,lawnField:{value:I},lawnReady:{value:0},sportCover:{value:V},sportGrain:{value:I},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:I},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new o1.Vector3(1,1,1))},sceneClass:{value:K},sino:{value:U},evidence:{value:L},compareWater:{value:!1},satellite:{value:I},baseline:{value:0},outlines:{value:!0},cover:{value:G},chm:{value:I},bounds:{value:new o1.Vector4(E,S,j-E,k-S)},base:{value:N.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:W||I}},H1=$==="art/tsinghua/"?{REGIONAL:1}:{},B1=new o1.ShaderMaterial({uniforms:P,defines:H1,vertexShader:`
    uniform vec4 bounds;varying vec3 ground,smoothNormal;varying vec2 mapUV;
    void main(){ground=position;smoothNormal=normal;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${n2}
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
    }`}),h=new o1.Group,r=72,N1=[],V1=new Uint32Array((N.cols-1)*(N.rows-1)*6),G1=0,_1=new o1.BufferAttribute(V1,1);for(let w=0;w<N.rows-1;w+=r)for(let P1=0;P1<N.cols-1;P1+=r){let R1=Math.min(P1+r,N.cols-1),T1=Math.min(w+r,N.rows-1),c1=G1,d1=1/0,Z1=-1/0;for(let y1=w;y1<=T1;y1++)for(let Q2=P1;Q2<=R1;Q2++){let s=y1*N.cols+Q2;if(d1=Math.min(d1,A[s]),Z1=Math.max(Z1,A[s]),y1===T1||Q2===R1)continue;V1[G1++]=s,V1[G1++]=s+N.cols,V1[G1++]=s+1,V1[G1++]=s+N.cols,V1[G1++]=s+N.cols+1,V1[G1++]=s+1}let z1=new o1.BufferGeometry;z1.setAttribute("position",$1),z1.setAttribute("normal",u),z1.setIndex(_1),z1.setDrawRange(c1,G1-c1),z1.boundingBox=new o1.Box3(new o1.Vector3(E+P1*O,d1/100,S+w*O),new o1.Vector3(E+R1*O,Z1/100,S+T1*O)),z1.boundingSphere=z1.boundingBox.getBoundingSphere(new o1.Sphere);let x1=new o1.Mesh(z1,B1);N1.push(x1),h.add(x1)}let j1=new o1.ShaderMaterial({uniforms:P,defines:{...H1,SOLID:1},vertexShader:B1.vertexShader,fragmentShader:B1.fragmentShader}),l1=[];for(let w=0;w<N.rows-1;w+=r)for(let P1=0;P1<N.cols-1;P1+=r)l1.push([P1,w,Math.min(P1+r,N.cols-1),Math.min(w+r,N.rows-1)]);C8.then(()=>v6(G.image)).then((w)=>{if(!w)return;let P1=l1.map(([T1,c1,d1,Z1])=>{let z1=Math.max(0,Math.floor(T1/(N.cols-1)*w.width)-1),x1=Math.min(w.width-1,Math.ceil(d1/(N.cols-1)*w.width)+1),y1=Math.max(0,Math.floor(c1/(N.rows-1)*w.height)-1),Q2=Math.min(w.height-1,Math.ceil(Z1/(N.rows-1)*w.height)+1);for(let s=y1>>4;s<=Q2>>4;s++)for(let K1=z1>>4;K1<=x1>>4;K1++)if(!w.full[s*w.cols+K1])return!1;return!0});if(!P1.some(Boolean))return;let R1=new o1.Mesh(new o1.BufferGeometry,j1);R1.geometry.setAttribute("position",new o1.Float32BufferAttribute(new Float32Array(9),3)),R1.geometry.setAttribute("normal",new o1.Float32BufferAttribute(new Float32Array(9),3)),R1.frustumCulled=!1,d8(R1,()=>{R1.geometry.dispose(),N1.forEach((T1,c1)=>{if(P1[c1])T1.material=j1}),C()})}).catch((w)=>console.warn("Ground coverage",w));let f1=new o1.BufferGeometry;f1.setAttribute("position",$1),f1.setAttribute("normal",u),f1.setIndex(_1),f1.boundingBox=N1.reduce((w,P1)=>w.union(P1.geometry.boundingBox),new o1.Box3),f1.boundingSphere=f1.boundingBox.getBoundingSphere(new o1.Sphere);let e1=new o1.Mesh(f1,B1);e1.visible=!1,h.add(e1);let S1=new Map;function I1(w){if(S1.has(w))return S1.get(w);let P1=Math.ceil((N.cols-1)/w),R1=Math.ceil((N.rows-1)/w),T1=new Uint32Array(P1*R1*6),c1=0;for(let Z1=0;Z1<N.rows-1;Z1+=w)for(let z1=0;z1<N.cols-1;z1+=w){let x1=Math.min(z1+w,N.cols-1),y1=Math.min(Z1+w,N.rows-1),Q2=Z1*N.cols+z1,s=Z1*N.cols+x1,K1=y1*N.cols+z1,A1=y1*N.cols+x1;T1[c1++]=Q2,T1[c1++]=K1,T1[c1++]=s,T1[c1++]=K1,T1[c1++]=A1,T1[c1++]=s}let d1=new o1.BufferAttribute(T1.subarray(0,c1),1);return S1.set(w,d1),d1}return{mesh:h,height:t,info:N,thematic:P,merge(w,P1=1){let R1=P1===!0?2:P1||1,T1=R1>1?I1(R1):_1;if(f1.index!==T1)f1.setIndex(T1);if(e1.visible===w)return;e1.visible=w;for(let c1 of N1)c1.visible=!w},detail(w,P1,R1){if(w<0.6&&!Y1)Y1=!0,R8(()=>e2($+"lawn-field.webp",{priority:"low"})).then((T1)=>{T1.format=o1.RedFormat,T1.generateMipmaps=!1,T1.minFilter=o1.LinearFilter,T1.magFilter=o1.LinearFilter,T1.needsUpdate=!0,P.lawnField.value=T1,P.lawnReady.value=1,C()}).catch(()=>{Y1=!1});if(w>=0.16||P.sportReady.value||l)return;if(!N.sportsBounds?.some(([T1,c1,d1,Z1])=>P1.x+R1>=T1&&P1.x-R1<=d1&&P1.z+R1>=c1&&P1.z-R1<=Z1))return;l=!0,w3("athletics-grain").then((T1)=>{P.sportGrain.value=T1,P.sportReady.value=1,C()}).catch(()=>{}).finally(()=>{l=!1})},onChange(w){C=w},set(w,P1){if(w==="baseline"&&P1===1)z("satellite","sentinel-rgb.webp");if(w==="canopyHeights"&&P1)z("chm","canopy.png",!0);if((w==="contours"||w==="districtView")&&P1)z("districtTex","districts.png");P[w].value=P1}}}async function v6($){let Z=$?.width,Y=$?.height;if(!Z||!Y||typeof OffscreenCanvas!=="function")return null;let M=Math.ceil(Z/16),D=Math.ceil(Y/16),Q=new Uint8Array(M*D).fill(1),N=128,H=new OffscreenCanvas(Z,N),G=H.getContext("2d",{willReadFrequently:!0});if(!G)return null;for(let U=0;U<Y;U+=N){let L=Math.min(N,Y-U);G.clearRect(0,0,Z,N),G.drawImage($,0,U,Z,L,0,0,Z,L);let K=G.getImageData(0,0,Z,L).data;for(let V=0;V<L;V++){let W=(U+V>>4)*M,I=V*Z*4;for(let C=0;C<Z;C++)if(K[I+C*4+3]<1)Q[W+(C>>4)]=0}await new Promise((V)=>setTimeout(V,0))}return{width:Z,height:Y,cols:M,full:Q}}import*as C2 from"three";function E5($,Z){let{band:Y,stroke:M,crossing:D,polygon:Q,guideArrow:N}=Z;for(let H of $){let T=function(A,E,S){if(!C.has(A))C.set(A,{type:E,points:[]});C.get(A).points.push(S)},z=function(A=new Set){for(let[E,S]of C)if(!A.has(E)){if(S.points.length>=2)M(S.type,S.points);C.delete(E)}},G=H.sections,U=H.axis==="x",L=H.name==="成府路",K=(A,E)=>U?[A,E]:[E,A],V=(A)=>H.openings.some(([E,S])=>A>=E&&A<=S),W=(A,E,S)=>{let[j,k,O,t,y]=A;return K(j,E<0?k+(O-k)*S:t+(y-t)*S)};for(let A of H.links){let E=A.kind==="footway",S=A.kind==="cycleway";Z.link(A.points,E?2.2:S?3.3:A.kind==="service"?4.2:6,E?"#b9b2a2":S?"#93958d":"#777a76",E?2:1)}let I=(A,E)=>H.shoulderOpenings[A].some(([S,j])=>E>=S&&E<=j),C=new Map;for(let A=0;A<G.length;A++){let y=function($1,e,u){t.add($1),T($1,e,u)},[E,S,j,k,O]=G[A];if(A){let[$1,e,u,l,Y1]=G[A-1],P=(E+$1)/2,H1=(B1,h,r,N1,V1,G1,_1)=>Y(K($1,B1),K($1,h),K(E,r),K(E,N1),V1,G1,_1);H1(e,Y1,O,S,"#757775",0.09,1);{if(!V(P)&&(l-u>0.45||k-j>0.45))H1(u,l,k,j,L?"#b5b2a5":"#9caa82",0.115,L?2:1);if(!U&&!I(1,P)){let B1=(h)=>h<135?1.15+0.8*Math.max(0,(h+460)/595):2.1;H1(Y1,Y1+B1($1),O+B1(E),O,"#b8ad9c",0.074,2)}else if(L)for(let B1 of[-1,1]){if(I(B1<0?0:1,P))continue;let h=B1<0?e:Y1,r=B1<0?S:O;H1(h,h+B1*1.5,r+B1*1.5,r,"#a4a58a",0.092,1),H1(h+B1*1.5,h+B1*4.7,r+B1*4.7,r+B1*1.5,"#999a93",0.087,1)}}}if(V(E)){z();continue}let t=new Set;if(k-j<0.45)y("center","opposing",K(E,(k+j)/2));for(let $1 of[-1,1]){let e=$1<0?S:O;if(!I($1<0?0:1,E))y("edge"+$1,"edge",K(E,e-$1*0.28));if(H.dividedRuns.some(([l,Y1,P])=>l===$1&&E>=Y1&&E<=P)){let l=H.dividedLanes;for(let Y1=1;Y1<l;Y1++)y($1+"lane"+Y1,"lane",W(G[A],$1,Y1/l))}else if(U)y("cycle"+$1,"edge",K(E,e-$1*2.65));if(A%22===12){let l=(U?1:-1)*$1;N(W(G[A],$1,0.5),U?[l,0]:[0,l])}}z(t)}z();for(let A of H.crossingStations){let E=G.findIndex((y)=>y[0]>=A);if(E<=0)continue;let S=G[E-1],j=G[E],k=(A-S[0])/(j[0]-S[0]),O=(y)=>S[y]+k*(j[y]-S[y]),t=O(3)-O(2)>1?[[O(1),O(2)],[O(3),O(4)]]:[[O(1),O(4)]];for(let[y,$1]of t)D([K(A,y+0.25),K(A,$1-0.25)],4);for(let y of[-1,1]){let $1=(U?1:-1)*y,e=A-$1*4.1,u=y<0?O(1):O(3),l=y<0?O(2):O(4);M("stop",[K(e,u+0.25),K(e,l-0.25)])}}if(!U){let A=G.find((O)=>O[0]>=144),E=G.find((O)=>O[0]>=168),S=(A[2]+A[3])/2,j=(E[2]+E[3])/2,k=(O)=>K(A[0]+(E[0]-A[0])*O,S+(j-S)*O);for(let O=1;O<11;O++){let t=O/11,[y,$1]=k(t),e=t*1.75;Q([[y-e,$1+0.85],[y+e,$1-0.85],[y+e,$1-0.55],[y-e,$1+1.15]],"#e2decd",0.158)}}}}function _5($,Z){let{stroke:Y,polygon:M,profile:D,atDistance:Q,flat:N,quad:H,beam:G}=Z;for(let U of $.edges)Y("seam",U);for(let U of $.observedEdges)Y("curbJoint",U);for(let U of $.parking)M(U.ring,"#96948b",0.074);for(let U of $.bikes)M(U.ring,"#b2aa9b",0.074);for(let U of $.parking)for(let L of U.rows)Y("parking",L);for(let U of $.bikes)for(let[L,K]of U.rows){let V=N(...L,0.73),W=N(...K,0.73);G(N(...L,0.07),V,0.052,"#827e72"),G(V,W,0.052,"#a29e92"),G(W,N(...K,0.07),0.052,"#827e72")}for(let U of $.stairs){let L=D(U.points,1.25),K=L.at(-1).d,V=U.count||Math.max(2,Math.round(K/0.43)),W=(T,z)=>[-1,1].map((A)=>N(T.x+A*T.nx*U.width/2,T.z+A*T.nz*U.width/2,z)),I=W(L[0],0.085),C;for(let T=1;T<=V;T++){let z=W(Q(L,T*K/V),0.085),A=Math.max(...[...I,...z].map((S)=>S[1])),E=([S,,j],k)=>[S,k,j];if(H(E(I[0],A),E(I[1],A),E(z[1],A),E(z[0],A),T%2?"#b1aa97":"#b9b19e"),C!==void 0)H(E(I[0],C),E(I[1],C),E(I[1],A),E(I[0],A),"#948d7c");C=A,I=z}}for(let U of $.fixtures){let[L,K]=U.p;if(U.type==="bollard"){G(N(L,K,0.04),N(L,K,0.85),0.18,"#787971");continue}let[V,W]=U.dir,I=(C,T,z)=>N(L+C*V-T*W,K+C*W+T*V,z);if(G(I(-1.4,0,0),I(-1.4,0,2.4),0.08,"#827f73"),G(I(-1.4,0,1.8),I(-1.4,0,2.35),0.34,"#78968c"),U.bench)G(I(-0.8,0,0.48),I(0.8,0,0.48),0.31,"#928978");if(U.shelter){for(let C of[-1.6,1.6])G(I(C,0.5,0),I(C,0.5,2.35),0.09,"#83887f");H(I(-2,-0.8,2.38),I(2,-0.8,2.38),I(2,0.8,2.48),I(-2,0.8,2.48),"#9caca6")}}}var g3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function P5($,Z,Y=g3.crosswalk.depth,M){let{bar:D,gap:Q}=g3.crosswalk,N=$.at(-1).d,H=Math.floor((N+Q)/(D+Q)),G=(N-(H-1)*(D+Q))/2,U=[];for(let L=0;L<H;L++){let K=Z($,G+L*(D+Q)),[V,W]=M||[K.nx,K.nz],I=Y/(2*Math.hypot(V,W));U.push([[-1,1].map((C)=>[K.x+C*V*I,K.z+C*W*I]),D])}return U}var b6={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function X0({center:$,direction:Z,length:Y,movement:M}){let D=Math.hypot(...Z),Q=Z[0]/D,N=Z[1]/D;return b6[M].map(([H,G])=>[$[0]+Y*(G*Q+H*N),$[1]+Y*(G*N-H*Q)])}var t8="#eee9d9",x3="#c7c6b6",K0=new Map;function q8($){if(!K0.has($))K0.set($,[1,3,5].map((Z)=>parseInt($.slice(Z,Z+2),16)/255));return K0.get($)}var L5="#6b6d6a",f6="#999791";async function O5(){let $=W3("art/environment/city-first.webp"),[Z,Y,M]=await Promise.all([x2("art/3d/surfaces.json",{fetcher:X8}),x2("data/zhongguancun-avenue.json",{fetcher:X8}),R8((N)=>e2($||"art/environment/city-preview.webp?v=16200",N?{cache:"reload"}:void 0))]);M.anisotropy=4,F1.envCityMap.value=M,M.userData.standIn=Boolean($);let D=(N)=>x2(N,{read:"blob"}).then((H)=>new Response(H.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),Q=C8.then(()=>Promise.all([D("art/3d/paving.bin.gz"),D("art/3d/bridge-decks.bin.gz")])).then(([N,H])=>({packed:N,deckBuffer:H}));return{data:Z,avenue:Y,context:M,heavy:Q}}function F5($,Z,Y,M,{data:D,avenue:Q,context:N,heavy:H},G){let U=N,{height:L}=Z,K=new C2.Group,V=new C2.Group,W=new C2.Group,I=new Map;$.add(K,V),W.visible=!1,K.add(W);let[C,T,z,A]=s8,E=new C2.PlaneGeometry(z-C,A-T,180,150);E.rotateX(-Math.PI/2),E.translate((z+C)/2,0,(T+A)/2);let S=E.attributes.position;for(let P=0;P<S.count;P++)S.setY(P,M(S.getX(P),S.getZ(P))-0.7);let j=new C2.ShaderMaterial({uniforms:Z.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${n2}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),k=new C2.Mesh(E,j);k.renderOrder=$5,$.add(k);let O=!1,t=0;if(U.userData.standIn)J3.then(()=>R8(()=>e2("art/environment/city-preview.webp?v=16200"))).then((P)=>{if(P.anisotropy=4,F1.envCityMap.value===U)F1.envCityMap.value=P,Y();U.dispose(),U=P},(P)=>console.warn("City map",P));function y(P){let H1=O2().textureSize>=1024?6:3;if(O||P>H1||Date.now()<t)return;O=!0,M3.then(()=>e2("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((B1)=>{B1.anisotropy=4,F1.envCityMap.value=B1,U.dispose(),Y()},()=>{O=!1,t=Date.now()+30000})}let $1=[],e=!1,l={data:D,roads:K,sports:V,outer:k,guide:W,detail:y,setWide:(P)=>{e=P;for(let H1 of $1)H1.setWide(P)}};Promise.all([H,c8()]).then(([P])=>Y1(P)).catch((P)=>console.error("Campus surfaces",P));function Y1({packed:P,deckBuffer:H1}){function B1(R,b,v,J,B,F=0){let m=R.id+":"+Math.floor(b[0]/175)+","+Math.floor(b[2]/175),f=I.get(m);if(!f)f={group:R,p:[],c:[],k:[]},I.set(m,f);f.p.push(...b,...v,...J),f.c.push(...B,...B,...B),f.k.push(F,F,F)}function h(R,b,v){return[R,L(R,b)+v,b]}function r(R,b,v,J,B,F,m=0){B1(R,b,v,J,F,m),B1(R,b,J,B,F,m)}let N1={groundExtent:G?.groundExtent??{value:null},extentBounds:G?.bounds??{value:new C2.Vector4(0,0,1,1)}},V1=new C2.ShaderMaterial({side:C2.DoubleSide,uniforms:{...Z.thematic,...N1},defines:G?.groundExtent?{GROUND_EXTENT:1}:{},vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    void main(){p=position;ink=tint;k=surface;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
    ${n2}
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
      // Carriageways and their paint stay asphalt past the ground: the city's streets continue them
      // (orbit-city-streets.js). Pavements and verges still fade into the city plane.
      if(k<1.5)inCampus=1.;
      if(envPhysical>.5)color=mix(campusInk(city,true),color,inCampus);
      vec3 n=normalize(cross(dFdx(p),dFdy(p)));if(n.y<0.)n=-n;
      vec3 lit=surfaceLight(color,p,n,.42,.82,1.,asphalt?.90:.78,.02);
      // Streets running out of the campus fade into the city plane's own shading (cityGround).
      if(envPhysical>.5 && inCampus<1.)lit=mix(cityGround(city,p,n,true),lit,inCampus);
      // Flat paving is marked .97 in the water capture: water must not mirror it (orbit-water).
      gl_FragColor=vec4(lit,waterMask && k>.5 && k<4.5?.97:1.);
    }`});function G1(R,b=2.4){let v=[],J=0;for(let B=1;B<R.length;B++){let[F,m]=R[B-1],[f,x]=R[B],o=f-F,p=x-m,W1=Math.hypot(o,p);if(W1<0.003)continue;let Q1=Math.ceil(W1/b);for(let a=0;a<Q1;a++)v.push([F+o*a/Q1,m+p*a/Q1,J+W1*a/Q1]);J+=W1}if(J)v.push([...R.at(-1),J]);return v.map(([B,F,m],f)=>{let x=v[Math.max(0,f-1)],o=v[Math.min(v.length-1,f+1)],p=o[0]-x[0],W1=o[1]-x[1],Q1=Math.hypot(p,W1)||1;return{x:B,z:F,d:m,nx:-W1/Q1,nz:p/Q1}})}function _1(R,b,v){let J=R.x+b*R.nx,B=R.z+b*R.nz;return[J,v===null?L(J,B):v,B]}function j1(R,b,v){let J={};for(let B of["x","z","nx","nz","d"])J[B]=R[B]+(b[B]-R[B])*v;return J}function l1(R,b,v,J,B,F,m=0,f=null){let x=q8(B);for(let o=1;o<b.length;o++){let p=b[o-1],W1=b[o];if(W1.d<=p.d)continue;for(let Q1=p.d;Q1<W1.d-0.00001;){let a=f?f[0]+f[1]:1,n=Q1-Math.floor((Q1+0.0000001)/a)*a,m1=!f||n<f[0]-0.0000001,i1=f?Math.min(W1.d,Q1-n+(m1?f[0]:a)):W1.d;if(m1){let r1=j1(p,W1,(Q1-p.d)/(W1.d-p.d)),I2=j1(p,W1,(i1-p.d)/(W1.d-p.d)),O1=[[r1,-1],[r1,1],[I2,1],[I2,-1]].map(([L1,W2])=>{let E2=_1(L1,v+W2*J/2,null);return E2[1]+=F,E2});r(R,...O1,x,m)}Q1=i1}}}function f1(R,b,v,J,B){let F=new C2.Vector3(...b),m=new C2.Vector3(...v),f=m.clone().sub(F).normalize(),x=new C2.Vector3().crossVectors(f,Math.abs(f.y)>0.9?new C2.Vector3(1,0,0):new C2.Vector3(0,1,0)).normalize().multiplyScalar(J/2),o=new C2.Vector3().crossVectors(f,x).normalize().multiplyScalar(J/2),p=(n)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([m1,i1])=>n.clone().addScaledVector(x,m1).addScaledVector(o,i1).toArray()),W1=p(F),Q1=p(m),a=q8(B);for(let n=0;n<4;n++)r(R,W1[n],W1[(n+1)%4],Q1[(n+1)%4],Q1[n],a);r(R,...Q1,a)}let e1=new DataView(P);for(let R=0;R<e1.byteLength;R+=14){let b=e1.getUint16(R+12,!0),v=[0,4,8].map((J)=>h(e1.getInt16(R+J,!0)/16,e1.getInt16(R+J+2,!0)/16,0.032));B1(K,...v,q8(b===1?L5:b===4?"#a09b90":f6),b)}let S1=new DataView(H1);for(let R=0;R<S1.byteLength;R+=40){if(S1.getUint8(R+39))continue;let b=[0,12,24].map((v)=>[0,4,8].map((J)=>S1.getFloat32(R+v+J,!0)));B1(K,...b,[36,37,38].map((v)=>S1.getUint8(R+v)/255))}function I1(R,b){let v=1;while(v<R.length-1&&R[v].d<b)v++;let J=R[v-1],B=R[v];return j1(J,B,C2.MathUtils.clamp((b-J.d)/(B.d-J.d),0,1))}function w(R,b,v=0){let J=g3[R];l1(K,b,v,J.width,J.color||t8,J.lift??0.158,0,J.pattern)}function P1(R,b,v){for(let[J,B]of P5(G1(R,1),I1,b,v))l1(K,G1(J,1),0,B,"#dedbcc",0.162)}function R1(R,b,v){let J=C2.ShapeUtils.triangulateShape(R.map(([B,F])=>new C2.Vector2(B,F)),[]);for(let B of J)B1(K,...B.map((F)=>h(...R[F],v)),q8(b))}let T1=Q.sections,c1=(R)=>Q.openings.some(([b,v])=>R>=b&&R<=v);function d1(R,b,v){return h(R,b,v)}function Z1(R,b){if(b<T1[0][0]||b>T1.at(-1)[0])return!1;let v=Math.min(T1.length-1,Math.round((b-T1[0][0])/2));return R>=T1[v][1]-0.45&&R<=T1[v][3]+0.45}function z1(R,b){let v=R.findIndex((m)=>m[0]>=b);if(v<=0)return v===0?R[0]:R.at(-1);let J=R[v-1],B=R[v],F=(b-J[0])/(B[0]-J[0]);return J.map((m,f)=>m+(B[f]-m)*F)}let x1=Q.junction.verges;for(let R=1;R<T1.length;R++){let[b,v,,J]=T1[R-1],[B,F,,m]=T1[R];if(b<x1[0][0]||B>x1.at(-1)[0]||c1((b+B)/2))continue;let[,f,x]=z1(x1,b),[,o,p]=z1(x1,B);for(let[W1,Q1,a,n]of[[f,v,F,o],[J,x,p,m]])r(K,h(W1,b,0.052),h(Q1,b,0.052),h(a,B,0.052),h(n,B,0.052),q8("#9a958b"),2)}for(let R of Q.sides){let b=G1(R.points,1.7),v=R.kind==="footway",J=R.kind==="cycleway";l1(K,b,0,v?2.45:J?3.1:4.4,v?"#9c968c":J?"#878883":L5,0.067,v?2:1)}for(let R=1;R<T1.length;R++){let[b,v,J,B]=T1[R-1],[F,m,f,x]=T1[R],o=(p,W1,Q1,a,n,m1,i1)=>{let r1=Math.max(1,Math.ceil(Math.max(Math.abs(W1-p),Math.abs(Q1-a))/2));for(let I2=0;I2<r1;I2++){let O1=I2/r1,L1=(I2+1)/r1;r(K,d1(p+(W1-p)*O1,b,n),d1(p+(W1-p)*L1,b,n),d1(a+(Q1-a)*L1,F,n),d1(a+(Q1-a)*O1,F,n),q8(m1),i1)}};if(o(v,J,f,m,0.09,"#767875",1),o(J,B,x,f,0.09,"#777975",1),!c1((b+F)/2))o(J-0.22,J+0.22,f+0.22,f-0.22,0.16,"#c2baa1",0),o(v-0.16,v+0.1,m+0.1,m-0.16,0.12,"#a8a596",0),o(B-0.1,B+0.16,x+0.16,x-0.1,0.12,"#a8a596",0);if(R%28===0&&!c1(b))for(let[p,W1]of[[(v+J)/2,1],[(J+B)/2,-1]]){let Q1=(n,m1)=>h(p+m1,b+W1*n,0.18),a=q8("#afd6d9");r(W,Q1(-1.9,-0.18),Q1(-1.9,0.18),Q1(0.3,0.18),Q1(0.3,-0.18),a),B1(W,Q1(0.3,-0.72),Q1(0.3,0.72),Q1(2,0),a)}}for(let R of Q.markings)if(R.type==="crosswalk")P1(R.points,R.depth,R.axis);else if(R.type==="arrow")R1(X0(R),t8,0.16);else w(R.type,G1(R.points,1.4));let y1={profile:G1,atDistance:I1,flat:h,crossing:P1,polygon:R1,link:(R,b,v,J)=>l1(K,G1(R,1.8),0,b,v,0.068,J),stroke:(R,b)=>w(R,G1(b,1.4)),beam:(R,b,v,J)=>f1(K,R,b,v,J),quad:(R,b,v,J,B)=>r(K,R,b,v,J,q8(B)),band:(R,b,v,J,B,F,m)=>{let f=Math.max(1,Math.ceil(Math.max(Math.hypot(b[0]-R[0],b[1]-R[1]),Math.hypot(v[0]-J[0],v[1]-J[1]))/2)),x=(o,p,W1)=>h(o[0]+(p[0]-o[0])*W1/f,o[1]+(p[1]-o[1])*W1/f,F);for(let o=0;o<f;o++)r(K,x(R,b,o),x(R,b,o+1),x(J,v,o+1),x(J,v,o),q8(B),m)},guideArrow:(R,b)=>{let v=X0({center:R,direction:b,length:3.6,movement:"through"}),J=C2.ShapeUtils.triangulateShape(v.map(([B,F])=>new C2.Vector2(B,F)),[]);for(let B of J)B1(W,...B.map((F)=>h(...v[F],0.18)),q8("#afd6d9"))}};E5(D.citySections,y1),_5(D.campusStreets,y1);function Q2(R,b){return D.citySections.some((v)=>{let[J,B]=v.axis==="x"?[R,b]:[b,R];if(J<v.sections[0][0]||J>v.sections.at(-1)[0])return!1;let[,F,,,m]=z1(v.sections,J);return B>=F-1&&B<=m+1&&v.crossingStations.some((f)=>Math.abs(f-J)<9)})}for(let{p:R,axis:b,width:v}of D.crossings){let[J,B]=R,[F,m]=b,f=-m,x=F;if(Z1(J,B)||Q2(J,B))continue;P1([[J-f*v/2,B-x*v/2],[J+f*v/2,B+x*v/2]],3.3)}for(let R of D.imagePaint.filter((b)=>!Z1(...b.points[0])))l1(K,G1(R.points),0,R.width,R.color,0.121);for(let[,R]of D.curbs){let b=G1(R,1);for(let v=1;v<b.length;v++){let J=b[v-1],B=b[v];f1(K,[J.x,L(J.x,J.z)+0.12,J.z],[B.x,L(B.x,B.z)+0.12,B.z],0.145,"#bab6a6")}}let s=[];for(let{p:R,axis:b,width:v}of D.signals){if(s.some((o)=>Math.hypot(o[0]-R[0],o[1]-R[1])<9))continue;s.push(R);let[J,B]=b,F=R[1]+J*(v/2+0.8),m=R[0]-B*(v/2+0.8);if(Z1(...R)){let[,o,,p]=z1(T1,F);m=B>0?o-0.7:p+0.7}let f=L(m,F);f1(K,[m,f,F],[m,f+4.5,F],0.14,x3);let x=[m+B*2.8,f+4.35,F-J*2.8];f1(K,[m,f+4.35,F],x,0.13,x3),f1(K,[x[0],x[1]-0.72,x[2]],x,0.3,"#404845");for(let o=0;o<3;o++){let p=[x[0]-J*0.17,x[1]-0.13-0.23*o,x[2]-B*0.17];f1(K,p,[p[0]-J*0.05,p[1],p[2]-B*0.05],0.13,["#ad7465","#a79764","#688b75"][o])}}let K1=new Map,A1=(R)=>R.join(",");for(let R of D.bridges.filter((b)=>b.part==="span")){let b=Math.max(...R.points.map(([v,J])=>L(v,J)))+5.15;for(let v of R.points)K1.set(A1(v),b)}for(let R of D.bridges){let b=R.part==="stairs",v=R.points,J=G1(v,b?0.38:1.4);if(!J.length)continue;let B=J.at(-1).d,F=K1.get(A1(v[0]))??L(...v[0])+5.15,m=L(...v.at(-1))+0.1,f=Math.max(1,Math.round((F-m)/0.155)),x=(p)=>b?F+(m-F)*Math.round(p/B*f)/f:F,o=-10;for(let p=0;p<J.length;p++){let W1=J[p],Q1=x(W1.d);if(p){let a=J[p-1],n=x(a.d),m1=q8("#aea99b"),i1=R.width/2,r1=_1(a,-i1,n),I2=_1(a,i1,n),O1=_1(W1,i1,n),L1=_1(W1,-i1,n);if(r(K,r1,I2,O1,L1,m1),b&&n!==Q1)r(K,L1,O1,_1(W1,i1,Q1),_1(W1,-i1,Q1),q8("#877f70"));for(let W2 of[-1,1]){let E2=W2*i1;r(K,_1(a,E2,n),_1(W1,E2,n),_1(W1,E2,Q1-0.38),_1(a,E2,n-0.38),q8("#837d70"));for(let j2 of[0.52,1.08])f1(K,_1(a,E2,n+j2),_1(W1,E2,Q1+j2),0.078,x3)}}if(W1.d-o>=2.05||p===J.length-1){for(let a of[-1,1])f1(K,_1(W1,a*R.width/2,Q1),_1(W1,a*R.width/2,Q1+1.08),0.086,x3);o=W1.d}}if(!b)for(let p of[J[0],J.at(-1)])f1(K,[p.x,L(p.x,p.z),p.z],[p.x,F-0.38,p.z],0.6,"#959184")}for(let[R,b]of D.sportsPaint)l1(V,G1(b,1.65),0,R,t8,0.082);for(let[R,b,v,J]of D.goals){let B=L((R[0]+b[0])/2,(R[1]+b[1])/2)+0.055,F=(m,f,x=0)=>[m[0]-v[0]*x,B+f,m[1]-v[1]*x];for(let m of[R,b])f1(V,F(m,0),F(m,J),0.1,t8),f1(V,F(m,J),F(m,J*0.77,1.1),0.07,t8),f1(V,F(m,J*0.77,1.1),F(m,0,1.5),0.07,t8);f1(V,F(R,J),F(b,J),0.1,t8),f1(V,F(R,J*0.77,1.1),F(b,J*0.77,1.1),0.07,t8)}let k1=new Map;for(let R of I.values()){if(!k1.has(R.group))k1.set(R.group,[]);k1.get(R.group).push({position:R.p,tint:R.c,surface:R.k})}for(let[R,b]of k1)$1.push(S3(R,V1,b,{position:3,tint:3,surface:1}));for(let R of $1)R.setWide(e);for(let R of[K,V])R.traverse((b)=>{if(b.isMesh)b.renderOrder=j3});I.clear(),Y()}return l}import*as D3 from"three";function C5($,Z,Y,M,D,Q,N){let H=window.CAMPUS,G=[],U=new D3.Vector3,L=null;function K(P){if(!N||P.button>0)return;L={id:P.currentTarget.dataset.id,x:P.clientX,y:P.clientY,pointer:P.pointerId},N.dispatchEvent(new PointerEvent("pointerdown",P)),P.preventDefault()}addEventListener("pointerup",(P)=>{if(!L||P.pointerId!==L.pointer)return;let{id:H1,x:B1,y:h}=L;if(L=null,H1&&Math.hypot(P.clientX-B1,P.clientY-h)<6)setTimeout(()=>D(H1))},!0),addEventListener("pointercancel",()=>{L=null});let V=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function W(P){let H1=Z.get(P.id);if(H1){let h=P.campus==="thu"&&P.point;return new D3.Vector3(h?h[0]:H1.origin[0],H1.bounds[4]+1.3,h?h[1]:H1.origin[2])}let B1=P.point;if(!B1){let h=(P.x-H.screenOrigin[0])/2.1213203436,r=(P.y-H.screenOrigin[1])/1.0606601718;B1=[(h+r)/2,(r-h)/2]}return new D3.Vector3(B1[0],M.height(...B1)+0.5,B1[1])}let I={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},C=Object.fromEntries(Object.entries(I).filter(([,P])=>P)),T=new Map;for(let P of $.values()){let H1=W(P);if(!Number.isFinite(H1.x)||!Number.isFinite(H1.z))continue;let B1=V.indexOf(P.district);T.set(P.id,{id:P.id,name:P.name,short:C[P.id],district:P.district,pt:H1,rank:Y.has(P.id)||P.major?-1:B1<0?6:B1,known:!["未命名","待核","未核名","地图单体"].some((h)=>P.name.includes(h)),source:P.source,title:[P.name,...P.aliases||[]].join(" · ")})}let z=new Map,A=new Map,E=(P,H1)=>Math.floor(P/30)+","+Math.floor(H1/30);for(let P of T.values()){let H1=E(P.pt.x,P.pt.z);if(!A.has(H1))A.set(H1,[]);A.get(H1).push(P)}for(let P of T.values()){let H1=Math.floor(P.pt.x/30),B1=Math.floor(P.pt.z/30);for(let h=-1;h<=1;h++)for(let r=-1;r<=1;r++)for(let N1 of A.get(H1+h+","+(B1+r))||[]){if(N1===P||P.name.length<2||N1.name.length<2||!(P.name.includes(N1.name)||N1.name.includes(P.name)))continue;if((P.pt.x-N1.pt.x)**2+(P.pt.z-N1.pt.z)**2>900)continue;if(!z.has(P.id))z.set(P.id,[]);z.get(P.id).push(N1.id)}}let S=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],j=[...T.values()].sort((P,H1)=>P.rank-H1.rank),k=S.map(([P,H1])=>T.has(P)?{...T.get(P),name:H1||T.get(P).name,priority:!0}:null).filter(Boolean),O=new Set(k.map((P)=>P.id)),t=j.filter((P)=>$.get(P.id)?.major&&!O.has(P.id)),y=420,$1={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},e=[...T.values()].filter((P)=>P.known&&((P.id in I)||(P.district in $1))&&!O.has(P.id)&&P.name.length>=2&&P.name.length<=12).map((P)=>({...P,weight:P.id in I?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(P.name)?0.8:$1[P.district]})),u=M.info.labels.map(([P,H1,B1])=>({pt:new D3.Vector3(P,B1-M.info.datum+0.12,H1),n:B1,name:B1+" m"})),l=M.info.laser.map(([P,H1,B1,h,r,N1,V1])=>({pt:new D3.Vector3(P,M.height(P,H1)+0.3,H1),name:B1.toFixed(2)+" m · "+h,title:r+" · "+N1+" · "+V1}));function Y1(P,H1,B1,h,r){let{clientWidth:N1,clientHeight:V1}=H1,G1=r.density==="major",_1=[],j1=new Set,l1=new Set,f1=0,e1=N1<600,S1=N1<600?12:28,I1=N1<600?42:55;function w(Z1,z1,x1=!1){if(!Z1)return;if(U.copy(Z1.pt),r.flat&&z1==="name")U.y=M.height(U.x,U.z)+0.5;if(U.project(P),U.z<-1||U.z>1||Math.abs(U.x)>1||U.y<-1||!x1&&U.y>1)return;let y1=z1==="minor";if(y1)z1="name";let Q2=y1?e1?10:12:z1==="name"?e1?10.5:13:z1==="zone"?12:6.5,s=z1==="name"?x1?18:6:16,K1=(U.x+1)*N1/2,A1=x1?Math.max(40,(1-U.y)*V1/2):(1-U.y)*V1/2,k1=(Z1.name.length*Q2+s)/2;if(K1<k1||K1>N1-k1||A1<23||A1>V1-8)return;if(!x1&&G1&&z1==="name"&&(A1<Math.min(80,V1*0.16)||A1>V1-Math.min(95,V1*0.12)))return;let R=y1?6:G1?S1:4,b=y1?26:G1?I1:25;if(!x1&&(j1.has(Z1.name)||z.get(Z1.id)?.some((f)=>l1.has(f))||_1.some(([f,x,o])=>Math.abs(f-K1)<o+k1+R&&Math.abs(x-A1)<b)))return;let v=G[f1];if(!v)v=document.createElement("button"),v.type="button",v.onpointerdown=K,v.onclick=(f)=>{if((!N||f.detail===0)&&v.dataset.id)D(v.dataset.id)},G.push(v),Q.append(v);if(f1++,v.hidden)v.hidden=!1;let J=z1==="name"?"marker"+(Z1.id===h?" selected":y1?" minor":""):"height-label "+z1;if(v.className!==J)v.className=J;if(v.textContent!==Z1.name)v.textContent=Z1.name;let B=Z1.title||Z1.name,F=Z1.id||"",m=z1==="name"?0:-1;if(v.title!==B)v.title=B;if(v.dataset.id!==F)v.dataset.id=F;if(v.tabIndex!==m)v.tabIndex=m;if(v.style.translate=Math.round(K1)+"px "+Math.round(A1)+"px",_1.push([K1,A1,k1]),z1==="name"){if(j1.add(Z1.name),Z1.id)l1.add(Z1.id)}}let P1=r.density!=="none";if(P1&&r.zones)for(let Z1 of r.zones)w(Z1,"zone");if(P1){let Z1=T.get(h),z1=r.focusPin?.id===h?r.focusPin.pt:null,x1=Z1&&r.top?.(h);w(Z1&&z1?{...Z1,pt:z1}:Z1&&x1>Z1.pt.y-1.3?{...Z1,pt:Z1.pt.clone().setY(x1+1.3)}:Z1,"name",!0)}if(r.laser)for(let Z1 of l)w(Z1,"laser");if(r.contours){for(let Z1 of u)if(Z1.n%r.interval===0)w(Z1,"contour")}let R1=Z.get(h)?.bounds||$.get(h)?.bounds,T1=R1?(Z1)=>Z1.x>R1[0]-4&&Z1.x<R1[3]+4&&Z1.z>R1[2]-4&&Z1.z<R1[5]+4:()=>!1,c1=j;if(r.density==="major"){for(let Z1 of t)U.copy(Z1.pt).project(P),Z1.distance=U.x**2+U.y**2;c1=[...k,...t.sort((Z1,z1)=>Z1.distance-z1.distance)]}let d1=Math.max(4,Math.min(10,Math.round(N1*V1/60000)+1));if(P1)for(let Z1 of c1){if(r.density==="major"&&j1.size>=d1)break;if(!Z1.known||Z1.id===h||T1(Z1.pt)||!Z1.priority&&(B1>680&&Z1.rank>4||B1>350&&Z1.rank>7))continue;w(Z1,"name")}if(P1&&r.density==="major"&&B1<y){let Z1=B1*1.3,z1=r.center?.x??0,x1=r.center?.z??0,y1=[];for(let K1 of e){if(B1>260&&K1.weight>0.3||Math.abs(K1.pt.x-z1)>Z1||Math.abs(K1.pt.z-x1)>Z1||l1.has(K1.id)||K1.id===h||T1(K1.pt))continue;if(U.copy(K1.pt).project(P),Math.abs(U.x)>0.92||Math.abs(U.y)>0.92)continue;y1.push([K1.weight+Math.hypot(U.x,U.y*0.8),K1])}y1.sort((K1,A1)=>K1[0]-A1[0]);let Q2=N1<600?5:9,s=0;for(let[,K1]of y1){if(s>=Q2)break;let A1=f1;if(w(K1.short?{...K1,name:K1.short}:K1,"minor"),f1>A1)s++}}for(let Z1=f1;Z1<G.length;Z1++)if(!G[Z1].hidden)G[Z1].hidden=!0}return{render:Y1,anchor:W}}import{Controls as y6,MOUSE as A3,Quaternion as R5,Spherical as q5,TOUCH as I3,Vector2 as u8,Vector3 as o8,Plane as u6,Ray as h6,MathUtils as p6}from"three";var T5={type:"change"},Q0={type:"start"},j5={type:"end"},v3=new h6,S5=new u6,m6=Math.cos(70*p6.DEG2RAD),a2=new o8,E8=2*Math.PI,z2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Y0=0.000001;class B0 extends y6{constructor($,Z=null){super($,Z);if(this.state=z2.NONE,this.enabled=!0,this.target=new o8,this.cursor=new o8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:A3.ROTATE,MIDDLE:A3.DOLLY,RIGHT:A3.PAN},this.touches={ONE:I3.ROTATE,TWO:I3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new o8,this._lastQuaternion=new R5,this._lastTargetPosition=new o8,this._quat=new R5().setFromUnitVectors($.up,new o8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new q5,this._sphericalDelta=new q5,this._scale=1,this._panOffset=new o8,this._rotateStart=new u8,this._rotateEnd=new u8,this._rotateDelta=new u8,this._panStart=new u8,this._panEnd=new u8,this._panDelta=new u8,this._dollyStart=new u8,this._dollyEnd=new u8,this._dollyDelta=new u8,this._dollyDirection=new o8,this._mouse=new u8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=d6.bind(this),this._onPointerDown=c6.bind(this),this._onPointerUp=l6.bind(this),this._onContextMenu=t6.bind(this),this._onMouseWheel=i6.bind(this),this._onKeyDown=s6.bind(this),this._onTouchStart=r6.bind(this),this._onTouchMove=a6.bind(this),this._onMouseDown=o6.bind(this),this._onMouseMove=n6.bind(this),this._interceptControlDown=e6.bind(this),this._interceptControlUp=$7.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(T5),this.update(),this.state=z2.NONE}update($=null){let Z=this.object.position;if(a2.copy(Z).sub(this.target),a2.applyQuaternion(this._quat),this._spherical.setFromVector3(a2),this.autoRotate&&this.state===z2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let Y=this.minAzimuthAngle,M=this.maxAzimuthAngle;if(isFinite(Y)&&isFinite(M)){if(Y<-Math.PI)Y+=E8;else if(Y>Math.PI)Y-=E8;if(M<-Math.PI)M+=E8;else if(M>Math.PI)M-=E8;if(Y<=M)this._spherical.theta=Math.max(Y,Math.min(M,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(Y+M)/2?Math.max(Y,this._spherical.theta):Math.min(M,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let D=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Q=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),D=Q!=this._spherical.radius}if(a2.setFromSpherical(this._spherical),a2.applyQuaternion(this._quatInverse),Z.copy(this.target).add(a2),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Q=null;if(this.object.isPerspectiveCamera){let N=a2.length();Q=this._clampDistance(N*this._scale);let H=N-Q;this.object.position.addScaledVector(this._dollyDirection,H),this.object.updateMatrixWorld(),D=!!H}else if(this.object.isOrthographicCamera){let N=new o8(this._mouse.x,this._mouse.y,0);N.unproject(this.object);let H=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),D=H!==this.object.zoom;let G=new o8(this._mouse.x,this._mouse.y,0);G.unproject(this.object),this.object.position.sub(G).add(N),this.object.updateMatrixWorld(),Q=a2.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Q!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Q).add(this.object.position);else if(v3.origin.copy(this.object.position),v3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(v3.direction))<m6)this.object.lookAt(this.target);else S5.setFromNormalAndCoplanarPoint(this.object.up,this.target),v3.intersectPlane(S5,this.target)}else if(this.object.isOrthographicCamera){let Q=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Q!==this.object.zoom)this.object.updateProjectionMatrix(),D=!0}if(this._scale=1,this._performCursorZoom=!1,D||this._lastPosition.distanceToSquared(this.object.position)>Y0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Y0||this._lastTargetPosition.distanceToSquared(this.target)>Y0)return this.dispatchEvent(T5),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return E8/60*this.autoRotateSpeed*$;else return E8/60/60*this.autoRotateSpeed}_getZoomScale($){let Z=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*Z)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,Z){a2.setFromMatrixColumn(Z,0),a2.multiplyScalar(-$),this._panOffset.add(a2)}_panUp($,Z){if(this.screenSpacePanning===!0)a2.setFromMatrixColumn(Z,1);else a2.setFromMatrixColumn(Z,0),a2.crossVectors(this.object.up,a2);a2.multiplyScalar($),this._panOffset.add(a2)}_pan($,Z){let Y=this.domElement;if(this.object.isPerspectiveCamera){let M=this.object.position;a2.copy(M).sub(this.target);let D=a2.length();D*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*D/Y.clientHeight,this.object.matrix),this._panUp(2*Z*D/Y.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/Y.clientWidth,this.object.matrix),this._panUp(Z*(this.object.top-this.object.bottom)/this.object.zoom/Y.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,Z){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let Y=this.domElement.getBoundingClientRect(),M=$-Y.left,D=Z-Y.top,Q=Y.width,N=Y.height;this._mouse.x=M/Q*2-1,this._mouse.y=-(D/N)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Z=this.domElement;this._rotateLeft(E8*this._rotateDelta.x/Z.clientHeight),this._rotateUp(E8*this._rotateDelta.y/Z.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let Z=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(E8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);Z=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-E8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);Z=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(E8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);Z=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-E8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);Z=!0;break}if(Z)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let Z=this._getSecondPointerPosition($),Y=0.5*($.pageX+Z.x),M=0.5*($.pageY+Z.y);this._rotateStart.set(Y,M)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let Z=this._getSecondPointerPosition($),Y=0.5*($.pageX+Z.x),M=0.5*($.pageY+Z.y);this._panStart.set(Y,M)}}_handleTouchStartDolly($){let Z=this._getSecondPointerPosition($),Y=$.pageX-Z.x,M=$.pageY-Z.y,D=Math.sqrt(Y*Y+M*M);this._dollyStart.set(0,D)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let Y=this._getSecondPointerPosition($),M=0.5*($.pageX+Y.x),D=0.5*($.pageY+Y.y);this._rotateEnd.set(M,D)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Z=this.domElement;this._rotateLeft(E8*this._rotateDelta.x/Z.clientHeight),this._rotateUp(E8*this._rotateDelta.y/Z.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let Z=this._getSecondPointerPosition($),Y=0.5*($.pageX+Z.x),M=0.5*($.pageY+Z.y);this._panEnd.set(Y,M)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let Z=this._getSecondPointerPosition($),Y=$.pageX-Z.x,M=$.pageY-Z.y,D=Math.sqrt(Y*Y+M*M);this._dollyEnd.set(0,D),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Q=($.pageX+Z.x)*0.5,N=($.pageY+Z.y)*0.5;this._updateZoomParameters(Q,N)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let Z=0;Z<this._pointers.length;Z++)if(this._pointers[Z]==$.pointerId){this._pointers.splice(Z,1);return}}_isTrackingPointer($){for(let Z=0;Z<this._pointers.length;Z++)if(this._pointers[Z]==$.pointerId)return!0;return!1}_trackPointer($){let Z=this._pointerPositions[$.pointerId];if(Z===void 0)Z=new u8,this._pointerPositions[$.pointerId]=Z;Z.set($.pageX,$.pageY)}_getSecondPointerPosition($){let Z=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Z]}_customWheelEvent($){let Z=$.deltaMode,Y={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(Z){case 1:Y.deltaY*=16;break;case 2:Y.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)Y.deltaY*=10;return Y}}function c6($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function d6($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function l6($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(j5),this.state=z2.NONE;break;case 1:let Z=this._pointers[0],Y=this._pointerPositions[Z];this._onTouchStart({pointerId:Z,pageX:Y.x,pageY:Y.y});break}}function o6($){let Z;switch($.button){case 0:Z=this.mouseButtons.LEFT;break;case 1:Z=this.mouseButtons.MIDDLE;break;case 2:Z=this.mouseButtons.RIGHT;break;default:Z=-1}switch(Z){case A3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=z2.DOLLY;break;case A3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=z2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=z2.ROTATE}break;case A3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=z2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=z2.PAN}break;default:this.state=z2.NONE}if(this.state!==z2.NONE)this.dispatchEvent(Q0)}function n6($){switch(this.state){case z2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case z2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case z2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function i6($){if(this.enabled===!1||this.enableZoom===!1||this.state!==z2.NONE)return;$.preventDefault(),this.dispatchEvent(Q0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(j5)}function s6($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function r6($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case I3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=z2.TOUCH_ROTATE;break;case I3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=z2.TOUCH_PAN;break;default:this.state=z2.NONE}break;case 2:switch(this.touches.TWO){case I3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=z2.TOUCH_DOLLY_PAN;break;case I3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=z2.TOUCH_DOLLY_ROTATE;break;default:this.state=z2.NONE}break;default:this.state=z2.NONE}if(this.state!==z2.NONE)this.dispatchEvent(Q0)}function a6($){switch(this._trackPointer($),this.state){case z2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case z2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case z2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case z2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=z2.NONE}}function t6($){if(this.enabled===!1)return;$.preventDefault()}function e6($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function $7($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as D1 from"three";import*as B8 from"three";function z5($,Z,Y,M,D){let Q=!1,N=null,H=0,G=new B8.Box3;for(let U of Z.models)if(U.signs)G.expandByPoint(new B8.Vector3(...U.bounds.slice(0,3))),G.expandByPoint(new B8.Vector3(...U.bounds.slice(3)));return function(L){let K=Z.signTexture;if(!K||N||Q||Date.now()<H||!L.intersectsBox(G))return;Q=!0,e2(Y+K.file+"?v="+Z.geometryRevision,{priority:"low"}).then((V)=>{V.anisotropy=8;let W=[],I=[];for(let z of Z.models){let A=z.signs;if(!A)continue;for(let E=0;E<A.length;E+=5){for(let S=0;S<3;S++)W.push(z.origin[S]+A[E+S]/64);I.push(A[E+3]/(16*K.size[0]),A[E+4]/(16*K.size[1]))}}let C=new B8.BufferGeometry;C.setAttribute("position",new B8.Float32BufferAttribute(W,3)),C.setAttribute("uv",new B8.Float32BufferAttribute(I,2));let T=new B8.ShaderMaterial({uniforms:{...M,lettering:{value:V}},side:B8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          varying vec2 coord; varying vec3 world;
          void main(){coord=uv;world=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${n2}
          varying vec2 coord; varying vec3 world; uniform sampler2D lettering;
          void main(){
            vec4 ink=texture2D(lettering,coord);
            if(ink.a<.38)discard;
            vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
            gl_FragColor=vec4(sceneLight(ink.rgb,world,normal,.0,.55,.12),1.);
          }
        `});N=new B8.Mesh(C,T),d8(N,()=>{$.add(N),D()})},()=>{Q=!1,H=Date.now()+5000})}}function k5($,Z,Y,M,D){let Q=null,N=null,H=null,G,U=[],L=new Map;function K(I){for(let C of I)M(C)}function V(){clearTimeout(G),H?.terminate(),H=null,K(U),U=[]}function W(I){if(I!==null&&Date.now()<(L.get(I)||0))I=null;if(I===N)return;if(V(),N=I,Q)K(Q.meshes),Q=null;if(I===null)return;G=setTimeout(()=>{let C=$[I],T=C.parts,z=0;H=new Worker("orbit-worker.js");let A=()=>{L.set(I,Date.now()+30000),V(),N=null,D()};function E(){let[S,j]=T[z];H.postMessage({key:I,url:"art/3d/parts/"+C.file+"-"+S+".bin.gz"+Z,roofs:!0,groups:[[{index:I,origin:C.origin,offset:0,count:j,retint:C.retint}]]})}H.onerror=A,H.onmessage=({data:S})=>{if(S.error){A();return}if(S.batch){let j=Y(S.batch);j.visible=!1,U.push(j)}if(S.done&&++z===T.length){Q={index:I,meshes:U},U=[],H.terminate(),H=null;for(let j of Q.meshes)j.visible=!0;D()}else if(S.done)E()},E()},180)}return{update:W,showing:(I)=>Q?.index===I,requested:()=>N,meshes:()=>Q?.meshes||[]}}import*as k8 from"three";var w5={},H0=6,g5=14;function b3(){return 0}function N0($){let Z=(Y)=>{let M=b3(Y)>0;if(M==="FACADES"in $.defines)return;if(M)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};Z(i2.tier),$8(Z)}function J7($,Z){let Y=w5[Z.includes("tsinghua")?"thu":"pku"]||{},M=new Float32Array($.length*H0*4);for(let[Q,N]of $.entries()){let H=Y[N.id];if(!H)continue;let G=Q*H0*4,U=H.ent||[],L=U[0]||[0,0,-1,0],K=U[1]||[0,0,-1,0];M.set([N.bounds[1],H.fh,H.g,H.st],G),M.set([H.wall[0]/255,H.wall[1]/255,H.wall[2]/255,H.sty+16*(H.flat||0)],G+4),M.set([H.w[0],H.w[1],H.w[2],H.w[3]],G+8),M.set([H.frame[0]/255,H.frame[1]/255,H.frame[2]/255,H.px],G+12),M.set([H.pz,L[0],L[1],L[2]*8+L[3]],G+16);let V=H.base?(H.base[0]>>3<<10|H.base[1]>>3<<5|H.base[2]>>3)*4+(H.bs||1):0;M.set([K[0],K[1],K[2]*8+K[3],V],G+20)}let D=new k8.DataTexture(M,H0,$.length,k8.RGBAFormat,k8.FloatType);return D.needsUpdate=!0,D}function x5($,Z){let Y={facadeTex:{value:J7($,Z)},facadeLevel:{value:b3(i2.tier)}};return $8((M)=>{Y.facadeLevel.value=b3(M)}),Y}var v5=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,b5=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${g5}.)return f;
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
}`;function f5($,Z,Y){let D=(w5[Y.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!D||!D.ent||b3(i2.tier)===0)return null;let Q=[],N=[],H=[0.8,0.79,0.76],G=[0.7,0.69,0.66];function U(K,V,W,I,C,T,z){let A=[[K,V,W],[I,V,W],[I,C,W],[K,C,W],[K,V,T],[I,V,T],[I,C,T],[K,C,T]],E=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[S,j,k,O]of E)for(let t of[S,j,k,S,k,O])Q.push(...A[t]),N.push(z[0]*255,z[1]*255,z[2]*255,g5)}for(let[K,V,W,I]of D.ent){let O=function(t,y,$1,e,u,l,Y1){let P=[K+z*t+C*$1,K+z*y+C*$1,K+z*y+C*e,K+z*t+C*e],H1=[V+A*t+T*$1,V+A*y+T*$1,V+A*y+T*e,V+A*t+T*e];U(Math.min(...P),u,Math.min(...H1),Math.max(...P),l,Math.max(...H1),Y1)},C=W===0?1:W===1?-1:0,T=W===3?1:W===4?-1:0,z=T,A=-C,E=$.bounds[1],S=I/2+0.7,j=I>3?2.2:1.6,k=Math.min(D.g-0.25,3.05);if(O(-S,S,-0.4,j,E+k-0.22,E+k,H),I>3)O(-S+0.15,-S+0.4,j-0.35,j-0.1,E,E+k-0.22,G),O(S-0.4,S-0.15,j-0.35,j-0.1,E,E+k-0.22,G);for(let t=0;t<3;t++)O(-S+0.2-t*0.12,S-0.2+t*0.12,-0.3,0.5+(t+1)*0.32,E-0.02,E+0.38-t*0.12,G)}let L=new k8.BufferGeometry;return L.setAttribute("position",new k8.BufferAttribute(new Float32Array(Q),3)),L.setAttribute("tint",new k8.BufferAttribute(new Uint8Array(N),4,!0)),L.setAttribute("owner",new k8.BufferAttribute(new Uint16Array(Q.length/3).fill(Z),1)),L.computeBoundingSphere(),L.computeBoundingBox(),L}import*as w8 from"three";function y5($,Z){let Y=1/0,M=1/0,D=1/0,Q=-1/0,N=-1/0,H=-1/0;for(let G=0;G<Z.length;G+=3){let U=Z[G],L=Z[G+1],K=Z[G+2];if(U<Y)Y=U;if(U>Q)Q=U;if(L<M)M=L;if(L>N)N=L;if(K<D)D=K;if(K>H)H=K}if(!(Y<=Q)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new w8.Box3(new w8.Vector3(Y,M,D),new w8.Vector3(Q,N,H)),$.boundingSphere=new w8.Sphere(new w8.Vector3((Y+Q)/2,(M+N)/2,(D+H)/2),Math.hypot(Q-Y,N-M,H-D)/2)}function u5($){let Z=1/0,Y=1/0,M=1/0,D=-1/0,Q=-1/0,N=-1/0;for(let H=0;H<$.length;H+=3){let G=$[H],U=$[H+1],L=$[H+2];if(G<Z)Z=G;if(G>D)D=G;if(U<Y)Y=U;if(U>Q)Q=U;if(L<M)M=L;if(L>N)N=L}return Z<=D?new w8.Box3(new w8.Vector3(Z,Y,M),new w8.Vector3(D,Q,N)):new w8.Box3}import*as h1 from"three";var Z7=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],X7=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],K7=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],Y7=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class V0 extends Error{}var C3=null;function Q7(){if(C3)return C3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};C3=class{constructor(Y){this.real=Y,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let Z=C3.prototype;for(let Y of K7)if(Y in $)Z[Y]=function(...M){this.ops.push(1,Y,M)};for(let Y of Z7)if(Y in $)Z[Y]=function(...M){if(this.ops.push(1,Y,M),this.mirror[Y](...M),Y==="save")this.stack.push({...this.state});else if(Y==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let Y of X7)if(Y in $)Z[Y]=function(...M){return this.real[Y](...M)};for(let Y of Y7)if(Y in $)Object.defineProperty(Z,Y,{get(){return Y in this.state?this.state[Y]:this.real[Y]},set(M){this.state[Y]=M,this.ops.push(0,Y,M)}});for(let Y of Object.getOwnPropertyNames($))if(!(Y in Z)&&typeof Object.getOwnPropertyDescriptor($,Y).value==="function")Z[Y]=()=>{throw new V0(Y)};return C3}var f3=null;function h5($,Z,Y){let M=Q7();if(!f3){let Q=document.createElement("canvas");Q.width=Q.height=1,f3=Q.getContext("2d")}f3.setTransform($.getTransform());let D=new M($);D.mirror=f3;try{Z(D,...Y)}catch(Q){if(Q instanceof V0)return null;throw Q}return D.ops}function p5($,Z,Y,M){let D=Y;while(D<Z.length){let Q=Math.min(Z.length,D+1536);for(;D<Q;D+=3)if(Z[D]===0)$[Z[D+1]]=Z[D+2];else $[Z[D+1]](...Z[D+2]);if(performance.now()>=M)break}return D}var r8=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-xkxmn6vg.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-yqvtsezy.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-n3nmqw6z.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-96fvzf35.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-m4nxs0pb.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-aywcmeym.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-vgafjnt2.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-wmbs6ta9.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-prm9nstn.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-dps41tf0.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-3228yvqz.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-8tx77br9.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-8w7vhk6h.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-f8k38kna.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-p79pgmmw.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-cd735cts.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-f46ce4aj.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-85kats1s.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-t5ctf9ja.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-5x0qfngt.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-fywehm4j.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-sb1x2ad7.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-s2q8jmeq.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-s2q8jmeq.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-e3w4g6j6.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-nvp0bfqc.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-maa2czcg.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-6nnaqx0z.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-18banxm8.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-77by9mq8.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-bwk546ed.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-507b9f2z.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-31tf2xsz.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-9gsg9m6k.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-42f7y8za.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-qda7ztdz.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-5hpz7d2e.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-7jav9ykh.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-sxrgne9m.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-fc9ez2rg.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-fc9ez2rg.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-fc9ez2rg.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-fc9ez2rg.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-f8s1rktw.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-mxtjmtbg.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-tg7m16ee.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-tdtr9jn3.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-540w3pze.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-bc6pbftk.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-xqfha6jf.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-zmafgw3c.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-pb9p4vtz.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-0tr75qeg.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-fzxkxrz4.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-797jhp9p.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-6z3j7nb9.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-h1krzmv8.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-x4ydn30k.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-yr35ykfs.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-btjkf6xp.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-mdqp21gn.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-e221nnrj.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-17ezxexh.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-rmmnvb3d.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-nd9cjrdq.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-zfsw53dp.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-nwwad7n7.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-jt2xtkw7.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-qa8jx2fz.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-e4rwmgnx.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-9hebftbs.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-zva0peht.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-495m9s22.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-4s4yx262.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-68t230nr.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-r3javsb5.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-erc9cscn.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-erc9cscn.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-cqma8dta.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-2gasf9kj.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-jm6yshgq.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-9j463ca6.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-qdmetapp.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-yxhpqd7e.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-xe4pvjkr.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-5n12dkwm.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-q1m25q42.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-g6pwczhn.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-fepdq399.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-mbacz5dr.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-h07dv7aw.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-d6qd5cmf.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-rcndt88z.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-0wsa9pb9.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-tn12kz63.js")}],W0=[8000,20000,40000],c5=[[453.4,134.8,7]];function G0($){let Z=r8.find((Y)=>Y.view&&(Y.replaces.includes($)||Y.place===$||Y.clip?.model===$));return Z?{tilt:25,...Z.view}:null}function m5($={}){let Z={...F1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new h1.Vector3(...l5($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new h1.Vector2(0,1)},flood:{value:new h1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new h1.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},Y={};if($.fine)Y.FINE=1;if($.flat)Y.FLAT=1;if($.batch)Y.BATCH=1;if($.vine)Y.VINE=1;if($.lawn)Y.LAWN=1;if($.roofTiles)Y.ROOF_TILES=1;return new h1.ShaderMaterial({uniforms:Z,vertexColors:!0,side:$.side??h1.FrontSide,defines:Y,vertexShader:`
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
      ${n2}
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
      }`})}var M0=new WeakMap;function d5($){if(M0.has($))return M0.get($);let Z=$.image,Y=Math.max(8,Math.min(256,Z?.width||0,Z?.height||0)),M=()=>[1,1,1,1];try{let D=document.createElement("canvas");D.width=D.height=Y;let Q=D.getContext("2d",{willReadFrequently:!0});Q.drawImage(Z,0,0,Y,Y);let N=Q.getImageData(0,0,Y,Y).data,H=new Float64Array((Y+1)*(Y+1)*4);for(let L=0;L<Y;L++)for(let K=0;K<Y;K++)for(let V=0;V<4;V++){let W=((L+1)*(Y+1)+K+1)*4+V;H[W]=N[(L*Y+K)*4+V]/255+H[W-4]+H[W-(Y+1)*4]-H[W-(Y+1)*4-4]}let G=(L,K,V,W,I)=>{let C=(V-L)*(W-K);for(let T=0;T<4;T++)I[T]+=H[(W*(Y+1)+V)*4+T]-H[(K*(Y+1)+V)*4+T]-H[(W*(Y+1)+L)*4+T]+H[(K*(Y+1)+L)*4+T];return C},U=(L,K)=>{if(K-L>=1)return[[0,Y]];let V=L-Math.floor(L),W=V+(K-L),I=Math.floor(V*Y),C=Math.max(I+1,Math.ceil(W*Y));return C<=Y?[[I,C]]:[[I,Y],[0,C-Y]]};M=(L,K,V,W)=>{let I=[0,0,0,0],C=0;if($.flipY){let T=1-W;W=1-K,K=T}for(let[T,z]of U(L,V))for(let[A,E]of U(K,W))C+=G(T,A,z,E,I);return I.map((T)=>T/Math.max(1,C))}}catch{}return M0.set($,M),M}function B7($,Z){let Y=[],M=[],D=[],Q=[];$.updateMatrixWorld(!0);let N=new h1.Vector3;return $.traverse((H)=>{if(!H.isMesh)return;let G=H.geometry.index?H.geometry.toNonIndexed():H.geometry,U=H.material.uniforms||{},L=G.attributes.position,K=G.attributes.color,V=G.attributes.uv,W=U.hasMap?.value>0.5?U.map.value:null,I=W?d5(W):null,C=U.tintColor?.value||{x:1,y:1,z:1},T=U.glow?.value||0,z=U.flood?.value;for(let A=0;A+2<L.count;A+=3){let E=[1,1,1,1];if(I&&V){let S=[V.getX(A),V.getX(A+1),V.getX(A+2)],j=[V.getY(A),V.getY(A+1),V.getY(A+2)];E=I(Math.min(...S),Math.min(...j),Math.max(...S)+0.0001,Math.max(...j)+0.0001)}for(let S=A;S<A+3;S++){N.fromBufferAttribute(L,S).applyMatrix4(H.matrixWorld),Y.push(N.x,N.y,N.z);let j=K?K.getX(S):1,k=K?K.getY(S):1,O=K?K.getZ(S):1;M.push(j*C.x*E[0],k*C.y*E[1],O*C.z*E[2]);let t=z?.x>0?z.x*Math.exp(-Math.max(0,N.y-z.y)/z.z)*(0.3*j*C.x*E[0]+0.59*k*C.y*E[1]+0.11*O*C.z*E[2])*1.1:0;D.push(T*(1-E[3])+t),Q.push(Z)}}}),{pos:Y,col:M,glow:D,slots:Q}}function l5($){let Z=typeof $==="string"?parseInt($.slice(1),16):$;return[(Z>>16&255)/255,(Z>>8&255)/255,(Z&255)/255]}function H7($,Z){let Y=[],M=0;for(let K of $){let V=K.geometry;if(V.index)V=V.toNonIndexed();if(K.matrix)V=V.clone().applyMatrix4(K.matrix);if(!V.attributes.normal)V.computeVertexNormals();let W=V.attributes.position.array,I=V.attributes.normal.array,C=V.attributes.uv?.array,T=W.length/3;if(K.uv){let[z,A,E,S]=K.uv,j=new Float32Array(T*2);for(let k=0;k<T;k++){let O=C?Math.min(1,Math.max(0,C[2*k])):0.5,t=C?Math.min(1,Math.max(0,C[2*k+1])):0.5;j[2*k]=z+O*E,j[2*k+1]=A+(1-t)*S}C=j}Y.push({part:K,p:W,n:I,uv:C,count:T}),M+=T}let D=new Float32Array(M*3),Q=new Float32Array(M*3),N=new Float32Array(M*3),H=new Float32Array(M*2),G=0;for(let{part:K,p:V,n:W,uv:I,count:C}of Y){if(D.set(V,G*3),Q.set(W.length===V.length?W:W.subarray(0,V.length),G*3),K.colors)N.set(K.colors.length>C*3?K.colors.slice(0,C*3):K.colors,G*3);else{let[T,z,A]=l5(K.color??16777215);for(let E=G*3,S=(G+C)*3;E<S;E+=3)N[E]=T,N[E+1]=z,N[E+2]=A}if(I)H.set(I.length>C*2?I.subarray(0,C*2):I,G*2);G+=C}let U=new h1.BufferGeometry;U.setAttribute("position",new h1.BufferAttribute(D,3)),U.setAttribute("normal",new h1.BufferAttribute(Q,3)),U.setAttribute("color",new h1.BufferAttribute(N,3)),U.setAttribute("uv",new h1.BufferAttribute(H,2)),U.computeBoundingSphere(),U.computeBoundingBox();let L=new h1.Mesh(U,Z);return L.layers.enable(2),L}function N7($){let Z=0;return $.traverse((Y)=>{if(Y.isMesh){let M=Y.geometry;Z+=(M.index?M.index.count:M.attributes.position.count)/3}}),Z}function h8($){$.traverse((Z)=>{if(Z.geometry)Z.geometry.dispose();let Y=Array.isArray(Z.material)?Z.material:Z.material?[Z.material]:[];for(let M of Y){for(let D of Object.keys(M.uniforms||{}))if(D==="map"&&M.uniforms.map.value)M.uniforms.map.value.dispose();M.dispose()}})}function o5($,Z,Y,M,D=()=>{}){let Q=0,N=120,H=()=>{if(!Q)Q=setTimeout(()=>{Q=0,D()},N)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let G=new h1.Group;G.name="landmarks",$.add(G);let U=new h1.Frustum,L=new h1.Matrix4,K=[];for(let J of r8){if(!J.load)continue;let B=Z.find((p)=>p.campus===J.campus);if(!B)continue;let F=J.replaces.map((p)=>B.models.find((W1)=>W1.id===p)).filter(Boolean);if(J.replaces.length&&!F.length)continue;let m=J.clip&&B.models.find((p)=>p.id===J.clip.model);if(J.clip&&!m)continue;if(m&&!F.length)F.push(m);let f=new h1.Box3;if(F.length&&!J.at)for(let p of F)f.expandByPoint(new h1.Vector3(...p.bounds.slice(0,3))),f.expandByPoint(new h1.Vector3(...p.bounds.slice(3)));else{let[p,W1]=J.at,Q1=Y(p,W1),a=J.radius;f.set(new h1.Vector3(p-a,Q1-1,W1-a),new h1.Vector3(p+a,Q1+a*1.5,W1+a))}let x=F[0],o=x?{origin:x.origin,bounds:x.bounds,ground:x.bounds[1],center:{x:(x.bounds[0]+x.bounds[3])/2,z:(x.bounds[2]+x.bounds[5])/2},size:{x:x.bounds[3]-x.bounds[0],y:x.bounds[4]-x.bounds[1],z:x.bounds[5]-x.bounds[2]}}:{origin:[J.at[0],Y(...J.at),J.at[1]],bounds:f.min.toArray().concat(f.max.toArray()),ground:Y(...J.at),center:{x:J.at[0],z:J.at[1]},size:{x:J.radius*2,y:J.radius*1.5,z:J.radius*2}};K.push({spec:J,region:B,anchor:o,box:f,size:f.getSize(new h1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:K.length,baked:null})}let V=Math.max(1,K.length),W=new Uint8Array(V).fill(255),I=new h1.DataTexture(W,V,1,h1.RedFormat,h1.UnsignedByteType);I.needsUpdate=!0;let C=m5({batch:!0,flat:!0,side:h1.DoubleSide,snow:0.8,wet:0.4,hidden:I,hiddenCount:V}),T=new Map,z=!1;function A(J,B){return E(J,B?1:0)}function E(J,B){return j(J,B>=1?255:Math.round(Math.max(0,B)*127))}function S(J,B){return j(J,B<=0?255:B>=1?0:128+Math.round(B*126))}function j(J,B){if(W[J.slot]===B)return!1;return W[J.slot]=B,I.needsUpdate=!0,!0}function k(){for(let J of K)if(J.target==="far"&&J.shown!=="far"&&(J.shown!==null||!J.hidden)&&$1(J))l(J,"far")}let O=260,t=new Set,y=0,$1=(J)=>{let B=T.get(J.spec.campus);return Boolean(J.baked&&B?.mesh&&!B.dirty&&B.mesh.parent)};function e(J){let B=t.delete(J);J.fade=null;let F=J.built.get("prev");if(F&&J.shown!=="prev")J.built.delete("prev"),G.remove(F),h8(F),B=!0;for(let[m,f]of J.built){let x=m===J.shown,o=f.userData.fade?.value;if(f.visible!==x||o&&(o.x!==0||o.y!==1))B=!0;f.visible=x,o?.set(0,1)}return A(J,J.shown!=="far")||B}function u(J){y=0;for(let B of t){let F=B.fade;F.elapsed=(F.elapsed||0)+(F.last===void 0?0:Math.min(50,Math.max(0,J-F.last))),F.last=J;let m=Math.min(1,F.elapsed/F.duration);if(m>=1){if(e(B),B.clipAfter)B.clipAfter=!1,f1(B);if(F.voxels||F.from!=="far"&&F.from!==null)H();continue}if(F.voxels){let x=F.voxels!=="near";for(let[o,p]of B.built)if(p.visible=o===F.to,o===F.to)p.userData.fade?.value.set(...x?[0,m]:[1-m,1]);if(F.to!=="far")A(B,!0);else if(x)S(B,m);else E(B,1-m);continue}let f=F.to==="far"?1-m:m;for(let[x,o]of B.built){let p=x===F.to?!0:x===F.from?!1:null;if(o.visible=p!==null,p!==null)o.userData.fade?.value.set(...p===(F.to!=="far")?[0,f]:[f,1])}if(F.to==="far"||F.from==="far")E(B,f);else A(B,!0)}if(M(),t.size)y=requestAnimationFrame(u)}function l(J,B){if(J.fade?.to===B)return;if(J.ahead===B)J.ahead=void 0,z1.delete(J);let F=J.fade?J.fade.to:J.shown;if(F===null&&J.hidden&&W[J.slot]===0&&$1(J))F="far";let m=J.fade?e(J):!1,f=B==="far"?$1(J):J.built.has(B),x=F!==null&&(F==="far"?$1(J):J.built.has(F));if(B==="far"&&!f&&x){if(m)M();return}if(B==="far"&&!f&&F===null&&!J.hidden){if(m)M();return}if(F===null&&f&&Y1(J,B))return;if(J.shown=B,F===B||!f||!x){if(e(J)||m)M();return}if(J.fade={from:F,to:B,start:performance.now(),duration:O},t.add(J),!y)y=requestAnimationFrame(u);if(B!=="far")H()}function Y1(J,B){if(J.hidden&&(J.spec.replaces.length||J.spec.clip))return!1;let F=J.region.architecture,m=new Set(J.spec.replaces.map((o)=>F.level(o))),f=!J.spec.replaces.length||J.spec.clip?"none":m.size===1?[...m][0]:null;if(!f){if(J.voxelTries=(J.voxelTries||0)+1,J.voxelTries>4)return!1;for(let o of J.spec.replaces)if(F.level(o)==="near")F.yieldTo(o);return clearTimeout(J.voxelTimer),J.voxelTimer=setTimeout(()=>{if(J.shown===null&&J.target===B&&!J.fade)l(J,B)},O+80),!0}J.voxelTries=0;let x=O;if(J.spec.clip)J.clipAfter=!0;else{for(let o of J.spec.replaces)F.replace(o,!0,x);J.hidden=!0}if(J.shown=B,J.fade={from:null,to:B,start:performance.now(),duration:x,voxels:f},t.add(J),!y)y=requestAnimationFrame(u);return H(),!0}function P(){z=!1;for(let[J,B]of T){if(!B.dirty)continue;B.dirty=!1;let F=K.filter((n)=>n.spec.campus===J&&n.baked),m=F.reduce((n,m1)=>n+m1.baked.slots.length,0),f=new Float32Array(m*3),x=new Float32Array(m*3),o=new Float32Array(m),p=new Float32Array(m),W1=0;for(let n of F)f.set(n.baked.pos,W1*3),x.set(n.baked.col,W1*3),o.set(n.baked.glow,W1),p.set(n.baked.slots,W1),W1+=n.baked.slots.length;let Q1=new h1.BufferGeometry;Q1.setAttribute("position",new h1.BufferAttribute(f,3)),Q1.setAttribute("color",new h1.BufferAttribute(x,3)),Q1.setAttribute("glowAmount",new h1.BufferAttribute(o,1)),Q1.setAttribute("slot",new h1.BufferAttribute(p,1)),Q1.setAttribute("normal",new h1.BufferAttribute(new Float32Array(m*3),3)),Q1.setAttribute("uv",new h1.BufferAttribute(new Float32Array(m*2),2));let a=new h1.Box3;for(let n of F)a.union(n.baked.box);if(Q1.boundingBox=a,Q1.boundingSphere=a.isEmpty()?new h1.Sphere:a.getBoundingSphere(new h1.Sphere),B.mesh)B.mesh.geometry.dispose(),B.mesh.geometry=Q1;else{B.mesh=new h1.Mesh(Q1,C),B.mesh.renderOrder=l8,B.mesh.layers.enable(2),B.mesh.userData.batch=J,B.mesh.frustumCulled=!0;let n=B.mesh;d8(n,()=>{G.add(n),k(),H(),M()})}}k(),H(),M()}function H1(J,B){let F=B7(B,J.slot);return F.box=u5(F.pos),F.textureSize=O2().textureSize,h8(B),F}function B1(J,B){J.baked=B?H1(J,B):J.prebaked,J.prebaked=null;let F=T.get(J.spec.campus)||{mesh:null,dirty:!1};if(T.set(J.spec.campus,F),F.dirty=!0,!z)z=!0,setTimeout(P,120)}function h(J,B,F=!1){let f=O2().textureSize,x=[];return x.fade={value:new h1.Vector2(0,1)},{THREE:h1,detail:B,budget:W0[B],anchor:J.anchor,ground:Y,textureSize:f,paints:x,material:(o)=>m5({fade:x.fade,ground:J.anchor.ground,planSide:Math.min(J.anchor.size.x,J.anchor.size.z),...J.spec.floodlit?{flood:{strength:J.spec.floodlit,base:J.anchor.ground,reach:J.spec.floodReach}}:{},...o}),merge:H7,dispose:h8,canvas(o,p,W1){let Q1=Math.min(1,f/Math.max(o,p)),a=document.createElement("canvas");a.width=Math.max(1,Math.round(o*Q1)),a.height=Math.max(1,Math.round(p*Q1));let n=a.getContext("2d",F?{willReadFrequently:!0}:void 0);n.scale(Q1,Q1);for(let i1 of[W1].flat())x.push({c:n,draw:i1,args:[o,p]});let m1=new h1.CanvasTexture(a);return x.textures=[...x.textures||[],m1],m1.flipY=!1,m1.anisotropy=4,m1.wrapS=m1.wrapT=h1.RepeatWrapping,m1}}}let r=null;function N1(J,B,F=!1){let m=F?"far":B,f=O2().textureSize,x=J.prebuilt.get(m);if(x){if(J.prebuilt.delete(m),x.textureSize===f)return x.object;h8(x.object)}if(r)return null;try{let o=h(J,B,F),p=J.module.build(o);p.userData.fade=o.paints.fade;let W1=N7(p);if(W1>W0[B])console.warn("Landmark",J.spec.id,"detail",B,"uses",W1,"triangles (budget",W0[B]+")");let Q1=[...o.paints];if(F)for(let a of o.paints.textures||[])Q1.push(()=>d5(a));if(!Q1.length)return p;return r={entry:J,key:m,object:p,steps:Q1,textures:o.paints.textures||[],textureSize:f,bake:F},null}catch(o){return console.error("Landmark",J.spec.id,o),J.failed=Date.now()+60000,null}}function V1(J=8){let B=r,F=performance.now(),m=F+J;try{do{if(B.ops){if(B.at=p5(B.ops.c,B.ops.list,B.at,m),B.at<B.ops.list.length)break;B.ops=null;continue}if(performance.now()>Math.max(F+3,m-5))break;let f=B.steps.shift();if(typeof f==="function"){f();continue}let x=h5(f.c,f.draw,f.args);if(x)B.ops={c:f.c,list:x},B.at=0;else f.draw(f.c,...f.args)}while((B.steps.length||B.ops)&&performance.now()<m)}catch(f){return console.error("Landmark",B.entry.spec.id,f),B.entry.failed=Date.now()+60000,r=null,h8(B.object),!0}if(B.steps.length||B.ops)return!1;for(let f of B.textures)f.needsUpdate=!0;return r=null,B.entry.prebuilt.set(B.key,{object:B.object,textureSize:B.textureSize}),!0}let G1=(J)=>J.prebaked?.textureSize===O2().textureSize,_1=(J,B,F)=>{let m=O2().textureSize;if(F)return J.baked?.textureSize===m;return(J.pending.get(B)||J.built.get(B))?.userData.textureSize===m};function j1(J,B,F){let m=F?"far":B;if(J.target=m,J.shown===m&&_1(J,B,F))return;if(F){if(!_1(J,0,!0))if(G1(J))B1(J,null);else{let f=N1(J,0,!0);if(!f)return;B1(J,f)}l(J,"far")}else if(!_1(J,B,!1)){let f=N1(J,B);if(!f)return;if(l1(J,B,f),J.shown===null&&!J.baked)return;if(J.shown===null)l(J,"far")}else if(J.built.has(B))l(J,B);f1(J)}function l1(J,B,F,m=!1){F.userData.textureSize=O2().textureSize,F.name=J.spec.id,F.traverse((f)=>{if(f.isMesh){if(!f.userData.noShadow)f.layers.enable(2);if(f.userData.landmark=J,!f.material.transparent)f.renderOrder=l8}}),J.pending.set(B,F),d8(F,()=>{if(J.pending.get(B)!==F){h8(F);return}J.pending.delete(B);let f=J.built.get(B);if(f&&J.target!==B&&(J.shown===B||J.fade?.from===B||J.fade?.to===B)){h8(F);return}if(f){if(J.fade)e(J);if(J.shown===B&&J.target===B){let x=J.built.get("prev");if(x)G.remove(x),h8(x);J.built.set("prev",f),J.shown="prev"}else G.remove(f),h8(f)}if(J.built.set(B,F),F.visible=!1,G.add(F),m&&J.target!==B){J.ahead=B,z1.add(J);return}if(J.target===B){if(f&&J.shown===B)J.shown=null;l(J,B),f1(J)}H(),M()})}function f1(J){if(J.hidden||J.shown===null||J.clipAfter)return;J.hidden=!0;for(let B of J.spec.replaces)J.region.architecture.replace(B,!0);if(J.spec.clip){let B=J.anchor.ground;J.clipBoxes??=J.spec.clip.boxes.map(([F,m,f,x,o,p])=>[F,m+B,f,x,o+B,p]),J.region.architecture.clip(J.spec.clip.model,J.clipBoxes,!0)}H()}let e1=new Map,S1=0,I1=!1,w=0,P1=250,R1=new h1.Matrix4,T1=0,c1=()=>I1&&performance.now()-w<P1,d1=globalThis.requestIdleCallback?(J)=>requestIdleCallback(J,{timeout:250}):(J)=>setTimeout(J,30);function Z1(J){if(S1=0,r){let F=!c1()&&J?.timeRemaining?Math.min(40,Math.max(8,J.timeRemaining())):8;if(V1(F)){if(R)b(...R)}if(!S1&&(r||e1.size||!x1))S1=d1(Z1);return}let B=null;for(let[F,m]of e1)if(!B||m.priority>B[1].priority)B=[F,m];if(!B){if(c1()){S1=setTimeout(Z1,Math.max(40,P1-(performance.now()-w)));return}if(K1())S1=d1(Z1);return}if(c1()&&!B[0].prebuilt.has(B[1].far?"far":B[1].detail)&&!_1(B[0],B[1].detail,B[1].far)&&!(B[1].far&&G1(B[0]))){S1=setTimeout(Z1,Math.max(40,P1-(performance.now()-w)));return}if(e1.delete(B[0]),j1(B[0],B[1].detail,B[1].far),e1.size||r||!x1)S1=d1(Z1)}let z1=new Set,x1=!1,y1=!1,Q2=new h1.Ray,s=new h1.Vector3;function K1(){if(x1||!R||r)return!1;let J=O2(),B=J.textureSize,F=J.landmarkAhead??0,m=Math.min(J.landmarkDetail,1),f=R[0];Q2.origin.setFromMatrixPosition(f.matrixWorld),f.getWorldDirection(Q2.direction);let x=K.filter((n)=>!(Date.now()<n.failed)&&!n.loading).map((n)=>[Math.sqrt(Q2.distanceSqToPoint(n.box.getCenter(s))),n]),o=x.sort((n,m1)=>n[0]-m1[0]).map((n)=>n[1]),p=x.map(([n,m1])=>[n/Math.max(m1.size,1),m1]).sort((n,m1)=>n[0]-m1[0]).slice(0,F).map((n)=>n[1]);if(z1.size>F){let n=null,m1=-1;for(let i1 of z1){let r1=i1.ahead;if(p.includes(i1)||i1.target===r1||i1.shown===r1||i1.fade?.to===r1||i1.fade?.from===r1)continue;let I2=Q2.distanceSqToPoint(i1.box.getCenter(s));if(I2>m1)m1=I2,n=i1}if(n){let i1=n.built.get(n.ahead);if(i1)G.remove(i1),h8(i1),n.built.delete(n.ahead);n.ahead=void 0,z1.delete(n)}}let W1=o.find((n)=>n.baked?.textureSize!==B&&n.prebaked?.textureSize!==B),Q1=p.find((n)=>!n.built.has(m)&&!n.pending.has(m));y1=!y1;let a=Q1&&(y1||!W1)?Q1:W1;if(a){if(!a.module)return a.loading=!0,a.spec.load().then((n)=>{if(a.module=n.default,a.loading=!1,!S1)S1=d1(Z1)}).catch((n)=>{a.loading=!1,a.failed=Date.now()+30000,console.warn("Landmark module",a.spec.id,n)}),!0;if(a===W1){let n=N1(a,0,!0);if(n)a.prebaked=H1(a,n)}else{let n=N1(a,m);if(n)l1(a,m,n,!0)}return!0}return x1=!0,!1}function A1(J,B,F,m){if(_1(J,B,F)||F&&G1(J)){e1.delete(J),j1(J,B,F);return}if(J.shown===null&&J.hidden&&!J.fade){let f=[...J.built.keys()].filter((o)=>o!=="prev").sort((o,p)=>Math.abs(o-B)-Math.abs(p-B)),x=F&&$1(J)?"far":f.length?f[0]:$1(J)?"far":null;if(x!==null)J.target=x,l(J,x)}if(e1.set(J,{detail:B,far:F,priority:m}),!S1)S1=d1(Z1)}function k1(J){if(J.shown===null)return;J.target=null;let B=t.delete(J);J.fade=null;for(let F of J.built.values())B||=F.visible,F.visible=!1,F.userData.fade?.value.set(0,1);if(J.baked)B=A(J,!1)||B;if(J.shown=null,B)M()}let R=null;function b(J,B,F){if(R=[J,B,F],!R1.equals(J.matrixWorld)||J.zoom!==T1)R1.copy(J.matrixWorld),T1=J.zoom,w=performance.now(),x1=!1;L.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),U.setFromProjectionMatrix(L);let m=O2();for(let f of K){if(!U.intersectsBox(f.box)){e1.delete(f),k1(f);continue}let x=f.size*B.clientHeight/F,o=f.target??f.shown,p=o!==null&&o!=="far",W1=x<=(p?138.5:140),Q1=Math.min(m.landmarkDetail,x>(o===2?515:520)?2:x>(p?138.5:140)?1:0);if(f.module){A1(f,Q1,W1,x);continue}if(f.loading||Date.now()<f.failed)continue;f.loading=!0,f.spec.load().then((a)=>{if(f.module=a.default,f.loading=!1,R)b(...R)}).catch((a)=>{f.loading=!1,f.failed=Date.now()+30000,console.warn("Landmark module",f.spec.id,a)})}if(!S1&&!x1)S1=d1(Z1)}$8(()=>{let J=O2();x1=!1;for(let B of K){for(let[F,m]of B.built)if(F>J.landmarkDetail){if(G.remove(m),h8(m),B.built.delete(F),B.shown===F)B.shown=null}for(let F of B.pending.keys())if(F>J.landmarkDetail)B.pending.delete(F)}if(R)b(...R)});let v=new WeakMap;return{update:b,motion(J){if(I1=J,!J&&!S1&&(e1.size||r||!x1))S1=d1(Z1)},bakes(){let J=0,B=new Set,F=[];for(let m of z1){let f=J;m.built.get(m.ahead)?.traverse((x)=>{if(!x.isMesh)return;if(!B.has(x.geometry)){B.add(x.geometry);for(let p of Object.values(x.geometry.attributes))J+=p.array.byteLength;J+=x.geometry.index?.array.byteLength||0}let o=x.material.uniforms?.map?.value;if(o?.image&&!B.has(o))B.add(o),J+=o.image.width*o.image.height*4}),F.push(m.spec.id+":"+((J-f)/1e6).toFixed(1))}return{done:x1,ahead:z1.size,aheadMB:+(J/1e6).toFixed(1),list:F.join(" "),prebaked:K.filter((m)=>m.prebaked).length,baked:K.filter((m)=>m.baked).length,total:K.length,queued:e1.size,painting:Boolean(r)}},state(){let J=R;if(!J)return[];return K.filter((B)=>U.intersectsBox(B.box)).map((B)=>({id:B.spec.id,shown:B.shown,pixels:Math.round(B.size*J[1].clientHeight/J[2]),queued:e1.has(B),built:[...B.built.keys()],painting:r?.entry===B,hidden:B.hidden,batch:W[B.slot],fade:B.fade&&[B.fade.from,B.fade.to,B.fade.voxels||""].join(">"),levels:B.spec.replaces.map((F)=>B.region.architecture.level?.(F)).join(","),target:B.target,prebaked:Boolean(B.prebaked)}))},top(J){let B=K.find((m)=>m.spec.place===J||m.spec.replaces.includes(J)||m.spec.clip?.model===J),F=B&&[...B.built.values()].find((m)=>m.visible);if(!F)return null;if(!v.has(F))v.set(F,new h1.Box3().setFromObject(F).max.y);return v.get(F)},pick(J){let B=J.intersectObjects(G.children.filter((F)=>F.visible),!0);for(let F of B){let m=F.object.userData.landmark;if(F.object.userData.batch){if(m=K[F.object.geometry.attributes.slot.getX(F.face.a)],!m||W[m.slot])continue}if(!m)continue;let f=m.spec.place||m.spec.replaces[0]||m.spec.clip?.model;if(f)return{id:f,distance:F.distance}}},group:G}}import*as s1 from"three";var n5=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var U0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],E3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],i5=800,y3=l8+0.25,s5=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),_8={...F1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},u3=1.3,r5=Math.log(1.15),D0=`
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
    float cards=treeForce<0.?1.-smoothstep(c,c*${u3},span):treeForce;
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
}`,I0=`
${n2}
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
}`;async function W7($){let Z=await x2("art/3d/"+$,{read:"blob"});return new Response(Z.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function M7($,Z,Y){let M=Z.templates[Y],Q=M.vertexCount,N=M.vertexOffset*16,H=new DataView($),G=new Float32Array(Q*3),U=new Int8Array(Q*3),L=new Uint16Array(Q*2),K=new Uint8Array(Q),V=new Uint8Array(Q),W=new Uint8Array(Q);for(let C=0;C<Q;C++){let T=N+C*16;for(let z=0;z<3;z++)G[3*C+z]=H.getInt16(T+2*z,!0)/64,U[3*C+z]=H.getInt8(T+6+z);K[C]=H.getUint8(T+9),L[2*C]=H.getUint16(T+10,!0),L[2*C+1]=H.getUint16(T+12,!0),V[C]=H.getUint8(T+14),W[C]=H.getUint8(T+15)}let I=new s1.BufferGeometry;return I.setAttribute("position",new s1.BufferAttribute(G,3)),I.setAttribute("normal",new s1.BufferAttribute(U,3,!0)),I.setAttribute("uv",new s1.BufferAttribute(L,2,!0)),I.setAttribute("kind",new s1.BufferAttribute(K,1)),I.setAttribute("drop",new s1.BufferAttribute(V,1)),I.setAttribute("ao",new s1.BufferAttribute(W,1)),I.setIndex(new s1.BufferAttribute(new Uint16Array($,Z.vertexBytes+M.indexOffset*2,M.indexCount),1)),I}function G7($){let Z=$.attributes.kind.array,Y=$.attributes.position.array,M=$.index.array,D=[],Q=[];for(let W=0;W<Z.length;W++)if(Z[W]===2)Q.push(W);for(let W=0;W<M.length;W+=3)if(Z[M[W]]===4)D.push(M[W],M[W+1],M[W+2]);if(Q.length<8)return null;let N=0,H=0,G=Q[0],U=Q[0];for(let W of Q){if(N+=Y[W*3],H+=Y[W*3+2],Y[W*3+1]>Y[G*3+1])G=W;if(Y[W*3+1]<Y[U*3+1])U=W}N/=Q.length,H/=Q.length;let L=[,,,,,,].fill(-1),K=[,,,,,,].fill(-1);for(let W of Q){if(W===G||W===U)continue;let I=Y[W*3]-N,C=Y[W*3+2]-H,T=I*I+C*C,z=Math.floor((Math.atan2(C,I)/Math.PI+1)*3)%6;if(T>K[z])K[z]=T,L[z]=W}let V=L.filter((W)=>W>=0);if(V.length<3)return null;for(let W=0;W<V.length;W++){let I=V[W],C=V[(W+1)%V.length];D.push(G,I,C,U,C,I)}return D}function U7($,Z,Y){let Q=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],N=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],H=[150,170,230,230,170,150],G=[0.5,0.75,0.5,0.6666666666666666],U=[],L=[],K=[],V=[],W=[],I=[],C=[],T=[];for(let E of $){let S=0,j=Math.abs(Math.sin(E[0][0]*12.9898+E[0][1]*78.233)*43758.5453)%1;for(let k=0;k<E.length;k++){let[O,t]=E[k],[y,$1]=E[Math.max(0,k-1)],[e,u]=E[Math.min(E.length-1,k+1)],l=e-y,Y1=u-$1,P=Math.hypot(l,Y1)||1;if(l/=P,Y1/=P,k)S+=Math.hypot(O-y,t-$1);let H1=Y1,B1=-l,h=Z(O,t),r=G[0]+(G[1]-G[0])*Math.abs(S/4%2-1),N1=U.length/3;if(Q.forEach(([V1,G1],_1)=>{U.push(O+H1*V1,h+G1,t+B1*V1),L.push(Math.round(H1*N[_1][0]*127),Math.round(N[_1][1]*127),Math.round(B1*N[_1][0]*127)),K.push(Math.round(r*65535),Math.round((G[2]+(G[3]-G[2])*_1/5)*65535)),V.push(2),W.push(0),I.push(H[_1]),C.push(6,j,1)}),k)for(let V1=0;V1<5;V1++){let G1=N1-6+V1,_1=N1+V1;T.push(G1,_1,G1+1,G1+1,_1,_1+1)}}}let z=new s1.BufferGeometry;z.setAttribute("position",new s1.BufferAttribute(new Float32Array(U),3)),z.setAttribute("normal",new s1.BufferAttribute(new Int8Array(L),3,!0)),z.setAttribute("uv",new s1.BufferAttribute(new Uint16Array(K),2,!0)),z.setAttribute("kind",new s1.BufferAttribute(new Uint8Array(V),1)),z.setAttribute("drop",new s1.BufferAttribute(new Uint8Array(W),1)),z.setAttribute("ao",new s1.BufferAttribute(new Uint8Array(I),1)),z.setAttribute("treeInfo",new s1.BufferAttribute(new Float32Array(C),3)),z.setIndex(new s1.BufferAttribute(new Uint32Array(T),1)),z.computeBoundingSphere();let A=new s1.Mesh(z,Y);return A.renderOrder=y3,A.layers.enable(3),A}function A0($,Z,Y,M,D,Q,N=new Set,H=[]){let G=new s1.Group;$.add(G);let U=new Set(n5.map(([s,K1])=>s+","+K1)),L=(s)=>c5.some(([K1,A1,k1])=>(s[1]-K1)**2+(s[2]-A1)**2<k1*k1),K=[],V=[];Z.forEach((s,K1)=>{if(!U.has(s[1]+","+s[2])&&!L(s)&&!N.has(s))K.push(s),V.push(Number(D[K1])||0)});let W=new Uint8Array(K.length),I=new Uint8Array(K.length),C=new s1.ShaderMaterial({uniforms:_8,vertexShader:D0,fragmentShader:I0,side:s1.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:s1.EqualDepth,depthWrite:!1}),T=new s1.ShaderMaterial({uniforms:_8,vertexShader:D0,fragmentShader:I0,side:s1.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),z=new s1.ShaderMaterial({uniforms:_8,vertexShader:D0,fragmentShader:I0,side:s1.DoubleSide}),A=new s1.Object3D,E=new Map,S=new Map,j=!1,k,O=E3[O2().treeDetail]||E3[2],t=[],y=!1,$1=null,e=0,u=null,l=!1,Y1=()=>!O2().treeDetail;_8.treeClumps.value=Y1()?0:1;let P=new Set,H1=0,B1=0,h=0,r=0,N1=new Map,V1=new Float32Array(K.length),G1=(s)=>Math.abs(Math.round(s[1]*7+s[2]*13))%2,_1=(s)=>Math.abs(Math.sin(s[1]*12.9898+s[2]*78.233)*43758.5453)%1,j1=(s)=>{let[,K1,A1,k1]=s;return A.position.set(K1,M(K1,A1),A1),A.rotation.set(0,Math.abs(K1*19+A1*37)%6.28,0),A.scale.setScalar(k1),A.updateMatrix(),A.matrix};function l1(s){let K1=V[s];return K1===1?5:K1===2?7:K1===3?4:K1===4?2:K1===5?9:0}let f1=C8.then(()=>Promise.all([W7("trees-species.bin.gz"),x2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((s)=>s.ok?s.json():null).catch(()=>null),R8(()=>e2("art/3d/tree-atlas.webp")),c8()])).then(([s,K1,A1,k1])=>{k1.flipY=!1,k1.anisotropy=4,k1.generateMipmaps=!0,k1.minFilter=s1.LinearMipmapLinearFilter,_8.treeAtlas.value=k1,_8.treeBark.value=K1.barkCells.map((x)=>new s1.Vector4(...x));let R=new Map;Z.forEach((x,o)=>R.set(x,o)),K.forEach((x,o)=>{let p=A1?.species?.[R.get(x)];W[o]=p===void 0?l1(o):parseInt(p,36),I[o]=A1?.paint?.[R.get(x)]==="1"?16:0;let W1=A1?.scale?.[R.get(x)];if(W1)K[o]=[x[0],x[1],x[2],W1]});let b=K.map((x)=>x[3]).sort((x,o)=>x-o),v=b[b.length>>1]||1;K.forEach((x,o)=>{let p=Math.abs(Math.sin(x[1]*39.3468+x[2]*11.135)*24634.6345)%1;V1[o]=Math.min(1.1,Math.max(0.93,Math.sqrt(x[3]/v)))*(0.97+0.15*p)});let J=new Map,B=(x)=>{if(!J.has(x))J.set(x,M7(s,K1,x));return J.get(x)},F=(x,o)=>{let p=0,W1=0,Q1=0,a=x.map((l2)=>{let f2=B(U0[W[l2]]+(o?"-farlow-":"-far-")+G1(K[l2]));return p+=f2.attributes.position.count,W1+=f2.index.count,f2.userData.coarse??=G7(f2)||Array.from(f2.index.array),Q1+=f2.userData.coarse.length,f2}),n=new Float32Array(p*3),m1=new Int8Array(p*3),i1=new Uint16Array(p*2),r1=new Uint8Array(p),I2=new Uint8Array(p),O1=new Uint8Array(p),L1=new Float32Array(p*3),W2=new Uint32Array(W1),E2=new Uint32Array(Q1),j2=new Map,R2=0,G8=0,Y2=0;x.forEach((l2,f2)=>{let w2=a[f2],H8=w2.attributes.position.count,K2=j1(K[l2]).elements,h2=w2.attributes.position.array,c2=w2.attributes.normal.array,g8=W[l2],x8=_1(K[l2]);for(let p2=0,X2=3*R2;p2<H8;p2++,X2+=3){let U8=h2[3*p2],d2=h2[3*p2+1],T8=h2[3*p2+2];n[X2]=K2[0]*U8+K2[4]*d2+K2[8]*T8+K2[12],n[X2+1]=K2[1]*U8+K2[5]*d2+K2[9]*T8+K2[13],n[X2+2]=K2[2]*U8+K2[6]*d2+K2[10]*T8+K2[14];let P8=c2[3*p2],N8=c2[3*p2+1],s2=c2[3*p2+2],L8=K2[0]*P8+K2[4]*N8+K2[8]*s2,S8=K2[1]*P8+K2[5]*N8+K2[9]*s2,X1=K2[2]*P8+K2[6]*N8+K2[10]*s2,M1=127/(Math.hypot(L8,S8,X1)||1);m1[X2]=Math.round(L8*M1),m1[X2+1]=Math.round(S8*M1),m1[X2+2]=Math.round(X1*M1),L1[X2]=g8,L1[X2+1]=x8,L1[X2+2]=1}i1.set(w2.attributes.uv.array,R2*2),r1.set(w2.attributes.kind.array,R2),I2.set(w2.attributes.drop.array,R2),O1.set(w2.attributes.ao.array,R2);for(let p2=0;p2<w2.index.count;p2++)W2[G8+p2]=w2.index.array[p2]+R2;for(let p2 of w2.userData.coarse)E2[Y2++]=p2+R2;j2.set(l2,{start:R2,count:H8,template:w2}),R2+=H8,G8+=w2.index.count});let v2=new s1.BufferGeometry;v2.setAttribute("position",new s1.BufferAttribute(n,3)),v2.setAttribute("normal",new s1.BufferAttribute(m1,3,!0)),v2.setAttribute("uv",new s1.BufferAttribute(i1,2,!0)),v2.setAttribute("kind",new s1.BufferAttribute(r1,1)),v2.setAttribute("drop",new s1.BufferAttribute(I2,1)),v2.setAttribute("ao",new s1.BufferAttribute(O1,1)),v2.setAttribute("treeInfo",new s1.BufferAttribute(L1,3)),v2.setIndex(new s1.BufferAttribute(W2,1));let k2=new s1.Mesh(v2,z);k2.renderOrder=y3,k2.layers.enable(3),k2.userData.full=v2.index,k2.userData.coarse=new s1.BufferAttribute(E2,1),v2.computeBoundingSphere();for(let l2 of j2.values())l2.mesh=k2;return{mesh:k2,refs:j2}},m=()=>{let x=new Map;return K.forEach((o,p)=>{let W1=[Math.floor(o[1]/i5),Math.floor(o[2]/i5)].join("/");if(!x.has(W1))x.set(W1,[]);x.get(W1).push(p)}),[...x.values()]},f=(x,o)=>{for(let p of t)G.remove(p),p.geometry.dispose();t=[],E.clear(),y=o,$1=null;for(let{mesh:p,refs:W1}of x){if(l)p.geometry.setIndex(p.userData.coarse);G.add(p),t.push(p);for(let[Q1,a]of W1)E.set(Q1,a)}for(let p of I1)e1(p,!1);for(let p of P)if(N1.has(p))c1(p,N1.get(p));else e1(p,!1)};if(u=(x,o=!1)=>{let p=++e,W1=m();if(!o){f(W1.map((n)=>F(n,x)),x);return}let Q1=[];$1=x;let a=()=>{if(p!==e){for(let n of Q1)n.mesh.geometry.dispose();return}if(Q1.push(F(W1[Q1.length],x)),Q1.length<W1.length){s5(a);return}f(Q1,x),Y()};s5(a)},u(Y1()),H.length)G.add(U7(H,M,z));for(let x of U0)for(let o of[0,1]){let p=x+"-near-"+o,W1=B(p).clone();W1.setAttribute("treeInfo",new s1.InstancedBufferAttribute(new Float32Array(Math.max(3*E3[2].count,O.count)*3),3));let Q1=new s1.InstancedMesh(W1,C,Math.max(3*E3[2].count,O.count));Q1.renderOrder=y3,Q1.layers.enable(3),Q1.count=0,Q1.frustumCulled=!1;let a=new s1.InstancedMesh(W1,T,Q1.instanceMatrix.count);a.instanceMatrix=Q1.instanceMatrix,a.renderOrder=y3-0.01,a.layers.enable(3),a.count=0,a.visible=!1,a.frustumCulled=!1,Q1.userData.pre=a,G.add(a,Q1),S.set(p,Q1)}if(j=!0,Y(),Q?.(),S1)P1(S1);if(k)d1(...k)}).catch((s)=>console.warn("Trees",s));function e1(s,K1){let{mesh:A1,start:k1,count:R}=E.get(s),b=A1.geometry.attributes.kind,v=E.get(s).kinds??=b.array.slice(k1,k1+R);if(K1)b.array.set(v,k1);else b.array.fill(9,k1,k1+R);b.addUpdateRange(k1,R),b.needsUpdate=!0}let S1=null,I1=new Set,w=(s)=>{let K1=s[1]-S1.x,A1=s[2]-S1.z,k1=K1*S1.dx+A1*S1.dz;return k1>-(S1.back??S1.r)&&k1<S1.length&&Math.abs(K1*S1.dz-A1*S1.dx)<S1.r+3.4*s[3]};function P1(s){if(S1=s,!j)return;for(let K1 of I1)if(!P.has(K1))e1(K1,!0);if(I1=new Set,S1)K.forEach((K1,A1)=>{if(w(K1)){if(I1.add(A1),!P.has(A1))e1(A1,!1)}});if(H1=0,k)d1(...k);Y()}let R1=(s)=>Math.max(1,Math.round(O.span*V1[s])),T1=1.24;function c1(s,K1){let{mesh:A1,start:k1,count:R}=E.get(s),b=A1.geometry.attributes.treeInfo,v=K1?-K1:1;for(let J=k1;J<k1+R;J++)b.array[3*J+2]=v;b.addUpdateRange(3*k1,3*R),b.needsUpdate=!0}function d1(s,K1,A1=k?.[2]){if(k=[s.clone(),K1,A1],!j)return;let{flat:k1,radius:R}=O,b=A1?Math.sin(A1.azimuth):0,v=A1?Math.cos(A1.azimuth):0,J=A1?Math.sin(A1.pitch):1,B=A1?Math.cos(A1.pitch):0,F=A1&&!k1?(O1)=>{let L1=O1[1]-s.x,W2=O1[2]-s.z;return Math.hypot(L1*v-W2*b,(L1*b+W2*v)*J-5.5*O1[3]*B)}:(O1)=>Math.hypot(O1[1]-s.x,O1[2]-s.z),m=12+0.2*K1,f=K1*(A1?.aspect||1)/2,x=K1/2,o=A1&&!k1?(O1)=>{let L1=O1[1]-s.x,W2=O1[2]-s.z;return Math.max(0,Math.abs(L1*v-W2*b)-f,Math.abs((L1*b+W2*v)*J-5.5*O1[3]*B)-x)}:()=>0,p=O.span*T1*u3,W1=k1?()=>K1<=O.span:(O1)=>K1<p*(P.has(O1)?1.5:1.25),Q1=A1?.aspect||1,a=A1&&!k1?(O1)=>{let L1=O1[1]-s.x,W2=O1[2]-s.z;return Math.max(Math.abs(L1*v-W2*b)/Q1,Math.abs((L1*b+W2*v)*J-5.5*O1[3]*B))}:F,n=K.map((O1,L1)=>[k1?F(O1):a(O1),L1,o(O1)]).filter(([O1,L1,W2])=>!I1.has(L1)&&W1(L1)&&(!k1||O1<R)&&W2<(P.has(L1)?2*m:m)).sort((O1,L1)=>P.has(L1[1])-P.has(O1[1])||O1[0]-L1[0]),m1=n.filter((O1)=>O1[2]===0);h=m1.length,n.length=Math.min(n.length,3*O.count);let i1=(O1)=>(O1[1]-s.x)*b+(O1[2]-s.z)*v;n.sort(A1&&!k1?(O1,L1)=>i1(K[L1[1]])-i1(K[O1[1]]):(O1,L1)=>O1[0]-L1[0]);let r1=new Set(n.map(([,O1])=>O1));if(!k1){let O1=Math.exp(Math.round(Math.log(K1)/r5)*r5),L1=_8.treeShadowSpan.value;if(O1!==L1){let W2=(E2)=>[...N1.values()].some((j2)=>E2>j2&&E2<j2*u3);if(_8.treeShadowSpan.value=O1,W2(L1)||W2(O1))B1++,Y()}}if(Math.abs(K1-H1)<H1*0.12&&r1.size===P.size&&[...r1].every((O1)=>P.has(O1)))return;for(let O1 of P)if(!r1.has(O1)){if(N1.has(O1))c1(O1,0),N1.delete(O1);e1(O1,!I1.has(O1))}for(let O1 of S.values())O1.count=0,O1.visible=!1;let I2=new Set;for(let[O1,L1]of n){let W2=K[L1],E2=S.get(U0[W[L1]]+"-near-"+G1(W2)),j2=E2.geometry.attributes.treeInfo;if(E2.count>=E2.instanceMatrix.count)continue;let R2=O.detail;if(k1){if(!P.has(L1))e1(L1,!1)}else{let G8=R1(L1),Y2=P.has(L1)?N1.get(L1):void 0,v2=Math.max(1,Math.floor(K1/u3)),k2=Y2??G8;if(Y2===void 0&&v2<G8&&H1>0)k2=v2,Z1.add(L1);if(N1.get(L1)!==k2)c1(L1,k2),N1.set(L1,k2);R2+=2+k2,z1.set(L1,[E2,E2.count])}E2.visible=!0,I2.add(L1),j2.setXYZ(E2.count,W[L1]+I[L1],_1(W2),R2),j2.needsUpdate=!0,E2.setMatrixAt(E2.count++,j1(W2)),E2.instanceMatrix.needsUpdate=!0}for(let O1 of P)if(!I2.has(O1)&&r1.has(O1)){if(N1.has(O1))c1(O1,0),N1.delete(O1);e1(O1,!0)}for(let O1 of S.values())O1.userData.pre.count=O1.count,O1.userData.pre.visible=O1.visible;if(r=m1.filter((O1)=>!I2.has(O1[1])).length,P=I2,H1=K1,B1++,Y(),Z1.size&&!y1)y1=setTimeout(Q2,x1)}let Z1=new Set,z1=new Map,x1=60,y1=0;function Q2(){y1=0;let s=k?.[1];for(let K1 of Z1){let A1=z1.get(K1);if(!P.has(K1)||!A1||!s){Z1.delete(K1);continue}let k1=R1(K1),R=N1.get(K1)??k1,b=R>=s?k1:Math.min(k1,Math.max(R+1,Math.round(R*1.04)));if(b>=k1)b=k1,Z1.delete(K1);c1(K1,b),N1.set(K1,b);let[v,J]=A1,B=v.geometry.attributes.treeInfo;B.setZ(J,O.detail+2+b),B.needsUpdate=!0}if(Z1.size)y1=setTimeout(Q2,x1);else B1++;Y()}if($8((s,K1)=>{O=E3[K1.treeDetail]||E3[2],H1=0,_8.treeClumps.value=K1.treeDetail>0?1:0;let A1=!K1.treeDetail;if(u){if(A1===y)e++,$1=null;else if(A1!==$1)u(A1,!0)}if(k)d1(...k)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:_8,stats:()=>({kept:K.length,shown:P.size,wanted:h,hullIn:r,rising:Z1.size,fading:N1.size,shadowSpan:_8.treeShadowSpan.value,c:[...N1.values()].sort((s,K1)=>s-K1)})};return{group:G,update:d1,get version(){return B1},loaded:f1.then(()=>{},()=>{}),coarse(s){if(s===l)return;l=s;for(let K1 of t)K1.geometry.setIndex(s?K1.userData.coarse:K1.userData.full)},cut(s){if(s!==S1&&(s||S1))P1(s)},season(s,K1){if(K1!==void 0)_8.treeDay.value=K1},renderShadow(s,K1,A1){if(!j)return;let k1=A1.layers.mask,R=K1.background,b=s.autoClear;_8.treeDepth.value=1,A1.layers.set(3),K1.background=null,s.autoClear=!1,s.render(K1,A1),_8.treeDepth.value=0,A1.layers.mask=k1,K1.background=R,s.autoClear=b}}}var a5=()=>i2.tier!=="low",D7="2",h3=new Map;function I7($,Z){if(!h3.has($))h3.set($,x2($+"facade-layout.json"+t5(Z),{tries:3}).catch((Y)=>{throw h3.delete($),Y}));return h3.get($)}var t5=($)=>($?$+"&":"?")+"atlas="+D7;async function E0($,Z,Y,M){let D=["colour"+Y,"mask"+Y,...$.includes("tsinghua")?[]:["sky"]],[Q,...N]=await Promise.all([I7($,Z),...D.map((H)=>R8(()=>e2($+"facade-"+H+".webp"+t5(Z),{priority:M}),{tries:3}))]);for(let H of N)H.anisotropy=4;return{textures:N,layout:Q}}var e5="orbit-worker.js?v=overview11";async function _0($,Z){let Y=globalThis.campusWorkers?.pop()||null;if(!Y&&typeof Worker==="function")Y=new Worker(e5),Y.onerror=(K)=>{K.preventDefault?.(),Y.failed=!0};let M=await Z,D=M.geometryRevision?"?v="+encodeURIComponent(M.geometryRevision):"",Q=$+"campus.bin.gz"+D,N=()=>x2(Q,{read:"blob",options:{cache:"reload"},tries:3}),H=W3($+"campus-first.bin.gz"),G=x2(H||Q,{read:"blob",fetcher:X8}).then((K)=>({blob:K}),(K)=>({error:K}));return{catalog:M,geometry:G,appearance:()=>E0($,D,"-preview").then((K)=>({atlas:K,full:!1}),()=>E0($,D,"").then((K)=>({atlas:K,full:!0}))).catch((K)=>{return console.warn("Building appearance",$,K),null}),revision:D,reload:N,full:H?()=>x2(Q,{read:"blob",tries:3}):null,worker:Y}}function A7($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function P0($,Z,Y,M,D,Q,N,H,G=()=>""){let{catalog:U,revision:L}=Z,K=U.models,V=z5($,U,N,Q,Y),W=new Uint8Array(K.length),I=new D1.DataTexture(W,K.length,1,D1.RedFormat,D1.UnsignedByteType);I.needsUpdate=!0;let C=new D1.TextureLoader,T=()=>i2.tier==="low"?1:4,z=C.load("art/3d/materials-preview.webp",Y);z.anisotropy=T();let A=new D1.DataTexture(Uint8Array.from(K.flatMap((_)=>[J0[_.id]||0,Math.round(255*A7(G(_.id)))])),K.length,1,D1.RGFormat);A.needsUpdate=!0;let E=(_)=>K.flatMap((g)=>g[_]?[...g[_].map((c)=>Math.min(255,Math.round(c*128))),255]:[0,0,0,0]),S=K.flatMap((_)=>_.roofSw!==void 0?[_.roofSw,0,0,255]:[0,0,0,0]),j=new D1.DataTexture(Uint8Array.from([...E("tone"),...E("roofTone"),...S]),K.length,3,D1.RGBAFormat);j.needsUpdate=!0;let k=!1,O=!1,t=K.some((_)=>J0[_.id]),y={...Q,...I5,...x5(K,N),finishes:{value:A},tones:{value:j},masonry:{value:z},masonryReady:{value:0},palette:{value:z},paletteNormal:{value:z},paletteDetail:{value:0},visibility:{value:I},count:{value:K.length},clipLo:{value:Array.from({length:8},()=>new D1.Vector3)},clipHi:{value:Array.from({length:8},()=>new D1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},$1=new Float32Array(K.length*8),e=new Set(r8.flatMap((_)=>_.replaces||[]));for(let[_,g]of K.entries())$1.set(g.bounds.slice(0,3),_*8),$1[_*8+3]=e.has(g.id)?1:0,$1.set(g.bounds.slice(3).map((c,i)=>Math.max(0.01,c-g.bounds[i])),_*8+4);let u=new D1.DataTexture($1,2,K.length,D1.RGBAFormat,D1.FloatType);u.needsUpdate=!0,Object.assign(y,{boxTexture:{value:u},facadeCrisp:{value:a5()},faceColour:{value:z},faceMask:{value:z},faceSky:{value:z},faceColourPrev:{value:z},faceMaskPrev:{value:z},faceSwap:{value:1},faceSkyWeight:{value:new D1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:z},faceGutter:{value:2},faceAtlas:{value:new D1.Vector2(1,1)}});let l=new Map;$8(()=>{y.facadeCrisp.value=a5(),l.clear(),z.anisotropy=T(),z.needsUpdate=!0,Y()});function Y1(_,g,c){if(Date.now()<(l.get(_)||0))return;l.set(_,1/0),e2(g,{priority:"low",flipY:!0}).then((i)=>{if(a){i.dispose();return}i.anisotropy=T(),c(i),Y()},()=>l.set(_,Date.now()+30000))}let P=!1,H1=0;function B1(_){if(_.value>0)return;let g=performance.now();_.value=0.001;let c=(i)=>{if(a)return;let q1=Math.min(1,Math.max(0,(i-g)/450));if(_.value=Math.max(0.001,1-(1-q1)*(1-q1)*(1-q1)),Y(),q1<1)requestAnimationFrame(c)};requestAnimationFrame(c)}function h({textures:[_,g,c],layout:i}){if(y.faceReady.value){if(y.faceColourPrev.value!==z)y.faceColourPrev.value.dispose(),y.faceMaskPrev.value.dispose();if(y.faceColourPrev.value=y.faceColour.value,y.faceMaskPrev.value=y.faceMask.value,y.faceSky.value!==z)y.faceSky.value.dispose();let q1=performance.now(),C1=[y.faceColour.value,y.faceMask.value];y.faceSwap.value=0;let v1=(B2)=>{if(a)return;let p1=Math.min(1,Math.max(0,(B2-q1)/450));if(y.faceSwap.value=1-(1-p1)*(1-p1)*(1-p1),Y(),p1<1)return requestAnimationFrame(v1);if(y.faceColourPrev.value===C1[0]){for(let a1 of C1)a1.dispose();y.faceColourPrev.value=y.faceMaskPrev.value=z}};requestAnimationFrame(v1)}if(y.faceRects.value===z){let q1=new Map(i.ids.map((B2,p1)=>[B2,p1])),C1=new Float32Array(K.length*20);for(let[B2,p1]of K.entries()){let a1=q1.get(p1.id);if(a1!==void 0)C1.set(i.rects.slice(a1*20,a1*20+20),B2*20)}let v1=new D1.DataTexture(C1,5,K.length,D1.RGBAFormat,D1.FloatType);v1.needsUpdate=!0,y.faceRects.value=v1,y.faceAtlas.value.set(...i.size),y.faceGutter.value=i.gutter}y.faceColour.value=_,y.faceMask.value=g,y.faceSky.value=c||z,B1(y.faceReady)}function r(_,g=!1){let c=_?N.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(g)c.SOLID=1;return new D1.ShaderMaterial({side:D1.DoubleSide,uniforms:y,defines:c,vertexShader:`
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
        ${v5}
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
        ${n2}
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;varying float roofSw,landmarked;
        uniform float facadeCrisp;
        #else
        varying vec4 vRoof;
        #endif
        ${A5}
        #ifdef FACADES
        ${b5}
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
        }`})}let N1=r(!0),V1=r(!1),G1=r(!0,!0),_1=r(!1,!0);N0(V1),N0(_1);let j1=!1,l1=!1,f1=null;function e1(){if(l1||a)return;l1=!0;let _=new D1.BufferGeometry;_.setAttribute("position",new D1.Float32BufferAttribute(new Float32Array(9),3)),_.setAttribute("tint",new D1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),_.setAttribute("owner",new D1.Float32BufferAttribute(new Float32Array(3),1)),_.setAttribute("roofNormal",new D1.Int8BufferAttribute(new Int8Array(12),4,!0));let g=new D1.Group;g.add(new D1.Mesh(_,_1),new D1.Mesh(_,G1));for(let c of g.children)c.frustumCulled=!1;d8(g,()=>{if(_.dispose(),a)return;j1=!0,I1(),Y()})}let S1=()=>new Set(r1.map((_)=>_.owner));function I1(){if(!j1)return;let _=S1(),g=new Set;for(let C1 of K2.keys())g.add(C1);let c=(C1,v1)=>{let B2=!g.has(C1)&&W[C1]===255,p1=B2&&!_.has(C1)?_1:B2?R1(C1,v1):V1;if(!Array.isArray(p1)&&v1.geometry.groups.length)v1.geometry.clearGroups(),v1.geometry.userData.splitKey=null;if(v1.material!==p1){v1.material=p1;let a1=Array.isArray(p1)?V1:p1;for(let A2 of v1.children)if(A2.material===V1||A2.material===_1)A2.material=a1}};for(let[C1,v1]of y1)c(C1,v1);let i=X2?.requested();if(i!=null&&X2.showing(i))for(let C1 of X2.meshes())c(i,C1);let q1=(C1)=>g.has(C1)||_.has(C1);if(f1)for(let[C1,v1]of x1.entries())P1(v1,f1[C1],q1);if(L1)P1(L1,null,q1,g.size+_.size)}let w=[G1,N1];function P1(_,g,c,i){let q1=_.geometry,C1=G1,v1=null,B2=g?g.some(c):i>0;if(B2&&!R2.size)C1=N1;else if(B2){C1=w,v1=[];let p1=(a1,A2)=>{let H2=R2.get(a1);if(!H2||!H2[1])return;let n1=v1.at(-1);if(n1&&n1[2]===A2&&n1[0]+n1[1]===H2[0])n1[1]+=H2[1];else v1.push([H2[0],H2[1],A2])};if(g)for(let a1 of g)p1(a1,c(a1)?1:0);else for(let a1 of R2.keys())p1(a1,c(a1)?1:0)}if(!v1&&!q1.groups.length){_.material=C1;return}if(q1.clearGroups(),v1)for(let[p1,a1,A2]of v1)q1.addGroup(p1,a1,A2);_.material=C1}function R1(_,g){let c=r1.slice(0,8).filter((v1)=>v1.owner===_).map((v1)=>v1.box),i=c.map((v1)=>v1.join(",")).join(";"),q1=g.geometry,C1=g.userData.split;if(C1?.key!==i){let v1=q1.getAttribute("position").array,B2=q1.index?.array,p1=B2?B2.length:q1.getAttribute("position").count,A2=[],H2=-1,n1=0,D8=(P2)=>{if(H2>=0&&H2<2&&P2>n1)A2.push([n1,P2-n1,H2])};for(let P2=0;P2<p1/3;P2++){let y2=B2?B2[P2*3]*3:P2*9,J8=B2?B2[P2*3+1]*3:P2*9+3,Y3=B2?B2[P2*3+2]*3:P2*9+6,Q3=!0,B3=!1;for(let F2 of c){let v8=!1,j8=!0;for(let N2=0;N2<3;N2++){let b8=v1[y2+N2],n8=v1[J8+N2],$3=v1[Y3+N2];if(b8<F2[N2]-0.01&&n8<F2[N2]-0.01&&$3<F2[N2]-0.01||b8>F2[N2+3]+0.01&&n8>F2[N2+3]+0.01&&$3>F2[N2+3]+0.01)v8=!0;if(!(Math.min(b8,n8,$3)>F2[N2]+0.01&&Math.max(b8,n8,$3)<F2[N2+3]-0.01))j8=!1}if(j8){B3=!0;break}if(!v8)Q3=!1}let u1=B3?H2===1?1:2:Q3?0:1;if(u1!==H2)D8(P2*3),H2=u1,n1=P2*3}D8(p1);let I8=[];for(let P2 of A2){let y2=P2[2]===0&&P2[1]<3000?[P2[0],P2[1],1]:P2,J8=I8.at(-1);if(J8&&J8[2]===y2[2]&&y2[0]-J8[0]-J8[1]<=(y2[2]===1?3000:0))J8[1]=y2[0]+y2[1]-J8[0];else I8.push([...y2])}C1=g.userData.split={key:i,groups:I8,materials:C1?.materials||[_1,V1]}}if(q1.userData.splitKey!==i||!q1.groups.length){q1.clearGroups();for(let[v1,B2,p1]of C1.groups)q1.addGroup(v1,B2,p1);q1.userData.splitKey=i}return C1.materials}let T1=new D1.BufferGeometry;T1.setAttribute("position",new D1.Float32BufferAttribute(new Float32Array(9),3)),T1.setAttribute("tint",new D1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),T1.setAttribute("owner",new D1.Float32BufferAttribute(new Float32Array(3),1));let c1=new D1.Mesh(T1,N1);c1.frustumCulled=!1,$.add(c1);let d1,Z1=null,z1=0,x1=[],y1=new Map,Q2=new Map,s=new D1.Vector3,K1=new D1.Matrix4,A1=new D1.Frustum,k1=new D1.Frustum,R=new D1.Frustum,b=new D1.Matrix4,v=new D1.Vector3,J=new D1.Vector2,B=K.map((_)=>new D1.Box3(new D1.Vector3(..._.bounds.slice(0,3)),new D1.Vector3(..._.bounds.slice(3)))),F=B.map((_)=>_.getSize(new D1.Vector3).length()),m=new Map,f=3,x=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),o=new Set,p=[],W1=[],Q1=new Set,a=!1,n=!1,m1=new Float64Array(K.length),i1=new Set,r1=[],I2=new Set;for(let _=0;_<K.length;_++){let g=K[_],c=Math.floor(g.origin[0]/180)+","+Math.floor(g.origin[2]/180);if(!Q2.has(c))Q2.set(c,[]);Q2.get(c).push({index:_,origin:g.origin,count:g.count,offset:g.offset,retint:g.retint,bounds:g.bounds})}function O1(_,g){let c=new D1.BufferGeometry;if(c.setAttribute("position",new D1.BufferAttribute(_.position,3)),c.setAttribute("tint",new D1.BufferAttribute(_.tint,4,!0)),c.setAttribute("owner",new D1.BufferAttribute(_.owner,1)),_.roof)c.setAttribute("roofNormal",new D1.BufferAttribute(_.roof,4,!0));if(_.index)c.setIndex(new D1.BufferAttribute(_.index,1));if(_.box&&_.box[0]<=_.box[3]){let q1=_.box;c.boundingBox=new D1.Box3(new D1.Vector3(q1[0],q1[1],q1[2]),new D1.Vector3(q1[3],q1[4],q1[5])),c.boundingSphere=c.boundingBox.getBoundingSphere(new D1.Sphere)}else y5(c,_.position);let i=new D1.Mesh(c,g);if(i.renderOrder=l8,g===N1)i.layers.enable(2),$.add(i);else d8(i,()=>{if(!i.userData.gone)$.add(i),Y()});return i}let L1=null,W2=!1;function E2(_,g,c){let i=new D1.BufferGeometry;i.setAttribute("position",new D1.BufferAttribute(_.position,3)),i.setAttribute("tint",new D1.BufferAttribute(_.tint,4,!0)),i.setAttribute("owner",new D1.BufferAttribute(_.owner,1));let q1=_.position;for(let[v1,[B2,p1]]of g.entries()){let a1=new D1.BufferGeometry;for(let n1 of["position","tint","owner"])a1.setAttribute(n1,i.getAttribute(n1));a1.setDrawRange(B2,p1);let A2=a1.boundingBox=new D1.Box3;if(c&&p1)A2.min.fromArray(c,v1*6),A2.max.fromArray(c,v1*6+3);else for(let n1=B2;n1<B2+p1;n1++)A2.expandByPoint(s.set(q1[n1*3],q1[n1*3+1],q1[n1*3+2]));a1.boundingSphere=A2.getBoundingSphere(new D1.Sphere);let H2=new D1.Mesh(a1,N1);H2.renderOrder=l8,H2.layers.enable(2),$.add(H2),x1.push(H2)}let C1=[...Q2.values()];if(C1.length===g.length)f1=C1.map((v1)=>v1.map((B2)=>B2.index));if(c){i.boundingBox=new D1.Box3;for(let v1 of x1)i.boundingBox.union(v1.geometry.boundingBox);i.boundingSphere=i.boundingBox.getBoundingSphere(new D1.Sphere)}else i.computeBoundingBox(),i.computeBoundingSphere();L1=new D1.Mesh(i,N1),L1.renderOrder=l8,L1.visible=!1,$.add(L1);for(let v1 of i1)v2(v1,!0);for(let v1 of new Set(r1.map((B2)=>B2.owner)))l2(v1)}let j2=new Map,R2=new Map;function G8(_=(g)=>K[g].count){R2.clear();let g=0;for(let c of Q2.values())for(let i of c){let q1=_(i.index);R2.set(i.index,[g,q1*3]),g+=q1*3}}G8();function Y2(_,g){let[c,i]=R2.get(g);_.addUpdateRange(c*3,i*3),_.needsUpdate=!0}function v2(_,g){if(!L1)return;let c=L1.geometry.getAttribute("position"),i=c.array,[q1,C1]=R2.get(_);if(g&&!j2.has(_)){if(!C1)return;j2.set(_,i.slice(q1*3,(q1+C1)*3));for(let v1=q1+1;v1<q1+C1;v1++)i.copyWithin(v1*3,q1*3,q1*3+3);Y2(c,_)}else if(!g&&j2.has(_))i.set(j2.get(_),q1*3),j2.delete(_),Y2(c,_)}let k2=new Map;function l2(_){if(!L1)return;let g=L1.geometry.getAttribute("position"),c=g.array,i=k2.get(_);if(i)i.idx.forEach((p1,a1)=>c.set(i.keep.subarray(a1*3,a1*3+3),p1*3)),k2.delete(_);let q1=r1.filter((p1)=>p1.owner===_).map((p1)=>p1.box),C1=[],[v1,B2]=R2.get(_);if(q1.length)for(let p1=v1;p1<v1+B2;p1+=3){let a1=(c[p1*3]+c[p1*3+3]+c[p1*3+6])/3,A2=(c[p1*3+1]+c[p1*3+4]+c[p1*3+7])/3,H2=(c[p1*3+2]+c[p1*3+5]+c[p1*3+8])/3;if(q1.some((n1)=>a1>n1[0]&&a1<n1[3]&&A2>n1[1]&&A2<n1[4]&&H2>n1[2]&&H2<n1[5]))C1.push(p1,p1+1,p1+2)}if(C1.length){let p1=new Float32Array(C1.length*3);C1.forEach((a1,A2)=>p1.set(c.subarray(a1*3,a1*3+3),A2*3));for(let a1=0;a1<C1.length;a1+=3){let A2=C1[a1]*3;for(let H2 of[C1[a1+1],C1[a1+2]])c.set(c.subarray(A2,A2+3),H2*3)}k2.set(_,{idx:C1,keep:p1})}Y2(g,_)}let f2=new Set,w2=0,H8=null,K2=new Map,h2=[];function c2(_,g){return _.elapsed=(_.elapsed||0)+(_.last===void 0?0:Math.min(50,Math.max(0,g-_.last))),_.last=g,_.elapsed}function g8(_){w2=0,h2.length=0,$.updateMatrixWorld();for(let[g,c]of K2){h2.push(B[g].clone().applyMatrix4($.matrixWorld));let i=Math.min(1,c2(c,_)/(c.duration||200));if(W[g]=Math.round(c.from+(c.to-c.from)*i),i===1){if(K2.delete(g),!c.to&&y1.has(g))y1.get(g).visible=!1;c.done?.()}}if(I.needsUpdate=!0,I1(),Y.damage)Y.damage(h2);else Y();if(K2.size)w2=requestAnimationFrame(g8)}function x8(_,g,c=0){if(i1.has(_))return;let i=g?255:0;if(K2.get(_)?.to===i||!K2.has(_)&&W[_]===i)return;if(c&&!i){if(K2.delete(_),W[_]=0,I.needsUpdate=!0,I1(),c>1)Y();return}if(K2.set(_,{from:W[_],to:i,start:performance.now(),duration:200}),I1(),!w2)w2=requestAnimationFrame(g8)}function p2(){I1();for(let _ of f2){let g=y1.get(_);if(g)g.visible=!X2.showing(_);let c=g||X2.showing(_)?255:0;x8(_,c!==0)}Y()}let X2=k5(K,L,(_)=>O1(_,V1),(_)=>{_.userData.gone=!0,$.remove(_),_.geometry.dispose()},p2);function U8(_){let g=y1.get(_);if(!g)return;g.userData.gone=!0,$.remove(g),g.geometry.dispose();for(let c of g.children)c.geometry.dispose();y1.delete(_),W[_]=0,I.needsUpdate=!0}function d2(){if(!H()||!n||a)return;while(o.size<f){let _=(i)=>!y1.has(i)&&!Q1.has(i)&&!o.has(i),g=p.find(_)??W1.find(_);if(g===void 0)return;o.add(g);let c=K[g];d1.postMessage({key:g,url:N+"models/"+c.file+".bin.gz"+L,roofs:!0,glazing:!0,groups:[[{index:g,origin:c.origin,offset:0,count:c.detail,retint:c.retint}]]})}}function T8(_){if(a||n)return;if(++z1>=3){console.error(N+"campus.bin.gz",_),D();return}Z.full=null,console.warn("Retrying overview",N,_),setTimeout(()=>{if(a)return;Z.reload().then((g)=>{Z1={...Z1,compressed:g},d1.postMessage(Z1)},(g)=>{console.error(N+"campus.bin.gz",g),D()})},p3(z1))}function P8(){if(Z.worker?.failed)Z.worker.terminate();d1=Z.worker&&!Z.worker.failed?Z.worker:new Worker(e5),Z.worker=null,d1.onmessage=s2,d1.onerror=(_)=>{if(_.preventDefault?.(),d1.terminate(),a)return;if(++N8>=3){console.error("Geometry worker",N,_.message),D();return}setTimeout(()=>{if(a)return;if(P8(),o.clear(),!n&&Z1)d1.postMessage(Z1);else d2();if(L8&&!S8)J3.then(M1)},p3(N8))}}let N8=0;function s2({data:_}){if(a)return;if(_.error){if(_.key==="base"){T8(_.error);return}if(_.key==="full"){Z2(_.error);return}let g=_.key,c=(m.get(g)||0)+1;if(m.set(g,c),Q1.add(g),o.delete(g),c<3)setTimeout(()=>{Q1.delete(g),d2()},c*1200);d2();return}if(_.batch){if(_.key==="base")$.remove(c1),T1.dispose();if(_.key==="full"){J2(_);return}if(_.key==="base"&&_.counts)G8((g)=>_.counts[g]);if(_.key==="base"&&_.ranges)E2(_.batch,_.ranges,_.boxes);else if(_.key==="base"){let g=O1(_.batch,N1);x1.push(g)}else if(p.includes(_.key)||W1.includes(_.key)){let g=p.includes(_.key),c=O1(_.batch,V1);if(y1.set(_.key,c),c.visible=g&&!X2.showing(_.key),g)x8(_.key,!0);let i=f5(K[_.key],_.key,N);if(i){let q1=new D1.Mesh(i,V1);q1.renderOrder=l8,c.add(q1)}I1()}Y()}if(_.done){if(_.key==="full")return;if(_.key==="base"){if(!n)n=!0,M(),e1();if(Z.full&&!L8)L8=!0,J3.then(M1)}else o.delete(_.key);d2()}}let L8=!1,S8=!1,X1=0;function M1(){if(a)return;Z.full().then((_)=>{if(!a)d1.postMessage({key:"full",compressed:_,groups:[...Q2.values()],merged:!0})},Z2)}function Z2(_){if(a)return;if(++X1<3)setTimeout(M1,p3(X1));else console.warn("Full overview",N,_?.message||_)}function J2({batch:_,ranges:g,boxes:c}){if(a||!_||S8)return;S8=!0;for(let i of x1)$.remove(i),i.geometry.dispose();if(x1.length=0,L1)$.remove(L1),L1.geometry.dispose(),L1=null;j2.clear(),k2.clear(),G8(),E2(_,g,c),L1.visible=W2;for(let i of x1)i.visible=!W2;I1(),Y()}P8(),Z.geometry.then(({blob:_,error:g})=>{if(g){console.error("Overview geometry",N,g),D();return}Z1={key:"base",compressed:_,groups:[...Q2.values()],merged:!0},d1.postMessage(Z1)});let $2=B.reduce((_,g)=>_.union(g),new D1.Box3),M2=null;function G2(){return M2??=Z.appearance().then((_)=>{if(!_||a)return;if(P){for(let g of _.atlas.textures)g.dispose();return}h(_.atlas),P=_.full,Y()}),M2}Z.geometry=null;let q2=!1;function u2(){if(q2||!H8||a)return;q2=!0,queueMicrotask(()=>{if(q2=!1,!a)V8.update(...H8)})}let V8={inView(_){return _.updateMatrixWorld(),A1.setFromProjectionMatrix(K1.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse)),A1.intersectsBox($2)},requestAppearance:G2,surfaces(){return L1?{position:L1.geometry.getAttribute("position").array,owner:L1.geometry.getAttribute("owner").array,models:K}:null},setWide(_){if(W2=_,!L1||L1.visible===_)return;L1.visible=_;for(let g of x1)g.visible=!_},shadowPass(_){if(!L1)return;if(W2){if(_)L1.layers.enable(2);else L1.layers.disable(2);return}L1.visible=_;for(let g of x1)g.visible=!_;if(_)L1.layers.enable(2);else L1.layers.disable(2)},update(_,g,c,i){if(H8=[_,g,c,i],K1.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),A1.setFromProjectionMatrix(K1),!M2&&A1.intersectsBox($2))T3.then(G2);let q1=c/Math.max(1,g.clientHeight);if(n&&q1<1.5)V(A1);if(s.copy(v).project(_),v.copy(_.position),Math.hypot(s.x,s.y)<2)J.set(-s.x,-s.y);else J.set(0,0);if(J.lengthSq()>0.000001)J.normalize();b.makeScale(0.5555555555555556,0.5555555555555556,1),b.elements[12]=-J.x*0.35,b.elements[13]=-J.y*0.35,k1.setFromProjectionMatrix(b.multiply(K1));let C1=[],v1=[];for(let u1=0;u1<K.length;u1++){let F2=K[u1];if(i1.has(u1)||I2.has(u1)||!k1.intersectsBox(B[u1]))continue;let v8=F[u1]*g.clientHeight/c,j8=f2.has(u1),N2=F2.id===i;if(v8<(j8?58:62)&&!N2)continue;s.fromArray(F2.origin).project(_);let b8=Math.hypot(s.x,s.y);if(!A1.intersectsBox(B[u1])){v1.push([v8/(1+0.8*b8)*(1+0.6*Math.max(0,(s.x*J.x+s.y*J.y)/Math.max(b8,0.001))),u1]);continue}C1.push([N2?1/0:v8,u1,j8])}C1.sort((u1,F2)=>F2[0]-u1[0]),v1.sort((u1,F2)=>F2[0]-u1[0]);let{triangleBudget:B2,nearModels:p1,textureSize:a1}=O2(),A2=a1>=1024;p=[];let H2=0;if(x)C1.length=v1.length=0;for(let[,u1]of C1){if(p.length&&(H2+K[u1].detail>B2||p.length>=p1))continue;p.push(u1),H2+=K[u1].detail}W1=[];let n1=0;for(let[,u1]of v1){if(W1.length>=p1/2||n1+K[u1].detail>B2*0.5)break;W1.push(u1),n1+=K[u1].detail}let D8=new Set(p);if(f2=D8,A2&&n&&!P&&Date.now()>=H1)H1=1/0,M3.then(()=>E0(N,L,"","low")).then((u1)=>{if(a)return;h(u1),P=!0,Y()}).catch(()=>{H1=Date.now()+30000});if(n&&!O)O=!0,M3.then(()=>{if(a)return;let u1=D5();if(u1.albedo!=="materials-preview")Y1(u1.albedo,"art/3d/"+u1.albedo+".webp",(F2)=>{y.palette.value=F2});if(u1.normal)Y1(u1.normal,"art/3d/"+u1.normal+".webp",(F2)=>{y.paletteNormal.value=F2,B1(y.paletteDetail)})});if(n&&t&&!y.masonryReady.value&&!k)k=!0,M3.then(()=>w3("campus-masonry")).then((u1)=>{if(a)return;y.masonry.value=u1,B1(y.masonryReady),Y()}).catch(()=>{}).finally(()=>{k=!1});let I8=null,P2=1/0;if(q1<0.125)for(let u1 of p){if(!K[u1].parts)continue;s.fromArray(K[u1].origin).project(_);let F2=K[u1].id===i?0:Math.hypot(s.x,s.y)*(X2.showing(u1)?0.8:1);if(F2<0.9&&F2<P2)P2=F2,I8=u1}X2.update(I8);let y2=performance.now(),J8=new Set(W1);for(let u1 of p)m1[u1]=y2;let Y3=[...y1.keys()].filter((u1)=>!D8.has(u1)&&!K2.has(u1)).sort((u1,F2)=>J8.has(F2)-J8.has(u1)||m1[F2]-m1[u1]),Q3=0,B3=B2*(i2.tier==="low"?0.6:1);for(let u1 of Y3)if((Q3+=K[u1].detail)>B3)U8(u1);b.makeScale(0.7407407407407407,0.7407407407407407,1),R.setFromProjectionMatrix(b.multiply(K1));for(let[u1,F2]of y1){let v8=D8.has(u1)||A1.intersectsBox(B[u1])?0:R.intersectsBox(B[u1])?2:1;x8(u1,D8.has(u1),v8),F2.visible=(D8.has(u1)||W[u1]>0)&&!X2.showing(u1)}d2()},inspect(_){let g=K.findIndex((c)=>c.id===_);return{index:g,replaced:i1.has(g),mask:W[g],near:y1.has(g),nearVisible:y1.get(g)?.visible,parts:X2.showing(g),partMeshes:X2.meshes().length,desired:p.includes(g),ahead:W1.includes(g),pending:[...o]}},debugLevel(_){for(let[g,c]of y1)W[g]=_===null?f2.has(g)?255:0:_,c.visible=W[g]>0&&!X2.showing(g);K2.clear(),I.needsUpdate=!0,I1(),Y()},streaming(){let _=(g)=>[...g].map((c)=>K[c].id);return{atlas:P?"full":y.faceReady.value>0?"preview":"none",desired:_(p),ahead:_(W1),near:_(y1.keys()),pending:_(o),failed:_(Q1),triangles:p.reduce((g,c)=>g+K[c].detail,0),inView:K.map((g,c)=>[g.id,k1.intersectsBox(B[c]),A1.intersectsBox(B[c]),Math.round(F[c]*H8[1].clientHeight/H8[2]),g.detail,W[c],i1.has(c),g.file,g.bounds.map((i)=>Math.round(i))]).filter((g)=>g[2]).map((g)=>g.join("|"))}},level(_){let g=K.findIndex((c)=>c.id===_);if(g<0||i1.has(g)||K2.has(g)||X2.showing(g)||X2.requested()===g)return null;return W[g]===255&&y1.get(g)?.visible?"near":W[g]===0?"far":null},yieldTo(_){let g=K.findIndex((c)=>c.id===_);if(g<0||I2.has(g))return;I2.add(g),u2()},replace(_,g,c=0){let i=K.findIndex((C1)=>C1.id===_);if(i<0)return!1;I2.delete(i);let q1=g&&c?V8.level(_):null;if(q1){if(i1.add(i),p=p.filter((C1)=>C1!==i),f2.delete(i),q1==="far")U8(i);if(q1==="near")v2(i,!0),K2.set(i,{from:255,to:0,start:performance.now(),duration:c,done:()=>{if(i1.has(i))U8(i),W[i]=255,I.needsUpdate=!0,I1()}});else K2.set(i,{from:0,to:255,start:performance.now(),duration:c,done:()=>{if(i1.has(i))v2(i,!0),I1()}});if(I1(),!w2)w2=requestAnimationFrame(g8);return Y(),u2(),!0}if(g){if(i1.add(i),K2.delete(i),p=p.filter((C1)=>C1!==i),f2.delete(i),U8(i),W[i]=255,X2.showing(i)||X2.requested()===i)X2.update(null);v2(i,!0)}else i1.delete(i),K2.delete(i),W[i]=0,v2(i,!1);return I.needsUpdate=!0,I1(),Y(),u2(),!0},clip(_,g,c){let i=K.findIndex((q1)=>q1.id===_);if(i<0)return!1;if(r1=r1.filter((q1)=>q1.owner!==i||!g.includes(q1.box)),c)for(let q1 of g)r1.push({owner:i,box:q1});if(r1.length>8)console.warn("Too many clip boxes",r1.length);return r1.slice(0,8).forEach((q1,C1)=>{y.clipLo.value[C1].fromArray(q1.box,0),y.clipHi.value[C1].fromArray(q1.box,3),y.clipOwner.value[C1]=q1.owner}),y.clipCount.value=Math.min(8,r1.length),l2(i),I1(),Y(),!0},pick(_){let g=_.intersectObjects([...y1.values()].filter((c)=>c.visible).concat(X2.meshes(),x1),!1);for(let c of g){let i=c.object.geometry.getAttribute("owner").getX(c.face.a);if((c.object===L1||x1.includes(c.object))&&W[i])continue;return{id:K[i].id,distance:c.distance}}}};return V8}function $6($,Z,Y,M,D){let Q=Math.ceil(2*M/1.5),N=Z-M,H=Y-M,G=new Float32Array(Q*Q).fill(-1e4),U=new Float32Array(Q*Q).fill(-1e4),L=new Float32Array(Q*Q).fill(1e4),K=(W,I)=>[Math.floor((W-N)/1.5),Math.floor((I-H)/1.5)],V=(W,I,C,T,z,A)=>{let[E,S]=K(W,I),[j,k]=K(C,T);for(let O=Math.max(0,S);O<=Math.min(Q-1,k);O++)for(let t=Math.max(0,E);t<=Math.min(Q-1,j);t++){if(A&&!A(N+(t+0.5)*1.5,H+(O+0.5)*1.5))continue;let y=O*Q+t;if(z>G[y])G[y]=z}};for(let{position:W,owner:I,models:C}of $.meshes){let T=new Uint8Array(C.length);C.forEach((z,A)=>{if(D.has(z.id))T[A]=1});for(let z=0;z+8<W.length;z+=9){let A=W[z],E=W[z+2],S=W[z+3],j=W[z+5],k=W[z+6],O=W[z+8],t=Math.min(A,S,k),y=Math.max(A,S,k),$1=Math.min(E,j,O),e=Math.max(E,j,O);if(y<N||t>N+Q*1.5||e<H||$1>H+Q*1.5)continue;if(T[I[z/3]])continue;let u=(S-A)*(O-E)-(k-A)*(j-E);if(Math.abs(u)<0.0001)continue;let l=Math.max(W[z+1],W[z+4],W[z+7]);if(y-t<1.5&&e-$1<1.5){V(t,$1,y,e,l);continue}let Y1=Math.sign(u);V(t,$1,y,e,l,(P,H1)=>Y1*((S-A)*(H1-E)-(P-A)*(j-E))>=-0.6&&Y1*((k-S)*(H1-j)-(P-S)*(O-j))>=-0.6&&Y1*((A-k)*(H1-O)-(P-k)*(E-O))>=-0.6)}}for(let{id:W,bounds:I}of $.boxes||[]){if(D.has(W))continue;let C=(I[3]-I[0])*0.08,T=(I[5]-I[2])*0.08;V(I[0]+C,I[2]+T,I[3]-C,I[5]-T,I[4])}for(let[W,I,C,T,z]of $.trees||[]){if(Math.abs(W-Z)>M+z||Math.abs(I-Y)>M+z)continue;let[A,E]=K(W-z,I-z),[S,j]=K(W+z,I+z);for(let k=Math.max(0,E);k<=Math.min(Q-1,j);k++)for(let O=Math.max(0,A);O<=Math.min(Q-1,S);O++){let t=N+(O+0.5)*1.5-W,y=H+(k+0.5)*1.5-I;if(t*t+y*y>z*z)continue;let $1=k*Q+O;U[$1]=Math.max(U[$1],C),L[$1]=Math.min(L[$1],T)}}return{n:Q,x0:N,z0:H,solid:G,crown:U,crownLow:L}}function _3($,Z,Y,M,D=!0,Q=null){let N=Math.PI/180,H=Math.cos(M*N),G=[Math.sin(Y*N)*H,Math.sin(M*N),Math.cos(Y*N)*H],[U,L,K,V,W,I]=Z,C=Math.max(1,W-L),T=[],z=(u,l,Y1,P,H1,B1)=>{let h=u*G[0]+l*G[2];if(h<0.12)return;for(let r=0;r<5;r++)for(let[N1,V1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let G1=(r+0.5)/5,_1=Math.min(1.5,C*0.3);T.push([Y1+(H1-Y1)*G1+u*0.6,L+_1+(C-_1)*N1*0.9,P+(B1-P)*G1+l*0.6,h*V1])}};z(0,1,U,I,V,I),z(0,-1,U,K,V,K),z(1,0,V,K,V,I),z(-1,0,U,K,U,I);for(let u=0;u<3;u++)for(let l=0;l<3;l++)T.push([U+(V-U)*(u+0.5)/3,W+0.3,K+(I-K)*(l+0.5)/3,0.35]);if(Q)for(let u of[-3,0,3])for(let l of[1.2,3.5,Math.min(C,8)]){let Y1=Q[0]+G[2]*u+G[0]*0.8,P=Q[1]-G[0]*u+G[2]*0.8;T.push([Y1,L+l,P,3])}let{n:A,x0:E,z0:S,solid:j,crown:k,crownLow:O}=$,t=-1e4;for(let u=0;u<j.length;u++){if(j[u]>t)t=j[u];if(k[u]>t)t=k[u]}let y=1.0499999999999998/Math.max(0.2,Math.hypot(G[0],G[2])),$1=0,e=0;for(let[u,l,Y1,P]of T){let H1=0;for(let B1=y;;B1+=y){let h=u+G[0]*B1,r=l+G[1]*B1,N1=Y1+G[2]*B1;if(r>t)break;let V1=Math.floor((h-E)/1.5),G1=Math.floor((N1-S)/1.5);if(V1<0||G1<0||V1>=A||G1>=A)break;let _1=G1*A+V1;if(r<j[_1]+2){H1=1;break}if(D&&r<k[_1]&&r>O[_1]){if(H1+=0.3,H1>=1){H1=1;break}}}$1+=H1*P,e+=P}return e?$1/e:0}var m3=35,c3=20,L0=14,O0=24;function J6($,Z,Y,M,{turn:D=!0,maxPitch:Q=m3,turnLimit:N=45,trees:H=!0,entrance:G=null}={}){let U=D?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((V)=>Math.abs(V)<=N):[0],L=[M];for(let V=Math.ceil((M+1)/5)*5;V<=Q;V+=5)L.push(V);let K={azimuth:Y,pitch:M,hidden:_3($,Z,Y,M,H,G),cost:0};if(K.cost=K.hidden,K.hidden<0.08)return K;for(let V of U)for(let W of L){if(!V&&W===M)continue;let I=_3($,Z,Y+V,W,H,G),C=I+0.0045*Math.abs(V)+0.006*(W-M);if(C<K.cost)K={azimuth:Y+V,pitch:W,hidden:I,cost:C}}return K}function Z6($,Z,Y,{entrance:M=null,aspect:D=1,free:Q=1,shift:N=0,low:H=0.22,extent:G=0,least:U=22,wall:L=0,roof:K=1,over:V=K}={}){let W=Z*Math.PI/180,I=Y*Math.PI/180,C=Math.sin(W),T=Math.cos(W),z=Math.cos(W),A=-Math.sin(W),E=($[0]+$[3])/2,S=($[2]+$[5])/2,j=($[3]-$[0])/2,k=($[5]-$[2])/2,O=E,t=S;if(M)[O,t]=M;else if(Math.max(j,k)>10.5){let l1=0.92*Math.min(Math.abs(C)>0.001?j/Math.abs(C):1e9,Math.abs(T)>0.001?k/Math.abs(T):1e9);O=E+C*l1,t=S+T*l1}let y=0,$1=0,e=0;for(let l1 of[$[0],$[3]])for(let f1 of[$[2],$[5]])for(let e1 of[$[1],$[4]]){let S1=l1-O,I1=f1-t,w=S1*z+I1*A;y=Math.min(y,w),$1=Math.max($1,w),e=Math.max(e,-(S1*C+I1*T)*Math.sin(I)+(e1-$[1])*Math.cos(I))}let l=1.08*Math.min($1-y,M?90:1e9)/Math.max(D,0.8),Y1=e/((0.47+H)*Q),P=G||Math.max(U,l,Math.min(Y1,1.5*Math.max(l,40)*Math.max(1,0.75/Q))),H1=(L||$[4]-$[1])*Math.cos(I),B1=Math.max(0,e-H1),h=N-H*Q,r=(l1)=>Math.max(0,(0.5-h)*l1-H1)/l1,V1=[((l1)=>Math.min(B1/l1,r(l1)))(P),r(P)];if(V1[0]>V){if(P=Math.max(U,Math.min(P,H1/Math.max(0.05,0.5-h-K))),r(P)>K)h=Math.min(N+0.08,0.5-K-H1/P)}let G1=P*D,_1=Math.max(-G1/6,Math.min(G1/6,(y+$1)/2)),j1=-h*P/Math.max(0.2,Math.sin(I));return{target:[O-C*j1+z*_1,$[1],t-T*j1+A*_1],extent:P,entrance:[O,t],width:$1-y,roof:[...V1,r(P)]}}import*as S2 from"three";var X6={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},P3=48,e8=0.9,d3=1.12,E7=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],K6=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],_7=[0.25,0.2,0.06,0.24,0.28,0.1],F0={...F1,bikeExtras:{value:1},bikeScale:{value:0.05}},P7=`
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
}`,L7=`
${n2}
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
}`;function O7(){let $=[],Z=[],Y=[],M=[];function D(W,I,C,T,z,A,E){let S=[W,I,C,T];for(let j of[0,1,2,0,2,3])$.push(...S[j]),Z.push(...z),M.push(A),Y.push(...E?E[j]:[0,0])}D([-e8,0,0],[e8,0,0],[e8,d3,0],[-e8,d3,0],[0,0,1],0,[[-e8,0],[e8,0],[e8,d3],[-e8,d3]]);let Q=0.31,N=1.01;D([Q-0.02,N,-0.28],[Q+0.02,N,-0.28],[Q+0.02,N,0.28],[Q-0.02,N,0.28],[0,1,0],1),D([Q+0.02,N-0.025,-0.28],[Q+0.02,N-0.025,0.28],[Q+0.02,N+0.005,0.28],[Q+0.02,N+0.005,-0.28],[1,0,0],1),D([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let H=0.47,G=0.79,U=0.8,L=0.99,K=0.17;D([H,U,-K],[G,U,-K],[G,L,-K],[H,L,-K],[0,0,-1],3),D([G,U,K],[H,U,K],[H,L,K],[G,L,K],[0,0,1],3),D([G,U,-K],[G,U,K],[G,L,K],[G,L,-K],[1,0,0],3),D([H,U,K],[H,U,-K],[H,L,-K],[H,L,K],[-1,0,0],3),D([H,U,-K],[H,U,K],[G,U,K],[G,U,-K],[0,1,0],3);let V=new S2.InstancedBufferGeometry;return V.setAttribute("position",new S2.Float32BufferAttribute($,3)),V.setAttribute("normal",new S2.Float32BufferAttribute(Z,3)),V.setAttribute("uv",new S2.Float32BufferAttribute(Y,2)),V.setAttribute("part",new S2.Float32BufferAttribute(M,1)),V}function F7($,Z){let Y=[],M=[],D=[],Q=[0.3,0.72,0.74],N=[0.17,0.55,0.47];for(let[G,U,L,K,V,W]of $){let I=-K,C=L,T=Z(G,U),E=(e,u,l)=>[G+L*e+I*u,T+l,U+K*e+C*u],S=(e)=>2.3+0.55*Math.cos(Math.PI*e/W),j=(e,u,l,Y1)=>{let P=[u[0]-e[0],u[1]-e[1],u[2]-e[2]],H1=[l[0]-e[0],l[1]-e[1],l[2]-e[2]],B1=[P[1]*H1[2]-P[2]*H1[1],P[2]*H1[0]-P[0]*H1[2],P[0]*H1[1]-P[1]*H1[0]],h=Math.hypot(...B1)||1;if(B1[1]<0)B1.forEach((r,N1)=>B1[N1]=-B1[N1]);for(let r of[e,u,l])Y.push(...r),M.push(...Y1),D.push(B1[0]/h,B1[1]/h,B1[2]/h)},k=(e,u,l,Y1,P)=>{j(e,u,l,P),j(e,l,Y1,P)},O=V/2,t=6,y=[...Array(7)].map((e,u)=>-W/2+W*u/6);for(let e=0;e<6;e++){let[u,l]=[y[e],y[e+1]];k(E(-O,u,S(u)),E(O,u,S(u)),E(O,l,S(l)),E(-O,l,S(l)),Q)}let $1=Math.max(2,Math.round(V/3.6));for(let e=0;e<=$1;e++){let u=-O+0.15+(V-0.3)*e/$1;for(let l of[-1,1]){let Y1=l*(W/2-0.25);k(E(u-0.045,Y1,0),E(u+0.045,Y1,0),E(u+0.045,Y1,S(Y1)),E(u-0.045,Y1,S(Y1)),N),k(E(u,Y1-0.045,0),E(u,Y1+0.045,0),E(u,Y1+0.045,S(Y1)),E(u,Y1-0.045,S(Y1)),N)}for(let l=0;l<6;l++){let[Y1,P]=[y[l],y[l+1]];k(E(u-0.04,Y1,S(Y1)-0.12),E(u+0.04,Y1,S(Y1)-0.12),E(u+0.04,P,S(P)-0.12),E(u-0.04,P,S(P)-0.12),N)}}for(let e of[-1,1]){let u=e*(W/2-0.25);k(E(-O,u,S(u)-0.2),E(O,u,S(u)-0.2),E(O,u,S(u)-0.02),E(-O,u,S(u)-0.02),N)}}let H=new S2.BufferGeometry;return H.setAttribute("position",new S2.Float32BufferAttribute(Y,3)),H.setAttribute("color",new S2.Float32BufferAttribute(M,3)),H.setAttribute("normal",new S2.Float32BufferAttribute(D,3)),H.computeBoundingSphere(),H}var C7=()=>new S2.ShaderMaterial({uniforms:F1,vertexColors:!0,side:S2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${n2}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function l3($){let Z=Math.sin($*12.9898)*43758.5453;return Z-Math.floor(Z)}function Y6($,Z,Y,M){let D=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",Q=new S2.Group;Q.name="street-life",$.add(Q);let N=null,H=!1,G=null,U=null,L=null,K=null,V=!1,W=null,I="",C=()=>D?null:X6[i2.tier];function T(){if(H||N||!C())return;H=!0,fetch("art/environment/street-life.json").then((j)=>{if(!j.ok)throw Error("street-life");return j.json()}).then((j)=>{if(N=j,z(),W)S(...W)}).catch((j)=>{H=!1,console.warn("Street life",j)})}function z(){let j=[],k=[],O=[],t=[],y=[];for(let[Y1,P,H1,B1,h,r,N1,V1,G1]of N.rows){let _1=_7[r]??0.25;for(let j1=0;j1<h;j1++){let l1=l3(V1*31.7+j1*7.13+Y1*0.01);if(l1>N1)continue;let f1=l3(l1*91.3+j1),e1=l3(f1*57.1+V1),S1=Y1+H1*j1*N.pitch+(e1-0.5)*0.08,I1=P+B1*j1*N.pitch,w=G1+(f1-0.5)*0.32+(e1<0.08?Math.PI:0),P1=(f1-0.5)*0.24,R1=S1+Math.cos(G1)*P1,T1=I1+Math.sin(G1)*P1;j.push(R1),k.push(T1),O.push(Y(R1,T1)),t.push(w);let c1=l3(V1*3.1+Math.floor(j1/6)*17.7),d1=c1<_1,Z1=d1?E7[Math.floor(c1/_1*3)%3]:K6[Math.floor(f1*K6.length*0.999)];y.push(Math.round(Z1[0]*255),Math.round(Z1[1]*255),Math.round(Z1[2]*255),d1||f1>0.62?255:0)}}G={px:Float32Array.from(j),pz:Float32Array.from(k),py:Float32Array.from(O),yaw:Float32Array.from(t),colour:Uint8Array.from(y),count:j.length},U=new Map;for(let Y1=0;Y1<G.count;Y1++){let P=Math.floor(G.px[Y1]/P3)+","+Math.floor(G.pz[Y1]/P3);if(!U.has(P))U.set(P,[]);U.get(P).push(Y1)}let $1=O7(),e=X6.high.count,u=new S2.InstancedBufferAttribute(new Float32Array(e*4),4),l=new S2.InstancedBufferAttribute(new Uint8Array(e*4),4,!0);if(u.setUsage(S2.DynamicDrawUsage),l.setUsage(S2.DynamicDrawUsage),$1.setAttribute("iPose",u),$1.setAttribute("iColor",l),$1.instanceCount=0,L=new S2.Mesh($1,new S2.ShaderMaterial({uniforms:F0,vertexShader:P7,fragmentShader:L7,side:S2.DoubleSide})),L.frustumCulled=!1,L.visible=!1,Q.add(L),N.sheds.length)K=new S2.Mesh(F7(N.sheds,Y),C7()),K.layers.enable(2),Q.add(K);E()}function A(j){if(!N||V===j)return;V=j;for(let k of N.hide)for(let O of Z)if(O.architecture?.replace(k,j))break}function E(){let j=C();if(K)K.visible=!!j;if(A(!!j),!j&&L)L.visible=!1;I="",M()}function S(j,k){W=[j.clone(),k];let O=C();if(!O){if(L?.visible)L.visible=!1,M();return}if(!N){T();return}let t=k/Math.max(320,innerHeight);if(F0.bikeScale.value=t,k>O.span||t>0.12){if(L.visible)L.visible=!1,M();return}F0.bikeExtras.value=O.extras&&k<260?1:0;let y=k*1.35+20,$1=y*0.2,e=[Math.round(j.x/$1),Math.round(j.z/$1),Math.round(Math.log2(k)*4),O.count].join("/");if(e===I){if(!L.visible)L.visible=!0,M();return}I=e;let u=[],l=Math.floor((j.x-y)/P3),Y1=Math.floor((j.x+y)/P3),P=Math.floor((j.z-y)/P3),H1=Math.floor((j.z+y)/P3);for(let V1=l;V1<=Y1;V1++)for(let G1=P;G1<=H1;G1++){let _1=U.get(V1+","+G1);if(!_1)continue;for(let j1 of _1){let l1=Math.hypot(G.px[j1]-j.x,G.pz[j1]-j.z);if(l1<y)u.push(l1,j1)}}let B1=[];for(let V1=0;V1<u.length;V1+=2)B1.push(V1);if(B1.length>O.count)B1=B1.sort((V1,G1)=>u[V1]-u[G1]).slice(0,O.count);let h=L.geometry,r=h.attributes.iPose,N1=h.attributes.iColor;B1.forEach((V1,G1)=>{let _1=u[V1+1];r.array.set([G.px[_1],G.py[_1],G.pz[_1],G.yaw[_1]],G1*4),N1.array.set(G.colour.subarray(_1*4,_1*4+4),G1*4)}),h.instanceCount=B1.length,r.clearUpdateRanges(),N1.clearUpdateRanges(),r.addUpdateRange(0,B1.length*4),N1.addUpdateRange(0,B1.length*4),r.needsUpdate=N1.needsUpdate=!0,L.visible=B1.length>0,M()}return $8(()=>{if(N)E();else T();if(W)S(...W)}),T(),{group:Q,update:S,stats:()=>({loaded:!!N,bikes:G?.count||0,shown:L?.visible?L.geometry.instanceCount:0,sheds:N?.sheds.length||0})}}async function d9($,Z,Y,M){let D=()=>$.isConnected,Q=(X)=>$.querySelector("#"+X),N=Q("orbit-status"),H=Q("view"),G=Q("view")?.querySelector(".sky-wash"),U=Q("orbit-canvas"),L=Q("place"),K=t1.MathUtils.clamp,V=t1.MathUtils.degToRad,W=t1.MathUtils.radToDeg,I={clientWidth:0,clientHeight:0};function C(){I.clientWidth=H.clientWidth,I.clientHeight=H.clientHeight}C();let T=new URLSearchParams(location.search).get("pixel")==="1",z=window.CAMPUS,A=new Map([...window.PKU_BUILDINGS,...z.landscapes,...z.places].map((X)=>[X.id,X])),E=new t1.Raycaster,S=new t1.Vector2,j;function k(X){Y?.(!1,X)}let O=(X)=>R8(X,{tries:2,onRetry:(q,d)=>console.warn("Retrying map data",d,q?.message||q)}),t=x2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:X8}),y=[_0("art/3d/",t),O(()=>Z0()),x2("data/heritage-trees.json",{fetcher:X8}),x2("data/map-names.json",{fetcher:X8}),O(()=>Z0("art/tsinghua/")),_0("art/tsinghua/",O3("catalog")),O3("places"),x2("art/environment/scene.json?v=20261203s",{fetcher:X8}),x2("art/environment/water-tiles.json",{fetcher:X8}),O(()=>O5())],$1=0,[e,u,l,Y1,P,H1,B1,h,r,N1]=await Promise.all(y.map((X)=>X.then((q)=>{return M?.(30+Math.round(36*++$1/y.length),"正在载入地形与道路"),q})));Promise.all([e.geometry,H1.geometry]).then(a0);let V1=e.catalog,G1=H1.catalog,_1=(X,q)=>X>=u.info.bounds[0]&&q>=u.info.bounds[1]&&X<=u.info.bounds[2]&&q<=u.info.bounds[3],j1={...u,info:{...u.info,labels:[...u.info.labels,...P.info.labels]},height:(X,q)=>_1(X,q)?u.height(X,q):P.height(X,q),set:(X,q)=>{u.set(X,q),P.set(X,q)}};for(let X of B1)if(!A.has(X.id))A.set(X.id,{...X,campus:"thu"});for(let X of Y1){let q=A.get(X.id);A.set(X.id,{...q,...X,name:X.guide?X.name:q?.name||X.name,aliases:[...new Set([...X.aliases||[],X.name,q?.name].filter(Boolean))]})}M6(A),A.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let l1={...W6,...V6(V1)};V1.models=V1.models.filter((X)=>!l1[X.id]);for(let X of Object.keys(l1))A.delete(X);for(let[X,q]of[[V1,u],[G1,P]])for(let d of X.models){let U1=q.info.offsets[d.id]??q.height(d.origin[0],d.origin[2]);d.origin[1]+=U1,d.bounds[1]+=U1,d.bounds[4]+=U1}try{j=await R8(()=>new t1.WebGLRenderer({canvas:U,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(X){throw Object.assign(Error("WebGL initialization failed",{cause:X}),{code:"graphics"})}H6(j.getContext());let f1=T&&new URLSearchParams(location.search).get("bake")==="1";if(f1)for(let X of U3)Object.assign(O2(X),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(f1)o3("high","override");j.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let e1=new t1.WebGLRenderTarget(1,1);e0((X)=>{let q=j.getRenderTarget();j.setRenderTarget(e1);try{return j.compileAsync(X,I1,S1)}finally{j.setRenderTarget(q)}});let S1=new t1.Scene;S1.background=new t1.Color(15197654);let I1=new t1.OrthographicCamera(-100,100,100,-100,0.1,1e4),w=new B0(I1,U);function P1(X){w.mouseButtons.LEFT=X?t1.MOUSE.ROTATE:t1.MOUSE.PAN,w.mouseButtons.RIGHT=t1.MOUSE.ROTATE,Q("pan-mode").setAttribute("aria-pressed",String(!X)),Q("rotate-mode").setAttribute("aria-pressed",String(X));let q=T?"拖动平移":X?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",d=T?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";H.setAttribute("aria-label",(T?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?d:q+"。滚轮缩放。")),$.querySelector(".hint").textContent=q+"　/　滚轮缩放　/　点击建筑定位"}Q("pan-mode").onclick=()=>P1(!1),Q("rotate-mode").onclick=()=>P1(!0),P1(!1),w.minPolarAngle=V(25),w.maxPolarAngle=V(70),w.screenSpacePanning=!1,w.enableDamping=!1,w.rotateSpeed=0.65,w.zoomSpeed=1.05,w.zoomToCursor=!0;let R1=new Map([...V1.models,...G1.models].map((X)=>[X.id,X]));for(let X of A.values()){let q=X.members?.map((d)=>R1.get(d)).filter(Boolean);if(q?.length)X.bounds=[0,1,2].map((d)=>Math.min(...q.map((U1)=>U1.bounds[d]))).concat([3,4,5].map((d)=>Math.max(...q.map((U1)=>U1.bounds[d]))))}for(let X of V1.models)if(!A.has(X.id))A.set(X.id,{id:X.id,name:"未命名建筑 "+X.id.split("/").pop(),district:"未命名建筑"});let T1=new Intl.Collator("zh-CN",{numeric:!0}),c1=new Set(z.places.map((X)=>X.id)),d1=new Map;for(let X of[...A.values()].sort((q,d)=>T1.compare(q.name,d.name))){let q=c1.has(X.id)?"校园地标":X.district||"建筑";if(!d1.has(q)){let d=document.createElement("optgroup");d.label=q,d1.set(q,d)}d1.get(q).append(new Option(X.name,X.id))}if(d1.has("校园地标"))L.append(d1.get("校园地标"));for(let[X,q]of d1)if(X!=="校园地标")L.append(q);let Z1=!1,z1=null,x1=0,y1,Q2,s="",K1=!1,A1,k1,R,b,v,J,B=Q("place-card"),F=(X,q)=>[39.992-q/111034.48,116.304+X/85403.82];function m(X){let q=A.get(X),d=R1.get(X);if(d)return[d.origin[0],d.origin[2]];if(q?.bounds)return[(q.bounds[0]+q.bounds[3])/2,(q.bounds[2]+q.bounds[5])/2];if(q?.point)return q.point;let U1=i1.anchor(q);return[U1.x,U1.z]}function f(X){let q=A.get(X);if(!q){B.hidden=!0;return}let d=q.campus==="thu"||(q.district||"").startsWith("清华")?"清华大学":"北京大学",U1=c1.has(q.id)?"校园地标":q.district||"建筑";Q("place-kicker").textContent=U1.includes("清华")||U1.includes("北大")||U1==="校园地标"?U1+" · "+d:d+" · "+U1,Q("place-name").textContent=q.name;let E1=U6(q.name,q.aliases),w1=q.heightNote?"高度 "+q.heightNote:E1.length?"又称 "+E1.join(" · "):"",b1=Q("place-note");b1.textContent=w1,b1.hidden=!w1;let[T2,g2]=F(...m(X));B.dataset.coords=T2.toFixed(5)+", "+g2.toFixed(5);let U2=Q("place-copy");U2.lastChild.textContent="复制坐标",U2.title=B.dataset.coords,B.hidden=!1}function x(X){if(X===s&&B.hidden===!X)return;if(s=X,L.value=X,f(X),X)p(X)}function o(){try{let X=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(X)?X.filter((q)=>typeof q==="string"):[]}catch{return[]}}function p(X){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([X,...o().filter((q)=>q!==X)].slice(0,5)))}catch{}}Q("place-close").onclick=()=>{x(""),H8(),Y2(),clearTimeout(Q2),Q2=setTimeout(w2,100)},Q("place-locate").onclick=()=>{if(s)s2(s)},Q("place-sun").onclick=()=>{let X=Q("env-button");if(X.getAttribute("aria-expanded")!=="true")X.click()},Q("place-copy").onclick=async()=>{let X=Q("place-copy"),q=X.lastChild;try{await navigator.clipboard.writeText(B.dataset.coords),q.textContent="已复制"}catch{q.textContent=B.dataset.coords}clearTimeout(X._reset),X._reset=setTimeout(()=>{q.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(B.hidden?0:B.offsetHeight)+"px")}).observe(B);let W1=new t1.Group;S1.add(W1);let Q1=m0(j),a=A0(S1,[...u.info.trees,...P.info.trees,...h.extraTrees||[],...h.streetTrees||[],...h.avenueTrees||[]],Y2,j1.height,h.forms,()=>n.invalidate(),i2.tier==="low"?new Set(h.streetTrees||[]):new Set,h.hedges||[]),n=M5(S1,j,a,h,j1.height,Y2,()=>{clearTimeout(Q2),Q2=setTimeout(w2,180)},Q,D),m1={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(X)=>b?.top(X)},i1=C5(A,R1,c1,j1,s2,Q("pins"),U),r1=()=>200/I1.zoom,I2=y0(j,r,Y2),O1=N6({onLost(){if(delete U.dataset.ready,cancelAnimationFrame(x1),x1=0,I2.stop(),i2.source!=="override"){let X=U3.indexOf(i2.tier);if(X>0)o3(U3[X-1],"recovery")}k("context")},onRestored(){delete U.dataset.ready,Q1.invalidate(),n.invalidate(),Y2()},onGiveUp:()=>k("graphics")});if(f1)window.__bake={look:(X,q,d)=>h2(new t1.Vector3(X,0,q),45,30,d),ready:()=>K1&&Boolean(U.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:j,scene:S1,camera:I1,controls:w,env:n,frames:Q1,drawScene:(X)=>L1(X),render:()=>v2(),motion:(X)=>{k2=X}};for(let X of["input","change"])$.addEventListener(X,()=>Q1.invalidate(),!0);function L1(X){let q=r1(),d=q>900,{farDetail:U1}=O2(),E1=d&&(U1===0||q>1500&&U1<2),w1=!E1?1:U1===0&&q>1500?4:2;u.merge(d,w1),P.merge(d,w1),a.coarse(E1),R?.setWide(d),J?.setWide(d),A1?.setWide(d),k1?.setWide(d),n.focus(w.target,I1);let b1=q>=350;if(b1)A1?.shadowPass(!0),k1?.shadowPass(!0);try{n.renderShadow(Q1.damageDraw)}finally{if(b1)A1?.shadowPass(!1),k1?.shadowPass(!1)}j.render(S1,X)}function W2(){if(K1&&Z1&&D()&&!x1)x1=requestAnimationFrame(v2)}let E2=0,j2=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],R2=new Uint8Array(4096);function G8(){let X=j.getContext();if(!X||j.getRenderTarget())return;let q=U.getBoundingClientRect(),d=j.getPixelRatio();for(let U1 of j2){let E1=U1.getBoundingClientRect();if(!E1.width||E1.bottom<q.top||E1.top>q.bottom||E1.right<q.left||E1.left>q.right)continue;let w1=Math.min(32,Math.max(1,Math.round(E1.width*d))),b1=Math.min(32,Math.max(1,Math.round(E1.height*d))),T2=Math.round((E1.left-q.left+E1.width/2)*d-w1/2),g2=Math.round((q.bottom-E1.bottom+E1.height/2)*d-b1/2);try{X.readPixels(Math.max(0,T2),Math.max(0,g2),w1,b1,X.RGBA,X.UNSIGNED_BYTE,R2)}catch{return}let U2=0,D2=0,V2=0;for(let K8=0;K8<w1*b1*4;K8+=16){let f8=(R2[K8]*0.299+R2[K8+1]*0.587+R2[K8+2]*0.114)/255;U2+=f8,D2+=f8*f8,V2++}let r2=U2/V2,t2=Math.sqrt(Math.max(0,D2/V2-r2*r2)),o2=r2<0.64&&(r2>0.1||t2>0.06);if(window.__orbit)(window.__orbit.chrome??={})[U1.className.split(" ")[0]]={mean:+r2.toFixed(3),sd:+t2.toFixed(3),dense:o2};if(U1.dataset.backdrop==="dense"!==o2)if(o2)U1.dataset.backdrop="dense";else delete U1.dataset.backdrop}}function Y2(){Q1.invalidate(),W2()}Y2.damage=(X)=>{Q1.damage(X),W2()};function v2(){if(x1=0,!D())return;if(!O1.canDraw(j.getContext()))return;let X=u.thematic,q=O2(),d=K1&&!f1&&i2.tier!=="low"&&X.envPhysical.value&&X.water.value&&X.envIce.value<0.5&&r1()<850&&I2.eligible(I1)?1-t1.MathUtils.smoothstep(r1(),600,850):0,U1=Q1.capture(I1,(U2)=>{j1.set("waterMask",!0),F1.envHeightMask.value=1;try{L1(U2)}finally{j1.set("waterMask",!1),F1.envHeightMask.value=0}},1,q.msaa,d>0?I2.reach(I1):0),E1=performance.now();if(I2.present(I1,U1,d),m1.center=w.target,i1.render(I1,H,r1(),s,m1),!k2&&E1-E2>280)E2=E1,G8();if(!U.dataset.ready)U.dataset.ready="true",N.textContent="",Y?.(!0),t0();if(m1.coordinates){let{x:U2,z:D2}=w.target,[V2,r2,t2,o2]=P.info.bounds,K8=U2>=V2&&U2<=t2&&D2>=r2&&D2<=o2;Q("ground-readout").textContent=(116.304+U2/85403.82).toFixed(5)+"° E　"+(39.992-D2/111034.48).toFixed(5)+"° N"+(K8?"　地形约 "+(j1.height(U2,D2)+j1.info.datum).toFixed(1)+" m":"")}let w1=W(w.getAzimuthalAngle()),b1=90-W(w.getPolarAngle()),T2=W(Math.atan2(Math.sin(V(w1)),Math.sin(V(b1))*Math.cos(V(w1))));Q("north").style.transform="rotate("+T2+"deg)";{let U2=Q("angle"),D2=Math.round(b1)+"°";if(U2.value!==D2)U2.value=D2,U2.setAttribute("aria-label","俯角 "+D2),U2.title="俯角 "+D2+"（视线与地面的夹角）"}let g2=T?"":(0.12+0.88*t1.MathUtils.smoothstep(r1(),220,1500)).toFixed(2);if(G&&G.style.opacity!==g2)G.style.opacity=g2;U.dataset.azimuth=w1.toFixed(2),U.dataset.pitch=b1.toFixed(2),U.dataset.span=r1().toFixed(2)}let k2=!1,l2;function f2(){if(!K1||!Z1||!D()||y1)return;y1=setTimeout(()=>{if(y1=0,!D())return;I1.updateMatrixWorld();let X=r1()/Math.max(1,I.clientHeight),q=(I.clientWidth+I.clientHeight)*X;for(let d of[u,P])d.detail(X,w.target,q);R?.detail(X),A1?.update(I1,I,r1(),s),k1?.update(I1,I,r1(),s),b?.update(I1,I,r1()),a.update(w.target,r1(),{azimuth:w.getAzimuthalAngle(),pitch:Math.PI/2-w.getPolarAngle(),aspect:I1.right/I1.top}),v?.update(w.target,r1())},k2?150:85)}function w2(){if(!D())return;let X=new URLSearchParams;if(n.write(X),s)X.set("place",s);if(i2.source==="override")X.set("quality",i2.tier);X.set("at",[w.target.x,w.target.y,w.target.z].map((d)=>d.toFixed(1)).join(",")),X.set("orbit",[W(w.getAzimuthalAngle()),90-W(w.getPolarAngle()),r1()].map((d)=>d.toFixed(1)).join(",")),history.replaceState(null,"","#"+X),Z?.();let q=Q("pixel-link");if(q.setAttribute("data-camera-link",""),q.href="index.html?pixel=1#"+X,Q("atlas-link").href="pixel.html#"+X,T)$.querySelector("nav [data-resume=orbit]").href="index.html#"+X}function H8(){if(z1)z1=null,a.cut(null)}function K2(){if(z1&&(s!==z1.id||r1()>320||Math.hypot(w.target.x-z1.tx,w.target.z-z1.tz)>45))H8();p0(I1,w,P.info.bounds),W2(),f2(),clearTimeout(Q2),Q2=setTimeout(w2,220)}w.addEventListener("change",K2);function h2(X,q,d,U1,E1=20){w.maxPolarAngle=V(90-E1);let w1=V(T?45:q),b1=V(T?30:K(d,E1,65)),T2=3600;w.target.copy(X),I1.position.set(X.x+T2*Math.sin(w1)*Math.cos(b1),X.y+T2*Math.sin(b1),X.z+T2*Math.cos(w1)*Math.cos(b1)),I1.zoom=K(200/U1,w.minZoom,w.maxZoom),I1.updateProjectionMatrix(),w.update(),K2()}let c2=new t1.Vector2;function g8(){if(!D())return;let{clientWidth:X,clientHeight:q}=I,d=X/q;I1.left=-100*d,I1.right=100*d,I1.top=100,I1.bottom=-100,w.minZoom=200/Math.max(5700,6000/d),w.maxZoom=50;let U1=O2(),E1=T?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,U1.maxDpr,Math.sqrt(U1.pixelBudget/(X*q)));U.style.imageRendering=T?"pixelated":"auto";let w1=j.getSize(c2);if(j.getPixelRatio()!==E1||w1.x!==X||w1.y!==q)j.setPixelRatio(E1),j.setSize(X,q,!1);Q1.invalidate(),I1.updateProjectionMatrix(),K2()}w.addEventListener("start",()=>{if(clearTimeout(l2),k2)return;k2=!0,$.classList.add("manipulating"),b?.motion(!0),n.motion(!0)}),w.addEventListener("end",()=>{clearTimeout(l2),l2=setTimeout(()=>{if(k2=!1,$.classList.remove("manipulating"),b?.motion(!1),n.motion(!1),!D())return;f2(),W2()},360)});let x8=null,p2=null,X2=null,U8=()=>{return x8??=[...u.info.trees,...P.info.trees,...h.extraTrees||[],...h.streetTrees||[],...h.avenueTrees||[]].map(([,X,q,d])=>{let U1=j1.height(X,q);return[X,q,U1+8.3*d,U1+2.6*d,3.4*d]}),p2??=r8.flatMap((X)=>X.replaces.map((q)=>R1.get(q)).filter(Boolean).map((q)=>({id:q.id,bounds:q.bounds}))),{boxes:p2,trees:x8}},d2=null,T8=null;function P8(X){if(d2)return d2[X]||null;T8??=x2("data/building-fronts.json").then((q)=>{if(d2=q,X2&&s===X2.id&&X2.view?.equals(I1.position)&&I1.zoom===X2.zoom)s2(X2.id)},()=>{d2={}});return}function N8(X,q,d){if(!q||H.clientWidth>=H.clientHeight)return{};if(X)return X.roof?{roof:X.roof,over:0,...X.near?{least:X.near}:{}}:{};return d<=O0+1?{roof:0.25,over:0.2}:{}}function s2(X){if(X==="thu/avenue"){G2("avenue");return}let q=A.get(X),d=q?.bounds?q.members.map((W8)=>R1.get(W8)).filter(Boolean):null,U1=R1.get(X)||(d?{bounds:q.bounds}:null);if(!q)return;x(X),X2=null,H8();let E1=r8.find((W8)=>W8.place===X&&W8.at),w1,b1;if(U1)b1=U1.bounds,w1=d?new t1.Vector3((b1[0]+b1[3])/2,b1[1],(b1[2]+b1[5])/2):new t1.Vector3(...U1.origin);else if(E1){let[W8,z8]=E1.at,p8=j1.height(W8,z8),A8=E1.radius;w1=new t1.Vector3(W8,p8+1,z8),b1=[W8-A8*0.7,p8,z8-A8*0.7,W8+A8*0.7,p8+Math.max(3,Math.min(10,A8*0.6)),z8+A8*0.7]}else w1=i1.anchor(q),b1=[w1.x-3,w1.y-0.5,w1.z-3,w1.x+3,w1.y+3,w1.z+3];let T2=Math.max(0.95,H.clientWidth/H.clientHeight),g2=Math.hypot(b1[3]-b1[0],b1[5]-b1[2]),U2=b1[4]-b1[1],D2=Math.max(22,1.24*g2/T2,1.2*(g2*0.48+U2*0.85));if(!U1&&!E1)D2=X==="relation/21716245"?320:135;let V2=G0(X)||(d?.length?G0(d[0].id):null);if(V2?.phone&&H.clientWidth<H.clientHeight)V2={...V2,...V2.phone};let r2=!V2&&U1&&!d?P8(X):null,t2=V2?V2.azimuth:r2?r2[2]:U1||E1?0:W(w.getAzimuthalAngle()),o2=V2?V2.tilt:U1||E1?O0:Math.min(45,90-W(w.getPolarAngle())),K8=V2?.look||V2?.front||(r2?r2.slice(0,2):null);if(V2)D2=Math.max(D2,30);if(V2?.extent)D2=V2.extent;let f8=w1;if((U1||E1)&&!T){let W8=[A1?.surfaces(),k1?.surfaces()].filter(Boolean);X2=W8.length<2||r2===void 0?{id:X}:null;let z8=$6({meshes:W8,...U8()},(b1[0]+b1[3])/2,(b1[2]+b1[5])/2,Math.min(260,Math.max(90,D2*1.6)),new Set([X,...(d||[]).map((m8)=>m8.id)])),p8=!!(V2||r2);if(!p8&&U1)t2=(b1[3]-b1[0]>=b1[5]-b1[2]?[0,180]:[-90,90]).map((y8)=>[y8,_3(z8,b1,y8,o2,!1)+(y8===0||y8===-90?0:0.04)]).sort((y8,V3)=>y8[1]-V3[1])[0][0];let A8=V2?.tilt<c3,i8=A8?{azimuth:t2,pitch:Math.max(L0,o2)}:J6(z8,b1,t2,K(o2,c3,m3),{turn:!0,maxPitch:m3,turnLimit:V2?30:p8?45:90,trees:!p8,entrance:K8});if(Math.abs(i8.azimuth-t2)>20)K8=null;t2=i8.azimuth,o2=i8.pitch;let O8=Z2(),Z8=Z6(b1,t2,o2,{entrance:K8,aspect:H.clientWidth/H.clientHeight,free:O8.free,shift:(O8.bottom-O8.top)/2/O8.height,extent:V2?.extent||0,least:V2?30:22,low:V2?.low,wall:V2?.wall,...N8(V2,U1&&!d,o2)});if(window.__orbit)window.__orbit.focus={id:X,azimuth:t2,pitch:o2,...Z8};D2=Z8.extent,f8=new t1.Vector3(...Z8.target);let N3=V2?.look?V2.front:Z8.entrance;m1.focusPin=V2?.front?{id:X,pt:new t1.Vector3(N3[0],b1[4]+1.3,N3[1])}:null;let L3=_3(z8,b1,t2,o2,!0,Z8.entrance);if(A8||L3-_3(z8,b1,t2,o2,!1,Z8.entrance)>0.05){let m8=V(t2);z1={id:X,x:Z8.entrance[0],z:Z8.entrance[1],dx:Math.sin(m8),dz:Math.cos(m8),r:A8?K(0.45*Z8.extent*H.clientWidth/H.clientHeight,4,40):K(0.3*Z8.width,4,14),tx:Z8.target[0],tz:Z8.target[2],...A8?{back:6}:{},length:K((A8?20:16)/Math.tan(V(o2)),25,A8?80:60)},a.cut(z1)}}if(h2(f8,t2,o2,D2,Math.min(c3,o2)),X2)X2.view=I1.position.clone(),X2.zoom=I1.zoom}let L8=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],S8=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],X1=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],M1=()=>H.clientWidth<H.clientHeight||H.clientHeight<600;function Z2(){let X=H.getBoundingClientRect(),q=0,d=0;for(let U1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let E1=U1.getBoundingClientRect();if(!E1.height||E1.bottom<X.top||E1.top>X.bottom)continue;if((E1.top+E1.bottom)/2-X.top<X.height/2){if(!U1.matches(".location")||M1()&&E1.width>0.35*X.width)q=Math.max(q,E1.bottom-X.top)}else d=Math.max(d,X.bottom-E1.top)}if(!B.hidden){let U1=B.getBoundingClientRect(),E1=parseFloat(getComputedStyle(B).translate.split(" ")[1])||0;if(U1.height&&U1.width>0.5*X.width)d=Math.max(d,X.bottom-(U1.top-E1)+10)}return{height:X.height,top:q,bottom:d,free:K((X.height-q-d)/X.height,0.45,1)}}function J2(X,{pitch:q,from:d,to:U1,prefer:E1,side:w1,cost:b1,depth:T2=1.06}){let g2=H.clientWidth/H.clientHeight,U2=V(q),D2=null,{height:V2,top:r2,bottom:t2,free:o2}=Z2();for(let i8=d;i8<=U1;i8+=5){let O8=V(i8),Z8=[Math.sin(O8)*Math.cos(U2),Math.sin(U2),Math.cos(O8)*Math.cos(U2)],N3=[Math.cos(O8),-Math.sin(O8)],L3=[Z8[1]*-Math.sin(O8),Z8[2]*Math.cos(O8)-Z8[0]*-Math.sin(O8),-Z8[1]*Math.cos(O8)],m8=1/0,y8=-1/0,V3=1/0,R3=-1/0;for(let[j0,z0]of X){let k0=j0*N3[0]+z0*N3[1],w0=j0*L3[0]+z0*L3[2];m8=Math.min(m8,k0),y8=Math.max(y8,k0),V3=Math.min(V3,w0),R3=Math.max(R3,w0)}let T0=Math.max((R3-V3)*T2/o2,(y8-m8)*w1/g2),S0=T0*(1+b1*Math.abs(i8-E1));if(!D2||S0<D2.cost)D2={a:i8,cost:S0,extent:T0,cx:(m8+y8)/2,cy:(V3+R3)/2,xs:N3,up:L3}}let{xs:K8,up:f8,cx:W8}=D2,z8=D2.cy+(r2-t2)/2/V2*D2.extent,p8=K8[0]*f8[2]-K8[1]*f8[0],A8=new t1.Vector3((W8*f8[2]-K8[1]*z8)/p8,0,(K8[0]*z8-W8*f8[0])/p8);h2(A8,D2.a,q,D2.extent)}function $2(){if(x(""),M1()){J2([...S8,...X1],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let X=H.clientWidth/H.clientHeight;J2(L8,{pitch:59,from:-40,to:50,prefer:10,side:X<1?1.1:1.04,cost:X<1?0.001:0.003})}function M2(){let X=new URLSearchParams(location.hash.slice(1)),q=l1[X.get("place")]||X.get("place"),d=B6(location.hash);if(d)o3(d,"override"),i2.source="override";if(X.get("detail")==="lean"||X.get("detail")==="full")Q6(X.get("detail")==="lean");n.restore(X);let U1=X.get("at")?.split(",").map(Number),E1=X.get("orbit")?.split(",").map(Number);if(U1?.length===3&&E1?.length===3&&[...U1,...E1].every(Number.isFinite)&&E1[2]>0){x(A.has(q)?q:""),h2(new t1.Vector3(K(U1[0],P.info.bounds[0],P.info.bounds[2]),K(U1[1],-10,100),K(U1[2],P.info.bounds[1],P.info.bounds[3])),E1[0],E1[1],E1[2],K(E1[1],L0,20));return}if(X.get("view")==="avenue"){G2("avenue");return}if(X.get("view")==="thu"){G2("thu");return}if(X.get("view")==="pku"){G2("pku");return}if(X.get("view")==="all"){$2();return}if(A.has(q)){s2(q);return}$2()}function G2(X){if(x(""),X==="all"){$2();return}if(X==="avenue"){h2(new t1.Vector3(575,0,-950),0,64,Math.max(3470,850*H.clientHeight/H.clientWidth));return}if(M1()){let q=H.clientWidth<H.clientHeight;if(X==="thu")J2(X1,{pitch:55,from:-25,to:25,prefer:10,side:q?0.92:1.06,cost:0.002});else J2(S8,{pitch:q?60:55,from:-10,to:40,prefer:20,side:q?0.8:1.1,cost:0.002});return}if(X==="thu")h2(new t1.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*H.clientHeight/H.clientWidth));else h2(new t1.Vector3(-130,0,0),38,53,Math.max(1680,2540*H.clientHeight/H.clientWidth))}Q("campus-view").onchange=(X)=>{G2(X.target.value),X.target.value=""},u.onChange(Y2),P.onChange(Y2),S1.add(u.mesh,P.mesh);let q2=0;function u2(){if(q2++,M?.(q2===2?96:85,q2===2?"正在绘制首帧":"正在组装校园建筑"),q2===2){if(n.invalidate(),K1=!0,X2&&s===X2.id&&X2.view?.equals(I1.position)&&I1.zoom===X2.zoom)s2(X2.id)}f2(),Y2()}if(A1=P0(W1,e,Y2,u2,k,u.thematic,"art/3d/",D,(X)=>A.get(X)?.name),k1=P0(W1,H1,Y2,u2,k,P.thematic,"art/tsinghua/",D,(X)=>A.get(X)?.name),b=o5(W1,[{campus:"pku",models:V1.models,architecture:A1},{campus:"thu",models:G1.models,architecture:k1}],j1.height,Y2,()=>n.recast()),v=Y6(S1,[{campus:"pku",architecture:A1},{campus:"thu",architecture:k1}],j1.height,Y2),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:A1,thuArchitecture:k1,landmarks:b,streetLife:v,scene:S1,camera:I1,terrain:j1.height,catalogs:[V1,G1]};R=F5(S1,u,Y2,j1.height,N1,P.thematic);let V8=Z5();J=X5(S1,P,V8,Y2),Q5(R.roads,j1.height,P.info.bounds,P,Y5(),Y2),Promise.allSettled([N1.heavy,V8,a.loaded]).then(r0);let _,g=new Promise((X)=>{_=X});Promise.all([T3,g]).then(()=>{let X=[A1,k1].filter((q)=>q.inView(I1)).map((q)=>q.requestAppearance());return Promise.allSettled(X)}).then(i0),M?.(74,"正在组装校园建筑");{let X=new t1.WebGLRenderTarget(1,1);j.setRenderTarget(X),j.compileAsync(S1,I1).catch(()=>{}).finally(()=>X.dispose()),j.setRenderTarget(null)}let c=Q("zone-legend"),i=Q("zone-list"),q1=[[u,R.data.districts],[P,P.info.districts]].flatMap(([X,q])=>q.map((d,U1)=>{let E1=[1,3,5].map((b1)=>parseInt(d.color.slice(b1,b1+2),16)/255);X.thematic.zoneColors.value[U1].set(...E1);let w1=document.createElement("button");return w1.type="button",w1.textContent=d.name,w1.style.setProperty("--zone",d.color),i.append(w1),w1.setAttribute("aria-pressed","false"),w1.onclick=()=>{i.querySelectorAll("button").forEach((V2)=>V2.setAttribute("aria-pressed",String(V2===w1))),u.set("activeZone",-1),P.set("activeZone",-1),X.set("activeZone",U1+1),x("");let[b1,T2,g2,U2]=d.bounds,D2=new t1.Vector3((b1+g2)/2,j1.height(...d.center),(T2+U2)/2);h2(D2,0,64,Math.max((g2-b1)*H.clientHeight/H.clientWidth,U2-T2)*1.28+35)},{name:d.name,pt:new t1.Vector3(d.center[0],j1.height(...d.center)+2,d.center[1])}}));function C1(){j1.set("activeZone",0),i.querySelectorAll("button").forEach((X)=>X.setAttribute("aria-pressed","false")),$2()}Q("drive-arrows").onchange=(X)=>{R.guide.visible=X.target.checked,J.guide.visible=X.target.checked,Y2()},Q("zone-all").onclick=C1,Q("districts").onchange=(X)=>{let q=X.target.checked;if(c.hidden=!q,j1.set("districtView",q),m1.zones=q?q1:null,q)C1();P2(),Y2()};let v1=new t1.BufferGeometry,B2=[];for(let[X,q]of l.points)B2.push(X,j1.height(X,q)+0.15,q);v1.setAttribute("position",new t1.Float32BufferAttribute(B2,3));let p1=new t1.Points(v1,new t1.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));p1.visible=!1,p1.renderOrder=3,S1.add(p1),new ResizeObserver(()=>{C(),g8()}).observe(H),$8(()=>{g8(),f2(),Y2()});function a1(X,q=0){h2(w.target.clone(),W(w.getAzimuthalAngle())+X,90-W(w.getPolarAngle())+q,r1(),90-W(w.maxPolarAngle))}function A2(X){I1.zoom=K(I1.zoom*X,w.minZoom,w.maxZoom),I1.updateProjectionMatrix(),w.update(),K2()}L.onchange=()=>{let X=L.value;if(Q("find-place").value)Q("find-place").value="",H3();X?s2(X):$2()},Q("fit").onclick=$2,Q("north").onclick=()=>a1(-W(w.getAzimuthalAngle())),Q("plus").onclick=()=>A2(1.35),Q("minus").onclick=()=>A2(0.7407407407407407),Q("turn-left").onclick=()=>a1(-45),Q("turn-right").onclick=()=>a1(45);let H2=Q("map-layers"),n1=Q("layers-button"),D8;function I8(X){if(k3(H2,n1,X),!X)return;let q=A.get(s),d=Q("place-evidence");if(d.replaceChildren(),!q?.source)return;D8??=fetch("data/appearance-references.json").then((U1)=>{if(!U1.ok)throw Error(U1.status);return U1.json()}).catch(()=>{return D8=null,{}}),D8.then((U1)=>{let E1=U1[q.id];if(!E1||s!==q.id||H2.hidden||!d.isConnected)return;let w1=document.createElement("p");if(w1.textContent=E1.note+" ",E1.url){let b1=document.createElement("a");b1.href=E1.url,b1.target="_blank",b1.rel="noreferrer",b1.textContent="复核资料",w1.append(b1)}d.querySelector("[data-appearance]")?.remove(),w1.dataset.appearance="",d.append(w1)}),d.append(document.createTextNode(q.name+(q.heightNote?" · "+q.heightNote:"")+"。"+(q.formNote||"")+" "));for(let[U1,E1]of[[q.source,"位置来源"],[q.guide,q.heightNote?"标高依据":"校方导览"],[q.formSource,"立面资料"]]){if(!U1||!/^https?:/.test(U1))continue;let w1=document.createElement("a");w1.href=U1,w1.target="_blank",w1.rel="noreferrer",w1.textContent=E1,d.append(w1," ")}}n1.onclick=()=>I8(n1.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(X)=>{if(!H2.hidden&&!H2.contains(X.target)&&!n1.contains(X.target)&&!(z3()&&X.target.closest("#orbit-canvas,#pins"))&&!X.target.closest(".zoom,.orientation"))I8(!1)}),n1.addEventListener("keydown",(X)=>{if(X.key==="Escape")I8(!1)}),H2.addEventListener("keydown",(X)=>{if(X.key==="Escape")I8(!1),n1.focus()});function P2(){let X=Number(Q("basemap").value),q=X===0,d=q&&!m1.contours;Q("terrain-note").hidden=!m1.contours,m1.flat=!d,n.physical(d&&!Q("districts").checked&&!H2.querySelector("[data-layer=canopyHeights]").checked&&!H2.querySelector("[data-layer=compareWater]").checked),j1.set("baseline",X),W1.visible=d;let U1=H2.querySelector("[data-layer=roads]").checked;if(R.roads.visible=q&&U1,J.roads.visible=d&&U1,R.sports.visible=q,J.sports.visible=d,a.group.visible=d&&Q("trees").checked,Q("trees").disabled=!d,Q("outline-control").hidden=q,Q("baseline-credit").hidden=q,Q("raster-credit").hidden=q,Q("raster-credit").textContent=X===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",X===3)Q("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(X===1)Q("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(X===2)Q("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";Y2()}Q("source-photo").addEventListener("click",()=>{let{x:X,z:q}=w.target,d=Math.max(55,Math.min(650,r1()*0.54)),U1=[116.304+(X-d)/85403.82,39.992-(q+d)/111034.48,116.304+(X+d)/85403.82,39.992-(q-d)/111034.48],E1=new URLSearchParams({bbox:U1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});Q("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+E1}),Q("imagery-link").addEventListener("click",()=>{let{x:X,z:q}=w.target,d=new URL("https://www.arcgis.com/apps/mapviewer/index.html");d.search=new URLSearchParams({basemap:"satellite",center:[116.304+X/85403.82,39.992-q/111034.48].map((U1)=>U1.toFixed(6)).join(","),level:"18"}),Q("imagery-link").href=d.href}),Q("basemap").onchange=P2,Q("outlines").onchange=(X)=>{j1.set("outlines",X.target.checked),Y2()},Q("trees").onchange=P2,Q("name-density").onchange=(X)=>{m1.density=X.target.value,Y2()},Q("history-trees").onchange=(X)=>{p1.visible=X.target.checked,Q("history-legend").hidden=!p1.visible,Y2()},Q("coordinates").onchange=(X)=>{m1.coordinates=X.target.checked,Q("ground-readout").hidden=!X.target.checked,Q("map-centre").hidden=!X.target.checked,Y2()},Q("laser-points").onchange=(X)=>{m1.laser=X.target.checked,Y2()};for(let X of H2.querySelectorAll("[data-layer]"))X.onchange=()=>{let q=X.dataset.layer;if(j1.set(q,X.checked),q==="roads")R.roads.visible=X.checked&&Number(Q("basemap").value)===0,J.roads.visible=R.roads.visible&&!m1.contours;if(q==="contours")m1.contours=X.checked,Q("height-legend").hidden=!X.checked,P2();if(q==="canopyHeights"||q==="compareWater")P2();if(q==="canopyHeights")Q("canopy-legend").hidden=!X.checked;if(q==="compareWater")Q("water-legend").hidden=!X.checked;Y2()};Q("contour-step").onchange=(X)=>{m1.interval=Number(X.target.value),j1.set("interval",m1.interval),H2.querySelector("[data-layer=contours]").checked=!0,j1.set("contours",!0),m1.contours=!0,Q("height-legend").hidden=!1,P2(),Y2()};let y2=Q("find-place"),J8=[...L.options].filter((X)=>X.value),Y3=new Map(J8.map((X)=>[X.value,X])),Q3=(X)=>!!r8.find((q)=>q.place===X||q.replaces.includes(X)||q.clip?.model===X)||!!A.get(X)?.members?.some((q)=>r8.some((d)=>d.replaces.includes(q))),B3=G6(J8.map((X)=>A.get(X.value)||{id:X.value,name:X.textContent}),{landmark:Q3,featured:(X)=>c1.has(X.id)||!!X.major,locate:(X)=>{let q=R1.get(X.id),d=q?q.origin:i1.anchor(X);return q?[d[0],d[2]]:[d.x,d.z]}}),u1=(X,q,d)=>{let U1=!1;for(let E1=0,w1=X.length-1;E1<X.length;w1=E1++){let[b1,T2]=X[E1],[g2,U2]=X[w1];if(T2>d!==U2>d&&q<(g2-b1)*(d-T2)/(U2-T2)+b1)U1=!U1}return U1},F2=()=>{let{x:X,z:q}=w.target;return{campus:u1(X1,X,q)?"thu":"pku",at:[X,q]}},v8={thu:"清华",pku:"北大"},j8=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),N2=Q("place-matches"),b8=new Map(J8.map((X)=>[X,X.parentElement])),n8=!1;function $3(X){if(!X)return;if(y2.value="",N2.hidden=!0,H3(),s2(X.value),y2.blur(),N2.contains(document.activeElement))H.focus({preventScroll:!0})}function H3(){let X=y2.value.trim().toLowerCase(),q=F2(),d=X?B3(X,q).map((E1)=>Y3.get(E1.id)):J8,U1=X?[]:o().map((E1)=>Y3.get(E1)).filter(Boolean);if(!N2.hidden)N2.hidden=!X&&!U1.length;if((X||U1.length)&&document.activeElement===y2){N2.replaceChildren();let E1=new Map;if(!X)E1.set("最近",U1);for(let w1 of X?d.slice(0,8):[]){let b1=A.get(w1.value)?.campus==="thu"?"thu":"pku",T2=b8.get(w1).label,g2=b1===q.campus||T2.includes(v8[b1])?T2:T2+" · "+v8[b1];if(!E1.has(g2))E1.set(g2,[]);E1.get(g2).push(w1)}for(let[w1,b1]of E1){let T2=document.createElement("div");T2.className="match-section",T2.setAttribute("role","presentation"),T2.textContent=w1,N2.append(T2);for(let g2 of b1){let U2=document.createElement("button");U2.type="button",U2.title=g2.textContent,U2.setAttribute("aria-label",g2.textContent+"，"+w1);let D2=document.createElement("i"),V2=document.createElement("span"),r2=document.createElement("b");D2.className="match-glyph",D2.setAttribute("aria-hidden","true"),D2.innerHTML=u0(g2.textContent,b8.get(g2).label),r2.textContent=g2.textContent,V2.append(r2),U2.append(D2,V2),U2.onclick=()=>$3(g2),N2.append(U2)}}if(X&&!d.length){let w1=document.createElement("p");w1.textContent="没有匹配的地点",N2.append(w1)}if(!j8.matches){let w1=y2.closest(".location");N2.style.top=w1.offsetTop+w1.offsetHeight+8+"px",N2.style.left=w1.offsetLeft+"px",N2.style.width=Math.max(w1.offsetWidth,340)+"px"}N2.hidden=!1}if(!j8.matches||n8){if(X||n8){for(let E1 of d1.values())E1.replaceChildren();for(let E1 of j8.matches?J8:d)b8.get(E1).append(E1)}n8=!!X&&!j8.matches,L.options[0].textContent=X&&!d.length?"没有匹配的地点":"浏览校园",L.value=n8?"":s}return d[0]}function C0(){if(j8.matches&&document.activeElement===y2)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",C0),y2.onfocus=()=>{C0(),H3()},y2.oninput=H3,y2.onkeydown=(X)=>{if(X.isComposing)return;if(X.key==="Enter")$3(H3()),X.preventDefault();if(X.key==="ArrowDown"&&!N2.hidden)X.preventDefault(),N2.querySelector("button")?.focus();if(X.key==="Escape")N2.hidden=!0,y2.blur()};let R0=(X)=>{if(!N2.contains(X.relatedTarget)&&X.relatedTarget!==y2)N2.hidden=!0};y2.addEventListener("focusout",R0),N2.addEventListener("focusout",R0),N2.onkeydown=(X)=>{if(X.key==="Escape"){y2.focus(),N2.hidden=!0;return}if(X.key==="ArrowDown"||X.key==="ArrowUp"){X.preventDefault();let q=[...N2.querySelectorAll("button")],d=q.indexOf(X.target);(X.key==="ArrowDown"?q[d+1]:q[d-1]||y2)?.focus()}},j8.addEventListener("change",()=>{N2.hidden=!0,H3()});let a8=null;U.addEventListener("pointerdown",(X)=>{a8=X.isPrimary&&X.button===0&&!X.shiftKey?[X.clientX,X.clientY]:null}),U.addEventListener("pointercancel",()=>a8=null),U.addEventListener("pointermove",(X)=>{if(a8&&Math.hypot(a8[0]-X.clientX,a8[1]-X.clientY)>4)a8=null});function q0(X,q){if(!K1||!W1.visible)return;let d=U.getBoundingClientRect();S.set((X-d.left)/d.width*2-1,1-(q-d.top)/d.height*2),E.setFromCamera(S,I1);let U1=[A1.pick(E),k1.pick(E),b.pick(E)].filter(Boolean).sort((E1,w1)=>E1.distance-w1.distance)[0];if(U1)s2(U1.id)}U.addEventListener("pointerup",(X)=>{if(a8)q0(X.clientX,X.clientY);a8=null});let D6=v0(U,{read:()=>({x:w.target.x,z:w.target.z,heading:W(w.getAzimuthalAngle()),pitch:90-W(w.getPolarAngle()),span:r1()}),apply:(X)=>h2(new t1.Vector3(X.x,w.target.y,X.z),X.heading,X.pitch,X.span),limits:()=>({min:200/w.maxZoom,max:200/w.minZoom}),fixed:()=>T,start:()=>w.dispatchEvent({type:"start"}),end:()=>w.dispatchEvent({type:"end"}),pick:q0});return window.addEventListener("keydown",(X)=>{if(!D()||X.target.closest?.("select,input,a,button")||X.ctrlKey||X.metaKey)return;switch(X.key){case"ArrowLeft":a1(-10);break;case"ArrowRight":a1(10);break;case"ArrowUp":a1(0,5);break;case"ArrowDown":a1(0,-5);break;case"+":case"=":A2(1.25);break;case"-":A2(0.8);break;case"Home":$2();break;default:return}X.preventDefault()}),U.addEventListener("webglcontextlost",(X)=>{X.preventDefault(),O1.lose()}),U.addEventListener("webglcontextrestored",()=>O1.restore()),{resume(X){let q=new URLSearchParams(location.search).get("pixel")==="1",d=q&&new URLSearchParams(location.search).get("panel")==="weather"&&(!Z1||X);T=q,w.enableRotate=!T,$.classList.toggle("fixed-projection",T),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",T);for(let E1 of $.querySelectorAll("nav a"))if(E1.dataset.resume===(T?"pixel":"orbit"))E1.setAttribute("aria-current","page");else E1.removeAttribute("aria-current");if(T)P1(!1);else P1(Q("rotate-mode").getAttribute("aria-pressed")==="true");if(Q("north").disabled=T,T)document.title="云上校园 · 等距模式";if(n.resume(),C(),g8(),!Z1)h2(new t1.Vector3,40,34,320),Z1=!0,X=!0;if(X)M2();if(_(),d&&Q("env-panel").hidden)Q("env-button").click();w2(),f2(),Y2()},suspend(){if(D6.cancel(),n.suspend(),Q1.release(),I2.release(),clearTimeout(l2),k2=!1,$.classList.remove("manipulating"),b?.motion(!1),n.motion(!1),clearTimeout(Q2),clearTimeout(y1),y1=0,cancelAnimationFrame(x1),x1=0,I8(!1),Q("env-button").getAttribute("aria-expanded")==="true")Q("env-button").click()},flush:w2}}export{d9 as mountOrbit};
