import{a as d8,b as u0,c as Y6,d as B6,e as M6,f as H6,g as N6}from"./app-mnbkwz3q.js";import{la as u3,ma as C8,na as u2,oa as K6}from"./app-hfxnr8w7.js";import{pa as r3,qa as B5,ra as E3,sa as Z3,ua as J3,va as a3}from"./app-3k7vrh9e.js";import{Ja as S3,Ka as V3,La as d2,Ma as P2,Na as Z6,Oa as d3,Pa as Z8,Qa as X6,Ra as Q6,Ta as j3}from"./app-4c34shaw.js";import{rc as o}from"./app-ch9kdhag.js";function w0($,X,Q,N,L){let K=Q.heading*Math.PI/180,M=Q.span/L,B=($-N/2)*M,D=(X-L/2)*M/Math.sin(Q.pitch*Math.PI/180);return[B*Math.cos(K)+D*Math.sin(K),D*Math.cos(K)-B*Math.sin(K)]}function g0([$,X]){let Q=X.x-$.x,N=X.y-$.y;return{x:($.x+X.x)/2,y:($.y+X.y)/2,distance:Math.max(1,Math.hypot(Q,N)),angle:Math.atan2(N,Q)}}function W6($,X,Q){if(Q)return"transform";let[N,L]=X.map((B,D)=>({x:B.x-$[D].x,y:B.y-$[D].y})),K=Math.hypot(N.x+L.x,N.y+L.y)/2,M=Math.hypot(N.x-L.x,N.y-L.y)/2;if(K>=5&&K>M*1.4&&N.x*L.x+N.y*L.y>0)return"orbit";if(M>=5)return"transform";return null}function G6($,X,Q,N,L,K,M,B){let D={...$},V=X[0],W=Q[0];if(Q.length===2){if(V=g0(X),W=g0(Q),N==="orbit")return D.heading-=(W.x-V.x)*0.3,D.pitch=Math.max(20,Math.min(65,$.pitch-(W.y-V.y)*0.22)),D;D.span=Math.min(B.max,Math.max(B.min,$.span*V.distance/W.distance));let G=W.angle-V.angle;if(!L)D.heading+=Math.atan2(Math.sin(G),Math.cos(G))*180/Math.PI}let Y=w0(V.x,V.y,$,K,M),H=w0(W.x,W.y,D,K,M);return D.x+=Y[0]-H[0],D.z+=Y[1]-H[1],D}function b0($,{read:X,apply:Q,limits:N,fixed:L,start:K,end:M,pick:B}){let D=new Map,V=[],W=[],Y=null,H=null,G=0,U=()=>Array.from(D.values());function O(){if(cancelAnimationFrame(G),G=0,!D.size||D.size>2)return;let z=U();if(z.every((T,s)=>T.x===V[s].x&&T.y===V[s].y))return;if(z.length===2){let T=W6(W,z,L());if(T)Y=T,W=z;if(!Y)return}if(z.length===1&&H)return;Q(G6(X(),V,z,Y,L(),$.clientWidth,$.clientHeight,N())),V=z}function j(){V=U(),W=V,Y=null}function S(z){let T=$.getBoundingClientRect();return{x:z.clientX-T.left,y:z.clientY-T.top}}function I(z){if(z.pointerType!=="touch")return;z.stopImmediatePropagation(),O();let T=S(z);if(H=D.size===0?T:null,!D.size)K();D.set(z.pointerId,T),$.setPointerCapture(z.pointerId),j()}function _(z){if(!D.has(z.pointerId))return;z.stopImmediatePropagation();let T=S(z);if(H&&Math.hypot(H.x-T.x,H.y-T.y)>4)H=null;if(D.set(z.pointerId,T),!G)G=requestAnimationFrame(O)}function R(z){if(!D.has(z.pointerId))return;if(z.stopImmediatePropagation(),z.type==="pointerup")_(z);else H=null;if(O(),D.delete(z.pointerId),j(),!D.size){if(M(),H)B(z.clientX,z.clientY)}H=null}function q(){cancelAnimationFrame(G),G=0,H=null;let z=[...D.keys()];D.clear(),j();for(let T of z)if($.hasPointerCapture(T))$.releasePointerCapture(T);if(z.length)M()}for(let[z,T]of Object.entries({pointerdown:I,pointermove:_,pointerup:R,pointercancel:R,lostpointercapture:R}))$.addEventListener(z,T,!0);return window.addEventListener("blur",q),{cancel:q}}import*as g2 from"three";import*as U2 from"three";var A1={envSun:{value:new U2.Vector3(0,1,0)},envBeam:{value:new U2.Vector3(1,1,1)},envSky:{value:new U2.Vector3(0.7,0.7,0.7)},envGround:{value:new U2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new U2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new U2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new U2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new U2.Vector4},envPhenology:{value:new U2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new U2.Vector3},envGlow:{value:new U2.Vector3},envFocus:{value:new U2.Vector3},envEye:{value:new U2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new U2.Matrix4},envNearInfo:{value:new U2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new U2.Matrix4},envTopInfo:{value:new U2.Vector4(640,200,0,0)},envHeightMask:{value:0}},D6=[0.085,0.16,0.33],U6=[0.05,0.06,0.07];function l3($,X){let Q=Math.max($,-3),N=1/(Math.sin(Q*Math.PI/180)+0.15*Math.pow(Q+3.885,-1.253));return D6.map((L,K)=>Math.exp(-(L+U6[K]*(1+4*X))*N))}var v0=($,X,Q)=>{return $=Math.min(1,Math.max(0,($-X)/(Q-X))),$*$*(3-2*$)},n3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function o3({alt:$,cloud:X,rain:Q,snow:N,haze:L,day:K,twilight:M,daylight:B}){let D=(l,h)=>Math.exp(-(((K-l)/h)**2)),V=D(205,60),W=D(15,50)+D(365,50),Y=0.08+0.1*V-0.03*W+0.6*L+0.15*Q,H=l3(60,Y),G=l3(Math.max($,-1),Y).map((l,h)=>(l/H[h])**0.6),U=l3(Math.max($,6),Y).map((l,h)=>(l/H[h])**0.6),O=n3(U),j=[1.42,0.88,0.47],S=1-v0($,-1,7),I=U.map((l,h)=>l/O*(1-S)+j[h]*S),_=v0($,-1,0.6),R=Math.max(n3(G),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),q=0.92+0.06*B,z=I.map((l)=>q*l*R*_*(1-X*0.94)),T=X*M*(0.3+0.08*B-0.07*Q+0.06*N),s=(0.72-0.14*B*(1-X))*(1-X)+X,v=[(0.46+0.1*M+0.3*B)*s+T,(0.55+0.09*M+0.255*B)*s+T*0.97,(0.69+0.03*M+0.22*B)*s+T*0.9],a=n3(v),t=Math.min(1,Y*0.9+L*0.6);v=v.map((l,h)=>l*(1-t)+a*[1.03,1,0.96][h]*t);let x=v.map((l,h)=>l*[0.7,0.66,0.56][h]+z[h]*0.16*[1,0.96,0.88][h]);return{beam:z,sky:v,ground:x}}function x0($,X,Q){let N=null,L=0,K=new U2.OrthographicCamera;K.layers.set(2);let M=new U2.Color(16777215);return{render(B,D,V){if(L!==V)N?.dispose(),N=new U2.WebGLRenderTarget(V,V,{minFilter:U2.NearestFilter,magFilter:U2.NearestFilter,generateMipmaps:!1}),L=V;let W=new U2.Box3().setFromPoints(D),Y=W.getCenter(new U2.Vector3);K.position.set(Y.x,W.max.y+10,Y.z),K.up.set(0,0,-1),K.lookAt(Y.x,W.min.y,Y.z),K.updateMatrixWorld();let H=Math.max(W.max.x-W.min.x,W.max.z-W.min.z);Object.assign(K,{left:-H/2,right:H/2,top:H/2,bottom:-H/2,near:1,far:W.max.y-W.min.y+20}),K.updateProjectionMatrix(),X.envTopMatrix.value.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),X.envTopInfo.value.set(H,K.far-K.near,0,0);let{background:G,overrideMaterial:U}=B,O=$.getRenderTarget();B.background=M,B.overrideMaterial=Q,$.setRenderTarget(N),$.render(B,K),$.setRenderTarget(O),B.overrideMaterial=U,B.background=G,X.envTop.value=N.texture},dispose(){N?.dispose(),X.envTop.value=null}}}var $8=`
#include <packing>
uniform sampler2D envShadow,envLampMap,envCityMap,envTop;
// City map (4 m texels close up): cubic B-spline in four bilinear taps. Read bilinearly, its road,
// campus and land masks drew 45° chamfered stair steps one texel wide wherever a mask edge runs
// across the grid (燕东园 at 60 m and 315 m, r60); the B-spline gives smooth, round contours.
// Mip selection keeps the plain derivatives of uv, so far views read the same.
vec3 citySample(vec3 p){
  vec2 uv=(p.xz-vec2(${d8[0]}.0,${d8[1]}.0))/vec2(${d8[2]-d8[0]}.0,${d8[3]-d8[1]}.0);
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
`;var I6=40;function y0($,X,Q){let N=new g2.Scene,L=new g2.Camera,K=new g2.Frustum,M=new g2.Matrix4,B=X.map(([_,R])=>new g2.Box3(new g2.Vector3(_,-12,R),new g2.Vector3(_+64,20,R+64))),D=matchMedia("(prefers-reduced-motion: reduce)"),V={...A1,frame:{value:null},crop:{value:new g2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new g2.Matrix4},upUV:{value:new g2.Vector2},ceiling:{value:1},texel:{value:new g2.Vector2(1,1)}},W=new g2.Vector4,Y=new g2.ShaderMaterial({uniforms:V,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),H=new g2.Mesh(new g2.PlaneGeometry(2,2),Y);H.frustumCulled=!1,N.add(H);let G,U;function O(){clearTimeout(G),cancelAnimationFrame(U)}function j(){if(document.hidden||!V.frame.value)return;if(V.seconds.value=performance.now()/1000,$.render(N,L),V.waves.value>0&&!D.matches)G=setTimeout(()=>{U=requestAnimationFrame(j)},40)}function S(_){return _.updateMatrixWorld(),K.setFromProjectionMatrix(M.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse)),B.some((R)=>K.intersectsBox(R))}function I(){if(O(),!document.hidden)Q()}return D.addEventListener("change",I),document.addEventListener("visibilitychange",I),{reach(_){return _.updateMatrixWorld(),W.set(0,1,0,0).applyMatrix4(_.matrixWorldInverse),2*I6*Math.abs(W.y)},eligible(_){return!D.matches&&!document.hidden&&S(_)},present(_,R,q){O(),V.frame.value=R.texture,V.crop.value.copy(R.crop),V.ceiling.value=R.ceiling??1;let z=R.texture.image;if(z?.width)V.texel.value.set(1/z.width,1/z.height);V.waves.value=q,V.toWorld.value.multiplyMatrices(_.matrixWorld,_.projectionMatrixInverse),W.set(0,1,0,0).applyMatrix4(_.matrixWorldInverse).applyMatrix4(_.projectionMatrix),V.upUV.value.set(W.x*0.5,W.y*0.5),j()},stop:O,release(){O(),V.frame.value=null}}}var F8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",L6={gate:F8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:F8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:F8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:F8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:F8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:F8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:F8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:F8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:F8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:F8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:F8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:F8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:F8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},_6=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function A6($="",X=""){for(let Q of[$,X])for(let[N,L]of _6)if(L.test(Q))return N;return"pin"}function f0($,X){return L6[A6($,X)]}function h0($,X,Q){let[N,L,K,M]=u0.bounds,B=360,D=X.getAzimuthalAngle(),V=X.getPolarAngle(),W=Math.sin(D),Y=Math.cos(D),H=Math.max(0.1,Math.cos(V)),G=Math.sin(V)/H,U=($.right-$.left)/($.top-$.bottom),O=U*Math.abs(Y)+Math.abs(W)/H,j=U*Math.abs(W)+Math.abs(Y)/H,S=Math.min((K-N-720)/O,(M-L-720)/j),I=Math.min(($.top-$.bottom)/$.zoom,S),_=X.target,R=(l,h,P)=>Math.max(h,Math.min(P,l));_.y=R(_.y,-10,100);let q=I*O/2,z=I*j/2,T=_.y*G*W,s=_.y*G*Y;_.x=R(_.x,Math.max(Q[0],N+360+q+T),Math.min(Q[2],K-360-q+T)),_.z=R(_.z,Math.max(Q[1],L+360+z+s),Math.min(Q[3],M-360-z+s));let v=I*0.65*G+500,a=Math.max(3600,v+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(a).add(_);let t=($.top-$.bottom)/I,x=a+v+400;if(Math.abs($.zoom-t)>0.0000000001||Math.abs($.far-x)>0.001)$.zoom=t,$.far=x,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as N8 from"three";function p0($){let X=new N8.OrthographicCamera,Q=new N8.Matrix4,N=new N8.Matrix4,L=new N8.Vector2,K=new N8.Vector4,M={texture:null,crop:K,drawn:!1,ceiling:1},B=new Map,D=null,V="",W=!1,Y=!1,H=[0,0,0,0],G=[],U=new N8.Vector3;function O(S,I){let _=1/0,R=1/0,q=-1/0,z=-1/0;for(let T of G)for(let s=0;s<8;s++){U.set(s&1?T.max.x:T.min.x,s&2?T.max.y:T.min.y,s&4?T.max.z:T.min.z).applyMatrix4(N);let v=(U.x+1)/2*S,a=(U.y+1)/2*I;_=Math.min(_,v),R=Math.min(R,a),q=Math.max(q,v),z=Math.max(z,a)}return _=Math.max(H[0],Math.floor(_)-2),R=Math.max(H[1],Math.floor(R)-2),q=Math.min(H[2],Math.ceil(q)+2),z=Math.min(H[3],Math.ceil(z)+2),q>_&&z>R?[_,R,q-_,z-R]:null}function j(S){Q.copy(N).multiply(S.matrixWorld).multiply(S.projectionMatrixInverse);let I=Q.elements;K.set(I[0],I[5],(1+I[12]-I[0])/2,(1+I[13]-I[5])/2)}return{invalidate(){W=!1,G.length=0},damage(S){if(!W)return;for(let I of S)G.push(I.clone())},get scissored(){return H[2]-H[0]<(D?.width||0)||H[3]-H[1]<(D?.height||0)},release(){for(let S of B.values())S.dispose();B.clear(),D=null,V="",M.texture=null,W=!1},capture(S,I,_=1,R=4,q=0){if(S.updateMatrixWorld(),$.getDrawingBufferSize(L),_<1)L.set(Math.max(1,Math.round(L.x*_)),Math.max(1,Math.round(L.y*_)));R=Math.min(R,$.capabilities.maxSamples);let z=_+"/"+R;if(z!==V)V=z,W=!1,D=B.get(V)||null;M.drawn=!1;let T=0.87,s=Math.ceil(L.y*(1/T-1)/2),v=q?Math.ceil(L.y*0.75):0,a=(S.top-S.bottom)/S.zoom/L.y,t=q?Math.min(s+v,Math.max(s,Math.ceil(q/a))):0,x=L.x+2*Math.ceil(L.x*(1/T-1)/2),l=L.y+2*s+v;if(!D){D=new N8.WebGLRenderTarget(x,l,{minFilter:N8.LinearFilter,magFilter:N8.LinearFilter,generateMipmaps:!1,samples:R}),B.set(V,D);for(let[H1,Q1]of B)if(B.size>2&&Q1!==D)Q1.dispose(),B.delete(H1)}else if(D.width!==x||D.height!==l)D.setSize(x,l),W=!1;if(W)j(S);if(W)K.z=Math.round(K.z*x)/x,K.w=Math.round(K.w*l)/l;let h=K.z*x,P=K.w*l,X1=h+K.x*x,$1=Math.min(l,P+K.y*l+t),B1=16,L1=!W||X.quaternion.angleTo(S.quaternion)>0.000001||Math.abs(K.x*x/L.x-1)>0.00001||Math.abs(K.y*l/L.y-1)>0.00001;if(L1||h<H[0]+(q&&H[0]>0?B1:0)-0.001||P<H[1]-0.001||X1>H[2]-(q&&H[2]<x?B1:0)+0.001||$1>H[3]+0.001||P+K.y*l>H[3]+0.001){X.copy(S),X.left*=x/L.x,X.right*=x/L.x;let H1=S.top+S.bottom+v*(S.top-S.bottom)/L.y/S.zoom,Q1=(S.top-S.bottom)*(L.y+2*s+v)/L.y/2;X.top=H1/2+Q1,X.bottom=H1/2-Q1,X.updateProjectionMatrix(),X.updateMatrixWorld(),N.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse);let k1=(x-L.x)/2,S1=Y&&L1,O1=q?Math.min(l,2*s+L.y+t):l;if(S1)H.splice(0,4,Math.max(0,k1-(q?B1:0)),s,Math.min(x,k1+L.x+(q?B1:0)),q?O1:s+L.y);else H.splice(0,4,0,0,x,O1);let t1=$.getRenderTarget();D.scissor.set(H[0],H[1],H[2]-H[0],H[3]-H[1]),D.scissorTest=S1,$.setRenderTarget(D);try{I(X)}finally{D.scissorTest=!1,D.scissor.set(0,0,x,l),$.setRenderTarget(t1)}W=!0,M.drawn=!0,G.length=0,j(S),Y=!0}else if(G.length){let H1=O(x,l);if(G.length=0,H1){let Q1=$.getRenderTarget();D.scissor.set(...H1),D.scissorTest=!0,$.setRenderTarget(D);try{I(X)}finally{D.scissorTest=!1,D.scissor.set(0,0,x,l),$.setRenderTarget(Q1)}M.drawn=!0}Y=!1}else Y=!1;return M.texture=D.texture,M.ceiling=H[3]/l,M}}}import*as p2 from"three";import*as c0 from"three";var m0={"art/3d/campus-first.bin.gz":{revision:"fef7eb6003a85723",scale:0.06,sha:"cb7c6726fcf81b6b",source:"art/3d/catalog.json",triangles:29177},"art/3d/geography-first.webp":{revision:"196b61d0c6010a53",sha:"5616a4f74312468a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"728b6ab0cd5db4f4",sha:"aa4312e76a170ebc",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"333e2278e7405dc2",sha:"0cb1b29662bbbfe5",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"efbaf5ba8fd248d2",sha:"f39c41cf124ed50b",source:"art/tsinghua/terrain.dat"}};function K8($,X){let Q=globalThis.campusEarly,N=Q?.get($);if(N)return Q.delete($),N;return fetch($,X)}function i3($){let X=m0[$]?.revision;return X?$+"?v="+X:$}function M3($){let X=i3($);return globalThis.campusEarly?.has(X)?X:null}function C3(){let $;return{promise:new Promise((Q)=>{$=Q}),open:$}}var d0=C3(),l0=C3(),n0=C3(),q3=d0.promise,g8=l0.promise,P6=n0.promise;function o0(){l0.open()}var $3=g8.then(()=>s8()),i0=C3(),H3=i0.promise.then(()=>s8());function s0(){i0.open()}function r0(){d0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function a0(){n0.open()}var s8=()=>P6.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function O6($,X=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...X&&{imageOrientation:"flipY"}})}catch{}let Q=URL.createObjectURL($);try{let N=new Image;return N.src=Q,await N.decode(),N}finally{URL.revokeObjectURL(Q)}}async function J8($,{priority:X,cache:Q,flipY:N=!1}={}){let L={...X&&{priority:X},...Q&&{cache:Q}},K=await(X||Q?fetch($,L):K8($));if(!K.ok)throw Error($+" "+K.status);let M=await O6(await K.blob(),N),B=new c0.Texture(M);return B.flipY=N&&!(globalThis.ImageBitmap&&M instanceof ImageBitmap),B.needsUpdate=!0,B}import*as D8 from"three";function R3($,X,Q,N){let L=Q.reduce((U,O)=>U+O.position.length/3,0),K=Object.fromEntries(Object.entries(N).map(([U,O])=>[U,new Float32Array(L*O)])),M=Object.fromEntries(Object.entries(K).map(([U,O])=>[U,new D8.BufferAttribute(O,N[U])])),B=()=>{let U=new D8.BufferGeometry;for(let[O,j]of Object.entries(M))U.setAttribute(O,j);return U},D=[],V=K.position,W=new D8.Vector3,Y=0;for(let U of Q){let O=U.position.length/3;for(let[_,R]of Object.entries(K))R.set(U[_],Y*N[_]);let j=B();j.setDrawRange(Y,O);let S=j.boundingBox=new D8.Box3;for(let _=Y;_<Y+O;_++)S.expandByPoint(W.fromArray(V,_*3));j.boundingSphere=S.getBoundingSphere(new D8.Sphere);let I=new D8.Mesh(j,X);$.add(I),D.push(I),Y+=O}let H=B();H.boundingBox=D.reduce((U,O)=>U.union(O.geometry.boundingBox),new D8.Box3),H.boundingSphere=H.boundingBox.getBoundingSphere(new D8.Sphere);let G=new D8.Mesh(H,X);return G.visible=!1,$.add(G),{setWide(U){if(G.visible===U)return;G.visible=U;for(let O of D)O.visible=!U}}}var s3=null;function t0($){s3=$}function f8($,X){if(!s3){X();return}let Q=!1,N=()=>{if(!Q)Q=!0,X()};s3($).then(N,N)}var u8=-1,T3=-0.5,e0=2.5;var $5="art/tsinghua/";async function A3($){return u2($5+$+".json",{options:{cache:"no-cache"},fetcher:K8})}async function J5(){await g8;let[$,X,Q]=await Promise.all([u2($5+"street-mesh.bin.gz",{read:"blob"}),A3("field-lines"),A3("oneway")]),N=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(N.length%7)throw Error("Incomplete regional pavement mesh");return{packed:N,lines:X,directions:Q}}function Z5($,X,Q,N){let L=new p2.Group,K=new Map,M=null,B=!1,D=()=>new p2.BufferGeometry().setAttribute("position",new p2.Float32BufferAttribute([],3)),V=new p2.Mesh(D(),new p2.MeshBasicMaterial({color:14737102,side:p2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1})),W=new p2.Mesh(D(),new p2.MeshBasicMaterial({color:16772013,side:p2.DoubleSide}));W.visible=!1,L.add(W),$.add(L,V),Promise.all([Q,s8()]).then(([H])=>Y(H)).catch((H)=>console.error("Regional streets",H));function Y({packed:H,lines:G,directions:U}){let O=new p2.ShaderMaterial({uniforms:X.thematic,side:p2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${$8}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let I=0;I<H.length;I+=7){let _=H[I+6],R=Math.floor(H[I]/24000)+","+Math.floor(H[I+1]/24000);if(!K.has(R))K.set(R,{pos:[],kind:[]});let q=K.get(R);for(let z=0;z<3;z++){let T=H[I+z*2]/100,s=H[I+z*2+1]/100,v=_===1?0.19:_===2?0.11:_===3?0.13:0.23+(_-4)*0.035;q.pos.push(T,X.height(T,s)+v,s),q.kind.push(_)}}if(K.size)M=R3(L,O,[...K.values()].map((I)=>({position:I.pos,roadType:I.kind})),{position:3,roadType:1}),M.setWide(B),L.traverse((I)=>{if(I.isMesh)I.renderOrder=T3});let j=[];for(let I of G)for(let _=1;_<I.length;_++){let a=function(t,x){let l=R[0]+(q[0]-R[0])*t+T*x,h=R[1]+(q[1]-R[1])*t+s*x;return[l,X.height(l,h)+0.06,h]},R=I[_-1],q=I[_],z=Math.hypot(q[0]-R[0],q[1]-R[1]);if(z<0.01)continue;let T=(q[1]-R[1])*0.09/z,s=(R[0]-q[0])*0.09/z,v=Math.ceil(z/3);for(let t=0;t<v;t++){let x=t/v,l=(t+1)/v;for(let h of[a(x,-1),a(l,-1),a(l,1),a(x,-1),a(l,1),a(x,1)])j.push(...h)}}V.geometry.dispose(),V.geometry=new p2.BufferGeometry,V.geometry.setAttribute("position",new p2.Float32BufferAttribute(j,3));let S=[];for(let[I,_,R,q]of U)for(let[z,T]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let s=I+z*R-T*q,v=_+z*q+T*R;S.push(s,X.height(s,v)+0.53,v)}W.geometry.dispose(),W.geometry=new p2.BufferGeometry,W.geometry.setAttribute("position",new p2.Float32BufferAttribute(S,3)),N()}return{roads:L,sports:V,guide:W,setWide(H){B=H,M?.setWide(H)}}}import*as p1 from"three";function F6($,X,Q,N,L){let K=document.createElement("canvas");K.width=K.height=$*2;let M=K.getContext("2d");if(!M)return"none";M.scale(2,2),M.lineCap="round";let B=Q==="rain"||Q==="mixed"||Q==="hail",D=B?X?14800:10500:X?22500:16500,V=Math.round($*$*N/D),W=Math.ceil(Math.sqrt(V)),Y=Math.ceil(V/W);for(let H=0;H<V;H++){let G=(H%W+0.09+Math.random()*0.82)*$/W,U=(Math.floor(H/W)+0.12+Math.random()*0.7)*$/Y,O=0.65+Math.random()*0.35;if(M.globalAlpha=O,M.beginPath(),Q==="rain"||B&&H%3!==0){let j=(X?10:6)*O;M.moveTo(G,U),M.lineTo(G+j*0.16,U+j),M.lineWidth=X?1.1:0.9,M.strokeStyle=X?"#eaf3f986":L?"#bdd6e85c":"#cbdce672",M.stroke()}else M.arc(G,U,(Q==="grains"||Q==="hail"?1.1:X?1.9:1.25)*O,0,2*Math.PI),M.fillStyle=X?"#fffef0ec":"#dfecf5bb",M.fill()}return"url("+K.toDataURL()+")"}function X5($,X){let Q=$.querySelector(".sky-wash"),N=matchMedia("(prefers-reduced-motion: reduce)"),L=new Map,K="clear",M=!1,B=!1,D=!0;function V(){let{particles:W,rain:Y,snow:H}=J3[K],G=D&&!M&&!document.hidden&&!N.matches&&W&&$.isConnected;if(G){let U=K+(B?"-night":"");if(X.dataset.tile!==U){if(!L.has(U))L.set(U,[331,463].map((S,I)=>F6(S,I===1,W,(W==="rain"?0.75:0.45)+3.6*Math.max(Y*Y,H*H),B)));let[O,j]=L.get(U);X.style.setProperty("--far-particles",O),X.style.setProperty("--near-particles",j),X.dataset.tile=U,X.dataset.weather=["rain","hail"].includes(W)?"rain":"snow",X.dataset.heavy=String(H>0.8)}}X.hidden=!G}return document.addEventListener("visibilitychange",V),N.addEventListener("change",V),{update(W,Y,H,G){K=W,B=Y<0.35,D=G,Q.hidden=!G;let U=J3[W],O=U.cloud>0.3||U.haze>0.7||U.snow>0.15||U.rain>0.25,j=(R,q,z)=>{return R=Math.min(1,Math.max(0,(R-q)/(z-q))),R*R*(3-2*R)},S=1-j(H,4,16),I=1-j(H,-4,0.5),_=1-j(H,-9,-4);Q.dataset.tone=O&&!B?U.snow>0.15?"snow":U.haze>0.7?"fog":U.rain>0.25?"rain":"cloud":"sky";for(let[R,q]of[["--golden",S],["--blue",I],["--night",O?1:_]])Q.style.setProperty(R,q.toFixed(3));V()},suspend(){M=!0,V()},resume(){M=!1,V()}}}var I2=p1.MathUtils.smoothstep,C6={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},q6=new p1.Vector3;function Q5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let X=Date.parse($+"T12:00:00Z");return Number.isFinite(X)&&new Date(X).toISOString().slice(0,10)===$}function K5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var X3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function R6($){let X=o3($),{alt:Q}=$,N=1+0.6*(1-I2(Q,2,12))*(1-I2(-Q,1.5,7));if(N>1){for(let H of["sky","ground"])X[H]=X[H].map((G)=>G*N);X.beam=X.beam.map((H)=>H*(1+(N-1)*0.5))}let L=I2(Q,3,14);if(L<=0)return Y5(X,$);let K=o3({...$,alt:Math.max(Q,55),daylight:1}),M=X3(X.beam),B=X3(K.beam);if(M>0.0001&&B>0.0001)X.beam=X.beam.map((H,G)=>H+(K.beam[G]*M/B-H)*0.85*L);let D=(H)=>X3(H.beam)*Math.max(0,Math.sin(Q*Math.PI/180))+X3(H.sky),V=Math.max(0,Math.sin(55*Math.PI/180)),W=X3(K.beam)*V+X3(K.sky),Y=1+(Math.min(1.25,Math.max(1,Math.sqrt(W/Math.max(0.05,D(X)))))-1)*L;for(let H of["beam","sky","ground"])X[H]=X[H].map((G)=>G*Y);return Y5(X,$)}var N3=($,X,Q)=>$.map((N,L)=>N+(X[L]-N)*Q);function Y5($,{alt:X,cloud:Q,rain:N,snow:L,haze:K}){let M=Math.max(0,1-Q*1.6)*Math.max(0,1-N*2)*Math.max(0,1-L*2)*(1-0.5*K),B=I2(X,-8,-3.5)*(1-I2(X,9,22))*M;if(B<=0)return $;let D=Math.min(1,Math.max(0,(X-0.5)/14)),V=[1,0.56+0.35*D,0.27+0.5*D**1.3],W=X3(V),Y=(1+0.32*I2(X,0,8))*I2(X,-1,3)*(1-Q*0.94),H=V.map((O)=>O/W*Y),G=N3(N3([0.32,0.42,0.64],[0.44,0.46,0.55],I2(X,-2.5,0.5)),[0.36,0.41,0.52],I2(X,1,6)),U=G.map((O,j)=>O*[0.66,0.63,0.55][j]+H[j]*0.2*[1,0.93,0.8][j]);return{beam:N3($.beam,H,B),sky:N3($.sky,G,B),ground:N3($.ground,U,B)}}function T6({alt:$,cloud:X,rain:Q,snow:N,haze:L}){let K=Math.max(0,1-X*1.6)*Math.max(0,1-Q*2)*Math.max(0,1-N*2),M=I2($,-3.5,0.5)*(1-I2($,7,18))*K*(1+0.6*L);return N3([1,0.55,0.3],[1,0.78,0.52],I2($,-2,10)).map((B)=>B*M*(0.1+0.06*(1-I2($,2,9))))}function M5($,X,Q,N,L,K,M,B,D){let V=X5(B("view"),B("precipitation")),W=E3(),Y=W.date,H=W.minutes,G="clear",U=!0,O=!0,j=!0,S=null,I,_=null,R=0,q=!0,z=0,T=null,s=!1,v="campus-weather-beijing-v2";try{let i=JSON.parse(localStorage.getItem(v));if(i)T=a3(i)}catch{}let a=39.992,t=116.304,x="",l,h,P="",X1=-1,$1=new p1.Color,B1=new p1.Color(2898514),L1=new p1.Color(15197654),H1=new p1.Color(11197178),Q1=new p1.Color(14411241),k1=new p1.Color(13547952),S1=new p1.Color(14861988),O1=new p1.Color(4874902),t1=new p1.Color,e1=()=>Math.min(P2().shadowSize,X.capabilities.maxTextureSize),Z2=e1(),g1=new p1.WebGLRenderTarget(Z2,Z2,{minFilter:p1.NearestFilter,magFilter:p1.NearestFilter,generateMipmaps:!1}),U1=new p1.OrthographicCamera;U1.layers.set(2);let J=new p1.MeshDepthMaterial({depthPacking:p1.RGBADepthPacking,side:p1.DoubleSide}),F=x0(X,A1,J);Z8(()=>{j=!0,K()});let w=new p1.Color(16777215),c=new p1.Vector3(760,0,-900),e=new p1.DataTexture(new Uint8Array([255,255,255,255]),1,1);e.needsUpdate=!0;let J1=B("view").querySelector(".sky-wash"),y,N1=[],P1=[],_1=0,u1=1,u=!1,n="",A,k=new p1.Vector3;for(let i of[N.bounds[0],N.bounds[2]])for(let K1 of[N.bounds[1],N.bounds[3]])for(let i1 of[-20,150])N1.push(new p1.Vector3(i,i1,K1));A1.envShadow.value=g1.texture,A1.envMapSize.value=Z2,A1.envShadowNear.value=e;let f=new p1.OrthographicCamera;f.layers.set(2);let g=()=>P2().shadowSize>=2048?Math.min(P2().shadowSize,X.capabilities.maxTextureSize):0,d=null,M1="",D1=0,q1=!1,c1=[];if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({near:M1,region:n,texel:A1.envShadowTexel.value,fade:A1.envNearInfo.value.w});let z1=new p1.Vector3,Z1=new p1.Vector3,E1=new p1.Vector3,Y1=new p1.Vector3;Z8(()=>{let i=g();if(d&&d.width!==i)d.dispose(),d=null,M1="",A1.envNearInfo.value.z=0,A1.envShadowNear.value=e,K();let K1=e1();if(K1===g1.width)return;g1.setSize(K1,K1),A1.envMapSize.value=K1,j=!0,K()});let F1=null;function R1(){F1??=g8.then(()=>J8("art/environment/lamps.webp")).then((i)=>{i.format=p1.RedFormat,A1.envLampMap.value=i,K()},(i)=>{F1=null,console.warn("Lamp map",i)})}let[x1,d1,X2,_2]=N.bounds;A1.envLampBounds.value.set(x1,d1,X2-x1,_2-d1);let a1=new p1.BufferGeometry;a1.setAttribute("position",new p1.Float32BufferAttribute(N.lamps.flatMap(([i,K1])=>[i,L(i,K1)+5.2,K1]),3));let F2=new p1.Points(a1,new p1.ShaderMaterial({uniforms:A1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.5+projectionMatrix[1][1]*220.,2.5,9.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.72,.44),vec3(1.,.94,.79),core),envDark*(1.-.72*smoothstep(350.,1800.,envSpan))*(.70*core+.26*glow));}"}));$.add(F2);function r(){h=r3(Y,H,a,t);let i=Y+" "+a.toFixed(3)+" "+t.toFixed(3);if(i!==x)x=i,l=B5(Y,a,t),B("env-transit").textContent="太阳正午 "+Z3(l[2])+"　高度 "+r3(Y,l[2],a,t).apparent.toFixed(1)+"°";let K1=h.apparent,i1=I2(K1,-8,5),Y2=1-I2(K1,1,29),W2=J3[G],s1=_??W2.cloud,r1=W2.rain,n1=W2.snow,y2=W2.haze;if(S){let q2=I2(performance.now()-S.start,0,6000);if(s1=p1.MathUtils.lerp(S.from.x,s1,q2),r1=p1.MathUtils.lerp(S.from.y,r1,q2),n1=p1.MathUtils.lerp(S.from.z,n1,q2),y2=p1.MathUtils.lerp(S.from.w,y2,q2),clearTimeout(I),q2<1&&D()&&!document.hidden)I=setTimeout(r,450);else S=null}if(q&&Number.isFinite(T?.bearing)&&Number.isFinite(T.wind)){let q2=T.bearing*Math.PI/180;A1.envWind.value.set(-Math.sin(q2),Math.cos(q2),T.wind)}else A1.envWind.value.set(0.86,0.51,2.5);let m2=I2(K1,4,35),r2=(Date.parse(Y+"T12:00Z")-Date.parse(Y.slice(0,4)+"-01-01T12:00Z"))/86400000+1,U8=r2>=355||r2<=46;A1.envIce.value=Number(U8||!q&&G==="heavySnow");let Y8=R6({alt:K1,cloud:s1,rain:r1,snow:n1,haze:y2,day:r2,twilight:i1,daylight:m2});A1.envSun.value.fromArray(h.direction),A1.envBeam.value.fromArray(Y8.beam),A1.envSky.value.fromArray(Y8.sky),A1.envGround.value.fromArray(Y8.ground),A1.envGlow.value.fromArray(T6({alt:K1,cloud:s1,rain:r1,snow:n1,haze:y2}));let A2=I2(K1,-6,-1.5)*(1-I2(K1,2,9))*(1-s1*0.82)*(1-y2*0.6);if(A1.envSky.value.x+=0.045*A2,A1.envSky.value.y+=0.012*A2,A1.envDark.value=1-I2(K1,-6,-0.5),A1.envDark.value>0.01)R1();let B8=1-I2(K1,-9,-2);if(B8>0)for(let[q2,p8]of[["envSky",[0.6,0.62,0.66]],["envGround",[0.58,0.58,0.6]]])A1[q2].value.set(...A1[q2].value.toArray().map((E,b)=>E*(1-(1-p8[b])*B8)));V.update(G,i1,K1,O),B("view").parentElement.classList.toggle("night-ui",O&&K1<-1.5),A1.envWeather.value.set(s1,r1,n1,y2);let f2=(Date.parse(Y+"T12:00Z")-Date.parse(Y.slice(0,4)+"-01-01T12:00Z"))/86400000+1,X8=I2(f2,68,114)*(1-I2(f2,285,325)),j8=I2(f2,64,90)*(1-I2(f2,99,135)),t8=I2(f2,245,295)*(1-I2(f2,306,331));A1.envPhenology.value.set(X8,j8,t8,1-X8),Q.season(X8,f2),$1.copy(B1).lerp(H1,i1).lerp(k1,A2*0.53).lerp(Q1,s1*0.8*i1);let z8=Math.max(0,1-s1*1.6)*Math.max(0,1-r1*2)*Math.max(0,1-n1*2)*(1-0.5*y2);if(z8>0)t1.copy(B1).lerp(O1,I2(K1,-9,-4)).lerp(S1,I2(K1,-4,0.5)).lerp(H1,I2(K1,8,22)).lerp(Q1,s1*0.8*i1),$1.lerp(t1,z8);$.background=O?$1:L1,A1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),F2.visible=O&&A1.envDark.value>0.04,B("env-date-value").textContent=Y,B("env-time-value").textContent=Z3(H),B("env-date").value=Y,B("env-time").value=Z3(H),B("env-slider").value=H,B("env-weather").value=q?"auto":G;for(let q2 of document.querySelectorAll("#env-weather-chips button"))q2.setAttribute("aria-pressed",String(q2.dataset.value===(q?"auto":G)));B("env-slider").style.setProperty("--progress",H/1439*100+"%"),B("env-live").setAttribute("aria-pressed",String(U)),B("env-sun").textContent="太阳高度 "+h.apparent.toFixed(1)+"°　方位 "+h.azimuth.toFixed(1)+"°",B("env-events").textContent="日出 "+Z3(l[0])+"　日落 "+Z3(l[1]),B("env-shadow-length").textContent=K1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(K1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let I8=O?Math.min(1,0.6+0.4*i1):1;if(X1!==I8)X1=I8,$.traverse((q2)=>{if(q2.material?.isMeshBasicMaterial)q2.material.userData.dayColor??=q2.material.color.clone(),q2.material.color.copy(q2.material.userData.dayColor).multiplyScalar(I8**2)});let n8=[Y,H,Math.round(t*10),Math.round(a*10),X8,O].join("/");j=j||n8!==P,P=n8,K()}function w1(){let i=O&&h.apparent>0;A1.envShadowOn.value=i?1:0;let K1=O&&P2().ambientOcclusion&&P1.length>0&&_1<=1280;if(A1.envAO.value=K1&&u?u1:0,i&&Q.version!==D1)if(D1=Q.version,A1.envNearInfo.value.z>0)M1="";else q1=!0;if((j||q1)&&(i||K1)){let i1=j;if(j=!1,q1=!1,K1&&i1)F.render($,P1,1024),u=!0,A1.envAO.value=u1;if(i)h2(),M1=""}if(i)C2();else A1.envNearInfo.value.z=0}function H2(i,K1){let{background:i1,overrideMaterial:Y2}=$,W2=X.getRenderTarget();$.background=w,$.overrideMaterial=J;let s1=Q.group;if(s1)s1.visible=!1;if(X.setRenderTarget(i),X.render($,K1),s1)s1.visible=!0;$.overrideMaterial=Y2;let r1=A1.envShadow.value,n1=A1.envShadowNear.value;A1.envShadow.value=e,A1.envShadowNear.value=e,Q.renderShadow?.(X,$,K1),A1.envShadow.value=r1,A1.envShadowNear.value=n1,X.setRenderTarget(W2),$.background=i1}function C2(){let i=g(),K1=1/0,i1=-1/0,Y2=1/0,W2=-1/0;for(let U8 of c1)z1.copy(U8).applyMatrix4(U1.matrixWorldInverse),K1=Math.min(K1,z1.x),i1=Math.max(i1,z1.x),Y2=Math.min(Y2,z1.y),W2=Math.max(W2,z1.y);let s1=c1.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(i1-K1,W2-Y2)))):1/0,r1=i>0?s1/i/A1.envShadowTexel.value:1;if(r1>=0.75){A1.envNearInfo.value.z=0;return}A1.envNearInfo.value.w=I2(Math.log(0.75/r1),0,Math.log(1.875));let n1=s1/8,y2=Math.round((K1+i1)/2/n1)*n1,m2=Math.round((Y2+W2)/2/n1)*n1,r2=s1+"/"+y2+"/"+m2;if(r2!==M1||!d){if(!d)d=new p1.WebGLRenderTarget(i,i,{minFilter:p1.NearestFilter,magFilter:p1.NearestFilter,generateMipmaps:!1});M1=r2,f.position.copy(U1.position),f.quaternion.copy(U1.quaternion),f.updateMatrixWorld(),Object.assign(f,{left:y2-s1/2,right:y2+s1/2,bottom:m2-s1/2,top:m2+s1/2,near:U1.near,far:U1.far}),f.updateProjectionMatrix(),A1.envNearMatrix.value.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),A1.envShadowNear.value=e,A1.envNearInfo.value.z=0,H2(d,f),A1.envShadowNear.value=d.texture,A1.envNearInfo.value.x=i}A1.envNearInfo.value.z=1}function h2(){k.copy(A1.envSun.value),U1.position.copy(c).addScaledVector(A1.envSun.value,6200),U1.lookAt(c),U1.updateMatrixWorld();let i=new p1.Box3().setFromPoints((P1.length?P1:N1).map((W2)=>W2.clone().applyMatrix4(U1.matrixWorldInverse))),K1=Math.max(i.max.x-i.min.x,i.max.y-i.min.y,1)*1.01/g1.width+4/g1.width,i1=Math.floor((i.min.x-2)/K1)*K1,Y2=Math.floor((i.min.y-2)/K1)*K1;Object.assign(U1,{left:i1,right:i1+K1*g1.width,bottom:Y2,top:Y2+K1*g1.height,near:Math.max(0.1,-i.max.z-5),far:-i.min.z+5}),U1.updateProjectionMatrix(),A1.envShadowMatrix.value.multiplyMatrices(U1.projectionMatrix,U1.matrixWorldInverse),A1.envShadowTexel.value=(U1.right-U1.left)/g1.width,H2(g1,U1)}function b2(){clearTimeout(I),S=null,R++,s=!1,_=null,B("env-report").replaceChildren(),B("weather-details").hidden=!0}function s2(){U=!1,r(),M()}B("env-date").onchange=(i)=>{if(Q5(i.target.value))Y=i.target.value;s2()},B("env-time").onchange=(i)=>{let K1=K5(i.target.value);if(K1!==null)H=K1;s2()},B("env-slider").oninput=(i)=>{H=Number(i.target.value),s2()},B("env-weather").onchange=(i)=>{if(b2(),q=i.target.value==="auto",q)z=0,S2();else G=i.target.value;r(),M()},B("env-presets").onchange=(i)=>{if(i.target.value)Y=Y.slice(0,4)+"-"+C6[i.target.value],i.target.value="",s2()},B("env-live").onclick=()=>{if(U=!U,U)({date:Y,minutes:H}=E3());r(),M()},B("env-noon").onclick=()=>{H=l[2],s2()},B("env-night").onclick=()=>{H=1260,s2()};function J2(i=""){let K1=B("env-report");if(!T){K1.textContent=i;return}G=T.key,_=T.cloud,B("weather-readings").replaceChildren(...T.measurements.flatMap(([W2,s1,r1])=>{let n1=document.createElement("dt"),y2=document.createElement("dd");return n1.textContent=W2,y2.textContent=s1+r1,[n1,y2]})),B("weather-details").hidden=!1;let Y2=document.createElement("a");Y2.href="https://open-meteo.com/en/docs",Y2.target="_blank",Y2.rel="noreferrer",Y2.textContent="Open-Meteo",K1.replaceChildren(Y2," · 校园网格 "+T.time.replace("T"," ")+" · "+T.label+" · "+T.temperature+" °C"+(i?" · "+i:""))}async function S2(){if(!q||!D()||document.hidden||s||Date.now()<z)return;s=!0;let i=++R;J2(T?"更新中":"正在读取校园网格天气…");try{let K1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),i1=await fetch("https://api.open-meteo.com/v1/forecast?"+K1,{signal:AbortSignal.timeout(9000)});if(!i1.ok)throw Error("weather");let{current:Y2}=await i1.json();if(i!==R)return;let W2=a3(Y2);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(W2.key!==G||Math.abs(W2.cloud-(_??J3[G].cloud))>0.03))S={from:A1.envWeather.value.clone(),start:performance.now()};T=W2;try{localStorage.setItem(v,JSON.stringify(Y2))}catch{}z=Date.now()+900000,J2(),r()}catch{if(i!==R)return;z=Date.now()+120000,J2(T?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(i===R)s=!1}}B("env-grid").onclick=()=>{b2(),q=!0,z=0,S2(),r(),M()};let L2=B("env-button"),v2=B("env-panel");function x2(i){j3(v2,L2,i)}L2.onclick=()=>x2(L2.getAttribute("aria-expanded")!=="true"),L2.addEventListener("keydown",(i)=>{if(i.key==="Escape")x2(!1)}),B("view").parentElement.addEventListener("pointerdown",(i)=>{if(!v2.hidden&&!v2.contains(i.target)&&!L2.contains(i.target)&&!(S3()&&i.target.closest("#orbit-canvas,#pins"))&&!i.target.closest(".zoom,.orientation"))x2(!1)}),v2.addEventListener("keydown",(i)=>{if(i.key==="Escape")x2(!1),L2.focus()});let j2=()=>{if(!D()||document.hidden)return;if(S2(),!U)return;let i=E3();if(i.date!==Y||i.minutes!==H)({date:Y,minutes:H}=i),r()};return setInterval(j2,1e4),document.addEventListener("visibilitychange",j2),r(),{renderShadow:w1,suspend(){V.suspend(),clearTimeout(I),S=null},resume(){V.resume()},invalidate(){j=!0,X1=-1,r()},focus(i,K1){if(J1.dataset.tone==="sky"&&h.apparent<16&&h.apparent>-9){let A2=Math.atan2(K1.position.x-i.x,K1.position.z-i.z),B8=Math.cos(A2)*A1.envSun.value.x-Math.sin(A2)*A1.envSun.value.z,f2=Math.round(50+B8*64);if(f2!==y)y=f2,J1.style.setProperty("--sun-side",f2+"%")}let i1=(K1.right-K1.left)/K1.zoom,Y2=(K1.top-K1.bottom)/K1.zoom;if(A1.envSpan.value=Y2,c1.length=0,K1.matrixWorld.extractBasis(Z1,E1,Y1),Y1.negate(),Y1.y<-0.05)for(let A2 of[K1.left,K1.right])for(let B8 of[K1.top,K1.bottom])for(let f2 of[-4,30]){let X8=z1.copy(K1.position).addScaledVector(Z1,A2/K1.zoom).addScaledVector(E1,B8/K1.zoom);c1.push(X8.clone().addScaledVector(Y1,(i.y+f2-X8.y)/Y1.y))}let W2=1/Math.max(0.33,(K1.position.y-i.y)/K1.position.distanceTo(i)),s1=Math.max(i1,Y2*W2)+Math.min(1100,150/Math.max(0.07,A1.envSun.value.y)),r1=[320,640,1280,2560].find((A2)=>A2>=s1),n1=Math.min(1,Math.max(0,Math.log(s1/400)/Math.log(3.2)));u1=1-n1*n1*(3-2*n1);let y2=r1?Math.round(i.x/(r1*0.75))*r1*0.75:0,m2=r1?Math.round(i.z/(r1*0.75))*r1*0.75:0,r2=[r1,y2,m2].join("/");if(r2!==n){if(n=r2,j=!0,u=!1,P1.length=0,_1=r1||0,r1)for(let A2 of[-r1,r1])for(let B8 of[-r1,r1])for(let f2 of[-20,150])P1.push(new p1.Vector3(y2+A2,f2,m2+B8))}A1.envFocus.value.copy(i),A1.envEye.value.copy(q6.subVectors(i,K1.position).normalize());let U8=39.992-i.z/111034.48,Y8=116.304+i.x/85403.82;if(Math.max(Math.abs(U8-a),Math.abs(Y8-t))>=0.0001)a=U8,t=Y8,r(),clearTimeout(A),A=setTimeout(()=>{if(O&&h.apparent>0&&k.angleTo(A1.envSun.value)>0.0004)j=!0,K()},180)},physical(i){O=i,A1.envPhysical.value=Number(i),j=!0,r()},write(i){if(!U)i.set("date",Y),i.set("time",Z3(H));if(!q)i.set("weather",G);if(!q&&_!==null)i.set("cloud",_)},restore(i){let K1=q;b2();let i1=Number(i.get("cloud"));if(i.has("cloud")&&Number.isFinite(i1)&&i1>=0&&i1<=1)_=i1;let Y2=K5(i.get("time")),W2=Q5(i.get("date"))?i.get("date"):null;if(U=Y2===null&&!W2,{date:Y,minutes:H}=E3(),W2)Y=W2;if(Y2!==null)H=Y2;if(q=!Object.hasOwn(J3,i.get("weather")),G=q?T?.key||"clear":i.get("weather"),q){if(_=T?.cloud??null,!K1)z=0;J2(T?"":Date.now()<z?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),S2()}r()}}}import*as o1 from"three";import*as t3 from"three";var H5=new Map;function z3($){let X=H5.get($);if(!X||X.retryAt&&Date.now()>=X.retryAt)X={retryAt:0},X.promise=J8("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((Q)=>{return Q.anisotropy=8,Q}).catch((Q)=>{throw X.retryAt=Date.now()+30000,Q}),H5.set($,X);return X.promise}var e3={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function N5(){A1.envTier.value=P2().surfaceDetail?V3.indexOf(d2.tier):0}N5();Z8(N5);function V5($=P2()){let X=$.textureSize>=1024;return{albedo:X?"materials-1k":"materials-preview",normal:X?"materials-normal-1k":null}}var S6=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],j6=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],W5={materialInfo:{value:S6.map(($)=>new t3.Vector4(...$))},materialMean:{value:j6.map(($)=>new t3.Vector4(...$))}},G5=`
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
`;import*as m1 from"three";async function $0($="art/3d/"){let X=(J,F)=>u2($+J,{read:F,fetcher:K8}),Q=new m1.TextureLoader,N=["geography","sinolc"].map((J)=>M3($+J+"-first.webp")||$+J+".webp"),L=(J)=>C8((F)=>J8(J,F?{cache:"reload"}:void 0)),K=$==="art/tsinghua/",[M,B,D,V,W,Y,H,G]=await Promise.all([X("geography.json","json"),u2(i3($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:K8}),...N.map(L),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((J)=>L($+J)),K?L($+"ground-extent.png"):null]),U=new m1.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(U.needsUpdate=!0,G)G.format=m1.RedFormat,G.flipY=!1,G.generateMipmaps=!1,G.minFilter=m1.LinearFilter,G.magFilter=m1.LinearFilter,G.needsUpdate=!0;let O=()=>{},j=new Set;function S(J,F,w=!1){if(j.has(J))return;j.add(J),Q.load($+F,(c)=>{if(c.flipY=!1,c.generateMipmaps=!1,c.minFilter=m1.NearestFilter,c.magFilter=m1.NearestFilter,w)c.format=m1.RedFormat;c.needsUpdate=!0,P[J].value=c,O()},void 0,()=>j.delete(J))}let I=new Int16Array(B);if(I.length!==M.cols*M.rows)throw Error("Terrain dimensions");for(let J=1;J<M.cols;J++)I[J]+=I[J-1];for(let J=1,F=M.cols;J<M.rows;J++)for(let w=0;w<M.cols;w++,F++)I[F]+=I[F-M.cols]+(w?I[F-1]-I[F-M.cols-1]:0);let[_,R,q,z]=M.bounds,T=M.step;function s(J,F){let w=m1.MathUtils.clamp((J-_)/T,0,M.cols-1.00001),c=m1.MathUtils.clamp((F-R)/T,0,M.rows-1.00001),e=Math.floor(w),J1=Math.floor(c),y=J1*M.cols+e,N1=w-e,P1=c-J1;if(N1+P1<=1)return(I[y]+(I[y+1]-I[y])*N1+(I[y+M.cols]-I[y])*P1)/100;let _1=y+M.cols+1;return(I[_1]+(I[_1-1]-I[_1])*(1-N1)+(I[_1-M.cols]-I[_1])*(1-P1))/100}let v=new Float32Array(I.length*3);for(let J=0;J<M.rows;J++)for(let F=0;F<M.cols;F++){let w=J*M.cols+F;v[3*w]=_+T*F,v[3*w+1]=I[w]/100,v[3*w+2]=R+T*J}let a=new m1.BufferAttribute(v,3),t=new Int16Array(I.length*3);for(let J=0;J<M.rows;J++)for(let F=0;F<M.cols;F++){let w=J*M.cols+F,c=F>0?w-1:w,e=F<M.cols-1?w+1:w,J1=J>0?w-M.cols:w,y=J<M.rows-1?w+M.cols:w,N1=(I[c]-I[e])/(100*T*(e-c||1)),P1=(I[J1]-I[y])/(100*T*((y-J1)/M.cols||1)),_1=Math.hypot(N1,1,P1);t[3*w]=Math.round(N1/_1*32767),t[3*w+1]=Math.round(32767/_1),t[3*w+2]=Math.round(P1/_1*32767)}let x=new m1.BufferAttribute(t,3,!0);for(let J of[V,W,Y,H])J.format=m1.RedFormat;for(let J of[D,V,W,Y,H])J.flipY=!1,J.generateMipmaps=!1,J.minFilter=m1.NearestFilter,J.magFilter=m1.NearestFilter,J.needsUpdate=!0;if(N.some((J)=>J.includes("-first.webp")))$3.then(()=>Promise.all(["geography","sinolc"].map((J)=>L($+J+".webp")))).then(([J,F])=>{F.format=m1.RedFormat;for(let w of[J,F])w.flipY=!1,w.generateMipmaps=!1,w.minFilter=m1.NearestFilter,w.magFilter=m1.NearestFilter,w.needsUpdate=!0;P.cover.value.dispose(),P.sino.value.dispose(),P.cover.value=J,P.sino.value=F,O()},(J)=>console.warn("Full class rasters",$,J));let l=!1,h=!1,P={...A1,lawnField:{value:U},lawnReady:{value:0},sportCover:{value:H},sportGrain:{value:U},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:U},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new m1.Vector3(1,1,1))},sceneClass:{value:Y},sino:{value:V},evidence:{value:W},compareWater:{value:!1},satellite:{value:U},baseline:{value:0},outlines:{value:!0},cover:{value:D},chm:{value:U},bounds:{value:new m1.Vector4(_,R,q-_,z-R)},base:{value:M.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:G||U}},X1=$==="art/tsinghua/"?{REGIONAL:1}:{},$1=new m1.ShaderMaterial({uniforms:P,defines:X1,vertexShader:`
    uniform vec4 bounds;varying vec3 ground,smoothNormal;varying vec2 mapUV;
    void main(){ground=position;smoothNormal=normal;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${$8}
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
    }`}),B1=new m1.Group,L1=72,H1=[],Q1=new Uint32Array((M.cols-1)*(M.rows-1)*6),k1=0,S1=new m1.BufferAttribute(Q1,1);for(let J=0;J<M.rows-1;J+=L1)for(let F=0;F<M.cols-1;F+=L1){let w=Math.min(F+L1,M.cols-1),c=Math.min(J+L1,M.rows-1),e=k1,J1=1/0,y=-1/0;for(let _1=J;_1<=c;_1++)for(let u1=F;u1<=w;u1++){let u=_1*M.cols+u1;if(J1=Math.min(J1,I[u]),y=Math.max(y,I[u]),_1===c||u1===w)continue;Q1[k1++]=u,Q1[k1++]=u+M.cols,Q1[k1++]=u+1,Q1[k1++]=u+M.cols,Q1[k1++]=u+M.cols+1,Q1[k1++]=u+1}let N1=new m1.BufferGeometry;N1.setAttribute("position",a),N1.setAttribute("normal",x),N1.setIndex(S1),N1.setDrawRange(e,k1-e),N1.boundingBox=new m1.Box3(new m1.Vector3(_+F*T,J1/100,R+J*T),new m1.Vector3(_+w*T,y/100,R+c*T)),N1.boundingSphere=N1.boundingBox.getBoundingSphere(new m1.Sphere);let P1=new m1.Mesh(N1,$1);H1.push(P1),B1.add(P1)}let O1=new m1.ShaderMaterial({uniforms:P,defines:{...X1,SOLID:1},vertexShader:$1.vertexShader,fragmentShader:$1.fragmentShader}),t1=[];for(let J=0;J<M.rows-1;J+=L1)for(let F=0;F<M.cols-1;F+=L1)t1.push([F,J,Math.min(F+L1,M.cols-1),Math.min(J+L1,M.rows-1)]);g8.then(()=>z6(D.image)).then((J)=>{if(!J)return;let F=t1.map(([c,e,J1,y])=>{let N1=Math.max(0,Math.floor(c/(M.cols-1)*J.width)-1),P1=Math.min(J.width-1,Math.ceil(J1/(M.cols-1)*J.width)+1),_1=Math.max(0,Math.floor(e/(M.rows-1)*J.height)-1),u1=Math.min(J.height-1,Math.ceil(y/(M.rows-1)*J.height)+1);for(let u=_1>>4;u<=u1>>4;u++)for(let n=N1>>4;n<=P1>>4;n++)if(!J.full[u*J.cols+n])return!1;return!0});if(!F.some(Boolean))return;let w=new m1.Mesh(new m1.BufferGeometry,O1);w.geometry.setAttribute("position",new m1.Float32BufferAttribute(new Float32Array(9),3)),w.geometry.setAttribute("normal",new m1.Float32BufferAttribute(new Float32Array(9),3)),w.frustumCulled=!1,f8(w,()=>{w.geometry.dispose(),H1.forEach((c,e)=>{if(F[e])c.material=O1}),O()})}).catch((J)=>console.warn("Ground coverage",J));let e1=new m1.BufferGeometry;e1.setAttribute("position",a),e1.setAttribute("normal",x),e1.setIndex(S1),e1.boundingBox=H1.reduce((J,F)=>J.union(F.geometry.boundingBox),new m1.Box3),e1.boundingSphere=e1.boundingBox.getBoundingSphere(new m1.Sphere);let Z2=new m1.Mesh(e1,$1);Z2.visible=!1,B1.add(Z2);let g1=new Map;function U1(J){if(g1.has(J))return g1.get(J);let F=Math.ceil((M.cols-1)/J),w=Math.ceil((M.rows-1)/J),c=new Uint32Array(F*w*6),e=0;for(let y=0;y<M.rows-1;y+=J)for(let N1=0;N1<M.cols-1;N1+=J){let P1=Math.min(N1+J,M.cols-1),_1=Math.min(y+J,M.rows-1),u1=y*M.cols+N1,u=y*M.cols+P1,n=_1*M.cols+N1,A=_1*M.cols+P1;c[e++]=u1,c[e++]=n,c[e++]=u,c[e++]=n,c[e++]=A,c[e++]=u}let J1=new m1.BufferAttribute(c.subarray(0,e),1);return g1.set(J,J1),J1}return{mesh:B1,height:s,info:M,thematic:P,merge(J,F=1){let w=F===!0?2:F||1,c=w>1?U1(w):S1;if(e1.index!==c)e1.setIndex(c);if(Z2.visible===J)return;Z2.visible=J;for(let e of H1)e.visible=!J},detail(J,F,w){if(J<0.6&&!h)h=!0,C8(()=>J8($+"lawn-field.webp",{priority:"low"})).then((c)=>{c.format=m1.RedFormat,c.generateMipmaps=!1,c.minFilter=m1.LinearFilter,c.magFilter=m1.LinearFilter,c.needsUpdate=!0,P.lawnField.value=c,P.lawnReady.value=1,O()}).catch(()=>{h=!1});if(J>=0.16||P.sportReady.value||l)return;if(!M.sportsBounds?.some(([c,e,J1,y])=>F.x+w>=c&&F.x-w<=J1&&F.z+w>=e&&F.z-w<=y))return;l=!0,z3("athletics-grain").then((c)=>{P.sportGrain.value=c,P.sportReady.value=1,O()}).catch(()=>{}).finally(()=>{l=!1})},onChange(J){O=J},set(J,F){if(J==="baseline"&&F===1)S("satellite","sentinel-rgb.webp");if(J==="canopyHeights"&&F)S("chm","canopy.png",!0);if((J==="contours"||J==="districtView")&&F)S("districtTex","districts.png");P[J].value=F}}}async function z6($){let X=$?.width,Q=$?.height;if(!X||!Q||typeof OffscreenCanvas!=="function")return null;let N=Math.ceil(X/16),L=Math.ceil(Q/16),K=new Uint8Array(N*L).fill(1),M=128,B=new OffscreenCanvas(X,M),D=B.getContext("2d",{willReadFrequently:!0});if(!D)return null;for(let V=0;V<Q;V+=M){let W=Math.min(M,Q-V);D.clearRect(0,0,X,M),D.drawImage($,0,V,X,W,0,0,X,W);let Y=D.getImageData(0,0,X,W).data;for(let H=0;H<W;H++){let G=(V+H>>4)*N,U=H*X*4;for(let O=0;O<X;O++)if(Y[U+O*4+3]<1)K[G+(O>>4)]=0}await new Promise((H)=>setTimeout(H,0))}return{width:X,height:Q,cols:N,full:K}}import*as R2 from"three";function D5($,X){let{band:Q,stroke:N,crossing:L,polygon:K,guideArrow:M}=X;for(let B of $){let j=function(I,_,R){if(!O.has(I))O.set(I,{type:_,points:[]});O.get(I).points.push(R)},S=function(I=new Set){for(let[_,R]of O)if(!I.has(_)){if(R.points.length>=2)N(R.type,R.points);O.delete(_)}},D=B.sections,V=B.axis==="x",W=B.name==="成府路",Y=(I,_)=>V?[I,_]:[_,I],H=(I)=>B.openings.some(([_,R])=>I>=_&&I<=R),G=(I,_,R)=>{let[q,z,T,s,v]=I;return Y(q,_<0?z+(T-z)*R:s+(v-s)*R)};for(let I of B.links){let _=I.kind==="footway",R=I.kind==="cycleway";X.link(I.points,_?2.2:R?3.3:I.kind==="service"?4.2:6,_?"#b9b2a2":R?"#93958d":"#777a76",_?2:1)}let U=(I,_)=>B.shoulderOpenings[I].some(([R,q])=>_>=R&&_<=q),O=new Map;for(let I=0;I<D.length;I++){let v=function(a,t,x){s.add(a),j(a,t,x)},[_,R,q,z,T]=D[I];if(I){let[a,t,x,l,h]=D[I-1],P=(_+a)/2,X1=($1,B1,L1,H1,Q1,k1,S1)=>Q(Y(a,$1),Y(a,B1),Y(_,L1),Y(_,H1),Q1,k1,S1);X1(t,h,T,R,"#757775",0.09,1);{if(!H(P)&&(l-x>0.45||z-q>0.45))X1(x,l,z,q,W?"#b5b2a5":"#9caa82",0.115,W?2:1);if(!V&&!U(1,P)){let $1=(B1)=>B1<135?1.15+0.8*Math.max(0,(B1+460)/595):2.1;X1(h,h+$1(a),T+$1(_),T,"#b8ad9c",0.074,2)}else if(W)for(let $1 of[-1,1]){if(U($1<0?0:1,P))continue;let B1=$1<0?t:h,L1=$1<0?R:T;X1(B1,B1+$1*1.5,L1+$1*1.5,L1,"#a4a58a",0.092,1),X1(B1+$1*1.5,B1+$1*4.7,L1+$1*4.7,L1+$1*1.5,"#999a93",0.087,1)}}}if(H(_)){S();continue}let s=new Set;if(z-q<0.45)v("center","opposing",Y(_,(z+q)/2));for(let a of[-1,1]){let t=a<0?R:T;if(!U(a<0?0:1,_))v("edge"+a,"edge",Y(_,t-a*0.28));if(B.dividedRuns.some(([l,h,P])=>l===a&&_>=h&&_<=P)){let l=B.dividedLanes;for(let h=1;h<l;h++)v(a+"lane"+h,"lane",G(D[I],a,h/l))}else if(V)v("cycle"+a,"edge",Y(_,t-a*2.65));if(I%22===12){let l=(V?1:-1)*a;M(G(D[I],a,0.5),V?[l,0]:[0,l])}}S(s)}S();for(let I of B.crossingStations){let _=D.findIndex((v)=>v[0]>=I);if(_<=0)continue;let R=D[_-1],q=D[_],z=(I-R[0])/(q[0]-R[0]),T=(v)=>R[v]+z*(q[v]-R[v]),s=T(3)-T(2)>1?[[T(1),T(2)],[T(3),T(4)]]:[[T(1),T(4)]];for(let[v,a]of s)L([Y(I,v+0.25),Y(I,a-0.25)],4);for(let v of[-1,1]){let a=(V?1:-1)*v,t=I-a*4.1,x=v<0?T(1):T(3),l=v<0?T(2):T(4);N("stop",[Y(t,x+0.25),Y(t,l-0.25)])}}if(!V){let I=D.find((T)=>T[0]>=144),_=D.find((T)=>T[0]>=168),R=(I[2]+I[3])/2,q=(_[2]+_[3])/2,z=(T)=>Y(I[0]+(_[0]-I[0])*T,R+(q-R)*T);for(let T=1;T<11;T++){let s=T/11,[v,a]=z(s),t=s*1.75;K([[v-t,a+0.85],[v+t,a-0.85],[v+t,a-0.55],[v-t,a+1.15]],"#e2decd",0.158)}}}}function U5($,X){let{stroke:Q,polygon:N,profile:L,atDistance:K,flat:M,quad:B,beam:D}=X;for(let V of $.edges)Q("seam",V);for(let V of $.observedEdges)Q("curbJoint",V);for(let V of $.parking)N(V.ring,"#96948b",0.074);for(let V of $.bikes)N(V.ring,"#b2aa9b",0.074);for(let V of $.parking)for(let W of V.rows)Q("parking",W);for(let V of $.bikes)for(let[W,Y]of V.rows){let H=M(...W,0.73),G=M(...Y,0.73);D(M(...W,0.07),H,0.052,"#827e72"),D(H,G,0.052,"#a29e92"),D(G,M(...Y,0.07),0.052,"#827e72")}for(let V of $.stairs){let W=L(V.points,1.25),Y=W.at(-1).d,H=V.count||Math.max(2,Math.round(Y/0.43)),G=(j,S)=>[-1,1].map((I)=>M(j.x+I*j.nx*V.width/2,j.z+I*j.nz*V.width/2,S)),U=G(W[0],0.085),O;for(let j=1;j<=H;j++){let S=G(K(W,j*Y/H),0.085),I=Math.max(...[...U,...S].map((R)=>R[1])),_=([R,,q],z)=>[R,z,q];if(B(_(U[0],I),_(U[1],I),_(S[1],I),_(S[0],I),j%2?"#b1aa97":"#b9b19e"),O!==void 0)B(_(U[0],O),_(U[1],O),_(U[1],I),_(U[0],I),"#948d7c");O=I,U=S}}for(let V of $.fixtures){let[W,Y]=V.p;if(V.type==="bollard"){D(M(W,Y,0.04),M(W,Y,0.85),0.18,"#787971");continue}let[H,G]=V.dir,U=(O,j,S)=>M(W+O*H-j*G,Y+O*G+j*H,S);if(D(U(-1.4,0,0),U(-1.4,0,2.4),0.08,"#827f73"),D(U(-1.4,0,1.8),U(-1.4,0,2.35),0.34,"#78968c"),V.bench)D(U(-0.8,0,0.48),U(0.8,0,0.48),0.31,"#928978");if(V.shelter){for(let O of[-1.6,1.6])D(U(O,0.5,0),U(O,0.5,2.35),0.09,"#83887f");B(U(-2,-0.8,2.38),U(2,-0.8,2.38),U(2,0.8,2.48),U(-2,0.8,2.48),"#9caca6")}}}var k3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function I5($,X,Q=k3.crosswalk.depth,N){let{bar:L,gap:K}=k3.crosswalk,M=$.at(-1).d,B=Math.floor((M+K)/(L+K)),D=(M-(B-1)*(L+K))/2,V=[];for(let W=0;W<B;W++){let Y=X($,D+W*(L+K)),[H,G]=N||[Y.nx,Y.nz],U=Q/(2*Math.hypot(H,G));V.push([[-1,1].map((O)=>[Y.x+O*H*U,Y.z+O*G*U]),L])}return V}var k6={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function J0({center:$,direction:X,length:Q,movement:N}){let L=Math.hypot(...X),K=X[0]/L,M=X[1]/L;return k6[N].map(([B,D])=>[$[0]+Q*(D*K+B*M),$[1]+Q*(D*M-B*K)])}var r8="#eee9d9",w3="#c7c6b6",Z0=new Map;function q8($){if(!Z0.has($))Z0.set($,[1,3,5].map((X)=>parseInt($.slice(X,X+2),16)/255));return Z0.get($)}var L5="#6b6d6a",w6="#999791";async function _5(){let $=M3("art/environment/city-first.webp"),[X,Q,N]=await Promise.all([u2("art/3d/surfaces.json",{fetcher:K8}),u2("data/zhongguancun-avenue.json",{fetcher:K8}),C8((M)=>J8($||"art/environment/city-preview.webp?v=16200",M?{cache:"reload"}:void 0))]);N.anisotropy=4,A1.envCityMap.value=N,N.userData.standIn=Boolean($);let L=(M)=>u2(M,{read:"blob"}).then((B)=>new Response(B.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),K=g8.then(()=>Promise.all([L("art/3d/paving.bin.gz"),L("art/3d/bridge-decks.bin.gz")])).then(([M,B])=>({packed:M,deckBuffer:B}));return{data:X,avenue:Q,context:N,heavy:K}}function A5($,X,Q,N,{data:L,avenue:K,context:M,heavy:B}){let D=M,{height:V}=X,W=new R2.Group,Y=new R2.Group,H=new R2.Group,G=new Map;$.add(W,Y),H.visible=!1,W.add(H);let[U,O,j,S]=d8,I=new R2.PlaneGeometry(j-U,S-O,180,150);I.rotateX(-Math.PI/2),I.translate((j+U)/2,0,(O+S)/2);let _=I.attributes.position;for(let h=0;h<_.count;h++)_.setY(h,N(_.getX(h),_.getZ(h))-0.7);let R=new R2.ShaderMaterial({uniforms:X.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${$8}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),q=new R2.Mesh(I,R);q.renderOrder=e0,$.add(q);let z=!1,T=0;if(D.userData.standIn)$3.then(()=>C8(()=>J8("art/environment/city-preview.webp?v=16200"))).then((h)=>{if(h.anisotropy=4,A1.envCityMap.value===D)A1.envCityMap.value=h,Q();D.dispose(),D=h},(h)=>console.warn("City map",h));function s(h){let P=P2().textureSize>=1024?6:3;if(z||h>P||Date.now()<T)return;z=!0,H3.then(()=>J8("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((X1)=>{X1.anisotropy=4,A1.envCityMap.value=X1,D.dispose(),Q()},()=>{z=!1,T=Date.now()+30000})}let v=[],a=!1,x={data:L,roads:W,sports:Y,outer:q,guide:H,detail:s,setWide:(h)=>{a=h;for(let P of v)P.setWide(h)}};Promise.all([B,s8()]).then(([h])=>l(h)).catch((h)=>console.error("Campus surfaces",h));function l({packed:h,deckBuffer:P}){function X1(A,k,f,g,d,M1=0){let D1=A.id+":"+Math.floor(k[0]/175)+","+Math.floor(k[2]/175),q1=G.get(D1);if(!q1)q1={group:A,p:[],c:[],k:[]},G.set(D1,q1);q1.p.push(...k,...f,...g),q1.c.push(...d,...d,...d),q1.k.push(M1,M1,M1)}function $1(A,k,f){return[A,V(A,k)+f,k]}function B1(A,k,f,g,d,M1,D1=0){X1(A,k,f,g,M1,D1),X1(A,k,g,d,M1,D1)}let L1=new R2.ShaderMaterial({side:R2.DoubleSide,uniforms:X.thematic,vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    void main(){p=position;ink=tint;k=surface;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
    ${$8}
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
    }`});function H1(A,k=2.4){let f=[],g=0;for(let d=1;d<A.length;d++){let[M1,D1]=A[d-1],[q1,c1]=A[d],z1=q1-M1,Z1=c1-D1,E1=Math.hypot(z1,Z1);if(E1<0.003)continue;let Y1=Math.ceil(E1/k);for(let F1=0;F1<Y1;F1++)f.push([M1+z1*F1/Y1,D1+Z1*F1/Y1,g+E1*F1/Y1]);g+=E1}if(g)f.push([...A.at(-1),g]);return f.map(([d,M1,D1],q1)=>{let c1=f[Math.max(0,q1-1)],z1=f[Math.min(f.length-1,q1+1)],Z1=z1[0]-c1[0],E1=z1[1]-c1[1],Y1=Math.hypot(Z1,E1)||1;return{x:d,z:M1,d:D1,nx:-E1/Y1,nz:Z1/Y1}})}function Q1(A,k,f){let g=A.x+k*A.nx,d=A.z+k*A.nz;return[g,f===null?V(g,d):f,d]}function k1(A,k,f){let g={};for(let d of["x","z","nx","nz","d"])g[d]=A[d]+(k[d]-A[d])*f;return g}function S1(A,k,f,g,d,M1,D1=0,q1=null){let c1=q8(d);for(let z1=1;z1<k.length;z1++){let Z1=k[z1-1],E1=k[z1];if(E1.d<=Z1.d)continue;for(let Y1=Z1.d;Y1<E1.d-0.00001;){let F1=q1?q1[0]+q1[1]:1,R1=Y1-Math.floor((Y1+0.0000001)/F1)*F1,x1=!q1||R1<q1[0]-0.0000001,d1=q1?Math.min(E1.d,Y1-R1+(x1?q1[0]:F1)):E1.d;if(x1){let X2=k1(Z1,E1,(Y1-Z1.d)/(E1.d-Z1.d)),_2=k1(Z1,E1,(d1-Z1.d)/(E1.d-Z1.d)),a1=[[X2,-1],[X2,1],[_2,1],[_2,-1]].map(([F2,r])=>{let w1=Q1(F2,f+r*g/2,null);return w1[1]+=M1,w1});B1(A,...a1,c1,D1)}Y1=d1}}}function O1(A,k,f,g,d){let M1=new R2.Vector3(...k),D1=new R2.Vector3(...f),q1=D1.clone().sub(M1).normalize(),c1=new R2.Vector3().crossVectors(q1,Math.abs(q1.y)>0.9?new R2.Vector3(1,0,0):new R2.Vector3(0,1,0)).normalize().multiplyScalar(g/2),z1=new R2.Vector3().crossVectors(q1,c1).normalize().multiplyScalar(g/2),Z1=(R1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x1,d1])=>R1.clone().addScaledVector(c1,x1).addScaledVector(z1,d1).toArray()),E1=Z1(M1),Y1=Z1(D1),F1=q8(d);for(let R1=0;R1<4;R1++)B1(A,E1[R1],E1[(R1+1)%4],Y1[(R1+1)%4],Y1[R1],F1);B1(A,...Y1,F1)}let t1=new DataView(h);for(let A=0;A<t1.byteLength;A+=14){let k=t1.getUint16(A+12,!0),f=[0,4,8].map((g)=>$1(t1.getInt16(A+g,!0)/16,t1.getInt16(A+g+2,!0)/16,0.032));X1(W,...f,q8(k===1?L5:k===4?"#a09b90":w6),k)}let e1=new DataView(P);for(let A=0;A<e1.byteLength;A+=40){if(e1.getUint8(A+39))continue;let k=[0,12,24].map((f)=>[0,4,8].map((g)=>e1.getFloat32(A+f+g,!0)));X1(W,...k,[36,37,38].map((f)=>e1.getUint8(A+f)/255))}function Z2(A,k){let f=1;while(f<A.length-1&&A[f].d<k)f++;let g=A[f-1],d=A[f];return k1(g,d,R2.MathUtils.clamp((k-g.d)/(d.d-g.d),0,1))}function g1(A,k,f=0){let g=k3[A];S1(W,k,f,g.width,g.color||r8,g.lift??0.158,0,g.pattern)}function U1(A,k,f){for(let[g,d]of I5(H1(A,1),Z2,k,f))S1(W,H1(g,1),0,d,"#dedbcc",0.162)}function J(A,k,f){let g=R2.ShapeUtils.triangulateShape(A.map(([d,M1])=>new R2.Vector2(d,M1)),[]);for(let d of g)X1(W,...d.map((M1)=>$1(...A[M1],f)),q8(k))}let F=K.sections,w=(A)=>K.openings.some(([k,f])=>A>=k&&A<=f);function c(A,k,f){return $1(A,k,f)}function e(A,k){if(k<F[0][0]||k>F.at(-1)[0])return!1;let f=Math.min(F.length-1,Math.round((k-F[0][0])/2));return A>=F[f][1]-0.45&&A<=F[f][3]+0.45}function J1(A,k){let f=A.findIndex((D1)=>D1[0]>=k);if(f<=0)return f===0?A[0]:A.at(-1);let g=A[f-1],d=A[f],M1=(k-g[0])/(d[0]-g[0]);return g.map((D1,q1)=>D1+(d[q1]-D1)*M1)}let y=K.junction.verges;for(let A=1;A<F.length;A++){let[k,f,,g]=F[A-1],[d,M1,,D1]=F[A];if(k<y[0][0]||d>y.at(-1)[0]||w((k+d)/2))continue;let[,q1,c1]=J1(y,k),[,z1,Z1]=J1(y,d);for(let[E1,Y1,F1,R1]of[[q1,f,M1,z1],[g,c1,Z1,D1]])B1(W,$1(E1,k,0.052),$1(Y1,k,0.052),$1(F1,d,0.052),$1(R1,d,0.052),q8("#9a958b"),2)}for(let A of K.sides){let k=H1(A.points,1.7),f=A.kind==="footway",g=A.kind==="cycleway";S1(W,k,0,f?2.45:g?3.1:4.4,f?"#9c968c":g?"#878883":L5,0.067,f?2:1)}for(let A=1;A<F.length;A++){let[k,f,g,d]=F[A-1],[M1,D1,q1,c1]=F[A],z1=(Z1,E1,Y1,F1,R1,x1,d1)=>{let X2=Math.max(1,Math.ceil(Math.max(Math.abs(E1-Z1),Math.abs(Y1-F1))/2));for(let _2=0;_2<X2;_2++){let a1=_2/X2,F2=(_2+1)/X2;B1(W,c(Z1+(E1-Z1)*a1,k,R1),c(Z1+(E1-Z1)*F2,k,R1),c(F1+(Y1-F1)*F2,M1,R1),c(F1+(Y1-F1)*a1,M1,R1),q8(x1),d1)}};if(z1(f,g,q1,D1,0.09,"#767875",1),z1(g,d,c1,q1,0.09,"#777975",1),!w((k+M1)/2))z1(g-0.22,g+0.22,q1+0.22,q1-0.22,0.16,"#c2baa1",0),z1(f-0.16,f+0.1,D1+0.1,D1-0.16,0.12,"#a8a596",0),z1(d-0.1,d+0.16,c1+0.16,c1-0.1,0.12,"#a8a596",0);if(A%28===0&&!w(k))for(let[Z1,E1]of[[(f+g)/2,1],[(g+d)/2,-1]]){let Y1=(R1,x1)=>$1(Z1+x1,k+E1*R1,0.18),F1=q8("#afd6d9");B1(H,Y1(-1.9,-0.18),Y1(-1.9,0.18),Y1(0.3,0.18),Y1(0.3,-0.18),F1),X1(H,Y1(0.3,-0.72),Y1(0.3,0.72),Y1(2,0),F1)}}for(let A of K.markings)if(A.type==="crosswalk")U1(A.points,A.depth,A.axis);else if(A.type==="arrow")J(J0(A),r8,0.16);else g1(A.type,H1(A.points,1.4));let N1={profile:H1,atDistance:Z2,flat:$1,crossing:U1,polygon:J,link:(A,k,f,g)=>S1(W,H1(A,1.8),0,k,f,0.068,g),stroke:(A,k)=>g1(A,H1(k,1.4)),beam:(A,k,f,g)=>O1(W,A,k,f,g),quad:(A,k,f,g,d)=>B1(W,A,k,f,g,q8(d)),band:(A,k,f,g,d,M1,D1)=>{let q1=Math.max(1,Math.ceil(Math.max(Math.hypot(k[0]-A[0],k[1]-A[1]),Math.hypot(f[0]-g[0],f[1]-g[1]))/2)),c1=(z1,Z1,E1)=>$1(z1[0]+(Z1[0]-z1[0])*E1/q1,z1[1]+(Z1[1]-z1[1])*E1/q1,M1);for(let z1=0;z1<q1;z1++)B1(W,c1(A,k,z1),c1(A,k,z1+1),c1(g,f,z1+1),c1(g,f,z1),q8(d),D1)},guideArrow:(A,k)=>{let f=J0({center:A,direction:k,length:3.6,movement:"through"}),g=R2.ShapeUtils.triangulateShape(f.map(([d,M1])=>new R2.Vector2(d,M1)),[]);for(let d of g)X1(H,...d.map((M1)=>$1(...f[M1],0.18)),q8("#afd6d9"))}};D5(L.citySections,N1),U5(L.campusStreets,N1);function P1(A,k){return L.citySections.some((f)=>{let[g,d]=f.axis==="x"?[A,k]:[k,A];if(g<f.sections[0][0]||g>f.sections.at(-1)[0])return!1;let[,M1,,,D1]=J1(f.sections,g);return d>=M1-1&&d<=D1+1&&f.crossingStations.some((q1)=>Math.abs(q1-g)<9)})}for(let{p:A,axis:k,width:f}of L.crossings){let[g,d]=A,[M1,D1]=k,q1=-D1,c1=M1;if(e(g,d)||P1(g,d))continue;U1([[g-q1*f/2,d-c1*f/2],[g+q1*f/2,d+c1*f/2]],3.3)}for(let A of L.imagePaint.filter((k)=>!e(...k.points[0])))S1(W,H1(A.points),0,A.width,A.color,0.121);for(let[,A]of L.curbs){let k=H1(A,1);for(let f=1;f<k.length;f++){let g=k[f-1],d=k[f];O1(W,[g.x,V(g.x,g.z)+0.12,g.z],[d.x,V(d.x,d.z)+0.12,d.z],0.145,"#bab6a6")}}let _1=[];for(let{p:A,axis:k,width:f}of L.signals){if(_1.some((z1)=>Math.hypot(z1[0]-A[0],z1[1]-A[1])<9))continue;_1.push(A);let[g,d]=k,M1=A[1]+g*(f/2+0.8),D1=A[0]-d*(f/2+0.8);if(e(...A)){let[,z1,,Z1]=J1(F,M1);D1=d>0?z1-0.7:Z1+0.7}let q1=V(D1,M1);O1(W,[D1,q1,M1],[D1,q1+4.5,M1],0.14,w3);let c1=[D1+d*2.8,q1+4.35,M1-g*2.8];O1(W,[D1,q1+4.35,M1],c1,0.13,w3),O1(W,[c1[0],c1[1]-0.72,c1[2]],c1,0.3,"#404845");for(let z1=0;z1<3;z1++){let Z1=[c1[0]-g*0.17,c1[1]-0.13-0.23*z1,c1[2]-d*0.17];O1(W,Z1,[Z1[0]-g*0.05,Z1[1],Z1[2]-d*0.05],0.13,["#ad7465","#a79764","#688b75"][z1])}}let u1=new Map,u=(A)=>A.join(",");for(let A of L.bridges.filter((k)=>k.part==="span")){let k=Math.max(...A.points.map(([f,g])=>V(f,g)))+5.15;for(let f of A.points)u1.set(u(f),k)}for(let A of L.bridges){let k=A.part==="stairs",f=A.points,g=H1(f,k?0.38:1.4);if(!g.length)continue;let d=g.at(-1).d,M1=u1.get(u(f[0]))??V(...f[0])+5.15,D1=V(...f.at(-1))+0.1,q1=Math.max(1,Math.round((M1-D1)/0.155)),c1=(Z1)=>k?M1+(D1-M1)*Math.round(Z1/d*q1)/q1:M1,z1=-10;for(let Z1=0;Z1<g.length;Z1++){let E1=g[Z1],Y1=c1(E1.d);if(Z1){let F1=g[Z1-1],R1=c1(F1.d),x1=q8("#aea99b"),d1=A.width/2,X2=Q1(F1,-d1,R1),_2=Q1(F1,d1,R1),a1=Q1(E1,d1,R1),F2=Q1(E1,-d1,R1);if(B1(W,X2,_2,a1,F2,x1),k&&R1!==Y1)B1(W,F2,a1,Q1(E1,d1,Y1),Q1(E1,-d1,Y1),q8("#877f70"));for(let r of[-1,1]){let w1=r*d1;B1(W,Q1(F1,w1,R1),Q1(E1,w1,R1),Q1(E1,w1,Y1-0.38),Q1(F1,w1,R1-0.38),q8("#837d70"));for(let H2 of[0.52,1.08])O1(W,Q1(F1,w1,R1+H2),Q1(E1,w1,Y1+H2),0.078,w3)}}if(E1.d-z1>=2.05||Z1===g.length-1){for(let F1 of[-1,1])O1(W,Q1(E1,F1*A.width/2,Y1),Q1(E1,F1*A.width/2,Y1+1.08),0.086,w3);z1=E1.d}}if(!k)for(let Z1 of[g[0],g.at(-1)])O1(W,[Z1.x,V(Z1.x,Z1.z),Z1.z],[Z1.x,M1-0.38,Z1.z],0.6,"#959184")}for(let[A,k]of L.sportsPaint)S1(Y,H1(k,1.65),0,A,r8,0.082);for(let[A,k,f,g]of L.goals){let d=V((A[0]+k[0])/2,(A[1]+k[1])/2)+0.055,M1=(D1,q1,c1=0)=>[D1[0]-f[0]*c1,d+q1,D1[1]-f[1]*c1];for(let D1 of[A,k])O1(Y,M1(D1,0),M1(D1,g),0.1,r8),O1(Y,M1(D1,g),M1(D1,g*0.77,1.1),0.07,r8),O1(Y,M1(D1,g*0.77,1.1),M1(D1,0,1.5),0.07,r8);O1(Y,M1(A,g),M1(k,g),0.1,r8),O1(Y,M1(A,g*0.77,1.1),M1(k,g*0.77,1.1),0.07,r8)}let n=new Map;for(let A of G.values()){if(!n.has(A.group))n.set(A.group,[]);n.get(A.group).push({position:A.p,tint:A.c,surface:A.k})}for(let[A,k]of n)v.push(R3(A,L1,k,{position:3,tint:3,surface:1}));for(let A of v)A.setWide(a);for(let A of[W,Y])A.traverse((k)=>{if(k.isMesh)k.renderOrder=T3});G.clear(),Q()}return x}import*as W3 from"three";function E5($,X,Q,N,L,K,M){let B=window.CAMPUS,D=[],V=new W3.Vector3,W=null;function Y(P){if(!M||P.button>0)return;W={id:P.currentTarget.dataset.id,x:P.clientX,y:P.clientY,pointer:P.pointerId},M.dispatchEvent(new PointerEvent("pointerdown",P)),P.preventDefault()}addEventListener("pointerup",(P)=>{if(!W||P.pointerId!==W.pointer)return;let{id:X1,x:$1,y:B1}=W;if(W=null,X1&&Math.hypot(P.clientX-$1,P.clientY-B1)<6)setTimeout(()=>L(X1))},!0),addEventListener("pointercancel",()=>{W=null});let H=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function G(P){let X1=X.get(P.id);if(X1){let B1=P.campus==="thu"&&P.point;return new W3.Vector3(B1?B1[0]:X1.origin[0],X1.bounds[4]+1.3,B1?B1[1]:X1.origin[2])}let $1=P.point;if(!$1){let B1=(P.x-B.screenOrigin[0])/2.1213203436,L1=(P.y-B.screenOrigin[1])/1.0606601718;$1=[(B1+L1)/2,(L1-B1)/2]}return new W3.Vector3($1[0],N.height(...$1)+0.5,$1[1])}let U={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},O=Object.fromEntries(Object.entries(U).filter(([,P])=>P)),j=new Map;for(let P of $.values()){let X1=G(P);if(!Number.isFinite(X1.x)||!Number.isFinite(X1.z))continue;let $1=H.indexOf(P.district);j.set(P.id,{id:P.id,name:P.name,short:O[P.id],district:P.district,pt:X1,rank:Q.has(P.id)||P.major?-1:$1<0?6:$1,known:!["未命名","待核","未核名","地图单体"].some((B1)=>P.name.includes(B1)),source:P.source,title:[P.name,...P.aliases||[]].join(" · ")})}let S=new Map,I=new Map,_=(P,X1)=>Math.floor(P/30)+","+Math.floor(X1/30);for(let P of j.values()){let X1=_(P.pt.x,P.pt.z);if(!I.has(X1))I.set(X1,[]);I.get(X1).push(P)}for(let P of j.values()){let X1=Math.floor(P.pt.x/30),$1=Math.floor(P.pt.z/30);for(let B1=-1;B1<=1;B1++)for(let L1=-1;L1<=1;L1++)for(let H1 of I.get(X1+B1+","+($1+L1))||[]){if(H1===P||P.name.length<2||H1.name.length<2||!(P.name.includes(H1.name)||H1.name.includes(P.name)))continue;if((P.pt.x-H1.pt.x)**2+(P.pt.z-H1.pt.z)**2>900)continue;if(!S.has(P.id))S.set(P.id,[]);S.get(P.id).push(H1.id)}}let R=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],q=[...j.values()].sort((P,X1)=>P.rank-X1.rank),z=R.map(([P,X1])=>j.has(P)?{...j.get(P),name:X1||j.get(P).name,priority:!0}:null).filter(Boolean),T=new Set(z.map((P)=>P.id)),s=q.filter((P)=>$.get(P.id)?.major&&!T.has(P.id)),v=420,a={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},t=[...j.values()].filter((P)=>P.known&&((P.id in U)||(P.district in a))&&!T.has(P.id)&&P.name.length>=2&&P.name.length<=12).map((P)=>({...P,weight:P.id in U?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(P.name)?0.8:a[P.district]})),x=N.info.labels.map(([P,X1,$1])=>({pt:new W3.Vector3(P,$1-N.info.datum+0.12,X1),n:$1,name:$1+" m"})),l=N.info.laser.map(([P,X1,$1,B1,L1,H1,Q1])=>({pt:new W3.Vector3(P,N.height(P,X1)+0.3,X1),name:$1.toFixed(2)+" m · "+B1,title:L1+" · "+H1+" · "+Q1}));function h(P,X1,$1,B1,L1){let{clientWidth:H1,clientHeight:Q1}=X1,k1=L1.density==="major",S1=[],O1=new Set,t1=new Set,e1=0,Z2=H1<600,g1=H1<600?12:28,U1=H1<600?42:55;function J(y,N1,P1=!1){if(!y)return;if(V.copy(y.pt),L1.flat&&N1==="name")V.y=N.height(V.x,V.z)+0.5;if(V.project(P),V.z<-1||V.z>1||Math.abs(V.x)>1||V.y<-1||!P1&&V.y>1)return;let _1=N1==="minor";if(_1)N1="name";let u1=_1?Z2?10:12:N1==="name"?Z2?10.5:13:N1==="zone"?12:6.5,u=N1==="name"?P1?18:6:16,n=(V.x+1)*H1/2,A=P1?Math.max(40,(1-V.y)*Q1/2):(1-V.y)*Q1/2,k=(y.name.length*u1+u)/2;if(n<k||n>H1-k||A<23||A>Q1-8)return;if(!P1&&k1&&N1==="name"&&(A<Math.min(80,Q1*0.16)||A>Q1-Math.min(95,Q1*0.12)))return;let f=_1?6:k1?g1:4,g=_1?26:k1?U1:25;if(!P1&&(O1.has(y.name)||S.get(y.id)?.some((z1)=>t1.has(z1))||S1.some(([z1,Z1,E1])=>Math.abs(z1-n)<E1+k+f&&Math.abs(Z1-A)<g)))return;let d=D[e1];if(!d)d=document.createElement("button"),d.type="button",d.onpointerdown=Y,d.onclick=(z1)=>{if((!M||z1.detail===0)&&d.dataset.id)L(d.dataset.id)},D.push(d),K.append(d);if(e1++,d.hidden)d.hidden=!1;let M1=N1==="name"?"marker"+(y.id===B1?" selected":_1?" minor":""):"height-label "+N1;if(d.className!==M1)d.className=M1;if(d.textContent!==y.name)d.textContent=y.name;let D1=y.title||y.name,q1=y.id||"",c1=N1==="name"?0:-1;if(d.title!==D1)d.title=D1;if(d.dataset.id!==q1)d.dataset.id=q1;if(d.tabIndex!==c1)d.tabIndex=c1;if(d.style.translate=Math.round(n)+"px "+Math.round(A)+"px",S1.push([n,A,k]),N1==="name"){if(O1.add(y.name),y.id)t1.add(y.id)}}let F=L1.density!=="none";if(F&&L1.zones)for(let y of L1.zones)J(y,"zone");if(F){let y=j.get(B1),N1=L1.focusPin?.id===B1?L1.focusPin.pt:null,P1=y&&L1.top?.(B1);J(y&&N1?{...y,pt:N1}:y&&P1>y.pt.y-1.3?{...y,pt:y.pt.clone().setY(P1+1.3)}:y,"name",!0)}if(L1.laser)for(let y of l)J(y,"laser");if(L1.contours){for(let y of x)if(y.n%L1.interval===0)J(y,"contour")}let w=X.get(B1)?.bounds||$.get(B1)?.bounds,c=w?(y)=>y.x>w[0]-4&&y.x<w[3]+4&&y.z>w[2]-4&&y.z<w[5]+4:()=>!1,e=q;if(L1.density==="major"){for(let y of s)V.copy(y.pt).project(P),y.distance=V.x**2+V.y**2;e=[...z,...s.sort((y,N1)=>y.distance-N1.distance)]}let J1=Math.max(4,Math.min(10,Math.round(H1*Q1/60000)+1));if(F)for(let y of e){if(L1.density==="major"&&O1.size>=J1)break;if(!y.known||y.id===B1||c(y.pt)||!y.priority&&($1>680&&y.rank>4||$1>350&&y.rank>7))continue;J(y,"name")}if(F&&L1.density==="major"&&$1<v){let y=$1*1.3,N1=L1.center?.x??0,P1=L1.center?.z??0,_1=[];for(let n of t){if($1>260&&n.weight>0.3||Math.abs(n.pt.x-N1)>y||Math.abs(n.pt.z-P1)>y||t1.has(n.id)||n.id===B1||c(n.pt))continue;if(V.copy(n.pt).project(P),Math.abs(V.x)>0.92||Math.abs(V.y)>0.92)continue;_1.push([n.weight+Math.hypot(V.x,V.y*0.8),n])}_1.sort((n,A)=>n[0]-A[0]);let u1=H1<600?5:9,u=0;for(let[,n]of _1){if(u>=u1)break;let A=e1;if(J(n.short?{...n,name:n.short}:n,"minor"),e1>A)u++}}for(let y=e1;y<D.length;y++)if(!D[y].hidden)D[y].hidden=!0}return{render:h,anchor:G}}import{Controls as g6,MOUSE as D3,Quaternion as P5,Spherical as O5,TOUCH as G3,Vector2 as b8,Vector3 as h8,Plane as b6,Ray as v6,MathUtils as x6}from"three";var F5={type:"change"},Q0={type:"start"},q5={type:"end"},g3=new v6,C5=new b6,y6=Math.cos(70*x6.DEG2RAD),i2=new h8,A8=2*Math.PI,T2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},X0=0.000001;class K0 extends g6{constructor($,X=null){super($,X);if(this.state=T2.NONE,this.enabled=!0,this.target=new h8,this.cursor=new h8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:D3.ROTATE,MIDDLE:D3.DOLLY,RIGHT:D3.PAN},this.touches={ONE:G3.ROTATE,TWO:G3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new h8,this._lastQuaternion=new P5,this._lastTargetPosition=new h8,this._quat=new P5().setFromUnitVectors($.up,new h8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new O5,this._sphericalDelta=new O5,this._scale=1,this._panOffset=new h8,this._rotateStart=new b8,this._rotateEnd=new b8,this._rotateDelta=new b8,this._panStart=new b8,this._panEnd=new b8,this._panDelta=new b8,this._dollyStart=new b8,this._dollyEnd=new b8,this._dollyDelta=new b8,this._dollyDirection=new h8,this._mouse=new b8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=u6.bind(this),this._onPointerDown=f6.bind(this),this._onPointerUp=h6.bind(this),this._onContextMenu=o6.bind(this),this._onMouseWheel=c6.bind(this),this._onKeyDown=d6.bind(this),this._onTouchStart=l6.bind(this),this._onTouchMove=n6.bind(this),this._onMouseDown=p6.bind(this),this._onMouseMove=m6.bind(this),this._interceptControlDown=i6.bind(this),this._interceptControlUp=s6.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(F5),this.update(),this.state=T2.NONE}update($=null){let X=this.object.position;if(i2.copy(X).sub(this.target),i2.applyQuaternion(this._quat),this._spherical.setFromVector3(i2),this.autoRotate&&this.state===T2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let Q=this.minAzimuthAngle,N=this.maxAzimuthAngle;if(isFinite(Q)&&isFinite(N)){if(Q<-Math.PI)Q+=A8;else if(Q>Math.PI)Q-=A8;if(N<-Math.PI)N+=A8;else if(N>Math.PI)N-=A8;if(Q<=N)this._spherical.theta=Math.max(Q,Math.min(N,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(Q+N)/2?Math.max(Q,this._spherical.theta):Math.min(N,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let L=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let K=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),L=K!=this._spherical.radius}if(i2.setFromSpherical(this._spherical),i2.applyQuaternion(this._quatInverse),X.copy(this.target).add(i2),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let K=null;if(this.object.isPerspectiveCamera){let M=i2.length();K=this._clampDistance(M*this._scale);let B=M-K;this.object.position.addScaledVector(this._dollyDirection,B),this.object.updateMatrixWorld(),L=!!B}else if(this.object.isOrthographicCamera){let M=new h8(this._mouse.x,this._mouse.y,0);M.unproject(this.object);let B=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),L=B!==this.object.zoom;let D=new h8(this._mouse.x,this._mouse.y,0);D.unproject(this.object),this.object.position.sub(D).add(M),this.object.updateMatrixWorld(),K=i2.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(K!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(K).add(this.object.position);else if(g3.origin.copy(this.object.position),g3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(g3.direction))<y6)this.object.lookAt(this.target);else C5.setFromNormalAndCoplanarPoint(this.object.up,this.target),g3.intersectPlane(C5,this.target)}else if(this.object.isOrthographicCamera){let K=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),K!==this.object.zoom)this.object.updateProjectionMatrix(),L=!0}if(this._scale=1,this._performCursorZoom=!1,L||this._lastPosition.distanceToSquared(this.object.position)>X0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>X0||this._lastTargetPosition.distanceToSquared(this.target)>X0)return this.dispatchEvent(F5),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return A8/60*this.autoRotateSpeed*$;else return A8/60/60*this.autoRotateSpeed}_getZoomScale($){let X=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*X)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,X){i2.setFromMatrixColumn(X,0),i2.multiplyScalar(-$),this._panOffset.add(i2)}_panUp($,X){if(this.screenSpacePanning===!0)i2.setFromMatrixColumn(X,1);else i2.setFromMatrixColumn(X,0),i2.crossVectors(this.object.up,i2);i2.multiplyScalar($),this._panOffset.add(i2)}_pan($,X){let Q=this.domElement;if(this.object.isPerspectiveCamera){let N=this.object.position;i2.copy(N).sub(this.target);let L=i2.length();L*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*L/Q.clientHeight,this.object.matrix),this._panUp(2*X*L/Q.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/Q.clientWidth,this.object.matrix),this._panUp(X*(this.object.top-this.object.bottom)/this.object.zoom/Q.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,X){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let Q=this.domElement.getBoundingClientRect(),N=$-Q.left,L=X-Q.top,K=Q.width,M=Q.height;this._mouse.x=N/K*2-1,this._mouse.y=-(L/M)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let X=this.domElement;this._rotateLeft(A8*this._rotateDelta.x/X.clientHeight),this._rotateUp(A8*this._rotateDelta.y/X.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let X=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(A8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);X=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-A8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);X=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(A8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);X=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-A8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);X=!0;break}if(X)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),Q=0.5*($.pageX+X.x),N=0.5*($.pageY+X.y);this._rotateStart.set(Q,N)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),Q=0.5*($.pageX+X.x),N=0.5*($.pageY+X.y);this._panStart.set(Q,N)}}_handleTouchStartDolly($){let X=this._getSecondPointerPosition($),Q=$.pageX-X.x,N=$.pageY-X.y,L=Math.sqrt(Q*Q+N*N);this._dollyStart.set(0,L)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let Q=this._getSecondPointerPosition($),N=0.5*($.pageX+Q.x),L=0.5*($.pageY+Q.y);this._rotateEnd.set(N,L)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let X=this.domElement;this._rotateLeft(A8*this._rotateDelta.x/X.clientHeight),this._rotateUp(A8*this._rotateDelta.y/X.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),Q=0.5*($.pageX+X.x),N=0.5*($.pageY+X.y);this._panEnd.set(Q,N)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let X=this._getSecondPointerPosition($),Q=$.pageX-X.x,N=$.pageY-X.y,L=Math.sqrt(Q*Q+N*N);this._dollyEnd.set(0,L),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let K=($.pageX+X.x)*0.5,M=($.pageY+X.y)*0.5;this._updateZoomParameters(K,M)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let X=0;X<this._pointers.length;X++)if(this._pointers[X]==$.pointerId){this._pointers.splice(X,1);return}}_isTrackingPointer($){for(let X=0;X<this._pointers.length;X++)if(this._pointers[X]==$.pointerId)return!0;return!1}_trackPointer($){let X=this._pointerPositions[$.pointerId];if(X===void 0)X=new b8,this._pointerPositions[$.pointerId]=X;X.set($.pageX,$.pageY)}_getSecondPointerPosition($){let X=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[X]}_customWheelEvent($){let X=$.deltaMode,Q={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(X){case 1:Q.deltaY*=16;break;case 2:Q.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)Q.deltaY*=10;return Q}}function f6($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function u6($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function h6($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(q5),this.state=T2.NONE;break;case 1:let X=this._pointers[0],Q=this._pointerPositions[X];this._onTouchStart({pointerId:X,pageX:Q.x,pageY:Q.y});break}}function p6($){let X;switch($.button){case 0:X=this.mouseButtons.LEFT;break;case 1:X=this.mouseButtons.MIDDLE;break;case 2:X=this.mouseButtons.RIGHT;break;default:X=-1}switch(X){case D3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=T2.DOLLY;break;case D3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=T2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=T2.ROTATE}break;case D3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=T2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=T2.PAN}break;default:this.state=T2.NONE}if(this.state!==T2.NONE)this.dispatchEvent(Q0)}function m6($){switch(this.state){case T2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case T2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case T2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function c6($){if(this.enabled===!1||this.enableZoom===!1||this.state!==T2.NONE)return;$.preventDefault(),this.dispatchEvent(Q0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(q5)}function d6($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function l6($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case G3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=T2.TOUCH_ROTATE;break;case G3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=T2.TOUCH_PAN;break;default:this.state=T2.NONE}break;case 2:switch(this.touches.TWO){case G3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=T2.TOUCH_DOLLY_PAN;break;case G3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=T2.TOUCH_DOLLY_ROTATE;break;default:this.state=T2.NONE}break;default:this.state=T2.NONE}if(this.state!==T2.NONE)this.dispatchEvent(Q0)}function n6($){switch(this._trackPointer($),this.state){case T2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case T2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case T2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case T2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=T2.NONE}}function o6($){if(this.enabled===!1)return;$.preventDefault()}function i6($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function s6($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as G1 from"three";import*as V8 from"three";function R5($,X,Q,N,L){let K=!1,M=null,B=0,D=new V8.Box3;for(let V of X.models)if(V.signs)D.expandByPoint(new V8.Vector3(...V.bounds.slice(0,3))),D.expandByPoint(new V8.Vector3(...V.bounds.slice(3)));return function(W){let Y=X.signTexture;if(!Y||M||K||Date.now()<B||!W.intersectsBox(D))return;K=!0,J8(Q+Y.file+"?v="+X.geometryRevision,{priority:"low"}).then((H)=>{H.anisotropy=8;let G=[],U=[];for(let S of X.models){let I=S.signs;if(!I)continue;for(let _=0;_<I.length;_+=5){for(let R=0;R<3;R++)G.push(S.origin[R]+I[_+R]/64);U.push(I[_+3]/(16*Y.size[0]),I[_+4]/(16*Y.size[1]))}}let O=new V8.BufferGeometry;O.setAttribute("position",new V8.Float32BufferAttribute(G,3)),O.setAttribute("uv",new V8.Float32BufferAttribute(U,2));let j=new V8.ShaderMaterial({uniforms:{...N,lettering:{value:H}},side:V8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          varying vec2 coord; varying vec3 world;
          void main(){coord=uv;world=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${$8}
          varying vec2 coord; varying vec3 world; uniform sampler2D lettering;
          void main(){
            vec4 ink=texture2D(lettering,coord);
            if(ink.a<.38)discard;
            vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
            gl_FragColor=vec4(sceneLight(ink.rgb,world,normal,.0,.55,.12),1.);
          }
        `});M=new V8.Mesh(O,j),f8(M,()=>{$.add(M),L()})},()=>{K=!1,B=Date.now()+5000})}}function T5($,X,Q,N,L){let K=null,M=null,B=null,D,V=[],W=new Map;function Y(U){for(let O of U)N(O)}function H(){clearTimeout(D),B?.terminate(),B=null,Y(V),V=[]}function G(U){if(U!==null&&Date.now()<(W.get(U)||0))U=null;if(U===M)return;if(H(),M=U,K)Y(K.meshes),K=null;if(U===null)return;D=setTimeout(()=>{let O=$[U],j=O.parts,S=0;B=new Worker("orbit-worker.js");let I=()=>{W.set(U,Date.now()+30000),H(),M=null,L()};function _(){let[R,q]=j[S];B.postMessage({key:U,url:"art/3d/parts/"+O.file+"-"+R+".bin.gz"+X,roofs:!0,groups:[[{index:U,origin:O.origin,offset:0,count:q,retint:O.retint}]]})}B.onerror=I,B.onmessage=({data:R})=>{if(R.error){I();return}if(R.batch){let q=Q(R.batch);q.visible=!1,V.push(q)}if(R.done&&++S===j.length){K={index:U,meshes:V},V=[],B.terminate(),B=null;for(let q of K.meshes)q.visible=!0;L()}else if(R.done)_()},_()},180)}return{update:G,showing:(U)=>K?.index===U,requested:()=>M,meshes:()=>K?.meshes||[]}}import*as T8 from"three";var S5={},Y0=6,j5=14;function b3(){return 0}function B0($){let X=(Q)=>{let N=b3(Q)>0;if(N==="FACADES"in $.defines)return;if(N)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};X(d2.tier),Z8(X)}function r6($,X){let Q=S5[X.includes("tsinghua")?"thu":"pku"]||{},N=new Float32Array($.length*Y0*4);for(let[K,M]of $.entries()){let B=Q[M.id];if(!B)continue;let D=K*Y0*4,V=B.ent||[],W=V[0]||[0,0,-1,0],Y=V[1]||[0,0,-1,0];N.set([M.bounds[1],B.fh,B.g,B.st],D),N.set([B.wall[0]/255,B.wall[1]/255,B.wall[2]/255,B.sty+16*(B.flat||0)],D+4),N.set([B.w[0],B.w[1],B.w[2],B.w[3]],D+8),N.set([B.frame[0]/255,B.frame[1]/255,B.frame[2]/255,B.px],D+12),N.set([B.pz,W[0],W[1],W[2]*8+W[3]],D+16);let H=B.base?(B.base[0]>>3<<10|B.base[1]>>3<<5|B.base[2]>>3)*4+(B.bs||1):0;N.set([Y[0],Y[1],Y[2]*8+Y[3],H],D+20)}let L=new T8.DataTexture(N,Y0,$.length,T8.RGBAFormat,T8.FloatType);return L.needsUpdate=!0,L}function z5($,X){let Q={facadeTex:{value:r6($,X)},facadeLevel:{value:b3(d2.tier)}};return Z8((N)=>{Q.facadeLevel.value=b3(N)}),Q}var k5=`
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
}`;function g5($,X,Q){let L=(S5[Q.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!L||!L.ent||b3(d2.tier)===0)return null;let K=[],M=[],B=[0.8,0.79,0.76],D=[0.7,0.69,0.66];function V(Y,H,G,U,O,j,S){let I=[[Y,H,G],[U,H,G],[U,O,G],[Y,O,G],[Y,H,j],[U,H,j],[U,O,j],[Y,O,j]],_=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[R,q,z,T]of _)for(let s of[R,q,z,R,z,T])K.push(...I[s]),M.push(S[0]*255,S[1]*255,S[2]*255,j5)}for(let[Y,H,G,U]of L.ent){let T=function(s,v,a,t,x,l,h){let P=[Y+S*s+O*a,Y+S*v+O*a,Y+S*v+O*t,Y+S*s+O*t],X1=[H+I*s+j*a,H+I*v+j*a,H+I*v+j*t,H+I*s+j*t];V(Math.min(...P),x,Math.min(...X1),Math.max(...P),l,Math.max(...X1),h)},O=G===0?1:G===1?-1:0,j=G===3?1:G===4?-1:0,S=j,I=-O,_=$.bounds[1],R=U/2+0.7,q=U>3?2.2:1.6,z=Math.min(L.g-0.25,3.05);if(T(-R,R,-0.4,q,_+z-0.22,_+z,B),U>3)T(-R+0.15,-R+0.4,q-0.35,q-0.1,_,_+z-0.22,D),T(R-0.4,R-0.15,q-0.35,q-0.1,_,_+z-0.22,D);for(let s=0;s<3;s++)T(-R+0.2-s*0.12,R-0.2+s*0.12,-0.3,0.5+(s+1)*0.32,_-0.02,_+0.38-s*0.12,D)}let W=new T8.BufferGeometry;return W.setAttribute("position",new T8.BufferAttribute(new Float32Array(K),3)),W.setAttribute("tint",new T8.BufferAttribute(new Uint8Array(M),4,!0)),W.setAttribute("owner",new T8.BufferAttribute(new Uint16Array(K.length/3).fill(X),1)),W.computeBoundingSphere(),W.computeBoundingBox(),W}import*as S8 from"three";function b5($,X){let Q=1/0,N=1/0,L=1/0,K=-1/0,M=-1/0,B=-1/0;for(let D=0;D<X.length;D+=3){let V=X[D],W=X[D+1],Y=X[D+2];if(V<Q)Q=V;if(V>K)K=V;if(W<N)N=W;if(W>M)M=W;if(Y<L)L=Y;if(Y>B)B=Y}if(!(Q<=K)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new S8.Box3(new S8.Vector3(Q,N,L),new S8.Vector3(K,M,B)),$.boundingSphere=new S8.Sphere(new S8.Vector3((Q+K)/2,(N+M)/2,(L+B)/2),Math.hypot(K-Q,M-N,B-L)/2)}function v5($){let X=1/0,Q=1/0,N=1/0,L=-1/0,K=-1/0,M=-1/0;for(let B=0;B<$.length;B+=3){let D=$[B],V=$[B+1],W=$[B+2];if(D<X)X=D;if(D>L)L=D;if(V<Q)Q=V;if(V>K)K=V;if(W<N)N=W;if(W>M)M=W}return X<=L?new S8.Box3(new S8.Vector3(X,Q,N),new S8.Vector3(L,K,M)):new S8.Box3}import*as f1 from"three";var a6=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],t6=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],e6=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],$7=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class M0 extends Error{}var P3=null;function J7(){if(P3)return P3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};P3=class{constructor(Q){this.real=Q,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let X=P3.prototype;for(let Q of e6)if(Q in $)X[Q]=function(...N){this.ops.push(1,Q,N)};for(let Q of a6)if(Q in $)X[Q]=function(...N){if(this.ops.push(1,Q,N),this.mirror[Q](...N),Q==="save")this.stack.push({...this.state});else if(Q==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let Q of t6)if(Q in $)X[Q]=function(...N){return this.real[Q](...N)};for(let Q of $7)if(Q in $)Object.defineProperty(X,Q,{get(){return Q in this.state?this.state[Q]:this.real[Q]},set(N){this.state[Q]=N,this.ops.push(0,Q,N)}});for(let Q of Object.getOwnPropertyNames($))if(!(Q in X)&&typeof Object.getOwnPropertyDescriptor($,Q).value==="function")X[Q]=()=>{throw new M0(Q)};return P3}var v3=null;function x5($,X,Q){let N=J7();if(!v3){let K=document.createElement("canvas");K.width=K.height=1,v3=K.getContext("2d")}v3.setTransform($.getTransform());let L=new N($);L.mirror=v3;try{X(L,...Q)}catch(K){if(K instanceof M0)return null;throw K}return L.ops}function y5($,X,Q,N){let L=Q;while(L<X.length){let K=Math.min(X.length,L+1536);for(;L<K;L+=3)if(X[L]===0)$[X[L+1]]=X[L+2];else $[X[L+1]](...X[L+2]);if(performance.now()>=N)break}return L}var l8=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-xkxmn6vg.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-yqvtsezy.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-n3nmqw6z.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-96fvzf35.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-caa3r8m7.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-aywcmeym.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-vgafjnt2.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-wmbs6ta9.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-h0dv8c0q.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-xmecfg8x.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-91j68rg2.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-nfzdcb74.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-8w7vhk6h.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-f8k38kna.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-r6sdncex.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-k3dbsty2.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-f46ce4aj.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-1sfsxtzx.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-qv4jg5dm.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-q62m398r.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-2f2mg2hy.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-9t66bk9m.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-kk7gs9ga.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-kk7gs9ga.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-cyz8heq9.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-rt7a526d.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-k5qhh3nz.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-xwyye3vp.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-07hdebnt.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-0h32y2es.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-zyb54d4k.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-xg5djzz0.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-9c1gbsd7.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-606ycfty.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-42f7y8za.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-qda7ztdz.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-sh5tcp8w.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-4bxag0ph.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-4q84cq81.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-n9a3hx1f.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-n9a3hx1f.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-n9a3hx1f.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-n9a3hx1f.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-bmqt16f4.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-mxtjmtbg.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-2mmmh2bh.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-mqcq13h6.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-18zc65mp.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-bc6pbftk.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-xqfha6jf.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-zmafgw3c.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-zzm8yn7f.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-vy8ddsrz.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-p8vrp0g3.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-dh1h2brj.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-db3nwr8d.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-xvezrqp5.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-kws5vkpm.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-jwf7zdv9.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-9qffk8x8.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-6jac0qyg.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-99yr7vtw.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-3r96gy1d.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-92yrr9h5.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-ypjbwrfn.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-w0qdfpad.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-vg4yfbk1.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-agcz4fnm.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-87zbvdrf.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-eg5gwkrk.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-53h5k58y.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-dz290sbv.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-zrr5xvae.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-4rqhfppk.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-s6kg9239.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-d4e1yhq0.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-erc9cscn.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-erc9cscn.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-cqma8dta.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-2gasf9kj.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-xeg6xrbh.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-zfn6dsp0.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-qdmetapp.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-535sbghx.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-p9r8gy4e.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-sn3ba42k.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-1veb9ypk.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-g6pwczhn.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-jkwn9dqq.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-depsps8v.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-7ddr9y68.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-8vct54f8.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-x5gw9qh9.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-15x2dq89.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-kaprnsea.js")}],H0=[8000,20000,40000],u5=[[453.4,134.8,7]];function V0($){let X=l8.find((Q)=>Q.view&&(Q.replaces.includes($)||Q.place===$||Q.clip?.model===$));return X?{tilt:25,...X.view}:null}function f5($={}){let X={...A1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new f1.Vector3(...p5($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new f1.Vector2(0,1)},flood:{value:new f1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new f1.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},Q={};if($.fine)Q.FINE=1;if($.flat)Q.FLAT=1;if($.batch)Q.BATCH=1;if($.vine)Q.VINE=1;if($.lawn)Q.LAWN=1;if($.roofTiles)Q.ROOF_TILES=1;return new f1.ShaderMaterial({uniforms:X,vertexColors:!0,side:$.side??f1.FrontSide,defines:Q,vertexShader:`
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
      ${$8}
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
        bool fadeCut=vHide>.002 && fadeRank()<vHide;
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
      }`})}var N0=new WeakMap;function h5($){if(N0.has($))return N0.get($);let X=$.image,Q=Math.max(8,Math.min(256,X?.width||0,X?.height||0)),N=()=>[1,1,1,1];try{let L=document.createElement("canvas");L.width=L.height=Q;let K=L.getContext("2d",{willReadFrequently:!0});K.drawImage(X,0,0,Q,Q);let M=K.getImageData(0,0,Q,Q).data,B=new Float64Array((Q+1)*(Q+1)*4);for(let W=0;W<Q;W++)for(let Y=0;Y<Q;Y++)for(let H=0;H<4;H++){let G=((W+1)*(Q+1)+Y+1)*4+H;B[G]=M[(W*Q+Y)*4+H]/255+B[G-4]+B[G-(Q+1)*4]-B[G-(Q+1)*4-4]}let D=(W,Y,H,G,U)=>{let O=(H-W)*(G-Y);for(let j=0;j<4;j++)U[j]+=B[(G*(Q+1)+H)*4+j]-B[(Y*(Q+1)+H)*4+j]-B[(G*(Q+1)+W)*4+j]+B[(Y*(Q+1)+W)*4+j];return O},V=(W,Y)=>{if(Y-W>=1)return[[0,Q]];let H=W-Math.floor(W),G=H+(Y-W),U=Math.floor(H*Q),O=Math.max(U+1,Math.ceil(G*Q));return O<=Q?[[U,O]]:[[U,Q],[0,O-Q]]};N=(W,Y,H,G)=>{let U=[0,0,0,0],O=0;if($.flipY){let j=1-G;G=1-Y,Y=j}for(let[j,S]of V(W,H))for(let[I,_]of V(Y,G))O+=D(j,I,S,_,U);return U.map((j)=>j/Math.max(1,O))}}catch{}return N0.set($,N),N}function Z7($,X){let Q=[],N=[],L=[],K=[];$.updateMatrixWorld(!0);let M=new f1.Vector3;return $.traverse((B)=>{if(!B.isMesh)return;let D=B.geometry.index?B.geometry.toNonIndexed():B.geometry,V=B.material.uniforms||{},W=D.attributes.position,Y=D.attributes.color,H=D.attributes.uv,G=V.hasMap?.value>0.5?V.map.value:null,U=G?h5(G):null,O=V.tintColor?.value||{x:1,y:1,z:1},j=V.glow?.value||0,S=V.flood?.value;for(let I=0;I+2<W.count;I+=3){let _=[1,1,1,1];if(U&&H){let R=[H.getX(I),H.getX(I+1),H.getX(I+2)],q=[H.getY(I),H.getY(I+1),H.getY(I+2)];_=U(Math.min(...R),Math.min(...q),Math.max(...R)+0.0001,Math.max(...q)+0.0001)}for(let R=I;R<I+3;R++){M.fromBufferAttribute(W,R).applyMatrix4(B.matrixWorld),Q.push(M.x,M.y,M.z);let q=Y?Y.getX(R):1,z=Y?Y.getY(R):1,T=Y?Y.getZ(R):1;N.push(q*O.x*_[0],z*O.y*_[1],T*O.z*_[2]);let s=S?.x>0?S.x*Math.exp(-Math.max(0,M.y-S.y)/S.z)*(0.3*q*O.x*_[0]+0.59*z*O.y*_[1]+0.11*T*O.z*_[2])*1.1:0;L.push(j*(1-_[3])+s),K.push(X)}}}),{pos:Q,col:N,glow:L,slots:K}}function p5($){let X=typeof $==="string"?parseInt($.slice(1),16):$;return[(X>>16&255)/255,(X>>8&255)/255,(X&255)/255]}function X7($,X){let Q=[],N=0;for(let Y of $){let H=Y.geometry;if(H.index)H=H.toNonIndexed();if(Y.matrix)H=H.clone().applyMatrix4(Y.matrix);if(!H.attributes.normal)H.computeVertexNormals();let G=H.attributes.position.array,U=H.attributes.normal.array,O=H.attributes.uv?.array,j=G.length/3;if(Y.uv){let[S,I,_,R]=Y.uv,q=new Float32Array(j*2);for(let z=0;z<j;z++){let T=O?Math.min(1,Math.max(0,O[2*z])):0.5,s=O?Math.min(1,Math.max(0,O[2*z+1])):0.5;q[2*z]=S+T*_,q[2*z+1]=I+(1-s)*R}O=q}Q.push({part:Y,p:G,n:U,uv:O,count:j}),N+=j}let L=new Float32Array(N*3),K=new Float32Array(N*3),M=new Float32Array(N*3),B=new Float32Array(N*2),D=0;for(let{part:Y,p:H,n:G,uv:U,count:O}of Q){if(L.set(H,D*3),K.set(G.length===H.length?G:G.subarray(0,H.length),D*3),Y.colors)M.set(Y.colors.length>O*3?Y.colors.slice(0,O*3):Y.colors,D*3);else{let[j,S,I]=p5(Y.color??16777215);for(let _=D*3,R=(D+O)*3;_<R;_+=3)M[_]=j,M[_+1]=S,M[_+2]=I}if(U)B.set(U.length>O*2?U.subarray(0,O*2):U,D*2);D+=O}let V=new f1.BufferGeometry;V.setAttribute("position",new f1.BufferAttribute(L,3)),V.setAttribute("normal",new f1.BufferAttribute(K,3)),V.setAttribute("color",new f1.BufferAttribute(M,3)),V.setAttribute("uv",new f1.BufferAttribute(B,2)),V.computeBoundingSphere(),V.computeBoundingBox();let W=new f1.Mesh(V,X);return W.layers.enable(2),W}function Q7($){let X=0;return $.traverse((Q)=>{if(Q.isMesh){let N=Q.geometry;X+=(N.index?N.index.count:N.attributes.position.count)/3}}),X}function Q3($){$.traverse((X)=>{if(X.geometry)X.geometry.dispose();let Q=Array.isArray(X.material)?X.material:X.material?[X.material]:[];for(let N of Q){for(let L of Object.keys(N.uniforms||{}))if(L==="map"&&N.uniforms.map.value)N.uniforms.map.value.dispose();N.dispose()}})}function m5($,X,Q,N,L=()=>{}){let K=0,M=()=>{clearTimeout(K),K=setTimeout(L,700)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let B=new f1.Group;B.name="landmarks",$.add(B);let D=new f1.Frustum,V=new f1.Matrix4,W=[];for(let J of l8){if(!J.load)continue;let F=X.find((N1)=>N1.campus===J.campus);if(!F)continue;let w=J.replaces.map((N1)=>F.models.find((P1)=>P1.id===N1)).filter(Boolean);if(J.replaces.length&&!w.length)continue;let c=J.clip&&F.models.find((N1)=>N1.id===J.clip.model);if(J.clip&&!c)continue;if(c&&!w.length)w.push(c);let e=new f1.Box3;if(w.length&&!J.at)for(let N1 of w)e.expandByPoint(new f1.Vector3(...N1.bounds.slice(0,3))),e.expandByPoint(new f1.Vector3(...N1.bounds.slice(3)));else{let[N1,P1]=J.at,_1=Q(N1,P1),u1=J.radius;e.set(new f1.Vector3(N1-u1,_1-1,P1-u1),new f1.Vector3(N1+u1,_1+u1*1.5,P1+u1))}let J1=w[0],y=J1?{origin:J1.origin,bounds:J1.bounds,ground:J1.bounds[1],center:{x:(J1.bounds[0]+J1.bounds[3])/2,z:(J1.bounds[2]+J1.bounds[5])/2},size:{x:J1.bounds[3]-J1.bounds[0],y:J1.bounds[4]-J1.bounds[1],z:J1.bounds[5]-J1.bounds[2]}}:{origin:[J.at[0],Q(...J.at),J.at[1]],bounds:e.min.toArray().concat(e.max.toArray()),ground:Q(...J.at),center:{x:J.at[0],z:J.at[1]},size:{x:J.radius*2,y:J.radius*1.5,z:J.radius*2}};W.push({spec:J,region:F,anchor:y,box:e,size:e.getSize(new f1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:W.length,baked:null})}let Y=Math.max(1,W.length),H=new Uint8Array(Y).fill(255),G=new f1.DataTexture(H,Y,1,f1.RedFormat,f1.UnsignedByteType);G.needsUpdate=!0;let U=f5({batch:!0,flat:!0,side:f1.DoubleSide,snow:0.8,wet:0.4,hidden:G,hiddenCount:Y}),O=new Map,j=!1;function S(J,F){return I(J,F?1:0)}function I(J,F){let w=Math.round(F*255);if(H[J.slot]===w)return!1;return H[J.slot]=w,G.needsUpdate=!0,!0}function _(){for(let J of W)if(J.target==="far"&&J.shown!=="far"&&J.shown!==null&&T(J))a(J,"far")}let R=260,q=new Set,z=0,T=(J)=>{let F=O.get(J.spec.campus);return Boolean(J.baked&&F?.mesh&&!F.dirty&&F.mesh.parent)};function s(J){let F=q.delete(J);J.fade=null;for(let[w,c]of J.built){let e=w===J.shown,J1=c.userData.fade?.value;if(c.visible!==e||J1&&(J1.x!==0||J1.y!==1))F=!0;c.visible=e,J1?.set(0,1)}return S(J,J.shown!=="far")||F}function v(J){z=0;for(let F of q){let w=F.fade,c=Math.min(1,(J-w.start)/R);if(c>=1){s(F);continue}let e=w.to==="far"?1-c:c;for(let[J1,y]of F.built){let N1=J1===w.to?!0:J1===w.from?!1:null;if(y.visible=N1!==null,N1!==null)y.userData.fade?.value.set(...N1===(w.to!=="far")?[0,e]:[e,1])}if(w.to==="far"||w.from==="far")I(F,e);else S(F,!0)}if(N(),q.size)z=requestAnimationFrame(v)}function a(J,F){let w=J.fade?J.fade.to:J.shown,c=J.fade?s(J):!1,e=F==="far"?T(J):J.built.has(F),J1=w!==null&&(w==="far"?T(J):J.built.has(w));if(F==="far"&&!e&&J1){if(c)N();return}if(J.shown=F,w===F||!e||!J1){if(s(J)||c)N();return}if(J.fade={from:w,to:F,start:performance.now()},q.add(J),!z)z=requestAnimationFrame(v)}function t(){j=!1;for(let[J,F]of O){if(!F.dirty)continue;F.dirty=!1;let w=W.filter((u)=>u.spec.campus===J&&u.baked),c=w.reduce((u,n)=>u+n.baked.slots.length,0),e=new Float32Array(c*3),J1=new Float32Array(c*3),y=new Float32Array(c),N1=new Float32Array(c),P1=0;for(let u of w)e.set(u.baked.pos,P1*3),J1.set(u.baked.col,P1*3),y.set(u.baked.glow,P1),N1.set(u.baked.slots,P1),P1+=u.baked.slots.length;let _1=new f1.BufferGeometry;_1.setAttribute("position",new f1.BufferAttribute(e,3)),_1.setAttribute("color",new f1.BufferAttribute(J1,3)),_1.setAttribute("glowAmount",new f1.BufferAttribute(y,1)),_1.setAttribute("slot",new f1.BufferAttribute(N1,1)),_1.setAttribute("normal",new f1.BufferAttribute(new Float32Array(c*3),3)),_1.setAttribute("uv",new f1.BufferAttribute(new Float32Array(c*2),2));let u1=new f1.Box3;for(let u of w)u1.union(u.baked.box);if(_1.boundingBox=u1,_1.boundingSphere=u1.isEmpty()?new f1.Sphere:u1.getBoundingSphere(new f1.Sphere),F.mesh)F.mesh.geometry.dispose(),F.mesh.geometry=_1;else{F.mesh=new f1.Mesh(_1,U),F.mesh.renderOrder=u8,F.mesh.layers.enable(2),F.mesh.userData.batch=J,F.mesh.frustumCulled=!0;let u=F.mesh;f8(u,()=>{B.add(u),_(),M(),N()})}}_(),M(),N()}function x(J,F){J.baked=Z7(F,J.slot),J.baked.box=v5(J.baked.pos),J.baked.textureSize=P2().textureSize,Q3(F);let w=O.get(J.spec.campus)||{mesh:null,dirty:!1};if(O.set(J.spec.campus,w),w.dirty=!0,!j)j=!0,setTimeout(t,120)}function l(J,F,w=!1){let e=P2().textureSize,J1=[];return J1.fade={value:new f1.Vector2(0,1)},{THREE:f1,detail:F,budget:H0[F],anchor:J.anchor,ground:Q,textureSize:e,paints:J1,material:(y)=>f5({fade:J1.fade,ground:J.anchor.ground,planSide:Math.min(J.anchor.size.x,J.anchor.size.z),...J.spec.floodlit?{flood:{strength:J.spec.floodlit,base:J.anchor.ground,reach:J.spec.floodReach}}:{},...y}),merge:X7,dispose:Q3,canvas(y,N1,P1){let _1=Math.min(1,e/Math.max(y,N1)),u1=document.createElement("canvas");u1.width=Math.max(1,Math.round(y*_1)),u1.height=Math.max(1,Math.round(N1*_1));let u=u1.getContext("2d",w?{willReadFrequently:!0}:void 0);u.scale(_1,_1);for(let A of[P1].flat())J1.push({c:u,draw:A,args:[y,N1]});let n=new f1.CanvasTexture(u1);return J1.textures=[...J1.textures||[],n],n.flipY=!1,n.anisotropy=4,n.wrapS=n.wrapT=f1.RepeatWrapping,n}}}let h=null;function P(J,F,w=!1){let c=w?"far":F,e=P2().textureSize,J1=J.prebuilt.get(c);if(J1){if(J.prebuilt.delete(c),J1.textureSize===e)return J1.object;Q3(J1.object)}if(h)return null;try{let y=l(J,F,w),N1=J.module.build(y);N1.userData.fade=y.paints.fade;let P1=Q7(N1);if(P1>H0[F])console.warn("Landmark",J.spec.id,"detail",F,"uses",P1,"triangles (budget",H0[F]+")");let _1=[...y.paints];if(w)for(let u1 of y.paints.textures||[])_1.push(()=>h5(u1));if(!_1.length)return N1;return h={entry:J,key:c,object:N1,steps:_1,textures:y.paints.textures||[],textureSize:e,bake:w},null}catch(y){return console.error("Landmark",J.spec.id,y),J.failed=Date.now()+60000,null}}function X1(){let J=h,F=performance.now(),w=F+8;try{do{if(J.ops){if(J.at=y5(J.ops.c,J.ops.list,J.at,w),J.at<J.ops.list.length)break;J.ops=null;continue}if(performance.now()>F+3)break;let c=J.steps.shift();if(typeof c==="function"){c();continue}let e=x5(c.c,c.draw,c.args);if(e)J.ops={c:c.c,list:e},J.at=0;else c.draw(c.c,...c.args)}while((J.steps.length||J.ops)&&performance.now()<w)}catch(c){return console.error("Landmark",J.entry.spec.id,c),J.entry.failed=Date.now()+60000,h=null,Q3(J.object),!0}if(J.steps.length||J.ops)return!1;for(let c of J.textures)c.needsUpdate=!0;return h=null,J.entry.prebuilt.set(J.key,{object:J.object,textureSize:J.textureSize}),!0}let $1=(J,F,w)=>{let c=P2().textureSize;if(w)return J.baked?.textureSize===c;return(J.pending.get(F)||J.built.get(F))?.userData.textureSize===c};function B1(J,F,w){let c=w?"far":F;if(J.target=c,J.shown===c&&$1(J,F,w))return;if(w){if(!$1(J,0,!0)){let e=P(J,0,!0);if(!e)return;x(J,e)}a(J,"far")}else if(!$1(J,F,!1)){let e=P2().textureSize,J1=P(J,F);if(!J1)return;if(J1.userData.textureSize=e,J1.name=J.spec.id,J1.traverse((y)=>{if(y.isMesh){if(!y.userData.noShadow)y.layers.enable(2);if(y.userData.landmark=J,!y.material.transparent)y.renderOrder=u8}}),J.pending.set(F,J1),f8(J1,()=>{if(J.pending.get(F)!==J1){Q3(J1);return}J.pending.delete(F);let y=J.built.get(F);if(y){if(J.fade)s(J);B.remove(y),Q3(y)}if(J.built.set(F,J1),J1.visible=!1,B.add(J1),J.target===F){if(y&&J.shown===F)J.shown=null;a(J,F),L1(J)}M(),N()}),J.shown===null&&!J.baked)return;if(J.shown===null)a(J,"far")}else a(J,F);L1(J)}function L1(J){if(J.hidden||J.shown===null)return;J.hidden=!0;for(let F of J.spec.replaces)J.region.architecture.replace(F,!0);if(J.spec.clip){let F=J.anchor.ground;J.clipBoxes??=J.spec.clip.boxes.map(([w,c,e,J1,y,N1])=>[w,c+F,e,J1,y+F,N1]),J.region.architecture.clip(J.spec.clip.model,J.clipBoxes,!0)}M()}let H1=new Map,Q1=0,k1=!1,S1=globalThis.requestIdleCallback?(J)=>requestIdleCallback(J,{timeout:250}):(J)=>setTimeout(J,30);function O1(){if(Q1=0,h){if(X1()){if(Z2)g1(...Z2)}if(h||H1.size)Q1=S1(O1);return}let J=null;for(let[F,w]of H1)if(!J||w.priority>J[1].priority)J=[F,w];if(!J)return;if(k1&&!J[0].prebuilt.has(J[1].far?"far":J[1].detail)&&!$1(J[0],J[1].detail,J[1].far)){Q1=setTimeout(O1,200);return}if(H1.delete(J[0]),B1(J[0],J[1].detail,J[1].far),H1.size||h)Q1=S1(O1)}function t1(J,F,w,c){if($1(J,F,w)){H1.delete(J),B1(J,F,w);return}if(H1.set(J,{detail:F,far:w,priority:c}),!Q1)Q1=S1(O1)}function e1(J){if(J.shown===null)return;J.target=null;let F=q.delete(J);J.fade=null;for(let w of J.built.values())F||=w.visible,w.visible=!1,w.userData.fade?.value.set(0,1);if(J.baked)F=S(J,!1)||F;if(J.shown=null,F)N()}let Z2=null;function g1(J,F,w){Z2=[J,F,w],V.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),D.setFromProjectionMatrix(V);let c=P2();for(let e of W){if(!D.intersectsBox(e.box)){H1.delete(e),e1(e);continue}let J1=e.size*F.clientHeight/w,y=e.target??e.shown,N1=y!==null&&y!=="far",P1=J1<=(N1?110:140),_1=Math.min(c.landmarkDetail,J1>(y===2?440:520)?2:J1>(N1?110:140)?1:0);if(e.module){t1(e,_1,P1,J1);continue}if(e.loading||Date.now()<e.failed)continue;e.loading=!0,e.spec.load().then((u1)=>{if(e.module=u1.default,e.loading=!1,Z2)g1(...Z2)}).catch((u1)=>{e.loading=!1,e.failed=Date.now()+30000,console.warn("Landmark module",e.spec.id,u1)})}}Z8(()=>{let J=P2();for(let F of W){for(let[w,c]of F.built)if(w>J.landmarkDetail){if(B.remove(c),Q3(c),F.built.delete(w),F.shown===w)F.shown=null}for(let w of F.pending.keys())if(w>J.landmarkDetail)F.pending.delete(w)}if(Z2)g1(...Z2)});let U1=new WeakMap;return{update:g1,motion(J){k1=J},state(){let J=Z2;if(!J)return[];return W.filter((F)=>D.intersectsBox(F.box)).map((F)=>({id:F.spec.id,shown:F.shown,pixels:Math.round(F.size*J[1].clientHeight/J[2]),queued:H1.has(F),built:[...F.built.keys()],painting:h?.entry===F}))},top(J){let F=W.find((c)=>c.spec.place===J||c.spec.replaces.includes(J)||c.spec.clip?.model===J),w=F&&[...F.built.values()].find((c)=>c.visible);if(!w)return null;if(!U1.has(w))U1.set(w,new f1.Box3().setFromObject(w).max.y);return U1.get(w)},pick(J){let F=J.intersectObjects(B.children.filter((w)=>w.visible),!0);for(let w of F){let c=w.object.userData.landmark;if(w.object.userData.batch){if(c=W[w.object.geometry.attributes.slot.getX(w.face.a)],!c||H[c.slot])continue}if(!c)continue;let e=c.spec.place||c.spec.replaces[0]||c.spec.clip?.model;if(e)return{id:e,distance:w.distance}}},group:B}}import*as l1 from"three";var c5=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var W0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],U3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],d5=800,x3=u8+0.25,l5=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),E8={...A1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},y3=1.3,n5=Math.log(1.15),G0=`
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
${$8}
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
}`;async function Y7($){let X=await u2("art/3d/"+$,{read:"blob"});return new Response(X.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function B7($,X,Q){let N=X.templates[Q],K=N.vertexCount,M=N.vertexOffset*16,B=new DataView($),D=new Float32Array(K*3),V=new Int8Array(K*3),W=new Uint16Array(K*2),Y=new Uint8Array(K),H=new Uint8Array(K),G=new Uint8Array(K);for(let O=0;O<K;O++){let j=M+O*16;for(let S=0;S<3;S++)D[3*O+S]=B.getInt16(j+2*S,!0)/64,V[3*O+S]=B.getInt8(j+6+S);Y[O]=B.getUint8(j+9),W[2*O]=B.getUint16(j+10,!0),W[2*O+1]=B.getUint16(j+12,!0),H[O]=B.getUint8(j+14),G[O]=B.getUint8(j+15)}let U=new l1.BufferGeometry;return U.setAttribute("position",new l1.BufferAttribute(D,3)),U.setAttribute("normal",new l1.BufferAttribute(V,3,!0)),U.setAttribute("uv",new l1.BufferAttribute(W,2,!0)),U.setAttribute("kind",new l1.BufferAttribute(Y,1)),U.setAttribute("drop",new l1.BufferAttribute(H,1)),U.setAttribute("ao",new l1.BufferAttribute(G,1)),U.setIndex(new l1.BufferAttribute(new Uint16Array($,X.vertexBytes+N.indexOffset*2,N.indexCount),1)),U}function M7($){let X=$.attributes.kind.array,Q=$.attributes.position.array,N=$.index.array,L=[],K=[];for(let G=0;G<X.length;G++)if(X[G]===2)K.push(G);for(let G=0;G<N.length;G+=3)if(X[N[G]]===4)L.push(N[G],N[G+1],N[G+2]);if(K.length<8)return null;let M=0,B=0,D=K[0],V=K[0];for(let G of K){if(M+=Q[G*3],B+=Q[G*3+2],Q[G*3+1]>Q[D*3+1])D=G;if(Q[G*3+1]<Q[V*3+1])V=G}M/=K.length,B/=K.length;let W=[,,,,,,].fill(-1),Y=[,,,,,,].fill(-1);for(let G of K){if(G===D||G===V)continue;let U=Q[G*3]-M,O=Q[G*3+2]-B,j=U*U+O*O,S=Math.floor((Math.atan2(O,U)/Math.PI+1)*3)%6;if(j>Y[S])Y[S]=j,W[S]=G}let H=W.filter((G)=>G>=0);if(H.length<3)return null;for(let G=0;G<H.length;G++){let U=H[G],O=H[(G+1)%H.length];L.push(D,U,O,V,O,U)}return L}function H7($,X,Q){let K=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],M=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],B=[150,170,230,230,170,150],D=[0.5,0.75,0.5,0.6666666666666666],V=[],W=[],Y=[],H=[],G=[],U=[],O=[],j=[];for(let _ of $){let R=0,q=Math.abs(Math.sin(_[0][0]*12.9898+_[0][1]*78.233)*43758.5453)%1;for(let z=0;z<_.length;z++){let[T,s]=_[z],[v,a]=_[Math.max(0,z-1)],[t,x]=_[Math.min(_.length-1,z+1)],l=t-v,h=x-a,P=Math.hypot(l,h)||1;if(l/=P,h/=P,z)R+=Math.hypot(T-v,s-a);let X1=h,$1=-l,B1=X(T,s),L1=D[0]+(D[1]-D[0])*Math.abs(R/4%2-1),H1=V.length/3;if(K.forEach(([Q1,k1],S1)=>{V.push(T+X1*Q1,B1+k1,s+$1*Q1),W.push(Math.round(X1*M[S1][0]*127),Math.round(M[S1][1]*127),Math.round($1*M[S1][0]*127)),Y.push(Math.round(L1*65535),Math.round((D[2]+(D[3]-D[2])*S1/5)*65535)),H.push(2),G.push(0),U.push(B[S1]),O.push(6,q,1)}),z)for(let Q1=0;Q1<5;Q1++){let k1=H1-6+Q1,S1=H1+Q1;j.push(k1,S1,k1+1,k1+1,S1,S1+1)}}}let S=new l1.BufferGeometry;S.setAttribute("position",new l1.BufferAttribute(new Float32Array(V),3)),S.setAttribute("normal",new l1.BufferAttribute(new Int8Array(W),3,!0)),S.setAttribute("uv",new l1.BufferAttribute(new Uint16Array(Y),2,!0)),S.setAttribute("kind",new l1.BufferAttribute(new Uint8Array(H),1)),S.setAttribute("drop",new l1.BufferAttribute(new Uint8Array(G),1)),S.setAttribute("ao",new l1.BufferAttribute(new Uint8Array(U),1)),S.setAttribute("treeInfo",new l1.BufferAttribute(new Float32Array(O),3)),S.setIndex(new l1.BufferAttribute(new Uint32Array(j),1)),S.computeBoundingSphere();let I=new l1.Mesh(S,Q);return I.renderOrder=x3,I.layers.enable(3),I}function U0($,X,Q,N,L,K,M=new Set,B=[]){let D=new l1.Group;$.add(D);let V=new Set(c5.map(([u,n])=>u+","+n)),W=(u)=>u5.some(([n,A,k])=>(u[1]-n)**2+(u[2]-A)**2<k*k),Y=[],H=[];X.forEach((u,n)=>{if(!V.has(u[1]+","+u[2])&&!W(u)&&!M.has(u))Y.push(u),H.push(Number(L[n])||0)});let G=new Uint8Array(Y.length),U=new Uint8Array(Y.length),O=new l1.ShaderMaterial({uniforms:E8,vertexShader:G0,fragmentShader:D0,side:l1.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:l1.EqualDepth,depthWrite:!1}),j=new l1.ShaderMaterial({uniforms:E8,vertexShader:G0,fragmentShader:D0,side:l1.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),S=new l1.ShaderMaterial({uniforms:E8,vertexShader:G0,fragmentShader:D0,side:l1.DoubleSide}),I=new l1.Object3D,_=new Map,R=new Map,q=!1,z,T=U3[P2().treeDetail]||U3[2],s=[],v=!1,a=null,t=0,x=null,l=!1,h=()=>!P2().treeDetail;E8.treeClumps.value=h()?0:1;let P=new Set,X1=0,$1=0,B1=0,L1=0,H1=new Map,Q1=new Float32Array(Y.length),k1=(u)=>Math.abs(Math.round(u[1]*7+u[2]*13))%2,S1=(u)=>Math.abs(Math.sin(u[1]*12.9898+u[2]*78.233)*43758.5453)%1,O1=(u)=>{let[,n,A,k]=u;return I.position.set(n,N(n,A),A),I.rotation.set(0,Math.abs(n*19+A*37)%6.28,0),I.scale.setScalar(k),I.updateMatrix(),I.matrix};function t1(u){let n=H[u];return n===1?5:n===2?7:n===3?4:n===4?2:n===5?9:0}let e1=g8.then(()=>Promise.all([Y7("trees-species.bin.gz"),u2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((u)=>u.ok?u.json():null).catch(()=>null),C8(()=>J8("art/3d/tree-atlas.webp")),s8()])).then(([u,n,A,k])=>{k.flipY=!1,k.anisotropy=4,k.generateMipmaps=!0,k.minFilter=l1.LinearMipmapLinearFilter,E8.treeAtlas.value=k,E8.treeBark.value=n.barkCells.map((Z1)=>new l1.Vector4(...Z1));let f=new Map;X.forEach((Z1,E1)=>f.set(Z1,E1)),Y.forEach((Z1,E1)=>{let Y1=A?.species?.[f.get(Z1)];G[E1]=Y1===void 0?t1(E1):parseInt(Y1,36),U[E1]=A?.paint?.[f.get(Z1)]==="1"?16:0;let F1=A?.scale?.[f.get(Z1)];if(F1)Y[E1]=[Z1[0],Z1[1],Z1[2],F1]});let g=Y.map((Z1)=>Z1[3]).sort((Z1,E1)=>Z1-E1),d=g[g.length>>1]||1;Y.forEach((Z1,E1)=>{let Y1=Math.abs(Math.sin(Z1[1]*39.3468+Z1[2]*11.135)*24634.6345)%1;Q1[E1]=Math.min(1.1,Math.max(0.93,Math.sqrt(Z1[3]/d)))*(0.97+0.15*Y1)});let M1=new Map,D1=(Z1)=>{if(!M1.has(Z1))M1.set(Z1,B7(u,n,Z1));return M1.get(Z1)},q1=(Z1,E1)=>{let Y1=0,F1=0,R1=0,x1=Z1.map((v2)=>{let x2=D1(W0[G[v2]]+(E1?"-farlow-":"-far-")+k1(Y[v2]));return Y1+=x2.attributes.position.count,F1+=x2.index.count,x2.userData.coarse??=M7(x2)||Array.from(x2.index.array),R1+=x2.userData.coarse.length,x2}),d1=new Float32Array(Y1*3),X2=new Int8Array(Y1*3),_2=new Uint16Array(Y1*2),a1=new Uint8Array(Y1),F2=new Uint8Array(Y1),r=new Uint8Array(Y1),w1=new Float32Array(Y1*3),H2=new Uint32Array(F1),C2=new Uint32Array(R1),h2=new Map,b2=0,s2=0,J2=0;Z1.forEach((v2,x2)=>{let j2=x1[x2],i=j2.attributes.position.count,K1=O1(Y[v2]).elements,i1=j2.attributes.position.array,Y2=j2.attributes.normal.array,W2=G[v2],s1=S1(Y[v2]);for(let r1=0,n1=3*b2;r1<i;r1++,n1+=3){let y2=i1[3*r1],m2=i1[3*r1+1],r2=i1[3*r1+2];d1[n1]=K1[0]*y2+K1[4]*m2+K1[8]*r2+K1[12],d1[n1+1]=K1[1]*y2+K1[5]*m2+K1[9]*r2+K1[13],d1[n1+2]=K1[2]*y2+K1[6]*m2+K1[10]*r2+K1[14];let U8=Y2[3*r1],Y8=Y2[3*r1+1],A2=Y2[3*r1+2],B8=K1[0]*U8+K1[4]*Y8+K1[8]*A2,f2=K1[1]*U8+K1[5]*Y8+K1[9]*A2,X8=K1[2]*U8+K1[6]*Y8+K1[10]*A2,j8=127/(Math.hypot(B8,f2,X8)||1);X2[n1]=Math.round(B8*j8),X2[n1+1]=Math.round(f2*j8),X2[n1+2]=Math.round(X8*j8),w1[n1]=W2,w1[n1+1]=s1,w1[n1+2]=1}_2.set(j2.attributes.uv.array,b2*2),a1.set(j2.attributes.kind.array,b2),F2.set(j2.attributes.drop.array,b2),r.set(j2.attributes.ao.array,b2);for(let r1=0;r1<j2.index.count;r1++)H2[s2+r1]=j2.index.array[r1]+b2;for(let r1 of j2.userData.coarse)C2[J2++]=r1+b2;h2.set(v2,{start:b2,count:i,template:j2}),b2+=i,s2+=j2.index.count});let S2=new l1.BufferGeometry;S2.setAttribute("position",new l1.BufferAttribute(d1,3)),S2.setAttribute("normal",new l1.BufferAttribute(X2,3,!0)),S2.setAttribute("uv",new l1.BufferAttribute(_2,2,!0)),S2.setAttribute("kind",new l1.BufferAttribute(a1,1)),S2.setAttribute("drop",new l1.BufferAttribute(F2,1)),S2.setAttribute("ao",new l1.BufferAttribute(r,1)),S2.setAttribute("treeInfo",new l1.BufferAttribute(w1,3)),S2.setIndex(new l1.BufferAttribute(H2,1));let L2=new l1.Mesh(S2,S);L2.renderOrder=x3,L2.layers.enable(3),L2.userData.full=S2.index,L2.userData.coarse=new l1.BufferAttribute(C2,1),S2.computeBoundingSphere();for(let v2 of h2.values())v2.mesh=L2;return{mesh:L2,refs:h2}},c1=()=>{let Z1=new Map;return Y.forEach((E1,Y1)=>{let F1=[Math.floor(E1[1]/d5),Math.floor(E1[2]/d5)].join("/");if(!Z1.has(F1))Z1.set(F1,[]);Z1.get(F1).push(Y1)}),[...Z1.values()]},z1=(Z1,E1)=>{for(let Y1 of s)D.remove(Y1),Y1.geometry.dispose();s=[],_.clear(),v=E1,a=null;for(let{mesh:Y1,refs:F1}of Z1){if(l)Y1.geometry.setIndex(Y1.userData.coarse);D.add(Y1),s.push(Y1);for(let[R1,x1]of F1)_.set(R1,x1)}for(let Y1 of U1)Z2(Y1,!1);for(let Y1 of P)if(H1.has(Y1))e(Y1,H1.get(Y1));else Z2(Y1,!1)};if(x=(Z1,E1=!1)=>{let Y1=++t,F1=c1();if(!E1){z1(F1.map((d1)=>q1(d1,Z1)),Z1);return}let R1=[];a=Z1;let x1=()=>{if(Y1!==t){for(let d1 of R1)d1.mesh.geometry.dispose();return}if(R1.push(q1(F1[R1.length],Z1)),R1.length<F1.length){l5(x1);return}z1(R1,Z1),Q()};l5(x1)},x(h()),B.length)D.add(H7(B,N,S));for(let Z1 of W0)for(let E1 of[0,1]){let Y1=Z1+"-near-"+E1,F1=D1(Y1).clone();F1.setAttribute("treeInfo",new l1.InstancedBufferAttribute(new Float32Array(Math.max(3*U3[2].count,T.count)*3),3));let R1=new l1.InstancedMesh(F1,O,Math.max(3*U3[2].count,T.count));R1.renderOrder=x3,R1.layers.enable(3),R1.count=0,R1.frustumCulled=!1;let x1=new l1.InstancedMesh(F1,j,R1.instanceMatrix.count);x1.instanceMatrix=R1.instanceMatrix,x1.renderOrder=x3-0.01,x1.layers.enable(3),x1.count=0,x1.visible=!1,x1.frustumCulled=!1,R1.userData.pre=x1,D.add(x1,R1),R.set(Y1,R1)}if(q=!0,Q(),K?.(),g1)F(g1);if(z)J1(...z)}).catch((u)=>console.warn("Trees",u));function Z2(u,n){let{mesh:A,start:k,count:f}=_.get(u),g=A.geometry.attributes.kind,d=_.get(u).kinds??=g.array.slice(k,k+f);if(n)g.array.set(d,k);else g.array.fill(9,k,k+f);g.addUpdateRange(k,f),g.needsUpdate=!0}let g1=null,U1=new Set,J=(u)=>{let n=u[1]-g1.x,A=u[2]-g1.z,k=n*g1.dx+A*g1.dz;return k>-(g1.back??g1.r)&&k<g1.length&&Math.abs(n*g1.dz-A*g1.dx)<g1.r+3.4*u[3]};function F(u){if(g1=u,!q)return;for(let n of U1)if(!P.has(n))Z2(n,!0);if(U1=new Set,g1)Y.forEach((n,A)=>{if(J(n)){if(U1.add(A),!P.has(A))Z2(A,!1)}});if(X1=0,z)J1(...z);Q()}let w=(u)=>Math.max(1,Math.round(T.span*Q1[u])),c=1.24;function e(u,n){let{mesh:A,start:k,count:f}=_.get(u),g=A.geometry.attributes.treeInfo,d=n?-n:1;for(let M1=k;M1<k+f;M1++)g.array[3*M1+2]=d;g.addUpdateRange(3*k,3*f),g.needsUpdate=!0}function J1(u,n,A=z?.[2]){if(z=[u.clone(),n,A],!q)return;let{flat:k,radius:f}=T,g=A?Math.sin(A.azimuth):0,d=A?Math.cos(A.azimuth):0,M1=A?Math.sin(A.pitch):1,D1=A?Math.cos(A.pitch):0,q1=A&&!k?(r)=>{let w1=r[1]-u.x,H2=r[2]-u.z;return Math.hypot(w1*d-H2*g,(w1*g+H2*d)*M1-5.5*r[3]*D1)}:(r)=>Math.hypot(r[1]-u.x,r[2]-u.z),c1=12+0.2*n,z1=n*(A?.aspect||1)/2,Z1=n/2,E1=A&&!k?(r)=>{let w1=r[1]-u.x,H2=r[2]-u.z;return Math.max(0,Math.abs(w1*d-H2*g)-z1,Math.abs((w1*g+H2*d)*M1-5.5*r[3]*D1)-Z1)}:()=>0,Y1=T.span*c*y3,F1=k?()=>n<=T.span:(r)=>n<Y1*(P.has(r)?1.5:1.25),R1=A?.aspect||1,x1=A&&!k?(r)=>{let w1=r[1]-u.x,H2=r[2]-u.z;return Math.max(Math.abs(w1*d-H2*g)/R1,Math.abs((w1*g+H2*d)*M1-5.5*r[3]*D1))}:q1,d1=Y.map((r,w1)=>[k?q1(r):x1(r),w1,E1(r)]).filter(([r,w1,H2])=>!U1.has(w1)&&F1(w1)&&(!k||r<f)&&H2<(P.has(w1)?2*c1:c1)).sort((r,w1)=>P.has(w1[1])-P.has(r[1])||r[0]-w1[0]),X2=d1.filter((r)=>r[2]===0);B1=X2.length,d1.length=Math.min(d1.length,3*T.count);let _2=(r)=>(r[1]-u.x)*g+(r[2]-u.z)*d;d1.sort(A&&!k?(r,w1)=>_2(Y[w1[1]])-_2(Y[r[1]]):(r,w1)=>r[0]-w1[0]);let a1=new Set(d1.map(([,r])=>r));if(!k){let r=Math.exp(Math.round(Math.log(n)/n5)*n5),w1=E8.treeShadowSpan.value;if(r!==w1){let H2=(C2)=>[...H1.values()].some((h2)=>C2>h2&&C2<h2*y3);if(E8.treeShadowSpan.value=r,H2(w1)||H2(r))$1++,Q()}}if(Math.abs(n-X1)<X1*0.12&&a1.size===P.size&&[...a1].every((r)=>P.has(r)))return;for(let r of P)if(!a1.has(r)){if(H1.has(r))e(r,0),H1.delete(r);Z2(r,!U1.has(r))}for(let r of R.values())r.count=0,r.visible=!1;let F2=new Set;for(let[r,w1]of d1){let H2=Y[w1],C2=R.get(W0[G[w1]]+"-near-"+k1(H2)),h2=C2.geometry.attributes.treeInfo;if(C2.count>=C2.instanceMatrix.count)continue;let b2=T.detail;if(k){if(!P.has(w1))Z2(w1,!1)}else{let s2=w(w1),J2=P.has(w1)?H1.get(w1):void 0,S2=Math.max(1,Math.floor(n/y3)),L2=J2??s2;if(J2===void 0&&S2<s2&&X1>0)L2=S2,y.add(w1);if(H1.get(w1)!==L2)e(w1,L2),H1.set(w1,L2);b2+=2+L2,N1.set(w1,[C2,C2.count])}C2.visible=!0,F2.add(w1),h2.setXYZ(C2.count,G[w1]+U[w1],S1(H2),b2),h2.needsUpdate=!0,C2.setMatrixAt(C2.count++,O1(H2)),C2.instanceMatrix.needsUpdate=!0}for(let r of P)if(!F2.has(r)&&a1.has(r)){if(H1.has(r))e(r,0),H1.delete(r);Z2(r,!0)}for(let r of R.values())r.userData.pre.count=r.count,r.userData.pre.visible=r.visible;if(L1=X2.filter((r)=>!F2.has(r[1])).length,P=F2,X1=n,$1++,Q(),y.size&&!_1)_1=setTimeout(u1,P1)}let y=new Set,N1=new Map,P1=60,_1=0;function u1(){_1=0;let u=z?.[1];for(let n of y){let A=N1.get(n);if(!P.has(n)||!A||!u){y.delete(n);continue}let k=w(n),f=H1.get(n)??k,g=f>=u?k:Math.min(k,Math.max(f+1,Math.round(f*1.04)));if(g>=k)g=k,y.delete(n);e(n,g),H1.set(n,g);let[d,M1]=A,D1=d.geometry.attributes.treeInfo;D1.setZ(M1,T.detail+2+g),D1.needsUpdate=!0}if(y.size)_1=setTimeout(u1,P1);else $1++;Q()}if(Z8((u,n)=>{T=U3[n.treeDetail]||U3[2],X1=0,E8.treeClumps.value=n.treeDetail>0?1:0;let A=!n.treeDetail;if(x){if(A===v)t++,a=null;else if(A!==a)x(A,!0)}if(z)J1(...z)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:E8,stats:()=>({kept:Y.length,shown:P.size,wanted:B1,hullIn:L1,rising:y.size,fading:H1.size,shadowSpan:E8.treeShadowSpan.value,c:[...H1.values()].sort((u,n)=>u-n)})};return{group:D,update:J1,get version(){return $1},loaded:e1.then(()=>{},()=>{}),coarse(u){if(u===l)return;l=u;for(let n of s)n.geometry.setIndex(u?n.userData.coarse:n.userData.full)},cut(u){if(u!==g1&&(u||g1))F(u)},season(u,n){if(n!==void 0)E8.treeDay.value=n},renderShadow(u,n,A){if(!q)return;let k=A.layers.mask,f=n.background,g=u.autoClear;E8.treeDepth.value=1,A.layers.set(3),n.background=null,u.autoClear=!1,u.render(n,A),E8.treeDepth.value=0,A.layers.mask=k,n.background=f,u.autoClear=g}}}var o5=()=>d2.tier!=="low",N7="2",f3=new Map;function V7($,X){if(!f3.has($))f3.set($,u2($+"facade-layout.json"+i5(X),{tries:3}).catch((Q)=>{throw f3.delete($),Q}));return f3.get($)}var i5=($)=>($?$+"&":"?")+"atlas="+N7;async function I0($,X,Q,N){let L=["colour"+Q,"mask"+Q,...$.includes("tsinghua")?[]:["sky"]],[K,...M]=await Promise.all([V7($,X),...L.map((B)=>C8(()=>J8($+"facade-"+B+".webp"+i5(X),{priority:N}),{tries:3}))]);for(let B of M)B.anisotropy=4;return{textures:M,layout:K}}var s5="orbit-worker.js?v=overview11";async function L0($,X){let Q=globalThis.campusWorkers?.pop()||null;if(!Q&&typeof Worker==="function")Q=new Worker(s5),Q.onerror=(Y)=>{Y.preventDefault?.(),Q.failed=!0};let N=await X,L=N.geometryRevision?"?v="+encodeURIComponent(N.geometryRevision):"",K=$+"campus.bin.gz"+L,M=()=>u2(K,{read:"blob",options:{cache:"reload"},tries:3}),B=M3($+"campus-first.bin.gz"),D=u2(B||K,{read:"blob",fetcher:K8}).then((Y)=>({blob:Y}),(Y)=>({error:Y}));return{catalog:N,geometry:D,appearance:()=>I0($,L,"-preview").then((Y)=>({atlas:Y,full:!1}),()=>I0($,L,"").then((Y)=>({atlas:Y,full:!0}))).catch((Y)=>{return console.warn("Building appearance",$,Y),null}),revision:L,reload:M,full:B?()=>u2(K,{read:"blob",tries:3}):null,worker:Q}}function W7($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function _0($,X,Q,N,L,K,M,B,D=()=>""){let{catalog:V,revision:W}=X,Y=V.models,H=R5($,V,M,K,Q),G=new Uint8Array(Y.length),U=new G1.DataTexture(G,Y.length,1,G1.RedFormat,G1.UnsignedByteType);U.needsUpdate=!0;let O=new G1.TextureLoader,j=()=>d2.tier==="low"?1:4,S=O.load("art/3d/materials-preview.webp",Q);S.anisotropy=j();let I=new G1.DataTexture(Uint8Array.from(Y.flatMap((E)=>[e3[E.id]||0,Math.round(255*W7(D(E.id)))])),Y.length,1,G1.RGFormat);I.needsUpdate=!0;let _=(E)=>Y.flatMap((b)=>b[E]?[...b[E].map((m)=>Math.min(255,Math.round(m*128))),255]:[0,0,0,0]),R=Y.flatMap((E)=>E.roofSw!==void 0?[E.roofSw,0,0,255]:[0,0,0,0]),q=new G1.DataTexture(Uint8Array.from([..._("tone"),..._("roofTone"),...R]),Y.length,3,G1.RGBAFormat);q.needsUpdate=!0;let z=!1,T=!1,s=Y.some((E)=>e3[E.id]),v={...K,...W5,...z5(Y,M),finishes:{value:I},tones:{value:q},masonry:{value:S},masonryReady:{value:0},palette:{value:S},paletteNormal:{value:S},paletteDetail:{value:0},visibility:{value:U},count:{value:Y.length},clipLo:{value:Array.from({length:8},()=>new G1.Vector3)},clipHi:{value:Array.from({length:8},()=>new G1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},a=new Float32Array(Y.length*8),t=new Set(l8.flatMap((E)=>E.replaces||[]));for(let[E,b]of Y.entries())a.set(b.bounds.slice(0,3),E*8),a[E*8+3]=t.has(b.id)?1:0,a.set(b.bounds.slice(3).map((m,V1)=>Math.max(0.01,m-b.bounds[V1])),E*8+4);let x=new G1.DataTexture(a,2,Y.length,G1.RGBAFormat,G1.FloatType);x.needsUpdate=!0,Object.assign(v,{boxTexture:{value:x},facadeCrisp:{value:o5()},faceColour:{value:S},faceMask:{value:S},faceSky:{value:S},faceColourPrev:{value:S},faceMaskPrev:{value:S},faceSwap:{value:1},faceSkyWeight:{value:new G1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:S},faceGutter:{value:2},faceAtlas:{value:new G1.Vector2(1,1)}});let l=new Map;Z8(()=>{v.facadeCrisp.value=o5(),l.clear(),S.anisotropy=j(),S.needsUpdate=!0,Q()});function h(E,b,m){if(Date.now()<(l.get(E)||0))return;l.set(E,1/0),J8(b,{priority:"low",flipY:!0}).then((V1)=>{if(x1){V1.dispose();return}V1.anisotropy=j(),m(V1),Q()},()=>l.set(E,Date.now()+30000))}let P=!1,X1=0;function $1(E){if(E.value>0)return;let b=performance.now();E.value=0.001;let m=(V1)=>{if(x1)return;let j1=Math.min(1,(V1-b)/450);if(E.value=Math.max(0.001,1-(1-j1)*(1-j1)*(1-j1)),Q(),j1<1)requestAnimationFrame(m)};requestAnimationFrame(m)}function B1({textures:[E,b,m],layout:V1}){if(v.faceReady.value){if(v.faceColourPrev.value!==S)v.faceColourPrev.value.dispose(),v.faceMaskPrev.value.dispose();if(v.faceColourPrev.value=v.faceColour.value,v.faceMaskPrev.value=v.faceMask.value,v.faceSky.value!==S)v.faceSky.value.dispose();let j1=performance.now(),b1=[v.faceColour.value,v.faceMask.value];v.faceSwap.value=0;let y1=(Q2)=>{if(x1)return;let h1=Math.min(1,(Q2-j1)/450);if(v.faceSwap.value=1-(1-h1)*(1-h1)*(1-h1),Q(),h1<1)return requestAnimationFrame(y1);if(v.faceColourPrev.value===b1[0]){for(let $2 of b1)$2.dispose();v.faceColourPrev.value=v.faceMaskPrev.value=S}};requestAnimationFrame(y1)}if(v.faceRects.value===S){let j1=new Map(V1.ids.map((Q2,h1)=>[Q2,h1])),b1=new Float32Array(Y.length*20);for(let[Q2,h1]of Y.entries()){let $2=j1.get(h1.id);if($2!==void 0)b1.set(V1.rects.slice($2*20,$2*20+20),Q2*20)}let y1=new G1.DataTexture(b1,5,Y.length,G1.RGBAFormat,G1.FloatType);y1.needsUpdate=!0,v.faceRects.value=y1,v.faceAtlas.value.set(...V1.size),v.faceGutter.value=V1.gutter}v.faceColour.value=E,v.faceMask.value=b,v.faceSky.value=m||S,$1(v.faceReady)}function L1(E,b=!1){let m=E?M.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(b)m.SOLID=1;return new G1.ShaderMaterial({side:G1.DoubleSide,uniforms:v,defines:m,vertexShader:`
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
        ${$8}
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
        }`})}let H1=L1(!0),Q1=L1(!1),k1=L1(!0,!0),S1=L1(!1,!0);B0(Q1),B0(S1);let O1=!1,t1=!1,e1=null;function Z2(){if(t1||x1)return;t1=!0;let E=new G1.BufferGeometry;E.setAttribute("position",new G1.Float32BufferAttribute(new Float32Array(9),3)),E.setAttribute("tint",new G1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),E.setAttribute("owner",new G1.Float32BufferAttribute(new Float32Array(3),1)),E.setAttribute("roofNormal",new G1.Int8BufferAttribute(new Int8Array(12),4,!0));let b=new G1.Group;b.add(new G1.Mesh(E,S1),new G1.Mesh(E,k1));for(let m of b.children)m.frustumCulled=!1;f8(b,()=>{if(E.dispose(),x1)return;O1=!0,U1(),Q()})}let g1=()=>new Set(a1.map((E)=>E.owner));function U1(){if(!O1)return;let E=g1(),b=new Set;for(let b1 of i.keys())b.add(b1);let m=(b1,y1)=>{let Q2=!b.has(b1)&&G[b1]===255,h1=Q2&&!E.has(b1)?S1:Q2?w(b1,y1):Q1;if(!Array.isArray(h1)&&y1.geometry.groups.length)y1.geometry.clearGroups(),y1.geometry.userData.splitKey=null;if(y1.material!==h1){y1.material=h1;let $2=Array.isArray(h1)?Q1:h1;for(let G2 of y1.children)if(G2.material===Q1||G2.material===S1)G2.material=$2}};for(let[b1,y1]of _1)m(b1,y1);let V1=s1?.requested();if(V1!=null&&s1.showing(V1))for(let b1 of s1.meshes())m(V1,b1);let j1=(b1)=>b.has(b1)||E.has(b1);if(e1)for(let[b1,y1]of P1.entries())F(y1,e1[b1],j1);if(r)F(r,null,j1,b.size+E.size)}let J=[k1,H1];function F(E,b,m,V1){let j1=E.geometry,b1=k1,y1=null,Q2=b?b.some(m):V1>0;if(Q2&&!h2.size)b1=H1;else if(Q2){b1=J,y1=[];let h1=($2,G2)=>{let N2=h2.get($2);if(!N2||!N2[1])return;let V2=y1.at(-1);if(V2&&V2[2]===G2&&V2[0]+V2[1]===N2[0])V2[1]+=N2[1];else y1.push([N2[0],N2[1],G2])};if(b)for(let $2 of b)h1($2,m($2)?1:0);else for(let $2 of h2.keys())h1($2,m($2)?1:0)}if(!y1&&!j1.groups.length){E.material=b1;return}if(j1.clearGroups(),y1)for(let[h1,$2,G2]of y1)j1.addGroup(h1,$2,G2);E.material=b1}function w(E,b){let m=a1.slice(0,8).filter((y1)=>y1.owner===E).map((y1)=>y1.box),V1=m.map((y1)=>y1.join(",")).join(";"),j1=b.geometry,b1=b.userData.split;if(b1?.key!==V1){let y1=j1.getAttribute("position").array,Q2=j1.index?.array,h1=Q2?Q2.length:j1.getAttribute("position").count,G2=[],N2=-1,V2=0,l2=(w2)=>{if(N2>=0&&N2<2&&w2>V2)G2.push([V2,w2-V2,N2])};for(let w2=0;w2<h1/3;w2++){let M8=Q2?Q2[w2*3]*3:w2*9,a2=Q2?Q2[w2*3+1]*3:w2*9+3,t2=Q2?Q2[w2*3+2]*3:w2*9+6,v8=!0,e8=!1;for(let D2 of m){let W8=!1,m8=!0;for(let n2=0;n2<3;n2++){let L8=y1[M8+n2],z2=y1[a2+n2],o8=y1[t2+n2];if(L8<D2[n2]-0.01&&z2<D2[n2]-0.01&&o8<D2[n2]-0.01||L8>D2[n2+3]+0.01&&z2>D2[n2+3]+0.01&&o8>D2[n2+3]+0.01)W8=!0;if(!(Math.min(L8,z2,o8)>D2[n2]+0.01&&Math.max(L8,z2,o8)<D2[n2+3]-0.01))m8=!1}if(m8){e8=!0;break}if(!W8)v8=!1}let v1=e8?N2===1?1:2:v8?0:1;if(v1!==N2)l2(w2*3),N2=v1,V2=w2*3}l2(h1);let P8=[];for(let w2 of G2){let M8=w2[2]===0&&w2[1]<3000?[w2[0],w2[1],1]:w2,a2=P8.at(-1);if(a2&&a2[2]===M8[2]&&M8[0]-a2[0]-a2[1]<=(M8[2]===1?3000:0))a2[1]=M8[0]+M8[1]-a2[0];else P8.push([...M8])}b1=b.userData.split={key:V1,groups:P8,materials:b1?.materials||[S1,Q1]}}if(j1.userData.splitKey!==V1||!j1.groups.length){j1.clearGroups();for(let[y1,Q2,h1]of b1.groups)j1.addGroup(y1,Q2,h1);j1.userData.splitKey=V1}return b1.materials}let c=new G1.BufferGeometry;c.setAttribute("position",new G1.Float32BufferAttribute(new Float32Array(9),3)),c.setAttribute("tint",new G1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),c.setAttribute("owner",new G1.Float32BufferAttribute(new Float32Array(3),1));let e=new G1.Mesh(c,H1);e.frustumCulled=!1,$.add(e);let J1,y=null,N1=0,P1=[],_1=new Map,u1=new Map,u=new G1.Vector3,n=new G1.Matrix4,A=new G1.Frustum,k=new G1.Frustum,f=new G1.Frustum,g=new G1.Matrix4,d=new G1.Vector3,M1=new G1.Vector2,D1=Y.map((E)=>new G1.Box3(new G1.Vector3(...E.bounds.slice(0,3)),new G1.Vector3(...E.bounds.slice(3)))),q1=D1.map((E)=>E.getSize(new G1.Vector3).length()),c1=new Map,z1=3,Z1=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),E1=new Set,Y1=[],F1=[],R1=new Set,x1=!1,d1=!1,X2=new Float64Array(Y.length),_2=new Set,a1=[];for(let E=0;E<Y.length;E++){let b=Y[E],m=Math.floor(b.origin[0]/180)+","+Math.floor(b.origin[2]/180);if(!u1.has(m))u1.set(m,[]);u1.get(m).push({index:E,origin:b.origin,count:b.count,offset:b.offset,retint:b.retint,bounds:b.bounds})}function F2(E,b){let m=new G1.BufferGeometry;if(m.setAttribute("position",new G1.BufferAttribute(E.position,3)),m.setAttribute("tint",new G1.BufferAttribute(E.tint,4,!0)),m.setAttribute("owner",new G1.BufferAttribute(E.owner,1)),E.roof)m.setAttribute("roofNormal",new G1.BufferAttribute(E.roof,4,!0));if(E.index)m.setIndex(new G1.BufferAttribute(E.index,1));if(E.box&&E.box[0]<=E.box[3]){let j1=E.box;m.boundingBox=new G1.Box3(new G1.Vector3(j1[0],j1[1],j1[2]),new G1.Vector3(j1[3],j1[4],j1[5])),m.boundingSphere=m.boundingBox.getBoundingSphere(new G1.Sphere)}else b5(m,E.position);let V1=new G1.Mesh(m,b);if(V1.renderOrder=u8,b===H1)V1.layers.enable(2),$.add(V1);else f8(V1,()=>{if(!V1.userData.gone)$.add(V1),Q()});return V1}let r=null,w1=!1;function H2(E,b,m){let V1=new G1.BufferGeometry;V1.setAttribute("position",new G1.BufferAttribute(E.position,3)),V1.setAttribute("tint",new G1.BufferAttribute(E.tint,4,!0)),V1.setAttribute("owner",new G1.BufferAttribute(E.owner,1));let j1=E.position;for(let[y1,[Q2,h1]]of b.entries()){let $2=new G1.BufferGeometry;for(let V2 of["position","tint","owner"])$2.setAttribute(V2,V1.getAttribute(V2));$2.setDrawRange(Q2,h1);let G2=$2.boundingBox=new G1.Box3;if(m&&h1)G2.min.fromArray(m,y1*6),G2.max.fromArray(m,y1*6+3);else for(let V2=Q2;V2<Q2+h1;V2++)G2.expandByPoint(u.set(j1[V2*3],j1[V2*3+1],j1[V2*3+2]));$2.boundingSphere=G2.getBoundingSphere(new G1.Sphere);let N2=new G1.Mesh($2,H1);N2.renderOrder=u8,N2.layers.enable(2),$.add(N2),P1.push(N2)}let b1=[...u1.values()];if(b1.length===b.length)e1=b1.map((y1)=>y1.map((Q2)=>Q2.index));if(m){V1.boundingBox=new G1.Box3;for(let y1 of P1)V1.boundingBox.union(y1.geometry.boundingBox);V1.boundingSphere=V1.boundingBox.getBoundingSphere(new G1.Sphere)}else V1.computeBoundingBox(),V1.computeBoundingSphere();r=new G1.Mesh(V1,H1),r.renderOrder=u8,r.visible=!1,$.add(r);for(let y1 of _2)J2(y1,!0);for(let y1 of new Set(a1.map((Q2)=>Q2.owner)))L2(y1)}let C2=new Map,h2=new Map;function b2(E=(b)=>Y[b].count){h2.clear();let b=0;for(let m of u1.values())for(let V1 of m){let j1=E(V1.index);h2.set(V1.index,[b,j1*3]),b+=j1*3}}b2();function s2(E,b){let[m,V1]=h2.get(b);E.addUpdateRange(m*3,V1*3),E.needsUpdate=!0}function J2(E,b){if(!r)return;let m=r.geometry.getAttribute("position"),V1=m.array,[j1,b1]=h2.get(E);if(b&&!C2.has(E)){if(!b1)return;C2.set(E,V1.slice(j1*3,(j1+b1)*3));for(let y1=j1+1;y1<j1+b1;y1++)V1.copyWithin(y1*3,j1*3,j1*3+3);s2(m,E)}else if(!b&&C2.has(E))V1.set(C2.get(E),j1*3),C2.delete(E),s2(m,E)}let S2=new Map;function L2(E){if(!r)return;let b=r.geometry.getAttribute("position"),m=b.array,V1=S2.get(E);if(V1)V1.idx.forEach((h1,$2)=>m.set(V1.keep.subarray($2*3,$2*3+3),h1*3)),S2.delete(E);let j1=a1.filter((h1)=>h1.owner===E).map((h1)=>h1.box),b1=[],[y1,Q2]=h2.get(E);if(j1.length)for(let h1=y1;h1<y1+Q2;h1+=3){let $2=(m[h1*3]+m[h1*3+3]+m[h1*3+6])/3,G2=(m[h1*3+1]+m[h1*3+4]+m[h1*3+7])/3,N2=(m[h1*3+2]+m[h1*3+5]+m[h1*3+8])/3;if(j1.some((V2)=>$2>V2[0]&&$2<V2[3]&&G2>V2[1]&&G2<V2[4]&&N2>V2[2]&&N2<V2[5]))b1.push(h1,h1+1,h1+2)}if(b1.length){let h1=new Float32Array(b1.length*3);b1.forEach(($2,G2)=>h1.set(m.subarray($2*3,$2*3+3),G2*3));for(let $2=0;$2<b1.length;$2+=3){let G2=b1[$2]*3;for(let N2 of[b1[$2+1],b1[$2+2]])m.set(m.subarray(G2,G2+3),N2*3)}S2.set(E,{idx:b1,keep:h1})}s2(b,E)}let v2=new Set,x2=0,j2=null,i=new Map,K1=[];function i1(E){x2=0,K1.length=0,$.updateMatrixWorld();for(let[b,m]of i){K1.push(D1[b].clone().applyMatrix4($.matrixWorld));let V1=Math.min(1,(E-m.start)/200);if(G[b]=Math.round(m.from+(m.to-m.from)*V1),V1===1){if(i.delete(b),!m.to&&_1.has(b))_1.get(b).visible=!1}}if(U.needsUpdate=!0,U1(),Q.damage)Q.damage(K1);else Q();if(i.size)x2=requestAnimationFrame(i1)}function Y2(E,b,m=0){let V1=b?255:0;if(i.get(E)?.to===V1||!i.has(E)&&G[E]===V1)return;if(m&&!V1){if(i.delete(E),G[E]=0,U.needsUpdate=!0,U1(),m>1)Q();return}if(i.set(E,{from:G[E],to:V1,start:performance.now()}),U1(),!x2)x2=requestAnimationFrame(i1)}function W2(){U1();for(let E of v2){let b=_1.get(E);if(b)b.visible=!s1.showing(E);let m=b||s1.showing(E)?255:0;Y2(E,m!==0)}Q()}let s1=T5(Y,W,(E)=>F2(E,Q1),(E)=>{E.userData.gone=!0,$.remove(E),E.geometry.dispose()},W2);function r1(E){let b=_1.get(E);if(!b)return;b.userData.gone=!0,$.remove(b),b.geometry.dispose();for(let m of b.children)m.geometry.dispose();_1.delete(E),G[E]=0,U.needsUpdate=!0}function n1(){if(!B()||!d1||x1)return;while(E1.size<z1){let E=(V1)=>!_1.has(V1)&&!R1.has(V1)&&!E1.has(V1),b=Y1.find(E)??F1.find(E);if(b===void 0)return;E1.add(b);let m=Y[b];J1.postMessage({key:b,url:M+"models/"+m.file+".bin.gz"+W,roofs:!0,glazing:!0,groups:[[{index:b,origin:m.origin,offset:0,count:m.detail,retint:m.retint}]]})}}function y2(E){if(x1||d1)return;if(++N1>=3){console.error(M+"campus.bin.gz",E),L();return}X.full=null,console.warn("Retrying overview",M,E),setTimeout(()=>{if(x1)return;X.reload().then((b)=>{y={...y,compressed:b},J1.postMessage(y)},(b)=>{console.error(M+"campus.bin.gz",b),L()})},u3(N1))}function m2(){if(X.worker?.failed)X.worker.terminate();J1=X.worker&&!X.worker.failed?X.worker:new Worker(s5),X.worker=null,J1.onmessage=U8,J1.onerror=(E)=>{if(E.preventDefault?.(),J1.terminate(),x1)return;if(++r2>=3){console.error("Geometry worker",M,E.message),L();return}setTimeout(()=>{if(x1)return;if(m2(),E1.clear(),!d1&&y)J1.postMessage(y);else n1();if(Y8&&!A2)$3.then(f2)},u3(r2))}}let r2=0;function U8({data:E}){if(x1)return;if(E.error){if(E.key==="base"){y2(E.error);return}if(E.key==="full"){X8(E.error);return}let b=E.key,m=(c1.get(b)||0)+1;if(c1.set(b,m),R1.add(b),E1.delete(b),m<3)setTimeout(()=>{R1.delete(b),n1()},m*1200);n1();return}if(E.batch){if(E.key==="base")$.remove(e),c.dispose();if(E.key==="full"){j8(E);return}if(E.key==="base"&&E.counts)b2((b)=>E.counts[b]);if(E.key==="base"&&E.ranges)H2(E.batch,E.ranges,E.boxes);else if(E.key==="base"){let b=F2(E.batch,H1);P1.push(b)}else if(Y1.includes(E.key)||F1.includes(E.key)){let b=Y1.includes(E.key),m=F2(E.batch,Q1);if(_1.set(E.key,m),m.visible=b&&!s1.showing(E.key),b)Y2(E.key,!0);let V1=g5(Y[E.key],E.key,M);if(V1){let j1=new G1.Mesh(V1,Q1);j1.renderOrder=u8,m.add(j1)}U1()}Q()}if(E.done){if(E.key==="full")return;if(E.key==="base"){if(!d1)d1=!0,N(),Z2();if(X.full&&!Y8)Y8=!0,$3.then(f2)}else E1.delete(E.key);n1()}}let Y8=!1,A2=!1,B8=0;function f2(){if(x1)return;X.full().then((E)=>{if(!x1)J1.postMessage({key:"full",compressed:E,groups:[...u1.values()],merged:!0})},X8)}function X8(E){if(x1)return;if(++B8<3)setTimeout(f2,u3(B8));else console.warn("Full overview",M,E?.message||E)}function j8({batch:E,ranges:b,boxes:m}){if(x1||!E||A2)return;A2=!0;for(let V1 of P1)$.remove(V1),V1.geometry.dispose();if(P1.length=0,r)$.remove(r),r.geometry.dispose(),r=null;C2.clear(),S2.clear(),b2(),H2(E,b,m),r.visible=w1;for(let V1 of P1)V1.visible=!w1;U1(),Q()}m2(),X.geometry.then(({blob:E,error:b})=>{if(b){console.error("Overview geometry",M,b),L();return}y={key:"base",compressed:E,groups:[...u1.values()],merged:!0},J1.postMessage(y)});let t8=D1.reduce((E,b)=>E.union(b),new G1.Box3),z8=null;function I8(){return z8??=X.appearance().then((E)=>{if(!E||x1)return;if(P){for(let b of E.atlas.textures)b.dispose();return}B1(E.atlas),P=E.full,Q()}),z8}X.geometry=null;let n8=!1;function q2(){if(n8||!j2||x1)return;n8=!0,queueMicrotask(()=>{if(n8=!1,!x1)p8.update(...j2)})}let p8={inView(E){return E.updateMatrixWorld(),A.setFromProjectionMatrix(n.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse)),A.intersectsBox(t8)},requestAppearance:I8,surfaces(){return r?{position:r.geometry.getAttribute("position").array,owner:r.geometry.getAttribute("owner").array,models:Y}:null},setWide(E){if(w1=E,!r||r.visible===E)return;r.visible=E;for(let b of P1)b.visible=!E},shadowPass(E){if(!r)return;if(w1){if(E)r.layers.enable(2);else r.layers.disable(2);return}r.visible=E;for(let b of P1)b.visible=!E;if(E)r.layers.enable(2);else r.layers.disable(2)},update(E,b,m,V1){if(j2=[E,b,m,V1],n.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),A.setFromProjectionMatrix(n),!z8&&A.intersectsBox(t8))q3.then(I8);let j1=m/Math.max(1,b.clientHeight);if(d1&&j1<1.5)H(A);if(u.copy(d).project(E),d.copy(E.position),Math.hypot(u.x,u.y)<2)M1.set(-u.x,-u.y);else M1.set(0,0);if(M1.lengthSq()>0.000001)M1.normalize();g.makeScale(0.5555555555555556,0.5555555555555556,1),g.elements[12]=-M1.x*0.35,g.elements[13]=-M1.y*0.35,k.setFromProjectionMatrix(g.multiply(n));let b1=[],y1=[];for(let v1=0;v1<Y.length;v1++){let D2=Y[v1];if(_2.has(v1)||!k.intersectsBox(D1[v1]))continue;let W8=q1[v1]*b.clientHeight/m,m8=v2.has(v1),n2=D2.id===V1;if(W8<(m8?41:62)&&!n2)continue;u.fromArray(D2.origin).project(E);let L8=Math.hypot(u.x,u.y);if(!A.intersectsBox(D1[v1])){y1.push([W8/(1+0.8*L8)*(1+0.6*Math.max(0,(u.x*M1.x+u.y*M1.y)/Math.max(L8,0.001))),v1]);continue}b1.push([n2?1/0:W8,v1,m8])}b1.sort((v1,D2)=>D2[0]-v1[0]),y1.sort((v1,D2)=>D2[0]-v1[0]);let{triangleBudget:Q2,nearModels:h1,textureSize:$2}=P2(),G2=$2>=1024;Y1=[];let N2=0;if(Z1)b1.length=y1.length=0;for(let v1 of[!0,!1])for(let[D2,W8,m8]of b1){if(m8!==v1&&D2!==1/0||Y1.includes(W8))continue;if(Y1.length&&(N2+Y[W8].detail>Q2||Y1.length>=h1))continue;Y1.push(W8),N2+=Y[W8].detail}F1=[];let V2=0;for(let[,v1]of y1){if(F1.length>=h1/2||V2+Y[v1].detail>Q2*0.5)break;F1.push(v1),V2+=Y[v1].detail}let l2=new Set(Y1);if(v2=l2,G2&&d1&&!P&&Date.now()>=X1)X1=1/0,H3.then(()=>I0(M,W,"","low")).then((v1)=>{if(x1)return;B1(v1),P=!0,Q()}).catch(()=>{X1=Date.now()+30000});if(d1&&!T)T=!0,H3.then(()=>{if(x1)return;let v1=V5();if(v1.albedo!=="materials-preview")h(v1.albedo,"art/3d/"+v1.albedo+".webp",(D2)=>{v.palette.value=D2});if(v1.normal)h(v1.normal,"art/3d/"+v1.normal+".webp",(D2)=>{v.paletteNormal.value=D2,$1(v.paletteDetail)})});if(d1&&s&&!v.masonryReady.value&&!z)z=!0,H3.then(()=>z3("campus-masonry")).then((v1)=>{if(x1)return;v.masonry.value=v1,$1(v.masonryReady),Q()}).catch(()=>{}).finally(()=>{z=!1});let P8=null,w2=1/0;if(j1<0.125)for(let v1 of Y1){if(!Y[v1].parts)continue;u.fromArray(Y[v1].origin).project(E);let D2=Y[v1].id===V1?0:Math.hypot(u.x,u.y)*(s1.showing(v1)?0.8:1);if(D2<0.9&&D2<w2)w2=D2,P8=v1}s1.update(P8);let M8=performance.now(),a2=new Set(F1);for(let v1 of Y1)X2[v1]=M8;let t2=[..._1.keys()].filter((v1)=>!l2.has(v1)&&!i.has(v1)).sort((v1,D2)=>a2.has(D2)-a2.has(v1)||X2[D2]-X2[v1]),v8=0,e8=Q2*(d2.tier==="low"?0.6:1);for(let v1 of t2)if((v8+=Y[v1].detail)>e8)r1(v1);g.makeScale(0.7407407407407407,0.7407407407407407,1),f.setFromProjectionMatrix(g.multiply(n));for(let[v1,D2]of _1){let W8=l2.has(v1)||A.intersectsBox(D1[v1])?0:f.intersectsBox(D1[v1])?2:1;Y2(v1,l2.has(v1),W8),D2.visible=(l2.has(v1)||G[v1]>0)&&!s1.showing(v1)}n1()},inspect(E){let b=Y.findIndex((m)=>m.id===E);return{index:b,replaced:_2.has(b),mask:G[b],near:_1.has(b),nearVisible:_1.get(b)?.visible,parts:s1.showing(b),partMeshes:s1.meshes().length,desired:Y1.includes(b),ahead:F1.includes(b),pending:[...E1]}},debugLevel(E){for(let[b,m]of _1)G[b]=E===null?v2.has(b)?255:0:E,m.visible=G[b]>0&&!s1.showing(b);i.clear(),U.needsUpdate=!0,U1(),Q()},streaming(){let E=(b)=>[...b].map((m)=>Y[m].id);return{atlas:P?"full":v.faceReady.value>0?"preview":"none",desired:E(Y1),ahead:E(F1),near:E(_1.keys()),pending:E(E1),failed:E(R1),triangles:Y1.reduce((b,m)=>b+Y[m].detail,0),inView:Y.map((b,m)=>[b.id,k.intersectsBox(D1[m]),A.intersectsBox(D1[m]),Math.round(q1[m]*j2[1].clientHeight/j2[2]),b.detail,G[m],_2.has(m),b.file,b.bounds.map((V1)=>Math.round(V1))]).filter((b)=>b[2]).map((b)=>b.join("|"))}},replace(E,b){let m=Y.findIndex((V1)=>V1.id===E);if(m<0)return!1;if(b){if(_2.add(m),i.delete(m),Y1=Y1.filter((V1)=>V1!==m),v2.delete(m),r1(m),G[m]=255,s1.showing(m)||s1.requested()===m)s1.update(null);J2(m,!0)}else _2.delete(m),G[m]=0,J2(m,!1);return U.needsUpdate=!0,U1(),Q(),q2(),!0},clip(E,b,m){let V1=Y.findIndex((j1)=>j1.id===E);if(V1<0)return!1;if(a1=a1.filter((j1)=>j1.owner!==V1||!b.includes(j1.box)),m)for(let j1 of b)a1.push({owner:V1,box:j1});if(a1.length>8)console.warn("Too many clip boxes",a1.length);return a1.slice(0,8).forEach((j1,b1)=>{v.clipLo.value[b1].fromArray(j1.box,0),v.clipHi.value[b1].fromArray(j1.box,3),v.clipOwner.value[b1]=j1.owner}),v.clipCount.value=Math.min(8,a1.length),L2(V1),U1(),Q(),!0},pick(E){let b=E.intersectObjects([..._1.values()].filter((m)=>m.visible).concat(s1.meshes(),P1),!1);for(let m of b){let V1=m.object.geometry.getAttribute("owner").getX(m.face.a);if((m.object===r||P1.includes(m.object))&&G[V1])continue;return{id:Y[V1].id,distance:m.distance}}}};return p8}function r5($,X,Q,N,L){let K=Math.ceil(2*N/1.5),M=X-N,B=Q-N,D=new Float32Array(K*K).fill(-1e4),V=new Float32Array(K*K).fill(-1e4),W=new Float32Array(K*K).fill(1e4),Y=(G,U)=>[Math.floor((G-M)/1.5),Math.floor((U-B)/1.5)],H=(G,U,O,j,S,I)=>{let[_,R]=Y(G,U),[q,z]=Y(O,j);for(let T=Math.max(0,R);T<=Math.min(K-1,z);T++)for(let s=Math.max(0,_);s<=Math.min(K-1,q);s++){if(I&&!I(M+(s+0.5)*1.5,B+(T+0.5)*1.5))continue;let v=T*K+s;if(S>D[v])D[v]=S}};for(let{position:G,owner:U,models:O}of $.meshes){let j=new Uint8Array(O.length);O.forEach((S,I)=>{if(L.has(S.id))j[I]=1});for(let S=0;S+8<G.length;S+=9){let I=G[S],_=G[S+2],R=G[S+3],q=G[S+5],z=G[S+6],T=G[S+8],s=Math.min(I,R,z),v=Math.max(I,R,z),a=Math.min(_,q,T),t=Math.max(_,q,T);if(v<M||s>M+K*1.5||t<B||a>B+K*1.5)continue;if(j[U[S/3]])continue;let x=(R-I)*(T-_)-(z-I)*(q-_);if(Math.abs(x)<0.0001)continue;let l=Math.max(G[S+1],G[S+4],G[S+7]);if(v-s<1.5&&t-a<1.5){H(s,a,v,t,l);continue}let h=Math.sign(x);H(s,a,v,t,l,(P,X1)=>h*((R-I)*(X1-_)-(P-I)*(q-_))>=-0.6&&h*((z-R)*(X1-q)-(P-R)*(T-q))>=-0.6&&h*((I-z)*(X1-T)-(P-z)*(_-T))>=-0.6)}}for(let{id:G,bounds:U}of $.boxes||[]){if(L.has(G))continue;let O=(U[3]-U[0])*0.08,j=(U[5]-U[2])*0.08;H(U[0]+O,U[2]+j,U[3]-O,U[5]-j,U[4])}for(let[G,U,O,j,S]of $.trees||[]){if(Math.abs(G-X)>N+S||Math.abs(U-Q)>N+S)continue;let[I,_]=Y(G-S,U-S),[R,q]=Y(G+S,U+S);for(let z=Math.max(0,_);z<=Math.min(K-1,q);z++)for(let T=Math.max(0,I);T<=Math.min(K-1,R);T++){let s=M+(T+0.5)*1.5-G,v=B+(z+0.5)*1.5-U;if(s*s+v*v>S*S)continue;let a=z*K+T;V[a]=Math.max(V[a],O),W[a]=Math.min(W[a],j)}}return{n:K,x0:M,z0:B,solid:D,crown:V,crownLow:W}}function I3($,X,Q,N,L=!0,K=null){let M=Math.PI/180,B=Math.cos(N*M),D=[Math.sin(Q*M)*B,Math.sin(N*M),Math.cos(Q*M)*B],[V,W,Y,H,G,U]=X,O=Math.max(1,G-W),j=[],S=(x,l,h,P,X1,$1)=>{let B1=x*D[0]+l*D[2];if(B1<0.12)return;for(let L1=0;L1<5;L1++)for(let[H1,Q1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let k1=(L1+0.5)/5,S1=Math.min(1.5,O*0.3);j.push([h+(X1-h)*k1+x*0.6,W+S1+(O-S1)*H1*0.9,P+($1-P)*k1+l*0.6,B1*Q1])}};S(0,1,V,U,H,U),S(0,-1,V,Y,H,Y),S(1,0,H,Y,H,U),S(-1,0,V,Y,V,U);for(let x=0;x<3;x++)for(let l=0;l<3;l++)j.push([V+(H-V)*(x+0.5)/3,G+0.3,Y+(U-Y)*(l+0.5)/3,0.35]);if(K)for(let x of[-3,0,3])for(let l of[1.2,3.5,Math.min(O,8)]){let h=K[0]+D[2]*x+D[0]*0.8,P=K[1]-D[0]*x+D[2]*0.8;j.push([h,W+l,P,3])}let{n:I,x0:_,z0:R,solid:q,crown:z,crownLow:T}=$,s=-1e4;for(let x=0;x<q.length;x++){if(q[x]>s)s=q[x];if(z[x]>s)s=z[x]}let v=1.0499999999999998/Math.max(0.2,Math.hypot(D[0],D[2])),a=0,t=0;for(let[x,l,h,P]of j){let X1=0;for(let $1=v;;$1+=v){let B1=x+D[0]*$1,L1=l+D[1]*$1,H1=h+D[2]*$1;if(L1>s)break;let Q1=Math.floor((B1-_)/1.5),k1=Math.floor((H1-R)/1.5);if(Q1<0||k1<0||Q1>=I||k1>=I)break;let S1=k1*I+Q1;if(L1<q[S1]+2){X1=1;break}if(L&&L1<z[S1]&&L1>T[S1]){if(X1+=0.3,X1>=1){X1=1;break}}}a+=X1*P,t+=P}return t?a/t:0}var h3=35,p3=20,A0=14,E0=24;function a5($,X,Q,N,{turn:L=!0,maxPitch:K=h3,turnLimit:M=45,trees:B=!0,entrance:D=null}={}){let V=L?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((H)=>Math.abs(H)<=M):[0],W=[N];for(let H=Math.ceil((N+1)/5)*5;H<=K;H+=5)W.push(H);let Y={azimuth:Q,pitch:N,hidden:I3($,X,Q,N,B,D),cost:0};if(Y.cost=Y.hidden,Y.hidden<0.08)return Y;for(let H of V)for(let G of W){if(!H&&G===N)continue;let U=I3($,X,Q+H,G,B,D),O=U+0.0045*Math.abs(H)+0.006*(G-N);if(O<Y.cost)Y={azimuth:Q+H,pitch:G,hidden:U,cost:O}}return Y}function t5($,X,Q,{entrance:N=null,aspect:L=1,free:K=1,shift:M=0,low:B=0.22,extent:D=0,least:V=22,wall:W=0,roof:Y=1,over:H=Y}={}){let G=X*Math.PI/180,U=Q*Math.PI/180,O=Math.sin(G),j=Math.cos(G),S=Math.cos(G),I=-Math.sin(G),_=($[0]+$[3])/2,R=($[2]+$[5])/2,q=($[3]-$[0])/2,z=($[5]-$[2])/2,T=_,s=R;if(N)[T,s]=N;else if(Math.max(q,z)>10.5){let t1=0.92*Math.min(Math.abs(O)>0.001?q/Math.abs(O):1e9,Math.abs(j)>0.001?z/Math.abs(j):1e9);T=_+O*t1,s=R+j*t1}let v=0,a=0,t=0;for(let t1 of[$[0],$[3]])for(let e1 of[$[2],$[5]])for(let Z2 of[$[1],$[4]]){let g1=t1-T,U1=e1-s,J=g1*S+U1*I;v=Math.min(v,J),a=Math.max(a,J),t=Math.max(t,-(g1*O+U1*j)*Math.sin(U)+(Z2-$[1])*Math.cos(U))}let l=1.08*Math.min(a-v,N?90:1e9)/Math.max(L,0.8),h=t/((0.47+B)*K),P=D||Math.max(V,l,Math.min(h,1.5*Math.max(l,40)*Math.max(1,0.75/K))),X1=(W||$[4]-$[1])*Math.cos(U),$1=Math.max(0,t-X1),B1=M-B*K,L1=(t1)=>Math.max(0,(0.5-B1)*t1-X1)/t1,Q1=[((t1)=>Math.min($1/t1,L1(t1)))(P),L1(P)];if(Q1[0]>H){if(P=Math.max(V,Math.min(P,X1/Math.max(0.05,0.5-B1-Y))),L1(P)>Y)B1=Math.min(M+0.08,0.5-Y-X1/P)}let k1=P*L,S1=Math.max(-k1/6,Math.min(k1/6,(v+a)/2)),O1=-B1*P/Math.max(0.2,Math.sin(U));return{target:[T-O*O1+S*S1,$[1],s-j*O1+I*S1],extent:P,entrance:[T,s],width:a-v,roof:[...Q1,L1(P)]}}import*as O2 from"three";var e5={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},L3=48,a8=0.9,m3=1.12,G7=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],$6=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],D7=[0.25,0.2,0.06,0.24,0.28,0.1],P0={...A1,bikeExtras:{value:1},bikeScale:{value:0.05}},U7=`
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
${$8}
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
}`;function L7(){let $=[],X=[],Q=[],N=[];function L(G,U,O,j,S,I,_){let R=[G,U,O,j];for(let q of[0,1,2,0,2,3])$.push(...R[q]),X.push(...S),N.push(I),Q.push(..._?_[q]:[0,0])}L([-a8,0,0],[a8,0,0],[a8,m3,0],[-a8,m3,0],[0,0,1],0,[[-a8,0],[a8,0],[a8,m3],[-a8,m3]]);let K=0.31,M=1.01;L([K-0.02,M,-0.28],[K+0.02,M,-0.28],[K+0.02,M,0.28],[K-0.02,M,0.28],[0,1,0],1),L([K+0.02,M-0.025,-0.28],[K+0.02,M-0.025,0.28],[K+0.02,M+0.005,0.28],[K+0.02,M+0.005,-0.28],[1,0,0],1),L([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let B=0.47,D=0.79,V=0.8,W=0.99,Y=0.17;L([B,V,-Y],[D,V,-Y],[D,W,-Y],[B,W,-Y],[0,0,-1],3),L([D,V,Y],[B,V,Y],[B,W,Y],[D,W,Y],[0,0,1],3),L([D,V,-Y],[D,V,Y],[D,W,Y],[D,W,-Y],[1,0,0],3),L([B,V,Y],[B,V,-Y],[B,W,-Y],[B,W,Y],[-1,0,0],3),L([B,V,-Y],[B,V,Y],[D,V,Y],[D,V,-Y],[0,1,0],3);let H=new O2.InstancedBufferGeometry;return H.setAttribute("position",new O2.Float32BufferAttribute($,3)),H.setAttribute("normal",new O2.Float32BufferAttribute(X,3)),H.setAttribute("uv",new O2.Float32BufferAttribute(Q,2)),H.setAttribute("part",new O2.Float32BufferAttribute(N,1)),H}function _7($,X){let Q=[],N=[],L=[],K=[0.3,0.72,0.74],M=[0.17,0.55,0.47];for(let[D,V,W,Y,H,G]of $){let U=-Y,O=W,j=X(D,V),_=(t,x,l)=>[D+W*t+U*x,j+l,V+Y*t+O*x],R=(t)=>2.3+0.55*Math.cos(Math.PI*t/G),q=(t,x,l,h)=>{let P=[x[0]-t[0],x[1]-t[1],x[2]-t[2]],X1=[l[0]-t[0],l[1]-t[1],l[2]-t[2]],$1=[P[1]*X1[2]-P[2]*X1[1],P[2]*X1[0]-P[0]*X1[2],P[0]*X1[1]-P[1]*X1[0]],B1=Math.hypot(...$1)||1;if($1[1]<0)$1.forEach((L1,H1)=>$1[H1]=-$1[H1]);for(let L1 of[t,x,l])Q.push(...L1),N.push(...h),L.push($1[0]/B1,$1[1]/B1,$1[2]/B1)},z=(t,x,l,h,P)=>{q(t,x,l,P),q(t,l,h,P)},T=H/2,s=6,v=[...Array(7)].map((t,x)=>-G/2+G*x/6);for(let t=0;t<6;t++){let[x,l]=[v[t],v[t+1]];z(_(-T,x,R(x)),_(T,x,R(x)),_(T,l,R(l)),_(-T,l,R(l)),K)}let a=Math.max(2,Math.round(H/3.6));for(let t=0;t<=a;t++){let x=-T+0.15+(H-0.3)*t/a;for(let l of[-1,1]){let h=l*(G/2-0.25);z(_(x-0.045,h,0),_(x+0.045,h,0),_(x+0.045,h,R(h)),_(x-0.045,h,R(h)),M),z(_(x,h-0.045,0),_(x,h+0.045,0),_(x,h+0.045,R(h)),_(x,h-0.045,R(h)),M)}for(let l=0;l<6;l++){let[h,P]=[v[l],v[l+1]];z(_(x-0.04,h,R(h)-0.12),_(x+0.04,h,R(h)-0.12),_(x+0.04,P,R(P)-0.12),_(x-0.04,P,R(P)-0.12),M)}}for(let t of[-1,1]){let x=t*(G/2-0.25);z(_(-T,x,R(x)-0.2),_(T,x,R(x)-0.2),_(T,x,R(x)-0.02),_(-T,x,R(x)-0.02),M)}}let B=new O2.BufferGeometry;return B.setAttribute("position",new O2.Float32BufferAttribute(Q,3)),B.setAttribute("color",new O2.Float32BufferAttribute(N,3)),B.setAttribute("normal",new O2.Float32BufferAttribute(L,3)),B.computeBoundingSphere(),B}var A7=()=>new O2.ShaderMaterial({uniforms:A1,vertexColors:!0,side:O2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${$8}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function c3($){let X=Math.sin($*12.9898)*43758.5453;return X-Math.floor(X)}function J6($,X,Q,N){let L=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",K=new O2.Group;K.name="street-life",$.add(K);let M=null,B=!1,D=null,V=null,W=null,Y=null,H=!1,G=null,U="",O=()=>L?null:e5[d2.tier];function j(){if(B||M||!O())return;B=!0,fetch("art/environment/street-life.json").then((q)=>{if(!q.ok)throw Error("street-life");return q.json()}).then((q)=>{if(M=q,S(),G)R(...G)}).catch((q)=>{B=!1,console.warn("Street life",q)})}function S(){let q=[],z=[],T=[],s=[],v=[];for(let[h,P,X1,$1,B1,L1,H1,Q1,k1]of M.rows){let S1=D7[L1]??0.25;for(let O1=0;O1<B1;O1++){let t1=c3(Q1*31.7+O1*7.13+h*0.01);if(t1>H1)continue;let e1=c3(t1*91.3+O1),Z2=c3(e1*57.1+Q1),g1=h+X1*O1*M.pitch+(Z2-0.5)*0.08,U1=P+$1*O1*M.pitch,J=k1+(e1-0.5)*0.32+(Z2<0.08?Math.PI:0),F=(e1-0.5)*0.24,w=g1+Math.cos(k1)*F,c=U1+Math.sin(k1)*F;q.push(w),z.push(c),T.push(Q(w,c)),s.push(J);let e=c3(Q1*3.1+Math.floor(O1/6)*17.7),J1=e<S1,y=J1?G7[Math.floor(e/S1*3)%3]:$6[Math.floor(e1*$6.length*0.999)];v.push(Math.round(y[0]*255),Math.round(y[1]*255),Math.round(y[2]*255),J1||e1>0.62?255:0)}}D={px:Float32Array.from(q),pz:Float32Array.from(z),py:Float32Array.from(T),yaw:Float32Array.from(s),colour:Uint8Array.from(v),count:q.length},V=new Map;for(let h=0;h<D.count;h++){let P=Math.floor(D.px[h]/L3)+","+Math.floor(D.pz[h]/L3);if(!V.has(P))V.set(P,[]);V.get(P).push(h)}let a=L7(),t=e5.high.count,x=new O2.InstancedBufferAttribute(new Float32Array(t*4),4),l=new O2.InstancedBufferAttribute(new Uint8Array(t*4),4,!0);if(x.setUsage(O2.DynamicDrawUsage),l.setUsage(O2.DynamicDrawUsage),a.setAttribute("iPose",x),a.setAttribute("iColor",l),a.instanceCount=0,W=new O2.Mesh(a,new O2.ShaderMaterial({uniforms:P0,vertexShader:U7,fragmentShader:I7,side:O2.DoubleSide})),W.frustumCulled=!1,W.visible=!1,K.add(W),M.sheds.length)Y=new O2.Mesh(_7(M.sheds,Q),A7()),Y.layers.enable(2),K.add(Y);_()}function I(q){if(!M||H===q)return;H=q;for(let z of M.hide)for(let T of X)if(T.architecture?.replace(z,q))break}function _(){let q=O();if(Y)Y.visible=!!q;if(I(!!q),!q&&W)W.visible=!1;U="",N()}function R(q,z){G=[q.clone(),z];let T=O();if(!T){if(W?.visible)W.visible=!1,N();return}if(!M){j();return}let s=z/Math.max(320,innerHeight);if(P0.bikeScale.value=s,z>T.span||s>0.12){if(W.visible)W.visible=!1,N();return}P0.bikeExtras.value=T.extras&&z<260?1:0;let v=z*1.35+20,a=v*0.2,t=[Math.round(q.x/a),Math.round(q.z/a),Math.round(Math.log2(z)*4),T.count].join("/");if(t===U){if(!W.visible)W.visible=!0,N();return}U=t;let x=[],l=Math.floor((q.x-v)/L3),h=Math.floor((q.x+v)/L3),P=Math.floor((q.z-v)/L3),X1=Math.floor((q.z+v)/L3);for(let Q1=l;Q1<=h;Q1++)for(let k1=P;k1<=X1;k1++){let S1=V.get(Q1+","+k1);if(!S1)continue;for(let O1 of S1){let t1=Math.hypot(D.px[O1]-q.x,D.pz[O1]-q.z);if(t1<v)x.push(t1,O1)}}let $1=[];for(let Q1=0;Q1<x.length;Q1+=2)$1.push(Q1);if($1.length>T.count)$1=$1.sort((Q1,k1)=>x[Q1]-x[k1]).slice(0,T.count);let B1=W.geometry,L1=B1.attributes.iPose,H1=B1.attributes.iColor;$1.forEach((Q1,k1)=>{let S1=x[Q1+1];L1.array.set([D.px[S1],D.py[S1],D.pz[S1],D.yaw[S1]],k1*4),H1.array.set(D.colour.subarray(S1*4,S1*4+4),k1*4)}),B1.instanceCount=$1.length,L1.clearUpdateRanges(),H1.clearUpdateRanges(),L1.addUpdateRange(0,$1.length*4),H1.addUpdateRange(0,$1.length*4),L1.needsUpdate=H1.needsUpdate=!0,W.visible=$1.length>0,N()}return Z8(()=>{if(M)_();else j();if(G)R(...G)}),j(),{group:K,update:R,stats:()=>({loaded:!!M,bikes:D?.count||0,shown:W?.visible?W.geometry.instanceCount:0,sheds:M?.sheds.length||0})}}async function b9($,X,Q,N){let L=()=>$.isConnected,K=(Z)=>$.querySelector("#"+Z),M=K("orbit-status"),B=K("view"),D=K("view")?.querySelector(".sky-wash"),V=K("orbit-canvas"),W=K("place"),Y=o1.MathUtils.clamp,H=o1.MathUtils.degToRad,G=o1.MathUtils.radToDeg,U={clientWidth:0,clientHeight:0};function O(){U.clientWidth=B.clientWidth,U.clientHeight=B.clientHeight}O();let j=new URLSearchParams(location.search).get("pixel")==="1",S=window.CAMPUS,I=new Map([...window.PKU_BUILDINGS,...S.landscapes,...S.places].map((Z)=>[Z.id,Z])),_=new o1.Raycaster,R=new o1.Vector2,q;function z(Z){Q?.(!1,Z)}let T=(Z)=>C8(Z,{tries:2,onRetry:(C,p)=>console.warn("Retrying map data",p,C?.message||C)}),s=u2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:K8}),v=[L0("art/3d/",s),T(()=>$0()),u2("data/heritage-trees.json",{fetcher:K8}),u2("data/map-names.json",{fetcher:K8}),T(()=>$0("art/tsinghua/")),L0("art/tsinghua/",A3("catalog")),A3("places"),u2("art/environment/scene.json?v=20261203s",{fetcher:K8}),u2("art/environment/water-tiles.json",{fetcher:K8}),T(()=>_5())],a=0,[t,x,l,h,P,X1,$1,B1,L1,H1]=await Promise.all(v.map((Z)=>Z.then((C)=>{return N?.(30+Math.round(36*++a/v.length),"正在载入地形与道路"),C})));Promise.all([t.geometry,X1.geometry]).then(r0);let Q1=t.catalog,k1=X1.catalog,S1=(Z,C)=>Z>=x.info.bounds[0]&&C>=x.info.bounds[1]&&Z<=x.info.bounds[2]&&C<=x.info.bounds[3],O1={...x,info:{...x.info,labels:[...x.info.labels,...P.info.labels]},height:(Z,C)=>S1(Z,C)?x.height(Z,C):P.height(Z,C),set:(Z,C)=>{x.set(Z,C),P.set(Z,C)}};for(let Z of $1)if(!I.has(Z.id))I.set(Z.id,{...Z,campus:"thu"});for(let Z of h){let C=I.get(Z.id);I.set(Z.id,{...C,...Z,name:Z.guide?Z.name:C?.name||Z.name,aliases:[...new Set([...Z.aliases||[],Z.name,C?.name].filter(Boolean))]})}M6(I),I.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let t1={...B6,...Y6(Q1)};Q1.models=Q1.models.filter((Z)=>!t1[Z.id]);for(let Z of Object.keys(t1))I.delete(Z);for(let[Z,C]of[[Q1,x],[k1,P]])for(let p of Z.models){let W1=C.info.offsets[p.id]??C.height(p.origin[0],p.origin[2]);p.origin[1]+=W1,p.bounds[1]+=W1,p.bounds[4]+=W1}try{q=await C8(()=>new o1.WebGLRenderer({canvas:V,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Z){throw Object.assign(Error("WebGL initialization failed",{cause:Z}),{code:"graphics"})}Q6(q.getContext());let e1=j&&new URLSearchParams(location.search).get("bake")==="1";if(e1)for(let Z of V3)Object.assign(P2(Z),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(e1)d3("high","override");q.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let Z2=new o1.WebGLRenderTarget(1,1);t0((Z)=>{let C=q.getRenderTarget();q.setRenderTarget(Z2);try{return q.compileAsync(Z,U1,g1)}finally{q.setRenderTarget(C)}});let g1=new o1.Scene;g1.background=new o1.Color(15197654);let U1=new o1.OrthographicCamera(-100,100,100,-100,0.1,1e4),J=new K0(U1,V);function F(Z){J.mouseButtons.LEFT=Z?o1.MOUSE.ROTATE:o1.MOUSE.PAN,J.mouseButtons.RIGHT=o1.MOUSE.ROTATE,K("pan-mode").setAttribute("aria-pressed",String(!Z)),K("rotate-mode").setAttribute("aria-pressed",String(Z));let C=j?"拖动平移":Z?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",p=j?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";B.setAttribute("aria-label",(j?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?p:C+"。滚轮缩放。")),$.querySelector(".hint").textContent=C+"　/　滚轮缩放　/　点击建筑定位"}K("pan-mode").onclick=()=>F(!1),K("rotate-mode").onclick=()=>F(!0),F(!1),J.minPolarAngle=H(25),J.maxPolarAngle=H(70),J.screenSpacePanning=!1,J.enableDamping=!1,J.rotateSpeed=0.65,J.zoomSpeed=1.05,J.zoomToCursor=!0;let w=new Map([...Q1.models,...k1.models].map((Z)=>[Z.id,Z]));for(let Z of I.values()){let C=Z.members?.map((p)=>w.get(p)).filter(Boolean);if(C?.length)Z.bounds=[0,1,2].map((p)=>Math.min(...C.map((W1)=>W1.bounds[p]))).concat([3,4,5].map((p)=>Math.max(...C.map((W1)=>W1.bounds[p]))))}for(let Z of Q1.models)if(!I.has(Z.id))I.set(Z.id,{id:Z.id,name:"未命名建筑 "+Z.id.split("/").pop(),district:"未命名建筑"});let c=new Intl.Collator("zh-CN",{numeric:!0}),e=new Set(S.places.map((Z)=>Z.id)),J1=new Map;for(let Z of[...I.values()].sort((C,p)=>c.compare(C.name,p.name))){let C=e.has(Z.id)?"校园地标":Z.district||"建筑";if(!J1.has(C)){let p=document.createElement("optgroup");p.label=C,J1.set(C,p)}J1.get(C).append(new Option(Z.name,Z.id))}if(J1.has("校园地标"))W.append(J1.get("校园地标"));for(let[Z,C]of J1)if(Z!=="校园地标")W.append(C);let y=!1,N1=null,P1=0,_1,u1,u="",n=!1,A,k,f,g,d,M1,D1=K("place-card"),q1=(Z,C)=>[39.992-C/111034.48,116.304+Z/85403.82];function c1(Z){let C=I.get(Z),p=w.get(Z);if(p)return[p.origin[0],p.origin[2]];if(C?.bounds)return[(C.bounds[0]+C.bounds[3])/2,(C.bounds[2]+C.bounds[5])/2];if(C?.point)return C.point;let W1=_2.anchor(C);return[W1.x,W1.z]}function z1(Z){let C=I.get(Z);if(!C){D1.hidden=!0;return}let p=C.campus==="thu"||(C.district||"").startsWith("清华")?"清华大学":"北京大学",W1=e.has(C.id)?"校园地标":C.district||"建筑";K("place-kicker").textContent=W1.includes("清华")||W1.includes("北大")||W1==="校园地标"?W1+" · "+p:p+" · "+W1,K("place-name").textContent=C.name;let I1=N6(C.name,C.aliases),C1=C.heightNote?"高度 "+C.heightNote:I1.length?"又称 "+I1.join(" · "):"",T1=K("place-note");T1.textContent=C1,T1.hidden=!C1;let[E2,k2]=q1(...c1(Z));D1.dataset.coords=E2.toFixed(5)+", "+k2.toFixed(5);let B2=K("place-copy");B2.lastChild.textContent="复制坐标",B2.title=D1.dataset.coords,D1.hidden=!1}function Z1(Z){if(Z===u&&D1.hidden===!Z)return;if(u=Z,W.value=Z,z1(Z),Z)Y1(Z)}function E1(){try{let Z=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(Z)?Z.filter((C)=>typeof C==="string"):[]}catch{return[]}}function Y1(Z){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([Z,...E1().filter((C)=>C!==Z)].slice(0,5)))}catch{}}K("place-close").onclick=()=>{Z1(""),i(),J2(),clearTimeout(u1),u1=setTimeout(j2,100)},K("place-locate").onclick=()=>{if(u)A2(u)},K("place-sun").onclick=()=>{let Z=K("env-button");if(Z.getAttribute("aria-expanded")!=="true")Z.click()},K("place-copy").onclick=async()=>{let Z=K("place-copy"),C=Z.lastChild;try{await navigator.clipboard.writeText(D1.dataset.coords),C.textContent="已复制"}catch{C.textContent=D1.dataset.coords}clearTimeout(Z._reset),Z._reset=setTimeout(()=>{C.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(D1.hidden?0:D1.offsetHeight)+"px")}).observe(D1);let F1=new o1.Group;g1.add(F1);let R1=p0(q),x1=U0(g1,[...x.info.trees,...P.info.trees,...B1.extraTrees||[],...B1.streetTrees||[],...B1.avenueTrees||[]],J2,O1.height,B1.forms,()=>d1.invalidate(),d2.tier==="low"?new Set(B1.streetTrees||[]):new Set,B1.hedges||[]),d1=M5(g1,q,x1,B1,O1.height,J2,()=>{clearTimeout(u1),u1=setTimeout(j2,180)},K,L),X2={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Z)=>g?.top(Z)},_2=E5(I,w,e,O1,A2,K("pins"),V),a1=()=>200/U1.zoom,F2=y0(q,L1,J2),r=K6({onLost(){if(delete V.dataset.ready,cancelAnimationFrame(P1),P1=0,F2.stop(),d2.source!=="override"){let Z=V3.indexOf(d2.tier);if(Z>0)d3(V3[Z-1],"recovery")}z("context")},onRestored(){delete V.dataset.ready,R1.invalidate(),d1.invalidate(),J2()},onGiveUp:()=>z("graphics")});if(e1)window.__bake={look:(Z,C,p)=>i1(new o1.Vector3(Z,0,C),45,30,p),ready:()=>n&&Boolean(V.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:q,scene:g1,camera:U1,controls:J,env:d1,frames:R1,drawScene:(Z)=>w1(Z),render:()=>S2(),motion:(Z)=>{L2=Z}};for(let Z of["input","change"])$.addEventListener(Z,()=>R1.invalidate(),!0);function w1(Z){let C=a1(),p=C>900,{farDetail:W1}=P2(),I1=p&&(W1===0||C>1500&&W1<2),C1=!I1?1:W1===0&&C>1500?4:2;x.merge(p,C1),P.merge(p,C1),x1.coarse(I1),f?.setWide(p),M1?.setWide(p),A?.setWide(p),k?.setWide(p),d1.focus(J.target,U1);let T1=C>=350;if(T1)A?.shadowPass(!0),k?.shadowPass(!0);try{d1.renderShadow()}finally{if(T1)A?.shadowPass(!1),k?.shadowPass(!1)}q.render(g1,Z)}function H2(){if(n&&y&&L()&&!P1)P1=requestAnimationFrame(S2)}let C2=0,h2=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],b2=new Uint8Array(4096);function s2(){let Z=q.getContext();if(!Z||q.getRenderTarget())return;let C=V.getBoundingClientRect(),p=q.getPixelRatio();for(let W1 of h2){let I1=W1.getBoundingClientRect();if(!I1.width||I1.bottom<C.top||I1.top>C.bottom||I1.right<C.left||I1.left>C.right)continue;let C1=Math.min(32,Math.max(1,Math.round(I1.width*p))),T1=Math.min(32,Math.max(1,Math.round(I1.height*p))),E2=Math.round((I1.left-C.left+I1.width/2)*p-C1/2),k2=Math.round((C.bottom-I1.bottom+I1.height/2)*p-T1/2);try{Z.readPixels(Math.max(0,E2),Math.max(0,k2),C1,T1,Z.RGBA,Z.UNSIGNED_BYTE,b2)}catch{return}let B2=0,M2=0,K2=0;for(let H8=0;H8<C1*T1*4;H8+=16){let k8=(b2[H8]*0.299+b2[H8+1]*0.587+b2[H8+2]*0.114)/255;B2+=k8,M2+=k8*k8,K2++}let o2=B2/K2,e2=Math.sqrt(Math.max(0,M2/K2-o2*o2)),c2=o2<0.64&&(o2>0.1||e2>0.06);if(window.__orbit)(window.__orbit.chrome??={})[W1.className.split(" ")[0]]={mean:+o2.toFixed(3),sd:+e2.toFixed(3),dense:c2};if(W1.dataset.backdrop==="dense"!==c2)if(c2)W1.dataset.backdrop="dense";else delete W1.dataset.backdrop}}function J2(){R1.invalidate(),H2()}J2.damage=(Z)=>{R1.damage(Z),H2()};function S2(){if(P1=0,!L())return;if(!r.canDraw(q.getContext()))return;let Z=x.thematic,C=P2(),p=n&&!e1&&d2.tier!=="low"&&Z.envPhysical.value&&Z.water.value&&Z.envIce.value<0.5&&a1()<850&&F2.eligible(U1)?1-o1.MathUtils.smoothstep(a1(),600,850):0,W1=R1.capture(U1,(B2)=>{O1.set("waterMask",!0),A1.envHeightMask.value=1;try{w1(B2)}finally{O1.set("waterMask",!1),A1.envHeightMask.value=0}},1,C.msaa,p>0?F2.reach(U1):0),I1=performance.now();if(F2.present(U1,W1,p),X2.center=J.target,_2.render(U1,B,a1(),u,X2),!L2&&I1-C2>280)C2=I1,s2();if(!V.dataset.ready)V.dataset.ready="true",M.textContent="",Q?.(!0),a0();if(X2.coordinates){let{x:B2,z:M2}=J.target,[K2,o2,e2,c2]=P.info.bounds,H8=B2>=K2&&B2<=e2&&M2>=o2&&M2<=c2;K("ground-readout").textContent=(116.304+B2/85403.82).toFixed(5)+"° E　"+(39.992-M2/111034.48).toFixed(5)+"° N"+(H8?"　地形约 "+(O1.height(B2,M2)+O1.info.datum).toFixed(1)+" m":"")}let C1=G(J.getAzimuthalAngle()),T1=90-G(J.getPolarAngle()),E2=G(Math.atan2(Math.sin(H(C1)),Math.sin(H(T1))*Math.cos(H(C1))));K("north").style.transform="rotate("+E2+"deg)";{let B2=K("angle"),M2=Math.round(T1)+"°";if(B2.value!==M2)B2.value=M2,B2.setAttribute("aria-label","俯角 "+M2),B2.title="俯角 "+M2+"（视线与地面的夹角）"}let k2=j?"":(0.12+0.88*o1.MathUtils.smoothstep(a1(),220,1500)).toFixed(2);if(D&&D.style.opacity!==k2)D.style.opacity=k2;V.dataset.azimuth=C1.toFixed(2),V.dataset.pitch=T1.toFixed(2),V.dataset.span=a1().toFixed(2)}let L2=!1,v2;function x2(){if(!n||!y||!L()||_1)return;_1=setTimeout(()=>{if(_1=0,!L())return;U1.updateMatrixWorld();let Z=a1()/Math.max(1,U.clientHeight),C=(U.clientWidth+U.clientHeight)*Z;for(let p of[x,P])p.detail(Z,J.target,C);f?.detail(Z),A?.update(U1,U,a1(),u),k?.update(U1,U,a1(),u),g?.update(U1,U,a1()),x1.update(J.target,a1(),{azimuth:J.getAzimuthalAngle(),pitch:Math.PI/2-J.getPolarAngle(),aspect:U1.right/U1.top}),d?.update(J.target,a1())},L2?150:85)}function j2(){if(!L())return;let Z=new URLSearchParams;if(d1.write(Z),u)Z.set("place",u);if(d2.source==="override")Z.set("quality",d2.tier);Z.set("at",[J.target.x,J.target.y,J.target.z].map((p)=>p.toFixed(1)).join(",")),Z.set("orbit",[G(J.getAzimuthalAngle()),90-G(J.getPolarAngle()),a1()].map((p)=>p.toFixed(1)).join(",")),history.replaceState(null,"","#"+Z),X?.();let C=K("pixel-link");if(C.setAttribute("data-camera-link",""),C.href="index.html?pixel=1#"+Z,K("atlas-link").href="pixel.html#"+Z,j)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Z}function i(){if(N1)N1=null,x1.cut(null)}function K1(){if(N1&&(u!==N1.id||a1()>320||Math.hypot(J.target.x-N1.tx,J.target.z-N1.tz)>45))i();h0(U1,J,P.info.bounds),H2(),x2(),clearTimeout(u1),u1=setTimeout(j2,220)}J.addEventListener("change",K1);function i1(Z,C,p,W1,I1=20){J.maxPolarAngle=H(90-I1);let C1=H(j?45:C),T1=H(j?30:Y(p,I1,65)),E2=3600;J.target.copy(Z),U1.position.set(Z.x+E2*Math.sin(C1)*Math.cos(T1),Z.y+E2*Math.sin(T1),Z.z+E2*Math.cos(C1)*Math.cos(T1)),U1.zoom=Y(200/W1,J.minZoom,J.maxZoom),U1.updateProjectionMatrix(),J.update(),K1()}let Y2=new o1.Vector2;function W2(){if(!L())return;let{clientWidth:Z,clientHeight:C}=U,p=Z/C;U1.left=-100*p,U1.right=100*p,U1.top=100,U1.bottom=-100,J.minZoom=200/Math.max(5700,6000/p),J.maxZoom=50;let W1=P2(),I1=j?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,W1.maxDpr,Math.sqrt(W1.pixelBudget/(Z*C)));V.style.imageRendering=j?"pixelated":"auto";let C1=q.getSize(Y2);if(q.getPixelRatio()!==I1||C1.x!==Z||C1.y!==C)q.setPixelRatio(I1),q.setSize(Z,C,!1);R1.invalidate(),U1.updateProjectionMatrix(),K1()}J.addEventListener("start",()=>{if(clearTimeout(v2),L2)return;L2=!0,$.classList.add("manipulating"),g?.motion(!0)}),J.addEventListener("end",()=>{clearTimeout(v2),v2=setTimeout(()=>{if(L2=!1,$.classList.remove("manipulating"),g?.motion(!1),!L())return;x2(),H2()},360)});let s1=null,r1=null,n1=null,y2=()=>{return s1??=[...x.info.trees,...P.info.trees,...B1.extraTrees||[],...B1.streetTrees||[],...B1.avenueTrees||[]].map(([,Z,C,p])=>{let W1=O1.height(Z,C);return[Z,C,W1+8.3*p,W1+2.6*p,3.4*p]}),r1??=l8.flatMap((Z)=>Z.replaces.map((C)=>w.get(C)).filter(Boolean).map((C)=>({id:C.id,bounds:C.bounds}))),{boxes:r1,trees:s1}},m2=null,r2=null;function U8(Z){if(m2)return m2[Z]||null;r2??=u2("data/building-fronts.json").then((C)=>{if(m2=C,n1&&u===n1.id&&n1.view?.equals(U1.position)&&U1.zoom===n1.zoom)A2(n1.id)},()=>{m2={}});return}function Y8(Z,C,p){if(!C||B.clientWidth>=B.clientHeight)return{};if(Z)return Z.roof?{roof:Z.roof,over:0,...Z.near?{least:Z.near}:{}}:{};return p<=E0+1?{roof:0.25,over:0.2}:{}}function A2(Z){if(Z==="thu/avenue"){q2("avenue");return}let C=I.get(Z),p=C?.bounds?C.members.map((G8)=>w.get(G8)).filter(Boolean):null,W1=w.get(Z)||(p?{bounds:C.bounds}:null);if(!C)return;Z1(Z),n1=null,i();let I1=l8.find((G8)=>G8.place===Z&&G8.at),C1,T1;if(W1)T1=W1.bounds,C1=p?new o1.Vector3((T1[0]+T1[3])/2,T1[1],(T1[2]+T1[5])/2):new o1.Vector3(...W1.origin);else if(I1){let[G8,R8]=I1.at,x8=O1.height(G8,R8),_8=I1.radius;C1=new o1.Vector3(G8,x8+1,R8),T1=[G8-_8*0.7,x8,R8-_8*0.7,G8+_8*0.7,x8+Math.max(3,Math.min(10,_8*0.6)),R8+_8*0.7]}else C1=_2.anchor(C),T1=[C1.x-3,C1.y-0.5,C1.z-3,C1.x+3,C1.y+3,C1.z+3];let E2=Math.max(0.95,B.clientWidth/B.clientHeight),k2=Math.hypot(T1[3]-T1[0],T1[5]-T1[2]),B2=T1[4]-T1[1],M2=Math.max(22,1.24*k2/E2,1.2*(k2*0.48+B2*0.85));if(!W1&&!I1)M2=Z==="relation/21716245"?320:135;let K2=V0(Z)||(p?.length?V0(p[0].id):null);if(K2?.phone&&B.clientWidth<B.clientHeight)K2={...K2,...K2.phone};let o2=!K2&&W1&&!p?U8(Z):null,e2=K2?K2.azimuth:o2?o2[2]:W1||I1?0:G(J.getAzimuthalAngle()),c2=K2?K2.tilt:W1||I1?E0:Math.min(45,90-G(J.getPolarAngle())),H8=K2?.look||K2?.front||(o2?o2.slice(0,2):null);if(K2)M2=Math.max(M2,30);if(K2?.extent)M2=K2.extent;let k8=C1;if((W1||I1)&&!j){let G8=[A?.surfaces(),k?.surfaces()].filter(Boolean);n1=G8.length<2||o2===void 0?{id:Z}:null;let R8=r5({meshes:G8,...y2()},(T1[0]+T1[3])/2,(T1[2]+T1[5])/2,Math.min(260,Math.max(90,M2*1.6)),new Set([Z,...(p||[]).map((y8)=>y8.id)])),x8=!!(K2||o2);if(!x8&&W1)e2=(T1[3]-T1[0]>=T1[5]-T1[2]?[0,180]:[-90,90]).map((w8)=>[w8,I3(R8,T1,w8,c2,!1)+(w8===0||w8===-90?0:0.04)]).sort((w8,B3)=>w8[1]-B3[1])[0][0];let _8=K2?.tilt<p3,c8=_8?{azimuth:e2,pitch:Math.max(A0,c2)}:a5(R8,T1,e2,Y(c2,p3,h3),{turn:!0,maxPitch:h3,turnLimit:K2?30:x8?45:90,trees:!x8,entrance:H8});if(Math.abs(c8.azimuth-e2)>20)H8=null;e2=c8.azimuth,c2=c8.pitch;let O8=t8(),Q8=t5(T1,e2,c2,{entrance:H8,aspect:B.clientWidth/B.clientHeight,free:O8.free,shift:(O8.bottom-O8.top)/2/O8.height,extent:K2?.extent||0,least:K2?30:22,low:K2?.low,wall:K2?.wall,...Y8(K2,W1&&!p,c2)});if(window.__orbit)window.__orbit.focus={id:Z,azimuth:e2,pitch:c2,...Q8};M2=Q8.extent,k8=new o1.Vector3(...Q8.target);let Y3=K2?.look?K2.front:Q8.entrance;X2.focusPin=K2?.front?{id:Z,pt:new o1.Vector3(Y3[0],T1[4]+1.3,Y3[1])}:null;let _3=I3(R8,T1,e2,c2,!0,Q8.entrance);if(_8||_3-I3(R8,T1,e2,c2,!1,Q8.entrance)>0.05){let y8=H(e2);N1={id:Z,x:Q8.entrance[0],z:Q8.entrance[1],dx:Math.sin(y8),dz:Math.cos(y8),r:_8?Y(0.45*Q8.extent*B.clientWidth/B.clientHeight,4,40):Y(0.3*Q8.width,4,14),tx:Q8.target[0],tz:Q8.target[2],..._8?{back:6}:{},length:Y((_8?20:16)/Math.tan(H(c2)),25,_8?80:60)},x1.cut(N1)}}if(i1(k8,e2,c2,M2,Math.min(p3,c2)),n1)n1.view=U1.position.clone(),n1.zoom=U1.zoom}let B8=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],f2=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],X8=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],j8=()=>B.clientWidth<B.clientHeight||B.clientHeight<600;function t8(){let Z=B.getBoundingClientRect(),C=0,p=0;for(let W1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let I1=W1.getBoundingClientRect();if(!I1.height||I1.bottom<Z.top||I1.top>Z.bottom)continue;if((I1.top+I1.bottom)/2-Z.top<Z.height/2){if(!W1.matches(".location")||j8()&&I1.width>0.35*Z.width)C=Math.max(C,I1.bottom-Z.top)}else p=Math.max(p,Z.bottom-I1.top)}if(!D1.hidden){let W1=D1.getBoundingClientRect(),I1=parseFloat(getComputedStyle(D1).translate.split(" ")[1])||0;if(W1.height&&W1.width>0.5*Z.width)p=Math.max(p,Z.bottom-(W1.top-I1)+10)}return{height:Z.height,top:C,bottom:p,free:Y((Z.height-C-p)/Z.height,0.45,1)}}function z8(Z,{pitch:C,from:p,to:W1,prefer:I1,side:C1,cost:T1,depth:E2=1.06}){let k2=B.clientWidth/B.clientHeight,B2=H(C),M2=null,{height:K2,top:o2,bottom:e2,free:c2}=t8();for(let c8=p;c8<=W1;c8+=5){let O8=H(c8),Q8=[Math.sin(O8)*Math.cos(B2),Math.sin(B2),Math.cos(O8)*Math.cos(B2)],Y3=[Math.cos(O8),-Math.sin(O8)],_3=[Q8[1]*-Math.sin(O8),Q8[2]*Math.cos(O8)-Q8[0]*-Math.sin(O8),-Q8[1]*Math.cos(O8)],y8=1/0,w8=-1/0,B3=1/0,F3=-1/0;for(let[S0,j0]of Z){let z0=S0*Y3[0]+j0*Y3[1],k0=S0*_3[0]+j0*_3[2];y8=Math.min(y8,z0),w8=Math.max(w8,z0),B3=Math.min(B3,k0),F3=Math.max(F3,k0)}let R0=Math.max((F3-B3)*E2/c2,(w8-y8)*C1/k2),T0=R0*(1+T1*Math.abs(c8-I1));if(!M2||T0<M2.cost)M2={a:c8,cost:T0,extent:R0,cx:(y8+w8)/2,cy:(B3+F3)/2,xs:Y3,up:_3}}let{xs:H8,up:k8,cx:G8}=M2,R8=M2.cy+(o2-e2)/2/K2*M2.extent,x8=H8[0]*k8[2]-H8[1]*k8[0],_8=new o1.Vector3((G8*k8[2]-H8[1]*R8)/x8,0,(H8[0]*R8-G8*k8[0])/x8);i1(_8,M2.a,C,M2.extent)}function I8(){if(Z1(""),j8()){z8([...f2,...X8],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Z=B.clientWidth/B.clientHeight;z8(B8,{pitch:59,from:-40,to:50,prefer:10,side:Z<1?1.1:1.04,cost:Z<1?0.001:0.003})}function n8(){let Z=new URLSearchParams(location.hash.slice(1)),C=t1[Z.get("place")]||Z.get("place"),p=X6(location.hash);if(p)d3(p,"override"),d2.source="override";if(Z.get("detail")==="lean"||Z.get("detail")==="full")Z6(Z.get("detail")==="lean");d1.restore(Z);let W1=Z.get("at")?.split(",").map(Number),I1=Z.get("orbit")?.split(",").map(Number);if(W1?.length===3&&I1?.length===3&&[...W1,...I1].every(Number.isFinite)&&I1[2]>0){Z1(I.has(C)?C:""),i1(new o1.Vector3(Y(W1[0],P.info.bounds[0],P.info.bounds[2]),Y(W1[1],-10,100),Y(W1[2],P.info.bounds[1],P.info.bounds[3])),I1[0],I1[1],I1[2],Y(I1[1],A0,20));return}if(Z.get("view")==="avenue"){q2("avenue");return}if(Z.get("view")==="thu"){q2("thu");return}if(Z.get("view")==="pku"){q2("pku");return}if(Z.get("view")==="all"){I8();return}if(I.has(C)){A2(C);return}I8()}function q2(Z){if(Z1(""),Z==="all"){I8();return}if(Z==="avenue"){i1(new o1.Vector3(575,0,-950),0,64,Math.max(3470,850*B.clientHeight/B.clientWidth));return}if(j8()){let C=B.clientWidth<B.clientHeight;if(Z==="thu")z8(X8,{pitch:55,from:-25,to:25,prefer:10,side:C?0.92:1.06,cost:0.002});else z8(f2,{pitch:C?60:55,from:-10,to:40,prefer:20,side:C?0.8:1.1,cost:0.002});return}if(Z==="thu")i1(new o1.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*B.clientHeight/B.clientWidth));else i1(new o1.Vector3(-130,0,0),38,53,Math.max(1680,2540*B.clientHeight/B.clientWidth))}K("campus-view").onchange=(Z)=>{q2(Z.target.value),Z.target.value=""},x.onChange(J2),P.onChange(J2),g1.add(x.mesh,P.mesh);let p8=0;function E(){if(p8++,N?.(p8===2?96:85,p8===2?"正在绘制首帧":"正在组装校园建筑"),p8===2){if(d1.invalidate(),n=!0,n1&&u===n1.id&&n1.view?.equals(U1.position)&&U1.zoom===n1.zoom)A2(n1.id)}x2(),J2()}if(A=_0(F1,t,J2,E,z,x.thematic,"art/3d/",L,(Z)=>I.get(Z)?.name),k=_0(F1,X1,J2,E,z,P.thematic,"art/tsinghua/",L,(Z)=>I.get(Z)?.name),g=m5(F1,[{campus:"pku",models:Q1.models,architecture:A},{campus:"thu",models:k1.models,architecture:k}],O1.height,J2,()=>d1.invalidate()),d=J6(g1,[{campus:"pku",architecture:A},{campus:"thu",architecture:k}],O1.height,J2),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:A,thuArchitecture:k,landmarks:g,streetLife:d,scene:g1,camera:U1};f=A5(g1,x,J2,O1.height,H1);let b=J5();M1=Z5(g1,P,b,J2),Promise.allSettled([H1.heavy,b,x1.loaded]).then(s0);let m,V1=new Promise((Z)=>{m=Z});Promise.all([q3,V1]).then(()=>{let Z=[A,k].filter((C)=>C.inView(U1)).map((C)=>C.requestAppearance());return Promise.allSettled(Z)}).then(o0),N?.(74,"正在组装校园建筑");{let Z=new o1.WebGLRenderTarget(1,1);q.setRenderTarget(Z),q.compileAsync(g1,U1).catch(()=>{}).finally(()=>Z.dispose()),q.setRenderTarget(null)}let j1=K("zone-legend"),b1=K("zone-list"),y1=[[x,f.data.districts],[P,P.info.districts]].flatMap(([Z,C])=>C.map((p,W1)=>{let I1=[1,3,5].map((T1)=>parseInt(p.color.slice(T1,T1+2),16)/255);Z.thematic.zoneColors.value[W1].set(...I1);let C1=document.createElement("button");return C1.type="button",C1.textContent=p.name,C1.style.setProperty("--zone",p.color),b1.append(C1),C1.setAttribute("aria-pressed","false"),C1.onclick=()=>{b1.querySelectorAll("button").forEach((K2)=>K2.setAttribute("aria-pressed",String(K2===C1))),x.set("activeZone",-1),P.set("activeZone",-1),Z.set("activeZone",W1+1),Z1("");let[T1,E2,k2,B2]=p.bounds,M2=new o1.Vector3((T1+k2)/2,O1.height(...p.center),(E2+B2)/2);i1(M2,0,64,Math.max((k2-T1)*B.clientHeight/B.clientWidth,B2-E2)*1.28+35)},{name:p.name,pt:new o1.Vector3(p.center[0],O1.height(...p.center)+2,p.center[1])}}));function Q2(){O1.set("activeZone",0),b1.querySelectorAll("button").forEach((Z)=>Z.setAttribute("aria-pressed","false")),I8()}K("drive-arrows").onchange=(Z)=>{f.guide.visible=Z.target.checked,M1.guide.visible=Z.target.checked,J2()},K("zone-all").onclick=Q2,K("districts").onchange=(Z)=>{let C=Z.target.checked;if(j1.hidden=!C,O1.set("districtView",C),X2.zones=C?y1:null,C)Q2();a2(),J2()};let h1=new o1.BufferGeometry,$2=[];for(let[Z,C]of l.points)$2.push(Z,O1.height(Z,C)+0.15,C);h1.setAttribute("position",new o1.Float32BufferAttribute($2,3));let G2=new o1.Points(h1,new o1.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));G2.visible=!1,G2.renderOrder=3,g1.add(G2),new ResizeObserver(()=>{O(),W2()}).observe(B),Z8(()=>{W2(),x2(),J2()});function N2(Z,C=0){i1(J.target.clone(),G(J.getAzimuthalAngle())+Z,90-G(J.getPolarAngle())+C,a1(),90-G(J.maxPolarAngle))}function V2(Z){U1.zoom=Y(U1.zoom*Z,J.minZoom,J.maxZoom),U1.updateProjectionMatrix(),J.update(),K1()}W.onchange=()=>{let Z=W.value;if(K("find-place").value)K("find-place").value="",K3();Z?A2(Z):I8()},K("fit").onclick=I8,K("north").onclick=()=>N2(-G(J.getAzimuthalAngle())),K("plus").onclick=()=>V2(1.35),K("minus").onclick=()=>V2(0.7407407407407407),K("turn-left").onclick=()=>N2(-45),K("turn-right").onclick=()=>N2(45);let l2=K("map-layers"),P8=K("layers-button"),w2;function M8(Z){if(j3(l2,P8,Z),!Z)return;let C=I.get(u),p=K("place-evidence");if(p.replaceChildren(),!C?.source)return;w2??=fetch("data/appearance-references.json").then((W1)=>{if(!W1.ok)throw Error(W1.status);return W1.json()}).catch(()=>{return w2=null,{}}),w2.then((W1)=>{let I1=W1[C.id];if(!I1||u!==C.id||l2.hidden||!p.isConnected)return;let C1=document.createElement("p");if(C1.textContent=I1.note+" ",I1.url){let T1=document.createElement("a");T1.href=I1.url,T1.target="_blank",T1.rel="noreferrer",T1.textContent="复核资料",C1.append(T1)}p.querySelector("[data-appearance]")?.remove(),C1.dataset.appearance="",p.append(C1)}),p.append(document.createTextNode(C.name+(C.heightNote?" · "+C.heightNote:"")+"。"+(C.formNote||"")+" "));for(let[W1,I1]of[[C.source,"位置来源"],[C.guide,C.heightNote?"标高依据":"校方导览"],[C.formSource,"立面资料"]]){if(!W1||!/^https?:/.test(W1))continue;let C1=document.createElement("a");C1.href=W1,C1.target="_blank",C1.rel="noreferrer",C1.textContent=I1,p.append(C1," ")}}P8.onclick=()=>M8(P8.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Z)=>{if(!l2.hidden&&!l2.contains(Z.target)&&!P8.contains(Z.target)&&!(S3()&&Z.target.closest("#orbit-canvas,#pins"))&&!Z.target.closest(".zoom,.orientation"))M8(!1)}),P8.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")M8(!1)}),l2.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")M8(!1),P8.focus()});function a2(){let Z=Number(K("basemap").value),C=Z===0,p=C&&!X2.contours;K("terrain-note").hidden=!X2.contours,X2.flat=!p,d1.physical(p&&!K("districts").checked&&!l2.querySelector("[data-layer=canopyHeights]").checked&&!l2.querySelector("[data-layer=compareWater]").checked),O1.set("baseline",Z),F1.visible=p;let W1=l2.querySelector("[data-layer=roads]").checked;if(f.roads.visible=C&&W1,M1.roads.visible=p&&W1,f.sports.visible=C,M1.sports.visible=p,x1.group.visible=p&&K("trees").checked,K("trees").disabled=!p,K("outline-control").hidden=C,K("baseline-credit").hidden=C,K("raster-credit").hidden=C,K("raster-credit").textContent=Z===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Z===3)K("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Z===1)K("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Z===2)K("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";J2()}K("source-photo").addEventListener("click",()=>{let{x:Z,z:C}=J.target,p=Math.max(55,Math.min(650,a1()*0.54)),W1=[116.304+(Z-p)/85403.82,39.992-(C+p)/111034.48,116.304+(Z+p)/85403.82,39.992-(C-p)/111034.48],I1=new URLSearchParams({bbox:W1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});K("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+I1}),K("imagery-link").addEventListener("click",()=>{let{x:Z,z:C}=J.target,p=new URL("https://www.arcgis.com/apps/mapviewer/index.html");p.search=new URLSearchParams({basemap:"satellite",center:[116.304+Z/85403.82,39.992-C/111034.48].map((W1)=>W1.toFixed(6)).join(","),level:"18"}),K("imagery-link").href=p.href}),K("basemap").onchange=a2,K("outlines").onchange=(Z)=>{O1.set("outlines",Z.target.checked),J2()},K("trees").onchange=a2,K("name-density").onchange=(Z)=>{X2.density=Z.target.value,J2()},K("history-trees").onchange=(Z)=>{G2.visible=Z.target.checked,K("history-legend").hidden=!G2.visible,J2()},K("coordinates").onchange=(Z)=>{X2.coordinates=Z.target.checked,K("ground-readout").hidden=!Z.target.checked,K("map-centre").hidden=!Z.target.checked,J2()},K("laser-points").onchange=(Z)=>{X2.laser=Z.target.checked,J2()};for(let Z of l2.querySelectorAll("[data-layer]"))Z.onchange=()=>{let C=Z.dataset.layer;if(O1.set(C,Z.checked),C==="roads")f.roads.visible=Z.checked&&Number(K("basemap").value)===0,M1.roads.visible=f.roads.visible&&!X2.contours;if(C==="contours")X2.contours=Z.checked,K("height-legend").hidden=!Z.checked,a2();if(C==="canopyHeights"||C==="compareWater")a2();if(C==="canopyHeights")K("canopy-legend").hidden=!Z.checked;if(C==="compareWater")K("water-legend").hidden=!Z.checked;J2()};K("contour-step").onchange=(Z)=>{X2.interval=Number(Z.target.value),O1.set("interval",X2.interval),l2.querySelector("[data-layer=contours]").checked=!0,O1.set("contours",!0),X2.contours=!0,K("height-legend").hidden=!1,a2(),J2()};let t2=K("find-place"),v8=[...W.options].filter((Z)=>Z.value),e8=new Map(v8.map((Z)=>[Z.value,Z])),v1=(Z)=>!!l8.find((C)=>C.place===Z||C.replaces.includes(Z)||C.clip?.model===Z)||!!I.get(Z)?.members?.some((C)=>l8.some((p)=>p.replaces.includes(C))),D2=H6(v8.map((Z)=>I.get(Z.value)||{id:Z.value,name:Z.textContent}),{landmark:v1,featured:(Z)=>e.has(Z.id)||!!Z.major,locate:(Z)=>{let C=w.get(Z.id),p=C?C.origin:_2.anchor(Z);return C?[p[0],p[2]]:[p.x,p.z]}}),W8=(Z,C,p)=>{let W1=!1;for(let I1=0,C1=Z.length-1;I1<Z.length;C1=I1++){let[T1,E2]=Z[I1],[k2,B2]=Z[C1];if(E2>p!==B2>p&&C<(k2-T1)*(p-E2)/(B2-E2)+T1)W1=!W1}return W1},m8=()=>{let{x:Z,z:C}=J.target;return{campus:W8(X8,Z,C)?"thu":"pku",at:[Z,C]}},n2={thu:"清华",pku:"北大"},L8=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),z2=K("place-matches"),o8=new Map(v8.map((Z)=>[Z,Z.parentElement])),O3=!1;function O0(Z){if(!Z)return;if(t2.value="",z2.hidden=!0,K3(),A2(Z.value),t2.blur(),z2.contains(document.activeElement))B.focus({preventScroll:!0})}function K3(){let Z=t2.value.trim().toLowerCase(),C=m8(),p=Z?D2(Z,C).map((I1)=>e8.get(I1.id)):v8,W1=Z?[]:E1().map((I1)=>e8.get(I1)).filter(Boolean);if(!z2.hidden)z2.hidden=!Z&&!W1.length;if((Z||W1.length)&&document.activeElement===t2){z2.replaceChildren();let I1=new Map;if(!Z)I1.set("最近",W1);for(let C1 of Z?p.slice(0,8):[]){let T1=I.get(C1.value)?.campus==="thu"?"thu":"pku",E2=o8.get(C1).label,k2=T1===C.campus||E2.includes(n2[T1])?E2:E2+" · "+n2[T1];if(!I1.has(k2))I1.set(k2,[]);I1.get(k2).push(C1)}for(let[C1,T1]of I1){let E2=document.createElement("div");E2.className="match-section",E2.setAttribute("role","presentation"),E2.textContent=C1,z2.append(E2);for(let k2 of T1){let B2=document.createElement("button");B2.type="button",B2.title=k2.textContent,B2.setAttribute("aria-label",k2.textContent+"，"+C1);let M2=document.createElement("i"),K2=document.createElement("span"),o2=document.createElement("b");M2.className="match-glyph",M2.setAttribute("aria-hidden","true"),M2.innerHTML=f0(k2.textContent,o8.get(k2).label),o2.textContent=k2.textContent,K2.append(o2),B2.append(M2,K2),B2.onclick=()=>O0(k2),z2.append(B2)}}if(Z&&!p.length){let C1=document.createElement("p");C1.textContent="没有匹配的地点",z2.append(C1)}if(!L8.matches){let C1=t2.closest(".location");z2.style.top=C1.offsetTop+C1.offsetHeight+8+"px",z2.style.left=C1.offsetLeft+"px",z2.style.width=Math.max(C1.offsetWidth,340)+"px"}z2.hidden=!1}if(!L8.matches||O3){if(Z||O3){for(let I1 of J1.values())I1.replaceChildren();for(let I1 of L8.matches?v8:p)o8.get(I1).append(I1)}O3=!!Z&&!L8.matches,W.options[0].textContent=Z&&!p.length?"没有匹配的地点":"浏览校园",W.value=O3?"":u}return p[0]}function F0(){if(L8.matches&&document.activeElement===t2)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",F0),t2.onfocus=()=>{F0(),K3()},t2.oninput=K3,t2.onkeydown=(Z)=>{if(Z.isComposing)return;if(Z.key==="Enter")O0(K3()),Z.preventDefault();if(Z.key==="ArrowDown"&&!z2.hidden)Z.preventDefault(),z2.querySelector("button")?.focus();if(Z.key==="Escape")z2.hidden=!0,t2.blur()};let C0=(Z)=>{if(!z2.contains(Z.relatedTarget)&&Z.relatedTarget!==t2)z2.hidden=!0};t2.addEventListener("focusout",C0),z2.addEventListener("focusout",C0),z2.onkeydown=(Z)=>{if(Z.key==="Escape"){t2.focus(),z2.hidden=!0;return}if(Z.key==="ArrowDown"||Z.key==="ArrowUp"){Z.preventDefault();let C=[...z2.querySelectorAll("button")],p=C.indexOf(Z.target);(Z.key==="ArrowDown"?C[p+1]:C[p-1]||t2)?.focus()}},L8.addEventListener("change",()=>{z2.hidden=!0,K3()});let i8=null;V.addEventListener("pointerdown",(Z)=>{i8=Z.isPrimary&&Z.button===0&&!Z.shiftKey?[Z.clientX,Z.clientY]:null}),V.addEventListener("pointercancel",()=>i8=null),V.addEventListener("pointermove",(Z)=>{if(i8&&Math.hypot(i8[0]-Z.clientX,i8[1]-Z.clientY)>4)i8=null});function q0(Z,C){if(!n||!F1.visible)return;let p=V.getBoundingClientRect();R.set((Z-p.left)/p.width*2-1,1-(C-p.top)/p.height*2),_.setFromCamera(R,U1);let W1=[A.pick(_),k.pick(_),g.pick(_)].filter(Boolean).sort((I1,C1)=>I1.distance-C1.distance)[0];if(W1)A2(W1.id)}V.addEventListener("pointerup",(Z)=>{if(i8)q0(Z.clientX,Z.clientY);i8=null});let V6=b0(V,{read:()=>({x:J.target.x,z:J.target.z,heading:G(J.getAzimuthalAngle()),pitch:90-G(J.getPolarAngle()),span:a1()}),apply:(Z)=>i1(new o1.Vector3(Z.x,J.target.y,Z.z),Z.heading,Z.pitch,Z.span),limits:()=>({min:200/J.maxZoom,max:200/J.minZoom}),fixed:()=>j,start:()=>J.dispatchEvent({type:"start"}),end:()=>J.dispatchEvent({type:"end"}),pick:q0});return window.addEventListener("keydown",(Z)=>{if(!L()||Z.target.closest?.("select,input,a,button")||Z.ctrlKey||Z.metaKey)return;switch(Z.key){case"ArrowLeft":N2(-10);break;case"ArrowRight":N2(10);break;case"ArrowUp":N2(0,5);break;case"ArrowDown":N2(0,-5);break;case"+":case"=":V2(1.25);break;case"-":V2(0.8);break;case"Home":I8();break;default:return}Z.preventDefault()}),V.addEventListener("webglcontextlost",(Z)=>{Z.preventDefault(),r.lose()}),V.addEventListener("webglcontextrestored",()=>r.restore()),{resume(Z){let C=new URLSearchParams(location.search).get("pixel")==="1",p=C&&new URLSearchParams(location.search).get("panel")==="weather"&&(!y||Z);j=C,J.enableRotate=!j,$.classList.toggle("fixed-projection",j),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",j);for(let I1 of $.querySelectorAll("nav a"))if(I1.dataset.resume===(j?"pixel":"orbit"))I1.setAttribute("aria-current","page");else I1.removeAttribute("aria-current");if(j)F(!1);else F(K("rotate-mode").getAttribute("aria-pressed")==="true");if(K("north").disabled=j,j)document.title="云上校园 · 等距模式";if(d1.resume(),O(),W2(),!y)i1(new o1.Vector3,40,34,320),y=!0,Z=!0;if(Z)n8();if(m(),p&&K("env-panel").hidden)K("env-button").click();j2(),x2(),J2()},suspend(){if(V6.cancel(),d1.suspend(),R1.release(),F2.release(),clearTimeout(v2),L2=!1,$.classList.remove("manipulating"),g?.motion(!1),clearTimeout(u1),clearTimeout(_1),_1=0,cancelAnimationFrame(P1),P1=0,M8(!1),K("env-button").getAttribute("aria-expanded")==="true")K("env-button").click()},flush:j2}}export{b9 as mountOrbit};
