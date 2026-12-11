import{a as s8,b as u0,c as V6,d as W6,e as M6,f as U6,g as G6}from"./app-mnbkwz3q.js";import{la as h3,ma as S8,na as p2,oa as N6}from"./app-hfxnr8w7.js";import{pa as a3,qa as V5,ra as L3,sa as X3,ua as Z3,va as t3}from"./app-3k7vrh9e.js";import{Ja as z3,Ka as G3,La as a2,Ma as x2,Na as Q6,Oa as l3,Pa as X8,Qa as B6,Ra as H6,Ta as k3}from"./app-kmnrtnd8.js";import{rc as X1}from"./app-ch9kdhag.js";function w0($,J,K,U,A){let Y=K.heading*Math.PI/180,H=K.span/A,Q=($-U/2)*H,G=(J-A/2)*H/Math.sin(K.pitch*Math.PI/180);return[Q*Math.cos(Y)+G*Math.sin(Y),G*Math.cos(Y)-Q*Math.sin(Y)]}function g0([$,J]){let K=J.x-$.x,U=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(K,U)),angle:Math.atan2(U,K)}}function I6($,J,K){if(K)return"transform";let[U,A]=J.map((Q,G)=>({x:Q.x-$[G].x,y:Q.y-$[G].y})),Y=Math.hypot(U.x+A.x,U.y+A.y)/2,H=Math.hypot(U.x-A.x,U.y-A.y)/2;if(Y>=5&&Y>H*1.4&&U.x*A.x+U.y*A.y>0)return"orbit";if(H>=5)return"transform";return null}function _6($,J,K,U,A,Y,H,Q){let G={...$},D=J[0],L=K[0];if(K.length===2){if(D=g0(J),L=g0(K),U==="orbit")return G.heading-=(L.x-D.x)*0.3,G.pitch=Math.max(20,Math.min(65,$.pitch-(L.y-D.y)*0.22)),G;G.span=Math.min(Q.max,Math.max(Q.min,$.span*D.distance/L.distance));let W=L.angle-D.angle;if(!A)G.heading+=Math.atan2(Math.sin(W),Math.cos(W))*180/Math.PI}let Z=w0(D.x,D.y,$,Y,H),V=w0(L.x,L.y,G,Y,H);return G.x+=Z[0]-V[0],G.z+=Z[1]-V[1],G}function x0($,{read:J,apply:K,limits:U,fixed:A,start:Y,end:H,pick:Q}){let G=new Map,D=[],L=[],Z=null,V=null,W=0,I=()=>Array.from(G.values());function R(){if(cancelAnimationFrame(W),W=0,!G.size||G.size>2)return;let x=I();if(x.every((C,$1)=>C.x===D[$1].x&&C.y===D[$1].y))return;if(x.length===2){let C=I6(L,x,A());if(C)Z=C,L=x;if(!Z)return}if(x.length===1&&V)return;K(_6(J(),D,x,Z,A(),$.clientWidth,$.clientHeight,U())),D=x}function k(){D=I(),L=D,Z=null}function g(x){let C=$.getBoundingClientRect();return{x:x.clientX-C.left,y:x.clientY-C.top}}function _(x){if(x.pointerType!=="touch")return;x.stopImmediatePropagation(),R();let C=g(x);if(V=G.size===0?C:null,!G.size)Y();G.set(x.pointerId,C),$.setPointerCapture(x.pointerId),k()}function P(x){if(!G.has(x.pointerId))return;x.stopImmediatePropagation();let C=g(x);if(V&&Math.hypot(V.x-C.x,V.y-C.y)>4)V=null;if(G.set(x.pointerId,C),!W)W=requestAnimationFrame(R)}function S(x){if(!G.has(x.pointerId))return;if(x.stopImmediatePropagation(),x.type==="pointerup")P(x);else V=null;if(R(),G.delete(x.pointerId),k(),!G.size){if(H(),V)Q(x.clientX,x.clientY)}V=null}function j(){cancelAnimationFrame(W),W=0,V=null;let x=[...G.keys()];G.clear(),k();for(let C of x)if($.hasPointerCapture(C))$.releasePointerCapture(C);if(x.length)H()}for(let[x,C]of Object.entries({pointerdown:_,pointermove:P,pointerup:S,pointercancel:S,lostpointercapture:S}))$.addEventListener(x,C,!0);return window.addEventListener("blur",j),{cancel:j}}import*as d2 from"three";import*as k2 from"three";var T1={envSun:{value:new k2.Vector3(0,1,0)},envBeam:{value:new k2.Vector3(1,1,1)},envSky:{value:new k2.Vector3(0.7,0.7,0.7)},envGround:{value:new k2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new k2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new k2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new k2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new k2.Vector4},envPhenology:{value:new k2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new k2.Vector3},envGlow:{value:new k2.Vector3},envFocus:{value:new k2.Vector3},envEye:{value:new k2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new k2.Matrix4},envNearInfo:{value:new k2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new k2.Matrix4},envTopInfo:{value:new k2.Vector4(640,200,0,0)},envHeightMask:{value:0}},P6=[0.085,0.16,0.33],A6=[0.05,0.06,0.07];function o3($,J){let K=Math.max($,-3),U=1/(Math.sin(K*Math.PI/180)+0.15*Math.pow(K+3.885,-1.253));return P6.map((A,Y)=>Math.exp(-(A+A6[Y]*(1+4*J))*U))}var v0=($,J,K)=>{return $=Math.min(1,Math.max(0,($-J)/(K-J))),$*$*(3-2*$)},n3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function i3({alt:$,cloud:J,rain:K,snow:U,haze:A,day:Y,twilight:H,daylight:Q}){let G=(o,B1)=>Math.exp(-(((Y-o)/B1)**2)),D=G(205,60),L=G(15,50)+G(365,50),Z=0.08+0.1*D-0.03*L+0.6*A+0.15*K,V=o3(60,Z),W=o3(Math.max($,-1),Z).map((o,B1)=>(o/V[B1])**0.6),I=o3(Math.max($,6),Z).map((o,B1)=>(o/V[B1])**0.6),R=n3(I),k=[1.42,0.88,0.47],g=1-v0($,-1,7),_=I.map((o,B1)=>o/R*(1-g)+k[B1]*g),P=v0($,-1,0.6),S=Math.max(n3(W),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),j=0.92+0.06*Q,x=_.map((o)=>j*o*S*P*(1-J*0.94)),C=J*H*(0.3+0.08*Q-0.07*K+0.06*U),$1=(0.72-0.14*Q*(1-J))*(1-J)+J,f=[(0.46+0.1*H+0.3*Q)*$1+C,(0.55+0.09*H+0.255*Q)*$1+C*0.97,(0.69+0.03*H+0.22*Q)*$1+C*0.9],Z1=n3(f),J1=Math.min(1,Z*0.9+A*0.6);f=f.map((o,B1)=>o*(1-J1)+Z1*[1.03,1,0.96][B1]*J1);let y=f.map((o,B1)=>o*[0.7,0.66,0.56][B1]+x[B1]*0.16*[1,0.96,0.88][B1]);return{beam:x,sky:f,ground:y}}function b0($,J,K){let U=null,A=0,Y=new k2.OrthographicCamera;Y.layers.set(2);let H=new k2.Color(16777215);return{render(Q,G,D,L){if(A!==D)U?.dispose(),U=new k2.WebGLRenderTarget(D,D,{minFilter:k2.NearestFilter,magFilter:k2.NearestFilter,generateMipmaps:!1}),A=D;let Z=new k2.Box3().setFromPoints(G),V=Z.getCenter(new k2.Vector3);Y.position.set(V.x,Z.max.y+10,V.z),Y.up.set(0,0,-1),Y.lookAt(V.x,Z.min.y,V.z),Y.updateMatrixWorld();let W=Math.max(Z.max.x-Z.min.x,Z.max.z-Z.min.z);Object.assign(Y,{left:-W/2,right:W/2,top:W/2,bottom:-W/2,near:1,far:Z.max.y-Z.min.y+20}),Y.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),J.envTopInfo.value.set(W,Y.far-Y.near,0,0);let{background:I,overrideMaterial:R}=Q,k=$.getRenderTarget();Q.background=H,Q.overrideMaterial=K;let g=(_)=>{$.setRenderTarget(_),$.render(Q,Y)};if(L)L(U,g);else g(U);$.setRenderTarget(k),Q.overrideMaterial=R,Q.background=I,J.envTop.value=U.texture},dispose(){U?.dispose(),J.envTop.value=null}}}var r2=`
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
`;var O6=40;function f0($,J,K){let U=new d2.Scene,A=new d2.Camera,Y=new d2.Frustum,H=new d2.Matrix4,Q=J.map(([P,S])=>new d2.Box3(new d2.Vector3(P,-12,S),new d2.Vector3(P+64,20,S+64))),G=matchMedia("(prefers-reduced-motion: reduce)"),D={...T1,frame:{value:null},crop:{value:new d2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new d2.Matrix4},upUV:{value:new d2.Vector2},ceiling:{value:1},texel:{value:new d2.Vector2(1,1)}},L=new d2.Vector4,Z=new d2.ShaderMaterial({uniforms:D,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),V=new d2.Mesh(new d2.PlaneGeometry(2,2),Z);V.frustumCulled=!1,U.add(V);let W,I;function R(){clearTimeout(W),cancelAnimationFrame(I)}function k(){if(document.hidden||!D.frame.value)return;if(D.seconds.value=performance.now()/1000,$.render(U,A),D.waves.value>0&&!G.matches)W=setTimeout(()=>{I=requestAnimationFrame(k)},40)}function g(P){return P.updateMatrixWorld(),Y.setFromProjectionMatrix(H.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse)),Q.some((S)=>Y.intersectsBox(S))}function _(){if(R(),!document.hidden)K()}return G.addEventListener("change",_),document.addEventListener("visibilitychange",_),{reach(P){return P.updateMatrixWorld(),L.set(0,1,0,0).applyMatrix4(P.matrixWorldInverse),2*O6*Math.abs(L.y)},eligible(P){return!G.matches&&!document.hidden&&g(P)},present(P,S,j){R(),D.frame.value=S.texture,D.crop.value.copy(S.crop),D.ceiling.value=S.ceiling??1;let x=S.texture.image;if(x?.width)D.texel.value.set(1/x.width,1/x.height);D.waves.value=j,D.toWorld.value.multiplyMatrices(P.matrixWorld,P.projectionMatrixInverse),L.set(0,1,0,0).applyMatrix4(P.matrixWorldInverse).applyMatrix4(P.projectionMatrix),D.upUV.value.set(L.x*0.5,L.y*0.5),k()},stop:R,release(){R(),D.frame.value=null}}}var T8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",E6={gate:T8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:T8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:T8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:T8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:T8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:T8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:T8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:T8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:T8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:T8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:T8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:T8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:T8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},F6=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function L6($="",J=""){for(let K of[$,J])for(let[U,A]of F6)if(A.test(K))return U;return"pin"}function y0($,J){return E6[L6($,J)]}function h0($,J,K){let[U,A,Y,H]=u0.bounds,Q=360,G=J.getAzimuthalAngle(),D=J.getPolarAngle(),L=Math.sin(G),Z=Math.cos(G),V=Math.max(0.1,Math.cos(D)),W=Math.sin(D)/V,I=($.right-$.left)/($.top-$.bottom),R=I*Math.abs(Z)+Math.abs(L)/V,k=I*Math.abs(L)+Math.abs(Z)/V,g=Math.min((Y-U-720)/R,(H-A-720)/k),_=Math.min(($.top-$.bottom)/$.zoom,g),P=J.target,S=(o,B1,F)=>Math.max(B1,Math.min(F,o));P.y=S(P.y,-10,100);let j=_*R/2,x=_*k/2,C=P.y*W*L,$1=P.y*W*Z;P.x=S(P.x,Math.max(K[0],U+360+j+C),Math.min(K[2],Y-360-j+C)),P.z=S(P.z,Math.max(K[1],A+360+x+$1),Math.min(K[3],H-360-x+$1));let f=_*0.65*W+500,Z1=Math.max(3600,f+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(Z1).add(P);let J1=($.top-$.bottom)/_,y=Z1+f+400;if(Math.abs($.zoom-J1)>0.0000000001||Math.abs($.far-y)>0.001)$.zoom=J1,$.far=y,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as W8 from"three";function p0($){let J=new W8.OrthographicCamera,K=new W8.Matrix4,U=new W8.Matrix4,A=new W8.Vector2,Y=new W8.Vector4,H={texture:null,crop:Y,drawn:!1,ceiling:1},Q=new Map,G=null,D="",L=!1,Z=!1,V=[0,0,0,0],W=[],I=new W8.Vector3;function R(g,_){let P=1/0,S=1/0,j=-1/0,x=-1/0;for(let C of W)for(let $1=0;$1<8;$1++){I.set($1&1?C.max.x:C.min.x,$1&2?C.max.y:C.min.y,$1&4?C.max.z:C.min.z).applyMatrix4(U);let f=(I.x+1)/2*g,Z1=(I.y+1)/2*_;P=Math.min(P,f),S=Math.min(S,Z1),j=Math.max(j,f),x=Math.max(x,Z1)}return P=Math.max(V[0],Math.floor(P)-2),S=Math.max(V[1],Math.floor(S)-2),j=Math.min(V[2],Math.ceil(j)+2),x=Math.min(V[3],Math.ceil(x)+2),j>P&&x>S?[P,S,j-P,x-S]:null}function k(g){K.copy(U).multiply(g.matrixWorld).multiply(g.projectionMatrixInverse);let _=K.elements;Y.set(_[0],_[5],(1+_[12]-_[0])/2,(1+_[13]-_[5])/2)}return{get damageDraw(){return Boolean(H.damageDraw)},invalidate(){L=!1,W.length=0},damage(g){if(!L)return;for(let _ of g)W.push(_.clone())},get scissored(){return V[2]-V[0]<(G?.width||0)||V[3]-V[1]<(G?.height||0)},release(){for(let g of Q.values())g.dispose();Q.clear(),G=null,D="",H.texture=null,L=!1},capture(g,_,P=1,S=4,j=0){if(g.updateMatrixWorld(),$.getDrawingBufferSize(A),P<1)A.set(Math.max(1,Math.round(A.x*P)),Math.max(1,Math.round(A.y*P)));S=Math.min(S,$.capabilities.maxSamples);let x=P+"/"+S;if(x!==D)D=x,L=!1,G=Q.get(D)||null;H.drawn=!1;let C=0.87,$1=Math.ceil(A.y*(1/C-1)/2),f=j?Math.ceil(A.y*0.75):0,Z1=(g.top-g.bottom)/g.zoom/A.y,J1=j?Math.min($1+f,Math.max($1,Math.ceil(j/Z1))):0,y=A.x+2*Math.ceil(A.x*(1/C-1)/2),o=A.y+2*$1+f;if(!G){G=new W8.WebGLRenderTarget(y,o,{minFilter:W8.LinearFilter,magFilter:W8.LinearFilter,generateMipmaps:!1,samples:S}),Q.set(D,G);for(let[t,U1]of Q)if(Q.size>2&&U1!==G)U1.dispose(),Q.delete(t)}else if(G.width!==y||G.height!==o)G.setSize(y,o),L=!1;if(L)k(g);if(L)Y.z=Math.round(Y.z*y)/y,Y.w=Math.round(Y.w*o)/o;let B1=Y.z*y,F=Y.w*o,V1=B1+Y.x*y,W1=Math.min(o,F+Y.y*o+J1),h=16,a=!L||J.quaternion.angleTo(g.quaternion)>0.000001||Math.abs(Y.x*y/A.x-1)>0.00001||Math.abs(Y.y*o/A.y-1)>0.00001;if(a||B1<V[0]+(j&&V[0]>0?h:0)-0.001||F<V[1]-0.001||V1>V[2]-(j&&V[2]<y?h:0)+0.001||W1>V[3]+0.001||F+Y.y*o>V[3]+0.001){J.copy(g),J.left*=y/A.x,J.right*=y/A.x;let t=g.top+g.bottom+f*(g.top-g.bottom)/A.y/g.zoom,U1=(g.top-g.bottom)*(A.y+2*$1+f)/A.y/2;J.top=t/2+U1,J.bottom=t/2-U1,J.updateProjectionMatrix(),J.updateMatrixWorld(),U.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let S1=(y-A.x)/2,R1=Z&&a,v1=j?Math.min(o,2*$1+A.y+J1):o;if(R1)V.splice(0,4,Math.max(0,S1-(j?h:0)),$1,Math.min(y,S1+A.x+(j?h:0)),j?v1:$1+A.y);else V.splice(0,4,0,0,y,v1);let B2=$.getRenderTarget();G.scissor.set(V[0],V[1],V[2]-V[0],V[3]-V[1]),G.scissorTest=R1,$.setRenderTarget(G);try{_(J)}finally{G.scissorTest=!1,G.scissor.set(0,0,y,o),$.setRenderTarget(B2)}L=!0,H.drawn=!0,W.length=0,k(g),Z=!0}else if(W.length){let t=R(y,o);if(W.length=0,t){let U1=$.getRenderTarget();G.scissor.set(...t),G.scissorTest=!0,$.setRenderTarget(G),H.damageDraw=!0;try{_(J)}finally{H.damageDraw=!1,G.scissorTest=!1,G.scissor.set(0,0,y,o),$.setRenderTarget(U1)}H.drawn=!0}Z=!1}else Z=!1;return H.texture=G.texture,H.ceiling=V[3]/o,H}}}import*as n2 from"three";import*as c0 from"three";var m0={"art/3d/campus-first.bin.gz":{revision:"37efeee555b60e46",scale:0.06,sha:"349a557f8d69b866",source:"art/3d/catalog.json",triangles:29048},"art/3d/geography-first.webp":{revision:"196b61d0c6010a53",sha:"5616a4f74312468a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"85965cd9deb3eecf",sha:"381e8d171cccb149",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"333e2278e7405dc2",sha:"0cb1b29662bbbfe5",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"efbaf5ba8fd248d2",sha:"f39c41cf124ed50b",source:"art/tsinghua/terrain.dat"}};function B8($,J){let K=globalThis.campusEarly,U=K?.get($);if(U)return K.delete($),U;return fetch($,J)}function s3($){let J=m0[$]?.revision;return J?$+"?v="+J:$}function W3($){let J=s3($);return globalThis.campusEarly?.has(J)?J:null}function T3(){let $;return{promise:new Promise((K)=>{$=K}),open:$}}var d0=T3(),l0=T3(),o0=T3(),R3=d0.promise,R8=l0.promise,q6=o0.promise;function n0(){l0.open()}var J3=R8.then(()=>c8()),i0=T3(),M3=i0.promise.then(()=>c8());function s0(){i0.open()}function r0(){d0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function a0(){o0.open()}var c8=()=>q6.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function T6($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let K=URL.createObjectURL($);try{let U=new Image;return U.src=K,await U.decode(),U}finally{URL.revokeObjectURL(K)}}async function Z8($,{priority:J,cache:K,flipY:U=!1}={}){let A={...J&&{priority:J},...K&&{cache:K}},Y=await(J||K?fetch($,A):B8($));if(!Y.ok)throw Error($+" "+Y.status);let H=await T6(await Y.blob(),U),Q=new c0.Texture(H);return Q.flipY=U&&!(globalThis.ImageBitmap&&H instanceof ImageBitmap),Q.needsUpdate=!0,Q}import*as _8 from"three";function S3($,J,K,U){let A=K.reduce((I,R)=>I+R.position.length/3,0),Y=Object.fromEntries(Object.entries(U).map(([I,R])=>[I,new Float32Array(A*R)])),H=Object.fromEntries(Object.entries(Y).map(([I,R])=>[I,new _8.BufferAttribute(R,U[I])])),Q=()=>{let I=new _8.BufferGeometry;for(let[R,k]of Object.entries(H))I.setAttribute(R,k);return I},G=[],D=Y.position,L=new _8.Vector3,Z=0;for(let I of K){let R=I.position.length/3;for(let[P,S]of Object.entries(Y))S.set(I[P],Z*U[P]);let k=Q();k.setDrawRange(Z,R);let g=k.boundingBox=new _8.Box3;for(let P=Z;P<Z+R;P++)g.expandByPoint(L.fromArray(D,P*3));k.boundingSphere=g.getBoundingSphere(new _8.Sphere);let _=new _8.Mesh(k,J);$.add(_),G.push(_),Z+=R}let V=Q();V.boundingBox=G.reduce((I,R)=>I.union(R.geometry.boundingBox),new _8.Box3),V.boundingSphere=V.boundingBox.getBoundingSphere(new _8.Sphere);let W=new _8.Mesh(V,J);return W.visible=!1,$.add(W),{setWide(I){if(W.visible===I)return;W.visible=I;for(let R of G)R.visible=!I}}}var r3=null;function t0($){r3=$}function d8($,J){if(!r3){J();return}let K=!1,U=()=>{if(!K)K=!0,J()};r3($).then(U,U)}var l8=-1,j3=-0.5,e0=2.5;var $5="art/tsinghua/";async function F3($){return p2($5+$+".json",{options:{cache:"no-cache"},fetcher:B8})}async function J5(){await R8;let[$,J,K]=await Promise.all([p2($5+"street-mesh.bin.gz",{read:"blob"}),F3("field-lines"),F3("oneway")]),U=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(U.length%7)throw Error("Incomplete regional pavement mesh");return{packed:U,lines:J,directions:K}}function Z5($,J,K,U){let A=new n2.Group,Y=new Map,H=null,Q=!1,G=()=>new n2.BufferGeometry().setAttribute("position",new n2.Float32BufferAttribute([],3)),D=new n2.Mesh(G(),new n2.MeshBasicMaterial({color:14737102,side:n2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1})),L=new n2.Mesh(G(),new n2.MeshBasicMaterial({color:16772013,side:n2.DoubleSide}));L.visible=!1,A.add(L),$.add(A,D),Promise.all([K,c8()]).then(([V])=>Z(V)).catch((V)=>console.error("Regional streets",V));function Z({packed:V,lines:W,directions:I}){let R=new n2.ShaderMaterial({uniforms:J.thematic,side:n2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${r2}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let _=0;_<V.length;_+=7){let P=V[_+6],S=Math.floor(V[_]/24000)+","+Math.floor(V[_+1]/24000);if(!Y.has(S))Y.set(S,{pos:[],kind:[]});let j=Y.get(S);for(let x=0;x<3;x++){let C=V[_+x*2]/100,$1=V[_+x*2+1]/100,f=P===1?0.19:P===2?0.11:P===3?0.13:0.23+(P-4)*0.035;j.pos.push(C,J.height(C,$1)+f,$1),j.kind.push(P)}}if(Y.size)H=S3(A,R,[...Y.values()].map((_)=>({position:_.pos,roadType:_.kind})),{position:3,roadType:1}),H.setWide(Q),A.traverse((_)=>{if(_.isMesh)_.renderOrder=j3});let k=[];for(let _ of W)for(let P=1;P<_.length;P++){let Z1=function(J1,y){let o=S[0]+(j[0]-S[0])*J1+C*y,B1=S[1]+(j[1]-S[1])*J1+$1*y;return[o,J.height(o,B1)+0.06,B1]},S=_[P-1],j=_[P],x=Math.hypot(j[0]-S[0],j[1]-S[1]);if(x<0.01)continue;let C=(j[1]-S[1])*0.09/x,$1=(S[0]-j[0])*0.09/x,f=Math.ceil(x/3);for(let J1=0;J1<f;J1++){let y=J1/f,o=(J1+1)/f;for(let B1 of[Z1(y,-1),Z1(o,-1),Z1(o,1),Z1(y,-1),Z1(o,1),Z1(y,1)])k.push(...B1)}}D.geometry.dispose(),D.geometry=new n2.BufferGeometry,D.geometry.setAttribute("position",new n2.Float32BufferAttribute(k,3));let g=[];for(let[_,P,S,j]of I)for(let[x,C]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let $1=_+x*S-C*j,f=P+x*j+C*S;g.push($1,J.height($1,f)+0.53,f)}L.geometry.dispose(),L.geometry=new n2.BufferGeometry,L.geometry.setAttribute("position",new n2.Float32BufferAttribute(g,3)),U()}return{roads:A,sports:D,guide:L,setWide(V){Q=V,H?.setWide(V)}}}import*as M8 from"three";var X5=1.5;function R6($){let J=new DataView($),K=J.getInt32(0,!0),U=[],A=4;for(let Y=0;Y<K;Y++){let H=J.getUint16(A,!0),Q=J.getUint8(A+2),G=J.getUint8(A+3),D=J.getUint8(A+4),L=J.getUint8(A+5)/8;A+=6;let Z=J.getInt32(A,!0),V=J.getInt32(A+4,!0);A+=8;let W=[[Z/4,V/4]];for(let R=1;R<H;R++)Z+=J.getInt16(A,!0),V+=J.getInt16(A+2,!0),A+=4,W.push([Z/4,V/4]);let I=new Uint8Array($,A,H-1).slice();A+=H-1,U.push({points:W,cls:Q,lanes:G,oneway:D&1,layer:D>>1,half:L,marks:I})}return U}async function K5(){await R8;let $=await p2("art/environment/city-streets.bin.gz",{read:"blob"});return R6(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function Y5($,J,K,U,A,Y){let H={...U.thematic,viewport:{value:new M8.Vector2(1,1)},depthScale:{value:0.0001}},Q=new M8.ShaderMaterial({uniforms:H,side:M8.DoubleSide,vertexShader:`
    uniform vec2 viewport;
    attribute vec2 miter;attribute vec4 road;attribute vec3 meta;
    varying vec3 p;varying vec2 lateral;varying vec3 info;varying float along,mark;
    void main(){
      float hw=road.x,side=road.y;
      vec3 m=vec3(miter.x,0.,miter.y);
      vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(position+m,1.);
      // Pixels per metre across the road (the miter vector is ≥ 1 m long): the ribbon is the
      // carriageway plus a margin of ${X5} px for the fragment shader's box filter.
      float ppm=max(length((b.xy/b.w-a.xy/a.w)*viewport*.5),1e-4);
      float reach=hw+${X5}/ppm;
      p=position+m*side*reach;
      lateral=vec2(side*reach,hw);along=road.z;mark=road.w;info=meta;
      vec4 v=modelViewMatrix*vec4(p,1.);
      // Drawn over the city plane (and its surface-model humps between the 12 m samples): pulled
      // toward the eye in depth only, which leaves the orthographic image where it is.
      v.z+=.35+.04*(2.-meta.z);
      gl_Position=projectionMatrix*v;
    }`,fragmentShader:`
    ${r2}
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
    }`}),G=new M8.Mesh(new M8.BufferGeometry,Q);G.frustumCulled=!1,G.visible=!1;let D=new M8.Vector2;G.onBeforeRender=(Z,V,W)=>{Z.getDrawingBufferSize(D);let I=Z.getRenderTarget();if(I)D.set(I.width,I.height);H.viewport.value.copy(D),H.depthScale.value=0.2/Math.max(1,W.far-W.near)},$.add(G),Promise.all([A,c8()]).then(([Z])=>L(Z)).catch((Z)=>console.error("City streets",Z));function L(Z){let[V,W,I,R]=K,k=[],g=[],_=[],P=[],S=[];for(let x of Z){let C=[],$1=[];for(let h=1;h<x.points.length;h++){let[a,t]=x.points[h-1],[U1,S1]=x.points[h],R1=Math.hypot(U1-a,S1-t),v1=Math.max(a,U1)>V-50&&Math.min(a,U1)<I+50&&Math.max(t,S1)>W-50&&Math.min(t,S1)<R+50,B2=Math.max(1,Math.ceil(R1/(v1?12:400)));for(let $2=h===1?0:1;$2<=B2;$2++)if(C.push([a+(U1-a)*$2/B2,t+(S1-t)*$2/B2]),$2>0)$1.push(x.marks[h-1])}if(C.length<2)continue;let f=[0];for(let h=1;h<C.length;h++)f.push(f[h-1]+Math.hypot(C[h][0]-C[h-1][0],C[h][1]-C[h-1][1]));let Z1=C.map(([h,a])=>J(h,a)),J1=new Float32Array(C.length);for(let h=1;h<C.length;h++){let[a,t]=C[h-1],[U1,S1]=C[h],R1=f[h]-f[h-1],v1=Math.ceil(R1/3),B2=0;if(R1<60)for(let $2=1;$2<v1;$2++){let a1=$2/v1;B2=Math.max(B2,J(a+(U1-a)*a1,t+(S1-t)*a1)-(Z1[h-1]+(Z1[h]-Z1[h-1])*a1))}J1[h-1]=Math.max(J1[h-1],B2),J1[h]=Math.max(J1[h],B2)}let y=x.half,o=(h,a)=>{let t=a[0]-h[0],U1=a[1]-h[1],S1=Math.hypot(t,U1)||1;return[t/S1,U1/S1]},B1=o(C[0],C[1]),F=o(C.at(-2),C.at(-1)),V1=[],W1=C.length-1;V1.push([C[0][0]-B1[0]*y,C[0][1]-B1[1]*y,Z1[0]+J1[0],-B1[1],B1[0],-y]);for(let h=0;h<=W1;h++){let a=o(C[Math.max(0,h-1)],C[h===0?1:h]),t=o(C[h===W1?h-1:h],C[Math.min(W1,h+1)]),U1=-(a[1]+t[1]),S1=a[0]+t[0],R1=Math.hypot(U1,S1);if(R1<0.001)U1=-a[1],S1=a[0];else U1/=R1,S1/=R1;let v1=Math.max(0.5,U1*-a[1]+S1*a[0]);V1.push([C[h][0],C[h][1],Z1[h]+J1[h],U1/v1,S1/v1,f[h]])}V1.push([C[W1][0]+F[0]*y,C[W1][1]+F[1]*y,Z1[W1]+J1[W1],-F[1],F[0],f[W1]+y]);for(let h=1;h<V1.length;h++){let a=h===1||h===V1.length-1?0:$1[h-2],t=k.length/3;for(let[U1,S1,R1,v1,B2,$2]of[V1[h-1],V1[h]])for(let a1 of[-1,1])k.push(U1,R1,S1),g.push(v1,B2),_.push(x.half,a1,$2,a),P.push(x.lanes,x.oneway,x.cls);S.push(t,t+1,t+2,t+1,t+3,t+2)}}let j=G.geometry;j.setAttribute("position",new M8.Float32BufferAttribute(k,3)),j.setAttribute("miter",new M8.Float32BufferAttribute(g,2)),j.setAttribute("road",new M8.Float32BufferAttribute(_,4)),j.setAttribute("meta",new M8.Float32BufferAttribute(P,3)),j.setIndex(S),G.visible=!0,Y()}return{mesh:G}}import*as y1 from"three";function S6($,J,K,U,A){let Y=document.createElement("canvas");Y.width=Y.height=$*2;let H=Y.getContext("2d");if(!H)return"none";H.scale(2,2),H.lineCap="round";let Q=K==="rain"||K==="mixed"||K==="hail",G=Q?J?14800:10500:J?22500:16500,D=Math.round($*$*U/G),L=Math.ceil(Math.sqrt(D)),Z=Math.ceil(D/L);for(let V=0;V<D;V++){let W=(V%L+0.09+Math.random()*0.82)*$/L,I=(Math.floor(V/L)+0.12+Math.random()*0.7)*$/Z,R=0.65+Math.random()*0.35;if(H.globalAlpha=R,H.beginPath(),K==="rain"||Q&&V%3!==0){let k=(J?10:6)*R;H.moveTo(W,I),H.lineTo(W+k*0.16,I+k),H.lineWidth=J?1.1:0.9,H.strokeStyle=J?"#eaf3f986":A?"#bdd6e85c":"#cbdce672",H.stroke()}else H.arc(W,I,(K==="grains"||K==="hail"?1.1:J?1.9:1.25)*R,0,2*Math.PI),H.fillStyle=J?"#fffef0ec":"#dfecf5bb",H.fill()}return"url("+Y.toDataURL()+")"}function Q5($,J){let K=$.querySelector(".sky-wash"),U=matchMedia("(prefers-reduced-motion: reduce)"),A=new Map,Y="clear",H=!1,Q=!1,G=!0;function D(){let{particles:L,rain:Z,snow:V}=Z3[Y],W=G&&!H&&!document.hidden&&!U.matches&&L&&$.isConnected;if(W){let I=Y+(Q?"-night":"");if(J.dataset.tile!==I){if(!A.has(I))A.set(I,[331,463].map((g,_)=>S6(g,_===1,L,(L==="rain"?0.75:0.45)+3.6*Math.max(Z*Z,V*V),Q)));let[R,k]=A.get(I);J.style.setProperty("--far-particles",R),J.style.setProperty("--near-particles",k),J.dataset.tile=I,J.dataset.weather=["rain","hail"].includes(L)?"rain":"snow",J.dataset.heavy=String(V>0.8)}}J.hidden=!W}return document.addEventListener("visibilitychange",D),U.addEventListener("change",D),{update(L,Z,V,W){Y=L,Q=Z<0.35,G=W,K.hidden=!W;let I=Z3[L],R=I.cloud>0.3||I.haze>0.7||I.snow>0.15||I.rain>0.25,k=(S,j,x)=>{return S=Math.min(1,Math.max(0,(S-j)/(x-j))),S*S*(3-2*S)},g=1-k(V,4,16),_=1-k(V,-4,0.5),P=1-k(V,-9,-4);K.dataset.tone=R&&!Q?I.snow>0.15?"snow":I.haze>0.7?"fog":I.rain>0.25?"rain":"cloud":"sky";for(let[S,j]of[["--golden",g],["--blue",_],["--night",R?1:P]])K.style.setProperty(S,j.toFixed(3));D()},suspend(){H=!0,D()},resume(){H=!1,D()}}}var g2=y1.MathUtils.smoothstep,j6={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},z6=new y1.Vector3;function B5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function H5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var K3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function k6($){let J=i3($),{alt:K}=$,U=1+0.6*(1-g2(K,2,12))*(1-g2(-K,1.5,7));if(U>1){for(let V of["sky","ground"])J[V]=J[V].map((W)=>W*U);J.beam=J.beam.map((V)=>V*(1+(U-1)*0.5))}let A=g2(K,3,14);if(A<=0)return N5(J,$);let Y=i3({...$,alt:Math.max(K,55),daylight:1}),H=K3(J.beam),Q=K3(Y.beam);if(H>0.0001&&Q>0.0001)J.beam=J.beam.map((V,W)=>V+(Y.beam[W]*H/Q-V)*0.85*A);let G=(V)=>K3(V.beam)*Math.max(0,Math.sin(K*Math.PI/180))+K3(V.sky),D=Math.max(0,Math.sin(55*Math.PI/180)),L=K3(Y.beam)*D+K3(Y.sky),Z=1+(Math.min(1.25,Math.max(1,Math.sqrt(L/Math.max(0.05,G(J)))))-1)*A;for(let V of["beam","sky","ground"])J[V]=J[V].map((W)=>W*Z);return N5(J,$)}var U3=($,J,K)=>$.map((U,A)=>U+(J[A]-U)*K);function N5($,{alt:J,cloud:K,rain:U,snow:A,haze:Y}){let H=Math.max(0,1-K*1.6)*Math.max(0,1-U*2)*Math.max(0,1-A*2)*(1-0.5*Y),Q=g2(J,-8,-3.5)*(1-g2(J,9,22))*H;if(Q<=0)return $;let G=Math.min(1,Math.max(0,(J-0.5)/14)),D=[1,0.56+0.35*G,0.27+0.5*G**1.3],L=K3(D),Z=(1+0.32*g2(J,0,8))*g2(J,-1,3)*(1-K*0.94),V=D.map((R)=>R/L*Z),W=U3(U3([0.32,0.42,0.64],[0.44,0.46,0.55],g2(J,-2.5,0.5)),[0.36,0.41,0.52],g2(J,1,6)),I=W.map((R,k)=>R*[0.66,0.63,0.55][k]+V[k]*0.2*[1,0.93,0.8][k]);return{beam:U3($.beam,V,Q),sky:U3($.sky,W,Q),ground:U3($.ground,I,Q)}}function w6({alt:$,cloud:J,rain:K,snow:U,haze:A}){let Y=Math.max(0,1-J*1.6)*Math.max(0,1-K*2)*Math.max(0,1-U*2),H=g2($,-3.5,0.5)*(1-g2($,7,18))*Y*(1+0.6*A);return U3([1,0.55,0.3],[1,0.78,0.52],g2($,-2,10)).map((Q)=>Q*H*(0.1+0.06*(1-g2($,2,9))))}function W5($,J,K,U,A,Y,H,Q,G){let D=Q5(Q("view"),Q("precipitation")),L=L3(),Z=L.date,V=L.minutes,W="clear",I=!0,R=!0,k=!0,g=null,_,P=null,S=0,j=!0,x=0,C=null,$1=!1,f="campus-weather-beijing-v2";try{let Y1=JSON.parse(localStorage.getItem(f));if(Y1)C=t3(Y1)}catch{}let Z1=39.992,J1=116.304,y="",o,B1,F="",V1=-1,W1=new y1.Color,h=new y1.Color(2898514),a=new y1.Color(15197654),t=new y1.Color(11197178),U1=new y1.Color(14411241),S1=new y1.Color(13547952),R1=new y1.Color(14861988),v1=new y1.Color(4874902),B2=new y1.Color,$2=()=>Math.min(x2().shadowSize,J.capabilities.maxTextureSize),a1=$2(),w1=new y1.WebGLRenderTarget(a1,a1,{minFilter:y1.NearestFilter,magFilter:y1.NearestFilter,generateMipmaps:!1}),P1=new y1.OrthographicCamera;P1.layers.set(2);let v=new y1.MeshDepthMaterial({depthPacking:y1.RGBADepthPacking,side:y1.DoubleSide}),C1=b0(J,T1,v);X8(()=>{k=!0,Y()});let z1=new y1.Color(16777215),l1=new y1.Vector3(760,0,-900),u1=new y1.DataTexture(new Uint8Array([255,255,255,255]),1,1);u1.needsUpdate=!0;let J2=Q("view").querySelector(".sky-wash"),K1,b1=[],h1=[],m1=0,A2=1,i=!1,Q1="",D1,L1=new y1.Vector3;for(let Y1 of[U.bounds[0],U.bounds[2]])for(let _1 of[U.bounds[1],U.bounds[3]])for(let I2 of[-20,150])b1.push(new y1.Vector3(Y1,I2,_1));T1.envShadow.value=w1.texture,T1.envMapSize.value=a1,T1.envShadowNear.value=u1;let c1=new y1.OrthographicCamera;c1.layers.set(2);let Z2=()=>x2().shadowSize>=2048?Math.min(x2().shadowSize,J.capabilities.maxTextureSize):0,o1=null,B="",M=0,u=!1,G1=[],N1=200,s=new y1.Matrix4,I1=0,N=0,q=250,T=[],O=!1,z=!1,e=!1,M1=0,l="",r=new y1.Scene,p=new y1.OrthographicCamera(-1,1,1,-1,0,1),m=new y1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});r.add(new y1.Mesh(new y1.PlaneGeometry(2,2),m)),r.children[0].frustumCulled=!1;function E1(Y1,_1){if(!O){for(let D2=T.length-1;D2>=0;D2--)if(T[D2].into===Y1)T[D2].staging.dispose(),T.splice(D2,1);_1(Y1);return}let I2=T.find((D2)=>D2.into===Y1);if(!I2)I2={into:Y1,staging:new y1.WebGLRenderTarget(Y1.width,Y1.height,{minFilter:y1.NearestFilter,magFilter:y1.NearestFilter,generateMipmaps:!1})},T.push(I2);I2.elapsed=0,I2.last=void 0,_1(I2.staging)}function q1(){if(!T.length)return;let Y1=performance.now(),_1=J.getRenderTarget(),I2=J.autoClear;J.autoClear=!1;for(let D2=T.length-1;D2>=0;D2--){let G2=T[D2];G2.elapsed=(G2.elapsed||0)+(G2.last===void 0?0:Math.min(50,Math.max(0,Y1-G2.last))),G2.last=Y1;let q2=Math.min(1,G2.elapsed/q);if(m.uniforms.source.value=G2.staging.texture,m.uniforms.level.value=q2,J.setRenderTarget(G2.into),J.render(r,p),q2>=1)G2.staging.dispose(),T.splice(D2,1)}if(J.setRenderTarget(_1),J.autoClear=I2,T.length&&!M1)M1=requestAnimationFrame(()=>{M1=0,Y()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:T.length,near:B,region:Q1,texel:T1.envShadowTexel.value,fade:T1.envNearInfo.value.w});let g1=new y1.Vector3,H1=new y1.Vector3,V2=new y1.Vector3,x1=new y1.Vector3;X8(()=>{let Y1=Z2();if(o1&&o1.width!==Y1)o1.dispose(),o1=null,B="",T1.envNearInfo.value.z=0,T1.envShadowNear.value=u1,Y();let _1=$2();if(_1===w1.width)return;w1.setSize(_1,_1),T1.envMapSize.value=_1,k=!0,Y()});let r1=null;function H2(){r1??=R8.then(()=>Z8("art/environment/lamps.webp")).then((Y1)=>{Y1.format=y1.RedFormat,T1.envLampMap.value=Y1,Y()},(Y1)=>{r1=null,console.warn("Lamp map",Y1)})}let[_2,n1,U2,Q2]=U.bounds;T1.envLampBounds.value.set(_2,n1,U2-_2,Q2-n1);let X2=new y1.BufferGeometry;X2.setAttribute("position",new y1.Float32BufferAttribute(U.lamps.flatMap(([Y1,_1])=>[Y1,A(Y1,_1)+5.2,_1]),3));let P2=new y1.Points(X2,new y1.ShaderMaterial({uniforms:T1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.5+projectionMatrix[1][1]*220.,2.5,9.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.72,.44),vec3(1.,.94,.79),core),envDark*(1.-.72*smoothstep(350.,1800.,envSpan))*(.70*core+.26*glow));}"}));$.add(P2);function v2(){B1=a3(Z,V,Z1,J1);let Y1=Z+" "+Z1.toFixed(3)+" "+J1.toFixed(3);if(Y1!==y)y=Y1,o=V5(Z,Z1,J1),Q("env-transit").textContent="太阳正午 "+X3(o[2])+"　高度 "+a3(Z,o[2],Z1,J1).apparent.toFixed(1)+"°";let _1=B1.apparent,I2=g2(_1,-8,5),D2=1-g2(_1,1,29),G2=Z3[W],q2=P??G2.cloud,T2=G2.rain,y2=G2.snow,o2=G2.haze;if(g){let Y2=g2(performance.now()-g.start,0,6000);if(q2=y1.MathUtils.lerp(g.from.x,q2,Y2),T2=y1.MathUtils.lerp(g.from.y,T2,Y2),y2=y1.MathUtils.lerp(g.from.z,y2,Y2),o2=y1.MathUtils.lerp(g.from.w,o2,Y2),clearTimeout(_),Y2<1&&G()&&!document.hidden)_=setTimeout(v2,450);else g=null}if(j&&Number.isFinite(C?.bearing)&&Number.isFinite(C.wind)){let Y2=C.bearing*Math.PI/180;T1.envWind.value.set(-Math.sin(Y2),Math.cos(Y2),C.wind)}else T1.envWind.value.set(0.86,0.51,2.5);let D8=g2(_1,4,35),E=(Date.parse(Z+"T12:00Z")-Date.parse(Z.slice(0,4)+"-01-01T12:00Z"))/86400000+1,b=E>=355||E<=46;T1.envIce.value=Number(b||!j&&W==="heavySnow");let c=k6({alt:_1,cloud:q2,rain:T2,snow:y2,haze:o2,day:E,twilight:I2,daylight:D8});T1.envSun.value.fromArray(B1.direction),T1.envBeam.value.fromArray(c.beam),T1.envSky.value.fromArray(c.sky),T1.envGround.value.fromArray(c.ground),T1.envGlow.value.fromArray(w6({alt:_1,cloud:q2,rain:T2,snow:y2,haze:o2}));let n=g2(_1,-6,-1.5)*(1-g2(_1,2,9))*(1-q2*0.82)*(1-o2*0.6);if(T1.envSky.value.x+=0.045*n,T1.envSky.value.y+=0.012*n,T1.envDark.value=1-g2(_1,-6,-0.5),T1.envDark.value>0.01)H2();let k1=1-g2(_1,-9,-2);if(k1>0)for(let[Y2,P8]of[["envSky",[0.6,0.62,0.66]],["envGround",[0.58,0.58,0.6]]])T1[Y2].value.set(...T1[Y2].value.toArray().map((A8,w2)=>A8*(1-(1-P8[w2])*k1)));D.update(W,I2,_1,R),Q("view").parentElement.classList.toggle("night-ui",R&&_1<-1.5),T1.envWeather.value.set(q2,T2,y2,o2);let j1=(Date.parse(Z+"T12:00Z")-Date.parse(Z.slice(0,4)+"-01-01T12:00Z"))/86400000+1,p1=g2(j1,68,114)*(1-g2(j1,285,325)),O2=g2(j1,64,90)*(1-g2(j1,99,135)),t1=g2(j1,245,295)*(1-g2(j1,306,331));T1.envPhenology.value.set(p1,O2,t1,1-p1),K.season(p1,j1),W1.copy(h).lerp(t,I2).lerp(S1,n*0.53).lerp(U1,q2*0.8*I2);let W2=Math.max(0,1-q2*1.6)*Math.max(0,1-T2*2)*Math.max(0,1-y2*2)*(1-0.5*o2);if(W2>0)B2.copy(h).lerp(v1,g2(_1,-9,-4)).lerp(R1,g2(_1,-4,0.5)).lerp(t,g2(_1,8,22)).lerp(U1,q2*0.8*I2),W1.lerp(B2,W2);$.background=R?W1:a,T1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),P2.visible=R&&T1.envDark.value>0.04,Q("env-date-value").textContent=Z,Q("env-time-value").textContent=X3(V),Q("env-date").value=Z,Q("env-time").value=X3(V),Q("env-slider").value=V,Q("env-weather").value=j?"auto":W;for(let Y2 of document.querySelectorAll("#env-weather-chips button"))Y2.setAttribute("aria-pressed",String(Y2.dataset.value===(j?"auto":W)));Q("env-slider").style.setProperty("--progress",V/1439*100+"%"),Q("env-live").setAttribute("aria-pressed",String(I)),Q("env-sun").textContent="太阳高度 "+B1.apparent.toFixed(1)+"°　方位 "+B1.azimuth.toFixed(1)+"°",Q("env-events").textContent="日出 "+X3(o[0])+"　日落 "+X3(o[1]),Q("env-shadow-length").textContent=_1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(_1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let j2=R?Math.min(1,0.6+0.4*I2):1;if(V1!==j2)V1=j2,$.traverse((Y2)=>{if(Y2.material?.isMeshBasicMaterial)Y2.material.userData.dayColor??=Y2.material.color.clone(),Y2.material.color.copy(Y2.material.userData.dayColor).multiplyScalar(j2**2)});let E2=[Z,V,Math.round(J1*10),Math.round(Z1*10),p1,R].join("/");k=k||E2!==F,F=E2,Y()}function N8(Y1=!1){let _1=R&&B1.apparent>0;if(Y1){if(k||u||z||T.length||_1&&K.version!==M)Y();return}T1.envShadowOn.value=_1?1:0;let I2=R&&x2().ambientOcclusion&&h1.length>0&&m1<=1280;T1.envAO.value=I2&&i?A2:0,O=!1;let D2=!e||performance.now()-I1>N1&&!k;if(_1&&K.version!==M)if(M=K.version,O=D2,T1.envNearInfo.value.z>0)B="";else u=!0;if(z&&!k)z=!1,O=D2,k=u=!0;else if(k)z=!1;if((k||u)&&(_1||I2)){let G2=k;if(k=!1,u=!1,I2&&G2){let q2=O&&i;C1.render($,h1,1024,q2?E1:void 0),i=!0,T1.envAO.value=A2}if(_1)e1(),B=""}if(_1)F2();else T1.envNearInfo.value.z=0;O=!1,q1()}function z2(Y1,_1){let{background:I2,overrideMaterial:D2}=$,G2=J.getRenderTarget();$.background=z1,$.overrideMaterial=v;let q2=K.group;if(q2)q2.visible=!1;if(J.setRenderTarget(Y1),J.render($,_1),q2)q2.visible=!0;$.overrideMaterial=D2;let T2=T1.envShadow.value,y2=T1.envShadowNear.value;T1.envShadow.value=u1,T1.envShadowNear.value=u1,K.renderShadow?.(J,$,_1),T1.envShadow.value=T2,T1.envShadowNear.value=y2,J.setRenderTarget(G2),$.background=I2}function F2(){let Y1=Z2(),_1=1/0,I2=-1/0,D2=1/0,G2=-1/0;for(let b of G1)g1.copy(b).applyMatrix4(P1.matrixWorldInverse),_1=Math.min(_1,g1.x),I2=Math.max(I2,g1.x),D2=Math.min(D2,g1.y),G2=Math.max(G2,g1.y);let q2=G1.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(I2-_1,G2-D2)))):1/0,T2=Y1>0?q2/Y1/T1.envShadowTexel.value:1;if(T2>=0.75){T1.envNearInfo.value.z=0;return}T1.envNearInfo.value.w=g2(Math.log(0.75/T2),0,Math.log(1.875));let y2=q2/8,o2=Math.round((_1+I2)/2/y2)*y2,D8=Math.round((D2+G2)/2/y2)*y2,E=q2+"/"+o2+"/"+D8;if(E!==B||!o1){let b=E===l&&o1;if(!o1)o1=new y1.WebGLRenderTarget(Y1,Y1,{minFilter:y1.NearestFilter,magFilter:y1.NearestFilter,generateMipmaps:!1});B=l=E,c1.position.copy(P1.position),c1.quaternion.copy(P1.quaternion),c1.updateMatrixWorld(),Object.assign(c1,{left:o2-q2/2,right:o2+q2/2,bottom:D8-q2/2,top:D8+q2/2,near:P1.near,far:P1.far}),c1.updateProjectionMatrix(),T1.envNearMatrix.value.multiplyMatrices(c1.projectionMatrix,c1.matrixWorldInverse),T1.envShadowNear.value=u1,T1.envNearInfo.value.z=0;let c=O;O=O&&Boolean(b),E1(o1,(n)=>z2(n,c1)),O=c,T1.envShadowNear.value=o1.texture,T1.envNearInfo.value.x=Y1}T1.envNearInfo.value.z=1}function e1(){L1.copy(T1.envSun.value),P1.position.copy(l1).addScaledVector(T1.envSun.value,6200),P1.lookAt(l1),P1.updateMatrixWorld();let Y1=new y1.Box3().setFromPoints((h1.length?h1:b1).map((G2)=>G2.clone().applyMatrix4(P1.matrixWorldInverse))),_1=Math.max(Y1.max.x-Y1.min.x,Y1.max.y-Y1.min.y,1)*1.01/w1.width+4/w1.width,I2=Math.floor((Y1.min.x-2)/_1)*_1,D2=Math.floor((Y1.min.y-2)/_1)*_1;Object.assign(P1,{left:I2,right:I2+_1*w1.width,bottom:D2,top:D2+_1*w1.height,near:Math.max(0.1,-Y1.max.z-5),far:-Y1.min.z+5}),P1.updateProjectionMatrix(),T1.envShadowMatrix.value.multiplyMatrices(P1.projectionMatrix,P1.matrixWorldInverse),T1.envShadowTexel.value=(P1.right-P1.left)/w1.width,E1(w1,(G2)=>z2(G2,P1))}function K8(){clearTimeout(_),g=null,S++,$1=!1,P=null,Q("env-report").replaceChildren(),Q("weather-details").hidden=!0}function i2(){I=!1,v2(),H()}Q("env-date").onchange=(Y1)=>{if(B5(Y1.target.value))Z=Y1.target.value;i2()},Q("env-time").onchange=(Y1)=>{let _1=H5(Y1.target.value);if(_1!==null)V=_1;i2()},Q("env-slider").oninput=(Y1)=>{V=Number(Y1.target.value),i2()},Q("env-weather").onchange=(Y1)=>{if(K8(),j=Y1.target.value==="auto",j)x=0,L8();else W=Y1.target.value;v2(),H()},Q("env-presets").onchange=(Y1)=>{if(Y1.target.value)Z=Z.slice(0,4)+"-"+j6[Y1.target.value],Y1.target.value="",i2()},Q("env-live").onclick=()=>{if(I=!I,I)({date:Z,minutes:V}=L3());v2(),H()},Q("env-noon").onclick=()=>{V=o[2],i2()},Q("env-night").onclick=()=>{V=1260,i2()};function j8(Y1=""){let _1=Q("env-report");if(!C){_1.textContent=Y1;return}W=C.key,P=C.cloud,Q("weather-readings").replaceChildren(...C.measurements.flatMap(([G2,q2,T2])=>{let y2=document.createElement("dt"),o2=document.createElement("dd");return y2.textContent=G2,o2.textContent=q2+T2,[y2,o2]})),Q("weather-details").hidden=!1;let D2=document.createElement("a");D2.href="https://open-meteo.com/en/docs",D2.target="_blank",D2.rel="noreferrer",D2.textContent="Open-Meteo",_1.replaceChildren(D2," · 校园网格 "+C.time.replace("T"," ")+" · "+C.label+" · "+C.temperature+" °C"+(Y1?" · "+Y1:""))}async function L8(){if(!j||!G()||document.hidden||$1||Date.now()<x)return;$1=!0;let Y1=++S;j8(C?"更新中":"正在读取校园网格天气…");try{let _1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),I2=await fetch("https://api.open-meteo.com/v1/forecast?"+_1,{signal:AbortSignal.timeout(9000)});if(!I2.ok)throw Error("weather");let{current:D2}=await I2.json();if(Y1!==S)return;let G2=t3(D2);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(G2.key!==W||Math.abs(G2.cloud-(P??Z3[W].cloud))>0.03))g={from:T1.envWeather.value.clone(),start:performance.now()};C=G2;try{localStorage.setItem(f,JSON.stringify(D2))}catch{}x=Date.now()+900000,j8(),v2()}catch{if(Y1!==S)return;x=Date.now()+120000,j8(C?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(Y1===S)$1=!1}}Q("env-grid").onclick=()=>{K8(),j=!0,x=0,L8(),v2(),H()};let G8=Q("env-button"),t2=Q("env-panel");function C8(Y1){k3(t2,G8,Y1)}G8.onclick=()=>C8(G8.getAttribute("aria-expanded")!=="true"),G8.addEventListener("keydown",(Y1)=>{if(Y1.key==="Escape")C8(!1)}),Q("view").parentElement.addEventListener("pointerdown",(Y1)=>{if(!t2.hidden&&!t2.contains(Y1.target)&&!G8.contains(Y1.target)&&!(z3()&&Y1.target.closest("#orbit-canvas,#pins"))&&!Y1.target.closest(".zoom,.orientation"))C8(!1)}),t2.addEventListener("keydown",(Y1)=>{if(Y1.key==="Escape")C8(!1),G8.focus()});let z8=()=>{if(!G()||document.hidden)return;if(L8(),!I)return;let Y1=L3();if(Y1.date!==Z||Y1.minutes!==V)({date:Z,minutes:V}=Y1),v2()};return setInterval(z8,1e4),document.addEventListener("visibilitychange",z8),v2(),{renderShadow:N8,suspend(){D.suspend(),clearTimeout(_),g=null},resume(){D.resume()},invalidate(){k=!0,V1=-1,v2()},recast(){z=!0,V1=-1,v2()},motion(Y1){e=Y1},focus(Y1,_1){if(!s.equals(_1.matrixWorld)||_1.zoom!==N)s.copy(_1.matrixWorld),N=_1.zoom,I1=performance.now();if(J2.dataset.tone==="sky"&&B1.apparent<16&&B1.apparent>-9){let n=Math.atan2(_1.position.x-Y1.x,_1.position.z-Y1.z),k1=Math.cos(n)*T1.envSun.value.x-Math.sin(n)*T1.envSun.value.z,j1=Math.round(50+k1*64);if(j1!==K1)K1=j1,J2.style.setProperty("--sun-side",j1+"%")}let I2=(_1.right-_1.left)/_1.zoom,D2=(_1.top-_1.bottom)/_1.zoom;if(T1.envSpan.value=D2,G1.length=0,_1.matrixWorld.extractBasis(H1,V2,x1),x1.negate(),x1.y<-0.05)for(let n of[_1.left,_1.right])for(let k1 of[_1.top,_1.bottom])for(let j1 of[-4,30]){let p1=g1.copy(_1.position).addScaledVector(H1,n/_1.zoom).addScaledVector(V2,k1/_1.zoom);G1.push(p1.clone().addScaledVector(x1,(Y1.y+j1-p1.y)/x1.y))}let G2=1/Math.max(0.33,(_1.position.y-Y1.y)/_1.position.distanceTo(Y1)),q2=Math.max(I2,D2*G2)+Math.min(1100,150/Math.max(0.07,T1.envSun.value.y)),T2=[320,640,1280,2560].find((n)=>n>=q2),y2=Math.min(1,Math.max(0,Math.log(q2/400)/Math.log(3.2)));A2=1-y2*y2*(3-2*y2);let o2=T2?Math.round(Y1.x/(T2*0.75))*T2*0.75:0,D8=T2?Math.round(Y1.z/(T2*0.75))*T2*0.75:0,E=[T2,o2,D8].join("/");if(E!==Q1){if(Q1=E,k=!0,i=!1,h1.length=0,m1=T2||0,T2)for(let n of[-T2,T2])for(let k1 of[-T2,T2])for(let j1 of[-20,150])h1.push(new y1.Vector3(o2+n,j1,D8+k1))}T1.envFocus.value.copy(Y1),T1.envEye.value.copy(z6.subVectors(Y1,_1.position).normalize());let b=39.992-Y1.z/111034.48,c=116.304+Y1.x/85403.82;if(Math.max(Math.abs(b-Z1),Math.abs(c-J1))>=0.0001)Z1=b,J1=c,v2(),clearTimeout(D1),D1=setTimeout(()=>{if(R&&B1.apparent>0&&L1.angleTo(T1.envSun.value)>0.0004)k=!0,Y()},180)},physical(Y1){R=Y1,T1.envPhysical.value=Number(Y1),k=!0,v2()},write(Y1){if(!I)Y1.set("date",Z),Y1.set("time",X3(V));if(!j)Y1.set("weather",W);if(!j&&P!==null)Y1.set("cloud",P)},restore(Y1){let _1=j;K8();let I2=Number(Y1.get("cloud"));if(Y1.has("cloud")&&Number.isFinite(I2)&&I2>=0&&I2<=1)P=I2;let D2=H5(Y1.get("time")),G2=B5(Y1.get("date"))?Y1.get("date"):null;if(I=D2===null&&!G2,{date:Z,minutes:V}=L3(),G2)Z=G2;if(D2!==null)V=D2;if(j=!Object.hasOwn(Z3,Y1.get("weather")),W=j?C?.key||"clear":Y1.get("weather"),j){if(P=C?.cloud??null,!_1)x=0;j8(C?"":Date.now()<x?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),L8()}v2()}}}import*as M2 from"three";import*as e3 from"three";var M5=new Map;function w3($){let J=M5.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=Z8("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((K)=>{return K.anisotropy=8,K}).catch((K)=>{throw J.retryAt=Date.now()+30000,K}),M5.set($,J);return J.promise}var $0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function U5(){T1.envTier.value=x2().surfaceDetail?G3.indexOf(a2.tier):0}U5();X8(U5);function G5($=x2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var g6=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],x6=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],D5={materialInfo:{value:g6.map(($)=>new e3.Vector4(...$))},materialMean:{value:x6.map(($)=>new e3.Vector4(...$))}},I5=`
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
`;import*as K2 from"three";async function J0($="art/3d/"){let J=(v,C1)=>p2($+v,{read:C1,fetcher:B8}),K=new K2.TextureLoader,U=["geography","sinolc"].map((v)=>W3($+v+"-first.webp")||$+v+".webp"),A=(v)=>S8((C1)=>Z8(v,C1?{cache:"reload"}:void 0)),Y=$==="art/tsinghua/",[H,Q,G,D,L,Z,V,W]=await Promise.all([J("geography.json","json"),p2(s3($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:B8}),...U.map(A),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((v)=>A($+v)),Y?A($+"ground-extent.png"):null]),I=new K2.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(I.needsUpdate=!0,W)W.format=K2.RedFormat,W.flipY=!1,W.generateMipmaps=!1,W.minFilter=K2.LinearFilter,W.magFilter=K2.LinearFilter,W.needsUpdate=!0;let R=()=>{},k=new Set;function g(v,C1,z1=!1){if(k.has(v))return;k.add(v),K.load($+C1,(l1)=>{if(l1.flipY=!1,l1.generateMipmaps=!1,l1.minFilter=K2.NearestFilter,l1.magFilter=K2.NearestFilter,z1)l1.format=K2.RedFormat;l1.needsUpdate=!0,F[v].value=l1,R()},void 0,()=>k.delete(v))}let _=new Int16Array(Q);if(_.length!==H.cols*H.rows)throw Error("Terrain dimensions");for(let v=1;v<H.cols;v++)_[v]+=_[v-1];for(let v=1,C1=H.cols;v<H.rows;v++)for(let z1=0;z1<H.cols;z1++,C1++)_[C1]+=_[C1-H.cols]+(z1?_[C1-1]-_[C1-H.cols-1]:0);let[P,S,j,x]=H.bounds,C=H.step;function $1(v,C1){let z1=K2.MathUtils.clamp((v-P)/C,0,H.cols-1.00001),l1=K2.MathUtils.clamp((C1-S)/C,0,H.rows-1.00001),u1=Math.floor(z1),J2=Math.floor(l1),K1=J2*H.cols+u1,b1=z1-u1,h1=l1-J2;if(b1+h1<=1)return(_[K1]+(_[K1+1]-_[K1])*b1+(_[K1+H.cols]-_[K1])*h1)/100;let m1=K1+H.cols+1;return(_[m1]+(_[m1-1]-_[m1])*(1-b1)+(_[m1-H.cols]-_[m1])*(1-h1))/100}let f=new Float32Array(_.length*3);for(let v=0;v<H.rows;v++)for(let C1=0;C1<H.cols;C1++){let z1=v*H.cols+C1;f[3*z1]=P+C*C1,f[3*z1+1]=_[z1]/100,f[3*z1+2]=S+C*v}let Z1=new K2.BufferAttribute(f,3),J1=new Int16Array(_.length*3);for(let v=0;v<H.rows;v++)for(let C1=0;C1<H.cols;C1++){let z1=v*H.cols+C1,l1=C1>0?z1-1:z1,u1=C1<H.cols-1?z1+1:z1,J2=v>0?z1-H.cols:z1,K1=v<H.rows-1?z1+H.cols:z1,b1=(_[l1]-_[u1])/(100*C*(u1-l1||1)),h1=(_[J2]-_[K1])/(100*C*((K1-J2)/H.cols||1)),m1=Math.hypot(b1,1,h1);J1[3*z1]=Math.round(b1/m1*32767),J1[3*z1+1]=Math.round(32767/m1),J1[3*z1+2]=Math.round(h1/m1*32767)}let y=new K2.BufferAttribute(J1,3,!0);for(let v of[D,L,Z,V])v.format=K2.RedFormat;for(let v of[G,D,L,Z,V])v.flipY=!1,v.generateMipmaps=!1,v.minFilter=K2.NearestFilter,v.magFilter=K2.NearestFilter,v.needsUpdate=!0;if(U.some((v)=>v.includes("-first.webp")))J3.then(()=>Promise.all(["geography","sinolc"].map((v)=>A($+v+".webp")))).then(([v,C1])=>{C1.format=K2.RedFormat;for(let z1 of[v,C1])z1.flipY=!1,z1.generateMipmaps=!1,z1.minFilter=K2.NearestFilter,z1.magFilter=K2.NearestFilter,z1.needsUpdate=!0;F.cover.value.dispose(),F.sino.value.dispose(),F.cover.value=v,F.sino.value=C1,R()},(v)=>console.warn("Full class rasters",$,v));let o=!1,B1=!1,F={...T1,lawnField:{value:I},lawnReady:{value:0},sportCover:{value:V},sportGrain:{value:I},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:I},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new K2.Vector3(1,1,1))},sceneClass:{value:Z},sino:{value:D},evidence:{value:L},compareWater:{value:!1},satellite:{value:I},baseline:{value:0},outlines:{value:!0},cover:{value:G},chm:{value:I},bounds:{value:new K2.Vector4(P,S,j-P,x-S)},base:{value:H.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:W||I}},V1=$==="art/tsinghua/"?{REGIONAL:1}:{},W1=new K2.ShaderMaterial({uniforms:F,defines:V1,vertexShader:`
    uniform vec4 bounds;varying vec3 ground,smoothNormal;varying vec2 mapUV;
    void main(){ground=position;smoothNormal=normal;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${r2}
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
    }`}),h=new K2.Group,a=72,t=[],U1=new Uint32Array((H.cols-1)*(H.rows-1)*6),S1=0,R1=new K2.BufferAttribute(U1,1);for(let v=0;v<H.rows-1;v+=a)for(let C1=0;C1<H.cols-1;C1+=a){let z1=Math.min(C1+a,H.cols-1),l1=Math.min(v+a,H.rows-1),u1=S1,J2=1/0,K1=-1/0;for(let m1=v;m1<=l1;m1++)for(let A2=C1;A2<=z1;A2++){let i=m1*H.cols+A2;if(J2=Math.min(J2,_[i]),K1=Math.max(K1,_[i]),m1===l1||A2===z1)continue;U1[S1++]=i,U1[S1++]=i+H.cols,U1[S1++]=i+1,U1[S1++]=i+H.cols,U1[S1++]=i+H.cols+1,U1[S1++]=i+1}let b1=new K2.BufferGeometry;b1.setAttribute("position",Z1),b1.setAttribute("normal",y),b1.setIndex(R1),b1.setDrawRange(u1,S1-u1),b1.boundingBox=new K2.Box3(new K2.Vector3(P+C1*C,J2/100,S+v*C),new K2.Vector3(P+z1*C,K1/100,S+l1*C)),b1.boundingSphere=b1.boundingBox.getBoundingSphere(new K2.Sphere);let h1=new K2.Mesh(b1,W1);t.push(h1),h.add(h1)}let v1=new K2.ShaderMaterial({uniforms:F,defines:{...V1,SOLID:1},vertexShader:W1.vertexShader,fragmentShader:W1.fragmentShader}),B2=[];for(let v=0;v<H.rows-1;v+=a)for(let C1=0;C1<H.cols-1;C1+=a)B2.push([C1,v,Math.min(C1+a,H.cols-1),Math.min(v+a,H.rows-1)]);R8.then(()=>v6(G.image)).then((v)=>{if(!v)return;let C1=B2.map(([l1,u1,J2,K1])=>{let b1=Math.max(0,Math.floor(l1/(H.cols-1)*v.width)-1),h1=Math.min(v.width-1,Math.ceil(J2/(H.cols-1)*v.width)+1),m1=Math.max(0,Math.floor(u1/(H.rows-1)*v.height)-1),A2=Math.min(v.height-1,Math.ceil(K1/(H.rows-1)*v.height)+1);for(let i=m1>>4;i<=A2>>4;i++)for(let Q1=b1>>4;Q1<=h1>>4;Q1++)if(!v.full[i*v.cols+Q1])return!1;return!0});if(!C1.some(Boolean))return;let z1=new K2.Mesh(new K2.BufferGeometry,v1);z1.geometry.setAttribute("position",new K2.Float32BufferAttribute(new Float32Array(9),3)),z1.geometry.setAttribute("normal",new K2.Float32BufferAttribute(new Float32Array(9),3)),z1.frustumCulled=!1,d8(z1,()=>{z1.geometry.dispose(),t.forEach((l1,u1)=>{if(C1[u1])l1.material=v1}),R()})}).catch((v)=>console.warn("Ground coverage",v));let $2=new K2.BufferGeometry;$2.setAttribute("position",Z1),$2.setAttribute("normal",y),$2.setIndex(R1),$2.boundingBox=t.reduce((v,C1)=>v.union(C1.geometry.boundingBox),new K2.Box3),$2.boundingSphere=$2.boundingBox.getBoundingSphere(new K2.Sphere);let a1=new K2.Mesh($2,W1);a1.visible=!1,h.add(a1);let w1=new Map;function P1(v){if(w1.has(v))return w1.get(v);let C1=Math.ceil((H.cols-1)/v),z1=Math.ceil((H.rows-1)/v),l1=new Uint32Array(C1*z1*6),u1=0;for(let K1=0;K1<H.rows-1;K1+=v)for(let b1=0;b1<H.cols-1;b1+=v){let h1=Math.min(b1+v,H.cols-1),m1=Math.min(K1+v,H.rows-1),A2=K1*H.cols+b1,i=K1*H.cols+h1,Q1=m1*H.cols+b1,D1=m1*H.cols+h1;l1[u1++]=A2,l1[u1++]=Q1,l1[u1++]=i,l1[u1++]=Q1,l1[u1++]=D1,l1[u1++]=i}let J2=new K2.BufferAttribute(l1.subarray(0,u1),1);return w1.set(v,J2),J2}return{mesh:h,height:$1,info:H,thematic:F,merge(v,C1=1){let z1=C1===!0?2:C1||1,l1=z1>1?P1(z1):R1;if($2.index!==l1)$2.setIndex(l1);if(a1.visible===v)return;a1.visible=v;for(let u1 of t)u1.visible=!v},detail(v,C1,z1){if(v<0.6&&!B1)B1=!0,S8(()=>Z8($+"lawn-field.webp",{priority:"low"})).then((l1)=>{l1.format=K2.RedFormat,l1.generateMipmaps=!1,l1.minFilter=K2.LinearFilter,l1.magFilter=K2.LinearFilter,l1.needsUpdate=!0,F.lawnField.value=l1,F.lawnReady.value=1,R()}).catch(()=>{B1=!1});if(v>=0.16||F.sportReady.value||o)return;if(!H.sportsBounds?.some(([l1,u1,J2,K1])=>C1.x+z1>=l1&&C1.x-z1<=J2&&C1.z+z1>=u1&&C1.z-z1<=K1))return;o=!0,w3("athletics-grain").then((l1)=>{F.sportGrain.value=l1,F.sportReady.value=1,R()}).catch(()=>{}).finally(()=>{o=!1})},onChange(v){R=v},set(v,C1){if(v==="baseline"&&C1===1)g("satellite","sentinel-rgb.webp");if(v==="canopyHeights"&&C1)g("chm","canopy.png",!0);if((v==="contours"||v==="districtView")&&C1)g("districtTex","districts.png");F[v].value=C1}}}async function v6($){let J=$?.width,K=$?.height;if(!J||!K||typeof OffscreenCanvas!=="function")return null;let U=Math.ceil(J/16),A=Math.ceil(K/16),Y=new Uint8Array(U*A).fill(1),H=128,Q=new OffscreenCanvas(J,H),G=Q.getContext("2d",{willReadFrequently:!0});if(!G)return null;for(let D=0;D<K;D+=H){let L=Math.min(H,K-D);G.clearRect(0,0,J,H),G.drawImage($,0,D,J,L,0,0,J,L);let Z=G.getImageData(0,0,J,L).data;for(let V=0;V<L;V++){let W=(D+V>>4)*U,I=V*J*4;for(let R=0;R<J;R++)if(Z[I+R*4+3]<1)Y[W+(R>>4)]=0}await new Promise((V)=>setTimeout(V,0))}return{width:J,height:K,cols:U,full:Y}}import*as f2 from"three";function _5($,J){let{band:K,stroke:U,crossing:A,polygon:Y,guideArrow:H}=J;for(let Q of $){let k=function(_,P,S){if(!R.has(_))R.set(_,{type:P,points:[]});R.get(_).points.push(S)},g=function(_=new Set){for(let[P,S]of R)if(!_.has(P)){if(S.points.length>=2)U(S.type,S.points);R.delete(P)}},G=Q.sections,D=Q.axis==="x",L=Q.name==="成府路",Z=(_,P)=>D?[_,P]:[P,_],V=(_)=>Q.openings.some(([P,S])=>_>=P&&_<=S),W=(_,P,S)=>{let[j,x,C,$1,f]=_;return Z(j,P<0?x+(C-x)*S:$1+(f-$1)*S)};for(let _ of Q.links){let P=_.kind==="footway",S=_.kind==="cycleway";J.link(_.points,P?2.2:S?3.3:_.kind==="service"?4.2:6,P?"#b9b2a2":S?"#93958d":"#777a76",P?2:1)}let I=(_,P)=>Q.shoulderOpenings[_].some(([S,j])=>P>=S&&P<=j),R=new Map;for(let _=0;_<G.length;_++){let f=function(Z1,J1,y){$1.add(Z1),k(Z1,J1,y)},[P,S,j,x,C]=G[_];if(_){let[Z1,J1,y,o,B1]=G[_-1],F=(P+Z1)/2,V1=(W1,h,a,t,U1,S1,R1)=>K(Z(Z1,W1),Z(Z1,h),Z(P,a),Z(P,t),U1,S1,R1);V1(J1,B1,C,S,"#757775",0.09,1);{if(!V(F)&&(o-y>0.45||x-j>0.45))V1(y,o,x,j,L?"#b5b2a5":"#9caa82",0.115,L?2:1);if(!D&&!I(1,F)){let W1=(h)=>h<135?1.15+0.8*Math.max(0,(h+460)/595):2.1;V1(B1,B1+W1(Z1),C+W1(P),C,"#b8ad9c",0.074,2)}else if(L)for(let W1 of[-1,1]){if(I(W1<0?0:1,F))continue;let h=W1<0?J1:B1,a=W1<0?S:C;V1(h,h+W1*1.5,a+W1*1.5,a,"#a4a58a",0.092,1),V1(h+W1*1.5,h+W1*4.7,a+W1*4.7,a+W1*1.5,"#999a93",0.087,1)}}}if(V(P)){g();continue}let $1=new Set;if(x-j<0.45)f("center","opposing",Z(P,(x+j)/2));for(let Z1 of[-1,1]){let J1=Z1<0?S:C;if(!I(Z1<0?0:1,P))f("edge"+Z1,"edge",Z(P,J1-Z1*0.28));if(Q.dividedRuns.some(([o,B1,F])=>o===Z1&&P>=B1&&P<=F)){let o=Q.dividedLanes;for(let B1=1;B1<o;B1++)f(Z1+"lane"+B1,"lane",W(G[_],Z1,B1/o))}else if(D)f("cycle"+Z1,"edge",Z(P,J1-Z1*2.65));if(_%22===12){let o=(D?1:-1)*Z1;H(W(G[_],Z1,0.5),D?[o,0]:[0,o])}}g($1)}g();for(let _ of Q.crossingStations){let P=G.findIndex((f)=>f[0]>=_);if(P<=0)continue;let S=G[P-1],j=G[P],x=(_-S[0])/(j[0]-S[0]),C=(f)=>S[f]+x*(j[f]-S[f]),$1=C(3)-C(2)>1?[[C(1),C(2)],[C(3),C(4)]]:[[C(1),C(4)]];for(let[f,Z1]of $1)A([Z(_,f+0.25),Z(_,Z1-0.25)],4);for(let f of[-1,1]){let Z1=(D?1:-1)*f,J1=_-Z1*4.1,y=f<0?C(1):C(3),o=f<0?C(2):C(4);U("stop",[Z(J1,y+0.25),Z(J1,o-0.25)])}}if(!D){let _=G.find((C)=>C[0]>=144),P=G.find((C)=>C[0]>=168),S=(_[2]+_[3])/2,j=(P[2]+P[3])/2,x=(C)=>Z(_[0]+(P[0]-_[0])*C,S+(j-S)*C);for(let C=1;C<11;C++){let $1=C/11,[f,Z1]=x($1),J1=$1*1.75;Y([[f-J1,Z1+0.85],[f+J1,Z1-0.85],[f+J1,Z1-0.55],[f-J1,Z1+1.15]],"#e2decd",0.158)}}}}function P5($,J){let{stroke:K,polygon:U,profile:A,atDistance:Y,flat:H,quad:Q,beam:G}=J;for(let D of $.edges)K("seam",D);for(let D of $.observedEdges)K("curbJoint",D);for(let D of $.parking)U(D.ring,"#96948b",0.074);for(let D of $.bikes)U(D.ring,"#b2aa9b",0.074);for(let D of $.parking)for(let L of D.rows)K("parking",L);for(let D of $.bikes)for(let[L,Z]of D.rows){let V=H(...L,0.73),W=H(...Z,0.73);G(H(...L,0.07),V,0.052,"#827e72"),G(V,W,0.052,"#a29e92"),G(W,H(...Z,0.07),0.052,"#827e72")}for(let D of $.stairs){let L=A(D.points,1.25),Z=L.at(-1).d,V=D.count||Math.max(2,Math.round(Z/0.43)),W=(k,g)=>[-1,1].map((_)=>H(k.x+_*k.nx*D.width/2,k.z+_*k.nz*D.width/2,g)),I=W(L[0],0.085),R;for(let k=1;k<=V;k++){let g=W(Y(L,k*Z/V),0.085),_=Math.max(...[...I,...g].map((S)=>S[1])),P=([S,,j],x)=>[S,x,j];if(Q(P(I[0],_),P(I[1],_),P(g[1],_),P(g[0],_),k%2?"#b1aa97":"#b9b19e"),R!==void 0)Q(P(I[0],R),P(I[1],R),P(I[1],_),P(I[0],_),"#948d7c");R=_,I=g}}for(let D of $.fixtures){let[L,Z]=D.p;if(D.type==="bollard"){G(H(L,Z,0.04),H(L,Z,0.85),0.18,"#787971");continue}let[V,W]=D.dir,I=(R,k,g)=>H(L+R*V-k*W,Z+R*W+k*V,g);if(G(I(-3.4,0,0),I(-3.4,0,2.9),0.12,"#6f777a"),Q(I(-3.4,-0.05,1.7),I(-3.4,0.55,1.7),I(-3.4,0.55,2.85),I(-3.4,-0.05,2.85),"#c9cfd2"),G(I(-3.4,0.25,2.86),I(-3.4,0.25,2.98),0.62,"#3f6f9a"),D.shelter){for(let P of[-2.8,0,2.8])G(I(P,0.95,0),I(P,0.95,2.55),0.1,"#737a7d"),G(I(P,-0.19999999999999998,0),I(P,-0.19999999999999998,2.55),0.08,"#737a7d");let _=(P,S,j)=>I(P,S,j);Q(_(-3.1,-0.6,2.75),_(3.1,-0.6,2.75),_(3.1,1.2,2.75),_(-3.1,1.2,2.75),"#c8cbca"),Q(_(-3.1,-0.6,2.55),_(3.1,-0.6,2.55),_(3.1,1.2,2.55),_(-3.1,1.2,2.55),"#8e9394");for(let[P,S,j,x]of[[-3.1,-0.6,3.1,-0.6],[-3.1,1.2,3.1,1.2],[-3.1,-0.6,-3.1,1.2],[3.1,-0.6,3.1,1.2]])Q(_(P,S,2.55),_(j,x,2.55),_(j,x,2.75),_(P,S,2.75),"#aeb2b2");Q(I(-2.8,0.95,0.25),I(2.8,0.95,0.25),I(2.8,0.95,2.2),I(-2.8,0.95,2.2),"#93a3a6");for(let P of[0.83,1.0699999999999998])Q(I(2.15,P,0.1),I(2.8,P,0.1),I(2.8,P,2.1),I(2.15,P,2.1),"#d9dcd4");Q(I(2.15,0.83,2.1),I(2.8,0.83,2.1),I(2.8,1.0699999999999998,2.1),I(2.15,1.0699999999999998,2.1),"#9ea3a3")}if(D.bench||D.shelter)G(I(-1.6,0.55,0.46),I(1.6,0.55,0.46),0.38,"#8a8f90")}}var g3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function A5($,J,K=g3.crosswalk.depth,U){let{bar:A,gap:Y}=g3.crosswalk,H=$.at(-1).d,Q=Math.floor((H+Y)/(A+Y)),G=(H-(Q-1)*(A+Y))/2,D=[];for(let L=0;L<Q;L++){let Z=J($,G+L*(A+Y)),[V,W]=U||[Z.nx,Z.nz],I=K/(2*Math.hypot(V,W));D.push([[-1,1].map((R)=>[Z.x+R*V*I,Z.z+R*W*I]),A])}return D}var b6={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function Z0({center:$,direction:J,length:K,movement:U}){let A=Math.hypot(...J),Y=J[0]/A,H=J[1]/A;return b6[U].map(([Q,G])=>[$[0]+K*(G*Y+Q*H),$[1]+K*(G*H-Q*Y)])}var t8="#eee9d9",O5="#c7c6b6",X0=new Map;function H8($){if(!X0.has($))X0.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return X0.get($)}var E5="#6b6d6a",f6="#999791";async function F5(){let $=W3("art/environment/city-first.webp"),[J,K,U]=await Promise.all([p2("art/3d/surfaces.json",{fetcher:B8}),p2("data/zhongguancun-avenue.json",{fetcher:B8}),S8((H)=>Z8($||"art/environment/city-preview.webp?v=16200",H?{cache:"reload"}:void 0))]);U.anisotropy=4,T1.envCityMap.value=U,U.userData.standIn=Boolean($);let A=(H)=>p2(H,{read:"blob"}).then((Q)=>new Response(Q.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),Y=R8.then(()=>Promise.all([A("art/3d/paving.bin.gz"),A("art/3d/bridge-decks.bin.gz"),p2("art/3d/footbridges.json")])).then(([H,Q,G])=>({packed:H,deckBuffer:Q,footbridges:G}));return{data:J,avenue:K,context:U,heavy:Y}}function L5($,J,K,U,{data:A,avenue:Y,context:H,heavy:Q},G){let D=H,{height:L}=J,Z=new f2.Group,V=new f2.Group,W=new f2.Group,I=new Map;$.add(Z,V),W.visible=!1,Z.add(W);let[R,k,g,_]=s8,P=new f2.PlaneGeometry(g-R,_-k,180,150);P.rotateX(-Math.PI/2),P.translate((g+R)/2,0,(k+_)/2);let S=P.attributes.position;for(let F=0;F<S.count;F++)S.setY(F,U(S.getX(F),S.getZ(F))-0.7);let j=new f2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${r2}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),x=new f2.Mesh(P,j);x.renderOrder=e0,$.add(x);let C=!1,$1=0;if(D.userData.standIn)J3.then(()=>S8(()=>Z8("art/environment/city-preview.webp?v=16200"))).then((F)=>{if(F.anisotropy=4,T1.envCityMap.value===D)T1.envCityMap.value=F,K();D.dispose(),D=F},(F)=>console.warn("City map",F));function f(F){let V1=x2().textureSize>=1024?6:3;if(C||F>V1||Date.now()<$1)return;C=!0,M3.then(()=>Z8("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((W1)=>{W1.anisotropy=4,T1.envCityMap.value=W1,D.dispose(),K()},()=>{C=!1,$1=Date.now()+30000})}let Z1=[],J1=!1,o={data:A,roads:Z,sports:V,outer:x,guide:W,detail:f,setWide:(F)=>{J1=F;for(let V1 of Z1)V1.setWide(F)}};Promise.all([Q,c8()]).then(([F])=>B1(F)).catch((F)=>console.error("Campus surfaces",F));function B1({packed:F,deckBuffer:V1,footbridges:W1}){function h(N,q,T,O,z,e=0){let M1=N.id+":"+Math.floor(q[0]/175)+","+Math.floor(q[2]/175),l=I.get(M1);if(!l)l={group:N,p:[],c:[],k:[]},I.set(M1,l);l.p.push(...q,...T,...O),l.c.push(...z,...z,...z),l.k.push(e,e,e)}function a(N,q,T){return[N,L(N,q)+T,q]}function t(N,q,T,O,z,e,M1=0){h(N,q,T,O,e,M1),h(N,q,O,z,e,M1)}let U1={groundExtent:G?.groundExtent??{value:null},extentBounds:G?.bounds??{value:new f2.Vector4(0,0,1,1)}},S1=new f2.ShaderMaterial({side:f2.DoubleSide,uniforms:{...J.thematic,...U1},defines:G?.groundExtent?{GROUND_EXTENT:1}:{},vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    void main(){p=position;ink=tint;k=surface;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
    ${r2}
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
    }`});function R1(N,q=2.4){let T=[],O=0;for(let z=1;z<N.length;z++){let[e,M1]=N[z-1],[l,r]=N[z],p=l-e,m=r-M1,E1=Math.hypot(p,m);if(E1<0.003)continue;let q1=Math.ceil(E1/q);for(let g1=0;g1<q1;g1++)T.push([e+p*g1/q1,M1+m*g1/q1,O+E1*g1/q1]);O+=E1}if(O)T.push([...N.at(-1),O]);return T.map(([z,e,M1],l)=>{let r=T[Math.max(0,l-1)],p=T[Math.min(T.length-1,l+1)],m=p[0]-r[0],E1=p[1]-r[1],q1=Math.hypot(m,E1)||1;return{x:z,z:e,d:M1,nx:-E1/q1,nz:m/q1}})}function v1(N,q,T){let O=N.x+q*N.nx,z=N.z+q*N.nz;return[O,T===null?L(O,z):T,z]}function B2(N,q,T){let O={};for(let z of["x","z","nx","nz","d"])O[z]=N[z]+(q[z]-N[z])*T;return O}function $2(N,q,T,O,z,e,M1=0,l=null){let r=H8(z);for(let p=1;p<q.length;p++){let m=q[p-1],E1=q[p];if(E1.d<=m.d)continue;for(let q1=m.d;q1<E1.d-0.00001;){let g1=l?l[0]+l[1]:1,H1=q1-Math.floor((q1+0.0000001)/g1)*g1,V2=!l||H1<l[0]-0.0000001,x1=l?Math.min(E1.d,q1-H1+(V2?l[0]:g1)):E1.d;if(V2){let r1=B2(m,E1,(q1-m.d)/(E1.d-m.d)),H2=B2(m,E1,(x1-m.d)/(E1.d-m.d)),_2=[[r1,-1],[r1,1],[H2,1],[H2,-1]].map(([n1,U2])=>{let Q2=v1(n1,T+U2*O/2,null);return Q2[1]+=e,Q2});t(N,..._2,r,M1)}q1=x1}}}function a1(N,q,T,O,z){let e=new f2.Vector3(...q),M1=new f2.Vector3(...T),l=M1.clone().sub(e).normalize(),r=new f2.Vector3().crossVectors(l,Math.abs(l.y)>0.9?new f2.Vector3(1,0,0):new f2.Vector3(0,1,0)).normalize().multiplyScalar(O/2),p=new f2.Vector3().crossVectors(l,r).normalize().multiplyScalar(O/2),m=(H1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([V2,x1])=>H1.clone().addScaledVector(r,V2).addScaledVector(p,x1).toArray()),E1=m(e),q1=m(M1),g1=H8(z);for(let H1=0;H1<4;H1++)t(N,E1[H1],E1[(H1+1)%4],q1[(H1+1)%4],q1[H1],g1);t(N,...q1,g1)}let w1=new DataView(F);for(let N=0;N<w1.byteLength;N+=14){let q=w1.getUint16(N+12,!0),T=[0,4,8].map((O)=>a(w1.getInt16(N+O,!0)/16,w1.getInt16(N+O+2,!0)/16,0.032));h(Z,...T,H8(q===1?E5:q===4?"#a09b90":f6),q)}let P1=new DataView(V1);for(let N=0;N<P1.byteLength;N+=40){if(P1.getUint8(N+39))continue;let q=[0,12,24].map((T)=>[0,4,8].map((O)=>P1.getFloat32(N+T+O,!0)));h(Z,...q,[36,37,38].map((T)=>P1.getUint8(N+T)/255))}function v(N,q){let T=1;while(T<N.length-1&&N[T].d<q)T++;let O=N[T-1],z=N[T];return B2(O,z,f2.MathUtils.clamp((q-O.d)/(z.d-O.d),0,1))}function C1(N,q,T=0){let O=g3[N];$2(Z,q,T,O.width,O.color||t8,O.lift??0.158,0,O.pattern)}function z1(N,q,T){for(let[O,z]of A5(R1(N,1),v,q,T))$2(Z,R1(O,1),0,z,"#dedbcc",0.162)}function l1(N,q,T){let O=f2.ShapeUtils.triangulateShape(N.map(([z,e])=>new f2.Vector2(z,e)),[]);for(let z of O)h(Z,...z.map((e)=>a(...N[e],T)),H8(q))}let u1=Y.sections,J2=(N)=>Y.openings.some(([q,T])=>N>=q&&N<=T);function K1(N,q,T){return a(N,q,T)}function b1(N,q){if(q<u1[0][0]||q>u1.at(-1)[0])return!1;let T=Math.min(u1.length-1,Math.round((q-u1[0][0])/2));return N>=u1[T][1]-0.45&&N<=u1[T][3]+0.45}function h1(N,q){let T=N.findIndex((M1)=>M1[0]>=q);if(T<=0)return T===0?N[0]:N.at(-1);let O=N[T-1],z=N[T],e=(q-O[0])/(z[0]-O[0]);return O.map((M1,l)=>M1+(z[l]-M1)*e)}let m1=Y.junction.verges;for(let N=1;N<u1.length;N++){let[q,T,,O]=u1[N-1],[z,e,,M1]=u1[N];if(q<m1[0][0]||z>m1.at(-1)[0]||J2((q+z)/2))continue;let[,l,r]=h1(m1,q),[,p,m]=h1(m1,z);for(let[E1,q1,g1,H1]of[[l,T,e,p],[O,r,m,M1]])t(Z,a(E1,q,0.052),a(q1,q,0.052),a(g1,z,0.052),a(H1,z,0.052),H8("#9a958b"),2)}for(let N of Y.sides){let q=R1(N.points,1.7),T=N.kind==="footway",O=N.kind==="cycleway";$2(Z,q,0,T?2.45:O?3.1:4.4,T?"#9c968c":O?"#878883":E5,0.067,T?2:1)}for(let N=1;N<u1.length;N++){let[q,T,O,z]=u1[N-1],[e,M1,l,r]=u1[N],p=(m,E1,q1,g1,H1,V2,x1)=>{let r1=Math.max(1,Math.ceil(Math.max(Math.abs(E1-m),Math.abs(q1-g1))/2));for(let H2=0;H2<r1;H2++){let _2=H2/r1,n1=(H2+1)/r1;t(Z,K1(m+(E1-m)*_2,q,H1),K1(m+(E1-m)*n1,q,H1),K1(g1+(q1-g1)*n1,e,H1),K1(g1+(q1-g1)*_2,e,H1),H8(V2),x1)}};if(p(T,O,l,M1,0.09,"#767875",1),p(O,z,r,l,0.09,"#777975",1),!J2((q+e)/2))p(O-0.22,O+0.22,l+0.22,l-0.22,0.16,"#c2baa1",0),p(T-0.16,T+0.1,M1+0.1,M1-0.16,0.12,"#a8a596",0),p(z-0.1,z+0.16,r+0.16,r-0.1,0.12,"#a8a596",0);if(N%28===0&&!J2(q))for(let[m,E1]of[[(T+O)/2,1],[(O+z)/2,-1]]){let q1=(H1,V2)=>a(m+V2,q+E1*H1,0.18),g1=H8("#afd6d9");t(W,q1(-1.9,-0.18),q1(-1.9,0.18),q1(0.3,0.18),q1(0.3,-0.18),g1),h(W,q1(0.3,-0.72),q1(0.3,0.72),q1(2,0),g1)}}for(let N of Y.markings)if(N.type==="crosswalk")z1(N.points,N.depth,N.axis);else if(N.type==="arrow")l1(Z0(N),t8,0.16);else C1(N.type,R1(N.points,1.4));let A2={profile:R1,atDistance:v,flat:a,crossing:z1,polygon:l1,link:(N,q,T,O)=>$2(Z,R1(N,1.8),0,q,T,0.068,O),stroke:(N,q)=>C1(N,R1(q,1.4)),beam:(N,q,T,O)=>a1(Z,N,q,T,O),quad:(N,q,T,O,z)=>t(Z,N,q,T,O,H8(z)),band:(N,q,T,O,z,e,M1)=>{let l=Math.max(1,Math.ceil(Math.max(Math.hypot(q[0]-N[0],q[1]-N[1]),Math.hypot(T[0]-O[0],T[1]-O[1]))/2)),r=(p,m,E1)=>a(p[0]+(m[0]-p[0])*E1/l,p[1]+(m[1]-p[1])*E1/l,e);for(let p=0;p<l;p++)t(Z,r(N,q,p),r(N,q,p+1),r(O,T,p+1),r(O,T,p),H8(z),M1)},guideArrow:(N,q)=>{let T=Z0({center:N,direction:q,length:3.6,movement:"through"}),O=f2.ShapeUtils.triangulateShape(T.map(([z,e])=>new f2.Vector2(z,e)),[]);for(let z of O)h(W,...z.map((e)=>a(...T[e],0.18)),H8("#afd6d9"))}};_5(A.citySections,A2),P5(A.campusStreets,A2);function i(N,q){return A.citySections.some((T)=>{let[O,z]=T.axis==="x"?[N,q]:[q,N];if(O<T.sections[0][0]||O>T.sections.at(-1)[0])return!1;let[,e,,,M1]=h1(T.sections,O);return z>=e-1&&z<=M1+1&&T.crossingStations.some((l)=>Math.abs(l-O)<9)})}for(let{p:N,axis:q,width:T}of A.crossings){let[O,z]=N,[e,M1]=q,l=-M1,r=e;if(b1(O,z)||i(O,z))continue;z1([[O-l*T/2,z-r*T/2],[O+l*T/2,z+r*T/2]],3.3)}for(let N of A.imagePaint.filter((q)=>!b1(...q.points[0])))$2(Z,R1(N.points),0,N.width,N.color,0.121);for(let[,N]of A.curbs){let q=R1(N,1);for(let T=1;T<q.length;T++){let O=q[T-1],z=q[T];a1(Z,[O.x,L(O.x,O.z)+0.12,O.z],[z.x,L(z.x,z.z)+0.12,z.z],0.145,"#bab6a6")}}let Q1=[];for(let{p:N,axis:q,width:T}of A.signals){if(Q1.some((p)=>Math.hypot(p[0]-N[0],p[1]-N[1])<9))continue;Q1.push(N);let[O,z]=q,e=N[1]+O*(T/2+0.8),M1=N[0]-z*(T/2+0.8);if(b1(...N)){let[,p,,m]=h1(u1,e);M1=z>0?p-0.7:m+0.7}let l=L(M1,e);a1(Z,[M1,l,e],[M1,l+4.5,e],0.14,O5);let r=[M1+z*2.8,l+4.35,e-O*2.8];a1(Z,[M1,l+4.35,e],r,0.13,O5),a1(Z,[r[0],r[1]-0.72,r[2]],r,0.3,"#404845");for(let p=0;p<3;p++){let m=[r[0]-O*0.17,r[1]-0.13-0.23*p,r[2]-z*0.17];a1(Z,m,[m[0]-O*0.05,m[1],m[2]-z*0.05],0.13,["#ad7465","#a79764","#688b75"][p])}}let D1=U,L1={walk:H8("#8f928e"),fascia:H8("#bec1c0"),soffit:H8("#959a9a"),panel:H8("#c9cbc8"),inner:H8("#b3b5b2"),rail:"#7d878b",pier:"#c2bfb7",tread:H8("#aaa79e"),riser:H8("#8e8b83")},c1=0.9,Z2=1.15,o1=(N,q,T)=>[N[0]+q[0]*T,N[1]+q[1]*T],B=(N,q)=>{let T=q[0]-N[0],O=q[1]-N[1],z=Math.hypot(T,O)||1;return[T/z,O/z]},M=(N,q)=>[N[0],q,N[1]];function u(N,q,T,O,z){let e=[z[0]*0.08,z[1]*0.08],l=[N[0]-e[0],N[1]-e[1]],r=[q[0]-e[0],q[1]-e[1]],p=[N[0]+e[0],N[1]+e[1]],m=[q[0]+e[0],q[1]+e[1]];t(Z,M(p,T-c1*0.5),M(m,O-c1*0.5),M(m,O+0.3),M(p,T+0.3),L1.panel),t(Z,M(l,T),M(r,O),M(r,O+0.3),M(l,T+0.3),L1.inner),t(Z,M(p,T+0.3),M(m,O+0.3),M(r,O+0.3),M(l,T+0.3),L1.panel);let E1=Math.hypot(q[0]-N[0],q[1]-N[1]),q1=Math.max(1,Math.round(E1/1.5));for(let g1=0;g1<=q1;g1++){let H1=g1/q1,V2=T+(O-T)*H1,x1=N[0]+(q[0]-N[0])*H1,r1=N[1]+(q[1]-N[1])*H1;a1(Z,[x1,V2+0.3,r1],[x1,V2+Z2,r1],0.06,L1.rail)}for(let g1 of[0.7,Z2])a1(Z,[N[0],T+g1,N[1]],[q[0],O+g1,q[1]],g1===Z2?0.07:0.045,L1.rail)}function G1(N,q,T,O,z,e=[!0,!0],M1=c1){let l=B(N,q),r=[-l[1],l[0]],p=z/2,m=[N[0]+r[0]*p,N[1]+r[1]*p],E1=[N[0]-r[0]*p,N[1]-r[1]*p],q1=[q[0]+r[0]*p,q[1]+r[1]*p],g1=[q[0]-r[0]*p,q[1]-r[1]*p];t(Z,M(m,T),M(q1,O),M(g1,O),M(E1,T),L1.walk),t(Z,M(m,T-M1),M(q1,O-M1),M(g1,O-M1),M(E1,T-M1),L1.soffit);for(let[H1,V2]of[[m,q1],[E1,g1]])t(Z,M(H1,T),M(V2,O),M(V2,O-M1),M(H1,T-M1),L1.fascia);if(e[0])u(m,q1,T,O,r);if(e[1])u(E1,g1,T,O,[-r[0],-r[1]])}function N1(N,q,T,O,z=c1){let e=[-q[1],q[0]],M1=O/2,l=[N[0]+e[0]*M1,N[1]+e[1]*M1],r=[N[0]-e[0]*M1,N[1]-e[1]*M1];return t(Z,M(l,T),M(r,T),M(r,T-z),M(l,T-z),L1.fascia),[l,r]}function s(N,q,T=0.7){let O=D1(N[0],N[1]);if(q-O<0.3)return;a1(Z,[N[0],O,N[1]],[N[0],q,N[1]],T,L1.pier)}for(let N of W1?.bridges||[]){let q=N.width,T=-1/0;for(let l of N.decks)for(let r=1;r<l.length;r++)for(let p=0;p<=1;p+=0.05){let m=l[r-1][0]+(l[r][0]-l[r-1][0])*p,E1=l[r-1][1]+(l[r][1]-l[r-1][1])*p;T=Math.max(T,D1(m,E1))}let O=T+5+c1,z=(l)=>l[0].toFixed(1)+","+l[1].toFixed(1),e=new Map;for(let l of N.flights){if(!e.has(z(l.at)))e.set(z(l.at),[]);e.get(z(l.at)).push(l)}let M1=new Map;for(let l of N.decks)for(let r of[l[0],l.at(-1)])M1.set(z(r),(M1.get(z(r))||0)+1);for(let l of N.decks)for(let r=1;r<l.length;r++){let p=l[r-1],m=l[r],E1=B(p,m),q1=[-E1[1],E1[0]],g1=[!1,!1];for(let[H1,V2,x1]of[[p,-1,!0],[m,1,!1]]){if(x1?r!==1:r!==l.length-1)continue;let r1=e.get(z(H1))||[],H2=M1.get(z(H1))>1,_2=r1.length?Math.max(...r1.map((Q2)=>Q2.width))+0.3:H2?q/2:0.4,n1=o1(H1,E1,V2*_2);if(G1(x1?n1:H1,x1?H1:n1,O,O,q,[!r1.some((Q2)=>Q2.dir[0]*q1[0]+Q2.dir[1]*q1[1]>0.5),!r1.some((Q2)=>Q2.dir[0]*q1[0]+Q2.dir[1]*q1[1]<-0.5)]),!H2){let[Q2,X2]=N1(n1,E1,O,q);if(!r1.some((P2)=>P2.dir[0]*E1[0]*V2+P2.dir[1]*E1[1]*V2>0.5))u(Q2,X2,O,O,[E1[0]*V2,E1[1]*V2])}let U2=D1(H1[0],H1[1]);a1(Z,[H1[0]-q1[0]*q*0.25,U2,H1[1]-q1[1]*q*0.25],[H1[0]-q1[0]*q*0.25,O-c1,H1[1]-q1[1]*q*0.25],0.8,L1.pier),a1(Z,[H1[0]+q1[0]*q*0.25,U2,H1[1]+q1[1]*q*0.25],[H1[0]+q1[0]*q*0.25,O-c1,H1[1]+q1[1]*q*0.25],0.8,L1.pier),a1(Z,[H1[0]-q1[0]*q*0.42,O-c1-0.35,H1[1]-q1[1]*q*0.42],[H1[0]+q1[0]*q*0.42,O-c1-0.35,H1[1]+q1[1]*q*0.42],0.7,L1.pier)}if(G1(p,m,O,O,q),r<l.length-1){let H1=q/2,V2=m,x1=[[-H1,-H1],[H1,-H1],[H1,H1],[-H1,H1]].map(([r1,H2])=>[V2[0]+E1[0]*r1+q1[0]*H2,V2[1]+E1[1]*r1+q1[1]*H2]);t(Z,...x1.map((r1)=>M(r1,O+0.004)),L1.walk),t(Z,...x1.map((r1)=>M(r1,O-c1)),L1.soffit)}}for(let l of N.flights){let{dir:r,width:p}=l,m=N.decks.find((z2)=>z(z2[0])===z(l.at)||z(z2.at(-1))===z(l.at)),E1=m?z(m[0])===z(l.at)?B(m[1],m[0]):B(m.at(-2),m.at(-1)):r,g1=Math.abs(r[0]*-E1[1]+r[1]*E1[0])>0.5?o1(o1(l.at,E1,p/2+0.15),r,q/2):o1(l.at,r,p+0.3),H1=o1(g1,r,14),V2=O-D1(H1[0],H1[1]),x1=Math.max(4,Math.round(V2/0.155)),r1=V2/x1,H2=0.3,_2=Math.floor(x1/2),n1=1.6,U2=(z2)=>z2*H2+(z2>_2?n1-H2:0),Q2=[-r[1],r[0]],X2=p/2,P2=(z2,F2,e1)=>[g1[0]+r[0]*z2+Q2[0]*X2*e1,F2,g1[1]+r[1]*z2+Q2[1]*X2*e1];for(let z2=0;z2<x1;z2++){let F2=O-(z2+1)*r1,e1=U2(z2),K8=z2===_2-1?U2(z2)+n1:U2(z2)+H2;t(Z,P2(e1,F2+r1,-1),P2(e1,F2+r1,1),P2(e1,F2,1),P2(e1,F2,-1),L1.riser),t(Z,P2(e1,F2,-1),P2(e1,F2,1),P2(K8,F2,1),P2(K8,F2,-1),L1.tread)}let v2=U2(x1-1)+H2;for(let z2 of[-1,1]){let F2=[g1[0]+Q2[0]*X2*z2,g1[1]+Q2[1]*X2*z2],e1=[F2[0]+r[0]*v2,F2[1]+r[1]*v2];t(Z,M(F2,O),M(e1,O-V2+r1),M(e1,O-V2-0.35),M(F2,O-0.75),L1.fascia),u(F2,e1,O,O-V2+r1,[Q2[0]*z2,Q2[1]*z2])}t(Z,P2(0,O-0.75,-1),P2(0,O-0.75,1),P2(v2,O-V2-0.35,1),P2(v2,O-V2-0.35,-1),L1.soffit);let N8=o1(g1,r,U2(_2)+n1/2);s(N8,O-V2/2-0.3,0.5)}for(let l of N.ramps){let{points:r,width:p}=l,m=[0];for(let H1=1;H1<r.length;H1++)m.push(m[H1-1]+Math.hypot(r[H1][0]-r[H1-1][0],r[H1][1]-r[H1-1][1]));let E1=D1(...r.at(-1))+0.05,q1=m.at(-1),g1=(H1)=>O+(E1-O)*H1/q1;for(let H1=1;H1<r.length;H1++){let V2=r[H1-1],x1=r[H1],r1=g1(m[H1-1]),H2=g1(m[H1]),_2=Math.max(0.45,Math.min(c1,Math.min(r1,H2)-D1(...x1)));if(G1(V2,x1,r1,H2,p,[!0,!0],Math.min(r1,H2)-Math.max(D1(...V2),D1(...x1))<1.6?Math.max(r1,H2)-Math.min(D1(...V2),D1(...x1)):_2),H1<r.length-1){let n1=B(V2,x1),U2=x1,Q2=p/2,X2=[[U2[0]-n1[0]*Q2-n1[1]*Q2,U2[1]-n1[1]*Q2+n1[0]*Q2],[U2[0]+n1[0]*Q2-n1[1]*Q2,U2[1]+n1[1]*Q2+n1[0]*Q2],[U2[0]+n1[0]*Q2+n1[1]*Q2,U2[1]+n1[1]*Q2-n1[0]*Q2],[U2[0]-n1[0]*Q2+n1[1]*Q2,U2[1]-n1[1]*Q2-n1[0]*Q2]];t(Z,...X2.map((P2)=>M(P2,H2+0.005)),L1.walk)}}for(let H1 of l.columns||[]){let V2=0,x1=1/0;for(let _2=0;_2<r.length;_2++){let n1=Math.hypot(r[_2][0]-H1[0],r[_2][1]-H1[1]);if(n1<x1)x1=n1,V2=_2}let r1=0,H2=1/0;for(let _2=1;_2<r.length;_2++){let n1=r[_2-1],U2=r[_2],Q2=U2[0]-n1[0],X2=U2[1]-n1[1],P2=Math.hypot(Q2,X2)||1,v2=Math.max(0,Math.min(1,((H1[0]-n1[0])*Q2+(H1[1]-n1[1])*X2)/(P2*P2))),N8=Math.hypot(n1[0]+Q2*v2-H1[0],n1[1]+X2*v2-H1[1]);if(N8<H2)H2=N8,r1=m[_2-1]+P2*v2}if(g1(r1)-D1(H1[0],H1[1])>1.8)s(H1,g1(r1)-c1,0.55)}}}for(let[N,q]of A.sportsPaint)$2(V,R1(q,1.65),0,N,t8,0.082);for(let[N,q,T,O]of A.goals){let z=L((N[0]+q[0])/2,(N[1]+q[1])/2)+0.055,e=(M1,l,r=0)=>[M1[0]-T[0]*r,z+l,M1[1]-T[1]*r];for(let M1 of[N,q])a1(V,e(M1,0),e(M1,O),0.1,t8),a1(V,e(M1,O),e(M1,O*0.77,1.1),0.07,t8),a1(V,e(M1,O*0.77,1.1),e(M1,0,1.5),0.07,t8);a1(V,e(N,O),e(q,O),0.1,t8),a1(V,e(N,O*0.77,1.1),e(q,O*0.77,1.1),0.07,t8)}let I1=new Map;for(let N of I.values()){if(!I1.has(N.group))I1.set(N.group,[]);I1.get(N.group).push({position:N.p,tint:N.c,surface:N.k})}for(let[N,q]of I1)Z1.push(S3(N,S1,q,{position:3,tint:3,surface:1}));for(let N of Z1)N.setWide(J1);for(let N of[Z,V])N.traverse((q)=>{if(q.isMesh)q.renderOrder=j3});I.clear(),K()}return o}import*as D3 from"three";function C5($,J,K,U,A,Y,H){let Q=window.CAMPUS,G=[],D=new D3.Vector3,L=null;function Z(F){if(!H||F.button>0)return;L={id:F.currentTarget.dataset.id,x:F.clientX,y:F.clientY,pointer:F.pointerId},H.dispatchEvent(new PointerEvent("pointerdown",F)),F.preventDefault()}addEventListener("pointerup",(F)=>{if(!L||F.pointerId!==L.pointer)return;let{id:V1,x:W1,y:h}=L;if(L=null,V1&&Math.hypot(F.clientX-W1,F.clientY-h)<6)setTimeout(()=>A(V1))},!0),addEventListener("pointercancel",()=>{L=null});let V=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function W(F){let V1=J.get(F.id);if(V1){let h=F.campus==="thu"&&F.point;return new D3.Vector3(h?h[0]:V1.origin[0],V1.bounds[4]+1.3,h?h[1]:V1.origin[2])}let W1=F.point;if(!W1){let h=(F.x-Q.screenOrigin[0])/2.1213203436,a=(F.y-Q.screenOrigin[1])/1.0606601718;W1=[(h+a)/2,(a-h)/2]}return new D3.Vector3(W1[0],U.height(...W1)+0.5,W1[1])}let I={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},R=Object.fromEntries(Object.entries(I).filter(([,F])=>F)),k=new Map;for(let F of $.values()){let V1=W(F);if(!Number.isFinite(V1.x)||!Number.isFinite(V1.z))continue;let W1=V.indexOf(F.district);k.set(F.id,{id:F.id,name:F.name,short:R[F.id],district:F.district,pt:V1,rank:K.has(F.id)||F.major?-1:W1<0?6:W1,known:!["未命名","待核","未核名","地图单体"].some((h)=>F.name.includes(h)),source:F.source,title:[F.name,...F.aliases||[]].join(" · ")})}let g=new Map,_=new Map,P=(F,V1)=>Math.floor(F/30)+","+Math.floor(V1/30);for(let F of k.values()){let V1=P(F.pt.x,F.pt.z);if(!_.has(V1))_.set(V1,[]);_.get(V1).push(F)}for(let F of k.values()){let V1=Math.floor(F.pt.x/30),W1=Math.floor(F.pt.z/30);for(let h=-1;h<=1;h++)for(let a=-1;a<=1;a++)for(let t of _.get(V1+h+","+(W1+a))||[]){if(t===F||F.name.length<2||t.name.length<2||!(F.name.includes(t.name)||t.name.includes(F.name)))continue;if((F.pt.x-t.pt.x)**2+(F.pt.z-t.pt.z)**2>900)continue;if(!g.has(F.id))g.set(F.id,[]);g.get(F.id).push(t.id)}}let S=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],j=[...k.values()].sort((F,V1)=>F.rank-V1.rank),x=S.map(([F,V1])=>k.has(F)?{...k.get(F),name:V1||k.get(F).name,priority:!0}:null).filter(Boolean),C=new Set(x.map((F)=>F.id)),$1=j.filter((F)=>$.get(F.id)?.major&&!C.has(F.id)),f=420,Z1={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},J1=[...k.values()].filter((F)=>F.known&&((F.id in I)||(F.district in Z1))&&!C.has(F.id)&&F.name.length>=2&&F.name.length<=12).map((F)=>({...F,weight:F.id in I?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(F.name)?0.8:Z1[F.district]})),y=U.info.labels.map(([F,V1,W1])=>({pt:new D3.Vector3(F,W1-U.info.datum+0.12,V1),n:W1,name:W1+" m"})),o=U.info.laser.map(([F,V1,W1,h,a,t,U1])=>({pt:new D3.Vector3(F,U.height(F,V1)+0.3,V1),name:W1.toFixed(2)+" m · "+h,title:a+" · "+t+" · "+U1}));function B1(F,V1,W1,h,a){let{clientWidth:t,clientHeight:U1}=V1,S1=a.density==="major",R1=[],v1=new Set,B2=new Set,$2=0,a1=t<600,w1=t<600?12:28,P1=t<600?42:55;function v(K1,b1,h1=!1){if(!K1)return;if(D.copy(K1.pt),a.flat&&b1==="name")D.y=U.height(D.x,D.z)+0.5;if(D.project(F),D.z<-1||D.z>1||Math.abs(D.x)>1||D.y<-1||!h1&&D.y>1)return;let m1=b1==="minor";if(m1)b1="name";let A2=m1?a1?10:12:b1==="name"?a1?10.5:13:b1==="zone"?12:6.5,i=b1==="name"?h1?18:6:16,Q1=(D.x+1)*t/2,D1=h1?Math.max(40,(1-D.y)*U1/2):(1-D.y)*U1/2,L1=(K1.name.length*A2+i)/2;if(Q1<L1||Q1>t-L1||D1<23||D1>U1-8)return;if(!h1&&S1&&b1==="name"&&(D1<Math.min(80,U1*0.16)||D1>U1-Math.min(95,U1*0.12)))return;let c1=m1?6:S1?w1:4,Z2=m1?26:S1?P1:25;if(!h1&&(v1.has(K1.name)||g.get(K1.id)?.some((N1)=>B2.has(N1))||R1.some(([N1,s,I1])=>Math.abs(N1-Q1)<I1+L1+c1&&Math.abs(s-D1)<Z2)))return;let o1=G[$2];if(!o1)o1=document.createElement("button"),o1.type="button",o1.onpointerdown=Z,o1.onclick=(N1)=>{if((!H||N1.detail===0)&&o1.dataset.id)A(o1.dataset.id)},G.push(o1),Y.append(o1);if($2++,o1.hidden)o1.hidden=!1;let B=b1==="name"?"marker"+(K1.id===h?" selected":m1?" minor":""):"height-label "+b1;if(o1.className!==B)o1.className=B;if(o1.textContent!==K1.name)o1.textContent=K1.name;let M=K1.title||K1.name,u=K1.id||"",G1=b1==="name"?0:-1;if(o1.title!==M)o1.title=M;if(o1.dataset.id!==u)o1.dataset.id=u;if(o1.tabIndex!==G1)o1.tabIndex=G1;if(o1.style.translate=Math.round(Q1)+"px "+Math.round(D1)+"px",R1.push([Q1,D1,L1]),b1==="name"){if(v1.add(K1.name),K1.id)B2.add(K1.id)}}let C1=a.density!=="none";if(C1&&a.zones)for(let K1 of a.zones)v(K1,"zone");if(C1){let K1=k.get(h),b1=a.focusPin?.id===h?a.focusPin.pt:null,h1=K1&&a.top?.(h);v(K1&&b1?{...K1,pt:b1}:K1&&h1>K1.pt.y-1.3?{...K1,pt:K1.pt.clone().setY(h1+1.3)}:K1,"name",!0)}if(a.laser)for(let K1 of o)v(K1,"laser");if(a.contours){for(let K1 of y)if(K1.n%a.interval===0)v(K1,"contour")}let z1=J.get(h)?.bounds||$.get(h)?.bounds,l1=z1?(K1)=>K1.x>z1[0]-4&&K1.x<z1[3]+4&&K1.z>z1[2]-4&&K1.z<z1[5]+4:()=>!1,u1=j;if(a.density==="major"){for(let K1 of $1)D.copy(K1.pt).project(F),K1.distance=D.x**2+D.y**2;u1=[...x,...$1.sort((K1,b1)=>K1.distance-b1.distance)]}let J2=Math.max(4,Math.min(10,Math.round(t*U1/60000)+1));if(C1)for(let K1 of u1){if(a.density==="major"&&v1.size>=J2)break;if(!K1.known||K1.id===h||l1(K1.pt)||!K1.priority&&(W1>680&&K1.rank>4||W1>350&&K1.rank>7))continue;v(K1,"name")}if(C1&&a.density==="major"&&W1<f){let K1=W1*1.3,b1=a.center?.x??0,h1=a.center?.z??0,m1=[];for(let Q1 of J1){if(W1>260&&Q1.weight>0.3||Math.abs(Q1.pt.x-b1)>K1||Math.abs(Q1.pt.z-h1)>K1||B2.has(Q1.id)||Q1.id===h||l1(Q1.pt))continue;if(D.copy(Q1.pt).project(F),Math.abs(D.x)>0.92||Math.abs(D.y)>0.92)continue;m1.push([Q1.weight+Math.hypot(D.x,D.y*0.8),Q1])}m1.sort((Q1,D1)=>Q1[0]-D1[0]);let A2=t<600?5:9,i=0;for(let[,Q1]of m1){if(i>=A2)break;let D1=$2;if(v(Q1.short?{...Q1,name:Q1.short}:Q1,"minor"),$2>D1)i++}}for(let K1=$2;K1<G.length;K1++)if(!G[K1].hidden)G[K1].hidden=!0}return{render:B1,anchor:W}}import{Controls as y6,MOUSE as _3,Quaternion as q5,Spherical as T5,TOUCH as I3,Vector2 as u8,Vector3 as o8,Plane as u6,Ray as h6,MathUtils as p6}from"three";var R5={type:"change"},Y0={type:"start"},j5={type:"end"},x3=new h6,S5=new u6,m6=Math.cos(70*p6.DEG2RAD),$8=new o8,E8=2*Math.PI,m2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},K0=0.000001;class Q0 extends y6{constructor($,J=null){super($,J);if(this.state=m2.NONE,this.enabled=!0,this.target=new o8,this.cursor=new o8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_3.ROTATE,MIDDLE:_3.DOLLY,RIGHT:_3.PAN},this.touches={ONE:I3.ROTATE,TWO:I3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new o8,this._lastQuaternion=new q5,this._lastTargetPosition=new o8,this._quat=new q5().setFromUnitVectors($.up,new o8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new T5,this._sphericalDelta=new T5,this._scale=1,this._panOffset=new o8,this._rotateStart=new u8,this._rotateEnd=new u8,this._rotateDelta=new u8,this._panStart=new u8,this._panEnd=new u8,this._panDelta=new u8,this._dollyStart=new u8,this._dollyEnd=new u8,this._dollyDelta=new u8,this._dollyDirection=new o8,this._mouse=new u8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=d6.bind(this),this._onPointerDown=c6.bind(this),this._onPointerUp=l6.bind(this),this._onContextMenu=t6.bind(this),this._onMouseWheel=i6.bind(this),this._onKeyDown=s6.bind(this),this._onTouchStart=r6.bind(this),this._onTouchMove=a6.bind(this),this._onMouseDown=o6.bind(this),this._onMouseMove=n6.bind(this),this._interceptControlDown=e6.bind(this),this._interceptControlUp=$7.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(R5),this.update(),this.state=m2.NONE}update($=null){let J=this.object.position;if($8.copy(J).sub(this.target),$8.applyQuaternion(this._quat),this._spherical.setFromVector3($8),this.autoRotate&&this.state===m2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let K=this.minAzimuthAngle,U=this.maxAzimuthAngle;if(isFinite(K)&&isFinite(U)){if(K<-Math.PI)K+=E8;else if(K>Math.PI)K-=E8;if(U<-Math.PI)U+=E8;else if(U>Math.PI)U-=E8;if(K<=U)this._spherical.theta=Math.max(K,Math.min(U,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(K+U)/2?Math.max(K,this._spherical.theta):Math.min(U,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let A=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Y=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),A=Y!=this._spherical.radius}if($8.setFromSpherical(this._spherical),$8.applyQuaternion(this._quatInverse),J.copy(this.target).add($8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Y=null;if(this.object.isPerspectiveCamera){let H=$8.length();Y=this._clampDistance(H*this._scale);let Q=H-Y;this.object.position.addScaledVector(this._dollyDirection,Q),this.object.updateMatrixWorld(),A=!!Q}else if(this.object.isOrthographicCamera){let H=new o8(this._mouse.x,this._mouse.y,0);H.unproject(this.object);let Q=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),A=Q!==this.object.zoom;let G=new o8(this._mouse.x,this._mouse.y,0);G.unproject(this.object),this.object.position.sub(G).add(H),this.object.updateMatrixWorld(),Y=$8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Y!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Y).add(this.object.position);else if(x3.origin.copy(this.object.position),x3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(x3.direction))<m6)this.object.lookAt(this.target);else S5.setFromNormalAndCoplanarPoint(this.object.up,this.target),x3.intersectPlane(S5,this.target)}else if(this.object.isOrthographicCamera){let Y=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Y!==this.object.zoom)this.object.updateProjectionMatrix(),A=!0}if(this._scale=1,this._performCursorZoom=!1,A||this._lastPosition.distanceToSquared(this.object.position)>K0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>K0||this._lastTargetPosition.distanceToSquared(this.target)>K0)return this.dispatchEvent(R5),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return E8/60*this.autoRotateSpeed*$;else return E8/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){$8.setFromMatrixColumn(J,0),$8.multiplyScalar(-$),this._panOffset.add($8)}_panUp($,J){if(this.screenSpacePanning===!0)$8.setFromMatrixColumn(J,1);else $8.setFromMatrixColumn(J,0),$8.crossVectors(this.object.up,$8);$8.multiplyScalar($),this._panOffset.add($8)}_pan($,J){let K=this.domElement;if(this.object.isPerspectiveCamera){let U=this.object.position;$8.copy(U).sub(this.target);let A=$8.length();A*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*A/K.clientHeight,this.object.matrix),this._panUp(2*J*A/K.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/K.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/K.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let K=this.domElement.getBoundingClientRect(),U=$-K.left,A=J-K.top,Y=K.width,H=K.height;this._mouse.x=U/Y*2-1,this._mouse.y=-(A/H)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(E8*this._rotateDelta.x/J.clientHeight),this._rotateUp(E8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(E8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-E8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(E8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-E8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),K=0.5*($.pageX+J.x),U=0.5*($.pageY+J.y);this._rotateStart.set(K,U)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),K=0.5*($.pageX+J.x),U=0.5*($.pageY+J.y);this._panStart.set(K,U)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),K=$.pageX-J.x,U=$.pageY-J.y,A=Math.sqrt(K*K+U*U);this._dollyStart.set(0,A)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let K=this._getSecondPointerPosition($),U=0.5*($.pageX+K.x),A=0.5*($.pageY+K.y);this._rotateEnd.set(U,A)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(E8*this._rotateDelta.x/J.clientHeight),this._rotateUp(E8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),K=0.5*($.pageX+J.x),U=0.5*($.pageY+J.y);this._panEnd.set(K,U)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),K=$.pageX-J.x,U=$.pageY-J.y,A=Math.sqrt(K*K+U*U);this._dollyEnd.set(0,A),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Y=($.pageX+J.x)*0.5,H=($.pageY+J.y)*0.5;this._updateZoomParameters(Y,H)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new u8,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,K={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:K.deltaY*=16;break;case 2:K.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)K.deltaY*=10;return K}}function c6($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function d6($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function l6($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(j5),this.state=m2.NONE;break;case 1:let J=this._pointers[0],K=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:K.x,pageY:K.y});break}}function o6($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case _3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=m2.DOLLY;break;case _3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=m2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=m2.ROTATE}break;case _3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=m2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=m2.PAN}break;default:this.state=m2.NONE}if(this.state!==m2.NONE)this.dispatchEvent(Y0)}function n6($){switch(this.state){case m2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case m2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case m2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function i6($){if(this.enabled===!1||this.enableZoom===!1||this.state!==m2.NONE)return;$.preventDefault(),this.dispatchEvent(Y0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(j5)}function s6($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function r6($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case I3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=m2.TOUCH_ROTATE;break;case I3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=m2.TOUCH_PAN;break;default:this.state=m2.NONE}break;case 2:switch(this.touches.TWO){case I3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=m2.TOUCH_DOLLY_PAN;break;case I3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=m2.TOUCH_DOLLY_ROTATE;break;default:this.state=m2.NONE}break;default:this.state=m2.NONE}if(this.state!==m2.NONE)this.dispatchEvent(Y0)}function a6($){switch(this._trackPointer($),this.state){case m2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case m2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case m2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case m2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=m2.NONE}}function t6($){if(this.enabled===!1)return;$.preventDefault()}function e6($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function $7($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as O1 from"three";import*as U8 from"three";function z5($,J,K,U,A){let Y=!1,H=null,Q=0,G=new U8.Box3;for(let D of J.models)if(D.signs)G.expandByPoint(new U8.Vector3(...D.bounds.slice(0,3))),G.expandByPoint(new U8.Vector3(...D.bounds.slice(3)));return function(L){let Z=J.signTexture;if(!Z||H||Y||Date.now()<Q||!L.intersectsBox(G))return;Y=!0,Z8(K+Z.file+"?v="+J.geometryRevision,{priority:"low"}).then((V)=>{V.anisotropy=8;let W=[],I=[];for(let g of J.models){let _=g.signs;if(!_)continue;for(let P=0;P<_.length;P+=5){for(let S=0;S<3;S++)W.push(g.origin[S]+_[P+S]/64);I.push(_[P+3]/(16*Z.size[0]),_[P+4]/(16*Z.size[1]))}}let R=new U8.BufferGeometry;R.setAttribute("position",new U8.Float32BufferAttribute(W,3)),R.setAttribute("uv",new U8.Float32BufferAttribute(I,2));let k=new U8.ShaderMaterial({uniforms:{...U,lettering:{value:V}},side:U8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          varying vec2 coord; varying vec3 world;
          void main(){coord=uv;world=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${r2}
          varying vec2 coord; varying vec3 world; uniform sampler2D lettering;
          void main(){
            vec4 ink=texture2D(lettering,coord);
            if(ink.a<.38)discard;
            vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
            gl_FragColor=vec4(sceneLight(ink.rgb,world,normal,.0,.55,.12),1.);
          }
        `});H=new U8.Mesh(R,k),d8(H,()=>{$.add(H),A()})},()=>{Y=!1,Q=Date.now()+5000})}}function k5($,J,K,U,A){let Y=null,H=null,Q=null,G,D=[],L=new Map;function Z(I){for(let R of I)U(R)}function V(){clearTimeout(G),Q?.terminate(),Q=null,Z(D),D=[]}function W(I){if(I!==null&&Date.now()<(L.get(I)||0))I=null;if(I===H)return;if(V(),H=I,Y)Z(Y.meshes),Y=null;if(I===null)return;G=setTimeout(()=>{let R=$[I],k=R.parts,g=0;Q=new Worker("orbit-worker.js");let _=()=>{L.set(I,Date.now()+30000),V(),H=null,A()};function P(){let[S,j]=k[g];Q.postMessage({key:I,url:"art/3d/parts/"+R.file+"-"+S+".bin.gz"+J,roofs:!0,groups:[[{index:I,origin:R.origin,offset:0,count:j,retint:R.retint}]]})}Q.onerror=_,Q.onmessage=({data:S})=>{if(S.error){_();return}if(S.batch){let j=K(S.batch);j.visible=!1,D.push(j)}if(S.done&&++g===k.length){Y={index:I,meshes:D},D=[],Q.terminate(),Q=null;for(let j of Y.meshes)j.visible=!0;A()}else if(S.done)P()},P()},180)}return{update:W,showing:(I)=>Y?.index===I,requested:()=>H,meshes:()=>Y?.meshes||[]}}import*as g8 from"three";var w5={},B0=6,g5=14;function v3(){return 0}function H0($){let J=(K)=>{let U=v3(K)>0;if(U==="FACADES"in $.defines)return;if(U)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(a2.tier),X8(J)}function J7($,J){let K=w5[J.includes("tsinghua")?"thu":"pku"]||{},U=new Float32Array($.length*B0*4);for(let[Y,H]of $.entries()){let Q=K[H.id];if(!Q)continue;let G=Y*B0*4,D=Q.ent||[],L=D[0]||[0,0,-1,0],Z=D[1]||[0,0,-1,0];U.set([H.bounds[1],Q.fh,Q.g,Q.st],G),U.set([Q.wall[0]/255,Q.wall[1]/255,Q.wall[2]/255,Q.sty+16*(Q.flat||0)],G+4),U.set([Q.w[0],Q.w[1],Q.w[2],Q.w[3]],G+8),U.set([Q.frame[0]/255,Q.frame[1]/255,Q.frame[2]/255,Q.px],G+12),U.set([Q.pz,L[0],L[1],L[2]*8+L[3]],G+16);let V=Q.base?(Q.base[0]>>3<<10|Q.base[1]>>3<<5|Q.base[2]>>3)*4+(Q.bs||1):0;U.set([Z[0],Z[1],Z[2]*8+Z[3],V],G+20)}let A=new g8.DataTexture(U,B0,$.length,g8.RGBAFormat,g8.FloatType);return A.needsUpdate=!0,A}function x5($,J){let K={facadeTex:{value:J7($,J)},facadeLevel:{value:v3(a2.tier)}};return X8((U)=>{K.facadeLevel.value=v3(U)}),K}var v5=`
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
}`;function f5($,J,K){let A=(w5[K.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!A||!A.ent||v3(a2.tier)===0)return null;let Y=[],H=[],Q=[0.8,0.79,0.76],G=[0.7,0.69,0.66];function D(Z,V,W,I,R,k,g){let _=[[Z,V,W],[I,V,W],[I,R,W],[Z,R,W],[Z,V,k],[I,V,k],[I,R,k],[Z,R,k]],P=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[S,j,x,C]of P)for(let $1 of[S,j,x,S,x,C])Y.push(..._[$1]),H.push(g[0]*255,g[1]*255,g[2]*255,g5)}for(let[Z,V,W,I]of A.ent){let C=function($1,f,Z1,J1,y,o,B1){let F=[Z+g*$1+R*Z1,Z+g*f+R*Z1,Z+g*f+R*J1,Z+g*$1+R*J1],V1=[V+_*$1+k*Z1,V+_*f+k*Z1,V+_*f+k*J1,V+_*$1+k*J1];D(Math.min(...F),y,Math.min(...V1),Math.max(...F),o,Math.max(...V1),B1)},R=W===0?1:W===1?-1:0,k=W===3?1:W===4?-1:0,g=k,_=-R,P=$.bounds[1],S=I/2+0.7,j=I>3?2.2:1.6,x=Math.min(A.g-0.25,3.05);if(C(-S,S,-0.4,j,P+x-0.22,P+x,Q),I>3)C(-S+0.15,-S+0.4,j-0.35,j-0.1,P,P+x-0.22,G),C(S-0.4,S-0.15,j-0.35,j-0.1,P,P+x-0.22,G);for(let $1=0;$1<3;$1++)C(-S+0.2-$1*0.12,S-0.2+$1*0.12,-0.3,0.5+($1+1)*0.32,P-0.02,P+0.38-$1*0.12,G)}let L=new g8.BufferGeometry;return L.setAttribute("position",new g8.BufferAttribute(new Float32Array(Y),3)),L.setAttribute("tint",new g8.BufferAttribute(new Uint8Array(H),4,!0)),L.setAttribute("owner",new g8.BufferAttribute(new Uint16Array(Y.length/3).fill(J),1)),L.computeBoundingSphere(),L.computeBoundingBox(),L}import*as x8 from"three";function y5($,J){let K=1/0,U=1/0,A=1/0,Y=-1/0,H=-1/0,Q=-1/0;for(let G=0;G<J.length;G+=3){let D=J[G],L=J[G+1],Z=J[G+2];if(D<K)K=D;if(D>Y)Y=D;if(L<U)U=L;if(L>H)H=L;if(Z<A)A=Z;if(Z>Q)Q=Z}if(!(K<=Y)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new x8.Box3(new x8.Vector3(K,U,A),new x8.Vector3(Y,H,Q)),$.boundingSphere=new x8.Sphere(new x8.Vector3((K+Y)/2,(U+H)/2,(A+Q)/2),Math.hypot(Y-K,H-U,Q-A)/2)}function u5($){let J=1/0,K=1/0,U=1/0,A=-1/0,Y=-1/0,H=-1/0;for(let Q=0;Q<$.length;Q+=3){let G=$[Q],D=$[Q+1],L=$[Q+2];if(G<J)J=G;if(G>A)A=G;if(D<K)K=D;if(D>Y)Y=D;if(L<U)U=L;if(L>H)H=L}return J<=A?new x8.Box3(new x8.Vector3(J,K,U),new x8.Vector3(A,Y,H)):new x8.Box3}import*as s1 from"three";var Z7=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],X7=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],K7=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],Y7=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class N0 extends Error{}var C3=null;function Q7(){if(C3)return C3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};C3=class{constructor(K){this.real=K,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=C3.prototype;for(let K of K7)if(K in $)J[K]=function(...U){this.ops.push(1,K,U)};for(let K of Z7)if(K in $)J[K]=function(...U){if(this.ops.push(1,K,U),this.mirror[K](...U),K==="save")this.stack.push({...this.state});else if(K==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let K of X7)if(K in $)J[K]=function(...U){return this.real[K](...U)};for(let K of Y7)if(K in $)Object.defineProperty(J,K,{get(){return K in this.state?this.state[K]:this.real[K]},set(U){this.state[K]=U,this.ops.push(0,K,U)}});for(let K of Object.getOwnPropertyNames($))if(!(K in J)&&typeof Object.getOwnPropertyDescriptor($,K).value==="function")J[K]=()=>{throw new N0(K)};return C3}var b3=null;function h5($,J,K){let U=Q7();if(!b3){let Y=document.createElement("canvas");Y.width=Y.height=1,b3=Y.getContext("2d")}b3.setTransform($.getTransform());let A=new U($);A.mirror=b3;try{J(A,...K)}catch(Y){if(Y instanceof N0)return null;throw Y}return A.ops}function p5($,J,K,U){let A=K;while(A<J.length){let Y=Math.min(J.length,A+1536);for(;A<Y;A+=3)if(J[A]===0)$[J[A+1]]=J[A+2];else $[J[A+1]](...J[A+2]);if(performance.now()>=U)break}return A}var r8=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-xkxmn6vg.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-yqvtsezy.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-n3nmqw6z.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-96fvzf35.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-m4nxs0pb.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-aywcmeym.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-vgafjnt2.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-wmbs6ta9.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-prm9nstn.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-dps41tf0.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-3228yvqz.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-8tx77br9.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-8w7vhk6h.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-f8k38kna.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-p79pgmmw.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-cd735cts.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-f46ce4aj.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-85kats1s.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-t5ctf9ja.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-5x0qfngt.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-fywehm4j.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-sb1x2ad7.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-s2q8jmeq.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-s2q8jmeq.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-e3w4g6j6.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-nvp0bfqc.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-maa2czcg.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-6nnaqx0z.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-18banxm8.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-77by9mq8.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-bwk546ed.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-507b9f2z.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-31tf2xsz.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-9gsg9m6k.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-42f7y8za.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-qda7ztdz.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-5hpz7d2e.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-7jav9ykh.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-sxrgne9m.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-fc9ez2rg.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-fc9ez2rg.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-fc9ez2rg.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-fc9ez2rg.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-f8s1rktw.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-mxtjmtbg.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-tg7m16ee.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-tdtr9jn3.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-540w3pze.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-bc6pbftk.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-xqfha6jf.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-zmafgw3c.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-pb9p4vtz.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-0tr75qeg.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-fzxkxrz4.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-797jhp9p.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-6z3j7nb9.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-h1krzmv8.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-x4ydn30k.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-yr35ykfs.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-btjkf6xp.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-mdqp21gn.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-e221nnrj.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-17ezxexh.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-rmmnvb3d.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-nd9cjrdq.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-zfsw53dp.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-nwwad7n7.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-jt2xtkw7.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-qa8jx2fz.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-e4rwmgnx.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-9hebftbs.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-zva0peht.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-495m9s22.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-4s4yx262.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-68t230nr.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-r3javsb5.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-erc9cscn.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-erc9cscn.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-cqma8dta.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-2gasf9kj.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-jm6yshgq.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-9j463ca6.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-qdmetapp.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-yxhpqd7e.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-xe4pvjkr.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-5n12dkwm.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-q1m25q42.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-g6pwczhn.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-fepdq399.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-mbacz5dr.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-h07dv7aw.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-d6qd5cmf.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-rcndt88z.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-0wsa9pb9.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-tn12kz63.js")}],V0=[8000,20000,40000],c5=[[453.4,134.8,7]];function M0($){let J=r8.find((K)=>K.view&&(K.replaces.includes($)||K.place===$||K.clip?.model===$));return J?{tilt:25,...J.view}:null}function m5($={}){let J={...T1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new s1.Vector3(...l5($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new s1.Vector2(0,1)},flood:{value:new s1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new s1.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},K={};if($.fine)K.FINE=1;if($.flat)K.FLAT=1;if($.batch)K.BATCH=1;if($.vine)K.VINE=1;if($.lawn)K.LAWN=1;if($.roofTiles)K.ROOF_TILES=1;return new s1.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??s1.FrontSide,defines:K,vertexShader:`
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
      ${r2}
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
      }`})}var W0=new WeakMap;function d5($){if(W0.has($))return W0.get($);let J=$.image,K=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),U=()=>[1,1,1,1];try{let A=document.createElement("canvas");A.width=A.height=K;let Y=A.getContext("2d",{willReadFrequently:!0});Y.drawImage(J,0,0,K,K);let H=Y.getImageData(0,0,K,K).data,Q=new Float64Array((K+1)*(K+1)*4);for(let L=0;L<K;L++)for(let Z=0;Z<K;Z++)for(let V=0;V<4;V++){let W=((L+1)*(K+1)+Z+1)*4+V;Q[W]=H[(L*K+Z)*4+V]/255+Q[W-4]+Q[W-(K+1)*4]-Q[W-(K+1)*4-4]}let G=(L,Z,V,W,I)=>{let R=(V-L)*(W-Z);for(let k=0;k<4;k++)I[k]+=Q[(W*(K+1)+V)*4+k]-Q[(Z*(K+1)+V)*4+k]-Q[(W*(K+1)+L)*4+k]+Q[(Z*(K+1)+L)*4+k];return R},D=(L,Z)=>{if(Z-L>=1)return[[0,K]];let V=L-Math.floor(L),W=V+(Z-L),I=Math.floor(V*K),R=Math.max(I+1,Math.ceil(W*K));return R<=K?[[I,R]]:[[I,K],[0,R-K]]};U=(L,Z,V,W)=>{let I=[0,0,0,0],R=0;if($.flipY){let k=1-W;W=1-Z,Z=k}for(let[k,g]of D(L,V))for(let[_,P]of D(Z,W))R+=G(k,_,g,P,I);return I.map((k)=>k/Math.max(1,R))}}catch{}return W0.set($,U),U}function B7($,J){let K=[],U=[],A=[],Y=[];$.updateMatrixWorld(!0);let H=new s1.Vector3;return $.traverse((Q)=>{if(!Q.isMesh)return;let G=Q.geometry.index?Q.geometry.toNonIndexed():Q.geometry,D=Q.material.uniforms||{},L=G.attributes.position,Z=G.attributes.color,V=G.attributes.uv,W=D.hasMap?.value>0.5?D.map.value:null,I=W?d5(W):null,R=D.tintColor?.value||{x:1,y:1,z:1},k=D.glow?.value||0,g=D.flood?.value;for(let _=0;_+2<L.count;_+=3){let P=[1,1,1,1];if(I&&V){let S=[V.getX(_),V.getX(_+1),V.getX(_+2)],j=[V.getY(_),V.getY(_+1),V.getY(_+2)];P=I(Math.min(...S),Math.min(...j),Math.max(...S)+0.0001,Math.max(...j)+0.0001)}for(let S=_;S<_+3;S++){H.fromBufferAttribute(L,S).applyMatrix4(Q.matrixWorld),K.push(H.x,H.y,H.z);let j=Z?Z.getX(S):1,x=Z?Z.getY(S):1,C=Z?Z.getZ(S):1;U.push(j*R.x*P[0],x*R.y*P[1],C*R.z*P[2]);let $1=g?.x>0?g.x*Math.exp(-Math.max(0,H.y-g.y)/g.z)*(0.3*j*R.x*P[0]+0.59*x*R.y*P[1]+0.11*C*R.z*P[2])*1.1:0;A.push(k*(1-P[3])+$1),Y.push(J)}}}),{pos:K,col:U,glow:A,slots:Y}}function l5($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function H7($,J){let K=[],U=0;for(let Z of $){let V=Z.geometry;if(V.index)V=V.toNonIndexed();if(Z.matrix)V=V.clone().applyMatrix4(Z.matrix);if(!V.attributes.normal)V.computeVertexNormals();let W=V.attributes.position.array,I=V.attributes.normal.array,R=V.attributes.uv?.array,k=W.length/3;if(Z.uv){let[g,_,P,S]=Z.uv,j=new Float32Array(k*2);for(let x=0;x<k;x++){let C=R?Math.min(1,Math.max(0,R[2*x])):0.5,$1=R?Math.min(1,Math.max(0,R[2*x+1])):0.5;j[2*x]=g+C*P,j[2*x+1]=_+(1-$1)*S}R=j}K.push({part:Z,p:W,n:I,uv:R,count:k}),U+=k}let A=new Float32Array(U*3),Y=new Float32Array(U*3),H=new Float32Array(U*3),Q=new Float32Array(U*2),G=0;for(let{part:Z,p:V,n:W,uv:I,count:R}of K){if(A.set(V,G*3),Y.set(W.length===V.length?W:W.subarray(0,V.length),G*3),Z.colors)H.set(Z.colors.length>R*3?Z.colors.slice(0,R*3):Z.colors,G*3);else{let[k,g,_]=l5(Z.color??16777215);for(let P=G*3,S=(G+R)*3;P<S;P+=3)H[P]=k,H[P+1]=g,H[P+2]=_}if(I)Q.set(I.length>R*2?I.subarray(0,R*2):I,G*2);G+=R}let D=new s1.BufferGeometry;D.setAttribute("position",new s1.BufferAttribute(A,3)),D.setAttribute("normal",new s1.BufferAttribute(Y,3)),D.setAttribute("color",new s1.BufferAttribute(H,3)),D.setAttribute("uv",new s1.BufferAttribute(Q,2)),D.computeBoundingSphere(),D.computeBoundingBox();let L=new s1.Mesh(D,J);return L.layers.enable(2),L}function N7($){let J=0;return $.traverse((K)=>{if(K.isMesh){let U=K.geometry;J+=(U.index?U.index.count:U.attributes.position.count)/3}}),J}function h8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let K=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let U of K){for(let A of Object.keys(U.uniforms||{}))if(A==="map"&&U.uniforms.map.value)U.uniforms.map.value.dispose();U.dispose()}})}function o5($,J,K,U,A=()=>{}){let Y=0,H=120,Q=()=>{if(!Y)Y=setTimeout(()=>{Y=0,A()},H)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let G=new s1.Group;G.name="landmarks",$.add(G);let D=new s1.Frustum,L=new s1.Matrix4,Z=[];for(let B of r8){if(!B.load)continue;let M=J.find((N)=>N.campus===B.campus);if(!M)continue;let u=B.replaces.map((N)=>M.models.find((q)=>q.id===N)).filter(Boolean);if(B.replaces.length&&!u.length)continue;let G1=B.clip&&M.models.find((N)=>N.id===B.clip.model);if(B.clip&&!G1)continue;if(G1&&!u.length)u.push(G1);let N1=new s1.Box3;if(u.length&&!B.at)for(let N of u)N1.expandByPoint(new s1.Vector3(...N.bounds.slice(0,3))),N1.expandByPoint(new s1.Vector3(...N.bounds.slice(3)));else{let[N,q]=B.at,T=K(N,q),O=B.radius;N1.set(new s1.Vector3(N-O,T-1,q-O),new s1.Vector3(N+O,T+O*1.5,q+O))}let s=u[0],I1=s?{origin:s.origin,bounds:s.bounds,ground:s.bounds[1],center:{x:(s.bounds[0]+s.bounds[3])/2,z:(s.bounds[2]+s.bounds[5])/2},size:{x:s.bounds[3]-s.bounds[0],y:s.bounds[4]-s.bounds[1],z:s.bounds[5]-s.bounds[2]}}:{origin:[B.at[0],K(...B.at),B.at[1]],bounds:N1.min.toArray().concat(N1.max.toArray()),ground:K(...B.at),center:{x:B.at[0],z:B.at[1]},size:{x:B.radius*2,y:B.radius*1.5,z:B.radius*2}};Z.push({spec:B,region:M,anchor:I1,box:N1,size:N1.getSize(new s1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:Z.length,baked:null})}let V=Math.max(1,Z.length),W=new Uint8Array(V).fill(255),I=new s1.DataTexture(W,V,1,s1.RedFormat,s1.UnsignedByteType);I.needsUpdate=!0;let R=m5({batch:!0,flat:!0,side:s1.DoubleSide,snow:0.8,wet:0.4,hidden:I,hiddenCount:V}),k=new Map,g=!1;function _(B,M){return P(B,M?1:0)}function P(B,M){return j(B,M>=1?255:Math.round(Math.max(0,M)*127))}function S(B,M){return j(B,M<=0?255:M>=1?0:128+Math.round(M*126))}function j(B,M){if(W[B.slot]===M)return!1;return W[B.slot]=M,I.needsUpdate=!0,!0}function x(){for(let B of Z)if(B.target==="far"&&B.shown!=="far"&&(B.shown!==null||!B.hidden)&&Z1(B))o(B,"far")}let C=260,$1=new Set,f=0,Z1=(B)=>{let M=k.get(B.spec.campus);return Boolean(B.baked&&M?.mesh&&!M.dirty&&M.mesh.parent)};function J1(B){let M=$1.delete(B);B.fade=null;let u=B.built.get("prev");if(u&&B.shown!=="prev")B.built.delete("prev"),G.remove(u),h8(u),M=!0;for(let[G1,N1]of B.built){let s=G1===B.shown,I1=N1.userData.fade?.value;if(N1.visible!==s||I1&&(I1.x!==0||I1.y!==1))M=!0;N1.visible=s,I1?.set(0,1)}return _(B,B.shown!=="far")||M}function y(B){f=0;for(let M of $1){let u=M.fade;u.elapsed=(u.elapsed||0)+(u.last===void 0?0:Math.min(50,Math.max(0,B-u.last))),u.last=B;let G1=Math.min(1,u.elapsed/u.duration);if(G1>=1){if(J1(M),M.clipAfter)M.clipAfter=!1,$2(M);if(u.voxels||u.from!=="far"&&u.from!==null)Q();continue}if(u.voxels){let s=u.voxels!=="near";for(let[I1,N]of M.built)if(N.visible=I1===u.to,I1===u.to)N.userData.fade?.value.set(...s?[0,G1]:[1-G1,1]);if(u.to!=="far")_(M,!0);else if(s)S(M,G1);else P(M,1-G1);continue}let N1=u.to==="far"?1-G1:G1;for(let[s,I1]of M.built){let N=s===u.to?!0:s===u.from?!1:null;if(I1.visible=N!==null,N!==null)I1.userData.fade?.value.set(...N===(u.to!=="far")?[0,N1]:[N1,1])}if(u.to==="far"||u.from==="far")P(M,N1);else _(M,!0)}if(U(),$1.size)f=requestAnimationFrame(y)}function o(B,M){if(B.fade?.to===M)return;if(B.ahead===M)B.ahead=void 0,b1.delete(B);let u=B.fade?B.fade.to:B.shown;if(u===null&&B.hidden&&W[B.slot]===0&&Z1(B))u="far";let G1=B.fade?J1(B):!1,N1=M==="far"?Z1(B):B.built.has(M),s=u!==null&&(u==="far"?Z1(B):B.built.has(u));if(M==="far"&&!N1&&s){if(G1)U();return}if(M==="far"&&!N1&&u===null&&!B.hidden){if(G1)U();return}if(u===null&&N1&&B1(B,M))return;if(B.shown=M,u===M||!N1||!s){if(J1(B)||G1)U();return}if(B.fade={from:u,to:M,start:performance.now(),duration:C},$1.add(B),!f)f=requestAnimationFrame(y);if(M!=="far")Q()}function B1(B,M){if(B.hidden&&(B.spec.replaces.length||B.spec.clip))return!1;let u=B.region.architecture,G1=new Set(B.spec.replaces.map((I1)=>u.level(I1))),N1=!B.spec.replaces.length||B.spec.clip?"none":G1.size===1?[...G1][0]:null;if(!N1){if(B.voxelTries=(B.voxelTries||0)+1,B.voxelTries>4)return!1;for(let I1 of B.spec.replaces)if(u.level(I1)==="near")u.yieldTo(I1);return clearTimeout(B.voxelTimer),B.voxelTimer=setTimeout(()=>{if(B.shown===null&&B.target===M&&!B.fade)o(B,M)},C+80),!0}B.voxelTries=0;let s=C;if(B.spec.clip)B.clipAfter=!0;else{for(let I1 of B.spec.replaces)u.replace(I1,!0,s);B.hidden=!0}if(B.shown=M,B.fade={from:null,to:M,start:performance.now(),duration:s,voxels:N1},$1.add(B),!f)f=requestAnimationFrame(y);return Q(),!0}function F(){g=!1;for(let[B,M]of k){if(!M.dirty)continue;M.dirty=!1;let u=Z.filter((z)=>z.spec.campus===B&&z.baked),G1=u.reduce((z,e)=>z+e.baked.slots.length,0),N1=new Float32Array(G1*3),s=new Float32Array(G1*3),I1=new Float32Array(G1),N=new Float32Array(G1),q=0;for(let z of u)N1.set(z.baked.pos,q*3),s.set(z.baked.col,q*3),I1.set(z.baked.glow,q),N.set(z.baked.slots,q),q+=z.baked.slots.length;let T=new s1.BufferGeometry;T.setAttribute("position",new s1.BufferAttribute(N1,3)),T.setAttribute("color",new s1.BufferAttribute(s,3)),T.setAttribute("glowAmount",new s1.BufferAttribute(I1,1)),T.setAttribute("slot",new s1.BufferAttribute(N,1)),T.setAttribute("normal",new s1.BufferAttribute(new Float32Array(G1*3),3)),T.setAttribute("uv",new s1.BufferAttribute(new Float32Array(G1*2),2));let O=new s1.Box3;for(let z of u)O.union(z.baked.box);if(T.boundingBox=O,T.boundingSphere=O.isEmpty()?new s1.Sphere:O.getBoundingSphere(new s1.Sphere),M.mesh)M.mesh.geometry.dispose(),M.mesh.geometry=T;else{M.mesh=new s1.Mesh(T,R),M.mesh.renderOrder=l8,M.mesh.layers.enable(2),M.mesh.userData.batch=B,M.mesh.frustumCulled=!0;let z=M.mesh;d8(z,()=>{G.add(z),x(),Q(),U()})}}x(),Q(),U()}function V1(B,M){let u=B7(M,B.slot);return u.box=u5(u.pos),u.textureSize=x2().textureSize,h8(M),u}function W1(B,M){B.baked=M?V1(B,M):B.prebaked,B.prebaked=null;let u=k.get(B.spec.campus)||{mesh:null,dirty:!1};if(k.set(B.spec.campus,u),u.dirty=!0,!g)g=!0,setTimeout(F,120)}function h(B,M,u=!1){let N1=x2().textureSize,s=[];return s.fade={value:new s1.Vector2(0,1)},{THREE:s1,detail:M,budget:V0[M],anchor:B.anchor,ground:K,textureSize:N1,paints:s,material:(I1)=>m5({fade:s.fade,ground:B.anchor.ground,planSide:Math.min(B.anchor.size.x,B.anchor.size.z),...B.spec.floodlit?{flood:{strength:B.spec.floodlit,base:B.anchor.ground,reach:B.spec.floodReach}}:{},...I1}),merge:H7,dispose:h8,canvas(I1,N,q){let T=Math.min(1,N1/Math.max(I1,N)),O=document.createElement("canvas");O.width=Math.max(1,Math.round(I1*T)),O.height=Math.max(1,Math.round(N*T));let z=O.getContext("2d",u?{willReadFrequently:!0}:void 0);z.scale(T,T);for(let M1 of[q].flat())s.push({c:z,draw:M1,args:[I1,N]});let e=new s1.CanvasTexture(O);return s.textures=[...s.textures||[],e],e.flipY=!1,e.anisotropy=4,e.wrapS=e.wrapT=s1.RepeatWrapping,e}}}let a=null;function t(B,M,u=!1){let G1=u?"far":M,N1=x2().textureSize,s=B.prebuilt.get(G1);if(s){if(B.prebuilt.delete(G1),s.textureSize===N1)return s.object;h8(s.object)}if(a)return null;try{let I1=h(B,M,u),N=B.module.build(I1);N.userData.fade=I1.paints.fade;let q=N7(N);if(q>V0[M])console.warn("Landmark",B.spec.id,"detail",M,"uses",q,"triangles (budget",V0[M]+")");let T=[...I1.paints];if(u)for(let O of I1.paints.textures||[])T.push(()=>d5(O));if(!T.length)return N;return a={entry:B,key:G1,object:N,steps:T,textures:I1.paints.textures||[],textureSize:N1,bake:u},null}catch(I1){return console.error("Landmark",B.spec.id,I1),B.failed=Date.now()+60000,null}}function U1(B=8){let M=a,u=performance.now(),G1=u+B;try{do{if(M.ops){if(M.at=p5(M.ops.c,M.ops.list,M.at,G1),M.at<M.ops.list.length)break;M.ops=null;continue}if(performance.now()>Math.max(u+3,G1-5))break;let N1=M.steps.shift();if(typeof N1==="function"){N1();continue}let s=h5(N1.c,N1.draw,N1.args);if(s)M.ops={c:N1.c,list:s},M.at=0;else N1.draw(N1.c,...N1.args)}while((M.steps.length||M.ops)&&performance.now()<G1)}catch(N1){return console.error("Landmark",M.entry.spec.id,N1),M.entry.failed=Date.now()+60000,a=null,h8(M.object),!0}if(M.steps.length||M.ops)return!1;for(let N1 of M.textures)N1.needsUpdate=!0;return a=null,M.entry.prebuilt.set(M.key,{object:M.object,textureSize:M.textureSize}),!0}let S1=(B)=>B.prebaked?.textureSize===x2().textureSize,R1=(B,M,u)=>{let G1=x2().textureSize;if(u)return B.baked?.textureSize===G1;return(B.pending.get(M)||B.built.get(M))?.userData.textureSize===G1};function v1(B,M,u){let G1=u?"far":M;if(B.target=G1,B.shown===G1&&R1(B,M,u))return;if(u){if(!R1(B,0,!0))if(S1(B))W1(B,null);else{let N1=t(B,0,!0);if(!N1)return;W1(B,N1)}o(B,"far")}else if(!R1(B,M,!1)){let N1=t(B,M);if(!N1)return;if(B2(B,M,N1),B.shown===null&&!B.baked)return;if(B.shown===null)o(B,"far")}else if(B.built.has(M))o(B,M);$2(B)}function B2(B,M,u,G1=!1){u.userData.textureSize=x2().textureSize,u.name=B.spec.id,u.traverse((N1)=>{if(N1.isMesh){if(!N1.userData.noShadow)N1.layers.enable(2);if(N1.userData.landmark=B,!N1.material.transparent)N1.renderOrder=l8}}),B.pending.set(M,u),d8(u,()=>{if(B.pending.get(M)!==u){h8(u);return}B.pending.delete(M);let N1=B.built.get(M);if(N1&&B.target!==M&&(B.shown===M||B.fade?.from===M||B.fade?.to===M)){h8(u);return}if(N1){if(B.fade)J1(B);if(B.shown===M&&B.target===M){let s=B.built.get("prev");if(s)G.remove(s),h8(s);B.built.set("prev",N1),B.shown="prev"}else G.remove(N1),h8(N1)}if(B.built.set(M,u),u.visible=!1,G.add(u),G1&&B.target!==M){B.ahead=M,b1.add(B);return}if(B.target===M){if(N1&&B.shown===M)B.shown=null;o(B,M),$2(B)}Q(),U()})}function $2(B){if(B.hidden||B.shown===null||B.clipAfter)return;B.hidden=!0;for(let M of B.spec.replaces)B.region.architecture.replace(M,!0);if(B.spec.clip){let M=B.anchor.ground;B.clipBoxes??=B.spec.clip.boxes.map(([u,G1,N1,s,I1,N])=>[u,G1+M,N1,s,I1+M,N]),B.region.architecture.clip(B.spec.clip.model,B.clipBoxes,!0)}Q()}let a1=new Map,w1=0,P1=!1,v=0,C1=250,z1=new s1.Matrix4,l1=0,u1=()=>P1&&performance.now()-v<C1,J2=globalThis.requestIdleCallback?(B)=>requestIdleCallback(B,{timeout:250}):(B)=>setTimeout(B,30);function K1(B){if(w1=0,a){let u=!u1()&&B?.timeRemaining?Math.min(40,Math.max(8,B.timeRemaining())):8;if(U1(u)){if(c1)Z2(...c1)}if(!w1&&(a||a1.size||!h1))w1=J2(K1);return}let M=null;for(let[u,G1]of a1)if(!M||G1.priority>M[1].priority)M=[u,G1];if(!M){if(u1()){w1=setTimeout(K1,Math.max(40,C1-(performance.now()-v)));return}if(Q1())w1=J2(K1);return}if(u1()&&!M[0].prebuilt.has(M[1].far?"far":M[1].detail)&&!R1(M[0],M[1].detail,M[1].far)&&!(M[1].far&&S1(M[0]))){w1=setTimeout(K1,Math.max(40,C1-(performance.now()-v)));return}if(a1.delete(M[0]),v1(M[0],M[1].detail,M[1].far),a1.size||a||!h1)w1=J2(K1)}let b1=new Set,h1=!1,m1=!1,A2=new s1.Ray,i=new s1.Vector3;function Q1(){if(h1||!c1||a)return!1;let B=x2(),M=B.textureSize,u=B.landmarkAhead??0,G1=Math.min(B.landmarkDetail,1),N1=c1[0];A2.origin.setFromMatrixPosition(N1.matrixWorld),N1.getWorldDirection(A2.direction);let s=Z.filter((z)=>!(Date.now()<z.failed)&&!z.loading).map((z)=>[Math.sqrt(A2.distanceSqToPoint(z.box.getCenter(i))),z]),I1=s.sort((z,e)=>z[0]-e[0]).map((z)=>z[1]),N=s.map(([z,e])=>[z/Math.max(e.size,1),e]).sort((z,e)=>z[0]-e[0]).slice(0,u).map((z)=>z[1]);if(b1.size>u){let z=null,e=-1;for(let M1 of b1){let l=M1.ahead;if(N.includes(M1)||M1.target===l||M1.shown===l||M1.fade?.to===l||M1.fade?.from===l)continue;let r=A2.distanceSqToPoint(M1.box.getCenter(i));if(r>e)e=r,z=M1}if(z){let M1=z.built.get(z.ahead);if(M1)G.remove(M1),h8(M1),z.built.delete(z.ahead);z.ahead=void 0,b1.delete(z)}}let q=I1.find((z)=>z.baked?.textureSize!==M&&z.prebaked?.textureSize!==M),T=N.find((z)=>!z.built.has(G1)&&!z.pending.has(G1));m1=!m1;let O=T&&(m1||!q)?T:q;if(O){if(!O.module)return O.loading=!0,O.spec.load().then((z)=>{if(O.module=z.default,O.loading=!1,!w1)w1=J2(K1)}).catch((z)=>{O.loading=!1,O.failed=Date.now()+30000,console.warn("Landmark module",O.spec.id,z)}),!0;if(O===q){let z=t(O,0,!0);if(z)O.prebaked=V1(O,z)}else{let z=t(O,G1);if(z)B2(O,G1,z,!0)}return!0}return h1=!0,!1}function D1(B,M,u,G1){if(R1(B,M,u)||u&&S1(B)){a1.delete(B),v1(B,M,u);return}if(B.shown===null&&B.hidden&&!B.fade){let N1=[...B.built.keys()].filter((I1)=>I1!=="prev").sort((I1,N)=>Math.abs(I1-M)-Math.abs(N-M)),s=u&&Z1(B)?"far":N1.length?N1[0]:Z1(B)?"far":null;if(s!==null)B.target=s,o(B,s)}if(a1.set(B,{detail:M,far:u,priority:G1}),!w1)w1=J2(K1)}function L1(B){if(B.shown===null)return;B.target=null;let M=$1.delete(B);B.fade=null;for(let u of B.built.values())M||=u.visible,u.visible=!1,u.userData.fade?.value.set(0,1);if(B.baked)M=_(B,!1)||M;if(B.shown=null,M)U()}let c1=null;function Z2(B,M,u){if(c1=[B,M,u],!z1.equals(B.matrixWorld)||B.zoom!==l1)z1.copy(B.matrixWorld),l1=B.zoom,v=performance.now(),h1=!1;L.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),D.setFromProjectionMatrix(L);let G1=x2();for(let N1 of Z){if(!D.intersectsBox(N1.box)){a1.delete(N1),L1(N1);continue}let s=N1.size*M.clientHeight/u,I1=N1.target??N1.shown,N=I1!==null&&I1!=="far",q=s<=(N?138.5:140),T=Math.min(G1.landmarkDetail,s>(I1===2?515:520)?2:s>(N?138.5:140)?1:0);if(N1.module){D1(N1,T,q,s);continue}if(N1.loading||Date.now()<N1.failed)continue;N1.loading=!0,N1.spec.load().then((O)=>{if(N1.module=O.default,N1.loading=!1,c1)Z2(...c1)}).catch((O)=>{N1.loading=!1,N1.failed=Date.now()+30000,console.warn("Landmark module",N1.spec.id,O)})}if(!w1&&!h1)w1=J2(K1)}X8(()=>{let B=x2();h1=!1;for(let M of Z){for(let[u,G1]of M.built)if(u>B.landmarkDetail){if(G.remove(G1),h8(G1),M.built.delete(u),M.shown===u)M.shown=null}for(let u of M.pending.keys())if(u>B.landmarkDetail)M.pending.delete(u)}if(c1)Z2(...c1)});let o1=new WeakMap;return{update:Z2,motion(B){if(P1=B,!B&&!w1&&(a1.size||a||!h1))w1=J2(K1)},bakes(){let B=0,M=new Set,u=[];for(let G1 of b1){let N1=B;G1.built.get(G1.ahead)?.traverse((s)=>{if(!s.isMesh)return;if(!M.has(s.geometry)){M.add(s.geometry);for(let N of Object.values(s.geometry.attributes))B+=N.array.byteLength;B+=s.geometry.index?.array.byteLength||0}let I1=s.material.uniforms?.map?.value;if(I1?.image&&!M.has(I1))M.add(I1),B+=I1.image.width*I1.image.height*4}),u.push(G1.spec.id+":"+((B-N1)/1e6).toFixed(1))}return{done:h1,ahead:b1.size,aheadMB:+(B/1e6).toFixed(1),list:u.join(" "),prebaked:Z.filter((G1)=>G1.prebaked).length,baked:Z.filter((G1)=>G1.baked).length,total:Z.length,queued:a1.size,painting:Boolean(a)}},state(){let B=c1;if(!B)return[];return Z.filter((M)=>D.intersectsBox(M.box)).map((M)=>({id:M.spec.id,shown:M.shown,pixels:Math.round(M.size*B[1].clientHeight/B[2]),queued:a1.has(M),built:[...M.built.keys()],painting:a?.entry===M,hidden:M.hidden,batch:W[M.slot],fade:M.fade&&[M.fade.from,M.fade.to,M.fade.voxels||""].join(">"),levels:M.spec.replaces.map((u)=>M.region.architecture.level?.(u)).join(","),target:M.target,prebaked:Boolean(M.prebaked)}))},top(B){let M=Z.find((G1)=>G1.spec.place===B||G1.spec.replaces.includes(B)||G1.spec.clip?.model===B),u=M&&[...M.built.values()].find((G1)=>G1.visible);if(!u)return null;if(!o1.has(u))o1.set(u,new s1.Box3().setFromObject(u).max.y);return o1.get(u)},pick(B){let M=B.intersectObjects(G.children.filter((u)=>u.visible),!0);for(let u of M){let G1=u.object.userData.landmark;if(u.object.userData.batch){if(G1=Z[u.object.geometry.attributes.slot.getX(u.face.a)],!G1||W[G1.slot])continue}if(!G1)continue;let N1=G1.spec.place||G1.spec.replaces[0]||G1.spec.clip?.model;if(N1)return{id:N1,distance:u.distance}}},group:G}}import*as N2 from"three";var n5=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var U0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],P3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],i5=800,f3=l8+0.25,s5=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),F8={...T1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},y3=1.3,r5=Math.log(1.15),G0=`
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
${r2}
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
}`;async function W7($){let J=await p2("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function M7($,J,K){let U=J.templates[K],Y=U.vertexCount,H=U.vertexOffset*16,Q=new DataView($),G=new Float32Array(Y*3),D=new Int8Array(Y*3),L=new Uint16Array(Y*2),Z=new Uint8Array(Y),V=new Uint8Array(Y),W=new Uint8Array(Y);for(let R=0;R<Y;R++){let k=H+R*16;for(let g=0;g<3;g++)G[3*R+g]=Q.getInt16(k+2*g,!0)/64,D[3*R+g]=Q.getInt8(k+6+g);Z[R]=Q.getUint8(k+9),L[2*R]=Q.getUint16(k+10,!0),L[2*R+1]=Q.getUint16(k+12,!0),V[R]=Q.getUint8(k+14),W[R]=Q.getUint8(k+15)}let I=new N2.BufferGeometry;return I.setAttribute("position",new N2.BufferAttribute(G,3)),I.setAttribute("normal",new N2.BufferAttribute(D,3,!0)),I.setAttribute("uv",new N2.BufferAttribute(L,2,!0)),I.setAttribute("kind",new N2.BufferAttribute(Z,1)),I.setAttribute("drop",new N2.BufferAttribute(V,1)),I.setAttribute("ao",new N2.BufferAttribute(W,1)),I.setIndex(new N2.BufferAttribute(new Uint16Array($,J.vertexBytes+U.indexOffset*2,U.indexCount),1)),I}function U7($){let J=$.attributes.kind.array,K=$.attributes.position.array,U=$.index.array,A=[],Y=[];for(let W=0;W<J.length;W++)if(J[W]===2)Y.push(W);for(let W=0;W<U.length;W+=3)if(J[U[W]]===4)A.push(U[W],U[W+1],U[W+2]);if(Y.length<8)return null;let H=0,Q=0,G=Y[0],D=Y[0];for(let W of Y){if(H+=K[W*3],Q+=K[W*3+2],K[W*3+1]>K[G*3+1])G=W;if(K[W*3+1]<K[D*3+1])D=W}H/=Y.length,Q/=Y.length;let L=[,,,,,,].fill(-1),Z=[,,,,,,].fill(-1);for(let W of Y){if(W===G||W===D)continue;let I=K[W*3]-H,R=K[W*3+2]-Q,k=I*I+R*R,g=Math.floor((Math.atan2(R,I)/Math.PI+1)*3)%6;if(k>Z[g])Z[g]=k,L[g]=W}let V=L.filter((W)=>W>=0);if(V.length<3)return null;for(let W=0;W<V.length;W++){let I=V[W],R=V[(W+1)%V.length];A.push(G,I,R,D,R,I)}return A}function G7($,J,K){let Y=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],H=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],Q=[150,170,230,230,170,150],G=[0.5,0.75,0.5,0.6666666666666666],D=[],L=[],Z=[],V=[],W=[],I=[],R=[],k=[];for(let P of $){let S=0,j=Math.abs(Math.sin(P[0][0]*12.9898+P[0][1]*78.233)*43758.5453)%1;for(let x=0;x<P.length;x++){let[C,$1]=P[x],[f,Z1]=P[Math.max(0,x-1)],[J1,y]=P[Math.min(P.length-1,x+1)],o=J1-f,B1=y-Z1,F=Math.hypot(o,B1)||1;if(o/=F,B1/=F,x)S+=Math.hypot(C-f,$1-Z1);let V1=B1,W1=-o,h=J(C,$1),a=G[0]+(G[1]-G[0])*Math.abs(S/4%2-1),t=D.length/3;if(Y.forEach(([U1,S1],R1)=>{D.push(C+V1*U1,h+S1,$1+W1*U1),L.push(Math.round(V1*H[R1][0]*127),Math.round(H[R1][1]*127),Math.round(W1*H[R1][0]*127)),Z.push(Math.round(a*65535),Math.round((G[2]+(G[3]-G[2])*R1/5)*65535)),V.push(2),W.push(0),I.push(Q[R1]),R.push(6,j,1)}),x)for(let U1=0;U1<5;U1++){let S1=t-6+U1,R1=t+U1;k.push(S1,R1,S1+1,S1+1,R1,R1+1)}}}let g=new N2.BufferGeometry;g.setAttribute("position",new N2.BufferAttribute(new Float32Array(D),3)),g.setAttribute("normal",new N2.BufferAttribute(new Int8Array(L),3,!0)),g.setAttribute("uv",new N2.BufferAttribute(new Uint16Array(Z),2,!0)),g.setAttribute("kind",new N2.BufferAttribute(new Uint8Array(V),1)),g.setAttribute("drop",new N2.BufferAttribute(new Uint8Array(W),1)),g.setAttribute("ao",new N2.BufferAttribute(new Uint8Array(I),1)),g.setAttribute("treeInfo",new N2.BufferAttribute(new Float32Array(R),3)),g.setIndex(new N2.BufferAttribute(new Uint32Array(k),1)),g.computeBoundingSphere();let _=new N2.Mesh(g,K);return _.renderOrder=f3,_.layers.enable(3),_}function I0($,J,K,U,A,Y,H=new Set,Q=[]){let G=new N2.Group;$.add(G);let D=new Set(n5.map(([i,Q1])=>i+","+Q1)),L=(i)=>c5.some(([Q1,D1,L1])=>(i[1]-Q1)**2+(i[2]-D1)**2<L1*L1),Z=[],V=[];J.forEach((i,Q1)=>{if(!D.has(i[1]+","+i[2])&&!L(i)&&!H.has(i))Z.push(i),V.push(Number(A[Q1])||0)});let W=new Uint8Array(Z.length),I=new Uint8Array(Z.length),R=new N2.ShaderMaterial({uniforms:F8,vertexShader:G0,fragmentShader:D0,side:N2.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:N2.EqualDepth,depthWrite:!1}),k=new N2.ShaderMaterial({uniforms:F8,vertexShader:G0,fragmentShader:D0,side:N2.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),g=new N2.ShaderMaterial({uniforms:F8,vertexShader:G0,fragmentShader:D0,side:N2.DoubleSide}),_=new N2.Object3D,P=new Map,S=new Map,j=!1,x,C=P3[x2().treeDetail]||P3[2],$1=[],f=!1,Z1=null,J1=0,y=null,o=!1,B1=()=>!x2().treeDetail;F8.treeClumps.value=B1()?0:1;let F=new Set,V1=0,W1=0,h=0,a=0,t=new Map,U1=new Float32Array(Z.length),S1=(i)=>Math.abs(Math.round(i[1]*7+i[2]*13))%2,R1=(i)=>Math.abs(Math.sin(i[1]*12.9898+i[2]*78.233)*43758.5453)%1,v1=(i)=>{let[,Q1,D1,L1]=i;return _.position.set(Q1,U(Q1,D1),D1),_.rotation.set(0,Math.abs(Q1*19+D1*37)%6.28,0),_.scale.setScalar(L1),_.updateMatrix(),_.matrix};function B2(i){let Q1=V[i];return Q1===1?5:Q1===2?7:Q1===3?4:Q1===4?2:Q1===5?9:0}let $2=R8.then(()=>Promise.all([W7("trees-species.bin.gz"),p2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((i)=>i.ok?i.json():null).catch(()=>null),S8(()=>Z8("art/3d/tree-atlas.webp")),c8()])).then(([i,Q1,D1,L1])=>{L1.flipY=!1,L1.anisotropy=4,L1.generateMipmaps=!0,L1.minFilter=N2.LinearMipmapLinearFilter,F8.treeAtlas.value=L1,F8.treeBark.value=Q1.barkCells.map((s)=>new N2.Vector4(...s));let c1=new Map;J.forEach((s,I1)=>c1.set(s,I1)),Z.forEach((s,I1)=>{let N=D1?.species?.[c1.get(s)];W[I1]=N===void 0?B2(I1):parseInt(N,36),I[I1]=D1?.paint?.[c1.get(s)]==="1"?16:0;let q=D1?.scale?.[c1.get(s)];if(q)Z[I1]=[s[0],s[1],s[2],q]});let Z2=Z.map((s)=>s[3]).sort((s,I1)=>s-I1),o1=Z2[Z2.length>>1]||1;Z.forEach((s,I1)=>{let N=Math.abs(Math.sin(s[1]*39.3468+s[2]*11.135)*24634.6345)%1;U1[I1]=Math.min(1.1,Math.max(0.93,Math.sqrt(s[3]/o1)))*(0.97+0.15*N)});let B=new Map,M=(s)=>{if(!B.has(s))B.set(s,M7(i,Q1,s));return B.get(s)},u=(s,I1)=>{let N=0,q=0,T=0,O=s.map((_2)=>{let n1=M(U0[W[_2]]+(I1?"-farlow-":"-far-")+S1(Z[_2]));return N+=n1.attributes.position.count,q+=n1.index.count,n1.userData.coarse??=U7(n1)||Array.from(n1.index.array),T+=n1.userData.coarse.length,n1}),z=new Float32Array(N*3),e=new Int8Array(N*3),M1=new Uint16Array(N*2),l=new Uint8Array(N),r=new Uint8Array(N),p=new Uint8Array(N),m=new Float32Array(N*3),E1=new Uint32Array(q),q1=new Uint32Array(T),g1=new Map,H1=0,V2=0,x1=0;s.forEach((_2,n1)=>{let U2=O[n1],Q2=U2.attributes.position.count,X2=v1(Z[_2]).elements,P2=U2.attributes.position.array,v2=U2.attributes.normal.array,N8=W[_2],z2=R1(Z[_2]);for(let F2=0,e1=3*H1;F2<Q2;F2++,e1+=3){let K8=P2[3*F2],i2=P2[3*F2+1],j8=P2[3*F2+2];z[e1]=X2[0]*K8+X2[4]*i2+X2[8]*j8+X2[12],z[e1+1]=X2[1]*K8+X2[5]*i2+X2[9]*j8+X2[13],z[e1+2]=X2[2]*K8+X2[6]*i2+X2[10]*j8+X2[14];let L8=v2[3*F2],G8=v2[3*F2+1],t2=v2[3*F2+2],C8=X2[0]*L8+X2[4]*G8+X2[8]*t2,z8=X2[1]*L8+X2[5]*G8+X2[9]*t2,Y1=X2[2]*L8+X2[6]*G8+X2[10]*t2,_1=127/(Math.hypot(C8,z8,Y1)||1);e[e1]=Math.round(C8*_1),e[e1+1]=Math.round(z8*_1),e[e1+2]=Math.round(Y1*_1),m[e1]=N8,m[e1+1]=z2,m[e1+2]=1}M1.set(U2.attributes.uv.array,H1*2),l.set(U2.attributes.kind.array,H1),r.set(U2.attributes.drop.array,H1),p.set(U2.attributes.ao.array,H1);for(let F2=0;F2<U2.index.count;F2++)E1[V2+F2]=U2.index.array[F2]+H1;for(let F2 of U2.userData.coarse)q1[x1++]=F2+H1;g1.set(_2,{start:H1,count:Q2,template:U2}),H1+=Q2,V2+=U2.index.count});let r1=new N2.BufferGeometry;r1.setAttribute("position",new N2.BufferAttribute(z,3)),r1.setAttribute("normal",new N2.BufferAttribute(e,3,!0)),r1.setAttribute("uv",new N2.BufferAttribute(M1,2,!0)),r1.setAttribute("kind",new N2.BufferAttribute(l,1)),r1.setAttribute("drop",new N2.BufferAttribute(r,1)),r1.setAttribute("ao",new N2.BufferAttribute(p,1)),r1.setAttribute("treeInfo",new N2.BufferAttribute(m,3)),r1.setIndex(new N2.BufferAttribute(E1,1));let H2=new N2.Mesh(r1,g);H2.renderOrder=f3,H2.layers.enable(3),H2.userData.full=r1.index,H2.userData.coarse=new N2.BufferAttribute(q1,1),r1.computeBoundingSphere();for(let _2 of g1.values())_2.mesh=H2;return{mesh:H2,refs:g1}},G1=()=>{let s=new Map;return Z.forEach((I1,N)=>{let q=[Math.floor(I1[1]/i5),Math.floor(I1[2]/i5)].join("/");if(!s.has(q))s.set(q,[]);s.get(q).push(N)}),[...s.values()]},N1=(s,I1)=>{for(let N of $1)G.remove(N),N.geometry.dispose();$1=[],P.clear(),f=I1,Z1=null;for(let{mesh:N,refs:q}of s){if(o)N.geometry.setIndex(N.userData.coarse);G.add(N),$1.push(N);for(let[T,O]of q)P.set(T,O)}for(let N of P1)a1(N,!1);for(let N of F)if(t.has(N))u1(N,t.get(N));else a1(N,!1)};if(y=(s,I1=!1)=>{let N=++J1,q=G1();if(!I1){N1(q.map((z)=>u(z,s)),s);return}let T=[];Z1=s;let O=()=>{if(N!==J1){for(let z of T)z.mesh.geometry.dispose();return}if(T.push(u(q[T.length],s)),T.length<q.length){s5(O);return}N1(T,s),K()};s5(O)},y(B1()),Q.length)G.add(G7(Q,U,g));for(let s of U0)for(let I1 of[0,1]){let N=s+"-near-"+I1,q=M(N).clone();q.setAttribute("treeInfo",new N2.InstancedBufferAttribute(new Float32Array(Math.max(3*P3[2].count,C.count)*3),3));let T=new N2.InstancedMesh(q,R,Math.max(3*P3[2].count,C.count));T.renderOrder=f3,T.layers.enable(3),T.count=0,T.frustumCulled=!1;let O=new N2.InstancedMesh(q,k,T.instanceMatrix.count);O.instanceMatrix=T.instanceMatrix,O.renderOrder=f3-0.01,O.layers.enable(3),O.count=0,O.visible=!1,O.frustumCulled=!1,T.userData.pre=O,G.add(O,T),S.set(N,T)}if(j=!0,K(),Y?.(),w1)C1(w1);if(x)J2(...x)}).catch((i)=>console.warn("Trees",i));function a1(i,Q1){let{mesh:D1,start:L1,count:c1}=P.get(i),Z2=D1.geometry.attributes.kind,o1=P.get(i).kinds??=Z2.array.slice(L1,L1+c1);if(Q1)Z2.array.set(o1,L1);else Z2.array.fill(9,L1,L1+c1);Z2.addUpdateRange(L1,c1),Z2.needsUpdate=!0}let w1=null,P1=new Set,v=(i)=>{let Q1=i[1]-w1.x,D1=i[2]-w1.z,L1=Q1*w1.dx+D1*w1.dz;return L1>-(w1.back??w1.r)&&L1<w1.length&&Math.abs(Q1*w1.dz-D1*w1.dx)<w1.r+3.4*i[3]};function C1(i){if(w1=i,!j)return;for(let Q1 of P1)if(!F.has(Q1))a1(Q1,!0);if(P1=new Set,w1)Z.forEach((Q1,D1)=>{if(v(Q1)){if(P1.add(D1),!F.has(D1))a1(D1,!1)}});if(V1=0,x)J2(...x);K()}let z1=(i)=>Math.max(1,Math.round(C.span*U1[i])),l1=1.24;function u1(i,Q1){let{mesh:D1,start:L1,count:c1}=P.get(i),Z2=D1.geometry.attributes.treeInfo,o1=Q1?-Q1:1;for(let B=L1;B<L1+c1;B++)Z2.array[3*B+2]=o1;Z2.addUpdateRange(3*L1,3*c1),Z2.needsUpdate=!0}function J2(i,Q1,D1=x?.[2]){if(x=[i.clone(),Q1,D1],!j)return;let{flat:L1,radius:c1}=C,Z2=D1?Math.sin(D1.azimuth):0,o1=D1?Math.cos(D1.azimuth):0,B=D1?Math.sin(D1.pitch):1,M=D1?Math.cos(D1.pitch):0,u=D1&&!L1?(p)=>{let m=p[1]-i.x,E1=p[2]-i.z;return Math.hypot(m*o1-E1*Z2,(m*Z2+E1*o1)*B-5.5*p[3]*M)}:(p)=>Math.hypot(p[1]-i.x,p[2]-i.z),G1=12+0.2*Q1,N1=Q1*(D1?.aspect||1)/2,s=Q1/2,I1=D1&&!L1?(p)=>{let m=p[1]-i.x,E1=p[2]-i.z;return Math.max(0,Math.abs(m*o1-E1*Z2)-N1,Math.abs((m*Z2+E1*o1)*B-5.5*p[3]*M)-s)}:()=>0,N=C.span*l1*y3,q=L1?()=>Q1<=C.span:(p)=>Q1<N*(F.has(p)?1.5:1.25),T=D1?.aspect||1,O=D1&&!L1?(p)=>{let m=p[1]-i.x,E1=p[2]-i.z;return Math.max(Math.abs(m*o1-E1*Z2)/T,Math.abs((m*Z2+E1*o1)*B-5.5*p[3]*M))}:u,z=Z.map((p,m)=>[L1?u(p):O(p),m,I1(p)]).filter(([p,m,E1])=>!P1.has(m)&&q(m)&&(!L1||p<c1)&&E1<(F.has(m)?2*G1:G1)).sort((p,m)=>F.has(m[1])-F.has(p[1])||p[0]-m[0]),e=z.filter((p)=>p[2]===0);h=e.length,z.length=Math.min(z.length,3*C.count);let M1=(p)=>(p[1]-i.x)*Z2+(p[2]-i.z)*o1;z.sort(D1&&!L1?(p,m)=>M1(Z[m[1]])-M1(Z[p[1]]):(p,m)=>p[0]-m[0]);let l=new Set(z.map(([,p])=>p));if(!L1){let p=Math.exp(Math.round(Math.log(Q1)/r5)*r5),m=F8.treeShadowSpan.value;if(p!==m){let E1=(q1)=>[...t.values()].some((g1)=>q1>g1&&q1<g1*y3);if(F8.treeShadowSpan.value=p,E1(m)||E1(p))W1++,K()}}if(Math.abs(Q1-V1)<V1*0.12&&l.size===F.size&&[...l].every((p)=>F.has(p)))return;for(let p of F)if(!l.has(p)){if(t.has(p))u1(p,0),t.delete(p);a1(p,!P1.has(p))}for(let p of S.values())p.count=0,p.visible=!1;let r=new Set;for(let[p,m]of z){let E1=Z[m],q1=S.get(U0[W[m]]+"-near-"+S1(E1)),g1=q1.geometry.attributes.treeInfo;if(q1.count>=q1.instanceMatrix.count)continue;let H1=C.detail;if(L1){if(!F.has(m))a1(m,!1)}else{let V2=z1(m),x1=F.has(m)?t.get(m):void 0,r1=Math.max(1,Math.floor(Q1/y3)),H2=x1??V2;if(x1===void 0&&r1<V2&&V1>0)H2=r1,K1.add(m);if(t.get(m)!==H2)u1(m,H2),t.set(m,H2);H1+=2+H2,b1.set(m,[q1,q1.count])}q1.visible=!0,r.add(m),g1.setXYZ(q1.count,W[m]+I[m],R1(E1),H1),g1.needsUpdate=!0,q1.setMatrixAt(q1.count++,v1(E1)),q1.instanceMatrix.needsUpdate=!0}for(let p of F)if(!r.has(p)&&l.has(p)){if(t.has(p))u1(p,0),t.delete(p);a1(p,!0)}for(let p of S.values())p.userData.pre.count=p.count,p.userData.pre.visible=p.visible;if(a=e.filter((p)=>!r.has(p[1])).length,F=r,V1=Q1,W1++,K(),K1.size&&!m1)m1=setTimeout(A2,h1)}let K1=new Set,b1=new Map,h1=60,m1=0;function A2(){m1=0;let i=x?.[1];for(let Q1 of K1){let D1=b1.get(Q1);if(!F.has(Q1)||!D1||!i){K1.delete(Q1);continue}let L1=z1(Q1),c1=t.get(Q1)??L1,Z2=c1>=i?L1:Math.min(L1,Math.max(c1+1,Math.round(c1*1.04)));if(Z2>=L1)Z2=L1,K1.delete(Q1);u1(Q1,Z2),t.set(Q1,Z2);let[o1,B]=D1,M=o1.geometry.attributes.treeInfo;M.setZ(B,C.detail+2+Z2),M.needsUpdate=!0}if(K1.size)m1=setTimeout(A2,h1);else W1++;K()}if(X8((i,Q1)=>{C=P3[Q1.treeDetail]||P3[2],V1=0,F8.treeClumps.value=Q1.treeDetail>0?1:0;let D1=!Q1.treeDetail;if(y){if(D1===f)J1++,Z1=null;else if(D1!==Z1)y(D1,!0)}if(x)J2(...x)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:F8,stats:()=>({kept:Z.length,shown:F.size,wanted:h,hullIn:a,rising:K1.size,fading:t.size,shadowSpan:F8.treeShadowSpan.value,c:[...t.values()].sort((i,Q1)=>i-Q1)})};return{group:G,update:J2,get version(){return W1},loaded:$2.then(()=>{},()=>{}),coarse(i){if(i===o)return;o=i;for(let Q1 of $1)Q1.geometry.setIndex(i?Q1.userData.coarse:Q1.userData.full)},cut(i){if(i!==w1&&(i||w1))C1(i)},season(i,Q1){if(Q1!==void 0)F8.treeDay.value=Q1},renderShadow(i,Q1,D1){if(!j)return;let L1=D1.layers.mask,c1=Q1.background,Z2=i.autoClear;F8.treeDepth.value=1,D1.layers.set(3),Q1.background=null,i.autoClear=!1,i.render(Q1,D1),F8.treeDepth.value=0,D1.layers.mask=L1,Q1.background=c1,i.autoClear=Z2}}}var a5=()=>a2.tier!=="low",D7="2",u3=new Map;function I7($,J){if(!u3.has($))u3.set($,p2($+"facade-layout.json"+t5(J),{tries:3}).catch((K)=>{throw u3.delete($),K}));return u3.get($)}var t5=($)=>($?$+"&":"?")+"atlas="+D7;async function _0($,J,K,U){let A=["colour"+K,"mask"+K,...$.includes("tsinghua")?[]:["sky"]],[Y,...H]=await Promise.all([I7($,J),...A.map((Q)=>S8(()=>Z8($+"facade-"+Q+".webp"+t5(J),{priority:U}),{tries:3}))]);for(let Q of H)Q.anisotropy=4;return{textures:H,layout:Y}}var e5="orbit-worker.js?v=overview11";async function P0($,J){let K=globalThis.campusWorkers?.pop()||null;if(!K&&typeof Worker==="function")K=new Worker(e5),K.onerror=(Z)=>{Z.preventDefault?.(),K.failed=!0};let U=await J,A=U.geometryRevision?"?v="+encodeURIComponent(U.geometryRevision):"",Y=$+"campus.bin.gz"+A,H=()=>p2(Y,{read:"blob",options:{cache:"reload"},tries:3}),Q=W3($+"campus-first.bin.gz"),G=p2(Q||Y,{read:"blob",fetcher:B8}).then((Z)=>({blob:Z}),(Z)=>({error:Z}));return{catalog:U,geometry:G,appearance:()=>_0($,A,"-preview").then((Z)=>({atlas:Z,full:!1}),()=>_0($,A,"").then((Z)=>({atlas:Z,full:!0}))).catch((Z)=>{return console.warn("Building appearance",$,Z),null}),revision:A,reload:H,full:Q?()=>p2(Y,{read:"blob",tries:3}):null,worker:K}}function _7($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function A0($,J,K,U,A,Y,H,Q,G=()=>""){let{catalog:D,revision:L}=J,Z=D.models,V=z5($,D,H,Y,K),W=new Uint8Array(Z.length),I=new O1.DataTexture(W,Z.length,1,O1.RedFormat,O1.UnsignedByteType);I.needsUpdate=!0;let R=new O1.TextureLoader,k=()=>a2.tier==="low"?1:4,g=R.load("art/3d/materials-preview.webp",K);g.anisotropy=k();let _=new O1.DataTexture(Uint8Array.from(Z.flatMap((E)=>[$0[E.id]||0,Math.round(255*_7(G(E.id)))])),Z.length,1,O1.RGFormat);_.needsUpdate=!0;let P=(E)=>Z.flatMap((b)=>b[E]?[...b[E].map((c)=>Math.min(255,Math.round(c*128))),255]:[0,0,0,0]),S=Z.flatMap((E)=>E.roofSw!==void 0?[E.roofSw,0,0,255]:[0,0,0,0]),j=new O1.DataTexture(Uint8Array.from([...P("tone"),...P("roofTone"),...S]),Z.length,3,O1.RGBAFormat);j.needsUpdate=!0;let x=!1,C=!1,$1=Z.some((E)=>$0[E.id]),f={...Y,...D5,...x5(Z,H),finishes:{value:_},tones:{value:j},masonry:{value:g},masonryReady:{value:0},palette:{value:g},paletteNormal:{value:g},paletteDetail:{value:0},visibility:{value:I},count:{value:Z.length},clipLo:{value:Array.from({length:8},()=>new O1.Vector3)},clipHi:{value:Array.from({length:8},()=>new O1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},Z1=new Float32Array(Z.length*8),J1=new Set(r8.flatMap((E)=>E.replaces||[]));for(let[E,b]of Z.entries())Z1.set(b.bounds.slice(0,3),E*8),Z1[E*8+3]=J1.has(b.id)?1:0,Z1.set(b.bounds.slice(3).map((c,n)=>Math.max(0.01,c-b.bounds[n])),E*8+4);let y=new O1.DataTexture(Z1,2,Z.length,O1.RGBAFormat,O1.FloatType);y.needsUpdate=!0,Object.assign(f,{boxTexture:{value:y},facadeCrisp:{value:a5()},faceColour:{value:g},faceMask:{value:g},faceSky:{value:g},faceColourPrev:{value:g},faceMaskPrev:{value:g},faceSwap:{value:1},faceSkyWeight:{value:new O1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:g},faceGutter:{value:2},faceAtlas:{value:new O1.Vector2(1,1)}});let o=new Map;X8(()=>{f.facadeCrisp.value=a5(),o.clear(),g.anisotropy=k(),g.needsUpdate=!0,K()});function B1(E,b,c){if(Date.now()<(o.get(E)||0))return;o.set(E,1/0),Z8(b,{priority:"low",flipY:!0}).then((n)=>{if(O){n.dispose();return}n.anisotropy=k(),c(n),K()},()=>o.set(E,Date.now()+30000))}let F=!1,V1=0;function W1(E){if(E.value>0)return;let b=performance.now();E.value=0.001;let c=(n)=>{if(O)return;let k1=Math.min(1,Math.max(0,(n-b)/450));if(E.value=Math.max(0.001,1-(1-k1)*(1-k1)*(1-k1)),K(),k1<1)requestAnimationFrame(c)};requestAnimationFrame(c)}function h({textures:[E,b,c],layout:n}){if(f.faceReady.value){if(f.faceColourPrev.value!==g)f.faceColourPrev.value.dispose(),f.faceMaskPrev.value.dispose();if(f.faceColourPrev.value=f.faceColour.value,f.faceMaskPrev.value=f.faceMask.value,f.faceSky.value!==g)f.faceSky.value.dispose();let k1=performance.now(),j1=[f.faceColour.value,f.faceMask.value];f.faceSwap.value=0;let p1=(O2)=>{if(O)return;let t1=Math.min(1,Math.max(0,(O2-k1)/450));if(f.faceSwap.value=1-(1-t1)*(1-t1)*(1-t1),K(),t1<1)return requestAnimationFrame(p1);if(f.faceColourPrev.value===j1[0]){for(let W2 of j1)W2.dispose();f.faceColourPrev.value=f.faceMaskPrev.value=g}};requestAnimationFrame(p1)}if(f.faceRects.value===g){let k1=new Map(n.ids.map((O2,t1)=>[O2,t1])),j1=new Float32Array(Z.length*20);for(let[O2,t1]of Z.entries()){let W2=k1.get(t1.id);if(W2!==void 0)j1.set(n.rects.slice(W2*20,W2*20+20),O2*20)}let p1=new O1.DataTexture(j1,5,Z.length,O1.RGBAFormat,O1.FloatType);p1.needsUpdate=!0,f.faceRects.value=p1,f.faceAtlas.value.set(...n.size),f.faceGutter.value=n.gutter}f.faceColour.value=E,f.faceMask.value=b,f.faceSky.value=c||g,W1(f.faceReady)}function a(E,b=!1){let c=E?H.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(b)c.SOLID=1;return new O1.ShaderMaterial({side:O1.DoubleSide,uniforms:f,defines:c,vertexShader:`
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
        ${r2}
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;varying float roofSw,landmarked;
        uniform float facadeCrisp;
        #else
        varying vec4 vRoof;
        #endif
        ${I5}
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
        }`})}let t=a(!0),U1=a(!1),S1=a(!0,!0),R1=a(!1,!0);H0(U1),H0(R1);let v1=!1,B2=!1,$2=null;function a1(){if(B2||O)return;B2=!0;let E=new O1.BufferGeometry;E.setAttribute("position",new O1.Float32BufferAttribute(new Float32Array(9),3)),E.setAttribute("tint",new O1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),E.setAttribute("owner",new O1.Float32BufferAttribute(new Float32Array(3),1)),E.setAttribute("roofNormal",new O1.Int8BufferAttribute(new Int8Array(12),4,!0));let b=new O1.Group;b.add(new O1.Mesh(E,R1),new O1.Mesh(E,S1));for(let c of b.children)c.frustumCulled=!1;d8(b,()=>{if(E.dispose(),O)return;v1=!0,P1(),K()})}let w1=()=>new Set(l.map((E)=>E.owner));function P1(){if(!v1)return;let E=w1(),b=new Set;for(let j1 of X2.keys())b.add(j1);let c=(j1,p1)=>{let O2=!b.has(j1)&&W[j1]===255,t1=O2&&!E.has(j1)?R1:O2?z1(j1,p1):U1;if(!Array.isArray(t1)&&p1.geometry.groups.length)p1.geometry.clearGroups(),p1.geometry.userData.splitKey=null;if(p1.material!==t1){p1.material=t1;let W2=Array.isArray(t1)?U1:t1;for(let j2 of p1.children)if(j2.material===U1||j2.material===R1)j2.material=W2}};for(let[j1,p1]of m1)c(j1,p1);let n=e1?.requested();if(n!=null&&e1.showing(n))for(let j1 of e1.meshes())c(n,j1);let k1=(j1)=>b.has(j1)||E.has(j1);if($2)for(let[j1,p1]of h1.entries())C1(p1,$2[j1],k1);if(m)C1(m,null,k1,b.size+E.size)}let v=[S1,t];function C1(E,b,c,n){let k1=E.geometry,j1=S1,p1=null,O2=b?b.some(c):n>0;if(O2&&!H1.size)j1=t;else if(O2){j1=v,p1=[];let t1=(W2,j2)=>{let E2=H1.get(W2);if(!E2||!E2[1])return;let Y2=p1.at(-1);if(Y2&&Y2[2]===j2&&Y2[0]+Y2[1]===E2[0])Y2[1]+=E2[1];else p1.push([E2[0],E2[1],j2])};if(b)for(let W2 of b)t1(W2,c(W2)?1:0);else for(let W2 of H1.keys())t1(W2,c(W2)?1:0)}if(!p1&&!k1.groups.length){E.material=j1;return}if(k1.clearGroups(),p1)for(let[t1,W2,j2]of p1)k1.addGroup(t1,W2,j2);E.material=j1}function z1(E,b){let c=l.slice(0,8).filter((p1)=>p1.owner===E).map((p1)=>p1.box),n=c.map((p1)=>p1.join(",")).join(";"),k1=b.geometry,j1=b.userData.split;if(j1?.key!==n){let p1=k1.getAttribute("position").array,O2=k1.index?.array,t1=O2?O2.length:k1.getAttribute("position").count,j2=[],E2=-1,Y2=0,P8=(w2)=>{if(E2>=0&&E2<2&&w2>Y2)j2.push([Y2,w2-Y2,E2])};for(let w2=0;w2<t1/3;w2++){let l2=O2?O2[w2*3]*3:w2*9,Y8=O2?O2[w2*3+1]*3:w2*9+3,Y3=O2?O2[w2*3+2]*3:w2*9+6,Q3=!0,B3=!1;for(let b2 of c){let v8=!1,k8=!0;for(let L2=0;L2<3;L2++){let b8=p1[l2+L2],n8=p1[Y8+L2],$3=p1[Y3+L2];if(b8<b2[L2]-0.01&&n8<b2[L2]-0.01&&$3<b2[L2]-0.01||b8>b2[L2+3]+0.01&&n8>b2[L2+3]+0.01&&$3>b2[L2+3]+0.01)v8=!0;if(!(Math.min(b8,n8,$3)>b2[L2]+0.01&&Math.max(b8,n8,$3)<b2[L2+3]-0.01))k8=!1}if(k8){B3=!0;break}if(!v8)Q3=!1}let i1=B3?E2===1?1:2:Q3?0:1;if(i1!==E2)P8(w2*3),E2=i1,Y2=w2*3}P8(t1);let A8=[];for(let w2 of j2){let l2=w2[2]===0&&w2[1]<3000?[w2[0],w2[1],1]:w2,Y8=A8.at(-1);if(Y8&&Y8[2]===l2[2]&&l2[0]-Y8[0]-Y8[1]<=(l2[2]===1?3000:0))Y8[1]=l2[0]+l2[1]-Y8[0];else A8.push([...l2])}j1=b.userData.split={key:n,groups:A8,materials:j1?.materials||[R1,U1]}}if(k1.userData.splitKey!==n||!k1.groups.length){k1.clearGroups();for(let[p1,O2,t1]of j1.groups)k1.addGroup(p1,O2,t1);k1.userData.splitKey=n}return j1.materials}let l1=new O1.BufferGeometry;l1.setAttribute("position",new O1.Float32BufferAttribute(new Float32Array(9),3)),l1.setAttribute("tint",new O1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),l1.setAttribute("owner",new O1.Float32BufferAttribute(new Float32Array(3),1));let u1=new O1.Mesh(l1,t);u1.frustumCulled=!1,$.add(u1);let J2,K1=null,b1=0,h1=[],m1=new Map,A2=new Map,i=new O1.Vector3,Q1=new O1.Matrix4,D1=new O1.Frustum,L1=new O1.Frustum,c1=new O1.Frustum,Z2=new O1.Matrix4,o1=new O1.Vector3,B=new O1.Vector2,M=Z.map((E)=>new O1.Box3(new O1.Vector3(...E.bounds.slice(0,3)),new O1.Vector3(...E.bounds.slice(3)))),u=M.map((E)=>E.getSize(new O1.Vector3).length()),G1=new Map,N1=3,s=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),I1=new Set,N=[],q=[],T=new Set,O=!1,z=!1,e=new Float64Array(Z.length),M1=new Set,l=[],r=new Set;for(let E=0;E<Z.length;E++){let b=Z[E],c=Math.floor(b.origin[0]/180)+","+Math.floor(b.origin[2]/180);if(!A2.has(c))A2.set(c,[]);A2.get(c).push({index:E,origin:b.origin,count:b.count,offset:b.offset,retint:b.retint,bounds:b.bounds})}function p(E,b){let c=new O1.BufferGeometry;if(c.setAttribute("position",new O1.BufferAttribute(E.position,3)),c.setAttribute("tint",new O1.BufferAttribute(E.tint,4,!0)),c.setAttribute("owner",new O1.BufferAttribute(E.owner,1)),E.roof)c.setAttribute("roofNormal",new O1.BufferAttribute(E.roof,4,!0));if(E.index)c.setIndex(new O1.BufferAttribute(E.index,1));if(E.box&&E.box[0]<=E.box[3]){let k1=E.box;c.boundingBox=new O1.Box3(new O1.Vector3(k1[0],k1[1],k1[2]),new O1.Vector3(k1[3],k1[4],k1[5])),c.boundingSphere=c.boundingBox.getBoundingSphere(new O1.Sphere)}else y5(c,E.position);let n=new O1.Mesh(c,b);if(n.renderOrder=l8,b===t)n.layers.enable(2),$.add(n);else d8(n,()=>{if(!n.userData.gone)$.add(n),K()});return n}let m=null,E1=!1;function q1(E,b,c){let n=new O1.BufferGeometry;n.setAttribute("position",new O1.BufferAttribute(E.position,3)),n.setAttribute("tint",new O1.BufferAttribute(E.tint,4,!0)),n.setAttribute("owner",new O1.BufferAttribute(E.owner,1));let k1=E.position;for(let[p1,[O2,t1]]of b.entries()){let W2=new O1.BufferGeometry;for(let Y2 of["position","tint","owner"])W2.setAttribute(Y2,n.getAttribute(Y2));W2.setDrawRange(O2,t1);let j2=W2.boundingBox=new O1.Box3;if(c&&t1)j2.min.fromArray(c,p1*6),j2.max.fromArray(c,p1*6+3);else for(let Y2=O2;Y2<O2+t1;Y2++)j2.expandByPoint(i.set(k1[Y2*3],k1[Y2*3+1],k1[Y2*3+2]));W2.boundingSphere=j2.getBoundingSphere(new O1.Sphere);let E2=new O1.Mesh(W2,t);E2.renderOrder=l8,E2.layers.enable(2),$.add(E2),h1.push(E2)}let j1=[...A2.values()];if(j1.length===b.length)$2=j1.map((p1)=>p1.map((O2)=>O2.index));if(c){n.boundingBox=new O1.Box3;for(let p1 of h1)n.boundingBox.union(p1.geometry.boundingBox);n.boundingSphere=n.boundingBox.getBoundingSphere(new O1.Sphere)}else n.computeBoundingBox(),n.computeBoundingSphere();m=new O1.Mesh(n,t),m.renderOrder=l8,m.visible=!1,$.add(m);for(let p1 of M1)r1(p1,!0);for(let p1 of new Set(l.map((O2)=>O2.owner)))_2(p1)}let g1=new Map,H1=new Map;function V2(E=(b)=>Z[b].count){H1.clear();let b=0;for(let c of A2.values())for(let n of c){let k1=E(n.index);H1.set(n.index,[b,k1*3]),b+=k1*3}}V2();function x1(E,b){let[c,n]=H1.get(b);E.addUpdateRange(c*3,n*3),E.needsUpdate=!0}function r1(E,b){if(!m)return;let c=m.geometry.getAttribute("position"),n=c.array,[k1,j1]=H1.get(E);if(b&&!g1.has(E)){if(!j1)return;g1.set(E,n.slice(k1*3,(k1+j1)*3));for(let p1=k1+1;p1<k1+j1;p1++)n.copyWithin(p1*3,k1*3,k1*3+3);x1(c,E)}else if(!b&&g1.has(E))n.set(g1.get(E),k1*3),g1.delete(E),x1(c,E)}let H2=new Map;function _2(E){if(!m)return;let b=m.geometry.getAttribute("position"),c=b.array,n=H2.get(E);if(n)n.idx.forEach((t1,W2)=>c.set(n.keep.subarray(W2*3,W2*3+3),t1*3)),H2.delete(E);let k1=l.filter((t1)=>t1.owner===E).map((t1)=>t1.box),j1=[],[p1,O2]=H1.get(E);if(k1.length)for(let t1=p1;t1<p1+O2;t1+=3){let W2=(c[t1*3]+c[t1*3+3]+c[t1*3+6])/3,j2=(c[t1*3+1]+c[t1*3+4]+c[t1*3+7])/3,E2=(c[t1*3+2]+c[t1*3+5]+c[t1*3+8])/3;if(k1.some((Y2)=>W2>Y2[0]&&W2<Y2[3]&&j2>Y2[1]&&j2<Y2[4]&&E2>Y2[2]&&E2<Y2[5]))j1.push(t1,t1+1,t1+2)}if(j1.length){let t1=new Float32Array(j1.length*3);j1.forEach((W2,j2)=>t1.set(c.subarray(W2*3,W2*3+3),j2*3));for(let W2=0;W2<j1.length;W2+=3){let j2=j1[W2]*3;for(let E2 of[j1[W2+1],j1[W2+2]])c.set(c.subarray(j2,j2+3),E2*3)}H2.set(E,{idx:j1,keep:t1})}x1(b,E)}let n1=new Set,U2=0,Q2=null,X2=new Map,P2=[];function v2(E,b){return E.elapsed=(E.elapsed||0)+(E.last===void 0?0:Math.min(50,Math.max(0,b-E.last))),E.last=b,E.elapsed}function N8(E){U2=0,P2.length=0,$.updateMatrixWorld();for(let[b,c]of X2){P2.push(M[b].clone().applyMatrix4($.matrixWorld));let n=Math.min(1,v2(c,E)/(c.duration||200));if(W[b]=Math.round(c.from+(c.to-c.from)*n),n===1){if(X2.delete(b),!c.to&&m1.has(b))m1.get(b).visible=!1;c.done?.()}}if(I.needsUpdate=!0,P1(),K.damage)K.damage(P2);else K();if(X2.size)U2=requestAnimationFrame(N8)}function z2(E,b,c=0){if(M1.has(E))return;let n=b?255:0;if(X2.get(E)?.to===n||!X2.has(E)&&W[E]===n)return;if(c&&!n){if(X2.delete(E),W[E]=0,I.needsUpdate=!0,P1(),c>1)K();return}if(X2.set(E,{from:W[E],to:n,start:performance.now(),duration:200}),P1(),!U2)U2=requestAnimationFrame(N8)}function F2(){P1();for(let E of n1){let b=m1.get(E);if(b)b.visible=!e1.showing(E);let c=b||e1.showing(E)?255:0;z2(E,c!==0)}K()}let e1=k5(Z,L,(E)=>p(E,U1),(E)=>{E.userData.gone=!0,$.remove(E),E.geometry.dispose()},F2);function K8(E){let b=m1.get(E);if(!b)return;b.userData.gone=!0,$.remove(b),b.geometry.dispose();for(let c of b.children)c.geometry.dispose();m1.delete(E),W[E]=0,I.needsUpdate=!0}function i2(){if(!Q()||!z||O)return;while(I1.size<N1){let E=(n)=>!m1.has(n)&&!T.has(n)&&!I1.has(n),b=N.find(E)??q.find(E);if(b===void 0)return;I1.add(b);let c=Z[b];J2.postMessage({key:b,url:H+"models/"+c.file+".bin.gz"+L,roofs:!0,glazing:!0,groups:[[{index:b,origin:c.origin,offset:0,count:c.detail,retint:c.retint}]]})}}function j8(E){if(O||z)return;if(++b1>=3){console.error(H+"campus.bin.gz",E),A();return}J.full=null,console.warn("Retrying overview",H,E),setTimeout(()=>{if(O)return;J.reload().then((b)=>{K1={...K1,compressed:b},J2.postMessage(K1)},(b)=>{console.error(H+"campus.bin.gz",b),A()})},h3(b1))}function L8(){if(J.worker?.failed)J.worker.terminate();J2=J.worker&&!J.worker.failed?J.worker:new Worker(e5),J.worker=null,J2.onmessage=t2,J2.onerror=(E)=>{if(E.preventDefault?.(),J2.terminate(),O)return;if(++G8>=3){console.error("Geometry worker",H,E.message),A();return}setTimeout(()=>{if(O)return;if(L8(),I1.clear(),!z&&K1)J2.postMessage(K1);else i2();if(C8&&!z8)J3.then(_1)},h3(G8))}}let G8=0;function t2({data:E}){if(O)return;if(E.error){if(E.key==="base"){j8(E.error);return}if(E.key==="full"){I2(E.error);return}let b=E.key,c=(G1.get(b)||0)+1;if(G1.set(b,c),T.add(b),I1.delete(b),c<3)setTimeout(()=>{T.delete(b),i2()},c*1200);i2();return}if(E.batch){if(E.key==="base")$.remove(u1),l1.dispose();if(E.key==="full"){D2(E);return}if(E.key==="base"&&E.counts)V2((b)=>E.counts[b]);if(E.key==="base"&&E.ranges)q1(E.batch,E.ranges,E.boxes);else if(E.key==="base"){let b=p(E.batch,t);h1.push(b)}else if(N.includes(E.key)||q.includes(E.key)){let b=N.includes(E.key),c=p(E.batch,U1);if(m1.set(E.key,c),c.visible=b&&!e1.showing(E.key),b)z2(E.key,!0);let n=f5(Z[E.key],E.key,H);if(n){let k1=new O1.Mesh(n,U1);k1.renderOrder=l8,c.add(k1)}P1()}K()}if(E.done){if(E.key==="full")return;if(E.key==="base"){if(!z)z=!0,U(),a1();if(J.full&&!C8)C8=!0,J3.then(_1)}else I1.delete(E.key);i2()}}let C8=!1,z8=!1,Y1=0;function _1(){if(O)return;J.full().then((E)=>{if(!O)J2.postMessage({key:"full",compressed:E,groups:[...A2.values()],merged:!0})},I2)}function I2(E){if(O)return;if(++Y1<3)setTimeout(_1,h3(Y1));else console.warn("Full overview",H,E?.message||E)}function D2({batch:E,ranges:b,boxes:c}){if(O||!E||z8)return;z8=!0;for(let n of h1)$.remove(n),n.geometry.dispose();if(h1.length=0,m)$.remove(m),m.geometry.dispose(),m=null;g1.clear(),H2.clear(),V2(),q1(E,b,c),m.visible=E1;for(let n of h1)n.visible=!E1;P1(),K()}L8(),J.geometry.then(({blob:E,error:b})=>{if(b){console.error("Overview geometry",H,b),A();return}K1={key:"base",compressed:E,groups:[...A2.values()],merged:!0},J2.postMessage(K1)});let G2=M.reduce((E,b)=>E.union(b),new O1.Box3),q2=null;function T2(){return q2??=J.appearance().then((E)=>{if(!E||O)return;if(F){for(let b of E.atlas.textures)b.dispose();return}h(E.atlas),F=E.full,K()}),q2}J.geometry=null;let y2=!1;function o2(){if(y2||!Q2||O)return;y2=!0,queueMicrotask(()=>{if(y2=!1,!O)D8.update(...Q2)})}let D8={inView(E){return E.updateMatrixWorld(),D1.setFromProjectionMatrix(Q1.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse)),D1.intersectsBox(G2)},requestAppearance:T2,surfaces(){return m?{position:m.geometry.getAttribute("position").array,owner:m.geometry.getAttribute("owner").array,models:Z}:null},setWide(E){if(E1=E,!m||m.visible===E)return;m.visible=E;for(let b of h1)b.visible=!E},shadowPass(E){if(!m)return;if(E1){if(E)m.layers.enable(2);else m.layers.disable(2);return}m.visible=E;for(let b of h1)b.visible=!E;if(E)m.layers.enable(2);else m.layers.disable(2)},update(E,b,c,n){if(Q2=[E,b,c,n],Q1.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),D1.setFromProjectionMatrix(Q1),!q2&&D1.intersectsBox(G2))R3.then(T2);let k1=c/Math.max(1,b.clientHeight);if(z&&k1<1.5)V(D1);if(i.copy(o1).project(E),o1.copy(E.position),Math.hypot(i.x,i.y)<2)B.set(-i.x,-i.y);else B.set(0,0);if(B.lengthSq()>0.000001)B.normalize();Z2.makeScale(0.5555555555555556,0.5555555555555556,1),Z2.elements[12]=-B.x*0.35,Z2.elements[13]=-B.y*0.35,L1.setFromProjectionMatrix(Z2.multiply(Q1));let j1=[],p1=[];for(let i1=0;i1<Z.length;i1++){let b2=Z[i1];if(M1.has(i1)||r.has(i1)||!L1.intersectsBox(M[i1]))continue;let v8=u[i1]*b.clientHeight/c,k8=n1.has(i1),L2=b2.id===n;if(v8<(k8?58:62)&&!L2)continue;i.fromArray(b2.origin).project(E);let b8=Math.hypot(i.x,i.y);if(!D1.intersectsBox(M[i1])){p1.push([v8/(1+0.8*b8)*(1+0.6*Math.max(0,(i.x*B.x+i.y*B.y)/Math.max(b8,0.001))),i1]);continue}j1.push([L2?1/0:v8,i1,k8])}j1.sort((i1,b2)=>b2[0]-i1[0]),p1.sort((i1,b2)=>b2[0]-i1[0]);let{triangleBudget:O2,nearModels:t1,textureSize:W2}=x2(),j2=W2>=1024;N=[];let E2=0;if(s)j1.length=p1.length=0;for(let[,i1]of j1){if(N.length&&(E2+Z[i1].detail>O2||N.length>=t1))continue;N.push(i1),E2+=Z[i1].detail}q=[];let Y2=0;for(let[,i1]of p1){if(q.length>=t1/2||Y2+Z[i1].detail>O2*0.5)break;q.push(i1),Y2+=Z[i1].detail}let P8=new Set(N);if(n1=P8,j2&&z&&!F&&Date.now()>=V1)V1=1/0,M3.then(()=>_0(H,L,"","low")).then((i1)=>{if(O)return;h(i1),F=!0,K()}).catch(()=>{V1=Date.now()+30000});if(z&&!C)C=!0,M3.then(()=>{if(O)return;let i1=G5();if(i1.albedo!=="materials-preview")B1(i1.albedo,"art/3d/"+i1.albedo+".webp",(b2)=>{f.palette.value=b2});if(i1.normal)B1(i1.normal,"art/3d/"+i1.normal+".webp",(b2)=>{f.paletteNormal.value=b2,W1(f.paletteDetail)})});if(z&&$1&&!f.masonryReady.value&&!x)x=!0,M3.then(()=>w3("campus-masonry")).then((i1)=>{if(O)return;f.masonry.value=i1,W1(f.masonryReady),K()}).catch(()=>{}).finally(()=>{x=!1});let A8=null,w2=1/0;if(k1<0.125)for(let i1 of N){if(!Z[i1].parts)continue;i.fromArray(Z[i1].origin).project(E);let b2=Z[i1].id===n?0:Math.hypot(i.x,i.y)*(e1.showing(i1)?0.8:1);if(b2<0.9&&b2<w2)w2=b2,A8=i1}e1.update(A8);let l2=performance.now(),Y8=new Set(q);for(let i1 of N)e[i1]=l2;let Y3=[...m1.keys()].filter((i1)=>!P8.has(i1)&&!X2.has(i1)).sort((i1,b2)=>Y8.has(b2)-Y8.has(i1)||e[b2]-e[i1]),Q3=0,B3=O2*(a2.tier==="low"?0.6:1);for(let i1 of Y3)if((Q3+=Z[i1].detail)>B3)K8(i1);Z2.makeScale(0.7407407407407407,0.7407407407407407,1),c1.setFromProjectionMatrix(Z2.multiply(Q1));for(let[i1,b2]of m1){let v8=P8.has(i1)||D1.intersectsBox(M[i1])?0:c1.intersectsBox(M[i1])?2:1;z2(i1,P8.has(i1),v8),b2.visible=(P8.has(i1)||W[i1]>0)&&!e1.showing(i1)}i2()},inspect(E){let b=Z.findIndex((c)=>c.id===E);return{index:b,replaced:M1.has(b),mask:W[b],near:m1.has(b),nearVisible:m1.get(b)?.visible,parts:e1.showing(b),partMeshes:e1.meshes().length,desired:N.includes(b),ahead:q.includes(b),pending:[...I1]}},debugLevel(E){for(let[b,c]of m1)W[b]=E===null?n1.has(b)?255:0:E,c.visible=W[b]>0&&!e1.showing(b);X2.clear(),I.needsUpdate=!0,P1(),K()},streaming(){let E=(b)=>[...b].map((c)=>Z[c].id);return{atlas:F?"full":f.faceReady.value>0?"preview":"none",desired:E(N),ahead:E(q),near:E(m1.keys()),pending:E(I1),failed:E(T),triangles:N.reduce((b,c)=>b+Z[c].detail,0),inView:Z.map((b,c)=>[b.id,L1.intersectsBox(M[c]),D1.intersectsBox(M[c]),Math.round(u[c]*Q2[1].clientHeight/Q2[2]),b.detail,W[c],M1.has(c),b.file,b.bounds.map((n)=>Math.round(n))]).filter((b)=>b[2]).map((b)=>b.join("|"))}},level(E){let b=Z.findIndex((c)=>c.id===E);if(b<0||M1.has(b)||X2.has(b)||e1.showing(b)||e1.requested()===b)return null;return W[b]===255&&m1.get(b)?.visible?"near":W[b]===0?"far":null},yieldTo(E){let b=Z.findIndex((c)=>c.id===E);if(b<0||r.has(b))return;r.add(b),o2()},replace(E,b,c=0){let n=Z.findIndex((j1)=>j1.id===E);if(n<0)return!1;r.delete(n);let k1=b&&c?D8.level(E):null;if(k1){if(M1.add(n),N=N.filter((j1)=>j1!==n),n1.delete(n),k1==="far")K8(n);if(k1==="near")r1(n,!0),X2.set(n,{from:255,to:0,start:performance.now(),duration:c,done:()=>{if(M1.has(n))K8(n),W[n]=255,I.needsUpdate=!0,P1()}});else X2.set(n,{from:0,to:255,start:performance.now(),duration:c,done:()=>{if(M1.has(n))r1(n,!0),P1()}});if(P1(),!U2)U2=requestAnimationFrame(N8);return K(),o2(),!0}if(b){if(M1.add(n),X2.delete(n),N=N.filter((j1)=>j1!==n),n1.delete(n),K8(n),W[n]=255,e1.showing(n)||e1.requested()===n)e1.update(null);r1(n,!0)}else M1.delete(n),X2.delete(n),W[n]=0,r1(n,!1);return I.needsUpdate=!0,P1(),K(),o2(),!0},clip(E,b,c){let n=Z.findIndex((k1)=>k1.id===E);if(n<0)return!1;if(l=l.filter((k1)=>k1.owner!==n||!b.includes(k1.box)),c)for(let k1 of b)l.push({owner:n,box:k1});if(l.length>8)console.warn("Too many clip boxes",l.length);return l.slice(0,8).forEach((k1,j1)=>{f.clipLo.value[j1].fromArray(k1.box,0),f.clipHi.value[j1].fromArray(k1.box,3),f.clipOwner.value[j1]=k1.owner}),f.clipCount.value=Math.min(8,l.length),_2(n),P1(),K(),!0},pick(E){let b=E.intersectObjects([...m1.values()].filter((c)=>c.visible).concat(e1.meshes(),h1),!1);for(let c of b){let n=c.object.geometry.getAttribute("owner").getX(c.face.a);if((c.object===m||h1.includes(c.object))&&W[n])continue;return{id:Z[n].id,distance:c.distance}}}};return D8}function $6($,J,K,U,A){let Y=Math.ceil(2*U/1.5),H=J-U,Q=K-U,G=new Float32Array(Y*Y).fill(-1e4),D=new Float32Array(Y*Y).fill(-1e4),L=new Float32Array(Y*Y).fill(1e4),Z=(W,I)=>[Math.floor((W-H)/1.5),Math.floor((I-Q)/1.5)],V=(W,I,R,k,g,_)=>{let[P,S]=Z(W,I),[j,x]=Z(R,k);for(let C=Math.max(0,S);C<=Math.min(Y-1,x);C++)for(let $1=Math.max(0,P);$1<=Math.min(Y-1,j);$1++){if(_&&!_(H+($1+0.5)*1.5,Q+(C+0.5)*1.5))continue;let f=C*Y+$1;if(g>G[f])G[f]=g}};for(let{position:W,owner:I,models:R}of $.meshes){let k=new Uint8Array(R.length);R.forEach((g,_)=>{if(A.has(g.id))k[_]=1});for(let g=0;g+8<W.length;g+=9){let _=W[g],P=W[g+2],S=W[g+3],j=W[g+5],x=W[g+6],C=W[g+8],$1=Math.min(_,S,x),f=Math.max(_,S,x),Z1=Math.min(P,j,C),J1=Math.max(P,j,C);if(f<H||$1>H+Y*1.5||J1<Q||Z1>Q+Y*1.5)continue;if(k[I[g/3]])continue;let y=(S-_)*(C-P)-(x-_)*(j-P);if(Math.abs(y)<0.0001)continue;let o=Math.max(W[g+1],W[g+4],W[g+7]);if(f-$1<1.5&&J1-Z1<1.5){V($1,Z1,f,J1,o);continue}let B1=Math.sign(y);V($1,Z1,f,J1,o,(F,V1)=>B1*((S-_)*(V1-P)-(F-_)*(j-P))>=-0.6&&B1*((x-S)*(V1-j)-(F-S)*(C-j))>=-0.6&&B1*((_-x)*(V1-C)-(F-x)*(P-C))>=-0.6)}}for(let{id:W,bounds:I}of $.boxes||[]){if(A.has(W))continue;let R=(I[3]-I[0])*0.08,k=(I[5]-I[2])*0.08;V(I[0]+R,I[2]+k,I[3]-R,I[5]-k,I[4])}for(let[W,I,R,k,g]of $.trees||[]){if(Math.abs(W-J)>U+g||Math.abs(I-K)>U+g)continue;let[_,P]=Z(W-g,I-g),[S,j]=Z(W+g,I+g);for(let x=Math.max(0,P);x<=Math.min(Y-1,j);x++)for(let C=Math.max(0,_);C<=Math.min(Y-1,S);C++){let $1=H+(C+0.5)*1.5-W,f=Q+(x+0.5)*1.5-I;if($1*$1+f*f>g*g)continue;let Z1=x*Y+C;D[Z1]=Math.max(D[Z1],R),L[Z1]=Math.min(L[Z1],k)}}return{n:Y,x0:H,z0:Q,solid:G,crown:D,crownLow:L}}function A3($,J,K,U,A=!0,Y=null){let H=Math.PI/180,Q=Math.cos(U*H),G=[Math.sin(K*H)*Q,Math.sin(U*H),Math.cos(K*H)*Q],[D,L,Z,V,W,I]=J,R=Math.max(1,W-L),k=[],g=(y,o,B1,F,V1,W1)=>{let h=y*G[0]+o*G[2];if(h<0.12)return;for(let a=0;a<5;a++)for(let[t,U1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let S1=(a+0.5)/5,R1=Math.min(1.5,R*0.3);k.push([B1+(V1-B1)*S1+y*0.6,L+R1+(R-R1)*t*0.9,F+(W1-F)*S1+o*0.6,h*U1])}};g(0,1,D,I,V,I),g(0,-1,D,Z,V,Z),g(1,0,V,Z,V,I),g(-1,0,D,Z,D,I);for(let y=0;y<3;y++)for(let o=0;o<3;o++)k.push([D+(V-D)*(y+0.5)/3,W+0.3,Z+(I-Z)*(o+0.5)/3,0.35]);if(Y)for(let y of[-3,0,3])for(let o of[1.2,3.5,Math.min(R,8)]){let B1=Y[0]+G[2]*y+G[0]*0.8,F=Y[1]-G[0]*y+G[2]*0.8;k.push([B1,L+o,F,3])}let{n:_,x0:P,z0:S,solid:j,crown:x,crownLow:C}=$,$1=-1e4;for(let y=0;y<j.length;y++){if(j[y]>$1)$1=j[y];if(x[y]>$1)$1=x[y]}let f=1.0499999999999998/Math.max(0.2,Math.hypot(G[0],G[2])),Z1=0,J1=0;for(let[y,o,B1,F]of k){let V1=0;for(let W1=f;;W1+=f){let h=y+G[0]*W1,a=o+G[1]*W1,t=B1+G[2]*W1;if(a>$1)break;let U1=Math.floor((h-P)/1.5),S1=Math.floor((t-S)/1.5);if(U1<0||S1<0||U1>=_||S1>=_)break;let R1=S1*_+U1;if(a<j[R1]+2){V1=1;break}if(A&&a<x[R1]&&a>C[R1]){if(V1+=0.3,V1>=1){V1=1;break}}}Z1+=V1*F,J1+=F}return J1?Z1/J1:0}var p3=35,m3=20,O0=14,E0=24;function J6($,J,K,U,{turn:A=!0,maxPitch:Y=p3,turnLimit:H=45,trees:Q=!0,entrance:G=null}={}){let D=A?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((V)=>Math.abs(V)<=H):[0],L=[U];for(let V=Math.ceil((U+1)/5)*5;V<=Y;V+=5)L.push(V);let Z={azimuth:K,pitch:U,hidden:A3($,J,K,U,Q,G),cost:0};if(Z.cost=Z.hidden,Z.hidden<0.08)return Z;for(let V of D)for(let W of L){if(!V&&W===U)continue;let I=A3($,J,K+V,W,Q,G),R=I+0.0045*Math.abs(V)+0.006*(W-U);if(R<Z.cost)Z={azimuth:K+V,pitch:W,hidden:I,cost:R}}return Z}function Z6($,J,K,{entrance:U=null,aspect:A=1,free:Y=1,shift:H=0,low:Q=0.22,extent:G=0,least:D=22,wall:L=0,roof:Z=1,over:V=Z}={}){let W=J*Math.PI/180,I=K*Math.PI/180,R=Math.sin(W),k=Math.cos(W),g=Math.cos(W),_=-Math.sin(W),P=($[0]+$[3])/2,S=($[2]+$[5])/2,j=($[3]-$[0])/2,x=($[5]-$[2])/2,C=P,$1=S;if(U)[C,$1]=U;else if(Math.max(j,x)>10.5){let B2=0.92*Math.min(Math.abs(R)>0.001?j/Math.abs(R):1e9,Math.abs(k)>0.001?x/Math.abs(k):1e9);C=P+R*B2,$1=S+k*B2}let f=0,Z1=0,J1=0;for(let B2 of[$[0],$[3]])for(let $2 of[$[2],$[5]])for(let a1 of[$[1],$[4]]){let w1=B2-C,P1=$2-$1,v=w1*g+P1*_;f=Math.min(f,v),Z1=Math.max(Z1,v),J1=Math.max(J1,-(w1*R+P1*k)*Math.sin(I)+(a1-$[1])*Math.cos(I))}let o=1.08*Math.min(Z1-f,U?90:1e9)/Math.max(A,0.8),B1=J1/((0.47+Q)*Y),F=G||Math.max(D,o,Math.min(B1,1.5*Math.max(o,40)*Math.max(1,0.75/Y))),V1=(L||$[4]-$[1])*Math.cos(I),W1=Math.max(0,J1-V1),h=H-Q*Y,a=(B2)=>Math.max(0,(0.5-h)*B2-V1)/B2,U1=[((B2)=>Math.min(W1/B2,a(B2)))(F),a(F)];if(U1[0]>V){if(F=Math.max(D,Math.min(F,V1/Math.max(0.05,0.5-h-Z))),a(F)>Z)h=Math.min(H+0.08,0.5-Z-V1/F)}let S1=F*A,R1=Math.max(-S1/6,Math.min(S1/6,(f+Z1)/2)),v1=-h*F/Math.max(0.2,Math.sin(I));return{target:[C-R*v1+g*R1,$[1],$1-k*v1+_*R1],extent:F,entrance:[C,$1],width:Z1-f,roof:[...U1,a(F)]}}import*as h2 from"three";var X6={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},O3=48,e8=0.9,c3=1.12,P7=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],K6=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],A7=[0.25,0.2,0.06,0.24,0.28,0.1],F0={...T1,bikeExtras:{value:1},bikeScale:{value:0.05}},O7=`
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
}`,E7=`
${r2}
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
}`;function F7(){let $=[],J=[],K=[],U=[];function A(W,I,R,k,g,_,P){let S=[W,I,R,k];for(let j of[0,1,2,0,2,3])$.push(...S[j]),J.push(...g),U.push(_),K.push(...P?P[j]:[0,0])}A([-e8,0,0],[e8,0,0],[e8,c3,0],[-e8,c3,0],[0,0,1],0,[[-e8,0],[e8,0],[e8,c3],[-e8,c3]]);let Y=0.31,H=1.01;A([Y-0.02,H,-0.28],[Y+0.02,H,-0.28],[Y+0.02,H,0.28],[Y-0.02,H,0.28],[0,1,0],1),A([Y+0.02,H-0.025,-0.28],[Y+0.02,H-0.025,0.28],[Y+0.02,H+0.005,0.28],[Y+0.02,H+0.005,-0.28],[1,0,0],1),A([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let Q=0.47,G=0.79,D=0.8,L=0.99,Z=0.17;A([Q,D,-Z],[G,D,-Z],[G,L,-Z],[Q,L,-Z],[0,0,-1],3),A([G,D,Z],[Q,D,Z],[Q,L,Z],[G,L,Z],[0,0,1],3),A([G,D,-Z],[G,D,Z],[G,L,Z],[G,L,-Z],[1,0,0],3),A([Q,D,Z],[Q,D,-Z],[Q,L,-Z],[Q,L,Z],[-1,0,0],3),A([Q,D,-Z],[Q,D,Z],[G,D,Z],[G,D,-Z],[0,1,0],3);let V=new h2.InstancedBufferGeometry;return V.setAttribute("position",new h2.Float32BufferAttribute($,3)),V.setAttribute("normal",new h2.Float32BufferAttribute(J,3)),V.setAttribute("uv",new h2.Float32BufferAttribute(K,2)),V.setAttribute("part",new h2.Float32BufferAttribute(U,1)),V}function L7($,J){let K=[],U=[],A=[],Y=[0.3,0.72,0.74],H=[0.17,0.55,0.47];for(let[G,D,L,Z,V,W]of $){let I=-Z,R=L,k=J(G,D),P=(J1,y,o)=>[G+L*J1+I*y,k+o,D+Z*J1+R*y],S=(J1)=>2.3+0.55*Math.cos(Math.PI*J1/W),j=(J1,y,o,B1)=>{let F=[y[0]-J1[0],y[1]-J1[1],y[2]-J1[2]],V1=[o[0]-J1[0],o[1]-J1[1],o[2]-J1[2]],W1=[F[1]*V1[2]-F[2]*V1[1],F[2]*V1[0]-F[0]*V1[2],F[0]*V1[1]-F[1]*V1[0]],h=Math.hypot(...W1)||1;if(W1[1]<0)W1.forEach((a,t)=>W1[t]=-W1[t]);for(let a of[J1,y,o])K.push(...a),U.push(...B1),A.push(W1[0]/h,W1[1]/h,W1[2]/h)},x=(J1,y,o,B1,F)=>{j(J1,y,o,F),j(J1,o,B1,F)},C=V/2,$1=6,f=[...Array(7)].map((J1,y)=>-W/2+W*y/6);for(let J1=0;J1<6;J1++){let[y,o]=[f[J1],f[J1+1]];x(P(-C,y,S(y)),P(C,y,S(y)),P(C,o,S(o)),P(-C,o,S(o)),Y)}let Z1=Math.max(2,Math.round(V/3.6));for(let J1=0;J1<=Z1;J1++){let y=-C+0.15+(V-0.3)*J1/Z1;for(let o of[-1,1]){let B1=o*(W/2-0.25);x(P(y-0.045,B1,0),P(y+0.045,B1,0),P(y+0.045,B1,S(B1)),P(y-0.045,B1,S(B1)),H),x(P(y,B1-0.045,0),P(y,B1+0.045,0),P(y,B1+0.045,S(B1)),P(y,B1-0.045,S(B1)),H)}for(let o=0;o<6;o++){let[B1,F]=[f[o],f[o+1]];x(P(y-0.04,B1,S(B1)-0.12),P(y+0.04,B1,S(B1)-0.12),P(y+0.04,F,S(F)-0.12),P(y-0.04,F,S(F)-0.12),H)}}for(let J1 of[-1,1]){let y=J1*(W/2-0.25);x(P(-C,y,S(y)-0.2),P(C,y,S(y)-0.2),P(C,y,S(y)-0.02),P(-C,y,S(y)-0.02),H)}}let Q=new h2.BufferGeometry;return Q.setAttribute("position",new h2.Float32BufferAttribute(K,3)),Q.setAttribute("color",new h2.Float32BufferAttribute(U,3)),Q.setAttribute("normal",new h2.Float32BufferAttribute(A,3)),Q.computeBoundingSphere(),Q}var C7=()=>new h2.ShaderMaterial({uniforms:T1,vertexColors:!0,side:h2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${r2}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function d3($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function Y6($,J,K,U){let A=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",Y=new h2.Group;Y.name="street-life",$.add(Y);let H=null,Q=!1,G=null,D=null,L=null,Z=null,V=!1,W=null,I="",R=()=>A?null:X6[a2.tier];function k(){if(Q||H||!R())return;Q=!0,fetch("art/environment/street-life.json").then((j)=>{if(!j.ok)throw Error("street-life");return j.json()}).then((j)=>{if(H=j,g(),W)S(...W)}).catch((j)=>{Q=!1,console.warn("Street life",j)})}function g(){let j=[],x=[],C=[],$1=[],f=[];for(let[B1,F,V1,W1,h,a,t,U1,S1]of H.rows){let R1=A7[a]??0.25;for(let v1=0;v1<h;v1++){let B2=d3(U1*31.7+v1*7.13+B1*0.01);if(B2>t)continue;let $2=d3(B2*91.3+v1),a1=d3($2*57.1+U1),w1=B1+V1*v1*H.pitch+(a1-0.5)*0.08,P1=F+W1*v1*H.pitch,v=S1+($2-0.5)*0.32+(a1<0.08?Math.PI:0),C1=($2-0.5)*0.24,z1=w1+Math.cos(S1)*C1,l1=P1+Math.sin(S1)*C1;j.push(z1),x.push(l1),C.push(K(z1,l1)),$1.push(v);let u1=d3(U1*3.1+Math.floor(v1/6)*17.7),J2=u1<R1,K1=J2?P7[Math.floor(u1/R1*3)%3]:K6[Math.floor($2*K6.length*0.999)];f.push(Math.round(K1[0]*255),Math.round(K1[1]*255),Math.round(K1[2]*255),J2||$2>0.62?255:0)}}G={px:Float32Array.from(j),pz:Float32Array.from(x),py:Float32Array.from(C),yaw:Float32Array.from($1),colour:Uint8Array.from(f),count:j.length},D=new Map;for(let B1=0;B1<G.count;B1++){let F=Math.floor(G.px[B1]/O3)+","+Math.floor(G.pz[B1]/O3);if(!D.has(F))D.set(F,[]);D.get(F).push(B1)}let Z1=F7(),J1=X6.high.count,y=new h2.InstancedBufferAttribute(new Float32Array(J1*4),4),o=new h2.InstancedBufferAttribute(new Uint8Array(J1*4),4,!0);if(y.setUsage(h2.DynamicDrawUsage),o.setUsage(h2.DynamicDrawUsage),Z1.setAttribute("iPose",y),Z1.setAttribute("iColor",o),Z1.instanceCount=0,L=new h2.Mesh(Z1,new h2.ShaderMaterial({uniforms:F0,vertexShader:O7,fragmentShader:E7,side:h2.DoubleSide})),L.frustumCulled=!1,L.visible=!1,Y.add(L),H.sheds.length)Z=new h2.Mesh(L7(H.sheds,K),C7()),Z.layers.enable(2),Y.add(Z);P()}function _(j){if(!H||V===j)return;V=j;for(let x of H.hide)for(let C of J)if(C.architecture?.replace(x,j))break}function P(){let j=R();if(Z)Z.visible=!!j;if(_(!!j),!j&&L)L.visible=!1;I="",U()}function S(j,x){W=[j.clone(),x];let C=R();if(!C){if(L?.visible)L.visible=!1,U();return}if(!H){k();return}let $1=x/Math.max(320,innerHeight);if(F0.bikeScale.value=$1,x>C.span||$1>0.12){if(L.visible)L.visible=!1,U();return}F0.bikeExtras.value=C.extras&&x<260?1:0;let f=x*1.35+20,Z1=f*0.2,J1=[Math.round(j.x/Z1),Math.round(j.z/Z1),Math.round(Math.log2(x)*4),C.count].join("/");if(J1===I){if(!L.visible)L.visible=!0,U();return}I=J1;let y=[],o=Math.floor((j.x-f)/O3),B1=Math.floor((j.x+f)/O3),F=Math.floor((j.z-f)/O3),V1=Math.floor((j.z+f)/O3);for(let U1=o;U1<=B1;U1++)for(let S1=F;S1<=V1;S1++){let R1=D.get(U1+","+S1);if(!R1)continue;for(let v1 of R1){let B2=Math.hypot(G.px[v1]-j.x,G.pz[v1]-j.z);if(B2<f)y.push(B2,v1)}}let W1=[];for(let U1=0;U1<y.length;U1+=2)W1.push(U1);if(W1.length>C.count)W1=W1.sort((U1,S1)=>y[U1]-y[S1]).slice(0,C.count);let h=L.geometry,a=h.attributes.iPose,t=h.attributes.iColor;W1.forEach((U1,S1)=>{let R1=y[U1+1];a.array.set([G.px[R1],G.py[R1],G.pz[R1],G.yaw[R1]],S1*4),t.array.set(G.colour.subarray(R1*4,R1*4+4),S1*4)}),h.instanceCount=W1.length,a.clearUpdateRanges(),t.clearUpdateRanges(),a.addUpdateRange(0,W1.length*4),t.addUpdateRange(0,W1.length*4),a.needsUpdate=t.needsUpdate=!0,L.visible=W1.length>0,U()}return X8(()=>{if(H)P();else k();if(W)S(...W)}),k(),{group:Y,update:S,stats:()=>({loaded:!!H,bikes:G?.count||0,shown:L?.visible?L.geometry.instanceCount:0,sheds:H?.sheds.length||0})}}async function d9($,J,K,U){let A=()=>$.isConnected,Y=(X)=>$.querySelector("#"+X),H=Y("orbit-status"),Q=Y("view"),G=Y("view")?.querySelector(".sky-wash"),D=Y("orbit-canvas"),L=Y("place"),Z=M2.MathUtils.clamp,V=M2.MathUtils.degToRad,W=M2.MathUtils.radToDeg,I={clientWidth:0,clientHeight:0};function R(){I.clientWidth=Q.clientWidth,I.clientHeight=Q.clientHeight}R();let k=new URLSearchParams(location.search).get("pixel")==="1",g=window.CAMPUS,_=new Map([...window.PKU_BUILDINGS,...g.landscapes,...g.places].map((X)=>[X.id,X])),P=new M2.Raycaster,S=new M2.Vector2,j;function x(X){K?.(!1,X)}let C=(X)=>S8(X,{tries:2,onRetry:(w,d)=>console.warn("Retrying map data",d,w?.message||w)}),$1=p2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:B8}),f=[P0("art/3d/",$1),C(()=>J0()),p2("data/heritage-trees.json",{fetcher:B8}),p2("data/map-names.json",{fetcher:B8}),C(()=>J0("art/tsinghua/")),P0("art/tsinghua/",F3("catalog")),F3("places"),p2("art/environment/scene.json?v=20261203s",{fetcher:B8}),p2("art/environment/water-tiles.json",{fetcher:B8}),C(()=>F5())],Z1=0,[J1,y,o,B1,F,V1,W1,h,a,t]=await Promise.all(f.map((X)=>X.then((w)=>{return U?.(30+Math.round(36*++Z1/f.length),"正在载入地形与道路"),w})));Promise.all([J1.geometry,V1.geometry]).then(r0);let U1=J1.catalog,S1=V1.catalog,R1=(X,w)=>X>=y.info.bounds[0]&&w>=y.info.bounds[1]&&X<=y.info.bounds[2]&&w<=y.info.bounds[3],v1={...y,info:{...y.info,labels:[...y.info.labels,...F.info.labels]},height:(X,w)=>R1(X,w)?y.height(X,w):F.height(X,w),set:(X,w)=>{y.set(X,w),F.set(X,w)}};for(let X of W1)if(!_.has(X.id))_.set(X.id,{...X,campus:"thu"});for(let X of B1){let w=_.get(X.id);_.set(X.id,{...w,...X,name:X.guide?X.name:w?.name||X.name,aliases:[...new Set([...X.aliases||[],X.name,w?.name].filter(Boolean))]})}M6(_),_.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let B2={...W6,...V6(U1)};U1.models=U1.models.filter((X)=>!B2[X.id]);for(let X of Object.keys(B2))_.delete(X);for(let[X,w]of[[U1,y],[S1,F]])for(let d of X.models){let A1=w.info.offsets[d.id]??w.height(d.origin[0],d.origin[2]);d.origin[1]+=A1,d.bounds[1]+=A1,d.bounds[4]+=A1}try{j=await S8(()=>new M2.WebGLRenderer({canvas:D,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(X){throw Object.assign(Error("WebGL initialization failed",{cause:X}),{code:"graphics"})}H6(j.getContext());let $2=k&&new URLSearchParams(location.search).get("bake")==="1";if($2)for(let X of G3)Object.assign(x2(X),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if($2)l3("high","override");j.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let a1=new M2.WebGLRenderTarget(1,1);t0((X)=>{let w=j.getRenderTarget();j.setRenderTarget(a1);try{return j.compileAsync(X,P1,w1)}finally{j.setRenderTarget(w)}});let w1=new M2.Scene;w1.background=new M2.Color(15197654);let P1=new M2.OrthographicCamera(-100,100,100,-100,0.1,1e4),v=new Q0(P1,D);function C1(X){v.mouseButtons.LEFT=X?M2.MOUSE.ROTATE:M2.MOUSE.PAN,v.mouseButtons.RIGHT=M2.MOUSE.ROTATE,Y("pan-mode").setAttribute("aria-pressed",String(!X)),Y("rotate-mode").setAttribute("aria-pressed",String(X));let w=k?"拖动平移":X?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",d=k?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";Q.setAttribute("aria-label",(k?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?d:w+"。滚轮缩放。")),$.querySelector(".hint").textContent=w+"　/　滚轮缩放　/　点击建筑定位"}Y("pan-mode").onclick=()=>C1(!1),Y("rotate-mode").onclick=()=>C1(!0),C1(!1),v.minPolarAngle=V(25),v.maxPolarAngle=V(70),v.screenSpacePanning=!1,v.enableDamping=!1,v.rotateSpeed=0.65,v.zoomSpeed=1.05,v.zoomToCursor=!0;let z1=new Map([...U1.models,...S1.models].map((X)=>[X.id,X]));for(let X of _.values()){let w=X.members?.map((d)=>z1.get(d)).filter(Boolean);if(w?.length)X.bounds=[0,1,2].map((d)=>Math.min(...w.map((A1)=>A1.bounds[d]))).concat([3,4,5].map((d)=>Math.max(...w.map((A1)=>A1.bounds[d]))))}for(let X of U1.models)if(!_.has(X.id))_.set(X.id,{id:X.id,name:"未命名建筑 "+X.id.split("/").pop(),district:"未命名建筑"});let l1=new Intl.Collator("zh-CN",{numeric:!0}),u1=new Set(g.places.map((X)=>X.id)),J2=new Map;for(let X of[..._.values()].sort((w,d)=>l1.compare(w.name,d.name))){let w=u1.has(X.id)?"校园地标":X.district||"建筑";if(!J2.has(w)){let d=document.createElement("optgroup");d.label=w,J2.set(w,d)}J2.get(w).append(new Option(X.name,X.id))}if(J2.has("校园地标"))L.append(J2.get("校园地标"));for(let[X,w]of J2)if(X!=="校园地标")L.append(w);let K1=!1,b1=null,h1=0,m1,A2,i="",Q1=!1,D1,L1,c1,Z2,o1,B,M=Y("place-card"),u=(X,w)=>[39.992-w/111034.48,116.304+X/85403.82];function G1(X){let w=_.get(X),d=z1.get(X);if(d)return[d.origin[0],d.origin[2]];if(w?.bounds)return[(w.bounds[0]+w.bounds[3])/2,(w.bounds[2]+w.bounds[5])/2];if(w?.point)return w.point;let A1=M1.anchor(w);return[A1.x,A1.z]}function N1(X){let w=_.get(X);if(!w){M.hidden=!0;return}let d=w.campus==="thu"||(w.district||"").startsWith("清华")?"清华大学":"北京大学",A1=u1.has(w.id)?"校园地标":w.district||"建筑";Y("place-kicker").textContent=A1.includes("清华")||A1.includes("北大")||A1==="校园地标"?A1+" · "+d:d+" · "+A1,Y("place-name").textContent=w.name;let F1=G6(w.name,w.aliases),f1=w.heightNote?"高度 "+w.heightNote:F1.length?"又称 "+F1.join(" · "):"",d1=Y("place-note");d1.textContent=f1,d1.hidden=!f1;let[u2,c2]=u(...G1(X));M.dataset.coords=u2.toFixed(5)+", "+c2.toFixed(5);let R2=Y("place-copy");R2.lastChild.textContent="复制坐标",R2.title=M.dataset.coords,M.hidden=!1}function s(X){if(X===i&&M.hidden===!X)return;if(i=X,L.value=X,N1(X),X)N(X)}function I1(){try{let X=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(X)?X.filter((w)=>typeof w==="string"):[]}catch{return[]}}function N(X){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([X,...I1().filter((w)=>w!==X)].slice(0,5)))}catch{}}Y("place-close").onclick=()=>{s(""),Q2(),x1(),clearTimeout(A2),A2=setTimeout(U2,100)},Y("place-locate").onclick=()=>{if(i)t2(i)},Y("place-sun").onclick=()=>{let X=Y("env-button");if(X.getAttribute("aria-expanded")!=="true")X.click()},Y("place-copy").onclick=async()=>{let X=Y("place-copy"),w=X.lastChild;try{await navigator.clipboard.writeText(M.dataset.coords),w.textContent="已复制"}catch{w.textContent=M.dataset.coords}clearTimeout(X._reset),X._reset=setTimeout(()=>{w.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(M.hidden?0:M.offsetHeight)+"px")}).observe(M);let q=new M2.Group;w1.add(q);let T=p0(j),O=I0(w1,[...y.info.trees,...F.info.trees,...h.extraTrees||[],...h.streetTrees||[],...h.avenueTrees||[]],x1,v1.height,h.forms,()=>z.invalidate(),a2.tier==="low"?new Set(h.streetTrees||[]):new Set,h.hedges||[]),z=W5(w1,j,O,h,v1.height,x1,()=>{clearTimeout(A2),A2=setTimeout(U2,180)},Y,A),e={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(X)=>Z2?.top(X)},M1=C5(_,z1,u1,v1,t2,Y("pins"),D),l=()=>200/P1.zoom,r=f0(j,a,x1),p=N6({onLost(){if(delete D.dataset.ready,cancelAnimationFrame(h1),h1=0,r.stop(),a2.source!=="override"){let X=G3.indexOf(a2.tier);if(X>0)l3(G3[X-1],"recovery")}x("context")},onRestored(){delete D.dataset.ready,T.invalidate(),z.invalidate(),x1()},onGiveUp:()=>x("graphics")});if($2)window.__bake={look:(X,w,d)=>P2(new M2.Vector3(X,0,w),45,30,d),ready:()=>Q1&&Boolean(D.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:j,scene:w1,camera:P1,controls:v,env:z,frames:T,drawScene:(X)=>m(X),render:()=>r1(),motion:(X)=>{H2=X}};for(let X of["input","change"])$.addEventListener(X,()=>T.invalidate(),!0);function m(X){let w=l(),d=w>900,{farDetail:A1}=x2(),F1=d&&(A1===0||w>1500&&A1<2),f1=!F1?1:A1===0&&w>1500?4:2;y.merge(d,f1),F.merge(d,f1),O.coarse(F1),c1?.setWide(d),B?.setWide(d),D1?.setWide(d),L1?.setWide(d),z.focus(v.target,P1);let d1=w>=350;if(d1)D1?.shadowPass(!0),L1?.shadowPass(!0);try{z.renderShadow(T.damageDraw)}finally{if(d1)D1?.shadowPass(!1),L1?.shadowPass(!1)}j.render(w1,X)}function E1(){if(Q1&&K1&&A()&&!h1)h1=requestAnimationFrame(r1)}let q1=0,g1=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],H1=new Uint8Array(4096);function V2(){let X=j.getContext();if(!X||j.getRenderTarget())return;let w=D.getBoundingClientRect(),d=j.getPixelRatio();for(let A1 of g1){let F1=A1.getBoundingClientRect();if(!F1.width||F1.bottom<w.top||F1.top>w.bottom||F1.right<w.left||F1.left>w.right)continue;let f1=Math.min(32,Math.max(1,Math.round(F1.width*d))),d1=Math.min(32,Math.max(1,Math.round(F1.height*d))),u2=Math.round((F1.left-w.left+F1.width/2)*d-f1/2),c2=Math.round((w.bottom-F1.bottom+F1.height/2)*d-d1/2);try{X.readPixels(Math.max(0,u2),Math.max(0,c2),f1,d1,X.RGBA,X.UNSIGNED_BYTE,H1)}catch{return}let R2=0,S2=0,C2=0;for(let V8=0;V8<f1*d1*4;V8+=16){let f8=(H1[V8]*0.299+H1[V8+1]*0.587+H1[V8+2]*0.114)/255;R2+=f8,S2+=f8*f8,C2++}let e2=R2/C2,J8=Math.sqrt(Math.max(0,S2/C2-e2*e2)),s2=e2<0.64&&(e2>0.1||J8>0.06);if(window.__orbit)(window.__orbit.chrome??={})[A1.className.split(" ")[0]]={mean:+e2.toFixed(3),sd:+J8.toFixed(3),dense:s2};if(A1.dataset.backdrop==="dense"!==s2)if(s2)A1.dataset.backdrop="dense";else delete A1.dataset.backdrop}}function x1(){T.invalidate(),E1()}x1.damage=(X)=>{T.damage(X),E1()};function r1(){if(h1=0,!A())return;if(!p.canDraw(j.getContext()))return;let X=y.thematic,w=x2(),d=Q1&&!$2&&a2.tier!=="low"&&X.envPhysical.value&&X.water.value&&X.envIce.value<0.5&&l()<850&&r.eligible(P1)?1-M2.MathUtils.smoothstep(l(),600,850):0,A1=T.capture(P1,(R2)=>{v1.set("waterMask",!0),T1.envHeightMask.value=1;try{m(R2)}finally{v1.set("waterMask",!1),T1.envHeightMask.value=0}},1,w.msaa,d>0?r.reach(P1):0),F1=performance.now();if(r.present(P1,A1,d),e.center=v.target,M1.render(P1,Q,l(),i,e),!H2&&F1-q1>280)q1=F1,V2();if(!D.dataset.ready)D.dataset.ready="true",H.textContent="",K?.(!0),a0();if(e.coordinates){let{x:R2,z:S2}=v.target,[C2,e2,J8,s2]=F.info.bounds,V8=R2>=C2&&R2<=J8&&S2>=e2&&S2<=s2;Y("ground-readout").textContent=(116.304+R2/85403.82).toFixed(5)+"° E　"+(39.992-S2/111034.48).toFixed(5)+"° N"+(V8?"　地形约 "+(v1.height(R2,S2)+v1.info.datum).toFixed(1)+" m":"")}let f1=W(v.getAzimuthalAngle()),d1=90-W(v.getPolarAngle()),u2=W(Math.atan2(Math.sin(V(f1)),Math.sin(V(d1))*Math.cos(V(f1))));Y("north").style.transform="rotate("+u2+"deg)";{let R2=Y("angle"),S2=Math.round(d1)+"°";if(R2.value!==S2)R2.value=S2,R2.setAttribute("aria-label","俯角 "+S2),R2.title="俯角 "+S2+"（视线与地面的夹角）"}let c2=k?"":(0.12+0.88*M2.MathUtils.smoothstep(l(),220,1500)).toFixed(2);if(G&&G.style.opacity!==c2)G.style.opacity=c2;D.dataset.azimuth=f1.toFixed(2),D.dataset.pitch=d1.toFixed(2),D.dataset.span=l().toFixed(2)}let H2=!1,_2;function n1(){if(!Q1||!K1||!A()||m1)return;m1=setTimeout(()=>{if(m1=0,!A())return;P1.updateMatrixWorld();let X=l()/Math.max(1,I.clientHeight),w=(I.clientWidth+I.clientHeight)*X;for(let d of[y,F])d.detail(X,v.target,w);c1?.detail(X),D1?.update(P1,I,l(),i),L1?.update(P1,I,l(),i),Z2?.update(P1,I,l()),O.update(v.target,l(),{azimuth:v.getAzimuthalAngle(),pitch:Math.PI/2-v.getPolarAngle(),aspect:P1.right/P1.top}),o1?.update(v.target,l())},H2?150:85)}function U2(){if(!A())return;let X=new URLSearchParams;if(z.write(X),i)X.set("place",i);if(a2.source==="override")X.set("quality",a2.tier);X.set("at",[v.target.x,v.target.y,v.target.z].map((d)=>d.toFixed(1)).join(",")),X.set("orbit",[W(v.getAzimuthalAngle()),90-W(v.getPolarAngle()),l()].map((d)=>d.toFixed(1)).join(",")),history.replaceState(null,"","#"+X),J?.();let w=Y("pixel-link");if(w.setAttribute("data-camera-link",""),w.href="index.html?pixel=1#"+X,Y("atlas-link").href="pixel.html#"+X,k)$.querySelector("nav [data-resume=orbit]").href="index.html#"+X}function Q2(){if(b1)b1=null,O.cut(null)}function X2(){if(b1&&(i!==b1.id||l()>320||Math.hypot(v.target.x-b1.tx,v.target.z-b1.tz)>45))Q2();h0(P1,v,F.info.bounds),E1(),n1(),clearTimeout(A2),A2=setTimeout(U2,220)}v.addEventListener("change",X2);function P2(X,w,d,A1,F1=20){v.maxPolarAngle=V(90-F1);let f1=V(k?45:w),d1=V(k?30:Z(d,F1,65)),u2=3600;v.target.copy(X),P1.position.set(X.x+u2*Math.sin(f1)*Math.cos(d1),X.y+u2*Math.sin(d1),X.z+u2*Math.cos(f1)*Math.cos(d1)),P1.zoom=Z(200/A1,v.minZoom,v.maxZoom),P1.updateProjectionMatrix(),v.update(),X2()}let v2=new M2.Vector2;function N8(){if(!A())return;let{clientWidth:X,clientHeight:w}=I,d=X/w;P1.left=-100*d,P1.right=100*d,P1.top=100,P1.bottom=-100,v.minZoom=200/Math.max(5700,6000/d),v.maxZoom=50;let A1=x2(),F1=k?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,A1.maxDpr,Math.sqrt(A1.pixelBudget/(X*w)));D.style.imageRendering=k?"pixelated":"auto";let f1=j.getSize(v2);if(j.getPixelRatio()!==F1||f1.x!==X||f1.y!==w)j.setPixelRatio(F1),j.setSize(X,w,!1);T.invalidate(),P1.updateProjectionMatrix(),X2()}v.addEventListener("start",()=>{if(clearTimeout(_2),H2)return;H2=!0,$.classList.add("manipulating"),Z2?.motion(!0),z.motion(!0)}),v.addEventListener("end",()=>{clearTimeout(_2),_2=setTimeout(()=>{if(H2=!1,$.classList.remove("manipulating"),Z2?.motion(!1),z.motion(!1),!A())return;n1(),E1()},360)});let z2=null,F2=null,e1=null,K8=()=>{return z2??=[...y.info.trees,...F.info.trees,...h.extraTrees||[],...h.streetTrees||[],...h.avenueTrees||[]].map(([,X,w,d])=>{let A1=v1.height(X,w);return[X,w,A1+8.3*d,A1+2.6*d,3.4*d]}),F2??=r8.flatMap((X)=>X.replaces.map((w)=>z1.get(w)).filter(Boolean).map((w)=>({id:w.id,bounds:w.bounds}))),{boxes:F2,trees:z2}},i2=null,j8=null;function L8(X){if(i2)return i2[X]||null;j8??=p2("data/building-fronts.json").then((w)=>{if(i2=w,e1&&i===e1.id&&e1.view?.equals(P1.position)&&P1.zoom===e1.zoom)t2(e1.id)},()=>{i2={}});return}function G8(X,w,d){if(!w||Q.clientWidth>=Q.clientHeight)return{};if(X)return X.roof?{roof:X.roof,over:0,...X.near?{least:X.near}:{}}:{};return d<=E0+1?{roof:0.25,over:0.2}:{}}function t2(X){if(X==="thu/avenue"){T2("avenue");return}let w=_.get(X),d=w?.bounds?w.members.map((I8)=>z1.get(I8)).filter(Boolean):null,A1=z1.get(X)||(d?{bounds:w.bounds}:null);if(!w)return;s(X),e1=null,Q2();let F1=r8.find((I8)=>I8.place===X&&I8.at),f1,d1;if(A1)d1=A1.bounds,f1=d?new M2.Vector3((d1[0]+d1[3])/2,d1[1],(d1[2]+d1[5])/2):new M2.Vector3(...A1.origin);else if(F1){let[I8,w8]=F1.at,p8=v1.height(I8,w8),O8=F1.radius;f1=new M2.Vector3(I8,p8+1,w8),d1=[I8-O8*0.7,p8,w8-O8*0.7,I8+O8*0.7,p8+Math.max(3,Math.min(10,O8*0.6)),w8+O8*0.7]}else f1=M1.anchor(w),d1=[f1.x-3,f1.y-0.5,f1.z-3,f1.x+3,f1.y+3,f1.z+3];let u2=Math.max(0.95,Q.clientWidth/Q.clientHeight),c2=Math.hypot(d1[3]-d1[0],d1[5]-d1[2]),R2=d1[4]-d1[1],S2=Math.max(22,1.24*c2/u2,1.2*(c2*0.48+R2*0.85));if(!A1&&!F1)S2=X==="relation/21716245"?320:135;let C2=M0(X)||(d?.length?M0(d[0].id):null);if(C2?.phone&&Q.clientWidth<Q.clientHeight)C2={...C2,...C2.phone};let e2=!C2&&A1&&!d?L8(X):null,J8=C2?C2.azimuth:e2?e2[2]:A1||F1?0:W(v.getAzimuthalAngle()),s2=C2?C2.tilt:A1||F1?E0:Math.min(45,90-W(v.getPolarAngle())),V8=C2?.look||C2?.front||(e2?e2.slice(0,2):null);if(C2)S2=Math.max(S2,30);if(C2?.extent)S2=C2.extent;let f8=f1;if((A1||F1)&&!k){let I8=[D1?.surfaces(),L1?.surfaces()].filter(Boolean);e1=I8.length<2||e2===void 0?{id:X}:null;let w8=$6({meshes:I8,...K8()},(d1[0]+d1[3])/2,(d1[2]+d1[5])/2,Math.min(260,Math.max(90,S2*1.6)),new Set([X,...(d||[]).map((m8)=>m8.id)])),p8=!!(C2||e2);if(!p8&&A1)J8=(d1[3]-d1[0]>=d1[5]-d1[2]?[0,180]:[-90,90]).map((y8)=>[y8,A3(w8,d1,y8,s2,!1)+(y8===0||y8===-90?0:0.04)]).sort((y8,V3)=>y8[1]-V3[1])[0][0];let O8=C2?.tilt<m3,i8=O8?{azimuth:J8,pitch:Math.max(O0,s2)}:J6(w8,d1,J8,Z(s2,m3,p3),{turn:!0,maxPitch:p3,turnLimit:C2?30:p8?45:90,trees:!p8,entrance:V8});if(Math.abs(i8.azimuth-J8)>20)V8=null;J8=i8.azimuth,s2=i8.pitch;let q8=I2(),Q8=Z6(d1,J8,s2,{entrance:V8,aspect:Q.clientWidth/Q.clientHeight,free:q8.free,shift:(q8.bottom-q8.top)/2/q8.height,extent:C2?.extent||0,least:C2?30:22,low:C2?.low,wall:C2?.wall,...G8(C2,A1&&!d,s2)});if(window.__orbit)window.__orbit.focus={id:X,azimuth:J8,pitch:s2,...Q8};S2=Q8.extent,f8=new M2.Vector3(...Q8.target);let N3=C2?.look?C2.front:Q8.entrance;e.focusPin=C2?.front?{id:X,pt:new M2.Vector3(N3[0],d1[4]+1.3,N3[1])}:null;let E3=A3(w8,d1,J8,s2,!0,Q8.entrance);if(O8||E3-A3(w8,d1,J8,s2,!1,Q8.entrance)>0.05){let m8=V(J8);b1={id:X,x:Q8.entrance[0],z:Q8.entrance[1],dx:Math.sin(m8),dz:Math.cos(m8),r:O8?Z(0.45*Q8.extent*Q.clientWidth/Q.clientHeight,4,40):Z(0.3*Q8.width,4,14),tx:Q8.target[0],tz:Q8.target[2],...O8?{back:6}:{},length:Z((O8?20:16)/Math.tan(V(s2)),25,O8?80:60)},O.cut(b1)}}if(P2(f8,J8,s2,S2,Math.min(m3,s2)),e1)e1.view=P1.position.clone(),e1.zoom=P1.zoom}let C8=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],z8=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],Y1=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],_1=()=>Q.clientWidth<Q.clientHeight||Q.clientHeight<600;function I2(){let X=Q.getBoundingClientRect(),w=0,d=0;for(let A1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let F1=A1.getBoundingClientRect();if(!F1.height||F1.bottom<X.top||F1.top>X.bottom)continue;if((F1.top+F1.bottom)/2-X.top<X.height/2){if(!A1.matches(".location")||_1()&&F1.width>0.35*X.width)w=Math.max(w,F1.bottom-X.top)}else d=Math.max(d,X.bottom-F1.top)}if(!M.hidden){let A1=M.getBoundingClientRect(),F1=parseFloat(getComputedStyle(M).translate.split(" ")[1])||0;if(A1.height&&A1.width>0.5*X.width)d=Math.max(d,X.bottom-(A1.top-F1)+10)}return{height:X.height,top:w,bottom:d,free:Z((X.height-w-d)/X.height,0.45,1)}}function D2(X,{pitch:w,from:d,to:A1,prefer:F1,side:f1,cost:d1,depth:u2=1.06}){let c2=Q.clientWidth/Q.clientHeight,R2=V(w),S2=null,{height:C2,top:e2,bottom:J8,free:s2}=I2();for(let i8=d;i8<=A1;i8+=5){let q8=V(i8),Q8=[Math.sin(q8)*Math.cos(R2),Math.sin(R2),Math.cos(q8)*Math.cos(R2)],N3=[Math.cos(q8),-Math.sin(q8)],E3=[Q8[1]*-Math.sin(q8),Q8[2]*Math.cos(q8)-Q8[0]*-Math.sin(q8),-Q8[1]*Math.cos(q8)],m8=1/0,y8=-1/0,V3=1/0,q3=-1/0;for(let[S0,j0]of X){let z0=S0*N3[0]+j0*N3[1],k0=S0*E3[0]+j0*E3[2];m8=Math.min(m8,z0),y8=Math.max(y8,z0),V3=Math.min(V3,k0),q3=Math.max(q3,k0)}let T0=Math.max((q3-V3)*u2/s2,(y8-m8)*f1/c2),R0=T0*(1+d1*Math.abs(i8-F1));if(!S2||R0<S2.cost)S2={a:i8,cost:R0,extent:T0,cx:(m8+y8)/2,cy:(V3+q3)/2,xs:N3,up:E3}}let{xs:V8,up:f8,cx:I8}=S2,w8=S2.cy+(e2-J8)/2/C2*S2.extent,p8=V8[0]*f8[2]-V8[1]*f8[0],O8=new M2.Vector3((I8*f8[2]-V8[1]*w8)/p8,0,(V8[0]*w8-I8*f8[0])/p8);P2(O8,S2.a,w,S2.extent)}function G2(){if(s(""),_1()){D2([...z8,...Y1],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let X=Q.clientWidth/Q.clientHeight;D2(C8,{pitch:59,from:-40,to:50,prefer:10,side:X<1?1.1:1.04,cost:X<1?0.001:0.003})}function q2(){let X=new URLSearchParams(location.hash.slice(1)),w=B2[X.get("place")]||X.get("place"),d=B6(location.hash);if(d)l3(d,"override"),a2.source="override";if(X.get("detail")==="lean"||X.get("detail")==="full")Q6(X.get("detail")==="lean");z.restore(X);let A1=X.get("at")?.split(",").map(Number),F1=X.get("orbit")?.split(",").map(Number);if(A1?.length===3&&F1?.length===3&&[...A1,...F1].every(Number.isFinite)&&F1[2]>0){s(_.has(w)?w:""),P2(new M2.Vector3(Z(A1[0],F.info.bounds[0],F.info.bounds[2]),Z(A1[1],-10,100),Z(A1[2],F.info.bounds[1],F.info.bounds[3])),F1[0],F1[1],F1[2],Z(F1[1],O0,20));return}if(X.get("view")==="avenue"){T2("avenue");return}if(X.get("view")==="thu"){T2("thu");return}if(X.get("view")==="pku"){T2("pku");return}if(X.get("view")==="all"){G2();return}if(_.has(w)){t2(w);return}G2()}function T2(X){if(s(""),X==="all"){G2();return}if(X==="avenue"){P2(new M2.Vector3(575,0,-950),0,64,Math.max(3470,850*Q.clientHeight/Q.clientWidth));return}if(_1()){let w=Q.clientWidth<Q.clientHeight;if(X==="thu")D2(Y1,{pitch:55,from:-25,to:25,prefer:10,side:w?0.92:1.06,cost:0.002});else D2(z8,{pitch:w?60:55,from:-10,to:40,prefer:20,side:w?0.8:1.1,cost:0.002});return}if(X==="thu")P2(new M2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*Q.clientHeight/Q.clientWidth));else P2(new M2.Vector3(-130,0,0),38,53,Math.max(1680,2540*Q.clientHeight/Q.clientWidth))}Y("campus-view").onchange=(X)=>{T2(X.target.value),X.target.value=""},y.onChange(x1),F.onChange(x1),w1.add(y.mesh,F.mesh);let y2=0;function o2(){if(y2++,U?.(y2===2?96:85,y2===2?"正在绘制首帧":"正在组装校园建筑"),y2===2){if(z.invalidate(),Q1=!0,e1&&i===e1.id&&e1.view?.equals(P1.position)&&P1.zoom===e1.zoom)t2(e1.id)}n1(),x1()}if(D1=A0(q,J1,x1,o2,x,y.thematic,"art/3d/",A,(X)=>_.get(X)?.name),L1=A0(q,V1,x1,o2,x,F.thematic,"art/tsinghua/",A,(X)=>_.get(X)?.name),Z2=o5(q,[{campus:"pku",models:U1.models,architecture:D1},{campus:"thu",models:S1.models,architecture:L1}],v1.height,x1,()=>z.recast()),o1=Y6(w1,[{campus:"pku",architecture:D1},{campus:"thu",architecture:L1}],v1.height,x1),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:D1,thuArchitecture:L1,landmarks:Z2,streetLife:o1,scene:w1,camera:P1,terrain:v1.height,catalogs:[U1,S1]};c1=L5(w1,y,x1,v1.height,t,F.thematic);let D8=J5();B=Z5(w1,F,D8,x1),Y5(c1.roads,v1.height,F.info.bounds,F,K5(),x1),Promise.allSettled([t.heavy,D8,O.loaded]).then(s0);let E,b=new Promise((X)=>{E=X});Promise.all([R3,b]).then(()=>{let X=[D1,L1].filter((w)=>w.inView(P1)).map((w)=>w.requestAppearance());return Promise.allSettled(X)}).then(n0),U?.(74,"正在组装校园建筑");{let X=new M2.WebGLRenderTarget(1,1);j.setRenderTarget(X),j.compileAsync(w1,P1).catch(()=>{}).finally(()=>X.dispose()),j.setRenderTarget(null)}let c=Y("zone-legend"),n=Y("zone-list"),k1=[[y,c1.data.districts],[F,F.info.districts]].flatMap(([X,w])=>w.map((d,A1)=>{let F1=[1,3,5].map((d1)=>parseInt(d.color.slice(d1,d1+2),16)/255);X.thematic.zoneColors.value[A1].set(...F1);let f1=document.createElement("button");return f1.type="button",f1.textContent=d.name,f1.style.setProperty("--zone",d.color),n.append(f1),f1.setAttribute("aria-pressed","false"),f1.onclick=()=>{n.querySelectorAll("button").forEach((C2)=>C2.setAttribute("aria-pressed",String(C2===f1))),y.set("activeZone",-1),F.set("activeZone",-1),X.set("activeZone",A1+1),s("");let[d1,u2,c2,R2]=d.bounds,S2=new M2.Vector3((d1+c2)/2,v1.height(...d.center),(u2+R2)/2);P2(S2,0,64,Math.max((c2-d1)*Q.clientHeight/Q.clientWidth,R2-u2)*1.28+35)},{name:d.name,pt:new M2.Vector3(d.center[0],v1.height(...d.center)+2,d.center[1])}}));function j1(){v1.set("activeZone",0),n.querySelectorAll("button").forEach((X)=>X.setAttribute("aria-pressed","false")),G2()}Y("drive-arrows").onchange=(X)=>{c1.guide.visible=X.target.checked,B.guide.visible=X.target.checked,x1()},Y("zone-all").onclick=j1,Y("districts").onchange=(X)=>{let w=X.target.checked;if(c.hidden=!w,v1.set("districtView",w),e.zones=w?k1:null,w)j1();w2(),x1()};let p1=new M2.BufferGeometry,O2=[];for(let[X,w]of o.points)O2.push(X,v1.height(X,w)+0.15,w);p1.setAttribute("position",new M2.Float32BufferAttribute(O2,3));let t1=new M2.Points(p1,new M2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));t1.visible=!1,t1.renderOrder=3,w1.add(t1),new ResizeObserver(()=>{R(),N8()}).observe(Q),X8(()=>{N8(),n1(),x1()});function W2(X,w=0){P2(v.target.clone(),W(v.getAzimuthalAngle())+X,90-W(v.getPolarAngle())+w,l(),90-W(v.maxPolarAngle))}function j2(X){P1.zoom=Z(P1.zoom*X,v.minZoom,v.maxZoom),P1.updateProjectionMatrix(),v.update(),X2()}L.onchange=()=>{let X=L.value;if(Y("find-place").value)Y("find-place").value="",H3();X?t2(X):G2()},Y("fit").onclick=G2,Y("north").onclick=()=>W2(-W(v.getAzimuthalAngle())),Y("plus").onclick=()=>j2(1.35),Y("minus").onclick=()=>j2(0.7407407407407407),Y("turn-left").onclick=()=>W2(-45),Y("turn-right").onclick=()=>W2(45);let E2=Y("map-layers"),Y2=Y("layers-button"),P8;function A8(X){if(k3(E2,Y2,X),!X)return;let w=_.get(i),d=Y("place-evidence");if(d.replaceChildren(),!w?.source)return;P8??=fetch("data/appearance-references.json").then((A1)=>{if(!A1.ok)throw Error(A1.status);return A1.json()}).catch(()=>{return P8=null,{}}),P8.then((A1)=>{let F1=A1[w.id];if(!F1||i!==w.id||E2.hidden||!d.isConnected)return;let f1=document.createElement("p");if(f1.textContent=F1.note+" ",F1.url){let d1=document.createElement("a");d1.href=F1.url,d1.target="_blank",d1.rel="noreferrer",d1.textContent="复核资料",f1.append(d1)}d.querySelector("[data-appearance]")?.remove(),f1.dataset.appearance="",d.append(f1)}),d.append(document.createTextNode(w.name+(w.heightNote?" · "+w.heightNote:"")+"。"+(w.formNote||"")+" "));for(let[A1,F1]of[[w.source,"位置来源"],[w.guide,w.heightNote?"标高依据":"校方导览"],[w.formSource,"立面资料"]]){if(!A1||!/^https?:/.test(A1))continue;let f1=document.createElement("a");f1.href=A1,f1.target="_blank",f1.rel="noreferrer",f1.textContent=F1,d.append(f1," ")}}Y2.onclick=()=>A8(Y2.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(X)=>{if(!E2.hidden&&!E2.contains(X.target)&&!Y2.contains(X.target)&&!(z3()&&X.target.closest("#orbit-canvas,#pins"))&&!X.target.closest(".zoom,.orientation"))A8(!1)}),Y2.addEventListener("keydown",(X)=>{if(X.key==="Escape")A8(!1)}),E2.addEventListener("keydown",(X)=>{if(X.key==="Escape")A8(!1),Y2.focus()});function w2(){let X=Number(Y("basemap").value),w=X===0,d=w&&!e.contours;Y("terrain-note").hidden=!e.contours,e.flat=!d,z.physical(d&&!Y("districts").checked&&!E2.querySelector("[data-layer=canopyHeights]").checked&&!E2.querySelector("[data-layer=compareWater]").checked),v1.set("baseline",X),q.visible=d;let A1=E2.querySelector("[data-layer=roads]").checked;if(c1.roads.visible=w&&A1,B.roads.visible=d&&A1,c1.sports.visible=w,B.sports.visible=d,O.group.visible=d&&Y("trees").checked,Y("trees").disabled=!d,Y("outline-control").hidden=w,Y("baseline-credit").hidden=w,Y("raster-credit").hidden=w,Y("raster-credit").textContent=X===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",X===3)Y("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(X===1)Y("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(X===2)Y("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";x1()}Y("source-photo").addEventListener("click",()=>{let{x:X,z:w}=v.target,d=Math.max(55,Math.min(650,l()*0.54)),A1=[116.304+(X-d)/85403.82,39.992-(w+d)/111034.48,116.304+(X+d)/85403.82,39.992-(w-d)/111034.48],F1=new URLSearchParams({bbox:A1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});Y("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+F1}),Y("imagery-link").addEventListener("click",()=>{let{x:X,z:w}=v.target,d=new URL("https://www.arcgis.com/apps/mapviewer/index.html");d.search=new URLSearchParams({basemap:"satellite",center:[116.304+X/85403.82,39.992-w/111034.48].map((A1)=>A1.toFixed(6)).join(","),level:"18"}),Y("imagery-link").href=d.href}),Y("basemap").onchange=w2,Y("outlines").onchange=(X)=>{v1.set("outlines",X.target.checked),x1()},Y("trees").onchange=w2,Y("name-density").onchange=(X)=>{e.density=X.target.value,x1()},Y("history-trees").onchange=(X)=>{t1.visible=X.target.checked,Y("history-legend").hidden=!t1.visible,x1()},Y("coordinates").onchange=(X)=>{e.coordinates=X.target.checked,Y("ground-readout").hidden=!X.target.checked,Y("map-centre").hidden=!X.target.checked,x1()},Y("laser-points").onchange=(X)=>{e.laser=X.target.checked,x1()};for(let X of E2.querySelectorAll("[data-layer]"))X.onchange=()=>{let w=X.dataset.layer;if(v1.set(w,X.checked),w==="roads")c1.roads.visible=X.checked&&Number(Y("basemap").value)===0,B.roads.visible=c1.roads.visible&&!e.contours;if(w==="contours")e.contours=X.checked,Y("height-legend").hidden=!X.checked,w2();if(w==="canopyHeights"||w==="compareWater")w2();if(w==="canopyHeights")Y("canopy-legend").hidden=!X.checked;if(w==="compareWater")Y("water-legend").hidden=!X.checked;x1()};Y("contour-step").onchange=(X)=>{e.interval=Number(X.target.value),v1.set("interval",e.interval),E2.querySelector("[data-layer=contours]").checked=!0,v1.set("contours",!0),e.contours=!0,Y("height-legend").hidden=!1,w2(),x1()};let l2=Y("find-place"),Y8=[...L.options].filter((X)=>X.value),Y3=new Map(Y8.map((X)=>[X.value,X])),Q3=(X)=>!!r8.find((w)=>w.place===X||w.replaces.includes(X)||w.clip?.model===X)||!!_.get(X)?.members?.some((w)=>r8.some((d)=>d.replaces.includes(w))),B3=U6(Y8.map((X)=>_.get(X.value)||{id:X.value,name:X.textContent}),{landmark:Q3,featured:(X)=>u1.has(X.id)||!!X.major,locate:(X)=>{let w=z1.get(X.id),d=w?w.origin:M1.anchor(X);return w?[d[0],d[2]]:[d.x,d.z]}}),i1=(X,w,d)=>{let A1=!1;for(let F1=0,f1=X.length-1;F1<X.length;f1=F1++){let[d1,u2]=X[F1],[c2,R2]=X[f1];if(u2>d!==R2>d&&w<(c2-d1)*(d-u2)/(R2-u2)+d1)A1=!A1}return A1},b2=()=>{let{x:X,z:w}=v.target;return{campus:i1(Y1,X,w)?"thu":"pku",at:[X,w]}},v8={thu:"清华",pku:"北大"},k8=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),L2=Y("place-matches"),b8=new Map(Y8.map((X)=>[X,X.parentElement])),n8=!1;function $3(X){if(!X)return;if(l2.value="",L2.hidden=!0,H3(),t2(X.value),l2.blur(),L2.contains(document.activeElement))Q.focus({preventScroll:!0})}function H3(){let X=l2.value.trim().toLowerCase(),w=b2(),d=X?B3(X,w).map((F1)=>Y3.get(F1.id)):Y8,A1=X?[]:I1().map((F1)=>Y3.get(F1)).filter(Boolean);if(!L2.hidden)L2.hidden=!X&&!A1.length;if((X||A1.length)&&document.activeElement===l2){L2.replaceChildren();let F1=new Map;if(!X)F1.set("最近",A1);for(let f1 of X?d.slice(0,8):[]){let d1=_.get(f1.value)?.campus==="thu"?"thu":"pku",u2=b8.get(f1).label,c2=d1===w.campus||u2.includes(v8[d1])?u2:u2+" · "+v8[d1];if(!F1.has(c2))F1.set(c2,[]);F1.get(c2).push(f1)}for(let[f1,d1]of F1){let u2=document.createElement("div");u2.className="match-section",u2.setAttribute("role","presentation"),u2.textContent=f1,L2.append(u2);for(let c2 of d1){let R2=document.createElement("button");R2.type="button",R2.title=c2.textContent,R2.setAttribute("aria-label",c2.textContent+"，"+f1);let S2=document.createElement("i"),C2=document.createElement("span"),e2=document.createElement("b");S2.className="match-glyph",S2.setAttribute("aria-hidden","true"),S2.innerHTML=y0(c2.textContent,b8.get(c2).label),e2.textContent=c2.textContent,C2.append(e2),R2.append(S2,C2),R2.onclick=()=>$3(c2),L2.append(R2)}}if(X&&!d.length){let f1=document.createElement("p");f1.textContent="没有匹配的地点",L2.append(f1)}if(!k8.matches){let f1=l2.closest(".location");L2.style.top=f1.offsetTop+f1.offsetHeight+8+"px",L2.style.left=f1.offsetLeft+"px",L2.style.width=Math.max(f1.offsetWidth,340)+"px"}L2.hidden=!1}if(!k8.matches||n8){if(X||n8){for(let F1 of J2.values())F1.replaceChildren();for(let F1 of k8.matches?Y8:d)b8.get(F1).append(F1)}n8=!!X&&!k8.matches,L.options[0].textContent=X&&!d.length?"没有匹配的地点":"浏览校园",L.value=n8?"":i}return d[0]}function L0(){if(k8.matches&&document.activeElement===l2)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",L0),l2.onfocus=()=>{L0(),H3()},l2.oninput=H3,l2.onkeydown=(X)=>{if(X.isComposing)return;if(X.key==="Enter")$3(H3()),X.preventDefault();if(X.key==="ArrowDown"&&!L2.hidden)X.preventDefault(),L2.querySelector("button")?.focus();if(X.key==="Escape")L2.hidden=!0,l2.blur()};let C0=(X)=>{if(!L2.contains(X.relatedTarget)&&X.relatedTarget!==l2)L2.hidden=!0};l2.addEventListener("focusout",C0),L2.addEventListener("focusout",C0),L2.onkeydown=(X)=>{if(X.key==="Escape"){l2.focus(),L2.hidden=!0;return}if(X.key==="ArrowDown"||X.key==="ArrowUp"){X.preventDefault();let w=[...L2.querySelectorAll("button")],d=w.indexOf(X.target);(X.key==="ArrowDown"?w[d+1]:w[d-1]||l2)?.focus()}},k8.addEventListener("change",()=>{L2.hidden=!0,H3()});let a8=null;D.addEventListener("pointerdown",(X)=>{a8=X.isPrimary&&X.button===0&&!X.shiftKey?[X.clientX,X.clientY]:null}),D.addEventListener("pointercancel",()=>a8=null),D.addEventListener("pointermove",(X)=>{if(a8&&Math.hypot(a8[0]-X.clientX,a8[1]-X.clientY)>4)a8=null});function q0(X,w){if(!Q1||!q.visible)return;let d=D.getBoundingClientRect();S.set((X-d.left)/d.width*2-1,1-(w-d.top)/d.height*2),P.setFromCamera(S,P1);let A1=[D1.pick(P),L1.pick(P),Z2.pick(P)].filter(Boolean).sort((F1,f1)=>F1.distance-f1.distance)[0];if(A1)t2(A1.id)}D.addEventListener("pointerup",(X)=>{if(a8)q0(X.clientX,X.clientY);a8=null});let D6=x0(D,{read:()=>({x:v.target.x,z:v.target.z,heading:W(v.getAzimuthalAngle()),pitch:90-W(v.getPolarAngle()),span:l()}),apply:(X)=>P2(new M2.Vector3(X.x,v.target.y,X.z),X.heading,X.pitch,X.span),limits:()=>({min:200/v.maxZoom,max:200/v.minZoom}),fixed:()=>k,start:()=>v.dispatchEvent({type:"start"}),end:()=>v.dispatchEvent({type:"end"}),pick:q0});return window.addEventListener("keydown",(X)=>{if(!A()||X.target.closest?.("select,input,a,button")||X.ctrlKey||X.metaKey)return;switch(X.key){case"ArrowLeft":W2(-10);break;case"ArrowRight":W2(10);break;case"ArrowUp":W2(0,5);break;case"ArrowDown":W2(0,-5);break;case"+":case"=":j2(1.25);break;case"-":j2(0.8);break;case"Home":G2();break;default:return}X.preventDefault()}),D.addEventListener("webglcontextlost",(X)=>{X.preventDefault(),p.lose()}),D.addEventListener("webglcontextrestored",()=>p.restore()),{resume(X){let w=new URLSearchParams(location.search).get("pixel")==="1",d=w&&new URLSearchParams(location.search).get("panel")==="weather"&&(!K1||X);k=w,v.enableRotate=!k,$.classList.toggle("fixed-projection",k),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",k);for(let F1 of $.querySelectorAll("nav a"))if(F1.dataset.resume===(k?"pixel":"orbit"))F1.setAttribute("aria-current","page");else F1.removeAttribute("aria-current");if(k)C1(!1);else C1(Y("rotate-mode").getAttribute("aria-pressed")==="true");if(Y("north").disabled=k,k)document.title="云上校园 · 等距模式";if(z.resume(),R(),N8(),!K1)P2(new M2.Vector3,40,34,320),K1=!0,X=!0;if(X)q2();if(E(),d&&Y("env-panel").hidden)Y("env-button").click();U2(),n1(),x1()},suspend(){if(D6.cancel(),z.suspend(),T.release(),r.release(),clearTimeout(_2),H2=!1,$.classList.remove("manipulating"),Z2?.motion(!1),z.motion(!1),clearTimeout(A2),clearTimeout(m1),m1=0,cancelAnimationFrame(h1),h1=0,A8(!1),Y("env-button").getAttribute("aria-expanded")==="true")Y("env-button").click()},flush:U2}}export{d9 as mountOrbit};
