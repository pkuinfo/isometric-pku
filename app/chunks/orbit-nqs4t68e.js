import{a as Z3,b as A5,c as Q7,d as Y7,e as V7,f as H7,g as B7,h as N7,i as W7,j as M7}from"./app-2qn521mt.js";import{oa as B0,pa as j8,qa as n2,ra as K7,sa as X7,ta as J5}from"./app-tf6e3xkm.js";import{Aa as R0,ua as T0,va as $6,wa as m3,xa as _3,za as I3}from"./app-z8pzm6j6.js";import{Oa as e3,Pa as K3,Qa as Z8,Ra as f2,Sa as $7,Ta as o3,Ua as O8,Va as J7,Wa as Z7,Ya as $0}from"./app-8j0tbs56.js";import{tc as V1}from"./app-7sfhqjbv.js";function D5($,J){let X=J.info.offsets[$.id]??J.height($.origin[0],$.origin[2]),[N,U,Q,H,Y,W]=$.bounds;if((H-N)*(W-Q)<30&&Y-U<8){let D=[0,0.5,1].flatMap((K)=>[0,0.5,1].map((I)=>J.height(N+(H-N)*K,Q+(W-Q)*I))),F=U+X-Math.max(...D);if(F>0.15)X-=F}return X}function I5($,J,X,N,U){let Q=X.heading*Math.PI/180,H=X.span/U,Y=($-N/2)*H,W=(J-U/2)*H/Math.sin(X.pitch*Math.PI/180);return[Y*Math.cos(Q)+W*Math.sin(Q),W*Math.cos(Q)-Y*Math.sin(Q)]}function _5([$,J]){let X=J.x-$.x,N=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(X,N)),angle:Math.atan2(N,X)}}function O7($,J,X){if(X)return"transform";let[N,U]=J.map((Y,W)=>({x:Y.x-$[W].x,y:Y.y-$[W].y})),Q=Math.hypot(N.x+U.x,N.y+U.y)/2,H=Math.hypot(N.x-U.x,N.y-U.y)/2;if(Q>=5&&Q>H*1.4&&N.x*U.x+N.y*U.y>0)return"orbit";if(H>=5)return"transform";return null}function F7($,J,X,N,U,Q,H,Y){let W={...$},D=J[0],F=X[0];if(X.length===2){if(D=_5(J),F=_5(X),N==="orbit")return W.heading-=(F.x-D.x)*0.3,W.pitch=Math.max(20,Math.min(65,$.pitch-(F.y-D.y)*0.22)),W;W.span=Math.min(Y.max,Math.max(Y.min,$.span*D.distance/F.distance));let B=F.angle-D.angle;if(!U)W.heading+=Math.atan2(Math.sin(B),Math.cos(B))*180/Math.PI}let K=I5(D.x,D.y,$,Q,H),I=I5(F.x,F.y,W,Q,H);return W.x+=K[0]-I[0],W.z+=K[1]-I[1],W}function O5($,{read:J,apply:X,limits:N,fixed:U,start:Q,end:H,pick:Y}){let W=new Map,D=[],F=[],K=null,I=null,B=0,M=()=>Array.from(W.values());function q(){if(cancelAnimationFrame(B),B=0,!W.size||W.size>2)return;let A=M();if(A.every((j,p)=>j.x===D[p].x&&j.y===D[p].y))return;if(A.length===2){let j=O7(F,A,U());if(j)K=j,F=A;if(!K)return}if(A.length===1&&I)return;X(F7(J(),D,A,K,U(),$.clientWidth,$.clientHeight,N())),D=A}function E(){D=M(),F=D,K=null}function k(A){let j=$.getBoundingClientRect();return{x:A.clientX-j.left,y:A.clientY-j.top}}function O(A){if(A.pointerType!=="touch")return;A.stopImmediatePropagation(),q();let j=k(A);if(I=W.size===0?j:null,!W.size)Q();W.set(A.pointerId,j),$.setPointerCapture(A.pointerId),E()}function L(A){if(!W.has(A.pointerId))return;A.stopImmediatePropagation();let j=k(A);if(I&&Math.hypot(I.x-j.x,I.y-j.y)>4)I=null;if(W.set(A.pointerId,j),!B)B=requestAnimationFrame(q)}function w(A){if(!W.has(A.pointerId))return;if(A.stopImmediatePropagation(),A.type==="pointerup")L(A);else I=null;if(q(),W.delete(A.pointerId),E(),!W.size){if(H(),I)Y(A.clientX,A.clientY)}I=null}function R(){cancelAnimationFrame(B),B=0,I=null;let A=[...W.keys()];W.clear(),E();for(let j of A)if($.hasPointerCapture(j))$.releasePointerCapture(j);if(A.length)H()}for(let[A,j]of Object.entries({pointerdown:O,pointermove:L,pointerup:w,pointercancel:w,lostpointercapture:w}))$.addEventListener(A,j,!0);return window.addEventListener("blur",R),{cancel:R}}import*as e2 from"three";var U3=[-2700,-4200,4400,2400];import*as m2 from"three";var w1={envSun:{value:new m2.Vector3(0,1,0)},envBeam:{value:new m2.Vector3(1,1,1)},envSky:{value:new m2.Vector3(0.7,0.7,0.7)},envGround:{value:new m2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new m2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLandMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new m2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new m2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new m2.Vector4},envPhenology:{value:new m2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new m2.Vector3},envGlow:{value:new m2.Vector3},envFocus:{value:new m2.Vector3},envEye:{value:new m2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new m2.Matrix4},envNearInfo:{value:new m2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new m2.Matrix4},envTopInfo:{value:new m2.Vector4(640,200,0,0)},envHeightMask:{value:0}},E7=[0.085,0.16,0.33],P7=[0.05,0.06,0.07];function I0($,J){let X=Math.max($,-3),N=1/(Math.sin(X*Math.PI/180)+0.15*Math.pow(X+3.885,-1.253));return E7.map((U,Q)=>Math.exp(-(U+P7[Q]*(1+4*J))*N))}var F5=($,J,X)=>{return $=Math.min(1,Math.max(0,($-J)/(X-J))),$*$*(3-2*$)},_0=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function O0({alt:$,cloud:J,rain:X,snow:N,haze:U,day:Q,twilight:H,daylight:Y}){let W=(u,S)=>Math.exp(-(((Q-u)/S)**2)),D=W(205,60),F=W(15,50)+W(365,50),K=0.08+0.1*D-0.03*F+0.6*U+0.15*X,I=I0(60,K),B=I0(Math.max($,-1),K).map((u,S)=>(u/I[S])**0.6),M=I0(Math.max($,6),K).map((u,S)=>(u/I[S])**0.6),q=_0(M),E=[1.42,0.88,0.47],k=1-F5($,-1,7),O=M.map((u,S)=>u/q*(1-k)+E[S]*k),L=F5($,-1,0.6),w=Math.max(_0(B),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),R=0.92+0.06*Y,A=O.map((u)=>R*u*w*L*(1-J*0.94)),j=J*H*(0.3+0.08*Y-0.07*X+0.06*N),p=(0.72-0.14*Y*(1-J))*(1-J)+J,b=[(0.46+0.1*H+0.3*Y)*p+j,(0.55+0.09*H+0.255*Y)*p+j*0.97,(0.69+0.03*H+0.22*Y)*p+j*0.9],a=_0(b),G1=Math.min(1,K*0.9+U*0.6);b=b.map((u,S)=>u*(1-G1)+a*[1.03,1,0.96][S]*G1);let N1=b.map((u,S)=>u*[0.7,0.66,0.56][S]+A[S]*0.16*[1,0.96,0.88][S]);return{beam:A,sky:b,ground:N1}}function L5($,J,X){let N=null,U=0,Q=new m2.OrthographicCamera;Q.layers.set(2);let H=new m2.Color(16777215);return{render(Y,W,D,F){if(U!==D)N?.dispose(),N=new m2.WebGLRenderTarget(D,D,{minFilter:m2.NearestFilter,magFilter:m2.NearestFilter,generateMipmaps:!1}),U=D;let K=new m2.Box3().setFromPoints(W),I=K.getCenter(new m2.Vector3);Q.position.set(I.x,K.max.y+10,I.z),Q.up.set(0,0,-1),Q.lookAt(I.x,K.min.y,I.z),Q.updateMatrixWorld();let B=Math.max(K.max.x-K.min.x,K.max.z-K.min.z);Object.assign(Q,{left:-B/2,right:B/2,top:B/2,bottom:-B/2,near:1,far:K.max.y-K.min.y+20}),Q.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),J.envTopInfo.value.set(B,Q.far-Q.near,0,0);let{background:M,overrideMaterial:q}=Y,E=$.getRenderTarget();Y.background=H,Y.overrideMaterial=X;let k=(O)=>{$.setRenderTarget(O),$.render(Y,Q)};if(F)F(N,k);else k(N);$.setRenderTarget(E),Y.overrideMaterial=q,Y.background=M,J.envTop.value=N.texture},dispose(){N?.dispose(),J.envTop.value=null}}}var B8=`
#include <packing>
uniform sampler2D envShadow,envLampMap,envCityMap,envLandMap,envTop;
// City map (4 m texels close up): cubic B-spline in four bilinear taps. Read bilinearly, its road,
// campus and land masks drew 45° chamfered stair steps one texel wide wherever a mask edge runs
// across the grid (燕东园 at 60 m and 315 m, r60); the B-spline gives smooth, round contours.
// Mip selection keeps the plain derivatives of uv, so far views read the same.
vec3 citySample(vec3 p){
  vec2 uv=(p.xz-vec2(${Z3[0]}.0,${Z3[1]}.0))/vec2(${Z3[2]-Z3[0]}.0,${Z3[3]-Z3[1]}.0);
  vec2 size=vec2(textureSize(envCityMap,0)),st=uv*size-.5,i=floor(st),f=st-i,f2=f*f,f3=f2*f;
  vec2 w0=(1.-3.*f+3.*f2-f3)/6.,w1=(4.-6.*f2+3.*f3)/6.,w2=(1.+3.*f+3.*f2-3.*f3)/6.,w3=f3/6.;
  vec2 g0=w0+w1,g1=w2+w3,h0=(i-.5+w1/g0)/size,h1=(i+1.5+w3/g1)/size;
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  return g0.y*(g0.x*textureGrad(envCityMap,vec2(h0.x,h0.y),dx,dy).rgb+g1.x*textureGrad(envCityMap,vec2(h1.x,h0.y),dx,dy).rgb)
        +g1.y*(g0.x*textureGrad(envCityMap,vec2(h0.x,h1.y),dx,dy).rgb+g1.x*textureGrad(envCityMap,vec2(h1.x,h1.y),dx,dy).rgb);
}
uniform float envSpan,envDark;
// The city around the campuses recedes: no buildings, trees or park paths stand off the campus
// ground, only the roads (orbit-city-streets.js draws them as asphalt from their centrelines, at
// full strength at any distance). The ground under them is calm and low in contrast: beside the
// campus a neutral pavement grey lit to the campus granite's tone, so the ground's edge shows no
// step (reviewer U8), with park land a muted grey-green and water a grey blue; from the campus
// ground's edge outward it fades smoothly into the plain far plane (CITY_PALE: a light neutral grey
// one step above the city ground, so by day the campus sits in no darker ring and no white field,
// and the asphalt stays the darkest tone out there), gone at about 420 m. city-land.webp (4 m, read with the same B-spline as the city map, so its
// edges are smooth curves at any zoom) holds park land (r), water (g) and that fade (b: 1 on the
// campus edge, 0 far out; tools/detail/ground_extent.py city_fade, a function of the distance to
// the campus ground and nothing else). Water keeps a pale outline of itself far out (万泉河 and
// 圆明园's lakes orient the map), parks dissolve with the ground. Same ink at every zoom: nothing
// may change colour with the view span.
const vec3 CITY_PALE=vec3(.53,.53,.522),CITY_GROUND=vec3(.475,.47,.455),CITY_PARK=vec3(.47,.52,.43);
const vec3 CITY_LAKE=vec3(.45,.55,.60),CITY_LAKE_FAR=vec3(.50,.59,.63);
// After dark the far plane is not pale but a shade under the campus ground's tone: under the night
// skylight the pale ink came out the brightest field of the frame, a lit fog around a dark campus.
const vec3 CITY_NIGHT=vec3(.40,.40,.395),CITY_LAKE_NIGHT=vec3(.36,.43,.47);
// How much of a park's green shows beside the campus (it was .92 while the city was drawn in full).
#define CITY_PARK_SHARE .62
vec3 landSample(vec3 p){
  vec2 span=vec2(${U3[2]-U3[0]}.0,${U3[3]-U3[1]}.0);
  vec2 uv=(p.xz-vec2(${U3[0]}.0,${U3[1]}.0))/span;
  if(any(lessThan(uv,vec2(0.))) || any(greaterThan(uv,vec2(1.))))return vec3(0.);
  vec2 size=vec2(textureSize(envLandMap,0)),st=uv*size-.5,i=floor(st),f=st-i,f2=f*f,f3=f2*f;
  vec2 w0=(1.-3.*f+3.*f2-f3)/6.,w1=(4.-6.*f2+3.*f3)/6.,w2=(1.+3.*f+3.*f2-3.*f3)/6.,w3=f3/6.;
  vec2 g0=w0+w1,g1=w2+w3,h0=(i-.5+w1/g0)/size,h1=(i+1.5+w3/g1)/size;
  // Level 0 always: far and grazing views picked a coarser mip, whose 8–16 m texels drew the lake
  // and park edges soft and stepped (reviewer X7); the half-coverage contour is anti-aliased by
  // its own fwidth in cityInk, so the full-resolution field is sharp at every zoom.
  vec3 land=g0.y*(g0.x*textureLod(envLandMap,vec2(h0.x,h0.y),0.).rgb+g1.x*textureLod(envLandMap,vec2(h1.x,h0.y),0.).rgb)
        +g1.y*(g0.x*textureLod(envLandMap,vec2(h0.x,h1.y),0.).rgb+g1.x*textureLod(envLandMap,vec2(h1.x,h1.y),0.).rgb);
  // The raster ends at the region's border: park and water thin out over the last 400 m, so no
  // lake is cut by a straight line there.
  vec2 border=min(uv,1.-uv)*span;
  land.rg*=smoothstep(0.,400.,min(border.x,border.y));
  return land;
}
vec3 landInk(vec3 land,vec3 p){
  // Park and water edges at the half-coverage contour of the smooth field, anti-aliased over a
  // pixel: a crisp curved edge close up instead of a 20 m blur, the same coverage far away.
  vec2 aa=max(fwidth(land.rg)*.7,vec2(.04));
  // A shore line just inside the water (reviewer X7): ~1.5 m, never under a pixel, a shade deeper,
  // so the lakes keep a crisp outline against the haze at every zoom as the campus banks do.
  float shore=1.-smoothstep(.5+aa.y,.5+max(aa.y*3.,fwidth(land.g)/max(length(fwidth(p.xz)),1e-3)*1.5),land.g);
  land.rg=smoothstep(.5-aa,.5+aa,land.rg);
  // The far plane turns to its night tone early in dusk (done by the time the lamps are a third
  // on): halfway, the pale ink under the blue-hour sky matched the roads' tone and they sank into it.
  float night=smoothstep(0.,.3,envDark);
  vec3 ground=mix(mix(CITY_PALE,CITY_NIGHT,night),mix(CITY_GROUND,CITY_PARK,land.r*CITY_PARK_SHARE),land.b);
  return mix(ground,mix(mix(CITY_LAKE_FAR,CITY_LAKE_NIGHT,night),CITY_LAKE,land.b)*(1.-.12*shore*land.b),land.g*.92);
}
vec3 cityInk(vec3 c,vec3 p,bool roads){return landInk(landSample(p),p);}
// Inside the campus the city map's open ground is paving, not the cream city plane: road ink
// over a warm granite grey (lit ≈ #A29E96; photographed paving #9C9A94, dry asphalt #8E8B84).
// The granite tone holds at every view span: the overview used to blend the campus ground back
// to the map's light cream between 250 m and 700 m extent, so the far view read pale and the
// ground changed colour while zooming. groundNear() stays for its callers and is now constant.
float groundNear(){return 1.;}
vec3 campusInk(vec3 c,bool roads){
  return mix(vec3(.475,.47,.455),vec3(.40,.41,.39),roads?c.r*(.50+.50*c.g):0.);
}
uniform mat4 envShadowMatrix,envTopMatrix;
uniform vec4 envWeather,envPhenology,envLampBounds,envTopInfo;
uniform vec3 envSun,envBeam,envSky,envGround,envHaze,envGlow,envFocus,envEye;
uniform float envShadowOn,envMapSize,envPhysical,envTier,envAO,envHeightMask;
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
// The cap keeps contact shadows attached; the low tier without a near map (phones) has metre-wide
// texels in wide views, where the cap itself let the hatch back in.
vec3 shadowLift(vec3 n){return n*min(1.5*envShadowTexel,envTier<.5 && envNearInfo.z<.5?2.4:.8);}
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
  // walls look outward either side of their normal, ground looks along two fixed diagonals.
  vec2 face=n.xz,side=.5*vec2(-face.y,face.x);bool wall=abs(n.y)<.5;
  vec2 d0=wall?normalize(face+side):vec2(.71,.71),d1=wall?normalize(face-side):vec2(-.71,-.71);
  // The map looks down with north up: its v runs against world z. Without the flip a south or north
  // wall tapped into its own building, found its own roof overhead and lost up to 70 % of its
  // skylight (sunlit fronts a third darker at 70 m than at 600 m, where envAO has faded out).
  // A wall's taps also clear the texel its own roof edge may fill (2.5 m in the widest region).
  vec2 toMap=vec2(1.,-1.)/envTopInfo.x;float clear=wall?1.2*envTopInfo.x/float(textureSize(envTop,0).x):0.;
  float far0=unpackRGBAToDepth(texture2D(envTop,uv.xy+d0*max(1.5,clear)*toMap));
  float far1=unpackRGBAToDepth(texture2D(envTop,uv.xy+d1*max(3.,clear)*toMap));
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
  // No broad tone field: a ±5 % value noise at ~5 m plus ±2.5 % world-aligned 21 m squares drew
  // soft dark clouds over every carriageway, car park and plaza, and hard 21 m steps where ribbons
  // overlap (reviewer W8 at 成府路 / 中关村东路, V15 seams on 北四环). Aerial photos show even asphalt.
  return base*(1.+aggregate);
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
// Night balance (n1). The skylight is a long exposure now (orbit-environment.js NIGHT_SKY), so
// the artificial light is an accent on a readable ground, not the only thing on a black one:
// a lamp pool adds at most ≈ .45 to the red channel (it was ≈ 1.4 in the overview, a white
// blob), with a small lift in wide views where the mipmapped map averages each pool away.
// NIGHT_MOON: how much the up- and moonward-facing surfaces gain over those turned away, the
// only modelling the night has (no shadow map without the sun).
#define NIGHT_MOON .42
vec3 lampLight(float light){
  float spread=1.+.3*smoothstep(250.,1200.,envSpan);
  return vec3(.30,.20,.09)*light*spread+vec3(.15,.12,.07)*light*light;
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
// Sky above, sunlit ground below, for every tier. Masonry walls also see the sunlit ground and
// neighbouring facades; display-space photos of shaded 青砖 and brick hold ~0.6 of the sunlit value,
// so vertical faces get extra fill. Foliage passes fill 0: its shaded flanks should stay deep.
vec3 ambientLight(vec3 normal,float fill){
  return mix(envGround,envSky,.5+.5*normal.y)*(1.+fill*(1.-abs(normal.y))*(1.-envDark));
}
// Low tier: ambient and sun as on the other tiers, four shadow taps, snow, wet darkening, lamps,
// haze — no occlusion, specular, sheen or tone curve. (Its ambient was the sky alone at .80 on
// walls, without ground bounce or fill: shaded walls held .65 of the high tier's light and sunlit
// ones .8, so whole campuses read as dark blue-grey blocks; roofs were right.)
vec3 lowTierLight(vec3 ink,vec3 p,vec3 normal,float snowCover,float wet,float pools,float fill){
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
  vec3 illumination=ambientLight(normal,fill)+warmSky(normal)+envBeam*sun*(sun>0.?lightAt(p+shadowLift(normal)):1.);
  illumination+=envSky*envWeather.y*wet*smoothstep(.55,1.,slope)*.16;
  float skyFace=.5+.5*dot(normal,vec3(-.56,.65,.51));
  illumination+=envSky*(skyFace-.45)*(.10*envWeather.x+NIGHT_MOON*envDark);
  vec3 color=ink*illumination+envDark*(.22+.78*skyFace)*vec3(.074,.093,.122);
  color+=vec3(.042,.055,.066)*envWeather.y*wet*(.25+.75*slope);
  if(envDark>.01 && pools>0.){
    color+=lampLight(lampPool(p))*envDark*pools*(.72+.28*wet);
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
  if(envTier<.5)return lowTierLight(ink,p,normal,snowCover,wet,pools,fill);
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
  vec3 ambient=(ambientLight(normal,fill)+warmSky(normal))*ao;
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
  illumination+=envSky*(skyFace-.45)*(.10*envWeather.x+NIGHT_MOON*envDark);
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
    vec3 artificial=lampLight(lampPool(p));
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
  vec3 land=landSample(p),ink=landInk(land,p);
  // Lamp pools reach the plane only beside the campus (the edge streets' lamps), fading with the
  // ground: farther out the night city is the roads' own street-light tone, with no glow fields.
  // Beside the campus the plane is lit exactly as the campus granite is (orbit-geography.js: same
  // ink, occlusion, gloss and snow), easing into the matte far plane with the fade. Matched by an
  // ink offset instead, the two agreed at 10:00 only: at 13:00 the granite's sun gloss and sky
  // occlusion left a 5-level step, a faint arc along the ground's edge (reviewer U8, 四通桥).
  vec3 lit=surfaceLightFill(ink,p,vec3(0.,1.,0.),mix(.35,.78,land.b),.65,land.b*land.b,.80,.02*land.b,.30*land.b,land.b>0.);
  // The plane stands in for blocks it does not model. Under a low sun the street canyons fall
  // into shade (less open sky) and the walls turned to the sun catch the warm beam: a flat
  // plane under that light came out a neutral mauve-grey at 17:16 where photos of the city
  // read warm. Zero from ~33° up (noon unchanged) and once the disc is down (blue hour, night).
  float low=(1.-smoothstep(.15,.55,envSun.y))*smoothstep(-.02,.04,envSun.y)*(1.-envDark);
  if(low>0.)lit+=ink*low*(1.-land.b)*(envBeam*.15-envSky*.17*(1.-envWeather.x));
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
`;var A7=40;function E5($,J,X){let N=new e2.Scene,U=new e2.Camera,Q=new e2.Frustum,H=new e2.Matrix4,Y=J.map(([L,w])=>new e2.Box3(new e2.Vector3(L,-12,w),new e2.Vector3(L+64,20,w+64))),W=matchMedia("(prefers-reduced-motion: reduce)"),D={...w1,frame:{value:null},crop:{value:new e2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new e2.Matrix4},upUV:{value:new e2.Vector2},ceiling:{value:1},texel:{value:new e2.Vector2(1,1)}},F=new e2.Vector4,K=new e2.ShaderMaterial({uniforms:D,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),I=new e2.Mesh(new e2.PlaneGeometry(2,2),K);I.frustumCulled=!1,N.add(I);let B,M;function q(){clearTimeout(B),cancelAnimationFrame(M)}function E(){if(document.hidden||!D.frame.value)return;if(D.seconds.value=performance.now()/1000,$.render(N,U),D.waves.value>0&&!W.matches)B=setTimeout(()=>{M=requestAnimationFrame(E)},40)}function k(L){return L.updateMatrixWorld(),Q.setFromProjectionMatrix(H.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse)),Y.some((w)=>Q.intersectsBox(w))}function O(){if(q(),!document.hidden)X()}return W.addEventListener("change",O),document.addEventListener("visibilitychange",O),{reach(L){return L.updateMatrixWorld(),F.set(0,1,0,0).applyMatrix4(L.matrixWorldInverse),2*A7*Math.abs(F.y)},eligible(L){return!W.matches&&!document.hidden&&k(L)},present(L,w,R){q(),D.frame.value=w.texture,D.crop.value.copy(w.crop),D.ceiling.value=w.ceiling??1;let A=w.texture.image;if(A?.width)D.texel.value.set(1/A.width,1/A.height);D.waves.value=R,D.toWorld.value.multiplyMatrices(L.matrixWorld,L.projectionMatrixInverse),F.set(0,1,0,0).applyMatrix4(L.matrixWorldInverse).applyMatrix4(L.projectionMatrix),D.upUV.value.set(F.x*0.5,F.y*0.5),E()},stop:q,release(){q(),D.frame.value=null}}}var v8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",C7={gate:v8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:v8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:v8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:v8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:v8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:v8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:v8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:v8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:v8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:v8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:v8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:v8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:v8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},q7=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function T7($="",J=""){for(let X of[$,J])for(let[N,U]of q7)if(U.test(X))return N;return"pin"}function P5($,J){return C7[T7($,J)]}function C5($,J,X){let[N,U,Q,H]=A5.bounds,Y=360,W=J.getAzimuthalAngle(),D=J.getPolarAngle(),F=Math.sin(W),K=Math.cos(W),I=Math.max(0.1,Math.cos(D)),B=Math.sin(D)/I,M=($.right-$.left)/($.top-$.bottom),q=M*Math.abs(K)+Math.abs(F)/I,E=M*Math.abs(F)+Math.abs(K)/I,k=Math.min((Q-N-720)/q,(H-U-720)/E),O=Math.min(($.top-$.bottom)/$.zoom,k),L=J.target,w=(u,S,x)=>Math.max(S,Math.min(x,u));L.y=w(L.y,-10,100);let R=O*q/2,A=O*E/2,j=L.y*B*F,p=L.y*B*K;L.x=w(L.x,Math.max(X[0],N+360+R+j),Math.min(X[2],Q-360-R+j)),L.z=w(L.z,Math.max(X[1],U+360+A+p),Math.min(X[3],H-360-A+p));let b=O*0.65*B+500,a=Math.max(3600,b+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(a).add(L);let G1=($.top-$.bottom)/O,N1=a+b+400;if(Math.abs($.zoom-G1)>0.0000000001||Math.abs($.far-N1)>0.001)$.zoom=G1,$.far=N1,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as A8 from"three";function q5($){let J=new A8.OrthographicCamera,X=new A8.Matrix4,N=new A8.Matrix4,U=new A8.Vector2,Q=new A8.Vector4,H={texture:null,crop:Q,drawn:!1,ceiling:1},Y=new Map,W=null,D="",F=!1,K=!1,I=!1,B=[0,0,0,0],M=[],q=new A8.Vector3;function E(O,L){let w=1/0,R=1/0,A=-1/0,j=-1/0;for(let p of M)for(let b=0;b<8;b++){q.set(b&1?p.max.x:p.min.x,b&2?p.max.y:p.min.y,b&4?p.max.z:p.min.z).applyMatrix4(N);let a=(q.x+1)/2*O,G1=(q.y+1)/2*L;w=Math.min(w,a),R=Math.min(R,G1),A=Math.max(A,a),j=Math.max(j,G1)}return w=Math.max(B[0],Math.floor(w)-2),R=Math.max(B[1],Math.floor(R)-2),A=Math.min(B[2],Math.ceil(A)+2),j=Math.min(B[3],Math.ceil(j)+2),A>w&&j>R?[w,R,A-w,j-R]:null}function k(O){X.copy(N).multiply(O.matrixWorld).multiply(O.projectionMatrixInverse);let L=X.elements;Q.set(L[0],L[5],(1+L[12]-L[0])/2,(1+L[13]-L[5])/2)}return{get damageDraw(){return Boolean(H.damageDraw)},invalidate(){F=!1,M.length=0},damage(O){if(!F)return;for(let L of O)M.push(L.clone())},get scissored(){return F&&I},fill(){if(!F||!I)return!1;return F=!1,K=!1,!0},release(){for(let O of Y.values())O.dispose();Y.clear(),W=null,D="",H.texture=null,F=!1},capture(O,L,w=1,R=4,A=0,j=!1){if(O.updateMatrixWorld(),$.getDrawingBufferSize(U),w<1)U.set(Math.max(1,Math.round(U.x*w)),Math.max(1,Math.round(U.y*w)));R=Math.min(R,$.capabilities.maxSamples);let p=w+"/"+R;if(p!==D)D=p,F=!1,W=Y.get(D)||null;H.drawn=!1;let b=0.87,a=Math.ceil(U.y*(1/b-1)/2),G1=A||j?Math.ceil(U.y*0.75):0,N1=(O.top-O.bottom)/O.zoom/U.y,u=A?Math.min(a+G1,Math.max(a,Math.ceil(A/N1))):0,S=U.x+2*Math.ceil(U.x*(1/b-1)/2),x=U.y+2*a+G1;if(!W){W=new A8.WebGLRenderTarget(S,x,{minFilter:A8.LinearFilter,magFilter:A8.LinearFilter,generateMipmaps:!1,samples:R}),Y.set(D,W);for(let[h,Q1]of Y)if(Y.size>2&&Q1!==W)Q1.dispose(),Y.delete(h)}else if(W.width!==S||W.height!==x)W.setSize(S,x),F=!1;if(F)k(O);if(F)Q.z=Math.round(Q.z*S)/S,Q.w=Math.round(Q.w*x)/x;let Z1=Q.z*S,s=Q.w*x,_1=Z1+Q.x*S,D1=Math.min(x,s+Q.y*x+u),Y1=16,j1=!F||J.quaternion.angleTo(O.quaternion)>0.000001||Math.abs(Q.x*S/U.x-1)>0.00001||Math.abs(Q.y*x/U.y-1)>0.00001;if(j1||Z1<B[0]+(A&&B[0]>0?Y1:0)-0.001||s<B[1]-0.001||_1>B[2]-(A&&B[2]<S?Y1:0)+0.001||D1>B[3]+0.001||s+Q.y*x>B[3]+0.001){J.copy(O),J.left*=S/U.x,J.right*=S/U.x;let h=O.top+O.bottom+G1*(O.top-O.bottom)/U.y/O.zoom,Q1=(O.top-O.bottom)*(U.y+2*a+G1)/U.y/2;J.top=h/2+Q1,J.bottom=h/2-Q1,J.updateProjectionMatrix(),J.updateMatrixWorld(),N.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let z1=(S-U.x)/2,k1=K&&j1;I=k1;let P1=A?Math.min(x,2*a+U.y+u):x-G1;if(k1)B.splice(0,4,Math.max(0,z1-(A?Y1:0)),a,Math.min(S,z1+U.x+(A?Y1:0)),A?P1:a+U.y);else B.splice(0,4,0,0,S,P1);let B2=$.getRenderTarget();W.scissor.set(B[0],B[1],B[2]-B[0],B[3]-B[1]),W.scissorTest=k1,$.setRenderTarget(W);try{L(J)}finally{W.scissorTest=!1,W.scissor.set(0,0,S,x),$.setRenderTarget(B2)}F=!0,H.drawn=!0,M.length=0,k(O),K=!0}else if(M.length){let h=E(S,x);if(M.length=0,h){let Q1=$.getRenderTarget();W.scissor.set(...h),W.scissorTest=!0,$.setRenderTarget(W),H.damageDraw=!0;try{L(J)}finally{H.damageDraw=!1,W.scissorTest=!1,W.scissor.set(0,0,S,x),$.setRenderTarget(Q1)}H.drawn=!0}K=!1}else K=!1;return H.texture=W.texture,H.ceiling=B[3]/x,H}}}function T5($,J=1){let X=[];return{push(){if(typeof $.fenceSync!=="function"||$.isContextLost())return;let N=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);if(N)X.push({sync:N,at:performance.now()}),$.flush()},full(){if($.isContextLost())X.length=0;while(X.length){let{sync:N,at:U}=X[0];if($.getSyncParameter(N,$.SYNC_STATUS)!==$.SIGNALED&&performance.now()-U<5000)break;$.deleteSync(N),X.shift()}return X.length>J}}}import*as x2 from"three";import*as x5 from"three";var R5={"art/3d/campus-first.bin.gz":{revision:"fda55b3ee654c899",scale:0.06,sha:"db1303053fd512be",source:"art/3d/catalog.json",triangles:29545},"art/3d/geography-first.webp":{revision:"1b94a17f9c8bd08a",sha:"44e3151bb5a63ef3",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"8612b568710a4b24",sha:"0dd21f9a2eaaec27",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"85965cd9deb3eecf",sha:"381e8d171cccb149",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"f563ee4405538834",sha:"6ce0f7f88e5196db",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"0e355544d0266bf1",sha:"3848968e363a1bb8",source:"art/tsinghua/terrain.dat"}};var E0=250,s3=0,S5=0,F0=0,j5=-1/0,h3=new Set;function z5(){j5=performance.now()}function k5(){let $=performance.now();for(let J of h3)if($-J.seen>2000)h3.delete(J);return h3.size>0}function P0($){if($>250)s3=3,S5=performance.now()+Math.min(30000,Math.max(2000,3*$));else s3=Math.max(0,s3-1)}function A0($){F0=Math.max(F0,performance.now()+$)}var L0=0;try{new PerformanceObserver(($)=>{for(let J of $.getEntries())if(J.duration>=500)L0=Math.max(L0,J.startTime+J.duration+Math.min(20000,4*J.duration))}).observe({type:"longtask"})}catch{}function G3(){let $=performance.now();return s3>0&&$<S5||$<F0||$<L0}function q3($,J,X){if(S7($,J,X)>=X)return h3.delete($),X;return $.seen=performance.now(),h3.add($),$.progress}function S7($,J,X){if($.last===void 0)return $.first=J,$.last=J,$.elapsed=0,$.progress=G3()?X:0;let N=J-$.last;if(N>250||$.first<=j5)return X;return $.elapsed=($.elapsed||0)+Math.min(50,Math.max(0,N)),$.last=J,$.progress=Math.max($.elapsed,Math.max(0,J-$.first)*X/Math.max(1000,X))}function E8($,J){let X=globalThis.campusEarly,N=X?.get($);if(N)return X.delete($),N;return fetch($,J)}function C0($){let J=R5[$]?.revision;return J?$+"?v="+J:$}function T3($){let J=C0($);return globalThis.campusEarly?.has(J)?J:null}function r3(){let $;return{promise:new Promise((X)=>{$=X}),open:$}}var v5=r3(),g5=r3(),f5=r3(),a3=v5.promise,g8=g5.promise,j7=f5.promise;function b5(){g5.open()}var D3=g8.then(()=>a8()),y5=r3(),R3=y5.promise.then(()=>a8());function h5(){y5.open()}function u5(){v5.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function p5(){f5.open()}var a8=()=>j7.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)})),w5=Promise.resolve();function V3($){let J=w5.then(()=>new Promise((X)=>{if(!k5()||document.hidden){setTimeout(X,0);return}z5(),requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(X,0)))})).then($);return w5=J.catch(()=>{}),J}async function z7($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let X=URL.createObjectURL($);try{let N=new Image;return N.src=X,await N.decode(),N}finally{URL.revokeObjectURL(X)}}async function G8($,{priority:J,cache:X,flipY:N=!1}={}){let U={...J&&{priority:J},...X&&{cache:X}},Q=await(J||X?fetch($,U):E8($));if(!Q.ok)throw Error($+" "+Q.status);let H=await z7(await Q.blob(),N),Y=new x5.Texture(H);return Y.flipY=N&&!(globalThis.ImageBitmap&&H instanceof ImageBitmap),Y.needsUpdate=!0,Y}import*as C8 from"three";function u3($,J,X,N){let U=X.reduce((M,q)=>M+q.position.length/3,0),Q=Object.fromEntries(Object.entries(N).map(([M,q])=>[M,new Float32Array(U*q)])),H=Object.fromEntries(Object.entries(Q).map(([M,q])=>[M,new C8.BufferAttribute(q,N[M])])),Y=()=>{let M=new C8.BufferGeometry;for(let[q,E]of Object.entries(H))M.setAttribute(q,E);return M},W=[],D=Q.position,F=new C8.Vector3,K=0;for(let M of X){let q=M.position.length/3;for(let[L,w]of Object.entries(Q))w.set(M[L],K*N[L]);let E=Y();E.setDrawRange(K,q);let k=E.boundingBox=new C8.Box3;for(let L=K;L<K+q;L++)k.expandByPoint(F.fromArray(D,L*3));E.boundingSphere=k.getBoundingSphere(new C8.Sphere);let O=new C8.Mesh(E,J);$.add(O),W.push(O),K+=q}let I=Y();I.boundingBox=W.reduce((M,q)=>M.union(q.geometry.boundingBox),new C8.Box3),I.boundingSphere=I.boundingBox.getBoundingSphere(new C8.Sphere);let B=new C8.Mesh(I,J);return B.visible=!1,$.add(B),{setWide(M){if(B.visible===M)return;B.visible=M;for(let q of W)q.visible=!M}}}var q0=null;function m5($){q0=$}function t8($,J){if(!q0){J();return}let X=!1,N=()=>{if(!X)X=!0,J()};q0($).then(N,N)}var e8=-1,t3=-0.5,c5=2.5;var d5="art/tsinghua/";async function p3($){return n2(d5+$+".json",{options:{cache:"no-cache"},fetcher:E8})}async function l5(){await g8;let[$,J,X]=await Promise.all([n2(d5+"street-mesh.bin.gz",{read:"blob"}),p3("field-lines"),p3("oneway")]),N=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(N.length%7)throw Error("Incomplete regional pavement mesh");return{packed:N,lines:J,directions:X}}function o5($,J,X,N){let U=new x2.Group,Q=new Map,H=null,Y=!1,W=()=>new x2.BufferGeometry().setAttribute("position",new x2.Float32BufferAttribute([],3)),D=2,F={value:0},K=new x2.Vector2,I=new x2.MeshBasicMaterial({color:14737102,side:x2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,transparent:!0,depthWrite:!1,blending:x2.CustomBlending,blendEquation:x2.AddEquation,blendSrc:x2.SrcAlphaFactor,blendDst:x2.OneMinusSrcAlphaFactor,blendSrcAlpha:x2.ZeroFactor,blendDstAlpha:x2.OneFactor});I.onBeforeCompile=(E)=>{E.uniforms.linePixel=F,E.vertexShader=E.vertexShader.replace("void main() {",`attribute vec3 across;uniform float linePixel;varying float vCover;
void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float hw=length(across),need=.5*${D.toFixed(2)}*linePixel;vCover=1.;
        if(hw>0. && hw<need){transformed+=across*(need/hw-1.);vCover=hw/need;}`),E.fragmentShader=E.fragmentShader.replace("void main() {",`varying float vCover;
void main() {`).replace("vec4 diffuseColor = vec4( diffuse, opacity );","vec4 diffuseColor = vec4( diffuse, opacity*vCover );")};let B=new x2.Mesh(W(),I);B.onBeforeRender=(E,k,O)=>{if(!O.isOrthographicCamera){F.value=0;return}let L=E.getRenderTarget(),w=L?L.height:E.getDrawingBufferSize(K).y;F.value=(O.top-O.bottom)/O.zoom/Math.max(1,w)};let M=new x2.Mesh(W(),new x2.MeshBasicMaterial({color:16772013,side:x2.DoubleSide}));M.visible=!1,U.add(M),$.add(U,B),Promise.all([X,a8()]).then(([E])=>V3(()=>q(E))).catch((E)=>console.error("Regional streets",E));function q({packed:E,lines:k,directions:O}){let L=new x2.ShaderMaterial({uniforms:J.thematic,side:x2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${B8}
      varying float kind;varying vec3 p;uniform bool waterMask;
      void main(){float near=groundNear();
        float px=max(length(dFdx(p.xz)),length(dFdy(p.xz)));
        // Carriageways: the city streets' asphalt (orbit-city-streets.js), lit the same way below, so
        // 学堂路 and the other campus roads read as roads against the grey paving and ground, alike on
        // both campuses and at every zoom (they were a pale swatch close to the ground's own tone).
        vec3 c=asphaltDetail(vec3(.375,.38,.375),p.xz,px);
        // Paths and plazas: granite grey slabs (lit ≈ #A29E96), steps a shade darker.
        if(kind==2.)c=near>0.?mix(vec3(.69,.66,.59),slabDetail(vec3(.595,.59,.57),p.xz,vec2(.60,.30),.012,px,.5),near):vec3(.69,.66,.59);
        if(kind==3.)c=mix(vec3(.62,.60,.54),vec3(.50,.49,.47),near);
        if(kind==4.)c=vec3(.45,.46,.44);if(kind==5.)c=vec3(.69,.68,.60);
        if(kind==6.)c=vec3(.89,.88,.81);if(kind==7.)c=vec3(.83,.75,.51);
        vec3 city=citySample(p);float inCampus=smoothstep(.05,.98,city.g);
        // Carriageways and their paint stay asphalt past the campus outline, as on PKU (orbit-surfaces.js):
        // the city's streets continue them.
        bool road=kind<1.5 || kind>3.5;
        if(road)inCampus=1.;
        if(envPhysical>.5)c=mix(campusInk(city,true),c,inCampus);
        vec3 lit=kind<1.5?surfaceLight(c,p,vec3(0.,1.,0.),.42,.82,1.,.90,.02):sceneLight(c,p,vec3(0.,1.,0.),.42,.82,1.);
        // Streets leaving the campus fade into the city plane's own shading (cityGround).
        if(envPhysical>.5 && inCampus<1.)lit=mix(cityGround(city,p,vec3(0.,1.,0.),true),lit,inCampus);
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let j=0;j<E.length;j+=7){let p=E[j+6],b=Math.floor(E[j]/24000)+","+Math.floor(E[j+1]/24000);if(!Q.has(b))Q.set(b,{pos:[],kind:[]});let a=Q.get(b);for(let G1=0;G1<3;G1++){let N1=E[j+G1*2]/100,u=E[j+G1*2+1]/100,S=p===1?0.19:p===2?0.11:p===3?0.13:0.23+(p-4)*0.035;a.pos.push(N1,J.height(N1,u)+S,u),a.kind.push(p)}}if(Q.size)H=u3(U,L,[...Q.values()].map((j)=>({position:j.pos,roadType:j.kind})),{position:3,roadType:1}),H.setWide(Y),U.traverse((j)=>{if(j.isMesh)j.renderOrder=t3});let w=[],R=[];for(let j of k)for(let p=1;p<j.length;p++){let x=function(Z1,s){let _1=b[0]+(a[0]-b[0])*Z1+N1*s,D1=b[1]+(a[1]-b[1])*Z1+u*s;return[_1,J.height(_1,D1)+0.06,D1]},b=j[p-1],a=j[p],G1=Math.hypot(a[0]-b[0],a[1]-b[1]);if(G1<0.01)continue;let N1=(a[1]-b[1])*0.09/G1,u=(b[0]-a[0])*0.09/G1,S=Math.ceil(G1/3);for(let Z1=0;Z1<S;Z1++){let s=Z1/S,_1=(Z1+1)/S;for(let D1 of[x(s,-1),x(_1,-1),x(_1,1),x(s,-1),x(_1,1),x(s,1)])w.push(...D1);for(let D1 of[-1,-1,1,-1,1,1])R.push(N1*D1,0,u*D1)}}B.geometry.dispose(),B.geometry=new x2.BufferGeometry,B.geometry.setAttribute("position",new x2.Float32BufferAttribute(w,3)),B.geometry.setAttribute("across",new x2.Float32BufferAttribute(R,3));let A=[];for(let[j,p,b,a]of O)for(let[G1,N1]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let u=j+G1*b-N1*a,S=p+G1*a+N1*b;A.push(u,J.height(u,S)+0.53,S)}M.geometry.dispose(),M.geometry=new x2.BufferGeometry,M.geometry.setAttribute("position",new x2.Float32BufferAttribute(A,3)),N()}return{roads:U,sports:B,guide:M,setWide(E){Y=E,H?.setWide(E)}}}import*as H8 from"three";var n5=1.5,k7=0.55,b8=0.85,S3=1.5;function w7($){let J=new DataView($),X=J.getInt32(0,!0),N=[],U=4;for(let Q=0;Q<X;Q++){let H=J.getUint16(U,!0),Y=J.getUint8(U+2),W=J.getUint8(U+3),D=J.getUint8(U+4),F=J.getUint8(U+5)/8;U+=6;let K=J.getInt32(U,!0),I=J.getInt32(U+4,!0);U+=8;let B=[[K/4,I/4]];for(let q=1;q<H;q++)K+=J.getInt16(U,!0),I+=J.getInt16(U+2,!0),U+=4,B.push([K/4,I/4]);let M=new Uint8Array($,U,H-1).slice();U+=H-1,N.push({points:B,cls:Y,lanes:W,oneway:D&1,layer:D>>1&7,over:D>>4&1,inner:D>>5&1,link:D>>6&1,half:F,marks:M})}for(let Q=J.getInt32(U,!0),H=U+4;Q>0;Q--){let Y=N[J.getInt32(H,!0)],W=Y.points.length;H+=4,Y.lift=Array.from({length:W},(D,F)=>J.getUint16(H+2*F,!0)/100),H+=2*W,Y.edges=new Uint8Array($,H,W-1),H+=W-1}return N}async function i5(){await g8;let $=await n2("art/environment/city-streets.bin.gz",{read:"blob"});return w7(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function s5($,J,X,N,U,Q,H=Q){let Y={...N.thematic,viewport:{value:new H8.Vector2(1,1)},depthScale:{value:0.0001}},W=new H8.ShaderMaterial({uniforms:Y,side:H8.DoubleSide,vertexShader:`
    uniform vec2 viewport;
    attribute vec2 miter;attribute vec4 road;attribute vec3 meta;
    varying vec3 p;varying vec2 lateral;varying vec3 info;varying float along,mark;
    void main(){
      float hw=road.x,side=road.y;
      vec3 m=vec3(miter.x,0.,miter.y);
      vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(position+m,1.);
      // Pixels per metre across the road (the miter vector is ≥ 1 m long): the ribbon is the
      // carriageway plus a margin of ${n5} px for the fragment shader's box filter.
      float ppm=max(length((b.xy/b.w-a.xy/a.w)*viewport*.5),1e-4);
      float reach=hw+${n5}/ppm;
      p=position+m*side*reach;
      lateral=vec2(side*reach,hw);along=road.z;mark=road.w;info=meta;
      vec4 v=modelViewMatrix*vec4(p,1.);
      // Drawn over the city plane (and its surface-model humps between the 12 m samples): pulled
      // toward the eye in depth only, which leaves the orthographic image where it is.
      // Higher road classes, then bridges (OSM layer) over the roads they cross: an overpass is drawn
      // at grade but whole, its carriageway and paint running on over the road beneath.
      // Slip roads (flag 64) rank just under tertiary roads whatever their class, and within a rank
      // the wider carriageway wins (≤ 2.4 cm, under the 4 cm step). A ramp starts on the main road's
      // centreline (OSM) and merges into the side road (tertiary) at grade: drawn over them, the
      // ramp's asphalt hid their lane lines for ~40 m at every merge on 北四环 (reviewer V15). Under
      // them it comes out at their edge line, as at the gore in an aerial photo.
      float cls=mod(meta.z,4.),layer=floor(mod(meta.z,32.)/4.),rank=meta.z>=64.?1.5:cls;
      v.z+=.35+.04*(2.-rank)+.15*layer+.002*min(hw,12.);
      gl_Position=projectionMatrix*v;
    }`,fragmentShader:`
    ${B8}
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
      // Overpasses drawn at grade, and streets the ground has no carriageway mesh for (双清路's south
      // section, 清华西路, 清华南路: city_streets.py), run on over the ground.
      if(sd>0. && mod(info.z,64.)<32.)discard;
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
      // One-lane one-way carriageways (slip roads) keep their edge lines: they meet the main road's
      // edge line in the gore's V instead of fading into it as bare asphalt.
      if(mark>.5 && cls<1.5 && (hw>2.6 || oneway>.5 && hw>1.8)){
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
      vec3 c=citySample(p);
      // Lamp pools at full strength beside the campus, .55 of it out in the city: a modest line of
      // street light along the road, not a string of glowing blobs.
      vec3 lit=surfaceLight(colour,p,up,.42,.82,mix(.55,1.,smoothstep(.05,.98,c.g)),.90,.02);
      // Sodium-white street light at night (the city plane's own former road glow).
      if(envDark>.01 && envPhysical>.5)lit+=envDark*vec3(.17,.115,.06)*(cls<.5?1.:cls<1.5?.75:.5)*(.55+.45*smoothstep(400.,1600.,envSpan));
      vec3 plane=envPhysical>.5?cityGround(c,p,up,false):vec3(.90,.90,.885);
      vec3 colourOut=mix(envHaze,mix(plane,lit,cover),c.b);
      gl_FragColor=vec4(colourOut,waterMask?.97:1.);
      // Margin pixels sit a little behind the carriageway: where ribbons overlap at junctions the
      // solid road wins over a neighbour's soft edge, whatever the draw order.
      gl_FragDepth=gl_FragCoord.z+(1.-cover)*depthScale;
    }`}),D=new H8.Mesh(new H8.BufferGeometry,W);D.frustumCulled=!1,D.visible=!1;let F={position:[],normal:[]},K=new H8.Mesh(new H8.BufferGeometry,new H8.ShaderMaterial({uniforms:Y,side:H8.DoubleSide,vertexShader:`
    varying vec3 p,n;
    void main(){p=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
    ${B8}
    uniform bool roads,waterMask;varying vec3 p,n;
    void main(){
      if(!roads)discard;
      // The 35 cm tops of the parapets, then the walls, fall under a pixel in wide views and broke
      // the ramps into pale dots: there they ease into the asphalt's tone, and a ramp reads as one road.
      float px=max(length(dFdx(p)),length(dFdy(p)));
      vec3 ink=mix(vec3(.56,.555,.54),vec3(.375,.38,.375),n.y>.5?smoothstep(.35,1.3,px):smoothstep(.8,2.,px));
      vec3 lit=surfaceLight(ink,p,normalize(n),.7,.7,.35,.92,.02);
      gl_FragColor=vec4(mix(envHaze,lit,citySample(p).b),waterMask?.97:1.);
    }`}));K.layers.enable(2),K.visible=!1,$.add(K),K.onBeforeRender=(E,k,O)=>{if(O.layers.mask===4&&O.matrixWorld.elements[9]>0.9999)K.geometry.setDrawRange(0,0)},K.onAfterRender=()=>K.geometry.setDrawRange(0,1/0);let I=new H8.Vector2;D.onBeforeRender=(E,k,O)=>{E.getDrawingBufferSize(I);let L=E.getRenderTarget();if(L)I.set(L.width,L.height);Y.viewport.value.copy(I),Y.depthScale.value=0.2/Math.max(1,O.far-O.near)},$.add(D),Promise.all([U,a8()]).then(([E])=>V3(()=>B(E))).catch((E)=>console.error("City streets",E));function B(E){let[k,O,L,w]=X,R=[],A=[],j=[],p=[],b=[],a=new Map,G1=(S)=>S.join();for(let S of E)if(S.lift)for(let[x,Z1,s]of[[S.points[0],S.points[1],1],[S.points.at(-1),S.points.at(-2),-1]]){let _1=Math.hypot(Z1[0]-x[0],Z1[1]-x[1]),D1=G1(x);if(!a.has(D1))a.set(D1,[]);a.get(D1).push({r:S,dir:[(Z1[0]-x[0])*s/_1,(Z1[1]-x[1])*s/_1]})}let N1=(S,x,Z1)=>{let s=S.lift&&(a.get(G1(x))||[]).filter((_1)=>_1.r!==S&&_1.r.half===S.half&&_1.dir[0]*Z1[0]+_1.dir[1]*Z1[1]>0.8);return s?.length===1?s[0].dir:null};for(let S of E){let x=[],Z1=[];for(let n=1;n<S.points.length;n++){let[m,C1]=S.points[n-1],[O1,$1]=S.points[n],W1=Math.hypot(O1-m,$1-C1),Z2=Math.max(m,O1)>k-50&&Math.min(m,O1)<L+50&&Math.max(C1,$1)>O-50&&Math.min(C1,$1)<w+50,t1=S.lift?1:Math.max(1,Math.ceil(W1/(Z2?12:400)));for(let V2=n===1?0:1;V2<=t1;V2++)if(x.push([m+(O1-m)*V2/t1,C1+($1-C1)*V2/t1]),V2>0)Z1.push(S.marks[n-1])}if(x.length<2)continue;let s=[0];for(let n=1;n<x.length;n++)s.push(s[n-1]+Math.hypot(x[n][0]-x[n-1][0],x[n][1]-x[n-1][1]));let _1=x.map(([n,m])=>J(n,m)),D1=new Float32Array(x.length);for(let n=1;n<x.length;n++){let[m,C1]=x[n-1],[O1,$1]=x[n],W1=s[n]-s[n-1],Z2=Math.ceil(W1/3),t1=0;if(W1<60)for(let V2=1;V2<Z2;V2++){let K2=V2/Z2;t1=Math.max(t1,J(m+(O1-m)*K2,C1+($1-C1)*K2)-(_1[n-1]+(_1[n]-_1[n-1])*K2))}D1[n-1]=Math.max(D1[n-1],t1),D1[n]=Math.max(D1[n],t1)}if(S.lift)for(let n=0;n<x.length;n++)_1[n]+=S.lift[n],D1[n]*=Math.max(0,1-2*S.lift[n]);let Y1=S.half,j1=(n,m)=>{let C1=m[0]-n[0],O1=m[1]-n[1],$1=Math.hypot(C1,O1)||1;return[C1/$1,O1/$1]},h=j1(x[0],x[1]),Q1=j1(x.at(-2),x.at(-1)),z1=[],k1=x.length-1,P1=N1(S,x[0],h),B2=N1(S,x[k1],Q1),i1=(n,m)=>S.lift&&S.lift[n]>0.3?(_1[n]+D1[n]-_1[m]-D1[m])/Math.max(1,Math.abs(s[n]-s[m]))*Y1-0.03:0;z1.push([x[0][0]-h[0]*Y1,x[0][1]-h[1]*Y1,_1[0]+D1[0]+i1(0,1),-h[1],h[0],-Y1]);for(let n=0;n<=k1;n++){let m=n?j1(x[n-1],x[n]):P1||h,C1=n<k1?j1(x[n],x[n+1]):B2||Q1,O1=-(m[1]+C1[1]),$1=m[0]+C1[0],W1=Math.hypot(O1,$1);if(W1<0.001)O1=-m[1],$1=m[0];else O1/=W1,$1/=W1;let Z2=Math.max(0.5,O1*-m[1]+$1*m[0]);z1.push([x[n][0],x[n][1],_1[n]+D1[n],O1/Z2,$1/Z2,s[n]])}z1.push([x[k1][0]+Q1[0]*Y1,x[k1][1]+Q1[1]*Y1,_1[k1]+D1[k1]+i1(k1,k1-1),-Q1[1],Q1[0],s[k1]+Y1]);for(let n=1;n<z1.length;n++){if(n===1&&P1||n===z1.length-1&&B2)continue;let m=n===1||n===z1.length-1?0:Z1[n-2],C1=R.length/3;for(let[O1,$1,W1,Z2,t1,V2]of[z1[n-1],z1[n]])for(let K2 of[-1,1])R.push(O1,W1,$1),A.push(Z2,t1),j.push(S.half,K2,V2,m),p.push(S.lanes,S.oneway,S.cls+4*S.layer+32*(S.over||S.inner)+64*S.link);b.push(C1,C1+1,C1+2,C1+1,C1+3,C1+2)}if(S.lift)q(S,z1)}let u=D.geometry;if(u.setAttribute("position",new H8.Float32BufferAttribute(R,3)),u.setAttribute("miter",new H8.Float32BufferAttribute(A,2)),u.setAttribute("road",new H8.Float32BufferAttribute(j,4)),u.setAttribute("meta",new H8.Float32BufferAttribute(p,3)),u.setIndex(b),F.position.length){let S=K.geometry;S.setAttribute("position",new H8.Float32BufferAttribute(F.position,3)),S.setAttribute("normal",new H8.Float32BufferAttribute(F.normal,3)),S.computeBoundingSphere(),K.visible=!0}D.visible=!0,H(),Q()}function M(E,k,O,L,w){for(let R of[E,k,O,k,L,O])F.position.push(...R),F.normal.push(...w)}function q(E,k){let O=(A,j,p)=>{let b=k[A+1];return[b[0]+b[3]*j,p,b[1]+b[4]*j]},L=(A)=>k[A+1][2],w=E.layer>0,R=E.half+k7;for(let A=0;A<E.edges.length;A++){let j=E.edges[A],p=L(A),b=L(A+1);if(Math.max(E.lift[A],E.lift[A+1])<0.3)continue;let a=j&1?-R:-E.half,G1=j&2?R:E.half;if(M(O(A,a,p-0.06),O(A,G1,p-0.06),O(A+1,a,b-0.06),O(A+1,G1,b-0.06),[0,1,0]),w)M(O(A,a,p-S3),O(A,G1,p-S3),O(A+1,a,b-S3),O(A+1,G1,b-S3),[0,-1,0]);for(let[N1,u]of[[1,-1],[2,1]]){if(!(j&N1))continue;let S=[k[A+1][3]*u,0,k[A+1][4]*u],x=Math.hypot(S[0],S[2]);S[0]/=x,S[2]/=x;let Z1=(R-0.35)*u,s=R*u,_1=(j1,h)=>{if(w)return h-S3;let Q1=O(j1,s,0);return Math.min(h,J(Q1[0],Q1[2]))-0.5};M(O(A,Z1,p+b8),O(A,s,p+b8),O(A+1,Z1,b+b8),O(A+1,s,b+b8),[0,1,0]),M(O(A,s,p+b8),O(A,s,_1(A,p)),O(A+1,s,b+b8),O(A+1,s,_1(A+1,b)),S),M(O(A,Z1,p+b8),O(A,Z1,p-0.06),O(A+1,Z1,b+b8),O(A+1,Z1,b-0.06),[-S[0],0,-S[2]]);let D1=[k[A+2][0]-k[A+1][0],0,k[A+2][1]-k[A+1][1]],Y1=Math.hypot(D1[0],D1[2]);if(!(A&&E.edges[A-1]&N1))M(O(A,Z1,p+b8),O(A,s,p+b8),O(A,Z1,p-0.06),O(A,s,p-0.06),[-D1[0]/Y1,0,-D1[2]/Y1]);if(!(E.edges[A+1]&N1))M(O(A+1,Z1,b+b8),O(A+1,s,b+b8),O(A+1,Z1,b-0.06),O(A+1,s,b-0.06),[D1[0]/Y1,0,D1[2]/Y1])}if(j&4){let N1=p-S3,u=k[A+1],S=[u[3],u[4]],x=[S[1],-S[0]],Z1=(_1,D1,Y1,j1)=>{let h=(Q1,z1,k1)=>[u[0]+S[0]*(_1+Q1*D1)+x[0]*z1*0.6,k1,u[1]+S[1]*(_1+Q1*D1)+x[1]*z1*0.6];for(let[Q1,z1]of[[1,0],[-1,0],[0,1],[0,-1]]){let k1=Q1?[Q1,-1]:[-1,z1],P1=Q1?[Q1,1]:[1,z1];M(h(...k1,Y1),h(...P1,Y1),h(...k1,j1),h(...P1,j1),[S[0]*Q1+x[0]*z1,0,S[1]*Q1+x[1]*z1])}},s=J(u[0],u[1])-1;Z1(0,E.half*0.75,N1-0.9,N1);for(let _1 of E.half>4.5?[-E.half*0.5,E.half*0.5]:[0])Z1(_1,0.6,s,N1-0.9)}}}return{mesh:D,decks:K}}import*as c1 from"three";function x7($,J,X,N,U){let Q=document.createElement("canvas");Q.width=Q.height=$*2;let H=Q.getContext("2d");if(!H)return"none";H.scale(2,2),H.lineCap="round";let Y=X==="rain"||X==="mixed"||X==="hail",W=Y?J?14800:10500:J?22500:16500,D=Math.round($*$*N/W),F=Math.ceil(Math.sqrt(D)),K=Math.ceil(D/F);for(let I=0;I<D;I++){let B=(I%F+0.09+Math.random()*0.82)*$/F,M=(Math.floor(I/F)+0.12+Math.random()*0.7)*$/K,q=0.65+Math.random()*0.35;if(H.globalAlpha=q,H.beginPath(),X==="rain"||Y&&I%3!==0){let E=(J?10:6)*q;H.moveTo(B,M),H.lineTo(B+E*0.16,M+E),H.lineWidth=J?1.1:0.9,H.strokeStyle=J?"#eaf3f986":U?"#bdd6e85c":"#cbdce672",H.stroke()}else H.arc(B,M,(X==="grains"||X==="hail"?1.1:J?1.9:1.25)*q,0,2*Math.PI),H.fillStyle=J?"#fffef0ec":"#dfecf5bb",H.fill()}return"url("+Q.toDataURL()+")"}function r5($,J){let X=$.querySelector(".sky-wash"),N=matchMedia("(prefers-reduced-motion: reduce)"),U=new Map,Q="clear",H=!1,Y=!1,W=!0;function D(){let{particles:F,rain:K,snow:I}=I3[Q],B=W&&!H&&!document.hidden&&!N.matches&&F&&$.isConnected;if(B){let M=Q+(Y?"-night":"");if(J.dataset.tile!==M){if(!U.has(M))U.set(M,[331,463].map((k,O)=>x7(k,O===1,F,(F==="rain"?0.75:0.45)+3.6*Math.max(K*K,I*I),Y)));let[q,E]=U.get(M);J.style.setProperty("--far-particles",q),J.style.setProperty("--near-particles",E),J.dataset.tile=M,J.dataset.weather=["rain","hail"].includes(F)?"rain":"snow",J.dataset.heavy=String(I>0.8)}}J.hidden=!B}return document.addEventListener("visibilitychange",D),N.addEventListener("change",D),{update(F,K,I,B){Q=F,Y=K<0.35,W=B,X.hidden=!B;let M=I3[F],q=M.cloud>0.3||M.haze>0.7||M.snow>0.15||M.rain>0.25,E=(w,R,A)=>{return w=Math.min(1,Math.max(0,(w-R)/(A-R))),w*w*(3-2*w)},k=1-E(I,4,16),O=1-E(I,-4,0.5),L=1-E(I,-9,-4);X.dataset.tone=q&&!Y?M.snow>0.15?"snow":M.haze>0.7?"fog":M.rain>0.25?"rain":"cloud":"sky";for(let[w,R]of[["--golden",k],["--blue",O],["--night",q?1:L]])X.style.setProperty(w,R.toFixed(3));D()},suspend(){H=!0,D()},resume(){H=!1,D()}}}var c2=c1.MathUtils.smoothstep,v7=[0.96,0.97,1.04],g7=[0.9,0.9,0.92],f7={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},b7=new c1.Vector3;function a5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function t5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var O3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function y7($){let J=O0($),{alt:X}=$,N=1+0.6*(1-c2(X,2,12))*(1-c2(-X,1.5,7));if(N>1){for(let I of["sky","ground"])J[I]=J[I].map((B)=>B*N);J.beam=J.beam.map((I)=>I*(1+(N-1)*0.5))}let U=c2(X,3,14);if(U<=0)return e5(J,$);let Q=O0({...$,alt:Math.max(X,55),daylight:1}),H=O3(J.beam),Y=O3(Q.beam);if(H>0.0001&&Y>0.0001)J.beam=J.beam.map((I,B)=>I+(Q.beam[B]*H/Y-I)*0.85*U);let W=(I)=>O3(I.beam)*Math.max(0,Math.sin(X*Math.PI/180))+O3(I.sky),D=Math.max(0,Math.sin(55*Math.PI/180)),F=O3(Q.beam)*D+O3(Q.sky),K=1+(Math.min(1.25,Math.max(1,Math.sqrt(F/Math.max(0.05,W(J)))))-1)*U;for(let I of["beam","sky","ground"])J[I]=J[I].map((B)=>B*K);return e5(J,$)}var j3=($,J,X)=>$.map((N,U)=>N+(J[U]-N)*X);function e5($,{alt:J,cloud:X,rain:N,snow:U,haze:Q}){let H=Math.max(0,1-X*1.6)*Math.max(0,1-N*2)*Math.max(0,1-U*2)*(1-0.5*Q),Y=c2(J,-8,-3.5)*(1-c2(J,9,22))*H;if(Y<=0)return $;let W=Math.min(1,Math.max(0,(J-0.5)/14)),D=[1,0.56+0.35*W,0.27+0.5*W**1.3],F=O3(D),K=(1+0.32*c2(J,0,8))*c2(J,-1,3)*(1-X*0.94),I=D.map((q)=>q/F*K),B=j3(j3([0.38,0.46,0.64],[0.44,0.46,0.55],c2(J,-2.5,0.5)),[0.36,0.41,0.52],c2(J,1,6)),M=B.map((q,E)=>q*[0.66,0.63,0.55][E]+I[E]*0.2*[1,0.93,0.8][E]);return{beam:j3($.beam,I,Y),sky:j3($.sky,B,Y),ground:j3($.ground,M,Y)}}function h7({alt:$,cloud:J,rain:X,snow:N,haze:U}){let Q=Math.max(0,1-J*1.6)*Math.max(0,1-X*2)*Math.max(0,1-N*2),H=c2($,-3.5,0.5)*(1-c2($,7,18))*Q*(1+0.6*U);return j3([1,0.55,0.3],[1,0.78,0.52],c2($,-2,10)).map((Y)=>Y*H*(0.1+0.06*(1-c2($,2,9))))}function J6($,J,X,N,U,Q,H,Y,W){let D=r5(Y("view"),Y("precipitation")),F=m3(),K=F.date,I=F.minutes,B="clear",M=!0,q=!0,E=!0,k=null,O,L=null,w=0,R=!0,A=0,j=null,p=!1,b="campus-weather-beijing-v2";try{let X1=JSON.parse(localStorage.getItem(b));if(X1)j=R0(X1)}catch{}let a=39.992,G1=116.304,N1="",u,S,x="",Z1=-1,s=new c1.Color,_1=new c1.Color(2898514),D1=new c1.Color(15197654),Y1=new c1.Color(11197178),j1=new c1.Color(14411241),h=new c1.Color(13547952),Q1=new c1.Color(14861988),z1=new c1.Color(4874902),k1=new c1.Color,P1=()=>Math.min(f2().shadowSize,J.capabilities.maxTextureSize),B2=P1(),i1=new c1.WebGLRenderTarget(B2,B2,{minFilter:c1.NearestFilter,magFilter:c1.NearestFilter,generateMipmaps:!1}),n=new c1.OrthographicCamera;n.layers.set(2);let m=new c1.MeshDepthMaterial({depthPacking:c1.RGBADepthPacking,side:c1.DoubleSide}),C1=L5(J,w1,m);O8(()=>{E=!0,Q()});let O1=new c1.Color(16777215),$1=new c1.Vector3(760,0,-900),W1=new c1.DataTexture(new Uint8Array([255,255,255,255]),1,1);W1.needsUpdate=!0;let Z2=Y("view").querySelector(".sky-wash"),t1,V2=[],K2=[],X2=0,C2=1,K1=!1,I1="",e,g1=new c1.Vector3;for(let X1 of[N.bounds[0],N.bounds[2]])for(let F1 of[N.bounds[1],N.bounds[3]])for(let G of[-20,150])V2.push(new c1.Vector3(X1,G,F1));w1.envShadow.value=i1.texture,w1.envMapSize.value=B2,w1.envShadowNear.value=W1;let Y2=new c1.OrthographicCamera;Y2.layers.set(2);let d1=()=>f2().shadowSize>=2048?Math.min(f2().shadowSize,J.capabilities.maxTextureSize):0,E2=null,H2="",r1=0,D2=!1,b2=[],K8=200,V=new c1.Matrix4,_=0,g=0,M1=250,t=[],r=!1,U1=!1,b1=!1,p1=0,h1="",l1=new c1.Scene,o=new c1.OrthographicCamera(-1,1,1,-1,0,1),J1=new c1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});l1.add(new c1.Mesh(new c1.PlaneGeometry(2,2),J1)),l1.children[0].frustumCulled=!1;let n1=[],O2=!1,d2=0,q2=(X1,F1)=>new c1.WebGLRenderTarget(X1,F1,{minFilter:c1.NearestFilter,magFilter:c1.NearestFilter,generateMipmaps:!1});function X8(X1,F1){let G=n1.findIndex((C)=>C.width===X1&&C.height===F1);return G>=0?n1.splice(G,1)[0]:q2(X1,F1)}function P(X1){n1.push(X1);while(n1.length>3)n1.shift().dispose()}function z(){if(!O2||J.getContext().isContextLost())return;let X1=[i1.width,d1(),f2().ambientOcclusion?1024:0].filter(Boolean),F1=J.getRenderTarget();for(let G of X1){if(n1.filter((y)=>y.width===G).length+t.filter((y)=>y.staging.width===G).length>=X1.filter((y)=>y===G).length)continue;let C=q2(G,G);J.setRenderTarget(C),J.clear(),P(C)}J.setRenderTarget(F1),J.getContext().flush()}function f(X1,F1){if(!r){for(let C=t.length-1;C>=0;C--)if(t[C].into===X1)P(t[C].staging),t.splice(C,1);F1(X1);return}let G=t.find((C)=>C.into===X1);if(!G)G={into:X1,staging:X8(X1.width,X1.height)},t.push(G);G.elapsed=0,G.last=void 0,F1(G.staging)}function v(){if(!t.length)return;let X1=performance.now(),F1=J.getRenderTarget(),G=J.autoClear;J.autoClear=!1;for(let C=t.length-1;C>=0;C--){let y=t[C],l=Math.min(1,q3(y,X1,M1)/M1);if(J1.uniforms.source.value=y.staging.texture,J1.uniforms.level.value=l,J.setRenderTarget(y.into),J.render(l1,o),l>=1)P(y.staging),t.splice(C,1)}if(J.setRenderTarget(F1),J.autoClear=G,t.length&&!p1)p1=requestAnimationFrame(()=>{p1=0,Q()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:t.length,near:H2,region:I1,texel:w1.envShadowTexel.value,fade:w1.envNearInfo.value.w});let c=new c1.Vector3,H1=new c1.Vector3,R1=new c1.Vector3,d=new c1.Vector3;O8(()=>{let X1=d1();if(E2&&E2.width!==X1)E2.dispose(),E2=null,H2="",w1.envNearInfo.value.z=0,w1.envShadowNear.value=W1,Q();let F1=P1();if(O2=!1,F1===i1.width)return;i1.setSize(F1,F1),w1.envMapSize.value=F1,E=!0,Q()});let B1=null,T1=null;function m1(){B1??=g8.then(()=>Promise.all([G8("art/environment/lamps.webp?v=2"),T2()])).then(([X1])=>{X1.format=c1.RedFormat,w1.envLampMap.value=X1,Q()},(X1)=>{B1=null,console.warn("Lamp map",X1)})}let[s1,q1,o1,L1]=N.bounds;w1.envLampBounds.value.set(s1,q1,o1-s1,L1-q1);let Q2=new c1.BufferGeometry;Q2.setAttribute("position",new c1.Float32BufferAttribute(N.lamps.flatMap(([X1,F1])=>[X1,U(X1,F1)+5.2,F1]),3));let U2=new c1.Points(Q2,new c1.ShaderMaterial({uniforms:w1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.+projectionMatrix[1][1]*200.,2.,8.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.70,.42),vec3(1.,.88,.68),core),envDark*(.60-.545*smoothstep(300.,1500.,envSpan))*(.70*core+.26*glow));}"}));$.add(U2);function T2(){return n2("art/environment/city-lamps.json").then(({lamps:X1})=>{let F1=new c1.BufferGeometry;F1.setAttribute("position",new c1.Float32BufferAttribute(X1.flatMap(([C,y])=>[C,U(C,y)+5.2,y]),3));let G=U2.material.clone();G.uniforms=w1,G.vertexShader=G.vertexShader.replace("clamp(2.+projectionMatrix[1][1]*200.,2.,8.)","clamp(2.+projectionMatrix[1][1]*110.,2.,5.)"),G.fragmentShader=G.fragmentShader.replace("gl_FragColor=vec4(","gl_FragColor=vec4(1.,1.,1.,.6)*vec4("),T1=new c1.Points(F1,G),T1.visible=U2.visible,$.add(T1),Q()})}function F2(){S=T0(K,I,a,G1);let X1=K+" "+a.toFixed(3)+" "+G1.toFixed(3);if(X1!==N1)N1=X1,u=$6(K,a,G1),Y("env-transit").textContent="太阳正午 "+_3(u[2])+"　高度 "+T0(K,u[2],a,G1).apparent.toFixed(1)+"°";let F1=S.apparent,G=c2(F1,-8,5),C=1-c2(F1,1,29),y=I3[B],l=L??y.cloud,A1=y.rain,v1=y.snow,u1=y.haze;if(k){let r2=c2(performance.now()-k.start,0,6000);if(l=c1.MathUtils.lerp(k.from.x,l,r2),A1=c1.MathUtils.lerp(k.from.y,A1,r2),v1=c1.MathUtils.lerp(k.from.z,v1,r2),u1=c1.MathUtils.lerp(k.from.w,u1,r2),clearTimeout(O),r2<1&&W()&&!document.hidden)O=setTimeout(F2,450);else k=null}if(R&&Number.isFinite(j?.bearing)&&Number.isFinite(j.wind)){let r2=j.bearing*Math.PI/180;w1.envWind.value.set(-Math.sin(r2),Math.cos(r2),j.wind)}else w1.envWind.value.set(0.86,0.51,2.5);let G2=c2(F1,4,35),a1=(Date.parse(K+"T12:00Z")-Date.parse(K.slice(0,4)+"-01-01T12:00Z"))/86400000+1,I2=a1>=355||a1<=46;w1.envIce.value=Number(I2||!R&&B==="heavySnow");let z2=y7({alt:F1,cloud:l,rain:A1,snow:v1,haze:u1,day:a1,twilight:G,daylight:G2});w1.envSun.value.fromArray(S.direction),w1.envBeam.value.fromArray(z2.beam),w1.envSky.value.fromArray(z2.sky),w1.envGround.value.fromArray(z2.ground),w1.envGlow.value.fromArray(h7({alt:F1,cloud:l,rain:A1,snow:v1,haze:u1}));let R2=c2(F1,-6,-1.5)*(1-c2(F1,2,9))*(1-l*0.82)*(1-u1*0.6);if(w1.envSky.value.x+=0.045*R2,w1.envSky.value.y+=0.012*R2,w1.envDark.value=1-c2(F1,-6,-0.5),w1.envDark.value>0.01)m1();let j2=1-c2(F1,-9,-2);if(j2>0)for(let[r2,e1]of[["envSky",v7],["envGround",g7]])w1[r2].value.set(...w1[r2].value.toArray().map((u2,q8)=>u2*(1-(1-e1[q8])*j2)));D.update(B,G,F1,q),Y("view").parentElement.classList.toggle("night-ui",q&&F1<-1.5),w1.envWeather.value.set(l,A1,v1,u1);let i2=(Date.parse(K+"T12:00Z")-Date.parse(K.slice(0,4)+"-01-01T12:00Z"))/86400000+1,Y8=c2(i2,68,114)*(1-c2(i2,285,325)),t2=c2(i2,64,90)*(1-c2(i2,99,135)),_8=c2(i2,245,295)*(1-c2(i2,306,331));w1.envPhenology.value.set(Y8,t2,_8,1-Y8),X.season(Y8,i2),s.copy(_1).lerp(Y1,G).lerp(h,R2*0.53).lerp(j1,l*0.8*G);let N8=Math.max(0,1-l*1.6)*Math.max(0,1-A1*2)*Math.max(0,1-v1*2)*(1-0.5*u1);if(N8>0)k1.copy(_1).lerp(z1,c2(F1,-9,-4)).lerp(Q1,c2(F1,-4,0.5)).lerp(Y1,c2(F1,8,22)).lerp(j1,l*0.8*G),s.lerp(k1,N8);if($.background=q?s:D1,w1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),U2.visible=q&&w1.envDark.value>0.04,T1)T1.visible=U2.visible;Y("env-date-value").textContent=K,Y("env-time-value").textContent=_3(I),Y("env-date").value=K,Y("env-time").value=_3(I),Y("env-slider").value=I,Y("env-weather").value=R?"auto":B;for(let r2 of document.querySelectorAll("#env-weather-chips button"))r2.setAttribute("aria-pressed",String(r2.dataset.value===(R?"auto":B)));Y("env-slider").style.setProperty("--progress",I/1439*100+"%"),Y("env-live").setAttribute("aria-pressed",String(M)),Y("env-sun").textContent="太阳高度 "+S.apparent.toFixed(1)+"°　方位 "+S.azimuth.toFixed(1)+"°",Y("env-events").textContent="日出 "+_3(u[0])+"　日落 "+_3(u[1]),Y("env-shadow-length").textContent=F1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(F1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let d8=q?Math.min(1,0.6+0.4*G):1;if(Z1!==d8)Z1=d8,$.traverse((r2)=>{if(r2.material?.isMeshBasicMaterial)r2.material.userData.dayColor??=r2.material.color.clone(),r2.material.color.copy(r2.material.userData.dayColor).multiplyScalar(d8**2)});let l8=[K,I,Math.round(G1*10),Math.round(a*10),Y8,q].join("/");E=E||l8!==x,x=l8,Q()}function $2(X1=!1){let F1=q&&S.apparent>0;if(X1){if(E||D2||U1||t.length||F1&&X.version!==r1)Q();return}w1.envShadowOn.value=F1?1:0;let G=q&&f2().ambientOcclusion&&K2.length>0&&X2<=1280;w1.envAO.value=G&&K1?C2:0,r=!1;let C=!b1||performance.now()-_>K8&&!E;if(F1&&X.version!==r1)if(r1=X.version,r=C,w1.envNearInfo.value.z>0)H2="";else D2=!0;if(U1&&!E)U1=!1,r=C,E=D2=!0;else if(E)U1=!1;if((E||D2)&&(F1||G)){let y=E;if(E=!1,D2=!1,G&&y){let l=r&&K1;C1.render($,K2,1024,l?f:void 0),K1=!0,w1.envAO.value=C2}if(F1)N2(),H2=""}if(F1)P2();else w1.envNearInfo.value.z=0;if(r=!1,v(),!O2&&F1)O2=!0,setTimeout(()=>(globalThis.requestIdleCallback||setTimeout)(z,{timeout:3000}),4000)}function L2(X1,F1){let{background:G,overrideMaterial:C}=$,y=J.getRenderTarget();$.background=O1,$.overrideMaterial=m;let l=X.group;if(l)l.visible=!1;if(J.setRenderTarget(X1),J.render($,F1),l)l.visible=!0;$.overrideMaterial=C;let A1=w1.envShadow.value,v1=w1.envShadowNear.value;w1.envShadow.value=W1,w1.envShadowNear.value=W1,X.renderShadow?.(J,$,F1),w1.envShadow.value=A1,w1.envShadowNear.value=v1,J.setRenderTarget(y),$.background=G}function P2(){let X1=d1(),F1=1/0,G=-1/0,C=1/0,y=-1/0;for(let I2 of b2)c.copy(I2).applyMatrix4(n.matrixWorldInverse),F1=Math.min(F1,c.x),G=Math.max(G,c.x),C=Math.min(C,c.y),y=Math.max(y,c.y);let l=b2.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(G-F1,y-C)))):1/0,A1=X1>0?l/X1/w1.envShadowTexel.value:1;if(A1>=0.75){w1.envNearInfo.value.z=0;return}w1.envNearInfo.value.w=c2(Math.log(0.75/A1),0,Math.log(1.875));let v1=l/8,u1=Math.round((F1+G)/2/v1)*v1,G2=Math.round((C+y)/2/v1)*v1,a1=l+"/"+u1+"/"+G2;if(a1!==H2||!E2){let I2=a1===h1&&E2;if(!E2)E2=new c1.WebGLRenderTarget(X1,X1,{minFilter:c1.NearestFilter,magFilter:c1.NearestFilter,generateMipmaps:!1});H2=h1=a1,Y2.position.copy(n.position),Y2.quaternion.copy(n.quaternion),Y2.updateMatrixWorld(),Object.assign(Y2,{left:u1-l/2,right:u1+l/2,bottom:G2-l/2,top:G2+l/2,near:n.near,far:n.far}),Y2.updateProjectionMatrix(),w1.envNearMatrix.value.multiplyMatrices(Y2.projectionMatrix,Y2.matrixWorldInverse),w1.envShadowNear.value=W1,w1.envNearInfo.value.z=0;let z2=r;r=r&&Boolean(I2),f(E2,(R2)=>L2(R2,Y2)),r=z2,w1.envShadowNear.value=E2.texture,w1.envNearInfo.value.x=X1}w1.envNearInfo.value.z=1}function N2(){g1.copy(w1.envSun.value),n.position.copy($1).addScaledVector(w1.envSun.value,6200),n.lookAt($1),n.updateMatrixWorld();let X1=new c1.Box3().setFromPoints((K2.length?K2:V2).map((y)=>y.clone().applyMatrix4(n.matrixWorldInverse))),F1=Math.max(X1.max.x-X1.min.x,X1.max.y-X1.min.y,1)*1.01/i1.width+4/i1.width,G=Math.floor((X1.min.x-2)/F1)*F1,C=Math.floor((X1.min.y-2)/F1)*F1;Object.assign(n,{left:G,right:G+F1*i1.width,bottom:C,top:C+F1*i1.height,near:Math.max(0.1,-X1.max.z-5),far:-X1.min.z+5}),n.updateProjectionMatrix(),w1.envShadowMatrix.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),w1.envShadowTexel.value=(n.right-n.left)/i1.width,f(i1,(y)=>L2(y,n))}function l2(){clearTimeout(O),k=null,w++,p=!1,L=null,Y("env-report").replaceChildren(),Y("weather-details").hidden=!0}function v2(){M=!1,F2(),H()}Y("env-date").onchange=(X1)=>{if(a5(X1.target.value))K=X1.target.value;v2()},Y("env-time").onchange=(X1)=>{let F1=t5(X1.target.value);if(F1!==null)I=F1;v2()},Y("env-slider").oninput=(X1)=>{I=Number(X1.target.value),v2()},Y("env-weather").onchange=(X1)=>{if(l2(),R=X1.target.value==="auto",R)A=0,I8();else B=X1.target.value;F2(),H()},Y("env-presets").onchange=(X1)=>{if(X1.target.value)K=K.slice(0,4)+"-"+f7[X1.target.value],X1.target.value="",v2()},Y("env-live").onclick=()=>{if(M=!M,M)({date:K,minutes:I}=m3());F2(),H()},Y("env-noon").onclick=()=>{I=u[2],v2()},Y("env-night").onclick=()=>{I=1260,v2()};function Q8(X1=""){let F1=Y("env-report");if(!j){F1.textContent=X1;return}B=j.key,L=j.cloud,Y("weather-readings").replaceChildren(...j.measurements.flatMap(([y,l,A1])=>{let v1=document.createElement("dt"),u1=document.createElement("dd");return v1.textContent=y,u1.textContent=l+A1,[v1,u1]})),Y("weather-details").hidden=!1;let C=document.createElement("a");C.href="https://open-meteo.com/en/docs",C.target="_blank",C.rel="noreferrer",C.textContent="Open-Meteo",F1.replaceChildren(C," · 校园网格 "+j.time.replace("T"," ")+" · "+j.label+" · "+j.temperature+" °C"+(X1?" · "+X1:""))}async function I8(){if(!R||!W()||document.hidden||p||Date.now()<A)return;p=!0;let X1=++w;Q8(j?"更新中":"正在读取校园网格天气…");try{let F1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),G=await fetch("https://api.open-meteo.com/v1/forecast?"+F1,{signal:AbortSignal.timeout(9000)});if(!G.ok)throw Error("weather");let{current:C}=await G.json();if(X1!==w)return;let y=R0(C);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(y.key!==B||Math.abs(y.cloud-(L??I3[B].cloud))>0.03))k={from:w1.envWeather.value.clone(),start:performance.now()};j=y;try{localStorage.setItem(b,JSON.stringify(C))}catch{}A=Date.now()+900000,Q8(),F2()}catch{if(X1!==w)return;A=Date.now()+120000,Q8(j?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(X1===w)p=!1}}Y("env-grid").onclick=()=>{l2(),R=!0,A=0,I8(),F2(),H()};let g2=Y("env-button"),o2=Y("env-panel");function y2(X1){$0(o2,g2,X1)}g2.onclick=()=>y2(g2.getAttribute("aria-expanded")!=="true"),g2.addEventListener("keydown",(X1)=>{if(X1.key==="Escape")y2(!1)}),Y("view").parentElement.addEventListener("pointerdown",(X1)=>{if(!o2.hidden&&!o2.contains(X1.target)&&!g2.contains(X1.target)&&!(e3()&&X1.target.closest("#orbit-canvas,#pins"))&&!X1.target.closest(".zoom,.orientation"))y2(!1)}),o2.addEventListener("keydown",(X1)=>{if(X1.key==="Escape")y2(!1),g2.focus()});let u8=()=>{if(!W()||document.hidden)return;if(I8(),!M)return;let X1=m3();if(X1.date!==K||X1.minutes!==I)({date:K,minutes:I}=X1),F2()};return setInterval(u8,1e4),document.addEventListener("visibilitychange",u8),F2(),{renderShadow:$2,suspend(){D.suspend(),clearTimeout(d2),d2=setTimeout(()=>{O2=!1;for(let X1 of n1.splice(0))X1.dispose()},1e4),clearTimeout(O),k=null},resume(){clearTimeout(d2),D.resume()},invalidate(){E=!0,Z1=-1,F2()},recast(){U1=!0,Z1=-1,F2()},motion(X1){b1=X1},focus(X1,F1){if(!V.equals(F1.matrixWorld)||F1.zoom!==g)V.copy(F1.matrixWorld),g=F1.zoom,_=performance.now();if(Z2.dataset.tone==="sky"&&S.apparent<16&&S.apparent>-9){let R2=Math.atan2(F1.position.x-X1.x,F1.position.z-X1.z),j2=Math.cos(R2)*w1.envSun.value.x-Math.sin(R2)*w1.envSun.value.z,i2=Math.round(50+j2*64);if(i2!==t1)t1=i2,Z2.style.setProperty("--sun-side",i2+"%")}let G=(F1.right-F1.left)/F1.zoom,C=(F1.top-F1.bottom)/F1.zoom;if(w1.envSpan.value=C,b2.length=0,F1.matrixWorld.extractBasis(H1,R1,d),d.negate(),d.y<-0.05)for(let R2 of[F1.left,F1.right])for(let j2 of[F1.top,F1.bottom])for(let i2 of[-4,30]){let Y8=c.copy(F1.position).addScaledVector(H1,R2/F1.zoom).addScaledVector(R1,j2/F1.zoom);b2.push(Y8.clone().addScaledVector(d,(X1.y+i2-Y8.y)/d.y))}let y=1/Math.max(0.33,(F1.position.y-X1.y)/F1.position.distanceTo(X1)),l=Math.max(G,C*y)+Math.min(1100,150/Math.max(0.07,w1.envSun.value.y)),A1=[320,640,1280,2560].find((R2)=>R2>=l),v1=Math.min(1,Math.max(0,Math.log(l/400)/Math.log(3.2)));C2=1-v1*v1*(3-2*v1);let u1=A1?Math.round(X1.x/(A1*0.75))*A1*0.75:0,G2=A1?Math.round(X1.z/(A1*0.75))*A1*0.75:0,a1=[A1,u1,G2].join("/");if(a1!==I1){if(I1=a1,E=!0,K1=!1,K2.length=0,X2=A1||0,A1)for(let R2 of[-A1,A1])for(let j2 of[-A1,A1])for(let i2 of[-20,150])K2.push(new c1.Vector3(u1+R2,i2,G2+j2))}w1.envFocus.value.copy(X1),w1.envEye.value.copy(b7.subVectors(X1,F1.position).normalize());let I2=39.992-X1.z/111034.48,z2=116.304+X1.x/85403.82;if(Math.max(Math.abs(I2-a),Math.abs(z2-G1))>=0.0001)a=I2,G1=z2,F2(),clearTimeout(e),e=setTimeout(()=>{if(q&&S.apparent>0&&g1.angleTo(w1.envSun.value)>0.0004)E=!0,Q()},180)},physical(X1){q=X1,w1.envPhysical.value=Number(X1),E=!0,F2()},write(X1){if(!M)X1.set("date",K),X1.set("time",_3(I));if(!R)X1.set("weather",B);if(!R&&L!==null)X1.set("cloud",L)},restore(X1){let F1=R;l2();let G=Number(X1.get("cloud"));if(X1.has("cloud")&&Number.isFinite(G)&&G>=0&&G<=1)L=G;let C=t5(X1.get("time")),y=a5(X1.get("date"))?X1.get("date"):null;if(M=C===null&&!y,{date:K,minutes:I}=m3(),y)K=y;if(C!==null)I=C;if(R=!Object.hasOwn(I3,X1.get("weather")),B=R?j?.key||"clear":X1.get("weather"),R){if(L=j?.cloud??null,!F1)A=0;Q8(j?"":Date.now()<A?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),I8()}F2()}}}import*as _2 from"three";function Z6($,J){let X=new Int16Array(J);if(X.length!==$.cols*$.rows)throw Error("Terrain dimensions");for(let W=1;W<$.cols;W++)X[W]+=X[W-1];for(let W=1,D=$.cols;W<$.rows;W++)for(let F=0;F<$.cols;F++,D++)X[D]+=X[D-$.cols]+(F?X[D-1]-X[D-$.cols-1]:0);let[N,U]=$.bounds,Q=$.step,H=(W,D,F)=>Math.max(D,Math.min(F,W));function Y(W,D){let F=H((W-N)/Q,0,$.cols-1.00001),K=H((D-U)/Q,0,$.rows-1.00001),I=Math.floor(F),B=Math.floor(K),M=B*$.cols+I,q=F-I,E=K-B;if(q+E<=1)return(X[M]+(X[M+1]-X[M])*q+(X[M+$.cols]-X[M])*E)/100;let k=M+$.cols+1;return(X[k]+(X[k-1]-X[k])*(1-q)+(X[k-$.cols]-X[k])*(1-E))/100}return{h:X,height:Y}}import*as S0 from"three";var K6=new Map;function J0($){let J=K6.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=G8("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((X)=>{return X.anisotropy=8,X}).catch((X)=>{throw J.retryAt=Date.now()+30000,X}),K6.set($,J);return J.promise}var j0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function X6(){w1.envTier.value=f2().surfaceDetail?K3.indexOf(Z8.tier):0}X6();O8(X6);function Q6($=f2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var u7=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],p7=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],Y6={materialInfo:{value:u7.map(($)=>new S0.Vector4(...$))},materialMean:{value:p7.map(($)=>new S0.Vector4(...$))}},V6=`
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
`;import*as W2 from"three";async function z0($="art/3d/"){let J=(m,C1)=>n2($+m,{read:C1,fetcher:E8}),X=new W2.TextureLoader,N=["geography","sinolc"].map((m)=>T3($+m+"-first.webp")||$+m+".webp"),U=(m)=>j8((C1)=>G8(m,C1?{cache:"reload"}:void 0)),Q=$==="art/tsinghua/",[H,Y,W,D,F,K,I,B]=await Promise.all([J("geography.json","json"),n2(C0($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:E8}),...N.map(U),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((m)=>U($+m)),Q?U($+"ground-extent.png"):null]),M=new W2.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(M.needsUpdate=!0,B)B.format=W2.RedFormat,B.flipY=!1,B.generateMipmaps=!1,B.minFilter=W2.LinearFilter,B.magFilter=W2.LinearFilter,B.needsUpdate=!0;let q=()=>{},E=new Set;function k(m,C1,O1=!1){if(E.has(m))return;E.add(m),X.load($+C1,($1)=>{if($1.flipY=!1,$1.generateMipmaps=!1,$1.minFilter=W2.NearestFilter,$1.magFilter=W2.NearestFilter,O1)$1.format=W2.RedFormat;$1.needsUpdate=!0,x[m].value=$1,q()},void 0,()=>E.delete(m))}let{h:O,height:L}=Z6(H,Y),[w,R,A,j]=H.bounds,p=H.step,b=new Float32Array(O.length*3);for(let m=0;m<H.rows;m++)for(let C1=0;C1<H.cols;C1++){let O1=m*H.cols+C1;b[3*O1]=w+p*C1,b[3*O1+1]=O[O1]/100,b[3*O1+2]=R+p*m}let a=new W2.BufferAttribute(b,3),G1=new Int16Array(O.length*3);for(let m=0;m<H.rows;m++)for(let C1=0;C1<H.cols;C1++){let O1=m*H.cols+C1,$1=C1>0?O1-1:O1,W1=C1<H.cols-1?O1+1:O1,Z2=m>0?O1-H.cols:O1,t1=m<H.rows-1?O1+H.cols:O1,V2=(O[$1]-O[W1])/(100*p*(W1-$1||1)),K2=(O[Z2]-O[t1])/(100*p*((t1-Z2)/H.cols||1)),X2=Math.hypot(V2,1,K2);G1[3*O1]=Math.round(V2/X2*32767),G1[3*O1+1]=Math.round(32767/X2),G1[3*O1+2]=Math.round(K2/X2*32767)}let N1=new W2.BufferAttribute(G1,3,!0);for(let m of[D,F,K,I])m.format=W2.RedFormat;for(let m of[W,D,F,K,I])m.flipY=!1,m.generateMipmaps=!1,m.minFilter=W2.NearestFilter,m.magFilter=W2.NearestFilter,m.needsUpdate=!0;if(N.some((m)=>m.includes("-first.webp")))D3.then(()=>Promise.all(["geography","sinolc"].map((m)=>U($+m+".webp")))).then(([m,C1])=>{C1.format=W2.RedFormat;for(let O1 of[m,C1])O1.flipY=!1,O1.generateMipmaps=!1,O1.minFilter=W2.NearestFilter,O1.magFilter=W2.NearestFilter,O1.needsUpdate=!0;x.cover.value.dispose(),x.sino.value.dispose(),x.cover.value=m,x.sino.value=C1,q()},(m)=>console.warn("Full class rasters",$,m));let u=!1,S=!1,x={...w1,groundField:{value:M},fieldReady:{value:0},sportCover:{value:I},sportGrain:{value:M},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:M},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new W2.Vector3(1,1,1))},sceneClass:{value:K},sino:{value:D},evidence:{value:F},compareWater:{value:!1},satellite:{value:M},baseline:{value:0},outlines:{value:!0},cover:{value:W},chm:{value:M},bounds:{value:new W2.Vector4(w,R,A-w,j-R)},base:{value:H.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:B||M}},Z1=$==="art/tsinghua/"?{REGIONAL:1}:{},s=new W2.ShaderMaterial({uniforms:x,defines:Z1,vertexShader:`
    uniform vec4 bounds;varying vec3 ground,smoothNormal;varying vec2 mapUV;
    void main(){ground=position;smoothNormal=normal;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${B8}
    uniform float sportReady,fieldReady;uniform sampler2D sportCover,sportGrain,groundField;uniform vec4 bounds;uniform sampler2D cover,chm,satellite,sino,evidence,sceneClass,groundExtent;uniform bool compareWater;uniform float base,interval;uniform int baseline;uniform bool outlines;
    uniform float envIce;uniform bool roads,water,green,canopyHeights,contours,waterMask;
    varying vec3 ground,smoothNormal;varying vec2 mapUV;
    uniform bool districtView;uniform int activeZone;uniform vec3 zoneColors[12];uniform sampler2D districtTex;
    float noise(vec2 xy){vec3 q=fract(vec3(xy.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    // Metres to the mapped shoreline, negative on the water (tools/detail/water_edges.py, ±8 m).
    float shoreAt(vec2 uv){return texture2D(groundField,uv).g*15.9375-8.;}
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
      // Banks follow the mapped outline (shoreAt), on every tier: a cell pick, however smoothed, keeps
      // the 5–10 m steps of a shallow diagonal. With it the water class of the cells below only
      // names the kind of water; cells under the water's edge carry the land's classes.
      bool banks=fieldReady>.5 && baseline==0 && !contours;
      float shore=banks?shoreAt(mapUV):8.;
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
        #define KIND(k) (k.g>0. && !banks?2.:k.r==0.&&k.b>=4.?3.:k.b>0.&&k.b<4.&&k.r==0.?1.:0.)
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
          if(fieldReady>.5 && best<2 && share[2]+share[3]<.25 && nearest[1]<9. && nearest[0]<9.){
            float edge=texture2D(groundField,mapUV).r+(softNoise(ground.xz*1.7)-.5)*.06;
            best=edge>.5?1:0;
          }
          if(pick[best].a>=1.)layers=pick[best];
        }else if(k0.a>=1.)layers=k0;
      }
      if(banks){
        if(shore>=0.)layers.g=0.;
        else if(layers.g==0.){
          // Water in a land cell: its kind (lake, channel) is that of the cells further out.
          vec2 e=1./vec2(textureSize(cover,0));
          vec2 out2=vec2(shoreAt(mapUV-vec2(e.x,0.))-shoreAt(mapUV+vec2(e.x,0.)),shoreAt(mapUV-vec2(0.,e.y))-shoreAt(mapUV+vec2(0.,e.y)));
          float kind=floor(texture2D(cover,mapUV+normalize(out2+1e-6)*e).g*255.+.5);
          layers.g=max(kind,1.);
        }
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
        #ifdef REGIONAL
        // Where no road mesh covers it (成府路 between its survey and the city streets, x 1008–1045)
        // this asphalt is one road with theirs (road-markings.js CARRIAGEWAY).
        const vec3 roadFar=vec3(.375,.38,.375),roadNear=roadFar;
        #else
        const vec3 roadFar=vec3(.48,.49,.46),roadNear=vec3(.42,.43,.41);
        #endif
        tint=mix(r==1.?roadFar:r==4.?vec3(.76,.73,.66):vec3(.69,.66,.58),
                 r==1.?roadNear:r==4.?vec3(.61,.60,.57):vec3(.595,.59,.57),near);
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
      float detail=1.,tilt=.3;vec3 city=vec3(0.);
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
        // The edge is crisp, at the outer end of those 10 m (anti-aliased over a pixel): blended over
        // the whole 10 m, the city ink and the campus granite met in a soft light-and-dark band along
        // every edge street (reviewer W8 成府路, U8 四通桥's north approach).
        float extentSD=(texture2D(groundExtent,mapUV).r*255.-128.)*.25;
        float built=clamp((extentSD+10.)/max(pixel,.02)+.5,0.,1.);
        survey=max(survey,built);detail=max(detail,built);
        // The land's tilt eases out over the last 35 m: the city plane beyond is lit as level ground,
        // and the ±2 levels of relief drew the ground's edge as a faint arc (reviewer U8).
        tilt*=smoothstep(-10.,25.,extentSD);
        // Mapped park land outside the campus (圆明园 west of 中关村北大街) is out of ground-extent.png
        // (tools/detail/ground_extent.py): there the campus ground stops at the extent's edge, which
        // runs on the park's mapped boundary, instead of ramping ~50 m into the park with the survey's
        // alpha and the 10 m margin (reviewer V11). The park ink beyond it (cityInk) cuts at the same
        // half-coverage contour; the boundary wall is a 0.6 m grey line along the edge.
        float parkShare=landSample(ground).r,wall=0.,parkAA=max(fwidth(parkShare)*.7,.04);
        if(parkShare>.05){
          float cut=smoothstep(.5-parkAA,.5+parkAA,parkShare)*clamp(-extentSD/max(pixel,.02)+.5,0.,1.);
          survey*=1.-cut;detail*=1.-cut;
          wall=step(.2,parkShare)*clamp((.3-abs(extentSD))/max(pixel,.02)+.5,0.,1.);
          detail=max(detail,wall);
        }
        #endif
        vec3 ink=mix(cityInk(city,ground,roads),campusInk(city,roads),survey);
        tint=mix(ink,tint,detail);
        #ifdef REGIONAL
        // Grey brick wall capped with dark tiles (圆明园's east wall, seen from above).
        tint=mix(tint,vec3(.40,.40,.39),wall);
        #endif
      }
      // Water known only from the evidence raster (hydro 4, no mapped water) is drawn on campus
      // ground only: off it, dark roofs and shadows the classifier took for water stood as flat
      // blue-grey blocks on the pale city plane (west of 颐和园路).
      bool openWater=water && r!=5. && (w>0. || (hydro==4. && r==0. && detail>0.));
      bool frozen=openWater && envPhysical>.5 && envIce>.5;
      if(frozen){
        vec2 stepUV=vec2(2.8)/bounds.zw;
        float edge=banks?step(2.8,-shore):min(min(texture2D(cover,mapUV+vec2(stepUV.x,0.)).g,texture2D(cover,mapUV-vec2(stepUV.x,0.)).g),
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
        if(envPhysical>.5 && !openWater)relief=normalize(vec3(relief.x*tilt,relief.y,relief.z*tilt));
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
          #define WATERTAP(o) (banks?clamp(.5-shoreAt(mapUV+(o))*.4,0.,1.):step(.5,texture2D(cover,mapUV+(o)).g*255.))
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
    }`}),_1=new W2.Group,D1=72,Y1=[],j1=new Uint32Array((H.cols-1)*(H.rows-1)*6),h=0,Q1=new W2.BufferAttribute(j1,1);for(let m=0;m<H.rows-1;m+=D1)for(let C1=0;C1<H.cols-1;C1+=D1){let O1=Math.min(C1+D1,H.cols-1),$1=Math.min(m+D1,H.rows-1),W1=h,Z2=1/0,t1=-1/0;for(let X2=m;X2<=$1;X2++)for(let C2=C1;C2<=O1;C2++){let K1=X2*H.cols+C2;if(Z2=Math.min(Z2,O[K1]),t1=Math.max(t1,O[K1]),X2===$1||C2===O1)continue;j1[h++]=K1,j1[h++]=K1+H.cols,j1[h++]=K1+1,j1[h++]=K1+H.cols,j1[h++]=K1+H.cols+1,j1[h++]=K1+1}let V2=new W2.BufferGeometry;V2.setAttribute("position",a),V2.setAttribute("normal",N1),V2.setIndex(Q1),V2.setDrawRange(W1,h-W1),V2.boundingBox=new W2.Box3(new W2.Vector3(w+C1*p,Z2/100,R+m*p),new W2.Vector3(w+O1*p,t1/100,R+$1*p)),V2.boundingSphere=V2.boundingBox.getBoundingSphere(new W2.Sphere);let K2=new W2.Mesh(V2,s);Y1.push(K2),_1.add(K2)}let z1=new W2.ShaderMaterial({uniforms:x,defines:{...Z1,SOLID:1},vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),k1=[];for(let m=0;m<H.rows-1;m+=D1)for(let C1=0;C1<H.cols-1;C1+=D1)k1.push([C1,m,Math.min(C1+D1,H.cols-1),Math.min(m+D1,H.rows-1)]);g8.then(()=>m7(W.image)).then((m)=>{if(!m)return;let C1=k1.map(([$1,W1,Z2,t1])=>{let V2=Math.max(0,Math.floor($1/(H.cols-1)*m.width)-1),K2=Math.min(m.width-1,Math.ceil(Z2/(H.cols-1)*m.width)+1),X2=Math.max(0,Math.floor(W1/(H.rows-1)*m.height)-1),C2=Math.min(m.height-1,Math.ceil(t1/(H.rows-1)*m.height)+1);for(let K1=X2>>4;K1<=C2>>4;K1++)for(let I1=V2>>4;I1<=K2>>4;I1++)if(!m.full[K1*m.cols+I1])return!1;return!0});if(!C1.some(Boolean))return;let O1=new W2.Mesh(new W2.BufferGeometry,z1);O1.geometry.setAttribute("position",new W2.Float32BufferAttribute(new Float32Array(9),3)),O1.geometry.setAttribute("normal",new W2.Float32BufferAttribute(new Float32Array(9),3)),O1.frustumCulled=!1,t8(O1,()=>{O1.geometry.dispose(),Y1.forEach(($1,W1)=>{if(C1[W1])$1.material=z1}),q()})}).catch((m)=>console.warn("Ground coverage",m));let P1=new W2.BufferGeometry;P1.setAttribute("position",a),P1.setAttribute("normal",N1),P1.setIndex(Q1),P1.boundingBox=Y1.reduce((m,C1)=>m.union(C1.geometry.boundingBox),new W2.Box3),P1.boundingSphere=P1.boundingBox.getBoundingSphere(new W2.Sphere);let B2=new W2.Mesh(P1,s);B2.visible=!1,_1.add(B2);let i1=new Map;function n(m){if(i1.has(m))return i1.get(m);let C1=Math.ceil((H.cols-1)/m),O1=Math.ceil((H.rows-1)/m),$1=new Uint32Array(C1*O1*6),W1=0;for(let t1=0;t1<H.rows-1;t1+=m)for(let V2=0;V2<H.cols-1;V2+=m){let K2=Math.min(V2+m,H.cols-1),X2=Math.min(t1+m,H.rows-1),C2=t1*H.cols+V2,K1=t1*H.cols+K2,I1=X2*H.cols+V2,e=X2*H.cols+K2;$1[W1++]=C2,$1[W1++]=I1,$1[W1++]=K1,$1[W1++]=I1,$1[W1++]=e,$1[W1++]=K1}let Z2=new W2.BufferAttribute($1.subarray(0,W1),1);return i1.set(m,Z2),Z2}return{mesh:_1,height:L,info:H,thematic:x,merge(m,C1=1){let O1=C1===!0?2:C1||1,$1=O1>1?n(O1):Q1;if(P1.index!==$1)P1.setIndex($1);if(B2.visible===m)return;B2.visible=m;for(let W1 of Y1)W1.visible=!m},detail(m,C1,O1){if(m<0.6&&!S)S=!0,j8(()=>G8($+"ground-field.webp",{priority:"low"})).then(($1)=>{$1.format=W2.RGFormat,$1.generateMipmaps=!1,$1.minFilter=W2.LinearFilter,$1.magFilter=W2.LinearFilter,$1.needsUpdate=!0,x.groundField.value=$1,x.fieldReady.value=1,q()}).catch(()=>{S=!1});if(m>=0.16||x.sportReady.value||u)return;if(!H.sportsBounds?.some(([$1,W1,Z2,t1])=>C1.x+O1>=$1&&C1.x-O1<=Z2&&C1.z+O1>=W1&&C1.z-O1<=t1))return;u=!0,J0("athletics-grain").then(($1)=>{x.sportGrain.value=$1,x.sportReady.value=1,q()}).catch(()=>{}).finally(()=>{u=!1})},onChange(m){q=m},set(m,C1){if(m==="baseline"&&C1===1)k("satellite","sentinel-rgb.webp");if(m==="canopyHeights"&&C1)k("chm","canopy.png",!0);if((m==="contours"||m==="districtView")&&C1)k("districtTex","districts.png");x[m].value=C1}}}async function m7($){let J=$?.width,X=$?.height;if(!J||!X||typeof OffscreenCanvas!=="function")return null;let N=Math.ceil(J/16),U=Math.ceil(X/16),Q=new Uint8Array(N*U).fill(1),H=128,Y=new OffscreenCanvas(J,H),W=Y.getContext("2d",{willReadFrequently:!0});if(!W)return null;for(let D=0;D<X;D+=H){let F=Math.min(H,X-D);W.clearRect(0,0,J,H),W.drawImage($,0,D,J,F,0,0,J,F);let K=W.getImageData(0,0,J,F).data;for(let I=0;I<F;I++){let B=(D+I>>4)*N,M=I*J*4;for(let q=0;q<J;q++)if(K[M+q*4+3]<1)Q[B+(q>>4)]=0}await new Promise((I)=>setTimeout(I,0))}return{width:J,height:X,cols:N,full:Q}}import*as S2 from"three";var c3="#606160",d3="#6b6d6a",Z0={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function k0($,J){if($.length<2)return $;let[X,N]=J||(([I,B])=>[B[1]-I[1],I[0]-B[0]])([$[0],$.at(-1)]),U=Math.hypot(X,N),Q=X/U,H=N/U,Y=-H,W=Q,D=0;for(let[I,B]of $)D+=I*Q+B*H;D/=$.length;let F=$.map(([I,B])=>I*Y+B*W),K=[Math.min(...F),Math.max(...F)];if($[0][0]*Y+$[0][1]*W>$.at(-1)[0]*Y+$.at(-1)[1]*W)K.reverse();return K.map((I)=>[D*Q+I*Y,D*H+I*W])}function H6($,J,X=Z0.crosswalk.depth,N){let{bar:U,gap:Q}=Z0.crosswalk,H=$.at(-1).d,Y=Math.floor((H+Q)/(U+Q)),W=(H-(Y-1)*(U+Q))/2,D=[];for(let F=0;F<Y;F++){let K=J($,W+F*(U+Q)),[I,B]=N||[K.nx,K.nz],M=X/(2*Math.hypot(I,B));D.push([[-1,1].map((q)=>[K.x+q*I*M,K.z+q*B*M]),U])}return D}var c7={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function w0({center:$,direction:J,length:X,movement:N}){let U=Math.hypot(...J),Q=J[0]/U,H=J[1]/U;return c7[N].map(([Y,W])=>[$[0]+X*(W*Q+Y*H),$[1]+X*(W*H-Y*Q)])}function B6($,J){let{band:X,stroke:N,crossing:U,polygon:Q,guideArrow:H}=J;for(let Y of $){let E=function(O,L,w){if(!q.has(O))q.set(O,{type:L,points:[]});q.get(O).points.push(w)},k=function(O=new Set){for(let[L,w]of q)if(!O.has(L)){if(w.points.length>=2)N(w.type,w.points);q.delete(L)}},W=Y.sections,D=Y.axis==="x",F=Y.name==="成府路",K=(O,L)=>D?[O,L]:[L,O],I=(O)=>Y.openings.some(([L,w])=>O>=L&&O<=w),B=(O,L,w)=>{let[R,A,j,p,b]=O;return K(R,L<0?A+(j-A)*w:p+(b-p)*w)};for(let O of Y.links){let L=O.kind==="footway",w=O.kind==="cycleway";J.link(O.points,L?2.2:w?3.3:O.kind==="service"?4.2:6,L?"#b9b2a2":d3,L?2:1)}let M=(O,L)=>Y.shoulderOpenings[O].some(([w,R])=>L>=w&&L<=R),q=new Map;for(let O=0;O<W.length;O++){let b=function(a,G1,N1){p.add(a),E(a,G1,N1)},[L,w,R,A,j]=W[O];if(O){let[a,G1,N1,u,S]=W[O-1],x=(L+a)/2,Z1=(s,_1,D1,Y1,j1,h,Q1)=>X(K(a,s),K(a,_1),K(L,D1),K(L,Y1),j1,h,Q1);Z1(G1,S,j,w,c3,0.09,1);{if(!I(x)&&(u-N1>0.45||A-R>0.45)){if(Z1(N1,u,A,R,F?"#b5b2a5":"#7b9055",0.115,F?2:5),!F&&u-N1>1.2&&A-R>1.2)Z1(N1,N1+0.2,R+0.2,R,"#b7b2a3",0.125,0),Z1(u-0.2,u,A,A-0.2,"#b7b2a3",0.125,0)}if(!D&&!M(1,x)){let s=(_1)=>_1<135?1.15+0.8*Math.max(0,(_1+460)/595):2.1;Z1(S,S+s(a),j+s(L),j,"#b8ad9c",0.074,2)}else if(F)for(let s of[-1,1]){if(M(s<0?0:1,x))continue;let _1=s<0?G1:S,D1=s<0?w:j;Z1(_1,_1+s*1.5,D1+s*1.5,D1,"#a4a58a",0.092,1),Z1(_1+s*1.5,_1+s*4.7,D1+s*4.7,D1+s*1.5,"#999a93",0.087,1)}}}if(I(L)){k();continue}let p=new Set;if(A-R<0.45)b("center","opposing",K(L,(A+R)/2));for(let a of[-1,1]){let G1=a<0?w:j;if(!M(a<0?0:1,L))b("edge"+a,"edge",K(L,G1-a*0.28));if(Y.dividedRuns.some(([u,S,x])=>u===a&&L>=S&&L<=x)){let u=Y.dividedLanes;for(let S=1;S<u;S++)b(a+"lane"+S,"lane",B(W[O],a,S/u))}else if(D)b("cycle"+a,"edge",K(L,G1-a*2.65));if(O%22===12){let u=(D?1:-1)*a;H(B(W[O],a,0.5),D?[u,0]:[0,u])}}k(p)}k();for(let O of Y.crossingStations){let L=W.findIndex((b)=>b[0]>=O);if(L<=0)continue;let w=W[L-1],R=W[L],A=(O-w[0])/(R[0]-w[0]),j=(b)=>w[b]+A*(R[b]-w[b]),p=j(3)-j(2)>1?[[j(1),j(2)],[j(3),j(4)]]:[[j(1),j(4)]];for(let[b,a]of p)U([K(O,b+0.25),K(O,a-0.25)],4);for(let b of[-1,1]){let a=(D?1:-1)*b,G1=O-a*4.1,N1=b<0?j(1):j(3),u=b<0?j(2):j(4);N("stop",[K(G1,N1+0.25),K(G1,u-0.25)])}}if(!D){let O=W.find((j)=>j[0]>=144),L=W.find((j)=>j[0]>=168),w=(O[2]+O[3])/2,R=(L[2]+L[3])/2,A=(j)=>K(O[0]+(L[0]-O[0])*j,w+(R-w)*j);for(let j=1;j<11;j++){let p=j/11,[b,a]=A(p),G1=p*1.75;Q([[b-G1,a+0.85],[b+G1,a-0.85],[b+G1,a-0.55],[b-G1,a+1.15]],"#e2decd",0.158)}}}}function N6($,J){let{stroke:X,polygon:N,profile:U,atDistance:Q,flat:H,quad:Y,beam:W}=J;for(let D of $.edges)X("seam",D);for(let D of $.observedEdges)X("curbJoint",D);for(let D of $.parking)N(D.ring,"#96948b",0.074);for(let D of $.bikes)N(D.ring,"#b2aa9b",0.074);for(let D of $.parking)for(let F of D.rows)X("parking",F);for(let D of $.bikes)for(let[F,K]of D.rows){let I=H(...F,0.73),B=H(...K,0.73);W(H(...F,0.07),I,0.052,"#827e72"),W(I,B,0.052,"#a29e92"),W(B,H(...K,0.07),0.052,"#827e72")}for(let D of $.stairs){let F=U(D.points,1.25),K=F.at(-1).d,I=D.count||Math.max(2,Math.round(K/0.43)),B=(E,k)=>[-1,1].map((O)=>H(E.x+O*E.nx*D.width/2,E.z+O*E.nz*D.width/2,k)),M=B(F[0],0.085),q;for(let E=1;E<=I;E++){let k=B(Q(F,E*K/I),0.085),O=Math.max(...[...M,...k].map((w)=>w[1])),L=([w,,R],A)=>[w,A,R];if(Y(L(M[0],O),L(M[1],O),L(k[1],O),L(k[0],O),E%2?"#b1aa97":"#b9b19e"),q!==void 0)Y(L(M[0],q),L(M[1],q),L(M[1],O),L(M[0],O),"#948d7c");q=O,M=k}}for(let D of $.fixtures){let[F,K]=D.p;if(D.type==="bollard"){W(H(F,K,0.04),H(F,K,0.85),0.18,"#787971");continue}let[I,B]=D.dir,M=(q,E,k)=>H(F+q*I-E*B,K+q*B+E*I,k);if(W(M(-3.4,0,0),M(-3.4,0,2.9),0.12,"#6f777a"),Y(M(-3.4,-0.05,1.7),M(-3.4,0.55,1.7),M(-3.4,0.55,2.85),M(-3.4,-0.05,2.85),"#c9cfd2"),W(M(-3.4,0.25,2.86),M(-3.4,0.25,2.98),0.62,"#3f6f9a"),D.shelter){for(let L of[-2.8,0,2.8])W(M(L,0.95,0),M(L,0.95,2.55),0.1,"#737a7d"),W(M(L,-0.19999999999999998,0),M(L,-0.19999999999999998,2.55),0.08,"#737a7d");let O=(L,w,R)=>M(L,w,R);Y(O(-3.1,-0.6,2.75),O(3.1,-0.6,2.75),O(3.1,1.2,2.75),O(-3.1,1.2,2.75),"#c8cbca"),Y(O(-3.1,-0.6,2.55),O(3.1,-0.6,2.55),O(3.1,1.2,2.55),O(-3.1,1.2,2.55),"#8e9394");for(let[L,w,R,A]of[[-3.1,-0.6,3.1,-0.6],[-3.1,1.2,3.1,1.2],[-3.1,-0.6,-3.1,1.2],[3.1,-0.6,3.1,1.2]])Y(O(L,w,2.55),O(R,A,2.55),O(R,A,2.75),O(L,w,2.75),"#aeb2b2");Y(M(-2.8,0.95,0.25),M(2.8,0.95,0.25),M(2.8,0.95,2.2),M(-2.8,0.95,2.2),"#93a3a6");for(let L of[0.83,1.0699999999999998])Y(M(2.15,L,0.1),M(2.8,L,0.1),M(2.8,L,2.1),M(2.15,L,2.1),"#d9dcd4");Y(M(2.15,0.83,2.1),M(2.8,0.83,2.1),M(2.8,1.0699999999999998,2.1),M(2.15,1.0699999999999998,2.1),"#9ea3a3")}if(D.bench||D.shelter)W(M(-1.6,0.55,0.46),M(1.6,0.55,0.46),0.38,"#8a8f90")}}var H3="#eee9d9",W6="#c7c6b6",x0=new Map;function F8($){if(!x0.has($))x0.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return x0.get($)}var v0=c3,d7="#999791";async function M6(){let $=T3("art/environment/city-first.webp"),[J,X,N,U]=await Promise.all([n2("art/3d/surfaces.json",{fetcher:E8}),n2("data/zhongguancun-avenue.json",{fetcher:E8}),j8((Y)=>G8($||"art/environment/city-preview.webp?v=16200",Y?{cache:"reload"}:void 0)),j8((Y)=>G8("art/environment/city-land.webp?v=3",Y?{cache:"reload"}:void 0))]);N.anisotropy=4,w1.envCityMap.value=N,N.userData.standIn=Boolean($),w1.envLandMap.value=U;let Q=(Y)=>n2(Y,{read:"blob"}).then((W)=>new Response(W.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),H=g8.then(()=>Promise.all([Q("art/3d/paving.bin.gz"),Q("art/3d/bridge-decks.bin.gz"),n2("art/3d/footbridges.json")])).then(([Y,W,D])=>({packed:Y,deckBuffer:W,footbridges:D}));return{data:J,avenue:X,context:N,heavy:H}}function U6($,J,X,N,{data:U,avenue:Q,context:H,heavy:Y},W){let D=H,F=N,K=new S2.Group,I=new S2.Group,B=new S2.Group,M=new Map;$.add(K,I),B.visible=!1,K.add(B);let[q,E,k,O]=Z3,L=new S2.PlaneGeometry(k-q,O-E,180,150);L.rotateX(-Math.PI/2),L.translate((k+q)/2,0,(E+O)/2);let w=L.attributes.position;for(let x=0;x<w.count;x++)w.setY(x,N(w.getX(x),w.getZ(x))-0.7);let R=new S2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${B8}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),A=new S2.Mesh(L,R);A.renderOrder=c5,$.add(A);let j=!1,p=0;if(D.userData.standIn)D3.then(()=>j8(()=>G8("art/environment/city-preview.webp?v=16200"))).then((x)=>{if(x.anisotropy=4,w1.envCityMap.value===D)w1.envCityMap.value=x,X();D.dispose(),D=x},(x)=>console.warn("City map",x));function b(x){let Z1=f2().textureSize>=1024?6:3;if(j||x>Z1||Date.now()<p)return;j=!0,R3.then(()=>G8("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((s)=>{s.anisotropy=4,w1.envCityMap.value=s,D.dispose(),X()},()=>{j=!1,p=Date.now()+30000})}let a=[],G1=!1,u={data:U,roads:K,sports:I,outer:A,guide:B,detail:b,setWide:(x)=>{G1=x;for(let Z1 of a)Z1.setWide(x)}};Promise.all([Y,a8()]).then(([x])=>V3(()=>S(x))).catch((x)=>console.error("Campus surfaces",x));function S({packed:x,deckBuffer:Z1,footbridges:s}){function _1(P,z,f,v,c,H1=0,R1=null){let d=P.id+":"+Math.floor(z[0]/175)+","+Math.floor(z[2]/175),B1=M.get(d);if(!B1)B1={group:P,p:[],c:[],k:[],a:[]},M.set(d,B1);if(B1.p.push(...z,...f,...v),B1.c.push(...c,...c,...c),B1.k.push(H1,H1,H1),P===I)B1.a.push(...R1?R1.flat():[0,0,0,0,0,0,0,0,0])}function D1(P,z,f){return[P,F(P,z)+f,z]}function Y1(P,z,f,v,c,H1,R1=0,d=null){_1(P,z,f,v,H1,R1,d&&[d[0],d[1],d[2]]),_1(P,z,v,c,H1,R1,d&&[d[0],d[2],d[3]])}let j1={groundExtent:W?.groundExtent??{value:null},extentBounds:W?.bounds??{value:new S2.Vector4(0,0,1,1)}},h=2,Q1={value:0},z1=new S2.Vector2,k1=(P)=>new S2.ShaderMaterial({side:S2.DoubleSide,uniforms:{...J.thematic,...j1,...P?{linePixel:Q1}:{}},defines:{...W?.groundExtent?{GROUND_EXTENT:1}:{},...P?{LINES:1}:{}},...P?{transparent:!0,depthWrite:!1,blending:S2.CustomBlending,blendEquation:S2.AddEquation,blendSrc:S2.SrcAlphaFactor,blendDst:S2.OneMinusSrcAlphaFactor,blendSrcAlpha:S2.ZeroFactor,blendDstAlpha:S2.OneFactor}:{},vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    #ifdef LINES
    attribute vec3 across;uniform float linePixel;varying float cover;
    #endif
    void main(){
      p=position;ink=tint;k=surface;
      #ifdef LINES
      // Half width in metres against the half width LINE_PX pixels need here (linePixel: metres
      // per pixel of the orthographic view, 0 when unknown).
      float hw=length(across),need=.5*${h.toFixed(2)}*linePixel;cover=1.;
      if(hw>0. && hw<need){p+=across*(need/hw-1.);cover=hw/need;}
      #endif
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
    ${B8}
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
      // Granite and campus-road tones are close-range; overviews keep the former light map swatches.
      // The city carriageways (CARRIAGEWAY, darker) keep one tone at every zoom, like the streets
      // they continue.
      if(k>.5 && k<4.5 && !(asphalt && ink.g<.40))color*=mix(asphalt?vec3(1.11):vec3(1.20,1.17,1.10),vec3(1.),groundNear());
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
      // Same edge as the terrain's own (orbit-geography.js, built): crisp, 10 m outside.
      vec2 extentUV=(p.xz-extentBounds.xy)/extentBounds.zw;
      inCampus=min(inCampus,clamp(((texture2D(groundExtent,extentUV).r*255.-128.)*.25+10.)/max(px,.02)+.5,0.,1.));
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
    }`}),P1=k1(!1),B2=k1(!0);function i1(P,z,f){if(!f.isOrthographicCamera){Q1.value=0;return}let v=P.getRenderTarget(),c=v?v.height:P.getDrawingBufferSize(z1).y;Q1.value=(f.top-f.bottom)/f.zoom/Math.max(1,c)}function n(P,z=2.4){let f=[],v=0;for(let c=1;c<P.length;c++){let[H1,R1]=P[c-1],[d,B1]=P[c],T1=d-H1,m1=B1-R1,s1=Math.hypot(T1,m1);if(s1<0.003)continue;let q1=Math.ceil(s1/z);for(let o1=0;o1<q1;o1++)f.push([H1+T1*o1/q1,R1+m1*o1/q1,v+s1*o1/q1]);v+=s1}if(v)f.push([...P.at(-1),v]);return f.map(([c,H1,R1],d)=>{let B1=f[Math.max(0,d-1)],T1=f[Math.min(f.length-1,d+1)],m1=T1[0]-B1[0],s1=T1[1]-B1[1],q1=Math.hypot(m1,s1)||1;return{x:c,z:H1,d:R1,nx:-s1/q1,nz:m1/q1}})}function m(P,z,f){let v=P.x+z*P.nx,c=P.z+z*P.nz;return[v,f===null?F(v,c):f,c]}function C1(P,z,f){let v={};for(let c of["x","z","nx","nz","d"])v[c]=P[c]+(z[c]-P[c])*f;return v}function O1(P,z,f,v,c,H1,R1=0,d=null){let B1=F8(c);for(let T1=1;T1<z.length;T1++){let m1=z[T1-1],s1=z[T1];if(s1.d<=m1.d)continue;for(let q1=m1.d;q1<s1.d-0.00001;){let o1=d?d[0]+d[1]:1,L1=q1-Math.floor((q1+0.0000001)/o1)*o1,Q2=!d||L1<d[0]-0.0000001,U2=d?Math.min(s1.d,q1-L1+(Q2?d[0]:o1)):s1.d;if(Q2){let T2=C1(m1,s1,(q1-m1.d)/(s1.d-m1.d)),F2=C1(m1,s1,(U2-m1.d)/(s1.d-m1.d)),$2=[[T2,-1],[T2,1],[F2,1],[F2,-1]],L2=$2.map(([P2,N2])=>{let l2=m(P2,f+N2*v/2,null);return l2[1]+=H1,l2});Y1(P,...L2,B1,R1,P===I?$2.map(([P2,N2])=>[P2.nx*N2*v/2,0,P2.nz*N2*v/2]):null)}q1=U2}}}function $1(P,z,f,v,c){let H1=new S2.Vector3(...z),R1=new S2.Vector3(...f),d=R1.clone().sub(H1).normalize(),B1=new S2.Vector3().crossVectors(d,Math.abs(d.y)>0.9?new S2.Vector3(1,0,0):new S2.Vector3(0,1,0)).normalize().multiplyScalar(v/2),T1=new S2.Vector3().crossVectors(d,B1).normalize().multiplyScalar(v/2),m1=(L1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([Q2,U2])=>L1.clone().addScaledVector(B1,Q2).addScaledVector(T1,U2).toArray()),s1=m1(H1),q1=m1(R1),o1=F8(c);for(let L1=0;L1<4;L1++)Y1(P,s1[L1],s1[(L1+1)%4],q1[(L1+1)%4],q1[L1],o1);Y1(P,...q1,o1)}let W1=new DataView(x);for(let P=0;P<W1.byteLength;P+=14){let z=W1.getUint16(P+12,!0),f=[0,4,8].map((v)=>D1(W1.getInt16(P+v,!0)/16,W1.getInt16(P+v+2,!0)/16,0.032));_1(K,...f,F8(z===1?d3:z===4?"#a09b90":d7),z)}let Z2=Q.sections,t1=[Z2[0][0]-4,Z2.at(-1)[0]+4],V2=(P,z)=>{if(z<t1[0]||z>t1[1])return!1;let f=Z2[Math.max(0,Math.min(Z2.length-1,Math.round((z-Z2[0][0])/2)))];return P>f[1]+0.6&&P<f[3]-0.6},K2=new DataView(Z1);for(let P=0;P<K2.byteLength;P+=40){if(K2.getUint8(P+39))continue;let z=[0,12,24].map((c)=>[0,4,8].map((H1)=>K2.getFloat32(P+c+H1,!0))),f=[36,37,38].map((c)=>K2.getUint8(P+c)),v=f[0]===119&&f[1]===122&&f[2]===118;if(!v&&z.every(([c,,H1])=>V2(c,H1)))continue;_1(K,...z,v?F8(z[0][0]>380?c3:d3):f.map((c)=>c/255),v?1:0)}function X2(P,z){let f=1;while(f<P.length-1&&P[f].d<z)f++;let v=P[f-1],c=P[f];return C1(v,c,S2.MathUtils.clamp((z-v.d)/(c.d-v.d),0,1))}function C2(P,z,f=0){let v=Z0[P];O1(K,z,f,v.width,v.color||H3,v.lift??0.158,0,v.pattern)}function K1(P,z,f){for(let[v,c]of H6(n(k0(P,f),1),X2,z,f))O1(K,n(v,1),0,c,"#dedbcc",0.162)}function I1(P,z,f){let v=S2.ShapeUtils.triangulateShape(P.map(([c,H1])=>new S2.Vector2(c,H1)),[]);for(let c of v)_1(K,...c.map((H1)=>D1(...P[H1],f)),F8(z))}let e=Q.sections,g1=(P)=>Q.openings.some(([z,f])=>P>=z&&P<=f),Y2=(P,z)=>(P??Q.openings).some(([f,v])=>z>=f&&z<=v);function d1(P,z,f){return D1(P,z,f)}function E2(P,z){if(z<e[0][0]||z>e.at(-1)[0])return!1;let f=Math.min(e.length-1,Math.round((z-e[0][0])/2));return P>=e[f][1]-0.45&&P<=e[f][3]+0.45}function H2(P,z){let f=P.findIndex((R1)=>R1[0]>=z);if(f<=0)return f===0?P[0]:P.at(-1);let v=P[f-1],c=P[f],H1=(z-v[0])/(c[0]-v[0]);return v.map((R1,d)=>R1+(c[d]-R1)*H1)}let r1=Q.junction.verges;for(let P=1;P<e.length;P++){let[z,f,,v]=e[P-1],[c,H1,,R1]=e[P];if(z<r1[0][0]||c>r1.at(-1)[0]||g1((z+c)/2))continue;let[,d,B1]=H2(r1,z),[,T1,m1]=H2(r1,c);for(let[s1,q1,o1,L1]of[[d,f,H1,T1],[v,B1,m1,R1]])Y1(K,D1(s1,z,0.052),D1(q1,z,0.052),D1(o1,c,0.052),D1(L1,c,0.052),F8("#9a958b"),2)}let D2=(P)=>{let z=e[0][0],f=e.at(-1)[0],v=[];return P.forEach((c,H1)=>{let R1=P[H1-1];if(R1){for(let d of R1[1]<c[1]?[z,f]:[f,z])if((R1[1]-d)*(c[1]-d)<0)v.push([R1[0]+(c[0]-R1[0])*(d-R1[1])/(c[1]-R1[1]),d])}if(c[1]>=z&&c[1]<=f)v.push(c)}),v};for(let P of Q.sides){let z=D2(P.points);if(z.length<2)continue;let f=n(z,1.7),v=P.kind==="footway",c=P.kind==="cycleway";O1(K,f,0,v?2.45:c?3.1:4.4,v?"#9c968c":v0,0.067,v?2:1)}for(let P=1;P<e.length;P++){let[z,f,v,c]=e[P-1],[H1,R1,d,B1]=e[P],T1=(s1,q1,o1,L1,Q2,U2,T2)=>{let F2=Math.max(1,Math.ceil(Math.max(Math.abs(q1-s1),Math.abs(o1-L1))/2));for(let $2=0;$2<F2;$2++){let L2=$2/F2,P2=($2+1)/F2;Y1(K,d1(s1+(q1-s1)*L2,z,Q2),d1(s1+(q1-s1)*P2,z,Q2),d1(L1+(o1-L1)*P2,H1,Q2),d1(L1+(o1-L1)*L2,H1,Q2),F8(U2),T2)}};T1(f,v,d,R1,0.09,v0,1),T1(v,c,B1,d,0.09,v0,1);let m1=(z+H1)/2;if(!Y2(Q.medianGaps,m1))T1(v-0.22,v+0.22,d+0.22,d-0.22,0.16,"#c2baa1",0);if(!Y2(Q.kerbOpenings?.west,m1))T1(f-0.16,f+0.1,R1+0.1,R1-0.16,0.12,"#a8a596",0);if(!Y2(Q.kerbOpenings?.east,m1))T1(c-0.1,c+0.16,B1+0.16,B1-0.1,0.12,"#a8a596",0);if(P%28===0&&!g1(z))for(let[s1,q1]of[[(f+v)/2,1],[(v+c)/2,-1]]){let o1=(Q2,U2)=>D1(s1+U2,z+q1*Q2,0.18),L1=F8("#afd6d9");Y1(B,o1(-1.9,-0.18),o1(-1.9,0.18),o1(0.3,0.18),o1(0.3,-0.18),L1),_1(B,o1(0.3,-0.72),o1(0.3,0.72),o1(2,0),L1)}}function b2(P){let z=Q.openings.find(([c,H1])=>P>=c&&P<=H1),[f,v]=z?[z[0]-20,z[1]+20]:[P-12,P+12];return[H2(e,v)[2]-H2(e,f)[2],v-f]}for(let P of Q.markings)if(P.type==="crosswalk"){let z=P.points.reduce((f,v)=>f+v[1],0)/P.points.length;K1(P.points,P.depth,b2(z))}else if(P.type==="arrow")I1(w0(P),H3,0.16);else C2(P.type,n(P.points,1.4));let K8={profile:n,atDistance:X2,flat:D1,crossing:K1,polygon:I1,link:(P,z,f,v)=>O1(K,n(P,1.8),0,z,f,0.068,v),stroke:(P,z)=>C2(P,n(z,1.4)),beam:(P,z,f,v)=>$1(K,P,z,f,v),quad:(P,z,f,v,c)=>Y1(K,P,z,f,v,F8(c)),band:(P,z,f,v,c,H1,R1)=>{let d=Math.max(1,Math.ceil(Math.max(Math.hypot(z[0]-P[0],z[1]-P[1]),Math.hypot(f[0]-v[0],f[1]-v[1]))/2)),B1=(T1,m1,s1)=>D1(T1[0]+(m1[0]-T1[0])*s1/d,T1[1]+(m1[1]-T1[1])*s1/d,H1);for(let T1=0;T1<d;T1++)Y1(K,B1(P,z,T1),B1(P,z,T1+1),B1(v,f,T1+1),B1(v,f,T1),F8(c),R1)},guideArrow:(P,z)=>{let f=w0({center:P,direction:z,length:3.6,movement:"through"}),v=S2.ShapeUtils.triangulateShape(f.map(([c,H1])=>new S2.Vector2(c,H1)),[]);for(let c of v)_1(B,...c.map((H1)=>D1(...f[H1],0.18)),F8("#afd6d9"))}},V=(P)=>P.reduce((z,f,v)=>v?z+Math.hypot(f[0]-P[v-1][0],f[1]-P[v-1][1]):0,0);B6(U.citySections.map((P)=>({...P,links:P.links.filter((z)=>z.kind!=="cycleway"||V(z.points)>=12)})),K8),N6(U.campusStreets,K8);function _(P,z){return U.citySections.some((f)=>{let[v,c]=f.axis==="x"?[P,z]:[z,P];if(v<f.sections[0][0]||v>f.sections.at(-1)[0])return!1;let[,H1,,,R1]=H2(f.sections,v);return c>=H1-1&&c<=R1+1&&f.crossingStations.some((d)=>Math.abs(d-v)<9)})}function g(P,z){return U.citySections.some((f)=>{let[v,c]=f.axis==="x"?[P,z]:[z,P];if(v<f.sections[0][0]||v>f.sections.at(-1)[0])return!1;let[,H1,,,R1]=H2(f.sections,v);return c>=H1-6&&c<=R1+6})}let M1=Q.markings.filter((P)=>P.type==="crosswalk").map((P)=>{let z=P.points.reduce((f,v)=>f+v[1],0)/P.points.length;return k0(P.points,b2(z))}),t=(P,z)=>M1.some(([f,v])=>{let c=v[0]-f[0],H1=v[1]-f[1],R1=Math.max(0,Math.min(1,((P-f[0])*c+(z-f[1])*H1)/(c*c+H1*H1)));return Math.hypot(f[0]+c*R1-P,f[1]+H1*R1-z)<5});for(let{p:P,axis:z,width:f,marked:v}of U.crossings){let[c,H1]=P,[R1,d]=z,B1=-d,T1=R1;if(E2(c,H1)||t(c,H1)||_(c,H1)||v==="location only"&&g(c,H1))continue;K1([[c-B1*f/2,H1-T1*f/2],[c+B1*f/2,H1+T1*f/2]],3.3)}for(let P of U.imagePaint.filter((z)=>!E2(...z.points[0])))O1(K,n(P.points),0,P.width,P.color,0.121);for(let[,P]of U.curbs){let z=n(P,1);for(let f=1;f<z.length;f++){let v=z[f-1],c=z[f];$1(K,[v.x,F(v.x,v.z)+0.12,v.z],[c.x,F(c.x,c.z)+0.12,c.z],0.145,"#bab6a6")}}let r=[];for(let{p:P,axis:z,width:f}of U.signals){if(r.some((T1)=>Math.hypot(T1[0]-P[0],T1[1]-P[1])<9))continue;r.push(P);let[v,c]=z,H1=P[1]+v*(f/2+0.8),R1=P[0]-c*(f/2+0.8);if(E2(...P)){let[,T1,,m1]=H2(e,H1);R1=c>0?T1-0.7:m1+0.7}let d=F(R1,H1);$1(K,[R1,d,H1],[R1,d+4.5,H1],0.14,W6);let B1=[R1+c*2.8,d+4.35,H1-v*2.8];$1(K,[R1,d+4.35,H1],B1,0.13,W6),$1(K,[B1[0],B1[1]-0.72,B1[2]],B1,0.3,"#404845");for(let T1=0;T1<3;T1++){let m1=[B1[0]-v*0.17,B1[1]-0.13-0.23*T1,B1[2]-c*0.17];$1(K,m1,[m1[0]-v*0.05,m1[1],m1[2]-c*0.05],0.13,["#ad7465","#a79764","#688b75"][T1])}}let U1=N,b1={walk:F8("#8f928e"),fascia:F8("#bec1c0"),soffit:F8("#959a9a"),panel:F8("#c9cbc8"),inner:F8("#b3b5b2"),rail:"#7d878b",pier:"#c2bfb7",tread:F8("#aaa79e"),riser:F8("#8e8b83")},p1=0.9,h1=1.15,l1=(P,z,f)=>[P[0]+z[0]*f,P[1]+z[1]*f],o=(P,z)=>{let f=z[0]-P[0],v=z[1]-P[1],c=Math.hypot(f,v)||1;return[f/c,v/c]},J1=(P,z)=>[P[0],z,P[1]];function n1(P,z,f,v,c){let H1=[c[0]*0.08,c[1]*0.08],d=[P[0]-H1[0],P[1]-H1[1]],B1=[z[0]-H1[0],z[1]-H1[1]],T1=[P[0]+H1[0],P[1]+H1[1]],m1=[z[0]+H1[0],z[1]+H1[1]];Y1(K,J1(T1,f-p1*0.5),J1(m1,v-p1*0.5),J1(m1,v+0.3),J1(T1,f+0.3),b1.panel),Y1(K,J1(d,f),J1(B1,v),J1(B1,v+0.3),J1(d,f+0.3),b1.inner),Y1(K,J1(T1,f+0.3),J1(m1,v+0.3),J1(B1,v+0.3),J1(d,f+0.3),b1.panel);let s1=Math.hypot(z[0]-P[0],z[1]-P[1]),q1=Math.max(1,Math.round(s1/1.5));for(let o1=0;o1<=q1;o1++){let L1=o1/q1,Q2=f+(v-f)*L1,U2=P[0]+(z[0]-P[0])*L1,T2=P[1]+(z[1]-P[1])*L1;$1(K,[U2,Q2+0.3,T2],[U2,Q2+h1,T2],0.06,b1.rail)}for(let o1 of[0.7,h1])$1(K,[P[0],f+o1,P[1]],[z[0],v+o1,z[1]],o1===h1?0.07:0.045,b1.rail)}function O2(P,z,f,v,c,H1=[!0,!0],R1=p1){let d=o(P,z),B1=[-d[1],d[0]],T1=c/2,m1=[P[0]+B1[0]*T1,P[1]+B1[1]*T1],s1=[P[0]-B1[0]*T1,P[1]-B1[1]*T1],q1=[z[0]+B1[0]*T1,z[1]+B1[1]*T1],o1=[z[0]-B1[0]*T1,z[1]-B1[1]*T1];Y1(K,J1(m1,f),J1(q1,v),J1(o1,v),J1(s1,f),b1.walk),Y1(K,J1(m1,f-R1),J1(q1,v-R1),J1(o1,v-R1),J1(s1,f-R1),b1.soffit);for(let[L1,Q2]of[[m1,q1],[s1,o1]])Y1(K,J1(L1,f),J1(Q2,v),J1(Q2,v-R1),J1(L1,f-R1),b1.fascia);if(H1[0])n1(m1,q1,f,v,B1);if(H1[1])n1(s1,o1,f,v,[-B1[0],-B1[1]])}function d2(P,z,f,v,c=p1){let H1=[-z[1],z[0]],R1=v/2,d=[P[0]+H1[0]*R1,P[1]+H1[1]*R1],B1=[P[0]-H1[0]*R1,P[1]-H1[1]*R1];return Y1(K,J1(d,f),J1(B1,f),J1(B1,f-c),J1(d,f-c),b1.fascia),[d,B1]}function q2(P,z,f=0.7){let v=U1(P[0],P[1]);if(z-v<0.3)return;$1(K,[P[0],v,P[1]],[P[0],z,P[1]],f,b1.pier)}for(let P of s?.bridges||[]){let z=P.width,f=-1/0;for(let d of P.decks)for(let B1=1;B1<d.length;B1++)for(let T1=0;T1<=1;T1+=0.05){let m1=d[B1-1][0]+(d[B1][0]-d[B1-1][0])*T1,s1=d[B1-1][1]+(d[B1][1]-d[B1-1][1])*T1;f=Math.max(f,U1(m1,s1))}let v=f+5+p1,c=(d)=>d[0].toFixed(1)+","+d[1].toFixed(1),H1=new Map;for(let d of P.flights){if(!H1.has(c(d.at)))H1.set(c(d.at),[]);H1.get(c(d.at)).push(d)}let R1=new Map;for(let d of P.decks)for(let B1 of[d[0],d.at(-1)])R1.set(c(B1),(R1.get(c(B1))||0)+1);for(let d of P.decks)for(let B1=1;B1<d.length;B1++){let T1=d[B1-1],m1=d[B1],s1=o(T1,m1),q1=[-s1[1],s1[0]],o1=[!1,!1];for(let[L1,Q2,U2]of[[T1,-1,!0],[m1,1,!1]]){if(U2?B1!==1:B1!==d.length-1)continue;let T2=H1.get(c(L1))||[],F2=R1.get(c(L1))>1,$2=T2.length?Math.max(...T2.map((N2)=>N2.width))+0.3:F2?z/2:0.4,L2=l1(L1,s1,Q2*$2);if(O2(U2?L2:L1,U2?L1:L2,v,v,z,[!T2.some((N2)=>N2.dir[0]*q1[0]+N2.dir[1]*q1[1]>0.5),!T2.some((N2)=>N2.dir[0]*q1[0]+N2.dir[1]*q1[1]<-0.5)]),!F2){let[N2,l2]=d2(L2,s1,v,z);if(!T2.some((v2)=>v2.dir[0]*s1[0]*Q2+v2.dir[1]*s1[1]*Q2>0.5))n1(N2,l2,v,v,[s1[0]*Q2,s1[1]*Q2])}let P2=U1(L1[0],L1[1]);$1(K,[L1[0]-q1[0]*z*0.25,P2,L1[1]-q1[1]*z*0.25],[L1[0]-q1[0]*z*0.25,v-p1,L1[1]-q1[1]*z*0.25],0.8,b1.pier),$1(K,[L1[0]+q1[0]*z*0.25,P2,L1[1]+q1[1]*z*0.25],[L1[0]+q1[0]*z*0.25,v-p1,L1[1]+q1[1]*z*0.25],0.8,b1.pier),$1(K,[L1[0]-q1[0]*z*0.42,v-p1-0.35,L1[1]-q1[1]*z*0.42],[L1[0]+q1[0]*z*0.42,v-p1-0.35,L1[1]+q1[1]*z*0.42],0.7,b1.pier)}if(O2(T1,m1,v,v,z),B1<d.length-1){let L1=z/2,Q2=m1,U2=[[-L1,-L1],[L1,-L1],[L1,L1],[-L1,L1]].map(([T2,F2])=>[Q2[0]+s1[0]*T2+q1[0]*F2,Q2[1]+s1[1]*T2+q1[1]*F2]);Y1(K,...U2.map((T2)=>J1(T2,v+0.004)),b1.walk),Y1(K,...U2.map((T2)=>J1(T2,v-p1)),b1.soffit)}}for(let d of P.flights){let{dir:B1,width:T1}=d,m1=P.decks.find((g2)=>c(g2[0])===c(d.at)||c(g2.at(-1))===c(d.at)),s1=m1?c(m1[0])===c(d.at)?o(m1[1],m1[0]):o(m1.at(-2),m1.at(-1)):B1,o1=Math.abs(B1[0]*-s1[1]+B1[1]*s1[0])>0.5?l1(l1(d.at,s1,T1/2+0.15),B1,z/2):l1(d.at,B1,T1+0.3),L1=l1(o1,B1,14),Q2=v-U1(L1[0],L1[1]),U2=Math.max(4,Math.round(Q2/0.155)),T2=Q2/U2,F2=0.3,$2=Math.floor(U2/2),L2=1.6,P2=(g2)=>g2*F2+(g2>$2?L2-F2:0),N2=[-B1[1],B1[0]],l2=T1/2,v2=(g2,o2,y2)=>[o1[0]+B1[0]*g2+N2[0]*l2*y2,o2,o1[1]+B1[1]*g2+N2[1]*l2*y2];for(let g2=0;g2<U2;g2++){let o2=v-(g2+1)*T2,y2=P2(g2),u8=g2===$2-1?P2(g2)+L2:P2(g2)+F2;Y1(K,v2(y2,o2+T2,-1),v2(y2,o2+T2,1),v2(y2,o2,1),v2(y2,o2,-1),b1.riser),Y1(K,v2(y2,o2,-1),v2(y2,o2,1),v2(u8,o2,1),v2(u8,o2,-1),b1.tread)}let Q8=P2(U2-1)+F2;for(let g2 of[-1,1]){let o2=[o1[0]+N2[0]*l2*g2,o1[1]+N2[1]*l2*g2],y2=[o2[0]+B1[0]*Q8,o2[1]+B1[1]*Q8];Y1(K,J1(o2,v),J1(y2,v-Q2+T2),J1(y2,v-Q2-0.35),J1(o2,v-0.75),b1.fascia),n1(o2,y2,v,v-Q2+T2,[N2[0]*g2,N2[1]*g2])}Y1(K,v2(0,v-0.75,-1),v2(0,v-0.75,1),v2(Q8,v-Q2-0.35,1),v2(Q8,v-Q2-0.35,-1),b1.soffit);let I8=l1(o1,B1,P2($2)+L2/2);q2(I8,v-Q2/2-0.3,0.5)}for(let d of P.ramps){let{points:B1,width:T1}=d,m1=[0];for(let L1=1;L1<B1.length;L1++)m1.push(m1[L1-1]+Math.hypot(B1[L1][0]-B1[L1-1][0],B1[L1][1]-B1[L1-1][1]));let s1=U1(...B1.at(-1))+0.05,q1=m1.at(-1),o1=(L1)=>v+(s1-v)*L1/q1;for(let L1=1;L1<B1.length;L1++){let Q2=B1[L1-1],U2=B1[L1],T2=o1(m1[L1-1]),F2=o1(m1[L1]),$2=Math.max(0.45,Math.min(p1,Math.min(T2,F2)-U1(...U2)));if(O2(Q2,U2,T2,F2,T1,[!0,!0],Math.min(T2,F2)-Math.max(U1(...Q2),U1(...U2))<1.6?Math.max(T2,F2)-Math.min(U1(...Q2),U1(...U2)):$2),L1<B1.length-1){let L2=o(Q2,U2),P2=U2,N2=T1/2,l2=[[P2[0]-L2[0]*N2-L2[1]*N2,P2[1]-L2[1]*N2+L2[0]*N2],[P2[0]+L2[0]*N2-L2[1]*N2,P2[1]+L2[1]*N2+L2[0]*N2],[P2[0]+L2[0]*N2+L2[1]*N2,P2[1]+L2[1]*N2-L2[0]*N2],[P2[0]-L2[0]*N2+L2[1]*N2,P2[1]-L2[1]*N2-L2[0]*N2]];Y1(K,...l2.map((v2)=>J1(v2,F2+0.005)),b1.walk)}}for(let L1 of d.columns||[]){let Q2=0,U2=1/0;for(let $2=0;$2<B1.length;$2++){let L2=Math.hypot(B1[$2][0]-L1[0],B1[$2][1]-L1[1]);if(L2<U2)U2=L2,Q2=$2}let T2=0,F2=1/0;for(let $2=1;$2<B1.length;$2++){let L2=B1[$2-1],P2=B1[$2],N2=P2[0]-L2[0],l2=P2[1]-L2[1],v2=Math.hypot(N2,l2)||1,Q8=Math.max(0,Math.min(1,((L1[0]-L2[0])*N2+(L1[1]-L2[1])*l2)/(v2*v2))),I8=Math.hypot(L2[0]+N2*Q8-L1[0],L2[1]+l2*Q8-L1[1]);if(I8<F2)F2=I8,T2=m1[$2-1]+v2*Q8}if(o1(T2)-U1(L1[0],L1[1])>1.8)q2(L1,o1(T2)-p1,0.55)}}}for(let[P,z]of U.sportsPaint)O1(I,n(z,1.65),0,P,H3,0.082);for(let[P,z,f,v]of U.goals){let c=F((P[0]+z[0])/2,(P[1]+z[1])/2)+0.055,H1=(R1,d,B1=0)=>[R1[0]-f[0]*B1,c+d,R1[1]-f[1]*B1];for(let R1 of[P,z])$1(I,H1(R1,0),H1(R1,v),0.1,H3),$1(I,H1(R1,v),H1(R1,v*0.77,1.1),0.07,H3),$1(I,H1(R1,v*0.77,1.1),H1(R1,0,1.5),0.07,H3);$1(I,H1(P,v),H1(z,v),0.1,H3),$1(I,H1(P,v*0.77,1.1),H1(z,v*0.77,1.1),0.07,H3)}let X8=new Map;for(let P of M.values()){if(!X8.has(P.group))X8.set(P.group,[]);X8.get(P.group).push({position:P.p,tint:P.c,surface:P.k,...P.group===I?{across:P.a}:{}})}for(let[P,z]of X8)a.push(P===I?u3(P,B2,z,{position:3,tint:3,surface:1,across:3}):u3(P,P1,z,{position:3,tint:3,surface:1}));I.traverse((P)=>{if(P.isMesh)P.onBeforeRender=i1});for(let P of a)P.setWide(G1);for(let P of[K,I])P.traverse((z)=>{if(z.isMesh)z.renderOrder=t3});M.clear(),X()}return u}import*as z3 from"three";function G6($,J,X,N,U,Q,H,Y=[]){let W=window.CAMPUS,D=[],F=new z3.Vector3,K=null;function I(h){if(!H||h.button>0)return;K={id:h.currentTarget.dataset.id,x:h.clientX,y:h.clientY,pointer:h.pointerId},H.dispatchEvent(new PointerEvent("pointerdown",h)),h.preventDefault()}addEventListener("pointerup",(h)=>{if(!K||h.pointerId!==K.pointer)return;let{id:Q1,x:z1,y:k1}=K;if(K=null,Q1&&Math.hypot(h.clientX-z1,h.clientY-k1)<6)setTimeout(()=>U(Q1))},!0),addEventListener("pointercancel",()=>{K=null});let B=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function M(h){let Q1=J.get(h.id);if(Q1){let k1=h.campus==="thu"&&h.point;return new z3.Vector3(k1?k1[0]:Q1.origin[0],Q1.bounds[4]+1.3,k1?k1[1]:Q1.origin[2])}let z1=h.point;if(!z1){let k1=(h.x-W.screenOrigin[0])/2.1213203436,P1=(h.y-W.screenOrigin[1])/1.0606601718;z1=[(k1+P1)/2,(P1-k1)/2]}return new z3.Vector3(z1[0],N.height(...z1)+0.5,z1[1])}let q={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},E=Object.fromEntries(Object.entries(q).filter(([,h])=>h)),k=new Map;for(let h of $.values()){let Q1=M(h);if(!Number.isFinite(Q1.x)||!Number.isFinite(Q1.z))continue;let z1=B.indexOf(h.district);k.set(h.id,{id:h.id,name:h.name,short:E[h.id],district:h.district,pt:Q1,rank:X.has(h.id)||h.major?-1:z1<0?6:z1,known:!h.unlisted&&!["未命名","待核","未核名","地图单体"].some((k1)=>h.name.includes(k1)),source:h.source,title:[h.name,...h.aliases||[]].join(" · ")})}let O=new Map,L=new Map,w=(h,Q1)=>Math.floor(h/30)+","+Math.floor(Q1/30);for(let h of k.values()){let Q1=w(h.pt.x,h.pt.z);if(!L.has(Q1))L.set(Q1,[]);L.get(Q1).push(h)}for(let h of k.values()){let Q1=Math.floor(h.pt.x/30),z1=Math.floor(h.pt.z/30);for(let k1=-1;k1<=1;k1++)for(let P1=-1;P1<=1;P1++)for(let B2 of L.get(Q1+k1+","+(z1+P1))||[]){if(B2===h||h.name.length<2||B2.name.length<2||!(h.name.includes(B2.name)||B2.name.includes(h.name)))continue;if((h.pt.x-B2.pt.x)**2+(h.pt.z-B2.pt.z)**2>900)continue;if(!O.has(h.id))O.set(h.id,[]);O.get(h.id).push(B2.id)}}let R=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],A=[...k.values()].sort((h,Q1)=>h.rank-Q1.rank),j=R.map(([h,Q1])=>k.has(h)?{...k.get(h),name:Q1||k.get(h).name,priority:!0}:null).filter(Boolean),p=new Set(j.map((h)=>h.id)),b=A.filter((h)=>$.get(h.id)?.major&&!p.has(h.id)),a=420,G1={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},N1=[...k.values()].filter((h)=>h.known&&((h.id in q)||(h.district in G1))&&!p.has(h.id)&&h.name.length>=2&&h.name.length<=12).map((h)=>({...h,weight:h.id in q?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(h.name)?0.8:G1[h.district]})),u=N.info.labels.map(([h,Q1,z1])=>({pt:new z3.Vector3(h,z1-N.info.datum+0.12,Q1),n:z1,name:z1+" m"})),S=N.info.laser.map(([h,Q1,z1,k1,P1,B2,i1])=>({pt:new z3.Vector3(h,N.height(h,Q1)+0.3,Q1),name:z1.toFixed(2)+" m · "+k1,title:P1+" · "+B2+" · "+i1})),x=new Map,Z1=4,s=[],_1=0;function D1(h){let Q1=performance.now();if(Q1-_1<300)return;_1=Q1;let z1=h.getBoundingClientRect();s=[];for(let k1 of Y){let P1=k1.getBoundingClientRect();if(P1.width&&P1.height&&!k1.closest("[hidden]"))s.push([P1.left-z1.left,P1.top-z1.top,P1.right-z1.left,P1.bottom-z1.top])}}function Y1(h,Q1,z1,k1,P1,B2){let i1=h-z1/2-Z1,n=h+z1/2+Z1,m=Q1-k1-2,C1=Q1+2;if(i1<0||n>P1||m<0)return!1;return!s.some(([O1,$1,W1,Z2])=>i1<W1&&n>O1&&m<Z2&&C1>$1)}function j1(h,Q1,z1,k1,P1){D1(Q1);let{clientWidth:B2,clientHeight:i1}=Q1,n=P1.density==="major",m=[],C1=new Set,O1=new Set,$1=0,W1=B2<600,Z2=B2<600?12:28,t1=B2<600?42:55;function V2(e,g1,Y2=!1){if(!e)return;if(F.copy(e.pt),P1.flat&&g1==="name")F.y=N.height(F.x,F.z)+0.5;if(F.project(h),F.z<-1||F.z>1||Math.abs(F.x)>1||F.y<-1||!Y2&&F.y>1)return;let d1=g1==="minor";if(d1)g1="name";let E2=d1?W1?10:12:g1==="name"?W1?10.5:13:g1==="zone"?12:6.5,H2=g1==="name"?Y2?18:6:16,r1=(F.x+1)*B2/2,D2=Y2?Math.max(40,(1-F.y)*i1/2):(1-F.y)*i1/2,b2=(e.name.length*E2+H2)/2,K8=g1==="name"?"marker"+(e.id===k1?" selected":d1?" minor":""):"height-label "+g1,V=K8+(innerWidth>730?"|w|":"|n|")+e.name,_=x.get(V),g=_?_[0]/2+Z1:b2;if(r1<g||r1>B2-g||D2<(_?_[1]+2:23)||D2<23||D2>i1-8||_&&!Y1(r1,D2,_[0],_[1],B2,i1))return;if(!Y2&&n&&g1==="name"&&(D2<Math.min(80,i1*0.16)||D2>i1-Math.min(95,i1*0.12)))return;let M1=d1?6:n?Z2:4,t=d1?26:n?t1:25;if(!Y2&&(C1.has(e.name)||O.get(e.id)?.some((h1)=>O1.has(h1))||m.some(([h1,l1,o])=>Math.abs(h1-r1)<o+b2+M1&&Math.abs(l1-D2)<t)))return;let r=D[$1];if(!r)r=document.createElement("button"),r.type="button",r.onpointerdown=I,r.onclick=(h1)=>{if((!H||h1.detail===0)&&r.dataset.id)U(r.dataset.id)},D.push(r),Q.append(r);if($1++,r.hidden)r.hidden=!1;if(r.className!==K8)r.className=K8;if(r.textContent!==e.name)r.textContent=e.name;if(!_){let h1=[r.offsetWidth,r.offsetHeight];if(h1[0]>0){if(x.set(V,h1),!Y1(r1,D2,h1[0],h1[1],B2,i1)){r.hidden=!0,$1--;return}}}let U1=e.title||e.name,b1=e.id||"",p1=g1==="name"?0:-1;if(r.title!==U1)r.title=U1;if(r.dataset.id!==b1)r.dataset.id=b1;if(r.tabIndex!==p1)r.tabIndex=p1;if(r.style.translate=Math.round(r1)+"px "+Math.round(D2)+"px",m.push([r1,D2,b2]),g1==="name"){if(C1.add(e.name),e.id)O1.add(e.id)}}let K2=P1.density!=="none";if(K2&&P1.zones)for(let e of P1.zones)V2(e,"zone");if(K2){let e=k.get(k1),g1=P1.focusPin?.id===k1?P1.focusPin.pt:null,Y2=e&&P1.top?.(k1);V2(e&&g1?{...e,pt:g1}:e&&Y2>e.pt.y-1.3?{...e,pt:e.pt.clone().setY(Y2+1.3)}:e,"name",!0)}if(P1.laser)for(let e of S)V2(e,"laser");if(P1.contours){for(let e of u)if(e.n%P1.interval===0)V2(e,"contour")}let X2=J.get(k1)?.bounds||$.get(k1)?.bounds,C2=X2?(e)=>e.x>X2[0]-4&&e.x<X2[3]+4&&e.z>X2[2]-4&&e.z<X2[5]+4:()=>!1,K1=A;if(P1.density==="major"){for(let e of b)F.copy(e.pt).project(h),e.distance=F.x**2+F.y**2;K1=[...j,...b.sort((e,g1)=>e.distance-g1.distance)]}let I1=Math.max(4,Math.min(10,Math.round(B2*i1/60000)+1));if(K2)for(let e of K1){if(P1.density==="major"&&C1.size>=I1)break;if(!e.known||e.id===k1||C2(e.pt)||!e.priority&&(z1>680&&e.rank>4||z1>350&&e.rank>7))continue;V2(e,"name")}if(K2&&P1.density==="major"&&z1<a){let e=z1*1.3,g1=P1.center?.x??0,Y2=P1.center?.z??0,d1=[];for(let r1 of N1){if(z1>260&&r1.weight>0.3||Math.abs(r1.pt.x-g1)>e||Math.abs(r1.pt.z-Y2)>e||O1.has(r1.id)||r1.id===k1||C2(r1.pt))continue;if(F.copy(r1.pt).project(h),Math.abs(F.x)>0.92||Math.abs(F.y)>0.92)continue;d1.push([r1.weight+Math.hypot(F.x,F.y*0.8),r1])}d1.sort((r1,D2)=>r1[0]-D2[0]);let E2=B2<600?5:9,H2=0;for(let[,r1]of d1){if(H2>=E2)break;let D2=$1;if(V2(r1.short?{...r1,name:r1.short}:r1,"minor"),$1>D2)H2++}}for(let e=$1;e<D.length;e++)if(!D[e].hidden)D[e].hidden=!0}return{render:j1,anchor:M}}import{Controls as l7,MOUSE as w3,Quaternion as D6,Spherical as I6,TOUCH as k3,Vector2 as m8,Vector3 as $3,Plane as o7,Ray as n7,MathUtils as i7}from"three";var _6={type:"change"},f0={type:"start"},F6={type:"end"},K0=new n7,O6=new o7,s7=Math.cos(70*i7.DEG2RAD),D8=new $3,z8=2*Math.PI,a2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},g0=0.000001;class b0 extends l7{constructor($,J=null){super($,J);if(this.state=a2.NONE,this.enabled=!0,this.target=new $3,this.cursor=new $3,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:w3.ROTATE,MIDDLE:w3.DOLLY,RIGHT:w3.PAN},this.touches={ONE:k3.ROTATE,TWO:k3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new $3,this._lastQuaternion=new D6,this._lastTargetPosition=new $3,this._quat=new D6().setFromUnitVectors($.up,new $3(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new I6,this._sphericalDelta=new I6,this._scale=1,this._panOffset=new $3,this._rotateStart=new m8,this._rotateEnd=new m8,this._rotateDelta=new m8,this._panStart=new m8,this._panEnd=new m8,this._panDelta=new m8,this._dollyStart=new m8,this._dollyEnd=new m8,this._dollyDelta=new m8,this._dollyDirection=new $3,this._mouse=new m8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=a7.bind(this),this._onPointerDown=r7.bind(this),this._onPointerUp=t7.bind(this),this._onContextMenu=Q4.bind(this),this._onMouseWheel=J4.bind(this),this._onKeyDown=Z4.bind(this),this._onTouchStart=K4.bind(this),this._onTouchMove=X4.bind(this),this._onMouseDown=e7.bind(this),this._onMouseMove=$4.bind(this),this._interceptControlDown=Y4.bind(this),this._interceptControlUp=V4.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(_6),this.update(),this.state=a2.NONE}update($=null){let J=this.object.position;if(D8.copy(J).sub(this.target),D8.applyQuaternion(this._quat),this._spherical.setFromVector3(D8),this.autoRotate&&this.state===a2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let X=this.minAzimuthAngle,N=this.maxAzimuthAngle;if(isFinite(X)&&isFinite(N)){if(X<-Math.PI)X+=z8;else if(X>Math.PI)X-=z8;if(N<-Math.PI)N+=z8;else if(N>Math.PI)N-=z8;if(X<=N)this._spherical.theta=Math.max(X,Math.min(N,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(X+N)/2?Math.max(X,this._spherical.theta):Math.min(N,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let U=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Q=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),U=Q!=this._spherical.radius}if(D8.setFromSpherical(this._spherical),D8.applyQuaternion(this._quatInverse),J.copy(this.target).add(D8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Q=null;if(this.object.isPerspectiveCamera){let H=D8.length();Q=this._clampDistance(H*this._scale);let Y=H-Q;this.object.position.addScaledVector(this._dollyDirection,Y),this.object.updateMatrixWorld(),U=!!Y}else if(this.object.isOrthographicCamera){let H=new $3(this._mouse.x,this._mouse.y,0);H.unproject(this.object);let Y=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),U=Y!==this.object.zoom;let W=new $3(this._mouse.x,this._mouse.y,0);W.unproject(this.object),this.object.position.sub(W).add(H),this.object.updateMatrixWorld(),Q=D8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Q!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Q).add(this.object.position);else if(K0.origin.copy(this.object.position),K0.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(K0.direction))<s7)this.object.lookAt(this.target);else O6.setFromNormalAndCoplanarPoint(this.object.up,this.target),K0.intersectPlane(O6,this.target)}else if(this.object.isOrthographicCamera){let Q=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Q!==this.object.zoom)this.object.updateProjectionMatrix(),U=!0}if(this._scale=1,this._performCursorZoom=!1,U||this._lastPosition.distanceToSquared(this.object.position)>g0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>g0||this._lastTargetPosition.distanceToSquared(this.target)>g0)return this.dispatchEvent(_6),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return z8/60*this.autoRotateSpeed*$;else return z8/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){D8.setFromMatrixColumn(J,0),D8.multiplyScalar(-$),this._panOffset.add(D8)}_panUp($,J){if(this.screenSpacePanning===!0)D8.setFromMatrixColumn(J,1);else D8.setFromMatrixColumn(J,0),D8.crossVectors(this.object.up,D8);D8.multiplyScalar($),this._panOffset.add(D8)}_pan($,J){let X=this.domElement;if(this.object.isPerspectiveCamera){let N=this.object.position;D8.copy(N).sub(this.target);let U=D8.length();U*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*U/X.clientHeight,this.object.matrix),this._panUp(2*J*U/X.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/X.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/X.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let X=this.domElement.getBoundingClientRect(),N=$-X.left,U=J-X.top,Q=X.width,H=X.height;this._mouse.x=N/Q*2-1,this._mouse.y=-(U/H)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(z8*this._rotateDelta.x/J.clientHeight),this._rotateUp(z8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),N=0.5*($.pageY+J.y);this._rotateStart.set(X,N)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),N=0.5*($.pageY+J.y);this._panStart.set(X,N)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,N=$.pageY-J.y,U=Math.sqrt(X*X+N*N);this._dollyStart.set(0,U)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),N=0.5*($.pageX+X.x),U=0.5*($.pageY+X.y);this._rotateEnd.set(N,U)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(z8*this._rotateDelta.x/J.clientHeight),this._rotateUp(z8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),N=0.5*($.pageY+J.y);this._panEnd.set(X,N)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,N=$.pageY-J.y,U=Math.sqrt(X*X+N*N);this._dollyEnd.set(0,U),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Q=($.pageX+J.x)*0.5,H=($.pageY+J.y)*0.5;this._updateZoomParameters(Q,H)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new m8,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,X={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:X.deltaY*=16;break;case 2:X.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)X.deltaY*=10;return X}}function r7($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function a7($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function t7($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(F6),this.state=a2.NONE;break;case 1:let J=this._pointers[0],X=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:X.x,pageY:X.y});break}}function e7($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case w3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=a2.DOLLY;break;case w3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=a2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=a2.ROTATE}break;case w3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=a2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=a2.PAN}break;default:this.state=a2.NONE}if(this.state!==a2.NONE)this.dispatchEvent(f0)}function $4($){switch(this.state){case a2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case a2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case a2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function J4($){if(this.enabled===!1||this.enableZoom===!1||this.state!==a2.NONE)return;$.preventDefault(),this.dispatchEvent(f0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(F6)}function Z4($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function K4($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case k3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=a2.TOUCH_ROTATE;break;case k3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=a2.TOUCH_PAN;break;default:this.state=a2.NONE}break;case 2:switch(this.touches.TWO){case k3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=a2.TOUCH_DOLLY_PAN;break;case k3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=a2.TOUCH_DOLLY_ROTATE;break;default:this.state=a2.NONE}break;default:this.state=a2.NONE}if(this.state!==a2.NONE)this.dispatchEvent(f0)}function X4($){switch(this._trackPointer($),this.state){case a2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case a2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case a2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case a2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=a2.NONE}}function Q4($){if(this.enabled===!1)return;$.preventDefault()}function Y4($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function V4($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as S1 from"three";import*as P8 from"three";function L6($,J,X,N,U){let Q=!1,H=null,Y=0,W=new P8.Box3;for(let D of J.models)if(D.signs)W.expandByPoint(new P8.Vector3(...D.bounds.slice(0,3))),W.expandByPoint(new P8.Vector3(...D.bounds.slice(3)));return function(F){let K=J.signTexture;if(!K||H||Q||Date.now()<Y||!F.intersectsBox(W))return;Q=!0,G8(X+K.file+"?v="+J.geometryRevision,{priority:"low"}).then((I)=>{I.anisotropy=8;let B=[],M=[],q=[];for(let O of J.models){let L=O.signs;if(!L)continue;for(let w=0;w<L.length;w+=5){for(let R=0;R<3;R++)B.push(O.origin[R]+L[w+R]/64);M.push(L[w+3]/(16*K.size[0]),L[w+4]/(16*K.size[1]))}}for(let O=0;O<B.length/9;O++){let L=(Y1)=>B.slice(O*9+Y1*3,O*9+Y1*3+3),w=(Y1)=>M.slice(O*6+Y1*2,O*6+Y1*2+2),[R,A,j]=[L(0),L(1),L(2)],[p,b,a]=[w(0),w(1),w(2)],G1=[0,1,2].map((Y1)=>A[Y1]-R[Y1]),N1=[0,1,2].map((Y1)=>j[Y1]-R[Y1]),u=[b[0]-p[0],b[1]-p[1]],S=[a[0]-p[0],a[1]-p[1]],x=u[0]*S[1]-u[1]*S[0]||0.000000000001,Z1=[0,1,2].map((Y1)=>(G1[Y1]*S[1]-N1[Y1]*u[1])/x),s=[0,1,2].map((Y1)=>(N1[Y1]*u[0]-G1[Y1]*S[0])/x),_1=[-(Z1[1]*s[2]-Z1[2]*s[1]),-(Z1[2]*s[0]-Z1[0]*s[2]),-(Z1[0]*s[1]-Z1[1]*s[0])],D1=Math.hypot(..._1)||1;for(let Y1=0;Y1<3;Y1++)q.push(_1[0]/D1,_1[1]/D1,_1[2]/D1)}let E=new P8.BufferGeometry;E.setAttribute("position",new P8.Float32BufferAttribute(B,3)),E.setAttribute("uv",new P8.Float32BufferAttribute(M,2)),E.setAttribute("facing",new P8.Float32BufferAttribute(q,3));let k=new P8.ShaderMaterial({uniforms:{...N,lettering:{value:I}},side:P8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          attribute vec3 facing;
          varying vec2 coord; varying vec3 world; varying vec3 side;
          void main(){coord=uv;world=position;side=facing;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${B8}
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
        `});H=new P8.Mesh(E,k),t8(H,()=>{$.add(H),U()})},()=>{Q=!1,Y=Date.now()+5000})}}function E6($,J,X,N,U){let Q=null,H=null,Y=null,W,D=[],F=new Map;function K(M){for(let q of M)N(q)}function I(){clearTimeout(W),Y?.terminate(),Y=null,K(D),D=[]}function B(M){if(M!==null&&Date.now()<(F.get(M)||0))M=null;if(M===H)return;if(I(),H=M,Q)K(Q.meshes),Q=null;if(M===null)return;W=setTimeout(()=>{let q=$[M],E=q.parts,k=0;Y=new Worker("orbit-worker.js");let O=()=>{F.set(M,Date.now()+30000),I(),H=null,U()};function L(){let[w,R]=E[k];Y.postMessage({key:M,url:"art/3d/parts/"+q.file+"-"+w+".bin.gz"+J,roofs:!0,groups:[[{index:M,origin:q.origin,offset:0,count:R,retint:q.retint}]]})}Y.onerror=O,Y.onmessage=({data:w})=>{if(w.error){O();return}if(w.batch){let R=X(w.batch);R.visible=!1,D.push(R)}if(w.done&&++k===E.length){Q={index:M,meshes:D},D=[],Y.terminate(),Y=null;for(let R of Q.meshes)R.visible=!0;U()}else if(w.done)L()},L()},180)}return{update:B,showing:(M)=>Q?.index===M,requested:()=>H,meshes:()=>Q?.meshes||[]}}import*as y8 from"three";var P6={},y0=6,A6=14;function X0(){return 0}function h0($){let J=(X)=>{let N=X0(X)>0;if(N==="FACADES"in $.defines)return;if(N)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(Z8.tier),O8(J)}function H4($,J){let X=P6[J.includes("tsinghua")?"thu":"pku"]||{},N=new Float32Array($.length*y0*4);for(let[Q,H]of $.entries()){let Y=X[H.id];if(!Y)continue;let W=Q*y0*4,D=Y.ent||[],F=D[0]||[0,0,-1,0],K=D[1]||[0,0,-1,0];N.set([H.bounds[1],Y.fh,Y.g,Y.st],W),N.set([Y.wall[0]/255,Y.wall[1]/255,Y.wall[2]/255,Y.sty+16*(Y.flat||0)],W+4),N.set([Y.w[0],Y.w[1],Y.w[2],Y.w[3]],W+8),N.set([Y.frame[0]/255,Y.frame[1]/255,Y.frame[2]/255,Y.px],W+12),N.set([Y.pz,F[0],F[1],F[2]*8+F[3]],W+16);let I=Y.base?(Y.base[0]>>3<<10|Y.base[1]>>3<<5|Y.base[2]>>3)*4+(Y.bs||1):0;N.set([K[0],K[1],K[2]*8+K[3],I],W+20)}let U=new y8.DataTexture(N,y0,$.length,y8.RGBAFormat,y8.FloatType);return U.needsUpdate=!0,U}function C6($,J){let X={facadeTex:{value:H4($,J)},facadeLevel:{value:X0(Z8.tier)}};return O8((N)=>{X.facadeLevel.value=X0(N)}),X}var q6=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,T6=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${A6}.)return f;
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
}`;function R6($,J,X){let U=(P6[X.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!U||!U.ent||X0(Z8.tier)===0)return null;let Q=[],H=[],Y=[0.8,0.79,0.76],W=[0.7,0.69,0.66];function D(K,I,B,M,q,E,k){let O=[[K,I,B],[M,I,B],[M,q,B],[K,q,B],[K,I,E],[M,I,E],[M,q,E],[K,q,E]],L=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[w,R,A,j]of L)for(let p of[w,R,A,w,A,j])Q.push(...O[p]),H.push(k[0]*255,k[1]*255,k[2]*255,A6)}for(let[K,I,B,M]of U.ent){let j=function(p,b,a,G1,N1,u,S){let x=[K+k*p+q*a,K+k*b+q*a,K+k*b+q*G1,K+k*p+q*G1],Z1=[I+O*p+E*a,I+O*b+E*a,I+O*b+E*G1,I+O*p+E*G1];D(Math.min(...x),N1,Math.min(...Z1),Math.max(...x),u,Math.max(...Z1),S)},q=B===0?1:B===1?-1:0,E=B===3?1:B===4?-1:0,k=E,O=-q,L=$.bounds[1],w=M/2+0.7,R=M>3?2.2:1.6,A=Math.min(U.g-0.25,3.05);if(j(-w,w,-0.4,R,L+A-0.22,L+A,Y),M>3)j(-w+0.15,-w+0.4,R-0.35,R-0.1,L,L+A-0.22,W),j(w-0.4,w-0.15,R-0.35,R-0.1,L,L+A-0.22,W);for(let p=0;p<3;p++)j(-w+0.2-p*0.12,w-0.2+p*0.12,-0.3,0.5+(p+1)*0.32,L-0.02,L+0.38-p*0.12,W)}let F=new y8.BufferGeometry;return F.setAttribute("position",new y8.BufferAttribute(new Float32Array(Q),3)),F.setAttribute("tint",new y8.BufferAttribute(new Uint8Array(H),4,!0)),F.setAttribute("owner",new y8.BufferAttribute(new Uint16Array(Q.length/3).fill(J),1)),F.computeBoundingSphere(),F.computeBoundingBox(),F}import*as h8 from"three";function S6($,J){let X=1/0,N=1/0,U=1/0,Q=-1/0,H=-1/0,Y=-1/0;for(let W=0;W<J.length;W+=3){let D=J[W],F=J[W+1],K=J[W+2];if(D<X)X=D;if(D>Q)Q=D;if(F<N)N=F;if(F>H)H=F;if(K<U)U=K;if(K>Y)Y=K}if(!(X<=Q)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new h8.Box3(new h8.Vector3(X,N,U),new h8.Vector3(Q,H,Y)),$.boundingSphere=new h8.Sphere(new h8.Vector3((X+Q)/2,(N+H)/2,(U+Y)/2),Math.hypot(Q-X,H-N,Y-U)/2)}function j6($){let J=1/0,X=1/0,N=1/0,U=-1/0,Q=-1/0,H=-1/0;for(let Y=0;Y<$.length;Y+=3){let W=$[Y],D=$[Y+1],F=$[Y+2];if(W<J)J=W;if(W>U)U=W;if(D<X)X=D;if(D>Q)Q=D;if(F<N)N=F;if(F>H)H=F}return J<=U?new h8.Box3(new h8.Vector3(J,X,N),new h8.Vector3(U,Q,H)):new h8.Box3}import*as J2 from"three";var B4=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],N4=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],W4=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],M4=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class u0 extends Error{}var l3=null;function U4(){if(l3)return l3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};l3=class{constructor(X){this.real=X,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=l3.prototype;for(let X of W4)if(X in $)J[X]=function(...N){this.ops.push(1,X,N)};for(let X of B4)if(X in $)J[X]=function(...N){if(this.ops.push(1,X,N),this.mirror[X](...N),X==="save")this.stack.push({...this.state});else if(X==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let X of N4)if(X in $)J[X]=function(...N){return this.real[X](...N)};for(let X of M4)if(X in $)Object.defineProperty(J,X,{get(){return X in this.state?this.state[X]:this.real[X]},set(N){this.state[X]=N,this.ops.push(0,X,N)}});for(let X of Object.getOwnPropertyNames($))if(!(X in J)&&typeof Object.getOwnPropertyDescriptor($,X).value==="function")J[X]=()=>{throw new u0(X)};return l3}var Q0=null;function z6($,J,X){let N=U4();if(!Q0){let Q=document.createElement("canvas");Q.width=Q.height=1,Q0=Q.getContext("2d")}Q0.setTransform($.getTransform());let U=new N($);U.mirror=Q0;try{J(U,...X)}catch(Q){if(Q instanceof u0)return null;throw Q}return U.ops}function k6($,J,X,N){let U=X;while(U<J.length){let Q=Math.min(J.length,U+1536);for(;U<Q;U+=3)if(J[U]===0)$[J[U+1]]=J[U+2];else $[J[U+1]](...J[U+2]);if(performance.now()>=N)break}return U}function p0($){let J=0,X=new Set;return $.traverse((N)=>{if(!N.isMesh)return;let U=N.geometry,Q=N.material.uniforms?.map?.value,H=Q?.image;if(!X.has(U)){X.add(U);for(let Y of[...Object.values(U.attributes),U.index])J+=Y?.array.byteLength||0}if(H&&!X.has(Q))X.add(Q),J+=H.width*H.height*4*4/3}),Math.round(J)}function w6($){$.traverse((J)=>{if(J.isMesh)J.geometry.dispose(),J.material.uniforms?.map?.value?.dispose()})}function x6($,J){let X=$.reduce((U,Q)=>U+Q.bytes,0),N=[];for(let U of $.filter((Q)=>!Q.keep).sort((Q,H)=>Q.used-H.used)){if(X<=J)break;N.push(U),X-=U.bytes}return N}function v6($,J,X){$.updateMatrixWorld(!0);let N=new Map;$.traverse((Q)=>{if(Q.isMesh&&Q.geometry?.attributes.position)N.set(Q.geometry,(N.get(Q.geometry)||0)+1)});let U=0;return $.traverse((Q)=>{if(!Q.isMesh||Q.isInstancedMesh||!Q.geometry?.attributes.position)return;let H=Q.matrixWorld.elements,Y=Q.geometry.attributes.position;if(Math.abs(H[1])>0.000001||Math.abs(H[9])>0.000001||Math.abs(H[4])>0.000001||Math.abs(H[6])>0.000001||!(H[5]>0))return;let W=Y,D=!1;for(let F=0;F<Y.count;F++){let K=Y.getX(F),I=Y.getY(F),B=Y.getZ(F),M=H[1]*K+H[5]*I+H[9]*B+H[13];if(M>X+0.12)continue;let q=H[0]*K+H[4]*I+H[8]*B+H[12],E=H[2]*K+H[6]*I+H[10]*B+H[14],k=J(q,E);if(!(M-k>0.1))continue;if(!D){if(N.get(Q.geometry)>1)Q.geometry=Q.geometry.clone(),N.set(Q.geometry,1);W=Q.geometry.attributes.position,D=!0}W.setY(F,I+(k-0.05-M)/H[5]),U++}if(D)W.needsUpdate=!0,Q.geometry.computeBoundingBox(),Q.geometry.computeBoundingSphere()}),U}var X3=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-b9ze85wa.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-n6bx4pvm.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-yk3y4tav.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-d4qdjepy.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-bm3yrt9c.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-e6fnk0vb.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-yjwk0fda.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-e129c0sp.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-033053y3.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-bcgw8ccx.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-c83xjvbf.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-6arvmgkn.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-gpqzx8c4.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-2ef83hg8.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-4v95tf25.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-qyn8a9fb.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-m6vyyp08.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-gqeh84wv.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-gqeh84wv.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-gqeh84wv.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-gqeh84wv.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-gqeh84wv.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-gqeh84wv.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-kh4etvhq.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-43tb9fqk.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-2mqgaza1.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-1dg3hcfx.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-rqx6wnjd.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-rehzs2mz.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-rehzs2mz.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-rehzs2mz.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-rehzs2mz.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-zb849hea.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-zb849hea.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-6tmj2c9e.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-hfttdcdf.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-je7p9fda.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-1bj5rg9s.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-2szgnjng.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-mkzb6yea.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-5txzj4tb.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-ybzgfhyw.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-d3kr1jxa.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-kpy02q27.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-0ah9y4x4.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-1wkhmcj4.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-k9p2g74z.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-z7dwag3s.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-skb50ra8.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-skb50ra8.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-skb50ra8.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-bwneecs1.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-r9dhv1aa.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-r9dhv1aa.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-r9dhv1aa.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-r9dhv1aa.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-r9dhv1aa.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-r9dhv1aa.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-nv549nkv.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-nv549nkv.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-nv549nkv.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-nv549nkv.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-nw2ez8cj.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-6rd0e8hm.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-72069149.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-g5n9sq2h.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-n2a2c5wk.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-013c90xz.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-kqyza7g5.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-3cgxa8h2.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-5p6t9epk.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-d47h6gj1.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-ffgwpc32.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-yr9cpwhm.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-sedcp30r.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-yr2af57f.js")},{id:"thu-xuetang-plaza",campus:"thu",replaces:[],at:[1598.1,-917.5],radius:48,base:"way/158112141",load:()=>import("./xuetang-plaza-z1wy20ym.js")},{id:"thu-music-hall",view:{azimuth:0,front:[1572,-938.5],wall:15.4},campus:"thu",replaces:["way/226671400"],load:()=>import("./xuetang-wing-046jh9md.js").then(($)=>({default:$.MUSIC}))},{id:"thu-history-museum",view:{azimuth:0,front:[1597.2,-960.4]},campus:"thu",replaces:["way/226671389"],load:()=>import("./xuetang-wing-046jh9md.js").then(($)=>({default:$.MUSEUM}))},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-rz5hsp5r.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-jxf3te45.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-cdpcy0c7.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-7sv8kqtg.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-60ccs2xr.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-pq630g3d.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-1sq39h6a.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-cf5zm1kh.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-kknshmac.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-7czp3w2j.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-1ryg6bza.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-b47tzmy7.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-w4vp3e0r.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-r0hrfd3a.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-r0hrfd3a.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-r0hrfd3a.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-6zghjkgy.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-qm257mmw.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-3h811gxg.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-rd532sp7.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-01v8ztj0.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-m7dn0b72.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-dbdydzt4.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-dbdydzt4.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-392qcmah.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-bts0fcxy.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-tnxgk9zn.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-40e90cmw.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-vmzztsty.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-aar77f2e.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-kj2d2qng.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-zs1mxn3m.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-7rx4v0sr.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-jbm59p5j.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-pkhh6kr7.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-er1rcwm2.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-qt9g1d3v.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-evrskedt.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-74t4ntmh.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-pvtdeg9a.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-estqdt9b.js")}],m0=[8000,20000,40000],f6=[[453.4,134.8,7]];function d0($){let J=X3.find((X)=>X.view&&(X.replaces.includes($)||X.place===$||X.clip?.model===$));return J?{tilt:25,...J.view}:null}function g6($={}){let J={...w1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new J2.Vector3(...y6($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new J2.Vector2(0,1)},flood:{value:new J2.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new J2.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},X={};if($.fine)X.FINE=1;if($.flat)X.FLAT=1;if($.batch)X.BATCH=1;if($.vine)X.VINE=1;if($.lawn)X.LAWN=1;if($.roofTiles)X.ROOF_TILES=1;return new J2.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??J2.FrontSide,defines:X,vertexShader:`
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
      ${B8}
      uniform sampler2D map;uniform float hasMap,snowCover,wetness,alphaCut,glow,fillAmount,groundLevel,planSide;uniform vec3 tintColor;uniform vec3 flood;
      varying vec3 world,vNormal,vColor,vLocal;varying vec2 vUv;varying float vGlow;
      // Seasonal parts: set by the material up close, by the glow code in the batch (see bake()).
      #ifdef LAWN
      const float plant=1.;
      #elif defined(VINE)
      const float plant=2.;
      #elif defined(BATCH)
      #define plant floor(vGlow*255.+.5)
      #else
      const float plant=0.;
      #endif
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
        #if defined(LAWN) || defined(BATCH)
        // Turf and earth mounds (opts.lawn): green parts take the campus lawns' seasons
        // (orbit-geography.js meadow tint): lime in spring, warm in autumn, dry straw in winter.
        if(plant==1. && envPhysical>.5 && ink.g>ink.r+.04 && ink.g>ink.b+.04){
          vec3 meadow=ink*mix(vec3(.96,1.03,.99),vec3(1.10,1.07,.94),envPhenology.y);
          meadow=mix(meadow,ink*vec3(1.19,.99,.79),envPhenology.z);
          ink=mix(meadow,vec3(.68,.64,.50)*(.82+.20*ink.g),envPhenology.w*.72);
        }
        #endif
        #if defined(VINE) || defined(BATCH)
        // Deciduous climbers (opts.vine): leaf-green parts (g clearly above r and b) and wisteria
        // purple parts (b above g, r above g) follow the shared phenology. Bloom when the leaf-out
        // is nearly done while the spring flush is still on: ≈ 20 Apr – 10 May in Beijing.
        // Leaves May–Oct, yellow in October (like the trees, not from the first days of September);
        // bare otherwise. Other colours (posts, trellis) stay.
        if(plant==2.){
          float x=envPhenology.x,bloom=smoothstep(.85,.97,x)*smoothstep(.12,.25,envPhenology.y),leaf=envPhenology.z>.05?smoothstep(.40,.50,x):smoothstep(.93,.99,x);   // autumn: hold until ≈ 1 Nov
          bool green=ink.g>ink.r+.04 && ink.g>ink.b+.04,purple=ink.b>ink.g+.04 && ink.r>ink.g;
          if(purple && bloom<.5){
            if(leaf<.5 || dot(ink,vec3(.3,.59,.11))>.6)discard;   // racemes (pale) go with the bloom
            ink=vec3(.36,.50,.23);green=true;
          }
          if(green){if(leaf<.5)discard;ink=mix(ink,vec3(.60,.55,.29),.85*smoothstep(.55,1.,envPhenology.z));}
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
      }`})}var c0=new WeakMap;function b6($){if(c0.has($))return c0.get($);let J=$.image,X=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),N=()=>[1,1,1,1];try{let U=document.createElement("canvas");U.width=U.height=X;let Q=U.getContext("2d",{willReadFrequently:!0});Q.drawImage(J,0,0,X,X);let H=Q.getImageData(0,0,X,X).data,Y=new Float64Array((X+1)*(X+1)*4);for(let F=0;F<X;F++)for(let K=0;K<X;K++)for(let I=0;I<4;I++){let B=((F+1)*(X+1)+K+1)*4+I;Y[B]=H[(F*X+K)*4+I]/255+Y[B-4]+Y[B-(X+1)*4]-Y[B-(X+1)*4-4]}let W=(F,K,I,B,M)=>{let q=(I-F)*(B-K);for(let E=0;E<4;E++)M[E]+=Y[(B*(X+1)+I)*4+E]-Y[(K*(X+1)+I)*4+E]-Y[(B*(X+1)+F)*4+E]+Y[(K*(X+1)+F)*4+E];return q},D=(F,K)=>{if(K-F>=1)return[[0,X]];let I=F-Math.floor(F),B=I+(K-F),M=Math.floor(I*X),q=Math.max(M+1,Math.ceil(B*X));return q<=X?[[M,q]]:[[M,X],[0,q-X]]};N=(F,K,I,B)=>{let M=[0,0,0,0],q=0;if($.flipY){let E=1-B;B=1-K,K=E}for(let[E,k]of D(F,I))for(let[O,L]of D(K,B))q+=W(E,O,k,L,M);return M.map((E)=>E/Math.max(1,q))}}catch{}return c0.set($,N),N}function G4($,J){let X=[],N=[],U=[],Q=[];$.updateMatrixWorld(!0);let H=new J2.Vector3;return $.traverse((Y)=>{if(!Y.isMesh)return;let W=Y.geometry.index?Y.geometry.toNonIndexed():Y.geometry,D=Y.material.uniforms||{},F=W.attributes.position,K=W.attributes.color,I=W.attributes.uv,B=D.hasMap?.value>0.5?D.map.value:null,M=B?b6(B):null,q=D.tintColor?.value||{x:1,y:1,z:1},E=D.glow?.value||0,k=D.flood?.value,O=Y.material.defines?.LAWN?1:Y.material.defines?.VINE?2:0;for(let L=0;L+2<F.count;L+=3){let w=[1,1,1,1];if(M&&I){let R=[I.getX(L),I.getX(L+1),I.getX(L+2)],A=[I.getY(L),I.getY(L+1),I.getY(L+2)];w=M(Math.min(...R),Math.min(...A),Math.max(...R)+0.0001,Math.max(...A)+0.0001)}for(let R=L;R<L+3;R++){H.fromBufferAttribute(F,R).applyMatrix4(Y.matrixWorld),X.push(H.x,H.y,H.z);let A=K?K.getX(R):1,j=K?K.getY(R):1,p=K?K.getZ(R):1;N.push(A*q.x*w[0],j*q.y*w[1],p*q.z*w[2]);let b=k?.x>0?k.x*Math.exp(-Math.max(0,H.y-k.y)/k.z)*(0.3*A*q.x*w[0]+0.59*j*q.y*w[1]+0.11*p*q.z*w[2])*1.1:0,a=E*(1-w[3])+b;U.push(a>=0.012?a:O/255),Q.push(J)}}}),{pos:X,col:N,glow:U,slots:Q}}function y6($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function D4($,J){let X=[],N=0;for(let K of $){let I=K.geometry;if(I.index)I=I.toNonIndexed();if(K.matrix)I=I.clone().applyMatrix4(K.matrix);if(!I.attributes.normal)I.computeVertexNormals();let B=I.attributes.position.array,M=I.attributes.normal.array,q=I.attributes.uv?.array,E=B.length/3;if(K.uv){let[k,O,L,w]=K.uv,R=new Float32Array(E*2);for(let A=0;A<E;A++){let j=q?Math.min(1,Math.max(0,q[2*A])):0.5,p=q?Math.min(1,Math.max(0,q[2*A+1])):0.5;R[2*A]=k+j*L,R[2*A+1]=O+(1-p)*w}q=R}X.push({part:K,p:B,n:M,uv:q,count:E}),N+=E}let U=new Float32Array(N*3),Q=new Float32Array(N*3),H=new Float32Array(N*3),Y=new Float32Array(N*2),W=0;for(let{part:K,p:I,n:B,uv:M,count:q}of X){if(U.set(I,W*3),Q.set(B.length===I.length?B:B.subarray(0,I.length),W*3),K.colors)H.set(K.colors.length>q*3?K.colors.slice(0,q*3):K.colors,W*3);else{let[E,k,O]=y6(K.color??16777215);for(let L=W*3,w=(W+q)*3;L<w;L+=3)H[L]=E,H[L+1]=k,H[L+2]=O}if(M)Y.set(M.length>q*2?M.subarray(0,q*2):M,W*2);W+=q}let D=new J2.BufferGeometry;D.setAttribute("position",new J2.BufferAttribute(U,3)),D.setAttribute("normal",new J2.BufferAttribute(Q,3)),D.setAttribute("color",new J2.BufferAttribute(H,3)),D.setAttribute("uv",new J2.BufferAttribute(Y,2)),D.computeBoundingSphere(),D.computeBoundingBox();let F=new J2.Mesh(D,J);return F.layers.enable(2),F}function I4($){let J=0;return $.traverse((X)=>{if(X.isMesh){let N=X.geometry;J+=(N.index?N.index.count:N.attributes.position.count)/3}}),J}function c8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let X=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let N of X){for(let U of Object.keys(N.uniforms||{}))if(U==="map"&&N.uniforms.map.value)N.uniforms.map.value.dispose();N.dispose()}})}function h6($,J,X,N,U=()=>{}){let Q=0,H=120,Y=()=>{if(!Q)Q=setTimeout(()=>{Q=0,U()},H)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let W=new J2.Group;W.name="landmarks",$.add(W);let D=new J2.Frustum,F=new J2.Matrix4,K=[];for(let V of X3){if(!V.load)continue;let _=J.find((p1)=>p1.campus===V.campus);if(!_)continue;let g=V.replaces.map((p1)=>_.models.find((h1)=>h1.id===p1)).filter(Boolean);if(V.replaces.length&&!g.length)continue;let M1=V.clip&&_.models.find((p1)=>p1.id===V.clip.model);if(V.clip&&!M1)continue;if(M1&&!g.length)g.push(M1);let t=(p1)=>_.models.find((h1)=>h1.id===p1.base)?.bounds[1]??X(...p1.at),r=new J2.Box3;if(g.length&&!V.at)for(let p1 of g)r.expandByPoint(new J2.Vector3(...p1.bounds.slice(0,3))),r.expandByPoint(new J2.Vector3(...p1.bounds.slice(3)));else{let[p1,h1]=V.at,l1=X(p1,h1),o=V.radius;r.set(new J2.Vector3(p1-o,l1-1,h1-o),new J2.Vector3(p1+o,l1+o*1.5,h1+o))}let U1=g[0],b1=U1?{origin:U1.origin,bounds:U1.bounds,ground:U1.bounds[1],center:{x:(U1.bounds[0]+U1.bounds[3])/2,z:(U1.bounds[2]+U1.bounds[5])/2},size:{x:U1.bounds[3]-U1.bounds[0],y:U1.bounds[4]-U1.bounds[1],z:U1.bounds[5]-U1.bounds[2]}}:{origin:[V.at[0],t(V),V.at[1]],bounds:r.min.toArray().concat(r.max.toArray()),ground:t(V),center:{x:V.at[0],z:V.at[1]},size:{x:V.radius*2,y:V.radius*1.5,z:V.radius*2}};K.push({spec:V,region:_,anchor:b1,box:r,size:r.getSize(new J2.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:K.length,baked:null})}let I=Math.max(1,K.length),B=new Uint8Array(I).fill(255),M=new J2.DataTexture(B,I,1,J2.RedFormat,J2.UnsignedByteType);M.needsUpdate=!0;let q=g6({batch:!0,flat:!0,side:J2.DoubleSide,snow:0.8,wet:0.4,hidden:M,hiddenCount:I}),E=new Map,k=!1;function O(V,_){return L(V,_?1:0)}function L(V,_){return R(V,_>=1?255:Math.round(Math.max(0,_)*127))}function w(V,_){return R(V,_<=0?255:_>=1?0:128+Math.round(_*126))}function R(V,_){if(B[V.slot]===_)return!1;return B[V.slot]=_,M.needsUpdate=!0,!0}function A(){for(let V of K)if(V.target==="far"&&V.shown!=="far"&&(V.shown!==null||!V.hidden)&&a(V))x(V,"far")}let j=260,p=new Set,b=0,a=(V)=>{let _=E.get(V.spec.campus);return Boolean(V.baked&&_?.mesh&&!_.dirty&&_.mesh.parent)};function G1(V){let _=p.delete(V);V.fade=null;let g=V.built.get("prev");if(g&&V.shown!=="prev")V.built.delete("prev"),W.remove(g),c8(g),_=!0;for(let[M1,t]of V.built){let r=M1===V.shown,U1=t.userData.fade?.value;if(t.visible!==r||U1&&(U1.x!==0||U1.y!==1))_=!0;t.visible=r,U1?.set(0,1)}return O(V,V.shown!=="far")||_}function N1(V){b=0;for(let _ of p){let g=_.fade,M1=Math.min(1,q3(g,V,g.duration)/g.duration);if(M1>=1){u(_);continue}if(g.voxels){let r=g.voxels!=="near";for(let[U1,b1]of _.built)if(b1.visible=U1===g.to,U1===g.to)b1.userData.fade?.value.set(...r?[0,M1]:[1-M1,1]);if(g.to!=="far")O(_,!0);else if(r)w(_,M1);else L(_,1-M1);continue}let t=g.to==="far"?1-M1:M1;for(let[r,U1]of _.built){let b1=r===g.to?!0:r===g.from?!1:null;if(U1.visible=b1!==null,b1!==null)U1.userData.fade?.value.set(...b1===(g.to!=="far")?[0,t]:[t,1])}if(g.to==="far"||g.from==="far")L(_,t);else O(_,!0)}if(N(),p.size)b=requestAnimationFrame(N1)}function u(V){let _=V.fade;if(G1(V),V.clipAfter)V.clipAfter=!1,i1(V);if(_.voxels||_.from!=="far"&&_.from!==null)Y()}function S(V,_){if(V.fade=_,G3()){u(V),N();return}if(p.add(V),!b)b=requestAnimationFrame(N1)}function x(V,_){if(V.fade?.to===_)return;if(V.ahead===_)V.ahead=void 0,X2.delete(V);let g=V.fade?V.fade.to:V.shown;if(g===null&&V.hidden&&B[V.slot]===0&&a(V))g="far";let M1=V.fade?G1(V):!1,t=_==="far"?a(V):V.built.has(_),r=g!==null&&(g==="far"?a(V):V.built.has(g));if(_==="far"&&!t&&r){if(M1)N();return}if(_==="far"&&!t&&g===null&&!V.hidden){if(M1)N();return}if(g===null&&t&&Z1(V,_))return;if(Y2(V),V.shown=_,Y2(V),t)i1(V);if(g===_||!t||!r){if(G1(V)||M1)N();return}if(S(V,{from:g,to:_,start:performance.now(),duration:j}),_!=="far")Y()}function Z1(V,_){if(V.hidden&&(V.spec.replaces.length||V.spec.clip))return!1;let g=V.region.architecture,M1=new Set(V.spec.replaces.map((U1)=>g.level(U1))),t=!V.spec.replaces.length||V.spec.clip?"none":M1.size===1?[...M1][0]:null;if(!t){if(V.voxelTries=(V.voxelTries||0)+1,V.voxelTries>4)return!1;for(let U1 of V.spec.replaces)if(g.level(U1)==="near")g.yieldTo(U1);return clearTimeout(V.voxelTimer),V.voxelTimer=setTimeout(()=>{if(V.shown===null&&V.target===_&&!V.fade)x(V,_)},j+80),!0}V.voxelTries=0;let r=j;if(V.spec.clip)V.clipAfter=!0;else{for(let U1 of V.spec.replaces)g.replace(U1,!0,r);V.hidden=!0}return V.shown=_,Y2(V),Y(),S(V,{from:null,to:_,start:performance.now(),duration:r,voxels:t}),!0}function s(){k=!1;for(let[V,_]of E){if(!_.dirty)continue;_.dirty=!1;let g=K.filter((o)=>o.spec.campus===V&&o.baked),M1=g.reduce((o,J1)=>o+J1.baked.slots.length,0),t=new Float32Array(M1*3),r=new Float32Array(M1*3),U1=new Float32Array(M1),b1=new Float32Array(M1),p1=0;for(let o of g)t.set(o.baked.pos,p1*3),r.set(o.baked.col,p1*3),U1.set(o.baked.glow,p1),b1.set(o.baked.slots,p1),p1+=o.baked.slots.length;let h1=new J2.BufferGeometry;h1.setAttribute("position",new J2.BufferAttribute(t,3)),h1.setAttribute("color",new J2.BufferAttribute(r,3)),h1.setAttribute("glowAmount",new J2.BufferAttribute(U1,1)),h1.setAttribute("slot",new J2.BufferAttribute(b1,1)),h1.setAttribute("normal",new J2.BufferAttribute(new Float32Array(M1*3),3)),h1.setAttribute("uv",new J2.BufferAttribute(new Float32Array(M1*2),2));let l1=new J2.Box3;for(let o of g)l1.union(o.baked.box);if(h1.boundingBox=l1,h1.boundingSphere=l1.isEmpty()?new J2.Sphere:l1.getBoundingSphere(new J2.Sphere),_.mesh)_.mesh.geometry.dispose(),_.mesh.geometry=h1;else{_.mesh=new J2.Mesh(h1,q),_.mesh.renderOrder=e8,_.mesh.layers.enable(2),_.mesh.userData.batch=V,_.mesh.frustumCulled=!0;let o=_.mesh;t8(o,()=>{W.add(o),A(),Y(),N()})}}A(),Y(),N()}function _1(V,_){let g=G4(_,V.slot);return g.box=j6(g.pos),g.textureSize=f2().textureSize,c8(_),g}function D1(V,_){V.baked=_?_1(V,_):V.prebaked,V.prebaked=null;let g=E.get(V.spec.campus)||{mesh:null,dirty:!1};if(E.set(V.spec.campus,g),g.dirty=!0,!k)k=!0,setTimeout(s,120)}function Y1(V,_,g=!1){let t=f2().textureSize,r=[];return r.fade={value:new J2.Vector2(0,1)},{THREE:J2,detail:_,budget:m0[_],anchor:V.anchor,ground:X,textureSize:t,paints:r,material:(U1)=>g6({fade:r.fade,ground:V.anchor.ground,planSide:Math.min(V.anchor.size.x,V.anchor.size.z),...V.spec.floodlit?{flood:{strength:V.spec.floodlit,base:V.anchor.ground,reach:V.spec.floodReach}}:{},...U1}),merge:D4,dispose:c8,canvas(U1,b1,p1){let h1=Math.min(1,t/Math.max(U1,b1)),l1=document.createElement("canvas");l1.width=Math.max(1,Math.round(U1*h1)),l1.height=Math.max(1,Math.round(b1*h1));let o=l1.getContext("2d",{willReadFrequently:!0});o.scale(h1,h1);for(let n1 of[p1].flat())r.push({c:o,draw:n1,args:[U1,b1]});let J1=new J2.CanvasTexture(l1);return r.textures=[...r.textures||[],J1],J1.flipY=!1,J1.anisotropy=4,J1.wrapS=J1.wrapT=J2.RepeatWrapping,J1}}}let j1=null;function h(V,_,g=!1){let M1=g?"far":_,t=f2().textureSize,r=V.prebuilt.get(M1);if(r){if(V.prebuilt.delete(M1),r.textureSize===t)return r.object;c8(r.object)}if(j1)return null;try{let U1=Y1(V,_,g),b1=V.module.build(U1);if(V.module.footing!==!1)v6(b1,X,V.anchor.ground);b1.userData.fade=U1.paints.fade;let p1=I4(b1);if(p1>m0[_])console.warn("Landmark",V.spec.id,"detail",_,"uses",p1,"triangles (budget",m0[_]+")");let h1=[...U1.paints];if(g)for(let l1 of U1.paints.textures||[])h1.push(()=>b6(l1));if(!h1.length)return b1;return j1={entry:V,key:M1,object:b1,steps:h1,textures:U1.paints.textures||[],textureSize:t,bake:g},null}catch(U1){return console.error("Landmark",V.spec.id,U1),V.failed=Date.now()+60000,null}}function Q1(V=8){let _=j1,g=performance.now(),M1=g+V;try{do{if(_.ops){if(_.at=k6(_.ops.c,_.ops.list,_.at,M1),_.at<_.ops.list.length)break;_.ops=null;continue}if(performance.now()>Math.max(g+3,M1-5))break;let t=_.steps.shift();if(typeof t==="function"){t();continue}let r=z6(t.c,t.draw,t.args);if(r)_.ops={c:t.c,list:r},_.at=0;else t.draw(t.c,...t.args)}while((_.steps.length||_.ops)&&performance.now()<M1)}catch(t){return console.error("Landmark",_.entry.spec.id,t),_.entry.failed=Date.now()+60000,j1=null,c8(_.object),!0}if(_.steps.length||_.ops)return!1;for(let t of _.textures)t.needsUpdate=!0;return j1=null,_.entry.prebuilt.set(_.key,{object:_.object,textureSize:_.textureSize}),!0}let z1=(V)=>V.prebaked?.textureSize===f2().textureSize,k1=(V,_,g)=>{let M1=f2().textureSize;if(g)return V.baked?.textureSize===M1;return(V.pending.get(_)||V.built.get(_))?.userData.textureSize===M1};function P1(V,_,g){let M1=g?"far":_;if(V.target=M1,V.shown===M1&&k1(V,_,g))return;if(g){if(!k1(V,0,!0))if(z1(V))D1(V,null);else{let t=h(V,0,!0);if(!t)return;D1(V,t)}x(V,"far")}else if(!k1(V,_,!1)){let t=h(V,_);if(!t)return;if(B2(V,_,t),V.shown===null&&!V.baked)return;if(V.shown===null)x(V,"far")}else if(V.built.has(_))x(V,_);i1(V)}function B2(V,_,g,M1=!1){g.userData.textureSize=f2().textureSize,g.name=V.spec.id,g.traverse((t)=>{if(t.isMesh){if(!t.userData.noShadow)t.layers.enable(2);if(t.userData.landmark=V,!t.material.transparent)t.renderOrder=e8}}),V.pending.set(_,g),t8(g,()=>{if(V.pending.get(_)!==g){c8(g);return}V.pending.delete(_);let t=V.built.get(_);if(t&&V.target!==_&&(V.shown===_||V.fade?.from===_||V.fade?.to===_)){c8(g);return}if(t){if(V.fade)G1(V);if(V.shown===_&&V.target===_){let r=V.built.get("prev");if(r)W.remove(r),c8(r);V.built.set("prev",t),V.shown="prev"}else W.remove(t),c8(t)}if(V.built.set(_,g),g.visible=!1,W.add(g),M1&&V.target!==_){V.ahead=_,X2.add(V);return}if(V.target===_){if(t&&V.shown===_)V.shown=null;x(V,_),i1(V)}Y(),N()})}function i1(V){if(V.hidden||V.shown===null||V.clipAfter)return;V.hidden=!0;for(let _ of V.spec.replaces)V.region.architecture.replace(_,!0);if(V.spec.clip){let _=V.anchor.ground;V.clipBoxes??=V.spec.clip.boxes.map(([g,M1,t,r,U1,b1])=>[g,M1+_,t,r,U1+_,b1]),V.region.architecture.clip(V.spec.clip.model,V.clipBoxes,!0)}Y()}let n=new Map,m=0,C1=!1,O1=0,$1=250,W1=new J2.Matrix4,Z2=0,t1=()=>C1&&performance.now()-O1<$1,V2=globalThis.requestIdleCallback?(V)=>requestIdleCallback(V,{timeout:250}):(V)=>setTimeout(V,30);function K2(V){if(m=0,j1){let g=!t1()&&V?.timeRemaining?Math.min(40,Math.max(8,V.timeRemaining())):8;if(Q1(g)){if(D2)b2(...D2)}if(!m&&(j1||n.size||!C2))m=V2(K2);return}let _=null;for(let[g,M1]of n)if(!_||M1.priority>_[1].priority)_=[g,M1];if(!_){if(t1()){m=setTimeout(K2,Math.max(40,$1-(performance.now()-O1)));return}if(E2())m=V2(K2);return}if(t1()&&!_[0].prebuilt.has(_[1].far?"far":_[1].detail)&&!k1(_[0],_[1].detail,_[1].far)&&!(_[1].far&&z1(_[0]))){m=setTimeout(K2,Math.max(40,$1-(performance.now()-O1)));return}if(n.delete(_[0]),P1(_[0],_[1].detail,_[1].far),n.size||j1||!C2)m=V2(K2)}let X2=new Set,C2=!1,K1=!1,I1=new J2.Ray,e=new J2.Vector3,g1=!1;function Y2(V){let _=V.built.get(V.shown)?.userData;if(!_)return;if(_.used=performance.now(),_.gpu)return;if(_.gpu=!0,!g1)g1=!0,queueMicrotask(d1)}function d1(){g1=!1;let V=[];for(let _ of K)for(let[g,M1]of _.built){let t=M1.userData;if(t.gpu)V.push({object:M1,bytes:t.bytes??=p0(M1),used:t.used,keep:M1.visible||_.shown===g||Boolean(_.fade)})}for(let{object:_}of x6(V,f2().landmarkMemory*1e6))w6(_),_.userData.gpu=!1}function E2(){if(C2||!D2||j1)return!1;let V=f2(),_=V.textureSize,g=V.landmarkAhead??0,M1=Math.min(V.landmarkDetail,1),t=D2[0];I1.origin.setFromMatrixPosition(t.matrixWorld),t.getWorldDirection(I1.direction);let r=K.filter((o)=>!(Date.now()<o.failed)&&!o.loading).map((o)=>[Math.sqrt(I1.distanceSqToPoint(o.box.getCenter(e))),o]),U1=r.sort((o,J1)=>o[0]-J1[0]).map((o)=>o[1]),b1=r.map(([o,J1])=>[o/Math.max(J1.size,1),J1]).sort((o,J1)=>o[0]-J1[0]).slice(0,g).map((o)=>o[1]);if(X2.size>g){let o=null,J1=-1;for(let n1 of X2){let O2=n1.ahead;if(b1.includes(n1)||n1.target===O2||n1.shown===O2||n1.fade?.to===O2||n1.fade?.from===O2)continue;let d2=I1.distanceSqToPoint(n1.box.getCenter(e));if(d2>J1)J1=d2,o=n1}if(o){let n1=o.built.get(o.ahead);if(n1)W.remove(n1),c8(n1),o.built.delete(o.ahead);o.ahead=void 0,X2.delete(o)}}let p1=U1.find((o)=>o.baked?.textureSize!==_&&o.prebaked?.textureSize!==_),h1=b1.find((o)=>!o.built.has(M1)&&!o.pending.has(M1));K1=!K1;let l1=h1&&(K1||!p1)?h1:p1;if(l1){if(!l1.module)return l1.loading=!0,l1.spec.load().then((o)=>{if(l1.module=o.default,l1.loading=!1,!m)m=V2(K2)}).catch((o)=>{l1.loading=!1,l1.failed=Date.now()+30000,console.warn("Landmark module",l1.spec.id,o)}),!0;if(l1===p1){let o=h(l1,0,!0);if(o)l1.prebaked=_1(l1,o)}else{let o=h(l1,M1);if(o)B2(l1,M1,o,!0)}return!0}return C2=!0,!1}function H2(V,_,g,M1){if(k1(V,_,g)||g&&z1(V)){n.delete(V),P1(V,_,g);return}if(V.shown===null&&V.hidden&&!V.fade){let t=[...V.built.keys()].filter((U1)=>U1!=="prev").sort((U1,b1)=>Math.abs(U1-_)-Math.abs(b1-_)),r=g&&a(V)?"far":t.length?t[0]:a(V)?"far":null;if(r!==null)V.target=r,x(V,r)}if(n.set(V,{detail:_,far:g,priority:M1}),!m)m=V2(K2)}function r1(V){if(V.shown===null)return;Y2(V),V.target=null;let _=p.delete(V);V.fade=null;for(let g of V.built.values())_||=g.visible,g.visible=!1,g.userData.fade?.value.set(0,1);if(V.baked)_=O(V,!1)||_;if(V.shown=null,_)N()}let D2=null;function b2(V,_,g){if(D2=[V,_,g],!W1.equals(V.matrixWorld)||V.zoom!==Z2)W1.copy(V.matrixWorld),Z2=V.zoom,O1=performance.now(),C2=!1;F.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),D.setFromProjectionMatrix(F);let M1=f2();for(let t of K){if(!D.intersectsBox(t.box)){n.delete(t),r1(t);continue}let r=t.size*_.clientHeight/g,U1=t.target??t.shown,b1=U1!==null&&U1!=="far",p1=r<=(b1?138.5:140),h1=Math.min(M1.landmarkDetail,r>(U1===2?515:520)?2:r>(b1?138.5:140)?1:0);if(t.module){H2(t,h1,p1,r);continue}if(t.loading||Date.now()<t.failed)continue;t.loading=!0,t.spec.load().then((l1)=>{if(t.module=l1.default,t.loading=!1,D2)b2(...D2)}).catch((l1)=>{t.loading=!1,t.failed=Date.now()+30000,console.warn("Landmark module",t.spec.id,l1)})}if(!m&&!C2)m=V2(K2)}O8(()=>{let V=f2();C2=!1;for(let _ of K){for(let[g,M1]of _.built)if(g>V.landmarkDetail){if(W.remove(M1),c8(M1),_.built.delete(g),_.shown===g)_.shown=null}for(let g of _.pending.keys())if(g>V.landmarkDetail)_.pending.delete(g)}if(D2)b2(...D2)});let K8=new WeakMap;return{update:b2,motion(V){if(C1=V,!V&&!m&&(n.size||j1||!C2))m=V2(K2)},bakes(){let V=0,_=new Set,g=[];for(let r of X2){let U1=V;r.built.get(r.ahead)?.traverse((b1)=>{if(!b1.isMesh)return;if(!_.has(b1.geometry)){_.add(b1.geometry);for(let h1 of Object.values(b1.geometry.attributes))V+=h1.array.byteLength;V+=b1.geometry.index?.array.byteLength||0}let p1=b1.material.uniforms?.map?.value;if(p1?.image&&!_.has(p1))_.add(p1),V+=p1.image.width*p1.image.height*4}),g.push(r.spec.id+":"+((V-U1)/1e6).toFixed(1))}let M1=0,t=0;for(let r of K)for(let U1 of r.built.values())if(U1.userData.gpu)M1++,t+=(U1.userData.bytes??=p0(U1))/1e6;return{done:C2,kept:M1,keptMB:Math.round(t),ahead:X2.size,aheadMB:+(V/1e6).toFixed(1),list:g.join(" "),prebaked:K.filter((r)=>r.prebaked).length,baked:K.filter((r)=>r.baked).length,total:K.length,queued:n.size,painting:Boolean(j1)}},state(){let V=D2;if(!V)return[];return K.filter((_)=>D.intersectsBox(_.box)).map((_)=>({id:_.spec.id,shown:_.shown,pixels:Math.round(_.size*V[1].clientHeight/V[2]),queued:n.has(_),built:[..._.built.keys()],painting:j1?.entry===_,hidden:_.hidden,batch:B[_.slot],fade:_.fade&&[_.fade.from,_.fade.to,_.fade.voxels||""].join(">"),levels:_.spec.replaces.map((g)=>_.region.architecture.level?.(g)).join(","),target:_.target,prebaked:Boolean(_.prebaked)}))},top(V){let _=K.find((M1)=>M1.spec.place===V||M1.spec.replaces.includes(V)||M1.spec.clip?.model===V),g=_&&[..._.built.values()].find((M1)=>M1.visible);if(!g)return null;if(!K8.has(g))K8.set(g,new J2.Box3().setFromObject(g).max.y);return K8.get(g)},pick(V){let _=V.intersectObjects(W.children.filter((g)=>g.visible),!0);for(let g of _){let M1=g.object.userData.landmark;if(g.object.userData.batch){if(M1=K[g.object.geometry.attributes.slot.getX(g.face.a)],!M1||B[M1.slot])continue}if(!M1)continue;let t=M1.spec.place||M1.spec.replaces[0]||M1.spec.clip?.model;if(t)return{id:t,distance:g.distance}}},group:W}}import*as M2 from"three";var u6=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1204.5,-844],[1208.2,-705.8],[1209.8,-488.2],[1210,-850],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1237.5,-845],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var l0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],x3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],p6=800,Y0=e8+0.25,m6=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),k8={...w1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},V0=1.3,c6=Math.log(1.15),o0=`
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
    float cards=treeForce<0.?1.-smoothstep(c,c*${V0},span):treeForce;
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
}`,n0=`
${B8}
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
}`;async function O4($){let J=await n2("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function F4($,J,X){let N=J.templates[X],Q=N.vertexCount,H=N.vertexOffset*16,Y=new DataView($),W=new Float32Array(Q*3),D=new Int8Array(Q*3),F=new Uint16Array(Q*2),K=new Uint8Array(Q),I=new Uint8Array(Q),B=new Uint8Array(Q);for(let q=0;q<Q;q++){let E=H+q*16;for(let k=0;k<3;k++)W[3*q+k]=Y.getInt16(E+2*k,!0)/64,D[3*q+k]=Y.getInt8(E+6+k);K[q]=Y.getUint8(E+9),F[2*q]=Y.getUint16(E+10,!0),F[2*q+1]=Y.getUint16(E+12,!0),I[q]=Y.getUint8(E+14),B[q]=Y.getUint8(E+15)}let M=new M2.BufferGeometry;return M.setAttribute("position",new M2.BufferAttribute(W,3)),M.setAttribute("normal",new M2.BufferAttribute(D,3,!0)),M.setAttribute("uv",new M2.BufferAttribute(F,2,!0)),M.setAttribute("kind",new M2.BufferAttribute(K,1)),M.setAttribute("drop",new M2.BufferAttribute(I,1)),M.setAttribute("ao",new M2.BufferAttribute(B,1)),M.setIndex(new M2.BufferAttribute(new Uint16Array($,J.vertexBytes+N.indexOffset*2,N.indexCount),1)),M}function L4($){let J=$.attributes.kind.array,X=$.attributes.position.array,N=$.index.array,U=[],Q=[];for(let B=0;B<J.length;B++)if(J[B]===2)Q.push(B);for(let B=0;B<N.length;B+=3)if(J[N[B]]===4)U.push(N[B],N[B+1],N[B+2]);if(Q.length<8)return null;let H=0,Y=0,W=Q[0],D=Q[0];for(let B of Q){if(H+=X[B*3],Y+=X[B*3+2],X[B*3+1]>X[W*3+1])W=B;if(X[B*3+1]<X[D*3+1])D=B}H/=Q.length,Y/=Q.length;let F=[,,,,,,].fill(-1),K=[,,,,,,].fill(-1);for(let B of Q){if(B===W||B===D)continue;let M=X[B*3]-H,q=X[B*3+2]-Y,E=M*M+q*q,k=Math.floor((Math.atan2(q,M)/Math.PI+1)*3)%6;if(E>K[k])K[k]=E,F[k]=B}let I=F.filter((B)=>B>=0);if(I.length<3)return null;for(let B=0;B<I.length;B++){let M=I[B],q=I[(B+1)%I.length];U.push(W,M,q,D,q,M)}return U}function E4($,J,X){let Q=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],H=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],Y=[150,170,230,230,170,150],W=[0.5,0.75,0.5,0.6666666666666666],D=[],F=[],K=[],I=[],B=[],M=[],q=[],E=[];for(let L of $){let w=0,R=Math.abs(Math.sin(L[0][0]*12.9898+L[0][1]*78.233)*43758.5453)%1;for(let A=0;A<L.length;A++){let[j,p]=L[A],[b,a]=L[Math.max(0,A-1)],[G1,N1]=L[Math.min(L.length-1,A+1)],u=G1-b,S=N1-a,x=Math.hypot(u,S)||1;if(u/=x,S/=x,A)w+=Math.hypot(j-b,p-a);let Z1=S,s=-u,_1=J(j,p),D1=W[0]+(W[1]-W[0])*Math.abs(w/4%2-1),Y1=D.length/3;if(Q.forEach(([j1,h],Q1)=>{D.push(j+Z1*j1,_1+h,p+s*j1),F.push(Math.round(Z1*H[Q1][0]*127),Math.round(H[Q1][1]*127),Math.round(s*H[Q1][0]*127)),K.push(Math.round(D1*65535),Math.round((W[2]+(W[3]-W[2])*Q1/5)*65535)),I.push(2),B.push(0),M.push(Y[Q1]),q.push(6,R,1)}),A)for(let j1=0;j1<5;j1++){let h=Y1-6+j1,Q1=Y1+j1;E.push(h,Q1,h+1,h+1,Q1,Q1+1)}}}let k=new M2.BufferGeometry;k.setAttribute("position",new M2.BufferAttribute(new Float32Array(D),3)),k.setAttribute("normal",new M2.BufferAttribute(new Int8Array(F),3,!0)),k.setAttribute("uv",new M2.BufferAttribute(new Uint16Array(K),2,!0)),k.setAttribute("kind",new M2.BufferAttribute(new Uint8Array(I),1)),k.setAttribute("drop",new M2.BufferAttribute(new Uint8Array(B),1)),k.setAttribute("ao",new M2.BufferAttribute(new Uint8Array(M),1)),k.setAttribute("treeInfo",new M2.BufferAttribute(new Float32Array(q),3)),k.setIndex(new M2.BufferAttribute(new Uint32Array(E),1)),k.computeBoundingSphere();let O=new M2.Mesh(k,X);return O.renderOrder=Y0,O.layers.enable(3),O}function i0($,J,X,N,U,Q,H=new Set,Y=[]){let W=new M2.Group;$.add(W);let D=new Set(u6.map(([K1,I1])=>K1+","+I1)),F=(K1)=>f6.some(([I1,e,g1])=>(K1[1]-I1)**2+(K1[2]-e)**2<g1*g1),K=[],I=[];J.forEach((K1,I1)=>{if(!D.has(K1[1]+","+K1[2])&&!F(K1)&&!H.has(K1))K.push(K1),I.push(Number(U[I1])||0)});let B=new Uint8Array(K.length),M=new Uint8Array(K.length),q=new M2.ShaderMaterial({uniforms:k8,vertexShader:o0,fragmentShader:n0,side:M2.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:M2.EqualDepth,depthWrite:!1}),E=new M2.ShaderMaterial({uniforms:k8,vertexShader:o0,fragmentShader:n0,side:M2.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),k=new M2.ShaderMaterial({uniforms:k8,vertexShader:o0,fragmentShader:n0,side:M2.DoubleSide}),O=new M2.Object3D,L=new Map,w=new Map,R=!1,A,j=x3[f2().treeDetail]||x3[2],p=[],b=!1,a=null,G1=0,N1=null,u=!1,S=()=>!f2().treeDetail;k8.treeClumps.value=S()?0:1;let x=new Set,Z1=0,s=0,_1=0,D1=0,Y1=new Map,j1=new Float32Array(K.length),h=(K1)=>Math.abs(Math.round(K1[1]*7+K1[2]*13))%2,Q1=(K1)=>Math.abs(Math.sin(K1[1]*12.9898+K1[2]*78.233)*43758.5453)%1,z1=(K1)=>{let[,I1,e,g1]=K1;return O.position.set(I1,N(I1,e),e),O.rotation.set(0,Math.abs(I1*19+e*37)%6.28,0),O.scale.setScalar(g1),O.updateMatrix(),O.matrix};function k1(K1){let I1=I[K1];return I1===1?5:I1===2?7:I1===3?4:I1===4?2:I1===5?9:0}let P1=g8.then(()=>Promise.all([O4("trees-species.bin.gz"),n2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((K1)=>K1.ok?K1.json():null).catch(()=>null),j8(()=>G8("art/3d/tree-atlas.webp")),a8()])).then((K1)=>V3(()=>K1)).then(([K1,I1,e,g1])=>{g1.flipY=!1,g1.anisotropy=4,g1.generateMipmaps=!0,g1.minFilter=M2.LinearMipmapLinearFilter,k8.treeAtlas.value=g1,k8.treeBark.value=I1.barkCells.map((V)=>new M2.Vector4(...V));let Y2=new Map;J.forEach((V,_)=>Y2.set(V,_)),K.forEach((V,_)=>{let g=e?.species?.[Y2.get(V)];B[_]=g===void 0?k1(_):parseInt(g,36),M[_]=e?.paint?.[Y2.get(V)]==="1"?16:0;let M1=e?.scale?.[Y2.get(V)];if(M1)K[_]=[V[0],V[1],V[2],M1]});let d1=K.map((V)=>V[3]).sort((V,_)=>V-_),E2=d1[d1.length>>1]||1;K.forEach((V,_)=>{let g=Math.abs(Math.sin(V[1]*39.3468+V[2]*11.135)*24634.6345)%1;j1[_]=Math.min(1.1,Math.max(0.93,Math.sqrt(V[3]/E2)))*(0.97+0.15*g)});let H2=new Map,r1=(V)=>{if(!H2.has(V))H2.set(V,F4(K1,I1,V));return H2.get(V)},D2=(V,_)=>{let g=0,M1=0,t=0,r=V.map((v)=>{let c=r1(l0[B[v]]+(_?"-farlow-":"-far-")+h(K[v]));return g+=c.attributes.position.count,M1+=c.index.count,c.userData.coarse??=L4(c)||Array.from(c.index.array),t+=c.userData.coarse.length,c}),U1=new Float32Array(g*3),b1=new Int8Array(g*3),p1=new Uint16Array(g*2),h1=new Uint8Array(g),l1=new Uint8Array(g),o=new Uint8Array(g),J1=new Float32Array(g*3),n1=new Uint32Array(M1),O2=new Uint32Array(t),d2=new Map,q2=0,X8=0,P=0;V.forEach((v,c)=>{let H1=r[c],R1=H1.attributes.position.count,d=z1(K[v]).elements,B1=H1.attributes.position.array,T1=H1.attributes.normal.array,m1=B[v],s1=Q1(K[v]);for(let q1=0,o1=3*q2;q1<R1;q1++,o1+=3){let L1=B1[3*q1],Q2=B1[3*q1+1],U2=B1[3*q1+2];U1[o1]=d[0]*L1+d[4]*Q2+d[8]*U2+d[12],U1[o1+1]=d[1]*L1+d[5]*Q2+d[9]*U2+d[13],U1[o1+2]=d[2]*L1+d[6]*Q2+d[10]*U2+d[14];let T2=T1[3*q1],F2=T1[3*q1+1],$2=T1[3*q1+2],L2=d[0]*T2+d[4]*F2+d[8]*$2,P2=d[1]*T2+d[5]*F2+d[9]*$2,N2=d[2]*T2+d[6]*F2+d[10]*$2,l2=127/(Math.hypot(L2,P2,N2)||1);b1[o1]=Math.round(L2*l2),b1[o1+1]=Math.round(P2*l2),b1[o1+2]=Math.round(N2*l2),J1[o1]=m1,J1[o1+1]=s1,J1[o1+2]=1}p1.set(H1.attributes.uv.array,q2*2),h1.set(H1.attributes.kind.array,q2),l1.set(H1.attributes.drop.array,q2),o.set(H1.attributes.ao.array,q2);for(let q1=0;q1<H1.index.count;q1++)n1[X8+q1]=H1.index.array[q1]+q2;for(let q1 of H1.userData.coarse)O2[P++]=q1+q2;d2.set(v,{start:q2,count:R1,template:H1}),q2+=R1,X8+=H1.index.count});let z=new M2.BufferGeometry;z.setAttribute("position",new M2.BufferAttribute(U1,3)),z.setAttribute("normal",new M2.BufferAttribute(b1,3,!0)),z.setAttribute("uv",new M2.BufferAttribute(p1,2,!0)),z.setAttribute("kind",new M2.BufferAttribute(h1,1)),z.setAttribute("drop",new M2.BufferAttribute(l1,1)),z.setAttribute("ao",new M2.BufferAttribute(o,1)),z.setAttribute("treeInfo",new M2.BufferAttribute(J1,3)),z.setIndex(new M2.BufferAttribute(n1,1));let f=new M2.Mesh(z,k);f.renderOrder=Y0,f.layers.enable(3),f.userData.full=z.index,f.userData.coarse=new M2.BufferAttribute(O2,1),z.computeBoundingSphere();for(let v of d2.values())v.mesh=f;return{mesh:f,refs:d2}},b2=()=>{let V=new Map;return K.forEach((_,g)=>{let M1=[Math.floor(_[1]/p6),Math.floor(_[2]/p6)].join("/");if(!V.has(M1))V.set(M1,[]);V.get(M1).push(g)}),[...V.values()]},K8=(V,_)=>{for(let g of p)W.remove(g),g.geometry.dispose();p=[],L.clear(),b=_,a=null;for(let{mesh:g,refs:M1}of V){if(u)g.geometry.setIndex(g.userData.coarse);W.add(g),p.push(g);for(let[t,r]of M1)L.set(t,r)}for(let g of n)B2(g,!1);for(let g of x)if(Y1.has(g))W1(g,Y1.get(g));else B2(g,!1)};if(N1=(V,_=!1)=>{let g=++G1,M1=b2();if(!_){K8(M1.map((U1)=>D2(U1,V)),V);return}let t=[];a=V;let r=()=>{if(g!==G1){for(let U1 of t)U1.mesh.geometry.dispose();return}if(t.push(D2(M1[t.length],V)),t.length<M1.length){m6(r);return}K8(t,V),X()};m6(r)},N1(S()),Y.length)W.add(E4(Y,N,k));for(let V of l0)for(let _ of[0,1]){let g=V+"-near-"+_,M1=r1(g).clone();M1.setAttribute("treeInfo",new M2.InstancedBufferAttribute(new Float32Array(Math.max(3*x3[2].count,j.count)*3),3));let t=new M2.InstancedMesh(M1,q,Math.max(3*x3[2].count,j.count));t.renderOrder=Y0,t.layers.enable(3),t.count=0,t.frustumCulled=!1;let r=new M2.InstancedMesh(M1,E,t.instanceMatrix.count);r.instanceMatrix=t.instanceMatrix,r.renderOrder=Y0-0.01,r.layers.enable(3),r.count=0,r.visible=!1,r.frustumCulled=!1,t.userData.pre=r,W.add(r,t),w.set(g,t)}if(R=!0,X(),Q?.(),i1)C1(i1);if(A)Z2(...A)}).catch((K1)=>console.warn("Trees",K1));function B2(K1,I1){let{mesh:e,start:g1,count:Y2}=L.get(K1),d1=e.geometry.attributes.kind,E2=L.get(K1).kinds??=d1.array.slice(g1,g1+Y2);if(I1)d1.array.set(E2,g1);else d1.array.fill(9,g1,g1+Y2);d1.addUpdateRange(g1,Y2),d1.needsUpdate=!0}let i1=null,n=new Set,m=(K1)=>{let I1=K1[1]-i1.x,e=K1[2]-i1.z,g1=I1*i1.dx+e*i1.dz;return g1>-(i1.back??i1.r)&&g1<Math.max(i1.length,i1.tan?10*K1[3]/i1.tan+3.4*K1[3]:0)&&Math.abs(I1*i1.dz-e*i1.dx)<i1.r+3.4*K1[3]};function C1(K1){if(i1=K1,!R)return;for(let I1 of n)if(!x.has(I1))B2(I1,!0);if(n=new Set,i1)K.forEach((I1,e)=>{if(m(I1)){if(n.add(e),!x.has(e))B2(e,!1)}});if(Z1=0,A)Z2(...A);X()}let O1=(K1)=>Math.max(1,Math.round(j.span*j1[K1])),$1=1.24;function W1(K1,I1){let{mesh:e,start:g1,count:Y2}=L.get(K1),d1=e.geometry.attributes.treeInfo,E2=I1?-I1:1;for(let H2=g1;H2<g1+Y2;H2++)d1.array[3*H2+2]=E2;d1.addUpdateRange(3*g1,3*Y2),d1.needsUpdate=!0}function Z2(K1,I1,e=A?.[2]){if(A=[K1.clone(),I1,e],!R)return;let{flat:g1,radius:Y2}=j,d1=e?Math.sin(e.azimuth):0,E2=e?Math.cos(e.azimuth):0,H2=e?Math.sin(e.pitch):1,r1=e?Math.cos(e.pitch):0,D2=e&&!g1?(o)=>{let J1=o[1]-K1.x,n1=o[2]-K1.z;return Math.hypot(J1*E2-n1*d1,(J1*d1+n1*E2)*H2-5.5*o[3]*r1)}:(o)=>Math.hypot(o[1]-K1.x,o[2]-K1.z),b2=12+0.2*I1,K8=I1*(e?.aspect||1)/2,V=I1/2,_=e&&!g1?(o)=>{let J1=o[1]-K1.x,n1=o[2]-K1.z;return Math.max(0,Math.abs(J1*E2-n1*d1)-K8,Math.abs((J1*d1+n1*E2)*H2-5.5*o[3]*r1)-V)}:()=>0,g=j.span*$1*V0,M1=g1?()=>I1<=j.span:(o)=>I1<g*(x.has(o)?1.5:1.25),t=e?.aspect||1,r=e&&!g1?(o)=>{let J1=o[1]-K1.x,n1=o[2]-K1.z;return Math.max(Math.abs(J1*E2-n1*d1)/t,Math.abs((J1*d1+n1*E2)*H2-5.5*o[3]*r1))}:D2,U1=K.map((o,J1)=>[g1?D2(o):r(o),J1,_(o)]).filter(([o,J1,n1])=>!n.has(J1)&&M1(J1)&&(!g1||o<Y2)&&n1<(x.has(J1)?2*b2:b2)).sort((o,J1)=>x.has(J1[1])-x.has(o[1])||o[0]-J1[0]),b1=U1.filter((o)=>o[2]===0);_1=b1.length,U1.length=Math.min(U1.length,3*j.count);let p1=(o)=>(o[1]-K1.x)*d1+(o[2]-K1.z)*E2;U1.sort(e&&!g1?(o,J1)=>p1(K[J1[1]])-p1(K[o[1]]):(o,J1)=>o[0]-J1[0]);let h1=new Set(U1.map(([,o])=>o));if(!g1){let o=Math.exp(Math.round(Math.log(I1)/c6)*c6),J1=k8.treeShadowSpan.value;if(o!==J1){let n1=(O2)=>[...Y1.values()].some((d2)=>O2>d2&&O2<d2*V0);if(k8.treeShadowSpan.value=o,n1(J1)||n1(o))s++,X()}}if(Math.abs(I1-Z1)<Z1*0.12&&h1.size===x.size&&[...h1].every((o)=>x.has(o)))return;for(let o of x)if(!h1.has(o)){if(Y1.has(o))W1(o,0),Y1.delete(o);B2(o,!n.has(o))}for(let o of w.values())o.count=0,o.visible=!1;let l1=new Set;for(let[o,J1]of U1){let n1=K[J1],O2=w.get(l0[B[J1]]+"-near-"+h(n1)),d2=O2.geometry.attributes.treeInfo;if(O2.count>=O2.instanceMatrix.count)continue;let q2=j.detail;if(g1){if(!x.has(J1))B2(J1,!1)}else{let X8=O1(J1),P=x.has(J1)?Y1.get(J1):void 0,z=Math.max(1,Math.floor(I1/V0)),f=P??X8;if(P===void 0&&z<X8&&Z1>0)f=z,t1.add(J1);if(Y1.get(J1)!==f)W1(J1,f),Y1.set(J1,f);q2+=2+f,V2.set(J1,[O2,O2.count])}O2.visible=!0,l1.add(J1),d2.setXYZ(O2.count,B[J1]+M[J1],Q1(n1),q2),d2.needsUpdate=!0,O2.setMatrixAt(O2.count++,z1(n1)),O2.instanceMatrix.needsUpdate=!0}for(let o of x)if(!l1.has(o)&&h1.has(o)){if(Y1.has(o))W1(o,0),Y1.delete(o);B2(o,!0)}for(let o of w.values())o.userData.pre.count=o.count,o.userData.pre.visible=o.visible;if(D1=b1.filter((o)=>!l1.has(o[1])).length,x=l1,Z1=I1,s++,X(),t1.size&&!X2)X2=setTimeout(C2,K2)}let t1=new Set,V2=new Map,K2=60,X2=0;function C2(){X2=0;let K1=A?.[1];for(let I1 of t1){let e=V2.get(I1);if(!x.has(I1)||!e||!K1){t1.delete(I1);continue}let g1=O1(I1),Y2=Y1.get(I1)??g1,d1=Y2>=K1?g1:Math.min(g1,Math.max(Y2+1,Math.round(Y2*1.04)));if(d1>=g1)d1=g1,t1.delete(I1);W1(I1,d1),Y1.set(I1,d1);let[E2,H2]=e,r1=E2.geometry.attributes.treeInfo;r1.setZ(H2,j.detail+2+d1),r1.needsUpdate=!0}if(t1.size)X2=setTimeout(C2,K2);else s++;X()}if(O8((K1,I1)=>{j=x3[I1.treeDetail]||x3[2],Z1=0,k8.treeClumps.value=I1.treeDetail>0?1:0;let e=!I1.treeDetail;if(N1){if(e===b)G1++,a=null;else if(e!==a)N1(e,!0)}if(A)Z2(...A)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:k8,stats:()=>({kept:K.length,shown:x.size,wanted:_1,hullIn:D1,rising:t1.size,fading:Y1.size,shadowSpan:k8.treeShadowSpan.value,c:[...Y1.values()].sort((K1,I1)=>K1-I1)})};return{group:W,update:Z2,get version(){return s},loaded:P1.then(()=>{},()=>{}),coarse(K1){if(K1===u)return;u=K1;for(let I1 of p)I1.geometry.setIndex(K1?I1.userData.coarse:I1.userData.full)},cut(K1){if(K1!==i1&&(K1||i1))C1(K1)},season(K1,I1){if(I1!==void 0)k8.treeDay.value=I1},renderShadow(K1,I1,e){if(!R)return;let g1=e.layers.mask,Y2=I1.background,d1=K1.autoClear;k8.treeDepth.value=1,e.layers.set(3),I1.background=null,K1.autoClear=!1,K1.render(I1,e),k8.treeDepth.value=0,e.layers.mask=g1,I1.background=Y2,K1.autoClear=d1}}}var d6=()=>Z8.tier!=="low",P4="2",H0=new Map;function A4($,J){if(!H0.has($))H0.set($,n2($+"facade-layout.json"+l6(J),{tries:3}).catch((X)=>{throw H0.delete($),X}));return H0.get($)}var l6=($)=>($?$+"&":"?")+"atlas="+P4;async function s0($,J,X,N){let U=["colour"+X,"mask"+X,...$.includes("tsinghua")?[]:["sky"]],[Q,...H]=await Promise.all([A4($,J),...U.map((Y)=>j8(()=>G8($+"facade-"+Y+".webp"+l6(J),{priority:N}),{tries:3}))]);for(let Y of H)Y.anisotropy=4;return{textures:H,layout:Q}}var o6="orbit-worker.js?v=overview11";async function r0($,J){let X=globalThis.campusWorkers?.pop()||null;if(!X&&typeof Worker==="function")X=new Worker(o6),X.onerror=(K)=>{K.preventDefault?.(),X.failed=!0};let N=await J,U=N.geometryRevision?"?v="+encodeURIComponent(N.geometryRevision):"",Q=$+"campus.bin.gz"+U,H=()=>n2(Q,{read:"blob",options:{cache:"reload"},tries:3}),Y=T3($+"campus-first.bin.gz"),W=n2(Y||Q,{read:"blob",fetcher:E8}).then((K)=>({blob:K}),(K)=>({error:K}));return{catalog:N,geometry:W,appearance:()=>s0($,U,"-preview").then((K)=>({atlas:K,full:!1}),()=>s0($,U,"").then((K)=>({atlas:K,full:!0}))).catch((K)=>{return console.warn("Building appearance",$,K),null}),revision:U,reload:H,full:Y?()=>n2(Q,{read:"blob",tries:3}):null,worker:X}}function C4($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function a0($,J,X,N,U,Q,H,Y,W=()=>""){let{catalog:D,revision:F}=J,K=D.models,I=L6($,D,H,Q,X),B=new Uint8Array(K.length),M=new S1.DataTexture(B,K.length,1,S1.RedFormat,S1.UnsignedByteType);M.needsUpdate=!0;let q=new S1.TextureLoader,E=()=>Z8.tier==="low"?1:4,k=q.load("art/3d/materials-preview.webp",X);k.anisotropy=E();let O=new S1.DataTexture(Uint8Array.from(K.flatMap((G)=>[j0[G.id]||0,Math.round(255*C4(W(G.id))),Math.round(255*(G.wallLum??0.5)),255])),K.length,1,S1.RGBAFormat);O.needsUpdate=!0;let L=(G)=>K.flatMap((C)=>C[G]?[...C[G].map((y)=>Math.min(255,Math.round(y*128))),255]:[0,0,0,0]),w=K.flatMap((G)=>G.roofSw!==void 0?[G.roofSw,0,0,255]:[0,0,0,0]),R=new S1.DataTexture(Uint8Array.from([...L("tone"),...L("roofTone"),...w]),K.length,3,S1.RGBAFormat);R.needsUpdate=!0;let A=!1,j=!1,p=K.some((G)=>j0[G.id]),b={...Q,...Y6,...C6(K,H),finishes:{value:O},tones:{value:R},masonry:{value:k},masonryReady:{value:0},palette:{value:k},paletteNormal:{value:k},paletteDetail:{value:0},visibility:{value:M},count:{value:K.length},clipLo:{value:Array.from({length:8},()=>new S1.Vector3)},clipHi:{value:Array.from({length:8},()=>new S1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},a=new Float32Array(K.length*8),G1=new Set(X3.flatMap((G)=>G.replaces||[]));for(let[G,C]of K.entries())a.set(C.bounds.slice(0,3),G*8),a[G*8+3]=G1.has(C.id)?1:0,a.set(C.bounds.slice(3).map((y,l)=>Math.max(0.01,y-C.bounds[l])),G*8+4);let N1=new S1.DataTexture(a,2,K.length,S1.RGBAFormat,S1.FloatType);N1.needsUpdate=!0,Object.assign(b,{boxTexture:{value:N1},facadeCrisp:{value:d6()},faceColour:{value:k},faceMask:{value:k},faceSky:{value:k},faceColourPrev:{value:k},faceMaskPrev:{value:k},faceSwap:{value:1},faceSkyWeight:{value:new S1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:k},faceGutter:{value:2},faceAtlas:{value:new S1.Vector2(1,1)}});let u=new Map;O8(()=>{b.facadeCrisp.value=d6(),u.clear(),k.anisotropy=E(),k.needsUpdate=!0,X()});function S(G,C,y){if(Date.now()<(u.get(G)||0))return;u.set(G,1/0),G8(C,{priority:"low",flipY:!0}).then((l)=>{if(r){l.dispose();return}l.anisotropy=E(),y(l),X()},()=>u.set(G,Date.now()+30000))}let x=!1,Z1=0;function s(G){if(G.value>0)return;let C=performance.now();G.value=0.001;let y=(l)=>{if(r)return;let A1=Math.min(1,Math.max(0,(l-C)/450));if(G.value=Math.max(0.001,1-(1-A1)*(1-A1)*(1-A1)),X(),A1<1)requestAnimationFrame(y)};requestAnimationFrame(y)}function _1({textures:[G,C,y],layout:l}){if(b.faceReady.value){if(b.faceColourPrev.value!==k)b.faceColourPrev.value.dispose(),b.faceMaskPrev.value.dispose();if(b.faceColourPrev.value=b.faceColour.value,b.faceMaskPrev.value=b.faceMask.value,b.faceSky.value!==k)b.faceSky.value.dispose();let A1=performance.now(),v1=[b.faceColour.value,b.faceMask.value];b.faceSwap.value=0;let u1=(G2)=>{if(r)return;let a1=Math.min(1,Math.max(0,(G2-A1)/450));if(b.faceSwap.value=1-(1-a1)*(1-a1)*(1-a1),X(),a1<1)return requestAnimationFrame(u1);if(b.faceColourPrev.value===v1[0]){for(let I2 of v1)I2.dispose();b.faceColourPrev.value=b.faceMaskPrev.value=k}};requestAnimationFrame(u1)}if(b.faceRects.value===k){let A1=new Map(l.ids.map((G2,a1)=>[G2,a1])),v1=new Float32Array(K.length*20);for(let[G2,a1]of K.entries()){let I2=A1.get(a1.id);if(I2!==void 0)v1.set(l.rects.slice(I2*20,I2*20+20),G2*20)}let u1=new S1.DataTexture(v1,5,K.length,S1.RGBAFormat,S1.FloatType);u1.needsUpdate=!0,b.faceRects.value=u1,b.faceAtlas.value.set(...l.size),b.faceGutter.value=l.gutter}b.faceColour.value=G,b.faceMask.value=C,b.faceSky.value=y||k,s(b.faceReady)}function D1(G,C=!1){let y=G?H.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(C)y.SOLID=1;return new S1.ShaderMaterial({side:S1.DoubleSide,uniforms:b,defines:y,vertexShader:`
        attribute vec4 tint; attribute float owner;
        uniform sampler2D visibility,finishes,boxTexture,tones; varying float nearWeight; uniform float count; varying float finish,aboveBase,occupancy,wallLum;
        varying vec4 wallTone,roofTone;
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;varying float roofSw,landmarked;
        #else
        attribute vec4 roofNormal;varying vec4 vRoof;
        #endif
        varying vec3 world; varying vec4 paint; varying float vOwner;
        #ifdef FACADES
        ${q6}
        #endif
        void main(){
          world=position; paint=tint; vOwner=owner;
          #ifdef FACADES
          facadeFetch(owner,count);
          #endif
          nearWeight=texture2D(visibility,vec2((owner+.5)/count,.5)).r;
          vec3 finishRow=texture2D(finishes,vec2((owner+.5)/count,.5)).rgb;
          finish=finishRow.r*255.;occupancy=finishRow.g;wallLum=finishRow.b;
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
        ${B8}
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;varying float roofSw,landmarked;
        uniform float facadeCrisp;
        #else
        varying vec4 vRoof;
        #endif
        ${V6}
        #ifdef FACADES
        ${T6}
        #endif
        varying vec3 world; varying vec4 paint;varying float finish,aboveBase,occupancy,wallLum; uniform sampler2D districtTex,masonry;uniform float masonryReady;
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
          }else if(vRoof.w>.2)n=normalize(vRoof.xyz);   // a turned face of a reduced mesh (low tier)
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
          // Panes of pale walls in shade: the sky sheen lifts the glass to about the wall's own
          // shaded tone, so from far out (220–600 m, where a pane is 1–3 px and the overview's
          // filtered pane coverage carries it) the window rows faded into the wall. Glass there is
          // darkened in proportion to its coverage: the near model's sharp panes and the overview's
          // filtered texels get the same mean, and the weight depends only on the building (its
          // wall luminance) and the face's sun angle, never on
          // which model draws it, so the near/far swap shows no jump. Sunlit and dark walls keep
          // their windows as they were. The same at every zoom: ramped in from 40 m to 220 m, it turned
          // 36楼's shaded fronts a seventh darker on the way out.
          if(abs(n.y)<.5 && glass>0.){
            float paneDim=.5*smoothstep(.38,.55,wallLum)*(1.-smoothstep(-.05,.3,dot(n,envSun)))*(1.-envDark);
            outColor*=1.-paneDim*glass;
          }
          // Night windows: rooms lit on a hash at the building's evening occupancy (dorms bright,
          // offices sparse). Farther out a pane is under a pixel and the atlas mask averages to
          // little or nothing, so walls take the mean pane share above the ground floor and the
          // occupancy, a touch brighter: the warm speckle of a campus at night from the air.
          // Calm in the overview (2026-12-18): the walls' mean window light there was .34 of the wall
          // × 2.2, which lit whole campuses as tan slabs brighter than their roofs and hid the
          // building forms; it is .30 × 1.35 now (≈ 54 % of it), a warm tint on a wall that stays a wall.
          // Lit rooms carry the same 1.35 at every zoom (it ramped in with the span: fronts dimmed on the way in).
          float distant=smoothstep(180.,850.,envSpan);
          float paneShare=max(glass,distant*.30*smoothstep(1.,3.,aboveBase));
          if(envPhysical>.5 && envDark>.0 && paneShare>.001 && abs(n.y)<.4){
            vec2 room=floor(vec2(dot(world.xz,vec2(.73,.68))/3.5,world.y/3.2));
            float occupied=step(1.-occupancy,fract(sin(dot(room,vec2(17.13,87.31)))*17319.7));
            float warmth=fract(sin(dot(room,vec2(4.31,29.73)))*1457.);
            vec3 windowLight=mix(vec3(.63,.39,.19),vec3(.52,.46,.33),warmth);
            // Rooms stay a speckle while one spans ≥ 3 px (well into the overview), then blur to the mean.
            float blur=1.-smoothstep(1.5,3.,3.2/max(footprint,1e-3));
            outColor+=paneShare*envDark*mix(occupied,occupancy,blur)*1.35*windowLight;
          }
          if(fadeCut || clipCut)discard;
          gl_FragColor=vec4(outColor,frameAlpha(world.y));
        }`})}let Y1=D1(!0),j1=D1(!1),h=D1(!0,!0),Q1=D1(!1,!0);h0(j1),h0(Q1);let z1=!1,k1=!1,P1=null;function B2(){if(k1||r)return;k1=!0;let G=new S1.BufferGeometry;G.setAttribute("position",new S1.Float32BufferAttribute(new Float32Array(9),3)),G.setAttribute("tint",new S1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),G.setAttribute("owner",new S1.Float32BufferAttribute(new Float32Array(3),1)),G.setAttribute("roofNormal",new S1.Int8BufferAttribute(new Int8Array(12),4,!0));let C=new S1.Group;C.add(new S1.Mesh(G,Q1),new S1.Mesh(G,h));for(let y of C.children)y.frustumCulled=!1;t8(C,()=>{if(G.dispose(),r)return;z1=!0,n(),X()})}let i1=()=>new Set(h1.map((G)=>G.owner));function n(){if(!z1)return;let G=i1(),C=new Set;for(let v1 of d.keys())C.add(v1);let y=(v1,u1)=>{let G2=!C.has(v1)&&B[v1]===255,a1=G2&&!G.has(v1)?Q1:G2?O1(v1,u1):j1;if(!Array.isArray(a1)&&u1.geometry.groups.length)u1.geometry.clearGroups(),u1.geometry.userData.splitKey=null;if(u1.material!==a1){u1.material=a1;let I2=Array.isArray(a1)?j1:a1;for(let z2 of u1.children)if(z2.material===j1||z2.material===Q1)z2.material=I2}};for(let[v1,u1]of X2)y(v1,u1);let l=q1?.requested();if(l!=null&&q1.showing(l))for(let v1 of q1.meshes())y(l,v1);let A1=(v1)=>C.has(v1)||G.has(v1);if(P1)for(let[v1,u1]of K2.entries())C1(u1,P1[v1],A1);if(J1)C1(J1,null,A1,C.size+G.size)}let m=[h,Y1];function C1(G,C,y,l){let A1=G.geometry,v1=h,u1=null,G2=C?C.some(y):l>0;if(G2&&!q2.size)v1=Y1;else if(G2){v1=m,u1=[];let a1=(I2,z2)=>{let R2=q2.get(I2);if(!R2||!R2[1])return;let j2=u1.at(-1);if(j2&&j2[2]===z2&&j2[0]+j2[1]===R2[0])j2[1]+=R2[1];else u1.push([R2[0],R2[1],z2])};if(C)for(let I2 of C)a1(I2,y(I2)?1:0);else for(let I2 of q2.keys())a1(I2,y(I2)?1:0)}if(!u1&&!A1.groups.length){G.material=v1;return}if(A1.clearGroups(),u1)for(let[a1,I2,z2]of u1)A1.addGroup(a1,I2,z2);G.material=v1}function O1(G,C){let y=h1.slice(0,8).filter((u1)=>u1.owner===G).map((u1)=>u1.box),l=y.map((u1)=>u1.join(",")).join(";"),A1=C.geometry,v1=C.userData.split;if(v1?.key!==l){let u1=A1.getAttribute("position").array,G2=A1.index?.array,a1=G2?G2.length:A1.getAttribute("position").count,z2=[],R2=-1,j2=0,i2=(t2)=>{if(R2>=0&&R2<2&&t2>j2)z2.push([j2,t2-j2,R2])};for(let t2=0;t2<a1/3;t2++){let _8=G2?G2[t2*3]*3:t2*9,N8=G2?G2[t2*3+1]*3:t2*9+3,d8=G2?G2[t2*3+2]*3:t2*9+6,l8=!0,r2=!1;for(let u2 of y){let q8=!1,N3=!0;for(let W8=0;W8<3;W8++){let o8=u1[_8+W8],W3=u1[N8+W8],n8=u1[d8+W8];if(o8<u2[W8]-0.01&&W3<u2[W8]-0.01&&n8<u2[W8]-0.01||o8>u2[W8+3]+0.01&&W3>u2[W8+3]+0.01&&n8>u2[W8+3]+0.01)q8=!0;if(!(Math.min(o8,W3,n8)>u2[W8]+0.01&&Math.max(o8,W3,n8)<u2[W8+3]-0.01))N3=!1}if(N3){r2=!0;break}if(!q8)l8=!1}let e1=r2?R2===1?1:2:l8?0:1;if(e1!==R2)i2(t2*3),R2=e1,j2=t2*3}i2(a1);let Y8=[];for(let t2 of z2){let _8=t2[2]===0&&t2[1]<3000?[t2[0],t2[1],1]:t2,N8=Y8.at(-1);if(N8&&N8[2]===_8[2]&&_8[0]-N8[0]-N8[1]<=(_8[2]===1?3000:0))N8[1]=_8[0]+_8[1]-N8[0];else Y8.push([..._8])}v1=C.userData.split={key:l,groups:Y8,materials:v1?.materials||[Q1,j1]}}if(A1.userData.splitKey!==l||!A1.groups.length){A1.clearGroups();for(let[u1,G2,a1]of v1.groups)A1.addGroup(u1,G2,a1);A1.userData.splitKey=l}return v1.materials}let $1=new S1.BufferGeometry;$1.setAttribute("position",new S1.Float32BufferAttribute(new Float32Array(9),3)),$1.setAttribute("tint",new S1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),$1.setAttribute("owner",new S1.Float32BufferAttribute(new Float32Array(3),1));let W1=new S1.Mesh($1,Y1);W1.frustumCulled=!1,$.add(W1);let Z2,t1=null,V2=0,K2=[],X2=new Map,C2=new Map,K1=new S1.Vector3,I1=new S1.Matrix4,e=new S1.Frustum,g1=new S1.Frustum,Y2=new S1.Frustum,d1=new S1.Matrix4,E2=new S1.Vector3,H2=new S1.Vector2,r1=K.map((G)=>new S1.Box3(new S1.Vector3(...G.bounds.slice(0,3)),new S1.Vector3(...G.bounds.slice(3)))),D2=r1.map((G)=>G.getSize(new S1.Vector3).length()),b2=new Map,K8=3,V=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),_=new Set,g=[],M1=[],t=new Set,r=!1,U1=!1,b1=new Float64Array(K.length),p1=new Set,h1=[],l1=new Set;for(let G=0;G<K.length;G++){let C=K[G],y=Math.floor(C.origin[0]/180)+","+Math.floor(C.origin[2]/180);if(!C2.has(y))C2.set(y,[]);C2.get(y).push({index:G,origin:C.origin,count:C.count,offset:C.offset,retint:C.retint,bounds:C.bounds})}function o(G,C){let y=new S1.BufferGeometry;if(y.setAttribute("position",new S1.BufferAttribute(G.position,3)),y.setAttribute("tint",new S1.BufferAttribute(G.tint,4,!0)),y.setAttribute("owner",new S1.BufferAttribute(G.owner,1)),G.roof)y.setAttribute("roofNormal",new S1.BufferAttribute(G.roof,4,!0));if(G.index)y.setIndex(new S1.BufferAttribute(G.index,1));if(G.box&&G.box[0]<=G.box[3]){let A1=G.box;y.boundingBox=new S1.Box3(new S1.Vector3(A1[0],A1[1],A1[2]),new S1.Vector3(A1[3],A1[4],A1[5])),y.boundingSphere=y.boundingBox.getBoundingSphere(new S1.Sphere)}else S6(y,G.position);let l=new S1.Mesh(y,C);if(l.renderOrder=e8,C===Y1)l.layers.enable(2),$.add(l);else t8(l,()=>{if(!l.userData.gone)$.add(l),X()});return l}let J1=null,n1=!1;function O2(G,C,y){let l=new S1.BufferGeometry;l.setAttribute("position",new S1.BufferAttribute(G.position,3)),l.setAttribute("tint",new S1.BufferAttribute(G.tint,4,!0)),l.setAttribute("owner",new S1.BufferAttribute(G.owner,1));let A1=G.position;for(let[u1,[G2,a1]]of C.entries()){let I2=new S1.BufferGeometry;for(let j2 of["position","tint","owner"])I2.setAttribute(j2,l.getAttribute(j2));I2.setDrawRange(G2,a1);let z2=I2.boundingBox=new S1.Box3;if(y&&a1)z2.min.fromArray(y,u1*6),z2.max.fromArray(y,u1*6+3);else for(let j2=G2;j2<G2+a1;j2++)z2.expandByPoint(K1.set(A1[j2*3],A1[j2*3+1],A1[j2*3+2]));I2.boundingSphere=z2.getBoundingSphere(new S1.Sphere);let R2=new S1.Mesh(I2,Y1);R2.renderOrder=e8,R2.layers.enable(2),$.add(R2),K2.push(R2)}let v1=[...C2.values()];if(v1.length===C.length)P1=v1.map((u1)=>u1.map((G2)=>G2.index));if(y){l.boundingBox=new S1.Box3;for(let u1 of K2)l.boundingBox.union(u1.geometry.boundingBox);l.boundingSphere=l.boundingBox.getBoundingSphere(new S1.Sphere)}else l.computeBoundingBox(),l.computeBoundingSphere();J1=new S1.Mesh(l,Y1),J1.renderOrder=e8,J1.visible=!1,$.add(J1);for(let u1 of p1)z(u1,!0);for(let u1 of new Set(h1.map((G2)=>G2.owner)))v(u1)}let d2=new Map,q2=new Map;function X8(G=(C)=>K[C].count){q2.clear();let C=0;for(let y of C2.values())for(let l of y){let A1=G(l.index);q2.set(l.index,[C,A1*3]),C+=A1*3}}X8();function P(G,C){let[y,l]=q2.get(C);G.addUpdateRange(y*3,l*3),G.needsUpdate=!0}function z(G,C){if(!J1)return;let y=J1.geometry.getAttribute("position"),l=y.array,[A1,v1]=q2.get(G);if(C&&!d2.has(G)){if(!v1)return;d2.set(G,l.slice(A1*3,(A1+v1)*3));for(let u1=A1+1;u1<A1+v1;u1++)l.copyWithin(u1*3,A1*3,A1*3+3);P(y,G)}else if(!C&&d2.has(G))l.set(d2.get(G),A1*3),d2.delete(G),P(y,G)}let f=new Map;function v(G){if(!J1)return;let C=J1.geometry.getAttribute("position"),y=C.array,l=f.get(G);if(l)l.idx.forEach((a1,I2)=>y.set(l.keep.subarray(I2*3,I2*3+3),a1*3)),f.delete(G);let A1=h1.filter((a1)=>a1.owner===G).map((a1)=>a1.box),v1=[],[u1,G2]=q2.get(G);if(A1.length)for(let a1=u1;a1<u1+G2;a1+=3){let I2=(y[a1*3]+y[a1*3+3]+y[a1*3+6])/3,z2=(y[a1*3+1]+y[a1*3+4]+y[a1*3+7])/3,R2=(y[a1*3+2]+y[a1*3+5]+y[a1*3+8])/3;if(A1.some((j2)=>I2>j2[0]&&I2<j2[3]&&z2>j2[1]&&z2<j2[4]&&R2>j2[2]&&R2<j2[5]))v1.push(a1,a1+1,a1+2)}if(v1.length){let a1=new Float32Array(v1.length*3);v1.forEach((I2,z2)=>a1.set(y.subarray(I2*3,I2*3+3),z2*3));for(let I2=0;I2<v1.length;I2+=3){let z2=v1[I2]*3;for(let R2 of[v1[I2+1],v1[I2+2]])y.set(y.subarray(z2,z2+3),R2*3)}f.set(G,{idx:v1,keep:a1})}P(C,G)}let c=new Set,H1=0,R1=null,d=new Map,B1=[];function T1(G){H1=0,B1.length=0,$.updateMatrixWorld();for(let[C,y]of d){B1.push(r1[C].clone().applyMatrix4($.matrixWorld));let l=Math.min(1,q3(y,G,y.duration||200)/(y.duration||200));if(B[C]=Math.round(y.from+(y.to-y.from)*l),l===1){if(d.delete(C),!y.to&&X2.has(C))X2.get(C).visible=!1;y.done?.()}}if(M.needsUpdate=!0,n(),X.damage)X.damage(B1);else X();if(d.size)H1=requestAnimationFrame(T1)}function m1(G,C,y=0){if(p1.has(G))return;let l=C?255:0;if(d.get(G)?.to===l||!d.has(G)&&B[G]===l)return;if(y&&!l){if(d.delete(G),B[G]=0,M.needsUpdate=!0,n(),y>1)X();return}if(d.set(G,{from:B[G],to:l,start:performance.now(),duration:200}),n(),!H1)H1=requestAnimationFrame(T1)}function s1(){n();for(let G of c){let C=X2.get(G);if(C)C.visible=!q1.showing(G);let y=C||q1.showing(G)?255:0;m1(G,y!==0)}X()}let q1=E6(K,F,(G)=>o(G,j1),(G)=>{G.userData.gone=!0,$.remove(G),G.geometry.dispose()},s1);function o1(G){let C=X2.get(G);if(!C)return;C.userData.gone=!0,$.remove(C),C.geometry.dispose();for(let y of C.children)y.geometry.dispose();X2.delete(G),B[G]=0,M.needsUpdate=!0}let L1=(G)=>f2().midModels&&K[G].mid||0,Q2=(G)=>L1(G)||K[G].detail;function U2(){if(!Y()||!U1||r)return;while(_.size<K8){let G=(l)=>!X2.has(l)&&!t.has(l)&&!_.has(l),C=g.find(G)??M1.find(G);if(C===void 0)return;_.add(C);let y=K[C];Z2.postMessage({key:C,url:H+"models/"+y.file+(L1(C)?".mid.bin.gz?v="+D.midRevision:".bin.gz"+F),roofs:!0,glazing:!0,groups:[[{index:C,origin:y.origin,offset:0,count:Q2(C),retint:y.retint}]]})}}function T2(G){if(r||U1)return;if(++V2>=3){console.error(H+"campus.bin.gz",G),U();return}J.full=null,console.warn("Retrying overview",H,G),setTimeout(()=>{if(r)return;J.reload().then((C)=>{t1={...t1,compressed:C},Z2.postMessage(t1)},(C)=>{console.error(H+"campus.bin.gz",C),U()})},B0(V2))}function F2(){if(J.worker?.failed)J.worker.terminate();Z2=J.worker&&!J.worker.failed?J.worker:new Worker(o6),J.worker=null,Z2.onmessage=L2,Z2.onerror=(G)=>{if(G.preventDefault?.(),Z2.terminate(),r)return;if(++$2>=3){console.error("Geometry worker",H,G.message),U();return}setTimeout(()=>{if(r)return;if(F2(),_.clear(),!U1&&t1)Z2.postMessage(t1);else U2();if(P2&&!N2)D3.then(v2)},B0($2))}}let $2=0;function L2({data:G}){if(r)return;if(G.error){if(G.key==="base"){T2(G.error);return}if(G.key==="full"){Q8(G.error);return}let C=G.key,y=(b2.get(C)||0)+1;if(b2.set(C,y),t.add(C),_.delete(C),y<3)setTimeout(()=>{t.delete(C),U2()},y*1200);U2();return}if(G.batch){if(G.key==="base")$.remove(W1),$1.dispose();if(G.key==="full"){I8(G);return}if(G.key==="base"&&G.counts)X8((C)=>G.counts[C]);if(G.key==="base"&&G.ranges)O2(G.batch,G.ranges,G.boxes);else if(G.key==="base"){let C=o(G.batch,Y1);K2.push(C)}else if(g.includes(G.key)||M1.includes(G.key)){let C=g.includes(G.key),y=o(G.batch,j1);if(X2.set(G.key,y),y.visible=C&&!q1.showing(G.key),C)m1(G.key,!0);let l=R6(K[G.key],G.key,H);if(l){let A1=new S1.Mesh(l,j1);A1.renderOrder=e8,y.add(A1)}n()}X()}if(G.done){if(G.key==="full")return;if(G.key==="base"){if(!U1)U1=!0,N(),B2();if(J.full&&!P2)P2=!0,D3.then(v2)}else _.delete(G.key);U2()}}let P2=!1,N2=!1,l2=0;function v2(){if(r)return;J.full().then((G)=>{if(!r)Z2.postMessage({key:"full",compressed:G,groups:[...C2.values()],merged:!0})},Q8)}function Q8(G){if(r)return;if(++l2<3)setTimeout(v2,B0(l2));else console.warn("Full overview",H,G?.message||G)}function I8({batch:G,ranges:C,boxes:y}){if(r||!G||N2)return;N2=!0;for(let l of K2)$.remove(l),l.geometry.dispose();if(K2.length=0,J1)$.remove(J1),J1.geometry.dispose(),J1=null;d2.clear(),f.clear(),X8(),O2(G,C,y),J1.visible=n1;for(let l of K2)l.visible=!n1;n(),X()}F2(),J.geometry.then(({blob:G,error:C})=>{if(C){console.error("Overview geometry",H,C),U();return}t1={key:"base",compressed:G,groups:[...C2.values()],merged:!0},Z2.postMessage(t1)});let g2=r1.reduce((G,C)=>G.union(C),new S1.Box3),o2=null;function y2(){return o2??=J.appearance().then((G)=>{if(!G||r)return;if(x){for(let C of G.atlas.textures)C.dispose();return}_1(G.atlas),x=G.full,X()}),o2}J.geometry=null;let u8=!1;function X1(){if(u8||!R1||r)return;u8=!0,queueMicrotask(()=>{if(u8=!1,!r)F1.update(...R1)})}let F1={inView(G){return G.updateMatrixWorld(),e.setFromProjectionMatrix(I1.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse)),e.intersectsBox(g2)},requestAppearance:y2,surfaces(){return J1?{position:J1.geometry.getAttribute("position").array,owner:J1.geometry.getAttribute("owner").array,models:K}:null},setWide(G){if(n1=G,!J1||J1.visible===G)return;J1.visible=G;for(let C of K2)C.visible=!G},shadowPass(G){if(!J1)return;if(n1){if(G)J1.layers.enable(2);else J1.layers.disable(2);return}J1.visible=G;for(let C of K2)C.visible=!G;if(G)J1.layers.enable(2);else J1.layers.disable(2)},update(G,C,y,l){if(R1=[G,C,y,l],I1.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),e.setFromProjectionMatrix(I1),!o2&&e.intersectsBox(g2))a3.then(y2);let A1=y/Math.max(1,C.clientHeight);if(U1&&A1<1.5)I(e);if(K1.copy(E2).project(G),E2.copy(G.position),Math.hypot(K1.x,K1.y)<2)H2.set(-K1.x,-K1.y);else H2.set(0,0);if(H2.lengthSq()>0.000001)H2.normalize();d1.makeScale(0.5555555555555556,0.5555555555555556,1),d1.elements[12]=-H2.x*0.35,d1.elements[13]=-H2.y*0.35,g1.setFromProjectionMatrix(d1.multiply(I1));let v1=[],u1=[];for(let e1=0;e1<K.length;e1++){let u2=K[e1];if(p1.has(e1)||l1.has(e1)||!g1.intersectsBox(r1[e1]))continue;let q8=D2[e1]*C.clientHeight/y,N3=c.has(e1),W8=u2.id===l;if(q8<(N3?58:62)&&!W8)continue;K1.fromArray(u2.origin).project(G);let o8=Math.hypot(K1.x,K1.y);if(!e.intersectsBox(r1[e1])){u1.push([q8/(1+0.8*o8)*(1+0.6*Math.max(0,(K1.x*H2.x+K1.y*H2.y)/Math.max(o8,0.001))),e1]);continue}v1.push([W8?1/0:q8,e1,N3])}v1.sort((e1,u2)=>u2[0]-e1[0]),u1.sort((e1,u2)=>u2[0]-e1[0]);let{triangleBudget:G2,nearModels:a1,textureSize:I2}=f2(),z2=I2>=1024;g=[];let R2=0;if(V)v1.length=u1.length=0;for(let[,e1]of v1){if(g.length&&(R2+Q2(e1)>G2||g.length>=a1))continue;g.push(e1),R2+=Q2(e1)}M1=[];let j2=0;for(let[,e1]of u1){if(M1.length>=a1/2||j2+Q2(e1)>G2*0.5)break;M1.push(e1),j2+=Q2(e1)}let i2=new Set(g);if(c=i2,z2&&U1&&!x&&Date.now()>=Z1)Z1=1/0,R3.then(()=>s0(H,F,"","low")).then((e1)=>{if(r)return;_1(e1),x=!0,X()}).catch(()=>{Z1=Date.now()+30000});if(U1&&!j)j=!0,R3.then(()=>{if(r)return;let e1=Q6();if(e1.albedo!=="materials-preview")S(e1.albedo,"art/3d/"+e1.albedo+".webp",(u2)=>{b.palette.value=u2});if(e1.normal)S(e1.normal,"art/3d/"+e1.normal+".webp",(u2)=>{b.paletteNormal.value=u2,s(b.paletteDetail)})});if(U1&&p&&!b.masonryReady.value&&!A)A=!0,R3.then(()=>J0("campus-masonry")).then((e1)=>{if(r)return;b.masonry.value=e1,s(b.masonryReady),X()}).catch(()=>{}).finally(()=>{A=!1});let Y8=null,t2=1/0;if(A1<0.125)for(let e1 of g){if(!K[e1].parts)continue;K1.fromArray(K[e1].origin).project(G);let u2=K[e1].id===l?0:Math.hypot(K1.x,K1.y)*(q1.showing(e1)?0.8:1);if(u2<0.9&&u2<t2)t2=u2,Y8=e1}q1.update(Y8);let _8=performance.now(),N8=new Set(M1);for(let e1 of g)b1[e1]=_8;let d8=[...X2.keys()].filter((e1)=>!i2.has(e1)&&!d.has(e1)).sort((e1,u2)=>N8.has(u2)-N8.has(e1)||b1[u2]-b1[e1]),l8=0,r2=G2*(Z8.tier==="low"?0.6:1);for(let e1 of d8)if((l8+=Q2(e1))>r2)o1(e1);d1.makeScale(0.7407407407407407,0.7407407407407407,1),Y2.setFromProjectionMatrix(d1.multiply(I1));for(let[e1,u2]of X2){let q8=i2.has(e1)||e.intersectsBox(r1[e1])?0:Y2.intersectsBox(r1[e1])?2:1;m1(e1,i2.has(e1),q8),u2.visible=(i2.has(e1)||B[e1]>0)&&!q1.showing(e1)}U2()},inspect(G){let C=K.findIndex((y)=>y.id===G);return{index:C,replaced:p1.has(C),mask:B[C],near:X2.has(C),nearVisible:X2.get(C)?.visible,parts:q1.showing(C),partMeshes:q1.meshes().length,desired:g.includes(C),ahead:M1.includes(C),pending:[..._]}},debugLevel(G){for(let[C,y]of X2)B[C]=G===null?c.has(C)?255:0:G,y.visible=B[C]>0&&!q1.showing(C);d.clear(),M.needsUpdate=!0,n(),X()},streaming(){let G=(C)=>[...C].map((y)=>K[y].id);return{atlas:x?"full":b.faceReady.value>0?"preview":"none",desired:G(g),ahead:G(M1),near:G(X2.keys()),pending:G(_),failed:G(t),triangles:g.reduce((C,y)=>C+Q2(y),0),inView:K.map((C,y)=>[C.id,g1.intersectsBox(r1[y]),e.intersectsBox(r1[y]),Math.round(D2[y]*R1[1].clientHeight/R1[2]),Q2(y),B[y],p1.has(y),C.file,C.bounds.map((l)=>Math.round(l))]).filter((C)=>C[2]).map((C)=>C.join("|"))}},level(G){let C=K.findIndex((y)=>y.id===G);if(C<0||p1.has(C)||d.has(C)||q1.showing(C)||q1.requested()===C)return null;return B[C]===255&&X2.get(C)?.visible?"near":B[C]===0?"far":null},yieldTo(G){let C=K.findIndex((y)=>y.id===G);if(C<0||l1.has(C))return;l1.add(C),X1()},replace(G,C,y=0){let l=K.findIndex((v1)=>v1.id===G);if(l<0)return!1;l1.delete(l);let A1=C&&y?F1.level(G):null;if(A1){if(p1.add(l),g=g.filter((v1)=>v1!==l),c.delete(l),A1==="far")o1(l);if(A1==="near")z(l,!0),d.set(l,{from:255,to:0,start:performance.now(),duration:y,done:()=>{if(p1.has(l))o1(l),B[l]=255,M.needsUpdate=!0,n()}});else d.set(l,{from:0,to:255,start:performance.now(),duration:y,done:()=>{if(p1.has(l))z(l,!0),n()}});if(n(),!H1)H1=requestAnimationFrame(T1);return X(),X1(),!0}if(C){if(p1.add(l),d.delete(l),g=g.filter((v1)=>v1!==l),c.delete(l),o1(l),B[l]=255,q1.showing(l)||q1.requested()===l)q1.update(null);z(l,!0)}else p1.delete(l),d.delete(l),B[l]=0,z(l,!1);return M.needsUpdate=!0,n(),X(),X1(),!0},clip(G,C,y){let l=K.findIndex((A1)=>A1.id===G);if(l<0)return!1;if(h1=h1.filter((A1)=>A1.owner!==l||!C.includes(A1.box)),y)for(let A1 of C)h1.push({owner:l,box:A1});if(h1.length>8)console.warn("Too many clip boxes",h1.length);return h1.slice(0,8).forEach((A1,v1)=>{b.clipLo.value[v1].fromArray(A1.box,0),b.clipHi.value[v1].fromArray(A1.box,3),b.clipOwner.value[v1]=A1.owner}),b.clipCount.value=Math.min(8,h1.length),v(l),n(),X(),!0},pick(G){let C=G.intersectObjects([...X2.values()].filter((y)=>y.visible).concat(q1.meshes(),K2),!1);for(let y of C){let l=y.object.geometry.getAttribute("owner").getX(y.face.a);if((y.object===J1||K2.includes(y.object))&&B[l])continue;return{id:K[l].id,distance:y.distance}}}};return F1}function n6($,J,X,N,U){let Q=Math.ceil(2*N/1.5),H=J-N,Y=X-N,W=new Float32Array(Q*Q).fill(-1e4),D=new Float32Array(Q*Q).fill(-1e4),F=new Float32Array(Q*Q).fill(1e4),K=(B,M)=>[Math.floor((B-H)/1.5),Math.floor((M-Y)/1.5)],I=(B,M,q,E,k,O)=>{let[L,w]=K(B,M),[R,A]=K(q,E);for(let j=Math.max(0,w);j<=Math.min(Q-1,A);j++)for(let p=Math.max(0,L);p<=Math.min(Q-1,R);p++){if(O&&!O(H+(p+0.5)*1.5,Y+(j+0.5)*1.5))continue;let b=j*Q+p;if(k>W[b])W[b]=k}};for(let{position:B,owner:M,models:q}of $.meshes){let E=new Uint8Array(q.length);q.forEach((k,O)=>{if(U.has(k.id))E[O]=1});for(let k=0;k+8<B.length;k+=9){let O=B[k],L=B[k+2],w=B[k+3],R=B[k+5],A=B[k+6],j=B[k+8],p=Math.min(O,w,A),b=Math.max(O,w,A),a=Math.min(L,R,j),G1=Math.max(L,R,j);if(b<H||p>H+Q*1.5||G1<Y||a>Y+Q*1.5)continue;if(E[M[k/3]])continue;let N1=(w-O)*(j-L)-(A-O)*(R-L);if(Math.abs(N1)<0.0001)continue;let u=Math.max(B[k+1],B[k+4],B[k+7]);if(b-p<1.5&&G1-a<1.5){I(p,a,b,G1,u);continue}let S=Math.sign(N1);I(p,a,b,G1,u,(x,Z1)=>S*((w-O)*(Z1-L)-(x-O)*(R-L))>=-0.6&&S*((A-w)*(Z1-R)-(x-w)*(j-R))>=-0.6&&S*((O-A)*(Z1-j)-(x-A)*(L-j))>=-0.6)}}for(let{id:B,bounds:M}of $.boxes||[]){if(U.has(B))continue;let q=(M[3]-M[0])*0.08,E=(M[5]-M[2])*0.08;I(M[0]+q,M[2]+E,M[3]-q,M[5]-E,M[4])}for(let[B,M,q,E,k]of $.trees||[]){if(Math.abs(B-J)>N+k||Math.abs(M-X)>N+k)continue;let[O,L]=K(B-k,M-k),[w,R]=K(B+k,M+k);for(let A=Math.max(0,L);A<=Math.min(Q-1,R);A++)for(let j=Math.max(0,O);j<=Math.min(Q-1,w);j++){let p=H+(j+0.5)*1.5-B,b=Y+(A+0.5)*1.5-M;if(p*p+b*b>k*k)continue;let a=A*Q+j;D[a]=Math.max(D[a],q),F[a]=Math.min(F[a],E)}}return{n:Q,x0:H,z0:Y,solid:W,crown:D,crownLow:F}}function v3($,J,X,N,U=!0,Q=null){let H=Math.PI/180,Y=Math.cos(N*H),W=[Math.sin(X*H)*Y,Math.sin(N*H),Math.cos(X*H)*Y],[D,F,K,I,B,M]=J,q=Math.max(1,B-F),E=[],k=(N1,u,S,x,Z1,s)=>{let _1=N1*W[0]+u*W[2];if(_1<0.12)return;for(let D1=0;D1<5;D1++)for(let[Y1,j1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let h=(D1+0.5)/5,Q1=Math.min(1.5,q*0.3);E.push([S+(Z1-S)*h+N1*0.6,F+Q1+(q-Q1)*Y1*0.9,x+(s-x)*h+u*0.6,_1*j1])}};k(0,1,D,M,I,M),k(0,-1,D,K,I,K),k(1,0,I,K,I,M),k(-1,0,D,K,D,M);for(let N1=0;N1<3;N1++)for(let u=0;u<3;u++)E.push([D+(I-D)*(N1+0.5)/3,B+0.3,K+(M-K)*(u+0.5)/3,0.35]);if(Q)for(let N1 of[-3,0,3])for(let u of[1.2,3.5,Math.min(q,8)]){let S=Q[0]+W[2]*N1+W[0]*0.8,x=Q[1]-W[0]*N1+W[2]*0.8;E.push([S,F+u,x,3])}let{n:O,x0:L,z0:w,solid:R,crown:A,crownLow:j}=$,p=-1e4;for(let N1=0;N1<R.length;N1++){if(R[N1]>p)p=R[N1];if(A[N1]>p)p=A[N1]}let b=1.0499999999999998/Math.max(0.2,Math.hypot(W[0],W[2])),a=0,G1=0;for(let[N1,u,S,x]of E){let Z1=0;for(let s=b;;s+=b){let _1=N1+W[0]*s,D1=u+W[1]*s,Y1=S+W[2]*s;if(D1>p)break;let j1=Math.floor((_1-L)/1.5),h=Math.floor((Y1-w)/1.5);if(j1<0||h<0||j1>=O||h>=O)break;let Q1=h*O+j1;if(D1<R[Q1]+2){Z1=1;break}if(U&&D1<A[Q1]&&D1>j[Q1]){if(Z1+=0.3,Z1>=1){Z1=1;break}}}a+=Z1*x,G1+=x}return G1?a/G1:0}var N0=35,W0=20,t0=14,e0=24;function i6($,J,X,N,{turn:U=!0,maxPitch:Q=N0,turnLimit:H=45,trees:Y=!0,entrance:W=null}={}){let D=U?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((I)=>Math.abs(I)<=H):[0],F=[N];for(let I=Math.ceil((N+1)/5)*5;I<=Q;I+=5)F.push(I);let K={azimuth:X,pitch:N,hidden:v3($,J,X,N,Y,W),cost:0};if(K.cost=K.hidden,K.hidden<0.08)return K;for(let I of D)for(let B of F){if(!I&&B===N)continue;let M=v3($,J,X+I,B,Y,W),q=M+0.0045*Math.abs(I)+0.006*(B-N);if(q<K.cost)K={azimuth:X+I,pitch:B,hidden:M,cost:q}}return K}function s6($,J,X,{entrance:N=null,aspect:U=1,free:Q=1,shift:H=0,low:Y=0.22,extent:W=0,least:D=22,wall:F=0,roof:K=1,over:I=K}={}){let B=J*Math.PI/180,M=X*Math.PI/180,q=Math.sin(B),E=Math.cos(B),k=Math.cos(B),O=-Math.sin(B),L=($[0]+$[3])/2,w=($[2]+$[5])/2,R=($[3]-$[0])/2,A=($[5]-$[2])/2,j=L,p=w;if(N)[j,p]=N;else if(Math.max(R,A)>10.5){let k1=0.92*Math.min(Math.abs(q)>0.001?R/Math.abs(q):1e9,Math.abs(E)>0.001?A/Math.abs(E):1e9);j=L+q*k1,p=w+E*k1}let b=0,a=0,G1=0;for(let k1 of[$[0],$[3]])for(let P1 of[$[2],$[5]])for(let B2 of[$[1],$[4]]){let i1=k1-j,n=P1-p,m=i1*k+n*O;b=Math.min(b,m),a=Math.max(a,m),G1=Math.max(G1,-(i1*q+n*E)*Math.sin(M)+(B2-$[1])*Math.cos(M))}let u=1.08*Math.min(a-b,N?90:1e9)/Math.max(U,0.8),S=G1/((0.47+Y)*Q),x=W||Math.max(D,u,Math.min(S,1.5*Math.max(u,40)*Math.max(1,0.75/Q))),Z1=(F||$[4]-$[1])*Math.cos(M),s=Math.max(0,G1-Z1),_1=H-Y*Q,D1=(k1)=>Math.max(0,(0.5-_1)*k1-Z1)/k1,j1=[((k1)=>Math.min(s/k1,D1(k1)))(x),D1(x)];if(j1[0]>I){if(x=Math.max(D,Math.min(x,Z1/Math.max(0.05,0.5-_1-K))),D1(x)>K)_1=Math.min(H+0.08,0.5-K-Z1/x)}let h=x*U,Q1=Math.max(-h/6,Math.min(h/6,(b+a)/2)),z1=-_1*x/Math.max(0.2,Math.sin(M));return{target:[j-q*z1+k*Q1,$[1],p-E*z1+O*Q1],extent:x,entrance:[j,p],width:a-b,roof:[...j1,D1(x)]}}import*as s2 from"three";function r6([$,J,X,N,U,Q],H){let Y=-N,W=X,D=H($,J),F=U/2,K=Math.max(2,Math.round(U/3.6)),I=[];for(let B=0;B<=K;B++){let M=-F+0.15+(U-0.3)*B/K;for(let q of[-1,1]){let E=q*(Q/2-0.25),k=$+X*M+Y*E,O=J+N*M+W*E;I.push([k,Math.min(D,H(k,O)-0.03),O,M,E])}}return I}var a6={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},g3=48,B3=0.9,M0=1.12,q4=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],t6=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],T4=[0.25,0.2,0.06,0.24,0.28,0.1],$5={...w1,bikeExtras:{value:1},bikeScale:{value:0.05}},R4=`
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
}`,S4=`
${B8}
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
}`;function j4(){let $=[],J=[],X=[],N=[];function U(B,M,q,E,k,O,L){let w=[B,M,q,E];for(let R of[0,1,2,0,2,3])$.push(...w[R]),J.push(...k),N.push(O),X.push(...L?L[R]:[0,0])}U([-B3,0,0],[B3,0,0],[B3,M0,0],[-B3,M0,0],[0,0,1],0,[[-B3,0],[B3,0],[B3,M0],[-B3,M0]]);let Q=0.31,H=1.01;U([Q-0.02,H,-0.28],[Q+0.02,H,-0.28],[Q+0.02,H,0.28],[Q-0.02,H,0.28],[0,1,0],1),U([Q+0.02,H-0.025,-0.28],[Q+0.02,H-0.025,0.28],[Q+0.02,H+0.005,0.28],[Q+0.02,H+0.005,-0.28],[1,0,0],1),U([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let Y=0.47,W=0.79,D=0.8,F=0.99,K=0.17;U([Y,D,-K],[W,D,-K],[W,F,-K],[Y,F,-K],[0,0,-1],3),U([W,D,K],[Y,D,K],[Y,F,K],[W,F,K],[0,0,1],3),U([W,D,-K],[W,D,K],[W,F,K],[W,F,-K],[1,0,0],3),U([Y,D,K],[Y,D,-K],[Y,F,-K],[Y,F,K],[-1,0,0],3),U([Y,D,-K],[Y,D,K],[W,D,K],[W,D,-K],[0,1,0],3);let I=new s2.InstancedBufferGeometry;return I.setAttribute("position",new s2.Float32BufferAttribute($,3)),I.setAttribute("normal",new s2.Float32BufferAttribute(J,3)),I.setAttribute("uv",new s2.Float32BufferAttribute(X,2)),I.setAttribute("part",new s2.Float32BufferAttribute(N,1)),I}function z4($,J){let X=[],N=[],U=[],Q=[0.3,0.72,0.74],H=[0.17,0.55,0.47];for(let[W,D,F,K,I,B]of $){let M=-K,q=F,E=J(W,D),L=(N1,u,S)=>[W+F*N1+M*u,E+S,D+K*N1+q*u],w=(N1)=>2.3+0.55*Math.cos(Math.PI*N1/B),R=(N1,u,S,x)=>{let Z1=[u[0]-N1[0],u[1]-N1[1],u[2]-N1[2]],s=[S[0]-N1[0],S[1]-N1[1],S[2]-N1[2]],_1=[Z1[1]*s[2]-Z1[2]*s[1],Z1[2]*s[0]-Z1[0]*s[2],Z1[0]*s[1]-Z1[1]*s[0]],D1=Math.hypot(..._1)||1;if(_1[1]<0)_1.forEach((Y1,j1)=>_1[j1]=-_1[j1]);for(let Y1 of[N1,u,S])X.push(...Y1),N.push(...x),U.push(_1[0]/D1,_1[1]/D1,_1[2]/D1)},A=(N1,u,S,x,Z1)=>{R(N1,u,S,Z1),R(N1,S,x,Z1)},j=I/2,p=6,b=[...Array(7)].map((N1,u)=>-B/2+B*u/6);for(let N1=0;N1<6;N1++){let[u,S]=[b[N1],b[N1+1]];A(L(-j,u,w(u)),L(j,u,w(u)),L(j,S,w(S)),L(-j,S,w(S)),Q)}let a=Math.max(2,Math.round(I/3.6)),G1=r6([W,D,F,K,I,B],J);for(let N1=0;N1<=a;N1++){let u=-j+0.15+(I-0.3)*N1/a;for(let S of[0,1]){let[,x,,,Z1]=G1[2*N1+S],s=x-E;A(L(u-0.045,Z1,s),L(u+0.045,Z1,s),L(u+0.045,Z1,w(Z1)),L(u-0.045,Z1,w(Z1)),H),A(L(u,Z1-0.045,s),L(u,Z1+0.045,s),L(u,Z1+0.045,w(Z1)),L(u,Z1-0.045,w(Z1)),H)}for(let S=0;S<6;S++){let[x,Z1]=[b[S],b[S+1]];A(L(u-0.04,x,w(x)-0.12),L(u+0.04,x,w(x)-0.12),L(u+0.04,Z1,w(Z1)-0.12),L(u-0.04,Z1,w(Z1)-0.12),H)}}for(let N1 of[-1,1]){let u=N1*(B/2-0.25);A(L(-j,u,w(u)-0.2),L(j,u,w(u)-0.2),L(j,u,w(u)-0.02),L(-j,u,w(u)-0.02),H)}}let Y=new s2.BufferGeometry;return Y.setAttribute("position",new s2.Float32BufferAttribute(X,3)),Y.setAttribute("color",new s2.Float32BufferAttribute(N,3)),Y.setAttribute("normal",new s2.Float32BufferAttribute(U,3)),Y.computeBoundingSphere(),Y}var k4=()=>new s2.ShaderMaterial({uniforms:w1,vertexColors:!0,side:s2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${B8}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function U0($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function e6($,J,X,N){let U=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",Q=new s2.Group;Q.name="street-life",$.add(Q);let H=null,Y=!1,W=null,D=null,F=null,K=null,I=!1,B=null,M="",q=()=>U?null:a6[Z8.tier];function E(){if(Y||H||!q())return;Y=!0,fetch("art/environment/street-life.json").then((R)=>{if(!R.ok)throw Error("street-life");return R.json()}).then((R)=>{if(H=R,k(),B)w(...B)}).catch((R)=>{Y=!1,console.warn("Street life",R)})}function k(){let R=[],A=[],j=[],p=[],b=[];for(let[S,x,Z1,s,_1,D1,Y1,j1,h]of H.rows){let Q1=T4[D1]??0.25;for(let z1=0;z1<_1;z1++){let k1=U0(j1*31.7+z1*7.13+S*0.01);if(k1>Y1)continue;let P1=U0(k1*91.3+z1),B2=U0(P1*57.1+j1),i1=S+Z1*z1*H.pitch+(B2-0.5)*0.08,n=x+s*z1*H.pitch,m=h+(P1-0.5)*0.32+(B2<0.08?Math.PI:0),C1=(P1-0.5)*0.24,O1=i1+Math.cos(h)*C1,$1=n+Math.sin(h)*C1;R.push(O1),A.push($1),j.push(X(O1,$1)),p.push(m);let W1=U0(j1*3.1+Math.floor(z1/6)*17.7),Z2=W1<Q1,t1=Z2?q4[Math.floor(W1/Q1*3)%3]:t6[Math.floor(P1*t6.length*0.999)];b.push(Math.round(t1[0]*255),Math.round(t1[1]*255),Math.round(t1[2]*255),Z2||P1>0.62?255:0)}}W={px:Float32Array.from(R),pz:Float32Array.from(A),py:Float32Array.from(j),yaw:Float32Array.from(p),colour:Uint8Array.from(b),count:R.length},D=new Map;for(let S=0;S<W.count;S++){let x=Math.floor(W.px[S]/g3)+","+Math.floor(W.pz[S]/g3);if(!D.has(x))D.set(x,[]);D.get(x).push(S)}let a=j4(),G1=a6.high.count,N1=new s2.InstancedBufferAttribute(new Float32Array(G1*4),4),u=new s2.InstancedBufferAttribute(new Uint8Array(G1*4),4,!0);if(N1.setUsage(s2.DynamicDrawUsage),u.setUsage(s2.DynamicDrawUsage),a.setAttribute("iPose",N1),a.setAttribute("iColor",u),a.instanceCount=0,F=new s2.Mesh(a,new s2.ShaderMaterial({uniforms:$5,vertexShader:R4,fragmentShader:S4,side:s2.DoubleSide})),F.frustumCulled=!1,F.visible=!1,Q.add(F),H.sheds.length)K=new s2.Mesh(z4(H.sheds,X),k4()),K.layers.enable(2),Q.add(K);L()}function O(R){if(!H||I===R)return;I=R;for(let A of H.hide)for(let j of J)if(j.architecture?.replace(A,R))break}function L(){let R=q();if(K)K.visible=!!R;if(O(!!R),!R&&F)F.visible=!1;M="",N()}function w(R,A){B=[R.clone(),A];let j=q();if(!j){if(F?.visible)F.visible=!1,N();return}if(!H){E();return}let p=A/Math.max(320,innerHeight);if($5.bikeScale.value=p,A>j.span||p>0.12){if(F.visible)F.visible=!1,N();return}$5.bikeExtras.value=j.extras&&A<260?1:0;let b=A*1.35+20,a=b*0.2,G1=[Math.round(R.x/a),Math.round(R.z/a),Math.round(Math.log2(A)*4),j.count].join("/");if(G1===M){if(!F.visible)F.visible=!0,N();return}M=G1;let N1=[],u=Math.floor((R.x-b)/g3),S=Math.floor((R.x+b)/g3),x=Math.floor((R.z-b)/g3),Z1=Math.floor((R.z+b)/g3);for(let j1=u;j1<=S;j1++)for(let h=x;h<=Z1;h++){let Q1=D.get(j1+","+h);if(!Q1)continue;for(let z1 of Q1){let k1=Math.hypot(W.px[z1]-R.x,W.pz[z1]-R.z);if(k1<b)N1.push(k1,z1)}}let s=[];for(let j1=0;j1<N1.length;j1+=2)s.push(j1);if(s.length>j.count)s=s.sort((j1,h)=>N1[j1]-N1[h]).slice(0,j.count);let _1=F.geometry,D1=_1.attributes.iPose,Y1=_1.attributes.iColor;s.forEach((j1,h)=>{let Q1=N1[j1+1];D1.array.set([W.px[Q1],W.py[Q1],W.pz[Q1],W.yaw[Q1]],h*4),Y1.array.set(W.colour.subarray(Q1*4,Q1*4+4),h*4)}),_1.instanceCount=s.length,D1.clearUpdateRanges(),Y1.clearUpdateRanges(),D1.addUpdateRange(0,s.length*4),Y1.addUpdateRange(0,s.length*4),D1.needsUpdate=Y1.needsUpdate=!0,F.visible=s.length>0,N()}return O8(()=>{if(H)L();else E();if(B)w(...B)}),E(),{group:Q,update:w,stats:()=>({loaded:!!H,bikes:W?.count||0,shown:F?.visible?F.geometry.instanceCount:0,sheds:H?.sheds.length||0})}}async function LJ($,J,X,N){let U=()=>$.isConnected,Q=(Z)=>$.querySelector("#"+Z),H=Q("orbit-status"),Y=Q("view"),W=Q("view")?.querySelector(".sky-wash"),D=Q("orbit-canvas"),F=Q("place"),K=_2.MathUtils.clamp,I=_2.MathUtils.degToRad,B=_2.MathUtils.radToDeg,M={clientWidth:0,clientHeight:0};function q(){M.clientWidth=Y.clientWidth,M.clientHeight=Y.clientHeight}q();let E=new URLSearchParams(location.search).get("pixel")==="1",k=window.CAMPUS,O=new Map([...window.PKU_BUILDINGS,...k.landscapes,...k.places].map((Z)=>[Z.id,Z])),L=new _2.Raycaster,w=new _2.Vector2,R,A=()=>sessionStorage;function j(){let Z=document.createElement("canvas").getContext("webgl2");return Z?.getExtension("WEBGL_lose_context")?.loseContext(),Boolean(Z)}function p(Z){X?.(!1,Z)}let b=(Z)=>j8(Z,{tries:2,onRetry:(T,i)=>console.warn("Retrying map data",i,T?.message||T)}),a=n2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:E8}),G1=[r0("art/3d/",a),b(()=>z0()),n2("data/heritage-trees.json",{fetcher:E8}),n2("data/map-names.json",{fetcher:E8}),b(()=>z0("art/tsinghua/")),r0("art/tsinghua/",p3("catalog")),p3("places"),n2("art/environment/scene.json?v=20261203s",{fetcher:E8}),n2("art/environment/water-tiles.json",{fetcher:E8}),b(()=>M6())],N1=0,[u,S,x,Z1,s,_1,D1,Y1,j1,h]=await Promise.all(G1.map((Z)=>Z.then((T)=>{return N?.(30+Math.round(36*++N1/G1.length),"正在载入地形与道路"),T})));Promise.all([u.geometry,_1.geometry]).then(u5);let Q1=u.catalog,z1=_1.catalog,k1=(Z,T)=>Z>=S.info.bounds[0]&&T>=S.info.bounds[1]&&Z<=S.info.bounds[2]&&T<=S.info.bounds[3],P1={...S,info:{...S.info,labels:[...S.info.labels,...s.info.labels]},height:(Z,T)=>k1(Z,T)?S.height(Z,T):s.height(Z,T),set:(Z,T)=>{S.set(Z,T),s.set(Z,T)}},B2=new Set(z1.models.filter((Z)=>Z.outside).map((Z)=>Z.id));for(let Z of D1)if(!O.has(Z.id)&&!B2.has(Z.id))O.set(Z.id,{...Z,campus:"thu"});for(let Z of Z1){let T=O.get(Z.id);O.set(Z.id,{...T,...Z,name:Z.guide?Z.name:T?.name||Z.name,aliases:[...new Set([...Z.aliases||[],Z.name,T?.name].filter(Boolean))]})}N7(O),O.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let i1={...B7,...H7(Q1)};Q1.models=Q1.models.filter((Z)=>!i1[Z.id]);for(let Z of Object.keys(i1))O.delete(Z);for(let[Z,T]of[[Q1,S],[z1,s]])for(let i of Z.models){let E1=D5(i,T);i.origin[1]+=E1,i.bounds[1]+=E1,i.bounds[4]+=E1}try{R=await j8(()=>new _2.WebGLRenderer({canvas:D,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Z){throw J5({store:A,probe:j,reload:()=>location.reload(),card(){},stopped:()=>!U()}),Object.assign(Error("WebGL initialization failed",{cause:Z}),{code:"graphics"})}Z7(R.getContext());let n=X7(A);if(Z8.source!=="override"&&K3.indexOf(n?.tier)>=0&&K3.indexOf(n.tier)<K3.indexOf(Z8.tier))o3(n.tier,"recovery");let m=E&&new URLSearchParams(location.search).get("bake")==="1";if(m)for(let Z of K3)Object.assign(f2(Z),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(m)o3("high","override");R.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let C1=new _2.WebGLRenderTarget(1,1);m5((Z)=>{let T=R.getRenderTarget();R.setRenderTarget(C1);try{return R.compileAsync(Z,$1,O1)}finally{R.setRenderTarget(T)}});let O1=new _2.Scene;O1.background=new _2.Color(15197654);let $1=new _2.OrthographicCamera(-100,100,100,-100,0.1,1e4),W1=new b0($1,D);function Z2(Z){W1.mouseButtons.LEFT=Z?_2.MOUSE.ROTATE:_2.MOUSE.PAN,W1.mouseButtons.RIGHT=_2.MOUSE.ROTATE,Q("pan-mode").setAttribute("aria-pressed",String(!Z)),Q("rotate-mode").setAttribute("aria-pressed",String(Z));let T=E?"拖动平移":Z?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",i=E?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";Y.setAttribute("aria-label",(E?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?i:T+"。滚轮缩放。")),$.querySelector(".hint").textContent=T+"　/　滚轮缩放　/　点击建筑定位"}Q("pan-mode").onclick=()=>Z2(!1),Q("rotate-mode").onclick=()=>Z2(!0),Z2(!1),W1.minPolarAngle=I(25),W1.maxPolarAngle=I(70),W1.screenSpacePanning=!1,W1.enableDamping=!1,W1.rotateSpeed=0.65,W1.zoomSpeed=1.05,W1.zoomToCursor=!0;let t1=new Map([...Q1.models,...z1.models].map((Z)=>[Z.id,Z]));for(let Z of O.values()){let T=Z.members?.map((i)=>t1.get(i)).filter(Boolean);if(T?.length)Z.bounds=[0,1,2].map((i)=>Math.min(...T.map((E1)=>E1.bounds[i]))).concat([3,4,5].map((i)=>Math.max(...T.map((E1)=>E1.bounds[i]))))}for(let Z of Q1.models)if(!O.has(Z.id))O.set(Z.id,{id:Z.id,name:Q7,district:"建筑",unlisted:!0});let V2=new Intl.Collator("zh-CN",{numeric:!0}),K2=new Set(k.places.map((Z)=>Z.id)),X2=new Map;for(let Z of[...O.values()].filter((T)=>!T.unlisted).sort((T,i)=>V2.compare(T.name,i.name))){let T=K2.has(Z.id)?"校园地标":Z.district||"建筑";if(!X2.has(T)){let i=document.createElement("optgroup");i.label=T,X2.set(T,i)}X2.get(T).append(new Option(Z.name,Z.id))}if(X2.has("校园地标"))F.append(X2.get("校园地标"));for(let[Z,T]of X2)if(Z!=="校园地标")F.append(T);let C2=!1,K1=null,I1=0,e=0,g1,Y2,d1="",E2=!1,H2,r1,D2,b2,K8,V,_=Q("place-card"),g=(Z,T)=>[39.992-T/111034.48,116.304+Z/85403.82];function M1(Z){let T=O.get(Z),i=t1.get(Z);if(i)return[i.origin[0],i.origin[2]];if(T?.bounds)return[(T.bounds[0]+T.bounds[3])/2,(T.bounds[2]+T.bounds[5])/2];if(T?.point)return T.point;let E1=d2.anchor(T);return[E1.x,E1.z]}function t(Z){let T=O.get(Z);if(!T){_.hidden=!0;return}let i=T.campus==="thu"||(T.district||"").startsWith("清华")?"清华大学":"北京大学",E1=K2.has(T.id)?"校园地标":T.district||"建筑";Q("place-kicker").textContent=E1.includes("清华")||E1.includes("北大")||E1==="校园地标"?E1+" · "+i:i+" · "+E1,Q("place-name").textContent=T.name;let x1=V7(T,M7(T.name,T.aliases)),y1=Q("place-note");y1.textContent=x1,y1.hidden=!x1;let[f1,h2]=g(...M1(Z));_.dataset.coords=f1.toFixed(5)+", "+h2.toFixed(5);let p2=Q("place-copy");p2.lastChild.textContent="复制坐标",p2.title=_.dataset.coords,_.hidden=!1}function r(Z){if(F.value=Z,F.selectedIndex<0)F.value=""}function U1(Z){if(Z===d1&&_.hidden===!Z)return;if(d1=Z,r(Z),t(Z),Z&&!O.get(Z)?.unlisted)p1(Z)}function b1(){try{let Z=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(Z)?Z.filter((T)=>typeof T==="string"):[]}catch{return[]}}function p1(Z){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([Z,...b1().filter((T)=>T!==Z)].slice(0,5)))}catch{}}Q("place-close").onclick=()=>{U1(""),g2(),$2(),clearTimeout(Y2),Y2=setTimeout(I8,100)},Q("place-locate").onclick=()=>{if(d1)G2(d1)},Q("place-sun").onclick=()=>{let Z=Q("env-button");if(Z.getAttribute("aria-expanded")!=="true")Z.click()},Q("place-copy").onclick=async()=>{let Z=Q("place-copy"),T=Z.lastChild;try{await navigator.clipboard.writeText(_.dataset.coords),T.textContent="已复制"}catch{T.textContent=_.dataset.coords}clearTimeout(Z._reset),Z._reset=setTimeout(()=>{T.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(_.hidden?0:_.offsetHeight)+"px")}).observe(_);let h1=new _2.Group;O1.add(h1);let l1=q5(R),o=T5(R.getContext()),J1=i0(O1,[...S.info.trees,...s.info.trees,...Y1.extraTrees||[],...Y1.streetTrees||[],...Y1.avenueTrees||[]],$2,P1.height,Y1.forms,()=>n1.invalidate(),Z8.tier==="low"?new Set(Y1.streetTrees||[]):new Set,Y1.hedges||[]),n1=J6(O1,R,J1,Y1,P1.height,$2,()=>{clearTimeout(Y2),Y2=setTimeout(I8,180)},Q,U),O2={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Z)=>b2?.top(Z)},d2=G6(O,t1,K2,P1,G2,Q("pins"),D,[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")]),q2=()=>200/$1.zoom,X8=E5(R,j1,$2),P=()=>[...Q("map-layers").querySelectorAll("select,input[type=checkbox]")].sort((Z,T)=>(Z.type==="checkbox")-(T.type==="checkbox")),z=()=>P().map((Z)=>Z.type==="checkbox"?Z.checked:Z.value);function f(Z){P().forEach((T,i)=>{let E1=Z?.[i];if(T.type==="checkbox"){if(typeof E1==="boolean"&&T.checked!==E1)T.checked=E1,T.dispatchEvent(new Event("change",{bubbles:!0}))}else if(typeof E1==="string"&&T.value!==E1)[...T.parentElement.querySelectorAll("[data-value]")].find((x1)=>x1.dataset.value===E1)?.click()})}let v=!1;async function c(){if(v)return;v=!0,I8(),await J5({store:A,state:{tier:Z8.tier,layers:z(),cut:K1},probe:j,reload:()=>location.reload(),card:()=>p("graphics"),stopped:()=>!H1.lost||!U()||document.hidden}),v=!1}let H1=K7({watching:()=>U()&&!document.hidden,onLost(){if(delete D.dataset.ready,cancelAnimationFrame(I1),I1=0,X8.stop(),Z8.source!=="override"){let Z=K3.indexOf(Z8.tier);if(Z>0)o3(K3[Z-1],"recovery")}p("context")},onRestored(){delete D.dataset.ready,Q2.clear(),T1=null,l1.invalidate(),n1.invalidate(),$2()},onGiveUp:c});if(m)window.__bake={look:(Z,T,i)=>y2(new _2.Vector3(Z,0,T),45,30,i),ready:()=>E2&&Boolean(D.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:R,scene:O1,camera:$1,controls:W1,env:n1,frames:l1,drawScene:(Z)=>R1(Z),render:()=>L2(),motion:(Z)=>{P2=Z}};for(let Z of["input","change"])$.addEventListener(Z,()=>l1.invalidate(),!0);function R1(Z){let T=q2(),i=T>900,{farDetail:E1}=f2(),x1=i&&(E1===0||T>1500&&E1<2),y1=!x1?1:E1===0&&T>1500?4:2;S.merge(i,y1),s.merge(i,y1),J1.coarse(x1),D2?.setWide(i),V?.setWide(i),H2?.setWide(i),r1?.setWide(i),n1.focus(W1.target,$1);let f1=T>=350;if(f1)H2?.shadowPass(!0),r1?.shadowPass(!0);try{n1.renderShadow(l1.damageDraw)}finally{if(f1)H2?.shadowPass(!1),r1?.shadowPass(!1)}R.render(O1,Z)}function d(){if(E2&&C2&&U()&&!I1)e=performance.now(),I1=requestAnimationFrame(L2)}let B1=0,T1=null,m1=null,s1=0,q1=0,o1=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],L1=new Uint8Array(4096),Q2=new Map,U2=0;function T2(){let Z=R.getContext();if(!Z||R.getRenderTarget()||T1||typeof Z.fenceSync!=="function"||Z.isContextLost())return;if(G3()){if(!U2)U2=setTimeout(function y1(){if(U2=G3()?setTimeout(y1,1000):0,!U2)d()},1000);return}if(m1!==Z)m1=Z,Q2.clear();let T=D.getBoundingClientRect(),i=R.getPixelRatio(),E1=[];try{for(let y1 of o1){let f1=y1.getBoundingClientRect();if(!f1.width||f1.bottom<T.top||f1.top>T.bottom||f1.right<T.left||f1.left>T.right)continue;let h2=Math.min(32,Math.max(1,Math.round(f1.width*i))),p2=Math.min(32,Math.max(1,Math.round(f1.height*i))),k2=Math.round((f1.left-T.left+f1.width/2)*i-h2/2),w2=Math.round((T.bottom-f1.bottom+f1.height/2)*i-p2/2),A2=Q2.get(y1);if(!A2)A2=Z.createBuffer(),Q2.set(y1,A2),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,A2),Z.bufferData(Z.PIXEL_PACK_BUFFER,L1.byteLength,Z.STREAM_READ);else Z.bindBuffer(Z.PIXEL_PACK_BUFFER,A2);Z.readPixels(Math.max(0,k2),Math.max(0,w2),h2,p2,Z.RGBA,Z.UNSIGNED_BYTE,0),E1.push({surface:y1,buffer:A2,w:h2,h:p2})}}catch{return}finally{Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null)}if(!E1.length)return;let x1=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);Z.flush(),T1={gl:Z,sync:x1,jobs:E1,at:performance.now()},setTimeout(F2,40)}function F2(){if(!T1)return;let{gl:Z,sync:T,jobs:i,at:E1}=T1,x1=performance.now();if(Z.isContextLost()||Z!==R.getContext()){T1=null;return}if(Z.getSyncParameter(T,Z.SYNC_STATUS)!==Z.SIGNALED){if(x1-E1>E0)s1=x1+8000,A0(8000);setTimeout(F2,100);return}if((x1<s1||G3())&&x1-q1<500){setTimeout(F2,250);return}Z.deleteSync(T),T1=null;let y1=performance.now();try{for(let{surface:f1,buffer:h2,w:p2,h:k2}of i){Z.bindBuffer(Z.PIXEL_PACK_BUFFER,h2),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,L1,0,p2*k2*4);let w2=0,A2=0,M8=0;for(let w8=0;w8<p2*k2*4;w8+=16){let U8=(L1[w8]*0.299+L1[w8+1]*0.587+L1[w8+2]*0.114)/255;w2+=U8,A2+=U8*U8,M8++}let $8=w2/M8,J8=Math.sqrt(Math.max(0,A2/M8-$8*$8)),R8=$8<0.64&&($8>0.1||J8>0.06);if(window.__orbit)(window.__orbit.chrome??={})[f1.className.split(" ")[0]]={mean:+$8.toFixed(3),sd:+J8.toFixed(3),dense:R8};if(f1.dataset.backdrop==="dense"!==R8)if(R8)f1.dataset.backdrop="dense";else delete f1.dataset.backdrop}}catch{}finally{Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null)}if(performance.now()-y1>50)s1=performance.now()+8000,A0(8000)}function $2(){l1.invalidate(),d()}$2.damage=(Z)=>{l1.damage(Z),d()};function L2(){if(I1&&!m&&U()&&o.full()){let k2=performance.now()-e;if(k2>E0)P0(k2);I1=requestAnimationFrame(L2);return}if(I1)P0(performance.now()-e);if(I1=0,!U())return;if(!H1.canDraw(R.getContext()))return;let Z=S.thematic,T=f2(),i=E2&&!m&&Z8.tier!=="low"&&Z.envPhysical.value&&Z.water.value&&Z.envIce.value<0.5&&q2()<850&&X8.eligible($1)?1-_2.MathUtils.smoothstep(q2(),600,850):0,E1=l1.capture($1,(k2)=>{P1.set("waterMask",!0),w1.envHeightMask.value=1;try{R1(k2)}finally{P1.set("waterMask",!1),w1.envHeightMask.value=0}},1,T.msaa,i>0?X8.reach($1):0,!m&&Z8.tier!=="low"),x1=performance.now();if(q1=x1,clearTimeout(v2),l1.scissored&&!m)v2=setTimeout(()=>{if(!P2&&!I1&&U()&&l1.fill())d()},400);if(X8.present($1,E1,i),E1.drawn)o.push();if(O2.center=W1.target,d2.render($1,Y,q2(),d1,O2),!P2&&x1-B1>280)B1=x1,T2();if(!D.dataset.ready)D.dataset.ready="true",H.textContent="",X?.(!0),p5();if(O2.coordinates){let{x:k2,z:w2}=W1.target,[A2,M8,$8,J8]=s.info.bounds,R8=k2>=A2&&k2<=$8&&w2>=M8&&w2<=J8;Q("ground-readout").textContent=(116.304+k2/85403.82).toFixed(5)+"° E　"+(39.992-w2/111034.48).toFixed(5)+"° N"+(R8?"　地形约 "+(P1.height(k2,w2)+P1.info.datum).toFixed(1)+" m":"")}let y1=B(W1.getAzimuthalAngle()),f1=90-B(W1.getPolarAngle()),h2=B(Math.atan2(Math.sin(I(y1)),Math.sin(I(f1))*Math.cos(I(y1))));Q("north").style.transform="rotate("+h2+"deg)";{let k2=Q("angle"),w2=Math.round(f1)+"°";if(k2.value!==w2)k2.value=w2,k2.setAttribute("aria-label","俯角 "+w2),k2.title="俯角 "+w2+"（视线与地面的夹角）"}let p2=E?"":(0.12+0.88*_2.MathUtils.smoothstep(q2(),220,1500)).toFixed(2);if(W&&W.style.opacity!==p2)W.style.opacity=p2;D.dataset.azimuth=y1.toFixed(2),D.dataset.pitch=f1.toFixed(2),D.dataset.span=q2().toFixed(2)}let P2=!1,N2,l2=0,v2=0;function Q8(){if(!E2||!C2||!U()||g1)return;g1=setTimeout(()=>{if(g1=0,!U())return;$1.updateMatrixWorld();let Z=q2()/Math.max(1,M.clientHeight),T=(M.clientWidth+M.clientHeight)*Z;for(let i of[S,s])i.detail(Z,W1.target,T);D2?.detail(Z),H2?.update($1,M,q2(),d1),r1?.update($1,M,q2(),d1),b2?.update($1,M,q2()),J1.update(W1.target,q2(),{azimuth:W1.getAzimuthalAngle(),pitch:Math.PI/2-W1.getPolarAngle(),aspect:$1.right/$1.top}),K8?.update(W1.target,q2())},P2?150:85)}function I8(){if(!U())return;let Z=new URLSearchParams;if(n1.write(Z),d1)Z.set("place",d1);if(Z8.source==="override")Z.set("quality",Z8.tier);Z.set("at",[W1.target.x,W1.target.y,W1.target.z].map((i)=>i.toFixed(1)).join(",")),Z.set("orbit",[B(W1.getAzimuthalAngle()),90-B(W1.getPolarAngle()),q2()].map((i)=>i.toFixed(1)).join(",")),history.replaceState(null,"","#"+Z),J?.();let T=Q("pixel-link");if(T.setAttribute("data-camera-link",""),T.href="index.html?pixel=1#"+Z,Q("atlas-link").href="pixel.html#"+Z,E)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Z}function g2(){if(K1)K1=null,J1.cut(null)}function o2(){if(K1&&(d1!==K1.id||q2()>320||Math.hypot(W1.target.x-K1.tx,W1.target.z-K1.tz)>45))g2();C5($1,W1,s.info.bounds),d(),Q8(),clearTimeout(Y2),Y2=setTimeout(I8,220)}W1.addEventListener("change",o2);function y2(Z,T,i,E1,x1=20){W1.maxPolarAngle=I(90-x1);let y1=I(E?45:T),f1=I(E?30:K(i,x1,65)),h2=3600;W1.target.copy(Z),$1.position.set(Z.x+h2*Math.sin(y1)*Math.cos(f1),Z.y+h2*Math.sin(f1),Z.z+h2*Math.cos(y1)*Math.cos(f1)),$1.zoom=K(200/E1,W1.minZoom,W1.maxZoom),$1.updateProjectionMatrix(),W1.update(),o2()}let u8=new _2.Vector2;function X1(){if(!U())return;let{clientWidth:Z,clientHeight:T}=M,i=Z/T;$1.left=-100*i,$1.right=100*i,$1.top=100,$1.bottom=-100,W1.minZoom=200/Math.max(5700,6000/i),W1.maxZoom=50;let E1=f2(),x1=E?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,E1.maxDpr,Math.sqrt(E1.pixelBudget/(Z*T)));D.style.imageRendering=E?"pixelated":"auto";let y1=R.getSize(u8);if(R.getPixelRatio()!==x1||y1.x!==Z||y1.y!==T)R.setPixelRatio(x1),R.setSize(Z,T,!1);l1.invalidate(),$1.updateProjectionMatrix(),o2()}W1.addEventListener("start",()=>{if(clearTimeout(N2),P2)return;P2=!0,$.classList.add("manipulating"),b2?.motion(!0),n1.motion(!0)}),W1.addEventListener("end",()=>{clearTimeout(N2),N2=setTimeout(()=>{if(P2=!1,$.classList.remove("manipulating"),b2?.motion(!1),n1.motion(!1),!U())return;Q8(),d()},360)});let F1=null,G=null,C=null,y=()=>{return F1??=[...S.info.trees,...s.info.trees,...Y1.extraTrees||[],...Y1.streetTrees||[],...Y1.avenueTrees||[]].map(([,Z,T,i])=>{let E1=P1.height(Z,T);return[Z,T,E1+8.3*i,E1+2.6*i,3.4*i]}),G??=X3.flatMap((Z)=>Z.replaces.map((T)=>t1.get(T)).filter(Boolean).map((T)=>({id:T.id,bounds:T.bounds}))),{boxes:G,trees:F1}},l=null,A1=null;function v1(Z){if(l)return l[Z]||null;A1??=n2("data/building-fronts.json").then((T)=>{if(l=T,C&&d1===C.id&&C.view?.equals($1.position)&&$1.zoom===C.zoom)G2(C.id)},()=>{l={}});return}function u1(Z,T,i){if(!T||Y.clientWidth>=Y.clientHeight)return{};if(Z)return Z.roof?{roof:Z.roof,over:0,...Z.near?{least:Z.near}:{}}:{};return i<=e0+1?{roof:0.25,over:0.2}:{}}function G2(Z){if(Z==="thu/avenue"){_8("avenue");return}let T=O.get(Z),i=T?.bounds?T.members.map((U8)=>t1.get(U8)).filter(Boolean):null,E1=t1.get(Z)||(i?{bounds:T.bounds}:null);if(!T)return;U1(Z),C=null,g2();let x1=X3.find((U8)=>U8.place===Z&&U8.at),y1,f1;if(E1)f1=E1.bounds,y1=i?new _2.Vector3((f1[0]+f1[3])/2,f1[1],(f1[2]+f1[5])/2):new _2.Vector3(...E1.origin);else if(x1){let[U8,f8]=x1.at,s8=P1.height(U8,f8),S8=x1.radius;y1=new _2.Vector3(U8,s8+1,f8),f1=[U8-S8*0.7,s8,f8-S8*0.7,U8+S8*0.7,s8+Math.max(3,Math.min(10,S8*0.6)),f8+S8*0.7]}else y1=d2.anchor(T),f1=[y1.x-3,y1.y-0.5,y1.z-3,y1.x+3,y1.y+3,y1.z+3];let h2=Math.max(0.95,Y.clientWidth/Y.clientHeight),p2=Math.hypot(f1[3]-f1[0],f1[5]-f1[2]),k2=f1[4]-f1[1],w2=Math.max(22,1.24*p2/h2,1.2*(p2*0.48+k2*0.85));if(!E1&&!x1)w2=Z==="relation/21716245"?320:135;let A2=d0(Z)||(i?.length?d0(i[0].id):null);if(A2?.phone&&Y.clientWidth<Y.clientHeight)A2={...A2,...A2.phone};let M8=!A2&&E1&&!i?v1(Z):null,$8=A2?A2.azimuth:M8?M8[2]:E1||x1?0:B(W1.getAzimuthalAngle()),J8=A2?A2.tilt:E1||x1?e0:Math.min(45,90-B(W1.getPolarAngle())),R8=A2?.look||A2?.front||(M8?M8.slice(0,2):null);if(A2)w2=Math.max(w2,30);if(A2?.extent)w2=A2.extent;let w8=y1;if((E1||x1)&&!E){let U8=[H2?.surfaces(),r1?.surfaces()].filter(Boolean);C=U8.length<2||M8===void 0?{id:Z}:null;let f8=n6({meshes:U8,...y()},(f1[0]+f1[3])/2,(f1[2]+f1[5])/2,Math.min(260,Math.max(90,w2*1.6)),new Set([Z,...(i||[]).map((r8)=>r8.id)])),s8=!!(A2||M8);if(!s8&&E1)$8=(f1[3]-f1[0]>=f1[5]-f1[2]?[0,180]:[-90,90]).map((p8)=>[p8,v3(f8,f1,p8,J8,!1)+(p8===0||p8===-90?0:0.04)]).sort((p8,C3)=>p8[1]-C3[1])[0][0];let S8=A2?.tilt<W0,J3=S8?{azimuth:$8,pitch:Math.max(t0,J8)}:i6(f8,f1,$8,K(J8,W0,N0),{turn:!0,maxPitch:N0,turnLimit:A2?30:s8?45:90,trees:!s8,entrance:R8});if(Math.abs(J3.azimuth-$8)>20)R8=null;$8=J3.azimuth,J8=J3.pitch;let x8=j2(),L8=s6(f1,$8,J8,{entrance:R8,aspect:Y.clientWidth/Y.clientHeight,free:x8.free,shift:(x8.bottom-x8.top)/2/x8.height,extent:A2?.extent||0,least:A2?30:22,low:A2?.low,wall:A2?.wall,...u1(A2,E1&&!i,J8)});if(window.__orbit)window.__orbit.focus={id:Z,azimuth:$8,pitch:J8,...L8};w2=L8.extent,w8=new _2.Vector3(...L8.target);let A3=A2?.look?A2.front:L8.entrance;O2.focusPin=A2?.front?{id:Z,pt:new _2.Vector3(A3[0],f1[4]+1.3,A3[1])}:null;let y3=v3(f8,f1,$8,J8,!0,L8.entrance),Y3=S8||y3-v3(f8,f1,$8,J8,!1,L8.entrance)>0.05;if(Y3||A2){let r8=I($8);K1={id:Z,x:L8.entrance[0],z:L8.entrance[1],dx:Math.sin(r8),dz:Math.cos(r8),r:S8?K(0.45*L8.extent*Y.clientWidth/Y.clientHeight,4,40):K(0.3*L8.width,4,14),tx:L8.target[0],tz:L8.target[2],tan:Math.tan(I(J8)),...S8?{back:6}:Y3?{}:{back:-12},length:Y3?K((S8?20:16)/Math.tan(I(J8)),25,S8?80:60):0},J1.cut(K1)}}if(y2(w8,$8,J8,w2,Math.min(W0,J8)),C)C.view=$1.position.clone(),C.zoom=$1.zoom}let a1=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],I2=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],z2=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],R2=()=>Y.clientWidth<Y.clientHeight||Y.clientHeight<600;function j2(){let Z=Y.getBoundingClientRect(),T=0,i=0;for(let E1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let x1=E1.getBoundingClientRect();if(!x1.height||x1.bottom<Z.top||x1.top>Z.bottom)continue;if((x1.top+x1.bottom)/2-Z.top<Z.height/2){if(!E1.matches(".location")||R2()&&x1.width>0.35*Z.width)T=Math.max(T,x1.bottom-Z.top)}else i=Math.max(i,Z.bottom-x1.top)}if(!_.hidden){let E1=_.getBoundingClientRect(),x1=parseFloat(getComputedStyle(_).translate.split(" ")[1])||0;if(E1.height&&E1.width>0.5*Z.width)i=Math.max(i,Z.bottom-(E1.top-x1)+10)}return{height:Z.height,top:T,bottom:i,free:K((Z.height-T-i)/Z.height,0.45,1)}}function i2(Z,{pitch:T,from:i,to:E1,prefer:x1,side:y1,cost:f1,depth:h2=1.06}){let p2=Y.clientWidth/Y.clientHeight,k2=I(T),w2=null,{height:A2,top:M8,bottom:$8,free:J8}=j2();for(let J3=i;J3<=E1;J3+=5){let x8=I(J3),L8=[Math.sin(x8)*Math.cos(k2),Math.sin(k2),Math.cos(x8)*Math.cos(k2)],A3=[Math.cos(x8),-Math.sin(x8)],y3=[L8[1]*-Math.sin(x8),L8[2]*Math.cos(x8)-L8[0]*-Math.sin(x8),-L8[1]*Math.cos(x8)],Y3=1/0,r8=-1/0,p8=1/0,C3=-1/0;for(let[W5,M5]of Z){let U5=W5*A3[0]+M5*A3[1],G5=W5*y3[0]+M5*y3[2];Y3=Math.min(Y3,U5),r8=Math.max(r8,U5),p8=Math.min(p8,G5),C3=Math.max(C3,G5)}let B5=Math.max((C3-p8)*h2/J8,(r8-Y3)*y1/p2),N5=B5*(1+f1*Math.abs(J3-x1));if(!w2||N5<w2.cost)w2={a:J3,cost:N5,extent:B5,cx:(Y3+r8)/2,cy:(p8+C3)/2,xs:A3,up:y3}}let{xs:R8,up:w8,cx:U8}=w2,f8=w2.cy+(M8-$8)/2/A2*w2.extent,s8=R8[0]*w8[2]-R8[1]*w8[0],S8=new _2.Vector3((U8*w8[2]-R8[1]*f8)/s8,0,(R8[0]*f8-U8*w8[0])/s8);y2(S8,w2.a,T,w2.extent)}function Y8(){if(U1(""),R2()){i2([...I2,...z2],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Z=Y.clientWidth/Y.clientHeight;i2(a1,{pitch:59,from:-40,to:50,prefer:10,side:Z<1?1.1:1.04,cost:Z<1?0.001:0.003})}function t2(){let Z=new URLSearchParams(location.hash.slice(1)),T=i1[Z.get("place")]||Z.get("place"),i=J7(location.hash);if(i)o3(i,"override"),Z8.source="override";if(Z.get("detail")==="lean"||Z.get("detail")==="full")$7(Z.get("detail")==="lean");n1.restore(Z);let E1=Z.get("at")?.split(",").map(Number),x1=Z.get("orbit")?.split(",").map(Number);if(E1?.length===3&&x1?.length===3&&[...E1,...x1].every(Number.isFinite)&&x1[2]>0){U1(O.has(T)?T:""),y2(new _2.Vector3(K(E1[0],s.info.bounds[0],s.info.bounds[2]),K(E1[1],-10,100),K(E1[2],s.info.bounds[1],s.info.bounds[3])),x1[0],x1[1],x1[2],K(x1[1],t0,20));return}if(Z.get("view")==="avenue"){_8("avenue");return}if(Z.get("view")==="thu"){_8("thu");return}if(Z.get("view")==="pku"){_8("pku");return}if(Z.get("view")==="all"){Y8();return}if(O.has(T)){G2(T);return}Y8()}function _8(Z){if(U1(""),Z==="all"){Y8();return}if(Z==="avenue"){y2(new _2.Vector3(575,0,-950),0,64,Math.max(3470,850*Y.clientHeight/Y.clientWidth));return}if(R2()){let T=Y.clientWidth<Y.clientHeight;if(Z==="thu")i2(z2,{pitch:55,from:-25,to:25,prefer:10,side:T?0.92:1.06,cost:0.002});else i2(I2,{pitch:T?60:55,from:-10,to:40,prefer:20,side:T?0.8:1.1,cost:0.002});return}if(Z==="thu")y2(new _2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*Y.clientHeight/Y.clientWidth));else y2(new _2.Vector3(-130,0,0),38,53,Math.max(1680,2540*Y.clientHeight/Y.clientWidth))}Q("campus-view").onchange=(Z)=>{_8(Z.target.value),Z.target.value=""},S.onChange($2),s.onChange($2),O1.add(S.mesh,s.mesh);let N8=0;function d8(){if(N8++,N?.(N8===2?96:85,N8===2?"正在绘制首帧":"正在组装校园建筑"),N8===2){if(n1.invalidate(),E2=!0,C&&d1===C.id&&C.view?.equals($1.position)&&$1.zoom===C.zoom)G2(C.id)}Q8(),$2()}H2=a0(h1,u,$2,d8,p,S.thematic,"art/3d/",U,(Z)=>O.get(Z)?.name),r1=a0(h1,_1,$2,d8,p,s.thematic,"art/tsinghua/",U,(Z)=>O.get(Z)?.name);for(let[Z,T]of[[H2,Q1],[r1,z1]])for(let i of T.models)if(i.outside)Z.replace(i.id,!0);if(b2=h6(h1,[{campus:"pku",models:Q1.models,architecture:H2},{campus:"thu",models:z1.models,architecture:r1}],P1.height,$2,()=>n1.recast()),K8=e6(O1,[{campus:"pku",architecture:H2},{campus:"thu",architecture:r1}],P1.height,$2),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:H2,thuArchitecture:r1,landmarks:b2,streetLife:K8,scene:O1,camera:$1,terrain:P1.height,catalogs:[Q1,z1]};D2=U6(O1,S,$2,P1.height,h,s.thematic);let l8=l5();V=o5(O1,s,l8,$2),s5(D2.roads,P1.height,s.info.bounds,s,i5(),$2,()=>n1.recast()),Promise.allSettled([h.heavy,l8,J1.loaded]).then(h5);let r2,e1=new Promise((Z)=>{r2=Z});Promise.all([a3,e1]).then(()=>{let Z=[H2,r1].filter((T)=>T.inView($1)).map((T)=>T.requestAppearance());return Promise.allSettled(Z)}).then(b5),N?.(74,"正在组装校园建筑");{let Z=new _2.WebGLRenderTarget(1,1);R.setRenderTarget(Z),R.compileAsync(O1,$1).catch(()=>{}).finally(()=>Z.dispose()),R.setRenderTarget(null)}let u2=Q("zone-legend"),q8=Q("zone-list"),N3=[[S,D2.data.districts],[s,s.info.districts]].flatMap(([Z,T])=>T.map((i,E1)=>{let x1=[1,3,5].map((f1)=>parseInt(i.color.slice(f1,f1+2),16)/255);Z.thematic.zoneColors.value[E1].set(...x1);let y1=document.createElement("button");return y1.type="button",y1.textContent=i.name,y1.style.setProperty("--zone",i.color),q8.append(y1),y1.setAttribute("aria-pressed","false"),y1.onclick=()=>{q8.querySelectorAll("button").forEach((A2)=>A2.setAttribute("aria-pressed",String(A2===y1))),S.set("activeZone",-1),s.set("activeZone",-1),Z.set("activeZone",E1+1),U1("");let[f1,h2,p2,k2]=i.bounds,w2=new _2.Vector3((f1+p2)/2,P1.height(...i.center),(h2+k2)/2);y2(w2,0,64,Math.max((p2-f1)*Y.clientHeight/Y.clientWidth,k2-h2)*1.28+35)},{name:i.name,pt:new _2.Vector3(i.center[0],P1.height(...i.center)+2,i.center[1])}}));function W8(){P1.set("activeZone",0),q8.querySelectorAll("button").forEach((Z)=>Z.setAttribute("aria-pressed","false")),Y8()}Q("drive-arrows").onchange=(Z)=>{D2.guide.visible=Z.target.checked,V.guide.visible=Z.target.checked,$2()},Q("zone-all").onclick=W8,Q("districts").onchange=(Z)=>{let T=Z.target.checked;if(u2.hidden=!T,P1.set("districtView",T),O2.zones=T?N3:null,T)W8();L3(),$2()};let o8=new _2.BufferGeometry,W3=[];for(let[Z,T]of x.points)W3.push(Z,P1.height(Z,T)+0.15,T);o8.setAttribute("position",new _2.Float32BufferAttribute(W3,3));let n8=new _2.Points(o8,new _2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));n8.visible=!1,n8.renderOrder=3,O1.add(n8),new ResizeObserver(()=>{q(),X1()}).observe(Y),O8(()=>{X1(),Q8(),$2()});function M3(Z,T=0){y2(W1.target.clone(),B(W1.getAzimuthalAngle())+Z,90-B(W1.getPolarAngle())+T,q2(),90-B(W1.maxPolarAngle))}function n3(Z){$1.zoom=K($1.zoom*Z,W1.minZoom,W1.maxZoom),$1.updateProjectionMatrix(),W1.update(),o2()}F.onchange=()=>{let Z=F.value;if(Q("find-place").value)Q("find-place").value="",P3();Z?G2(Z):Y8()},Q("fit").onclick=Y8,Q("north").onclick=()=>M3(-B(W1.getAzimuthalAngle())),Q("plus").onclick=()=>n3(1.35),Q("minus").onclick=()=>n3(0.7407407407407407),Q("turn-left").onclick=()=>M3(-45),Q("turn-right").onclick=()=>M3(45);let i8=Q("map-layers"),F3=Q("layers-button"),G0;function f3(Z){if($0(i8,F3,Z),!Z)return;let T=O.get(d1),i=Q("place-evidence");if(i.replaceChildren(),!T?.source)return;G0??=fetch("data/appearance-references.json").then((E1)=>{if(!E1.ok)throw Error(E1.status);return E1.json()}).catch(()=>{return G0=null,{}}),G0.then((E1)=>{let x1=E1[T.id];if(!x1||d1!==T.id||i8.hidden||!i.isConnected)return;let y1=document.createElement("p");if(y1.textContent=x1.note+" ",x1.url){let f1=document.createElement("a");f1.href=x1.url,f1.target="_blank",f1.rel="noreferrer",f1.textContent="复核资料",y1.append(f1)}i.querySelector("[data-appearance]")?.remove(),y1.dataset.appearance="",i.append(y1)}),i.append(document.createTextNode(T.name+(T.heightNote?" · "+T.heightNote:"")+"。"+(T.formNote||"")+" "));for(let[E1,x1]of[[T.source,"位置来源"],[T.guide,T.heightNote?"标高依据":"校方导览"],[T.formSource,"立面资料"]]){if(!E1||!/^https?:/.test(E1))continue;let y1=document.createElement("a");y1.href=E1,y1.target="_blank",y1.rel="noreferrer",y1.textContent=x1,i.append(y1," ")}}F3.onclick=()=>f3(F3.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Z)=>{if(!i8.hidden&&!i8.contains(Z.target)&&!F3.contains(Z.target)&&!(e3()&&Z.target.closest("#orbit-canvas,#pins"))&&!Z.target.closest(".zoom,.orientation"))f3(!1)}),F3.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")f3(!1)}),i8.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")f3(!1),F3.focus()});function L3(){let Z=Number(Q("basemap").value),T=Z===0,i=T&&!O2.contours;Q("terrain-note").hidden=!O2.contours,O2.flat=!i,n1.physical(i&&!Q("districts").checked&&!i8.querySelector("[data-layer=canopyHeights]").checked&&!i8.querySelector("[data-layer=compareWater]").checked),P1.set("baseline",Z),h1.visible=i;let E1=i8.querySelector("[data-layer=roads]").checked;if(D2.roads.visible=T&&E1,V.roads.visible=i&&E1,D2.sports.visible=T,V.sports.visible=i,J1.group.visible=i&&Q("trees").checked,Q("trees").disabled=!i,Q("outline-control").hidden=T,Q("baseline-credit").hidden=T,Q("raster-credit").hidden=T,Q("raster-credit").textContent=Z===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Z===3)Q("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Z===1)Q("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Z===2)Q("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";$2()}Q("source-photo").addEventListener("click",()=>{let{x:Z,z:T}=W1.target,i=Math.max(55,Math.min(650,q2()*0.54)),E1=[116.304+(Z-i)/85403.82,39.992-(T+i)/111034.48,116.304+(Z+i)/85403.82,39.992-(T-i)/111034.48],x1=new URLSearchParams({bbox:E1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});Q("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+x1}),Q("imagery-link").addEventListener("click",()=>{let{x:Z,z:T}=W1.target,i=new URL("https://www.arcgis.com/apps/mapviewer/index.html");i.search=new URLSearchParams({basemap:"satellite",center:[116.304+Z/85403.82,39.992-T/111034.48].map((E1)=>E1.toFixed(6)).join(","),level:"18"}),Q("imagery-link").href=i.href}),Q("basemap").onchange=L3,Q("outlines").onchange=(Z)=>{P1.set("outlines",Z.target.checked),$2()},Q("trees").onchange=L3,Q("name-density").onchange=(Z)=>{O2.density=Z.target.value,$2()},Q("history-trees").onchange=(Z)=>{n8.visible=Z.target.checked,Q("history-legend").hidden=!n8.visible,$2()},Q("coordinates").onchange=(Z)=>{O2.coordinates=Z.target.checked,Q("ground-readout").hidden=!Z.target.checked,Q("map-centre").hidden=!Z.target.checked,$2()},Q("laser-points").onchange=(Z)=>{O2.laser=Z.target.checked,$2()};for(let Z of i8.querySelectorAll("[data-layer]"))Z.onchange=()=>{let T=Z.dataset.layer;if(P1.set(T,Z.checked),T==="roads")D2.roads.visible=Z.checked&&Number(Q("basemap").value)===0,V.roads.visible=D2.roads.visible&&!O2.contours;if(T==="contours")O2.contours=Z.checked,Q("height-legend").hidden=!Z.checked,L3();if(T==="canopyHeights"||T==="compareWater")L3();if(T==="canopyHeights")Q("canopy-legend").hidden=!Z.checked;if(T==="compareWater")Q("water-legend").hidden=!Z.checked;$2()};Q("contour-step").onchange=(Z)=>{O2.interval=Number(Z.target.value),P1.set("interval",O2.interval),i8.querySelector("[data-layer=contours]").checked=!0,P1.set("contours",!0),O2.contours=!0,Q("height-legend").hidden=!1,L3(),$2()};let T8=Q("find-place"),b3=[...F.options].filter((Z)=>Z.value),Z5=new Map(b3.map((Z)=>[Z.value,Z])),U7=(Z)=>!!X3.find((T)=>T.place===Z||T.replaces.includes(Z)||T.clip?.model===Z)||!!O.get(Z)?.members?.some((T)=>X3.some((i)=>i.replaces.includes(T))),G7=W7(b3.map((Z)=>O.get(Z.value)||{id:Z.value,name:Z.textContent}),{landmark:U7,featured:(Z)=>K2.has(Z.id)||!!Z.major,locate:(Z)=>{let T=t1.get(Z.id),i=T?T.origin:d2.anchor(Z);return T?[i[0],i[2]]:[i.x,i.z]}}),D7=(Z,T,i)=>{let E1=!1;for(let x1=0,y1=Z.length-1;x1<Z.length;y1=x1++){let[f1,h2]=Z[x1],[p2,k2]=Z[y1];if(h2>i!==k2>i&&T<(p2-f1)*(i-h2)/(k2-h2)+f1)E1=!E1}return E1},K5=(Z,T)=>{let i=new _2.Vector3(Z,0,T).project($1);return Math.abs(i.x)<1&&Math.abs(i.y)<1},I7=()=>{let{x:Z,z:T}=W1.target;if(K5(-450,150)&&K5(2100,-1100))return{campus:null};return{campus:D7(z2,Z,T)?"thu":"pku",at:[Z,T]}},X5={thu:"清华",pku:"北大"},E3=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),V8=Q("place-matches"),D0=new Map(b3.map((Z)=>[Z,Z.parentElement])),i3=!1;function Q5(Z){if(!Z)return;if(T8.value="",V8.hidden=!0,P3(),G2(Z.value),T8.blur(),V8.contains(document.activeElement))Y.focus({preventScroll:!0})}function P3(){let Z=T8.value.trim().toLowerCase(),T=I7(),i=Z?G7(Z,T).map((x1)=>Z5.get(x1.id)):b3,E1=Z?[]:b1().map((x1)=>Z5.get(x1)).filter(Boolean);if(!V8.hidden)V8.hidden=!Z&&!E1.length;if((Z||E1.length)&&document.activeElement===T8){V8.replaceChildren();let x1=new Map;if(!Z)x1.set("最近",E1);for(let y1 of Z?i.slice(0,8):[]){let f1=O.get(y1.value)?.campus==="thu"?"thu":"pku",h2=D0.get(y1).label,p2=f1===T.campus||h2.includes(X5[f1])?h2:h2+" · "+X5[f1];if(!x1.has(p2))x1.set(p2,[]);x1.get(p2).push(y1)}for(let[y1,f1]of x1){let h2=document.createElement("div");h2.className="match-section",h2.setAttribute("role","presentation"),h2.textContent=y1,V8.append(h2);for(let p2 of f1){let k2=document.createElement("button");k2.type="button";let w2=document.createElement("i"),A2=document.createElement("span"),M8=document.createElement("b");w2.className="match-glyph",w2.setAttribute("aria-hidden","true"),w2.innerHTML=P5(p2.textContent,D0.get(p2).label);let $8=O.get(p2.value),J8=Y7($8||{name:""})?.name;M8.textContent=p2.textContent+(J8&&!$8.name.includes(J8)?" · "+J8:""),A2.append(M8),k2.append(w2,A2),k2.title=M8.textContent,k2.setAttribute("aria-label",M8.textContent+"，"+y1),k2.onclick=()=>Q5(p2),V8.append(k2)}}if(Z&&!i.length){let y1=document.createElement("p");y1.textContent="没有匹配的地点",V8.append(y1)}if(!E3.matches){let y1=T8.closest(".location");V8.style.top=y1.offsetTop+y1.offsetHeight+8+"px",V8.style.left=y1.offsetLeft+"px",V8.style.width=Math.max(y1.offsetWidth,340)+"px"}V8.hidden=!1}if(!E3.matches||i3){if(Z||i3){for(let x1 of X2.values())x1.replaceChildren();for(let x1 of E3.matches?b3:i)D0.get(x1).append(x1)}i3=!!Z&&!E3.matches,F.options[0].textContent=Z&&!i.length?"没有匹配的地点":"浏览校园",r(i3?"":d1)}return i[0]}function Y5(){if(E3.matches&&document.activeElement===T8)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",Y5),T8.onfocus=()=>{Y5(),P3()},T8.oninput=P3,T8.onkeydown=(Z)=>{if(Z.isComposing)return;if(Z.key==="Enter")Q5(P3()),Z.preventDefault();if(Z.key==="ArrowDown"&&!V8.hidden)Z.preventDefault(),V8.querySelector("button")?.focus();if(Z.key==="Escape")V8.hidden=!0,T8.blur()};let V5=(Z)=>{if(!V8.contains(Z.relatedTarget)&&Z.relatedTarget!==T8)V8.hidden=!0};T8.addEventListener("focusout",V5),V8.addEventListener("focusout",V5),V8.onkeydown=(Z)=>{if(Z.key==="Escape"){T8.focus(),V8.hidden=!0;return}if(Z.key==="ArrowDown"||Z.key==="ArrowUp"){Z.preventDefault();let T=[...V8.querySelectorAll("button")],i=T.indexOf(Z.target);(Z.key==="ArrowDown"?T[i+1]:T[i-1]||T8)?.focus()}},E3.addEventListener("change",()=>{V8.hidden=!0,P3()});let Q3=null;D.addEventListener("pointerdown",(Z)=>{Q3=Z.isPrimary&&Z.button===0&&!Z.shiftKey?[Z.clientX,Z.clientY]:null}),D.addEventListener("pointercancel",()=>Q3=null),D.addEventListener("pointermove",(Z)=>{if(Q3&&Math.hypot(Q3[0]-Z.clientX,Q3[1]-Z.clientY)>4)Q3=null});function H5(Z,T){if(!E2||!h1.visible)return;let i=D.getBoundingClientRect();w.set((Z-i.left)/i.width*2-1,1-(T-i.top)/i.height*2),L.setFromCamera(w,$1);let E1=[H2.pick(L),r1.pick(L),b2.pick(L)].filter(Boolean).sort((x1,y1)=>x1.distance-y1.distance)[0];if(E1)G2(E1.id)}D.addEventListener("pointerup",(Z)=>{if(Q3)H5(Z.clientX,Z.clientY);Q3=null});let _7=O5(D,{read:()=>({x:W1.target.x,z:W1.target.z,heading:B(W1.getAzimuthalAngle()),pitch:90-B(W1.getPolarAngle()),span:q2()}),apply:(Z)=>y2(new _2.Vector3(Z.x,W1.target.y,Z.z),Z.heading,Z.pitch,Z.span),limits:()=>({min:200/W1.maxZoom,max:200/W1.minZoom}),fixed:()=>E,start:()=>W1.dispatchEvent({type:"start"}),end:()=>W1.dispatchEvent({type:"end"}),pick:H5});if(window.addEventListener("keydown",(Z)=>{if(!U()||Z.target.closest?.("select,input,a,button")||Z.ctrlKey||Z.metaKey)return;switch(Z.key){case"ArrowLeft":M3(-10);break;case"ArrowRight":M3(10);break;case"ArrowUp":M3(0,5);break;case"ArrowDown":M3(0,-5);break;case"+":case"=":n3(1.25);break;case"-":n3(0.8);break;case"Home":Y8();break;default:return}Z.preventDefault()}),D.addEventListener("webglcontextlost",(Z)=>{Z.preventDefault(),H1.lose()}),D.addEventListener("webglcontextrestored",()=>H1.restore()),document.addEventListener("visibilitychange",()=>{if(document.hidden)H1.sleep();else H1.wake()}),n)f(n.layers);return{resume(Z){H1.wake();let T=new URLSearchParams(location.search).get("pixel")==="1",i=T&&new URLSearchParams(location.search).get("panel")==="weather"&&(!C2||Z);E=T,W1.enableRotate=!E,$.classList.toggle("fixed-projection",E),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",E);for(let y1 of $.querySelectorAll("nav a"))if(y1.dataset.resume===(E?"pixel":"orbit"))y1.setAttribute("aria-current","page");else y1.removeAttribute("aria-current");if(E)Z2(!1);else Z2(Q("rotate-mode").getAttribute("aria-pressed")==="true");if(Q("north").disabled=E,E)document.title="云上校园 · 等距模式";clearTimeout(l2),n1.resume(),q(),X1();let x1=!C2;if(x1)y2(new _2.Vector3,40,34,320),C2=!0,Z=!0;if(Z)t2();if(x1&&n?.cut?.id===d1)K1=n.cut,J1.cut(K1);if(r2(),i&&Q("env-panel").hidden)Q("env-button").click();I8(),Q8(),$2()},suspend(){if(_7.cancel(),n1.suspend(),clearTimeout(l2),l2=setTimeout(()=>l1.release(),1e4),X8.release(),clearTimeout(N2),P2=!1,$.classList.remove("manipulating"),b2?.motion(!1),n1.motion(!1),clearTimeout(Y2),clearTimeout(g1),g1=0,cancelAnimationFrame(I1),I1=0,f3(!1),Q("env-button").getAttribute("aria-expanded")==="true")Q("env-button").click()},flush:I8}}export{LJ as mountOrbit};
