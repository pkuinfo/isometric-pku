import{a as i8,b as u0,c as Y6,d as B6,e as H6,f as N6,g as W6}from"./app-mnbkwz3q.js";import{la as p3,ma as j8,na as h2,oa as K6}from"./app-hfxnr8w7.js";import{pa as t3,qa as B5,ra as C3,sa as Q3,ua as X3,va as e3}from"./app-3k7vrh9e.js";import{Ja as k3,Ka as G3,La as r2,Ma as j2,Na as Z6,Oa as o3,Pa as Y8,Qa as X6,Ra as Q6,Ta as w3}from"./app-4c34shaw.js";import{rc as o}from"./app-ch9kdhag.js";function w0($,J,X,G,A){let K=X.heading*Math.PI/180,H=X.span/A,B=($-G/2)*H,D=(J-A/2)*H/Math.sin(X.pitch*Math.PI/180);return[B*Math.cos(K)+D*Math.sin(K),D*Math.cos(K)-B*Math.sin(K)]}function g0([$,J]){let X=J.x-$.x,G=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(X,G)),angle:Math.atan2(G,X)}}function M6($,J,X){if(X)return"transform";let[G,A]=J.map((B,D)=>({x:B.x-$[D].x,y:B.y-$[D].y})),K=Math.hypot(G.x+A.x,G.y+A.y)/2,H=Math.hypot(G.x-A.x,G.y-A.y)/2;if(K>=5&&K>H*1.4&&G.x*A.x+G.y*A.y>0)return"orbit";if(H>=5)return"transform";return null}function G6($,J,X,G,A,K,H,B){let D={...$},U=J[0],L=X[0];if(X.length===2){if(U=g0(J),L=g0(X),G==="orbit")return D.heading-=(L.x-U.x)*0.3,D.pitch=Math.max(20,Math.min(65,$.pitch-(L.y-U.y)*0.22)),D;D.span=Math.min(B.max,Math.max(B.min,$.span*U.distance/L.distance));let M=L.angle-U.angle;if(!A)D.heading+=Math.atan2(Math.sin(M),Math.cos(M))*180/Math.PI}let Q=w0(U.x,U.y,$,K,H),N=w0(L.x,L.y,D,K,H);return D.x+=Q[0]-N[0],D.z+=Q[1]-N[1],D}function x0($,{read:J,apply:X,limits:G,fixed:A,start:K,end:H,pick:B}){let D=new Map,U=[],L=[],Q=null,N=null,M=0,_=()=>Array.from(D.values());function R(){if(cancelAnimationFrame(M),M=0,!D.size||D.size>2)return;let b=_();if(b.every((x,i)=>x.x===U[i].x&&x.y===U[i].y))return;if(b.length===2){let x=M6(L,b,A());if(x)Q=x,L=b;if(!Q)return}if(b.length===1&&N)return;X(G6(J(),U,b,Q,A(),$.clientWidth,$.clientHeight,G())),U=b}function j(){U=_(),L=U,Q=null}function z(b){let x=$.getBoundingClientRect();return{x:b.clientX-x.left,y:b.clientY-x.top}}function P(b){if(b.pointerType!=="touch")return;b.stopImmediatePropagation(),R();let x=z(b);if(N=D.size===0?x:null,!D.size)K();D.set(b.pointerId,x),$.setPointerCapture(b.pointerId),j()}function O(b){if(!D.has(b.pointerId))return;b.stopImmediatePropagation();let x=z(b);if(N&&Math.hypot(N.x-x.x,N.y-x.y)>4)N=null;if(D.set(b.pointerId,x),!M)M=requestAnimationFrame(R)}function k(b){if(!D.has(b.pointerId))return;if(b.stopImmediatePropagation(),b.type==="pointerup")O(b);else N=null;if(R(),D.delete(b.pointerId),j(),!D.size){if(H(),N)B(b.clientX,b.clientY)}N=null}function w(){cancelAnimationFrame(M),M=0,N=null;let b=[...D.keys()];D.clear(),j();for(let x of b)if($.hasPointerCapture(x))$.releasePointerCapture(x);if(b.length)H()}for(let[b,x]of Object.entries({pointerdown:P,pointermove:O,pointerup:k,pointercancel:k,lostpointercapture:k}))$.addEventListener(b,x,!0);return window.addEventListener("blur",w),{cancel:w}}import*as u2 from"three";import*as F2 from"three";var P1={envSun:{value:new F2.Vector3(0,1,0)},envBeam:{value:new F2.Vector3(1,1,1)},envSky:{value:new F2.Vector3(0.7,0.7,0.7)},envGround:{value:new F2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new F2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new F2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new F2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new F2.Vector4},envPhenology:{value:new F2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new F2.Vector3},envGlow:{value:new F2.Vector3},envFocus:{value:new F2.Vector3},envEye:{value:new F2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new F2.Matrix4},envNearInfo:{value:new F2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new F2.Matrix4},envTopInfo:{value:new F2.Vector4(640,200,0,0)},envHeightMask:{value:0}},U6=[0.085,0.16,0.33],D6=[0.05,0.06,0.07];function n3($,J){let X=Math.max($,-3),G=1/(Math.sin(X*Math.PI/180)+0.15*Math.pow(X+3.885,-1.253));return U6.map((A,K)=>Math.exp(-(A+D6[K]*(1+4*J))*G))}var b0=($,J,X)=>{return $=Math.min(1,Math.max(0,($-J)/(X-J))),$*$*(3-2*$)},s3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function i3({alt:$,cloud:J,rain:X,snow:G,haze:A,day:K,twilight:H,daylight:B}){let D=(d,m)=>Math.exp(-(((K-d)/m)**2)),U=D(205,60),L=D(15,50)+D(365,50),Q=0.08+0.1*U-0.03*L+0.6*A+0.15*X,N=n3(60,Q),M=n3(Math.max($,-1),Q).map((d,m)=>(d/N[m])**0.6),_=n3(Math.max($,6),Q).map((d,m)=>(d/N[m])**0.6),R=s3(_),j=[1.42,0.88,0.47],z=1-b0($,-1,7),P=_.map((d,m)=>d/R*(1-z)+j[m]*z),O=b0($,-1,0.6),k=Math.max(s3(M),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),w=0.92+0.06*B,b=P.map((d)=>w*d*k*O*(1-J*0.94)),x=J*H*(0.3+0.08*B-0.07*X+0.06*G),i=(0.72-0.14*B*(1-J))*(1-J)+J,u=[(0.46+0.1*H+0.3*B)*i+x,(0.55+0.09*H+0.255*B)*i+x*0.97,(0.69+0.03*H+0.22*B)*i+x*0.9],s=s3(u),r=Math.min(1,Q*0.9+A*0.6);u=u.map((d,m)=>d*(1-r)+s*[1.03,1,0.96][m]*r);let y=u.map((d,m)=>d*[0.7,0.66,0.56][m]+b[m]*0.16*[1,0.96,0.88][m]);return{beam:b,sky:u,ground:y}}function v0($,J,X){let G=null,A=0,K=new F2.OrthographicCamera;K.layers.set(2);let H=new F2.Color(16777215);return{render(B,D,U,L){if(A!==U)G?.dispose(),G=new F2.WebGLRenderTarget(U,U,{minFilter:F2.NearestFilter,magFilter:F2.NearestFilter,generateMipmaps:!1}),A=U;let Q=new F2.Box3().setFromPoints(D),N=Q.getCenter(new F2.Vector3);K.position.set(N.x,Q.max.y+10,N.z),K.up.set(0,0,-1),K.lookAt(N.x,Q.min.y,N.z),K.updateMatrixWorld();let M=Math.max(Q.max.x-Q.min.x,Q.max.z-Q.min.z);Object.assign(K,{left:-M/2,right:M/2,top:M/2,bottom:-M/2,near:1,far:Q.max.y-Q.min.y+20}),K.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),J.envTopInfo.value.set(M,K.far-K.near,0,0);let{background:_,overrideMaterial:R}=B,j=$.getRenderTarget();B.background=H,B.overrideMaterial=X;let z=(P)=>{$.setRenderTarget(P),$.render(B,K)};if(L)L(G,z);else z(G);$.setRenderTarget(j),B.overrideMaterial=R,B.background=_,J.envTop.value=G.texture},dispose(){G?.dispose(),J.envTop.value=null}}}var Q8=`
#include <packing>
uniform sampler2D envShadow,envLampMap,envCityMap,envTop;
// City map (4 m texels close up): cubic B-spline in four bilinear taps. Read bilinearly, its road,
// campus and land masks drew 45° chamfered stair steps one texel wide wherever a mask edge runs
// across the grid (燕东园 at 60 m and 315 m, r60); the B-spline gives smooth, round contours.
// Mip selection keeps the plain derivatives of uv, so far views read the same.
vec3 citySample(vec3 p){
  vec2 uv=(p.xz-vec2(${i8[0]}.0,${i8[1]}.0))/vec2(${i8[2]-i8[0]}.0,${i8[3]-i8[1]}.0);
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
`;var I6=40;function f0($,J,X){let G=new u2.Scene,A=new u2.Camera,K=new u2.Frustum,H=new u2.Matrix4,B=J.map(([O,k])=>new u2.Box3(new u2.Vector3(O,-12,k),new u2.Vector3(O+64,20,k+64))),D=matchMedia("(prefers-reduced-motion: reduce)"),U={...P1,frame:{value:null},crop:{value:new u2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new u2.Matrix4},upUV:{value:new u2.Vector2},ceiling:{value:1},texel:{value:new u2.Vector2(1,1)}},L=new u2.Vector4,Q=new u2.ShaderMaterial({uniforms:U,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),N=new u2.Mesh(new u2.PlaneGeometry(2,2),Q);N.frustumCulled=!1,G.add(N);let M,_;function R(){clearTimeout(M),cancelAnimationFrame(_)}function j(){if(document.hidden||!U.frame.value)return;if(U.seconds.value=performance.now()/1000,$.render(G,A),U.waves.value>0&&!D.matches)M=setTimeout(()=>{_=requestAnimationFrame(j)},40)}function z(O){return O.updateMatrixWorld(),K.setFromProjectionMatrix(H.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse)),B.some((k)=>K.intersectsBox(k))}function P(){if(R(),!document.hidden)X()}return D.addEventListener("change",P),document.addEventListener("visibilitychange",P),{reach(O){return O.updateMatrixWorld(),L.set(0,1,0,0).applyMatrix4(O.matrixWorldInverse),2*I6*Math.abs(L.y)},eligible(O){return!D.matches&&!document.hidden&&z(O)},present(O,k,w){R(),U.frame.value=k.texture,U.crop.value.copy(k.crop),U.ceiling.value=k.ceiling??1;let b=k.texture.image;if(b?.width)U.texel.value.set(1/b.width,1/b.height);U.waves.value=w,U.toWorld.value.multiplyMatrices(O.matrixWorld,O.projectionMatrixInverse),L.set(0,1,0,0).applyMatrix4(O.matrixWorldInverse).applyMatrix4(O.projectionMatrix),U.upUV.value.set(L.x*0.5,L.y*0.5),j()},stop:R,release(){R(),U.frame.value=null}}}var S8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",L6={gate:S8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:S8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:S8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:S8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:S8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:S8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:S8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:S8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:S8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:S8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:S8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:S8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:S8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},P6=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function _6($="",J=""){for(let X of[$,J])for(let[G,A]of P6)if(A.test(X))return G;return"pin"}function y0($,J){return L6[_6($,J)]}function h0($,J,X){let[G,A,K,H]=u0.bounds,B=360,D=J.getAzimuthalAngle(),U=J.getPolarAngle(),L=Math.sin(D),Q=Math.cos(D),N=Math.max(0.1,Math.cos(U)),M=Math.sin(U)/N,_=($.right-$.left)/($.top-$.bottom),R=_*Math.abs(Q)+Math.abs(L)/N,j=_*Math.abs(L)+Math.abs(Q)/N,z=Math.min((K-G-720)/R,(H-A-720)/j),P=Math.min(($.top-$.bottom)/$.zoom,z),O=J.target,k=(d,m,C)=>Math.max(m,Math.min(C,d));O.y=k(O.y,-10,100);let w=P*R/2,b=P*j/2,x=O.y*M*L,i=O.y*M*Q;O.x=k(O.x,Math.max(X[0],G+360+w+x),Math.min(X[2],K-360-w+x)),O.z=k(O.z,Math.max(X[1],A+360+b+i),Math.min(X[3],H-360-b+i));let u=P*0.65*M+500,s=Math.max(3600,u+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(s).add(O);let r=($.top-$.bottom)/P,y=s+u+400;if(Math.abs($.zoom-r)>0.0000000001||Math.abs($.far-y)>0.001)$.zoom=r,$.far=y,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as G8 from"three";function p0($){let J=new G8.OrthographicCamera,X=new G8.Matrix4,G=new G8.Matrix4,A=new G8.Vector2,K=new G8.Vector4,H={texture:null,crop:K,drawn:!1,ceiling:1},B=new Map,D=null,U="",L=!1,Q=!1,N=[0,0,0,0],M=[],_=new G8.Vector3;function R(z,P){let O=1/0,k=1/0,w=-1/0,b=-1/0;for(let x of M)for(let i=0;i<8;i++){_.set(i&1?x.max.x:x.min.x,i&2?x.max.y:x.min.y,i&4?x.max.z:x.min.z).applyMatrix4(G);let u=(_.x+1)/2*z,s=(_.y+1)/2*P;O=Math.min(O,u),k=Math.min(k,s),w=Math.max(w,u),b=Math.max(b,s)}return O=Math.max(N[0],Math.floor(O)-2),k=Math.max(N[1],Math.floor(k)-2),w=Math.min(N[2],Math.ceil(w)+2),b=Math.min(N[3],Math.ceil(b)+2),w>O&&b>k?[O,k,w-O,b-k]:null}function j(z){X.copy(G).multiply(z.matrixWorld).multiply(z.projectionMatrixInverse);let P=X.elements;K.set(P[0],P[5],(1+P[12]-P[0])/2,(1+P[13]-P[5])/2)}return{get damageDraw(){return Boolean(H.damageDraw)},invalidate(){L=!1,M.length=0},damage(z){if(!L)return;for(let P of z)M.push(P.clone())},get scissored(){return N[2]-N[0]<(D?.width||0)||N[3]-N[1]<(D?.height||0)},release(){for(let z of B.values())z.dispose();B.clear(),D=null,U="",H.texture=null,L=!1},capture(z,P,O=1,k=4,w=0){if(z.updateMatrixWorld(),$.getDrawingBufferSize(A),O<1)A.set(Math.max(1,Math.round(A.x*O)),Math.max(1,Math.round(A.y*O)));k=Math.min(k,$.capabilities.maxSamples);let b=O+"/"+k;if(b!==U)U=b,L=!1,D=B.get(U)||null;H.drawn=!1;let x=0.87,i=Math.ceil(A.y*(1/x-1)/2),u=w?Math.ceil(A.y*0.75):0,s=(z.top-z.bottom)/z.zoom/A.y,r=w?Math.min(i+u,Math.max(i,Math.ceil(w/s))):0,y=A.x+2*Math.ceil(A.x*(1/x-1)/2),d=A.y+2*i+u;if(!D){D=new G8.WebGLRenderTarget(y,d,{minFilter:G8.LinearFilter,magFilter:G8.LinearFilter,generateMipmaps:!1,samples:k}),B.set(U,D);for(let[Y1,X1]of B)if(B.size>2&&X1!==D)X1.dispose(),B.delete(Y1)}else if(D.width!==y||D.height!==d)D.setSize(y,d),L=!1;if(L)j(z);if(L)K.z=Math.round(K.z*y)/y,K.w=Math.round(K.w*d)/d;let m=K.z*y,C=K.w*d,$1=m+K.x*y,J1=Math.min(d,C+K.y*d+r),Q1=16,N1=!L||J.quaternion.angleTo(z.quaternion)>0.000001||Math.abs(K.x*y/A.x-1)>0.00001||Math.abs(K.y*d/A.y-1)>0.00001;if(N1||m<N[0]+(w&&N[0]>0?Q1:0)-0.001||C<N[1]-0.001||$1>N[2]-(w&&N[2]<y?Q1:0)+0.001||J1>N[3]+0.001||C+K.y*d>N[3]+0.001){J.copy(z),J.left*=y/A.x,J.right*=y/A.x;let Y1=z.top+z.bottom+u*(z.top-z.bottom)/A.y/z.zoom,X1=(z.top-z.bottom)*(A.y+2*i+u)/A.y/2;J.top=Y1/2+X1,J.bottom=Y1/2-X1,J.updateProjectionMatrix(),J.updateMatrixWorld(),G.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let x1=(y-A.x)/2,g1=Q&&N1,E1=w?Math.min(d,2*i+A.y+r):d;if(g1)N.splice(0,4,Math.max(0,x1-(w?Q1:0)),i,Math.min(y,x1+A.x+(w?Q1:0)),w?E1:i+A.y);else N.splice(0,4,0,0,y,E1);let t1=$.getRenderTarget();D.scissor.set(N[0],N[1],N[2]-N[0],N[3]-N[1]),D.scissorTest=g1,$.setRenderTarget(D);try{P(J)}finally{D.scissorTest=!1,D.scissor.set(0,0,y,d),$.setRenderTarget(t1)}L=!0,H.drawn=!0,M.length=0,j(z),Q=!0}else if(M.length){let Y1=R(y,d);if(M.length=0,Y1){let X1=$.getRenderTarget();D.scissor.set(...Y1),D.scissorTest=!0,$.setRenderTarget(D),H.damageDraw=!0;try{P(J)}finally{H.damageDraw=!1,D.scissorTest=!1,D.scissor.set(0,0,y,d),$.setRenderTarget(X1)}H.drawn=!0}Q=!1}else Q=!1;return H.texture=D.texture,H.ceiling=N[3]/d,H}}}import*as c2 from"three";import*as c0 from"three";var m0={"art/3d/campus-first.bin.gz":{revision:"fef7eb6003a85723",scale:0.06,sha:"cb7c6726fcf81b6b",source:"art/3d/catalog.json",triangles:29177},"art/3d/geography-first.webp":{revision:"196b61d0c6010a53",sha:"5616a4f74312468a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"728b6ab0cd5db4f4",sha:"aa4312e76a170ebc",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"333e2278e7405dc2",sha:"0cb1b29662bbbfe5",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"efbaf5ba8fd248d2",sha:"f39c41cf124ed50b",source:"art/tsinghua/terrain.dat"}};function W8($,J){let X=globalThis.campusEarly,G=X?.get($);if(G)return X.delete($),G;return fetch($,J)}function r3($){let J=m0[$]?.revision;return J?$+"?v="+J:$}function W3($){let J=r3($);return globalThis.campusEarly?.has(J)?J:null}function T3(){let $;return{promise:new Promise((X)=>{$=X}),open:$}}var d0=T3(),l0=T3(),o0=T3(),S3=d0.promise,u8=l0.promise,A6=o0.promise;function n0(){l0.open()}var Z3=u8.then(()=>t8()),s0=T3(),V3=s0.promise.then(()=>t8());function i0(){s0.open()}function r0(){d0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function a0(){o0.open()}var t8=()=>A6.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function E6($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let X=URL.createObjectURL($);try{let G=new Image;return G.src=X,await G.decode(),G}finally{URL.revokeObjectURL(X)}}async function K8($,{priority:J,cache:X,flipY:G=!1}={}){let A={...J&&{priority:J},...X&&{cache:X}},K=await(J||X?fetch($,A):W8($));if(!K.ok)throw Error($+" "+K.status);let H=await E6(await K.blob(),G),B=new c0.Texture(H);return B.flipY=G&&!(globalThis.ImageBitmap&&H instanceof ImageBitmap),B.needsUpdate=!0,B}import*as O8 from"three";function j3($,J,X,G){let A=X.reduce((_,R)=>_+R.position.length/3,0),K=Object.fromEntries(Object.entries(G).map(([_,R])=>[_,new Float32Array(A*R)])),H=Object.fromEntries(Object.entries(K).map(([_,R])=>[_,new O8.BufferAttribute(R,G[_])])),B=()=>{let _=new O8.BufferGeometry;for(let[R,j]of Object.entries(H))_.setAttribute(R,j);return _},D=[],U=K.position,L=new O8.Vector3,Q=0;for(let _ of X){let R=_.position.length/3;for(let[O,k]of Object.entries(K))k.set(_[O],Q*G[O]);let j=B();j.setDrawRange(Q,R);let z=j.boundingBox=new O8.Box3;for(let O=Q;O<Q+R;O++)z.expandByPoint(L.fromArray(U,O*3));j.boundingSphere=z.getBoundingSphere(new O8.Sphere);let P=new O8.Mesh(j,J);$.add(P),D.push(P),Q+=R}let N=B();N.boundingBox=D.reduce((_,R)=>_.union(R.geometry.boundingBox),new O8.Box3),N.boundingSphere=N.boundingBox.getBoundingSphere(new O8.Sphere);let M=new O8.Mesh(N,J);return M.visible=!1,$.add(M),{setWide(_){if(M.visible===_)return;M.visible=_;for(let R of D)R.visible=!_}}}var a3=null;function t0($){a3=$}function d8($,J){if(!a3){J();return}let X=!1,G=()=>{if(!X)X=!0,J()};a3($).then(G,G)}var l8=-1,z3=-0.5,e0=2.5;var $5="art/tsinghua/";async function F3($){return h2($5+$+".json",{options:{cache:"no-cache"},fetcher:W8})}async function J5(){await u8;let[$,J,X]=await Promise.all([h2($5+"street-mesh.bin.gz",{read:"blob"}),F3("field-lines"),F3("oneway")]),G=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(G.length%7)throw Error("Incomplete regional pavement mesh");return{packed:G,lines:J,directions:X}}function Z5($,J,X,G){let A=new c2.Group,K=new Map,H=null,B=!1,D=()=>new c2.BufferGeometry().setAttribute("position",new c2.Float32BufferAttribute([],3)),U=new c2.Mesh(D(),new c2.MeshBasicMaterial({color:14737102,side:c2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1})),L=new c2.Mesh(D(),new c2.MeshBasicMaterial({color:16772013,side:c2.DoubleSide}));L.visible=!1,A.add(L),$.add(A,U),Promise.all([X,t8()]).then(([N])=>Q(N)).catch((N)=>console.error("Regional streets",N));function Q({packed:N,lines:M,directions:_}){let R=new c2.ShaderMaterial({uniforms:J.thematic,side:c2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${Q8}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let P=0;P<N.length;P+=7){let O=N[P+6],k=Math.floor(N[P]/24000)+","+Math.floor(N[P+1]/24000);if(!K.has(k))K.set(k,{pos:[],kind:[]});let w=K.get(k);for(let b=0;b<3;b++){let x=N[P+b*2]/100,i=N[P+b*2+1]/100,u=O===1?0.19:O===2?0.11:O===3?0.13:0.23+(O-4)*0.035;w.pos.push(x,J.height(x,i)+u,i),w.kind.push(O)}}if(K.size)H=j3(A,R,[...K.values()].map((P)=>({position:P.pos,roadType:P.kind})),{position:3,roadType:1}),H.setWide(B),A.traverse((P)=>{if(P.isMesh)P.renderOrder=z3});let j=[];for(let P of M)for(let O=1;O<P.length;O++){let s=function(r,y){let d=k[0]+(w[0]-k[0])*r+x*y,m=k[1]+(w[1]-k[1])*r+i*y;return[d,J.height(d,m)+0.06,m]},k=P[O-1],w=P[O],b=Math.hypot(w[0]-k[0],w[1]-k[1]);if(b<0.01)continue;let x=(w[1]-k[1])*0.09/b,i=(k[0]-w[0])*0.09/b,u=Math.ceil(b/3);for(let r=0;r<u;r++){let y=r/u,d=(r+1)/u;for(let m of[s(y,-1),s(d,-1),s(d,1),s(y,-1),s(d,1),s(y,1)])j.push(...m)}}U.geometry.dispose(),U.geometry=new c2.BufferGeometry,U.geometry.setAttribute("position",new c2.Float32BufferAttribute(j,3));let z=[];for(let[P,O,k,w]of _)for(let[b,x]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let i=P+b*k-x*w,u=O+b*w+x*k;z.push(i,J.height(i,u)+0.53,u)}L.geometry.dispose(),L.geometry=new c2.BufferGeometry,L.geometry.setAttribute("position",new c2.Float32BufferAttribute(z,3)),G()}return{roads:A,sports:U,guide:L,setWide(N){B=N,H?.setWide(N)}}}import*as w1 from"three";function F6($,J,X,G,A){let K=document.createElement("canvas");K.width=K.height=$*2;let H=K.getContext("2d");if(!H)return"none";H.scale(2,2),H.lineCap="round";let B=X==="rain"||X==="mixed"||X==="hail",D=B?J?14800:10500:J?22500:16500,U=Math.round($*$*G/D),L=Math.ceil(Math.sqrt(U)),Q=Math.ceil(U/L);for(let N=0;N<U;N++){let M=(N%L+0.09+Math.random()*0.82)*$/L,_=(Math.floor(N/L)+0.12+Math.random()*0.7)*$/Q,R=0.65+Math.random()*0.35;if(H.globalAlpha=R,H.beginPath(),X==="rain"||B&&N%3!==0){let j=(J?10:6)*R;H.moveTo(M,_),H.lineTo(M+j*0.16,_+j),H.lineWidth=J?1.1:0.9,H.strokeStyle=J?"#eaf3f986":A?"#bdd6e85c":"#cbdce672",H.stroke()}else H.arc(M,_,(X==="grains"||X==="hail"?1.1:J?1.9:1.25)*R,0,2*Math.PI),H.fillStyle=J?"#fffef0ec":"#dfecf5bb",H.fill()}return"url("+K.toDataURL()+")"}function X5($,J){let X=$.querySelector(".sky-wash"),G=matchMedia("(prefers-reduced-motion: reduce)"),A=new Map,K="clear",H=!1,B=!1,D=!0;function U(){let{particles:L,rain:Q,snow:N}=X3[K],M=D&&!H&&!document.hidden&&!G.matches&&L&&$.isConnected;if(M){let _=K+(B?"-night":"");if(J.dataset.tile!==_){if(!A.has(_))A.set(_,[331,463].map((z,P)=>F6(z,P===1,L,(L==="rain"?0.75:0.45)+3.6*Math.max(Q*Q,N*N),B)));let[R,j]=A.get(_);J.style.setProperty("--far-particles",R),J.style.setProperty("--near-particles",j),J.dataset.tile=_,J.dataset.weather=["rain","hail"].includes(L)?"rain":"snow",J.dataset.heavy=String(N>0.8)}}J.hidden=!M}return document.addEventListener("visibilitychange",U),G.addEventListener("change",U),{update(L,Q,N,M){K=L,B=Q<0.35,D=M,X.hidden=!M;let _=X3[L],R=_.cloud>0.3||_.haze>0.7||_.snow>0.15||_.rain>0.25,j=(k,w,b)=>{return k=Math.min(1,Math.max(0,(k-w)/(b-w))),k*k*(3-2*k)},z=1-j(N,4,16),P=1-j(N,-4,0.5),O=1-j(N,-9,-4);X.dataset.tone=R&&!B?_.snow>0.15?"snow":_.haze>0.7?"fog":_.rain>0.25?"rain":"cloud":"sky";for(let[k,w]of[["--golden",z],["--blue",P],["--night",R?1:O]])X.style.setProperty(k,w.toFixed(3));U()},suspend(){H=!0,U()},resume(){H=!1,U()}}}var q2=w1.MathUtils.smoothstep,C6={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},q6=new w1.Vector3;function Q5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function K5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var K3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function R6($){let J=i3($),{alt:X}=$,G=1+0.6*(1-q2(X,2,12))*(1-q2(-X,1.5,7));if(G>1){for(let N of["sky","ground"])J[N]=J[N].map((M)=>M*G);J.beam=J.beam.map((N)=>N*(1+(G-1)*0.5))}let A=q2(X,3,14);if(A<=0)return Y5(J,$);let K=i3({...$,alt:Math.max(X,55),daylight:1}),H=K3(J.beam),B=K3(K.beam);if(H>0.0001&&B>0.0001)J.beam=J.beam.map((N,M)=>N+(K.beam[M]*H/B-N)*0.85*A);let D=(N)=>K3(N.beam)*Math.max(0,Math.sin(X*Math.PI/180))+K3(N.sky),U=Math.max(0,Math.sin(55*Math.PI/180)),L=K3(K.beam)*U+K3(K.sky),Q=1+(Math.min(1.25,Math.max(1,Math.sqrt(L/Math.max(0.05,D(J)))))-1)*A;for(let N of["beam","sky","ground"])J[N]=J[N].map((M)=>M*Q);return Y5(J,$)}var M3=($,J,X)=>$.map((G,A)=>G+(J[A]-G)*X);function Y5($,{alt:J,cloud:X,rain:G,snow:A,haze:K}){let H=Math.max(0,1-X*1.6)*Math.max(0,1-G*2)*Math.max(0,1-A*2)*(1-0.5*K),B=q2(J,-8,-3.5)*(1-q2(J,9,22))*H;if(B<=0)return $;let D=Math.min(1,Math.max(0,(J-0.5)/14)),U=[1,0.56+0.35*D,0.27+0.5*D**1.3],L=K3(U),Q=(1+0.32*q2(J,0,8))*q2(J,-1,3)*(1-X*0.94),N=U.map((R)=>R/L*Q),M=M3(M3([0.32,0.42,0.64],[0.44,0.46,0.55],q2(J,-2.5,0.5)),[0.36,0.41,0.52],q2(J,1,6)),_=M.map((R,j)=>R*[0.66,0.63,0.55][j]+N[j]*0.2*[1,0.93,0.8][j]);return{beam:M3($.beam,N,B),sky:M3($.sky,M,B),ground:M3($.ground,_,B)}}function T6({alt:$,cloud:J,rain:X,snow:G,haze:A}){let K=Math.max(0,1-J*1.6)*Math.max(0,1-X*2)*Math.max(0,1-G*2),H=q2($,-3.5,0.5)*(1-q2($,7,18))*K*(1+0.6*A);return M3([1,0.55,0.3],[1,0.78,0.52],q2($,-2,10)).map((B)=>B*H*(0.1+0.06*(1-q2($,2,9))))}function H5($,J,X,G,A,K,H,B,D){let U=X5(B("view"),B("precipitation")),L=C3(),Q=L.date,N=L.minutes,M="clear",_=!0,R=!0,j=!0,z=null,P,O=null,k=0,w=!0,b=0,x=null,i=!1,u="campus-weather-beijing-v2";try{let a=JSON.parse(localStorage.getItem(u));if(a)x=e3(a)}catch{}let s=39.992,r=116.304,y="",d,m,C="",$1=-1,J1=new w1.Color,Q1=new w1.Color(2898514),N1=new w1.Color(15197654),Y1=new w1.Color(11197178),X1=new w1.Color(14411241),x1=new w1.Color(13547952),g1=new w1.Color(14861988),E1=new w1.Color(4874902),t1=new w1.Color,$2=()=>Math.min(j2().shadowSize,J.capabilities.maxTextureSize),O2=$2(),J2=new w1.WebGLRenderTarget(O2,O2,{minFilter:w1.NearestFilter,magFilter:w1.NearestFilter,generateMipmaps:!1}),D1=new w1.OrthographicCamera;D1.layers.set(2);let g=new w1.MeshDepthMaterial({depthPacking:w1.RGBADepthPacking,side:w1.DoubleSide}),e=v0(J,P1,g);Y8(()=>{j=!0,K()});let V1=new w1.Color(16777215),T1=new w1.Vector3(760,0,-900),h1=new w1.DataTexture(new Uint8Array([255,255,255,255]),1,1);h1.needsUpdate=!0;let o1=B("view").querySelector(".sky-wash"),Z1,F1=[],b1=[],v1=0,Y=1,F=!1,f="",V,T=new w1.Vector3;for(let a of[G.bounds[0],G.bounds[2]])for(let K1 of[G.bounds[1],G.bounds[3]])for(let i1 of[-20,150])F1.push(new w1.Vector3(a,i1,K1));P1.envShadow.value=J2.texture,P1.envMapSize.value=O2,P1.envShadowNear.value=h1;let W=new w1.OrthographicCamera;W.layers.set(2);let I=()=>j2().shadowSize>=2048?Math.min(j2().shadowSize,J.capabilities.maxTextureSize):0,q=null,h="",l=0,t=!1,G1=[],O1=250,M1=[],C1=!1,R1=!1,p1=!1,W1=0,j1="",A1=new w1.Scene,c1=new w1.OrthographicCamera(-1,1,1,-1,0,1),Z2=new w1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});A1.add(new w1.Mesh(new w1.PlaneGeometry(2,2),Z2)),A1.children[0].frustumCulled=!1;function s1(a,K1){if(!C1){for(let a1=M1.length-1;a1>=0;a1--)if(M1[a1].into===a)M1[a1].staging.dispose(),M1.splice(a1,1);K1(a);return}let i1=M1.find((a1)=>a1.into===a);if(!i1)i1={into:a,staging:new w1.WebGLRenderTarget(a.width,a.height,{minFilter:w1.NearestFilter,magFilter:w1.NearestFilter,generateMipmaps:!1})},M1.push(i1);i1.elapsed=0,i1.last=void 0,K1(i1.staging)}function B2(){if(!M1.length)return;let a=performance.now(),K1=J.getRenderTarget(),i1=J.autoClear;J.autoClear=!1;for(let a1=M1.length-1;a1>=0;a1--){let r1=M1[a1];r1.elapsed=(r1.elapsed||0)+(r1.last===void 0?0:Math.min(50,Math.max(0,a-r1.last))),r1.last=a;let Q2=Math.min(1,r1.elapsed/O1);if(Z2.uniforms.source.value=r1.staging.texture,Z2.uniforms.level.value=Q2,J.setRenderTarget(r1.into),J.render(A1,c1),Q2>=1)r1.staging.dispose(),M1.splice(a1,1)}if(J.setRenderTarget(K1),J.autoClear=i1,M1.length&&!W1)W1=requestAnimationFrame(()=>{W1=0,K()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:M1.length,near:h,region:f,texel:P1.envShadowTexel.value,fade:P1.envNearInfo.value.w});let Y2=new w1.Vector3,f2=new w1.Vector3,a2=new w1.Vector3,X2=new w1.Vector3;Y8(()=>{let a=I();if(q&&q.width!==a)q.dispose(),q=null,h="",P1.envNearInfo.value.z=0,P1.envShadowNear.value=h1,K();let K1=$2();if(K1===J2.width)return;J2.setSize(K1,K1),P1.envMapSize.value=K1,j=!0,K()});let B8=null;function t2(){B8??=u8.then(()=>K8("art/environment/lamps.webp")).then((a)=>{a.format=w1.RedFormat,P1.envLampMap.value=a,K()},(a)=>{B8=null,console.warn("Lamp map",a)})}let[L1,I1,L2,H2]=G.bounds;P1.envLampBounds.value.set(L1,I1,L2-L1,H2-I1);let p2=new w1.BufferGeometry;p2.setAttribute("position",new w1.Float32BufferAttribute(G.lamps.flatMap(([a,K1])=>[a,A(a,K1)+5.2,K1]),3));let Z8=new w1.Points(p2,new w1.ShaderMaterial({uniforms:P1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.5+projectionMatrix[1][1]*220.,2.5,9.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.72,.44),vec3(1.,.94,.79),core),envDark*(1.-.72*smoothstep(350.,1800.,envSpan))*(.70*core+.26*glow));}"}));$.add(Z8);function N2(){m=t3(Q,N,s,r);let a=Q+" "+s.toFixed(3)+" "+r.toFixed(3);if(a!==y)y=a,d=B5(Q,s,r),B("env-transit").textContent="太阳正午 "+Q3(d[2])+"　高度 "+t3(Q,d[2],s,r).apparent.toFixed(1)+"°";let K1=m.apparent,i1=q2(K1,-8,5),a1=1-q2(K1,1,29),r1=X3[M],Q2=O??r1.cloud,V2=r1.rain,E2=r1.snow,C2=r1.haze;if(z){let _1=q2(performance.now()-z.start,0,6000);if(Q2=w1.MathUtils.lerp(z.from.x,Q2,_1),V2=w1.MathUtils.lerp(z.from.y,V2,_1),E2=w1.MathUtils.lerp(z.from.z,E2,_1),C2=w1.MathUtils.lerp(z.from.w,C2,_1),clearTimeout(P),_1<1&&D()&&!document.hidden)P=setTimeout(N2,450);else z=null}if(w&&Number.isFinite(x?.bearing)&&Number.isFinite(x.wind)){let _1=x.bearing*Math.PI/180;P1.envWind.value.set(-Math.sin(_1),Math.cos(_1),x.wind)}else P1.envWind.value.set(0.86,0.51,2.5);let V8=q2(K1,4,35),e2=(Date.parse(Q+"T12:00Z")-Date.parse(Q.slice(0,4)+"-01-01T12:00Z"))/86400000+1,H8=e2>=355||e2<=46;P1.envIce.value=Number(H8||!w&&M==="heavySnow");let A8=R6({alt:K1,cloud:Q2,rain:V2,snow:E2,haze:C2,day:e2,twilight:i1,daylight:V8});P1.envSun.value.fromArray(m.direction),P1.envBeam.value.fromArray(A8.beam),P1.envSky.value.fromArray(A8.sky),P1.envGround.value.fromArray(A8.ground),P1.envGlow.value.fromArray(T6({alt:K1,cloud:Q2,rain:V2,snow:E2,haze:C2}));let l2=q2(K1,-6,-1.5)*(1-q2(K1,2,9))*(1-Q2*0.82)*(1-C2*0.6);if(P1.envSky.value.x+=0.045*l2,P1.envSky.value.y+=0.012*l2,P1.envDark.value=1-q2(K1,-6,-0.5),P1.envDark.value>0.01)t2();let L8=1-q2(K1,-9,-2);if(L8>0)for(let[_1,e1]of[["envSky",[0.6,0.62,0.66]],["envGround",[0.58,0.58,0.6]]])P1[_1].value.set(...P1[_1].value.toArray().map((y1,l1)=>y1*(1-(1-e1[l1])*L8)));U.update(M,i1,K1,R),B("view").parentElement.classList.toggle("night-ui",R&&K1<-1.5),P1.envWeather.value.set(Q2,V2,E2,C2);let o2=(Date.parse(Q+"T12:00Z")-Date.parse(Q.slice(0,4)+"-01-01T12:00Z"))/86400000+1,E=q2(o2,68,114)*(1-q2(o2,285,325)),v=q2(o2,64,90)*(1-q2(o2,99,135)),c=q2(o2,245,295)*(1-q2(o2,306,331));P1.envPhenology.value.set(E,v,c,1-E),X.season(E,o2),J1.copy(Q1).lerp(Y1,i1).lerp(x1,l2*0.53).lerp(X1,Q2*0.8*i1);let n=Math.max(0,1-Q2*1.6)*Math.max(0,1-V2*2)*Math.max(0,1-E2*2)*(1-0.5*C2);if(n>0)t1.copy(Q1).lerp(E1,q2(K1,-9,-4)).lerp(g1,q2(K1,-4,0.5)).lerp(Y1,q2(K1,8,22)).lerp(X1,Q2*0.8*i1),J1.lerp(t1,n);$.background=R?J1:N1,P1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),Z8.visible=R&&P1.envDark.value>0.04,B("env-date-value").textContent=Q,B("env-time-value").textContent=Q3(N),B("env-date").value=Q,B("env-time").value=Q3(N),B("env-slider").value=N,B("env-weather").value=w?"auto":M;for(let _1 of document.querySelectorAll("#env-weather-chips button"))_1.setAttribute("aria-pressed",String(_1.dataset.value===(w?"auto":M)));B("env-slider").style.setProperty("--progress",N/1439*100+"%"),B("env-live").setAttribute("aria-pressed",String(_)),B("env-sun").textContent="太阳高度 "+m.apparent.toFixed(1)+"°　方位 "+m.azimuth.toFixed(1)+"°",B("env-events").textContent="日出 "+Q3(d[0])+"　日落 "+Q3(d[1]),B("env-shadow-length").textContent=K1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(K1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let q1=R?Math.min(1,0.6+0.4*i1):1;if($1!==q1)$1=q1,$.traverse((_1)=>{if(_1.material?.isMeshBasicMaterial)_1.material.userData.dayColor??=_1.material.color.clone(),_1.material.color.copy(_1.material.userData.dayColor).multiplyScalar(q1**2)});let z1=[Q,N,Math.round(r*10),Math.round(s*10),E,R].join("/");j=j||z1!==C,C=z1,K()}function m2(a=!1){let K1=R&&m.apparent>0;if(a){if(j||t||R1||M1.length||K1&&X.version!==l)K();return}P1.envShadowOn.value=K1?1:0;let i1=R&&j2().ambientOcclusion&&b1.length>0&&v1<=1280;if(P1.envAO.value=i1&&F?Y:0,C1=!1,K1&&X.version!==l)if(l=X.version,C1=!p1,P1.envNearInfo.value.z>0)h="";else t=!0;if(R1&&!j)R1=!1,C1=!p1,j=t=!0;else if(j)R1=!1;if((j||t)&&(K1||i1)){let a1=j;if(j=!1,t=!1,i1&&a1){let r1=C1&&F;e.render($,b1,1024,r1?s1:void 0),F=!0,P1.envAO.value=Y}if(K1)A2(),h=""}if(K1)D2();else P1.envNearInfo.value.z=0;C1=!1,B2()}function b2(a,K1){let{background:i1,overrideMaterial:a1}=$,r1=J.getRenderTarget();$.background=V1,$.overrideMaterial=g;let Q2=X.group;if(Q2)Q2.visible=!1;if(J.setRenderTarget(a),J.render($,K1),Q2)Q2.visible=!0;$.overrideMaterial=a1;let V2=P1.envShadow.value,E2=P1.envShadowNear.value;P1.envShadow.value=h1,P1.envShadowNear.value=h1,X.renderShadow?.(J,$,K1),P1.envShadow.value=V2,P1.envShadowNear.value=E2,J.setRenderTarget(r1),$.background=i1}function D2(){let a=I(),K1=1/0,i1=-1/0,a1=1/0,r1=-1/0;for(let H8 of G1)Y2.copy(H8).applyMatrix4(D1.matrixWorldInverse),K1=Math.min(K1,Y2.x),i1=Math.max(i1,Y2.x),a1=Math.min(a1,Y2.y),r1=Math.max(r1,Y2.y);let Q2=G1.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(i1-K1,r1-a1)))):1/0,V2=a>0?Q2/a/P1.envShadowTexel.value:1;if(V2>=0.75){P1.envNearInfo.value.z=0;return}P1.envNearInfo.value.w=q2(Math.log(0.75/V2),0,Math.log(1.875));let E2=Q2/8,C2=Math.round((K1+i1)/2/E2)*E2,V8=Math.round((a1+r1)/2/E2)*E2,e2=Q2+"/"+C2+"/"+V8;if(e2!==h||!q){let H8=e2===j1&&q;if(!q)q=new w1.WebGLRenderTarget(a,a,{minFilter:w1.NearestFilter,magFilter:w1.NearestFilter,generateMipmaps:!1});h=j1=e2,W.position.copy(D1.position),W.quaternion.copy(D1.quaternion),W.updateMatrixWorld(),Object.assign(W,{left:C2-Q2/2,right:C2+Q2/2,bottom:V8-Q2/2,top:V8+Q2/2,near:D1.near,far:D1.far}),W.updateProjectionMatrix(),P1.envNearMatrix.value.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),P1.envShadowNear.value=h1,P1.envNearInfo.value.z=0;let A8=C1;C1=C1&&Boolean(H8),s1(q,(l2)=>b2(l2,W)),C1=A8,P1.envShadowNear.value=q.texture,P1.envNearInfo.value.x=a}P1.envNearInfo.value.z=1}function A2(){T.copy(P1.envSun.value),D1.position.copy(T1).addScaledVector(P1.envSun.value,6200),D1.lookAt(T1),D1.updateMatrixWorld();let a=new w1.Box3().setFromPoints((b1.length?b1:F1).map((r1)=>r1.clone().applyMatrix4(D1.matrixWorldInverse))),K1=Math.max(a.max.x-a.min.x,a.max.y-a.min.y,1)*1.01/J2.width+4/J2.width,i1=Math.floor((a.min.x-2)/K1)*K1,a1=Math.floor((a.min.y-2)/K1)*K1;Object.assign(D1,{left:i1,right:i1+K1*J2.width,bottom:a1,top:a1+K1*J2.height,near:Math.max(0.1,-a.max.z-5),far:-a.min.z+5}),D1.updateProjectionMatrix(),P1.envShadowMatrix.value.multiplyMatrices(D1.projectionMatrix,D1.matrixWorldInverse),P1.envShadowTexel.value=(D1.right-D1.left)/J2.width,s1(J2,(r1)=>b2(r1,D1))}function D8(){clearTimeout(P),z=null,k++,i=!1,O=null,B("env-report").replaceChildren(),B("weather-details").hidden=!0}function P2(){_=!1,N2(),H()}B("env-date").onchange=(a)=>{if(Q5(a.target.value))Q=a.target.value;P2()},B("env-time").onchange=(a)=>{let K1=K5(a.target.value);if(K1!==null)N=K1;P2()},B("env-slider").oninput=(a)=>{N=Number(a.target.value),P2()},B("env-weather").onchange=(a)=>{if(D8(),w=a.target.value==="auto",w)b=0,k2();else M=a.target.value;N2(),H()},B("env-presets").onchange=(a)=>{if(a.target.value)Q=Q.slice(0,4)+"-"+C6[a.target.value],a.target.value="",P2()},B("env-live").onclick=()=>{if(_=!_,_)({date:Q,minutes:N}=C3());N2(),H()},B("env-noon").onclick=()=>{N=d[2],P2()},B("env-night").onclick=()=>{N=1260,P2()};function I8(a=""){let K1=B("env-report");if(!x){K1.textContent=a;return}M=x.key,O=x.cloud,B("weather-readings").replaceChildren(...x.measurements.flatMap(([r1,Q2,V2])=>{let E2=document.createElement("dt"),C2=document.createElement("dd");return E2.textContent=r1,C2.textContent=Q2+V2,[E2,C2]})),B("weather-details").hidden=!1;let a1=document.createElement("a");a1.href="https://open-meteo.com/en/docs",a1.target="_blank",a1.rel="noreferrer",a1.textContent="Open-Meteo",K1.replaceChildren(a1," · 校园网格 "+x.time.replace("T"," ")+" · "+x.label+" · "+x.temperature+" °C"+(a?" · "+a:""))}async function k2(){if(!w||!D()||document.hidden||i||Date.now()<b)return;i=!0;let a=++k;I8(x?"更新中":"正在读取校园网格天气…");try{let K1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),i1=await fetch("https://api.open-meteo.com/v1/forecast?"+K1,{signal:AbortSignal.timeout(9000)});if(!i1.ok)throw Error("weather");let{current:a1}=await i1.json();if(a!==k)return;let r1=e3(a1);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(r1.key!==M||Math.abs(r1.cloud-(O??X3[M].cloud))>0.03))z={from:P1.envWeather.value.clone(),start:performance.now()};x=r1;try{localStorage.setItem(u,JSON.stringify(a1))}catch{}b=Date.now()+900000,I8(),N2()}catch{if(a!==k)return;b=Date.now()+120000,I8(x?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(a===k)i=!1}}B("env-grid").onclick=()=>{D8(),w=!0,b=0,k2(),N2(),H()};let k8=B("env-button"),R2=B("env-panel");function y2(a){w3(R2,k8,a)}k8.onclick=()=>y2(k8.getAttribute("aria-expanded")!=="true"),k8.addEventListener("keydown",(a)=>{if(a.key==="Escape")y2(!1)}),B("view").parentElement.addEventListener("pointerdown",(a)=>{if(!R2.hidden&&!R2.contains(a.target)&&!k8.contains(a.target)&&!(k3()&&a.target.closest("#orbit-canvas,#pins"))&&!a.target.closest(".zoom,.orientation"))y2(!1)}),R2.addEventListener("keydown",(a)=>{if(a.key==="Escape")y2(!1),k8.focus()});let d2=()=>{if(!D()||document.hidden)return;if(k2(),!_)return;let a=C3();if(a.date!==Q||a.minutes!==N)({date:Q,minutes:N}=a),N2()};return setInterval(d2,1e4),document.addEventListener("visibilitychange",d2),N2(),{renderShadow:m2,suspend(){U.suspend(),clearTimeout(P),z=null},resume(){U.resume()},invalidate(){j=!0,$1=-1,N2()},recast(){R1=!0,$1=-1,N2()},motion(a){p1=a},focus(a,K1){if(o1.dataset.tone==="sky"&&m.apparent<16&&m.apparent>-9){let l2=Math.atan2(K1.position.x-a.x,K1.position.z-a.z),L8=Math.cos(l2)*P1.envSun.value.x-Math.sin(l2)*P1.envSun.value.z,o2=Math.round(50+L8*64);if(o2!==Z1)Z1=o2,o1.style.setProperty("--sun-side",o2+"%")}let i1=(K1.right-K1.left)/K1.zoom,a1=(K1.top-K1.bottom)/K1.zoom;if(P1.envSpan.value=a1,G1.length=0,K1.matrixWorld.extractBasis(f2,a2,X2),X2.negate(),X2.y<-0.05)for(let l2 of[K1.left,K1.right])for(let L8 of[K1.top,K1.bottom])for(let o2 of[-4,30]){let E=Y2.copy(K1.position).addScaledVector(f2,l2/K1.zoom).addScaledVector(a2,L8/K1.zoom);G1.push(E.clone().addScaledVector(X2,(a.y+o2-E.y)/X2.y))}let r1=1/Math.max(0.33,(K1.position.y-a.y)/K1.position.distanceTo(a)),Q2=Math.max(i1,a1*r1)+Math.min(1100,150/Math.max(0.07,P1.envSun.value.y)),V2=[320,640,1280,2560].find((l2)=>l2>=Q2),E2=Math.min(1,Math.max(0,Math.log(Q2/400)/Math.log(3.2)));Y=1-E2*E2*(3-2*E2);let C2=V2?Math.round(a.x/(V2*0.75))*V2*0.75:0,V8=V2?Math.round(a.z/(V2*0.75))*V2*0.75:0,e2=[V2,C2,V8].join("/");if(e2!==f){if(f=e2,j=!0,F=!1,b1.length=0,v1=V2||0,V2)for(let l2 of[-V2,V2])for(let L8 of[-V2,V2])for(let o2 of[-20,150])b1.push(new w1.Vector3(C2+l2,o2,V8+L8))}P1.envFocus.value.copy(a),P1.envEye.value.copy(q6.subVectors(a,K1.position).normalize());let H8=39.992-a.z/111034.48,A8=116.304+a.x/85403.82;if(Math.max(Math.abs(H8-s),Math.abs(A8-r))>=0.0001)s=H8,r=A8,N2(),clearTimeout(V),V=setTimeout(()=>{if(R&&m.apparent>0&&T.angleTo(P1.envSun.value)>0.0004)j=!0,K()},180)},physical(a){R=a,P1.envPhysical.value=Number(a),j=!0,N2()},write(a){if(!_)a.set("date",Q),a.set("time",Q3(N));if(!w)a.set("weather",M);if(!w&&O!==null)a.set("cloud",O)},restore(a){let K1=w;D8();let i1=Number(a.get("cloud"));if(a.has("cloud")&&Number.isFinite(i1)&&i1>=0&&i1<=1)O=i1;let a1=K5(a.get("time")),r1=Q5(a.get("date"))?a.get("date"):null;if(_=a1===null&&!r1,{date:Q,minutes:N}=C3(),r1)Q=r1;if(a1!==null)N=a1;if(w=!Object.hasOwn(X3,a.get("weather")),M=w?x?.key||"clear":a.get("weather"),w){if(O=x?.cloud??null,!K1)b=0;I8(x?"":Date.now()<b?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),k2()}N2()}}}import*as n1 from"three";import*as $0 from"three";var N5=new Map;function g3($){let J=N5.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=K8("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((X)=>{return X.anisotropy=8,X}).catch((X)=>{throw J.retryAt=Date.now()+30000,X}),N5.set($,J);return J.promise}var J0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function W5(){P1.envTier.value=j2().surfaceDetail?G3.indexOf(r2.tier):0}W5();Y8(W5);function V5($=j2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var S6=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],j6=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],M5={materialInfo:{value:S6.map(($)=>new $0.Vector4(...$))},materialMean:{value:j6.map(($)=>new $0.Vector4(...$))}},G5=`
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
`;import*as m1 from"three";async function Z0($="art/3d/"){let J=(g,e)=>h2($+g,{read:e,fetcher:W8}),X=new m1.TextureLoader,G=["geography","sinolc"].map((g)=>W3($+g+"-first.webp")||$+g+".webp"),A=(g)=>j8((e)=>K8(g,e?{cache:"reload"}:void 0)),K=$==="art/tsinghua/",[H,B,D,U,L,Q,N,M]=await Promise.all([J("geography.json","json"),h2(r3($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:W8}),...G.map(A),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((g)=>A($+g)),K?A($+"ground-extent.png"):null]),_=new m1.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(_.needsUpdate=!0,M)M.format=m1.RedFormat,M.flipY=!1,M.generateMipmaps=!1,M.minFilter=m1.LinearFilter,M.magFilter=m1.LinearFilter,M.needsUpdate=!0;let R=()=>{},j=new Set;function z(g,e,V1=!1){if(j.has(g))return;j.add(g),X.load($+e,(T1)=>{if(T1.flipY=!1,T1.generateMipmaps=!1,T1.minFilter=m1.NearestFilter,T1.magFilter=m1.NearestFilter,V1)T1.format=m1.RedFormat;T1.needsUpdate=!0,C[g].value=T1,R()},void 0,()=>j.delete(g))}let P=new Int16Array(B);if(P.length!==H.cols*H.rows)throw Error("Terrain dimensions");for(let g=1;g<H.cols;g++)P[g]+=P[g-1];for(let g=1,e=H.cols;g<H.rows;g++)for(let V1=0;V1<H.cols;V1++,e++)P[e]+=P[e-H.cols]+(V1?P[e-1]-P[e-H.cols-1]:0);let[O,k,w,b]=H.bounds,x=H.step;function i(g,e){let V1=m1.MathUtils.clamp((g-O)/x,0,H.cols-1.00001),T1=m1.MathUtils.clamp((e-k)/x,0,H.rows-1.00001),h1=Math.floor(V1),o1=Math.floor(T1),Z1=o1*H.cols+h1,F1=V1-h1,b1=T1-o1;if(F1+b1<=1)return(P[Z1]+(P[Z1+1]-P[Z1])*F1+(P[Z1+H.cols]-P[Z1])*b1)/100;let v1=Z1+H.cols+1;return(P[v1]+(P[v1-1]-P[v1])*(1-F1)+(P[v1-H.cols]-P[v1])*(1-b1))/100}let u=new Float32Array(P.length*3);for(let g=0;g<H.rows;g++)for(let e=0;e<H.cols;e++){let V1=g*H.cols+e;u[3*V1]=O+x*e,u[3*V1+1]=P[V1]/100,u[3*V1+2]=k+x*g}let s=new m1.BufferAttribute(u,3),r=new Int16Array(P.length*3);for(let g=0;g<H.rows;g++)for(let e=0;e<H.cols;e++){let V1=g*H.cols+e,T1=e>0?V1-1:V1,h1=e<H.cols-1?V1+1:V1,o1=g>0?V1-H.cols:V1,Z1=g<H.rows-1?V1+H.cols:V1,F1=(P[T1]-P[h1])/(100*x*(h1-T1||1)),b1=(P[o1]-P[Z1])/(100*x*((Z1-o1)/H.cols||1)),v1=Math.hypot(F1,1,b1);r[3*V1]=Math.round(F1/v1*32767),r[3*V1+1]=Math.round(32767/v1),r[3*V1+2]=Math.round(b1/v1*32767)}let y=new m1.BufferAttribute(r,3,!0);for(let g of[U,L,Q,N])g.format=m1.RedFormat;for(let g of[D,U,L,Q,N])g.flipY=!1,g.generateMipmaps=!1,g.minFilter=m1.NearestFilter,g.magFilter=m1.NearestFilter,g.needsUpdate=!0;if(G.some((g)=>g.includes("-first.webp")))Z3.then(()=>Promise.all(["geography","sinolc"].map((g)=>A($+g+".webp")))).then(([g,e])=>{e.format=m1.RedFormat;for(let V1 of[g,e])V1.flipY=!1,V1.generateMipmaps=!1,V1.minFilter=m1.NearestFilter,V1.magFilter=m1.NearestFilter,V1.needsUpdate=!0;C.cover.value.dispose(),C.sino.value.dispose(),C.cover.value=g,C.sino.value=e,R()},(g)=>console.warn("Full class rasters",$,g));let d=!1,m=!1,C={...P1,lawnField:{value:_},lawnReady:{value:0},sportCover:{value:N},sportGrain:{value:_},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:_},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new m1.Vector3(1,1,1))},sceneClass:{value:Q},sino:{value:U},evidence:{value:L},compareWater:{value:!1},satellite:{value:_},baseline:{value:0},outlines:{value:!0},cover:{value:D},chm:{value:_},bounds:{value:new m1.Vector4(O,k,w-O,b-k)},base:{value:H.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:M||_}},$1=$==="art/tsinghua/"?{REGIONAL:1}:{},J1=new m1.ShaderMaterial({uniforms:C,defines:$1,vertexShader:`
    uniform vec4 bounds;varying vec3 ground,smoothNormal;varying vec2 mapUV;
    void main(){ground=position;smoothNormal=normal;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${Q8}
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
    }`}),Q1=new m1.Group,N1=72,Y1=[],X1=new Uint32Array((H.cols-1)*(H.rows-1)*6),x1=0,g1=new m1.BufferAttribute(X1,1);for(let g=0;g<H.rows-1;g+=N1)for(let e=0;e<H.cols-1;e+=N1){let V1=Math.min(e+N1,H.cols-1),T1=Math.min(g+N1,H.rows-1),h1=x1,o1=1/0,Z1=-1/0;for(let v1=g;v1<=T1;v1++)for(let Y=e;Y<=V1;Y++){let F=v1*H.cols+Y;if(o1=Math.min(o1,P[F]),Z1=Math.max(Z1,P[F]),v1===T1||Y===V1)continue;X1[x1++]=F,X1[x1++]=F+H.cols,X1[x1++]=F+1,X1[x1++]=F+H.cols,X1[x1++]=F+H.cols+1,X1[x1++]=F+1}let F1=new m1.BufferGeometry;F1.setAttribute("position",s),F1.setAttribute("normal",y),F1.setIndex(g1),F1.setDrawRange(h1,x1-h1),F1.boundingBox=new m1.Box3(new m1.Vector3(O+e*x,o1/100,k+g*x),new m1.Vector3(O+V1*x,Z1/100,k+T1*x)),F1.boundingSphere=F1.boundingBox.getBoundingSphere(new m1.Sphere);let b1=new m1.Mesh(F1,J1);Y1.push(b1),Q1.add(b1)}let E1=new m1.ShaderMaterial({uniforms:C,defines:{...$1,SOLID:1},vertexShader:J1.vertexShader,fragmentShader:J1.fragmentShader}),t1=[];for(let g=0;g<H.rows-1;g+=N1)for(let e=0;e<H.cols-1;e+=N1)t1.push([e,g,Math.min(e+N1,H.cols-1),Math.min(g+N1,H.rows-1)]);u8.then(()=>z6(D.image)).then((g)=>{if(!g)return;let e=t1.map(([T1,h1,o1,Z1])=>{let F1=Math.max(0,Math.floor(T1/(H.cols-1)*g.width)-1),b1=Math.min(g.width-1,Math.ceil(o1/(H.cols-1)*g.width)+1),v1=Math.max(0,Math.floor(h1/(H.rows-1)*g.height)-1),Y=Math.min(g.height-1,Math.ceil(Z1/(H.rows-1)*g.height)+1);for(let F=v1>>4;F<=Y>>4;F++)for(let f=F1>>4;f<=b1>>4;f++)if(!g.full[F*g.cols+f])return!1;return!0});if(!e.some(Boolean))return;let V1=new m1.Mesh(new m1.BufferGeometry,E1);V1.geometry.setAttribute("position",new m1.Float32BufferAttribute(new Float32Array(9),3)),V1.geometry.setAttribute("normal",new m1.Float32BufferAttribute(new Float32Array(9),3)),V1.frustumCulled=!1,d8(V1,()=>{V1.geometry.dispose(),Y1.forEach((T1,h1)=>{if(e[h1])T1.material=E1}),R()})}).catch((g)=>console.warn("Ground coverage",g));let $2=new m1.BufferGeometry;$2.setAttribute("position",s),$2.setAttribute("normal",y),$2.setIndex(g1),$2.boundingBox=Y1.reduce((g,e)=>g.union(e.geometry.boundingBox),new m1.Box3),$2.boundingSphere=$2.boundingBox.getBoundingSphere(new m1.Sphere);let O2=new m1.Mesh($2,J1);O2.visible=!1,Q1.add(O2);let J2=new Map;function D1(g){if(J2.has(g))return J2.get(g);let e=Math.ceil((H.cols-1)/g),V1=Math.ceil((H.rows-1)/g),T1=new Uint32Array(e*V1*6),h1=0;for(let Z1=0;Z1<H.rows-1;Z1+=g)for(let F1=0;F1<H.cols-1;F1+=g){let b1=Math.min(F1+g,H.cols-1),v1=Math.min(Z1+g,H.rows-1),Y=Z1*H.cols+F1,F=Z1*H.cols+b1,f=v1*H.cols+F1,V=v1*H.cols+b1;T1[h1++]=Y,T1[h1++]=f,T1[h1++]=F,T1[h1++]=f,T1[h1++]=V,T1[h1++]=F}let o1=new m1.BufferAttribute(T1.subarray(0,h1),1);return J2.set(g,o1),o1}return{mesh:Q1,height:i,info:H,thematic:C,merge(g,e=1){let V1=e===!0?2:e||1,T1=V1>1?D1(V1):g1;if($2.index!==T1)$2.setIndex(T1);if(O2.visible===g)return;O2.visible=g;for(let h1 of Y1)h1.visible=!g},detail(g,e,V1){if(g<0.6&&!m)m=!0,j8(()=>K8($+"lawn-field.webp",{priority:"low"})).then((T1)=>{T1.format=m1.RedFormat,T1.generateMipmaps=!1,T1.minFilter=m1.LinearFilter,T1.magFilter=m1.LinearFilter,T1.needsUpdate=!0,C.lawnField.value=T1,C.lawnReady.value=1,R()}).catch(()=>{m=!1});if(g>=0.16||C.sportReady.value||d)return;if(!H.sportsBounds?.some(([T1,h1,o1,Z1])=>e.x+V1>=T1&&e.x-V1<=o1&&e.z+V1>=h1&&e.z-V1<=Z1))return;d=!0,g3("athletics-grain").then((T1)=>{C.sportGrain.value=T1,C.sportReady.value=1,R()}).catch(()=>{}).finally(()=>{d=!1})},onChange(g){R=g},set(g,e){if(g==="baseline"&&e===1)z("satellite","sentinel-rgb.webp");if(g==="canopyHeights"&&e)z("chm","canopy.png",!0);if((g==="contours"||g==="districtView")&&e)z("districtTex","districts.png");C[g].value=e}}}async function z6($){let J=$?.width,X=$?.height;if(!J||!X||typeof OffscreenCanvas!=="function")return null;let G=Math.ceil(J/16),A=Math.ceil(X/16),K=new Uint8Array(G*A).fill(1),H=128,B=new OffscreenCanvas(J,H),D=B.getContext("2d",{willReadFrequently:!0});if(!D)return null;for(let U=0;U<X;U+=H){let L=Math.min(H,X-U);D.clearRect(0,0,J,H),D.drawImage($,0,U,J,L,0,0,J,L);let Q=D.getImageData(0,0,J,L).data;for(let N=0;N<L;N++){let M=(U+N>>4)*G,_=N*J*4;for(let R=0;R<J;R++)if(Q[_+R*4+3]<1)K[M+(R>>4)]=0}await new Promise((N)=>setTimeout(N,0))}return{width:J,height:X,cols:G,full:K}}import*as g2 from"three";function U5($,J){let{band:X,stroke:G,crossing:A,polygon:K,guideArrow:H}=J;for(let B of $){let j=function(P,O,k){if(!R.has(P))R.set(P,{type:O,points:[]});R.get(P).points.push(k)},z=function(P=new Set){for(let[O,k]of R)if(!P.has(O)){if(k.points.length>=2)G(k.type,k.points);R.delete(O)}},D=B.sections,U=B.axis==="x",L=B.name==="成府路",Q=(P,O)=>U?[P,O]:[O,P],N=(P)=>B.openings.some(([O,k])=>P>=O&&P<=k),M=(P,O,k)=>{let[w,b,x,i,u]=P;return Q(w,O<0?b+(x-b)*k:i+(u-i)*k)};for(let P of B.links){let O=P.kind==="footway",k=P.kind==="cycleway";J.link(P.points,O?2.2:k?3.3:P.kind==="service"?4.2:6,O?"#b9b2a2":k?"#93958d":"#777a76",O?2:1)}let _=(P,O)=>B.shoulderOpenings[P].some(([k,w])=>O>=k&&O<=w),R=new Map;for(let P=0;P<D.length;P++){let u=function(s,r,y){i.add(s),j(s,r,y)},[O,k,w,b,x]=D[P];if(P){let[s,r,y,d,m]=D[P-1],C=(O+s)/2,$1=(J1,Q1,N1,Y1,X1,x1,g1)=>X(Q(s,J1),Q(s,Q1),Q(O,N1),Q(O,Y1),X1,x1,g1);$1(r,m,x,k,"#757775",0.09,1);{if(!N(C)&&(d-y>0.45||b-w>0.45))$1(y,d,b,w,L?"#b5b2a5":"#9caa82",0.115,L?2:1);if(!U&&!_(1,C)){let J1=(Q1)=>Q1<135?1.15+0.8*Math.max(0,(Q1+460)/595):2.1;$1(m,m+J1(s),x+J1(O),x,"#b8ad9c",0.074,2)}else if(L)for(let J1 of[-1,1]){if(_(J1<0?0:1,C))continue;let Q1=J1<0?r:m,N1=J1<0?k:x;$1(Q1,Q1+J1*1.5,N1+J1*1.5,N1,"#a4a58a",0.092,1),$1(Q1+J1*1.5,Q1+J1*4.7,N1+J1*4.7,N1+J1*1.5,"#999a93",0.087,1)}}}if(N(O)){z();continue}let i=new Set;if(b-w<0.45)u("center","opposing",Q(O,(b+w)/2));for(let s of[-1,1]){let r=s<0?k:x;if(!_(s<0?0:1,O))u("edge"+s,"edge",Q(O,r-s*0.28));if(B.dividedRuns.some(([d,m,C])=>d===s&&O>=m&&O<=C)){let d=B.dividedLanes;for(let m=1;m<d;m++)u(s+"lane"+m,"lane",M(D[P],s,m/d))}else if(U)u("cycle"+s,"edge",Q(O,r-s*2.65));if(P%22===12){let d=(U?1:-1)*s;H(M(D[P],s,0.5),U?[d,0]:[0,d])}}z(i)}z();for(let P of B.crossingStations){let O=D.findIndex((u)=>u[0]>=P);if(O<=0)continue;let k=D[O-1],w=D[O],b=(P-k[0])/(w[0]-k[0]),x=(u)=>k[u]+b*(w[u]-k[u]),i=x(3)-x(2)>1?[[x(1),x(2)],[x(3),x(4)]]:[[x(1),x(4)]];for(let[u,s]of i)A([Q(P,u+0.25),Q(P,s-0.25)],4);for(let u of[-1,1]){let s=(U?1:-1)*u,r=P-s*4.1,y=u<0?x(1):x(3),d=u<0?x(2):x(4);G("stop",[Q(r,y+0.25),Q(r,d-0.25)])}}if(!U){let P=D.find((x)=>x[0]>=144),O=D.find((x)=>x[0]>=168),k=(P[2]+P[3])/2,w=(O[2]+O[3])/2,b=(x)=>Q(P[0]+(O[0]-P[0])*x,k+(w-k)*x);for(let x=1;x<11;x++){let i=x/11,[u,s]=b(i),r=i*1.75;K([[u-r,s+0.85],[u+r,s-0.85],[u+r,s-0.55],[u-r,s+1.15]],"#e2decd",0.158)}}}}function D5($,J){let{stroke:X,polygon:G,profile:A,atDistance:K,flat:H,quad:B,beam:D}=J;for(let U of $.edges)X("seam",U);for(let U of $.observedEdges)X("curbJoint",U);for(let U of $.parking)G(U.ring,"#96948b",0.074);for(let U of $.bikes)G(U.ring,"#b2aa9b",0.074);for(let U of $.parking)for(let L of U.rows)X("parking",L);for(let U of $.bikes)for(let[L,Q]of U.rows){let N=H(...L,0.73),M=H(...Q,0.73);D(H(...L,0.07),N,0.052,"#827e72"),D(N,M,0.052,"#a29e92"),D(M,H(...Q,0.07),0.052,"#827e72")}for(let U of $.stairs){let L=A(U.points,1.25),Q=L.at(-1).d,N=U.count||Math.max(2,Math.round(Q/0.43)),M=(j,z)=>[-1,1].map((P)=>H(j.x+P*j.nx*U.width/2,j.z+P*j.nz*U.width/2,z)),_=M(L[0],0.085),R;for(let j=1;j<=N;j++){let z=M(K(L,j*Q/N),0.085),P=Math.max(...[..._,...z].map((k)=>k[1])),O=([k,,w],b)=>[k,b,w];if(B(O(_[0],P),O(_[1],P),O(z[1],P),O(z[0],P),j%2?"#b1aa97":"#b9b19e"),R!==void 0)B(O(_[0],R),O(_[1],R),O(_[1],P),O(_[0],P),"#948d7c");R=P,_=z}}for(let U of $.fixtures){let[L,Q]=U.p;if(U.type==="bollard"){D(H(L,Q,0.04),H(L,Q,0.85),0.18,"#787971");continue}let[N,M]=U.dir,_=(R,j,z)=>H(L+R*N-j*M,Q+R*M+j*N,z);if(D(_(-1.4,0,0),_(-1.4,0,2.4),0.08,"#827f73"),D(_(-1.4,0,1.8),_(-1.4,0,2.35),0.34,"#78968c"),U.bench)D(_(-0.8,0,0.48),_(0.8,0,0.48),0.31,"#928978");if(U.shelter){for(let R of[-1.6,1.6])D(_(R,0.5,0),_(R,0.5,2.35),0.09,"#83887f");B(_(-2,-0.8,2.38),_(2,-0.8,2.38),_(2,0.8,2.48),_(-2,0.8,2.48),"#9caca6")}}}var x3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function I5($,J,X=x3.crosswalk.depth,G){let{bar:A,gap:K}=x3.crosswalk,H=$.at(-1).d,B=Math.floor((H+K)/(A+K)),D=(H-(B-1)*(A+K))/2,U=[];for(let L=0;L<B;L++){let Q=J($,D+L*(A+K)),[N,M]=G||[Q.nx,Q.nz],_=X/(2*Math.hypot(N,M));U.push([[-1,1].map((R)=>[Q.x+R*N*_,Q.z+R*M*_]),A])}return U}var k6={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function X0({center:$,direction:J,length:X,movement:G}){let A=Math.hypot(...J),K=J[0]/A,H=J[1]/A;return k6[G].map(([B,D])=>[$[0]+X*(D*K+B*H),$[1]+X*(D*H-B*K)])}var e8="#eee9d9",b3="#c7c6b6",Q0=new Map;function z8($){if(!Q0.has($))Q0.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return Q0.get($)}var L5="#6b6d6a",w6="#999791";async function P5(){let $=W3("art/environment/city-first.webp"),[J,X,G]=await Promise.all([h2("art/3d/surfaces.json",{fetcher:W8}),h2("data/zhongguancun-avenue.json",{fetcher:W8}),j8((H)=>K8($||"art/environment/city-preview.webp?v=16200",H?{cache:"reload"}:void 0))]);G.anisotropy=4,P1.envCityMap.value=G,G.userData.standIn=Boolean($);let A=(H)=>h2(H,{read:"blob"}).then((B)=>new Response(B.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),K=u8.then(()=>Promise.all([A("art/3d/paving.bin.gz"),A("art/3d/bridge-decks.bin.gz")])).then(([H,B])=>({packed:H,deckBuffer:B}));return{data:J,avenue:X,context:G,heavy:K}}function _5($,J,X,G,{data:A,avenue:K,context:H,heavy:B}){let D=H,{height:U}=J,L=new g2.Group,Q=new g2.Group,N=new g2.Group,M=new Map;$.add(L,Q),N.visible=!1,L.add(N);let[_,R,j,z]=i8,P=new g2.PlaneGeometry(j-_,z-R,180,150);P.rotateX(-Math.PI/2),P.translate((j+_)/2,0,(R+z)/2);let O=P.attributes.position;for(let m=0;m<O.count;m++)O.setY(m,G(O.getX(m),O.getZ(m))-0.7);let k=new g2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${Q8}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),w=new g2.Mesh(P,k);w.renderOrder=e0,$.add(w);let b=!1,x=0;if(D.userData.standIn)Z3.then(()=>j8(()=>K8("art/environment/city-preview.webp?v=16200"))).then((m)=>{if(m.anisotropy=4,P1.envCityMap.value===D)P1.envCityMap.value=m,X();D.dispose(),D=m},(m)=>console.warn("City map",m));function i(m){let C=j2().textureSize>=1024?6:3;if(b||m>C||Date.now()<x)return;b=!0,V3.then(()=>K8("art/environment/city-roads.webp?v=16200",{priority:"low"})).then(($1)=>{$1.anisotropy=4,P1.envCityMap.value=$1,D.dispose(),X()},()=>{b=!1,x=Date.now()+30000})}let u=[],s=!1,y={data:A,roads:L,sports:Q,outer:w,guide:N,detail:i,setWide:(m)=>{s=m;for(let C of u)C.setWide(m)}};Promise.all([B,t8()]).then(([m])=>d(m)).catch((m)=>console.error("Campus surfaces",m));function d({packed:m,deckBuffer:C}){function $1(V,T,W,I,q,h=0){let l=V.id+":"+Math.floor(T[0]/175)+","+Math.floor(T[2]/175),t=M.get(l);if(!t)t={group:V,p:[],c:[],k:[]},M.set(l,t);t.p.push(...T,...W,...I),t.c.push(...q,...q,...q),t.k.push(h,h,h)}function J1(V,T,W){return[V,U(V,T)+W,T]}function Q1(V,T,W,I,q,h,l=0){$1(V,T,W,I,h,l),$1(V,T,I,q,h,l)}let N1=new g2.ShaderMaterial({side:g2.DoubleSide,uniforms:J.thematic,vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    void main(){p=position;ink=tint;k=surface;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
    ${Q8}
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
    }`});function Y1(V,T=2.4){let W=[],I=0;for(let q=1;q<V.length;q++){let[h,l]=V[q-1],[t,G1]=V[q],O1=t-h,M1=G1-l,C1=Math.hypot(O1,M1);if(C1<0.003)continue;let R1=Math.ceil(C1/T);for(let p1=0;p1<R1;p1++)W.push([h+O1*p1/R1,l+M1*p1/R1,I+C1*p1/R1]);I+=C1}if(I)W.push([...V.at(-1),I]);return W.map(([q,h,l],t)=>{let G1=W[Math.max(0,t-1)],O1=W[Math.min(W.length-1,t+1)],M1=O1[0]-G1[0],C1=O1[1]-G1[1],R1=Math.hypot(M1,C1)||1;return{x:q,z:h,d:l,nx:-C1/R1,nz:M1/R1}})}function X1(V,T,W){let I=V.x+T*V.nx,q=V.z+T*V.nz;return[I,W===null?U(I,q):W,q]}function x1(V,T,W){let I={};for(let q of["x","z","nx","nz","d"])I[q]=V[q]+(T[q]-V[q])*W;return I}function g1(V,T,W,I,q,h,l=0,t=null){let G1=z8(q);for(let O1=1;O1<T.length;O1++){let M1=T[O1-1],C1=T[O1];if(C1.d<=M1.d)continue;for(let R1=M1.d;R1<C1.d-0.00001;){let p1=t?t[0]+t[1]:1,W1=R1-Math.floor((R1+0.0000001)/p1)*p1,j1=!t||W1<t[0]-0.0000001,A1=t?Math.min(C1.d,R1-W1+(j1?t[0]:p1)):C1.d;if(j1){let c1=x1(M1,C1,(R1-M1.d)/(C1.d-M1.d)),Z2=x1(M1,C1,(A1-M1.d)/(C1.d-M1.d)),s1=[[c1,-1],[c1,1],[Z2,1],[Z2,-1]].map(([B2,Y2])=>{let f2=X1(B2,W+Y2*I/2,null);return f2[1]+=h,f2});Q1(V,...s1,G1,l)}R1=A1}}}function E1(V,T,W,I,q){let h=new g2.Vector3(...T),l=new g2.Vector3(...W),t=l.clone().sub(h).normalize(),G1=new g2.Vector3().crossVectors(t,Math.abs(t.y)>0.9?new g2.Vector3(1,0,0):new g2.Vector3(0,1,0)).normalize().multiplyScalar(I/2),O1=new g2.Vector3().crossVectors(t,G1).normalize().multiplyScalar(I/2),M1=(W1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([j1,A1])=>W1.clone().addScaledVector(G1,j1).addScaledVector(O1,A1).toArray()),C1=M1(h),R1=M1(l),p1=z8(q);for(let W1=0;W1<4;W1++)Q1(V,C1[W1],C1[(W1+1)%4],R1[(W1+1)%4],R1[W1],p1);Q1(V,...R1,p1)}let t1=new DataView(m);for(let V=0;V<t1.byteLength;V+=14){let T=t1.getUint16(V+12,!0),W=[0,4,8].map((I)=>J1(t1.getInt16(V+I,!0)/16,t1.getInt16(V+I+2,!0)/16,0.032));$1(L,...W,z8(T===1?L5:T===4?"#a09b90":w6),T)}let $2=new DataView(C);for(let V=0;V<$2.byteLength;V+=40){if($2.getUint8(V+39))continue;let T=[0,12,24].map((W)=>[0,4,8].map((I)=>$2.getFloat32(V+W+I,!0)));$1(L,...T,[36,37,38].map((W)=>$2.getUint8(V+W)/255))}function O2(V,T){let W=1;while(W<V.length-1&&V[W].d<T)W++;let I=V[W-1],q=V[W];return x1(I,q,g2.MathUtils.clamp((T-I.d)/(q.d-I.d),0,1))}function J2(V,T,W=0){let I=x3[V];g1(L,T,W,I.width,I.color||e8,I.lift??0.158,0,I.pattern)}function D1(V,T,W){for(let[I,q]of I5(Y1(V,1),O2,T,W))g1(L,Y1(I,1),0,q,"#dedbcc",0.162)}function g(V,T,W){let I=g2.ShapeUtils.triangulateShape(V.map(([q,h])=>new g2.Vector2(q,h)),[]);for(let q of I)$1(L,...q.map((h)=>J1(...V[h],W)),z8(T))}let e=K.sections,V1=(V)=>K.openings.some(([T,W])=>V>=T&&V<=W);function T1(V,T,W){return J1(V,T,W)}function h1(V,T){if(T<e[0][0]||T>e.at(-1)[0])return!1;let W=Math.min(e.length-1,Math.round((T-e[0][0])/2));return V>=e[W][1]-0.45&&V<=e[W][3]+0.45}function o1(V,T){let W=V.findIndex((l)=>l[0]>=T);if(W<=0)return W===0?V[0]:V.at(-1);let I=V[W-1],q=V[W],h=(T-I[0])/(q[0]-I[0]);return I.map((l,t)=>l+(q[t]-l)*h)}let Z1=K.junction.verges;for(let V=1;V<e.length;V++){let[T,W,,I]=e[V-1],[q,h,,l]=e[V];if(T<Z1[0][0]||q>Z1.at(-1)[0]||V1((T+q)/2))continue;let[,t,G1]=o1(Z1,T),[,O1,M1]=o1(Z1,q);for(let[C1,R1,p1,W1]of[[t,W,h,O1],[I,G1,M1,l]])Q1(L,J1(C1,T,0.052),J1(R1,T,0.052),J1(p1,q,0.052),J1(W1,q,0.052),z8("#9a958b"),2)}for(let V of K.sides){let T=Y1(V.points,1.7),W=V.kind==="footway",I=V.kind==="cycleway";g1(L,T,0,W?2.45:I?3.1:4.4,W?"#9c968c":I?"#878883":L5,0.067,W?2:1)}for(let V=1;V<e.length;V++){let[T,W,I,q]=e[V-1],[h,l,t,G1]=e[V],O1=(M1,C1,R1,p1,W1,j1,A1)=>{let c1=Math.max(1,Math.ceil(Math.max(Math.abs(C1-M1),Math.abs(R1-p1))/2));for(let Z2=0;Z2<c1;Z2++){let s1=Z2/c1,B2=(Z2+1)/c1;Q1(L,T1(M1+(C1-M1)*s1,T,W1),T1(M1+(C1-M1)*B2,T,W1),T1(p1+(R1-p1)*B2,h,W1),T1(p1+(R1-p1)*s1,h,W1),z8(j1),A1)}};if(O1(W,I,t,l,0.09,"#767875",1),O1(I,q,G1,t,0.09,"#777975",1),!V1((T+h)/2))O1(I-0.22,I+0.22,t+0.22,t-0.22,0.16,"#c2baa1",0),O1(W-0.16,W+0.1,l+0.1,l-0.16,0.12,"#a8a596",0),O1(q-0.1,q+0.16,G1+0.16,G1-0.1,0.12,"#a8a596",0);if(V%28===0&&!V1(T))for(let[M1,C1]of[[(W+I)/2,1],[(I+q)/2,-1]]){let R1=(W1,j1)=>J1(M1+j1,T+C1*W1,0.18),p1=z8("#afd6d9");Q1(N,R1(-1.9,-0.18),R1(-1.9,0.18),R1(0.3,0.18),R1(0.3,-0.18),p1),$1(N,R1(0.3,-0.72),R1(0.3,0.72),R1(2,0),p1)}}for(let V of K.markings)if(V.type==="crosswalk")D1(V.points,V.depth,V.axis);else if(V.type==="arrow")g(X0(V),e8,0.16);else J2(V.type,Y1(V.points,1.4));let F1={profile:Y1,atDistance:O2,flat:J1,crossing:D1,polygon:g,link:(V,T,W,I)=>g1(L,Y1(V,1.8),0,T,W,0.068,I),stroke:(V,T)=>J2(V,Y1(T,1.4)),beam:(V,T,W,I)=>E1(L,V,T,W,I),quad:(V,T,W,I,q)=>Q1(L,V,T,W,I,z8(q)),band:(V,T,W,I,q,h,l)=>{let t=Math.max(1,Math.ceil(Math.max(Math.hypot(T[0]-V[0],T[1]-V[1]),Math.hypot(W[0]-I[0],W[1]-I[1]))/2)),G1=(O1,M1,C1)=>J1(O1[0]+(M1[0]-O1[0])*C1/t,O1[1]+(M1[1]-O1[1])*C1/t,h);for(let O1=0;O1<t;O1++)Q1(L,G1(V,T,O1),G1(V,T,O1+1),G1(I,W,O1+1),G1(I,W,O1),z8(q),l)},guideArrow:(V,T)=>{let W=X0({center:V,direction:T,length:3.6,movement:"through"}),I=g2.ShapeUtils.triangulateShape(W.map(([q,h])=>new g2.Vector2(q,h)),[]);for(let q of I)$1(N,...q.map((h)=>J1(...W[h],0.18)),z8("#afd6d9"))}};U5(A.citySections,F1),D5(A.campusStreets,F1);function b1(V,T){return A.citySections.some((W)=>{let[I,q]=W.axis==="x"?[V,T]:[T,V];if(I<W.sections[0][0]||I>W.sections.at(-1)[0])return!1;let[,h,,,l]=o1(W.sections,I);return q>=h-1&&q<=l+1&&W.crossingStations.some((t)=>Math.abs(t-I)<9)})}for(let{p:V,axis:T,width:W}of A.crossings){let[I,q]=V,[h,l]=T,t=-l,G1=h;if(h1(I,q)||b1(I,q))continue;D1([[I-t*W/2,q-G1*W/2],[I+t*W/2,q+G1*W/2]],3.3)}for(let V of A.imagePaint.filter((T)=>!h1(...T.points[0])))g1(L,Y1(V.points),0,V.width,V.color,0.121);for(let[,V]of A.curbs){let T=Y1(V,1);for(let W=1;W<T.length;W++){let I=T[W-1],q=T[W];E1(L,[I.x,U(I.x,I.z)+0.12,I.z],[q.x,U(q.x,q.z)+0.12,q.z],0.145,"#bab6a6")}}let v1=[];for(let{p:V,axis:T,width:W}of A.signals){if(v1.some((O1)=>Math.hypot(O1[0]-V[0],O1[1]-V[1])<9))continue;v1.push(V);let[I,q]=T,h=V[1]+I*(W/2+0.8),l=V[0]-q*(W/2+0.8);if(h1(...V)){let[,O1,,M1]=o1(e,h);l=q>0?O1-0.7:M1+0.7}let t=U(l,h);E1(L,[l,t,h],[l,t+4.5,h],0.14,b3);let G1=[l+q*2.8,t+4.35,h-I*2.8];E1(L,[l,t+4.35,h],G1,0.13,b3),E1(L,[G1[0],G1[1]-0.72,G1[2]],G1,0.3,"#404845");for(let O1=0;O1<3;O1++){let M1=[G1[0]-I*0.17,G1[1]-0.13-0.23*O1,G1[2]-q*0.17];E1(L,M1,[M1[0]-I*0.05,M1[1],M1[2]-q*0.05],0.13,["#ad7465","#a79764","#688b75"][O1])}}let Y=new Map,F=(V)=>V.join(",");for(let V of A.bridges.filter((T)=>T.part==="span")){let T=Math.max(...V.points.map(([W,I])=>U(W,I)))+5.15;for(let W of V.points)Y.set(F(W),T)}for(let V of A.bridges){let T=V.part==="stairs",W=V.points,I=Y1(W,T?0.38:1.4);if(!I.length)continue;let q=I.at(-1).d,h=Y.get(F(W[0]))??U(...W[0])+5.15,l=U(...W.at(-1))+0.1,t=Math.max(1,Math.round((h-l)/0.155)),G1=(M1)=>T?h+(l-h)*Math.round(M1/q*t)/t:h,O1=-10;for(let M1=0;M1<I.length;M1++){let C1=I[M1],R1=G1(C1.d);if(M1){let p1=I[M1-1],W1=G1(p1.d),j1=z8("#aea99b"),A1=V.width/2,c1=X1(p1,-A1,W1),Z2=X1(p1,A1,W1),s1=X1(C1,A1,W1),B2=X1(C1,-A1,W1);if(Q1(L,c1,Z2,s1,B2,j1),T&&W1!==R1)Q1(L,B2,s1,X1(C1,A1,R1),X1(C1,-A1,R1),z8("#877f70"));for(let Y2 of[-1,1]){let f2=Y2*A1;Q1(L,X1(p1,f2,W1),X1(C1,f2,W1),X1(C1,f2,R1-0.38),X1(p1,f2,W1-0.38),z8("#837d70"));for(let a2 of[0.52,1.08])E1(L,X1(p1,f2,W1+a2),X1(C1,f2,R1+a2),0.078,b3)}}if(C1.d-O1>=2.05||M1===I.length-1){for(let p1 of[-1,1])E1(L,X1(C1,p1*V.width/2,R1),X1(C1,p1*V.width/2,R1+1.08),0.086,b3);O1=C1.d}}if(!T)for(let M1 of[I[0],I.at(-1)])E1(L,[M1.x,U(M1.x,M1.z),M1.z],[M1.x,h-0.38,M1.z],0.6,"#959184")}for(let[V,T]of A.sportsPaint)g1(Q,Y1(T,1.65),0,V,e8,0.082);for(let[V,T,W,I]of A.goals){let q=U((V[0]+T[0])/2,(V[1]+T[1])/2)+0.055,h=(l,t,G1=0)=>[l[0]-W[0]*G1,q+t,l[1]-W[1]*G1];for(let l of[V,T])E1(Q,h(l,0),h(l,I),0.1,e8),E1(Q,h(l,I),h(l,I*0.77,1.1),0.07,e8),E1(Q,h(l,I*0.77,1.1),h(l,0,1.5),0.07,e8);E1(Q,h(V,I),h(T,I),0.1,e8),E1(Q,h(V,I*0.77,1.1),h(T,I*0.77,1.1),0.07,e8)}let f=new Map;for(let V of M.values()){if(!f.has(V.group))f.set(V.group,[]);f.get(V.group).push({position:V.p,tint:V.c,surface:V.k})}for(let[V,T]of f)u.push(j3(V,N1,T,{position:3,tint:3,surface:1}));for(let V of u)V.setWide(s);for(let V of[L,Q])V.traverse((T)=>{if(T.isMesh)T.renderOrder=z3});M.clear(),X()}return y}import*as U3 from"three";function O5($,J,X,G,A,K,H){let B=window.CAMPUS,D=[],U=new U3.Vector3,L=null;function Q(C){if(!H||C.button>0)return;L={id:C.currentTarget.dataset.id,x:C.clientX,y:C.clientY,pointer:C.pointerId},H.dispatchEvent(new PointerEvent("pointerdown",C)),C.preventDefault()}addEventListener("pointerup",(C)=>{if(!L||C.pointerId!==L.pointer)return;let{id:$1,x:J1,y:Q1}=L;if(L=null,$1&&Math.hypot(C.clientX-J1,C.clientY-Q1)<6)setTimeout(()=>A($1))},!0),addEventListener("pointercancel",()=>{L=null});let N=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function M(C){let $1=J.get(C.id);if($1){let Q1=C.campus==="thu"&&C.point;return new U3.Vector3(Q1?Q1[0]:$1.origin[0],$1.bounds[4]+1.3,Q1?Q1[1]:$1.origin[2])}let J1=C.point;if(!J1){let Q1=(C.x-B.screenOrigin[0])/2.1213203436,N1=(C.y-B.screenOrigin[1])/1.0606601718;J1=[(Q1+N1)/2,(N1-Q1)/2]}return new U3.Vector3(J1[0],G.height(...J1)+0.5,J1[1])}let _={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},R=Object.fromEntries(Object.entries(_).filter(([,C])=>C)),j=new Map;for(let C of $.values()){let $1=M(C);if(!Number.isFinite($1.x)||!Number.isFinite($1.z))continue;let J1=N.indexOf(C.district);j.set(C.id,{id:C.id,name:C.name,short:R[C.id],district:C.district,pt:$1,rank:X.has(C.id)||C.major?-1:J1<0?6:J1,known:!["未命名","待核","未核名","地图单体"].some((Q1)=>C.name.includes(Q1)),source:C.source,title:[C.name,...C.aliases||[]].join(" · ")})}let z=new Map,P=new Map,O=(C,$1)=>Math.floor(C/30)+","+Math.floor($1/30);for(let C of j.values()){let $1=O(C.pt.x,C.pt.z);if(!P.has($1))P.set($1,[]);P.get($1).push(C)}for(let C of j.values()){let $1=Math.floor(C.pt.x/30),J1=Math.floor(C.pt.z/30);for(let Q1=-1;Q1<=1;Q1++)for(let N1=-1;N1<=1;N1++)for(let Y1 of P.get($1+Q1+","+(J1+N1))||[]){if(Y1===C||C.name.length<2||Y1.name.length<2||!(C.name.includes(Y1.name)||Y1.name.includes(C.name)))continue;if((C.pt.x-Y1.pt.x)**2+(C.pt.z-Y1.pt.z)**2>900)continue;if(!z.has(C.id))z.set(C.id,[]);z.get(C.id).push(Y1.id)}}let k=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],w=[...j.values()].sort((C,$1)=>C.rank-$1.rank),b=k.map(([C,$1])=>j.has(C)?{...j.get(C),name:$1||j.get(C).name,priority:!0}:null).filter(Boolean),x=new Set(b.map((C)=>C.id)),i=w.filter((C)=>$.get(C.id)?.major&&!x.has(C.id)),u=420,s={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},r=[...j.values()].filter((C)=>C.known&&((C.id in _)||(C.district in s))&&!x.has(C.id)&&C.name.length>=2&&C.name.length<=12).map((C)=>({...C,weight:C.id in _?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(C.name)?0.8:s[C.district]})),y=G.info.labels.map(([C,$1,J1])=>({pt:new U3.Vector3(C,J1-G.info.datum+0.12,$1),n:J1,name:J1+" m"})),d=G.info.laser.map(([C,$1,J1,Q1,N1,Y1,X1])=>({pt:new U3.Vector3(C,G.height(C,$1)+0.3,$1),name:J1.toFixed(2)+" m · "+Q1,title:N1+" · "+Y1+" · "+X1}));function m(C,$1,J1,Q1,N1){let{clientWidth:Y1,clientHeight:X1}=$1,x1=N1.density==="major",g1=[],E1=new Set,t1=new Set,$2=0,O2=Y1<600,J2=Y1<600?12:28,D1=Y1<600?42:55;function g(Z1,F1,b1=!1){if(!Z1)return;if(U.copy(Z1.pt),N1.flat&&F1==="name")U.y=G.height(U.x,U.z)+0.5;if(U.project(C),U.z<-1||U.z>1||Math.abs(U.x)>1||U.y<-1||!b1&&U.y>1)return;let v1=F1==="minor";if(v1)F1="name";let Y=v1?O2?10:12:F1==="name"?O2?10.5:13:F1==="zone"?12:6.5,F=F1==="name"?b1?18:6:16,f=(U.x+1)*Y1/2,V=b1?Math.max(40,(1-U.y)*X1/2):(1-U.y)*X1/2,T=(Z1.name.length*Y+F)/2;if(f<T||f>Y1-T||V<23||V>X1-8)return;if(!b1&&x1&&F1==="name"&&(V<Math.min(80,X1*0.16)||V>X1-Math.min(95,X1*0.12)))return;let W=v1?6:x1?J2:4,I=v1?26:x1?D1:25;if(!b1&&(E1.has(Z1.name)||z.get(Z1.id)?.some((O1)=>t1.has(O1))||g1.some(([O1,M1,C1])=>Math.abs(O1-f)<C1+T+W&&Math.abs(M1-V)<I)))return;let q=D[$2];if(!q)q=document.createElement("button"),q.type="button",q.onpointerdown=Q,q.onclick=(O1)=>{if((!H||O1.detail===0)&&q.dataset.id)A(q.dataset.id)},D.push(q),K.append(q);if($2++,q.hidden)q.hidden=!1;let h=F1==="name"?"marker"+(Z1.id===Q1?" selected":v1?" minor":""):"height-label "+F1;if(q.className!==h)q.className=h;if(q.textContent!==Z1.name)q.textContent=Z1.name;let l=Z1.title||Z1.name,t=Z1.id||"",G1=F1==="name"?0:-1;if(q.title!==l)q.title=l;if(q.dataset.id!==t)q.dataset.id=t;if(q.tabIndex!==G1)q.tabIndex=G1;if(q.style.translate=Math.round(f)+"px "+Math.round(V)+"px",g1.push([f,V,T]),F1==="name"){if(E1.add(Z1.name),Z1.id)t1.add(Z1.id)}}let e=N1.density!=="none";if(e&&N1.zones)for(let Z1 of N1.zones)g(Z1,"zone");if(e){let Z1=j.get(Q1),F1=N1.focusPin?.id===Q1?N1.focusPin.pt:null,b1=Z1&&N1.top?.(Q1);g(Z1&&F1?{...Z1,pt:F1}:Z1&&b1>Z1.pt.y-1.3?{...Z1,pt:Z1.pt.clone().setY(b1+1.3)}:Z1,"name",!0)}if(N1.laser)for(let Z1 of d)g(Z1,"laser");if(N1.contours){for(let Z1 of y)if(Z1.n%N1.interval===0)g(Z1,"contour")}let V1=J.get(Q1)?.bounds||$.get(Q1)?.bounds,T1=V1?(Z1)=>Z1.x>V1[0]-4&&Z1.x<V1[3]+4&&Z1.z>V1[2]-4&&Z1.z<V1[5]+4:()=>!1,h1=w;if(N1.density==="major"){for(let Z1 of i)U.copy(Z1.pt).project(C),Z1.distance=U.x**2+U.y**2;h1=[...b,...i.sort((Z1,F1)=>Z1.distance-F1.distance)]}let o1=Math.max(4,Math.min(10,Math.round(Y1*X1/60000)+1));if(e)for(let Z1 of h1){if(N1.density==="major"&&E1.size>=o1)break;if(!Z1.known||Z1.id===Q1||T1(Z1.pt)||!Z1.priority&&(J1>680&&Z1.rank>4||J1>350&&Z1.rank>7))continue;g(Z1,"name")}if(e&&N1.density==="major"&&J1<u){let Z1=J1*1.3,F1=N1.center?.x??0,b1=N1.center?.z??0,v1=[];for(let f of r){if(J1>260&&f.weight>0.3||Math.abs(f.pt.x-F1)>Z1||Math.abs(f.pt.z-b1)>Z1||t1.has(f.id)||f.id===Q1||T1(f.pt))continue;if(U.copy(f.pt).project(C),Math.abs(U.x)>0.92||Math.abs(U.y)>0.92)continue;v1.push([f.weight+Math.hypot(U.x,U.y*0.8),f])}v1.sort((f,V)=>f[0]-V[0]);let Y=Y1<600?5:9,F=0;for(let[,f]of v1){if(F>=Y)break;let V=$2;if(g(f.short?{...f,name:f.short}:f,"minor"),$2>V)F++}}for(let Z1=$2;Z1<D.length;Z1++)if(!D[Z1].hidden)D[Z1].hidden=!0}return{render:m,anchor:M}}import{Controls as g6,MOUSE as I3,Quaternion as A5,Spherical as E5,TOUCH as D3,Vector2 as h8,Vector3 as o8,Plane as x6,Ray as b6,MathUtils as v6}from"three";var F5={type:"change"},Y0={type:"start"},q5={type:"end"},v3=new b6,C5=new x6,f6=Math.cos(70*v6.DEG2RAD),J8=new o8,F8=2*Math.PI,x2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},K0=0.000001;class B0 extends g6{constructor($,J=null){super($,J);if(this.state=x2.NONE,this.enabled=!0,this.target=new o8,this.cursor=new o8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:I3.ROTATE,MIDDLE:I3.DOLLY,RIGHT:I3.PAN},this.touches={ONE:D3.ROTATE,TWO:D3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new o8,this._lastQuaternion=new A5,this._lastTargetPosition=new o8,this._quat=new A5().setFromUnitVectors($.up,new o8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new E5,this._sphericalDelta=new E5,this._scale=1,this._panOffset=new o8,this._rotateStart=new h8,this._rotateEnd=new h8,this._rotateDelta=new h8,this._panStart=new h8,this._panEnd=new h8,this._panDelta=new h8,this._dollyStart=new h8,this._dollyEnd=new h8,this._dollyDelta=new h8,this._dollyDirection=new o8,this._mouse=new h8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=u6.bind(this),this._onPointerDown=y6.bind(this),this._onPointerUp=h6.bind(this),this._onContextMenu=n6.bind(this),this._onMouseWheel=c6.bind(this),this._onKeyDown=d6.bind(this),this._onTouchStart=l6.bind(this),this._onTouchMove=o6.bind(this),this._onMouseDown=p6.bind(this),this._onMouseMove=m6.bind(this),this._interceptControlDown=s6.bind(this),this._interceptControlUp=i6.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(F5),this.update(),this.state=x2.NONE}update($=null){let J=this.object.position;if(J8.copy(J).sub(this.target),J8.applyQuaternion(this._quat),this._spherical.setFromVector3(J8),this.autoRotate&&this.state===x2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let X=this.minAzimuthAngle,G=this.maxAzimuthAngle;if(isFinite(X)&&isFinite(G)){if(X<-Math.PI)X+=F8;else if(X>Math.PI)X-=F8;if(G<-Math.PI)G+=F8;else if(G>Math.PI)G-=F8;if(X<=G)this._spherical.theta=Math.max(X,Math.min(G,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(X+G)/2?Math.max(X,this._spherical.theta):Math.min(G,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let A=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let K=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),A=K!=this._spherical.radius}if(J8.setFromSpherical(this._spherical),J8.applyQuaternion(this._quatInverse),J.copy(this.target).add(J8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let K=null;if(this.object.isPerspectiveCamera){let H=J8.length();K=this._clampDistance(H*this._scale);let B=H-K;this.object.position.addScaledVector(this._dollyDirection,B),this.object.updateMatrixWorld(),A=!!B}else if(this.object.isOrthographicCamera){let H=new o8(this._mouse.x,this._mouse.y,0);H.unproject(this.object);let B=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),A=B!==this.object.zoom;let D=new o8(this._mouse.x,this._mouse.y,0);D.unproject(this.object),this.object.position.sub(D).add(H),this.object.updateMatrixWorld(),K=J8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(K!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(K).add(this.object.position);else if(v3.origin.copy(this.object.position),v3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(v3.direction))<f6)this.object.lookAt(this.target);else C5.setFromNormalAndCoplanarPoint(this.object.up,this.target),v3.intersectPlane(C5,this.target)}else if(this.object.isOrthographicCamera){let K=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),K!==this.object.zoom)this.object.updateProjectionMatrix(),A=!0}if(this._scale=1,this._performCursorZoom=!1,A||this._lastPosition.distanceToSquared(this.object.position)>K0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>K0||this._lastTargetPosition.distanceToSquared(this.target)>K0)return this.dispatchEvent(F5),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return F8/60*this.autoRotateSpeed*$;else return F8/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){J8.setFromMatrixColumn(J,0),J8.multiplyScalar(-$),this._panOffset.add(J8)}_panUp($,J){if(this.screenSpacePanning===!0)J8.setFromMatrixColumn(J,1);else J8.setFromMatrixColumn(J,0),J8.crossVectors(this.object.up,J8);J8.multiplyScalar($),this._panOffset.add(J8)}_pan($,J){let X=this.domElement;if(this.object.isPerspectiveCamera){let G=this.object.position;J8.copy(G).sub(this.target);let A=J8.length();A*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*A/X.clientHeight,this.object.matrix),this._panUp(2*J*A/X.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/X.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/X.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let X=this.domElement.getBoundingClientRect(),G=$-X.left,A=J-X.top,K=X.width,H=X.height;this._mouse.x=G/K*2-1,this._mouse.y=-(A/H)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(F8*this._rotateDelta.x/J.clientHeight),this._rotateUp(F8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(F8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-F8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(F8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-F8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),G=0.5*($.pageY+J.y);this._rotateStart.set(X,G)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),G=0.5*($.pageY+J.y);this._panStart.set(X,G)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,G=$.pageY-J.y,A=Math.sqrt(X*X+G*G);this._dollyStart.set(0,A)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),G=0.5*($.pageX+X.x),A=0.5*($.pageY+X.y);this._rotateEnd.set(G,A)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(F8*this._rotateDelta.x/J.clientHeight),this._rotateUp(F8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),G=0.5*($.pageY+J.y);this._panEnd.set(X,G)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,G=$.pageY-J.y,A=Math.sqrt(X*X+G*G);this._dollyEnd.set(0,A),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let K=($.pageX+J.x)*0.5,H=($.pageY+J.y)*0.5;this._updateZoomParameters(K,H)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new h8,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,X={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:X.deltaY*=16;break;case 2:X.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)X.deltaY*=10;return X}}function y6($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function u6($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function h6($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(q5),this.state=x2.NONE;break;case 1:let J=this._pointers[0],X=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:X.x,pageY:X.y});break}}function p6($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case I3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=x2.DOLLY;break;case I3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=x2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=x2.ROTATE}break;case I3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=x2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=x2.PAN}break;default:this.state=x2.NONE}if(this.state!==x2.NONE)this.dispatchEvent(Y0)}function m6($){switch(this.state){case x2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case x2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case x2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function c6($){if(this.enabled===!1||this.enableZoom===!1||this.state!==x2.NONE)return;$.preventDefault(),this.dispatchEvent(Y0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(q5)}function d6($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function l6($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case D3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=x2.TOUCH_ROTATE;break;case D3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=x2.TOUCH_PAN;break;default:this.state=x2.NONE}break;case 2:switch(this.touches.TWO){case D3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=x2.TOUCH_DOLLY_PAN;break;case D3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=x2.TOUCH_DOLLY_ROTATE;break;default:this.state=x2.NONE}break;default:this.state=x2.NONE}if(this.state!==x2.NONE)this.dispatchEvent(Y0)}function o6($){switch(this._trackPointer($),this.state){case x2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case x2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case x2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case x2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=x2.NONE}}function n6($){if(this.enabled===!1)return;$.preventDefault()}function s6($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function i6($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as H1 from"three";import*as U8 from"three";function R5($,J,X,G,A){let K=!1,H=null,B=0,D=new U8.Box3;for(let U of J.models)if(U.signs)D.expandByPoint(new U8.Vector3(...U.bounds.slice(0,3))),D.expandByPoint(new U8.Vector3(...U.bounds.slice(3)));return function(L){let Q=J.signTexture;if(!Q||H||K||Date.now()<B||!L.intersectsBox(D))return;K=!0,K8(X+Q.file+"?v="+J.geometryRevision,{priority:"low"}).then((N)=>{N.anisotropy=8;let M=[],_=[];for(let z of J.models){let P=z.signs;if(!P)continue;for(let O=0;O<P.length;O+=5){for(let k=0;k<3;k++)M.push(z.origin[k]+P[O+k]/64);_.push(P[O+3]/(16*Q.size[0]),P[O+4]/(16*Q.size[1]))}}let R=new U8.BufferGeometry;R.setAttribute("position",new U8.Float32BufferAttribute(M,3)),R.setAttribute("uv",new U8.Float32BufferAttribute(_,2));let j=new U8.ShaderMaterial({uniforms:{...G,lettering:{value:N}},side:U8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          varying vec2 coord; varying vec3 world;
          void main(){coord=uv;world=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${Q8}
          varying vec2 coord; varying vec3 world; uniform sampler2D lettering;
          void main(){
            vec4 ink=texture2D(lettering,coord);
            if(ink.a<.38)discard;
            vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
            gl_FragColor=vec4(sceneLight(ink.rgb,world,normal,.0,.55,.12),1.);
          }
        `});H=new U8.Mesh(R,j),d8(H,()=>{$.add(H),A()})},()=>{K=!1,B=Date.now()+5000})}}function T5($,J,X,G,A){let K=null,H=null,B=null,D,U=[],L=new Map;function Q(_){for(let R of _)G(R)}function N(){clearTimeout(D),B?.terminate(),B=null,Q(U),U=[]}function M(_){if(_!==null&&Date.now()<(L.get(_)||0))_=null;if(_===H)return;if(N(),H=_,K)Q(K.meshes),K=null;if(_===null)return;D=setTimeout(()=>{let R=$[_],j=R.parts,z=0;B=new Worker("orbit-worker.js");let P=()=>{L.set(_,Date.now()+30000),N(),H=null,A()};function O(){let[k,w]=j[z];B.postMessage({key:_,url:"art/3d/parts/"+R.file+"-"+k+".bin.gz"+J,roofs:!0,groups:[[{index:_,origin:R.origin,offset:0,count:w,retint:R.retint}]]})}B.onerror=P,B.onmessage=({data:k})=>{if(k.error){P();return}if(k.batch){let w=X(k.batch);w.visible=!1,U.push(w)}if(k.done&&++z===j.length){K={index:_,meshes:U},U=[],B.terminate(),B=null;for(let w of K.meshes)w.visible=!0;A()}else if(k.done)O()},O()},180)}return{update:M,showing:(_)=>K?.index===_,requested:()=>H,meshes:()=>K?.meshes||[]}}import*as g8 from"three";var S5={},H0=6,j5=14;function f3(){return 0}function N0($){let J=(X)=>{let G=f3(X)>0;if(G==="FACADES"in $.defines)return;if(G)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(r2.tier),Y8(J)}function r6($,J){let X=S5[J.includes("tsinghua")?"thu":"pku"]||{},G=new Float32Array($.length*H0*4);for(let[K,H]of $.entries()){let B=X[H.id];if(!B)continue;let D=K*H0*4,U=B.ent||[],L=U[0]||[0,0,-1,0],Q=U[1]||[0,0,-1,0];G.set([H.bounds[1],B.fh,B.g,B.st],D),G.set([B.wall[0]/255,B.wall[1]/255,B.wall[2]/255,B.sty+16*(B.flat||0)],D+4),G.set([B.w[0],B.w[1],B.w[2],B.w[3]],D+8),G.set([B.frame[0]/255,B.frame[1]/255,B.frame[2]/255,B.px],D+12),G.set([B.pz,L[0],L[1],L[2]*8+L[3]],D+16);let N=B.base?(B.base[0]>>3<<10|B.base[1]>>3<<5|B.base[2]>>3)*4+(B.bs||1):0;G.set([Q[0],Q[1],Q[2]*8+Q[3],N],D+20)}let A=new g8.DataTexture(G,H0,$.length,g8.RGBAFormat,g8.FloatType);return A.needsUpdate=!0,A}function z5($,J){let X={facadeTex:{value:r6($,J)},facadeLevel:{value:f3(r2.tier)}};return Y8((G)=>{X.facadeLevel.value=f3(G)}),X}var k5=`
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
}`;function g5($,J,X){let A=(S5[X.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!A||!A.ent||f3(r2.tier)===0)return null;let K=[],H=[],B=[0.8,0.79,0.76],D=[0.7,0.69,0.66];function U(Q,N,M,_,R,j,z){let P=[[Q,N,M],[_,N,M],[_,R,M],[Q,R,M],[Q,N,j],[_,N,j],[_,R,j],[Q,R,j]],O=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[k,w,b,x]of O)for(let i of[k,w,b,k,b,x])K.push(...P[i]),H.push(z[0]*255,z[1]*255,z[2]*255,j5)}for(let[Q,N,M,_]of A.ent){let x=function(i,u,s,r,y,d,m){let C=[Q+z*i+R*s,Q+z*u+R*s,Q+z*u+R*r,Q+z*i+R*r],$1=[N+P*i+j*s,N+P*u+j*s,N+P*u+j*r,N+P*i+j*r];U(Math.min(...C),y,Math.min(...$1),Math.max(...C),d,Math.max(...$1),m)},R=M===0?1:M===1?-1:0,j=M===3?1:M===4?-1:0,z=j,P=-R,O=$.bounds[1],k=_/2+0.7,w=_>3?2.2:1.6,b=Math.min(A.g-0.25,3.05);if(x(-k,k,-0.4,w,O+b-0.22,O+b,B),_>3)x(-k+0.15,-k+0.4,w-0.35,w-0.1,O,O+b-0.22,D),x(k-0.4,k-0.15,w-0.35,w-0.1,O,O+b-0.22,D);for(let i=0;i<3;i++)x(-k+0.2-i*0.12,k-0.2+i*0.12,-0.3,0.5+(i+1)*0.32,O-0.02,O+0.38-i*0.12,D)}let L=new g8.BufferGeometry;return L.setAttribute("position",new g8.BufferAttribute(new Float32Array(K),3)),L.setAttribute("tint",new g8.BufferAttribute(new Uint8Array(H),4,!0)),L.setAttribute("owner",new g8.BufferAttribute(new Uint16Array(K.length/3).fill(J),1)),L.computeBoundingSphere(),L.computeBoundingBox(),L}import*as x8 from"three";function x5($,J){let X=1/0,G=1/0,A=1/0,K=-1/0,H=-1/0,B=-1/0;for(let D=0;D<J.length;D+=3){let U=J[D],L=J[D+1],Q=J[D+2];if(U<X)X=U;if(U>K)K=U;if(L<G)G=L;if(L>H)H=L;if(Q<A)A=Q;if(Q>B)B=Q}if(!(X<=K)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new x8.Box3(new x8.Vector3(X,G,A),new x8.Vector3(K,H,B)),$.boundingSphere=new x8.Sphere(new x8.Vector3((X+K)/2,(G+H)/2,(A+B)/2),Math.hypot(K-X,H-G,B-A)/2)}function b5($){let J=1/0,X=1/0,G=1/0,A=-1/0,K=-1/0,H=-1/0;for(let B=0;B<$.length;B+=3){let D=$[B],U=$[B+1],L=$[B+2];if(D<J)J=D;if(D>A)A=D;if(U<X)X=U;if(U>K)K=U;if(L<G)G=L;if(L>H)H=L}return J<=A?new x8.Box3(new x8.Vector3(J,X,G),new x8.Vector3(A,K,H)):new x8.Box3}import*as u1 from"three";var a6=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],t6=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],e6=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],$7=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class W0 extends Error{}var q3=null;function J7(){if(q3)return q3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};q3=class{constructor(X){this.real=X,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=q3.prototype;for(let X of e6)if(X in $)J[X]=function(...G){this.ops.push(1,X,G)};for(let X of a6)if(X in $)J[X]=function(...G){if(this.ops.push(1,X,G),this.mirror[X](...G),X==="save")this.stack.push({...this.state});else if(X==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let X of t6)if(X in $)J[X]=function(...G){return this.real[X](...G)};for(let X of $7)if(X in $)Object.defineProperty(J,X,{get(){return X in this.state?this.state[X]:this.real[X]},set(G){this.state[X]=G,this.ops.push(0,X,G)}});for(let X of Object.getOwnPropertyNames($))if(!(X in J)&&typeof Object.getOwnPropertyDescriptor($,X).value==="function")J[X]=()=>{throw new W0(X)};return q3}var y3=null;function v5($,J,X){let G=J7();if(!y3){let K=document.createElement("canvas");K.width=K.height=1,y3=K.getContext("2d")}y3.setTransform($.getTransform());let A=new G($);A.mirror=y3;try{J(A,...X)}catch(K){if(K instanceof W0)return null;throw K}return A.ops}function f5($,J,X,G){let A=X;while(A<J.length){let K=Math.min(J.length,A+1536);for(;A<K;A+=3)if(J[A]===0)$[J[A+1]]=J[A+2];else $[J[A+1]](...J[A+2]);if(performance.now()>=G)break}return A}var r8=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-xkxmn6vg.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-yqvtsezy.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-n3nmqw6z.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-96fvzf35.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-caa3r8m7.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-aywcmeym.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-vgafjnt2.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-wmbs6ta9.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-h0dv8c0q.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-xmecfg8x.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-91j68rg2.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-nfzdcb74.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-8w7vhk6h.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-f8k38kna.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-r6sdncex.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-k3dbsty2.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-f46ce4aj.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-1sfsxtzx.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-qv4jg5dm.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-q62m398r.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-2f2mg2hy.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-9t66bk9m.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-kk7gs9ga.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-kk7gs9ga.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-cyz8heq9.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-rt7a526d.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-k5qhh3nz.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-xwyye3vp.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-07hdebnt.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-0h32y2es.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-zyb54d4k.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-xg5djzz0.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-9c1gbsd7.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-606ycfty.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-42f7y8za.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-qda7ztdz.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-sh5tcp8w.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-4bxag0ph.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-4q84cq81.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-n9a3hx1f.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-n9a3hx1f.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-n9a3hx1f.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-n9a3hx1f.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-bmqt16f4.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-mxtjmtbg.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-2mmmh2bh.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-mqcq13h6.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-18zc65mp.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-bc6pbftk.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-xqfha6jf.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-zmafgw3c.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-zzm8yn7f.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-vy8ddsrz.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-p8vrp0g3.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-dh1h2brj.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-db3nwr8d.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-xvezrqp5.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-kws5vkpm.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-jwf7zdv9.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-9qffk8x8.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-6jac0qyg.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-99yr7vtw.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-3r96gy1d.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-92yrr9h5.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-ypjbwrfn.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-w0qdfpad.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-vg4yfbk1.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-agcz4fnm.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-87zbvdrf.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-eg5gwkrk.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-53h5k58y.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-dz290sbv.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-zrr5xvae.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-4rqhfppk.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-s6kg9239.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-d4e1yhq0.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-erc9cscn.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-erc9cscn.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-cqma8dta.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-2gasf9kj.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-xeg6xrbh.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-zfn6dsp0.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-qdmetapp.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-535sbghx.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-p9r8gy4e.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-sn3ba42k.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-1veb9ypk.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-g6pwczhn.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-jkwn9dqq.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-depsps8v.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-7ddr9y68.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-8vct54f8.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-x5gw9qh9.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-15x2dq89.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-kaprnsea.js")}],V0=[8000,20000,40000],u5=[[453.4,134.8,7]];function G0($){let J=r8.find((X)=>X.view&&(X.replaces.includes($)||X.place===$||X.clip?.model===$));return J?{tilt:25,...J.view}:null}function y5($={}){let J={...P1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new u1.Vector3(...p5($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new u1.Vector2(0,1)},flood:{value:new u1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new u1.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},X={};if($.fine)X.FINE=1;if($.flat)X.FLAT=1;if($.batch)X.BATCH=1;if($.vine)X.VINE=1;if($.lawn)X.LAWN=1;if($.roofTiles)X.ROOF_TILES=1;return new u1.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??u1.FrontSide,defines:X,vertexShader:`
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
      ${Q8}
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
      }`})}var M0=new WeakMap;function h5($){if(M0.has($))return M0.get($);let J=$.image,X=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),G=()=>[1,1,1,1];try{let A=document.createElement("canvas");A.width=A.height=X;let K=A.getContext("2d",{willReadFrequently:!0});K.drawImage(J,0,0,X,X);let H=K.getImageData(0,0,X,X).data,B=new Float64Array((X+1)*(X+1)*4);for(let L=0;L<X;L++)for(let Q=0;Q<X;Q++)for(let N=0;N<4;N++){let M=((L+1)*(X+1)+Q+1)*4+N;B[M]=H[(L*X+Q)*4+N]/255+B[M-4]+B[M-(X+1)*4]-B[M-(X+1)*4-4]}let D=(L,Q,N,M,_)=>{let R=(N-L)*(M-Q);for(let j=0;j<4;j++)_[j]+=B[(M*(X+1)+N)*4+j]-B[(Q*(X+1)+N)*4+j]-B[(M*(X+1)+L)*4+j]+B[(Q*(X+1)+L)*4+j];return R},U=(L,Q)=>{if(Q-L>=1)return[[0,X]];let N=L-Math.floor(L),M=N+(Q-L),_=Math.floor(N*X),R=Math.max(_+1,Math.ceil(M*X));return R<=X?[[_,R]]:[[_,X],[0,R-X]]};G=(L,Q,N,M)=>{let _=[0,0,0,0],R=0;if($.flipY){let j=1-M;M=1-Q,Q=j}for(let[j,z]of U(L,N))for(let[P,O]of U(Q,M))R+=D(j,P,z,O,_);return _.map((j)=>j/Math.max(1,R))}}catch{}return M0.set($,G),G}function Z7($,J){let X=[],G=[],A=[],K=[];$.updateMatrixWorld(!0);let H=new u1.Vector3;return $.traverse((B)=>{if(!B.isMesh)return;let D=B.geometry.index?B.geometry.toNonIndexed():B.geometry,U=B.material.uniforms||{},L=D.attributes.position,Q=D.attributes.color,N=D.attributes.uv,M=U.hasMap?.value>0.5?U.map.value:null,_=M?h5(M):null,R=U.tintColor?.value||{x:1,y:1,z:1},j=U.glow?.value||0,z=U.flood?.value;for(let P=0;P+2<L.count;P+=3){let O=[1,1,1,1];if(_&&N){let k=[N.getX(P),N.getX(P+1),N.getX(P+2)],w=[N.getY(P),N.getY(P+1),N.getY(P+2)];O=_(Math.min(...k),Math.min(...w),Math.max(...k)+0.0001,Math.max(...w)+0.0001)}for(let k=P;k<P+3;k++){H.fromBufferAttribute(L,k).applyMatrix4(B.matrixWorld),X.push(H.x,H.y,H.z);let w=Q?Q.getX(k):1,b=Q?Q.getY(k):1,x=Q?Q.getZ(k):1;G.push(w*R.x*O[0],b*R.y*O[1],x*R.z*O[2]);let i=z?.x>0?z.x*Math.exp(-Math.max(0,H.y-z.y)/z.z)*(0.3*w*R.x*O[0]+0.59*b*R.y*O[1]+0.11*x*R.z*O[2])*1.1:0;A.push(j*(1-O[3])+i),K.push(J)}}}),{pos:X,col:G,glow:A,slots:K}}function p5($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function X7($,J){let X=[],G=0;for(let Q of $){let N=Q.geometry;if(N.index)N=N.toNonIndexed();if(Q.matrix)N=N.clone().applyMatrix4(Q.matrix);if(!N.attributes.normal)N.computeVertexNormals();let M=N.attributes.position.array,_=N.attributes.normal.array,R=N.attributes.uv?.array,j=M.length/3;if(Q.uv){let[z,P,O,k]=Q.uv,w=new Float32Array(j*2);for(let b=0;b<j;b++){let x=R?Math.min(1,Math.max(0,R[2*b])):0.5,i=R?Math.min(1,Math.max(0,R[2*b+1])):0.5;w[2*b]=z+x*O,w[2*b+1]=P+(1-i)*k}R=w}X.push({part:Q,p:M,n:_,uv:R,count:j}),G+=j}let A=new Float32Array(G*3),K=new Float32Array(G*3),H=new Float32Array(G*3),B=new Float32Array(G*2),D=0;for(let{part:Q,p:N,n:M,uv:_,count:R}of X){if(A.set(N,D*3),K.set(M.length===N.length?M:M.subarray(0,N.length),D*3),Q.colors)H.set(Q.colors.length>R*3?Q.colors.slice(0,R*3):Q.colors,D*3);else{let[j,z,P]=p5(Q.color??16777215);for(let O=D*3,k=(D+R)*3;O<k;O+=3)H[O]=j,H[O+1]=z,H[O+2]=P}if(_)B.set(_.length>R*2?_.subarray(0,R*2):_,D*2);D+=R}let U=new u1.BufferGeometry;U.setAttribute("position",new u1.BufferAttribute(A,3)),U.setAttribute("normal",new u1.BufferAttribute(K,3)),U.setAttribute("color",new u1.BufferAttribute(H,3)),U.setAttribute("uv",new u1.BufferAttribute(B,2)),U.computeBoundingSphere(),U.computeBoundingBox();let L=new u1.Mesh(U,J);return L.layers.enable(2),L}function Q7($){let J=0;return $.traverse((X)=>{if(X.isMesh){let G=X.geometry;J+=(G.index?G.index.count:G.attributes.position.count)/3}}),J}function n8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let X=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let G of X){for(let A of Object.keys(G.uniforms||{}))if(A==="map"&&G.uniforms.map.value)G.uniforms.map.value.dispose();G.dispose()}})}function m5($,J,X,G,A=()=>{}){let K=0,H=!1,B=()=>{if(clearTimeout(K),V1){H=!0;return}K=setTimeout(A,700)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let D=new u1.Group;D.name="landmarks",$.add(D);let U=new u1.Frustum,L=new u1.Matrix4,Q=[];for(let Y of r8){if(!Y.load)continue;let F=J.find((q)=>q.campus===Y.campus);if(!F)continue;let f=Y.replaces.map((q)=>F.models.find((h)=>h.id===q)).filter(Boolean);if(Y.replaces.length&&!f.length)continue;let V=Y.clip&&F.models.find((q)=>q.id===Y.clip.model);if(Y.clip&&!V)continue;if(V&&!f.length)f.push(V);let T=new u1.Box3;if(f.length&&!Y.at)for(let q of f)T.expandByPoint(new u1.Vector3(...q.bounds.slice(0,3))),T.expandByPoint(new u1.Vector3(...q.bounds.slice(3)));else{let[q,h]=Y.at,l=X(q,h),t=Y.radius;T.set(new u1.Vector3(q-t,l-1,h-t),new u1.Vector3(q+t,l+t*1.5,h+t))}let W=f[0],I=W?{origin:W.origin,bounds:W.bounds,ground:W.bounds[1],center:{x:(W.bounds[0]+W.bounds[3])/2,z:(W.bounds[2]+W.bounds[5])/2},size:{x:W.bounds[3]-W.bounds[0],y:W.bounds[4]-W.bounds[1],z:W.bounds[5]-W.bounds[2]}}:{origin:[Y.at[0],X(...Y.at),Y.at[1]],bounds:T.min.toArray().concat(T.max.toArray()),ground:X(...Y.at),center:{x:Y.at[0],z:Y.at[1]},size:{x:Y.radius*2,y:Y.radius*1.5,z:Y.radius*2}};Q.push({spec:Y,region:F,anchor:I,box:T,size:T.getSize(new u1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:Q.length,baked:null})}let N=Math.max(1,Q.length),M=new Uint8Array(N).fill(255),_=new u1.DataTexture(M,N,1,u1.RedFormat,u1.UnsignedByteType);_.needsUpdate=!0;let R=y5({batch:!0,flat:!0,side:u1.DoubleSide,snow:0.8,wet:0.4,hidden:_,hiddenCount:N}),j=new Map,z=!1;function P(Y,F){return O(Y,F?1:0)}function O(Y,F){return w(Y,F>=1?255:Math.round(Math.max(0,F)*127))}function k(Y,F){return w(Y,F<=0?255:F>=1?0:128+Math.round(F*126))}function w(Y,F){if(M[Y.slot]===F)return!1;return M[Y.slot]=F,_.needsUpdate=!0,!0}function b(){for(let Y of Q)if(Y.target==="far"&&Y.shown!=="far"&&(Y.shown!==null||!Y.hidden)&&$1(Y))N1(Y,"far")}let x=260,i=1200,u=1e5,s=new Set,r=new Map,y=0,d=(Y)=>{let F=F1?Y.size*F1[1].clientHeight/F1[2]:0;return 0.35*F*F},m=()=>{let Y=0;for(let F of s)Y+=d(F);return Y};function C(){for(let[Y,F]of r){if(!V1&&s.size&&m()+d(Y)>u)continue;if(r.delete(Y),Y.target===F)N1(Y,F)}}let $1=(Y)=>{let F=j.get(Y.spec.campus);return Boolean(Y.baked&&F?.mesh&&!F.dirty&&F.mesh.parent)};function J1(Y){let F=s.delete(Y);Y.fade=null;let f=Y.built.get("prev");if(f&&Y.shown!=="prev")Y.built.delete("prev"),D.remove(f),n8(f),F=!0;for(let[V,T]of Y.built){let W=V===Y.shown,I=T.userData.fade?.value;if(T.visible!==W||I&&(I.x!==0||I.y!==1))F=!0;T.visible=W,I?.set(0,1)}if(F=P(Y,Y.shown!=="far")||F,F)B();return F}function Q1(Y){y=0;for(let F of s){let f=F.fade;f.elapsed=(f.elapsed||0)+(f.last===void 0?0:Math.min(50,Math.max(0,Y-f.last))),f.last=Y;let V=Math.min(1,f.elapsed/f.duration);if(V>=1){if(J1(F),queueMicrotask(C),F.clipAfter)F.clipAfter=!1,D1(F);if(f.voxels)B();continue}if(f.voxels){let W=f.voxels!=="near";for(let[I,q]of F.built)if(q.visible=I===f.to,I===f.to)q.userData.fade?.value.set(...W?[0,V]:[1-V,1]);if(f.to!=="far")P(F,!0);else if(W)k(F,V);else O(F,1-V);continue}let T=f.to==="far"?1-V:V;for(let[W,I]of F.built){let q=W===f.to?!0:W===f.from?!1:null;if(I.visible=q!==null,q!==null)I.userData.fade?.value.set(...q===(f.to!=="far")?[0,T]:[T,1])}if(f.to==="far"||f.from==="far")O(F,T);else P(F,!0)}if(G(),s.size)y=requestAnimationFrame(Q1)}function N1(Y,F){if(Y.fade?.to===F)return;if(!V1&&!Y.fade&&s.size&&m()+d(Y)>u){r.set(Y,F);return}r.delete(Y);let f=Y.fade?Y.fade.to:Y.shown;if(f===null&&Y.hidden&&M[Y.slot]===0&&$1(Y))f="far";let V=Y.fade?J1(Y):!1,T=F==="far"?$1(Y):Y.built.has(F),W=f!==null&&(f==="far"?$1(Y):Y.built.has(f));if(F==="far"&&!T&&W){if(V)G();return}if(F==="far"&&!T&&f===null&&!Y.hidden){if(V)G();return}if(f===null&&T&&Y1(Y,F))return;if(Y.shown=F,f===F||!T||!W){if(J1(Y)||V)G();return}if(Y.fade={from:f,to:F,start:performance.now(),duration:V1?x:i},s.add(Y),!y)y=requestAnimationFrame(Q1)}function Y1(Y,F){if(Y.hidden&&(Y.spec.replaces.length||Y.spec.clip))return!1;let f=Y.region.architecture,V=new Set(Y.spec.replaces.map((I)=>f.level(I))),T=!Y.spec.replaces.length||Y.spec.clip?"none":V.size===1?[...V][0]:null;if(!T){if(Y.voxelTries=(Y.voxelTries||0)+1,Y.voxelTries>4)return!1;for(let I of Y.spec.replaces)if(f.level(I)==="near")f.yieldTo(I);return clearTimeout(Y.voxelTimer),Y.voxelTimer=setTimeout(()=>{if(Y.shown===null&&Y.target===F&&!Y.fade)N1(Y,F)},i+80),!0}Y.voxelTries=0;let W=V1?x:i;if(Y.spec.clip)Y.clipAfter=!0;else{for(let I of Y.spec.replaces)f.replace(I,!0,W);Y.hidden=!0}if(Y.shown=F,Y.fade={from:null,to:F,start:performance.now(),duration:W,voxels:T},s.add(Y),!y)y=requestAnimationFrame(Q1);return B(),!0}function X1(){z=!1;for(let[Y,F]of j){if(!F.dirty)continue;F.dirty=!1;let f=Q.filter((G1)=>G1.spec.campus===Y&&G1.baked),V=f.reduce((G1,O1)=>G1+O1.baked.slots.length,0),T=new Float32Array(V*3),W=new Float32Array(V*3),I=new Float32Array(V),q=new Float32Array(V),h=0;for(let G1 of f)T.set(G1.baked.pos,h*3),W.set(G1.baked.col,h*3),I.set(G1.baked.glow,h),q.set(G1.baked.slots,h),h+=G1.baked.slots.length;let l=new u1.BufferGeometry;l.setAttribute("position",new u1.BufferAttribute(T,3)),l.setAttribute("color",new u1.BufferAttribute(W,3)),l.setAttribute("glowAmount",new u1.BufferAttribute(I,1)),l.setAttribute("slot",new u1.BufferAttribute(q,1)),l.setAttribute("normal",new u1.BufferAttribute(new Float32Array(V*3),3)),l.setAttribute("uv",new u1.BufferAttribute(new Float32Array(V*2),2));let t=new u1.Box3;for(let G1 of f)t.union(G1.baked.box);if(l.boundingBox=t,l.boundingSphere=t.isEmpty()?new u1.Sphere:t.getBoundingSphere(new u1.Sphere),F.mesh)F.mesh.geometry.dispose(),F.mesh.geometry=l;else{F.mesh=new u1.Mesh(l,R),F.mesh.renderOrder=l8,F.mesh.layers.enable(2),F.mesh.userData.batch=Y,F.mesh.frustumCulled=!0;let G1=F.mesh;d8(G1,()=>{D.add(G1),b(),B(),G()})}}b(),B(),G()}function x1(Y,F){Y.baked=Z7(F,Y.slot),Y.baked.box=b5(Y.baked.pos),Y.baked.textureSize=j2().textureSize,n8(F);let f=j.get(Y.spec.campus)||{mesh:null,dirty:!1};if(j.set(Y.spec.campus,f),f.dirty=!0,!z)z=!0,setTimeout(X1,120)}function g1(Y,F,f=!1){let T=j2().textureSize,W=[];return W.fade={value:new u1.Vector2(0,1)},{THREE:u1,detail:F,budget:V0[F],anchor:Y.anchor,ground:X,textureSize:T,paints:W,material:(I)=>y5({fade:W.fade,ground:Y.anchor.ground,planSide:Math.min(Y.anchor.size.x,Y.anchor.size.z),...Y.spec.floodlit?{flood:{strength:Y.spec.floodlit,base:Y.anchor.ground,reach:Y.spec.floodReach}}:{},...I}),merge:X7,dispose:n8,canvas(I,q,h){let l=Math.min(1,T/Math.max(I,q)),t=document.createElement("canvas");t.width=Math.max(1,Math.round(I*l)),t.height=Math.max(1,Math.round(q*l));let G1=t.getContext("2d",f?{willReadFrequently:!0}:void 0);G1.scale(l,l);for(let M1 of[h].flat())W.push({c:G1,draw:M1,args:[I,q]});let O1=new u1.CanvasTexture(t);return W.textures=[...W.textures||[],O1],O1.flipY=!1,O1.anisotropy=4,O1.wrapS=O1.wrapT=u1.RepeatWrapping,O1}}}let E1=null;function t1(Y,F,f=!1){let V=f?"far":F,T=j2().textureSize,W=Y.prebuilt.get(V);if(W){if(Y.prebuilt.delete(V),W.textureSize===T)return W.object;n8(W.object)}if(E1)return null;try{let I=g1(Y,F,f),q=Y.module.build(I);q.userData.fade=I.paints.fade;let h=Q7(q);if(h>V0[F])console.warn("Landmark",Y.spec.id,"detail",F,"uses",h,"triangles (budget",V0[F]+")");let l=[...I.paints];if(f)for(let t of I.paints.textures||[])l.push(()=>h5(t));if(!l.length)return q;return E1={entry:Y,key:V,object:q,steps:l,textures:I.paints.textures||[],textureSize:T,bake:f},null}catch(I){return console.error("Landmark",Y.spec.id,I),Y.failed=Date.now()+60000,null}}function $2(){let Y=E1,F=performance.now(),f=F+8;try{do{if(Y.ops){if(Y.at=f5(Y.ops.c,Y.ops.list,Y.at,f),Y.at<Y.ops.list.length)break;Y.ops=null;continue}if(performance.now()>F+3)break;let V=Y.steps.shift();if(typeof V==="function"){V();continue}let T=v5(V.c,V.draw,V.args);if(T)Y.ops={c:V.c,list:T},Y.at=0;else V.draw(V.c,...V.args)}while((Y.steps.length||Y.ops)&&performance.now()<f)}catch(V){return console.error("Landmark",Y.entry.spec.id,V),Y.entry.failed=Date.now()+60000,E1=null,n8(Y.object),!0}if(Y.steps.length||Y.ops)return!1;for(let V of Y.textures)V.needsUpdate=!0;return E1=null,Y.entry.prebuilt.set(Y.key,{object:Y.object,textureSize:Y.textureSize}),!0}let O2=(Y,F,f)=>{let V=j2().textureSize;if(f)return Y.baked?.textureSize===V;return(Y.pending.get(F)||Y.built.get(F))?.userData.textureSize===V};function J2(Y,F,f){let V=f?"far":F;if(Y.target=V,Y.shown===V&&O2(Y,F,f))return;if(f){if(!O2(Y,0,!0)){let T=t1(Y,0,!0);if(!T)return;x1(Y,T)}N1(Y,"far")}else if(!O2(Y,F,!1)){let T=j2().textureSize,W=t1(Y,F);if(!W)return;if(W.userData.textureSize=T,W.name=Y.spec.id,W.traverse((I)=>{if(I.isMesh){if(!I.userData.noShadow)I.layers.enable(2);if(I.userData.landmark=Y,!I.material.transparent)I.renderOrder=l8}}),Y.pending.set(F,W),d8(W,()=>{if(Y.pending.get(F)!==W){n8(W);return}Y.pending.delete(F);let I=Y.built.get(F);if(I&&Y.target!==F&&(Y.shown===F||Y.fade?.from===F||Y.fade?.to===F)){n8(W);return}if(I){if(Y.fade)J1(Y);if(Y.shown===F&&Y.target===F){let q=Y.built.get("prev");if(q)D.remove(q),n8(q);Y.built.set("prev",I),Y.shown="prev"}else D.remove(I),n8(I)}if(Y.built.set(F,W),W.visible=!1,D.add(W),Y.target===F){if(I&&Y.shown===F)Y.shown=null;N1(Y,F),D1(Y)}B(),G()}),Y.shown===null&&!Y.baked)return;if(Y.shown===null)N1(Y,"far")}else N1(Y,F);D1(Y)}function D1(Y){if(Y.hidden||Y.shown===null||Y.clipAfter)return;Y.hidden=!0;for(let F of Y.spec.replaces)Y.region.architecture.replace(F,!0);if(Y.spec.clip){let F=Y.anchor.ground;Y.clipBoxes??=Y.spec.clip.boxes.map(([f,V,T,W,I,q])=>[f,V+F,T,W,I+F,q]),Y.region.architecture.clip(Y.spec.clip.model,Y.clipBoxes,!0)}B()}let g=new Map,e=0,V1=!1,T1=globalThis.requestIdleCallback?(Y)=>requestIdleCallback(Y,{timeout:250}):(Y)=>setTimeout(Y,30);function h1(){if(e=0,E1){if($2()){if(F1)b1(...F1)}if(E1||g.size)e=T1(h1);return}let Y=null;for(let[F,f]of g)if(!Y||f.priority>Y[1].priority)Y=[F,f];if(!Y)return;if(V1&&!Y[0].prebuilt.has(Y[1].far?"far":Y[1].detail)&&!O2(Y[0],Y[1].detail,Y[1].far)){e=setTimeout(h1,200);return}if(g.delete(Y[0]),J2(Y[0],Y[1].detail,Y[1].far),g.size||E1)e=T1(h1)}function o1(Y,F,f,V){if(O2(Y,F,f)){g.delete(Y),J2(Y,F,f);return}if(Y.shown===null&&Y.hidden&&!Y.fade){let T=[...Y.built.keys()].filter((I)=>I!=="prev").sort((I,q)=>Math.abs(I-F)-Math.abs(q-F)),W=f&&$1(Y)?"far":T.length?T[0]:$1(Y)?"far":null;if(W!==null)Y.target=W,N1(Y,W)}if(g.set(Y,{detail:F,far:f,priority:V}),!e)e=T1(h1)}function Z1(Y){if(r.delete(Y),Y.shown===null)return;Y.target=null;let F=s.delete(Y);Y.fade=null;for(let f of Y.built.values())F||=f.visible,f.visible=!1,f.userData.fade?.value.set(0,1);if(Y.baked)F=P(Y,!1)||F;if(Y.shown=null,F)G(),B()}let F1=null;function b1(Y,F,f){F1=[Y,F,f],L.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),U.setFromProjectionMatrix(L);let V=j2();for(let T of Q){if(!U.intersectsBox(T.box)){g.delete(T),Z1(T);continue}let W=T.size*F.clientHeight/f,I=V1?T.target??T.shown:null,q=I!==null&&I!=="far",h=W<=(q?110:140),l=Math.min(V.landmarkDetail,W>(I===2?440:520)?2:W>(q?110:140)?1:0);if(T.module){o1(T,l,h,W);continue}if(T.loading||Date.now()<T.failed)continue;T.loading=!0,T.spec.load().then((t)=>{if(T.module=t.default,T.loading=!1,F1)b1(...F1)}).catch((t)=>{T.loading=!1,T.failed=Date.now()+30000,console.warn("Landmark module",T.spec.id,t)})}if(r.size)queueMicrotask(C)}Y8(()=>{let Y=j2();for(let F of Q){for(let[f,V]of F.built)if(f>Y.landmarkDetail){if(D.remove(V),n8(V),F.built.delete(f),F.shown===f)F.shown=null}for(let f of F.pending.keys())if(f>Y.landmarkDetail)F.pending.delete(f)}if(F1)b1(...F1)});let v1=new WeakMap;return{update:b1,motion(Y){if(V1=Y,Y)C();if(!Y&&H)H=!1,B()},state(){let Y=F1;if(!Y)return[];return Q.filter((F)=>U.intersectsBox(F.box)).map((F)=>({id:F.spec.id,shown:F.shown,pixels:Math.round(F.size*Y[1].clientHeight/Y[2]),queued:g.has(F),built:[...F.built.keys()],painting:E1?.entry===F,hidden:F.hidden,batch:M[F.slot],fade:F.fade&&[F.fade.from,F.fade.to,F.fade.voxels||""].join(">"),levels:F.spec.replaces.map((f)=>F.region.architecture.level?.(f)).join(","),target:F.target,deferred:r.get(F)}))},top(Y){let F=Q.find((V)=>V.spec.place===Y||V.spec.replaces.includes(Y)||V.spec.clip?.model===Y),f=F&&[...F.built.values()].find((V)=>V.visible);if(!f)return null;if(!v1.has(f))v1.set(f,new u1.Box3().setFromObject(f).max.y);return v1.get(f)},pick(Y){let F=Y.intersectObjects(D.children.filter((f)=>f.visible),!0);for(let f of F){let V=f.object.userData.landmark;if(f.object.userData.batch){if(V=Q[f.object.geometry.attributes.slot.getX(f.face.a)],!V||M[V.slot])continue}if(!V)continue;let T=V.spec.place||V.spec.replaces[0]||V.spec.clip?.model;if(T)return{id:T,distance:f.distance}}},group:D}}import*as d1 from"three";var c5=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var U0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],L3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],d5=800,u3=l8+0.25,l5=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),C8={...P1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},P3=1.3,o5=Math.log(1.15),D0=`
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
    float cards=treeForce<0.?1.-smoothstep(c,c*${P3},span):treeForce;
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
${Q8}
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
}`;async function Y7($){let J=await h2("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function B7($,J,X){let G=J.templates[X],K=G.vertexCount,H=G.vertexOffset*16,B=new DataView($),D=new Float32Array(K*3),U=new Int8Array(K*3),L=new Uint16Array(K*2),Q=new Uint8Array(K),N=new Uint8Array(K),M=new Uint8Array(K);for(let R=0;R<K;R++){let j=H+R*16;for(let z=0;z<3;z++)D[3*R+z]=B.getInt16(j+2*z,!0)/64,U[3*R+z]=B.getInt8(j+6+z);Q[R]=B.getUint8(j+9),L[2*R]=B.getUint16(j+10,!0),L[2*R+1]=B.getUint16(j+12,!0),N[R]=B.getUint8(j+14),M[R]=B.getUint8(j+15)}let _=new d1.BufferGeometry;return _.setAttribute("position",new d1.BufferAttribute(D,3)),_.setAttribute("normal",new d1.BufferAttribute(U,3,!0)),_.setAttribute("uv",new d1.BufferAttribute(L,2,!0)),_.setAttribute("kind",new d1.BufferAttribute(Q,1)),_.setAttribute("drop",new d1.BufferAttribute(N,1)),_.setAttribute("ao",new d1.BufferAttribute(M,1)),_.setIndex(new d1.BufferAttribute(new Uint16Array($,J.vertexBytes+G.indexOffset*2,G.indexCount),1)),_}function H7($){let J=$.attributes.kind.array,X=$.attributes.position.array,G=$.index.array,A=[],K=[];for(let M=0;M<J.length;M++)if(J[M]===2)K.push(M);for(let M=0;M<G.length;M+=3)if(J[G[M]]===4)A.push(G[M],G[M+1],G[M+2]);if(K.length<8)return null;let H=0,B=0,D=K[0],U=K[0];for(let M of K){if(H+=X[M*3],B+=X[M*3+2],X[M*3+1]>X[D*3+1])D=M;if(X[M*3+1]<X[U*3+1])U=M}H/=K.length,B/=K.length;let L=[,,,,,,].fill(-1),Q=[,,,,,,].fill(-1);for(let M of K){if(M===D||M===U)continue;let _=X[M*3]-H,R=X[M*3+2]-B,j=_*_+R*R,z=Math.floor((Math.atan2(R,_)/Math.PI+1)*3)%6;if(j>Q[z])Q[z]=j,L[z]=M}let N=L.filter((M)=>M>=0);if(N.length<3)return null;for(let M=0;M<N.length;M++){let _=N[M],R=N[(M+1)%N.length];A.push(D,_,R,U,R,_)}return A}function N7($,J,X){let K=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],H=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],B=[150,170,230,230,170,150],D=[0.5,0.75,0.5,0.6666666666666666],U=[],L=[],Q=[],N=[],M=[],_=[],R=[],j=[];for(let O of $){let k=0,w=Math.abs(Math.sin(O[0][0]*12.9898+O[0][1]*78.233)*43758.5453)%1;for(let b=0;b<O.length;b++){let[x,i]=O[b],[u,s]=O[Math.max(0,b-1)],[r,y]=O[Math.min(O.length-1,b+1)],d=r-u,m=y-s,C=Math.hypot(d,m)||1;if(d/=C,m/=C,b)k+=Math.hypot(x-u,i-s);let $1=m,J1=-d,Q1=J(x,i),N1=D[0]+(D[1]-D[0])*Math.abs(k/4%2-1),Y1=U.length/3;if(K.forEach(([X1,x1],g1)=>{U.push(x+$1*X1,Q1+x1,i+J1*X1),L.push(Math.round($1*H[g1][0]*127),Math.round(H[g1][1]*127),Math.round(J1*H[g1][0]*127)),Q.push(Math.round(N1*65535),Math.round((D[2]+(D[3]-D[2])*g1/5)*65535)),N.push(2),M.push(0),_.push(B[g1]),R.push(6,w,1)}),b)for(let X1=0;X1<5;X1++){let x1=Y1-6+X1,g1=Y1+X1;j.push(x1,g1,x1+1,x1+1,g1,g1+1)}}}let z=new d1.BufferGeometry;z.setAttribute("position",new d1.BufferAttribute(new Float32Array(U),3)),z.setAttribute("normal",new d1.BufferAttribute(new Int8Array(L),3,!0)),z.setAttribute("uv",new d1.BufferAttribute(new Uint16Array(Q),2,!0)),z.setAttribute("kind",new d1.BufferAttribute(new Uint8Array(N),1)),z.setAttribute("drop",new d1.BufferAttribute(new Uint8Array(M),1)),z.setAttribute("ao",new d1.BufferAttribute(new Uint8Array(_),1)),z.setAttribute("treeInfo",new d1.BufferAttribute(new Float32Array(R),3)),z.setIndex(new d1.BufferAttribute(new Uint32Array(j),1)),z.computeBoundingSphere();let P=new d1.Mesh(z,X);return P.renderOrder=u3,P.layers.enable(3),P}function L0($,J,X,G,A,K,H=new Set,B=[]){let D=new d1.Group;$.add(D);let U=new Set(c5.map(([W,I])=>W+","+I)),L=(W)=>u5.some(([I,q,h])=>(W[1]-I)**2+(W[2]-q)**2<h*h),Q=[],N=[];J.forEach((W,I)=>{if(!U.has(W[1]+","+W[2])&&!L(W)&&!H.has(W))Q.push(W),N.push(Number(A[I])||0)});let M=new Uint8Array(Q.length),_=new Uint8Array(Q.length),R=new d1.ShaderMaterial({uniforms:C8,vertexShader:D0,fragmentShader:I0,side:d1.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:d1.EqualDepth,depthWrite:!1}),j=new d1.ShaderMaterial({uniforms:C8,vertexShader:D0,fragmentShader:I0,side:d1.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),z=new d1.ShaderMaterial({uniforms:C8,vertexShader:D0,fragmentShader:I0,side:d1.DoubleSide}),P=new d1.Object3D,O=new Map,k=new Map,w=!1,b,x=L3[j2().treeDetail]||L3[2],i=[],u=!1,s=null,r=0,y=null,d=!1,m=()=>!j2().treeDetail;C8.treeClumps.value=m()?0:1;let C=new Set,$1=0,J1=0,Q1=0,N1=0,Y1=new Map,X1=new Set,x1=0,g1=!1,E1=new Float32Array(Q.length),t1=(W)=>Math.abs(Math.round(W[1]*7+W[2]*13))%2,$2=(W)=>Math.abs(Math.sin(W[1]*12.9898+W[2]*78.233)*43758.5453)%1,O2=(W)=>{let[,I,q,h]=W;return P.position.set(I,G(I,q),q),P.rotation.set(0,Math.abs(I*19+q*37)%6.28,0),P.scale.setScalar(h),P.updateMatrix(),P.matrix};function J2(W){let I=N[W];return I===1?5:I===2?7:I===3?4:I===4?2:I===5?9:0}let D1=u8.then(()=>Promise.all([Y7("trees-species.bin.gz"),h2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((W)=>W.ok?W.json():null).catch(()=>null),j8(()=>K8("art/3d/tree-atlas.webp")),t8()])).then(([W,I,q,h])=>{h.flipY=!1,h.anisotropy=4,h.generateMipmaps=!0,h.minFilter=d1.LinearMipmapLinearFilter,C8.treeAtlas.value=h,C8.treeBark.value=I.barkCells.map((W1)=>new d1.Vector4(...W1));let l=new Map;J.forEach((W1,j1)=>l.set(W1,j1)),Q.forEach((W1,j1)=>{let A1=q?.species?.[l.get(W1)];M[j1]=A1===void 0?J2(j1):parseInt(A1,36),_[j1]=q?.paint?.[l.get(W1)]==="1"?16:0;let c1=q?.scale?.[l.get(W1)];if(c1)Q[j1]=[W1[0],W1[1],W1[2],c1]});let t=Q.map((W1)=>W1[3]).sort((W1,j1)=>W1-j1),G1=t[t.length>>1]||1;Q.forEach((W1,j1)=>{let A1=Math.abs(Math.sin(W1[1]*39.3468+W1[2]*11.135)*24634.6345)%1;E1[j1]=Math.min(1.1,Math.max(0.93,Math.sqrt(W1[3]/G1)))*(0.97+0.15*A1)});let O1=new Map,M1=(W1)=>{if(!O1.has(W1))O1.set(W1,B7(W,I,W1));return O1.get(W1)},C1=(W1,j1)=>{let A1=0,c1=0,Z2=0,s1=W1.map((b2)=>{let D2=M1(U0[M[b2]]+(j1?"-farlow-":"-far-")+t1(Q[b2]));return A1+=D2.attributes.position.count,c1+=D2.index.count,D2.userData.coarse??=H7(D2)||Array.from(D2.index.array),Z2+=D2.userData.coarse.length,D2}),B2=new Float32Array(A1*3),Y2=new Int8Array(A1*3),f2=new Uint16Array(A1*2),a2=new Uint8Array(A1),X2=new Uint8Array(A1),B8=new Uint8Array(A1),t2=new Float32Array(A1*3),L1=new Uint32Array(c1),I1=new Uint32Array(Z2),L2=new Map,H2=0,p2=0,Z8=0;W1.forEach((b2,D2)=>{let A2=s1[D2],D8=A2.attributes.position.count,P2=O2(Q[b2]).elements,I8=A2.attributes.position.array,k2=A2.attributes.normal.array,k8=M[b2],R2=$2(Q[b2]);for(let y2=0,d2=3*H2;y2<D8;y2++,d2+=3){let a=I8[3*y2],K1=I8[3*y2+1],i1=I8[3*y2+2];B2[d2]=P2[0]*a+P2[4]*K1+P2[8]*i1+P2[12],B2[d2+1]=P2[1]*a+P2[5]*K1+P2[9]*i1+P2[13],B2[d2+2]=P2[2]*a+P2[6]*K1+P2[10]*i1+P2[14];let a1=k2[3*y2],r1=k2[3*y2+1],Q2=k2[3*y2+2],V2=P2[0]*a1+P2[4]*r1+P2[8]*Q2,E2=P2[1]*a1+P2[5]*r1+P2[9]*Q2,C2=P2[2]*a1+P2[6]*r1+P2[10]*Q2,V8=127/(Math.hypot(V2,E2,C2)||1);Y2[d2]=Math.round(V2*V8),Y2[d2+1]=Math.round(E2*V8),Y2[d2+2]=Math.round(C2*V8),t2[d2]=k8,t2[d2+1]=R2,t2[d2+2]=1}f2.set(A2.attributes.uv.array,H2*2),a2.set(A2.attributes.kind.array,H2),X2.set(A2.attributes.drop.array,H2),B8.set(A2.attributes.ao.array,H2);for(let y2=0;y2<A2.index.count;y2++)L1[p2+y2]=A2.index.array[y2]+H2;for(let y2 of A2.userData.coarse)I1[Z8++]=y2+H2;L2.set(b2,{start:H2,count:D8,template:A2}),H2+=D8,p2+=A2.index.count});let N2=new d1.BufferGeometry;N2.setAttribute("position",new d1.BufferAttribute(B2,3)),N2.setAttribute("normal",new d1.BufferAttribute(Y2,3,!0)),N2.setAttribute("uv",new d1.BufferAttribute(f2,2,!0)),N2.setAttribute("kind",new d1.BufferAttribute(a2,1)),N2.setAttribute("drop",new d1.BufferAttribute(X2,1)),N2.setAttribute("ao",new d1.BufferAttribute(B8,1)),N2.setAttribute("treeInfo",new d1.BufferAttribute(t2,3)),N2.setIndex(new d1.BufferAttribute(L1,1));let m2=new d1.Mesh(N2,z);m2.renderOrder=u3,m2.layers.enable(3),m2.userData.full=N2.index,m2.userData.coarse=new d1.BufferAttribute(I1,1),N2.computeBoundingSphere();for(let b2 of L2.values())b2.mesh=m2;return{mesh:m2,refs:L2}},R1=()=>{let W1=new Map;return Q.forEach((j1,A1)=>{let c1=[Math.floor(j1[1]/d5),Math.floor(j1[2]/d5)].join("/");if(!W1.has(c1))W1.set(c1,[]);W1.get(c1).push(A1)}),[...W1.values()]},p1=(W1,j1)=>{for(let A1 of i)D.remove(A1),A1.geometry.dispose();i=[],O.clear(),u=j1,s=null;for(let{mesh:A1,refs:c1}of W1){if(d)A1.geometry.setIndex(A1.userData.coarse);D.add(A1),i.push(A1);for(let[Z2,s1]of c1)O.set(Z2,s1)}for(let A1 of V1)g(A1,!1);for(let A1 of C)if(Y1.has(A1))F1(A1,Y1.get(A1));else g(A1,!1)};if(y=(W1,j1=!1)=>{let A1=++r,c1=R1();if(!j1){p1(c1.map((B2)=>C1(B2,W1)),W1);return}let Z2=[];s=W1;let s1=()=>{if(A1!==r){for(let B2 of Z2)B2.mesh.geometry.dispose();return}if(Z2.push(C1(c1[Z2.length],W1)),Z2.length<c1.length){l5(s1);return}p1(Z2,W1),X()};l5(s1)},y(m()),B.length)D.add(N7(B,G,z));for(let W1 of U0)for(let j1 of[0,1]){let A1=W1+"-near-"+j1,c1=M1(A1).clone();c1.setAttribute("treeInfo",new d1.InstancedBufferAttribute(new Float32Array(Math.max(3*L3[2].count,x.count)*3),3));let Z2=new d1.InstancedMesh(c1,R,Math.max(3*L3[2].count,x.count));Z2.renderOrder=u3,Z2.layers.enable(3),Z2.count=0,Z2.frustumCulled=!1;let s1=new d1.InstancedMesh(c1,j,Z2.instanceMatrix.count);s1.instanceMatrix=Z2.instanceMatrix,s1.renderOrder=u3-0.01,s1.layers.enable(3),s1.count=0,s1.visible=!1,s1.frustumCulled=!1,Z2.userData.pre=s1,D.add(s1,Z2),k.set(A1,Z2)}if(w=!0,X(),K?.(),e)h1(e);if(b)b1(...b)}).catch((W)=>console.warn("Trees",W));function g(W,I){let{mesh:q,start:h,count:l}=O.get(W),t=q.geometry.attributes.kind,G1=O.get(W).kinds??=t.array.slice(h,h+l);if(I)t.array.set(G1,h);else t.array.fill(9,h,h+l);t.addUpdateRange(h,l),t.needsUpdate=!0}let e=null,V1=new Set,T1=(W)=>{let I=W[1]-e.x,q=W[2]-e.z,h=I*e.dx+q*e.dz;return h>-(e.back??e.r)&&h<e.length&&Math.abs(I*e.dz-q*e.dx)<e.r+3.4*W[3]};function h1(W){if(e=W,!w)return;for(let I of V1)if(!C.has(I))g(I,!0);if(V1=new Set,e)Q.forEach((I,q)=>{if(T1(I)){if(V1.add(q),!C.has(q))g(q,!1)}});if($1=0,b)b1(...b);X()}let o1=(W)=>Math.max(1,Math.round(x.span*E1[W])),Z1=1.24;function F1(W,I){let{mesh:q,start:h,count:l}=O.get(W),t=q.geometry.attributes.treeInfo,G1=I?-I:1;for(let O1=h;O1<h+l;O1++)t.array[3*O1+2]=G1;t.addUpdateRange(3*h,3*l),t.needsUpdate=!0}function b1(W,I,q=b?.[2]){if(b=[W.clone(),I,q],!w)return;let{flat:h,radius:l}=x,t=q?Math.sin(q.azimuth):0,G1=q?Math.cos(q.azimuth):0,O1=q?Math.sin(q.pitch):1,M1=q?Math.cos(q.pitch):0,C1=q&&!h?(L1)=>{let I1=L1[1]-W.x,L2=L1[2]-W.z;return Math.hypot(I1*G1-L2*t,(I1*t+L2*G1)*O1-5.5*L1[3]*M1)}:(L1)=>Math.hypot(L1[1]-W.x,L1[2]-W.z),R1=12+0.2*I,p1=I*(q?.aspect||1)/2,W1=I/2,j1=q&&!h?(L1)=>{let I1=L1[1]-W.x,L2=L1[2]-W.z;return Math.max(0,Math.abs(I1*G1-L2*t)-p1,Math.abs((I1*t+L2*G1)*O1-5.5*L1[3]*M1)-W1)}:()=>0,A1=x.span*Z1*P3,c1=(L1)=>g1&&C.has(L1),Z2=h?()=>I<=x.span:(L1)=>I<A1*(c1(L1)?1.5:1.25),s1=q?.aspect||1,B2=q&&!h?(L1)=>{let I1=L1[1]-W.x,L2=L1[2]-W.z;return Math.max(Math.abs(I1*G1-L2*t)/s1,Math.abs((I1*t+L2*G1)*O1-5.5*L1[3]*M1))}:C1,Y2=Q.map((L1,I1)=>[h?C1(L1):B2(L1),I1,j1(L1)]).filter(([L1,I1,L2])=>!V1.has(I1)&&Z2(I1)&&(!h||L1<l)&&L2<(c1(I1)?2*R1:R1)).sort((L1,I1)=>c1(I1[1])-c1(L1[1])||L1[0]-I1[0]),f2=Y2.filter((L1)=>L1[2]===0);Q1=f2.length;let a2=Y2.splice(3*x.count);if(X1.clear(),!g1&&!h)for(let L1 of a2){let I1=L1[1],L2=Y1.get(I1);if(C.has(I1)&&L2!==void 0&&I<L2*P3)Y2.push(L1),X1.add(I1),Y.delete(I1)}let X2=(L1)=>(L1[1]-W.x)*t+(L1[2]-W.z)*G1;Y2.sort(q&&!h?(L1,I1)=>X2(Q[I1[1]])-X2(Q[L1[1]]):(L1,I1)=>L1[0]-I1[0]);let B8=new Set(Y2.map(([,L1])=>L1));if(!h){let L1=Math.exp(Math.round(Math.log(I)/o5)*o5),I1=C8.treeShadowSpan.value;if(L1!==I1){let L2=(H2)=>[...Y1.values()].some((p2)=>H2>p2&&H2<p2*P3);if(C8.treeShadowSpan.value=L1,L2(I1)||L2(L1))J1++,X()}}if(Math.abs(I-$1)<$1*0.12&&B8.size===C.size&&[...B8].every((L1)=>C.has(L1)))return;for(let L1 of C)if(!B8.has(L1)){if(Y1.has(L1))F1(L1,0),Y1.delete(L1);g(L1,!V1.has(L1))}for(let L1 of k.values())L1.count=0,L1.visible=!1;let t2=new Set;for(let[L1,I1]of Y2){let L2=Q[I1],H2=k.get(U0[M[I1]]+"-near-"+t1(L2)),p2=H2.geometry.attributes.treeInfo;if(H2.count>=H2.instanceMatrix.count)continue;let Z8=x.detail;if(h){if(!C.has(I1))g(I1,!1)}else{let N2=o1(I1),m2=C.has(I1)?Y1.get(I1):void 0,b2=Math.max(1,Math.floor(I/P3)),D2=m2??N2;if(m2===void 0&&b2<N2&&$1>0)D2=b2,Y.add(I1);if(Y1.get(I1)!==D2)F1(I1,D2),Y1.set(I1,D2);Z8+=2+D2,F.set(I1,[H2,H2.count])}H2.visible=!0,t2.add(I1),p2.setXYZ(H2.count,M[I1]+_[I1],$2(L2),Z8),p2.needsUpdate=!0,H2.setMatrixAt(H2.count++,O2(L2)),H2.instanceMatrix.needsUpdate=!0}for(let L1 of C)if(!t2.has(L1)&&B8.has(L1)){if(Y1.has(L1))F1(L1,0),Y1.delete(L1);g(L1,!0)}for(let L1 of k.values())L1.userData.pre.count=L1.count,L1.userData.pre.visible=L1.visible;if(N1=f2.filter((L1)=>!t2.has(L1[1])).length,C=t2,$1=I,J1++,X(),Y.size&&!V)V=setTimeout(T,f);if(X1.size&&!x1)x1=setTimeout(v1,f)}function v1(){x1=0;let W=b?.[1];if(g1){for(let q of X1)if(C.has(q))Y.add(q);if(X1.clear(),Y.size&&!V)V=setTimeout(T,f);return}let I=!0;for(let q of X1){let h=F.get(q);if(!C.has(q)||!h||!W)continue;let l=Y1.get(q),t=Math.max(1,Math.floor(W/P3)),G1=Math.max(t,Math.min(l-1,Math.round(l/1.04)));if(G1>t)I=!1;F1(q,G1),Y1.set(q,G1);let[O1,M1]=h,C1=O1.geometry.attributes.treeInfo;C1.setZ(M1,x.detail+2+G1),C1.needsUpdate=!0}if(X(),!I){x1=setTimeout(v1,f);return}if(X1.clear(),J1++,b)b1(...b)}let Y=new Set,F=new Map,f=60,V=0;function T(){V=0;let W=b?.[1];for(let I of Y){let q=F.get(I);if(!C.has(I)||!q||!W){Y.delete(I);continue}let h=o1(I),l=Y1.get(I)??h,t=l>=W?h:Math.min(h,Math.max(l+1,Math.round(l*1.04)));if(t>=h)t=h,Y.delete(I);F1(I,t),Y1.set(I,t);let[G1,O1]=q,M1=G1.geometry.attributes.treeInfo;M1.setZ(O1,x.detail+2+t),M1.needsUpdate=!0}if(Y.size)V=setTimeout(T,f);else J1++;X()}if(Y8((W,I)=>{x=L3[I.treeDetail]||L3[2],$1=0,C8.treeClumps.value=I.treeDetail>0?1:0;let q=!I.treeDetail;if(y){if(q===u)r++,s=null;else if(q!==s)y(q,!0)}if(b)b1(...b)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:C8,stats:()=>({kept:Q.length,shown:C.size,wanted:Q1,hullIn:N1,rising:Y.size,fading:Y1.size,shadowSpan:C8.treeShadowSpan.value,c:[...Y1.values()].sort((W,I)=>W-I)})};return{group:D,update:b1,motion(W){g1=W},get version(){return J1},loaded:D1.then(()=>{},()=>{}),coarse(W){if(W===d)return;d=W;for(let I of i)I.geometry.setIndex(W?I.userData.coarse:I.userData.full)},cut(W){if(W!==e&&(W||e))h1(W)},season(W,I){if(I!==void 0)C8.treeDay.value=I},renderShadow(W,I,q){if(!w)return;let h=q.layers.mask,l=I.background,t=W.autoClear;C8.treeDepth.value=1,q.layers.set(3),I.background=null,W.autoClear=!1,W.render(I,q),C8.treeDepth.value=0,q.layers.mask=h,I.background=l,W.autoClear=t}}}var n5=()=>r2.tier!=="low",W7="2",h3=new Map;function V7($,J){if(!h3.has($))h3.set($,h2($+"facade-layout.json"+s5(J),{tries:3}).catch((X)=>{throw h3.delete($),X}));return h3.get($)}var s5=($)=>($?$+"&":"?")+"atlas="+W7;async function P0($,J,X,G){let A=["colour"+X,"mask"+X,...$.includes("tsinghua")?[]:["sky"]],[K,...H]=await Promise.all([V7($,J),...A.map((B)=>j8(()=>K8($+"facade-"+B+".webp"+s5(J),{priority:G}),{tries:3}))]);for(let B of H)B.anisotropy=4;return{textures:H,layout:K}}var i5="orbit-worker.js?v=overview11";async function _0($,J){let X=globalThis.campusWorkers?.pop()||null;if(!X&&typeof Worker==="function")X=new Worker(i5),X.onerror=(Q)=>{Q.preventDefault?.(),X.failed=!0};let G=await J,A=G.geometryRevision?"?v="+encodeURIComponent(G.geometryRevision):"",K=$+"campus.bin.gz"+A,H=()=>h2(K,{read:"blob",options:{cache:"reload"},tries:3}),B=W3($+"campus-first.bin.gz"),D=h2(B||K,{read:"blob",fetcher:W8}).then((Q)=>({blob:Q}),(Q)=>({error:Q}));return{catalog:G,geometry:D,appearance:()=>P0($,A,"-preview").then((Q)=>({atlas:Q,full:!1}),()=>P0($,A,"").then((Q)=>({atlas:Q,full:!0}))).catch((Q)=>{return console.warn("Building appearance",$,Q),null}),revision:A,reload:H,full:B?()=>h2(K,{read:"blob",tries:3}):null,worker:X}}function M7($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function O0($,J,X,G,A,K,H,B,D=()=>""){let{catalog:U,revision:L}=J,Q=U.models,N=R5($,U,H,K,X),M=new Uint8Array(Q.length),_=new H1.DataTexture(M,Q.length,1,H1.RedFormat,H1.UnsignedByteType);_.needsUpdate=!0;let R=new H1.TextureLoader,j=()=>r2.tier==="low"?1:4,z=R.load("art/3d/materials-preview.webp",X);z.anisotropy=j();let P=new H1.DataTexture(Uint8Array.from(Q.flatMap((E)=>[J0[E.id]||0,Math.round(255*M7(D(E.id)))])),Q.length,1,H1.RGFormat);P.needsUpdate=!0;let O=(E)=>Q.flatMap((v)=>v[E]?[...v[E].map((c)=>Math.min(255,Math.round(c*128))),255]:[0,0,0,0]),k=Q.flatMap((E)=>E.roofSw!==void 0?[E.roofSw,0,0,255]:[0,0,0,0]),w=new H1.DataTexture(Uint8Array.from([...O("tone"),...O("roofTone"),...k]),Q.length,3,H1.RGBAFormat);w.needsUpdate=!0;let b=!1,x=!1,i=Q.some((E)=>J0[E.id]),u={...K,...M5,...z5(Q,H),finishes:{value:P},tones:{value:w},masonry:{value:z},masonryReady:{value:0},palette:{value:z},paletteNormal:{value:z},paletteDetail:{value:0},visibility:{value:_},count:{value:Q.length},clipLo:{value:Array.from({length:8},()=>new H1.Vector3)},clipHi:{value:Array.from({length:8},()=>new H1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},s=new Float32Array(Q.length*8),r=new Set(r8.flatMap((E)=>E.replaces||[]));for(let[E,v]of Q.entries())s.set(v.bounds.slice(0,3),E*8),s[E*8+3]=r.has(v.id)?1:0,s.set(v.bounds.slice(3).map((c,n)=>Math.max(0.01,c-v.bounds[n])),E*8+4);let y=new H1.DataTexture(s,2,Q.length,H1.RGBAFormat,H1.FloatType);y.needsUpdate=!0,Object.assign(u,{boxTexture:{value:y},facadeCrisp:{value:n5()},faceColour:{value:z},faceMask:{value:z},faceSky:{value:z},faceColourPrev:{value:z},faceMaskPrev:{value:z},faceSwap:{value:1},faceSkyWeight:{value:new H1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:z},faceGutter:{value:2},faceAtlas:{value:new H1.Vector2(1,1)}});let d=new Map;Y8(()=>{u.facadeCrisp.value=n5(),d.clear(),z.anisotropy=j(),z.needsUpdate=!0,X()});function m(E,v,c){if(Date.now()<(d.get(E)||0))return;d.set(E,1/0),K8(v,{priority:"low",flipY:!0}).then((n)=>{if(j1){n.dispose();return}n.anisotropy=j(),c(n),X()},()=>d.set(E,Date.now()+30000))}let C=!1,$1=0;function J1(E){if(E.value>0)return;let v=performance.now();E.value=0.001;let c=(n)=>{if(j1)return;let q1=Math.min(1,Math.max(0,(n-v)/450));if(E.value=Math.max(0.001,1-(1-q1)*(1-q1)*(1-q1)),X(),q1<1)requestAnimationFrame(c)};requestAnimationFrame(c)}function Q1({textures:[E,v,c],layout:n}){if(u.faceReady.value){if(u.faceColourPrev.value!==z)u.faceColourPrev.value.dispose(),u.faceMaskPrev.value.dispose();if(u.faceColourPrev.value=u.faceColour.value,u.faceMaskPrev.value=u.faceMask.value,u.faceSky.value!==z)u.faceSky.value.dispose();let q1=performance.now(),z1=[u.faceColour.value,u.faceMask.value];u.faceSwap.value=0;let _1=(e1)=>{if(j1)return;let y1=Math.min(1,Math.max(0,(e1-q1)/450));if(u.faceSwap.value=1-(1-y1)*(1-y1)*(1-y1),X(),y1<1)return requestAnimationFrame(_1);if(u.faceColourPrev.value===z1[0]){for(let l1 of z1)l1.dispose();u.faceColourPrev.value=u.faceMaskPrev.value=z}};requestAnimationFrame(_1)}if(u.faceRects.value===z){let q1=new Map(n.ids.map((e1,y1)=>[e1,y1])),z1=new Float32Array(Q.length*20);for(let[e1,y1]of Q.entries()){let l1=q1.get(y1.id);if(l1!==void 0)z1.set(n.rects.slice(l1*20,l1*20+20),e1*20)}let _1=new H1.DataTexture(z1,5,Q.length,H1.RGBAFormat,H1.FloatType);_1.needsUpdate=!0,u.faceRects.value=_1,u.faceAtlas.value.set(...n.size),u.faceGutter.value=n.gutter}u.faceColour.value=E,u.faceMask.value=v,u.faceSky.value=c||z,J1(u.faceReady)}function N1(E,v=!1){let c=E?H.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(v)c.SOLID=1;return new H1.ShaderMaterial({side:H1.DoubleSide,uniforms:u,defines:c,vertexShader:`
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
        ${Q8}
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
        }`})}let Y1=N1(!0),X1=N1(!1),x1=N1(!0,!0),g1=N1(!1,!0);N0(X1),N0(g1);let E1=!1,t1=!1,$2=null;function O2(){if(t1||j1)return;t1=!0;let E=new H1.BufferGeometry;E.setAttribute("position",new H1.Float32BufferAttribute(new Float32Array(9),3)),E.setAttribute("tint",new H1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),E.setAttribute("owner",new H1.Float32BufferAttribute(new Float32Array(3),1)),E.setAttribute("roofNormal",new H1.Int8BufferAttribute(new Int8Array(12),4,!0));let v=new H1.Group;v.add(new H1.Mesh(E,g1),new H1.Mesh(E,x1));for(let c of v.children)c.frustumCulled=!1;d8(v,()=>{if(E.dispose(),j1)return;E1=!0,D1(),X()})}let J2=()=>new Set(Y2.map((E)=>E.owner));function D1(){if(!E1)return;let E=J2(),v=new Set;for(let z1 of A2.keys())v.add(z1);let c=(z1,_1)=>{let e1=!v.has(z1)&&M[z1]===255,y1=e1&&!E.has(z1)?g1:e1?V1(z1,_1):X1;if(!Array.isArray(y1)&&_1.geometry.groups.length)_1.geometry.clearGroups(),_1.geometry.userData.splitKey=null;if(_1.material!==y1){_1.material=y1;let l1=Array.isArray(y1)?X1:y1;for(let _2 of _1.children)if(_2.material===X1||_2.material===g1)_2.material=l1}};for(let[z1,_1]of v1)c(z1,_1);let n=R2?.requested();if(n!=null&&R2.showing(n))for(let z1 of R2.meshes())c(n,z1);let q1=(z1)=>v.has(z1)||E.has(z1);if($2)for(let[z1,_1]of b1.entries())e(_1,$2[z1],q1);if(X2)e(X2,null,q1,v.size+E.size)}let g=[x1,Y1];function e(E,v,c,n){let q1=E.geometry,z1=x1,_1=null,e1=v?v.some(c):n>0;if(e1&&!I1.size)z1=Y1;else if(e1){z1=g,_1=[];let y1=(l1,_2)=>{let T2=I1.get(l1);if(!T2||!T2[1])return;let I2=_1.at(-1);if(I2&&I2[2]===_2&&I2[0]+I2[1]===T2[0])I2[1]+=T2[1];else _1.push([T2[0],T2[1],_2])};if(v)for(let l1 of v)y1(l1,c(l1)?1:0);else for(let l1 of I1.keys())y1(l1,c(l1)?1:0)}if(!_1&&!q1.groups.length){E.material=z1;return}if(q1.clearGroups(),_1)for(let[y1,l1,_2]of _1)q1.addGroup(y1,l1,_2);E.material=z1}function V1(E,v){let c=Y2.slice(0,8).filter((_1)=>_1.owner===E).map((_1)=>_1.box),n=c.map((_1)=>_1.join(",")).join(";"),q1=v.geometry,z1=v.userData.split;if(z1?.key!==n){let _1=q1.getAttribute("position").array,e1=q1.index?.array,y1=e1?e1.length:q1.getAttribute("position").count,_2=[],T2=-1,I2=0,P8=(w2)=>{if(T2>=0&&T2<2&&w2>I2)_2.push([I2,w2-I2,T2])};for(let w2=0;w2<y1/3;w2++){let q8=e1?e1[w2*3]*3:w2*9,R8=e1?e1[w2*3+1]*3:w2*9+3,A3=e1?e1[w2*3+2]*3:w2*9+6,Y3=!0,B3=!1;for(let W2 of c){let M2=!1,b8=!0;for(let s2=0;s2<3;s2++){let p8=_1[q8+s2],v8=_1[R8+s2],J3=_1[A3+s2];if(p8<W2[s2]-0.01&&v8<W2[s2]-0.01&&J3<W2[s2]-0.01||p8>W2[s2+3]+0.01&&v8>W2[s2+3]+0.01&&J3>W2[s2+3]+0.01)M2=!0;if(!(Math.min(p8,v8,J3)>W2[s2]+0.01&&Math.max(p8,v8,J3)<W2[s2+3]-0.01))b8=!1}if(b8){B3=!0;break}if(!M2)Y3=!1}let f1=B3?T2===1?1:2:Y3?0:1;if(f1!==T2)P8(w2*3),T2=f1,I2=w2*3}P8(y1);let n2=[];for(let w2 of _2){let q8=w2[2]===0&&w2[1]<3000?[w2[0],w2[1],1]:w2,R8=n2.at(-1);if(R8&&R8[2]===q8[2]&&q8[0]-R8[0]-R8[1]<=(q8[2]===1?3000:0))R8[1]=q8[0]+q8[1]-R8[0];else n2.push([...q8])}z1=v.userData.split={key:n,groups:n2,materials:z1?.materials||[g1,X1]}}if(q1.userData.splitKey!==n||!q1.groups.length){q1.clearGroups();for(let[_1,e1,y1]of z1.groups)q1.addGroup(_1,e1,y1);q1.userData.splitKey=n}return z1.materials}let T1=new H1.BufferGeometry;T1.setAttribute("position",new H1.Float32BufferAttribute(new Float32Array(9),3)),T1.setAttribute("tint",new H1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),T1.setAttribute("owner",new H1.Float32BufferAttribute(new Float32Array(3),1));let h1=new H1.Mesh(T1,Y1);h1.frustumCulled=!1,$.add(h1);let o1,Z1=null,F1=0,b1=[],v1=new Map,Y=new Map,F=new H1.Vector3,f=new H1.Matrix4,V=new H1.Frustum,T=new H1.Frustum,W=new H1.Frustum,I=new H1.Matrix4,q=new H1.Vector3,h=new H1.Vector2,l=Q.map((E)=>new H1.Box3(new H1.Vector3(...E.bounds.slice(0,3)),new H1.Vector3(...E.bounds.slice(3)))),t=l.map((E)=>E.getSize(new H1.Vector3).length()),G1=new Map,O1=3,M1=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),C1=new Set,R1=[],p1=[],W1=new Set,j1=!1,A1=!1,c1=!1,Z2=1200,s1=new Float64Array(Q.length),B2=new Set,Y2=[],f2=new Set;for(let E=0;E<Q.length;E++){let v=Q[E],c=Math.floor(v.origin[0]/180)+","+Math.floor(v.origin[2]/180);if(!Y.has(c))Y.set(c,[]);Y.get(c).push({index:E,origin:v.origin,count:v.count,offset:v.offset,retint:v.retint,bounds:v.bounds})}function a2(E,v){let c=new H1.BufferGeometry;if(c.setAttribute("position",new H1.BufferAttribute(E.position,3)),c.setAttribute("tint",new H1.BufferAttribute(E.tint,4,!0)),c.setAttribute("owner",new H1.BufferAttribute(E.owner,1)),E.roof)c.setAttribute("roofNormal",new H1.BufferAttribute(E.roof,4,!0));if(E.index)c.setIndex(new H1.BufferAttribute(E.index,1));if(E.box&&E.box[0]<=E.box[3]){let q1=E.box;c.boundingBox=new H1.Box3(new H1.Vector3(q1[0],q1[1],q1[2]),new H1.Vector3(q1[3],q1[4],q1[5])),c.boundingSphere=c.boundingBox.getBoundingSphere(new H1.Sphere)}else x5(c,E.position);let n=new H1.Mesh(c,v);if(n.renderOrder=l8,v===Y1)n.layers.enable(2),$.add(n);else d8(n,()=>{if(!n.userData.gone)$.add(n),X()});return n}let X2=null,B8=!1;function t2(E,v,c){let n=new H1.BufferGeometry;n.setAttribute("position",new H1.BufferAttribute(E.position,3)),n.setAttribute("tint",new H1.BufferAttribute(E.tint,4,!0)),n.setAttribute("owner",new H1.BufferAttribute(E.owner,1));let q1=E.position;for(let[_1,[e1,y1]]of v.entries()){let l1=new H1.BufferGeometry;for(let I2 of["position","tint","owner"])l1.setAttribute(I2,n.getAttribute(I2));l1.setDrawRange(e1,y1);let _2=l1.boundingBox=new H1.Box3;if(c&&y1)_2.min.fromArray(c,_1*6),_2.max.fromArray(c,_1*6+3);else for(let I2=e1;I2<e1+y1;I2++)_2.expandByPoint(F.set(q1[I2*3],q1[I2*3+1],q1[I2*3+2]));l1.boundingSphere=_2.getBoundingSphere(new H1.Sphere);let T2=new H1.Mesh(l1,Y1);T2.renderOrder=l8,T2.layers.enable(2),$.add(T2),b1.push(T2)}let z1=[...Y.values()];if(z1.length===v.length)$2=z1.map((_1)=>_1.map((e1)=>e1.index));if(c){n.boundingBox=new H1.Box3;for(let _1 of b1)n.boundingBox.union(_1.geometry.boundingBox);n.boundingSphere=n.boundingBox.getBoundingSphere(new H1.Sphere)}else n.computeBoundingBox(),n.computeBoundingSphere();X2=new H1.Mesh(n,Y1),X2.renderOrder=l8,X2.visible=!1,$.add(X2);for(let _1 of B2)p2(_1,!0);for(let _1 of new Set(Y2.map((e1)=>e1.owner)))N2(_1)}let L1=new Map,I1=new Map;function L2(E=(v)=>Q[v].count){I1.clear();let v=0;for(let c of Y.values())for(let n of c){let q1=E(n.index);I1.set(n.index,[v,q1*3]),v+=q1*3}}L2();function H2(E,v){let[c,n]=I1.get(v);E.addUpdateRange(c*3,n*3),E.needsUpdate=!0}function p2(E,v){if(!X2)return;let c=X2.geometry.getAttribute("position"),n=c.array,[q1,z1]=I1.get(E);if(v&&!L1.has(E)){if(!z1)return;L1.set(E,n.slice(q1*3,(q1+z1)*3));for(let _1=q1+1;_1<q1+z1;_1++)n.copyWithin(_1*3,q1*3,q1*3+3);H2(c,E)}else if(!v&&L1.has(E))n.set(L1.get(E),q1*3),L1.delete(E),H2(c,E)}let Z8=new Map;function N2(E){if(!X2)return;let v=X2.geometry.getAttribute("position"),c=v.array,n=Z8.get(E);if(n)n.idx.forEach((y1,l1)=>c.set(n.keep.subarray(l1*3,l1*3+3),y1*3)),Z8.delete(E);let q1=Y2.filter((y1)=>y1.owner===E).map((y1)=>y1.box),z1=[],[_1,e1]=I1.get(E);if(q1.length)for(let y1=_1;y1<_1+e1;y1+=3){let l1=(c[y1*3]+c[y1*3+3]+c[y1*3+6])/3,_2=(c[y1*3+1]+c[y1*3+4]+c[y1*3+7])/3,T2=(c[y1*3+2]+c[y1*3+5]+c[y1*3+8])/3;if(q1.some((I2)=>l1>I2[0]&&l1<I2[3]&&_2>I2[1]&&_2<I2[4]&&T2>I2[2]&&T2<I2[5]))z1.push(y1,y1+1,y1+2)}if(z1.length){let y1=new Float32Array(z1.length*3);z1.forEach((l1,_2)=>y1.set(c.subarray(l1*3,l1*3+3),_2*3));for(let l1=0;l1<z1.length;l1+=3){let _2=z1[l1]*3;for(let T2 of[z1[l1+1],z1[l1+2]])c.set(c.subarray(_2,_2+3),T2*3)}Z8.set(E,{idx:z1,keep:y1})}H2(v,E)}let m2=new Set,b2=0,D2=null,A2=new Map,D8=[];function P2(E,v){return E.elapsed=(E.elapsed||0)+(E.last===void 0?0:Math.min(50,Math.max(0,v-E.last))),E.last=v,E.elapsed}function I8(E){b2=0,D8.length=0,$.updateMatrixWorld();for(let[v,c]of A2){D8.push(l[v].clone().applyMatrix4($.matrixWorld));let n=Math.min(1,P2(c,E)/(c.duration||200));if(M[v]=Math.round(c.from+(c.to-c.from)*n),n===1){if(A2.delete(v),!c.to&&v1.has(v))v1.get(v).visible=!1;c.done?.()}}if(_.needsUpdate=!0,D1(),X.damage)X.damage(D8);else X();if(A2.size)b2=requestAnimationFrame(I8)}function k2(E,v,c=0){let n=v?255:0;if(A2.get(E)?.to===n||!A2.has(E)&&M[E]===n)return;if(c&&!n){if(A2.delete(E),M[E]=0,_.needsUpdate=!0,D1(),c>1)X();return}if(A2.set(E,{from:M[E],to:n,start:performance.now(),duration:c1?200:Z2}),D1(),!b2)b2=requestAnimationFrame(I8)}function k8(){D1();for(let E of m2){let v=v1.get(E);if(v)v.visible=!R2.showing(E);let c=v||R2.showing(E)?255:0;k2(E,c!==0)}X()}let R2=T5(Q,L,(E)=>a2(E,X1),(E)=>{E.userData.gone=!0,$.remove(E),E.geometry.dispose()},k8);function y2(E){let v=v1.get(E);if(!v)return;v.userData.gone=!0,$.remove(v),v.geometry.dispose();for(let c of v.children)c.geometry.dispose();v1.delete(E),M[E]=0,_.needsUpdate=!0}function d2(){if(!B()||!A1||j1)return;while(C1.size<O1){let E=(n)=>!v1.has(n)&&!W1.has(n)&&!C1.has(n),v=R1.find(E)??p1.find(E);if(v===void 0)return;C1.add(v);let c=Q[v];o1.postMessage({key:v,url:H+"models/"+c.file+".bin.gz"+L,roofs:!0,glazing:!0,groups:[[{index:v,origin:c.origin,offset:0,count:c.detail,retint:c.retint}]]})}}function a(E){if(j1||A1)return;if(++F1>=3){console.error(H+"campus.bin.gz",E),A();return}J.full=null,console.warn("Retrying overview",H,E),setTimeout(()=>{if(j1)return;J.reload().then((v)=>{Z1={...Z1,compressed:v},o1.postMessage(Z1)},(v)=>{console.error(H+"campus.bin.gz",v),A()})},p3(F1))}function K1(){if(J.worker?.failed)J.worker.terminate();o1=J.worker&&!J.worker.failed?J.worker:new Worker(i5),J.worker=null,o1.onmessage=a1,o1.onerror=(E)=>{if(E.preventDefault?.(),o1.terminate(),j1)return;if(++i1>=3){console.error("Geometry worker",H,E.message),A();return}setTimeout(()=>{if(j1)return;if(K1(),C1.clear(),!A1&&Z1)o1.postMessage(Z1);else d2();if(r1&&!Q2)Z3.then(E2)},p3(i1))}}let i1=0;function a1({data:E}){if(j1)return;if(E.error){if(E.key==="base"){a(E.error);return}if(E.key==="full"){C2(E.error);return}let v=E.key,c=(G1.get(v)||0)+1;if(G1.set(v,c),W1.add(v),C1.delete(v),c<3)setTimeout(()=>{W1.delete(v),d2()},c*1200);d2();return}if(E.batch){if(E.key==="base")$.remove(h1),T1.dispose();if(E.key==="full"){V8(E);return}if(E.key==="base"&&E.counts)L2((v)=>E.counts[v]);if(E.key==="base"&&E.ranges)t2(E.batch,E.ranges,E.boxes);else if(E.key==="base"){let v=a2(E.batch,Y1);b1.push(v)}else if(R1.includes(E.key)||p1.includes(E.key)){let v=R1.includes(E.key),c=a2(E.batch,X1);if(v1.set(E.key,c),c.visible=v&&!R2.showing(E.key),v)k2(E.key,!0);let n=g5(Q[E.key],E.key,H);if(n){let q1=new H1.Mesh(n,X1);q1.renderOrder=l8,c.add(q1)}D1()}X()}if(E.done){if(E.key==="full")return;if(E.key==="base"){if(!A1)A1=!0,G(),O2();if(J.full&&!r1)r1=!0,Z3.then(E2)}else C1.delete(E.key);d2()}}let r1=!1,Q2=!1,V2=0;function E2(){if(j1)return;J.full().then((E)=>{if(!j1)o1.postMessage({key:"full",compressed:E,groups:[...Y.values()],merged:!0})},C2)}function C2(E){if(j1)return;if(++V2<3)setTimeout(E2,p3(V2));else console.warn("Full overview",H,E?.message||E)}function V8({batch:E,ranges:v,boxes:c}){if(j1||!E||Q2)return;Q2=!0;for(let n of b1)$.remove(n),n.geometry.dispose();if(b1.length=0,X2)$.remove(X2),X2.geometry.dispose(),X2=null;L1.clear(),Z8.clear(),L2(),t2(E,v,c),X2.visible=B8;for(let n of b1)n.visible=!B8;D1(),X()}K1(),J.geometry.then(({blob:E,error:v})=>{if(v){console.error("Overview geometry",H,v),A();return}Z1={key:"base",compressed:E,groups:[...Y.values()],merged:!0},o1.postMessage(Z1)});let e2=l.reduce((E,v)=>E.union(v),new H1.Box3),H8=null;function A8(){return H8??=J.appearance().then((E)=>{if(!E||j1)return;if(C){for(let v of E.atlas.textures)v.dispose();return}Q1(E.atlas),C=E.full,X()}),H8}J.geometry=null;let l2=!1;function L8(){if(l2||!D2||j1)return;l2=!0,queueMicrotask(()=>{if(l2=!1,!j1)o2.update(...D2)})}let o2={inView(E){return E.updateMatrixWorld(),V.setFromProjectionMatrix(f.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse)),V.intersectsBox(e2)},requestAppearance:A8,surfaces(){return X2?{position:X2.geometry.getAttribute("position").array,owner:X2.geometry.getAttribute("owner").array,models:Q}:null},setWide(E){if(B8=E,!X2||X2.visible===E)return;X2.visible=E;for(let v of b1)v.visible=!E},shadowPass(E){if(!X2)return;if(B8){if(E)X2.layers.enable(2);else X2.layers.disable(2);return}X2.visible=E;for(let v of b1)v.visible=!E;if(E)X2.layers.enable(2);else X2.layers.disable(2)},update(E,v,c,n){if(D2=[E,v,c,n],f.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),V.setFromProjectionMatrix(f),!H8&&V.intersectsBox(e2))S3.then(A8);let q1=c/Math.max(1,v.clientHeight);if(A1&&q1<1.5)N(V);if(F.copy(q).project(E),q.copy(E.position),Math.hypot(F.x,F.y)<2)h.set(-F.x,-F.y);else h.set(0,0);if(h.lengthSq()>0.000001)h.normalize();I.makeScale(0.5555555555555556,0.5555555555555556,1),I.elements[12]=-h.x*0.35,I.elements[13]=-h.y*0.35,T.setFromProjectionMatrix(I.multiply(f));let z1=[],_1=[];for(let f1=0;f1<Q.length;f1++){let W2=Q[f1];if(B2.has(f1)||f2.has(f1)||!T.intersectsBox(l[f1]))continue;let M2=t[f1]*v.clientHeight/c,b8=c1&&m2.has(f1),s2=W2.id===n;if(M2<(b8?41:62)&&!s2)continue;F.fromArray(W2.origin).project(E);let p8=Math.hypot(F.x,F.y);if(!V.intersectsBox(l[f1])){_1.push([M2/(1+0.8*p8)*(1+0.6*Math.max(0,(F.x*h.x+F.y*h.y)/Math.max(p8,0.001))),f1]);continue}z1.push([s2?1/0:M2,f1,b8])}z1.sort((f1,W2)=>W2[0]-f1[0]),_1.sort((f1,W2)=>W2[0]-f1[0]);let{triangleBudget:e1,nearModels:y1,textureSize:l1}=j2(),_2=l1>=1024;R1=[];let T2=0;if(M1)z1.length=_1.length=0;for(let f1 of[!0,!1])for(let[W2,M2,b8]of z1){if(b8!==f1&&W2!==1/0||R1.includes(M2))continue;if(R1.length&&(T2+Q[M2].detail>e1||R1.length>=y1))continue;R1.push(M2),T2+=Q[M2].detail}p1=[];let I2=0;for(let[,f1]of _1){if(p1.length>=y1/2||I2+Q[f1].detail>e1*0.5)break;p1.push(f1),I2+=Q[f1].detail}let P8=new Set(R1);if(m2=P8,_2&&A1&&!C&&Date.now()>=$1)$1=1/0,V3.then(()=>P0(H,L,"","low")).then((f1)=>{if(j1)return;Q1(f1),C=!0,X()}).catch(()=>{$1=Date.now()+30000});if(A1&&!x)x=!0,V3.then(()=>{if(j1)return;let f1=V5();if(f1.albedo!=="materials-preview")m(f1.albedo,"art/3d/"+f1.albedo+".webp",(W2)=>{u.palette.value=W2});if(f1.normal)m(f1.normal,"art/3d/"+f1.normal+".webp",(W2)=>{u.paletteNormal.value=W2,J1(u.paletteDetail)})});if(A1&&i&&!u.masonryReady.value&&!b)b=!0,V3.then(()=>g3("campus-masonry")).then((f1)=>{if(j1)return;u.masonry.value=f1,J1(u.masonryReady),X()}).catch(()=>{}).finally(()=>{b=!1});let n2=null,w2=1/0;if(q1<0.125)for(let f1 of R1){if(!Q[f1].parts)continue;F.fromArray(Q[f1].origin).project(E);let W2=Q[f1].id===n?0:Math.hypot(F.x,F.y)*(c1&&R2.showing(f1)?0.8:1);if(W2<0.9&&W2<w2)w2=W2,n2=f1}R2.update(n2);let q8=performance.now(),R8=new Set(p1);for(let f1 of R1)s1[f1]=q8;let A3=[...v1.keys()].filter((f1)=>!P8.has(f1)&&!A2.has(f1)).sort((f1,W2)=>R8.has(W2)-R8.has(f1)||s1[W2]-s1[f1]),Y3=0,B3=e1*(r2.tier==="low"?0.6:1);for(let f1 of A3)if((Y3+=Q[f1].detail)>B3)y2(f1);I.makeScale(0.7407407407407407,0.7407407407407407,1),W.setFromProjectionMatrix(I.multiply(f));for(let[f1,W2]of v1){let M2=P8.has(f1)||V.intersectsBox(l[f1])?0:W.intersectsBox(l[f1])?2:1;k2(f1,P8.has(f1),M2),W2.visible=(P8.has(f1)||M[f1]>0)&&!R2.showing(f1)}d2()},motion(E){c1=E},inspect(E){let v=Q.findIndex((c)=>c.id===E);return{index:v,replaced:B2.has(v),mask:M[v],near:v1.has(v),nearVisible:v1.get(v)?.visible,parts:R2.showing(v),partMeshes:R2.meshes().length,desired:R1.includes(v),ahead:p1.includes(v),pending:[...C1]}},debugLevel(E){for(let[v,c]of v1)M[v]=E===null?m2.has(v)?255:0:E,c.visible=M[v]>0&&!R2.showing(v);A2.clear(),_.needsUpdate=!0,D1(),X()},streaming(){let E=(v)=>[...v].map((c)=>Q[c].id);return{atlas:C?"full":u.faceReady.value>0?"preview":"none",desired:E(R1),ahead:E(p1),near:E(v1.keys()),pending:E(C1),failed:E(W1),triangles:R1.reduce((v,c)=>v+Q[c].detail,0),inView:Q.map((v,c)=>[v.id,T.intersectsBox(l[c]),V.intersectsBox(l[c]),Math.round(t[c]*D2[1].clientHeight/D2[2]),v.detail,M[c],B2.has(c),v.file,v.bounds.map((n)=>Math.round(n))]).filter((v)=>v[2]).map((v)=>v.join("|"))}},level(E){let v=Q.findIndex((c)=>c.id===E);if(v<0||B2.has(v)||A2.has(v)||R2.showing(v)||R2.requested()===v)return null;return M[v]===255&&v1.get(v)?.visible?"near":M[v]===0?"far":null},yieldTo(E){let v=Q.findIndex((c)=>c.id===E);if(v<0||f2.has(v))return;f2.add(v),L8()},replace(E,v,c=0){let n=Q.findIndex((z1)=>z1.id===E);if(n<0)return!1;f2.delete(n);let q1=v&&c?o2.level(E):null;if(q1){if(B2.add(n),R1=R1.filter((z1)=>z1!==n),m2.delete(n),q1==="near")p2(n,!0),A2.set(n,{from:255,to:0,start:performance.now(),duration:c,done:()=>{if(B2.has(n))y2(n),M[n]=255,_.needsUpdate=!0,D1()}});else A2.set(n,{from:0,to:255,start:performance.now(),duration:c,done:()=>{if(B2.has(n))p2(n,!0),D1()}});if(D1(),!b2)b2=requestAnimationFrame(I8);return X(),L8(),!0}if(v){if(B2.add(n),A2.delete(n),R1=R1.filter((z1)=>z1!==n),m2.delete(n),y2(n),M[n]=255,R2.showing(n)||R2.requested()===n)R2.update(null);p2(n,!0)}else B2.delete(n),A2.delete(n),M[n]=0,p2(n,!1);return _.needsUpdate=!0,D1(),X(),L8(),!0},clip(E,v,c){let n=Q.findIndex((q1)=>q1.id===E);if(n<0)return!1;if(Y2=Y2.filter((q1)=>q1.owner!==n||!v.includes(q1.box)),c)for(let q1 of v)Y2.push({owner:n,box:q1});if(Y2.length>8)console.warn("Too many clip boxes",Y2.length);return Y2.slice(0,8).forEach((q1,z1)=>{u.clipLo.value[z1].fromArray(q1.box,0),u.clipHi.value[z1].fromArray(q1.box,3),u.clipOwner.value[z1]=q1.owner}),u.clipCount.value=Math.min(8,Y2.length),N2(n),D1(),X(),!0},pick(E){let v=E.intersectObjects([...v1.values()].filter((c)=>c.visible).concat(R2.meshes(),b1),!1);for(let c of v){let n=c.object.geometry.getAttribute("owner").getX(c.face.a);if((c.object===X2||b1.includes(c.object))&&M[n])continue;return{id:Q[n].id,distance:c.distance}}}};return o2}function r5($,J,X,G,A){let K=Math.ceil(2*G/1.5),H=J-G,B=X-G,D=new Float32Array(K*K).fill(-1e4),U=new Float32Array(K*K).fill(-1e4),L=new Float32Array(K*K).fill(1e4),Q=(M,_)=>[Math.floor((M-H)/1.5),Math.floor((_-B)/1.5)],N=(M,_,R,j,z,P)=>{let[O,k]=Q(M,_),[w,b]=Q(R,j);for(let x=Math.max(0,k);x<=Math.min(K-1,b);x++)for(let i=Math.max(0,O);i<=Math.min(K-1,w);i++){if(P&&!P(H+(i+0.5)*1.5,B+(x+0.5)*1.5))continue;let u=x*K+i;if(z>D[u])D[u]=z}};for(let{position:M,owner:_,models:R}of $.meshes){let j=new Uint8Array(R.length);R.forEach((z,P)=>{if(A.has(z.id))j[P]=1});for(let z=0;z+8<M.length;z+=9){let P=M[z],O=M[z+2],k=M[z+3],w=M[z+5],b=M[z+6],x=M[z+8],i=Math.min(P,k,b),u=Math.max(P,k,b),s=Math.min(O,w,x),r=Math.max(O,w,x);if(u<H||i>H+K*1.5||r<B||s>B+K*1.5)continue;if(j[_[z/3]])continue;let y=(k-P)*(x-O)-(b-P)*(w-O);if(Math.abs(y)<0.0001)continue;let d=Math.max(M[z+1],M[z+4],M[z+7]);if(u-i<1.5&&r-s<1.5){N(i,s,u,r,d);continue}let m=Math.sign(y);N(i,s,u,r,d,(C,$1)=>m*((k-P)*($1-O)-(C-P)*(w-O))>=-0.6&&m*((b-k)*($1-w)-(C-k)*(x-w))>=-0.6&&m*((P-b)*($1-x)-(C-b)*(O-x))>=-0.6)}}for(let{id:M,bounds:_}of $.boxes||[]){if(A.has(M))continue;let R=(_[3]-_[0])*0.08,j=(_[5]-_[2])*0.08;N(_[0]+R,_[2]+j,_[3]-R,_[5]-j,_[4])}for(let[M,_,R,j,z]of $.trees||[]){if(Math.abs(M-J)>G+z||Math.abs(_-X)>G+z)continue;let[P,O]=Q(M-z,_-z),[k,w]=Q(M+z,_+z);for(let b=Math.max(0,O);b<=Math.min(K-1,w);b++)for(let x=Math.max(0,P);x<=Math.min(K-1,k);x++){let i=H+(x+0.5)*1.5-M,u=B+(b+0.5)*1.5-_;if(i*i+u*u>z*z)continue;let s=b*K+x;U[s]=Math.max(U[s],R),L[s]=Math.min(L[s],j)}}return{n:K,x0:H,z0:B,solid:D,crown:U,crownLow:L}}function _3($,J,X,G,A=!0,K=null){let H=Math.PI/180,B=Math.cos(G*H),D=[Math.sin(X*H)*B,Math.sin(G*H),Math.cos(X*H)*B],[U,L,Q,N,M,_]=J,R=Math.max(1,M-L),j=[],z=(y,d,m,C,$1,J1)=>{let Q1=y*D[0]+d*D[2];if(Q1<0.12)return;for(let N1=0;N1<5;N1++)for(let[Y1,X1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let x1=(N1+0.5)/5,g1=Math.min(1.5,R*0.3);j.push([m+($1-m)*x1+y*0.6,L+g1+(R-g1)*Y1*0.9,C+(J1-C)*x1+d*0.6,Q1*X1])}};z(0,1,U,_,N,_),z(0,-1,U,Q,N,Q),z(1,0,N,Q,N,_),z(-1,0,U,Q,U,_);for(let y=0;y<3;y++)for(let d=0;d<3;d++)j.push([U+(N-U)*(y+0.5)/3,M+0.3,Q+(_-Q)*(d+0.5)/3,0.35]);if(K)for(let y of[-3,0,3])for(let d of[1.2,3.5,Math.min(R,8)]){let m=K[0]+D[2]*y+D[0]*0.8,C=K[1]-D[0]*y+D[2]*0.8;j.push([m,L+d,C,3])}let{n:P,x0:O,z0:k,solid:w,crown:b,crownLow:x}=$,i=-1e4;for(let y=0;y<w.length;y++){if(w[y]>i)i=w[y];if(b[y]>i)i=b[y]}let u=1.0499999999999998/Math.max(0.2,Math.hypot(D[0],D[2])),s=0,r=0;for(let[y,d,m,C]of j){let $1=0;for(let J1=u;;J1+=u){let Q1=y+D[0]*J1,N1=d+D[1]*J1,Y1=m+D[2]*J1;if(N1>i)break;let X1=Math.floor((Q1-O)/1.5),x1=Math.floor((Y1-k)/1.5);if(X1<0||x1<0||X1>=P||x1>=P)break;let g1=x1*P+X1;if(N1<w[g1]+2){$1=1;break}if(A&&N1<b[g1]&&N1>x[g1]){if($1+=0.3,$1>=1){$1=1;break}}}s+=$1*C,r+=C}return r?s/r:0}var m3=35,c3=20,A0=14,E0=24;function a5($,J,X,G,{turn:A=!0,maxPitch:K=m3,turnLimit:H=45,trees:B=!0,entrance:D=null}={}){let U=A?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((N)=>Math.abs(N)<=H):[0],L=[G];for(let N=Math.ceil((G+1)/5)*5;N<=K;N+=5)L.push(N);let Q={azimuth:X,pitch:G,hidden:_3($,J,X,G,B,D),cost:0};if(Q.cost=Q.hidden,Q.hidden<0.08)return Q;for(let N of U)for(let M of L){if(!N&&M===G)continue;let _=_3($,J,X+N,M,B,D),R=_+0.0045*Math.abs(N)+0.006*(M-G);if(R<Q.cost)Q={azimuth:X+N,pitch:M,hidden:_,cost:R}}return Q}function t5($,J,X,{entrance:G=null,aspect:A=1,free:K=1,shift:H=0,low:B=0.22,extent:D=0,least:U=22,wall:L=0,roof:Q=1,over:N=Q}={}){let M=J*Math.PI/180,_=X*Math.PI/180,R=Math.sin(M),j=Math.cos(M),z=Math.cos(M),P=-Math.sin(M),O=($[0]+$[3])/2,k=($[2]+$[5])/2,w=($[3]-$[0])/2,b=($[5]-$[2])/2,x=O,i=k;if(G)[x,i]=G;else if(Math.max(w,b)>10.5){let t1=0.92*Math.min(Math.abs(R)>0.001?w/Math.abs(R):1e9,Math.abs(j)>0.001?b/Math.abs(j):1e9);x=O+R*t1,i=k+j*t1}let u=0,s=0,r=0;for(let t1 of[$[0],$[3]])for(let $2 of[$[2],$[5]])for(let O2 of[$[1],$[4]]){let J2=t1-x,D1=$2-i,g=J2*z+D1*P;u=Math.min(u,g),s=Math.max(s,g),r=Math.max(r,-(J2*R+D1*j)*Math.sin(_)+(O2-$[1])*Math.cos(_))}let d=1.08*Math.min(s-u,G?90:1e9)/Math.max(A,0.8),m=r/((0.47+B)*K),C=D||Math.max(U,d,Math.min(m,1.5*Math.max(d,40)*Math.max(1,0.75/K))),$1=(L||$[4]-$[1])*Math.cos(_),J1=Math.max(0,r-$1),Q1=H-B*K,N1=(t1)=>Math.max(0,(0.5-Q1)*t1-$1)/t1,X1=[((t1)=>Math.min(J1/t1,N1(t1)))(C),N1(C)];if(X1[0]>N){if(C=Math.max(U,Math.min(C,$1/Math.max(0.05,0.5-Q1-Q))),N1(C)>Q)Q1=Math.min(H+0.08,0.5-Q-$1/C)}let x1=C*A,g1=Math.max(-x1/6,Math.min(x1/6,(u+s)/2)),E1=-Q1*C/Math.max(0.2,Math.sin(_));return{target:[x-R*E1+z*g1,$[1],i-j*E1+P*g1],extent:C,entrance:[x,i],width:s-u,roof:[...X1,N1(C)]}}import*as z2 from"three";var e5={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},O3=48,$3=0.9,d3=1.12,G7=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],$6=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],U7=[0.25,0.2,0.06,0.24,0.28,0.1],F0={...P1,bikeExtras:{value:1},bikeScale:{value:0.05}},D7=`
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
${Q8}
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
}`;function L7(){let $=[],J=[],X=[],G=[];function A(M,_,R,j,z,P,O){let k=[M,_,R,j];for(let w of[0,1,2,0,2,3])$.push(...k[w]),J.push(...z),G.push(P),X.push(...O?O[w]:[0,0])}A([-$3,0,0],[$3,0,0],[$3,d3,0],[-$3,d3,0],[0,0,1],0,[[-$3,0],[$3,0],[$3,d3],[-$3,d3]]);let K=0.31,H=1.01;A([K-0.02,H,-0.28],[K+0.02,H,-0.28],[K+0.02,H,0.28],[K-0.02,H,0.28],[0,1,0],1),A([K+0.02,H-0.025,-0.28],[K+0.02,H-0.025,0.28],[K+0.02,H+0.005,0.28],[K+0.02,H+0.005,-0.28],[1,0,0],1),A([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let B=0.47,D=0.79,U=0.8,L=0.99,Q=0.17;A([B,U,-Q],[D,U,-Q],[D,L,-Q],[B,L,-Q],[0,0,-1],3),A([D,U,Q],[B,U,Q],[B,L,Q],[D,L,Q],[0,0,1],3),A([D,U,-Q],[D,U,Q],[D,L,Q],[D,L,-Q],[1,0,0],3),A([B,U,Q],[B,U,-Q],[B,L,-Q],[B,L,Q],[-1,0,0],3),A([B,U,-Q],[B,U,Q],[D,U,Q],[D,U,-Q],[0,1,0],3);let N=new z2.InstancedBufferGeometry;return N.setAttribute("position",new z2.Float32BufferAttribute($,3)),N.setAttribute("normal",new z2.Float32BufferAttribute(J,3)),N.setAttribute("uv",new z2.Float32BufferAttribute(X,2)),N.setAttribute("part",new z2.Float32BufferAttribute(G,1)),N}function P7($,J){let X=[],G=[],A=[],K=[0.3,0.72,0.74],H=[0.17,0.55,0.47];for(let[D,U,L,Q,N,M]of $){let _=-Q,R=L,j=J(D,U),O=(r,y,d)=>[D+L*r+_*y,j+d,U+Q*r+R*y],k=(r)=>2.3+0.55*Math.cos(Math.PI*r/M),w=(r,y,d,m)=>{let C=[y[0]-r[0],y[1]-r[1],y[2]-r[2]],$1=[d[0]-r[0],d[1]-r[1],d[2]-r[2]],J1=[C[1]*$1[2]-C[2]*$1[1],C[2]*$1[0]-C[0]*$1[2],C[0]*$1[1]-C[1]*$1[0]],Q1=Math.hypot(...J1)||1;if(J1[1]<0)J1.forEach((N1,Y1)=>J1[Y1]=-J1[Y1]);for(let N1 of[r,y,d])X.push(...N1),G.push(...m),A.push(J1[0]/Q1,J1[1]/Q1,J1[2]/Q1)},b=(r,y,d,m,C)=>{w(r,y,d,C),w(r,d,m,C)},x=N/2,i=6,u=[...Array(7)].map((r,y)=>-M/2+M*y/6);for(let r=0;r<6;r++){let[y,d]=[u[r],u[r+1]];b(O(-x,y,k(y)),O(x,y,k(y)),O(x,d,k(d)),O(-x,d,k(d)),K)}let s=Math.max(2,Math.round(N/3.6));for(let r=0;r<=s;r++){let y=-x+0.15+(N-0.3)*r/s;for(let d of[-1,1]){let m=d*(M/2-0.25);b(O(y-0.045,m,0),O(y+0.045,m,0),O(y+0.045,m,k(m)),O(y-0.045,m,k(m)),H),b(O(y,m-0.045,0),O(y,m+0.045,0),O(y,m+0.045,k(m)),O(y,m-0.045,k(m)),H)}for(let d=0;d<6;d++){let[m,C]=[u[d],u[d+1]];b(O(y-0.04,m,k(m)-0.12),O(y+0.04,m,k(m)-0.12),O(y+0.04,C,k(C)-0.12),O(y-0.04,C,k(C)-0.12),H)}}for(let r of[-1,1]){let y=r*(M/2-0.25);b(O(-x,y,k(y)-0.2),O(x,y,k(y)-0.2),O(x,y,k(y)-0.02),O(-x,y,k(y)-0.02),H)}}let B=new z2.BufferGeometry;return B.setAttribute("position",new z2.Float32BufferAttribute(X,3)),B.setAttribute("color",new z2.Float32BufferAttribute(G,3)),B.setAttribute("normal",new z2.Float32BufferAttribute(A,3)),B.computeBoundingSphere(),B}var _7=()=>new z2.ShaderMaterial({uniforms:P1,vertexColors:!0,side:z2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${Q8}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function l3($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function J6($,J,X,G){let A=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",K=new z2.Group;K.name="street-life",$.add(K);let H=null,B=!1,D=null,U=null,L=null,Q=null,N=!1,M=null,_="",R=()=>A?null:e5[r2.tier];function j(){if(B||H||!R())return;B=!0,fetch("art/environment/street-life.json").then((w)=>{if(!w.ok)throw Error("street-life");return w.json()}).then((w)=>{if(H=w,z(),M)k(...M)}).catch((w)=>{B=!1,console.warn("Street life",w)})}function z(){let w=[],b=[],x=[],i=[],u=[];for(let[m,C,$1,J1,Q1,N1,Y1,X1,x1]of H.rows){let g1=U7[N1]??0.25;for(let E1=0;E1<Q1;E1++){let t1=l3(X1*31.7+E1*7.13+m*0.01);if(t1>Y1)continue;let $2=l3(t1*91.3+E1),O2=l3($2*57.1+X1),J2=m+$1*E1*H.pitch+(O2-0.5)*0.08,D1=C+J1*E1*H.pitch,g=x1+($2-0.5)*0.32+(O2<0.08?Math.PI:0),e=($2-0.5)*0.24,V1=J2+Math.cos(x1)*e,T1=D1+Math.sin(x1)*e;w.push(V1),b.push(T1),x.push(X(V1,T1)),i.push(g);let h1=l3(X1*3.1+Math.floor(E1/6)*17.7),o1=h1<g1,Z1=o1?G7[Math.floor(h1/g1*3)%3]:$6[Math.floor($2*$6.length*0.999)];u.push(Math.round(Z1[0]*255),Math.round(Z1[1]*255),Math.round(Z1[2]*255),o1||$2>0.62?255:0)}}D={px:Float32Array.from(w),pz:Float32Array.from(b),py:Float32Array.from(x),yaw:Float32Array.from(i),colour:Uint8Array.from(u),count:w.length},U=new Map;for(let m=0;m<D.count;m++){let C=Math.floor(D.px[m]/O3)+","+Math.floor(D.pz[m]/O3);if(!U.has(C))U.set(C,[]);U.get(C).push(m)}let s=L7(),r=e5.high.count,y=new z2.InstancedBufferAttribute(new Float32Array(r*4),4),d=new z2.InstancedBufferAttribute(new Uint8Array(r*4),4,!0);if(y.setUsage(z2.DynamicDrawUsage),d.setUsage(z2.DynamicDrawUsage),s.setAttribute("iPose",y),s.setAttribute("iColor",d),s.instanceCount=0,L=new z2.Mesh(s,new z2.ShaderMaterial({uniforms:F0,vertexShader:D7,fragmentShader:I7,side:z2.DoubleSide})),L.frustumCulled=!1,L.visible=!1,K.add(L),H.sheds.length)Q=new z2.Mesh(P7(H.sheds,X),_7()),Q.layers.enable(2),K.add(Q);O()}function P(w){if(!H||N===w)return;N=w;for(let b of H.hide)for(let x of J)if(x.architecture?.replace(b,w))break}function O(){let w=R();if(Q)Q.visible=!!w;if(P(!!w),!w&&L)L.visible=!1;_="",G()}function k(w,b){M=[w.clone(),b];let x=R();if(!x){if(L?.visible)L.visible=!1,G();return}if(!H){j();return}let i=b/Math.max(320,innerHeight);if(F0.bikeScale.value=i,b>x.span||i>0.12){if(L.visible)L.visible=!1,G();return}F0.bikeExtras.value=x.extras&&b<260?1:0;let u=b*1.35+20,s=u*0.2,r=[Math.round(w.x/s),Math.round(w.z/s),Math.round(Math.log2(b)*4),x.count].join("/");if(r===_){if(!L.visible)L.visible=!0,G();return}_=r;let y=[],d=Math.floor((w.x-u)/O3),m=Math.floor((w.x+u)/O3),C=Math.floor((w.z-u)/O3),$1=Math.floor((w.z+u)/O3);for(let X1=d;X1<=m;X1++)for(let x1=C;x1<=$1;x1++){let g1=U.get(X1+","+x1);if(!g1)continue;for(let E1 of g1){let t1=Math.hypot(D.px[E1]-w.x,D.pz[E1]-w.z);if(t1<u)y.push(t1,E1)}}let J1=[];for(let X1=0;X1<y.length;X1+=2)J1.push(X1);if(J1.length>x.count)J1=J1.sort((X1,x1)=>y[X1]-y[x1]).slice(0,x.count);let Q1=L.geometry,N1=Q1.attributes.iPose,Y1=Q1.attributes.iColor;J1.forEach((X1,x1)=>{let g1=y[X1+1];N1.array.set([D.px[g1],D.py[g1],D.pz[g1],D.yaw[g1]],x1*4),Y1.array.set(D.colour.subarray(g1*4,g1*4+4),x1*4)}),Q1.instanceCount=J1.length,N1.clearUpdateRanges(),Y1.clearUpdateRanges(),N1.addUpdateRange(0,J1.length*4),Y1.addUpdateRange(0,J1.length*4),N1.needsUpdate=Y1.needsUpdate=!0,L.visible=J1.length>0,G()}return Y8(()=>{if(H)O();else j();if(M)k(...M)}),j(),{group:K,update:k,stats:()=>({loaded:!!H,bikes:D?.count||0,shown:L?.visible?L.geometry.instanceCount:0,sheds:H?.sheds.length||0})}}async function x9($,J,X,G){let A=()=>$.isConnected,K=(Z)=>$.querySelector("#"+Z),H=K("orbit-status"),B=K("view"),D=K("view")?.querySelector(".sky-wash"),U=K("orbit-canvas"),L=K("place"),Q=n1.MathUtils.clamp,N=n1.MathUtils.degToRad,M=n1.MathUtils.radToDeg,_={clientWidth:0,clientHeight:0};function R(){_.clientWidth=B.clientWidth,_.clientHeight=B.clientHeight}R();let j=new URLSearchParams(location.search).get("pixel")==="1",z=window.CAMPUS,P=new Map([...window.PKU_BUILDINGS,...z.landscapes,...z.places].map((Z)=>[Z.id,Z])),O=new n1.Raycaster,k=new n1.Vector2,w;function b(Z){X?.(!1,Z)}let x=(Z)=>j8(Z,{tries:2,onRetry:(S,p)=>console.warn("Retrying map data",p,S?.message||S)}),i=h2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:W8}),u=[_0("art/3d/",i),x(()=>Z0()),h2("data/heritage-trees.json",{fetcher:W8}),h2("data/map-names.json",{fetcher:W8}),x(()=>Z0("art/tsinghua/")),_0("art/tsinghua/",F3("catalog")),F3("places"),h2("art/environment/scene.json?v=20261203s",{fetcher:W8}),h2("art/environment/water-tiles.json",{fetcher:W8}),x(()=>P5())],s=0,[r,y,d,m,C,$1,J1,Q1,N1,Y1]=await Promise.all(u.map((Z)=>Z.then((S)=>{return G?.(30+Math.round(36*++s/u.length),"正在载入地形与道路"),S})));Promise.all([r.geometry,$1.geometry]).then(r0);let X1=r.catalog,x1=$1.catalog,g1=(Z,S)=>Z>=y.info.bounds[0]&&S>=y.info.bounds[1]&&Z<=y.info.bounds[2]&&S<=y.info.bounds[3],E1={...y,info:{...y.info,labels:[...y.info.labels,...C.info.labels]},height:(Z,S)=>g1(Z,S)?y.height(Z,S):C.height(Z,S),set:(Z,S)=>{y.set(Z,S),C.set(Z,S)}};for(let Z of J1)if(!P.has(Z.id))P.set(Z.id,{...Z,campus:"thu"});for(let Z of m){let S=P.get(Z.id);P.set(Z.id,{...S,...Z,name:Z.guide?Z.name:S?.name||Z.name,aliases:[...new Set([...Z.aliases||[],Z.name,S?.name].filter(Boolean))]})}H6(P),P.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let t1={...B6,...Y6(X1)};X1.models=X1.models.filter((Z)=>!t1[Z.id]);for(let Z of Object.keys(t1))P.delete(Z);for(let[Z,S]of[[X1,y],[x1,C]])for(let p of Z.models){let B1=S.info.offsets[p.id]??S.height(p.origin[0],p.origin[2]);p.origin[1]+=B1,p.bounds[1]+=B1,p.bounds[4]+=B1}try{w=await j8(()=>new n1.WebGLRenderer({canvas:U,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Z){throw Object.assign(Error("WebGL initialization failed",{cause:Z}),{code:"graphics"})}Q6(w.getContext());let $2=j&&new URLSearchParams(location.search).get("bake")==="1";if($2)for(let Z of G3)Object.assign(j2(Z),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if($2)o3("high","override");w.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let O2=new n1.WebGLRenderTarget(1,1);t0((Z)=>{let S=w.getRenderTarget();w.setRenderTarget(O2);try{return w.compileAsync(Z,D1,J2)}finally{w.setRenderTarget(S)}});let J2=new n1.Scene;J2.background=new n1.Color(15197654);let D1=new n1.OrthographicCamera(-100,100,100,-100,0.1,1e4),g=new B0(D1,U);function e(Z){g.mouseButtons.LEFT=Z?n1.MOUSE.ROTATE:n1.MOUSE.PAN,g.mouseButtons.RIGHT=n1.MOUSE.ROTATE,K("pan-mode").setAttribute("aria-pressed",String(!Z)),K("rotate-mode").setAttribute("aria-pressed",String(Z));let S=j?"拖动平移":Z?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",p=j?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";B.setAttribute("aria-label",(j?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?p:S+"。滚轮缩放。")),$.querySelector(".hint").textContent=S+"　/　滚轮缩放　/　点击建筑定位"}K("pan-mode").onclick=()=>e(!1),K("rotate-mode").onclick=()=>e(!0),e(!1),g.minPolarAngle=N(25),g.maxPolarAngle=N(70),g.screenSpacePanning=!1,g.enableDamping=!1,g.rotateSpeed=0.65,g.zoomSpeed=1.05,g.zoomToCursor=!0;let V1=new Map([...X1.models,...x1.models].map((Z)=>[Z.id,Z]));for(let Z of P.values()){let S=Z.members?.map((p)=>V1.get(p)).filter(Boolean);if(S?.length)Z.bounds=[0,1,2].map((p)=>Math.min(...S.map((B1)=>B1.bounds[p]))).concat([3,4,5].map((p)=>Math.max(...S.map((B1)=>B1.bounds[p]))))}for(let Z of X1.models)if(!P.has(Z.id))P.set(Z.id,{id:Z.id,name:"未命名建筑 "+Z.id.split("/").pop(),district:"未命名建筑"});let T1=new Intl.Collator("zh-CN",{numeric:!0}),h1=new Set(z.places.map((Z)=>Z.id)),o1=new Map;for(let Z of[...P.values()].sort((S,p)=>T1.compare(S.name,p.name))){let S=h1.has(Z.id)?"校园地标":Z.district||"建筑";if(!o1.has(S)){let p=document.createElement("optgroup");p.label=S,o1.set(S,p)}o1.get(S).append(new Option(Z.name,Z.id))}if(o1.has("校园地标"))L.append(o1.get("校园地标"));for(let[Z,S]of o1)if(Z!=="校园地标")L.append(S);let Z1=!1,F1=null,b1=0,v1,Y,F="",f=!1,V,T,W,I,q,h,l=K("place-card"),t=(Z,S)=>[39.992-S/111034.48,116.304+Z/85403.82];function G1(Z){let S=P.get(Z),p=V1.get(Z);if(p)return[p.origin[0],p.origin[2]];if(S?.bounds)return[(S.bounds[0]+S.bounds[3])/2,(S.bounds[2]+S.bounds[5])/2];if(S?.point)return S.point;let B1=Z2.anchor(S);return[B1.x,B1.z]}function O1(Z){let S=P.get(Z);if(!S){l.hidden=!0;return}let p=S.campus==="thu"||(S.district||"").startsWith("清华")?"清华大学":"北京大学",B1=h1.has(S.id)?"校园地标":S.district||"建筑";K("place-kicker").textContent=B1.includes("清华")||B1.includes("北大")||B1==="校园地标"?B1+" · "+p:p+" · "+B1,K("place-name").textContent=S.name;let U1=W6(S.name,S.aliases),S1=S.heightNote?"高度 "+S.heightNote:U1.length?"又称 "+U1.join(" · "):"",k1=K("place-note");k1.textContent=S1,k1.hidden=!S1;let[S2,v2]=t(...G1(Z));l.dataset.coords=S2.toFixed(5)+", "+v2.toFixed(5);let G2=K("place-copy");G2.lastChild.textContent="复制坐标",G2.title=l.dataset.coords,l.hidden=!1}function M1(Z){if(Z===F&&l.hidden===!Z)return;if(F=Z,L.value=Z,O1(Z),Z)R1(Z)}function C1(){try{let Z=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(Z)?Z.filter((S)=>typeof S==="string"):[]}catch{return[]}}function R1(Z){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([Z,...C1().filter((S)=>S!==Z)].slice(0,5)))}catch{}}K("place-close").onclick=()=>{M1(""),m2(),I1(),clearTimeout(Y),Y=setTimeout(N2,100)},K("place-locate").onclick=()=>{if(F)K1(F)},K("place-sun").onclick=()=>{let Z=K("env-button");if(Z.getAttribute("aria-expanded")!=="true")Z.click()},K("place-copy").onclick=async()=>{let Z=K("place-copy"),S=Z.lastChild;try{await navigator.clipboard.writeText(l.dataset.coords),S.textContent="已复制"}catch{S.textContent=l.dataset.coords}clearTimeout(Z._reset),Z._reset=setTimeout(()=>{S.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(l.hidden?0:l.offsetHeight)+"px")}).observe(l);let p1=new n1.Group;J2.add(p1);let W1=p0(w),j1=L0(J2,[...y.info.trees,...C.info.trees,...Q1.extraTrees||[],...Q1.streetTrees||[],...Q1.avenueTrees||[]],I1,E1.height,Q1.forms,()=>A1.invalidate(),r2.tier==="low"?new Set(Q1.streetTrees||[]):new Set,Q1.hedges||[]),A1=H5(J2,w,j1,Q1,E1.height,I1,()=>{clearTimeout(Y),Y=setTimeout(N2,180)},K,A),c1={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Z)=>I?.top(Z)},Z2=O5(P,V1,h1,E1,K1,K("pins"),U),s1=()=>200/D1.zoom,B2=f0(w,N1,I1),Y2=K6({onLost(){if(delete U.dataset.ready,cancelAnimationFrame(b1),b1=0,B2.stop(),r2.source!=="override"){let Z=G3.indexOf(r2.tier);if(Z>0)o3(G3[Z-1],"recovery")}b("context")},onRestored(){delete U.dataset.ready,W1.invalidate(),A1.invalidate(),I1()},onGiveUp:()=>b("graphics")});if($2)window.__bake={look:(Z,S,p)=>D2(new n1.Vector3(Z,0,S),45,30,p),ready:()=>f&&Boolean(U.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:w,scene:J2,camera:D1,controls:g,env:A1,frames:W1,drawScene:(Z)=>f2(Z),render:()=>L2(),motion:(Z)=>{H2=Z}};for(let Z of["input","change"])$.addEventListener(Z,()=>W1.invalidate(),!0);function f2(Z){let S=s1(),p=S>900,{farDetail:B1}=j2(),U1=p&&(B1===0||S>1500&&B1<2),S1=!U1?1:B1===0&&S>1500?4:2;y.merge(p,S1),C.merge(p,S1),j1.coarse(U1),W?.setWide(p),h?.setWide(p),V?.setWide(p),T?.setWide(p),A1.focus(g.target,D1);let k1=S>=350;if(k1)V?.shadowPass(!0),T?.shadowPass(!0);try{A1.renderShadow(W1.damageDraw)}finally{if(k1)V?.shadowPass(!1),T?.shadowPass(!1)}w.render(J2,Z)}function a2(){if(f&&Z1&&A()&&!b1)b1=requestAnimationFrame(L2)}let X2=0,B8=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],t2=new Uint8Array(4096);function L1(){let Z=w.getContext();if(!Z||w.getRenderTarget())return;let S=U.getBoundingClientRect(),p=w.getPixelRatio();for(let B1 of B8){let U1=B1.getBoundingClientRect();if(!U1.width||U1.bottom<S.top||U1.top>S.bottom||U1.right<S.left||U1.left>S.right)continue;let S1=Math.min(32,Math.max(1,Math.round(U1.width*p))),k1=Math.min(32,Math.max(1,Math.round(U1.height*p))),S2=Math.round((U1.left-S.left+U1.width/2)*p-S1/2),v2=Math.round((S.bottom-U1.bottom+U1.height/2)*p-k1/2);try{Z.readPixels(Math.max(0,S2),Math.max(0,v2),S1,k1,Z.RGBA,Z.UNSIGNED_BYTE,t2)}catch{return}let G2=0,U2=0,K2=0;for(let M8=0;M8<S1*k1*4;M8+=16){let f8=(t2[M8]*0.299+t2[M8+1]*0.587+t2[M8+2]*0.114)/255;G2+=f8,U2+=f8*f8,K2++}let $8=G2/K2,X8=Math.sqrt(Math.max(0,U2/K2-$8*$8)),i2=$8<0.64&&($8>0.1||X8>0.06);if(window.__orbit)(window.__orbit.chrome??={})[B1.className.split(" ")[0]]={mean:+$8.toFixed(3),sd:+X8.toFixed(3),dense:i2};if(B1.dataset.backdrop==="dense"!==i2)if(i2)B1.dataset.backdrop="dense";else delete B1.dataset.backdrop}}function I1(){W1.invalidate(),a2()}I1.damage=(Z)=>{W1.damage(Z),a2()};function L2(){if(b1=0,!A())return;if(!Y2.canDraw(w.getContext()))return;let Z=y.thematic,S=j2(),p=f&&!$2&&r2.tier!=="low"&&Z.envPhysical.value&&Z.water.value&&Z.envIce.value<0.5&&s1()<850&&B2.eligible(D1)?1-n1.MathUtils.smoothstep(s1(),600,850):0,B1=W1.capture(D1,(G2)=>{E1.set("waterMask",!0),P1.envHeightMask.value=1;try{f2(G2)}finally{E1.set("waterMask",!1),P1.envHeightMask.value=0}},1,S.msaa,p>0?B2.reach(D1):0),U1=performance.now();if(B2.present(D1,B1,p),c1.center=g.target,Z2.render(D1,B,s1(),F,c1),!H2&&U1-X2>280)X2=U1,L1();if(!U.dataset.ready)U.dataset.ready="true",H.textContent="",X?.(!0),a0();if(c1.coordinates){let{x:G2,z:U2}=g.target,[K2,$8,X8,i2]=C.info.bounds,M8=G2>=K2&&G2<=X8&&U2>=$8&&U2<=i2;K("ground-readout").textContent=(116.304+G2/85403.82).toFixed(5)+"° E　"+(39.992-U2/111034.48).toFixed(5)+"° N"+(M8?"　地形约 "+(E1.height(G2,U2)+E1.info.datum).toFixed(1)+" m":"")}let S1=M(g.getAzimuthalAngle()),k1=90-M(g.getPolarAngle()),S2=M(Math.atan2(Math.sin(N(S1)),Math.sin(N(k1))*Math.cos(N(S1))));K("north").style.transform="rotate("+S2+"deg)";{let G2=K("angle"),U2=Math.round(k1)+"°";if(G2.value!==U2)G2.value=U2,G2.setAttribute("aria-label","俯角 "+U2),G2.title="俯角 "+U2+"（视线与地面的夹角）"}let v2=j?"":(0.12+0.88*n1.MathUtils.smoothstep(s1(),220,1500)).toFixed(2);if(D&&D.style.opacity!==v2)D.style.opacity=v2;U.dataset.azimuth=S1.toFixed(2),U.dataset.pitch=k1.toFixed(2),U.dataset.span=s1().toFixed(2)}let H2=!1,p2;function Z8(){if(!f||!Z1||!A()||v1)return;v1=setTimeout(()=>{if(v1=0,!A())return;D1.updateMatrixWorld();let Z=s1()/Math.max(1,_.clientHeight),S=(_.clientWidth+_.clientHeight)*Z;for(let p of[y,C])p.detail(Z,g.target,S);W?.detail(Z),V?.update(D1,_,s1(),F),T?.update(D1,_,s1(),F),I?.update(D1,_,s1()),j1.update(g.target,s1(),{azimuth:g.getAzimuthalAngle(),pitch:Math.PI/2-g.getPolarAngle(),aspect:D1.right/D1.top}),q?.update(g.target,s1())},H2?150:85)}function N2(){if(!A())return;let Z=new URLSearchParams;if(A1.write(Z),F)Z.set("place",F);if(r2.source==="override")Z.set("quality",r2.tier);Z.set("at",[g.target.x,g.target.y,g.target.z].map((p)=>p.toFixed(1)).join(",")),Z.set("orbit",[M(g.getAzimuthalAngle()),90-M(g.getPolarAngle()),s1()].map((p)=>p.toFixed(1)).join(",")),history.replaceState(null,"","#"+Z),J?.();let S=K("pixel-link");if(S.setAttribute("data-camera-link",""),S.href="index.html?pixel=1#"+Z,K("atlas-link").href="pixel.html#"+Z,j)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Z}function m2(){if(F1)F1=null,j1.cut(null)}function b2(){if(F1&&(F!==F1.id||s1()>320||Math.hypot(g.target.x-F1.tx,g.target.z-F1.tz)>45))m2();h0(D1,g,C.info.bounds),a2(),Z8(),clearTimeout(Y),Y=setTimeout(N2,220)}g.addEventListener("change",b2);function D2(Z,S,p,B1,U1=20){g.maxPolarAngle=N(90-U1);let S1=N(j?45:S),k1=N(j?30:Q(p,U1,65)),S2=3600;g.target.copy(Z),D1.position.set(Z.x+S2*Math.sin(S1)*Math.cos(k1),Z.y+S2*Math.sin(k1),Z.z+S2*Math.cos(S1)*Math.cos(k1)),D1.zoom=Q(200/B1,g.minZoom,g.maxZoom),D1.updateProjectionMatrix(),g.update(),b2()}let A2=new n1.Vector2;function D8(){if(!A())return;let{clientWidth:Z,clientHeight:S}=_,p=Z/S;D1.left=-100*p,D1.right=100*p,D1.top=100,D1.bottom=-100,g.minZoom=200/Math.max(5700,6000/p),g.maxZoom=50;let B1=j2(),U1=j?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,B1.maxDpr,Math.sqrt(B1.pixelBudget/(Z*S)));U.style.imageRendering=j?"pixelated":"auto";let S1=w.getSize(A2);if(w.getPixelRatio()!==U1||S1.x!==Z||S1.y!==S)w.setPixelRatio(U1),w.setSize(Z,S,!1);W1.invalidate(),D1.updateProjectionMatrix(),b2()}g.addEventListener("start",()=>{if(clearTimeout(p2),H2)return;H2=!0,$.classList.add("manipulating"),I?.motion(!0),V?.motion(!0),T?.motion(!0),j1.motion?.(!0),A1.motion(!0)}),g.addEventListener("end",()=>{clearTimeout(p2),p2=setTimeout(()=>{if(H2=!1,$.classList.remove("manipulating"),I?.motion(!1),V?.motion(!1),T?.motion(!1),j1.motion?.(!1),A1.motion(!1),!A())return;Z8(),a2()},360)});let P2=null,I8=null,k2=null,k8=()=>{return P2??=[...y.info.trees,...C.info.trees,...Q1.extraTrees||[],...Q1.streetTrees||[],...Q1.avenueTrees||[]].map(([,Z,S,p])=>{let B1=E1.height(Z,S);return[Z,S,B1+8.3*p,B1+2.6*p,3.4*p]}),I8??=r8.flatMap((Z)=>Z.replaces.map((S)=>V1.get(S)).filter(Boolean).map((S)=>({id:S.id,bounds:S.bounds}))),{boxes:I8,trees:P2}},R2=null,y2=null;function d2(Z){if(R2)return R2[Z]||null;y2??=h2("data/building-fronts.json").then((S)=>{if(R2=S,k2&&F===k2.id&&k2.view?.equals(D1.position)&&D1.zoom===k2.zoom)K1(k2.id)},()=>{R2={}});return}function a(Z,S,p){if(!S||B.clientWidth>=B.clientHeight)return{};if(Z)return Z.roof?{roof:Z.roof,over:0,...Z.near?{least:Z.near}:{}}:{};return p<=E0+1?{roof:0.25,over:0.2}:{}}function K1(Z){if(Z==="thu/avenue"){e2("avenue");return}let S=P.get(Z),p=S?.bounds?S.members.map((_8)=>V1.get(_8)).filter(Boolean):null,B1=V1.get(Z)||(p?{bounds:S.bounds}:null);if(!S)return;M1(Z),k2=null,m2();let U1=r8.find((_8)=>_8.place===Z&&_8.at),S1,k1;if(B1)k1=B1.bounds,S1=p?new n1.Vector3((k1[0]+k1[3])/2,k1[1],(k1[2]+k1[5])/2):new n1.Vector3(...B1.origin);else if(U1){let[_8,w8]=U1.at,m8=E1.height(_8,w8),E8=U1.radius;S1=new n1.Vector3(_8,m8+1,w8),k1=[_8-E8*0.7,m8,w8-E8*0.7,_8+E8*0.7,m8+Math.max(3,Math.min(10,E8*0.6)),w8+E8*0.7]}else S1=Z2.anchor(S),k1=[S1.x-3,S1.y-0.5,S1.z-3,S1.x+3,S1.y+3,S1.z+3];let S2=Math.max(0.95,B.clientWidth/B.clientHeight),v2=Math.hypot(k1[3]-k1[0],k1[5]-k1[2]),G2=k1[4]-k1[1],U2=Math.max(22,1.24*v2/S2,1.2*(v2*0.48+G2*0.85));if(!B1&&!U1)U2=Z==="relation/21716245"?320:135;let K2=G0(Z)||(p?.length?G0(p[0].id):null);if(K2?.phone&&B.clientWidth<B.clientHeight)K2={...K2,...K2.phone};let $8=!K2&&B1&&!p?d2(Z):null,X8=K2?K2.azimuth:$8?$8[2]:B1||U1?0:M(g.getAzimuthalAngle()),i2=K2?K2.tilt:B1||U1?E0:Math.min(45,90-M(g.getPolarAngle())),M8=K2?.look||K2?.front||($8?$8.slice(0,2):null);if(K2)U2=Math.max(U2,30);if(K2?.extent)U2=K2.extent;let f8=S1;if((B1||U1)&&!j){let _8=[V?.surfaces(),T?.surfaces()].filter(Boolean);k2=_8.length<2||$8===void 0?{id:Z}:null;let w8=r5({meshes:_8,...k8()},(k1[0]+k1[3])/2,(k1[2]+k1[5])/2,Math.min(260,Math.max(90,U2*1.6)),new Set([Z,...(p||[]).map((c8)=>c8.id)])),m8=!!(K2||$8);if(!m8&&B1)X8=(k1[3]-k1[0]>=k1[5]-k1[2]?[0,180]:[-90,90]).map((y8)=>[y8,_3(w8,k1,y8,i2,!1)+(y8===0||y8===-90?0:0.04)]).sort((y8,N3)=>y8[1]-N3[1])[0][0];let E8=K2?.tilt<c3,s8=E8?{azimuth:X8,pitch:Math.max(A0,i2)}:a5(w8,k1,X8,Q(i2,c3,m3),{turn:!0,maxPitch:m3,turnLimit:K2?30:m8?45:90,trees:!m8,entrance:M8});if(Math.abs(s8.azimuth-X8)>20)M8=null;X8=s8.azimuth,i2=s8.pitch;let T8=V2(),N8=t5(k1,X8,i2,{entrance:M8,aspect:B.clientWidth/B.clientHeight,free:T8.free,shift:(T8.bottom-T8.top)/2/T8.height,extent:K2?.extent||0,least:K2?30:22,low:K2?.low,wall:K2?.wall,...a(K2,B1&&!p,i2)});if(window.__orbit)window.__orbit.focus={id:Z,azimuth:X8,pitch:i2,...N8};U2=N8.extent,f8=new n1.Vector3(...N8.target);let H3=K2?.look?K2.front:N8.entrance;c1.focusPin=K2?.front?{id:Z,pt:new n1.Vector3(H3[0],k1[4]+1.3,H3[1])}:null;let E3=_3(w8,k1,X8,i2,!0,N8.entrance);if(E8||E3-_3(w8,k1,X8,i2,!1,N8.entrance)>0.05){let c8=N(X8);F1={id:Z,x:N8.entrance[0],z:N8.entrance[1],dx:Math.sin(c8),dz:Math.cos(c8),r:E8?Q(0.45*N8.extent*B.clientWidth/B.clientHeight,4,40):Q(0.3*N8.width,4,14),tx:N8.target[0],tz:N8.target[2],...E8?{back:6}:{},length:Q((E8?20:16)/Math.tan(N(i2)),25,E8?80:60)},j1.cut(F1)}}if(D2(f8,X8,i2,U2,Math.min(c3,i2)),k2)k2.view=D1.position.clone(),k2.zoom=D1.zoom}let i1=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],a1=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],r1=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],Q2=()=>B.clientWidth<B.clientHeight||B.clientHeight<600;function V2(){let Z=B.getBoundingClientRect(),S=0,p=0;for(let B1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let U1=B1.getBoundingClientRect();if(!U1.height||U1.bottom<Z.top||U1.top>Z.bottom)continue;if((U1.top+U1.bottom)/2-Z.top<Z.height/2){if(!B1.matches(".location")||Q2()&&U1.width>0.35*Z.width)S=Math.max(S,U1.bottom-Z.top)}else p=Math.max(p,Z.bottom-U1.top)}if(!l.hidden){let B1=l.getBoundingClientRect(),U1=parseFloat(getComputedStyle(l).translate.split(" ")[1])||0;if(B1.height&&B1.width>0.5*Z.width)p=Math.max(p,Z.bottom-(B1.top-U1)+10)}return{height:Z.height,top:S,bottom:p,free:Q((Z.height-S-p)/Z.height,0.45,1)}}function E2(Z,{pitch:S,from:p,to:B1,prefer:U1,side:S1,cost:k1,depth:S2=1.06}){let v2=B.clientWidth/B.clientHeight,G2=N(S),U2=null,{height:K2,top:$8,bottom:X8,free:i2}=V2();for(let s8=p;s8<=B1;s8+=5){let T8=N(s8),N8=[Math.sin(T8)*Math.cos(G2),Math.sin(G2),Math.cos(T8)*Math.cos(G2)],H3=[Math.cos(T8),-Math.sin(T8)],E3=[N8[1]*-Math.sin(T8),N8[2]*Math.cos(T8)-N8[0]*-Math.sin(T8),-N8[1]*Math.cos(T8)],c8=1/0,y8=-1/0,N3=1/0,R3=-1/0;for(let[S0,j0]of Z){let z0=S0*H3[0]+j0*H3[1],k0=S0*E3[0]+j0*E3[2];c8=Math.min(c8,z0),y8=Math.max(y8,z0),N3=Math.min(N3,k0),R3=Math.max(R3,k0)}let R0=Math.max((R3-N3)*S2/i2,(y8-c8)*S1/v2),T0=R0*(1+k1*Math.abs(s8-U1));if(!U2||T0<U2.cost)U2={a:s8,cost:T0,extent:R0,cx:(c8+y8)/2,cy:(N3+R3)/2,xs:H3,up:E3}}let{xs:M8,up:f8,cx:_8}=U2,w8=U2.cy+($8-X8)/2/K2*U2.extent,m8=M8[0]*f8[2]-M8[1]*f8[0],E8=new n1.Vector3((_8*f8[2]-M8[1]*w8)/m8,0,(M8[0]*w8-_8*f8[0])/m8);D2(E8,U2.a,S,U2.extent)}function C2(){if(M1(""),Q2()){E2([...a1,...r1],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Z=B.clientWidth/B.clientHeight;E2(i1,{pitch:59,from:-40,to:50,prefer:10,side:Z<1?1.1:1.04,cost:Z<1?0.001:0.003})}function V8(){let Z=new URLSearchParams(location.hash.slice(1)),S=t1[Z.get("place")]||Z.get("place"),p=X6(location.hash);if(p)o3(p,"override"),r2.source="override";if(Z.get("detail")==="lean"||Z.get("detail")==="full")Z6(Z.get("detail")==="lean");A1.restore(Z);let B1=Z.get("at")?.split(",").map(Number),U1=Z.get("orbit")?.split(",").map(Number);if(B1?.length===3&&U1?.length===3&&[...B1,...U1].every(Number.isFinite)&&U1[2]>0){M1(P.has(S)?S:""),D2(new n1.Vector3(Q(B1[0],C.info.bounds[0],C.info.bounds[2]),Q(B1[1],-10,100),Q(B1[2],C.info.bounds[1],C.info.bounds[3])),U1[0],U1[1],U1[2],Q(U1[1],A0,20));return}if(Z.get("view")==="avenue"){e2("avenue");return}if(Z.get("view")==="thu"){e2("thu");return}if(Z.get("view")==="pku"){e2("pku");return}if(Z.get("view")==="all"){C2();return}if(P.has(S)){K1(S);return}C2()}function e2(Z){if(M1(""),Z==="all"){C2();return}if(Z==="avenue"){D2(new n1.Vector3(575,0,-950),0,64,Math.max(3470,850*B.clientHeight/B.clientWidth));return}if(Q2()){let S=B.clientWidth<B.clientHeight;if(Z==="thu")E2(r1,{pitch:55,from:-25,to:25,prefer:10,side:S?0.92:1.06,cost:0.002});else E2(a1,{pitch:S?60:55,from:-10,to:40,prefer:20,side:S?0.8:1.1,cost:0.002});return}if(Z==="thu")D2(new n1.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*B.clientHeight/B.clientWidth));else D2(new n1.Vector3(-130,0,0),38,53,Math.max(1680,2540*B.clientHeight/B.clientWidth))}K("campus-view").onchange=(Z)=>{e2(Z.target.value),Z.target.value=""},y.onChange(I1),C.onChange(I1),J2.add(y.mesh,C.mesh);let H8=0;function A8(){if(H8++,G?.(H8===2?96:85,H8===2?"正在绘制首帧":"正在组装校园建筑"),H8===2){if(A1.invalidate(),f=!0,k2&&F===k2.id&&k2.view?.equals(D1.position)&&D1.zoom===k2.zoom)K1(k2.id)}Z8(),I1()}if(V=O0(p1,r,I1,A8,b,y.thematic,"art/3d/",A,(Z)=>P.get(Z)?.name),T=O0(p1,$1,I1,A8,b,C.thematic,"art/tsinghua/",A,(Z)=>P.get(Z)?.name),I=m5(p1,[{campus:"pku",models:X1.models,architecture:V},{campus:"thu",models:x1.models,architecture:T}],E1.height,I1,()=>A1.recast()),q=J6(J2,[{campus:"pku",architecture:V},{campus:"thu",architecture:T}],E1.height,I1),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:V,thuArchitecture:T,landmarks:I,streetLife:q,scene:J2,camera:D1};W=_5(J2,y,I1,E1.height,Y1);let l2=J5();h=Z5(J2,C,l2,I1),Promise.allSettled([Y1.heavy,l2,j1.loaded]).then(i0);let L8,o2=new Promise((Z)=>{L8=Z});Promise.all([S3,o2]).then(()=>{let Z=[V,T].filter((S)=>S.inView(D1)).map((S)=>S.requestAppearance());return Promise.allSettled(Z)}).then(n0),G?.(74,"正在组装校园建筑");{let Z=new n1.WebGLRenderTarget(1,1);w.setRenderTarget(Z),w.compileAsync(J2,D1).catch(()=>{}).finally(()=>Z.dispose()),w.setRenderTarget(null)}let E=K("zone-legend"),v=K("zone-list"),c=[[y,W.data.districts],[C,C.info.districts]].flatMap(([Z,S])=>S.map((p,B1)=>{let U1=[1,3,5].map((k1)=>parseInt(p.color.slice(k1,k1+2),16)/255);Z.thematic.zoneColors.value[B1].set(...U1);let S1=document.createElement("button");return S1.type="button",S1.textContent=p.name,S1.style.setProperty("--zone",p.color),v.append(S1),S1.setAttribute("aria-pressed","false"),S1.onclick=()=>{v.querySelectorAll("button").forEach((K2)=>K2.setAttribute("aria-pressed",String(K2===S1))),y.set("activeZone",-1),C.set("activeZone",-1),Z.set("activeZone",B1+1),M1("");let[k1,S2,v2,G2]=p.bounds,U2=new n1.Vector3((k1+v2)/2,E1.height(...p.center),(S2+G2)/2);D2(U2,0,64,Math.max((v2-k1)*B.clientHeight/B.clientWidth,G2-S2)*1.28+35)},{name:p.name,pt:new n1.Vector3(p.center[0],E1.height(...p.center)+2,p.center[1])}}));function n(){E1.set("activeZone",0),v.querySelectorAll("button").forEach((Z)=>Z.setAttribute("aria-pressed","false")),C2()}K("drive-arrows").onchange=(Z)=>{W.guide.visible=Z.target.checked,h.guide.visible=Z.target.checked,I1()},K("zone-all").onclick=n,K("districts").onchange=(Z)=>{let S=Z.target.checked;if(E.hidden=!S,E1.set("districtView",S),c1.zones=S?c:null,S)n();P8(),I1()};let q1=new n1.BufferGeometry,z1=[];for(let[Z,S]of d.points)z1.push(Z,E1.height(Z,S)+0.15,S);q1.setAttribute("position",new n1.Float32BufferAttribute(z1,3));let _1=new n1.Points(q1,new n1.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));_1.visible=!1,_1.renderOrder=3,J2.add(_1),new ResizeObserver(()=>{R(),D8()}).observe(B),Y8(()=>{D8(),Z8(),I1()});function e1(Z,S=0){D2(g.target.clone(),M(g.getAzimuthalAngle())+Z,90-M(g.getPolarAngle())+S,s1(),90-M(g.maxPolarAngle))}function y1(Z){D1.zoom=Q(D1.zoom*Z,g.minZoom,g.maxZoom),D1.updateProjectionMatrix(),g.update(),b2()}L.onchange=()=>{let Z=L.value;if(K("find-place").value)K("find-place").value="",v8();Z?K1(Z):C2()},K("fit").onclick=C2,K("north").onclick=()=>e1(-M(g.getAzimuthalAngle())),K("plus").onclick=()=>y1(1.35),K("minus").onclick=()=>y1(0.7407407407407407),K("turn-left").onclick=()=>e1(-45),K("turn-right").onclick=()=>e1(45);let l1=K("map-layers"),_2=K("layers-button"),T2;function I2(Z){if(w3(l1,_2,Z),!Z)return;let S=P.get(F),p=K("place-evidence");if(p.replaceChildren(),!S?.source)return;T2??=fetch("data/appearance-references.json").then((B1)=>{if(!B1.ok)throw Error(B1.status);return B1.json()}).catch(()=>{return T2=null,{}}),T2.then((B1)=>{let U1=B1[S.id];if(!U1||F!==S.id||l1.hidden||!p.isConnected)return;let S1=document.createElement("p");if(S1.textContent=U1.note+" ",U1.url){let k1=document.createElement("a");k1.href=U1.url,k1.target="_blank",k1.rel="noreferrer",k1.textContent="复核资料",S1.append(k1)}p.querySelector("[data-appearance]")?.remove(),S1.dataset.appearance="",p.append(S1)}),p.append(document.createTextNode(S.name+(S.heightNote?" · "+S.heightNote:"")+"。"+(S.formNote||"")+" "));for(let[B1,U1]of[[S.source,"位置来源"],[S.guide,S.heightNote?"标高依据":"校方导览"],[S.formSource,"立面资料"]]){if(!B1||!/^https?:/.test(B1))continue;let S1=document.createElement("a");S1.href=B1,S1.target="_blank",S1.rel="noreferrer",S1.textContent=U1,p.append(S1," ")}}_2.onclick=()=>I2(_2.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Z)=>{if(!l1.hidden&&!l1.contains(Z.target)&&!_2.contains(Z.target)&&!(k3()&&Z.target.closest("#orbit-canvas,#pins"))&&!Z.target.closest(".zoom,.orientation"))I2(!1)}),_2.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")I2(!1)}),l1.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")I2(!1),_2.focus()});function P8(){let Z=Number(K("basemap").value),S=Z===0,p=S&&!c1.contours;K("terrain-note").hidden=!c1.contours,c1.flat=!p,A1.physical(p&&!K("districts").checked&&!l1.querySelector("[data-layer=canopyHeights]").checked&&!l1.querySelector("[data-layer=compareWater]").checked),E1.set("baseline",Z),p1.visible=p;let B1=l1.querySelector("[data-layer=roads]").checked;if(W.roads.visible=S&&B1,h.roads.visible=p&&B1,W.sports.visible=S,h.sports.visible=p,j1.group.visible=p&&K("trees").checked,K("trees").disabled=!p,K("outline-control").hidden=S,K("baseline-credit").hidden=S,K("raster-credit").hidden=S,K("raster-credit").textContent=Z===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Z===3)K("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Z===1)K("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Z===2)K("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";I1()}K("source-photo").addEventListener("click",()=>{let{x:Z,z:S}=g.target,p=Math.max(55,Math.min(650,s1()*0.54)),B1=[116.304+(Z-p)/85403.82,39.992-(S+p)/111034.48,116.304+(Z+p)/85403.82,39.992-(S-p)/111034.48],U1=new URLSearchParams({bbox:B1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});K("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+U1}),K("imagery-link").addEventListener("click",()=>{let{x:Z,z:S}=g.target,p=new URL("https://www.arcgis.com/apps/mapviewer/index.html");p.search=new URLSearchParams({basemap:"satellite",center:[116.304+Z/85403.82,39.992-S/111034.48].map((B1)=>B1.toFixed(6)).join(","),level:"18"}),K("imagery-link").href=p.href}),K("basemap").onchange=P8,K("outlines").onchange=(Z)=>{E1.set("outlines",Z.target.checked),I1()},K("trees").onchange=P8,K("name-density").onchange=(Z)=>{c1.density=Z.target.value,I1()},K("history-trees").onchange=(Z)=>{_1.visible=Z.target.checked,K("history-legend").hidden=!_1.visible,I1()},K("coordinates").onchange=(Z)=>{c1.coordinates=Z.target.checked,K("ground-readout").hidden=!Z.target.checked,K("map-centre").hidden=!Z.target.checked,I1()},K("laser-points").onchange=(Z)=>{c1.laser=Z.target.checked,I1()};for(let Z of l1.querySelectorAll("[data-layer]"))Z.onchange=()=>{let S=Z.dataset.layer;if(E1.set(S,Z.checked),S==="roads")W.roads.visible=Z.checked&&Number(K("basemap").value)===0,h.roads.visible=W.roads.visible&&!c1.contours;if(S==="contours")c1.contours=Z.checked,K("height-legend").hidden=!Z.checked,P8();if(S==="canopyHeights"||S==="compareWater")P8();if(S==="canopyHeights")K("canopy-legend").hidden=!Z.checked;if(S==="compareWater")K("water-legend").hidden=!Z.checked;I1()};K("contour-step").onchange=(Z)=>{c1.interval=Number(Z.target.value),E1.set("interval",c1.interval),l1.querySelector("[data-layer=contours]").checked=!0,E1.set("contours",!0),c1.contours=!0,K("height-legend").hidden=!1,P8(),I1()};let n2=K("find-place"),w2=[...L.options].filter((Z)=>Z.value),q8=new Map(w2.map((Z)=>[Z.value,Z])),R8=(Z)=>!!r8.find((S)=>S.place===Z||S.replaces.includes(Z)||S.clip?.model===Z)||!!P.get(Z)?.members?.some((S)=>r8.some((p)=>p.replaces.includes(S))),A3=N6(w2.map((Z)=>P.get(Z.value)||{id:Z.value,name:Z.textContent}),{landmark:R8,featured:(Z)=>h1.has(Z.id)||!!Z.major,locate:(Z)=>{let S=V1.get(Z.id),p=S?S.origin:Z2.anchor(Z);return S?[p[0],p[2]]:[p.x,p.z]}}),Y3=(Z,S,p)=>{let B1=!1;for(let U1=0,S1=Z.length-1;U1<Z.length;S1=U1++){let[k1,S2]=Z[U1],[v2,G2]=Z[S1];if(S2>p!==G2>p&&S<(v2-k1)*(p-S2)/(G2-S2)+k1)B1=!B1}return B1},B3=()=>{let{x:Z,z:S}=g.target;return{campus:Y3(r1,Z,S)?"thu":"pku",at:[Z,S]}},f1={thu:"清华",pku:"北大"},W2=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),M2=K("place-matches"),b8=new Map(w2.map((Z)=>[Z,Z.parentElement])),s2=!1;function p8(Z){if(!Z)return;if(n2.value="",M2.hidden=!0,v8(),K1(Z.value),n2.blur(),M2.contains(document.activeElement))B.focus({preventScroll:!0})}function v8(){let Z=n2.value.trim().toLowerCase(),S=B3(),p=Z?A3(Z,S).map((U1)=>q8.get(U1.id)):w2,B1=Z?[]:C1().map((U1)=>q8.get(U1)).filter(Boolean);if(!M2.hidden)M2.hidden=!Z&&!B1.length;if((Z||B1.length)&&document.activeElement===n2){M2.replaceChildren();let U1=new Map;if(!Z)U1.set("最近",B1);for(let S1 of Z?p.slice(0,8):[]){let k1=P.get(S1.value)?.campus==="thu"?"thu":"pku",S2=b8.get(S1).label,v2=k1===S.campus||S2.includes(f1[k1])?S2:S2+" · "+f1[k1];if(!U1.has(v2))U1.set(v2,[]);U1.get(v2).push(S1)}for(let[S1,k1]of U1){let S2=document.createElement("div");S2.className="match-section",S2.setAttribute("role","presentation"),S2.textContent=S1,M2.append(S2);for(let v2 of k1){let G2=document.createElement("button");G2.type="button",G2.title=v2.textContent,G2.setAttribute("aria-label",v2.textContent+"，"+S1);let U2=document.createElement("i"),K2=document.createElement("span"),$8=document.createElement("b");U2.className="match-glyph",U2.setAttribute("aria-hidden","true"),U2.innerHTML=y0(v2.textContent,b8.get(v2).label),$8.textContent=v2.textContent,K2.append($8),G2.append(U2,K2),G2.onclick=()=>p8(v2),M2.append(G2)}}if(Z&&!p.length){let S1=document.createElement("p");S1.textContent="没有匹配的地点",M2.append(S1)}if(!W2.matches){let S1=n2.closest(".location");M2.style.top=S1.offsetTop+S1.offsetHeight+8+"px",M2.style.left=S1.offsetLeft+"px",M2.style.width=Math.max(S1.offsetWidth,340)+"px"}M2.hidden=!1}if(!W2.matches||s2){if(Z||s2){for(let U1 of o1.values())U1.replaceChildren();for(let U1 of W2.matches?w2:p)b8.get(U1).append(U1)}s2=!!Z&&!W2.matches,L.options[0].textContent=Z&&!p.length?"没有匹配的地点":"浏览校园",L.value=s2?"":F}return p[0]}function J3(){if(W2.matches&&document.activeElement===n2)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",J3),n2.onfocus=()=>{J3(),v8()},n2.oninput=v8,n2.onkeydown=(Z)=>{if(Z.isComposing)return;if(Z.key==="Enter")p8(v8()),Z.preventDefault();if(Z.key==="ArrowDown"&&!M2.hidden)Z.preventDefault(),M2.querySelector("button")?.focus();if(Z.key==="Escape")M2.hidden=!0,n2.blur()};let C0=(Z)=>{if(!M2.contains(Z.relatedTarget)&&Z.relatedTarget!==n2)M2.hidden=!0};n2.addEventListener("focusout",C0),M2.addEventListener("focusout",C0),M2.onkeydown=(Z)=>{if(Z.key==="Escape"){n2.focus(),M2.hidden=!0;return}if(Z.key==="ArrowDown"||Z.key==="ArrowUp"){Z.preventDefault();let S=[...M2.querySelectorAll("button")],p=S.indexOf(Z.target);(Z.key==="ArrowDown"?S[p+1]:S[p-1]||n2)?.focus()}},W2.addEventListener("change",()=>{M2.hidden=!0,v8()});let a8=null;U.addEventListener("pointerdown",(Z)=>{a8=Z.isPrimary&&Z.button===0&&!Z.shiftKey?[Z.clientX,Z.clientY]:null}),U.addEventListener("pointercancel",()=>a8=null),U.addEventListener("pointermove",(Z)=>{if(a8&&Math.hypot(a8[0]-Z.clientX,a8[1]-Z.clientY)>4)a8=null});function q0(Z,S){if(!f||!p1.visible)return;let p=U.getBoundingClientRect();k.set((Z-p.left)/p.width*2-1,1-(S-p.top)/p.height*2),O.setFromCamera(k,D1);let B1=[V.pick(O),T.pick(O),I.pick(O)].filter(Boolean).sort((U1,S1)=>U1.distance-S1.distance)[0];if(B1)K1(B1.id)}U.addEventListener("pointerup",(Z)=>{if(a8)q0(Z.clientX,Z.clientY);a8=null});let V6=x0(U,{read:()=>({x:g.target.x,z:g.target.z,heading:M(g.getAzimuthalAngle()),pitch:90-M(g.getPolarAngle()),span:s1()}),apply:(Z)=>D2(new n1.Vector3(Z.x,g.target.y,Z.z),Z.heading,Z.pitch,Z.span),limits:()=>({min:200/g.maxZoom,max:200/g.minZoom}),fixed:()=>j,start:()=>g.dispatchEvent({type:"start"}),end:()=>g.dispatchEvent({type:"end"}),pick:q0});return window.addEventListener("keydown",(Z)=>{if(!A()||Z.target.closest?.("select,input,a,button")||Z.ctrlKey||Z.metaKey)return;switch(Z.key){case"ArrowLeft":e1(-10);break;case"ArrowRight":e1(10);break;case"ArrowUp":e1(0,5);break;case"ArrowDown":e1(0,-5);break;case"+":case"=":y1(1.25);break;case"-":y1(0.8);break;case"Home":C2();break;default:return}Z.preventDefault()}),U.addEventListener("webglcontextlost",(Z)=>{Z.preventDefault(),Y2.lose()}),U.addEventListener("webglcontextrestored",()=>Y2.restore()),{resume(Z){let S=new URLSearchParams(location.search).get("pixel")==="1",p=S&&new URLSearchParams(location.search).get("panel")==="weather"&&(!Z1||Z);j=S,g.enableRotate=!j,$.classList.toggle("fixed-projection",j),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",j);for(let U1 of $.querySelectorAll("nav a"))if(U1.dataset.resume===(j?"pixel":"orbit"))U1.setAttribute("aria-current","page");else U1.removeAttribute("aria-current");if(j)e(!1);else e(K("rotate-mode").getAttribute("aria-pressed")==="true");if(K("north").disabled=j,j)document.title="云上校园 · 等距模式";if(A1.resume(),R(),D8(),!Z1)D2(new n1.Vector3,40,34,320),Z1=!0,Z=!0;if(Z)V8();if(L8(),p&&K("env-panel").hidden)K("env-button").click();N2(),Z8(),I1()},suspend(){if(V6.cancel(),A1.suspend(),W1.release(),B2.release(),clearTimeout(p2),H2=!1,$.classList.remove("manipulating"),I?.motion(!1),V?.motion(!1),T?.motion(!1),j1.motion?.(!1),A1.motion(!1),clearTimeout(Y),clearTimeout(v1),v1=0,cancelAnimationFrame(b1),b1=0,I2(!1),K("env-button").getAttribute("aria-expanded")==="true")K("env-button").click()},flush:N2}}export{x9 as mountOrbit};
