import{a as n8,b as u0,c as Q6,d as B6,e as H6,f as N6,g as V6}from"./app-mnbkwz3q.js";import{la as h3,ma as F8,na as f2,oa as Y6}from"./app-hfxnr8w7.js";import{pa as a3,qa as B5,ra as O3,sa as Z3,ua as J3,va as t3}from"./app-3k7vrh9e.js";import{Ja as j3,Ka as G3,La as n2,Ma as P2,Na as Z6,Oa as l3,Pa as $8,Qa as X6,Ra as K6,Ta as z3}from"./app-kmnrtnd8.js";import{rc as a}from"./app-ch9kdhag.js";function w0($,J,K,M,E){let Q=K.heading*Math.PI/180,N=K.span/E,B=($-M/2)*N,U=(J-E/2)*N/Math.sin(K.pitch*Math.PI/180);return[B*Math.cos(Q)+U*Math.sin(Q),U*Math.cos(Q)-B*Math.sin(Q)]}function g0([$,J]){let K=J.x-$.x,M=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(K,M)),angle:Math.atan2(M,K)}}function M6($,J,K){if(K)return"transform";let[M,E]=J.map((B,U)=>({x:B.x-$[U].x,y:B.y-$[U].y})),Q=Math.hypot(M.x+E.x,M.y+E.y)/2,N=Math.hypot(M.x-E.x,M.y-E.y)/2;if(Q>=5&&Q>N*1.4&&M.x*E.x+M.y*E.y>0)return"orbit";if(N>=5)return"transform";return null}function G6($,J,K,M,E,Q,N,B){let U={...$},G=J[0],D=K[0];if(K.length===2){if(G=g0(J),D=g0(K),M==="orbit")return U.heading-=(D.x-G.x)*0.3,U.pitch=Math.max(20,Math.min(65,$.pitch-(D.y-G.y)*0.22)),U;U.span=Math.min(B.max,Math.max(B.min,$.span*G.distance/D.distance));let W=D.angle-G.angle;if(!E)U.heading+=Math.atan2(Math.sin(W),Math.cos(W))*180/Math.PI}let Y=w0(G.x,G.y,$,Q,N),V=w0(D.x,D.y,U,Q,N);return U.x+=Y[0]-V[0],U.z+=Y[1]-V[1],U}function x0($,{read:J,apply:K,limits:M,fixed:E,start:Q,end:N,pick:B}){let U=new Map,G=[],D=[],Y=null,V=null,W=0,A=()=>Array.from(U.values());function F(){if(cancelAnimationFrame(W),W=0,!U.size||U.size>2)return;let w=A();if(w.every((z,t)=>z.x===G[t].x&&z.y===G[t].y))return;if(w.length===2){let z=M6(D,w,E());if(z)Y=z,D=w;if(!Y)return}if(w.length===1&&V)return;K(G6(J(),G,w,Y,E(),$.clientWidth,$.clientHeight,M())),G=w}function q(){G=A(),D=G,Y=null}function T(w){let z=$.getBoundingClientRect();return{x:w.clientX-z.left,y:w.clientY-z.top}}function I(w){if(w.pointerType!=="touch")return;w.stopImmediatePropagation(),F();let z=T(w);if(V=U.size===0?z:null,!U.size)Q();U.set(w.pointerId,z),$.setPointerCapture(w.pointerId),q()}function _(w){if(!U.has(w.pointerId))return;w.stopImmediatePropagation();let z=T(w);if(V&&Math.hypot(V.x-z.x,V.y-z.y)>4)V=null;if(U.set(w.pointerId,z),!W)W=requestAnimationFrame(F)}function S(w){if(!U.has(w.pointerId))return;if(w.stopImmediatePropagation(),w.type==="pointerup")_(w);else V=null;if(F(),U.delete(w.pointerId),q(),!U.size){if(N(),V)B(w.clientX,w.clientY)}V=null}function j(){cancelAnimationFrame(W),W=0,V=null;let w=[...U.keys()];U.clear(),q();for(let z of w)if($.hasPointerCapture(z))$.releasePointerCapture(z);if(w.length)N()}for(let[w,z]of Object.entries({pointerdown:I,pointermove:_,pointerup:S,pointercancel:S,lostpointercapture:S}))$.addEventListener(w,z,!0);return window.addEventListener("blur",j),{cancel:j}}import*as g2 from"three";import*as L2 from"three";var P1={envSun:{value:new L2.Vector3(0,1,0)},envBeam:{value:new L2.Vector3(1,1,1)},envSky:{value:new L2.Vector3(0.7,0.7,0.7)},envGround:{value:new L2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new L2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new L2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new L2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new L2.Vector4},envPhenology:{value:new L2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new L2.Vector3},envGlow:{value:new L2.Vector3},envFocus:{value:new L2.Vector3},envEye:{value:new L2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new L2.Matrix4},envNearInfo:{value:new L2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new L2.Matrix4},envTopInfo:{value:new L2.Vector4(640,200,0,0)},envHeightMask:{value:0}},U6=[0.085,0.16,0.33],D6=[0.05,0.06,0.07];function o3($,J){let K=Math.max($,-3),M=1/(Math.sin(K*Math.PI/180)+0.15*Math.pow(K+3.885,-1.253));return U6.map((E,Q)=>Math.exp(-(E+D6[Q]*(1+4*J))*M))}var v0=($,J,K)=>{return $=Math.min(1,Math.max(0,($-J)/(K-J))),$*$*(3-2*$)},n3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function i3({alt:$,cloud:J,rain:K,snow:M,haze:E,day:Q,twilight:N,daylight:B}){let U=(i,s)=>Math.exp(-(((Q-i)/s)**2)),G=U(205,60),D=U(15,50)+U(365,50),Y=0.08+0.1*G-0.03*D+0.6*E+0.15*K,V=o3(60,Y),W=o3(Math.max($,-1),Y).map((i,s)=>(i/V[s])**0.6),A=o3(Math.max($,6),Y).map((i,s)=>(i/V[s])**0.6),F=n3(A),q=[1.42,0.88,0.47],T=1-v0($,-1,7),I=A.map((i,s)=>i/F*(1-T)+q[s]*T),_=v0($,-1,0.6),S=Math.max(n3(W),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),j=0.92+0.06*B,w=I.map((i)=>j*i*S*_*(1-J*0.94)),z=J*N*(0.3+0.08*B-0.07*K+0.06*M),t=(0.72-0.14*B*(1-J))*(1-J)+J,u=[(0.46+0.1*N+0.3*B)*t+z,(0.55+0.09*N+0.255*B)*t+z*0.97,(0.69+0.03*N+0.22*B)*t+z*0.9],X1=n3(u),K1=Math.min(1,Y*0.9+E*0.6);u=u.map((i,s)=>i*(1-K1)+X1*[1.03,1,0.96][s]*K1);let h=u.map((i,s)=>i*[0.7,0.66,0.56][s]+w[s]*0.16*[1,0.96,0.88][s]);return{beam:w,sky:u,ground:h}}function b0($,J,K){let M=null,E=0,Q=new L2.OrthographicCamera;Q.layers.set(2);let N=new L2.Color(16777215);return{render(B,U,G,D){if(E!==G)M?.dispose(),M=new L2.WebGLRenderTarget(G,G,{minFilter:L2.NearestFilter,magFilter:L2.NearestFilter,generateMipmaps:!1}),E=G;let Y=new L2.Box3().setFromPoints(U),V=Y.getCenter(new L2.Vector3);Q.position.set(V.x,Y.max.y+10,V.z),Q.up.set(0,0,-1),Q.lookAt(V.x,Y.min.y,V.z),Q.updateMatrixWorld();let W=Math.max(Y.max.x-Y.min.x,Y.max.z-Y.min.z);Object.assign(Q,{left:-W/2,right:W/2,top:W/2,bottom:-W/2,near:1,far:Y.max.y-Y.min.y+20}),Q.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),J.envTopInfo.value.set(W,Q.far-Q.near,0,0);let{background:A,overrideMaterial:F}=B,q=$.getRenderTarget();B.background=N,B.overrideMaterial=K;let T=(I)=>{$.setRenderTarget(I),$.render(B,Q)};if(D)D(M,T);else T(M);$.setRenderTarget(q),B.overrideMaterial=F,B.background=A,J.envTop.value=M.texture},dispose(){M?.dispose(),J.envTop.value=null}}}var t2=`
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
`;var I6=40;function f0($,J,K){let M=new g2.Scene,E=new g2.Camera,Q=new g2.Frustum,N=new g2.Matrix4,B=J.map(([_,S])=>new g2.Box3(new g2.Vector3(_,-12,S),new g2.Vector3(_+64,20,S+64))),U=matchMedia("(prefers-reduced-motion: reduce)"),G={...P1,frame:{value:null},crop:{value:new g2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new g2.Matrix4},upUV:{value:new g2.Vector2},ceiling:{value:1},texel:{value:new g2.Vector2(1,1)}},D=new g2.Vector4,Y=new g2.ShaderMaterial({uniforms:G,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),V=new g2.Mesh(new g2.PlaneGeometry(2,2),Y);V.frustumCulled=!1,M.add(V);let W,A;function F(){clearTimeout(W),cancelAnimationFrame(A)}function q(){if(document.hidden||!G.frame.value)return;if(G.seconds.value=performance.now()/1000,$.render(M,E),G.waves.value>0&&!U.matches)W=setTimeout(()=>{A=requestAnimationFrame(q)},40)}function T(_){return _.updateMatrixWorld(),Q.setFromProjectionMatrix(N.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse)),B.some((S)=>Q.intersectsBox(S))}function I(){if(F(),!document.hidden)K()}return U.addEventListener("change",I),document.addEventListener("visibilitychange",I),{reach(_){return _.updateMatrixWorld(),D.set(0,1,0,0).applyMatrix4(_.matrixWorldInverse),2*I6*Math.abs(D.y)},eligible(_){return!U.matches&&!document.hidden&&T(_)},present(_,S,j){F(),G.frame.value=S.texture,G.crop.value.copy(S.crop),G.ceiling.value=S.ceiling??1;let w=S.texture.image;if(w?.width)G.texel.value.set(1/w.width,1/w.height);G.waves.value=j,G.toWorld.value.multiplyMatrices(_.matrixWorld,_.projectionMatrixInverse),D.set(0,1,0,0).applyMatrix4(_.matrixWorldInverse).applyMatrix4(_.projectionMatrix),G.upUV.value.set(D.x*0.5,D.y*0.5),q()},stop:F,release(){F(),G.frame.value=null}}}var O8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",A6={gate:O8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:O8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:O8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:O8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:O8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:O8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:O8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:O8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:O8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:O8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:O8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:O8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:O8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},L6=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function _6($="",J=""){for(let K of[$,J])for(let[M,E]of L6)if(E.test(K))return M;return"pin"}function y0($,J){return A6[_6($,J)]}function h0($,J,K){let[M,E,Q,N]=u0.bounds,B=360,U=J.getAzimuthalAngle(),G=J.getPolarAngle(),D=Math.sin(U),Y=Math.cos(U),V=Math.max(0.1,Math.cos(G)),W=Math.sin(G)/V,A=($.right-$.left)/($.top-$.bottom),F=A*Math.abs(Y)+Math.abs(D)/V,q=A*Math.abs(D)+Math.abs(Y)/V,T=Math.min((Q-M-720)/F,(N-E-720)/q),I=Math.min(($.top-$.bottom)/$.zoom,T),_=J.target,S=(i,s,O)=>Math.max(s,Math.min(O,i));_.y=S(_.y,-10,100);let j=I*F/2,w=I*q/2,z=_.y*W*D,t=_.y*W*Y;_.x=S(_.x,Math.max(K[0],M+360+j+z),Math.min(K[2],Q-360-j+z)),_.z=S(_.z,Math.max(K[1],E+360+w+t),Math.min(K[3],N-360-w+t));let u=I*0.65*W+500,X1=Math.max(3600,u+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(X1).add(_);let K1=($.top-$.bottom)/I,h=X1+u+400;if(Math.abs($.zoom-K1)>0.0000000001||Math.abs($.far-h)>0.001)$.zoom=K1,$.far=h,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as Y8 from"three";function p0($){let J=new Y8.OrthographicCamera,K=new Y8.Matrix4,M=new Y8.Matrix4,E=new Y8.Vector2,Q=new Y8.Vector4,N={texture:null,crop:Q,drawn:!1,ceiling:1},B=new Map,U=null,G="",D=!1,Y=!1,V=[0,0,0,0],W=[],A=new Y8.Vector3;function F(T,I){let _=1/0,S=1/0,j=-1/0,w=-1/0;for(let z of W)for(let t=0;t<8;t++){A.set(t&1?z.max.x:z.min.x,t&2?z.max.y:z.min.y,t&4?z.max.z:z.min.z).applyMatrix4(M);let u=(A.x+1)/2*T,X1=(A.y+1)/2*I;_=Math.min(_,u),S=Math.min(S,X1),j=Math.max(j,u),w=Math.max(w,X1)}return _=Math.max(V[0],Math.floor(_)-2),S=Math.max(V[1],Math.floor(S)-2),j=Math.min(V[2],Math.ceil(j)+2),w=Math.min(V[3],Math.ceil(w)+2),j>_&&w>S?[_,S,j-_,w-S]:null}function q(T){K.copy(M).multiply(T.matrixWorld).multiply(T.projectionMatrixInverse);let I=K.elements;Q.set(I[0],I[5],(1+I[12]-I[0])/2,(1+I[13]-I[5])/2)}return{get damageDraw(){return Boolean(N.damageDraw)},invalidate(){D=!1,W.length=0},damage(T){if(!D)return;for(let I of T)W.push(I.clone())},get scissored(){return V[2]-V[0]<(U?.width||0)||V[3]-V[1]<(U?.height||0)},release(){for(let T of B.values())T.dispose();B.clear(),U=null,G="",N.texture=null,D=!1},capture(T,I,_=1,S=4,j=0){if(T.updateMatrixWorld(),$.getDrawingBufferSize(E),_<1)E.set(Math.max(1,Math.round(E.x*_)),Math.max(1,Math.round(E.y*_)));S=Math.min(S,$.capabilities.maxSamples);let w=_+"/"+S;if(w!==G)G=w,D=!1,U=B.get(G)||null;N.drawn=!1;let z=0.87,t=Math.ceil(E.y*(1/z-1)/2),u=j?Math.ceil(E.y*0.75):0,X1=(T.top-T.bottom)/T.zoom/E.y,K1=j?Math.min(t+u,Math.max(t,Math.ceil(j/X1))):0,h=E.x+2*Math.ceil(E.x*(1/z-1)/2),i=E.y+2*t+u;if(!U){U=new Y8.WebGLRenderTarget(h,i,{minFilter:Y8.LinearFilter,magFilter:Y8.LinearFilter,generateMipmaps:!1,samples:S}),B.set(G,U);for(let[U1,V1]of B)if(B.size>2&&V1!==U)V1.dispose(),B.delete(U1)}else if(U.width!==h||U.height!==i)U.setSize(h,i),D=!1;if(D)q(T);if(D)Q.z=Math.round(Q.z*h)/h,Q.w=Math.round(Q.w*i)/i;let s=Q.z*h,O=Q.w*i,Y1=s+Q.x*h,B1=Math.min(i,O+Q.y*i+K1),N1=16,G1=!D||J.quaternion.angleTo(T.quaternion)>0.000001||Math.abs(Q.x*h/E.x-1)>0.00001||Math.abs(Q.y*i/E.y-1)>0.00001;if(G1||s<V[0]+(j&&V[0]>0?N1:0)-0.001||O<V[1]-0.001||Y1>V[2]-(j&&V[2]<h?N1:0)+0.001||B1>V[3]+0.001||O+Q.y*i>V[3]+0.001){J.copy(T),J.left*=h/E.x,J.right*=h/E.x;let U1=T.top+T.bottom+u*(T.top-T.bottom)/E.y/T.zoom,V1=(T.top-T.bottom)*(E.y+2*t+u)/E.y/2;J.top=U1/2+V1,J.bottom=U1/2-V1,J.updateProjectionMatrix(),J.updateMatrixWorld(),M.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let v1=(h-E.x)/2,k1=Y&&G1,q1=j?Math.min(i,2*t+E.y+K1):i;if(k1)V.splice(0,4,Math.max(0,v1-(j?N1:0)),t,Math.min(h,v1+E.x+(j?N1:0)),j?q1:t+E.y);else V.splice(0,4,0,0,h,q1);let Z2=$.getRenderTarget();U.scissor.set(V[0],V[1],V[2]-V[0],V[3]-V[1]),U.scissorTest=k1,$.setRenderTarget(U);try{I(J)}finally{U.scissorTest=!1,U.scissor.set(0,0,h,i),$.setRenderTarget(Z2)}D=!0,N.drawn=!0,W.length=0,q(T),Y=!0}else if(W.length){let U1=F(h,i);if(W.length=0,U1){let V1=$.getRenderTarget();U.scissor.set(...U1),U.scissorTest=!0,$.setRenderTarget(U),N.damageDraw=!0;try{I(J)}finally{N.damageDraw=!1,U.scissorTest=!1,U.scissor.set(0,0,h,i),$.setRenderTarget(V1)}N.drawn=!0}Y=!1}else Y=!1;return N.texture=U.texture,N.ceiling=V[3]/i,N}}}import*as m2 from"three";import*as c0 from"three";var m0={"art/3d/campus-first.bin.gz":{revision:"fef7eb6003a85723",scale:0.06,sha:"cb7c6726fcf81b6b",source:"art/3d/catalog.json",triangles:29177},"art/3d/geography-first.webp":{revision:"196b61d0c6010a53",sha:"5616a4f74312468a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"728b6ab0cd5db4f4",sha:"aa4312e76a170ebc",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"333e2278e7405dc2",sha:"0cb1b29662bbbfe5",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"efbaf5ba8fd248d2",sha:"f39c41cf124ed50b",source:"art/tsinghua/terrain.dat"}};function X8($,J){let K=globalThis.campusEarly,M=K?.get($);if(M)return K.delete($),M;return fetch($,J)}function s3($){let J=m0[$]?.revision;return J?$+"?v="+J:$}function V3($){let J=s3($);return globalThis.campusEarly?.has(J)?J:null}function R3(){let $;return{promise:new Promise((K)=>{$=K}),open:$}}var d0=R3(),l0=R3(),o0=R3(),q3=d0.promise,f8=l0.promise,P6=o0.promise;function n0(){l0.open()}var $3=f8.then(()=>r8()),i0=R3(),W3=i0.promise.then(()=>r8());function s0(){i0.open()}function r0(){d0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function a0(){o0.open()}var r8=()=>P6.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function O6($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let K=URL.createObjectURL($);try{let M=new Image;return M.src=K,await M.decode(),M}finally{URL.revokeObjectURL(K)}}async function e2($,{priority:J,cache:K,flipY:M=!1}={}){let E={...J&&{priority:J},...K&&{cache:K}},Q=await(J||K?fetch($,E):X8($));if(!Q.ok)throw Error($+" "+Q.status);let N=await O6(await Q.blob(),M),B=new c0.Texture(N);return B.flipY=M&&!(globalThis.ImageBitmap&&N instanceof ImageBitmap),B.needsUpdate=!0,B}import*as W8 from"three";function T3($,J,K,M){let E=K.reduce((A,F)=>A+F.position.length/3,0),Q=Object.fromEntries(Object.entries(M).map(([A,F])=>[A,new Float32Array(E*F)])),N=Object.fromEntries(Object.entries(Q).map(([A,F])=>[A,new W8.BufferAttribute(F,M[A])])),B=()=>{let A=new W8.BufferGeometry;for(let[F,q]of Object.entries(N))A.setAttribute(F,q);return A},U=[],G=Q.position,D=new W8.Vector3,Y=0;for(let A of K){let F=A.position.length/3;for(let[_,S]of Object.entries(Q))S.set(A[_],Y*M[_]);let q=B();q.setDrawRange(Y,F);let T=q.boundingBox=new W8.Box3;for(let _=Y;_<Y+F;_++)T.expandByPoint(D.fromArray(G,_*3));q.boundingSphere=T.getBoundingSphere(new W8.Sphere);let I=new W8.Mesh(q,J);$.add(I),U.push(I),Y+=F}let V=B();V.boundingBox=U.reduce((A,F)=>A.union(F.geometry.boundingBox),new W8.Box3),V.boundingSphere=V.boundingBox.getBoundingSphere(new W8.Sphere);let W=new W8.Mesh(V,J);return W.visible=!1,$.add(W),{setWide(A){if(W.visible===A)return;W.visible=A;for(let F of U)F.visible=!A}}}var r3=null;function t0($){r3=$}function m8($,J){if(!r3){J();return}let K=!1,M=()=>{if(!K)K=!0,J()};r3($).then(M,M)}var c8=-1,S3=-0.5,e0=2.5;var $5="art/tsinghua/";async function P3($){return f2($5+$+".json",{options:{cache:"no-cache"},fetcher:X8})}async function J5(){await f8;let[$,J,K]=await Promise.all([f2($5+"street-mesh.bin.gz",{read:"blob"}),P3("field-lines"),P3("oneway")]),M=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(M.length%7)throw Error("Incomplete regional pavement mesh");return{packed:M,lines:J,directions:K}}function Z5($,J,K,M){let E=new m2.Group,Q=new Map,N=null,B=!1,U=()=>new m2.BufferGeometry().setAttribute("position",new m2.Float32BufferAttribute([],3)),G=new m2.Mesh(U(),new m2.MeshBasicMaterial({color:14737102,side:m2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1})),D=new m2.Mesh(U(),new m2.MeshBasicMaterial({color:16772013,side:m2.DoubleSide}));D.visible=!1,E.add(D),$.add(E,G),Promise.all([K,r8()]).then(([V])=>Y(V)).catch((V)=>console.error("Regional streets",V));function Y({packed:V,lines:W,directions:A}){let F=new m2.ShaderMaterial({uniforms:J.thematic,side:m2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${t2}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let I=0;I<V.length;I+=7){let _=V[I+6],S=Math.floor(V[I]/24000)+","+Math.floor(V[I+1]/24000);if(!Q.has(S))Q.set(S,{pos:[],kind:[]});let j=Q.get(S);for(let w=0;w<3;w++){let z=V[I+w*2]/100,t=V[I+w*2+1]/100,u=_===1?0.19:_===2?0.11:_===3?0.13:0.23+(_-4)*0.035;j.pos.push(z,J.height(z,t)+u,t),j.kind.push(_)}}if(Q.size)N=T3(E,F,[...Q.values()].map((I)=>({position:I.pos,roadType:I.kind})),{position:3,roadType:1}),N.setWide(B),E.traverse((I)=>{if(I.isMesh)I.renderOrder=S3});let q=[];for(let I of W)for(let _=1;_<I.length;_++){let X1=function(K1,h){let i=S[0]+(j[0]-S[0])*K1+z*h,s=S[1]+(j[1]-S[1])*K1+t*h;return[i,J.height(i,s)+0.06,s]},S=I[_-1],j=I[_],w=Math.hypot(j[0]-S[0],j[1]-S[1]);if(w<0.01)continue;let z=(j[1]-S[1])*0.09/w,t=(S[0]-j[0])*0.09/w,u=Math.ceil(w/3);for(let K1=0;K1<u;K1++){let h=K1/u,i=(K1+1)/u;for(let s of[X1(h,-1),X1(i,-1),X1(i,1),X1(h,-1),X1(i,1),X1(h,1)])q.push(...s)}}G.geometry.dispose(),G.geometry=new m2.BufferGeometry,G.geometry.setAttribute("position",new m2.Float32BufferAttribute(q,3));let T=[];for(let[I,_,S,j]of A)for(let[w,z]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let t=I+w*S-z*j,u=_+w*j+z*S;T.push(t,J.height(t,u)+0.53,u)}D.geometry.dispose(),D.geometry=new m2.BufferGeometry,D.geometry.setAttribute("position",new m2.Float32BufferAttribute(T,3)),M()}return{roads:E,sports:G,guide:D,setWide(V){B=V,N?.setWide(V)}}}import*as z1 from"three";function F6($,J,K,M,E){let Q=document.createElement("canvas");Q.width=Q.height=$*2;let N=Q.getContext("2d");if(!N)return"none";N.scale(2,2),N.lineCap="round";let B=K==="rain"||K==="mixed"||K==="hail",U=B?J?14800:10500:J?22500:16500,G=Math.round($*$*M/U),D=Math.ceil(Math.sqrt(G)),Y=Math.ceil(G/D);for(let V=0;V<G;V++){let W=(V%D+0.09+Math.random()*0.82)*$/D,A=(Math.floor(V/D)+0.12+Math.random()*0.7)*$/Y,F=0.65+Math.random()*0.35;if(N.globalAlpha=F,N.beginPath(),K==="rain"||B&&V%3!==0){let q=(J?10:6)*F;N.moveTo(W,A),N.lineTo(W+q*0.16,A+q),N.lineWidth=J?1.1:0.9,N.strokeStyle=J?"#eaf3f986":E?"#bdd6e85c":"#cbdce672",N.stroke()}else N.arc(W,A,(K==="grains"||K==="hail"?1.1:J?1.9:1.25)*F,0,2*Math.PI),N.fillStyle=J?"#fffef0ec":"#dfecf5bb",N.fill()}return"url("+Q.toDataURL()+")"}function X5($,J){let K=$.querySelector(".sky-wash"),M=matchMedia("(prefers-reduced-motion: reduce)"),E=new Map,Q="clear",N=!1,B=!1,U=!0;function G(){let{particles:D,rain:Y,snow:V}=J3[Q],W=U&&!N&&!document.hidden&&!M.matches&&D&&$.isConnected;if(W){let A=Q+(B?"-night":"");if(J.dataset.tile!==A){if(!E.has(A))E.set(A,[331,463].map((T,I)=>F6(T,I===1,D,(D==="rain"?0.75:0.45)+3.6*Math.max(Y*Y,V*V),B)));let[F,q]=E.get(A);J.style.setProperty("--far-particles",F),J.style.setProperty("--near-particles",q),J.dataset.tile=A,J.dataset.weather=["rain","hail"].includes(D)?"rain":"snow",J.dataset.heavy=String(V>0.8)}}J.hidden=!W}return document.addEventListener("visibilitychange",G),M.addEventListener("change",G),{update(D,Y,V,W){Q=D,B=Y<0.35,U=W,K.hidden=!W;let A=J3[D],F=A.cloud>0.3||A.haze>0.7||A.snow>0.15||A.rain>0.25,q=(S,j,w)=>{return S=Math.min(1,Math.max(0,(S-j)/(w-j))),S*S*(3-2*S)},T=1-q(V,4,16),I=1-q(V,-4,0.5),_=1-q(V,-9,-4);K.dataset.tone=F&&!B?A.snow>0.15?"snow":A.haze>0.7?"fog":A.rain>0.25?"rain":"cloud":"sky";for(let[S,j]of[["--golden",T],["--blue",I],["--night",F?1:_]])K.style.setProperty(S,j.toFixed(3));G()},suspend(){N=!0,G()},resume(){N=!1,G()}}}var E2=z1.MathUtils.smoothstep,C6={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},R6=new z1.Vector3;function K5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function Y5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var X3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function q6($){let J=i3($),{alt:K}=$,M=1+0.6*(1-E2(K,2,12))*(1-E2(-K,1.5,7));if(M>1){for(let V of["sky","ground"])J[V]=J[V].map((W)=>W*M);J.beam=J.beam.map((V)=>V*(1+(M-1)*0.5))}let E=E2(K,3,14);if(E<=0)return Q5(J,$);let Q=i3({...$,alt:Math.max(K,55),daylight:1}),N=X3(J.beam),B=X3(Q.beam);if(N>0.0001&&B>0.0001)J.beam=J.beam.map((V,W)=>V+(Q.beam[W]*N/B-V)*0.85*E);let U=(V)=>X3(V.beam)*Math.max(0,Math.sin(K*Math.PI/180))+X3(V.sky),G=Math.max(0,Math.sin(55*Math.PI/180)),D=X3(Q.beam)*G+X3(Q.sky),Y=1+(Math.min(1.25,Math.max(1,Math.sqrt(D/Math.max(0.05,U(J)))))-1)*E;for(let V of["beam","sky","ground"])J[V]=J[V].map((W)=>W*Y);return Q5(J,$)}var M3=($,J,K)=>$.map((M,E)=>M+(J[E]-M)*K);function Q5($,{alt:J,cloud:K,rain:M,snow:E,haze:Q}){let N=Math.max(0,1-K*1.6)*Math.max(0,1-M*2)*Math.max(0,1-E*2)*(1-0.5*Q),B=E2(J,-8,-3.5)*(1-E2(J,9,22))*N;if(B<=0)return $;let U=Math.min(1,Math.max(0,(J-0.5)/14)),G=[1,0.56+0.35*U,0.27+0.5*U**1.3],D=X3(G),Y=(1+0.32*E2(J,0,8))*E2(J,-1,3)*(1-K*0.94),V=G.map((F)=>F/D*Y),W=M3(M3([0.32,0.42,0.64],[0.44,0.46,0.55],E2(J,-2.5,0.5)),[0.36,0.41,0.52],E2(J,1,6)),A=W.map((F,q)=>F*[0.66,0.63,0.55][q]+V[q]*0.2*[1,0.93,0.8][q]);return{beam:M3($.beam,V,B),sky:M3($.sky,W,B),ground:M3($.ground,A,B)}}function T6({alt:$,cloud:J,rain:K,snow:M,haze:E}){let Q=Math.max(0,1-J*1.6)*Math.max(0,1-K*2)*Math.max(0,1-M*2),N=E2($,-3.5,0.5)*(1-E2($,7,18))*Q*(1+0.6*E);return M3([1,0.55,0.3],[1,0.78,0.52],E2($,-2,10)).map((B)=>B*N*(0.1+0.06*(1-E2($,2,9))))}function H5($,J,K,M,E,Q,N,B,U){let G=X5(B("view"),B("precipitation")),D=O3(),Y=D.date,V=D.minutes,W="clear",A=!0,F=!0,q=!0,T=null,I,_=null,S=0,j=!0,w=0,z=null,t=!1,u="campus-weather-beijing-v2";try{let J1=JSON.parse(localStorage.getItem(u));if(J1)z=t3(J1)}catch{}let X1=39.992,K1=116.304,h="",i,s,O="",Y1=-1,B1=new z1.Color,N1=new z1.Color(2898514),G1=new z1.Color(15197654),U1=new z1.Color(11197178),V1=new z1.Color(14411241),v1=new z1.Color(13547952),k1=new z1.Color(14861988),q1=new z1.Color(4874902),Z2=new z1.Color,J2=()=>Math.min(P2().shadowSize,J.capabilities.maxTextureSize),Y2=J2(),T1=new z1.WebGLRenderTarget(Y2,Y2,{minFilter:z1.NearestFilter,magFilter:z1.NearestFilter,generateMipmaps:!1}),L1=new z1.OrthographicCamera;L1.layers.set(2);let k=new z1.MeshDepthMaterial({depthPacking:z1.RGBADepthPacking,side:z1.DoubleSide}),W1=b0(J,P1,k);$8(()=>{q=!0,Q()});let C1=new z1.Color(16777215),w1=new z1.Vector3(760,0,-900),p1=new z1.DataTexture(new Uint8Array([255,255,255,255]),1,1);p1.needsUpdate=!0;let m1=B("view").querySelector(".sky-wash"),e,S1=[],b1=[],f1=0,K2=1,r=!1,$1="",P,x=new z1.Vector3;for(let J1 of[M.bounds[0],M.bounds[2]])for(let M1 of[M.bounds[1],M.bounds[3]])for(let e1 of[-20,150])S1.push(new z1.Vector3(J1,e1,M1));P1.envShadow.value=T1.texture,P1.envMapSize.value=Y2,P1.envShadowNear.value=p1;let b=new z1.OrthographicCamera;b.layers.set(2);let f=()=>P2().shadowSize>=2048?Math.min(P2().shadowSize,J.capabilities.maxTextureSize):0,l=null,X="",H=0,C=!1,d=[],y=200,g=new z1.Matrix4,o=0,p=0,D1=250,Q1=[],H1=!1,Z1=!1,c1=!1,r1=0,n1="",A2=new z1.Scene,O1=new z1.OrthographicCamera(-1,1,1,-1,0,1),_1=new z1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});A2.add(new z1.Mesh(new z1.PlaneGeometry(2,2),_1)),A2.children[0].frustumCulled=!1;function M2(J1,M1){if(!H1){for(let t1=Q1.length-1;t1>=0;t1--)if(Q1[t1].into===J1)Q1[t1].staging.dispose(),Q1.splice(t1,1);M1(J1);return}let e1=Q1.find((t1)=>t1.into===J1);if(!e1)e1={into:J1,staging:new z1.WebGLRenderTarget(J1.width,J1.height,{minFilter:z1.NearestFilter,magFilter:z1.NearestFilter,generateMipmaps:!1})},Q1.push(e1);e1.elapsed=0,e1.last=void 0,M1(e1.staging)}function y2(){if(!Q1.length)return;let J1=performance.now(),M1=J.getRenderTarget(),e1=J.autoClear;J.autoClear=!1;for(let t1=Q1.length-1;t1>=0;t1--){let a1=Q1[t1];a1.elapsed=(a1.elapsed||0)+(a1.last===void 0?0:Math.min(50,Math.max(0,J1-a1.last))),a1.last=J1;let W2=Math.min(1,a1.elapsed/D1);if(_1.uniforms.source.value=a1.staging.texture,_1.uniforms.level.value=W2,J.setRenderTarget(a1.into),J.render(A2,O1),W2>=1)a1.staging.dispose(),Q1.splice(t1,1)}if(J.setRenderTarget(M1),J.autoClear=e1,Q1.length&&!r1)r1=requestAnimationFrame(()=>{r1=0,Q()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:Q1.length,near:X,region:$1,texel:P1.envShadowTexel.value,fade:P1.envNearInfo.value.w});let x2=new z1.Vector3,F2=new z1.Vector3,M8=new z1.Vector3,Q2=new z1.Vector3;$8(()=>{let J1=f();if(l&&l.width!==J1)l.dispose(),l=null,X="",P1.envNearInfo.value.z=0,P1.envShadowNear.value=p1,Q();let M1=J2();if(M1===T1.width)return;T1.setSize(M1,M1),P1.envMapSize.value=M1,q=!0,Q()});let w2=null;function j2(){w2??=f8.then(()=>e2("art/environment/lamps.webp")).then((J1)=>{J1.format=z1.RedFormat,P1.envLampMap.value=J1,Q()},(J1)=>{w2=null,console.warn("Lamp map",J1)})}let[l2,v2,z2,B8]=M.bounds;P1.envLampBounds.value.set(l2,v2,z2-l2,B8-v2);let X2=new z1.BufferGeometry;X2.setAttribute("position",new z1.Float32BufferAttribute(M.lamps.flatMap(([J1,M1])=>[J1,E(J1,M1)+5.2,M1]),3));let h2=new z1.Points(X2,new z1.ShaderMaterial({uniforms:P1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.5+projectionMatrix[1][1]*220.,2.5,9.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.72,.44),vec3(1.,.94,.79),core),envDark*(1.-.72*smoothstep(350.,1800.,envSpan))*(.70*core+.26*glow));}"}));$.add(h2);function c2(){s=a3(Y,V,X1,K1);let J1=Y+" "+X1.toFixed(3)+" "+K1.toFixed(3);if(J1!==h)h=J1,i=B5(Y,X1,K1),B("env-transit").textContent="太阳正午 "+Z3(i[2])+"　高度 "+a3(Y,i[2],X1,K1).apparent.toFixed(1)+"°";let M1=s.apparent,e1=E2(M1,-8,5),t1=1-E2(M1,1,29),a1=J3[W],W2=_??a1.cloud,G2=a1.rain,C2=a1.snow,u2=a1.haze;if(T){let l1=E2(performance.now()-T.start,0,6000);if(W2=z1.MathUtils.lerp(T.from.x,W2,l1),G2=z1.MathUtils.lerp(T.from.y,G2,l1),C2=z1.MathUtils.lerp(T.from.z,C2,l1),u2=z1.MathUtils.lerp(T.from.w,u2,l1),clearTimeout(I),l1<1&&U()&&!document.hidden)I=setTimeout(c2,450);else T=null}if(j&&Number.isFinite(z?.bearing)&&Number.isFinite(z.wind)){let l1=z.bearing*Math.PI/180;P1.envWind.value.set(-Math.sin(l1),Math.cos(l1),z.wind)}else P1.envWind.value.set(0.86,0.51,2.5);let N8=E2(M1,4,35),L=(Date.parse(Y+"T12:00Z")-Date.parse(Y.slice(0,4)+"-01-01T12:00Z"))/86400000+1,v=L>=355||L<=46;P1.envIce.value=Number(v||!j&&W==="heavySnow");let m=q6({alt:M1,cloud:W2,rain:G2,snow:C2,haze:u2,day:L,twilight:e1,daylight:N8});P1.envSun.value.fromArray(s.direction),P1.envBeam.value.fromArray(m.beam),P1.envSky.value.fromArray(m.sky),P1.envGround.value.fromArray(m.ground),P1.envGlow.value.fromArray(T6({alt:M1,cloud:W2,rain:G2,snow:C2,haze:u2}));let n=E2(M1,-6,-1.5)*(1-E2(M1,2,9))*(1-W2*0.82)*(1-u2*0.6);if(P1.envSky.value.x+=0.045*n,P1.envSky.value.y+=0.012*n,P1.envDark.value=1-E2(M1,-6,-0.5),P1.envDark.value>0.01)j2();let R1=1-E2(M1,-9,-2);if(R1>0)for(let[l1,U8]of[["envSky",[0.6,0.62,0.66]],["envGround",[0.58,0.58,0.6]]])P1[l1].value.set(...P1[l1].value.toArray().map((D8,_2)=>D8*(1-(1-U8[_2])*R1)));G.update(W,e1,M1,F),B("view").parentElement.classList.toggle("night-ui",F&&M1<-1.5),P1.envWeather.value.set(W2,G2,C2,u2);let F1=(Date.parse(Y+"T12:00Z")-Date.parse(Y.slice(0,4)+"-01-01T12:00Z"))/86400000+1,g1=E2(F1,68,114)*(1-E2(F1,285,325)),B2=E2(F1,64,90)*(1-E2(F1,99,135)),h1=E2(F1,245,295)*(1-E2(F1,306,331));P1.envPhenology.value.set(g1,B2,h1,1-g1),K.season(g1,F1),B1.copy(N1).lerp(U1,e1).lerp(v1,n*0.53).lerp(V1,W2*0.8*e1);let i1=Math.max(0,1-W2*1.6)*Math.max(0,1-G2*2)*Math.max(0,1-C2*2)*(1-0.5*u2);if(i1>0)Z2.copy(N1).lerp(q1,E2(M1,-9,-4)).lerp(k1,E2(M1,-4,0.5)).lerp(U1,E2(M1,8,22)).lerp(V1,W2*0.8*e1),B1.lerp(Z2,i1);$.background=F?B1:G1,P1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),h2.visible=F&&P1.envDark.value>0.04,B("env-date-value").textContent=Y,B("env-time-value").textContent=Z3(V),B("env-date").value=Y,B("env-time").value=Z3(V),B("env-slider").value=V,B("env-weather").value=j?"auto":W;for(let l1 of document.querySelectorAll("#env-weather-chips button"))l1.setAttribute("aria-pressed",String(l1.dataset.value===(j?"auto":W)));B("env-slider").style.setProperty("--progress",V/1439*100+"%"),B("env-live").setAttribute("aria-pressed",String(A)),B("env-sun").textContent="太阳高度 "+s.apparent.toFixed(1)+"°　方位 "+s.azimuth.toFixed(1)+"°",B("env-events").textContent="日出 "+Z3(i[0])+"　日落 "+Z3(i[1]),B("env-shadow-length").textContent=M1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(M1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let I2=F?Math.min(1,0.6+0.4*e1):1;if(Y1!==I2)Y1=I2,$.traverse((l1)=>{if(l1.material?.isMeshBasicMaterial)l1.material.userData.dayColor??=l1.material.color.clone(),l1.material.color.copy(l1.material.userData.dayColor).multiplyScalar(I2**2)});let H2=[Y,V,Math.round(K1*10),Math.round(X1*10),g1,F].join("/");q=q||H2!==O,O=H2,Q()}function k8(J1=!1){let M1=F&&s.apparent>0;if(J1){if(q||C||Z1||Q1.length||M1&&K.version!==H)Q();return}P1.envShadowOn.value=M1?1:0;let e1=F&&P2().ambientOcclusion&&b1.length>0&&f1<=1280;P1.envAO.value=e1&&r?K2:0,H1=!1;let t1=!c1||performance.now()-o>y&&!q;if(M1&&K.version!==H)if(H=K.version,H1=t1,P1.envNearInfo.value.z>0)X="";else C=!0;if(Z1&&!q)Z1=!1,H1=t1,q=C=!0;else if(q)Z1=!1;if((q||C)&&(M1||e1)){let a1=q;if(q=!1,C=!1,e1&&a1){let W2=H1&&r;W1.render($,b1,1024,W2?M2:void 0),r=!0,P1.envAO.value=K2}if(M1)$2(),X=""}if(M1)p2();else P1.envNearInfo.value.z=0;H1=!1,y2()}function w8(J1,M1){let{background:e1,overrideMaterial:t1}=$,a1=J.getRenderTarget();$.background=C1,$.overrideMaterial=k;let W2=K.group;if(W2)W2.visible=!1;if(J.setRenderTarget(J1),J.render($,M1),W2)W2.visible=!0;$.overrideMaterial=t1;let G2=P1.envShadow.value,C2=P1.envShadowNear.value;P1.envShadow.value=p1,P1.envShadowNear.value=p1,K.renderShadow?.(J,$,M1),P1.envShadow.value=G2,P1.envShadowNear.value=C2,J.setRenderTarget(a1),$.background=e1}function p2(){let J1=f(),M1=1/0,e1=-1/0,t1=1/0,a1=-1/0;for(let v of d)x2.copy(v).applyMatrix4(L1.matrixWorldInverse),M1=Math.min(M1,x2.x),e1=Math.max(e1,x2.x),t1=Math.min(t1,x2.y),a1=Math.max(a1,x2.y);let W2=d.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(e1-M1,a1-t1)))):1/0,G2=J1>0?W2/J1/P1.envShadowTexel.value:1;if(G2>=0.75){P1.envNearInfo.value.z=0;return}P1.envNearInfo.value.w=E2(Math.log(0.75/G2),0,Math.log(1.875));let C2=W2/8,u2=Math.round((M1+e1)/2/C2)*C2,N8=Math.round((t1+a1)/2/C2)*C2,L=W2+"/"+u2+"/"+N8;if(L!==X||!l){let v=L===n1&&l;if(!l)l=new z1.WebGLRenderTarget(J1,J1,{minFilter:z1.NearestFilter,magFilter:z1.NearestFilter,generateMipmaps:!1});X=n1=L,b.position.copy(L1.position),b.quaternion.copy(L1.quaternion),b.updateMatrixWorld(),Object.assign(b,{left:u2-W2/2,right:u2+W2/2,bottom:N8-W2/2,top:N8+W2/2,near:L1.near,far:L1.far}),b.updateProjectionMatrix(),P1.envNearMatrix.value.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),P1.envShadowNear.value=p1,P1.envNearInfo.value.z=0;let m=H1;H1=H1&&Boolean(v),M2(l,(n)=>w8(n,b)),H1=m,P1.envShadowNear.value=l.texture,P1.envNearInfo.value.x=J1}P1.envNearInfo.value.z=1}function $2(){x.copy(P1.envSun.value),L1.position.copy(w1).addScaledVector(P1.envSun.value,6200),L1.lookAt(w1),L1.updateMatrixWorld();let J1=new z1.Box3().setFromPoints((b1.length?b1:S1).map((a1)=>a1.clone().applyMatrix4(L1.matrixWorldInverse))),M1=Math.max(J1.max.x-J1.min.x,J1.max.y-J1.min.y,1)*1.01/T1.width+4/T1.width,e1=Math.floor((J1.min.x-2)/M1)*M1,t1=Math.floor((J1.min.y-2)/M1)*M1;Object.assign(L1,{left:e1,right:e1+M1*T1.width,bottom:t1,top:t1+M1*T1.height,near:Math.max(0.1,-J1.max.z-5),far:-J1.min.z+5}),L1.updateProjectionMatrix(),P1.envShadowMatrix.value.multiplyMatrices(L1.projectionMatrix,L1.matrixWorldInverse),P1.envShadowTexel.value=(L1.right-L1.left)/T1.width,M2(T1,(a1)=>w8(a1,L1))}function G8(){clearTimeout(I),T=null,S++,t=!1,_=null,B("env-report").replaceChildren(),B("weather-details").hidden=!0}function d2(){A=!1,c2(),N()}B("env-date").onchange=(J1)=>{if(K5(J1.target.value))Y=J1.target.value;d2()},B("env-time").onchange=(J1)=>{let M1=Y5(J1.target.value);if(M1!==null)V=M1;d2()},B("env-slider").oninput=(J1)=>{V=Number(J1.target.value),d2()},B("env-weather").onchange=(J1)=>{if(G8(),j=J1.target.value==="auto",j)w=0,_8();else W=J1.target.value;c2(),N()},B("env-presets").onchange=(J1)=>{if(J1.target.value)Y=Y.slice(0,4)+"-"+C6[J1.target.value],J1.target.value="",d2()},B("env-live").onclick=()=>{if(A=!A,A)({date:Y,minutes:V}=O3());c2(),N()},B("env-noon").onclick=()=>{V=i[2],d2()},B("env-night").onclick=()=>{V=1260,d2()};function R8(J1=""){let M1=B("env-report");if(!z){M1.textContent=J1;return}W=z.key,_=z.cloud,B("weather-readings").replaceChildren(...z.measurements.flatMap(([a1,W2,G2])=>{let C2=document.createElement("dt"),u2=document.createElement("dd");return C2.textContent=a1,u2.textContent=W2+G2,[C2,u2]})),B("weather-details").hidden=!1;let t1=document.createElement("a");t1.href="https://open-meteo.com/en/docs",t1.target="_blank",t1.rel="noreferrer",t1.textContent="Open-Meteo",M1.replaceChildren(t1," · 校园网格 "+z.time.replace("T"," ")+" · "+z.label+" · "+z.temperature+" °C"+(J1?" · "+J1:""))}async function _8(){if(!j||!U()||document.hidden||t||Date.now()<w)return;t=!0;let J1=++S;R8(z?"更新中":"正在读取校园网格天气…");try{let M1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),e1=await fetch("https://api.open-meteo.com/v1/forecast?"+M1,{signal:AbortSignal.timeout(9000)});if(!e1.ok)throw Error("weather");let{current:t1}=await e1.json();if(J1!==S)return;let a1=t3(t1);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(a1.key!==W||Math.abs(a1.cloud-(_??J3[W].cloud))>0.03))T={from:P1.envWeather.value.clone(),start:performance.now()};z=a1;try{localStorage.setItem(u,JSON.stringify(t1))}catch{}w=Date.now()+900000,R8(),c2()}catch{if(J1!==S)return;w=Date.now()+120000,R8(z?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(J1===S)t=!1}}B("env-grid").onclick=()=>{G8(),j=!0,w=0,_8(),c2(),N()};let H8=B("env-button"),i2=B("env-panel");function E8(J1){z3(i2,H8,J1)}H8.onclick=()=>E8(H8.getAttribute("aria-expanded")!=="true"),H8.addEventListener("keydown",(J1)=>{if(J1.key==="Escape")E8(!1)}),B("view").parentElement.addEventListener("pointerdown",(J1)=>{if(!i2.hidden&&!i2.contains(J1.target)&&!H8.contains(J1.target)&&!(j3()&&J1.target.closest("#orbit-canvas,#pins"))&&!J1.target.closest(".zoom,.orientation"))E8(!1)}),i2.addEventListener("keydown",(J1)=>{if(J1.key==="Escape")E8(!1),H8.focus()});let q8=()=>{if(!U()||document.hidden)return;if(_8(),!A)return;let J1=O3();if(J1.date!==Y||J1.minutes!==V)({date:Y,minutes:V}=J1),c2()};return setInterval(q8,1e4),document.addEventListener("visibilitychange",q8),c2(),{renderShadow:k8,suspend(){G.suspend(),clearTimeout(I),T=null},resume(){G.resume()},invalidate(){q=!0,Y1=-1,c2()},recast(){Z1=!0,Y1=-1,c2()},motion(J1){c1=J1},focus(J1,M1){if(!g.equals(M1.matrixWorld)||M1.zoom!==p)g.copy(M1.matrixWorld),p=M1.zoom,o=performance.now();if(m1.dataset.tone==="sky"&&s.apparent<16&&s.apparent>-9){let n=Math.atan2(M1.position.x-J1.x,M1.position.z-J1.z),R1=Math.cos(n)*P1.envSun.value.x-Math.sin(n)*P1.envSun.value.z,F1=Math.round(50+R1*64);if(F1!==e)e=F1,m1.style.setProperty("--sun-side",F1+"%")}let e1=(M1.right-M1.left)/M1.zoom,t1=(M1.top-M1.bottom)/M1.zoom;if(P1.envSpan.value=t1,d.length=0,M1.matrixWorld.extractBasis(F2,M8,Q2),Q2.negate(),Q2.y<-0.05)for(let n of[M1.left,M1.right])for(let R1 of[M1.top,M1.bottom])for(let F1 of[-4,30]){let g1=x2.copy(M1.position).addScaledVector(F2,n/M1.zoom).addScaledVector(M8,R1/M1.zoom);d.push(g1.clone().addScaledVector(Q2,(J1.y+F1-g1.y)/Q2.y))}let a1=1/Math.max(0.33,(M1.position.y-J1.y)/M1.position.distanceTo(J1)),W2=Math.max(e1,t1*a1)+Math.min(1100,150/Math.max(0.07,P1.envSun.value.y)),G2=[320,640,1280,2560].find((n)=>n>=W2),C2=Math.min(1,Math.max(0,Math.log(W2/400)/Math.log(3.2)));K2=1-C2*C2*(3-2*C2);let u2=G2?Math.round(J1.x/(G2*0.75))*G2*0.75:0,N8=G2?Math.round(J1.z/(G2*0.75))*G2*0.75:0,L=[G2,u2,N8].join("/");if(L!==$1){if($1=L,q=!0,r=!1,b1.length=0,f1=G2||0,G2)for(let n of[-G2,G2])for(let R1 of[-G2,G2])for(let F1 of[-20,150])b1.push(new z1.Vector3(u2+n,F1,N8+R1))}P1.envFocus.value.copy(J1),P1.envEye.value.copy(R6.subVectors(J1,M1.position).normalize());let v=39.992-J1.z/111034.48,m=116.304+J1.x/85403.82;if(Math.max(Math.abs(v-X1),Math.abs(m-K1))>=0.0001)X1=v,K1=m,c2(),clearTimeout(P),P=setTimeout(()=>{if(F&&s.apparent>0&&x.angleTo(P1.envSun.value)>0.0004)q=!0,Q()},180)},physical(J1){F=J1,P1.envPhysical.value=Number(J1),q=!0,c2()},write(J1){if(!A)J1.set("date",Y),J1.set("time",Z3(V));if(!j)J1.set("weather",W);if(!j&&_!==null)J1.set("cloud",_)},restore(J1){let M1=j;G8();let e1=Number(J1.get("cloud"));if(J1.has("cloud")&&Number.isFinite(e1)&&e1>=0&&e1<=1)_=e1;let t1=Y5(J1.get("time")),a1=K5(J1.get("date"))?J1.get("date"):null;if(A=t1===null&&!a1,{date:Y,minutes:V}=O3(),a1)Y=a1;if(t1!==null)V=t1;if(j=!Object.hasOwn(J3,J1.get("weather")),W=j?z?.key||"clear":J1.get("weather"),j){if(_=z?.cloud??null,!M1)w=0;R8(z?"":Date.now()<w?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),_8()}c2()}}}import*as s1 from"three";import*as e3 from"three";var N5=new Map;function k3($){let J=N5.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=e2("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((K)=>{return K.anisotropy=8,K}).catch((K)=>{throw J.retryAt=Date.now()+30000,K}),N5.set($,J);return J.promise}var $0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function V5(){P1.envTier.value=P2().surfaceDetail?G3.indexOf(n2.tier):0}V5();$8(V5);function W5($=P2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var S6=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],j6=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],M5={materialInfo:{value:S6.map(($)=>new e3.Vector4(...$))},materialMean:{value:j6.map(($)=>new e3.Vector4(...$))}},G5=`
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
`;import*as d1 from"three";async function J0($="art/3d/"){let J=(k,W1)=>f2($+k,{read:W1,fetcher:X8}),K=new d1.TextureLoader,M=["geography","sinolc"].map((k)=>V3($+k+"-first.webp")||$+k+".webp"),E=(k)=>F8((W1)=>e2(k,W1?{cache:"reload"}:void 0)),Q=$==="art/tsinghua/",[N,B,U,G,D,Y,V,W]=await Promise.all([J("geography.json","json"),f2(s3($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:X8}),...M.map(E),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((k)=>E($+k)),Q?E($+"ground-extent.png"):null]),A=new d1.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(A.needsUpdate=!0,W)W.format=d1.RedFormat,W.flipY=!1,W.generateMipmaps=!1,W.minFilter=d1.LinearFilter,W.magFilter=d1.LinearFilter,W.needsUpdate=!0;let F=()=>{},q=new Set;function T(k,W1,C1=!1){if(q.has(k))return;q.add(k),K.load($+W1,(w1)=>{if(w1.flipY=!1,w1.generateMipmaps=!1,w1.minFilter=d1.NearestFilter,w1.magFilter=d1.NearestFilter,C1)w1.format=d1.RedFormat;w1.needsUpdate=!0,O[k].value=w1,F()},void 0,()=>q.delete(k))}let I=new Int16Array(B);if(I.length!==N.cols*N.rows)throw Error("Terrain dimensions");for(let k=1;k<N.cols;k++)I[k]+=I[k-1];for(let k=1,W1=N.cols;k<N.rows;k++)for(let C1=0;C1<N.cols;C1++,W1++)I[W1]+=I[W1-N.cols]+(C1?I[W1-1]-I[W1-N.cols-1]:0);let[_,S,j,w]=N.bounds,z=N.step;function t(k,W1){let C1=d1.MathUtils.clamp((k-_)/z,0,N.cols-1.00001),w1=d1.MathUtils.clamp((W1-S)/z,0,N.rows-1.00001),p1=Math.floor(C1),m1=Math.floor(w1),e=m1*N.cols+p1,S1=C1-p1,b1=w1-m1;if(S1+b1<=1)return(I[e]+(I[e+1]-I[e])*S1+(I[e+N.cols]-I[e])*b1)/100;let f1=e+N.cols+1;return(I[f1]+(I[f1-1]-I[f1])*(1-S1)+(I[f1-N.cols]-I[f1])*(1-b1))/100}let u=new Float32Array(I.length*3);for(let k=0;k<N.rows;k++)for(let W1=0;W1<N.cols;W1++){let C1=k*N.cols+W1;u[3*C1]=_+z*W1,u[3*C1+1]=I[C1]/100,u[3*C1+2]=S+z*k}let X1=new d1.BufferAttribute(u,3),K1=new Int16Array(I.length*3);for(let k=0;k<N.rows;k++)for(let W1=0;W1<N.cols;W1++){let C1=k*N.cols+W1,w1=W1>0?C1-1:C1,p1=W1<N.cols-1?C1+1:C1,m1=k>0?C1-N.cols:C1,e=k<N.rows-1?C1+N.cols:C1,S1=(I[w1]-I[p1])/(100*z*(p1-w1||1)),b1=(I[m1]-I[e])/(100*z*((e-m1)/N.cols||1)),f1=Math.hypot(S1,1,b1);K1[3*C1]=Math.round(S1/f1*32767),K1[3*C1+1]=Math.round(32767/f1),K1[3*C1+2]=Math.round(b1/f1*32767)}let h=new d1.BufferAttribute(K1,3,!0);for(let k of[G,D,Y,V])k.format=d1.RedFormat;for(let k of[U,G,D,Y,V])k.flipY=!1,k.generateMipmaps=!1,k.minFilter=d1.NearestFilter,k.magFilter=d1.NearestFilter,k.needsUpdate=!0;if(M.some((k)=>k.includes("-first.webp")))$3.then(()=>Promise.all(["geography","sinolc"].map((k)=>E($+k+".webp")))).then(([k,W1])=>{W1.format=d1.RedFormat;for(let C1 of[k,W1])C1.flipY=!1,C1.generateMipmaps=!1,C1.minFilter=d1.NearestFilter,C1.magFilter=d1.NearestFilter,C1.needsUpdate=!0;O.cover.value.dispose(),O.sino.value.dispose(),O.cover.value=k,O.sino.value=W1,F()},(k)=>console.warn("Full class rasters",$,k));let i=!1,s=!1,O={...P1,lawnField:{value:A},lawnReady:{value:0},sportCover:{value:V},sportGrain:{value:A},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:A},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new d1.Vector3(1,1,1))},sceneClass:{value:Y},sino:{value:G},evidence:{value:D},compareWater:{value:!1},satellite:{value:A},baseline:{value:0},outlines:{value:!0},cover:{value:U},chm:{value:A},bounds:{value:new d1.Vector4(_,S,j-_,w-S)},base:{value:N.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:W||A}},Y1=$==="art/tsinghua/"?{REGIONAL:1}:{},B1=new d1.ShaderMaterial({uniforms:O,defines:Y1,vertexShader:`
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
    }`}),N1=new d1.Group,G1=72,U1=[],V1=new Uint32Array((N.cols-1)*(N.rows-1)*6),v1=0,k1=new d1.BufferAttribute(V1,1);for(let k=0;k<N.rows-1;k+=G1)for(let W1=0;W1<N.cols-1;W1+=G1){let C1=Math.min(W1+G1,N.cols-1),w1=Math.min(k+G1,N.rows-1),p1=v1,m1=1/0,e=-1/0;for(let f1=k;f1<=w1;f1++)for(let K2=W1;K2<=C1;K2++){let r=f1*N.cols+K2;if(m1=Math.min(m1,I[r]),e=Math.max(e,I[r]),f1===w1||K2===C1)continue;V1[v1++]=r,V1[v1++]=r+N.cols,V1[v1++]=r+1,V1[v1++]=r+N.cols,V1[v1++]=r+N.cols+1,V1[v1++]=r+1}let S1=new d1.BufferGeometry;S1.setAttribute("position",X1),S1.setAttribute("normal",h),S1.setIndex(k1),S1.setDrawRange(p1,v1-p1),S1.boundingBox=new d1.Box3(new d1.Vector3(_+W1*z,m1/100,S+k*z),new d1.Vector3(_+C1*z,e/100,S+w1*z)),S1.boundingSphere=S1.boundingBox.getBoundingSphere(new d1.Sphere);let b1=new d1.Mesh(S1,B1);U1.push(b1),N1.add(b1)}let q1=new d1.ShaderMaterial({uniforms:O,defines:{...Y1,SOLID:1},vertexShader:B1.vertexShader,fragmentShader:B1.fragmentShader}),Z2=[];for(let k=0;k<N.rows-1;k+=G1)for(let W1=0;W1<N.cols-1;W1+=G1)Z2.push([W1,k,Math.min(W1+G1,N.cols-1),Math.min(k+G1,N.rows-1)]);f8.then(()=>z6(U.image)).then((k)=>{if(!k)return;let W1=Z2.map(([w1,p1,m1,e])=>{let S1=Math.max(0,Math.floor(w1/(N.cols-1)*k.width)-1),b1=Math.min(k.width-1,Math.ceil(m1/(N.cols-1)*k.width)+1),f1=Math.max(0,Math.floor(p1/(N.rows-1)*k.height)-1),K2=Math.min(k.height-1,Math.ceil(e/(N.rows-1)*k.height)+1);for(let r=f1>>4;r<=K2>>4;r++)for(let $1=S1>>4;$1<=b1>>4;$1++)if(!k.full[r*k.cols+$1])return!1;return!0});if(!W1.some(Boolean))return;let C1=new d1.Mesh(new d1.BufferGeometry,q1);C1.geometry.setAttribute("position",new d1.Float32BufferAttribute(new Float32Array(9),3)),C1.geometry.setAttribute("normal",new d1.Float32BufferAttribute(new Float32Array(9),3)),C1.frustumCulled=!1,m8(C1,()=>{C1.geometry.dispose(),U1.forEach((w1,p1)=>{if(W1[p1])w1.material=q1}),F()})}).catch((k)=>console.warn("Ground coverage",k));let J2=new d1.BufferGeometry;J2.setAttribute("position",X1),J2.setAttribute("normal",h),J2.setIndex(k1),J2.boundingBox=U1.reduce((k,W1)=>k.union(W1.geometry.boundingBox),new d1.Box3),J2.boundingSphere=J2.boundingBox.getBoundingSphere(new d1.Sphere);let Y2=new d1.Mesh(J2,B1);Y2.visible=!1,N1.add(Y2);let T1=new Map;function L1(k){if(T1.has(k))return T1.get(k);let W1=Math.ceil((N.cols-1)/k),C1=Math.ceil((N.rows-1)/k),w1=new Uint32Array(W1*C1*6),p1=0;for(let e=0;e<N.rows-1;e+=k)for(let S1=0;S1<N.cols-1;S1+=k){let b1=Math.min(S1+k,N.cols-1),f1=Math.min(e+k,N.rows-1),K2=e*N.cols+S1,r=e*N.cols+b1,$1=f1*N.cols+S1,P=f1*N.cols+b1;w1[p1++]=K2,w1[p1++]=$1,w1[p1++]=r,w1[p1++]=$1,w1[p1++]=P,w1[p1++]=r}let m1=new d1.BufferAttribute(w1.subarray(0,p1),1);return T1.set(k,m1),m1}return{mesh:N1,height:t,info:N,thematic:O,merge(k,W1=1){let C1=W1===!0?2:W1||1,w1=C1>1?L1(C1):k1;if(J2.index!==w1)J2.setIndex(w1);if(Y2.visible===k)return;Y2.visible=k;for(let p1 of U1)p1.visible=!k},detail(k,W1,C1){if(k<0.6&&!s)s=!0,F8(()=>e2($+"lawn-field.webp",{priority:"low"})).then((w1)=>{w1.format=d1.RedFormat,w1.generateMipmaps=!1,w1.minFilter=d1.LinearFilter,w1.magFilter=d1.LinearFilter,w1.needsUpdate=!0,O.lawnField.value=w1,O.lawnReady.value=1,F()}).catch(()=>{s=!1});if(k>=0.16||O.sportReady.value||i)return;if(!N.sportsBounds?.some(([w1,p1,m1,e])=>W1.x+C1>=w1&&W1.x-C1<=m1&&W1.z+C1>=p1&&W1.z-C1<=e))return;i=!0,k3("athletics-grain").then((w1)=>{O.sportGrain.value=w1,O.sportReady.value=1,F()}).catch(()=>{}).finally(()=>{i=!1})},onChange(k){F=k},set(k,W1){if(k==="baseline"&&W1===1)T("satellite","sentinel-rgb.webp");if(k==="canopyHeights"&&W1)T("chm","canopy.png",!0);if((k==="contours"||k==="districtView")&&W1)T("districtTex","districts.png");O[k].value=W1}}}async function z6($){let J=$?.width,K=$?.height;if(!J||!K||typeof OffscreenCanvas!=="function")return null;let M=Math.ceil(J/16),E=Math.ceil(K/16),Q=new Uint8Array(M*E).fill(1),N=128,B=new OffscreenCanvas(J,N),U=B.getContext("2d",{willReadFrequently:!0});if(!U)return null;for(let G=0;G<K;G+=N){let D=Math.min(N,K-G);U.clearRect(0,0,J,N),U.drawImage($,0,G,J,D,0,0,J,D);let Y=U.getImageData(0,0,J,D).data;for(let V=0;V<D;V++){let W=(G+V>>4)*M,A=V*J*4;for(let F=0;F<J;F++)if(Y[A+F*4+3]<1)Q[W+(F>>4)]=0}await new Promise((V)=>setTimeout(V,0))}return{width:J,height:K,cols:M,full:Q}}import*as T2 from"three";function U5($,J){let{band:K,stroke:M,crossing:E,polygon:Q,guideArrow:N}=J;for(let B of $){let q=function(I,_,S){if(!F.has(I))F.set(I,{type:_,points:[]});F.get(I).points.push(S)},T=function(I=new Set){for(let[_,S]of F)if(!I.has(_)){if(S.points.length>=2)M(S.type,S.points);F.delete(_)}},U=B.sections,G=B.axis==="x",D=B.name==="成府路",Y=(I,_)=>G?[I,_]:[_,I],V=(I)=>B.openings.some(([_,S])=>I>=_&&I<=S),W=(I,_,S)=>{let[j,w,z,t,u]=I;return Y(j,_<0?w+(z-w)*S:t+(u-t)*S)};for(let I of B.links){let _=I.kind==="footway",S=I.kind==="cycleway";J.link(I.points,_?2.2:S?3.3:I.kind==="service"?4.2:6,_?"#b9b2a2":S?"#93958d":"#777a76",_?2:1)}let A=(I,_)=>B.shoulderOpenings[I].some(([S,j])=>_>=S&&_<=j),F=new Map;for(let I=0;I<U.length;I++){let u=function(X1,K1,h){t.add(X1),q(X1,K1,h)},[_,S,j,w,z]=U[I];if(I){let[X1,K1,h,i,s]=U[I-1],O=(_+X1)/2,Y1=(B1,N1,G1,U1,V1,v1,k1)=>K(Y(X1,B1),Y(X1,N1),Y(_,G1),Y(_,U1),V1,v1,k1);Y1(K1,s,z,S,"#757775",0.09,1);{if(!V(O)&&(i-h>0.45||w-j>0.45))Y1(h,i,w,j,D?"#b5b2a5":"#9caa82",0.115,D?2:1);if(!G&&!A(1,O)){let B1=(N1)=>N1<135?1.15+0.8*Math.max(0,(N1+460)/595):2.1;Y1(s,s+B1(X1),z+B1(_),z,"#b8ad9c",0.074,2)}else if(D)for(let B1 of[-1,1]){if(A(B1<0?0:1,O))continue;let N1=B1<0?K1:s,G1=B1<0?S:z;Y1(N1,N1+B1*1.5,G1+B1*1.5,G1,"#a4a58a",0.092,1),Y1(N1+B1*1.5,N1+B1*4.7,G1+B1*4.7,G1+B1*1.5,"#999a93",0.087,1)}}}if(V(_)){T();continue}let t=new Set;if(w-j<0.45)u("center","opposing",Y(_,(w+j)/2));for(let X1 of[-1,1]){let K1=X1<0?S:z;if(!A(X1<0?0:1,_))u("edge"+X1,"edge",Y(_,K1-X1*0.28));if(B.dividedRuns.some(([i,s,O])=>i===X1&&_>=s&&_<=O)){let i=B.dividedLanes;for(let s=1;s<i;s++)u(X1+"lane"+s,"lane",W(U[I],X1,s/i))}else if(G)u("cycle"+X1,"edge",Y(_,K1-X1*2.65));if(I%22===12){let i=(G?1:-1)*X1;N(W(U[I],X1,0.5),G?[i,0]:[0,i])}}T(t)}T();for(let I of B.crossingStations){let _=U.findIndex((u)=>u[0]>=I);if(_<=0)continue;let S=U[_-1],j=U[_],w=(I-S[0])/(j[0]-S[0]),z=(u)=>S[u]+w*(j[u]-S[u]),t=z(3)-z(2)>1?[[z(1),z(2)],[z(3),z(4)]]:[[z(1),z(4)]];for(let[u,X1]of t)E([Y(I,u+0.25),Y(I,X1-0.25)],4);for(let u of[-1,1]){let X1=(G?1:-1)*u,K1=I-X1*4.1,h=u<0?z(1):z(3),i=u<0?z(2):z(4);M("stop",[Y(K1,h+0.25),Y(K1,i-0.25)])}}if(!G){let I=U.find((z)=>z[0]>=144),_=U.find((z)=>z[0]>=168),S=(I[2]+I[3])/2,j=(_[2]+_[3])/2,w=(z)=>Y(I[0]+(_[0]-I[0])*z,S+(j-S)*z);for(let z=1;z<11;z++){let t=z/11,[u,X1]=w(t),K1=t*1.75;Q([[u-K1,X1+0.85],[u+K1,X1-0.85],[u+K1,X1-0.55],[u-K1,X1+1.15]],"#e2decd",0.158)}}}}function D5($,J){let{stroke:K,polygon:M,profile:E,atDistance:Q,flat:N,quad:B,beam:U}=J;for(let G of $.edges)K("seam",G);for(let G of $.observedEdges)K("curbJoint",G);for(let G of $.parking)M(G.ring,"#96948b",0.074);for(let G of $.bikes)M(G.ring,"#b2aa9b",0.074);for(let G of $.parking)for(let D of G.rows)K("parking",D);for(let G of $.bikes)for(let[D,Y]of G.rows){let V=N(...D,0.73),W=N(...Y,0.73);U(N(...D,0.07),V,0.052,"#827e72"),U(V,W,0.052,"#a29e92"),U(W,N(...Y,0.07),0.052,"#827e72")}for(let G of $.stairs){let D=E(G.points,1.25),Y=D.at(-1).d,V=G.count||Math.max(2,Math.round(Y/0.43)),W=(q,T)=>[-1,1].map((I)=>N(q.x+I*q.nx*G.width/2,q.z+I*q.nz*G.width/2,T)),A=W(D[0],0.085),F;for(let q=1;q<=V;q++){let T=W(Q(D,q*Y/V),0.085),I=Math.max(...[...A,...T].map((S)=>S[1])),_=([S,,j],w)=>[S,w,j];if(B(_(A[0],I),_(A[1],I),_(T[1],I),_(T[0],I),q%2?"#b1aa97":"#b9b19e"),F!==void 0)B(_(A[0],F),_(A[1],F),_(A[1],I),_(A[0],I),"#948d7c");F=I,A=T}}for(let G of $.fixtures){let[D,Y]=G.p;if(G.type==="bollard"){U(N(D,Y,0.04),N(D,Y,0.85),0.18,"#787971");continue}let[V,W]=G.dir,A=(F,q,T)=>N(D+F*V-q*W,Y+F*W+q*V,T);if(U(A(-1.4,0,0),A(-1.4,0,2.4),0.08,"#827f73"),U(A(-1.4,0,1.8),A(-1.4,0,2.35),0.34,"#78968c"),G.bench)U(A(-0.8,0,0.48),A(0.8,0,0.48),0.31,"#928978");if(G.shelter){for(let F of[-1.6,1.6])U(A(F,0.5,0),A(F,0.5,2.35),0.09,"#83887f");B(A(-2,-0.8,2.38),A(2,-0.8,2.38),A(2,0.8,2.48),A(-2,0.8,2.48),"#9caca6")}}}var w3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function I5($,J,K=w3.crosswalk.depth,M){let{bar:E,gap:Q}=w3.crosswalk,N=$.at(-1).d,B=Math.floor((N+Q)/(E+Q)),U=(N-(B-1)*(E+Q))/2,G=[];for(let D=0;D<B;D++){let Y=J($,U+D*(E+Q)),[V,W]=M||[Y.nx,Y.nz],A=K/(2*Math.hypot(V,W));G.push([[-1,1].map((F)=>[Y.x+F*V*A,Y.z+F*W*A]),E])}return G}var k6={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function Z0({center:$,direction:J,length:K,movement:M}){let E=Math.hypot(...J),Q=J[0]/E,N=J[1]/E;return k6[M].map(([B,U])=>[$[0]+K*(U*Q+B*N),$[1]+K*(U*N-B*Q)])}var a8="#eee9d9",g3="#c7c6b6",X0=new Map;function C8($){if(!X0.has($))X0.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return X0.get($)}var A5="#6b6d6a",w6="#999791";async function L5(){let $=V3("art/environment/city-first.webp"),[J,K,M]=await Promise.all([f2("art/3d/surfaces.json",{fetcher:X8}),f2("data/zhongguancun-avenue.json",{fetcher:X8}),F8((N)=>e2($||"art/environment/city-preview.webp?v=16200",N?{cache:"reload"}:void 0))]);M.anisotropy=4,P1.envCityMap.value=M,M.userData.standIn=Boolean($);let E=(N)=>f2(N,{read:"blob"}).then((B)=>new Response(B.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),Q=f8.then(()=>Promise.all([E("art/3d/paving.bin.gz"),E("art/3d/bridge-decks.bin.gz")])).then(([N,B])=>({packed:N,deckBuffer:B}));return{data:J,avenue:K,context:M,heavy:Q}}function _5($,J,K,M,{data:E,avenue:Q,context:N,heavy:B}){let U=N,{height:G}=J,D=new T2.Group,Y=new T2.Group,V=new T2.Group,W=new Map;$.add(D,Y),V.visible=!1,D.add(V);let[A,F,q,T]=n8,I=new T2.PlaneGeometry(q-A,T-F,180,150);I.rotateX(-Math.PI/2),I.translate((q+A)/2,0,(F+T)/2);let _=I.attributes.position;for(let s=0;s<_.count;s++)_.setY(s,M(_.getX(s),_.getZ(s))-0.7);let S=new T2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${t2}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),j=new T2.Mesh(I,S);j.renderOrder=e0,$.add(j);let w=!1,z=0;if(U.userData.standIn)$3.then(()=>F8(()=>e2("art/environment/city-preview.webp?v=16200"))).then((s)=>{if(s.anisotropy=4,P1.envCityMap.value===U)P1.envCityMap.value=s,K();U.dispose(),U=s},(s)=>console.warn("City map",s));function t(s){let O=P2().textureSize>=1024?6:3;if(w||s>O||Date.now()<z)return;w=!0,W3.then(()=>e2("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((Y1)=>{Y1.anisotropy=4,P1.envCityMap.value=Y1,U.dispose(),K()},()=>{w=!1,z=Date.now()+30000})}let u=[],X1=!1,h={data:E,roads:D,sports:Y,outer:j,guide:V,detail:t,setWide:(s)=>{X1=s;for(let O of u)O.setWide(s)}};Promise.all([B,r8()]).then(([s])=>i(s)).catch((s)=>console.error("Campus surfaces",s));function i({packed:s,deckBuffer:O}){function Y1(P,x,b,f,l,X=0){let H=P.id+":"+Math.floor(x[0]/175)+","+Math.floor(x[2]/175),C=W.get(H);if(!C)C={group:P,p:[],c:[],k:[]},W.set(H,C);C.p.push(...x,...b,...f),C.c.push(...l,...l,...l),C.k.push(X,X,X)}function B1(P,x,b){return[P,G(P,x)+b,x]}function N1(P,x,b,f,l,X,H=0){Y1(P,x,b,f,X,H),Y1(P,x,f,l,X,H)}let G1=new T2.ShaderMaterial({side:T2.DoubleSide,uniforms:J.thematic,vertexShader:`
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
    }`});function U1(P,x=2.4){let b=[],f=0;for(let l=1;l<P.length;l++){let[X,H]=P[l-1],[C,d]=P[l],y=C-X,g=d-H,o=Math.hypot(y,g);if(o<0.003)continue;let p=Math.ceil(o/x);for(let D1=0;D1<p;D1++)b.push([X+y*D1/p,H+g*D1/p,f+o*D1/p]);f+=o}if(f)b.push([...P.at(-1),f]);return b.map(([l,X,H],C)=>{let d=b[Math.max(0,C-1)],y=b[Math.min(b.length-1,C+1)],g=y[0]-d[0],o=y[1]-d[1],p=Math.hypot(g,o)||1;return{x:l,z:X,d:H,nx:-o/p,nz:g/p}})}function V1(P,x,b){let f=P.x+x*P.nx,l=P.z+x*P.nz;return[f,b===null?G(f,l):b,l]}function v1(P,x,b){let f={};for(let l of["x","z","nx","nz","d"])f[l]=P[l]+(x[l]-P[l])*b;return f}function k1(P,x,b,f,l,X,H=0,C=null){let d=C8(l);for(let y=1;y<x.length;y++){let g=x[y-1],o=x[y];if(o.d<=g.d)continue;for(let p=g.d;p<o.d-0.00001;){let D1=C?C[0]+C[1]:1,Q1=p-Math.floor((p+0.0000001)/D1)*D1,H1=!C||Q1<C[0]-0.0000001,Z1=C?Math.min(o.d,p-Q1+(H1?C[0]:D1)):o.d;if(H1){let c1=v1(g,o,(p-g.d)/(o.d-g.d)),r1=v1(g,o,(Z1-g.d)/(o.d-g.d)),n1=[[c1,-1],[c1,1],[r1,1],[r1,-1]].map(([A2,O1])=>{let _1=V1(A2,b+O1*f/2,null);return _1[1]+=X,_1});N1(P,...n1,d,H)}p=Z1}}}function q1(P,x,b,f,l){let X=new T2.Vector3(...x),H=new T2.Vector3(...b),C=H.clone().sub(X).normalize(),d=new T2.Vector3().crossVectors(C,Math.abs(C.y)>0.9?new T2.Vector3(1,0,0):new T2.Vector3(0,1,0)).normalize().multiplyScalar(f/2),y=new T2.Vector3().crossVectors(C,d).normalize().multiplyScalar(f/2),g=(Q1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([H1,Z1])=>Q1.clone().addScaledVector(d,H1).addScaledVector(y,Z1).toArray()),o=g(X),p=g(H),D1=C8(l);for(let Q1=0;Q1<4;Q1++)N1(P,o[Q1],o[(Q1+1)%4],p[(Q1+1)%4],p[Q1],D1);N1(P,...p,D1)}let Z2=new DataView(s);for(let P=0;P<Z2.byteLength;P+=14){let x=Z2.getUint16(P+12,!0),b=[0,4,8].map((f)=>B1(Z2.getInt16(P+f,!0)/16,Z2.getInt16(P+f+2,!0)/16,0.032));Y1(D,...b,C8(x===1?A5:x===4?"#a09b90":w6),x)}let J2=new DataView(O);for(let P=0;P<J2.byteLength;P+=40){if(J2.getUint8(P+39))continue;let x=[0,12,24].map((b)=>[0,4,8].map((f)=>J2.getFloat32(P+b+f,!0)));Y1(D,...x,[36,37,38].map((b)=>J2.getUint8(P+b)/255))}function Y2(P,x){let b=1;while(b<P.length-1&&P[b].d<x)b++;let f=P[b-1],l=P[b];return v1(f,l,T2.MathUtils.clamp((x-f.d)/(l.d-f.d),0,1))}function T1(P,x,b=0){let f=w3[P];k1(D,x,b,f.width,f.color||a8,f.lift??0.158,0,f.pattern)}function L1(P,x,b){for(let[f,l]of I5(U1(P,1),Y2,x,b))k1(D,U1(f,1),0,l,"#dedbcc",0.162)}function k(P,x,b){let f=T2.ShapeUtils.triangulateShape(P.map(([l,X])=>new T2.Vector2(l,X)),[]);for(let l of f)Y1(D,...l.map((X)=>B1(...P[X],b)),C8(x))}let W1=Q.sections,C1=(P)=>Q.openings.some(([x,b])=>P>=x&&P<=b);function w1(P,x,b){return B1(P,x,b)}function p1(P,x){if(x<W1[0][0]||x>W1.at(-1)[0])return!1;let b=Math.min(W1.length-1,Math.round((x-W1[0][0])/2));return P>=W1[b][1]-0.45&&P<=W1[b][3]+0.45}function m1(P,x){let b=P.findIndex((H)=>H[0]>=x);if(b<=0)return b===0?P[0]:P.at(-1);let f=P[b-1],l=P[b],X=(x-f[0])/(l[0]-f[0]);return f.map((H,C)=>H+(l[C]-H)*X)}let e=Q.junction.verges;for(let P=1;P<W1.length;P++){let[x,b,,f]=W1[P-1],[l,X,,H]=W1[P];if(x<e[0][0]||l>e.at(-1)[0]||C1((x+l)/2))continue;let[,C,d]=m1(e,x),[,y,g]=m1(e,l);for(let[o,p,D1,Q1]of[[C,b,X,y],[f,d,g,H]])N1(D,B1(o,x,0.052),B1(p,x,0.052),B1(D1,l,0.052),B1(Q1,l,0.052),C8("#9a958b"),2)}for(let P of Q.sides){let x=U1(P.points,1.7),b=P.kind==="footway",f=P.kind==="cycleway";k1(D,x,0,b?2.45:f?3.1:4.4,b?"#9c968c":f?"#878883":A5,0.067,b?2:1)}for(let P=1;P<W1.length;P++){let[x,b,f,l]=W1[P-1],[X,H,C,d]=W1[P],y=(g,o,p,D1,Q1,H1,Z1)=>{let c1=Math.max(1,Math.ceil(Math.max(Math.abs(o-g),Math.abs(p-D1))/2));for(let r1=0;r1<c1;r1++){let n1=r1/c1,A2=(r1+1)/c1;N1(D,w1(g+(o-g)*n1,x,Q1),w1(g+(o-g)*A2,x,Q1),w1(D1+(p-D1)*A2,X,Q1),w1(D1+(p-D1)*n1,X,Q1),C8(H1),Z1)}};if(y(b,f,C,H,0.09,"#767875",1),y(f,l,d,C,0.09,"#777975",1),!C1((x+X)/2))y(f-0.22,f+0.22,C+0.22,C-0.22,0.16,"#c2baa1",0),y(b-0.16,b+0.1,H+0.1,H-0.16,0.12,"#a8a596",0),y(l-0.1,l+0.16,d+0.16,d-0.1,0.12,"#a8a596",0);if(P%28===0&&!C1(x))for(let[g,o]of[[(b+f)/2,1],[(f+l)/2,-1]]){let p=(Q1,H1)=>B1(g+H1,x+o*Q1,0.18),D1=C8("#afd6d9");N1(V,p(-1.9,-0.18),p(-1.9,0.18),p(0.3,0.18),p(0.3,-0.18),D1),Y1(V,p(0.3,-0.72),p(0.3,0.72),p(2,0),D1)}}for(let P of Q.markings)if(P.type==="crosswalk")L1(P.points,P.depth,P.axis);else if(P.type==="arrow")k(Z0(P),a8,0.16);else T1(P.type,U1(P.points,1.4));let S1={profile:U1,atDistance:Y2,flat:B1,crossing:L1,polygon:k,link:(P,x,b,f)=>k1(D,U1(P,1.8),0,x,b,0.068,f),stroke:(P,x)=>T1(P,U1(x,1.4)),beam:(P,x,b,f)=>q1(D,P,x,b,f),quad:(P,x,b,f,l)=>N1(D,P,x,b,f,C8(l)),band:(P,x,b,f,l,X,H)=>{let C=Math.max(1,Math.ceil(Math.max(Math.hypot(x[0]-P[0],x[1]-P[1]),Math.hypot(b[0]-f[0],b[1]-f[1]))/2)),d=(y,g,o)=>B1(y[0]+(g[0]-y[0])*o/C,y[1]+(g[1]-y[1])*o/C,X);for(let y=0;y<C;y++)N1(D,d(P,x,y),d(P,x,y+1),d(f,b,y+1),d(f,b,y),C8(l),H)},guideArrow:(P,x)=>{let b=Z0({center:P,direction:x,length:3.6,movement:"through"}),f=T2.ShapeUtils.triangulateShape(b.map(([l,X])=>new T2.Vector2(l,X)),[]);for(let l of f)Y1(V,...l.map((X)=>B1(...b[X],0.18)),C8("#afd6d9"))}};U5(E.citySections,S1),D5(E.campusStreets,S1);function b1(P,x){return E.citySections.some((b)=>{let[f,l]=b.axis==="x"?[P,x]:[x,P];if(f<b.sections[0][0]||f>b.sections.at(-1)[0])return!1;let[,X,,,H]=m1(b.sections,f);return l>=X-1&&l<=H+1&&b.crossingStations.some((C)=>Math.abs(C-f)<9)})}for(let{p:P,axis:x,width:b}of E.crossings){let[f,l]=P,[X,H]=x,C=-H,d=X;if(p1(f,l)||b1(f,l))continue;L1([[f-C*b/2,l-d*b/2],[f+C*b/2,l+d*b/2]],3.3)}for(let P of E.imagePaint.filter((x)=>!p1(...x.points[0])))k1(D,U1(P.points),0,P.width,P.color,0.121);for(let[,P]of E.curbs){let x=U1(P,1);for(let b=1;b<x.length;b++){let f=x[b-1],l=x[b];q1(D,[f.x,G(f.x,f.z)+0.12,f.z],[l.x,G(l.x,l.z)+0.12,l.z],0.145,"#bab6a6")}}let f1=[];for(let{p:P,axis:x,width:b}of E.signals){if(f1.some((y)=>Math.hypot(y[0]-P[0],y[1]-P[1])<9))continue;f1.push(P);let[f,l]=x,X=P[1]+f*(b/2+0.8),H=P[0]-l*(b/2+0.8);if(p1(...P)){let[,y,,g]=m1(W1,X);H=l>0?y-0.7:g+0.7}let C=G(H,X);q1(D,[H,C,X],[H,C+4.5,X],0.14,g3);let d=[H+l*2.8,C+4.35,X-f*2.8];q1(D,[H,C+4.35,X],d,0.13,g3),q1(D,[d[0],d[1]-0.72,d[2]],d,0.3,"#404845");for(let y=0;y<3;y++){let g=[d[0]-f*0.17,d[1]-0.13-0.23*y,d[2]-l*0.17];q1(D,g,[g[0]-f*0.05,g[1],g[2]-l*0.05],0.13,["#ad7465","#a79764","#688b75"][y])}}let K2=new Map,r=(P)=>P.join(",");for(let P of E.bridges.filter((x)=>x.part==="span")){let x=Math.max(...P.points.map(([b,f])=>G(b,f)))+5.15;for(let b of P.points)K2.set(r(b),x)}for(let P of E.bridges){let x=P.part==="stairs",b=P.points,f=U1(b,x?0.38:1.4);if(!f.length)continue;let l=f.at(-1).d,X=K2.get(r(b[0]))??G(...b[0])+5.15,H=G(...b.at(-1))+0.1,C=Math.max(1,Math.round((X-H)/0.155)),d=(g)=>x?X+(H-X)*Math.round(g/l*C)/C:X,y=-10;for(let g=0;g<f.length;g++){let o=f[g],p=d(o.d);if(g){let D1=f[g-1],Q1=d(D1.d),H1=C8("#aea99b"),Z1=P.width/2,c1=V1(D1,-Z1,Q1),r1=V1(D1,Z1,Q1),n1=V1(o,Z1,Q1),A2=V1(o,-Z1,Q1);if(N1(D,c1,r1,n1,A2,H1),x&&Q1!==p)N1(D,A2,n1,V1(o,Z1,p),V1(o,-Z1,p),C8("#877f70"));for(let O1 of[-1,1]){let _1=O1*Z1;N1(D,V1(D1,_1,Q1),V1(o,_1,Q1),V1(o,_1,p-0.38),V1(D1,_1,Q1-0.38),C8("#837d70"));for(let M2 of[0.52,1.08])q1(D,V1(D1,_1,Q1+M2),V1(o,_1,p+M2),0.078,g3)}}if(o.d-y>=2.05||g===f.length-1){for(let D1 of[-1,1])q1(D,V1(o,D1*P.width/2,p),V1(o,D1*P.width/2,p+1.08),0.086,g3);y=o.d}}if(!x)for(let g of[f[0],f.at(-1)])q1(D,[g.x,G(g.x,g.z),g.z],[g.x,X-0.38,g.z],0.6,"#959184")}for(let[P,x]of E.sportsPaint)k1(Y,U1(x,1.65),0,P,a8,0.082);for(let[P,x,b,f]of E.goals){let l=G((P[0]+x[0])/2,(P[1]+x[1])/2)+0.055,X=(H,C,d=0)=>[H[0]-b[0]*d,l+C,H[1]-b[1]*d];for(let H of[P,x])q1(Y,X(H,0),X(H,f),0.1,a8),q1(Y,X(H,f),X(H,f*0.77,1.1),0.07,a8),q1(Y,X(H,f*0.77,1.1),X(H,0,1.5),0.07,a8);q1(Y,X(P,f),X(x,f),0.1,a8),q1(Y,X(P,f*0.77,1.1),X(x,f*0.77,1.1),0.07,a8)}let $1=new Map;for(let P of W.values()){if(!$1.has(P.group))$1.set(P.group,[]);$1.get(P.group).push({position:P.p,tint:P.c,surface:P.k})}for(let[P,x]of $1)u.push(T3(P,G1,x,{position:3,tint:3,surface:1}));for(let P of u)P.setWide(X1);for(let P of[D,Y])P.traverse((x)=>{if(x.isMesh)x.renderOrder=S3});W.clear(),K()}return h}import*as U3 from"three";function E5($,J,K,M,E,Q,N){let B=window.CAMPUS,U=[],G=new U3.Vector3,D=null;function Y(O){if(!N||O.button>0)return;D={id:O.currentTarget.dataset.id,x:O.clientX,y:O.clientY,pointer:O.pointerId},N.dispatchEvent(new PointerEvent("pointerdown",O)),O.preventDefault()}addEventListener("pointerup",(O)=>{if(!D||O.pointerId!==D.pointer)return;let{id:Y1,x:B1,y:N1}=D;if(D=null,Y1&&Math.hypot(O.clientX-B1,O.clientY-N1)<6)setTimeout(()=>E(Y1))},!0),addEventListener("pointercancel",()=>{D=null});let V=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function W(O){let Y1=J.get(O.id);if(Y1){let N1=O.campus==="thu"&&O.point;return new U3.Vector3(N1?N1[0]:Y1.origin[0],Y1.bounds[4]+1.3,N1?N1[1]:Y1.origin[2])}let B1=O.point;if(!B1){let N1=(O.x-B.screenOrigin[0])/2.1213203436,G1=(O.y-B.screenOrigin[1])/1.0606601718;B1=[(N1+G1)/2,(G1-N1)/2]}return new U3.Vector3(B1[0],M.height(...B1)+0.5,B1[1])}let A={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},F=Object.fromEntries(Object.entries(A).filter(([,O])=>O)),q=new Map;for(let O of $.values()){let Y1=W(O);if(!Number.isFinite(Y1.x)||!Number.isFinite(Y1.z))continue;let B1=V.indexOf(O.district);q.set(O.id,{id:O.id,name:O.name,short:F[O.id],district:O.district,pt:Y1,rank:K.has(O.id)||O.major?-1:B1<0?6:B1,known:!["未命名","待核","未核名","地图单体"].some((N1)=>O.name.includes(N1)),source:O.source,title:[O.name,...O.aliases||[]].join(" · ")})}let T=new Map,I=new Map,_=(O,Y1)=>Math.floor(O/30)+","+Math.floor(Y1/30);for(let O of q.values()){let Y1=_(O.pt.x,O.pt.z);if(!I.has(Y1))I.set(Y1,[]);I.get(Y1).push(O)}for(let O of q.values()){let Y1=Math.floor(O.pt.x/30),B1=Math.floor(O.pt.z/30);for(let N1=-1;N1<=1;N1++)for(let G1=-1;G1<=1;G1++)for(let U1 of I.get(Y1+N1+","+(B1+G1))||[]){if(U1===O||O.name.length<2||U1.name.length<2||!(O.name.includes(U1.name)||U1.name.includes(O.name)))continue;if((O.pt.x-U1.pt.x)**2+(O.pt.z-U1.pt.z)**2>900)continue;if(!T.has(O.id))T.set(O.id,[]);T.get(O.id).push(U1.id)}}let S=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],j=[...q.values()].sort((O,Y1)=>O.rank-Y1.rank),w=S.map(([O,Y1])=>q.has(O)?{...q.get(O),name:Y1||q.get(O).name,priority:!0}:null).filter(Boolean),z=new Set(w.map((O)=>O.id)),t=j.filter((O)=>$.get(O.id)?.major&&!z.has(O.id)),u=420,X1={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},K1=[...q.values()].filter((O)=>O.known&&((O.id in A)||(O.district in X1))&&!z.has(O.id)&&O.name.length>=2&&O.name.length<=12).map((O)=>({...O,weight:O.id in A?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(O.name)?0.8:X1[O.district]})),h=M.info.labels.map(([O,Y1,B1])=>({pt:new U3.Vector3(O,B1-M.info.datum+0.12,Y1),n:B1,name:B1+" m"})),i=M.info.laser.map(([O,Y1,B1,N1,G1,U1,V1])=>({pt:new U3.Vector3(O,M.height(O,Y1)+0.3,Y1),name:B1.toFixed(2)+" m · "+N1,title:G1+" · "+U1+" · "+V1}));function s(O,Y1,B1,N1,G1){let{clientWidth:U1,clientHeight:V1}=Y1,v1=G1.density==="major",k1=[],q1=new Set,Z2=new Set,J2=0,Y2=U1<600,T1=U1<600?12:28,L1=U1<600?42:55;function k(e,S1,b1=!1){if(!e)return;if(G.copy(e.pt),G1.flat&&S1==="name")G.y=M.height(G.x,G.z)+0.5;if(G.project(O),G.z<-1||G.z>1||Math.abs(G.x)>1||G.y<-1||!b1&&G.y>1)return;let f1=S1==="minor";if(f1)S1="name";let K2=f1?Y2?10:12:S1==="name"?Y2?10.5:13:S1==="zone"?12:6.5,r=S1==="name"?b1?18:6:16,$1=(G.x+1)*U1/2,P=b1?Math.max(40,(1-G.y)*V1/2):(1-G.y)*V1/2,x=(e.name.length*K2+r)/2;if($1<x||$1>U1-x||P<23||P>V1-8)return;if(!b1&&v1&&S1==="name"&&(P<Math.min(80,V1*0.16)||P>V1-Math.min(95,V1*0.12)))return;let b=f1?6:v1?T1:4,f=f1?26:v1?L1:25;if(!b1&&(q1.has(e.name)||T.get(e.id)?.some((y)=>Z2.has(y))||k1.some(([y,g,o])=>Math.abs(y-$1)<o+x+b&&Math.abs(g-P)<f)))return;let l=U[J2];if(!l)l=document.createElement("button"),l.type="button",l.onpointerdown=Y,l.onclick=(y)=>{if((!N||y.detail===0)&&l.dataset.id)E(l.dataset.id)},U.push(l),Q.append(l);if(J2++,l.hidden)l.hidden=!1;let X=S1==="name"?"marker"+(e.id===N1?" selected":f1?" minor":""):"height-label "+S1;if(l.className!==X)l.className=X;if(l.textContent!==e.name)l.textContent=e.name;let H=e.title||e.name,C=e.id||"",d=S1==="name"?0:-1;if(l.title!==H)l.title=H;if(l.dataset.id!==C)l.dataset.id=C;if(l.tabIndex!==d)l.tabIndex=d;if(l.style.translate=Math.round($1)+"px "+Math.round(P)+"px",k1.push([$1,P,x]),S1==="name"){if(q1.add(e.name),e.id)Z2.add(e.id)}}let W1=G1.density!=="none";if(W1&&G1.zones)for(let e of G1.zones)k(e,"zone");if(W1){let e=q.get(N1),S1=G1.focusPin?.id===N1?G1.focusPin.pt:null,b1=e&&G1.top?.(N1);k(e&&S1?{...e,pt:S1}:e&&b1>e.pt.y-1.3?{...e,pt:e.pt.clone().setY(b1+1.3)}:e,"name",!0)}if(G1.laser)for(let e of i)k(e,"laser");if(G1.contours){for(let e of h)if(e.n%G1.interval===0)k(e,"contour")}let C1=J.get(N1)?.bounds||$.get(N1)?.bounds,w1=C1?(e)=>e.x>C1[0]-4&&e.x<C1[3]+4&&e.z>C1[2]-4&&e.z<C1[5]+4:()=>!1,p1=j;if(G1.density==="major"){for(let e of t)G.copy(e.pt).project(O),e.distance=G.x**2+G.y**2;p1=[...w,...t.sort((e,S1)=>e.distance-S1.distance)]}let m1=Math.max(4,Math.min(10,Math.round(U1*V1/60000)+1));if(W1)for(let e of p1){if(G1.density==="major"&&q1.size>=m1)break;if(!e.known||e.id===N1||w1(e.pt)||!e.priority&&(B1>680&&e.rank>4||B1>350&&e.rank>7))continue;k(e,"name")}if(W1&&G1.density==="major"&&B1<u){let e=B1*1.3,S1=G1.center?.x??0,b1=G1.center?.z??0,f1=[];for(let $1 of K1){if(B1>260&&$1.weight>0.3||Math.abs($1.pt.x-S1)>e||Math.abs($1.pt.z-b1)>e||Z2.has($1.id)||$1.id===N1||w1($1.pt))continue;if(G.copy($1.pt).project(O),Math.abs(G.x)>0.92||Math.abs(G.y)>0.92)continue;f1.push([$1.weight+Math.hypot(G.x,G.y*0.8),$1])}f1.sort(($1,P)=>$1[0]-P[0]);let K2=U1<600?5:9,r=0;for(let[,$1]of f1){if(r>=K2)break;let P=J2;if(k($1.short?{...$1,name:$1.short}:$1,"minor"),J2>P)r++}}for(let e=J2;e<U.length;e++)if(!U[e].hidden)U[e].hidden=!0}return{render:s,anchor:W}}import{Controls as g6,MOUSE as I3,Quaternion as P5,Spherical as O5,TOUCH as D3,Vector2 as y8,Vector3 as d8,Plane as x6,Ray as v6,MathUtils as b6}from"three";var F5={type:"change"},Y0={type:"start"},R5={type:"end"},x3=new v6,C5=new x6,f6=Math.cos(70*b6.DEG2RAD),r2=new d8,A8=2*Math.PI,S2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},K0=0.000001;class Q0 extends g6{constructor($,J=null){super($,J);if(this.state=S2.NONE,this.enabled=!0,this.target=new d8,this.cursor=new d8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:I3.ROTATE,MIDDLE:I3.DOLLY,RIGHT:I3.PAN},this.touches={ONE:D3.ROTATE,TWO:D3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new d8,this._lastQuaternion=new P5,this._lastTargetPosition=new d8,this._quat=new P5().setFromUnitVectors($.up,new d8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new O5,this._sphericalDelta=new O5,this._scale=1,this._panOffset=new d8,this._rotateStart=new y8,this._rotateEnd=new y8,this._rotateDelta=new y8,this._panStart=new y8,this._panEnd=new y8,this._panDelta=new y8,this._dollyStart=new y8,this._dollyEnd=new y8,this._dollyDelta=new y8,this._dollyDirection=new d8,this._mouse=new y8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=u6.bind(this),this._onPointerDown=y6.bind(this),this._onPointerUp=h6.bind(this),this._onContextMenu=n6.bind(this),this._onMouseWheel=c6.bind(this),this._onKeyDown=d6.bind(this),this._onTouchStart=l6.bind(this),this._onTouchMove=o6.bind(this),this._onMouseDown=p6.bind(this),this._onMouseMove=m6.bind(this),this._interceptControlDown=i6.bind(this),this._interceptControlUp=s6.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(F5),this.update(),this.state=S2.NONE}update($=null){let J=this.object.position;if(r2.copy(J).sub(this.target),r2.applyQuaternion(this._quat),this._spherical.setFromVector3(r2),this.autoRotate&&this.state===S2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let K=this.minAzimuthAngle,M=this.maxAzimuthAngle;if(isFinite(K)&&isFinite(M)){if(K<-Math.PI)K+=A8;else if(K>Math.PI)K-=A8;if(M<-Math.PI)M+=A8;else if(M>Math.PI)M-=A8;if(K<=M)this._spherical.theta=Math.max(K,Math.min(M,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(K+M)/2?Math.max(K,this._spherical.theta):Math.min(M,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let E=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Q=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),E=Q!=this._spherical.radius}if(r2.setFromSpherical(this._spherical),r2.applyQuaternion(this._quatInverse),J.copy(this.target).add(r2),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Q=null;if(this.object.isPerspectiveCamera){let N=r2.length();Q=this._clampDistance(N*this._scale);let B=N-Q;this.object.position.addScaledVector(this._dollyDirection,B),this.object.updateMatrixWorld(),E=!!B}else if(this.object.isOrthographicCamera){let N=new d8(this._mouse.x,this._mouse.y,0);N.unproject(this.object);let B=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),E=B!==this.object.zoom;let U=new d8(this._mouse.x,this._mouse.y,0);U.unproject(this.object),this.object.position.sub(U).add(N),this.object.updateMatrixWorld(),Q=r2.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Q!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Q).add(this.object.position);else if(x3.origin.copy(this.object.position),x3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(x3.direction))<f6)this.object.lookAt(this.target);else C5.setFromNormalAndCoplanarPoint(this.object.up,this.target),x3.intersectPlane(C5,this.target)}else if(this.object.isOrthographicCamera){let Q=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Q!==this.object.zoom)this.object.updateProjectionMatrix(),E=!0}if(this._scale=1,this._performCursorZoom=!1,E||this._lastPosition.distanceToSquared(this.object.position)>K0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>K0||this._lastTargetPosition.distanceToSquared(this.target)>K0)return this.dispatchEvent(F5),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return A8/60*this.autoRotateSpeed*$;else return A8/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){r2.setFromMatrixColumn(J,0),r2.multiplyScalar(-$),this._panOffset.add(r2)}_panUp($,J){if(this.screenSpacePanning===!0)r2.setFromMatrixColumn(J,1);else r2.setFromMatrixColumn(J,0),r2.crossVectors(this.object.up,r2);r2.multiplyScalar($),this._panOffset.add(r2)}_pan($,J){let K=this.domElement;if(this.object.isPerspectiveCamera){let M=this.object.position;r2.copy(M).sub(this.target);let E=r2.length();E*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*E/K.clientHeight,this.object.matrix),this._panUp(2*J*E/K.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/K.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/K.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let K=this.domElement.getBoundingClientRect(),M=$-K.left,E=J-K.top,Q=K.width,N=K.height;this._mouse.x=M/Q*2-1,this._mouse.y=-(E/N)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(A8*this._rotateDelta.x/J.clientHeight),this._rotateUp(A8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(A8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-A8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(A8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-A8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),K=0.5*($.pageX+J.x),M=0.5*($.pageY+J.y);this._rotateStart.set(K,M)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),K=0.5*($.pageX+J.x),M=0.5*($.pageY+J.y);this._panStart.set(K,M)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),K=$.pageX-J.x,M=$.pageY-J.y,E=Math.sqrt(K*K+M*M);this._dollyStart.set(0,E)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let K=this._getSecondPointerPosition($),M=0.5*($.pageX+K.x),E=0.5*($.pageY+K.y);this._rotateEnd.set(M,E)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(A8*this._rotateDelta.x/J.clientHeight),this._rotateUp(A8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),K=0.5*($.pageX+J.x),M=0.5*($.pageY+J.y);this._panEnd.set(K,M)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),K=$.pageX-J.x,M=$.pageY-J.y,E=Math.sqrt(K*K+M*M);this._dollyEnd.set(0,E),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Q=($.pageX+J.x)*0.5,N=($.pageY+J.y)*0.5;this._updateZoomParameters(Q,N)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new y8,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,K={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:K.deltaY*=16;break;case 2:K.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)K.deltaY*=10;return K}}function y6($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function u6($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function h6($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(R5),this.state=S2.NONE;break;case 1:let J=this._pointers[0],K=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:K.x,pageY:K.y});break}}function p6($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case I3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=S2.DOLLY;break;case I3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=S2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=S2.ROTATE}break;case I3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=S2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=S2.PAN}break;default:this.state=S2.NONE}if(this.state!==S2.NONE)this.dispatchEvent(Y0)}function m6($){switch(this.state){case S2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case S2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case S2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function c6($){if(this.enabled===!1||this.enableZoom===!1||this.state!==S2.NONE)return;$.preventDefault(),this.dispatchEvent(Y0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(R5)}function d6($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function l6($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case D3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=S2.TOUCH_ROTATE;break;case D3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=S2.TOUCH_PAN;break;default:this.state=S2.NONE}break;case 2:switch(this.touches.TWO){case D3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=S2.TOUCH_DOLLY_PAN;break;case D3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=S2.TOUCH_DOLLY_ROTATE;break;default:this.state=S2.NONE}break;default:this.state=S2.NONE}if(this.state!==S2.NONE)this.dispatchEvent(Y0)}function o6($){switch(this._trackPointer($),this.state){case S2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case S2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case S2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case S2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=S2.NONE}}function n6($){if(this.enabled===!1)return;$.preventDefault()}function i6($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function s6($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as A1 from"three";import*as Q8 from"three";function q5($,J,K,M,E){let Q=!1,N=null,B=0,U=new Q8.Box3;for(let G of J.models)if(G.signs)U.expandByPoint(new Q8.Vector3(...G.bounds.slice(0,3))),U.expandByPoint(new Q8.Vector3(...G.bounds.slice(3)));return function(D){let Y=J.signTexture;if(!Y||N||Q||Date.now()<B||!D.intersectsBox(U))return;Q=!0,e2(K+Y.file+"?v="+J.geometryRevision,{priority:"low"}).then((V)=>{V.anisotropy=8;let W=[],A=[];for(let T of J.models){let I=T.signs;if(!I)continue;for(let _=0;_<I.length;_+=5){for(let S=0;S<3;S++)W.push(T.origin[S]+I[_+S]/64);A.push(I[_+3]/(16*Y.size[0]),I[_+4]/(16*Y.size[1]))}}let F=new Q8.BufferGeometry;F.setAttribute("position",new Q8.Float32BufferAttribute(W,3)),F.setAttribute("uv",new Q8.Float32BufferAttribute(A,2));let q=new Q8.ShaderMaterial({uniforms:{...M,lettering:{value:V}},side:Q8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
        `});N=new Q8.Mesh(F,q),m8(N,()=>{$.add(N),E()})},()=>{Q=!1,B=Date.now()+5000})}}function T5($,J,K,M,E){let Q=null,N=null,B=null,U,G=[],D=new Map;function Y(A){for(let F of A)M(F)}function V(){clearTimeout(U),B?.terminate(),B=null,Y(G),G=[]}function W(A){if(A!==null&&Date.now()<(D.get(A)||0))A=null;if(A===N)return;if(V(),N=A,Q)Y(Q.meshes),Q=null;if(A===null)return;U=setTimeout(()=>{let F=$[A],q=F.parts,T=0;B=new Worker("orbit-worker.js");let I=()=>{D.set(A,Date.now()+30000),V(),N=null,E()};function _(){let[S,j]=q[T];B.postMessage({key:A,url:"art/3d/parts/"+F.file+"-"+S+".bin.gz"+J,roofs:!0,groups:[[{index:A,origin:F.origin,offset:0,count:j,retint:F.retint}]]})}B.onerror=I,B.onmessage=({data:S})=>{if(S.error){I();return}if(S.batch){let j=K(S.batch);j.visible=!1,G.push(j)}if(S.done&&++T===q.length){Q={index:A,meshes:G},G=[],B.terminate(),B=null;for(let j of Q.meshes)j.visible=!0;E()}else if(S.done)_()},_()},180)}return{update:W,showing:(A)=>Q?.index===A,requested:()=>N,meshes:()=>Q?.meshes||[]}}import*as j8 from"three";var S5={},B0=6,j5=14;function v3(){return 0}function H0($){let J=(K)=>{let M=v3(K)>0;if(M==="FACADES"in $.defines)return;if(M)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(n2.tier),$8(J)}function r6($,J){let K=S5[J.includes("tsinghua")?"thu":"pku"]||{},M=new Float32Array($.length*B0*4);for(let[Q,N]of $.entries()){let B=K[N.id];if(!B)continue;let U=Q*B0*4,G=B.ent||[],D=G[0]||[0,0,-1,0],Y=G[1]||[0,0,-1,0];M.set([N.bounds[1],B.fh,B.g,B.st],U),M.set([B.wall[0]/255,B.wall[1]/255,B.wall[2]/255,B.sty+16*(B.flat||0)],U+4),M.set([B.w[0],B.w[1],B.w[2],B.w[3]],U+8),M.set([B.frame[0]/255,B.frame[1]/255,B.frame[2]/255,B.px],U+12),M.set([B.pz,D[0],D[1],D[2]*8+D[3]],U+16);let V=B.base?(B.base[0]>>3<<10|B.base[1]>>3<<5|B.base[2]>>3)*4+(B.bs||1):0;M.set([Y[0],Y[1],Y[2]*8+Y[3],V],U+20)}let E=new j8.DataTexture(M,B0,$.length,j8.RGBAFormat,j8.FloatType);return E.needsUpdate=!0,E}function z5($,J){let K={facadeTex:{value:r6($,J)},facadeLevel:{value:v3(n2.tier)}};return $8((M)=>{K.facadeLevel.value=v3(M)}),K}var k5=`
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
}`;function g5($,J,K){let E=(S5[K.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!E||!E.ent||v3(n2.tier)===0)return null;let Q=[],N=[],B=[0.8,0.79,0.76],U=[0.7,0.69,0.66];function G(Y,V,W,A,F,q,T){let I=[[Y,V,W],[A,V,W],[A,F,W],[Y,F,W],[Y,V,q],[A,V,q],[A,F,q],[Y,F,q]],_=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[S,j,w,z]of _)for(let t of[S,j,w,S,w,z])Q.push(...I[t]),N.push(T[0]*255,T[1]*255,T[2]*255,j5)}for(let[Y,V,W,A]of E.ent){let z=function(t,u,X1,K1,h,i,s){let O=[Y+T*t+F*X1,Y+T*u+F*X1,Y+T*u+F*K1,Y+T*t+F*K1],Y1=[V+I*t+q*X1,V+I*u+q*X1,V+I*u+q*K1,V+I*t+q*K1];G(Math.min(...O),h,Math.min(...Y1),Math.max(...O),i,Math.max(...Y1),s)},F=W===0?1:W===1?-1:0,q=W===3?1:W===4?-1:0,T=q,I=-F,_=$.bounds[1],S=A/2+0.7,j=A>3?2.2:1.6,w=Math.min(E.g-0.25,3.05);if(z(-S,S,-0.4,j,_+w-0.22,_+w,B),A>3)z(-S+0.15,-S+0.4,j-0.35,j-0.1,_,_+w-0.22,U),z(S-0.4,S-0.15,j-0.35,j-0.1,_,_+w-0.22,U);for(let t=0;t<3;t++)z(-S+0.2-t*0.12,S-0.2+t*0.12,-0.3,0.5+(t+1)*0.32,_-0.02,_+0.38-t*0.12,U)}let D=new j8.BufferGeometry;return D.setAttribute("position",new j8.BufferAttribute(new Float32Array(Q),3)),D.setAttribute("tint",new j8.BufferAttribute(new Uint8Array(N),4,!0)),D.setAttribute("owner",new j8.BufferAttribute(new Uint16Array(Q.length/3).fill(J),1)),D.computeBoundingSphere(),D.computeBoundingBox(),D}import*as z8 from"three";function x5($,J){let K=1/0,M=1/0,E=1/0,Q=-1/0,N=-1/0,B=-1/0;for(let U=0;U<J.length;U+=3){let G=J[U],D=J[U+1],Y=J[U+2];if(G<K)K=G;if(G>Q)Q=G;if(D<M)M=D;if(D>N)N=D;if(Y<E)E=Y;if(Y>B)B=Y}if(!(K<=Q)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new z8.Box3(new z8.Vector3(K,M,E),new z8.Vector3(Q,N,B)),$.boundingSphere=new z8.Sphere(new z8.Vector3((K+Q)/2,(M+N)/2,(E+B)/2),Math.hypot(Q-K,N-M,B-E)/2)}function v5($){let J=1/0,K=1/0,M=1/0,E=-1/0,Q=-1/0,N=-1/0;for(let B=0;B<$.length;B+=3){let U=$[B],G=$[B+1],D=$[B+2];if(U<J)J=U;if(U>E)E=U;if(G<K)K=G;if(G>Q)Q=G;if(D<M)M=D;if(D>N)N=D}return J<=E?new z8.Box3(new z8.Vector3(J,K,M),new z8.Vector3(E,Q,N)):new z8.Box3}import*as u1 from"three";var a6=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],t6=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],e6=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],$7=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class N0 extends Error{}var F3=null;function J7(){if(F3)return F3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};F3=class{constructor(K){this.real=K,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=F3.prototype;for(let K of e6)if(K in $)J[K]=function(...M){this.ops.push(1,K,M)};for(let K of a6)if(K in $)J[K]=function(...M){if(this.ops.push(1,K,M),this.mirror[K](...M),K==="save")this.stack.push({...this.state});else if(K==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let K of t6)if(K in $)J[K]=function(...M){return this.real[K](...M)};for(let K of $7)if(K in $)Object.defineProperty(J,K,{get(){return K in this.state?this.state[K]:this.real[K]},set(M){this.state[K]=M,this.ops.push(0,K,M)}});for(let K of Object.getOwnPropertyNames($))if(!(K in J)&&typeof Object.getOwnPropertyDescriptor($,K).value==="function")J[K]=()=>{throw new N0(K)};return F3}var b3=null;function b5($,J,K){let M=J7();if(!b3){let Q=document.createElement("canvas");Q.width=Q.height=1,b3=Q.getContext("2d")}b3.setTransform($.getTransform());let E=new M($);E.mirror=b3;try{J(E,...K)}catch(Q){if(Q instanceof N0)return null;throw Q}return E.ops}function f5($,J,K,M){let E=K;while(E<J.length){let Q=Math.min(J.length,E+1536);for(;E<Q;E+=3)if(J[E]===0)$[J[E+1]]=J[E+2];else $[J[E+1]](...J[E+2]);if(performance.now()>=M)break}return E}var i8=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-xkxmn6vg.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-yqvtsezy.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-n3nmqw6z.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-96fvzf35.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-caa3r8m7.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-aywcmeym.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-vgafjnt2.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-wmbs6ta9.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-h0dv8c0q.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-xmecfg8x.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-91j68rg2.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-yt14tbmj.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-8w7vhk6h.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-f8k38kna.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-r6sdncex.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-k3dbsty2.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-f46ce4aj.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-1sfsxtzx.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-qv4jg5dm.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-q62m398r.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-2f2mg2hy.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-9t66bk9m.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-kk7gs9ga.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-kk7gs9ga.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-cyz8heq9.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-rt7a526d.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-k5qhh3nz.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-xwyye3vp.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-07hdebnt.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-0h32y2es.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-zyb54d4k.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-xg5djzz0.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-9c1gbsd7.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-606ycfty.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-42f7y8za.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-qda7ztdz.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-sh5tcp8w.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-4bxag0ph.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-4q84cq81.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-n9a3hx1f.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-n9a3hx1f.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-n9a3hx1f.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-n9a3hx1f.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-bmqt16f4.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-mxtjmtbg.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-2mmmh2bh.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-mqcq13h6.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-18zc65mp.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-bc6pbftk.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-xqfha6jf.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-zmafgw3c.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-zzm8yn7f.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-vy8ddsrz.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-p8vrp0g3.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-dh1h2brj.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-db3nwr8d.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-gv0a33jq.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-kws5vkpm.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-jwf7zdv9.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-9qffk8x8.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-6jac0qyg.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-99yr7vtw.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-3r96gy1d.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-92yrr9h5.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-ypjbwrfn.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-w0qdfpad.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-vg4yfbk1.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-agcz4fnm.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-87zbvdrf.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-eg5gwkrk.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-mq10qrya.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-dz290sbv.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-zrr5xvae.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-4rqhfppk.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-s6kg9239.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-d4e1yhq0.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-erc9cscn.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-erc9cscn.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-cqma8dta.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-2gasf9kj.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-xeg6xrbh.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-zfn6dsp0.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-qdmetapp.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-535sbghx.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-p9r8gy4e.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-sn3ba42k.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-1veb9ypk.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-g6pwczhn.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-jkwn9dqq.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-depsps8v.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-7ddr9y68.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-8vct54f8.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-x5gw9qh9.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-15x2dq89.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-kaprnsea.js")}],V0=[8000,20000,40000],u5=[[453.4,134.8,7]];function M0($){let J=i8.find((K)=>K.view&&(K.replaces.includes($)||K.place===$||K.clip?.model===$));return J?{tilt:25,...J.view}:null}function y5($={}){let J={...P1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new u1.Vector3(...p5($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new u1.Vector2(0,1)},flood:{value:new u1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new u1.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},K={};if($.fine)K.FINE=1;if($.flat)K.FLAT=1;if($.batch)K.BATCH=1;if($.vine)K.VINE=1;if($.lawn)K.LAWN=1;if($.roofTiles)K.ROOF_TILES=1;return new u1.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??u1.FrontSide,defines:K,vertexShader:`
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
      }`})}var W0=new WeakMap;function h5($){if(W0.has($))return W0.get($);let J=$.image,K=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),M=()=>[1,1,1,1];try{let E=document.createElement("canvas");E.width=E.height=K;let Q=E.getContext("2d",{willReadFrequently:!0});Q.drawImage(J,0,0,K,K);let N=Q.getImageData(0,0,K,K).data,B=new Float64Array((K+1)*(K+1)*4);for(let D=0;D<K;D++)for(let Y=0;Y<K;Y++)for(let V=0;V<4;V++){let W=((D+1)*(K+1)+Y+1)*4+V;B[W]=N[(D*K+Y)*4+V]/255+B[W-4]+B[W-(K+1)*4]-B[W-(K+1)*4-4]}let U=(D,Y,V,W,A)=>{let F=(V-D)*(W-Y);for(let q=0;q<4;q++)A[q]+=B[(W*(K+1)+V)*4+q]-B[(Y*(K+1)+V)*4+q]-B[(W*(K+1)+D)*4+q]+B[(Y*(K+1)+D)*4+q];return F},G=(D,Y)=>{if(Y-D>=1)return[[0,K]];let V=D-Math.floor(D),W=V+(Y-D),A=Math.floor(V*K),F=Math.max(A+1,Math.ceil(W*K));return F<=K?[[A,F]]:[[A,K],[0,F-K]]};M=(D,Y,V,W)=>{let A=[0,0,0,0],F=0;if($.flipY){let q=1-W;W=1-Y,Y=q}for(let[q,T]of G(D,V))for(let[I,_]of G(Y,W))F+=U(q,I,T,_,A);return A.map((q)=>q/Math.max(1,F))}}catch{}return W0.set($,M),M}function Z7($,J){let K=[],M=[],E=[],Q=[];$.updateMatrixWorld(!0);let N=new u1.Vector3;return $.traverse((B)=>{if(!B.isMesh)return;let U=B.geometry.index?B.geometry.toNonIndexed():B.geometry,G=B.material.uniforms||{},D=U.attributes.position,Y=U.attributes.color,V=U.attributes.uv,W=G.hasMap?.value>0.5?G.map.value:null,A=W?h5(W):null,F=G.tintColor?.value||{x:1,y:1,z:1},q=G.glow?.value||0,T=G.flood?.value;for(let I=0;I+2<D.count;I+=3){let _=[1,1,1,1];if(A&&V){let S=[V.getX(I),V.getX(I+1),V.getX(I+2)],j=[V.getY(I),V.getY(I+1),V.getY(I+2)];_=A(Math.min(...S),Math.min(...j),Math.max(...S)+0.0001,Math.max(...j)+0.0001)}for(let S=I;S<I+3;S++){N.fromBufferAttribute(D,S).applyMatrix4(B.matrixWorld),K.push(N.x,N.y,N.z);let j=Y?Y.getX(S):1,w=Y?Y.getY(S):1,z=Y?Y.getZ(S):1;M.push(j*F.x*_[0],w*F.y*_[1],z*F.z*_[2]);let t=T?.x>0?T.x*Math.exp(-Math.max(0,N.y-T.y)/T.z)*(0.3*j*F.x*_[0]+0.59*w*F.y*_[1]+0.11*z*F.z*_[2])*1.1:0;E.push(q*(1-_[3])+t),Q.push(J)}}}),{pos:K,col:M,glow:E,slots:Q}}function p5($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function X7($,J){let K=[],M=0;for(let Y of $){let V=Y.geometry;if(V.index)V=V.toNonIndexed();if(Y.matrix)V=V.clone().applyMatrix4(Y.matrix);if(!V.attributes.normal)V.computeVertexNormals();let W=V.attributes.position.array,A=V.attributes.normal.array,F=V.attributes.uv?.array,q=W.length/3;if(Y.uv){let[T,I,_,S]=Y.uv,j=new Float32Array(q*2);for(let w=0;w<q;w++){let z=F?Math.min(1,Math.max(0,F[2*w])):0.5,t=F?Math.min(1,Math.max(0,F[2*w+1])):0.5;j[2*w]=T+z*_,j[2*w+1]=I+(1-t)*S}F=j}K.push({part:Y,p:W,n:A,uv:F,count:q}),M+=q}let E=new Float32Array(M*3),Q=new Float32Array(M*3),N=new Float32Array(M*3),B=new Float32Array(M*2),U=0;for(let{part:Y,p:V,n:W,uv:A,count:F}of K){if(E.set(V,U*3),Q.set(W.length===V.length?W:W.subarray(0,V.length),U*3),Y.colors)N.set(Y.colors.length>F*3?Y.colors.slice(0,F*3):Y.colors,U*3);else{let[q,T,I]=p5(Y.color??16777215);for(let _=U*3,S=(U+F)*3;_<S;_+=3)N[_]=q,N[_+1]=T,N[_+2]=I}if(A)B.set(A.length>F*2?A.subarray(0,F*2):A,U*2);U+=F}let G=new u1.BufferGeometry;G.setAttribute("position",new u1.BufferAttribute(E,3)),G.setAttribute("normal",new u1.BufferAttribute(Q,3)),G.setAttribute("color",new u1.BufferAttribute(N,3)),G.setAttribute("uv",new u1.BufferAttribute(B,2)),G.computeBoundingSphere(),G.computeBoundingBox();let D=new u1.Mesh(G,J);return D.layers.enable(2),D}function K7($){let J=0;return $.traverse((K)=>{if(K.isMesh){let M=K.geometry;J+=(M.index?M.index.count:M.attributes.position.count)/3}}),J}function u8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let K=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let M of K){for(let E of Object.keys(M.uniforms||{}))if(E==="map"&&M.uniforms.map.value)M.uniforms.map.value.dispose();M.dispose()}})}function m5($,J,K,M,E=()=>{}){let Q=0,N=120,B=()=>{if(!Q)Q=setTimeout(()=>{Q=0,E()},N)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let U=new u1.Group;U.name="landmarks",$.add(U);let G=new u1.Frustum,D=new u1.Matrix4,Y=[];for(let X of i8){if(!X.load)continue;let H=J.find((p)=>p.campus===X.campus);if(!H)continue;let C=X.replaces.map((p)=>H.models.find((D1)=>D1.id===p)).filter(Boolean);if(X.replaces.length&&!C.length)continue;let d=X.clip&&H.models.find((p)=>p.id===X.clip.model);if(X.clip&&!d)continue;if(d&&!C.length)C.push(d);let y=new u1.Box3;if(C.length&&!X.at)for(let p of C)y.expandByPoint(new u1.Vector3(...p.bounds.slice(0,3))),y.expandByPoint(new u1.Vector3(...p.bounds.slice(3)));else{let[p,D1]=X.at,Q1=K(p,D1),H1=X.radius;y.set(new u1.Vector3(p-H1,Q1-1,D1-H1),new u1.Vector3(p+H1,Q1+H1*1.5,D1+H1))}let g=C[0],o=g?{origin:g.origin,bounds:g.bounds,ground:g.bounds[1],center:{x:(g.bounds[0]+g.bounds[3])/2,z:(g.bounds[2]+g.bounds[5])/2},size:{x:g.bounds[3]-g.bounds[0],y:g.bounds[4]-g.bounds[1],z:g.bounds[5]-g.bounds[2]}}:{origin:[X.at[0],K(...X.at),X.at[1]],bounds:y.min.toArray().concat(y.max.toArray()),ground:K(...X.at),center:{x:X.at[0],z:X.at[1]},size:{x:X.radius*2,y:X.radius*1.5,z:X.radius*2}};Y.push({spec:X,region:H,anchor:o,box:y,size:y.getSize(new u1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:Y.length,baked:null})}let V=Math.max(1,Y.length),W=new Uint8Array(V).fill(255),A=new u1.DataTexture(W,V,1,u1.RedFormat,u1.UnsignedByteType);A.needsUpdate=!0;let F=y5({batch:!0,flat:!0,side:u1.DoubleSide,snow:0.8,wet:0.4,hidden:A,hiddenCount:V}),q=new Map,T=!1;function I(X,H){return _(X,H?1:0)}function _(X,H){return j(X,H>=1?255:Math.round(Math.max(0,H)*127))}function S(X,H){return j(X,H<=0?255:H>=1?0:128+Math.round(H*126))}function j(X,H){if(W[X.slot]===H)return!1;return W[X.slot]=H,A.needsUpdate=!0,!0}function w(){for(let X of Y)if(X.target==="far"&&X.shown!=="far"&&(X.shown!==null||!X.hidden)&&X1(X))i(X,"far")}let z=260,t=new Set,u=0,X1=(X)=>{let H=q.get(X.spec.campus);return Boolean(X.baked&&H?.mesh&&!H.dirty&&H.mesh.parent)};function K1(X){let H=t.delete(X);X.fade=null;let C=X.built.get("prev");if(C&&X.shown!=="prev")X.built.delete("prev"),U.remove(C),u8(C),H=!0;for(let[d,y]of X.built){let g=d===X.shown,o=y.userData.fade?.value;if(y.visible!==g||o&&(o.x!==0||o.y!==1))H=!0;y.visible=g,o?.set(0,1)}return I(X,X.shown!=="far")||H}function h(X){u=0;for(let H of t){let C=H.fade;C.elapsed=(C.elapsed||0)+(C.last===void 0?0:Math.min(50,Math.max(0,X-C.last))),C.last=X;let d=Math.min(1,C.elapsed/C.duration);if(d>=1){if(K1(H),H.clipAfter)H.clipAfter=!1,J2(H);if(C.voxels||C.from!=="far"&&C.from!==null)B();continue}if(C.voxels){let g=C.voxels!=="near";for(let[o,p]of H.built)if(p.visible=o===C.to,o===C.to)p.userData.fade?.value.set(...g?[0,d]:[1-d,1]);if(C.to!=="far")I(H,!0);else if(g)S(H,d);else _(H,1-d);continue}let y=C.to==="far"?1-d:d;for(let[g,o]of H.built){let p=g===C.to?!0:g===C.from?!1:null;if(o.visible=p!==null,p!==null)o.userData.fade?.value.set(...p===(C.to!=="far")?[0,y]:[y,1])}if(C.to==="far"||C.from==="far")_(H,y);else I(H,!0)}if(M(),t.size)u=requestAnimationFrame(h)}function i(X,H){if(X.fade?.to===H)return;if(X.ahead===H)X.ahead=void 0,S1.delete(X);let C=X.fade?X.fade.to:X.shown;if(C===null&&X.hidden&&W[X.slot]===0&&X1(X))C="far";let d=X.fade?K1(X):!1,y=H==="far"?X1(X):X.built.has(H),g=C!==null&&(C==="far"?X1(X):X.built.has(C));if(H==="far"&&!y&&g){if(d)M();return}if(H==="far"&&!y&&C===null&&!X.hidden){if(d)M();return}if(C===null&&y&&s(X,H))return;if(X.shown=H,C===H||!y||!g){if(K1(X)||d)M();return}if(X.fade={from:C,to:H,start:performance.now(),duration:z},t.add(X),!u)u=requestAnimationFrame(h);if(H!=="far")B()}function s(X,H){if(X.hidden&&(X.spec.replaces.length||X.spec.clip))return!1;let C=X.region.architecture,d=new Set(X.spec.replaces.map((o)=>C.level(o))),y=!X.spec.replaces.length||X.spec.clip?"none":d.size===1?[...d][0]:null;if(!y){if(X.voxelTries=(X.voxelTries||0)+1,X.voxelTries>4)return!1;for(let o of X.spec.replaces)if(C.level(o)==="near")C.yieldTo(o);return clearTimeout(X.voxelTimer),X.voxelTimer=setTimeout(()=>{if(X.shown===null&&X.target===H&&!X.fade)i(X,H)},z+80),!0}X.voxelTries=0;let g=z;if(X.spec.clip)X.clipAfter=!0;else{for(let o of X.spec.replaces)C.replace(o,!0,g);X.hidden=!0}if(X.shown=H,X.fade={from:null,to:H,start:performance.now(),duration:g,voxels:y},t.add(X),!u)u=requestAnimationFrame(h);return B(),!0}function O(){T=!1;for(let[X,H]of q){if(!H.dirty)continue;H.dirty=!1;let C=Y.filter((Z1)=>Z1.spec.campus===X&&Z1.baked),d=C.reduce((Z1,c1)=>Z1+c1.baked.slots.length,0),y=new Float32Array(d*3),g=new Float32Array(d*3),o=new Float32Array(d),p=new Float32Array(d),D1=0;for(let Z1 of C)y.set(Z1.baked.pos,D1*3),g.set(Z1.baked.col,D1*3),o.set(Z1.baked.glow,D1),p.set(Z1.baked.slots,D1),D1+=Z1.baked.slots.length;let Q1=new u1.BufferGeometry;Q1.setAttribute("position",new u1.BufferAttribute(y,3)),Q1.setAttribute("color",new u1.BufferAttribute(g,3)),Q1.setAttribute("glowAmount",new u1.BufferAttribute(o,1)),Q1.setAttribute("slot",new u1.BufferAttribute(p,1)),Q1.setAttribute("normal",new u1.BufferAttribute(new Float32Array(d*3),3)),Q1.setAttribute("uv",new u1.BufferAttribute(new Float32Array(d*2),2));let H1=new u1.Box3;for(let Z1 of C)H1.union(Z1.baked.box);if(Q1.boundingBox=H1,Q1.boundingSphere=H1.isEmpty()?new u1.Sphere:H1.getBoundingSphere(new u1.Sphere),H.mesh)H.mesh.geometry.dispose(),H.mesh.geometry=Q1;else{H.mesh=new u1.Mesh(Q1,F),H.mesh.renderOrder=c8,H.mesh.layers.enable(2),H.mesh.userData.batch=X,H.mesh.frustumCulled=!0;let Z1=H.mesh;m8(Z1,()=>{U.add(Z1),w(),B(),M()})}}w(),B(),M()}function Y1(X,H){let C=Z7(H,X.slot);return C.box=v5(C.pos),C.textureSize=P2().textureSize,u8(H),C}function B1(X,H){X.baked=H?Y1(X,H):X.prebaked,X.prebaked=null;let C=q.get(X.spec.campus)||{mesh:null,dirty:!1};if(q.set(X.spec.campus,C),C.dirty=!0,!T)T=!0,setTimeout(O,120)}function N1(X,H,C=!1){let y=P2().textureSize,g=[];return g.fade={value:new u1.Vector2(0,1)},{THREE:u1,detail:H,budget:V0[H],anchor:X.anchor,ground:K,textureSize:y,paints:g,material:(o)=>y5({fade:g.fade,ground:X.anchor.ground,planSide:Math.min(X.anchor.size.x,X.anchor.size.z),...X.spec.floodlit?{flood:{strength:X.spec.floodlit,base:X.anchor.ground,reach:X.spec.floodReach}}:{},...o}),merge:X7,dispose:u8,canvas(o,p,D1){let Q1=Math.min(1,y/Math.max(o,p)),H1=document.createElement("canvas");H1.width=Math.max(1,Math.round(o*Q1)),H1.height=Math.max(1,Math.round(p*Q1));let Z1=H1.getContext("2d",C?{willReadFrequently:!0}:void 0);Z1.scale(Q1,Q1);for(let r1 of[D1].flat())g.push({c:Z1,draw:r1,args:[o,p]});let c1=new u1.CanvasTexture(H1);return g.textures=[...g.textures||[],c1],c1.flipY=!1,c1.anisotropy=4,c1.wrapS=c1.wrapT=u1.RepeatWrapping,c1}}}let G1=null;function U1(X,H,C=!1){let d=C?"far":H,y=P2().textureSize,g=X.prebuilt.get(d);if(g){if(X.prebuilt.delete(d),g.textureSize===y)return g.object;u8(g.object)}if(G1)return null;try{let o=N1(X,H,C),p=X.module.build(o);p.userData.fade=o.paints.fade;let D1=K7(p);if(D1>V0[H])console.warn("Landmark",X.spec.id,"detail",H,"uses",D1,"triangles (budget",V0[H]+")");let Q1=[...o.paints];if(C)for(let H1 of o.paints.textures||[])Q1.push(()=>h5(H1));if(!Q1.length)return p;return G1={entry:X,key:d,object:p,steps:Q1,textures:o.paints.textures||[],textureSize:y,bake:C},null}catch(o){return console.error("Landmark",X.spec.id,o),X.failed=Date.now()+60000,null}}function V1(X=8){let H=G1,C=performance.now(),d=C+X;try{do{if(H.ops){if(H.at=f5(H.ops.c,H.ops.list,H.at,d),H.at<H.ops.list.length)break;H.ops=null;continue}if(performance.now()>Math.max(C+3,d-5))break;let y=H.steps.shift();if(typeof y==="function"){y();continue}let g=b5(y.c,y.draw,y.args);if(g)H.ops={c:y.c,list:g},H.at=0;else y.draw(y.c,...y.args)}while((H.steps.length||H.ops)&&performance.now()<d)}catch(y){return console.error("Landmark",H.entry.spec.id,y),H.entry.failed=Date.now()+60000,G1=null,u8(H.object),!0}if(H.steps.length||H.ops)return!1;for(let y of H.textures)y.needsUpdate=!0;return G1=null,H.entry.prebuilt.set(H.key,{object:H.object,textureSize:H.textureSize}),!0}let v1=(X)=>X.prebaked?.textureSize===P2().textureSize,k1=(X,H,C)=>{let d=P2().textureSize;if(C)return X.baked?.textureSize===d;return(X.pending.get(H)||X.built.get(H))?.userData.textureSize===d};function q1(X,H,C){let d=C?"far":H;if(X.target=d,X.shown===d&&k1(X,H,C))return;if(C){if(!k1(X,0,!0))if(v1(X))B1(X,null);else{let y=U1(X,0,!0);if(!y)return;B1(X,y)}i(X,"far")}else if(!k1(X,H,!1)){let y=U1(X,H);if(!y)return;if(Z2(X,H,y),X.shown===null&&!X.baked)return;if(X.shown===null)i(X,"far")}else if(X.built.has(H))i(X,H);J2(X)}function Z2(X,H,C,d=!1){C.userData.textureSize=P2().textureSize,C.name=X.spec.id,C.traverse((y)=>{if(y.isMesh){if(!y.userData.noShadow)y.layers.enable(2);if(y.userData.landmark=X,!y.material.transparent)y.renderOrder=c8}}),X.pending.set(H,C),m8(C,()=>{if(X.pending.get(H)!==C){u8(C);return}X.pending.delete(H);let y=X.built.get(H);if(y&&X.target!==H&&(X.shown===H||X.fade?.from===H||X.fade?.to===H)){u8(C);return}if(y){if(X.fade)K1(X);if(X.shown===H&&X.target===H){let g=X.built.get("prev");if(g)U.remove(g),u8(g);X.built.set("prev",y),X.shown="prev"}else U.remove(y),u8(y)}if(X.built.set(H,C),C.visible=!1,U.add(C),d&&X.target!==H){X.ahead=H,S1.add(X);return}if(X.target===H){if(y&&X.shown===H)X.shown=null;i(X,H),J2(X)}B(),M()})}function J2(X){if(X.hidden||X.shown===null||X.clipAfter)return;X.hidden=!0;for(let H of X.spec.replaces)X.region.architecture.replace(H,!0);if(X.spec.clip){let H=X.anchor.ground;X.clipBoxes??=X.spec.clip.boxes.map(([C,d,y,g,o,p])=>[C,d+H,y,g,o+H,p]),X.region.architecture.clip(X.spec.clip.model,X.clipBoxes,!0)}B()}let Y2=new Map,T1=0,L1=!1,k=0,W1=250,C1=new u1.Matrix4,w1=0,p1=()=>L1&&performance.now()-k<W1,m1=globalThis.requestIdleCallback?(X)=>requestIdleCallback(X,{timeout:250}):(X)=>setTimeout(X,30);function e(X){if(T1=0,G1){let C=!p1()&&X?.timeRemaining?Math.min(40,Math.max(8,X.timeRemaining())):8;if(V1(C)){if(b)f(...b)}if(!T1&&(G1||Y2.size||!b1))T1=m1(e);return}let H=null;for(let[C,d]of Y2)if(!H||d.priority>H[1].priority)H=[C,d];if(!H){if(p1()){T1=setTimeout(e,Math.max(40,W1-(performance.now()-k)));return}if($1())T1=m1(e);return}if(p1()&&!H[0].prebuilt.has(H[1].far?"far":H[1].detail)&&!k1(H[0],H[1].detail,H[1].far)&&!(H[1].far&&v1(H[0]))){T1=setTimeout(e,Math.max(40,W1-(performance.now()-k)));return}if(Y2.delete(H[0]),q1(H[0],H[1].detail,H[1].far),Y2.size||G1||!b1)T1=m1(e)}let S1=new Set,b1=!1,f1=!1,K2=new u1.Ray,r=new u1.Vector3;function $1(){if(b1||!b||G1)return!1;let X=P2(),H=X.textureSize,C=X.landmarkAhead??0,d=Math.min(X.landmarkDetail,1),y=b[0];K2.origin.setFromMatrixPosition(y.matrixWorld),y.getWorldDirection(K2.direction);let g=Y.filter((Z1)=>!(Date.now()<Z1.failed)&&!Z1.loading).map((Z1)=>[Math.sqrt(K2.distanceSqToPoint(Z1.box.getCenter(r))),Z1]),o=g.sort((Z1,c1)=>Z1[0]-c1[0]).map((Z1)=>Z1[1]),p=g.map(([Z1,c1])=>[Z1/Math.max(c1.size,1),c1]).sort((Z1,c1)=>Z1[0]-c1[0]).slice(0,C).map((Z1)=>Z1[1]);if(S1.size>C){let Z1=null,c1=-1;for(let r1 of S1){let n1=r1.ahead;if(p.includes(r1)||r1.target===n1||r1.shown===n1||r1.fade?.to===n1||r1.fade?.from===n1)continue;let A2=K2.distanceSqToPoint(r1.box.getCenter(r));if(A2>c1)c1=A2,Z1=r1}if(Z1){let r1=Z1.built.get(Z1.ahead);if(r1)U.remove(r1),u8(r1),Z1.built.delete(Z1.ahead);Z1.ahead=void 0,S1.delete(Z1)}}let D1=o.find((Z1)=>Z1.baked?.textureSize!==H&&Z1.prebaked?.textureSize!==H),Q1=p.find((Z1)=>!Z1.built.has(d)&&!Z1.pending.has(d));f1=!f1;let H1=Q1&&(f1||!D1)?Q1:D1;if(H1){if(!H1.module)return H1.loading=!0,H1.spec.load().then((Z1)=>{if(H1.module=Z1.default,H1.loading=!1,!T1)T1=m1(e)}).catch((Z1)=>{H1.loading=!1,H1.failed=Date.now()+30000,console.warn("Landmark module",H1.spec.id,Z1)}),!0;if(H1===D1){let Z1=U1(H1,0,!0);if(Z1)H1.prebaked=Y1(H1,Z1)}else{let Z1=U1(H1,d);if(Z1)Z2(H1,d,Z1,!0)}return!0}return b1=!0,!1}function P(X,H,C,d){if(k1(X,H,C)||C&&v1(X)){Y2.delete(X),q1(X,H,C);return}if(X.shown===null&&X.hidden&&!X.fade){let y=[...X.built.keys()].filter((o)=>o!=="prev").sort((o,p)=>Math.abs(o-H)-Math.abs(p-H)),g=C&&X1(X)?"far":y.length?y[0]:X1(X)?"far":null;if(g!==null)X.target=g,i(X,g)}if(Y2.set(X,{detail:H,far:C,priority:d}),!T1)T1=m1(e)}function x(X){if(X.shown===null)return;X.target=null;let H=t.delete(X);X.fade=null;for(let C of X.built.values())H||=C.visible,C.visible=!1,C.userData.fade?.value.set(0,1);if(X.baked)H=I(X,!1)||H;if(X.shown=null,H)M()}let b=null;function f(X,H,C){if(b=[X,H,C],!C1.equals(X.matrixWorld)||X.zoom!==w1)C1.copy(X.matrixWorld),w1=X.zoom,k=performance.now(),b1=!1;D.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),G.setFromProjectionMatrix(D);let d=P2();for(let y of Y){if(!G.intersectsBox(y.box)){Y2.delete(y),x(y);continue}let g=y.size*H.clientHeight/C,o=y.target??y.shown,p=o!==null&&o!=="far",D1=g<=(p?138.5:140),Q1=Math.min(d.landmarkDetail,g>(o===2?515:520)?2:g>(p?138.5:140)?1:0);if(y.module){P(y,Q1,D1,g);continue}if(y.loading||Date.now()<y.failed)continue;y.loading=!0,y.spec.load().then((H1)=>{if(y.module=H1.default,y.loading=!1,b)f(...b)}).catch((H1)=>{y.loading=!1,y.failed=Date.now()+30000,console.warn("Landmark module",y.spec.id,H1)})}if(!T1&&!b1)T1=m1(e)}$8(()=>{let X=P2();b1=!1;for(let H of Y){for(let[C,d]of H.built)if(C>X.landmarkDetail){if(U.remove(d),u8(d),H.built.delete(C),H.shown===C)H.shown=null}for(let C of H.pending.keys())if(C>X.landmarkDetail)H.pending.delete(C)}if(b)f(...b)});let l=new WeakMap;return{update:f,motion(X){if(L1=X,!X&&!T1&&(Y2.size||G1||!b1))T1=m1(e)},bakes(){let X=0,H=new Set,C=[];for(let d of S1){let y=X;d.built.get(d.ahead)?.traverse((g)=>{if(!g.isMesh)return;if(!H.has(g.geometry)){H.add(g.geometry);for(let p of Object.values(g.geometry.attributes))X+=p.array.byteLength;X+=g.geometry.index?.array.byteLength||0}let o=g.material.uniforms?.map?.value;if(o?.image&&!H.has(o))H.add(o),X+=o.image.width*o.image.height*4}),C.push(d.spec.id+":"+((X-y)/1e6).toFixed(1))}return{done:b1,ahead:S1.size,aheadMB:+(X/1e6).toFixed(1),list:C.join(" "),prebaked:Y.filter((d)=>d.prebaked).length,baked:Y.filter((d)=>d.baked).length,total:Y.length,queued:Y2.size,painting:Boolean(G1)}},state(){let X=b;if(!X)return[];return Y.filter((H)=>G.intersectsBox(H.box)).map((H)=>({id:H.spec.id,shown:H.shown,pixels:Math.round(H.size*X[1].clientHeight/X[2]),queued:Y2.has(H),built:[...H.built.keys()],painting:G1?.entry===H,hidden:H.hidden,batch:W[H.slot],fade:H.fade&&[H.fade.from,H.fade.to,H.fade.voxels||""].join(">"),levels:H.spec.replaces.map((C)=>H.region.architecture.level?.(C)).join(","),target:H.target,prebaked:Boolean(H.prebaked)}))},top(X){let H=Y.find((d)=>d.spec.place===X||d.spec.replaces.includes(X)||d.spec.clip?.model===X),C=H&&[...H.built.values()].find((d)=>d.visible);if(!C)return null;if(!l.has(C))l.set(C,new u1.Box3().setFromObject(C).max.y);return l.get(C)},pick(X){let H=X.intersectObjects(U.children.filter((C)=>C.visible),!0);for(let C of H){let d=C.object.userData.landmark;if(C.object.userData.batch){if(d=Y[C.object.geometry.attributes.slot.getX(C.face.a)],!d||W[d.slot])continue}if(!d)continue;let y=d.spec.place||d.spec.replaces[0]||d.spec.clip?.model;if(y)return{id:y,distance:C.distance}}},group:U}}import*as o1 from"three";var c5=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var G0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],A3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],d5=800,f3=c8+0.25,l5=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),L8={...P1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},y3=1.3,o5=Math.log(1.15),U0=`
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
}`;async function Q7($){let J=await f2("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function B7($,J,K){let M=J.templates[K],Q=M.vertexCount,N=M.vertexOffset*16,B=new DataView($),U=new Float32Array(Q*3),G=new Int8Array(Q*3),D=new Uint16Array(Q*2),Y=new Uint8Array(Q),V=new Uint8Array(Q),W=new Uint8Array(Q);for(let F=0;F<Q;F++){let q=N+F*16;for(let T=0;T<3;T++)U[3*F+T]=B.getInt16(q+2*T,!0)/64,G[3*F+T]=B.getInt8(q+6+T);Y[F]=B.getUint8(q+9),D[2*F]=B.getUint16(q+10,!0),D[2*F+1]=B.getUint16(q+12,!0),V[F]=B.getUint8(q+14),W[F]=B.getUint8(q+15)}let A=new o1.BufferGeometry;return A.setAttribute("position",new o1.BufferAttribute(U,3)),A.setAttribute("normal",new o1.BufferAttribute(G,3,!0)),A.setAttribute("uv",new o1.BufferAttribute(D,2,!0)),A.setAttribute("kind",new o1.BufferAttribute(Y,1)),A.setAttribute("drop",new o1.BufferAttribute(V,1)),A.setAttribute("ao",new o1.BufferAttribute(W,1)),A.setIndex(new o1.BufferAttribute(new Uint16Array($,J.vertexBytes+M.indexOffset*2,M.indexCount),1)),A}function H7($){let J=$.attributes.kind.array,K=$.attributes.position.array,M=$.index.array,E=[],Q=[];for(let W=0;W<J.length;W++)if(J[W]===2)Q.push(W);for(let W=0;W<M.length;W+=3)if(J[M[W]]===4)E.push(M[W],M[W+1],M[W+2]);if(Q.length<8)return null;let N=0,B=0,U=Q[0],G=Q[0];for(let W of Q){if(N+=K[W*3],B+=K[W*3+2],K[W*3+1]>K[U*3+1])U=W;if(K[W*3+1]<K[G*3+1])G=W}N/=Q.length,B/=Q.length;let D=[,,,,,,].fill(-1),Y=[,,,,,,].fill(-1);for(let W of Q){if(W===U||W===G)continue;let A=K[W*3]-N,F=K[W*3+2]-B,q=A*A+F*F,T=Math.floor((Math.atan2(F,A)/Math.PI+1)*3)%6;if(q>Y[T])Y[T]=q,D[T]=W}let V=D.filter((W)=>W>=0);if(V.length<3)return null;for(let W=0;W<V.length;W++){let A=V[W],F=V[(W+1)%V.length];E.push(U,A,F,G,F,A)}return E}function N7($,J,K){let Q=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],N=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],B=[150,170,230,230,170,150],U=[0.5,0.75,0.5,0.6666666666666666],G=[],D=[],Y=[],V=[],W=[],A=[],F=[],q=[];for(let _ of $){let S=0,j=Math.abs(Math.sin(_[0][0]*12.9898+_[0][1]*78.233)*43758.5453)%1;for(let w=0;w<_.length;w++){let[z,t]=_[w],[u,X1]=_[Math.max(0,w-1)],[K1,h]=_[Math.min(_.length-1,w+1)],i=K1-u,s=h-X1,O=Math.hypot(i,s)||1;if(i/=O,s/=O,w)S+=Math.hypot(z-u,t-X1);let Y1=s,B1=-i,N1=J(z,t),G1=U[0]+(U[1]-U[0])*Math.abs(S/4%2-1),U1=G.length/3;if(Q.forEach(([V1,v1],k1)=>{G.push(z+Y1*V1,N1+v1,t+B1*V1),D.push(Math.round(Y1*N[k1][0]*127),Math.round(N[k1][1]*127),Math.round(B1*N[k1][0]*127)),Y.push(Math.round(G1*65535),Math.round((U[2]+(U[3]-U[2])*k1/5)*65535)),V.push(2),W.push(0),A.push(B[k1]),F.push(6,j,1)}),w)for(let V1=0;V1<5;V1++){let v1=U1-6+V1,k1=U1+V1;q.push(v1,k1,v1+1,v1+1,k1,k1+1)}}}let T=new o1.BufferGeometry;T.setAttribute("position",new o1.BufferAttribute(new Float32Array(G),3)),T.setAttribute("normal",new o1.BufferAttribute(new Int8Array(D),3,!0)),T.setAttribute("uv",new o1.BufferAttribute(new Uint16Array(Y),2,!0)),T.setAttribute("kind",new o1.BufferAttribute(new Uint8Array(V),1)),T.setAttribute("drop",new o1.BufferAttribute(new Uint8Array(W),1)),T.setAttribute("ao",new o1.BufferAttribute(new Uint8Array(A),1)),T.setAttribute("treeInfo",new o1.BufferAttribute(new Float32Array(F),3)),T.setIndex(new o1.BufferAttribute(new Uint32Array(q),1)),T.computeBoundingSphere();let I=new o1.Mesh(T,K);return I.renderOrder=f3,I.layers.enable(3),I}function I0($,J,K,M,E,Q,N=new Set,B=[]){let U=new o1.Group;$.add(U);let G=new Set(c5.map(([r,$1])=>r+","+$1)),D=(r)=>u5.some(([$1,P,x])=>(r[1]-$1)**2+(r[2]-P)**2<x*x),Y=[],V=[];J.forEach((r,$1)=>{if(!G.has(r[1]+","+r[2])&&!D(r)&&!N.has(r))Y.push(r),V.push(Number(E[$1])||0)});let W=new Uint8Array(Y.length),A=new Uint8Array(Y.length),F=new o1.ShaderMaterial({uniforms:L8,vertexShader:U0,fragmentShader:D0,side:o1.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:o1.EqualDepth,depthWrite:!1}),q=new o1.ShaderMaterial({uniforms:L8,vertexShader:U0,fragmentShader:D0,side:o1.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),T=new o1.ShaderMaterial({uniforms:L8,vertexShader:U0,fragmentShader:D0,side:o1.DoubleSide}),I=new o1.Object3D,_=new Map,S=new Map,j=!1,w,z=A3[P2().treeDetail]||A3[2],t=[],u=!1,X1=null,K1=0,h=null,i=!1,s=()=>!P2().treeDetail;L8.treeClumps.value=s()?0:1;let O=new Set,Y1=0,B1=0,N1=0,G1=0,U1=new Map,V1=new Float32Array(Y.length),v1=(r)=>Math.abs(Math.round(r[1]*7+r[2]*13))%2,k1=(r)=>Math.abs(Math.sin(r[1]*12.9898+r[2]*78.233)*43758.5453)%1,q1=(r)=>{let[,$1,P,x]=r;return I.position.set($1,M($1,P),P),I.rotation.set(0,Math.abs($1*19+P*37)%6.28,0),I.scale.setScalar(x),I.updateMatrix(),I.matrix};function Z2(r){let $1=V[r];return $1===1?5:$1===2?7:$1===3?4:$1===4?2:$1===5?9:0}let J2=f8.then(()=>Promise.all([Q7("trees-species.bin.gz"),f2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((r)=>r.ok?r.json():null).catch(()=>null),F8(()=>e2("art/3d/tree-atlas.webp")),r8()])).then(([r,$1,P,x])=>{x.flipY=!1,x.anisotropy=4,x.generateMipmaps=!0,x.minFilter=o1.LinearMipmapLinearFilter,L8.treeAtlas.value=x,L8.treeBark.value=$1.barkCells.map((g)=>new o1.Vector4(...g));let b=new Map;J.forEach((g,o)=>b.set(g,o)),Y.forEach((g,o)=>{let p=P?.species?.[b.get(g)];W[o]=p===void 0?Z2(o):parseInt(p,36),A[o]=P?.paint?.[b.get(g)]==="1"?16:0;let D1=P?.scale?.[b.get(g)];if(D1)Y[o]=[g[0],g[1],g[2],D1]});let f=Y.map((g)=>g[3]).sort((g,o)=>g-o),l=f[f.length>>1]||1;Y.forEach((g,o)=>{let p=Math.abs(Math.sin(g[1]*39.3468+g[2]*11.135)*24634.6345)%1;V1[o]=Math.min(1.1,Math.max(0.93,Math.sqrt(g[3]/l)))*(0.97+0.15*p)});let X=new Map,H=(g)=>{if(!X.has(g))X.set(g,B7(r,$1,g));return X.get(g)},C=(g,o)=>{let p=0,D1=0,Q1=0,H1=g.map((l2)=>{let v2=H(G0[W[l2]]+(o?"-farlow-":"-far-")+v1(Y[l2]));return p+=v2.attributes.position.count,D1+=v2.index.count,v2.userData.coarse??=H7(v2)||Array.from(v2.index.array),Q1+=v2.userData.coarse.length,v2}),Z1=new Float32Array(p*3),c1=new Int8Array(p*3),r1=new Uint16Array(p*2),n1=new Uint8Array(p),A2=new Uint8Array(p),O1=new Uint8Array(p),_1=new Float32Array(p*3),M2=new Uint32Array(D1),y2=new Uint32Array(Q1),x2=new Map,F2=0,M8=0,Q2=0;g.forEach((l2,v2)=>{let z2=H1[v2],B8=z2.attributes.position.count,X2=q1(Y[l2]).elements,h2=z2.attributes.position.array,c2=z2.attributes.normal.array,k8=W[l2],w8=k1(Y[l2]);for(let p2=0,$2=3*F2;p2<B8;p2++,$2+=3){let G8=h2[3*p2],d2=h2[3*p2+1],R8=h2[3*p2+2];Z1[$2]=X2[0]*G8+X2[4]*d2+X2[8]*R8+X2[12],Z1[$2+1]=X2[1]*G8+X2[5]*d2+X2[9]*R8+X2[13],Z1[$2+2]=X2[2]*G8+X2[6]*d2+X2[10]*R8+X2[14];let _8=c2[3*p2],H8=c2[3*p2+1],i2=c2[3*p2+2],E8=X2[0]*_8+X2[4]*H8+X2[8]*i2,q8=X2[1]*_8+X2[5]*H8+X2[9]*i2,J1=X2[2]*_8+X2[6]*H8+X2[10]*i2,M1=127/(Math.hypot(E8,q8,J1)||1);c1[$2]=Math.round(E8*M1),c1[$2+1]=Math.round(q8*M1),c1[$2+2]=Math.round(J1*M1),_1[$2]=k8,_1[$2+1]=w8,_1[$2+2]=1}r1.set(z2.attributes.uv.array,F2*2),n1.set(z2.attributes.kind.array,F2),A2.set(z2.attributes.drop.array,F2),O1.set(z2.attributes.ao.array,F2);for(let p2=0;p2<z2.index.count;p2++)M2[M8+p2]=z2.index.array[p2]+F2;for(let p2 of z2.userData.coarse)y2[Q2++]=p2+F2;x2.set(l2,{start:F2,count:B8,template:z2}),F2+=B8,M8+=z2.index.count});let w2=new o1.BufferGeometry;w2.setAttribute("position",new o1.BufferAttribute(Z1,3)),w2.setAttribute("normal",new o1.BufferAttribute(c1,3,!0)),w2.setAttribute("uv",new o1.BufferAttribute(r1,2,!0)),w2.setAttribute("kind",new o1.BufferAttribute(n1,1)),w2.setAttribute("drop",new o1.BufferAttribute(A2,1)),w2.setAttribute("ao",new o1.BufferAttribute(O1,1)),w2.setAttribute("treeInfo",new o1.BufferAttribute(_1,3)),w2.setIndex(new o1.BufferAttribute(M2,1));let j2=new o1.Mesh(w2,T);j2.renderOrder=f3,j2.layers.enable(3),j2.userData.full=w2.index,j2.userData.coarse=new o1.BufferAttribute(y2,1),w2.computeBoundingSphere();for(let l2 of x2.values())l2.mesh=j2;return{mesh:j2,refs:x2}},d=()=>{let g=new Map;return Y.forEach((o,p)=>{let D1=[Math.floor(o[1]/d5),Math.floor(o[2]/d5)].join("/");if(!g.has(D1))g.set(D1,[]);g.get(D1).push(p)}),[...g.values()]},y=(g,o)=>{for(let p of t)U.remove(p),p.geometry.dispose();t=[],_.clear(),u=o,X1=null;for(let{mesh:p,refs:D1}of g){if(i)p.geometry.setIndex(p.userData.coarse);U.add(p),t.push(p);for(let[Q1,H1]of D1)_.set(Q1,H1)}for(let p of L1)Y2(p,!1);for(let p of O)if(U1.has(p))p1(p,U1.get(p));else Y2(p,!1)};if(h=(g,o=!1)=>{let p=++K1,D1=d();if(!o){y(D1.map((Z1)=>C(Z1,g)),g);return}let Q1=[];X1=g;let H1=()=>{if(p!==K1){for(let Z1 of Q1)Z1.mesh.geometry.dispose();return}if(Q1.push(C(D1[Q1.length],g)),Q1.length<D1.length){l5(H1);return}y(Q1,g),K()};l5(H1)},h(s()),B.length)U.add(N7(B,M,T));for(let g of G0)for(let o of[0,1]){let p=g+"-near-"+o,D1=H(p).clone();D1.setAttribute("treeInfo",new o1.InstancedBufferAttribute(new Float32Array(Math.max(3*A3[2].count,z.count)*3),3));let Q1=new o1.InstancedMesh(D1,F,Math.max(3*A3[2].count,z.count));Q1.renderOrder=f3,Q1.layers.enable(3),Q1.count=0,Q1.frustumCulled=!1;let H1=new o1.InstancedMesh(D1,q,Q1.instanceMatrix.count);H1.instanceMatrix=Q1.instanceMatrix,H1.renderOrder=f3-0.01,H1.layers.enable(3),H1.count=0,H1.visible=!1,H1.frustumCulled=!1,Q1.userData.pre=H1,U.add(H1,Q1),S.set(p,Q1)}if(j=!0,K(),Q?.(),T1)W1(T1);if(w)m1(...w)}).catch((r)=>console.warn("Trees",r));function Y2(r,$1){let{mesh:P,start:x,count:b}=_.get(r),f=P.geometry.attributes.kind,l=_.get(r).kinds??=f.array.slice(x,x+b);if($1)f.array.set(l,x);else f.array.fill(9,x,x+b);f.addUpdateRange(x,b),f.needsUpdate=!0}let T1=null,L1=new Set,k=(r)=>{let $1=r[1]-T1.x,P=r[2]-T1.z,x=$1*T1.dx+P*T1.dz;return x>-(T1.back??T1.r)&&x<T1.length&&Math.abs($1*T1.dz-P*T1.dx)<T1.r+3.4*r[3]};function W1(r){if(T1=r,!j)return;for(let $1 of L1)if(!O.has($1))Y2($1,!0);if(L1=new Set,T1)Y.forEach(($1,P)=>{if(k($1)){if(L1.add(P),!O.has(P))Y2(P,!1)}});if(Y1=0,w)m1(...w);K()}let C1=(r)=>Math.max(1,Math.round(z.span*V1[r])),w1=1.24;function p1(r,$1){let{mesh:P,start:x,count:b}=_.get(r),f=P.geometry.attributes.treeInfo,l=$1?-$1:1;for(let X=x;X<x+b;X++)f.array[3*X+2]=l;f.addUpdateRange(3*x,3*b),f.needsUpdate=!0}function m1(r,$1,P=w?.[2]){if(w=[r.clone(),$1,P],!j)return;let{flat:x,radius:b}=z,f=P?Math.sin(P.azimuth):0,l=P?Math.cos(P.azimuth):0,X=P?Math.sin(P.pitch):1,H=P?Math.cos(P.pitch):0,C=P&&!x?(O1)=>{let _1=O1[1]-r.x,M2=O1[2]-r.z;return Math.hypot(_1*l-M2*f,(_1*f+M2*l)*X-5.5*O1[3]*H)}:(O1)=>Math.hypot(O1[1]-r.x,O1[2]-r.z),d=12+0.2*$1,y=$1*(P?.aspect||1)/2,g=$1/2,o=P&&!x?(O1)=>{let _1=O1[1]-r.x,M2=O1[2]-r.z;return Math.max(0,Math.abs(_1*l-M2*f)-y,Math.abs((_1*f+M2*l)*X-5.5*O1[3]*H)-g)}:()=>0,p=z.span*w1*y3,D1=x?()=>$1<=z.span:(O1)=>$1<p*(O.has(O1)?1.5:1.25),Q1=P?.aspect||1,H1=P&&!x?(O1)=>{let _1=O1[1]-r.x,M2=O1[2]-r.z;return Math.max(Math.abs(_1*l-M2*f)/Q1,Math.abs((_1*f+M2*l)*X-5.5*O1[3]*H))}:C,Z1=Y.map((O1,_1)=>[x?C(O1):H1(O1),_1,o(O1)]).filter(([O1,_1,M2])=>!L1.has(_1)&&D1(_1)&&(!x||O1<b)&&M2<(O.has(_1)?2*d:d)).sort((O1,_1)=>O.has(_1[1])-O.has(O1[1])||O1[0]-_1[0]),c1=Z1.filter((O1)=>O1[2]===0);N1=c1.length,Z1.length=Math.min(Z1.length,3*z.count);let r1=(O1)=>(O1[1]-r.x)*f+(O1[2]-r.z)*l;Z1.sort(P&&!x?(O1,_1)=>r1(Y[_1[1]])-r1(Y[O1[1]]):(O1,_1)=>O1[0]-_1[0]);let n1=new Set(Z1.map(([,O1])=>O1));if(!x){let O1=Math.exp(Math.round(Math.log($1)/o5)*o5),_1=L8.treeShadowSpan.value;if(O1!==_1){let M2=(y2)=>[...U1.values()].some((x2)=>y2>x2&&y2<x2*y3);if(L8.treeShadowSpan.value=O1,M2(_1)||M2(O1))B1++,K()}}if(Math.abs($1-Y1)<Y1*0.12&&n1.size===O.size&&[...n1].every((O1)=>O.has(O1)))return;for(let O1 of O)if(!n1.has(O1)){if(U1.has(O1))p1(O1,0),U1.delete(O1);Y2(O1,!L1.has(O1))}for(let O1 of S.values())O1.count=0,O1.visible=!1;let A2=new Set;for(let[O1,_1]of Z1){let M2=Y[_1],y2=S.get(G0[W[_1]]+"-near-"+v1(M2)),x2=y2.geometry.attributes.treeInfo;if(y2.count>=y2.instanceMatrix.count)continue;let F2=z.detail;if(x){if(!O.has(_1))Y2(_1,!1)}else{let M8=C1(_1),Q2=O.has(_1)?U1.get(_1):void 0,w2=Math.max(1,Math.floor($1/y3)),j2=Q2??M8;if(Q2===void 0&&w2<M8&&Y1>0)j2=w2,e.add(_1);if(U1.get(_1)!==j2)p1(_1,j2),U1.set(_1,j2);F2+=2+j2,S1.set(_1,[y2,y2.count])}y2.visible=!0,A2.add(_1),x2.setXYZ(y2.count,W[_1]+A[_1],k1(M2),F2),x2.needsUpdate=!0,y2.setMatrixAt(y2.count++,q1(M2)),y2.instanceMatrix.needsUpdate=!0}for(let O1 of O)if(!A2.has(O1)&&n1.has(O1)){if(U1.has(O1))p1(O1,0),U1.delete(O1);Y2(O1,!0)}for(let O1 of S.values())O1.userData.pre.count=O1.count,O1.userData.pre.visible=O1.visible;if(G1=c1.filter((O1)=>!A2.has(O1[1])).length,O=A2,Y1=$1,B1++,K(),e.size&&!f1)f1=setTimeout(K2,b1)}let e=new Set,S1=new Map,b1=60,f1=0;function K2(){f1=0;let r=w?.[1];for(let $1 of e){let P=S1.get($1);if(!O.has($1)||!P||!r){e.delete($1);continue}let x=C1($1),b=U1.get($1)??x,f=b>=r?x:Math.min(x,Math.max(b+1,Math.round(b*1.04)));if(f>=x)f=x,e.delete($1);p1($1,f),U1.set($1,f);let[l,X]=P,H=l.geometry.attributes.treeInfo;H.setZ(X,z.detail+2+f),H.needsUpdate=!0}if(e.size)f1=setTimeout(K2,b1);else B1++;K()}if($8((r,$1)=>{z=A3[$1.treeDetail]||A3[2],Y1=0,L8.treeClumps.value=$1.treeDetail>0?1:0;let P=!$1.treeDetail;if(h){if(P===u)K1++,X1=null;else if(P!==X1)h(P,!0)}if(w)m1(...w)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:L8,stats:()=>({kept:Y.length,shown:O.size,wanted:N1,hullIn:G1,rising:e.size,fading:U1.size,shadowSpan:L8.treeShadowSpan.value,c:[...U1.values()].sort((r,$1)=>r-$1)})};return{group:U,update:m1,get version(){return B1},loaded:J2.then(()=>{},()=>{}),coarse(r){if(r===i)return;i=r;for(let $1 of t)$1.geometry.setIndex(r?$1.userData.coarse:$1.userData.full)},cut(r){if(r!==T1&&(r||T1))W1(r)},season(r,$1){if($1!==void 0)L8.treeDay.value=$1},renderShadow(r,$1,P){if(!j)return;let x=P.layers.mask,b=$1.background,f=r.autoClear;L8.treeDepth.value=1,P.layers.set(3),$1.background=null,r.autoClear=!1,r.render($1,P),L8.treeDepth.value=0,P.layers.mask=x,$1.background=b,r.autoClear=f}}}var n5=()=>n2.tier!=="low",V7="2",u3=new Map;function W7($,J){if(!u3.has($))u3.set($,f2($+"facade-layout.json"+i5(J),{tries:3}).catch((K)=>{throw u3.delete($),K}));return u3.get($)}var i5=($)=>($?$+"&":"?")+"atlas="+V7;async function A0($,J,K,M){let E=["colour"+K,"mask"+K,...$.includes("tsinghua")?[]:["sky"]],[Q,...N]=await Promise.all([W7($,J),...E.map((B)=>F8(()=>e2($+"facade-"+B+".webp"+i5(J),{priority:M}),{tries:3}))]);for(let B of N)B.anisotropy=4;return{textures:N,layout:Q}}var s5="orbit-worker.js?v=overview11";async function L0($,J){let K=globalThis.campusWorkers?.pop()||null;if(!K&&typeof Worker==="function")K=new Worker(s5),K.onerror=(Y)=>{Y.preventDefault?.(),K.failed=!0};let M=await J,E=M.geometryRevision?"?v="+encodeURIComponent(M.geometryRevision):"",Q=$+"campus.bin.gz"+E,N=()=>f2(Q,{read:"blob",options:{cache:"reload"},tries:3}),B=V3($+"campus-first.bin.gz"),U=f2(B||Q,{read:"blob",fetcher:X8}).then((Y)=>({blob:Y}),(Y)=>({error:Y}));return{catalog:M,geometry:U,appearance:()=>A0($,E,"-preview").then((Y)=>({atlas:Y,full:!1}),()=>A0($,E,"").then((Y)=>({atlas:Y,full:!0}))).catch((Y)=>{return console.warn("Building appearance",$,Y),null}),revision:E,reload:N,full:B?()=>f2(Q,{read:"blob",tries:3}):null,worker:K}}function M7($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function _0($,J,K,M,E,Q,N,B,U=()=>""){let{catalog:G,revision:D}=J,Y=G.models,V=q5($,G,N,Q,K),W=new Uint8Array(Y.length),A=new A1.DataTexture(W,Y.length,1,A1.RedFormat,A1.UnsignedByteType);A.needsUpdate=!0;let F=new A1.TextureLoader,q=()=>n2.tier==="low"?1:4,T=F.load("art/3d/materials-preview.webp",K);T.anisotropy=q();let I=new A1.DataTexture(Uint8Array.from(Y.flatMap((L)=>[$0[L.id]||0,Math.round(255*M7(U(L.id)))])),Y.length,1,A1.RGFormat);I.needsUpdate=!0;let _=(L)=>Y.flatMap((v)=>v[L]?[...v[L].map((m)=>Math.min(255,Math.round(m*128))),255]:[0,0,0,0]),S=Y.flatMap((L)=>L.roofSw!==void 0?[L.roofSw,0,0,255]:[0,0,0,0]),j=new A1.DataTexture(Uint8Array.from([..._("tone"),..._("roofTone"),...S]),Y.length,3,A1.RGBAFormat);j.needsUpdate=!0;let w=!1,z=!1,t=Y.some((L)=>$0[L.id]),u={...Q,...M5,...z5(Y,N),finishes:{value:I},tones:{value:j},masonry:{value:T},masonryReady:{value:0},palette:{value:T},paletteNormal:{value:T},paletteDetail:{value:0},visibility:{value:A},count:{value:Y.length},clipLo:{value:Array.from({length:8},()=>new A1.Vector3)},clipHi:{value:Array.from({length:8},()=>new A1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},X1=new Float32Array(Y.length*8),K1=new Set(i8.flatMap((L)=>L.replaces||[]));for(let[L,v]of Y.entries())X1.set(v.bounds.slice(0,3),L*8),X1[L*8+3]=K1.has(v.id)?1:0,X1.set(v.bounds.slice(3).map((m,n)=>Math.max(0.01,m-v.bounds[n])),L*8+4);let h=new A1.DataTexture(X1,2,Y.length,A1.RGBAFormat,A1.FloatType);h.needsUpdate=!0,Object.assign(u,{boxTexture:{value:h},facadeCrisp:{value:n5()},faceColour:{value:T},faceMask:{value:T},faceSky:{value:T},faceColourPrev:{value:T},faceMaskPrev:{value:T},faceSwap:{value:1},faceSkyWeight:{value:new A1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:T},faceGutter:{value:2},faceAtlas:{value:new A1.Vector2(1,1)}});let i=new Map;$8(()=>{u.facadeCrisp.value=n5(),i.clear(),T.anisotropy=q(),T.needsUpdate=!0,K()});function s(L,v,m){if(Date.now()<(i.get(L)||0))return;i.set(L,1/0),e2(v,{priority:"low",flipY:!0}).then((n)=>{if(H1){n.dispose();return}n.anisotropy=q(),m(n),K()},()=>i.set(L,Date.now()+30000))}let O=!1,Y1=0;function B1(L){if(L.value>0)return;let v=performance.now();L.value=0.001;let m=(n)=>{if(H1)return;let R1=Math.min(1,Math.max(0,(n-v)/450));if(L.value=Math.max(0.001,1-(1-R1)*(1-R1)*(1-R1)),K(),R1<1)requestAnimationFrame(m)};requestAnimationFrame(m)}function N1({textures:[L,v,m],layout:n}){if(u.faceReady.value){if(u.faceColourPrev.value!==T)u.faceColourPrev.value.dispose(),u.faceMaskPrev.value.dispose();if(u.faceColourPrev.value=u.faceColour.value,u.faceMaskPrev.value=u.faceMask.value,u.faceSky.value!==T)u.faceSky.value.dispose();let R1=performance.now(),F1=[u.faceColour.value,u.faceMask.value];u.faceSwap.value=0;let g1=(B2)=>{if(H1)return;let h1=Math.min(1,Math.max(0,(B2-R1)/450));if(u.faceSwap.value=1-(1-h1)*(1-h1)*(1-h1),K(),h1<1)return requestAnimationFrame(g1);if(u.faceColourPrev.value===F1[0]){for(let i1 of F1)i1.dispose();u.faceColourPrev.value=u.faceMaskPrev.value=T}};requestAnimationFrame(g1)}if(u.faceRects.value===T){let R1=new Map(n.ids.map((B2,h1)=>[B2,h1])),F1=new Float32Array(Y.length*20);for(let[B2,h1]of Y.entries()){let i1=R1.get(h1.id);if(i1!==void 0)F1.set(n.rects.slice(i1*20,i1*20+20),B2*20)}let g1=new A1.DataTexture(F1,5,Y.length,A1.RGBAFormat,A1.FloatType);g1.needsUpdate=!0,u.faceRects.value=g1,u.faceAtlas.value.set(...n.size),u.faceGutter.value=n.gutter}u.faceColour.value=L,u.faceMask.value=v,u.faceSky.value=m||T,B1(u.faceReady)}function G1(L,v=!1){let m=L?N.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(v)m.SOLID=1;return new A1.ShaderMaterial({side:A1.DoubleSide,uniforms:u,defines:m,vertexShader:`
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
        }`})}let U1=G1(!0),V1=G1(!1),v1=G1(!0,!0),k1=G1(!1,!0);H0(V1),H0(k1);let q1=!1,Z2=!1,J2=null;function Y2(){if(Z2||H1)return;Z2=!0;let L=new A1.BufferGeometry;L.setAttribute("position",new A1.Float32BufferAttribute(new Float32Array(9),3)),L.setAttribute("tint",new A1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),L.setAttribute("owner",new A1.Float32BufferAttribute(new Float32Array(3),1)),L.setAttribute("roofNormal",new A1.Int8BufferAttribute(new Int8Array(12),4,!0));let v=new A1.Group;v.add(new A1.Mesh(L,k1),new A1.Mesh(L,v1));for(let m of v.children)m.frustumCulled=!1;m8(v,()=>{if(L.dispose(),H1)return;q1=!0,L1(),K()})}let T1=()=>new Set(n1.map((L)=>L.owner));function L1(){if(!q1)return;let L=T1(),v=new Set;for(let F1 of X2.keys())v.add(F1);let m=(F1,g1)=>{let B2=!v.has(F1)&&W[F1]===255,h1=B2&&!L.has(F1)?k1:B2?C1(F1,g1):V1;if(!Array.isArray(h1)&&g1.geometry.groups.length)g1.geometry.clearGroups(),g1.geometry.userData.splitKey=null;if(g1.material!==h1){g1.material=h1;let i1=Array.isArray(h1)?V1:h1;for(let I2 of g1.children)if(I2.material===V1||I2.material===k1)I2.material=i1}};for(let[F1,g1]of f1)m(F1,g1);let n=$2?.requested();if(n!=null&&$2.showing(n))for(let F1 of $2.meshes())m(n,F1);let R1=(F1)=>v.has(F1)||L.has(F1);if(J2)for(let[F1,g1]of b1.entries())W1(g1,J2[F1],R1);if(_1)W1(_1,null,R1,v.size+L.size)}let k=[v1,U1];function W1(L,v,m,n){let R1=L.geometry,F1=v1,g1=null,B2=v?v.some(m):n>0;if(B2&&!F2.size)F1=U1;else if(B2){F1=k,g1=[];let h1=(i1,I2)=>{let H2=F2.get(i1);if(!H2||!H2[1])return;let l1=g1.at(-1);if(l1&&l1[2]===I2&&l1[0]+l1[1]===H2[0])l1[1]+=H2[1];else g1.push([H2[0],H2[1],I2])};if(v)for(let i1 of v)h1(i1,m(i1)?1:0);else for(let i1 of F2.keys())h1(i1,m(i1)?1:0)}if(!g1&&!R1.groups.length){L.material=F1;return}if(R1.clearGroups(),g1)for(let[h1,i1,I2]of g1)R1.addGroup(h1,i1,I2);L.material=F1}function C1(L,v){let m=n1.slice(0,8).filter((g1)=>g1.owner===L).map((g1)=>g1.box),n=m.map((g1)=>g1.join(",")).join(";"),R1=v.geometry,F1=v.userData.split;if(F1?.key!==n){let g1=R1.getAttribute("position").array,B2=R1.index?.array,h1=B2?B2.length:R1.getAttribute("position").count,I2=[],H2=-1,l1=0,U8=(_2)=>{if(H2>=0&&H2<2&&_2>l1)I2.push([l1,_2-l1,H2])};for(let _2=0;_2<h1/3;_2++){let b2=B2?B2[_2*3]*3:_2*9,J8=B2?B2[_2*3+1]*3:_2*9+3,K3=B2?B2[_2*3+2]*3:_2*9+6,Y3=!0,Q3=!1;for(let O2 of m){let g8=!1,T8=!0;for(let N2=0;N2<3;N2++){let x8=g1[b2+N2],l8=g1[J8+N2],e8=g1[K3+N2];if(x8<O2[N2]-0.01&&l8<O2[N2]-0.01&&e8<O2[N2]-0.01||x8>O2[N2+3]+0.01&&l8>O2[N2+3]+0.01&&e8>O2[N2+3]+0.01)g8=!0;if(!(Math.min(x8,l8,e8)>O2[N2]+0.01&&Math.max(x8,l8,e8)<O2[N2+3]-0.01))T8=!1}if(T8){Q3=!0;break}if(!g8)Y3=!1}let y1=Q3?H2===1?1:2:Y3?0:1;if(y1!==H2)U8(_2*3),H2=y1,l1=_2*3}U8(h1);let D8=[];for(let _2 of I2){let b2=_2[2]===0&&_2[1]<3000?[_2[0],_2[1],1]:_2,J8=D8.at(-1);if(J8&&J8[2]===b2[2]&&b2[0]-J8[0]-J8[1]<=(b2[2]===1?3000:0))J8[1]=b2[0]+b2[1]-J8[0];else D8.push([...b2])}F1=v.userData.split={key:n,groups:D8,materials:F1?.materials||[k1,V1]}}if(R1.userData.splitKey!==n||!R1.groups.length){R1.clearGroups();for(let[g1,B2,h1]of F1.groups)R1.addGroup(g1,B2,h1);R1.userData.splitKey=n}return F1.materials}let w1=new A1.BufferGeometry;w1.setAttribute("position",new A1.Float32BufferAttribute(new Float32Array(9),3)),w1.setAttribute("tint",new A1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),w1.setAttribute("owner",new A1.Float32BufferAttribute(new Float32Array(3),1));let p1=new A1.Mesh(w1,U1);p1.frustumCulled=!1,$.add(p1);let m1,e=null,S1=0,b1=[],f1=new Map,K2=new Map,r=new A1.Vector3,$1=new A1.Matrix4,P=new A1.Frustum,x=new A1.Frustum,b=new A1.Frustum,f=new A1.Matrix4,l=new A1.Vector3,X=new A1.Vector2,H=Y.map((L)=>new A1.Box3(new A1.Vector3(...L.bounds.slice(0,3)),new A1.Vector3(...L.bounds.slice(3)))),C=H.map((L)=>L.getSize(new A1.Vector3).length()),d=new Map,y=3,g=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),o=new Set,p=[],D1=[],Q1=new Set,H1=!1,Z1=!1,c1=new Float64Array(Y.length),r1=new Set,n1=[],A2=new Set;for(let L=0;L<Y.length;L++){let v=Y[L],m=Math.floor(v.origin[0]/180)+","+Math.floor(v.origin[2]/180);if(!K2.has(m))K2.set(m,[]);K2.get(m).push({index:L,origin:v.origin,count:v.count,offset:v.offset,retint:v.retint,bounds:v.bounds})}function O1(L,v){let m=new A1.BufferGeometry;if(m.setAttribute("position",new A1.BufferAttribute(L.position,3)),m.setAttribute("tint",new A1.BufferAttribute(L.tint,4,!0)),m.setAttribute("owner",new A1.BufferAttribute(L.owner,1)),L.roof)m.setAttribute("roofNormal",new A1.BufferAttribute(L.roof,4,!0));if(L.index)m.setIndex(new A1.BufferAttribute(L.index,1));if(L.box&&L.box[0]<=L.box[3]){let R1=L.box;m.boundingBox=new A1.Box3(new A1.Vector3(R1[0],R1[1],R1[2]),new A1.Vector3(R1[3],R1[4],R1[5])),m.boundingSphere=m.boundingBox.getBoundingSphere(new A1.Sphere)}else x5(m,L.position);let n=new A1.Mesh(m,v);if(n.renderOrder=c8,v===U1)n.layers.enable(2),$.add(n);else m8(n,()=>{if(!n.userData.gone)$.add(n),K()});return n}let _1=null,M2=!1;function y2(L,v,m){let n=new A1.BufferGeometry;n.setAttribute("position",new A1.BufferAttribute(L.position,3)),n.setAttribute("tint",new A1.BufferAttribute(L.tint,4,!0)),n.setAttribute("owner",new A1.BufferAttribute(L.owner,1));let R1=L.position;for(let[g1,[B2,h1]]of v.entries()){let i1=new A1.BufferGeometry;for(let l1 of["position","tint","owner"])i1.setAttribute(l1,n.getAttribute(l1));i1.setDrawRange(B2,h1);let I2=i1.boundingBox=new A1.Box3;if(m&&h1)I2.min.fromArray(m,g1*6),I2.max.fromArray(m,g1*6+3);else for(let l1=B2;l1<B2+h1;l1++)I2.expandByPoint(r.set(R1[l1*3],R1[l1*3+1],R1[l1*3+2]));i1.boundingSphere=I2.getBoundingSphere(new A1.Sphere);let H2=new A1.Mesh(i1,U1);H2.renderOrder=c8,H2.layers.enable(2),$.add(H2),b1.push(H2)}let F1=[...K2.values()];if(F1.length===v.length)J2=F1.map((g1)=>g1.map((B2)=>B2.index));if(m){n.boundingBox=new A1.Box3;for(let g1 of b1)n.boundingBox.union(g1.geometry.boundingBox);n.boundingSphere=n.boundingBox.getBoundingSphere(new A1.Sphere)}else n.computeBoundingBox(),n.computeBoundingSphere();_1=new A1.Mesh(n,U1),_1.renderOrder=c8,_1.visible=!1,$.add(_1);for(let g1 of r1)w2(g1,!0);for(let g1 of new Set(n1.map((B2)=>B2.owner)))l2(g1)}let x2=new Map,F2=new Map;function M8(L=(v)=>Y[v].count){F2.clear();let v=0;for(let m of K2.values())for(let n of m){let R1=L(n.index);F2.set(n.index,[v,R1*3]),v+=R1*3}}M8();function Q2(L,v){let[m,n]=F2.get(v);L.addUpdateRange(m*3,n*3),L.needsUpdate=!0}function w2(L,v){if(!_1)return;let m=_1.geometry.getAttribute("position"),n=m.array,[R1,F1]=F2.get(L);if(v&&!x2.has(L)){if(!F1)return;x2.set(L,n.slice(R1*3,(R1+F1)*3));for(let g1=R1+1;g1<R1+F1;g1++)n.copyWithin(g1*3,R1*3,R1*3+3);Q2(m,L)}else if(!v&&x2.has(L))n.set(x2.get(L),R1*3),x2.delete(L),Q2(m,L)}let j2=new Map;function l2(L){if(!_1)return;let v=_1.geometry.getAttribute("position"),m=v.array,n=j2.get(L);if(n)n.idx.forEach((h1,i1)=>m.set(n.keep.subarray(i1*3,i1*3+3),h1*3)),j2.delete(L);let R1=n1.filter((h1)=>h1.owner===L).map((h1)=>h1.box),F1=[],[g1,B2]=F2.get(L);if(R1.length)for(let h1=g1;h1<g1+B2;h1+=3){let i1=(m[h1*3]+m[h1*3+3]+m[h1*3+6])/3,I2=(m[h1*3+1]+m[h1*3+4]+m[h1*3+7])/3,H2=(m[h1*3+2]+m[h1*3+5]+m[h1*3+8])/3;if(R1.some((l1)=>i1>l1[0]&&i1<l1[3]&&I2>l1[1]&&I2<l1[4]&&H2>l1[2]&&H2<l1[5]))F1.push(h1,h1+1,h1+2)}if(F1.length){let h1=new Float32Array(F1.length*3);F1.forEach((i1,I2)=>h1.set(m.subarray(i1*3,i1*3+3),I2*3));for(let i1=0;i1<F1.length;i1+=3){let I2=F1[i1]*3;for(let H2 of[F1[i1+1],F1[i1+2]])m.set(m.subarray(I2,I2+3),H2*3)}j2.set(L,{idx:F1,keep:h1})}Q2(v,L)}let v2=new Set,z2=0,B8=null,X2=new Map,h2=[];function c2(L,v){return L.elapsed=(L.elapsed||0)+(L.last===void 0?0:Math.min(50,Math.max(0,v-L.last))),L.last=v,L.elapsed}function k8(L){z2=0,h2.length=0,$.updateMatrixWorld();for(let[v,m]of X2){h2.push(H[v].clone().applyMatrix4($.matrixWorld));let n=Math.min(1,c2(m,L)/(m.duration||200));if(W[v]=Math.round(m.from+(m.to-m.from)*n),n===1){if(X2.delete(v),!m.to&&f1.has(v))f1.get(v).visible=!1;m.done?.()}}if(A.needsUpdate=!0,L1(),K.damage)K.damage(h2);else K();if(X2.size)z2=requestAnimationFrame(k8)}function w8(L,v,m=0){if(r1.has(L))return;let n=v?255:0;if(X2.get(L)?.to===n||!X2.has(L)&&W[L]===n)return;if(m&&!n){if(X2.delete(L),W[L]=0,A.needsUpdate=!0,L1(),m>1)K();return}if(X2.set(L,{from:W[L],to:n,start:performance.now(),duration:200}),L1(),!z2)z2=requestAnimationFrame(k8)}function p2(){L1();for(let L of v2){let v=f1.get(L);if(v)v.visible=!$2.showing(L);let m=v||$2.showing(L)?255:0;w8(L,m!==0)}K()}let $2=T5(Y,D,(L)=>O1(L,V1),(L)=>{L.userData.gone=!0,$.remove(L),L.geometry.dispose()},p2);function G8(L){let v=f1.get(L);if(!v)return;v.userData.gone=!0,$.remove(v),v.geometry.dispose();for(let m of v.children)m.geometry.dispose();f1.delete(L),W[L]=0,A.needsUpdate=!0}function d2(){if(!B()||!Z1||H1)return;while(o.size<y){let L=(n)=>!f1.has(n)&&!Q1.has(n)&&!o.has(n),v=p.find(L)??D1.find(L);if(v===void 0)return;o.add(v);let m=Y[v];m1.postMessage({key:v,url:N+"models/"+m.file+".bin.gz"+D,roofs:!0,glazing:!0,groups:[[{index:v,origin:m.origin,offset:0,count:m.detail,retint:m.retint}]]})}}function R8(L){if(H1||Z1)return;if(++S1>=3){console.error(N+"campus.bin.gz",L),E();return}J.full=null,console.warn("Retrying overview",N,L),setTimeout(()=>{if(H1)return;J.reload().then((v)=>{e={...e,compressed:v},m1.postMessage(e)},(v)=>{console.error(N+"campus.bin.gz",v),E()})},h3(S1))}function _8(){if(J.worker?.failed)J.worker.terminate();m1=J.worker&&!J.worker.failed?J.worker:new Worker(s5),J.worker=null,m1.onmessage=i2,m1.onerror=(L)=>{if(L.preventDefault?.(),m1.terminate(),H1)return;if(++H8>=3){console.error("Geometry worker",N,L.message),E();return}setTimeout(()=>{if(H1)return;if(_8(),o.clear(),!Z1&&e)m1.postMessage(e);else d2();if(E8&&!q8)$3.then(M1)},h3(H8))}}let H8=0;function i2({data:L}){if(H1)return;if(L.error){if(L.key==="base"){R8(L.error);return}if(L.key==="full"){e1(L.error);return}let v=L.key,m=(d.get(v)||0)+1;if(d.set(v,m),Q1.add(v),o.delete(v),m<3)setTimeout(()=>{Q1.delete(v),d2()},m*1200);d2();return}if(L.batch){if(L.key==="base")$.remove(p1),w1.dispose();if(L.key==="full"){t1(L);return}if(L.key==="base"&&L.counts)M8((v)=>L.counts[v]);if(L.key==="base"&&L.ranges)y2(L.batch,L.ranges,L.boxes);else if(L.key==="base"){let v=O1(L.batch,U1);b1.push(v)}else if(p.includes(L.key)||D1.includes(L.key)){let v=p.includes(L.key),m=O1(L.batch,V1);if(f1.set(L.key,m),m.visible=v&&!$2.showing(L.key),v)w8(L.key,!0);let n=g5(Y[L.key],L.key,N);if(n){let R1=new A1.Mesh(n,V1);R1.renderOrder=c8,m.add(R1)}L1()}K()}if(L.done){if(L.key==="full")return;if(L.key==="base"){if(!Z1)Z1=!0,M(),Y2();if(J.full&&!E8)E8=!0,$3.then(M1)}else o.delete(L.key);d2()}}let E8=!1,q8=!1,J1=0;function M1(){if(H1)return;J.full().then((L)=>{if(!H1)m1.postMessage({key:"full",compressed:L,groups:[...K2.values()],merged:!0})},e1)}function e1(L){if(H1)return;if(++J1<3)setTimeout(M1,h3(J1));else console.warn("Full overview",N,L?.message||L)}function t1({batch:L,ranges:v,boxes:m}){if(H1||!L||q8)return;q8=!0;for(let n of b1)$.remove(n),n.geometry.dispose();if(b1.length=0,_1)$.remove(_1),_1.geometry.dispose(),_1=null;x2.clear(),j2.clear(),M8(),y2(L,v,m),_1.visible=M2;for(let n of b1)n.visible=!M2;L1(),K()}_8(),J.geometry.then(({blob:L,error:v})=>{if(v){console.error("Overview geometry",N,v),E();return}e={key:"base",compressed:L,groups:[...K2.values()],merged:!0},m1.postMessage(e)});let a1=H.reduce((L,v)=>L.union(v),new A1.Box3),W2=null;function G2(){return W2??=J.appearance().then((L)=>{if(!L||H1)return;if(O){for(let v of L.atlas.textures)v.dispose();return}N1(L.atlas),O=L.full,K()}),W2}J.geometry=null;let C2=!1;function u2(){if(C2||!B8||H1)return;C2=!0,queueMicrotask(()=>{if(C2=!1,!H1)N8.update(...B8)})}let N8={inView(L){return L.updateMatrixWorld(),P.setFromProjectionMatrix($1.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse)),P.intersectsBox(a1)},requestAppearance:G2,surfaces(){return _1?{position:_1.geometry.getAttribute("position").array,owner:_1.geometry.getAttribute("owner").array,models:Y}:null},setWide(L){if(M2=L,!_1||_1.visible===L)return;_1.visible=L;for(let v of b1)v.visible=!L},shadowPass(L){if(!_1)return;if(M2){if(L)_1.layers.enable(2);else _1.layers.disable(2);return}_1.visible=L;for(let v of b1)v.visible=!L;if(L)_1.layers.enable(2);else _1.layers.disable(2)},update(L,v,m,n){if(B8=[L,v,m,n],$1.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),P.setFromProjectionMatrix($1),!W2&&P.intersectsBox(a1))q3.then(G2);let R1=m/Math.max(1,v.clientHeight);if(Z1&&R1<1.5)V(P);if(r.copy(l).project(L),l.copy(L.position),Math.hypot(r.x,r.y)<2)X.set(-r.x,-r.y);else X.set(0,0);if(X.lengthSq()>0.000001)X.normalize();f.makeScale(0.5555555555555556,0.5555555555555556,1),f.elements[12]=-X.x*0.35,f.elements[13]=-X.y*0.35,x.setFromProjectionMatrix(f.multiply($1));let F1=[],g1=[];for(let y1=0;y1<Y.length;y1++){let O2=Y[y1];if(r1.has(y1)||A2.has(y1)||!x.intersectsBox(H[y1]))continue;let g8=C[y1]*v.clientHeight/m,T8=v2.has(y1),N2=O2.id===n;if(g8<(T8?58:62)&&!N2)continue;r.fromArray(O2.origin).project(L);let x8=Math.hypot(r.x,r.y);if(!P.intersectsBox(H[y1])){g1.push([g8/(1+0.8*x8)*(1+0.6*Math.max(0,(r.x*X.x+r.y*X.y)/Math.max(x8,0.001))),y1]);continue}F1.push([N2?1/0:g8,y1,T8])}F1.sort((y1,O2)=>O2[0]-y1[0]),g1.sort((y1,O2)=>O2[0]-y1[0]);let{triangleBudget:B2,nearModels:h1,textureSize:i1}=P2(),I2=i1>=1024;p=[];let H2=0;if(g)F1.length=g1.length=0;for(let[,y1]of F1){if(p.length&&(H2+Y[y1].detail>B2||p.length>=h1))continue;p.push(y1),H2+=Y[y1].detail}D1=[];let l1=0;for(let[,y1]of g1){if(D1.length>=h1/2||l1+Y[y1].detail>B2*0.5)break;D1.push(y1),l1+=Y[y1].detail}let U8=new Set(p);if(v2=U8,I2&&Z1&&!O&&Date.now()>=Y1)Y1=1/0,W3.then(()=>A0(N,D,"","low")).then((y1)=>{if(H1)return;N1(y1),O=!0,K()}).catch(()=>{Y1=Date.now()+30000});if(Z1&&!z)z=!0,W3.then(()=>{if(H1)return;let y1=W5();if(y1.albedo!=="materials-preview")s(y1.albedo,"art/3d/"+y1.albedo+".webp",(O2)=>{u.palette.value=O2});if(y1.normal)s(y1.normal,"art/3d/"+y1.normal+".webp",(O2)=>{u.paletteNormal.value=O2,B1(u.paletteDetail)})});if(Z1&&t&&!u.masonryReady.value&&!w)w=!0,W3.then(()=>k3("campus-masonry")).then((y1)=>{if(H1)return;u.masonry.value=y1,B1(u.masonryReady),K()}).catch(()=>{}).finally(()=>{w=!1});let D8=null,_2=1/0;if(R1<0.125)for(let y1 of p){if(!Y[y1].parts)continue;r.fromArray(Y[y1].origin).project(L);let O2=Y[y1].id===n?0:Math.hypot(r.x,r.y)*($2.showing(y1)?0.8:1);if(O2<0.9&&O2<_2)_2=O2,D8=y1}$2.update(D8);let b2=performance.now(),J8=new Set(D1);for(let y1 of p)c1[y1]=b2;let K3=[...f1.keys()].filter((y1)=>!U8.has(y1)&&!X2.has(y1)).sort((y1,O2)=>J8.has(O2)-J8.has(y1)||c1[O2]-c1[y1]),Y3=0,Q3=B2*(n2.tier==="low"?0.6:1);for(let y1 of K3)if((Y3+=Y[y1].detail)>Q3)G8(y1);f.makeScale(0.7407407407407407,0.7407407407407407,1),b.setFromProjectionMatrix(f.multiply($1));for(let[y1,O2]of f1){let g8=U8.has(y1)||P.intersectsBox(H[y1])?0:b.intersectsBox(H[y1])?2:1;w8(y1,U8.has(y1),g8),O2.visible=(U8.has(y1)||W[y1]>0)&&!$2.showing(y1)}d2()},inspect(L){let v=Y.findIndex((m)=>m.id===L);return{index:v,replaced:r1.has(v),mask:W[v],near:f1.has(v),nearVisible:f1.get(v)?.visible,parts:$2.showing(v),partMeshes:$2.meshes().length,desired:p.includes(v),ahead:D1.includes(v),pending:[...o]}},debugLevel(L){for(let[v,m]of f1)W[v]=L===null?v2.has(v)?255:0:L,m.visible=W[v]>0&&!$2.showing(v);X2.clear(),A.needsUpdate=!0,L1(),K()},streaming(){let L=(v)=>[...v].map((m)=>Y[m].id);return{atlas:O?"full":u.faceReady.value>0?"preview":"none",desired:L(p),ahead:L(D1),near:L(f1.keys()),pending:L(o),failed:L(Q1),triangles:p.reduce((v,m)=>v+Y[m].detail,0),inView:Y.map((v,m)=>[v.id,x.intersectsBox(H[m]),P.intersectsBox(H[m]),Math.round(C[m]*B8[1].clientHeight/B8[2]),v.detail,W[m],r1.has(m),v.file,v.bounds.map((n)=>Math.round(n))]).filter((v)=>v[2]).map((v)=>v.join("|"))}},level(L){let v=Y.findIndex((m)=>m.id===L);if(v<0||r1.has(v)||X2.has(v)||$2.showing(v)||$2.requested()===v)return null;return W[v]===255&&f1.get(v)?.visible?"near":W[v]===0?"far":null},yieldTo(L){let v=Y.findIndex((m)=>m.id===L);if(v<0||A2.has(v))return;A2.add(v),u2()},replace(L,v,m=0){let n=Y.findIndex((F1)=>F1.id===L);if(n<0)return!1;A2.delete(n);let R1=v&&m?N8.level(L):null;if(R1){if(r1.add(n),p=p.filter((F1)=>F1!==n),v2.delete(n),R1==="far")G8(n);if(R1==="near")w2(n,!0),X2.set(n,{from:255,to:0,start:performance.now(),duration:m,done:()=>{if(r1.has(n))G8(n),W[n]=255,A.needsUpdate=!0,L1()}});else X2.set(n,{from:0,to:255,start:performance.now(),duration:m,done:()=>{if(r1.has(n))w2(n,!0),L1()}});if(L1(),!z2)z2=requestAnimationFrame(k8);return K(),u2(),!0}if(v){if(r1.add(n),X2.delete(n),p=p.filter((F1)=>F1!==n),v2.delete(n),G8(n),W[n]=255,$2.showing(n)||$2.requested()===n)$2.update(null);w2(n,!0)}else r1.delete(n),X2.delete(n),W[n]=0,w2(n,!1);return A.needsUpdate=!0,L1(),K(),u2(),!0},clip(L,v,m){let n=Y.findIndex((R1)=>R1.id===L);if(n<0)return!1;if(n1=n1.filter((R1)=>R1.owner!==n||!v.includes(R1.box)),m)for(let R1 of v)n1.push({owner:n,box:R1});if(n1.length>8)console.warn("Too many clip boxes",n1.length);return n1.slice(0,8).forEach((R1,F1)=>{u.clipLo.value[F1].fromArray(R1.box,0),u.clipHi.value[F1].fromArray(R1.box,3),u.clipOwner.value[F1]=R1.owner}),u.clipCount.value=Math.min(8,n1.length),l2(n),L1(),K(),!0},pick(L){let v=L.intersectObjects([...f1.values()].filter((m)=>m.visible).concat($2.meshes(),b1),!1);for(let m of v){let n=m.object.geometry.getAttribute("owner").getX(m.face.a);if((m.object===_1||b1.includes(m.object))&&W[n])continue;return{id:Y[n].id,distance:m.distance}}}};return N8}function r5($,J,K,M,E){let Q=Math.ceil(2*M/1.5),N=J-M,B=K-M,U=new Float32Array(Q*Q).fill(-1e4),G=new Float32Array(Q*Q).fill(-1e4),D=new Float32Array(Q*Q).fill(1e4),Y=(W,A)=>[Math.floor((W-N)/1.5),Math.floor((A-B)/1.5)],V=(W,A,F,q,T,I)=>{let[_,S]=Y(W,A),[j,w]=Y(F,q);for(let z=Math.max(0,S);z<=Math.min(Q-1,w);z++)for(let t=Math.max(0,_);t<=Math.min(Q-1,j);t++){if(I&&!I(N+(t+0.5)*1.5,B+(z+0.5)*1.5))continue;let u=z*Q+t;if(T>U[u])U[u]=T}};for(let{position:W,owner:A,models:F}of $.meshes){let q=new Uint8Array(F.length);F.forEach((T,I)=>{if(E.has(T.id))q[I]=1});for(let T=0;T+8<W.length;T+=9){let I=W[T],_=W[T+2],S=W[T+3],j=W[T+5],w=W[T+6],z=W[T+8],t=Math.min(I,S,w),u=Math.max(I,S,w),X1=Math.min(_,j,z),K1=Math.max(_,j,z);if(u<N||t>N+Q*1.5||K1<B||X1>B+Q*1.5)continue;if(q[A[T/3]])continue;let h=(S-I)*(z-_)-(w-I)*(j-_);if(Math.abs(h)<0.0001)continue;let i=Math.max(W[T+1],W[T+4],W[T+7]);if(u-t<1.5&&K1-X1<1.5){V(t,X1,u,K1,i);continue}let s=Math.sign(h);V(t,X1,u,K1,i,(O,Y1)=>s*((S-I)*(Y1-_)-(O-I)*(j-_))>=-0.6&&s*((w-S)*(Y1-j)-(O-S)*(z-j))>=-0.6&&s*((I-w)*(Y1-z)-(O-w)*(_-z))>=-0.6)}}for(let{id:W,bounds:A}of $.boxes||[]){if(E.has(W))continue;let F=(A[3]-A[0])*0.08,q=(A[5]-A[2])*0.08;V(A[0]+F,A[2]+q,A[3]-F,A[5]-q,A[4])}for(let[W,A,F,q,T]of $.trees||[]){if(Math.abs(W-J)>M+T||Math.abs(A-K)>M+T)continue;let[I,_]=Y(W-T,A-T),[S,j]=Y(W+T,A+T);for(let w=Math.max(0,_);w<=Math.min(Q-1,j);w++)for(let z=Math.max(0,I);z<=Math.min(Q-1,S);z++){let t=N+(z+0.5)*1.5-W,u=B+(w+0.5)*1.5-A;if(t*t+u*u>T*T)continue;let X1=w*Q+z;G[X1]=Math.max(G[X1],F),D[X1]=Math.min(D[X1],q)}}return{n:Q,x0:N,z0:B,solid:U,crown:G,crownLow:D}}function L3($,J,K,M,E=!0,Q=null){let N=Math.PI/180,B=Math.cos(M*N),U=[Math.sin(K*N)*B,Math.sin(M*N),Math.cos(K*N)*B],[G,D,Y,V,W,A]=J,F=Math.max(1,W-D),q=[],T=(h,i,s,O,Y1,B1)=>{let N1=h*U[0]+i*U[2];if(N1<0.12)return;for(let G1=0;G1<5;G1++)for(let[U1,V1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let v1=(G1+0.5)/5,k1=Math.min(1.5,F*0.3);q.push([s+(Y1-s)*v1+h*0.6,D+k1+(F-k1)*U1*0.9,O+(B1-O)*v1+i*0.6,N1*V1])}};T(0,1,G,A,V,A),T(0,-1,G,Y,V,Y),T(1,0,V,Y,V,A),T(-1,0,G,Y,G,A);for(let h=0;h<3;h++)for(let i=0;i<3;i++)q.push([G+(V-G)*(h+0.5)/3,W+0.3,Y+(A-Y)*(i+0.5)/3,0.35]);if(Q)for(let h of[-3,0,3])for(let i of[1.2,3.5,Math.min(F,8)]){let s=Q[0]+U[2]*h+U[0]*0.8,O=Q[1]-U[0]*h+U[2]*0.8;q.push([s,D+i,O,3])}let{n:I,x0:_,z0:S,solid:j,crown:w,crownLow:z}=$,t=-1e4;for(let h=0;h<j.length;h++){if(j[h]>t)t=j[h];if(w[h]>t)t=w[h]}let u=1.0499999999999998/Math.max(0.2,Math.hypot(U[0],U[2])),X1=0,K1=0;for(let[h,i,s,O]of q){let Y1=0;for(let B1=u;;B1+=u){let N1=h+U[0]*B1,G1=i+U[1]*B1,U1=s+U[2]*B1;if(G1>t)break;let V1=Math.floor((N1-_)/1.5),v1=Math.floor((U1-S)/1.5);if(V1<0||v1<0||V1>=I||v1>=I)break;let k1=v1*I+V1;if(G1<j[k1]+2){Y1=1;break}if(E&&G1<w[k1]&&G1>z[k1]){if(Y1+=0.3,Y1>=1){Y1=1;break}}}X1+=Y1*O,K1+=O}return K1?X1/K1:0}var p3=35,m3=20,E0=14,P0=24;function a5($,J,K,M,{turn:E=!0,maxPitch:Q=p3,turnLimit:N=45,trees:B=!0,entrance:U=null}={}){let G=E?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((V)=>Math.abs(V)<=N):[0],D=[M];for(let V=Math.ceil((M+1)/5)*5;V<=Q;V+=5)D.push(V);let Y={azimuth:K,pitch:M,hidden:L3($,J,K,M,B,U),cost:0};if(Y.cost=Y.hidden,Y.hidden<0.08)return Y;for(let V of G)for(let W of D){if(!V&&W===M)continue;let A=L3($,J,K+V,W,B,U),F=A+0.0045*Math.abs(V)+0.006*(W-M);if(F<Y.cost)Y={azimuth:K+V,pitch:W,hidden:A,cost:F}}return Y}function t5($,J,K,{entrance:M=null,aspect:E=1,free:Q=1,shift:N=0,low:B=0.22,extent:U=0,least:G=22,wall:D=0,roof:Y=1,over:V=Y}={}){let W=J*Math.PI/180,A=K*Math.PI/180,F=Math.sin(W),q=Math.cos(W),T=Math.cos(W),I=-Math.sin(W),_=($[0]+$[3])/2,S=($[2]+$[5])/2,j=($[3]-$[0])/2,w=($[5]-$[2])/2,z=_,t=S;if(M)[z,t]=M;else if(Math.max(j,w)>10.5){let Z2=0.92*Math.min(Math.abs(F)>0.001?j/Math.abs(F):1e9,Math.abs(q)>0.001?w/Math.abs(q):1e9);z=_+F*Z2,t=S+q*Z2}let u=0,X1=0,K1=0;for(let Z2 of[$[0],$[3]])for(let J2 of[$[2],$[5]])for(let Y2 of[$[1],$[4]]){let T1=Z2-z,L1=J2-t,k=T1*T+L1*I;u=Math.min(u,k),X1=Math.max(X1,k),K1=Math.max(K1,-(T1*F+L1*q)*Math.sin(A)+(Y2-$[1])*Math.cos(A))}let i=1.08*Math.min(X1-u,M?90:1e9)/Math.max(E,0.8),s=K1/((0.47+B)*Q),O=U||Math.max(G,i,Math.min(s,1.5*Math.max(i,40)*Math.max(1,0.75/Q))),Y1=(D||$[4]-$[1])*Math.cos(A),B1=Math.max(0,K1-Y1),N1=N-B*Q,G1=(Z2)=>Math.max(0,(0.5-N1)*Z2-Y1)/Z2,V1=[((Z2)=>Math.min(B1/Z2,G1(Z2)))(O),G1(O)];if(V1[0]>V){if(O=Math.max(G,Math.min(O,Y1/Math.max(0.05,0.5-N1-Y))),G1(O)>Y)N1=Math.min(N+0.08,0.5-Y-Y1/O)}let v1=O*E,k1=Math.max(-v1/6,Math.min(v1/6,(u+X1)/2)),q1=-N1*O/Math.max(0.2,Math.sin(A));return{target:[z-F*q1+T*k1,$[1],t-q*q1+I*k1],extent:O,entrance:[z,t],width:X1-u,roof:[...V1,G1(O)]}}import*as q2 from"three";var e5={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},_3=48,t8=0.9,c3=1.12,G7=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],$6=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],U7=[0.25,0.2,0.06,0.24,0.28,0.1],O0={...P1,bikeExtras:{value:1},bikeScale:{value:0.05}},D7=`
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
}`;function A7(){let $=[],J=[],K=[],M=[];function E(W,A,F,q,T,I,_){let S=[W,A,F,q];for(let j of[0,1,2,0,2,3])$.push(...S[j]),J.push(...T),M.push(I),K.push(..._?_[j]:[0,0])}E([-t8,0,0],[t8,0,0],[t8,c3,0],[-t8,c3,0],[0,0,1],0,[[-t8,0],[t8,0],[t8,c3],[-t8,c3]]);let Q=0.31,N=1.01;E([Q-0.02,N,-0.28],[Q+0.02,N,-0.28],[Q+0.02,N,0.28],[Q-0.02,N,0.28],[0,1,0],1),E([Q+0.02,N-0.025,-0.28],[Q+0.02,N-0.025,0.28],[Q+0.02,N+0.005,0.28],[Q+0.02,N+0.005,-0.28],[1,0,0],1),E([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let B=0.47,U=0.79,G=0.8,D=0.99,Y=0.17;E([B,G,-Y],[U,G,-Y],[U,D,-Y],[B,D,-Y],[0,0,-1],3),E([U,G,Y],[B,G,Y],[B,D,Y],[U,D,Y],[0,0,1],3),E([U,G,-Y],[U,G,Y],[U,D,Y],[U,D,-Y],[1,0,0],3),E([B,G,Y],[B,G,-Y],[B,D,-Y],[B,D,Y],[-1,0,0],3),E([B,G,-Y],[B,G,Y],[U,G,Y],[U,G,-Y],[0,1,0],3);let V=new q2.InstancedBufferGeometry;return V.setAttribute("position",new q2.Float32BufferAttribute($,3)),V.setAttribute("normal",new q2.Float32BufferAttribute(J,3)),V.setAttribute("uv",new q2.Float32BufferAttribute(K,2)),V.setAttribute("part",new q2.Float32BufferAttribute(M,1)),V}function L7($,J){let K=[],M=[],E=[],Q=[0.3,0.72,0.74],N=[0.17,0.55,0.47];for(let[U,G,D,Y,V,W]of $){let A=-Y,F=D,q=J(U,G),_=(K1,h,i)=>[U+D*K1+A*h,q+i,G+Y*K1+F*h],S=(K1)=>2.3+0.55*Math.cos(Math.PI*K1/W),j=(K1,h,i,s)=>{let O=[h[0]-K1[0],h[1]-K1[1],h[2]-K1[2]],Y1=[i[0]-K1[0],i[1]-K1[1],i[2]-K1[2]],B1=[O[1]*Y1[2]-O[2]*Y1[1],O[2]*Y1[0]-O[0]*Y1[2],O[0]*Y1[1]-O[1]*Y1[0]],N1=Math.hypot(...B1)||1;if(B1[1]<0)B1.forEach((G1,U1)=>B1[U1]=-B1[U1]);for(let G1 of[K1,h,i])K.push(...G1),M.push(...s),E.push(B1[0]/N1,B1[1]/N1,B1[2]/N1)},w=(K1,h,i,s,O)=>{j(K1,h,i,O),j(K1,i,s,O)},z=V/2,t=6,u=[...Array(7)].map((K1,h)=>-W/2+W*h/6);for(let K1=0;K1<6;K1++){let[h,i]=[u[K1],u[K1+1]];w(_(-z,h,S(h)),_(z,h,S(h)),_(z,i,S(i)),_(-z,i,S(i)),Q)}let X1=Math.max(2,Math.round(V/3.6));for(let K1=0;K1<=X1;K1++){let h=-z+0.15+(V-0.3)*K1/X1;for(let i of[-1,1]){let s=i*(W/2-0.25);w(_(h-0.045,s,0),_(h+0.045,s,0),_(h+0.045,s,S(s)),_(h-0.045,s,S(s)),N),w(_(h,s-0.045,0),_(h,s+0.045,0),_(h,s+0.045,S(s)),_(h,s-0.045,S(s)),N)}for(let i=0;i<6;i++){let[s,O]=[u[i],u[i+1]];w(_(h-0.04,s,S(s)-0.12),_(h+0.04,s,S(s)-0.12),_(h+0.04,O,S(O)-0.12),_(h-0.04,O,S(O)-0.12),N)}}for(let K1 of[-1,1]){let h=K1*(W/2-0.25);w(_(-z,h,S(h)-0.2),_(z,h,S(h)-0.2),_(z,h,S(h)-0.02),_(-z,h,S(h)-0.02),N)}}let B=new q2.BufferGeometry;return B.setAttribute("position",new q2.Float32BufferAttribute(K,3)),B.setAttribute("color",new q2.Float32BufferAttribute(M,3)),B.setAttribute("normal",new q2.Float32BufferAttribute(E,3)),B.computeBoundingSphere(),B}var _7=()=>new q2.ShaderMaterial({uniforms:P1,vertexColors:!0,side:q2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${t2}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function d3($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function J6($,J,K,M){let E=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",Q=new q2.Group;Q.name="street-life",$.add(Q);let N=null,B=!1,U=null,G=null,D=null,Y=null,V=!1,W=null,A="",F=()=>E?null:e5[n2.tier];function q(){if(B||N||!F())return;B=!0,fetch("art/environment/street-life.json").then((j)=>{if(!j.ok)throw Error("street-life");return j.json()}).then((j)=>{if(N=j,T(),W)S(...W)}).catch((j)=>{B=!1,console.warn("Street life",j)})}function T(){let j=[],w=[],z=[],t=[],u=[];for(let[s,O,Y1,B1,N1,G1,U1,V1,v1]of N.rows){let k1=U7[G1]??0.25;for(let q1=0;q1<N1;q1++){let Z2=d3(V1*31.7+q1*7.13+s*0.01);if(Z2>U1)continue;let J2=d3(Z2*91.3+q1),Y2=d3(J2*57.1+V1),T1=s+Y1*q1*N.pitch+(Y2-0.5)*0.08,L1=O+B1*q1*N.pitch,k=v1+(J2-0.5)*0.32+(Y2<0.08?Math.PI:0),W1=(J2-0.5)*0.24,C1=T1+Math.cos(v1)*W1,w1=L1+Math.sin(v1)*W1;j.push(C1),w.push(w1),z.push(K(C1,w1)),t.push(k);let p1=d3(V1*3.1+Math.floor(q1/6)*17.7),m1=p1<k1,e=m1?G7[Math.floor(p1/k1*3)%3]:$6[Math.floor(J2*$6.length*0.999)];u.push(Math.round(e[0]*255),Math.round(e[1]*255),Math.round(e[2]*255),m1||J2>0.62?255:0)}}U={px:Float32Array.from(j),pz:Float32Array.from(w),py:Float32Array.from(z),yaw:Float32Array.from(t),colour:Uint8Array.from(u),count:j.length},G=new Map;for(let s=0;s<U.count;s++){let O=Math.floor(U.px[s]/_3)+","+Math.floor(U.pz[s]/_3);if(!G.has(O))G.set(O,[]);G.get(O).push(s)}let X1=A7(),K1=e5.high.count,h=new q2.InstancedBufferAttribute(new Float32Array(K1*4),4),i=new q2.InstancedBufferAttribute(new Uint8Array(K1*4),4,!0);if(h.setUsage(q2.DynamicDrawUsage),i.setUsage(q2.DynamicDrawUsage),X1.setAttribute("iPose",h),X1.setAttribute("iColor",i),X1.instanceCount=0,D=new q2.Mesh(X1,new q2.ShaderMaterial({uniforms:O0,vertexShader:D7,fragmentShader:I7,side:q2.DoubleSide})),D.frustumCulled=!1,D.visible=!1,Q.add(D),N.sheds.length)Y=new q2.Mesh(L7(N.sheds,K),_7()),Y.layers.enable(2),Q.add(Y);_()}function I(j){if(!N||V===j)return;V=j;for(let w of N.hide)for(let z of J)if(z.architecture?.replace(w,j))break}function _(){let j=F();if(Y)Y.visible=!!j;if(I(!!j),!j&&D)D.visible=!1;A="",M()}function S(j,w){W=[j.clone(),w];let z=F();if(!z){if(D?.visible)D.visible=!1,M();return}if(!N){q();return}let t=w/Math.max(320,innerHeight);if(O0.bikeScale.value=t,w>z.span||t>0.12){if(D.visible)D.visible=!1,M();return}O0.bikeExtras.value=z.extras&&w<260?1:0;let u=w*1.35+20,X1=u*0.2,K1=[Math.round(j.x/X1),Math.round(j.z/X1),Math.round(Math.log2(w)*4),z.count].join("/");if(K1===A){if(!D.visible)D.visible=!0,M();return}A=K1;let h=[],i=Math.floor((j.x-u)/_3),s=Math.floor((j.x+u)/_3),O=Math.floor((j.z-u)/_3),Y1=Math.floor((j.z+u)/_3);for(let V1=i;V1<=s;V1++)for(let v1=O;v1<=Y1;v1++){let k1=G.get(V1+","+v1);if(!k1)continue;for(let q1 of k1){let Z2=Math.hypot(U.px[q1]-j.x,U.pz[q1]-j.z);if(Z2<u)h.push(Z2,q1)}}let B1=[];for(let V1=0;V1<h.length;V1+=2)B1.push(V1);if(B1.length>z.count)B1=B1.sort((V1,v1)=>h[V1]-h[v1]).slice(0,z.count);let N1=D.geometry,G1=N1.attributes.iPose,U1=N1.attributes.iColor;B1.forEach((V1,v1)=>{let k1=h[V1+1];G1.array.set([U.px[k1],U.py[k1],U.pz[k1],U.yaw[k1]],v1*4),U1.array.set(U.colour.subarray(k1*4,k1*4+4),v1*4)}),N1.instanceCount=B1.length,G1.clearUpdateRanges(),U1.clearUpdateRanges(),G1.addUpdateRange(0,B1.length*4),U1.addUpdateRange(0,B1.length*4),G1.needsUpdate=U1.needsUpdate=!0,D.visible=B1.length>0,M()}return $8(()=>{if(N)_();else q();if(W)S(...W)}),q(),{group:Q,update:S,stats:()=>({loaded:!!N,bikes:U?.count||0,shown:D?.visible?D.geometry.instanceCount:0,sheds:N?.sheds.length||0})}}async function x9($,J,K,M){let E=()=>$.isConnected,Q=(Z)=>$.querySelector("#"+Z),N=Q("orbit-status"),B=Q("view"),U=Q("view")?.querySelector(".sky-wash"),G=Q("orbit-canvas"),D=Q("place"),Y=s1.MathUtils.clamp,V=s1.MathUtils.degToRad,W=s1.MathUtils.radToDeg,A={clientWidth:0,clientHeight:0};function F(){A.clientWidth=B.clientWidth,A.clientHeight=B.clientHeight}F();let q=new URLSearchParams(location.search).get("pixel")==="1",T=window.CAMPUS,I=new Map([...window.PKU_BUILDINGS,...T.landscapes,...T.places].map((Z)=>[Z.id,Z])),_=new s1.Raycaster,S=new s1.Vector2,j;function w(Z){K?.(!1,Z)}let z=(Z)=>F8(Z,{tries:2,onRetry:(R,c)=>console.warn("Retrying map data",c,R?.message||R)}),t=f2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:X8}),u=[L0("art/3d/",t),z(()=>J0()),f2("data/heritage-trees.json",{fetcher:X8}),f2("data/map-names.json",{fetcher:X8}),z(()=>J0("art/tsinghua/")),L0("art/tsinghua/",P3("catalog")),P3("places"),f2("art/environment/scene.json?v=20261203s",{fetcher:X8}),f2("art/environment/water-tiles.json",{fetcher:X8}),z(()=>L5())],X1=0,[K1,h,i,s,O,Y1,B1,N1,G1,U1]=await Promise.all(u.map((Z)=>Z.then((R)=>{return M?.(30+Math.round(36*++X1/u.length),"正在载入地形与道路"),R})));Promise.all([K1.geometry,Y1.geometry]).then(r0);let V1=K1.catalog,v1=Y1.catalog,k1=(Z,R)=>Z>=h.info.bounds[0]&&R>=h.info.bounds[1]&&Z<=h.info.bounds[2]&&R<=h.info.bounds[3],q1={...h,info:{...h.info,labels:[...h.info.labels,...O.info.labels]},height:(Z,R)=>k1(Z,R)?h.height(Z,R):O.height(Z,R),set:(Z,R)=>{h.set(Z,R),O.set(Z,R)}};for(let Z of B1)if(!I.has(Z.id))I.set(Z.id,{...Z,campus:"thu"});for(let Z of s){let R=I.get(Z.id);I.set(Z.id,{...R,...Z,name:Z.guide?Z.name:R?.name||Z.name,aliases:[...new Set([...Z.aliases||[],Z.name,R?.name].filter(Boolean))]})}H6(I),I.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let Z2={...B6,...Q6(V1)};V1.models=V1.models.filter((Z)=>!Z2[Z.id]);for(let Z of Object.keys(Z2))I.delete(Z);for(let[Z,R]of[[V1,h],[v1,O]])for(let c of Z.models){let I1=R.info.offsets[c.id]??R.height(c.origin[0],c.origin[2]);c.origin[1]+=I1,c.bounds[1]+=I1,c.bounds[4]+=I1}try{j=await F8(()=>new s1.WebGLRenderer({canvas:G,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Z){throw Object.assign(Error("WebGL initialization failed",{cause:Z}),{code:"graphics"})}K6(j.getContext());let J2=q&&new URLSearchParams(location.search).get("bake")==="1";if(J2)for(let Z of G3)Object.assign(P2(Z),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(J2)l3("high","override");j.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let Y2=new s1.WebGLRenderTarget(1,1);t0((Z)=>{let R=j.getRenderTarget();j.setRenderTarget(Y2);try{return j.compileAsync(Z,L1,T1)}finally{j.setRenderTarget(R)}});let T1=new s1.Scene;T1.background=new s1.Color(15197654);let L1=new s1.OrthographicCamera(-100,100,100,-100,0.1,1e4),k=new Q0(L1,G);function W1(Z){k.mouseButtons.LEFT=Z?s1.MOUSE.ROTATE:s1.MOUSE.PAN,k.mouseButtons.RIGHT=s1.MOUSE.ROTATE,Q("pan-mode").setAttribute("aria-pressed",String(!Z)),Q("rotate-mode").setAttribute("aria-pressed",String(Z));let R=q?"拖动平移":Z?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",c=q?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";B.setAttribute("aria-label",(q?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?c:R+"。滚轮缩放。")),$.querySelector(".hint").textContent=R+"　/　滚轮缩放　/　点击建筑定位"}Q("pan-mode").onclick=()=>W1(!1),Q("rotate-mode").onclick=()=>W1(!0),W1(!1),k.minPolarAngle=V(25),k.maxPolarAngle=V(70),k.screenSpacePanning=!1,k.enableDamping=!1,k.rotateSpeed=0.65,k.zoomSpeed=1.05,k.zoomToCursor=!0;let C1=new Map([...V1.models,...v1.models].map((Z)=>[Z.id,Z]));for(let Z of I.values()){let R=Z.members?.map((c)=>C1.get(c)).filter(Boolean);if(R?.length)Z.bounds=[0,1,2].map((c)=>Math.min(...R.map((I1)=>I1.bounds[c]))).concat([3,4,5].map((c)=>Math.max(...R.map((I1)=>I1.bounds[c]))))}for(let Z of V1.models)if(!I.has(Z.id))I.set(Z.id,{id:Z.id,name:"未命名建筑 "+Z.id.split("/").pop(),district:"未命名建筑"});let w1=new Intl.Collator("zh-CN",{numeric:!0}),p1=new Set(T.places.map((Z)=>Z.id)),m1=new Map;for(let Z of[...I.values()].sort((R,c)=>w1.compare(R.name,c.name))){let R=p1.has(Z.id)?"校园地标":Z.district||"建筑";if(!m1.has(R)){let c=document.createElement("optgroup");c.label=R,m1.set(R,c)}m1.get(R).append(new Option(Z.name,Z.id))}if(m1.has("校园地标"))D.append(m1.get("校园地标"));for(let[Z,R]of m1)if(Z!=="校园地标")D.append(R);let e=!1,S1=null,b1=0,f1,K2,r="",$1=!1,P,x,b,f,l,X,H=Q("place-card"),C=(Z,R)=>[39.992-R/111034.48,116.304+Z/85403.82];function d(Z){let R=I.get(Z),c=C1.get(Z);if(c)return[c.origin[0],c.origin[2]];if(R?.bounds)return[(R.bounds[0]+R.bounds[3])/2,(R.bounds[2]+R.bounds[5])/2];if(R?.point)return R.point;let I1=r1.anchor(R);return[I1.x,I1.z]}function y(Z){let R=I.get(Z);if(!R){H.hidden=!0;return}let c=R.campus==="thu"||(R.district||"").startsWith("清华")?"清华大学":"北京大学",I1=p1.has(R.id)?"校园地标":R.district||"建筑";Q("place-kicker").textContent=I1.includes("清华")||I1.includes("北大")||I1==="校园地标"?I1+" · "+c:c+" · "+I1,Q("place-name").textContent=R.name;let E1=V6(R.name,R.aliases),j1=R.heightNote?"高度 "+R.heightNote:E1.length?"又称 "+E1.join(" · "):"",x1=Q("place-note");x1.textContent=j1,x1.hidden=!j1;let[R2,k2]=C(...d(Z));H.dataset.coords=R2.toFixed(5)+", "+k2.toFixed(5);let U2=Q("place-copy");U2.lastChild.textContent="复制坐标",U2.title=H.dataset.coords,H.hidden=!1}function g(Z){if(Z===r&&H.hidden===!Z)return;if(r=Z,D.value=Z,y(Z),Z)p(Z)}function o(){try{let Z=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(Z)?Z.filter((R)=>typeof R==="string"):[]}catch{return[]}}function p(Z){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([Z,...o().filter((R)=>R!==Z)].slice(0,5)))}catch{}}Q("place-close").onclick=()=>{g(""),B8(),Q2(),clearTimeout(K2),K2=setTimeout(z2,100)},Q("place-locate").onclick=()=>{if(r)i2(r)},Q("place-sun").onclick=()=>{let Z=Q("env-button");if(Z.getAttribute("aria-expanded")!=="true")Z.click()},Q("place-copy").onclick=async()=>{let Z=Q("place-copy"),R=Z.lastChild;try{await navigator.clipboard.writeText(H.dataset.coords),R.textContent="已复制"}catch{R.textContent=H.dataset.coords}clearTimeout(Z._reset),Z._reset=setTimeout(()=>{R.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(H.hidden?0:H.offsetHeight)+"px")}).observe(H);let D1=new s1.Group;T1.add(D1);let Q1=p0(j),H1=I0(T1,[...h.info.trees,...O.info.trees,...N1.extraTrees||[],...N1.streetTrees||[],...N1.avenueTrees||[]],Q2,q1.height,N1.forms,()=>Z1.invalidate(),n2.tier==="low"?new Set(N1.streetTrees||[]):new Set,N1.hedges||[]),Z1=H5(T1,j,H1,N1,q1.height,Q2,()=>{clearTimeout(K2),K2=setTimeout(z2,180)},Q,E),c1={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Z)=>f?.top(Z)},r1=E5(I,C1,p1,q1,i2,Q("pins"),G),n1=()=>200/L1.zoom,A2=f0(j,G1,Q2),O1=Y6({onLost(){if(delete G.dataset.ready,cancelAnimationFrame(b1),b1=0,A2.stop(),n2.source!=="override"){let Z=G3.indexOf(n2.tier);if(Z>0)l3(G3[Z-1],"recovery")}w("context")},onRestored(){delete G.dataset.ready,Q1.invalidate(),Z1.invalidate(),Q2()},onGiveUp:()=>w("graphics")});if(J2)window.__bake={look:(Z,R,c)=>h2(new s1.Vector3(Z,0,R),45,30,c),ready:()=>$1&&Boolean(G.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:j,scene:T1,camera:L1,controls:k,env:Z1,frames:Q1,drawScene:(Z)=>_1(Z),render:()=>w2(),motion:(Z)=>{j2=Z}};for(let Z of["input","change"])$.addEventListener(Z,()=>Q1.invalidate(),!0);function _1(Z){let R=n1(),c=R>900,{farDetail:I1}=P2(),E1=c&&(I1===0||R>1500&&I1<2),j1=!E1?1:I1===0&&R>1500?4:2;h.merge(c,j1),O.merge(c,j1),H1.coarse(E1),b?.setWide(c),X?.setWide(c),P?.setWide(c),x?.setWide(c),Z1.focus(k.target,L1);let x1=R>=350;if(x1)P?.shadowPass(!0),x?.shadowPass(!0);try{Z1.renderShadow(Q1.damageDraw)}finally{if(x1)P?.shadowPass(!1),x?.shadowPass(!1)}j.render(T1,Z)}function M2(){if($1&&e&&E()&&!b1)b1=requestAnimationFrame(w2)}let y2=0,x2=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],F2=new Uint8Array(4096);function M8(){let Z=j.getContext();if(!Z||j.getRenderTarget())return;let R=G.getBoundingClientRect(),c=j.getPixelRatio();for(let I1 of x2){let E1=I1.getBoundingClientRect();if(!E1.width||E1.bottom<R.top||E1.top>R.bottom||E1.right<R.left||E1.left>R.right)continue;let j1=Math.min(32,Math.max(1,Math.round(E1.width*c))),x1=Math.min(32,Math.max(1,Math.round(E1.height*c))),R2=Math.round((E1.left-R.left+E1.width/2)*c-j1/2),k2=Math.round((R.bottom-E1.bottom+E1.height/2)*c-x1/2);try{Z.readPixels(Math.max(0,R2),Math.max(0,k2),j1,x1,Z.RGBA,Z.UNSIGNED_BYTE,F2)}catch{return}let U2=0,D2=0,V2=0;for(let K8=0;K8<j1*x1*4;K8+=16){let v8=(F2[K8]*0.299+F2[K8+1]*0.587+F2[K8+2]*0.114)/255;U2+=v8,D2+=v8*v8,V2++}let s2=U2/V2,a2=Math.sqrt(Math.max(0,D2/V2-s2*s2)),o2=s2<0.64&&(s2>0.1||a2>0.06);if(window.__orbit)(window.__orbit.chrome??={})[I1.className.split(" ")[0]]={mean:+s2.toFixed(3),sd:+a2.toFixed(3),dense:o2};if(I1.dataset.backdrop==="dense"!==o2)if(o2)I1.dataset.backdrop="dense";else delete I1.dataset.backdrop}}function Q2(){Q1.invalidate(),M2()}Q2.damage=(Z)=>{Q1.damage(Z),M2()};function w2(){if(b1=0,!E())return;if(!O1.canDraw(j.getContext()))return;let Z=h.thematic,R=P2(),c=$1&&!J2&&n2.tier!=="low"&&Z.envPhysical.value&&Z.water.value&&Z.envIce.value<0.5&&n1()<850&&A2.eligible(L1)?1-s1.MathUtils.smoothstep(n1(),600,850):0,I1=Q1.capture(L1,(U2)=>{q1.set("waterMask",!0),P1.envHeightMask.value=1;try{_1(U2)}finally{q1.set("waterMask",!1),P1.envHeightMask.value=0}},1,R.msaa,c>0?A2.reach(L1):0),E1=performance.now();if(A2.present(L1,I1,c),c1.center=k.target,r1.render(L1,B,n1(),r,c1),!j2&&E1-y2>280)y2=E1,M8();if(!G.dataset.ready)G.dataset.ready="true",N.textContent="",K?.(!0),a0();if(c1.coordinates){let{x:U2,z:D2}=k.target,[V2,s2,a2,o2]=O.info.bounds,K8=U2>=V2&&U2<=a2&&D2>=s2&&D2<=o2;Q("ground-readout").textContent=(116.304+U2/85403.82).toFixed(5)+"° E　"+(39.992-D2/111034.48).toFixed(5)+"° N"+(K8?"　地形约 "+(q1.height(U2,D2)+q1.info.datum).toFixed(1)+" m":"")}let j1=W(k.getAzimuthalAngle()),x1=90-W(k.getPolarAngle()),R2=W(Math.atan2(Math.sin(V(j1)),Math.sin(V(x1))*Math.cos(V(j1))));Q("north").style.transform="rotate("+R2+"deg)";{let U2=Q("angle"),D2=Math.round(x1)+"°";if(U2.value!==D2)U2.value=D2,U2.setAttribute("aria-label","俯角 "+D2),U2.title="俯角 "+D2+"（视线与地面的夹角）"}let k2=q?"":(0.12+0.88*s1.MathUtils.smoothstep(n1(),220,1500)).toFixed(2);if(U&&U.style.opacity!==k2)U.style.opacity=k2;G.dataset.azimuth=j1.toFixed(2),G.dataset.pitch=x1.toFixed(2),G.dataset.span=n1().toFixed(2)}let j2=!1,l2;function v2(){if(!$1||!e||!E()||f1)return;f1=setTimeout(()=>{if(f1=0,!E())return;L1.updateMatrixWorld();let Z=n1()/Math.max(1,A.clientHeight),R=(A.clientWidth+A.clientHeight)*Z;for(let c of[h,O])c.detail(Z,k.target,R);b?.detail(Z),P?.update(L1,A,n1(),r),x?.update(L1,A,n1(),r),f?.update(L1,A,n1()),H1.update(k.target,n1(),{azimuth:k.getAzimuthalAngle(),pitch:Math.PI/2-k.getPolarAngle(),aspect:L1.right/L1.top}),l?.update(k.target,n1())},j2?150:85)}function z2(){if(!E())return;let Z=new URLSearchParams;if(Z1.write(Z),r)Z.set("place",r);if(n2.source==="override")Z.set("quality",n2.tier);Z.set("at",[k.target.x,k.target.y,k.target.z].map((c)=>c.toFixed(1)).join(",")),Z.set("orbit",[W(k.getAzimuthalAngle()),90-W(k.getPolarAngle()),n1()].map((c)=>c.toFixed(1)).join(",")),history.replaceState(null,"","#"+Z),J?.();let R=Q("pixel-link");if(R.setAttribute("data-camera-link",""),R.href="index.html?pixel=1#"+Z,Q("atlas-link").href="pixel.html#"+Z,q)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Z}function B8(){if(S1)S1=null,H1.cut(null)}function X2(){if(S1&&(r!==S1.id||n1()>320||Math.hypot(k.target.x-S1.tx,k.target.z-S1.tz)>45))B8();h0(L1,k,O.info.bounds),M2(),v2(),clearTimeout(K2),K2=setTimeout(z2,220)}k.addEventListener("change",X2);function h2(Z,R,c,I1,E1=20){k.maxPolarAngle=V(90-E1);let j1=V(q?45:R),x1=V(q?30:Y(c,E1,65)),R2=3600;k.target.copy(Z),L1.position.set(Z.x+R2*Math.sin(j1)*Math.cos(x1),Z.y+R2*Math.sin(x1),Z.z+R2*Math.cos(j1)*Math.cos(x1)),L1.zoom=Y(200/I1,k.minZoom,k.maxZoom),L1.updateProjectionMatrix(),k.update(),X2()}let c2=new s1.Vector2;function k8(){if(!E())return;let{clientWidth:Z,clientHeight:R}=A,c=Z/R;L1.left=-100*c,L1.right=100*c,L1.top=100,L1.bottom=-100,k.minZoom=200/Math.max(5700,6000/c),k.maxZoom=50;let I1=P2(),E1=q?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,I1.maxDpr,Math.sqrt(I1.pixelBudget/(Z*R)));G.style.imageRendering=q?"pixelated":"auto";let j1=j.getSize(c2);if(j.getPixelRatio()!==E1||j1.x!==Z||j1.y!==R)j.setPixelRatio(E1),j.setSize(Z,R,!1);Q1.invalidate(),L1.updateProjectionMatrix(),X2()}k.addEventListener("start",()=>{if(clearTimeout(l2),j2)return;j2=!0,$.classList.add("manipulating"),f?.motion(!0),Z1.motion(!0)}),k.addEventListener("end",()=>{clearTimeout(l2),l2=setTimeout(()=>{if(j2=!1,$.classList.remove("manipulating"),f?.motion(!1),Z1.motion(!1),!E())return;v2(),M2()},360)});let w8=null,p2=null,$2=null,G8=()=>{return w8??=[...h.info.trees,...O.info.trees,...N1.extraTrees||[],...N1.streetTrees||[],...N1.avenueTrees||[]].map(([,Z,R,c])=>{let I1=q1.height(Z,R);return[Z,R,I1+8.3*c,I1+2.6*c,3.4*c]}),p2??=i8.flatMap((Z)=>Z.replaces.map((R)=>C1.get(R)).filter(Boolean).map((R)=>({id:R.id,bounds:R.bounds}))),{boxes:p2,trees:w8}},d2=null,R8=null;function _8(Z){if(d2)return d2[Z]||null;R8??=f2("data/building-fronts.json").then((R)=>{if(d2=R,$2&&r===$2.id&&$2.view?.equals(L1.position)&&L1.zoom===$2.zoom)i2($2.id)},()=>{d2={}});return}function H8(Z,R,c){if(!R||B.clientWidth>=B.clientHeight)return{};if(Z)return Z.roof?{roof:Z.roof,over:0,...Z.near?{least:Z.near}:{}}:{};return c<=P0+1?{roof:0.25,over:0.2}:{}}function i2(Z){if(Z==="thu/avenue"){G2("avenue");return}let R=I.get(Z),c=R?.bounds?R.members.map((V8)=>C1.get(V8)).filter(Boolean):null,I1=C1.get(Z)||(c?{bounds:R.bounds}:null);if(!R)return;g(Z),$2=null,B8();let E1=i8.find((V8)=>V8.place===Z&&V8.at),j1,x1;if(I1)x1=I1.bounds,j1=c?new s1.Vector3((x1[0]+x1[3])/2,x1[1],(x1[2]+x1[5])/2):new s1.Vector3(...I1.origin);else if(E1){let[V8,S8]=E1.at,h8=q1.height(V8,S8),I8=E1.radius;j1=new s1.Vector3(V8,h8+1,S8),x1=[V8-I8*0.7,h8,S8-I8*0.7,V8+I8*0.7,h8+Math.max(3,Math.min(10,I8*0.6)),S8+I8*0.7]}else j1=r1.anchor(R),x1=[j1.x-3,j1.y-0.5,j1.z-3,j1.x+3,j1.y+3,j1.z+3];let R2=Math.max(0.95,B.clientWidth/B.clientHeight),k2=Math.hypot(x1[3]-x1[0],x1[5]-x1[2]),U2=x1[4]-x1[1],D2=Math.max(22,1.24*k2/R2,1.2*(k2*0.48+U2*0.85));if(!I1&&!E1)D2=Z==="relation/21716245"?320:135;let V2=M0(Z)||(c?.length?M0(c[0].id):null);if(V2?.phone&&B.clientWidth<B.clientHeight)V2={...V2,...V2.phone};let s2=!V2&&I1&&!c?_8(Z):null,a2=V2?V2.azimuth:s2?s2[2]:I1||E1?0:W(k.getAzimuthalAngle()),o2=V2?V2.tilt:I1||E1?P0:Math.min(45,90-W(k.getPolarAngle())),K8=V2?.look||V2?.front||(s2?s2.slice(0,2):null);if(V2)D2=Math.max(D2,30);if(V2?.extent)D2=V2.extent;let v8=j1;if((I1||E1)&&!q){let V8=[P?.surfaces(),x?.surfaces()].filter(Boolean);$2=V8.length<2||s2===void 0?{id:Z}:null;let S8=r5({meshes:V8,...G8()},(x1[0]+x1[3])/2,(x1[2]+x1[5])/2,Math.min(260,Math.max(90,D2*1.6)),new Set([Z,...(c||[]).map((p8)=>p8.id)])),h8=!!(V2||s2);if(!h8&&I1)a2=(x1[3]-x1[0]>=x1[5]-x1[2]?[0,180]:[-90,90]).map((b8)=>[b8,L3(S8,x1,b8,o2,!1)+(b8===0||b8===-90?0:0.04)]).sort((b8,N3)=>b8[1]-N3[1])[0][0];let I8=V2?.tilt<m3,o8=I8?{azimuth:a2,pitch:Math.max(E0,o2)}:a5(S8,x1,a2,Y(o2,m3,p3),{turn:!0,maxPitch:p3,turnLimit:V2?30:h8?45:90,trees:!h8,entrance:K8});if(Math.abs(o8.azimuth-a2)>20)K8=null;a2=o8.azimuth,o2=o8.pitch;let P8=e1(),Z8=t5(x1,a2,o2,{entrance:K8,aspect:B.clientWidth/B.clientHeight,free:P8.free,shift:(P8.bottom-P8.top)/2/P8.height,extent:V2?.extent||0,least:V2?30:22,low:V2?.low,wall:V2?.wall,...H8(V2,I1&&!c,o2)});if(window.__orbit)window.__orbit.focus={id:Z,azimuth:a2,pitch:o2,...Z8};D2=Z8.extent,v8=new s1.Vector3(...Z8.target);let H3=V2?.look?V2.front:Z8.entrance;c1.focusPin=V2?.front?{id:Z,pt:new s1.Vector3(H3[0],x1[4]+1.3,H3[1])}:null;let E3=L3(S8,x1,a2,o2,!0,Z8.entrance);if(I8||E3-L3(S8,x1,a2,o2,!1,Z8.entrance)>0.05){let p8=V(a2);S1={id:Z,x:Z8.entrance[0],z:Z8.entrance[1],dx:Math.sin(p8),dz:Math.cos(p8),r:I8?Y(0.45*Z8.extent*B.clientWidth/B.clientHeight,4,40):Y(0.3*Z8.width,4,14),tx:Z8.target[0],tz:Z8.target[2],...I8?{back:6}:{},length:Y((I8?20:16)/Math.tan(V(o2)),25,I8?80:60)},H1.cut(S1)}}if(h2(v8,a2,o2,D2,Math.min(m3,o2)),$2)$2.view=L1.position.clone(),$2.zoom=L1.zoom}let E8=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],q8=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],J1=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],M1=()=>B.clientWidth<B.clientHeight||B.clientHeight<600;function e1(){let Z=B.getBoundingClientRect(),R=0,c=0;for(let I1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let E1=I1.getBoundingClientRect();if(!E1.height||E1.bottom<Z.top||E1.top>Z.bottom)continue;if((E1.top+E1.bottom)/2-Z.top<Z.height/2){if(!I1.matches(".location")||M1()&&E1.width>0.35*Z.width)R=Math.max(R,E1.bottom-Z.top)}else c=Math.max(c,Z.bottom-E1.top)}if(!H.hidden){let I1=H.getBoundingClientRect(),E1=parseFloat(getComputedStyle(H).translate.split(" ")[1])||0;if(I1.height&&I1.width>0.5*Z.width)c=Math.max(c,Z.bottom-(I1.top-E1)+10)}return{height:Z.height,top:R,bottom:c,free:Y((Z.height-R-c)/Z.height,0.45,1)}}function t1(Z,{pitch:R,from:c,to:I1,prefer:E1,side:j1,cost:x1,depth:R2=1.06}){let k2=B.clientWidth/B.clientHeight,U2=V(R),D2=null,{height:V2,top:s2,bottom:a2,free:o2}=e1();for(let o8=c;o8<=I1;o8+=5){let P8=V(o8),Z8=[Math.sin(P8)*Math.cos(U2),Math.sin(U2),Math.cos(P8)*Math.cos(U2)],H3=[Math.cos(P8),-Math.sin(P8)],E3=[Z8[1]*-Math.sin(P8),Z8[2]*Math.cos(P8)-Z8[0]*-Math.sin(P8),-Z8[1]*Math.cos(P8)],p8=1/0,b8=-1/0,N3=1/0,C3=-1/0;for(let[S0,j0]of Z){let z0=S0*H3[0]+j0*H3[1],k0=S0*E3[0]+j0*E3[2];p8=Math.min(p8,z0),b8=Math.max(b8,z0),N3=Math.min(N3,k0),C3=Math.max(C3,k0)}let q0=Math.max((C3-N3)*R2/o2,(b8-p8)*j1/k2),T0=q0*(1+x1*Math.abs(o8-E1));if(!D2||T0<D2.cost)D2={a:o8,cost:T0,extent:q0,cx:(p8+b8)/2,cy:(N3+C3)/2,xs:H3,up:E3}}let{xs:K8,up:v8,cx:V8}=D2,S8=D2.cy+(s2-a2)/2/V2*D2.extent,h8=K8[0]*v8[2]-K8[1]*v8[0],I8=new s1.Vector3((V8*v8[2]-K8[1]*S8)/h8,0,(K8[0]*S8-V8*v8[0])/h8);h2(I8,D2.a,R,D2.extent)}function a1(){if(g(""),M1()){t1([...q8,...J1],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Z=B.clientWidth/B.clientHeight;t1(E8,{pitch:59,from:-40,to:50,prefer:10,side:Z<1?1.1:1.04,cost:Z<1?0.001:0.003})}function W2(){let Z=new URLSearchParams(location.hash.slice(1)),R=Z2[Z.get("place")]||Z.get("place"),c=X6(location.hash);if(c)l3(c,"override"),n2.source="override";if(Z.get("detail")==="lean"||Z.get("detail")==="full")Z6(Z.get("detail")==="lean");Z1.restore(Z);let I1=Z.get("at")?.split(",").map(Number),E1=Z.get("orbit")?.split(",").map(Number);if(I1?.length===3&&E1?.length===3&&[...I1,...E1].every(Number.isFinite)&&E1[2]>0){g(I.has(R)?R:""),h2(new s1.Vector3(Y(I1[0],O.info.bounds[0],O.info.bounds[2]),Y(I1[1],-10,100),Y(I1[2],O.info.bounds[1],O.info.bounds[3])),E1[0],E1[1],E1[2],Y(E1[1],E0,20));return}if(Z.get("view")==="avenue"){G2("avenue");return}if(Z.get("view")==="thu"){G2("thu");return}if(Z.get("view")==="pku"){G2("pku");return}if(Z.get("view")==="all"){a1();return}if(I.has(R)){i2(R);return}a1()}function G2(Z){if(g(""),Z==="all"){a1();return}if(Z==="avenue"){h2(new s1.Vector3(575,0,-950),0,64,Math.max(3470,850*B.clientHeight/B.clientWidth));return}if(M1()){let R=B.clientWidth<B.clientHeight;if(Z==="thu")t1(J1,{pitch:55,from:-25,to:25,prefer:10,side:R?0.92:1.06,cost:0.002});else t1(q8,{pitch:R?60:55,from:-10,to:40,prefer:20,side:R?0.8:1.1,cost:0.002});return}if(Z==="thu")h2(new s1.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*B.clientHeight/B.clientWidth));else h2(new s1.Vector3(-130,0,0),38,53,Math.max(1680,2540*B.clientHeight/B.clientWidth))}Q("campus-view").onchange=(Z)=>{G2(Z.target.value),Z.target.value=""},h.onChange(Q2),O.onChange(Q2),T1.add(h.mesh,O.mesh);let C2=0;function u2(){if(C2++,M?.(C2===2?96:85,C2===2?"正在绘制首帧":"正在组装校园建筑"),C2===2){if(Z1.invalidate(),$1=!0,$2&&r===$2.id&&$2.view?.equals(L1.position)&&L1.zoom===$2.zoom)i2($2.id)}v2(),Q2()}if(P=_0(D1,K1,Q2,u2,w,h.thematic,"art/3d/",E,(Z)=>I.get(Z)?.name),x=_0(D1,Y1,Q2,u2,w,O.thematic,"art/tsinghua/",E,(Z)=>I.get(Z)?.name),f=m5(D1,[{campus:"pku",models:V1.models,architecture:P},{campus:"thu",models:v1.models,architecture:x}],q1.height,Q2,()=>Z1.recast()),l=J6(T1,[{campus:"pku",architecture:P},{campus:"thu",architecture:x}],q1.height,Q2),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:P,thuArchitecture:x,landmarks:f,streetLife:l,scene:T1,camera:L1};b=_5(T1,h,Q2,q1.height,U1);let N8=J5();X=Z5(T1,O,N8,Q2),Promise.allSettled([U1.heavy,N8,H1.loaded]).then(s0);let L,v=new Promise((Z)=>{L=Z});Promise.all([q3,v]).then(()=>{let Z=[P,x].filter((R)=>R.inView(L1)).map((R)=>R.requestAppearance());return Promise.allSettled(Z)}).then(n0),M?.(74,"正在组装校园建筑");{let Z=new s1.WebGLRenderTarget(1,1);j.setRenderTarget(Z),j.compileAsync(T1,L1).catch(()=>{}).finally(()=>Z.dispose()),j.setRenderTarget(null)}let m=Q("zone-legend"),n=Q("zone-list"),R1=[[h,b.data.districts],[O,O.info.districts]].flatMap(([Z,R])=>R.map((c,I1)=>{let E1=[1,3,5].map((x1)=>parseInt(c.color.slice(x1,x1+2),16)/255);Z.thematic.zoneColors.value[I1].set(...E1);let j1=document.createElement("button");return j1.type="button",j1.textContent=c.name,j1.style.setProperty("--zone",c.color),n.append(j1),j1.setAttribute("aria-pressed","false"),j1.onclick=()=>{n.querySelectorAll("button").forEach((V2)=>V2.setAttribute("aria-pressed",String(V2===j1))),h.set("activeZone",-1),O.set("activeZone",-1),Z.set("activeZone",I1+1),g("");let[x1,R2,k2,U2]=c.bounds,D2=new s1.Vector3((x1+k2)/2,q1.height(...c.center),(R2+U2)/2);h2(D2,0,64,Math.max((k2-x1)*B.clientHeight/B.clientWidth,U2-R2)*1.28+35)},{name:c.name,pt:new s1.Vector3(c.center[0],q1.height(...c.center)+2,c.center[1])}}));function F1(){q1.set("activeZone",0),n.querySelectorAll("button").forEach((Z)=>Z.setAttribute("aria-pressed","false")),a1()}Q("drive-arrows").onchange=(Z)=>{b.guide.visible=Z.target.checked,X.guide.visible=Z.target.checked,Q2()},Q("zone-all").onclick=F1,Q("districts").onchange=(Z)=>{let R=Z.target.checked;if(m.hidden=!R,q1.set("districtView",R),c1.zones=R?R1:null,R)F1();_2(),Q2()};let g1=new s1.BufferGeometry,B2=[];for(let[Z,R]of i.points)B2.push(Z,q1.height(Z,R)+0.15,R);g1.setAttribute("position",new s1.Float32BufferAttribute(B2,3));let h1=new s1.Points(g1,new s1.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));h1.visible=!1,h1.renderOrder=3,T1.add(h1),new ResizeObserver(()=>{F(),k8()}).observe(B),$8(()=>{k8(),v2(),Q2()});function i1(Z,R=0){h2(k.target.clone(),W(k.getAzimuthalAngle())+Z,90-W(k.getPolarAngle())+R,n1(),90-W(k.maxPolarAngle))}function I2(Z){L1.zoom=Y(L1.zoom*Z,k.minZoom,k.maxZoom),L1.updateProjectionMatrix(),k.update(),X2()}D.onchange=()=>{let Z=D.value;if(Q("find-place").value)Q("find-place").value="",B3();Z?i2(Z):a1()},Q("fit").onclick=a1,Q("north").onclick=()=>i1(-W(k.getAzimuthalAngle())),Q("plus").onclick=()=>I2(1.35),Q("minus").onclick=()=>I2(0.7407407407407407),Q("turn-left").onclick=()=>i1(-45),Q("turn-right").onclick=()=>i1(45);let H2=Q("map-layers"),l1=Q("layers-button"),U8;function D8(Z){if(z3(H2,l1,Z),!Z)return;let R=I.get(r),c=Q("place-evidence");if(c.replaceChildren(),!R?.source)return;U8??=fetch("data/appearance-references.json").then((I1)=>{if(!I1.ok)throw Error(I1.status);return I1.json()}).catch(()=>{return U8=null,{}}),U8.then((I1)=>{let E1=I1[R.id];if(!E1||r!==R.id||H2.hidden||!c.isConnected)return;let j1=document.createElement("p");if(j1.textContent=E1.note+" ",E1.url){let x1=document.createElement("a");x1.href=E1.url,x1.target="_blank",x1.rel="noreferrer",x1.textContent="复核资料",j1.append(x1)}c.querySelector("[data-appearance]")?.remove(),j1.dataset.appearance="",c.append(j1)}),c.append(document.createTextNode(R.name+(R.heightNote?" · "+R.heightNote:"")+"。"+(R.formNote||"")+" "));for(let[I1,E1]of[[R.source,"位置来源"],[R.guide,R.heightNote?"标高依据":"校方导览"],[R.formSource,"立面资料"]]){if(!I1||!/^https?:/.test(I1))continue;let j1=document.createElement("a");j1.href=I1,j1.target="_blank",j1.rel="noreferrer",j1.textContent=E1,c.append(j1," ")}}l1.onclick=()=>D8(l1.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Z)=>{if(!H2.hidden&&!H2.contains(Z.target)&&!l1.contains(Z.target)&&!(j3()&&Z.target.closest("#orbit-canvas,#pins"))&&!Z.target.closest(".zoom,.orientation"))D8(!1)}),l1.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")D8(!1)}),H2.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")D8(!1),l1.focus()});function _2(){let Z=Number(Q("basemap").value),R=Z===0,c=R&&!c1.contours;Q("terrain-note").hidden=!c1.contours,c1.flat=!c,Z1.physical(c&&!Q("districts").checked&&!H2.querySelector("[data-layer=canopyHeights]").checked&&!H2.querySelector("[data-layer=compareWater]").checked),q1.set("baseline",Z),D1.visible=c;let I1=H2.querySelector("[data-layer=roads]").checked;if(b.roads.visible=R&&I1,X.roads.visible=c&&I1,b.sports.visible=R,X.sports.visible=c,H1.group.visible=c&&Q("trees").checked,Q("trees").disabled=!c,Q("outline-control").hidden=R,Q("baseline-credit").hidden=R,Q("raster-credit").hidden=R,Q("raster-credit").textContent=Z===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Z===3)Q("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Z===1)Q("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Z===2)Q("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";Q2()}Q("source-photo").addEventListener("click",()=>{let{x:Z,z:R}=k.target,c=Math.max(55,Math.min(650,n1()*0.54)),I1=[116.304+(Z-c)/85403.82,39.992-(R+c)/111034.48,116.304+(Z+c)/85403.82,39.992-(R-c)/111034.48],E1=new URLSearchParams({bbox:I1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});Q("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+E1}),Q("imagery-link").addEventListener("click",()=>{let{x:Z,z:R}=k.target,c=new URL("https://www.arcgis.com/apps/mapviewer/index.html");c.search=new URLSearchParams({basemap:"satellite",center:[116.304+Z/85403.82,39.992-R/111034.48].map((I1)=>I1.toFixed(6)).join(","),level:"18"}),Q("imagery-link").href=c.href}),Q("basemap").onchange=_2,Q("outlines").onchange=(Z)=>{q1.set("outlines",Z.target.checked),Q2()},Q("trees").onchange=_2,Q("name-density").onchange=(Z)=>{c1.density=Z.target.value,Q2()},Q("history-trees").onchange=(Z)=>{h1.visible=Z.target.checked,Q("history-legend").hidden=!h1.visible,Q2()},Q("coordinates").onchange=(Z)=>{c1.coordinates=Z.target.checked,Q("ground-readout").hidden=!Z.target.checked,Q("map-centre").hidden=!Z.target.checked,Q2()},Q("laser-points").onchange=(Z)=>{c1.laser=Z.target.checked,Q2()};for(let Z of H2.querySelectorAll("[data-layer]"))Z.onchange=()=>{let R=Z.dataset.layer;if(q1.set(R,Z.checked),R==="roads")b.roads.visible=Z.checked&&Number(Q("basemap").value)===0,X.roads.visible=b.roads.visible&&!c1.contours;if(R==="contours")c1.contours=Z.checked,Q("height-legend").hidden=!Z.checked,_2();if(R==="canopyHeights"||R==="compareWater")_2();if(R==="canopyHeights")Q("canopy-legend").hidden=!Z.checked;if(R==="compareWater")Q("water-legend").hidden=!Z.checked;Q2()};Q("contour-step").onchange=(Z)=>{c1.interval=Number(Z.target.value),q1.set("interval",c1.interval),H2.querySelector("[data-layer=contours]").checked=!0,q1.set("contours",!0),c1.contours=!0,Q("height-legend").hidden=!1,_2(),Q2()};let b2=Q("find-place"),J8=[...D.options].filter((Z)=>Z.value),K3=new Map(J8.map((Z)=>[Z.value,Z])),Y3=(Z)=>!!i8.find((R)=>R.place===Z||R.replaces.includes(Z)||R.clip?.model===Z)||!!I.get(Z)?.members?.some((R)=>i8.some((c)=>c.replaces.includes(R))),Q3=N6(J8.map((Z)=>I.get(Z.value)||{id:Z.value,name:Z.textContent}),{landmark:Y3,featured:(Z)=>p1.has(Z.id)||!!Z.major,locate:(Z)=>{let R=C1.get(Z.id),c=R?R.origin:r1.anchor(Z);return R?[c[0],c[2]]:[c.x,c.z]}}),y1=(Z,R,c)=>{let I1=!1;for(let E1=0,j1=Z.length-1;E1<Z.length;j1=E1++){let[x1,R2]=Z[E1],[k2,U2]=Z[j1];if(R2>c!==U2>c&&R<(k2-x1)*(c-R2)/(U2-R2)+x1)I1=!I1}return I1},O2=()=>{let{x:Z,z:R}=k.target;return{campus:y1(J1,Z,R)?"thu":"pku",at:[Z,R]}},g8={thu:"清华",pku:"北大"},T8=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),N2=Q("place-matches"),x8=new Map(J8.map((Z)=>[Z,Z.parentElement])),l8=!1;function e8(Z){if(!Z)return;if(b2.value="",N2.hidden=!0,B3(),i2(Z.value),b2.blur(),N2.contains(document.activeElement))B.focus({preventScroll:!0})}function B3(){let Z=b2.value.trim().toLowerCase(),R=O2(),c=Z?Q3(Z,R).map((E1)=>K3.get(E1.id)):J8,I1=Z?[]:o().map((E1)=>K3.get(E1)).filter(Boolean);if(!N2.hidden)N2.hidden=!Z&&!I1.length;if((Z||I1.length)&&document.activeElement===b2){N2.replaceChildren();let E1=new Map;if(!Z)E1.set("最近",I1);for(let j1 of Z?c.slice(0,8):[]){let x1=I.get(j1.value)?.campus==="thu"?"thu":"pku",R2=x8.get(j1).label,k2=x1===R.campus||R2.includes(g8[x1])?R2:R2+" · "+g8[x1];if(!E1.has(k2))E1.set(k2,[]);E1.get(k2).push(j1)}for(let[j1,x1]of E1){let R2=document.createElement("div");R2.className="match-section",R2.setAttribute("role","presentation"),R2.textContent=j1,N2.append(R2);for(let k2 of x1){let U2=document.createElement("button");U2.type="button",U2.title=k2.textContent,U2.setAttribute("aria-label",k2.textContent+"，"+j1);let D2=document.createElement("i"),V2=document.createElement("span"),s2=document.createElement("b");D2.className="match-glyph",D2.setAttribute("aria-hidden","true"),D2.innerHTML=y0(k2.textContent,x8.get(k2).label),s2.textContent=k2.textContent,V2.append(s2),U2.append(D2,V2),U2.onclick=()=>e8(k2),N2.append(U2)}}if(Z&&!c.length){let j1=document.createElement("p");j1.textContent="没有匹配的地点",N2.append(j1)}if(!T8.matches){let j1=b2.closest(".location");N2.style.top=j1.offsetTop+j1.offsetHeight+8+"px",N2.style.left=j1.offsetLeft+"px",N2.style.width=Math.max(j1.offsetWidth,340)+"px"}N2.hidden=!1}if(!T8.matches||l8){if(Z||l8){for(let E1 of m1.values())E1.replaceChildren();for(let E1 of T8.matches?J8:c)x8.get(E1).append(E1)}l8=!!Z&&!T8.matches,D.options[0].textContent=Z&&!c.length?"没有匹配的地点":"浏览校园",D.value=l8?"":r}return c[0]}function F0(){if(T8.matches&&document.activeElement===b2)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",F0),b2.onfocus=()=>{F0(),B3()},b2.oninput=B3,b2.onkeydown=(Z)=>{if(Z.isComposing)return;if(Z.key==="Enter")e8(B3()),Z.preventDefault();if(Z.key==="ArrowDown"&&!N2.hidden)Z.preventDefault(),N2.querySelector("button")?.focus();if(Z.key==="Escape")N2.hidden=!0,b2.blur()};let C0=(Z)=>{if(!N2.contains(Z.relatedTarget)&&Z.relatedTarget!==b2)N2.hidden=!0};b2.addEventListener("focusout",C0),N2.addEventListener("focusout",C0),N2.onkeydown=(Z)=>{if(Z.key==="Escape"){b2.focus(),N2.hidden=!0;return}if(Z.key==="ArrowDown"||Z.key==="ArrowUp"){Z.preventDefault();let R=[...N2.querySelectorAll("button")],c=R.indexOf(Z.target);(Z.key==="ArrowDown"?R[c+1]:R[c-1]||b2)?.focus()}},T8.addEventListener("change",()=>{N2.hidden=!0,B3()});let s8=null;G.addEventListener("pointerdown",(Z)=>{s8=Z.isPrimary&&Z.button===0&&!Z.shiftKey?[Z.clientX,Z.clientY]:null}),G.addEventListener("pointercancel",()=>s8=null),G.addEventListener("pointermove",(Z)=>{if(s8&&Math.hypot(s8[0]-Z.clientX,s8[1]-Z.clientY)>4)s8=null});function R0(Z,R){if(!$1||!D1.visible)return;let c=G.getBoundingClientRect();S.set((Z-c.left)/c.width*2-1,1-(R-c.top)/c.height*2),_.setFromCamera(S,L1);let I1=[P.pick(_),x.pick(_),f.pick(_)].filter(Boolean).sort((E1,j1)=>E1.distance-j1.distance)[0];if(I1)i2(I1.id)}G.addEventListener("pointerup",(Z)=>{if(s8)R0(Z.clientX,Z.clientY);s8=null});let W6=x0(G,{read:()=>({x:k.target.x,z:k.target.z,heading:W(k.getAzimuthalAngle()),pitch:90-W(k.getPolarAngle()),span:n1()}),apply:(Z)=>h2(new s1.Vector3(Z.x,k.target.y,Z.z),Z.heading,Z.pitch,Z.span),limits:()=>({min:200/k.maxZoom,max:200/k.minZoom}),fixed:()=>q,start:()=>k.dispatchEvent({type:"start"}),end:()=>k.dispatchEvent({type:"end"}),pick:R0});return window.addEventListener("keydown",(Z)=>{if(!E()||Z.target.closest?.("select,input,a,button")||Z.ctrlKey||Z.metaKey)return;switch(Z.key){case"ArrowLeft":i1(-10);break;case"ArrowRight":i1(10);break;case"ArrowUp":i1(0,5);break;case"ArrowDown":i1(0,-5);break;case"+":case"=":I2(1.25);break;case"-":I2(0.8);break;case"Home":a1();break;default:return}Z.preventDefault()}),G.addEventListener("webglcontextlost",(Z)=>{Z.preventDefault(),O1.lose()}),G.addEventListener("webglcontextrestored",()=>O1.restore()),{resume(Z){let R=new URLSearchParams(location.search).get("pixel")==="1",c=R&&new URLSearchParams(location.search).get("panel")==="weather"&&(!e||Z);q=R,k.enableRotate=!q,$.classList.toggle("fixed-projection",q),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",q);for(let E1 of $.querySelectorAll("nav a"))if(E1.dataset.resume===(q?"pixel":"orbit"))E1.setAttribute("aria-current","page");else E1.removeAttribute("aria-current");if(q)W1(!1);else W1(Q("rotate-mode").getAttribute("aria-pressed")==="true");if(Q("north").disabled=q,q)document.title="云上校园 · 等距模式";if(Z1.resume(),F(),k8(),!e)h2(new s1.Vector3,40,34,320),e=!0,Z=!0;if(Z)W2();if(L(),c&&Q("env-panel").hidden)Q("env-button").click();z2(),v2(),Q2()},suspend(){if(W6.cancel(),Z1.suspend(),Q1.release(),A2.release(),clearTimeout(l2),j2=!1,$.classList.remove("manipulating"),f?.motion(!1),Z1.motion(!1),clearTimeout(K2),clearTimeout(f1),f1=0,cancelAnimationFrame(b1),b1=0,D8(!1),Q("env-button").getAttribute("aria-expanded")==="true")Q("env-button").click()},flush:z2}}export{x9 as mountOrbit};
