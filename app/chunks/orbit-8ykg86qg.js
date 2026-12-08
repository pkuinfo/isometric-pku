import{a as n8,b as u0,c as Y6,d as B6,e as H6,f as M6,g as N6}from"./app-mnbkwz3q.js";import{la as h3,ma as C8,na as u2,oa as K6}from"./app-hfxnr8w7.js";import{pa as a3,qa as B5,ra as O3,sa as Z3,ua as J3,va as t3}from"./app-3k7vrh9e.js";import{Ja as j3,Ka as G3,La as o2,Ma as F2,Na as Z6,Oa as l3,Pa as $8,Qa as X6,Ra as Q6,Ta as z3}from"./app-4c34shaw.js";import{rc as i}from"./app-ch9kdhag.js";function w0($,J,X,N,A){let K=X.heading*Math.PI/180,H=X.span/A,B=($-N/2)*H,U=(J-A/2)*H/Math.sin(X.pitch*Math.PI/180);return[B*Math.cos(K)+U*Math.sin(K),U*Math.cos(K)-B*Math.sin(K)]}function g0([$,J]){let X=J.x-$.x,N=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(X,N)),angle:Math.atan2(N,X)}}function V6($,J,X){if(X)return"transform";let[N,A]=J.map((B,U)=>({x:B.x-$[U].x,y:B.y-$[U].y})),K=Math.hypot(N.x+A.x,N.y+A.y)/2,H=Math.hypot(N.x-A.x,N.y-A.y)/2;if(K>=5&&K>H*1.4&&N.x*A.x+N.y*A.y>0)return"orbit";if(H>=5)return"transform";return null}function G6($,J,X,N,A,K,H,B){let U={...$},V=J[0],D=X[0];if(X.length===2){if(V=g0(J),D=g0(X),N==="orbit")return U.heading-=(D.x-V.x)*0.3,U.pitch=Math.max(20,Math.min(65,$.pitch-(D.y-V.y)*0.22)),U;U.span=Math.min(B.max,Math.max(B.min,$.span*V.distance/D.distance));let W=D.angle-V.angle;if(!A)U.heading+=Math.atan2(Math.sin(W),Math.cos(W))*180/Math.PI}let Q=w0(V.x,V.y,$,K,H),M=w0(D.x,D.y,U,K,H);return U.x+=Q[0]-M[0],U.z+=Q[1]-M[1],U}function x0($,{read:J,apply:X,limits:N,fixed:A,start:K,end:H,pick:B}){let U=new Map,V=[],D=[],Q=null,M=null,W=0,L=()=>Array.from(U.values());function O(){if(cancelAnimationFrame(W),W=0,!U.size||U.size>2)return;let g=L();if(g.every((q,r)=>q.x===V[r].x&&q.y===V[r].y))return;if(g.length===2){let q=V6(D,g,A());if(q)Q=q,D=g;if(!Q)return}if(g.length===1&&M)return;X(G6(J(),V,g,Q,A(),$.clientWidth,$.clientHeight,N())),V=g}function S(){V=L(),D=V,Q=null}function R(g){let q=$.getBoundingClientRect();return{x:g.clientX-q.left,y:g.clientY-q.top}}function I(g){if(g.pointerType!=="touch")return;g.stopImmediatePropagation(),O();let q=R(g);if(M=U.size===0?q:null,!U.size)K();U.set(g.pointerId,q),$.setPointerCapture(g.pointerId),S()}function E(g){if(!U.has(g.pointerId))return;g.stopImmediatePropagation();let q=R(g);if(M&&Math.hypot(M.x-q.x,M.y-q.y)>4)M=null;if(U.set(g.pointerId,q),!W)W=requestAnimationFrame(O)}function T(g){if(!U.has(g.pointerId))return;if(g.stopImmediatePropagation(),g.type==="pointerup")E(g);else M=null;if(O(),U.delete(g.pointerId),S(),!U.size){if(H(),M)B(g.clientX,g.clientY)}M=null}function j(){cancelAnimationFrame(W),W=0,M=null;let g=[...U.keys()];U.clear(),S();for(let q of g)if($.hasPointerCapture(q))$.releasePointerCapture(q);if(g.length)H()}for(let[g,q]of Object.entries({pointerdown:I,pointermove:E,pointerup:T,pointercancel:T,lostpointercapture:T}))$.addEventListener(g,q,!0);return window.addEventListener("blur",j),{cancel:j}}import*as x2 from"three";import*as A2 from"three";var E1={envSun:{value:new A2.Vector3(0,1,0)},envBeam:{value:new A2.Vector3(1,1,1)},envSky:{value:new A2.Vector3(0.7,0.7,0.7)},envGround:{value:new A2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new A2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new A2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new A2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new A2.Vector4},envPhenology:{value:new A2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new A2.Vector3},envGlow:{value:new A2.Vector3},envFocus:{value:new A2.Vector3},envEye:{value:new A2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new A2.Matrix4},envNearInfo:{value:new A2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new A2.Matrix4},envTopInfo:{value:new A2.Vector4(640,200,0,0)},envHeightMask:{value:0}},U6=[0.085,0.16,0.33],D6=[0.05,0.06,0.07];function o3($,J){let X=Math.max($,-3),N=1/(Math.sin(X*Math.PI/180)+0.15*Math.pow(X+3.885,-1.253));return U6.map((A,K)=>Math.exp(-(A+D6[K]*(1+4*J))*N))}var b0=($,J,X)=>{return $=Math.min(1,Math.max(0,($-J)/(X-J))),$*$*(3-2*$)},n3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function i3({alt:$,cloud:J,rain:X,snow:N,haze:A,day:K,twilight:H,daylight:B}){let U=(o,d)=>Math.exp(-(((K-o)/d)**2)),V=U(205,60),D=U(15,50)+U(365,50),Q=0.08+0.1*V-0.03*D+0.6*A+0.15*X,M=o3(60,Q),W=o3(Math.max($,-1),Q).map((o,d)=>(o/M[d])**0.6),L=o3(Math.max($,6),Q).map((o,d)=>(o/M[d])**0.6),O=n3(L),S=[1.42,0.88,0.47],R=1-b0($,-1,7),I=L.map((o,d)=>o/O*(1-R)+S[d]*R),E=b0($,-1,0.6),T=Math.max(n3(W),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),j=0.92+0.06*B,g=I.map((o)=>j*o*T*E*(1-J*0.94)),q=J*H*(0.3+0.08*B-0.07*X+0.06*N),r=(0.72-0.14*B*(1-J))*(1-J)+J,y=[(0.46+0.1*H+0.3*B)*r+q,(0.55+0.09*H+0.255*B)*r+q*0.97,(0.69+0.03*H+0.22*B)*r+q*0.9],J1=n3(y),Z1=Math.min(1,Q*0.9+A*0.6);y=y.map((o,d)=>o*(1-Z1)+J1*[1.03,1,0.96][d]*Z1);let f=y.map((o,d)=>o*[0.7,0.66,0.56][d]+g[d]*0.16*[1,0.96,0.88][d]);return{beam:g,sky:y,ground:f}}function v0($,J,X){let N=null,A=0,K=new A2.OrthographicCamera;K.layers.set(2);let H=new A2.Color(16777215);return{render(B,U,V,D){if(A!==V)N?.dispose(),N=new A2.WebGLRenderTarget(V,V,{minFilter:A2.NearestFilter,magFilter:A2.NearestFilter,generateMipmaps:!1}),A=V;let Q=new A2.Box3().setFromPoints(U),M=Q.getCenter(new A2.Vector3);K.position.set(M.x,Q.max.y+10,M.z),K.up.set(0,0,-1),K.lookAt(M.x,Q.min.y,M.z),K.updateMatrixWorld();let W=Math.max(Q.max.x-Q.min.x,Q.max.z-Q.min.z);Object.assign(K,{left:-W/2,right:W/2,top:W/2,bottom:-W/2,near:1,far:Q.max.y-Q.min.y+20}),K.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),J.envTopInfo.value.set(W,K.far-K.near,0,0);let{background:L,overrideMaterial:O}=B,S=$.getRenderTarget();B.background=H,B.overrideMaterial=X;let R=(I)=>{$.setRenderTarget(I),$.render(B,K)};if(D)D(N,R);else R(N);$.setRenderTarget(S),B.overrideMaterial=O,B.background=L,J.envTop.value=N.texture},dispose(){N?.dispose(),J.envTop.value=null}}}var t2=`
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
`;var I6=40;function f0($,J,X){let N=new x2.Scene,A=new x2.Camera,K=new x2.Frustum,H=new x2.Matrix4,B=J.map(([E,T])=>new x2.Box3(new x2.Vector3(E,-12,T),new x2.Vector3(E+64,20,T+64))),U=matchMedia("(prefers-reduced-motion: reduce)"),V={...E1,frame:{value:null},crop:{value:new x2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new x2.Matrix4},upUV:{value:new x2.Vector2},ceiling:{value:1},texel:{value:new x2.Vector2(1,1)}},D=new x2.Vector4,Q=new x2.ShaderMaterial({uniforms:V,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),M=new x2.Mesh(new x2.PlaneGeometry(2,2),Q);M.frustumCulled=!1,N.add(M);let W,L;function O(){clearTimeout(W),cancelAnimationFrame(L)}function S(){if(document.hidden||!V.frame.value)return;if(V.seconds.value=performance.now()/1000,$.render(N,A),V.waves.value>0&&!U.matches)W=setTimeout(()=>{L=requestAnimationFrame(S)},40)}function R(E){return E.updateMatrixWorld(),K.setFromProjectionMatrix(H.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse)),B.some((T)=>K.intersectsBox(T))}function I(){if(O(),!document.hidden)X()}return U.addEventListener("change",I),document.addEventListener("visibilitychange",I),{reach(E){return E.updateMatrixWorld(),D.set(0,1,0,0).applyMatrix4(E.matrixWorldInverse),2*I6*Math.abs(D.y)},eligible(E){return!U.matches&&!document.hidden&&R(E)},present(E,T,j){O(),V.frame.value=T.texture,V.crop.value.copy(T.crop),V.ceiling.value=T.ceiling??1;let g=T.texture.image;if(g?.width)V.texel.value.set(1/g.width,1/g.height);V.waves.value=j,V.toWorld.value.multiplyMatrices(E.matrixWorld,E.projectionMatrixInverse),D.set(0,1,0,0).applyMatrix4(E.matrixWorldInverse).applyMatrix4(E.projectionMatrix),V.upUV.value.set(D.x*0.5,D.y*0.5),S()},stop:O,release(){O(),V.frame.value=null}}}var F8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",L6={gate:F8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:F8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:F8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:F8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:F8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:F8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:F8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:F8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:F8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:F8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:F8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:F8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:F8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},_6=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function A6($="",J=""){for(let X of[$,J])for(let[N,A]of _6)if(A.test(X))return N;return"pin"}function y0($,J){return L6[A6($,J)]}function h0($,J,X){let[N,A,K,H]=u0.bounds,B=360,U=J.getAzimuthalAngle(),V=J.getPolarAngle(),D=Math.sin(U),Q=Math.cos(U),M=Math.max(0.1,Math.cos(V)),W=Math.sin(V)/M,L=($.right-$.left)/($.top-$.bottom),O=L*Math.abs(Q)+Math.abs(D)/M,S=L*Math.abs(D)+Math.abs(Q)/M,R=Math.min((K-N-720)/O,(H-A-720)/S),I=Math.min(($.top-$.bottom)/$.zoom,R),E=J.target,T=(o,d,P)=>Math.max(d,Math.min(P,o));E.y=T(E.y,-10,100);let j=I*O/2,g=I*S/2,q=E.y*W*D,r=E.y*W*Q;E.x=T(E.x,Math.max(X[0],N+360+j+q),Math.min(X[2],K-360-j+q)),E.z=T(E.z,Math.max(X[1],A+360+g+r),Math.min(X[3],H-360-g+r));let y=I*0.65*W+500,J1=Math.max(3600,y+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(J1).add(E);let Z1=($.top-$.bottom)/I,f=J1+y+400;if(Math.abs($.zoom-Z1)>0.0000000001||Math.abs($.far-f)>0.001)$.zoom=Z1,$.far=f,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as H8 from"three";function p0($){let J=new H8.OrthographicCamera,X=new H8.Matrix4,N=new H8.Matrix4,A=new H8.Vector2,K=new H8.Vector4,H={texture:null,crop:K,drawn:!1,ceiling:1},B=new Map,U=null,V="",D=!1,Q=!1,M=[0,0,0,0],W=[],L=new H8.Vector3;function O(R,I){let E=1/0,T=1/0,j=-1/0,g=-1/0;for(let q of W)for(let r=0;r<8;r++){L.set(r&1?q.max.x:q.min.x,r&2?q.max.y:q.min.y,r&4?q.max.z:q.min.z).applyMatrix4(N);let y=(L.x+1)/2*R,J1=(L.y+1)/2*I;E=Math.min(E,y),T=Math.min(T,J1),j=Math.max(j,y),g=Math.max(g,J1)}return E=Math.max(M[0],Math.floor(E)-2),T=Math.max(M[1],Math.floor(T)-2),j=Math.min(M[2],Math.ceil(j)+2),g=Math.min(M[3],Math.ceil(g)+2),j>E&&g>T?[E,T,j-E,g-T]:null}function S(R){X.copy(N).multiply(R.matrixWorld).multiply(R.projectionMatrixInverse);let I=X.elements;K.set(I[0],I[5],(1+I[12]-I[0])/2,(1+I[13]-I[5])/2)}return{get damageDraw(){return Boolean(H.damageDraw)},invalidate(){D=!1,W.length=0},damage(R){if(!D)return;for(let I of R)W.push(I.clone())},get scissored(){return M[2]-M[0]<(U?.width||0)||M[3]-M[1]<(U?.height||0)},release(){for(let R of B.values())R.dispose();B.clear(),U=null,V="",H.texture=null,D=!1},capture(R,I,E=1,T=4,j=0){if(R.updateMatrixWorld(),$.getDrawingBufferSize(A),E<1)A.set(Math.max(1,Math.round(A.x*E)),Math.max(1,Math.round(A.y*E)));T=Math.min(T,$.capabilities.maxSamples);let g=E+"/"+T;if(g!==V)V=g,D=!1,U=B.get(V)||null;H.drawn=!1;let q=0.87,r=Math.ceil(A.y*(1/q-1)/2),y=j?Math.ceil(A.y*0.75):0,J1=(R.top-R.bottom)/R.zoom/A.y,Z1=j?Math.min(r+y,Math.max(r,Math.ceil(j/J1))):0,f=A.x+2*Math.ceil(A.x*(1/q-1)/2),o=A.y+2*r+y;if(!U){U=new H8.WebGLRenderTarget(f,o,{minFilter:H8.LinearFilter,magFilter:H8.LinearFilter,generateMipmaps:!1,samples:T}),B.set(V,U);for(let[W1,B1]of B)if(B.size>2&&B1!==U)B1.dispose(),B.delete(W1)}else if(U.width!==f||U.height!==o)U.setSize(f,o),D=!1;if(D)S(R);if(D)K.z=Math.round(K.z*f)/f,K.w=Math.round(K.w*o)/o;let d=K.z*f,P=K.w*o,Q1=d+K.x*f,X1=Math.min(o,P+K.y*o+Z1),Y1=16,P1=!D||J.quaternion.angleTo(R.quaternion)>0.000001||Math.abs(K.x*f/A.x-1)>0.00001||Math.abs(K.y*o/A.y-1)>0.00001;if(P1||d<M[0]+(j&&M[0]>0?Y1:0)-0.001||P<M[1]-0.001||Q1>M[2]-(j&&M[2]<f?Y1:0)+0.001||X1>M[3]+0.001||P+K.y*o>M[3]+0.001){J.copy(R),J.left*=f/A.x,J.right*=f/A.x;let W1=R.top+R.bottom+y*(R.top-R.bottom)/A.y/R.zoom,B1=(R.top-R.bottom)*(A.y+2*r+y)/A.y/2;J.top=W1/2+B1,J.bottom=W1/2-B1,J.updateProjectionMatrix(),J.updateMatrixWorld(),N.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let b1=(f-A.x)/2,S1=Q&&P1,q1=j?Math.min(o,2*r+A.y+Z1):o;if(S1)M.splice(0,4,Math.max(0,b1-(j?Y1:0)),r,Math.min(f,b1+A.x+(j?Y1:0)),j?q1:r+A.y);else M.splice(0,4,0,0,f,q1);let $2=$.getRenderTarget();U.scissor.set(M[0],M[1],M[2]-M[0],M[3]-M[1]),U.scissorTest=S1,$.setRenderTarget(U);try{I(J)}finally{U.scissorTest=!1,U.scissor.set(0,0,f,o),$.setRenderTarget($2)}D=!0,H.drawn=!0,W.length=0,S(R),Q=!0}else if(W.length){let W1=O(f,o);if(W.length=0,W1){let B1=$.getRenderTarget();U.scissor.set(...W1),U.scissorTest=!0,$.setRenderTarget(U),H.damageDraw=!0;try{I(J)}finally{H.damageDraw=!1,U.scissorTest=!1,U.scissor.set(0,0,f,o),$.setRenderTarget(B1)}H.drawn=!0}Q=!1}else Q=!1;return H.texture=U.texture,H.ceiling=M[3]/o,H}}}import*as h2 from"three";import*as c0 from"three";var m0={"art/3d/campus-first.bin.gz":{revision:"fef7eb6003a85723",scale:0.06,sha:"cb7c6726fcf81b6b",source:"art/3d/catalog.json",triangles:29177},"art/3d/geography-first.webp":{revision:"196b61d0c6010a53",sha:"5616a4f74312468a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"728b6ab0cd5db4f4",sha:"aa4312e76a170ebc",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"333e2278e7405dc2",sha:"0cb1b29662bbbfe5",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"efbaf5ba8fd248d2",sha:"f39c41cf124ed50b",source:"art/tsinghua/terrain.dat"}};function K8($,J){let X=globalThis.campusEarly,N=X?.get($);if(N)return X.delete($),N;return fetch($,J)}function s3($){let J=m0[$]?.revision;return J?$+"?v="+J:$}function N3($){let J=s3($);return globalThis.campusEarly?.has(J)?J:null}function q3(){let $;return{promise:new Promise((X)=>{$=X}),open:$}}var d0=q3(),l0=q3(),o0=q3(),R3=d0.promise,v8=l0.promise,P6=o0.promise;function n0(){l0.open()}var $3=v8.then(()=>r8()),i0=q3(),W3=i0.promise.then(()=>r8());function s0(){i0.open()}function r0(){d0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function a0(){o0.open()}var r8=()=>P6.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function O6($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let X=URL.createObjectURL($);try{let N=new Image;return N.src=X,await N.decode(),N}finally{URL.revokeObjectURL(X)}}async function e2($,{priority:J,cache:X,flipY:N=!1}={}){let A={...J&&{priority:J},...X&&{cache:X}},K=await(J||X?fetch($,A):K8($));if(!K.ok)throw Error($+" "+K.status);let H=await O6(await K.blob(),N),B=new c0.Texture(H);return B.flipY=N&&!(globalThis.ImageBitmap&&H instanceof ImageBitmap),B.needsUpdate=!0,B}import*as U8 from"three";function T3($,J,X,N){let A=X.reduce((L,O)=>L+O.position.length/3,0),K=Object.fromEntries(Object.entries(N).map(([L,O])=>[L,new Float32Array(A*O)])),H=Object.fromEntries(Object.entries(K).map(([L,O])=>[L,new U8.BufferAttribute(O,N[L])])),B=()=>{let L=new U8.BufferGeometry;for(let[O,S]of Object.entries(H))L.setAttribute(O,S);return L},U=[],V=K.position,D=new U8.Vector3,Q=0;for(let L of X){let O=L.position.length/3;for(let[E,T]of Object.entries(K))T.set(L[E],Q*N[E]);let S=B();S.setDrawRange(Q,O);let R=S.boundingBox=new U8.Box3;for(let E=Q;E<Q+O;E++)R.expandByPoint(D.fromArray(V,E*3));S.boundingSphere=R.getBoundingSphere(new U8.Sphere);let I=new U8.Mesh(S,J);$.add(I),U.push(I),Q+=O}let M=B();M.boundingBox=U.reduce((L,O)=>L.union(O.geometry.boundingBox),new U8.Box3),M.boundingSphere=M.boundingBox.getBoundingSphere(new U8.Sphere);let W=new U8.Mesh(M,J);return W.visible=!1,$.add(W),{setWide(L){if(W.visible===L)return;W.visible=L;for(let O of U)O.visible=!L}}}var r3=null;function t0($){r3=$}function h8($,J){if(!r3){J();return}let X=!1,N=()=>{if(!X)X=!0,J()};r3($).then(N,N)}var p8=-1,S3=-0.5,e0=2.5;var $5="art/tsinghua/";async function P3($){return u2($5+$+".json",{options:{cache:"no-cache"},fetcher:K8})}async function J5(){await v8;let[$,J,X]=await Promise.all([u2($5+"street-mesh.bin.gz",{read:"blob"}),P3("field-lines"),P3("oneway")]),N=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(N.length%7)throw Error("Incomplete regional pavement mesh");return{packed:N,lines:J,directions:X}}function Z5($,J,X,N){let A=new h2.Group,K=new Map,H=null,B=!1,U=()=>new h2.BufferGeometry().setAttribute("position",new h2.Float32BufferAttribute([],3)),V=new h2.Mesh(U(),new h2.MeshBasicMaterial({color:14737102,side:h2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1})),D=new h2.Mesh(U(),new h2.MeshBasicMaterial({color:16772013,side:h2.DoubleSide}));D.visible=!1,A.add(D),$.add(A,V),Promise.all([X,r8()]).then(([M])=>Q(M)).catch((M)=>console.error("Regional streets",M));function Q({packed:M,lines:W,directions:L}){let O=new h2.ShaderMaterial({uniforms:J.thematic,side:h2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${t2}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let I=0;I<M.length;I+=7){let E=M[I+6],T=Math.floor(M[I]/24000)+","+Math.floor(M[I+1]/24000);if(!K.has(T))K.set(T,{pos:[],kind:[]});let j=K.get(T);for(let g=0;g<3;g++){let q=M[I+g*2]/100,r=M[I+g*2+1]/100,y=E===1?0.19:E===2?0.11:E===3?0.13:0.23+(E-4)*0.035;j.pos.push(q,J.height(q,r)+y,r),j.kind.push(E)}}if(K.size)H=T3(A,O,[...K.values()].map((I)=>({position:I.pos,roadType:I.kind})),{position:3,roadType:1}),H.setWide(B),A.traverse((I)=>{if(I.isMesh)I.renderOrder=S3});let S=[];for(let I of W)for(let E=1;E<I.length;E++){let J1=function(Z1,f){let o=T[0]+(j[0]-T[0])*Z1+q*f,d=T[1]+(j[1]-T[1])*Z1+r*f;return[o,J.height(o,d)+0.06,d]},T=I[E-1],j=I[E],g=Math.hypot(j[0]-T[0],j[1]-T[1]);if(g<0.01)continue;let q=(j[1]-T[1])*0.09/g,r=(T[0]-j[0])*0.09/g,y=Math.ceil(g/3);for(let Z1=0;Z1<y;Z1++){let f=Z1/y,o=(Z1+1)/y;for(let d of[J1(f,-1),J1(o,-1),J1(o,1),J1(f,-1),J1(o,1),J1(f,1)])S.push(...d)}}V.geometry.dispose(),V.geometry=new h2.BufferGeometry,V.geometry.setAttribute("position",new h2.Float32BufferAttribute(S,3));let R=[];for(let[I,E,T,j]of L)for(let[g,q]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let r=I+g*T-q*j,y=E+g*j+q*T;R.push(r,J.height(r,y)+0.53,y)}D.geometry.dispose(),D.geometry=new h2.BufferGeometry,D.geometry.setAttribute("position",new h2.Float32BufferAttribute(R,3)),N()}return{roads:A,sports:V,guide:D,setWide(M){B=M,H?.setWide(M)}}}import*as x1 from"three";function F6($,J,X,N,A){let K=document.createElement("canvas");K.width=K.height=$*2;let H=K.getContext("2d");if(!H)return"none";H.scale(2,2),H.lineCap="round";let B=X==="rain"||X==="mixed"||X==="hail",U=B?J?14800:10500:J?22500:16500,V=Math.round($*$*N/U),D=Math.ceil(Math.sqrt(V)),Q=Math.ceil(V/D);for(let M=0;M<V;M++){let W=(M%D+0.09+Math.random()*0.82)*$/D,L=(Math.floor(M/D)+0.12+Math.random()*0.7)*$/Q,O=0.65+Math.random()*0.35;if(H.globalAlpha=O,H.beginPath(),X==="rain"||B&&M%3!==0){let S=(J?10:6)*O;H.moveTo(W,L),H.lineTo(W+S*0.16,L+S),H.lineWidth=J?1.1:0.9,H.strokeStyle=J?"#eaf3f986":A?"#bdd6e85c":"#cbdce672",H.stroke()}else H.arc(W,L,(X==="grains"||X==="hail"?1.1:J?1.9:1.25)*O,0,2*Math.PI),H.fillStyle=J?"#fffef0ec":"#dfecf5bb",H.fill()}return"url("+K.toDataURL()+")"}function X5($,J){let X=$.querySelector(".sky-wash"),N=matchMedia("(prefers-reduced-motion: reduce)"),A=new Map,K="clear",H=!1,B=!1,U=!0;function V(){let{particles:D,rain:Q,snow:M}=J3[K],W=U&&!H&&!document.hidden&&!N.matches&&D&&$.isConnected;if(W){let L=K+(B?"-night":"");if(J.dataset.tile!==L){if(!A.has(L))A.set(L,[331,463].map((R,I)=>F6(R,I===1,D,(D==="rain"?0.75:0.45)+3.6*Math.max(Q*Q,M*M),B)));let[O,S]=A.get(L);J.style.setProperty("--far-particles",O),J.style.setProperty("--near-particles",S),J.dataset.tile=L,J.dataset.weather=["rain","hail"].includes(D)?"rain":"snow",J.dataset.heavy=String(M>0.8)}}J.hidden=!W}return document.addEventListener("visibilitychange",V),N.addEventListener("change",V),{update(D,Q,M,W){K=D,B=Q<0.35,U=W,X.hidden=!W;let L=J3[D],O=L.cloud>0.3||L.haze>0.7||L.snow>0.15||L.rain>0.25,S=(T,j,g)=>{return T=Math.min(1,Math.max(0,(T-j)/(g-j))),T*T*(3-2*T)},R=1-S(M,4,16),I=1-S(M,-4,0.5),E=1-S(M,-9,-4);X.dataset.tone=O&&!B?L.snow>0.15?"snow":L.haze>0.7?"fog":L.rain>0.25?"rain":"cloud":"sky";for(let[T,j]of[["--golden",R],["--blue",I],["--night",O?1:E]])X.style.setProperty(T,j.toFixed(3));V()},suspend(){H=!0,V()},resume(){H=!1,V()}}}var E2=x1.MathUtils.smoothstep,C6={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},q6=new x1.Vector3;function Q5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function K5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var X3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function R6($){let J=i3($),{alt:X}=$,N=1+0.6*(1-E2(X,2,12))*(1-E2(-X,1.5,7));if(N>1){for(let M of["sky","ground"])J[M]=J[M].map((W)=>W*N);J.beam=J.beam.map((M)=>M*(1+(N-1)*0.5))}let A=E2(X,3,14);if(A<=0)return Y5(J,$);let K=i3({...$,alt:Math.max(X,55),daylight:1}),H=X3(J.beam),B=X3(K.beam);if(H>0.0001&&B>0.0001)J.beam=J.beam.map((M,W)=>M+(K.beam[W]*H/B-M)*0.85*A);let U=(M)=>X3(M.beam)*Math.max(0,Math.sin(X*Math.PI/180))+X3(M.sky),V=Math.max(0,Math.sin(55*Math.PI/180)),D=X3(K.beam)*V+X3(K.sky),Q=1+(Math.min(1.25,Math.max(1,Math.sqrt(D/Math.max(0.05,U(J)))))-1)*A;for(let M of["beam","sky","ground"])J[M]=J[M].map((W)=>W*Q);return Y5(J,$)}var V3=($,J,X)=>$.map((N,A)=>N+(J[A]-N)*X);function Y5($,{alt:J,cloud:X,rain:N,snow:A,haze:K}){let H=Math.max(0,1-X*1.6)*Math.max(0,1-N*2)*Math.max(0,1-A*2)*(1-0.5*K),B=E2(J,-8,-3.5)*(1-E2(J,9,22))*H;if(B<=0)return $;let U=Math.min(1,Math.max(0,(J-0.5)/14)),V=[1,0.56+0.35*U,0.27+0.5*U**1.3],D=X3(V),Q=(1+0.32*E2(J,0,8))*E2(J,-1,3)*(1-X*0.94),M=V.map((O)=>O/D*Q),W=V3(V3([0.32,0.42,0.64],[0.44,0.46,0.55],E2(J,-2.5,0.5)),[0.36,0.41,0.52],E2(J,1,6)),L=W.map((O,S)=>O*[0.66,0.63,0.55][S]+M[S]*0.2*[1,0.93,0.8][S]);return{beam:V3($.beam,M,B),sky:V3($.sky,W,B),ground:V3($.ground,L,B)}}function T6({alt:$,cloud:J,rain:X,snow:N,haze:A}){let K=Math.max(0,1-J*1.6)*Math.max(0,1-X*2)*Math.max(0,1-N*2),H=E2($,-3.5,0.5)*(1-E2($,7,18))*K*(1+0.6*A);return V3([1,0.55,0.3],[1,0.78,0.52],E2($,-2,10)).map((B)=>B*H*(0.1+0.06*(1-E2($,2,9))))}function H5($,J,X,N,A,K,H,B,U){let V=X5(B("view"),B("precipitation")),D=O3(),Q=D.date,M=D.minutes,W="clear",L=!0,O=!0,S=!0,R=null,I,E=null,T=0,j=!0,g=0,q=null,r=!1,y="campus-weather-beijing-v2";try{let $1=JSON.parse(localStorage.getItem(y));if($1)q=t3($1)}catch{}let J1=39.992,Z1=116.304,f="",o,d,P="",Q1=-1,X1=new x1.Color,Y1=new x1.Color(2898514),P1=new x1.Color(15197654),W1=new x1.Color(11197178),B1=new x1.Color(14411241),b1=new x1.Color(13547952),S1=new x1.Color(14861988),q1=new x1.Color(4874902),$2=new x1.Color,e1=()=>Math.min(F2().shadowSize,J.capabilities.maxTextureSize),N2=e1(),m1=new x1.WebGLRenderTarget(N2,N2,{minFilter:x1.NearestFilter,magFilter:x1.NearestFilter,generateMipmaps:!1}),D1=new x1.OrthographicCamera;D1.layers.set(2);let k=new x1.MeshDepthMaterial({depthPacking:x1.RGBADepthPacking,side:x1.DoubleSide}),M1=v0(J,E1,k);$8(()=>{S=!0,K()});let O1=new x1.Color(16777215),Y=new x1.Vector3(760,0,-900),F=new x1.DataTexture(new Uint8Array([255,255,255,255]),1,1);F.needsUpdate=!0;let b=B("view").querySelector(".sky-wash"),w,n=[],s=[],a=0,C1=1,h=!1,p="",G,z=new x1.Vector3;for(let $1 of[N.bounds[0],N.bounds[2]])for(let N1 of[N.bounds[1],N.bounds[3]])for(let n1 of[-20,150])n.push(new x1.Vector3($1,n1,N1));E1.envShadow.value=m1.texture,E1.envMapSize.value=N2,E1.envShadowNear.value=F;let v=new x1.OrthographicCamera;v.layers.set(2);let u=()=>F2().shadowSize>=2048?Math.min(F2().shadowSize,J.capabilities.maxTextureSize):0,l=null,H1="",U1=0,z1=!1,d1=[],y1=250,e=[],I1=!1,K1=!1,R1=!1,j1=0,u1="",p1=new x1.Scene,Q2=new x1.OrthographicCamera(-1,1,1,-1,0,1),W2=new x1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});p1.add(new x1.Mesh(new x1.PlaneGeometry(2,2),W2)),p1.children[0].frustumCulled=!1;function a1($1,N1){if(!I1){for(let i1=e.length-1;i1>=0;i1--)if(e[i1].into===$1)e[i1].staging.dispose(),e.splice(i1,1);N1($1);return}let n1=e.find((i1)=>i1.into===$1);if(!n1)n1={into:$1,staging:new x1.WebGLRenderTarget($1.width,$1.height,{minFilter:x1.NearestFilter,magFilter:x1.NearestFilter,generateMipmaps:!1})},e.push(n1);n1.elapsed=0,n1.last=void 0,N1(n1.staging)}function q2(){if(!e.length)return;let $1=performance.now(),N1=J.getRenderTarget(),n1=J.autoClear;J.autoClear=!1;for(let i1=e.length-1;i1>=0;i1--){let t1=e[i1];t1.elapsed=(t1.elapsed||0)+(t1.last===void 0?0:Math.min(50,Math.max(0,$1-t1.last))),t1.last=$1;let Z2=Math.min(1,t1.elapsed/y1);if(W2.uniforms.source.value=t1.staging.texture,W2.uniforms.level.value=Z2,J.setRenderTarget(t1.into),J.render(p1,Q2),Z2>=1)t1.staging.dispose(),e.splice(i1,1)}if(J.setRenderTarget(N1),J.autoClear=n1,e.length&&!j1)j1=requestAnimationFrame(()=>{j1=0,K()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:e.length,near:H1,region:p,texel:E1.envShadowTexel.value,fade:E1.envNearInfo.value.w});let A1=new x1.Vector3,_1=new x1.Vector3,V2=new x1.Vector3,R2=new x1.Vector3;$8(()=>{let $1=u();if(l&&l.width!==$1)l.dispose(),l=null,H1="",E1.envNearInfo.value.z=0,E1.envShadowNear.value=F,K();let N1=e1();if(N1===m1.width)return;m1.setSize(N1,N1),E1.envMapSize.value=N1,S=!0,K()});let p2=null;function T2(){p2??=v8.then(()=>e2("art/environment/lamps.webp")).then(($1)=>{$1.format=x1.RedFormat,E1.envLampMap.value=$1,K()},($1)=>{p2=null,console.warn("Lamp map",$1)})}let[D8,K2,b2,k2]=N.bounds;E1.envLampBounds.value.set(D8,K2,b2-D8,k2-K2);let d2=new x1.BufferGeometry;d2.setAttribute("position",new x1.Float32BufferAttribute(N.lamps.flatMap(([$1,N1])=>[$1,A($1,N1)+5.2,N1]),3));let v2=new x1.Points(d2,new x1.ShaderMaterial({uniforms:E1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.5+projectionMatrix[1][1]*220.,2.5,9.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.72,.44),vec3(1.,.94,.79),core),envDark*(1.-.72*smoothstep(350.,1800.,envSpan))*(.70*core+.26*glow));}"}));$.add(v2);function Y2(){d=a3(Q,M,J1,Z1);let $1=Q+" "+J1.toFixed(3)+" "+Z1.toFixed(3);if($1!==f)f=$1,o=B5(Q,J1,Z1),B("env-transit").textContent="太阳正午 "+Z3(o[2])+"　高度 "+a3(Q,o[2],J1,Z1).apparent.toFixed(1)+"°";let N1=d.apparent,n1=E2(N1,-8,5),i1=1-E2(N1,1,29),t1=J3[W],Z2=E??t1.cloud,I2=t1.rain,w2=t1.snow,S2=t1.haze;if(R){let F1=E2(performance.now()-R.start,0,6000);if(Z2=x1.MathUtils.lerp(R.from.x,Z2,F1),I2=x1.MathUtils.lerp(R.from.y,I2,F1),w2=x1.MathUtils.lerp(R.from.z,w2,F1),S2=x1.MathUtils.lerp(R.from.w,S2,F1),clearTimeout(I),F1<1&&U()&&!document.hidden)I=setTimeout(Y2,450);else R=null}if(j&&Number.isFinite(q?.bearing)&&Number.isFinite(q.wind)){let F1=q.bearing*Math.PI/180;E1.envWind.value.set(-Math.sin(F1),Math.cos(F1),q.wind)}else E1.envWind.value.set(0.86,0.51,2.5);let I8=E2(N1,4,35),i2=(Date.parse(Q+"T12:00Z")-Date.parse(Q.slice(0,4)+"-01-01T12:00Z"))/86400000+1,Z8=i2>=355||i2<=46;E1.envIce.value=Number(Z8||!j&&W==="heavySnow");let V8=R6({alt:N1,cloud:Z2,rain:I2,snow:w2,haze:S2,day:i2,twilight:n1,daylight:I8});E1.envSun.value.fromArray(d.direction),E1.envBeam.value.fromArray(V8.beam),E1.envSky.value.fromArray(V8.sky),E1.envGround.value.fromArray(V8.ground),E1.envGlow.value.fromArray(T6({alt:N1,cloud:Z2,rain:I2,snow:w2,haze:S2}));let c2=E2(N1,-6,-1.5)*(1-E2(N1,2,9))*(1-Z2*0.82)*(1-S2*0.6);if(E1.envSky.value.x+=0.045*c2,E1.envSky.value.y+=0.012*c2,E1.envDark.value=1-E2(N1,-6,-0.5),E1.envDark.value>0.01)T2();let _=1-E2(N1,-9,-2);if(_>0)for(let[F1,s1]of[["envSky",[0.6,0.62,0.66]],["envGround",[0.58,0.58,0.6]]])E1[F1].value.set(...E1[F1].value.toArray().map((L2,B2)=>L2*(1-(1-s1[B2])*_)));V.update(W,n1,N1,O),B("view").parentElement.classList.toggle("night-ui",O&&N1<-1.5),E1.envWeather.value.set(Z2,I2,w2,S2);let x=(Date.parse(Q+"T12:00Z")-Date.parse(Q.slice(0,4)+"-01-01T12:00Z"))/86400000+1,c=E2(x,68,114)*(1-E2(x,285,325)),t=E2(x,64,90)*(1-E2(x,99,135)),T1=E2(x,245,295)*(1-E2(x,306,331));E1.envPhenology.value.set(c,t,T1,1-c),X.season(c,x),X1.copy(Y1).lerp(W1,n1).lerp(b1,c2*0.53).lerp(B1,Z2*0.8*n1);let w1=Math.max(0,1-Z2*1.6)*Math.max(0,1-I2*2)*Math.max(0,1-w2*2)*(1-0.5*S2);if(w1>0)$2.copy(Y1).lerp(q1,E2(N1,-9,-4)).lerp(S1,E2(N1,-4,0.5)).lerp(W1,E2(N1,8,22)).lerp(B1,Z2*0.8*n1),X1.lerp($2,w1);$.background=O?X1:P1,E1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),v2.visible=O&&E1.envDark.value>0.04,B("env-date-value").textContent=Q,B("env-time-value").textContent=Z3(M),B("env-date").value=Q,B("env-time").value=Z3(M),B("env-slider").value=M,B("env-weather").value=j?"auto":W;for(let F1 of document.querySelectorAll("#env-weather-chips button"))F1.setAttribute("aria-pressed",String(F1.dataset.value===(j?"auto":W)));B("env-slider").style.setProperty("--progress",M/1439*100+"%"),B("env-live").setAttribute("aria-pressed",String(L)),B("env-sun").textContent="太阳高度 "+d.apparent.toFixed(1)+"°　方位 "+d.azimuth.toFixed(1)+"°",B("env-events").textContent="日出 "+Z3(o[0])+"　日落 "+Z3(o[1]),B("env-shadow-length").textContent=N1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(N1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let v1=O?Math.min(1,0.6+0.4*n1):1;if(Q1!==v1)Q1=v1,$.traverse((F1)=>{if(F1.material?.isMeshBasicMaterial)F1.material.userData.dayColor??=F1.material.color.clone(),F1.material.color.copy(F1.material.userData.dayColor).multiplyScalar(v1**2)});let X2=[Q,M,Math.round(Z1*10),Math.round(J1*10),c,O].join("/");S=S||X2!==P,P=X2,K()}function N8($1=!1){let N1=O&&d.apparent>0;if($1){if(S||z1||K1||e.length||N1&&X.version!==U1)K();return}E1.envShadowOn.value=N1?1:0;let n1=O&&F2().ambientOcclusion&&s.length>0&&a<=1280;if(E1.envAO.value=n1&&h?C1:0,I1=!1,N1&&X.version!==U1)if(U1=X.version,I1=!R1,E1.envNearInfo.value.z>0)H1="";else z1=!0;if(K1&&!S)K1=!1,I1=!R1,S=z1=!0;else if(S)K1=!1;if((S||z1)&&(N1||n1)){let i1=S;if(S=!1,z1=!1,n1&&i1){let t1=I1&&h;M1.render($,s,1024,t1?a1:void 0),h=!0,E1.envAO.value=C1}if(N1)d8(),H1=""}if(N1)m2();else E1.envNearInfo.value.z=0;I1=!1,q2()}function J2($1,N1){let{background:n1,overrideMaterial:i1}=$,t1=J.getRenderTarget();$.background=O1,$.overrideMaterial=k;let Z2=X.group;if(Z2)Z2.visible=!1;if(J.setRenderTarget($1),J.render($,N1),Z2)Z2.visible=!0;$.overrideMaterial=i1;let I2=E1.envShadow.value,w2=E1.envShadowNear.value;E1.envShadow.value=F,E1.envShadowNear.value=F,X.renderShadow?.(J,$,N1),E1.envShadow.value=I2,E1.envShadowNear.value=w2,J.setRenderTarget(t1),$.background=n1}function m2(){let $1=u(),N1=1/0,n1=-1/0,i1=1/0,t1=-1/0;for(let Z8 of d1)A1.copy(Z8).applyMatrix4(D1.matrixWorldInverse),N1=Math.min(N1,A1.x),n1=Math.max(n1,A1.x),i1=Math.min(i1,A1.y),t1=Math.max(t1,A1.y);let Z2=d1.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(n1-N1,t1-i1)))):1/0,I2=$1>0?Z2/$1/E1.envShadowTexel.value:1;if(I2>=0.75){E1.envNearInfo.value.z=0;return}E1.envNearInfo.value.w=E2(Math.log(0.75/I2),0,Math.log(1.875));let w2=Z2/8,S2=Math.round((N1+n1)/2/w2)*w2,I8=Math.round((i1+t1)/2/w2)*w2,i2=Z2+"/"+S2+"/"+I8;if(i2!==H1||!l){let Z8=i2===u1&&l;if(!l)l=new x1.WebGLRenderTarget($1,$1,{minFilter:x1.NearestFilter,magFilter:x1.NearestFilter,generateMipmaps:!1});H1=u1=i2,v.position.copy(D1.position),v.quaternion.copy(D1.quaternion),v.updateMatrixWorld(),Object.assign(v,{left:S2-Z2/2,right:S2+Z2/2,bottom:I8-Z2/2,top:I8+Z2/2,near:D1.near,far:D1.far}),v.updateProjectionMatrix(),E1.envNearMatrix.value.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),E1.envShadowNear.value=F,E1.envNearInfo.value.z=0;let V8=I1;I1=I1&&Boolean(Z8),a1(l,(c2)=>J2(c2,v)),I1=V8,E1.envShadowNear.value=l.texture,E1.envNearInfo.value.x=$1}E1.envNearInfo.value.z=1}function d8(){z.copy(E1.envSun.value),D1.position.copy(Y).addScaledVector(E1.envSun.value,6200),D1.lookAt(Y),D1.updateMatrixWorld();let $1=new x1.Box3().setFromPoints((s.length?s:n).map((t1)=>t1.clone().applyMatrix4(D1.matrixWorldInverse))),N1=Math.max($1.max.x-$1.min.x,$1.max.y-$1.min.y,1)*1.01/m1.width+4/m1.width,n1=Math.floor(($1.min.x-2)/N1)*N1,i1=Math.floor(($1.min.y-2)/N1)*N1;Object.assign(D1,{left:n1,right:n1+N1*m1.width,bottom:i1,top:i1+N1*m1.height,near:Math.max(0.1,-$1.max.z-5),far:-$1.min.z+5}),D1.updateProjectionMatrix(),E1.envShadowMatrix.value.multiplyMatrices(D1.projectionMatrix,D1.matrixWorldInverse),E1.envShadowTexel.value=(D1.right-D1.left)/m1.width,a1(m1,(t1)=>J2(t1,D1))}function P8(){clearTimeout(I),R=null,T++,r=!1,E=null,B("env-report").replaceChildren(),B("weather-details").hidden=!0}function W8(){L=!1,Y2(),H()}B("env-date").onchange=($1)=>{if(Q5($1.target.value))Q=$1.target.value;W8()},B("env-time").onchange=($1)=>{let N1=K5($1.target.value);if(N1!==null)M=N1;W8()},B("env-slider").oninput=($1)=>{M=Number($1.target.value),W8()},B("env-weather").onchange=($1)=>{if(P8(),j=$1.target.value==="auto",j)g=0,r1();else W=$1.target.value;Y2(),H()},B("env-presets").onchange=($1)=>{if($1.target.value)Q=Q.slice(0,4)+"-"+C6[$1.target.value],$1.target.value="",W8()},B("env-live").onclick=()=>{if(L=!L,L)({date:Q,minutes:M}=O3());Y2(),H()},B("env-noon").onclick=()=>{M=o[2],W8()},B("env-night").onclick=()=>{M=1260,W8()};function f2($1=""){let N1=B("env-report");if(!q){N1.textContent=$1;return}W=q.key,E=q.cloud,B("weather-readings").replaceChildren(...q.measurements.flatMap(([t1,Z2,I2])=>{let w2=document.createElement("dt"),S2=document.createElement("dd");return w2.textContent=t1,S2.textContent=Z2+I2,[w2,S2]})),B("weather-details").hidden=!1;let i1=document.createElement("a");i1.href="https://open-meteo.com/en/docs",i1.target="_blank",i1.rel="noreferrer",i1.textContent="Open-Meteo",N1.replaceChildren(i1," · 校园网格 "+q.time.replace("T"," ")+" · "+q.label+" · "+q.temperature+" °C"+($1?" · "+$1:""))}async function r1(){if(!j||!U()||document.hidden||r||Date.now()<g)return;r=!0;let $1=++T;f2(q?"更新中":"正在读取校园网格天气…");try{let N1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),n1=await fetch("https://api.open-meteo.com/v1/forecast?"+N1,{signal:AbortSignal.timeout(9000)});if(!n1.ok)throw Error("weather");let{current:i1}=await n1.json();if($1!==T)return;let t1=t3(i1);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(t1.key!==W||Math.abs(t1.cloud-(E??J3[W].cloud))>0.03))R={from:E1.envWeather.value.clone(),start:performance.now()};q=t1;try{localStorage.setItem(y,JSON.stringify(i1))}catch{}g=Date.now()+900000,f2(),Y2()}catch{if($1!==T)return;g=Date.now()+120000,f2(q?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if($1===T)r=!1}}B("env-grid").onclick=()=>{P8(),j=!0,g=0,r1(),Y2(),H()};let J8=B("env-button"),n2=B("env-panel");function R8($1){z3(n2,J8,$1)}J8.onclick=()=>R8(J8.getAttribute("aria-expanded")!=="true"),J8.addEventListener("keydown",($1)=>{if($1.key==="Escape")R8(!1)}),B("view").parentElement.addEventListener("pointerdown",($1)=>{if(!n2.hidden&&!n2.contains($1.target)&&!J8.contains($1.target)&&!(j3()&&$1.target.closest("#orbit-canvas,#pins"))&&!$1.target.closest(".zoom,.orientation"))R8(!1)}),n2.addEventListener("keydown",($1)=>{if($1.key==="Escape")R8(!1),J8.focus()});let w8=()=>{if(!U()||document.hidden)return;if(r1(),!L)return;let $1=O3();if($1.date!==Q||$1.minutes!==M)({date:Q,minutes:M}=$1),Y2()};return setInterval(w8,1e4),document.addEventListener("visibilitychange",w8),Y2(),{renderShadow:N8,suspend(){V.suspend(),clearTimeout(I),R=null},resume(){V.resume()},invalidate(){S=!0,Q1=-1,Y2()},recast(){K1=!0,Q1=-1,Y2()},motion($1){R1=$1},focus($1,N1){if(b.dataset.tone==="sky"&&d.apparent<16&&d.apparent>-9){let c2=Math.atan2(N1.position.x-$1.x,N1.position.z-$1.z),_=Math.cos(c2)*E1.envSun.value.x-Math.sin(c2)*E1.envSun.value.z,x=Math.round(50+_*64);if(x!==w)w=x,b.style.setProperty("--sun-side",x+"%")}let n1=(N1.right-N1.left)/N1.zoom,i1=(N1.top-N1.bottom)/N1.zoom;if(E1.envSpan.value=i1,d1.length=0,N1.matrixWorld.extractBasis(_1,V2,R2),R2.negate(),R2.y<-0.05)for(let c2 of[N1.left,N1.right])for(let _ of[N1.top,N1.bottom])for(let x of[-4,30]){let c=A1.copy(N1.position).addScaledVector(_1,c2/N1.zoom).addScaledVector(V2,_/N1.zoom);d1.push(c.clone().addScaledVector(R2,($1.y+x-c.y)/R2.y))}let t1=1/Math.max(0.33,(N1.position.y-$1.y)/N1.position.distanceTo($1)),Z2=Math.max(n1,i1*t1)+Math.min(1100,150/Math.max(0.07,E1.envSun.value.y)),I2=[320,640,1280,2560].find((c2)=>c2>=Z2),w2=Math.min(1,Math.max(0,Math.log(Z2/400)/Math.log(3.2)));C1=1-w2*w2*(3-2*w2);let S2=I2?Math.round($1.x/(I2*0.75))*I2*0.75:0,I8=I2?Math.round($1.z/(I2*0.75))*I2*0.75:0,i2=[I2,S2,I8].join("/");if(i2!==p){if(p=i2,S=!0,h=!1,s.length=0,a=I2||0,I2)for(let c2 of[-I2,I2])for(let _ of[-I2,I2])for(let x of[-20,150])s.push(new x1.Vector3(S2+c2,x,I8+_))}E1.envFocus.value.copy($1),E1.envEye.value.copy(q6.subVectors($1,N1.position).normalize());let Z8=39.992-$1.z/111034.48,V8=116.304+$1.x/85403.82;if(Math.max(Math.abs(Z8-J1),Math.abs(V8-Z1))>=0.0001)J1=Z8,Z1=V8,Y2(),clearTimeout(G),G=setTimeout(()=>{if(O&&d.apparent>0&&z.angleTo(E1.envSun.value)>0.0004)S=!0,K()},180)},physical($1){O=$1,E1.envPhysical.value=Number($1),S=!0,Y2()},write($1){if(!L)$1.set("date",Q),$1.set("time",Z3(M));if(!j)$1.set("weather",W);if(!j&&E!==null)$1.set("cloud",E)},restore($1){let N1=j;P8();let n1=Number($1.get("cloud"));if($1.has("cloud")&&Number.isFinite(n1)&&n1>=0&&n1<=1)E=n1;let i1=K5($1.get("time")),t1=Q5($1.get("date"))?$1.get("date"):null;if(L=i1===null&&!t1,{date:Q,minutes:M}=O3(),t1)Q=t1;if(i1!==null)M=i1;if(j=!Object.hasOwn(J3,$1.get("weather")),W=j?q?.key||"clear":$1.get("weather"),j){if(E=q?.cloud??null,!N1)g=0;f2(q?"":Date.now()<g?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),r1()}Y2()}}}import*as o1 from"three";import*as e3 from"three";var M5=new Map;function k3($){let J=M5.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=e2("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((X)=>{return X.anisotropy=8,X}).catch((X)=>{throw J.retryAt=Date.now()+30000,X}),M5.set($,J);return J.promise}var $0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function N5(){E1.envTier.value=F2().surfaceDetail?G3.indexOf(o2.tier):0}N5();$8(N5);function W5($=F2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var S6=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],j6=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],V5={materialInfo:{value:S6.map(($)=>new e3.Vector4(...$))},materialMean:{value:j6.map(($)=>new e3.Vector4(...$))}},G5=`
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
`;import*as c1 from"three";async function J0($="art/3d/"){let J=(k,M1)=>u2($+k,{read:M1,fetcher:K8}),X=new c1.TextureLoader,N=["geography","sinolc"].map((k)=>N3($+k+"-first.webp")||$+k+".webp"),A=(k)=>C8((M1)=>e2(k,M1?{cache:"reload"}:void 0)),K=$==="art/tsinghua/",[H,B,U,V,D,Q,M,W]=await Promise.all([J("geography.json","json"),u2(s3($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:K8}),...N.map(A),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((k)=>A($+k)),K?A($+"ground-extent.png"):null]),L=new c1.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(L.needsUpdate=!0,W)W.format=c1.RedFormat,W.flipY=!1,W.generateMipmaps=!1,W.minFilter=c1.LinearFilter,W.magFilter=c1.LinearFilter,W.needsUpdate=!0;let O=()=>{},S=new Set;function R(k,M1,O1=!1){if(S.has(k))return;S.add(k),X.load($+M1,(Y)=>{if(Y.flipY=!1,Y.generateMipmaps=!1,Y.minFilter=c1.NearestFilter,Y.magFilter=c1.NearestFilter,O1)Y.format=c1.RedFormat;Y.needsUpdate=!0,P[k].value=Y,O()},void 0,()=>S.delete(k))}let I=new Int16Array(B);if(I.length!==H.cols*H.rows)throw Error("Terrain dimensions");for(let k=1;k<H.cols;k++)I[k]+=I[k-1];for(let k=1,M1=H.cols;k<H.rows;k++)for(let O1=0;O1<H.cols;O1++,M1++)I[M1]+=I[M1-H.cols]+(O1?I[M1-1]-I[M1-H.cols-1]:0);let[E,T,j,g]=H.bounds,q=H.step;function r(k,M1){let O1=c1.MathUtils.clamp((k-E)/q,0,H.cols-1.00001),Y=c1.MathUtils.clamp((M1-T)/q,0,H.rows-1.00001),F=Math.floor(O1),b=Math.floor(Y),w=b*H.cols+F,n=O1-F,s=Y-b;if(n+s<=1)return(I[w]+(I[w+1]-I[w])*n+(I[w+H.cols]-I[w])*s)/100;let a=w+H.cols+1;return(I[a]+(I[a-1]-I[a])*(1-n)+(I[a-H.cols]-I[a])*(1-s))/100}let y=new Float32Array(I.length*3);for(let k=0;k<H.rows;k++)for(let M1=0;M1<H.cols;M1++){let O1=k*H.cols+M1;y[3*O1]=E+q*M1,y[3*O1+1]=I[O1]/100,y[3*O1+2]=T+q*k}let J1=new c1.BufferAttribute(y,3),Z1=new Int16Array(I.length*3);for(let k=0;k<H.rows;k++)for(let M1=0;M1<H.cols;M1++){let O1=k*H.cols+M1,Y=M1>0?O1-1:O1,F=M1<H.cols-1?O1+1:O1,b=k>0?O1-H.cols:O1,w=k<H.rows-1?O1+H.cols:O1,n=(I[Y]-I[F])/(100*q*(F-Y||1)),s=(I[b]-I[w])/(100*q*((w-b)/H.cols||1)),a=Math.hypot(n,1,s);Z1[3*O1]=Math.round(n/a*32767),Z1[3*O1+1]=Math.round(32767/a),Z1[3*O1+2]=Math.round(s/a*32767)}let f=new c1.BufferAttribute(Z1,3,!0);for(let k of[V,D,Q,M])k.format=c1.RedFormat;for(let k of[U,V,D,Q,M])k.flipY=!1,k.generateMipmaps=!1,k.minFilter=c1.NearestFilter,k.magFilter=c1.NearestFilter,k.needsUpdate=!0;if(N.some((k)=>k.includes("-first.webp")))$3.then(()=>Promise.all(["geography","sinolc"].map((k)=>A($+k+".webp")))).then(([k,M1])=>{M1.format=c1.RedFormat;for(let O1 of[k,M1])O1.flipY=!1,O1.generateMipmaps=!1,O1.minFilter=c1.NearestFilter,O1.magFilter=c1.NearestFilter,O1.needsUpdate=!0;P.cover.value.dispose(),P.sino.value.dispose(),P.cover.value=k,P.sino.value=M1,O()},(k)=>console.warn("Full class rasters",$,k));let o=!1,d=!1,P={...E1,lawnField:{value:L},lawnReady:{value:0},sportCover:{value:M},sportGrain:{value:L},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:L},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new c1.Vector3(1,1,1))},sceneClass:{value:Q},sino:{value:V},evidence:{value:D},compareWater:{value:!1},satellite:{value:L},baseline:{value:0},outlines:{value:!0},cover:{value:U},chm:{value:L},bounds:{value:new c1.Vector4(E,T,j-E,g-T)},base:{value:H.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:W||L}},Q1=$==="art/tsinghua/"?{REGIONAL:1}:{},X1=new c1.ShaderMaterial({uniforms:P,defines:Q1,vertexShader:`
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
    }`}),Y1=new c1.Group,P1=72,W1=[],B1=new Uint32Array((H.cols-1)*(H.rows-1)*6),b1=0,S1=new c1.BufferAttribute(B1,1);for(let k=0;k<H.rows-1;k+=P1)for(let M1=0;M1<H.cols-1;M1+=P1){let O1=Math.min(M1+P1,H.cols-1),Y=Math.min(k+P1,H.rows-1),F=b1,b=1/0,w=-1/0;for(let a=k;a<=Y;a++)for(let C1=M1;C1<=O1;C1++){let h=a*H.cols+C1;if(b=Math.min(b,I[h]),w=Math.max(w,I[h]),a===Y||C1===O1)continue;B1[b1++]=h,B1[b1++]=h+H.cols,B1[b1++]=h+1,B1[b1++]=h+H.cols,B1[b1++]=h+H.cols+1,B1[b1++]=h+1}let n=new c1.BufferGeometry;n.setAttribute("position",J1),n.setAttribute("normal",f),n.setIndex(S1),n.setDrawRange(F,b1-F),n.boundingBox=new c1.Box3(new c1.Vector3(E+M1*q,b/100,T+k*q),new c1.Vector3(E+O1*q,w/100,T+Y*q)),n.boundingSphere=n.boundingBox.getBoundingSphere(new c1.Sphere);let s=new c1.Mesh(n,X1);W1.push(s),Y1.add(s)}let q1=new c1.ShaderMaterial({uniforms:P,defines:{...Q1,SOLID:1},vertexShader:X1.vertexShader,fragmentShader:X1.fragmentShader}),$2=[];for(let k=0;k<H.rows-1;k+=P1)for(let M1=0;M1<H.cols-1;M1+=P1)$2.push([M1,k,Math.min(M1+P1,H.cols-1),Math.min(k+P1,H.rows-1)]);v8.then(()=>z6(U.image)).then((k)=>{if(!k)return;let M1=$2.map(([Y,F,b,w])=>{let n=Math.max(0,Math.floor(Y/(H.cols-1)*k.width)-1),s=Math.min(k.width-1,Math.ceil(b/(H.cols-1)*k.width)+1),a=Math.max(0,Math.floor(F/(H.rows-1)*k.height)-1),C1=Math.min(k.height-1,Math.ceil(w/(H.rows-1)*k.height)+1);for(let h=a>>4;h<=C1>>4;h++)for(let p=n>>4;p<=s>>4;p++)if(!k.full[h*k.cols+p])return!1;return!0});if(!M1.some(Boolean))return;let O1=new c1.Mesh(new c1.BufferGeometry,q1);O1.geometry.setAttribute("position",new c1.Float32BufferAttribute(new Float32Array(9),3)),O1.geometry.setAttribute("normal",new c1.Float32BufferAttribute(new Float32Array(9),3)),O1.frustumCulled=!1,h8(O1,()=>{O1.geometry.dispose(),W1.forEach((Y,F)=>{if(M1[F])Y.material=q1}),O()})}).catch((k)=>console.warn("Ground coverage",k));let e1=new c1.BufferGeometry;e1.setAttribute("position",J1),e1.setAttribute("normal",f),e1.setIndex(S1),e1.boundingBox=W1.reduce((k,M1)=>k.union(M1.geometry.boundingBox),new c1.Box3),e1.boundingSphere=e1.boundingBox.getBoundingSphere(new c1.Sphere);let N2=new c1.Mesh(e1,X1);N2.visible=!1,Y1.add(N2);let m1=new Map;function D1(k){if(m1.has(k))return m1.get(k);let M1=Math.ceil((H.cols-1)/k),O1=Math.ceil((H.rows-1)/k),Y=new Uint32Array(M1*O1*6),F=0;for(let w=0;w<H.rows-1;w+=k)for(let n=0;n<H.cols-1;n+=k){let s=Math.min(n+k,H.cols-1),a=Math.min(w+k,H.rows-1),C1=w*H.cols+n,h=w*H.cols+s,p=a*H.cols+n,G=a*H.cols+s;Y[F++]=C1,Y[F++]=p,Y[F++]=h,Y[F++]=p,Y[F++]=G,Y[F++]=h}let b=new c1.BufferAttribute(Y.subarray(0,F),1);return m1.set(k,b),b}return{mesh:Y1,height:r,info:H,thematic:P,merge(k,M1=1){let O1=M1===!0?2:M1||1,Y=O1>1?D1(O1):S1;if(e1.index!==Y)e1.setIndex(Y);if(N2.visible===k)return;N2.visible=k;for(let F of W1)F.visible=!k},detail(k,M1,O1){if(k<0.6&&!d)d=!0,C8(()=>e2($+"lawn-field.webp",{priority:"low"})).then((Y)=>{Y.format=c1.RedFormat,Y.generateMipmaps=!1,Y.minFilter=c1.LinearFilter,Y.magFilter=c1.LinearFilter,Y.needsUpdate=!0,P.lawnField.value=Y,P.lawnReady.value=1,O()}).catch(()=>{d=!1});if(k>=0.16||P.sportReady.value||o)return;if(!H.sportsBounds?.some(([Y,F,b,w])=>M1.x+O1>=Y&&M1.x-O1<=b&&M1.z+O1>=F&&M1.z-O1<=w))return;o=!0,k3("athletics-grain").then((Y)=>{P.sportGrain.value=Y,P.sportReady.value=1,O()}).catch(()=>{}).finally(()=>{o=!1})},onChange(k){O=k},set(k,M1){if(k==="baseline"&&M1===1)R("satellite","sentinel-rgb.webp");if(k==="canopyHeights"&&M1)R("chm","canopy.png",!0);if((k==="contours"||k==="districtView")&&M1)R("districtTex","districts.png");P[k].value=M1}}}async function z6($){let J=$?.width,X=$?.height;if(!J||!X||typeof OffscreenCanvas!=="function")return null;let N=Math.ceil(J/16),A=Math.ceil(X/16),K=new Uint8Array(N*A).fill(1),H=128,B=new OffscreenCanvas(J,H),U=B.getContext("2d",{willReadFrequently:!0});if(!U)return null;for(let V=0;V<X;V+=H){let D=Math.min(H,X-V);U.clearRect(0,0,J,H),U.drawImage($,0,V,J,D,0,0,J,D);let Q=U.getImageData(0,0,J,D).data;for(let M=0;M<D;M++){let W=(V+M>>4)*N,L=M*J*4;for(let O=0;O<J;O++)if(Q[L+O*4+3]<1)K[W+(O>>4)]=0}await new Promise((M)=>setTimeout(M,0))}return{width:J,height:X,cols:N,full:K}}import*as j2 from"three";function U5($,J){let{band:X,stroke:N,crossing:A,polygon:K,guideArrow:H}=J;for(let B of $){let S=function(I,E,T){if(!O.has(I))O.set(I,{type:E,points:[]});O.get(I).points.push(T)},R=function(I=new Set){for(let[E,T]of O)if(!I.has(E)){if(T.points.length>=2)N(T.type,T.points);O.delete(E)}},U=B.sections,V=B.axis==="x",D=B.name==="成府路",Q=(I,E)=>V?[I,E]:[E,I],M=(I)=>B.openings.some(([E,T])=>I>=E&&I<=T),W=(I,E,T)=>{let[j,g,q,r,y]=I;return Q(j,E<0?g+(q-g)*T:r+(y-r)*T)};for(let I of B.links){let E=I.kind==="footway",T=I.kind==="cycleway";J.link(I.points,E?2.2:T?3.3:I.kind==="service"?4.2:6,E?"#b9b2a2":T?"#93958d":"#777a76",E?2:1)}let L=(I,E)=>B.shoulderOpenings[I].some(([T,j])=>E>=T&&E<=j),O=new Map;for(let I=0;I<U.length;I++){let y=function(J1,Z1,f){r.add(J1),S(J1,Z1,f)},[E,T,j,g,q]=U[I];if(I){let[J1,Z1,f,o,d]=U[I-1],P=(E+J1)/2,Q1=(X1,Y1,P1,W1,B1,b1,S1)=>X(Q(J1,X1),Q(J1,Y1),Q(E,P1),Q(E,W1),B1,b1,S1);Q1(Z1,d,q,T,"#757775",0.09,1);{if(!M(P)&&(o-f>0.45||g-j>0.45))Q1(f,o,g,j,D?"#b5b2a5":"#9caa82",0.115,D?2:1);if(!V&&!L(1,P)){let X1=(Y1)=>Y1<135?1.15+0.8*Math.max(0,(Y1+460)/595):2.1;Q1(d,d+X1(J1),q+X1(E),q,"#b8ad9c",0.074,2)}else if(D)for(let X1 of[-1,1]){if(L(X1<0?0:1,P))continue;let Y1=X1<0?Z1:d,P1=X1<0?T:q;Q1(Y1,Y1+X1*1.5,P1+X1*1.5,P1,"#a4a58a",0.092,1),Q1(Y1+X1*1.5,Y1+X1*4.7,P1+X1*4.7,P1+X1*1.5,"#999a93",0.087,1)}}}if(M(E)){R();continue}let r=new Set;if(g-j<0.45)y("center","opposing",Q(E,(g+j)/2));for(let J1 of[-1,1]){let Z1=J1<0?T:q;if(!L(J1<0?0:1,E))y("edge"+J1,"edge",Q(E,Z1-J1*0.28));if(B.dividedRuns.some(([o,d,P])=>o===J1&&E>=d&&E<=P)){let o=B.dividedLanes;for(let d=1;d<o;d++)y(J1+"lane"+d,"lane",W(U[I],J1,d/o))}else if(V)y("cycle"+J1,"edge",Q(E,Z1-J1*2.65));if(I%22===12){let o=(V?1:-1)*J1;H(W(U[I],J1,0.5),V?[o,0]:[0,o])}}R(r)}R();for(let I of B.crossingStations){let E=U.findIndex((y)=>y[0]>=I);if(E<=0)continue;let T=U[E-1],j=U[E],g=(I-T[0])/(j[0]-T[0]),q=(y)=>T[y]+g*(j[y]-T[y]),r=q(3)-q(2)>1?[[q(1),q(2)],[q(3),q(4)]]:[[q(1),q(4)]];for(let[y,J1]of r)A([Q(I,y+0.25),Q(I,J1-0.25)],4);for(let y of[-1,1]){let J1=(V?1:-1)*y,Z1=I-J1*4.1,f=y<0?q(1):q(3),o=y<0?q(2):q(4);N("stop",[Q(Z1,f+0.25),Q(Z1,o-0.25)])}}if(!V){let I=U.find((q)=>q[0]>=144),E=U.find((q)=>q[0]>=168),T=(I[2]+I[3])/2,j=(E[2]+E[3])/2,g=(q)=>Q(I[0]+(E[0]-I[0])*q,T+(j-T)*q);for(let q=1;q<11;q++){let r=q/11,[y,J1]=g(r),Z1=r*1.75;K([[y-Z1,J1+0.85],[y+Z1,J1-0.85],[y+Z1,J1-0.55],[y-Z1,J1+1.15]],"#e2decd",0.158)}}}}function D5($,J){let{stroke:X,polygon:N,profile:A,atDistance:K,flat:H,quad:B,beam:U}=J;for(let V of $.edges)X("seam",V);for(let V of $.observedEdges)X("curbJoint",V);for(let V of $.parking)N(V.ring,"#96948b",0.074);for(let V of $.bikes)N(V.ring,"#b2aa9b",0.074);for(let V of $.parking)for(let D of V.rows)X("parking",D);for(let V of $.bikes)for(let[D,Q]of V.rows){let M=H(...D,0.73),W=H(...Q,0.73);U(H(...D,0.07),M,0.052,"#827e72"),U(M,W,0.052,"#a29e92"),U(W,H(...Q,0.07),0.052,"#827e72")}for(let V of $.stairs){let D=A(V.points,1.25),Q=D.at(-1).d,M=V.count||Math.max(2,Math.round(Q/0.43)),W=(S,R)=>[-1,1].map((I)=>H(S.x+I*S.nx*V.width/2,S.z+I*S.nz*V.width/2,R)),L=W(D[0],0.085),O;for(let S=1;S<=M;S++){let R=W(K(D,S*Q/M),0.085),I=Math.max(...[...L,...R].map((T)=>T[1])),E=([T,,j],g)=>[T,g,j];if(B(E(L[0],I),E(L[1],I),E(R[1],I),E(R[0],I),S%2?"#b1aa97":"#b9b19e"),O!==void 0)B(E(L[0],O),E(L[1],O),E(L[1],I),E(L[0],I),"#948d7c");O=I,L=R}}for(let V of $.fixtures){let[D,Q]=V.p;if(V.type==="bollard"){U(H(D,Q,0.04),H(D,Q,0.85),0.18,"#787971");continue}let[M,W]=V.dir,L=(O,S,R)=>H(D+O*M-S*W,Q+O*W+S*M,R);if(U(L(-1.4,0,0),L(-1.4,0,2.4),0.08,"#827f73"),U(L(-1.4,0,1.8),L(-1.4,0,2.35),0.34,"#78968c"),V.bench)U(L(-0.8,0,0.48),L(0.8,0,0.48),0.31,"#928978");if(V.shelter){for(let O of[-1.6,1.6])U(L(O,0.5,0),L(O,0.5,2.35),0.09,"#83887f");B(L(-2,-0.8,2.38),L(2,-0.8,2.38),L(2,0.8,2.48),L(-2,0.8,2.48),"#9caca6")}}}var w3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function I5($,J,X=w3.crosswalk.depth,N){let{bar:A,gap:K}=w3.crosswalk,H=$.at(-1).d,B=Math.floor((H+K)/(A+K)),U=(H-(B-1)*(A+K))/2,V=[];for(let D=0;D<B;D++){let Q=J($,U+D*(A+K)),[M,W]=N||[Q.nx,Q.nz],L=X/(2*Math.hypot(M,W));V.push([[-1,1].map((O)=>[Q.x+O*M*L,Q.z+O*W*L]),A])}return V}var k6={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function Z0({center:$,direction:J,length:X,movement:N}){let A=Math.hypot(...J),K=J[0]/A,H=J[1]/A;return k6[N].map(([B,U])=>[$[0]+X*(U*K+B*H),$[1]+X*(U*H-B*K)])}var a8="#eee9d9",g3="#c7c6b6",X0=new Map;function q8($){if(!X0.has($))X0.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return X0.get($)}var L5="#6b6d6a",w6="#999791";async function _5(){let $=N3("art/environment/city-first.webp"),[J,X,N]=await Promise.all([u2("art/3d/surfaces.json",{fetcher:K8}),u2("data/zhongguancun-avenue.json",{fetcher:K8}),C8((H)=>e2($||"art/environment/city-preview.webp?v=16200",H?{cache:"reload"}:void 0))]);N.anisotropy=4,E1.envCityMap.value=N,N.userData.standIn=Boolean($);let A=(H)=>u2(H,{read:"blob"}).then((B)=>new Response(B.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),K=v8.then(()=>Promise.all([A("art/3d/paving.bin.gz"),A("art/3d/bridge-decks.bin.gz")])).then(([H,B])=>({packed:H,deckBuffer:B}));return{data:J,avenue:X,context:N,heavy:K}}function A5($,J,X,N,{data:A,avenue:K,context:H,heavy:B}){let U=H,{height:V}=J,D=new j2.Group,Q=new j2.Group,M=new j2.Group,W=new Map;$.add(D,Q),M.visible=!1,D.add(M);let[L,O,S,R]=n8,I=new j2.PlaneGeometry(S-L,R-O,180,150);I.rotateX(-Math.PI/2),I.translate((S+L)/2,0,(O+R)/2);let E=I.attributes.position;for(let d=0;d<E.count;d++)E.setY(d,N(E.getX(d),E.getZ(d))-0.7);let T=new j2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${t2}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),j=new j2.Mesh(I,T);j.renderOrder=e0,$.add(j);let g=!1,q=0;if(U.userData.standIn)$3.then(()=>C8(()=>e2("art/environment/city-preview.webp?v=16200"))).then((d)=>{if(d.anisotropy=4,E1.envCityMap.value===U)E1.envCityMap.value=d,X();U.dispose(),U=d},(d)=>console.warn("City map",d));function r(d){let P=F2().textureSize>=1024?6:3;if(g||d>P||Date.now()<q)return;g=!0,W3.then(()=>e2("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((Q1)=>{Q1.anisotropy=4,E1.envCityMap.value=Q1,U.dispose(),X()},()=>{g=!1,q=Date.now()+30000})}let y=[],J1=!1,f={data:A,roads:D,sports:Q,outer:j,guide:M,detail:r,setWide:(d)=>{J1=d;for(let P of y)P.setWide(d)}};Promise.all([B,r8()]).then(([d])=>o(d)).catch((d)=>console.error("Campus surfaces",d));function o({packed:d,deckBuffer:P}){function Q1(G,z,v,u,l,H1=0){let U1=G.id+":"+Math.floor(z[0]/175)+","+Math.floor(z[2]/175),z1=W.get(U1);if(!z1)z1={group:G,p:[],c:[],k:[]},W.set(U1,z1);z1.p.push(...z,...v,...u),z1.c.push(...l,...l,...l),z1.k.push(H1,H1,H1)}function X1(G,z,v){return[G,V(G,z)+v,z]}function Y1(G,z,v,u,l,H1,U1=0){Q1(G,z,v,u,H1,U1),Q1(G,z,u,l,H1,U1)}let P1=new j2.ShaderMaterial({side:j2.DoubleSide,uniforms:J.thematic,vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    void main(){p=position;ink=tint;k=surface;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
    ${t2}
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
    }`});function W1(G,z=2.4){let v=[],u=0;for(let l=1;l<G.length;l++){let[H1,U1]=G[l-1],[z1,d1]=G[l],y1=z1-H1,e=d1-U1,I1=Math.hypot(y1,e);if(I1<0.003)continue;let K1=Math.ceil(I1/z);for(let R1=0;R1<K1;R1++)v.push([H1+y1*R1/K1,U1+e*R1/K1,u+I1*R1/K1]);u+=I1}if(u)v.push([...G.at(-1),u]);return v.map(([l,H1,U1],z1)=>{let d1=v[Math.max(0,z1-1)],y1=v[Math.min(v.length-1,z1+1)],e=y1[0]-d1[0],I1=y1[1]-d1[1],K1=Math.hypot(e,I1)||1;return{x:l,z:H1,d:U1,nx:-I1/K1,nz:e/K1}})}function B1(G,z,v){let u=G.x+z*G.nx,l=G.z+z*G.nz;return[u,v===null?V(u,l):v,l]}function b1(G,z,v){let u={};for(let l of["x","z","nx","nz","d"])u[l]=G[l]+(z[l]-G[l])*v;return u}function S1(G,z,v,u,l,H1,U1=0,z1=null){let d1=q8(l);for(let y1=1;y1<z.length;y1++){let e=z[y1-1],I1=z[y1];if(I1.d<=e.d)continue;for(let K1=e.d;K1<I1.d-0.00001;){let R1=z1?z1[0]+z1[1]:1,j1=K1-Math.floor((K1+0.0000001)/R1)*R1,u1=!z1||j1<z1[0]-0.0000001,p1=z1?Math.min(I1.d,K1-j1+(u1?z1[0]:R1)):I1.d;if(u1){let Q2=b1(e,I1,(K1-e.d)/(I1.d-e.d)),W2=b1(e,I1,(p1-e.d)/(I1.d-e.d)),a1=[[Q2,-1],[Q2,1],[W2,1],[W2,-1]].map(([q2,A1])=>{let _1=B1(q2,v+A1*u/2,null);return _1[1]+=H1,_1});Y1(G,...a1,d1,U1)}K1=p1}}}function q1(G,z,v,u,l){let H1=new j2.Vector3(...z),U1=new j2.Vector3(...v),z1=U1.clone().sub(H1).normalize(),d1=new j2.Vector3().crossVectors(z1,Math.abs(z1.y)>0.9?new j2.Vector3(1,0,0):new j2.Vector3(0,1,0)).normalize().multiplyScalar(u/2),y1=new j2.Vector3().crossVectors(z1,d1).normalize().multiplyScalar(u/2),e=(j1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u1,p1])=>j1.clone().addScaledVector(d1,u1).addScaledVector(y1,p1).toArray()),I1=e(H1),K1=e(U1),R1=q8(l);for(let j1=0;j1<4;j1++)Y1(G,I1[j1],I1[(j1+1)%4],K1[(j1+1)%4],K1[j1],R1);Y1(G,...K1,R1)}let $2=new DataView(d);for(let G=0;G<$2.byteLength;G+=14){let z=$2.getUint16(G+12,!0),v=[0,4,8].map((u)=>X1($2.getInt16(G+u,!0)/16,$2.getInt16(G+u+2,!0)/16,0.032));Q1(D,...v,q8(z===1?L5:z===4?"#a09b90":w6),z)}let e1=new DataView(P);for(let G=0;G<e1.byteLength;G+=40){if(e1.getUint8(G+39))continue;let z=[0,12,24].map((v)=>[0,4,8].map((u)=>e1.getFloat32(G+v+u,!0)));Q1(D,...z,[36,37,38].map((v)=>e1.getUint8(G+v)/255))}function N2(G,z){let v=1;while(v<G.length-1&&G[v].d<z)v++;let u=G[v-1],l=G[v];return b1(u,l,j2.MathUtils.clamp((z-u.d)/(l.d-u.d),0,1))}function m1(G,z,v=0){let u=w3[G];S1(D,z,v,u.width,u.color||a8,u.lift??0.158,0,u.pattern)}function D1(G,z,v){for(let[u,l]of I5(W1(G,1),N2,z,v))S1(D,W1(u,1),0,l,"#dedbcc",0.162)}function k(G,z,v){let u=j2.ShapeUtils.triangulateShape(G.map(([l,H1])=>new j2.Vector2(l,H1)),[]);for(let l of u)Q1(D,...l.map((H1)=>X1(...G[H1],v)),q8(z))}let M1=K.sections,O1=(G)=>K.openings.some(([z,v])=>G>=z&&G<=v);function Y(G,z,v){return X1(G,z,v)}function F(G,z){if(z<M1[0][0]||z>M1.at(-1)[0])return!1;let v=Math.min(M1.length-1,Math.round((z-M1[0][0])/2));return G>=M1[v][1]-0.45&&G<=M1[v][3]+0.45}function b(G,z){let v=G.findIndex((U1)=>U1[0]>=z);if(v<=0)return v===0?G[0]:G.at(-1);let u=G[v-1],l=G[v],H1=(z-u[0])/(l[0]-u[0]);return u.map((U1,z1)=>U1+(l[z1]-U1)*H1)}let w=K.junction.verges;for(let G=1;G<M1.length;G++){let[z,v,,u]=M1[G-1],[l,H1,,U1]=M1[G];if(z<w[0][0]||l>w.at(-1)[0]||O1((z+l)/2))continue;let[,z1,d1]=b(w,z),[,y1,e]=b(w,l);for(let[I1,K1,R1,j1]of[[z1,v,H1,y1],[u,d1,e,U1]])Y1(D,X1(I1,z,0.052),X1(K1,z,0.052),X1(R1,l,0.052),X1(j1,l,0.052),q8("#9a958b"),2)}for(let G of K.sides){let z=W1(G.points,1.7),v=G.kind==="footway",u=G.kind==="cycleway";S1(D,z,0,v?2.45:u?3.1:4.4,v?"#9c968c":u?"#878883":L5,0.067,v?2:1)}for(let G=1;G<M1.length;G++){let[z,v,u,l]=M1[G-1],[H1,U1,z1,d1]=M1[G],y1=(e,I1,K1,R1,j1,u1,p1)=>{let Q2=Math.max(1,Math.ceil(Math.max(Math.abs(I1-e),Math.abs(K1-R1))/2));for(let W2=0;W2<Q2;W2++){let a1=W2/Q2,q2=(W2+1)/Q2;Y1(D,Y(e+(I1-e)*a1,z,j1),Y(e+(I1-e)*q2,z,j1),Y(R1+(K1-R1)*q2,H1,j1),Y(R1+(K1-R1)*a1,H1,j1),q8(u1),p1)}};if(y1(v,u,z1,U1,0.09,"#767875",1),y1(u,l,d1,z1,0.09,"#777975",1),!O1((z+H1)/2))y1(u-0.22,u+0.22,z1+0.22,z1-0.22,0.16,"#c2baa1",0),y1(v-0.16,v+0.1,U1+0.1,U1-0.16,0.12,"#a8a596",0),y1(l-0.1,l+0.16,d1+0.16,d1-0.1,0.12,"#a8a596",0);if(G%28===0&&!O1(z))for(let[e,I1]of[[(v+u)/2,1],[(u+l)/2,-1]]){let K1=(j1,u1)=>X1(e+u1,z+I1*j1,0.18),R1=q8("#afd6d9");Y1(M,K1(-1.9,-0.18),K1(-1.9,0.18),K1(0.3,0.18),K1(0.3,-0.18),R1),Q1(M,K1(0.3,-0.72),K1(0.3,0.72),K1(2,0),R1)}}for(let G of K.markings)if(G.type==="crosswalk")D1(G.points,G.depth,G.axis);else if(G.type==="arrow")k(Z0(G),a8,0.16);else m1(G.type,W1(G.points,1.4));let n={profile:W1,atDistance:N2,flat:X1,crossing:D1,polygon:k,link:(G,z,v,u)=>S1(D,W1(G,1.8),0,z,v,0.068,u),stroke:(G,z)=>m1(G,W1(z,1.4)),beam:(G,z,v,u)=>q1(D,G,z,v,u),quad:(G,z,v,u,l)=>Y1(D,G,z,v,u,q8(l)),band:(G,z,v,u,l,H1,U1)=>{let z1=Math.max(1,Math.ceil(Math.max(Math.hypot(z[0]-G[0],z[1]-G[1]),Math.hypot(v[0]-u[0],v[1]-u[1]))/2)),d1=(y1,e,I1)=>X1(y1[0]+(e[0]-y1[0])*I1/z1,y1[1]+(e[1]-y1[1])*I1/z1,H1);for(let y1=0;y1<z1;y1++)Y1(D,d1(G,z,y1),d1(G,z,y1+1),d1(u,v,y1+1),d1(u,v,y1),q8(l),U1)},guideArrow:(G,z)=>{let v=Z0({center:G,direction:z,length:3.6,movement:"through"}),u=j2.ShapeUtils.triangulateShape(v.map(([l,H1])=>new j2.Vector2(l,H1)),[]);for(let l of u)Q1(M,...l.map((H1)=>X1(...v[H1],0.18)),q8("#afd6d9"))}};U5(A.citySections,n),D5(A.campusStreets,n);function s(G,z){return A.citySections.some((v)=>{let[u,l]=v.axis==="x"?[G,z]:[z,G];if(u<v.sections[0][0]||u>v.sections.at(-1)[0])return!1;let[,H1,,,U1]=b(v.sections,u);return l>=H1-1&&l<=U1+1&&v.crossingStations.some((z1)=>Math.abs(z1-u)<9)})}for(let{p:G,axis:z,width:v}of A.crossings){let[u,l]=G,[H1,U1]=z,z1=-U1,d1=H1;if(F(u,l)||s(u,l))continue;D1([[u-z1*v/2,l-d1*v/2],[u+z1*v/2,l+d1*v/2]],3.3)}for(let G of A.imagePaint.filter((z)=>!F(...z.points[0])))S1(D,W1(G.points),0,G.width,G.color,0.121);for(let[,G]of A.curbs){let z=W1(G,1);for(let v=1;v<z.length;v++){let u=z[v-1],l=z[v];q1(D,[u.x,V(u.x,u.z)+0.12,u.z],[l.x,V(l.x,l.z)+0.12,l.z],0.145,"#bab6a6")}}let a=[];for(let{p:G,axis:z,width:v}of A.signals){if(a.some((y1)=>Math.hypot(y1[0]-G[0],y1[1]-G[1])<9))continue;a.push(G);let[u,l]=z,H1=G[1]+u*(v/2+0.8),U1=G[0]-l*(v/2+0.8);if(F(...G)){let[,y1,,e]=b(M1,H1);U1=l>0?y1-0.7:e+0.7}let z1=V(U1,H1);q1(D,[U1,z1,H1],[U1,z1+4.5,H1],0.14,g3);let d1=[U1+l*2.8,z1+4.35,H1-u*2.8];q1(D,[U1,z1+4.35,H1],d1,0.13,g3),q1(D,[d1[0],d1[1]-0.72,d1[2]],d1,0.3,"#404845");for(let y1=0;y1<3;y1++){let e=[d1[0]-u*0.17,d1[1]-0.13-0.23*y1,d1[2]-l*0.17];q1(D,e,[e[0]-u*0.05,e[1],e[2]-l*0.05],0.13,["#ad7465","#a79764","#688b75"][y1])}}let C1=new Map,h=(G)=>G.join(",");for(let G of A.bridges.filter((z)=>z.part==="span")){let z=Math.max(...G.points.map(([v,u])=>V(v,u)))+5.15;for(let v of G.points)C1.set(h(v),z)}for(let G of A.bridges){let z=G.part==="stairs",v=G.points,u=W1(v,z?0.38:1.4);if(!u.length)continue;let l=u.at(-1).d,H1=C1.get(h(v[0]))??V(...v[0])+5.15,U1=V(...v.at(-1))+0.1,z1=Math.max(1,Math.round((H1-U1)/0.155)),d1=(e)=>z?H1+(U1-H1)*Math.round(e/l*z1)/z1:H1,y1=-10;for(let e=0;e<u.length;e++){let I1=u[e],K1=d1(I1.d);if(e){let R1=u[e-1],j1=d1(R1.d),u1=q8("#aea99b"),p1=G.width/2,Q2=B1(R1,-p1,j1),W2=B1(R1,p1,j1),a1=B1(I1,p1,j1),q2=B1(I1,-p1,j1);if(Y1(D,Q2,W2,a1,q2,u1),z&&j1!==K1)Y1(D,q2,a1,B1(I1,p1,K1),B1(I1,-p1,K1),q8("#877f70"));for(let A1 of[-1,1]){let _1=A1*p1;Y1(D,B1(R1,_1,j1),B1(I1,_1,j1),B1(I1,_1,K1-0.38),B1(R1,_1,j1-0.38),q8("#837d70"));for(let V2 of[0.52,1.08])q1(D,B1(R1,_1,j1+V2),B1(I1,_1,K1+V2),0.078,g3)}}if(I1.d-y1>=2.05||e===u.length-1){for(let R1 of[-1,1])q1(D,B1(I1,R1*G.width/2,K1),B1(I1,R1*G.width/2,K1+1.08),0.086,g3);y1=I1.d}}if(!z)for(let e of[u[0],u.at(-1)])q1(D,[e.x,V(e.x,e.z),e.z],[e.x,H1-0.38,e.z],0.6,"#959184")}for(let[G,z]of A.sportsPaint)S1(Q,W1(z,1.65),0,G,a8,0.082);for(let[G,z,v,u]of A.goals){let l=V((G[0]+z[0])/2,(G[1]+z[1])/2)+0.055,H1=(U1,z1,d1=0)=>[U1[0]-v[0]*d1,l+z1,U1[1]-v[1]*d1];for(let U1 of[G,z])q1(Q,H1(U1,0),H1(U1,u),0.1,a8),q1(Q,H1(U1,u),H1(U1,u*0.77,1.1),0.07,a8),q1(Q,H1(U1,u*0.77,1.1),H1(U1,0,1.5),0.07,a8);q1(Q,H1(G,u),H1(z,u),0.1,a8),q1(Q,H1(G,u*0.77,1.1),H1(z,u*0.77,1.1),0.07,a8)}let p=new Map;for(let G of W.values()){if(!p.has(G.group))p.set(G.group,[]);p.get(G.group).push({position:G.p,tint:G.c,surface:G.k})}for(let[G,z]of p)y.push(T3(G,P1,z,{position:3,tint:3,surface:1}));for(let G of y)G.setWide(J1);for(let G of[D,Q])G.traverse((z)=>{if(z.isMesh)z.renderOrder=S3});W.clear(),X()}return f}import*as U3 from"three";function E5($,J,X,N,A,K,H){let B=window.CAMPUS,U=[],V=new U3.Vector3,D=null;function Q(P){if(!H||P.button>0)return;D={id:P.currentTarget.dataset.id,x:P.clientX,y:P.clientY,pointer:P.pointerId},H.dispatchEvent(new PointerEvent("pointerdown",P)),P.preventDefault()}addEventListener("pointerup",(P)=>{if(!D||P.pointerId!==D.pointer)return;let{id:Q1,x:X1,y:Y1}=D;if(D=null,Q1&&Math.hypot(P.clientX-X1,P.clientY-Y1)<6)setTimeout(()=>A(Q1))},!0),addEventListener("pointercancel",()=>{D=null});let M=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function W(P){let Q1=J.get(P.id);if(Q1){let Y1=P.campus==="thu"&&P.point;return new U3.Vector3(Y1?Y1[0]:Q1.origin[0],Q1.bounds[4]+1.3,Y1?Y1[1]:Q1.origin[2])}let X1=P.point;if(!X1){let Y1=(P.x-B.screenOrigin[0])/2.1213203436,P1=(P.y-B.screenOrigin[1])/1.0606601718;X1=[(Y1+P1)/2,(P1-Y1)/2]}return new U3.Vector3(X1[0],N.height(...X1)+0.5,X1[1])}let L={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},O=Object.fromEntries(Object.entries(L).filter(([,P])=>P)),S=new Map;for(let P of $.values()){let Q1=W(P);if(!Number.isFinite(Q1.x)||!Number.isFinite(Q1.z))continue;let X1=M.indexOf(P.district);S.set(P.id,{id:P.id,name:P.name,short:O[P.id],district:P.district,pt:Q1,rank:X.has(P.id)||P.major?-1:X1<0?6:X1,known:!["未命名","待核","未核名","地图单体"].some((Y1)=>P.name.includes(Y1)),source:P.source,title:[P.name,...P.aliases||[]].join(" · ")})}let R=new Map,I=new Map,E=(P,Q1)=>Math.floor(P/30)+","+Math.floor(Q1/30);for(let P of S.values()){let Q1=E(P.pt.x,P.pt.z);if(!I.has(Q1))I.set(Q1,[]);I.get(Q1).push(P)}for(let P of S.values()){let Q1=Math.floor(P.pt.x/30),X1=Math.floor(P.pt.z/30);for(let Y1=-1;Y1<=1;Y1++)for(let P1=-1;P1<=1;P1++)for(let W1 of I.get(Q1+Y1+","+(X1+P1))||[]){if(W1===P||P.name.length<2||W1.name.length<2||!(P.name.includes(W1.name)||W1.name.includes(P.name)))continue;if((P.pt.x-W1.pt.x)**2+(P.pt.z-W1.pt.z)**2>900)continue;if(!R.has(P.id))R.set(P.id,[]);R.get(P.id).push(W1.id)}}let T=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],j=[...S.values()].sort((P,Q1)=>P.rank-Q1.rank),g=T.map(([P,Q1])=>S.has(P)?{...S.get(P),name:Q1||S.get(P).name,priority:!0}:null).filter(Boolean),q=new Set(g.map((P)=>P.id)),r=j.filter((P)=>$.get(P.id)?.major&&!q.has(P.id)),y=420,J1={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},Z1=[...S.values()].filter((P)=>P.known&&((P.id in L)||(P.district in J1))&&!q.has(P.id)&&P.name.length>=2&&P.name.length<=12).map((P)=>({...P,weight:P.id in L?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(P.name)?0.8:J1[P.district]})),f=N.info.labels.map(([P,Q1,X1])=>({pt:new U3.Vector3(P,X1-N.info.datum+0.12,Q1),n:X1,name:X1+" m"})),o=N.info.laser.map(([P,Q1,X1,Y1,P1,W1,B1])=>({pt:new U3.Vector3(P,N.height(P,Q1)+0.3,Q1),name:X1.toFixed(2)+" m · "+Y1,title:P1+" · "+W1+" · "+B1}));function d(P,Q1,X1,Y1,P1){let{clientWidth:W1,clientHeight:B1}=Q1,b1=P1.density==="major",S1=[],q1=new Set,$2=new Set,e1=0,N2=W1<600,m1=W1<600?12:28,D1=W1<600?42:55;function k(w,n,s=!1){if(!w)return;if(V.copy(w.pt),P1.flat&&n==="name")V.y=N.height(V.x,V.z)+0.5;if(V.project(P),V.z<-1||V.z>1||Math.abs(V.x)>1||V.y<-1||!s&&V.y>1)return;let a=n==="minor";if(a)n="name";let C1=a?N2?10:12:n==="name"?N2?10.5:13:n==="zone"?12:6.5,h=n==="name"?s?18:6:16,p=(V.x+1)*W1/2,G=s?Math.max(40,(1-V.y)*B1/2):(1-V.y)*B1/2,z=(w.name.length*C1+h)/2;if(p<z||p>W1-z||G<23||G>B1-8)return;if(!s&&b1&&n==="name"&&(G<Math.min(80,B1*0.16)||G>B1-Math.min(95,B1*0.12)))return;let v=a?6:b1?m1:4,u=a?26:b1?D1:25;if(!s&&(q1.has(w.name)||R.get(w.id)?.some((y1)=>$2.has(y1))||S1.some(([y1,e,I1])=>Math.abs(y1-p)<I1+z+v&&Math.abs(e-G)<u)))return;let l=U[e1];if(!l)l=document.createElement("button"),l.type="button",l.onpointerdown=Q,l.onclick=(y1)=>{if((!H||y1.detail===0)&&l.dataset.id)A(l.dataset.id)},U.push(l),K.append(l);if(e1++,l.hidden)l.hidden=!1;let H1=n==="name"?"marker"+(w.id===Y1?" selected":a?" minor":""):"height-label "+n;if(l.className!==H1)l.className=H1;if(l.textContent!==w.name)l.textContent=w.name;let U1=w.title||w.name,z1=w.id||"",d1=n==="name"?0:-1;if(l.title!==U1)l.title=U1;if(l.dataset.id!==z1)l.dataset.id=z1;if(l.tabIndex!==d1)l.tabIndex=d1;if(l.style.translate=Math.round(p)+"px "+Math.round(G)+"px",S1.push([p,G,z]),n==="name"){if(q1.add(w.name),w.id)$2.add(w.id)}}let M1=P1.density!=="none";if(M1&&P1.zones)for(let w of P1.zones)k(w,"zone");if(M1){let w=S.get(Y1),n=P1.focusPin?.id===Y1?P1.focusPin.pt:null,s=w&&P1.top?.(Y1);k(w&&n?{...w,pt:n}:w&&s>w.pt.y-1.3?{...w,pt:w.pt.clone().setY(s+1.3)}:w,"name",!0)}if(P1.laser)for(let w of o)k(w,"laser");if(P1.contours){for(let w of f)if(w.n%P1.interval===0)k(w,"contour")}let O1=J.get(Y1)?.bounds||$.get(Y1)?.bounds,Y=O1?(w)=>w.x>O1[0]-4&&w.x<O1[3]+4&&w.z>O1[2]-4&&w.z<O1[5]+4:()=>!1,F=j;if(P1.density==="major"){for(let w of r)V.copy(w.pt).project(P),w.distance=V.x**2+V.y**2;F=[...g,...r.sort((w,n)=>w.distance-n.distance)]}let b=Math.max(4,Math.min(10,Math.round(W1*B1/60000)+1));if(M1)for(let w of F){if(P1.density==="major"&&q1.size>=b)break;if(!w.known||w.id===Y1||Y(w.pt)||!w.priority&&(X1>680&&w.rank>4||X1>350&&w.rank>7))continue;k(w,"name")}if(M1&&P1.density==="major"&&X1<y){let w=X1*1.3,n=P1.center?.x??0,s=P1.center?.z??0,a=[];for(let p of Z1){if(X1>260&&p.weight>0.3||Math.abs(p.pt.x-n)>w||Math.abs(p.pt.z-s)>w||$2.has(p.id)||p.id===Y1||Y(p.pt))continue;if(V.copy(p.pt).project(P),Math.abs(V.x)>0.92||Math.abs(V.y)>0.92)continue;a.push([p.weight+Math.hypot(V.x,V.y*0.8),p])}a.sort((p,G)=>p[0]-G[0]);let C1=W1<600?5:9,h=0;for(let[,p]of a){if(h>=C1)break;let G=e1;if(k(p.short?{...p,name:p.short}:p,"minor"),e1>G)h++}}for(let w=e1;w<U.length;w++)if(!U[w].hidden)U[w].hidden=!0}return{render:d,anchor:W}}import{Controls as g6,MOUSE as I3,Quaternion as P5,Spherical as O5,TOUCH as D3,Vector2 as f8,Vector3 as m8,Plane as x6,Ray as b6,MathUtils as v6}from"three";var F5={type:"change"},K0={type:"start"},q5={type:"end"},x3=new b6,C5=new x6,f6=Math.cos(70*v6.DEG2RAD),r2=new m8,A8=2*Math.PI,z2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Q0=0.000001;class Y0 extends g6{constructor($,J=null){super($,J);if(this.state=z2.NONE,this.enabled=!0,this.target=new m8,this.cursor=new m8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:I3.ROTATE,MIDDLE:I3.DOLLY,RIGHT:I3.PAN},this.touches={ONE:D3.ROTATE,TWO:D3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new m8,this._lastQuaternion=new P5,this._lastTargetPosition=new m8,this._quat=new P5().setFromUnitVectors($.up,new m8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new O5,this._sphericalDelta=new O5,this._scale=1,this._panOffset=new m8,this._rotateStart=new f8,this._rotateEnd=new f8,this._rotateDelta=new f8,this._panStart=new f8,this._panEnd=new f8,this._panDelta=new f8,this._dollyStart=new f8,this._dollyEnd=new f8,this._dollyDelta=new f8,this._dollyDirection=new m8,this._mouse=new f8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=u6.bind(this),this._onPointerDown=y6.bind(this),this._onPointerUp=h6.bind(this),this._onContextMenu=n6.bind(this),this._onMouseWheel=c6.bind(this),this._onKeyDown=d6.bind(this),this._onTouchStart=l6.bind(this),this._onTouchMove=o6.bind(this),this._onMouseDown=p6.bind(this),this._onMouseMove=m6.bind(this),this._interceptControlDown=i6.bind(this),this._interceptControlUp=s6.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(F5),this.update(),this.state=z2.NONE}update($=null){let J=this.object.position;if(r2.copy(J).sub(this.target),r2.applyQuaternion(this._quat),this._spherical.setFromVector3(r2),this.autoRotate&&this.state===z2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let X=this.minAzimuthAngle,N=this.maxAzimuthAngle;if(isFinite(X)&&isFinite(N)){if(X<-Math.PI)X+=A8;else if(X>Math.PI)X-=A8;if(N<-Math.PI)N+=A8;else if(N>Math.PI)N-=A8;if(X<=N)this._spherical.theta=Math.max(X,Math.min(N,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(X+N)/2?Math.max(X,this._spherical.theta):Math.min(N,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let A=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let K=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),A=K!=this._spherical.radius}if(r2.setFromSpherical(this._spherical),r2.applyQuaternion(this._quatInverse),J.copy(this.target).add(r2),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let K=null;if(this.object.isPerspectiveCamera){let H=r2.length();K=this._clampDistance(H*this._scale);let B=H-K;this.object.position.addScaledVector(this._dollyDirection,B),this.object.updateMatrixWorld(),A=!!B}else if(this.object.isOrthographicCamera){let H=new m8(this._mouse.x,this._mouse.y,0);H.unproject(this.object);let B=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),A=B!==this.object.zoom;let U=new m8(this._mouse.x,this._mouse.y,0);U.unproject(this.object),this.object.position.sub(U).add(H),this.object.updateMatrixWorld(),K=r2.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(K!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(K).add(this.object.position);else if(x3.origin.copy(this.object.position),x3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(x3.direction))<f6)this.object.lookAt(this.target);else C5.setFromNormalAndCoplanarPoint(this.object.up,this.target),x3.intersectPlane(C5,this.target)}else if(this.object.isOrthographicCamera){let K=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),K!==this.object.zoom)this.object.updateProjectionMatrix(),A=!0}if(this._scale=1,this._performCursorZoom=!1,A||this._lastPosition.distanceToSquared(this.object.position)>Q0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Q0||this._lastTargetPosition.distanceToSquared(this.target)>Q0)return this.dispatchEvent(F5),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return A8/60*this.autoRotateSpeed*$;else return A8/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){r2.setFromMatrixColumn(J,0),r2.multiplyScalar(-$),this._panOffset.add(r2)}_panUp($,J){if(this.screenSpacePanning===!0)r2.setFromMatrixColumn(J,1);else r2.setFromMatrixColumn(J,0),r2.crossVectors(this.object.up,r2);r2.multiplyScalar($),this._panOffset.add(r2)}_pan($,J){let X=this.domElement;if(this.object.isPerspectiveCamera){let N=this.object.position;r2.copy(N).sub(this.target);let A=r2.length();A*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*A/X.clientHeight,this.object.matrix),this._panUp(2*J*A/X.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/X.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/X.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let X=this.domElement.getBoundingClientRect(),N=$-X.left,A=J-X.top,K=X.width,H=X.height;this._mouse.x=N/K*2-1,this._mouse.y=-(A/H)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(A8*this._rotateDelta.x/J.clientHeight),this._rotateUp(A8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(A8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-A8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(A8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-A8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),N=0.5*($.pageY+J.y);this._rotateStart.set(X,N)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),N=0.5*($.pageY+J.y);this._panStart.set(X,N)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,N=$.pageY-J.y,A=Math.sqrt(X*X+N*N);this._dollyStart.set(0,A)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),N=0.5*($.pageX+X.x),A=0.5*($.pageY+X.y);this._rotateEnd.set(N,A)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(A8*this._rotateDelta.x/J.clientHeight),this._rotateUp(A8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),N=0.5*($.pageY+J.y);this._panEnd.set(X,N)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,N=$.pageY-J.y,A=Math.sqrt(X*X+N*N);this._dollyEnd.set(0,A),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let K=($.pageX+J.x)*0.5,H=($.pageY+J.y)*0.5;this._updateZoomParameters(K,H)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new f8,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,X={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:X.deltaY*=16;break;case 2:X.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)X.deltaY*=10;return X}}function y6($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function u6($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function h6($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(q5),this.state=z2.NONE;break;case 1:let J=this._pointers[0],X=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:X.x,pageY:X.y});break}}function p6($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case I3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=z2.DOLLY;break;case I3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=z2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=z2.ROTATE}break;case I3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=z2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=z2.PAN}break;default:this.state=z2.NONE}if(this.state!==z2.NONE)this.dispatchEvent(K0)}function m6($){switch(this.state){case z2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case z2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case z2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function c6($){if(this.enabled===!1||this.enableZoom===!1||this.state!==z2.NONE)return;$.preventDefault(),this.dispatchEvent(K0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(q5)}function d6($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function l6($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case D3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=z2.TOUCH_ROTATE;break;case D3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=z2.TOUCH_PAN;break;default:this.state=z2.NONE}break;case 2:switch(this.touches.TWO){case D3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=z2.TOUCH_DOLLY_PAN;break;case D3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=z2.TOUCH_DOLLY_ROTATE;break;default:this.state=z2.NONE}break;default:this.state=z2.NONE}if(this.state!==z2.NONE)this.dispatchEvent(K0)}function o6($){switch(this._trackPointer($),this.state){case z2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case z2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case z2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case z2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=z2.NONE}}function n6($){if(this.enabled===!1)return;$.preventDefault()}function i6($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function s6($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as G1 from"three";import*as M8 from"three";function R5($,J,X,N,A){let K=!1,H=null,B=0,U=new M8.Box3;for(let V of J.models)if(V.signs)U.expandByPoint(new M8.Vector3(...V.bounds.slice(0,3))),U.expandByPoint(new M8.Vector3(...V.bounds.slice(3)));return function(D){let Q=J.signTexture;if(!Q||H||K||Date.now()<B||!D.intersectsBox(U))return;K=!0,e2(X+Q.file+"?v="+J.geometryRevision,{priority:"low"}).then((M)=>{M.anisotropy=8;let W=[],L=[];for(let R of J.models){let I=R.signs;if(!I)continue;for(let E=0;E<I.length;E+=5){for(let T=0;T<3;T++)W.push(R.origin[T]+I[E+T]/64);L.push(I[E+3]/(16*Q.size[0]),I[E+4]/(16*Q.size[1]))}}let O=new M8.BufferGeometry;O.setAttribute("position",new M8.Float32BufferAttribute(W,3)),O.setAttribute("uv",new M8.Float32BufferAttribute(L,2));let S=new M8.ShaderMaterial({uniforms:{...N,lettering:{value:M}},side:M8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
        `});H=new M8.Mesh(O,S),h8(H,()=>{$.add(H),A()})},()=>{K=!1,B=Date.now()+5000})}}function T5($,J,X,N,A){let K=null,H=null,B=null,U,V=[],D=new Map;function Q(L){for(let O of L)N(O)}function M(){clearTimeout(U),B?.terminate(),B=null,Q(V),V=[]}function W(L){if(L!==null&&Date.now()<(D.get(L)||0))L=null;if(L===H)return;if(M(),H=L,K)Q(K.meshes),K=null;if(L===null)return;U=setTimeout(()=>{let O=$[L],S=O.parts,R=0;B=new Worker("orbit-worker.js");let I=()=>{D.set(L,Date.now()+30000),M(),H=null,A()};function E(){let[T,j]=S[R];B.postMessage({key:L,url:"art/3d/parts/"+O.file+"-"+T+".bin.gz"+J,roofs:!0,groups:[[{index:L,origin:O.origin,offset:0,count:j,retint:O.retint}]]})}B.onerror=I,B.onmessage=({data:T})=>{if(T.error){I();return}if(T.batch){let j=X(T.batch);j.visible=!1,V.push(j)}if(T.done&&++R===S.length){K={index:L,meshes:V},V=[],B.terminate(),B=null;for(let j of K.meshes)j.visible=!0;A()}else if(T.done)E()},E()},180)}return{update:W,showing:(L)=>K?.index===L,requested:()=>H,meshes:()=>K?.meshes||[]}}import*as z8 from"three";var S5={},B0=6,j5=14;function b3(){return 0}function H0($){let J=(X)=>{let N=b3(X)>0;if(N==="FACADES"in $.defines)return;if(N)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(o2.tier),$8(J)}function r6($,J){let X=S5[J.includes("tsinghua")?"thu":"pku"]||{},N=new Float32Array($.length*B0*4);for(let[K,H]of $.entries()){let B=X[H.id];if(!B)continue;let U=K*B0*4,V=B.ent||[],D=V[0]||[0,0,-1,0],Q=V[1]||[0,0,-1,0];N.set([H.bounds[1],B.fh,B.g,B.st],U),N.set([B.wall[0]/255,B.wall[1]/255,B.wall[2]/255,B.sty+16*(B.flat||0)],U+4),N.set([B.w[0],B.w[1],B.w[2],B.w[3]],U+8),N.set([B.frame[0]/255,B.frame[1]/255,B.frame[2]/255,B.px],U+12),N.set([B.pz,D[0],D[1],D[2]*8+D[3]],U+16);let M=B.base?(B.base[0]>>3<<10|B.base[1]>>3<<5|B.base[2]>>3)*4+(B.bs||1):0;N.set([Q[0],Q[1],Q[2]*8+Q[3],M],U+20)}let A=new z8.DataTexture(N,B0,$.length,z8.RGBAFormat,z8.FloatType);return A.needsUpdate=!0,A}function z5($,J){let X={facadeTex:{value:r6($,J)},facadeLevel:{value:b3(o2.tier)}};return $8((N)=>{X.facadeLevel.value=b3(N)}),X}var k5=`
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
}`;function g5($,J,X){let A=(S5[X.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!A||!A.ent||b3(o2.tier)===0)return null;let K=[],H=[],B=[0.8,0.79,0.76],U=[0.7,0.69,0.66];function V(Q,M,W,L,O,S,R){let I=[[Q,M,W],[L,M,W],[L,O,W],[Q,O,W],[Q,M,S],[L,M,S],[L,O,S],[Q,O,S]],E=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[T,j,g,q]of E)for(let r of[T,j,g,T,g,q])K.push(...I[r]),H.push(R[0]*255,R[1]*255,R[2]*255,j5)}for(let[Q,M,W,L]of A.ent){let q=function(r,y,J1,Z1,f,o,d){let P=[Q+R*r+O*J1,Q+R*y+O*J1,Q+R*y+O*Z1,Q+R*r+O*Z1],Q1=[M+I*r+S*J1,M+I*y+S*J1,M+I*y+S*Z1,M+I*r+S*Z1];V(Math.min(...P),f,Math.min(...Q1),Math.max(...P),o,Math.max(...Q1),d)},O=W===0?1:W===1?-1:0,S=W===3?1:W===4?-1:0,R=S,I=-O,E=$.bounds[1],T=L/2+0.7,j=L>3?2.2:1.6,g=Math.min(A.g-0.25,3.05);if(q(-T,T,-0.4,j,E+g-0.22,E+g,B),L>3)q(-T+0.15,-T+0.4,j-0.35,j-0.1,E,E+g-0.22,U),q(T-0.4,T-0.15,j-0.35,j-0.1,E,E+g-0.22,U);for(let r=0;r<3;r++)q(-T+0.2-r*0.12,T-0.2+r*0.12,-0.3,0.5+(r+1)*0.32,E-0.02,E+0.38-r*0.12,U)}let D=new z8.BufferGeometry;return D.setAttribute("position",new z8.BufferAttribute(new Float32Array(K),3)),D.setAttribute("tint",new z8.BufferAttribute(new Uint8Array(H),4,!0)),D.setAttribute("owner",new z8.BufferAttribute(new Uint16Array(K.length/3).fill(J),1)),D.computeBoundingSphere(),D.computeBoundingBox(),D}import*as k8 from"three";function x5($,J){let X=1/0,N=1/0,A=1/0,K=-1/0,H=-1/0,B=-1/0;for(let U=0;U<J.length;U+=3){let V=J[U],D=J[U+1],Q=J[U+2];if(V<X)X=V;if(V>K)K=V;if(D<N)N=D;if(D>H)H=D;if(Q<A)A=Q;if(Q>B)B=Q}if(!(X<=K)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new k8.Box3(new k8.Vector3(X,N,A),new k8.Vector3(K,H,B)),$.boundingSphere=new k8.Sphere(new k8.Vector3((X+K)/2,(N+H)/2,(A+B)/2),Math.hypot(K-X,H-N,B-A)/2)}function b5($){let J=1/0,X=1/0,N=1/0,A=-1/0,K=-1/0,H=-1/0;for(let B=0;B<$.length;B+=3){let U=$[B],V=$[B+1],D=$[B+2];if(U<J)J=U;if(U>A)A=U;if(V<X)X=V;if(V>K)K=V;if(D<N)N=D;if(D>H)H=D}return J<=A?new k8.Box3(new k8.Vector3(J,X,N),new k8.Vector3(A,K,H)):new k8.Box3}import*as h1 from"three";var a6=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],t6=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],e6=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],$7=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class M0 extends Error{}var F3=null;function J7(){if(F3)return F3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};F3=class{constructor(X){this.real=X,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=F3.prototype;for(let X of e6)if(X in $)J[X]=function(...N){this.ops.push(1,X,N)};for(let X of a6)if(X in $)J[X]=function(...N){if(this.ops.push(1,X,N),this.mirror[X](...N),X==="save")this.stack.push({...this.state});else if(X==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let X of t6)if(X in $)J[X]=function(...N){return this.real[X](...N)};for(let X of $7)if(X in $)Object.defineProperty(J,X,{get(){return X in this.state?this.state[X]:this.real[X]},set(N){this.state[X]=N,this.ops.push(0,X,N)}});for(let X of Object.getOwnPropertyNames($))if(!(X in J)&&typeof Object.getOwnPropertyDescriptor($,X).value==="function")J[X]=()=>{throw new M0(X)};return F3}var v3=null;function v5($,J,X){let N=J7();if(!v3){let K=document.createElement("canvas");K.width=K.height=1,v3=K.getContext("2d")}v3.setTransform($.getTransform());let A=new N($);A.mirror=v3;try{J(A,...X)}catch(K){if(K instanceof M0)return null;throw K}return A.ops}function f5($,J,X,N){let A=X;while(A<J.length){let K=Math.min(J.length,A+1536);for(;A<K;A+=3)if(J[A]===0)$[J[A+1]]=J[A+2];else $[J[A+1]](...J[A+2]);if(performance.now()>=N)break}return A}var i8=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-xkxmn6vg.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-yqvtsezy.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-n3nmqw6z.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-96fvzf35.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-caa3r8m7.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-aywcmeym.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-vgafjnt2.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-wmbs6ta9.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-h0dv8c0q.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-xmecfg8x.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-91j68rg2.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-nfzdcb74.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-8w7vhk6h.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-f8k38kna.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-r6sdncex.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-k3dbsty2.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-f46ce4aj.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-1sfsxtzx.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-qv4jg5dm.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-q62m398r.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-2f2mg2hy.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-9t66bk9m.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-kk7gs9ga.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-kk7gs9ga.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-cyz8heq9.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-rt7a526d.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-k5qhh3nz.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-xwyye3vp.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-07hdebnt.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-0h32y2es.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-zyb54d4k.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-xg5djzz0.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-9c1gbsd7.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-606ycfty.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-42f7y8za.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-qda7ztdz.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-sh5tcp8w.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-4bxag0ph.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-4q84cq81.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-n9a3hx1f.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-n9a3hx1f.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-n9a3hx1f.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-n9a3hx1f.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-bmqt16f4.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-mxtjmtbg.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-2mmmh2bh.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-mqcq13h6.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-18zc65mp.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-bc6pbftk.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-xqfha6jf.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-zmafgw3c.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-zzm8yn7f.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-vy8ddsrz.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-p8vrp0g3.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-dh1h2brj.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-db3nwr8d.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-xvezrqp5.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-kws5vkpm.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-jwf7zdv9.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-9qffk8x8.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-6jac0qyg.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-99yr7vtw.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-3r96gy1d.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-92yrr9h5.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-ypjbwrfn.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-w0qdfpad.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-vg4yfbk1.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-agcz4fnm.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-87zbvdrf.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-eg5gwkrk.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-53h5k58y.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-dz290sbv.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-zrr5xvae.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-4rqhfppk.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-s6kg9239.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-d4e1yhq0.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-erc9cscn.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-erc9cscn.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-cqma8dta.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-2gasf9kj.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-xeg6xrbh.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-zfn6dsp0.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-qdmetapp.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-535sbghx.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-p9r8gy4e.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-sn3ba42k.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-1veb9ypk.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-g6pwczhn.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-jkwn9dqq.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-depsps8v.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-7ddr9y68.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-8vct54f8.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-x5gw9qh9.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-15x2dq89.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-kaprnsea.js")}],N0=[8000,20000,40000],u5=[[453.4,134.8,7]];function V0($){let J=i8.find((X)=>X.view&&(X.replaces.includes($)||X.place===$||X.clip?.model===$));return J?{tilt:25,...J.view}:null}function y5($={}){let J={...E1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new h1.Vector3(...p5($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new h1.Vector2(0,1)},flood:{value:new h1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new h1.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},X={};if($.fine)X.FINE=1;if($.flat)X.FLAT=1;if($.batch)X.BATCH=1;if($.vine)X.VINE=1;if($.lawn)X.LAWN=1;if($.roofTiles)X.ROOF_TILES=1;return new h1.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??h1.FrontSide,defines:X,vertexShader:`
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
      }`})}var W0=new WeakMap;function h5($){if(W0.has($))return W0.get($);let J=$.image,X=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),N=()=>[1,1,1,1];try{let A=document.createElement("canvas");A.width=A.height=X;let K=A.getContext("2d",{willReadFrequently:!0});K.drawImage(J,0,0,X,X);let H=K.getImageData(0,0,X,X).data,B=new Float64Array((X+1)*(X+1)*4);for(let D=0;D<X;D++)for(let Q=0;Q<X;Q++)for(let M=0;M<4;M++){let W=((D+1)*(X+1)+Q+1)*4+M;B[W]=H[(D*X+Q)*4+M]/255+B[W-4]+B[W-(X+1)*4]-B[W-(X+1)*4-4]}let U=(D,Q,M,W,L)=>{let O=(M-D)*(W-Q);for(let S=0;S<4;S++)L[S]+=B[(W*(X+1)+M)*4+S]-B[(Q*(X+1)+M)*4+S]-B[(W*(X+1)+D)*4+S]+B[(Q*(X+1)+D)*4+S];return O},V=(D,Q)=>{if(Q-D>=1)return[[0,X]];let M=D-Math.floor(D),W=M+(Q-D),L=Math.floor(M*X),O=Math.max(L+1,Math.ceil(W*X));return O<=X?[[L,O]]:[[L,X],[0,O-X]]};N=(D,Q,M,W)=>{let L=[0,0,0,0],O=0;if($.flipY){let S=1-W;W=1-Q,Q=S}for(let[S,R]of V(D,M))for(let[I,E]of V(Q,W))O+=U(S,I,R,E,L);return L.map((S)=>S/Math.max(1,O))}}catch{}return W0.set($,N),N}function Z7($,J){let X=[],N=[],A=[],K=[];$.updateMatrixWorld(!0);let H=new h1.Vector3;return $.traverse((B)=>{if(!B.isMesh)return;let U=B.geometry.index?B.geometry.toNonIndexed():B.geometry,V=B.material.uniforms||{},D=U.attributes.position,Q=U.attributes.color,M=U.attributes.uv,W=V.hasMap?.value>0.5?V.map.value:null,L=W?h5(W):null,O=V.tintColor?.value||{x:1,y:1,z:1},S=V.glow?.value||0,R=V.flood?.value;for(let I=0;I+2<D.count;I+=3){let E=[1,1,1,1];if(L&&M){let T=[M.getX(I),M.getX(I+1),M.getX(I+2)],j=[M.getY(I),M.getY(I+1),M.getY(I+2)];E=L(Math.min(...T),Math.min(...j),Math.max(...T)+0.0001,Math.max(...j)+0.0001)}for(let T=I;T<I+3;T++){H.fromBufferAttribute(D,T).applyMatrix4(B.matrixWorld),X.push(H.x,H.y,H.z);let j=Q?Q.getX(T):1,g=Q?Q.getY(T):1,q=Q?Q.getZ(T):1;N.push(j*O.x*E[0],g*O.y*E[1],q*O.z*E[2]);let r=R?.x>0?R.x*Math.exp(-Math.max(0,H.y-R.y)/R.z)*(0.3*j*O.x*E[0]+0.59*g*O.y*E[1]+0.11*q*O.z*E[2])*1.1:0;A.push(S*(1-E[3])+r),K.push(J)}}}),{pos:X,col:N,glow:A,slots:K}}function p5($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function X7($,J){let X=[],N=0;for(let Q of $){let M=Q.geometry;if(M.index)M=M.toNonIndexed();if(Q.matrix)M=M.clone().applyMatrix4(Q.matrix);if(!M.attributes.normal)M.computeVertexNormals();let W=M.attributes.position.array,L=M.attributes.normal.array,O=M.attributes.uv?.array,S=W.length/3;if(Q.uv){let[R,I,E,T]=Q.uv,j=new Float32Array(S*2);for(let g=0;g<S;g++){let q=O?Math.min(1,Math.max(0,O[2*g])):0.5,r=O?Math.min(1,Math.max(0,O[2*g+1])):0.5;j[2*g]=R+q*E,j[2*g+1]=I+(1-r)*T}O=j}X.push({part:Q,p:W,n:L,uv:O,count:S}),N+=S}let A=new Float32Array(N*3),K=new Float32Array(N*3),H=new Float32Array(N*3),B=new Float32Array(N*2),U=0;for(let{part:Q,p:M,n:W,uv:L,count:O}of X){if(A.set(M,U*3),K.set(W.length===M.length?W:W.subarray(0,M.length),U*3),Q.colors)H.set(Q.colors.length>O*3?Q.colors.slice(0,O*3):Q.colors,U*3);else{let[S,R,I]=p5(Q.color??16777215);for(let E=U*3,T=(U+O)*3;E<T;E+=3)H[E]=S,H[E+1]=R,H[E+2]=I}if(L)B.set(L.length>O*2?L.subarray(0,O*2):L,U*2);U+=O}let V=new h1.BufferGeometry;V.setAttribute("position",new h1.BufferAttribute(A,3)),V.setAttribute("normal",new h1.BufferAttribute(K,3)),V.setAttribute("color",new h1.BufferAttribute(H,3)),V.setAttribute("uv",new h1.BufferAttribute(B,2)),V.computeBoundingSphere(),V.computeBoundingBox();let D=new h1.Mesh(V,J);return D.layers.enable(2),D}function Q7($){let J=0;return $.traverse((X)=>{if(X.isMesh){let N=X.geometry;J+=(N.index?N.index.count:N.attributes.position.count)/3}}),J}function c8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let X=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let N of X){for(let A of Object.keys(N.uniforms||{}))if(A==="map"&&N.uniforms.map.value)N.uniforms.map.value.dispose();N.dispose()}})}function m5($,J,X,N,A=()=>{}){let K=0,H=()=>{clearTimeout(K),K=setTimeout(A,700)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let B=new h1.Group;B.name="landmarks",$.add(B);let U=new h1.Frustum,V=new h1.Matrix4,D=[];for(let Y of i8){if(!Y.load)continue;let F=J.find((C1)=>C1.campus===Y.campus);if(!F)continue;let b=Y.replaces.map((C1)=>F.models.find((h)=>h.id===C1)).filter(Boolean);if(Y.replaces.length&&!b.length)continue;let w=Y.clip&&F.models.find((C1)=>C1.id===Y.clip.model);if(Y.clip&&!w)continue;if(w&&!b.length)b.push(w);let n=new h1.Box3;if(b.length&&!Y.at)for(let C1 of b)n.expandByPoint(new h1.Vector3(...C1.bounds.slice(0,3))),n.expandByPoint(new h1.Vector3(...C1.bounds.slice(3)));else{let[C1,h]=Y.at,p=X(C1,h),G=Y.radius;n.set(new h1.Vector3(C1-G,p-1,h-G),new h1.Vector3(C1+G,p+G*1.5,h+G))}let s=b[0],a=s?{origin:s.origin,bounds:s.bounds,ground:s.bounds[1],center:{x:(s.bounds[0]+s.bounds[3])/2,z:(s.bounds[2]+s.bounds[5])/2},size:{x:s.bounds[3]-s.bounds[0],y:s.bounds[4]-s.bounds[1],z:s.bounds[5]-s.bounds[2]}}:{origin:[Y.at[0],X(...Y.at),Y.at[1]],bounds:n.min.toArray().concat(n.max.toArray()),ground:X(...Y.at),center:{x:Y.at[0],z:Y.at[1]},size:{x:Y.radius*2,y:Y.radius*1.5,z:Y.radius*2}};D.push({spec:Y,region:F,anchor:a,box:n,size:n.getSize(new h1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:D.length,baked:null})}let Q=Math.max(1,D.length),M=new Uint8Array(Q).fill(255),W=new h1.DataTexture(M,Q,1,h1.RedFormat,h1.UnsignedByteType);W.needsUpdate=!0;let L=y5({batch:!0,flat:!0,side:h1.DoubleSide,snow:0.8,wet:0.4,hidden:W,hiddenCount:Q}),O=new Map,S=!1;function R(Y,F){return I(Y,F?1:0)}function I(Y,F){return T(Y,F>=1?255:Math.round(Math.max(0,F)*127))}function E(Y,F){return T(Y,F<=0?255:F>=1?0:128+Math.round(F*126))}function T(Y,F){if(M[Y.slot]===F)return!1;return M[Y.slot]=F,W.needsUpdate=!0,!0}function j(){for(let Y of D)if(Y.target==="far"&&Y.shown!=="far"&&(Y.shown!==null||!Y.hidden)&&y(Y))f(Y,"far")}let g=260,q=new Set,r=0,y=(Y)=>{let F=O.get(Y.spec.campus);return Boolean(Y.baked&&F?.mesh&&!F.dirty&&F.mesh.parent)};function J1(Y){let F=q.delete(Y);Y.fade=null;let b=Y.built.get("prev");if(b&&Y.shown!=="prev")Y.built.delete("prev"),B.remove(b),c8(b),F=!0;for(let[w,n]of Y.built){let s=w===Y.shown,a=n.userData.fade?.value;if(n.visible!==s||a&&(a.x!==0||a.y!==1))F=!0;n.visible=s,a?.set(0,1)}return R(Y,Y.shown!=="far")||F}function Z1(Y){r=0;for(let F of q){let b=F.fade;b.elapsed=(b.elapsed||0)+(b.last===void 0?0:Math.min(50,Math.max(0,Y-b.last))),b.last=Y;let w=Math.min(1,b.elapsed/b.duration);if(w>=1){if(J1(F),F.clipAfter)F.clipAfter=!1,b1(F);if(b.voxels)H();continue}if(b.voxels){let s=b.voxels!=="near";for(let[a,C1]of F.built)if(C1.visible=a===b.to,a===b.to)C1.userData.fade?.value.set(...s?[0,w]:[1-w,1]);if(b.to!=="far")R(F,!0);else if(s)E(F,w);else I(F,1-w);continue}let n=b.to==="far"?1-w:w;for(let[s,a]of F.built){let C1=s===b.to?!0:s===b.from?!1:null;if(a.visible=C1!==null,C1!==null)a.userData.fade?.value.set(...C1===(b.to!=="far")?[0,n]:[n,1])}if(b.to==="far"||b.from==="far")I(F,n);else R(F,!0)}if(N(),q.size)r=requestAnimationFrame(Z1)}function f(Y,F){if(Y.fade?.to===F)return;let b=Y.fade?Y.fade.to:Y.shown;if(b===null&&Y.hidden&&M[Y.slot]===0&&y(Y))b="far";let w=Y.fade?J1(Y):!1,n=F==="far"?y(Y):Y.built.has(F),s=b!==null&&(b==="far"?y(Y):Y.built.has(b));if(F==="far"&&!n&&s){if(w)N();return}if(F==="far"&&!n&&b===null&&!Y.hidden){if(w)N();return}if(b===null&&n&&o(Y,F))return;if(Y.shown=F,b===F||!n||!s){if(J1(Y)||w)N();return}if(Y.fade={from:b,to:F,start:performance.now(),duration:g},q.add(Y),!r)r=requestAnimationFrame(Z1)}function o(Y,F){if(Y.hidden&&(Y.spec.replaces.length||Y.spec.clip))return!1;let b=Y.region.architecture,w=new Set(Y.spec.replaces.map((a)=>b.level(a))),n=!Y.spec.replaces.length||Y.spec.clip?"none":w.size===1?[...w][0]:null;if(!n){if(Y.voxelTries=(Y.voxelTries||0)+1,Y.voxelTries>4)return!1;for(let a of Y.spec.replaces)if(b.level(a)==="near")b.yieldTo(a);return clearTimeout(Y.voxelTimer),Y.voxelTimer=setTimeout(()=>{if(Y.shown===null&&Y.target===F&&!Y.fade)f(Y,F)},g+80),!0}Y.voxelTries=0;let s=g;if(Y.spec.clip)Y.clipAfter=!0;else{for(let a of Y.spec.replaces)b.replace(a,!0,s);Y.hidden=!0}if(Y.shown=F,Y.fade={from:null,to:F,start:performance.now(),duration:s,voxels:n},q.add(Y),!r)r=requestAnimationFrame(Z1);return H(),!0}function d(){S=!1;for(let[Y,F]of O){if(!F.dirty)continue;F.dirty=!1;let b=D.filter((z)=>z.spec.campus===Y&&z.baked),w=b.reduce((z,v)=>z+v.baked.slots.length,0),n=new Float32Array(w*3),s=new Float32Array(w*3),a=new Float32Array(w),C1=new Float32Array(w),h=0;for(let z of b)n.set(z.baked.pos,h*3),s.set(z.baked.col,h*3),a.set(z.baked.glow,h),C1.set(z.baked.slots,h),h+=z.baked.slots.length;let p=new h1.BufferGeometry;p.setAttribute("position",new h1.BufferAttribute(n,3)),p.setAttribute("color",new h1.BufferAttribute(s,3)),p.setAttribute("glowAmount",new h1.BufferAttribute(a,1)),p.setAttribute("slot",new h1.BufferAttribute(C1,1)),p.setAttribute("normal",new h1.BufferAttribute(new Float32Array(w*3),3)),p.setAttribute("uv",new h1.BufferAttribute(new Float32Array(w*2),2));let G=new h1.Box3;for(let z of b)G.union(z.baked.box);if(p.boundingBox=G,p.boundingSphere=G.isEmpty()?new h1.Sphere:G.getBoundingSphere(new h1.Sphere),F.mesh)F.mesh.geometry.dispose(),F.mesh.geometry=p;else{F.mesh=new h1.Mesh(p,L),F.mesh.renderOrder=p8,F.mesh.layers.enable(2),F.mesh.userData.batch=Y,F.mesh.frustumCulled=!0;let z=F.mesh;h8(z,()=>{B.add(z),j(),H(),N()})}}j(),H(),N()}function P(Y,F){Y.baked=Z7(F,Y.slot),Y.baked.box=b5(Y.baked.pos),Y.baked.textureSize=F2().textureSize,c8(F);let b=O.get(Y.spec.campus)||{mesh:null,dirty:!1};if(O.set(Y.spec.campus,b),b.dirty=!0,!S)S=!0,setTimeout(d,120)}function Q1(Y,F,b=!1){let n=F2().textureSize,s=[];return s.fade={value:new h1.Vector2(0,1)},{THREE:h1,detail:F,budget:N0[F],anchor:Y.anchor,ground:X,textureSize:n,paints:s,material:(a)=>y5({fade:s.fade,ground:Y.anchor.ground,planSide:Math.min(Y.anchor.size.x,Y.anchor.size.z),...Y.spec.floodlit?{flood:{strength:Y.spec.floodlit,base:Y.anchor.ground,reach:Y.spec.floodReach}}:{},...a}),merge:X7,dispose:c8,canvas(a,C1,h){let p=Math.min(1,n/Math.max(a,C1)),G=document.createElement("canvas");G.width=Math.max(1,Math.round(a*p)),G.height=Math.max(1,Math.round(C1*p));let z=G.getContext("2d",b?{willReadFrequently:!0}:void 0);z.scale(p,p);for(let u of[h].flat())s.push({c:z,draw:u,args:[a,C1]});let v=new h1.CanvasTexture(G);return s.textures=[...s.textures||[],v],v.flipY=!1,v.anisotropy=4,v.wrapS=v.wrapT=h1.RepeatWrapping,v}}}let X1=null;function Y1(Y,F,b=!1){let w=b?"far":F,n=F2().textureSize,s=Y.prebuilt.get(w);if(s){if(Y.prebuilt.delete(w),s.textureSize===n)return s.object;c8(s.object)}if(X1)return null;try{let a=Q1(Y,F,b),C1=Y.module.build(a);C1.userData.fade=a.paints.fade;let h=Q7(C1);if(h>N0[F])console.warn("Landmark",Y.spec.id,"detail",F,"uses",h,"triangles (budget",N0[F]+")");let p=[...a.paints];if(b)for(let G of a.paints.textures||[])p.push(()=>h5(G));if(!p.length)return C1;return X1={entry:Y,key:w,object:C1,steps:p,textures:a.paints.textures||[],textureSize:n,bake:b},null}catch(a){return console.error("Landmark",Y.spec.id,a),Y.failed=Date.now()+60000,null}}function P1(){let Y=X1,F=performance.now(),b=F+8;try{do{if(Y.ops){if(Y.at=f5(Y.ops.c,Y.ops.list,Y.at,b),Y.at<Y.ops.list.length)break;Y.ops=null;continue}if(performance.now()>F+3)break;let w=Y.steps.shift();if(typeof w==="function"){w();continue}let n=v5(w.c,w.draw,w.args);if(n)Y.ops={c:w.c,list:n},Y.at=0;else w.draw(w.c,...w.args)}while((Y.steps.length||Y.ops)&&performance.now()<b)}catch(w){return console.error("Landmark",Y.entry.spec.id,w),Y.entry.failed=Date.now()+60000,X1=null,c8(Y.object),!0}if(Y.steps.length||Y.ops)return!1;for(let w of Y.textures)w.needsUpdate=!0;return X1=null,Y.entry.prebuilt.set(Y.key,{object:Y.object,textureSize:Y.textureSize}),!0}let W1=(Y,F,b)=>{let w=F2().textureSize;if(b)return Y.baked?.textureSize===w;return(Y.pending.get(F)||Y.built.get(F))?.userData.textureSize===w};function B1(Y,F,b){let w=b?"far":F;if(Y.target=w,Y.shown===w&&W1(Y,F,b))return;if(b){if(!W1(Y,0,!0)){let n=Y1(Y,0,!0);if(!n)return;P(Y,n)}f(Y,"far")}else if(!W1(Y,F,!1)){let n=F2().textureSize,s=Y1(Y,F);if(!s)return;if(s.userData.textureSize=n,s.name=Y.spec.id,s.traverse((a)=>{if(a.isMesh){if(!a.userData.noShadow)a.layers.enable(2);if(a.userData.landmark=Y,!a.material.transparent)a.renderOrder=p8}}),Y.pending.set(F,s),h8(s,()=>{if(Y.pending.get(F)!==s){c8(s);return}Y.pending.delete(F);let a=Y.built.get(F);if(a&&Y.target!==F&&(Y.shown===F||Y.fade?.from===F||Y.fade?.to===F)){c8(s);return}if(a){if(Y.fade)J1(Y);if(Y.shown===F&&Y.target===F){let C1=Y.built.get("prev");if(C1)B.remove(C1),c8(C1);Y.built.set("prev",a),Y.shown="prev"}else B.remove(a),c8(a)}if(Y.built.set(F,s),s.visible=!1,B.add(s),Y.target===F){if(a&&Y.shown===F)Y.shown=null;f(Y,F),b1(Y)}H(),N()}),Y.shown===null&&!Y.baked)return;if(Y.shown===null)f(Y,"far")}else f(Y,F);b1(Y)}function b1(Y){if(Y.hidden||Y.shown===null||Y.clipAfter)return;Y.hidden=!0;for(let F of Y.spec.replaces)Y.region.architecture.replace(F,!0);if(Y.spec.clip){let F=Y.anchor.ground;Y.clipBoxes??=Y.spec.clip.boxes.map(([b,w,n,s,a,C1])=>[b,w+F,n,s,a+F,C1]),Y.region.architecture.clip(Y.spec.clip.model,Y.clipBoxes,!0)}H()}let S1=new Map,q1=0,$2=!1,e1=globalThis.requestIdleCallback?(Y)=>requestIdleCallback(Y,{timeout:250}):(Y)=>setTimeout(Y,30);function N2(){if(q1=0,X1){if(P1()){if(k)M1(...k)}if(X1||S1.size)q1=e1(N2);return}let Y=null;for(let[F,b]of S1)if(!Y||b.priority>Y[1].priority)Y=[F,b];if(!Y)return;if($2&&!Y[0].prebuilt.has(Y[1].far?"far":Y[1].detail)&&!W1(Y[0],Y[1].detail,Y[1].far)){q1=setTimeout(N2,200);return}if(S1.delete(Y[0]),B1(Y[0],Y[1].detail,Y[1].far),S1.size||X1)q1=e1(N2)}function m1(Y,F,b,w){if(W1(Y,F,b)){S1.delete(Y),B1(Y,F,b);return}if(Y.shown===null&&Y.hidden&&!Y.fade){let n=[...Y.built.keys()].filter((a)=>a!=="prev").sort((a,C1)=>Math.abs(a-F)-Math.abs(C1-F)),s=b&&y(Y)?"far":n.length?n[0]:y(Y)?"far":null;if(s!==null)Y.target=s,f(Y,s)}if(S1.set(Y,{detail:F,far:b,priority:w}),!q1)q1=e1(N2)}function D1(Y){if(Y.shown===null)return;Y.target=null;let F=q.delete(Y);Y.fade=null;for(let b of Y.built.values())F||=b.visible,b.visible=!1,b.userData.fade?.value.set(0,1);if(Y.baked)F=R(Y,!1)||F;if(Y.shown=null,F)N()}let k=null;function M1(Y,F,b){k=[Y,F,b],V.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),U.setFromProjectionMatrix(V);let w=F2();for(let n of D){if(!U.intersectsBox(n.box)){S1.delete(n),D1(n);continue}let s=n.size*F.clientHeight/b,a=n.target??n.shown,C1=a!==null&&a!=="far",h=s<=(C1?110:140),p=Math.min(w.landmarkDetail,s>(a===2?440:520)?2:s>(C1?110:140)?1:0);if(n.module){m1(n,p,h,s);continue}if(n.loading||Date.now()<n.failed)continue;n.loading=!0,n.spec.load().then((G)=>{if(n.module=G.default,n.loading=!1,k)M1(...k)}).catch((G)=>{n.loading=!1,n.failed=Date.now()+30000,console.warn("Landmark module",n.spec.id,G)})}}$8(()=>{let Y=F2();for(let F of D){for(let[b,w]of F.built)if(b>Y.landmarkDetail){if(B.remove(w),c8(w),F.built.delete(b),F.shown===b)F.shown=null}for(let b of F.pending.keys())if(b>Y.landmarkDetail)F.pending.delete(b)}if(k)M1(...k)});let O1=new WeakMap;return{update:M1,motion(Y){$2=Y},state(){let Y=k;if(!Y)return[];return D.filter((F)=>U.intersectsBox(F.box)).map((F)=>({id:F.spec.id,shown:F.shown,pixels:Math.round(F.size*Y[1].clientHeight/Y[2]),queued:S1.has(F),built:[...F.built.keys()],painting:X1?.entry===F,hidden:F.hidden,batch:M[F.slot],fade:F.fade&&[F.fade.from,F.fade.to,F.fade.voxels||""].join(">"),levels:F.spec.replaces.map((b)=>F.region.architecture.level?.(b)).join(","),target:F.target}))},top(Y){let F=D.find((w)=>w.spec.place===Y||w.spec.replaces.includes(Y)||w.spec.clip?.model===Y),b=F&&[...F.built.values()].find((w)=>w.visible);if(!b)return null;if(!O1.has(b))O1.set(b,new h1.Box3().setFromObject(b).max.y);return O1.get(b)},pick(Y){let F=Y.intersectObjects(B.children.filter((b)=>b.visible),!0);for(let b of F){let w=b.object.userData.landmark;if(b.object.userData.batch){if(w=D[b.object.geometry.attributes.slot.getX(b.face.a)],!w||M[w.slot])continue}if(!w)continue;let n=w.spec.place||w.spec.replaces[0]||w.spec.clip?.model;if(n)return{id:n,distance:b.distance}}},group:B}}import*as l1 from"three";var c5=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var G0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],L3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],d5=800,f3=p8+0.25,l5=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),E8={...E1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},y3=1.3,o5=Math.log(1.15),U0=`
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
}`;async function Y7($){let J=await u2("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function B7($,J,X){let N=J.templates[X],K=N.vertexCount,H=N.vertexOffset*16,B=new DataView($),U=new Float32Array(K*3),V=new Int8Array(K*3),D=new Uint16Array(K*2),Q=new Uint8Array(K),M=new Uint8Array(K),W=new Uint8Array(K);for(let O=0;O<K;O++){let S=H+O*16;for(let R=0;R<3;R++)U[3*O+R]=B.getInt16(S+2*R,!0)/64,V[3*O+R]=B.getInt8(S+6+R);Q[O]=B.getUint8(S+9),D[2*O]=B.getUint16(S+10,!0),D[2*O+1]=B.getUint16(S+12,!0),M[O]=B.getUint8(S+14),W[O]=B.getUint8(S+15)}let L=new l1.BufferGeometry;return L.setAttribute("position",new l1.BufferAttribute(U,3)),L.setAttribute("normal",new l1.BufferAttribute(V,3,!0)),L.setAttribute("uv",new l1.BufferAttribute(D,2,!0)),L.setAttribute("kind",new l1.BufferAttribute(Q,1)),L.setAttribute("drop",new l1.BufferAttribute(M,1)),L.setAttribute("ao",new l1.BufferAttribute(W,1)),L.setIndex(new l1.BufferAttribute(new Uint16Array($,J.vertexBytes+N.indexOffset*2,N.indexCount),1)),L}function H7($){let J=$.attributes.kind.array,X=$.attributes.position.array,N=$.index.array,A=[],K=[];for(let W=0;W<J.length;W++)if(J[W]===2)K.push(W);for(let W=0;W<N.length;W+=3)if(J[N[W]]===4)A.push(N[W],N[W+1],N[W+2]);if(K.length<8)return null;let H=0,B=0,U=K[0],V=K[0];for(let W of K){if(H+=X[W*3],B+=X[W*3+2],X[W*3+1]>X[U*3+1])U=W;if(X[W*3+1]<X[V*3+1])V=W}H/=K.length,B/=K.length;let D=[,,,,,,].fill(-1),Q=[,,,,,,].fill(-1);for(let W of K){if(W===U||W===V)continue;let L=X[W*3]-H,O=X[W*3+2]-B,S=L*L+O*O,R=Math.floor((Math.atan2(O,L)/Math.PI+1)*3)%6;if(S>Q[R])Q[R]=S,D[R]=W}let M=D.filter((W)=>W>=0);if(M.length<3)return null;for(let W=0;W<M.length;W++){let L=M[W],O=M[(W+1)%M.length];A.push(U,L,O,V,O,L)}return A}function M7($,J,X){let K=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],H=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],B=[150,170,230,230,170,150],U=[0.5,0.75,0.5,0.6666666666666666],V=[],D=[],Q=[],M=[],W=[],L=[],O=[],S=[];for(let E of $){let T=0,j=Math.abs(Math.sin(E[0][0]*12.9898+E[0][1]*78.233)*43758.5453)%1;for(let g=0;g<E.length;g++){let[q,r]=E[g],[y,J1]=E[Math.max(0,g-1)],[Z1,f]=E[Math.min(E.length-1,g+1)],o=Z1-y,d=f-J1,P=Math.hypot(o,d)||1;if(o/=P,d/=P,g)T+=Math.hypot(q-y,r-J1);let Q1=d,X1=-o,Y1=J(q,r),P1=U[0]+(U[1]-U[0])*Math.abs(T/4%2-1),W1=V.length/3;if(K.forEach(([B1,b1],S1)=>{V.push(q+Q1*B1,Y1+b1,r+X1*B1),D.push(Math.round(Q1*H[S1][0]*127),Math.round(H[S1][1]*127),Math.round(X1*H[S1][0]*127)),Q.push(Math.round(P1*65535),Math.round((U[2]+(U[3]-U[2])*S1/5)*65535)),M.push(2),W.push(0),L.push(B[S1]),O.push(6,j,1)}),g)for(let B1=0;B1<5;B1++){let b1=W1-6+B1,S1=W1+B1;S.push(b1,S1,b1+1,b1+1,S1,S1+1)}}}let R=new l1.BufferGeometry;R.setAttribute("position",new l1.BufferAttribute(new Float32Array(V),3)),R.setAttribute("normal",new l1.BufferAttribute(new Int8Array(D),3,!0)),R.setAttribute("uv",new l1.BufferAttribute(new Uint16Array(Q),2,!0)),R.setAttribute("kind",new l1.BufferAttribute(new Uint8Array(M),1)),R.setAttribute("drop",new l1.BufferAttribute(new Uint8Array(W),1)),R.setAttribute("ao",new l1.BufferAttribute(new Uint8Array(L),1)),R.setAttribute("treeInfo",new l1.BufferAttribute(new Float32Array(O),3)),R.setIndex(new l1.BufferAttribute(new Uint32Array(S),1)),R.computeBoundingSphere();let I=new l1.Mesh(R,X);return I.renderOrder=f3,I.layers.enable(3),I}function I0($,J,X,N,A,K,H=new Set,B=[]){let U=new l1.Group;$.add(U);let V=new Set(c5.map(([h,p])=>h+","+p)),D=(h)=>u5.some(([p,G,z])=>(h[1]-p)**2+(h[2]-G)**2<z*z),Q=[],M=[];J.forEach((h,p)=>{if(!V.has(h[1]+","+h[2])&&!D(h)&&!H.has(h))Q.push(h),M.push(Number(A[p])||0)});let W=new Uint8Array(Q.length),L=new Uint8Array(Q.length),O=new l1.ShaderMaterial({uniforms:E8,vertexShader:U0,fragmentShader:D0,side:l1.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:l1.EqualDepth,depthWrite:!1}),S=new l1.ShaderMaterial({uniforms:E8,vertexShader:U0,fragmentShader:D0,side:l1.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),R=new l1.ShaderMaterial({uniforms:E8,vertexShader:U0,fragmentShader:D0,side:l1.DoubleSide}),I=new l1.Object3D,E=new Map,T=new Map,j=!1,g,q=L3[F2().treeDetail]||L3[2],r=[],y=!1,J1=null,Z1=0,f=null,o=!1,d=()=>!F2().treeDetail;E8.treeClumps.value=d()?0:1;let P=new Set,Q1=0,X1=0,Y1=0,P1=0,W1=new Map,B1=new Float32Array(Q.length),b1=(h)=>Math.abs(Math.round(h[1]*7+h[2]*13))%2,S1=(h)=>Math.abs(Math.sin(h[1]*12.9898+h[2]*78.233)*43758.5453)%1,q1=(h)=>{let[,p,G,z]=h;return I.position.set(p,N(p,G),G),I.rotation.set(0,Math.abs(p*19+G*37)%6.28,0),I.scale.setScalar(z),I.updateMatrix(),I.matrix};function $2(h){let p=M[h];return p===1?5:p===2?7:p===3?4:p===4?2:p===5?9:0}let e1=v8.then(()=>Promise.all([Y7("trees-species.bin.gz"),u2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((h)=>h.ok?h.json():null).catch(()=>null),C8(()=>e2("art/3d/tree-atlas.webp")),r8()])).then(([h,p,G,z])=>{z.flipY=!1,z.anisotropy=4,z.generateMipmaps=!0,z.minFilter=l1.LinearMipmapLinearFilter,E8.treeAtlas.value=z,E8.treeBark.value=p.barkCells.map((e)=>new l1.Vector4(...e));let v=new Map;J.forEach((e,I1)=>v.set(e,I1)),Q.forEach((e,I1)=>{let K1=G?.species?.[v.get(e)];W[I1]=K1===void 0?$2(I1):parseInt(K1,36),L[I1]=G?.paint?.[v.get(e)]==="1"?16:0;let R1=G?.scale?.[v.get(e)];if(R1)Q[I1]=[e[0],e[1],e[2],R1]});let u=Q.map((e)=>e[3]).sort((e,I1)=>e-I1),l=u[u.length>>1]||1;Q.forEach((e,I1)=>{let K1=Math.abs(Math.sin(e[1]*39.3468+e[2]*11.135)*24634.6345)%1;B1[I1]=Math.min(1.1,Math.max(0.93,Math.sqrt(e[3]/l)))*(0.97+0.15*K1)});let H1=new Map,U1=(e)=>{if(!H1.has(e))H1.set(e,B7(h,p,e));return H1.get(e)},z1=(e,I1)=>{let K1=0,R1=0,j1=0,u1=e.map((d2)=>{let v2=U1(G0[W[d2]]+(I1?"-farlow-":"-far-")+b1(Q[d2]));return K1+=v2.attributes.position.count,R1+=v2.index.count,v2.userData.coarse??=H7(v2)||Array.from(v2.index.array),j1+=v2.userData.coarse.length,v2}),p1=new Float32Array(K1*3),Q2=new Int8Array(K1*3),W2=new Uint16Array(K1*2),a1=new Uint8Array(K1),q2=new Uint8Array(K1),A1=new Uint8Array(K1),_1=new Float32Array(K1*3),V2=new Uint32Array(R1),R2=new Uint32Array(j1),p2=new Map,T2=0,D8=0,K2=0;e.forEach((d2,v2)=>{let Y2=u1[v2],N8=Y2.attributes.position.count,J2=q1(Q[d2]).elements,m2=Y2.attributes.position.array,d8=Y2.attributes.normal.array,P8=W[d2],W8=S1(Q[d2]);for(let f2=0,r1=3*T2;f2<N8;f2++,r1+=3){let J8=m2[3*f2],n2=m2[3*f2+1],R8=m2[3*f2+2];p1[r1]=J2[0]*J8+J2[4]*n2+J2[8]*R8+J2[12],p1[r1+1]=J2[1]*J8+J2[5]*n2+J2[9]*R8+J2[13],p1[r1+2]=J2[2]*J8+J2[6]*n2+J2[10]*R8+J2[14];let w8=d8[3*f2],$1=d8[3*f2+1],N1=d8[3*f2+2],n1=J2[0]*w8+J2[4]*$1+J2[8]*N1,i1=J2[1]*w8+J2[5]*$1+J2[9]*N1,t1=J2[2]*w8+J2[6]*$1+J2[10]*N1,Z2=127/(Math.hypot(n1,i1,t1)||1);Q2[r1]=Math.round(n1*Z2),Q2[r1+1]=Math.round(i1*Z2),Q2[r1+2]=Math.round(t1*Z2),_1[r1]=P8,_1[r1+1]=W8,_1[r1+2]=1}W2.set(Y2.attributes.uv.array,T2*2),a1.set(Y2.attributes.kind.array,T2),q2.set(Y2.attributes.drop.array,T2),A1.set(Y2.attributes.ao.array,T2);for(let f2=0;f2<Y2.index.count;f2++)V2[D8+f2]=Y2.index.array[f2]+T2;for(let f2 of Y2.userData.coarse)R2[K2++]=f2+T2;p2.set(d2,{start:T2,count:N8,template:Y2}),T2+=N8,D8+=Y2.index.count});let b2=new l1.BufferGeometry;b2.setAttribute("position",new l1.BufferAttribute(p1,3)),b2.setAttribute("normal",new l1.BufferAttribute(Q2,3,!0)),b2.setAttribute("uv",new l1.BufferAttribute(W2,2,!0)),b2.setAttribute("kind",new l1.BufferAttribute(a1,1)),b2.setAttribute("drop",new l1.BufferAttribute(q2,1)),b2.setAttribute("ao",new l1.BufferAttribute(A1,1)),b2.setAttribute("treeInfo",new l1.BufferAttribute(_1,3)),b2.setIndex(new l1.BufferAttribute(V2,1));let k2=new l1.Mesh(b2,R);k2.renderOrder=f3,k2.layers.enable(3),k2.userData.full=b2.index,k2.userData.coarse=new l1.BufferAttribute(R2,1),b2.computeBoundingSphere();for(let d2 of p2.values())d2.mesh=k2;return{mesh:k2,refs:p2}},d1=()=>{let e=new Map;return Q.forEach((I1,K1)=>{let R1=[Math.floor(I1[1]/d5),Math.floor(I1[2]/d5)].join("/");if(!e.has(R1))e.set(R1,[]);e.get(R1).push(K1)}),[...e.values()]},y1=(e,I1)=>{for(let K1 of r)U.remove(K1),K1.geometry.dispose();r=[],E.clear(),y=I1,J1=null;for(let{mesh:K1,refs:R1}of e){if(o)K1.geometry.setIndex(K1.userData.coarse);U.add(K1),r.push(K1);for(let[j1,u1]of R1)E.set(j1,u1)}for(let K1 of D1)N2(K1,!1);for(let K1 of P)if(W1.has(K1))F(K1,W1.get(K1));else N2(K1,!1)};if(f=(e,I1=!1)=>{let K1=++Z1,R1=d1();if(!I1){y1(R1.map((p1)=>z1(p1,e)),e);return}let j1=[];J1=e;let u1=()=>{if(K1!==Z1){for(let p1 of j1)p1.mesh.geometry.dispose();return}if(j1.push(z1(R1[j1.length],e)),j1.length<R1.length){l5(u1);return}y1(j1,e),X()};l5(u1)},f(d()),B.length)U.add(M7(B,N,R));for(let e of G0)for(let I1 of[0,1]){let K1=e+"-near-"+I1,R1=U1(K1).clone();R1.setAttribute("treeInfo",new l1.InstancedBufferAttribute(new Float32Array(Math.max(3*L3[2].count,q.count)*3),3));let j1=new l1.InstancedMesh(R1,O,Math.max(3*L3[2].count,q.count));j1.renderOrder=f3,j1.layers.enable(3),j1.count=0,j1.frustumCulled=!1;let u1=new l1.InstancedMesh(R1,S,j1.instanceMatrix.count);u1.instanceMatrix=j1.instanceMatrix,u1.renderOrder=f3-0.01,u1.layers.enable(3),u1.count=0,u1.visible=!1,u1.frustumCulled=!1,j1.userData.pre=u1,U.add(u1,j1),T.set(K1,j1)}if(j=!0,X(),K?.(),m1)M1(m1);if(g)b(...g)}).catch((h)=>console.warn("Trees",h));function N2(h,p){let{mesh:G,start:z,count:v}=E.get(h),u=G.geometry.attributes.kind,l=E.get(h).kinds??=u.array.slice(z,z+v);if(p)u.array.set(l,z);else u.array.fill(9,z,z+v);u.addUpdateRange(z,v),u.needsUpdate=!0}let m1=null,D1=new Set,k=(h)=>{let p=h[1]-m1.x,G=h[2]-m1.z,z=p*m1.dx+G*m1.dz;return z>-(m1.back??m1.r)&&z<m1.length&&Math.abs(p*m1.dz-G*m1.dx)<m1.r+3.4*h[3]};function M1(h){if(m1=h,!j)return;for(let p of D1)if(!P.has(p))N2(p,!0);if(D1=new Set,m1)Q.forEach((p,G)=>{if(k(p)){if(D1.add(G),!P.has(G))N2(G,!1)}});if(Q1=0,g)b(...g);X()}let O1=(h)=>Math.max(1,Math.round(q.span*B1[h])),Y=1.24;function F(h,p){let{mesh:G,start:z,count:v}=E.get(h),u=G.geometry.attributes.treeInfo,l=p?-p:1;for(let H1=z;H1<z+v;H1++)u.array[3*H1+2]=l;u.addUpdateRange(3*z,3*v),u.needsUpdate=!0}function b(h,p,G=g?.[2]){if(g=[h.clone(),p,G],!j)return;let{flat:z,radius:v}=q,u=G?Math.sin(G.azimuth):0,l=G?Math.cos(G.azimuth):0,H1=G?Math.sin(G.pitch):1,U1=G?Math.cos(G.pitch):0,z1=G&&!z?(A1)=>{let _1=A1[1]-h.x,V2=A1[2]-h.z;return Math.hypot(_1*l-V2*u,(_1*u+V2*l)*H1-5.5*A1[3]*U1)}:(A1)=>Math.hypot(A1[1]-h.x,A1[2]-h.z),d1=12+0.2*p,y1=p*(G?.aspect||1)/2,e=p/2,I1=G&&!z?(A1)=>{let _1=A1[1]-h.x,V2=A1[2]-h.z;return Math.max(0,Math.abs(_1*l-V2*u)-y1,Math.abs((_1*u+V2*l)*H1-5.5*A1[3]*U1)-e)}:()=>0,K1=q.span*Y*y3,R1=z?()=>p<=q.span:(A1)=>p<K1*(P.has(A1)?1.5:1.25),j1=G?.aspect||1,u1=G&&!z?(A1)=>{let _1=A1[1]-h.x,V2=A1[2]-h.z;return Math.max(Math.abs(_1*l-V2*u)/j1,Math.abs((_1*u+V2*l)*H1-5.5*A1[3]*U1))}:z1,p1=Q.map((A1,_1)=>[z?z1(A1):u1(A1),_1,I1(A1)]).filter(([A1,_1,V2])=>!D1.has(_1)&&R1(_1)&&(!z||A1<v)&&V2<(P.has(_1)?2*d1:d1)).sort((A1,_1)=>P.has(_1[1])-P.has(A1[1])||A1[0]-_1[0]),Q2=p1.filter((A1)=>A1[2]===0);Y1=Q2.length,p1.length=Math.min(p1.length,3*q.count);let W2=(A1)=>(A1[1]-h.x)*u+(A1[2]-h.z)*l;p1.sort(G&&!z?(A1,_1)=>W2(Q[_1[1]])-W2(Q[A1[1]]):(A1,_1)=>A1[0]-_1[0]);let a1=new Set(p1.map(([,A1])=>A1));if(!z){let A1=Math.exp(Math.round(Math.log(p)/o5)*o5),_1=E8.treeShadowSpan.value;if(A1!==_1){let V2=(R2)=>[...W1.values()].some((p2)=>R2>p2&&R2<p2*y3);if(E8.treeShadowSpan.value=A1,V2(_1)||V2(A1))X1++,X()}}if(Math.abs(p-Q1)<Q1*0.12&&a1.size===P.size&&[...a1].every((A1)=>P.has(A1)))return;for(let A1 of P)if(!a1.has(A1)){if(W1.has(A1))F(A1,0),W1.delete(A1);N2(A1,!D1.has(A1))}for(let A1 of T.values())A1.count=0,A1.visible=!1;let q2=new Set;for(let[A1,_1]of p1){let V2=Q[_1],R2=T.get(G0[W[_1]]+"-near-"+b1(V2)),p2=R2.geometry.attributes.treeInfo;if(R2.count>=R2.instanceMatrix.count)continue;let T2=q.detail;if(z){if(!P.has(_1))N2(_1,!1)}else{let D8=O1(_1),K2=P.has(_1)?W1.get(_1):void 0,b2=Math.max(1,Math.floor(p/y3)),k2=K2??D8;if(K2===void 0&&b2<D8&&Q1>0)k2=b2,w.add(_1);if(W1.get(_1)!==k2)F(_1,k2),W1.set(_1,k2);T2+=2+k2,n.set(_1,[R2,R2.count])}R2.visible=!0,q2.add(_1),p2.setXYZ(R2.count,W[_1]+L[_1],S1(V2),T2),p2.needsUpdate=!0,R2.setMatrixAt(R2.count++,q1(V2)),R2.instanceMatrix.needsUpdate=!0}for(let A1 of P)if(!q2.has(A1)&&a1.has(A1)){if(W1.has(A1))F(A1,0),W1.delete(A1);N2(A1,!0)}for(let A1 of T.values())A1.userData.pre.count=A1.count,A1.userData.pre.visible=A1.visible;if(P1=Q2.filter((A1)=>!q2.has(A1[1])).length,P=q2,Q1=p,X1++,X(),w.size&&!a)a=setTimeout(C1,s)}let w=new Set,n=new Map,s=60,a=0;function C1(){a=0;let h=g?.[1];for(let p of w){let G=n.get(p);if(!P.has(p)||!G||!h){w.delete(p);continue}let z=O1(p),v=W1.get(p)??z,u=v>=h?z:Math.min(z,Math.max(v+1,Math.round(v*1.04)));if(u>=z)u=z,w.delete(p);F(p,u),W1.set(p,u);let[l,H1]=G,U1=l.geometry.attributes.treeInfo;U1.setZ(H1,q.detail+2+u),U1.needsUpdate=!0}if(w.size)a=setTimeout(C1,s);else X1++;X()}if($8((h,p)=>{q=L3[p.treeDetail]||L3[2],Q1=0,E8.treeClumps.value=p.treeDetail>0?1:0;let G=!p.treeDetail;if(f){if(G===y)Z1++,J1=null;else if(G!==J1)f(G,!0)}if(g)b(...g)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:E8,stats:()=>({kept:Q.length,shown:P.size,wanted:Y1,hullIn:P1,rising:w.size,fading:W1.size,shadowSpan:E8.treeShadowSpan.value,c:[...W1.values()].sort((h,p)=>h-p)})};return{group:U,update:b,get version(){return X1},loaded:e1.then(()=>{},()=>{}),coarse(h){if(h===o)return;o=h;for(let p of r)p.geometry.setIndex(h?p.userData.coarse:p.userData.full)},cut(h){if(h!==m1&&(h||m1))M1(h)},season(h,p){if(p!==void 0)E8.treeDay.value=p},renderShadow(h,p,G){if(!j)return;let z=G.layers.mask,v=p.background,u=h.autoClear;E8.treeDepth.value=1,G.layers.set(3),p.background=null,h.autoClear=!1,h.render(p,G),E8.treeDepth.value=0,G.layers.mask=z,p.background=v,h.autoClear=u}}}var n5=()=>o2.tier!=="low",N7="2",u3=new Map;function W7($,J){if(!u3.has($))u3.set($,u2($+"facade-layout.json"+i5(J),{tries:3}).catch((X)=>{throw u3.delete($),X}));return u3.get($)}var i5=($)=>($?$+"&":"?")+"atlas="+N7;async function L0($,J,X,N){let A=["colour"+X,"mask"+X,...$.includes("tsinghua")?[]:["sky"]],[K,...H]=await Promise.all([W7($,J),...A.map((B)=>C8(()=>e2($+"facade-"+B+".webp"+i5(J),{priority:N}),{tries:3}))]);for(let B of H)B.anisotropy=4;return{textures:H,layout:K}}var s5="orbit-worker.js?v=overview11";async function _0($,J){let X=globalThis.campusWorkers?.pop()||null;if(!X&&typeof Worker==="function")X=new Worker(s5),X.onerror=(Q)=>{Q.preventDefault?.(),X.failed=!0};let N=await J,A=N.geometryRevision?"?v="+encodeURIComponent(N.geometryRevision):"",K=$+"campus.bin.gz"+A,H=()=>u2(K,{read:"blob",options:{cache:"reload"},tries:3}),B=N3($+"campus-first.bin.gz"),U=u2(B||K,{read:"blob",fetcher:K8}).then((Q)=>({blob:Q}),(Q)=>({error:Q}));return{catalog:N,geometry:U,appearance:()=>L0($,A,"-preview").then((Q)=>({atlas:Q,full:!1}),()=>L0($,A,"").then((Q)=>({atlas:Q,full:!0}))).catch((Q)=>{return console.warn("Building appearance",$,Q),null}),revision:A,reload:H,full:B?()=>u2(K,{read:"blob",tries:3}):null,worker:X}}function V7($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function A0($,J,X,N,A,K,H,B,U=()=>""){let{catalog:V,revision:D}=J,Q=V.models,M=R5($,V,H,K,X),W=new Uint8Array(Q.length),L=new G1.DataTexture(W,Q.length,1,G1.RedFormat,G1.UnsignedByteType);L.needsUpdate=!0;let O=new G1.TextureLoader,S=()=>o2.tier==="low"?1:4,R=O.load("art/3d/materials-preview.webp",X);R.anisotropy=S();let I=new G1.DataTexture(Uint8Array.from(Q.flatMap((_)=>[$0[_.id]||0,Math.round(255*V7(U(_.id)))])),Q.length,1,G1.RGFormat);I.needsUpdate=!0;let E=(_)=>Q.flatMap((x)=>x[_]?[...x[_].map((c)=>Math.min(255,Math.round(c*128))),255]:[0,0,0,0]),T=Q.flatMap((_)=>_.roofSw!==void 0?[_.roofSw,0,0,255]:[0,0,0,0]),j=new G1.DataTexture(Uint8Array.from([...E("tone"),...E("roofTone"),...T]),Q.length,3,G1.RGBAFormat);j.needsUpdate=!0;let g=!1,q=!1,r=Q.some((_)=>$0[_.id]),y={...K,...V5,...z5(Q,H),finishes:{value:I},tones:{value:j},masonry:{value:R},masonryReady:{value:0},palette:{value:R},paletteNormal:{value:R},paletteDetail:{value:0},visibility:{value:L},count:{value:Q.length},clipLo:{value:Array.from({length:8},()=>new G1.Vector3)},clipHi:{value:Array.from({length:8},()=>new G1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},J1=new Float32Array(Q.length*8),Z1=new Set(i8.flatMap((_)=>_.replaces||[]));for(let[_,x]of Q.entries())J1.set(x.bounds.slice(0,3),_*8),J1[_*8+3]=Z1.has(x.id)?1:0,J1.set(x.bounds.slice(3).map((c,t)=>Math.max(0.01,c-x.bounds[t])),_*8+4);let f=new G1.DataTexture(J1,2,Q.length,G1.RGBAFormat,G1.FloatType);f.needsUpdate=!0,Object.assign(y,{boxTexture:{value:f},facadeCrisp:{value:n5()},faceColour:{value:R},faceMask:{value:R},faceSky:{value:R},faceColourPrev:{value:R},faceMaskPrev:{value:R},faceSwap:{value:1},faceSkyWeight:{value:new G1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:R},faceGutter:{value:2},faceAtlas:{value:new G1.Vector2(1,1)}});let o=new Map;$8(()=>{y.facadeCrisp.value=n5(),o.clear(),R.anisotropy=S(),R.needsUpdate=!0,X()});function d(_,x,c){if(Date.now()<(o.get(_)||0))return;o.set(_,1/0),e2(x,{priority:"low",flipY:!0}).then((t)=>{if(u1){t.dispose();return}t.anisotropy=S(),c(t),X()},()=>o.set(_,Date.now()+30000))}let P=!1,Q1=0;function X1(_){if(_.value>0)return;let x=performance.now();_.value=0.001;let c=(t)=>{if(u1)return;let T1=Math.min(1,Math.max(0,(t-x)/450));if(_.value=Math.max(0.001,1-(1-T1)*(1-T1)*(1-T1)),X(),T1<1)requestAnimationFrame(c)};requestAnimationFrame(c)}function Y1({textures:[_,x,c],layout:t}){if(y.faceReady.value){if(y.faceColourPrev.value!==R)y.faceColourPrev.value.dispose(),y.faceMaskPrev.value.dispose();if(y.faceColourPrev.value=y.faceColour.value,y.faceMaskPrev.value=y.faceMask.value,y.faceSky.value!==R)y.faceSky.value.dispose();let T1=performance.now(),w1=[y.faceColour.value,y.faceMask.value];y.faceSwap.value=0;let v1=(X2)=>{if(u1)return;let F1=Math.min(1,Math.max(0,(X2-T1)/450));if(y.faceSwap.value=1-(1-F1)*(1-F1)*(1-F1),X(),F1<1)return requestAnimationFrame(v1);if(y.faceColourPrev.value===w1[0]){for(let s1 of w1)s1.dispose();y.faceColourPrev.value=y.faceMaskPrev.value=R}};requestAnimationFrame(v1)}if(y.faceRects.value===R){let T1=new Map(t.ids.map((X2,F1)=>[X2,F1])),w1=new Float32Array(Q.length*20);for(let[X2,F1]of Q.entries()){let s1=T1.get(F1.id);if(s1!==void 0)w1.set(t.rects.slice(s1*20,s1*20+20),X2*20)}let v1=new G1.DataTexture(w1,5,Q.length,G1.RGBAFormat,G1.FloatType);v1.needsUpdate=!0,y.faceRects.value=v1,y.faceAtlas.value.set(...t.size),y.faceGutter.value=t.gutter}y.faceColour.value=_,y.faceMask.value=x,y.faceSky.value=c||R,X1(y.faceReady)}function P1(_,x=!1){let c=_?H.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(x)c.SOLID=1;return new G1.ShaderMaterial({side:G1.DoubleSide,uniforms:y,defines:c,vertexShader:`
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
        }`})}let W1=P1(!0),B1=P1(!1),b1=P1(!0,!0),S1=P1(!1,!0);H0(B1),H0(S1);let q1=!1,$2=!1,e1=null;function N2(){if($2||u1)return;$2=!0;let _=new G1.BufferGeometry;_.setAttribute("position",new G1.Float32BufferAttribute(new Float32Array(9),3)),_.setAttribute("tint",new G1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),_.setAttribute("owner",new G1.Float32BufferAttribute(new Float32Array(3),1)),_.setAttribute("roofNormal",new G1.Int8BufferAttribute(new Int8Array(12),4,!0));let x=new G1.Group;x.add(new G1.Mesh(_,S1),new G1.Mesh(_,b1));for(let c of x.children)c.frustumCulled=!1;h8(x,()=>{if(_.dispose(),u1)return;q1=!0,D1(),X()})}let m1=()=>new Set(a1.map((_)=>_.owner));function D1(){if(!q1)return;let _=m1(),x=new Set;for(let w1 of J2.keys())x.add(w1);let c=(w1,v1)=>{let X2=!x.has(w1)&&W[w1]===255,F1=X2&&!_.has(w1)?S1:X2?O1(w1,v1):B1;if(!Array.isArray(F1)&&v1.geometry.groups.length)v1.geometry.clearGroups(),v1.geometry.userData.splitKey=null;if(v1.material!==F1){v1.material=F1;let s1=Array.isArray(F1)?B1:F1;for(let L2 of v1.children)if(L2.material===B1||L2.material===S1)L2.material=s1}};for(let[w1,v1]of a)c(w1,v1);let t=r1?.requested();if(t!=null&&r1.showing(t))for(let w1 of r1.meshes())c(t,w1);let T1=(w1)=>x.has(w1)||_.has(w1);if(e1)for(let[w1,v1]of s.entries())M1(v1,e1[w1],T1);if(_1)M1(_1,null,T1,x.size+_.size)}let k=[b1,W1];function M1(_,x,c,t){let T1=_.geometry,w1=b1,v1=null,X2=x?x.some(c):t>0;if(X2&&!T2.size)w1=W1;else if(X2){w1=k,v1=[];let F1=(s1,L2)=>{let B2=T2.get(s1);if(!B2||!B2[1])return;let G2=v1.at(-1);if(G2&&G2[2]===L2&&G2[0]+G2[1]===B2[0])G2[1]+=B2[1];else v1.push([B2[0],B2[1],L2])};if(x)for(let s1 of x)F1(s1,c(s1)?1:0);else for(let s1 of T2.keys())F1(s1,c(s1)?1:0)}if(!v1&&!T1.groups.length){_.material=w1;return}if(T1.clearGroups(),v1)for(let[F1,s1,L2]of v1)T1.addGroup(F1,s1,L2);_.material=w1}function O1(_,x){let c=a1.slice(0,8).filter((v1)=>v1.owner===_).map((v1)=>v1.box),t=c.map((v1)=>v1.join(",")).join(";"),T1=x.geometry,w1=x.userData.split;if(w1?.key!==t){let v1=T1.getAttribute("position").array,X2=T1.index?.array,F1=X2?X2.length:T1.getAttribute("position").count,L2=[],B2=-1,G2=0,T8=(P2)=>{if(B2>=0&&B2<2&&P2>G2)L2.push([G2,P2-G2,B2])};for(let P2=0;P2<F1/3;P2++){let y2=X2?X2[P2*3]*3:P2*9,X8=X2?X2[P2*3+1]*3:P2*9+3,Q3=X2?X2[P2*3+2]*3:P2*9+6,K3=!0,Y3=!1;for(let _2 of c){let Y8=!1,L8=!0;for(let H2=0;H2<3;H2++){let g8=v1[y2+H2],l8=v1[X8+H2],e8=v1[Q3+H2];if(g8<_2[H2]-0.01&&l8<_2[H2]-0.01&&e8<_2[H2]-0.01||g8>_2[H2+3]+0.01&&l8>_2[H2+3]+0.01&&e8>_2[H2+3]+0.01)Y8=!0;if(!(Math.min(g8,l8,e8)>_2[H2]+0.01&&Math.max(g8,l8,e8)<_2[H2+3]-0.01))L8=!1}if(L8){Y3=!0;break}if(!Y8)K3=!1}let f1=Y3?B2===1?1:2:K3?0:1;if(f1!==B2)T8(P2*3),B2=f1,G2=P2*3}T8(F1);let S8=[];for(let P2 of L2){let y2=P2[2]===0&&P2[1]<3000?[P2[0],P2[1],1]:P2,X8=S8.at(-1);if(X8&&X8[2]===y2[2]&&y2[0]-X8[0]-X8[1]<=(y2[2]===1?3000:0))X8[1]=y2[0]+y2[1]-X8[0];else S8.push([...y2])}w1=x.userData.split={key:t,groups:S8,materials:w1?.materials||[S1,B1]}}if(T1.userData.splitKey!==t||!T1.groups.length){T1.clearGroups();for(let[v1,X2,F1]of w1.groups)T1.addGroup(v1,X2,F1);T1.userData.splitKey=t}return w1.materials}let Y=new G1.BufferGeometry;Y.setAttribute("position",new G1.Float32BufferAttribute(new Float32Array(9),3)),Y.setAttribute("tint",new G1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),Y.setAttribute("owner",new G1.Float32BufferAttribute(new Float32Array(3),1));let F=new G1.Mesh(Y,W1);F.frustumCulled=!1,$.add(F);let b,w=null,n=0,s=[],a=new Map,C1=new Map,h=new G1.Vector3,p=new G1.Matrix4,G=new G1.Frustum,z=new G1.Frustum,v=new G1.Frustum,u=new G1.Matrix4,l=new G1.Vector3,H1=new G1.Vector2,U1=Q.map((_)=>new G1.Box3(new G1.Vector3(..._.bounds.slice(0,3)),new G1.Vector3(..._.bounds.slice(3)))),z1=U1.map((_)=>_.getSize(new G1.Vector3).length()),d1=new Map,y1=3,e=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),I1=new Set,K1=[],R1=[],j1=new Set,u1=!1,p1=!1,Q2=new Float64Array(Q.length),W2=new Set,a1=[],q2=new Set;for(let _=0;_<Q.length;_++){let x=Q[_],c=Math.floor(x.origin[0]/180)+","+Math.floor(x.origin[2]/180);if(!C1.has(c))C1.set(c,[]);C1.get(c).push({index:_,origin:x.origin,count:x.count,offset:x.offset,retint:x.retint,bounds:x.bounds})}function A1(_,x){let c=new G1.BufferGeometry;if(c.setAttribute("position",new G1.BufferAttribute(_.position,3)),c.setAttribute("tint",new G1.BufferAttribute(_.tint,4,!0)),c.setAttribute("owner",new G1.BufferAttribute(_.owner,1)),_.roof)c.setAttribute("roofNormal",new G1.BufferAttribute(_.roof,4,!0));if(_.index)c.setIndex(new G1.BufferAttribute(_.index,1));if(_.box&&_.box[0]<=_.box[3]){let T1=_.box;c.boundingBox=new G1.Box3(new G1.Vector3(T1[0],T1[1],T1[2]),new G1.Vector3(T1[3],T1[4],T1[5])),c.boundingSphere=c.boundingBox.getBoundingSphere(new G1.Sphere)}else x5(c,_.position);let t=new G1.Mesh(c,x);if(t.renderOrder=p8,x===W1)t.layers.enable(2),$.add(t);else h8(t,()=>{if(!t.userData.gone)$.add(t),X()});return t}let _1=null,V2=!1;function R2(_,x,c){let t=new G1.BufferGeometry;t.setAttribute("position",new G1.BufferAttribute(_.position,3)),t.setAttribute("tint",new G1.BufferAttribute(_.tint,4,!0)),t.setAttribute("owner",new G1.BufferAttribute(_.owner,1));let T1=_.position;for(let[v1,[X2,F1]]of x.entries()){let s1=new G1.BufferGeometry;for(let G2 of["position","tint","owner"])s1.setAttribute(G2,t.getAttribute(G2));s1.setDrawRange(X2,F1);let L2=s1.boundingBox=new G1.Box3;if(c&&F1)L2.min.fromArray(c,v1*6),L2.max.fromArray(c,v1*6+3);else for(let G2=X2;G2<X2+F1;G2++)L2.expandByPoint(h.set(T1[G2*3],T1[G2*3+1],T1[G2*3+2]));s1.boundingSphere=L2.getBoundingSphere(new G1.Sphere);let B2=new G1.Mesh(s1,W1);B2.renderOrder=p8,B2.layers.enable(2),$.add(B2),s.push(B2)}let w1=[...C1.values()];if(w1.length===x.length)e1=w1.map((v1)=>v1.map((X2)=>X2.index));if(c){t.boundingBox=new G1.Box3;for(let v1 of s)t.boundingBox.union(v1.geometry.boundingBox);t.boundingSphere=t.boundingBox.getBoundingSphere(new G1.Sphere)}else t.computeBoundingBox(),t.computeBoundingSphere();_1=new G1.Mesh(t,W1),_1.renderOrder=p8,_1.visible=!1,$.add(_1);for(let v1 of W2)b2(v1,!0);for(let v1 of new Set(a1.map((X2)=>X2.owner)))d2(v1)}let p2=new Map,T2=new Map;function D8(_=(x)=>Q[x].count){T2.clear();let x=0;for(let c of C1.values())for(let t of c){let T1=_(t.index);T2.set(t.index,[x,T1*3]),x+=T1*3}}D8();function K2(_,x){let[c,t]=T2.get(x);_.addUpdateRange(c*3,t*3),_.needsUpdate=!0}function b2(_,x){if(!_1)return;let c=_1.geometry.getAttribute("position"),t=c.array,[T1,w1]=T2.get(_);if(x&&!p2.has(_)){if(!w1)return;p2.set(_,t.slice(T1*3,(T1+w1)*3));for(let v1=T1+1;v1<T1+w1;v1++)t.copyWithin(v1*3,T1*3,T1*3+3);K2(c,_)}else if(!x&&p2.has(_))t.set(p2.get(_),T1*3),p2.delete(_),K2(c,_)}let k2=new Map;function d2(_){if(!_1)return;let x=_1.geometry.getAttribute("position"),c=x.array,t=k2.get(_);if(t)t.idx.forEach((F1,s1)=>c.set(t.keep.subarray(s1*3,s1*3+3),F1*3)),k2.delete(_);let T1=a1.filter((F1)=>F1.owner===_).map((F1)=>F1.box),w1=[],[v1,X2]=T2.get(_);if(T1.length)for(let F1=v1;F1<v1+X2;F1+=3){let s1=(c[F1*3]+c[F1*3+3]+c[F1*3+6])/3,L2=(c[F1*3+1]+c[F1*3+4]+c[F1*3+7])/3,B2=(c[F1*3+2]+c[F1*3+5]+c[F1*3+8])/3;if(T1.some((G2)=>s1>G2[0]&&s1<G2[3]&&L2>G2[1]&&L2<G2[4]&&B2>G2[2]&&B2<G2[5]))w1.push(F1,F1+1,F1+2)}if(w1.length){let F1=new Float32Array(w1.length*3);w1.forEach((s1,L2)=>F1.set(c.subarray(s1*3,s1*3+3),L2*3));for(let s1=0;s1<w1.length;s1+=3){let L2=w1[s1]*3;for(let B2 of[w1[s1+1],w1[s1+2]])c.set(c.subarray(L2,L2+3),B2*3)}k2.set(_,{idx:w1,keep:F1})}K2(x,_)}let v2=new Set,Y2=0,N8=null,J2=new Map,m2=[];function d8(_,x){return _.elapsed=(_.elapsed||0)+(_.last===void 0?0:Math.min(50,Math.max(0,x-_.last))),_.last=x,_.elapsed}function P8(_){Y2=0,m2.length=0,$.updateMatrixWorld();for(let[x,c]of J2){m2.push(U1[x].clone().applyMatrix4($.matrixWorld));let t=Math.min(1,d8(c,_)/(c.duration||200));if(W[x]=Math.round(c.from+(c.to-c.from)*t),t===1){if(J2.delete(x),!c.to&&a.has(x))a.get(x).visible=!1;c.done?.()}}if(L.needsUpdate=!0,D1(),X.damage)X.damage(m2);else X();if(J2.size)Y2=requestAnimationFrame(P8)}function W8(_,x,c=0){if(W2.has(_))return;let t=x?255:0;if(J2.get(_)?.to===t||!J2.has(_)&&W[_]===t)return;if(c&&!t){if(J2.delete(_),W[_]=0,L.needsUpdate=!0,D1(),c>1)X();return}if(J2.set(_,{from:W[_],to:t,start:performance.now(),duration:200}),D1(),!Y2)Y2=requestAnimationFrame(P8)}function f2(){D1();for(let _ of v2){let x=a.get(_);if(x)x.visible=!r1.showing(_);let c=x||r1.showing(_)?255:0;W8(_,c!==0)}X()}let r1=T5(Q,D,(_)=>A1(_,B1),(_)=>{_.userData.gone=!0,$.remove(_),_.geometry.dispose()},f2);function J8(_){let x=a.get(_);if(!x)return;x.userData.gone=!0,$.remove(x),x.geometry.dispose();for(let c of x.children)c.geometry.dispose();a.delete(_),W[_]=0,L.needsUpdate=!0}function n2(){if(!B()||!p1||u1)return;while(I1.size<y1){let _=(t)=>!a.has(t)&&!j1.has(t)&&!I1.has(t),x=K1.find(_)??R1.find(_);if(x===void 0)return;I1.add(x);let c=Q[x];b.postMessage({key:x,url:H+"models/"+c.file+".bin.gz"+D,roofs:!0,glazing:!0,groups:[[{index:x,origin:c.origin,offset:0,count:c.detail,retint:c.retint}]]})}}function R8(_){if(u1||p1)return;if(++n>=3){console.error(H+"campus.bin.gz",_),A();return}J.full=null,console.warn("Retrying overview",H,_),setTimeout(()=>{if(u1)return;J.reload().then((x)=>{w={...w,compressed:x},b.postMessage(w)},(x)=>{console.error(H+"campus.bin.gz",x),A()})},h3(n))}function w8(){if(J.worker?.failed)J.worker.terminate();b=J.worker&&!J.worker.failed?J.worker:new Worker(s5),J.worker=null,b.onmessage=N1,b.onerror=(_)=>{if(_.preventDefault?.(),b.terminate(),u1)return;if(++$1>=3){console.error("Geometry worker",H,_.message),A();return}setTimeout(()=>{if(u1)return;if(w8(),I1.clear(),!p1&&w)b.postMessage(w);else n2();if(n1&&!i1)$3.then(Z2)},h3($1))}}let $1=0;function N1({data:_}){if(u1)return;if(_.error){if(_.key==="base"){R8(_.error);return}if(_.key==="full"){I2(_.error);return}let x=_.key,c=(d1.get(x)||0)+1;if(d1.set(x,c),j1.add(x),I1.delete(x),c<3)setTimeout(()=>{j1.delete(x),n2()},c*1200);n2();return}if(_.batch){if(_.key==="base")$.remove(F),Y.dispose();if(_.key==="full"){w2(_);return}if(_.key==="base"&&_.counts)D8((x)=>_.counts[x]);if(_.key==="base"&&_.ranges)R2(_.batch,_.ranges,_.boxes);else if(_.key==="base"){let x=A1(_.batch,W1);s.push(x)}else if(K1.includes(_.key)||R1.includes(_.key)){let x=K1.includes(_.key),c=A1(_.batch,B1);if(a.set(_.key,c),c.visible=x&&!r1.showing(_.key),x)W8(_.key,!0);let t=g5(Q[_.key],_.key,H);if(t){let T1=new G1.Mesh(t,B1);T1.renderOrder=p8,c.add(T1)}D1()}X()}if(_.done){if(_.key==="full")return;if(_.key==="base"){if(!p1)p1=!0,N(),N2();if(J.full&&!n1)n1=!0,$3.then(Z2)}else I1.delete(_.key);n2()}}let n1=!1,i1=!1,t1=0;function Z2(){if(u1)return;J.full().then((_)=>{if(!u1)b.postMessage({key:"full",compressed:_,groups:[...C1.values()],merged:!0})},I2)}function I2(_){if(u1)return;if(++t1<3)setTimeout(Z2,h3(t1));else console.warn("Full overview",H,_?.message||_)}function w2({batch:_,ranges:x,boxes:c}){if(u1||!_||i1)return;i1=!0;for(let t of s)$.remove(t),t.geometry.dispose();if(s.length=0,_1)$.remove(_1),_1.geometry.dispose(),_1=null;p2.clear(),k2.clear(),D8(),R2(_,x,c),_1.visible=V2;for(let t of s)t.visible=!V2;D1(),X()}w8(),J.geometry.then(({blob:_,error:x})=>{if(x){console.error("Overview geometry",H,x),A();return}w={key:"base",compressed:_,groups:[...C1.values()],merged:!0},b.postMessage(w)});let S2=U1.reduce((_,x)=>_.union(x),new G1.Box3),I8=null;function i2(){return I8??=J.appearance().then((_)=>{if(!_||u1)return;if(P){for(let x of _.atlas.textures)x.dispose();return}Y1(_.atlas),P=_.full,X()}),I8}J.geometry=null;let Z8=!1;function V8(){if(Z8||!N8||u1)return;Z8=!0,queueMicrotask(()=>{if(Z8=!1,!u1)c2.update(...N8)})}let c2={inView(_){return _.updateMatrixWorld(),G.setFromProjectionMatrix(p.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse)),G.intersectsBox(S2)},requestAppearance:i2,surfaces(){return _1?{position:_1.geometry.getAttribute("position").array,owner:_1.geometry.getAttribute("owner").array,models:Q}:null},setWide(_){if(V2=_,!_1||_1.visible===_)return;_1.visible=_;for(let x of s)x.visible=!_},shadowPass(_){if(!_1)return;if(V2){if(_)_1.layers.enable(2);else _1.layers.disable(2);return}_1.visible=_;for(let x of s)x.visible=!_;if(_)_1.layers.enable(2);else _1.layers.disable(2)},update(_,x,c,t){if(N8=[_,x,c,t],p.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),G.setFromProjectionMatrix(p),!I8&&G.intersectsBox(S2))R3.then(i2);let T1=c/Math.max(1,x.clientHeight);if(p1&&T1<1.5)M(G);if(h.copy(l).project(_),l.copy(_.position),Math.hypot(h.x,h.y)<2)H1.set(-h.x,-h.y);else H1.set(0,0);if(H1.lengthSq()>0.000001)H1.normalize();u.makeScale(0.5555555555555556,0.5555555555555556,1),u.elements[12]=-H1.x*0.35,u.elements[13]=-H1.y*0.35,z.setFromProjectionMatrix(u.multiply(p));let w1=[],v1=[];for(let f1=0;f1<Q.length;f1++){let _2=Q[f1];if(W2.has(f1)||q2.has(f1)||!z.intersectsBox(U1[f1]))continue;let Y8=z1[f1]*x.clientHeight/c,L8=v2.has(f1),H2=_2.id===t;if(Y8<(L8?41:62)&&!H2)continue;h.fromArray(_2.origin).project(_);let g8=Math.hypot(h.x,h.y);if(!G.intersectsBox(U1[f1])){v1.push([Y8/(1+0.8*g8)*(1+0.6*Math.max(0,(h.x*H1.x+h.y*H1.y)/Math.max(g8,0.001))),f1]);continue}w1.push([H2?1/0:Y8,f1,L8])}w1.sort((f1,_2)=>_2[0]-f1[0]),v1.sort((f1,_2)=>_2[0]-f1[0]);let{triangleBudget:X2,nearModels:F1,textureSize:s1}=F2(),L2=s1>=1024;K1=[];let B2=0;if(e)w1.length=v1.length=0;for(let f1 of[!0,!1])for(let[_2,Y8,L8]of w1){if(L8!==f1&&_2!==1/0||K1.includes(Y8))continue;if(K1.length&&(B2+Q[Y8].detail>X2||K1.length>=F1))continue;K1.push(Y8),B2+=Q[Y8].detail}R1=[];let G2=0;for(let[,f1]of v1){if(R1.length>=F1/2||G2+Q[f1].detail>X2*0.5)break;R1.push(f1),G2+=Q[f1].detail}let T8=new Set(K1);if(v2=T8,L2&&p1&&!P&&Date.now()>=Q1)Q1=1/0,W3.then(()=>L0(H,D,"","low")).then((f1)=>{if(u1)return;Y1(f1),P=!0,X()}).catch(()=>{Q1=Date.now()+30000});if(p1&&!q)q=!0,W3.then(()=>{if(u1)return;let f1=W5();if(f1.albedo!=="materials-preview")d(f1.albedo,"art/3d/"+f1.albedo+".webp",(_2)=>{y.palette.value=_2});if(f1.normal)d(f1.normal,"art/3d/"+f1.normal+".webp",(_2)=>{y.paletteNormal.value=_2,X1(y.paletteDetail)})});if(p1&&r&&!y.masonryReady.value&&!g)g=!0,W3.then(()=>k3("campus-masonry")).then((f1)=>{if(u1)return;y.masonry.value=f1,X1(y.masonryReady),X()}).catch(()=>{}).finally(()=>{g=!1});let S8=null,P2=1/0;if(T1<0.125)for(let f1 of K1){if(!Q[f1].parts)continue;h.fromArray(Q[f1].origin).project(_);let _2=Q[f1].id===t?0:Math.hypot(h.x,h.y)*(r1.showing(f1)?0.8:1);if(_2<0.9&&_2<P2)P2=_2,S8=f1}r1.update(S8);let y2=performance.now(),X8=new Set(R1);for(let f1 of K1)Q2[f1]=y2;let Q3=[...a.keys()].filter((f1)=>!T8.has(f1)&&!J2.has(f1)).sort((f1,_2)=>X8.has(_2)-X8.has(f1)||Q2[_2]-Q2[f1]),K3=0,Y3=X2*(o2.tier==="low"?0.6:1);for(let f1 of Q3)if((K3+=Q[f1].detail)>Y3)J8(f1);u.makeScale(0.7407407407407407,0.7407407407407407,1),v.setFromProjectionMatrix(u.multiply(p));for(let[f1,_2]of a){let Y8=T8.has(f1)||G.intersectsBox(U1[f1])?0:v.intersectsBox(U1[f1])?2:1;W8(f1,T8.has(f1),Y8),_2.visible=(T8.has(f1)||W[f1]>0)&&!r1.showing(f1)}n2()},inspect(_){let x=Q.findIndex((c)=>c.id===_);return{index:x,replaced:W2.has(x),mask:W[x],near:a.has(x),nearVisible:a.get(x)?.visible,parts:r1.showing(x),partMeshes:r1.meshes().length,desired:K1.includes(x),ahead:R1.includes(x),pending:[...I1]}},debugLevel(_){for(let[x,c]of a)W[x]=_===null?v2.has(x)?255:0:_,c.visible=W[x]>0&&!r1.showing(x);J2.clear(),L.needsUpdate=!0,D1(),X()},streaming(){let _=(x)=>[...x].map((c)=>Q[c].id);return{atlas:P?"full":y.faceReady.value>0?"preview":"none",desired:_(K1),ahead:_(R1),near:_(a.keys()),pending:_(I1),failed:_(j1),triangles:K1.reduce((x,c)=>x+Q[c].detail,0),inView:Q.map((x,c)=>[x.id,z.intersectsBox(U1[c]),G.intersectsBox(U1[c]),Math.round(z1[c]*N8[1].clientHeight/N8[2]),x.detail,W[c],W2.has(c),x.file,x.bounds.map((t)=>Math.round(t))]).filter((x)=>x[2]).map((x)=>x.join("|"))}},level(_){let x=Q.findIndex((c)=>c.id===_);if(x<0||W2.has(x)||J2.has(x)||r1.showing(x)||r1.requested()===x)return null;return W[x]===255&&a.get(x)?.visible?"near":W[x]===0?"far":null},yieldTo(_){let x=Q.findIndex((c)=>c.id===_);if(x<0||q2.has(x))return;q2.add(x),V8()},replace(_,x,c=0){let t=Q.findIndex((w1)=>w1.id===_);if(t<0)return!1;q2.delete(t);let T1=x&&c?c2.level(_):null;if(T1){if(W2.add(t),K1=K1.filter((w1)=>w1!==t),v2.delete(t),T1==="far")J8(t);if(T1==="near")b2(t,!0),J2.set(t,{from:255,to:0,start:performance.now(),duration:c,done:()=>{if(W2.has(t))J8(t),W[t]=255,L.needsUpdate=!0,D1()}});else J2.set(t,{from:0,to:255,start:performance.now(),duration:c,done:()=>{if(W2.has(t))b2(t,!0),D1()}});if(D1(),!Y2)Y2=requestAnimationFrame(P8);return X(),V8(),!0}if(x){if(W2.add(t),J2.delete(t),K1=K1.filter((w1)=>w1!==t),v2.delete(t),J8(t),W[t]=255,r1.showing(t)||r1.requested()===t)r1.update(null);b2(t,!0)}else W2.delete(t),J2.delete(t),W[t]=0,b2(t,!1);return L.needsUpdate=!0,D1(),X(),V8(),!0},clip(_,x,c){let t=Q.findIndex((T1)=>T1.id===_);if(t<0)return!1;if(a1=a1.filter((T1)=>T1.owner!==t||!x.includes(T1.box)),c)for(let T1 of x)a1.push({owner:t,box:T1});if(a1.length>8)console.warn("Too many clip boxes",a1.length);return a1.slice(0,8).forEach((T1,w1)=>{y.clipLo.value[w1].fromArray(T1.box,0),y.clipHi.value[w1].fromArray(T1.box,3),y.clipOwner.value[w1]=T1.owner}),y.clipCount.value=Math.min(8,a1.length),d2(t),D1(),X(),!0},pick(_){let x=_.intersectObjects([...a.values()].filter((c)=>c.visible).concat(r1.meshes(),s),!1);for(let c of x){let t=c.object.geometry.getAttribute("owner").getX(c.face.a);if((c.object===_1||s.includes(c.object))&&W[t])continue;return{id:Q[t].id,distance:c.distance}}}};return c2}function r5($,J,X,N,A){let K=Math.ceil(2*N/1.5),H=J-N,B=X-N,U=new Float32Array(K*K).fill(-1e4),V=new Float32Array(K*K).fill(-1e4),D=new Float32Array(K*K).fill(1e4),Q=(W,L)=>[Math.floor((W-H)/1.5),Math.floor((L-B)/1.5)],M=(W,L,O,S,R,I)=>{let[E,T]=Q(W,L),[j,g]=Q(O,S);for(let q=Math.max(0,T);q<=Math.min(K-1,g);q++)for(let r=Math.max(0,E);r<=Math.min(K-1,j);r++){if(I&&!I(H+(r+0.5)*1.5,B+(q+0.5)*1.5))continue;let y=q*K+r;if(R>U[y])U[y]=R}};for(let{position:W,owner:L,models:O}of $.meshes){let S=new Uint8Array(O.length);O.forEach((R,I)=>{if(A.has(R.id))S[I]=1});for(let R=0;R+8<W.length;R+=9){let I=W[R],E=W[R+2],T=W[R+3],j=W[R+5],g=W[R+6],q=W[R+8],r=Math.min(I,T,g),y=Math.max(I,T,g),J1=Math.min(E,j,q),Z1=Math.max(E,j,q);if(y<H||r>H+K*1.5||Z1<B||J1>B+K*1.5)continue;if(S[L[R/3]])continue;let f=(T-I)*(q-E)-(g-I)*(j-E);if(Math.abs(f)<0.0001)continue;let o=Math.max(W[R+1],W[R+4],W[R+7]);if(y-r<1.5&&Z1-J1<1.5){M(r,J1,y,Z1,o);continue}let d=Math.sign(f);M(r,J1,y,Z1,o,(P,Q1)=>d*((T-I)*(Q1-E)-(P-I)*(j-E))>=-0.6&&d*((g-T)*(Q1-j)-(P-T)*(q-j))>=-0.6&&d*((I-g)*(Q1-q)-(P-g)*(E-q))>=-0.6)}}for(let{id:W,bounds:L}of $.boxes||[]){if(A.has(W))continue;let O=(L[3]-L[0])*0.08,S=(L[5]-L[2])*0.08;M(L[0]+O,L[2]+S,L[3]-O,L[5]-S,L[4])}for(let[W,L,O,S,R]of $.trees||[]){if(Math.abs(W-J)>N+R||Math.abs(L-X)>N+R)continue;let[I,E]=Q(W-R,L-R),[T,j]=Q(W+R,L+R);for(let g=Math.max(0,E);g<=Math.min(K-1,j);g++)for(let q=Math.max(0,I);q<=Math.min(K-1,T);q++){let r=H+(q+0.5)*1.5-W,y=B+(g+0.5)*1.5-L;if(r*r+y*y>R*R)continue;let J1=g*K+q;V[J1]=Math.max(V[J1],O),D[J1]=Math.min(D[J1],S)}}return{n:K,x0:H,z0:B,solid:U,crown:V,crownLow:D}}function _3($,J,X,N,A=!0,K=null){let H=Math.PI/180,B=Math.cos(N*H),U=[Math.sin(X*H)*B,Math.sin(N*H),Math.cos(X*H)*B],[V,D,Q,M,W,L]=J,O=Math.max(1,W-D),S=[],R=(f,o,d,P,Q1,X1)=>{let Y1=f*U[0]+o*U[2];if(Y1<0.12)return;for(let P1=0;P1<5;P1++)for(let[W1,B1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let b1=(P1+0.5)/5,S1=Math.min(1.5,O*0.3);S.push([d+(Q1-d)*b1+f*0.6,D+S1+(O-S1)*W1*0.9,P+(X1-P)*b1+o*0.6,Y1*B1])}};R(0,1,V,L,M,L),R(0,-1,V,Q,M,Q),R(1,0,M,Q,M,L),R(-1,0,V,Q,V,L);for(let f=0;f<3;f++)for(let o=0;o<3;o++)S.push([V+(M-V)*(f+0.5)/3,W+0.3,Q+(L-Q)*(o+0.5)/3,0.35]);if(K)for(let f of[-3,0,3])for(let o of[1.2,3.5,Math.min(O,8)]){let d=K[0]+U[2]*f+U[0]*0.8,P=K[1]-U[0]*f+U[2]*0.8;S.push([d,D+o,P,3])}let{n:I,x0:E,z0:T,solid:j,crown:g,crownLow:q}=$,r=-1e4;for(let f=0;f<j.length;f++){if(j[f]>r)r=j[f];if(g[f]>r)r=g[f]}let y=1.0499999999999998/Math.max(0.2,Math.hypot(U[0],U[2])),J1=0,Z1=0;for(let[f,o,d,P]of S){let Q1=0;for(let X1=y;;X1+=y){let Y1=f+U[0]*X1,P1=o+U[1]*X1,W1=d+U[2]*X1;if(P1>r)break;let B1=Math.floor((Y1-E)/1.5),b1=Math.floor((W1-T)/1.5);if(B1<0||b1<0||B1>=I||b1>=I)break;let S1=b1*I+B1;if(P1<j[S1]+2){Q1=1;break}if(A&&P1<g[S1]&&P1>q[S1]){if(Q1+=0.3,Q1>=1){Q1=1;break}}}J1+=Q1*P,Z1+=P}return Z1?J1/Z1:0}var p3=35,m3=20,E0=14,P0=24;function a5($,J,X,N,{turn:A=!0,maxPitch:K=p3,turnLimit:H=45,trees:B=!0,entrance:U=null}={}){let V=A?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((M)=>Math.abs(M)<=H):[0],D=[N];for(let M=Math.ceil((N+1)/5)*5;M<=K;M+=5)D.push(M);let Q={azimuth:X,pitch:N,hidden:_3($,J,X,N,B,U),cost:0};if(Q.cost=Q.hidden,Q.hidden<0.08)return Q;for(let M of V)for(let W of D){if(!M&&W===N)continue;let L=_3($,J,X+M,W,B,U),O=L+0.0045*Math.abs(M)+0.006*(W-N);if(O<Q.cost)Q={azimuth:X+M,pitch:W,hidden:L,cost:O}}return Q}function t5($,J,X,{entrance:N=null,aspect:A=1,free:K=1,shift:H=0,low:B=0.22,extent:U=0,least:V=22,wall:D=0,roof:Q=1,over:M=Q}={}){let W=J*Math.PI/180,L=X*Math.PI/180,O=Math.sin(W),S=Math.cos(W),R=Math.cos(W),I=-Math.sin(W),E=($[0]+$[3])/2,T=($[2]+$[5])/2,j=($[3]-$[0])/2,g=($[5]-$[2])/2,q=E,r=T;if(N)[q,r]=N;else if(Math.max(j,g)>10.5){let $2=0.92*Math.min(Math.abs(O)>0.001?j/Math.abs(O):1e9,Math.abs(S)>0.001?g/Math.abs(S):1e9);q=E+O*$2,r=T+S*$2}let y=0,J1=0,Z1=0;for(let $2 of[$[0],$[3]])for(let e1 of[$[2],$[5]])for(let N2 of[$[1],$[4]]){let m1=$2-q,D1=e1-r,k=m1*R+D1*I;y=Math.min(y,k),J1=Math.max(J1,k),Z1=Math.max(Z1,-(m1*O+D1*S)*Math.sin(L)+(N2-$[1])*Math.cos(L))}let o=1.08*Math.min(J1-y,N?90:1e9)/Math.max(A,0.8),d=Z1/((0.47+B)*K),P=U||Math.max(V,o,Math.min(d,1.5*Math.max(o,40)*Math.max(1,0.75/K))),Q1=(D||$[4]-$[1])*Math.cos(L),X1=Math.max(0,Z1-Q1),Y1=H-B*K,P1=($2)=>Math.max(0,(0.5-Y1)*$2-Q1)/$2,B1=[(($2)=>Math.min(X1/$2,P1($2)))(P),P1(P)];if(B1[0]>M){if(P=Math.max(V,Math.min(P,Q1/Math.max(0.05,0.5-Y1-Q))),P1(P)>Q)Y1=Math.min(H+0.08,0.5-Q-Q1/P)}let b1=P*A,S1=Math.max(-b1/6,Math.min(b1/6,(y+J1)/2)),q1=-Y1*P/Math.max(0.2,Math.sin(L));return{target:[q-O*q1+R*S1,$[1],r-S*q1+I*S1],extent:P,entrance:[q,r],width:J1-y,roof:[...B1,P1(P)]}}import*as C2 from"three";var e5={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},A3=48,t8=0.9,c3=1.12,G7=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],$6=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],U7=[0.25,0.2,0.06,0.24,0.28,0.1],O0={...E1,bikeExtras:{value:1},bikeScale:{value:0.05}},D7=`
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
}`;function L7(){let $=[],J=[],X=[],N=[];function A(W,L,O,S,R,I,E){let T=[W,L,O,S];for(let j of[0,1,2,0,2,3])$.push(...T[j]),J.push(...R),N.push(I),X.push(...E?E[j]:[0,0])}A([-t8,0,0],[t8,0,0],[t8,c3,0],[-t8,c3,0],[0,0,1],0,[[-t8,0],[t8,0],[t8,c3],[-t8,c3]]);let K=0.31,H=1.01;A([K-0.02,H,-0.28],[K+0.02,H,-0.28],[K+0.02,H,0.28],[K-0.02,H,0.28],[0,1,0],1),A([K+0.02,H-0.025,-0.28],[K+0.02,H-0.025,0.28],[K+0.02,H+0.005,0.28],[K+0.02,H+0.005,-0.28],[1,0,0],1),A([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let B=0.47,U=0.79,V=0.8,D=0.99,Q=0.17;A([B,V,-Q],[U,V,-Q],[U,D,-Q],[B,D,-Q],[0,0,-1],3),A([U,V,Q],[B,V,Q],[B,D,Q],[U,D,Q],[0,0,1],3),A([U,V,-Q],[U,V,Q],[U,D,Q],[U,D,-Q],[1,0,0],3),A([B,V,Q],[B,V,-Q],[B,D,-Q],[B,D,Q],[-1,0,0],3),A([B,V,-Q],[B,V,Q],[U,V,Q],[U,V,-Q],[0,1,0],3);let M=new C2.InstancedBufferGeometry;return M.setAttribute("position",new C2.Float32BufferAttribute($,3)),M.setAttribute("normal",new C2.Float32BufferAttribute(J,3)),M.setAttribute("uv",new C2.Float32BufferAttribute(X,2)),M.setAttribute("part",new C2.Float32BufferAttribute(N,1)),M}function _7($,J){let X=[],N=[],A=[],K=[0.3,0.72,0.74],H=[0.17,0.55,0.47];for(let[U,V,D,Q,M,W]of $){let L=-Q,O=D,S=J(U,V),E=(Z1,f,o)=>[U+D*Z1+L*f,S+o,V+Q*Z1+O*f],T=(Z1)=>2.3+0.55*Math.cos(Math.PI*Z1/W),j=(Z1,f,o,d)=>{let P=[f[0]-Z1[0],f[1]-Z1[1],f[2]-Z1[2]],Q1=[o[0]-Z1[0],o[1]-Z1[1],o[2]-Z1[2]],X1=[P[1]*Q1[2]-P[2]*Q1[1],P[2]*Q1[0]-P[0]*Q1[2],P[0]*Q1[1]-P[1]*Q1[0]],Y1=Math.hypot(...X1)||1;if(X1[1]<0)X1.forEach((P1,W1)=>X1[W1]=-X1[W1]);for(let P1 of[Z1,f,o])X.push(...P1),N.push(...d),A.push(X1[0]/Y1,X1[1]/Y1,X1[2]/Y1)},g=(Z1,f,o,d,P)=>{j(Z1,f,o,P),j(Z1,o,d,P)},q=M/2,r=6,y=[...Array(7)].map((Z1,f)=>-W/2+W*f/6);for(let Z1=0;Z1<6;Z1++){let[f,o]=[y[Z1],y[Z1+1]];g(E(-q,f,T(f)),E(q,f,T(f)),E(q,o,T(o)),E(-q,o,T(o)),K)}let J1=Math.max(2,Math.round(M/3.6));for(let Z1=0;Z1<=J1;Z1++){let f=-q+0.15+(M-0.3)*Z1/J1;for(let o of[-1,1]){let d=o*(W/2-0.25);g(E(f-0.045,d,0),E(f+0.045,d,0),E(f+0.045,d,T(d)),E(f-0.045,d,T(d)),H),g(E(f,d-0.045,0),E(f,d+0.045,0),E(f,d+0.045,T(d)),E(f,d-0.045,T(d)),H)}for(let o=0;o<6;o++){let[d,P]=[y[o],y[o+1]];g(E(f-0.04,d,T(d)-0.12),E(f+0.04,d,T(d)-0.12),E(f+0.04,P,T(P)-0.12),E(f-0.04,P,T(P)-0.12),H)}}for(let Z1 of[-1,1]){let f=Z1*(W/2-0.25);g(E(-q,f,T(f)-0.2),E(q,f,T(f)-0.2),E(q,f,T(f)-0.02),E(-q,f,T(f)-0.02),H)}}let B=new C2.BufferGeometry;return B.setAttribute("position",new C2.Float32BufferAttribute(X,3)),B.setAttribute("color",new C2.Float32BufferAttribute(N,3)),B.setAttribute("normal",new C2.Float32BufferAttribute(A,3)),B.computeBoundingSphere(),B}var A7=()=>new C2.ShaderMaterial({uniforms:E1,vertexColors:!0,side:C2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${t2}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function d3($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function J6($,J,X,N){let A=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",K=new C2.Group;K.name="street-life",$.add(K);let H=null,B=!1,U=null,V=null,D=null,Q=null,M=!1,W=null,L="",O=()=>A?null:e5[o2.tier];function S(){if(B||H||!O())return;B=!0,fetch("art/environment/street-life.json").then((j)=>{if(!j.ok)throw Error("street-life");return j.json()}).then((j)=>{if(H=j,R(),W)T(...W)}).catch((j)=>{B=!1,console.warn("Street life",j)})}function R(){let j=[],g=[],q=[],r=[],y=[];for(let[d,P,Q1,X1,Y1,P1,W1,B1,b1]of H.rows){let S1=U7[P1]??0.25;for(let q1=0;q1<Y1;q1++){let $2=d3(B1*31.7+q1*7.13+d*0.01);if($2>W1)continue;let e1=d3($2*91.3+q1),N2=d3(e1*57.1+B1),m1=d+Q1*q1*H.pitch+(N2-0.5)*0.08,D1=P+X1*q1*H.pitch,k=b1+(e1-0.5)*0.32+(N2<0.08?Math.PI:0),M1=(e1-0.5)*0.24,O1=m1+Math.cos(b1)*M1,Y=D1+Math.sin(b1)*M1;j.push(O1),g.push(Y),q.push(X(O1,Y)),r.push(k);let F=d3(B1*3.1+Math.floor(q1/6)*17.7),b=F<S1,w=b?G7[Math.floor(F/S1*3)%3]:$6[Math.floor(e1*$6.length*0.999)];y.push(Math.round(w[0]*255),Math.round(w[1]*255),Math.round(w[2]*255),b||e1>0.62?255:0)}}U={px:Float32Array.from(j),pz:Float32Array.from(g),py:Float32Array.from(q),yaw:Float32Array.from(r),colour:Uint8Array.from(y),count:j.length},V=new Map;for(let d=0;d<U.count;d++){let P=Math.floor(U.px[d]/A3)+","+Math.floor(U.pz[d]/A3);if(!V.has(P))V.set(P,[]);V.get(P).push(d)}let J1=L7(),Z1=e5.high.count,f=new C2.InstancedBufferAttribute(new Float32Array(Z1*4),4),o=new C2.InstancedBufferAttribute(new Uint8Array(Z1*4),4,!0);if(f.setUsage(C2.DynamicDrawUsage),o.setUsage(C2.DynamicDrawUsage),J1.setAttribute("iPose",f),J1.setAttribute("iColor",o),J1.instanceCount=0,D=new C2.Mesh(J1,new C2.ShaderMaterial({uniforms:O0,vertexShader:D7,fragmentShader:I7,side:C2.DoubleSide})),D.frustumCulled=!1,D.visible=!1,K.add(D),H.sheds.length)Q=new C2.Mesh(_7(H.sheds,X),A7()),Q.layers.enable(2),K.add(Q);E()}function I(j){if(!H||M===j)return;M=j;for(let g of H.hide)for(let q of J)if(q.architecture?.replace(g,j))break}function E(){let j=O();if(Q)Q.visible=!!j;if(I(!!j),!j&&D)D.visible=!1;L="",N()}function T(j,g){W=[j.clone(),g];let q=O();if(!q){if(D?.visible)D.visible=!1,N();return}if(!H){S();return}let r=g/Math.max(320,innerHeight);if(O0.bikeScale.value=r,g>q.span||r>0.12){if(D.visible)D.visible=!1,N();return}O0.bikeExtras.value=q.extras&&g<260?1:0;let y=g*1.35+20,J1=y*0.2,Z1=[Math.round(j.x/J1),Math.round(j.z/J1),Math.round(Math.log2(g)*4),q.count].join("/");if(Z1===L){if(!D.visible)D.visible=!0,N();return}L=Z1;let f=[],o=Math.floor((j.x-y)/A3),d=Math.floor((j.x+y)/A3),P=Math.floor((j.z-y)/A3),Q1=Math.floor((j.z+y)/A3);for(let B1=o;B1<=d;B1++)for(let b1=P;b1<=Q1;b1++){let S1=V.get(B1+","+b1);if(!S1)continue;for(let q1 of S1){let $2=Math.hypot(U.px[q1]-j.x,U.pz[q1]-j.z);if($2<y)f.push($2,q1)}}let X1=[];for(let B1=0;B1<f.length;B1+=2)X1.push(B1);if(X1.length>q.count)X1=X1.sort((B1,b1)=>f[B1]-f[b1]).slice(0,q.count);let Y1=D.geometry,P1=Y1.attributes.iPose,W1=Y1.attributes.iColor;X1.forEach((B1,b1)=>{let S1=f[B1+1];P1.array.set([U.px[S1],U.py[S1],U.pz[S1],U.yaw[S1]],b1*4),W1.array.set(U.colour.subarray(S1*4,S1*4+4),b1*4)}),Y1.instanceCount=X1.length,P1.clearUpdateRanges(),W1.clearUpdateRanges(),P1.addUpdateRange(0,X1.length*4),W1.addUpdateRange(0,X1.length*4),P1.needsUpdate=W1.needsUpdate=!0,D.visible=X1.length>0,N()}return $8(()=>{if(H)E();else S();if(W)T(...W)}),S(),{group:K,update:T,stats:()=>({loaded:!!H,bikes:U?.count||0,shown:D?.visible?D.geometry.instanceCount:0,sheds:H?.sheds.length||0})}}async function x9($,J,X,N){let A=()=>$.isConnected,K=(Z)=>$.querySelector("#"+Z),H=K("orbit-status"),B=K("view"),U=K("view")?.querySelector(".sky-wash"),V=K("orbit-canvas"),D=K("place"),Q=o1.MathUtils.clamp,M=o1.MathUtils.degToRad,W=o1.MathUtils.radToDeg,L={clientWidth:0,clientHeight:0};function O(){L.clientWidth=B.clientWidth,L.clientHeight=B.clientHeight}O();let S=new URLSearchParams(location.search).get("pixel")==="1",R=window.CAMPUS,I=new Map([...window.PKU_BUILDINGS,...R.landscapes,...R.places].map((Z)=>[Z.id,Z])),E=new o1.Raycaster,T=new o1.Vector2,j;function g(Z){X?.(!1,Z)}let q=(Z)=>C8(Z,{tries:2,onRetry:(C,m)=>console.warn("Retrying map data",m,C?.message||C)}),r=u2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:K8}),y=[_0("art/3d/",r),q(()=>J0()),u2("data/heritage-trees.json",{fetcher:K8}),u2("data/map-names.json",{fetcher:K8}),q(()=>J0("art/tsinghua/")),_0("art/tsinghua/",P3("catalog")),P3("places"),u2("art/environment/scene.json?v=20261203s",{fetcher:K8}),u2("art/environment/water-tiles.json",{fetcher:K8}),q(()=>_5())],J1=0,[Z1,f,o,d,P,Q1,X1,Y1,P1,W1]=await Promise.all(y.map((Z)=>Z.then((C)=>{return N?.(30+Math.round(36*++J1/y.length),"正在载入地形与道路"),C})));Promise.all([Z1.geometry,Q1.geometry]).then(r0);let B1=Z1.catalog,b1=Q1.catalog,S1=(Z,C)=>Z>=f.info.bounds[0]&&C>=f.info.bounds[1]&&Z<=f.info.bounds[2]&&C<=f.info.bounds[3],q1={...f,info:{...f.info,labels:[...f.info.labels,...P.info.labels]},height:(Z,C)=>S1(Z,C)?f.height(Z,C):P.height(Z,C),set:(Z,C)=>{f.set(Z,C),P.set(Z,C)}};for(let Z of X1)if(!I.has(Z.id))I.set(Z.id,{...Z,campus:"thu"});for(let Z of d){let C=I.get(Z.id);I.set(Z.id,{...C,...Z,name:Z.guide?Z.name:C?.name||Z.name,aliases:[...new Set([...Z.aliases||[],Z.name,C?.name].filter(Boolean))]})}H6(I),I.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let $2={...B6,...Y6(B1)};B1.models=B1.models.filter((Z)=>!$2[Z.id]);for(let Z of Object.keys($2))I.delete(Z);for(let[Z,C]of[[B1,f],[b1,P]])for(let m of Z.models){let V1=C.info.offsets[m.id]??C.height(m.origin[0],m.origin[2]);m.origin[1]+=V1,m.bounds[1]+=V1,m.bounds[4]+=V1}try{j=await C8(()=>new o1.WebGLRenderer({canvas:V,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Z){throw Object.assign(Error("WebGL initialization failed",{cause:Z}),{code:"graphics"})}Q6(j.getContext());let e1=S&&new URLSearchParams(location.search).get("bake")==="1";if(e1)for(let Z of G3)Object.assign(F2(Z),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(e1)l3("high","override");j.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let N2=new o1.WebGLRenderTarget(1,1);t0((Z)=>{let C=j.getRenderTarget();j.setRenderTarget(N2);try{return j.compileAsync(Z,D1,m1)}finally{j.setRenderTarget(C)}});let m1=new o1.Scene;m1.background=new o1.Color(15197654);let D1=new o1.OrthographicCamera(-100,100,100,-100,0.1,1e4),k=new Y0(D1,V);function M1(Z){k.mouseButtons.LEFT=Z?o1.MOUSE.ROTATE:o1.MOUSE.PAN,k.mouseButtons.RIGHT=o1.MOUSE.ROTATE,K("pan-mode").setAttribute("aria-pressed",String(!Z)),K("rotate-mode").setAttribute("aria-pressed",String(Z));let C=S?"拖动平移":Z?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",m=S?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";B.setAttribute("aria-label",(S?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?m:C+"。滚轮缩放。")),$.querySelector(".hint").textContent=C+"　/　滚轮缩放　/　点击建筑定位"}K("pan-mode").onclick=()=>M1(!1),K("rotate-mode").onclick=()=>M1(!0),M1(!1),k.minPolarAngle=M(25),k.maxPolarAngle=M(70),k.screenSpacePanning=!1,k.enableDamping=!1,k.rotateSpeed=0.65,k.zoomSpeed=1.05,k.zoomToCursor=!0;let O1=new Map([...B1.models,...b1.models].map((Z)=>[Z.id,Z]));for(let Z of I.values()){let C=Z.members?.map((m)=>O1.get(m)).filter(Boolean);if(C?.length)Z.bounds=[0,1,2].map((m)=>Math.min(...C.map((V1)=>V1.bounds[m]))).concat([3,4,5].map((m)=>Math.max(...C.map((V1)=>V1.bounds[m]))))}for(let Z of B1.models)if(!I.has(Z.id))I.set(Z.id,{id:Z.id,name:"未命名建筑 "+Z.id.split("/").pop(),district:"未命名建筑"});let Y=new Intl.Collator("zh-CN",{numeric:!0}),F=new Set(R.places.map((Z)=>Z.id)),b=new Map;for(let Z of[...I.values()].sort((C,m)=>Y.compare(C.name,m.name))){let C=F.has(Z.id)?"校园地标":Z.district||"建筑";if(!b.has(C)){let m=document.createElement("optgroup");m.label=C,b.set(C,m)}b.get(C).append(new Option(Z.name,Z.id))}if(b.has("校园地标"))D.append(b.get("校园地标"));for(let[Z,C]of b)if(Z!=="校园地标")D.append(C);let w=!1,n=null,s=0,a,C1,h="",p=!1,G,z,v,u,l,H1,U1=K("place-card"),z1=(Z,C)=>[39.992-C/111034.48,116.304+Z/85403.82];function d1(Z){let C=I.get(Z),m=O1.get(Z);if(m)return[m.origin[0],m.origin[2]];if(C?.bounds)return[(C.bounds[0]+C.bounds[3])/2,(C.bounds[2]+C.bounds[5])/2];if(C?.point)return C.point;let V1=W2.anchor(C);return[V1.x,V1.z]}function y1(Z){let C=I.get(Z);if(!C){U1.hidden=!0;return}let m=C.campus==="thu"||(C.district||"").startsWith("清华")?"清华大学":"北京大学",V1=F.has(C.id)?"校园地标":C.district||"建筑";K("place-kicker").textContent=V1.includes("清华")||V1.includes("北大")||V1==="校园地标"?V1+" · "+m:m+" · "+V1,K("place-name").textContent=C.name;let L1=N6(C.name,C.aliases),k1=C.heightNote?"高度 "+C.heightNote:L1.length?"又称 "+L1.join(" · "):"",g1=K("place-note");g1.textContent=k1,g1.hidden=!k1;let[O2,g2]=z1(...d1(Z));U1.dataset.coords=O2.toFixed(5)+", "+g2.toFixed(5);let U2=K("place-copy");U2.lastChild.textContent="复制坐标",U2.title=U1.dataset.coords,U1.hidden=!1}function e(Z){if(Z===h&&U1.hidden===!Z)return;if(h=Z,D.value=Z,y1(Z),Z)K1(Z)}function I1(){try{let Z=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(Z)?Z.filter((C)=>typeof C==="string"):[]}catch{return[]}}function K1(Z){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([Z,...I1().filter((C)=>C!==Z)].slice(0,5)))}catch{}}K("place-close").onclick=()=>{e(""),N8(),K2(),clearTimeout(C1),C1=setTimeout(Y2,100)},K("place-locate").onclick=()=>{if(h)N1(h)},K("place-sun").onclick=()=>{let Z=K("env-button");if(Z.getAttribute("aria-expanded")!=="true")Z.click()},K("place-copy").onclick=async()=>{let Z=K("place-copy"),C=Z.lastChild;try{await navigator.clipboard.writeText(U1.dataset.coords),C.textContent="已复制"}catch{C.textContent=U1.dataset.coords}clearTimeout(Z._reset),Z._reset=setTimeout(()=>{C.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(U1.hidden?0:U1.offsetHeight)+"px")}).observe(U1);let R1=new o1.Group;m1.add(R1);let j1=p0(j),u1=I0(m1,[...f.info.trees,...P.info.trees,...Y1.extraTrees||[],...Y1.streetTrees||[],...Y1.avenueTrees||[]],K2,q1.height,Y1.forms,()=>p1.invalidate(),o2.tier==="low"?new Set(Y1.streetTrees||[]):new Set,Y1.hedges||[]),p1=H5(m1,j,u1,Y1,q1.height,K2,()=>{clearTimeout(C1),C1=setTimeout(Y2,180)},K,A),Q2={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Z)=>u?.top(Z)},W2=E5(I,O1,F,q1,N1,K("pins"),V),a1=()=>200/D1.zoom,q2=f0(j,P1,K2),A1=K6({onLost(){if(delete V.dataset.ready,cancelAnimationFrame(s),s=0,q2.stop(),o2.source!=="override"){let Z=G3.indexOf(o2.tier);if(Z>0)l3(G3[Z-1],"recovery")}g("context")},onRestored(){delete V.dataset.ready,j1.invalidate(),p1.invalidate(),K2()},onGiveUp:()=>g("graphics")});if(e1)window.__bake={look:(Z,C,m)=>m2(new o1.Vector3(Z,0,C),45,30,m),ready:()=>p&&Boolean(V.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:j,scene:m1,camera:D1,controls:k,env:p1,frames:j1,drawScene:(Z)=>_1(Z),render:()=>b2(),motion:(Z)=>{k2=Z}};for(let Z of["input","change"])$.addEventListener(Z,()=>j1.invalidate(),!0);function _1(Z){let C=a1(),m=C>900,{farDetail:V1}=F2(),L1=m&&(V1===0||C>1500&&V1<2),k1=!L1?1:V1===0&&C>1500?4:2;f.merge(m,k1),P.merge(m,k1),u1.coarse(L1),v?.setWide(m),H1?.setWide(m),G?.setWide(m),z?.setWide(m),p1.focus(k.target,D1);let g1=C>=350;if(g1)G?.shadowPass(!0),z?.shadowPass(!0);try{p1.renderShadow(j1.damageDraw)}finally{if(g1)G?.shadowPass(!1),z?.shadowPass(!1)}j.render(m1,Z)}function V2(){if(p&&w&&A()&&!s)s=requestAnimationFrame(b2)}let R2=0,p2=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],T2=new Uint8Array(4096);function D8(){let Z=j.getContext();if(!Z||j.getRenderTarget())return;let C=V.getBoundingClientRect(),m=j.getPixelRatio();for(let V1 of p2){let L1=V1.getBoundingClientRect();if(!L1.width||L1.bottom<C.top||L1.top>C.bottom||L1.right<C.left||L1.left>C.right)continue;let k1=Math.min(32,Math.max(1,Math.round(L1.width*m))),g1=Math.min(32,Math.max(1,Math.round(L1.height*m))),O2=Math.round((L1.left-C.left+L1.width/2)*m-k1/2),g2=Math.round((C.bottom-L1.bottom+L1.height/2)*m-g1/2);try{Z.readPixels(Math.max(0,O2),Math.max(0,g2),k1,g1,Z.RGBA,Z.UNSIGNED_BYTE,T2)}catch{return}let U2=0,D2=0,M2=0;for(let B8=0;B8<k1*g1*4;B8+=16){let x8=(T2[B8]*0.299+T2[B8+1]*0.587+T2[B8+2]*0.114)/255;U2+=x8,D2+=x8*x8,M2++}let s2=U2/M2,a2=Math.sqrt(Math.max(0,D2/M2-s2*s2)),l2=s2<0.64&&(s2>0.1||a2>0.06);if(window.__orbit)(window.__orbit.chrome??={})[V1.className.split(" ")[0]]={mean:+s2.toFixed(3),sd:+a2.toFixed(3),dense:l2};if(V1.dataset.backdrop==="dense"!==l2)if(l2)V1.dataset.backdrop="dense";else delete V1.dataset.backdrop}}function K2(){j1.invalidate(),V2()}K2.damage=(Z)=>{j1.damage(Z),V2()};function b2(){if(s=0,!A())return;if(!A1.canDraw(j.getContext()))return;let Z=f.thematic,C=F2(),m=p&&!e1&&o2.tier!=="low"&&Z.envPhysical.value&&Z.water.value&&Z.envIce.value<0.5&&a1()<850&&q2.eligible(D1)?1-o1.MathUtils.smoothstep(a1(),600,850):0,V1=j1.capture(D1,(U2)=>{q1.set("waterMask",!0),E1.envHeightMask.value=1;try{_1(U2)}finally{q1.set("waterMask",!1),E1.envHeightMask.value=0}},1,C.msaa,m>0?q2.reach(D1):0),L1=performance.now();if(q2.present(D1,V1,m),Q2.center=k.target,W2.render(D1,B,a1(),h,Q2),!k2&&L1-R2>280)R2=L1,D8();if(!V.dataset.ready)V.dataset.ready="true",H.textContent="",X?.(!0),a0();if(Q2.coordinates){let{x:U2,z:D2}=k.target,[M2,s2,a2,l2]=P.info.bounds,B8=U2>=M2&&U2<=a2&&D2>=s2&&D2<=l2;K("ground-readout").textContent=(116.304+U2/85403.82).toFixed(5)+"° E　"+(39.992-D2/111034.48).toFixed(5)+"° N"+(B8?"　地形约 "+(q1.height(U2,D2)+q1.info.datum).toFixed(1)+" m":"")}let k1=W(k.getAzimuthalAngle()),g1=90-W(k.getPolarAngle()),O2=W(Math.atan2(Math.sin(M(k1)),Math.sin(M(g1))*Math.cos(M(k1))));K("north").style.transform="rotate("+O2+"deg)";{let U2=K("angle"),D2=Math.round(g1)+"°";if(U2.value!==D2)U2.value=D2,U2.setAttribute("aria-label","俯角 "+D2),U2.title="俯角 "+D2+"（视线与地面的夹角）"}let g2=S?"":(0.12+0.88*o1.MathUtils.smoothstep(a1(),220,1500)).toFixed(2);if(U&&U.style.opacity!==g2)U.style.opacity=g2;V.dataset.azimuth=k1.toFixed(2),V.dataset.pitch=g1.toFixed(2),V.dataset.span=a1().toFixed(2)}let k2=!1,d2;function v2(){if(!p||!w||!A()||a)return;a=setTimeout(()=>{if(a=0,!A())return;D1.updateMatrixWorld();let Z=a1()/Math.max(1,L.clientHeight),C=(L.clientWidth+L.clientHeight)*Z;for(let m of[f,P])m.detail(Z,k.target,C);v?.detail(Z),G?.update(D1,L,a1(),h),z?.update(D1,L,a1(),h),u?.update(D1,L,a1()),u1.update(k.target,a1(),{azimuth:k.getAzimuthalAngle(),pitch:Math.PI/2-k.getPolarAngle(),aspect:D1.right/D1.top}),l?.update(k.target,a1())},k2?150:85)}function Y2(){if(!A())return;let Z=new URLSearchParams;if(p1.write(Z),h)Z.set("place",h);if(o2.source==="override")Z.set("quality",o2.tier);Z.set("at",[k.target.x,k.target.y,k.target.z].map((m)=>m.toFixed(1)).join(",")),Z.set("orbit",[W(k.getAzimuthalAngle()),90-W(k.getPolarAngle()),a1()].map((m)=>m.toFixed(1)).join(",")),history.replaceState(null,"","#"+Z),J?.();let C=K("pixel-link");if(C.setAttribute("data-camera-link",""),C.href="index.html?pixel=1#"+Z,K("atlas-link").href="pixel.html#"+Z,S)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Z}function N8(){if(n)n=null,u1.cut(null)}function J2(){if(n&&(h!==n.id||a1()>320||Math.hypot(k.target.x-n.tx,k.target.z-n.tz)>45))N8();h0(D1,k,P.info.bounds),V2(),v2(),clearTimeout(C1),C1=setTimeout(Y2,220)}k.addEventListener("change",J2);function m2(Z,C,m,V1,L1=20){k.maxPolarAngle=M(90-L1);let k1=M(S?45:C),g1=M(S?30:Q(m,L1,65)),O2=3600;k.target.copy(Z),D1.position.set(Z.x+O2*Math.sin(k1)*Math.cos(g1),Z.y+O2*Math.sin(g1),Z.z+O2*Math.cos(k1)*Math.cos(g1)),D1.zoom=Q(200/V1,k.minZoom,k.maxZoom),D1.updateProjectionMatrix(),k.update(),J2()}let d8=new o1.Vector2;function P8(){if(!A())return;let{clientWidth:Z,clientHeight:C}=L,m=Z/C;D1.left=-100*m,D1.right=100*m,D1.top=100,D1.bottom=-100,k.minZoom=200/Math.max(5700,6000/m),k.maxZoom=50;let V1=F2(),L1=S?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,V1.maxDpr,Math.sqrt(V1.pixelBudget/(Z*C)));V.style.imageRendering=S?"pixelated":"auto";let k1=j.getSize(d8);if(j.getPixelRatio()!==L1||k1.x!==Z||k1.y!==C)j.setPixelRatio(L1),j.setSize(Z,C,!1);j1.invalidate(),D1.updateProjectionMatrix(),J2()}k.addEventListener("start",()=>{if(clearTimeout(d2),k2)return;k2=!0,$.classList.add("manipulating"),u?.motion(!0),p1.motion(!0)}),k.addEventListener("end",()=>{clearTimeout(d2),d2=setTimeout(()=>{if(k2=!1,$.classList.remove("manipulating"),u?.motion(!1),p1.motion(!1),!A())return;v2(),V2()},360)});let W8=null,f2=null,r1=null,J8=()=>{return W8??=[...f.info.trees,...P.info.trees,...Y1.extraTrees||[],...Y1.streetTrees||[],...Y1.avenueTrees||[]].map(([,Z,C,m])=>{let V1=q1.height(Z,C);return[Z,C,V1+8.3*m,V1+2.6*m,3.4*m]}),f2??=i8.flatMap((Z)=>Z.replaces.map((C)=>O1.get(C)).filter(Boolean).map((C)=>({id:C.id,bounds:C.bounds}))),{boxes:f2,trees:W8}},n2=null,R8=null;function w8(Z){if(n2)return n2[Z]||null;R8??=u2("data/building-fronts.json").then((C)=>{if(n2=C,r1&&h===r1.id&&r1.view?.equals(D1.position)&&D1.zoom===r1.zoom)N1(r1.id)},()=>{n2={}});return}function $1(Z,C,m){if(!C||B.clientWidth>=B.clientHeight)return{};if(Z)return Z.roof?{roof:Z.roof,over:0,...Z.near?{least:Z.near}:{}}:{};return m<=P0+1?{roof:0.25,over:0.2}:{}}function N1(Z){if(Z==="thu/avenue"){i2("avenue");return}let C=I.get(Z),m=C?.bounds?C.members.map((G8)=>O1.get(G8)).filter(Boolean):null,V1=O1.get(Z)||(m?{bounds:C.bounds}:null);if(!C)return;e(Z),r1=null,N8();let L1=i8.find((G8)=>G8.place===Z&&G8.at),k1,g1;if(V1)g1=V1.bounds,k1=m?new o1.Vector3((g1[0]+g1[3])/2,g1[1],(g1[2]+g1[5])/2):new o1.Vector3(...V1.origin);else if(L1){let[G8,j8]=L1.at,y8=q1.height(G8,j8),_8=L1.radius;k1=new o1.Vector3(G8,y8+1,j8),g1=[G8-_8*0.7,y8,j8-_8*0.7,G8+_8*0.7,y8+Math.max(3,Math.min(10,_8*0.6)),j8+_8*0.7]}else k1=W2.anchor(C),g1=[k1.x-3,k1.y-0.5,k1.z-3,k1.x+3,k1.y+3,k1.z+3];let O2=Math.max(0.95,B.clientWidth/B.clientHeight),g2=Math.hypot(g1[3]-g1[0],g1[5]-g1[2]),U2=g1[4]-g1[1],D2=Math.max(22,1.24*g2/O2,1.2*(g2*0.48+U2*0.85));if(!V1&&!L1)D2=Z==="relation/21716245"?320:135;let M2=V0(Z)||(m?.length?V0(m[0].id):null);if(M2?.phone&&B.clientWidth<B.clientHeight)M2={...M2,...M2.phone};let s2=!M2&&V1&&!m?w8(Z):null,a2=M2?M2.azimuth:s2?s2[2]:V1||L1?0:W(k.getAzimuthalAngle()),l2=M2?M2.tilt:V1||L1?P0:Math.min(45,90-W(k.getPolarAngle())),B8=M2?.look||M2?.front||(s2?s2.slice(0,2):null);if(M2)D2=Math.max(D2,30);if(M2?.extent)D2=M2.extent;let x8=k1;if((V1||L1)&&!S){let G8=[G?.surfaces(),z?.surfaces()].filter(Boolean);r1=G8.length<2||s2===void 0?{id:Z}:null;let j8=r5({meshes:G8,...J8()},(g1[0]+g1[3])/2,(g1[2]+g1[5])/2,Math.min(260,Math.max(90,D2*1.6)),new Set([Z,...(m||[]).map((u8)=>u8.id)])),y8=!!(M2||s2);if(!y8&&V1)a2=(g1[3]-g1[0]>=g1[5]-g1[2]?[0,180]:[-90,90]).map((b8)=>[b8,_3(j8,g1,b8,l2,!1)+(b8===0||b8===-90?0:0.04)]).sort((b8,M3)=>b8[1]-M3[1])[0][0];let _8=M2?.tilt<m3,o8=_8?{azimuth:a2,pitch:Math.max(E0,l2)}:a5(j8,g1,a2,Q(l2,m3,p3),{turn:!0,maxPitch:p3,turnLimit:M2?30:y8?45:90,trees:!y8,entrance:B8});if(Math.abs(o8.azimuth-a2)>20)B8=null;a2=o8.azimuth,l2=o8.pitch;let O8=I2(),Q8=t5(g1,a2,l2,{entrance:B8,aspect:B.clientWidth/B.clientHeight,free:O8.free,shift:(O8.bottom-O8.top)/2/O8.height,extent:M2?.extent||0,least:M2?30:22,low:M2?.low,wall:M2?.wall,...$1(M2,V1&&!m,l2)});if(window.__orbit)window.__orbit.focus={id:Z,azimuth:a2,pitch:l2,...Q8};D2=Q8.extent,x8=new o1.Vector3(...Q8.target);let H3=M2?.look?M2.front:Q8.entrance;Q2.focusPin=M2?.front?{id:Z,pt:new o1.Vector3(H3[0],g1[4]+1.3,H3[1])}:null;let E3=_3(j8,g1,a2,l2,!0,Q8.entrance);if(_8||E3-_3(j8,g1,a2,l2,!1,Q8.entrance)>0.05){let u8=M(a2);n={id:Z,x:Q8.entrance[0],z:Q8.entrance[1],dx:Math.sin(u8),dz:Math.cos(u8),r:_8?Q(0.45*Q8.extent*B.clientWidth/B.clientHeight,4,40):Q(0.3*Q8.width,4,14),tx:Q8.target[0],tz:Q8.target[2],..._8?{back:6}:{},length:Q((_8?20:16)/Math.tan(M(l2)),25,_8?80:60)},u1.cut(n)}}if(m2(x8,a2,l2,D2,Math.min(m3,l2)),r1)r1.view=D1.position.clone(),r1.zoom=D1.zoom}let n1=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],i1=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],t1=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],Z2=()=>B.clientWidth<B.clientHeight||B.clientHeight<600;function I2(){let Z=B.getBoundingClientRect(),C=0,m=0;for(let V1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let L1=V1.getBoundingClientRect();if(!L1.height||L1.bottom<Z.top||L1.top>Z.bottom)continue;if((L1.top+L1.bottom)/2-Z.top<Z.height/2){if(!V1.matches(".location")||Z2()&&L1.width>0.35*Z.width)C=Math.max(C,L1.bottom-Z.top)}else m=Math.max(m,Z.bottom-L1.top)}if(!U1.hidden){let V1=U1.getBoundingClientRect(),L1=parseFloat(getComputedStyle(U1).translate.split(" ")[1])||0;if(V1.height&&V1.width>0.5*Z.width)m=Math.max(m,Z.bottom-(V1.top-L1)+10)}return{height:Z.height,top:C,bottom:m,free:Q((Z.height-C-m)/Z.height,0.45,1)}}function w2(Z,{pitch:C,from:m,to:V1,prefer:L1,side:k1,cost:g1,depth:O2=1.06}){let g2=B.clientWidth/B.clientHeight,U2=M(C),D2=null,{height:M2,top:s2,bottom:a2,free:l2}=I2();for(let o8=m;o8<=V1;o8+=5){let O8=M(o8),Q8=[Math.sin(O8)*Math.cos(U2),Math.sin(U2),Math.cos(O8)*Math.cos(U2)],H3=[Math.cos(O8),-Math.sin(O8)],E3=[Q8[1]*-Math.sin(O8),Q8[2]*Math.cos(O8)-Q8[0]*-Math.sin(O8),-Q8[1]*Math.cos(O8)],u8=1/0,b8=-1/0,M3=1/0,C3=-1/0;for(let[S0,j0]of Z){let z0=S0*H3[0]+j0*H3[1],k0=S0*E3[0]+j0*E3[2];u8=Math.min(u8,z0),b8=Math.max(b8,z0),M3=Math.min(M3,k0),C3=Math.max(C3,k0)}let R0=Math.max((C3-M3)*O2/l2,(b8-u8)*k1/g2),T0=R0*(1+g1*Math.abs(o8-L1));if(!D2||T0<D2.cost)D2={a:o8,cost:T0,extent:R0,cx:(u8+b8)/2,cy:(M3+C3)/2,xs:H3,up:E3}}let{xs:B8,up:x8,cx:G8}=D2,j8=D2.cy+(s2-a2)/2/M2*D2.extent,y8=B8[0]*x8[2]-B8[1]*x8[0],_8=new o1.Vector3((G8*x8[2]-B8[1]*j8)/y8,0,(B8[0]*j8-G8*x8[0])/y8);m2(_8,D2.a,C,D2.extent)}function S2(){if(e(""),Z2()){w2([...i1,...t1],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Z=B.clientWidth/B.clientHeight;w2(n1,{pitch:59,from:-40,to:50,prefer:10,side:Z<1?1.1:1.04,cost:Z<1?0.001:0.003})}function I8(){let Z=new URLSearchParams(location.hash.slice(1)),C=$2[Z.get("place")]||Z.get("place"),m=X6(location.hash);if(m)l3(m,"override"),o2.source="override";if(Z.get("detail")==="lean"||Z.get("detail")==="full")Z6(Z.get("detail")==="lean");p1.restore(Z);let V1=Z.get("at")?.split(",").map(Number),L1=Z.get("orbit")?.split(",").map(Number);if(V1?.length===3&&L1?.length===3&&[...V1,...L1].every(Number.isFinite)&&L1[2]>0){e(I.has(C)?C:""),m2(new o1.Vector3(Q(V1[0],P.info.bounds[0],P.info.bounds[2]),Q(V1[1],-10,100),Q(V1[2],P.info.bounds[1],P.info.bounds[3])),L1[0],L1[1],L1[2],Q(L1[1],E0,20));return}if(Z.get("view")==="avenue"){i2("avenue");return}if(Z.get("view")==="thu"){i2("thu");return}if(Z.get("view")==="pku"){i2("pku");return}if(Z.get("view")==="all"){S2();return}if(I.has(C)){N1(C);return}S2()}function i2(Z){if(e(""),Z==="all"){S2();return}if(Z==="avenue"){m2(new o1.Vector3(575,0,-950),0,64,Math.max(3470,850*B.clientHeight/B.clientWidth));return}if(Z2()){let C=B.clientWidth<B.clientHeight;if(Z==="thu")w2(t1,{pitch:55,from:-25,to:25,prefer:10,side:C?0.92:1.06,cost:0.002});else w2(i1,{pitch:C?60:55,from:-10,to:40,prefer:20,side:C?0.8:1.1,cost:0.002});return}if(Z==="thu")m2(new o1.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*B.clientHeight/B.clientWidth));else m2(new o1.Vector3(-130,0,0),38,53,Math.max(1680,2540*B.clientHeight/B.clientWidth))}K("campus-view").onchange=(Z)=>{i2(Z.target.value),Z.target.value=""},f.onChange(K2),P.onChange(K2),m1.add(f.mesh,P.mesh);let Z8=0;function V8(){if(Z8++,N?.(Z8===2?96:85,Z8===2?"正在绘制首帧":"正在组装校园建筑"),Z8===2){if(p1.invalidate(),p=!0,r1&&h===r1.id&&r1.view?.equals(D1.position)&&D1.zoom===r1.zoom)N1(r1.id)}v2(),K2()}if(G=A0(R1,Z1,K2,V8,g,f.thematic,"art/3d/",A,(Z)=>I.get(Z)?.name),z=A0(R1,Q1,K2,V8,g,P.thematic,"art/tsinghua/",A,(Z)=>I.get(Z)?.name),u=m5(R1,[{campus:"pku",models:B1.models,architecture:G},{campus:"thu",models:b1.models,architecture:z}],q1.height,K2,()=>p1.recast()),l=J6(m1,[{campus:"pku",architecture:G},{campus:"thu",architecture:z}],q1.height,K2),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:G,thuArchitecture:z,landmarks:u,streetLife:l,scene:m1,camera:D1};v=A5(m1,f,K2,q1.height,W1);let c2=J5();H1=Z5(m1,P,c2,K2),Promise.allSettled([W1.heavy,c2,u1.loaded]).then(s0);let _,x=new Promise((Z)=>{_=Z});Promise.all([R3,x]).then(()=>{let Z=[G,z].filter((C)=>C.inView(D1)).map((C)=>C.requestAppearance());return Promise.allSettled(Z)}).then(n0),N?.(74,"正在组装校园建筑");{let Z=new o1.WebGLRenderTarget(1,1);j.setRenderTarget(Z),j.compileAsync(m1,D1).catch(()=>{}).finally(()=>Z.dispose()),j.setRenderTarget(null)}let c=K("zone-legend"),t=K("zone-list"),T1=[[f,v.data.districts],[P,P.info.districts]].flatMap(([Z,C])=>C.map((m,V1)=>{let L1=[1,3,5].map((g1)=>parseInt(m.color.slice(g1,g1+2),16)/255);Z.thematic.zoneColors.value[V1].set(...L1);let k1=document.createElement("button");return k1.type="button",k1.textContent=m.name,k1.style.setProperty("--zone",m.color),t.append(k1),k1.setAttribute("aria-pressed","false"),k1.onclick=()=>{t.querySelectorAll("button").forEach((M2)=>M2.setAttribute("aria-pressed",String(M2===k1))),f.set("activeZone",-1),P.set("activeZone",-1),Z.set("activeZone",V1+1),e("");let[g1,O2,g2,U2]=m.bounds,D2=new o1.Vector3((g1+g2)/2,q1.height(...m.center),(O2+U2)/2);m2(D2,0,64,Math.max((g2-g1)*B.clientHeight/B.clientWidth,U2-O2)*1.28+35)},{name:m.name,pt:new o1.Vector3(m.center[0],q1.height(...m.center)+2,m.center[1])}}));function w1(){q1.set("activeZone",0),t.querySelectorAll("button").forEach((Z)=>Z.setAttribute("aria-pressed","false")),S2()}K("drive-arrows").onchange=(Z)=>{v.guide.visible=Z.target.checked,H1.guide.visible=Z.target.checked,K2()},K("zone-all").onclick=w1,K("districts").onchange=(Z)=>{let C=Z.target.checked;if(c.hidden=!C,q1.set("districtView",C),Q2.zones=C?T1:null,C)w1();P2(),K2()};let v1=new o1.BufferGeometry,X2=[];for(let[Z,C]of o.points)X2.push(Z,q1.height(Z,C)+0.15,C);v1.setAttribute("position",new o1.Float32BufferAttribute(X2,3));let F1=new o1.Points(v1,new o1.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));F1.visible=!1,F1.renderOrder=3,m1.add(F1),new ResizeObserver(()=>{O(),P8()}).observe(B),$8(()=>{P8(),v2(),K2()});function s1(Z,C=0){m2(k.target.clone(),W(k.getAzimuthalAngle())+Z,90-W(k.getPolarAngle())+C,a1(),90-W(k.maxPolarAngle))}function L2(Z){D1.zoom=Q(D1.zoom*Z,k.minZoom,k.maxZoom),D1.updateProjectionMatrix(),k.update(),J2()}D.onchange=()=>{let Z=D.value;if(K("find-place").value)K("find-place").value="",B3();Z?N1(Z):S2()},K("fit").onclick=S2,K("north").onclick=()=>s1(-W(k.getAzimuthalAngle())),K("plus").onclick=()=>L2(1.35),K("minus").onclick=()=>L2(0.7407407407407407),K("turn-left").onclick=()=>s1(-45),K("turn-right").onclick=()=>s1(45);let B2=K("map-layers"),G2=K("layers-button"),T8;function S8(Z){if(z3(B2,G2,Z),!Z)return;let C=I.get(h),m=K("place-evidence");if(m.replaceChildren(),!C?.source)return;T8??=fetch("data/appearance-references.json").then((V1)=>{if(!V1.ok)throw Error(V1.status);return V1.json()}).catch(()=>{return T8=null,{}}),T8.then((V1)=>{let L1=V1[C.id];if(!L1||h!==C.id||B2.hidden||!m.isConnected)return;let k1=document.createElement("p");if(k1.textContent=L1.note+" ",L1.url){let g1=document.createElement("a");g1.href=L1.url,g1.target="_blank",g1.rel="noreferrer",g1.textContent="复核资料",k1.append(g1)}m.querySelector("[data-appearance]")?.remove(),k1.dataset.appearance="",m.append(k1)}),m.append(document.createTextNode(C.name+(C.heightNote?" · "+C.heightNote:"")+"。"+(C.formNote||"")+" "));for(let[V1,L1]of[[C.source,"位置来源"],[C.guide,C.heightNote?"标高依据":"校方导览"],[C.formSource,"立面资料"]]){if(!V1||!/^https?:/.test(V1))continue;let k1=document.createElement("a");k1.href=V1,k1.target="_blank",k1.rel="noreferrer",k1.textContent=L1,m.append(k1," ")}}G2.onclick=()=>S8(G2.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Z)=>{if(!B2.hidden&&!B2.contains(Z.target)&&!G2.contains(Z.target)&&!(j3()&&Z.target.closest("#orbit-canvas,#pins"))&&!Z.target.closest(".zoom,.orientation"))S8(!1)}),G2.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")S8(!1)}),B2.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")S8(!1),G2.focus()});function P2(){let Z=Number(K("basemap").value),C=Z===0,m=C&&!Q2.contours;K("terrain-note").hidden=!Q2.contours,Q2.flat=!m,p1.physical(m&&!K("districts").checked&&!B2.querySelector("[data-layer=canopyHeights]").checked&&!B2.querySelector("[data-layer=compareWater]").checked),q1.set("baseline",Z),R1.visible=m;let V1=B2.querySelector("[data-layer=roads]").checked;if(v.roads.visible=C&&V1,H1.roads.visible=m&&V1,v.sports.visible=C,H1.sports.visible=m,u1.group.visible=m&&K("trees").checked,K("trees").disabled=!m,K("outline-control").hidden=C,K("baseline-credit").hidden=C,K("raster-credit").hidden=C,K("raster-credit").textContent=Z===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Z===3)K("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Z===1)K("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Z===2)K("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";K2()}K("source-photo").addEventListener("click",()=>{let{x:Z,z:C}=k.target,m=Math.max(55,Math.min(650,a1()*0.54)),V1=[116.304+(Z-m)/85403.82,39.992-(C+m)/111034.48,116.304+(Z+m)/85403.82,39.992-(C-m)/111034.48],L1=new URLSearchParams({bbox:V1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});K("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+L1}),K("imagery-link").addEventListener("click",()=>{let{x:Z,z:C}=k.target,m=new URL("https://www.arcgis.com/apps/mapviewer/index.html");m.search=new URLSearchParams({basemap:"satellite",center:[116.304+Z/85403.82,39.992-C/111034.48].map((V1)=>V1.toFixed(6)).join(","),level:"18"}),K("imagery-link").href=m.href}),K("basemap").onchange=P2,K("outlines").onchange=(Z)=>{q1.set("outlines",Z.target.checked),K2()},K("trees").onchange=P2,K("name-density").onchange=(Z)=>{Q2.density=Z.target.value,K2()},K("history-trees").onchange=(Z)=>{F1.visible=Z.target.checked,K("history-legend").hidden=!F1.visible,K2()},K("coordinates").onchange=(Z)=>{Q2.coordinates=Z.target.checked,K("ground-readout").hidden=!Z.target.checked,K("map-centre").hidden=!Z.target.checked,K2()},K("laser-points").onchange=(Z)=>{Q2.laser=Z.target.checked,K2()};for(let Z of B2.querySelectorAll("[data-layer]"))Z.onchange=()=>{let C=Z.dataset.layer;if(q1.set(C,Z.checked),C==="roads")v.roads.visible=Z.checked&&Number(K("basemap").value)===0,H1.roads.visible=v.roads.visible&&!Q2.contours;if(C==="contours")Q2.contours=Z.checked,K("height-legend").hidden=!Z.checked,P2();if(C==="canopyHeights"||C==="compareWater")P2();if(C==="canopyHeights")K("canopy-legend").hidden=!Z.checked;if(C==="compareWater")K("water-legend").hidden=!Z.checked;K2()};K("contour-step").onchange=(Z)=>{Q2.interval=Number(Z.target.value),q1.set("interval",Q2.interval),B2.querySelector("[data-layer=contours]").checked=!0,q1.set("contours",!0),Q2.contours=!0,K("height-legend").hidden=!1,P2(),K2()};let y2=K("find-place"),X8=[...D.options].filter((Z)=>Z.value),Q3=new Map(X8.map((Z)=>[Z.value,Z])),K3=(Z)=>!!i8.find((C)=>C.place===Z||C.replaces.includes(Z)||C.clip?.model===Z)||!!I.get(Z)?.members?.some((C)=>i8.some((m)=>m.replaces.includes(C))),Y3=M6(X8.map((Z)=>I.get(Z.value)||{id:Z.value,name:Z.textContent}),{landmark:K3,featured:(Z)=>F.has(Z.id)||!!Z.major,locate:(Z)=>{let C=O1.get(Z.id),m=C?C.origin:W2.anchor(Z);return C?[m[0],m[2]]:[m.x,m.z]}}),f1=(Z,C,m)=>{let V1=!1;for(let L1=0,k1=Z.length-1;L1<Z.length;k1=L1++){let[g1,O2]=Z[L1],[g2,U2]=Z[k1];if(O2>m!==U2>m&&C<(g2-g1)*(m-O2)/(U2-O2)+g1)V1=!V1}return V1},_2=()=>{let{x:Z,z:C}=k.target;return{campus:f1(t1,Z,C)?"thu":"pku",at:[Z,C]}},Y8={thu:"清华",pku:"北大"},L8=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),H2=K("place-matches"),g8=new Map(X8.map((Z)=>[Z,Z.parentElement])),l8=!1;function e8(Z){if(!Z)return;if(y2.value="",H2.hidden=!0,B3(),N1(Z.value),y2.blur(),H2.contains(document.activeElement))B.focus({preventScroll:!0})}function B3(){let Z=y2.value.trim().toLowerCase(),C=_2(),m=Z?Y3(Z,C).map((L1)=>Q3.get(L1.id)):X8,V1=Z?[]:I1().map((L1)=>Q3.get(L1)).filter(Boolean);if(!H2.hidden)H2.hidden=!Z&&!V1.length;if((Z||V1.length)&&document.activeElement===y2){H2.replaceChildren();let L1=new Map;if(!Z)L1.set("最近",V1);for(let k1 of Z?m.slice(0,8):[]){let g1=I.get(k1.value)?.campus==="thu"?"thu":"pku",O2=g8.get(k1).label,g2=g1===C.campus||O2.includes(Y8[g1])?O2:O2+" · "+Y8[g1];if(!L1.has(g2))L1.set(g2,[]);L1.get(g2).push(k1)}for(let[k1,g1]of L1){let O2=document.createElement("div");O2.className="match-section",O2.setAttribute("role","presentation"),O2.textContent=k1,H2.append(O2);for(let g2 of g1){let U2=document.createElement("button");U2.type="button",U2.title=g2.textContent,U2.setAttribute("aria-label",g2.textContent+"，"+k1);let D2=document.createElement("i"),M2=document.createElement("span"),s2=document.createElement("b");D2.className="match-glyph",D2.setAttribute("aria-hidden","true"),D2.innerHTML=y0(g2.textContent,g8.get(g2).label),s2.textContent=g2.textContent,M2.append(s2),U2.append(D2,M2),U2.onclick=()=>e8(g2),H2.append(U2)}}if(Z&&!m.length){let k1=document.createElement("p");k1.textContent="没有匹配的地点",H2.append(k1)}if(!L8.matches){let k1=y2.closest(".location");H2.style.top=k1.offsetTop+k1.offsetHeight+8+"px",H2.style.left=k1.offsetLeft+"px",H2.style.width=Math.max(k1.offsetWidth,340)+"px"}H2.hidden=!1}if(!L8.matches||l8){if(Z||l8){for(let L1 of b.values())L1.replaceChildren();for(let L1 of L8.matches?X8:m)g8.get(L1).append(L1)}l8=!!Z&&!L8.matches,D.options[0].textContent=Z&&!m.length?"没有匹配的地点":"浏览校园",D.value=l8?"":h}return m[0]}function F0(){if(L8.matches&&document.activeElement===y2)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",F0),y2.onfocus=()=>{F0(),B3()},y2.oninput=B3,y2.onkeydown=(Z)=>{if(Z.isComposing)return;if(Z.key==="Enter")e8(B3()),Z.preventDefault();if(Z.key==="ArrowDown"&&!H2.hidden)Z.preventDefault(),H2.querySelector("button")?.focus();if(Z.key==="Escape")H2.hidden=!0,y2.blur()};let C0=(Z)=>{if(!H2.contains(Z.relatedTarget)&&Z.relatedTarget!==y2)H2.hidden=!0};y2.addEventListener("focusout",C0),H2.addEventListener("focusout",C0),H2.onkeydown=(Z)=>{if(Z.key==="Escape"){y2.focus(),H2.hidden=!0;return}if(Z.key==="ArrowDown"||Z.key==="ArrowUp"){Z.preventDefault();let C=[...H2.querySelectorAll("button")],m=C.indexOf(Z.target);(Z.key==="ArrowDown"?C[m+1]:C[m-1]||y2)?.focus()}},L8.addEventListener("change",()=>{H2.hidden=!0,B3()});let s8=null;V.addEventListener("pointerdown",(Z)=>{s8=Z.isPrimary&&Z.button===0&&!Z.shiftKey?[Z.clientX,Z.clientY]:null}),V.addEventListener("pointercancel",()=>s8=null),V.addEventListener("pointermove",(Z)=>{if(s8&&Math.hypot(s8[0]-Z.clientX,s8[1]-Z.clientY)>4)s8=null});function q0(Z,C){if(!p||!R1.visible)return;let m=V.getBoundingClientRect();T.set((Z-m.left)/m.width*2-1,1-(C-m.top)/m.height*2),E.setFromCamera(T,D1);let V1=[G.pick(E),z.pick(E),u.pick(E)].filter(Boolean).sort((L1,k1)=>L1.distance-k1.distance)[0];if(V1)N1(V1.id)}V.addEventListener("pointerup",(Z)=>{if(s8)q0(Z.clientX,Z.clientY);s8=null});let W6=x0(V,{read:()=>({x:k.target.x,z:k.target.z,heading:W(k.getAzimuthalAngle()),pitch:90-W(k.getPolarAngle()),span:a1()}),apply:(Z)=>m2(new o1.Vector3(Z.x,k.target.y,Z.z),Z.heading,Z.pitch,Z.span),limits:()=>({min:200/k.maxZoom,max:200/k.minZoom}),fixed:()=>S,start:()=>k.dispatchEvent({type:"start"}),end:()=>k.dispatchEvent({type:"end"}),pick:q0});return window.addEventListener("keydown",(Z)=>{if(!A()||Z.target.closest?.("select,input,a,button")||Z.ctrlKey||Z.metaKey)return;switch(Z.key){case"ArrowLeft":s1(-10);break;case"ArrowRight":s1(10);break;case"ArrowUp":s1(0,5);break;case"ArrowDown":s1(0,-5);break;case"+":case"=":L2(1.25);break;case"-":L2(0.8);break;case"Home":S2();break;default:return}Z.preventDefault()}),V.addEventListener("webglcontextlost",(Z)=>{Z.preventDefault(),A1.lose()}),V.addEventListener("webglcontextrestored",()=>A1.restore()),{resume(Z){let C=new URLSearchParams(location.search).get("pixel")==="1",m=C&&new URLSearchParams(location.search).get("panel")==="weather"&&(!w||Z);S=C,k.enableRotate=!S,$.classList.toggle("fixed-projection",S),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",S);for(let L1 of $.querySelectorAll("nav a"))if(L1.dataset.resume===(S?"pixel":"orbit"))L1.setAttribute("aria-current","page");else L1.removeAttribute("aria-current");if(S)M1(!1);else M1(K("rotate-mode").getAttribute("aria-pressed")==="true");if(K("north").disabled=S,S)document.title="云上校园 · 等距模式";if(p1.resume(),O(),P8(),!w)m2(new o1.Vector3,40,34,320),w=!0,Z=!0;if(Z)I8();if(_(),m&&K("env-panel").hidden)K("env-button").click();Y2(),v2(),K2()},suspend(){if(W6.cancel(),p1.suspend(),j1.release(),q2.release(),clearTimeout(d2),k2=!1,$.classList.remove("manipulating"),u?.motion(!1),p1.motion(!1),clearTimeout(C1),clearTimeout(a),a=0,cancelAnimationFrame(s),s=0,S8(!1),K("env-button").getAttribute("aria-expanded")==="true")K("env-button").click()},flush:Y2}}export{x9 as mountOrbit};
