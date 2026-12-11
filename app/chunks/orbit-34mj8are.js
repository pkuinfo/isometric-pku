import{a as s8,b as u0,c as W6,d as N6,e as M6,f as U6,g as G6}from"./app-mnbkwz3q.js";import{la as h3,ma as j8,na as s2,oa as V6}from"./app-hfxnr8w7.js";import{pa as a3,qa as W5,ra as C3,sa as K3,ua as Z3,va as t3}from"./app-3k7vrh9e.js";import{Ja as z3,Ka as G3,La as X8,Ma as c2,Na as Q6,Oa as l3,Pa as B8,Qa as B6,Ra as H6,Ta as k3}from"./app-kmnrtnd8.js";import{rc as J1}from"./app-ch9kdhag.js";function w0($,J,X,N,I){let Y=X.heading*Math.PI/180,H=X.span/I,Q=($-N/2)*H,M=(J-I/2)*H/Math.sin(X.pitch*Math.PI/180);return[Q*Math.cos(Y)+M*Math.sin(Y),M*Math.cos(Y)-Q*Math.sin(Y)]}function g0([$,J]){let X=J.x-$.x,N=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(X,N)),angle:Math.atan2(N,X)}}function I6($,J,X){if(X)return"transform";let[N,I]=J.map((Q,M)=>({x:Q.x-$[M].x,y:Q.y-$[M].y})),Y=Math.hypot(N.x+I.x,N.y+I.y)/2,H=Math.hypot(N.x-I.x,N.y-I.y)/2;if(Y>=5&&Y>H*1.4&&N.x*I.x+N.y*I.y>0)return"orbit";if(H>=5)return"transform";return null}function _6($,J,X,N,I,Y,H,Q){let M={...$},G=J[0],C=X[0];if(X.length===2){if(G=g0(J),C=g0(X),N==="orbit")return M.heading-=(C.x-G.x)*0.3,M.pitch=Math.max(20,Math.min(65,$.pitch-(C.y-G.y)*0.22)),M;M.span=Math.min(Q.max,Math.max(Q.min,$.span*G.distance/C.distance));let V=C.angle-G.angle;if(!I)M.heading+=Math.atan2(Math.sin(V),Math.cos(V))*180/Math.PI}let Z=w0(G.x,G.y,$,Y,H),W=w0(C.x,C.y,M,Y,H);return M.x+=Z[0]-W[0],M.z+=Z[1]-W[1],M}function v0($,{read:J,apply:X,limits:N,fixed:I,start:Y,end:H,pick:Q}){let M=new Map,G=[],C=[],Z=null,W=null,V=0,U=()=>Array.from(M.values());function T(){if(cancelAnimationFrame(V),V=0,!M.size||M.size>2)return;let w=U();if(w.every((F,r)=>F.x===G[r].x&&F.y===G[r].y))return;if(w.length===2){let F=I6(C,w,I());if(F)Z=F,C=w;if(!Z)return}if(w.length===1&&W)return;X(_6(J(),G,w,Z,I(),$.clientWidth,$.clientHeight,N())),G=w}function q(){G=U(),C=G,Z=null}function S(w){let F=$.getBoundingClientRect();return{x:w.clientX-F.left,y:w.clientY-F.top}}function A(w){if(w.pointerType!=="touch")return;w.stopImmediatePropagation(),T();let F=S(w);if(W=M.size===0?F:null,!M.size)Y();M.set(w.pointerId,F),$.setPointerCapture(w.pointerId),q()}function _(w){if(!M.has(w.pointerId))return;w.stopImmediatePropagation();let F=S(w);if(W&&Math.hypot(W.x-F.x,W.y-F.y)>4)W=null;if(M.set(w.pointerId,F),!V)V=requestAnimationFrame(T)}function k(w){if(!M.has(w.pointerId))return;if(w.stopImmediatePropagation(),w.type==="pointerup")_(w);else W=null;if(T(),M.delete(w.pointerId),q(),!M.size){if(H(),W)Q(w.clientX,w.clientY)}W=null}function j(){cancelAnimationFrame(V),V=0,W=null;let w=[...M.keys()];M.clear(),q();for(let F of w)if($.hasPointerCapture(F))$.releasePointerCapture(F);if(w.length)H()}for(let[w,F]of Object.entries({pointerdown:A,pointermove:_,pointerup:k,pointercancel:k,lostpointercapture:k}))$.addEventListener(w,F,!0);return window.addEventListener("blur",j),{cancel:j}}import*as a2 from"three";import*as h2 from"three";var T1={envSun:{value:new h2.Vector3(0,1,0)},envBeam:{value:new h2.Vector3(1,1,1)},envSky:{value:new h2.Vector3(0.7,0.7,0.7)},envGround:{value:new h2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new h2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new h2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new h2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new h2.Vector4},envPhenology:{value:new h2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new h2.Vector3},envGlow:{value:new h2.Vector3},envFocus:{value:new h2.Vector3},envEye:{value:new h2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new h2.Matrix4},envNearInfo:{value:new h2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new h2.Matrix4},envTopInfo:{value:new h2.Vector4(640,200,0,0)},envHeightMask:{value:0}},A6=[0.085,0.16,0.33],O6=[0.05,0.06,0.07];function o3($,J){let X=Math.max($,-3),N=1/(Math.sin(X*Math.PI/180)+0.15*Math.pow(X+3.885,-1.253));return A6.map((I,Y)=>Math.exp(-(I+O6[Y]*(1+4*J))*N))}var x0=($,J,X)=>{return $=Math.min(1,Math.max(0,($-J)/(X-J))),$*$*(3-2*$)},n3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function i3({alt:$,cloud:J,rain:X,snow:N,haze:I,day:Y,twilight:H,daylight:Q}){let M=(p,Z1)=>Math.exp(-(((Y-p)/Z1)**2)),G=M(205,60),C=M(15,50)+M(365,50),Z=0.08+0.1*G-0.03*C+0.6*I+0.15*X,W=o3(60,Z),V=o3(Math.max($,-1),Z).map((p,Z1)=>(p/W[Z1])**0.6),U=o3(Math.max($,6),Z).map((p,Z1)=>(p/W[Z1])**0.6),T=n3(U),q=[1.42,0.88,0.47],S=1-x0($,-1,7),A=U.map((p,Z1)=>p/T*(1-S)+q[Z1]*S),_=x0($,-1,0.6),k=Math.max(n3(V),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),j=0.92+0.06*Q,w=A.map((p)=>j*p*k*_*(1-J*0.94)),F=J*H*(0.3+0.08*Q-0.07*X+0.06*N),r=(0.72-0.14*Q*(1-J))*(1-J)+J,f=[(0.46+0.1*H+0.3*Q)*r+F,(0.55+0.09*H+0.255*Q)*r+F*0.97,(0.69+0.03*H+0.22*Q)*r+F*0.9],a=n3(f),t=Math.min(1,Z*0.9+I*0.6);f=f.map((p,Z1)=>p*(1-t)+a*[1.03,1,0.96][Z1]*t);let y=f.map((p,Z1)=>p*[0.7,0.66,0.56][Z1]+w[Z1]*0.16*[1,0.96,0.88][Z1]);return{beam:w,sky:f,ground:y}}function b0($,J,X){let N=null,I=0,Y=new h2.OrthographicCamera;Y.layers.set(2);let H=new h2.Color(16777215);return{render(Q,M,G,C){if(I!==G)N?.dispose(),N=new h2.WebGLRenderTarget(G,G,{minFilter:h2.NearestFilter,magFilter:h2.NearestFilter,generateMipmaps:!1}),I=G;let Z=new h2.Box3().setFromPoints(M),W=Z.getCenter(new h2.Vector3);Y.position.set(W.x,Z.max.y+10,W.z),Y.up.set(0,0,-1),Y.lookAt(W.x,Z.min.y,W.z),Y.updateMatrixWorld();let V=Math.max(Z.max.x-Z.min.x,Z.max.z-Z.min.z);Object.assign(Y,{left:-V/2,right:V/2,top:V/2,bottom:-V/2,near:1,far:Z.max.y-Z.min.y+20}),Y.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),J.envTopInfo.value.set(V,Y.far-Y.near,0,0);let{background:U,overrideMaterial:T}=Q,q=$.getRenderTarget();Q.background=H,Q.overrideMaterial=X;let S=(A)=>{$.setRenderTarget(A),$.render(Q,Y)};if(C)C(N,S);else S(N);$.setRenderTarget(q),Q.overrideMaterial=T,Q.background=U,J.envTop.value=N.texture},dispose(){N?.dispose(),J.envTop.value=null}}}var K8=`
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
`;var E6=40;function f0($,J,X){let N=new a2.Scene,I=new a2.Camera,Y=new a2.Frustum,H=new a2.Matrix4,Q=J.map(([_,k])=>new a2.Box3(new a2.Vector3(_,-12,k),new a2.Vector3(_+64,20,k+64))),M=matchMedia("(prefers-reduced-motion: reduce)"),G={...T1,frame:{value:null},crop:{value:new a2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new a2.Matrix4},upUV:{value:new a2.Vector2},ceiling:{value:1},texel:{value:new a2.Vector2(1,1)}},C=new a2.Vector4,Z=new a2.ShaderMaterial({uniforms:G,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),W=new a2.Mesh(new a2.PlaneGeometry(2,2),Z);W.frustumCulled=!1,N.add(W);let V,U;function T(){clearTimeout(V),cancelAnimationFrame(U)}function q(){if(document.hidden||!G.frame.value)return;if(G.seconds.value=performance.now()/1000,$.render(N,I),G.waves.value>0&&!M.matches)V=setTimeout(()=>{U=requestAnimationFrame(q)},40)}function S(_){return _.updateMatrixWorld(),Y.setFromProjectionMatrix(H.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse)),Q.some((k)=>Y.intersectsBox(k))}function A(){if(T(),!document.hidden)X()}return M.addEventListener("change",A),document.addEventListener("visibilitychange",A),{reach(_){return _.updateMatrixWorld(),C.set(0,1,0,0).applyMatrix4(_.matrixWorldInverse),2*E6*Math.abs(C.y)},eligible(_){return!M.matches&&!document.hidden&&S(_)},present(_,k,j){T(),G.frame.value=k.texture,G.crop.value.copy(k.crop),G.ceiling.value=k.ceiling??1;let w=k.texture.image;if(w?.width)G.texel.value.set(1/w.width,1/w.height);G.waves.value=j,G.toWorld.value.multiplyMatrices(_.matrixWorld,_.projectionMatrixInverse),C.set(0,1,0,0).applyMatrix4(_.matrixWorldInverse).applyMatrix4(_.projectionMatrix),G.upUV.value.set(C.x*0.5,C.y*0.5),q()},stop:T,release(){T(),G.frame.value=null}}}var R8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",P6={gate:R8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:R8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:R8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:R8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:R8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:R8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:R8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:R8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:R8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:R8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:R8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:R8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:R8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},F6=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function L6($="",J=""){for(let X of[$,J])for(let[N,I]of F6)if(I.test(X))return N;return"pin"}function y0($,J){return P6[L6($,J)]}function h0($,J,X){let[N,I,Y,H]=u0.bounds,Q=360,M=J.getAzimuthalAngle(),G=J.getPolarAngle(),C=Math.sin(M),Z=Math.cos(M),W=Math.max(0.1,Math.cos(G)),V=Math.sin(G)/W,U=($.right-$.left)/($.top-$.bottom),T=U*Math.abs(Z)+Math.abs(C)/W,q=U*Math.abs(C)+Math.abs(Z)/W,S=Math.min((Y-N-720)/T,(H-I-720)/q),A=Math.min(($.top-$.bottom)/$.zoom,S),_=J.target,k=(p,Z1,O)=>Math.max(Z1,Math.min(O,p));_.y=k(_.y,-10,100);let j=A*T/2,w=A*q/2,F=_.y*V*C,r=_.y*V*Z;_.x=k(_.x,Math.max(X[0],N+360+j+F),Math.min(X[2],Y-360-j+F)),_.z=k(_.z,Math.max(X[1],I+360+w+r),Math.min(X[3],H-360-w+r));let f=A*0.65*V+500,a=Math.max(3600,f+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(a).add(_);let t=($.top-$.bottom)/A,y=a+f+400;if(Math.abs($.zoom-t)>0.0000000001||Math.abs($.far-y)>0.001)$.zoom=t,$.far=y,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as D8 from"three";function p0($){let J=new D8.OrthographicCamera,X=new D8.Matrix4,N=new D8.Matrix4,I=new D8.Vector2,Y=new D8.Vector4,H={texture:null,crop:Y,drawn:!1,ceiling:1},Q=new Map,M=null,G="",C=!1,Z=!1,W=[0,0,0,0],V=[],U=new D8.Vector3;function T(S,A){let _=1/0,k=1/0,j=-1/0,w=-1/0;for(let F of V)for(let r=0;r<8;r++){U.set(r&1?F.max.x:F.min.x,r&2?F.max.y:F.min.y,r&4?F.max.z:F.min.z).applyMatrix4(N);let f=(U.x+1)/2*S,a=(U.y+1)/2*A;_=Math.min(_,f),k=Math.min(k,a),j=Math.max(j,f),w=Math.max(w,a)}return _=Math.max(W[0],Math.floor(_)-2),k=Math.max(W[1],Math.floor(k)-2),j=Math.min(W[2],Math.ceil(j)+2),w=Math.min(W[3],Math.ceil(w)+2),j>_&&w>k?[_,k,j-_,w-k]:null}function q(S){X.copy(N).multiply(S.matrixWorld).multiply(S.projectionMatrixInverse);let A=X.elements;Y.set(A[0],A[5],(1+A[12]-A[0])/2,(1+A[13]-A[5])/2)}return{get damageDraw(){return Boolean(H.damageDraw)},invalidate(){C=!1,V.length=0},damage(S){if(!C)return;for(let A of S)V.push(A.clone())},get scissored(){return W[2]-W[0]<(M?.width||0)||W[3]-W[1]<(M?.height||0)},release(){for(let S of Q.values())S.dispose();Q.clear(),M=null,G="",H.texture=null,C=!1},capture(S,A,_=1,k=4,j=0){if(S.updateMatrixWorld(),$.getDrawingBufferSize(I),_<1)I.set(Math.max(1,Math.round(I.x*_)),Math.max(1,Math.round(I.y*_)));k=Math.min(k,$.capabilities.maxSamples);let w=_+"/"+k;if(w!==G)G=w,C=!1,M=Q.get(G)||null;H.drawn=!1;let F=0.87,r=Math.ceil(I.y*(1/F-1)/2),f=j?Math.ceil(I.y*0.75):0,a=(S.top-S.bottom)/S.zoom/I.y,t=j?Math.min(r+f,Math.max(r,Math.ceil(j/a))):0,y=I.x+2*Math.ceil(I.x*(1/F-1)/2),p=I.y+2*r+f;if(!M){M=new D8.WebGLRenderTarget(y,p,{minFilter:D8.LinearFilter,magFilter:D8.LinearFilter,generateMipmaps:!1,samples:k}),Q.set(G,M);for(let[e,G1]of Q)if(Q.size>2&&G1!==M)G1.dispose(),Q.delete(e)}else if(M.width!==y||M.height!==p)M.setSize(y,p),C=!1;if(C)q(S);if(C)Y.z=Math.round(Y.z*y)/y,Y.w=Math.round(Y.w*p)/p;let Z1=Y.z*y,O=Y.w*p,K1=Z1+Y.x*y,B1=Math.min(p,O+Y.y*p+t),h=16,o=!C||J.quaternion.angleTo(S.quaternion)>0.000001||Math.abs(Y.x*y/I.x-1)>0.00001||Math.abs(Y.y*p/I.y-1)>0.00001;if(o||Z1<W[0]+(j&&W[0]>0?h:0)-0.001||O<W[1]-0.001||K1>W[2]-(j&&W[2]<y?h:0)+0.001||B1>W[3]+0.001||O+Y.y*p>W[3]+0.001){J.copy(S),J.left*=y/I.x,J.right*=y/I.x;let e=S.top+S.bottom+f*(S.top-S.bottom)/I.y/S.zoom,G1=(S.top-S.bottom)*(I.y+2*r+f)/I.y/2;J.top=e/2+G1,J.bottom=e/2-G1,J.updateProjectionMatrix(),J.updateMatrixWorld(),N.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let j1=(y-I.x)/2,b1=Z&&o,h1=j?Math.min(p,2*r+I.y+t):p;if(b1)W.splice(0,4,Math.max(0,j1-(j?h:0)),r,Math.min(y,j1+I.x+(j?h:0)),j?h1:r+I.y);else W.splice(0,4,0,0,y,h1);let N2=$.getRenderTarget();M.scissor.set(W[0],W[1],W[2]-W[0],W[3]-W[1]),M.scissorTest=b1,$.setRenderTarget(M);try{A(J)}finally{M.scissorTest=!1,M.scissor.set(0,0,y,p),$.setRenderTarget(N2)}C=!0,H.drawn=!0,V.length=0,q(S),Z=!0}else if(V.length){let e=T(y,p);if(V.length=0,e){let G1=$.getRenderTarget();M.scissor.set(...e),M.scissorTest=!0,$.setRenderTarget(M),H.damageDraw=!0;try{A(J)}finally{H.damageDraw=!1,M.scissorTest=!1,M.scissor.set(0,0,y,p),$.setRenderTarget(G1)}H.drawn=!0}Z=!1}else Z=!1;return H.texture=M.texture,H.ceiling=W[3]/p,H}}}import*as w2 from"three";import*as c0 from"three";var m0={"art/3d/campus-first.bin.gz":{revision:"32ea516582ae9d10",scale:0.06,sha:"67d4cd6b8fb4b3c8",source:"art/3d/catalog.json",triangles:29011},"art/3d/geography-first.webp":{revision:"196b61d0c6010a53",sha:"5616a4f74312468a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"85965cd9deb3eecf",sha:"381e8d171cccb149",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"333e2278e7405dc2",sha:"0cb1b29662bbbfe5",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"efbaf5ba8fd248d2",sha:"f39c41cf124ed50b",source:"art/tsinghua/terrain.dat"}};function N8($,J){let X=globalThis.campusEarly,N=X?.get($);if(N)return X.delete($),N;return fetch($,J)}function s3($){let J=m0[$]?.revision;return J?$+"?v="+J:$}function N3($){let J=s3($);return globalThis.campusEarly?.has(J)?J:null}function R3(){let $;return{promise:new Promise((X)=>{$=X}),open:$}}var d0=R3(),l0=R3(),o0=R3(),S3=d0.promise,S8=l0.promise,q6=o0.promise;function n0(){l0.open()}var J3=S8.then(()=>c8()),i0=R3(),M3=i0.promise.then(()=>c8());function s0(){i0.open()}function r0(){d0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function a0(){o0.open()}var c8=()=>q6.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function T6($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let X=URL.createObjectURL($);try{let N=new Image;return N.src=X,await N.decode(),N}finally{URL.revokeObjectURL(X)}}async function Q8($,{priority:J,cache:X,flipY:N=!1}={}){let I={...J&&{priority:J},...X&&{cache:X}},Y=await(J||X?fetch($,I):N8($));if(!Y.ok)throw Error($+" "+Y.status);let H=await T6(await Y.blob(),N),Q=new c0.Texture(H);return Q.flipY=N&&!(globalThis.ImageBitmap&&H instanceof ImageBitmap),Q.needsUpdate=!0,Q}import*as E8 from"three";function F3($,J,X,N){let I=X.reduce((U,T)=>U+T.position.length/3,0),Y=Object.fromEntries(Object.entries(N).map(([U,T])=>[U,new Float32Array(I*T)])),H=Object.fromEntries(Object.entries(Y).map(([U,T])=>[U,new E8.BufferAttribute(T,N[U])])),Q=()=>{let U=new E8.BufferGeometry;for(let[T,q]of Object.entries(H))U.setAttribute(T,q);return U},M=[],G=Y.position,C=new E8.Vector3,Z=0;for(let U of X){let T=U.position.length/3;for(let[_,k]of Object.entries(Y))k.set(U[_],Z*N[_]);let q=Q();q.setDrawRange(Z,T);let S=q.boundingBox=new E8.Box3;for(let _=Z;_<Z+T;_++)S.expandByPoint(C.fromArray(G,_*3));q.boundingSphere=S.getBoundingSphere(new E8.Sphere);let A=new E8.Mesh(q,J);$.add(A),M.push(A),Z+=T}let W=Q();W.boundingBox=M.reduce((U,T)=>U.union(T.geometry.boundingBox),new E8.Box3),W.boundingSphere=W.boundingBox.getBoundingSphere(new E8.Sphere);let V=new E8.Mesh(W,J);return V.visible=!1,$.add(V),{setWide(U){if(V.visible===U)return;V.visible=U;for(let T of M)T.visible=!U}}}var r3=null;function t0($){r3=$}function d8($,J){if(!r3){J();return}let X=!1,N=()=>{if(!X)X=!0,J()};r3($).then(N,N)}var l8=-1,j3=-0.5,e0=2.5;var $5="art/tsinghua/";async function L3($){return s2($5+$+".json",{options:{cache:"no-cache"},fetcher:N8})}async function J5(){await S8;let[$,J,X]=await Promise.all([s2($5+"street-mesh.bin.gz",{read:"blob"}),L3("field-lines"),L3("oneway")]),N=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(N.length%7)throw Error("Incomplete regional pavement mesh");return{packed:N,lines:J,directions:X}}function Z5($,J,X,N){let I=new w2.Group,Y=new Map,H=null,Q=!1,M=()=>new w2.BufferGeometry().setAttribute("position",new w2.Float32BufferAttribute([],3)),G=2,C={value:0},Z=new w2.Vector2,W=new w2.MeshBasicMaterial({color:14737102,side:w2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,transparent:!0,depthWrite:!1,blending:w2.CustomBlending,blendEquation:w2.AddEquation,blendSrc:w2.SrcAlphaFactor,blendDst:w2.OneMinusSrcAlphaFactor,blendSrcAlpha:w2.ZeroFactor,blendDstAlpha:w2.OneFactor});W.onBeforeCompile=(q)=>{q.uniforms.linePixel=C,q.vertexShader=q.vertexShader.replace("void main() {",`attribute vec3 across;uniform float linePixel;varying float vCover;
void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float hw=length(across),need=.5*${G.toFixed(2)}*linePixel;vCover=1.;
        if(hw>0. && hw<need){transformed+=across*(need/hw-1.);vCover=hw/need;}`),q.fragmentShader=q.fragmentShader.replace("void main() {",`varying float vCover;
void main() {`).replace("vec4 diffuseColor = vec4( diffuse, opacity );","vec4 diffuseColor = vec4( diffuse, opacity*vCover );")};let V=new w2.Mesh(M(),W);V.onBeforeRender=(q,S,A)=>{if(!A.isOrthographicCamera){C.value=0;return}let _=q.getRenderTarget(),k=_?_.height:q.getDrawingBufferSize(Z).y;C.value=(A.top-A.bottom)/A.zoom/Math.max(1,k)};let U=new w2.Mesh(M(),new w2.MeshBasicMaterial({color:16772013,side:w2.DoubleSide}));U.visible=!1,I.add(U),$.add(I,V),Promise.all([X,c8()]).then(([q])=>T(q)).catch((q)=>console.error("Regional streets",q));function T({packed:q,lines:S,directions:A}){let _=new w2.ShaderMaterial({uniforms:J.thematic,side:w2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${K8}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let F=0;F<q.length;F+=7){let r=q[F+6],f=Math.floor(q[F]/24000)+","+Math.floor(q[F+1]/24000);if(!Y.has(f))Y.set(f,{pos:[],kind:[]});let a=Y.get(f);for(let t=0;t<3;t++){let y=q[F+t*2]/100,p=q[F+t*2+1]/100,Z1=r===1?0.19:r===2?0.11:r===3?0.13:0.23+(r-4)*0.035;a.pos.push(y,J.height(y,p)+Z1,p),a.kind.push(r)}}if(Y.size)H=F3(I,_,[...Y.values()].map((F)=>({position:F.pos,roadType:F.kind})),{position:3,roadType:1}),H.setWide(Q),I.traverse((F)=>{if(F.isMesh)F.renderOrder=j3});let k=[],j=[];for(let F of S)for(let r=1;r<F.length;r++){let O=function(K1,B1){let h=f[0]+(a[0]-f[0])*K1+y*B1,o=f[1]+(a[1]-f[1])*K1+p*B1;return[h,J.height(h,o)+0.06,o]},f=F[r-1],a=F[r],t=Math.hypot(a[0]-f[0],a[1]-f[1]);if(t<0.01)continue;let y=(a[1]-f[1])*0.09/t,p=(f[0]-a[0])*0.09/t,Z1=Math.ceil(t/3);for(let K1=0;K1<Z1;K1++){let B1=K1/Z1,h=(K1+1)/Z1;for(let o of[O(B1,-1),O(h,-1),O(h,1),O(B1,-1),O(h,1),O(B1,1)])k.push(...o);for(let o of[-1,-1,1,-1,1,1])j.push(y*o,0,p*o)}}V.geometry.dispose(),V.geometry=new w2.BufferGeometry,V.geometry.setAttribute("position",new w2.Float32BufferAttribute(k,3)),V.geometry.setAttribute("across",new w2.Float32BufferAttribute(j,3));let w=[];for(let[F,r,f,a]of A)for(let[t,y]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let p=F+t*f-y*a,Z1=r+t*a+y*f;w.push(p,J.height(p,Z1)+0.53,Z1)}U.geometry.dispose(),U.geometry=new w2.BufferGeometry,U.geometry.setAttribute("position",new w2.Float32BufferAttribute(w,3)),N()}return{roads:I,sports:V,guide:U,setWide(q){Q=q,H?.setWide(q)}}}import*as I8 from"three";var K5=1.5;function R6($){let J=new DataView($),X=J.getInt32(0,!0),N=[],I=4;for(let Y=0;Y<X;Y++){let H=J.getUint16(I,!0),Q=J.getUint8(I+2),M=J.getUint8(I+3),G=J.getUint8(I+4),C=J.getUint8(I+5)/8;I+=6;let Z=J.getInt32(I,!0),W=J.getInt32(I+4,!0);I+=8;let V=[[Z/4,W/4]];for(let T=1;T<H;T++)Z+=J.getInt16(I,!0),W+=J.getInt16(I+2,!0),I+=4,V.push([Z/4,W/4]);let U=new Uint8Array($,I,H-1).slice();I+=H-1,N.push({points:V,cls:Q,lanes:M,oneway:G&1,layer:G>>1&7,over:G>>4&1,half:C,marks:U})}return N}async function X5(){await S8;let $=await s2("art/environment/city-streets.bin.gz",{read:"blob"});return R6(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function Y5($,J,X,N,I,Y){let H={...N.thematic,viewport:{value:new I8.Vector2(1,1)},depthScale:{value:0.0001}},Q=new I8.ShaderMaterial({uniforms:H,side:I8.DoubleSide,vertexShader:`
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
      // Higher road classes, then bridges (OSM layer) over the roads they cross: an overpass is drawn
      // at grade but whole, its carriageway and paint running on over the road beneath.
      float cls=mod(meta.z,4.),layer=floor(mod(meta.z,32.)/4.);
      v.z+=.35+.04*(2.-cls)+.15*layer;
      gl_Position=projectionMatrix*v;
    }`,fragmentShader:`
    ${K8}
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
    }`}),M=new I8.Mesh(new I8.BufferGeometry,Q);M.frustumCulled=!1,M.visible=!1;let G=new I8.Vector2;M.onBeforeRender=(Z,W,V)=>{Z.getDrawingBufferSize(G);let U=Z.getRenderTarget();if(U)G.set(U.width,U.height);H.viewport.value.copy(G),H.depthScale.value=0.2/Math.max(1,V.far-V.near)},$.add(M),Promise.all([I,c8()]).then(([Z])=>C(Z)).catch((Z)=>console.error("City streets",Z));function C(Z){let[W,V,U,T]=X,q=[],S=[],A=[],_=[],k=[];for(let w of Z){let F=[],r=[];for(let h=1;h<w.points.length;h++){let[o,e]=w.points[h-1],[G1,j1]=w.points[h],b1=Math.hypot(G1-o,j1-e),h1=Math.max(o,G1)>W-50&&Math.min(o,G1)<U+50&&Math.max(e,j1)>V-50&&Math.min(e,j1)<T+50,N2=Math.max(1,Math.ceil(b1/(h1?12:400)));for(let H2=h===1?0:1;H2<=N2;H2++)if(F.push([o+(G1-o)*H2/N2,e+(j1-e)*H2/N2]),H2>0)r.push(w.marks[h-1])}if(F.length<2)continue;let f=[0];for(let h=1;h<F.length;h++)f.push(f[h-1]+Math.hypot(F[h][0]-F[h-1][0],F[h][1]-F[h-1][1]));let a=F.map(([h,o])=>J(h,o)),t=new Float32Array(F.length);for(let h=1;h<F.length;h++){let[o,e]=F[h-1],[G1,j1]=F[h],b1=f[h]-f[h-1],h1=Math.ceil(b1/3),N2=0;if(b1<60)for(let H2=1;H2<h1;H2++){let E2=H2/h1;N2=Math.max(N2,J(o+(G1-o)*E2,e+(j1-e)*E2)-(a[h-1]+(a[h]-a[h-1])*E2))}t[h-1]=Math.max(t[h-1],N2),t[h]=Math.max(t[h],N2)}let y=w.half,p=(h,o)=>{let e=o[0]-h[0],G1=o[1]-h[1],j1=Math.hypot(e,G1)||1;return[e/j1,G1/j1]},Z1=p(F[0],F[1]),O=p(F.at(-2),F.at(-1)),K1=[],B1=F.length-1;K1.push([F[0][0]-Z1[0]*y,F[0][1]-Z1[1]*y,a[0]+t[0],-Z1[1],Z1[0],-y]);for(let h=0;h<=B1;h++){let o=p(F[Math.max(0,h-1)],F[h===0?1:h]),e=p(F[h===B1?h-1:h],F[Math.min(B1,h+1)]),G1=-(o[1]+e[1]),j1=o[0]+e[0],b1=Math.hypot(G1,j1);if(b1<0.001)G1=-o[1],j1=o[0];else G1/=b1,j1/=b1;let h1=Math.max(0.5,G1*-o[1]+j1*o[0]);K1.push([F[h][0],F[h][1],a[h]+t[h],G1/h1,j1/h1,f[h]])}K1.push([F[B1][0]+O[0]*y,F[B1][1]+O[1]*y,a[B1]+t[B1],-O[1],O[0],f[B1]+y]);for(let h=1;h<K1.length;h++){let o=h===1||h===K1.length-1?0:r[h-2],e=q.length/3;for(let[G1,j1,b1,h1,N2,H2]of[K1[h-1],K1[h]])for(let E2 of[-1,1])q.push(G1,b1,j1),S.push(h1,N2),A.push(w.half,E2,H2,o),_.push(w.lanes,w.oneway,w.cls+4*w.layer+32*w.over);k.push(e,e+1,e+2,e+1,e+3,e+2)}}let j=M.geometry;j.setAttribute("position",new I8.Float32BufferAttribute(q,3)),j.setAttribute("miter",new I8.Float32BufferAttribute(S,2)),j.setAttribute("road",new I8.Float32BufferAttribute(A,4)),j.setAttribute("meta",new I8.Float32BufferAttribute(_,3)),j.setIndex(k),M.visible=!0,Y()}return{mesh:M}}import*as c1 from"three";function S6($,J,X,N,I){let Y=document.createElement("canvas");Y.width=Y.height=$*2;let H=Y.getContext("2d");if(!H)return"none";H.scale(2,2),H.lineCap="round";let Q=X==="rain"||X==="mixed"||X==="hail",M=Q?J?14800:10500:J?22500:16500,G=Math.round($*$*N/M),C=Math.ceil(Math.sqrt(G)),Z=Math.ceil(G/C);for(let W=0;W<G;W++){let V=(W%C+0.09+Math.random()*0.82)*$/C,U=(Math.floor(W/C)+0.12+Math.random()*0.7)*$/Z,T=0.65+Math.random()*0.35;if(H.globalAlpha=T,H.beginPath(),X==="rain"||Q&&W%3!==0){let q=(J?10:6)*T;H.moveTo(V,U),H.lineTo(V+q*0.16,U+q),H.lineWidth=J?1.1:0.9,H.strokeStyle=J?"#eaf3f986":I?"#bdd6e85c":"#cbdce672",H.stroke()}else H.arc(V,U,(X==="grains"||X==="hail"?1.1:J?1.9:1.25)*T,0,2*Math.PI),H.fillStyle=J?"#fffef0ec":"#dfecf5bb",H.fill()}return"url("+Y.toDataURL()+")"}function Q5($,J){let X=$.querySelector(".sky-wash"),N=matchMedia("(prefers-reduced-motion: reduce)"),I=new Map,Y="clear",H=!1,Q=!1,M=!0;function G(){let{particles:C,rain:Z,snow:W}=Z3[Y],V=M&&!H&&!document.hidden&&!N.matches&&C&&$.isConnected;if(V){let U=Y+(Q?"-night":"");if(J.dataset.tile!==U){if(!I.has(U))I.set(U,[331,463].map((S,A)=>S6(S,A===1,C,(C==="rain"?0.75:0.45)+3.6*Math.max(Z*Z,W*W),Q)));let[T,q]=I.get(U);J.style.setProperty("--far-particles",T),J.style.setProperty("--near-particles",q),J.dataset.tile=U,J.dataset.weather=["rain","hail"].includes(C)?"rain":"snow",J.dataset.heavy=String(W>0.8)}}J.hidden=!V}return document.addEventListener("visibilitychange",G),N.addEventListener("change",G),{update(C,Z,W,V){Y=C,Q=Z<0.35,M=V,X.hidden=!V;let U=Z3[C],T=U.cloud>0.3||U.haze>0.7||U.snow>0.15||U.rain>0.25,q=(k,j,w)=>{return k=Math.min(1,Math.max(0,(k-j)/(w-j))),k*k*(3-2*k)},S=1-q(W,4,16),A=1-q(W,-4,0.5),_=1-q(W,-9,-4);X.dataset.tone=T&&!Q?U.snow>0.15?"snow":U.haze>0.7?"fog":U.rain>0.25?"rain":"cloud":"sky";for(let[k,j]of[["--golden",S],["--blue",A],["--night",T?1:_]])X.style.setProperty(k,j.toFixed(3));G()},suspend(){H=!0,G()},resume(){H=!1,G()}}}var m2=c1.MathUtils.smoothstep,j6={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},z6=new c1.Vector3;function B5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function H5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var X3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function k6($){let J=i3($),{alt:X}=$,N=1+0.6*(1-m2(X,2,12))*(1-m2(-X,1.5,7));if(N>1){for(let W of["sky","ground"])J[W]=J[W].map((V)=>V*N);J.beam=J.beam.map((W)=>W*(1+(N-1)*0.5))}let I=m2(X,3,14);if(I<=0)return V5(J,$);let Y=i3({...$,alt:Math.max(X,55),daylight:1}),H=X3(J.beam),Q=X3(Y.beam);if(H>0.0001&&Q>0.0001)J.beam=J.beam.map((W,V)=>W+(Y.beam[V]*H/Q-W)*0.85*I);let M=(W)=>X3(W.beam)*Math.max(0,Math.sin(X*Math.PI/180))+X3(W.sky),G=Math.max(0,Math.sin(55*Math.PI/180)),C=X3(Y.beam)*G+X3(Y.sky),Z=1+(Math.min(1.25,Math.max(1,Math.sqrt(C/Math.max(0.05,M(J)))))-1)*I;for(let W of["beam","sky","ground"])J[W]=J[W].map((V)=>V*Z);return V5(J,$)}var U3=($,J,X)=>$.map((N,I)=>N+(J[I]-N)*X);function V5($,{alt:J,cloud:X,rain:N,snow:I,haze:Y}){let H=Math.max(0,1-X*1.6)*Math.max(0,1-N*2)*Math.max(0,1-I*2)*(1-0.5*Y),Q=m2(J,-8,-3.5)*(1-m2(J,9,22))*H;if(Q<=0)return $;let M=Math.min(1,Math.max(0,(J-0.5)/14)),G=[1,0.56+0.35*M,0.27+0.5*M**1.3],C=X3(G),Z=(1+0.32*m2(J,0,8))*m2(J,-1,3)*(1-X*0.94),W=G.map((T)=>T/C*Z),V=U3(U3([0.32,0.42,0.64],[0.44,0.46,0.55],m2(J,-2.5,0.5)),[0.36,0.41,0.52],m2(J,1,6)),U=V.map((T,q)=>T*[0.66,0.63,0.55][q]+W[q]*0.2*[1,0.93,0.8][q]);return{beam:U3($.beam,W,Q),sky:U3($.sky,V,Q),ground:U3($.ground,U,Q)}}function w6({alt:$,cloud:J,rain:X,snow:N,haze:I}){let Y=Math.max(0,1-J*1.6)*Math.max(0,1-X*2)*Math.max(0,1-N*2),H=m2($,-3.5,0.5)*(1-m2($,7,18))*Y*(1+0.6*I);return U3([1,0.55,0.3],[1,0.78,0.52],m2($,-2,10)).map((Q)=>Q*H*(0.1+0.06*(1-m2($,2,9))))}function N5($,J,X,N,I,Y,H,Q,M){let G=Q5(Q("view"),Q("precipitation")),C=C3(),Z=C.date,W=C.minutes,V="clear",U=!0,T=!0,q=!0,S=null,A,_=null,k=0,j=!0,w=0,F=null,r=!1,f="campus-weather-beijing-v2";try{let Y1=JSON.parse(localStorage.getItem(f));if(Y1)F=t3(Y1)}catch{}let a=39.992,t=116.304,y="",p,Z1,O="",K1=-1,B1=new c1.Color,h=new c1.Color(2898514),o=new c1.Color(15197654),e=new c1.Color(11197178),G1=new c1.Color(14411241),j1=new c1.Color(13547952),b1=new c1.Color(14861988),h1=new c1.Color(4874902),N2=new c1.Color,H2=()=>Math.min(c2().shadowSize,J.capabilities.maxTextureSize),E2=H2(),p1=new c1.WebGLRenderTarget(E2,E2,{minFilter:c1.NearestFilter,magFilter:c1.NearestFilter,generateMipmaps:!1}),I1=new c1.OrthographicCamera;I1.layers.set(2);let g=new c1.MeshDepthMaterial({depthPacking:c1.RGBADepthPacking,side:c1.DoubleSide}),q1=b0(J,T1,g);B8(()=>{q=!0,Y()});let S1=new c1.Color(16777215),z1=new c1.Vector3(760,0,-900),Z2=new c1.DataTexture(new Uint8Array([255,255,255,255]),1,1);Z2.needsUpdate=!0;let X2=Q("view").querySelector(".sky-wash"),Q1,m1=[],o1=[],n1=0,M2=1,s=!1,X1="",F1,y1=new c1.Vector3;for(let Y1 of[N.bounds[0],N.bounds[2]])for(let _1 of[N.bounds[1],N.bounds[3]])for(let O2 of[-20,150])m1.push(new c1.Vector3(Y1,O2,_1));T1.envShadow.value=p1.texture,T1.envMapSize.value=E2,T1.envShadowNear.value=Z2;let K2=new c1.OrthographicCamera;K2.layers.set(2);let Q2=()=>c2().shadowSize>=2048?Math.min(c2().shadowSize,J.capabilities.maxTextureSize):0,J2=null,B="",D=0,b=!1,V1=[],H1=200,n=new c1.Matrix4,D1=0,l=0,i1=250,k1=[],A1=!1,U1=!1,V2=!1,E=0,z="",u=new c1.Scene,L=new c1.OrthographicCamera(-1,1,1,-1,0,1),v=new c1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});u.add(new c1.Mesh(new c1.PlaneGeometry(2,2),v)),u.children[0].frustumCulled=!1;function W1(Y1,_1){if(!A1){for(let A2=k1.length-1;A2>=0;A2--)if(k1[A2].into===Y1)k1[A2].staging.dispose(),k1.splice(A2,1);_1(Y1);return}let O2=k1.find((A2)=>A2.into===Y1);if(!O2)O2={into:Y1,staging:new c1.WebGLRenderTarget(Y1.width,Y1.height,{minFilter:c1.NearestFilter,magFilter:c1.NearestFilter,generateMipmaps:!1})},k1.push(O2);O2.elapsed=0,O2.last=void 0,_1(O2.staging)}function L1(){if(!k1.length)return;let Y1=performance.now(),_1=J.getRenderTarget(),O2=J.autoClear;J.autoClear=!1;for(let A2=k1.length-1;A2>=0;A2--){let _2=k1[A2];_2.elapsed=(_2.elapsed||0)+(_2.last===void 0?0:Math.min(50,Math.max(0,Y1-_2.last))),_2.last=Y1;let j2=Math.min(1,_2.elapsed/i1);if(v.uniforms.source.value=_2.staging.texture,v.uniforms.level.value=j2,J.setRenderTarget(_2.into),J.render(u,L),j2>=1)_2.staging.dispose(),k1.splice(A2,1)}if(J.setRenderTarget(_1),J.autoClear=O2,k1.length&&!E)E=requestAnimationFrame(()=>{E=0,Y()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:k1.length,near:B,region:X1,texel:T1.envShadowTexel.value,fade:T1.envNearInfo.value.w});let $1=new c1.Vector3,c=new c1.Vector3,R1=new c1.Vector3,M1=new c1.Vector3;B8(()=>{let Y1=Q2();if(J2&&J2.width!==Y1)J2.dispose(),J2=null,B="",T1.envNearInfo.value.z=0,T1.envShadowNear.value=Z2,Y();let _1=H2();if(_1===p1.width)return;p1.setSize(_1,_1),T1.envMapSize.value=_1,q=!0,Y()});let w1=null;function C1(){w1??=S8.then(()=>Q8("art/environment/lamps.webp")).then((Y1)=>{Y1.format=c1.RedFormat,T1.envLampMap.value=Y1,Y()},(Y1)=>{w1=null,console.warn("Lamp map",Y1)})}let[d1,N1,s1,P2]=N.bounds;T1.envLampBounds.value.set(d1,N1,s1-d1,P2-N1);let g1=new c1.BufferGeometry;g1.setAttribute("position",new c1.Float32BufferAttribute(N.lamps.flatMap(([Y1,_1])=>[Y1,I(Y1,_1)+5.2,_1]),3));let I2=new c1.Points(g1,new c1.ShaderMaterial({uniforms:T1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.5+projectionMatrix[1][1]*220.,2.5,9.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.72,.44),vec3(1.,.94,.79),core),envDark*(1.-.72*smoothstep(350.,1800.,envSpan))*(.70*core+.26*glow));}"}));$.add(I2);function F2(){Z1=a3(Z,W,a,t);let Y1=Z+" "+a.toFixed(3)+" "+t.toFixed(3);if(Y1!==y)y=Y1,p=W5(Z,a,t),Q("env-transit").textContent="太阳正午 "+K3(p[2])+"　高度 "+a3(Z,p[2],a,t).apparent.toFixed(1)+"°";let _1=Z1.apparent,O2=m2(_1,-8,5),A2=1-m2(_1,1,29),_2=Z3[V],j2=_??_2.cloud,v2=_2.rain,o2=_2.snow,e2=_2.haze;if(S){let B2=m2(performance.now()-S.start,0,6000);if(j2=c1.MathUtils.lerp(S.from.x,j2,B2),v2=c1.MathUtils.lerp(S.from.y,v2,B2),o2=c1.MathUtils.lerp(S.from.z,o2,B2),e2=c1.MathUtils.lerp(S.from.w,e2,B2),clearTimeout(A),B2<1&&M()&&!document.hidden)A=setTimeout(F2,450);else S=null}if(j&&Number.isFinite(F?.bearing)&&Number.isFinite(F.wind)){let B2=F.bearing*Math.PI/180;T1.envWind.value.set(-Math.sin(B2),Math.cos(B2),F.wind)}else T1.envWind.value.set(0.86,0.51,2.5);let A8=m2(_1,4,35),P=(Date.parse(Z+"T12:00Z")-Date.parse(Z.slice(0,4)+"-01-01T12:00Z"))/86400000+1,x=P>=355||P<=46;T1.envIce.value=Number(x||!j&&V==="heavySnow");let d=k6({alt:_1,cloud:j2,rain:v2,snow:o2,haze:e2,day:P,twilight:O2,daylight:A8});T1.envSun.value.fromArray(Z1.direction),T1.envBeam.value.fromArray(d.beam),T1.envSky.value.fromArray(d.sky),T1.envGround.value.fromArray(d.ground),T1.envGlow.value.fromArray(w6({alt:_1,cloud:j2,rain:v2,snow:o2,haze:e2}));let i=m2(_1,-6,-1.5)*(1-m2(_1,2,9))*(1-j2*0.82)*(1-e2*0.6);if(T1.envSky.value.x+=0.045*i,T1.envSky.value.y+=0.012*i,T1.envDark.value=1-m2(_1,-6,-0.5),T1.envDark.value>0.01)C1();let x1=1-m2(_1,-9,-2);if(x1>0)for(let[B2,P8]of[["envSky",[0.6,0.62,0.66]],["envGround",[0.58,0.58,0.6]]])T1[B2].value.set(...T1[B2].value.toArray().map((F8,p2)=>F8*(1-(1-P8[p2])*x1)));G.update(V,O2,_1,T),Q("view").parentElement.classList.toggle("night-ui",T&&_1<-1.5),T1.envWeather.value.set(j2,v2,o2,e2);let v1=(Date.parse(Z+"T12:00Z")-Date.parse(Z.slice(0,4)+"-01-01T12:00Z"))/86400000+1,l1=m2(v1,68,114)*(1-m2(v1,285,325)),q2=m2(v1,64,90)*(1-m2(v1,99,135)),$2=m2(v1,245,295)*(1-m2(v1,306,331));T1.envPhenology.value.set(l1,q2,$2,1-l1),X.season(l1,v1),B1.copy(h).lerp(e,O2).lerp(j1,i*0.53).lerp(G1,j2*0.8*O2);let U2=Math.max(0,1-j2*1.6)*Math.max(0,1-v2*2)*Math.max(0,1-o2*2)*(1-0.5*e2);if(U2>0)N2.copy(h).lerp(h1,m2(_1,-9,-4)).lerp(b1,m2(_1,-4,0.5)).lerp(e,m2(_1,8,22)).lerp(G1,j2*0.8*O2),B1.lerp(N2,U2);$.background=T?B1:o,T1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),I2.visible=T&&T1.envDark.value>0.04,Q("env-date-value").textContent=Z,Q("env-time-value").textContent=K3(W),Q("env-date").value=Z,Q("env-time").value=K3(W),Q("env-slider").value=W,Q("env-weather").value=j?"auto":V;for(let B2 of document.querySelectorAll("#env-weather-chips button"))B2.setAttribute("aria-pressed",String(B2.dataset.value===(j?"auto":V)));Q("env-slider").style.setProperty("--progress",W/1439*100+"%"),Q("env-live").setAttribute("aria-pressed",String(U)),Q("env-sun").textContent="太阳高度 "+Z1.apparent.toFixed(1)+"°　方位 "+Z1.azimuth.toFixed(1)+"°",Q("env-events").textContent="日出 "+K3(p[0])+"　日落 "+K3(p[1]),Q("env-shadow-length").textContent=_1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(_1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let b2=T?Math.min(1,0.6+0.4*O2):1;if(K1!==b2)K1=b2,$.traverse((B2)=>{if(B2.material?.isMeshBasicMaterial)B2.material.userData.dayColor??=B2.material.color.clone(),B2.material.color.copy(B2.material.userData.dayColor).multiplyScalar(b2**2)});let T2=[Z,W,Math.round(t*10),Math.round(a*10),l1,T].join("/");q=q||T2!==O,O=T2,Y()}function D2(Y1=!1){let _1=T&&Z1.apparent>0;if(Y1){if(q||b||U1||k1.length||_1&&X.version!==D)Y();return}T1.envShadowOn.value=_1?1:0;let O2=T&&c2().ambientOcclusion&&o1.length>0&&n1<=1280;T1.envAO.value=O2&&s?M2:0,A1=!1;let A2=!V2||performance.now()-D1>H1&&!q;if(_1&&X.version!==D)if(D=X.version,A1=A2,T1.envNearInfo.value.z>0)B="";else b=!0;if(U1&&!q)U1=!1,A1=A2,q=b=!0;else if(q)U1=!1;if((q||b)&&(_1||O2)){let _2=q;if(q=!1,b=!1,O2&&_2){let j2=A1&&s;q1.render($,o1,1024,j2?W1:void 0),s=!0,T1.envAO.value=M2}if(_1)e1(),B=""}if(_1)r1();else T1.envNearInfo.value.z=0;A1=!1,L1()}function k2(Y1,_1){let{background:O2,overrideMaterial:A2}=$,_2=J.getRenderTarget();$.background=S1,$.overrideMaterial=g;let j2=X.group;if(j2)j2.visible=!1;if(J.setRenderTarget(Y1),J.render($,_1),j2)j2.visible=!0;$.overrideMaterial=A2;let v2=T1.envShadow.value,o2=T1.envShadowNear.value;T1.envShadow.value=Z2,T1.envShadowNear.value=Z2,X.renderShadow?.(J,$,_1),T1.envShadow.value=v2,T1.envShadowNear.value=o2,J.setRenderTarget(_2),$.background=O2}function r1(){let Y1=Q2(),_1=1/0,O2=-1/0,A2=1/0,_2=-1/0;for(let x of V1)$1.copy(x).applyMatrix4(I1.matrixWorldInverse),_1=Math.min(_1,$1.x),O2=Math.max(O2,$1.x),A2=Math.min(A2,$1.y),_2=Math.max(_2,$1.y);let j2=V1.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(O2-_1,_2-A2)))):1/0,v2=Y1>0?j2/Y1/T1.envShadowTexel.value:1;if(v2>=0.75){T1.envNearInfo.value.z=0;return}T1.envNearInfo.value.w=m2(Math.log(0.75/v2),0,Math.log(1.875));let o2=j2/8,e2=Math.round((_1+O2)/2/o2)*o2,A8=Math.round((A2+_2)/2/o2)*o2,P=j2+"/"+e2+"/"+A8;if(P!==B||!J2){let x=P===z&&J2;if(!J2)J2=new c1.WebGLRenderTarget(Y1,Y1,{minFilter:c1.NearestFilter,magFilter:c1.NearestFilter,generateMipmaps:!1});B=z=P,K2.position.copy(I1.position),K2.quaternion.copy(I1.quaternion),K2.updateMatrixWorld(),Object.assign(K2,{left:e2-j2/2,right:e2+j2/2,bottom:A8-j2/2,top:A8+j2/2,near:I1.near,far:I1.far}),K2.updateProjectionMatrix(),T1.envNearMatrix.value.multiplyMatrices(K2.projectionMatrix,K2.matrixWorldInverse),T1.envShadowNear.value=Z2,T1.envNearInfo.value.z=0;let d=A1;A1=A1&&Boolean(x),W1(J2,(i)=>k2(i,K2)),A1=d,T1.envShadowNear.value=J2.texture,T1.envNearInfo.value.x=Y1}T1.envNearInfo.value.z=1}function e1(){y1.copy(T1.envSun.value),I1.position.copy(z1).addScaledVector(T1.envSun.value,6200),I1.lookAt(z1),I1.updateMatrixWorld();let Y1=new c1.Box3().setFromPoints((o1.length?o1:m1).map((_2)=>_2.clone().applyMatrix4(I1.matrixWorldInverse))),_1=Math.max(Y1.max.x-Y1.min.x,Y1.max.y-Y1.min.y,1)*1.01/p1.width+4/p1.width,O2=Math.floor((Y1.min.x-2)/_1)*_1,A2=Math.floor((Y1.min.y-2)/_1)*_1;Object.assign(I1,{left:O2,right:O2+_1*p1.width,bottom:A2,top:A2+_1*p1.height,near:Math.max(0.1,-Y1.max.z-5),far:-Y1.min.z+5}),I1.updateProjectionMatrix(),T1.envShadowMatrix.value.multiplyMatrices(I1.projectionMatrix,I1.matrixWorldInverse),T1.envShadowTexel.value=(I1.right-I1.left)/p1.width,W1(p1,(_2)=>k2(_2,I1))}function g2(){clearTimeout(A),S=null,k++,r=!1,_=null,Q("env-report").replaceChildren(),Q("weather-details").hidden=!0}function d2(){U=!1,F2(),H()}Q("env-date").onchange=(Y1)=>{if(B5(Y1.target.value))Z=Y1.target.value;d2()},Q("env-time").onchange=(Y1)=>{let _1=H5(Y1.target.value);if(_1!==null)W=_1;d2()},Q("env-slider").oninput=(Y1)=>{W=Number(Y1.target.value),d2()},Q("env-weather").onchange=(Y1)=>{if(g2(),j=Y1.target.value==="auto",j)w=0,x2();else V=Y1.target.value;F2(),H()},Q("env-presets").onchange=(Y1)=>{if(Y1.target.value)Z=Z.slice(0,4)+"-"+j6[Y1.target.value],Y1.target.value="",d2()},Q("env-live").onclick=()=>{if(U=!U,U)({date:Z,minutes:W}=C3());F2(),H()},Q("env-noon").onclick=()=>{W=p[2],d2()},Q("env-night").onclick=()=>{W=1260,d2()};function H8(Y1=""){let _1=Q("env-report");if(!F){_1.textContent=Y1;return}V=F.key,_=F.cloud,Q("weather-readings").replaceChildren(...F.measurements.flatMap(([_2,j2,v2])=>{let o2=document.createElement("dt"),e2=document.createElement("dd");return o2.textContent=_2,e2.textContent=j2+v2,[o2,e2]})),Q("weather-details").hidden=!1;let A2=document.createElement("a");A2.href="https://open-meteo.com/en/docs",A2.target="_blank",A2.rel="noreferrer",A2.textContent="Open-Meteo",_1.replaceChildren(A2," · 校园网格 "+F.time.replace("T"," ")+" · "+F.label+" · "+F.temperature+" °C"+(Y1?" · "+Y1:""))}async function x2(){if(!j||!M()||document.hidden||r||Date.now()<w)return;r=!0;let Y1=++k;H8(F?"更新中":"正在读取校园网格天气…");try{let _1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),O2=await fetch("https://api.open-meteo.com/v1/forecast?"+_1,{signal:AbortSignal.timeout(9000)});if(!O2.ok)throw Error("weather");let{current:A2}=await O2.json();if(Y1!==k)return;let _2=t3(A2);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(_2.key!==V||Math.abs(_2.cloud-(_??Z3[V].cloud))>0.03))S={from:T1.envWeather.value.clone(),start:performance.now()};F=_2;try{localStorage.setItem(f,JSON.stringify(A2))}catch{}w=Date.now()+900000,H8(),F2()}catch{if(Y1!==k)return;w=Date.now()+120000,H8(F?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(Y1===k)r=!1}}Q("env-grid").onclick=()=>{g2(),j=!0,w=0,x2(),F2(),H()};let y2=Q("env-button"),f2=Q("env-panel");function U8(Y1){k3(f2,y2,Y1)}y2.onclick=()=>U8(y2.getAttribute("aria-expanded")!=="true"),y2.addEventListener("keydown",(Y1)=>{if(Y1.key==="Escape")U8(!1)}),Q("view").parentElement.addEventListener("pointerdown",(Y1)=>{if(!f2.hidden&&!f2.contains(Y1.target)&&!y2.contains(Y1.target)&&!(z3()&&Y1.target.closest("#orbit-canvas,#pins"))&&!Y1.target.closest(".zoom,.orientation"))U8(!1)}),f2.addEventListener("keydown",(Y1)=>{if(Y1.key==="Escape")U8(!1),y2.focus()});let z8=()=>{if(!M()||document.hidden)return;if(x2(),!U)return;let Y1=C3();if(Y1.date!==Z||Y1.minutes!==W)({date:Z,minutes:W}=Y1),F2()};return setInterval(z8,1e4),document.addEventListener("visibilitychange",z8),F2(),{renderShadow:D2,suspend(){G.suspend(),clearTimeout(A),S=null},resume(){G.resume()},invalidate(){q=!0,K1=-1,F2()},recast(){U1=!0,K1=-1,F2()},motion(Y1){V2=Y1},focus(Y1,_1){if(!n.equals(_1.matrixWorld)||_1.zoom!==l)n.copy(_1.matrixWorld),l=_1.zoom,D1=performance.now();if(X2.dataset.tone==="sky"&&Z1.apparent<16&&Z1.apparent>-9){let i=Math.atan2(_1.position.x-Y1.x,_1.position.z-Y1.z),x1=Math.cos(i)*T1.envSun.value.x-Math.sin(i)*T1.envSun.value.z,v1=Math.round(50+x1*64);if(v1!==Q1)Q1=v1,X2.style.setProperty("--sun-side",v1+"%")}let O2=(_1.right-_1.left)/_1.zoom,A2=(_1.top-_1.bottom)/_1.zoom;if(T1.envSpan.value=A2,V1.length=0,_1.matrixWorld.extractBasis(c,R1,M1),M1.negate(),M1.y<-0.05)for(let i of[_1.left,_1.right])for(let x1 of[_1.top,_1.bottom])for(let v1 of[-4,30]){let l1=$1.copy(_1.position).addScaledVector(c,i/_1.zoom).addScaledVector(R1,x1/_1.zoom);V1.push(l1.clone().addScaledVector(M1,(Y1.y+v1-l1.y)/M1.y))}let _2=1/Math.max(0.33,(_1.position.y-Y1.y)/_1.position.distanceTo(Y1)),j2=Math.max(O2,A2*_2)+Math.min(1100,150/Math.max(0.07,T1.envSun.value.y)),v2=[320,640,1280,2560].find((i)=>i>=j2),o2=Math.min(1,Math.max(0,Math.log(j2/400)/Math.log(3.2)));M2=1-o2*o2*(3-2*o2);let e2=v2?Math.round(Y1.x/(v2*0.75))*v2*0.75:0,A8=v2?Math.round(Y1.z/(v2*0.75))*v2*0.75:0,P=[v2,e2,A8].join("/");if(P!==X1){if(X1=P,q=!0,s=!1,o1.length=0,n1=v2||0,v2)for(let i of[-v2,v2])for(let x1 of[-v2,v2])for(let v1 of[-20,150])o1.push(new c1.Vector3(e2+i,v1,A8+x1))}T1.envFocus.value.copy(Y1),T1.envEye.value.copy(z6.subVectors(Y1,_1.position).normalize());let x=39.992-Y1.z/111034.48,d=116.304+Y1.x/85403.82;if(Math.max(Math.abs(x-a),Math.abs(d-t))>=0.0001)a=x,t=d,F2(),clearTimeout(F1),F1=setTimeout(()=>{if(T&&Z1.apparent>0&&y1.angleTo(T1.envSun.value)>0.0004)q=!0,Y()},180)},physical(Y1){T=Y1,T1.envPhysical.value=Number(Y1),q=!0,F2()},write(Y1){if(!U)Y1.set("date",Z),Y1.set("time",K3(W));if(!j)Y1.set("weather",V);if(!j&&_!==null)Y1.set("cloud",_)},restore(Y1){let _1=j;g2();let O2=Number(Y1.get("cloud"));if(Y1.has("cloud")&&Number.isFinite(O2)&&O2>=0&&O2<=1)_=O2;let A2=H5(Y1.get("time")),_2=B5(Y1.get("date"))?Y1.get("date"):null;if(U=A2===null&&!_2,{date:Z,minutes:W}=C3(),_2)Z=_2;if(A2!==null)W=A2;if(j=!Object.hasOwn(Z3,Y1.get("weather")),V=j?F?.key||"clear":Y1.get("weather"),j){if(_=F?.cloud??null,!_1)w=0;H8(F?"":Date.now()<w?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),x2()}F2()}}}import*as G2 from"three";import*as e3 from"three";var M5=new Map;function w3($){let J=M5.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=Q8("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((X)=>{return X.anisotropy=8,X}).catch((X)=>{throw J.retryAt=Date.now()+30000,X}),M5.set($,J);return J.promise}var $0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function U5(){T1.envTier.value=c2().surfaceDetail?G3.indexOf(X8.tier):0}U5();B8(U5);function G5($=c2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var g6=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],v6=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],D5={materialInfo:{value:g6.map(($)=>new e3.Vector4(...$))},materialMean:{value:v6.map(($)=>new e3.Vector4(...$))}},I5=`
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
`;import*as Y2 from"three";async function J0($="art/3d/"){let J=(g,q1)=>s2($+g,{read:q1,fetcher:N8}),X=new Y2.TextureLoader,N=["geography","sinolc"].map((g)=>N3($+g+"-first.webp")||$+g+".webp"),I=(g)=>j8((q1)=>Q8(g,q1?{cache:"reload"}:void 0)),Y=$==="art/tsinghua/",[H,Q,M,G,C,Z,W,V]=await Promise.all([J("geography.json","json"),s2(s3($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:N8}),...N.map(I),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((g)=>I($+g)),Y?I($+"ground-extent.png"):null]),U=new Y2.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(U.needsUpdate=!0,V)V.format=Y2.RedFormat,V.flipY=!1,V.generateMipmaps=!1,V.minFilter=Y2.LinearFilter,V.magFilter=Y2.LinearFilter,V.needsUpdate=!0;let T=()=>{},q=new Set;function S(g,q1,S1=!1){if(q.has(g))return;q.add(g),X.load($+q1,(z1)=>{if(z1.flipY=!1,z1.generateMipmaps=!1,z1.minFilter=Y2.NearestFilter,z1.magFilter=Y2.NearestFilter,S1)z1.format=Y2.RedFormat;z1.needsUpdate=!0,O[g].value=z1,T()},void 0,()=>q.delete(g))}let A=new Int16Array(Q);if(A.length!==H.cols*H.rows)throw Error("Terrain dimensions");for(let g=1;g<H.cols;g++)A[g]+=A[g-1];for(let g=1,q1=H.cols;g<H.rows;g++)for(let S1=0;S1<H.cols;S1++,q1++)A[q1]+=A[q1-H.cols]+(S1?A[q1-1]-A[q1-H.cols-1]:0);let[_,k,j,w]=H.bounds,F=H.step;function r(g,q1){let S1=Y2.MathUtils.clamp((g-_)/F,0,H.cols-1.00001),z1=Y2.MathUtils.clamp((q1-k)/F,0,H.rows-1.00001),Z2=Math.floor(S1),X2=Math.floor(z1),Q1=X2*H.cols+Z2,m1=S1-Z2,o1=z1-X2;if(m1+o1<=1)return(A[Q1]+(A[Q1+1]-A[Q1])*m1+(A[Q1+H.cols]-A[Q1])*o1)/100;let n1=Q1+H.cols+1;return(A[n1]+(A[n1-1]-A[n1])*(1-m1)+(A[n1-H.cols]-A[n1])*(1-o1))/100}let f=new Float32Array(A.length*3);for(let g=0;g<H.rows;g++)for(let q1=0;q1<H.cols;q1++){let S1=g*H.cols+q1;f[3*S1]=_+F*q1,f[3*S1+1]=A[S1]/100,f[3*S1+2]=k+F*g}let a=new Y2.BufferAttribute(f,3),t=new Int16Array(A.length*3);for(let g=0;g<H.rows;g++)for(let q1=0;q1<H.cols;q1++){let S1=g*H.cols+q1,z1=q1>0?S1-1:S1,Z2=q1<H.cols-1?S1+1:S1,X2=g>0?S1-H.cols:S1,Q1=g<H.rows-1?S1+H.cols:S1,m1=(A[z1]-A[Z2])/(100*F*(Z2-z1||1)),o1=(A[X2]-A[Q1])/(100*F*((Q1-X2)/H.cols||1)),n1=Math.hypot(m1,1,o1);t[3*S1]=Math.round(m1/n1*32767),t[3*S1+1]=Math.round(32767/n1),t[3*S1+2]=Math.round(o1/n1*32767)}let y=new Y2.BufferAttribute(t,3,!0);for(let g of[G,C,Z,W])g.format=Y2.RedFormat;for(let g of[M,G,C,Z,W])g.flipY=!1,g.generateMipmaps=!1,g.minFilter=Y2.NearestFilter,g.magFilter=Y2.NearestFilter,g.needsUpdate=!0;if(N.some((g)=>g.includes("-first.webp")))J3.then(()=>Promise.all(["geography","sinolc"].map((g)=>I($+g+".webp")))).then(([g,q1])=>{q1.format=Y2.RedFormat;for(let S1 of[g,q1])S1.flipY=!1,S1.generateMipmaps=!1,S1.minFilter=Y2.NearestFilter,S1.magFilter=Y2.NearestFilter,S1.needsUpdate=!0;O.cover.value.dispose(),O.sino.value.dispose(),O.cover.value=g,O.sino.value=q1,T()},(g)=>console.warn("Full class rasters",$,g));let p=!1,Z1=!1,O={...T1,lawnField:{value:U},lawnReady:{value:0},sportCover:{value:W},sportGrain:{value:U},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:U},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new Y2.Vector3(1,1,1))},sceneClass:{value:Z},sino:{value:G},evidence:{value:C},compareWater:{value:!1},satellite:{value:U},baseline:{value:0},outlines:{value:!0},cover:{value:M},chm:{value:U},bounds:{value:new Y2.Vector4(_,k,j-_,w-k)},base:{value:H.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:V||U}},K1=$==="art/tsinghua/"?{REGIONAL:1}:{},B1=new Y2.ShaderMaterial({uniforms:O,defines:K1,vertexShader:`
    uniform vec4 bounds;varying vec3 ground,smoothNormal;varying vec2 mapUV;
    void main(){ground=position;smoothNormal=normal;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${K8}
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
    }`}),h=new Y2.Group,o=72,e=[],G1=new Uint32Array((H.cols-1)*(H.rows-1)*6),j1=0,b1=new Y2.BufferAttribute(G1,1);for(let g=0;g<H.rows-1;g+=o)for(let q1=0;q1<H.cols-1;q1+=o){let S1=Math.min(q1+o,H.cols-1),z1=Math.min(g+o,H.rows-1),Z2=j1,X2=1/0,Q1=-1/0;for(let n1=g;n1<=z1;n1++)for(let M2=q1;M2<=S1;M2++){let s=n1*H.cols+M2;if(X2=Math.min(X2,A[s]),Q1=Math.max(Q1,A[s]),n1===z1||M2===S1)continue;G1[j1++]=s,G1[j1++]=s+H.cols,G1[j1++]=s+1,G1[j1++]=s+H.cols,G1[j1++]=s+H.cols+1,G1[j1++]=s+1}let m1=new Y2.BufferGeometry;m1.setAttribute("position",a),m1.setAttribute("normal",y),m1.setIndex(b1),m1.setDrawRange(Z2,j1-Z2),m1.boundingBox=new Y2.Box3(new Y2.Vector3(_+q1*F,X2/100,k+g*F),new Y2.Vector3(_+S1*F,Q1/100,k+z1*F)),m1.boundingSphere=m1.boundingBox.getBoundingSphere(new Y2.Sphere);let o1=new Y2.Mesh(m1,B1);e.push(o1),h.add(o1)}let h1=new Y2.ShaderMaterial({uniforms:O,defines:{...K1,SOLID:1},vertexShader:B1.vertexShader,fragmentShader:B1.fragmentShader}),N2=[];for(let g=0;g<H.rows-1;g+=o)for(let q1=0;q1<H.cols-1;q1+=o)N2.push([q1,g,Math.min(q1+o,H.cols-1),Math.min(g+o,H.rows-1)]);S8.then(()=>x6(M.image)).then((g)=>{if(!g)return;let q1=N2.map(([z1,Z2,X2,Q1])=>{let m1=Math.max(0,Math.floor(z1/(H.cols-1)*g.width)-1),o1=Math.min(g.width-1,Math.ceil(X2/(H.cols-1)*g.width)+1),n1=Math.max(0,Math.floor(Z2/(H.rows-1)*g.height)-1),M2=Math.min(g.height-1,Math.ceil(Q1/(H.rows-1)*g.height)+1);for(let s=n1>>4;s<=M2>>4;s++)for(let X1=m1>>4;X1<=o1>>4;X1++)if(!g.full[s*g.cols+X1])return!1;return!0});if(!q1.some(Boolean))return;let S1=new Y2.Mesh(new Y2.BufferGeometry,h1);S1.geometry.setAttribute("position",new Y2.Float32BufferAttribute(new Float32Array(9),3)),S1.geometry.setAttribute("normal",new Y2.Float32BufferAttribute(new Float32Array(9),3)),S1.frustumCulled=!1,d8(S1,()=>{S1.geometry.dispose(),e.forEach((z1,Z2)=>{if(q1[Z2])z1.material=h1}),T()})}).catch((g)=>console.warn("Ground coverage",g));let H2=new Y2.BufferGeometry;H2.setAttribute("position",a),H2.setAttribute("normal",y),H2.setIndex(b1),H2.boundingBox=e.reduce((g,q1)=>g.union(q1.geometry.boundingBox),new Y2.Box3),H2.boundingSphere=H2.boundingBox.getBoundingSphere(new Y2.Sphere);let E2=new Y2.Mesh(H2,B1);E2.visible=!1,h.add(E2);let p1=new Map;function I1(g){if(p1.has(g))return p1.get(g);let q1=Math.ceil((H.cols-1)/g),S1=Math.ceil((H.rows-1)/g),z1=new Uint32Array(q1*S1*6),Z2=0;for(let Q1=0;Q1<H.rows-1;Q1+=g)for(let m1=0;m1<H.cols-1;m1+=g){let o1=Math.min(m1+g,H.cols-1),n1=Math.min(Q1+g,H.rows-1),M2=Q1*H.cols+m1,s=Q1*H.cols+o1,X1=n1*H.cols+m1,F1=n1*H.cols+o1;z1[Z2++]=M2,z1[Z2++]=X1,z1[Z2++]=s,z1[Z2++]=X1,z1[Z2++]=F1,z1[Z2++]=s}let X2=new Y2.BufferAttribute(z1.subarray(0,Z2),1);return p1.set(g,X2),X2}return{mesh:h,height:r,info:H,thematic:O,merge(g,q1=1){let S1=q1===!0?2:q1||1,z1=S1>1?I1(S1):b1;if(H2.index!==z1)H2.setIndex(z1);if(E2.visible===g)return;E2.visible=g;for(let Z2 of e)Z2.visible=!g},detail(g,q1,S1){if(g<0.6&&!Z1)Z1=!0,j8(()=>Q8($+"lawn-field.webp",{priority:"low"})).then((z1)=>{z1.format=Y2.RedFormat,z1.generateMipmaps=!1,z1.minFilter=Y2.LinearFilter,z1.magFilter=Y2.LinearFilter,z1.needsUpdate=!0,O.lawnField.value=z1,O.lawnReady.value=1,T()}).catch(()=>{Z1=!1});if(g>=0.16||O.sportReady.value||p)return;if(!H.sportsBounds?.some(([z1,Z2,X2,Q1])=>q1.x+S1>=z1&&q1.x-S1<=X2&&q1.z+S1>=Z2&&q1.z-S1<=Q1))return;p=!0,w3("athletics-grain").then((z1)=>{O.sportGrain.value=z1,O.sportReady.value=1,T()}).catch(()=>{}).finally(()=>{p=!1})},onChange(g){T=g},set(g,q1){if(g==="baseline"&&q1===1)S("satellite","sentinel-rgb.webp");if(g==="canopyHeights"&&q1)S("chm","canopy.png",!0);if((g==="contours"||g==="districtView")&&q1)S("districtTex","districts.png");O[g].value=q1}}}async function x6($){let J=$?.width,X=$?.height;if(!J||!X||typeof OffscreenCanvas!=="function")return null;let N=Math.ceil(J/16),I=Math.ceil(X/16),Y=new Uint8Array(N*I).fill(1),H=128,Q=new OffscreenCanvas(J,H),M=Q.getContext("2d",{willReadFrequently:!0});if(!M)return null;for(let G=0;G<X;G+=H){let C=Math.min(H,X-G);M.clearRect(0,0,J,H),M.drawImage($,0,G,J,C,0,0,J,C);let Z=M.getImageData(0,0,J,C).data;for(let W=0;W<C;W++){let V=(G+W>>4)*N,U=W*J*4;for(let T=0;T<J;T++)if(Z[U+T*4+3]<1)Y[V+(T>>4)]=0}await new Promise((W)=>setTimeout(W,0))}return{width:J,height:X,cols:N,full:Y}}import*as L2 from"three";function _5($,J){let{band:X,stroke:N,crossing:I,polygon:Y,guideArrow:H}=J;for(let Q of $){let q=function(A,_,k){if(!T.has(A))T.set(A,{type:_,points:[]});T.get(A).points.push(k)},S=function(A=new Set){for(let[_,k]of T)if(!A.has(_)){if(k.points.length>=2)N(k.type,k.points);T.delete(_)}},M=Q.sections,G=Q.axis==="x",C=Q.name==="成府路",Z=(A,_)=>G?[A,_]:[_,A],W=(A)=>Q.openings.some(([_,k])=>A>=_&&A<=k),V=(A,_,k)=>{let[j,w,F,r,f]=A;return Z(j,_<0?w+(F-w)*k:r+(f-r)*k)};for(let A of Q.links){let _=A.kind==="footway",k=A.kind==="cycleway";J.link(A.points,_?2.2:k?3.3:A.kind==="service"?4.2:6,_?"#b9b2a2":k?"#93958d":"#777a76",_?2:1)}let U=(A,_)=>Q.shoulderOpenings[A].some(([k,j])=>_>=k&&_<=j),T=new Map;for(let A=0;A<M.length;A++){let f=function(a,t,y){r.add(a),q(a,t,y)},[_,k,j,w,F]=M[A];if(A){let[a,t,y,p,Z1]=M[A-1],O=(_+a)/2,K1=(B1,h,o,e,G1,j1,b1)=>X(Z(a,B1),Z(a,h),Z(_,o),Z(_,e),G1,j1,b1);K1(t,Z1,F,k,"#757775",0.09,1);{if(!W(O)&&(p-y>0.45||w-j>0.45)){if(K1(y,p,w,j,C?"#b5b2a5":"#7b9055",0.115,C?2:5),!C&&p-y>1.2&&w-j>1.2)K1(y,y+0.2,j+0.2,j,"#b7b2a3",0.125,0),K1(p-0.2,p,w,w-0.2,"#b7b2a3",0.125,0)}if(!G&&!U(1,O)){let B1=(h)=>h<135?1.15+0.8*Math.max(0,(h+460)/595):2.1;K1(Z1,Z1+B1(a),F+B1(_),F,"#b8ad9c",0.074,2)}else if(C)for(let B1 of[-1,1]){if(U(B1<0?0:1,O))continue;let h=B1<0?t:Z1,o=B1<0?k:F;K1(h,h+B1*1.5,o+B1*1.5,o,"#a4a58a",0.092,1),K1(h+B1*1.5,h+B1*4.7,o+B1*4.7,o+B1*1.5,"#999a93",0.087,1)}}}if(W(_)){S();continue}let r=new Set;if(w-j<0.45)f("center","opposing",Z(_,(w+j)/2));for(let a of[-1,1]){let t=a<0?k:F;if(!U(a<0?0:1,_))f("edge"+a,"edge",Z(_,t-a*0.28));if(Q.dividedRuns.some(([p,Z1,O])=>p===a&&_>=Z1&&_<=O)){let p=Q.dividedLanes;for(let Z1=1;Z1<p;Z1++)f(a+"lane"+Z1,"lane",V(M[A],a,Z1/p))}else if(G)f("cycle"+a,"edge",Z(_,t-a*2.65));if(A%22===12){let p=(G?1:-1)*a;H(V(M[A],a,0.5),G?[p,0]:[0,p])}}S(r)}S();for(let A of Q.crossingStations){let _=M.findIndex((f)=>f[0]>=A);if(_<=0)continue;let k=M[_-1],j=M[_],w=(A-k[0])/(j[0]-k[0]),F=(f)=>k[f]+w*(j[f]-k[f]),r=F(3)-F(2)>1?[[F(1),F(2)],[F(3),F(4)]]:[[F(1),F(4)]];for(let[f,a]of r)I([Z(A,f+0.25),Z(A,a-0.25)],4);for(let f of[-1,1]){let a=(G?1:-1)*f,t=A-a*4.1,y=f<0?F(1):F(3),p=f<0?F(2):F(4);N("stop",[Z(t,y+0.25),Z(t,p-0.25)])}}if(!G){let A=M.find((F)=>F[0]>=144),_=M.find((F)=>F[0]>=168),k=(A[2]+A[3])/2,j=(_[2]+_[3])/2,w=(F)=>Z(A[0]+(_[0]-A[0])*F,k+(j-k)*F);for(let F=1;F<11;F++){let r=F/11,[f,a]=w(r),t=r*1.75;Y([[f-t,a+0.85],[f+t,a-0.85],[f+t,a-0.55],[f-t,a+1.15]],"#e2decd",0.158)}}}}function A5($,J){let{stroke:X,polygon:N,profile:I,atDistance:Y,flat:H,quad:Q,beam:M}=J;for(let G of $.edges)X("seam",G);for(let G of $.observedEdges)X("curbJoint",G);for(let G of $.parking)N(G.ring,"#96948b",0.074);for(let G of $.bikes)N(G.ring,"#b2aa9b",0.074);for(let G of $.parking)for(let C of G.rows)X("parking",C);for(let G of $.bikes)for(let[C,Z]of G.rows){let W=H(...C,0.73),V=H(...Z,0.73);M(H(...C,0.07),W,0.052,"#827e72"),M(W,V,0.052,"#a29e92"),M(V,H(...Z,0.07),0.052,"#827e72")}for(let G of $.stairs){let C=I(G.points,1.25),Z=C.at(-1).d,W=G.count||Math.max(2,Math.round(Z/0.43)),V=(q,S)=>[-1,1].map((A)=>H(q.x+A*q.nx*G.width/2,q.z+A*q.nz*G.width/2,S)),U=V(C[0],0.085),T;for(let q=1;q<=W;q++){let S=V(Y(C,q*Z/W),0.085),A=Math.max(...[...U,...S].map((k)=>k[1])),_=([k,,j],w)=>[k,w,j];if(Q(_(U[0],A),_(U[1],A),_(S[1],A),_(S[0],A),q%2?"#b1aa97":"#b9b19e"),T!==void 0)Q(_(U[0],T),_(U[1],T),_(U[1],A),_(U[0],A),"#948d7c");T=A,U=S}}for(let G of $.fixtures){let[C,Z]=G.p;if(G.type==="bollard"){M(H(C,Z,0.04),H(C,Z,0.85),0.18,"#787971");continue}let[W,V]=G.dir,U=(T,q,S)=>H(C+T*W-q*V,Z+T*V+q*W,S);if(M(U(-3.4,0,0),U(-3.4,0,2.9),0.12,"#6f777a"),Q(U(-3.4,-0.05,1.7),U(-3.4,0.55,1.7),U(-3.4,0.55,2.85),U(-3.4,-0.05,2.85),"#c9cfd2"),M(U(-3.4,0.25,2.86),U(-3.4,0.25,2.98),0.62,"#3f6f9a"),G.shelter){for(let _ of[-2.8,0,2.8])M(U(_,0.95,0),U(_,0.95,2.55),0.1,"#737a7d"),M(U(_,-0.19999999999999998,0),U(_,-0.19999999999999998,2.55),0.08,"#737a7d");let A=(_,k,j)=>U(_,k,j);Q(A(-3.1,-0.6,2.75),A(3.1,-0.6,2.75),A(3.1,1.2,2.75),A(-3.1,1.2,2.75),"#c8cbca"),Q(A(-3.1,-0.6,2.55),A(3.1,-0.6,2.55),A(3.1,1.2,2.55),A(-3.1,1.2,2.55),"#8e9394");for(let[_,k,j,w]of[[-3.1,-0.6,3.1,-0.6],[-3.1,1.2,3.1,1.2],[-3.1,-0.6,-3.1,1.2],[3.1,-0.6,3.1,1.2]])Q(A(_,k,2.55),A(j,w,2.55),A(j,w,2.75),A(_,k,2.75),"#aeb2b2");Q(U(-2.8,0.95,0.25),U(2.8,0.95,0.25),U(2.8,0.95,2.2),U(-2.8,0.95,2.2),"#93a3a6");for(let _ of[0.83,1.0699999999999998])Q(U(2.15,_,0.1),U(2.8,_,0.1),U(2.8,_,2.1),U(2.15,_,2.1),"#d9dcd4");Q(U(2.15,0.83,2.1),U(2.8,0.83,2.1),U(2.8,1.0699999999999998,2.1),U(2.15,1.0699999999999998,2.1),"#9ea3a3")}if(G.bench||G.shelter)M(U(-1.6,0.55,0.46),U(1.6,0.55,0.46),0.38,"#8a8f90")}}var g3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function O5($,J,X=g3.crosswalk.depth,N){let{bar:I,gap:Y}=g3.crosswalk,H=$.at(-1).d,Q=Math.floor((H+Y)/(I+Y)),M=(H-(Q-1)*(I+Y))/2,G=[];for(let C=0;C<Q;C++){let Z=J($,M+C*(I+Y)),[W,V]=N||[Z.nx,Z.nz],U=X/(2*Math.hypot(W,V));G.push([[-1,1].map((T)=>[Z.x+T*W*U,Z.z+T*V*U]),I])}return G}var b6={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function Z0({center:$,direction:J,length:X,movement:N}){let I=Math.hypot(...J),Y=J[0]/I,H=J[1]/I;return b6[N].map(([Q,M])=>[$[0]+X*(M*Y+Q*H),$[1]+X*(M*H-Q*Y)])}var t8="#eee9d9",E5="#c7c6b6",K0=new Map;function M8($){if(!K0.has($))K0.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return K0.get($)}var P5="#6b6d6a",f6="#999791";async function F5(){let $=N3("art/environment/city-first.webp"),[J,X,N]=await Promise.all([s2("art/3d/surfaces.json",{fetcher:N8}),s2("data/zhongguancun-avenue.json",{fetcher:N8}),j8((H)=>Q8($||"art/environment/city-preview.webp?v=16200",H?{cache:"reload"}:void 0))]);N.anisotropy=4,T1.envCityMap.value=N,N.userData.standIn=Boolean($);let I=(H)=>s2(H,{read:"blob"}).then((Q)=>new Response(Q.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),Y=S8.then(()=>Promise.all([I("art/3d/paving.bin.gz"),I("art/3d/bridge-decks.bin.gz"),s2("art/3d/footbridges.json")])).then(([H,Q,M])=>({packed:H,deckBuffer:Q,footbridges:M}));return{data:J,avenue:X,context:N,heavy:Y}}function L5($,J,X,N,{data:I,avenue:Y,context:H,heavy:Q},M){let G=H,{height:C}=J,Z=new L2.Group,W=new L2.Group,V=new L2.Group,U=new Map;$.add(Z,W),V.visible=!1,Z.add(V);let[T,q,S,A]=s8,_=new L2.PlaneGeometry(S-T,A-q,180,150);_.rotateX(-Math.PI/2),_.translate((S+T)/2,0,(q+A)/2);let k=_.attributes.position;for(let O=0;O<k.count;O++)k.setY(O,N(k.getX(O),k.getZ(O))-0.7);let j=new L2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${K8}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),w=new L2.Mesh(_,j);w.renderOrder=e0,$.add(w);let F=!1,r=0;if(G.userData.standIn)J3.then(()=>j8(()=>Q8("art/environment/city-preview.webp?v=16200"))).then((O)=>{if(O.anisotropy=4,T1.envCityMap.value===G)T1.envCityMap.value=O,X();G.dispose(),G=O},(O)=>console.warn("City map",O));function f(O){let K1=c2().textureSize>=1024?6:3;if(F||O>K1||Date.now()<r)return;F=!0,M3.then(()=>Q8("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((B1)=>{B1.anisotropy=4,T1.envCityMap.value=B1,G.dispose(),X()},()=>{F=!1,r=Date.now()+30000})}let a=[],t=!1,p={data:I,roads:Z,sports:W,outer:w,guide:V,detail:f,setWide:(O)=>{t=O;for(let K1 of a)K1.setWide(O)}};Promise.all([Q,c8()]).then(([O])=>Z1(O)).catch((O)=>console.error("Campus surfaces",O));function Z1({packed:O,deckBuffer:K1,footbridges:B1}){function h(E,z,u,L,v,W1=0,L1=null){let $1=E.id+":"+Math.floor(z[0]/175)+","+Math.floor(z[2]/175),c=U.get($1);if(!c)c={group:E,p:[],c:[],k:[],a:[]},U.set($1,c);if(c.p.push(...z,...u,...L),c.c.push(...v,...v,...v),c.k.push(W1,W1,W1),E===W)c.a.push(...L1?L1.flat():[0,0,0,0,0,0,0,0,0])}function o(E,z,u){return[E,C(E,z)+u,z]}function e(E,z,u,L,v,W1,L1=0,$1=null){h(E,z,u,L,W1,L1,$1&&[$1[0],$1[1],$1[2]]),h(E,z,L,v,W1,L1,$1&&[$1[0],$1[2],$1[3]])}let G1={groundExtent:M?.groundExtent??{value:null},extentBounds:M?.bounds??{value:new L2.Vector4(0,0,1,1)}},j1=2,b1={value:0},h1=new L2.Vector2,N2=(E)=>new L2.ShaderMaterial({side:L2.DoubleSide,uniforms:{...J.thematic,...G1,...E?{linePixel:b1}:{}},defines:{...M?.groundExtent?{GROUND_EXTENT:1}:{},...E?{LINES:1}:{}},...E?{transparent:!0,depthWrite:!1,blending:L2.CustomBlending,blendEquation:L2.AddEquation,blendSrc:L2.SrcAlphaFactor,blendDst:L2.OneMinusSrcAlphaFactor,blendSrcAlpha:L2.ZeroFactor,blendDstAlpha:L2.OneFactor}:{},vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    #ifdef LINES
    attribute vec3 across;uniform float linePixel;varying float cover;
    #endif
    void main(){
      p=position;ink=tint;k=surface;
      #ifdef LINES
      // Half width in metres against the half width LINE_PX pixels need here (linePixel: metres
      // per pixel of the orthographic view, 0 when unknown).
      float hw=length(across),need=.5*${j1.toFixed(2)}*linePixel;cover=1.;
      if(hw>0. && hw<need){p+=across*(need/hw-1.);cover=hw/need;}
      #endif
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
    ${K8}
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
    }`}),H2=N2(!1),E2=N2(!0);function p1(E,z,u){if(!u.isOrthographicCamera){b1.value=0;return}let L=E.getRenderTarget(),v=L?L.height:E.getDrawingBufferSize(h1).y;b1.value=(u.top-u.bottom)/u.zoom/Math.max(1,v)}function I1(E,z=2.4){let u=[],L=0;for(let v=1;v<E.length;v++){let[W1,L1]=E[v-1],[$1,c]=E[v],R1=$1-W1,M1=c-L1,w1=Math.hypot(R1,M1);if(w1<0.003)continue;let C1=Math.ceil(w1/z);for(let d1=0;d1<C1;d1++)u.push([W1+R1*d1/C1,L1+M1*d1/C1,L+w1*d1/C1]);L+=w1}if(L)u.push([...E.at(-1),L]);return u.map(([v,W1,L1],$1)=>{let c=u[Math.max(0,$1-1)],R1=u[Math.min(u.length-1,$1+1)],M1=R1[0]-c[0],w1=R1[1]-c[1],C1=Math.hypot(M1,w1)||1;return{x:v,z:W1,d:L1,nx:-w1/C1,nz:M1/C1}})}function g(E,z,u){let L=E.x+z*E.nx,v=E.z+z*E.nz;return[L,u===null?C(L,v):u,v]}function q1(E,z,u){let L={};for(let v of["x","z","nx","nz","d"])L[v]=E[v]+(z[v]-E[v])*u;return L}function S1(E,z,u,L,v,W1,L1=0,$1=null){let c=M8(v);for(let R1=1;R1<z.length;R1++){let M1=z[R1-1],w1=z[R1];if(w1.d<=M1.d)continue;for(let C1=M1.d;C1<w1.d-0.00001;){let d1=$1?$1[0]+$1[1]:1,N1=C1-Math.floor((C1+0.0000001)/d1)*d1,s1=!$1||N1<$1[0]-0.0000001,P2=$1?Math.min(w1.d,C1-N1+(s1?$1[0]:d1)):w1.d;if(s1){let g1=q1(M1,w1,(C1-M1.d)/(w1.d-M1.d)),I2=q1(M1,w1,(P2-M1.d)/(w1.d-M1.d)),F2=[[g1,-1],[g1,1],[I2,1],[I2,-1]],D2=F2.map(([k2,r1])=>{let e1=g(k2,u+r1*L/2,null);return e1[1]+=W1,e1});e(E,...D2,c,L1,E===W?F2.map(([k2,r1])=>[k2.nx*r1*L/2,0,k2.nz*r1*L/2]):null)}C1=P2}}}function z1(E,z,u,L,v){let W1=new L2.Vector3(...z),L1=new L2.Vector3(...u),$1=L1.clone().sub(W1).normalize(),c=new L2.Vector3().crossVectors($1,Math.abs($1.y)>0.9?new L2.Vector3(1,0,0):new L2.Vector3(0,1,0)).normalize().multiplyScalar(L/2),R1=new L2.Vector3().crossVectors($1,c).normalize().multiplyScalar(L/2),M1=(N1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([s1,P2])=>N1.clone().addScaledVector(c,s1).addScaledVector(R1,P2).toArray()),w1=M1(W1),C1=M1(L1),d1=M8(v);for(let N1=0;N1<4;N1++)e(E,w1[N1],w1[(N1+1)%4],C1[(N1+1)%4],C1[N1],d1);e(E,...C1,d1)}let Z2=new DataView(O);for(let E=0;E<Z2.byteLength;E+=14){let z=Z2.getUint16(E+12,!0),u=[0,4,8].map((L)=>o(Z2.getInt16(E+L,!0)/16,Z2.getInt16(E+L+2,!0)/16,0.032));h(Z,...u,M8(z===1?P5:z===4?"#a09b90":f6),z)}let X2=new DataView(K1);for(let E=0;E<X2.byteLength;E+=40){if(X2.getUint8(E+39))continue;let z=[0,12,24].map((u)=>[0,4,8].map((L)=>X2.getFloat32(E+u+L,!0)));h(Z,...z,[36,37,38].map((u)=>X2.getUint8(E+u)/255))}function Q1(E,z){let u=1;while(u<E.length-1&&E[u].d<z)u++;let L=E[u-1],v=E[u];return q1(L,v,L2.MathUtils.clamp((z-L.d)/(v.d-L.d),0,1))}function m1(E,z,u=0){let L=g3[E];S1(Z,z,u,L.width,L.color||t8,L.lift??0.158,0,L.pattern)}function o1(E,z,u){for(let[L,v]of O5(I1(E,1),Q1,z,u))S1(Z,I1(L,1),0,v,"#dedbcc",0.162)}function n1(E,z,u){let L=L2.ShapeUtils.triangulateShape(E.map(([v,W1])=>new L2.Vector2(v,W1)),[]);for(let v of L)h(Z,...v.map((W1)=>o(...E[W1],u)),M8(z))}let M2=Y.sections,s=(E)=>Y.openings.some(([z,u])=>E>=z&&E<=u);function X1(E,z,u){return o(E,z,u)}function F1(E,z){if(z<M2[0][0]||z>M2.at(-1)[0])return!1;let u=Math.min(M2.length-1,Math.round((z-M2[0][0])/2));return E>=M2[u][1]-0.45&&E<=M2[u][3]+0.45}function y1(E,z){let u=E.findIndex((L1)=>L1[0]>=z);if(u<=0)return u===0?E[0]:E.at(-1);let L=E[u-1],v=E[u],W1=(z-L[0])/(v[0]-L[0]);return L.map((L1,$1)=>L1+(v[$1]-L1)*W1)}let K2=Y.junction.verges;for(let E=1;E<M2.length;E++){let[z,u,,L]=M2[E-1],[v,W1,,L1]=M2[E];if(z<K2[0][0]||v>K2.at(-1)[0]||s((z+v)/2))continue;let[,$1,c]=y1(K2,z),[,R1,M1]=y1(K2,v);for(let[w1,C1,d1,N1]of[[$1,u,W1,R1],[L,c,M1,L1]])e(Z,o(w1,z,0.052),o(C1,z,0.052),o(d1,v,0.052),o(N1,v,0.052),M8("#9a958b"),2)}for(let E of Y.sides){let z=I1(E.points,1.7),u=E.kind==="footway",L=E.kind==="cycleway";S1(Z,z,0,u?2.45:L?3.1:4.4,u?"#9c968c":L?"#878883":P5,0.067,u?2:1)}for(let E=1;E<M2.length;E++){let[z,u,L,v]=M2[E-1],[W1,L1,$1,c]=M2[E],R1=(M1,w1,C1,d1,N1,s1,P2)=>{let g1=Math.max(1,Math.ceil(Math.max(Math.abs(w1-M1),Math.abs(C1-d1))/2));for(let I2=0;I2<g1;I2++){let F2=I2/g1,D2=(I2+1)/g1;e(Z,X1(M1+(w1-M1)*F2,z,N1),X1(M1+(w1-M1)*D2,z,N1),X1(d1+(C1-d1)*D2,W1,N1),X1(d1+(C1-d1)*F2,W1,N1),M8(s1),P2)}};if(R1(u,L,$1,L1,0.09,"#767875",1),R1(L,v,c,$1,0.09,"#777975",1),!s((z+W1)/2))R1(L-0.22,L+0.22,$1+0.22,$1-0.22,0.16,"#c2baa1",0),R1(u-0.16,u+0.1,L1+0.1,L1-0.16,0.12,"#a8a596",0),R1(v-0.1,v+0.16,c+0.16,c-0.1,0.12,"#a8a596",0);if(E%28===0&&!s(z))for(let[M1,w1]of[[(u+L)/2,1],[(L+v)/2,-1]]){let C1=(N1,s1)=>o(M1+s1,z+w1*N1,0.18),d1=M8("#afd6d9");e(V,C1(-1.9,-0.18),C1(-1.9,0.18),C1(0.3,0.18),C1(0.3,-0.18),d1),h(V,C1(0.3,-0.72),C1(0.3,0.72),C1(2,0),d1)}}for(let E of Y.markings)if(E.type==="crosswalk")o1(E.points,E.depth,E.axis);else if(E.type==="arrow")n1(Z0(E),t8,0.16);else m1(E.type,I1(E.points,1.4));let Q2={profile:I1,atDistance:Q1,flat:o,crossing:o1,polygon:n1,link:(E,z,u,L)=>S1(Z,I1(E,1.8),0,z,u,0.068,L),stroke:(E,z)=>m1(E,I1(z,1.4)),beam:(E,z,u,L)=>z1(Z,E,z,u,L),quad:(E,z,u,L,v)=>e(Z,E,z,u,L,M8(v)),band:(E,z,u,L,v,W1,L1)=>{let $1=Math.max(1,Math.ceil(Math.max(Math.hypot(z[0]-E[0],z[1]-E[1]),Math.hypot(u[0]-L[0],u[1]-L[1]))/2)),c=(R1,M1,w1)=>o(R1[0]+(M1[0]-R1[0])*w1/$1,R1[1]+(M1[1]-R1[1])*w1/$1,W1);for(let R1=0;R1<$1;R1++)e(Z,c(E,z,R1),c(E,z,R1+1),c(L,u,R1+1),c(L,u,R1),M8(v),L1)},guideArrow:(E,z)=>{let u=Z0({center:E,direction:z,length:3.6,movement:"through"}),L=L2.ShapeUtils.triangulateShape(u.map(([v,W1])=>new L2.Vector2(v,W1)),[]);for(let v of L)h(V,...v.map((W1)=>o(...u[W1],0.18)),M8("#afd6d9"))}};_5(I.citySections,Q2),A5(I.campusStreets,Q2);function J2(E,z){return I.citySections.some((u)=>{let[L,v]=u.axis==="x"?[E,z]:[z,E];if(L<u.sections[0][0]||L>u.sections.at(-1)[0])return!1;let[,W1,,,L1]=y1(u.sections,L);return v>=W1-1&&v<=L1+1&&u.crossingStations.some(($1)=>Math.abs($1-L)<9)})}for(let{p:E,axis:z,width:u}of I.crossings){let[L,v]=E,[W1,L1]=z,$1=-L1,c=W1;if(F1(L,v)||J2(L,v))continue;o1([[L-$1*u/2,v-c*u/2],[L+$1*u/2,v+c*u/2]],3.3)}for(let E of I.imagePaint.filter((z)=>!F1(...z.points[0])))S1(Z,I1(E.points),0,E.width,E.color,0.121);for(let[,E]of I.curbs){let z=I1(E,1);for(let u=1;u<z.length;u++){let L=z[u-1],v=z[u];z1(Z,[L.x,C(L.x,L.z)+0.12,L.z],[v.x,C(v.x,v.z)+0.12,v.z],0.145,"#bab6a6")}}let B=[];for(let{p:E,axis:z,width:u}of I.signals){if(B.some((R1)=>Math.hypot(R1[0]-E[0],R1[1]-E[1])<9))continue;B.push(E);let[L,v]=z,W1=E[1]+L*(u/2+0.8),L1=E[0]-v*(u/2+0.8);if(F1(...E)){let[,R1,,M1]=y1(M2,W1);L1=v>0?R1-0.7:M1+0.7}let $1=C(L1,W1);z1(Z,[L1,$1,W1],[L1,$1+4.5,W1],0.14,E5);let c=[L1+v*2.8,$1+4.35,W1-L*2.8];z1(Z,[L1,$1+4.35,W1],c,0.13,E5),z1(Z,[c[0],c[1]-0.72,c[2]],c,0.3,"#404845");for(let R1=0;R1<3;R1++){let M1=[c[0]-L*0.17,c[1]-0.13-0.23*R1,c[2]-v*0.17];z1(Z,M1,[M1[0]-L*0.05,M1[1],M1[2]-v*0.05],0.13,["#ad7465","#a79764","#688b75"][R1])}}let D=N,b={walk:M8("#8f928e"),fascia:M8("#bec1c0"),soffit:M8("#959a9a"),panel:M8("#c9cbc8"),inner:M8("#b3b5b2"),rail:"#7d878b",pier:"#c2bfb7",tread:M8("#aaa79e"),riser:M8("#8e8b83")},V1=0.9,H1=1.15,n=(E,z,u)=>[E[0]+z[0]*u,E[1]+z[1]*u],D1=(E,z)=>{let u=z[0]-E[0],L=z[1]-E[1],v=Math.hypot(u,L)||1;return[u/v,L/v]},l=(E,z)=>[E[0],z,E[1]];function i1(E,z,u,L,v){let W1=[v[0]*0.08,v[1]*0.08],$1=[E[0]-W1[0],E[1]-W1[1]],c=[z[0]-W1[0],z[1]-W1[1]],R1=[E[0]+W1[0],E[1]+W1[1]],M1=[z[0]+W1[0],z[1]+W1[1]];e(Z,l(R1,u-V1*0.5),l(M1,L-V1*0.5),l(M1,L+0.3),l(R1,u+0.3),b.panel),e(Z,l($1,u),l(c,L),l(c,L+0.3),l($1,u+0.3),b.inner),e(Z,l(R1,u+0.3),l(M1,L+0.3),l(c,L+0.3),l($1,u+0.3),b.panel);let w1=Math.hypot(z[0]-E[0],z[1]-E[1]),C1=Math.max(1,Math.round(w1/1.5));for(let d1=0;d1<=C1;d1++){let N1=d1/C1,s1=u+(L-u)*N1,P2=E[0]+(z[0]-E[0])*N1,g1=E[1]+(z[1]-E[1])*N1;z1(Z,[P2,s1+0.3,g1],[P2,s1+H1,g1],0.06,b.rail)}for(let d1 of[0.7,H1])z1(Z,[E[0],u+d1,E[1]],[z[0],L+d1,z[1]],d1===H1?0.07:0.045,b.rail)}function k1(E,z,u,L,v,W1=[!0,!0],L1=V1){let $1=D1(E,z),c=[-$1[1],$1[0]],R1=v/2,M1=[E[0]+c[0]*R1,E[1]+c[1]*R1],w1=[E[0]-c[0]*R1,E[1]-c[1]*R1],C1=[z[0]+c[0]*R1,z[1]+c[1]*R1],d1=[z[0]-c[0]*R1,z[1]-c[1]*R1];e(Z,l(M1,u),l(C1,L),l(d1,L),l(w1,u),b.walk),e(Z,l(M1,u-L1),l(C1,L-L1),l(d1,L-L1),l(w1,u-L1),b.soffit);for(let[N1,s1]of[[M1,C1],[w1,d1]])e(Z,l(N1,u),l(s1,L),l(s1,L-L1),l(N1,u-L1),b.fascia);if(W1[0])i1(M1,C1,u,L,c);if(W1[1])i1(w1,d1,u,L,[-c[0],-c[1]])}function A1(E,z,u,L,v=V1){let W1=[-z[1],z[0]],L1=L/2,$1=[E[0]+W1[0]*L1,E[1]+W1[1]*L1],c=[E[0]-W1[0]*L1,E[1]-W1[1]*L1];return e(Z,l($1,u),l(c,u),l(c,u-v),l($1,u-v),b.fascia),[$1,c]}function U1(E,z,u=0.7){let L=D(E[0],E[1]);if(z-L<0.3)return;z1(Z,[E[0],L,E[1]],[E[0],z,E[1]],u,b.pier)}for(let E of B1?.bridges||[]){let z=E.width,u=-1/0;for(let $1 of E.decks)for(let c=1;c<$1.length;c++)for(let R1=0;R1<=1;R1+=0.05){let M1=$1[c-1][0]+($1[c][0]-$1[c-1][0])*R1,w1=$1[c-1][1]+($1[c][1]-$1[c-1][1])*R1;u=Math.max(u,D(M1,w1))}let L=u+5+V1,v=($1)=>$1[0].toFixed(1)+","+$1[1].toFixed(1),W1=new Map;for(let $1 of E.flights){if(!W1.has(v($1.at)))W1.set(v($1.at),[]);W1.get(v($1.at)).push($1)}let L1=new Map;for(let $1 of E.decks)for(let c of[$1[0],$1.at(-1)])L1.set(v(c),(L1.get(v(c))||0)+1);for(let $1 of E.decks)for(let c=1;c<$1.length;c++){let R1=$1[c-1],M1=$1[c],w1=D1(R1,M1),C1=[-w1[1],w1[0]],d1=[!1,!1];for(let[N1,s1,P2]of[[R1,-1,!0],[M1,1,!1]]){if(P2?c!==1:c!==$1.length-1)continue;let g1=W1.get(v(N1))||[],I2=L1.get(v(N1))>1,F2=g1.length?Math.max(...g1.map((r1)=>r1.width))+0.3:I2?z/2:0.4,D2=n(N1,w1,s1*F2);if(k1(P2?D2:N1,P2?N1:D2,L,L,z,[!g1.some((r1)=>r1.dir[0]*C1[0]+r1.dir[1]*C1[1]>0.5),!g1.some((r1)=>r1.dir[0]*C1[0]+r1.dir[1]*C1[1]<-0.5)]),!I2){let[r1,e1]=A1(D2,w1,L,z);if(!g1.some((g2)=>g2.dir[0]*w1[0]*s1+g2.dir[1]*w1[1]*s1>0.5))i1(r1,e1,L,L,[w1[0]*s1,w1[1]*s1])}let k2=D(N1[0],N1[1]);z1(Z,[N1[0]-C1[0]*z*0.25,k2,N1[1]-C1[1]*z*0.25],[N1[0]-C1[0]*z*0.25,L-V1,N1[1]-C1[1]*z*0.25],0.8,b.pier),z1(Z,[N1[0]+C1[0]*z*0.25,k2,N1[1]+C1[1]*z*0.25],[N1[0]+C1[0]*z*0.25,L-V1,N1[1]+C1[1]*z*0.25],0.8,b.pier),z1(Z,[N1[0]-C1[0]*z*0.42,L-V1-0.35,N1[1]-C1[1]*z*0.42],[N1[0]+C1[0]*z*0.42,L-V1-0.35,N1[1]+C1[1]*z*0.42],0.7,b.pier)}if(k1(R1,M1,L,L,z),c<$1.length-1){let N1=z/2,s1=M1,P2=[[-N1,-N1],[N1,-N1],[N1,N1],[-N1,N1]].map(([g1,I2])=>[s1[0]+w1[0]*g1+C1[0]*I2,s1[1]+w1[1]*g1+C1[1]*I2]);e(Z,...P2.map((g1)=>l(g1,L+0.004)),b.walk),e(Z,...P2.map((g1)=>l(g1,L-V1)),b.soffit)}}for(let $1 of E.flights){let{dir:c,width:R1}=$1,M1=E.decks.find((x2)=>v(x2[0])===v($1.at)||v(x2.at(-1))===v($1.at)),w1=M1?v(M1[0])===v($1.at)?D1(M1[1],M1[0]):D1(M1.at(-2),M1.at(-1)):c,d1=Math.abs(c[0]*-w1[1]+c[1]*w1[0])>0.5?n(n($1.at,w1,R1/2+0.15),c,z/2):n($1.at,c,R1+0.3),N1=n(d1,c,14),s1=L-D(N1[0],N1[1]),P2=Math.max(4,Math.round(s1/0.155)),g1=s1/P2,I2=0.3,F2=Math.floor(P2/2),D2=1.6,k2=(x2)=>x2*I2+(x2>F2?D2-I2:0),r1=[-c[1],c[0]],e1=R1/2,g2=(x2,y2,f2)=>[d1[0]+c[0]*x2+r1[0]*e1*f2,y2,d1[1]+c[1]*x2+r1[1]*e1*f2];for(let x2=0;x2<P2;x2++){let y2=L-(x2+1)*g1,f2=k2(x2),U8=x2===F2-1?k2(x2)+D2:k2(x2)+I2;e(Z,g2(f2,y2+g1,-1),g2(f2,y2+g1,1),g2(f2,y2,1),g2(f2,y2,-1),b.riser),e(Z,g2(f2,y2,-1),g2(f2,y2,1),g2(U8,y2,1),g2(U8,y2,-1),b.tread)}let d2=k2(P2-1)+I2;for(let x2 of[-1,1]){let y2=[d1[0]+r1[0]*e1*x2,d1[1]+r1[1]*e1*x2],f2=[y2[0]+c[0]*d2,y2[1]+c[1]*d2];e(Z,l(y2,L),l(f2,L-s1+g1),l(f2,L-s1-0.35),l(y2,L-0.75),b.fascia),i1(y2,f2,L,L-s1+g1,[r1[0]*x2,r1[1]*x2])}e(Z,g2(0,L-0.75,-1),g2(0,L-0.75,1),g2(d2,L-s1-0.35,1),g2(d2,L-s1-0.35,-1),b.soffit);let H8=n(d1,c,k2(F2)+D2/2);U1(H8,L-s1/2-0.3,0.5)}for(let $1 of E.ramps){let{points:c,width:R1}=$1,M1=[0];for(let N1=1;N1<c.length;N1++)M1.push(M1[N1-1]+Math.hypot(c[N1][0]-c[N1-1][0],c[N1][1]-c[N1-1][1]));let w1=D(...c.at(-1))+0.05,C1=M1.at(-1),d1=(N1)=>L+(w1-L)*N1/C1;for(let N1=1;N1<c.length;N1++){let s1=c[N1-1],P2=c[N1],g1=d1(M1[N1-1]),I2=d1(M1[N1]),F2=Math.max(0.45,Math.min(V1,Math.min(g1,I2)-D(...P2)));if(k1(s1,P2,g1,I2,R1,[!0,!0],Math.min(g1,I2)-Math.max(D(...s1),D(...P2))<1.6?Math.max(g1,I2)-Math.min(D(...s1),D(...P2)):F2),N1<c.length-1){let D2=D1(s1,P2),k2=P2,r1=R1/2,e1=[[k2[0]-D2[0]*r1-D2[1]*r1,k2[1]-D2[1]*r1+D2[0]*r1],[k2[0]+D2[0]*r1-D2[1]*r1,k2[1]+D2[1]*r1+D2[0]*r1],[k2[0]+D2[0]*r1+D2[1]*r1,k2[1]+D2[1]*r1-D2[0]*r1],[k2[0]-D2[0]*r1+D2[1]*r1,k2[1]-D2[1]*r1-D2[0]*r1]];e(Z,...e1.map((g2)=>l(g2,I2+0.005)),b.walk)}}for(let N1 of $1.columns||[]){let s1=0,P2=1/0;for(let F2=0;F2<c.length;F2++){let D2=Math.hypot(c[F2][0]-N1[0],c[F2][1]-N1[1]);if(D2<P2)P2=D2,s1=F2}let g1=0,I2=1/0;for(let F2=1;F2<c.length;F2++){let D2=c[F2-1],k2=c[F2],r1=k2[0]-D2[0],e1=k2[1]-D2[1],g2=Math.hypot(r1,e1)||1,d2=Math.max(0,Math.min(1,((N1[0]-D2[0])*r1+(N1[1]-D2[1])*e1)/(g2*g2))),H8=Math.hypot(D2[0]+r1*d2-N1[0],D2[1]+e1*d2-N1[1]);if(H8<I2)I2=H8,g1=M1[F2-1]+g2*d2}if(d1(g1)-D(N1[0],N1[1])>1.8)U1(N1,d1(g1)-V1,0.55)}}}for(let[E,z]of I.sportsPaint)S1(W,I1(z,1.65),0,E,t8,0.082);for(let[E,z,u,L]of I.goals){let v=C((E[0]+z[0])/2,(E[1]+z[1])/2)+0.055,W1=(L1,$1,c=0)=>[L1[0]-u[0]*c,v+$1,L1[1]-u[1]*c];for(let L1 of[E,z])z1(W,W1(L1,0),W1(L1,L),0.1,t8),z1(W,W1(L1,L),W1(L1,L*0.77,1.1),0.07,t8),z1(W,W1(L1,L*0.77,1.1),W1(L1,0,1.5),0.07,t8);z1(W,W1(E,L),W1(z,L),0.1,t8),z1(W,W1(E,L*0.77,1.1),W1(z,L*0.77,1.1),0.07,t8)}let V2=new Map;for(let E of U.values()){if(!V2.has(E.group))V2.set(E.group,[]);V2.get(E.group).push({position:E.p,tint:E.c,surface:E.k,...E.group===W?{across:E.a}:{}})}for(let[E,z]of V2)a.push(E===W?F3(E,E2,z,{position:3,tint:3,surface:1,across:3}):F3(E,H2,z,{position:3,tint:3,surface:1}));W.traverse((E)=>{if(E.isMesh)E.onBeforeRender=p1});for(let E of a)E.setWide(t);for(let E of[Z,W])E.traverse((z)=>{if(z.isMesh)z.renderOrder=j3});U.clear(),X()}return p}import*as D3 from"three";function C5($,J,X,N,I,Y,H){let Q=window.CAMPUS,M=[],G=new D3.Vector3,C=null;function Z(O){if(!H||O.button>0)return;C={id:O.currentTarget.dataset.id,x:O.clientX,y:O.clientY,pointer:O.pointerId},H.dispatchEvent(new PointerEvent("pointerdown",O)),O.preventDefault()}addEventListener("pointerup",(O)=>{if(!C||O.pointerId!==C.pointer)return;let{id:K1,x:B1,y:h}=C;if(C=null,K1&&Math.hypot(O.clientX-B1,O.clientY-h)<6)setTimeout(()=>I(K1))},!0),addEventListener("pointercancel",()=>{C=null});let W=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function V(O){let K1=J.get(O.id);if(K1){let h=O.campus==="thu"&&O.point;return new D3.Vector3(h?h[0]:K1.origin[0],K1.bounds[4]+1.3,h?h[1]:K1.origin[2])}let B1=O.point;if(!B1){let h=(O.x-Q.screenOrigin[0])/2.1213203436,o=(O.y-Q.screenOrigin[1])/1.0606601718;B1=[(h+o)/2,(o-h)/2]}return new D3.Vector3(B1[0],N.height(...B1)+0.5,B1[1])}let U={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},T=Object.fromEntries(Object.entries(U).filter(([,O])=>O)),q=new Map;for(let O of $.values()){let K1=V(O);if(!Number.isFinite(K1.x)||!Number.isFinite(K1.z))continue;let B1=W.indexOf(O.district);q.set(O.id,{id:O.id,name:O.name,short:T[O.id],district:O.district,pt:K1,rank:X.has(O.id)||O.major?-1:B1<0?6:B1,known:!["未命名","待核","未核名","地图单体"].some((h)=>O.name.includes(h)),source:O.source,title:[O.name,...O.aliases||[]].join(" · ")})}let S=new Map,A=new Map,_=(O,K1)=>Math.floor(O/30)+","+Math.floor(K1/30);for(let O of q.values()){let K1=_(O.pt.x,O.pt.z);if(!A.has(K1))A.set(K1,[]);A.get(K1).push(O)}for(let O of q.values()){let K1=Math.floor(O.pt.x/30),B1=Math.floor(O.pt.z/30);for(let h=-1;h<=1;h++)for(let o=-1;o<=1;o++)for(let e of A.get(K1+h+","+(B1+o))||[]){if(e===O||O.name.length<2||e.name.length<2||!(O.name.includes(e.name)||e.name.includes(O.name)))continue;if((O.pt.x-e.pt.x)**2+(O.pt.z-e.pt.z)**2>900)continue;if(!S.has(O.id))S.set(O.id,[]);S.get(O.id).push(e.id)}}let k=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],j=[...q.values()].sort((O,K1)=>O.rank-K1.rank),w=k.map(([O,K1])=>q.has(O)?{...q.get(O),name:K1||q.get(O).name,priority:!0}:null).filter(Boolean),F=new Set(w.map((O)=>O.id)),r=j.filter((O)=>$.get(O.id)?.major&&!F.has(O.id)),f=420,a={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},t=[...q.values()].filter((O)=>O.known&&((O.id in U)||(O.district in a))&&!F.has(O.id)&&O.name.length>=2&&O.name.length<=12).map((O)=>({...O,weight:O.id in U?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(O.name)?0.8:a[O.district]})),y=N.info.labels.map(([O,K1,B1])=>({pt:new D3.Vector3(O,B1-N.info.datum+0.12,K1),n:B1,name:B1+" m"})),p=N.info.laser.map(([O,K1,B1,h,o,e,G1])=>({pt:new D3.Vector3(O,N.height(O,K1)+0.3,K1),name:B1.toFixed(2)+" m · "+h,title:o+" · "+e+" · "+G1}));function Z1(O,K1,B1,h,o){let{clientWidth:e,clientHeight:G1}=K1,j1=o.density==="major",b1=[],h1=new Set,N2=new Set,H2=0,E2=e<600,p1=e<600?12:28,I1=e<600?42:55;function g(Q1,m1,o1=!1){if(!Q1)return;if(G.copy(Q1.pt),o.flat&&m1==="name")G.y=N.height(G.x,G.z)+0.5;if(G.project(O),G.z<-1||G.z>1||Math.abs(G.x)>1||G.y<-1||!o1&&G.y>1)return;let n1=m1==="minor";if(n1)m1="name";let M2=n1?E2?10:12:m1==="name"?E2?10.5:13:m1==="zone"?12:6.5,s=m1==="name"?o1?18:6:16,X1=(G.x+1)*e/2,F1=o1?Math.max(40,(1-G.y)*G1/2):(1-G.y)*G1/2,y1=(Q1.name.length*M2+s)/2;if(X1<y1||X1>e-y1||F1<23||F1>G1-8)return;if(!o1&&j1&&m1==="name"&&(F1<Math.min(80,G1*0.16)||F1>G1-Math.min(95,G1*0.12)))return;let K2=n1?6:j1?p1:4,Q2=n1?26:j1?I1:25;if(!o1&&(h1.has(Q1.name)||S.get(Q1.id)?.some((H1)=>N2.has(H1))||b1.some(([H1,n,D1])=>Math.abs(H1-X1)<D1+y1+K2&&Math.abs(n-F1)<Q2)))return;let J2=M[H2];if(!J2)J2=document.createElement("button"),J2.type="button",J2.onpointerdown=Z,J2.onclick=(H1)=>{if((!H||H1.detail===0)&&J2.dataset.id)I(J2.dataset.id)},M.push(J2),Y.append(J2);if(H2++,J2.hidden)J2.hidden=!1;let B=m1==="name"?"marker"+(Q1.id===h?" selected":n1?" minor":""):"height-label "+m1;if(J2.className!==B)J2.className=B;if(J2.textContent!==Q1.name)J2.textContent=Q1.name;let D=Q1.title||Q1.name,b=Q1.id||"",V1=m1==="name"?0:-1;if(J2.title!==D)J2.title=D;if(J2.dataset.id!==b)J2.dataset.id=b;if(J2.tabIndex!==V1)J2.tabIndex=V1;if(J2.style.translate=Math.round(X1)+"px "+Math.round(F1)+"px",b1.push([X1,F1,y1]),m1==="name"){if(h1.add(Q1.name),Q1.id)N2.add(Q1.id)}}let q1=o.density!=="none";if(q1&&o.zones)for(let Q1 of o.zones)g(Q1,"zone");if(q1){let Q1=q.get(h),m1=o.focusPin?.id===h?o.focusPin.pt:null,o1=Q1&&o.top?.(h);g(Q1&&m1?{...Q1,pt:m1}:Q1&&o1>Q1.pt.y-1.3?{...Q1,pt:Q1.pt.clone().setY(o1+1.3)}:Q1,"name",!0)}if(o.laser)for(let Q1 of p)g(Q1,"laser");if(o.contours){for(let Q1 of y)if(Q1.n%o.interval===0)g(Q1,"contour")}let S1=J.get(h)?.bounds||$.get(h)?.bounds,z1=S1?(Q1)=>Q1.x>S1[0]-4&&Q1.x<S1[3]+4&&Q1.z>S1[2]-4&&Q1.z<S1[5]+4:()=>!1,Z2=j;if(o.density==="major"){for(let Q1 of r)G.copy(Q1.pt).project(O),Q1.distance=G.x**2+G.y**2;Z2=[...w,...r.sort((Q1,m1)=>Q1.distance-m1.distance)]}let X2=Math.max(4,Math.min(10,Math.round(e*G1/60000)+1));if(q1)for(let Q1 of Z2){if(o.density==="major"&&h1.size>=X2)break;if(!Q1.known||Q1.id===h||z1(Q1.pt)||!Q1.priority&&(B1>680&&Q1.rank>4||B1>350&&Q1.rank>7))continue;g(Q1,"name")}if(q1&&o.density==="major"&&B1<f){let Q1=B1*1.3,m1=o.center?.x??0,o1=o.center?.z??0,n1=[];for(let X1 of t){if(B1>260&&X1.weight>0.3||Math.abs(X1.pt.x-m1)>Q1||Math.abs(X1.pt.z-o1)>Q1||N2.has(X1.id)||X1.id===h||z1(X1.pt))continue;if(G.copy(X1.pt).project(O),Math.abs(G.x)>0.92||Math.abs(G.y)>0.92)continue;n1.push([X1.weight+Math.hypot(G.x,G.y*0.8),X1])}n1.sort((X1,F1)=>X1[0]-F1[0]);let M2=e<600?5:9,s=0;for(let[,X1]of n1){if(s>=M2)break;let F1=H2;if(g(X1.short?{...X1,name:X1.short}:X1,"minor"),H2>F1)s++}}for(let Q1=H2;Q1<M.length;Q1++)if(!M[Q1].hidden)M[Q1].hidden=!0}return{render:Z1,anchor:V}}import{Controls as y6,MOUSE as _3,Quaternion as q5,Spherical as T5,TOUCH as I3,Vector2 as u8,Vector3 as o8,Plane as u6,Ray as h6,MathUtils as p6}from"three";var R5={type:"change"},Y0={type:"start"},j5={type:"end"},v3=new h6,S5=new u6,m6=Math.cos(70*p6.DEG2RAD),Y8=new o8,C8=2*Math.PI,r2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},X0=0.000001;class Q0 extends y6{constructor($,J=null){super($,J);if(this.state=r2.NONE,this.enabled=!0,this.target=new o8,this.cursor=new o8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_3.ROTATE,MIDDLE:_3.DOLLY,RIGHT:_3.PAN},this.touches={ONE:I3.ROTATE,TWO:I3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new o8,this._lastQuaternion=new q5,this._lastTargetPosition=new o8,this._quat=new q5().setFromUnitVectors($.up,new o8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new T5,this._sphericalDelta=new T5,this._scale=1,this._panOffset=new o8,this._rotateStart=new u8,this._rotateEnd=new u8,this._rotateDelta=new u8,this._panStart=new u8,this._panEnd=new u8,this._panDelta=new u8,this._dollyStart=new u8,this._dollyEnd=new u8,this._dollyDelta=new u8,this._dollyDirection=new o8,this._mouse=new u8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=d6.bind(this),this._onPointerDown=c6.bind(this),this._onPointerUp=l6.bind(this),this._onContextMenu=t6.bind(this),this._onMouseWheel=i6.bind(this),this._onKeyDown=s6.bind(this),this._onTouchStart=r6.bind(this),this._onTouchMove=a6.bind(this),this._onMouseDown=o6.bind(this),this._onMouseMove=n6.bind(this),this._interceptControlDown=e6.bind(this),this._interceptControlUp=$7.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(R5),this.update(),this.state=r2.NONE}update($=null){let J=this.object.position;if(Y8.copy(J).sub(this.target),Y8.applyQuaternion(this._quat),this._spherical.setFromVector3(Y8),this.autoRotate&&this.state===r2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let X=this.minAzimuthAngle,N=this.maxAzimuthAngle;if(isFinite(X)&&isFinite(N)){if(X<-Math.PI)X+=C8;else if(X>Math.PI)X-=C8;if(N<-Math.PI)N+=C8;else if(N>Math.PI)N-=C8;if(X<=N)this._spherical.theta=Math.max(X,Math.min(N,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(X+N)/2?Math.max(X,this._spherical.theta):Math.min(N,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let I=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Y=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),I=Y!=this._spherical.radius}if(Y8.setFromSpherical(this._spherical),Y8.applyQuaternion(this._quatInverse),J.copy(this.target).add(Y8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Y=null;if(this.object.isPerspectiveCamera){let H=Y8.length();Y=this._clampDistance(H*this._scale);let Q=H-Y;this.object.position.addScaledVector(this._dollyDirection,Q),this.object.updateMatrixWorld(),I=!!Q}else if(this.object.isOrthographicCamera){let H=new o8(this._mouse.x,this._mouse.y,0);H.unproject(this.object);let Q=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),I=Q!==this.object.zoom;let M=new o8(this._mouse.x,this._mouse.y,0);M.unproject(this.object),this.object.position.sub(M).add(H),this.object.updateMatrixWorld(),Y=Y8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Y!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Y).add(this.object.position);else if(v3.origin.copy(this.object.position),v3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(v3.direction))<m6)this.object.lookAt(this.target);else S5.setFromNormalAndCoplanarPoint(this.object.up,this.target),v3.intersectPlane(S5,this.target)}else if(this.object.isOrthographicCamera){let Y=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Y!==this.object.zoom)this.object.updateProjectionMatrix(),I=!0}if(this._scale=1,this._performCursorZoom=!1,I||this._lastPosition.distanceToSquared(this.object.position)>X0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>X0||this._lastTargetPosition.distanceToSquared(this.target)>X0)return this.dispatchEvent(R5),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return C8/60*this.autoRotateSpeed*$;else return C8/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){Y8.setFromMatrixColumn(J,0),Y8.multiplyScalar(-$),this._panOffset.add(Y8)}_panUp($,J){if(this.screenSpacePanning===!0)Y8.setFromMatrixColumn(J,1);else Y8.setFromMatrixColumn(J,0),Y8.crossVectors(this.object.up,Y8);Y8.multiplyScalar($),this._panOffset.add(Y8)}_pan($,J){let X=this.domElement;if(this.object.isPerspectiveCamera){let N=this.object.position;Y8.copy(N).sub(this.target);let I=Y8.length();I*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*I/X.clientHeight,this.object.matrix),this._panUp(2*J*I/X.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/X.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/X.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let X=this.domElement.getBoundingClientRect(),N=$-X.left,I=J-X.top,Y=X.width,H=X.height;this._mouse.x=N/Y*2-1,this._mouse.y=-(I/H)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(C8*this._rotateDelta.x/J.clientHeight),this._rotateUp(C8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(C8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-C8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(C8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-C8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),N=0.5*($.pageY+J.y);this._rotateStart.set(X,N)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),N=0.5*($.pageY+J.y);this._panStart.set(X,N)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,N=$.pageY-J.y,I=Math.sqrt(X*X+N*N);this._dollyStart.set(0,I)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),N=0.5*($.pageX+X.x),I=0.5*($.pageY+X.y);this._rotateEnd.set(N,I)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(C8*this._rotateDelta.x/J.clientHeight),this._rotateUp(C8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),N=0.5*($.pageY+J.y);this._panEnd.set(X,N)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,N=$.pageY-J.y,I=Math.sqrt(X*X+N*N);this._dollyEnd.set(0,I),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Y=($.pageX+J.x)*0.5,H=($.pageY+J.y)*0.5;this._updateZoomParameters(Y,H)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new u8,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,X={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:X.deltaY*=16;break;case 2:X.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)X.deltaY*=10;return X}}function c6($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function d6($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function l6($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(j5),this.state=r2.NONE;break;case 1:let J=this._pointers[0],X=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:X.x,pageY:X.y});break}}function o6($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case _3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=r2.DOLLY;break;case _3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=r2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=r2.ROTATE}break;case _3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=r2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=r2.PAN}break;default:this.state=r2.NONE}if(this.state!==r2.NONE)this.dispatchEvent(Y0)}function n6($){switch(this.state){case r2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case r2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case r2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function i6($){if(this.enabled===!1||this.enableZoom===!1||this.state!==r2.NONE)return;$.preventDefault(),this.dispatchEvent(Y0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(j5)}function s6($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function r6($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case I3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=r2.TOUCH_ROTATE;break;case I3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=r2.TOUCH_PAN;break;default:this.state=r2.NONE}break;case 2:switch(this.touches.TWO){case I3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=r2.TOUCH_DOLLY_PAN;break;case I3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=r2.TOUCH_DOLLY_ROTATE;break;default:this.state=r2.NONE}break;default:this.state=r2.NONE}if(this.state!==r2.NONE)this.dispatchEvent(Y0)}function a6($){switch(this._trackPointer($),this.state){case r2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case r2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case r2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case r2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=r2.NONE}}function t6($){if(this.enabled===!1)return;$.preventDefault()}function e6($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function $7($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as P1 from"three";import*as _8 from"three";function z5($,J,X,N,I){let Y=!1,H=null,Q=0,M=new _8.Box3;for(let G of J.models)if(G.signs)M.expandByPoint(new _8.Vector3(...G.bounds.slice(0,3))),M.expandByPoint(new _8.Vector3(...G.bounds.slice(3)));return function(C){let Z=J.signTexture;if(!Z||H||Y||Date.now()<Q||!C.intersectsBox(M))return;Y=!0,Q8(X+Z.file+"?v="+J.geometryRevision,{priority:"low"}).then((W)=>{W.anisotropy=8;let V=[],U=[];for(let S of J.models){let A=S.signs;if(!A)continue;for(let _=0;_<A.length;_+=5){for(let k=0;k<3;k++)V.push(S.origin[k]+A[_+k]/64);U.push(A[_+3]/(16*Z.size[0]),A[_+4]/(16*Z.size[1]))}}let T=new _8.BufferGeometry;T.setAttribute("position",new _8.Float32BufferAttribute(V,3)),T.setAttribute("uv",new _8.Float32BufferAttribute(U,2));let q=new _8.ShaderMaterial({uniforms:{...N,lettering:{value:W}},side:_8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          varying vec2 coord; varying vec3 world;
          void main(){coord=uv;world=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${K8}
          varying vec2 coord; varying vec3 world; uniform sampler2D lettering;
          void main(){
            vec4 ink=texture2D(lettering,coord);
            if(ink.a<.38)discard;
            vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
            gl_FragColor=vec4(sceneLight(ink.rgb,world,normal,.0,.55,.12),1.);
          }
        `});H=new _8.Mesh(T,q),d8(H,()=>{$.add(H),I()})},()=>{Y=!1,Q=Date.now()+5000})}}function k5($,J,X,N,I){let Y=null,H=null,Q=null,M,G=[],C=new Map;function Z(U){for(let T of U)N(T)}function W(){clearTimeout(M),Q?.terminate(),Q=null,Z(G),G=[]}function V(U){if(U!==null&&Date.now()<(C.get(U)||0))U=null;if(U===H)return;if(W(),H=U,Y)Z(Y.meshes),Y=null;if(U===null)return;M=setTimeout(()=>{let T=$[U],q=T.parts,S=0;Q=new Worker("orbit-worker.js");let A=()=>{C.set(U,Date.now()+30000),W(),H=null,I()};function _(){let[k,j]=q[S];Q.postMessage({key:U,url:"art/3d/parts/"+T.file+"-"+k+".bin.gz"+J,roofs:!0,groups:[[{index:U,origin:T.origin,offset:0,count:j,retint:T.retint}]]})}Q.onerror=A,Q.onmessage=({data:k})=>{if(k.error){A();return}if(k.batch){let j=X(k.batch);j.visible=!1,G.push(j)}if(k.done&&++S===q.length){Y={index:U,meshes:G},G=[],Q.terminate(),Q=null;for(let j of Y.meshes)j.visible=!0;I()}else if(k.done)_()},_()},180)}return{update:V,showing:(U)=>Y?.index===U,requested:()=>H,meshes:()=>Y?.meshes||[]}}import*as g8 from"three";var w5={},B0=6,g5=14;function x3(){return 0}function H0($){let J=(X)=>{let N=x3(X)>0;if(N==="FACADES"in $.defines)return;if(N)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(X8.tier),B8(J)}function J7($,J){let X=w5[J.includes("tsinghua")?"thu":"pku"]||{},N=new Float32Array($.length*B0*4);for(let[Y,H]of $.entries()){let Q=X[H.id];if(!Q)continue;let M=Y*B0*4,G=Q.ent||[],C=G[0]||[0,0,-1,0],Z=G[1]||[0,0,-1,0];N.set([H.bounds[1],Q.fh,Q.g,Q.st],M),N.set([Q.wall[0]/255,Q.wall[1]/255,Q.wall[2]/255,Q.sty+16*(Q.flat||0)],M+4),N.set([Q.w[0],Q.w[1],Q.w[2],Q.w[3]],M+8),N.set([Q.frame[0]/255,Q.frame[1]/255,Q.frame[2]/255,Q.px],M+12),N.set([Q.pz,C[0],C[1],C[2]*8+C[3]],M+16);let W=Q.base?(Q.base[0]>>3<<10|Q.base[1]>>3<<5|Q.base[2]>>3)*4+(Q.bs||1):0;N.set([Z[0],Z[1],Z[2]*8+Z[3],W],M+20)}let I=new g8.DataTexture(N,B0,$.length,g8.RGBAFormat,g8.FloatType);return I.needsUpdate=!0,I}function v5($,J){let X={facadeTex:{value:J7($,J)},facadeLevel:{value:x3(X8.tier)}};return B8((N)=>{X.facadeLevel.value=x3(N)}),X}var x5=`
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
}`;function f5($,J,X){let I=(w5[X.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!I||!I.ent||x3(X8.tier)===0)return null;let Y=[],H=[],Q=[0.8,0.79,0.76],M=[0.7,0.69,0.66];function G(Z,W,V,U,T,q,S){let A=[[Z,W,V],[U,W,V],[U,T,V],[Z,T,V],[Z,W,q],[U,W,q],[U,T,q],[Z,T,q]],_=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[k,j,w,F]of _)for(let r of[k,j,w,k,w,F])Y.push(...A[r]),H.push(S[0]*255,S[1]*255,S[2]*255,g5)}for(let[Z,W,V,U]of I.ent){let F=function(r,f,a,t,y,p,Z1){let O=[Z+S*r+T*a,Z+S*f+T*a,Z+S*f+T*t,Z+S*r+T*t],K1=[W+A*r+q*a,W+A*f+q*a,W+A*f+q*t,W+A*r+q*t];G(Math.min(...O),y,Math.min(...K1),Math.max(...O),p,Math.max(...K1),Z1)},T=V===0?1:V===1?-1:0,q=V===3?1:V===4?-1:0,S=q,A=-T,_=$.bounds[1],k=U/2+0.7,j=U>3?2.2:1.6,w=Math.min(I.g-0.25,3.05);if(F(-k,k,-0.4,j,_+w-0.22,_+w,Q),U>3)F(-k+0.15,-k+0.4,j-0.35,j-0.1,_,_+w-0.22,M),F(k-0.4,k-0.15,j-0.35,j-0.1,_,_+w-0.22,M);for(let r=0;r<3;r++)F(-k+0.2-r*0.12,k-0.2+r*0.12,-0.3,0.5+(r+1)*0.32,_-0.02,_+0.38-r*0.12,M)}let C=new g8.BufferGeometry;return C.setAttribute("position",new g8.BufferAttribute(new Float32Array(Y),3)),C.setAttribute("tint",new g8.BufferAttribute(new Uint8Array(H),4,!0)),C.setAttribute("owner",new g8.BufferAttribute(new Uint16Array(Y.length/3).fill(J),1)),C.computeBoundingSphere(),C.computeBoundingBox(),C}import*as v8 from"three";function y5($,J){let X=1/0,N=1/0,I=1/0,Y=-1/0,H=-1/0,Q=-1/0;for(let M=0;M<J.length;M+=3){let G=J[M],C=J[M+1],Z=J[M+2];if(G<X)X=G;if(G>Y)Y=G;if(C<N)N=C;if(C>H)H=C;if(Z<I)I=Z;if(Z>Q)Q=Z}if(!(X<=Y)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new v8.Box3(new v8.Vector3(X,N,I),new v8.Vector3(Y,H,Q)),$.boundingSphere=new v8.Sphere(new v8.Vector3((X+Y)/2,(N+H)/2,(I+Q)/2),Math.hypot(Y-X,H-N,Q-I)/2)}function u5($){let J=1/0,X=1/0,N=1/0,I=-1/0,Y=-1/0,H=-1/0;for(let Q=0;Q<$.length;Q+=3){let M=$[Q],G=$[Q+1],C=$[Q+2];if(M<J)J=M;if(M>I)I=M;if(G<X)X=G;if(G>Y)Y=G;if(C<N)N=C;if(C>H)H=C}return J<=I?new v8.Box3(new v8.Vector3(J,X,N),new v8.Vector3(I,Y,H)):new v8.Box3}import*as t1 from"three";var Z7=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],K7=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],X7=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],Y7=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class V0 extends Error{}var q3=null;function Q7(){if(q3)return q3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};q3=class{constructor(X){this.real=X,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=q3.prototype;for(let X of X7)if(X in $)J[X]=function(...N){this.ops.push(1,X,N)};for(let X of Z7)if(X in $)J[X]=function(...N){if(this.ops.push(1,X,N),this.mirror[X](...N),X==="save")this.stack.push({...this.state});else if(X==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let X of K7)if(X in $)J[X]=function(...N){return this.real[X](...N)};for(let X of Y7)if(X in $)Object.defineProperty(J,X,{get(){return X in this.state?this.state[X]:this.real[X]},set(N){this.state[X]=N,this.ops.push(0,X,N)}});for(let X of Object.getOwnPropertyNames($))if(!(X in J)&&typeof Object.getOwnPropertyDescriptor($,X).value==="function")J[X]=()=>{throw new V0(X)};return q3}var b3=null;function h5($,J,X){let N=Q7();if(!b3){let Y=document.createElement("canvas");Y.width=Y.height=1,b3=Y.getContext("2d")}b3.setTransform($.getTransform());let I=new N($);I.mirror=b3;try{J(I,...X)}catch(Y){if(Y instanceof V0)return null;throw Y}return I.ops}function p5($,J,X,N){let I=X;while(I<J.length){let Y=Math.min(J.length,I+1536);for(;I<Y;I+=3)if(J[I]===0)$[J[I+1]]=J[I+2];else $[J[I+1]](...J[I+2]);if(performance.now()>=N)break}return I}var r8=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-xkxmn6vg.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-yqvtsezy.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-n3nmqw6z.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-96fvzf35.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-2v3wesbz.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-aywcmeym.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-vgafjnt2.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-wmbs6ta9.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-e7bdcc5w.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-dps41tf0.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-3228yvqz.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-8tx77br9.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-2tf5t2zg.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-f8k38kna.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-p79pgmmw.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-cd735cts.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-f46ce4aj.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-85kats1s.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-t5ctf9ja.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-5x0qfngt.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-fywehm4j.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-sb1x2ad7.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-s2q8jmeq.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-s2q8jmeq.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-e3w4g6j6.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-nvp0bfqc.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-maa2czcg.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-6nnaqx0z.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-18banxm8.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-77by9mq8.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-bwk546ed.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-507b9f2z.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-31tf2xsz.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-9gsg9m6k.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-42f7y8za.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-3da0r9g5.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-5hpz7d2e.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-7jav9ykh.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-sxrgne9m.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-fc9ez2rg.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-fc9ez2rg.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-fc9ez2rg.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-fc9ez2rg.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-f8s1rktw.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-t6j4z6r8.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-tg7m16ee.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-tdtr9jn3.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-540w3pze.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-bc6pbftk.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-xqfha6jf.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-bwqxgtpm.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-hdmjsbyg.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-0tr75qeg.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-chh4h4d8.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-797jhp9p.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-6z3j7nb9.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-h1krzmv8.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-x4ydn30k.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-yr35ykfs.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-btjkf6xp.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-mdqp21gn.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-e221nnrj.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-17ezxexh.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-rmmnvb3d.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-nd9cjrdq.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-zfsw53dp.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-nwwad7n7.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-jt2xtkw7.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-qa8jx2fz.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-e4rwmgnx.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-9hebftbs.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-zva0peht.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-495m9s22.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-4s4yx262.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-68t230nr.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-r3javsb5.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-erc9cscn.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-erc9cscn.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-cqma8dta.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-2gasf9kj.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-jm6yshgq.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-9j463ca6.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-qdmetapp.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-mmqtfy1b.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-xe4pvjkr.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-5n12dkwm.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-q1m25q42.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-g6pwczhn.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-fepdq399.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-mbacz5dr.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-h07dv7aw.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-d6qd5cmf.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-rcndt88z.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-0wsa9pb9.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-tn12kz63.js")}],W0=[8000,20000,40000],c5=[[453.4,134.8,7]];function M0($){let J=r8.find((X)=>X.view&&(X.replaces.includes($)||X.place===$||X.clip?.model===$));return J?{tilt:25,...J.view}:null}function m5($={}){let J={...T1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new t1.Vector3(...l5($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new t1.Vector2(0,1)},flood:{value:new t1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new t1.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},X={};if($.fine)X.FINE=1;if($.flat)X.FLAT=1;if($.batch)X.BATCH=1;if($.vine)X.VINE=1;if($.lawn)X.LAWN=1;if($.roofTiles)X.ROOF_TILES=1;return new t1.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??t1.FrontSide,defines:X,vertexShader:`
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
      ${K8}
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
      }`})}var N0=new WeakMap;function d5($){if(N0.has($))return N0.get($);let J=$.image,X=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),N=()=>[1,1,1,1];try{let I=document.createElement("canvas");I.width=I.height=X;let Y=I.getContext("2d",{willReadFrequently:!0});Y.drawImage(J,0,0,X,X);let H=Y.getImageData(0,0,X,X).data,Q=new Float64Array((X+1)*(X+1)*4);for(let C=0;C<X;C++)for(let Z=0;Z<X;Z++)for(let W=0;W<4;W++){let V=((C+1)*(X+1)+Z+1)*4+W;Q[V]=H[(C*X+Z)*4+W]/255+Q[V-4]+Q[V-(X+1)*4]-Q[V-(X+1)*4-4]}let M=(C,Z,W,V,U)=>{let T=(W-C)*(V-Z);for(let q=0;q<4;q++)U[q]+=Q[(V*(X+1)+W)*4+q]-Q[(Z*(X+1)+W)*4+q]-Q[(V*(X+1)+C)*4+q]+Q[(Z*(X+1)+C)*4+q];return T},G=(C,Z)=>{if(Z-C>=1)return[[0,X]];let W=C-Math.floor(C),V=W+(Z-C),U=Math.floor(W*X),T=Math.max(U+1,Math.ceil(V*X));return T<=X?[[U,T]]:[[U,X],[0,T-X]]};N=(C,Z,W,V)=>{let U=[0,0,0,0],T=0;if($.flipY){let q=1-V;V=1-Z,Z=q}for(let[q,S]of G(C,W))for(let[A,_]of G(Z,V))T+=M(q,A,S,_,U);return U.map((q)=>q/Math.max(1,T))}}catch{}return N0.set($,N),N}function B7($,J){let X=[],N=[],I=[],Y=[];$.updateMatrixWorld(!0);let H=new t1.Vector3;return $.traverse((Q)=>{if(!Q.isMesh)return;let M=Q.geometry.index?Q.geometry.toNonIndexed():Q.geometry,G=Q.material.uniforms||{},C=M.attributes.position,Z=M.attributes.color,W=M.attributes.uv,V=G.hasMap?.value>0.5?G.map.value:null,U=V?d5(V):null,T=G.tintColor?.value||{x:1,y:1,z:1},q=G.glow?.value||0,S=G.flood?.value;for(let A=0;A+2<C.count;A+=3){let _=[1,1,1,1];if(U&&W){let k=[W.getX(A),W.getX(A+1),W.getX(A+2)],j=[W.getY(A),W.getY(A+1),W.getY(A+2)];_=U(Math.min(...k),Math.min(...j),Math.max(...k)+0.0001,Math.max(...j)+0.0001)}for(let k=A;k<A+3;k++){H.fromBufferAttribute(C,k).applyMatrix4(Q.matrixWorld),X.push(H.x,H.y,H.z);let j=Z?Z.getX(k):1,w=Z?Z.getY(k):1,F=Z?Z.getZ(k):1;N.push(j*T.x*_[0],w*T.y*_[1],F*T.z*_[2]);let r=S?.x>0?S.x*Math.exp(-Math.max(0,H.y-S.y)/S.z)*(0.3*j*T.x*_[0]+0.59*w*T.y*_[1]+0.11*F*T.z*_[2])*1.1:0;I.push(q*(1-_[3])+r),Y.push(J)}}}),{pos:X,col:N,glow:I,slots:Y}}function l5($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function H7($,J){let X=[],N=0;for(let Z of $){let W=Z.geometry;if(W.index)W=W.toNonIndexed();if(Z.matrix)W=W.clone().applyMatrix4(Z.matrix);if(!W.attributes.normal)W.computeVertexNormals();let V=W.attributes.position.array,U=W.attributes.normal.array,T=W.attributes.uv?.array,q=V.length/3;if(Z.uv){let[S,A,_,k]=Z.uv,j=new Float32Array(q*2);for(let w=0;w<q;w++){let F=T?Math.min(1,Math.max(0,T[2*w])):0.5,r=T?Math.min(1,Math.max(0,T[2*w+1])):0.5;j[2*w]=S+F*_,j[2*w+1]=A+(1-r)*k}T=j}X.push({part:Z,p:V,n:U,uv:T,count:q}),N+=q}let I=new Float32Array(N*3),Y=new Float32Array(N*3),H=new Float32Array(N*3),Q=new Float32Array(N*2),M=0;for(let{part:Z,p:W,n:V,uv:U,count:T}of X){if(I.set(W,M*3),Y.set(V.length===W.length?V:V.subarray(0,W.length),M*3),Z.colors)H.set(Z.colors.length>T*3?Z.colors.slice(0,T*3):Z.colors,M*3);else{let[q,S,A]=l5(Z.color??16777215);for(let _=M*3,k=(M+T)*3;_<k;_+=3)H[_]=q,H[_+1]=S,H[_+2]=A}if(U)Q.set(U.length>T*2?U.subarray(0,T*2):U,M*2);M+=T}let G=new t1.BufferGeometry;G.setAttribute("position",new t1.BufferAttribute(I,3)),G.setAttribute("normal",new t1.BufferAttribute(Y,3)),G.setAttribute("color",new t1.BufferAttribute(H,3)),G.setAttribute("uv",new t1.BufferAttribute(Q,2)),G.computeBoundingSphere(),G.computeBoundingBox();let C=new t1.Mesh(G,J);return C.layers.enable(2),C}function V7($){let J=0;return $.traverse((X)=>{if(X.isMesh){let N=X.geometry;J+=(N.index?N.index.count:N.attributes.position.count)/3}}),J}function h8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let X=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let N of X){for(let I of Object.keys(N.uniforms||{}))if(I==="map"&&N.uniforms.map.value)N.uniforms.map.value.dispose();N.dispose()}})}function o5($,J,X,N,I=()=>{}){let Y=0,H=120,Q=()=>{if(!Y)Y=setTimeout(()=>{Y=0,I()},H)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let M=new t1.Group;M.name="landmarks",$.add(M);let G=new t1.Frustum,C=new t1.Matrix4,Z=[];for(let B of r8){if(!B.load)continue;let D=J.find((l)=>l.campus===B.campus);if(!D)continue;let b=B.replaces.map((l)=>D.models.find((i1)=>i1.id===l)).filter(Boolean);if(B.replaces.length&&!b.length)continue;let V1=B.clip&&D.models.find((l)=>l.id===B.clip.model);if(B.clip&&!V1)continue;if(V1&&!b.length)b.push(V1);let H1=new t1.Box3;if(b.length&&!B.at)for(let l of b)H1.expandByPoint(new t1.Vector3(...l.bounds.slice(0,3))),H1.expandByPoint(new t1.Vector3(...l.bounds.slice(3)));else{let[l,i1]=B.at,k1=X(l,i1),A1=B.radius;H1.set(new t1.Vector3(l-A1,k1-1,i1-A1),new t1.Vector3(l+A1,k1+A1*1.5,i1+A1))}let n=b[0],D1=n?{origin:n.origin,bounds:n.bounds,ground:n.bounds[1],center:{x:(n.bounds[0]+n.bounds[3])/2,z:(n.bounds[2]+n.bounds[5])/2},size:{x:n.bounds[3]-n.bounds[0],y:n.bounds[4]-n.bounds[1],z:n.bounds[5]-n.bounds[2]}}:{origin:[B.at[0],X(...B.at),B.at[1]],bounds:H1.min.toArray().concat(H1.max.toArray()),ground:X(...B.at),center:{x:B.at[0],z:B.at[1]},size:{x:B.radius*2,y:B.radius*1.5,z:B.radius*2}};Z.push({spec:B,region:D,anchor:D1,box:H1,size:H1.getSize(new t1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:Z.length,baked:null})}let W=Math.max(1,Z.length),V=new Uint8Array(W).fill(255),U=new t1.DataTexture(V,W,1,t1.RedFormat,t1.UnsignedByteType);U.needsUpdate=!0;let T=m5({batch:!0,flat:!0,side:t1.DoubleSide,snow:0.8,wet:0.4,hidden:U,hiddenCount:W}),q=new Map,S=!1;function A(B,D){return _(B,D?1:0)}function _(B,D){return j(B,D>=1?255:Math.round(Math.max(0,D)*127))}function k(B,D){return j(B,D<=0?255:D>=1?0:128+Math.round(D*126))}function j(B,D){if(V[B.slot]===D)return!1;return V[B.slot]=D,U.needsUpdate=!0,!0}function w(){for(let B of Z)if(B.target==="far"&&B.shown!=="far"&&(B.shown!==null||!B.hidden)&&a(B))p(B,"far")}let F=260,r=new Set,f=0,a=(B)=>{let D=q.get(B.spec.campus);return Boolean(B.baked&&D?.mesh&&!D.dirty&&D.mesh.parent)};function t(B){let D=r.delete(B);B.fade=null;let b=B.built.get("prev");if(b&&B.shown!=="prev")B.built.delete("prev"),M.remove(b),h8(b),D=!0;for(let[V1,H1]of B.built){let n=V1===B.shown,D1=H1.userData.fade?.value;if(H1.visible!==n||D1&&(D1.x!==0||D1.y!==1))D=!0;H1.visible=n,D1?.set(0,1)}return A(B,B.shown!=="far")||D}function y(B){f=0;for(let D of r){let b=D.fade;b.elapsed=(b.elapsed||0)+(b.last===void 0?0:Math.min(50,Math.max(0,B-b.last))),b.last=B;let V1=Math.min(1,b.elapsed/b.duration);if(V1>=1){if(t(D),D.clipAfter)D.clipAfter=!1,H2(D);if(b.voxels||b.from!=="far"&&b.from!==null)Q();continue}if(b.voxels){let n=b.voxels!=="near";for(let[D1,l]of D.built)if(l.visible=D1===b.to,D1===b.to)l.userData.fade?.value.set(...n?[0,V1]:[1-V1,1]);if(b.to!=="far")A(D,!0);else if(n)k(D,V1);else _(D,1-V1);continue}let H1=b.to==="far"?1-V1:V1;for(let[n,D1]of D.built){let l=n===b.to?!0:n===b.from?!1:null;if(D1.visible=l!==null,l!==null)D1.userData.fade?.value.set(...l===(b.to!=="far")?[0,H1]:[H1,1])}if(b.to==="far"||b.from==="far")_(D,H1);else A(D,!0)}if(N(),r.size)f=requestAnimationFrame(y)}function p(B,D){if(B.fade?.to===D)return;if(B.ahead===D)B.ahead=void 0,m1.delete(B);let b=B.fade?B.fade.to:B.shown;if(b===null&&B.hidden&&V[B.slot]===0&&a(B))b="far";let V1=B.fade?t(B):!1,H1=D==="far"?a(B):B.built.has(D),n=b!==null&&(b==="far"?a(B):B.built.has(b));if(D==="far"&&!H1&&n){if(V1)N();return}if(D==="far"&&!H1&&b===null&&!B.hidden){if(V1)N();return}if(b===null&&H1&&Z1(B,D))return;if(B.shown=D,b===D||!H1||!n){if(t(B)||V1)N();return}if(B.fade={from:b,to:D,start:performance.now(),duration:F},r.add(B),!f)f=requestAnimationFrame(y);if(D!=="far")Q()}function Z1(B,D){if(B.hidden&&(B.spec.replaces.length||B.spec.clip))return!1;let b=B.region.architecture,V1=new Set(B.spec.replaces.map((D1)=>b.level(D1))),H1=!B.spec.replaces.length||B.spec.clip?"none":V1.size===1?[...V1][0]:null;if(!H1){if(B.voxelTries=(B.voxelTries||0)+1,B.voxelTries>4)return!1;for(let D1 of B.spec.replaces)if(b.level(D1)==="near")b.yieldTo(D1);return clearTimeout(B.voxelTimer),B.voxelTimer=setTimeout(()=>{if(B.shown===null&&B.target===D&&!B.fade)p(B,D)},F+80),!0}B.voxelTries=0;let n=F;if(B.spec.clip)B.clipAfter=!0;else{for(let D1 of B.spec.replaces)b.replace(D1,!0,n);B.hidden=!0}if(B.shown=D,B.fade={from:null,to:D,start:performance.now(),duration:n,voxels:H1},r.add(B),!f)f=requestAnimationFrame(y);return Q(),!0}function O(){S=!1;for(let[B,D]of q){if(!D.dirty)continue;D.dirty=!1;let b=Z.filter((U1)=>U1.spec.campus===B&&U1.baked),V1=b.reduce((U1,V2)=>U1+V2.baked.slots.length,0),H1=new Float32Array(V1*3),n=new Float32Array(V1*3),D1=new Float32Array(V1),l=new Float32Array(V1),i1=0;for(let U1 of b)H1.set(U1.baked.pos,i1*3),n.set(U1.baked.col,i1*3),D1.set(U1.baked.glow,i1),l.set(U1.baked.slots,i1),i1+=U1.baked.slots.length;let k1=new t1.BufferGeometry;k1.setAttribute("position",new t1.BufferAttribute(H1,3)),k1.setAttribute("color",new t1.BufferAttribute(n,3)),k1.setAttribute("glowAmount",new t1.BufferAttribute(D1,1)),k1.setAttribute("slot",new t1.BufferAttribute(l,1)),k1.setAttribute("normal",new t1.BufferAttribute(new Float32Array(V1*3),3)),k1.setAttribute("uv",new t1.BufferAttribute(new Float32Array(V1*2),2));let A1=new t1.Box3;for(let U1 of b)A1.union(U1.baked.box);if(k1.boundingBox=A1,k1.boundingSphere=A1.isEmpty()?new t1.Sphere:A1.getBoundingSphere(new t1.Sphere),D.mesh)D.mesh.geometry.dispose(),D.mesh.geometry=k1;else{D.mesh=new t1.Mesh(k1,T),D.mesh.renderOrder=l8,D.mesh.layers.enable(2),D.mesh.userData.batch=B,D.mesh.frustumCulled=!0;let U1=D.mesh;d8(U1,()=>{M.add(U1),w(),Q(),N()})}}w(),Q(),N()}function K1(B,D){let b=B7(D,B.slot);return b.box=u5(b.pos),b.textureSize=c2().textureSize,h8(D),b}function B1(B,D){B.baked=D?K1(B,D):B.prebaked,B.prebaked=null;let b=q.get(B.spec.campus)||{mesh:null,dirty:!1};if(q.set(B.spec.campus,b),b.dirty=!0,!S)S=!0,setTimeout(O,120)}function h(B,D,b=!1){let H1=c2().textureSize,n=[];return n.fade={value:new t1.Vector2(0,1)},{THREE:t1,detail:D,budget:W0[D],anchor:B.anchor,ground:X,textureSize:H1,paints:n,material:(D1)=>m5({fade:n.fade,ground:B.anchor.ground,planSide:Math.min(B.anchor.size.x,B.anchor.size.z),...B.spec.floodlit?{flood:{strength:B.spec.floodlit,base:B.anchor.ground,reach:B.spec.floodReach}}:{},...D1}),merge:H7,dispose:h8,canvas(D1,l,i1){let k1=Math.min(1,H1/Math.max(D1,l)),A1=document.createElement("canvas");A1.width=Math.max(1,Math.round(D1*k1)),A1.height=Math.max(1,Math.round(l*k1));let U1=A1.getContext("2d",b?{willReadFrequently:!0}:void 0);U1.scale(k1,k1);for(let E of[i1].flat())n.push({c:U1,draw:E,args:[D1,l]});let V2=new t1.CanvasTexture(A1);return n.textures=[...n.textures||[],V2],V2.flipY=!1,V2.anisotropy=4,V2.wrapS=V2.wrapT=t1.RepeatWrapping,V2}}}let o=null;function e(B,D,b=!1){let V1=b?"far":D,H1=c2().textureSize,n=B.prebuilt.get(V1);if(n){if(B.prebuilt.delete(V1),n.textureSize===H1)return n.object;h8(n.object)}if(o)return null;try{let D1=h(B,D,b),l=B.module.build(D1);l.userData.fade=D1.paints.fade;let i1=V7(l);if(i1>W0[D])console.warn("Landmark",B.spec.id,"detail",D,"uses",i1,"triangles (budget",W0[D]+")");let k1=[...D1.paints];if(b)for(let A1 of D1.paints.textures||[])k1.push(()=>d5(A1));if(!k1.length)return l;return o={entry:B,key:V1,object:l,steps:k1,textures:D1.paints.textures||[],textureSize:H1,bake:b},null}catch(D1){return console.error("Landmark",B.spec.id,D1),B.failed=Date.now()+60000,null}}function G1(B=8){let D=o,b=performance.now(),V1=b+B;try{do{if(D.ops){if(D.at=p5(D.ops.c,D.ops.list,D.at,V1),D.at<D.ops.list.length)break;D.ops=null;continue}if(performance.now()>Math.max(b+3,V1-5))break;let H1=D.steps.shift();if(typeof H1==="function"){H1();continue}let n=h5(H1.c,H1.draw,H1.args);if(n)D.ops={c:H1.c,list:n},D.at=0;else H1.draw(H1.c,...H1.args)}while((D.steps.length||D.ops)&&performance.now()<V1)}catch(H1){return console.error("Landmark",D.entry.spec.id,H1),D.entry.failed=Date.now()+60000,o=null,h8(D.object),!0}if(D.steps.length||D.ops)return!1;for(let H1 of D.textures)H1.needsUpdate=!0;return o=null,D.entry.prebuilt.set(D.key,{object:D.object,textureSize:D.textureSize}),!0}let j1=(B)=>B.prebaked?.textureSize===c2().textureSize,b1=(B,D,b)=>{let V1=c2().textureSize;if(b)return B.baked?.textureSize===V1;return(B.pending.get(D)||B.built.get(D))?.userData.textureSize===V1};function h1(B,D,b){let V1=b?"far":D;if(B.target=V1,B.shown===V1&&b1(B,D,b))return;if(b){if(!b1(B,0,!0))if(j1(B))B1(B,null);else{let H1=e(B,0,!0);if(!H1)return;B1(B,H1)}p(B,"far")}else if(!b1(B,D,!1)){let H1=e(B,D);if(!H1)return;if(N2(B,D,H1),B.shown===null&&!B.baked)return;if(B.shown===null)p(B,"far")}else if(B.built.has(D))p(B,D);H2(B)}function N2(B,D,b,V1=!1){b.userData.textureSize=c2().textureSize,b.name=B.spec.id,b.traverse((H1)=>{if(H1.isMesh){if(!H1.userData.noShadow)H1.layers.enable(2);if(H1.userData.landmark=B,!H1.material.transparent)H1.renderOrder=l8}}),B.pending.set(D,b),d8(b,()=>{if(B.pending.get(D)!==b){h8(b);return}B.pending.delete(D);let H1=B.built.get(D);if(H1&&B.target!==D&&(B.shown===D||B.fade?.from===D||B.fade?.to===D)){h8(b);return}if(H1){if(B.fade)t(B);if(B.shown===D&&B.target===D){let n=B.built.get("prev");if(n)M.remove(n),h8(n);B.built.set("prev",H1),B.shown="prev"}else M.remove(H1),h8(H1)}if(B.built.set(D,b),b.visible=!1,M.add(b),V1&&B.target!==D){B.ahead=D,m1.add(B);return}if(B.target===D){if(H1&&B.shown===D)B.shown=null;p(B,D),H2(B)}Q(),N()})}function H2(B){if(B.hidden||B.shown===null||B.clipAfter)return;B.hidden=!0;for(let D of B.spec.replaces)B.region.architecture.replace(D,!0);if(B.spec.clip){let D=B.anchor.ground;B.clipBoxes??=B.spec.clip.boxes.map(([b,V1,H1,n,D1,l])=>[b,V1+D,H1,n,D1+D,l]),B.region.architecture.clip(B.spec.clip.model,B.clipBoxes,!0)}Q()}let E2=new Map,p1=0,I1=!1,g=0,q1=250,S1=new t1.Matrix4,z1=0,Z2=()=>I1&&performance.now()-g<q1,X2=globalThis.requestIdleCallback?(B)=>requestIdleCallback(B,{timeout:250}):(B)=>setTimeout(B,30);function Q1(B){if(p1=0,o){let b=!Z2()&&B?.timeRemaining?Math.min(40,Math.max(8,B.timeRemaining())):8;if(G1(b)){if(K2)Q2(...K2)}if(!p1&&(o||E2.size||!o1))p1=X2(Q1);return}let D=null;for(let[b,V1]of E2)if(!D||V1.priority>D[1].priority)D=[b,V1];if(!D){if(Z2()){p1=setTimeout(Q1,Math.max(40,q1-(performance.now()-g)));return}if(X1())p1=X2(Q1);return}if(Z2()&&!D[0].prebuilt.has(D[1].far?"far":D[1].detail)&&!b1(D[0],D[1].detail,D[1].far)&&!(D[1].far&&j1(D[0]))){p1=setTimeout(Q1,Math.max(40,q1-(performance.now()-g)));return}if(E2.delete(D[0]),h1(D[0],D[1].detail,D[1].far),E2.size||o||!o1)p1=X2(Q1)}let m1=new Set,o1=!1,n1=!1,M2=new t1.Ray,s=new t1.Vector3;function X1(){if(o1||!K2||o)return!1;let B=c2(),D=B.textureSize,b=B.landmarkAhead??0,V1=Math.min(B.landmarkDetail,1),H1=K2[0];M2.origin.setFromMatrixPosition(H1.matrixWorld),H1.getWorldDirection(M2.direction);let n=Z.filter((U1)=>!(Date.now()<U1.failed)&&!U1.loading).map((U1)=>[Math.sqrt(M2.distanceSqToPoint(U1.box.getCenter(s))),U1]),D1=n.sort((U1,V2)=>U1[0]-V2[0]).map((U1)=>U1[1]),l=n.map(([U1,V2])=>[U1/Math.max(V2.size,1),V2]).sort((U1,V2)=>U1[0]-V2[0]).slice(0,b).map((U1)=>U1[1]);if(m1.size>b){let U1=null,V2=-1;for(let E of m1){let z=E.ahead;if(l.includes(E)||E.target===z||E.shown===z||E.fade?.to===z||E.fade?.from===z)continue;let u=M2.distanceSqToPoint(E.box.getCenter(s));if(u>V2)V2=u,U1=E}if(U1){let E=U1.built.get(U1.ahead);if(E)M.remove(E),h8(E),U1.built.delete(U1.ahead);U1.ahead=void 0,m1.delete(U1)}}let i1=D1.find((U1)=>U1.baked?.textureSize!==D&&U1.prebaked?.textureSize!==D),k1=l.find((U1)=>!U1.built.has(V1)&&!U1.pending.has(V1));n1=!n1;let A1=k1&&(n1||!i1)?k1:i1;if(A1){if(!A1.module)return A1.loading=!0,A1.spec.load().then((U1)=>{if(A1.module=U1.default,A1.loading=!1,!p1)p1=X2(Q1)}).catch((U1)=>{A1.loading=!1,A1.failed=Date.now()+30000,console.warn("Landmark module",A1.spec.id,U1)}),!0;if(A1===i1){let U1=e(A1,0,!0);if(U1)A1.prebaked=K1(A1,U1)}else{let U1=e(A1,V1);if(U1)N2(A1,V1,U1,!0)}return!0}return o1=!0,!1}function F1(B,D,b,V1){if(b1(B,D,b)||b&&j1(B)){E2.delete(B),h1(B,D,b);return}if(B.shown===null&&B.hidden&&!B.fade){let H1=[...B.built.keys()].filter((D1)=>D1!=="prev").sort((D1,l)=>Math.abs(D1-D)-Math.abs(l-D)),n=b&&a(B)?"far":H1.length?H1[0]:a(B)?"far":null;if(n!==null)B.target=n,p(B,n)}if(E2.set(B,{detail:D,far:b,priority:V1}),!p1)p1=X2(Q1)}function y1(B){if(B.shown===null)return;B.target=null;let D=r.delete(B);B.fade=null;for(let b of B.built.values())D||=b.visible,b.visible=!1,b.userData.fade?.value.set(0,1);if(B.baked)D=A(B,!1)||D;if(B.shown=null,D)N()}let K2=null;function Q2(B,D,b){if(K2=[B,D,b],!S1.equals(B.matrixWorld)||B.zoom!==z1)S1.copy(B.matrixWorld),z1=B.zoom,g=performance.now(),o1=!1;C.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),G.setFromProjectionMatrix(C);let V1=c2();for(let H1 of Z){if(!G.intersectsBox(H1.box)){E2.delete(H1),y1(H1);continue}let n=H1.size*D.clientHeight/b,D1=H1.target??H1.shown,l=D1!==null&&D1!=="far",i1=n<=(l?138.5:140),k1=Math.min(V1.landmarkDetail,n>(D1===2?515:520)?2:n>(l?138.5:140)?1:0);if(H1.module){F1(H1,k1,i1,n);continue}if(H1.loading||Date.now()<H1.failed)continue;H1.loading=!0,H1.spec.load().then((A1)=>{if(H1.module=A1.default,H1.loading=!1,K2)Q2(...K2)}).catch((A1)=>{H1.loading=!1,H1.failed=Date.now()+30000,console.warn("Landmark module",H1.spec.id,A1)})}if(!p1&&!o1)p1=X2(Q1)}B8(()=>{let B=c2();o1=!1;for(let D of Z){for(let[b,V1]of D.built)if(b>B.landmarkDetail){if(M.remove(V1),h8(V1),D.built.delete(b),D.shown===b)D.shown=null}for(let b of D.pending.keys())if(b>B.landmarkDetail)D.pending.delete(b)}if(K2)Q2(...K2)});let J2=new WeakMap;return{update:Q2,motion(B){if(I1=B,!B&&!p1&&(E2.size||o||!o1))p1=X2(Q1)},bakes(){let B=0,D=new Set,b=[];for(let V1 of m1){let H1=B;V1.built.get(V1.ahead)?.traverse((n)=>{if(!n.isMesh)return;if(!D.has(n.geometry)){D.add(n.geometry);for(let l of Object.values(n.geometry.attributes))B+=l.array.byteLength;B+=n.geometry.index?.array.byteLength||0}let D1=n.material.uniforms?.map?.value;if(D1?.image&&!D.has(D1))D.add(D1),B+=D1.image.width*D1.image.height*4}),b.push(V1.spec.id+":"+((B-H1)/1e6).toFixed(1))}return{done:o1,ahead:m1.size,aheadMB:+(B/1e6).toFixed(1),list:b.join(" "),prebaked:Z.filter((V1)=>V1.prebaked).length,baked:Z.filter((V1)=>V1.baked).length,total:Z.length,queued:E2.size,painting:Boolean(o)}},state(){let B=K2;if(!B)return[];return Z.filter((D)=>G.intersectsBox(D.box)).map((D)=>({id:D.spec.id,shown:D.shown,pixels:Math.round(D.size*B[1].clientHeight/B[2]),queued:E2.has(D),built:[...D.built.keys()],painting:o?.entry===D,hidden:D.hidden,batch:V[D.slot],fade:D.fade&&[D.fade.from,D.fade.to,D.fade.voxels||""].join(">"),levels:D.spec.replaces.map((b)=>D.region.architecture.level?.(b)).join(","),target:D.target,prebaked:Boolean(D.prebaked)}))},top(B){let D=Z.find((V1)=>V1.spec.place===B||V1.spec.replaces.includes(B)||V1.spec.clip?.model===B),b=D&&[...D.built.values()].find((V1)=>V1.visible);if(!b)return null;if(!J2.has(b))J2.set(b,new t1.Box3().setFromObject(b).max.y);return J2.get(b)},pick(B){let D=B.intersectObjects(M.children.filter((b)=>b.visible),!0);for(let b of D){let V1=b.object.userData.landmark;if(b.object.userData.batch){if(V1=Z[b.object.geometry.attributes.slot.getX(b.face.a)],!V1||V[V1.slot])continue}if(!V1)continue;let H1=V1.spec.place||V1.spec.replaces[0]||V1.spec.clip?.model;if(H1)return{id:H1,distance:b.distance}}},group:M}}import*as W2 from"three";var n5=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var U0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],A3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],i5=800,f3=l8+0.25,s5=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),q8={...T1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},y3=1.3,r5=Math.log(1.15),G0=`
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
${K8}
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
}`;async function N7($){let J=await s2("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function M7($,J,X){let N=J.templates[X],Y=N.vertexCount,H=N.vertexOffset*16,Q=new DataView($),M=new Float32Array(Y*3),G=new Int8Array(Y*3),C=new Uint16Array(Y*2),Z=new Uint8Array(Y),W=new Uint8Array(Y),V=new Uint8Array(Y);for(let T=0;T<Y;T++){let q=H+T*16;for(let S=0;S<3;S++)M[3*T+S]=Q.getInt16(q+2*S,!0)/64,G[3*T+S]=Q.getInt8(q+6+S);Z[T]=Q.getUint8(q+9),C[2*T]=Q.getUint16(q+10,!0),C[2*T+1]=Q.getUint16(q+12,!0),W[T]=Q.getUint8(q+14),V[T]=Q.getUint8(q+15)}let U=new W2.BufferGeometry;return U.setAttribute("position",new W2.BufferAttribute(M,3)),U.setAttribute("normal",new W2.BufferAttribute(G,3,!0)),U.setAttribute("uv",new W2.BufferAttribute(C,2,!0)),U.setAttribute("kind",new W2.BufferAttribute(Z,1)),U.setAttribute("drop",new W2.BufferAttribute(W,1)),U.setAttribute("ao",new W2.BufferAttribute(V,1)),U.setIndex(new W2.BufferAttribute(new Uint16Array($,J.vertexBytes+N.indexOffset*2,N.indexCount),1)),U}function U7($){let J=$.attributes.kind.array,X=$.attributes.position.array,N=$.index.array,I=[],Y=[];for(let V=0;V<J.length;V++)if(J[V]===2)Y.push(V);for(let V=0;V<N.length;V+=3)if(J[N[V]]===4)I.push(N[V],N[V+1],N[V+2]);if(Y.length<8)return null;let H=0,Q=0,M=Y[0],G=Y[0];for(let V of Y){if(H+=X[V*3],Q+=X[V*3+2],X[V*3+1]>X[M*3+1])M=V;if(X[V*3+1]<X[G*3+1])G=V}H/=Y.length,Q/=Y.length;let C=[,,,,,,].fill(-1),Z=[,,,,,,].fill(-1);for(let V of Y){if(V===M||V===G)continue;let U=X[V*3]-H,T=X[V*3+2]-Q,q=U*U+T*T,S=Math.floor((Math.atan2(T,U)/Math.PI+1)*3)%6;if(q>Z[S])Z[S]=q,C[S]=V}let W=C.filter((V)=>V>=0);if(W.length<3)return null;for(let V=0;V<W.length;V++){let U=W[V],T=W[(V+1)%W.length];I.push(M,U,T,G,T,U)}return I}function G7($,J,X){let Y=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],H=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],Q=[150,170,230,230,170,150],M=[0.5,0.75,0.5,0.6666666666666666],G=[],C=[],Z=[],W=[],V=[],U=[],T=[],q=[];for(let _ of $){let k=0,j=Math.abs(Math.sin(_[0][0]*12.9898+_[0][1]*78.233)*43758.5453)%1;for(let w=0;w<_.length;w++){let[F,r]=_[w],[f,a]=_[Math.max(0,w-1)],[t,y]=_[Math.min(_.length-1,w+1)],p=t-f,Z1=y-a,O=Math.hypot(p,Z1)||1;if(p/=O,Z1/=O,w)k+=Math.hypot(F-f,r-a);let K1=Z1,B1=-p,h=J(F,r),o=M[0]+(M[1]-M[0])*Math.abs(k/4%2-1),e=G.length/3;if(Y.forEach(([G1,j1],b1)=>{G.push(F+K1*G1,h+j1,r+B1*G1),C.push(Math.round(K1*H[b1][0]*127),Math.round(H[b1][1]*127),Math.round(B1*H[b1][0]*127)),Z.push(Math.round(o*65535),Math.round((M[2]+(M[3]-M[2])*b1/5)*65535)),W.push(2),V.push(0),U.push(Q[b1]),T.push(6,j,1)}),w)for(let G1=0;G1<5;G1++){let j1=e-6+G1,b1=e+G1;q.push(j1,b1,j1+1,j1+1,b1,b1+1)}}}let S=new W2.BufferGeometry;S.setAttribute("position",new W2.BufferAttribute(new Float32Array(G),3)),S.setAttribute("normal",new W2.BufferAttribute(new Int8Array(C),3,!0)),S.setAttribute("uv",new W2.BufferAttribute(new Uint16Array(Z),2,!0)),S.setAttribute("kind",new W2.BufferAttribute(new Uint8Array(W),1)),S.setAttribute("drop",new W2.BufferAttribute(new Uint8Array(V),1)),S.setAttribute("ao",new W2.BufferAttribute(new Uint8Array(U),1)),S.setAttribute("treeInfo",new W2.BufferAttribute(new Float32Array(T),3)),S.setIndex(new W2.BufferAttribute(new Uint32Array(q),1)),S.computeBoundingSphere();let A=new W2.Mesh(S,X);return A.renderOrder=f3,A.layers.enable(3),A}function I0($,J,X,N,I,Y,H=new Set,Q=[]){let M=new W2.Group;$.add(M);let G=new Set(n5.map(([s,X1])=>s+","+X1)),C=(s)=>c5.some(([X1,F1,y1])=>(s[1]-X1)**2+(s[2]-F1)**2<y1*y1),Z=[],W=[];J.forEach((s,X1)=>{if(!G.has(s[1]+","+s[2])&&!C(s)&&!H.has(s))Z.push(s),W.push(Number(I[X1])||0)});let V=new Uint8Array(Z.length),U=new Uint8Array(Z.length),T=new W2.ShaderMaterial({uniforms:q8,vertexShader:G0,fragmentShader:D0,side:W2.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:W2.EqualDepth,depthWrite:!1}),q=new W2.ShaderMaterial({uniforms:q8,vertexShader:G0,fragmentShader:D0,side:W2.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),S=new W2.ShaderMaterial({uniforms:q8,vertexShader:G0,fragmentShader:D0,side:W2.DoubleSide}),A=new W2.Object3D,_=new Map,k=new Map,j=!1,w,F=A3[c2().treeDetail]||A3[2],r=[],f=!1,a=null,t=0,y=null,p=!1,Z1=()=>!c2().treeDetail;q8.treeClumps.value=Z1()?0:1;let O=new Set,K1=0,B1=0,h=0,o=0,e=new Map,G1=new Float32Array(Z.length),j1=(s)=>Math.abs(Math.round(s[1]*7+s[2]*13))%2,b1=(s)=>Math.abs(Math.sin(s[1]*12.9898+s[2]*78.233)*43758.5453)%1,h1=(s)=>{let[,X1,F1,y1]=s;return A.position.set(X1,N(X1,F1),F1),A.rotation.set(0,Math.abs(X1*19+F1*37)%6.28,0),A.scale.setScalar(y1),A.updateMatrix(),A.matrix};function N2(s){let X1=W[s];return X1===1?5:X1===2?7:X1===3?4:X1===4?2:X1===5?9:0}let H2=S8.then(()=>Promise.all([N7("trees-species.bin.gz"),s2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((s)=>s.ok?s.json():null).catch(()=>null),j8(()=>Q8("art/3d/tree-atlas.webp")),c8()])).then(([s,X1,F1,y1])=>{y1.flipY=!1,y1.anisotropy=4,y1.generateMipmaps=!0,y1.minFilter=W2.LinearMipmapLinearFilter,q8.treeAtlas.value=y1,q8.treeBark.value=X1.barkCells.map((n)=>new W2.Vector4(...n));let K2=new Map;J.forEach((n,D1)=>K2.set(n,D1)),Z.forEach((n,D1)=>{let l=F1?.species?.[K2.get(n)];V[D1]=l===void 0?N2(D1):parseInt(l,36),U[D1]=F1?.paint?.[K2.get(n)]==="1"?16:0;let i1=F1?.scale?.[K2.get(n)];if(i1)Z[D1]=[n[0],n[1],n[2],i1]});let Q2=Z.map((n)=>n[3]).sort((n,D1)=>n-D1),J2=Q2[Q2.length>>1]||1;Z.forEach((n,D1)=>{let l=Math.abs(Math.sin(n[1]*39.3468+n[2]*11.135)*24634.6345)%1;G1[D1]=Math.min(1.1,Math.max(0.93,Math.sqrt(n[3]/J2)))*(0.97+0.15*l)});let B=new Map,D=(n)=>{if(!B.has(n))B.set(n,M7(s,X1,n));return B.get(n)},b=(n,D1)=>{let l=0,i1=0,k1=0,A1=n.map((d1)=>{let N1=D(U0[V[d1]]+(D1?"-farlow-":"-far-")+j1(Z[d1]));return l+=N1.attributes.position.count,i1+=N1.index.count,N1.userData.coarse??=U7(N1)||Array.from(N1.index.array),k1+=N1.userData.coarse.length,N1}),U1=new Float32Array(l*3),V2=new Int8Array(l*3),E=new Uint16Array(l*2),z=new Uint8Array(l),u=new Uint8Array(l),L=new Uint8Array(l),v=new Float32Array(l*3),W1=new Uint32Array(i1),L1=new Uint32Array(k1),$1=new Map,c=0,R1=0,M1=0;n.forEach((d1,N1)=>{let s1=A1[N1],P2=s1.attributes.position.count,g1=h1(Z[d1]).elements,I2=s1.attributes.position.array,F2=s1.attributes.normal.array,D2=V[d1],k2=b1(Z[d1]);for(let r1=0,e1=3*c;r1<P2;r1++,e1+=3){let g2=I2[3*r1],d2=I2[3*r1+1],H8=I2[3*r1+2];U1[e1]=g1[0]*g2+g1[4]*d2+g1[8]*H8+g1[12],U1[e1+1]=g1[1]*g2+g1[5]*d2+g1[9]*H8+g1[13],U1[e1+2]=g1[2]*g2+g1[6]*d2+g1[10]*H8+g1[14];let x2=F2[3*r1],y2=F2[3*r1+1],f2=F2[3*r1+2],U8=g1[0]*x2+g1[4]*y2+g1[8]*f2,z8=g1[1]*x2+g1[5]*y2+g1[9]*f2,Y1=g1[2]*x2+g1[6]*y2+g1[10]*f2,_1=127/(Math.hypot(U8,z8,Y1)||1);V2[e1]=Math.round(U8*_1),V2[e1+1]=Math.round(z8*_1),V2[e1+2]=Math.round(Y1*_1),v[e1]=D2,v[e1+1]=k2,v[e1+2]=1}E.set(s1.attributes.uv.array,c*2),z.set(s1.attributes.kind.array,c),u.set(s1.attributes.drop.array,c),L.set(s1.attributes.ao.array,c);for(let r1=0;r1<s1.index.count;r1++)W1[R1+r1]=s1.index.array[r1]+c;for(let r1 of s1.userData.coarse)L1[M1++]=r1+c;$1.set(d1,{start:c,count:P2,template:s1}),c+=P2,R1+=s1.index.count});let w1=new W2.BufferGeometry;w1.setAttribute("position",new W2.BufferAttribute(U1,3)),w1.setAttribute("normal",new W2.BufferAttribute(V2,3,!0)),w1.setAttribute("uv",new W2.BufferAttribute(E,2,!0)),w1.setAttribute("kind",new W2.BufferAttribute(z,1)),w1.setAttribute("drop",new W2.BufferAttribute(u,1)),w1.setAttribute("ao",new W2.BufferAttribute(L,1)),w1.setAttribute("treeInfo",new W2.BufferAttribute(v,3)),w1.setIndex(new W2.BufferAttribute(W1,1));let C1=new W2.Mesh(w1,S);C1.renderOrder=f3,C1.layers.enable(3),C1.userData.full=w1.index,C1.userData.coarse=new W2.BufferAttribute(L1,1),w1.computeBoundingSphere();for(let d1 of $1.values())d1.mesh=C1;return{mesh:C1,refs:$1}},V1=()=>{let n=new Map;return Z.forEach((D1,l)=>{let i1=[Math.floor(D1[1]/i5),Math.floor(D1[2]/i5)].join("/");if(!n.has(i1))n.set(i1,[]);n.get(i1).push(l)}),[...n.values()]},H1=(n,D1)=>{for(let l of r)M.remove(l),l.geometry.dispose();r=[],_.clear(),f=D1,a=null;for(let{mesh:l,refs:i1}of n){if(p)l.geometry.setIndex(l.userData.coarse);M.add(l),r.push(l);for(let[k1,A1]of i1)_.set(k1,A1)}for(let l of I1)E2(l,!1);for(let l of O)if(e.has(l))Z2(l,e.get(l));else E2(l,!1)};if(y=(n,D1=!1)=>{let l=++t,i1=V1();if(!D1){H1(i1.map((U1)=>b(U1,n)),n);return}let k1=[];a=n;let A1=()=>{if(l!==t){for(let U1 of k1)U1.mesh.geometry.dispose();return}if(k1.push(b(i1[k1.length],n)),k1.length<i1.length){s5(A1);return}H1(k1,n),X()};s5(A1)},y(Z1()),Q.length)M.add(G7(Q,N,S));for(let n of U0)for(let D1 of[0,1]){let l=n+"-near-"+D1,i1=D(l).clone();i1.setAttribute("treeInfo",new W2.InstancedBufferAttribute(new Float32Array(Math.max(3*A3[2].count,F.count)*3),3));let k1=new W2.InstancedMesh(i1,T,Math.max(3*A3[2].count,F.count));k1.renderOrder=f3,k1.layers.enable(3),k1.count=0,k1.frustumCulled=!1;let A1=new W2.InstancedMesh(i1,q,k1.instanceMatrix.count);A1.instanceMatrix=k1.instanceMatrix,A1.renderOrder=f3-0.01,A1.layers.enable(3),A1.count=0,A1.visible=!1,A1.frustumCulled=!1,k1.userData.pre=A1,M.add(A1,k1),k.set(l,k1)}if(j=!0,X(),Y?.(),p1)q1(p1);if(w)X2(...w)}).catch((s)=>console.warn("Trees",s));function E2(s,X1){let{mesh:F1,start:y1,count:K2}=_.get(s),Q2=F1.geometry.attributes.kind,J2=_.get(s).kinds??=Q2.array.slice(y1,y1+K2);if(X1)Q2.array.set(J2,y1);else Q2.array.fill(9,y1,y1+K2);Q2.addUpdateRange(y1,K2),Q2.needsUpdate=!0}let p1=null,I1=new Set,g=(s)=>{let X1=s[1]-p1.x,F1=s[2]-p1.z,y1=X1*p1.dx+F1*p1.dz;return y1>-(p1.back??p1.r)&&y1<p1.length&&Math.abs(X1*p1.dz-F1*p1.dx)<p1.r+3.4*s[3]};function q1(s){if(p1=s,!j)return;for(let X1 of I1)if(!O.has(X1))E2(X1,!0);if(I1=new Set,p1)Z.forEach((X1,F1)=>{if(g(X1)){if(I1.add(F1),!O.has(F1))E2(F1,!1)}});if(K1=0,w)X2(...w);X()}let S1=(s)=>Math.max(1,Math.round(F.span*G1[s])),z1=1.24;function Z2(s,X1){let{mesh:F1,start:y1,count:K2}=_.get(s),Q2=F1.geometry.attributes.treeInfo,J2=X1?-X1:1;for(let B=y1;B<y1+K2;B++)Q2.array[3*B+2]=J2;Q2.addUpdateRange(3*y1,3*K2),Q2.needsUpdate=!0}function X2(s,X1,F1=w?.[2]){if(w=[s.clone(),X1,F1],!j)return;let{flat:y1,radius:K2}=F,Q2=F1?Math.sin(F1.azimuth):0,J2=F1?Math.cos(F1.azimuth):0,B=F1?Math.sin(F1.pitch):1,D=F1?Math.cos(F1.pitch):0,b=F1&&!y1?(L)=>{let v=L[1]-s.x,W1=L[2]-s.z;return Math.hypot(v*J2-W1*Q2,(v*Q2+W1*J2)*B-5.5*L[3]*D)}:(L)=>Math.hypot(L[1]-s.x,L[2]-s.z),V1=12+0.2*X1,H1=X1*(F1?.aspect||1)/2,n=X1/2,D1=F1&&!y1?(L)=>{let v=L[1]-s.x,W1=L[2]-s.z;return Math.max(0,Math.abs(v*J2-W1*Q2)-H1,Math.abs((v*Q2+W1*J2)*B-5.5*L[3]*D)-n)}:()=>0,l=F.span*z1*y3,i1=y1?()=>X1<=F.span:(L)=>X1<l*(O.has(L)?1.5:1.25),k1=F1?.aspect||1,A1=F1&&!y1?(L)=>{let v=L[1]-s.x,W1=L[2]-s.z;return Math.max(Math.abs(v*J2-W1*Q2)/k1,Math.abs((v*Q2+W1*J2)*B-5.5*L[3]*D))}:b,U1=Z.map((L,v)=>[y1?b(L):A1(L),v,D1(L)]).filter(([L,v,W1])=>!I1.has(v)&&i1(v)&&(!y1||L<K2)&&W1<(O.has(v)?2*V1:V1)).sort((L,v)=>O.has(v[1])-O.has(L[1])||L[0]-v[0]),V2=U1.filter((L)=>L[2]===0);h=V2.length,U1.length=Math.min(U1.length,3*F.count);let E=(L)=>(L[1]-s.x)*Q2+(L[2]-s.z)*J2;U1.sort(F1&&!y1?(L,v)=>E(Z[v[1]])-E(Z[L[1]]):(L,v)=>L[0]-v[0]);let z=new Set(U1.map(([,L])=>L));if(!y1){let L=Math.exp(Math.round(Math.log(X1)/r5)*r5),v=q8.treeShadowSpan.value;if(L!==v){let W1=(L1)=>[...e.values()].some(($1)=>L1>$1&&L1<$1*y3);if(q8.treeShadowSpan.value=L,W1(v)||W1(L))B1++,X()}}if(Math.abs(X1-K1)<K1*0.12&&z.size===O.size&&[...z].every((L)=>O.has(L)))return;for(let L of O)if(!z.has(L)){if(e.has(L))Z2(L,0),e.delete(L);E2(L,!I1.has(L))}for(let L of k.values())L.count=0,L.visible=!1;let u=new Set;for(let[L,v]of U1){let W1=Z[v],L1=k.get(U0[V[v]]+"-near-"+j1(W1)),$1=L1.geometry.attributes.treeInfo;if(L1.count>=L1.instanceMatrix.count)continue;let c=F.detail;if(y1){if(!O.has(v))E2(v,!1)}else{let R1=S1(v),M1=O.has(v)?e.get(v):void 0,w1=Math.max(1,Math.floor(X1/y3)),C1=M1??R1;if(M1===void 0&&w1<R1&&K1>0)C1=w1,Q1.add(v);if(e.get(v)!==C1)Z2(v,C1),e.set(v,C1);c+=2+C1,m1.set(v,[L1,L1.count])}L1.visible=!0,u.add(v),$1.setXYZ(L1.count,V[v]+U[v],b1(W1),c),$1.needsUpdate=!0,L1.setMatrixAt(L1.count++,h1(W1)),L1.instanceMatrix.needsUpdate=!0}for(let L of O)if(!u.has(L)&&z.has(L)){if(e.has(L))Z2(L,0),e.delete(L);E2(L,!0)}for(let L of k.values())L.userData.pre.count=L.count,L.userData.pre.visible=L.visible;if(o=V2.filter((L)=>!u.has(L[1])).length,O=u,K1=X1,B1++,X(),Q1.size&&!n1)n1=setTimeout(M2,o1)}let Q1=new Set,m1=new Map,o1=60,n1=0;function M2(){n1=0;let s=w?.[1];for(let X1 of Q1){let F1=m1.get(X1);if(!O.has(X1)||!F1||!s){Q1.delete(X1);continue}let y1=S1(X1),K2=e.get(X1)??y1,Q2=K2>=s?y1:Math.min(y1,Math.max(K2+1,Math.round(K2*1.04)));if(Q2>=y1)Q2=y1,Q1.delete(X1);Z2(X1,Q2),e.set(X1,Q2);let[J2,B]=F1,D=J2.geometry.attributes.treeInfo;D.setZ(B,F.detail+2+Q2),D.needsUpdate=!0}if(Q1.size)n1=setTimeout(M2,o1);else B1++;X()}if(B8((s,X1)=>{F=A3[X1.treeDetail]||A3[2],K1=0,q8.treeClumps.value=X1.treeDetail>0?1:0;let F1=!X1.treeDetail;if(y){if(F1===f)t++,a=null;else if(F1!==a)y(F1,!0)}if(w)X2(...w)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:q8,stats:()=>({kept:Z.length,shown:O.size,wanted:h,hullIn:o,rising:Q1.size,fading:e.size,shadowSpan:q8.treeShadowSpan.value,c:[...e.values()].sort((s,X1)=>s-X1)})};return{group:M,update:X2,get version(){return B1},loaded:H2.then(()=>{},()=>{}),coarse(s){if(s===p)return;p=s;for(let X1 of r)X1.geometry.setIndex(s?X1.userData.coarse:X1.userData.full)},cut(s){if(s!==p1&&(s||p1))q1(s)},season(s,X1){if(X1!==void 0)q8.treeDay.value=X1},renderShadow(s,X1,F1){if(!j)return;let y1=F1.layers.mask,K2=X1.background,Q2=s.autoClear;q8.treeDepth.value=1,F1.layers.set(3),X1.background=null,s.autoClear=!1,s.render(X1,F1),q8.treeDepth.value=0,F1.layers.mask=y1,X1.background=K2,s.autoClear=Q2}}}var a5=()=>X8.tier!=="low",D7="2",u3=new Map;function I7($,J){if(!u3.has($))u3.set($,s2($+"facade-layout.json"+t5(J),{tries:3}).catch((X)=>{throw u3.delete($),X}));return u3.get($)}var t5=($)=>($?$+"&":"?")+"atlas="+D7;async function _0($,J,X,N){let I=["colour"+X,"mask"+X,...$.includes("tsinghua")?[]:["sky"]],[Y,...H]=await Promise.all([I7($,J),...I.map((Q)=>j8(()=>Q8($+"facade-"+Q+".webp"+t5(J),{priority:N}),{tries:3}))]);for(let Q of H)Q.anisotropy=4;return{textures:H,layout:Y}}var e5="orbit-worker.js?v=overview11";async function A0($,J){let X=globalThis.campusWorkers?.pop()||null;if(!X&&typeof Worker==="function")X=new Worker(e5),X.onerror=(Z)=>{Z.preventDefault?.(),X.failed=!0};let N=await J,I=N.geometryRevision?"?v="+encodeURIComponent(N.geometryRevision):"",Y=$+"campus.bin.gz"+I,H=()=>s2(Y,{read:"blob",options:{cache:"reload"},tries:3}),Q=N3($+"campus-first.bin.gz"),M=s2(Q||Y,{read:"blob",fetcher:N8}).then((Z)=>({blob:Z}),(Z)=>({error:Z}));return{catalog:N,geometry:M,appearance:()=>_0($,I,"-preview").then((Z)=>({atlas:Z,full:!1}),()=>_0($,I,"").then((Z)=>({atlas:Z,full:!0}))).catch((Z)=>{return console.warn("Building appearance",$,Z),null}),revision:I,reload:H,full:Q?()=>s2(Y,{read:"blob",tries:3}):null,worker:X}}function _7($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function O0($,J,X,N,I,Y,H,Q,M=()=>""){let{catalog:G,revision:C}=J,Z=G.models,W=z5($,G,H,Y,X),V=new Uint8Array(Z.length),U=new P1.DataTexture(V,Z.length,1,P1.RedFormat,P1.UnsignedByteType);U.needsUpdate=!0;let T=new P1.TextureLoader,q=()=>X8.tier==="low"?1:4,S=T.load("art/3d/materials-preview.webp",X);S.anisotropy=q();let A=new P1.DataTexture(Uint8Array.from(Z.flatMap((P)=>[$0[P.id]||0,Math.round(255*_7(M(P.id)))])),Z.length,1,P1.RGFormat);A.needsUpdate=!0;let _=(P)=>Z.flatMap((x)=>x[P]?[...x[P].map((d)=>Math.min(255,Math.round(d*128))),255]:[0,0,0,0]),k=Z.flatMap((P)=>P.roofSw!==void 0?[P.roofSw,0,0,255]:[0,0,0,0]),j=new P1.DataTexture(Uint8Array.from([..._("tone"),..._("roofTone"),...k]),Z.length,3,P1.RGBAFormat);j.needsUpdate=!0;let w=!1,F=!1,r=Z.some((P)=>$0[P.id]),f={...Y,...D5,...v5(Z,H),finishes:{value:A},tones:{value:j},masonry:{value:S},masonryReady:{value:0},palette:{value:S},paletteNormal:{value:S},paletteDetail:{value:0},visibility:{value:U},count:{value:Z.length},clipLo:{value:Array.from({length:8},()=>new P1.Vector3)},clipHi:{value:Array.from({length:8},()=>new P1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},a=new Float32Array(Z.length*8),t=new Set(r8.flatMap((P)=>P.replaces||[]));for(let[P,x]of Z.entries())a.set(x.bounds.slice(0,3),P*8),a[P*8+3]=t.has(x.id)?1:0,a.set(x.bounds.slice(3).map((d,i)=>Math.max(0.01,d-x.bounds[i])),P*8+4);let y=new P1.DataTexture(a,2,Z.length,P1.RGBAFormat,P1.FloatType);y.needsUpdate=!0,Object.assign(f,{boxTexture:{value:y},facadeCrisp:{value:a5()},faceColour:{value:S},faceMask:{value:S},faceSky:{value:S},faceColourPrev:{value:S},faceMaskPrev:{value:S},faceSwap:{value:1},faceSkyWeight:{value:new P1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:S},faceGutter:{value:2},faceAtlas:{value:new P1.Vector2(1,1)}});let p=new Map;B8(()=>{f.facadeCrisp.value=a5(),p.clear(),S.anisotropy=q(),S.needsUpdate=!0,X()});function Z1(P,x,d){if(Date.now()<(p.get(P)||0))return;p.set(P,1/0),Q8(x,{priority:"low",flipY:!0}).then((i)=>{if(A1){i.dispose();return}i.anisotropy=q(),d(i),X()},()=>p.set(P,Date.now()+30000))}let O=!1,K1=0;function B1(P){if(P.value>0)return;let x=performance.now();P.value=0.001;let d=(i)=>{if(A1)return;let x1=Math.min(1,Math.max(0,(i-x)/450));if(P.value=Math.max(0.001,1-(1-x1)*(1-x1)*(1-x1)),X(),x1<1)requestAnimationFrame(d)};requestAnimationFrame(d)}function h({textures:[P,x,d],layout:i}){if(f.faceReady.value){if(f.faceColourPrev.value!==S)f.faceColourPrev.value.dispose(),f.faceMaskPrev.value.dispose();if(f.faceColourPrev.value=f.faceColour.value,f.faceMaskPrev.value=f.faceMask.value,f.faceSky.value!==S)f.faceSky.value.dispose();let x1=performance.now(),v1=[f.faceColour.value,f.faceMask.value];f.faceSwap.value=0;let l1=(q2)=>{if(A1)return;let $2=Math.min(1,Math.max(0,(q2-x1)/450));if(f.faceSwap.value=1-(1-$2)*(1-$2)*(1-$2),X(),$2<1)return requestAnimationFrame(l1);if(f.faceColourPrev.value===v1[0]){for(let U2 of v1)U2.dispose();f.faceColourPrev.value=f.faceMaskPrev.value=S}};requestAnimationFrame(l1)}if(f.faceRects.value===S){let x1=new Map(i.ids.map((q2,$2)=>[q2,$2])),v1=new Float32Array(Z.length*20);for(let[q2,$2]of Z.entries()){let U2=x1.get($2.id);if(U2!==void 0)v1.set(i.rects.slice(U2*20,U2*20+20),q2*20)}let l1=new P1.DataTexture(v1,5,Z.length,P1.RGBAFormat,P1.FloatType);l1.needsUpdate=!0,f.faceRects.value=l1,f.faceAtlas.value.set(...i.size),f.faceGutter.value=i.gutter}f.faceColour.value=P,f.faceMask.value=x,f.faceSky.value=d||S,B1(f.faceReady)}function o(P,x=!1){let d=P?H.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(x)d.SOLID=1;return new P1.ShaderMaterial({side:P1.DoubleSide,uniforms:f,defines:d,vertexShader:`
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
        ${x5}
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
        ${K8}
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
        }`})}let e=o(!0),G1=o(!1),j1=o(!0,!0),b1=o(!1,!0);H0(G1),H0(b1);let h1=!1,N2=!1,H2=null;function E2(){if(N2||A1)return;N2=!0;let P=new P1.BufferGeometry;P.setAttribute("position",new P1.Float32BufferAttribute(new Float32Array(9),3)),P.setAttribute("tint",new P1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),P.setAttribute("owner",new P1.Float32BufferAttribute(new Float32Array(3),1)),P.setAttribute("roofNormal",new P1.Int8BufferAttribute(new Int8Array(12),4,!0));let x=new P1.Group;x.add(new P1.Mesh(P,b1),new P1.Mesh(P,j1));for(let d of x.children)d.frustumCulled=!1;d8(x,()=>{if(P.dispose(),A1)return;h1=!0,I1(),X()})}let p1=()=>new Set(z.map((P)=>P.owner));function I1(){if(!h1)return;let P=p1(),x=new Set;for(let v1 of g1.keys())x.add(v1);let d=(v1,l1)=>{let q2=!x.has(v1)&&V[v1]===255,$2=q2&&!P.has(v1)?b1:q2?S1(v1,l1):G1;if(!Array.isArray($2)&&l1.geometry.groups.length)l1.geometry.clearGroups(),l1.geometry.userData.splitKey=null;if(l1.material!==$2){l1.material=$2;let U2=Array.isArray($2)?G1:$2;for(let b2 of l1.children)if(b2.material===G1||b2.material===b1)b2.material=U2}};for(let[v1,l1]of n1)d(v1,l1);let i=e1?.requested();if(i!=null&&e1.showing(i))for(let v1 of e1.meshes())d(i,v1);let x1=(v1)=>x.has(v1)||P.has(v1);if(H2)for(let[v1,l1]of o1.entries())q1(l1,H2[v1],x1);if(v)q1(v,null,x1,x.size+P.size)}let g=[j1,e];function q1(P,x,d,i){let x1=P.geometry,v1=j1,l1=null,q2=x?x.some(d):i>0;if(q2&&!c.size)v1=e;else if(q2){v1=g,l1=[];let $2=(U2,b2)=>{let T2=c.get(U2);if(!T2||!T2[1])return;let B2=l1.at(-1);if(B2&&B2[2]===b2&&B2[0]+B2[1]===T2[0])B2[1]+=T2[1];else l1.push([T2[0],T2[1],b2])};if(x)for(let U2 of x)$2(U2,d(U2)?1:0);else for(let U2 of c.keys())$2(U2,d(U2)?1:0)}if(!l1&&!x1.groups.length){P.material=v1;return}if(x1.clearGroups(),l1)for(let[$2,U2,b2]of l1)x1.addGroup($2,U2,b2);P.material=v1}function S1(P,x){let d=z.slice(0,8).filter((l1)=>l1.owner===P).map((l1)=>l1.box),i=d.map((l1)=>l1.join(",")).join(";"),x1=x.geometry,v1=x.userData.split;if(v1?.key!==i){let l1=x1.getAttribute("position").array,q2=x1.index?.array,$2=q2?q2.length:x1.getAttribute("position").count,b2=[],T2=-1,B2=0,P8=(p2)=>{if(T2>=0&&T2<2&&p2>B2)b2.push([B2,p2-B2,T2])};for(let p2=0;p2<$2/3;p2++){let t2=q2?q2[p2*3]*3:p2*9,V8=q2?q2[p2*3+1]*3:p2*9+3,Y3=q2?q2[p2*3+2]*3:p2*9+6,Q3=!0,B3=!1;for(let l2 of d){let x8=!1,k8=!0;for(let R2=0;R2<3;R2++){let b8=l1[t2+R2],n8=l1[V8+R2],$3=l1[Y3+R2];if(b8<l2[R2]-0.01&&n8<l2[R2]-0.01&&$3<l2[R2]-0.01||b8>l2[R2+3]+0.01&&n8>l2[R2+3]+0.01&&$3>l2[R2+3]+0.01)x8=!0;if(!(Math.min(b8,n8,$3)>l2[R2]+0.01&&Math.max(b8,n8,$3)<l2[R2+3]-0.01))k8=!1}if(k8){B3=!0;break}if(!x8)Q3=!1}let a1=B3?T2===1?1:2:Q3?0:1;if(a1!==T2)P8(p2*3),T2=a1,B2=p2*3}P8($2);let F8=[];for(let p2 of b2){let t2=p2[2]===0&&p2[1]<3000?[p2[0],p2[1],1]:p2,V8=F8.at(-1);if(V8&&V8[2]===t2[2]&&t2[0]-V8[0]-V8[1]<=(t2[2]===1?3000:0))V8[1]=t2[0]+t2[1]-V8[0];else F8.push([...t2])}v1=x.userData.split={key:i,groups:F8,materials:v1?.materials||[b1,G1]}}if(x1.userData.splitKey!==i||!x1.groups.length){x1.clearGroups();for(let[l1,q2,$2]of v1.groups)x1.addGroup(l1,q2,$2);x1.userData.splitKey=i}return v1.materials}let z1=new P1.BufferGeometry;z1.setAttribute("position",new P1.Float32BufferAttribute(new Float32Array(9),3)),z1.setAttribute("tint",new P1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),z1.setAttribute("owner",new P1.Float32BufferAttribute(new Float32Array(3),1));let Z2=new P1.Mesh(z1,e);Z2.frustumCulled=!1,$.add(Z2);let X2,Q1=null,m1=0,o1=[],n1=new Map,M2=new Map,s=new P1.Vector3,X1=new P1.Matrix4,F1=new P1.Frustum,y1=new P1.Frustum,K2=new P1.Frustum,Q2=new P1.Matrix4,J2=new P1.Vector3,B=new P1.Vector2,D=Z.map((P)=>new P1.Box3(new P1.Vector3(...P.bounds.slice(0,3)),new P1.Vector3(...P.bounds.slice(3)))),b=D.map((P)=>P.getSize(new P1.Vector3).length()),V1=new Map,H1=3,n=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),D1=new Set,l=[],i1=[],k1=new Set,A1=!1,U1=!1,V2=new Float64Array(Z.length),E=new Set,z=[],u=new Set;for(let P=0;P<Z.length;P++){let x=Z[P],d=Math.floor(x.origin[0]/180)+","+Math.floor(x.origin[2]/180);if(!M2.has(d))M2.set(d,[]);M2.get(d).push({index:P,origin:x.origin,count:x.count,offset:x.offset,retint:x.retint,bounds:x.bounds})}function L(P,x){let d=new P1.BufferGeometry;if(d.setAttribute("position",new P1.BufferAttribute(P.position,3)),d.setAttribute("tint",new P1.BufferAttribute(P.tint,4,!0)),d.setAttribute("owner",new P1.BufferAttribute(P.owner,1)),P.roof)d.setAttribute("roofNormal",new P1.BufferAttribute(P.roof,4,!0));if(P.index)d.setIndex(new P1.BufferAttribute(P.index,1));if(P.box&&P.box[0]<=P.box[3]){let x1=P.box;d.boundingBox=new P1.Box3(new P1.Vector3(x1[0],x1[1],x1[2]),new P1.Vector3(x1[3],x1[4],x1[5])),d.boundingSphere=d.boundingBox.getBoundingSphere(new P1.Sphere)}else y5(d,P.position);let i=new P1.Mesh(d,x);if(i.renderOrder=l8,x===e)i.layers.enable(2),$.add(i);else d8(i,()=>{if(!i.userData.gone)$.add(i),X()});return i}let v=null,W1=!1;function L1(P,x,d){let i=new P1.BufferGeometry;i.setAttribute("position",new P1.BufferAttribute(P.position,3)),i.setAttribute("tint",new P1.BufferAttribute(P.tint,4,!0)),i.setAttribute("owner",new P1.BufferAttribute(P.owner,1));let x1=P.position;for(let[l1,[q2,$2]]of x.entries()){let U2=new P1.BufferGeometry;for(let B2 of["position","tint","owner"])U2.setAttribute(B2,i.getAttribute(B2));U2.setDrawRange(q2,$2);let b2=U2.boundingBox=new P1.Box3;if(d&&$2)b2.min.fromArray(d,l1*6),b2.max.fromArray(d,l1*6+3);else for(let B2=q2;B2<q2+$2;B2++)b2.expandByPoint(s.set(x1[B2*3],x1[B2*3+1],x1[B2*3+2]));U2.boundingSphere=b2.getBoundingSphere(new P1.Sphere);let T2=new P1.Mesh(U2,e);T2.renderOrder=l8,T2.layers.enable(2),$.add(T2),o1.push(T2)}let v1=[...M2.values()];if(v1.length===x.length)H2=v1.map((l1)=>l1.map((q2)=>q2.index));if(d){i.boundingBox=new P1.Box3;for(let l1 of o1)i.boundingBox.union(l1.geometry.boundingBox);i.boundingSphere=i.boundingBox.getBoundingSphere(new P1.Sphere)}else i.computeBoundingBox(),i.computeBoundingSphere();v=new P1.Mesh(i,e),v.renderOrder=l8,v.visible=!1,$.add(v);for(let l1 of E)w1(l1,!0);for(let l1 of new Set(z.map((q2)=>q2.owner)))d1(l1)}let $1=new Map,c=new Map;function R1(P=(x)=>Z[x].count){c.clear();let x=0;for(let d of M2.values())for(let i of d){let x1=P(i.index);c.set(i.index,[x,x1*3]),x+=x1*3}}R1();function M1(P,x){let[d,i]=c.get(x);P.addUpdateRange(d*3,i*3),P.needsUpdate=!0}function w1(P,x){if(!v)return;let d=v.geometry.getAttribute("position"),i=d.array,[x1,v1]=c.get(P);if(x&&!$1.has(P)){if(!v1)return;$1.set(P,i.slice(x1*3,(x1+v1)*3));for(let l1=x1+1;l1<x1+v1;l1++)i.copyWithin(l1*3,x1*3,x1*3+3);M1(d,P)}else if(!x&&$1.has(P))i.set($1.get(P),x1*3),$1.delete(P),M1(d,P)}let C1=new Map;function d1(P){if(!v)return;let x=v.geometry.getAttribute("position"),d=x.array,i=C1.get(P);if(i)i.idx.forEach(($2,U2)=>d.set(i.keep.subarray(U2*3,U2*3+3),$2*3)),C1.delete(P);let x1=z.filter(($2)=>$2.owner===P).map(($2)=>$2.box),v1=[],[l1,q2]=c.get(P);if(x1.length)for(let $2=l1;$2<l1+q2;$2+=3){let U2=(d[$2*3]+d[$2*3+3]+d[$2*3+6])/3,b2=(d[$2*3+1]+d[$2*3+4]+d[$2*3+7])/3,T2=(d[$2*3+2]+d[$2*3+5]+d[$2*3+8])/3;if(x1.some((B2)=>U2>B2[0]&&U2<B2[3]&&b2>B2[1]&&b2<B2[4]&&T2>B2[2]&&T2<B2[5]))v1.push($2,$2+1,$2+2)}if(v1.length){let $2=new Float32Array(v1.length*3);v1.forEach((U2,b2)=>$2.set(d.subarray(U2*3,U2*3+3),b2*3));for(let U2=0;U2<v1.length;U2+=3){let b2=v1[U2]*3;for(let T2 of[v1[U2+1],v1[U2+2]])d.set(d.subarray(b2,b2+3),T2*3)}C1.set(P,{idx:v1,keep:$2})}M1(x,P)}let N1=new Set,s1=0,P2=null,g1=new Map,I2=[];function F2(P,x){return P.elapsed=(P.elapsed||0)+(P.last===void 0?0:Math.min(50,Math.max(0,x-P.last))),P.last=x,P.elapsed}function D2(P){s1=0,I2.length=0,$.updateMatrixWorld();for(let[x,d]of g1){I2.push(D[x].clone().applyMatrix4($.matrixWorld));let i=Math.min(1,F2(d,P)/(d.duration||200));if(V[x]=Math.round(d.from+(d.to-d.from)*i),i===1){if(g1.delete(x),!d.to&&n1.has(x))n1.get(x).visible=!1;d.done?.()}}if(U.needsUpdate=!0,I1(),X.damage)X.damage(I2);else X();if(g1.size)s1=requestAnimationFrame(D2)}function k2(P,x,d=0){if(E.has(P))return;let i=x?255:0;if(g1.get(P)?.to===i||!g1.has(P)&&V[P]===i)return;if(d&&!i){if(g1.delete(P),V[P]=0,U.needsUpdate=!0,I1(),d>1)X();return}if(g1.set(P,{from:V[P],to:i,start:performance.now(),duration:200}),I1(),!s1)s1=requestAnimationFrame(D2)}function r1(){I1();for(let P of N1){let x=n1.get(P);if(x)x.visible=!e1.showing(P);let d=x||e1.showing(P)?255:0;k2(P,d!==0)}X()}let e1=k5(Z,C,(P)=>L(P,G1),(P)=>{P.userData.gone=!0,$.remove(P),P.geometry.dispose()},r1);function g2(P){let x=n1.get(P);if(!x)return;x.userData.gone=!0,$.remove(x),x.geometry.dispose();for(let d of x.children)d.geometry.dispose();n1.delete(P),V[P]=0,U.needsUpdate=!0}function d2(){if(!Q()||!U1||A1)return;while(D1.size<H1){let P=(i)=>!n1.has(i)&&!k1.has(i)&&!D1.has(i),x=l.find(P)??i1.find(P);if(x===void 0)return;D1.add(x);let d=Z[x];X2.postMessage({key:x,url:H+"models/"+d.file+".bin.gz"+C,roofs:!0,glazing:!0,groups:[[{index:x,origin:d.origin,offset:0,count:d.detail,retint:d.retint}]]})}}function H8(P){if(A1||U1)return;if(++m1>=3){console.error(H+"campus.bin.gz",P),I();return}J.full=null,console.warn("Retrying overview",H,P),setTimeout(()=>{if(A1)return;J.reload().then((x)=>{Q1={...Q1,compressed:x},X2.postMessage(Q1)},(x)=>{console.error(H+"campus.bin.gz",x),I()})},h3(m1))}function x2(){if(J.worker?.failed)J.worker.terminate();X2=J.worker&&!J.worker.failed?J.worker:new Worker(e5),J.worker=null,X2.onmessage=f2,X2.onerror=(P)=>{if(P.preventDefault?.(),X2.terminate(),A1)return;if(++y2>=3){console.error("Geometry worker",H,P.message),I();return}setTimeout(()=>{if(A1)return;if(x2(),D1.clear(),!U1&&Q1)X2.postMessage(Q1);else d2();if(U8&&!z8)J3.then(_1)},h3(y2))}}let y2=0;function f2({data:P}){if(A1)return;if(P.error){if(P.key==="base"){H8(P.error);return}if(P.key==="full"){O2(P.error);return}let x=P.key,d=(V1.get(x)||0)+1;if(V1.set(x,d),k1.add(x),D1.delete(x),d<3)setTimeout(()=>{k1.delete(x),d2()},d*1200);d2();return}if(P.batch){if(P.key==="base")$.remove(Z2),z1.dispose();if(P.key==="full"){A2(P);return}if(P.key==="base"&&P.counts)R1((x)=>P.counts[x]);if(P.key==="base"&&P.ranges)L1(P.batch,P.ranges,P.boxes);else if(P.key==="base"){let x=L(P.batch,e);o1.push(x)}else if(l.includes(P.key)||i1.includes(P.key)){let x=l.includes(P.key),d=L(P.batch,G1);if(n1.set(P.key,d),d.visible=x&&!e1.showing(P.key),x)k2(P.key,!0);let i=f5(Z[P.key],P.key,H);if(i){let x1=new P1.Mesh(i,G1);x1.renderOrder=l8,d.add(x1)}I1()}X()}if(P.done){if(P.key==="full")return;if(P.key==="base"){if(!U1)U1=!0,N(),E2();if(J.full&&!U8)U8=!0,J3.then(_1)}else D1.delete(P.key);d2()}}let U8=!1,z8=!1,Y1=0;function _1(){if(A1)return;J.full().then((P)=>{if(!A1)X2.postMessage({key:"full",compressed:P,groups:[...M2.values()],merged:!0})},O2)}function O2(P){if(A1)return;if(++Y1<3)setTimeout(_1,h3(Y1));else console.warn("Full overview",H,P?.message||P)}function A2({batch:P,ranges:x,boxes:d}){if(A1||!P||z8)return;z8=!0;for(let i of o1)$.remove(i),i.geometry.dispose();if(o1.length=0,v)$.remove(v),v.geometry.dispose(),v=null;$1.clear(),C1.clear(),R1(),L1(P,x,d),v.visible=W1;for(let i of o1)i.visible=!W1;I1(),X()}x2(),J.geometry.then(({blob:P,error:x})=>{if(x){console.error("Overview geometry",H,x),I();return}Q1={key:"base",compressed:P,groups:[...M2.values()],merged:!0},X2.postMessage(Q1)});let _2=D.reduce((P,x)=>P.union(x),new P1.Box3),j2=null;function v2(){return j2??=J.appearance().then((P)=>{if(!P||A1)return;if(O){for(let x of P.atlas.textures)x.dispose();return}h(P.atlas),O=P.full,X()}),j2}J.geometry=null;let o2=!1;function e2(){if(o2||!P2||A1)return;o2=!0,queueMicrotask(()=>{if(o2=!1,!A1)A8.update(...P2)})}let A8={inView(P){return P.updateMatrixWorld(),F1.setFromProjectionMatrix(X1.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse)),F1.intersectsBox(_2)},requestAppearance:v2,surfaces(){return v?{position:v.geometry.getAttribute("position").array,owner:v.geometry.getAttribute("owner").array,models:Z}:null},setWide(P){if(W1=P,!v||v.visible===P)return;v.visible=P;for(let x of o1)x.visible=!P},shadowPass(P){if(!v)return;if(W1){if(P)v.layers.enable(2);else v.layers.disable(2);return}v.visible=P;for(let x of o1)x.visible=!P;if(P)v.layers.enable(2);else v.layers.disable(2)},update(P,x,d,i){if(P2=[P,x,d,i],X1.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),F1.setFromProjectionMatrix(X1),!j2&&F1.intersectsBox(_2))S3.then(v2);let x1=d/Math.max(1,x.clientHeight);if(U1&&x1<1.5)W(F1);if(s.copy(J2).project(P),J2.copy(P.position),Math.hypot(s.x,s.y)<2)B.set(-s.x,-s.y);else B.set(0,0);if(B.lengthSq()>0.000001)B.normalize();Q2.makeScale(0.5555555555555556,0.5555555555555556,1),Q2.elements[12]=-B.x*0.35,Q2.elements[13]=-B.y*0.35,y1.setFromProjectionMatrix(Q2.multiply(X1));let v1=[],l1=[];for(let a1=0;a1<Z.length;a1++){let l2=Z[a1];if(E.has(a1)||u.has(a1)||!y1.intersectsBox(D[a1]))continue;let x8=b[a1]*x.clientHeight/d,k8=N1.has(a1),R2=l2.id===i;if(x8<(k8?58:62)&&!R2)continue;s.fromArray(l2.origin).project(P);let b8=Math.hypot(s.x,s.y);if(!F1.intersectsBox(D[a1])){l1.push([x8/(1+0.8*b8)*(1+0.6*Math.max(0,(s.x*B.x+s.y*B.y)/Math.max(b8,0.001))),a1]);continue}v1.push([R2?1/0:x8,a1,k8])}v1.sort((a1,l2)=>l2[0]-a1[0]),l1.sort((a1,l2)=>l2[0]-a1[0]);let{triangleBudget:q2,nearModels:$2,textureSize:U2}=c2(),b2=U2>=1024;l=[];let T2=0;if(n)v1.length=l1.length=0;for(let[,a1]of v1){if(l.length&&(T2+Z[a1].detail>q2||l.length>=$2))continue;l.push(a1),T2+=Z[a1].detail}i1=[];let B2=0;for(let[,a1]of l1){if(i1.length>=$2/2||B2+Z[a1].detail>q2*0.5)break;i1.push(a1),B2+=Z[a1].detail}let P8=new Set(l);if(N1=P8,b2&&U1&&!O&&Date.now()>=K1)K1=1/0,M3.then(()=>_0(H,C,"","low")).then((a1)=>{if(A1)return;h(a1),O=!0,X()}).catch(()=>{K1=Date.now()+30000});if(U1&&!F)F=!0,M3.then(()=>{if(A1)return;let a1=G5();if(a1.albedo!=="materials-preview")Z1(a1.albedo,"art/3d/"+a1.albedo+".webp",(l2)=>{f.palette.value=l2});if(a1.normal)Z1(a1.normal,"art/3d/"+a1.normal+".webp",(l2)=>{f.paletteNormal.value=l2,B1(f.paletteDetail)})});if(U1&&r&&!f.masonryReady.value&&!w)w=!0,M3.then(()=>w3("campus-masonry")).then((a1)=>{if(A1)return;f.masonry.value=a1,B1(f.masonryReady),X()}).catch(()=>{}).finally(()=>{w=!1});let F8=null,p2=1/0;if(x1<0.125)for(let a1 of l){if(!Z[a1].parts)continue;s.fromArray(Z[a1].origin).project(P);let l2=Z[a1].id===i?0:Math.hypot(s.x,s.y)*(e1.showing(a1)?0.8:1);if(l2<0.9&&l2<p2)p2=l2,F8=a1}e1.update(F8);let t2=performance.now(),V8=new Set(i1);for(let a1 of l)V2[a1]=t2;let Y3=[...n1.keys()].filter((a1)=>!P8.has(a1)&&!g1.has(a1)).sort((a1,l2)=>V8.has(l2)-V8.has(a1)||V2[l2]-V2[a1]),Q3=0,B3=q2*(X8.tier==="low"?0.6:1);for(let a1 of Y3)if((Q3+=Z[a1].detail)>B3)g2(a1);Q2.makeScale(0.7407407407407407,0.7407407407407407,1),K2.setFromProjectionMatrix(Q2.multiply(X1));for(let[a1,l2]of n1){let x8=P8.has(a1)||F1.intersectsBox(D[a1])?0:K2.intersectsBox(D[a1])?2:1;k2(a1,P8.has(a1),x8),l2.visible=(P8.has(a1)||V[a1]>0)&&!e1.showing(a1)}d2()},inspect(P){let x=Z.findIndex((d)=>d.id===P);return{index:x,replaced:E.has(x),mask:V[x],near:n1.has(x),nearVisible:n1.get(x)?.visible,parts:e1.showing(x),partMeshes:e1.meshes().length,desired:l.includes(x),ahead:i1.includes(x),pending:[...D1]}},debugLevel(P){for(let[x,d]of n1)V[x]=P===null?N1.has(x)?255:0:P,d.visible=V[x]>0&&!e1.showing(x);g1.clear(),U.needsUpdate=!0,I1(),X()},streaming(){let P=(x)=>[...x].map((d)=>Z[d].id);return{atlas:O?"full":f.faceReady.value>0?"preview":"none",desired:P(l),ahead:P(i1),near:P(n1.keys()),pending:P(D1),failed:P(k1),triangles:l.reduce((x,d)=>x+Z[d].detail,0),inView:Z.map((x,d)=>[x.id,y1.intersectsBox(D[d]),F1.intersectsBox(D[d]),Math.round(b[d]*P2[1].clientHeight/P2[2]),x.detail,V[d],E.has(d),x.file,x.bounds.map((i)=>Math.round(i))]).filter((x)=>x[2]).map((x)=>x.join("|"))}},level(P){let x=Z.findIndex((d)=>d.id===P);if(x<0||E.has(x)||g1.has(x)||e1.showing(x)||e1.requested()===x)return null;return V[x]===255&&n1.get(x)?.visible?"near":V[x]===0?"far":null},yieldTo(P){let x=Z.findIndex((d)=>d.id===P);if(x<0||u.has(x))return;u.add(x),e2()},replace(P,x,d=0){let i=Z.findIndex((v1)=>v1.id===P);if(i<0)return!1;u.delete(i);let x1=x&&d?A8.level(P):null;if(x1){if(E.add(i),l=l.filter((v1)=>v1!==i),N1.delete(i),x1==="far")g2(i);if(x1==="near")w1(i,!0),g1.set(i,{from:255,to:0,start:performance.now(),duration:d,done:()=>{if(E.has(i))g2(i),V[i]=255,U.needsUpdate=!0,I1()}});else g1.set(i,{from:0,to:255,start:performance.now(),duration:d,done:()=>{if(E.has(i))w1(i,!0),I1()}});if(I1(),!s1)s1=requestAnimationFrame(D2);return X(),e2(),!0}if(x){if(E.add(i),g1.delete(i),l=l.filter((v1)=>v1!==i),N1.delete(i),g2(i),V[i]=255,e1.showing(i)||e1.requested()===i)e1.update(null);w1(i,!0)}else E.delete(i),g1.delete(i),V[i]=0,w1(i,!1);return U.needsUpdate=!0,I1(),X(),e2(),!0},clip(P,x,d){let i=Z.findIndex((x1)=>x1.id===P);if(i<0)return!1;if(z=z.filter((x1)=>x1.owner!==i||!x.includes(x1.box)),d)for(let x1 of x)z.push({owner:i,box:x1});if(z.length>8)console.warn("Too many clip boxes",z.length);return z.slice(0,8).forEach((x1,v1)=>{f.clipLo.value[v1].fromArray(x1.box,0),f.clipHi.value[v1].fromArray(x1.box,3),f.clipOwner.value[v1]=x1.owner}),f.clipCount.value=Math.min(8,z.length),d1(i),I1(),X(),!0},pick(P){let x=P.intersectObjects([...n1.values()].filter((d)=>d.visible).concat(e1.meshes(),o1),!1);for(let d of x){let i=d.object.geometry.getAttribute("owner").getX(d.face.a);if((d.object===v||o1.includes(d.object))&&V[i])continue;return{id:Z[i].id,distance:d.distance}}}};return A8}function $6($,J,X,N,I){let Y=Math.ceil(2*N/1.5),H=J-N,Q=X-N,M=new Float32Array(Y*Y).fill(-1e4),G=new Float32Array(Y*Y).fill(-1e4),C=new Float32Array(Y*Y).fill(1e4),Z=(V,U)=>[Math.floor((V-H)/1.5),Math.floor((U-Q)/1.5)],W=(V,U,T,q,S,A)=>{let[_,k]=Z(V,U),[j,w]=Z(T,q);for(let F=Math.max(0,k);F<=Math.min(Y-1,w);F++)for(let r=Math.max(0,_);r<=Math.min(Y-1,j);r++){if(A&&!A(H+(r+0.5)*1.5,Q+(F+0.5)*1.5))continue;let f=F*Y+r;if(S>M[f])M[f]=S}};for(let{position:V,owner:U,models:T}of $.meshes){let q=new Uint8Array(T.length);T.forEach((S,A)=>{if(I.has(S.id))q[A]=1});for(let S=0;S+8<V.length;S+=9){let A=V[S],_=V[S+2],k=V[S+3],j=V[S+5],w=V[S+6],F=V[S+8],r=Math.min(A,k,w),f=Math.max(A,k,w),a=Math.min(_,j,F),t=Math.max(_,j,F);if(f<H||r>H+Y*1.5||t<Q||a>Q+Y*1.5)continue;if(q[U[S/3]])continue;let y=(k-A)*(F-_)-(w-A)*(j-_);if(Math.abs(y)<0.0001)continue;let p=Math.max(V[S+1],V[S+4],V[S+7]);if(f-r<1.5&&t-a<1.5){W(r,a,f,t,p);continue}let Z1=Math.sign(y);W(r,a,f,t,p,(O,K1)=>Z1*((k-A)*(K1-_)-(O-A)*(j-_))>=-0.6&&Z1*((w-k)*(K1-j)-(O-k)*(F-j))>=-0.6&&Z1*((A-w)*(K1-F)-(O-w)*(_-F))>=-0.6)}}for(let{id:V,bounds:U}of $.boxes||[]){if(I.has(V))continue;let T=(U[3]-U[0])*0.08,q=(U[5]-U[2])*0.08;W(U[0]+T,U[2]+q,U[3]-T,U[5]-q,U[4])}for(let[V,U,T,q,S]of $.trees||[]){if(Math.abs(V-J)>N+S||Math.abs(U-X)>N+S)continue;let[A,_]=Z(V-S,U-S),[k,j]=Z(V+S,U+S);for(let w=Math.max(0,_);w<=Math.min(Y-1,j);w++)for(let F=Math.max(0,A);F<=Math.min(Y-1,k);F++){let r=H+(F+0.5)*1.5-V,f=Q+(w+0.5)*1.5-U;if(r*r+f*f>S*S)continue;let a=w*Y+F;G[a]=Math.max(G[a],T),C[a]=Math.min(C[a],q)}}return{n:Y,x0:H,z0:Q,solid:M,crown:G,crownLow:C}}function O3($,J,X,N,I=!0,Y=null){let H=Math.PI/180,Q=Math.cos(N*H),M=[Math.sin(X*H)*Q,Math.sin(N*H),Math.cos(X*H)*Q],[G,C,Z,W,V,U]=J,T=Math.max(1,V-C),q=[],S=(y,p,Z1,O,K1,B1)=>{let h=y*M[0]+p*M[2];if(h<0.12)return;for(let o=0;o<5;o++)for(let[e,G1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let j1=(o+0.5)/5,b1=Math.min(1.5,T*0.3);q.push([Z1+(K1-Z1)*j1+y*0.6,C+b1+(T-b1)*e*0.9,O+(B1-O)*j1+p*0.6,h*G1])}};S(0,1,G,U,W,U),S(0,-1,G,Z,W,Z),S(1,0,W,Z,W,U),S(-1,0,G,Z,G,U);for(let y=0;y<3;y++)for(let p=0;p<3;p++)q.push([G+(W-G)*(y+0.5)/3,V+0.3,Z+(U-Z)*(p+0.5)/3,0.35]);if(Y)for(let y of[-3,0,3])for(let p of[1.2,3.5,Math.min(T,8)]){let Z1=Y[0]+M[2]*y+M[0]*0.8,O=Y[1]-M[0]*y+M[2]*0.8;q.push([Z1,C+p,O,3])}let{n:A,x0:_,z0:k,solid:j,crown:w,crownLow:F}=$,r=-1e4;for(let y=0;y<j.length;y++){if(j[y]>r)r=j[y];if(w[y]>r)r=w[y]}let f=1.0499999999999998/Math.max(0.2,Math.hypot(M[0],M[2])),a=0,t=0;for(let[y,p,Z1,O]of q){let K1=0;for(let B1=f;;B1+=f){let h=y+M[0]*B1,o=p+M[1]*B1,e=Z1+M[2]*B1;if(o>r)break;let G1=Math.floor((h-_)/1.5),j1=Math.floor((e-k)/1.5);if(G1<0||j1<0||G1>=A||j1>=A)break;let b1=j1*A+G1;if(o<j[b1]+2){K1=1;break}if(I&&o<w[b1]&&o>F[b1]){if(K1+=0.3,K1>=1){K1=1;break}}}a+=K1*O,t+=O}return t?a/t:0}var p3=35,m3=20,E0=14,P0=24;function J6($,J,X,N,{turn:I=!0,maxPitch:Y=p3,turnLimit:H=45,trees:Q=!0,entrance:M=null}={}){let G=I?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((W)=>Math.abs(W)<=H):[0],C=[N];for(let W=Math.ceil((N+1)/5)*5;W<=Y;W+=5)C.push(W);let Z={azimuth:X,pitch:N,hidden:O3($,J,X,N,Q,M),cost:0};if(Z.cost=Z.hidden,Z.hidden<0.08)return Z;for(let W of G)for(let V of C){if(!W&&V===N)continue;let U=O3($,J,X+W,V,Q,M),T=U+0.0045*Math.abs(W)+0.006*(V-N);if(T<Z.cost)Z={azimuth:X+W,pitch:V,hidden:U,cost:T}}return Z}function Z6($,J,X,{entrance:N=null,aspect:I=1,free:Y=1,shift:H=0,low:Q=0.22,extent:M=0,least:G=22,wall:C=0,roof:Z=1,over:W=Z}={}){let V=J*Math.PI/180,U=X*Math.PI/180,T=Math.sin(V),q=Math.cos(V),S=Math.cos(V),A=-Math.sin(V),_=($[0]+$[3])/2,k=($[2]+$[5])/2,j=($[3]-$[0])/2,w=($[5]-$[2])/2,F=_,r=k;if(N)[F,r]=N;else if(Math.max(j,w)>10.5){let N2=0.92*Math.min(Math.abs(T)>0.001?j/Math.abs(T):1e9,Math.abs(q)>0.001?w/Math.abs(q):1e9);F=_+T*N2,r=k+q*N2}let f=0,a=0,t=0;for(let N2 of[$[0],$[3]])for(let H2 of[$[2],$[5]])for(let E2 of[$[1],$[4]]){let p1=N2-F,I1=H2-r,g=p1*S+I1*A;f=Math.min(f,g),a=Math.max(a,g),t=Math.max(t,-(p1*T+I1*q)*Math.sin(U)+(E2-$[1])*Math.cos(U))}let p=1.08*Math.min(a-f,N?90:1e9)/Math.max(I,0.8),Z1=t/((0.47+Q)*Y),O=M||Math.max(G,p,Math.min(Z1,1.5*Math.max(p,40)*Math.max(1,0.75/Y))),K1=(C||$[4]-$[1])*Math.cos(U),B1=Math.max(0,t-K1),h=H-Q*Y,o=(N2)=>Math.max(0,(0.5-h)*N2-K1)/N2,G1=[((N2)=>Math.min(B1/N2,o(N2)))(O),o(O)];if(G1[0]>W){if(O=Math.max(G,Math.min(O,K1/Math.max(0.05,0.5-h-Z))),o(O)>Z)h=Math.min(H+0.08,0.5-Z-K1/O)}let j1=O*I,b1=Math.max(-j1/6,Math.min(j1/6,(f+a)/2)),h1=-h*O/Math.max(0.2,Math.sin(U));return{target:[F-T*h1+S*b1,$[1],r-q*h1+A*b1],extent:O,entrance:[F,r],width:a-f,roof:[...G1,o(O)]}}import*as i2 from"three";var K6={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},E3=48,e8=0.9,c3=1.12,A7=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],X6=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],O7=[0.25,0.2,0.06,0.24,0.28,0.1],F0={...T1,bikeExtras:{value:1},bikeScale:{value:0.05}},E7=`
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
}`,P7=`
${K8}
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
}`;function F7(){let $=[],J=[],X=[],N=[];function I(V,U,T,q,S,A,_){let k=[V,U,T,q];for(let j of[0,1,2,0,2,3])$.push(...k[j]),J.push(...S),N.push(A),X.push(..._?_[j]:[0,0])}I([-e8,0,0],[e8,0,0],[e8,c3,0],[-e8,c3,0],[0,0,1],0,[[-e8,0],[e8,0],[e8,c3],[-e8,c3]]);let Y=0.31,H=1.01;I([Y-0.02,H,-0.28],[Y+0.02,H,-0.28],[Y+0.02,H,0.28],[Y-0.02,H,0.28],[0,1,0],1),I([Y+0.02,H-0.025,-0.28],[Y+0.02,H-0.025,0.28],[Y+0.02,H+0.005,0.28],[Y+0.02,H+0.005,-0.28],[1,0,0],1),I([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let Q=0.47,M=0.79,G=0.8,C=0.99,Z=0.17;I([Q,G,-Z],[M,G,-Z],[M,C,-Z],[Q,C,-Z],[0,0,-1],3),I([M,G,Z],[Q,G,Z],[Q,C,Z],[M,C,Z],[0,0,1],3),I([M,G,-Z],[M,G,Z],[M,C,Z],[M,C,-Z],[1,0,0],3),I([Q,G,Z],[Q,G,-Z],[Q,C,-Z],[Q,C,Z],[-1,0,0],3),I([Q,G,-Z],[Q,G,Z],[M,G,Z],[M,G,-Z],[0,1,0],3);let W=new i2.InstancedBufferGeometry;return W.setAttribute("position",new i2.Float32BufferAttribute($,3)),W.setAttribute("normal",new i2.Float32BufferAttribute(J,3)),W.setAttribute("uv",new i2.Float32BufferAttribute(X,2)),W.setAttribute("part",new i2.Float32BufferAttribute(N,1)),W}function L7($,J){let X=[],N=[],I=[],Y=[0.3,0.72,0.74],H=[0.17,0.55,0.47];for(let[M,G,C,Z,W,V]of $){let U=-Z,T=C,q=J(M,G),_=(t,y,p)=>[M+C*t+U*y,q+p,G+Z*t+T*y],k=(t)=>2.3+0.55*Math.cos(Math.PI*t/V),j=(t,y,p,Z1)=>{let O=[y[0]-t[0],y[1]-t[1],y[2]-t[2]],K1=[p[0]-t[0],p[1]-t[1],p[2]-t[2]],B1=[O[1]*K1[2]-O[2]*K1[1],O[2]*K1[0]-O[0]*K1[2],O[0]*K1[1]-O[1]*K1[0]],h=Math.hypot(...B1)||1;if(B1[1]<0)B1.forEach((o,e)=>B1[e]=-B1[e]);for(let o of[t,y,p])X.push(...o),N.push(...Z1),I.push(B1[0]/h,B1[1]/h,B1[2]/h)},w=(t,y,p,Z1,O)=>{j(t,y,p,O),j(t,p,Z1,O)},F=W/2,r=6,f=[...Array(7)].map((t,y)=>-V/2+V*y/6);for(let t=0;t<6;t++){let[y,p]=[f[t],f[t+1]];w(_(-F,y,k(y)),_(F,y,k(y)),_(F,p,k(p)),_(-F,p,k(p)),Y)}let a=Math.max(2,Math.round(W/3.6));for(let t=0;t<=a;t++){let y=-F+0.15+(W-0.3)*t/a;for(let p of[-1,1]){let Z1=p*(V/2-0.25);w(_(y-0.045,Z1,0),_(y+0.045,Z1,0),_(y+0.045,Z1,k(Z1)),_(y-0.045,Z1,k(Z1)),H),w(_(y,Z1-0.045,0),_(y,Z1+0.045,0),_(y,Z1+0.045,k(Z1)),_(y,Z1-0.045,k(Z1)),H)}for(let p=0;p<6;p++){let[Z1,O]=[f[p],f[p+1]];w(_(y-0.04,Z1,k(Z1)-0.12),_(y+0.04,Z1,k(Z1)-0.12),_(y+0.04,O,k(O)-0.12),_(y-0.04,O,k(O)-0.12),H)}}for(let t of[-1,1]){let y=t*(V/2-0.25);w(_(-F,y,k(y)-0.2),_(F,y,k(y)-0.2),_(F,y,k(y)-0.02),_(-F,y,k(y)-0.02),H)}}let Q=new i2.BufferGeometry;return Q.setAttribute("position",new i2.Float32BufferAttribute(X,3)),Q.setAttribute("color",new i2.Float32BufferAttribute(N,3)),Q.setAttribute("normal",new i2.Float32BufferAttribute(I,3)),Q.computeBoundingSphere(),Q}var C7=()=>new i2.ShaderMaterial({uniforms:T1,vertexColors:!0,side:i2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${K8}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function d3($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function Y6($,J,X,N){let I=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",Y=new i2.Group;Y.name="street-life",$.add(Y);let H=null,Q=!1,M=null,G=null,C=null,Z=null,W=!1,V=null,U="",T=()=>I?null:K6[X8.tier];function q(){if(Q||H||!T())return;Q=!0,fetch("art/environment/street-life.json").then((j)=>{if(!j.ok)throw Error("street-life");return j.json()}).then((j)=>{if(H=j,S(),V)k(...V)}).catch((j)=>{Q=!1,console.warn("Street life",j)})}function S(){let j=[],w=[],F=[],r=[],f=[];for(let[Z1,O,K1,B1,h,o,e,G1,j1]of H.rows){let b1=O7[o]??0.25;for(let h1=0;h1<h;h1++){let N2=d3(G1*31.7+h1*7.13+Z1*0.01);if(N2>e)continue;let H2=d3(N2*91.3+h1),E2=d3(H2*57.1+G1),p1=Z1+K1*h1*H.pitch+(E2-0.5)*0.08,I1=O+B1*h1*H.pitch,g=j1+(H2-0.5)*0.32+(E2<0.08?Math.PI:0),q1=(H2-0.5)*0.24,S1=p1+Math.cos(j1)*q1,z1=I1+Math.sin(j1)*q1;j.push(S1),w.push(z1),F.push(X(S1,z1)),r.push(g);let Z2=d3(G1*3.1+Math.floor(h1/6)*17.7),X2=Z2<b1,Q1=X2?A7[Math.floor(Z2/b1*3)%3]:X6[Math.floor(H2*X6.length*0.999)];f.push(Math.round(Q1[0]*255),Math.round(Q1[1]*255),Math.round(Q1[2]*255),X2||H2>0.62?255:0)}}M={px:Float32Array.from(j),pz:Float32Array.from(w),py:Float32Array.from(F),yaw:Float32Array.from(r),colour:Uint8Array.from(f),count:j.length},G=new Map;for(let Z1=0;Z1<M.count;Z1++){let O=Math.floor(M.px[Z1]/E3)+","+Math.floor(M.pz[Z1]/E3);if(!G.has(O))G.set(O,[]);G.get(O).push(Z1)}let a=F7(),t=K6.high.count,y=new i2.InstancedBufferAttribute(new Float32Array(t*4),4),p=new i2.InstancedBufferAttribute(new Uint8Array(t*4),4,!0);if(y.setUsage(i2.DynamicDrawUsage),p.setUsage(i2.DynamicDrawUsage),a.setAttribute("iPose",y),a.setAttribute("iColor",p),a.instanceCount=0,C=new i2.Mesh(a,new i2.ShaderMaterial({uniforms:F0,vertexShader:E7,fragmentShader:P7,side:i2.DoubleSide})),C.frustumCulled=!1,C.visible=!1,Y.add(C),H.sheds.length)Z=new i2.Mesh(L7(H.sheds,X),C7()),Z.layers.enable(2),Y.add(Z);_()}function A(j){if(!H||W===j)return;W=j;for(let w of H.hide)for(let F of J)if(F.architecture?.replace(w,j))break}function _(){let j=T();if(Z)Z.visible=!!j;if(A(!!j),!j&&C)C.visible=!1;U="",N()}function k(j,w){V=[j.clone(),w];let F=T();if(!F){if(C?.visible)C.visible=!1,N();return}if(!H){q();return}let r=w/Math.max(320,innerHeight);if(F0.bikeScale.value=r,w>F.span||r>0.12){if(C.visible)C.visible=!1,N();return}F0.bikeExtras.value=F.extras&&w<260?1:0;let f=w*1.35+20,a=f*0.2,t=[Math.round(j.x/a),Math.round(j.z/a),Math.round(Math.log2(w)*4),F.count].join("/");if(t===U){if(!C.visible)C.visible=!0,N();return}U=t;let y=[],p=Math.floor((j.x-f)/E3),Z1=Math.floor((j.x+f)/E3),O=Math.floor((j.z-f)/E3),K1=Math.floor((j.z+f)/E3);for(let G1=p;G1<=Z1;G1++)for(let j1=O;j1<=K1;j1++){let b1=G.get(G1+","+j1);if(!b1)continue;for(let h1 of b1){let N2=Math.hypot(M.px[h1]-j.x,M.pz[h1]-j.z);if(N2<f)y.push(N2,h1)}}let B1=[];for(let G1=0;G1<y.length;G1+=2)B1.push(G1);if(B1.length>F.count)B1=B1.sort((G1,j1)=>y[G1]-y[j1]).slice(0,F.count);let h=C.geometry,o=h.attributes.iPose,e=h.attributes.iColor;B1.forEach((G1,j1)=>{let b1=y[G1+1];o.array.set([M.px[b1],M.py[b1],M.pz[b1],M.yaw[b1]],j1*4),e.array.set(M.colour.subarray(b1*4,b1*4+4),j1*4)}),h.instanceCount=B1.length,o.clearUpdateRanges(),e.clearUpdateRanges(),o.addUpdateRange(0,B1.length*4),e.addUpdateRange(0,B1.length*4),o.needsUpdate=e.needsUpdate=!0,C.visible=B1.length>0,N()}return B8(()=>{if(H)_();else q();if(V)k(...V)}),q(),{group:Y,update:k,stats:()=>({loaded:!!H,bikes:M?.count||0,shown:C?.visible?C.geometry.instanceCount:0,sheds:H?.sheds.length||0})}}async function d9($,J,X,N){let I=()=>$.isConnected,Y=(K)=>$.querySelector("#"+K),H=Y("orbit-status"),Q=Y("view"),M=Y("view")?.querySelector(".sky-wash"),G=Y("orbit-canvas"),C=Y("place"),Z=G2.MathUtils.clamp,W=G2.MathUtils.degToRad,V=G2.MathUtils.radToDeg,U={clientWidth:0,clientHeight:0};function T(){U.clientWidth=Q.clientWidth,U.clientHeight=Q.clientHeight}T();let q=new URLSearchParams(location.search).get("pixel")==="1",S=window.CAMPUS,A=new Map([...window.PKU_BUILDINGS,...S.landscapes,...S.places].map((K)=>[K.id,K])),_=new G2.Raycaster,k=new G2.Vector2,j;function w(K){X?.(!1,K)}let F=(K)=>j8(K,{tries:2,onRetry:(R,m)=>console.warn("Retrying map data",m,R?.message||R)}),r=s2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:N8}),f=[A0("art/3d/",r),F(()=>J0()),s2("data/heritage-trees.json",{fetcher:N8}),s2("data/map-names.json",{fetcher:N8}),F(()=>J0("art/tsinghua/")),A0("art/tsinghua/",L3("catalog")),L3("places"),s2("art/environment/scene.json?v=20261203s",{fetcher:N8}),s2("art/environment/water-tiles.json",{fetcher:N8}),F(()=>F5())],a=0,[t,y,p,Z1,O,K1,B1,h,o,e]=await Promise.all(f.map((K)=>K.then((R)=>{return N?.(30+Math.round(36*++a/f.length),"正在载入地形与道路"),R})));Promise.all([t.geometry,K1.geometry]).then(r0);let G1=t.catalog,j1=K1.catalog,b1=(K,R)=>K>=y.info.bounds[0]&&R>=y.info.bounds[1]&&K<=y.info.bounds[2]&&R<=y.info.bounds[3],h1={...y,info:{...y.info,labels:[...y.info.labels,...O.info.labels]},height:(K,R)=>b1(K,R)?y.height(K,R):O.height(K,R),set:(K,R)=>{y.set(K,R),O.set(K,R)}};for(let K of B1)if(!A.has(K.id))A.set(K.id,{...K,campus:"thu"});for(let K of Z1){let R=A.get(K.id);A.set(K.id,{...R,...K,name:K.guide?K.name:R?.name||K.name,aliases:[...new Set([...K.aliases||[],K.name,R?.name].filter(Boolean))]})}M6(A),A.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let N2={...N6,...W6(G1)};G1.models=G1.models.filter((K)=>!N2[K.id]);for(let K of Object.keys(N2))A.delete(K);for(let[K,R]of[[G1,y],[j1,O]])for(let m of K.models){let O1=R.info.offsets[m.id]??R.height(m.origin[0],m.origin[2]),[E1,f1,u1,u2,n2,S2]=m.bounds;if((u2-E1)*(S2-u1)<30&&n2-f1<8){let z2=[0,0.5,1].flatMap(($8)=>[0,0.5,1].map((J8)=>R.height(E1+(u2-E1)*$8,u1+(S2-u1)*J8))),C2=f1+O1-Math.max(...z2);if(C2>0.15)O1-=C2}m.origin[1]+=O1,m.bounds[1]+=O1,m.bounds[4]+=O1}try{j=await j8(()=>new G2.WebGLRenderer({canvas:G,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(K){throw Object.assign(Error("WebGL initialization failed",{cause:K}),{code:"graphics"})}H6(j.getContext());let H2=q&&new URLSearchParams(location.search).get("bake")==="1";if(H2)for(let K of G3)Object.assign(c2(K),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(H2)l3("high","override");j.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let E2=new G2.WebGLRenderTarget(1,1);t0((K)=>{let R=j.getRenderTarget();j.setRenderTarget(E2);try{return j.compileAsync(K,I1,p1)}finally{j.setRenderTarget(R)}});let p1=new G2.Scene;p1.background=new G2.Color(15197654);let I1=new G2.OrthographicCamera(-100,100,100,-100,0.1,1e4),g=new Q0(I1,G);function q1(K){g.mouseButtons.LEFT=K?G2.MOUSE.ROTATE:G2.MOUSE.PAN,g.mouseButtons.RIGHT=G2.MOUSE.ROTATE,Y("pan-mode").setAttribute("aria-pressed",String(!K)),Y("rotate-mode").setAttribute("aria-pressed",String(K));let R=q?"拖动平移":K?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",m=q?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";Q.setAttribute("aria-label",(q?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?m:R+"。滚轮缩放。")),$.querySelector(".hint").textContent=R+"　/　滚轮缩放　/　点击建筑定位"}Y("pan-mode").onclick=()=>q1(!1),Y("rotate-mode").onclick=()=>q1(!0),q1(!1),g.minPolarAngle=W(25),g.maxPolarAngle=W(70),g.screenSpacePanning=!1,g.enableDamping=!1,g.rotateSpeed=0.65,g.zoomSpeed=1.05,g.zoomToCursor=!0;let S1=new Map([...G1.models,...j1.models].map((K)=>[K.id,K]));for(let K of A.values()){let R=K.members?.map((m)=>S1.get(m)).filter(Boolean);if(R?.length)K.bounds=[0,1,2].map((m)=>Math.min(...R.map((O1)=>O1.bounds[m]))).concat([3,4,5].map((m)=>Math.max(...R.map((O1)=>O1.bounds[m]))))}for(let K of G1.models)if(!A.has(K.id))A.set(K.id,{id:K.id,name:"未命名建筑 "+K.id.split("/").pop(),district:"未命名建筑"});let z1=new Intl.Collator("zh-CN",{numeric:!0}),Z2=new Set(S.places.map((K)=>K.id)),X2=new Map;for(let K of[...A.values()].sort((R,m)=>z1.compare(R.name,m.name))){let R=Z2.has(K.id)?"校园地标":K.district||"建筑";if(!X2.has(R)){let m=document.createElement("optgroup");m.label=R,X2.set(R,m)}X2.get(R).append(new Option(K.name,K.id))}if(X2.has("校园地标"))C.append(X2.get("校园地标"));for(let[K,R]of X2)if(K!=="校园地标")C.append(R);let Q1=!1,m1=null,o1=0,n1,M2,s="",X1=!1,F1,y1,K2,Q2,J2,B,D=Y("place-card"),b=(K,R)=>[39.992-R/111034.48,116.304+K/85403.82];function V1(K){let R=A.get(K),m=S1.get(K);if(m)return[m.origin[0],m.origin[2]];if(R?.bounds)return[(R.bounds[0]+R.bounds[3])/2,(R.bounds[2]+R.bounds[5])/2];if(R?.point)return R.point;let O1=E.anchor(R);return[O1.x,O1.z]}function H1(K){let R=A.get(K);if(!R){D.hidden=!0;return}let m=R.campus==="thu"||(R.district||"").startsWith("清华")?"清华大学":"北京大学",O1=Z2.has(R.id)?"校园地标":R.district||"建筑";Y("place-kicker").textContent=O1.includes("清华")||O1.includes("北大")||O1==="校园地标"?O1+" · "+m:m+" · "+O1,Y("place-name").textContent=R.name;let E1=G6(R.name,R.aliases),f1=R.heightNote?"高度 "+R.heightNote:E1.length?"又称 "+E1.join(" · "):"",u1=Y("place-note");u1.textContent=f1,u1.hidden=!f1;let[u2,n2]=b(...V1(K));D.dataset.coords=u2.toFixed(5)+", "+n2.toFixed(5);let S2=Y("place-copy");S2.lastChild.textContent="复制坐标",S2.title=D.dataset.coords,D.hidden=!1}function n(K){if(K===s&&D.hidden===!K)return;if(s=K,C.value=K,H1(K),K)l(K)}function D1(){try{let K=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(K)?K.filter((R)=>typeof R==="string"):[]}catch{return[]}}function l(K){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([K,...D1().filter((R)=>R!==K)].slice(0,5)))}catch{}}Y("place-close").onclick=()=>{n(""),P2(),M1(),clearTimeout(M2),M2=setTimeout(s1,100)},Y("place-locate").onclick=()=>{if(s)f2(s)},Y("place-sun").onclick=()=>{let K=Y("env-button");if(K.getAttribute("aria-expanded")!=="true")K.click()},Y("place-copy").onclick=async()=>{let K=Y("place-copy"),R=K.lastChild;try{await navigator.clipboard.writeText(D.dataset.coords),R.textContent="已复制"}catch{R.textContent=D.dataset.coords}clearTimeout(K._reset),K._reset=setTimeout(()=>{R.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(D.hidden?0:D.offsetHeight)+"px")}).observe(D);let i1=new G2.Group;p1.add(i1);let k1=p0(j),A1=I0(p1,[...y.info.trees,...O.info.trees,...h.extraTrees||[],...h.streetTrees||[],...h.avenueTrees||[]],M1,h1.height,h.forms,()=>U1.invalidate(),X8.tier==="low"?new Set(h.streetTrees||[]):new Set,h.hedges||[]),U1=N5(p1,j,A1,h,h1.height,M1,()=>{clearTimeout(M2),M2=setTimeout(s1,180)},Y,I),V2={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(K)=>Q2?.top(K)},E=C5(A,S1,Z2,h1,f2,Y("pins"),G),z=()=>200/I1.zoom,u=f0(j,o,M1),L=V6({onLost(){if(delete G.dataset.ready,cancelAnimationFrame(o1),o1=0,u.stop(),X8.source!=="override"){let K=G3.indexOf(X8.tier);if(K>0)l3(G3[K-1],"recovery")}w("context")},onRestored(){delete G.dataset.ready,k1.invalidate(),U1.invalidate(),M1()},onGiveUp:()=>w("graphics")});if(H2)window.__bake={look:(K,R,m)=>I2(new G2.Vector3(K,0,R),45,30,m),ready:()=>X1&&Boolean(G.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:j,scene:p1,camera:I1,controls:g,env:U1,frames:k1,drawScene:(K)=>v(K),render:()=>w1(),motion:(K)=>{C1=K}};for(let K of["input","change"])$.addEventListener(K,()=>k1.invalidate(),!0);function v(K){let R=z(),m=R>900,{farDetail:O1}=c2(),E1=m&&(O1===0||R>1500&&O1<2),f1=!E1?1:O1===0&&R>1500?4:2;y.merge(m,f1),O.merge(m,f1),A1.coarse(E1),K2?.setWide(m),B?.setWide(m),F1?.setWide(m),y1?.setWide(m),U1.focus(g.target,I1);let u1=R>=350;if(u1)F1?.shadowPass(!0),y1?.shadowPass(!0);try{U1.renderShadow(k1.damageDraw)}finally{if(u1)F1?.shadowPass(!1),y1?.shadowPass(!1)}j.render(p1,K)}function W1(){if(X1&&Q1&&I()&&!o1)o1=requestAnimationFrame(w1)}let L1=0,$1=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],c=new Uint8Array(4096);function R1(){let K=j.getContext();if(!K||j.getRenderTarget())return;let R=G.getBoundingClientRect(),m=j.getPixelRatio();for(let O1 of $1){let E1=O1.getBoundingClientRect();if(!E1.width||E1.bottom<R.top||E1.top>R.bottom||E1.right<R.left||E1.left>R.right)continue;let f1=Math.min(32,Math.max(1,Math.round(E1.width*m))),u1=Math.min(32,Math.max(1,Math.round(E1.height*m))),u2=Math.round((E1.left-R.left+E1.width/2)*m-f1/2),n2=Math.round((R.bottom-E1.bottom+E1.height/2)*m-u1/2);try{K.readPixels(Math.max(0,u2),Math.max(0,n2),f1,u1,K.RGBA,K.UNSIGNED_BYTE,c)}catch{return}let S2=0,z2=0,C2=0;for(let G8=0;G8<f1*u1*4;G8+=16){let f8=(c[G8]*0.299+c[G8+1]*0.587+c[G8+2]*0.114)/255;S2+=f8,z2+=f8*f8,C2++}let $8=S2/C2,J8=Math.sqrt(Math.max(0,z2/C2-$8*$8)),Z8=$8<0.64&&($8>0.1||J8>0.06);if(window.__orbit)(window.__orbit.chrome??={})[O1.className.split(" ")[0]]={mean:+$8.toFixed(3),sd:+J8.toFixed(3),dense:Z8};if(O1.dataset.backdrop==="dense"!==Z8)if(Z8)O1.dataset.backdrop="dense";else delete O1.dataset.backdrop}}function M1(){k1.invalidate(),W1()}M1.damage=(K)=>{k1.damage(K),W1()};function w1(){if(o1=0,!I())return;if(!L.canDraw(j.getContext()))return;let K=y.thematic,R=c2(),m=X1&&!H2&&X8.tier!=="low"&&K.envPhysical.value&&K.water.value&&K.envIce.value<0.5&&z()<850&&u.eligible(I1)?1-G2.MathUtils.smoothstep(z(),600,850):0,O1=k1.capture(I1,(S2)=>{h1.set("waterMask",!0),T1.envHeightMask.value=1;try{v(S2)}finally{h1.set("waterMask",!1),T1.envHeightMask.value=0}},1,R.msaa,m>0?u.reach(I1):0),E1=performance.now();if(u.present(I1,O1,m),V2.center=g.target,E.render(I1,Q,z(),s,V2),!C1&&E1-L1>280)L1=E1,R1();if(!G.dataset.ready)G.dataset.ready="true",H.textContent="",X?.(!0),a0();if(V2.coordinates){let{x:S2,z:z2}=g.target,[C2,$8,J8,Z8]=O.info.bounds,G8=S2>=C2&&S2<=J8&&z2>=$8&&z2<=Z8;Y("ground-readout").textContent=(116.304+S2/85403.82).toFixed(5)+"° E　"+(39.992-z2/111034.48).toFixed(5)+"° N"+(G8?"　地形约 "+(h1.height(S2,z2)+h1.info.datum).toFixed(1)+" m":"")}let f1=V(g.getAzimuthalAngle()),u1=90-V(g.getPolarAngle()),u2=V(Math.atan2(Math.sin(W(f1)),Math.sin(W(u1))*Math.cos(W(f1))));Y("north").style.transform="rotate("+u2+"deg)";{let S2=Y("angle"),z2=Math.round(u1)+"°";if(S2.value!==z2)S2.value=z2,S2.setAttribute("aria-label","俯角 "+z2),S2.title="俯角 "+z2+"（视线与地面的夹角）"}let n2=q?"":(0.12+0.88*G2.MathUtils.smoothstep(z(),220,1500)).toFixed(2);if(M&&M.style.opacity!==n2)M.style.opacity=n2;G.dataset.azimuth=f1.toFixed(2),G.dataset.pitch=u1.toFixed(2),G.dataset.span=z().toFixed(2)}let C1=!1,d1;function N1(){if(!X1||!Q1||!I()||n1)return;n1=setTimeout(()=>{if(n1=0,!I())return;I1.updateMatrixWorld();let K=z()/Math.max(1,U.clientHeight),R=(U.clientWidth+U.clientHeight)*K;for(let m of[y,O])m.detail(K,g.target,R);K2?.detail(K),F1?.update(I1,U,z(),s),y1?.update(I1,U,z(),s),Q2?.update(I1,U,z()),A1.update(g.target,z(),{azimuth:g.getAzimuthalAngle(),pitch:Math.PI/2-g.getPolarAngle(),aspect:I1.right/I1.top}),J2?.update(g.target,z())},C1?150:85)}function s1(){if(!I())return;let K=new URLSearchParams;if(U1.write(K),s)K.set("place",s);if(X8.source==="override")K.set("quality",X8.tier);K.set("at",[g.target.x,g.target.y,g.target.z].map((m)=>m.toFixed(1)).join(",")),K.set("orbit",[V(g.getAzimuthalAngle()),90-V(g.getPolarAngle()),z()].map((m)=>m.toFixed(1)).join(",")),history.replaceState(null,"","#"+K),J?.();let R=Y("pixel-link");if(R.setAttribute("data-camera-link",""),R.href="index.html?pixel=1#"+K,Y("atlas-link").href="pixel.html#"+K,q)$.querySelector("nav [data-resume=orbit]").href="index.html#"+K}function P2(){if(m1)m1=null,A1.cut(null)}function g1(){if(m1&&(s!==m1.id||z()>320||Math.hypot(g.target.x-m1.tx,g.target.z-m1.tz)>45))P2();h0(I1,g,O.info.bounds),W1(),N1(),clearTimeout(M2),M2=setTimeout(s1,220)}g.addEventListener("change",g1);function I2(K,R,m,O1,E1=20){g.maxPolarAngle=W(90-E1);let f1=W(q?45:R),u1=W(q?30:Z(m,E1,65)),u2=3600;g.target.copy(K),I1.position.set(K.x+u2*Math.sin(f1)*Math.cos(u1),K.y+u2*Math.sin(u1),K.z+u2*Math.cos(f1)*Math.cos(u1)),I1.zoom=Z(200/O1,g.minZoom,g.maxZoom),I1.updateProjectionMatrix(),g.update(),g1()}let F2=new G2.Vector2;function D2(){if(!I())return;let{clientWidth:K,clientHeight:R}=U,m=K/R;I1.left=-100*m,I1.right=100*m,I1.top=100,I1.bottom=-100,g.minZoom=200/Math.max(5700,6000/m),g.maxZoom=50;let O1=c2(),E1=q?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,O1.maxDpr,Math.sqrt(O1.pixelBudget/(K*R)));G.style.imageRendering=q?"pixelated":"auto";let f1=j.getSize(F2);if(j.getPixelRatio()!==E1||f1.x!==K||f1.y!==R)j.setPixelRatio(E1),j.setSize(K,R,!1);k1.invalidate(),I1.updateProjectionMatrix(),g1()}g.addEventListener("start",()=>{if(clearTimeout(d1),C1)return;C1=!0,$.classList.add("manipulating"),Q2?.motion(!0),U1.motion(!0)}),g.addEventListener("end",()=>{clearTimeout(d1),d1=setTimeout(()=>{if(C1=!1,$.classList.remove("manipulating"),Q2?.motion(!1),U1.motion(!1),!I())return;N1(),W1()},360)});let k2=null,r1=null,e1=null,g2=()=>{return k2??=[...y.info.trees,...O.info.trees,...h.extraTrees||[],...h.streetTrees||[],...h.avenueTrees||[]].map(([,K,R,m])=>{let O1=h1.height(K,R);return[K,R,O1+8.3*m,O1+2.6*m,3.4*m]}),r1??=r8.flatMap((K)=>K.replaces.map((R)=>S1.get(R)).filter(Boolean).map((R)=>({id:R.id,bounds:R.bounds}))),{boxes:r1,trees:k2}},d2=null,H8=null;function x2(K){if(d2)return d2[K]||null;H8??=s2("data/building-fronts.json").then((R)=>{if(d2=R,e1&&s===e1.id&&e1.view?.equals(I1.position)&&I1.zoom===e1.zoom)f2(e1.id)},()=>{d2={}});return}function y2(K,R,m){if(!R||Q.clientWidth>=Q.clientHeight)return{};if(K)return K.roof?{roof:K.roof,over:0,...K.near?{least:K.near}:{}}:{};return m<=P0+1?{roof:0.25,over:0.2}:{}}function f2(K){if(K==="thu/avenue"){v2("avenue");return}let R=A.get(K),m=R?.bounds?R.members.map((O8)=>S1.get(O8)).filter(Boolean):null,O1=S1.get(K)||(m?{bounds:R.bounds}:null);if(!R)return;n(K),e1=null,P2();let E1=r8.find((O8)=>O8.place===K&&O8.at),f1,u1;if(O1)u1=O1.bounds,f1=m?new G2.Vector3((u1[0]+u1[3])/2,u1[1],(u1[2]+u1[5])/2):new G2.Vector3(...O1.origin);else if(E1){let[O8,w8]=E1.at,p8=h1.height(O8,w8),L8=E1.radius;f1=new G2.Vector3(O8,p8+1,w8),u1=[O8-L8*0.7,p8,w8-L8*0.7,O8+L8*0.7,p8+Math.max(3,Math.min(10,L8*0.6)),w8+L8*0.7]}else f1=E.anchor(R),u1=[f1.x-3,f1.y-0.5,f1.z-3,f1.x+3,f1.y+3,f1.z+3];let u2=Math.max(0.95,Q.clientWidth/Q.clientHeight),n2=Math.hypot(u1[3]-u1[0],u1[5]-u1[2]),S2=u1[4]-u1[1],z2=Math.max(22,1.24*n2/u2,1.2*(n2*0.48+S2*0.85));if(!O1&&!E1)z2=K==="relation/21716245"?320:135;let C2=M0(K)||(m?.length?M0(m[0].id):null);if(C2?.phone&&Q.clientWidth<Q.clientHeight)C2={...C2,...C2.phone};let $8=!C2&&O1&&!m?x2(K):null,J8=C2?C2.azimuth:$8?$8[2]:O1||E1?0:V(g.getAzimuthalAngle()),Z8=C2?C2.tilt:O1||E1?P0:Math.min(45,90-V(g.getPolarAngle())),G8=C2?.look||C2?.front||($8?$8.slice(0,2):null);if(C2)z2=Math.max(z2,30);if(C2?.extent)z2=C2.extent;let f8=f1;if((O1||E1)&&!q){let O8=[F1?.surfaces(),y1?.surfaces()].filter(Boolean);e1=O8.length<2||$8===void 0?{id:K}:null;let w8=$6({meshes:O8,...g2()},(u1[0]+u1[3])/2,(u1[2]+u1[5])/2,Math.min(260,Math.max(90,z2*1.6)),new Set([K,...(m||[]).map((m8)=>m8.id)])),p8=!!(C2||$8);if(!p8&&O1)J8=(u1[3]-u1[0]>=u1[5]-u1[2]?[0,180]:[-90,90]).map((y8)=>[y8,O3(w8,u1,y8,Z8,!1)+(y8===0||y8===-90?0:0.04)]).sort((y8,W3)=>y8[1]-W3[1])[0][0];let L8=C2?.tilt<m3,i8=L8?{azimuth:J8,pitch:Math.max(E0,Z8)}:J6(w8,u1,J8,Z(Z8,m3,p3),{turn:!0,maxPitch:p3,turnLimit:C2?30:p8?45:90,trees:!p8,entrance:G8});if(Math.abs(i8.azimuth-J8)>20)G8=null;J8=i8.azimuth,Z8=i8.pitch;let T8=O2(),W8=Z6(u1,J8,Z8,{entrance:G8,aspect:Q.clientWidth/Q.clientHeight,free:T8.free,shift:(T8.bottom-T8.top)/2/T8.height,extent:C2?.extent||0,least:C2?30:22,low:C2?.low,wall:C2?.wall,...y2(C2,O1&&!m,Z8)});if(window.__orbit)window.__orbit.focus={id:K,azimuth:J8,pitch:Z8,...W8};z2=W8.extent,f8=new G2.Vector3(...W8.target);let V3=C2?.look?C2.front:W8.entrance;V2.focusPin=C2?.front?{id:K,pt:new G2.Vector3(V3[0],u1[4]+1.3,V3[1])}:null;let P3=O3(w8,u1,J8,Z8,!0,W8.entrance);if(L8||P3-O3(w8,u1,J8,Z8,!1,W8.entrance)>0.05){let m8=W(J8);m1={id:K,x:W8.entrance[0],z:W8.entrance[1],dx:Math.sin(m8),dz:Math.cos(m8),r:L8?Z(0.45*W8.extent*Q.clientWidth/Q.clientHeight,4,40):Z(0.3*W8.width,4,14),tx:W8.target[0],tz:W8.target[2],...L8?{back:6}:{},length:Z((L8?20:16)/Math.tan(W(Z8)),25,L8?80:60)},A1.cut(m1)}}if(I2(f8,J8,Z8,z2,Math.min(m3,Z8)),e1)e1.view=I1.position.clone(),e1.zoom=I1.zoom}let U8=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],z8=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],Y1=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],_1=()=>Q.clientWidth<Q.clientHeight||Q.clientHeight<600;function O2(){let K=Q.getBoundingClientRect(),R=0,m=0;for(let O1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let E1=O1.getBoundingClientRect();if(!E1.height||E1.bottom<K.top||E1.top>K.bottom)continue;if((E1.top+E1.bottom)/2-K.top<K.height/2){if(!O1.matches(".location")||_1()&&E1.width>0.35*K.width)R=Math.max(R,E1.bottom-K.top)}else m=Math.max(m,K.bottom-E1.top)}if(!D.hidden){let O1=D.getBoundingClientRect(),E1=parseFloat(getComputedStyle(D).translate.split(" ")[1])||0;if(O1.height&&O1.width>0.5*K.width)m=Math.max(m,K.bottom-(O1.top-E1)+10)}return{height:K.height,top:R,bottom:m,free:Z((K.height-R-m)/K.height,0.45,1)}}function A2(K,{pitch:R,from:m,to:O1,prefer:E1,side:f1,cost:u1,depth:u2=1.06}){let n2=Q.clientWidth/Q.clientHeight,S2=W(R),z2=null,{height:C2,top:$8,bottom:J8,free:Z8}=O2();for(let i8=m;i8<=O1;i8+=5){let T8=W(i8),W8=[Math.sin(T8)*Math.cos(S2),Math.sin(S2),Math.cos(T8)*Math.cos(S2)],V3=[Math.cos(T8),-Math.sin(T8)],P3=[W8[1]*-Math.sin(T8),W8[2]*Math.cos(T8)-W8[0]*-Math.sin(T8),-W8[1]*Math.cos(T8)],m8=1/0,y8=-1/0,W3=1/0,T3=-1/0;for(let[S0,j0]of K){let z0=S0*V3[0]+j0*V3[1],k0=S0*P3[0]+j0*P3[2];m8=Math.min(m8,z0),y8=Math.max(y8,z0),W3=Math.min(W3,k0),T3=Math.max(T3,k0)}let T0=Math.max((T3-W3)*u2/Z8,(y8-m8)*f1/n2),R0=T0*(1+u1*Math.abs(i8-E1));if(!z2||R0<z2.cost)z2={a:i8,cost:R0,extent:T0,cx:(m8+y8)/2,cy:(W3+T3)/2,xs:V3,up:P3}}let{xs:G8,up:f8,cx:O8}=z2,w8=z2.cy+($8-J8)/2/C2*z2.extent,p8=G8[0]*f8[2]-G8[1]*f8[0],L8=new G2.Vector3((O8*f8[2]-G8[1]*w8)/p8,0,(G8[0]*w8-O8*f8[0])/p8);I2(L8,z2.a,R,z2.extent)}function _2(){if(n(""),_1()){A2([...z8,...Y1],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let K=Q.clientWidth/Q.clientHeight;A2(U8,{pitch:59,from:-40,to:50,prefer:10,side:K<1?1.1:1.04,cost:K<1?0.001:0.003})}function j2(){let K=new URLSearchParams(location.hash.slice(1)),R=N2[K.get("place")]||K.get("place"),m=B6(location.hash);if(m)l3(m,"override"),X8.source="override";if(K.get("detail")==="lean"||K.get("detail")==="full")Q6(K.get("detail")==="lean");U1.restore(K);let O1=K.get("at")?.split(",").map(Number),E1=K.get("orbit")?.split(",").map(Number);if(O1?.length===3&&E1?.length===3&&[...O1,...E1].every(Number.isFinite)&&E1[2]>0){n(A.has(R)?R:""),I2(new G2.Vector3(Z(O1[0],O.info.bounds[0],O.info.bounds[2]),Z(O1[1],-10,100),Z(O1[2],O.info.bounds[1],O.info.bounds[3])),E1[0],E1[1],E1[2],Z(E1[1],E0,20));return}if(K.get("view")==="avenue"){v2("avenue");return}if(K.get("view")==="thu"){v2("thu");return}if(K.get("view")==="pku"){v2("pku");return}if(K.get("view")==="all"){_2();return}if(A.has(R)){f2(R);return}_2()}function v2(K){if(n(""),K==="all"){_2();return}if(K==="avenue"){I2(new G2.Vector3(575,0,-950),0,64,Math.max(3470,850*Q.clientHeight/Q.clientWidth));return}if(_1()){let R=Q.clientWidth<Q.clientHeight;if(K==="thu")A2(Y1,{pitch:55,from:-25,to:25,prefer:10,side:R?0.92:1.06,cost:0.002});else A2(z8,{pitch:R?60:55,from:-10,to:40,prefer:20,side:R?0.8:1.1,cost:0.002});return}if(K==="thu")I2(new G2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*Q.clientHeight/Q.clientWidth));else I2(new G2.Vector3(-130,0,0),38,53,Math.max(1680,2540*Q.clientHeight/Q.clientWidth))}Y("campus-view").onchange=(K)=>{v2(K.target.value),K.target.value=""},y.onChange(M1),O.onChange(M1),p1.add(y.mesh,O.mesh);let o2=0;function e2(){if(o2++,N?.(o2===2?96:85,o2===2?"正在绘制首帧":"正在组装校园建筑"),o2===2){if(U1.invalidate(),X1=!0,e1&&s===e1.id&&e1.view?.equals(I1.position)&&I1.zoom===e1.zoom)f2(e1.id)}N1(),M1()}if(F1=O0(i1,t,M1,e2,w,y.thematic,"art/3d/",I,(K)=>A.get(K)?.name),y1=O0(i1,K1,M1,e2,w,O.thematic,"art/tsinghua/",I,(K)=>A.get(K)?.name),Q2=o5(i1,[{campus:"pku",models:G1.models,architecture:F1},{campus:"thu",models:j1.models,architecture:y1}],h1.height,M1,()=>U1.recast()),J2=Y6(p1,[{campus:"pku",architecture:F1},{campus:"thu",architecture:y1}],h1.height,M1),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:F1,thuArchitecture:y1,landmarks:Q2,streetLife:J2,scene:p1,camera:I1,terrain:h1.height,catalogs:[G1,j1]};K2=L5(p1,y,M1,h1.height,e,O.thematic);let A8=J5();B=Z5(p1,O,A8,M1),Y5(K2.roads,h1.height,O.info.bounds,O,X5(),M1),Promise.allSettled([e.heavy,A8,A1.loaded]).then(s0);let P,x=new Promise((K)=>{P=K});Promise.all([S3,x]).then(()=>{let K=[F1,y1].filter((R)=>R.inView(I1)).map((R)=>R.requestAppearance());return Promise.allSettled(K)}).then(n0),N?.(74,"正在组装校园建筑");{let K=new G2.WebGLRenderTarget(1,1);j.setRenderTarget(K),j.compileAsync(p1,I1).catch(()=>{}).finally(()=>K.dispose()),j.setRenderTarget(null)}let d=Y("zone-legend"),i=Y("zone-list"),x1=[[y,K2.data.districts],[O,O.info.districts]].flatMap(([K,R])=>R.map((m,O1)=>{let E1=[1,3,5].map((u1)=>parseInt(m.color.slice(u1,u1+2),16)/255);K.thematic.zoneColors.value[O1].set(...E1);let f1=document.createElement("button");return f1.type="button",f1.textContent=m.name,f1.style.setProperty("--zone",m.color),i.append(f1),f1.setAttribute("aria-pressed","false"),f1.onclick=()=>{i.querySelectorAll("button").forEach((C2)=>C2.setAttribute("aria-pressed",String(C2===f1))),y.set("activeZone",-1),O.set("activeZone",-1),K.set("activeZone",O1+1),n("");let[u1,u2,n2,S2]=m.bounds,z2=new G2.Vector3((u1+n2)/2,h1.height(...m.center),(u2+S2)/2);I2(z2,0,64,Math.max((n2-u1)*Q.clientHeight/Q.clientWidth,S2-u2)*1.28+35)},{name:m.name,pt:new G2.Vector3(m.center[0],h1.height(...m.center)+2,m.center[1])}}));function v1(){h1.set("activeZone",0),i.querySelectorAll("button").forEach((K)=>K.setAttribute("aria-pressed","false")),_2()}Y("drive-arrows").onchange=(K)=>{K2.guide.visible=K.target.checked,B.guide.visible=K.target.checked,M1()},Y("zone-all").onclick=v1,Y("districts").onchange=(K)=>{let R=K.target.checked;if(d.hidden=!R,h1.set("districtView",R),V2.zones=R?x1:null,R)v1();p2(),M1()};let l1=new G2.BufferGeometry,q2=[];for(let[K,R]of p.points)q2.push(K,h1.height(K,R)+0.15,R);l1.setAttribute("position",new G2.Float32BufferAttribute(q2,3));let $2=new G2.Points(l1,new G2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));$2.visible=!1,$2.renderOrder=3,p1.add($2),new ResizeObserver(()=>{T(),D2()}).observe(Q),B8(()=>{D2(),N1(),M1()});function U2(K,R=0){I2(g.target.clone(),V(g.getAzimuthalAngle())+K,90-V(g.getPolarAngle())+R,z(),90-V(g.maxPolarAngle))}function b2(K){I1.zoom=Z(I1.zoom*K,g.minZoom,g.maxZoom),I1.updateProjectionMatrix(),g.update(),g1()}C.onchange=()=>{let K=C.value;if(Y("find-place").value)Y("find-place").value="",H3();K?f2(K):_2()},Y("fit").onclick=_2,Y("north").onclick=()=>U2(-V(g.getAzimuthalAngle())),Y("plus").onclick=()=>b2(1.35),Y("minus").onclick=()=>b2(0.7407407407407407),Y("turn-left").onclick=()=>U2(-45),Y("turn-right").onclick=()=>U2(45);let T2=Y("map-layers"),B2=Y("layers-button"),P8;function F8(K){if(k3(T2,B2,K),!K)return;let R=A.get(s),m=Y("place-evidence");if(m.replaceChildren(),!R?.source)return;P8??=fetch("data/appearance-references.json").then((O1)=>{if(!O1.ok)throw Error(O1.status);return O1.json()}).catch(()=>{return P8=null,{}}),P8.then((O1)=>{let E1=O1[R.id];if(!E1||s!==R.id||T2.hidden||!m.isConnected)return;let f1=document.createElement("p");if(f1.textContent=E1.note+" ",E1.url){let u1=document.createElement("a");u1.href=E1.url,u1.target="_blank",u1.rel="noreferrer",u1.textContent="复核资料",f1.append(u1)}m.querySelector("[data-appearance]")?.remove(),f1.dataset.appearance="",m.append(f1)}),m.append(document.createTextNode(R.name+(R.heightNote?" · "+R.heightNote:"")+"。"+(R.formNote||"")+" "));for(let[O1,E1]of[[R.source,"位置来源"],[R.guide,R.heightNote?"标高依据":"校方导览"],[R.formSource,"立面资料"]]){if(!O1||!/^https?:/.test(O1))continue;let f1=document.createElement("a");f1.href=O1,f1.target="_blank",f1.rel="noreferrer",f1.textContent=E1,m.append(f1," ")}}B2.onclick=()=>F8(B2.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(K)=>{if(!T2.hidden&&!T2.contains(K.target)&&!B2.contains(K.target)&&!(z3()&&K.target.closest("#orbit-canvas,#pins"))&&!K.target.closest(".zoom,.orientation"))F8(!1)}),B2.addEventListener("keydown",(K)=>{if(K.key==="Escape")F8(!1)}),T2.addEventListener("keydown",(K)=>{if(K.key==="Escape")F8(!1),B2.focus()});function p2(){let K=Number(Y("basemap").value),R=K===0,m=R&&!V2.contours;Y("terrain-note").hidden=!V2.contours,V2.flat=!m,U1.physical(m&&!Y("districts").checked&&!T2.querySelector("[data-layer=canopyHeights]").checked&&!T2.querySelector("[data-layer=compareWater]").checked),h1.set("baseline",K),i1.visible=m;let O1=T2.querySelector("[data-layer=roads]").checked;if(K2.roads.visible=R&&O1,B.roads.visible=m&&O1,K2.sports.visible=R,B.sports.visible=m,A1.group.visible=m&&Y("trees").checked,Y("trees").disabled=!m,Y("outline-control").hidden=R,Y("baseline-credit").hidden=R,Y("raster-credit").hidden=R,Y("raster-credit").textContent=K===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",K===3)Y("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(K===1)Y("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(K===2)Y("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";M1()}Y("source-photo").addEventListener("click",()=>{let{x:K,z:R}=g.target,m=Math.max(55,Math.min(650,z()*0.54)),O1=[116.304+(K-m)/85403.82,39.992-(R+m)/111034.48,116.304+(K+m)/85403.82,39.992-(R-m)/111034.48],E1=new URLSearchParams({bbox:O1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});Y("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+E1}),Y("imagery-link").addEventListener("click",()=>{let{x:K,z:R}=g.target,m=new URL("https://www.arcgis.com/apps/mapviewer/index.html");m.search=new URLSearchParams({basemap:"satellite",center:[116.304+K/85403.82,39.992-R/111034.48].map((O1)=>O1.toFixed(6)).join(","),level:"18"}),Y("imagery-link").href=m.href}),Y("basemap").onchange=p2,Y("outlines").onchange=(K)=>{h1.set("outlines",K.target.checked),M1()},Y("trees").onchange=p2,Y("name-density").onchange=(K)=>{V2.density=K.target.value,M1()},Y("history-trees").onchange=(K)=>{$2.visible=K.target.checked,Y("history-legend").hidden=!$2.visible,M1()},Y("coordinates").onchange=(K)=>{V2.coordinates=K.target.checked,Y("ground-readout").hidden=!K.target.checked,Y("map-centre").hidden=!K.target.checked,M1()},Y("laser-points").onchange=(K)=>{V2.laser=K.target.checked,M1()};for(let K of T2.querySelectorAll("[data-layer]"))K.onchange=()=>{let R=K.dataset.layer;if(h1.set(R,K.checked),R==="roads")K2.roads.visible=K.checked&&Number(Y("basemap").value)===0,B.roads.visible=K2.roads.visible&&!V2.contours;if(R==="contours")V2.contours=K.checked,Y("height-legend").hidden=!K.checked,p2();if(R==="canopyHeights"||R==="compareWater")p2();if(R==="canopyHeights")Y("canopy-legend").hidden=!K.checked;if(R==="compareWater")Y("water-legend").hidden=!K.checked;M1()};Y("contour-step").onchange=(K)=>{V2.interval=Number(K.target.value),h1.set("interval",V2.interval),T2.querySelector("[data-layer=contours]").checked=!0,h1.set("contours",!0),V2.contours=!0,Y("height-legend").hidden=!1,p2(),M1()};let t2=Y("find-place"),V8=[...C.options].filter((K)=>K.value),Y3=new Map(V8.map((K)=>[K.value,K])),Q3=(K)=>!!r8.find((R)=>R.place===K||R.replaces.includes(K)||R.clip?.model===K)||!!A.get(K)?.members?.some((R)=>r8.some((m)=>m.replaces.includes(R))),B3=U6(V8.map((K)=>A.get(K.value)||{id:K.value,name:K.textContent}),{landmark:Q3,featured:(K)=>Z2.has(K.id)||!!K.major,locate:(K)=>{let R=S1.get(K.id),m=R?R.origin:E.anchor(K);return R?[m[0],m[2]]:[m.x,m.z]}}),a1=(K,R,m)=>{let O1=!1;for(let E1=0,f1=K.length-1;E1<K.length;f1=E1++){let[u1,u2]=K[E1],[n2,S2]=K[f1];if(u2>m!==S2>m&&R<(n2-u1)*(m-u2)/(S2-u2)+u1)O1=!O1}return O1},l2=()=>{let{x:K,z:R}=g.target;return{campus:a1(Y1,K,R)?"thu":"pku",at:[K,R]}},x8={thu:"清华",pku:"北大"},k8=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),R2=Y("place-matches"),b8=new Map(V8.map((K)=>[K,K.parentElement])),n8=!1;function $3(K){if(!K)return;if(t2.value="",R2.hidden=!0,H3(),f2(K.value),t2.blur(),R2.contains(document.activeElement))Q.focus({preventScroll:!0})}function H3(){let K=t2.value.trim().toLowerCase(),R=l2(),m=K?B3(K,R).map((E1)=>Y3.get(E1.id)):V8,O1=K?[]:D1().map((E1)=>Y3.get(E1)).filter(Boolean);if(!R2.hidden)R2.hidden=!K&&!O1.length;if((K||O1.length)&&document.activeElement===t2){R2.replaceChildren();let E1=new Map;if(!K)E1.set("最近",O1);for(let f1 of K?m.slice(0,8):[]){let u1=A.get(f1.value)?.campus==="thu"?"thu":"pku",u2=b8.get(f1).label,n2=u1===R.campus||u2.includes(x8[u1])?u2:u2+" · "+x8[u1];if(!E1.has(n2))E1.set(n2,[]);E1.get(n2).push(f1)}for(let[f1,u1]of E1){let u2=document.createElement("div");u2.className="match-section",u2.setAttribute("role","presentation"),u2.textContent=f1,R2.append(u2);for(let n2 of u1){let S2=document.createElement("button");S2.type="button",S2.title=n2.textContent,S2.setAttribute("aria-label",n2.textContent+"，"+f1);let z2=document.createElement("i"),C2=document.createElement("span"),$8=document.createElement("b");z2.className="match-glyph",z2.setAttribute("aria-hidden","true"),z2.innerHTML=y0(n2.textContent,b8.get(n2).label),$8.textContent=n2.textContent,C2.append($8),S2.append(z2,C2),S2.onclick=()=>$3(n2),R2.append(S2)}}if(K&&!m.length){let f1=document.createElement("p");f1.textContent="没有匹配的地点",R2.append(f1)}if(!k8.matches){let f1=t2.closest(".location");R2.style.top=f1.offsetTop+f1.offsetHeight+8+"px",R2.style.left=f1.offsetLeft+"px",R2.style.width=Math.max(f1.offsetWidth,340)+"px"}R2.hidden=!1}if(!k8.matches||n8){if(K||n8){for(let E1 of X2.values())E1.replaceChildren();for(let E1 of k8.matches?V8:m)b8.get(E1).append(E1)}n8=!!K&&!k8.matches,C.options[0].textContent=K&&!m.length?"没有匹配的地点":"浏览校园",C.value=n8?"":s}return m[0]}function L0(){if(k8.matches&&document.activeElement===t2)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",L0),t2.onfocus=()=>{L0(),H3()},t2.oninput=H3,t2.onkeydown=(K)=>{if(K.isComposing)return;if(K.key==="Enter")$3(H3()),K.preventDefault();if(K.key==="ArrowDown"&&!R2.hidden)K.preventDefault(),R2.querySelector("button")?.focus();if(K.key==="Escape")R2.hidden=!0,t2.blur()};let C0=(K)=>{if(!R2.contains(K.relatedTarget)&&K.relatedTarget!==t2)R2.hidden=!0};t2.addEventListener("focusout",C0),R2.addEventListener("focusout",C0),R2.onkeydown=(K)=>{if(K.key==="Escape"){t2.focus(),R2.hidden=!0;return}if(K.key==="ArrowDown"||K.key==="ArrowUp"){K.preventDefault();let R=[...R2.querySelectorAll("button")],m=R.indexOf(K.target);(K.key==="ArrowDown"?R[m+1]:R[m-1]||t2)?.focus()}},k8.addEventListener("change",()=>{R2.hidden=!0,H3()});let a8=null;G.addEventListener("pointerdown",(K)=>{a8=K.isPrimary&&K.button===0&&!K.shiftKey?[K.clientX,K.clientY]:null}),G.addEventListener("pointercancel",()=>a8=null),G.addEventListener("pointermove",(K)=>{if(a8&&Math.hypot(a8[0]-K.clientX,a8[1]-K.clientY)>4)a8=null});function q0(K,R){if(!X1||!i1.visible)return;let m=G.getBoundingClientRect();k.set((K-m.left)/m.width*2-1,1-(R-m.top)/m.height*2),_.setFromCamera(k,I1);let O1=[F1.pick(_),y1.pick(_),Q2.pick(_)].filter(Boolean).sort((E1,f1)=>E1.distance-f1.distance)[0];if(O1)f2(O1.id)}G.addEventListener("pointerup",(K)=>{if(a8)q0(K.clientX,K.clientY);a8=null});let D6=v0(G,{read:()=>({x:g.target.x,z:g.target.z,heading:V(g.getAzimuthalAngle()),pitch:90-V(g.getPolarAngle()),span:z()}),apply:(K)=>I2(new G2.Vector3(K.x,g.target.y,K.z),K.heading,K.pitch,K.span),limits:()=>({min:200/g.maxZoom,max:200/g.minZoom}),fixed:()=>q,start:()=>g.dispatchEvent({type:"start"}),end:()=>g.dispatchEvent({type:"end"}),pick:q0});return window.addEventListener("keydown",(K)=>{if(!I()||K.target.closest?.("select,input,a,button")||K.ctrlKey||K.metaKey)return;switch(K.key){case"ArrowLeft":U2(-10);break;case"ArrowRight":U2(10);break;case"ArrowUp":U2(0,5);break;case"ArrowDown":U2(0,-5);break;case"+":case"=":b2(1.25);break;case"-":b2(0.8);break;case"Home":_2();break;default:return}K.preventDefault()}),G.addEventListener("webglcontextlost",(K)=>{K.preventDefault(),L.lose()}),G.addEventListener("webglcontextrestored",()=>L.restore()),{resume(K){let R=new URLSearchParams(location.search).get("pixel")==="1",m=R&&new URLSearchParams(location.search).get("panel")==="weather"&&(!Q1||K);q=R,g.enableRotate=!q,$.classList.toggle("fixed-projection",q),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",q);for(let E1 of $.querySelectorAll("nav a"))if(E1.dataset.resume===(q?"pixel":"orbit"))E1.setAttribute("aria-current","page");else E1.removeAttribute("aria-current");if(q)q1(!1);else q1(Y("rotate-mode").getAttribute("aria-pressed")==="true");if(Y("north").disabled=q,q)document.title="云上校园 · 等距模式";if(U1.resume(),T(),D2(),!Q1)I2(new G2.Vector3,40,34,320),Q1=!0,K=!0;if(K)j2();if(P(),m&&Y("env-panel").hidden)Y("env-button").click();s1(),N1(),M1()},suspend(){if(D6.cancel(),U1.suspend(),k1.release(),u.release(),clearTimeout(d1),C1=!1,$.classList.remove("manipulating"),Q2?.motion(!1),U1.motion(!1),clearTimeout(M2),clearTimeout(n1),n1=0,cancelAnimationFrame(o1),o1=0,F8(!1),Y("env-button").getAttribute("aria-expanded")==="true")Y("env-button").click()},flush:s1}}export{d9 as mountOrbit};
