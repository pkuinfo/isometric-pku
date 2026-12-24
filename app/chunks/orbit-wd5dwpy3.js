import{a as J3,b as z5,c as G6,d as D6,e as I6,f as _6,g as O6,h as F6,i as E6,j as L6}from"./app-2qn521mt.js";import{oa as N0,pa as j8,qa as n2,ra as M6,sa as U6,ta as Q5}from"./app-tf6e3xkm.js";import{Aa as z0,ua as j0,va as V7,wa as c3,xa as D3,za as G3}from"./app-z8pzm6j6.js";import{Oa as $0,Pa as Z3,Qa as Q8,Ra as u2,Sa as B6,Ta as n3,Ua as D8,Va as N6,Wa as W6,Ya as J0}from"./app-8j0tbs56.js";import{tc as K1}from"./app-7sfhqjbv.js";function P5($,J){let K=J.info.offsets[$.id]??J.height($.origin[0],$.origin[2]),[N,U,Q,H,V,W]=$.bounds;if((H-N)*(W-Q)<30&&V-U<8){let G=[0,0.5,1].flatMap((X)=>[0,0.5,1].map((O)=>J.height(N+(H-N)*X,Q+(W-Q)*O))),_=U+K-Math.max(...G);if(_>0.15)K-=_}return K}function A5($,J,K,N,U){let Q=K.heading*Math.PI/180,H=K.span/U,V=($-N/2)*H,W=(J-U/2)*H/Math.sin(K.pitch*Math.PI/180);return[V*Math.cos(Q)+W*Math.sin(Q),W*Math.cos(Q)-V*Math.sin(Q)]}function C5([$,J]){let K=J.x-$.x,N=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(K,N)),angle:Math.atan2(N,K)}}function S6($,J,K){if(K)return"transform";let[N,U]=J.map((V,W)=>({x:V.x-$[W].x,y:V.y-$[W].y})),Q=Math.hypot(N.x+U.x,N.y+U.y)/2,H=Math.hypot(N.x-U.x,N.y-U.y)/2;if(Q>=5&&Q>H*1.4&&N.x*U.x+N.y*U.y>0)return"orbit";if(H>=5)return"transform";return null}function j6($,J,K,N,U,Q,H,V){let W={...$},G=J[0],_=K[0];if(K.length===2){if(G=C5(J),_=C5(K),N==="orbit")return W.heading-=(_.x-G.x)*0.3,W.pitch=Math.max(20,Math.min(65,$.pitch-(_.y-G.y)*0.22)),W;W.span=Math.min(V.max,Math.max(V.min,$.span*G.distance/_.distance));let B=_.angle-G.angle;if(!U)W.heading+=Math.atan2(Math.sin(B),Math.cos(B))*180/Math.PI}let X=A5(G.x,G.y,$,Q,H),O=A5(_.x,_.y,W,Q,H);return W.x+=X[0]-O[0],W.z+=X[1]-O[1],W}function q5($,{read:J,apply:K,limits:N,fixed:U,start:Q,end:H,pick:V}){let W=new Map,G=[],_=[],X=null,O=null,B=0,M=()=>Array.from(W.values());function z(){if(cancelAnimationFrame(B),B=0,!W.size||W.size>2)return;let A=M();if(A.every((k,c)=>k.x===G[c].x&&k.y===G[c].y))return;if(A.length===2){let k=S6(_,A,U());if(k)X=k,_=A;if(!X)return}if(A.length===1&&O)return;K(j6(J(),G,A,X,U(),$.clientWidth,$.clientHeight,N())),G=A}function P(){G=M(),_=G,X=null}function S(A){let k=$.getBoundingClientRect();return{x:A.clientX-k.left,y:A.clientY-k.top}}function I(A){if(A.pointerType!=="touch")return;A.stopImmediatePropagation(),z();let k=S(A);if(O=W.size===0?k:null,!W.size)Q();W.set(A.pointerId,k),$.setPointerCapture(A.pointerId),P()}function L(A){if(!W.has(A.pointerId))return;A.stopImmediatePropagation();let k=S(A);if(O&&Math.hypot(O.x-k.x,O.y-k.y)>4)O=null;if(W.set(A.pointerId,k),!B)B=requestAnimationFrame(z)}function T(A){if(!W.has(A.pointerId))return;if(A.stopImmediatePropagation(),A.type==="pointerup")L(A);else O=null;if(z(),W.delete(A.pointerId),P(),!W.size){if(H(),O)V(A.clientX,A.clientY)}O=null}function q(){cancelAnimationFrame(B),B=0,O=null;let A=[...W.keys()];W.clear(),P();for(let k of A)if($.hasPointerCapture(k))$.releasePointerCapture(k);if(A.length)H()}for(let[A,k]of Object.entries({pointerdown:I,pointermove:L,pointerup:T,pointercancel:T,lostpointercapture:T}))$.addEventListener(A,k,!0);return window.addEventListener("blur",q),{cancel:q}}import*as J8 from"three";var W3=[-2700,-4200,4400,2400];import*as o2 from"three";var z1={envSun:{value:new o2.Vector3(0,1,0)},envBeam:{value:new o2.Vector3(1,1,1)},envSky:{value:new o2.Vector3(0.7,0.7,0.7)},envGround:{value:new o2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new o2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLandMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new o2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new o2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new o2.Vector4},envPhenology:{value:new o2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new o2.Vector3},envGlow:{value:new o2.Vector3},envFocus:{value:new o2.Vector3},envEye:{value:new o2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new o2.Matrix4},envNearInfo:{value:new o2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new o2.Matrix4},envTopInfo:{value:new o2.Vector4(640,200,0,0)},envHeightMask:{value:0}},k6=[0.085,0.16,0.33],w6=[0.05,0.06,0.07];function F0($,J){let K=Math.max($,-3),N=1/(Math.sin(K*Math.PI/180)+0.15*Math.pow(K+3.885,-1.253));return k6.map((U,Q)=>Math.exp(-(U+w6[Q]*(1+4*J))*N))}var T5=($,J,K)=>{return $=Math.min(1,Math.max(0,($-J)/(K-J))),$*$*(3-2*$)},E0=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function L0({alt:$,cloud:J,rain:K,snow:N,haze:U,day:Q,twilight:H,daylight:V}){let W=(p,w)=>Math.exp(-(((Q-p)/w)**2)),G=W(205,60),_=W(15,50)+W(365,50),X=0.08+0.1*G-0.03*_+0.6*U+0.15*K,O=F0(60,X),B=F0(Math.max($,-1),X).map((p,w)=>(p/O[w])**0.6),M=F0(Math.max($,6),X).map((p,w)=>(p/O[w])**0.6),z=E0(M),P=[1.42,0.88,0.47],S=1-T5($,-1,7),I=M.map((p,w)=>p/z*(1-S)+P[w]*S),L=T5($,-1,0.6),T=Math.max(E0(B),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),q=0.92+0.06*V,A=I.map((p)=>q*p*T*L*(1-J*0.94)),k=J*H*(0.3+0.08*V-0.07*K+0.06*N),c=(0.72-0.14*V*(1-J))*(1-J)+J,f=[(0.46+0.1*H+0.3*V)*c+k,(0.55+0.09*H+0.255*V)*c+k*0.97,(0.69+0.03*H+0.22*V)*c+k*0.9],e=E0(f),N1=Math.min(1,X*0.9+U*0.6);f=f.map((p,w)=>p*(1-N1)+e*[1.03,1,0.96][w]*N1);let Q1=f.map((p,w)=>p*[0.7,0.66,0.56][w]+A[w]*0.16*[1,0.96,0.88][w]);return{beam:A,sky:f,ground:Q1}}function R5($,J,K){let N=null,U=0,Q=new o2.OrthographicCamera;Q.layers.set(2);let H=new o2.Color(16777215);return{render(V,W,G,_){if(U!==G)N?.dispose(),N=new o2.WebGLRenderTarget(G,G,{minFilter:o2.NearestFilter,magFilter:o2.NearestFilter,generateMipmaps:!1}),U=G;let X=new o2.Box3().setFromPoints(W),O=X.getCenter(new o2.Vector3);Q.position.set(O.x,X.max.y+10,O.z),Q.up.set(0,0,-1),Q.lookAt(O.x,X.min.y,O.z),Q.updateMatrixWorld();let B=Math.max(X.max.x-X.min.x,X.max.z-X.min.z);Object.assign(Q,{left:-B/2,right:B/2,top:B/2,bottom:-B/2,near:1,far:X.max.y-X.min.y+20}),Q.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),J.envTopInfo.value.set(B,Q.far-Q.near,0,0);let{background:M,overrideMaterial:z}=V,P=$.getRenderTarget();V.background=H,V.overrideMaterial=K;let S=(I)=>{$.setRenderTarget(I),$.render(V,Q)};if(_)_(N,S);else S(N);$.setRenderTarget(P),V.overrideMaterial=z,V.background=M,J.envTop.value=N.texture},dispose(){N?.dispose(),J.envTop.value=null}}}var H8=`
#include <packing>
uniform sampler2D envShadow,envLampMap,envCityMap,envLandMap,envTop;
// City map (4 m texels close up): cubic B-spline in four bilinear taps. Read bilinearly, its road,
// campus and land masks drew 45° chamfered stair steps one texel wide wherever a mask edge runs
// across the grid (燕东园 at 60 m and 315 m, r60); the B-spline gives smooth, round contours.
// Mip selection keeps the plain derivatives of uv, so far views read the same.
vec3 citySample(vec3 p){
  vec2 uv=(p.xz-vec2(${J3[0]}.0,${J3[1]}.0))/vec2(${J3[2]-J3[0]}.0,${J3[3]-J3[1]}.0);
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
  vec2 span=vec2(${W3[2]-W3[0]}.0,${W3[3]-W3[1]}.0);
  vec2 uv=(p.xz-vec2(${W3[0]}.0,${W3[1]}.0))/span;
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
`;var v6=40;function S5($,J,K){let N=new J8.Scene,U=new J8.Camera,Q=new J8.Frustum,H=new J8.Matrix4,V=J.map(([L,T])=>new J8.Box3(new J8.Vector3(L,-12,T),new J8.Vector3(L+64,20,T+64))),W=matchMedia("(prefers-reduced-motion: reduce)"),G={...z1,frame:{value:null},crop:{value:new J8.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new J8.Matrix4},upUV:{value:new J8.Vector2},ceiling:{value:1},texel:{value:new J8.Vector2(1,1)}},_=new J8.Vector4,X=new J8.ShaderMaterial({uniforms:G,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),O=new J8.Mesh(new J8.PlaneGeometry(2,2),X);O.frustumCulled=!1,N.add(O);let B,M;function z(){clearTimeout(B),cancelAnimationFrame(M)}function P(){if(document.hidden||!G.frame.value)return;if(G.seconds.value=performance.now()/1000,$.render(N,U),G.waves.value>0&&!W.matches)B=setTimeout(()=>{M=requestAnimationFrame(P)},40)}function S(L){return L.updateMatrixWorld(),Q.setFromProjectionMatrix(H.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse)),V.some((T)=>Q.intersectsBox(T))}function I(){if(z(),!document.hidden)K()}return W.addEventListener("change",I),document.addEventListener("visibilitychange",I),{reach(L){return L.updateMatrixWorld(),_.set(0,1,0,0).applyMatrix4(L.matrixWorldInverse),2*v6*Math.abs(_.y)},eligible(L){return!W.matches&&!document.hidden&&S(L)},present(L,T,q){z(),G.frame.value=T.texture,G.crop.value.copy(T.crop),G.ceiling.value=T.ceiling??1;let A=T.texture.image;if(A?.width)G.texel.value.set(1/A.width,1/A.height);G.waves.value=q,G.toWorld.value.multiplyMatrices(L.matrixWorld,L.projectionMatrixInverse),_.set(0,1,0,0).applyMatrix4(L.matrixWorldInverse).applyMatrix4(L.projectionMatrix),G.upUV.value.set(_.x*0.5,_.y*0.5),P()},stop:z,release(){z(),G.frame.value=null}}}var x8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",x6={gate:x8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:x8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:x8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:x8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:x8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:x8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:x8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:x8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:x8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:x8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:x8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:x8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:x8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},g6=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function f6($="",J=""){for(let K of[$,J])for(let[N,U]of g6)if(U.test(K))return N;return"pin"}function j5($,J){return x6[f6($,J)]}function k5($,J,K){let[N,U,Q,H]=z5.bounds,V=360,W=J.getAzimuthalAngle(),G=J.getPolarAngle(),_=Math.sin(W),X=Math.cos(W),O=Math.max(0.1,Math.cos(G)),B=Math.sin(G)/O,M=($.right-$.left)/($.top-$.bottom),z=M*Math.abs(X)+Math.abs(_)/O,P=M*Math.abs(_)+Math.abs(X)/O,S=Math.min((Q-N-720)/z,(H-U-720)/P),I=Math.min(($.top-$.bottom)/$.zoom,S),L=J.target,T=(p,w,x)=>Math.max(w,Math.min(x,p));L.y=T(L.y,-10,100);let q=I*z/2,A=I*P/2,k=L.y*B*_,c=L.y*B*X;L.x=T(L.x,Math.max(K[0],N+360+q+k),Math.min(K[2],Q-360-q+k)),L.z=T(L.z,Math.max(K[1],U+360+A+c),Math.min(K[3],H-360-A+c));let f=I*0.65*B+500,e=Math.max(3600,f+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(e).add(L);let N1=($.top-$.bottom)/I,Q1=e+f+400;if(Math.abs($.zoom-N1)>0.0000000001||Math.abs($.far-Q1)>0.001)$.zoom=N1,$.far=Q1,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as P8 from"three";function w5($){let J=new P8.OrthographicCamera,K=new P8.Matrix4,N=new P8.Matrix4,U=new P8.Vector2,Q=new P8.Vector4,H={texture:null,crop:Q,drawn:!1,ceiling:1},V=new Map,W=null,G="",_=!1,X=!1,O=!1,B=[0,0,0,0],M=[],z=new P8.Vector3;function P(I,L){let T=1/0,q=1/0,A=-1/0,k=-1/0;for(let c of M)for(let f=0;f<8;f++){z.set(f&1?c.max.x:c.min.x,f&2?c.max.y:c.min.y,f&4?c.max.z:c.min.z).applyMatrix4(N);let e=(z.x+1)/2*I,N1=(z.y+1)/2*L;T=Math.min(T,e),q=Math.min(q,N1),A=Math.max(A,e),k=Math.max(k,N1)}return T=Math.max(B[0],Math.floor(T)-2),q=Math.max(B[1],Math.floor(q)-2),A=Math.min(B[2],Math.ceil(A)+2),k=Math.min(B[3],Math.ceil(k)+2),A>T&&k>q?[T,q,A-T,k-q]:null}function S(I){K.copy(N).multiply(I.matrixWorld).multiply(I.projectionMatrixInverse);let L=K.elements;Q.set(L[0],L[5],(1+L[12]-L[0])/2,(1+L[13]-L[5])/2)}return{get damageDraw(){return Boolean(H.damageDraw)},invalidate(){_=!1,M.length=0},damage(I){if(!_)return;for(let L of I)M.push(L.clone())},get scissored(){return _&&O},fill(){if(!_||!O)return!1;return _=!1,X=!1,!0},release(){for(let I of V.values())I.dispose();V.clear(),W=null,G="",H.texture=null,_=!1},capture(I,L,T=1,q=4,A=0,k=!1){if(I.updateMatrixWorld(),$.getDrawingBufferSize(U),T<1)U.set(Math.max(1,Math.round(U.x*T)),Math.max(1,Math.round(U.y*T)));q=Math.min(q,$.capabilities.maxSamples);let c=T+"/"+q;if(c!==G)G=c,_=!1,W=V.get(G)||null;H.drawn=!1;let f=0.87,e=Math.ceil(U.y*(1/f-1)/2),N1=A||k?Math.ceil(U.y*0.75):0,Q1=(I.top-I.bottom)/I.zoom/U.y,p=A?Math.min(e+N1,Math.max(e,Math.ceil(A/Q1))):0,w=U.x+2*Math.ceil(U.x*(1/f-1)/2),x=U.y+2*e+N1;if(!W){W=new P8.WebGLRenderTarget(w,x,{minFilter:P8.LinearFilter,magFilter:P8.LinearFilter,generateMipmaps:!1,samples:q}),V.set(G,W);for(let[u,V1]of V)if(V.size>2&&V1!==W)V1.dispose(),V.delete(u)}else if(W.width!==w||W.height!==x)W.setSize(w,x),_=!1;if(_)S(I);if(_)Q.z=Math.round(Q.z*w)/w,Q.w=Math.round(Q.w*x)/x;let t=Q.z*w,n=Q.w*x,I1=t+Q.x*w,U1=Math.min(x,n+Q.y*x+p),X1=16,b1=!_||J.quaternion.angleTo(I.quaternion)>0.000001||Math.abs(Q.x*w/U.x-1)>0.00001||Math.abs(Q.y*x/U.y-1)>0.00001;if(b1||t<B[0]+(A&&B[0]>0?X1:0)-0.001||n<B[1]-0.001||I1>B[2]-(A&&B[2]<w?X1:0)+0.001||U1>B[3]+0.001||n+Q.y*x>B[3]+0.001){J.copy(I),J.left*=w/U.x,J.right*=w/U.x;let u=I.top+I.bottom+N1*(I.top-I.bottom)/U.y/I.zoom,V1=(I.top-I.bottom)*(U.y+2*e+N1)/U.y/2;J.top=u/2+V1,J.bottom=u/2-V1,J.updateProjectionMatrix(),J.updateMatrixWorld(),N.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let x1=(w-U.x)/2,P1=X&&b1;O=P1;let m1=A?Math.min(x,2*e+U.y+p):x-N1;if(P1)B.splice(0,4,Math.max(0,x1-(A?X1:0)),e,Math.min(w,x1+U.x+(A?X1:0)),A?m1:e+U.y);else B.splice(0,4,0,0,w,m1);let W2=$.getRenderTarget();W.scissor.set(B[0],B[1],B[2]-B[0],B[3]-B[1]),W.scissorTest=P1,$.setRenderTarget(W);try{L(J)}finally{W.scissorTest=!1,W.scissor.set(0,0,w,x),$.setRenderTarget(W2)}_=!0,H.drawn=!0,M.length=0,S(I),X=!0}else if(M.length){let u=P(w,x);if(M.length=0,u){let V1=$.getRenderTarget();W.scissor.set(...u),W.scissorTest=!0,$.setRenderTarget(W),H.damageDraw=!0;try{L(J)}finally{H.damageDraw=!1,W.scissorTest=!1,W.scissor.set(0,0,w,x),$.setRenderTarget(V1)}H.drawn=!0}X=!1}else X=!1;return H.texture=W.texture,H.ceiling=B[3]/x,H}}}function v5($,J=1){let K=[];return{push(){if(typeof $.fenceSync!=="function"||$.isContextLost())return;let N=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);if(N)K.push({sync:N,at:performance.now()}),$.flush()},full(){if($.isContextLost())K.length=0;while(K.length){let{sync:N,at:U}=K[0];if($.getSyncParameter(N,$.SYNC_STATUS)!==$.SIGNALED&&performance.now()-U<5000)break;$.deleteSync(N),K.shift()}return K.length>J}}}import*as f2 from"three";import*as u5 from"three";var x5={"art/3d/campus-first.bin.gz":{revision:"fda55b3ee654c899",scale:0.06,sha:"db1303053fd512be",source:"art/3d/catalog.json",triangles:29545},"art/3d/geography-first.webp":{revision:"07bd14759bd7e4b4",sha:"542c60bfadc7cb0a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"8612b568710a4b24",sha:"0dd21f9a2eaaec27",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"85965cd9deb3eecf",sha:"381e8d171cccb149",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"edfa7e68cc0e92b7",sha:"d9a711e10e07da7f",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"0e355544d0266bf1",sha:"3848968e363a1bb8",source:"art/tsinghua/terrain.dat"}};var C0=250,r3=0,g5=0,P0=0,f5=-1/0,u3=new Set;function b5(){f5=performance.now()}function y5(){let $=performance.now();for(let J of u3)if($-J.seen>2000)u3.delete(J);return u3.size>0}function q0($){if($>250)r3=3,g5=performance.now()+Math.min(30000,Math.max(2000,3*$));else r3=Math.max(0,r3-1)}function T0($){P0=Math.max(P0,performance.now()+$)}var A0=0;try{new PerformanceObserver(($)=>{for(let J of $.getEntries())if(J.duration>=500)A0=Math.max(A0,J.startTime+J.duration+Math.min(20000,4*J.duration))}).observe({type:"longtask"})}catch{}function M3(){let $=performance.now();return r3>0&&$<g5||$<P0||$<A0}function q3($,J,K){if(y6($,J,K)>=K)return u3.delete($),K;return $.seen=performance.now(),u3.add($),$.progress}function y6($,J,K){if($.last===void 0)return $.first=J,$.last=J,$.elapsed=0,$.progress=M3()?K:0;let N=J-$.last;if(N>250||$.first<=f5)return K;return $.elapsed=($.elapsed||0)+Math.min(50,Math.max(0,N)),$.last=J,$.progress=Math.max($.elapsed,Math.max(0,J-$.first)*K/Math.max(1000,K))}function O8($,J){let K=globalThis.campusEarly,N=K?.get($);if(N)return K.delete($),N;return fetch($,J)}function R0($){let J=x5[$]?.revision;return J?$+"?v="+J:$}function T3($){let J=R0($);return globalThis.campusEarly?.has(J)?J:null}function a3(){let $;return{promise:new Promise((K)=>{$=K}),open:$}}var p5=a3(),m5=a3(),c5=a3(),t3=p5.promise,g8=m5.promise,h6=c5.promise;function d5(){m5.open()}var U3=g8.then(()=>r8()),l5=a3(),R3=l5.promise.then(()=>r8());function o5(){l5.open()}function n5(){p5.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function i5(){c5.open()}var r8=()=>h6.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)})),h5=Promise.resolve();function V3($){let J=h5.then(()=>new Promise((K)=>{if(!y5()||document.hidden){setTimeout(K,0);return}b5(),requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(K,0)))})).then($);return h5=J.catch(()=>{}),J}async function u6($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let K=URL.createObjectURL($);try{let N=new Image;return N.src=K,await N.decode(),N}finally{URL.revokeObjectURL(K)}}async function M8($,{priority:J,cache:K,flipY:N=!1}={}){let U={...J&&{priority:J},...K&&{cache:K}},Q=await(J||K?fetch($,U):O8($));if(!Q.ok)throw Error($+" "+Q.status);let H=await u6(await Q.blob(),N),V=new u5.Texture(H);return V.flipY=N&&!(globalThis.ImageBitmap&&H instanceof ImageBitmap),V.needsUpdate=!0,V}import*as q8 from"three";function p3($,J,K,N){let U=K.reduce((M,z)=>M+z.position.length/3,0),Q=Object.fromEntries(Object.entries(N).map(([M,z])=>[M,new Float32Array(U*z)])),H=Object.fromEntries(Object.entries(Q).map(([M,z])=>[M,new q8.BufferAttribute(z,N[M])])),V=()=>{let M=new q8.BufferGeometry;for(let[z,P]of Object.entries(H))M.setAttribute(z,P);return M},W=[],G=Q.position,_=new q8.Vector3,X=0;for(let M of K){let z=M.position.length/3;for(let[L,T]of Object.entries(Q))T.set(M[L],X*N[L]);let P=V();P.setDrawRange(X,z);let S=P.boundingBox=new q8.Box3;for(let L=X;L<X+z;L++)S.expandByPoint(_.fromArray(G,L*3));P.boundingSphere=S.getBoundingSphere(new q8.Sphere);let I=new q8.Mesh(P,J);$.add(I),W.push(I),X+=z}let O=V();O.boundingBox=W.reduce((M,z)=>M.union(z.geometry.boundingBox),new q8.Box3),O.boundingSphere=O.boundingBox.getBoundingSphere(new q8.Sphere);let B=new q8.Mesh(O,J);return B.visible=!1,$.add(B),{setWide(M){if(B.visible===M)return;B.visible=M;for(let z of W)z.visible=!M}}}var S0=null;function s5($){S0=$}function a8($,J){if(!S0){J();return}let K=!1,N=()=>{if(!K)K=!0,J()};S0($).then(N,N)}var t8=-1,e3=-0.5,r5=2.5;var a5="art/tsinghua/";async function m3($){return n2(a5+$+".json",{options:{cache:"no-cache"},fetcher:O8})}async function t5(){await g8;let[$,J,K]=await Promise.all([n2(a5+"street-mesh.bin.gz",{read:"blob"}),m3("field-lines"),m3("oneway")]),N=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(N.length%7)throw Error("Incomplete regional pavement mesh");return{packed:N,lines:J,directions:K}}function e5($,J,K,N){let U=new f2.Group,Q=new Map,H=null,V=!1,W=()=>new f2.BufferGeometry().setAttribute("position",new f2.Float32BufferAttribute([],3)),G=2,_={value:0},X=new f2.Vector2,O=new f2.MeshBasicMaterial({color:14737102,side:f2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,transparent:!0,depthWrite:!1,blending:f2.CustomBlending,blendEquation:f2.AddEquation,blendSrc:f2.SrcAlphaFactor,blendDst:f2.OneMinusSrcAlphaFactor,blendSrcAlpha:f2.ZeroFactor,blendDstAlpha:f2.OneFactor});O.onBeforeCompile=(P)=>{P.uniforms.linePixel=_,P.vertexShader=P.vertexShader.replace("void main() {",`attribute vec3 across;uniform float linePixel;varying float vCover;
void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float hw=length(across),need=.5*${G.toFixed(2)}*linePixel;vCover=1.;
        if(hw>0. && hw<need){transformed+=across*(need/hw-1.);vCover=hw/need;}`),P.fragmentShader=P.fragmentShader.replace("void main() {",`varying float vCover;
void main() {`).replace("vec4 diffuseColor = vec4( diffuse, opacity );","vec4 diffuseColor = vec4( diffuse, opacity*vCover );")};let B=new f2.Mesh(W(),O);B.onBeforeRender=(P,S,I)=>{if(!I.isOrthographicCamera){_.value=0;return}let L=P.getRenderTarget(),T=L?L.height:P.getDrawingBufferSize(X).y;_.value=(I.top-I.bottom)/I.zoom/Math.max(1,T)};let M=new f2.Mesh(W(),new f2.MeshBasicMaterial({color:16772013,side:f2.DoubleSide}));M.visible=!1,U.add(M),$.add(U,B),Promise.all([K,r8()]).then(([P])=>V3(()=>z(P))).catch((P)=>console.error("Regional streets",P));function z({packed:P,lines:S,directions:I}){let L=new f2.ShaderMaterial({uniforms:J.thematic,side:f2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${H8}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let k=0;k<P.length;k+=7){let c=P[k+6],f=Math.floor(P[k]/24000)+","+Math.floor(P[k+1]/24000);if(!Q.has(f))Q.set(f,{pos:[],kind:[]});let e=Q.get(f);for(let N1=0;N1<3;N1++){let Q1=P[k+N1*2]/100,p=P[k+N1*2+1]/100,w=c===1?0.19:c===2?0.11:c===3?0.13:0.23+(c-4)*0.035;e.pos.push(Q1,J.height(Q1,p)+w,p),e.kind.push(c)}}if(Q.size)H=p3(U,L,[...Q.values()].map((k)=>({position:k.pos,roadType:k.kind})),{position:3,roadType:1}),H.setWide(V),U.traverse((k)=>{if(k.isMesh)k.renderOrder=e3});let T=[],q=[];for(let k of S)for(let c=1;c<k.length;c++){let x=function(t,n){let I1=f[0]+(e[0]-f[0])*t+Q1*n,U1=f[1]+(e[1]-f[1])*t+p*n;return[I1,J.height(I1,U1)+0.06,U1]},f=k[c-1],e=k[c],N1=Math.hypot(e[0]-f[0],e[1]-f[1]);if(N1<0.01)continue;let Q1=(e[1]-f[1])*0.09/N1,p=(f[0]-e[0])*0.09/N1,w=Math.ceil(N1/3);for(let t=0;t<w;t++){let n=t/w,I1=(t+1)/w;for(let U1 of[x(n,-1),x(I1,-1),x(I1,1),x(n,-1),x(I1,1),x(n,1)])T.push(...U1);for(let U1 of[-1,-1,1,-1,1,1])q.push(Q1*U1,0,p*U1)}}B.geometry.dispose(),B.geometry=new f2.BufferGeometry,B.geometry.setAttribute("position",new f2.Float32BufferAttribute(T,3)),B.geometry.setAttribute("across",new f2.Float32BufferAttribute(q,3));let A=[];for(let[k,c,f,e]of I)for(let[N1,Q1]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let p=k+N1*f-Q1*e,w=c+N1*e+Q1*f;A.push(p,J.height(p,w)+0.53,w)}M.geometry.dispose(),M.geometry=new f2.BufferGeometry,M.geometry.setAttribute("position",new f2.Float32BufferAttribute(A,3)),N()}return{roads:U,sports:B,guide:M,setWide(P){V=P,H?.setWide(P)}}}import*as V8 from"three";var $7=1.5,p6=0.55,h8=0.85,S3=1.5;function m6($){let J=new DataView($),K=J.getInt32(0,!0),N=[],U=4;for(let Q=0;Q<K;Q++){let H=J.getUint16(U,!0),V=J.getUint8(U+2),W=J.getUint8(U+3),G=J.getUint8(U+4),_=J.getUint8(U+5)/8;U+=6;let X=J.getInt32(U,!0),O=J.getInt32(U+4,!0);U+=8;let B=[[X/4,O/4]];for(let z=1;z<H;z++)X+=J.getInt16(U,!0),O+=J.getInt16(U+2,!0),U+=4,B.push([X/4,O/4]);let M=new Uint8Array($,U,H-1).slice();U+=H-1,N.push({points:B,cls:V,lanes:W,oneway:G&1,layer:G>>1&7,over:G>>4&1,inner:G>>5&1,link:G>>6&1,half:_,marks:M})}for(let Q=J.getInt32(U,!0),H=U+4;Q>0;Q--){let V=N[J.getInt32(H,!0)],W=V.points.length;H+=4,V.lift=Array.from({length:W},(G,_)=>J.getUint16(H+2*_,!0)/100),H+=2*W,V.edges=new Uint8Array($,H,W-1),H+=W-1}return N}async function J7(){await g8;let $=await n2("art/environment/city-streets.bin.gz",{read:"blob"});return m6(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function Z7($,J,K,N,U,Q,H=Q){let V={...N.thematic,viewport:{value:new V8.Vector2(1,1)},depthScale:{value:0.0001}},W=new V8.ShaderMaterial({uniforms:V,side:V8.DoubleSide,vertexShader:`
    uniform vec2 viewport;
    attribute vec2 miter;attribute vec4 road;attribute vec3 meta;
    varying vec3 p;varying vec2 lateral;varying vec3 info;varying float along,mark;
    void main(){
      float hw=road.x,side=road.y;
      vec3 m=vec3(miter.x,0.,miter.y);
      vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(position+m,1.);
      // Pixels per metre across the road (the miter vector is ≥ 1 m long): the ribbon is the
      // carriageway plus a margin of ${$7} px for the fragment shader's box filter.
      float ppm=max(length((b.xy/b.w-a.xy/a.w)*viewport*.5),1e-4);
      float reach=hw+${$7}/ppm;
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
    ${H8}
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
    }`}),G=new V8.Mesh(new V8.BufferGeometry,W);G.frustumCulled=!1,G.visible=!1;let _={position:[],normal:[]},X=new V8.Mesh(new V8.BufferGeometry,new V8.ShaderMaterial({uniforms:V,side:V8.DoubleSide,vertexShader:`
    varying vec3 p,n;
    void main(){p=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
    ${H8}
    uniform bool roads,waterMask;varying vec3 p,n;
    void main(){
      if(!roads)discard;
      // The 35 cm tops of the parapets, then the walls, fall under a pixel in wide views and broke
      // the ramps into pale dots: there they ease into the asphalt's tone, and a ramp reads as one road.
      float px=max(length(dFdx(p)),length(dFdy(p)));
      vec3 ink=mix(vec3(.56,.555,.54),vec3(.375,.38,.375),n.y>.5?smoothstep(.35,1.3,px):smoothstep(.8,2.,px));
      vec3 lit=surfaceLight(ink,p,normalize(n),.7,.7,.35,.92,.02);
      gl_FragColor=vec4(mix(envHaze,lit,citySample(p).b),waterMask?.97:1.);
    }`}));X.layers.enable(2),X.visible=!1,$.add(X),X.onBeforeRender=(P,S,I)=>{if(I.layers.mask===4&&I.matrixWorld.elements[9]>0.9999)X.geometry.setDrawRange(0,0)},X.onAfterRender=()=>X.geometry.setDrawRange(0,1/0);let O=new V8.Vector2;G.onBeforeRender=(P,S,I)=>{P.getDrawingBufferSize(O);let L=P.getRenderTarget();if(L)O.set(L.width,L.height);V.viewport.value.copy(O),V.depthScale.value=0.2/Math.max(1,I.far-I.near)},$.add(G),Promise.all([U,r8()]).then(([P])=>V3(()=>B(P))).catch((P)=>console.error("City streets",P));function B(P){let[S,I,L,T]=K,q=[],A=[],k=[],c=[],f=[],e=new Map,N1=(w)=>w.join();for(let w of P)if(w.lift)for(let[x,t,n]of[[w.points[0],w.points[1],1],[w.points.at(-1),w.points.at(-2),-1]]){let I1=Math.hypot(t[0]-x[0],t[1]-x[1]),U1=N1(x);if(!e.has(U1))e.set(U1,[]);e.get(U1).push({r:w,dir:[(t[0]-x[0])*n/I1,(t[1]-x[1])*n/I1]})}let Q1=(w,x,t)=>{let n=w.lift&&(e.get(N1(x))||[]).filter((I1)=>I1.r!==w&&I1.r.half===w.half&&I1.dir[0]*t[0]+I1.dir[1]*t[1]>0.8);return n?.length===1?n[0].dir:null};for(let w of P){let x=[],t=[];for(let s=1;s<w.points.length;s++){let[r,E1]=w.points[s-1],[W1,M1]=w.points[s],y1=Math.hypot(W1-r,M1-E1),J2=Math.max(r,W1)>S-50&&Math.min(r,W1)<L+50&&Math.max(E1,M1)>I-50&&Math.min(E1,M1)<T+50,s1=w.lift?1:Math.max(1,Math.ceil(y1/(J2?12:400)));for(let U2=s===1?0:1;U2<=s1;U2++)if(x.push([r+(W1-r)*U2/s1,E1+(M1-E1)*U2/s1]),U2>0)t.push(w.marks[s-1])}if(x.length<2)continue;let n=[0];for(let s=1;s<x.length;s++)n.push(n[s-1]+Math.hypot(x[s][0]-x[s-1][0],x[s][1]-x[s-1][1]));let I1=x.map(([s,r])=>J(s,r)),U1=new Float32Array(x.length);for(let s=1;s<x.length;s++){let[r,E1]=x[s-1],[W1,M1]=x[s],y1=n[s]-n[s-1],J2=Math.ceil(y1/3),s1=0;if(y1<60)for(let U2=1;U2<J2;U2++){let e1=U2/J2;s1=Math.max(s1,J(r+(W1-r)*e1,E1+(M1-E1)*e1)-(I1[s-1]+(I1[s]-I1[s-1])*e1))}U1[s-1]=Math.max(U1[s-1],s1),U1[s]=Math.max(U1[s],s1)}if(w.lift)for(let s=0;s<x.length;s++)I1[s]+=w.lift[s],U1[s]*=Math.max(0,1-2*w.lift[s]);let X1=w.half,b1=(s,r)=>{let E1=r[0]-s[0],W1=r[1]-s[1],M1=Math.hypot(E1,W1)||1;return[E1/M1,W1/M1]},u=b1(x[0],x[1]),V1=b1(x.at(-2),x.at(-1)),x1=[],P1=x.length-1,m1=Q1(w,x[0],u),W2=Q1(w,x[P1],V1),t1=(s,r)=>w.lift&&w.lift[s]>0.3?(I1[s]+U1[s]-I1[r]-U1[r])/Math.max(1,Math.abs(n[s]-n[r]))*X1-0.03:0;x1.push([x[0][0]-u[0]*X1,x[0][1]-u[1]*X1,I1[0]+U1[0]+t1(0,1),-u[1],u[0],-X1]);for(let s=0;s<=P1;s++){let r=s?b1(x[s-1],x[s]):m1||u,E1=s<P1?b1(x[s],x[s+1]):W2||V1,W1=-(r[1]+E1[1]),M1=r[0]+E1[0],y1=Math.hypot(W1,M1);if(y1<0.001)W1=-r[1],M1=r[0];else W1/=y1,M1/=y1;let J2=Math.max(0.5,W1*-r[1]+M1*r[0]);x1.push([x[s][0],x[s][1],I1[s]+U1[s],W1/J2,M1/J2,n[s]])}x1.push([x[P1][0]+V1[0]*X1,x[P1][1]+V1[1]*X1,I1[P1]+U1[P1]+t1(P1,P1-1),-V1[1],V1[0],n[P1]+X1]);for(let s=1;s<x1.length;s++){if(s===1&&m1||s===x1.length-1&&W2)continue;let r=s===1||s===x1.length-1?0:t[s-2],E1=q.length/3;for(let[W1,M1,y1,J2,s1,U2]of[x1[s-1],x1[s]])for(let e1 of[-1,1])q.push(W1,y1,M1),A.push(J2,s1),k.push(w.half,e1,U2,r),c.push(w.lanes,w.oneway,w.cls+4*w.layer+32*(w.over||w.inner)+64*w.link);f.push(E1,E1+1,E1+2,E1+1,E1+3,E1+2)}if(w.lift)z(w,x1)}let p=G.geometry;if(p.setAttribute("position",new V8.Float32BufferAttribute(q,3)),p.setAttribute("miter",new V8.Float32BufferAttribute(A,2)),p.setAttribute("road",new V8.Float32BufferAttribute(k,4)),p.setAttribute("meta",new V8.Float32BufferAttribute(c,3)),p.setIndex(f),_.position.length){let w=X.geometry;w.setAttribute("position",new V8.Float32BufferAttribute(_.position,3)),w.setAttribute("normal",new V8.Float32BufferAttribute(_.normal,3)),w.computeBoundingSphere(),X.visible=!0}G.visible=!0,H(),Q()}function M(P,S,I,L,T){for(let q of[P,S,I,S,L,I])_.position.push(...q),_.normal.push(...T)}function z(P,S){let I=(A,k,c)=>{let f=S[A+1];return[f[0]+f[3]*k,c,f[1]+f[4]*k]},L=(A)=>S[A+1][2],T=P.layer>0,q=P.half+p6;for(let A=0;A<P.edges.length;A++){let k=P.edges[A],c=L(A),f=L(A+1);if(Math.max(P.lift[A],P.lift[A+1])<0.3)continue;let e=k&1?-q:-P.half,N1=k&2?q:P.half;if(M(I(A,e,c-0.06),I(A,N1,c-0.06),I(A+1,e,f-0.06),I(A+1,N1,f-0.06),[0,1,0]),T)M(I(A,e,c-S3),I(A,N1,c-S3),I(A+1,e,f-S3),I(A+1,N1,f-S3),[0,-1,0]);for(let[Q1,p]of[[1,-1],[2,1]]){if(!(k&Q1))continue;let w=[S[A+1][3]*p,0,S[A+1][4]*p],x=Math.hypot(w[0],w[2]);w[0]/=x,w[2]/=x;let t=(q-0.35)*p,n=q*p,I1=(b1,u)=>{if(T)return u-S3;let V1=I(b1,n,0);return Math.min(u,J(V1[0],V1[2]))-0.5};M(I(A,t,c+h8),I(A,n,c+h8),I(A+1,t,f+h8),I(A+1,n,f+h8),[0,1,0]),M(I(A,n,c+h8),I(A,n,I1(A,c)),I(A+1,n,f+h8),I(A+1,n,I1(A+1,f)),w),M(I(A,t,c+h8),I(A,t,c-0.06),I(A+1,t,f+h8),I(A+1,t,f-0.06),[-w[0],0,-w[2]]);let U1=[S[A+2][0]-S[A+1][0],0,S[A+2][1]-S[A+1][1]],X1=Math.hypot(U1[0],U1[2]);if(!(A&&P.edges[A-1]&Q1))M(I(A,t,c+h8),I(A,n,c+h8),I(A,t,c-0.06),I(A,n,c-0.06),[-U1[0]/X1,0,-U1[2]/X1]);if(!(P.edges[A+1]&Q1))M(I(A+1,t,f+h8),I(A+1,n,f+h8),I(A+1,t,f-0.06),I(A+1,n,f-0.06),[U1[0]/X1,0,U1[2]/X1])}if(k&4){let Q1=c-S3,p=S[A+1],w=[p[3],p[4]],x=[w[1],-w[0]],t=(I1,U1,X1,b1)=>{let u=(V1,x1,P1)=>[p[0]+w[0]*(I1+V1*U1)+x[0]*x1*0.6,P1,p[1]+w[1]*(I1+V1*U1)+x[1]*x1*0.6];for(let[V1,x1]of[[1,0],[-1,0],[0,1],[0,-1]]){let P1=V1?[V1,-1]:[-1,x1],m1=V1?[V1,1]:[1,x1];M(u(...P1,X1),u(...m1,X1),u(...P1,b1),u(...m1,b1),[w[0]*V1+x[0]*x1,0,w[1]*V1+x[1]*x1])}},n=J(p[0],p[1])-1;t(0,P.half*0.75,Q1-0.9,Q1);for(let I1 of P.half>4.5?[-P.half*0.5,P.half*0.5]:[0])t(I1,0.6,n,Q1-0.9)}}}return{mesh:G,decks:X}}import*as l1 from"three";function c6($,J,K,N,U){let Q=document.createElement("canvas");Q.width=Q.height=$*2;let H=Q.getContext("2d");if(!H)return"none";H.scale(2,2),H.lineCap="round";let V=K==="rain"||K==="mixed"||K==="hail",W=V?J?14800:10500:J?22500:16500,G=Math.round($*$*N/W),_=Math.ceil(Math.sqrt(G)),X=Math.ceil(G/_);for(let O=0;O<G;O++){let B=(O%_+0.09+Math.random()*0.82)*$/_,M=(Math.floor(O/_)+0.12+Math.random()*0.7)*$/X,z=0.65+Math.random()*0.35;if(H.globalAlpha=z,H.beginPath(),K==="rain"||V&&O%3!==0){let P=(J?10:6)*z;H.moveTo(B,M),H.lineTo(B+P*0.16,M+P),H.lineWidth=J?1.1:0.9,H.strokeStyle=J?"#eaf3f986":U?"#bdd6e85c":"#cbdce672",H.stroke()}else H.arc(B,M,(K==="grains"||K==="hail"?1.1:J?1.9:1.25)*z,0,2*Math.PI),H.fillStyle=J?"#fffef0ec":"#dfecf5bb",H.fill()}return"url("+Q.toDataURL()+")"}function X7($,J){let K=$.querySelector(".sky-wash"),N=matchMedia("(prefers-reduced-motion: reduce)"),U=new Map,Q="clear",H=!1,V=!1,W=!0;function G(){let{particles:_,rain:X,snow:O}=G3[Q],B=W&&!H&&!document.hidden&&!N.matches&&_&&$.isConnected;if(B){let M=Q+(V?"-night":"");if(J.dataset.tile!==M){if(!U.has(M))U.set(M,[331,463].map((S,I)=>c6(S,I===1,_,(_==="rain"?0.75:0.45)+3.6*Math.max(X*X,O*O),V)));let[z,P]=U.get(M);J.style.setProperty("--far-particles",z),J.style.setProperty("--near-particles",P),J.dataset.tile=M,J.dataset.weather=["rain","hail"].includes(_)?"rain":"snow",J.dataset.heavy=String(O>0.8)}}J.hidden=!B}return document.addEventListener("visibilitychange",G),N.addEventListener("change",G),{update(_,X,O,B){Q=_,V=X<0.35,W=B,K.hidden=!B;let M=G3[_],z=M.cloud>0.3||M.haze>0.7||M.snow>0.15||M.rain>0.25,P=(T,q,A)=>{return T=Math.min(1,Math.max(0,(T-q)/(A-q))),T*T*(3-2*T)},S=1-P(O,4,16),I=1-P(O,-4,0.5),L=1-P(O,-9,-4);K.dataset.tone=z&&!V?M.snow>0.15?"snow":M.haze>0.7?"fog":M.rain>0.25?"rain":"cloud":"sky";for(let[T,q]of[["--golden",S],["--blue",I],["--night",z?1:L]])K.style.setProperty(T,q.toFixed(3));G()},suspend(){H=!0,G()},resume(){H=!1,G()}}}var i2=l1.MathUtils.smoothstep,d6=[0.96,0.97,1.04],l6=[0.9,0.9,0.92],o6={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},n6=new l1.Vector3;function K7($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function Q7($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var I3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function i6($){let J=L0($),{alt:K}=$,N=1+0.6*(1-i2(K,2,12))*(1-i2(-K,1.5,7));if(N>1){for(let O of["sky","ground"])J[O]=J[O].map((B)=>B*N);J.beam=J.beam.map((O)=>O*(1+(N-1)*0.5))}let U=i2(K,3,14);if(U<=0)return Y7(J,$);let Q=L0({...$,alt:Math.max(K,55),daylight:1}),H=I3(J.beam),V=I3(Q.beam);if(H>0.0001&&V>0.0001)J.beam=J.beam.map((O,B)=>O+(Q.beam[B]*H/V-O)*0.85*U);let W=(O)=>I3(O.beam)*Math.max(0,Math.sin(K*Math.PI/180))+I3(O.sky),G=Math.max(0,Math.sin(55*Math.PI/180)),_=I3(Q.beam)*G+I3(Q.sky),X=1+(Math.min(1.25,Math.max(1,Math.sqrt(_/Math.max(0.05,W(J)))))-1)*U;for(let O of["beam","sky","ground"])J[O]=J[O].map((B)=>B*X);return Y7(J,$)}var j3=($,J,K)=>$.map((N,U)=>N+(J[U]-N)*K);function Y7($,{alt:J,cloud:K,rain:N,snow:U,haze:Q}){let H=Math.max(0,1-K*1.6)*Math.max(0,1-N*2)*Math.max(0,1-U*2)*(1-0.5*Q),V=i2(J,-8,-3.5)*(1-i2(J,9,22))*H;if(V<=0)return $;let W=Math.min(1,Math.max(0,(J-0.5)/14)),G=[1,0.56+0.35*W,0.27+0.5*W**1.3],_=I3(G),X=(1+0.32*i2(J,0,8))*i2(J,-1,3)*(1-K*0.94),O=G.map((z)=>z/_*X),B=j3(j3([0.38,0.46,0.64],[0.44,0.46,0.55],i2(J,-2.5,0.5)),[0.36,0.41,0.52],i2(J,1,6)),M=B.map((z,P)=>z*[0.66,0.63,0.55][P]+O[P]*0.2*[1,0.93,0.8][P]);return{beam:j3($.beam,O,V),sky:j3($.sky,B,V),ground:j3($.ground,M,V)}}function s6({alt:$,cloud:J,rain:K,snow:N,haze:U}){let Q=Math.max(0,1-J*1.6)*Math.max(0,1-K*2)*Math.max(0,1-N*2),H=i2($,-3.5,0.5)*(1-i2($,7,18))*Q*(1+0.6*U);return j3([1,0.55,0.3],[1,0.78,0.52],i2($,-2,10)).map((V)=>V*H*(0.1+0.06*(1-i2($,2,9))))}function H7($,J,K,N,U,Q,H,V,W){let G=X7(V("view"),V("precipitation")),_=c3(),X=_.date,O=_.minutes,B="clear",M=!0,z=!0,P=!0,S=null,I,L=null,T=0,q=!0,A=0,k=null,c=!1,f="campus-weather-beijing-v2";try{let J1=JSON.parse(localStorage.getItem(f));if(J1)k=z0(J1)}catch{}let e=39.992,N1=116.304,Q1="",p,w,x="",t=-1,n=new l1.Color,I1=new l1.Color(2898514),U1=new l1.Color(15197654),X1=new l1.Color(11197178),b1=new l1.Color(14411241),u=new l1.Color(13547952),V1=new l1.Color(14861988),x1=new l1.Color(4874902),P1=new l1.Color,m1=()=>Math.min(u2().shadowSize,J.capabilities.maxTextureSize),W2=m1(),t1=new l1.WebGLRenderTarget(W2,W2,{minFilter:l1.NearestFilter,magFilter:l1.NearestFilter,generateMipmaps:!1}),s=new l1.OrthographicCamera;s.layers.set(2);let r=new l1.MeshDepthMaterial({depthPacking:l1.RGBADepthPacking,side:l1.DoubleSide}),E1=R5(J,z1,r);D8(()=>{P=!0,Q()});let W1=new l1.Color(16777215),M1=new l1.Vector3(760,0,-900),y1=new l1.DataTexture(new Uint8Array([255,255,255,255]),1,1);y1.needsUpdate=!0;let J2=V("view").querySelector(".sky-wash"),s1,U2=[],e1=[],j1=0,C1=1,Z1=!1,G1="",a,g1=new l1.Vector3;for(let J1 of[N.bounds[0],N.bounds[2]])for(let D1 of[N.bounds[1],N.bounds[3]])for(let D of[-20,150])U2.push(new l1.Vector3(J1,D,D1));z1.envShadow.value=t1.texture,z1.envMapSize.value=W2,z1.envShadowNear.value=y1;let B2=new l1.OrthographicCamera;B2.layers.set(2);let Z2=()=>u2().shadowSize>=2048?Math.min(u2().shadowSize,J.capabilities.maxTextureSize):0,E2=null,N2="",X2=0,k2=!1,r2=[],p2=200,K2=new l1.Matrix4,Q2=0,k1=0,_2=250,V2=[],Y=!1,F=!1,b=!1,Y1=0,$1="",L1=new l1.Scene,d=new l1.OrthographicCamera(-1,1,1,-1,0,1),m=new l1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});L1.add(new l1.Mesh(new l1.PlaneGeometry(2,2),m)),L1.children[0].frustumCulled=!1;let f1=[],H2=!1,d1=0,T1=(J1,D1)=>new l1.WebGLRenderTarget(J1,D1,{minFilter:l1.NearestFilter,magFilter:l1.NearestFilter,generateMipmaps:!1});function b2(J1,D1){let D=f1.findIndex((j)=>j.width===J1&&j.height===D1);return D>=0?f1.splice(D,1)[0]:T1(J1,D1)}function E(J1){f1.push(J1);while(f1.length>3)f1.shift().dispose()}function C(){if(!H2||J.getContext().isContextLost())return;let J1=[t1.width,Z2(),u2().ambientOcclusion?1024:0].filter(Boolean),D1=J.getRenderTarget();for(let D of J1){if(f1.filter((y)=>y.width===D).length+V2.filter((y)=>y.staging.width===D).length>=J1.filter((y)=>y===D).length)continue;let j=T1(D,D);J.setRenderTarget(j),J.clear(),E(j)}J.setRenderTarget(D1),J.getContext().flush()}function v(J1,D1){if(!Y){for(let j=V2.length-1;j>=0;j--)if(V2[j].into===J1)E(V2[j].staging),V2.splice(j,1);D1(J1);return}let D=V2.find((j)=>j.into===J1);if(!D)D={into:J1,staging:b2(J1.width,J1.height)},V2.push(D);D.elapsed=0,D.last=void 0,D1(D.staging)}function g(){if(!V2.length)return;let J1=performance.now(),D1=J.getRenderTarget(),D=J.autoClear;J.autoClear=!1;for(let j=V2.length-1;j>=0;j--){let y=V2[j],o=Math.min(1,q3(y,J1,_2)/_2);if(m.uniforms.source.value=y.staging.texture,m.uniforms.level.value=o,J.setRenderTarget(y.into),J.render(L1,d),o>=1)E(y.staging),V2.splice(j,1)}if(J.setRenderTarget(D1),J.autoClear=D,V2.length&&!Y1)Y1=requestAnimationFrame(()=>{Y1=0,Q()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:V2.length,near:N2,region:G1,texel:z1.envShadowTexel.value,fade:z1.envNearInfo.value.w});let h=new l1.Vector3,H1=new l1.Vector3,q1=new l1.Vector3,i=new l1.Vector3;D8(()=>{let J1=Z2();if(E2&&E2.width!==J1)E2.dispose(),E2=null,N2="",z1.envNearInfo.value.z=0,z1.envShadowNear.value=y1,Q();let D1=m1();if(H2=!1,D1===t1.width)return;t1.setSize(D1,D1),z1.envMapSize.value=D1,P=!0,Q()});let B1=null,S1=null;function o1(){B1??=g8.then(()=>Promise.all([M8("art/environment/lamps.webp?v=2"),A2()])).then(([J1])=>{J1.format=l1.RedFormat,z1.envLampMap.value=J1,Q()},(J1)=>{B1=null,console.warn("Lamp map",J1)})}let[n1,A1,c1,F1]=N.bounds;z1.envLampBounds.value.set(n1,A1,c1-n1,F1-A1);let $2=new l1.BufferGeometry;$2.setAttribute("position",new l1.Float32BufferAttribute(N.lamps.flatMap(([J1,D1])=>[J1,U(J1,D1)+5.2,D1]),3));let L2=new l1.Points($2,new l1.ShaderMaterial({uniforms:z1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.+projectionMatrix[1][1]*200.,2.,8.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.70,.42),vec3(1.,.88,.68),core),envDark*(.60-.545*smoothstep(300.,1500.,envSpan))*(.70*core+.26*glow));}"}));$.add(L2);function A2(){return n2("art/environment/city-lamps.json").then(({lamps:J1})=>{let D1=new l1.BufferGeometry;D1.setAttribute("position",new l1.Float32BufferAttribute(J1.flatMap(([j,y])=>[j,U(j,y)+5.2,y]),3));let D=L2.material.clone();D.uniforms=z1,D.vertexShader=D.vertexShader.replace("clamp(2.+projectionMatrix[1][1]*200.,2.,8.)","clamp(2.+projectionMatrix[1][1]*110.,2.,5.)"),D.fragmentShader=D.fragmentShader.replace("gl_FragColor=vec4(","gl_FragColor=vec4(1.,1.,1.,.6)*vec4("),S1=new l1.Points(D1,D),S1.visible=L2.visible,$.add(S1),Q()})}function P2(){w=j0(X,O,e,N1);let J1=X+" "+e.toFixed(3)+" "+N1.toFixed(3);if(J1!==Q1)Q1=J1,p=V7(X,e,N1),V("env-transit").textContent="太阳正午 "+D3(p[2])+"　高度 "+j0(X,p[2],e,N1).apparent.toFixed(1)+"°";let D1=w.apparent,D=i2(D1,-8,5),j=1-i2(D1,1,29),y=G3[B],o=L??y.cloud,_1=y.rain,w1=y.snow,u1=y.haze;if(S){let c2=i2(performance.now()-S.start,0,6000);if(o=l1.MathUtils.lerp(S.from.x,o,c2),_1=l1.MathUtils.lerp(S.from.y,_1,c2),w1=l1.MathUtils.lerp(S.from.z,w1,c2),u1=l1.MathUtils.lerp(S.from.w,u1,c2),clearTimeout(I),c2<1&&W()&&!document.hidden)I=setTimeout(P2,450);else S=null}if(q&&Number.isFinite(k?.bearing)&&Number.isFinite(k.wind)){let c2=k.bearing*Math.PI/180;z1.envWind.value.set(-Math.sin(c2),Math.cos(c2),k.wind)}else z1.envWind.value.set(0.86,0.51,2.5);let Y2=i2(D1,4,35),r1=(Date.parse(X+"T12:00Z")-Date.parse(X.slice(0,4)+"-01-01T12:00Z"))/86400000+1,G2=r1>=355||r1<=46;z1.envIce.value=Number(G2||!q&&B==="heavySnow");let g2=i6({alt:D1,cloud:o,rain:_1,snow:w1,haze:u1,day:r1,twilight:D,daylight:Y2});z1.envSun.value.fromArray(w.direction),z1.envBeam.value.fromArray(g2.beam),z1.envSky.value.fromArray(g2.sky),z1.envGround.value.fromArray(g2.ground),z1.envGlow.value.fromArray(s6({alt:D1,cloud:o,rain:_1,snow:w1,haze:u1}));let T2=i2(D1,-6,-1.5)*(1-i2(D1,2,9))*(1-o*0.82)*(1-u1*0.6);if(z1.envSky.value.x+=0.045*T2,z1.envSky.value.y+=0.012*T2,z1.envDark.value=1-i2(D1,-6,-0.5),z1.envDark.value>0.01)o1();let z2=1-i2(D1,-9,-2);if(z2>0)for(let[c2,a1]of[["envSky",d6],["envGround",l6]])z1[c2].value.set(...z1[c2].value.toArray().map((h2,C8)=>h2*(1-(1-a1[C8])*z2)));G.update(B,D,D1,z),V("view").parentElement.classList.toggle("night-ui",z&&D1<-1.5),z1.envWeather.value.set(o,_1,w1,u1);let m2=(Date.parse(X+"T12:00Z")-Date.parse(X.slice(0,4)+"-01-01T12:00Z"))/86400000+1,E8=i2(m2,68,114)*(1-i2(m2,285,325)),$8=i2(m2,64,90)*(1-i2(m2,99,135)),L8=i2(m2,245,295)*(1-i2(m2,306,331));z1.envPhenology.value.set(E8,$8,L8,1-E8),K.season(E8,m2),n.copy(I1).lerp(X1,D).lerp(u,T2*0.53).lerp(b1,o*0.8*D);let G8=Math.max(0,1-o*1.6)*Math.max(0,1-_1*2)*Math.max(0,1-w1*2)*(1-0.5*u1);if(G8>0)P1.copy(I1).lerp(x1,i2(D1,-9,-4)).lerp(V1,i2(D1,-4,0.5)).lerp(X1,i2(D1,8,22)).lerp(b1,o*0.8*D),n.lerp(P1,G8);if($.background=z?n:U1,z1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),L2.visible=z&&z1.envDark.value>0.04,S1)S1.visible=L2.visible;V("env-date-value").textContent=X,V("env-time-value").textContent=D3(O),V("env-date").value=X,V("env-time").value=D3(O),V("env-slider").value=O,V("env-weather").value=q?"auto":B;for(let c2 of document.querySelectorAll("#env-weather-chips button"))c2.setAttribute("aria-pressed",String(c2.dataset.value===(q?"auto":B)));V("env-slider").style.setProperty("--progress",O/1439*100+"%"),V("env-live").setAttribute("aria-pressed",String(M)),V("env-sun").textContent="太阳高度 "+w.apparent.toFixed(1)+"°　方位 "+w.azimuth.toFixed(1)+"°",V("env-events").textContent="日出 "+D3(p[0])+"　日落 "+D3(p[1]),V("env-shadow-length").textContent=D1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(D1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let l8=z?Math.min(1,0.6+0.4*D):1;if(t!==l8)t=l8,$.traverse((c2)=>{if(c2.material?.isMeshBasicMaterial)c2.material.userData.dayColor??=c2.material.color.clone(),c2.material.color.copy(c2.material.userData.dayColor).multiplyScalar(l8**2)});let b8=[X,O,Math.round(N1*10),Math.round(e*10),E8,z].join("/");P=P||b8!==x,x=b8,Q()}function w2(J1=!1){let D1=z&&w.apparent>0;if(J1){if(P||k2||F||V2.length||D1&&K.version!==X2)Q();return}z1.envShadowOn.value=D1?1:0;let D=z&&u2().ambientOcclusion&&e1.length>0&&j1<=1280;z1.envAO.value=D&&Z1?C1:0,Y=!1;let j=!b||performance.now()-Q2>p2&&!P;if(D1&&K.version!==X2)if(X2=K.version,Y=j,z1.envNearInfo.value.z>0)N2="";else k2=!0;if(F&&!P)F=!1,Y=j,P=k2=!0;else if(P)F=!1;if((P||k2)&&(D1||D)){let y=P;if(P=!1,k2=!1,D&&y){let o=Y&&Z1;E1.render($,e1,1024,o?v:void 0),Z1=!0,z1.envAO.value=C1}if(D1)M2(),N2=""}if(D1)S2();else z1.envNearInfo.value.z=0;if(Y=!1,g(),!H2&&D1)H2=!0,setTimeout(()=>(globalThis.requestIdleCallback||setTimeout)(C,{timeout:3000}),4000)}function O2(J1,D1){let{background:D,overrideMaterial:j}=$,y=J.getRenderTarget();$.background=W1,$.overrideMaterial=r;let o=K.group;if(o)o.visible=!1;if(J.setRenderTarget(J1),J.render($,D1),o)o.visible=!0;$.overrideMaterial=j;let _1=z1.envShadow.value,w1=z1.envShadowNear.value;z1.envShadow.value=y1,z1.envShadowNear.value=y1,K.renderShadow?.(J,$,D1),z1.envShadow.value=_1,z1.envShadowNear.value=w1,J.setRenderTarget(y),$.background=D}function S2(){let J1=Z2(),D1=1/0,D=-1/0,j=1/0,y=-1/0;for(let G2 of r2)h.copy(G2).applyMatrix4(s.matrixWorldInverse),D1=Math.min(D1,h.x),D=Math.max(D,h.x),j=Math.min(j,h.y),y=Math.max(y,h.y);let o=r2.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(D-D1,y-j)))):1/0,_1=J1>0?o/J1/z1.envShadowTexel.value:1;if(_1>=0.75){z1.envNearInfo.value.z=0;return}z1.envNearInfo.value.w=i2(Math.log(0.75/_1),0,Math.log(1.875));let w1=o/8,u1=Math.round((D1+D)/2/w1)*w1,Y2=Math.round((j+y)/2/w1)*w1,r1=o+"/"+u1+"/"+Y2;if(r1!==N2||!E2){let G2=r1===$1&&E2;if(!E2)E2=new l1.WebGLRenderTarget(J1,J1,{minFilter:l1.NearestFilter,magFilter:l1.NearestFilter,generateMipmaps:!1});N2=$1=r1,B2.position.copy(s.position),B2.quaternion.copy(s.quaternion),B2.updateMatrixWorld(),Object.assign(B2,{left:u1-o/2,right:u1+o/2,bottom:Y2-o/2,top:Y2+o/2,near:s.near,far:s.far}),B2.updateProjectionMatrix(),z1.envNearMatrix.value.multiplyMatrices(B2.projectionMatrix,B2.matrixWorldInverse),z1.envShadowNear.value=y1,z1.envNearInfo.value.z=0;let g2=Y;Y=Y&&Boolean(G2),v(E2,(T2)=>O2(T2,B2)),Y=g2,z1.envShadowNear.value=E2.texture,z1.envNearInfo.value.x=J1}z1.envNearInfo.value.z=1}function M2(){g1.copy(z1.envSun.value),s.position.copy(M1).addScaledVector(z1.envSun.value,6200),s.lookAt(M1),s.updateMatrixWorld();let J1=new l1.Box3().setFromPoints((e1.length?e1:U2).map((y)=>y.clone().applyMatrix4(s.matrixWorldInverse))),D1=Math.max(J1.max.x-J1.min.x,J1.max.y-J1.min.y,1)*1.01/t1.width+4/t1.width,D=Math.floor((J1.min.x-2)/D1)*D1,j=Math.floor((J1.min.y-2)/D1)*D1;Object.assign(s,{left:D,right:D+D1*t1.width,bottom:j,top:j+D1*t1.height,near:Math.max(0.1,-J1.max.z-5),far:-J1.min.z+5}),s.updateProjectionMatrix(),z1.envShadowMatrix.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),z1.envShadowTexel.value=(s.right-s.left)/t1.width,v(t1,(y)=>O2(y,s))}function t2(){clearTimeout(I),S=null,T++,c=!1,L=null,V("env-report").replaceChildren(),V("weather-details").hidden=!0}function y2(){M=!1,P2(),H()}V("env-date").onchange=(J1)=>{if(K7(J1.target.value))X=J1.target.value;y2()},V("env-time").onchange=(J1)=>{let D1=Q7(J1.target.value);if(D1!==null)O=D1;y2()},V("env-slider").oninput=(J1)=>{O=Number(J1.target.value),y2()},V("env-weather").onchange=(J1)=>{if(t2(),q=J1.target.value==="auto",q)A=0,A8();else B=J1.target.value;P2(),H()},V("env-presets").onchange=(J1)=>{if(J1.target.value)X=X.slice(0,4)+"-"+o6[J1.target.value],J1.target.value="",y2()},V("env-live").onclick=()=>{if(M=!M,M)({date:X,minutes:O}=c3());P2(),H()},V("env-noon").onclick=()=>{O=p[2],y2()},V("env-night").onclick=()=>{O=1260,y2()};function q2(J1=""){let D1=V("env-report");if(!k){D1.textContent=J1;return}B=k.key,L=k.cloud,V("weather-readings").replaceChildren(...k.measurements.flatMap(([y,o,_1])=>{let w1=document.createElement("dt"),u1=document.createElement("dd");return w1.textContent=y,u1.textContent=o+_1,[w1,u1]})),V("weather-details").hidden=!1;let j=document.createElement("a");j.href="https://open-meteo.com/en/docs",j.target="_blank",j.rel="noreferrer",j.textContent="Open-Meteo",D1.replaceChildren(j," · 校园网格 "+k.time.replace("T"," ")+" · "+k.label+" · "+k.temperature+" °C"+(J1?" · "+J1:""))}async function A8(){if(!q||!W()||document.hidden||c||Date.now()<A)return;c=!0;let J1=++T;q2(k?"更新中":"正在读取校园网格天气…");try{let D1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),D=await fetch("https://api.open-meteo.com/v1/forecast?"+D1,{signal:AbortSignal.timeout(9000)});if(!D.ok)throw Error("weather");let{current:j}=await D.json();if(J1!==T)return;let y=z0(j);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(y.key!==B||Math.abs(y.cloud-(L??G3[B].cloud))>0.03))S={from:z1.envWeather.value.clone(),start:performance.now()};k=y;try{localStorage.setItem(f,JSON.stringify(j))}catch{}A=Date.now()+900000,q2(),P2()}catch{if(J1!==T)return;A=Date.now()+120000,q2(k?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(J1===T)c=!1}}V("env-grid").onclick=()=>{t2(),q=!0,A=0,A8(),P2(),H()};let j2=V("env-button"),s2=V("env-panel");function Z8(J1){J0(s2,j2,J1)}j2.onclick=()=>Z8(j2.getAttribute("aria-expanded")!=="true"),j2.addEventListener("keydown",(J1)=>{if(J1.key==="Escape")Z8(!1)}),V("view").parentElement.addEventListener("pointerdown",(J1)=>{if(!s2.hidden&&!s2.contains(J1.target)&&!j2.contains(J1.target)&&!($0()&&J1.target.closest("#orbit-canvas,#pins"))&&!J1.target.closest(".zoom,.orientation"))Z8(!1)}),s2.addEventListener("keydown",(J1)=>{if(J1.key==="Escape")Z8(!1),j2.focus()});let f8=()=>{if(!W()||document.hidden)return;if(A8(),!M)return;let J1=c3();if(J1.date!==X||J1.minutes!==O)({date:X,minutes:O}=J1),P2()};return setInterval(f8,1e4),document.addEventListener("visibilitychange",f8),P2(),{renderShadow:w2,suspend(){G.suspend(),clearTimeout(d1),d1=setTimeout(()=>{H2=!1;for(let J1 of f1.splice(0))J1.dispose()},1e4),clearTimeout(I),S=null},resume(){clearTimeout(d1),G.resume()},invalidate(){P=!0,t=-1,P2()},recast(){F=!0,t=-1,P2()},motion(J1){b=J1},focus(J1,D1){if(!K2.equals(D1.matrixWorld)||D1.zoom!==k1)K2.copy(D1.matrixWorld),k1=D1.zoom,Q2=performance.now();if(J2.dataset.tone==="sky"&&w.apparent<16&&w.apparent>-9){let T2=Math.atan2(D1.position.x-J1.x,D1.position.z-J1.z),z2=Math.cos(T2)*z1.envSun.value.x-Math.sin(T2)*z1.envSun.value.z,m2=Math.round(50+z2*64);if(m2!==s1)s1=m2,J2.style.setProperty("--sun-side",m2+"%")}let D=(D1.right-D1.left)/D1.zoom,j=(D1.top-D1.bottom)/D1.zoom;if(z1.envSpan.value=j,r2.length=0,D1.matrixWorld.extractBasis(H1,q1,i),i.negate(),i.y<-0.05)for(let T2 of[D1.left,D1.right])for(let z2 of[D1.top,D1.bottom])for(let m2 of[-4,30]){let E8=h.copy(D1.position).addScaledVector(H1,T2/D1.zoom).addScaledVector(q1,z2/D1.zoom);r2.push(E8.clone().addScaledVector(i,(J1.y+m2-E8.y)/i.y))}let y=1/Math.max(0.33,(D1.position.y-J1.y)/D1.position.distanceTo(J1)),o=Math.max(D,j*y)+Math.min(1100,150/Math.max(0.07,z1.envSun.value.y)),_1=[320,640,1280,2560].find((T2)=>T2>=o),w1=Math.min(1,Math.max(0,Math.log(o/400)/Math.log(3.2)));C1=1-w1*w1*(3-2*w1);let u1=_1?Math.round(J1.x/(_1*0.75))*_1*0.75:0,Y2=_1?Math.round(J1.z/(_1*0.75))*_1*0.75:0,r1=[_1,u1,Y2].join("/");if(r1!==G1){if(G1=r1,P=!0,Z1=!1,e1.length=0,j1=_1||0,_1)for(let T2 of[-_1,_1])for(let z2 of[-_1,_1])for(let m2 of[-20,150])e1.push(new l1.Vector3(u1+T2,m2,Y2+z2))}z1.envFocus.value.copy(J1),z1.envEye.value.copy(n6.subVectors(J1,D1.position).normalize());let G2=39.992-J1.z/111034.48,g2=116.304+J1.x/85403.82;if(Math.max(Math.abs(G2-e),Math.abs(g2-N1))>=0.0001)e=G2,N1=g2,P2(),clearTimeout(a),a=setTimeout(()=>{if(z&&w.apparent>0&&g1.angleTo(z1.envSun.value)>0.0004)P=!0,Q()},180)},physical(J1){z=J1,z1.envPhysical.value=Number(J1),P=!0,P2()},write(J1){if(!M)J1.set("date",X),J1.set("time",D3(O));if(!q)J1.set("weather",B);if(!q&&L!==null)J1.set("cloud",L)},restore(J1){let D1=q;t2();let D=Number(J1.get("cloud"));if(J1.has("cloud")&&Number.isFinite(D)&&D>=0&&D<=1)L=D;let j=Q7(J1.get("time")),y=K7(J1.get("date"))?J1.get("date"):null;if(M=j===null&&!y,{date:X,minutes:O}=c3(),y)X=y;if(j!==null)O=j;if(q=!Object.hasOwn(G3,J1.get("weather")),B=q?k?.key||"clear":J1.get("weather"),q){if(L=k?.cloud??null,!D1)A=0;q2(k?"":Date.now()<A?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),A8()}P2()}}}import*as F2 from"three";function B7($,J){let K=new Int16Array(J);if(K.length!==$.cols*$.rows)throw Error("Terrain dimensions");for(let W=1;W<$.cols;W++)K[W]+=K[W-1];for(let W=1,G=$.cols;W<$.rows;W++)for(let _=0;_<$.cols;_++,G++)K[G]+=K[G-$.cols]+(_?K[G-1]-K[G-$.cols-1]:0);let[N,U]=$.bounds,Q=$.step,H=(W,G,_)=>Math.max(G,Math.min(_,W));function V(W,G){let _=H((W-N)/Q,0,$.cols-1.00001),X=H((G-U)/Q,0,$.rows-1.00001),O=Math.floor(_),B=Math.floor(X),M=B*$.cols+O,z=_-O,P=X-B;if(z+P<=1)return(K[M]+(K[M+1]-K[M])*z+(K[M+$.cols]-K[M])*P)/100;let S=M+$.cols+1;return(K[S]+(K[S-1]-K[S])*(1-z)+(K[S-$.cols]-K[S])*(1-P))/100}return{h:K,height:V}}import*as k0 from"three";var N7=new Map;function Z0($){let J=N7.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=M8("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((K)=>{return K.anisotropy=8,K}).catch((K)=>{throw J.retryAt=Date.now()+30000,K}),N7.set($,J);return J.promise}var w0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function W7(){z1.envTier.value=u2().surfaceDetail?Z3.indexOf(Q8.tier):0}W7();D8(W7);function M7($=u2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var r6=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],a6=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],U7={materialInfo:{value:r6.map(($)=>new k0.Vector4(...$))},materialMean:{value:a6.map(($)=>new k0.Vector4(...$))}},G7=`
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
`;import*as D2 from"three";async function v0($="art/3d/"){let J=(r,E1)=>n2($+r,{read:E1,fetcher:O8}),K=new D2.TextureLoader,N=["geography","sinolc"].map((r)=>T3($+r+"-first.webp")||$+r+".webp"),U=(r)=>j8((E1)=>M8(r,E1?{cache:"reload"}:void 0)),Q=$==="art/tsinghua/",[H,V,W,G,_,X,O,B]=await Promise.all([J("geography.json","json"),n2(R0($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:O8}),...N.map(U),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((r)=>U($+r)),Q?U($+"ground-extent.png"):null]),M=new D2.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(M.needsUpdate=!0,B)B.format=D2.RedFormat,B.flipY=!1,B.generateMipmaps=!1,B.minFilter=D2.LinearFilter,B.magFilter=D2.LinearFilter,B.needsUpdate=!0;let z=()=>{},P=new Set;function S(r,E1,W1=!1){if(P.has(r))return;P.add(r),K.load($+E1,(M1)=>{if(M1.flipY=!1,M1.generateMipmaps=!1,M1.minFilter=D2.NearestFilter,M1.magFilter=D2.NearestFilter,W1)M1.format=D2.RedFormat;M1.needsUpdate=!0,x[r].value=M1,z()},void 0,()=>P.delete(r))}let{h:I,height:L}=B7(H,V),[T,q,A,k]=H.bounds,c=H.step,f=new Float32Array(I.length*3);for(let r=0;r<H.rows;r++)for(let E1=0;E1<H.cols;E1++){let W1=r*H.cols+E1;f[3*W1]=T+c*E1,f[3*W1+1]=I[W1]/100,f[3*W1+2]=q+c*r}let e=new D2.BufferAttribute(f,3),N1=new Int16Array(I.length*3);for(let r=0;r<H.rows;r++)for(let E1=0;E1<H.cols;E1++){let W1=r*H.cols+E1,M1=E1>0?W1-1:W1,y1=E1<H.cols-1?W1+1:W1,J2=r>0?W1-H.cols:W1,s1=r<H.rows-1?W1+H.cols:W1,U2=(I[M1]-I[y1])/(100*c*(y1-M1||1)),e1=(I[J2]-I[s1])/(100*c*((s1-J2)/H.cols||1)),j1=Math.hypot(U2,1,e1);N1[3*W1]=Math.round(U2/j1*32767),N1[3*W1+1]=Math.round(32767/j1),N1[3*W1+2]=Math.round(e1/j1*32767)}let Q1=new D2.BufferAttribute(N1,3,!0);for(let r of[G,_,X,O])r.format=D2.RedFormat;for(let r of[W,G,_,X,O])r.flipY=!1,r.generateMipmaps=!1,r.minFilter=D2.NearestFilter,r.magFilter=D2.NearestFilter,r.needsUpdate=!0;if(N.some((r)=>r.includes("-first.webp")))U3.then(()=>Promise.all(["geography","sinolc"].map((r)=>U($+r+".webp")))).then(([r,E1])=>{E1.format=D2.RedFormat;for(let W1 of[r,E1])W1.flipY=!1,W1.generateMipmaps=!1,W1.minFilter=D2.NearestFilter,W1.magFilter=D2.NearestFilter,W1.needsUpdate=!0;x.cover.value.dispose(),x.sino.value.dispose(),x.cover.value=r,x.sino.value=E1,z()},(r)=>console.warn("Full class rasters",$,r));let p=!1,w=!1,x={...z1,lawnField:{value:M},lawnReady:{value:0},sportCover:{value:O},sportGrain:{value:M},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:M},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new D2.Vector3(1,1,1))},sceneClass:{value:X},sino:{value:G},evidence:{value:_},compareWater:{value:!1},satellite:{value:M},baseline:{value:0},outlines:{value:!0},cover:{value:W},chm:{value:M},bounds:{value:new D2.Vector4(T,q,A-T,k-q)},base:{value:H.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:B||M}},t=$==="art/tsinghua/"?{REGIONAL:1}:{},n=new D2.ShaderMaterial({uniforms:x,defines:t,vertexShader:`
    uniform vec4 bounds;varying vec3 ground,smoothNormal;varying vec2 mapUV;
    void main(){ground=position;smoothNormal=normal;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${H8}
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
    }`}),I1=new D2.Group,U1=72,X1=[],b1=new Uint32Array((H.cols-1)*(H.rows-1)*6),u=0,V1=new D2.BufferAttribute(b1,1);for(let r=0;r<H.rows-1;r+=U1)for(let E1=0;E1<H.cols-1;E1+=U1){let W1=Math.min(E1+U1,H.cols-1),M1=Math.min(r+U1,H.rows-1),y1=u,J2=1/0,s1=-1/0;for(let j1=r;j1<=M1;j1++)for(let C1=E1;C1<=W1;C1++){let Z1=j1*H.cols+C1;if(J2=Math.min(J2,I[Z1]),s1=Math.max(s1,I[Z1]),j1===M1||C1===W1)continue;b1[u++]=Z1,b1[u++]=Z1+H.cols,b1[u++]=Z1+1,b1[u++]=Z1+H.cols,b1[u++]=Z1+H.cols+1,b1[u++]=Z1+1}let U2=new D2.BufferGeometry;U2.setAttribute("position",e),U2.setAttribute("normal",Q1),U2.setIndex(V1),U2.setDrawRange(y1,u-y1),U2.boundingBox=new D2.Box3(new D2.Vector3(T+E1*c,J2/100,q+r*c),new D2.Vector3(T+W1*c,s1/100,q+M1*c)),U2.boundingSphere=U2.boundingBox.getBoundingSphere(new D2.Sphere);let e1=new D2.Mesh(U2,n);X1.push(e1),I1.add(e1)}let x1=new D2.ShaderMaterial({uniforms:x,defines:{...t,SOLID:1},vertexShader:n.vertexShader,fragmentShader:n.fragmentShader}),P1=[];for(let r=0;r<H.rows-1;r+=U1)for(let E1=0;E1<H.cols-1;E1+=U1)P1.push([E1,r,Math.min(E1+U1,H.cols-1),Math.min(r+U1,H.rows-1)]);g8.then(()=>t6(W.image)).then((r)=>{if(!r)return;let E1=P1.map(([M1,y1,J2,s1])=>{let U2=Math.max(0,Math.floor(M1/(H.cols-1)*r.width)-1),e1=Math.min(r.width-1,Math.ceil(J2/(H.cols-1)*r.width)+1),j1=Math.max(0,Math.floor(y1/(H.rows-1)*r.height)-1),C1=Math.min(r.height-1,Math.ceil(s1/(H.rows-1)*r.height)+1);for(let Z1=j1>>4;Z1<=C1>>4;Z1++)for(let G1=U2>>4;G1<=e1>>4;G1++)if(!r.full[Z1*r.cols+G1])return!1;return!0});if(!E1.some(Boolean))return;let W1=new D2.Mesh(new D2.BufferGeometry,x1);W1.geometry.setAttribute("position",new D2.Float32BufferAttribute(new Float32Array(9),3)),W1.geometry.setAttribute("normal",new D2.Float32BufferAttribute(new Float32Array(9),3)),W1.frustumCulled=!1,a8(W1,()=>{W1.geometry.dispose(),X1.forEach((M1,y1)=>{if(E1[y1])M1.material=x1}),z()})}).catch((r)=>console.warn("Ground coverage",r));let m1=new D2.BufferGeometry;m1.setAttribute("position",e),m1.setAttribute("normal",Q1),m1.setIndex(V1),m1.boundingBox=X1.reduce((r,E1)=>r.union(E1.geometry.boundingBox),new D2.Box3),m1.boundingSphere=m1.boundingBox.getBoundingSphere(new D2.Sphere);let W2=new D2.Mesh(m1,n);W2.visible=!1,I1.add(W2);let t1=new Map;function s(r){if(t1.has(r))return t1.get(r);let E1=Math.ceil((H.cols-1)/r),W1=Math.ceil((H.rows-1)/r),M1=new Uint32Array(E1*W1*6),y1=0;for(let s1=0;s1<H.rows-1;s1+=r)for(let U2=0;U2<H.cols-1;U2+=r){let e1=Math.min(U2+r,H.cols-1),j1=Math.min(s1+r,H.rows-1),C1=s1*H.cols+U2,Z1=s1*H.cols+e1,G1=j1*H.cols+U2,a=j1*H.cols+e1;M1[y1++]=C1,M1[y1++]=G1,M1[y1++]=Z1,M1[y1++]=G1,M1[y1++]=a,M1[y1++]=Z1}let J2=new D2.BufferAttribute(M1.subarray(0,y1),1);return t1.set(r,J2),J2}return{mesh:I1,height:L,info:H,thematic:x,merge(r,E1=1){let W1=E1===!0?2:E1||1,M1=W1>1?s(W1):V1;if(m1.index!==M1)m1.setIndex(M1);if(W2.visible===r)return;W2.visible=r;for(let y1 of X1)y1.visible=!r},detail(r,E1,W1){if(r<0.6&&!w)w=!0,j8(()=>M8($+"lawn-field.webp",{priority:"low"})).then((M1)=>{M1.format=D2.RedFormat,M1.generateMipmaps=!1,M1.minFilter=D2.LinearFilter,M1.magFilter=D2.LinearFilter,M1.needsUpdate=!0,x.lawnField.value=M1,x.lawnReady.value=1,z()}).catch(()=>{w=!1});if(r>=0.16||x.sportReady.value||p)return;if(!H.sportsBounds?.some(([M1,y1,J2,s1])=>E1.x+W1>=M1&&E1.x-W1<=J2&&E1.z+W1>=y1&&E1.z-W1<=s1))return;p=!0,Z0("athletics-grain").then((M1)=>{x.sportGrain.value=M1,x.sportReady.value=1,z()}).catch(()=>{}).finally(()=>{p=!1})},onChange(r){z=r},set(r,E1){if(r==="baseline"&&E1===1)S("satellite","sentinel-rgb.webp");if(r==="canopyHeights"&&E1)S("chm","canopy.png",!0);if((r==="contours"||r==="districtView")&&E1)S("districtTex","districts.png");x[r].value=E1}}}async function t6($){let J=$?.width,K=$?.height;if(!J||!K||typeof OffscreenCanvas!=="function")return null;let N=Math.ceil(J/16),U=Math.ceil(K/16),Q=new Uint8Array(N*U).fill(1),H=128,V=new OffscreenCanvas(J,H),W=V.getContext("2d",{willReadFrequently:!0});if(!W)return null;for(let G=0;G<K;G+=H){let _=Math.min(H,K-G);W.clearRect(0,0,J,H),W.drawImage($,0,G,J,_,0,0,J,_);let X=W.getImageData(0,0,J,_).data;for(let O=0;O<_;O++){let B=(G+O>>4)*N,M=O*J*4;for(let z=0;z<J;z++)if(X[M+z*4+3]<1)Q[B+(z>>4)]=0}await new Promise((O)=>setTimeout(O,0))}return{width:J,height:K,cols:N,full:Q}}import*as R2 from"three";var d3="#606160",l3="#6b6d6a",X0={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function x0($,J){if($.length<2)return $;let[K,N]=J||(([O,B])=>[B[1]-O[1],O[0]-B[0]])([$[0],$.at(-1)]),U=Math.hypot(K,N),Q=K/U,H=N/U,V=-H,W=Q,G=0;for(let[O,B]of $)G+=O*Q+B*H;G/=$.length;let _=$.map(([O,B])=>O*V+B*W),X=[Math.min(..._),Math.max(..._)];if($[0][0]*V+$[0][1]*W>$.at(-1)[0]*V+$.at(-1)[1]*W)X.reverse();return X.map((O)=>[G*Q+O*V,G*H+O*W])}function D7($,J,K=X0.crosswalk.depth,N){let{bar:U,gap:Q}=X0.crosswalk,H=$.at(-1).d,V=Math.floor((H+Q)/(U+Q)),W=(H-(V-1)*(U+Q))/2,G=[];for(let _=0;_<V;_++){let X=J($,W+_*(U+Q)),[O,B]=N||[X.nx,X.nz],M=K/(2*Math.hypot(O,B));G.push([[-1,1].map((z)=>[X.x+z*O*M,X.z+z*B*M]),U])}return G}var e6={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function g0({center:$,direction:J,length:K,movement:N}){let U=Math.hypot(...J),Q=J[0]/U,H=J[1]/U;return e6[N].map(([V,W])=>[$[0]+K*(W*Q+V*H),$[1]+K*(W*H-V*Q)])}function I7($,J){let{band:K,stroke:N,crossing:U,polygon:Q,guideArrow:H}=J;for(let V of $){let P=function(I,L,T){if(!z.has(I))z.set(I,{type:L,points:[]});z.get(I).points.push(T)},S=function(I=new Set){for(let[L,T]of z)if(!I.has(L)){if(T.points.length>=2)N(T.type,T.points);z.delete(L)}},W=V.sections,G=V.axis==="x",_=V.name==="成府路",X=(I,L)=>G?[I,L]:[L,I],O=(I)=>V.openings.some(([L,T])=>I>=L&&I<=T),B=(I,L,T)=>{let[q,A,k,c,f]=I;return X(q,L<0?A+(k-A)*T:c+(f-c)*T)};for(let I of V.links){let L=I.kind==="footway",T=I.kind==="cycleway";J.link(I.points,L?2.2:T?3.3:I.kind==="service"?4.2:6,L?"#b9b2a2":l3,L?2:1)}let M=(I,L)=>V.shoulderOpenings[I].some(([T,q])=>L>=T&&L<=q),z=new Map;for(let I=0;I<W.length;I++){let f=function(e,N1,Q1){c.add(e),P(e,N1,Q1)},[L,T,q,A,k]=W[I];if(I){let[e,N1,Q1,p,w]=W[I-1],x=(L+e)/2,t=(n,I1,U1,X1,b1,u,V1)=>K(X(e,n),X(e,I1),X(L,U1),X(L,X1),b1,u,V1);t(N1,w,k,T,d3,0.09,1);{if(!O(x)&&(p-Q1>0.45||A-q>0.45)){if(t(Q1,p,A,q,_?"#b5b2a5":"#7b9055",0.115,_?2:5),!_&&p-Q1>1.2&&A-q>1.2)t(Q1,Q1+0.2,q+0.2,q,"#b7b2a3",0.125,0),t(p-0.2,p,A,A-0.2,"#b7b2a3",0.125,0)}if(!G&&!M(1,x)){let n=(I1)=>I1<135?1.15+0.8*Math.max(0,(I1+460)/595):2.1;t(w,w+n(e),k+n(L),k,"#b8ad9c",0.074,2)}else if(_)for(let n of[-1,1]){if(M(n<0?0:1,x))continue;let I1=n<0?N1:w,U1=n<0?T:k;t(I1,I1+n*1.5,U1+n*1.5,U1,"#a4a58a",0.092,1),t(I1+n*1.5,I1+n*4.7,U1+n*4.7,U1+n*1.5,"#999a93",0.087,1)}}}if(O(L)){S();continue}let c=new Set;if(A-q<0.45)f("center","opposing",X(L,(A+q)/2));for(let e of[-1,1]){let N1=e<0?T:k;if(!M(e<0?0:1,L))f("edge"+e,"edge",X(L,N1-e*0.28));if(V.dividedRuns.some(([p,w,x])=>p===e&&L>=w&&L<=x)){let p=V.dividedLanes;for(let w=1;w<p;w++)f(e+"lane"+w,"lane",B(W[I],e,w/p))}else if(G)f("cycle"+e,"edge",X(L,N1-e*2.65));if(I%22===12){let p=(G?1:-1)*e;H(B(W[I],e,0.5),G?[p,0]:[0,p])}}S(c)}S();for(let I of V.crossingStations){let L=W.findIndex((f)=>f[0]>=I);if(L<=0)continue;let T=W[L-1],q=W[L],A=(I-T[0])/(q[0]-T[0]),k=(f)=>T[f]+A*(q[f]-T[f]),c=k(3)-k(2)>1?[[k(1),k(2)],[k(3),k(4)]]:[[k(1),k(4)]];for(let[f,e]of c)U([X(I,f+0.25),X(I,e-0.25)],4);for(let f of[-1,1]){let e=(G?1:-1)*f,N1=I-e*4.1,Q1=f<0?k(1):k(3),p=f<0?k(2):k(4);N("stop",[X(N1,Q1+0.25),X(N1,p-0.25)])}}if(!G){let I=W.find((k)=>k[0]>=144),L=W.find((k)=>k[0]>=168),T=(I[2]+I[3])/2,q=(L[2]+L[3])/2,A=(k)=>X(I[0]+(L[0]-I[0])*k,T+(q-T)*k);for(let k=1;k<11;k++){let c=k/11,[f,e]=A(c),N1=c*1.75;Q([[f-N1,e+0.85],[f+N1,e-0.85],[f+N1,e-0.55],[f-N1,e+1.15]],"#e2decd",0.158)}}}}function _7($,J){let{stroke:K,polygon:N,profile:U,atDistance:Q,flat:H,quad:V,beam:W}=J;for(let G of $.edges)K("seam",G);for(let G of $.observedEdges)K("curbJoint",G);for(let G of $.parking)N(G.ring,"#96948b",0.074);for(let G of $.bikes)N(G.ring,"#b2aa9b",0.074);for(let G of $.parking)for(let _ of G.rows)K("parking",_);for(let G of $.bikes)for(let[_,X]of G.rows){let O=H(..._,0.73),B=H(...X,0.73);W(H(..._,0.07),O,0.052,"#827e72"),W(O,B,0.052,"#a29e92"),W(B,H(...X,0.07),0.052,"#827e72")}for(let G of $.stairs){let _=U(G.points,1.25),X=_.at(-1).d,O=G.count||Math.max(2,Math.round(X/0.43)),B=(P,S)=>[-1,1].map((I)=>H(P.x+I*P.nx*G.width/2,P.z+I*P.nz*G.width/2,S)),M=B(_[0],0.085),z;for(let P=1;P<=O;P++){let S=B(Q(_,P*X/O),0.085),I=Math.max(...[...M,...S].map((T)=>T[1])),L=([T,,q],A)=>[T,A,q];if(V(L(M[0],I),L(M[1],I),L(S[1],I),L(S[0],I),P%2?"#b1aa97":"#b9b19e"),z!==void 0)V(L(M[0],z),L(M[1],z),L(M[1],I),L(M[0],I),"#948d7c");z=I,M=S}}for(let G of $.fixtures){let[_,X]=G.p;if(G.type==="bollard"){W(H(_,X,0.04),H(_,X,0.85),0.18,"#787971");continue}let[O,B]=G.dir,M=(z,P,S)=>H(_+z*O-P*B,X+z*B+P*O,S);if(W(M(-3.4,0,0),M(-3.4,0,2.9),0.12,"#6f777a"),V(M(-3.4,-0.05,1.7),M(-3.4,0.55,1.7),M(-3.4,0.55,2.85),M(-3.4,-0.05,2.85),"#c9cfd2"),W(M(-3.4,0.25,2.86),M(-3.4,0.25,2.98),0.62,"#3f6f9a"),G.shelter){for(let L of[-2.8,0,2.8])W(M(L,0.95,0),M(L,0.95,2.55),0.1,"#737a7d"),W(M(L,-0.19999999999999998,0),M(L,-0.19999999999999998,2.55),0.08,"#737a7d");let I=(L,T,q)=>M(L,T,q);V(I(-3.1,-0.6,2.75),I(3.1,-0.6,2.75),I(3.1,1.2,2.75),I(-3.1,1.2,2.75),"#c8cbca"),V(I(-3.1,-0.6,2.55),I(3.1,-0.6,2.55),I(3.1,1.2,2.55),I(-3.1,1.2,2.55),"#8e9394");for(let[L,T,q,A]of[[-3.1,-0.6,3.1,-0.6],[-3.1,1.2,3.1,1.2],[-3.1,-0.6,-3.1,1.2],[3.1,-0.6,3.1,1.2]])V(I(L,T,2.55),I(q,A,2.55),I(q,A,2.75),I(L,T,2.75),"#aeb2b2");V(M(-2.8,0.95,0.25),M(2.8,0.95,0.25),M(2.8,0.95,2.2),M(-2.8,0.95,2.2),"#93a3a6");for(let L of[0.83,1.0699999999999998])V(M(2.15,L,0.1),M(2.8,L,0.1),M(2.8,L,2.1),M(2.15,L,2.1),"#d9dcd4");V(M(2.15,0.83,2.1),M(2.8,0.83,2.1),M(2.8,1.0699999999999998,2.1),M(2.15,1.0699999999999998,2.1),"#9ea3a3")}if(G.bench||G.shelter)W(M(-1.6,0.55,0.46),M(1.6,0.55,0.46),0.38,"#8a8f90")}}var H3="#eee9d9",O7="#c7c6b6",f0=new Map;function I8($){if(!f0.has($))f0.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return f0.get($)}var b0=d3,$4="#999791";async function F7(){let $=T3("art/environment/city-first.webp"),[J,K,N,U]=await Promise.all([n2("art/3d/surfaces.json",{fetcher:O8}),n2("data/zhongguancun-avenue.json",{fetcher:O8}),j8((V)=>M8($||"art/environment/city-preview.webp?v=16200",V?{cache:"reload"}:void 0)),j8((V)=>M8("art/environment/city-land.webp?v=3",V?{cache:"reload"}:void 0))]);N.anisotropy=4,z1.envCityMap.value=N,N.userData.standIn=Boolean($),z1.envLandMap.value=U;let Q=(V)=>n2(V,{read:"blob"}).then((W)=>new Response(W.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),H=g8.then(()=>Promise.all([Q("art/3d/paving.bin.gz"),Q("art/3d/bridge-decks.bin.gz"),n2("art/3d/footbridges.json")])).then(([V,W,G])=>({packed:V,deckBuffer:W,footbridges:G}));return{data:J,avenue:K,context:N,heavy:H}}function E7($,J,K,N,{data:U,avenue:Q,context:H,heavy:V},W){let G=H,_=N,X=new R2.Group,O=new R2.Group,B=new R2.Group,M=new Map;$.add(X,O),B.visible=!1,X.add(B);let[z,P,S,I]=J3,L=new R2.PlaneGeometry(S-z,I-P,180,150);L.rotateX(-Math.PI/2),L.translate((S+z)/2,0,(P+I)/2);let T=L.attributes.position;for(let x=0;x<T.count;x++)T.setY(x,N(T.getX(x),T.getZ(x))-0.7);let q=new R2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${H8}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),A=new R2.Mesh(L,q);A.renderOrder=r5,$.add(A);let k=!1,c=0;if(G.userData.standIn)U3.then(()=>j8(()=>M8("art/environment/city-preview.webp?v=16200"))).then((x)=>{if(x.anisotropy=4,z1.envCityMap.value===G)z1.envCityMap.value=x,K();G.dispose(),G=x},(x)=>console.warn("City map",x));function f(x){let t=u2().textureSize>=1024?6:3;if(k||x>t||Date.now()<c)return;k=!0,R3.then(()=>M8("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((n)=>{n.anisotropy=4,z1.envCityMap.value=n,G.dispose(),K()},()=>{k=!1,c=Date.now()+30000})}let e=[],N1=!1,p={data:U,roads:X,sports:O,outer:A,guide:B,detail:f,setWide:(x)=>{N1=x;for(let t of e)t.setWide(x)}};Promise.all([V,r8()]).then(([x])=>V3(()=>w(x))).catch((x)=>console.error("Campus surfaces",x));function w({packed:x,deckBuffer:t,footbridges:n}){function I1(E,C,v,g,h,H1=0,q1=null){let i=E.id+":"+Math.floor(C[0]/175)+","+Math.floor(C[2]/175),B1=M.get(i);if(!B1)B1={group:E,p:[],c:[],k:[],a:[]},M.set(i,B1);if(B1.p.push(...C,...v,...g),B1.c.push(...h,...h,...h),B1.k.push(H1,H1,H1),E===O)B1.a.push(...q1?q1.flat():[0,0,0,0,0,0,0,0,0])}function U1(E,C,v){return[E,_(E,C)+v,C]}function X1(E,C,v,g,h,H1,q1=0,i=null){I1(E,C,v,g,H1,q1,i&&[i[0],i[1],i[2]]),I1(E,C,g,h,H1,q1,i&&[i[0],i[2],i[3]])}let b1={groundExtent:W?.groundExtent??{value:null},extentBounds:W?.bounds??{value:new R2.Vector4(0,0,1,1)}},u=2,V1={value:0},x1=new R2.Vector2,P1=(E)=>new R2.ShaderMaterial({side:R2.DoubleSide,uniforms:{...J.thematic,...b1,...E?{linePixel:V1}:{}},defines:{...W?.groundExtent?{GROUND_EXTENT:1}:{},...E?{LINES:1}:{}},...E?{transparent:!0,depthWrite:!1,blending:R2.CustomBlending,blendEquation:R2.AddEquation,blendSrc:R2.SrcAlphaFactor,blendDst:R2.OneMinusSrcAlphaFactor,blendSrcAlpha:R2.ZeroFactor,blendDstAlpha:R2.OneFactor}:{},vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    #ifdef LINES
    attribute vec3 across;uniform float linePixel;varying float cover;
    #endif
    void main(){
      p=position;ink=tint;k=surface;
      #ifdef LINES
      // Half width in metres against the half width LINE_PX pixels need here (linePixel: metres
      // per pixel of the orthographic view, 0 when unknown).
      float hw=length(across),need=.5*${u.toFixed(2)}*linePixel;cover=1.;
      if(hw>0. && hw<need){p+=across*(need/hw-1.);cover=hw/need;}
      #endif
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
    ${H8}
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
    }`}),m1=P1(!1),W2=P1(!0);function t1(E,C,v){if(!v.isOrthographicCamera){V1.value=0;return}let g=E.getRenderTarget(),h=g?g.height:E.getDrawingBufferSize(x1).y;V1.value=(v.top-v.bottom)/v.zoom/Math.max(1,h)}function s(E,C=2.4){let v=[],g=0;for(let h=1;h<E.length;h++){let[H1,q1]=E[h-1],[i,B1]=E[h],S1=i-H1,o1=B1-q1,n1=Math.hypot(S1,o1);if(n1<0.003)continue;let A1=Math.ceil(n1/C);for(let c1=0;c1<A1;c1++)v.push([H1+S1*c1/A1,q1+o1*c1/A1,g+n1*c1/A1]);g+=n1}if(g)v.push([...E.at(-1),g]);return v.map(([h,H1,q1],i)=>{let B1=v[Math.max(0,i-1)],S1=v[Math.min(v.length-1,i+1)],o1=S1[0]-B1[0],n1=S1[1]-B1[1],A1=Math.hypot(o1,n1)||1;return{x:h,z:H1,d:q1,nx:-n1/A1,nz:o1/A1}})}function r(E,C,v){let g=E.x+C*E.nx,h=E.z+C*E.nz;return[g,v===null?_(g,h):v,h]}function E1(E,C,v){let g={};for(let h of["x","z","nx","nz","d"])g[h]=E[h]+(C[h]-E[h])*v;return g}function W1(E,C,v,g,h,H1,q1=0,i=null){let B1=I8(h);for(let S1=1;S1<C.length;S1++){let o1=C[S1-1],n1=C[S1];if(n1.d<=o1.d)continue;for(let A1=o1.d;A1<n1.d-0.00001;){let c1=i?i[0]+i[1]:1,F1=A1-Math.floor((A1+0.0000001)/c1)*c1,$2=!i||F1<i[0]-0.0000001,L2=i?Math.min(n1.d,A1-F1+($2?i[0]:c1)):n1.d;if($2){let A2=E1(o1,n1,(A1-o1.d)/(n1.d-o1.d)),P2=E1(o1,n1,(L2-o1.d)/(n1.d-o1.d)),w2=[[A2,-1],[A2,1],[P2,1],[P2,-1]],O2=w2.map(([S2,M2])=>{let t2=r(S2,v+M2*g/2,null);return t2[1]+=H1,t2});X1(E,...O2,B1,q1,E===O?w2.map(([S2,M2])=>[S2.nx*M2*g/2,0,S2.nz*M2*g/2]):null)}A1=L2}}}function M1(E,C,v,g,h){let H1=new R2.Vector3(...C),q1=new R2.Vector3(...v),i=q1.clone().sub(H1).normalize(),B1=new R2.Vector3().crossVectors(i,Math.abs(i.y)>0.9?new R2.Vector3(1,0,0):new R2.Vector3(0,1,0)).normalize().multiplyScalar(g/2),S1=new R2.Vector3().crossVectors(i,B1).normalize().multiplyScalar(g/2),o1=(F1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([$2,L2])=>F1.clone().addScaledVector(B1,$2).addScaledVector(S1,L2).toArray()),n1=o1(H1),A1=o1(q1),c1=I8(h);for(let F1=0;F1<4;F1++)X1(E,n1[F1],n1[(F1+1)%4],A1[(F1+1)%4],A1[F1],c1);X1(E,...A1,c1)}let y1=new DataView(x);for(let E=0;E<y1.byteLength;E+=14){let C=y1.getUint16(E+12,!0),v=[0,4,8].map((g)=>U1(y1.getInt16(E+g,!0)/16,y1.getInt16(E+g+2,!0)/16,0.032));I1(X,...v,I8(C===1?l3:C===4?"#a09b90":$4),C)}let J2=Q.sections,s1=[J2[0][0]-4,J2.at(-1)[0]+4],U2=(E,C)=>{if(C<s1[0]||C>s1[1])return!1;let v=J2[Math.max(0,Math.min(J2.length-1,Math.round((C-J2[0][0])/2)))];return E>v[1]+0.6&&E<v[3]-0.6},e1=new DataView(t);for(let E=0;E<e1.byteLength;E+=40){if(e1.getUint8(E+39))continue;let C=[0,12,24].map((h)=>[0,4,8].map((H1)=>e1.getFloat32(E+h+H1,!0))),v=[36,37,38].map((h)=>e1.getUint8(E+h)),g=v[0]===119&&v[1]===122&&v[2]===118;if(!g&&C.every(([h,,H1])=>U2(h,H1)))continue;I1(X,...C,g?I8(C[0][0]>380?d3:l3):v.map((h)=>h/255),g?1:0)}function j1(E,C){let v=1;while(v<E.length-1&&E[v].d<C)v++;let g=E[v-1],h=E[v];return E1(g,h,R2.MathUtils.clamp((C-g.d)/(h.d-g.d),0,1))}function C1(E,C,v=0){let g=X0[E];W1(X,C,v,g.width,g.color||H3,g.lift??0.158,0,g.pattern)}function Z1(E,C,v){for(let[g,h]of D7(s(x0(E,v),1),j1,C,v))W1(X,s(g,1),0,h,"#dedbcc",0.162)}function G1(E,C,v){let g=R2.ShapeUtils.triangulateShape(E.map(([h,H1])=>new R2.Vector2(h,H1)),[]);for(let h of g)I1(X,...h.map((H1)=>U1(...E[H1],v)),I8(C))}let a=Q.sections,g1=(E)=>Q.openings.some(([C,v])=>E>=C&&E<=v),B2=(E,C)=>(E??Q.openings).some(([v,g])=>C>=v&&C<=g);function Z2(E,C,v){return U1(E,C,v)}function E2(E,C){if(C<a[0][0]||C>a.at(-1)[0])return!1;let v=Math.min(a.length-1,Math.round((C-a[0][0])/2));return E>=a[v][1]-0.45&&E<=a[v][3]+0.45}function N2(E,C){let v=E.findIndex((q1)=>q1[0]>=C);if(v<=0)return v===0?E[0]:E.at(-1);let g=E[v-1],h=E[v],H1=(C-g[0])/(h[0]-g[0]);return g.map((q1,i)=>q1+(h[i]-q1)*H1)}let X2=Q.junction.verges;for(let E=1;E<a.length;E++){let[C,v,,g]=a[E-1],[h,H1,,q1]=a[E];if(C<X2[0][0]||h>X2.at(-1)[0]||g1((C+h)/2))continue;let[,i,B1]=N2(X2,C),[,S1,o1]=N2(X2,h);for(let[n1,A1,c1,F1]of[[i,v,H1,S1],[g,B1,o1,q1]])X1(X,U1(n1,C,0.052),U1(A1,C,0.052),U1(c1,h,0.052),U1(F1,h,0.052),I8("#9a958b"),2)}let k2=(E)=>{let C=a[0][0],v=a.at(-1)[0],g=[];return E.forEach((h,H1)=>{let q1=E[H1-1];if(q1){for(let i of q1[1]<h[1]?[C,v]:[v,C])if((q1[1]-i)*(h[1]-i)<0)g.push([q1[0]+(h[0]-q1[0])*(i-q1[1])/(h[1]-q1[1]),i])}if(h[1]>=C&&h[1]<=v)g.push(h)}),g};for(let E of Q.sides){let C=k2(E.points);if(C.length<2)continue;let v=s(C,1.7),g=E.kind==="footway",h=E.kind==="cycleway";W1(X,v,0,g?2.45:h?3.1:4.4,g?"#9c968c":b0,0.067,g?2:1)}for(let E=1;E<a.length;E++){let[C,v,g,h]=a[E-1],[H1,q1,i,B1]=a[E],S1=(n1,A1,c1,F1,$2,L2,A2)=>{let P2=Math.max(1,Math.ceil(Math.max(Math.abs(A1-n1),Math.abs(c1-F1))/2));for(let w2=0;w2<P2;w2++){let O2=w2/P2,S2=(w2+1)/P2;X1(X,Z2(n1+(A1-n1)*O2,C,$2),Z2(n1+(A1-n1)*S2,C,$2),Z2(F1+(c1-F1)*S2,H1,$2),Z2(F1+(c1-F1)*O2,H1,$2),I8(L2),A2)}};S1(v,g,i,q1,0.09,b0,1),S1(g,h,B1,i,0.09,b0,1);let o1=(C+H1)/2;if(!B2(Q.medianGaps,o1))S1(g-0.22,g+0.22,i+0.22,i-0.22,0.16,"#c2baa1",0);if(!B2(Q.kerbOpenings?.west,o1))S1(v-0.16,v+0.1,q1+0.1,q1-0.16,0.12,"#a8a596",0);if(!B2(Q.kerbOpenings?.east,o1))S1(h-0.1,h+0.16,B1+0.16,B1-0.1,0.12,"#a8a596",0);if(E%28===0&&!g1(C))for(let[n1,A1]of[[(v+g)/2,1],[(g+h)/2,-1]]){let c1=($2,L2)=>U1(n1+L2,C+A1*$2,0.18),F1=I8("#afd6d9");X1(B,c1(-1.9,-0.18),c1(-1.9,0.18),c1(0.3,0.18),c1(0.3,-0.18),F1),I1(B,c1(0.3,-0.72),c1(0.3,0.72),c1(2,0),F1)}}function r2(E){let C=Q.openings.find(([h,H1])=>E>=h&&E<=H1),[v,g]=C?[C[0]-20,C[1]+20]:[E-12,E+12];return[N2(a,g)[2]-N2(a,v)[2],g-v]}for(let E of Q.markings)if(E.type==="crosswalk"){let C=E.points.reduce((v,g)=>v+g[1],0)/E.points.length;Z1(E.points,E.depth,r2(C))}else if(E.type==="arrow")G1(g0(E),H3,0.16);else C1(E.type,s(E.points,1.4));let p2={profile:s,atDistance:j1,flat:U1,crossing:Z1,polygon:G1,link:(E,C,v,g)=>W1(X,s(E,1.8),0,C,v,0.068,g),stroke:(E,C)=>C1(E,s(C,1.4)),beam:(E,C,v,g)=>M1(X,E,C,v,g),quad:(E,C,v,g,h)=>X1(X,E,C,v,g,I8(h)),band:(E,C,v,g,h,H1,q1)=>{let i=Math.max(1,Math.ceil(Math.max(Math.hypot(C[0]-E[0],C[1]-E[1]),Math.hypot(v[0]-g[0],v[1]-g[1]))/2)),B1=(S1,o1,n1)=>U1(S1[0]+(o1[0]-S1[0])*n1/i,S1[1]+(o1[1]-S1[1])*n1/i,H1);for(let S1=0;S1<i;S1++)X1(X,B1(E,C,S1),B1(E,C,S1+1),B1(g,v,S1+1),B1(g,v,S1),I8(h),q1)},guideArrow:(E,C)=>{let v=g0({center:E,direction:C,length:3.6,movement:"through"}),g=R2.ShapeUtils.triangulateShape(v.map(([h,H1])=>new R2.Vector2(h,H1)),[]);for(let h of g)I1(B,...h.map((H1)=>U1(...v[H1],0.18)),I8("#afd6d9"))}},K2=(E)=>E.reduce((C,v,g)=>g?C+Math.hypot(v[0]-E[g-1][0],v[1]-E[g-1][1]):0,0);I7(U.citySections.map((E)=>({...E,links:E.links.filter((C)=>C.kind!=="cycleway"||K2(C.points)>=12)})),p2),_7(U.campusStreets,p2);function Q2(E,C){return U.citySections.some((v)=>{let[g,h]=v.axis==="x"?[E,C]:[C,E];if(g<v.sections[0][0]||g>v.sections.at(-1)[0])return!1;let[,H1,,,q1]=N2(v.sections,g);return h>=H1-1&&h<=q1+1&&v.crossingStations.some((i)=>Math.abs(i-g)<9)})}function k1(E,C){return U.citySections.some((v)=>{let[g,h]=v.axis==="x"?[E,C]:[C,E];if(g<v.sections[0][0]||g>v.sections.at(-1)[0])return!1;let[,H1,,,q1]=N2(v.sections,g);return h>=H1-6&&h<=q1+6})}let _2=Q.markings.filter((E)=>E.type==="crosswalk").map((E)=>{let C=E.points.reduce((v,g)=>v+g[1],0)/E.points.length;return x0(E.points,r2(C))}),V2=(E,C)=>_2.some(([v,g])=>{let h=g[0]-v[0],H1=g[1]-v[1],q1=Math.max(0,Math.min(1,((E-v[0])*h+(C-v[1])*H1)/(h*h+H1*H1)));return Math.hypot(v[0]+h*q1-E,v[1]+H1*q1-C)<5});for(let{p:E,axis:C,width:v,marked:g}of U.crossings){let[h,H1]=E,[q1,i]=C,B1=-i,S1=q1;if(E2(h,H1)||V2(h,H1)||Q2(h,H1)||g==="location only"&&k1(h,H1))continue;Z1([[h-B1*v/2,H1-S1*v/2],[h+B1*v/2,H1+S1*v/2]],3.3)}for(let E of U.imagePaint.filter((C)=>!E2(...C.points[0])))W1(X,s(E.points),0,E.width,E.color,0.121);for(let[,E]of U.curbs){let C=s(E,1);for(let v=1;v<C.length;v++){let g=C[v-1],h=C[v];M1(X,[g.x,_(g.x,g.z)+0.12,g.z],[h.x,_(h.x,h.z)+0.12,h.z],0.145,"#bab6a6")}}let Y=[];for(let{p:E,axis:C,width:v}of U.signals){if(Y.some((S1)=>Math.hypot(S1[0]-E[0],S1[1]-E[1])<9))continue;Y.push(E);let[g,h]=C,H1=E[1]+g*(v/2+0.8),q1=E[0]-h*(v/2+0.8);if(E2(...E)){let[,S1,,o1]=N2(a,H1);q1=h>0?S1-0.7:o1+0.7}let i=_(q1,H1);M1(X,[q1,i,H1],[q1,i+4.5,H1],0.14,O7);let B1=[q1+h*2.8,i+4.35,H1-g*2.8];M1(X,[q1,i+4.35,H1],B1,0.13,O7),M1(X,[B1[0],B1[1]-0.72,B1[2]],B1,0.3,"#404845");for(let S1=0;S1<3;S1++){let o1=[B1[0]-g*0.17,B1[1]-0.13-0.23*S1,B1[2]-h*0.17];M1(X,o1,[o1[0]-g*0.05,o1[1],o1[2]-h*0.05],0.13,["#ad7465","#a79764","#688b75"][S1])}}let F=N,b={walk:I8("#8f928e"),fascia:I8("#bec1c0"),soffit:I8("#959a9a"),panel:I8("#c9cbc8"),inner:I8("#b3b5b2"),rail:"#7d878b",pier:"#c2bfb7",tread:I8("#aaa79e"),riser:I8("#8e8b83")},Y1=0.9,$1=1.15,L1=(E,C,v)=>[E[0]+C[0]*v,E[1]+C[1]*v],d=(E,C)=>{let v=C[0]-E[0],g=C[1]-E[1],h=Math.hypot(v,g)||1;return[v/h,g/h]},m=(E,C)=>[E[0],C,E[1]];function f1(E,C,v,g,h){let H1=[h[0]*0.08,h[1]*0.08],i=[E[0]-H1[0],E[1]-H1[1]],B1=[C[0]-H1[0],C[1]-H1[1]],S1=[E[0]+H1[0],E[1]+H1[1]],o1=[C[0]+H1[0],C[1]+H1[1]];X1(X,m(S1,v-Y1*0.5),m(o1,g-Y1*0.5),m(o1,g+0.3),m(S1,v+0.3),b.panel),X1(X,m(i,v),m(B1,g),m(B1,g+0.3),m(i,v+0.3),b.inner),X1(X,m(S1,v+0.3),m(o1,g+0.3),m(B1,g+0.3),m(i,v+0.3),b.panel);let n1=Math.hypot(C[0]-E[0],C[1]-E[1]),A1=Math.max(1,Math.round(n1/1.5));for(let c1=0;c1<=A1;c1++){let F1=c1/A1,$2=v+(g-v)*F1,L2=E[0]+(C[0]-E[0])*F1,A2=E[1]+(C[1]-E[1])*F1;M1(X,[L2,$2+0.3,A2],[L2,$2+$1,A2],0.06,b.rail)}for(let c1 of[0.7,$1])M1(X,[E[0],v+c1,E[1]],[C[0],g+c1,C[1]],c1===$1?0.07:0.045,b.rail)}function H2(E,C,v,g,h,H1=[!0,!0],q1=Y1){let i=d(E,C),B1=[-i[1],i[0]],S1=h/2,o1=[E[0]+B1[0]*S1,E[1]+B1[1]*S1],n1=[E[0]-B1[0]*S1,E[1]-B1[1]*S1],A1=[C[0]+B1[0]*S1,C[1]+B1[1]*S1],c1=[C[0]-B1[0]*S1,C[1]-B1[1]*S1];X1(X,m(o1,v),m(A1,g),m(c1,g),m(n1,v),b.walk),X1(X,m(o1,v-q1),m(A1,g-q1),m(c1,g-q1),m(n1,v-q1),b.soffit);for(let[F1,$2]of[[o1,A1],[n1,c1]])X1(X,m(F1,v),m($2,g),m($2,g-q1),m(F1,v-q1),b.fascia);if(H1[0])f1(o1,A1,v,g,B1);if(H1[1])f1(n1,c1,v,g,[-B1[0],-B1[1]])}function d1(E,C,v,g,h=Y1){let H1=[-C[1],C[0]],q1=g/2,i=[E[0]+H1[0]*q1,E[1]+H1[1]*q1],B1=[E[0]-H1[0]*q1,E[1]-H1[1]*q1];return X1(X,m(i,v),m(B1,v),m(B1,v-h),m(i,v-h),b.fascia),[i,B1]}function T1(E,C,v=0.7){let g=F(E[0],E[1]);if(C-g<0.3)return;M1(X,[E[0],g,E[1]],[E[0],C,E[1]],v,b.pier)}for(let E of n?.bridges||[]){let C=E.width,v=-1/0;for(let i of E.decks)for(let B1=1;B1<i.length;B1++)for(let S1=0;S1<=1;S1+=0.05){let o1=i[B1-1][0]+(i[B1][0]-i[B1-1][0])*S1,n1=i[B1-1][1]+(i[B1][1]-i[B1-1][1])*S1;v=Math.max(v,F(o1,n1))}let g=v+5+Y1,h=(i)=>i[0].toFixed(1)+","+i[1].toFixed(1),H1=new Map;for(let i of E.flights){if(!H1.has(h(i.at)))H1.set(h(i.at),[]);H1.get(h(i.at)).push(i)}let q1=new Map;for(let i of E.decks)for(let B1 of[i[0],i.at(-1)])q1.set(h(B1),(q1.get(h(B1))||0)+1);for(let i of E.decks)for(let B1=1;B1<i.length;B1++){let S1=i[B1-1],o1=i[B1],n1=d(S1,o1),A1=[-n1[1],n1[0]],c1=[!1,!1];for(let[F1,$2,L2]of[[S1,-1,!0],[o1,1,!1]]){if(L2?B1!==1:B1!==i.length-1)continue;let A2=H1.get(h(F1))||[],P2=q1.get(h(F1))>1,w2=A2.length?Math.max(...A2.map((M2)=>M2.width))+0.3:P2?C/2:0.4,O2=L1(F1,n1,$2*w2);if(H2(L2?O2:F1,L2?F1:O2,g,g,C,[!A2.some((M2)=>M2.dir[0]*A1[0]+M2.dir[1]*A1[1]>0.5),!A2.some((M2)=>M2.dir[0]*A1[0]+M2.dir[1]*A1[1]<-0.5)]),!P2){let[M2,t2]=d1(O2,n1,g,C);if(!A2.some((y2)=>y2.dir[0]*n1[0]*$2+y2.dir[1]*n1[1]*$2>0.5))f1(M2,t2,g,g,[n1[0]*$2,n1[1]*$2])}let S2=F(F1[0],F1[1]);M1(X,[F1[0]-A1[0]*C*0.25,S2,F1[1]-A1[1]*C*0.25],[F1[0]-A1[0]*C*0.25,g-Y1,F1[1]-A1[1]*C*0.25],0.8,b.pier),M1(X,[F1[0]+A1[0]*C*0.25,S2,F1[1]+A1[1]*C*0.25],[F1[0]+A1[0]*C*0.25,g-Y1,F1[1]+A1[1]*C*0.25],0.8,b.pier),M1(X,[F1[0]-A1[0]*C*0.42,g-Y1-0.35,F1[1]-A1[1]*C*0.42],[F1[0]+A1[0]*C*0.42,g-Y1-0.35,F1[1]+A1[1]*C*0.42],0.7,b.pier)}if(H2(S1,o1,g,g,C),B1<i.length-1){let F1=C/2,$2=o1,L2=[[-F1,-F1],[F1,-F1],[F1,F1],[-F1,F1]].map(([A2,P2])=>[$2[0]+n1[0]*A2+A1[0]*P2,$2[1]+n1[1]*A2+A1[1]*P2]);X1(X,...L2.map((A2)=>m(A2,g+0.004)),b.walk),X1(X,...L2.map((A2)=>m(A2,g-Y1)),b.soffit)}}for(let i of E.flights){let{dir:B1,width:S1}=i,o1=E.decks.find((j2)=>h(j2[0])===h(i.at)||h(j2.at(-1))===h(i.at)),n1=o1?h(o1[0])===h(i.at)?d(o1[1],o1[0]):d(o1.at(-2),o1.at(-1)):B1,c1=Math.abs(B1[0]*-n1[1]+B1[1]*n1[0])>0.5?L1(L1(i.at,n1,S1/2+0.15),B1,C/2):L1(i.at,B1,S1+0.3),F1=L1(c1,B1,14),$2=g-F(F1[0],F1[1]),L2=Math.max(4,Math.round($2/0.155)),A2=$2/L2,P2=0.3,w2=Math.floor(L2/2),O2=1.6,S2=(j2)=>j2*P2+(j2>w2?O2-P2:0),M2=[-B1[1],B1[0]],t2=S1/2,y2=(j2,s2,Z8)=>[c1[0]+B1[0]*j2+M2[0]*t2*Z8,s2,c1[1]+B1[1]*j2+M2[1]*t2*Z8];for(let j2=0;j2<L2;j2++){let s2=g-(j2+1)*A2,Z8=S2(j2),f8=j2===w2-1?S2(j2)+O2:S2(j2)+P2;X1(X,y2(Z8,s2+A2,-1),y2(Z8,s2+A2,1),y2(Z8,s2,1),y2(Z8,s2,-1),b.riser),X1(X,y2(Z8,s2,-1),y2(Z8,s2,1),y2(f8,s2,1),y2(f8,s2,-1),b.tread)}let q2=S2(L2-1)+P2;for(let j2 of[-1,1]){let s2=[c1[0]+M2[0]*t2*j2,c1[1]+M2[1]*t2*j2],Z8=[s2[0]+B1[0]*q2,s2[1]+B1[1]*q2];X1(X,m(s2,g),m(Z8,g-$2+A2),m(Z8,g-$2-0.35),m(s2,g-0.75),b.fascia),f1(s2,Z8,g,g-$2+A2,[M2[0]*j2,M2[1]*j2])}X1(X,y2(0,g-0.75,-1),y2(0,g-0.75,1),y2(q2,g-$2-0.35,1),y2(q2,g-$2-0.35,-1),b.soffit);let A8=L1(c1,B1,S2(w2)+O2/2);T1(A8,g-$2/2-0.3,0.5)}for(let i of E.ramps){let{points:B1,width:S1}=i,o1=[0];for(let F1=1;F1<B1.length;F1++)o1.push(o1[F1-1]+Math.hypot(B1[F1][0]-B1[F1-1][0],B1[F1][1]-B1[F1-1][1]));let n1=F(...B1.at(-1))+0.05,A1=o1.at(-1),c1=(F1)=>g+(n1-g)*F1/A1;for(let F1=1;F1<B1.length;F1++){let $2=B1[F1-1],L2=B1[F1],A2=c1(o1[F1-1]),P2=c1(o1[F1]),w2=Math.max(0.45,Math.min(Y1,Math.min(A2,P2)-F(...L2)));if(H2($2,L2,A2,P2,S1,[!0,!0],Math.min(A2,P2)-Math.max(F(...$2),F(...L2))<1.6?Math.max(A2,P2)-Math.min(F(...$2),F(...L2)):w2),F1<B1.length-1){let O2=d($2,L2),S2=L2,M2=S1/2,t2=[[S2[0]-O2[0]*M2-O2[1]*M2,S2[1]-O2[1]*M2+O2[0]*M2],[S2[0]+O2[0]*M2-O2[1]*M2,S2[1]+O2[1]*M2+O2[0]*M2],[S2[0]+O2[0]*M2+O2[1]*M2,S2[1]+O2[1]*M2-O2[0]*M2],[S2[0]-O2[0]*M2+O2[1]*M2,S2[1]-O2[1]*M2-O2[0]*M2]];X1(X,...t2.map((y2)=>m(y2,P2+0.005)),b.walk)}}for(let F1 of i.columns||[]){let $2=0,L2=1/0;for(let w2=0;w2<B1.length;w2++){let O2=Math.hypot(B1[w2][0]-F1[0],B1[w2][1]-F1[1]);if(O2<L2)L2=O2,$2=w2}let A2=0,P2=1/0;for(let w2=1;w2<B1.length;w2++){let O2=B1[w2-1],S2=B1[w2],M2=S2[0]-O2[0],t2=S2[1]-O2[1],y2=Math.hypot(M2,t2)||1,q2=Math.max(0,Math.min(1,((F1[0]-O2[0])*M2+(F1[1]-O2[1])*t2)/(y2*y2))),A8=Math.hypot(O2[0]+M2*q2-F1[0],O2[1]+t2*q2-F1[1]);if(A8<P2)P2=A8,A2=o1[w2-1]+y2*q2}if(c1(A2)-F(F1[0],F1[1])>1.8)T1(F1,c1(A2)-Y1,0.55)}}}for(let[E,C]of U.sportsPaint)W1(O,s(C,1.65),0,E,H3,0.082);for(let[E,C,v,g]of U.goals){let h=_((E[0]+C[0])/2,(E[1]+C[1])/2)+0.055,H1=(q1,i,B1=0)=>[q1[0]-v[0]*B1,h+i,q1[1]-v[1]*B1];for(let q1 of[E,C])M1(O,H1(q1,0),H1(q1,g),0.1,H3),M1(O,H1(q1,g),H1(q1,g*0.77,1.1),0.07,H3),M1(O,H1(q1,g*0.77,1.1),H1(q1,0,1.5),0.07,H3);M1(O,H1(E,g),H1(C,g),0.1,H3),M1(O,H1(E,g*0.77,1.1),H1(C,g*0.77,1.1),0.07,H3)}let b2=new Map;for(let E of M.values()){if(!b2.has(E.group))b2.set(E.group,[]);b2.get(E.group).push({position:E.p,tint:E.c,surface:E.k,...E.group===O?{across:E.a}:{}})}for(let[E,C]of b2)e.push(E===O?p3(E,W2,C,{position:3,tint:3,surface:1,across:3}):p3(E,m1,C,{position:3,tint:3,surface:1}));O.traverse((E)=>{if(E.isMesh)E.onBeforeRender=t1});for(let E of e)E.setWide(N1);for(let E of[X,O])E.traverse((C)=>{if(C.isMesh)C.renderOrder=e3});M.clear(),K()}return p}import*as z3 from"three";function L7($,J,K,N,U,Q,H,V=[]){let W=window.CAMPUS,G=[],_=new z3.Vector3,X=null;function O(u){if(!H||u.button>0)return;X={id:u.currentTarget.dataset.id,x:u.clientX,y:u.clientY,pointer:u.pointerId},H.dispatchEvent(new PointerEvent("pointerdown",u)),u.preventDefault()}addEventListener("pointerup",(u)=>{if(!X||u.pointerId!==X.pointer)return;let{id:V1,x:x1,y:P1}=X;if(X=null,V1&&Math.hypot(u.clientX-x1,u.clientY-P1)<6)setTimeout(()=>U(V1))},!0),addEventListener("pointercancel",()=>{X=null});let B=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function M(u){let V1=J.get(u.id);if(V1){let P1=u.campus==="thu"&&u.point;return new z3.Vector3(P1?P1[0]:V1.origin[0],V1.bounds[4]+1.3,P1?P1[1]:V1.origin[2])}let x1=u.point;if(!x1){let P1=(u.x-W.screenOrigin[0])/2.1213203436,m1=(u.y-W.screenOrigin[1])/1.0606601718;x1=[(P1+m1)/2,(m1-P1)/2]}return new z3.Vector3(x1[0],N.height(...x1)+0.5,x1[1])}let z={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},P=Object.fromEntries(Object.entries(z).filter(([,u])=>u)),S=new Map;for(let u of $.values()){let V1=M(u);if(!Number.isFinite(V1.x)||!Number.isFinite(V1.z))continue;let x1=B.indexOf(u.district);S.set(u.id,{id:u.id,name:u.name,short:P[u.id],district:u.district,pt:V1,rank:K.has(u.id)||u.major?-1:x1<0?6:x1,known:!u.unlisted&&!["未命名","待核","未核名","地图单体"].some((P1)=>u.name.includes(P1)),source:u.source,title:[u.name,...u.aliases||[]].join(" · ")})}let I=new Map,L=new Map,T=(u,V1)=>Math.floor(u/30)+","+Math.floor(V1/30);for(let u of S.values()){let V1=T(u.pt.x,u.pt.z);if(!L.has(V1))L.set(V1,[]);L.get(V1).push(u)}for(let u of S.values()){let V1=Math.floor(u.pt.x/30),x1=Math.floor(u.pt.z/30);for(let P1=-1;P1<=1;P1++)for(let m1=-1;m1<=1;m1++)for(let W2 of L.get(V1+P1+","+(x1+m1))||[]){if(W2===u||u.name.length<2||W2.name.length<2||!(u.name.includes(W2.name)||W2.name.includes(u.name)))continue;if((u.pt.x-W2.pt.x)**2+(u.pt.z-W2.pt.z)**2>900)continue;if(!I.has(u.id))I.set(u.id,[]);I.get(u.id).push(W2.id)}}let q=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],A=[...S.values()].sort((u,V1)=>u.rank-V1.rank),k=q.map(([u,V1])=>S.has(u)?{...S.get(u),name:V1||S.get(u).name,priority:!0}:null).filter(Boolean),c=new Set(k.map((u)=>u.id)),f=A.filter((u)=>$.get(u.id)?.major&&!c.has(u.id)),e=420,N1={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},Q1=[...S.values()].filter((u)=>u.known&&((u.id in z)||(u.district in N1))&&!c.has(u.id)&&u.name.length>=2&&u.name.length<=12).map((u)=>({...u,weight:u.id in z?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(u.name)?0.8:N1[u.district]})),p=N.info.labels.map(([u,V1,x1])=>({pt:new z3.Vector3(u,x1-N.info.datum+0.12,V1),n:x1,name:x1+" m"})),w=N.info.laser.map(([u,V1,x1,P1,m1,W2,t1])=>({pt:new z3.Vector3(u,N.height(u,V1)+0.3,V1),name:x1.toFixed(2)+" m · "+P1,title:m1+" · "+W2+" · "+t1})),x=new Map,t=4,n=[],I1=0;function U1(u){let V1=performance.now();if(V1-I1<300)return;I1=V1;let x1=u.getBoundingClientRect();n=[];for(let P1 of V){let m1=P1.getBoundingClientRect();if(m1.width&&m1.height&&!P1.closest("[hidden]"))n.push([m1.left-x1.left,m1.top-x1.top,m1.right-x1.left,m1.bottom-x1.top])}}function X1(u,V1,x1,P1,m1,W2){let t1=u-x1/2-t,s=u+x1/2+t,r=V1-P1-2,E1=V1+2;if(t1<0||s>m1||r<0)return!1;return!n.some(([W1,M1,y1,J2])=>t1<y1&&s>W1&&r<J2&&E1>M1)}function b1(u,V1,x1,P1,m1){U1(V1);let{clientWidth:W2,clientHeight:t1}=V1,s=m1.density==="major",r=[],E1=new Set,W1=new Set,M1=0,y1=W2<600,J2=W2<600?12:28,s1=W2<600?42:55;function U2(a,g1,B2=!1){if(!a)return;if(_.copy(a.pt),m1.flat&&g1==="name")_.y=N.height(_.x,_.z)+0.5;if(_.project(u),_.z<-1||_.z>1||Math.abs(_.x)>1||_.y<-1||!B2&&_.y>1)return;let Z2=g1==="minor";if(Z2)g1="name";let E2=Z2?y1?10:12:g1==="name"?y1?10.5:13:g1==="zone"?12:6.5,N2=g1==="name"?B2?18:6:16,X2=(_.x+1)*W2/2,k2=B2?Math.max(40,(1-_.y)*t1/2):(1-_.y)*t1/2,r2=(a.name.length*E2+N2)/2,p2=g1==="name"?"marker"+(a.id===P1?" selected":Z2?" minor":""):"height-label "+g1,K2=p2+(innerWidth>730?"|w|":"|n|")+a.name,Q2=x.get(K2),k1=Q2?Q2[0]/2+t:r2;if(X2<k1||X2>W2-k1||k2<(Q2?Q2[1]+2:23)||k2<23||k2>t1-8||Q2&&!X1(X2,k2,Q2[0],Q2[1],W2,t1))return;if(!B2&&s&&g1==="name"&&(k2<Math.min(80,t1*0.16)||k2>t1-Math.min(95,t1*0.12)))return;let _2=Z2?6:s?J2:4,V2=Z2?26:s?s1:25;if(!B2&&(E1.has(a.name)||I.get(a.id)?.some(($1)=>W1.has($1))||r.some(([$1,L1,d])=>Math.abs($1-X2)<d+r2+_2&&Math.abs(L1-k2)<V2)))return;let Y=G[M1];if(!Y)Y=document.createElement("button"),Y.type="button",Y.onpointerdown=O,Y.onclick=($1)=>{if((!H||$1.detail===0)&&Y.dataset.id)U(Y.dataset.id)},G.push(Y),Q.append(Y);if(M1++,Y.hidden)Y.hidden=!1;if(Y.className!==p2)Y.className=p2;if(Y.textContent!==a.name)Y.textContent=a.name;if(!Q2){let $1=[Y.offsetWidth,Y.offsetHeight];if($1[0]>0){if(x.set(K2,$1),!X1(X2,k2,$1[0],$1[1],W2,t1)){Y.hidden=!0,M1--;return}}}let F=a.title||a.name,b=a.id||"",Y1=g1==="name"?0:-1;if(Y.title!==F)Y.title=F;if(Y.dataset.id!==b)Y.dataset.id=b;if(Y.tabIndex!==Y1)Y.tabIndex=Y1;if(Y.style.translate=Math.round(X2)+"px "+Math.round(k2)+"px",r.push([X2,k2,r2]),g1==="name"){if(E1.add(a.name),a.id)W1.add(a.id)}}let e1=m1.density!=="none";if(e1&&m1.zones)for(let a of m1.zones)U2(a,"zone");if(e1){let a=S.get(P1),g1=m1.focusPin?.id===P1?m1.focusPin.pt:null,B2=a&&m1.top?.(P1);U2(a&&g1?{...a,pt:g1}:a&&B2>a.pt.y-1.3?{...a,pt:a.pt.clone().setY(B2+1.3)}:a,"name",!0)}if(m1.laser)for(let a of w)U2(a,"laser");if(m1.contours){for(let a of p)if(a.n%m1.interval===0)U2(a,"contour")}let j1=J.get(P1)?.bounds||$.get(P1)?.bounds,C1=j1?(a)=>a.x>j1[0]-4&&a.x<j1[3]+4&&a.z>j1[2]-4&&a.z<j1[5]+4:()=>!1,Z1=A;if(m1.density==="major"){for(let a of f)_.copy(a.pt).project(u),a.distance=_.x**2+_.y**2;Z1=[...k,...f.sort((a,g1)=>a.distance-g1.distance)]}let G1=Math.max(4,Math.min(10,Math.round(W2*t1/60000)+1));if(e1)for(let a of Z1){if(m1.density==="major"&&E1.size>=G1)break;if(!a.known||a.id===P1||C1(a.pt)||!a.priority&&(x1>680&&a.rank>4||x1>350&&a.rank>7))continue;U2(a,"name")}if(e1&&m1.density==="major"&&x1<e){let a=x1*1.3,g1=m1.center?.x??0,B2=m1.center?.z??0,Z2=[];for(let X2 of Q1){if(x1>260&&X2.weight>0.3||Math.abs(X2.pt.x-g1)>a||Math.abs(X2.pt.z-B2)>a||W1.has(X2.id)||X2.id===P1||C1(X2.pt))continue;if(_.copy(X2.pt).project(u),Math.abs(_.x)>0.92||Math.abs(_.y)>0.92)continue;Z2.push([X2.weight+Math.hypot(_.x,_.y*0.8),X2])}Z2.sort((X2,k2)=>X2[0]-k2[0]);let E2=W2<600?5:9,N2=0;for(let[,X2]of Z2){if(N2>=E2)break;let k2=M1;if(U2(X2.short?{...X2,name:X2.short}:X2,"minor"),M1>k2)N2++}}for(let a=M1;a<G.length;a++)if(!G[a].hidden)G[a].hidden=!0}return{render:b1,anchor:M}}import{Controls as J4,MOUSE as w3,Quaternion as P7,Spherical as A7,TOUCH as k3,Vector2 as c8,Vector3 as e8,Plane as Z4,Ray as X4,MathUtils as K4}from"three";var C7={type:"change"},h0={type:"start"},T7={type:"end"},K0=new X4,q7=new Z4,Q4=Math.cos(70*K4.DEG2RAD),U8=new e8,z8=2*Math.PI,e2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},y0=0.000001;class u0 extends J4{constructor($,J=null){super($,J);if(this.state=e2.NONE,this.enabled=!0,this.target=new e8,this.cursor=new e8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:w3.ROTATE,MIDDLE:w3.DOLLY,RIGHT:w3.PAN},this.touches={ONE:k3.ROTATE,TWO:k3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new e8,this._lastQuaternion=new P7,this._lastTargetPosition=new e8,this._quat=new P7().setFromUnitVectors($.up,new e8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new A7,this._sphericalDelta=new A7,this._scale=1,this._panOffset=new e8,this._rotateStart=new c8,this._rotateEnd=new c8,this._rotateDelta=new c8,this._panStart=new c8,this._panEnd=new c8,this._panDelta=new c8,this._dollyStart=new c8,this._dollyEnd=new c8,this._dollyDelta=new c8,this._dollyDirection=new e8,this._mouse=new c8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=V4.bind(this),this._onPointerDown=Y4.bind(this),this._onPointerUp=H4.bind(this),this._onContextMenu=D4.bind(this),this._onMouseWheel=W4.bind(this),this._onKeyDown=M4.bind(this),this._onTouchStart=U4.bind(this),this._onTouchMove=G4.bind(this),this._onMouseDown=B4.bind(this),this._onMouseMove=N4.bind(this),this._interceptControlDown=I4.bind(this),this._interceptControlUp=_4.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(C7),this.update(),this.state=e2.NONE}update($=null){let J=this.object.position;if(U8.copy(J).sub(this.target),U8.applyQuaternion(this._quat),this._spherical.setFromVector3(U8),this.autoRotate&&this.state===e2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let K=this.minAzimuthAngle,N=this.maxAzimuthAngle;if(isFinite(K)&&isFinite(N)){if(K<-Math.PI)K+=z8;else if(K>Math.PI)K-=z8;if(N<-Math.PI)N+=z8;else if(N>Math.PI)N-=z8;if(K<=N)this._spherical.theta=Math.max(K,Math.min(N,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(K+N)/2?Math.max(K,this._spherical.theta):Math.min(N,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let U=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Q=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),U=Q!=this._spherical.radius}if(U8.setFromSpherical(this._spherical),U8.applyQuaternion(this._quatInverse),J.copy(this.target).add(U8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Q=null;if(this.object.isPerspectiveCamera){let H=U8.length();Q=this._clampDistance(H*this._scale);let V=H-Q;this.object.position.addScaledVector(this._dollyDirection,V),this.object.updateMatrixWorld(),U=!!V}else if(this.object.isOrthographicCamera){let H=new e8(this._mouse.x,this._mouse.y,0);H.unproject(this.object);let V=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),U=V!==this.object.zoom;let W=new e8(this._mouse.x,this._mouse.y,0);W.unproject(this.object),this.object.position.sub(W).add(H),this.object.updateMatrixWorld(),Q=U8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Q!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Q).add(this.object.position);else if(K0.origin.copy(this.object.position),K0.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(K0.direction))<Q4)this.object.lookAt(this.target);else q7.setFromNormalAndCoplanarPoint(this.object.up,this.target),K0.intersectPlane(q7,this.target)}else if(this.object.isOrthographicCamera){let Q=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Q!==this.object.zoom)this.object.updateProjectionMatrix(),U=!0}if(this._scale=1,this._performCursorZoom=!1,U||this._lastPosition.distanceToSquared(this.object.position)>y0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>y0||this._lastTargetPosition.distanceToSquared(this.target)>y0)return this.dispatchEvent(C7),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return z8/60*this.autoRotateSpeed*$;else return z8/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){U8.setFromMatrixColumn(J,0),U8.multiplyScalar(-$),this._panOffset.add(U8)}_panUp($,J){if(this.screenSpacePanning===!0)U8.setFromMatrixColumn(J,1);else U8.setFromMatrixColumn(J,0),U8.crossVectors(this.object.up,U8);U8.multiplyScalar($),this._panOffset.add(U8)}_pan($,J){let K=this.domElement;if(this.object.isPerspectiveCamera){let N=this.object.position;U8.copy(N).sub(this.target);let U=U8.length();U*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*U/K.clientHeight,this.object.matrix),this._panUp(2*J*U/K.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/K.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/K.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let K=this.domElement.getBoundingClientRect(),N=$-K.left,U=J-K.top,Q=K.width,H=K.height;this._mouse.x=N/Q*2-1,this._mouse.y=-(U/H)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(z8*this._rotateDelta.x/J.clientHeight),this._rotateUp(z8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),K=0.5*($.pageX+J.x),N=0.5*($.pageY+J.y);this._rotateStart.set(K,N)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),K=0.5*($.pageX+J.x),N=0.5*($.pageY+J.y);this._panStart.set(K,N)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),K=$.pageX-J.x,N=$.pageY-J.y,U=Math.sqrt(K*K+N*N);this._dollyStart.set(0,U)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let K=this._getSecondPointerPosition($),N=0.5*($.pageX+K.x),U=0.5*($.pageY+K.y);this._rotateEnd.set(N,U)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(z8*this._rotateDelta.x/J.clientHeight),this._rotateUp(z8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),K=0.5*($.pageX+J.x),N=0.5*($.pageY+J.y);this._panEnd.set(K,N)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),K=$.pageX-J.x,N=$.pageY-J.y,U=Math.sqrt(K*K+N*N);this._dollyEnd.set(0,U),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Q=($.pageX+J.x)*0.5,H=($.pageY+J.y)*0.5;this._updateZoomParameters(Q,H)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new c8,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,K={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:K.deltaY*=16;break;case 2:K.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)K.deltaY*=10;return K}}function Y4($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function V4($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function H4($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(T7),this.state=e2.NONE;break;case 1:let J=this._pointers[0],K=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:K.x,pageY:K.y});break}}function B4($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case w3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=e2.DOLLY;break;case w3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=e2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=e2.ROTATE}break;case w3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=e2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=e2.PAN}break;default:this.state=e2.NONE}if(this.state!==e2.NONE)this.dispatchEvent(h0)}function N4($){switch(this.state){case e2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case e2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case e2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function W4($){if(this.enabled===!1||this.enableZoom===!1||this.state!==e2.NONE)return;$.preventDefault(),this.dispatchEvent(h0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(T7)}function M4($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function U4($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case k3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=e2.TOUCH_ROTATE;break;case k3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=e2.TOUCH_PAN;break;default:this.state=e2.NONE}break;case 2:switch(this.touches.TWO){case k3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=e2.TOUCH_DOLLY_PAN;break;case k3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=e2.TOUCH_DOLLY_ROTATE;break;default:this.state=e2.NONE}break;default:this.state=e2.NONE}if(this.state!==e2.NONE)this.dispatchEvent(h0)}function G4($){switch(this._trackPointer($),this.state){case e2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case e2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case e2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case e2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=e2.NONE}}function D4($){if(this.enabled===!1)return;$.preventDefault()}function I4($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function _4($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as R1 from"three";import*as F8 from"three";function R7($,J,K,N,U){let Q=!1,H=null,V=0,W=new F8.Box3;for(let G of J.models)if(G.signs)W.expandByPoint(new F8.Vector3(...G.bounds.slice(0,3))),W.expandByPoint(new F8.Vector3(...G.bounds.slice(3)));return function(_){let X=J.signTexture;if(!X||H||Q||Date.now()<V||!_.intersectsBox(W))return;Q=!0,M8(K+X.file+"?v="+J.geometryRevision,{priority:"low"}).then((O)=>{O.anisotropy=8;let B=[],M=[],z=[];for(let I of J.models){let L=I.signs;if(!L)continue;for(let T=0;T<L.length;T+=5){for(let q=0;q<3;q++)B.push(I.origin[q]+L[T+q]/64);M.push(L[T+3]/(16*X.size[0]),L[T+4]/(16*X.size[1]))}}for(let I=0;I<B.length/9;I++){let L=(X1)=>B.slice(I*9+X1*3,I*9+X1*3+3),T=(X1)=>M.slice(I*6+X1*2,I*6+X1*2+2),[q,A,k]=[L(0),L(1),L(2)],[c,f,e]=[T(0),T(1),T(2)],N1=[0,1,2].map((X1)=>A[X1]-q[X1]),Q1=[0,1,2].map((X1)=>k[X1]-q[X1]),p=[f[0]-c[0],f[1]-c[1]],w=[e[0]-c[0],e[1]-c[1]],x=p[0]*w[1]-p[1]*w[0]||0.000000000001,t=[0,1,2].map((X1)=>(N1[X1]*w[1]-Q1[X1]*p[1])/x),n=[0,1,2].map((X1)=>(Q1[X1]*p[0]-N1[X1]*w[0])/x),I1=[-(t[1]*n[2]-t[2]*n[1]),-(t[2]*n[0]-t[0]*n[2]),-(t[0]*n[1]-t[1]*n[0])],U1=Math.hypot(...I1)||1;for(let X1=0;X1<3;X1++)z.push(I1[0]/U1,I1[1]/U1,I1[2]/U1)}let P=new F8.BufferGeometry;P.setAttribute("position",new F8.Float32BufferAttribute(B,3)),P.setAttribute("uv",new F8.Float32BufferAttribute(M,2)),P.setAttribute("facing",new F8.Float32BufferAttribute(z,3));let S=new F8.ShaderMaterial({uniforms:{...N,lettering:{value:O}},side:F8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          attribute vec3 facing;
          varying vec2 coord; varying vec3 world; varying vec3 side;
          void main(){coord=uv;world=position;side=facing;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${H8}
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
        `});H=new F8.Mesh(P,S),a8(H,()=>{$.add(H),U()})},()=>{Q=!1,V=Date.now()+5000})}}function S7($,J,K,N,U){let Q=null,H=null,V=null,W,G=[],_=new Map;function X(M){for(let z of M)N(z)}function O(){clearTimeout(W),V?.terminate(),V=null,X(G),G=[]}function B(M){if(M!==null&&Date.now()<(_.get(M)||0))M=null;if(M===H)return;if(O(),H=M,Q)X(Q.meshes),Q=null;if(M===null)return;W=setTimeout(()=>{let z=$[M],P=z.parts,S=0;V=new Worker("orbit-worker.js");let I=()=>{_.set(M,Date.now()+30000),O(),H=null,U()};function L(){let[T,q]=P[S];V.postMessage({key:M,url:"art/3d/parts/"+z.file+"-"+T+".bin.gz"+J,roofs:!0,groups:[[{index:M,origin:z.origin,offset:0,count:q,retint:z.retint}]]})}V.onerror=I,V.onmessage=({data:T})=>{if(T.error){I();return}if(T.batch){let q=K(T.batch);q.visible=!1,G.push(q)}if(T.done&&++S===P.length){Q={index:M,meshes:G},G=[],V.terminate(),V=null;for(let q of Q.meshes)q.visible=!0;U()}else if(T.done)L()},L()},180)}return{update:B,showing:(M)=>Q?.index===M,requested:()=>H,meshes:()=>Q?.meshes||[]}}import*as u8 from"three";var j7={},p0=6,z7=14;function Q0(){return 0}function m0($){let J=(K)=>{let N=Q0(K)>0;if(N==="FACADES"in $.defines)return;if(N)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(Q8.tier),D8(J)}function O4($,J){let K=j7[J.includes("tsinghua")?"thu":"pku"]||{},N=new Float32Array($.length*p0*4);for(let[Q,H]of $.entries()){let V=K[H.id];if(!V)continue;let W=Q*p0*4,G=V.ent||[],_=G[0]||[0,0,-1,0],X=G[1]||[0,0,-1,0];N.set([H.bounds[1],V.fh,V.g,V.st],W),N.set([V.wall[0]/255,V.wall[1]/255,V.wall[2]/255,V.sty+16*(V.flat||0)],W+4),N.set([V.w[0],V.w[1],V.w[2],V.w[3]],W+8),N.set([V.frame[0]/255,V.frame[1]/255,V.frame[2]/255,V.px],W+12),N.set([V.pz,_[0],_[1],_[2]*8+_[3]],W+16);let O=V.base?(V.base[0]>>3<<10|V.base[1]>>3<<5|V.base[2]>>3)*4+(V.bs||1):0;N.set([X[0],X[1],X[2]*8+X[3],O],W+20)}let U=new u8.DataTexture(N,p0,$.length,u8.RGBAFormat,u8.FloatType);return U.needsUpdate=!0,U}function k7($,J){let K={facadeTex:{value:O4($,J)},facadeLevel:{value:Q0(Q8.tier)}};return D8((N)=>{K.facadeLevel.value=Q0(N)}),K}var w7=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,v7=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${z7}.)return f;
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
}`;function x7($,J,K){let U=(j7[K.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!U||!U.ent||Q0(Q8.tier)===0)return null;let Q=[],H=[],V=[0.8,0.79,0.76],W=[0.7,0.69,0.66];function G(X,O,B,M,z,P,S){let I=[[X,O,B],[M,O,B],[M,z,B],[X,z,B],[X,O,P],[M,O,P],[M,z,P],[X,z,P]],L=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[T,q,A,k]of L)for(let c of[T,q,A,T,A,k])Q.push(...I[c]),H.push(S[0]*255,S[1]*255,S[2]*255,z7)}for(let[X,O,B,M]of U.ent){let k=function(c,f,e,N1,Q1,p,w){let x=[X+S*c+z*e,X+S*f+z*e,X+S*f+z*N1,X+S*c+z*N1],t=[O+I*c+P*e,O+I*f+P*e,O+I*f+P*N1,O+I*c+P*N1];G(Math.min(...x),Q1,Math.min(...t),Math.max(...x),p,Math.max(...t),w)},z=B===0?1:B===1?-1:0,P=B===3?1:B===4?-1:0,S=P,I=-z,L=$.bounds[1],T=M/2+0.7,q=M>3?2.2:1.6,A=Math.min(U.g-0.25,3.05);if(k(-T,T,-0.4,q,L+A-0.22,L+A,V),M>3)k(-T+0.15,-T+0.4,q-0.35,q-0.1,L,L+A-0.22,W),k(T-0.4,T-0.15,q-0.35,q-0.1,L,L+A-0.22,W);for(let c=0;c<3;c++)k(-T+0.2-c*0.12,T-0.2+c*0.12,-0.3,0.5+(c+1)*0.32,L-0.02,L+0.38-c*0.12,W)}let _=new u8.BufferGeometry;return _.setAttribute("position",new u8.BufferAttribute(new Float32Array(Q),3)),_.setAttribute("tint",new u8.BufferAttribute(new Uint8Array(H),4,!0)),_.setAttribute("owner",new u8.BufferAttribute(new Uint16Array(Q.length/3).fill(J),1)),_.computeBoundingSphere(),_.computeBoundingBox(),_}import*as p8 from"three";function g7($,J){let K=1/0,N=1/0,U=1/0,Q=-1/0,H=-1/0,V=-1/0;for(let W=0;W<J.length;W+=3){let G=J[W],_=J[W+1],X=J[W+2];if(G<K)K=G;if(G>Q)Q=G;if(_<N)N=_;if(_>H)H=_;if(X<U)U=X;if(X>V)V=X}if(!(K<=Q)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new p8.Box3(new p8.Vector3(K,N,U),new p8.Vector3(Q,H,V)),$.boundingSphere=new p8.Sphere(new p8.Vector3((K+Q)/2,(N+H)/2,(U+V)/2),Math.hypot(Q-K,H-N,V-U)/2)}function f7($){let J=1/0,K=1/0,N=1/0,U=-1/0,Q=-1/0,H=-1/0;for(let V=0;V<$.length;V+=3){let W=$[V],G=$[V+1],_=$[V+2];if(W<J)J=W;if(W>U)U=W;if(G<K)K=G;if(G>Q)Q=G;if(_<N)N=_;if(_>H)H=_}return J<=U?new p8.Box3(new p8.Vector3(J,K,N),new p8.Vector3(U,Q,H)):new p8.Box3}import*as i1 from"three";var F4=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],E4=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],L4=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],P4=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class c0 extends Error{}var o3=null;function A4(){if(o3)return o3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};o3=class{constructor(K){this.real=K,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=o3.prototype;for(let K of L4)if(K in $)J[K]=function(...N){this.ops.push(1,K,N)};for(let K of F4)if(K in $)J[K]=function(...N){if(this.ops.push(1,K,N),this.mirror[K](...N),K==="save")this.stack.push({...this.state});else if(K==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let K of E4)if(K in $)J[K]=function(...N){return this.real[K](...N)};for(let K of P4)if(K in $)Object.defineProperty(J,K,{get(){return K in this.state?this.state[K]:this.real[K]},set(N){this.state[K]=N,this.ops.push(0,K,N)}});for(let K of Object.getOwnPropertyNames($))if(!(K in J)&&typeof Object.getOwnPropertyDescriptor($,K).value==="function")J[K]=()=>{throw new c0(K)};return o3}var Y0=null;function b7($,J,K){let N=A4();if(!Y0){let Q=document.createElement("canvas");Q.width=Q.height=1,Y0=Q.getContext("2d")}Y0.setTransform($.getTransform());let U=new N($);U.mirror=Y0;try{J(U,...K)}catch(Q){if(Q instanceof c0)return null;throw Q}return U.ops}function y7($,J,K,N){let U=K;while(U<J.length){let Q=Math.min(J.length,U+1536);for(;U<Q;U+=3)if(J[U]===0)$[J[U+1]]=J[U+2];else $[J[U+1]](...J[U+2]);if(performance.now()>=N)break}return U}function d0($){let J=0,K=new Set;return $.traverse((N)=>{if(!N.isMesh)return;let U=N.geometry,Q=N.material.uniforms?.map?.value,H=Q?.image;if(!K.has(U)){K.add(U);for(let V of[...Object.values(U.attributes),U.index])J+=V?.array.byteLength||0}if(H&&!K.has(Q))K.add(Q),J+=H.width*H.height*4*4/3}),Math.round(J)}function h7($){$.traverse((J)=>{if(J.isMesh)J.geometry.dispose(),J.material.uniforms?.map?.value?.dispose()})}function u7($,J){let K=$.reduce((U,Q)=>U+Q.bytes,0),N=[];for(let U of $.filter((Q)=>!Q.keep).sort((Q,H)=>Q.used-H.used)){if(K<=J)break;N.push(U),K-=U.bytes}return N}function p7($,J,K){$.updateMatrixWorld(!0);let N=new Map;$.traverse((Q)=>{if(Q.isMesh&&Q.geometry?.attributes.position)N.set(Q.geometry,(N.get(Q.geometry)||0)+1)});let U=0;return $.traverse((Q)=>{if(!Q.isMesh||Q.isInstancedMesh||!Q.geometry?.attributes.position)return;let H=Q.matrixWorld.elements,V=Q.geometry.attributes.position;if(Math.abs(H[1])>0.000001||Math.abs(H[9])>0.000001||Math.abs(H[4])>0.000001||Math.abs(H[6])>0.000001||!(H[5]>0))return;let W=V,G=!1;for(let _=0;_<V.count;_++){let X=V.getX(_),O=V.getY(_),B=V.getZ(_),M=H[1]*X+H[5]*O+H[9]*B+H[13];if(M>K+0.12)continue;let z=H[0]*X+H[4]*O+H[8]*B+H[12],P=H[2]*X+H[6]*O+H[10]*B+H[14],S=J(z,P);if(!(M-S>0.1))continue;if(!G){if(N.get(Q.geometry)>1)Q.geometry=Q.geometry.clone(),N.set(Q.geometry,1);W=Q.geometry.attributes.position,G=!0}W.setY(_,O+(S-0.05-M)/H[5]),U++}if(G)W.needsUpdate=!0,Q.geometry.computeBoundingBox(),Q.geometry.computeBoundingSphere()}),U}var X3=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-b9ze85wa.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-n6bx4pvm.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-yk3y4tav.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-d4qdjepy.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-bm3yrt9c.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-e6fnk0vb.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-yjwk0fda.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-e129c0sp.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-033053y3.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-bcgw8ccx.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-c83xjvbf.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-6arvmgkn.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-gpqzx8c4.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-2ef83hg8.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-4v95tf25.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-qyn8a9fb.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-m6vyyp08.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-dyxm48at.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-dyxm48at.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-dyxm48at.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-dyxm48at.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-dyxm48at.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-dyxm48at.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-kh4etvhq.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-43tb9fqk.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-2mqgaza1.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-1dg3hcfx.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-rqx6wnjd.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-rehzs2mz.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-rehzs2mz.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-rehzs2mz.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-rehzs2mz.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-zb849hea.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-zb849hea.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-6tmj2c9e.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-hfttdcdf.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-je7p9fda.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-1bj5rg9s.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-2szgnjng.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-mkzb6yea.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-5txzj4tb.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-ybzgfhyw.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-d3kr1jxa.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-kpy02q27.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-0ah9y4x4.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-1wkhmcj4.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-k9p2g74z.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-z7dwag3s.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-skb50ra8.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-skb50ra8.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-skb50ra8.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-bwneecs1.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-r9dhv1aa.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-r9dhv1aa.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-r9dhv1aa.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-r9dhv1aa.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-r9dhv1aa.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-r9dhv1aa.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-nv549nkv.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-nv549nkv.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-nv549nkv.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-nv549nkv.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-nw2ez8cj.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-6rd0e8hm.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-72069149.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-5w5zn2yn.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-n2a2c5wk.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-013c90xz.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-kqyza7g5.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-3cgxa8h2.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-5p6t9epk.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-d47h6gj1.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-ffgwpc32.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-yr9cpwhm.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-sedcp30r.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-yr2af57f.js")},{id:"thu-xuetang-plaza",campus:"thu",replaces:[],at:[1598.1,-917.5],radius:48,base:"way/158112141",load:()=>import("./xuetang-plaza-z1wy20ym.js")},{id:"thu-music-hall",view:{azimuth:0,front:[1572,-938.5],wall:15.4},campus:"thu",replaces:["way/226671400"],load:()=>import("./xuetang-wing-046jh9md.js").then(($)=>({default:$.MUSIC}))},{id:"thu-history-museum",view:{azimuth:0,front:[1597.2,-960.4]},campus:"thu",replaces:["way/226671389"],load:()=>import("./xuetang-wing-046jh9md.js").then(($)=>({default:$.MUSEUM}))},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-7rytxf37.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-jxf3te45.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-cdpcy0c7.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-7sv8kqtg.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-60ccs2xr.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-pq630g3d.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-1sq39h6a.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-cf5zm1kh.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-kknshmac.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-7czp3w2j.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-1ryg6bza.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-b47tzmy7.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-w4vp3e0r.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-r0hrfd3a.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-r0hrfd3a.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-r0hrfd3a.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-6zghjkgy.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-qm257mmw.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-3h811gxg.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-rd532sp7.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-w6856tyj.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-m7dn0b72.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-dbdydzt4.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-dbdydzt4.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-392qcmah.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-bts0fcxy.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-tnxgk9zn.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-40e90cmw.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-vmzztsty.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-aar77f2e.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-kj2d2qng.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-zs1mxn3m.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-7rx4v0sr.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-jbm59p5j.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-pkhh6kr7.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-er1rcwm2.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-qt9g1d3v.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-evrskedt.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-74t4ntmh.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-pvtdeg9a.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830","relation/18997426"],load:()=>import("./zhaolan-jv2sfp7y.js")},{id:"thu-art-museum",view:{azimuth:40,tilt:24},campus:"thu",replaces:["way/451335313"],load:()=>import("./art-museum-27q4f3g6.js")}],l0=[8000,20000,40000],c7=[[453.4,134.8,7]];function n0($){let J=X3.find((K)=>K.view&&(K.replaces.includes($)||K.place===$||K.clip?.model===$));return J?{tilt:25,...J.view}:null}function m7($={}){let J={...z1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new i1.Vector3(...l7($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new i1.Vector2(0,1)},flood:{value:new i1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new i1.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},K={};if($.fine)K.FINE=1;if($.flat)K.FLAT=1;if($.batch)K.BATCH=1;if($.vine)K.VINE=1;if($.lawn)K.LAWN=1;if($.roofTiles)K.ROOF_TILES=1;return new i1.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??i1.FrontSide,defines:K,vertexShader:`
      varying vec3 world,vNormal,vColor,vLocal;varying vec2 vUv;varying float vGlow;
      #ifdef BATCH
      attribute vec4 paint;attribute float slot;uniform sampler2D hiddenTex;uniform float hiddenCount;
      varying float vHide,vSeason;
      #endif
      void main(){
        #ifdef BATCH
        // 255: the entry is shown up close (culled); 0–127: it keeps the dither ranks ≥ v/127,
        // 128–254 the ranks < (v−128)/126 (cross-fades, see setBatchFade / setBatchLow).
        vHide=floor(texture2D(hiddenTex,vec2((slot+.5)/hiddenCount,.5)).r*255.+.5);
        if(vHide>254.5){gl_Position=vec4(3.,3.,3.,1.);return;}
        // paint.a (see bake): six bits of glow, two of season (1 turf, 2 climbers).
        float packed=floor(paint.a*255.+.5);vGlow=floor(packed/4.)/63.;vSeason=mod(packed,4.);
        #else
        vGlow=0.;
        #endif
        vec4 w=modelMatrix*vec4(position,1.);world=w.xyz;vLocal=position;
        vNormal=normalize(mat3(modelMatrix)*normal);vColor=color;vUv=uv;
        #ifdef BATCH
        vColor=paint.rgb;
        #endif
        gl_Position=projectionMatrix*viewMatrix*w;
      }`,fragmentShader:`
      ${H8}
      uniform sampler2D map;uniform float hasMap,snowCover,wetness,alphaCut,glow,fillAmount,groundLevel,planSide;uniform vec3 tintColor;uniform vec3 flood;
      varying vec3 world,vNormal,vColor,vLocal;varying vec2 vUv;varying float vGlow;
      uniform vec2 landmarkFade;uniform vec4 fineTo;
      #ifdef BATCH
      varying float vHide,vSeason;
      #define TURF vSeason>.5 && vSeason<1.5
      #define CLIMBER vSeason>1.5
      #else
      #define TURF true
      #define CLIMBER true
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
        bool bare=false;
        #if defined(LAWN) || defined(BATCH)
        // Turf and earth mounds (opts.lawn): green parts take the campus lawns' seasons
        // (orbit-geography.js meadow tint): lime in spring, warm in autumn, dry straw in winter.
        if(TURF && envPhysical>.5 && ink.g>ink.r+.04 && ink.g>ink.b+.04){
          vec3 meadow=ink*mix(vec3(.96,1.03,.99),vec3(1.10,1.07,.94),envPhenology.y);
          meadow=mix(meadow,ink*vec3(1.19,.99,.79),envPhenology.z);
          ink=mix(meadow,vec3(.68,.64,.50)*(.82+.20*ink.g),envPhenology.w*.72);
        }
        #endif
        #if defined(VINE) || defined(BATCH)
        // Deciduous climbers (opts.vine): leaf-green parts (g clearly above r and b) and wisteria
        // purple parts (b above g, r above g) follow the shared phenology. Bloom when the leaf-out
        // is nearly done while the spring flush is still on: ≈ 20 Apr – 10 May in Beijing.
        // Leaves May–Oct, yellow in autumn; bare otherwise. Other colours (posts, trellis) stay.
        // (Discarded at the end, like the fade: flat normals need every fragment's derivatives.)
        if(CLIMBER){
          float x=envPhenology.x,bloom=smoothstep(.85,.97,x)*smoothstep(.12,.25,envPhenology.y),leaf=envPhenology.z>.05?smoothstep(.40,.50,x):smoothstep(.93,.99,x);   // autumn: hold until ≈ 1 Nov
          bool green=ink.g>ink.r+.04 && ink.g>ink.b+.04,purple=ink.b>ink.g+.04 && ink.r>ink.g;
          if(purple && bloom<.5){
            if(leaf<.5 || dot(ink,vec3(.3,.59,.11))>.6)bare=true;   // racemes (pale) go with the bloom
            ink=vec3(.36,.50,.23);green=true;
          }
          if(green){if(leaf<.5)bare=true;ink=mix(ink,vec3(.60,.55,.29),.85*envPhenology.z);}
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
        if(fadeCut || bare)discard;
        gl_FragColor=vec4(c,frameAlpha(world.y));
      }`})}var o0=new WeakMap;function d7($){if(o0.has($))return o0.get($);let J=$.image,K=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),N=()=>[1,1,1,1];try{let U=document.createElement("canvas");U.width=U.height=K;let Q=U.getContext("2d",{willReadFrequently:!0});Q.drawImage(J,0,0,K,K);let H=Q.getImageData(0,0,K,K).data,V=new Float64Array((K+1)*(K+1)*4);for(let _=0;_<K;_++)for(let X=0;X<K;X++)for(let O=0;O<4;O++){let B=((_+1)*(K+1)+X+1)*4+O;V[B]=H[(_*K+X)*4+O]/255+V[B-4]+V[B-(K+1)*4]-V[B-(K+1)*4-4]}let W=(_,X,O,B,M)=>{let z=(O-_)*(B-X);for(let P=0;P<4;P++)M[P]+=V[(B*(K+1)+O)*4+P]-V[(X*(K+1)+O)*4+P]-V[(B*(K+1)+_)*4+P]+V[(X*(K+1)+_)*4+P];return z},G=(_,X)=>{if(X-_>=1)return[[0,K]];let O=_-Math.floor(_),B=O+(X-_),M=Math.floor(O*K),z=Math.max(M+1,Math.ceil(B*K));return z<=K?[[M,z]]:[[M,K],[0,z-K]]};N=(_,X,O,B)=>{let M=[0,0,0,0],z=0;if($.flipY){let P=1-B;B=1-X,X=P}for(let[P,S]of G(_,O))for(let[I,L]of G(X,B))z+=W(P,I,S,L,M);return M.map((P)=>P/Math.max(1,z))}}catch{}return o0.set($,N),N}function C4($){let J=[],K=[],N=(Q)=>Math.max(0,Math.min(255,Math.round(Q*255)));$.updateMatrixWorld(!0);let U=new i1.Vector3;return $.traverse((Q)=>{if(!Q.isMesh)return;let H=Q.geometry.index?Q.geometry.toNonIndexed():Q.geometry,V=Q.material.uniforms||{},W=H.attributes.position,G=H.attributes.color,_=H.attributes.uv,X=V.hasMap?.value>0.5?V.map.value:null,O=X?d7(X):null,B=Q.material.defines?.LAWN?1:Q.material.defines?.VINE?2:0,M=V.tintColor?.value||{x:1,y:1,z:1},z=V.glow?.value||0,P=V.flood?.value;for(let S=0;S+2<W.count;S+=3){let I=[1,1,1,1];if(O&&_){let L=[_.getX(S),_.getX(S+1),_.getX(S+2)],T=[_.getY(S),_.getY(S+1),_.getY(S+2)];I=O(Math.min(...L),Math.min(...T),Math.max(...L)+0.0001,Math.max(...T)+0.0001)}for(let L=S;L<S+3;L++){U.fromBufferAttribute(W,L).applyMatrix4(Q.matrixWorld),J.push(U.x,U.y,U.z);let T=G?G.getX(L):1,q=G?G.getY(L):1,A=G?G.getZ(L):1,k=P?.x>0?P.x*Math.exp(-Math.max(0,U.y-P.y)/P.z)*(0.3*T*M.x*I[0]+0.59*q*M.y*I[1]+0.11*A*M.z*I[2])*1.1:0;K.push(N(T*M.x*I[0]),N(q*M.y*I[1]),N(A*M.z*I[2]),Math.round(Math.min(1,z*(1-I[3])+k)*63)*4+B)}}}),{pos:Float32Array.from(J),paint:Uint8Array.from(K)}}function l7($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function q4($,J){let K=[],N=0;for(let X of $){let O=X.geometry;if(O.index)O=O.toNonIndexed();if(X.matrix)O=O.clone().applyMatrix4(X.matrix);if(!O.attributes.normal)O.computeVertexNormals();let B=O.attributes.position.array,M=O.attributes.normal.array,z=O.attributes.uv?.array,P=B.length/3;if(X.uv){let[S,I,L,T]=X.uv,q=new Float32Array(P*2);for(let A=0;A<P;A++){let k=z?Math.min(1,Math.max(0,z[2*A])):0.5,c=z?Math.min(1,Math.max(0,z[2*A+1])):0.5;q[2*A]=S+k*L,q[2*A+1]=I+(1-c)*T}z=q}K.push({part:X,p:B,n:M,uv:z,count:P}),N+=P}let U=new Float32Array(N*3),Q=new Float32Array(N*3),H=new Float32Array(N*3),V=new Float32Array(N*2),W=0;for(let{part:X,p:O,n:B,uv:M,count:z}of K){if(U.set(O,W*3),Q.set(B.length===O.length?B:B.subarray(0,O.length),W*3),X.colors)H.set(X.colors.length>z*3?X.colors.slice(0,z*3):X.colors,W*3);else{let[P,S,I]=l7(X.color??16777215);for(let L=W*3,T=(W+z)*3;L<T;L+=3)H[L]=P,H[L+1]=S,H[L+2]=I}if(M)V.set(M.length>z*2?M.subarray(0,z*2):M,W*2);W+=z}let G=new i1.BufferGeometry;G.setAttribute("position",new i1.BufferAttribute(U,3)),G.setAttribute("normal",new i1.BufferAttribute(Q,3)),G.setAttribute("color",new i1.BufferAttribute(H,3)),G.setAttribute("uv",new i1.BufferAttribute(V,2)),G.computeBoundingSphere(),G.computeBoundingBox();let _=new i1.Mesh(G,J);return _.layers.enable(2),_}function T4($){let J=0;return $.traverse((K)=>{if(K.isMesh){let N=K.geometry;J+=(N.index?N.index.count:N.attributes.position.count)/3}}),J}function d8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let K=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let N of K){for(let U of Object.keys(N.uniforms||{}))if(U==="map"&&N.uniforms.map.value)N.uniforms.map.value.dispose();N.dispose()}})}function o7($,J,K,N,U=()=>{}){let Q=0,H=120,V=()=>{if(!Q)Q=setTimeout(()=>{Q=0,U()},H)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let W=new i1.Group;W.name="landmarks",$.add(W);let G=new i1.Frustum,_=new i1.Matrix4,X=[];for(let Y of X3){if(!Y.load)continue;let F=J.find((f1)=>f1.campus===Y.campus);if(!F)continue;let b=Y.replaces.map((f1)=>F.models.find((H2)=>H2.id===f1)).filter(Boolean);if(Y.replaces.length&&!b.length)continue;let Y1=Y.clip&&F.models.find((f1)=>f1.id===Y.clip.model);if(Y.clip&&!Y1)continue;if(Y1&&!b.length)b.push(Y1);let $1=(f1)=>F.models.find((H2)=>H2.id===f1.base)?.bounds[1]??K(...f1.at),L1=new i1.Box3;if(b.length&&!Y.at)for(let f1 of b)L1.expandByPoint(new i1.Vector3(...f1.bounds.slice(0,3))),L1.expandByPoint(new i1.Vector3(...f1.bounds.slice(3)));else{let[f1,H2]=Y.at,d1=K(f1,H2),T1=Y.radius;L1.set(new i1.Vector3(f1-T1,d1-1,H2-T1),new i1.Vector3(f1+T1,d1+T1*1.5,H2+T1))}let d=b[0],m=d?{origin:d.origin,bounds:d.bounds,ground:d.bounds[1],center:{x:(d.bounds[0]+d.bounds[3])/2,z:(d.bounds[2]+d.bounds[5])/2},size:{x:d.bounds[3]-d.bounds[0],y:d.bounds[4]-d.bounds[1],z:d.bounds[5]-d.bounds[2]}}:{origin:[Y.at[0],$1(Y),Y.at[1]],bounds:L1.min.toArray().concat(L1.max.toArray()),ground:$1(Y),center:{x:Y.at[0],z:Y.at[1]},size:{x:Y.radius*2,y:Y.radius*1.5,z:Y.radius*2}};X.push({spec:Y,region:F,anchor:m,box:L1,size:L1.getSize(new i1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:X.length,baked:null})}let O=Math.max(1,X.length),B=new Uint8Array(O).fill(255),M=new i1.DataTexture(B,O,1,i1.RedFormat,i1.UnsignedByteType);M.needsUpdate=!0;let z=m7({batch:!0,flat:!0,side:i1.DoubleSide,snow:0.8,wet:0.4,hidden:M,hiddenCount:O}),P=new Map,S=new i1.Mesh(new i1.BufferGeometry().setAttribute("position",new i1.Float32BufferAttribute(new Float32Array(9),3)),z);W.add(S);let I=!1;function L(Y,F){return T(Y,F?1:0)}function T(Y,F){return A(Y,F>=1?255:Math.round(Math.max(0,F)*127))}function q(Y,F){return A(Y,F<=0?255:F>=1?0:128+Math.round(F*126))}function A(Y,F){if(B[Y.slot]===F)return!1;return B[Y.slot]=F,M.needsUpdate=!0,!0}function k(){for(let Y of X)if(Y.target==="far"&&Y.shown!=="far"&&(Y.shown!==null||!Y.hidden)&&N1(Y))t(Y,"far")}let c=260,f=new Set,e=0,N1=(Y)=>{let F=P.get(Y.spec.campus);return Boolean(Y.baked&&F?.mesh&&!F.dirty&&F.mesh.parent)};function Q1(Y){let F=f.delete(Y);Y.fade=null;let b=Y.built.get("prev");if(b&&Y.shown!=="prev")Y.built.delete("prev"),W.remove(b),d8(b),F=!0;for(let[Y1,$1]of Y.built){let L1=Y1===Y.shown,d=$1.userData.fade?.value;if($1.visible!==L1||d&&(d.x!==0||d.y!==1))F=!0;$1.visible=L1,d?.set(0,1)}return L(Y,Y.shown!=="far")||F}function p(Y){e=0;for(let F of f){let b=F.fade,Y1=Math.min(1,q3(b,Y,b.duration)/b.duration);if(Y1>=1){w(F);continue}if(b.voxels){let L1=b.voxels!=="near";for(let[d,m]of F.built)if(m.visible=d===b.to,d===b.to)m.userData.fade?.value.set(...L1?[0,Y1]:[1-Y1,1]);if(b.to!=="far")L(F,!0);else if(L1)q(F,Y1);else T(F,1-Y1);continue}let $1=b.to==="far"?1-Y1:Y1;for(let[L1,d]of F.built){let m=L1===b.to?!0:L1===b.from?!1:null;if(d.visible=m!==null,m!==null)d.userData.fade?.value.set(...m===(b.to!=="far")?[0,$1]:[$1,1])}if(b.to==="far"||b.from==="far")T(F,$1);else L(F,!0)}if(N(),f.size)e=requestAnimationFrame(p)}function w(Y){let F=Y.fade;if(Q1(Y),Y.clipAfter)Y.clipAfter=!1,W1(Y);if(F.voxels||F.from!=="far"&&F.from!==null)V()}function x(Y,F){if(Y.fade=F,M3()){w(Y),N();return}if(f.add(Y),!e)e=requestAnimationFrame(p)}function t(Y,F){if(Y.fade?.to===F)return;if(Y.ahead===F)Y.ahead=void 0,a.delete(Y);let b=Y.fade?Y.fade.to:Y.shown;if(b===null&&Y.hidden&&B[Y.slot]===0&&N1(Y))b="far";let Y1=Y.fade?Q1(Y):!1,$1=F==="far"?N1(Y):Y.built.has(F),L1=b!==null&&(b==="far"?N1(Y):Y.built.has(b));if(F==="far"&&!$1&&L1){if(Y1)N();return}if(F==="far"&&!$1&&b===null&&!Y.hidden){if(Y1)N();return}if(b===null&&$1&&n(Y,F))return;if(X2(Y),Y.shown=F,X2(Y),$1)W1(Y);if(b===F||!$1||!L1){if(Q1(Y)||Y1)N();return}if(x(Y,{from:b,to:F,start:performance.now(),duration:c}),F!=="far")V()}function n(Y,F){if(Y.hidden&&(Y.spec.replaces.length||Y.spec.clip))return!1;let b=Y.region.architecture,Y1=new Set(Y.spec.replaces.map((d)=>b.level(d))),$1=!Y.spec.replaces.length||Y.spec.clip?"none":Y1.size===1?[...Y1][0]:null;if(!$1){if(Y.voxelTries=(Y.voxelTries||0)+1,Y.voxelTries>4)return!1;for(let d of Y.spec.replaces)if(b.level(d)==="near")b.yieldTo(d);return clearTimeout(Y.voxelTimer),Y.voxelTimer=setTimeout(()=>{if(Y.shown===null&&Y.target===F&&!Y.fade)t(Y,F)},c+80),!0}Y.voxelTries=0;let L1=c;if(Y.spec.clip)Y.clipAfter=!0;else{for(let d of Y.spec.replaces)b.replace(d,!0,L1);Y.hidden=!0}return Y.shown=F,X2(Y),V(),x(Y,{from:null,to:F,start:performance.now(),duration:L1,voxels:$1}),!0}function I1(){I=!1;for(let[Y,F]of P){if(!F.dirty)continue;F.dirty=!1;let b=X.filter((d1)=>d1.spec.campus===Y&&d1.baked),Y1=b.reduce((d1,T1)=>d1+T1.baked.pos.length/3,0),$1=new Float32Array(Y1*3),L1=new Uint8Array(Y1*4),d=new Float32Array(Y1),m=0;for(let d1 of b){let T1=d1.baked.pos.length/3;$1.set(d1.baked.pos,m*3),L1.set(d1.baked.paint,m*4),d.fill(d1.slot,m,m+T1),m+=T1}let f1=new i1.BufferGeometry;f1.setAttribute("position",new i1.BufferAttribute($1,3)),f1.setAttribute("paint",new i1.BufferAttribute(L1,4,!0)),f1.setAttribute("slot",new i1.BufferAttribute(d,1));let H2=new i1.Box3;for(let d1 of b)H2.union(d1.baked.box);if(f1.boundingBox=H2,f1.boundingSphere=H2.isEmpty()?new i1.Sphere:H2.getBoundingSphere(new i1.Sphere),F.mesh)F.mesh.geometry.dispose(),F.mesh.geometry=f1;else{F.mesh=new i1.Mesh(f1,z),F.mesh.renderOrder=t8,F.mesh.layers.enable(2),F.mesh.userData.batch=Y,F.mesh.frustumCulled=!0;let d1=F.mesh;a8(d1,()=>{if(S.parent)W.remove(S),S.geometry.dispose();W.add(d1),b1(),k(),V(),N()})}}b1(),k(),V(),N()}let U1=()=>!0;function X1(Y,F=()=>!1){U1=F;for(let b of X){let Y1=Y.get(b.spec.id);if(!Y1||b.baked)continue;let{box:$1}=Y1;b.baked={pos:Y1.pos,paint:Y1.paint,box:Y1.pos.length?new i1.Box3(new i1.Vector3(...$1.slice(0,3)),new i1.Vector3(...$1.slice(3))):new i1.Box3,get textureSize(){return u2().textureSize}},b.adopted=!0;let L1=P.get(b.spec.campus)||{mesh:null,dirty:!1};L1.dirty=!0,P.set(b.spec.campus,L1)}I1()}function b1(){for(let Y of X){if(!Y.adopted||!N1(Y))continue;if(Y.adopted=!1,Y.shown!==null||Y.fade)continue;if(k1&&U1()&&G.intersectsBox(Y.box)){Y.target="far",t(Y,"far");continue}Y.shown=Y.target="far",Q1(Y),W1(Y)}}function u(Y,F){let b=C4(F);return b.box=f7(b.pos),b.textureSize=u2().textureSize,d8(F),b}function V1(Y,F){Y.baked=F?u(Y,F):Y.prebaked,Y.prebaked=null;let b=P.get(Y.spec.campus)||{mesh:null,dirty:!1};if(P.set(Y.spec.campus,b),b.dirty=!0,!I)I=!0,setTimeout(I1,120)}function x1(Y,F,b=!1){let $1=u2().textureSize,L1=[];return L1.fade={value:new i1.Vector2(0,1)},{THREE:i1,detail:F,budget:l0[F],anchor:Y.anchor,ground:K,textureSize:$1,paints:L1,material:(d)=>m7({fade:L1.fade,ground:Y.anchor.ground,planSide:Math.min(Y.anchor.size.x,Y.anchor.size.z),...Y.spec.floodlit?{flood:{strength:Y.spec.floodlit,base:Y.anchor.ground,reach:Y.spec.floodReach}}:{},...d}),merge:q4,dispose:d8,canvas(d,m,f1){let H2=Math.min(1,$1/Math.max(d,m)),d1=document.createElement("canvas");d1.width=Math.max(1,Math.round(d*H2)),d1.height=Math.max(1,Math.round(m*H2));let T1=d1.getContext("2d",{willReadFrequently:!0});T1.scale(H2,H2);for(let E of[f1].flat())L1.push({c:T1,draw:E,args:[d,m]});let b2=new i1.CanvasTexture(d1);return L1.textures=[...L1.textures||[],b2],b2.flipY=!1,b2.anisotropy=4,b2.wrapS=b2.wrapT=i1.RepeatWrapping,b2}}}let P1=null;function m1(Y,F,b=!1){let Y1=b?"far":F,$1=u2().textureSize,L1=Y.prebuilt.get(Y1);if(L1){if(Y.prebuilt.delete(Y1),L1.textureSize===$1)return L1.object;d8(L1.object)}if(P1)return null;try{let d=x1(Y,F,b),m=Y.module.build(d);if(Y.module.footing!==!1)p7(m,K,Y.anchor.ground);m.userData.fade=d.paints.fade;let f1=T4(m);if(f1>l0[F])console.warn("Landmark",Y.spec.id,"detail",F,"uses",f1,"triangles (budget",l0[F]+")");let H2=[...d.paints];if(b)for(let d1 of d.paints.textures||[])H2.push(()=>d7(d1));if(!H2.length)return m;return P1={entry:Y,key:Y1,object:m,steps:H2,textures:d.paints.textures||[],textureSize:$1,bake:b},null}catch(d){return console.error("Landmark",Y.spec.id,d),Y.failed=Date.now()+60000,null}}function W2(Y=8){let F=P1,b=performance.now(),Y1=b+Y;try{do{if(F.ops){if(F.at=y7(F.ops.c,F.ops.list,F.at,Y1),F.at<F.ops.list.length)break;F.ops=null;continue}if(performance.now()>Math.max(b+3,Y1-5))break;let $1=F.steps.shift();if(typeof $1==="function"){$1();continue}let L1=b7($1.c,$1.draw,$1.args);if(L1)F.ops={c:$1.c,list:L1},F.at=0;else $1.draw($1.c,...$1.args)}while((F.steps.length||F.ops)&&performance.now()<Y1)}catch($1){return console.error("Landmark",F.entry.spec.id,$1),F.entry.failed=Date.now()+60000,P1=null,d8(F.object),!0}if(F.steps.length||F.ops)return!1;for(let $1 of F.textures)$1.needsUpdate=!0;return P1=null,F.entry.prebuilt.set(F.key,{object:F.object,textureSize:F.textureSize}),!0}let t1=(Y)=>Y.prebaked?.textureSize===u2().textureSize,s=(Y,F,b)=>{let Y1=u2().textureSize;if(b)return Y.baked?.textureSize===Y1;return(Y.pending.get(F)||Y.built.get(F))?.userData.textureSize===Y1};function r(Y,F,b){let Y1=b?"far":F;if(Y.target=Y1,Y.shown===Y1&&s(Y,F,b))return;if(b){if(!s(Y,0,!0))if(t1(Y))V1(Y,null);else{let $1=m1(Y,0,!0);if(!$1)return;V1(Y,$1)}t(Y,"far")}else if(!s(Y,F,!1)){let $1=m1(Y,F);if(!$1)return;if(E1(Y,F,$1),Y.shown===null&&!Y.baked)return;if(Y.shown===null)t(Y,"far")}else if(Y.built.has(F))t(Y,F);W1(Y)}function E1(Y,F,b,Y1=!1){b.userData.textureSize=u2().textureSize,b.name=Y.spec.id,b.traverse(($1)=>{if($1.isMesh){if(!$1.userData.noShadow)$1.layers.enable(2);if($1.userData.landmark=Y,!$1.material.transparent)$1.renderOrder=t8}}),Y.pending.set(F,b),a8(b,()=>{if(Y.pending.get(F)!==b){d8(b);return}Y.pending.delete(F);let $1=Y.built.get(F);if($1&&Y.target!==F&&(Y.shown===F||Y.fade?.from===F||Y.fade?.to===F)){d8(b);return}if($1){if(Y.fade)Q1(Y);if(Y.shown===F&&Y.target===F){let L1=Y.built.get("prev");if(L1)W.remove(L1),d8(L1);Y.built.set("prev",$1),Y.shown="prev"}else W.remove($1),d8($1)}if(Y.built.set(F,b),b.visible=!1,W.add(b),Y1&&Y.target!==F){Y.ahead=F,a.add(Y);return}if(Y.target===F){if($1&&Y.shown===F)Y.shown=null;t(Y,F),W1(Y)}V(),N()})}function W1(Y){if(Y.hidden||Y.shown===null||Y.clipAfter)return;Y.hidden=!0;for(let F of Y.spec.replaces)Y.region.architecture.replace(F,!0);if(Y.spec.clip){let F=Y.anchor.ground;Y.clipBoxes??=Y.spec.clip.boxes.map(([b,Y1,$1,L1,d,m])=>[b,Y1+F,$1,L1,d+F,m]),Y.region.architecture.clip(Y.spec.clip.model,Y.clipBoxes,!0)}V()}let M1=new Map,y1=0,J2=!1,s1=0,U2=250,e1=new i1.Matrix4,j1=0,C1=()=>J2&&performance.now()-s1<U2,Z1=globalThis.requestIdleCallback?(Y)=>requestIdleCallback(Y,{timeout:250}):(Y)=>setTimeout(Y,30);function G1(Y){if(y1=0,P1){let b=!C1()&&Y?.timeRemaining?Math.min(40,Math.max(8,Y.timeRemaining())):8;if(W2(b)){if(k1)_2(...k1)}if(!y1&&(P1||M1.size||!g1))y1=Z1(G1);return}let F=null;for(let[b,Y1]of M1)if(!F||Y1.priority>F[1].priority)F=[b,Y1];if(!F){if(C1()){y1=setTimeout(G1,Math.max(40,U2-(performance.now()-s1)));return}if(r2())y1=Z1(G1);return}if(C1()&&!F[0].prebuilt.has(F[1].far?"far":F[1].detail)&&!s(F[0],F[1].detail,F[1].far)&&!(F[1].far&&t1(F[0]))){y1=setTimeout(G1,Math.max(40,U2-(performance.now()-s1)));return}if(M1.delete(F[0]),r(F[0],F[1].detail,F[1].far),M1.size||P1||!g1)y1=Z1(G1)}let a=new Set,g1=!1,B2=!1,Z2=new i1.Ray,E2=new i1.Vector3,N2=!1;function X2(Y){let F=Y.built.get(Y.shown)?.userData;if(!F)return;if(F.used=performance.now(),F.gpu)return;if(F.gpu=!0,!N2)N2=!0,queueMicrotask(k2)}function k2(){N2=!1;let Y=[];for(let F of X)for(let[b,Y1]of F.built){let $1=Y1.userData;if($1.gpu)Y.push({object:Y1,bytes:$1.bytes??=d0(Y1),used:$1.used,keep:Y1.visible||F.shown===b||Boolean(F.fade)})}for(let{object:F}of u7(Y,u2().landmarkMemory*1e6))h7(F),F.userData.gpu=!1}function r2(){if(g1||!k1||P1)return!1;let Y=u2(),F=Y.textureSize,b=Y.landmarkAhead??0,Y1=Math.min(Y.landmarkDetail,1),$1=k1[0];Z2.origin.setFromMatrixPosition($1.matrixWorld),$1.getWorldDirection(Z2.direction);let L1=X.filter((T1)=>!(Date.now()<T1.failed)&&!T1.loading).map((T1)=>[Math.sqrt(Z2.distanceSqToPoint(T1.box.getCenter(E2))),T1]),d=L1.sort((T1,b2)=>T1[0]-b2[0]).map((T1)=>T1[1]),m=L1.map(([T1,b2])=>[T1/Math.max(b2.size,1),b2]).sort((T1,b2)=>T1[0]-b2[0]).slice(0,b).map((T1)=>T1[1]);if(a.size>b){let T1=null,b2=-1;for(let E of a){let C=E.ahead;if(m.includes(E)||E.target===C||E.shown===C||E.fade?.to===C||E.fade?.from===C)continue;let v=Z2.distanceSqToPoint(E.box.getCenter(E2));if(v>b2)b2=v,T1=E}if(T1){let E=T1.built.get(T1.ahead);if(E)W.remove(E),d8(E),T1.built.delete(T1.ahead);T1.ahead=void 0,a.delete(T1)}}let f1=d.find((T1)=>T1.baked?.textureSize!==F&&T1.prebaked?.textureSize!==F),H2=m.find((T1)=>!T1.built.has(Y1)&&!T1.pending.has(Y1));B2=!B2;let d1=H2&&(B2||!f1)?H2:f1;if(d1){if(!d1.module)return d1.loading=!0,d1.spec.load().then((T1)=>{if(d1.module=T1.default,d1.loading=!1,!y1)y1=Z1(G1)}).catch((T1)=>{d1.loading=!1,d1.failed=Date.now()+30000,console.warn("Landmark module",d1.spec.id,T1)}),!0;if(d1===f1){let T1=m1(d1,0,!0);if(T1)d1.prebaked=u(d1,T1)}else{let T1=m1(d1,Y1);if(T1)E1(d1,Y1,T1,!0)}return!0}return g1=!0,!1}function p2(Y,F,b,Y1){if(s(Y,F,b)||b&&t1(Y)){M1.delete(Y),r(Y,F,b);return}if(Y.shown===null&&Y.hidden&&!Y.fade){let $1=[...Y.built.keys()].filter((d)=>d!=="prev").sort((d,m)=>Math.abs(d-F)-Math.abs(m-F)),L1=b&&N1(Y)?"far":$1.length?$1[0]:N1(Y)?"far":null;if(L1!==null)Y.target=L1,t(Y,L1)}if(M1.set(Y,{detail:F,far:b,priority:Y1}),!y1)y1=Z1(G1)}function K2(Y){if(Y.shown===null)return;X2(Y),Y.target=null;let F=f.delete(Y);Y.fade=null;for(let b of Y.built.values())F||=b.visible,b.visible=!1,b.userData.fade?.value.set(0,1);if(Y.baked)F=L(Y,!1)||F;if(Y.shown=null,F)N()}let Q2=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),k1=null;function _2(Y,F,b){if(k1=[Y,F,b],!e1.equals(Y.matrixWorld)||Y.zoom!==j1)e1.copy(Y.matrixWorld),j1=Y.zoom,s1=performance.now(),g1=!1;_.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),G.setFromProjectionMatrix(_);let Y1=u2();for(let $1 of X){if(!G.intersectsBox($1.box)){M1.delete($1),K2($1);continue}let L1=$1.size*F.clientHeight/b,d=$1.target??$1.shown,m=d!==null&&d!=="far",f1=Q2||L1<=(m?138.5:140),H2=Math.min(Y1.landmarkDetail,L1>(d===2?515:520)?2:L1>(m?138.5:140)?1:0);if($1.module||f1&&$1.baked){p2($1,H2,f1,L1);continue}if($1.loading||Date.now()<$1.failed)continue;$1.loading=!0,$1.spec.load().then((d1)=>{if($1.module=d1.default,$1.loading=!1,k1)_2(...k1)}).catch((d1)=>{$1.loading=!1,$1.failed=Date.now()+30000,console.warn("Landmark module",$1.spec.id,d1)})}if(!y1&&!g1)y1=Z1(G1)}D8(()=>{let Y=u2();g1=!1;for(let F of X){for(let[b,Y1]of F.built)if(b>Y.landmarkDetail){if(W.remove(Y1),d8(Y1),F.built.delete(b),F.shown===b)F.shown=null}for(let b of F.pending.keys())if(b>Y.landmarkDetail)F.pending.delete(b)}if(k1)_2(...k1)});let V2=new WeakMap;return{update:_2,adopt:X1,looks(){let Y=X.map((F)=>[F.spec.id,F.baked||F.prebaked]);return Y.every((F)=>F[1])?Y.map(([F,{pos:b,paint:Y1}])=>({id:F,pos:b,paint:Y1})):null},motion(Y){if(J2=Y,!Y&&!y1&&(M1.size||P1||!g1))y1=Z1(G1)},bakes(){let Y=0,F=new Set,b=[];for(let L1 of a){let d=Y;L1.built.get(L1.ahead)?.traverse((m)=>{if(!m.isMesh)return;if(!F.has(m.geometry)){F.add(m.geometry);for(let H2 of Object.values(m.geometry.attributes))Y+=H2.array.byteLength;Y+=m.geometry.index?.array.byteLength||0}let f1=m.material.uniforms?.map?.value;if(f1?.image&&!F.has(f1))F.add(f1),Y+=f1.image.width*f1.image.height*4}),b.push(L1.spec.id+":"+((Y-d)/1e6).toFixed(1))}let Y1=0,$1=0;for(let L1 of X)for(let d of L1.built.values())if(d.userData.gpu)Y1++,$1+=(d.userData.bytes??=d0(d))/1e6;return{done:g1,kept:Y1,keptMB:Math.round($1),ahead:a.size,aheadMB:+(Y/1e6).toFixed(1),list:b.join(" "),prebaked:X.filter((L1)=>L1.prebaked).length,baked:X.filter((L1)=>L1.baked).length,total:X.length,queued:M1.size,painting:Boolean(P1)}},state(){let Y=k1;if(!Y)return[];return X.filter((F)=>G.intersectsBox(F.box)).map((F)=>({id:F.spec.id,shown:F.shown,pixels:Math.round(F.size*Y[1].clientHeight/Y[2]),queued:M1.has(F),built:[...F.built.keys()],painting:P1?.entry===F,hidden:F.hidden,batch:B[F.slot],fade:F.fade&&[F.fade.from,F.fade.to,F.fade.voxels||""].join(">"),levels:F.spec.replaces.map((b)=>F.region.architecture.level?.(b)).join(","),target:F.target,prebaked:Boolean(F.prebaked)}))},top(Y){let F=X.find((Y1)=>Y1.spec.place===Y||Y1.spec.replaces.includes(Y)||Y1.spec.clip?.model===Y),b=F&&[...F.built.values()].find((Y1)=>Y1.visible);if(!b)return null;if(!V2.has(b))V2.set(b,new i1.Box3().setFromObject(b).max.y);return V2.get(b)},pick(Y){let F=Y.intersectObjects(W.children.filter((b)=>b.visible),!0);for(let b of F){let Y1=b.object.userData.landmark;if(b.object.userData.batch){if(Y1=X[b.object.geometry.attributes.slot.getX(b.face.a)],!Y1||B[Y1.slot])continue}if(!Y1)continue;let $1=Y1.spec.place||Y1.spec.replaces[0]||Y1.spec.clip?.model;if($1)return{id:$1,distance:b.distance}}},group:W}}import*as I2 from"three";var n7=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1204.5,-844],[1208.2,-705.8],[1209.8,-488.2],[1210,-850],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1237.5,-845],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var i0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],v3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],i7=800,V0=t8+0.25,s7=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),k8={...z1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},H0=1.3,r7=Math.log(1.15),s0=`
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
    float cards=treeForce<0.?1.-smoothstep(c,c*${H0},span):treeForce;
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
}`,r0=`
${H8}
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
}`;async function S4($){let J=await n2("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function j4($,J,K){let N=J.templates[K],Q=N.vertexCount,H=N.vertexOffset*16,V=new DataView($),W=new Float32Array(Q*3),G=new Int8Array(Q*3),_=new Uint16Array(Q*2),X=new Uint8Array(Q),O=new Uint8Array(Q),B=new Uint8Array(Q);for(let z=0;z<Q;z++){let P=H+z*16;for(let S=0;S<3;S++)W[3*z+S]=V.getInt16(P+2*S,!0)/64,G[3*z+S]=V.getInt8(P+6+S);X[z]=V.getUint8(P+9),_[2*z]=V.getUint16(P+10,!0),_[2*z+1]=V.getUint16(P+12,!0),O[z]=V.getUint8(P+14),B[z]=V.getUint8(P+15)}let M=new I2.BufferGeometry;return M.setAttribute("position",new I2.BufferAttribute(W,3)),M.setAttribute("normal",new I2.BufferAttribute(G,3,!0)),M.setAttribute("uv",new I2.BufferAttribute(_,2,!0)),M.setAttribute("kind",new I2.BufferAttribute(X,1)),M.setAttribute("drop",new I2.BufferAttribute(O,1)),M.setAttribute("ao",new I2.BufferAttribute(B,1)),M.setIndex(new I2.BufferAttribute(new Uint16Array($,J.vertexBytes+N.indexOffset*2,N.indexCount),1)),M}function z4($){let J=$.attributes.kind.array,K=$.attributes.position.array,N=$.index.array,U=[],Q=[];for(let B=0;B<J.length;B++)if(J[B]===2)Q.push(B);for(let B=0;B<N.length;B+=3)if(J[N[B]]===4)U.push(N[B],N[B+1],N[B+2]);if(Q.length<8)return null;let H=0,V=0,W=Q[0],G=Q[0];for(let B of Q){if(H+=K[B*3],V+=K[B*3+2],K[B*3+1]>K[W*3+1])W=B;if(K[B*3+1]<K[G*3+1])G=B}H/=Q.length,V/=Q.length;let _=[,,,,,,].fill(-1),X=[,,,,,,].fill(-1);for(let B of Q){if(B===W||B===G)continue;let M=K[B*3]-H,z=K[B*3+2]-V,P=M*M+z*z,S=Math.floor((Math.atan2(z,M)/Math.PI+1)*3)%6;if(P>X[S])X[S]=P,_[S]=B}let O=_.filter((B)=>B>=0);if(O.length<3)return null;for(let B=0;B<O.length;B++){let M=O[B],z=O[(B+1)%O.length];U.push(W,M,z,G,z,M)}return U}function k4($,J,K){let Q=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],H=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],V=[150,170,230,230,170,150],W=[0.5,0.75,0.5,0.6666666666666666],G=[],_=[],X=[],O=[],B=[],M=[],z=[],P=[];for(let L of $){let T=0,q=Math.abs(Math.sin(L[0][0]*12.9898+L[0][1]*78.233)*43758.5453)%1;for(let A=0;A<L.length;A++){let[k,c]=L[A],[f,e]=L[Math.max(0,A-1)],[N1,Q1]=L[Math.min(L.length-1,A+1)],p=N1-f,w=Q1-e,x=Math.hypot(p,w)||1;if(p/=x,w/=x,A)T+=Math.hypot(k-f,c-e);let t=w,n=-p,I1=J(k,c),U1=W[0]+(W[1]-W[0])*Math.abs(T/4%2-1),X1=G.length/3;if(Q.forEach(([b1,u],V1)=>{G.push(k+t*b1,I1+u,c+n*b1),_.push(Math.round(t*H[V1][0]*127),Math.round(H[V1][1]*127),Math.round(n*H[V1][0]*127)),X.push(Math.round(U1*65535),Math.round((W[2]+(W[3]-W[2])*V1/5)*65535)),O.push(2),B.push(0),M.push(V[V1]),z.push(6,q,1)}),A)for(let b1=0;b1<5;b1++){let u=X1-6+b1,V1=X1+b1;P.push(u,V1,u+1,u+1,V1,V1+1)}}}let S=new I2.BufferGeometry;S.setAttribute("position",new I2.BufferAttribute(new Float32Array(G),3)),S.setAttribute("normal",new I2.BufferAttribute(new Int8Array(_),3,!0)),S.setAttribute("uv",new I2.BufferAttribute(new Uint16Array(X),2,!0)),S.setAttribute("kind",new I2.BufferAttribute(new Uint8Array(O),1)),S.setAttribute("drop",new I2.BufferAttribute(new Uint8Array(B),1)),S.setAttribute("ao",new I2.BufferAttribute(new Uint8Array(M),1)),S.setAttribute("treeInfo",new I2.BufferAttribute(new Float32Array(z),3)),S.setIndex(new I2.BufferAttribute(new Uint32Array(P),1)),S.computeBoundingSphere();let I=new I2.Mesh(S,K);return I.renderOrder=V0,I.layers.enable(3),I}function a0($,J,K,N,U,Q,H=new Set,V=[]){let W=new I2.Group;$.add(W);let G=new Set(n7.map(([Z1,G1])=>Z1+","+G1)),_=(Z1)=>c7.some(([G1,a,g1])=>(Z1[1]-G1)**2+(Z1[2]-a)**2<g1*g1),X=[],O=[];J.forEach((Z1,G1)=>{if(!G.has(Z1[1]+","+Z1[2])&&!_(Z1)&&!H.has(Z1))X.push(Z1),O.push(Number(U[G1])||0)});let B=new Uint8Array(X.length),M=new Uint8Array(X.length),z=new I2.ShaderMaterial({uniforms:k8,vertexShader:s0,fragmentShader:r0,side:I2.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:I2.EqualDepth,depthWrite:!1}),P=new I2.ShaderMaterial({uniforms:k8,vertexShader:s0,fragmentShader:r0,side:I2.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),S=new I2.ShaderMaterial({uniforms:k8,vertexShader:s0,fragmentShader:r0,side:I2.DoubleSide}),I=new I2.Object3D,L=new Map,T=new Map,q=!1,A,k=v3[u2().treeDetail]||v3[2],c=[],f=!1,e=null,N1=0,Q1=null,p=!1,w=()=>!u2().treeDetail;k8.treeClumps.value=w()?0:1;let x=new Set,t=0,n=0,I1=0,U1=0,X1=new Map,b1=new Float32Array(X.length),u=(Z1)=>Math.abs(Math.round(Z1[1]*7+Z1[2]*13))%2,V1=(Z1)=>Math.abs(Math.sin(Z1[1]*12.9898+Z1[2]*78.233)*43758.5453)%1,x1=(Z1)=>{let[,G1,a,g1]=Z1;return I.position.set(G1,N(G1,a),a),I.rotation.set(0,Math.abs(G1*19+a*37)%6.28,0),I.scale.setScalar(g1),I.updateMatrix(),I.matrix};function P1(Z1){let G1=O[Z1];return G1===1?5:G1===2?7:G1===3?4:G1===4?2:G1===5?9:0}let m1=g8.then(()=>Promise.all([S4("trees-species.bin.gz"),n2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((Z1)=>Z1.ok?Z1.json():null).catch(()=>null),j8(()=>M8("art/3d/tree-atlas.webp")),r8()])).then((Z1)=>V3(()=>Z1)).then(([Z1,G1,a,g1])=>{g1.flipY=!1,g1.anisotropy=4,g1.generateMipmaps=!0,g1.minFilter=I2.LinearMipmapLinearFilter,k8.treeAtlas.value=g1,k8.treeBark.value=G1.barkCells.map((K2)=>new I2.Vector4(...K2));let B2=new Map;J.forEach((K2,Q2)=>B2.set(K2,Q2)),X.forEach((K2,Q2)=>{let k1=a?.species?.[B2.get(K2)];B[Q2]=k1===void 0?P1(Q2):parseInt(k1,36),M[Q2]=a?.paint?.[B2.get(K2)]==="1"?16:0;let _2=a?.scale?.[B2.get(K2)];if(_2)X[Q2]=[K2[0],K2[1],K2[2],_2]});let Z2=X.map((K2)=>K2[3]).sort((K2,Q2)=>K2-Q2),E2=Z2[Z2.length>>1]||1;X.forEach((K2,Q2)=>{let k1=Math.abs(Math.sin(K2[1]*39.3468+K2[2]*11.135)*24634.6345)%1;b1[Q2]=Math.min(1.1,Math.max(0.93,Math.sqrt(K2[3]/E2)))*(0.97+0.15*k1)});let N2=new Map,X2=(K2)=>{if(!N2.has(K2))N2.set(K2,j4(Z1,G1,K2));return N2.get(K2)},k2=(K2,Q2)=>{let k1=0,_2=0,V2=0,Y=K2.map((g)=>{let h=X2(i0[B[g]]+(Q2?"-farlow-":"-far-")+u(X[g]));return k1+=h.attributes.position.count,_2+=h.index.count,h.userData.coarse??=z4(h)||Array.from(h.index.array),V2+=h.userData.coarse.length,h}),F=new Float32Array(k1*3),b=new Int8Array(k1*3),Y1=new Uint16Array(k1*2),$1=new Uint8Array(k1),L1=new Uint8Array(k1),d=new Uint8Array(k1),m=new Float32Array(k1*3),f1=new Uint32Array(_2),H2=new Uint32Array(V2),d1=new Map,T1=0,b2=0,E=0;K2.forEach((g,h)=>{let H1=Y[h],q1=H1.attributes.position.count,i=x1(X[g]).elements,B1=H1.attributes.position.array,S1=H1.attributes.normal.array,o1=B[g],n1=V1(X[g]);for(let A1=0,c1=3*T1;A1<q1;A1++,c1+=3){let F1=B1[3*A1],$2=B1[3*A1+1],L2=B1[3*A1+2];F[c1]=i[0]*F1+i[4]*$2+i[8]*L2+i[12],F[c1+1]=i[1]*F1+i[5]*$2+i[9]*L2+i[13],F[c1+2]=i[2]*F1+i[6]*$2+i[10]*L2+i[14];let A2=S1[3*A1],P2=S1[3*A1+1],w2=S1[3*A1+2],O2=i[0]*A2+i[4]*P2+i[8]*w2,S2=i[1]*A2+i[5]*P2+i[9]*w2,M2=i[2]*A2+i[6]*P2+i[10]*w2,t2=127/(Math.hypot(O2,S2,M2)||1);b[c1]=Math.round(O2*t2),b[c1+1]=Math.round(S2*t2),b[c1+2]=Math.round(M2*t2),m[c1]=o1,m[c1+1]=n1,m[c1+2]=1}Y1.set(H1.attributes.uv.array,T1*2),$1.set(H1.attributes.kind.array,T1),L1.set(H1.attributes.drop.array,T1),d.set(H1.attributes.ao.array,T1);for(let A1=0;A1<H1.index.count;A1++)f1[b2+A1]=H1.index.array[A1]+T1;for(let A1 of H1.userData.coarse)H2[E++]=A1+T1;d1.set(g,{start:T1,count:q1,template:H1}),T1+=q1,b2+=H1.index.count});let C=new I2.BufferGeometry;C.setAttribute("position",new I2.BufferAttribute(F,3)),C.setAttribute("normal",new I2.BufferAttribute(b,3,!0)),C.setAttribute("uv",new I2.BufferAttribute(Y1,2,!0)),C.setAttribute("kind",new I2.BufferAttribute($1,1)),C.setAttribute("drop",new I2.BufferAttribute(L1,1)),C.setAttribute("ao",new I2.BufferAttribute(d,1)),C.setAttribute("treeInfo",new I2.BufferAttribute(m,3)),C.setIndex(new I2.BufferAttribute(f1,1));let v=new I2.Mesh(C,S);v.renderOrder=V0,v.layers.enable(3),v.userData.full=C.index,v.userData.coarse=new I2.BufferAttribute(H2,1),C.computeBoundingSphere();for(let g of d1.values())g.mesh=v;return{mesh:v,refs:d1}},r2=()=>{let K2=new Map;return X.forEach((Q2,k1)=>{let _2=[Math.floor(Q2[1]/i7),Math.floor(Q2[2]/i7)].join("/");if(!K2.has(_2))K2.set(_2,[]);K2.get(_2).push(k1)}),[...K2.values()]},p2=(K2,Q2)=>{for(let k1 of c)W.remove(k1),k1.geometry.dispose();c=[],L.clear(),f=Q2,e=null;for(let{mesh:k1,refs:_2}of K2){if(p)k1.geometry.setIndex(k1.userData.coarse);W.add(k1),c.push(k1);for(let[V2,Y]of _2)L.set(V2,Y)}for(let k1 of s)W2(k1,!1);for(let k1 of x)if(X1.has(k1))y1(k1,X1.get(k1));else W2(k1,!1)};if(Q1=(K2,Q2=!1)=>{let k1=++N1,_2=r2();if(!Q2){p2(_2.map((F)=>k2(F,K2)),K2);return}let V2=[];e=K2;let Y=()=>{if(k1!==N1){for(let F of V2)F.mesh.geometry.dispose();return}if(V2.push(k2(_2[V2.length],K2)),V2.length<_2.length){s7(Y);return}p2(V2,K2),K()};s7(Y)},Q1(w()),V.length)W.add(k4(V,N,S));for(let K2 of i0)for(let Q2 of[0,1]){let k1=K2+"-near-"+Q2,_2=X2(k1).clone();_2.setAttribute("treeInfo",new I2.InstancedBufferAttribute(new Float32Array(Math.max(3*v3[2].count,k.count)*3),3));let V2=new I2.InstancedMesh(_2,z,Math.max(3*v3[2].count,k.count));V2.renderOrder=V0,V2.layers.enable(3),V2.count=0,V2.frustumCulled=!1;let Y=new I2.InstancedMesh(_2,P,V2.instanceMatrix.count);Y.instanceMatrix=V2.instanceMatrix,Y.renderOrder=V0-0.01,Y.layers.enable(3),Y.count=0,Y.visible=!1,Y.frustumCulled=!1,V2.userData.pre=Y,W.add(Y,V2),T.set(k1,V2)}if(q=!0,K(),Q?.(),t1)E1(t1);if(A)J2(...A)}).catch((Z1)=>console.warn("Trees",Z1));function W2(Z1,G1){let{mesh:a,start:g1,count:B2}=L.get(Z1),Z2=a.geometry.attributes.kind,E2=L.get(Z1).kinds??=Z2.array.slice(g1,g1+B2);if(G1)Z2.array.set(E2,g1);else Z2.array.fill(9,g1,g1+B2);Z2.addUpdateRange(g1,B2),Z2.needsUpdate=!0}let t1=null,s=new Set,r=(Z1)=>{let G1=Z1[1]-t1.x,a=Z1[2]-t1.z,g1=G1*t1.dx+a*t1.dz;return g1>-(t1.back??t1.r)&&g1<Math.max(t1.length,t1.tan?10*Z1[3]/t1.tan+3.4*Z1[3]:0)&&Math.abs(G1*t1.dz-a*t1.dx)<t1.r+3.4*Z1[3]};function E1(Z1){if(t1=Z1,!q)return;for(let G1 of s)if(!x.has(G1))W2(G1,!0);if(s=new Set,t1)X.forEach((G1,a)=>{if(r(G1)){if(s.add(a),!x.has(a))W2(a,!1)}});if(t=0,A)J2(...A);K()}let W1=(Z1)=>Math.max(1,Math.round(k.span*b1[Z1])),M1=1.24;function y1(Z1,G1){let{mesh:a,start:g1,count:B2}=L.get(Z1),Z2=a.geometry.attributes.treeInfo,E2=G1?-G1:1;for(let N2=g1;N2<g1+B2;N2++)Z2.array[3*N2+2]=E2;Z2.addUpdateRange(3*g1,3*B2),Z2.needsUpdate=!0}function J2(Z1,G1,a=A?.[2]){if(A=[Z1.clone(),G1,a],!q)return;let{flat:g1,radius:B2}=k,Z2=a?Math.sin(a.azimuth):0,E2=a?Math.cos(a.azimuth):0,N2=a?Math.sin(a.pitch):1,X2=a?Math.cos(a.pitch):0,k2=a&&!g1?(d)=>{let m=d[1]-Z1.x,f1=d[2]-Z1.z;return Math.hypot(m*E2-f1*Z2,(m*Z2+f1*E2)*N2-5.5*d[3]*X2)}:(d)=>Math.hypot(d[1]-Z1.x,d[2]-Z1.z),r2=12+0.2*G1,p2=G1*(a?.aspect||1)/2,K2=G1/2,Q2=a&&!g1?(d)=>{let m=d[1]-Z1.x,f1=d[2]-Z1.z;return Math.max(0,Math.abs(m*E2-f1*Z2)-p2,Math.abs((m*Z2+f1*E2)*N2-5.5*d[3]*X2)-K2)}:()=>0,k1=k.span*M1*H0,_2=g1?()=>G1<=k.span:(d)=>G1<k1*(x.has(d)?1.5:1.25),V2=a?.aspect||1,Y=a&&!g1?(d)=>{let m=d[1]-Z1.x,f1=d[2]-Z1.z;return Math.max(Math.abs(m*E2-f1*Z2)/V2,Math.abs((m*Z2+f1*E2)*N2-5.5*d[3]*X2))}:k2,F=X.map((d,m)=>[g1?k2(d):Y(d),m,Q2(d)]).filter(([d,m,f1])=>!s.has(m)&&_2(m)&&(!g1||d<B2)&&f1<(x.has(m)?2*r2:r2)).sort((d,m)=>x.has(m[1])-x.has(d[1])||d[0]-m[0]),b=F.filter((d)=>d[2]===0);I1=b.length,F.length=Math.min(F.length,3*k.count);let Y1=(d)=>(d[1]-Z1.x)*Z2+(d[2]-Z1.z)*E2;F.sort(a&&!g1?(d,m)=>Y1(X[m[1]])-Y1(X[d[1]]):(d,m)=>d[0]-m[0]);let $1=new Set(F.map(([,d])=>d));if(!g1){let d=Math.exp(Math.round(Math.log(G1)/r7)*r7),m=k8.treeShadowSpan.value;if(d!==m){let f1=(H2)=>[...X1.values()].some((d1)=>H2>d1&&H2<d1*H0);if(k8.treeShadowSpan.value=d,f1(m)||f1(d))n++,K()}}if(Math.abs(G1-t)<t*0.12&&$1.size===x.size&&[...$1].every((d)=>x.has(d)))return;for(let d of x)if(!$1.has(d)){if(X1.has(d))y1(d,0),X1.delete(d);W2(d,!s.has(d))}for(let d of T.values())d.count=0,d.visible=!1;let L1=new Set;for(let[d,m]of F){let f1=X[m],H2=T.get(i0[B[m]]+"-near-"+u(f1)),d1=H2.geometry.attributes.treeInfo;if(H2.count>=H2.instanceMatrix.count)continue;let T1=k.detail;if(g1){if(!x.has(m))W2(m,!1)}else{let b2=W1(m),E=x.has(m)?X1.get(m):void 0,C=Math.max(1,Math.floor(G1/H0)),v=E??b2;if(E===void 0&&C<b2&&t>0)v=C,s1.add(m);if(X1.get(m)!==v)y1(m,v),X1.set(m,v);T1+=2+v,U2.set(m,[H2,H2.count])}H2.visible=!0,L1.add(m),d1.setXYZ(H2.count,B[m]+M[m],V1(f1),T1),d1.needsUpdate=!0,H2.setMatrixAt(H2.count++,x1(f1)),H2.instanceMatrix.needsUpdate=!0}for(let d of x)if(!L1.has(d)&&$1.has(d)){if(X1.has(d))y1(d,0),X1.delete(d);W2(d,!0)}for(let d of T.values())d.userData.pre.count=d.count,d.userData.pre.visible=d.visible;if(U1=b.filter((d)=>!L1.has(d[1])).length,x=L1,t=G1,n++,K(),s1.size&&!j1)j1=setTimeout(C1,e1)}let s1=new Set,U2=new Map,e1=60,j1=0;function C1(){j1=0;let Z1=A?.[1];for(let G1 of s1){let a=U2.get(G1);if(!x.has(G1)||!a||!Z1){s1.delete(G1);continue}let g1=W1(G1),B2=X1.get(G1)??g1,Z2=B2>=Z1?g1:Math.min(g1,Math.max(B2+1,Math.round(B2*1.04)));if(Z2>=g1)Z2=g1,s1.delete(G1);y1(G1,Z2),X1.set(G1,Z2);let[E2,N2]=a,X2=E2.geometry.attributes.treeInfo;X2.setZ(N2,k.detail+2+Z2),X2.needsUpdate=!0}if(s1.size)j1=setTimeout(C1,e1);else n++;K()}if(D8((Z1,G1)=>{k=v3[G1.treeDetail]||v3[2],t=0,k8.treeClumps.value=G1.treeDetail>0?1:0;let a=!G1.treeDetail;if(Q1){if(a===f)N1++,e=null;else if(a!==e)Q1(a,!0)}if(A)J2(...A)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:k8,stats:()=>({kept:X.length,shown:x.size,wanted:I1,hullIn:U1,rising:s1.size,fading:X1.size,shadowSpan:k8.treeShadowSpan.value,c:[...X1.values()].sort((Z1,G1)=>Z1-G1)})};return{group:W,update:J2,get version(){return n},loaded:m1.then(()=>{},()=>{}),coarse(Z1){if(Z1===p)return;p=Z1;for(let G1 of c)G1.geometry.setIndex(Z1?G1.userData.coarse:G1.userData.full)},cut(Z1){if(Z1!==t1&&(Z1||t1))E1(Z1)},season(Z1,G1){if(G1!==void 0)k8.treeDay.value=G1},renderShadow(Z1,G1,a){if(!q)return;let g1=a.layers.mask,B2=G1.background,Z2=Z1.autoClear;k8.treeDepth.value=1,a.layers.set(3),G1.background=null,Z1.autoClear=!1,Z1.render(G1,a),k8.treeDepth.value=0,a.layers.mask=g1,G1.background=B2,Z1.autoClear=Z2}}}var a7=()=>Q8.tier!=="low",w4="2",B0=new Map;function v4($,J){if(!B0.has($))B0.set($,n2($+"facade-layout.json"+t7(J),{tries:3}).catch((K)=>{throw B0.delete($),K}));return B0.get($)}var t7=($)=>($?$+"&":"?")+"atlas="+w4;async function t0($,J,K,N){let U=["colour"+K,"mask"+K,...$.includes("tsinghua")?[]:["sky"]],[Q,...H]=await Promise.all([v4($,J),...U.map((V)=>j8(()=>M8($+"facade-"+V+".webp"+t7(J),{priority:N}),{tries:3}))]);for(let V of H)V.anisotropy=4;return{textures:H,layout:Q}}var e7="orbit-worker.js?v=overview11";async function e0($,J){let K=globalThis.campusWorkers?.pop()||null;if(!K&&typeof Worker==="function")K=new Worker(e7),K.onerror=(X)=>{X.preventDefault?.(),K.failed=!0};let N=await J,U=N.geometryRevision?"?v="+encodeURIComponent(N.geometryRevision):"",Q=$+"campus.bin.gz"+U,H=()=>n2(Q,{read:"blob",options:{cache:"reload"},tries:3}),V=T3($+"campus-first.bin.gz"),W=n2(V||Q,{read:"blob",fetcher:O8}).then((X)=>({blob:X}),(X)=>({error:X}));return{catalog:N,geometry:W,appearance:()=>t0($,U,"-preview").then((X)=>({atlas:X,full:!1}),()=>t0($,U,"").then((X)=>({atlas:X,full:!0}))).catch((X)=>{return console.warn("Building appearance",$,X),null}),revision:U,reload:H,full:V?()=>n2(Q,{read:"blob",tries:3}):null,worker:K}}function x4($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function $5($,J,K,N,U,Q,H,V,W=()=>""){let{catalog:G,revision:_}=J,X=G.models,O=R7($,G,H,Q,K),B=new Uint8Array(X.length),M=new R1.DataTexture(B,X.length,1,R1.RedFormat,R1.UnsignedByteType);M.needsUpdate=!0;let z=new R1.TextureLoader,P=()=>Q8.tier==="low"?1:4,S=z.load("art/3d/materials-preview.webp",K);S.anisotropy=P();let I=new R1.DataTexture(Uint8Array.from(X.flatMap((D)=>[w0[D.id]||0,Math.round(255*x4(W(D.id))),Math.round(255*(D.wallLum??0.5)),255])),X.length,1,R1.RGBAFormat);I.needsUpdate=!0;let L=(D)=>X.flatMap((j)=>j[D]?[...j[D].map((y)=>Math.min(255,Math.round(y*128))),255]:[0,0,0,0]),T=X.flatMap((D)=>D.roofSw!==void 0?[D.roofSw,0,0,255]:[0,0,0,0]),q=new R1.DataTexture(Uint8Array.from([...L("tone"),...L("roofTone"),...T]),X.length,3,R1.RGBAFormat);q.needsUpdate=!0;let A=!1,k=!1,c=X.some((D)=>w0[D.id]),f={...Q,...U7,...k7(X,H),finishes:{value:I},tones:{value:q},masonry:{value:S},masonryReady:{value:0},palette:{value:S},paletteNormal:{value:S},paletteDetail:{value:0},visibility:{value:M},count:{value:X.length},clipLo:{value:Array.from({length:8},()=>new R1.Vector3)},clipHi:{value:Array.from({length:8},()=>new R1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},e=new Float32Array(X.length*8),N1=new Set(X3.flatMap((D)=>D.replaces||[]));for(let[D,j]of X.entries())e.set(j.bounds.slice(0,3),D*8),e[D*8+3]=N1.has(j.id)?1:0,e.set(j.bounds.slice(3).map((y,o)=>Math.max(0.01,y-j.bounds[o])),D*8+4);let Q1=new R1.DataTexture(e,2,X.length,R1.RGBAFormat,R1.FloatType);Q1.needsUpdate=!0,Object.assign(f,{boxTexture:{value:Q1},facadeCrisp:{value:a7()},faceColour:{value:S},faceMask:{value:S},faceSky:{value:S},faceColourPrev:{value:S},faceMaskPrev:{value:S},faceSwap:{value:1},faceSkyWeight:{value:new R1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:S},faceGutter:{value:2},faceAtlas:{value:new R1.Vector2(1,1)}});let p=new Map;D8(()=>{f.facadeCrisp.value=a7(),p.clear(),S.anisotropy=P(),S.needsUpdate=!0,K()});function w(D,j,y){if(Date.now()<(p.get(D)||0))return;p.set(D,1/0),M8(j,{priority:"low",flipY:!0}).then((o)=>{if(Y){o.dispose();return}o.anisotropy=P(),y(o),K()},()=>p.set(D,Date.now()+30000))}let x=!1,t=0;function n(D){if(D.value>0)return;let j=performance.now();D.value=0.001;let y=(o)=>{if(Y)return;let _1=Math.min(1,Math.max(0,(o-j)/450));if(D.value=Math.max(0.001,1-(1-_1)*(1-_1)*(1-_1)),K(),_1<1)requestAnimationFrame(y)};requestAnimationFrame(y)}function I1({textures:[D,j,y],layout:o}){if(f.faceReady.value){if(f.faceColourPrev.value!==S)f.faceColourPrev.value.dispose(),f.faceMaskPrev.value.dispose();if(f.faceColourPrev.value=f.faceColour.value,f.faceMaskPrev.value=f.faceMask.value,f.faceSky.value!==S)f.faceSky.value.dispose();let _1=performance.now(),w1=[f.faceColour.value,f.faceMask.value];f.faceSwap.value=0;let u1=(Y2)=>{if(Y)return;let r1=Math.min(1,Math.max(0,(Y2-_1)/450));if(f.faceSwap.value=1-(1-r1)*(1-r1)*(1-r1),K(),r1<1)return requestAnimationFrame(u1);if(f.faceColourPrev.value===w1[0]){for(let G2 of w1)G2.dispose();f.faceColourPrev.value=f.faceMaskPrev.value=S}};requestAnimationFrame(u1)}if(f.faceRects.value===S){let _1=new Map(o.ids.map((Y2,r1)=>[Y2,r1])),w1=new Float32Array(X.length*20);for(let[Y2,r1]of X.entries()){let G2=_1.get(r1.id);if(G2!==void 0)w1.set(o.rects.slice(G2*20,G2*20+20),Y2*20)}let u1=new R1.DataTexture(w1,5,X.length,R1.RGBAFormat,R1.FloatType);u1.needsUpdate=!0,f.faceRects.value=u1,f.faceAtlas.value.set(...o.size),f.faceGutter.value=o.gutter}f.faceColour.value=D,f.faceMask.value=j,f.faceSky.value=y||S,n(f.faceReady)}function U1(D,j=!1){let y=D?H.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(j)y.SOLID=1;return new R1.ShaderMaterial({side:R1.DoubleSide,uniforms:f,defines:y,vertexShader:`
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
        ${w7}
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
        ${H8}
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;varying float roofSw,landmarked;
        uniform float facadeCrisp;
        #else
        varying vec4 vRoof;
        #endif
        ${G7}
        #ifdef FACADES
        ${v7}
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
        }`})}let X1=U1(!0),b1=U1(!1),u=U1(!0,!0),V1=U1(!1,!0);m0(b1),m0(V1);let x1=!1,P1=!1,m1=null;function W2(){if(P1||Y)return;P1=!0;let D=new R1.BufferGeometry;D.setAttribute("position",new R1.Float32BufferAttribute(new Float32Array(9),3)),D.setAttribute("tint",new R1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),D.setAttribute("owner",new R1.Float32BufferAttribute(new Float32Array(3),1)),D.setAttribute("roofNormal",new R1.Int8BufferAttribute(new Int8Array(12),4,!0));let j=new R1.Group;j.add(new R1.Mesh(D,V1),new R1.Mesh(D,u));for(let y of j.children)y.frustumCulled=!1;a8(j,()=>{if(D.dispose(),Y)return;x1=!0,s(),K()})}let t1=()=>new Set($1.map((D)=>D.owner));function s(){if(!x1)return;let D=t1(),j=new Set;for(let w1 of i.keys())j.add(w1);let y=(w1,u1)=>{let Y2=!j.has(w1)&&B[w1]===255,r1=Y2&&!D.has(w1)?V1:Y2?W1(w1,u1):b1;if(!Array.isArray(r1)&&u1.geometry.groups.length)u1.geometry.clearGroups(),u1.geometry.userData.splitKey=null;if(u1.material!==r1){u1.material=r1;let G2=Array.isArray(r1)?b1:r1;for(let g2 of u1.children)if(g2.material===b1||g2.material===V1)g2.material=G2}};for(let[w1,u1]of j1)y(w1,u1);let o=A1?.requested();if(o!=null&&A1.showing(o))for(let w1 of A1.meshes())y(o,w1);let _1=(w1)=>j.has(w1)||D.has(w1);if(m1)for(let[w1,u1]of e1.entries())E1(u1,m1[w1],_1);if(m)E1(m,null,_1,j.size+D.size)}let r=[u,X1];function E1(D,j,y,o){let _1=D.geometry,w1=u,u1=null,Y2=j?j.some(y):o>0;if(Y2&&!T1.size)w1=X1;else if(Y2){w1=r,u1=[];let r1=(G2,g2)=>{let T2=T1.get(G2);if(!T2||!T2[1])return;let z2=u1.at(-1);if(z2&&z2[2]===g2&&z2[0]+z2[1]===T2[0])z2[1]+=T2[1];else u1.push([T2[0],T2[1],g2])};if(j)for(let G2 of j)r1(G2,y(G2)?1:0);else for(let G2 of T1.keys())r1(G2,y(G2)?1:0)}if(!u1&&!_1.groups.length){D.material=w1;return}if(_1.clearGroups(),u1)for(let[r1,G2,g2]of u1)_1.addGroup(r1,G2,g2);D.material=w1}function W1(D,j){let y=$1.slice(0,8).filter((u1)=>u1.owner===D).map((u1)=>u1.box),o=y.map((u1)=>u1.join(",")).join(";"),_1=j.geometry,w1=j.userData.split;if(w1?.key!==o){let u1=_1.getAttribute("position").array,Y2=_1.index?.array,r1=Y2?Y2.length:_1.getAttribute("position").count,g2=[],T2=-1,z2=0,m2=($8)=>{if(T2>=0&&T2<2&&$8>z2)g2.push([z2,$8-z2,T2])};for(let $8=0;$8<r1/3;$8++){let L8=Y2?Y2[$8*3]*3:$8*9,G8=Y2?Y2[$8*3+1]*3:$8*9+3,l8=Y2?Y2[$8*3+2]*3:$8*9+6,b8=!0,c2=!1;for(let h2 of y){let C8=!1,K3=!0;for(let B8=0;B8<3;B8++){let o8=u1[L8+B8],_3=u1[G8+B8],O3=u1[l8+B8];if(o8<h2[B8]-0.01&&_3<h2[B8]-0.01&&O3<h2[B8]-0.01||o8>h2[B8+3]+0.01&&_3>h2[B8+3]+0.01&&O3>h2[B8+3]+0.01)C8=!0;if(!(Math.min(o8,_3,O3)>h2[B8]+0.01&&Math.max(o8,_3,O3)<h2[B8+3]-0.01))K3=!1}if(K3){c2=!0;break}if(!C8)b8=!1}let a1=c2?T2===1?1:2:b8?0:1;if(a1!==T2)m2($8*3),T2=a1,z2=$8*3}m2(r1);let E8=[];for(let $8 of g2){let L8=$8[2]===0&&$8[1]<3000?[$8[0],$8[1],1]:$8,G8=E8.at(-1);if(G8&&G8[2]===L8[2]&&L8[0]-G8[0]-G8[1]<=(L8[2]===1?3000:0))G8[1]=L8[0]+L8[1]-G8[0];else E8.push([...L8])}w1=j.userData.split={key:o,groups:E8,materials:w1?.materials||[V1,b1]}}if(_1.userData.splitKey!==o||!_1.groups.length){_1.clearGroups();for(let[u1,Y2,r1]of w1.groups)_1.addGroup(u1,Y2,r1);_1.userData.splitKey=o}return w1.materials}let M1=new R1.BufferGeometry;M1.setAttribute("position",new R1.Float32BufferAttribute(new Float32Array(9),3)),M1.setAttribute("tint",new R1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),M1.setAttribute("owner",new R1.Float32BufferAttribute(new Float32Array(3),1));let y1=new R1.Mesh(M1,X1);y1.frustumCulled=!1,$.add(y1);let J2,s1=null,U2=0,e1=[],j1=new Map,C1=new Map,Z1=new R1.Vector3,G1=new R1.Matrix4,a=new R1.Frustum,g1=new R1.Frustum,B2=new R1.Frustum,Z2=new R1.Matrix4,E2=new R1.Vector3,N2=new R1.Vector2,X2=X.map((D)=>new R1.Box3(new R1.Vector3(...D.bounds.slice(0,3)),new R1.Vector3(...D.bounds.slice(3)))),k2=X2.map((D)=>D.getSize(new R1.Vector3).length()),r2=new Map,p2=3,K2=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),Q2=new Set,k1=[],_2=[],V2=new Set,Y=!1,F=!1,b=new Float64Array(X.length),Y1=new Set,$1=[],L1=new Set;for(let D=0;D<X.length;D++){let j=X[D],y=Math.floor(j.origin[0]/180)+","+Math.floor(j.origin[2]/180);if(!C1.has(y))C1.set(y,[]);C1.get(y).push({index:D,origin:j.origin,count:j.count,offset:j.offset,retint:j.retint,bounds:j.bounds})}function d(D,j){let y=new R1.BufferGeometry;if(y.setAttribute("position",new R1.BufferAttribute(D.position,3)),y.setAttribute("tint",new R1.BufferAttribute(D.tint,4,!0)),y.setAttribute("owner",new R1.BufferAttribute(D.owner,1)),D.roof)y.setAttribute("roofNormal",new R1.BufferAttribute(D.roof,4,!0));if(D.index)y.setIndex(new R1.BufferAttribute(D.index,1));if(D.box&&D.box[0]<=D.box[3]){let _1=D.box;y.boundingBox=new R1.Box3(new R1.Vector3(_1[0],_1[1],_1[2]),new R1.Vector3(_1[3],_1[4],_1[5])),y.boundingSphere=y.boundingBox.getBoundingSphere(new R1.Sphere)}else g7(y,D.position);let o=new R1.Mesh(y,j);if(o.renderOrder=t8,j===X1)o.layers.enable(2),$.add(o);else a8(o,()=>{if(!o.userData.gone)$.add(o),K()});return o}let m=null,f1=!1;function H2(D,j,y){let o=new R1.BufferGeometry;o.setAttribute("position",new R1.BufferAttribute(D.position,3)),o.setAttribute("tint",new R1.BufferAttribute(D.tint,4,!0)),o.setAttribute("owner",new R1.BufferAttribute(D.owner,1));let _1=D.position;for(let[u1,[Y2,r1]]of j.entries()){let G2=new R1.BufferGeometry;for(let z2 of["position","tint","owner"])G2.setAttribute(z2,o.getAttribute(z2));G2.setDrawRange(Y2,r1);let g2=G2.boundingBox=new R1.Box3;if(y&&r1)g2.min.fromArray(y,u1*6),g2.max.fromArray(y,u1*6+3);else for(let z2=Y2;z2<Y2+r1;z2++)g2.expandByPoint(Z1.set(_1[z2*3],_1[z2*3+1],_1[z2*3+2]));G2.boundingSphere=g2.getBoundingSphere(new R1.Sphere);let T2=new R1.Mesh(G2,X1);T2.renderOrder=t8,T2.layers.enable(2),$.add(T2),e1.push(T2)}let w1=[...C1.values()];if(w1.length===j.length)m1=w1.map((u1)=>u1.map((Y2)=>Y2.index));if(y){o.boundingBox=new R1.Box3;for(let u1 of e1)o.boundingBox.union(u1.geometry.boundingBox);o.boundingSphere=o.boundingBox.getBoundingSphere(new R1.Sphere)}else o.computeBoundingBox(),o.computeBoundingSphere();m=new R1.Mesh(o,X1),m.renderOrder=t8,m.visible=!1,$.add(m);for(let u1 of Y1)C(u1,!0);for(let u1 of new Set($1.map((Y2)=>Y2.owner)))g(u1)}let d1=new Map,T1=new Map;function b2(D=(j)=>X[j].count){T1.clear();let j=0;for(let y of C1.values())for(let o of y){let _1=D(o.index);T1.set(o.index,[j,_1*3]),j+=_1*3}}b2();function E(D,j){let[y,o]=T1.get(j);D.addUpdateRange(y*3,o*3),D.needsUpdate=!0}function C(D,j){if(!m)return;let y=m.geometry.getAttribute("position"),o=y.array,[_1,w1]=T1.get(D);if(j&&!d1.has(D)){if(!w1)return;d1.set(D,o.slice(_1*3,(_1+w1)*3));for(let u1=_1+1;u1<_1+w1;u1++)o.copyWithin(u1*3,_1*3,_1*3+3);E(y,D)}else if(!j&&d1.has(D))o.set(d1.get(D),_1*3),d1.delete(D),E(y,D)}let v=new Map;function g(D){if(!m)return;let j=m.geometry.getAttribute("position"),y=j.array,o=v.get(D);if(o)o.idx.forEach((r1,G2)=>y.set(o.keep.subarray(G2*3,G2*3+3),r1*3)),v.delete(D);let _1=$1.filter((r1)=>r1.owner===D).map((r1)=>r1.box),w1=[],[u1,Y2]=T1.get(D);if(_1.length)for(let r1=u1;r1<u1+Y2;r1+=3){let G2=(y[r1*3]+y[r1*3+3]+y[r1*3+6])/3,g2=(y[r1*3+1]+y[r1*3+4]+y[r1*3+7])/3,T2=(y[r1*3+2]+y[r1*3+5]+y[r1*3+8])/3;if(_1.some((z2)=>G2>z2[0]&&G2<z2[3]&&g2>z2[1]&&g2<z2[4]&&T2>z2[2]&&T2<z2[5]))w1.push(r1,r1+1,r1+2)}if(w1.length){let r1=new Float32Array(w1.length*3);w1.forEach((G2,g2)=>r1.set(y.subarray(G2*3,G2*3+3),g2*3));for(let G2=0;G2<w1.length;G2+=3){let g2=w1[G2]*3;for(let T2 of[w1[G2+1],w1[G2+2]])y.set(y.subarray(g2,g2+3),T2*3)}v.set(D,{idx:w1,keep:r1})}E(j,D)}let h=new Set,H1=0,q1=null,i=new Map,B1=[];function S1(D){H1=0,B1.length=0,$.updateMatrixWorld();for(let[j,y]of i){B1.push(X2[j].clone().applyMatrix4($.matrixWorld));let o=Math.min(1,q3(y,D,y.duration||200)/(y.duration||200));if(B[j]=Math.round(y.from+(y.to-y.from)*o),o===1){if(i.delete(j),!y.to&&j1.has(j))j1.get(j).visible=!1;y.done?.()}}if(M.needsUpdate=!0,s(),K.damage)K.damage(B1);else K();if(i.size)H1=requestAnimationFrame(S1)}function o1(D,j,y=0){if(Y1.has(D))return;let o=j?255:0;if(i.get(D)?.to===o||!i.has(D)&&B[D]===o)return;if(y&&!o){if(i.delete(D),B[D]=0,M.needsUpdate=!0,s(),y>1)K();return}if(i.set(D,{from:B[D],to:o,start:performance.now(),duration:200}),s(),!H1)H1=requestAnimationFrame(S1)}function n1(){s();for(let D of h){let j=j1.get(D);if(j)j.visible=!A1.showing(D);let y=j||A1.showing(D)?255:0;o1(D,y!==0)}K()}let A1=S7(X,_,(D)=>d(D,b1),(D)=>{D.userData.gone=!0,$.remove(D),D.geometry.dispose()},n1);function c1(D){let j=j1.get(D);if(!j)return;j.userData.gone=!0,$.remove(j),j.geometry.dispose();for(let y of j.children)y.geometry.dispose();j1.delete(D),B[D]=0,M.needsUpdate=!0}let F1=(D)=>u2().midModels&&X[D].mid||0,$2=(D)=>F1(D)||X[D].detail;function L2(){if(!V()||!F||Y)return;while(Q2.size<p2){let D=(o)=>!j1.has(o)&&!V2.has(o)&&!Q2.has(o),j=k1.find(D)??_2.find(D);if(j===void 0)return;Q2.add(j);let y=X[j];J2.postMessage({key:j,url:H+"models/"+y.file+(F1(j)?".mid.bin.gz?v="+G.midRevision:".bin.gz"+_),roofs:!0,glazing:!0,groups:[[{index:j,origin:y.origin,offset:0,count:$2(j),retint:y.retint}]]})}}function A2(D){if(Y||F)return;if(++U2>=3){console.error(H+"campus.bin.gz",D),U();return}J.full=null,console.warn("Retrying overview",H,D),setTimeout(()=>{if(Y)return;J.reload().then((j)=>{s1={...s1,compressed:j},J2.postMessage(s1)},(j)=>{console.error(H+"campus.bin.gz",j),U()})},N0(U2))}function P2(){if(J.worker?.failed)J.worker.terminate();J2=J.worker&&!J.worker.failed?J.worker:new Worker(e7),J.worker=null,J2.onmessage=O2,J2.onerror=(D)=>{if(D.preventDefault?.(),J2.terminate(),Y)return;if(++w2>=3){console.error("Geometry worker",H,D.message),U();return}setTimeout(()=>{if(Y)return;if(P2(),Q2.clear(),!F&&s1)J2.postMessage(s1);else L2();if(S2&&!M2)U3.then(y2)},N0(w2))}}let w2=0;function O2({data:D}){if(Y)return;if(D.error){if(D.key==="base"){A2(D.error);return}if(D.key==="full"){q2(D.error);return}let j=D.key,y=(r2.get(j)||0)+1;if(r2.set(j,y),V2.add(j),Q2.delete(j),y<3)setTimeout(()=>{V2.delete(j),L2()},y*1200);L2();return}if(D.batch){if(D.key==="base")$.remove(y1),M1.dispose();if(D.key==="full"){A8(D);return}if(D.key==="base"&&D.counts)b2((j)=>D.counts[j]);if(D.key==="base"&&D.ranges)H2(D.batch,D.ranges,D.boxes);else if(D.key==="base"){let j=d(D.batch,X1);e1.push(j)}else if(k1.includes(D.key)||_2.includes(D.key)){let j=k1.includes(D.key),y=d(D.batch,b1);if(j1.set(D.key,y),y.visible=j&&!A1.showing(D.key),j)o1(D.key,!0);let o=x7(X[D.key],D.key,H);if(o){let _1=new R1.Mesh(o,b1);_1.renderOrder=t8,y.add(_1)}s()}K()}if(D.done){if(D.key==="full")return;if(D.key==="base"){if(!F)F=!0,N(),W2();if(J.full&&!S2)S2=!0,U3.then(y2)}else Q2.delete(D.key);L2()}}let S2=!1,M2=!1,t2=0;function y2(){if(Y)return;J.full().then((D)=>{if(!Y)J2.postMessage({key:"full",compressed:D,groups:[...C1.values()],merged:!0})},q2)}function q2(D){if(Y)return;if(++t2<3)setTimeout(y2,N0(t2));else console.warn("Full overview",H,D?.message||D)}function A8({batch:D,ranges:j,boxes:y}){if(Y||!D||M2)return;M2=!0;for(let o of e1)$.remove(o),o.geometry.dispose();if(e1.length=0,m)$.remove(m),m.geometry.dispose(),m=null;d1.clear(),v.clear(),b2(),H2(D,j,y),m.visible=f1;for(let o of e1)o.visible=!f1;s(),K()}P2(),J.geometry.then(({blob:D,error:j})=>{if(j){console.error("Overview geometry",H,j),U();return}s1={key:"base",compressed:D,groups:[...C1.values()],merged:!0},J2.postMessage(s1)});let j2=X2.reduce((D,j)=>D.union(j),new R1.Box3),s2=null;function Z8(){return s2??=J.appearance().then((D)=>{if(!D||Y)return;if(x){for(let j of D.atlas.textures)j.dispose();return}I1(D.atlas),x=D.full,K()}),s2}J.geometry=null;let f8=!1;function J1(){if(f8||!q1||Y)return;f8=!0,queueMicrotask(()=>{if(f8=!1,!Y)D1.update(...q1)})}let D1={inView(D){return D.updateMatrixWorld(),a.setFromProjectionMatrix(G1.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse)),a.intersectsBox(j2)},requestAppearance:Z8,surfaces(){return m?{position:m.geometry.getAttribute("position").array,owner:m.geometry.getAttribute("owner").array,models:X}:null},setWide(D){if(f1=D,!m||m.visible===D)return;m.visible=D;for(let j of e1)j.visible=!D},shadowPass(D){if(!m)return;if(f1){if(D)m.layers.enable(2);else m.layers.disable(2);return}m.visible=D;for(let j of e1)j.visible=!D;if(D)m.layers.enable(2);else m.layers.disable(2)},update(D,j,y,o){if(q1=[D,j,y,o],G1.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),a.setFromProjectionMatrix(G1),!s2&&a.intersectsBox(j2))t3.then(Z8);let _1=y/Math.max(1,j.clientHeight);if(F&&_1<1.5)O(a);if(Z1.copy(E2).project(D),E2.copy(D.position),Math.hypot(Z1.x,Z1.y)<2)N2.set(-Z1.x,-Z1.y);else N2.set(0,0);if(N2.lengthSq()>0.000001)N2.normalize();Z2.makeScale(0.5555555555555556,0.5555555555555556,1),Z2.elements[12]=-N2.x*0.35,Z2.elements[13]=-N2.y*0.35,g1.setFromProjectionMatrix(Z2.multiply(G1));let w1=[],u1=[];for(let a1=0;a1<X.length;a1++){let h2=X[a1];if(Y1.has(a1)||L1.has(a1)||!g1.intersectsBox(X2[a1]))continue;let C8=k2[a1]*j.clientHeight/y,K3=h.has(a1),B8=h2.id===o;if(C8<(K3?58:62)&&!B8)continue;Z1.fromArray(h2.origin).project(D);let o8=Math.hypot(Z1.x,Z1.y);if(!a.intersectsBox(X2[a1])){u1.push([C8/(1+0.8*o8)*(1+0.6*Math.max(0,(Z1.x*N2.x+Z1.y*N2.y)/Math.max(o8,0.001))),a1]);continue}w1.push([B8?1/0:C8,a1,K3])}w1.sort((a1,h2)=>h2[0]-a1[0]),u1.sort((a1,h2)=>h2[0]-a1[0]);let{triangleBudget:Y2,nearModels:r1,textureSize:G2}=u2(),g2=G2>=1024;k1=[];let T2=0;if(K2)w1.length=u1.length=0;for(let[,a1]of w1){if(k1.length&&(T2+$2(a1)>Y2||k1.length>=r1))continue;k1.push(a1),T2+=$2(a1)}_2=[];let z2=0;for(let[,a1]of u1){if(_2.length>=r1/2||z2+$2(a1)>Y2*0.5)break;_2.push(a1),z2+=$2(a1)}let m2=new Set(k1);if(h=m2,g2&&F&&!x&&Date.now()>=t)t=1/0,R3.then(()=>t0(H,_,"","low")).then((a1)=>{if(Y)return;I1(a1),x=!0,K()}).catch(()=>{t=Date.now()+30000});if(F&&!k)k=!0,R3.then(()=>{if(Y)return;let a1=M7();if(a1.albedo!=="materials-preview")w(a1.albedo,"art/3d/"+a1.albedo+".webp",(h2)=>{f.palette.value=h2});if(a1.normal)w(a1.normal,"art/3d/"+a1.normal+".webp",(h2)=>{f.paletteNormal.value=h2,n(f.paletteDetail)})});if(F&&c&&!f.masonryReady.value&&!A)A=!0,R3.then(()=>Z0("campus-masonry")).then((a1)=>{if(Y)return;f.masonry.value=a1,n(f.masonryReady),K()}).catch(()=>{}).finally(()=>{A=!1});let E8=null,$8=1/0;if(_1<0.125)for(let a1 of k1){if(!X[a1].parts)continue;Z1.fromArray(X[a1].origin).project(D);let h2=X[a1].id===o?0:Math.hypot(Z1.x,Z1.y)*(A1.showing(a1)?0.8:1);if(h2<0.9&&h2<$8)$8=h2,E8=a1}A1.update(E8);let L8=performance.now(),G8=new Set(_2);for(let a1 of k1)b[a1]=L8;let l8=[...j1.keys()].filter((a1)=>!m2.has(a1)&&!i.has(a1)).sort((a1,h2)=>G8.has(h2)-G8.has(a1)||b[h2]-b[a1]),b8=0,c2=Y2*(Q8.tier==="low"?0.6:1);for(let a1 of l8)if((b8+=$2(a1))>c2)c1(a1);Z2.makeScale(0.7407407407407407,0.7407407407407407,1),B2.setFromProjectionMatrix(Z2.multiply(G1));for(let[a1,h2]of j1){let C8=m2.has(a1)||a.intersectsBox(X2[a1])?0:B2.intersectsBox(X2[a1])?2:1;o1(a1,m2.has(a1),C8),h2.visible=(m2.has(a1)||B[a1]>0)&&!A1.showing(a1)}L2()},inspect(D){let j=X.findIndex((y)=>y.id===D);return{index:j,replaced:Y1.has(j),mask:B[j],near:j1.has(j),nearVisible:j1.get(j)?.visible,parts:A1.showing(j),partMeshes:A1.meshes().length,desired:k1.includes(j),ahead:_2.includes(j),pending:[...Q2]}},debugLevel(D){for(let[j,y]of j1)B[j]=D===null?h.has(j)?255:0:D,y.visible=B[j]>0&&!A1.showing(j);i.clear(),M.needsUpdate=!0,s(),K()},streaming(){let D=(j)=>[...j].map((y)=>X[y].id);return{atlas:x?"full":f.faceReady.value>0?"preview":"none",desired:D(k1),ahead:D(_2),near:D(j1.keys()),pending:D(Q2),failed:D(V2),triangles:k1.reduce((j,y)=>j+$2(y),0),inView:X.map((j,y)=>[j.id,g1.intersectsBox(X2[y]),a.intersectsBox(X2[y]),Math.round(k2[y]*q1[1].clientHeight/q1[2]),$2(y),B[y],Y1.has(y),j.file,j.bounds.map((o)=>Math.round(o))]).filter((j)=>j[2]).map((j)=>j.join("|"))}},level(D){let j=X.findIndex((y)=>y.id===D);if(j<0||Y1.has(j)||i.has(j)||A1.showing(j)||A1.requested()===j)return null;return B[j]===255&&j1.get(j)?.visible?"near":B[j]===0?"far":null},yieldTo(D){let j=X.findIndex((y)=>y.id===D);if(j<0||L1.has(j))return;L1.add(j),J1()},replace(D,j,y=0){let o=X.findIndex((w1)=>w1.id===D);if(o<0)return!1;L1.delete(o);let _1=j&&y?D1.level(D):null;if(_1){if(Y1.add(o),k1=k1.filter((w1)=>w1!==o),h.delete(o),_1==="far")c1(o);if(_1==="near")C(o,!0),i.set(o,{from:255,to:0,start:performance.now(),duration:y,done:()=>{if(Y1.has(o))c1(o),B[o]=255,M.needsUpdate=!0,s()}});else i.set(o,{from:0,to:255,start:performance.now(),duration:y,done:()=>{if(Y1.has(o))C(o,!0),s()}});if(s(),!H1)H1=requestAnimationFrame(S1);return K(),J1(),!0}if(j){if(Y1.add(o),i.delete(o),k1=k1.filter((w1)=>w1!==o),h.delete(o),c1(o),B[o]=255,A1.showing(o)||A1.requested()===o)A1.update(null);C(o,!0)}else Y1.delete(o),i.delete(o),B[o]=0,C(o,!1);return M.needsUpdate=!0,s(),K(),J1(),!0},clip(D,j,y){let o=X.findIndex((_1)=>_1.id===D);if(o<0)return!1;if($1=$1.filter((_1)=>_1.owner!==o||!j.includes(_1.box)),y)for(let _1 of j)$1.push({owner:o,box:_1});if($1.length>8)console.warn("Too many clip boxes",$1.length);return $1.slice(0,8).forEach((_1,w1)=>{f.clipLo.value[w1].fromArray(_1.box,0),f.clipHi.value[w1].fromArray(_1.box,3),f.clipOwner.value[w1]=_1.owner}),f.clipCount.value=Math.min(8,$1.length),g(o),s(),K(),!0},pick(D){let j=D.intersectObjects([...j1.values()].filter((y)=>y.visible).concat(A1.meshes(),e1),!1);for(let y of j){let o=y.object.geometry.getAttribute("owner").getX(y.face.a);if((y.object===m||e1.includes(y.object))&&B[o])continue;return{id:X[o].id,distance:y.distance}}}};return D1}var J6="art/3d/landmarks-far.bin.gz",$6=($)=>$+3&-4;function g4($){let J=new Uint8Array($),K=new DataView($);if(J.length<12||String.fromCharCode(...J.subarray(0,8))!=="PKULMK01")throw Error("Not a landmark file");let N=K.getUint32(8,!0),{landmarks:U}=JSON.parse(new TextDecoder().decode(J.subarray(12,12+N))),Q=12+$6(N),H=(W,G)=>{let _=new W($,Q,G);return Q+=$6(_.byteLength),_},V=new Map;for(let{id:W,key:G,box:_,step:X,vertices:O,triangles:B}of U){let M=H(Uint16Array,3*O),z=H(Uint32Array,3*B),P=H(Uint8Array,12*B),S=new Float32Array(3*O);for(let T=0;T<3;T++)for(let q=0,A=0;q<O;q++)A=A+M[T*O+q]&65535,S[q*3+T]=_[T]+A*X;let I=new Float32Array(9*B),L=new Uint8Array(12*B);for(let T=0,q=0;T<3*B;T++){let A=q-z[T];if(A>=q)q=A+1;I[T*3]=S[A*3],I[T*3+1]=S[A*3+1],I[T*3+2]=S[A*3+2]}for(let T=0;T<4;T++)for(let q=0;q<B;q++){let A=P[T*B+q],k=q*12+T;L[k]=A,L[k+4]=A+P[(4+T)*B+q],L[k+8]=A+P[(8+T)*B+q]}V.set(W,{key:G,pos:I,paint:L,box:_})}return V}async function J5($){return g4(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}var W0={revision:"0d3e3c7bdd981d24"};function Z6($,J,K,N,U){let Q=Math.ceil(2*N/1.5),H=J-N,V=K-N,W=new Float32Array(Q*Q).fill(-1e4),G=new Float32Array(Q*Q).fill(-1e4),_=new Float32Array(Q*Q).fill(1e4),X=(B,M)=>[Math.floor((B-H)/1.5),Math.floor((M-V)/1.5)],O=(B,M,z,P,S,I)=>{let[L,T]=X(B,M),[q,A]=X(z,P);for(let k=Math.max(0,T);k<=Math.min(Q-1,A);k++)for(let c=Math.max(0,L);c<=Math.min(Q-1,q);c++){if(I&&!I(H+(c+0.5)*1.5,V+(k+0.5)*1.5))continue;let f=k*Q+c;if(S>W[f])W[f]=S}};for(let{position:B,owner:M,models:z}of $.meshes){let P=new Uint8Array(z.length);z.forEach((S,I)=>{if(U.has(S.id))P[I]=1});for(let S=0;S+8<B.length;S+=9){let I=B[S],L=B[S+2],T=B[S+3],q=B[S+5],A=B[S+6],k=B[S+8],c=Math.min(I,T,A),f=Math.max(I,T,A),e=Math.min(L,q,k),N1=Math.max(L,q,k);if(f<H||c>H+Q*1.5||N1<V||e>V+Q*1.5)continue;if(P[M[S/3]])continue;let Q1=(T-I)*(k-L)-(A-I)*(q-L);if(Math.abs(Q1)<0.0001)continue;let p=Math.max(B[S+1],B[S+4],B[S+7]);if(f-c<1.5&&N1-e<1.5){O(c,e,f,N1,p);continue}let w=Math.sign(Q1);O(c,e,f,N1,p,(x,t)=>w*((T-I)*(t-L)-(x-I)*(q-L))>=-0.6&&w*((A-T)*(t-q)-(x-T)*(k-q))>=-0.6&&w*((I-A)*(t-k)-(x-A)*(L-k))>=-0.6)}}for(let{id:B,bounds:M}of $.boxes||[]){if(U.has(B))continue;let z=(M[3]-M[0])*0.08,P=(M[5]-M[2])*0.08;O(M[0]+z,M[2]+P,M[3]-z,M[5]-P,M[4])}for(let[B,M,z,P,S]of $.trees||[]){if(Math.abs(B-J)>N+S||Math.abs(M-K)>N+S)continue;let[I,L]=X(B-S,M-S),[T,q]=X(B+S,M+S);for(let A=Math.max(0,L);A<=Math.min(Q-1,q);A++)for(let k=Math.max(0,I);k<=Math.min(Q-1,T);k++){let c=H+(k+0.5)*1.5-B,f=V+(A+0.5)*1.5-M;if(c*c+f*f>S*S)continue;let e=A*Q+k;G[e]=Math.max(G[e],z),_[e]=Math.min(_[e],P)}}return{n:Q,x0:H,z0:V,solid:W,crown:G,crownLow:_}}function x3($,J,K,N,U=!0,Q=null){let H=Math.PI/180,V=Math.cos(N*H),W=[Math.sin(K*H)*V,Math.sin(N*H),Math.cos(K*H)*V],[G,_,X,O,B,M]=J,z=Math.max(1,B-_),P=[],S=(Q1,p,w,x,t,n)=>{let I1=Q1*W[0]+p*W[2];if(I1<0.12)return;for(let U1=0;U1<5;U1++)for(let[X1,b1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let u=(U1+0.5)/5,V1=Math.min(1.5,z*0.3);P.push([w+(t-w)*u+Q1*0.6,_+V1+(z-V1)*X1*0.9,x+(n-x)*u+p*0.6,I1*b1])}};S(0,1,G,M,O,M),S(0,-1,G,X,O,X),S(1,0,O,X,O,M),S(-1,0,G,X,G,M);for(let Q1=0;Q1<3;Q1++)for(let p=0;p<3;p++)P.push([G+(O-G)*(Q1+0.5)/3,B+0.3,X+(M-X)*(p+0.5)/3,0.35]);if(Q)for(let Q1 of[-3,0,3])for(let p of[1.2,3.5,Math.min(z,8)]){let w=Q[0]+W[2]*Q1+W[0]*0.8,x=Q[1]-W[0]*Q1+W[2]*0.8;P.push([w,_+p,x,3])}let{n:I,x0:L,z0:T,solid:q,crown:A,crownLow:k}=$,c=-1e4;for(let Q1=0;Q1<q.length;Q1++){if(q[Q1]>c)c=q[Q1];if(A[Q1]>c)c=A[Q1]}let f=1.0499999999999998/Math.max(0.2,Math.hypot(W[0],W[2])),e=0,N1=0;for(let[Q1,p,w,x]of P){let t=0;for(let n=f;;n+=f){let I1=Q1+W[0]*n,U1=p+W[1]*n,X1=w+W[2]*n;if(U1>c)break;let b1=Math.floor((I1-L)/1.5),u=Math.floor((X1-T)/1.5);if(b1<0||u<0||b1>=I||u>=I)break;let V1=u*I+b1;if(U1<q[V1]+2){t=1;break}if(U&&U1<A[V1]&&U1>k[V1]){if(t+=0.3,t>=1){t=1;break}}}e+=t*x,N1+=x}return N1?e/N1:0}var M0=35,U0=20,Z5=14,X5=24;function X6($,J,K,N,{turn:U=!0,maxPitch:Q=M0,turnLimit:H=45,trees:V=!0,entrance:W=null}={}){let G=U?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((O)=>Math.abs(O)<=H):[0],_=[N];for(let O=Math.ceil((N+1)/5)*5;O<=Q;O+=5)_.push(O);let X={azimuth:K,pitch:N,hidden:x3($,J,K,N,V,W),cost:0};if(X.cost=X.hidden,X.hidden<0.08)return X;for(let O of G)for(let B of _){if(!O&&B===N)continue;let M=x3($,J,K+O,B,V,W),z=M+0.0045*Math.abs(O)+0.006*(B-N);if(z<X.cost)X={azimuth:K+O,pitch:B,hidden:M,cost:z}}return X}function K6($,J,K,{entrance:N=null,aspect:U=1,free:Q=1,shift:H=0,low:V=0.22,extent:W=0,least:G=22,wall:_=0,roof:X=1,over:O=X}={}){let B=J*Math.PI/180,M=K*Math.PI/180,z=Math.sin(B),P=Math.cos(B),S=Math.cos(B),I=-Math.sin(B),L=($[0]+$[3])/2,T=($[2]+$[5])/2,q=($[3]-$[0])/2,A=($[5]-$[2])/2,k=L,c=T;if(N)[k,c]=N;else if(Math.max(q,A)>10.5){let P1=0.92*Math.min(Math.abs(z)>0.001?q/Math.abs(z):1e9,Math.abs(P)>0.001?A/Math.abs(P):1e9);k=L+z*P1,c=T+P*P1}let f=0,e=0,N1=0;for(let P1 of[$[0],$[3]])for(let m1 of[$[2],$[5]])for(let W2 of[$[1],$[4]]){let t1=P1-k,s=m1-c,r=t1*S+s*I;f=Math.min(f,r),e=Math.max(e,r),N1=Math.max(N1,-(t1*z+s*P)*Math.sin(M)+(W2-$[1])*Math.cos(M))}let p=1.08*Math.min(e-f,N?90:1e9)/Math.max(U,0.8),w=N1/((0.47+V)*Q),x=W||Math.max(G,p,Math.min(w,1.5*Math.max(p,40)*Math.max(1,0.75/Q))),t=(_||$[4]-$[1])*Math.cos(M),n=Math.max(0,N1-t),I1=H-V*Q,U1=(P1)=>Math.max(0,(0.5-I1)*P1-t)/P1,b1=[((P1)=>Math.min(n/P1,U1(P1)))(x),U1(x)];if(b1[0]>O){if(x=Math.max(G,Math.min(x,t/Math.max(0.05,0.5-I1-X))),U1(x)>X)I1=Math.min(H+0.08,0.5-X-t/x)}let u=x*U,V1=Math.max(-u/6,Math.min(u/6,(f+e)/2)),x1=-I1*x/Math.max(0.2,Math.sin(M));return{target:[k-z*x1+S*V1,$[1],c-P*x1+I*V1],extent:x,entrance:[k,c],width:e-f,roof:[...b1,U1(x)]}}import*as a2 from"three";function Q6([$,J,K,N,U,Q],H){let V=-N,W=K,G=H($,J),_=U/2,X=Math.max(2,Math.round(U/3.6)),O=[];for(let B=0;B<=X;B++){let M=-_+0.15+(U-0.3)*B/X;for(let z of[-1,1]){let P=z*(Q/2-0.25),S=$+K*M+V*P,I=J+N*M+W*P;O.push([S,Math.min(G,H(S,I)-0.03),I,M,P])}}return O}var Y6={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},g3=48,B3=0.9,G0=1.12,b4=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],V6=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],y4=[0.25,0.2,0.06,0.24,0.28,0.1],K5={...z1,bikeExtras:{value:1},bikeScale:{value:0.05}},h4=`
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
}`,u4=`
${H8}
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
}`;function p4(){let $=[],J=[],K=[],N=[];function U(B,M,z,P,S,I,L){let T=[B,M,z,P];for(let q of[0,1,2,0,2,3])$.push(...T[q]),J.push(...S),N.push(I),K.push(...L?L[q]:[0,0])}U([-B3,0,0],[B3,0,0],[B3,G0,0],[-B3,G0,0],[0,0,1],0,[[-B3,0],[B3,0],[B3,G0],[-B3,G0]]);let Q=0.31,H=1.01;U([Q-0.02,H,-0.28],[Q+0.02,H,-0.28],[Q+0.02,H,0.28],[Q-0.02,H,0.28],[0,1,0],1),U([Q+0.02,H-0.025,-0.28],[Q+0.02,H-0.025,0.28],[Q+0.02,H+0.005,0.28],[Q+0.02,H+0.005,-0.28],[1,0,0],1),U([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let V=0.47,W=0.79,G=0.8,_=0.99,X=0.17;U([V,G,-X],[W,G,-X],[W,_,-X],[V,_,-X],[0,0,-1],3),U([W,G,X],[V,G,X],[V,_,X],[W,_,X],[0,0,1],3),U([W,G,-X],[W,G,X],[W,_,X],[W,_,-X],[1,0,0],3),U([V,G,X],[V,G,-X],[V,_,-X],[V,_,X],[-1,0,0],3),U([V,G,-X],[V,G,X],[W,G,X],[W,G,-X],[0,1,0],3);let O=new a2.InstancedBufferGeometry;return O.setAttribute("position",new a2.Float32BufferAttribute($,3)),O.setAttribute("normal",new a2.Float32BufferAttribute(J,3)),O.setAttribute("uv",new a2.Float32BufferAttribute(K,2)),O.setAttribute("part",new a2.Float32BufferAttribute(N,1)),O}function m4($,J){let K=[],N=[],U=[],Q=[0.3,0.72,0.74],H=[0.17,0.55,0.47];for(let[W,G,_,X,O,B]of $){let M=-X,z=_,P=J(W,G),L=(Q1,p,w)=>[W+_*Q1+M*p,P+w,G+X*Q1+z*p],T=(Q1)=>2.3+0.55*Math.cos(Math.PI*Q1/B),q=(Q1,p,w,x)=>{let t=[p[0]-Q1[0],p[1]-Q1[1],p[2]-Q1[2]],n=[w[0]-Q1[0],w[1]-Q1[1],w[2]-Q1[2]],I1=[t[1]*n[2]-t[2]*n[1],t[2]*n[0]-t[0]*n[2],t[0]*n[1]-t[1]*n[0]],U1=Math.hypot(...I1)||1;if(I1[1]<0)I1.forEach((X1,b1)=>I1[b1]=-I1[b1]);for(let X1 of[Q1,p,w])K.push(...X1),N.push(...x),U.push(I1[0]/U1,I1[1]/U1,I1[2]/U1)},A=(Q1,p,w,x,t)=>{q(Q1,p,w,t),q(Q1,w,x,t)},k=O/2,c=6,f=[...Array(7)].map((Q1,p)=>-B/2+B*p/6);for(let Q1=0;Q1<6;Q1++){let[p,w]=[f[Q1],f[Q1+1]];A(L(-k,p,T(p)),L(k,p,T(p)),L(k,w,T(w)),L(-k,w,T(w)),Q)}let e=Math.max(2,Math.round(O/3.6)),N1=Q6([W,G,_,X,O,B],J);for(let Q1=0;Q1<=e;Q1++){let p=-k+0.15+(O-0.3)*Q1/e;for(let w of[0,1]){let[,x,,,t]=N1[2*Q1+w],n=x-P;A(L(p-0.045,t,n),L(p+0.045,t,n),L(p+0.045,t,T(t)),L(p-0.045,t,T(t)),H),A(L(p,t-0.045,n),L(p,t+0.045,n),L(p,t+0.045,T(t)),L(p,t-0.045,T(t)),H)}for(let w=0;w<6;w++){let[x,t]=[f[w],f[w+1]];A(L(p-0.04,x,T(x)-0.12),L(p+0.04,x,T(x)-0.12),L(p+0.04,t,T(t)-0.12),L(p-0.04,t,T(t)-0.12),H)}}for(let Q1 of[-1,1]){let p=Q1*(B/2-0.25);A(L(-k,p,T(p)-0.2),L(k,p,T(p)-0.2),L(k,p,T(p)-0.02),L(-k,p,T(p)-0.02),H)}}let V=new a2.BufferGeometry;return V.setAttribute("position",new a2.Float32BufferAttribute(K,3)),V.setAttribute("color",new a2.Float32BufferAttribute(N,3)),V.setAttribute("normal",new a2.Float32BufferAttribute(U,3)),V.computeBoundingSphere(),V}var c4=()=>new a2.ShaderMaterial({uniforms:z1,vertexColors:!0,side:a2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${H8}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function D0($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function H6($,J,K,N){let U=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",Q=new a2.Group;Q.name="street-life",$.add(Q);let H=null,V=!1,W=null,G=null,_=null,X=null,O=!1,B=null,M="",z=()=>U?null:Y6[Q8.tier];function P(){if(V||H||!z())return;V=!0,fetch("art/environment/street-life.json").then((q)=>{if(!q.ok)throw Error("street-life");return q.json()}).then((q)=>{if(H=q,S(),B)T(...B)}).catch((q)=>{V=!1,console.warn("Street life",q)})}function S(){let q=[],A=[],k=[],c=[],f=[];for(let[w,x,t,n,I1,U1,X1,b1,u]of H.rows){let V1=y4[U1]??0.25;for(let x1=0;x1<I1;x1++){let P1=D0(b1*31.7+x1*7.13+w*0.01);if(P1>X1)continue;let m1=D0(P1*91.3+x1),W2=D0(m1*57.1+b1),t1=w+t*x1*H.pitch+(W2-0.5)*0.08,s=x+n*x1*H.pitch,r=u+(m1-0.5)*0.32+(W2<0.08?Math.PI:0),E1=(m1-0.5)*0.24,W1=t1+Math.cos(u)*E1,M1=s+Math.sin(u)*E1;q.push(W1),A.push(M1),k.push(K(W1,M1)),c.push(r);let y1=D0(b1*3.1+Math.floor(x1/6)*17.7),J2=y1<V1,s1=J2?b4[Math.floor(y1/V1*3)%3]:V6[Math.floor(m1*V6.length*0.999)];f.push(Math.round(s1[0]*255),Math.round(s1[1]*255),Math.round(s1[2]*255),J2||m1>0.62?255:0)}}W={px:Float32Array.from(q),pz:Float32Array.from(A),py:Float32Array.from(k),yaw:Float32Array.from(c),colour:Uint8Array.from(f),count:q.length},G=new Map;for(let w=0;w<W.count;w++){let x=Math.floor(W.px[w]/g3)+","+Math.floor(W.pz[w]/g3);if(!G.has(x))G.set(x,[]);G.get(x).push(w)}let e=p4(),N1=Y6.high.count,Q1=new a2.InstancedBufferAttribute(new Float32Array(N1*4),4),p=new a2.InstancedBufferAttribute(new Uint8Array(N1*4),4,!0);if(Q1.setUsage(a2.DynamicDrawUsage),p.setUsage(a2.DynamicDrawUsage),e.setAttribute("iPose",Q1),e.setAttribute("iColor",p),e.instanceCount=0,_=new a2.Mesh(e,new a2.ShaderMaterial({uniforms:K5,vertexShader:h4,fragmentShader:u4,side:a2.DoubleSide})),_.frustumCulled=!1,_.visible=!1,Q.add(_),H.sheds.length)X=new a2.Mesh(m4(H.sheds,K),c4()),X.layers.enable(2),Q.add(X);L()}function I(q){if(!H||O===q)return;O=q;for(let A of H.hide)for(let k of J)if(k.architecture?.replace(A,q))break}function L(){let q=z();if(X)X.visible=!!q;if(I(!!q),!q&&_)_.visible=!1;M="",N()}function T(q,A){B=[q.clone(),A];let k=z();if(!k){if(_?.visible)_.visible=!1,N();return}if(!H){P();return}let c=A/Math.max(320,innerHeight);if(K5.bikeScale.value=c,A>k.span||c>0.12){if(_.visible)_.visible=!1,N();return}K5.bikeExtras.value=k.extras&&A<260?1:0;let f=A*1.35+20,e=f*0.2,N1=[Math.round(q.x/e),Math.round(q.z/e),Math.round(Math.log2(A)*4),k.count].join("/");if(N1===M){if(!_.visible)_.visible=!0,N();return}M=N1;let Q1=[],p=Math.floor((q.x-f)/g3),w=Math.floor((q.x+f)/g3),x=Math.floor((q.z-f)/g3),t=Math.floor((q.z+f)/g3);for(let b1=p;b1<=w;b1++)for(let u=x;u<=t;u++){let V1=G.get(b1+","+u);if(!V1)continue;for(let x1 of V1){let P1=Math.hypot(W.px[x1]-q.x,W.pz[x1]-q.z);if(P1<f)Q1.push(P1,x1)}}let n=[];for(let b1=0;b1<Q1.length;b1+=2)n.push(b1);if(n.length>k.count)n=n.sort((b1,u)=>Q1[b1]-Q1[u]).slice(0,k.count);let I1=_.geometry,U1=I1.attributes.iPose,X1=I1.attributes.iColor;n.forEach((b1,u)=>{let V1=Q1[b1+1];U1.array.set([W.px[V1],W.py[V1],W.pz[V1],W.yaw[V1]],u*4),X1.array.set(W.colour.subarray(V1*4,V1*4+4),u*4)}),I1.instanceCount=n.length,U1.clearUpdateRanges(),X1.clearUpdateRanges(),U1.addUpdateRange(0,n.length*4),X1.addUpdateRange(0,n.length*4),U1.needsUpdate=X1.needsUpdate=!0,_.visible=n.length>0,N()}return D8(()=>{if(H)L();else P();if(B)T(...B)}),P(),{group:Q,update:T,stats:()=>({loaded:!!H,bikes:W?.count||0,shown:_?.visible?_.geometry.instanceCount:0,sheds:H?.sheds.length||0})}}async function fJ($,J,K,N){let U=()=>$.isConnected,Q=(Z)=>$.querySelector("#"+Z),H=Q("orbit-status"),V=Q("view"),W=Q("view")?.querySelector(".sky-wash"),G=Q("orbit-canvas"),_=Q("place"),X=F2.MathUtils.clamp,O=F2.MathUtils.degToRad,B=F2.MathUtils.radToDeg,M={clientWidth:0,clientHeight:0};function z(){M.clientWidth=V.clientWidth,M.clientHeight=V.clientHeight}z();let P=new URLSearchParams(location.search).get("pixel")==="1",S=window.CAMPUS,I=new Map([...window.PKU_BUILDINGS,...S.landscapes,...S.places].map((Z)=>[Z.id,Z])),L=new F2.Raycaster,T=new F2.Vector2,q,A=()=>sessionStorage;function k(){let Z=document.createElement("canvas").getContext("webgl2");return Z?.getExtension("WEBGL_lose_context")?.loseContext(),Boolean(Z)}function c(Z){K?.(!1,Z)}let f=(Z)=>j8(Z,{tries:2,onRetry:(R,l)=>console.warn("Retrying map data",l,R?.message||R)}),e=n2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:O8}),N1=[e0("art/3d/",e),f(()=>v0()),n2("data/heritage-trees.json",{fetcher:O8}),n2("data/map-names.json",{fetcher:O8}),f(()=>v0("art/tsinghua/")),e0("art/tsinghua/",m3("catalog")),m3("places"),n2("art/environment/scene.json?v=20261203s",{fetcher:O8}),n2("art/environment/water-tiles.json",{fetcher:O8}),f(()=>F7())],Q1=0,[p,w,x,t,n,I1,U1,X1,b1,u]=await Promise.all(N1.map((Z)=>Z.then((R)=>{return N?.(30+Math.round(36*++Q1/N1.length),"正在载入地形与道路"),R}))),V1=Promise.all([p.geometry,I1.geometry]),x1="cloud-campus:landmark-looks",P1=J6+"?v="+W0.revision;async function m1(){if(/(?:^|[#&?])looks=live\b/.test(location.hash))return null;let Z=!1;try{Z=localStorage.getItem(x1)===W0.revision}catch{}if(Z)try{let l=await fetch(P1,{cache:"only-if-cached",mode:"same-origin"});if(l.ok)return await J5(await l.blob())}catch{}await V1;let R=await J5(await n2(P1,{read:"blob",tries:3}));try{localStorage.setItem(x1,W0.revision)}catch{}return R}let W2=m1().catch((Z)=>{return console.warn("Landmark looks",Z),null}),t1=1200;V1.then(()=>Promise.race([W2,new Promise((Z)=>setTimeout(Z,t1))])).then(n5);let s=p.catalog,r=I1.catalog,E1=(Z,R)=>Z>=w.info.bounds[0]&&R>=w.info.bounds[1]&&Z<=w.info.bounds[2]&&R<=w.info.bounds[3],W1={...w,info:{...w.info,labels:[...w.info.labels,...n.info.labels]},height:(Z,R)=>E1(Z,R)?w.height(Z,R):n.height(Z,R),set:(Z,R)=>{w.set(Z,R),n.set(Z,R)}},M1=new Set(r.models.filter((Z)=>Z.outside).map((Z)=>Z.id));for(let Z of U1)if(!I.has(Z.id)&&!M1.has(Z.id))I.set(Z.id,{...Z,campus:"thu"});for(let Z of t){let R=I.get(Z.id);I.set(Z.id,{...R,...Z,name:Z.guide?Z.name:R?.name||Z.name,aliases:[...new Set([...Z.aliases||[],Z.name,R?.name].filter(Boolean))]})}F6(I),I.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let y1={...O6,..._6(s)};s.models=s.models.filter((Z)=>!y1[Z.id]);for(let Z of Object.keys(y1))I.delete(Z);for(let[Z,R]of[[s,w],[r,n]])for(let l of Z.models){let O1=P5(l,R);l.origin[1]+=O1,l.bounds[1]+=O1,l.bounds[4]+=O1}try{q=await j8(()=>new F2.WebGLRenderer({canvas:G,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Z){throw Q5({store:A,probe:k,reload:()=>location.reload(),card(){},stopped:()=>!U()}),Object.assign(Error("WebGL initialization failed",{cause:Z}),{code:"graphics"})}W6(q.getContext());let J2=U6(A);if(Q8.source!=="override"&&Z3.indexOf(J2?.tier)>=0&&Z3.indexOf(J2.tier)<Z3.indexOf(Q8.tier))n3(J2.tier,"recovery");let s1=P&&new URLSearchParams(location.search).get("bake")==="1";if(s1)for(let Z of Z3)Object.assign(u2(Z),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(s1)n3("high","override");q.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let U2=new F2.WebGLRenderTarget(1,1);s5((Z)=>{let R=q.getRenderTarget();q.setRenderTarget(U2);try{return q.compileAsync(Z,j1,e1)}finally{q.setRenderTarget(R)}});let e1=new F2.Scene;e1.background=new F2.Color(15197654);let j1=new F2.OrthographicCamera(-100,100,100,-100,0.1,1e4),C1=new u0(j1,G);function Z1(Z){C1.mouseButtons.LEFT=Z?F2.MOUSE.ROTATE:F2.MOUSE.PAN,C1.mouseButtons.RIGHT=F2.MOUSE.ROTATE,Q("pan-mode").setAttribute("aria-pressed",String(!Z)),Q("rotate-mode").setAttribute("aria-pressed",String(Z));let R=P?"拖动平移":Z?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",l=P?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";V.setAttribute("aria-label",(P?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?l:R+"。滚轮缩放。")),$.querySelector(".hint").textContent=R+"　/　滚轮缩放　/　点击建筑定位"}Q("pan-mode").onclick=()=>Z1(!1),Q("rotate-mode").onclick=()=>Z1(!0),Z1(!1),C1.minPolarAngle=O(25),C1.maxPolarAngle=O(70),C1.screenSpacePanning=!1,C1.enableDamping=!1,C1.rotateSpeed=0.65,C1.zoomSpeed=1.05,C1.zoomToCursor=!0;let G1=new Map([...s.models,...r.models].map((Z)=>[Z.id,Z]));for(let Z of I.values()){let R=Z.members?.map((l)=>G1.get(l)).filter(Boolean);if(R?.length)Z.bounds=[0,1,2].map((l)=>Math.min(...R.map((O1)=>O1.bounds[l]))).concat([3,4,5].map((l)=>Math.max(...R.map((O1)=>O1.bounds[l]))))}for(let Z of s.models)if(!I.has(Z.id))I.set(Z.id,{id:Z.id,name:G6,district:"建筑",unlisted:!0});let a=new Intl.Collator("zh-CN",{numeric:!0}),g1=new Set(S.places.map((Z)=>Z.id)),B2=new Map;for(let Z of[...I.values()].filter((R)=>!R.unlisted).sort((R,l)=>a.compare(R.name,l.name))){let R=g1.has(Z.id)?"校园地标":Z.district||"建筑";if(!B2.has(R)){let l=document.createElement("optgroup");l.label=R,B2.set(R,l)}B2.get(R).append(new Option(Z.name,Z.id))}if(B2.has("校园地标"))_.append(B2.get("校园地标"));for(let[Z,R]of B2)if(Z!=="校园地标")_.append(R);let Z2=!1,E2=null,N2=0,X2=0,k2,r2,p2="",K2=!1,Q2,k1,_2,V2,Y,F,b=Q("place-card"),Y1=(Z,R)=>[39.992-R/111034.48,116.304+Z/85403.82];function $1(Z){let R=I.get(Z),l=G1.get(Z);if(l)return[l.origin[0],l.origin[2]];if(R?.bounds)return[(R.bounds[0]+R.bounds[3])/2,(R.bounds[2]+R.bounds[5])/2];if(R?.point)return R.point;let O1=g.anchor(R);return[O1.x,O1.z]}function L1(Z){let R=I.get(Z);if(!R){b.hidden=!0;return}let l=R.campus==="thu"||(R.district||"").startsWith("清华")?"清华大学":"北京大学",O1=g1.has(R.id)?"校园地标":R.district||"建筑";Q("place-kicker").textContent=O1.includes("清华")||O1.includes("北大")||O1==="校园地标"?O1+" · "+l:l+" · "+O1,Q("place-name").textContent=R.name;let v1=I6(R,L6(R.name,R.aliases)),p1=Q("place-note");p1.textContent=v1,p1.hidden=!v1;let[h1,d2]=Y1(...$1(Z));b.dataset.coords=h1.toFixed(5)+", "+d2.toFixed(5);let l2=Q("place-copy");l2.lastChild.textContent="复制坐标",l2.title=b.dataset.coords,b.hidden=!1}function d(Z){if(_.value=Z,_.selectedIndex<0)_.value=""}function m(Z){if(Z===p2&&b.hidden===!Z)return;if(p2=Z,d(Z),L1(Z),Z&&!I.get(Z)?.unlisted)H2(Z)}function f1(){try{let Z=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(Z)?Z.filter((R)=>typeof R==="string"):[]}catch{return[]}}function H2(Z){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([Z,...f1().filter((R)=>R!==Z)].slice(0,5)))}catch{}}Q("place-close").onclick=()=>{m(""),D(),q2(),clearTimeout(r2),r2=setTimeout(D1,100)},Q("place-locate").onclick=()=>{if(p2)m2(p2)},Q("place-sun").onclick=()=>{let Z=Q("env-button");if(Z.getAttribute("aria-expanded")!=="true")Z.click()},Q("place-copy").onclick=async()=>{let Z=Q("place-copy"),R=Z.lastChild;try{await navigator.clipboard.writeText(b.dataset.coords),R.textContent="已复制"}catch{R.textContent=b.dataset.coords}clearTimeout(Z._reset),Z._reset=setTimeout(()=>{R.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(b.hidden?0:b.offsetHeight)+"px")}).observe(b);let d1=new F2.Group;e1.add(d1);let T1=w5(q),b2=v5(q.getContext()),E=a0(e1,[...w.info.trees,...n.info.trees,...X1.extraTrees||[],...X1.streetTrees||[],...X1.avenueTrees||[]],q2,W1.height,X1.forms,()=>C.invalidate(),Q8.tier==="low"?new Set(X1.streetTrees||[]):new Set,X1.hedges||[]),C=H7(e1,q,E,X1,W1.height,q2,()=>{clearTimeout(r2),r2=setTimeout(D1,180)},Q,U),v={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Z)=>V2?.top(Z)},g=L7(I,G1,g1,W1,m2,Q("pins"),G,[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")]),h=()=>200/j1.zoom,H1=S5(q,b1,q2),q1=()=>[...Q("map-layers").querySelectorAll("select,input[type=checkbox]")].sort((Z,R)=>(Z.type==="checkbox")-(R.type==="checkbox")),i=()=>q1().map((Z)=>Z.type==="checkbox"?Z.checked:Z.value);function B1(Z){q1().forEach((R,l)=>{let O1=Z?.[l];if(R.type==="checkbox"){if(typeof O1==="boolean"&&R.checked!==O1)R.checked=O1,R.dispatchEvent(new Event("change",{bubbles:!0}))}else if(typeof O1==="string"&&R.value!==O1)[...R.parentElement.querySelectorAll("[data-value]")].find((v1)=>v1.dataset.value===O1)?.click()})}let S1=!1;async function o1(){if(S1)return;S1=!0,D1(),await Q5({store:A,state:{tier:Q8.tier,layers:i(),cut:E2},probe:k,reload:()=>location.reload(),card:()=>c("graphics"),stopped:()=>!n1.lost||!U()||document.hidden}),S1=!1}let n1=M6({watching:()=>U()&&!document.hidden,onLost(){if(delete G.dataset.ready,cancelAnimationFrame(N2),N2=0,H1.stop(),Q8.source!=="override"){let Z=Z3.indexOf(Q8.tier);if(Z>0)n3(Z3[Z-1],"recovery")}c("context")},onRestored(){delete G.dataset.ready,S2.clear(),$2=null,T1.invalidate(),C.invalidate(),q2()},onGiveUp:o1});if(s1)window.__bake={look:(Z,R,l)=>y(new F2.Vector3(Z,0,R),45,30,l),ready:()=>K2&&Boolean(G.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:q,scene:e1,camera:j1,controls:C1,env:C,frames:T1,drawScene:(Z)=>A1(Z),render:()=>A8(),motion:(Z)=>{j2=Z}};for(let Z of["input","change"])$.addEventListener(Z,()=>T1.invalidate(),!0);function A1(Z){let R=h(),l=R>900,{farDetail:O1}=u2(),v1=l&&(O1===0||R>1500&&O1<2),p1=!v1?1:O1===0&&R>1500?4:2;w.merge(l,p1),n.merge(l,p1),E.coarse(v1),_2?.setWide(l),F?.setWide(l),Q2?.setWide(l),k1?.setWide(l),C.focus(C1.target,j1);let h1=R>=350;if(h1)Q2?.shadowPass(!0),k1?.shadowPass(!0);try{C.renderShadow(T1.damageDraw)}finally{if(h1)Q2?.shadowPass(!1),k1?.shadowPass(!1)}q.render(e1,Z)}function c1(){if(K2&&Z2&&U()&&!N2)X2=performance.now(),N2=requestAnimationFrame(A8)}let F1=0,$2=null,L2=null,A2=0,P2=0,w2=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],O2=new Uint8Array(4096),S2=new Map,M2=0;function t2(){let Z=q.getContext();if(!Z||q.getRenderTarget()||$2||typeof Z.fenceSync!=="function"||Z.isContextLost())return;if(M3()){if(!M2)M2=setTimeout(function p1(){if(M2=M3()?setTimeout(p1,1000):0,!M2)c1()},1000);return}if(L2!==Z)L2=Z,S2.clear();let R=G.getBoundingClientRect(),l=q.getPixelRatio(),O1=[];try{for(let p1 of w2){let h1=p1.getBoundingClientRect();if(!h1.width||h1.bottom<R.top||h1.top>R.bottom||h1.right<R.left||h1.left>R.right)continue;let d2=Math.min(32,Math.max(1,Math.round(h1.width*l))),l2=Math.min(32,Math.max(1,Math.round(h1.height*l))),v2=Math.round((h1.left-R.left+h1.width/2)*l-d2/2),x2=Math.round((R.bottom-h1.bottom+h1.height/2)*l-l2/2),C2=S2.get(p1);if(!C2)C2=Z.createBuffer(),S2.set(p1,C2),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,C2),Z.bufferData(Z.PIXEL_PACK_BUFFER,O2.byteLength,Z.STREAM_READ);else Z.bindBuffer(Z.PIXEL_PACK_BUFFER,C2);Z.readPixels(Math.max(0,v2),Math.max(0,x2),d2,l2,Z.RGBA,Z.UNSIGNED_BYTE,0),O1.push({surface:p1,buffer:C2,w:d2,h:l2})}}catch{return}finally{Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null)}if(!O1.length)return;let v1=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);Z.flush(),$2={gl:Z,sync:v1,jobs:O1,at:performance.now()},setTimeout(y2,40)}function y2(){if(!$2)return;let{gl:Z,sync:R,jobs:l,at:O1}=$2,v1=performance.now();if(Z.isContextLost()||Z!==q.getContext()){$2=null;return}if(Z.getSyncParameter(R,Z.SYNC_STATUS)!==Z.SIGNALED){if(v1-O1>C0)A2=v1+8000,T0(8000);setTimeout(y2,100);return}if((v1<A2||M3())&&v1-P2<500){setTimeout(y2,250);return}Z.deleteSync(R),$2=null;let p1=performance.now();try{for(let{surface:h1,buffer:d2,w:l2,h:v2}of l){Z.bindBuffer(Z.PIXEL_PACK_BUFFER,d2),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,O2,0,l2*v2*4);let x2=0,C2=0,N8=0;for(let w8=0;w8<l2*v2*4;w8+=16){let W8=(O2[w8]*0.299+O2[w8+1]*0.587+O2[w8+2]*0.114)/255;x2+=W8,C2+=W8*W8,N8++}let X8=x2/N8,K8=Math.sqrt(Math.max(0,C2/N8-X8*X8)),R8=X8<0.64&&(X8>0.1||K8>0.06);if(window.__orbit)(window.__orbit.chrome??={})[h1.className.split(" ")[0]]={mean:+X8.toFixed(3),sd:+K8.toFixed(3),dense:R8};if(h1.dataset.backdrop==="dense"!==R8)if(R8)h1.dataset.backdrop="dense";else delete h1.dataset.backdrop}}catch{}finally{Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null)}if(performance.now()-p1>50)A2=performance.now()+8000,T0(8000)}function q2(){T1.invalidate(),c1()}q2.damage=(Z)=>{T1.damage(Z),c1()};function A8(){if(N2&&!s1&&U()&&b2.full()){let v2=performance.now()-X2;if(v2>C0)q0(v2);N2=requestAnimationFrame(A8);return}if(N2)q0(performance.now()-X2);if(N2=0,!U())return;if(!n1.canDraw(q.getContext()))return;let Z=w.thematic,R=u2(),l=K2&&!s1&&Q8.tier!=="low"&&Z.envPhysical.value&&Z.water.value&&Z.envIce.value<0.5&&h()<850&&H1.eligible(j1)?1-F2.MathUtils.smoothstep(h(),600,850):0,O1=T1.capture(j1,(v2)=>{W1.set("waterMask",!0),z1.envHeightMask.value=1;try{A1(v2)}finally{W1.set("waterMask",!1),z1.envHeightMask.value=0}},1,R.msaa,l>0?H1.reach(j1):0,!s1&&Q8.tier!=="low"),v1=performance.now();if(P2=v1,clearTimeout(f8),T1.scissored&&!s1)f8=setTimeout(()=>{if(!j2&&!N2&&U()&&T1.fill())c1()},400);if(H1.present(j1,O1,l),O1.drawn)b2.push();if(v.center=C1.target,g.render(j1,V,h(),p2,v),!j2&&v1-F1>280)F1=v1,t2();if(!G.dataset.ready)G.dataset.ready="true",H.textContent="",K?.(!0),i5();if(v.coordinates){let{x:v2,z:x2}=C1.target,[C2,N8,X8,K8]=n.info.bounds,R8=v2>=C2&&v2<=X8&&x2>=N8&&x2<=K8;Q("ground-readout").textContent=(116.304+v2/85403.82).toFixed(5)+"° E　"+(39.992-x2/111034.48).toFixed(5)+"° N"+(R8?"　地形约 "+(W1.height(v2,x2)+W1.info.datum).toFixed(1)+" m":"")}let p1=B(C1.getAzimuthalAngle()),h1=90-B(C1.getPolarAngle()),d2=B(Math.atan2(Math.sin(O(p1)),Math.sin(O(h1))*Math.cos(O(p1))));Q("north").style.transform="rotate("+d2+"deg)";{let v2=Q("angle"),x2=Math.round(h1)+"°";if(v2.value!==x2)v2.value=x2,v2.setAttribute("aria-label","俯角 "+x2),v2.title="俯角 "+x2+"（视线与地面的夹角）"}let l2=P?"":(0.12+0.88*F2.MathUtils.smoothstep(h(),220,1500)).toFixed(2);if(W&&W.style.opacity!==l2)W.style.opacity=l2;G.dataset.azimuth=p1.toFixed(2),G.dataset.pitch=h1.toFixed(2),G.dataset.span=h().toFixed(2)}let j2=!1,s2,Z8=0,f8=0;function J1(){if(!K2||!Z2||!U()||k2)return;k2=setTimeout(()=>{if(k2=0,!U())return;j1.updateMatrixWorld();let Z=h()/Math.max(1,M.clientHeight),R=(M.clientWidth+M.clientHeight)*Z;for(let l of[w,n])l.detail(Z,C1.target,R);_2?.detail(Z),Q2?.update(j1,M,h(),p2),k1?.update(j1,M,h(),p2),V2?.update(j1,M,h()),E.update(C1.target,h(),{azimuth:C1.getAzimuthalAngle(),pitch:Math.PI/2-C1.getPolarAngle(),aspect:j1.right/j1.top}),Y?.update(C1.target,h())},j2?150:85)}function D1(){if(!U())return;let Z=new URLSearchParams;if(C.write(Z),p2)Z.set("place",p2);if(Q8.source==="override")Z.set("quality",Q8.tier);Z.set("at",[C1.target.x,C1.target.y,C1.target.z].map((l)=>l.toFixed(1)).join(",")),Z.set("orbit",[B(C1.getAzimuthalAngle()),90-B(C1.getPolarAngle()),h()].map((l)=>l.toFixed(1)).join(",")),history.replaceState(null,"","#"+Z),J?.();let R=Q("pixel-link");if(R.setAttribute("data-camera-link",""),R.href="index.html?pixel=1#"+Z,Q("atlas-link").href="pixel.html#"+Z,P)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Z}function D(){if(E2)E2=null,E.cut(null)}function j(){if(E2&&(p2!==E2.id||h()>320||Math.hypot(C1.target.x-E2.tx,C1.target.z-E2.tz)>45))D();k5(j1,C1,n.info.bounds),c1(),J1(),clearTimeout(r2),r2=setTimeout(D1,220)}C1.addEventListener("change",j);function y(Z,R,l,O1,v1=20){C1.maxPolarAngle=O(90-v1);let p1=O(P?45:R),h1=O(P?30:X(l,v1,65)),d2=3600;C1.target.copy(Z),j1.position.set(Z.x+d2*Math.sin(p1)*Math.cos(h1),Z.y+d2*Math.sin(h1),Z.z+d2*Math.cos(p1)*Math.cos(h1)),j1.zoom=X(200/O1,C1.minZoom,C1.maxZoom),j1.updateProjectionMatrix(),C1.update(),j()}let o=new F2.Vector2;function _1(){if(!U())return;let{clientWidth:Z,clientHeight:R}=M,l=Z/R;j1.left=-100*l,j1.right=100*l,j1.top=100,j1.bottom=-100,C1.minZoom=200/Math.max(5700,6000/l),C1.maxZoom=50;let O1=u2(),v1=P?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,O1.maxDpr,Math.sqrt(O1.pixelBudget/(Z*R)));G.style.imageRendering=P?"pixelated":"auto";let p1=q.getSize(o);if(q.getPixelRatio()!==v1||p1.x!==Z||p1.y!==R)q.setPixelRatio(v1),q.setSize(Z,R,!1);T1.invalidate(),j1.updateProjectionMatrix(),j()}C1.addEventListener("start",()=>{if(clearTimeout(s2),j2)return;j2=!0,$.classList.add("manipulating"),V2?.motion(!0),C.motion(!0)}),C1.addEventListener("end",()=>{clearTimeout(s2),s2=setTimeout(()=>{if(j2=!1,$.classList.remove("manipulating"),V2?.motion(!1),C.motion(!1),!U())return;J1(),c1()},360)});let w1=null,u1=null,Y2=null,r1=()=>{return w1??=[...w.info.trees,...n.info.trees,...X1.extraTrees||[],...X1.streetTrees||[],...X1.avenueTrees||[]].map(([,Z,R,l])=>{let O1=W1.height(Z,R);return[Z,R,O1+8.3*l,O1+2.6*l,3.4*l]}),u1??=X3.flatMap((Z)=>Z.replaces.map((R)=>G1.get(R)).filter(Boolean).map((R)=>({id:R.id,bounds:R.bounds}))),{boxes:u1,trees:w1}},G2=null,g2=null;function T2(Z){if(G2)return G2[Z]||null;g2??=n2("data/building-fronts.json").then((R)=>{if(G2=R,Y2&&p2===Y2.id&&Y2.view?.equals(j1.position)&&j1.zoom===Y2.zoom)m2(Y2.id)},()=>{G2={}});return}function z2(Z,R,l){if(!R||V.clientWidth>=V.clientHeight)return{};if(Z)return Z.roof?{roof:Z.roof,over:0,...Z.near?{least:Z.near}:{}}:{};return l<=X5+1?{roof:0.25,over:0.2}:{}}function m2(Z){if(Z==="thu/avenue"){h2("avenue");return}let R=I.get(Z),l=R?.bounds?R.members.map((W8)=>G1.get(W8)).filter(Boolean):null,O1=G1.get(Z)||(l?{bounds:R.bounds}:null);if(!R)return;m(Z),Y2=null,D();let v1=X3.find((W8)=>W8.place===Z&&W8.at),p1,h1;if(O1)h1=O1.bounds,p1=l?new F2.Vector3((h1[0]+h1[3])/2,h1[1],(h1[2]+h1[5])/2):new F2.Vector3(...O1.origin);else if(v1){let[W8,y8]=v1.at,i8=W1.height(W8,y8),S8=v1.radius;p1=new F2.Vector3(W8,i8+1,y8),h1=[W8-S8*0.7,i8,y8-S8*0.7,W8+S8*0.7,i8+Math.max(3,Math.min(10,S8*0.6)),y8+S8*0.7]}else p1=g.anchor(R),h1=[p1.x-3,p1.y-0.5,p1.z-3,p1.x+3,p1.y+3,p1.z+3];let d2=Math.max(0.95,V.clientWidth/V.clientHeight),l2=Math.hypot(h1[3]-h1[0],h1[5]-h1[2]),v2=h1[4]-h1[1],x2=Math.max(22,1.24*l2/d2,1.2*(l2*0.48+v2*0.85));if(!O1&&!v1)x2=Z==="relation/21716245"?320:135;let C2=n0(Z)||(l?.length?n0(l[0].id):null);if(C2?.phone&&V.clientWidth<V.clientHeight)C2={...C2,...C2.phone};let N8=!C2&&O1&&!l?T2(Z):null,X8=C2?C2.azimuth:N8?N8[2]:O1||v1?0:B(C1.getAzimuthalAngle()),K8=C2?C2.tilt:O1||v1?X5:Math.min(45,90-B(C1.getPolarAngle())),R8=C2?.look||C2?.front||(N8?N8.slice(0,2):null);if(C2)x2=Math.max(x2,30);if(C2?.extent)x2=C2.extent;let w8=p1;if((O1||v1)&&!P){let W8=[Q2?.surfaces(),k1?.surfaces()].filter(Boolean);Y2=W8.length<2||N8===void 0?{id:Z}:null;let y8=Z6({meshes:W8,...r1()},(h1[0]+h1[3])/2,(h1[2]+h1[5])/2,Math.min(260,Math.max(90,x2*1.6)),new Set([Z,...(l||[]).map((s8)=>s8.id)])),i8=!!(C2||N8);if(!i8&&O1)X8=(h1[3]-h1[0]>=h1[5]-h1[2]?[0,180]:[-90,90]).map((m8)=>[m8,x3(y8,h1,m8,K8,!1)+(m8===0||m8===-90?0:0.04)]).sort((m8,C3)=>m8[1]-C3[1])[0][0];let S8=C2?.tilt<U0,$3=S8?{azimuth:X8,pitch:Math.max(Z5,K8)}:X6(y8,h1,X8,X(K8,U0,M0),{turn:!0,maxPitch:M0,turnLimit:C2?30:i8?45:90,trees:!i8,entrance:R8});if(Math.abs($3.azimuth-X8)>20)R8=null;X8=$3.azimuth,K8=$3.pitch;let v8=l8(),_8=K6(h1,X8,K8,{entrance:R8,aspect:V.clientWidth/V.clientHeight,free:v8.free,shift:(v8.bottom-v8.top)/2/v8.height,extent:C2?.extent||0,least:C2?30:22,low:C2?.low,wall:C2?.wall,...z2(C2,O1&&!l,K8)});if(window.__orbit)window.__orbit.focus={id:Z,azimuth:X8,pitch:K8,..._8};x2=_8.extent,w8=new F2.Vector3(..._8.target);let A3=C2?.look?C2.front:_8.entrance;v.focusPin=C2?.front?{id:Z,pt:new F2.Vector3(A3[0],h1[4]+1.3,A3[1])}:null;let h3=x3(y8,h1,X8,K8,!0,_8.entrance),Y3=S8||h3-x3(y8,h1,X8,K8,!1,_8.entrance)>0.05;if(Y3||C2){let s8=O(X8);E2={id:Z,x:_8.entrance[0],z:_8.entrance[1],dx:Math.sin(s8),dz:Math.cos(s8),r:S8?X(0.45*_8.extent*V.clientWidth/V.clientHeight,4,40):X(0.3*_8.width,4,14),tx:_8.target[0],tz:_8.target[2],tan:Math.tan(O(K8)),...S8?{back:6}:Y3?{}:{back:-12},length:Y3?X((S8?20:16)/Math.tan(O(K8)),25,S8?80:60):0},E.cut(E2)}}if(y(w8,X8,K8,x2,Math.min(U0,K8)),Y2)Y2.view=j1.position.clone(),Y2.zoom=j1.zoom}let E8=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],$8=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],L8=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],G8=()=>V.clientWidth<V.clientHeight||V.clientHeight<600;function l8(){let Z=V.getBoundingClientRect(),R=0,l=0;for(let O1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let v1=O1.getBoundingClientRect();if(!v1.height||v1.bottom<Z.top||v1.top>Z.bottom)continue;if((v1.top+v1.bottom)/2-Z.top<Z.height/2){if(!O1.matches(".location")||G8()&&v1.width>0.35*Z.width)R=Math.max(R,v1.bottom-Z.top)}else l=Math.max(l,Z.bottom-v1.top)}if(!b.hidden){let O1=b.getBoundingClientRect(),v1=parseFloat(getComputedStyle(b).translate.split(" ")[1])||0;if(O1.height&&O1.width>0.5*Z.width)l=Math.max(l,Z.bottom-(O1.top-v1)+10)}return{height:Z.height,top:R,bottom:l,free:X((Z.height-R-l)/Z.height,0.45,1)}}function b8(Z,{pitch:R,from:l,to:O1,prefer:v1,side:p1,cost:h1,depth:d2=1.06}){let l2=V.clientWidth/V.clientHeight,v2=O(R),x2=null,{height:C2,top:N8,bottom:X8,free:K8}=l8();for(let $3=l;$3<=O1;$3+=5){let v8=O($3),_8=[Math.sin(v8)*Math.cos(v2),Math.sin(v2),Math.cos(v8)*Math.cos(v2)],A3=[Math.cos(v8),-Math.sin(v8)],h3=[_8[1]*-Math.sin(v8),_8[2]*Math.cos(v8)-_8[0]*-Math.sin(v8),-_8[1]*Math.cos(v8)],Y3=1/0,s8=-1/0,m8=1/0,C3=-1/0;for(let[O5,F5]of Z){let E5=O5*A3[0]+F5*A3[1],L5=O5*h3[0]+F5*h3[2];Y3=Math.min(Y3,E5),s8=Math.max(s8,E5),m8=Math.min(m8,L5),C3=Math.max(C3,L5)}let I5=Math.max((C3-m8)*d2/K8,(s8-Y3)*p1/l2),_5=I5*(1+h1*Math.abs($3-v1));if(!x2||_5<x2.cost)x2={a:$3,cost:_5,extent:I5,cx:(Y3+s8)/2,cy:(m8+C3)/2,xs:A3,up:h3}}let{xs:R8,up:w8,cx:W8}=x2,y8=x2.cy+(N8-X8)/2/C2*x2.extent,i8=R8[0]*w8[2]-R8[1]*w8[0],S8=new F2.Vector3((W8*w8[2]-R8[1]*y8)/i8,0,(R8[0]*y8-W8*w8[0])/i8);y(S8,x2.a,R,x2.extent)}function c2(){if(m(""),G8()){b8([...$8,...L8],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Z=V.clientWidth/V.clientHeight;b8(E8,{pitch:59,from:-40,to:50,prefer:10,side:Z<1?1.1:1.04,cost:Z<1?0.001:0.003})}function a1(){let Z=new URLSearchParams(location.hash.slice(1)),R=y1[Z.get("place")]||Z.get("place"),l=N6(location.hash);if(l)n3(l,"override"),Q8.source="override";if(Z.get("detail")==="lean"||Z.get("detail")==="full")B6(Z.get("detail")==="lean");C.restore(Z);let O1=Z.get("at")?.split(",").map(Number),v1=Z.get("orbit")?.split(",").map(Number);if(O1?.length===3&&v1?.length===3&&[...O1,...v1].every(Number.isFinite)&&v1[2]>0){m(I.has(R)?R:""),y(new F2.Vector3(X(O1[0],n.info.bounds[0],n.info.bounds[2]),X(O1[1],-10,100),X(O1[2],n.info.bounds[1],n.info.bounds[3])),v1[0],v1[1],v1[2],X(v1[1],Z5,20));return}if(Z.get("view")==="avenue"){h2("avenue");return}if(Z.get("view")==="thu"){h2("thu");return}if(Z.get("view")==="pku"){h2("pku");return}if(Z.get("view")==="all"){c2();return}if(I.has(R)){m2(R);return}c2()}function h2(Z){if(m(""),Z==="all"){c2();return}if(Z==="avenue"){y(new F2.Vector3(575,0,-950),0,64,Math.max(3470,850*V.clientHeight/V.clientWidth));return}if(G8()){let R=V.clientWidth<V.clientHeight;if(Z==="thu")b8(L8,{pitch:55,from:-25,to:25,prefer:10,side:R?0.92:1.06,cost:0.002});else b8($8,{pitch:R?60:55,from:-10,to:40,prefer:20,side:R?0.8:1.1,cost:0.002});return}if(Z==="thu")y(new F2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*V.clientHeight/V.clientWidth));else y(new F2.Vector3(-130,0,0),38,53,Math.max(1680,2540*V.clientHeight/V.clientWidth))}Q("campus-view").onchange=(Z)=>{h2(Z.target.value),Z.target.value=""},w.onChange(q2),n.onChange(q2),e1.add(w.mesh,n.mesh);let C8=0;function K3(){if(C8++,N?.(C8===2?96:85,C8===2?"正在绘制首帧":"正在组装校园建筑"),C8===2){if(C.invalidate(),K2=!0,Y2&&p2===Y2.id&&Y2.view?.equals(j1.position)&&j1.zoom===Y2.zoom)m2(Y2.id)}J1(),q2()}Q2=$5(d1,p,q2,K3,c,w.thematic,"art/3d/",U,(Z)=>I.get(Z)?.name),k1=$5(d1,I1,q2,K3,c,n.thematic,"art/tsinghua/",U,(Z)=>I.get(Z)?.name);for(let[Z,R]of[[Q2,s],[k1,r]])for(let l of R.models)if(l.outside)Z.replace(l.id,!0);if(V2=o7(d1,[{campus:"pku",models:s.models,architecture:Q2},{campus:"thu",models:r.models,architecture:k1}],W1.height,q2,()=>C.recast()),W2.then((Z)=>Z&&V2.adopt?.(Z,()=>Boolean(G.dataset.ready)&&!document.documentElement.classList.contains("launching"))),Y=H6(e1,[{campus:"pku",architecture:Q2},{campus:"thu",architecture:k1}],W1.height,q2),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:Q2,thuArchitecture:k1,landmarks:V2,streetLife:Y,scene:e1,camera:j1,terrain:W1.height,catalogs:[s,r]};_2=E7(e1,w,q2,W1.height,u,n.thematic);let B8=t5();F=e5(e1,n,B8,q2),Z7(_2.roads,W1.height,n.info.bounds,n,J7(),q2,()=>C.recast()),Promise.allSettled([u.heavy,B8,E.loaded]).then(o5);let o8,_3=new Promise((Z)=>{o8=Z});Promise.all([t3,_3]).then(()=>{let Z=[Q2,k1].filter((R)=>R.inView(j1)).map((R)=>R.requestAppearance());return Promise.allSettled(Z)}).then(d5),N?.(74,"正在组装校园建筑");{let Z=new F2.WebGLRenderTarget(1,1);q.setRenderTarget(Z),q.compileAsync(e1,j1).catch(()=>{}).finally(()=>Z.dispose()),q.setRenderTarget(null)}let O3=Q("zone-legend"),I0=Q("zone-list"),P6=[[w,_2.data.districts],[n,n.info.districts]].flatMap(([Z,R])=>R.map((l,O1)=>{let v1=[1,3,5].map((h1)=>parseInt(l.color.slice(h1,h1+2),16)/255);Z.thematic.zoneColors.value[O1].set(...v1);let p1=document.createElement("button");return p1.type="button",p1.textContent=l.name,p1.style.setProperty("--zone",l.color),I0.append(p1),p1.setAttribute("aria-pressed","false"),p1.onclick=()=>{I0.querySelectorAll("button").forEach((C2)=>C2.setAttribute("aria-pressed",String(C2===p1))),w.set("activeZone",-1),n.set("activeZone",-1),Z.set("activeZone",O1+1),m("");let[h1,d2,l2,v2]=l.bounds,x2=new F2.Vector3((h1+l2)/2,W1.height(...l.center),(d2+v2)/2);y(x2,0,64,Math.max((l2-h1)*V.clientHeight/V.clientWidth,v2-d2)*1.28+35)},{name:l.name,pt:new F2.Vector3(l.center[0],W1.height(...l.center)+2,l.center[1])}}));function Y5(){W1.set("activeZone",0),I0.querySelectorAll("button").forEach((Z)=>Z.setAttribute("aria-pressed","false")),c2()}Q("drive-arrows").onchange=(Z)=>{_2.guide.visible=Z.target.checked,F.guide.visible=Z.target.checked,q2()},Q("zone-all").onclick=Y5,Q("districts").onchange=(Z)=>{let R=Z.target.checked;if(O3.hidden=!R,W1.set("districtView",R),v.zones=R?P6:null,R)Y5();E3(),q2()};let V5=new F2.BufferGeometry,H5=[];for(let[Z,R]of x.points)H5.push(Z,W1.height(Z,R)+0.15,R);V5.setAttribute("position",new F2.Float32BufferAttribute(H5,3));let f3=new F2.Points(V5,new F2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));f3.visible=!1,f3.renderOrder=3,e1.add(f3),new ResizeObserver(()=>{z(),_1()}).observe(V),D8(()=>{_1(),J1(),q2()});function N3(Z,R=0){y(C1.target.clone(),B(C1.getAzimuthalAngle())+Z,90-B(C1.getPolarAngle())+R,h(),90-B(C1.maxPolarAngle))}function i3(Z){j1.zoom=X(j1.zoom*Z,C1.minZoom,C1.maxZoom),j1.updateProjectionMatrix(),C1.update(),j()}_.onchange=()=>{let Z=_.value;if(Q("find-place").value)Q("find-place").value="",P3();Z?m2(Z):c2()},Q("fit").onclick=c2,Q("north").onclick=()=>N3(-B(C1.getAzimuthalAngle())),Q("plus").onclick=()=>i3(1.35),Q("minus").onclick=()=>i3(0.7407407407407407),Q("turn-left").onclick=()=>N3(-45),Q("turn-right").onclick=()=>N3(45);let n8=Q("map-layers"),F3=Q("layers-button"),_0;function b3(Z){if(J0(n8,F3,Z),!Z)return;let R=I.get(p2),l=Q("place-evidence");if(l.replaceChildren(),!R?.source)return;_0??=fetch("data/appearance-references.json").then((O1)=>{if(!O1.ok)throw Error(O1.status);return O1.json()}).catch(()=>{return _0=null,{}}),_0.then((O1)=>{let v1=O1[R.id];if(!v1||p2!==R.id||n8.hidden||!l.isConnected)return;let p1=document.createElement("p");if(p1.textContent=v1.note+" ",v1.url){let h1=document.createElement("a");h1.href=v1.url,h1.target="_blank",h1.rel="noreferrer",h1.textContent="复核资料",p1.append(h1)}l.querySelector("[data-appearance]")?.remove(),p1.dataset.appearance="",l.append(p1)}),l.append(document.createTextNode(R.name+(R.heightNote?" · "+R.heightNote:"")+"。"+(R.formNote||"")+" "));for(let[O1,v1]of[[R.source,"位置来源"],[R.guide,R.heightNote?"标高依据":"校方导览"],[R.formSource,"立面资料"]]){if(!O1||!/^https?:/.test(O1))continue;let p1=document.createElement("a");p1.href=O1,p1.target="_blank",p1.rel="noreferrer",p1.textContent=v1,l.append(p1," ")}}F3.onclick=()=>b3(F3.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Z)=>{if(!n8.hidden&&!n8.contains(Z.target)&&!F3.contains(Z.target)&&!($0()&&Z.target.closest("#orbit-canvas,#pins"))&&!Z.target.closest(".zoom,.orientation"))b3(!1)}),F3.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")b3(!1)}),n8.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")b3(!1),F3.focus()});function E3(){let Z=Number(Q("basemap").value),R=Z===0,l=R&&!v.contours;Q("terrain-note").hidden=!v.contours,v.flat=!l,C.physical(l&&!Q("districts").checked&&!n8.querySelector("[data-layer=canopyHeights]").checked&&!n8.querySelector("[data-layer=compareWater]").checked),W1.set("baseline",Z),d1.visible=l;let O1=n8.querySelector("[data-layer=roads]").checked;if(_2.roads.visible=R&&O1,F.roads.visible=l&&O1,_2.sports.visible=R,F.sports.visible=l,E.group.visible=l&&Q("trees").checked,Q("trees").disabled=!l,Q("outline-control").hidden=R,Q("baseline-credit").hidden=R,Q("raster-credit").hidden=R,Q("raster-credit").textContent=Z===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Z===3)Q("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Z===1)Q("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Z===2)Q("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";q2()}Q("source-photo").addEventListener("click",()=>{let{x:Z,z:R}=C1.target,l=Math.max(55,Math.min(650,h()*0.54)),O1=[116.304+(Z-l)/85403.82,39.992-(R+l)/111034.48,116.304+(Z+l)/85403.82,39.992-(R-l)/111034.48],v1=new URLSearchParams({bbox:O1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});Q("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+v1}),Q("imagery-link").addEventListener("click",()=>{let{x:Z,z:R}=C1.target,l=new URL("https://www.arcgis.com/apps/mapviewer/index.html");l.search=new URLSearchParams({basemap:"satellite",center:[116.304+Z/85403.82,39.992-R/111034.48].map((O1)=>O1.toFixed(6)).join(","),level:"18"}),Q("imagery-link").href=l.href}),Q("basemap").onchange=E3,Q("outlines").onchange=(Z)=>{W1.set("outlines",Z.target.checked),q2()},Q("trees").onchange=E3,Q("name-density").onchange=(Z)=>{v.density=Z.target.value,q2()},Q("history-trees").onchange=(Z)=>{f3.visible=Z.target.checked,Q("history-legend").hidden=!f3.visible,q2()},Q("coordinates").onchange=(Z)=>{v.coordinates=Z.target.checked,Q("ground-readout").hidden=!Z.target.checked,Q("map-centre").hidden=!Z.target.checked,q2()},Q("laser-points").onchange=(Z)=>{v.laser=Z.target.checked,q2()};for(let Z of n8.querySelectorAll("[data-layer]"))Z.onchange=()=>{let R=Z.dataset.layer;if(W1.set(R,Z.checked),R==="roads")_2.roads.visible=Z.checked&&Number(Q("basemap").value)===0,F.roads.visible=_2.roads.visible&&!v.contours;if(R==="contours")v.contours=Z.checked,Q("height-legend").hidden=!Z.checked,E3();if(R==="canopyHeights"||R==="compareWater")E3();if(R==="canopyHeights")Q("canopy-legend").hidden=!Z.checked;if(R==="compareWater")Q("water-legend").hidden=!Z.checked;q2()};Q("contour-step").onchange=(Z)=>{v.interval=Number(Z.target.value),W1.set("interval",v.interval),n8.querySelector("[data-layer=contours]").checked=!0,W1.set("contours",!0),v.contours=!0,Q("height-legend").hidden=!1,E3(),q2()};let T8=Q("find-place"),y3=[..._.options].filter((Z)=>Z.value),B5=new Map(y3.map((Z)=>[Z.value,Z])),A6=(Z)=>!!X3.find((R)=>R.place===Z||R.replaces.includes(Z)||R.clip?.model===Z)||!!I.get(Z)?.members?.some((R)=>X3.some((l)=>l.replaces.includes(R))),C6=E6(y3.map((Z)=>I.get(Z.value)||{id:Z.value,name:Z.textContent}),{landmark:A6,featured:(Z)=>g1.has(Z.id)||!!Z.major,locate:(Z)=>{let R=G1.get(Z.id),l=R?R.origin:g.anchor(Z);return R?[l[0],l[2]]:[l.x,l.z]}}),q6=(Z,R,l)=>{let O1=!1;for(let v1=0,p1=Z.length-1;v1<Z.length;p1=v1++){let[h1,d2]=Z[v1],[l2,v2]=Z[p1];if(d2>l!==v2>l&&R<(l2-h1)*(l-d2)/(v2-d2)+h1)O1=!O1}return O1},N5=(Z,R)=>{let l=new F2.Vector3(Z,0,R).project(j1);return Math.abs(l.x)<1&&Math.abs(l.y)<1},T6=()=>{let{x:Z,z:R}=C1.target;if(N5(-450,150)&&N5(2100,-1100))return{campus:null};return{campus:q6(L8,Z,R)?"thu":"pku",at:[Z,R]}},W5={thu:"清华",pku:"北大"},L3=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),Y8=Q("place-matches"),O0=new Map(y3.map((Z)=>[Z,Z.parentElement])),s3=!1;function M5(Z){if(!Z)return;if(T8.value="",Y8.hidden=!0,P3(),m2(Z.value),T8.blur(),Y8.contains(document.activeElement))V.focus({preventScroll:!0})}function P3(){let Z=T8.value.trim().toLowerCase(),R=T6(),l=Z?C6(Z,R).map((v1)=>B5.get(v1.id)):y3,O1=Z?[]:f1().map((v1)=>B5.get(v1)).filter(Boolean);if(!Y8.hidden)Y8.hidden=!Z&&!O1.length;if((Z||O1.length)&&document.activeElement===T8){Y8.replaceChildren();let v1=new Map;if(!Z)v1.set("最近",O1);for(let p1 of Z?l.slice(0,8):[]){let h1=I.get(p1.value)?.campus==="thu"?"thu":"pku",d2=O0.get(p1).label,l2=h1===R.campus||d2.includes(W5[h1])?d2:d2+" · "+W5[h1];if(!v1.has(l2))v1.set(l2,[]);v1.get(l2).push(p1)}for(let[p1,h1]of v1){let d2=document.createElement("div");d2.className="match-section",d2.setAttribute("role","presentation"),d2.textContent=p1,Y8.append(d2);for(let l2 of h1){let v2=document.createElement("button");v2.type="button";let x2=document.createElement("i"),C2=document.createElement("span"),N8=document.createElement("b");x2.className="match-glyph",x2.setAttribute("aria-hidden","true"),x2.innerHTML=j5(l2.textContent,O0.get(l2).label);let X8=I.get(l2.value),K8=D6(X8||{name:""})?.name;N8.textContent=l2.textContent+(K8&&!X8.name.includes(K8)?" · "+K8:""),C2.append(N8),v2.append(x2,C2),v2.title=N8.textContent,v2.setAttribute("aria-label",N8.textContent+"，"+p1),v2.onclick=()=>M5(l2),Y8.append(v2)}}if(Z&&!l.length){let p1=document.createElement("p");p1.textContent="没有匹配的地点",Y8.append(p1)}if(!L3.matches){let p1=T8.closest(".location");Y8.style.top=p1.offsetTop+p1.offsetHeight+8+"px",Y8.style.left=p1.offsetLeft+"px",Y8.style.width=Math.max(p1.offsetWidth,340)+"px"}Y8.hidden=!1}if(!L3.matches||s3){if(Z||s3){for(let v1 of B2.values())v1.replaceChildren();for(let v1 of L3.matches?y3:l)O0.get(v1).append(v1)}s3=!!Z&&!L3.matches,_.options[0].textContent=Z&&!l.length?"没有匹配的地点":"浏览校园",d(s3?"":p2)}return l[0]}function U5(){if(L3.matches&&document.activeElement===T8)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",U5),T8.onfocus=()=>{U5(),P3()},T8.oninput=P3,T8.onkeydown=(Z)=>{if(Z.isComposing)return;if(Z.key==="Enter")M5(P3()),Z.preventDefault();if(Z.key==="ArrowDown"&&!Y8.hidden)Z.preventDefault(),Y8.querySelector("button")?.focus();if(Z.key==="Escape")Y8.hidden=!0,T8.blur()};let G5=(Z)=>{if(!Y8.contains(Z.relatedTarget)&&Z.relatedTarget!==T8)Y8.hidden=!0};T8.addEventListener("focusout",G5),Y8.addEventListener("focusout",G5),Y8.onkeydown=(Z)=>{if(Z.key==="Escape"){T8.focus(),Y8.hidden=!0;return}if(Z.key==="ArrowDown"||Z.key==="ArrowUp"){Z.preventDefault();let R=[...Y8.querySelectorAll("button")],l=R.indexOf(Z.target);(Z.key==="ArrowDown"?R[l+1]:R[l-1]||T8)?.focus()}},L3.addEventListener("change",()=>{Y8.hidden=!0,P3()});let Q3=null;G.addEventListener("pointerdown",(Z)=>{Q3=Z.isPrimary&&Z.button===0&&!Z.shiftKey?[Z.clientX,Z.clientY]:null}),G.addEventListener("pointercancel",()=>Q3=null),G.addEventListener("pointermove",(Z)=>{if(Q3&&Math.hypot(Q3[0]-Z.clientX,Q3[1]-Z.clientY)>4)Q3=null});function D5(Z,R){if(!K2||!d1.visible)return;let l=G.getBoundingClientRect();T.set((Z-l.left)/l.width*2-1,1-(R-l.top)/l.height*2),L.setFromCamera(T,j1);let O1=[Q2.pick(L),k1.pick(L),V2.pick(L)].filter(Boolean).sort((v1,p1)=>v1.distance-p1.distance)[0];if(O1)m2(O1.id)}G.addEventListener("pointerup",(Z)=>{if(Q3)D5(Z.clientX,Z.clientY);Q3=null});let R6=q5(G,{read:()=>({x:C1.target.x,z:C1.target.z,heading:B(C1.getAzimuthalAngle()),pitch:90-B(C1.getPolarAngle()),span:h()}),apply:(Z)=>y(new F2.Vector3(Z.x,C1.target.y,Z.z),Z.heading,Z.pitch,Z.span),limits:()=>({min:200/C1.maxZoom,max:200/C1.minZoom}),fixed:()=>P,start:()=>C1.dispatchEvent({type:"start"}),end:()=>C1.dispatchEvent({type:"end"}),pick:D5});if(window.addEventListener("keydown",(Z)=>{if(!U()||Z.target.closest?.("select,input,a,button")||Z.ctrlKey||Z.metaKey)return;switch(Z.key){case"ArrowLeft":N3(-10);break;case"ArrowRight":N3(10);break;case"ArrowUp":N3(0,5);break;case"ArrowDown":N3(0,-5);break;case"+":case"=":i3(1.25);break;case"-":i3(0.8);break;case"Home":c2();break;default:return}Z.preventDefault()}),G.addEventListener("webglcontextlost",(Z)=>{Z.preventDefault(),n1.lose()}),G.addEventListener("webglcontextrestored",()=>n1.restore()),document.addEventListener("visibilitychange",()=>{if(document.hidden)n1.sleep();else n1.wake()}),J2)B1(J2.layers);return{resume(Z){n1.wake();let R=new URLSearchParams(location.search).get("pixel")==="1",l=R&&new URLSearchParams(location.search).get("panel")==="weather"&&(!Z2||Z);P=R,C1.enableRotate=!P,$.classList.toggle("fixed-projection",P),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",P);for(let p1 of $.querySelectorAll("nav a"))if(p1.dataset.resume===(P?"pixel":"orbit"))p1.setAttribute("aria-current","page");else p1.removeAttribute("aria-current");if(P)Z1(!1);else Z1(Q("rotate-mode").getAttribute("aria-pressed")==="true");if(Q("north").disabled=P,P)document.title="云上校园 · 等距模式";clearTimeout(Z8),C.resume(),z(),_1();let v1=!Z2;if(v1)y(new F2.Vector3,40,34,320),Z2=!0,Z=!0;if(Z)a1();if(v1&&J2?.cut?.id===p2)E2=J2.cut,E.cut(E2);if(o8(),l&&Q("env-panel").hidden)Q("env-button").click();D1(),J1(),q2()},suspend(){if(R6.cancel(),C.suspend(),clearTimeout(Z8),Z8=setTimeout(()=>T1.release(),1e4),H1.release(),clearTimeout(s2),j2=!1,$.classList.remove("manipulating"),V2?.motion(!1),C.motion(!1),clearTimeout(r2),clearTimeout(k2),k2=0,cancelAnimationFrame(N2),N2=0,b3(!1),Q("env-button").getAttribute("aria-expanded")==="true")Q("env-button").click()},flush:D1}}export{fJ as mountOrbit};
