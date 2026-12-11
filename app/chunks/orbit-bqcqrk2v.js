import{a as s8,b as h0,c as G6,d as D6,e as I6,f as _6,g as A6}from"./app-mnbkwz3q.js";import{la as h3,ma as j8,na as i2,oa as U6}from"./app-hfxnr8w7.js";import{pa as a3,qa as N5,ra as C3,sa as K3,ua as Z3,va as t3}from"./app-3k7vrh9e.js";import{Ja as z3,Ka as G3,La as Z8,Ma as m2,Na as W6,Oa as l3,Pa as B8,Qa as N6,Ra as M6,Ta as k3}from"./app-kmnrtnd8.js";import{rc as K1}from"./app-ch9kdhag.js";function w0($,J){let X=J.info.offsets[$.id]??J.height($.origin[0],$.origin[2]),[U,D,Y,B,Q,W]=$.bounds;if((B-U)*(W-Y)<30&&Q-D<8){let G=[0,0.5,1].flatMap((Z)=>[0,0.5,1].map((N)=>J.height(U+(B-U)*Z,Y+(W-Y)*N))),A=D+X-Math.max(...G);if(A>0.15)X-=A}return X}function g0($,J,X,U,D){let Y=X.heading*Math.PI/180,B=X.span/D,Q=($-U/2)*B,W=(J-D/2)*B/Math.sin(X.pitch*Math.PI/180);return[Q*Math.cos(Y)+W*Math.sin(Y),W*Math.cos(Y)-Q*Math.sin(Y)]}function v0([$,J]){let X=J.x-$.x,U=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(X,U)),angle:Math.atan2(U,X)}}function E6($,J,X){if(X)return"transform";let[U,D]=J.map((Q,W)=>({x:Q.x-$[W].x,y:Q.y-$[W].y})),Y=Math.hypot(U.x+D.x,U.y+D.y)/2,B=Math.hypot(U.x-D.x,U.y-D.y)/2;if(Y>=5&&Y>B*1.4&&U.x*D.x+U.y*D.y>0)return"orbit";if(B>=5)return"transform";return null}function F6($,J,X,U,D,Y,B,Q){let W={...$},G=J[0],A=X[0];if(X.length===2){if(G=v0(J),A=v0(X),U==="orbit")return W.heading-=(A.x-G.x)*0.3,W.pitch=Math.max(20,Math.min(65,$.pitch-(A.y-G.y)*0.22)),W;W.span=Math.min(Q.max,Math.max(Q.min,$.span*G.distance/A.distance));let V=A.angle-G.angle;if(!D)W.heading+=Math.atan2(Math.sin(V),Math.cos(V))*180/Math.PI}let Z=g0(G.x,G.y,$,Y,B),N=g0(A.x,A.y,W,Y,B);return W.x+=Z[0]-N[0],W.z+=Z[1]-N[1],W}function x0($,{read:J,apply:X,limits:U,fixed:D,start:Y,end:B,pick:Q}){let W=new Map,G=[],A=[],Z=null,N=null,V=0,M=()=>Array.from(W.values());function q(){if(cancelAnimationFrame(V),V=0,!W.size||W.size>2)return;let w=M();if(w.every((T,d)=>T.x===G[d].x&&T.y===G[d].y))return;if(w.length===2){let T=E6(A,w,D());if(T)Z=T,A=w;if(!Z)return}if(w.length===1&&N)return;X(F6(J(),G,w,Z,D(),$.clientWidth,$.clientHeight,U())),G=w}function P(){G=M(),A=G,Z=null}function R(w){let T=$.getBoundingClientRect();return{x:w.clientX-T.left,y:w.clientY-T.top}}function L(w){if(w.pointerType!=="touch")return;w.stopImmediatePropagation(),q();let T=R(w);if(N=W.size===0?T:null,!W.size)Y();W.set(w.pointerId,T),$.setPointerCapture(w.pointerId),P()}function _(w){if(!W.has(w.pointerId))return;w.stopImmediatePropagation();let T=R(w);if(N&&Math.hypot(N.x-T.x,N.y-T.y)>4)N=null;if(W.set(w.pointerId,T),!V)V=requestAnimationFrame(q)}function z(w){if(!W.has(w.pointerId))return;if(w.stopImmediatePropagation(),w.type==="pointerup")_(w);else N=null;if(q(),W.delete(w.pointerId),P(),!W.size){if(B(),N)Q(w.clientX,w.clientY)}N=null}function S(){cancelAnimationFrame(V),V=0,N=null;let w=[...W.keys()];W.clear(),P();for(let T of w)if($.hasPointerCapture(T))$.releasePointerCapture(T);if(w.length)B()}for(let[w,T]of Object.entries({pointerdown:L,pointermove:_,pointerup:z,pointercancel:z,lostpointercapture:z}))$.addEventListener(w,T,!0);return window.addEventListener("blur",S),{cancel:S}}import*as a2 from"three";import*as u2 from"three";var T1={envSun:{value:new u2.Vector3(0,1,0)},envBeam:{value:new u2.Vector3(1,1,1)},envSky:{value:new u2.Vector3(0.7,0.7,0.7)},envGround:{value:new u2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new u2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new u2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new u2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new u2.Vector4},envPhenology:{value:new u2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new u2.Vector3},envGlow:{value:new u2.Vector3},envFocus:{value:new u2.Vector3},envEye:{value:new u2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new u2.Matrix4},envNearInfo:{value:new u2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new u2.Matrix4},envTopInfo:{value:new u2.Vector4(640,200,0,0)},envHeightMask:{value:0}},P6=[0.085,0.16,0.33],L6=[0.05,0.06,0.07];function o3($,J){let X=Math.max($,-3),U=1/(Math.sin(X*Math.PI/180)+0.15*Math.pow(X+3.885,-1.253));return P6.map((D,Y)=>Math.exp(-(D+L6[Y]*(1+4*J))*U))}var b0=($,J,X)=>{return $=Math.min(1,Math.max(0,($-J)/(X-J))),$*$*(3-2*$)},n3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function i3({alt:$,cloud:J,rain:X,snow:U,haze:D,day:Y,twilight:B,daylight:Q}){let W=(u,$1)=>Math.exp(-(((Y-u)/$1)**2)),G=W(205,60),A=W(15,50)+W(365,50),Z=0.08+0.1*G-0.03*A+0.6*D+0.15*X,N=o3(60,Z),V=o3(Math.max($,-1),Z).map((u,$1)=>(u/N[$1])**0.6),M=o3(Math.max($,6),Z).map((u,$1)=>(u/N[$1])**0.6),q=n3(M),P=[1.42,0.88,0.47],R=1-b0($,-1,7),L=M.map((u,$1)=>u/q*(1-R)+P[$1]*R),_=b0($,-1,0.6),z=Math.max(n3(V),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),S=0.92+0.06*Q,w=L.map((u)=>S*u*z*_*(1-J*0.94)),T=J*B*(0.3+0.08*Q-0.07*X+0.06*U),d=(0.72-0.14*Q*(1-J))*(1-J)+J,f=[(0.46+0.1*B+0.3*Q)*d+T,(0.55+0.09*B+0.255*Q)*d+T*0.97,(0.69+0.03*B+0.22*Q)*d+T*0.9],t=n3(f),M1=Math.min(1,Z*0.9+D*0.6);f=f.map((u,$1)=>u*(1-M1)+t*[1.03,1,0.96][$1]*M1);let p=f.map((u,$1)=>u*[0.7,0.66,0.56][$1]+w[$1]*0.16*[1,0.96,0.88][$1]);return{beam:w,sky:f,ground:p}}function f0($,J,X){let U=null,D=0,Y=new u2.OrthographicCamera;Y.layers.set(2);let B=new u2.Color(16777215);return{render(Q,W,G,A){if(D!==G)U?.dispose(),U=new u2.WebGLRenderTarget(G,G,{minFilter:u2.NearestFilter,magFilter:u2.NearestFilter,generateMipmaps:!1}),D=G;let Z=new u2.Box3().setFromPoints(W),N=Z.getCenter(new u2.Vector3);Y.position.set(N.x,Z.max.y+10,N.z),Y.up.set(0,0,-1),Y.lookAt(N.x,Z.min.y,N.z),Y.updateMatrixWorld();let V=Math.max(Z.max.x-Z.min.x,Z.max.z-Z.min.z);Object.assign(Y,{left:-V/2,right:V/2,top:V/2,bottom:-V/2,near:1,far:Z.max.y-Z.min.y+20}),Y.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),J.envTopInfo.value.set(V,Y.far-Y.near,0,0);let{background:M,overrideMaterial:q}=Q,P=$.getRenderTarget();Q.background=B,Q.overrideMaterial=X;let R=(L)=>{$.setRenderTarget(L),$.render(Q,Y)};if(A)A(U,R);else R(U);$.setRenderTarget(P),Q.overrideMaterial=q,Q.background=M,J.envTop.value=U.texture},dispose(){U?.dispose(),J.envTop.value=null}}}var J8=`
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
`;var C6=40;function y0($,J,X){let U=new a2.Scene,D=new a2.Camera,Y=new a2.Frustum,B=new a2.Matrix4,Q=J.map(([_,z])=>new a2.Box3(new a2.Vector3(_,-12,z),new a2.Vector3(_+64,20,z+64))),W=matchMedia("(prefers-reduced-motion: reduce)"),G={...T1,frame:{value:null},crop:{value:new a2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new a2.Matrix4},upUV:{value:new a2.Vector2},ceiling:{value:1},texel:{value:new a2.Vector2(1,1)}},A=new a2.Vector4,Z=new a2.ShaderMaterial({uniforms:G,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),N=new a2.Mesh(new a2.PlaneGeometry(2,2),Z);N.frustumCulled=!1,U.add(N);let V,M;function q(){clearTimeout(V),cancelAnimationFrame(M)}function P(){if(document.hidden||!G.frame.value)return;if(G.seconds.value=performance.now()/1000,$.render(U,D),G.waves.value>0&&!W.matches)V=setTimeout(()=>{M=requestAnimationFrame(P)},40)}function R(_){return _.updateMatrixWorld(),Y.setFromProjectionMatrix(B.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse)),Q.some((z)=>Y.intersectsBox(z))}function L(){if(q(),!document.hidden)X()}return W.addEventListener("change",L),document.addEventListener("visibilitychange",L),{reach(_){return _.updateMatrixWorld(),A.set(0,1,0,0).applyMatrix4(_.matrixWorldInverse),2*C6*Math.abs(A.y)},eligible(_){return!W.matches&&!document.hidden&&R(_)},present(_,z,S){q(),G.frame.value=z.texture,G.crop.value.copy(z.crop),G.ceiling.value=z.ceiling??1;let w=z.texture.image;if(w?.width)G.texel.value.set(1/w.width,1/w.height);G.waves.value=S,G.toWorld.value.multiplyMatrices(_.matrixWorld,_.projectionMatrixInverse),A.set(0,1,0,0).applyMatrix4(_.matrixWorldInverse).applyMatrix4(_.projectionMatrix),G.upUV.value.set(A.x*0.5,A.y*0.5),P()},stop:q,release(){q(),G.frame.value=null}}}var R8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",T6={gate:R8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:R8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:R8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:R8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:R8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:R8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:R8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:R8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:R8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:R8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:R8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:R8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:R8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},q6=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function R6($="",J=""){for(let X of[$,J])for(let[U,D]of q6)if(D.test(X))return U;return"pin"}function u0($,J){return T6[R6($,J)]}function p0($,J,X){let[U,D,Y,B]=h0.bounds,Q=360,W=J.getAzimuthalAngle(),G=J.getPolarAngle(),A=Math.sin(W),Z=Math.cos(W),N=Math.max(0.1,Math.cos(G)),V=Math.sin(G)/N,M=($.right-$.left)/($.top-$.bottom),q=M*Math.abs(Z)+Math.abs(A)/N,P=M*Math.abs(A)+Math.abs(Z)/N,R=Math.min((Y-U-720)/q,(B-D-720)/P),L=Math.min(($.top-$.bottom)/$.zoom,R),_=J.target,z=(u,$1,O)=>Math.max($1,Math.min(O,u));_.y=z(_.y,-10,100);let S=L*q/2,w=L*P/2,T=_.y*V*A,d=_.y*V*Z;_.x=z(_.x,Math.max(X[0],U+360+S+T),Math.min(X[2],Y-360-S+T)),_.z=z(_.z,Math.max(X[1],D+360+w+d),Math.min(X[3],B-360-w+d));let f=L*0.65*V+500,t=Math.max(3600,f+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(t).add(_);let M1=($.top-$.bottom)/L,p=t+f+400;if(Math.abs($.zoom-M1)>0.0000000001||Math.abs($.far-p)>0.001)$.zoom=M1,$.far=p,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as I8 from"three";function m0($){let J=new I8.OrthographicCamera,X=new I8.Matrix4,U=new I8.Matrix4,D=new I8.Vector2,Y=new I8.Vector4,B={texture:null,crop:Y,drawn:!1,ceiling:1},Q=new Map,W=null,G="",A=!1,Z=!1,N=[0,0,0,0],V=[],M=new I8.Vector3;function q(R,L){let _=1/0,z=1/0,S=-1/0,w=-1/0;for(let T of V)for(let d=0;d<8;d++){M.set(d&1?T.max.x:T.min.x,d&2?T.max.y:T.min.y,d&4?T.max.z:T.min.z).applyMatrix4(U);let f=(M.x+1)/2*R,t=(M.y+1)/2*L;_=Math.min(_,f),z=Math.min(z,t),S=Math.max(S,f),w=Math.max(w,t)}return _=Math.max(N[0],Math.floor(_)-2),z=Math.max(N[1],Math.floor(z)-2),S=Math.min(N[2],Math.ceil(S)+2),w=Math.min(N[3],Math.ceil(w)+2),S>_&&w>z?[_,z,S-_,w-z]:null}function P(R){X.copy(U).multiply(R.matrixWorld).multiply(R.projectionMatrixInverse);let L=X.elements;Y.set(L[0],L[5],(1+L[12]-L[0])/2,(1+L[13]-L[5])/2)}return{get damageDraw(){return Boolean(B.damageDraw)},invalidate(){A=!1,V.length=0},damage(R){if(!A)return;for(let L of R)V.push(L.clone())},get scissored(){return N[2]-N[0]<(W?.width||0)||N[3]-N[1]<(W?.height||0)},release(){for(let R of Q.values())R.dispose();Q.clear(),W=null,G="",B.texture=null,A=!1},capture(R,L,_=1,z=4,S=0){if(R.updateMatrixWorld(),$.getDrawingBufferSize(D),_<1)D.set(Math.max(1,Math.round(D.x*_)),Math.max(1,Math.round(D.y*_)));z=Math.min(z,$.capabilities.maxSamples);let w=_+"/"+z;if(w!==G)G=w,A=!1,W=Q.get(G)||null;B.drawn=!1;let T=0.87,d=Math.ceil(D.y*(1/T-1)/2),f=S?Math.ceil(D.y*0.75):0,t=(R.top-R.bottom)/R.zoom/D.y,M1=S?Math.min(d+f,Math.max(d,Math.ceil(S/t))):0,p=D.x+2*Math.ceil(D.x*(1/T-1)/2),u=D.y+2*d+f;if(!W){W=new I8.WebGLRenderTarget(p,u,{minFilter:I8.LinearFilter,magFilter:I8.LinearFilter,generateMipmaps:!1,samples:z}),Q.set(G,W);for(let[c,G1]of Q)if(Q.size>2&&G1!==W)G1.dispose(),Q.delete(c)}else if(W.width!==p||W.height!==u)W.setSize(p,u),A=!1;if(A)P(R);if(A)Y.z=Math.round(Y.z*p)/p,Y.w=Math.round(Y.w*u)/u;let $1=Y.z*p,O=Y.w*u,m=$1+Y.x*p,J1=Math.min(u,O+Y.y*u+M1),y=16,n=!A||J.quaternion.angleTo(R.quaternion)>0.000001||Math.abs(Y.x*p/D.x-1)>0.00001||Math.abs(Y.y*u/D.y-1)>0.00001;if(n||$1<N[0]+(S&&N[0]>0?y:0)-0.001||O<N[1]-0.001||m>N[2]-(S&&N[2]<p?y:0)+0.001||J1>N[3]+0.001||O+Y.y*u>N[3]+0.001){J.copy(R),J.left*=p/D.x,J.right*=p/D.x;let c=R.top+R.bottom+f*(R.top-R.bottom)/D.y/R.zoom,G1=(R.top-R.bottom)*(D.y+2*d+f)/D.y/2;J.top=c/2+G1,J.bottom=c/2-G1,J.updateProjectionMatrix(),J.updateMatrixWorld(),U.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let R1=(p-D.x)/2,x1=Z&&n,y1=S?Math.min(u,2*d+D.y+M1):u;if(x1)N.splice(0,4,Math.max(0,R1-(S?y:0)),d,Math.min(p,R1+D.x+(S?y:0)),S?y1:d+D.y);else N.splice(0,4,0,0,p,y1);let N2=$.getRenderTarget();W.scissor.set(N[0],N[1],N[2]-N[0],N[3]-N[1]),W.scissorTest=x1,$.setRenderTarget(W);try{L(J)}finally{W.scissorTest=!1,W.scissor.set(0,0,p,u),$.setRenderTarget(N2)}A=!0,B.drawn=!0,V.length=0,P(R),Z=!0}else if(V.length){let c=q(p,u);if(V.length=0,c){let G1=$.getRenderTarget();W.scissor.set(...c),W.scissorTest=!0,$.setRenderTarget(W),B.damageDraw=!0;try{L(J)}finally{B.damageDraw=!1,W.scissorTest=!1,W.scissor.set(0,0,p,u),$.setRenderTarget(G1)}B.drawn=!0}Z=!1}else Z=!1;return B.texture=W.texture,B.ceiling=N[3]/u,B}}}import*as z2 from"three";import*as d0 from"three";var c0={"art/3d/campus-first.bin.gz":{revision:"32ea516582ae9d10",scale:0.06,sha:"67d4cd6b8fb4b3c8",source:"art/3d/catalog.json",triangles:29011},"art/3d/geography-first.webp":{revision:"196b61d0c6010a53",sha:"5616a4f74312468a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"85965cd9deb3eecf",sha:"381e8d171cccb149",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"333e2278e7405dc2",sha:"0cb1b29662bbbfe5",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"0e355544d0266bf1",sha:"3848968e363a1bb8",source:"art/tsinghua/terrain.dat"}};function N8($,J){let X=globalThis.campusEarly,U=X?.get($);if(U)return X.delete($),U;return fetch($,J)}function s3($){let J=c0[$]?.revision;return J?$+"?v="+J:$}function N3($){let J=s3($);return globalThis.campusEarly?.has(J)?J:null}function R3(){let $;return{promise:new Promise((X)=>{$=X}),open:$}}var l0=R3(),o0=R3(),n0=R3(),S3=l0.promise,S8=o0.promise,j6=n0.promise;function i0(){o0.open()}var J3=S8.then(()=>c8()),s0=R3(),M3=s0.promise.then(()=>c8());function r0(){s0.open()}function a0(){l0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function t0(){n0.open()}var c8=()=>j6.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function z6($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let X=URL.createObjectURL($);try{let U=new Image;return U.src=X,await U.decode(),U}finally{URL.revokeObjectURL(X)}}async function Q8($,{priority:J,cache:X,flipY:U=!1}={}){let D={...J&&{priority:J},...X&&{cache:X}},Y=await(J||X?fetch($,D):N8($));if(!Y.ok)throw Error($+" "+Y.status);let B=await z6(await Y.blob(),U),Q=new d0.Texture(B);return Q.flipY=U&&!(globalThis.ImageBitmap&&B instanceof ImageBitmap),Q.needsUpdate=!0,Q}import*as E8 from"three";function P3($,J,X,U){let D=X.reduce((M,q)=>M+q.position.length/3,0),Y=Object.fromEntries(Object.entries(U).map(([M,q])=>[M,new Float32Array(D*q)])),B=Object.fromEntries(Object.entries(Y).map(([M,q])=>[M,new E8.BufferAttribute(q,U[M])])),Q=()=>{let M=new E8.BufferGeometry;for(let[q,P]of Object.entries(B))M.setAttribute(q,P);return M},W=[],G=Y.position,A=new E8.Vector3,Z=0;for(let M of X){let q=M.position.length/3;for(let[_,z]of Object.entries(Y))z.set(M[_],Z*U[_]);let P=Q();P.setDrawRange(Z,q);let R=P.boundingBox=new E8.Box3;for(let _=Z;_<Z+q;_++)R.expandByPoint(A.fromArray(G,_*3));P.boundingSphere=R.getBoundingSphere(new E8.Sphere);let L=new E8.Mesh(P,J);$.add(L),W.push(L),Z+=q}let N=Q();N.boundingBox=W.reduce((M,q)=>M.union(q.geometry.boundingBox),new E8.Box3),N.boundingSphere=N.boundingBox.getBoundingSphere(new E8.Sphere);let V=new E8.Mesh(N,J);return V.visible=!1,$.add(V),{setWide(M){if(V.visible===M)return;V.visible=M;for(let q of W)q.visible=!M}}}var r3=null;function e0($){r3=$}function d8($,J){if(!r3){J();return}let X=!1,U=()=>{if(!X)X=!0,J()};r3($).then(U,U)}var l8=-1,j3=-0.5,$5=2.5;var J5="art/tsinghua/";async function L3($){return i2(J5+$+".json",{options:{cache:"no-cache"},fetcher:N8})}async function Z5(){await S8;let[$,J,X]=await Promise.all([i2(J5+"street-mesh.bin.gz",{read:"blob"}),L3("field-lines"),L3("oneway")]),U=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(U.length%7)throw Error("Incomplete regional pavement mesh");return{packed:U,lines:J,directions:X}}function K5($,J,X,U){let D=new z2.Group,Y=new Map,B=null,Q=!1,W=()=>new z2.BufferGeometry().setAttribute("position",new z2.Float32BufferAttribute([],3)),G=2,A={value:0},Z=new z2.Vector2,N=new z2.MeshBasicMaterial({color:14737102,side:z2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,transparent:!0,depthWrite:!1,blending:z2.CustomBlending,blendEquation:z2.AddEquation,blendSrc:z2.SrcAlphaFactor,blendDst:z2.OneMinusSrcAlphaFactor,blendSrcAlpha:z2.ZeroFactor,blendDstAlpha:z2.OneFactor});N.onBeforeCompile=(P)=>{P.uniforms.linePixel=A,P.vertexShader=P.vertexShader.replace("void main() {",`attribute vec3 across;uniform float linePixel;varying float vCover;
void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float hw=length(across),need=.5*${G.toFixed(2)}*linePixel;vCover=1.;
        if(hw>0. && hw<need){transformed+=across*(need/hw-1.);vCover=hw/need;}`),P.fragmentShader=P.fragmentShader.replace("void main() {",`varying float vCover;
void main() {`).replace("vec4 diffuseColor = vec4( diffuse, opacity );","vec4 diffuseColor = vec4( diffuse, opacity*vCover );")};let V=new z2.Mesh(W(),N);V.onBeforeRender=(P,R,L)=>{if(!L.isOrthographicCamera){A.value=0;return}let _=P.getRenderTarget(),z=_?_.height:P.getDrawingBufferSize(Z).y;A.value=(L.top-L.bottom)/L.zoom/Math.max(1,z)};let M=new z2.Mesh(W(),new z2.MeshBasicMaterial({color:16772013,side:z2.DoubleSide}));M.visible=!1,D.add(M),$.add(D,V),Promise.all([X,c8()]).then(([P])=>q(P)).catch((P)=>console.error("Regional streets",P));function q({packed:P,lines:R,directions:L}){let _=new z2.ShaderMaterial({uniforms:J.thematic,side:z2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${J8}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let T=0;T<P.length;T+=7){let d=P[T+6],f=Math.floor(P[T]/24000)+","+Math.floor(P[T+1]/24000);if(!Y.has(f))Y.set(f,{pos:[],kind:[]});let t=Y.get(f);for(let M1=0;M1<3;M1++){let p=P[T+M1*2]/100,u=P[T+M1*2+1]/100,$1=d===1?0.19:d===2?0.11:d===3?0.13:0.23+(d-4)*0.035;t.pos.push(p,J.height(p,u)+$1,u),t.kind.push(d)}}if(Y.size)B=P3(D,_,[...Y.values()].map((T)=>({position:T.pos,roadType:T.kind})),{position:3,roadType:1}),B.setWide(Q),D.traverse((T)=>{if(T.isMesh)T.renderOrder=j3});let z=[],S=[];for(let T of R)for(let d=1;d<T.length;d++){let O=function(m,J1){let y=f[0]+(t[0]-f[0])*m+p*J1,n=f[1]+(t[1]-f[1])*m+u*J1;return[y,J.height(y,n)+0.06,n]},f=T[d-1],t=T[d],M1=Math.hypot(t[0]-f[0],t[1]-f[1]);if(M1<0.01)continue;let p=(t[1]-f[1])*0.09/M1,u=(f[0]-t[0])*0.09/M1,$1=Math.ceil(M1/3);for(let m=0;m<$1;m++){let J1=m/$1,y=(m+1)/$1;for(let n of[O(J1,-1),O(y,-1),O(y,1),O(J1,-1),O(y,1),O(J1,1)])z.push(...n);for(let n of[-1,-1,1,-1,1,1])S.push(p*n,0,u*n)}}V.geometry.dispose(),V.geometry=new z2.BufferGeometry,V.geometry.setAttribute("position",new z2.Float32BufferAttribute(z,3)),V.geometry.setAttribute("across",new z2.Float32BufferAttribute(S,3));let w=[];for(let[T,d,f,t]of L)for(let[M1,p]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let u=T+M1*f-p*t,$1=d+M1*t+p*f;w.push(u,J.height(u,$1)+0.53,$1)}M.geometry.dispose(),M.geometry=new z2.BufferGeometry,M.geometry.setAttribute("position",new z2.Float32BufferAttribute(w,3)),U()}return{roads:D,sports:V,guide:M,setWide(P){Q=P,B?.setWide(P)}}}import*as _8 from"three";var X5=1.5;function k6($){let J=new DataView($),X=J.getInt32(0,!0),U=[],D=4;for(let Y=0;Y<X;Y++){let B=J.getUint16(D,!0),Q=J.getUint8(D+2),W=J.getUint8(D+3),G=J.getUint8(D+4),A=J.getUint8(D+5)/8;D+=6;let Z=J.getInt32(D,!0),N=J.getInt32(D+4,!0);D+=8;let V=[[Z/4,N/4]];for(let q=1;q<B;q++)Z+=J.getInt16(D,!0),N+=J.getInt16(D+2,!0),D+=4,V.push([Z/4,N/4]);let M=new Uint8Array($,D,B-1).slice();D+=B-1,U.push({points:V,cls:Q,lanes:W,oneway:G&1,layer:G>>1&7,over:G>>4&1,half:A,marks:M})}return U}async function Y5(){await S8;let $=await i2("art/environment/city-streets.bin.gz",{read:"blob"});return k6(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function Q5($,J,X,U,D,Y){let B={...U.thematic,viewport:{value:new _8.Vector2(1,1)},depthScale:{value:0.0001}},Q=new _8.ShaderMaterial({uniforms:B,side:_8.DoubleSide,vertexShader:`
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
      // Higher road classes, then bridges (OSM layer) over the roads they cross: an overpass is drawn
      // at grade but whole, its carriageway and paint running on over the road beneath.
      float cls=mod(meta.z,4.),layer=floor(mod(meta.z,32.)/4.);
      v.z+=.35+.04*(2.-cls)+.15*layer;
      gl_Position=projectionMatrix*v;
    }`,fragmentShader:`
    ${J8}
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
      // Overpasses drawn at grade (city_streets.py) run on over the ground, which has no street there.
      if(sd>0. && info.z<32.)discard;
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
      float lanes=info.x,oneway=info.y,cls=mod(info.z,4.);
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
    }`}),W=new _8.Mesh(new _8.BufferGeometry,Q);W.frustumCulled=!1,W.visible=!1;let G=new _8.Vector2;W.onBeforeRender=(Z,N,V)=>{Z.getDrawingBufferSize(G);let M=Z.getRenderTarget();if(M)G.set(M.width,M.height);B.viewport.value.copy(G),B.depthScale.value=0.2/Math.max(1,V.far-V.near)},$.add(W),Promise.all([D,c8()]).then(([Z])=>A(Z)).catch((Z)=>console.error("City streets",Z));function A(Z){let[N,V,M,q]=X,P=[],R=[],L=[],_=[],z=[];for(let w of Z){let T=[],d=[];for(let y=1;y<w.points.length;y++){let[n,c]=w.points[y-1],[G1,R1]=w.points[y],x1=Math.hypot(G1-n,R1-c),y1=Math.max(n,G1)>N-50&&Math.min(n,G1)<M+50&&Math.max(c,R1)>V-50&&Math.min(c,R1)<q+50,N2=Math.max(1,Math.ceil(x1/(y1?12:400)));for(let B2=y===1?0:1;B2<=N2;B2++)if(T.push([n+(G1-n)*B2/N2,c+(R1-c)*B2/N2]),B2>0)d.push(w.marks[y-1])}if(T.length<2)continue;let f=[0];for(let y=1;y<T.length;y++)f.push(f[y-1]+Math.hypot(T[y][0]-T[y-1][0],T[y][1]-T[y-1][1]));let t=T.map(([y,n])=>J(y,n)),M1=new Float32Array(T.length);for(let y=1;y<T.length;y++){let[n,c]=T[y-1],[G1,R1]=T[y],x1=f[y]-f[y-1],y1=Math.ceil(x1/3),N2=0;if(x1<60)for(let B2=1;B2<y1;B2++){let E2=B2/y1;N2=Math.max(N2,J(n+(G1-n)*E2,c+(R1-c)*E2)-(t[y-1]+(t[y]-t[y-1])*E2))}M1[y-1]=Math.max(M1[y-1],N2),M1[y]=Math.max(M1[y],N2)}let p=w.half,u=(y,n)=>{let c=n[0]-y[0],G1=n[1]-y[1],R1=Math.hypot(c,G1)||1;return[c/R1,G1/R1]},$1=u(T[0],T[1]),O=u(T.at(-2),T.at(-1)),m=[],J1=T.length-1;m.push([T[0][0]-$1[0]*p,T[0][1]-$1[1]*p,t[0]+M1[0],-$1[1],$1[0],-p]);for(let y=0;y<=J1;y++){let n=u(T[Math.max(0,y-1)],T[y===0?1:y]),c=u(T[y===J1?y-1:y],T[Math.min(J1,y+1)]),G1=-(n[1]+c[1]),R1=n[0]+c[0],x1=Math.hypot(G1,R1);if(x1<0.001)G1=-n[1],R1=n[0];else G1/=x1,R1/=x1;let y1=Math.max(0.5,G1*-n[1]+R1*n[0]);m.push([T[y][0],T[y][1],t[y]+M1[y],G1/y1,R1/y1,f[y]])}m.push([T[J1][0]+O[0]*p,T[J1][1]+O[1]*p,t[J1]+M1[J1],-O[1],O[0],f[J1]+p]);for(let y=1;y<m.length;y++){let n=y===1||y===m.length-1?0:d[y-2],c=P.length/3;for(let[G1,R1,x1,y1,N2,B2]of[m[y-1],m[y]])for(let E2 of[-1,1])P.push(G1,x1,R1),R.push(y1,N2),L.push(w.half,E2,B2,n),_.push(w.lanes,w.oneway,w.cls+4*w.layer+32*w.over);z.push(c,c+1,c+2,c+1,c+3,c+2)}}let S=W.geometry;S.setAttribute("position",new _8.Float32BufferAttribute(P,3)),S.setAttribute("miter",new _8.Float32BufferAttribute(R,2)),S.setAttribute("road",new _8.Float32BufferAttribute(L,4)),S.setAttribute("meta",new _8.Float32BufferAttribute(_,3)),S.setIndex(z),W.visible=!0,Y()}return{mesh:W}}import*as p1 from"three";function w6($,J,X,U,D){let Y=document.createElement("canvas");Y.width=Y.height=$*2;let B=Y.getContext("2d");if(!B)return"none";B.scale(2,2),B.lineCap="round";let Q=X==="rain"||X==="mixed"||X==="hail",W=Q?J?14800:10500:J?22500:16500,G=Math.round($*$*U/W),A=Math.ceil(Math.sqrt(G)),Z=Math.ceil(G/A);for(let N=0;N<G;N++){let V=(N%A+0.09+Math.random()*0.82)*$/A,M=(Math.floor(N/A)+0.12+Math.random()*0.7)*$/Z,q=0.65+Math.random()*0.35;if(B.globalAlpha=q,B.beginPath(),X==="rain"||Q&&N%3!==0){let P=(J?10:6)*q;B.moveTo(V,M),B.lineTo(V+P*0.16,M+P),B.lineWidth=J?1.1:0.9,B.strokeStyle=J?"#eaf3f986":D?"#bdd6e85c":"#cbdce672",B.stroke()}else B.arc(V,M,(X==="grains"||X==="hail"?1.1:J?1.9:1.25)*q,0,2*Math.PI),B.fillStyle=J?"#fffef0ec":"#dfecf5bb",B.fill()}return"url("+Y.toDataURL()+")"}function B5($,J){let X=$.querySelector(".sky-wash"),U=matchMedia("(prefers-reduced-motion: reduce)"),D=new Map,Y="clear",B=!1,Q=!1,W=!0;function G(){let{particles:A,rain:Z,snow:N}=Z3[Y],V=W&&!B&&!document.hidden&&!U.matches&&A&&$.isConnected;if(V){let M=Y+(Q?"-night":"");if(J.dataset.tile!==M){if(!D.has(M))D.set(M,[331,463].map((R,L)=>w6(R,L===1,A,(A==="rain"?0.75:0.45)+3.6*Math.max(Z*Z,N*N),Q)));let[q,P]=D.get(M);J.style.setProperty("--far-particles",q),J.style.setProperty("--near-particles",P),J.dataset.tile=M,J.dataset.weather=["rain","hail"].includes(A)?"rain":"snow",J.dataset.heavy=String(N>0.8)}}J.hidden=!V}return document.addEventListener("visibilitychange",G),U.addEventListener("change",G),{update(A,Z,N,V){Y=A,Q=Z<0.35,W=V,X.hidden=!V;let M=Z3[A],q=M.cloud>0.3||M.haze>0.7||M.snow>0.15||M.rain>0.25,P=(z,S,w)=>{return z=Math.min(1,Math.max(0,(z-S)/(w-S))),z*z*(3-2*z)},R=1-P(N,4,16),L=1-P(N,-4,0.5),_=1-P(N,-9,-4);X.dataset.tone=q&&!Q?M.snow>0.15?"snow":M.haze>0.7?"fog":M.rain>0.25?"rain":"cloud":"sky";for(let[z,S]of[["--golden",R],["--blue",L],["--night",q?1:_]])X.style.setProperty(z,S.toFixed(3));G()},suspend(){B=!0,G()},resume(){B=!1,G()}}}var p2=p1.MathUtils.smoothstep,g6={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},v6=new p1.Vector3;function H5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function V5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var X3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function x6($){let J=i3($),{alt:X}=$,U=1+0.6*(1-p2(X,2,12))*(1-p2(-X,1.5,7));if(U>1){for(let N of["sky","ground"])J[N]=J[N].map((V)=>V*U);J.beam=J.beam.map((N)=>N*(1+(U-1)*0.5))}let D=p2(X,3,14);if(D<=0)return W5(J,$);let Y=i3({...$,alt:Math.max(X,55),daylight:1}),B=X3(J.beam),Q=X3(Y.beam);if(B>0.0001&&Q>0.0001)J.beam=J.beam.map((N,V)=>N+(Y.beam[V]*B/Q-N)*0.85*D);let W=(N)=>X3(N.beam)*Math.max(0,Math.sin(X*Math.PI/180))+X3(N.sky),G=Math.max(0,Math.sin(55*Math.PI/180)),A=X3(Y.beam)*G+X3(Y.sky),Z=1+(Math.min(1.25,Math.max(1,Math.sqrt(A/Math.max(0.05,W(J)))))-1)*D;for(let N of["beam","sky","ground"])J[N]=J[N].map((V)=>V*Z);return W5(J,$)}var U3=($,J,X)=>$.map((U,D)=>U+(J[D]-U)*X);function W5($,{alt:J,cloud:X,rain:U,snow:D,haze:Y}){let B=Math.max(0,1-X*1.6)*Math.max(0,1-U*2)*Math.max(0,1-D*2)*(1-0.5*Y),Q=p2(J,-8,-3.5)*(1-p2(J,9,22))*B;if(Q<=0)return $;let W=Math.min(1,Math.max(0,(J-0.5)/14)),G=[1,0.56+0.35*W,0.27+0.5*W**1.3],A=X3(G),Z=(1+0.32*p2(J,0,8))*p2(J,-1,3)*(1-X*0.94),N=G.map((q)=>q/A*Z),V=U3(U3([0.32,0.42,0.64],[0.44,0.46,0.55],p2(J,-2.5,0.5)),[0.36,0.41,0.52],p2(J,1,6)),M=V.map((q,P)=>q*[0.66,0.63,0.55][P]+N[P]*0.2*[1,0.93,0.8][P]);return{beam:U3($.beam,N,Q),sky:U3($.sky,V,Q),ground:U3($.ground,M,Q)}}function b6({alt:$,cloud:J,rain:X,snow:U,haze:D}){let Y=Math.max(0,1-J*1.6)*Math.max(0,1-X*2)*Math.max(0,1-U*2),B=p2($,-3.5,0.5)*(1-p2($,7,18))*Y*(1+0.6*D);return U3([1,0.55,0.3],[1,0.78,0.52],p2($,-2,10)).map((Q)=>Q*B*(0.1+0.06*(1-p2($,2,9))))}function M5($,J,X,U,D,Y,B,Q,W){let G=B5(Q("view"),Q("precipitation")),A=C3(),Z=A.date,N=A.minutes,V="clear",M=!0,q=!0,P=!0,R=null,L,_=null,z=0,S=!0,w=0,T=null,d=!1,f="campus-weather-beijing-v2";try{let Y1=JSON.parse(localStorage.getItem(f));if(Y1)T=t3(Y1)}catch{}let t=39.992,M1=116.304,p="",u,$1,O="",m=-1,J1=new p1.Color,y=new p1.Color(2898514),n=new p1.Color(15197654),c=new p1.Color(11197178),G1=new p1.Color(14411241),R1=new p1.Color(13547952),x1=new p1.Color(14861988),y1=new p1.Color(4874902),N2=new p1.Color,B2=()=>Math.min(m2().shadowSize,J.capabilities.maxTextureSize),E2=B2(),u1=new p1.WebGLRenderTarget(E2,E2,{minFilter:p1.NearestFilter,magFilter:p1.NearestFilter,generateMipmaps:!1}),I1=new p1.OrthographicCamera;I1.layers.set(2);let x=new p1.MeshDepthMaterial({depthPacking:p1.RGBADepthPacking,side:p1.DoubleSide}),w1=f0(J,T1,x);B8(()=>{P=!0,Y()});let b1=new p1.Color(16777215),v1=new p1.Vector3(760,0,-900),K2=new p1.DataTexture(new Uint8Array([255,255,255,255]),1,1);K2.needsUpdate=!0;let X2=Q("view").querySelector(".sky-wash"),B1,l1=[],i1=[],J2=0,M2=1,e=!1,X1="",F1,f1=new p1.Vector3;for(let Y1 of[U.bounds[0],U.bounds[2]])for(let _1 of[U.bounds[1],U.bounds[3]])for(let O2 of[-20,150])l1.push(new p1.Vector3(Y1,O2,_1));T1.envShadow.value=u1.texture,T1.envMapSize.value=E2,T1.envShadowNear.value=K2;let Z2=new p1.OrthographicCamera;Z2.layers.set(2);let Y2=()=>m2().shadowSize>=2048?Math.min(m2().shadowSize,J.capabilities.maxTextureSize):0,$2=null,H="",I=0,b=!1,H1=[],Q1=200,r=new p1.Matrix4,D1=0,s=0,o1=250,S1=[],A1=!1,U1=!1,H2=!1,E=0,k="",h=new p1.Scene,C=new p1.OrthographicCamera(-1,1,1,-1,0,1),g=new p1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});h.add(new p1.Mesh(new p1.PlaneGeometry(2,2),g)),h.children[0].frustumCulled=!1;function V1(Y1,_1){if(!A1){for(let A2=S1.length-1;A2>=0;A2--)if(S1[A2].into===Y1)S1[A2].staging.dispose(),S1.splice(A2,1);_1(Y1);return}let O2=S1.find((A2)=>A2.into===Y1);if(!O2)O2={into:Y1,staging:new p1.WebGLRenderTarget(Y1.width,Y1.height,{minFilter:p1.NearestFilter,magFilter:p1.NearestFilter,generateMipmaps:!1})},S1.push(O2);O2.elapsed=0,O2.last=void 0,_1(O2.staging)}function P1(){if(!S1.length)return;let Y1=performance.now(),_1=J.getRenderTarget(),O2=J.autoClear;J.autoClear=!1;for(let A2=S1.length-1;A2>=0;A2--){let _2=S1[A2];_2.elapsed=(_2.elapsed||0)+(_2.last===void 0?0:Math.min(50,Math.max(0,Y1-_2.last))),_2.last=Y1;let S2=Math.min(1,_2.elapsed/o1);if(g.uniforms.source.value=_2.staging.texture,g.uniforms.level.value=S2,J.setRenderTarget(_2.into),J.render(h,C),S2>=1)_2.staging.dispose(),S1.splice(A2,1)}if(J.setRenderTarget(_1),J.autoClear=O2,S1.length&&!E)E=requestAnimationFrame(()=>{E=0,Y()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:S1.length,near:H,region:X1,texel:T1.envShadowTexel.value,fade:T1.envNearInfo.value.w});let Z1=new p1.Vector3,l=new p1.Vector3,q1=new p1.Vector3,N1=new p1.Vector3;B8(()=>{let Y1=Y2();if($2&&$2.width!==Y1)$2.dispose(),$2=null,H="",T1.envNearInfo.value.z=0,T1.envShadowNear.value=K2,Y();let _1=B2();if(_1===u1.width)return;u1.setSize(_1,_1),T1.envMapSize.value=_1,P=!0,Y()});let j1=null;function C1(){j1??=S8.then(()=>Q8("art/environment/lamps.webp")).then((Y1)=>{Y1.format=p1.RedFormat,T1.envLampMap.value=Y1,Y()},(Y1)=>{j1=null,console.warn("Lamp map",Y1)})}let[m1,W1,n1,F2]=U.bounds;T1.envLampBounds.value.set(m1,W1,n1-m1,F2-W1);let z1=new p1.BufferGeometry;z1.setAttribute("position",new p1.Float32BufferAttribute(U.lamps.flatMap(([Y1,_1])=>[Y1,D(Y1,_1)+5.2,_1]),3));let I2=new p1.Points(z1,new p1.ShaderMaterial({uniforms:T1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.5+projectionMatrix[1][1]*220.,2.5,9.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.72,.44),vec3(1.,.94,.79),core),envDark*(1.-.72*smoothstep(350.,1800.,envSpan))*(.70*core+.26*glow));}"}));$.add(I2);function P2(){$1=a3(Z,N,t,M1);let Y1=Z+" "+t.toFixed(3)+" "+M1.toFixed(3);if(Y1!==p)p=Y1,u=N5(Z,t,M1),Q("env-transit").textContent="太阳正午 "+K3(u[2])+"　高度 "+a3(Z,u[2],t,M1).apparent.toFixed(1)+"°";let _1=$1.apparent,O2=p2(_1,-8,5),A2=1-p2(_1,1,29),_2=Z3[V],S2=_??_2.cloud,w2=_2.rain,l2=_2.snow,e2=_2.haze;if(R){let Q2=p2(performance.now()-R.start,0,6000);if(S2=p1.MathUtils.lerp(R.from.x,S2,Q2),w2=p1.MathUtils.lerp(R.from.y,w2,Q2),l2=p1.MathUtils.lerp(R.from.z,l2,Q2),e2=p1.MathUtils.lerp(R.from.w,e2,Q2),clearTimeout(L),Q2<1&&W()&&!document.hidden)L=setTimeout(P2,450);else R=null}if(S&&Number.isFinite(T?.bearing)&&Number.isFinite(T.wind)){let Q2=T.bearing*Math.PI/180;T1.envWind.value.set(-Math.sin(Q2),Math.cos(Q2),T.wind)}else T1.envWind.value.set(0.86,0.51,2.5);let A8=p2(_1,4,35),F=(Date.parse(Z+"T12:00Z")-Date.parse(Z.slice(0,4)+"-01-01T12:00Z"))/86400000+1,v=F>=355||F<=46;T1.envIce.value=Number(v||!S&&V==="heavySnow");let o=x6({alt:_1,cloud:S2,rain:w2,snow:l2,haze:e2,day:F,twilight:O2,daylight:A8});T1.envSun.value.fromArray($1.direction),T1.envBeam.value.fromArray(o.beam),T1.envSky.value.fromArray(o.sky),T1.envGround.value.fromArray(o.ground),T1.envGlow.value.fromArray(b6({alt:_1,cloud:S2,rain:w2,snow:l2,haze:e2}));let a=p2(_1,-6,-1.5)*(1-p2(_1,2,9))*(1-S2*0.82)*(1-e2*0.6);if(T1.envSky.value.x+=0.045*a,T1.envSky.value.y+=0.012*a,T1.envDark.value=1-p2(_1,-6,-0.5),T1.envDark.value>0.01)C1();let g1=1-p2(_1,-9,-2);if(g1>0)for(let[Q2,F8]of[["envSky",[0.6,0.62,0.66]],["envGround",[0.58,0.58,0.6]]])T1[Q2].value.set(...T1[Q2].value.toArray().map((P8,h2)=>P8*(1-(1-F8[h2])*g1)));G.update(V,O2,_1,q),Q("view").parentElement.classList.toggle("night-ui",q&&_1<-1.5),T1.envWeather.value.set(S2,w2,l2,e2);let k1=(Date.parse(Z+"T12:00Z")-Date.parse(Z.slice(0,4)+"-01-01T12:00Z"))/86400000+1,c1=p2(k1,68,114)*(1-p2(k1,285,325)),C2=p2(k1,64,90)*(1-p2(k1,99,135)),e1=p2(k1,245,295)*(1-p2(k1,306,331));T1.envPhenology.value.set(c1,C2,e1,1-c1),X.season(c1,k1),J1.copy(y).lerp(c,O2).lerp(R1,a*0.53).lerp(G1,S2*0.8*O2);let U2=Math.max(0,1-S2*1.6)*Math.max(0,1-w2*2)*Math.max(0,1-l2*2)*(1-0.5*e2);if(U2>0)N2.copy(y).lerp(y1,p2(_1,-9,-4)).lerp(x1,p2(_1,-4,0.5)).lerp(c,p2(_1,8,22)).lerp(G1,S2*0.8*O2),J1.lerp(N2,U2);$.background=q?J1:n,T1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),I2.visible=q&&T1.envDark.value>0.04,Q("env-date-value").textContent=Z,Q("env-time-value").textContent=K3(N),Q("env-date").value=Z,Q("env-time").value=K3(N),Q("env-slider").value=N,Q("env-weather").value=S?"auto":V;for(let Q2 of document.querySelectorAll("#env-weather-chips button"))Q2.setAttribute("aria-pressed",String(Q2.dataset.value===(S?"auto":V)));Q("env-slider").style.setProperty("--progress",N/1439*100+"%"),Q("env-live").setAttribute("aria-pressed",String(M)),Q("env-sun").textContent="太阳高度 "+$1.apparent.toFixed(1)+"°　方位 "+$1.azimuth.toFixed(1)+"°",Q("env-events").textContent="日出 "+K3(u[0])+"　日落 "+K3(u[1]),Q("env-shadow-length").textContent=_1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(_1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let b2=q?Math.min(1,0.6+0.4*O2):1;if(m!==b2)m=b2,$.traverse((Q2)=>{if(Q2.material?.isMeshBasicMaterial)Q2.material.userData.dayColor??=Q2.material.color.clone(),Q2.material.color.copy(Q2.material.userData.dayColor).multiplyScalar(b2**2)});let T2=[Z,N,Math.round(M1*10),Math.round(t*10),c1,q].join("/");P=P||T2!==O,O=T2,Y()}function D2(Y1=!1){let _1=q&&$1.apparent>0;if(Y1){if(P||b||U1||S1.length||_1&&X.version!==I)Y();return}T1.envShadowOn.value=_1?1:0;let O2=q&&m2().ambientOcclusion&&i1.length>0&&J2<=1280;T1.envAO.value=O2&&e?M2:0,A1=!1;let A2=!H2||performance.now()-D1>Q1&&!P;if(_1&&X.version!==I)if(I=X.version,A1=A2,T1.envNearInfo.value.z>0)H="";else b=!0;if(U1&&!P)U1=!1,A1=A2,P=b=!0;else if(P)U1=!1;if((P||b)&&(_1||O2)){let _2=P;if(P=!1,b=!1,O2&&_2){let S2=A1&&e;w1.render($,i1,1024,S2?V1:void 0),e=!0,T1.envAO.value=M2}if(_1)t1(),H=""}if(_1)s1();else T1.envNearInfo.value.z=0;A1=!1,P1()}function j2(Y1,_1){let{background:O2,overrideMaterial:A2}=$,_2=J.getRenderTarget();$.background=b1,$.overrideMaterial=x;let S2=X.group;if(S2)S2.visible=!1;if(J.setRenderTarget(Y1),J.render($,_1),S2)S2.visible=!0;$.overrideMaterial=A2;let w2=T1.envShadow.value,l2=T1.envShadowNear.value;T1.envShadow.value=K2,T1.envShadowNear.value=K2,X.renderShadow?.(J,$,_1),T1.envShadow.value=w2,T1.envShadowNear.value=l2,J.setRenderTarget(_2),$.background=O2}function s1(){let Y1=Y2(),_1=1/0,O2=-1/0,A2=1/0,_2=-1/0;for(let v of H1)Z1.copy(v).applyMatrix4(I1.matrixWorldInverse),_1=Math.min(_1,Z1.x),O2=Math.max(O2,Z1.x),A2=Math.min(A2,Z1.y),_2=Math.max(_2,Z1.y);let S2=H1.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(O2-_1,_2-A2)))):1/0,w2=Y1>0?S2/Y1/T1.envShadowTexel.value:1;if(w2>=0.75){T1.envNearInfo.value.z=0;return}T1.envNearInfo.value.w=p2(Math.log(0.75/w2),0,Math.log(1.875));let l2=S2/8,e2=Math.round((_1+O2)/2/l2)*l2,A8=Math.round((A2+_2)/2/l2)*l2,F=S2+"/"+e2+"/"+A8;if(F!==H||!$2){let v=F===k&&$2;if(!$2)$2=new p1.WebGLRenderTarget(Y1,Y1,{minFilter:p1.NearestFilter,magFilter:p1.NearestFilter,generateMipmaps:!1});H=k=F,Z2.position.copy(I1.position),Z2.quaternion.copy(I1.quaternion),Z2.updateMatrixWorld(),Object.assign(Z2,{left:e2-S2/2,right:e2+S2/2,bottom:A8-S2/2,top:A8+S2/2,near:I1.near,far:I1.far}),Z2.updateProjectionMatrix(),T1.envNearMatrix.value.multiplyMatrices(Z2.projectionMatrix,Z2.matrixWorldInverse),T1.envShadowNear.value=K2,T1.envNearInfo.value.z=0;let o=A1;A1=A1&&Boolean(v),V1($2,(a)=>j2(a,Z2)),A1=o,T1.envShadowNear.value=$2.texture,T1.envNearInfo.value.x=Y1}T1.envNearInfo.value.z=1}function t1(){f1.copy(T1.envSun.value),I1.position.copy(v1).addScaledVector(T1.envSun.value,6200),I1.lookAt(v1),I1.updateMatrixWorld();let Y1=new p1.Box3().setFromPoints((i1.length?i1:l1).map((_2)=>_2.clone().applyMatrix4(I1.matrixWorldInverse))),_1=Math.max(Y1.max.x-Y1.min.x,Y1.max.y-Y1.min.y,1)*1.01/u1.width+4/u1.width,O2=Math.floor((Y1.min.x-2)/_1)*_1,A2=Math.floor((Y1.min.y-2)/_1)*_1;Object.assign(I1,{left:O2,right:O2+_1*u1.width,bottom:A2,top:A2+_1*u1.height,near:Math.max(0.1,-Y1.max.z-5),far:-Y1.min.z+5}),I1.updateProjectionMatrix(),T1.envShadowMatrix.value.multiplyMatrices(I1.projectionMatrix,I1.matrixWorldInverse),T1.envShadowTexel.value=(I1.right-I1.left)/u1.width,V1(u1,(_2)=>j2(_2,I1))}function k2(){clearTimeout(L),R=null,z++,d=!1,_=null,Q("env-report").replaceChildren(),Q("weather-details").hidden=!0}function c2(){M=!1,P2(),B()}Q("env-date").onchange=(Y1)=>{if(H5(Y1.target.value))Z=Y1.target.value;c2()},Q("env-time").onchange=(Y1)=>{let _1=V5(Y1.target.value);if(_1!==null)N=_1;c2()},Q("env-slider").oninput=(Y1)=>{N=Number(Y1.target.value),c2()},Q("env-weather").onchange=(Y1)=>{if(k2(),S=Y1.target.value==="auto",S)w=0,x2();else V=Y1.target.value;P2(),B()},Q("env-presets").onchange=(Y1)=>{if(Y1.target.value)Z=Z.slice(0,4)+"-"+g6[Y1.target.value],Y1.target.value="",c2()},Q("env-live").onclick=()=>{if(M=!M,M)({date:Z,minutes:N}=C3());P2(),B()},Q("env-noon").onclick=()=>{N=u[2],c2()},Q("env-night").onclick=()=>{N=1260,c2()};function H8(Y1=""){let _1=Q("env-report");if(!T){_1.textContent=Y1;return}V=T.key,_=T.cloud,Q("weather-readings").replaceChildren(...T.measurements.flatMap(([_2,S2,w2])=>{let l2=document.createElement("dt"),e2=document.createElement("dd");return l2.textContent=_2,e2.textContent=S2+w2,[l2,e2]})),Q("weather-details").hidden=!1;let A2=document.createElement("a");A2.href="https://open-meteo.com/en/docs",A2.target="_blank",A2.rel="noreferrer",A2.textContent="Open-Meteo",_1.replaceChildren(A2," · 校园网格 "+T.time.replace("T"," ")+" · "+T.label+" · "+T.temperature+" °C"+(Y1?" · "+Y1:""))}async function x2(){if(!S||!W()||document.hidden||d||Date.now()<w)return;d=!0;let Y1=++z;H8(T?"更新中":"正在读取校园网格天气…");try{let _1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),O2=await fetch("https://api.open-meteo.com/v1/forecast?"+_1,{signal:AbortSignal.timeout(9000)});if(!O2.ok)throw Error("weather");let{current:A2}=await O2.json();if(Y1!==z)return;let _2=t3(A2);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(_2.key!==V||Math.abs(_2.cloud-(_??Z3[V].cloud))>0.03))R={from:T1.envWeather.value.clone(),start:performance.now()};T=_2;try{localStorage.setItem(f,JSON.stringify(A2))}catch{}w=Date.now()+900000,H8(),P2()}catch{if(Y1!==z)return;w=Date.now()+120000,H8(T?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(Y1===z)d=!1}}Q("env-grid").onclick=()=>{k2(),S=!0,w=0,x2(),P2(),B()};let y2=Q("env-button"),f2=Q("env-panel");function G8(Y1){k3(f2,y2,Y1)}y2.onclick=()=>G8(y2.getAttribute("aria-expanded")!=="true"),y2.addEventListener("keydown",(Y1)=>{if(Y1.key==="Escape")G8(!1)}),Q("view").parentElement.addEventListener("pointerdown",(Y1)=>{if(!f2.hidden&&!f2.contains(Y1.target)&&!y2.contains(Y1.target)&&!(z3()&&Y1.target.closest("#orbit-canvas,#pins"))&&!Y1.target.closest(".zoom,.orientation"))G8(!1)}),f2.addEventListener("keydown",(Y1)=>{if(Y1.key==="Escape")G8(!1),y2.focus()});let z8=()=>{if(!W()||document.hidden)return;if(x2(),!M)return;let Y1=C3();if(Y1.date!==Z||Y1.minutes!==N)({date:Z,minutes:N}=Y1),P2()};return setInterval(z8,1e4),document.addEventListener("visibilitychange",z8),P2(),{renderShadow:D2,suspend(){G.suspend(),clearTimeout(L),R=null},resume(){G.resume()},invalidate(){P=!0,m=-1,P2()},recast(){U1=!0,m=-1,P2()},motion(Y1){H2=Y1},focus(Y1,_1){if(!r.equals(_1.matrixWorld)||_1.zoom!==s)r.copy(_1.matrixWorld),s=_1.zoom,D1=performance.now();if(X2.dataset.tone==="sky"&&$1.apparent<16&&$1.apparent>-9){let a=Math.atan2(_1.position.x-Y1.x,_1.position.z-Y1.z),g1=Math.cos(a)*T1.envSun.value.x-Math.sin(a)*T1.envSun.value.z,k1=Math.round(50+g1*64);if(k1!==B1)B1=k1,X2.style.setProperty("--sun-side",k1+"%")}let O2=(_1.right-_1.left)/_1.zoom,A2=(_1.top-_1.bottom)/_1.zoom;if(T1.envSpan.value=A2,H1.length=0,_1.matrixWorld.extractBasis(l,q1,N1),N1.negate(),N1.y<-0.05)for(let a of[_1.left,_1.right])for(let g1 of[_1.top,_1.bottom])for(let k1 of[-4,30]){let c1=Z1.copy(_1.position).addScaledVector(l,a/_1.zoom).addScaledVector(q1,g1/_1.zoom);H1.push(c1.clone().addScaledVector(N1,(Y1.y+k1-c1.y)/N1.y))}let _2=1/Math.max(0.33,(_1.position.y-Y1.y)/_1.position.distanceTo(Y1)),S2=Math.max(O2,A2*_2)+Math.min(1100,150/Math.max(0.07,T1.envSun.value.y)),w2=[320,640,1280,2560].find((a)=>a>=S2),l2=Math.min(1,Math.max(0,Math.log(S2/400)/Math.log(3.2)));M2=1-l2*l2*(3-2*l2);let e2=w2?Math.round(Y1.x/(w2*0.75))*w2*0.75:0,A8=w2?Math.round(Y1.z/(w2*0.75))*w2*0.75:0,F=[w2,e2,A8].join("/");if(F!==X1){if(X1=F,P=!0,e=!1,i1.length=0,J2=w2||0,w2)for(let a of[-w2,w2])for(let g1 of[-w2,w2])for(let k1 of[-20,150])i1.push(new p1.Vector3(e2+a,k1,A8+g1))}T1.envFocus.value.copy(Y1),T1.envEye.value.copy(v6.subVectors(Y1,_1.position).normalize());let v=39.992-Y1.z/111034.48,o=116.304+Y1.x/85403.82;if(Math.max(Math.abs(v-t),Math.abs(o-M1))>=0.0001)t=v,M1=o,P2(),clearTimeout(F1),F1=setTimeout(()=>{if(q&&$1.apparent>0&&f1.angleTo(T1.envSun.value)>0.0004)P=!0,Y()},180)},physical(Y1){q=Y1,T1.envPhysical.value=Number(Y1),P=!0,P2()},write(Y1){if(!M)Y1.set("date",Z),Y1.set("time",K3(N));if(!S)Y1.set("weather",V);if(!S&&_!==null)Y1.set("cloud",_)},restore(Y1){let _1=S;k2();let O2=Number(Y1.get("cloud"));if(Y1.has("cloud")&&Number.isFinite(O2)&&O2>=0&&O2<=1)_=O2;let A2=V5(Y1.get("time")),_2=H5(Y1.get("date"))?Y1.get("date"):null;if(M=A2===null&&!_2,{date:Z,minutes:N}=C3(),_2)Z=_2;if(A2!==null)N=A2;if(S=!Object.hasOwn(Z3,Y1.get("weather")),V=S?T?.key||"clear":Y1.get("weather"),S){if(_=T?.cloud??null,!_1)w=0;H8(T?"":Date.now()<w?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),x2()}P2()}}}import*as G2 from"three";function U5($,J){let X=new Int16Array(J);if(X.length!==$.cols*$.rows)throw Error("Terrain dimensions");for(let W=1;W<$.cols;W++)X[W]+=X[W-1];for(let W=1,G=$.cols;W<$.rows;W++)for(let A=0;A<$.cols;A++,G++)X[G]+=X[G-$.cols]+(A?X[G-1]-X[G-$.cols-1]:0);let[U,D]=$.bounds,Y=$.step,B=(W,G,A)=>Math.max(G,Math.min(A,W));function Q(W,G){let A=B((W-U)/Y,0,$.cols-1.00001),Z=B((G-D)/Y,0,$.rows-1.00001),N=Math.floor(A),V=Math.floor(Z),M=V*$.cols+N,q=A-N,P=Z-V;if(q+P<=1)return(X[M]+(X[M+1]-X[M])*q+(X[M+$.cols]-X[M])*P)/100;let R=M+$.cols+1;return(X[R]+(X[R-1]-X[R])*(1-q)+(X[R-$.cols]-X[R])*(1-P))/100}return{h:X,height:Q}}import*as e3 from"three";var G5=new Map;function w3($){let J=G5.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=Q8("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((X)=>{return X.anisotropy=8,X}).catch((X)=>{throw J.retryAt=Date.now()+30000,X}),G5.set($,J);return J.promise}var $0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function D5(){T1.envTier.value=m2().surfaceDetail?G3.indexOf(Z8.tier):0}D5();B8(D5);function I5($=m2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var f6=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],y6=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],_5={materialInfo:{value:f6.map(($)=>new e3.Vector4(...$))},materialMean:{value:y6.map(($)=>new e3.Vector4(...$))}},A5=`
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
`;import*as V2 from"three";async function J0($="art/3d/"){let J=(x,w1)=>i2($+x,{read:w1,fetcher:N8}),X=new V2.TextureLoader,U=["geography","sinolc"].map((x)=>N3($+x+"-first.webp")||$+x+".webp"),D=(x)=>j8((w1)=>Q8(x,w1?{cache:"reload"}:void 0)),Y=$==="art/tsinghua/",[B,Q,W,G,A,Z,N,V]=await Promise.all([J("geography.json","json"),i2(s3($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:N8}),...U.map(D),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((x)=>D($+x)),Y?D($+"ground-extent.png"):null]),M=new V2.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(M.needsUpdate=!0,V)V.format=V2.RedFormat,V.flipY=!1,V.generateMipmaps=!1,V.minFilter=V2.LinearFilter,V.magFilter=V2.LinearFilter,V.needsUpdate=!0;let q=()=>{},P=new Set;function R(x,w1,b1=!1){if(P.has(x))return;P.add(x),X.load($+w1,(v1)=>{if(v1.flipY=!1,v1.generateMipmaps=!1,v1.minFilter=V2.NearestFilter,v1.magFilter=V2.NearestFilter,b1)v1.format=V2.RedFormat;v1.needsUpdate=!0,O[x].value=v1,q()},void 0,()=>P.delete(x))}let{h:L,height:_}=U5(B,Q),[z,S,w,T]=B.bounds,d=B.step,f=new Float32Array(L.length*3);for(let x=0;x<B.rows;x++)for(let w1=0;w1<B.cols;w1++){let b1=x*B.cols+w1;f[3*b1]=z+d*w1,f[3*b1+1]=L[b1]/100,f[3*b1+2]=S+d*x}let t=new V2.BufferAttribute(f,3),M1=new Int16Array(L.length*3);for(let x=0;x<B.rows;x++)for(let w1=0;w1<B.cols;w1++){let b1=x*B.cols+w1,v1=w1>0?b1-1:b1,K2=w1<B.cols-1?b1+1:b1,X2=x>0?b1-B.cols:b1,B1=x<B.rows-1?b1+B.cols:b1,l1=(L[v1]-L[K2])/(100*d*(K2-v1||1)),i1=(L[X2]-L[B1])/(100*d*((B1-X2)/B.cols||1)),J2=Math.hypot(l1,1,i1);M1[3*b1]=Math.round(l1/J2*32767),M1[3*b1+1]=Math.round(32767/J2),M1[3*b1+2]=Math.round(i1/J2*32767)}let p=new V2.BufferAttribute(M1,3,!0);for(let x of[G,A,Z,N])x.format=V2.RedFormat;for(let x of[W,G,A,Z,N])x.flipY=!1,x.generateMipmaps=!1,x.minFilter=V2.NearestFilter,x.magFilter=V2.NearestFilter,x.needsUpdate=!0;if(U.some((x)=>x.includes("-first.webp")))J3.then(()=>Promise.all(["geography","sinolc"].map((x)=>D($+x+".webp")))).then(([x,w1])=>{w1.format=V2.RedFormat;for(let b1 of[x,w1])b1.flipY=!1,b1.generateMipmaps=!1,b1.minFilter=V2.NearestFilter,b1.magFilter=V2.NearestFilter,b1.needsUpdate=!0;O.cover.value.dispose(),O.sino.value.dispose(),O.cover.value=x,O.sino.value=w1,q()},(x)=>console.warn("Full class rasters",$,x));let u=!1,$1=!1,O={...T1,lawnField:{value:M},lawnReady:{value:0},sportCover:{value:N},sportGrain:{value:M},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:M},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new V2.Vector3(1,1,1))},sceneClass:{value:Z},sino:{value:G},evidence:{value:A},compareWater:{value:!1},satellite:{value:M},baseline:{value:0},outlines:{value:!0},cover:{value:W},chm:{value:M},bounds:{value:new V2.Vector4(z,S,w-z,T-S)},base:{value:B.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:V||M}},m=$==="art/tsinghua/"?{REGIONAL:1}:{},J1=new V2.ShaderMaterial({uniforms:O,defines:m,vertexShader:`
    uniform vec4 bounds;varying vec3 ground,smoothNormal;varying vec2 mapUV;
    void main(){ground=position;smoothNormal=normal;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${J8}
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
      // Screen pixel in 2 m sports-cover cells (taken here, outside the branches below: derivatives
      // need uniform control flow). It sets the width of the antialiased class edge.
      vec2 sportCells=mapUV*vec2(textureSize(sportCover,0));
      float sportPx=max(length(dFdx(sportCells)),length(dFdy(sportCells)));
      bool naturalPitch=false;
      if(baseline==0 && w==0. && r==0. && g>=4.){
        int sport=int(texture2D(sportCover,mapUV).r*255.+.5);
        // Edge antialiasing: the runner-up class (alt) and the winner's weight (keep) across the
        // edge. Far off (critique r96: tracks and courts blurry and stair-stepped at 400–1500 m
        // spans) the nearest 2 m cell decided each pixel: 2–4 px stair-steps that crawled as the
        // camera moved. The smooth pick now runs at every distance, and the pixel straddling its
        // 1/2 iso-line blends the two classes by how far the line is in pixels, so the edge stays
        // the same curve from close up to the overview (no switch to pop at a zoom threshold).
        int alt=sport;float keep=1.;
        if(envTier>.5){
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
            float top=-1.,second=-1.;alt=-1;
            for(int a=0;a<9;a++){
              int c=int(cls[a]);
              if(top>=0. && (c==sport || c==alt))continue;   // class already counted
              float share=0.;
              for(int b=0;b<9;b++)share+=cls[b]==cls[a]?wt[b]:0.;
              if(share>top){if(top>=0.){second=top;alt=sport;}top=share;sport=c;}
              else if(share>second){second=share;alt=c;}
            }
            // The shares change by about one per cell across an edge: the difference is the
            // distance from the 1/2 line in cells, divided by the pixel's size in cells.
            if(second>=0.)keep=.5+.5*clamp((top-second)/max(sportPx,1e-3),0.,1.);else alt=sport;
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
              sport=gs>.5*gw?tc:0;alt=gs>.5*gw?0:tc;
              // The Gaussian share changes by about .4 per cell across a straight edge.
              keep=.5+.5*clamp(abs(gs/gw-.5)/max(.4*sportPx,1e-3),0.,1.);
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
        vec3 bare=tint;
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
        if(keep<1. && alt!=sport){
          // The runner-up class's flat colour (as above, before the seasons and grain).
          vec3 other=bare;
          if(alt>0 && alt<=11)other=colors[alt-1]/255.;
          if(alt==11)other=asphaltDetail(other,ground.xz,pixel);
          if(alt==0 && g==5.)other=vec3(.46,.58,.41);
          if(alt==0 && green && (g==4. || g==5. || g==6.))other=vec3(.62,.68,.48);
          tint=mix(other,tint,keep);
        }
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
    }`}),y=new V2.Group,n=72,c=[],G1=new Uint32Array((B.cols-1)*(B.rows-1)*6),R1=0,x1=new V2.BufferAttribute(G1,1);for(let x=0;x<B.rows-1;x+=n)for(let w1=0;w1<B.cols-1;w1+=n){let b1=Math.min(w1+n,B.cols-1),v1=Math.min(x+n,B.rows-1),K2=R1,X2=1/0,B1=-1/0;for(let J2=x;J2<=v1;J2++)for(let M2=w1;M2<=b1;M2++){let e=J2*B.cols+M2;if(X2=Math.min(X2,L[e]),B1=Math.max(B1,L[e]),J2===v1||M2===b1)continue;G1[R1++]=e,G1[R1++]=e+B.cols,G1[R1++]=e+1,G1[R1++]=e+B.cols,G1[R1++]=e+B.cols+1,G1[R1++]=e+1}let l1=new V2.BufferGeometry;l1.setAttribute("position",t),l1.setAttribute("normal",p),l1.setIndex(x1),l1.setDrawRange(K2,R1-K2),l1.boundingBox=new V2.Box3(new V2.Vector3(z+w1*d,X2/100,S+x*d),new V2.Vector3(z+b1*d,B1/100,S+v1*d)),l1.boundingSphere=l1.boundingBox.getBoundingSphere(new V2.Sphere);let i1=new V2.Mesh(l1,J1);c.push(i1),y.add(i1)}let y1=new V2.ShaderMaterial({uniforms:O,defines:{...m,SOLID:1},vertexShader:J1.vertexShader,fragmentShader:J1.fragmentShader}),N2=[];for(let x=0;x<B.rows-1;x+=n)for(let w1=0;w1<B.cols-1;w1+=n)N2.push([w1,x,Math.min(w1+n,B.cols-1),Math.min(x+n,B.rows-1)]);S8.then(()=>u6(W.image)).then((x)=>{if(!x)return;let w1=N2.map(([v1,K2,X2,B1])=>{let l1=Math.max(0,Math.floor(v1/(B.cols-1)*x.width)-1),i1=Math.min(x.width-1,Math.ceil(X2/(B.cols-1)*x.width)+1),J2=Math.max(0,Math.floor(K2/(B.rows-1)*x.height)-1),M2=Math.min(x.height-1,Math.ceil(B1/(B.rows-1)*x.height)+1);for(let e=J2>>4;e<=M2>>4;e++)for(let X1=l1>>4;X1<=i1>>4;X1++)if(!x.full[e*x.cols+X1])return!1;return!0});if(!w1.some(Boolean))return;let b1=new V2.Mesh(new V2.BufferGeometry,y1);b1.geometry.setAttribute("position",new V2.Float32BufferAttribute(new Float32Array(9),3)),b1.geometry.setAttribute("normal",new V2.Float32BufferAttribute(new Float32Array(9),3)),b1.frustumCulled=!1,d8(b1,()=>{b1.geometry.dispose(),c.forEach((v1,K2)=>{if(w1[K2])v1.material=y1}),q()})}).catch((x)=>console.warn("Ground coverage",x));let B2=new V2.BufferGeometry;B2.setAttribute("position",t),B2.setAttribute("normal",p),B2.setIndex(x1),B2.boundingBox=c.reduce((x,w1)=>x.union(w1.geometry.boundingBox),new V2.Box3),B2.boundingSphere=B2.boundingBox.getBoundingSphere(new V2.Sphere);let E2=new V2.Mesh(B2,J1);E2.visible=!1,y.add(E2);let u1=new Map;function I1(x){if(u1.has(x))return u1.get(x);let w1=Math.ceil((B.cols-1)/x),b1=Math.ceil((B.rows-1)/x),v1=new Uint32Array(w1*b1*6),K2=0;for(let B1=0;B1<B.rows-1;B1+=x)for(let l1=0;l1<B.cols-1;l1+=x){let i1=Math.min(l1+x,B.cols-1),J2=Math.min(B1+x,B.rows-1),M2=B1*B.cols+l1,e=B1*B.cols+i1,X1=J2*B.cols+l1,F1=J2*B.cols+i1;v1[K2++]=M2,v1[K2++]=X1,v1[K2++]=e,v1[K2++]=X1,v1[K2++]=F1,v1[K2++]=e}let X2=new V2.BufferAttribute(v1.subarray(0,K2),1);return u1.set(x,X2),X2}return{mesh:y,height:_,info:B,thematic:O,merge(x,w1=1){let b1=w1===!0?2:w1||1,v1=b1>1?I1(b1):x1;if(B2.index!==v1)B2.setIndex(v1);if(E2.visible===x)return;E2.visible=x;for(let K2 of c)K2.visible=!x},detail(x,w1,b1){if(x<0.6&&!$1)$1=!0,j8(()=>Q8($+"lawn-field.webp",{priority:"low"})).then((v1)=>{v1.format=V2.RedFormat,v1.generateMipmaps=!1,v1.minFilter=V2.LinearFilter,v1.magFilter=V2.LinearFilter,v1.needsUpdate=!0,O.lawnField.value=v1,O.lawnReady.value=1,q()}).catch(()=>{$1=!1});if(x>=0.16||O.sportReady.value||u)return;if(!B.sportsBounds?.some(([v1,K2,X2,B1])=>w1.x+b1>=v1&&w1.x-b1<=X2&&w1.z+b1>=K2&&w1.z-b1<=B1))return;u=!0,w3("athletics-grain").then((v1)=>{O.sportGrain.value=v1,O.sportReady.value=1,q()}).catch(()=>{}).finally(()=>{u=!1})},onChange(x){q=x},set(x,w1){if(x==="baseline"&&w1===1)R("satellite","sentinel-rgb.webp");if(x==="canopyHeights"&&w1)R("chm","canopy.png",!0);if((x==="contours"||x==="districtView")&&w1)R("districtTex","districts.png");O[x].value=w1}}}async function u6($){let J=$?.width,X=$?.height;if(!J||!X||typeof OffscreenCanvas!=="function")return null;let U=Math.ceil(J/16),D=Math.ceil(X/16),Y=new Uint8Array(U*D).fill(1),B=128,Q=new OffscreenCanvas(J,B),W=Q.getContext("2d",{willReadFrequently:!0});if(!W)return null;for(let G=0;G<X;G+=B){let A=Math.min(B,X-G);W.clearRect(0,0,J,B),W.drawImage($,0,G,J,A,0,0,J,A);let Z=W.getImageData(0,0,J,A).data;for(let N=0;N<A;N++){let V=(G+N>>4)*U,M=N*J*4;for(let q=0;q<J;q++)if(Z[M+q*4+3]<1)Y[V+(q>>4)]=0}await new Promise((N)=>setTimeout(N,0))}return{width:J,height:X,cols:U,full:Y}}import*as L2 from"three";function O5($,J){let{band:X,stroke:U,crossing:D,polygon:Y,guideArrow:B}=J;for(let Q of $){let P=function(L,_,z){if(!q.has(L))q.set(L,{type:_,points:[]});q.get(L).points.push(z)},R=function(L=new Set){for(let[_,z]of q)if(!L.has(_)){if(z.points.length>=2)U(z.type,z.points);q.delete(_)}},W=Q.sections,G=Q.axis==="x",A=Q.name==="成府路",Z=(L,_)=>G?[L,_]:[_,L],N=(L)=>Q.openings.some(([_,z])=>L>=_&&L<=z),V=(L,_,z)=>{let[S,w,T,d,f]=L;return Z(S,_<0?w+(T-w)*z:d+(f-d)*z)};for(let L of Q.links){let _=L.kind==="footway",z=L.kind==="cycleway";J.link(L.points,_?2.2:z?3.3:L.kind==="service"?4.2:6,_?"#b9b2a2":z?"#93958d":"#777a76",_?2:1)}let M=(L,_)=>Q.shoulderOpenings[L].some(([z,S])=>_>=z&&_<=S),q=new Map;for(let L=0;L<W.length;L++){let f=function(t,M1,p){d.add(t),P(t,M1,p)},[_,z,S,w,T]=W[L];if(L){let[t,M1,p,u,$1]=W[L-1],O=(_+t)/2,m=(J1,y,n,c,G1,R1,x1)=>X(Z(t,J1),Z(t,y),Z(_,n),Z(_,c),G1,R1,x1);m(M1,$1,T,z,"#757775",0.09,1);{if(!N(O)&&(u-p>0.45||w-S>0.45)){if(m(p,u,w,S,A?"#b5b2a5":"#7b9055",0.115,A?2:5),!A&&u-p>1.2&&w-S>1.2)m(p,p+0.2,S+0.2,S,"#b7b2a3",0.125,0),m(u-0.2,u,w,w-0.2,"#b7b2a3",0.125,0)}if(!G&&!M(1,O)){let J1=(y)=>y<135?1.15+0.8*Math.max(0,(y+460)/595):2.1;m($1,$1+J1(t),T+J1(_),T,"#b8ad9c",0.074,2)}else if(A)for(let J1 of[-1,1]){if(M(J1<0?0:1,O))continue;let y=J1<0?M1:$1,n=J1<0?z:T;m(y,y+J1*1.5,n+J1*1.5,n,"#a4a58a",0.092,1),m(y+J1*1.5,y+J1*4.7,n+J1*4.7,n+J1*1.5,"#999a93",0.087,1)}}}if(N(_)){R();continue}let d=new Set;if(w-S<0.45)f("center","opposing",Z(_,(w+S)/2));for(let t of[-1,1]){let M1=t<0?z:T;if(!M(t<0?0:1,_))f("edge"+t,"edge",Z(_,M1-t*0.28));if(Q.dividedRuns.some(([u,$1,O])=>u===t&&_>=$1&&_<=O)){let u=Q.dividedLanes;for(let $1=1;$1<u;$1++)f(t+"lane"+$1,"lane",V(W[L],t,$1/u))}else if(G)f("cycle"+t,"edge",Z(_,M1-t*2.65));if(L%22===12){let u=(G?1:-1)*t;B(V(W[L],t,0.5),G?[u,0]:[0,u])}}R(d)}R();for(let L of Q.crossingStations){let _=W.findIndex((f)=>f[0]>=L);if(_<=0)continue;let z=W[_-1],S=W[_],w=(L-z[0])/(S[0]-z[0]),T=(f)=>z[f]+w*(S[f]-z[f]),d=T(3)-T(2)>1?[[T(1),T(2)],[T(3),T(4)]]:[[T(1),T(4)]];for(let[f,t]of d)D([Z(L,f+0.25),Z(L,t-0.25)],4);for(let f of[-1,1]){let t=(G?1:-1)*f,M1=L-t*4.1,p=f<0?T(1):T(3),u=f<0?T(2):T(4);U("stop",[Z(M1,p+0.25),Z(M1,u-0.25)])}}if(!G){let L=W.find((T)=>T[0]>=144),_=W.find((T)=>T[0]>=168),z=(L[2]+L[3])/2,S=(_[2]+_[3])/2,w=(T)=>Z(L[0]+(_[0]-L[0])*T,z+(S-z)*T);for(let T=1;T<11;T++){let d=T/11,[f,t]=w(d),M1=d*1.75;Y([[f-M1,t+0.85],[f+M1,t-0.85],[f+M1,t-0.55],[f-M1,t+1.15]],"#e2decd",0.158)}}}}function E5($,J){let{stroke:X,polygon:U,profile:D,atDistance:Y,flat:B,quad:Q,beam:W}=J;for(let G of $.edges)X("seam",G);for(let G of $.observedEdges)X("curbJoint",G);for(let G of $.parking)U(G.ring,"#96948b",0.074);for(let G of $.bikes)U(G.ring,"#b2aa9b",0.074);for(let G of $.parking)for(let A of G.rows)X("parking",A);for(let G of $.bikes)for(let[A,Z]of G.rows){let N=B(...A,0.73),V=B(...Z,0.73);W(B(...A,0.07),N,0.052,"#827e72"),W(N,V,0.052,"#a29e92"),W(V,B(...Z,0.07),0.052,"#827e72")}for(let G of $.stairs){let A=D(G.points,1.25),Z=A.at(-1).d,N=G.count||Math.max(2,Math.round(Z/0.43)),V=(P,R)=>[-1,1].map((L)=>B(P.x+L*P.nx*G.width/2,P.z+L*P.nz*G.width/2,R)),M=V(A[0],0.085),q;for(let P=1;P<=N;P++){let R=V(Y(A,P*Z/N),0.085),L=Math.max(...[...M,...R].map((z)=>z[1])),_=([z,,S],w)=>[z,w,S];if(Q(_(M[0],L),_(M[1],L),_(R[1],L),_(R[0],L),P%2?"#b1aa97":"#b9b19e"),q!==void 0)Q(_(M[0],q),_(M[1],q),_(M[1],L),_(M[0],L),"#948d7c");q=L,M=R}}for(let G of $.fixtures){let[A,Z]=G.p;if(G.type==="bollard"){W(B(A,Z,0.04),B(A,Z,0.85),0.18,"#787971");continue}let[N,V]=G.dir,M=(q,P,R)=>B(A+q*N-P*V,Z+q*V+P*N,R);if(W(M(-3.4,0,0),M(-3.4,0,2.9),0.12,"#6f777a"),Q(M(-3.4,-0.05,1.7),M(-3.4,0.55,1.7),M(-3.4,0.55,2.85),M(-3.4,-0.05,2.85),"#c9cfd2"),W(M(-3.4,0.25,2.86),M(-3.4,0.25,2.98),0.62,"#3f6f9a"),G.shelter){for(let _ of[-2.8,0,2.8])W(M(_,0.95,0),M(_,0.95,2.55),0.1,"#737a7d"),W(M(_,-0.19999999999999998,0),M(_,-0.19999999999999998,2.55),0.08,"#737a7d");let L=(_,z,S)=>M(_,z,S);Q(L(-3.1,-0.6,2.75),L(3.1,-0.6,2.75),L(3.1,1.2,2.75),L(-3.1,1.2,2.75),"#c8cbca"),Q(L(-3.1,-0.6,2.55),L(3.1,-0.6,2.55),L(3.1,1.2,2.55),L(-3.1,1.2,2.55),"#8e9394");for(let[_,z,S,w]of[[-3.1,-0.6,3.1,-0.6],[-3.1,1.2,3.1,1.2],[-3.1,-0.6,-3.1,1.2],[3.1,-0.6,3.1,1.2]])Q(L(_,z,2.55),L(S,w,2.55),L(S,w,2.75),L(_,z,2.75),"#aeb2b2");Q(M(-2.8,0.95,0.25),M(2.8,0.95,0.25),M(2.8,0.95,2.2),M(-2.8,0.95,2.2),"#93a3a6");for(let _ of[0.83,1.0699999999999998])Q(M(2.15,_,0.1),M(2.8,_,0.1),M(2.8,_,2.1),M(2.15,_,2.1),"#d9dcd4");Q(M(2.15,0.83,2.1),M(2.8,0.83,2.1),M(2.8,1.0699999999999998,2.1),M(2.15,1.0699999999999998,2.1),"#9ea3a3")}if(G.bench||G.shelter)W(M(-1.6,0.55,0.46),M(1.6,0.55,0.46),0.38,"#8a8f90")}}var g3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function F5($,J,X=g3.crosswalk.depth,U){let{bar:D,gap:Y}=g3.crosswalk,B=$.at(-1).d,Q=Math.floor((B+Y)/(D+Y)),W=(B-(Q-1)*(D+Y))/2,G=[];for(let A=0;A<Q;A++){let Z=J($,W+A*(D+Y)),[N,V]=U||[Z.nx,Z.nz],M=X/(2*Math.hypot(N,V));G.push([[-1,1].map((q)=>[Z.x+q*N*M,Z.z+q*V*M]),D])}return G}var h6={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function Z0({center:$,direction:J,length:X,movement:U}){let D=Math.hypot(...J),Y=J[0]/D,B=J[1]/D;return h6[U].map(([Q,W])=>[$[0]+X*(W*Y+Q*B),$[1]+X*(W*B-Q*Y)])}var t8="#eee9d9",P5="#c7c6b6",K0=new Map;function M8($){if(!K0.has($))K0.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return K0.get($)}var L5="#6b6d6a",p6="#999791";async function C5(){let $=N3("art/environment/city-first.webp"),[J,X,U]=await Promise.all([i2("art/3d/surfaces.json",{fetcher:N8}),i2("data/zhongguancun-avenue.json",{fetcher:N8}),j8((B)=>Q8($||"art/environment/city-preview.webp?v=16200",B?{cache:"reload"}:void 0))]);U.anisotropy=4,T1.envCityMap.value=U,U.userData.standIn=Boolean($);let D=(B)=>i2(B,{read:"blob"}).then((Q)=>new Response(Q.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),Y=S8.then(()=>Promise.all([D("art/3d/paving.bin.gz"),D("art/3d/bridge-decks.bin.gz"),i2("art/3d/footbridges.json")])).then(([B,Q,W])=>({packed:B,deckBuffer:Q,footbridges:W}));return{data:J,avenue:X,context:U,heavy:Y}}function T5($,J,X,U,{data:D,avenue:Y,context:B,heavy:Q},W){let G=B,{height:A}=J,Z=new L2.Group,N=new L2.Group,V=new L2.Group,M=new Map;$.add(Z,N),V.visible=!1,Z.add(V);let[q,P,R,L]=s8,_=new L2.PlaneGeometry(R-q,L-P,180,150);_.rotateX(-Math.PI/2),_.translate((R+q)/2,0,(P+L)/2);let z=_.attributes.position;for(let O=0;O<z.count;O++)z.setY(O,U(z.getX(O),z.getZ(O))-0.7);let S=new L2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${J8}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),w=new L2.Mesh(_,S);w.renderOrder=$5,$.add(w);let T=!1,d=0;if(G.userData.standIn)J3.then(()=>j8(()=>Q8("art/environment/city-preview.webp?v=16200"))).then((O)=>{if(O.anisotropy=4,T1.envCityMap.value===G)T1.envCityMap.value=O,X();G.dispose(),G=O},(O)=>console.warn("City map",O));function f(O){let m=m2().textureSize>=1024?6:3;if(T||O>m||Date.now()<d)return;T=!0,M3.then(()=>Q8("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((J1)=>{J1.anisotropy=4,T1.envCityMap.value=J1,G.dispose(),X()},()=>{T=!1,d=Date.now()+30000})}let t=[],M1=!1,u={data:D,roads:Z,sports:N,outer:w,guide:V,detail:f,setWide:(O)=>{M1=O;for(let m of t)m.setWide(O)}};Promise.all([Q,c8()]).then(([O])=>$1(O)).catch((O)=>console.error("Campus surfaces",O));function $1({packed:O,deckBuffer:m,footbridges:J1}){function y(E,k,h,C,g,V1=0,P1=null){let Z1=E.id+":"+Math.floor(k[0]/175)+","+Math.floor(k[2]/175),l=M.get(Z1);if(!l)l={group:E,p:[],c:[],k:[],a:[]},M.set(Z1,l);if(l.p.push(...k,...h,...C),l.c.push(...g,...g,...g),l.k.push(V1,V1,V1),E===N)l.a.push(...P1?P1.flat():[0,0,0,0,0,0,0,0,0])}function n(E,k,h){return[E,A(E,k)+h,k]}function c(E,k,h,C,g,V1,P1=0,Z1=null){y(E,k,h,C,V1,P1,Z1&&[Z1[0],Z1[1],Z1[2]]),y(E,k,C,g,V1,P1,Z1&&[Z1[0],Z1[2],Z1[3]])}let G1={groundExtent:W?.groundExtent??{value:null},extentBounds:W?.bounds??{value:new L2.Vector4(0,0,1,1)}},R1=2,x1={value:0},y1=new L2.Vector2,N2=(E)=>new L2.ShaderMaterial({side:L2.DoubleSide,uniforms:{...J.thematic,...G1,...E?{linePixel:x1}:{}},defines:{...W?.groundExtent?{GROUND_EXTENT:1}:{},...E?{LINES:1}:{}},...E?{transparent:!0,depthWrite:!1,blending:L2.CustomBlending,blendEquation:L2.AddEquation,blendSrc:L2.SrcAlphaFactor,blendDst:L2.OneMinusSrcAlphaFactor,blendSrcAlpha:L2.ZeroFactor,blendDstAlpha:L2.OneFactor}:{},vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    #ifdef LINES
    attribute vec3 across;uniform float linePixel;varying float cover;
    #endif
    void main(){
      p=position;ink=tint;k=surface;
      #ifdef LINES
      // Half width in metres against the half width LINE_PX pixels need here (linePixel: metres
      // per pixel of the orthographic view, 0 when unknown).
      float hw=length(across),need=.5*${R1.toFixed(2)}*linePixel;cover=1.;
      if(hw>0. && hw<need){p+=across*(need/hw-1.);cover=hw/need;}
      #endif
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
    ${J8}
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
      // Planted medians (kind 5): turf and low shrubs like the campus lawns, not a flat swatch.
      else if(k>4.5 && k<5.5)color=grassDetail(color,p.xz,px);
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
      if(k<1.5 || k>4.5 && k<5.5)inCampus=1.;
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
    }`}),B2=N2(!1),E2=N2(!0);function u1(E,k,h){if(!h.isOrthographicCamera){x1.value=0;return}let C=E.getRenderTarget(),g=C?C.height:E.getDrawingBufferSize(y1).y;x1.value=(h.top-h.bottom)/h.zoom/Math.max(1,g)}function I1(E,k=2.4){let h=[],C=0;for(let g=1;g<E.length;g++){let[V1,P1]=E[g-1],[Z1,l]=E[g],q1=Z1-V1,N1=l-P1,j1=Math.hypot(q1,N1);if(j1<0.003)continue;let C1=Math.ceil(j1/k);for(let m1=0;m1<C1;m1++)h.push([V1+q1*m1/C1,P1+N1*m1/C1,C+j1*m1/C1]);C+=j1}if(C)h.push([...E.at(-1),C]);return h.map(([g,V1,P1],Z1)=>{let l=h[Math.max(0,Z1-1)],q1=h[Math.min(h.length-1,Z1+1)],N1=q1[0]-l[0],j1=q1[1]-l[1],C1=Math.hypot(N1,j1)||1;return{x:g,z:V1,d:P1,nx:-j1/C1,nz:N1/C1}})}function x(E,k,h){let C=E.x+k*E.nx,g=E.z+k*E.nz;return[C,h===null?A(C,g):h,g]}function w1(E,k,h){let C={};for(let g of["x","z","nx","nz","d"])C[g]=E[g]+(k[g]-E[g])*h;return C}function b1(E,k,h,C,g,V1,P1=0,Z1=null){let l=M8(g);for(let q1=1;q1<k.length;q1++){let N1=k[q1-1],j1=k[q1];if(j1.d<=N1.d)continue;for(let C1=N1.d;C1<j1.d-0.00001;){let m1=Z1?Z1[0]+Z1[1]:1,W1=C1-Math.floor((C1+0.0000001)/m1)*m1,n1=!Z1||W1<Z1[0]-0.0000001,F2=Z1?Math.min(j1.d,C1-W1+(n1?Z1[0]:m1)):j1.d;if(n1){let z1=w1(N1,j1,(C1-N1.d)/(j1.d-N1.d)),I2=w1(N1,j1,(F2-N1.d)/(j1.d-N1.d)),P2=[[z1,-1],[z1,1],[I2,1],[I2,-1]],D2=P2.map(([j2,s1])=>{let t1=x(j2,h+s1*C/2,null);return t1[1]+=V1,t1});c(E,...D2,l,P1,E===N?P2.map(([j2,s1])=>[j2.nx*s1*C/2,0,j2.nz*s1*C/2]):null)}C1=F2}}}function v1(E,k,h,C,g){let V1=new L2.Vector3(...k),P1=new L2.Vector3(...h),Z1=P1.clone().sub(V1).normalize(),l=new L2.Vector3().crossVectors(Z1,Math.abs(Z1.y)>0.9?new L2.Vector3(1,0,0):new L2.Vector3(0,1,0)).normalize().multiplyScalar(C/2),q1=new L2.Vector3().crossVectors(Z1,l).normalize().multiplyScalar(C/2),N1=(W1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([n1,F2])=>W1.clone().addScaledVector(l,n1).addScaledVector(q1,F2).toArray()),j1=N1(V1),C1=N1(P1),m1=M8(g);for(let W1=0;W1<4;W1++)c(E,j1[W1],j1[(W1+1)%4],C1[(W1+1)%4],C1[W1],m1);c(E,...C1,m1)}let K2=new DataView(O);for(let E=0;E<K2.byteLength;E+=14){let k=K2.getUint16(E+12,!0),h=[0,4,8].map((C)=>n(K2.getInt16(E+C,!0)/16,K2.getInt16(E+C+2,!0)/16,0.032));y(Z,...h,M8(k===1?L5:k===4?"#a09b90":p6),k)}let X2=new DataView(m);for(let E=0;E<X2.byteLength;E+=40){if(X2.getUint8(E+39))continue;let k=[0,12,24].map((h)=>[0,4,8].map((C)=>X2.getFloat32(E+h+C,!0)));y(Z,...k,[36,37,38].map((h)=>X2.getUint8(E+h)/255))}function B1(E,k){let h=1;while(h<E.length-1&&E[h].d<k)h++;let C=E[h-1],g=E[h];return w1(C,g,L2.MathUtils.clamp((k-C.d)/(g.d-C.d),0,1))}function l1(E,k,h=0){let C=g3[E];b1(Z,k,h,C.width,C.color||t8,C.lift??0.158,0,C.pattern)}function i1(E,k,h){for(let[C,g]of F5(I1(E,1),B1,k,h))b1(Z,I1(C,1),0,g,"#dedbcc",0.162)}function J2(E,k,h){let C=L2.ShapeUtils.triangulateShape(E.map(([g,V1])=>new L2.Vector2(g,V1)),[]);for(let g of C)y(Z,...g.map((V1)=>n(...E[V1],h)),M8(k))}let M2=Y.sections,e=(E)=>Y.openings.some(([k,h])=>E>=k&&E<=h);function X1(E,k,h){return n(E,k,h)}function F1(E,k){if(k<M2[0][0]||k>M2.at(-1)[0])return!1;let h=Math.min(M2.length-1,Math.round((k-M2[0][0])/2));return E>=M2[h][1]-0.45&&E<=M2[h][3]+0.45}function f1(E,k){let h=E.findIndex((P1)=>P1[0]>=k);if(h<=0)return h===0?E[0]:E.at(-1);let C=E[h-1],g=E[h],V1=(k-C[0])/(g[0]-C[0]);return C.map((P1,Z1)=>P1+(g[Z1]-P1)*V1)}let Z2=Y.junction.verges;for(let E=1;E<M2.length;E++){let[k,h,,C]=M2[E-1],[g,V1,,P1]=M2[E];if(k<Z2[0][0]||g>Z2.at(-1)[0]||e((k+g)/2))continue;let[,Z1,l]=f1(Z2,k),[,q1,N1]=f1(Z2,g);for(let[j1,C1,m1,W1]of[[Z1,h,V1,q1],[C,l,N1,P1]])c(Z,n(j1,k,0.052),n(C1,k,0.052),n(m1,g,0.052),n(W1,g,0.052),M8("#9a958b"),2)}for(let E of Y.sides){let k=I1(E.points,1.7),h=E.kind==="footway",C=E.kind==="cycleway";b1(Z,k,0,h?2.45:C?3.1:4.4,h?"#9c968c":C?"#878883":L5,0.067,h?2:1)}for(let E=1;E<M2.length;E++){let[k,h,C,g]=M2[E-1],[V1,P1,Z1,l]=M2[E],q1=(N1,j1,C1,m1,W1,n1,F2)=>{let z1=Math.max(1,Math.ceil(Math.max(Math.abs(j1-N1),Math.abs(C1-m1))/2));for(let I2=0;I2<z1;I2++){let P2=I2/z1,D2=(I2+1)/z1;c(Z,X1(N1+(j1-N1)*P2,k,W1),X1(N1+(j1-N1)*D2,k,W1),X1(m1+(C1-m1)*D2,V1,W1),X1(m1+(C1-m1)*P2,V1,W1),M8(n1),F2)}};if(q1(h,C,Z1,P1,0.09,"#767875",1),q1(C,g,l,Z1,0.09,"#777975",1),!e((k+V1)/2))q1(C-0.22,C+0.22,Z1+0.22,Z1-0.22,0.16,"#c2baa1",0),q1(h-0.16,h+0.1,P1+0.1,P1-0.16,0.12,"#a8a596",0),q1(g-0.1,g+0.16,l+0.16,l-0.1,0.12,"#a8a596",0);if(E%28===0&&!e(k))for(let[N1,j1]of[[(h+C)/2,1],[(C+g)/2,-1]]){let C1=(W1,n1)=>n(N1+n1,k+j1*W1,0.18),m1=M8("#afd6d9");c(V,C1(-1.9,-0.18),C1(-1.9,0.18),C1(0.3,0.18),C1(0.3,-0.18),m1),y(V,C1(0.3,-0.72),C1(0.3,0.72),C1(2,0),m1)}}for(let E of Y.markings)if(E.type==="crosswalk")i1(E.points,E.depth,E.axis);else if(E.type==="arrow")J2(Z0(E),t8,0.16);else l1(E.type,I1(E.points,1.4));let Y2={profile:I1,atDistance:B1,flat:n,crossing:i1,polygon:J2,link:(E,k,h,C)=>b1(Z,I1(E,1.8),0,k,h,0.068,C),stroke:(E,k)=>l1(E,I1(k,1.4)),beam:(E,k,h,C)=>v1(Z,E,k,h,C),quad:(E,k,h,C,g)=>c(Z,E,k,h,C,M8(g)),band:(E,k,h,C,g,V1,P1)=>{let Z1=Math.max(1,Math.ceil(Math.max(Math.hypot(k[0]-E[0],k[1]-E[1]),Math.hypot(h[0]-C[0],h[1]-C[1]))/2)),l=(q1,N1,j1)=>n(q1[0]+(N1[0]-q1[0])*j1/Z1,q1[1]+(N1[1]-q1[1])*j1/Z1,V1);for(let q1=0;q1<Z1;q1++)c(Z,l(E,k,q1),l(E,k,q1+1),l(C,h,q1+1),l(C,h,q1),M8(g),P1)},guideArrow:(E,k)=>{let h=Z0({center:E,direction:k,length:3.6,movement:"through"}),C=L2.ShapeUtils.triangulateShape(h.map(([g,V1])=>new L2.Vector2(g,V1)),[]);for(let g of C)y(V,...g.map((V1)=>n(...h[V1],0.18)),M8("#afd6d9"))}};O5(D.citySections,Y2),E5(D.campusStreets,Y2);function $2(E,k){return D.citySections.some((h)=>{let[C,g]=h.axis==="x"?[E,k]:[k,E];if(C<h.sections[0][0]||C>h.sections.at(-1)[0])return!1;let[,V1,,,P1]=f1(h.sections,C);return g>=V1-1&&g<=P1+1&&h.crossingStations.some((Z1)=>Math.abs(Z1-C)<9)})}for(let{p:E,axis:k,width:h}of D.crossings){let[C,g]=E,[V1,P1]=k,Z1=-P1,l=V1;if(F1(C,g)||$2(C,g))continue;i1([[C-Z1*h/2,g-l*h/2],[C+Z1*h/2,g+l*h/2]],3.3)}for(let E of D.imagePaint.filter((k)=>!F1(...k.points[0])))b1(Z,I1(E.points),0,E.width,E.color,0.121);for(let[,E]of D.curbs){let k=I1(E,1);for(let h=1;h<k.length;h++){let C=k[h-1],g=k[h];v1(Z,[C.x,A(C.x,C.z)+0.12,C.z],[g.x,A(g.x,g.z)+0.12,g.z],0.145,"#bab6a6")}}let H=[];for(let{p:E,axis:k,width:h}of D.signals){if(H.some((q1)=>Math.hypot(q1[0]-E[0],q1[1]-E[1])<9))continue;H.push(E);let[C,g]=k,V1=E[1]+C*(h/2+0.8),P1=E[0]-g*(h/2+0.8);if(F1(...E)){let[,q1,,N1]=f1(M2,V1);P1=g>0?q1-0.7:N1+0.7}let Z1=A(P1,V1);v1(Z,[P1,Z1,V1],[P1,Z1+4.5,V1],0.14,P5);let l=[P1+g*2.8,Z1+4.35,V1-C*2.8];v1(Z,[P1,Z1+4.35,V1],l,0.13,P5),v1(Z,[l[0],l[1]-0.72,l[2]],l,0.3,"#404845");for(let q1=0;q1<3;q1++){let N1=[l[0]-C*0.17,l[1]-0.13-0.23*q1,l[2]-g*0.17];v1(Z,N1,[N1[0]-C*0.05,N1[1],N1[2]-g*0.05],0.13,["#ad7465","#a79764","#688b75"][q1])}}let I=U,b={walk:M8("#8f928e"),fascia:M8("#bec1c0"),soffit:M8("#959a9a"),panel:M8("#c9cbc8"),inner:M8("#b3b5b2"),rail:"#7d878b",pier:"#c2bfb7",tread:M8("#aaa79e"),riser:M8("#8e8b83")},H1=0.9,Q1=1.15,r=(E,k,h)=>[E[0]+k[0]*h,E[1]+k[1]*h],D1=(E,k)=>{let h=k[0]-E[0],C=k[1]-E[1],g=Math.hypot(h,C)||1;return[h/g,C/g]},s=(E,k)=>[E[0],k,E[1]];function o1(E,k,h,C,g){let V1=[g[0]*0.08,g[1]*0.08],Z1=[E[0]-V1[0],E[1]-V1[1]],l=[k[0]-V1[0],k[1]-V1[1]],q1=[E[0]+V1[0],E[1]+V1[1]],N1=[k[0]+V1[0],k[1]+V1[1]];c(Z,s(q1,h-H1*0.5),s(N1,C-H1*0.5),s(N1,C+0.3),s(q1,h+0.3),b.panel),c(Z,s(Z1,h),s(l,C),s(l,C+0.3),s(Z1,h+0.3),b.inner),c(Z,s(q1,h+0.3),s(N1,C+0.3),s(l,C+0.3),s(Z1,h+0.3),b.panel);let j1=Math.hypot(k[0]-E[0],k[1]-E[1]),C1=Math.max(1,Math.round(j1/1.5));for(let m1=0;m1<=C1;m1++){let W1=m1/C1,n1=h+(C-h)*W1,F2=E[0]+(k[0]-E[0])*W1,z1=E[1]+(k[1]-E[1])*W1;v1(Z,[F2,n1+0.3,z1],[F2,n1+Q1,z1],0.06,b.rail)}for(let m1 of[0.7,Q1])v1(Z,[E[0],h+m1,E[1]],[k[0],C+m1,k[1]],m1===Q1?0.07:0.045,b.rail)}function S1(E,k,h,C,g,V1=[!0,!0],P1=H1){let Z1=D1(E,k),l=[-Z1[1],Z1[0]],q1=g/2,N1=[E[0]+l[0]*q1,E[1]+l[1]*q1],j1=[E[0]-l[0]*q1,E[1]-l[1]*q1],C1=[k[0]+l[0]*q1,k[1]+l[1]*q1],m1=[k[0]-l[0]*q1,k[1]-l[1]*q1];c(Z,s(N1,h),s(C1,C),s(m1,C),s(j1,h),b.walk),c(Z,s(N1,h-P1),s(C1,C-P1),s(m1,C-P1),s(j1,h-P1),b.soffit);for(let[W1,n1]of[[N1,C1],[j1,m1]])c(Z,s(W1,h),s(n1,C),s(n1,C-P1),s(W1,h-P1),b.fascia);if(V1[0])o1(N1,C1,h,C,l);if(V1[1])o1(j1,m1,h,C,[-l[0],-l[1]])}function A1(E,k,h,C,g=H1){let V1=[-k[1],k[0]],P1=C/2,Z1=[E[0]+V1[0]*P1,E[1]+V1[1]*P1],l=[E[0]-V1[0]*P1,E[1]-V1[1]*P1];return c(Z,s(Z1,h),s(l,h),s(l,h-g),s(Z1,h-g),b.fascia),[Z1,l]}function U1(E,k,h=0.7){let C=I(E[0],E[1]);if(k-C<0.3)return;v1(Z,[E[0],C,E[1]],[E[0],k,E[1]],h,b.pier)}for(let E of J1?.bridges||[]){let k=E.width,h=-1/0;for(let Z1 of E.decks)for(let l=1;l<Z1.length;l++)for(let q1=0;q1<=1;q1+=0.05){let N1=Z1[l-1][0]+(Z1[l][0]-Z1[l-1][0])*q1,j1=Z1[l-1][1]+(Z1[l][1]-Z1[l-1][1])*q1;h=Math.max(h,I(N1,j1))}let C=h+5+H1,g=(Z1)=>Z1[0].toFixed(1)+","+Z1[1].toFixed(1),V1=new Map;for(let Z1 of E.flights){if(!V1.has(g(Z1.at)))V1.set(g(Z1.at),[]);V1.get(g(Z1.at)).push(Z1)}let P1=new Map;for(let Z1 of E.decks)for(let l of[Z1[0],Z1.at(-1)])P1.set(g(l),(P1.get(g(l))||0)+1);for(let Z1 of E.decks)for(let l=1;l<Z1.length;l++){let q1=Z1[l-1],N1=Z1[l],j1=D1(q1,N1),C1=[-j1[1],j1[0]],m1=[!1,!1];for(let[W1,n1,F2]of[[q1,-1,!0],[N1,1,!1]]){if(F2?l!==1:l!==Z1.length-1)continue;let z1=V1.get(g(W1))||[],I2=P1.get(g(W1))>1,P2=z1.length?Math.max(...z1.map((s1)=>s1.width))+0.3:I2?k/2:0.4,D2=r(W1,j1,n1*P2);if(S1(F2?D2:W1,F2?W1:D2,C,C,k,[!z1.some((s1)=>s1.dir[0]*C1[0]+s1.dir[1]*C1[1]>0.5),!z1.some((s1)=>s1.dir[0]*C1[0]+s1.dir[1]*C1[1]<-0.5)]),!I2){let[s1,t1]=A1(D2,j1,C,k);if(!z1.some((k2)=>k2.dir[0]*j1[0]*n1+k2.dir[1]*j1[1]*n1>0.5))o1(s1,t1,C,C,[j1[0]*n1,j1[1]*n1])}let j2=I(W1[0],W1[1]);v1(Z,[W1[0]-C1[0]*k*0.25,j2,W1[1]-C1[1]*k*0.25],[W1[0]-C1[0]*k*0.25,C-H1,W1[1]-C1[1]*k*0.25],0.8,b.pier),v1(Z,[W1[0]+C1[0]*k*0.25,j2,W1[1]+C1[1]*k*0.25],[W1[0]+C1[0]*k*0.25,C-H1,W1[1]+C1[1]*k*0.25],0.8,b.pier),v1(Z,[W1[0]-C1[0]*k*0.42,C-H1-0.35,W1[1]-C1[1]*k*0.42],[W1[0]+C1[0]*k*0.42,C-H1-0.35,W1[1]+C1[1]*k*0.42],0.7,b.pier)}if(S1(q1,N1,C,C,k),l<Z1.length-1){let W1=k/2,n1=N1,F2=[[-W1,-W1],[W1,-W1],[W1,W1],[-W1,W1]].map(([z1,I2])=>[n1[0]+j1[0]*z1+C1[0]*I2,n1[1]+j1[1]*z1+C1[1]*I2]);c(Z,...F2.map((z1)=>s(z1,C+0.004)),b.walk),c(Z,...F2.map((z1)=>s(z1,C-H1)),b.soffit)}}for(let Z1 of E.flights){let{dir:l,width:q1}=Z1,N1=E.decks.find((x2)=>g(x2[0])===g(Z1.at)||g(x2.at(-1))===g(Z1.at)),j1=N1?g(N1[0])===g(Z1.at)?D1(N1[1],N1[0]):D1(N1.at(-2),N1.at(-1)):l,m1=Math.abs(l[0]*-j1[1]+l[1]*j1[0])>0.5?r(r(Z1.at,j1,q1/2+0.15),l,k/2):r(Z1.at,l,q1+0.3),W1=r(m1,l,14),n1=C-I(W1[0],W1[1]),F2=Math.max(4,Math.round(n1/0.155)),z1=n1/F2,I2=0.3,P2=Math.floor(F2/2),D2=1.6,j2=(x2)=>x2*I2+(x2>P2?D2-I2:0),s1=[-l[1],l[0]],t1=q1/2,k2=(x2,y2,f2)=>[m1[0]+l[0]*x2+s1[0]*t1*f2,y2,m1[1]+l[1]*x2+s1[1]*t1*f2];for(let x2=0;x2<F2;x2++){let y2=C-(x2+1)*z1,f2=j2(x2),G8=x2===P2-1?j2(x2)+D2:j2(x2)+I2;c(Z,k2(f2,y2+z1,-1),k2(f2,y2+z1,1),k2(f2,y2,1),k2(f2,y2,-1),b.riser),c(Z,k2(f2,y2,-1),k2(f2,y2,1),k2(G8,y2,1),k2(G8,y2,-1),b.tread)}let c2=j2(F2-1)+I2;for(let x2 of[-1,1]){let y2=[m1[0]+s1[0]*t1*x2,m1[1]+s1[1]*t1*x2],f2=[y2[0]+l[0]*c2,y2[1]+l[1]*c2];c(Z,s(y2,C),s(f2,C-n1+z1),s(f2,C-n1-0.35),s(y2,C-0.75),b.fascia),o1(y2,f2,C,C-n1+z1,[s1[0]*x2,s1[1]*x2])}c(Z,k2(0,C-0.75,-1),k2(0,C-0.75,1),k2(c2,C-n1-0.35,1),k2(c2,C-n1-0.35,-1),b.soffit);let H8=r(m1,l,j2(P2)+D2/2);U1(H8,C-n1/2-0.3,0.5)}for(let Z1 of E.ramps){let{points:l,width:q1}=Z1,N1=[0];for(let W1=1;W1<l.length;W1++)N1.push(N1[W1-1]+Math.hypot(l[W1][0]-l[W1-1][0],l[W1][1]-l[W1-1][1]));let j1=I(...l.at(-1))+0.05,C1=N1.at(-1),m1=(W1)=>C+(j1-C)*W1/C1;for(let W1=1;W1<l.length;W1++){let n1=l[W1-1],F2=l[W1],z1=m1(N1[W1-1]),I2=m1(N1[W1]),P2=Math.max(0.45,Math.min(H1,Math.min(z1,I2)-I(...F2)));if(S1(n1,F2,z1,I2,q1,[!0,!0],Math.min(z1,I2)-Math.max(I(...n1),I(...F2))<1.6?Math.max(z1,I2)-Math.min(I(...n1),I(...F2)):P2),W1<l.length-1){let D2=D1(n1,F2),j2=F2,s1=q1/2,t1=[[j2[0]-D2[0]*s1-D2[1]*s1,j2[1]-D2[1]*s1+D2[0]*s1],[j2[0]+D2[0]*s1-D2[1]*s1,j2[1]+D2[1]*s1+D2[0]*s1],[j2[0]+D2[0]*s1+D2[1]*s1,j2[1]+D2[1]*s1-D2[0]*s1],[j2[0]-D2[0]*s1+D2[1]*s1,j2[1]-D2[1]*s1-D2[0]*s1]];c(Z,...t1.map((k2)=>s(k2,I2+0.005)),b.walk)}}for(let W1 of Z1.columns||[]){let n1=0,F2=1/0;for(let P2=0;P2<l.length;P2++){let D2=Math.hypot(l[P2][0]-W1[0],l[P2][1]-W1[1]);if(D2<F2)F2=D2,n1=P2}let z1=0,I2=1/0;for(let P2=1;P2<l.length;P2++){let D2=l[P2-1],j2=l[P2],s1=j2[0]-D2[0],t1=j2[1]-D2[1],k2=Math.hypot(s1,t1)||1,c2=Math.max(0,Math.min(1,((W1[0]-D2[0])*s1+(W1[1]-D2[1])*t1)/(k2*k2))),H8=Math.hypot(D2[0]+s1*c2-W1[0],D2[1]+t1*c2-W1[1]);if(H8<I2)I2=H8,z1=N1[P2-1]+k2*c2}if(m1(z1)-I(W1[0],W1[1])>1.8)U1(W1,m1(z1)-H1,0.55)}}}for(let[E,k]of D.sportsPaint)b1(N,I1(k,1.65),0,E,t8,0.082);for(let[E,k,h,C]of D.goals){let g=A((E[0]+k[0])/2,(E[1]+k[1])/2)+0.055,V1=(P1,Z1,l=0)=>[P1[0]-h[0]*l,g+Z1,P1[1]-h[1]*l];for(let P1 of[E,k])v1(N,V1(P1,0),V1(P1,C),0.1,t8),v1(N,V1(P1,C),V1(P1,C*0.77,1.1),0.07,t8),v1(N,V1(P1,C*0.77,1.1),V1(P1,0,1.5),0.07,t8);v1(N,V1(E,C),V1(k,C),0.1,t8),v1(N,V1(E,C*0.77,1.1),V1(k,C*0.77,1.1),0.07,t8)}let H2=new Map;for(let E of M.values()){if(!H2.has(E.group))H2.set(E.group,[]);H2.get(E.group).push({position:E.p,tint:E.c,surface:E.k,...E.group===N?{across:E.a}:{}})}for(let[E,k]of H2)t.push(E===N?P3(E,E2,k,{position:3,tint:3,surface:1,across:3}):P3(E,B2,k,{position:3,tint:3,surface:1}));N.traverse((E)=>{if(E.isMesh)E.onBeforeRender=u1});for(let E of t)E.setWide(M1);for(let E of[Z,N])E.traverse((k)=>{if(k.isMesh)k.renderOrder=j3});M.clear(),X()}return u}import*as D3 from"three";function q5($,J,X,U,D,Y,B){let Q=window.CAMPUS,W=[],G=new D3.Vector3,A=null;function Z(O){if(!B||O.button>0)return;A={id:O.currentTarget.dataset.id,x:O.clientX,y:O.clientY,pointer:O.pointerId},B.dispatchEvent(new PointerEvent("pointerdown",O)),O.preventDefault()}addEventListener("pointerup",(O)=>{if(!A||O.pointerId!==A.pointer)return;let{id:m,x:J1,y}=A;if(A=null,m&&Math.hypot(O.clientX-J1,O.clientY-y)<6)setTimeout(()=>D(m))},!0),addEventListener("pointercancel",()=>{A=null});let N=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function V(O){let m=J.get(O.id);if(m){let y=O.campus==="thu"&&O.point;return new D3.Vector3(y?y[0]:m.origin[0],m.bounds[4]+1.3,y?y[1]:m.origin[2])}let J1=O.point;if(!J1){let y=(O.x-Q.screenOrigin[0])/2.1213203436,n=(O.y-Q.screenOrigin[1])/1.0606601718;J1=[(y+n)/2,(n-y)/2]}return new D3.Vector3(J1[0],U.height(...J1)+0.5,J1[1])}let M={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},q=Object.fromEntries(Object.entries(M).filter(([,O])=>O)),P=new Map;for(let O of $.values()){let m=V(O);if(!Number.isFinite(m.x)||!Number.isFinite(m.z))continue;let J1=N.indexOf(O.district);P.set(O.id,{id:O.id,name:O.name,short:q[O.id],district:O.district,pt:m,rank:X.has(O.id)||O.major?-1:J1<0?6:J1,known:!["未命名","待核","未核名","地图单体"].some((y)=>O.name.includes(y)),source:O.source,title:[O.name,...O.aliases||[]].join(" · ")})}let R=new Map,L=new Map,_=(O,m)=>Math.floor(O/30)+","+Math.floor(m/30);for(let O of P.values()){let m=_(O.pt.x,O.pt.z);if(!L.has(m))L.set(m,[]);L.get(m).push(O)}for(let O of P.values()){let m=Math.floor(O.pt.x/30),J1=Math.floor(O.pt.z/30);for(let y=-1;y<=1;y++)for(let n=-1;n<=1;n++)for(let c of L.get(m+y+","+(J1+n))||[]){if(c===O||O.name.length<2||c.name.length<2||!(O.name.includes(c.name)||c.name.includes(O.name)))continue;if((O.pt.x-c.pt.x)**2+(O.pt.z-c.pt.z)**2>900)continue;if(!R.has(O.id))R.set(O.id,[]);R.get(O.id).push(c.id)}}let z=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],S=[...P.values()].sort((O,m)=>O.rank-m.rank),w=z.map(([O,m])=>P.has(O)?{...P.get(O),name:m||P.get(O).name,priority:!0}:null).filter(Boolean),T=new Set(w.map((O)=>O.id)),d=S.filter((O)=>$.get(O.id)?.major&&!T.has(O.id)),f=420,t={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},M1=[...P.values()].filter((O)=>O.known&&((O.id in M)||(O.district in t))&&!T.has(O.id)&&O.name.length>=2&&O.name.length<=12).map((O)=>({...O,weight:O.id in M?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(O.name)?0.8:t[O.district]})),p=U.info.labels.map(([O,m,J1])=>({pt:new D3.Vector3(O,J1-U.info.datum+0.12,m),n:J1,name:J1+" m"})),u=U.info.laser.map(([O,m,J1,y,n,c,G1])=>({pt:new D3.Vector3(O,U.height(O,m)+0.3,m),name:J1.toFixed(2)+" m · "+y,title:n+" · "+c+" · "+G1}));function $1(O,m,J1,y,n){let{clientWidth:c,clientHeight:G1}=m,R1=n.density==="major",x1=[],y1=new Set,N2=new Set,B2=0,E2=c<600,u1=c<600?12:28,I1=c<600?42:55;function x(B1,l1,i1=!1){if(!B1)return;if(G.copy(B1.pt),n.flat&&l1==="name")G.y=U.height(G.x,G.z)+0.5;if(G.project(O),G.z<-1||G.z>1||Math.abs(G.x)>1||G.y<-1||!i1&&G.y>1)return;let J2=l1==="minor";if(J2)l1="name";let M2=J2?E2?10:12:l1==="name"?E2?10.5:13:l1==="zone"?12:6.5,e=l1==="name"?i1?18:6:16,X1=(G.x+1)*c/2,F1=i1?Math.max(40,(1-G.y)*G1/2):(1-G.y)*G1/2,f1=(B1.name.length*M2+e)/2;if(X1<f1||X1>c-f1||F1<23||F1>G1-8)return;if(!i1&&R1&&l1==="name"&&(F1<Math.min(80,G1*0.16)||F1>G1-Math.min(95,G1*0.12)))return;let Z2=J2?6:R1?u1:4,Y2=J2?26:R1?I1:25;if(!i1&&(y1.has(B1.name)||R.get(B1.id)?.some((Q1)=>N2.has(Q1))||x1.some(([Q1,r,D1])=>Math.abs(Q1-X1)<D1+f1+Z2&&Math.abs(r-F1)<Y2)))return;let $2=W[B2];if(!$2)$2=document.createElement("button"),$2.type="button",$2.onpointerdown=Z,$2.onclick=(Q1)=>{if((!B||Q1.detail===0)&&$2.dataset.id)D($2.dataset.id)},W.push($2),Y.append($2);if(B2++,$2.hidden)$2.hidden=!1;let H=l1==="name"?"marker"+(B1.id===y?" selected":J2?" minor":""):"height-label "+l1;if($2.className!==H)$2.className=H;if($2.textContent!==B1.name)$2.textContent=B1.name;let I=B1.title||B1.name,b=B1.id||"",H1=l1==="name"?0:-1;if($2.title!==I)$2.title=I;if($2.dataset.id!==b)$2.dataset.id=b;if($2.tabIndex!==H1)$2.tabIndex=H1;if($2.style.translate=Math.round(X1)+"px "+Math.round(F1)+"px",x1.push([X1,F1,f1]),l1==="name"){if(y1.add(B1.name),B1.id)N2.add(B1.id)}}let w1=n.density!=="none";if(w1&&n.zones)for(let B1 of n.zones)x(B1,"zone");if(w1){let B1=P.get(y),l1=n.focusPin?.id===y?n.focusPin.pt:null,i1=B1&&n.top?.(y);x(B1&&l1?{...B1,pt:l1}:B1&&i1>B1.pt.y-1.3?{...B1,pt:B1.pt.clone().setY(i1+1.3)}:B1,"name",!0)}if(n.laser)for(let B1 of u)x(B1,"laser");if(n.contours){for(let B1 of p)if(B1.n%n.interval===0)x(B1,"contour")}let b1=J.get(y)?.bounds||$.get(y)?.bounds,v1=b1?(B1)=>B1.x>b1[0]-4&&B1.x<b1[3]+4&&B1.z>b1[2]-4&&B1.z<b1[5]+4:()=>!1,K2=S;if(n.density==="major"){for(let B1 of d)G.copy(B1.pt).project(O),B1.distance=G.x**2+G.y**2;K2=[...w,...d.sort((B1,l1)=>B1.distance-l1.distance)]}let X2=Math.max(4,Math.min(10,Math.round(c*G1/60000)+1));if(w1)for(let B1 of K2){if(n.density==="major"&&y1.size>=X2)break;if(!B1.known||B1.id===y||v1(B1.pt)||!B1.priority&&(J1>680&&B1.rank>4||J1>350&&B1.rank>7))continue;x(B1,"name")}if(w1&&n.density==="major"&&J1<f){let B1=J1*1.3,l1=n.center?.x??0,i1=n.center?.z??0,J2=[];for(let X1 of M1){if(J1>260&&X1.weight>0.3||Math.abs(X1.pt.x-l1)>B1||Math.abs(X1.pt.z-i1)>B1||N2.has(X1.id)||X1.id===y||v1(X1.pt))continue;if(G.copy(X1.pt).project(O),Math.abs(G.x)>0.92||Math.abs(G.y)>0.92)continue;J2.push([X1.weight+Math.hypot(G.x,G.y*0.8),X1])}J2.sort((X1,F1)=>X1[0]-F1[0]);let M2=c<600?5:9,e=0;for(let[,X1]of J2){if(e>=M2)break;let F1=B2;if(x(X1.short?{...X1,name:X1.short}:X1,"minor"),B2>F1)e++}}for(let B1=B2;B1<W.length;B1++)if(!W[B1].hidden)W[B1].hidden=!0}return{render:$1,anchor:V}}import{Controls as m6,MOUSE as _3,Quaternion as R5,Spherical as S5,TOUCH as I3,Vector2 as u8,Vector3 as o8,Plane as c6,Ray as d6,MathUtils as l6}from"three";var j5={type:"change"},Y0={type:"start"},k5={type:"end"},v3=new d6,z5=new c6,o6=Math.cos(70*l6.DEG2RAD),X8=new o8,C8=2*Math.PI,s2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},X0=0.000001;class Q0 extends m6{constructor($,J=null){super($,J);if(this.state=s2.NONE,this.enabled=!0,this.target=new o8,this.cursor=new o8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_3.ROTATE,MIDDLE:_3.DOLLY,RIGHT:_3.PAN},this.touches={ONE:I3.ROTATE,TWO:I3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new o8,this._lastQuaternion=new R5,this._lastTargetPosition=new o8,this._quat=new R5().setFromUnitVectors($.up,new o8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new S5,this._sphericalDelta=new S5,this._scale=1,this._panOffset=new o8,this._rotateStart=new u8,this._rotateEnd=new u8,this._rotateDelta=new u8,this._panStart=new u8,this._panEnd=new u8,this._panDelta=new u8,this._dollyStart=new u8,this._dollyEnd=new u8,this._dollyDelta=new u8,this._dollyDirection=new o8,this._mouse=new u8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=i6.bind(this),this._onPointerDown=n6.bind(this),this._onPointerUp=s6.bind(this),this._onContextMenu=Z7.bind(this),this._onMouseWheel=t6.bind(this),this._onKeyDown=e6.bind(this),this._onTouchStart=$7.bind(this),this._onTouchMove=J7.bind(this),this._onMouseDown=r6.bind(this),this._onMouseMove=a6.bind(this),this._interceptControlDown=K7.bind(this),this._interceptControlUp=X7.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(j5),this.update(),this.state=s2.NONE}update($=null){let J=this.object.position;if(X8.copy(J).sub(this.target),X8.applyQuaternion(this._quat),this._spherical.setFromVector3(X8),this.autoRotate&&this.state===s2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let X=this.minAzimuthAngle,U=this.maxAzimuthAngle;if(isFinite(X)&&isFinite(U)){if(X<-Math.PI)X+=C8;else if(X>Math.PI)X-=C8;if(U<-Math.PI)U+=C8;else if(U>Math.PI)U-=C8;if(X<=U)this._spherical.theta=Math.max(X,Math.min(U,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(X+U)/2?Math.max(X,this._spherical.theta):Math.min(U,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let D=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Y=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),D=Y!=this._spherical.radius}if(X8.setFromSpherical(this._spherical),X8.applyQuaternion(this._quatInverse),J.copy(this.target).add(X8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Y=null;if(this.object.isPerspectiveCamera){let B=X8.length();Y=this._clampDistance(B*this._scale);let Q=B-Y;this.object.position.addScaledVector(this._dollyDirection,Q),this.object.updateMatrixWorld(),D=!!Q}else if(this.object.isOrthographicCamera){let B=new o8(this._mouse.x,this._mouse.y,0);B.unproject(this.object);let Q=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),D=Q!==this.object.zoom;let W=new o8(this._mouse.x,this._mouse.y,0);W.unproject(this.object),this.object.position.sub(W).add(B),this.object.updateMatrixWorld(),Y=X8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Y!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Y).add(this.object.position);else if(v3.origin.copy(this.object.position),v3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(v3.direction))<o6)this.object.lookAt(this.target);else z5.setFromNormalAndCoplanarPoint(this.object.up,this.target),v3.intersectPlane(z5,this.target)}else if(this.object.isOrthographicCamera){let Y=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Y!==this.object.zoom)this.object.updateProjectionMatrix(),D=!0}if(this._scale=1,this._performCursorZoom=!1,D||this._lastPosition.distanceToSquared(this.object.position)>X0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>X0||this._lastTargetPosition.distanceToSquared(this.target)>X0)return this.dispatchEvent(j5),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return C8/60*this.autoRotateSpeed*$;else return C8/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){X8.setFromMatrixColumn(J,0),X8.multiplyScalar(-$),this._panOffset.add(X8)}_panUp($,J){if(this.screenSpacePanning===!0)X8.setFromMatrixColumn(J,1);else X8.setFromMatrixColumn(J,0),X8.crossVectors(this.object.up,X8);X8.multiplyScalar($),this._panOffset.add(X8)}_pan($,J){let X=this.domElement;if(this.object.isPerspectiveCamera){let U=this.object.position;X8.copy(U).sub(this.target);let D=X8.length();D*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*D/X.clientHeight,this.object.matrix),this._panUp(2*J*D/X.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/X.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/X.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let X=this.domElement.getBoundingClientRect(),U=$-X.left,D=J-X.top,Y=X.width,B=X.height;this._mouse.x=U/Y*2-1,this._mouse.y=-(D/B)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(C8*this._rotateDelta.x/J.clientHeight),this._rotateUp(C8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(C8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-C8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(C8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-C8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),U=0.5*($.pageY+J.y);this._rotateStart.set(X,U)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),U=0.5*($.pageY+J.y);this._panStart.set(X,U)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,U=$.pageY-J.y,D=Math.sqrt(X*X+U*U);this._dollyStart.set(0,D)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),U=0.5*($.pageX+X.x),D=0.5*($.pageY+X.y);this._rotateEnd.set(U,D)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(C8*this._rotateDelta.x/J.clientHeight),this._rotateUp(C8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),U=0.5*($.pageY+J.y);this._panEnd.set(X,U)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,U=$.pageY-J.y,D=Math.sqrt(X*X+U*U);this._dollyEnd.set(0,D),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Y=($.pageX+J.x)*0.5,B=($.pageY+J.y)*0.5;this._updateZoomParameters(Y,B)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new u8,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,X={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:X.deltaY*=16;break;case 2:X.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)X.deltaY*=10;return X}}function n6($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function i6($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function s6($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(k5),this.state=s2.NONE;break;case 1:let J=this._pointers[0],X=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:X.x,pageY:X.y});break}}function r6($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case _3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=s2.DOLLY;break;case _3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=s2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=s2.ROTATE}break;case _3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=s2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=s2.PAN}break;default:this.state=s2.NONE}if(this.state!==s2.NONE)this.dispatchEvent(Y0)}function a6($){switch(this.state){case s2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case s2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case s2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function t6($){if(this.enabled===!1||this.enableZoom===!1||this.state!==s2.NONE)return;$.preventDefault(),this.dispatchEvent(Y0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(k5)}function e6($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function $7($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case I3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=s2.TOUCH_ROTATE;break;case I3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=s2.TOUCH_PAN;break;default:this.state=s2.NONE}break;case 2:switch(this.touches.TWO){case I3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=s2.TOUCH_DOLLY_PAN;break;case I3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=s2.TOUCH_DOLLY_ROTATE;break;default:this.state=s2.NONE}break;default:this.state=s2.NONE}if(this.state!==s2.NONE)this.dispatchEvent(Y0)}function J7($){switch(this._trackPointer($),this.state){case s2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case s2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case s2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case s2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=s2.NONE}}function Z7($){if(this.enabled===!1)return;$.preventDefault()}function K7($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function X7($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as E1 from"three";import*as U8 from"three";function w5($,J,X,U,D){let Y=!1,B=null,Q=0,W=new U8.Box3;for(let G of J.models)if(G.signs)W.expandByPoint(new U8.Vector3(...G.bounds.slice(0,3))),W.expandByPoint(new U8.Vector3(...G.bounds.slice(3)));return function(A){let Z=J.signTexture;if(!Z||B||Y||Date.now()<Q||!A.intersectsBox(W))return;Y=!0,Q8(X+Z.file+"?v="+J.geometryRevision,{priority:"low"}).then((N)=>{N.anisotropy=8;let V=[],M=[],q=[];for(let L of J.models){let _=L.signs;if(!_)continue;for(let z=0;z<_.length;z+=5){for(let S=0;S<3;S++)V.push(L.origin[S]+_[z+S]/64);M.push(_[z+3]/(16*Z.size[0]),_[z+4]/(16*Z.size[1]))}}for(let L=0;L<V.length/9;L++){let _=(c)=>V.slice(L*9+c*3,L*9+c*3+3),z=(c)=>M.slice(L*6+c*2,L*6+c*2+2),[S,w,T]=[_(0),_(1),_(2)],[d,f,t]=[z(0),z(1),z(2)],M1=[0,1,2].map((c)=>w[c]-S[c]),p=[0,1,2].map((c)=>T[c]-S[c]),u=[f[0]-d[0],f[1]-d[1]],$1=[t[0]-d[0],t[1]-d[1]],O=u[0]*$1[1]-u[1]*$1[0]||0.000000000001,m=[0,1,2].map((c)=>(M1[c]*$1[1]-p[c]*u[1])/O),J1=[0,1,2].map((c)=>(p[c]*u[0]-M1[c]*$1[0])/O),y=[-(m[1]*J1[2]-m[2]*J1[1]),-(m[2]*J1[0]-m[0]*J1[2]),-(m[0]*J1[1]-m[1]*J1[0])],n=Math.hypot(...y)||1;for(let c=0;c<3;c++)q.push(y[0]/n,y[1]/n,y[2]/n)}let P=new U8.BufferGeometry;P.setAttribute("position",new U8.Float32BufferAttribute(V,3)),P.setAttribute("uv",new U8.Float32BufferAttribute(M,2)),P.setAttribute("facing",new U8.Float32BufferAttribute(q,3));let R=new U8.ShaderMaterial({uniforms:{...U,lettering:{value:N}},side:U8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          attribute vec3 facing;
          varying vec2 coord; varying vec3 world; varying vec3 side;
          void main(){coord=uv;world=position;side=facing;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${J8}
          varying vec2 coord; varying vec3 world; varying vec3 side; uniform sampler2D lettering;
          void main(){
            // Seen from behind: the reading side faces away from the camera (orthographic or not).
            vec3 toEye=isOrthographic?vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):cameraPosition-world;
            if(dot(side,toEye)<=0.)discard;
            vec4 ink=texture2D(lettering,coord);
            if(ink.a<.38)discard;
            vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
            gl_FragColor=vec4(sceneLight(ink.rgb,world,normal,.0,.55,.12),1.);
          }
        `});B=new U8.Mesh(P,R),d8(B,()=>{$.add(B),D()})},()=>{Y=!1,Q=Date.now()+5000})}}function g5($,J,X,U,D){let Y=null,B=null,Q=null,W,G=[],A=new Map;function Z(M){for(let q of M)U(q)}function N(){clearTimeout(W),Q?.terminate(),Q=null,Z(G),G=[]}function V(M){if(M!==null&&Date.now()<(A.get(M)||0))M=null;if(M===B)return;if(N(),B=M,Y)Z(Y.meshes),Y=null;if(M===null)return;W=setTimeout(()=>{let q=$[M],P=q.parts,R=0;Q=new Worker("orbit-worker.js");let L=()=>{A.set(M,Date.now()+30000),N(),B=null,D()};function _(){let[z,S]=P[R];Q.postMessage({key:M,url:"art/3d/parts/"+q.file+"-"+z+".bin.gz"+J,roofs:!0,groups:[[{index:M,origin:q.origin,offset:0,count:S,retint:q.retint}]]})}Q.onerror=L,Q.onmessage=({data:z})=>{if(z.error){L();return}if(z.batch){let S=X(z.batch);S.visible=!1,G.push(S)}if(z.done&&++R===P.length){Y={index:M,meshes:G},G=[],Q.terminate(),Q=null;for(let S of Y.meshes)S.visible=!0;D()}else if(z.done)_()},_()},180)}return{update:V,showing:(M)=>Y?.index===M,requested:()=>B,meshes:()=>Y?.meshes||[]}}import*as g8 from"three";var v5={},B0=6,x5=14;function x3(){return 0}function H0($){let J=(X)=>{let U=x3(X)>0;if(U==="FACADES"in $.defines)return;if(U)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(Z8.tier),B8(J)}function Y7($,J){let X=v5[J.includes("tsinghua")?"thu":"pku"]||{},U=new Float32Array($.length*B0*4);for(let[Y,B]of $.entries()){let Q=X[B.id];if(!Q)continue;let W=Y*B0*4,G=Q.ent||[],A=G[0]||[0,0,-1,0],Z=G[1]||[0,0,-1,0];U.set([B.bounds[1],Q.fh,Q.g,Q.st],W),U.set([Q.wall[0]/255,Q.wall[1]/255,Q.wall[2]/255,Q.sty+16*(Q.flat||0)],W+4),U.set([Q.w[0],Q.w[1],Q.w[2],Q.w[3]],W+8),U.set([Q.frame[0]/255,Q.frame[1]/255,Q.frame[2]/255,Q.px],W+12),U.set([Q.pz,A[0],A[1],A[2]*8+A[3]],W+16);let N=Q.base?(Q.base[0]>>3<<10|Q.base[1]>>3<<5|Q.base[2]>>3)*4+(Q.bs||1):0;U.set([Z[0],Z[1],Z[2]*8+Z[3],N],W+20)}let D=new g8.DataTexture(U,B0,$.length,g8.RGBAFormat,g8.FloatType);return D.needsUpdate=!0,D}function b5($,J){let X={facadeTex:{value:Y7($,J)},facadeLevel:{value:x3(Z8.tier)}};return B8((U)=>{X.facadeLevel.value=x3(U)}),X}var f5=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,y5=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${x5}.)return f;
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
}`;function u5($,J,X){let D=(v5[X.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!D||!D.ent||x3(Z8.tier)===0)return null;let Y=[],B=[],Q=[0.8,0.79,0.76],W=[0.7,0.69,0.66];function G(Z,N,V,M,q,P,R){let L=[[Z,N,V],[M,N,V],[M,q,V],[Z,q,V],[Z,N,P],[M,N,P],[M,q,P],[Z,q,P]],_=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[z,S,w,T]of _)for(let d of[z,S,w,z,w,T])Y.push(...L[d]),B.push(R[0]*255,R[1]*255,R[2]*255,x5)}for(let[Z,N,V,M]of D.ent){let T=function(d,f,t,M1,p,u,$1){let O=[Z+R*d+q*t,Z+R*f+q*t,Z+R*f+q*M1,Z+R*d+q*M1],m=[N+L*d+P*t,N+L*f+P*t,N+L*f+P*M1,N+L*d+P*M1];G(Math.min(...O),p,Math.min(...m),Math.max(...O),u,Math.max(...m),$1)},q=V===0?1:V===1?-1:0,P=V===3?1:V===4?-1:0,R=P,L=-q,_=$.bounds[1],z=M/2+0.7,S=M>3?2.2:1.6,w=Math.min(D.g-0.25,3.05);if(T(-z,z,-0.4,S,_+w-0.22,_+w,Q),M>3)T(-z+0.15,-z+0.4,S-0.35,S-0.1,_,_+w-0.22,W),T(z-0.4,z-0.15,S-0.35,S-0.1,_,_+w-0.22,W);for(let d=0;d<3;d++)T(-z+0.2-d*0.12,z-0.2+d*0.12,-0.3,0.5+(d+1)*0.32,_-0.02,_+0.38-d*0.12,W)}let A=new g8.BufferGeometry;return A.setAttribute("position",new g8.BufferAttribute(new Float32Array(Y),3)),A.setAttribute("tint",new g8.BufferAttribute(new Uint8Array(B),4,!0)),A.setAttribute("owner",new g8.BufferAttribute(new Uint16Array(Y.length/3).fill(J),1)),A.computeBoundingSphere(),A.computeBoundingBox(),A}import*as v8 from"three";function h5($,J){let X=1/0,U=1/0,D=1/0,Y=-1/0,B=-1/0,Q=-1/0;for(let W=0;W<J.length;W+=3){let G=J[W],A=J[W+1],Z=J[W+2];if(G<X)X=G;if(G>Y)Y=G;if(A<U)U=A;if(A>B)B=A;if(Z<D)D=Z;if(Z>Q)Q=Z}if(!(X<=Y)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new v8.Box3(new v8.Vector3(X,U,D),new v8.Vector3(Y,B,Q)),$.boundingSphere=new v8.Sphere(new v8.Vector3((X+Y)/2,(U+B)/2,(D+Q)/2),Math.hypot(Y-X,B-U,Q-D)/2)}function p5($){let J=1/0,X=1/0,U=1/0,D=-1/0,Y=-1/0,B=-1/0;for(let Q=0;Q<$.length;Q+=3){let W=$[Q],G=$[Q+1],A=$[Q+2];if(W<J)J=W;if(W>D)D=W;if(G<X)X=G;if(G>Y)Y=G;if(A<U)U=A;if(A>B)B=A}return J<=D?new v8.Box3(new v8.Vector3(J,X,U),new v8.Vector3(D,Y,B)):new v8.Box3}import*as a1 from"three";var Q7=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],B7=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],H7=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],V7=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class V0 extends Error{}var T3=null;function W7(){if(T3)return T3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};T3=class{constructor(X){this.real=X,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=T3.prototype;for(let X of H7)if(X in $)J[X]=function(...U){this.ops.push(1,X,U)};for(let X of Q7)if(X in $)J[X]=function(...U){if(this.ops.push(1,X,U),this.mirror[X](...U),X==="save")this.stack.push({...this.state});else if(X==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let X of B7)if(X in $)J[X]=function(...U){return this.real[X](...U)};for(let X of V7)if(X in $)Object.defineProperty(J,X,{get(){return X in this.state?this.state[X]:this.real[X]},set(U){this.state[X]=U,this.ops.push(0,X,U)}});for(let X of Object.getOwnPropertyNames($))if(!(X in J)&&typeof Object.getOwnPropertyDescriptor($,X).value==="function")J[X]=()=>{throw new V0(X)};return T3}var b3=null;function m5($,J,X){let U=W7();if(!b3){let Y=document.createElement("canvas");Y.width=Y.height=1,b3=Y.getContext("2d")}b3.setTransform($.getTransform());let D=new U($);D.mirror=b3;try{J(D,...X)}catch(Y){if(Y instanceof V0)return null;throw Y}return D.ops}function c5($,J,X,U){let D=X;while(D<J.length){let Y=Math.min(J.length,D+1536);for(;D<Y;D+=3)if(J[D]===0)$[J[D+1]]=J[D+2];else $[J[D+1]](...J[D+2]);if(performance.now()>=U)break}return D}function d5($,J,X){$.updateMatrixWorld(!0);let U=new Map;$.traverse((Y)=>{if(Y.isMesh&&Y.geometry?.attributes.position)U.set(Y.geometry,(U.get(Y.geometry)||0)+1)});let D=0;return $.traverse((Y)=>{if(!Y.isMesh||Y.isInstancedMesh||!Y.geometry?.attributes.position)return;let B=Y.matrixWorld.elements,Q=Y.geometry.attributes.position;if(Math.abs(B[1])>0.000001||Math.abs(B[9])>0.000001||Math.abs(B[4])>0.000001||Math.abs(B[6])>0.000001||!(B[5]>0))return;let W=Q,G=!1;for(let A=0;A<Q.count;A++){let Z=Q.getX(A),N=Q.getY(A),V=Q.getZ(A),M=B[1]*Z+B[5]*N+B[9]*V+B[13];if(M>X+0.12)continue;let q=B[0]*Z+B[4]*N+B[8]*V+B[12],P=B[2]*Z+B[6]*N+B[10]*V+B[14],R=J(q,P);if(!(M-R>0.1))continue;if(!G){if(U.get(Y.geometry)>1)Y.geometry=Y.geometry.clone(),U.set(Y.geometry,1);W=Y.geometry.attributes.position,G=!0}W.setY(A,N+(R-0.05-M)/B[5]),D++}if(G)W.needsUpdate=!0,Y.geometry.computeBoundingBox(),Y.geometry.computeBoundingSphere()}),D}var r8=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-xkxmn6vg.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-yqvtsezy.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-n3nmqw6z.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-96fvzf35.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-2v3wesbz.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-aywcmeym.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-vgafjnt2.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-wmbs6ta9.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-e7bdcc5w.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-dps41tf0.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-3228yvqz.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-8tx77br9.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-2tf5t2zg.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-f8k38kna.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-p79pgmmw.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-cd735cts.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-f46ce4aj.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-85kats1s.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-t5ctf9ja.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-5x0qfngt.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-fywehm4j.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-sb1x2ad7.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-s2q8jmeq.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-s2q8jmeq.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-e3w4g6j6.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-nvp0bfqc.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-maa2czcg.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-6nnaqx0z.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-tpdazgf7.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-77by9mq8.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-bwk546ed.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-507b9f2z.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-31tf2xsz.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-9gsg9m6k.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-42f7y8za.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-3da0r9g5.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-5hpz7d2e.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-7jav9ykh.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-3ceqj1wc.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-3ceqj1wc.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-3ceqj1wc.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-sxrgne9m.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-fc9ez2rg.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-fc9ez2rg.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-fc9ez2rg.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-fc9ez2rg.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-f8s1rktw.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-t6j4z6r8.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-tg7m16ee.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-tdtr9jn3.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-540w3pze.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-bc6pbftk.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-xqfha6jf.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-v91zzg13.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-hdmjsbyg.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-0tr75qeg.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-chh4h4d8.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-797jhp9p.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-6z3j7nb9.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-h1krzmv8.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-x4ydn30k.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-yr35ykfs.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-btjkf6xp.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-mdqp21gn.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-e221nnrj.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-17ezxexh.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-rmmnvb3d.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-nd9cjrdq.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-zfsw53dp.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-nwwad7n7.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-jt2xtkw7.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-qa8jx2fz.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-e4rwmgnx.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-9hebftbs.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-zva0peht.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-495m9s22.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-4s4yx262.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-68t230nr.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-r3javsb5.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-ptweedbd.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-ptweedbd.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-cqma8dta.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-2gasf9kj.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-jm6yshgq.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-9j463ca6.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-qdmetapp.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-mmqtfy1b.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-xe4pvjkr.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-5n12dkwm.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-q1m25q42.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-g6pwczhn.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-fepdq399.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-mbacz5dr.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-h07dv7aw.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-d6qd5cmf.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-rcndt88z.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-0wsa9pb9.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-tn12kz63.js")}],W0=[8000,20000,40000],o5=[[453.4,134.8,7]];function M0($){let J=r8.find((X)=>X.view&&(X.replaces.includes($)||X.place===$||X.clip?.model===$));return J?{tilt:25,...J.view}:null}function l5($={}){let J={...T1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new a1.Vector3(...i5($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new a1.Vector2(0,1)},flood:{value:new a1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new a1.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},X={};if($.fine)X.FINE=1;if($.flat)X.FLAT=1;if($.batch)X.BATCH=1;if($.vine)X.VINE=1;if($.lawn)X.LAWN=1;if($.roofTiles)X.ROOF_TILES=1;return new a1.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??a1.FrontSide,defines:X,vertexShader:`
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
      ${J8}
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
      }`})}var N0=new WeakMap;function n5($){if(N0.has($))return N0.get($);let J=$.image,X=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),U=()=>[1,1,1,1];try{let D=document.createElement("canvas");D.width=D.height=X;let Y=D.getContext("2d",{willReadFrequently:!0});Y.drawImage(J,0,0,X,X);let B=Y.getImageData(0,0,X,X).data,Q=new Float64Array((X+1)*(X+1)*4);for(let A=0;A<X;A++)for(let Z=0;Z<X;Z++)for(let N=0;N<4;N++){let V=((A+1)*(X+1)+Z+1)*4+N;Q[V]=B[(A*X+Z)*4+N]/255+Q[V-4]+Q[V-(X+1)*4]-Q[V-(X+1)*4-4]}let W=(A,Z,N,V,M)=>{let q=(N-A)*(V-Z);for(let P=0;P<4;P++)M[P]+=Q[(V*(X+1)+N)*4+P]-Q[(Z*(X+1)+N)*4+P]-Q[(V*(X+1)+A)*4+P]+Q[(Z*(X+1)+A)*4+P];return q},G=(A,Z)=>{if(Z-A>=1)return[[0,X]];let N=A-Math.floor(A),V=N+(Z-A),M=Math.floor(N*X),q=Math.max(M+1,Math.ceil(V*X));return q<=X?[[M,q]]:[[M,X],[0,q-X]]};U=(A,Z,N,V)=>{let M=[0,0,0,0],q=0;if($.flipY){let P=1-V;V=1-Z,Z=P}for(let[P,R]of G(A,N))for(let[L,_]of G(Z,V))q+=W(P,L,R,_,M);return M.map((P)=>P/Math.max(1,q))}}catch{}return N0.set($,U),U}function N7($,J){let X=[],U=[],D=[],Y=[];$.updateMatrixWorld(!0);let B=new a1.Vector3;return $.traverse((Q)=>{if(!Q.isMesh)return;let W=Q.geometry.index?Q.geometry.toNonIndexed():Q.geometry,G=Q.material.uniforms||{},A=W.attributes.position,Z=W.attributes.color,N=W.attributes.uv,V=G.hasMap?.value>0.5?G.map.value:null,M=V?n5(V):null,q=G.tintColor?.value||{x:1,y:1,z:1},P=G.glow?.value||0,R=G.flood?.value;for(let L=0;L+2<A.count;L+=3){let _=[1,1,1,1];if(M&&N){let z=[N.getX(L),N.getX(L+1),N.getX(L+2)],S=[N.getY(L),N.getY(L+1),N.getY(L+2)];_=M(Math.min(...z),Math.min(...S),Math.max(...z)+0.0001,Math.max(...S)+0.0001)}for(let z=L;z<L+3;z++){B.fromBufferAttribute(A,z).applyMatrix4(Q.matrixWorld),X.push(B.x,B.y,B.z);let S=Z?Z.getX(z):1,w=Z?Z.getY(z):1,T=Z?Z.getZ(z):1;U.push(S*q.x*_[0],w*q.y*_[1],T*q.z*_[2]);let d=R?.x>0?R.x*Math.exp(-Math.max(0,B.y-R.y)/R.z)*(0.3*S*q.x*_[0]+0.59*w*q.y*_[1]+0.11*T*q.z*_[2])*1.1:0;D.push(P*(1-_[3])+d),Y.push(J)}}}),{pos:X,col:U,glow:D,slots:Y}}function i5($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function M7($,J){let X=[],U=0;for(let Z of $){let N=Z.geometry;if(N.index)N=N.toNonIndexed();if(Z.matrix)N=N.clone().applyMatrix4(Z.matrix);if(!N.attributes.normal)N.computeVertexNormals();let V=N.attributes.position.array,M=N.attributes.normal.array,q=N.attributes.uv?.array,P=V.length/3;if(Z.uv){let[R,L,_,z]=Z.uv,S=new Float32Array(P*2);for(let w=0;w<P;w++){let T=q?Math.min(1,Math.max(0,q[2*w])):0.5,d=q?Math.min(1,Math.max(0,q[2*w+1])):0.5;S[2*w]=R+T*_,S[2*w+1]=L+(1-d)*z}q=S}X.push({part:Z,p:V,n:M,uv:q,count:P}),U+=P}let D=new Float32Array(U*3),Y=new Float32Array(U*3),B=new Float32Array(U*3),Q=new Float32Array(U*2),W=0;for(let{part:Z,p:N,n:V,uv:M,count:q}of X){if(D.set(N,W*3),Y.set(V.length===N.length?V:V.subarray(0,N.length),W*3),Z.colors)B.set(Z.colors.length>q*3?Z.colors.slice(0,q*3):Z.colors,W*3);else{let[P,R,L]=i5(Z.color??16777215);for(let _=W*3,z=(W+q)*3;_<z;_+=3)B[_]=P,B[_+1]=R,B[_+2]=L}if(M)Q.set(M.length>q*2?M.subarray(0,q*2):M,W*2);W+=q}let G=new a1.BufferGeometry;G.setAttribute("position",new a1.BufferAttribute(D,3)),G.setAttribute("normal",new a1.BufferAttribute(Y,3)),G.setAttribute("color",new a1.BufferAttribute(B,3)),G.setAttribute("uv",new a1.BufferAttribute(Q,2)),G.computeBoundingSphere(),G.computeBoundingBox();let A=new a1.Mesh(G,J);return A.layers.enable(2),A}function U7($){let J=0;return $.traverse((X)=>{if(X.isMesh){let U=X.geometry;J+=(U.index?U.index.count:U.attributes.position.count)/3}}),J}function h8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let X=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let U of X){for(let D of Object.keys(U.uniforms||{}))if(D==="map"&&U.uniforms.map.value)U.uniforms.map.value.dispose();U.dispose()}})}function s5($,J,X,U,D=()=>{}){let Y=0,B=120,Q=()=>{if(!Y)Y=setTimeout(()=>{Y=0,D()},B)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let W=new a1.Group;W.name="landmarks",$.add(W);let G=new a1.Frustum,A=new a1.Matrix4,Z=[];for(let H of r8){if(!H.load)continue;let I=J.find((s)=>s.campus===H.campus);if(!I)continue;let b=H.replaces.map((s)=>I.models.find((o1)=>o1.id===s)).filter(Boolean);if(H.replaces.length&&!b.length)continue;let H1=H.clip&&I.models.find((s)=>s.id===H.clip.model);if(H.clip&&!H1)continue;if(H1&&!b.length)b.push(H1);let Q1=new a1.Box3;if(b.length&&!H.at)for(let s of b)Q1.expandByPoint(new a1.Vector3(...s.bounds.slice(0,3))),Q1.expandByPoint(new a1.Vector3(...s.bounds.slice(3)));else{let[s,o1]=H.at,S1=X(s,o1),A1=H.radius;Q1.set(new a1.Vector3(s-A1,S1-1,o1-A1),new a1.Vector3(s+A1,S1+A1*1.5,o1+A1))}let r=b[0],D1=r?{origin:r.origin,bounds:r.bounds,ground:r.bounds[1],center:{x:(r.bounds[0]+r.bounds[3])/2,z:(r.bounds[2]+r.bounds[5])/2},size:{x:r.bounds[3]-r.bounds[0],y:r.bounds[4]-r.bounds[1],z:r.bounds[5]-r.bounds[2]}}:{origin:[H.at[0],X(...H.at),H.at[1]],bounds:Q1.min.toArray().concat(Q1.max.toArray()),ground:X(...H.at),center:{x:H.at[0],z:H.at[1]},size:{x:H.radius*2,y:H.radius*1.5,z:H.radius*2}};Z.push({spec:H,region:I,anchor:D1,box:Q1,size:Q1.getSize(new a1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:Z.length,baked:null})}let N=Math.max(1,Z.length),V=new Uint8Array(N).fill(255),M=new a1.DataTexture(V,N,1,a1.RedFormat,a1.UnsignedByteType);M.needsUpdate=!0;let q=l5({batch:!0,flat:!0,side:a1.DoubleSide,snow:0.8,wet:0.4,hidden:M,hiddenCount:N}),P=new Map,R=!1;function L(H,I){return _(H,I?1:0)}function _(H,I){return S(H,I>=1?255:Math.round(Math.max(0,I)*127))}function z(H,I){return S(H,I<=0?255:I>=1?0:128+Math.round(I*126))}function S(H,I){if(V[H.slot]===I)return!1;return V[H.slot]=I,M.needsUpdate=!0,!0}function w(){for(let H of Z)if(H.target==="far"&&H.shown!=="far"&&(H.shown!==null||!H.hidden)&&t(H))u(H,"far")}let T=260,d=new Set,f=0,t=(H)=>{let I=P.get(H.spec.campus);return Boolean(H.baked&&I?.mesh&&!I.dirty&&I.mesh.parent)};function M1(H){let I=d.delete(H);H.fade=null;let b=H.built.get("prev");if(b&&H.shown!=="prev")H.built.delete("prev"),W.remove(b),h8(b),I=!0;for(let[H1,Q1]of H.built){let r=H1===H.shown,D1=Q1.userData.fade?.value;if(Q1.visible!==r||D1&&(D1.x!==0||D1.y!==1))I=!0;Q1.visible=r,D1?.set(0,1)}return L(H,H.shown!=="far")||I}function p(H){f=0;for(let I of d){let b=I.fade;b.elapsed=(b.elapsed||0)+(b.last===void 0?0:Math.min(50,Math.max(0,H-b.last))),b.last=H;let H1=Math.min(1,b.elapsed/b.duration);if(H1>=1){if(M1(I),I.clipAfter)I.clipAfter=!1,B2(I);if(b.voxels||b.from!=="far"&&b.from!==null)Q();continue}if(b.voxels){let r=b.voxels!=="near";for(let[D1,s]of I.built)if(s.visible=D1===b.to,D1===b.to)s.userData.fade?.value.set(...r?[0,H1]:[1-H1,1]);if(b.to!=="far")L(I,!0);else if(r)z(I,H1);else _(I,1-H1);continue}let Q1=b.to==="far"?1-H1:H1;for(let[r,D1]of I.built){let s=r===b.to?!0:r===b.from?!1:null;if(D1.visible=s!==null,s!==null)D1.userData.fade?.value.set(...s===(b.to!=="far")?[0,Q1]:[Q1,1])}if(b.to==="far"||b.from==="far")_(I,Q1);else L(I,!0)}if(U(),d.size)f=requestAnimationFrame(p)}function u(H,I){if(H.fade?.to===I)return;if(H.ahead===I)H.ahead=void 0,l1.delete(H);let b=H.fade?H.fade.to:H.shown;if(b===null&&H.hidden&&V[H.slot]===0&&t(H))b="far";let H1=H.fade?M1(H):!1,Q1=I==="far"?t(H):H.built.has(I),r=b!==null&&(b==="far"?t(H):H.built.has(b));if(I==="far"&&!Q1&&r){if(H1)U();return}if(I==="far"&&!Q1&&b===null&&!H.hidden){if(H1)U();return}if(b===null&&Q1&&$1(H,I))return;if(H.shown=I,b===I||!Q1||!r){if(M1(H)||H1)U();return}if(H.fade={from:b,to:I,start:performance.now(),duration:T},d.add(H),!f)f=requestAnimationFrame(p);if(I!=="far")Q()}function $1(H,I){if(H.hidden&&(H.spec.replaces.length||H.spec.clip))return!1;let b=H.region.architecture,H1=new Set(H.spec.replaces.map((D1)=>b.level(D1))),Q1=!H.spec.replaces.length||H.spec.clip?"none":H1.size===1?[...H1][0]:null;if(!Q1){if(H.voxelTries=(H.voxelTries||0)+1,H.voxelTries>4)return!1;for(let D1 of H.spec.replaces)if(b.level(D1)==="near")b.yieldTo(D1);return clearTimeout(H.voxelTimer),H.voxelTimer=setTimeout(()=>{if(H.shown===null&&H.target===I&&!H.fade)u(H,I)},T+80),!0}H.voxelTries=0;let r=T;if(H.spec.clip)H.clipAfter=!0;else{for(let D1 of H.spec.replaces)b.replace(D1,!0,r);H.hidden=!0}if(H.shown=I,H.fade={from:null,to:I,start:performance.now(),duration:r,voxels:Q1},d.add(H),!f)f=requestAnimationFrame(p);return Q(),!0}function O(){R=!1;for(let[H,I]of P){if(!I.dirty)continue;I.dirty=!1;let b=Z.filter((U1)=>U1.spec.campus===H&&U1.baked),H1=b.reduce((U1,H2)=>U1+H2.baked.slots.length,0),Q1=new Float32Array(H1*3),r=new Float32Array(H1*3),D1=new Float32Array(H1),s=new Float32Array(H1),o1=0;for(let U1 of b)Q1.set(U1.baked.pos,o1*3),r.set(U1.baked.col,o1*3),D1.set(U1.baked.glow,o1),s.set(U1.baked.slots,o1),o1+=U1.baked.slots.length;let S1=new a1.BufferGeometry;S1.setAttribute("position",new a1.BufferAttribute(Q1,3)),S1.setAttribute("color",new a1.BufferAttribute(r,3)),S1.setAttribute("glowAmount",new a1.BufferAttribute(D1,1)),S1.setAttribute("slot",new a1.BufferAttribute(s,1)),S1.setAttribute("normal",new a1.BufferAttribute(new Float32Array(H1*3),3)),S1.setAttribute("uv",new a1.BufferAttribute(new Float32Array(H1*2),2));let A1=new a1.Box3;for(let U1 of b)A1.union(U1.baked.box);if(S1.boundingBox=A1,S1.boundingSphere=A1.isEmpty()?new a1.Sphere:A1.getBoundingSphere(new a1.Sphere),I.mesh)I.mesh.geometry.dispose(),I.mesh.geometry=S1;else{I.mesh=new a1.Mesh(S1,q),I.mesh.renderOrder=l8,I.mesh.layers.enable(2),I.mesh.userData.batch=H,I.mesh.frustumCulled=!0;let U1=I.mesh;d8(U1,()=>{W.add(U1),w(),Q(),U()})}}w(),Q(),U()}function m(H,I){let b=N7(I,H.slot);return b.box=p5(b.pos),b.textureSize=m2().textureSize,h8(I),b}function J1(H,I){H.baked=I?m(H,I):H.prebaked,H.prebaked=null;let b=P.get(H.spec.campus)||{mesh:null,dirty:!1};if(P.set(H.spec.campus,b),b.dirty=!0,!R)R=!0,setTimeout(O,120)}function y(H,I,b=!1){let Q1=m2().textureSize,r=[];return r.fade={value:new a1.Vector2(0,1)},{THREE:a1,detail:I,budget:W0[I],anchor:H.anchor,ground:X,textureSize:Q1,paints:r,material:(D1)=>l5({fade:r.fade,ground:H.anchor.ground,planSide:Math.min(H.anchor.size.x,H.anchor.size.z),...H.spec.floodlit?{flood:{strength:H.spec.floodlit,base:H.anchor.ground,reach:H.spec.floodReach}}:{},...D1}),merge:M7,dispose:h8,canvas(D1,s,o1){let S1=Math.min(1,Q1/Math.max(D1,s)),A1=document.createElement("canvas");A1.width=Math.max(1,Math.round(D1*S1)),A1.height=Math.max(1,Math.round(s*S1));let U1=A1.getContext("2d",b?{willReadFrequently:!0}:void 0);U1.scale(S1,S1);for(let E of[o1].flat())r.push({c:U1,draw:E,args:[D1,s]});let H2=new a1.CanvasTexture(A1);return r.textures=[...r.textures||[],H2],H2.flipY=!1,H2.anisotropy=4,H2.wrapS=H2.wrapT=a1.RepeatWrapping,H2}}}let n=null;function c(H,I,b=!1){let H1=b?"far":I,Q1=m2().textureSize,r=H.prebuilt.get(H1);if(r){if(H.prebuilt.delete(H1),r.textureSize===Q1)return r.object;h8(r.object)}if(n)return null;try{let D1=y(H,I,b),s=H.module.build(D1);if(H.module.footing!==!1)d5(s,X,H.anchor.ground);s.userData.fade=D1.paints.fade;let o1=U7(s);if(o1>W0[I])console.warn("Landmark",H.spec.id,"detail",I,"uses",o1,"triangles (budget",W0[I]+")");let S1=[...D1.paints];if(b)for(let A1 of D1.paints.textures||[])S1.push(()=>n5(A1));if(!S1.length)return s;return n={entry:H,key:H1,object:s,steps:S1,textures:D1.paints.textures||[],textureSize:Q1,bake:b},null}catch(D1){return console.error("Landmark",H.spec.id,D1),H.failed=Date.now()+60000,null}}function G1(H=8){let I=n,b=performance.now(),H1=b+H;try{do{if(I.ops){if(I.at=c5(I.ops.c,I.ops.list,I.at,H1),I.at<I.ops.list.length)break;I.ops=null;continue}if(performance.now()>Math.max(b+3,H1-5))break;let Q1=I.steps.shift();if(typeof Q1==="function"){Q1();continue}let r=m5(Q1.c,Q1.draw,Q1.args);if(r)I.ops={c:Q1.c,list:r},I.at=0;else Q1.draw(Q1.c,...Q1.args)}while((I.steps.length||I.ops)&&performance.now()<H1)}catch(Q1){return console.error("Landmark",I.entry.spec.id,Q1),I.entry.failed=Date.now()+60000,n=null,h8(I.object),!0}if(I.steps.length||I.ops)return!1;for(let Q1 of I.textures)Q1.needsUpdate=!0;return n=null,I.entry.prebuilt.set(I.key,{object:I.object,textureSize:I.textureSize}),!0}let R1=(H)=>H.prebaked?.textureSize===m2().textureSize,x1=(H,I,b)=>{let H1=m2().textureSize;if(b)return H.baked?.textureSize===H1;return(H.pending.get(I)||H.built.get(I))?.userData.textureSize===H1};function y1(H,I,b){let H1=b?"far":I;if(H.target=H1,H.shown===H1&&x1(H,I,b))return;if(b){if(!x1(H,0,!0))if(R1(H))J1(H,null);else{let Q1=c(H,0,!0);if(!Q1)return;J1(H,Q1)}u(H,"far")}else if(!x1(H,I,!1)){let Q1=c(H,I);if(!Q1)return;if(N2(H,I,Q1),H.shown===null&&!H.baked)return;if(H.shown===null)u(H,"far")}else if(H.built.has(I))u(H,I);B2(H)}function N2(H,I,b,H1=!1){b.userData.textureSize=m2().textureSize,b.name=H.spec.id,b.traverse((Q1)=>{if(Q1.isMesh){if(!Q1.userData.noShadow)Q1.layers.enable(2);if(Q1.userData.landmark=H,!Q1.material.transparent)Q1.renderOrder=l8}}),H.pending.set(I,b),d8(b,()=>{if(H.pending.get(I)!==b){h8(b);return}H.pending.delete(I);let Q1=H.built.get(I);if(Q1&&H.target!==I&&(H.shown===I||H.fade?.from===I||H.fade?.to===I)){h8(b);return}if(Q1){if(H.fade)M1(H);if(H.shown===I&&H.target===I){let r=H.built.get("prev");if(r)W.remove(r),h8(r);H.built.set("prev",Q1),H.shown="prev"}else W.remove(Q1),h8(Q1)}if(H.built.set(I,b),b.visible=!1,W.add(b),H1&&H.target!==I){H.ahead=I,l1.add(H);return}if(H.target===I){if(Q1&&H.shown===I)H.shown=null;u(H,I),B2(H)}Q(),U()})}function B2(H){if(H.hidden||H.shown===null||H.clipAfter)return;H.hidden=!0;for(let I of H.spec.replaces)H.region.architecture.replace(I,!0);if(H.spec.clip){let I=H.anchor.ground;H.clipBoxes??=H.spec.clip.boxes.map(([b,H1,Q1,r,D1,s])=>[b,H1+I,Q1,r,D1+I,s]),H.region.architecture.clip(H.spec.clip.model,H.clipBoxes,!0)}Q()}let E2=new Map,u1=0,I1=!1,x=0,w1=250,b1=new a1.Matrix4,v1=0,K2=()=>I1&&performance.now()-x<w1,X2=globalThis.requestIdleCallback?(H)=>requestIdleCallback(H,{timeout:250}):(H)=>setTimeout(H,30);function B1(H){if(u1=0,n){let b=!K2()&&H?.timeRemaining?Math.min(40,Math.max(8,H.timeRemaining())):8;if(G1(b)){if(Z2)Y2(...Z2)}if(!u1&&(n||E2.size||!i1))u1=X2(B1);return}let I=null;for(let[b,H1]of E2)if(!I||H1.priority>I[1].priority)I=[b,H1];if(!I){if(K2()){u1=setTimeout(B1,Math.max(40,w1-(performance.now()-x)));return}if(X1())u1=X2(B1);return}if(K2()&&!I[0].prebuilt.has(I[1].far?"far":I[1].detail)&&!x1(I[0],I[1].detail,I[1].far)&&!(I[1].far&&R1(I[0]))){u1=setTimeout(B1,Math.max(40,w1-(performance.now()-x)));return}if(E2.delete(I[0]),y1(I[0],I[1].detail,I[1].far),E2.size||n||!i1)u1=X2(B1)}let l1=new Set,i1=!1,J2=!1,M2=new a1.Ray,e=new a1.Vector3;function X1(){if(i1||!Z2||n)return!1;let H=m2(),I=H.textureSize,b=H.landmarkAhead??0,H1=Math.min(H.landmarkDetail,1),Q1=Z2[0];M2.origin.setFromMatrixPosition(Q1.matrixWorld),Q1.getWorldDirection(M2.direction);let r=Z.filter((U1)=>!(Date.now()<U1.failed)&&!U1.loading).map((U1)=>[Math.sqrt(M2.distanceSqToPoint(U1.box.getCenter(e))),U1]),D1=r.sort((U1,H2)=>U1[0]-H2[0]).map((U1)=>U1[1]),s=r.map(([U1,H2])=>[U1/Math.max(H2.size,1),H2]).sort((U1,H2)=>U1[0]-H2[0]).slice(0,b).map((U1)=>U1[1]);if(l1.size>b){let U1=null,H2=-1;for(let E of l1){let k=E.ahead;if(s.includes(E)||E.target===k||E.shown===k||E.fade?.to===k||E.fade?.from===k)continue;let h=M2.distanceSqToPoint(E.box.getCenter(e));if(h>H2)H2=h,U1=E}if(U1){let E=U1.built.get(U1.ahead);if(E)W.remove(E),h8(E),U1.built.delete(U1.ahead);U1.ahead=void 0,l1.delete(U1)}}let o1=D1.find((U1)=>U1.baked?.textureSize!==I&&U1.prebaked?.textureSize!==I),S1=s.find((U1)=>!U1.built.has(H1)&&!U1.pending.has(H1));J2=!J2;let A1=S1&&(J2||!o1)?S1:o1;if(A1){if(!A1.module)return A1.loading=!0,A1.spec.load().then((U1)=>{if(A1.module=U1.default,A1.loading=!1,!u1)u1=X2(B1)}).catch((U1)=>{A1.loading=!1,A1.failed=Date.now()+30000,console.warn("Landmark module",A1.spec.id,U1)}),!0;if(A1===o1){let U1=c(A1,0,!0);if(U1)A1.prebaked=m(A1,U1)}else{let U1=c(A1,H1);if(U1)N2(A1,H1,U1,!0)}return!0}return i1=!0,!1}function F1(H,I,b,H1){if(x1(H,I,b)||b&&R1(H)){E2.delete(H),y1(H,I,b);return}if(H.shown===null&&H.hidden&&!H.fade){let Q1=[...H.built.keys()].filter((D1)=>D1!=="prev").sort((D1,s)=>Math.abs(D1-I)-Math.abs(s-I)),r=b&&t(H)?"far":Q1.length?Q1[0]:t(H)?"far":null;if(r!==null)H.target=r,u(H,r)}if(E2.set(H,{detail:I,far:b,priority:H1}),!u1)u1=X2(B1)}function f1(H){if(H.shown===null)return;H.target=null;let I=d.delete(H);H.fade=null;for(let b of H.built.values())I||=b.visible,b.visible=!1,b.userData.fade?.value.set(0,1);if(H.baked)I=L(H,!1)||I;if(H.shown=null,I)U()}let Z2=null;function Y2(H,I,b){if(Z2=[H,I,b],!b1.equals(H.matrixWorld)||H.zoom!==v1)b1.copy(H.matrixWorld),v1=H.zoom,x=performance.now(),i1=!1;A.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),G.setFromProjectionMatrix(A);let H1=m2();for(let Q1 of Z){if(!G.intersectsBox(Q1.box)){E2.delete(Q1),f1(Q1);continue}let r=Q1.size*I.clientHeight/b,D1=Q1.target??Q1.shown,s=D1!==null&&D1!=="far",o1=r<=(s?138.5:140),S1=Math.min(H1.landmarkDetail,r>(D1===2?515:520)?2:r>(s?138.5:140)?1:0);if(Q1.module){F1(Q1,S1,o1,r);continue}if(Q1.loading||Date.now()<Q1.failed)continue;Q1.loading=!0,Q1.spec.load().then((A1)=>{if(Q1.module=A1.default,Q1.loading=!1,Z2)Y2(...Z2)}).catch((A1)=>{Q1.loading=!1,Q1.failed=Date.now()+30000,console.warn("Landmark module",Q1.spec.id,A1)})}if(!u1&&!i1)u1=X2(B1)}B8(()=>{let H=m2();i1=!1;for(let I of Z){for(let[b,H1]of I.built)if(b>H.landmarkDetail){if(W.remove(H1),h8(H1),I.built.delete(b),I.shown===b)I.shown=null}for(let b of I.pending.keys())if(b>H.landmarkDetail)I.pending.delete(b)}if(Z2)Y2(...Z2)});let $2=new WeakMap;return{update:Y2,motion(H){if(I1=H,!H&&!u1&&(E2.size||n||!i1))u1=X2(B1)},bakes(){let H=0,I=new Set,b=[];for(let H1 of l1){let Q1=H;H1.built.get(H1.ahead)?.traverse((r)=>{if(!r.isMesh)return;if(!I.has(r.geometry)){I.add(r.geometry);for(let s of Object.values(r.geometry.attributes))H+=s.array.byteLength;H+=r.geometry.index?.array.byteLength||0}let D1=r.material.uniforms?.map?.value;if(D1?.image&&!I.has(D1))I.add(D1),H+=D1.image.width*D1.image.height*4}),b.push(H1.spec.id+":"+((H-Q1)/1e6).toFixed(1))}return{done:i1,ahead:l1.size,aheadMB:+(H/1e6).toFixed(1),list:b.join(" "),prebaked:Z.filter((H1)=>H1.prebaked).length,baked:Z.filter((H1)=>H1.baked).length,total:Z.length,queued:E2.size,painting:Boolean(n)}},state(){let H=Z2;if(!H)return[];return Z.filter((I)=>G.intersectsBox(I.box)).map((I)=>({id:I.spec.id,shown:I.shown,pixels:Math.round(I.size*H[1].clientHeight/H[2]),queued:E2.has(I),built:[...I.built.keys()],painting:n?.entry===I,hidden:I.hidden,batch:V[I.slot],fade:I.fade&&[I.fade.from,I.fade.to,I.fade.voxels||""].join(">"),levels:I.spec.replaces.map((b)=>I.region.architecture.level?.(b)).join(","),target:I.target,prebaked:Boolean(I.prebaked)}))},top(H){let I=Z.find((H1)=>H1.spec.place===H||H1.spec.replaces.includes(H)||H1.spec.clip?.model===H),b=I&&[...I.built.values()].find((H1)=>H1.visible);if(!b)return null;if(!$2.has(b))$2.set(b,new a1.Box3().setFromObject(b).max.y);return $2.get(b)},pick(H){let I=H.intersectObjects(W.children.filter((b)=>b.visible),!0);for(let b of I){let H1=b.object.userData.landmark;if(b.object.userData.batch){if(H1=Z[b.object.geometry.attributes.slot.getX(b.face.a)],!H1||V[H1.slot])continue}if(!H1)continue;let Q1=H1.spec.place||H1.spec.replaces[0]||H1.spec.clip?.model;if(Q1)return{id:Q1,distance:b.distance}}},group:W}}import*as W2 from"three";var r5=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var U0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],A3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],a5=800,f3=l8+0.25,t5=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),T8={...T1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},y3=1.3,e5=Math.log(1.15),G0=`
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
${J8}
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
}`;async function D7($){let J=await i2("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function I7($,J,X){let U=J.templates[X],Y=U.vertexCount,B=U.vertexOffset*16,Q=new DataView($),W=new Float32Array(Y*3),G=new Int8Array(Y*3),A=new Uint16Array(Y*2),Z=new Uint8Array(Y),N=new Uint8Array(Y),V=new Uint8Array(Y);for(let q=0;q<Y;q++){let P=B+q*16;for(let R=0;R<3;R++)W[3*q+R]=Q.getInt16(P+2*R,!0)/64,G[3*q+R]=Q.getInt8(P+6+R);Z[q]=Q.getUint8(P+9),A[2*q]=Q.getUint16(P+10,!0),A[2*q+1]=Q.getUint16(P+12,!0),N[q]=Q.getUint8(P+14),V[q]=Q.getUint8(P+15)}let M=new W2.BufferGeometry;return M.setAttribute("position",new W2.BufferAttribute(W,3)),M.setAttribute("normal",new W2.BufferAttribute(G,3,!0)),M.setAttribute("uv",new W2.BufferAttribute(A,2,!0)),M.setAttribute("kind",new W2.BufferAttribute(Z,1)),M.setAttribute("drop",new W2.BufferAttribute(N,1)),M.setAttribute("ao",new W2.BufferAttribute(V,1)),M.setIndex(new W2.BufferAttribute(new Uint16Array($,J.vertexBytes+U.indexOffset*2,U.indexCount),1)),M}function _7($){let J=$.attributes.kind.array,X=$.attributes.position.array,U=$.index.array,D=[],Y=[];for(let V=0;V<J.length;V++)if(J[V]===2)Y.push(V);for(let V=0;V<U.length;V+=3)if(J[U[V]]===4)D.push(U[V],U[V+1],U[V+2]);if(Y.length<8)return null;let B=0,Q=0,W=Y[0],G=Y[0];for(let V of Y){if(B+=X[V*3],Q+=X[V*3+2],X[V*3+1]>X[W*3+1])W=V;if(X[V*3+1]<X[G*3+1])G=V}B/=Y.length,Q/=Y.length;let A=[,,,,,,].fill(-1),Z=[,,,,,,].fill(-1);for(let V of Y){if(V===W||V===G)continue;let M=X[V*3]-B,q=X[V*3+2]-Q,P=M*M+q*q,R=Math.floor((Math.atan2(q,M)/Math.PI+1)*3)%6;if(P>Z[R])Z[R]=P,A[R]=V}let N=A.filter((V)=>V>=0);if(N.length<3)return null;for(let V=0;V<N.length;V++){let M=N[V],q=N[(V+1)%N.length];D.push(W,M,q,G,q,M)}return D}function A7($,J,X){let Y=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],B=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],Q=[150,170,230,230,170,150],W=[0.5,0.75,0.5,0.6666666666666666],G=[],A=[],Z=[],N=[],V=[],M=[],q=[],P=[];for(let _ of $){let z=0,S=Math.abs(Math.sin(_[0][0]*12.9898+_[0][1]*78.233)*43758.5453)%1;for(let w=0;w<_.length;w++){let[T,d]=_[w],[f,t]=_[Math.max(0,w-1)],[M1,p]=_[Math.min(_.length-1,w+1)],u=M1-f,$1=p-t,O=Math.hypot(u,$1)||1;if(u/=O,$1/=O,w)z+=Math.hypot(T-f,d-t);let m=$1,J1=-u,y=J(T,d),n=W[0]+(W[1]-W[0])*Math.abs(z/4%2-1),c=G.length/3;if(Y.forEach(([G1,R1],x1)=>{G.push(T+m*G1,y+R1,d+J1*G1),A.push(Math.round(m*B[x1][0]*127),Math.round(B[x1][1]*127),Math.round(J1*B[x1][0]*127)),Z.push(Math.round(n*65535),Math.round((W[2]+(W[3]-W[2])*x1/5)*65535)),N.push(2),V.push(0),M.push(Q[x1]),q.push(6,S,1)}),w)for(let G1=0;G1<5;G1++){let R1=c-6+G1,x1=c+G1;P.push(R1,x1,R1+1,R1+1,x1,x1+1)}}}let R=new W2.BufferGeometry;R.setAttribute("position",new W2.BufferAttribute(new Float32Array(G),3)),R.setAttribute("normal",new W2.BufferAttribute(new Int8Array(A),3,!0)),R.setAttribute("uv",new W2.BufferAttribute(new Uint16Array(Z),2,!0)),R.setAttribute("kind",new W2.BufferAttribute(new Uint8Array(N),1)),R.setAttribute("drop",new W2.BufferAttribute(new Uint8Array(V),1)),R.setAttribute("ao",new W2.BufferAttribute(new Uint8Array(M),1)),R.setAttribute("treeInfo",new W2.BufferAttribute(new Float32Array(q),3)),R.setIndex(new W2.BufferAttribute(new Uint32Array(P),1)),R.computeBoundingSphere();let L=new W2.Mesh(R,X);return L.renderOrder=f3,L.layers.enable(3),L}function I0($,J,X,U,D,Y,B=new Set,Q=[]){let W=new W2.Group;$.add(W);let G=new Set(r5.map(([e,X1])=>e+","+X1)),A=(e)=>o5.some(([X1,F1,f1])=>(e[1]-X1)**2+(e[2]-F1)**2<f1*f1),Z=[],N=[];J.forEach((e,X1)=>{if(!G.has(e[1]+","+e[2])&&!A(e)&&!B.has(e))Z.push(e),N.push(Number(D[X1])||0)});let V=new Uint8Array(Z.length),M=new Uint8Array(Z.length),q=new W2.ShaderMaterial({uniforms:T8,vertexShader:G0,fragmentShader:D0,side:W2.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:W2.EqualDepth,depthWrite:!1}),P=new W2.ShaderMaterial({uniforms:T8,vertexShader:G0,fragmentShader:D0,side:W2.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),R=new W2.ShaderMaterial({uniforms:T8,vertexShader:G0,fragmentShader:D0,side:W2.DoubleSide}),L=new W2.Object3D,_=new Map,z=new Map,S=!1,w,T=A3[m2().treeDetail]||A3[2],d=[],f=!1,t=null,M1=0,p=null,u=!1,$1=()=>!m2().treeDetail;T8.treeClumps.value=$1()?0:1;let O=new Set,m=0,J1=0,y=0,n=0,c=new Map,G1=new Float32Array(Z.length),R1=(e)=>Math.abs(Math.round(e[1]*7+e[2]*13))%2,x1=(e)=>Math.abs(Math.sin(e[1]*12.9898+e[2]*78.233)*43758.5453)%1,y1=(e)=>{let[,X1,F1,f1]=e;return L.position.set(X1,U(X1,F1),F1),L.rotation.set(0,Math.abs(X1*19+F1*37)%6.28,0),L.scale.setScalar(f1),L.updateMatrix(),L.matrix};function N2(e){let X1=N[e];return X1===1?5:X1===2?7:X1===3?4:X1===4?2:X1===5?9:0}let B2=S8.then(()=>Promise.all([D7("trees-species.bin.gz"),i2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((e)=>e.ok?e.json():null).catch(()=>null),j8(()=>Q8("art/3d/tree-atlas.webp")),c8()])).then(([e,X1,F1,f1])=>{f1.flipY=!1,f1.anisotropy=4,f1.generateMipmaps=!0,f1.minFilter=W2.LinearMipmapLinearFilter,T8.treeAtlas.value=f1,T8.treeBark.value=X1.barkCells.map((r)=>new W2.Vector4(...r));let Z2=new Map;J.forEach((r,D1)=>Z2.set(r,D1)),Z.forEach((r,D1)=>{let s=F1?.species?.[Z2.get(r)];V[D1]=s===void 0?N2(D1):parseInt(s,36),M[D1]=F1?.paint?.[Z2.get(r)]==="1"?16:0;let o1=F1?.scale?.[Z2.get(r)];if(o1)Z[D1]=[r[0],r[1],r[2],o1]});let Y2=Z.map((r)=>r[3]).sort((r,D1)=>r-D1),$2=Y2[Y2.length>>1]||1;Z.forEach((r,D1)=>{let s=Math.abs(Math.sin(r[1]*39.3468+r[2]*11.135)*24634.6345)%1;G1[D1]=Math.min(1.1,Math.max(0.93,Math.sqrt(r[3]/$2)))*(0.97+0.15*s)});let H=new Map,I=(r)=>{if(!H.has(r))H.set(r,I7(e,X1,r));return H.get(r)},b=(r,D1)=>{let s=0,o1=0,S1=0,A1=r.map((m1)=>{let W1=I(U0[V[m1]]+(D1?"-farlow-":"-far-")+R1(Z[m1]));return s+=W1.attributes.position.count,o1+=W1.index.count,W1.userData.coarse??=_7(W1)||Array.from(W1.index.array),S1+=W1.userData.coarse.length,W1}),U1=new Float32Array(s*3),H2=new Int8Array(s*3),E=new Uint16Array(s*2),k=new Uint8Array(s),h=new Uint8Array(s),C=new Uint8Array(s),g=new Float32Array(s*3),V1=new Uint32Array(o1),P1=new Uint32Array(S1),Z1=new Map,l=0,q1=0,N1=0;r.forEach((m1,W1)=>{let n1=A1[W1],F2=n1.attributes.position.count,z1=y1(Z[m1]).elements,I2=n1.attributes.position.array,P2=n1.attributes.normal.array,D2=V[m1],j2=x1(Z[m1]);for(let s1=0,t1=3*l;s1<F2;s1++,t1+=3){let k2=I2[3*s1],c2=I2[3*s1+1],H8=I2[3*s1+2];U1[t1]=z1[0]*k2+z1[4]*c2+z1[8]*H8+z1[12],U1[t1+1]=z1[1]*k2+z1[5]*c2+z1[9]*H8+z1[13],U1[t1+2]=z1[2]*k2+z1[6]*c2+z1[10]*H8+z1[14];let x2=P2[3*s1],y2=P2[3*s1+1],f2=P2[3*s1+2],G8=z1[0]*x2+z1[4]*y2+z1[8]*f2,z8=z1[1]*x2+z1[5]*y2+z1[9]*f2,Y1=z1[2]*x2+z1[6]*y2+z1[10]*f2,_1=127/(Math.hypot(G8,z8,Y1)||1);H2[t1]=Math.round(G8*_1),H2[t1+1]=Math.round(z8*_1),H2[t1+2]=Math.round(Y1*_1),g[t1]=D2,g[t1+1]=j2,g[t1+2]=1}E.set(n1.attributes.uv.array,l*2),k.set(n1.attributes.kind.array,l),h.set(n1.attributes.drop.array,l),C.set(n1.attributes.ao.array,l);for(let s1=0;s1<n1.index.count;s1++)V1[q1+s1]=n1.index.array[s1]+l;for(let s1 of n1.userData.coarse)P1[N1++]=s1+l;Z1.set(m1,{start:l,count:F2,template:n1}),l+=F2,q1+=n1.index.count});let j1=new W2.BufferGeometry;j1.setAttribute("position",new W2.BufferAttribute(U1,3)),j1.setAttribute("normal",new W2.BufferAttribute(H2,3,!0)),j1.setAttribute("uv",new W2.BufferAttribute(E,2,!0)),j1.setAttribute("kind",new W2.BufferAttribute(k,1)),j1.setAttribute("drop",new W2.BufferAttribute(h,1)),j1.setAttribute("ao",new W2.BufferAttribute(C,1)),j1.setAttribute("treeInfo",new W2.BufferAttribute(g,3)),j1.setIndex(new W2.BufferAttribute(V1,1));let C1=new W2.Mesh(j1,R);C1.renderOrder=f3,C1.layers.enable(3),C1.userData.full=j1.index,C1.userData.coarse=new W2.BufferAttribute(P1,1),j1.computeBoundingSphere();for(let m1 of Z1.values())m1.mesh=C1;return{mesh:C1,refs:Z1}},H1=()=>{let r=new Map;return Z.forEach((D1,s)=>{let o1=[Math.floor(D1[1]/a5),Math.floor(D1[2]/a5)].join("/");if(!r.has(o1))r.set(o1,[]);r.get(o1).push(s)}),[...r.values()]},Q1=(r,D1)=>{for(let s of d)W.remove(s),s.geometry.dispose();d=[],_.clear(),f=D1,t=null;for(let{mesh:s,refs:o1}of r){if(u)s.geometry.setIndex(s.userData.coarse);W.add(s),d.push(s);for(let[S1,A1]of o1)_.set(S1,A1)}for(let s of I1)E2(s,!1);for(let s of O)if(c.has(s))K2(s,c.get(s));else E2(s,!1)};if(p=(r,D1=!1)=>{let s=++M1,o1=H1();if(!D1){Q1(o1.map((U1)=>b(U1,r)),r);return}let S1=[];t=r;let A1=()=>{if(s!==M1){for(let U1 of S1)U1.mesh.geometry.dispose();return}if(S1.push(b(o1[S1.length],r)),S1.length<o1.length){t5(A1);return}Q1(S1,r),X()};t5(A1)},p($1()),Q.length)W.add(A7(Q,U,R));for(let r of U0)for(let D1 of[0,1]){let s=r+"-near-"+D1,o1=I(s).clone();o1.setAttribute("treeInfo",new W2.InstancedBufferAttribute(new Float32Array(Math.max(3*A3[2].count,T.count)*3),3));let S1=new W2.InstancedMesh(o1,q,Math.max(3*A3[2].count,T.count));S1.renderOrder=f3,S1.layers.enable(3),S1.count=0,S1.frustumCulled=!1;let A1=new W2.InstancedMesh(o1,P,S1.instanceMatrix.count);A1.instanceMatrix=S1.instanceMatrix,A1.renderOrder=f3-0.01,A1.layers.enable(3),A1.count=0,A1.visible=!1,A1.frustumCulled=!1,S1.userData.pre=A1,W.add(A1,S1),z.set(s,S1)}if(S=!0,X(),Y?.(),u1)w1(u1);if(w)X2(...w)}).catch((e)=>console.warn("Trees",e));function E2(e,X1){let{mesh:F1,start:f1,count:Z2}=_.get(e),Y2=F1.geometry.attributes.kind,$2=_.get(e).kinds??=Y2.array.slice(f1,f1+Z2);if(X1)Y2.array.set($2,f1);else Y2.array.fill(9,f1,f1+Z2);Y2.addUpdateRange(f1,Z2),Y2.needsUpdate=!0}let u1=null,I1=new Set,x=(e)=>{let X1=e[1]-u1.x,F1=e[2]-u1.z,f1=X1*u1.dx+F1*u1.dz;return f1>-(u1.back??u1.r)&&f1<u1.length&&Math.abs(X1*u1.dz-F1*u1.dx)<u1.r+3.4*e[3]};function w1(e){if(u1=e,!S)return;for(let X1 of I1)if(!O.has(X1))E2(X1,!0);if(I1=new Set,u1)Z.forEach((X1,F1)=>{if(x(X1)){if(I1.add(F1),!O.has(F1))E2(F1,!1)}});if(m=0,w)X2(...w);X()}let b1=(e)=>Math.max(1,Math.round(T.span*G1[e])),v1=1.24;function K2(e,X1){let{mesh:F1,start:f1,count:Z2}=_.get(e),Y2=F1.geometry.attributes.treeInfo,$2=X1?-X1:1;for(let H=f1;H<f1+Z2;H++)Y2.array[3*H+2]=$2;Y2.addUpdateRange(3*f1,3*Z2),Y2.needsUpdate=!0}function X2(e,X1,F1=w?.[2]){if(w=[e.clone(),X1,F1],!S)return;let{flat:f1,radius:Z2}=T,Y2=F1?Math.sin(F1.azimuth):0,$2=F1?Math.cos(F1.azimuth):0,H=F1?Math.sin(F1.pitch):1,I=F1?Math.cos(F1.pitch):0,b=F1&&!f1?(C)=>{let g=C[1]-e.x,V1=C[2]-e.z;return Math.hypot(g*$2-V1*Y2,(g*Y2+V1*$2)*H-5.5*C[3]*I)}:(C)=>Math.hypot(C[1]-e.x,C[2]-e.z),H1=12+0.2*X1,Q1=X1*(F1?.aspect||1)/2,r=X1/2,D1=F1&&!f1?(C)=>{let g=C[1]-e.x,V1=C[2]-e.z;return Math.max(0,Math.abs(g*$2-V1*Y2)-Q1,Math.abs((g*Y2+V1*$2)*H-5.5*C[3]*I)-r)}:()=>0,s=T.span*v1*y3,o1=f1?()=>X1<=T.span:(C)=>X1<s*(O.has(C)?1.5:1.25),S1=F1?.aspect||1,A1=F1&&!f1?(C)=>{let g=C[1]-e.x,V1=C[2]-e.z;return Math.max(Math.abs(g*$2-V1*Y2)/S1,Math.abs((g*Y2+V1*$2)*H-5.5*C[3]*I))}:b,U1=Z.map((C,g)=>[f1?b(C):A1(C),g,D1(C)]).filter(([C,g,V1])=>!I1.has(g)&&o1(g)&&(!f1||C<Z2)&&V1<(O.has(g)?2*H1:H1)).sort((C,g)=>O.has(g[1])-O.has(C[1])||C[0]-g[0]),H2=U1.filter((C)=>C[2]===0);y=H2.length,U1.length=Math.min(U1.length,3*T.count);let E=(C)=>(C[1]-e.x)*Y2+(C[2]-e.z)*$2;U1.sort(F1&&!f1?(C,g)=>E(Z[g[1]])-E(Z[C[1]]):(C,g)=>C[0]-g[0]);let k=new Set(U1.map(([,C])=>C));if(!f1){let C=Math.exp(Math.round(Math.log(X1)/e5)*e5),g=T8.treeShadowSpan.value;if(C!==g){let V1=(P1)=>[...c.values()].some((Z1)=>P1>Z1&&P1<Z1*y3);if(T8.treeShadowSpan.value=C,V1(g)||V1(C))J1++,X()}}if(Math.abs(X1-m)<m*0.12&&k.size===O.size&&[...k].every((C)=>O.has(C)))return;for(let C of O)if(!k.has(C)){if(c.has(C))K2(C,0),c.delete(C);E2(C,!I1.has(C))}for(let C of z.values())C.count=0,C.visible=!1;let h=new Set;for(let[C,g]of U1){let V1=Z[g],P1=z.get(U0[V[g]]+"-near-"+R1(V1)),Z1=P1.geometry.attributes.treeInfo;if(P1.count>=P1.instanceMatrix.count)continue;let l=T.detail;if(f1){if(!O.has(g))E2(g,!1)}else{let q1=b1(g),N1=O.has(g)?c.get(g):void 0,j1=Math.max(1,Math.floor(X1/y3)),C1=N1??q1;if(N1===void 0&&j1<q1&&m>0)C1=j1,B1.add(g);if(c.get(g)!==C1)K2(g,C1),c.set(g,C1);l+=2+C1,l1.set(g,[P1,P1.count])}P1.visible=!0,h.add(g),Z1.setXYZ(P1.count,V[g]+M[g],x1(V1),l),Z1.needsUpdate=!0,P1.setMatrixAt(P1.count++,y1(V1)),P1.instanceMatrix.needsUpdate=!0}for(let C of O)if(!h.has(C)&&k.has(C)){if(c.has(C))K2(C,0),c.delete(C);E2(C,!0)}for(let C of z.values())C.userData.pre.count=C.count,C.userData.pre.visible=C.visible;if(n=H2.filter((C)=>!h.has(C[1])).length,O=h,m=X1,J1++,X(),B1.size&&!J2)J2=setTimeout(M2,i1)}let B1=new Set,l1=new Map,i1=60,J2=0;function M2(){J2=0;let e=w?.[1];for(let X1 of B1){let F1=l1.get(X1);if(!O.has(X1)||!F1||!e){B1.delete(X1);continue}let f1=b1(X1),Z2=c.get(X1)??f1,Y2=Z2>=e?f1:Math.min(f1,Math.max(Z2+1,Math.round(Z2*1.04)));if(Y2>=f1)Y2=f1,B1.delete(X1);K2(X1,Y2),c.set(X1,Y2);let[$2,H]=F1,I=$2.geometry.attributes.treeInfo;I.setZ(H,T.detail+2+Y2),I.needsUpdate=!0}if(B1.size)J2=setTimeout(M2,i1);else J1++;X()}if(B8((e,X1)=>{T=A3[X1.treeDetail]||A3[2],m=0,T8.treeClumps.value=X1.treeDetail>0?1:0;let F1=!X1.treeDetail;if(p){if(F1===f)M1++,t=null;else if(F1!==t)p(F1,!0)}if(w)X2(...w)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:T8,stats:()=>({kept:Z.length,shown:O.size,wanted:y,hullIn:n,rising:B1.size,fading:c.size,shadowSpan:T8.treeShadowSpan.value,c:[...c.values()].sort((e,X1)=>e-X1)})};return{group:W,update:X2,get version(){return J1},loaded:B2.then(()=>{},()=>{}),coarse(e){if(e===u)return;u=e;for(let X1 of d)X1.geometry.setIndex(e?X1.userData.coarse:X1.userData.full)},cut(e){if(e!==u1&&(e||u1))w1(e)},season(e,X1){if(X1!==void 0)T8.treeDay.value=X1},renderShadow(e,X1,F1){if(!S)return;let f1=F1.layers.mask,Z2=X1.background,Y2=e.autoClear;T8.treeDepth.value=1,F1.layers.set(3),X1.background=null,e.autoClear=!1,e.render(X1,F1),T8.treeDepth.value=0,F1.layers.mask=f1,X1.background=Z2,e.autoClear=Y2}}}var $6=()=>Z8.tier!=="low",O7="2",u3=new Map;function E7($,J){if(!u3.has($))u3.set($,i2($+"facade-layout.json"+J6(J),{tries:3}).catch((X)=>{throw u3.delete($),X}));return u3.get($)}var J6=($)=>($?$+"&":"?")+"atlas="+O7;async function _0($,J,X,U){let D=["colour"+X,"mask"+X,...$.includes("tsinghua")?[]:["sky"]],[Y,...B]=await Promise.all([E7($,J),...D.map((Q)=>j8(()=>Q8($+"facade-"+Q+".webp"+J6(J),{priority:U}),{tries:3}))]);for(let Q of B)Q.anisotropy=4;return{textures:B,layout:Y}}var Z6="orbit-worker.js?v=overview11";async function A0($,J){let X=globalThis.campusWorkers?.pop()||null;if(!X&&typeof Worker==="function")X=new Worker(Z6),X.onerror=(Z)=>{Z.preventDefault?.(),X.failed=!0};let U=await J,D=U.geometryRevision?"?v="+encodeURIComponent(U.geometryRevision):"",Y=$+"campus.bin.gz"+D,B=()=>i2(Y,{read:"blob",options:{cache:"reload"},tries:3}),Q=N3($+"campus-first.bin.gz"),W=i2(Q||Y,{read:"blob",fetcher:N8}).then((Z)=>({blob:Z}),(Z)=>({error:Z}));return{catalog:U,geometry:W,appearance:()=>_0($,D,"-preview").then((Z)=>({atlas:Z,full:!1}),()=>_0($,D,"").then((Z)=>({atlas:Z,full:!0}))).catch((Z)=>{return console.warn("Building appearance",$,Z),null}),revision:D,reload:B,full:Q?()=>i2(Y,{read:"blob",tries:3}):null,worker:X}}function F7($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function O0($,J,X,U,D,Y,B,Q,W=()=>""){let{catalog:G,revision:A}=J,Z=G.models,N=w5($,G,B,Y,X),V=new Uint8Array(Z.length),M=new E1.DataTexture(V,Z.length,1,E1.RedFormat,E1.UnsignedByteType);M.needsUpdate=!0;let q=new E1.TextureLoader,P=()=>Z8.tier==="low"?1:4,R=q.load("art/3d/materials-preview.webp",X);R.anisotropy=P();let L=new E1.DataTexture(Uint8Array.from(Z.flatMap((F)=>[$0[F.id]||0,Math.round(255*F7(W(F.id)))])),Z.length,1,E1.RGFormat);L.needsUpdate=!0;let _=(F)=>Z.flatMap((v)=>v[F]?[...v[F].map((o)=>Math.min(255,Math.round(o*128))),255]:[0,0,0,0]),z=Z.flatMap((F)=>F.roofSw!==void 0?[F.roofSw,0,0,255]:[0,0,0,0]),S=new E1.DataTexture(Uint8Array.from([..._("tone"),..._("roofTone"),...z]),Z.length,3,E1.RGBAFormat);S.needsUpdate=!0;let w=!1,T=!1,d=Z.some((F)=>$0[F.id]),f={...Y,..._5,...b5(Z,B),finishes:{value:L},tones:{value:S},masonry:{value:R},masonryReady:{value:0},palette:{value:R},paletteNormal:{value:R},paletteDetail:{value:0},visibility:{value:M},count:{value:Z.length},clipLo:{value:Array.from({length:8},()=>new E1.Vector3)},clipHi:{value:Array.from({length:8},()=>new E1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},t=new Float32Array(Z.length*8),M1=new Set(r8.flatMap((F)=>F.replaces||[]));for(let[F,v]of Z.entries())t.set(v.bounds.slice(0,3),F*8),t[F*8+3]=M1.has(v.id)?1:0,t.set(v.bounds.slice(3).map((o,a)=>Math.max(0.01,o-v.bounds[a])),F*8+4);let p=new E1.DataTexture(t,2,Z.length,E1.RGBAFormat,E1.FloatType);p.needsUpdate=!0,Object.assign(f,{boxTexture:{value:p},facadeCrisp:{value:$6()},faceColour:{value:R},faceMask:{value:R},faceSky:{value:R},faceColourPrev:{value:R},faceMaskPrev:{value:R},faceSwap:{value:1},faceSkyWeight:{value:new E1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:R},faceGutter:{value:2},faceAtlas:{value:new E1.Vector2(1,1)}});let u=new Map;B8(()=>{f.facadeCrisp.value=$6(),u.clear(),R.anisotropy=P(),R.needsUpdate=!0,X()});function $1(F,v,o){if(Date.now()<(u.get(F)||0))return;u.set(F,1/0),Q8(v,{priority:"low",flipY:!0}).then((a)=>{if(A1){a.dispose();return}a.anisotropy=P(),o(a),X()},()=>u.set(F,Date.now()+30000))}let O=!1,m=0;function J1(F){if(F.value>0)return;let v=performance.now();F.value=0.001;let o=(a)=>{if(A1)return;let g1=Math.min(1,Math.max(0,(a-v)/450));if(F.value=Math.max(0.001,1-(1-g1)*(1-g1)*(1-g1)),X(),g1<1)requestAnimationFrame(o)};requestAnimationFrame(o)}function y({textures:[F,v,o],layout:a}){if(f.faceReady.value){if(f.faceColourPrev.value!==R)f.faceColourPrev.value.dispose(),f.faceMaskPrev.value.dispose();if(f.faceColourPrev.value=f.faceColour.value,f.faceMaskPrev.value=f.faceMask.value,f.faceSky.value!==R)f.faceSky.value.dispose();let g1=performance.now(),k1=[f.faceColour.value,f.faceMask.value];f.faceSwap.value=0;let c1=(C2)=>{if(A1)return;let e1=Math.min(1,Math.max(0,(C2-g1)/450));if(f.faceSwap.value=1-(1-e1)*(1-e1)*(1-e1),X(),e1<1)return requestAnimationFrame(c1);if(f.faceColourPrev.value===k1[0]){for(let U2 of k1)U2.dispose();f.faceColourPrev.value=f.faceMaskPrev.value=R}};requestAnimationFrame(c1)}if(f.faceRects.value===R){let g1=new Map(a.ids.map((C2,e1)=>[C2,e1])),k1=new Float32Array(Z.length*20);for(let[C2,e1]of Z.entries()){let U2=g1.get(e1.id);if(U2!==void 0)k1.set(a.rects.slice(U2*20,U2*20+20),C2*20)}let c1=new E1.DataTexture(k1,5,Z.length,E1.RGBAFormat,E1.FloatType);c1.needsUpdate=!0,f.faceRects.value=c1,f.faceAtlas.value.set(...a.size),f.faceGutter.value=a.gutter}f.faceColour.value=F,f.faceMask.value=v,f.faceSky.value=o||R,J1(f.faceReady)}function n(F,v=!1){let o=F?B.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(v)o.SOLID=1;return new E1.ShaderMaterial({side:E1.DoubleSide,uniforms:f,defines:o,vertexShader:`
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
        ${f5}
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
        ${J8}
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;varying float roofSw,landmarked;
        uniform float facadeCrisp;
        #else
        varying vec4 vRoof;
        #endif
        ${A5}
        #ifdef FACADES
        ${y5}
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
        }`})}let c=n(!0),G1=n(!1),R1=n(!0,!0),x1=n(!1,!0);H0(G1),H0(x1);let y1=!1,N2=!1,B2=null;function E2(){if(N2||A1)return;N2=!0;let F=new E1.BufferGeometry;F.setAttribute("position",new E1.Float32BufferAttribute(new Float32Array(9),3)),F.setAttribute("tint",new E1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),F.setAttribute("owner",new E1.Float32BufferAttribute(new Float32Array(3),1)),F.setAttribute("roofNormal",new E1.Int8BufferAttribute(new Int8Array(12),4,!0));let v=new E1.Group;v.add(new E1.Mesh(F,x1),new E1.Mesh(F,R1));for(let o of v.children)o.frustumCulled=!1;d8(v,()=>{if(F.dispose(),A1)return;y1=!0,I1(),X()})}let u1=()=>new Set(k.map((F)=>F.owner));function I1(){if(!y1)return;let F=u1(),v=new Set;for(let k1 of z1.keys())v.add(k1);let o=(k1,c1)=>{let C2=!v.has(k1)&&V[k1]===255,e1=C2&&!F.has(k1)?x1:C2?b1(k1,c1):G1;if(!Array.isArray(e1)&&c1.geometry.groups.length)c1.geometry.clearGroups(),c1.geometry.userData.splitKey=null;if(c1.material!==e1){c1.material=e1;let U2=Array.isArray(e1)?G1:e1;for(let b2 of c1.children)if(b2.material===G1||b2.material===x1)b2.material=U2}};for(let[k1,c1]of J2)o(k1,c1);let a=t1?.requested();if(a!=null&&t1.showing(a))for(let k1 of t1.meshes())o(a,k1);let g1=(k1)=>v.has(k1)||F.has(k1);if(B2)for(let[k1,c1]of i1.entries())w1(c1,B2[k1],g1);if(g)w1(g,null,g1,v.size+F.size)}let x=[R1,c];function w1(F,v,o,a){let g1=F.geometry,k1=R1,c1=null,C2=v?v.some(o):a>0;if(C2&&!l.size)k1=c;else if(C2){k1=x,c1=[];let e1=(U2,b2)=>{let T2=l.get(U2);if(!T2||!T2[1])return;let Q2=c1.at(-1);if(Q2&&Q2[2]===b2&&Q2[0]+Q2[1]===T2[0])Q2[1]+=T2[1];else c1.push([T2[0],T2[1],b2])};if(v)for(let U2 of v)e1(U2,o(U2)?1:0);else for(let U2 of l.keys())e1(U2,o(U2)?1:0)}if(!c1&&!g1.groups.length){F.material=k1;return}if(g1.clearGroups(),c1)for(let[e1,U2,b2]of c1)g1.addGroup(e1,U2,b2);F.material=k1}function b1(F,v){let o=k.slice(0,8).filter((c1)=>c1.owner===F).map((c1)=>c1.box),a=o.map((c1)=>c1.join(",")).join(";"),g1=v.geometry,k1=v.userData.split;if(k1?.key!==a){let c1=g1.getAttribute("position").array,C2=g1.index?.array,e1=C2?C2.length:g1.getAttribute("position").count,b2=[],T2=-1,Q2=0,F8=(h2)=>{if(T2>=0&&T2<2&&h2>Q2)b2.push([Q2,h2-Q2,T2])};for(let h2=0;h2<e1/3;h2++){let t2=C2?C2[h2*3]*3:h2*9,V8=C2?C2[h2*3+1]*3:h2*9+3,Y3=C2?C2[h2*3+2]*3:h2*9+6,Q3=!0,B3=!1;for(let d2 of o){let x8=!1,k8=!0;for(let q2=0;q2<3;q2++){let b8=c1[t2+q2],n8=c1[V8+q2],$3=c1[Y3+q2];if(b8<d2[q2]-0.01&&n8<d2[q2]-0.01&&$3<d2[q2]-0.01||b8>d2[q2+3]+0.01&&n8>d2[q2+3]+0.01&&$3>d2[q2+3]+0.01)x8=!0;if(!(Math.min(b8,n8,$3)>d2[q2]+0.01&&Math.max(b8,n8,$3)<d2[q2+3]-0.01))k8=!1}if(k8){B3=!0;break}if(!x8)Q3=!1}let r1=B3?T2===1?1:2:Q3?0:1;if(r1!==T2)F8(h2*3),T2=r1,Q2=h2*3}F8(e1);let P8=[];for(let h2 of b2){let t2=h2[2]===0&&h2[1]<3000?[h2[0],h2[1],1]:h2,V8=P8.at(-1);if(V8&&V8[2]===t2[2]&&t2[0]-V8[0]-V8[1]<=(t2[2]===1?3000:0))V8[1]=t2[0]+t2[1]-V8[0];else P8.push([...t2])}k1=v.userData.split={key:a,groups:P8,materials:k1?.materials||[x1,G1]}}if(g1.userData.splitKey!==a||!g1.groups.length){g1.clearGroups();for(let[c1,C2,e1]of k1.groups)g1.addGroup(c1,C2,e1);g1.userData.splitKey=a}return k1.materials}let v1=new E1.BufferGeometry;v1.setAttribute("position",new E1.Float32BufferAttribute(new Float32Array(9),3)),v1.setAttribute("tint",new E1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),v1.setAttribute("owner",new E1.Float32BufferAttribute(new Float32Array(3),1));let K2=new E1.Mesh(v1,c);K2.frustumCulled=!1,$.add(K2);let X2,B1=null,l1=0,i1=[],J2=new Map,M2=new Map,e=new E1.Vector3,X1=new E1.Matrix4,F1=new E1.Frustum,f1=new E1.Frustum,Z2=new E1.Frustum,Y2=new E1.Matrix4,$2=new E1.Vector3,H=new E1.Vector2,I=Z.map((F)=>new E1.Box3(new E1.Vector3(...F.bounds.slice(0,3)),new E1.Vector3(...F.bounds.slice(3)))),b=I.map((F)=>F.getSize(new E1.Vector3).length()),H1=new Map,Q1=3,r=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),D1=new Set,s=[],o1=[],S1=new Set,A1=!1,U1=!1,H2=new Float64Array(Z.length),E=new Set,k=[],h=new Set;for(let F=0;F<Z.length;F++){let v=Z[F],o=Math.floor(v.origin[0]/180)+","+Math.floor(v.origin[2]/180);if(!M2.has(o))M2.set(o,[]);M2.get(o).push({index:F,origin:v.origin,count:v.count,offset:v.offset,retint:v.retint,bounds:v.bounds})}function C(F,v){let o=new E1.BufferGeometry;if(o.setAttribute("position",new E1.BufferAttribute(F.position,3)),o.setAttribute("tint",new E1.BufferAttribute(F.tint,4,!0)),o.setAttribute("owner",new E1.BufferAttribute(F.owner,1)),F.roof)o.setAttribute("roofNormal",new E1.BufferAttribute(F.roof,4,!0));if(F.index)o.setIndex(new E1.BufferAttribute(F.index,1));if(F.box&&F.box[0]<=F.box[3]){let g1=F.box;o.boundingBox=new E1.Box3(new E1.Vector3(g1[0],g1[1],g1[2]),new E1.Vector3(g1[3],g1[4],g1[5])),o.boundingSphere=o.boundingBox.getBoundingSphere(new E1.Sphere)}else h5(o,F.position);let a=new E1.Mesh(o,v);if(a.renderOrder=l8,v===c)a.layers.enable(2),$.add(a);else d8(a,()=>{if(!a.userData.gone)$.add(a),X()});return a}let g=null,V1=!1;function P1(F,v,o){let a=new E1.BufferGeometry;a.setAttribute("position",new E1.BufferAttribute(F.position,3)),a.setAttribute("tint",new E1.BufferAttribute(F.tint,4,!0)),a.setAttribute("owner",new E1.BufferAttribute(F.owner,1));let g1=F.position;for(let[c1,[C2,e1]]of v.entries()){let U2=new E1.BufferGeometry;for(let Q2 of["position","tint","owner"])U2.setAttribute(Q2,a.getAttribute(Q2));U2.setDrawRange(C2,e1);let b2=U2.boundingBox=new E1.Box3;if(o&&e1)b2.min.fromArray(o,c1*6),b2.max.fromArray(o,c1*6+3);else for(let Q2=C2;Q2<C2+e1;Q2++)b2.expandByPoint(e.set(g1[Q2*3],g1[Q2*3+1],g1[Q2*3+2]));U2.boundingSphere=b2.getBoundingSphere(new E1.Sphere);let T2=new E1.Mesh(U2,c);T2.renderOrder=l8,T2.layers.enable(2),$.add(T2),i1.push(T2)}let k1=[...M2.values()];if(k1.length===v.length)B2=k1.map((c1)=>c1.map((C2)=>C2.index));if(o){a.boundingBox=new E1.Box3;for(let c1 of i1)a.boundingBox.union(c1.geometry.boundingBox);a.boundingSphere=a.boundingBox.getBoundingSphere(new E1.Sphere)}else a.computeBoundingBox(),a.computeBoundingSphere();g=new E1.Mesh(a,c),g.renderOrder=l8,g.visible=!1,$.add(g);for(let c1 of E)j1(c1,!0);for(let c1 of new Set(k.map((C2)=>C2.owner)))m1(c1)}let Z1=new Map,l=new Map;function q1(F=(v)=>Z[v].count){l.clear();let v=0;for(let o of M2.values())for(let a of o){let g1=F(a.index);l.set(a.index,[v,g1*3]),v+=g1*3}}q1();function N1(F,v){let[o,a]=l.get(v);F.addUpdateRange(o*3,a*3),F.needsUpdate=!0}function j1(F,v){if(!g)return;let o=g.geometry.getAttribute("position"),a=o.array,[g1,k1]=l.get(F);if(v&&!Z1.has(F)){if(!k1)return;Z1.set(F,a.slice(g1*3,(g1+k1)*3));for(let c1=g1+1;c1<g1+k1;c1++)a.copyWithin(c1*3,g1*3,g1*3+3);N1(o,F)}else if(!v&&Z1.has(F))a.set(Z1.get(F),g1*3),Z1.delete(F),N1(o,F)}let C1=new Map;function m1(F){if(!g)return;let v=g.geometry.getAttribute("position"),o=v.array,a=C1.get(F);if(a)a.idx.forEach((e1,U2)=>o.set(a.keep.subarray(U2*3,U2*3+3),e1*3)),C1.delete(F);let g1=k.filter((e1)=>e1.owner===F).map((e1)=>e1.box),k1=[],[c1,C2]=l.get(F);if(g1.length)for(let e1=c1;e1<c1+C2;e1+=3){let U2=(o[e1*3]+o[e1*3+3]+o[e1*3+6])/3,b2=(o[e1*3+1]+o[e1*3+4]+o[e1*3+7])/3,T2=(o[e1*3+2]+o[e1*3+5]+o[e1*3+8])/3;if(g1.some((Q2)=>U2>Q2[0]&&U2<Q2[3]&&b2>Q2[1]&&b2<Q2[4]&&T2>Q2[2]&&T2<Q2[5]))k1.push(e1,e1+1,e1+2)}if(k1.length){let e1=new Float32Array(k1.length*3);k1.forEach((U2,b2)=>e1.set(o.subarray(U2*3,U2*3+3),b2*3));for(let U2=0;U2<k1.length;U2+=3){let b2=k1[U2]*3;for(let T2 of[k1[U2+1],k1[U2+2]])o.set(o.subarray(b2,b2+3),T2*3)}C1.set(F,{idx:k1,keep:e1})}N1(v,F)}let W1=new Set,n1=0,F2=null,z1=new Map,I2=[];function P2(F,v){return F.elapsed=(F.elapsed||0)+(F.last===void 0?0:Math.min(50,Math.max(0,v-F.last))),F.last=v,F.elapsed}function D2(F){n1=0,I2.length=0,$.updateMatrixWorld();for(let[v,o]of z1){I2.push(I[v].clone().applyMatrix4($.matrixWorld));let a=Math.min(1,P2(o,F)/(o.duration||200));if(V[v]=Math.round(o.from+(o.to-o.from)*a),a===1){if(z1.delete(v),!o.to&&J2.has(v))J2.get(v).visible=!1;o.done?.()}}if(M.needsUpdate=!0,I1(),X.damage)X.damage(I2);else X();if(z1.size)n1=requestAnimationFrame(D2)}function j2(F,v,o=0){if(E.has(F))return;let a=v?255:0;if(z1.get(F)?.to===a||!z1.has(F)&&V[F]===a)return;if(o&&!a){if(z1.delete(F),V[F]=0,M.needsUpdate=!0,I1(),o>1)X();return}if(z1.set(F,{from:V[F],to:a,start:performance.now(),duration:200}),I1(),!n1)n1=requestAnimationFrame(D2)}function s1(){I1();for(let F of W1){let v=J2.get(F);if(v)v.visible=!t1.showing(F);let o=v||t1.showing(F)?255:0;j2(F,o!==0)}X()}let t1=g5(Z,A,(F)=>C(F,G1),(F)=>{F.userData.gone=!0,$.remove(F),F.geometry.dispose()},s1);function k2(F){let v=J2.get(F);if(!v)return;v.userData.gone=!0,$.remove(v),v.geometry.dispose();for(let o of v.children)o.geometry.dispose();J2.delete(F),V[F]=0,M.needsUpdate=!0}function c2(){if(!Q()||!U1||A1)return;while(D1.size<Q1){let F=(a)=>!J2.has(a)&&!S1.has(a)&&!D1.has(a),v=s.find(F)??o1.find(F);if(v===void 0)return;D1.add(v);let o=Z[v];X2.postMessage({key:v,url:B+"models/"+o.file+".bin.gz"+A,roofs:!0,glazing:!0,groups:[[{index:v,origin:o.origin,offset:0,count:o.detail,retint:o.retint}]]})}}function H8(F){if(A1||U1)return;if(++l1>=3){console.error(B+"campus.bin.gz",F),D();return}J.full=null,console.warn("Retrying overview",B,F),setTimeout(()=>{if(A1)return;J.reload().then((v)=>{B1={...B1,compressed:v},X2.postMessage(B1)},(v)=>{console.error(B+"campus.bin.gz",v),D()})},h3(l1))}function x2(){if(J.worker?.failed)J.worker.terminate();X2=J.worker&&!J.worker.failed?J.worker:new Worker(Z6),J.worker=null,X2.onmessage=f2,X2.onerror=(F)=>{if(F.preventDefault?.(),X2.terminate(),A1)return;if(++y2>=3){console.error("Geometry worker",B,F.message),D();return}setTimeout(()=>{if(A1)return;if(x2(),D1.clear(),!U1&&B1)X2.postMessage(B1);else c2();if(G8&&!z8)J3.then(_1)},h3(y2))}}let y2=0;function f2({data:F}){if(A1)return;if(F.error){if(F.key==="base"){H8(F.error);return}if(F.key==="full"){O2(F.error);return}let v=F.key,o=(H1.get(v)||0)+1;if(H1.set(v,o),S1.add(v),D1.delete(v),o<3)setTimeout(()=>{S1.delete(v),c2()},o*1200);c2();return}if(F.batch){if(F.key==="base")$.remove(K2),v1.dispose();if(F.key==="full"){A2(F);return}if(F.key==="base"&&F.counts)q1((v)=>F.counts[v]);if(F.key==="base"&&F.ranges)P1(F.batch,F.ranges,F.boxes);else if(F.key==="base"){let v=C(F.batch,c);i1.push(v)}else if(s.includes(F.key)||o1.includes(F.key)){let v=s.includes(F.key),o=C(F.batch,G1);if(J2.set(F.key,o),o.visible=v&&!t1.showing(F.key),v)j2(F.key,!0);let a=u5(Z[F.key],F.key,B);if(a){let g1=new E1.Mesh(a,G1);g1.renderOrder=l8,o.add(g1)}I1()}X()}if(F.done){if(F.key==="full")return;if(F.key==="base"){if(!U1)U1=!0,U(),E2();if(J.full&&!G8)G8=!0,J3.then(_1)}else D1.delete(F.key);c2()}}let G8=!1,z8=!1,Y1=0;function _1(){if(A1)return;J.full().then((F)=>{if(!A1)X2.postMessage({key:"full",compressed:F,groups:[...M2.values()],merged:!0})},O2)}function O2(F){if(A1)return;if(++Y1<3)setTimeout(_1,h3(Y1));else console.warn("Full overview",B,F?.message||F)}function A2({batch:F,ranges:v,boxes:o}){if(A1||!F||z8)return;z8=!0;for(let a of i1)$.remove(a),a.geometry.dispose();if(i1.length=0,g)$.remove(g),g.geometry.dispose(),g=null;Z1.clear(),C1.clear(),q1(),P1(F,v,o),g.visible=V1;for(let a of i1)a.visible=!V1;I1(),X()}x2(),J.geometry.then(({blob:F,error:v})=>{if(v){console.error("Overview geometry",B,v),D();return}B1={key:"base",compressed:F,groups:[...M2.values()],merged:!0},X2.postMessage(B1)});let _2=I.reduce((F,v)=>F.union(v),new E1.Box3),S2=null;function w2(){return S2??=J.appearance().then((F)=>{if(!F||A1)return;if(O){for(let v of F.atlas.textures)v.dispose();return}y(F.atlas),O=F.full,X()}),S2}J.geometry=null;let l2=!1;function e2(){if(l2||!F2||A1)return;l2=!0,queueMicrotask(()=>{if(l2=!1,!A1)A8.update(...F2)})}let A8={inView(F){return F.updateMatrixWorld(),F1.setFromProjectionMatrix(X1.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse)),F1.intersectsBox(_2)},requestAppearance:w2,surfaces(){return g?{position:g.geometry.getAttribute("position").array,owner:g.geometry.getAttribute("owner").array,models:Z}:null},setWide(F){if(V1=F,!g||g.visible===F)return;g.visible=F;for(let v of i1)v.visible=!F},shadowPass(F){if(!g)return;if(V1){if(F)g.layers.enable(2);else g.layers.disable(2);return}g.visible=F;for(let v of i1)v.visible=!F;if(F)g.layers.enable(2);else g.layers.disable(2)},update(F,v,o,a){if(F2=[F,v,o,a],X1.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F1.setFromProjectionMatrix(X1),!S2&&F1.intersectsBox(_2))S3.then(w2);let g1=o/Math.max(1,v.clientHeight);if(U1&&g1<1.5)N(F1);if(e.copy($2).project(F),$2.copy(F.position),Math.hypot(e.x,e.y)<2)H.set(-e.x,-e.y);else H.set(0,0);if(H.lengthSq()>0.000001)H.normalize();Y2.makeScale(0.5555555555555556,0.5555555555555556,1),Y2.elements[12]=-H.x*0.35,Y2.elements[13]=-H.y*0.35,f1.setFromProjectionMatrix(Y2.multiply(X1));let k1=[],c1=[];for(let r1=0;r1<Z.length;r1++){let d2=Z[r1];if(E.has(r1)||h.has(r1)||!f1.intersectsBox(I[r1]))continue;let x8=b[r1]*v.clientHeight/o,k8=W1.has(r1),q2=d2.id===a;if(x8<(k8?58:62)&&!q2)continue;e.fromArray(d2.origin).project(F);let b8=Math.hypot(e.x,e.y);if(!F1.intersectsBox(I[r1])){c1.push([x8/(1+0.8*b8)*(1+0.6*Math.max(0,(e.x*H.x+e.y*H.y)/Math.max(b8,0.001))),r1]);continue}k1.push([q2?1/0:x8,r1,k8])}k1.sort((r1,d2)=>d2[0]-r1[0]),c1.sort((r1,d2)=>d2[0]-r1[0]);let{triangleBudget:C2,nearModels:e1,textureSize:U2}=m2(),b2=U2>=1024;s=[];let T2=0;if(r)k1.length=c1.length=0;for(let[,r1]of k1){if(s.length&&(T2+Z[r1].detail>C2||s.length>=e1))continue;s.push(r1),T2+=Z[r1].detail}o1=[];let Q2=0;for(let[,r1]of c1){if(o1.length>=e1/2||Q2+Z[r1].detail>C2*0.5)break;o1.push(r1),Q2+=Z[r1].detail}let F8=new Set(s);if(W1=F8,b2&&U1&&!O&&Date.now()>=m)m=1/0,M3.then(()=>_0(B,A,"","low")).then((r1)=>{if(A1)return;y(r1),O=!0,X()}).catch(()=>{m=Date.now()+30000});if(U1&&!T)T=!0,M3.then(()=>{if(A1)return;let r1=I5();if(r1.albedo!=="materials-preview")$1(r1.albedo,"art/3d/"+r1.albedo+".webp",(d2)=>{f.palette.value=d2});if(r1.normal)$1(r1.normal,"art/3d/"+r1.normal+".webp",(d2)=>{f.paletteNormal.value=d2,J1(f.paletteDetail)})});if(U1&&d&&!f.masonryReady.value&&!w)w=!0,M3.then(()=>w3("campus-masonry")).then((r1)=>{if(A1)return;f.masonry.value=r1,J1(f.masonryReady),X()}).catch(()=>{}).finally(()=>{w=!1});let P8=null,h2=1/0;if(g1<0.125)for(let r1 of s){if(!Z[r1].parts)continue;e.fromArray(Z[r1].origin).project(F);let d2=Z[r1].id===a?0:Math.hypot(e.x,e.y)*(t1.showing(r1)?0.8:1);if(d2<0.9&&d2<h2)h2=d2,P8=r1}t1.update(P8);let t2=performance.now(),V8=new Set(o1);for(let r1 of s)H2[r1]=t2;let Y3=[...J2.keys()].filter((r1)=>!F8.has(r1)&&!z1.has(r1)).sort((r1,d2)=>V8.has(d2)-V8.has(r1)||H2[d2]-H2[r1]),Q3=0,B3=C2*(Z8.tier==="low"?0.6:1);for(let r1 of Y3)if((Q3+=Z[r1].detail)>B3)k2(r1);Y2.makeScale(0.7407407407407407,0.7407407407407407,1),Z2.setFromProjectionMatrix(Y2.multiply(X1));for(let[r1,d2]of J2){let x8=F8.has(r1)||F1.intersectsBox(I[r1])?0:Z2.intersectsBox(I[r1])?2:1;j2(r1,F8.has(r1),x8),d2.visible=(F8.has(r1)||V[r1]>0)&&!t1.showing(r1)}c2()},inspect(F){let v=Z.findIndex((o)=>o.id===F);return{index:v,replaced:E.has(v),mask:V[v],near:J2.has(v),nearVisible:J2.get(v)?.visible,parts:t1.showing(v),partMeshes:t1.meshes().length,desired:s.includes(v),ahead:o1.includes(v),pending:[...D1]}},debugLevel(F){for(let[v,o]of J2)V[v]=F===null?W1.has(v)?255:0:F,o.visible=V[v]>0&&!t1.showing(v);z1.clear(),M.needsUpdate=!0,I1(),X()},streaming(){let F=(v)=>[...v].map((o)=>Z[o].id);return{atlas:O?"full":f.faceReady.value>0?"preview":"none",desired:F(s),ahead:F(o1),near:F(J2.keys()),pending:F(D1),failed:F(S1),triangles:s.reduce((v,o)=>v+Z[o].detail,0),inView:Z.map((v,o)=>[v.id,f1.intersectsBox(I[o]),F1.intersectsBox(I[o]),Math.round(b[o]*F2[1].clientHeight/F2[2]),v.detail,V[o],E.has(o),v.file,v.bounds.map((a)=>Math.round(a))]).filter((v)=>v[2]).map((v)=>v.join("|"))}},level(F){let v=Z.findIndex((o)=>o.id===F);if(v<0||E.has(v)||z1.has(v)||t1.showing(v)||t1.requested()===v)return null;return V[v]===255&&J2.get(v)?.visible?"near":V[v]===0?"far":null},yieldTo(F){let v=Z.findIndex((o)=>o.id===F);if(v<0||h.has(v))return;h.add(v),e2()},replace(F,v,o=0){let a=Z.findIndex((k1)=>k1.id===F);if(a<0)return!1;h.delete(a);let g1=v&&o?A8.level(F):null;if(g1){if(E.add(a),s=s.filter((k1)=>k1!==a),W1.delete(a),g1==="far")k2(a);if(g1==="near")j1(a,!0),z1.set(a,{from:255,to:0,start:performance.now(),duration:o,done:()=>{if(E.has(a))k2(a),V[a]=255,M.needsUpdate=!0,I1()}});else z1.set(a,{from:0,to:255,start:performance.now(),duration:o,done:()=>{if(E.has(a))j1(a,!0),I1()}});if(I1(),!n1)n1=requestAnimationFrame(D2);return X(),e2(),!0}if(v){if(E.add(a),z1.delete(a),s=s.filter((k1)=>k1!==a),W1.delete(a),k2(a),V[a]=255,t1.showing(a)||t1.requested()===a)t1.update(null);j1(a,!0)}else E.delete(a),z1.delete(a),V[a]=0,j1(a,!1);return M.needsUpdate=!0,I1(),X(),e2(),!0},clip(F,v,o){let a=Z.findIndex((g1)=>g1.id===F);if(a<0)return!1;if(k=k.filter((g1)=>g1.owner!==a||!v.includes(g1.box)),o)for(let g1 of v)k.push({owner:a,box:g1});if(k.length>8)console.warn("Too many clip boxes",k.length);return k.slice(0,8).forEach((g1,k1)=>{f.clipLo.value[k1].fromArray(g1.box,0),f.clipHi.value[k1].fromArray(g1.box,3),f.clipOwner.value[k1]=g1.owner}),f.clipCount.value=Math.min(8,k.length),m1(a),I1(),X(),!0},pick(F){let v=F.intersectObjects([...J2.values()].filter((o)=>o.visible).concat(t1.meshes(),i1),!1);for(let o of v){let a=o.object.geometry.getAttribute("owner").getX(o.face.a);if((o.object===g||i1.includes(o.object))&&V[a])continue;return{id:Z[a].id,distance:o.distance}}}};return A8}function K6($,J,X,U,D){let Y=Math.ceil(2*U/1.5),B=J-U,Q=X-U,W=new Float32Array(Y*Y).fill(-1e4),G=new Float32Array(Y*Y).fill(-1e4),A=new Float32Array(Y*Y).fill(1e4),Z=(V,M)=>[Math.floor((V-B)/1.5),Math.floor((M-Q)/1.5)],N=(V,M,q,P,R,L)=>{let[_,z]=Z(V,M),[S,w]=Z(q,P);for(let T=Math.max(0,z);T<=Math.min(Y-1,w);T++)for(let d=Math.max(0,_);d<=Math.min(Y-1,S);d++){if(L&&!L(B+(d+0.5)*1.5,Q+(T+0.5)*1.5))continue;let f=T*Y+d;if(R>W[f])W[f]=R}};for(let{position:V,owner:M,models:q}of $.meshes){let P=new Uint8Array(q.length);q.forEach((R,L)=>{if(D.has(R.id))P[L]=1});for(let R=0;R+8<V.length;R+=9){let L=V[R],_=V[R+2],z=V[R+3],S=V[R+5],w=V[R+6],T=V[R+8],d=Math.min(L,z,w),f=Math.max(L,z,w),t=Math.min(_,S,T),M1=Math.max(_,S,T);if(f<B||d>B+Y*1.5||M1<Q||t>Q+Y*1.5)continue;if(P[M[R/3]])continue;let p=(z-L)*(T-_)-(w-L)*(S-_);if(Math.abs(p)<0.0001)continue;let u=Math.max(V[R+1],V[R+4],V[R+7]);if(f-d<1.5&&M1-t<1.5){N(d,t,f,M1,u);continue}let $1=Math.sign(p);N(d,t,f,M1,u,(O,m)=>$1*((z-L)*(m-_)-(O-L)*(S-_))>=-0.6&&$1*((w-z)*(m-S)-(O-z)*(T-S))>=-0.6&&$1*((L-w)*(m-T)-(O-w)*(_-T))>=-0.6)}}for(let{id:V,bounds:M}of $.boxes||[]){if(D.has(V))continue;let q=(M[3]-M[0])*0.08,P=(M[5]-M[2])*0.08;N(M[0]+q,M[2]+P,M[3]-q,M[5]-P,M[4])}for(let[V,M,q,P,R]of $.trees||[]){if(Math.abs(V-J)>U+R||Math.abs(M-X)>U+R)continue;let[L,_]=Z(V-R,M-R),[z,S]=Z(V+R,M+R);for(let w=Math.max(0,_);w<=Math.min(Y-1,S);w++)for(let T=Math.max(0,L);T<=Math.min(Y-1,z);T++){let d=B+(T+0.5)*1.5-V,f=Q+(w+0.5)*1.5-M;if(d*d+f*f>R*R)continue;let t=w*Y+T;G[t]=Math.max(G[t],q),A[t]=Math.min(A[t],P)}}return{n:Y,x0:B,z0:Q,solid:W,crown:G,crownLow:A}}function O3($,J,X,U,D=!0,Y=null){let B=Math.PI/180,Q=Math.cos(U*B),W=[Math.sin(X*B)*Q,Math.sin(U*B),Math.cos(X*B)*Q],[G,A,Z,N,V,M]=J,q=Math.max(1,V-A),P=[],R=(p,u,$1,O,m,J1)=>{let y=p*W[0]+u*W[2];if(y<0.12)return;for(let n=0;n<5;n++)for(let[c,G1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let R1=(n+0.5)/5,x1=Math.min(1.5,q*0.3);P.push([$1+(m-$1)*R1+p*0.6,A+x1+(q-x1)*c*0.9,O+(J1-O)*R1+u*0.6,y*G1])}};R(0,1,G,M,N,M),R(0,-1,G,Z,N,Z),R(1,0,N,Z,N,M),R(-1,0,G,Z,G,M);for(let p=0;p<3;p++)for(let u=0;u<3;u++)P.push([G+(N-G)*(p+0.5)/3,V+0.3,Z+(M-Z)*(u+0.5)/3,0.35]);if(Y)for(let p of[-3,0,3])for(let u of[1.2,3.5,Math.min(q,8)]){let $1=Y[0]+W[2]*p+W[0]*0.8,O=Y[1]-W[0]*p+W[2]*0.8;P.push([$1,A+u,O,3])}let{n:L,x0:_,z0:z,solid:S,crown:w,crownLow:T}=$,d=-1e4;for(let p=0;p<S.length;p++){if(S[p]>d)d=S[p];if(w[p]>d)d=w[p]}let f=1.0499999999999998/Math.max(0.2,Math.hypot(W[0],W[2])),t=0,M1=0;for(let[p,u,$1,O]of P){let m=0;for(let J1=f;;J1+=f){let y=p+W[0]*J1,n=u+W[1]*J1,c=$1+W[2]*J1;if(n>d)break;let G1=Math.floor((y-_)/1.5),R1=Math.floor((c-z)/1.5);if(G1<0||R1<0||G1>=L||R1>=L)break;let x1=R1*L+G1;if(n<S[x1]+2){m=1;break}if(D&&n<w[x1]&&n>T[x1]){if(m+=0.3,m>=1){m=1;break}}}t+=m*O,M1+=O}return M1?t/M1:0}var p3=35,m3=20,E0=14,F0=24;function X6($,J,X,U,{turn:D=!0,maxPitch:Y=p3,turnLimit:B=45,trees:Q=!0,entrance:W=null}={}){let G=D?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((N)=>Math.abs(N)<=B):[0],A=[U];for(let N=Math.ceil((U+1)/5)*5;N<=Y;N+=5)A.push(N);let Z={azimuth:X,pitch:U,hidden:O3($,J,X,U,Q,W),cost:0};if(Z.cost=Z.hidden,Z.hidden<0.08)return Z;for(let N of G)for(let V of A){if(!N&&V===U)continue;let M=O3($,J,X+N,V,Q,W),q=M+0.0045*Math.abs(N)+0.006*(V-U);if(q<Z.cost)Z={azimuth:X+N,pitch:V,hidden:M,cost:q}}return Z}function Y6($,J,X,{entrance:U=null,aspect:D=1,free:Y=1,shift:B=0,low:Q=0.22,extent:W=0,least:G=22,wall:A=0,roof:Z=1,over:N=Z}={}){let V=J*Math.PI/180,M=X*Math.PI/180,q=Math.sin(V),P=Math.cos(V),R=Math.cos(V),L=-Math.sin(V),_=($[0]+$[3])/2,z=($[2]+$[5])/2,S=($[3]-$[0])/2,w=($[5]-$[2])/2,T=_,d=z;if(U)[T,d]=U;else if(Math.max(S,w)>10.5){let N2=0.92*Math.min(Math.abs(q)>0.001?S/Math.abs(q):1e9,Math.abs(P)>0.001?w/Math.abs(P):1e9);T=_+q*N2,d=z+P*N2}let f=0,t=0,M1=0;for(let N2 of[$[0],$[3]])for(let B2 of[$[2],$[5]])for(let E2 of[$[1],$[4]]){let u1=N2-T,I1=B2-d,x=u1*R+I1*L;f=Math.min(f,x),t=Math.max(t,x),M1=Math.max(M1,-(u1*q+I1*P)*Math.sin(M)+(E2-$[1])*Math.cos(M))}let u=1.08*Math.min(t-f,U?90:1e9)/Math.max(D,0.8),$1=M1/((0.47+Q)*Y),O=W||Math.max(G,u,Math.min($1,1.5*Math.max(u,40)*Math.max(1,0.75/Y))),m=(A||$[4]-$[1])*Math.cos(M),J1=Math.max(0,M1-m),y=B-Q*Y,n=(N2)=>Math.max(0,(0.5-y)*N2-m)/N2,G1=[((N2)=>Math.min(J1/N2,n(N2)))(O),n(O)];if(G1[0]>N){if(O=Math.max(G,Math.min(O,m/Math.max(0.05,0.5-y-Z))),n(O)>Z)y=Math.min(B+0.08,0.5-Z-m/O)}let R1=O*D,x1=Math.max(-R1/6,Math.min(R1/6,(f+t)/2)),y1=-y*O/Math.max(0.2,Math.sin(M));return{target:[T-q*y1+R*x1,$[1],d-P*y1+L*x1],extent:O,entrance:[T,d],width:t-f,roof:[...G1,n(O)]}}import*as n2 from"three";function Q6([$,J,X,U,D,Y],B){let Q=-U,W=X,G=B($,J),A=D/2,Z=Math.max(2,Math.round(D/3.6)),N=[];for(let V=0;V<=Z;V++){let M=-A+0.15+(D-0.3)*V/Z;for(let q of[-1,1]){let P=q*(Y/2-0.25),R=$+X*M+Q*P,L=J+U*M+W*P;N.push([R,Math.min(G,B(R,L)-0.03),L,M,P])}}return N}var B6={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},E3=48,e8=0.9,c3=1.12,P7=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],H6=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],L7=[0.25,0.2,0.06,0.24,0.28,0.1],P0={...T1,bikeExtras:{value:1},bikeScale:{value:0.05}},C7=`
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
}`,T7=`
${J8}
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
}`;function q7(){let $=[],J=[],X=[],U=[];function D(V,M,q,P,R,L,_){let z=[V,M,q,P];for(let S of[0,1,2,0,2,3])$.push(...z[S]),J.push(...R),U.push(L),X.push(..._?_[S]:[0,0])}D([-e8,0,0],[e8,0,0],[e8,c3,0],[-e8,c3,0],[0,0,1],0,[[-e8,0],[e8,0],[e8,c3],[-e8,c3]]);let Y=0.31,B=1.01;D([Y-0.02,B,-0.28],[Y+0.02,B,-0.28],[Y+0.02,B,0.28],[Y-0.02,B,0.28],[0,1,0],1),D([Y+0.02,B-0.025,-0.28],[Y+0.02,B-0.025,0.28],[Y+0.02,B+0.005,0.28],[Y+0.02,B+0.005,-0.28],[1,0,0],1),D([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let Q=0.47,W=0.79,G=0.8,A=0.99,Z=0.17;D([Q,G,-Z],[W,G,-Z],[W,A,-Z],[Q,A,-Z],[0,0,-1],3),D([W,G,Z],[Q,G,Z],[Q,A,Z],[W,A,Z],[0,0,1],3),D([W,G,-Z],[W,G,Z],[W,A,Z],[W,A,-Z],[1,0,0],3),D([Q,G,Z],[Q,G,-Z],[Q,A,-Z],[Q,A,Z],[-1,0,0],3),D([Q,G,-Z],[Q,G,Z],[W,G,Z],[W,G,-Z],[0,1,0],3);let N=new n2.InstancedBufferGeometry;return N.setAttribute("position",new n2.Float32BufferAttribute($,3)),N.setAttribute("normal",new n2.Float32BufferAttribute(J,3)),N.setAttribute("uv",new n2.Float32BufferAttribute(X,2)),N.setAttribute("part",new n2.Float32BufferAttribute(U,1)),N}function R7($,J){let X=[],U=[],D=[],Y=[0.3,0.72,0.74],B=[0.17,0.55,0.47];for(let[W,G,A,Z,N,V]of $){let M=-Z,q=A,P=J(W,G),_=(p,u,$1)=>[W+A*p+M*u,P+$1,G+Z*p+q*u],z=(p)=>2.3+0.55*Math.cos(Math.PI*p/V),S=(p,u,$1,O)=>{let m=[u[0]-p[0],u[1]-p[1],u[2]-p[2]],J1=[$1[0]-p[0],$1[1]-p[1],$1[2]-p[2]],y=[m[1]*J1[2]-m[2]*J1[1],m[2]*J1[0]-m[0]*J1[2],m[0]*J1[1]-m[1]*J1[0]],n=Math.hypot(...y)||1;if(y[1]<0)y.forEach((c,G1)=>y[G1]=-y[G1]);for(let c of[p,u,$1])X.push(...c),U.push(...O),D.push(y[0]/n,y[1]/n,y[2]/n)},w=(p,u,$1,O,m)=>{S(p,u,$1,m),S(p,$1,O,m)},T=N/2,d=6,f=[...Array(7)].map((p,u)=>-V/2+V*u/6);for(let p=0;p<6;p++){let[u,$1]=[f[p],f[p+1]];w(_(-T,u,z(u)),_(T,u,z(u)),_(T,$1,z($1)),_(-T,$1,z($1)),Y)}let t=Math.max(2,Math.round(N/3.6)),M1=Q6([W,G,A,Z,N,V],J);for(let p=0;p<=t;p++){let u=-T+0.15+(N-0.3)*p/t;for(let $1 of[0,1]){let[,O,,,m]=M1[2*p+$1],J1=O-P;w(_(u-0.045,m,J1),_(u+0.045,m,J1),_(u+0.045,m,z(m)),_(u-0.045,m,z(m)),B),w(_(u,m-0.045,J1),_(u,m+0.045,J1),_(u,m+0.045,z(m)),_(u,m-0.045,z(m)),B)}for(let $1=0;$1<6;$1++){let[O,m]=[f[$1],f[$1+1]];w(_(u-0.04,O,z(O)-0.12),_(u+0.04,O,z(O)-0.12),_(u+0.04,m,z(m)-0.12),_(u-0.04,m,z(m)-0.12),B)}}for(let p of[-1,1]){let u=p*(V/2-0.25);w(_(-T,u,z(u)-0.2),_(T,u,z(u)-0.2),_(T,u,z(u)-0.02),_(-T,u,z(u)-0.02),B)}}let Q=new n2.BufferGeometry;return Q.setAttribute("position",new n2.Float32BufferAttribute(X,3)),Q.setAttribute("color",new n2.Float32BufferAttribute(U,3)),Q.setAttribute("normal",new n2.Float32BufferAttribute(D,3)),Q.computeBoundingSphere(),Q}var S7=()=>new n2.ShaderMaterial({uniforms:T1,vertexColors:!0,side:n2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${J8}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function d3($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function V6($,J,X,U){let D=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",Y=new n2.Group;Y.name="street-life",$.add(Y);let B=null,Q=!1,W=null,G=null,A=null,Z=null,N=!1,V=null,M="",q=()=>D?null:B6[Z8.tier];function P(){if(Q||B||!q())return;Q=!0,fetch("art/environment/street-life.json").then((S)=>{if(!S.ok)throw Error("street-life");return S.json()}).then((S)=>{if(B=S,R(),V)z(...V)}).catch((S)=>{Q=!1,console.warn("Street life",S)})}function R(){let S=[],w=[],T=[],d=[],f=[];for(let[$1,O,m,J1,y,n,c,G1,R1]of B.rows){let x1=L7[n]??0.25;for(let y1=0;y1<y;y1++){let N2=d3(G1*31.7+y1*7.13+$1*0.01);if(N2>c)continue;let B2=d3(N2*91.3+y1),E2=d3(B2*57.1+G1),u1=$1+m*y1*B.pitch+(E2-0.5)*0.08,I1=O+J1*y1*B.pitch,x=R1+(B2-0.5)*0.32+(E2<0.08?Math.PI:0),w1=(B2-0.5)*0.24,b1=u1+Math.cos(R1)*w1,v1=I1+Math.sin(R1)*w1;S.push(b1),w.push(v1),T.push(X(b1,v1)),d.push(x);let K2=d3(G1*3.1+Math.floor(y1/6)*17.7),X2=K2<x1,B1=X2?P7[Math.floor(K2/x1*3)%3]:H6[Math.floor(B2*H6.length*0.999)];f.push(Math.round(B1[0]*255),Math.round(B1[1]*255),Math.round(B1[2]*255),X2||B2>0.62?255:0)}}W={px:Float32Array.from(S),pz:Float32Array.from(w),py:Float32Array.from(T),yaw:Float32Array.from(d),colour:Uint8Array.from(f),count:S.length},G=new Map;for(let $1=0;$1<W.count;$1++){let O=Math.floor(W.px[$1]/E3)+","+Math.floor(W.pz[$1]/E3);if(!G.has(O))G.set(O,[]);G.get(O).push($1)}let t=q7(),M1=B6.high.count,p=new n2.InstancedBufferAttribute(new Float32Array(M1*4),4),u=new n2.InstancedBufferAttribute(new Uint8Array(M1*4),4,!0);if(p.setUsage(n2.DynamicDrawUsage),u.setUsage(n2.DynamicDrawUsage),t.setAttribute("iPose",p),t.setAttribute("iColor",u),t.instanceCount=0,A=new n2.Mesh(t,new n2.ShaderMaterial({uniforms:P0,vertexShader:C7,fragmentShader:T7,side:n2.DoubleSide})),A.frustumCulled=!1,A.visible=!1,Y.add(A),B.sheds.length)Z=new n2.Mesh(R7(B.sheds,X),S7()),Z.layers.enable(2),Y.add(Z);_()}function L(S){if(!B||N===S)return;N=S;for(let w of B.hide)for(let T of J)if(T.architecture?.replace(w,S))break}function _(){let S=q();if(Z)Z.visible=!!S;if(L(!!S),!S&&A)A.visible=!1;M="",U()}function z(S,w){V=[S.clone(),w];let T=q();if(!T){if(A?.visible)A.visible=!1,U();return}if(!B){P();return}let d=w/Math.max(320,innerHeight);if(P0.bikeScale.value=d,w>T.span||d>0.12){if(A.visible)A.visible=!1,U();return}P0.bikeExtras.value=T.extras&&w<260?1:0;let f=w*1.35+20,t=f*0.2,M1=[Math.round(S.x/t),Math.round(S.z/t),Math.round(Math.log2(w)*4),T.count].join("/");if(M1===M){if(!A.visible)A.visible=!0,U();return}M=M1;let p=[],u=Math.floor((S.x-f)/E3),$1=Math.floor((S.x+f)/E3),O=Math.floor((S.z-f)/E3),m=Math.floor((S.z+f)/E3);for(let G1=u;G1<=$1;G1++)for(let R1=O;R1<=m;R1++){let x1=G.get(G1+","+R1);if(!x1)continue;for(let y1 of x1){let N2=Math.hypot(W.px[y1]-S.x,W.pz[y1]-S.z);if(N2<f)p.push(N2,y1)}}let J1=[];for(let G1=0;G1<p.length;G1+=2)J1.push(G1);if(J1.length>T.count)J1=J1.sort((G1,R1)=>p[G1]-p[R1]).slice(0,T.count);let y=A.geometry,n=y.attributes.iPose,c=y.attributes.iColor;J1.forEach((G1,R1)=>{let x1=p[G1+1];n.array.set([W.px[x1],W.py[x1],W.pz[x1],W.yaw[x1]],R1*4),c.array.set(W.colour.subarray(x1*4,x1*4+4),R1*4)}),y.instanceCount=J1.length,n.clearUpdateRanges(),c.clearUpdateRanges(),n.addUpdateRange(0,J1.length*4),c.addUpdateRange(0,J1.length*4),n.needsUpdate=c.needsUpdate=!0,A.visible=J1.length>0,U()}return B8(()=>{if(B)_();else P();if(V)z(...V)}),P(),{group:Y,update:z,stats:()=>({loaded:!!B,bikes:W?.count||0,shown:A?.visible?A.geometry.instanceCount:0,sheds:B?.sheds.length||0})}}async function Z$($,J,X,U){let D=()=>$.isConnected,Y=(K)=>$.querySelector("#"+K),B=Y("orbit-status"),Q=Y("view"),W=Y("view")?.querySelector(".sky-wash"),G=Y("orbit-canvas"),A=Y("place"),Z=G2.MathUtils.clamp,N=G2.MathUtils.degToRad,V=G2.MathUtils.radToDeg,M={clientWidth:0,clientHeight:0};function q(){M.clientWidth=Q.clientWidth,M.clientHeight=Q.clientHeight}q();let P=new URLSearchParams(location.search).get("pixel")==="1",R=window.CAMPUS,L=new Map([...window.PKU_BUILDINGS,...R.landscapes,...R.places].map((K)=>[K.id,K])),_=new G2.Raycaster,z=new G2.Vector2,S;function w(K){X?.(!1,K)}let T=(K)=>j8(K,{tries:2,onRetry:(j,i)=>console.warn("Retrying map data",i,j?.message||j)}),d=i2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:N8}),f=[A0("art/3d/",d),T(()=>J0()),i2("data/heritage-trees.json",{fetcher:N8}),i2("data/map-names.json",{fetcher:N8}),T(()=>J0("art/tsinghua/")),A0("art/tsinghua/",L3("catalog")),L3("places"),i2("art/environment/scene.json?v=20261203s",{fetcher:N8}),i2("art/environment/water-tiles.json",{fetcher:N8}),T(()=>C5())],t=0,[M1,p,u,$1,O,m,J1,y,n,c]=await Promise.all(f.map((K)=>K.then((j)=>{return U?.(30+Math.round(36*++t/f.length),"正在载入地形与道路"),j})));Promise.all([M1.geometry,m.geometry]).then(a0);let G1=M1.catalog,R1=m.catalog,x1=(K,j)=>K>=p.info.bounds[0]&&j>=p.info.bounds[1]&&K<=p.info.bounds[2]&&j<=p.info.bounds[3],y1={...p,info:{...p.info,labels:[...p.info.labels,...O.info.labels]},height:(K,j)=>x1(K,j)?p.height(K,j):O.height(K,j),set:(K,j)=>{p.set(K,j),O.set(K,j)}};for(let K of J1)if(!L.has(K.id))L.set(K.id,{...K,campus:"thu"});for(let K of $1){let j=L.get(K.id);L.set(K.id,{...j,...K,name:K.guide?K.name:j?.name||K.name,aliases:[...new Set([...K.aliases||[],K.name,j?.name].filter(Boolean))]})}I6(L),L.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let N2={...D6,...G6(G1)};G1.models=G1.models.filter((K)=>!N2[K.id]);for(let K of Object.keys(N2))L.delete(K);for(let[K,j]of[[G1,p],[R1,O]])for(let i of K.models){let O1=w0(i,j);i.origin[1]+=O1,i.bounds[1]+=O1,i.bounds[4]+=O1}try{S=await j8(()=>new G2.WebGLRenderer({canvas:G,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(K){throw Object.assign(Error("WebGL initialization failed",{cause:K}),{code:"graphics"})}M6(S.getContext());let B2=P&&new URLSearchParams(location.search).get("bake")==="1";if(B2)for(let K of G3)Object.assign(m2(K),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(B2)l3("high","override");S.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let E2=new G2.WebGLRenderTarget(1,1);e0((K)=>{let j=S.getRenderTarget();S.setRenderTarget(E2);try{return S.compileAsync(K,I1,u1)}finally{S.setRenderTarget(j)}});let u1=new G2.Scene;u1.background=new G2.Color(15197654);let I1=new G2.OrthographicCamera(-100,100,100,-100,0.1,1e4),x=new Q0(I1,G);function w1(K){x.mouseButtons.LEFT=K?G2.MOUSE.ROTATE:G2.MOUSE.PAN,x.mouseButtons.RIGHT=G2.MOUSE.ROTATE,Y("pan-mode").setAttribute("aria-pressed",String(!K)),Y("rotate-mode").setAttribute("aria-pressed",String(K));let j=P?"拖动平移":K?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",i=P?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";Q.setAttribute("aria-label",(P?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?i:j+"。滚轮缩放。")),$.querySelector(".hint").textContent=j+"　/　滚轮缩放　/　点击建筑定位"}Y("pan-mode").onclick=()=>w1(!1),Y("rotate-mode").onclick=()=>w1(!0),w1(!1),x.minPolarAngle=N(25),x.maxPolarAngle=N(70),x.screenSpacePanning=!1,x.enableDamping=!1,x.rotateSpeed=0.65,x.zoomSpeed=1.05,x.zoomToCursor=!0;let b1=new Map([...G1.models,...R1.models].map((K)=>[K.id,K]));for(let K of L.values()){let j=K.members?.map((i)=>b1.get(i)).filter(Boolean);if(j?.length)K.bounds=[0,1,2].map((i)=>Math.min(...j.map((O1)=>O1.bounds[i]))).concat([3,4,5].map((i)=>Math.max(...j.map((O1)=>O1.bounds[i]))))}for(let K of G1.models)if(!L.has(K.id))L.set(K.id,{id:K.id,name:"未命名建筑 "+K.id.split("/").pop(),district:"未命名建筑"});let v1=new Intl.Collator("zh-CN",{numeric:!0}),K2=new Set(R.places.map((K)=>K.id)),X2=new Map;for(let K of[...L.values()].sort((j,i)=>v1.compare(j.name,i.name))){let j=K2.has(K.id)?"校园地标":K.district||"建筑";if(!X2.has(j)){let i=document.createElement("optgroup");i.label=j,X2.set(j,i)}X2.get(j).append(new Option(K.name,K.id))}if(X2.has("校园地标"))A.append(X2.get("校园地标"));for(let[K,j]of X2)if(K!=="校园地标")A.append(j);let B1=!1,l1=null,i1=0,J2,M2,e="",X1=!1,F1,f1,Z2,Y2,$2,H,I=Y("place-card"),b=(K,j)=>[39.992-j/111034.48,116.304+K/85403.82];function H1(K){let j=L.get(K),i=b1.get(K);if(i)return[i.origin[0],i.origin[2]];if(j?.bounds)return[(j.bounds[0]+j.bounds[3])/2,(j.bounds[2]+j.bounds[5])/2];if(j?.point)return j.point;let O1=E.anchor(j);return[O1.x,O1.z]}function Q1(K){let j=L.get(K);if(!j){I.hidden=!0;return}let i=j.campus==="thu"||(j.district||"").startsWith("清华")?"清华大学":"北京大学",O1=K2.has(j.id)?"校园地标":j.district||"建筑";Y("place-kicker").textContent=O1.includes("清华")||O1.includes("北大")||O1==="校园地标"?O1+" · "+i:i+" · "+O1,Y("place-name").textContent=j.name;let L1=A6(j.name,j.aliases),h1=j.heightNote?"高度 "+j.heightNote:L1.length?"又称 "+L1.join(" · "):"",d1=Y("place-note");d1.textContent=h1,d1.hidden=!h1;let[o2,r2]=b(...H1(K));I.dataset.coords=o2.toFixed(5)+", "+r2.toFixed(5);let g2=Y("place-copy");g2.lastChild.textContent="复制坐标",g2.title=I.dataset.coords,I.hidden=!1}function r(K){if(K===e&&I.hidden===!K)return;if(e=K,A.value=K,Q1(K),K)s(K)}function D1(){try{let K=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(K)?K.filter((j)=>typeof j==="string"):[]}catch{return[]}}function s(K){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([K,...D1().filter((j)=>j!==K)].slice(0,5)))}catch{}}Y("place-close").onclick=()=>{r(""),F2(),N1(),clearTimeout(M2),M2=setTimeout(n1,100)},Y("place-locate").onclick=()=>{if(e)f2(e)},Y("place-sun").onclick=()=>{let K=Y("env-button");if(K.getAttribute("aria-expanded")!=="true")K.click()},Y("place-copy").onclick=async()=>{let K=Y("place-copy"),j=K.lastChild;try{await navigator.clipboard.writeText(I.dataset.coords),j.textContent="已复制"}catch{j.textContent=I.dataset.coords}clearTimeout(K._reset),K._reset=setTimeout(()=>{j.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(I.hidden?0:I.offsetHeight)+"px")}).observe(I);let o1=new G2.Group;u1.add(o1);let S1=m0(S),A1=I0(u1,[...p.info.trees,...O.info.trees,...y.extraTrees||[],...y.streetTrees||[],...y.avenueTrees||[]],N1,y1.height,y.forms,()=>U1.invalidate(),Z8.tier==="low"?new Set(y.streetTrees||[]):new Set,y.hedges||[]),U1=M5(u1,S,A1,y,y1.height,N1,()=>{clearTimeout(M2),M2=setTimeout(n1,180)},Y,D),H2={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(K)=>Y2?.top(K)},E=q5(L,b1,K2,y1,f2,Y("pins"),G),k=()=>200/I1.zoom,h=y0(S,n,N1),C=U6({onLost(){if(delete G.dataset.ready,cancelAnimationFrame(i1),i1=0,h.stop(),Z8.source!=="override"){let K=G3.indexOf(Z8.tier);if(K>0)l3(G3[K-1],"recovery")}w("context")},onRestored(){delete G.dataset.ready,S1.invalidate(),U1.invalidate(),N1()},onGiveUp:()=>w("graphics")});if(B2)window.__bake={look:(K,j,i)=>I2(new G2.Vector3(K,0,j),45,30,i),ready:()=>X1&&Boolean(G.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:S,scene:u1,camera:I1,controls:x,env:U1,frames:S1,drawScene:(K)=>g(K),render:()=>j1(),motion:(K)=>{C1=K}};for(let K of["input","change"])$.addEventListener(K,()=>S1.invalidate(),!0);function g(K){let j=k(),i=j>900,{farDetail:O1}=m2(),L1=i&&(O1===0||j>1500&&O1<2),h1=!L1?1:O1===0&&j>1500?4:2;p.merge(i,h1),O.merge(i,h1),A1.coarse(L1),Z2?.setWide(i),H?.setWide(i),F1?.setWide(i),f1?.setWide(i),U1.focus(x.target,I1);let d1=j>=350;if(d1)F1?.shadowPass(!0),f1?.shadowPass(!0);try{U1.renderShadow(S1.damageDraw)}finally{if(d1)F1?.shadowPass(!1),f1?.shadowPass(!1)}S.render(u1,K)}function V1(){if(X1&&B1&&D()&&!i1)i1=requestAnimationFrame(j1)}let P1=0,Z1=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],l=new Uint8Array(4096);function q1(){let K=S.getContext();if(!K||S.getRenderTarget())return;let j=G.getBoundingClientRect(),i=S.getPixelRatio();for(let O1 of Z1){let L1=O1.getBoundingClientRect();if(!L1.width||L1.bottom<j.top||L1.top>j.bottom||L1.right<j.left||L1.left>j.right)continue;let h1=Math.min(32,Math.max(1,Math.round(L1.width*i))),d1=Math.min(32,Math.max(1,Math.round(L1.height*i))),o2=Math.round((L1.left-j.left+L1.width/2)*i-h1/2),r2=Math.round((j.bottom-L1.bottom+L1.height/2)*i-d1/2);try{K.readPixels(Math.max(0,o2),Math.max(0,r2),h1,d1,K.RGBA,K.UNSIGNED_BYTE,l)}catch{return}let g2=0,v2=0,R2=0;for(let D8=0;D8<h1*d1*4;D8+=16){let f8=(l[D8]*0.299+l[D8+1]*0.587+l[D8+2]*0.114)/255;g2+=f8,v2+=f8*f8,R2++}let K8=g2/R2,Y8=Math.sqrt(Math.max(0,v2/R2-K8*K8)),$8=K8<0.64&&(K8>0.1||Y8>0.06);if(window.__orbit)(window.__orbit.chrome??={})[O1.className.split(" ")[0]]={mean:+K8.toFixed(3),sd:+Y8.toFixed(3),dense:$8};if(O1.dataset.backdrop==="dense"!==$8)if($8)O1.dataset.backdrop="dense";else delete O1.dataset.backdrop}}function N1(){S1.invalidate(),V1()}N1.damage=(K)=>{S1.damage(K),V1()};function j1(){if(i1=0,!D())return;if(!C.canDraw(S.getContext()))return;let K=p.thematic,j=m2(),i=X1&&!B2&&Z8.tier!=="low"&&K.envPhysical.value&&K.water.value&&K.envIce.value<0.5&&k()<850&&h.eligible(I1)?1-G2.MathUtils.smoothstep(k(),600,850):0,O1=S1.capture(I1,(g2)=>{y1.set("waterMask",!0),T1.envHeightMask.value=1;try{g(g2)}finally{y1.set("waterMask",!1),T1.envHeightMask.value=0}},1,j.msaa,i>0?h.reach(I1):0),L1=performance.now();if(h.present(I1,O1,i),H2.center=x.target,E.render(I1,Q,k(),e,H2),!C1&&L1-P1>280)P1=L1,q1();if(!G.dataset.ready)G.dataset.ready="true",B.textContent="",X?.(!0),t0();if(H2.coordinates){let{x:g2,z:v2}=x.target,[R2,K8,Y8,$8]=O.info.bounds,D8=g2>=R2&&g2<=Y8&&v2>=K8&&v2<=$8;Y("ground-readout").textContent=(116.304+g2/85403.82).toFixed(5)+"° E　"+(39.992-v2/111034.48).toFixed(5)+"° N"+(D8?"　地形约 "+(y1.height(g2,v2)+y1.info.datum).toFixed(1)+" m":"")}let h1=V(x.getAzimuthalAngle()),d1=90-V(x.getPolarAngle()),o2=V(Math.atan2(Math.sin(N(h1)),Math.sin(N(d1))*Math.cos(N(h1))));Y("north").style.transform="rotate("+o2+"deg)";{let g2=Y("angle"),v2=Math.round(d1)+"°";if(g2.value!==v2)g2.value=v2,g2.setAttribute("aria-label","俯角 "+v2),g2.title="俯角 "+v2+"（视线与地面的夹角）"}let r2=P?"":(0.12+0.88*G2.MathUtils.smoothstep(k(),220,1500)).toFixed(2);if(W&&W.style.opacity!==r2)W.style.opacity=r2;G.dataset.azimuth=h1.toFixed(2),G.dataset.pitch=d1.toFixed(2),G.dataset.span=k().toFixed(2)}let C1=!1,m1;function W1(){if(!X1||!B1||!D()||J2)return;J2=setTimeout(()=>{if(J2=0,!D())return;I1.updateMatrixWorld();let K=k()/Math.max(1,M.clientHeight),j=(M.clientWidth+M.clientHeight)*K;for(let i of[p,O])i.detail(K,x.target,j);Z2?.detail(K),F1?.update(I1,M,k(),e),f1?.update(I1,M,k(),e),Y2?.update(I1,M,k()),A1.update(x.target,k(),{azimuth:x.getAzimuthalAngle(),pitch:Math.PI/2-x.getPolarAngle(),aspect:I1.right/I1.top}),$2?.update(x.target,k())},C1?150:85)}function n1(){if(!D())return;let K=new URLSearchParams;if(U1.write(K),e)K.set("place",e);if(Z8.source==="override")K.set("quality",Z8.tier);K.set("at",[x.target.x,x.target.y,x.target.z].map((i)=>i.toFixed(1)).join(",")),K.set("orbit",[V(x.getAzimuthalAngle()),90-V(x.getPolarAngle()),k()].map((i)=>i.toFixed(1)).join(",")),history.replaceState(null,"","#"+K),J?.();let j=Y("pixel-link");if(j.setAttribute("data-camera-link",""),j.href="index.html?pixel=1#"+K,Y("atlas-link").href="pixel.html#"+K,P)$.querySelector("nav [data-resume=orbit]").href="index.html#"+K}function F2(){if(l1)l1=null,A1.cut(null)}function z1(){if(l1&&(e!==l1.id||k()>320||Math.hypot(x.target.x-l1.tx,x.target.z-l1.tz)>45))F2();p0(I1,x,O.info.bounds),V1(),W1(),clearTimeout(M2),M2=setTimeout(n1,220)}x.addEventListener("change",z1);function I2(K,j,i,O1,L1=20){x.maxPolarAngle=N(90-L1);let h1=N(P?45:j),d1=N(P?30:Z(i,L1,65)),o2=3600;x.target.copy(K),I1.position.set(K.x+o2*Math.sin(h1)*Math.cos(d1),K.y+o2*Math.sin(d1),K.z+o2*Math.cos(h1)*Math.cos(d1)),I1.zoom=Z(200/O1,x.minZoom,x.maxZoom),I1.updateProjectionMatrix(),x.update(),z1()}let P2=new G2.Vector2;function D2(){if(!D())return;let{clientWidth:K,clientHeight:j}=M,i=K/j;I1.left=-100*i,I1.right=100*i,I1.top=100,I1.bottom=-100,x.minZoom=200/Math.max(5700,6000/i),x.maxZoom=50;let O1=m2(),L1=P?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,O1.maxDpr,Math.sqrt(O1.pixelBudget/(K*j)));G.style.imageRendering=P?"pixelated":"auto";let h1=S.getSize(P2);if(S.getPixelRatio()!==L1||h1.x!==K||h1.y!==j)S.setPixelRatio(L1),S.setSize(K,j,!1);S1.invalidate(),I1.updateProjectionMatrix(),z1()}x.addEventListener("start",()=>{if(clearTimeout(m1),C1)return;C1=!0,$.classList.add("manipulating"),Y2?.motion(!0),U1.motion(!0)}),x.addEventListener("end",()=>{clearTimeout(m1),m1=setTimeout(()=>{if(C1=!1,$.classList.remove("manipulating"),Y2?.motion(!1),U1.motion(!1),!D())return;W1(),V1()},360)});let j2=null,s1=null,t1=null,k2=()=>{return j2??=[...p.info.trees,...O.info.trees,...y.extraTrees||[],...y.streetTrees||[],...y.avenueTrees||[]].map(([,K,j,i])=>{let O1=y1.height(K,j);return[K,j,O1+8.3*i,O1+2.6*i,3.4*i]}),s1??=r8.flatMap((K)=>K.replaces.map((j)=>b1.get(j)).filter(Boolean).map((j)=>({id:j.id,bounds:j.bounds}))),{boxes:s1,trees:j2}},c2=null,H8=null;function x2(K){if(c2)return c2[K]||null;H8??=i2("data/building-fronts.json").then((j)=>{if(c2=j,t1&&e===t1.id&&t1.view?.equals(I1.position)&&I1.zoom===t1.zoom)f2(t1.id)},()=>{c2={}});return}function y2(K,j,i){if(!j||Q.clientWidth>=Q.clientHeight)return{};if(K)return K.roof?{roof:K.roof,over:0,...K.near?{least:K.near}:{}}:{};return i<=F0+1?{roof:0.25,over:0.2}:{}}function f2(K){if(K==="thu/avenue"){w2("avenue");return}let j=L.get(K),i=j?.bounds?j.members.map((O8)=>b1.get(O8)).filter(Boolean):null,O1=b1.get(K)||(i?{bounds:j.bounds}:null);if(!j)return;r(K),t1=null,F2();let L1=r8.find((O8)=>O8.place===K&&O8.at),h1,d1;if(O1)d1=O1.bounds,h1=i?new G2.Vector3((d1[0]+d1[3])/2,d1[1],(d1[2]+d1[5])/2):new G2.Vector3(...O1.origin);else if(L1){let[O8,w8]=L1.at,p8=y1.height(O8,w8),L8=L1.radius;h1=new G2.Vector3(O8,p8+1,w8),d1=[O8-L8*0.7,p8,w8-L8*0.7,O8+L8*0.7,p8+Math.max(3,Math.min(10,L8*0.6)),w8+L8*0.7]}else h1=E.anchor(j),d1=[h1.x-3,h1.y-0.5,h1.z-3,h1.x+3,h1.y+3,h1.z+3];let o2=Math.max(0.95,Q.clientWidth/Q.clientHeight),r2=Math.hypot(d1[3]-d1[0],d1[5]-d1[2]),g2=d1[4]-d1[1],v2=Math.max(22,1.24*r2/o2,1.2*(r2*0.48+g2*0.85));if(!O1&&!L1)v2=K==="relation/21716245"?320:135;let R2=M0(K)||(i?.length?M0(i[0].id):null);if(R2?.phone&&Q.clientWidth<Q.clientHeight)R2={...R2,...R2.phone};let K8=!R2&&O1&&!i?x2(K):null,Y8=R2?R2.azimuth:K8?K8[2]:O1||L1?0:V(x.getAzimuthalAngle()),$8=R2?R2.tilt:O1||L1?F0:Math.min(45,90-V(x.getPolarAngle())),D8=R2?.look||R2?.front||(K8?K8.slice(0,2):null);if(R2)v2=Math.max(v2,30);if(R2?.extent)v2=R2.extent;let f8=h1;if((O1||L1)&&!P){let O8=[F1?.surfaces(),f1?.surfaces()].filter(Boolean);t1=O8.length<2||K8===void 0?{id:K}:null;let w8=K6({meshes:O8,...k2()},(d1[0]+d1[3])/2,(d1[2]+d1[5])/2,Math.min(260,Math.max(90,v2*1.6)),new Set([K,...(i||[]).map((m8)=>m8.id)])),p8=!!(R2||K8);if(!p8&&O1)Y8=(d1[3]-d1[0]>=d1[5]-d1[2]?[0,180]:[-90,90]).map((y8)=>[y8,O3(w8,d1,y8,$8,!1)+(y8===0||y8===-90?0:0.04)]).sort((y8,W3)=>y8[1]-W3[1])[0][0];let L8=R2?.tilt<m3,i8=L8?{azimuth:Y8,pitch:Math.max(E0,$8)}:X6(w8,d1,Y8,Z($8,m3,p3),{turn:!0,maxPitch:p3,turnLimit:R2?30:p8?45:90,trees:!p8,entrance:D8});if(Math.abs(i8.azimuth-Y8)>20)D8=null;Y8=i8.azimuth,$8=i8.pitch;let q8=O2(),W8=Y6(d1,Y8,$8,{entrance:D8,aspect:Q.clientWidth/Q.clientHeight,free:q8.free,shift:(q8.bottom-q8.top)/2/q8.height,extent:R2?.extent||0,least:R2?30:22,low:R2?.low,wall:R2?.wall,...y2(R2,O1&&!i,$8)});if(window.__orbit)window.__orbit.focus={id:K,azimuth:Y8,pitch:$8,...W8};v2=W8.extent,f8=new G2.Vector3(...W8.target);let V3=R2?.look?R2.front:W8.entrance;H2.focusPin=R2?.front?{id:K,pt:new G2.Vector3(V3[0],d1[4]+1.3,V3[1])}:null;let F3=O3(w8,d1,Y8,$8,!0,W8.entrance);if(L8||F3-O3(w8,d1,Y8,$8,!1,W8.entrance)>0.05){let m8=N(Y8);l1={id:K,x:W8.entrance[0],z:W8.entrance[1],dx:Math.sin(m8),dz:Math.cos(m8),r:L8?Z(0.45*W8.extent*Q.clientWidth/Q.clientHeight,4,40):Z(0.3*W8.width,4,14),tx:W8.target[0],tz:W8.target[2],...L8?{back:6}:{},length:Z((L8?20:16)/Math.tan(N($8)),25,L8?80:60)},A1.cut(l1)}}if(I2(f8,Y8,$8,v2,Math.min(m3,$8)),t1)t1.view=I1.position.clone(),t1.zoom=I1.zoom}let G8=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],z8=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],Y1=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],_1=()=>Q.clientWidth<Q.clientHeight||Q.clientHeight<600;function O2(){let K=Q.getBoundingClientRect(),j=0,i=0;for(let O1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let L1=O1.getBoundingClientRect();if(!L1.height||L1.bottom<K.top||L1.top>K.bottom)continue;if((L1.top+L1.bottom)/2-K.top<K.height/2){if(!O1.matches(".location")||_1()&&L1.width>0.35*K.width)j=Math.max(j,L1.bottom-K.top)}else i=Math.max(i,K.bottom-L1.top)}if(!I.hidden){let O1=I.getBoundingClientRect(),L1=parseFloat(getComputedStyle(I).translate.split(" ")[1])||0;if(O1.height&&O1.width>0.5*K.width)i=Math.max(i,K.bottom-(O1.top-L1)+10)}return{height:K.height,top:j,bottom:i,free:Z((K.height-j-i)/K.height,0.45,1)}}function A2(K,{pitch:j,from:i,to:O1,prefer:L1,side:h1,cost:d1,depth:o2=1.06}){let r2=Q.clientWidth/Q.clientHeight,g2=N(j),v2=null,{height:R2,top:K8,bottom:Y8,free:$8}=O2();for(let i8=i;i8<=O1;i8+=5){let q8=N(i8),W8=[Math.sin(q8)*Math.cos(g2),Math.sin(g2),Math.cos(q8)*Math.cos(g2)],V3=[Math.cos(q8),-Math.sin(q8)],F3=[W8[1]*-Math.sin(q8),W8[2]*Math.cos(q8)-W8[0]*-Math.sin(q8),-W8[1]*Math.cos(q8)],m8=1/0,y8=-1/0,W3=1/0,q3=-1/0;for(let[S0,j0]of K){let z0=S0*V3[0]+j0*V3[1],k0=S0*F3[0]+j0*F3[2];m8=Math.min(m8,z0),y8=Math.max(y8,z0),W3=Math.min(W3,k0),q3=Math.max(q3,k0)}let q0=Math.max((q3-W3)*o2/$8,(y8-m8)*h1/r2),R0=q0*(1+d1*Math.abs(i8-L1));if(!v2||R0<v2.cost)v2={a:i8,cost:R0,extent:q0,cx:(m8+y8)/2,cy:(W3+q3)/2,xs:V3,up:F3}}let{xs:D8,up:f8,cx:O8}=v2,w8=v2.cy+(K8-Y8)/2/R2*v2.extent,p8=D8[0]*f8[2]-D8[1]*f8[0],L8=new G2.Vector3((O8*f8[2]-D8[1]*w8)/p8,0,(D8[0]*w8-O8*f8[0])/p8);I2(L8,v2.a,j,v2.extent)}function _2(){if(r(""),_1()){A2([...z8,...Y1],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let K=Q.clientWidth/Q.clientHeight;A2(G8,{pitch:59,from:-40,to:50,prefer:10,side:K<1?1.1:1.04,cost:K<1?0.001:0.003})}function S2(){let K=new URLSearchParams(location.hash.slice(1)),j=N2[K.get("place")]||K.get("place"),i=N6(location.hash);if(i)l3(i,"override"),Z8.source="override";if(K.get("detail")==="lean"||K.get("detail")==="full")W6(K.get("detail")==="lean");U1.restore(K);let O1=K.get("at")?.split(",").map(Number),L1=K.get("orbit")?.split(",").map(Number);if(O1?.length===3&&L1?.length===3&&[...O1,...L1].every(Number.isFinite)&&L1[2]>0){r(L.has(j)?j:""),I2(new G2.Vector3(Z(O1[0],O.info.bounds[0],O.info.bounds[2]),Z(O1[1],-10,100),Z(O1[2],O.info.bounds[1],O.info.bounds[3])),L1[0],L1[1],L1[2],Z(L1[1],E0,20));return}if(K.get("view")==="avenue"){w2("avenue");return}if(K.get("view")==="thu"){w2("thu");return}if(K.get("view")==="pku"){w2("pku");return}if(K.get("view")==="all"){_2();return}if(L.has(j)){f2(j);return}_2()}function w2(K){if(r(""),K==="all"){_2();return}if(K==="avenue"){I2(new G2.Vector3(575,0,-950),0,64,Math.max(3470,850*Q.clientHeight/Q.clientWidth));return}if(_1()){let j=Q.clientWidth<Q.clientHeight;if(K==="thu")A2(Y1,{pitch:55,from:-25,to:25,prefer:10,side:j?0.92:1.06,cost:0.002});else A2(z8,{pitch:j?60:55,from:-10,to:40,prefer:20,side:j?0.8:1.1,cost:0.002});return}if(K==="thu")I2(new G2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*Q.clientHeight/Q.clientWidth));else I2(new G2.Vector3(-130,0,0),38,53,Math.max(1680,2540*Q.clientHeight/Q.clientWidth))}Y("campus-view").onchange=(K)=>{w2(K.target.value),K.target.value=""},p.onChange(N1),O.onChange(N1),u1.add(p.mesh,O.mesh);let l2=0;function e2(){if(l2++,U?.(l2===2?96:85,l2===2?"正在绘制首帧":"正在组装校园建筑"),l2===2){if(U1.invalidate(),X1=!0,t1&&e===t1.id&&t1.view?.equals(I1.position)&&I1.zoom===t1.zoom)f2(t1.id)}W1(),N1()}if(F1=O0(o1,M1,N1,e2,w,p.thematic,"art/3d/",D,(K)=>L.get(K)?.name),f1=O0(o1,m,N1,e2,w,O.thematic,"art/tsinghua/",D,(K)=>L.get(K)?.name),Y2=s5(o1,[{campus:"pku",models:G1.models,architecture:F1},{campus:"thu",models:R1.models,architecture:f1}],y1.height,N1,()=>U1.recast()),$2=V6(u1,[{campus:"pku",architecture:F1},{campus:"thu",architecture:f1}],y1.height,N1),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:F1,thuArchitecture:f1,landmarks:Y2,streetLife:$2,scene:u1,camera:I1,terrain:y1.height,catalogs:[G1,R1]};Z2=T5(u1,p,N1,y1.height,c,O.thematic);let A8=Z5();H=K5(u1,O,A8,N1),Q5(Z2.roads,y1.height,O.info.bounds,O,Y5(),N1),Promise.allSettled([c.heavy,A8,A1.loaded]).then(r0);let F,v=new Promise((K)=>{F=K});Promise.all([S3,v]).then(()=>{let K=[F1,f1].filter((j)=>j.inView(I1)).map((j)=>j.requestAppearance());return Promise.allSettled(K)}).then(i0),U?.(74,"正在组装校园建筑");{let K=new G2.WebGLRenderTarget(1,1);S.setRenderTarget(K),S.compileAsync(u1,I1).catch(()=>{}).finally(()=>K.dispose()),S.setRenderTarget(null)}let o=Y("zone-legend"),a=Y("zone-list"),g1=[[p,Z2.data.districts],[O,O.info.districts]].flatMap(([K,j])=>j.map((i,O1)=>{let L1=[1,3,5].map((d1)=>parseInt(i.color.slice(d1,d1+2),16)/255);K.thematic.zoneColors.value[O1].set(...L1);let h1=document.createElement("button");return h1.type="button",h1.textContent=i.name,h1.style.setProperty("--zone",i.color),a.append(h1),h1.setAttribute("aria-pressed","false"),h1.onclick=()=>{a.querySelectorAll("button").forEach((R2)=>R2.setAttribute("aria-pressed",String(R2===h1))),p.set("activeZone",-1),O.set("activeZone",-1),K.set("activeZone",O1+1),r("");let[d1,o2,r2,g2]=i.bounds,v2=new G2.Vector3((d1+r2)/2,y1.height(...i.center),(o2+g2)/2);I2(v2,0,64,Math.max((r2-d1)*Q.clientHeight/Q.clientWidth,g2-o2)*1.28+35)},{name:i.name,pt:new G2.Vector3(i.center[0],y1.height(...i.center)+2,i.center[1])}}));function k1(){y1.set("activeZone",0),a.querySelectorAll("button").forEach((K)=>K.setAttribute("aria-pressed","false")),_2()}Y("drive-arrows").onchange=(K)=>{Z2.guide.visible=K.target.checked,H.guide.visible=K.target.checked,N1()},Y("zone-all").onclick=k1,Y("districts").onchange=(K)=>{let j=K.target.checked;if(o.hidden=!j,y1.set("districtView",j),H2.zones=j?g1:null,j)k1();h2(),N1()};let c1=new G2.BufferGeometry,C2=[];for(let[K,j]of u.points)C2.push(K,y1.height(K,j)+0.15,j);c1.setAttribute("position",new G2.Float32BufferAttribute(C2,3));let e1=new G2.Points(c1,new G2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));e1.visible=!1,e1.renderOrder=3,u1.add(e1),new ResizeObserver(()=>{q(),D2()}).observe(Q),B8(()=>{D2(),W1(),N1()});function U2(K,j=0){I2(x.target.clone(),V(x.getAzimuthalAngle())+K,90-V(x.getPolarAngle())+j,k(),90-V(x.maxPolarAngle))}function b2(K){I1.zoom=Z(I1.zoom*K,x.minZoom,x.maxZoom),I1.updateProjectionMatrix(),x.update(),z1()}A.onchange=()=>{let K=A.value;if(Y("find-place").value)Y("find-place").value="",H3();K?f2(K):_2()},Y("fit").onclick=_2,Y("north").onclick=()=>U2(-V(x.getAzimuthalAngle())),Y("plus").onclick=()=>b2(1.35),Y("minus").onclick=()=>b2(0.7407407407407407),Y("turn-left").onclick=()=>U2(-45),Y("turn-right").onclick=()=>U2(45);let T2=Y("map-layers"),Q2=Y("layers-button"),F8;function P8(K){if(k3(T2,Q2,K),!K)return;let j=L.get(e),i=Y("place-evidence");if(i.replaceChildren(),!j?.source)return;F8??=fetch("data/appearance-references.json").then((O1)=>{if(!O1.ok)throw Error(O1.status);return O1.json()}).catch(()=>{return F8=null,{}}),F8.then((O1)=>{let L1=O1[j.id];if(!L1||e!==j.id||T2.hidden||!i.isConnected)return;let h1=document.createElement("p");if(h1.textContent=L1.note+" ",L1.url){let d1=document.createElement("a");d1.href=L1.url,d1.target="_blank",d1.rel="noreferrer",d1.textContent="复核资料",h1.append(d1)}i.querySelector("[data-appearance]")?.remove(),h1.dataset.appearance="",i.append(h1)}),i.append(document.createTextNode(j.name+(j.heightNote?" · "+j.heightNote:"")+"。"+(j.formNote||"")+" "));for(let[O1,L1]of[[j.source,"位置来源"],[j.guide,j.heightNote?"标高依据":"校方导览"],[j.formSource,"立面资料"]]){if(!O1||!/^https?:/.test(O1))continue;let h1=document.createElement("a");h1.href=O1,h1.target="_blank",h1.rel="noreferrer",h1.textContent=L1,i.append(h1," ")}}Q2.onclick=()=>P8(Q2.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(K)=>{if(!T2.hidden&&!T2.contains(K.target)&&!Q2.contains(K.target)&&!(z3()&&K.target.closest("#orbit-canvas,#pins"))&&!K.target.closest(".zoom,.orientation"))P8(!1)}),Q2.addEventListener("keydown",(K)=>{if(K.key==="Escape")P8(!1)}),T2.addEventListener("keydown",(K)=>{if(K.key==="Escape")P8(!1),Q2.focus()});function h2(){let K=Number(Y("basemap").value),j=K===0,i=j&&!H2.contours;Y("terrain-note").hidden=!H2.contours,H2.flat=!i,U1.physical(i&&!Y("districts").checked&&!T2.querySelector("[data-layer=canopyHeights]").checked&&!T2.querySelector("[data-layer=compareWater]").checked),y1.set("baseline",K),o1.visible=i;let O1=T2.querySelector("[data-layer=roads]").checked;if(Z2.roads.visible=j&&O1,H.roads.visible=i&&O1,Z2.sports.visible=j,H.sports.visible=i,A1.group.visible=i&&Y("trees").checked,Y("trees").disabled=!i,Y("outline-control").hidden=j,Y("baseline-credit").hidden=j,Y("raster-credit").hidden=j,Y("raster-credit").textContent=K===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",K===3)Y("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(K===1)Y("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(K===2)Y("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";N1()}Y("source-photo").addEventListener("click",()=>{let{x:K,z:j}=x.target,i=Math.max(55,Math.min(650,k()*0.54)),O1=[116.304+(K-i)/85403.82,39.992-(j+i)/111034.48,116.304+(K+i)/85403.82,39.992-(j-i)/111034.48],L1=new URLSearchParams({bbox:O1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});Y("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+L1}),Y("imagery-link").addEventListener("click",()=>{let{x:K,z:j}=x.target,i=new URL("https://www.arcgis.com/apps/mapviewer/index.html");i.search=new URLSearchParams({basemap:"satellite",center:[116.304+K/85403.82,39.992-j/111034.48].map((O1)=>O1.toFixed(6)).join(","),level:"18"}),Y("imagery-link").href=i.href}),Y("basemap").onchange=h2,Y("outlines").onchange=(K)=>{y1.set("outlines",K.target.checked),N1()},Y("trees").onchange=h2,Y("name-density").onchange=(K)=>{H2.density=K.target.value,N1()},Y("history-trees").onchange=(K)=>{e1.visible=K.target.checked,Y("history-legend").hidden=!e1.visible,N1()},Y("coordinates").onchange=(K)=>{H2.coordinates=K.target.checked,Y("ground-readout").hidden=!K.target.checked,Y("map-centre").hidden=!K.target.checked,N1()},Y("laser-points").onchange=(K)=>{H2.laser=K.target.checked,N1()};for(let K of T2.querySelectorAll("[data-layer]"))K.onchange=()=>{let j=K.dataset.layer;if(y1.set(j,K.checked),j==="roads")Z2.roads.visible=K.checked&&Number(Y("basemap").value)===0,H.roads.visible=Z2.roads.visible&&!H2.contours;if(j==="contours")H2.contours=K.checked,Y("height-legend").hidden=!K.checked,h2();if(j==="canopyHeights"||j==="compareWater")h2();if(j==="canopyHeights")Y("canopy-legend").hidden=!K.checked;if(j==="compareWater")Y("water-legend").hidden=!K.checked;N1()};Y("contour-step").onchange=(K)=>{H2.interval=Number(K.target.value),y1.set("interval",H2.interval),T2.querySelector("[data-layer=contours]").checked=!0,y1.set("contours",!0),H2.contours=!0,Y("height-legend").hidden=!1,h2(),N1()};let t2=Y("find-place"),V8=[...A.options].filter((K)=>K.value),Y3=new Map(V8.map((K)=>[K.value,K])),Q3=(K)=>!!r8.find((j)=>j.place===K||j.replaces.includes(K)||j.clip?.model===K)||!!L.get(K)?.members?.some((j)=>r8.some((i)=>i.replaces.includes(j))),B3=_6(V8.map((K)=>L.get(K.value)||{id:K.value,name:K.textContent}),{landmark:Q3,featured:(K)=>K2.has(K.id)||!!K.major,locate:(K)=>{let j=b1.get(K.id),i=j?j.origin:E.anchor(K);return j?[i[0],i[2]]:[i.x,i.z]}}),r1=(K,j,i)=>{let O1=!1;for(let L1=0,h1=K.length-1;L1<K.length;h1=L1++){let[d1,o2]=K[L1],[r2,g2]=K[h1];if(o2>i!==g2>i&&j<(r2-d1)*(i-o2)/(g2-o2)+d1)O1=!O1}return O1},d2=()=>{let{x:K,z:j}=x.target;return{campus:r1(Y1,K,j)?"thu":"pku",at:[K,j]}},x8={thu:"清华",pku:"北大"},k8=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),q2=Y("place-matches"),b8=new Map(V8.map((K)=>[K,K.parentElement])),n8=!1;function $3(K){if(!K)return;if(t2.value="",q2.hidden=!0,H3(),f2(K.value),t2.blur(),q2.contains(document.activeElement))Q.focus({preventScroll:!0})}function H3(){let K=t2.value.trim().toLowerCase(),j=d2(),i=K?B3(K,j).map((L1)=>Y3.get(L1.id)):V8,O1=K?[]:D1().map((L1)=>Y3.get(L1)).filter(Boolean);if(!q2.hidden)q2.hidden=!K&&!O1.length;if((K||O1.length)&&document.activeElement===t2){q2.replaceChildren();let L1=new Map;if(!K)L1.set("最近",O1);for(let h1 of K?i.slice(0,8):[]){let d1=L.get(h1.value)?.campus==="thu"?"thu":"pku",o2=b8.get(h1).label,r2=d1===j.campus||o2.includes(x8[d1])?o2:o2+" · "+x8[d1];if(!L1.has(r2))L1.set(r2,[]);L1.get(r2).push(h1)}for(let[h1,d1]of L1){let o2=document.createElement("div");o2.className="match-section",o2.setAttribute("role","presentation"),o2.textContent=h1,q2.append(o2);for(let r2 of d1){let g2=document.createElement("button");g2.type="button",g2.title=r2.textContent,g2.setAttribute("aria-label",r2.textContent+"，"+h1);let v2=document.createElement("i"),R2=document.createElement("span"),K8=document.createElement("b");v2.className="match-glyph",v2.setAttribute("aria-hidden","true"),v2.innerHTML=u0(r2.textContent,b8.get(r2).label),K8.textContent=r2.textContent,R2.append(K8),g2.append(v2,R2),g2.onclick=()=>$3(r2),q2.append(g2)}}if(K&&!i.length){let h1=document.createElement("p");h1.textContent="没有匹配的地点",q2.append(h1)}if(!k8.matches){let h1=t2.closest(".location");q2.style.top=h1.offsetTop+h1.offsetHeight+8+"px",q2.style.left=h1.offsetLeft+"px",q2.style.width=Math.max(h1.offsetWidth,340)+"px"}q2.hidden=!1}if(!k8.matches||n8){if(K||n8){for(let L1 of X2.values())L1.replaceChildren();for(let L1 of k8.matches?V8:i)b8.get(L1).append(L1)}n8=!!K&&!k8.matches,A.options[0].textContent=K&&!i.length?"没有匹配的地点":"浏览校园",A.value=n8?"":e}return i[0]}function L0(){if(k8.matches&&document.activeElement===t2)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",L0),t2.onfocus=()=>{L0(),H3()},t2.oninput=H3,t2.onkeydown=(K)=>{if(K.isComposing)return;if(K.key==="Enter")$3(H3()),K.preventDefault();if(K.key==="ArrowDown"&&!q2.hidden)K.preventDefault(),q2.querySelector("button")?.focus();if(K.key==="Escape")q2.hidden=!0,t2.blur()};let C0=(K)=>{if(!q2.contains(K.relatedTarget)&&K.relatedTarget!==t2)q2.hidden=!0};t2.addEventListener("focusout",C0),q2.addEventListener("focusout",C0),q2.onkeydown=(K)=>{if(K.key==="Escape"){t2.focus(),q2.hidden=!0;return}if(K.key==="ArrowDown"||K.key==="ArrowUp"){K.preventDefault();let j=[...q2.querySelectorAll("button")],i=j.indexOf(K.target);(K.key==="ArrowDown"?j[i+1]:j[i-1]||t2)?.focus()}},k8.addEventListener("change",()=>{q2.hidden=!0,H3()});let a8=null;G.addEventListener("pointerdown",(K)=>{a8=K.isPrimary&&K.button===0&&!K.shiftKey?[K.clientX,K.clientY]:null}),G.addEventListener("pointercancel",()=>a8=null),G.addEventListener("pointermove",(K)=>{if(a8&&Math.hypot(a8[0]-K.clientX,a8[1]-K.clientY)>4)a8=null});function T0(K,j){if(!X1||!o1.visible)return;let i=G.getBoundingClientRect();z.set((K-i.left)/i.width*2-1,1-(j-i.top)/i.height*2),_.setFromCamera(z,I1);let O1=[F1.pick(_),f1.pick(_),Y2.pick(_)].filter(Boolean).sort((L1,h1)=>L1.distance-h1.distance)[0];if(O1)f2(O1.id)}G.addEventListener("pointerup",(K)=>{if(a8)T0(K.clientX,K.clientY);a8=null});let O6=x0(G,{read:()=>({x:x.target.x,z:x.target.z,heading:V(x.getAzimuthalAngle()),pitch:90-V(x.getPolarAngle()),span:k()}),apply:(K)=>I2(new G2.Vector3(K.x,x.target.y,K.z),K.heading,K.pitch,K.span),limits:()=>({min:200/x.maxZoom,max:200/x.minZoom}),fixed:()=>P,start:()=>x.dispatchEvent({type:"start"}),end:()=>x.dispatchEvent({type:"end"}),pick:T0});return window.addEventListener("keydown",(K)=>{if(!D()||K.target.closest?.("select,input,a,button")||K.ctrlKey||K.metaKey)return;switch(K.key){case"ArrowLeft":U2(-10);break;case"ArrowRight":U2(10);break;case"ArrowUp":U2(0,5);break;case"ArrowDown":U2(0,-5);break;case"+":case"=":b2(1.25);break;case"-":b2(0.8);break;case"Home":_2();break;default:return}K.preventDefault()}),G.addEventListener("webglcontextlost",(K)=>{K.preventDefault(),C.lose()}),G.addEventListener("webglcontextrestored",()=>C.restore()),{resume(K){let j=new URLSearchParams(location.search).get("pixel")==="1",i=j&&new URLSearchParams(location.search).get("panel")==="weather"&&(!B1||K);P=j,x.enableRotate=!P,$.classList.toggle("fixed-projection",P),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",P);for(let L1 of $.querySelectorAll("nav a"))if(L1.dataset.resume===(P?"pixel":"orbit"))L1.setAttribute("aria-current","page");else L1.removeAttribute("aria-current");if(P)w1(!1);else w1(Y("rotate-mode").getAttribute("aria-pressed")==="true");if(Y("north").disabled=P,P)document.title="云上校园 · 等距模式";if(U1.resume(),q(),D2(),!B1)I2(new G2.Vector3,40,34,320),B1=!0,K=!0;if(K)S2();if(F(),i&&Y("env-panel").hidden)Y("env-button").click();n1(),W1(),N1()},suspend(){if(O6.cancel(),U1.suspend(),S1.release(),h.release(),clearTimeout(m1),C1=!1,$.classList.remove("manipulating"),Y2?.motion(!1),U1.motion(!1),clearTimeout(M2),clearTimeout(J2),J2=0,cancelAnimationFrame(i1),i1=0,P8(!1),Y("env-button").getAttribute("aria-expanded")==="true")Y("env-button").click()},flush:n1}}export{Z$ as mountOrbit};
