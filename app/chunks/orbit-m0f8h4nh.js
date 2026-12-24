import{a as J3,b as j5,c as G7,d as D7,e as I7,f as _7,g as O7,h as F7,i as E7,j as L7}from"./app-2qn521mt.js";import{oa as N0,pa as j8,qa as o2,ra as M7,sa as U7,ta as K5}from"./app-tf6e3xkm.js";import{Aa as z0,ua as j0,va as Y6,wa as c3,xa as D3,za as G3}from"./app-z8pzm6j6.js";import{Oa as $0,Pa as Z3,Qa as Q8,Ra as u2,Sa as B7,Ta as o3,Ua as D8,Va as N7,Wa as W7,Ya as J0}from"./app-8j0tbs56.js";import{tc as Q1}from"./app-7sfhqjbv.js";function L5($,J){let Q=J.info.offsets[$.id]??J.height($.origin[0],$.origin[2]),[N,W,X,B,V,M]=$.bounds;if((B-N)*(M-X)<30&&V-W<8){let D=[0,0.5,1].flatMap((K)=>[0,0.5,1].map((_)=>J.height(N+(B-N)*K,X+(M-X)*_))),E=W+Q-Math.max(...D);if(E>0.15)Q-=E}return Q}function P5($,J,Q,N,W){let X=Q.heading*Math.PI/180,B=Q.span/W,V=($-N/2)*B,M=(J-W/2)*B/Math.sin(Q.pitch*Math.PI/180);return[V*Math.cos(X)+M*Math.sin(X),M*Math.cos(X)-V*Math.sin(X)]}function A5([$,J]){let Q=J.x-$.x,N=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(Q,N)),angle:Math.atan2(N,Q)}}function S7($,J,Q){if(Q)return"transform";let[N,W]=J.map((V,M)=>({x:V.x-$[M].x,y:V.y-$[M].y})),X=Math.hypot(N.x+W.x,N.y+W.y)/2,B=Math.hypot(N.x-W.x,N.y-W.y)/2;if(X>=5&&X>B*1.4&&N.x*W.x+N.y*W.y>0)return"orbit";if(B>=5)return"transform";return null}function j7($,J,Q,N,W,X,B,V){let M={...$},D=J[0],E=Q[0];if(Q.length===2){if(D=A5(J),E=A5(Q),N==="orbit")return M.heading-=(E.x-D.x)*0.3,M.pitch=Math.max(20,Math.min(65,$.pitch-(E.y-D.y)*0.22)),M;M.span=Math.min(V.max,Math.max(V.min,$.span*D.distance/E.distance));let H=E.angle-D.angle;if(!W)M.heading+=Math.atan2(Math.sin(H),Math.cos(H))*180/Math.PI}let K=P5(D.x,D.y,$,X,B),_=P5(E.x,E.y,M,X,B);return M.x+=K[0]-_[0],M.z+=K[1]-_[1],M}function C5($,{read:J,apply:Q,limits:N,fixed:W,start:X,end:B,pick:V}){let M=new Map,D=[],E=[],K=null,_=null,H=0,G=()=>Array.from(M.values());function q(){if(cancelAnimationFrame(H),H=0,!M.size||M.size>2)return;let P=G();if(P.every((k,d)=>k.x===D[d].x&&k.y===D[d].y))return;if(P.length===2){let k=S7(E,P,W());if(k)K=k,E=P;if(!K)return}if(P.length===1&&_)return;Q(j7(J(),D,P,K,W(),$.clientWidth,$.clientHeight,N())),D=P}function A(){D=G(),E=D,K=null}function S(P){let k=$.getBoundingClientRect();return{x:P.clientX-k.left,y:P.clientY-k.top}}function U(P){if(P.pointerType!=="touch")return;P.stopImmediatePropagation(),q();let k=S(P);if(_=M.size===0?k:null,!M.size)X();M.set(P.pointerId,k),$.setPointerCapture(P.pointerId),A()}function F(P){if(!M.has(P.pointerId))return;P.stopImmediatePropagation();let k=S(P);if(_&&Math.hypot(_.x-k.x,_.y-k.y)>4)_=null;if(M.set(P.pointerId,k),!H)H=requestAnimationFrame(q)}function T(P){if(!M.has(P.pointerId))return;if(P.stopImmediatePropagation(),P.type==="pointerup")F(P);else _=null;if(q(),M.delete(P.pointerId),A(),!M.size){if(B(),_)V(P.clientX,P.clientY)}_=null}function C(){cancelAnimationFrame(H),H=0,_=null;let P=[...M.keys()];M.clear(),A();for(let k of P)if($.hasPointerCapture(k))$.releasePointerCapture(k);if(P.length)B()}for(let[P,k]of Object.entries({pointerdown:U,pointermove:F,pointerup:T,pointercancel:T,lostpointercapture:T}))$.addEventListener(P,k,!0);return window.addEventListener("blur",C),{cancel:C}}import*as J8 from"three";var W3=[-2700,-4200,4400,2400];import*as n2 from"three";var z1={envSun:{value:new n2.Vector3(0,1,0)},envBeam:{value:new n2.Vector3(1,1,1)},envSky:{value:new n2.Vector3(0.7,0.7,0.7)},envGround:{value:new n2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new n2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLandMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new n2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new n2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new n2.Vector4},envPhenology:{value:new n2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new n2.Vector3},envGlow:{value:new n2.Vector3},envFocus:{value:new n2.Vector3},envEye:{value:new n2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new n2.Matrix4},envNearInfo:{value:new n2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new n2.Matrix4},envTopInfo:{value:new n2.Vector4(640,200,0,0)},envHeightMask:{value:0}},k7=[0.085,0.16,0.33],w7=[0.05,0.06,0.07];function F0($,J){let Q=Math.max($,-3),N=1/(Math.sin(Q*Math.PI/180)+0.15*Math.pow(Q+3.885,-1.253));return k7.map((W,X)=>Math.exp(-(W+w7[X]*(1+4*J))*N))}var q5=($,J,Q)=>{return $=Math.min(1,Math.max(0,($-J)/(Q-J))),$*$*(3-2*$)},E0=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function L0({alt:$,cloud:J,rain:Q,snow:N,haze:W,day:X,twilight:B,daylight:V}){let M=(m,w)=>Math.exp(-(((X-m)/w)**2)),D=M(205,60),E=M(15,50)+M(365,50),K=0.08+0.1*D-0.03*E+0.6*W+0.15*Q,_=F0(60,K),H=F0(Math.max($,-1),K).map((m,w)=>(m/_[w])**0.6),G=F0(Math.max($,6),K).map((m,w)=>(m/_[w])**0.6),q=E0(G),A=[1.42,0.88,0.47],S=1-q5($,-1,7),U=G.map((m,w)=>m/q*(1-S)+A[w]*S),F=q5($,-1,0.6),T=Math.max(E0(H),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),C=0.92+0.06*V,P=U.map((m)=>C*m*T*F*(1-J*0.94)),k=J*B*(0.3+0.08*V-0.07*Q+0.06*N),d=(0.72-0.14*V*(1-J))*(1-J)+J,g=[(0.46+0.1*B+0.3*V)*d+k,(0.55+0.09*B+0.255*V)*d+k*0.97,(0.69+0.03*B+0.22*V)*d+k*0.9],e=E0(g),N1=Math.min(1,K*0.9+W*0.6);g=g.map((m,w)=>m*(1-N1)+e*[1.03,1,0.96][w]*N1);let X1=g.map((m,w)=>m*[0.7,0.66,0.56][w]+P[w]*0.16*[1,0.96,0.88][w]);return{beam:P,sky:g,ground:X1}}function T5($,J,Q){let N=null,W=0,X=new n2.OrthographicCamera;X.layers.set(2);let B=new n2.Color(16777215);return{render(V,M,D,E){if(W!==D)N?.dispose(),N=new n2.WebGLRenderTarget(D,D,{minFilter:n2.NearestFilter,magFilter:n2.NearestFilter,generateMipmaps:!1}),W=D;let K=new n2.Box3().setFromPoints(M),_=K.getCenter(new n2.Vector3);X.position.set(_.x,K.max.y+10,_.z),X.up.set(0,0,-1),X.lookAt(_.x,K.min.y,_.z),X.updateMatrixWorld();let H=Math.max(K.max.x-K.min.x,K.max.z-K.min.z);Object.assign(X,{left:-H/2,right:H/2,top:H/2,bottom:-H/2,near:1,far:K.max.y-K.min.y+20}),X.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),J.envTopInfo.value.set(H,X.far-X.near,0,0);let{background:G,overrideMaterial:q}=V,A=$.getRenderTarget();V.background=B,V.overrideMaterial=Q;let S=(U)=>{$.setRenderTarget(U),$.render(V,X)};if(E)E(N,S);else S(N);$.setRenderTarget(A),V.overrideMaterial=q,V.background=G,J.envTop.value=N.texture},dispose(){N?.dispose(),J.envTop.value=null}}}var H8=`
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
`;var v7=40;function R5($,J,Q){let N=new J8.Scene,W=new J8.Camera,X=new J8.Frustum,B=new J8.Matrix4,V=J.map(([F,T])=>new J8.Box3(new J8.Vector3(F,-12,T),new J8.Vector3(F+64,20,T+64))),M=matchMedia("(prefers-reduced-motion: reduce)"),D={...z1,frame:{value:null},crop:{value:new J8.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new J8.Matrix4},upUV:{value:new J8.Vector2},ceiling:{value:1},texel:{value:new J8.Vector2(1,1)}},E=new J8.Vector4,K=new J8.ShaderMaterial({uniforms:D,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),_=new J8.Mesh(new J8.PlaneGeometry(2,2),K);_.frustumCulled=!1,N.add(_);let H,G;function q(){clearTimeout(H),cancelAnimationFrame(G)}function A(){if(document.hidden||!D.frame.value)return;if(D.seconds.value=performance.now()/1000,$.render(N,W),D.waves.value>0&&!M.matches)H=setTimeout(()=>{G=requestAnimationFrame(A)},40)}function S(F){return F.updateMatrixWorld(),X.setFromProjectionMatrix(B.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse)),V.some((T)=>X.intersectsBox(T))}function U(){if(q(),!document.hidden)Q()}return M.addEventListener("change",U),document.addEventListener("visibilitychange",U),{reach(F){return F.updateMatrixWorld(),E.set(0,1,0,0).applyMatrix4(F.matrixWorldInverse),2*v7*Math.abs(E.y)},eligible(F){return!M.matches&&!document.hidden&&S(F)},present(F,T,C){q(),D.frame.value=T.texture,D.crop.value.copy(T.crop),D.ceiling.value=T.ceiling??1;let P=T.texture.image;if(P?.width)D.texel.value.set(1/P.width,1/P.height);D.waves.value=C,D.toWorld.value.multiplyMatrices(F.matrixWorld,F.projectionMatrixInverse),E.set(0,1,0,0).applyMatrix4(F.matrixWorldInverse).applyMatrix4(F.projectionMatrix),D.upUV.value.set(E.x*0.5,E.y*0.5),A()},stop:q,release(){q(),D.frame.value=null}}}var x8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",x7={gate:x8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:x8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:x8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:x8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:x8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:x8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:x8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:x8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:x8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:x8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:x8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:x8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:x8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},g7=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function f7($="",J=""){for(let Q of[$,J])for(let[N,W]of g7)if(W.test(Q))return N;return"pin"}function S5($,J){return x7[f7($,J)]}function z5($,J,Q){let[N,W,X,B]=j5.bounds,V=360,M=J.getAzimuthalAngle(),D=J.getPolarAngle(),E=Math.sin(M),K=Math.cos(M),_=Math.max(0.1,Math.cos(D)),H=Math.sin(D)/_,G=($.right-$.left)/($.top-$.bottom),q=G*Math.abs(K)+Math.abs(E)/_,A=G*Math.abs(E)+Math.abs(K)/_,S=Math.min((X-N-720)/q,(B-W-720)/A),U=Math.min(($.top-$.bottom)/$.zoom,S),F=J.target,T=(m,w,b)=>Math.max(w,Math.min(b,m));F.y=T(F.y,-10,100);let C=U*q/2,P=U*A/2,k=F.y*H*E,d=F.y*H*K;F.x=T(F.x,Math.max(Q[0],N+360+C+k),Math.min(Q[2],X-360-C+k)),F.z=T(F.z,Math.max(Q[1],W+360+P+d),Math.min(Q[3],B-360-P+d));let g=U*0.65*H+500,e=Math.max(3600,g+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(e).add(F);let N1=($.top-$.bottom)/U,X1=e+g+400;if(Math.abs($.zoom-N1)>0.0000000001||Math.abs($.far-X1)>0.001)$.zoom=N1,$.far=X1,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as P8 from"three";function k5($){let J=new P8.OrthographicCamera,Q=new P8.Matrix4,N=new P8.Matrix4,W=new P8.Vector2,X=new P8.Vector4,B={texture:null,crop:X,drawn:!1,ceiling:1},V=new Map,M=null,D="",E=!1,K=!1,_=!1,H=[0,0,0,0],G=[],q=new P8.Vector3;function A(U,F){let T=1/0,C=1/0,P=-1/0,k=-1/0;for(let d of G)for(let g=0;g<8;g++){q.set(g&1?d.max.x:d.min.x,g&2?d.max.y:d.min.y,g&4?d.max.z:d.min.z).applyMatrix4(N);let e=(q.x+1)/2*U,N1=(q.y+1)/2*F;T=Math.min(T,e),C=Math.min(C,N1),P=Math.max(P,e),k=Math.max(k,N1)}return T=Math.max(H[0],Math.floor(T)-2),C=Math.max(H[1],Math.floor(C)-2),P=Math.min(H[2],Math.ceil(P)+2),k=Math.min(H[3],Math.ceil(k)+2),P>T&&k>C?[T,C,P-T,k-C]:null}function S(U){Q.copy(N).multiply(U.matrixWorld).multiply(U.projectionMatrixInverse);let F=Q.elements;X.set(F[0],F[5],(1+F[12]-F[0])/2,(1+F[13]-F[5])/2)}return{get damageDraw(){return Boolean(B.damageDraw)},invalidate(){E=!1,G.length=0},damage(U){if(!E)return;for(let F of U)G.push(F.clone())},get scissored(){return E&&_},fill(){if(!E||!_)return!1;return E=!1,K=!1,!0},release(){for(let U of V.values())U.dispose();V.clear(),M=null,D="",B.texture=null,E=!1},capture(U,F,T=1,C=4,P=0,k=!1){if(U.updateMatrixWorld(),$.getDrawingBufferSize(W),T<1)W.set(Math.max(1,Math.round(W.x*T)),Math.max(1,Math.round(W.y*T)));C=Math.min(C,$.capabilities.maxSamples);let d=T+"/"+C;if(d!==D)D=d,E=!1,M=V.get(D)||null;B.drawn=!1;let g=0.87,e=Math.ceil(W.y*(1/g-1)/2),N1=P||k?Math.ceil(W.y*0.75):0,X1=(U.top-U.bottom)/U.zoom/W.y,m=P?Math.min(e+N1,Math.max(e,Math.ceil(P/X1))):0,w=W.x+2*Math.ceil(W.x*(1/g-1)/2),b=W.y+2*e+N1;if(!M){M=new P8.WebGLRenderTarget(w,b,{minFilter:P8.LinearFilter,magFilter:P8.LinearFilter,generateMipmaps:!1,samples:C}),V.set(D,M);for(let[p,Y1]of V)if(V.size>2&&Y1!==M)Y1.dispose(),V.delete(p)}else if(M.width!==w||M.height!==b)M.setSize(w,b),E=!1;if(E)S(U);if(E)X.z=Math.round(X.z*w)/w,X.w=Math.round(X.w*b)/b;let a=X.z*w,r=X.w*b,D1=a+X.x*w,I1=Math.min(b,r+X.y*b+m),K1=16,j1=!E||J.quaternion.angleTo(U.quaternion)>0.000001||Math.abs(X.x*w/W.x-1)>0.00001||Math.abs(X.y*b/W.y-1)>0.00001;if(j1||a<H[0]+(P&&H[0]>0?K1:0)-0.001||r<H[1]-0.001||D1>H[2]-(P&&H[2]<w?K1:0)+0.001||I1>H[3]+0.001||r+X.y*b>H[3]+0.001){J.copy(U),J.left*=w/W.x,J.right*=w/W.x;let p=U.top+U.bottom+N1*(U.top-U.bottom)/W.y/U.zoom,Y1=(U.top-U.bottom)*(W.y+2*e+N1)/W.y/2;J.top=p/2+Y1,J.bottom=p/2-Y1,J.updateProjectionMatrix(),J.updateMatrixWorld(),N.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let x1=(w-W.x)/2,_1=K&&j1;_=_1;let c1=P?Math.min(b,2*e+W.y+m):b-N1;if(_1)H.splice(0,4,Math.max(0,x1-(P?K1:0)),e,Math.min(w,x1+W.x+(P?K1:0)),P?c1:e+W.y);else H.splice(0,4,0,0,w,c1);let N2=$.getRenderTarget();M.scissor.set(H[0],H[1],H[2]-H[0],H[3]-H[1]),M.scissorTest=_1,$.setRenderTarget(M);try{F(J)}finally{M.scissorTest=!1,M.scissor.set(0,0,w,b),$.setRenderTarget(N2)}E=!0,B.drawn=!0,G.length=0,S(U),K=!0}else if(G.length){let p=A(w,b);if(G.length=0,p){let Y1=$.getRenderTarget();M.scissor.set(...p),M.scissorTest=!0,$.setRenderTarget(M),B.damageDraw=!0;try{F(J)}finally{B.damageDraw=!1,M.scissorTest=!1,M.scissor.set(0,0,w,b),$.setRenderTarget(Y1)}B.drawn=!0}K=!1}else K=!1;return B.texture=M.texture,B.ceiling=H[3]/b,B}}}function w5($,J=1){let Q=[];return{push(){if(typeof $.fenceSync!=="function"||$.isContextLost())return;let N=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);if(N)Q.push({sync:N,at:performance.now()}),$.flush()},full(){if($.isContextLost())Q.length=0;while(Q.length){let{sync:N,at:W}=Q[0];if($.getSyncParameter(N,$.SYNC_STATUS)!==$.SIGNALED&&performance.now()-W<5000)break;$.deleteSync(N),Q.shift()}return Q.length>J}}}import*as f2 from"three";import*as h5 from"three";var v5={"art/3d/campus-first.bin.gz":{revision:"fda55b3ee654c899",scale:0.06,sha:"db1303053fd512be",source:"art/3d/catalog.json",triangles:29545},"art/3d/geography-first.webp":{revision:"1b94a17f9c8bd08a",sha:"44e3151bb5a63ef3",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"8612b568710a4b24",sha:"0dd21f9a2eaaec27",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"85965cd9deb3eecf",sha:"381e8d171cccb149",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"f563ee4405538834",sha:"6ce0f7f88e5196db",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"0e355544d0266bf1",sha:"3848968e363a1bb8",source:"art/tsinghua/terrain.dat"}};var C0=250,r3=0,x5=0,P0=0,g5=-1/0,u3=new Set;function f5(){g5=performance.now()}function b5(){let $=performance.now();for(let J of u3)if($-J.seen>2000)u3.delete(J);return u3.size>0}function q0($){if($>250)r3=3,x5=performance.now()+Math.min(30000,Math.max(2000,3*$));else r3=Math.max(0,r3-1)}function T0($){P0=Math.max(P0,performance.now()+$)}var A0=0;try{new PerformanceObserver(($)=>{for(let J of $.getEntries())if(J.duration>=500)A0=Math.max(A0,J.startTime+J.duration+Math.min(20000,4*J.duration))}).observe({type:"longtask"})}catch{}function M3(){let $=performance.now();return r3>0&&$<x5||$<P0||$<A0}function q3($,J,Q){if(y7($,J,Q)>=Q)return u3.delete($),Q;return $.seen=performance.now(),u3.add($),$.progress}function y7($,J,Q){if($.last===void 0)return $.first=J,$.last=J,$.elapsed=0,$.progress=M3()?Q:0;let N=J-$.last;if(N>250||$.first<=g5)return Q;return $.elapsed=($.elapsed||0)+Math.min(50,Math.max(0,N)),$.last=J,$.progress=Math.max($.elapsed,Math.max(0,J-$.first)*Q/Math.max(1000,Q))}function O8($,J){let Q=globalThis.campusEarly,N=Q?.get($);if(N)return Q.delete($),N;return fetch($,J)}function R0($){let J=v5[$]?.revision;return J?$+"?v="+J:$}function T3($){let J=R0($);return globalThis.campusEarly?.has(J)?J:null}function a3(){let $;return{promise:new Promise((Q)=>{$=Q}),open:$}}var u5=a3(),p5=a3(),m5=a3(),t3=u5.promise,g8=p5.promise,h7=m5.promise;function c5(){p5.open()}var U3=g8.then(()=>r8()),d5=a3(),R3=d5.promise.then(()=>r8());function l5(){d5.open()}function n5(){u5.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function o5(){m5.open()}var r8=()=>h7.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)})),y5=Promise.resolve();function V3($){let J=y5.then(()=>new Promise((Q)=>{if(!b5()||document.hidden){setTimeout(Q,0);return}f5(),requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(Q,0)))})).then($);return y5=J.catch(()=>{}),J}async function u7($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let Q=URL.createObjectURL($);try{let N=new Image;return N.src=Q,await N.decode(),N}finally{URL.revokeObjectURL(Q)}}async function M8($,{priority:J,cache:Q,flipY:N=!1}={}){let W={...J&&{priority:J},...Q&&{cache:Q}},X=await(J||Q?fetch($,W):O8($));if(!X.ok)throw Error($+" "+X.status);let B=await u7(await X.blob(),N),V=new h5.Texture(B);return V.flipY=N&&!(globalThis.ImageBitmap&&B instanceof ImageBitmap),V.needsUpdate=!0,V}import*as q8 from"three";function p3($,J,Q,N){let W=Q.reduce((G,q)=>G+q.position.length/3,0),X=Object.fromEntries(Object.entries(N).map(([G,q])=>[G,new Float32Array(W*q)])),B=Object.fromEntries(Object.entries(X).map(([G,q])=>[G,new q8.BufferAttribute(q,N[G])])),V=()=>{let G=new q8.BufferGeometry;for(let[q,A]of Object.entries(B))G.setAttribute(q,A);return G},M=[],D=X.position,E=new q8.Vector3,K=0;for(let G of Q){let q=G.position.length/3;for(let[F,T]of Object.entries(X))T.set(G[F],K*N[F]);let A=V();A.setDrawRange(K,q);let S=A.boundingBox=new q8.Box3;for(let F=K;F<K+q;F++)S.expandByPoint(E.fromArray(D,F*3));A.boundingSphere=S.getBoundingSphere(new q8.Sphere);let U=new q8.Mesh(A,J);$.add(U),M.push(U),K+=q}let _=V();_.boundingBox=M.reduce((G,q)=>G.union(q.geometry.boundingBox),new q8.Box3),_.boundingSphere=_.boundingBox.getBoundingSphere(new q8.Sphere);let H=new q8.Mesh(_,J);return H.visible=!1,$.add(H),{setWide(G){if(H.visible===G)return;H.visible=G;for(let q of M)q.visible=!G}}}var S0=null;function i5($){S0=$}function a8($,J){if(!S0){J();return}let Q=!1,N=()=>{if(!Q)Q=!0,J()};S0($).then(N,N)}var t8=-1,e3=-0.5,s5=2.5;var r5="art/tsinghua/";async function m3($){return o2(r5+$+".json",{options:{cache:"no-cache"},fetcher:O8})}async function a5(){await g8;let[$,J,Q]=await Promise.all([o2(r5+"street-mesh.bin.gz",{read:"blob"}),m3("field-lines"),m3("oneway")]),N=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(N.length%7)throw Error("Incomplete regional pavement mesh");return{packed:N,lines:J,directions:Q}}function t5($,J,Q,N){let W=new f2.Group,X=new Map,B=null,V=!1,M=()=>new f2.BufferGeometry().setAttribute("position",new f2.Float32BufferAttribute([],3)),D=2,E={value:0},K=new f2.Vector2,_=new f2.MeshBasicMaterial({color:14737102,side:f2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,transparent:!0,depthWrite:!1,blending:f2.CustomBlending,blendEquation:f2.AddEquation,blendSrc:f2.SrcAlphaFactor,blendDst:f2.OneMinusSrcAlphaFactor,blendSrcAlpha:f2.ZeroFactor,blendDstAlpha:f2.OneFactor});_.onBeforeCompile=(A)=>{A.uniforms.linePixel=E,A.vertexShader=A.vertexShader.replace("void main() {",`attribute vec3 across;uniform float linePixel;varying float vCover;
void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float hw=length(across),need=.5*${D.toFixed(2)}*linePixel;vCover=1.;
        if(hw>0. && hw<need){transformed+=across*(need/hw-1.);vCover=hw/need;}`),A.fragmentShader=A.fragmentShader.replace("void main() {",`varying float vCover;
void main() {`).replace("vec4 diffuseColor = vec4( diffuse, opacity );","vec4 diffuseColor = vec4( diffuse, opacity*vCover );")};let H=new f2.Mesh(M(),_);H.onBeforeRender=(A,S,U)=>{if(!U.isOrthographicCamera){E.value=0;return}let F=A.getRenderTarget(),T=F?F.height:A.getDrawingBufferSize(K).y;E.value=(U.top-U.bottom)/U.zoom/Math.max(1,T)};let G=new f2.Mesh(M(),new f2.MeshBasicMaterial({color:16772013,side:f2.DoubleSide}));G.visible=!1,W.add(G),$.add(W,H),Promise.all([Q,r8()]).then(([A])=>V3(()=>q(A))).catch((A)=>console.error("Regional streets",A));function q({packed:A,lines:S,directions:U}){let F=new f2.ShaderMaterial({uniforms:J.thematic,side:f2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${H8}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let k=0;k<A.length;k+=7){let d=A[k+6],g=Math.floor(A[k]/24000)+","+Math.floor(A[k+1]/24000);if(!X.has(g))X.set(g,{pos:[],kind:[]});let e=X.get(g);for(let N1=0;N1<3;N1++){let X1=A[k+N1*2]/100,m=A[k+N1*2+1]/100,w=d===1?0.19:d===2?0.11:d===3?0.13:0.23+(d-4)*0.035;e.pos.push(X1,J.height(X1,m)+w,m),e.kind.push(d)}}if(X.size)B=p3(W,F,[...X.values()].map((k)=>({position:k.pos,roadType:k.kind})),{position:3,roadType:1}),B.setWide(V),W.traverse((k)=>{if(k.isMesh)k.renderOrder=e3});let T=[],C=[];for(let k of S)for(let d=1;d<k.length;d++){let b=function(a,r){let D1=g[0]+(e[0]-g[0])*a+X1*r,I1=g[1]+(e[1]-g[1])*a+m*r;return[D1,J.height(D1,I1)+0.06,I1]},g=k[d-1],e=k[d],N1=Math.hypot(e[0]-g[0],e[1]-g[1]);if(N1<0.01)continue;let X1=(e[1]-g[1])*0.09/N1,m=(g[0]-e[0])*0.09/N1,w=Math.ceil(N1/3);for(let a=0;a<w;a++){let r=a/w,D1=(a+1)/w;for(let I1 of[b(r,-1),b(D1,-1),b(D1,1),b(r,-1),b(D1,1),b(r,1)])T.push(...I1);for(let I1 of[-1,-1,1,-1,1,1])C.push(X1*I1,0,m*I1)}}H.geometry.dispose(),H.geometry=new f2.BufferGeometry,H.geometry.setAttribute("position",new f2.Float32BufferAttribute(T,3)),H.geometry.setAttribute("across",new f2.Float32BufferAttribute(C,3));let P=[];for(let[k,d,g,e]of U)for(let[N1,X1]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let m=k+N1*g-X1*e,w=d+N1*e+X1*g;P.push(m,J.height(m,w)+0.53,w)}G.geometry.dispose(),G.geometry=new f2.BufferGeometry,G.geometry.setAttribute("position",new f2.Float32BufferAttribute(P,3)),N()}return{roads:W,sports:H,guide:G,setWide(A){V=A,B?.setWide(A)}}}import*as V8 from"three";var e5=1.5,p7=0.55,h8=0.85,S3=1.5;function m7($){let J=new DataView($),Q=J.getInt32(0,!0),N=[],W=4;for(let X=0;X<Q;X++){let B=J.getUint16(W,!0),V=J.getUint8(W+2),M=J.getUint8(W+3),D=J.getUint8(W+4),E=J.getUint8(W+5)/8;W+=6;let K=J.getInt32(W,!0),_=J.getInt32(W+4,!0);W+=8;let H=[[K/4,_/4]];for(let q=1;q<B;q++)K+=J.getInt16(W,!0),_+=J.getInt16(W+2,!0),W+=4,H.push([K/4,_/4]);let G=new Uint8Array($,W,B-1).slice();W+=B-1,N.push({points:H,cls:V,lanes:M,oneway:D&1,layer:D>>1&7,over:D>>4&1,inner:D>>5&1,link:D>>6&1,half:E,marks:G})}for(let X=J.getInt32(W,!0),B=W+4;X>0;X--){let V=N[J.getInt32(B,!0)],M=V.points.length;B+=4,V.lift=Array.from({length:M},(D,E)=>J.getUint16(B+2*E,!0)/100),B+=2*M,V.edges=new Uint8Array($,B,M-1),B+=M-1}return N}async function $6(){await g8;let $=await o2("art/environment/city-streets.bin.gz",{read:"blob"});return m7(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function J6($,J,Q,N,W,X,B=X){let V={...N.thematic,viewport:{value:new V8.Vector2(1,1)},depthScale:{value:0.0001}},M=new V8.ShaderMaterial({uniforms:V,side:V8.DoubleSide,vertexShader:`
    uniform vec2 viewport;
    attribute vec2 miter;attribute vec4 road;attribute vec3 meta;
    varying vec3 p;varying vec2 lateral;varying vec3 info;varying float along,mark;
    void main(){
      float hw=road.x,side=road.y;
      vec3 m=vec3(miter.x,0.,miter.y);
      vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(position+m,1.);
      // Pixels per metre across the road (the miter vector is ≥ 1 m long): the ribbon is the
      // carriageway plus a margin of ${e5} px for the fragment shader's box filter.
      float ppm=max(length((b.xy/b.w-a.xy/a.w)*viewport*.5),1e-4);
      float reach=hw+${e5}/ppm;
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
    }`}),D=new V8.Mesh(new V8.BufferGeometry,M);D.frustumCulled=!1,D.visible=!1;let E={position:[],normal:[]},K=new V8.Mesh(new V8.BufferGeometry,new V8.ShaderMaterial({uniforms:V,side:V8.DoubleSide,vertexShader:`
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
    }`}));K.layers.enable(2),K.visible=!1,$.add(K),K.onBeforeRender=(A,S,U)=>{if(U.layers.mask===4&&U.matrixWorld.elements[9]>0.9999)K.geometry.setDrawRange(0,0)},K.onAfterRender=()=>K.geometry.setDrawRange(0,1/0);let _=new V8.Vector2;D.onBeforeRender=(A,S,U)=>{A.getDrawingBufferSize(_);let F=A.getRenderTarget();if(F)_.set(F.width,F.height);V.viewport.value.copy(_),V.depthScale.value=0.2/Math.max(1,U.far-U.near)},$.add(D),Promise.all([W,r8()]).then(([A])=>V3(()=>H(A))).catch((A)=>console.error("City streets",A));function H(A){let[S,U,F,T]=Q,C=[],P=[],k=[],d=[],g=[],e=new Map,N1=(w)=>w.join();for(let w of A)if(w.lift)for(let[b,a,r]of[[w.points[0],w.points[1],1],[w.points.at(-1),w.points.at(-2),-1]]){let D1=Math.hypot(a[0]-b[0],a[1]-b[1]),I1=N1(b);if(!e.has(I1))e.set(I1,[]);e.get(I1).push({r:w,dir:[(a[0]-b[0])*r/D1,(a[1]-b[1])*r/D1]})}let X1=(w,b,a)=>{let r=w.lift&&(e.get(N1(b))||[]).filter((D1)=>D1.r!==w&&D1.r.half===w.half&&D1.dir[0]*a[0]+D1.dir[1]*a[1]>0.8);return r?.length===1?r[0].dir:null};for(let w of A){let b=[],a=[];for(let i=1;i<w.points.length;i++){let[W2,L2]=w.points[i-1],[b1,m1]=w.points[i],X2=Math.hypot(b1-W2,m1-L2),I2=Math.max(W2,b1)>S-50&&Math.min(W2,b1)<F+50&&Math.max(L2,m1)>U-50&&Math.min(L2,m1)<T+50,t=w.lift?1:Math.max(1,Math.ceil(X2/(I2?12:400)));for(let g1=i===1?0:1;g1<=t;g1++)if(b.push([W2+(b1-W2)*g1/t,L2+(m1-L2)*g1/t]),g1>0)a.push(w.marks[i-1])}if(b.length<2)continue;let r=[0];for(let i=1;i<b.length;i++)r.push(r[i-1]+Math.hypot(b[i][0]-b[i-1][0],b[i][1]-b[i-1][1]));let D1=b.map(([i,W2])=>J(i,W2)),I1=new Float32Array(b.length);for(let i=1;i<b.length;i++){let[W2,L2]=b[i-1],[b1,m1]=b[i],X2=r[i]-r[i-1],I2=Math.ceil(X2/3),t=0;if(X2<60)for(let g1=1;g1<I2;g1++){let L1=g1/I2;t=Math.max(t,J(W2+(b1-W2)*L1,L2+(m1-L2)*L1)-(D1[i-1]+(D1[i]-D1[i-1])*L1))}I1[i-1]=Math.max(I1[i-1],t),I1[i]=Math.max(I1[i],t)}if(w.lift)for(let i=0;i<b.length;i++)D1[i]+=w.lift[i],I1[i]*=Math.max(0,1-2*w.lift[i]);let K1=w.half,j1=(i,W2)=>{let L2=W2[0]-i[0],b1=W2[1]-i[1],m1=Math.hypot(L2,b1)||1;return[L2/m1,b1/m1]},p=j1(b[0],b[1]),Y1=j1(b.at(-2),b.at(-1)),x1=[],_1=b.length-1,c1=X1(w,b[0],p),N2=X1(w,b[_1],Y1),r1=(i,W2)=>w.lift&&w.lift[i]>0.3?(D1[i]+I1[i]-D1[W2]-I1[W2])/Math.max(1,Math.abs(r[i]-r[W2]))*K1-0.03:0;x1.push([b[0][0]-p[0]*K1,b[0][1]-p[1]*K1,D1[0]+I1[0]+r1(0,1),-p[1],p[0],-K1]);for(let i=0;i<=_1;i++){let W2=i?j1(b[i-1],b[i]):c1||p,L2=i<_1?j1(b[i],b[i+1]):N2||Y1,b1=-(W2[1]+L2[1]),m1=W2[0]+L2[0],X2=Math.hypot(b1,m1);if(X2<0.001)b1=-W2[1],m1=W2[0];else b1/=X2,m1/=X2;let I2=Math.max(0.5,b1*-W2[1]+m1*W2[0]);x1.push([b[i][0],b[i][1],D1[i]+I1[i],b1/I2,m1/I2,r[i]])}x1.push([b[_1][0]+Y1[0]*K1,b[_1][1]+Y1[1]*K1,D1[_1]+I1[_1]+r1(_1,_1-1),-Y1[1],Y1[0],r[_1]+K1]);for(let i=1;i<x1.length;i++){if(i===1&&c1||i===x1.length-1&&N2)continue;let W2=i===1||i===x1.length-1?0:a[i-2],L2=C.length/3;for(let[b1,m1,X2,I2,t,g1]of[x1[i-1],x1[i]])for(let L1 of[-1,1])C.push(b1,X2,m1),P.push(I2,t),k.push(w.half,L1,g1,W2),d.push(w.lanes,w.oneway,w.cls+4*w.layer+32*(w.over||w.inner)+64*w.link);g.push(L2,L2+1,L2+2,L2+1,L2+3,L2+2)}if(w.lift)q(w,x1)}let m=D.geometry;if(m.setAttribute("position",new V8.Float32BufferAttribute(C,3)),m.setAttribute("miter",new V8.Float32BufferAttribute(P,2)),m.setAttribute("road",new V8.Float32BufferAttribute(k,4)),m.setAttribute("meta",new V8.Float32BufferAttribute(d,3)),m.setIndex(g),E.position.length){let w=K.geometry;w.setAttribute("position",new V8.Float32BufferAttribute(E.position,3)),w.setAttribute("normal",new V8.Float32BufferAttribute(E.normal,3)),w.computeBoundingSphere(),K.visible=!0}D.visible=!0,B(),X()}function G(A,S,U,F,T){for(let C of[A,S,U,S,F,U])E.position.push(...C),E.normal.push(...T)}function q(A,S){let U=(P,k,d)=>{let g=S[P+1];return[g[0]+g[3]*k,d,g[1]+g[4]*k]},F=(P)=>S[P+1][2],T=A.layer>0,C=A.half+p7;for(let P=0;P<A.edges.length;P++){let k=A.edges[P],d=F(P),g=F(P+1);if(Math.max(A.lift[P],A.lift[P+1])<0.3)continue;let e=k&1?-C:-A.half,N1=k&2?C:A.half;if(G(U(P,e,d-0.06),U(P,N1,d-0.06),U(P+1,e,g-0.06),U(P+1,N1,g-0.06),[0,1,0]),T)G(U(P,e,d-S3),U(P,N1,d-S3),U(P+1,e,g-S3),U(P+1,N1,g-S3),[0,-1,0]);for(let[X1,m]of[[1,-1],[2,1]]){if(!(k&X1))continue;let w=[S[P+1][3]*m,0,S[P+1][4]*m],b=Math.hypot(w[0],w[2]);w[0]/=b,w[2]/=b;let a=(C-0.35)*m,r=C*m,D1=(j1,p)=>{if(T)return p-S3;let Y1=U(j1,r,0);return Math.min(p,J(Y1[0],Y1[2]))-0.5};G(U(P,a,d+h8),U(P,r,d+h8),U(P+1,a,g+h8),U(P+1,r,g+h8),[0,1,0]),G(U(P,r,d+h8),U(P,r,D1(P,d)),U(P+1,r,g+h8),U(P+1,r,D1(P+1,g)),w),G(U(P,a,d+h8),U(P,a,d-0.06),U(P+1,a,g+h8),U(P+1,a,g-0.06),[-w[0],0,-w[2]]);let I1=[S[P+2][0]-S[P+1][0],0,S[P+2][1]-S[P+1][1]],K1=Math.hypot(I1[0],I1[2]);if(!(P&&A.edges[P-1]&X1))G(U(P,a,d+h8),U(P,r,d+h8),U(P,a,d-0.06),U(P,r,d-0.06),[-I1[0]/K1,0,-I1[2]/K1]);if(!(A.edges[P+1]&X1))G(U(P+1,a,g+h8),U(P+1,r,g+h8),U(P+1,a,g-0.06),U(P+1,r,g-0.06),[I1[0]/K1,0,I1[2]/K1])}if(k&4){let X1=d-S3,m=S[P+1],w=[m[3],m[4]],b=[w[1],-w[0]],a=(D1,I1,K1,j1)=>{let p=(Y1,x1,_1)=>[m[0]+w[0]*(D1+Y1*I1)+b[0]*x1*0.6,_1,m[1]+w[1]*(D1+Y1*I1)+b[1]*x1*0.6];for(let[Y1,x1]of[[1,0],[-1,0],[0,1],[0,-1]]){let _1=Y1?[Y1,-1]:[-1,x1],c1=Y1?[Y1,1]:[1,x1];G(p(..._1,K1),p(...c1,K1),p(..._1,j1),p(...c1,j1),[w[0]*Y1+b[0]*x1,0,w[1]*Y1+b[1]*x1])}},r=J(m[0],m[1])-1;a(0,A.half*0.75,X1-0.9,X1);for(let D1 of A.half>4.5?[-A.half*0.5,A.half*0.5]:[0])a(D1,0.6,r,X1-0.9)}}}return{mesh:D,decks:K}}import*as n1 from"three";function c7($,J,Q,N,W){let X=document.createElement("canvas");X.width=X.height=$*2;let B=X.getContext("2d");if(!B)return"none";B.scale(2,2),B.lineCap="round";let V=Q==="rain"||Q==="mixed"||Q==="hail",M=V?J?14800:10500:J?22500:16500,D=Math.round($*$*N/M),E=Math.ceil(Math.sqrt(D)),K=Math.ceil(D/E);for(let _=0;_<D;_++){let H=(_%E+0.09+Math.random()*0.82)*$/E,G=(Math.floor(_/E)+0.12+Math.random()*0.7)*$/K,q=0.65+Math.random()*0.35;if(B.globalAlpha=q,B.beginPath(),Q==="rain"||V&&_%3!==0){let A=(J?10:6)*q;B.moveTo(H,G),B.lineTo(H+A*0.16,G+A),B.lineWidth=J?1.1:0.9,B.strokeStyle=J?"#eaf3f986":W?"#bdd6e85c":"#cbdce672",B.stroke()}else B.arc(H,G,(Q==="grains"||Q==="hail"?1.1:J?1.9:1.25)*q,0,2*Math.PI),B.fillStyle=J?"#fffef0ec":"#dfecf5bb",B.fill()}return"url("+X.toDataURL()+")"}function Z6($,J){let Q=$.querySelector(".sky-wash"),N=matchMedia("(prefers-reduced-motion: reduce)"),W=new Map,X="clear",B=!1,V=!1,M=!0;function D(){let{particles:E,rain:K,snow:_}=G3[X],H=M&&!B&&!document.hidden&&!N.matches&&E&&$.isConnected;if(H){let G=X+(V?"-night":"");if(J.dataset.tile!==G){if(!W.has(G))W.set(G,[331,463].map((S,U)=>c7(S,U===1,E,(E==="rain"?0.75:0.45)+3.6*Math.max(K*K,_*_),V)));let[q,A]=W.get(G);J.style.setProperty("--far-particles",q),J.style.setProperty("--near-particles",A),J.dataset.tile=G,J.dataset.weather=["rain","hail"].includes(E)?"rain":"snow",J.dataset.heavy=String(_>0.8)}}J.hidden=!H}return document.addEventListener("visibilitychange",D),N.addEventListener("change",D),{update(E,K,_,H){X=E,V=K<0.35,M=H,Q.hidden=!H;let G=G3[E],q=G.cloud>0.3||G.haze>0.7||G.snow>0.15||G.rain>0.25,A=(T,C,P)=>{return T=Math.min(1,Math.max(0,(T-C)/(P-C))),T*T*(3-2*T)},S=1-A(_,4,16),U=1-A(_,-4,0.5),F=1-A(_,-9,-4);Q.dataset.tone=q&&!V?G.snow>0.15?"snow":G.haze>0.7?"fog":G.rain>0.25?"rain":"cloud":"sky";for(let[T,C]of[["--golden",S],["--blue",U],["--night",q?1:F]])Q.style.setProperty(T,C.toFixed(3));D()},suspend(){B=!0,D()},resume(){B=!1,D()}}}var i2=n1.MathUtils.smoothstep,d7=[0.96,0.97,1.04],l7=[0.9,0.9,0.92],n7={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},o7=new n1.Vector3;function X6($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function K6($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var I3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function i7($){let J=L0($),{alt:Q}=$,N=1+0.6*(1-i2(Q,2,12))*(1-i2(-Q,1.5,7));if(N>1){for(let _ of["sky","ground"])J[_]=J[_].map((H)=>H*N);J.beam=J.beam.map((_)=>_*(1+(N-1)*0.5))}let W=i2(Q,3,14);if(W<=0)return Q6(J,$);let X=L0({...$,alt:Math.max(Q,55),daylight:1}),B=I3(J.beam),V=I3(X.beam);if(B>0.0001&&V>0.0001)J.beam=J.beam.map((_,H)=>_+(X.beam[H]*B/V-_)*0.85*W);let M=(_)=>I3(_.beam)*Math.max(0,Math.sin(Q*Math.PI/180))+I3(_.sky),D=Math.max(0,Math.sin(55*Math.PI/180)),E=I3(X.beam)*D+I3(X.sky),K=1+(Math.min(1.25,Math.max(1,Math.sqrt(E/Math.max(0.05,M(J)))))-1)*W;for(let _ of["beam","sky","ground"])J[_]=J[_].map((H)=>H*K);return Q6(J,$)}var j3=($,J,Q)=>$.map((N,W)=>N+(J[W]-N)*Q);function Q6($,{alt:J,cloud:Q,rain:N,snow:W,haze:X}){let B=Math.max(0,1-Q*1.6)*Math.max(0,1-N*2)*Math.max(0,1-W*2)*(1-0.5*X),V=i2(J,-8,-3.5)*(1-i2(J,9,22))*B;if(V<=0)return $;let M=Math.min(1,Math.max(0,(J-0.5)/14)),D=[1,0.56+0.35*M,0.27+0.5*M**1.3],E=I3(D),K=(1+0.32*i2(J,0,8))*i2(J,-1,3)*(1-Q*0.94),_=D.map((q)=>q/E*K),H=j3(j3([0.38,0.46,0.64],[0.44,0.46,0.55],i2(J,-2.5,0.5)),[0.36,0.41,0.52],i2(J,1,6)),G=H.map((q,A)=>q*[0.66,0.63,0.55][A]+_[A]*0.2*[1,0.93,0.8][A]);return{beam:j3($.beam,_,V),sky:j3($.sky,H,V),ground:j3($.ground,G,V)}}function s7({alt:$,cloud:J,rain:Q,snow:N,haze:W}){let X=Math.max(0,1-J*1.6)*Math.max(0,1-Q*2)*Math.max(0,1-N*2),B=i2($,-3.5,0.5)*(1-i2($,7,18))*X*(1+0.6*W);return j3([1,0.55,0.3],[1,0.78,0.52],i2($,-2,10)).map((V)=>V*B*(0.1+0.06*(1-i2($,2,9))))}function V6($,J,Q,N,W,X,B,V,M){let D=Z6(V("view"),V("precipitation")),E=c3(),K=E.date,_=E.minutes,H="clear",G=!0,q=!0,A=!0,S=null,U,F=null,T=0,C=!0,P=0,k=null,d=!1,g="campus-weather-beijing-v2";try{let J1=JSON.parse(localStorage.getItem(g));if(J1)k=z0(J1)}catch{}let e=39.992,N1=116.304,X1="",m,w,b="",a=-1,r=new n1.Color,D1=new n1.Color(2898514),I1=new n1.Color(15197654),K1=new n1.Color(11197178),j1=new n1.Color(14411241),p=new n1.Color(13547952),Y1=new n1.Color(14861988),x1=new n1.Color(4874902),_1=new n1.Color,c1=()=>Math.min(u2().shadowSize,J.capabilities.maxTextureSize),N2=c1(),r1=new n1.WebGLRenderTarget(N2,N2,{minFilter:n1.NearestFilter,magFilter:n1.NearestFilter,generateMipmaps:!1}),i=new n1.OrthographicCamera;i.layers.set(2);let W2=new n1.MeshDepthMaterial({depthPacking:n1.RGBADepthPacking,side:n1.DoubleSide}),L2=T5(J,z1,W2);D8(()=>{A=!0,X()});let b1=new n1.Color(16777215),m1=new n1.Vector3(760,0,-900),X2=new n1.DataTexture(new Uint8Array([255,255,255,255]),1,1);X2.needsUpdate=!0;let I2=V("view").querySelector(".sky-wash"),t,g1=[],L1=[],M1=0,G1=1,Z1=!1,W1="",u,A1=new n1.Vector3;for(let J1 of[N.bounds[0],N.bounds[2]])for(let U1 of[N.bounds[1],N.bounds[3]])for(let I of[-20,150])g1.push(new n1.Vector3(J1,I,U1));z1.envShadow.value=r1.texture,z1.envMapSize.value=N2,z1.envShadowNear.value=X2;let o1=new n1.OrthographicCamera;o1.layers.set(2);let d1=()=>u2().shadowSize>=2048?Math.min(u2().shadowSize,J.capabilities.maxTextureSize):0,t1=null,Z2="",K2=0,k2=!1,r2=[],p2=200,Q2=new n1.Matrix4,Y2=0,k1=0,_2=250,H2=[],Y=!1,O=!1,f=!1,V1=0,$1="",P1=new n1.Scene,l=new n1.OrthographicCamera(-1,1,1,-1,0,1),c=new n1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});P1.add(new n1.Mesh(new n1.PlaneGeometry(2,2),c)),P1.children[0].frustumCulled=!1;let f1=[],B2=!1,l1=0,T1=(J1,U1)=>new n1.WebGLRenderTarget(J1,U1,{minFilter:n1.NearestFilter,magFilter:n1.NearestFilter,generateMipmaps:!1});function b2(J1,U1){let I=f1.findIndex((z)=>z.width===J1&&z.height===U1);return I>=0?f1.splice(I,1)[0]:T1(J1,U1)}function L(J1){f1.push(J1);while(f1.length>3)f1.shift().dispose()}function R(){if(!B2||J.getContext().isContextLost())return;let J1=[r1.width,d1(),u2().ambientOcclusion?1024:0].filter(Boolean),U1=J.getRenderTarget();for(let I of J1){if(f1.filter((y)=>y.width===I).length+H2.filter((y)=>y.staging.width===I).length>=J1.filter((y)=>y===I).length)continue;let z=T1(I,I);J.setRenderTarget(z),J.clear(),L(z)}J.setRenderTarget(U1),J.getContext().flush()}function v(J1,U1){if(!Y){for(let z=H2.length-1;z>=0;z--)if(H2[z].into===J1)L(H2[z].staging),H2.splice(z,1);U1(J1);return}let I=H2.find((z)=>z.into===J1);if(!I)I={into:J1,staging:b2(J1.width,J1.height)},H2.push(I);I.elapsed=0,I.last=void 0,U1(I.staging)}function x(){if(!H2.length)return;let J1=performance.now(),U1=J.getRenderTarget(),I=J.autoClear;J.autoClear=!1;for(let z=H2.length-1;z>=0;z--){let y=H2[z],o=Math.min(1,q3(y,J1,_2)/_2);if(c.uniforms.source.value=y.staging.texture,c.uniforms.level.value=o,J.setRenderTarget(y.into),J.render(P1,l),o>=1)L(y.staging),H2.splice(z,1)}if(J.setRenderTarget(U1),J.autoClear=I,H2.length&&!V1)V1=requestAnimationFrame(()=>{V1=0,X()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:H2.length,near:Z2,region:W1,texel:z1.envShadowTexel.value,fade:z1.envNearInfo.value.w});let h=new n1.Vector3,H1=new n1.Vector3,q1=new n1.Vector3,s=new n1.Vector3;D8(()=>{let J1=d1();if(t1&&t1.width!==J1)t1.dispose(),t1=null,Z2="",z1.envNearInfo.value.z=0,z1.envShadowNear.value=X2,X();let U1=c1();if(B2=!1,U1===r1.width)return;r1.setSize(U1,U1),z1.envMapSize.value=U1,A=!0,X()});let B1=null,S1=null;function i1(){B1??=g8.then(()=>Promise.all([M8("art/environment/lamps.webp?v=2"),A2()])).then(([J1])=>{J1.format=n1.RedFormat,z1.envLampMap.value=J1,X()},(J1)=>{B1=null,console.warn("Lamp map",J1)})}let[s1,C1,p1,E1]=N.bounds;z1.envLampBounds.value.set(s1,C1,p1-s1,E1-C1);let J2=new n1.BufferGeometry;J2.setAttribute("position",new n1.Float32BufferAttribute(N.lamps.flatMap(([J1,U1])=>[J1,W(J1,U1)+5.2,U1]),3));let E2=new n1.Points(J2,new n1.ShaderMaterial({uniforms:z1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.+projectionMatrix[1][1]*200.,2.,8.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.70,.42),vec3(1.,.88,.68),core),envDark*(.60-.545*smoothstep(300.,1500.,envSpan))*(.70*core+.26*glow));}"}));$.add(E2);function A2(){return o2("art/environment/city-lamps.json").then(({lamps:J1})=>{let U1=new n1.BufferGeometry;U1.setAttribute("position",new n1.Float32BufferAttribute(J1.flatMap(([z,y])=>[z,W(z,y)+5.2,y]),3));let I=E2.material.clone();I.uniforms=z1,I.vertexShader=I.vertexShader.replace("clamp(2.+projectionMatrix[1][1]*200.,2.,8.)","clamp(2.+projectionMatrix[1][1]*110.,2.,5.)"),I.fragmentShader=I.fragmentShader.replace("gl_FragColor=vec4(","gl_FragColor=vec4(1.,1.,1.,.6)*vec4("),S1=new n1.Points(U1,I),S1.visible=E2.visible,$.add(S1),X()})}function P2(){w=j0(K,_,e,N1);let J1=K+" "+e.toFixed(3)+" "+N1.toFixed(3);if(J1!==X1)X1=J1,m=Y6(K,e,N1),V("env-transit").textContent="太阳正午 "+D3(m[2])+"　高度 "+j0(K,m[2],e,N1).apparent.toFixed(1)+"°";let U1=w.apparent,I=i2(U1,-8,5),z=1-i2(U1,1,29),y=G3[H],o=F??y.cloud,O1=y.rain,w1=y.snow,h1=y.haze;if(S){let c2=i2(performance.now()-S.start,0,6000);if(o=n1.MathUtils.lerp(S.from.x,o,c2),O1=n1.MathUtils.lerp(S.from.y,O1,c2),w1=n1.MathUtils.lerp(S.from.z,w1,c2),h1=n1.MathUtils.lerp(S.from.w,h1,c2),clearTimeout(U),c2<1&&M()&&!document.hidden)U=setTimeout(P2,450);else S=null}if(C&&Number.isFinite(k?.bearing)&&Number.isFinite(k.wind)){let c2=k.bearing*Math.PI/180;z1.envWind.value.set(-Math.sin(c2),Math.cos(c2),k.wind)}else z1.envWind.value.set(0.86,0.51,2.5);let V2=i2(U1,4,35),e1=(Date.parse(K+"T12:00Z")-Date.parse(K.slice(0,4)+"-01-01T12:00Z"))/86400000+1,G2=e1>=355||e1<=46;z1.envIce.value=Number(G2||!C&&H==="heavySnow");let g2=i7({alt:U1,cloud:o,rain:O1,snow:w1,haze:h1,day:e1,twilight:I,daylight:V2});z1.envSun.value.fromArray(w.direction),z1.envBeam.value.fromArray(g2.beam),z1.envSky.value.fromArray(g2.sky),z1.envGround.value.fromArray(g2.ground),z1.envGlow.value.fromArray(s7({alt:U1,cloud:o,rain:O1,snow:w1,haze:h1}));let T2=i2(U1,-6,-1.5)*(1-i2(U1,2,9))*(1-o*0.82)*(1-h1*0.6);if(z1.envSky.value.x+=0.045*T2,z1.envSky.value.y+=0.012*T2,z1.envDark.value=1-i2(U1,-6,-0.5),z1.envDark.value>0.01)i1();let z2=1-i2(U1,-9,-2);if(z2>0)for(let[c2,$2]of[["envSky",d7],["envGround",l7]])z1[c2].value.set(...z1[c2].value.toArray().map((h2,C8)=>h2*(1-(1-$2[C8])*z2)));D.update(H,I,U1,q),V("view").parentElement.classList.toggle("night-ui",q&&U1<-1.5),z1.envWeather.value.set(o,O1,w1,h1);let m2=(Date.parse(K+"T12:00Z")-Date.parse(K.slice(0,4)+"-01-01T12:00Z"))/86400000+1,E8=i2(m2,68,114)*(1-i2(m2,285,325)),$8=i2(m2,64,90)*(1-i2(m2,99,135)),L8=i2(m2,245,295)*(1-i2(m2,306,331));z1.envPhenology.value.set(E8,$8,L8,1-E8),Q.season(E8,m2),r.copy(D1).lerp(K1,I).lerp(p,T2*0.53).lerp(j1,o*0.8*I);let G8=Math.max(0,1-o*1.6)*Math.max(0,1-O1*2)*Math.max(0,1-w1*2)*(1-0.5*h1);if(G8>0)_1.copy(D1).lerp(x1,i2(U1,-9,-4)).lerp(Y1,i2(U1,-4,0.5)).lerp(K1,i2(U1,8,22)).lerp(j1,o*0.8*I),r.lerp(_1,G8);if($.background=q?r:I1,z1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),E2.visible=q&&z1.envDark.value>0.04,S1)S1.visible=E2.visible;V("env-date-value").textContent=K,V("env-time-value").textContent=D3(_),V("env-date").value=K,V("env-time").value=D3(_),V("env-slider").value=_,V("env-weather").value=C?"auto":H;for(let c2 of document.querySelectorAll("#env-weather-chips button"))c2.setAttribute("aria-pressed",String(c2.dataset.value===(C?"auto":H)));V("env-slider").style.setProperty("--progress",_/1439*100+"%"),V("env-live").setAttribute("aria-pressed",String(G)),V("env-sun").textContent="太阳高度 "+w.apparent.toFixed(1)+"°　方位 "+w.azimuth.toFixed(1)+"°",V("env-events").textContent="日出 "+D3(m[0])+"　日落 "+D3(m[1]),V("env-shadow-length").textContent=U1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(U1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let l8=q?Math.min(1,0.6+0.4*I):1;if(a!==l8)a=l8,$.traverse((c2)=>{if(c2.material?.isMeshBasicMaterial)c2.material.userData.dayColor??=c2.material.color.clone(),c2.material.color.copy(c2.material.userData.dayColor).multiplyScalar(l8**2)});let b8=[K,_,Math.round(N1*10),Math.round(e*10),E8,q].join("/");A=A||b8!==b,b=b8,X()}function w2(J1=!1){let U1=q&&w.apparent>0;if(J1){if(A||k2||O||H2.length||U1&&Q.version!==K2)X();return}z1.envShadowOn.value=U1?1:0;let I=q&&u2().ambientOcclusion&&L1.length>0&&M1<=1280;z1.envAO.value=I&&Z1?G1:0,Y=!1;let z=!f||performance.now()-Y2>p2&&!A;if(U1&&Q.version!==K2)if(K2=Q.version,Y=z,z1.envNearInfo.value.z>0)Z2="";else k2=!0;if(O&&!A)O=!1,Y=z,A=k2=!0;else if(A)O=!1;if((A||k2)&&(U1||I)){let y=A;if(A=!1,k2=!1,I&&y){let o=Y&&Z1;L2.render($,L1,1024,o?v:void 0),Z1=!0,z1.envAO.value=G1}if(U1)U2(),Z2=""}if(U1)S2();else z1.envNearInfo.value.z=0;if(Y=!1,x(),!B2&&U1)B2=!0,setTimeout(()=>(globalThis.requestIdleCallback||setTimeout)(R,{timeout:3000}),4000)}function O2(J1,U1){let{background:I,overrideMaterial:z}=$,y=J.getRenderTarget();$.background=b1,$.overrideMaterial=W2;let o=Q.group;if(o)o.visible=!1;if(J.setRenderTarget(J1),J.render($,U1),o)o.visible=!0;$.overrideMaterial=z;let O1=z1.envShadow.value,w1=z1.envShadowNear.value;z1.envShadow.value=X2,z1.envShadowNear.value=X2,Q.renderShadow?.(J,$,U1),z1.envShadow.value=O1,z1.envShadowNear.value=w1,J.setRenderTarget(y),$.background=I}function S2(){let J1=d1(),U1=1/0,I=-1/0,z=1/0,y=-1/0;for(let G2 of r2)h.copy(G2).applyMatrix4(i.matrixWorldInverse),U1=Math.min(U1,h.x),I=Math.max(I,h.x),z=Math.min(z,h.y),y=Math.max(y,h.y);let o=r2.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(I-U1,y-z)))):1/0,O1=J1>0?o/J1/z1.envShadowTexel.value:1;if(O1>=0.75){z1.envNearInfo.value.z=0;return}z1.envNearInfo.value.w=i2(Math.log(0.75/O1),0,Math.log(1.875));let w1=o/8,h1=Math.round((U1+I)/2/w1)*w1,V2=Math.round((z+y)/2/w1)*w1,e1=o+"/"+h1+"/"+V2;if(e1!==Z2||!t1){let G2=e1===$1&&t1;if(!t1)t1=new n1.WebGLRenderTarget(J1,J1,{minFilter:n1.NearestFilter,magFilter:n1.NearestFilter,generateMipmaps:!1});Z2=$1=e1,o1.position.copy(i.position),o1.quaternion.copy(i.quaternion),o1.updateMatrixWorld(),Object.assign(o1,{left:h1-o/2,right:h1+o/2,bottom:V2-o/2,top:V2+o/2,near:i.near,far:i.far}),o1.updateProjectionMatrix(),z1.envNearMatrix.value.multiplyMatrices(o1.projectionMatrix,o1.matrixWorldInverse),z1.envShadowNear.value=X2,z1.envNearInfo.value.z=0;let g2=Y;Y=Y&&Boolean(G2),v(t1,(T2)=>O2(T2,o1)),Y=g2,z1.envShadowNear.value=t1.texture,z1.envNearInfo.value.x=J1}z1.envNearInfo.value.z=1}function U2(){A1.copy(z1.envSun.value),i.position.copy(m1).addScaledVector(z1.envSun.value,6200),i.lookAt(m1),i.updateMatrixWorld();let J1=new n1.Box3().setFromPoints((L1.length?L1:g1).map((y)=>y.clone().applyMatrix4(i.matrixWorldInverse))),U1=Math.max(J1.max.x-J1.min.x,J1.max.y-J1.min.y,1)*1.01/r1.width+4/r1.width,I=Math.floor((J1.min.x-2)/U1)*U1,z=Math.floor((J1.min.y-2)/U1)*U1;Object.assign(i,{left:I,right:I+U1*r1.width,bottom:z,top:z+U1*r1.height,near:Math.max(0.1,-J1.max.z-5),far:-J1.min.z+5}),i.updateProjectionMatrix(),z1.envShadowMatrix.value.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),z1.envShadowTexel.value=(i.right-i.left)/r1.width,v(r1,(y)=>O2(y,i))}function t2(){clearTimeout(U),S=null,T++,d=!1,F=null,V("env-report").replaceChildren(),V("weather-details").hidden=!0}function y2(){G=!1,P2(),B()}V("env-date").onchange=(J1)=>{if(X6(J1.target.value))K=J1.target.value;y2()},V("env-time").onchange=(J1)=>{let U1=K6(J1.target.value);if(U1!==null)_=U1;y2()},V("env-slider").oninput=(J1)=>{_=Number(J1.target.value),y2()},V("env-weather").onchange=(J1)=>{if(t2(),C=J1.target.value==="auto",C)P=0,A8();else H=J1.target.value;P2(),B()},V("env-presets").onchange=(J1)=>{if(J1.target.value)K=K.slice(0,4)+"-"+n7[J1.target.value],J1.target.value="",y2()},V("env-live").onclick=()=>{if(G=!G,G)({date:K,minutes:_}=c3());P2(),B()},V("env-noon").onclick=()=>{_=m[2],y2()},V("env-night").onclick=()=>{_=1260,y2()};function q2(J1=""){let U1=V("env-report");if(!k){U1.textContent=J1;return}H=k.key,F=k.cloud,V("weather-readings").replaceChildren(...k.measurements.flatMap(([y,o,O1])=>{let w1=document.createElement("dt"),h1=document.createElement("dd");return w1.textContent=y,h1.textContent=o+O1,[w1,h1]})),V("weather-details").hidden=!1;let z=document.createElement("a");z.href="https://open-meteo.com/en/docs",z.target="_blank",z.rel="noreferrer",z.textContent="Open-Meteo",U1.replaceChildren(z," · 校园网格 "+k.time.replace("T"," ")+" · "+k.label+" · "+k.temperature+" °C"+(J1?" · "+J1:""))}async function A8(){if(!C||!M()||document.hidden||d||Date.now()<P)return;d=!0;let J1=++T;q2(k?"更新中":"正在读取校园网格天气…");try{let U1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),I=await fetch("https://api.open-meteo.com/v1/forecast?"+U1,{signal:AbortSignal.timeout(9000)});if(!I.ok)throw Error("weather");let{current:z}=await I.json();if(J1!==T)return;let y=z0(z);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(y.key!==H||Math.abs(y.cloud-(F??G3[H].cloud))>0.03))S={from:z1.envWeather.value.clone(),start:performance.now()};k=y;try{localStorage.setItem(g,JSON.stringify(z))}catch{}P=Date.now()+900000,q2(),P2()}catch{if(J1!==T)return;P=Date.now()+120000,q2(k?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(J1===T)d=!1}}V("env-grid").onclick=()=>{t2(),C=!0,P=0,A8(),P2(),B()};let j2=V("env-button"),s2=V("env-panel");function Z8(J1){J0(s2,j2,J1)}j2.onclick=()=>Z8(j2.getAttribute("aria-expanded")!=="true"),j2.addEventListener("keydown",(J1)=>{if(J1.key==="Escape")Z8(!1)}),V("view").parentElement.addEventListener("pointerdown",(J1)=>{if(!s2.hidden&&!s2.contains(J1.target)&&!j2.contains(J1.target)&&!($0()&&J1.target.closest("#orbit-canvas,#pins"))&&!J1.target.closest(".zoom,.orientation"))Z8(!1)}),s2.addEventListener("keydown",(J1)=>{if(J1.key==="Escape")Z8(!1),j2.focus()});let f8=()=>{if(!M()||document.hidden)return;if(A8(),!G)return;let J1=c3();if(J1.date!==K||J1.minutes!==_)({date:K,minutes:_}=J1),P2()};return setInterval(f8,1e4),document.addEventListener("visibilitychange",f8),P2(),{renderShadow:w2,suspend(){D.suspend(),clearTimeout(l1),l1=setTimeout(()=>{B2=!1;for(let J1 of f1.splice(0))J1.dispose()},1e4),clearTimeout(U),S=null},resume(){clearTimeout(l1),D.resume()},invalidate(){A=!0,a=-1,P2()},recast(){O=!0,a=-1,P2()},motion(J1){f=J1},focus(J1,U1){if(!Q2.equals(U1.matrixWorld)||U1.zoom!==k1)Q2.copy(U1.matrixWorld),k1=U1.zoom,Y2=performance.now();if(I2.dataset.tone==="sky"&&w.apparent<16&&w.apparent>-9){let T2=Math.atan2(U1.position.x-J1.x,U1.position.z-J1.z),z2=Math.cos(T2)*z1.envSun.value.x-Math.sin(T2)*z1.envSun.value.z,m2=Math.round(50+z2*64);if(m2!==t)t=m2,I2.style.setProperty("--sun-side",m2+"%")}let I=(U1.right-U1.left)/U1.zoom,z=(U1.top-U1.bottom)/U1.zoom;if(z1.envSpan.value=z,r2.length=0,U1.matrixWorld.extractBasis(H1,q1,s),s.negate(),s.y<-0.05)for(let T2 of[U1.left,U1.right])for(let z2 of[U1.top,U1.bottom])for(let m2 of[-4,30]){let E8=h.copy(U1.position).addScaledVector(H1,T2/U1.zoom).addScaledVector(q1,z2/U1.zoom);r2.push(E8.clone().addScaledVector(s,(J1.y+m2-E8.y)/s.y))}let y=1/Math.max(0.33,(U1.position.y-J1.y)/U1.position.distanceTo(J1)),o=Math.max(I,z*y)+Math.min(1100,150/Math.max(0.07,z1.envSun.value.y)),O1=[320,640,1280,2560].find((T2)=>T2>=o),w1=Math.min(1,Math.max(0,Math.log(o/400)/Math.log(3.2)));G1=1-w1*w1*(3-2*w1);let h1=O1?Math.round(J1.x/(O1*0.75))*O1*0.75:0,V2=O1?Math.round(J1.z/(O1*0.75))*O1*0.75:0,e1=[O1,h1,V2].join("/");if(e1!==W1){if(W1=e1,A=!0,Z1=!1,L1.length=0,M1=O1||0,O1)for(let T2 of[-O1,O1])for(let z2 of[-O1,O1])for(let m2 of[-20,150])L1.push(new n1.Vector3(h1+T2,m2,V2+z2))}z1.envFocus.value.copy(J1),z1.envEye.value.copy(o7.subVectors(J1,U1.position).normalize());let G2=39.992-J1.z/111034.48,g2=116.304+J1.x/85403.82;if(Math.max(Math.abs(G2-e),Math.abs(g2-N1))>=0.0001)e=G2,N1=g2,P2(),clearTimeout(u),u=setTimeout(()=>{if(q&&w.apparent>0&&A1.angleTo(z1.envSun.value)>0.0004)A=!0,X()},180)},physical(J1){q=J1,z1.envPhysical.value=Number(J1),A=!0,P2()},write(J1){if(!G)J1.set("date",K),J1.set("time",D3(_));if(!C)J1.set("weather",H);if(!C&&F!==null)J1.set("cloud",F)},restore(J1){let U1=C;t2();let I=Number(J1.get("cloud"));if(J1.has("cloud")&&Number.isFinite(I)&&I>=0&&I<=1)F=I;let z=K6(J1.get("time")),y=X6(J1.get("date"))?J1.get("date"):null;if(G=z===null&&!y,{date:K,minutes:_}=c3(),y)K=y;if(z!==null)_=z;if(C=!Object.hasOwn(G3,J1.get("weather")),H=C?k?.key||"clear":J1.get("weather"),C){if(F=k?.cloud??null,!U1)P=0;q2(k?"":Date.now()<P?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),A8()}P2()}}}import*as F2 from"three";var H6={"art/3d":{box:[-1222.6667,-712,969.3333,765.3333],revision:"74cf5132318a7f58"},"art/tsinghua":{box:[-919.5,-2673,2898,111],revision:"36e8e2e30a1c9c7f"}};function B6($,J){let Q=new Int16Array(J);if(Q.length!==$.cols*$.rows)throw Error("Terrain dimensions");for(let M=1;M<$.cols;M++)Q[M]+=Q[M-1];for(let M=1,D=$.cols;M<$.rows;M++)for(let E=0;E<$.cols;E++,D++)Q[D]+=Q[D-$.cols]+(E?Q[D-1]-Q[D-$.cols-1]:0);let[N,W]=$.bounds,X=$.step,B=(M,D,E)=>Math.max(D,Math.min(E,M));function V(M,D){let E=B((M-N)/X,0,$.cols-1.00001),K=B((D-W)/X,0,$.rows-1.00001),_=Math.floor(E),H=Math.floor(K),G=H*$.cols+_,q=E-_,A=K-H;if(q+A<=1)return(Q[G]+(Q[G+1]-Q[G])*q+(Q[G+$.cols]-Q[G])*A)/100;let S=G+$.cols+1;return(Q[S]+(Q[S-1]-Q[S])*(1-q)+(Q[S-$.cols]-Q[S])*(1-A))/100}return{h:Q,height:V}}import*as k0 from"three";var N6=new Map;function Z0($){let J=N6.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=M8("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((Q)=>{return Q.anisotropy=8,Q}).catch((Q)=>{throw J.retryAt=Date.now()+30000,Q}),N6.set($,J);return J.promise}var w0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function W6(){z1.envTier.value=u2().surfaceDetail?Z3.indexOf(Q8.tier):0}W6();D8(W6);function M6($=u2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var a7=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],t7=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],U6={materialInfo:{value:a7.map(($)=>new k0.Vector4(...$))},materialMean:{value:t7.map(($)=>new k0.Vector4(...$))}},G6=`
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
`;import*as M2 from"three";async function v0($="art/3d/"){let J=(t,g1)=>o2($+t,{read:g1,fetcher:O8}),Q=new M2.TextureLoader,N=["geography","sinolc"].map((t)=>T3($+t+"-first.webp")||$+t+".webp"),W=(t)=>j8((g1)=>M8(t,g1?{cache:"reload"}:void 0)),X=$==="art/tsinghua/",[B,V,M,D,E,K,_,H]=await Promise.all([J("geography.json","json"),o2(R0($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:O8}),...N.map(W),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((t)=>W($+t)),X?W($+"ground-extent.png"):null]),G=new M2.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(G.needsUpdate=!0,H)H.format=M2.RedFormat,H.flipY=!1,H.generateMipmaps=!1,H.minFilter=M2.LinearFilter,H.magFilter=M2.LinearFilter,H.needsUpdate=!0;let q=()=>{},A=new Set;function S(t,g1,L1=!1){if(A.has(t))return;A.add(t),Q.load($+g1,(M1)=>{if(M1.flipY=!1,M1.generateMipmaps=!1,M1.minFilter=M2.NearestFilter,M1.magFilter=M2.NearestFilter,L1)M1.format=M2.RedFormat;M1.needsUpdate=!0,j1[t].value=M1,q()},void 0,()=>A.delete(t))}let{h:U,height:F}=B6(B,V),[T,C,P,k]=B.bounds,d=B.step,g=new Float32Array(U.length*3);for(let t=0;t<B.rows;t++)for(let g1=0;g1<B.cols;g1++){let L1=t*B.cols+g1;g[3*L1]=T+d*g1,g[3*L1+1]=U[L1]/100,g[3*L1+2]=C+d*t}let e=new M2.BufferAttribute(g,3),N1=new Int16Array(U.length*3);for(let t=0;t<B.rows;t++)for(let g1=0;g1<B.cols;g1++){let L1=t*B.cols+g1,M1=g1>0?L1-1:L1,G1=g1<B.cols-1?L1+1:L1,Z1=t>0?L1-B.cols:L1,W1=t<B.rows-1?L1+B.cols:L1,u=(U[M1]-U[G1])/(100*d*(G1-M1||1)),A1=(U[Z1]-U[W1])/(100*d*((W1-Z1)/B.cols||1)),o1=Math.hypot(u,1,A1);N1[3*L1]=Math.round(u/o1*32767),N1[3*L1+1]=Math.round(32767/o1),N1[3*L1+2]=Math.round(A1/o1*32767)}let X1=new M2.BufferAttribute(N1,3,!0);for(let t of[D,E,K,_])t.format=M2.RedFormat;for(let t of[M,D,E,K,_])t.flipY=!1,t.generateMipmaps=!1,t.minFilter=M2.NearestFilter,t.magFilter=M2.NearestFilter,t.needsUpdate=!0;if(N.some((t)=>t.includes("-first.webp")))U3.then(()=>Promise.all(["geography","sinolc"].map((t)=>W($+t+".webp")))).then(([t,g1])=>{g1.format=M2.RedFormat;for(let L1 of[t,g1])L1.flipY=!1,L1.generateMipmaps=!1,L1.minFilter=M2.NearestFilter,L1.magFilter=M2.NearestFilter,L1.needsUpdate=!0;j1.cover.value.dispose(),j1.sino.value.dispose(),j1.cover.value=t,j1.sino.value=g1,q()},(t)=>console.warn("Full class rasters",$,t));let m=H6[$.slice(0,-1)],[w,b,a,r]=m.box,D1=new M2.Vector4((T-w)/(a-w),(C-b)/(r-b),(P-T)/(a-w),(k-C)/(r-b)),I1=!1,K1=!1,j1={...z1,groundField:{value:G},fieldReady:{value:0},fieldFrame:{value:D1},sportCover:{value:_},sportGrain:{value:G},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:G},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new M2.Vector3(1,1,1))},sceneClass:{value:K},sino:{value:D},evidence:{value:E},compareWater:{value:!1},satellite:{value:G},baseline:{value:0},outlines:{value:!0},cover:{value:M},chm:{value:G},bounds:{value:new M2.Vector4(T,C,P-T,k-C)},base:{value:B.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:H||G}},p=$==="art/tsinghua/"?{REGIONAL:1}:{},Y1=new M2.ShaderMaterial({uniforms:j1,defines:p,vertexShader:`
    uniform vec4 bounds;varying vec3 ground,smoothNormal;varying vec2 mapUV;
    void main(){ground=position;smoothNormal=normal;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${H8}
    uniform float sportReady,fieldReady;uniform vec4 fieldFrame;uniform sampler2D sportCover,sportGrain,groundField;uniform vec4 bounds;uniform sampler2D cover,chm,satellite,sino,evidence,sceneClass,groundExtent;uniform bool compareWater;uniform float base,interval;uniform int baseline;uniform bool outlines;
    uniform float envIce;uniform bool roads,water,green,canopyHeights,contours,waterMask;
    varying vec3 ground,smoothNormal;varying vec2 mapUV;
    uniform bool districtView;uniform int activeZone;uniform vec3 zoneColors[12];uniform sampler2D districtTex;
    float noise(vec2 xy){vec3 q=fract(vec3(xy.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    // Metres to the mapped shoreline, negative on the water (tools/detail/water_edges.py, ±8 m).
    // The field covers only the part of the map that has lawns and water (art/ground-field.json).
    vec2 fieldAt(vec2 uv){return texture2D(groundField,uv*fieldFrame.zw+fieldFrame.xy).rg;}
    float shoreAt(vec2 uv){return fieldAt(uv).g*15.9375-8.;}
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
            float edge=fieldAt(mapUV).r+(softNoise(ground.xz*1.7)-.5)*.06;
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
        // Mapped water keeps its own tone past the campus ground's edge: with the city's ink under it,
        // one river changed from teal to violet along that edge (万泉河 north of 朗润园).
        bool river=water && w>0. && r!=5.;
        if(!river)tint=mix(ink,tint,detail);
        #ifdef REGIONAL
        // Grey brick wall capped with dark tiles (圆明园's east wall, seen from above).
        if(!river)tint=mix(tint,vec3(.40,.40,.39),wall);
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
    }`}),x1=new M2.Group,_1=72,c1=[],N2=new Uint32Array((B.cols-1)*(B.rows-1)*6),r1=0,i=new M2.BufferAttribute(N2,1);for(let t=0;t<B.rows-1;t+=_1)for(let g1=0;g1<B.cols-1;g1+=_1){let L1=Math.min(g1+_1,B.cols-1),M1=Math.min(t+_1,B.rows-1),G1=r1,Z1=1/0,W1=-1/0;for(let o1=t;o1<=M1;o1++)for(let d1=g1;d1<=L1;d1++){let t1=o1*B.cols+d1;if(Z1=Math.min(Z1,U[t1]),W1=Math.max(W1,U[t1]),o1===M1||d1===L1)continue;N2[r1++]=t1,N2[r1++]=t1+B.cols,N2[r1++]=t1+1,N2[r1++]=t1+B.cols,N2[r1++]=t1+B.cols+1,N2[r1++]=t1+1}let u=new M2.BufferGeometry;u.setAttribute("position",e),u.setAttribute("normal",X1),u.setIndex(i),u.setDrawRange(G1,r1-G1),u.boundingBox=new M2.Box3(new M2.Vector3(T+g1*d,Z1/100,C+t*d),new M2.Vector3(T+L1*d,W1/100,C+M1*d)),u.boundingSphere=u.boundingBox.getBoundingSphere(new M2.Sphere);let A1=new M2.Mesh(u,Y1);c1.push(A1),x1.add(A1)}let W2=new M2.ShaderMaterial({uniforms:j1,defines:{...p,SOLID:1},vertexShader:Y1.vertexShader,fragmentShader:Y1.fragmentShader}),L2=[];for(let t=0;t<B.rows-1;t+=_1)for(let g1=0;g1<B.cols-1;g1+=_1)L2.push([g1,t,Math.min(g1+_1,B.cols-1),Math.min(t+_1,B.rows-1)]);g8.then(()=>e7(M.image)).then((t)=>{if(!t)return;let g1=L2.map(([M1,G1,Z1,W1])=>{let u=Math.max(0,Math.floor(M1/(B.cols-1)*t.width)-1),A1=Math.min(t.width-1,Math.ceil(Z1/(B.cols-1)*t.width)+1),o1=Math.max(0,Math.floor(G1/(B.rows-1)*t.height)-1),d1=Math.min(t.height-1,Math.ceil(W1/(B.rows-1)*t.height)+1);for(let t1=o1>>4;t1<=d1>>4;t1++)for(let Z2=u>>4;Z2<=A1>>4;Z2++)if(!t.full[t1*t.cols+Z2])return!1;return!0});if(!g1.some(Boolean))return;let L1=new M2.Mesh(new M2.BufferGeometry,W2);L1.geometry.setAttribute("position",new M2.Float32BufferAttribute(new Float32Array(9),3)),L1.geometry.setAttribute("normal",new M2.Float32BufferAttribute(new Float32Array(9),3)),L1.frustumCulled=!1,a8(L1,()=>{L1.geometry.dispose(),c1.forEach((M1,G1)=>{if(g1[G1])M1.material=W2}),q()})}).catch((t)=>console.warn("Ground coverage",t));let b1=new M2.BufferGeometry;b1.setAttribute("position",e),b1.setAttribute("normal",X1),b1.setIndex(i),b1.boundingBox=c1.reduce((t,g1)=>t.union(g1.geometry.boundingBox),new M2.Box3),b1.boundingSphere=b1.boundingBox.getBoundingSphere(new M2.Sphere);let m1=new M2.Mesh(b1,Y1);m1.visible=!1,x1.add(m1);let X2=new Map;function I2(t){if(X2.has(t))return X2.get(t);let g1=Math.ceil((B.cols-1)/t),L1=Math.ceil((B.rows-1)/t),M1=new Uint32Array(g1*L1*6),G1=0;for(let W1=0;W1<B.rows-1;W1+=t)for(let u=0;u<B.cols-1;u+=t){let A1=Math.min(u+t,B.cols-1),o1=Math.min(W1+t,B.rows-1),d1=W1*B.cols+u,t1=W1*B.cols+A1,Z2=o1*B.cols+u,K2=o1*B.cols+A1;M1[G1++]=d1,M1[G1++]=Z2,M1[G1++]=t1,M1[G1++]=Z2,M1[G1++]=K2,M1[G1++]=t1}let Z1=new M2.BufferAttribute(M1.subarray(0,G1),1);return X2.set(t,Z1),Z1}return{mesh:x1,height:F,info:B,thematic:j1,merge(t,g1=1){let L1=g1===!0?2:g1||1,M1=L1>1?I2(L1):i;if(b1.index!==M1)b1.setIndex(M1);if(m1.visible===t)return;m1.visible=t;for(let G1 of c1)G1.visible=!t},detail(t,g1,L1){if(t<0.6&&!K1)K1=!0,j8(()=>M8($+"ground-field.webp?v="+m.revision,{priority:"low"})).then((M1)=>{M1.format=M2.RGFormat,M1.generateMipmaps=!1,M1.minFilter=M2.LinearFilter,M1.magFilter=M2.LinearFilter,M1.needsUpdate=!0,j1.groundField.value=M1,j1.fieldReady.value=1,q()}).catch(()=>{K1=!1});if(t>=0.16||j1.sportReady.value||I1)return;if(!B.sportsBounds?.some(([M1,G1,Z1,W1])=>g1.x+L1>=M1&&g1.x-L1<=Z1&&g1.z+L1>=G1&&g1.z-L1<=W1))return;I1=!0,Z0("athletics-grain").then((M1)=>{j1.sportGrain.value=M1,j1.sportReady.value=1,q()}).catch(()=>{}).finally(()=>{I1=!1})},onChange(t){q=t},set(t,g1){if(t==="baseline"&&g1===1)S("satellite","sentinel-rgb.webp");if(t==="canopyHeights"&&g1)S("chm","canopy.png",!0);if((t==="contours"||t==="districtView")&&g1)S("districtTex","districts.png");j1[t].value=g1}}}async function e7($){let J=$?.width,Q=$?.height;if(!J||!Q||typeof OffscreenCanvas!=="function")return null;let N=Math.ceil(J/16),W=Math.ceil(Q/16),X=new Uint8Array(N*W).fill(1),B=128,V=new OffscreenCanvas(J,B),M=V.getContext("2d",{willReadFrequently:!0});if(!M)return null;for(let D=0;D<Q;D+=B){let E=Math.min(B,Q-D);M.clearRect(0,0,J,B),M.drawImage($,0,D,J,E,0,0,J,E);let K=M.getImageData(0,0,J,E).data;for(let _=0;_<E;_++){let H=(D+_>>4)*N,G=_*J*4;for(let q=0;q<J;q++)if(K[G+q*4+3]<1)X[H+(q>>4)]=0}await new Promise((_)=>setTimeout(_,0))}return{width:J,height:Q,cols:N,full:X}}import*as R2 from"three";var d3="#606160",l3="#6b6d6a",X0={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function x0($,J){if($.length<2)return $;let[Q,N]=J||(([_,H])=>[H[1]-_[1],_[0]-H[0]])([$[0],$.at(-1)]),W=Math.hypot(Q,N),X=Q/W,B=N/W,V=-B,M=X,D=0;for(let[_,H]of $)D+=_*X+H*B;D/=$.length;let E=$.map(([_,H])=>_*V+H*M),K=[Math.min(...E),Math.max(...E)];if($[0][0]*V+$[0][1]*M>$.at(-1)[0]*V+$.at(-1)[1]*M)K.reverse();return K.map((_)=>[D*X+_*V,D*B+_*M])}function D6($,J,Q=X0.crosswalk.depth,N){let{bar:W,gap:X}=X0.crosswalk,B=$.at(-1).d,V=Math.floor((B+X)/(W+X)),M=(B-(V-1)*(W+X))/2,D=[];for(let E=0;E<V;E++){let K=J($,M+E*(W+X)),[_,H]=N||[K.nx,K.nz],G=Q/(2*Math.hypot(_,H));D.push([[-1,1].map((q)=>[K.x+q*_*G,K.z+q*H*G]),W])}return D}var $4={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function g0({center:$,direction:J,length:Q,movement:N}){let W=Math.hypot(...J),X=J[0]/W,B=J[1]/W;return $4[N].map(([V,M])=>[$[0]+Q*(M*X+V*B),$[1]+Q*(M*B-V*X)])}function I6($,J){let{band:Q,stroke:N,crossing:W,polygon:X,guideArrow:B}=J;for(let V of $){let A=function(U,F,T){if(!q.has(U))q.set(U,{type:F,points:[]});q.get(U).points.push(T)},S=function(U=new Set){for(let[F,T]of q)if(!U.has(F)){if(T.points.length>=2)N(T.type,T.points);q.delete(F)}},M=V.sections,D=V.axis==="x",E=V.name==="成府路",K=(U,F)=>D?[U,F]:[F,U],_=(U)=>V.openings.some(([F,T])=>U>=F&&U<=T),H=(U,F,T)=>{let[C,P,k,d,g]=U;return K(C,F<0?P+(k-P)*T:d+(g-d)*T)};for(let U of V.links){let F=U.kind==="footway",T=U.kind==="cycleway";J.link(U.points,F?2.2:T?3.3:U.kind==="service"?4.2:6,F?"#b9b2a2":l3,F?2:1)}let G=(U,F)=>V.shoulderOpenings[U].some(([T,C])=>F>=T&&F<=C),q=new Map;for(let U=0;U<M.length;U++){let g=function(e,N1,X1){d.add(e),A(e,N1,X1)},[F,T,C,P,k]=M[U];if(U){let[e,N1,X1,m,w]=M[U-1],b=(F+e)/2,a=(r,D1,I1,K1,j1,p,Y1)=>Q(K(e,r),K(e,D1),K(F,I1),K(F,K1),j1,p,Y1);a(N1,w,k,T,d3,0.09,1);{if(!_(b)&&(m-X1>0.45||P-C>0.45)){if(a(X1,m,P,C,E?"#b5b2a5":"#7b9055",0.115,E?2:5),!E&&m-X1>1.2&&P-C>1.2)a(X1,X1+0.2,C+0.2,C,"#b7b2a3",0.125,0),a(m-0.2,m,P,P-0.2,"#b7b2a3",0.125,0)}if(!D&&!G(1,b)){let r=(D1)=>D1<135?1.15+0.8*Math.max(0,(D1+460)/595):2.1;a(w,w+r(e),k+r(F),k,"#b8ad9c",0.074,2)}else if(E)for(let r of[-1,1]){if(G(r<0?0:1,b))continue;let D1=r<0?N1:w,I1=r<0?T:k;a(D1,D1+r*1.5,I1+r*1.5,I1,"#a4a58a",0.092,1),a(D1+r*1.5,D1+r*4.7,I1+r*4.7,I1+r*1.5,"#999a93",0.087,1)}}}if(_(F)){S();continue}let d=new Set;if(P-C<0.45)g("center","opposing",K(F,(P+C)/2));for(let e of[-1,1]){let N1=e<0?T:k;if(!G(e<0?0:1,F))g("edge"+e,"edge",K(F,N1-e*0.28));if(V.dividedRuns.some(([m,w,b])=>m===e&&F>=w&&F<=b)){let m=V.dividedLanes;for(let w=1;w<m;w++)g(e+"lane"+w,"lane",H(M[U],e,w/m))}else if(D)g("cycle"+e,"edge",K(F,N1-e*2.65));if(U%22===12){let m=(D?1:-1)*e;B(H(M[U],e,0.5),D?[m,0]:[0,m])}}S(d)}S();for(let U of V.crossingStations){let F=M.findIndex((g)=>g[0]>=U);if(F<=0)continue;let T=M[F-1],C=M[F],P=(U-T[0])/(C[0]-T[0]),k=(g)=>T[g]+P*(C[g]-T[g]),d=k(3)-k(2)>1?[[k(1),k(2)],[k(3),k(4)]]:[[k(1),k(4)]];for(let[g,e]of d)W([K(U,g+0.25),K(U,e-0.25)],4);for(let g of[-1,1]){let e=(D?1:-1)*g,N1=U-e*4.1,X1=g<0?k(1):k(3),m=g<0?k(2):k(4);N("stop",[K(N1,X1+0.25),K(N1,m-0.25)])}}if(!D){let U=M.find((k)=>k[0]>=144),F=M.find((k)=>k[0]>=168),T=(U[2]+U[3])/2,C=(F[2]+F[3])/2,P=(k)=>K(U[0]+(F[0]-U[0])*k,T+(C-T)*k);for(let k=1;k<11;k++){let d=k/11,[g,e]=P(d),N1=d*1.75;X([[g-N1,e+0.85],[g+N1,e-0.85],[g+N1,e-0.55],[g-N1,e+1.15]],"#e2decd",0.158)}}}}function _6($,J){let{stroke:Q,polygon:N,profile:W,atDistance:X,flat:B,quad:V,beam:M}=J;for(let D of $.edges)Q("seam",D);for(let D of $.observedEdges)Q("curbJoint",D);for(let D of $.parking)N(D.ring,"#96948b",0.074);for(let D of $.bikes)N(D.ring,"#b2aa9b",0.074);for(let D of $.parking)for(let E of D.rows)Q("parking",E);for(let D of $.bikes)for(let[E,K]of D.rows){let _=B(...E,0.73),H=B(...K,0.73);M(B(...E,0.07),_,0.052,"#827e72"),M(_,H,0.052,"#a29e92"),M(H,B(...K,0.07),0.052,"#827e72")}for(let D of $.stairs){let E=W(D.points,1.25),K=E.at(-1).d,_=D.count||Math.max(2,Math.round(K/0.43)),H=(A,S)=>[-1,1].map((U)=>B(A.x+U*A.nx*D.width/2,A.z+U*A.nz*D.width/2,S)),G=H(E[0],0.085),q;for(let A=1;A<=_;A++){let S=H(X(E,A*K/_),0.085),U=Math.max(...[...G,...S].map((T)=>T[1])),F=([T,,C],P)=>[T,P,C];if(V(F(G[0],U),F(G[1],U),F(S[1],U),F(S[0],U),A%2?"#b1aa97":"#b9b19e"),q!==void 0)V(F(G[0],q),F(G[1],q),F(G[1],U),F(G[0],U),"#948d7c");q=U,G=S}}for(let D of $.fixtures){let[E,K]=D.p;if(D.type==="bollard"){M(B(E,K,0.04),B(E,K,0.85),0.18,"#787971");continue}let[_,H]=D.dir,G=(q,A,S)=>B(E+q*_-A*H,K+q*H+A*_,S);if(M(G(-3.4,0,0),G(-3.4,0,2.9),0.12,"#6f777a"),V(G(-3.4,-0.05,1.7),G(-3.4,0.55,1.7),G(-3.4,0.55,2.85),G(-3.4,-0.05,2.85),"#c9cfd2"),M(G(-3.4,0.25,2.86),G(-3.4,0.25,2.98),0.62,"#3f6f9a"),D.shelter){for(let F of[-2.8,0,2.8])M(G(F,0.95,0),G(F,0.95,2.55),0.1,"#737a7d"),M(G(F,-0.19999999999999998,0),G(F,-0.19999999999999998,2.55),0.08,"#737a7d");let U=(F,T,C)=>G(F,T,C);V(U(-3.1,-0.6,2.75),U(3.1,-0.6,2.75),U(3.1,1.2,2.75),U(-3.1,1.2,2.75),"#c8cbca"),V(U(-3.1,-0.6,2.55),U(3.1,-0.6,2.55),U(3.1,1.2,2.55),U(-3.1,1.2,2.55),"#8e9394");for(let[F,T,C,P]of[[-3.1,-0.6,3.1,-0.6],[-3.1,1.2,3.1,1.2],[-3.1,-0.6,-3.1,1.2],[3.1,-0.6,3.1,1.2]])V(U(F,T,2.55),U(C,P,2.55),U(C,P,2.75),U(F,T,2.75),"#aeb2b2");V(G(-2.8,0.95,0.25),G(2.8,0.95,0.25),G(2.8,0.95,2.2),G(-2.8,0.95,2.2),"#93a3a6");for(let F of[0.83,1.0699999999999998])V(G(2.15,F,0.1),G(2.8,F,0.1),G(2.8,F,2.1),G(2.15,F,2.1),"#d9dcd4");V(G(2.15,0.83,2.1),G(2.8,0.83,2.1),G(2.8,1.0699999999999998,2.1),G(2.15,1.0699999999999998,2.1),"#9ea3a3")}if(D.bench||D.shelter)M(G(-1.6,0.55,0.46),G(1.6,0.55,0.46),0.38,"#8a8f90")}}var H3="#eee9d9",O6="#c7c6b6",f0=new Map;function I8($){if(!f0.has($))f0.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return f0.get($)}var b0=d3,J4="#999791";async function F6(){let $=T3("art/environment/city-first.webp"),[J,Q,N,W]=await Promise.all([o2("art/3d/surfaces.json",{fetcher:O8}),o2("data/zhongguancun-avenue.json",{fetcher:O8}),j8((V)=>M8($||"art/environment/city-preview.webp?v=16200",V?{cache:"reload"}:void 0)),j8((V)=>M8("art/environment/city-land.webp?v=3",V?{cache:"reload"}:void 0))]);N.anisotropy=4,z1.envCityMap.value=N,N.userData.standIn=Boolean($),z1.envLandMap.value=W;let X=(V)=>o2(V,{read:"blob"}).then((M)=>new Response(M.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),B=g8.then(()=>Promise.all([X("art/3d/paving.bin.gz"),X("art/3d/bridge-decks.bin.gz"),o2("art/3d/footbridges.json")])).then(([V,M,D])=>({packed:V,deckBuffer:M,footbridges:D}));return{data:J,avenue:Q,context:N,heavy:B}}function E6($,J,Q,N,{data:W,avenue:X,context:B,heavy:V},M){let D=B,E=N,K=new R2.Group,_=new R2.Group,H=new R2.Group,G=new Map;$.add(K,_),H.visible=!1,K.add(H);let[q,A,S,U]=J3,F=new R2.PlaneGeometry(S-q,U-A,180,150);F.rotateX(-Math.PI/2),F.translate((S+q)/2,0,(A+U)/2);let T=F.attributes.position;for(let b=0;b<T.count;b++)T.setY(b,N(T.getX(b),T.getZ(b))-0.7);let C=new R2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${H8}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),P=new R2.Mesh(F,C);P.renderOrder=s5,$.add(P);let k=!1,d=0;if(D.userData.standIn)U3.then(()=>j8(()=>M8("art/environment/city-preview.webp?v=16200"))).then((b)=>{if(b.anisotropy=4,z1.envCityMap.value===D)z1.envCityMap.value=b,Q();D.dispose(),D=b},(b)=>console.warn("City map",b));function g(b){let a=u2().textureSize>=1024?6:3;if(k||b>a||Date.now()<d)return;k=!0,R3.then(()=>M8("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((r)=>{r.anisotropy=4,z1.envCityMap.value=r,D.dispose(),Q()},()=>{k=!1,d=Date.now()+30000})}let e=[],N1=!1,m={data:W,roads:K,sports:_,outer:P,guide:H,detail:g,setWide:(b)=>{N1=b;for(let a of e)a.setWide(b)}};Promise.all([V,r8()]).then(([b])=>V3(()=>w(b))).catch((b)=>console.error("Campus surfaces",b));function w({packed:b,deckBuffer:a,footbridges:r}){function D1(L,R,v,x,h,H1=0,q1=null){let s=L.id+":"+Math.floor(R[0]/175)+","+Math.floor(R[2]/175),B1=G.get(s);if(!B1)B1={group:L,p:[],c:[],k:[],a:[]},G.set(s,B1);if(B1.p.push(...R,...v,...x),B1.c.push(...h,...h,...h),B1.k.push(H1,H1,H1),L===_)B1.a.push(...q1?q1.flat():[0,0,0,0,0,0,0,0,0])}function I1(L,R,v){return[L,E(L,R)+v,R]}function K1(L,R,v,x,h,H1,q1=0,s=null){D1(L,R,v,x,H1,q1,s&&[s[0],s[1],s[2]]),D1(L,R,x,h,H1,q1,s&&[s[0],s[2],s[3]])}let j1={groundExtent:M?.groundExtent??{value:null},extentBounds:M?.bounds??{value:new R2.Vector4(0,0,1,1)}},p=2,Y1={value:0},x1=new R2.Vector2,_1=(L)=>new R2.ShaderMaterial({side:R2.DoubleSide,uniforms:{...J.thematic,...j1,...L?{linePixel:Y1}:{}},defines:{...M?.groundExtent?{GROUND_EXTENT:1}:{},...L?{LINES:1}:{}},...L?{transparent:!0,depthWrite:!1,blending:R2.CustomBlending,blendEquation:R2.AddEquation,blendSrc:R2.SrcAlphaFactor,blendDst:R2.OneMinusSrcAlphaFactor,blendSrcAlpha:R2.ZeroFactor,blendDstAlpha:R2.OneFactor}:{},vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    #ifdef LINES
    attribute vec3 across;uniform float linePixel;varying float cover;
    #endif
    void main(){
      p=position;ink=tint;k=surface;
      #ifdef LINES
      // Half width in metres against the half width LINE_PX pixels need here (linePixel: metres
      // per pixel of the orthographic view, 0 when unknown).
      float hw=length(across),need=.5*${p.toFixed(2)}*linePixel;cover=1.;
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
    }`}),c1=_1(!1),N2=_1(!0);function r1(L,R,v){if(!v.isOrthographicCamera){Y1.value=0;return}let x=L.getRenderTarget(),h=x?x.height:L.getDrawingBufferSize(x1).y;Y1.value=(v.top-v.bottom)/v.zoom/Math.max(1,h)}function i(L,R=2.4){let v=[],x=0;for(let h=1;h<L.length;h++){let[H1,q1]=L[h-1],[s,B1]=L[h],S1=s-H1,i1=B1-q1,s1=Math.hypot(S1,i1);if(s1<0.003)continue;let C1=Math.ceil(s1/R);for(let p1=0;p1<C1;p1++)v.push([H1+S1*p1/C1,q1+i1*p1/C1,x+s1*p1/C1]);x+=s1}if(x)v.push([...L.at(-1),x]);return v.map(([h,H1,q1],s)=>{let B1=v[Math.max(0,s-1)],S1=v[Math.min(v.length-1,s+1)],i1=S1[0]-B1[0],s1=S1[1]-B1[1],C1=Math.hypot(i1,s1)||1;return{x:h,z:H1,d:q1,nx:-s1/C1,nz:i1/C1}})}function W2(L,R,v){let x=L.x+R*L.nx,h=L.z+R*L.nz;return[x,v===null?E(x,h):v,h]}function L2(L,R,v){let x={};for(let h of["x","z","nx","nz","d"])x[h]=L[h]+(R[h]-L[h])*v;return x}function b1(L,R,v,x,h,H1,q1=0,s=null){let B1=I8(h);for(let S1=1;S1<R.length;S1++){let i1=R[S1-1],s1=R[S1];if(s1.d<=i1.d)continue;for(let C1=i1.d;C1<s1.d-0.00001;){let p1=s?s[0]+s[1]:1,E1=C1-Math.floor((C1+0.0000001)/p1)*p1,J2=!s||E1<s[0]-0.0000001,E2=s?Math.min(s1.d,C1-E1+(J2?s[0]:p1)):s1.d;if(J2){let A2=L2(i1,s1,(C1-i1.d)/(s1.d-i1.d)),P2=L2(i1,s1,(E2-i1.d)/(s1.d-i1.d)),w2=[[A2,-1],[A2,1],[P2,1],[P2,-1]],O2=w2.map(([S2,U2])=>{let t2=W2(S2,v+U2*x/2,null);return t2[1]+=H1,t2});K1(L,...O2,B1,q1,L===_?w2.map(([S2,U2])=>[S2.nx*U2*x/2,0,S2.nz*U2*x/2]):null)}C1=E2}}}function m1(L,R,v,x,h){let H1=new R2.Vector3(...R),q1=new R2.Vector3(...v),s=q1.clone().sub(H1).normalize(),B1=new R2.Vector3().crossVectors(s,Math.abs(s.y)>0.9?new R2.Vector3(1,0,0):new R2.Vector3(0,1,0)).normalize().multiplyScalar(x/2),S1=new R2.Vector3().crossVectors(s,B1).normalize().multiplyScalar(x/2),i1=(E1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([J2,E2])=>E1.clone().addScaledVector(B1,J2).addScaledVector(S1,E2).toArray()),s1=i1(H1),C1=i1(q1),p1=I8(h);for(let E1=0;E1<4;E1++)K1(L,s1[E1],s1[(E1+1)%4],C1[(E1+1)%4],C1[E1],p1);K1(L,...C1,p1)}let X2=new DataView(b);for(let L=0;L<X2.byteLength;L+=14){let R=X2.getUint16(L+12,!0),v=[0,4,8].map((x)=>I1(X2.getInt16(L+x,!0)/16,X2.getInt16(L+x+2,!0)/16,0.032));D1(K,...v,I8(R===1?l3:R===4?"#a09b90":J4),R)}let I2=X.sections,t=[I2[0][0]-4,I2.at(-1)[0]+4],g1=(L,R)=>{if(R<t[0]||R>t[1])return!1;let v=I2[Math.max(0,Math.min(I2.length-1,Math.round((R-I2[0][0])/2)))];return L>v[1]+0.6&&L<v[3]-0.6},L1=new DataView(a);for(let L=0;L<L1.byteLength;L+=40){if(L1.getUint8(L+39))continue;let R=[0,12,24].map((h)=>[0,4,8].map((H1)=>L1.getFloat32(L+h+H1,!0))),v=[36,37,38].map((h)=>L1.getUint8(L+h)),x=v[0]===119&&v[1]===122&&v[2]===118;if(!x&&R.every(([h,,H1])=>g1(h,H1)))continue;D1(K,...R,x?I8(R[0][0]>380?d3:l3):v.map((h)=>h/255),x?1:0)}function M1(L,R){let v=1;while(v<L.length-1&&L[v].d<R)v++;let x=L[v-1],h=L[v];return L2(x,h,R2.MathUtils.clamp((R-x.d)/(h.d-x.d),0,1))}function G1(L,R,v=0){let x=X0[L];b1(K,R,v,x.width,x.color||H3,x.lift??0.158,0,x.pattern)}function Z1(L,R,v){for(let[x,h]of D6(i(x0(L,v),1),M1,R,v))b1(K,i(x,1),0,h,"#dedbcc",0.162)}function W1(L,R,v){let x=R2.ShapeUtils.triangulateShape(L.map(([h,H1])=>new R2.Vector2(h,H1)),[]);for(let h of x)D1(K,...h.map((H1)=>I1(...L[H1],v)),I8(R))}let u=X.sections,A1=(L)=>X.openings.some(([R,v])=>L>=R&&L<=v),o1=(L,R)=>(L??X.openings).some(([v,x])=>R>=v&&R<=x);function d1(L,R,v){return I1(L,R,v)}function t1(L,R){if(R<u[0][0]||R>u.at(-1)[0])return!1;let v=Math.min(u.length-1,Math.round((R-u[0][0])/2));return L>=u[v][1]-0.45&&L<=u[v][3]+0.45}function Z2(L,R){let v=L.findIndex((q1)=>q1[0]>=R);if(v<=0)return v===0?L[0]:L.at(-1);let x=L[v-1],h=L[v],H1=(R-x[0])/(h[0]-x[0]);return x.map((q1,s)=>q1+(h[s]-q1)*H1)}let K2=X.junction.verges;for(let L=1;L<u.length;L++){let[R,v,,x]=u[L-1],[h,H1,,q1]=u[L];if(R<K2[0][0]||h>K2.at(-1)[0]||A1((R+h)/2))continue;let[,s,B1]=Z2(K2,R),[,S1,i1]=Z2(K2,h);for(let[s1,C1,p1,E1]of[[s,v,H1,S1],[x,B1,i1,q1]])K1(K,I1(s1,R,0.052),I1(C1,R,0.052),I1(p1,h,0.052),I1(E1,h,0.052),I8("#9a958b"),2)}let k2=(L)=>{let R=u[0][0],v=u.at(-1)[0],x=[];return L.forEach((h,H1)=>{let q1=L[H1-1];if(q1){for(let s of q1[1]<h[1]?[R,v]:[v,R])if((q1[1]-s)*(h[1]-s)<0)x.push([q1[0]+(h[0]-q1[0])*(s-q1[1])/(h[1]-q1[1]),s])}if(h[1]>=R&&h[1]<=v)x.push(h)}),x};for(let L of X.sides){let R=k2(L.points);if(R.length<2)continue;let v=i(R,1.7),x=L.kind==="footway",h=L.kind==="cycleway";b1(K,v,0,x?2.45:h?3.1:4.4,x?"#9c968c":b0,0.067,x?2:1)}for(let L=1;L<u.length;L++){let[R,v,x,h]=u[L-1],[H1,q1,s,B1]=u[L],S1=(s1,C1,p1,E1,J2,E2,A2)=>{let P2=Math.max(1,Math.ceil(Math.max(Math.abs(C1-s1),Math.abs(p1-E1))/2));for(let w2=0;w2<P2;w2++){let O2=w2/P2,S2=(w2+1)/P2;K1(K,d1(s1+(C1-s1)*O2,R,J2),d1(s1+(C1-s1)*S2,R,J2),d1(E1+(p1-E1)*S2,H1,J2),d1(E1+(p1-E1)*O2,H1,J2),I8(E2),A2)}};S1(v,x,s,q1,0.09,b0,1),S1(x,h,B1,s,0.09,b0,1);let i1=(R+H1)/2;if(!o1(X.medianGaps,i1))S1(x-0.22,x+0.22,s+0.22,s-0.22,0.16,"#c2baa1",0);if(!o1(X.kerbOpenings?.west,i1))S1(v-0.16,v+0.1,q1+0.1,q1-0.16,0.12,"#a8a596",0);if(!o1(X.kerbOpenings?.east,i1))S1(h-0.1,h+0.16,B1+0.16,B1-0.1,0.12,"#a8a596",0);if(L%28===0&&!A1(R))for(let[s1,C1]of[[(v+x)/2,1],[(x+h)/2,-1]]){let p1=(J2,E2)=>I1(s1+E2,R+C1*J2,0.18),E1=I8("#afd6d9");K1(H,p1(-1.9,-0.18),p1(-1.9,0.18),p1(0.3,0.18),p1(0.3,-0.18),E1),D1(H,p1(0.3,-0.72),p1(0.3,0.72),p1(2,0),E1)}}function r2(L){let R=X.openings.find(([h,H1])=>L>=h&&L<=H1),[v,x]=R?[R[0]-20,R[1]+20]:[L-12,L+12];return[Z2(u,x)[2]-Z2(u,v)[2],x-v]}for(let L of X.markings)if(L.type==="crosswalk"){let R=L.points.reduce((v,x)=>v+x[1],0)/L.points.length;Z1(L.points,L.depth,r2(R))}else if(L.type==="arrow")W1(g0(L),H3,0.16);else G1(L.type,i(L.points,1.4));let p2={profile:i,atDistance:M1,flat:I1,crossing:Z1,polygon:W1,link:(L,R,v,x)=>b1(K,i(L,1.8),0,R,v,0.068,x),stroke:(L,R)=>G1(L,i(R,1.4)),beam:(L,R,v,x)=>m1(K,L,R,v,x),quad:(L,R,v,x,h)=>K1(K,L,R,v,x,I8(h)),band:(L,R,v,x,h,H1,q1)=>{let s=Math.max(1,Math.ceil(Math.max(Math.hypot(R[0]-L[0],R[1]-L[1]),Math.hypot(v[0]-x[0],v[1]-x[1]))/2)),B1=(S1,i1,s1)=>I1(S1[0]+(i1[0]-S1[0])*s1/s,S1[1]+(i1[1]-S1[1])*s1/s,H1);for(let S1=0;S1<s;S1++)K1(K,B1(L,R,S1),B1(L,R,S1+1),B1(x,v,S1+1),B1(x,v,S1),I8(h),q1)},guideArrow:(L,R)=>{let v=g0({center:L,direction:R,length:3.6,movement:"through"}),x=R2.ShapeUtils.triangulateShape(v.map(([h,H1])=>new R2.Vector2(h,H1)),[]);for(let h of x)D1(H,...h.map((H1)=>I1(...v[H1],0.18)),I8("#afd6d9"))}},Q2=(L)=>L.reduce((R,v,x)=>x?R+Math.hypot(v[0]-L[x-1][0],v[1]-L[x-1][1]):0,0);I6(W.citySections.map((L)=>({...L,links:L.links.filter((R)=>R.kind!=="cycleway"||Q2(R.points)>=12)})),p2),_6(W.campusStreets,p2);function Y2(L,R){return W.citySections.some((v)=>{let[x,h]=v.axis==="x"?[L,R]:[R,L];if(x<v.sections[0][0]||x>v.sections.at(-1)[0])return!1;let[,H1,,,q1]=Z2(v.sections,x);return h>=H1-1&&h<=q1+1&&v.crossingStations.some((s)=>Math.abs(s-x)<9)})}function k1(L,R){return W.citySections.some((v)=>{let[x,h]=v.axis==="x"?[L,R]:[R,L];if(x<v.sections[0][0]||x>v.sections.at(-1)[0])return!1;let[,H1,,,q1]=Z2(v.sections,x);return h>=H1-6&&h<=q1+6})}let _2=X.markings.filter((L)=>L.type==="crosswalk").map((L)=>{let R=L.points.reduce((v,x)=>v+x[1],0)/L.points.length;return x0(L.points,r2(R))}),H2=(L,R)=>_2.some(([v,x])=>{let h=x[0]-v[0],H1=x[1]-v[1],q1=Math.max(0,Math.min(1,((L-v[0])*h+(R-v[1])*H1)/(h*h+H1*H1)));return Math.hypot(v[0]+h*q1-L,v[1]+H1*q1-R)<5});for(let{p:L,axis:R,width:v,marked:x}of W.crossings){let[h,H1]=L,[q1,s]=R,B1=-s,S1=q1;if(t1(h,H1)||H2(h,H1)||Y2(h,H1)||x==="location only"&&k1(h,H1))continue;Z1([[h-B1*v/2,H1-S1*v/2],[h+B1*v/2,H1+S1*v/2]],3.3)}for(let L of W.imagePaint.filter((R)=>!t1(...R.points[0])))b1(K,i(L.points),0,L.width,L.color,0.121);for(let[,L]of W.curbs){let R=i(L,1);for(let v=1;v<R.length;v++){let x=R[v-1],h=R[v];m1(K,[x.x,E(x.x,x.z)+0.12,x.z],[h.x,E(h.x,h.z)+0.12,h.z],0.145,"#bab6a6")}}let Y=[];for(let{p:L,axis:R,width:v}of W.signals){if(Y.some((S1)=>Math.hypot(S1[0]-L[0],S1[1]-L[1])<9))continue;Y.push(L);let[x,h]=R,H1=L[1]+x*(v/2+0.8),q1=L[0]-h*(v/2+0.8);if(t1(...L)){let[,S1,,i1]=Z2(u,H1);q1=h>0?S1-0.7:i1+0.7}let s=E(q1,H1);m1(K,[q1,s,H1],[q1,s+4.5,H1],0.14,O6);let B1=[q1+h*2.8,s+4.35,H1-x*2.8];m1(K,[q1,s+4.35,H1],B1,0.13,O6),m1(K,[B1[0],B1[1]-0.72,B1[2]],B1,0.3,"#404845");for(let S1=0;S1<3;S1++){let i1=[B1[0]-x*0.17,B1[1]-0.13-0.23*S1,B1[2]-h*0.17];m1(K,i1,[i1[0]-x*0.05,i1[1],i1[2]-h*0.05],0.13,["#ad7465","#a79764","#688b75"][S1])}}let O=N,f={walk:I8("#8f928e"),fascia:I8("#bec1c0"),soffit:I8("#959a9a"),panel:I8("#c9cbc8"),inner:I8("#b3b5b2"),rail:"#7d878b",pier:"#c2bfb7",tread:I8("#aaa79e"),riser:I8("#8e8b83")},V1=0.9,$1=1.15,P1=(L,R,v)=>[L[0]+R[0]*v,L[1]+R[1]*v],l=(L,R)=>{let v=R[0]-L[0],x=R[1]-L[1],h=Math.hypot(v,x)||1;return[v/h,x/h]},c=(L,R)=>[L[0],R,L[1]];function f1(L,R,v,x,h){let H1=[h[0]*0.08,h[1]*0.08],s=[L[0]-H1[0],L[1]-H1[1]],B1=[R[0]-H1[0],R[1]-H1[1]],S1=[L[0]+H1[0],L[1]+H1[1]],i1=[R[0]+H1[0],R[1]+H1[1]];K1(K,c(S1,v-V1*0.5),c(i1,x-V1*0.5),c(i1,x+0.3),c(S1,v+0.3),f.panel),K1(K,c(s,v),c(B1,x),c(B1,x+0.3),c(s,v+0.3),f.inner),K1(K,c(S1,v+0.3),c(i1,x+0.3),c(B1,x+0.3),c(s,v+0.3),f.panel);let s1=Math.hypot(R[0]-L[0],R[1]-L[1]),C1=Math.max(1,Math.round(s1/1.5));for(let p1=0;p1<=C1;p1++){let E1=p1/C1,J2=v+(x-v)*E1,E2=L[0]+(R[0]-L[0])*E1,A2=L[1]+(R[1]-L[1])*E1;m1(K,[E2,J2+0.3,A2],[E2,J2+$1,A2],0.06,f.rail)}for(let p1 of[0.7,$1])m1(K,[L[0],v+p1,L[1]],[R[0],x+p1,R[1]],p1===$1?0.07:0.045,f.rail)}function B2(L,R,v,x,h,H1=[!0,!0],q1=V1){let s=l(L,R),B1=[-s[1],s[0]],S1=h/2,i1=[L[0]+B1[0]*S1,L[1]+B1[1]*S1],s1=[L[0]-B1[0]*S1,L[1]-B1[1]*S1],C1=[R[0]+B1[0]*S1,R[1]+B1[1]*S1],p1=[R[0]-B1[0]*S1,R[1]-B1[1]*S1];K1(K,c(i1,v),c(C1,x),c(p1,x),c(s1,v),f.walk),K1(K,c(i1,v-q1),c(C1,x-q1),c(p1,x-q1),c(s1,v-q1),f.soffit);for(let[E1,J2]of[[i1,C1],[s1,p1]])K1(K,c(E1,v),c(J2,x),c(J2,x-q1),c(E1,v-q1),f.fascia);if(H1[0])f1(i1,C1,v,x,B1);if(H1[1])f1(s1,p1,v,x,[-B1[0],-B1[1]])}function l1(L,R,v,x,h=V1){let H1=[-R[1],R[0]],q1=x/2,s=[L[0]+H1[0]*q1,L[1]+H1[1]*q1],B1=[L[0]-H1[0]*q1,L[1]-H1[1]*q1];return K1(K,c(s,v),c(B1,v),c(B1,v-h),c(s,v-h),f.fascia),[s,B1]}function T1(L,R,v=0.7){let x=O(L[0],L[1]);if(R-x<0.3)return;m1(K,[L[0],x,L[1]],[L[0],R,L[1]],v,f.pier)}for(let L of r?.bridges||[]){let R=L.width,v=-1/0;for(let s of L.decks)for(let B1=1;B1<s.length;B1++)for(let S1=0;S1<=1;S1+=0.05){let i1=s[B1-1][0]+(s[B1][0]-s[B1-1][0])*S1,s1=s[B1-1][1]+(s[B1][1]-s[B1-1][1])*S1;v=Math.max(v,O(i1,s1))}let x=v+5+V1,h=(s)=>s[0].toFixed(1)+","+s[1].toFixed(1),H1=new Map;for(let s of L.flights){if(!H1.has(h(s.at)))H1.set(h(s.at),[]);H1.get(h(s.at)).push(s)}let q1=new Map;for(let s of L.decks)for(let B1 of[s[0],s.at(-1)])q1.set(h(B1),(q1.get(h(B1))||0)+1);for(let s of L.decks)for(let B1=1;B1<s.length;B1++){let S1=s[B1-1],i1=s[B1],s1=l(S1,i1),C1=[-s1[1],s1[0]],p1=[!1,!1];for(let[E1,J2,E2]of[[S1,-1,!0],[i1,1,!1]]){if(E2?B1!==1:B1!==s.length-1)continue;let A2=H1.get(h(E1))||[],P2=q1.get(h(E1))>1,w2=A2.length?Math.max(...A2.map((U2)=>U2.width))+0.3:P2?R/2:0.4,O2=P1(E1,s1,J2*w2);if(B2(E2?O2:E1,E2?E1:O2,x,x,R,[!A2.some((U2)=>U2.dir[0]*C1[0]+U2.dir[1]*C1[1]>0.5),!A2.some((U2)=>U2.dir[0]*C1[0]+U2.dir[1]*C1[1]<-0.5)]),!P2){let[U2,t2]=l1(O2,s1,x,R);if(!A2.some((y2)=>y2.dir[0]*s1[0]*J2+y2.dir[1]*s1[1]*J2>0.5))f1(U2,t2,x,x,[s1[0]*J2,s1[1]*J2])}let S2=O(E1[0],E1[1]);m1(K,[E1[0]-C1[0]*R*0.25,S2,E1[1]-C1[1]*R*0.25],[E1[0]-C1[0]*R*0.25,x-V1,E1[1]-C1[1]*R*0.25],0.8,f.pier),m1(K,[E1[0]+C1[0]*R*0.25,S2,E1[1]+C1[1]*R*0.25],[E1[0]+C1[0]*R*0.25,x-V1,E1[1]+C1[1]*R*0.25],0.8,f.pier),m1(K,[E1[0]-C1[0]*R*0.42,x-V1-0.35,E1[1]-C1[1]*R*0.42],[E1[0]+C1[0]*R*0.42,x-V1-0.35,E1[1]+C1[1]*R*0.42],0.7,f.pier)}if(B2(S1,i1,x,x,R),B1<s.length-1){let E1=R/2,J2=i1,E2=[[-E1,-E1],[E1,-E1],[E1,E1],[-E1,E1]].map(([A2,P2])=>[J2[0]+s1[0]*A2+C1[0]*P2,J2[1]+s1[1]*A2+C1[1]*P2]);K1(K,...E2.map((A2)=>c(A2,x+0.004)),f.walk),K1(K,...E2.map((A2)=>c(A2,x-V1)),f.soffit)}}for(let s of L.flights){let{dir:B1,width:S1}=s,i1=L.decks.find((j2)=>h(j2[0])===h(s.at)||h(j2.at(-1))===h(s.at)),s1=i1?h(i1[0])===h(s.at)?l(i1[1],i1[0]):l(i1.at(-2),i1.at(-1)):B1,p1=Math.abs(B1[0]*-s1[1]+B1[1]*s1[0])>0.5?P1(P1(s.at,s1,S1/2+0.15),B1,R/2):P1(s.at,B1,S1+0.3),E1=P1(p1,B1,14),J2=x-O(E1[0],E1[1]),E2=Math.max(4,Math.round(J2/0.155)),A2=J2/E2,P2=0.3,w2=Math.floor(E2/2),O2=1.6,S2=(j2)=>j2*P2+(j2>w2?O2-P2:0),U2=[-B1[1],B1[0]],t2=S1/2,y2=(j2,s2,Z8)=>[p1[0]+B1[0]*j2+U2[0]*t2*Z8,s2,p1[1]+B1[1]*j2+U2[1]*t2*Z8];for(let j2=0;j2<E2;j2++){let s2=x-(j2+1)*A2,Z8=S2(j2),f8=j2===w2-1?S2(j2)+O2:S2(j2)+P2;K1(K,y2(Z8,s2+A2,-1),y2(Z8,s2+A2,1),y2(Z8,s2,1),y2(Z8,s2,-1),f.riser),K1(K,y2(Z8,s2,-1),y2(Z8,s2,1),y2(f8,s2,1),y2(f8,s2,-1),f.tread)}let q2=S2(E2-1)+P2;for(let j2 of[-1,1]){let s2=[p1[0]+U2[0]*t2*j2,p1[1]+U2[1]*t2*j2],Z8=[s2[0]+B1[0]*q2,s2[1]+B1[1]*q2];K1(K,c(s2,x),c(Z8,x-J2+A2),c(Z8,x-J2-0.35),c(s2,x-0.75),f.fascia),f1(s2,Z8,x,x-J2+A2,[U2[0]*j2,U2[1]*j2])}K1(K,y2(0,x-0.75,-1),y2(0,x-0.75,1),y2(q2,x-J2-0.35,1),y2(q2,x-J2-0.35,-1),f.soffit);let A8=P1(p1,B1,S2(w2)+O2/2);T1(A8,x-J2/2-0.3,0.5)}for(let s of L.ramps){let{points:B1,width:S1}=s,i1=[0];for(let E1=1;E1<B1.length;E1++)i1.push(i1[E1-1]+Math.hypot(B1[E1][0]-B1[E1-1][0],B1[E1][1]-B1[E1-1][1]));let s1=O(...B1.at(-1))+0.05,C1=i1.at(-1),p1=(E1)=>x+(s1-x)*E1/C1;for(let E1=1;E1<B1.length;E1++){let J2=B1[E1-1],E2=B1[E1],A2=p1(i1[E1-1]),P2=p1(i1[E1]),w2=Math.max(0.45,Math.min(V1,Math.min(A2,P2)-O(...E2)));if(B2(J2,E2,A2,P2,S1,[!0,!0],Math.min(A2,P2)-Math.max(O(...J2),O(...E2))<1.6?Math.max(A2,P2)-Math.min(O(...J2),O(...E2)):w2),E1<B1.length-1){let O2=l(J2,E2),S2=E2,U2=S1/2,t2=[[S2[0]-O2[0]*U2-O2[1]*U2,S2[1]-O2[1]*U2+O2[0]*U2],[S2[0]+O2[0]*U2-O2[1]*U2,S2[1]+O2[1]*U2+O2[0]*U2],[S2[0]+O2[0]*U2+O2[1]*U2,S2[1]+O2[1]*U2-O2[0]*U2],[S2[0]-O2[0]*U2+O2[1]*U2,S2[1]-O2[1]*U2-O2[0]*U2]];K1(K,...t2.map((y2)=>c(y2,P2+0.005)),f.walk)}}for(let E1 of s.columns||[]){let J2=0,E2=1/0;for(let w2=0;w2<B1.length;w2++){let O2=Math.hypot(B1[w2][0]-E1[0],B1[w2][1]-E1[1]);if(O2<E2)E2=O2,J2=w2}let A2=0,P2=1/0;for(let w2=1;w2<B1.length;w2++){let O2=B1[w2-1],S2=B1[w2],U2=S2[0]-O2[0],t2=S2[1]-O2[1],y2=Math.hypot(U2,t2)||1,q2=Math.max(0,Math.min(1,((E1[0]-O2[0])*U2+(E1[1]-O2[1])*t2)/(y2*y2))),A8=Math.hypot(O2[0]+U2*q2-E1[0],O2[1]+t2*q2-E1[1]);if(A8<P2)P2=A8,A2=i1[w2-1]+y2*q2}if(p1(A2)-O(E1[0],E1[1])>1.8)T1(E1,p1(A2)-V1,0.55)}}}for(let[L,R]of W.sportsPaint)b1(_,i(R,1.65),0,L,H3,0.082);for(let[L,R,v,x]of W.goals){let h=E((L[0]+R[0])/2,(L[1]+R[1])/2)+0.055,H1=(q1,s,B1=0)=>[q1[0]-v[0]*B1,h+s,q1[1]-v[1]*B1];for(let q1 of[L,R])m1(_,H1(q1,0),H1(q1,x),0.1,H3),m1(_,H1(q1,x),H1(q1,x*0.77,1.1),0.07,H3),m1(_,H1(q1,x*0.77,1.1),H1(q1,0,1.5),0.07,H3);m1(_,H1(L,x),H1(R,x),0.1,H3),m1(_,H1(L,x*0.77,1.1),H1(R,x*0.77,1.1),0.07,H3)}let b2=new Map;for(let L of G.values()){if(!b2.has(L.group))b2.set(L.group,[]);b2.get(L.group).push({position:L.p,tint:L.c,surface:L.k,...L.group===_?{across:L.a}:{}})}for(let[L,R]of b2)e.push(L===_?p3(L,N2,R,{position:3,tint:3,surface:1,across:3}):p3(L,c1,R,{position:3,tint:3,surface:1}));_.traverse((L)=>{if(L.isMesh)L.onBeforeRender=r1});for(let L of e)L.setWide(N1);for(let L of[K,_])L.traverse((R)=>{if(R.isMesh)R.renderOrder=e3});G.clear(),Q()}return m}import*as z3 from"three";function L6($,J,Q,N,W,X,B,V=[]){let M=window.CAMPUS,D=[],E=new z3.Vector3,K=null;function _(p){if(!B||p.button>0)return;K={id:p.currentTarget.dataset.id,x:p.clientX,y:p.clientY,pointer:p.pointerId},B.dispatchEvent(new PointerEvent("pointerdown",p)),p.preventDefault()}addEventListener("pointerup",(p)=>{if(!K||p.pointerId!==K.pointer)return;let{id:Y1,x:x1,y:_1}=K;if(K=null,Y1&&Math.hypot(p.clientX-x1,p.clientY-_1)<6)setTimeout(()=>W(Y1))},!0),addEventListener("pointercancel",()=>{K=null});let H=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function G(p){let Y1=J.get(p.id);if(Y1){let _1=p.campus==="thu"&&p.point;return new z3.Vector3(_1?_1[0]:Y1.origin[0],Y1.bounds[4]+1.3,_1?_1[1]:Y1.origin[2])}let x1=p.point;if(!x1){let _1=(p.x-M.screenOrigin[0])/2.1213203436,c1=(p.y-M.screenOrigin[1])/1.0606601718;x1=[(_1+c1)/2,(c1-_1)/2]}return new z3.Vector3(x1[0],N.height(...x1)+0.5,x1[1])}let q={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},A=Object.fromEntries(Object.entries(q).filter(([,p])=>p)),S=new Map;for(let p of $.values()){let Y1=G(p);if(!Number.isFinite(Y1.x)||!Number.isFinite(Y1.z))continue;let x1=H.indexOf(p.district);S.set(p.id,{id:p.id,name:p.name,short:A[p.id],district:p.district,pt:Y1,rank:Q.has(p.id)||p.major?-1:x1<0?6:x1,known:!p.unlisted&&!["未命名","待核","未核名","地图单体"].some((_1)=>p.name.includes(_1)),source:p.source,title:[p.name,...p.aliases||[]].join(" · ")})}let U=new Map,F=new Map,T=(p,Y1)=>Math.floor(p/30)+","+Math.floor(Y1/30);for(let p of S.values()){let Y1=T(p.pt.x,p.pt.z);if(!F.has(Y1))F.set(Y1,[]);F.get(Y1).push(p)}for(let p of S.values()){let Y1=Math.floor(p.pt.x/30),x1=Math.floor(p.pt.z/30);for(let _1=-1;_1<=1;_1++)for(let c1=-1;c1<=1;c1++)for(let N2 of F.get(Y1+_1+","+(x1+c1))||[]){if(N2===p||p.name.length<2||N2.name.length<2||!(p.name.includes(N2.name)||N2.name.includes(p.name)))continue;if((p.pt.x-N2.pt.x)**2+(p.pt.z-N2.pt.z)**2>900)continue;if(!U.has(p.id))U.set(p.id,[]);U.get(p.id).push(N2.id)}}let C=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],P=[...S.values()].sort((p,Y1)=>p.rank-Y1.rank),k=C.map(([p,Y1])=>S.has(p)?{...S.get(p),name:Y1||S.get(p).name,priority:!0}:null).filter(Boolean),d=new Set(k.map((p)=>p.id)),g=P.filter((p)=>$.get(p.id)?.major&&!d.has(p.id)),e=420,N1={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},X1=[...S.values()].filter((p)=>p.known&&((p.id in q)||(p.district in N1))&&!d.has(p.id)&&p.name.length>=2&&p.name.length<=12).map((p)=>({...p,weight:p.id in q?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(p.name)?0.8:N1[p.district]})),m=N.info.labels.map(([p,Y1,x1])=>({pt:new z3.Vector3(p,x1-N.info.datum+0.12,Y1),n:x1,name:x1+" m"})),w=N.info.laser.map(([p,Y1,x1,_1,c1,N2,r1])=>({pt:new z3.Vector3(p,N.height(p,Y1)+0.3,Y1),name:x1.toFixed(2)+" m · "+_1,title:c1+" · "+N2+" · "+r1})),b=new Map,a=4,r=[],D1=0;function I1(p){let Y1=performance.now();if(Y1-D1<300)return;D1=Y1;let x1=p.getBoundingClientRect();r=[];for(let _1 of V){let c1=_1.getBoundingClientRect();if(c1.width&&c1.height&&!_1.closest("[hidden]"))r.push([c1.left-x1.left,c1.top-x1.top,c1.right-x1.left,c1.bottom-x1.top])}}function K1(p,Y1,x1,_1,c1,N2){let r1=p-x1/2-a,i=p+x1/2+a,W2=Y1-_1-2,L2=Y1+2;if(r1<0||i>c1||W2<0)return!1;return!r.some(([b1,m1,X2,I2])=>r1<X2&&i>b1&&W2<I2&&L2>m1)}function j1(p,Y1,x1,_1,c1){I1(Y1);let{clientWidth:N2,clientHeight:r1}=Y1,i=c1.density==="major",W2=[],L2=new Set,b1=new Set,m1=0,X2=N2<600,I2=N2<600?12:28,t=N2<600?42:55;function g1(u,A1,o1=!1){if(!u)return;if(E.copy(u.pt),c1.flat&&A1==="name")E.y=N.height(E.x,E.z)+0.5;if(E.project(p),E.z<-1||E.z>1||Math.abs(E.x)>1||E.y<-1||!o1&&E.y>1)return;let d1=A1==="minor";if(d1)A1="name";let t1=d1?X2?10:12:A1==="name"?X2?10.5:13:A1==="zone"?12:6.5,Z2=A1==="name"?o1?18:6:16,K2=(E.x+1)*N2/2,k2=o1?Math.max(40,(1-E.y)*r1/2):(1-E.y)*r1/2,r2=(u.name.length*t1+Z2)/2,p2=A1==="name"?"marker"+(u.id===_1?" selected":d1?" minor":""):"height-label "+A1,Q2=p2+(innerWidth>730?"|w|":"|n|")+u.name,Y2=b.get(Q2),k1=Y2?Y2[0]/2+a:r2;if(K2<k1||K2>N2-k1||k2<(Y2?Y2[1]+2:23)||k2<23||k2>r1-8||Y2&&!K1(K2,k2,Y2[0],Y2[1],N2,r1))return;if(!o1&&i&&A1==="name"&&(k2<Math.min(80,r1*0.16)||k2>r1-Math.min(95,r1*0.12)))return;let _2=d1?6:i?I2:4,H2=d1?26:i?t:25;if(!o1&&(L2.has(u.name)||U.get(u.id)?.some(($1)=>b1.has($1))||W2.some(([$1,P1,l])=>Math.abs($1-K2)<l+r2+_2&&Math.abs(P1-k2)<H2)))return;let Y=D[m1];if(!Y)Y=document.createElement("button"),Y.type="button",Y.onpointerdown=_,Y.onclick=($1)=>{if((!B||$1.detail===0)&&Y.dataset.id)W(Y.dataset.id)},D.push(Y),X.append(Y);if(m1++,Y.hidden)Y.hidden=!1;if(Y.className!==p2)Y.className=p2;if(Y.textContent!==u.name)Y.textContent=u.name;if(!Y2){let $1=[Y.offsetWidth,Y.offsetHeight];if($1[0]>0){if(b.set(Q2,$1),!K1(K2,k2,$1[0],$1[1],N2,r1)){Y.hidden=!0,m1--;return}}}let O=u.title||u.name,f=u.id||"",V1=A1==="name"?0:-1;if(Y.title!==O)Y.title=O;if(Y.dataset.id!==f)Y.dataset.id=f;if(Y.tabIndex!==V1)Y.tabIndex=V1;if(Y.style.translate=Math.round(K2)+"px "+Math.round(k2)+"px",W2.push([K2,k2,r2]),A1==="name"){if(L2.add(u.name),u.id)b1.add(u.id)}}let L1=c1.density!=="none";if(L1&&c1.zones)for(let u of c1.zones)g1(u,"zone");if(L1){let u=S.get(_1),A1=c1.focusPin?.id===_1?c1.focusPin.pt:null,o1=u&&c1.top?.(_1);g1(u&&A1?{...u,pt:A1}:u&&o1>u.pt.y-1.3?{...u,pt:u.pt.clone().setY(o1+1.3)}:u,"name",!0)}if(c1.laser)for(let u of w)g1(u,"laser");if(c1.contours){for(let u of m)if(u.n%c1.interval===0)g1(u,"contour")}let M1=J.get(_1)?.bounds||$.get(_1)?.bounds,G1=M1?(u)=>u.x>M1[0]-4&&u.x<M1[3]+4&&u.z>M1[2]-4&&u.z<M1[5]+4:()=>!1,Z1=P;if(c1.density==="major"){for(let u of g)E.copy(u.pt).project(p),u.distance=E.x**2+E.y**2;Z1=[...k,...g.sort((u,A1)=>u.distance-A1.distance)]}let W1=Math.max(4,Math.min(10,Math.round(N2*r1/60000)+1));if(L1)for(let u of Z1){if(c1.density==="major"&&L2.size>=W1)break;if(!u.known||u.id===_1||G1(u.pt)||!u.priority&&(x1>680&&u.rank>4||x1>350&&u.rank>7))continue;g1(u,"name")}if(L1&&c1.density==="major"&&x1<e){let u=x1*1.3,A1=c1.center?.x??0,o1=c1.center?.z??0,d1=[];for(let K2 of X1){if(x1>260&&K2.weight>0.3||Math.abs(K2.pt.x-A1)>u||Math.abs(K2.pt.z-o1)>u||b1.has(K2.id)||K2.id===_1||G1(K2.pt))continue;if(E.copy(K2.pt).project(p),Math.abs(E.x)>0.92||Math.abs(E.y)>0.92)continue;d1.push([K2.weight+Math.hypot(E.x,E.y*0.8),K2])}d1.sort((K2,k2)=>K2[0]-k2[0]);let t1=N2<600?5:9,Z2=0;for(let[,K2]of d1){if(Z2>=t1)break;let k2=m1;if(g1(K2.short?{...K2,name:K2.short}:K2,"minor"),m1>k2)Z2++}}for(let u=m1;u<D.length;u++)if(!D[u].hidden)D[u].hidden=!0}return{render:j1,anchor:G}}import{Controls as Z4,MOUSE as w3,Quaternion as P6,Spherical as A6,TOUCH as k3,Vector2 as c8,Vector3 as e8,Plane as X4,Ray as K4,MathUtils as Q4}from"three";var C6={type:"change"},h0={type:"start"},T6={type:"end"},K0=new K4,q6=new X4,Y4=Math.cos(70*Q4.DEG2RAD),U8=new e8,z8=2*Math.PI,e2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},y0=0.000001;class u0 extends Z4{constructor($,J=null){super($,J);if(this.state=e2.NONE,this.enabled=!0,this.target=new e8,this.cursor=new e8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:w3.ROTATE,MIDDLE:w3.DOLLY,RIGHT:w3.PAN},this.touches={ONE:k3.ROTATE,TWO:k3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new e8,this._lastQuaternion=new P6,this._lastTargetPosition=new e8,this._quat=new P6().setFromUnitVectors($.up,new e8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new A6,this._sphericalDelta=new A6,this._scale=1,this._panOffset=new e8,this._rotateStart=new c8,this._rotateEnd=new c8,this._rotateDelta=new c8,this._panStart=new c8,this._panEnd=new c8,this._panDelta=new c8,this._dollyStart=new c8,this._dollyEnd=new c8,this._dollyDelta=new c8,this._dollyDirection=new e8,this._mouse=new c8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=H4.bind(this),this._onPointerDown=V4.bind(this),this._onPointerUp=B4.bind(this),this._onContextMenu=I4.bind(this),this._onMouseWheel=M4.bind(this),this._onKeyDown=U4.bind(this),this._onTouchStart=G4.bind(this),this._onTouchMove=D4.bind(this),this._onMouseDown=N4.bind(this),this._onMouseMove=W4.bind(this),this._interceptControlDown=_4.bind(this),this._interceptControlUp=O4.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(C6),this.update(),this.state=e2.NONE}update($=null){let J=this.object.position;if(U8.copy(J).sub(this.target),U8.applyQuaternion(this._quat),this._spherical.setFromVector3(U8),this.autoRotate&&this.state===e2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let Q=this.minAzimuthAngle,N=this.maxAzimuthAngle;if(isFinite(Q)&&isFinite(N)){if(Q<-Math.PI)Q+=z8;else if(Q>Math.PI)Q-=z8;if(N<-Math.PI)N+=z8;else if(N>Math.PI)N-=z8;if(Q<=N)this._spherical.theta=Math.max(Q,Math.min(N,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(Q+N)/2?Math.max(Q,this._spherical.theta):Math.min(N,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let W=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let X=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),W=X!=this._spherical.radius}if(U8.setFromSpherical(this._spherical),U8.applyQuaternion(this._quatInverse),J.copy(this.target).add(U8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let X=null;if(this.object.isPerspectiveCamera){let B=U8.length();X=this._clampDistance(B*this._scale);let V=B-X;this.object.position.addScaledVector(this._dollyDirection,V),this.object.updateMatrixWorld(),W=!!V}else if(this.object.isOrthographicCamera){let B=new e8(this._mouse.x,this._mouse.y,0);B.unproject(this.object);let V=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),W=V!==this.object.zoom;let M=new e8(this._mouse.x,this._mouse.y,0);M.unproject(this.object),this.object.position.sub(M).add(B),this.object.updateMatrixWorld(),X=U8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(X!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(X).add(this.object.position);else if(K0.origin.copy(this.object.position),K0.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(K0.direction))<Y4)this.object.lookAt(this.target);else q6.setFromNormalAndCoplanarPoint(this.object.up,this.target),K0.intersectPlane(q6,this.target)}else if(this.object.isOrthographicCamera){let X=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),X!==this.object.zoom)this.object.updateProjectionMatrix(),W=!0}if(this._scale=1,this._performCursorZoom=!1,W||this._lastPosition.distanceToSquared(this.object.position)>y0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>y0||this._lastTargetPosition.distanceToSquared(this.target)>y0)return this.dispatchEvent(C6),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return z8/60*this.autoRotateSpeed*$;else return z8/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){U8.setFromMatrixColumn(J,0),U8.multiplyScalar(-$),this._panOffset.add(U8)}_panUp($,J){if(this.screenSpacePanning===!0)U8.setFromMatrixColumn(J,1);else U8.setFromMatrixColumn(J,0),U8.crossVectors(this.object.up,U8);U8.multiplyScalar($),this._panOffset.add(U8)}_pan($,J){let Q=this.domElement;if(this.object.isPerspectiveCamera){let N=this.object.position;U8.copy(N).sub(this.target);let W=U8.length();W*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*W/Q.clientHeight,this.object.matrix),this._panUp(2*J*W/Q.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/Q.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/Q.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let Q=this.domElement.getBoundingClientRect(),N=$-Q.left,W=J-Q.top,X=Q.width,B=Q.height;this._mouse.x=N/X*2-1,this._mouse.y=-(W/B)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(z8*this._rotateDelta.x/J.clientHeight),this._rotateUp(z8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Q=0.5*($.pageX+J.x),N=0.5*($.pageY+J.y);this._rotateStart.set(Q,N)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Q=0.5*($.pageX+J.x),N=0.5*($.pageY+J.y);this._panStart.set(Q,N)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),Q=$.pageX-J.x,N=$.pageY-J.y,W=Math.sqrt(Q*Q+N*N);this._dollyStart.set(0,W)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let Q=this._getSecondPointerPosition($),N=0.5*($.pageX+Q.x),W=0.5*($.pageY+Q.y);this._rotateEnd.set(N,W)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(z8*this._rotateDelta.x/J.clientHeight),this._rotateUp(z8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Q=0.5*($.pageX+J.x),N=0.5*($.pageY+J.y);this._panEnd.set(Q,N)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),Q=$.pageX-J.x,N=$.pageY-J.y,W=Math.sqrt(Q*Q+N*N);this._dollyEnd.set(0,W),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let X=($.pageX+J.x)*0.5,B=($.pageY+J.y)*0.5;this._updateZoomParameters(X,B)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new c8,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,Q={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:Q.deltaY*=16;break;case 2:Q.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)Q.deltaY*=10;return Q}}function V4($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function H4($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function B4($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(T6),this.state=e2.NONE;break;case 1:let J=this._pointers[0],Q=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:Q.x,pageY:Q.y});break}}function N4($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case w3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=e2.DOLLY;break;case w3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=e2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=e2.ROTATE}break;case w3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=e2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=e2.PAN}break;default:this.state=e2.NONE}if(this.state!==e2.NONE)this.dispatchEvent(h0)}function W4($){switch(this.state){case e2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case e2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case e2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function M4($){if(this.enabled===!1||this.enableZoom===!1||this.state!==e2.NONE)return;$.preventDefault(),this.dispatchEvent(h0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(T6)}function U4($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function G4($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case k3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=e2.TOUCH_ROTATE;break;case k3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=e2.TOUCH_PAN;break;default:this.state=e2.NONE}break;case 2:switch(this.touches.TWO){case k3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=e2.TOUCH_DOLLY_PAN;break;case k3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=e2.TOUCH_DOLLY_ROTATE;break;default:this.state=e2.NONE}break;default:this.state=e2.NONE}if(this.state!==e2.NONE)this.dispatchEvent(h0)}function D4($){switch(this._trackPointer($),this.state){case e2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case e2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case e2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case e2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=e2.NONE}}function I4($){if(this.enabled===!1)return;$.preventDefault()}function _4($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function O4($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as R1 from"three";import*as F8 from"three";function R6($,J,Q,N,W){let X=!1,B=null,V=0,M=new F8.Box3;for(let D of J.models)if(D.signs)M.expandByPoint(new F8.Vector3(...D.bounds.slice(0,3))),M.expandByPoint(new F8.Vector3(...D.bounds.slice(3)));return function(E){let K=J.signTexture;if(!K||B||X||Date.now()<V||!E.intersectsBox(M))return;X=!0,M8(Q+K.file+"?v="+J.geometryRevision,{priority:"low"}).then((_)=>{_.anisotropy=8;let H=[],G=[],q=[];for(let U of J.models){let F=U.signs;if(!F)continue;for(let T=0;T<F.length;T+=5){for(let C=0;C<3;C++)H.push(U.origin[C]+F[T+C]/64);G.push(F[T+3]/(16*K.size[0]),F[T+4]/(16*K.size[1]))}}for(let U=0;U<H.length/9;U++){let F=(K1)=>H.slice(U*9+K1*3,U*9+K1*3+3),T=(K1)=>G.slice(U*6+K1*2,U*6+K1*2+2),[C,P,k]=[F(0),F(1),F(2)],[d,g,e]=[T(0),T(1),T(2)],N1=[0,1,2].map((K1)=>P[K1]-C[K1]),X1=[0,1,2].map((K1)=>k[K1]-C[K1]),m=[g[0]-d[0],g[1]-d[1]],w=[e[0]-d[0],e[1]-d[1]],b=m[0]*w[1]-m[1]*w[0]||0.000000000001,a=[0,1,2].map((K1)=>(N1[K1]*w[1]-X1[K1]*m[1])/b),r=[0,1,2].map((K1)=>(X1[K1]*m[0]-N1[K1]*w[0])/b),D1=[-(a[1]*r[2]-a[2]*r[1]),-(a[2]*r[0]-a[0]*r[2]),-(a[0]*r[1]-a[1]*r[0])],I1=Math.hypot(...D1)||1;for(let K1=0;K1<3;K1++)q.push(D1[0]/I1,D1[1]/I1,D1[2]/I1)}let A=new F8.BufferGeometry;A.setAttribute("position",new F8.Float32BufferAttribute(H,3)),A.setAttribute("uv",new F8.Float32BufferAttribute(G,2)),A.setAttribute("facing",new F8.Float32BufferAttribute(q,3));let S=new F8.ShaderMaterial({uniforms:{...N,lettering:{value:_}},side:F8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
        `});B=new F8.Mesh(A,S),a8(B,()=>{$.add(B),W()})},()=>{X=!1,V=Date.now()+5000})}}function S6($,J,Q,N,W){let X=null,B=null,V=null,M,D=[],E=new Map;function K(G){for(let q of G)N(q)}function _(){clearTimeout(M),V?.terminate(),V=null,K(D),D=[]}function H(G){if(G!==null&&Date.now()<(E.get(G)||0))G=null;if(G===B)return;if(_(),B=G,X)K(X.meshes),X=null;if(G===null)return;M=setTimeout(()=>{let q=$[G],A=q.parts,S=0;V=new Worker("orbit-worker.js");let U=()=>{E.set(G,Date.now()+30000),_(),B=null,W()};function F(){let[T,C]=A[S];V.postMessage({key:G,url:"art/3d/parts/"+q.file+"-"+T+".bin.gz"+J,roofs:!0,groups:[[{index:G,origin:q.origin,offset:0,count:C,retint:q.retint}]]})}V.onerror=U,V.onmessage=({data:T})=>{if(T.error){U();return}if(T.batch){let C=Q(T.batch);C.visible=!1,D.push(C)}if(T.done&&++S===A.length){X={index:G,meshes:D},D=[],V.terminate(),V=null;for(let C of X.meshes)C.visible=!0;W()}else if(T.done)F()},F()},180)}return{update:H,showing:(G)=>X?.index===G,requested:()=>B,meshes:()=>X?.meshes||[]}}import*as u8 from"three";var j6={},p0=6,z6=14;function Q0(){return 0}function m0($){let J=(Q)=>{let N=Q0(Q)>0;if(N==="FACADES"in $.defines)return;if(N)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(Q8.tier),D8(J)}function F4($,J){let Q=j6[J.includes("tsinghua")?"thu":"pku"]||{},N=new Float32Array($.length*p0*4);for(let[X,B]of $.entries()){let V=Q[B.id];if(!V)continue;let M=X*p0*4,D=V.ent||[],E=D[0]||[0,0,-1,0],K=D[1]||[0,0,-1,0];N.set([B.bounds[1],V.fh,V.g,V.st],M),N.set([V.wall[0]/255,V.wall[1]/255,V.wall[2]/255,V.sty+16*(V.flat||0)],M+4),N.set([V.w[0],V.w[1],V.w[2],V.w[3]],M+8),N.set([V.frame[0]/255,V.frame[1]/255,V.frame[2]/255,V.px],M+12),N.set([V.pz,E[0],E[1],E[2]*8+E[3]],M+16);let _=V.base?(V.base[0]>>3<<10|V.base[1]>>3<<5|V.base[2]>>3)*4+(V.bs||1):0;N.set([K[0],K[1],K[2]*8+K[3],_],M+20)}let W=new u8.DataTexture(N,p0,$.length,u8.RGBAFormat,u8.FloatType);return W.needsUpdate=!0,W}function k6($,J){let Q={facadeTex:{value:F4($,J)},facadeLevel:{value:Q0(Q8.tier)}};return D8((N)=>{Q.facadeLevel.value=Q0(N)}),Q}var w6=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,v6=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${z6}.)return f;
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
}`;function x6($,J,Q){let W=(j6[Q.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!W||!W.ent||Q0(Q8.tier)===0)return null;let X=[],B=[],V=[0.8,0.79,0.76],M=[0.7,0.69,0.66];function D(K,_,H,G,q,A,S){let U=[[K,_,H],[G,_,H],[G,q,H],[K,q,H],[K,_,A],[G,_,A],[G,q,A],[K,q,A]],F=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[T,C,P,k]of F)for(let d of[T,C,P,T,P,k])X.push(...U[d]),B.push(S[0]*255,S[1]*255,S[2]*255,z6)}for(let[K,_,H,G]of W.ent){let k=function(d,g,e,N1,X1,m,w){let b=[K+S*d+q*e,K+S*g+q*e,K+S*g+q*N1,K+S*d+q*N1],a=[_+U*d+A*e,_+U*g+A*e,_+U*g+A*N1,_+U*d+A*N1];D(Math.min(...b),X1,Math.min(...a),Math.max(...b),m,Math.max(...a),w)},q=H===0?1:H===1?-1:0,A=H===3?1:H===4?-1:0,S=A,U=-q,F=$.bounds[1],T=G/2+0.7,C=G>3?2.2:1.6,P=Math.min(W.g-0.25,3.05);if(k(-T,T,-0.4,C,F+P-0.22,F+P,V),G>3)k(-T+0.15,-T+0.4,C-0.35,C-0.1,F,F+P-0.22,M),k(T-0.4,T-0.15,C-0.35,C-0.1,F,F+P-0.22,M);for(let d=0;d<3;d++)k(-T+0.2-d*0.12,T-0.2+d*0.12,-0.3,0.5+(d+1)*0.32,F-0.02,F+0.38-d*0.12,M)}let E=new u8.BufferGeometry;return E.setAttribute("position",new u8.BufferAttribute(new Float32Array(X),3)),E.setAttribute("tint",new u8.BufferAttribute(new Uint8Array(B),4,!0)),E.setAttribute("owner",new u8.BufferAttribute(new Uint16Array(X.length/3).fill(J),1)),E.computeBoundingSphere(),E.computeBoundingBox(),E}import*as p8 from"three";function g6($,J){let Q=1/0,N=1/0,W=1/0,X=-1/0,B=-1/0,V=-1/0;for(let M=0;M<J.length;M+=3){let D=J[M],E=J[M+1],K=J[M+2];if(D<Q)Q=D;if(D>X)X=D;if(E<N)N=E;if(E>B)B=E;if(K<W)W=K;if(K>V)V=K}if(!(Q<=X)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new p8.Box3(new p8.Vector3(Q,N,W),new p8.Vector3(X,B,V)),$.boundingSphere=new p8.Sphere(new p8.Vector3((Q+X)/2,(N+B)/2,(W+V)/2),Math.hypot(X-Q,B-N,V-W)/2)}function f6($){let J=1/0,Q=1/0,N=1/0,W=-1/0,X=-1/0,B=-1/0;for(let V=0;V<$.length;V+=3){let M=$[V],D=$[V+1],E=$[V+2];if(M<J)J=M;if(M>W)W=M;if(D<Q)Q=D;if(D>X)X=D;if(E<N)N=E;if(E>B)B=E}return J<=W?new p8.Box3(new p8.Vector3(J,Q,N),new p8.Vector3(W,X,B)):new p8.Box3}import*as a1 from"three";var E4=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],L4=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],P4=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],A4=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class c0 extends Error{}var n3=null;function C4(){if(n3)return n3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};n3=class{constructor(Q){this.real=Q,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=n3.prototype;for(let Q of P4)if(Q in $)J[Q]=function(...N){this.ops.push(1,Q,N)};for(let Q of E4)if(Q in $)J[Q]=function(...N){if(this.ops.push(1,Q,N),this.mirror[Q](...N),Q==="save")this.stack.push({...this.state});else if(Q==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let Q of L4)if(Q in $)J[Q]=function(...N){return this.real[Q](...N)};for(let Q of A4)if(Q in $)Object.defineProperty(J,Q,{get(){return Q in this.state?this.state[Q]:this.real[Q]},set(N){this.state[Q]=N,this.ops.push(0,Q,N)}});for(let Q of Object.getOwnPropertyNames($))if(!(Q in J)&&typeof Object.getOwnPropertyDescriptor($,Q).value==="function")J[Q]=()=>{throw new c0(Q)};return n3}var Y0=null;function b6($,J,Q){let N=C4();if(!Y0){let X=document.createElement("canvas");X.width=X.height=1,Y0=X.getContext("2d")}Y0.setTransform($.getTransform());let W=new N($);W.mirror=Y0;try{J(W,...Q)}catch(X){if(X instanceof c0)return null;throw X}return W.ops}function y6($,J,Q,N){let W=Q;while(W<J.length){let X=Math.min(J.length,W+1536);for(;W<X;W+=3)if(J[W]===0)$[J[W+1]]=J[W+2];else $[J[W+1]](...J[W+2]);if(performance.now()>=N)break}return W}function d0($){let J=0,Q=new Set;return $.traverse((N)=>{if(!N.isMesh)return;let W=N.geometry,X=N.material.uniforms?.map?.value,B=X?.image;if(!Q.has(W)){Q.add(W);for(let V of[...Object.values(W.attributes),W.index])J+=V?.array.byteLength||0}if(B&&!Q.has(X))Q.add(X),J+=B.width*B.height*4*4/3}),Math.round(J)}function h6($){$.traverse((J)=>{if(J.isMesh)J.geometry.dispose(),J.material.uniforms?.map?.value?.dispose()})}function u6($,J){let Q=$.reduce((W,X)=>W+X.bytes,0),N=[];for(let W of $.filter((X)=>!X.keep).sort((X,B)=>X.used-B.used)){if(Q<=J)break;N.push(W),Q-=W.bytes}return N}function p6($,J,Q){$.updateMatrixWorld(!0);let N=new Map;$.traverse((X)=>{if(X.isMesh&&X.geometry?.attributes.position)N.set(X.geometry,(N.get(X.geometry)||0)+1)});let W=0;return $.traverse((X)=>{if(!X.isMesh||X.isInstancedMesh||!X.geometry?.attributes.position)return;let B=X.matrixWorld.elements,V=X.geometry.attributes.position;if(Math.abs(B[1])>0.000001||Math.abs(B[9])>0.000001||Math.abs(B[4])>0.000001||Math.abs(B[6])>0.000001||!(B[5]>0))return;let M=V,D=!1;for(let E=0;E<V.count;E++){let K=V.getX(E),_=V.getY(E),H=V.getZ(E),G=B[1]*K+B[5]*_+B[9]*H+B[13];if(G>Q+0.12)continue;let q=B[0]*K+B[4]*_+B[8]*H+B[12],A=B[2]*K+B[6]*_+B[10]*H+B[14],S=J(q,A);if(!(G-S>0.1))continue;if(!D){if(N.get(X.geometry)>1)X.geometry=X.geometry.clone(),N.set(X.geometry,1);M=X.geometry.attributes.position,D=!0}M.setY(E,_+(S-0.05-G)/B[5]),W++}if(D)M.needsUpdate=!0,X.geometry.computeBoundingBox(),X.geometry.computeBoundingSphere()}),W}var X3=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-b9ze85wa.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-n6bx4pvm.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-yk3y4tav.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-d4qdjepy.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-bm3yrt9c.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-e6fnk0vb.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-yjwk0fda.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-e129c0sp.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-033053y3.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-bcgw8ccx.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-c83xjvbf.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-6arvmgkn.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-gpqzx8c4.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-2ef83hg8.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-4v95tf25.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-qyn8a9fb.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-m6vyyp08.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-7t9my5jn.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-7t9my5jn.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-7t9my5jn.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-7t9my5jn.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-7t9my5jn.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-7t9my5jn.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-kh4etvhq.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-43tb9fqk.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-2mqgaza1.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-1dg3hcfx.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-rqx6wnjd.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-rehzs2mz.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-rehzs2mz.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-rehzs2mz.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-rehzs2mz.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-zb849hea.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-zb849hea.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-6tmj2c9e.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-hfttdcdf.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-je7p9fda.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-1bj5rg9s.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-2szgnjng.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-mkzb6yea.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-5txzj4tb.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-ybzgfhyw.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-d3kr1jxa.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-kpy02q27.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-0ah9y4x4.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-1wkhmcj4.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-k9p2g74z.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-z7dwag3s.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-skb50ra8.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-skb50ra8.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-skb50ra8.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-bwneecs1.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-r9dhv1aa.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-r9dhv1aa.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-r9dhv1aa.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-r9dhv1aa.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-r9dhv1aa.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-r9dhv1aa.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-nv549nkv.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-nv549nkv.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-nv549nkv.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-nv549nkv.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-nw2ez8cj.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-6rd0e8hm.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-72069149.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-5w5zn2yn.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-n2a2c5wk.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-013c90xz.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-kqyza7g5.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-3cgxa8h2.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-5p6t9epk.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-d47h6gj1.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-ffgwpc32.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-yr9cpwhm.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-bjhxh3ez.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-yr2af57f.js")},{id:"thu-xuetang-plaza",campus:"thu",replaces:[],at:[1598.1,-917.5],radius:48,base:"way/158112141",load:()=>import("./xuetang-plaza-z1wy20ym.js")},{id:"thu-music-hall",view:{azimuth:0,front:[1572,-938.5],wall:15.4},campus:"thu",replaces:["way/226671400"],load:()=>import("./xuetang-wing-046jh9md.js").then(($)=>({default:$.MUSIC}))},{id:"thu-history-museum",view:{azimuth:0,front:[1597.2,-960.4]},campus:"thu",replaces:["way/226671389"],load:()=>import("./xuetang-wing-046jh9md.js").then(($)=>({default:$.MUSEUM}))},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-rz5hsp5r.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-jxf3te45.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-cdpcy0c7.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-7sv8kqtg.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-60ccs2xr.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-pq630g3d.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-1sq39h6a.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-cf5zm1kh.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-kknshmac.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-7czp3w2j.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-1ryg6bza.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-b47tzmy7.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-w4vp3e0r.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-r0hrfd3a.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-r0hrfd3a.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-r0hrfd3a.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-6zghjkgy.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-qm257mmw.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-3h811gxg.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-rd532sp7.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-01v8ztj0.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-m7dn0b72.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-dbdydzt4.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-dbdydzt4.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-392qcmah.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-bts0fcxy.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-tnxgk9zn.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-40e90cmw.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-vmzztsty.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-aar77f2e.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-kj2d2qng.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-zs1mxn3m.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-7rx4v0sr.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-jbm59p5j.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-pkhh6kr7.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-er1rcwm2.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-qt9g1d3v.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-evrskedt.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-74t4ntmh.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-pvtdeg9a.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-estqdt9b.js")}],l0=[8000,20000,40000],c6=[[453.4,134.8,7]];function n0($){let J=X3.find((Q)=>Q.view&&(Q.replaces.includes($)||Q.place===$||Q.clip?.model===$));return J?{tilt:25,...J.view}:null}function m6($={}){let J={...z1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new a1.Vector3(...l6($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new a1.Vector2(0,1)},flood:{value:new a1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new a1.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},Q={};if($.fine)Q.FINE=1;if($.flat)Q.FLAT=1;if($.batch)Q.BATCH=1;if($.vine)Q.VINE=1;if($.lawn)Q.LAWN=1;if($.roofTiles)Q.ROOF_TILES=1;return new a1.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??a1.FrontSide,defines:Q,vertexShader:`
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
        // Leaves May–Oct, yellow in October (like the trees, not from the first days of September);
        // bare otherwise. Other colours (posts, trellis) stay.
        // The yellow keeps each leaf's lightness, so a sheet has the same mean near (leaf by leaf) and far.
        // (Discarded at the end, like the fade: flat normals need every fragment's derivatives.)
        if(CLIMBER){
          float x=envPhenology.x,bloom=smoothstep(.85,.97,x)*smoothstep(.12,.25,envPhenology.y),leaf=envPhenology.z>.05?smoothstep(.40,.50,x):smoothstep(.93,.99,x);   // autumn: hold until ≈ 1 Nov
          bool green=ink.g>ink.r+.04 && ink.g>ink.b+.04,purple=ink.b>ink.g+.04 && ink.r>ink.g;
          if(purple && bloom<.5){
            if(leaf<.5 || dot(ink,vec3(.3,.59,.11))>.6)bare=true;   // racemes (pale) go with the bloom
            ink=vec3(.36,.50,.23);green=true;
          }
          if(green){if(leaf<.5)bare=true;ink=mix(ink,vec3(.60,.55,.29)*clamp(dot(ink,vec3(.3,.59,.11))/.34,.25,1.25),.85*smoothstep(.55,1.,envPhenology.z));}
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
      }`})}var q4=new WeakMap,T4=new WeakMap;function d6($,J=!1){let Q=J?T4:q4;if(Q.has($))return Q.get($);let N=$.image,W=Math.max(8,Math.min(256,N?.width||0,N?.height||0)),X=()=>[1,1,1,1];try{let B=document.createElement("canvas");B.width=B.height=W;let V=B.getContext("2d",{willReadFrequently:!0});V.drawImage(N,0,0,W,W);let M=V.getImageData(0,0,W,W).data,D=new Float64Array((W+1)*(W+1)*4);for(let _=0;_<W;_++)for(let H=0;H<W;H++)for(let G=0;G<4;G++){let q=((_+1)*(W+1)+H+1)*4+G;D[q]=M[(_*W+H)*4+G]/255*(J&&G<3?M[(_*W+H)*4+3]/255:1)+D[q-4]+D[q-(W+1)*4]-D[q-(W+1)*4-4]}let E=(_,H,G,q,A)=>{let S=(G-_)*(q-H);for(let U=0;U<4;U++)A[U]+=D[(q*(W+1)+G)*4+U]-D[(H*(W+1)+G)*4+U]-D[(q*(W+1)+_)*4+U]+D[(H*(W+1)+_)*4+U];return S},K=(_,H)=>{if(H-_>=1)return[[0,W]];let G=_-Math.floor(_),q=G+(H-_),A=Math.floor(G*W),S=Math.max(A+1,Math.ceil(q*W));return S<=W?[[A,S]]:[[A,W],[0,S-W]]};X=(_,H,G,q)=>{let A=[0,0,0,0],S=0;if($.flipY){let U=1-q;q=1-H,H=U}for(let[U,F]of K(_,G))for(let[T,C]of K(H,q))S+=E(U,T,F,C,A);return A.map((U)=>U/Math.max(1,S))}}catch{}return Q.set($,X),X}function R4($){let J=[],Q=[],N=(X)=>Math.max(0,Math.min(255,Math.round(X*255)));$.updateMatrixWorld(!0);let W=new a1.Vector3;return $.traverse((X)=>{if(!X.isMesh)return;let B=X.geometry.index?X.geometry.toNonIndexed():X.geometry,V=X.material.uniforms||{},M=B.attributes.position,D=B.attributes.color,E=B.attributes.uv,K=V.hasMap?.value>0.5?V.map.value:null,_=V.alphaCut?.value||0,H=K?d6(K,_>0):null,G=X.material.defines?.LAWN?1:X.material.defines?.VINE?2:0,q=V.tintColor?.value||{x:1,y:1,z:1},A=V.glow?.value||0,S=V.flood?.value;for(let U=0;U+2<M.count;U+=3){let F=[1,1,1,1];if(H&&E){let T=[E.getX(U),E.getX(U+1),E.getX(U+2)],C=[E.getY(U),E.getY(U+1),E.getY(U+2)];if(F=H(Math.min(...T),Math.min(...C),Math.max(...T)+0.0001,Math.max(...C)+0.0001),_>0){if(F[3]<_)continue;F=[F[0]/F[3],F[1]/F[3],F[2]/F[3],1]}}for(let T=U;T<U+3;T++){W.fromBufferAttribute(M,T).applyMatrix4(X.matrixWorld),J.push(W.x,W.y,W.z);let C=D?D.getX(T):1,P=D?D.getY(T):1,k=D?D.getZ(T):1,d=S?.x>0?S.x*Math.exp(-Math.max(0,W.y-S.y)/S.z)*(0.3*C*q.x*F[0]+0.59*P*q.y*F[1]+0.11*k*q.z*F[2])*1.1:0;Q.push(N(C*q.x*F[0]),N(P*q.y*F[1]),N(k*q.z*F[2]),Math.round(Math.min(1,A*(1-F[3])+d)*63)*4+G)}}}),{pos:Float32Array.from(J),paint:Uint8Array.from(Q)}}function l6($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function S4($,J){let Q=[],N=0;for(let K of $){let _=K.geometry;if(_.index)_=_.toNonIndexed();if(K.matrix)_=_.clone().applyMatrix4(K.matrix);if(!_.attributes.normal)_.computeVertexNormals();let H=_.attributes.position.array,G=_.attributes.normal.array,q=_.attributes.uv?.array,A=H.length/3;if(K.uv){let[S,U,F,T]=K.uv,C=new Float32Array(A*2);for(let P=0;P<A;P++){let k=q?Math.min(1,Math.max(0,q[2*P])):0.5,d=q?Math.min(1,Math.max(0,q[2*P+1])):0.5;C[2*P]=S+k*F,C[2*P+1]=U+(1-d)*T}q=C}Q.push({part:K,p:H,n:G,uv:q,count:A}),N+=A}let W=new Float32Array(N*3),X=new Float32Array(N*3),B=new Float32Array(N*3),V=new Float32Array(N*2),M=0;for(let{part:K,p:_,n:H,uv:G,count:q}of Q){if(W.set(_,M*3),X.set(H.length===_.length?H:H.subarray(0,_.length),M*3),K.colors)B.set(K.colors.length>q*3?K.colors.slice(0,q*3):K.colors,M*3);else{let[A,S,U]=l6(K.color??16777215);for(let F=M*3,T=(M+q)*3;F<T;F+=3)B[F]=A,B[F+1]=S,B[F+2]=U}if(G)V.set(G.length>q*2?G.subarray(0,q*2):G,M*2);M+=q}let D=new a1.BufferGeometry;D.setAttribute("position",new a1.BufferAttribute(W,3)),D.setAttribute("normal",new a1.BufferAttribute(X,3)),D.setAttribute("color",new a1.BufferAttribute(B,3)),D.setAttribute("uv",new a1.BufferAttribute(V,2)),D.computeBoundingSphere(),D.computeBoundingBox();let E=new a1.Mesh(D,J);return E.layers.enable(2),E}function j4($){let J=0;return $.traverse((Q)=>{if(Q.isMesh){let N=Q.geometry;J+=(N.index?N.index.count:N.attributes.position.count)/3}}),J}function d8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let Q=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let N of Q){for(let W of Object.keys(N.uniforms||{}))if(W==="map"&&N.uniforms.map.value)N.uniforms.map.value.dispose();N.dispose()}})}function n6($,J,Q,N,W=()=>{}){let X=0,B=120,V=()=>{if(!X)X=setTimeout(()=>{X=0,W()},B)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let M=new a1.Group;M.name="landmarks",$.add(M);let D=new a1.Frustum,E=new a1.Matrix4,K=[];for(let Y of X3){if(!Y.load)continue;let O=J.find((f1)=>f1.campus===Y.campus);if(!O)continue;let f=Y.replaces.map((f1)=>O.models.find((B2)=>B2.id===f1)).filter(Boolean);if(Y.replaces.length&&!f.length)continue;let V1=Y.clip&&O.models.find((f1)=>f1.id===Y.clip.model);if(Y.clip&&!V1)continue;if(V1&&!f.length)f.push(V1);let $1=(f1)=>O.models.find((B2)=>B2.id===f1.base)?.bounds[1]??Q(...f1.at),P1=new a1.Box3;if(f.length&&!Y.at)for(let f1 of f)P1.expandByPoint(new a1.Vector3(...f1.bounds.slice(0,3))),P1.expandByPoint(new a1.Vector3(...f1.bounds.slice(3)));else{let[f1,B2]=Y.at,l1=Q(f1,B2),T1=Y.radius;P1.set(new a1.Vector3(f1-T1,l1-1,B2-T1),new a1.Vector3(f1+T1,l1+T1*1.5,B2+T1))}let l=f[0],c=l?{origin:l.origin,bounds:l.bounds,ground:l.bounds[1],center:{x:(l.bounds[0]+l.bounds[3])/2,z:(l.bounds[2]+l.bounds[5])/2},size:{x:l.bounds[3]-l.bounds[0],y:l.bounds[4]-l.bounds[1],z:l.bounds[5]-l.bounds[2]}}:{origin:[Y.at[0],$1(Y),Y.at[1]],bounds:P1.min.toArray().concat(P1.max.toArray()),ground:$1(Y),center:{x:Y.at[0],z:Y.at[1]},size:{x:Y.radius*2,y:Y.radius*1.5,z:Y.radius*2}};K.push({spec:Y,region:O,anchor:c,box:P1,size:P1.getSize(new a1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:K.length,baked:null})}let _=Math.max(1,K.length),H=new Uint8Array(_).fill(255),G=new a1.DataTexture(H,_,1,a1.RedFormat,a1.UnsignedByteType);G.needsUpdate=!0;let q=m6({batch:!0,flat:!0,side:a1.DoubleSide,snow:0.8,wet:0.4,hidden:G,hiddenCount:_}),A=new Map,S=new a1.Mesh(new a1.BufferGeometry().setAttribute("position",new a1.Float32BufferAttribute(new Float32Array(9),3)),q);M.add(S);let U=!1;function F(Y,O){return T(Y,O?1:0)}function T(Y,O){return P(Y,O>=1?255:Math.round(Math.max(0,O)*127))}function C(Y,O){return P(Y,O<=0?255:O>=1?0:128+Math.round(O*126))}function P(Y,O){if(H[Y.slot]===O)return!1;return H[Y.slot]=O,G.needsUpdate=!0,!0}function k(){for(let Y of K)if(Y.target==="far"&&Y.shown!=="far"&&(Y.shown!==null||!Y.hidden)&&N1(Y))a(Y,"far")}let d=260,g=new Set,e=0,N1=(Y)=>{let O=A.get(Y.spec.campus);return Boolean(Y.baked&&O?.mesh&&!O.dirty&&O.mesh.parent)};function X1(Y){let O=g.delete(Y);Y.fade=null;let f=Y.built.get("prev");if(f&&Y.shown!=="prev")Y.built.delete("prev"),M.remove(f),d8(f),O=!0;for(let[V1,$1]of Y.built){let P1=V1===Y.shown,l=$1.userData.fade?.value;if($1.visible!==P1||l&&(l.x!==0||l.y!==1))O=!0;$1.visible=P1,l?.set(0,1)}return F(Y,Y.shown!=="far")||O}function m(Y){e=0;for(let O of g){let f=O.fade,V1=Math.min(1,q3(f,Y,f.duration)/f.duration);if(V1>=1){w(O);continue}if(f.voxels){let P1=f.voxels!=="near";for(let[l,c]of O.built)if(c.visible=l===f.to,l===f.to)c.userData.fade?.value.set(...P1?[0,V1]:[1-V1,1]);if(f.to!=="far")F(O,!0);else if(P1)C(O,V1);else T(O,1-V1);continue}let $1=f.to==="far"?1-V1:V1;for(let[P1,l]of O.built){let c=P1===f.to?!0:P1===f.from?!1:null;if(l.visible=c!==null,c!==null)l.userData.fade?.value.set(...c===(f.to!=="far")?[0,$1]:[$1,1])}if(f.to==="far"||f.from==="far")T(O,$1);else F(O,!0)}if(N(),g.size)e=requestAnimationFrame(m)}function w(Y){let O=Y.fade;if(X1(Y),Y.clipAfter)Y.clipAfter=!1,b1(Y);if(O.voxels||O.from!=="far"&&O.from!==null)V()}function b(Y,O){if(Y.fade=O,M3()){w(Y),N();return}if(g.add(Y),!e)e=requestAnimationFrame(m)}function a(Y,O){if(Y.fade?.to===O)return;if(Y.ahead===O)Y.ahead=void 0,u.delete(Y);let f=Y.fade?Y.fade.to:Y.shown;if(f===null&&Y.hidden&&H[Y.slot]===0&&N1(Y))f="far";let V1=Y.fade?X1(Y):!1,$1=O==="far"?N1(Y):Y.built.has(O),P1=f!==null&&(f==="far"?N1(Y):Y.built.has(f));if(O==="far"&&!$1&&P1){if(V1)N();return}if(O==="far"&&!$1&&f===null&&!Y.hidden){if(V1)N();return}if(f===null&&$1&&r(Y,O))return;if(K2(Y),Y.shown=O,K2(Y),$1)b1(Y);if(f===O||!$1||!P1){if(X1(Y)||V1)N();return}if(b(Y,{from:f,to:O,start:performance.now(),duration:d}),O!=="far")V()}function r(Y,O){if(Y.hidden&&(Y.spec.replaces.length||Y.spec.clip))return!1;let f=Y.region.architecture,V1=new Set(Y.spec.replaces.map((l)=>f.level(l))),$1=!Y.spec.replaces.length||Y.spec.clip?"none":V1.size===1?[...V1][0]:null;if(!$1){if(Y.voxelTries=(Y.voxelTries||0)+1,Y.voxelTries>4)return!1;for(let l of Y.spec.replaces)if(f.level(l)==="near")f.yieldTo(l);return clearTimeout(Y.voxelTimer),Y.voxelTimer=setTimeout(()=>{if(Y.shown===null&&Y.target===O&&!Y.fade)a(Y,O)},d+80),!0}Y.voxelTries=0;let P1=d;if(Y.spec.clip)Y.clipAfter=!0;else{for(let l of Y.spec.replaces)f.replace(l,!0,P1);Y.hidden=!0}return Y.shown=O,K2(Y),V(),b(Y,{from:null,to:O,start:performance.now(),duration:P1,voxels:$1}),!0}function D1(){U=!1;for(let[Y,O]of A){if(!O.dirty)continue;O.dirty=!1;let f=K.filter((l1)=>l1.spec.campus===Y&&l1.baked),V1=f.reduce((l1,T1)=>l1+T1.baked.pos.length/3,0),$1=new Float32Array(V1*3),P1=new Uint8Array(V1*4),l=new Float32Array(V1),c=0;for(let l1 of f){let T1=l1.baked.pos.length/3;$1.set(l1.baked.pos,c*3),P1.set(l1.baked.paint,c*4),l.fill(l1.slot,c,c+T1),c+=T1}let f1=new a1.BufferGeometry;f1.setAttribute("position",new a1.BufferAttribute($1,3)),f1.setAttribute("paint",new a1.BufferAttribute(P1,4,!0)),f1.setAttribute("slot",new a1.BufferAttribute(l,1));let B2=new a1.Box3;for(let l1 of f)B2.union(l1.baked.box);if(f1.boundingBox=B2,f1.boundingSphere=B2.isEmpty()?new a1.Sphere:B2.getBoundingSphere(new a1.Sphere),O.mesh)O.mesh.geometry.dispose(),O.mesh.geometry=f1;else{O.mesh=new a1.Mesh(f1,q),O.mesh.renderOrder=t8,O.mesh.layers.enable(2),O.mesh.userData.batch=Y,O.mesh.frustumCulled=!0;let l1=O.mesh;a8(l1,()=>{if(S.parent)M.remove(S),S.geometry.dispose();M.add(l1),j1(),k(),V(),N()})}}j1(),k(),V(),N()}let I1=()=>!0;function K1(Y,O=()=>!1){I1=O;for(let f of K){let V1=Y.get(f.spec.id);if(!V1||f.baked)continue;let{box:$1}=V1;f.baked={pos:V1.pos,paint:V1.paint,box:V1.pos.length?new a1.Box3(new a1.Vector3(...$1.slice(0,3)),new a1.Vector3(...$1.slice(3))):new a1.Box3,get textureSize(){return u2().textureSize}},f.adopted=!0;let P1=A.get(f.spec.campus)||{mesh:null,dirty:!1};P1.dirty=!0,A.set(f.spec.campus,P1)}D1()}function j1(){for(let Y of K){if(!Y.adopted||!N1(Y))continue;if(Y.adopted=!1,Y.shown!==null||Y.fade)continue;if(k1&&I1()&&D.intersectsBox(Y.box)){Y.target="far",a(Y,"far");continue}Y.shown=Y.target="far",X1(Y),b1(Y)}}function p(Y,O){let f=R4(O);return f.box=f6(f.pos),f.textureSize=u2().textureSize,d8(O),f}function Y1(Y,O){Y.baked=O?p(Y,O):Y.prebaked,Y.prebaked=null;let f=A.get(Y.spec.campus)||{mesh:null,dirty:!1};if(A.set(Y.spec.campus,f),f.dirty=!0,!U)U=!0,setTimeout(D1,120)}function x1(Y,O,f=!1){let $1=u2().textureSize,P1=[];return P1.fade={value:new a1.Vector2(0,1)},{THREE:a1,detail:O,budget:l0[O],anchor:Y.anchor,ground:Q,textureSize:$1,paints:P1,material:(l)=>m6({fade:P1.fade,ground:Y.anchor.ground,planSide:Math.min(Y.anchor.size.x,Y.anchor.size.z),...Y.spec.floodlit?{flood:{strength:Y.spec.floodlit,base:Y.anchor.ground,reach:Y.spec.floodReach}}:{},...l}),merge:S4,dispose:d8,canvas(l,c,f1){let B2=Math.min(1,$1/Math.max(l,c)),l1=document.createElement("canvas");l1.width=Math.max(1,Math.round(l*B2)),l1.height=Math.max(1,Math.round(c*B2));let T1=l1.getContext("2d",{willReadFrequently:!0});T1.scale(B2,B2);for(let L of[f1].flat())P1.push({c:T1,draw:L,args:[l,c]});let b2=new a1.CanvasTexture(l1);return P1.textures=[...P1.textures||[],b2],b2.flipY=!1,b2.anisotropy=4,b2.wrapS=b2.wrapT=a1.RepeatWrapping,b2}}}let _1=null;function c1(Y,O,f=!1){let V1=f?"far":O,$1=u2().textureSize,P1=Y.prebuilt.get(V1);if(P1){if(Y.prebuilt.delete(V1),P1.textureSize===$1)return P1.object;d8(P1.object)}if(_1)return null;try{let l=x1(Y,O,f),c=Y.module.build(l);if(Y.module.footing!==!1)p6(c,Q,Y.anchor.ground);c.userData.fade=l.paints.fade;let f1=j4(c);if(f1>l0[O])console.warn("Landmark",Y.spec.id,"detail",O,"uses",f1,"triangles (budget",l0[O]+")");let B2=[...l.paints];if(f)for(let l1 of l.paints.textures||[])B2.push(()=>d6(l1));if(!B2.length)return c;return _1={entry:Y,key:V1,object:c,steps:B2,textures:l.paints.textures||[],textureSize:$1,bake:f},null}catch(l){return console.error("Landmark",Y.spec.id,l),Y.failed=Date.now()+60000,null}}function N2(Y=8){let O=_1,f=performance.now(),V1=f+Y;try{do{if(O.ops){if(O.at=y6(O.ops.c,O.ops.list,O.at,V1),O.at<O.ops.list.length)break;O.ops=null;continue}if(performance.now()>Math.max(f+3,V1-5))break;let $1=O.steps.shift();if(typeof $1==="function"){$1();continue}let P1=b6($1.c,$1.draw,$1.args);if(P1)O.ops={c:$1.c,list:P1},O.at=0;else $1.draw($1.c,...$1.args)}while((O.steps.length||O.ops)&&performance.now()<V1)}catch($1){return console.error("Landmark",O.entry.spec.id,$1),O.entry.failed=Date.now()+60000,_1=null,d8(O.object),!0}if(O.steps.length||O.ops)return!1;for(let $1 of O.textures)$1.needsUpdate=!0;return _1=null,O.entry.prebuilt.set(O.key,{object:O.object,textureSize:O.textureSize}),!0}let r1=(Y)=>Y.prebaked?.textureSize===u2().textureSize,i=(Y,O,f)=>{let V1=u2().textureSize;if(f)return Y.baked?.textureSize===V1;return(Y.pending.get(O)||Y.built.get(O))?.userData.textureSize===V1};function W2(Y,O,f){let V1=f?"far":O;if(Y.target=V1,Y.shown===V1&&i(Y,O,f))return;if(f){if(!i(Y,0,!0))if(r1(Y))Y1(Y,null);else{let $1=c1(Y,0,!0);if(!$1)return;Y1(Y,$1)}a(Y,"far")}else if(!i(Y,O,!1)){let $1=c1(Y,O);if(!$1)return;if(L2(Y,O,$1),Y.shown===null&&!Y.baked)return;if(Y.shown===null)a(Y,"far")}else if(Y.built.has(O))a(Y,O);b1(Y)}function L2(Y,O,f,V1=!1){f.userData.textureSize=u2().textureSize,f.name=Y.spec.id,f.traverse(($1)=>{if($1.isMesh){if(!$1.userData.noShadow)$1.layers.enable(2);if($1.userData.landmark=Y,!$1.material.transparent)$1.renderOrder=t8}}),Y.pending.set(O,f),a8(f,()=>{if(Y.pending.get(O)!==f){d8(f);return}Y.pending.delete(O);let $1=Y.built.get(O);if($1&&Y.target!==O&&(Y.shown===O||Y.fade?.from===O||Y.fade?.to===O)){d8(f);return}if($1){if(Y.fade)X1(Y);if(Y.shown===O&&Y.target===O){let P1=Y.built.get("prev");if(P1)M.remove(P1),d8(P1);Y.built.set("prev",$1),Y.shown="prev"}else M.remove($1),d8($1)}if(Y.built.set(O,f),f.visible=!1,M.add(f),V1&&Y.target!==O){Y.ahead=O,u.add(Y);return}if(Y.target===O){if($1&&Y.shown===O)Y.shown=null;a(Y,O),b1(Y)}V(),N()})}function b1(Y){if(Y.hidden||Y.shown===null||Y.clipAfter)return;Y.hidden=!0;for(let O of Y.spec.replaces)Y.region.architecture.replace(O,!0);if(Y.spec.clip){let O=Y.anchor.ground;Y.clipBoxes??=Y.spec.clip.boxes.map(([f,V1,$1,P1,l,c])=>[f,V1+O,$1,P1,l+O,c]),Y.region.architecture.clip(Y.spec.clip.model,Y.clipBoxes,!0)}V()}let m1=new Map,X2=0,I2=!1,t=0,g1=250,L1=new a1.Matrix4,M1=0,G1=()=>I2&&performance.now()-t<g1,Z1=globalThis.requestIdleCallback?(Y)=>requestIdleCallback(Y,{timeout:250}):(Y)=>setTimeout(Y,30);function W1(Y){if(X2=0,_1){let f=!G1()&&Y?.timeRemaining?Math.min(40,Math.max(8,Y.timeRemaining())):8;if(N2(f)){if(k1)_2(...k1)}if(!X2&&(_1||m1.size||!A1))X2=Z1(W1);return}let O=null;for(let[f,V1]of m1)if(!O||V1.priority>O[1].priority)O=[f,V1];if(!O){if(G1()){X2=setTimeout(W1,Math.max(40,g1-(performance.now()-t)));return}if(r2())X2=Z1(W1);return}if(G1()&&!O[0].prebuilt.has(O[1].far?"far":O[1].detail)&&!i(O[0],O[1].detail,O[1].far)&&!(O[1].far&&r1(O[0]))){X2=setTimeout(W1,Math.max(40,g1-(performance.now()-t)));return}if(m1.delete(O[0]),W2(O[0],O[1].detail,O[1].far),m1.size||_1||!A1)X2=Z1(W1)}let u=new Set,A1=!1,o1=!1,d1=new a1.Ray,t1=new a1.Vector3,Z2=!1;function K2(Y){let O=Y.built.get(Y.shown)?.userData;if(!O)return;if(O.used=performance.now(),O.gpu)return;if(O.gpu=!0,!Z2)Z2=!0,queueMicrotask(k2)}function k2(){Z2=!1;let Y=[];for(let O of K)for(let[f,V1]of O.built){let $1=V1.userData;if($1.gpu)Y.push({object:V1,bytes:$1.bytes??=d0(V1),used:$1.used,keep:V1.visible||O.shown===f||Boolean(O.fade)})}for(let{object:O}of u6(Y,u2().landmarkMemory*1e6))h6(O),O.userData.gpu=!1}function r2(){if(A1||!k1||_1)return!1;let Y=u2(),O=Y.textureSize,f=Y.landmarkAhead??0,V1=Math.min(Y.landmarkDetail,1),$1=k1[0];d1.origin.setFromMatrixPosition($1.matrixWorld),$1.getWorldDirection(d1.direction);let P1=K.filter((T1)=>!(Date.now()<T1.failed)&&!T1.loading).map((T1)=>[Math.sqrt(d1.distanceSqToPoint(T1.box.getCenter(t1))),T1]),l=P1.sort((T1,b2)=>T1[0]-b2[0]).map((T1)=>T1[1]),c=P1.map(([T1,b2])=>[T1/Math.max(b2.size,1),b2]).sort((T1,b2)=>T1[0]-b2[0]).slice(0,f).map((T1)=>T1[1]);if(u.size>f){let T1=null,b2=-1;for(let L of u){let R=L.ahead;if(c.includes(L)||L.target===R||L.shown===R||L.fade?.to===R||L.fade?.from===R)continue;let v=d1.distanceSqToPoint(L.box.getCenter(t1));if(v>b2)b2=v,T1=L}if(T1){let L=T1.built.get(T1.ahead);if(L)M.remove(L),d8(L),T1.built.delete(T1.ahead);T1.ahead=void 0,u.delete(T1)}}let f1=l.find((T1)=>T1.baked?.textureSize!==O&&T1.prebaked?.textureSize!==O),B2=c.find((T1)=>!T1.built.has(V1)&&!T1.pending.has(V1));o1=!o1;let l1=B2&&(o1||!f1)?B2:f1;if(l1){if(!l1.module)return l1.loading=!0,l1.spec.load().then((T1)=>{if(l1.module=T1.default,l1.loading=!1,!X2)X2=Z1(W1)}).catch((T1)=>{l1.loading=!1,l1.failed=Date.now()+30000,console.warn("Landmark module",l1.spec.id,T1)}),!0;if(l1===f1){let T1=c1(l1,0,!0);if(T1)l1.prebaked=p(l1,T1)}else{let T1=c1(l1,V1);if(T1)L2(l1,V1,T1,!0)}return!0}return A1=!0,!1}function p2(Y,O,f,V1){if(i(Y,O,f)||f&&r1(Y)){m1.delete(Y),W2(Y,O,f);return}if(Y.shown===null&&Y.hidden&&!Y.fade){let $1=[...Y.built.keys()].filter((l)=>l!=="prev").sort((l,c)=>Math.abs(l-O)-Math.abs(c-O)),P1=f&&N1(Y)?"far":$1.length?$1[0]:N1(Y)?"far":null;if(P1!==null)Y.target=P1,a(Y,P1)}if(m1.set(Y,{detail:O,far:f,priority:V1}),!X2)X2=Z1(W1)}function Q2(Y){if(Y.shown===null)return;K2(Y),Y.target=null;let O=g.delete(Y);Y.fade=null;for(let f of Y.built.values())O||=f.visible,f.visible=!1,f.userData.fade?.value.set(0,1);if(Y.baked)O=F(Y,!1)||O;if(Y.shown=null,O)N()}let Y2=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),k1=null;function _2(Y,O,f){if(k1=[Y,O,f],!L1.equals(Y.matrixWorld)||Y.zoom!==M1)L1.copy(Y.matrixWorld),M1=Y.zoom,t=performance.now(),A1=!1;E.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),D.setFromProjectionMatrix(E);let V1=u2();for(let $1 of K){if(!D.intersectsBox($1.box)){m1.delete($1),Q2($1);continue}let P1=$1.size*O.clientHeight/f,l=$1.target??$1.shown,c=l!==null&&l!=="far",f1=Y2||P1<=(c?138.5:140),B2=Math.min(V1.landmarkDetail,P1>(l===2?515:520)?2:P1>(c?138.5:140)?1:0);if($1.module||f1&&$1.baked){p2($1,B2,f1,P1);continue}if($1.loading||Date.now()<$1.failed)continue;$1.loading=!0,$1.spec.load().then((l1)=>{if($1.module=l1.default,$1.loading=!1,k1)_2(...k1)}).catch((l1)=>{$1.loading=!1,$1.failed=Date.now()+30000,console.warn("Landmark module",$1.spec.id,l1)})}if(!X2&&!A1)X2=Z1(W1)}D8(()=>{let Y=u2();A1=!1;for(let O of K){for(let[f,V1]of O.built)if(f>Y.landmarkDetail){if(M.remove(V1),d8(V1),O.built.delete(f),O.shown===f)O.shown=null}for(let f of O.pending.keys())if(f>Y.landmarkDetail)O.pending.delete(f)}if(k1)_2(...k1)});let H2=new WeakMap;return{update:_2,adopt:K1,looks(){let Y=K.map((O)=>[O.spec.id,O.baked||O.prebaked]);return Y.every((O)=>O[1])?Y.map(([O,{pos:f,paint:V1}])=>({id:O,pos:f,paint:V1})):null},motion(Y){if(I2=Y,!Y&&!X2&&(m1.size||_1||!A1))X2=Z1(W1)},bakes(){let Y=0,O=new Set,f=[];for(let P1 of u){let l=Y;P1.built.get(P1.ahead)?.traverse((c)=>{if(!c.isMesh)return;if(!O.has(c.geometry)){O.add(c.geometry);for(let B2 of Object.values(c.geometry.attributes))Y+=B2.array.byteLength;Y+=c.geometry.index?.array.byteLength||0}let f1=c.material.uniforms?.map?.value;if(f1?.image&&!O.has(f1))O.add(f1),Y+=f1.image.width*f1.image.height*4}),f.push(P1.spec.id+":"+((Y-l)/1e6).toFixed(1))}let V1=0,$1=0;for(let P1 of K)for(let l of P1.built.values())if(l.userData.gpu)V1++,$1+=(l.userData.bytes??=d0(l))/1e6;return{done:A1,kept:V1,keptMB:Math.round($1),ahead:u.size,aheadMB:+(Y/1e6).toFixed(1),list:f.join(" "),prebaked:K.filter((P1)=>P1.prebaked).length,baked:K.filter((P1)=>P1.baked).length,total:K.length,queued:m1.size,painting:Boolean(_1)}},state(){let Y=k1;if(!Y)return[];return K.filter((O)=>D.intersectsBox(O.box)).map((O)=>({id:O.spec.id,shown:O.shown,pixels:Math.round(O.size*Y[1].clientHeight/Y[2]),queued:m1.has(O),built:[...O.built.keys()],painting:_1?.entry===O,hidden:O.hidden,batch:H[O.slot],fade:O.fade&&[O.fade.from,O.fade.to,O.fade.voxels||""].join(">"),levels:O.spec.replaces.map((f)=>O.region.architecture.level?.(f)).join(","),target:O.target,prebaked:Boolean(O.prebaked)}))},top(Y){let O=K.find((V1)=>V1.spec.place===Y||V1.spec.replaces.includes(Y)||V1.spec.clip?.model===Y),f=O&&[...O.built.values()].find((V1)=>V1.visible);if(!f)return null;if(!H2.has(f))H2.set(f,new a1.Box3().setFromObject(f).max.y);return H2.get(f)},pick(Y){let O=Y.intersectObjects(M.children.filter((f)=>f.visible),!0);for(let f of O){let V1=f.object.userData.landmark;if(f.object.userData.batch){if(V1=K[f.object.geometry.attributes.slot.getX(f.face.a)],!V1||H[V1.slot])continue}if(!V1)continue;let $1=V1.spec.place||V1.spec.replaces[0]||V1.spec.clip?.model;if($1)return{id:$1,distance:f.distance}}},group:M}}import*as D2 from"three";var o6=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1204.5,-844],[1208.2,-705.8],[1209.8,-488.2],[1210,-850],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1237.5,-845],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var o0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],v3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],i6=800,V0=t8+0.25,s6=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),k8={...z1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},H0=1.3,r6=Math.log(1.15),i0=`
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
}`,s0=`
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
}`;async function k4($){let J=await o2("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function w4($,J,Q){let N=J.templates[Q],X=N.vertexCount,B=N.vertexOffset*16,V=new DataView($),M=new Float32Array(X*3),D=new Int8Array(X*3),E=new Uint16Array(X*2),K=new Uint8Array(X),_=new Uint8Array(X),H=new Uint8Array(X);for(let q=0;q<X;q++){let A=B+q*16;for(let S=0;S<3;S++)M[3*q+S]=V.getInt16(A+2*S,!0)/64,D[3*q+S]=V.getInt8(A+6+S);K[q]=V.getUint8(A+9),E[2*q]=V.getUint16(A+10,!0),E[2*q+1]=V.getUint16(A+12,!0),_[q]=V.getUint8(A+14),H[q]=V.getUint8(A+15)}let G=new D2.BufferGeometry;return G.setAttribute("position",new D2.BufferAttribute(M,3)),G.setAttribute("normal",new D2.BufferAttribute(D,3,!0)),G.setAttribute("uv",new D2.BufferAttribute(E,2,!0)),G.setAttribute("kind",new D2.BufferAttribute(K,1)),G.setAttribute("drop",new D2.BufferAttribute(_,1)),G.setAttribute("ao",new D2.BufferAttribute(H,1)),G.setIndex(new D2.BufferAttribute(new Uint16Array($,J.vertexBytes+N.indexOffset*2,N.indexCount),1)),G}function v4($){let J=$.attributes.kind.array,Q=$.attributes.position.array,N=$.index.array,W=[],X=[];for(let H=0;H<J.length;H++)if(J[H]===2)X.push(H);for(let H=0;H<N.length;H+=3)if(J[N[H]]===4)W.push(N[H],N[H+1],N[H+2]);if(X.length<8)return null;let B=0,V=0,M=X[0],D=X[0];for(let H of X){if(B+=Q[H*3],V+=Q[H*3+2],Q[H*3+1]>Q[M*3+1])M=H;if(Q[H*3+1]<Q[D*3+1])D=H}B/=X.length,V/=X.length;let E=[,,,,,,].fill(-1),K=[,,,,,,].fill(-1);for(let H of X){if(H===M||H===D)continue;let G=Q[H*3]-B,q=Q[H*3+2]-V,A=G*G+q*q,S=Math.floor((Math.atan2(q,G)/Math.PI+1)*3)%6;if(A>K[S])K[S]=A,E[S]=H}let _=E.filter((H)=>H>=0);if(_.length<3)return null;for(let H=0;H<_.length;H++){let G=_[H],q=_[(H+1)%_.length];W.push(M,G,q,D,q,G)}return W}function x4($,J,Q){let X=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],B=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],V=[150,170,230,230,170,150],M=[0.5,0.75,0.5,0.6666666666666666],D=[],E=[],K=[],_=[],H=[],G=[],q=[],A=[];for(let F of $){let T=0,C=Math.abs(Math.sin(F[0][0]*12.9898+F[0][1]*78.233)*43758.5453)%1;for(let P=0;P<F.length;P++){let[k,d]=F[P],[g,e]=F[Math.max(0,P-1)],[N1,X1]=F[Math.min(F.length-1,P+1)],m=N1-g,w=X1-e,b=Math.hypot(m,w)||1;if(m/=b,w/=b,P)T+=Math.hypot(k-g,d-e);let a=w,r=-m,D1=J(k,d),I1=M[0]+(M[1]-M[0])*Math.abs(T/4%2-1),K1=D.length/3;if(X.forEach(([j1,p],Y1)=>{D.push(k+a*j1,D1+p,d+r*j1),E.push(Math.round(a*B[Y1][0]*127),Math.round(B[Y1][1]*127),Math.round(r*B[Y1][0]*127)),K.push(Math.round(I1*65535),Math.round((M[2]+(M[3]-M[2])*Y1/5)*65535)),_.push(2),H.push(0),G.push(V[Y1]),q.push(6,C,1)}),P)for(let j1=0;j1<5;j1++){let p=K1-6+j1,Y1=K1+j1;A.push(p,Y1,p+1,p+1,Y1,Y1+1)}}}let S=new D2.BufferGeometry;S.setAttribute("position",new D2.BufferAttribute(new Float32Array(D),3)),S.setAttribute("normal",new D2.BufferAttribute(new Int8Array(E),3,!0)),S.setAttribute("uv",new D2.BufferAttribute(new Uint16Array(K),2,!0)),S.setAttribute("kind",new D2.BufferAttribute(new Uint8Array(_),1)),S.setAttribute("drop",new D2.BufferAttribute(new Uint8Array(H),1)),S.setAttribute("ao",new D2.BufferAttribute(new Uint8Array(G),1)),S.setAttribute("treeInfo",new D2.BufferAttribute(new Float32Array(q),3)),S.setIndex(new D2.BufferAttribute(new Uint32Array(A),1)),S.computeBoundingSphere();let U=new D2.Mesh(S,Q);return U.renderOrder=V0,U.layers.enable(3),U}function r0($,J,Q,N,W,X,B=new Set,V=[]){let M=new D2.Group;$.add(M);let D=new Set(o6.map(([Z1,W1])=>Z1+","+W1)),E=(Z1)=>c6.some(([W1,u,A1])=>(Z1[1]-W1)**2+(Z1[2]-u)**2<A1*A1),K=[],_=[];J.forEach((Z1,W1)=>{if(!D.has(Z1[1]+","+Z1[2])&&!E(Z1)&&!B.has(Z1))K.push(Z1),_.push(Number(W[W1])||0)});let H=new Uint8Array(K.length),G=new Uint8Array(K.length),q=new D2.ShaderMaterial({uniforms:k8,vertexShader:i0,fragmentShader:s0,side:D2.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:D2.EqualDepth,depthWrite:!1}),A=new D2.ShaderMaterial({uniforms:k8,vertexShader:i0,fragmentShader:s0,side:D2.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),S=new D2.ShaderMaterial({uniforms:k8,vertexShader:i0,fragmentShader:s0,side:D2.DoubleSide}),U=new D2.Object3D,F=new Map,T=new Map,C=!1,P,k=v3[u2().treeDetail]||v3[2],d=[],g=!1,e=null,N1=0,X1=null,m=!1,w=()=>!u2().treeDetail;k8.treeClumps.value=w()?0:1;let b=new Set,a=0,r=0,D1=0,I1=0,K1=new Map,j1=new Float32Array(K.length),p=(Z1)=>Math.abs(Math.round(Z1[1]*7+Z1[2]*13))%2,Y1=(Z1)=>Math.abs(Math.sin(Z1[1]*12.9898+Z1[2]*78.233)*43758.5453)%1,x1=(Z1)=>{let[,W1,u,A1]=Z1;return U.position.set(W1,N(W1,u),u),U.rotation.set(0,Math.abs(W1*19+u*37)%6.28,0),U.scale.setScalar(A1),U.updateMatrix(),U.matrix};function _1(Z1){let W1=_[Z1];return W1===1?5:W1===2?7:W1===3?4:W1===4?2:W1===5?9:0}let c1=g8.then(()=>Promise.all([k4("trees-species.bin.gz"),o2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((Z1)=>Z1.ok?Z1.json():null).catch(()=>null),j8(()=>M8("art/3d/tree-atlas.webp")),r8()])).then((Z1)=>V3(()=>Z1)).then(([Z1,W1,u,A1])=>{A1.flipY=!1,A1.anisotropy=4,A1.generateMipmaps=!0,A1.minFilter=D2.LinearMipmapLinearFilter,k8.treeAtlas.value=A1,k8.treeBark.value=W1.barkCells.map((Q2)=>new D2.Vector4(...Q2));let o1=new Map;J.forEach((Q2,Y2)=>o1.set(Q2,Y2)),K.forEach((Q2,Y2)=>{let k1=u?.species?.[o1.get(Q2)];H[Y2]=k1===void 0?_1(Y2):parseInt(k1,36),G[Y2]=u?.paint?.[o1.get(Q2)]==="1"?16:0;let _2=u?.scale?.[o1.get(Q2)];if(_2)K[Y2]=[Q2[0],Q2[1],Q2[2],_2]});let d1=K.map((Q2)=>Q2[3]).sort((Q2,Y2)=>Q2-Y2),t1=d1[d1.length>>1]||1;K.forEach((Q2,Y2)=>{let k1=Math.abs(Math.sin(Q2[1]*39.3468+Q2[2]*11.135)*24634.6345)%1;j1[Y2]=Math.min(1.1,Math.max(0.93,Math.sqrt(Q2[3]/t1)))*(0.97+0.15*k1)});let Z2=new Map,K2=(Q2)=>{if(!Z2.has(Q2))Z2.set(Q2,w4(Z1,W1,Q2));return Z2.get(Q2)},k2=(Q2,Y2)=>{let k1=0,_2=0,H2=0,Y=Q2.map((x)=>{let h=K2(o0[H[x]]+(Y2?"-farlow-":"-far-")+p(K[x]));return k1+=h.attributes.position.count,_2+=h.index.count,h.userData.coarse??=v4(h)||Array.from(h.index.array),H2+=h.userData.coarse.length,h}),O=new Float32Array(k1*3),f=new Int8Array(k1*3),V1=new Uint16Array(k1*2),$1=new Uint8Array(k1),P1=new Uint8Array(k1),l=new Uint8Array(k1),c=new Float32Array(k1*3),f1=new Uint32Array(_2),B2=new Uint32Array(H2),l1=new Map,T1=0,b2=0,L=0;Q2.forEach((x,h)=>{let H1=Y[h],q1=H1.attributes.position.count,s=x1(K[x]).elements,B1=H1.attributes.position.array,S1=H1.attributes.normal.array,i1=H[x],s1=Y1(K[x]);for(let C1=0,p1=3*T1;C1<q1;C1++,p1+=3){let E1=B1[3*C1],J2=B1[3*C1+1],E2=B1[3*C1+2];O[p1]=s[0]*E1+s[4]*J2+s[8]*E2+s[12],O[p1+1]=s[1]*E1+s[5]*J2+s[9]*E2+s[13],O[p1+2]=s[2]*E1+s[6]*J2+s[10]*E2+s[14];let A2=S1[3*C1],P2=S1[3*C1+1],w2=S1[3*C1+2],O2=s[0]*A2+s[4]*P2+s[8]*w2,S2=s[1]*A2+s[5]*P2+s[9]*w2,U2=s[2]*A2+s[6]*P2+s[10]*w2,t2=127/(Math.hypot(O2,S2,U2)||1);f[p1]=Math.round(O2*t2),f[p1+1]=Math.round(S2*t2),f[p1+2]=Math.round(U2*t2),c[p1]=i1,c[p1+1]=s1,c[p1+2]=1}V1.set(H1.attributes.uv.array,T1*2),$1.set(H1.attributes.kind.array,T1),P1.set(H1.attributes.drop.array,T1),l.set(H1.attributes.ao.array,T1);for(let C1=0;C1<H1.index.count;C1++)f1[b2+C1]=H1.index.array[C1]+T1;for(let C1 of H1.userData.coarse)B2[L++]=C1+T1;l1.set(x,{start:T1,count:q1,template:H1}),T1+=q1,b2+=H1.index.count});let R=new D2.BufferGeometry;R.setAttribute("position",new D2.BufferAttribute(O,3)),R.setAttribute("normal",new D2.BufferAttribute(f,3,!0)),R.setAttribute("uv",new D2.BufferAttribute(V1,2,!0)),R.setAttribute("kind",new D2.BufferAttribute($1,1)),R.setAttribute("drop",new D2.BufferAttribute(P1,1)),R.setAttribute("ao",new D2.BufferAttribute(l,1)),R.setAttribute("treeInfo",new D2.BufferAttribute(c,3)),R.setIndex(new D2.BufferAttribute(f1,1));let v=new D2.Mesh(R,S);v.renderOrder=V0,v.layers.enable(3),v.userData.full=R.index,v.userData.coarse=new D2.BufferAttribute(B2,1),R.computeBoundingSphere();for(let x of l1.values())x.mesh=v;return{mesh:v,refs:l1}},r2=()=>{let Q2=new Map;return K.forEach((Y2,k1)=>{let _2=[Math.floor(Y2[1]/i6),Math.floor(Y2[2]/i6)].join("/");if(!Q2.has(_2))Q2.set(_2,[]);Q2.get(_2).push(k1)}),[...Q2.values()]},p2=(Q2,Y2)=>{for(let k1 of d)M.remove(k1),k1.geometry.dispose();d=[],F.clear(),g=Y2,e=null;for(let{mesh:k1,refs:_2}of Q2){if(m)k1.geometry.setIndex(k1.userData.coarse);M.add(k1),d.push(k1);for(let[H2,Y]of _2)F.set(H2,Y)}for(let k1 of i)N2(k1,!1);for(let k1 of b)if(K1.has(k1))X2(k1,K1.get(k1));else N2(k1,!1)};if(X1=(Q2,Y2=!1)=>{let k1=++N1,_2=r2();if(!Y2){p2(_2.map((O)=>k2(O,Q2)),Q2);return}let H2=[];e=Q2;let Y=()=>{if(k1!==N1){for(let O of H2)O.mesh.geometry.dispose();return}if(H2.push(k2(_2[H2.length],Q2)),H2.length<_2.length){s6(Y);return}p2(H2,Q2),Q()};s6(Y)},X1(w()),V.length)M.add(x4(V,N,S));for(let Q2 of o0)for(let Y2 of[0,1]){let k1=Q2+"-near-"+Y2,_2=K2(k1).clone();_2.setAttribute("treeInfo",new D2.InstancedBufferAttribute(new Float32Array(Math.max(3*v3[2].count,k.count)*3),3));let H2=new D2.InstancedMesh(_2,q,Math.max(3*v3[2].count,k.count));H2.renderOrder=V0,H2.layers.enable(3),H2.count=0,H2.frustumCulled=!1;let Y=new D2.InstancedMesh(_2,A,H2.instanceMatrix.count);Y.instanceMatrix=H2.instanceMatrix,Y.renderOrder=V0-0.01,Y.layers.enable(3),Y.count=0,Y.visible=!1,Y.frustumCulled=!1,H2.userData.pre=Y,M.add(Y,H2),T.set(k1,H2)}if(C=!0,Q(),X?.(),r1)L2(r1);if(P)I2(...P)}).catch((Z1)=>console.warn("Trees",Z1));function N2(Z1,W1){let{mesh:u,start:A1,count:o1}=F.get(Z1),d1=u.geometry.attributes.kind,t1=F.get(Z1).kinds??=d1.array.slice(A1,A1+o1);if(W1)d1.array.set(t1,A1);else d1.array.fill(9,A1,A1+o1);d1.addUpdateRange(A1,o1),d1.needsUpdate=!0}let r1=null,i=new Set,W2=(Z1)=>{let W1=Z1[1]-r1.x,u=Z1[2]-r1.z,A1=W1*r1.dx+u*r1.dz;return A1>-(r1.back??r1.r)&&A1<Math.max(r1.length,r1.tan?10*Z1[3]/r1.tan+3.4*Z1[3]:0)&&Math.abs(W1*r1.dz-u*r1.dx)<r1.r+3.4*Z1[3]};function L2(Z1){if(r1=Z1,!C)return;for(let W1 of i)if(!b.has(W1))N2(W1,!0);if(i=new Set,r1)K.forEach((W1,u)=>{if(W2(W1)){if(i.add(u),!b.has(u))N2(u,!1)}});if(a=0,P)I2(...P);Q()}let b1=(Z1)=>Math.max(1,Math.round(k.span*j1[Z1])),m1=1.24;function X2(Z1,W1){let{mesh:u,start:A1,count:o1}=F.get(Z1),d1=u.geometry.attributes.treeInfo,t1=W1?-W1:1;for(let Z2=A1;Z2<A1+o1;Z2++)d1.array[3*Z2+2]=t1;d1.addUpdateRange(3*A1,3*o1),d1.needsUpdate=!0}function I2(Z1,W1,u=P?.[2]){if(P=[Z1.clone(),W1,u],!C)return;let{flat:A1,radius:o1}=k,d1=u?Math.sin(u.azimuth):0,t1=u?Math.cos(u.azimuth):0,Z2=u?Math.sin(u.pitch):1,K2=u?Math.cos(u.pitch):0,k2=u&&!A1?(l)=>{let c=l[1]-Z1.x,f1=l[2]-Z1.z;return Math.hypot(c*t1-f1*d1,(c*d1+f1*t1)*Z2-5.5*l[3]*K2)}:(l)=>Math.hypot(l[1]-Z1.x,l[2]-Z1.z),r2=12+0.2*W1,p2=W1*(u?.aspect||1)/2,Q2=W1/2,Y2=u&&!A1?(l)=>{let c=l[1]-Z1.x,f1=l[2]-Z1.z;return Math.max(0,Math.abs(c*t1-f1*d1)-p2,Math.abs((c*d1+f1*t1)*Z2-5.5*l[3]*K2)-Q2)}:()=>0,k1=k.span*m1*H0,_2=A1?()=>W1<=k.span:(l)=>W1<k1*(b.has(l)?1.5:1.25),H2=u?.aspect||1,Y=u&&!A1?(l)=>{let c=l[1]-Z1.x,f1=l[2]-Z1.z;return Math.max(Math.abs(c*t1-f1*d1)/H2,Math.abs((c*d1+f1*t1)*Z2-5.5*l[3]*K2))}:k2,O=K.map((l,c)=>[A1?k2(l):Y(l),c,Y2(l)]).filter(([l,c,f1])=>!i.has(c)&&_2(c)&&(!A1||l<o1)&&f1<(b.has(c)?2*r2:r2)).sort((l,c)=>b.has(c[1])-b.has(l[1])||l[0]-c[0]),f=O.filter((l)=>l[2]===0);D1=f.length,O.length=Math.min(O.length,3*k.count);let V1=(l)=>(l[1]-Z1.x)*d1+(l[2]-Z1.z)*t1;O.sort(u&&!A1?(l,c)=>V1(K[c[1]])-V1(K[l[1]]):(l,c)=>l[0]-c[0]);let $1=new Set(O.map(([,l])=>l));if(!A1){let l=Math.exp(Math.round(Math.log(W1)/r6)*r6),c=k8.treeShadowSpan.value;if(l!==c){let f1=(B2)=>[...K1.values()].some((l1)=>B2>l1&&B2<l1*H0);if(k8.treeShadowSpan.value=l,f1(c)||f1(l))r++,Q()}}if(Math.abs(W1-a)<a*0.12&&$1.size===b.size&&[...$1].every((l)=>b.has(l)))return;for(let l of b)if(!$1.has(l)){if(K1.has(l))X2(l,0),K1.delete(l);N2(l,!i.has(l))}for(let l of T.values())l.count=0,l.visible=!1;let P1=new Set;for(let[l,c]of O){let f1=K[c],B2=T.get(o0[H[c]]+"-near-"+p(f1)),l1=B2.geometry.attributes.treeInfo;if(B2.count>=B2.instanceMatrix.count)continue;let T1=k.detail;if(A1){if(!b.has(c))N2(c,!1)}else{let b2=b1(c),L=b.has(c)?K1.get(c):void 0,R=Math.max(1,Math.floor(W1/H0)),v=L??b2;if(L===void 0&&R<b2&&a>0)v=R,t.add(c);if(K1.get(c)!==v)X2(c,v),K1.set(c,v);T1+=2+v,g1.set(c,[B2,B2.count])}B2.visible=!0,P1.add(c),l1.setXYZ(B2.count,H[c]+G[c],Y1(f1),T1),l1.needsUpdate=!0,B2.setMatrixAt(B2.count++,x1(f1)),B2.instanceMatrix.needsUpdate=!0}for(let l of b)if(!P1.has(l)&&$1.has(l)){if(K1.has(l))X2(l,0),K1.delete(l);N2(l,!0)}for(let l of T.values())l.userData.pre.count=l.count,l.userData.pre.visible=l.visible;if(I1=f.filter((l)=>!P1.has(l[1])).length,b=P1,a=W1,r++,Q(),t.size&&!M1)M1=setTimeout(G1,L1)}let t=new Set,g1=new Map,L1=60,M1=0;function G1(){M1=0;let Z1=P?.[1];for(let W1 of t){let u=g1.get(W1);if(!b.has(W1)||!u||!Z1){t.delete(W1);continue}let A1=b1(W1),o1=K1.get(W1)??A1,d1=o1>=Z1?A1:Math.min(A1,Math.max(o1+1,Math.round(o1*1.04)));if(d1>=A1)d1=A1,t.delete(W1);X2(W1,d1),K1.set(W1,d1);let[t1,Z2]=u,K2=t1.geometry.attributes.treeInfo;K2.setZ(Z2,k.detail+2+d1),K2.needsUpdate=!0}if(t.size)M1=setTimeout(G1,L1);else r++;Q()}if(D8((Z1,W1)=>{k=v3[W1.treeDetail]||v3[2],a=0,k8.treeClumps.value=W1.treeDetail>0?1:0;let u=!W1.treeDetail;if(X1){if(u===g)N1++,e=null;else if(u!==e)X1(u,!0)}if(P)I2(...P)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:k8,stats:()=>({kept:K.length,shown:b.size,wanted:D1,hullIn:I1,rising:t.size,fading:K1.size,shadowSpan:k8.treeShadowSpan.value,c:[...K1.values()].sort((Z1,W1)=>Z1-W1)})};return{group:M,update:I2,get version(){return r},loaded:c1.then(()=>{},()=>{}),coarse(Z1){if(Z1===m)return;m=Z1;for(let W1 of d)W1.geometry.setIndex(Z1?W1.userData.coarse:W1.userData.full)},cut(Z1){if(Z1!==r1&&(Z1||r1))L2(Z1)},season(Z1,W1){if(W1!==void 0)k8.treeDay.value=W1},renderShadow(Z1,W1,u){if(!C)return;let A1=u.layers.mask,o1=W1.background,d1=Z1.autoClear;k8.treeDepth.value=1,u.layers.set(3),W1.background=null,Z1.autoClear=!1,Z1.render(W1,u),k8.treeDepth.value=0,u.layers.mask=A1,W1.background=o1,Z1.autoClear=d1}}}var a6=()=>Q8.tier!=="low",g4="2",B0=new Map;function f4($,J){if(!B0.has($))B0.set($,o2($+"facade-layout.json"+t6(J),{tries:3}).catch((Q)=>{throw B0.delete($),Q}));return B0.get($)}var t6=($)=>($?$+"&":"?")+"atlas="+g4;async function a0($,J,Q,N){let W=["colour"+Q,"mask"+Q,...$.includes("tsinghua")?[]:["sky"]],[X,...B]=await Promise.all([f4($,J),...W.map((V)=>j8(()=>M8($+"facade-"+V+".webp"+t6(J),{priority:N}),{tries:3}))]);for(let V of B)V.anisotropy=4;return{textures:B,layout:X}}var e6="orbit-worker.js?v=overview11";async function t0($,J){let Q=globalThis.campusWorkers?.pop()||null;if(!Q&&typeof Worker==="function")Q=new Worker(e6),Q.onerror=(K)=>{K.preventDefault?.(),Q.failed=!0};let N=await J,W=N.geometryRevision?"?v="+encodeURIComponent(N.geometryRevision):"",X=$+"campus.bin.gz"+W,B=()=>o2(X,{read:"blob",options:{cache:"reload"},tries:3}),V=T3($+"campus-first.bin.gz"),M=o2(V||X,{read:"blob",fetcher:O8}).then((K)=>({blob:K}),(K)=>({error:K}));return{catalog:N,geometry:M,appearance:()=>a0($,W,"-preview").then((K)=>({atlas:K,full:!1}),()=>a0($,W,"").then((K)=>({atlas:K,full:!0}))).catch((K)=>{return console.warn("Building appearance",$,K),null}),revision:W,reload:B,full:V?()=>o2(X,{read:"blob",tries:3}):null,worker:Q}}function b4($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function e0($,J,Q,N,W,X,B,V,M=()=>""){let{catalog:D,revision:E}=J,K=D.models,_=R6($,D,B,X,Q),H=new Uint8Array(K.length),G=new R1.DataTexture(H,K.length,1,R1.RedFormat,R1.UnsignedByteType);G.needsUpdate=!0;let q=new R1.TextureLoader,A=()=>Q8.tier==="low"?1:4,S=q.load("art/3d/materials-preview.webp",Q);S.anisotropy=A();let U=new R1.DataTexture(Uint8Array.from(K.flatMap((I)=>[w0[I.id]||0,Math.round(255*b4(M(I.id))),Math.round(255*(I.wallLum??0.5)),255])),K.length,1,R1.RGBAFormat);U.needsUpdate=!0;let F=(I)=>K.flatMap((z)=>z[I]?[...z[I].map((y)=>Math.min(255,Math.round(y*128))),255]:[0,0,0,0]),T=K.flatMap((I)=>I.roofSw!==void 0?[I.roofSw,0,0,255]:[0,0,0,0]),C=new R1.DataTexture(Uint8Array.from([...F("tone"),...F("roofTone"),...T]),K.length,3,R1.RGBAFormat);C.needsUpdate=!0;let P=!1,k=!1,d=K.some((I)=>w0[I.id]),g={...X,...U6,...k6(K,B),finishes:{value:U},tones:{value:C},masonry:{value:S},masonryReady:{value:0},palette:{value:S},paletteNormal:{value:S},paletteDetail:{value:0},visibility:{value:G},count:{value:K.length},clipLo:{value:Array.from({length:8},()=>new R1.Vector3)},clipHi:{value:Array.from({length:8},()=>new R1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},e=new Float32Array(K.length*8),N1=new Set(X3.flatMap((I)=>I.replaces||[]));for(let[I,z]of K.entries())e.set(z.bounds.slice(0,3),I*8),e[I*8+3]=N1.has(z.id)?1:0,e.set(z.bounds.slice(3).map((y,o)=>Math.max(0.01,y-z.bounds[o])),I*8+4);let X1=new R1.DataTexture(e,2,K.length,R1.RGBAFormat,R1.FloatType);X1.needsUpdate=!0,Object.assign(g,{boxTexture:{value:X1},facadeCrisp:{value:a6()},faceColour:{value:S},faceMask:{value:S},faceSky:{value:S},faceColourPrev:{value:S},faceMaskPrev:{value:S},faceSwap:{value:1},faceSkyWeight:{value:new R1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:S},faceGutter:{value:2},faceAtlas:{value:new R1.Vector2(1,1)}});let m=new Map;D8(()=>{g.facadeCrisp.value=a6(),m.clear(),S.anisotropy=A(),S.needsUpdate=!0,Q()});function w(I,z,y){if(Date.now()<(m.get(I)||0))return;m.set(I,1/0),M8(z,{priority:"low",flipY:!0}).then((o)=>{if(Y){o.dispose();return}o.anisotropy=A(),y(o),Q()},()=>m.set(I,Date.now()+30000))}let b=!1,a=0;function r(I){if(I.value>0)return;let z=performance.now();I.value=0.001;let y=(o)=>{if(Y)return;let O1=Math.min(1,Math.max(0,(o-z)/450));if(I.value=Math.max(0.001,1-(1-O1)*(1-O1)*(1-O1)),Q(),O1<1)requestAnimationFrame(y)};requestAnimationFrame(y)}function D1({textures:[I,z,y],layout:o}){if(g.faceReady.value){if(g.faceColourPrev.value!==S)g.faceColourPrev.value.dispose(),g.faceMaskPrev.value.dispose();if(g.faceColourPrev.value=g.faceColour.value,g.faceMaskPrev.value=g.faceMask.value,g.faceSky.value!==S)g.faceSky.value.dispose();let O1=performance.now(),w1=[g.faceColour.value,g.faceMask.value];g.faceSwap.value=0;let h1=(V2)=>{if(Y)return;let e1=Math.min(1,Math.max(0,(V2-O1)/450));if(g.faceSwap.value=1-(1-e1)*(1-e1)*(1-e1),Q(),e1<1)return requestAnimationFrame(h1);if(g.faceColourPrev.value===w1[0]){for(let G2 of w1)G2.dispose();g.faceColourPrev.value=g.faceMaskPrev.value=S}};requestAnimationFrame(h1)}if(g.faceRects.value===S){let O1=new Map(o.ids.map((V2,e1)=>[V2,e1])),w1=new Float32Array(K.length*20);for(let[V2,e1]of K.entries()){let G2=O1.get(e1.id);if(G2!==void 0)w1.set(o.rects.slice(G2*20,G2*20+20),V2*20)}let h1=new R1.DataTexture(w1,5,K.length,R1.RGBAFormat,R1.FloatType);h1.needsUpdate=!0,g.faceRects.value=h1,g.faceAtlas.value.set(...o.size),g.faceGutter.value=o.gutter}g.faceColour.value=I,g.faceMask.value=z,g.faceSky.value=y||S,r(g.faceReady)}function I1(I,z=!1){let y=I?B.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(z)y.SOLID=1;return new R1.ShaderMaterial({side:R1.DoubleSide,uniforms:g,defines:y,vertexShader:`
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
        ${w6}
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
        ${G6}
        #ifdef FACADES
        ${v6}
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
        }`})}let K1=I1(!0),j1=I1(!1),p=I1(!0,!0),Y1=I1(!1,!0);m0(j1),m0(Y1);let x1=!1,_1=!1,c1=null;function N2(){if(_1||Y)return;_1=!0;let I=new R1.BufferGeometry;I.setAttribute("position",new R1.Float32BufferAttribute(new Float32Array(9),3)),I.setAttribute("tint",new R1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),I.setAttribute("owner",new R1.Float32BufferAttribute(new Float32Array(3),1)),I.setAttribute("roofNormal",new R1.Int8BufferAttribute(new Int8Array(12),4,!0));let z=new R1.Group;z.add(new R1.Mesh(I,Y1),new R1.Mesh(I,p));for(let y of z.children)y.frustumCulled=!1;a8(z,()=>{if(I.dispose(),Y)return;x1=!0,i(),Q()})}let r1=()=>new Set($1.map((I)=>I.owner));function i(){if(!x1)return;let I=r1(),z=new Set;for(let w1 of s.keys())z.add(w1);let y=(w1,h1)=>{let V2=!z.has(w1)&&H[w1]===255,e1=V2&&!I.has(w1)?Y1:V2?b1(w1,h1):j1;if(!Array.isArray(e1)&&h1.geometry.groups.length)h1.geometry.clearGroups(),h1.geometry.userData.splitKey=null;if(h1.material!==e1){h1.material=e1;let G2=Array.isArray(e1)?j1:e1;for(let g2 of h1.children)if(g2.material===j1||g2.material===Y1)g2.material=G2}};for(let[w1,h1]of M1)y(w1,h1);let o=C1?.requested();if(o!=null&&C1.showing(o))for(let w1 of C1.meshes())y(o,w1);let O1=(w1)=>z.has(w1)||I.has(w1);if(c1)for(let[w1,h1]of L1.entries())L2(h1,c1[w1],O1);if(c)L2(c,null,O1,z.size+I.size)}let W2=[p,K1];function L2(I,z,y,o){let O1=I.geometry,w1=p,h1=null,V2=z?z.some(y):o>0;if(V2&&!T1.size)w1=K1;else if(V2){w1=W2,h1=[];let e1=(G2,g2)=>{let T2=T1.get(G2);if(!T2||!T2[1])return;let z2=h1.at(-1);if(z2&&z2[2]===g2&&z2[0]+z2[1]===T2[0])z2[1]+=T2[1];else h1.push([T2[0],T2[1],g2])};if(z)for(let G2 of z)e1(G2,y(G2)?1:0);else for(let G2 of T1.keys())e1(G2,y(G2)?1:0)}if(!h1&&!O1.groups.length){I.material=w1;return}if(O1.clearGroups(),h1)for(let[e1,G2,g2]of h1)O1.addGroup(e1,G2,g2);I.material=w1}function b1(I,z){let y=$1.slice(0,8).filter((h1)=>h1.owner===I).map((h1)=>h1.box),o=y.map((h1)=>h1.join(",")).join(";"),O1=z.geometry,w1=z.userData.split;if(w1?.key!==o){let h1=O1.getAttribute("position").array,V2=O1.index?.array,e1=V2?V2.length:O1.getAttribute("position").count,g2=[],T2=-1,z2=0,m2=($8)=>{if(T2>=0&&T2<2&&$8>z2)g2.push([z2,$8-z2,T2])};for(let $8=0;$8<e1/3;$8++){let L8=V2?V2[$8*3]*3:$8*9,G8=V2?V2[$8*3+1]*3:$8*9+3,l8=V2?V2[$8*3+2]*3:$8*9+6,b8=!0,c2=!1;for(let h2 of y){let C8=!1,K3=!0;for(let B8=0;B8<3;B8++){let n8=h1[L8+B8],_3=h1[G8+B8],O3=h1[l8+B8];if(n8<h2[B8]-0.01&&_3<h2[B8]-0.01&&O3<h2[B8]-0.01||n8>h2[B8+3]+0.01&&_3>h2[B8+3]+0.01&&O3>h2[B8+3]+0.01)C8=!0;if(!(Math.min(n8,_3,O3)>h2[B8]+0.01&&Math.max(n8,_3,O3)<h2[B8+3]-0.01))K3=!1}if(K3){c2=!0;break}if(!C8)b8=!1}let $2=c2?T2===1?1:2:b8?0:1;if($2!==T2)m2($8*3),T2=$2,z2=$8*3}m2(e1);let E8=[];for(let $8 of g2){let L8=$8[2]===0&&$8[1]<3000?[$8[0],$8[1],1]:$8,G8=E8.at(-1);if(G8&&G8[2]===L8[2]&&L8[0]-G8[0]-G8[1]<=(L8[2]===1?3000:0))G8[1]=L8[0]+L8[1]-G8[0];else E8.push([...L8])}w1=z.userData.split={key:o,groups:E8,materials:w1?.materials||[Y1,j1]}}if(O1.userData.splitKey!==o||!O1.groups.length){O1.clearGroups();for(let[h1,V2,e1]of w1.groups)O1.addGroup(h1,V2,e1);O1.userData.splitKey=o}return w1.materials}let m1=new R1.BufferGeometry;m1.setAttribute("position",new R1.Float32BufferAttribute(new Float32Array(9),3)),m1.setAttribute("tint",new R1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),m1.setAttribute("owner",new R1.Float32BufferAttribute(new Float32Array(3),1));let X2=new R1.Mesh(m1,K1);X2.frustumCulled=!1,$.add(X2);let I2,t=null,g1=0,L1=[],M1=new Map,G1=new Map,Z1=new R1.Vector3,W1=new R1.Matrix4,u=new R1.Frustum,A1=new R1.Frustum,o1=new R1.Frustum,d1=new R1.Matrix4,t1=new R1.Vector3,Z2=new R1.Vector2,K2=K.map((I)=>new R1.Box3(new R1.Vector3(...I.bounds.slice(0,3)),new R1.Vector3(...I.bounds.slice(3)))),k2=K2.map((I)=>I.getSize(new R1.Vector3).length()),r2=new Map,p2=3,Q2=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),Y2=new Set,k1=[],_2=[],H2=new Set,Y=!1,O=!1,f=new Float64Array(K.length),V1=new Set,$1=[],P1=new Set;for(let I=0;I<K.length;I++){let z=K[I],y=Math.floor(z.origin[0]/180)+","+Math.floor(z.origin[2]/180);if(!G1.has(y))G1.set(y,[]);G1.get(y).push({index:I,origin:z.origin,count:z.count,offset:z.offset,retint:z.retint,bounds:z.bounds})}function l(I,z){let y=new R1.BufferGeometry;if(y.setAttribute("position",new R1.BufferAttribute(I.position,3)),y.setAttribute("tint",new R1.BufferAttribute(I.tint,4,!0)),y.setAttribute("owner",new R1.BufferAttribute(I.owner,1)),I.roof)y.setAttribute("roofNormal",new R1.BufferAttribute(I.roof,4,!0));if(I.index)y.setIndex(new R1.BufferAttribute(I.index,1));if(I.box&&I.box[0]<=I.box[3]){let O1=I.box;y.boundingBox=new R1.Box3(new R1.Vector3(O1[0],O1[1],O1[2]),new R1.Vector3(O1[3],O1[4],O1[5])),y.boundingSphere=y.boundingBox.getBoundingSphere(new R1.Sphere)}else g6(y,I.position);let o=new R1.Mesh(y,z);if(o.renderOrder=t8,z===K1)o.layers.enable(2),$.add(o);else a8(o,()=>{if(!o.userData.gone)$.add(o),Q()});return o}let c=null,f1=!1;function B2(I,z,y){let o=new R1.BufferGeometry;o.setAttribute("position",new R1.BufferAttribute(I.position,3)),o.setAttribute("tint",new R1.BufferAttribute(I.tint,4,!0)),o.setAttribute("owner",new R1.BufferAttribute(I.owner,1));let O1=I.position;for(let[h1,[V2,e1]]of z.entries()){let G2=new R1.BufferGeometry;for(let z2 of["position","tint","owner"])G2.setAttribute(z2,o.getAttribute(z2));G2.setDrawRange(V2,e1);let g2=G2.boundingBox=new R1.Box3;if(y&&e1)g2.min.fromArray(y,h1*6),g2.max.fromArray(y,h1*6+3);else for(let z2=V2;z2<V2+e1;z2++)g2.expandByPoint(Z1.set(O1[z2*3],O1[z2*3+1],O1[z2*3+2]));G2.boundingSphere=g2.getBoundingSphere(new R1.Sphere);let T2=new R1.Mesh(G2,K1);T2.renderOrder=t8,T2.layers.enable(2),$.add(T2),L1.push(T2)}let w1=[...G1.values()];if(w1.length===z.length)c1=w1.map((h1)=>h1.map((V2)=>V2.index));if(y){o.boundingBox=new R1.Box3;for(let h1 of L1)o.boundingBox.union(h1.geometry.boundingBox);o.boundingSphere=o.boundingBox.getBoundingSphere(new R1.Sphere)}else o.computeBoundingBox(),o.computeBoundingSphere();c=new R1.Mesh(o,K1),c.renderOrder=t8,c.visible=!1,$.add(c);for(let h1 of V1)R(h1,!0);for(let h1 of new Set($1.map((V2)=>V2.owner)))x(h1)}let l1=new Map,T1=new Map;function b2(I=(z)=>K[z].count){T1.clear();let z=0;for(let y of G1.values())for(let o of y){let O1=I(o.index);T1.set(o.index,[z,O1*3]),z+=O1*3}}b2();function L(I,z){let[y,o]=T1.get(z);I.addUpdateRange(y*3,o*3),I.needsUpdate=!0}function R(I,z){if(!c)return;let y=c.geometry.getAttribute("position"),o=y.array,[O1,w1]=T1.get(I);if(z&&!l1.has(I)){if(!w1)return;l1.set(I,o.slice(O1*3,(O1+w1)*3));for(let h1=O1+1;h1<O1+w1;h1++)o.copyWithin(h1*3,O1*3,O1*3+3);L(y,I)}else if(!z&&l1.has(I))o.set(l1.get(I),O1*3),l1.delete(I),L(y,I)}let v=new Map;function x(I){if(!c)return;let z=c.geometry.getAttribute("position"),y=z.array,o=v.get(I);if(o)o.idx.forEach((e1,G2)=>y.set(o.keep.subarray(G2*3,G2*3+3),e1*3)),v.delete(I);let O1=$1.filter((e1)=>e1.owner===I).map((e1)=>e1.box),w1=[],[h1,V2]=T1.get(I);if(O1.length)for(let e1=h1;e1<h1+V2;e1+=3){let G2=(y[e1*3]+y[e1*3+3]+y[e1*3+6])/3,g2=(y[e1*3+1]+y[e1*3+4]+y[e1*3+7])/3,T2=(y[e1*3+2]+y[e1*3+5]+y[e1*3+8])/3;if(O1.some((z2)=>G2>z2[0]&&G2<z2[3]&&g2>z2[1]&&g2<z2[4]&&T2>z2[2]&&T2<z2[5]))w1.push(e1,e1+1,e1+2)}if(w1.length){let e1=new Float32Array(w1.length*3);w1.forEach((G2,g2)=>e1.set(y.subarray(G2*3,G2*3+3),g2*3));for(let G2=0;G2<w1.length;G2+=3){let g2=w1[G2]*3;for(let T2 of[w1[G2+1],w1[G2+2]])y.set(y.subarray(g2,g2+3),T2*3)}v.set(I,{idx:w1,keep:e1})}L(z,I)}let h=new Set,H1=0,q1=null,s=new Map,B1=[];function S1(I){H1=0,B1.length=0,$.updateMatrixWorld();for(let[z,y]of s){B1.push(K2[z].clone().applyMatrix4($.matrixWorld));let o=Math.min(1,q3(y,I,y.duration||200)/(y.duration||200));if(H[z]=Math.round(y.from+(y.to-y.from)*o),o===1){if(s.delete(z),!y.to&&M1.has(z))M1.get(z).visible=!1;y.done?.()}}if(G.needsUpdate=!0,i(),Q.damage)Q.damage(B1);else Q();if(s.size)H1=requestAnimationFrame(S1)}function i1(I,z,y=0){if(V1.has(I))return;let o=z?255:0;if(s.get(I)?.to===o||!s.has(I)&&H[I]===o)return;if(y&&!o){if(s.delete(I),H[I]=0,G.needsUpdate=!0,i(),y>1)Q();return}if(s.set(I,{from:H[I],to:o,start:performance.now(),duration:200}),i(),!H1)H1=requestAnimationFrame(S1)}function s1(){i();for(let I of h){let z=M1.get(I);if(z)z.visible=!C1.showing(I);let y=z||C1.showing(I)?255:0;i1(I,y!==0)}Q()}let C1=S6(K,E,(I)=>l(I,j1),(I)=>{I.userData.gone=!0,$.remove(I),I.geometry.dispose()},s1);function p1(I){let z=M1.get(I);if(!z)return;z.userData.gone=!0,$.remove(z),z.geometry.dispose();for(let y of z.children)y.geometry.dispose();M1.delete(I),H[I]=0,G.needsUpdate=!0}let E1=(I)=>u2().midModels&&K[I].mid||0,J2=(I)=>E1(I)||K[I].detail;function E2(){if(!V()||!O||Y)return;while(Y2.size<p2){let I=(o)=>!M1.has(o)&&!H2.has(o)&&!Y2.has(o),z=k1.find(I)??_2.find(I);if(z===void 0)return;Y2.add(z);let y=K[z];I2.postMessage({key:z,url:B+"models/"+y.file+(E1(z)?".mid.bin.gz?v="+D.midRevision:".bin.gz"+E),roofs:!0,glazing:!0,groups:[[{index:z,origin:y.origin,offset:0,count:J2(z),retint:y.retint}]]})}}function A2(I){if(Y||O)return;if(++g1>=3){console.error(B+"campus.bin.gz",I),W();return}J.full=null,console.warn("Retrying overview",B,I),setTimeout(()=>{if(Y)return;J.reload().then((z)=>{t={...t,compressed:z},I2.postMessage(t)},(z)=>{console.error(B+"campus.bin.gz",z),W()})},N0(g1))}function P2(){if(J.worker?.failed)J.worker.terminate();I2=J.worker&&!J.worker.failed?J.worker:new Worker(e6),J.worker=null,I2.onmessage=O2,I2.onerror=(I)=>{if(I.preventDefault?.(),I2.terminate(),Y)return;if(++w2>=3){console.error("Geometry worker",B,I.message),W();return}setTimeout(()=>{if(Y)return;if(P2(),Y2.clear(),!O&&t)I2.postMessage(t);else E2();if(S2&&!U2)U3.then(y2)},N0(w2))}}let w2=0;function O2({data:I}){if(Y)return;if(I.error){if(I.key==="base"){A2(I.error);return}if(I.key==="full"){q2(I.error);return}let z=I.key,y=(r2.get(z)||0)+1;if(r2.set(z,y),H2.add(z),Y2.delete(z),y<3)setTimeout(()=>{H2.delete(z),E2()},y*1200);E2();return}if(I.batch){if(I.key==="base")$.remove(X2),m1.dispose();if(I.key==="full"){A8(I);return}if(I.key==="base"&&I.counts)b2((z)=>I.counts[z]);if(I.key==="base"&&I.ranges)B2(I.batch,I.ranges,I.boxes);else if(I.key==="base"){let z=l(I.batch,K1);L1.push(z)}else if(k1.includes(I.key)||_2.includes(I.key)){let z=k1.includes(I.key),y=l(I.batch,j1);if(M1.set(I.key,y),y.visible=z&&!C1.showing(I.key),z)i1(I.key,!0);let o=x6(K[I.key],I.key,B);if(o){let O1=new R1.Mesh(o,j1);O1.renderOrder=t8,y.add(O1)}i()}Q()}if(I.done){if(I.key==="full")return;if(I.key==="base"){if(!O)O=!0,N(),N2();if(J.full&&!S2)S2=!0,U3.then(y2)}else Y2.delete(I.key);E2()}}let S2=!1,U2=!1,t2=0;function y2(){if(Y)return;J.full().then((I)=>{if(!Y)I2.postMessage({key:"full",compressed:I,groups:[...G1.values()],merged:!0})},q2)}function q2(I){if(Y)return;if(++t2<3)setTimeout(y2,N0(t2));else console.warn("Full overview",B,I?.message||I)}function A8({batch:I,ranges:z,boxes:y}){if(Y||!I||U2)return;U2=!0;for(let o of L1)$.remove(o),o.geometry.dispose();if(L1.length=0,c)$.remove(c),c.geometry.dispose(),c=null;l1.clear(),v.clear(),b2(),B2(I,z,y),c.visible=f1;for(let o of L1)o.visible=!f1;i(),Q()}P2(),J.geometry.then(({blob:I,error:z})=>{if(z){console.error("Overview geometry",B,z),W();return}t={key:"base",compressed:I,groups:[...G1.values()],merged:!0},I2.postMessage(t)});let j2=K2.reduce((I,z)=>I.union(z),new R1.Box3),s2=null;function Z8(){return s2??=J.appearance().then((I)=>{if(!I||Y)return;if(b){for(let z of I.atlas.textures)z.dispose();return}D1(I.atlas),b=I.full,Q()}),s2}J.geometry=null;let f8=!1;function J1(){if(f8||!q1||Y)return;f8=!0,queueMicrotask(()=>{if(f8=!1,!Y)U1.update(...q1)})}let U1={inView(I){return I.updateMatrixWorld(),u.setFromProjectionMatrix(W1.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse)),u.intersectsBox(j2)},requestAppearance:Z8,surfaces(){return c?{position:c.geometry.getAttribute("position").array,owner:c.geometry.getAttribute("owner").array,models:K}:null},setWide(I){if(f1=I,!c||c.visible===I)return;c.visible=I;for(let z of L1)z.visible=!I},shadowPass(I){if(!c)return;if(f1){if(I)c.layers.enable(2);else c.layers.disable(2);return}c.visible=I;for(let z of L1)z.visible=!I;if(I)c.layers.enable(2);else c.layers.disable(2)},update(I,z,y,o){if(q1=[I,z,y,o],W1.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),u.setFromProjectionMatrix(W1),!s2&&u.intersectsBox(j2))t3.then(Z8);let O1=y/Math.max(1,z.clientHeight);if(O&&O1<1.5)_(u);if(Z1.copy(t1).project(I),t1.copy(I.position),Math.hypot(Z1.x,Z1.y)<2)Z2.set(-Z1.x,-Z1.y);else Z2.set(0,0);if(Z2.lengthSq()>0.000001)Z2.normalize();d1.makeScale(0.5555555555555556,0.5555555555555556,1),d1.elements[12]=-Z2.x*0.35,d1.elements[13]=-Z2.y*0.35,A1.setFromProjectionMatrix(d1.multiply(W1));let w1=[],h1=[];for(let $2=0;$2<K.length;$2++){let h2=K[$2];if(V1.has($2)||P1.has($2)||!A1.intersectsBox(K2[$2]))continue;let C8=k2[$2]*z.clientHeight/y,K3=h.has($2),B8=h2.id===o;if(C8<(K3?58:62)&&!B8)continue;Z1.fromArray(h2.origin).project(I);let n8=Math.hypot(Z1.x,Z1.y);if(!u.intersectsBox(K2[$2])){h1.push([C8/(1+0.8*n8)*(1+0.6*Math.max(0,(Z1.x*Z2.x+Z1.y*Z2.y)/Math.max(n8,0.001))),$2]);continue}w1.push([B8?1/0:C8,$2,K3])}w1.sort(($2,h2)=>h2[0]-$2[0]),h1.sort(($2,h2)=>h2[0]-$2[0]);let{triangleBudget:V2,nearModels:e1,textureSize:G2}=u2(),g2=G2>=1024;k1=[];let T2=0;if(Q2)w1.length=h1.length=0;for(let[,$2]of w1){if(k1.length&&(T2+J2($2)>V2||k1.length>=e1))continue;k1.push($2),T2+=J2($2)}_2=[];let z2=0;for(let[,$2]of h1){if(_2.length>=e1/2||z2+J2($2)>V2*0.5)break;_2.push($2),z2+=J2($2)}let m2=new Set(k1);if(h=m2,g2&&O&&!b&&Date.now()>=a)a=1/0,R3.then(()=>a0(B,E,"","low")).then(($2)=>{if(Y)return;D1($2),b=!0,Q()}).catch(()=>{a=Date.now()+30000});if(O&&!k)k=!0,R3.then(()=>{if(Y)return;let $2=M6();if($2.albedo!=="materials-preview")w($2.albedo,"art/3d/"+$2.albedo+".webp",(h2)=>{g.palette.value=h2});if($2.normal)w($2.normal,"art/3d/"+$2.normal+".webp",(h2)=>{g.paletteNormal.value=h2,r(g.paletteDetail)})});if(O&&d&&!g.masonryReady.value&&!P)P=!0,R3.then(()=>Z0("campus-masonry")).then(($2)=>{if(Y)return;g.masonry.value=$2,r(g.masonryReady),Q()}).catch(()=>{}).finally(()=>{P=!1});let E8=null,$8=1/0;if(O1<0.125)for(let $2 of k1){if(!K[$2].parts)continue;Z1.fromArray(K[$2].origin).project(I);let h2=K[$2].id===o?0:Math.hypot(Z1.x,Z1.y)*(C1.showing($2)?0.8:1);if(h2<0.9&&h2<$8)$8=h2,E8=$2}C1.update(E8);let L8=performance.now(),G8=new Set(_2);for(let $2 of k1)f[$2]=L8;let l8=[...M1.keys()].filter(($2)=>!m2.has($2)&&!s.has($2)).sort(($2,h2)=>G8.has(h2)-G8.has($2)||f[h2]-f[$2]),b8=0,c2=V2*(Q8.tier==="low"?0.6:1);for(let $2 of l8)if((b8+=J2($2))>c2)p1($2);d1.makeScale(0.7407407407407407,0.7407407407407407,1),o1.setFromProjectionMatrix(d1.multiply(W1));for(let[$2,h2]of M1){let C8=m2.has($2)||u.intersectsBox(K2[$2])?0:o1.intersectsBox(K2[$2])?2:1;i1($2,m2.has($2),C8),h2.visible=(m2.has($2)||H[$2]>0)&&!C1.showing($2)}E2()},inspect(I){let z=K.findIndex((y)=>y.id===I);return{index:z,replaced:V1.has(z),mask:H[z],near:M1.has(z),nearVisible:M1.get(z)?.visible,parts:C1.showing(z),partMeshes:C1.meshes().length,desired:k1.includes(z),ahead:_2.includes(z),pending:[...Y2]}},debugLevel(I){for(let[z,y]of M1)H[z]=I===null?h.has(z)?255:0:I,y.visible=H[z]>0&&!C1.showing(z);s.clear(),G.needsUpdate=!0,i(),Q()},streaming(){let I=(z)=>[...z].map((y)=>K[y].id);return{atlas:b?"full":g.faceReady.value>0?"preview":"none",desired:I(k1),ahead:I(_2),near:I(M1.keys()),pending:I(Y2),failed:I(H2),triangles:k1.reduce((z,y)=>z+J2(y),0),inView:K.map((z,y)=>[z.id,A1.intersectsBox(K2[y]),u.intersectsBox(K2[y]),Math.round(k2[y]*q1[1].clientHeight/q1[2]),J2(y),H[y],V1.has(y),z.file,z.bounds.map((o)=>Math.round(o))]).filter((z)=>z[2]).map((z)=>z.join("|"))}},level(I){let z=K.findIndex((y)=>y.id===I);if(z<0||V1.has(z)||s.has(z)||C1.showing(z)||C1.requested()===z)return null;return H[z]===255&&M1.get(z)?.visible?"near":H[z]===0?"far":null},yieldTo(I){let z=K.findIndex((y)=>y.id===I);if(z<0||P1.has(z))return;P1.add(z),J1()},replace(I,z,y=0){let o=K.findIndex((w1)=>w1.id===I);if(o<0)return!1;P1.delete(o);let O1=z&&y?U1.level(I):null;if(O1){if(V1.add(o),k1=k1.filter((w1)=>w1!==o),h.delete(o),O1==="far")p1(o);if(O1==="near")R(o,!0),s.set(o,{from:255,to:0,start:performance.now(),duration:y,done:()=>{if(V1.has(o))p1(o),H[o]=255,G.needsUpdate=!0,i()}});else s.set(o,{from:0,to:255,start:performance.now(),duration:y,done:()=>{if(V1.has(o))R(o,!0),i()}});if(i(),!H1)H1=requestAnimationFrame(S1);return Q(),J1(),!0}if(z){if(V1.add(o),s.delete(o),k1=k1.filter((w1)=>w1!==o),h.delete(o),p1(o),H[o]=255,C1.showing(o)||C1.requested()===o)C1.update(null);R(o,!0)}else V1.delete(o),s.delete(o),H[o]=0,R(o,!1);return G.needsUpdate=!0,i(),Q(),J1(),!0},clip(I,z,y){let o=K.findIndex((O1)=>O1.id===I);if(o<0)return!1;if($1=$1.filter((O1)=>O1.owner!==o||!z.includes(O1.box)),y)for(let O1 of z)$1.push({owner:o,box:O1});if($1.length>8)console.warn("Too many clip boxes",$1.length);return $1.slice(0,8).forEach((O1,w1)=>{g.clipLo.value[w1].fromArray(O1.box,0),g.clipHi.value[w1].fromArray(O1.box,3),g.clipOwner.value[w1]=O1.owner}),g.clipCount.value=Math.min(8,$1.length),x(o),i(),Q(),!0},pick(I){let z=I.intersectObjects([...M1.values()].filter((y)=>y.visible).concat(C1.meshes(),L1),!1);for(let y of z){let o=y.object.geometry.getAttribute("owner").getX(y.face.a);if((y.object===c||L1.includes(y.object))&&H[o])continue;return{id:K[o].id,distance:y.distance}}}};return U1}var J7="art/3d/landmarks-far.bin.gz",$7=($)=>$+3&-4;function y4($){let J=new Uint8Array($),Q=new DataView($);if(J.length<12||String.fromCharCode(...J.subarray(0,8))!=="PKULMK01")throw Error("Not a landmark file");let N=Q.getUint32(8,!0),{landmarks:W}=JSON.parse(new TextDecoder().decode(J.subarray(12,12+N))),X=12+$7(N),B=(M,D)=>{let E=new M($,X,D);return X+=$7(E.byteLength),E},V=new Map;for(let{id:M,key:D,box:E,step:K,vertices:_,triangles:H}of W){let G=B(Uint16Array,3*_),q=B(Uint32Array,3*H),A=B(Uint8Array,12*H),S=new Float32Array(3*_);for(let T=0;T<3;T++)for(let C=0,P=0;C<_;C++)P=P+G[T*_+C]&65535,S[C*3+T]=E[T]+P*K;let U=new Float32Array(9*H),F=new Uint8Array(12*H);for(let T=0,C=0;T<3*H;T++){let P=C-q[T];if(P>=C)C=P+1;U[T*3]=S[P*3],U[T*3+1]=S[P*3+1],U[T*3+2]=S[P*3+2]}for(let T=0;T<4;T++)for(let C=0;C<H;C++){let P=A[T*H+C],k=C*12+T;F[k]=P,F[k+4]=P+A[(4+T)*H+C],F[k+8]=P+A[(8+T)*H+C]}V.set(M,{key:D,pos:U,paint:F,box:E})}return V}async function $5($){return y4(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}var W0={revision:"613525ae8de29bc5"};function Z7($,J,Q,N,W){let X=Math.ceil(2*N/1.5),B=J-N,V=Q-N,M=new Float32Array(X*X).fill(-1e4),D=new Float32Array(X*X).fill(-1e4),E=new Float32Array(X*X).fill(1e4),K=(H,G)=>[Math.floor((H-B)/1.5),Math.floor((G-V)/1.5)],_=(H,G,q,A,S,U)=>{let[F,T]=K(H,G),[C,P]=K(q,A);for(let k=Math.max(0,T);k<=Math.min(X-1,P);k++)for(let d=Math.max(0,F);d<=Math.min(X-1,C);d++){if(U&&!U(B+(d+0.5)*1.5,V+(k+0.5)*1.5))continue;let g=k*X+d;if(S>M[g])M[g]=S}};for(let{position:H,owner:G,models:q}of $.meshes){let A=new Uint8Array(q.length);q.forEach((S,U)=>{if(W.has(S.id))A[U]=1});for(let S=0;S+8<H.length;S+=9){let U=H[S],F=H[S+2],T=H[S+3],C=H[S+5],P=H[S+6],k=H[S+8],d=Math.min(U,T,P),g=Math.max(U,T,P),e=Math.min(F,C,k),N1=Math.max(F,C,k);if(g<B||d>B+X*1.5||N1<V||e>V+X*1.5)continue;if(A[G[S/3]])continue;let X1=(T-U)*(k-F)-(P-U)*(C-F);if(Math.abs(X1)<0.0001)continue;let m=Math.max(H[S+1],H[S+4],H[S+7]);if(g-d<1.5&&N1-e<1.5){_(d,e,g,N1,m);continue}let w=Math.sign(X1);_(d,e,g,N1,m,(b,a)=>w*((T-U)*(a-F)-(b-U)*(C-F))>=-0.6&&w*((P-T)*(a-C)-(b-T)*(k-C))>=-0.6&&w*((U-P)*(a-k)-(b-P)*(F-k))>=-0.6)}}for(let{id:H,bounds:G}of $.boxes||[]){if(W.has(H))continue;let q=(G[3]-G[0])*0.08,A=(G[5]-G[2])*0.08;_(G[0]+q,G[2]+A,G[3]-q,G[5]-A,G[4])}for(let[H,G,q,A,S]of $.trees||[]){if(Math.abs(H-J)>N+S||Math.abs(G-Q)>N+S)continue;let[U,F]=K(H-S,G-S),[T,C]=K(H+S,G+S);for(let P=Math.max(0,F);P<=Math.min(X-1,C);P++)for(let k=Math.max(0,U);k<=Math.min(X-1,T);k++){let d=B+(k+0.5)*1.5-H,g=V+(P+0.5)*1.5-G;if(d*d+g*g>S*S)continue;let e=P*X+k;D[e]=Math.max(D[e],q),E[e]=Math.min(E[e],A)}}return{n:X,x0:B,z0:V,solid:M,crown:D,crownLow:E}}function x3($,J,Q,N,W=!0,X=null){let B=Math.PI/180,V=Math.cos(N*B),M=[Math.sin(Q*B)*V,Math.sin(N*B),Math.cos(Q*B)*V],[D,E,K,_,H,G]=J,q=Math.max(1,H-E),A=[],S=(X1,m,w,b,a,r)=>{let D1=X1*M[0]+m*M[2];if(D1<0.12)return;for(let I1=0;I1<5;I1++)for(let[K1,j1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let p=(I1+0.5)/5,Y1=Math.min(1.5,q*0.3);A.push([w+(a-w)*p+X1*0.6,E+Y1+(q-Y1)*K1*0.9,b+(r-b)*p+m*0.6,D1*j1])}};S(0,1,D,G,_,G),S(0,-1,D,K,_,K),S(1,0,_,K,_,G),S(-1,0,D,K,D,G);for(let X1=0;X1<3;X1++)for(let m=0;m<3;m++)A.push([D+(_-D)*(X1+0.5)/3,H+0.3,K+(G-K)*(m+0.5)/3,0.35]);if(X)for(let X1 of[-3,0,3])for(let m of[1.2,3.5,Math.min(q,8)]){let w=X[0]+M[2]*X1+M[0]*0.8,b=X[1]-M[0]*X1+M[2]*0.8;A.push([w,E+m,b,3])}let{n:U,x0:F,z0:T,solid:C,crown:P,crownLow:k}=$,d=-1e4;for(let X1=0;X1<C.length;X1++){if(C[X1]>d)d=C[X1];if(P[X1]>d)d=P[X1]}let g=1.0499999999999998/Math.max(0.2,Math.hypot(M[0],M[2])),e=0,N1=0;for(let[X1,m,w,b]of A){let a=0;for(let r=g;;r+=g){let D1=X1+M[0]*r,I1=m+M[1]*r,K1=w+M[2]*r;if(I1>d)break;let j1=Math.floor((D1-F)/1.5),p=Math.floor((K1-T)/1.5);if(j1<0||p<0||j1>=U||p>=U)break;let Y1=p*U+j1;if(I1<C[Y1]+2){a=1;break}if(W&&I1<P[Y1]&&I1>k[Y1]){if(a+=0.3,a>=1){a=1;break}}}e+=a*b,N1+=b}return N1?e/N1:0}var M0=35,U0=20,J5=14,Z5=24;function X7($,J,Q,N,{turn:W=!0,maxPitch:X=M0,turnLimit:B=45,trees:V=!0,entrance:M=null}={}){let D=W?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((_)=>Math.abs(_)<=B):[0],E=[N];for(let _=Math.ceil((N+1)/5)*5;_<=X;_+=5)E.push(_);let K={azimuth:Q,pitch:N,hidden:x3($,J,Q,N,V,M),cost:0};if(K.cost=K.hidden,K.hidden<0.08)return K;for(let _ of D)for(let H of E){if(!_&&H===N)continue;let G=x3($,J,Q+_,H,V,M),q=G+0.0045*Math.abs(_)+0.006*(H-N);if(q<K.cost)K={azimuth:Q+_,pitch:H,hidden:G,cost:q}}return K}function K7($,J,Q,{entrance:N=null,aspect:W=1,free:X=1,shift:B=0,low:V=0.22,extent:M=0,least:D=22,wall:E=0,roof:K=1,over:_=K}={}){let H=J*Math.PI/180,G=Q*Math.PI/180,q=Math.sin(H),A=Math.cos(H),S=Math.cos(H),U=-Math.sin(H),F=($[0]+$[3])/2,T=($[2]+$[5])/2,C=($[3]-$[0])/2,P=($[5]-$[2])/2,k=F,d=T;if(N)[k,d]=N;else if(Math.max(C,P)>10.5){let _1=0.92*Math.min(Math.abs(q)>0.001?C/Math.abs(q):1e9,Math.abs(A)>0.001?P/Math.abs(A):1e9);k=F+q*_1,d=T+A*_1}let g=0,e=0,N1=0;for(let _1 of[$[0],$[3]])for(let c1 of[$[2],$[5]])for(let N2 of[$[1],$[4]]){let r1=_1-k,i=c1-d,W2=r1*S+i*U;g=Math.min(g,W2),e=Math.max(e,W2),N1=Math.max(N1,-(r1*q+i*A)*Math.sin(G)+(N2-$[1])*Math.cos(G))}let m=1.08*Math.min(e-g,N?90:1e9)/Math.max(W,0.8),w=N1/((0.47+V)*X),b=M||Math.max(D,m,Math.min(w,1.5*Math.max(m,40)*Math.max(1,0.75/X))),a=(E||$[4]-$[1])*Math.cos(G),r=Math.max(0,N1-a),D1=B-V*X,I1=(_1)=>Math.max(0,(0.5-D1)*_1-a)/_1,j1=[((_1)=>Math.min(r/_1,I1(_1)))(b),I1(b)];if(j1[0]>_){if(b=Math.max(D,Math.min(b,a/Math.max(0.05,0.5-D1-K))),I1(b)>K)D1=Math.min(B+0.08,0.5-K-a/b)}let p=b*W,Y1=Math.max(-p/6,Math.min(p/6,(g+e)/2)),x1=-D1*b/Math.max(0.2,Math.sin(G));return{target:[k-q*x1+S*Y1,$[1],d-A*x1+U*Y1],extent:b,entrance:[k,d],width:e-g,roof:[...j1,I1(b)]}}import*as a2 from"three";function Q7([$,J,Q,N,W,X],B){let V=-N,M=Q,D=B($,J),E=W/2,K=Math.max(2,Math.round(W/3.6)),_=[];for(let H=0;H<=K;H++){let G=-E+0.15+(W-0.3)*H/K;for(let q of[-1,1]){let A=q*(X/2-0.25),S=$+Q*G+V*A,U=J+N*G+M*A;_.push([S,Math.min(D,B(S,U)-0.03),U,G,A])}}return _}var Y7={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},g3=48,B3=0.9,G0=1.12,u4=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],V7=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],p4=[0.25,0.2,0.06,0.24,0.28,0.1],X5={...z1,bikeExtras:{value:1},bikeScale:{value:0.05}},m4=`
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
}`,c4=`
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
}`;function d4(){let $=[],J=[],Q=[],N=[];function W(H,G,q,A,S,U,F){let T=[H,G,q,A];for(let C of[0,1,2,0,2,3])$.push(...T[C]),J.push(...S),N.push(U),Q.push(...F?F[C]:[0,0])}W([-B3,0,0],[B3,0,0],[B3,G0,0],[-B3,G0,0],[0,0,1],0,[[-B3,0],[B3,0],[B3,G0],[-B3,G0]]);let X=0.31,B=1.01;W([X-0.02,B,-0.28],[X+0.02,B,-0.28],[X+0.02,B,0.28],[X-0.02,B,0.28],[0,1,0],1),W([X+0.02,B-0.025,-0.28],[X+0.02,B-0.025,0.28],[X+0.02,B+0.005,0.28],[X+0.02,B+0.005,-0.28],[1,0,0],1),W([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let V=0.47,M=0.79,D=0.8,E=0.99,K=0.17;W([V,D,-K],[M,D,-K],[M,E,-K],[V,E,-K],[0,0,-1],3),W([M,D,K],[V,D,K],[V,E,K],[M,E,K],[0,0,1],3),W([M,D,-K],[M,D,K],[M,E,K],[M,E,-K],[1,0,0],3),W([V,D,K],[V,D,-K],[V,E,-K],[V,E,K],[-1,0,0],3),W([V,D,-K],[V,D,K],[M,D,K],[M,D,-K],[0,1,0],3);let _=new a2.InstancedBufferGeometry;return _.setAttribute("position",new a2.Float32BufferAttribute($,3)),_.setAttribute("normal",new a2.Float32BufferAttribute(J,3)),_.setAttribute("uv",new a2.Float32BufferAttribute(Q,2)),_.setAttribute("part",new a2.Float32BufferAttribute(N,1)),_}function l4($,J){let Q=[],N=[],W=[],X=[0.3,0.72,0.74],B=[0.17,0.55,0.47];for(let[M,D,E,K,_,H]of $){let G=-K,q=E,A=J(M,D),F=(X1,m,w)=>[M+E*X1+G*m,A+w,D+K*X1+q*m],T=(X1)=>2.3+0.55*Math.cos(Math.PI*X1/H),C=(X1,m,w,b)=>{let a=[m[0]-X1[0],m[1]-X1[1],m[2]-X1[2]],r=[w[0]-X1[0],w[1]-X1[1],w[2]-X1[2]],D1=[a[1]*r[2]-a[2]*r[1],a[2]*r[0]-a[0]*r[2],a[0]*r[1]-a[1]*r[0]],I1=Math.hypot(...D1)||1;if(D1[1]<0)D1.forEach((K1,j1)=>D1[j1]=-D1[j1]);for(let K1 of[X1,m,w])Q.push(...K1),N.push(...b),W.push(D1[0]/I1,D1[1]/I1,D1[2]/I1)},P=(X1,m,w,b,a)=>{C(X1,m,w,a),C(X1,w,b,a)},k=_/2,d=6,g=[...Array(7)].map((X1,m)=>-H/2+H*m/6);for(let X1=0;X1<6;X1++){let[m,w]=[g[X1],g[X1+1]];P(F(-k,m,T(m)),F(k,m,T(m)),F(k,w,T(w)),F(-k,w,T(w)),X)}let e=Math.max(2,Math.round(_/3.6)),N1=Q7([M,D,E,K,_,H],J);for(let X1=0;X1<=e;X1++){let m=-k+0.15+(_-0.3)*X1/e;for(let w of[0,1]){let[,b,,,a]=N1[2*X1+w],r=b-A;P(F(m-0.045,a,r),F(m+0.045,a,r),F(m+0.045,a,T(a)),F(m-0.045,a,T(a)),B),P(F(m,a-0.045,r),F(m,a+0.045,r),F(m,a+0.045,T(a)),F(m,a-0.045,T(a)),B)}for(let w=0;w<6;w++){let[b,a]=[g[w],g[w+1]];P(F(m-0.04,b,T(b)-0.12),F(m+0.04,b,T(b)-0.12),F(m+0.04,a,T(a)-0.12),F(m-0.04,a,T(a)-0.12),B)}}for(let X1 of[-1,1]){let m=X1*(H/2-0.25);P(F(-k,m,T(m)-0.2),F(k,m,T(m)-0.2),F(k,m,T(m)-0.02),F(-k,m,T(m)-0.02),B)}}let V=new a2.BufferGeometry;return V.setAttribute("position",new a2.Float32BufferAttribute(Q,3)),V.setAttribute("color",new a2.Float32BufferAttribute(N,3)),V.setAttribute("normal",new a2.Float32BufferAttribute(W,3)),V.computeBoundingSphere(),V}var n4=()=>new a2.ShaderMaterial({uniforms:z1,vertexColors:!0,side:a2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${H8}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function D0($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function H7($,J,Q,N){let W=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",X=new a2.Group;X.name="street-life",$.add(X);let B=null,V=!1,M=null,D=null,E=null,K=null,_=!1,H=null,G="",q=()=>W?null:Y7[Q8.tier];function A(){if(V||B||!q())return;V=!0,fetch("art/environment/street-life.json").then((C)=>{if(!C.ok)throw Error("street-life");return C.json()}).then((C)=>{if(B=C,S(),H)T(...H)}).catch((C)=>{V=!1,console.warn("Street life",C)})}function S(){let C=[],P=[],k=[],d=[],g=[];for(let[w,b,a,r,D1,I1,K1,j1,p]of B.rows){let Y1=p4[I1]??0.25;for(let x1=0;x1<D1;x1++){let _1=D0(j1*31.7+x1*7.13+w*0.01);if(_1>K1)continue;let c1=D0(_1*91.3+x1),N2=D0(c1*57.1+j1),r1=w+a*x1*B.pitch+(N2-0.5)*0.08,i=b+r*x1*B.pitch,W2=p+(c1-0.5)*0.32+(N2<0.08?Math.PI:0),L2=(c1-0.5)*0.24,b1=r1+Math.cos(p)*L2,m1=i+Math.sin(p)*L2;C.push(b1),P.push(m1),k.push(Q(b1,m1)),d.push(W2);let X2=D0(j1*3.1+Math.floor(x1/6)*17.7),I2=X2<Y1,t=I2?u4[Math.floor(X2/Y1*3)%3]:V7[Math.floor(c1*V7.length*0.999)];g.push(Math.round(t[0]*255),Math.round(t[1]*255),Math.round(t[2]*255),I2||c1>0.62?255:0)}}M={px:Float32Array.from(C),pz:Float32Array.from(P),py:Float32Array.from(k),yaw:Float32Array.from(d),colour:Uint8Array.from(g),count:C.length},D=new Map;for(let w=0;w<M.count;w++){let b=Math.floor(M.px[w]/g3)+","+Math.floor(M.pz[w]/g3);if(!D.has(b))D.set(b,[]);D.get(b).push(w)}let e=d4(),N1=Y7.high.count,X1=new a2.InstancedBufferAttribute(new Float32Array(N1*4),4),m=new a2.InstancedBufferAttribute(new Uint8Array(N1*4),4,!0);if(X1.setUsage(a2.DynamicDrawUsage),m.setUsage(a2.DynamicDrawUsage),e.setAttribute("iPose",X1),e.setAttribute("iColor",m),e.instanceCount=0,E=new a2.Mesh(e,new a2.ShaderMaterial({uniforms:X5,vertexShader:m4,fragmentShader:c4,side:a2.DoubleSide})),E.frustumCulled=!1,E.visible=!1,X.add(E),B.sheds.length)K=new a2.Mesh(l4(B.sheds,Q),n4()),K.layers.enable(2),X.add(K);F()}function U(C){if(!B||_===C)return;_=C;for(let P of B.hide)for(let k of J)if(k.architecture?.replace(P,C))break}function F(){let C=q();if(K)K.visible=!!C;if(U(!!C),!C&&E)E.visible=!1;G="",N()}function T(C,P){H=[C.clone(),P];let k=q();if(!k){if(E?.visible)E.visible=!1,N();return}if(!B){A();return}let d=P/Math.max(320,innerHeight);if(X5.bikeScale.value=d,P>k.span||d>0.12){if(E.visible)E.visible=!1,N();return}X5.bikeExtras.value=k.extras&&P<260?1:0;let g=P*1.35+20,e=g*0.2,N1=[Math.round(C.x/e),Math.round(C.z/e),Math.round(Math.log2(P)*4),k.count].join("/");if(N1===G){if(!E.visible)E.visible=!0,N();return}G=N1;let X1=[],m=Math.floor((C.x-g)/g3),w=Math.floor((C.x+g)/g3),b=Math.floor((C.z-g)/g3),a=Math.floor((C.z+g)/g3);for(let j1=m;j1<=w;j1++)for(let p=b;p<=a;p++){let Y1=D.get(j1+","+p);if(!Y1)continue;for(let x1 of Y1){let _1=Math.hypot(M.px[x1]-C.x,M.pz[x1]-C.z);if(_1<g)X1.push(_1,x1)}}let r=[];for(let j1=0;j1<X1.length;j1+=2)r.push(j1);if(r.length>k.count)r=r.sort((j1,p)=>X1[j1]-X1[p]).slice(0,k.count);let D1=E.geometry,I1=D1.attributes.iPose,K1=D1.attributes.iColor;r.forEach((j1,p)=>{let Y1=X1[j1+1];I1.array.set([M.px[Y1],M.py[Y1],M.pz[Y1],M.yaw[Y1]],p*4),K1.array.set(M.colour.subarray(Y1*4,Y1*4+4),p*4)}),D1.instanceCount=r.length,I1.clearUpdateRanges(),K1.clearUpdateRanges(),I1.addUpdateRange(0,r.length*4),K1.addUpdateRange(0,r.length*4),I1.needsUpdate=K1.needsUpdate=!0,E.visible=r.length>0,N()}return D8(()=>{if(B)F();else A();if(H)T(...H)}),A(),{group:X,update:T,stats:()=>({loaded:!!B,bikes:M?.count||0,shown:E?.visible?E.geometry.instanceCount:0,sheds:B?.sheds.length||0})}}async function pJ($,J,Q,N){let W=()=>$.isConnected,X=(Z)=>$.querySelector("#"+Z),B=X("orbit-status"),V=X("view"),M=X("view")?.querySelector(".sky-wash"),D=X("orbit-canvas"),E=X("place"),K=F2.MathUtils.clamp,_=F2.MathUtils.degToRad,H=F2.MathUtils.radToDeg,G={clientWidth:0,clientHeight:0};function q(){G.clientWidth=V.clientWidth,G.clientHeight=V.clientHeight}q();let A=new URLSearchParams(location.search).get("pixel")==="1",S=window.CAMPUS,U=new Map([...window.PKU_BUILDINGS,...S.landscapes,...S.places].map((Z)=>[Z.id,Z])),F=new F2.Raycaster,T=new F2.Vector2,C,P=()=>sessionStorage;function k(){let Z=document.createElement("canvas").getContext("webgl2");return Z?.getExtension("WEBGL_lose_context")?.loseContext(),Boolean(Z)}function d(Z){Q?.(!1,Z)}let g=(Z)=>j8(Z,{tries:2,onRetry:(j,n)=>console.warn("Retrying map data",n,j?.message||j)}),e=o2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:O8}),N1=[t0("art/3d/",e),g(()=>v0()),o2("data/heritage-trees.json",{fetcher:O8}),o2("data/map-names.json",{fetcher:O8}),g(()=>v0("art/tsinghua/")),t0("art/tsinghua/",m3("catalog")),m3("places"),o2("art/environment/scene.json?v=20261203s",{fetcher:O8}),o2("art/environment/water-tiles.json",{fetcher:O8}),g(()=>F6())],X1=0,[m,w,b,a,r,D1,I1,K1,j1,p]=await Promise.all(N1.map((Z)=>Z.then((j)=>{return N?.(30+Math.round(36*++X1/N1.length),"正在载入地形与道路"),j}))),Y1=Promise.all([m.geometry,D1.geometry]),x1="cloud-campus:landmark-looks",_1=J7+"?v="+W0.revision;async function c1(){if(/(?:^|[#&?])looks=live\b/.test(location.hash))return null;let Z=!1;try{Z=localStorage.getItem(x1)===W0.revision}catch{}if(Z)try{let n=await fetch(_1,{cache:"only-if-cached",mode:"same-origin"});if(n.ok)return await $5(await n.blob())}catch{}await Y1;let j=await $5(await o2(_1,{read:"blob",tries:3}));try{localStorage.setItem(x1,W0.revision)}catch{}return j}let N2=c1().catch((Z)=>{return console.warn("Landmark looks",Z),null}),r1=1200;Y1.then(()=>Promise.race([N2,new Promise((Z)=>setTimeout(Z,r1))])).then(n5);let i=m.catalog,W2=D1.catalog,L2=(Z,j)=>Z>=w.info.bounds[0]&&j>=w.info.bounds[1]&&Z<=w.info.bounds[2]&&j<=w.info.bounds[3],b1={...w,info:{...w.info,labels:[...w.info.labels,...r.info.labels]},height:(Z,j)=>L2(Z,j)?w.height(Z,j):r.height(Z,j),set:(Z,j)=>{w.set(Z,j),r.set(Z,j)}},m1=new Set(W2.models.filter((Z)=>Z.outside).map((Z)=>Z.id));for(let Z of I1)if(!U.has(Z.id)&&!m1.has(Z.id))U.set(Z.id,{...Z,campus:"thu"});for(let Z of a){let j=U.get(Z.id);U.set(Z.id,{...j,...Z,name:Z.guide?Z.name:j?.name||Z.name,aliases:[...new Set([...Z.aliases||[],Z.name,j?.name].filter(Boolean))]})}F7(U),U.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let X2={...O7,..._7(i)};i.models=i.models.filter((Z)=>!X2[Z.id]);for(let Z of Object.keys(X2))U.delete(Z);for(let[Z,j]of[[i,w],[W2,r]])for(let n of Z.models){let F1=L5(n,j);n.origin[1]+=F1,n.bounds[1]+=F1,n.bounds[4]+=F1}try{C=await j8(()=>new F2.WebGLRenderer({canvas:D,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Z){throw K5({store:P,probe:k,reload:()=>location.reload(),card(){},stopped:()=>!W()}),Object.assign(Error("WebGL initialization failed",{cause:Z}),{code:"graphics"})}W7(C.getContext());let I2=U7(P);if(Q8.source!=="override"&&Z3.indexOf(I2?.tier)>=0&&Z3.indexOf(I2.tier)<Z3.indexOf(Q8.tier))o3(I2.tier,"recovery");let t=A&&new URLSearchParams(location.search).get("bake")==="1";if(t)for(let Z of Z3)Object.assign(u2(Z),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(t)o3("high","override");C.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let g1=new F2.WebGLRenderTarget(1,1);i5((Z)=>{let j=C.getRenderTarget();C.setRenderTarget(g1);try{return C.compileAsync(Z,M1,L1)}finally{C.setRenderTarget(j)}});let L1=new F2.Scene;L1.background=new F2.Color(15197654);let M1=new F2.OrthographicCamera(-100,100,100,-100,0.1,1e4),G1=new u0(M1,D);function Z1(Z){G1.mouseButtons.LEFT=Z?F2.MOUSE.ROTATE:F2.MOUSE.PAN,G1.mouseButtons.RIGHT=F2.MOUSE.ROTATE,X("pan-mode").setAttribute("aria-pressed",String(!Z)),X("rotate-mode").setAttribute("aria-pressed",String(Z));let j=A?"拖动平移":Z?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",n=A?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";V.setAttribute("aria-label",(A?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?n:j+"。滚轮缩放。")),$.querySelector(".hint").textContent=j+"　/　滚轮缩放　/　点击建筑定位"}X("pan-mode").onclick=()=>Z1(!1),X("rotate-mode").onclick=()=>Z1(!0),Z1(!1),G1.minPolarAngle=_(25),G1.maxPolarAngle=_(70),G1.screenSpacePanning=!1,G1.enableDamping=!1,G1.rotateSpeed=0.65,G1.zoomSpeed=1.05,G1.zoomToCursor=!0;let W1=new Map([...i.models,...W2.models].map((Z)=>[Z.id,Z]));for(let Z of U.values()){let j=Z.members?.map((n)=>W1.get(n)).filter(Boolean);if(j?.length)Z.bounds=[0,1,2].map((n)=>Math.min(...j.map((F1)=>F1.bounds[n]))).concat([3,4,5].map((n)=>Math.max(...j.map((F1)=>F1.bounds[n]))))}for(let Z of i.models)if(!U.has(Z.id))U.set(Z.id,{id:Z.id,name:G7,district:"建筑",unlisted:!0});let u=new Intl.Collator("zh-CN",{numeric:!0}),A1=new Set(S.places.map((Z)=>Z.id)),o1=new Map;for(let Z of[...U.values()].filter((j)=>!j.unlisted).sort((j,n)=>u.compare(j.name,n.name))){let j=A1.has(Z.id)?"校园地标":Z.district||"建筑";if(!o1.has(j)){let n=document.createElement("optgroup");n.label=j,o1.set(j,n)}o1.get(j).append(new Option(Z.name,Z.id))}if(o1.has("校园地标"))E.append(o1.get("校园地标"));for(let[Z,j]of o1)if(Z!=="校园地标")E.append(j);let d1=!1,t1=null,Z2=0,K2=0,k2,r2,p2="",Q2=!1,Y2,k1,_2,H2,Y,O,f=X("place-card"),V1=(Z,j)=>[39.992-j/111034.48,116.304+Z/85403.82];function $1(Z){let j=U.get(Z),n=W1.get(Z);if(n)return[n.origin[0],n.origin[2]];if(j?.bounds)return[(j.bounds[0]+j.bounds[3])/2,(j.bounds[2]+j.bounds[5])/2];if(j?.point)return j.point;let F1=x.anchor(j);return[F1.x,F1.z]}function P1(Z){let j=U.get(Z);if(!j){f.hidden=!0;return}let n=j.campus==="thu"||(j.district||"").startsWith("清华")?"清华大学":"北京大学",F1=A1.has(j.id)?"校园地标":j.district||"建筑";X("place-kicker").textContent=F1.includes("清华")||F1.includes("北大")||F1==="校园地标"?F1+" · "+n:n+" · "+F1,X("place-name").textContent=j.name;let v1=I7(j,L7(j.name,j.aliases)),u1=X("place-note");u1.textContent=v1,u1.hidden=!v1;let[y1,d2]=V1(...$1(Z));f.dataset.coords=y1.toFixed(5)+", "+d2.toFixed(5);let l2=X("place-copy");l2.lastChild.textContent="复制坐标",l2.title=f.dataset.coords,f.hidden=!1}function l(Z){if(E.value=Z,E.selectedIndex<0)E.value=""}function c(Z){if(Z===p2&&f.hidden===!Z)return;if(p2=Z,l(Z),P1(Z),Z&&!U.get(Z)?.unlisted)B2(Z)}function f1(){try{let Z=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(Z)?Z.filter((j)=>typeof j==="string"):[]}catch{return[]}}function B2(Z){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([Z,...f1().filter((j)=>j!==Z)].slice(0,5)))}catch{}}X("place-close").onclick=()=>{c(""),I(),q2(),clearTimeout(r2),r2=setTimeout(U1,100)},X("place-locate").onclick=()=>{if(p2)m2(p2)},X("place-sun").onclick=()=>{let Z=X("env-button");if(Z.getAttribute("aria-expanded")!=="true")Z.click()},X("place-copy").onclick=async()=>{let Z=X("place-copy"),j=Z.lastChild;try{await navigator.clipboard.writeText(f.dataset.coords),j.textContent="已复制"}catch{j.textContent=f.dataset.coords}clearTimeout(Z._reset),Z._reset=setTimeout(()=>{j.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(f.hidden?0:f.offsetHeight)+"px")}).observe(f);let l1=new F2.Group;L1.add(l1);let T1=k5(C),b2=w5(C.getContext()),L=r0(L1,[...w.info.trees,...r.info.trees,...K1.extraTrees||[],...K1.streetTrees||[],...K1.avenueTrees||[]],q2,b1.height,K1.forms,()=>R.invalidate(),Q8.tier==="low"?new Set(K1.streetTrees||[]):new Set,K1.hedges||[]),R=V6(L1,C,L,K1,b1.height,q2,()=>{clearTimeout(r2),r2=setTimeout(U1,180)},X,W),v={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Z)=>H2?.top(Z)},x=L6(U,W1,A1,b1,m2,X("pins"),D,[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")]),h=()=>200/M1.zoom,H1=R5(C,j1,q2),q1=()=>[...X("map-layers").querySelectorAll("select,input[type=checkbox]")].sort((Z,j)=>(Z.type==="checkbox")-(j.type==="checkbox")),s=()=>q1().map((Z)=>Z.type==="checkbox"?Z.checked:Z.value);function B1(Z){q1().forEach((j,n)=>{let F1=Z?.[n];if(j.type==="checkbox"){if(typeof F1==="boolean"&&j.checked!==F1)j.checked=F1,j.dispatchEvent(new Event("change",{bubbles:!0}))}else if(typeof F1==="string"&&j.value!==F1)[...j.parentElement.querySelectorAll("[data-value]")].find((v1)=>v1.dataset.value===F1)?.click()})}let S1=!1;async function i1(){if(S1)return;S1=!0,U1(),await K5({store:P,state:{tier:Q8.tier,layers:s(),cut:t1},probe:k,reload:()=>location.reload(),card:()=>d("graphics"),stopped:()=>!s1.lost||!W()||document.hidden}),S1=!1}let s1=M7({watching:()=>W()&&!document.hidden,onLost(){if(delete D.dataset.ready,cancelAnimationFrame(Z2),Z2=0,H1.stop(),Q8.source!=="override"){let Z=Z3.indexOf(Q8.tier);if(Z>0)o3(Z3[Z-1],"recovery")}d("context")},onRestored(){delete D.dataset.ready,S2.clear(),J2=null,T1.invalidate(),R.invalidate(),q2()},onGiveUp:i1});if(t)window.__bake={look:(Z,j,n)=>y(new F2.Vector3(Z,0,j),45,30,n),ready:()=>Q2&&Boolean(D.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:C,scene:L1,camera:M1,controls:G1,env:R,frames:T1,drawScene:(Z)=>C1(Z),render:()=>A8(),motion:(Z)=>{j2=Z}};for(let Z of["input","change"])$.addEventListener(Z,()=>T1.invalidate(),!0);function C1(Z){let j=h(),n=j>900,{farDetail:F1}=u2(),v1=n&&(F1===0||j>1500&&F1<2),u1=!v1?1:F1===0&&j>1500?4:2;w.merge(n,u1),r.merge(n,u1),L.coarse(v1),_2?.setWide(n),O?.setWide(n),Y2?.setWide(n),k1?.setWide(n),R.focus(G1.target,M1);let y1=j>=350;if(y1)Y2?.shadowPass(!0),k1?.shadowPass(!0);try{R.renderShadow(T1.damageDraw)}finally{if(y1)Y2?.shadowPass(!1),k1?.shadowPass(!1)}C.render(L1,Z)}function p1(){if(Q2&&d1&&W()&&!Z2)K2=performance.now(),Z2=requestAnimationFrame(A8)}let E1=0,J2=null,E2=null,A2=0,P2=0,w2=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],O2=new Uint8Array(4096),S2=new Map,U2=0;function t2(){let Z=C.getContext();if(!Z||C.getRenderTarget()||J2||typeof Z.fenceSync!=="function"||Z.isContextLost())return;if(M3()){if(!U2)U2=setTimeout(function u1(){if(U2=M3()?setTimeout(u1,1000):0,!U2)p1()},1000);return}if(E2!==Z)E2=Z,S2.clear();let j=D.getBoundingClientRect(),n=C.getPixelRatio(),F1=[];try{for(let u1 of w2){let y1=u1.getBoundingClientRect();if(!y1.width||y1.bottom<j.top||y1.top>j.bottom||y1.right<j.left||y1.left>j.right)continue;let d2=Math.min(32,Math.max(1,Math.round(y1.width*n))),l2=Math.min(32,Math.max(1,Math.round(y1.height*n))),v2=Math.round((y1.left-j.left+y1.width/2)*n-d2/2),x2=Math.round((j.bottom-y1.bottom+y1.height/2)*n-l2/2),C2=S2.get(u1);if(!C2)C2=Z.createBuffer(),S2.set(u1,C2),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,C2),Z.bufferData(Z.PIXEL_PACK_BUFFER,O2.byteLength,Z.STREAM_READ);else Z.bindBuffer(Z.PIXEL_PACK_BUFFER,C2);Z.readPixels(Math.max(0,v2),Math.max(0,x2),d2,l2,Z.RGBA,Z.UNSIGNED_BYTE,0),F1.push({surface:u1,buffer:C2,w:d2,h:l2})}}catch{return}finally{Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null)}if(!F1.length)return;let v1=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);Z.flush(),J2={gl:Z,sync:v1,jobs:F1,at:performance.now()},setTimeout(y2,40)}function y2(){if(!J2)return;let{gl:Z,sync:j,jobs:n,at:F1}=J2,v1=performance.now();if(Z.isContextLost()||Z!==C.getContext()){J2=null;return}if(Z.getSyncParameter(j,Z.SYNC_STATUS)!==Z.SIGNALED){if(v1-F1>C0)A2=v1+8000,T0(8000);setTimeout(y2,100);return}if((v1<A2||M3())&&v1-P2<500){setTimeout(y2,250);return}Z.deleteSync(j),J2=null;let u1=performance.now();try{for(let{surface:y1,buffer:d2,w:l2,h:v2}of n){Z.bindBuffer(Z.PIXEL_PACK_BUFFER,d2),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,O2,0,l2*v2*4);let x2=0,C2=0,N8=0;for(let w8=0;w8<l2*v2*4;w8+=16){let W8=(O2[w8]*0.299+O2[w8+1]*0.587+O2[w8+2]*0.114)/255;x2+=W8,C2+=W8*W8,N8++}let X8=x2/N8,K8=Math.sqrt(Math.max(0,C2/N8-X8*X8)),R8=X8<0.64&&(X8>0.1||K8>0.06);if(window.__orbit)(window.__orbit.chrome??={})[y1.className.split(" ")[0]]={mean:+X8.toFixed(3),sd:+K8.toFixed(3),dense:R8};if(y1.dataset.backdrop==="dense"!==R8)if(R8)y1.dataset.backdrop="dense";else delete y1.dataset.backdrop}}catch{}finally{Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null)}if(performance.now()-u1>50)A2=performance.now()+8000,T0(8000)}function q2(){T1.invalidate(),p1()}q2.damage=(Z)=>{T1.damage(Z),p1()};function A8(){if(Z2&&!t&&W()&&b2.full()){let v2=performance.now()-K2;if(v2>C0)q0(v2);Z2=requestAnimationFrame(A8);return}if(Z2)q0(performance.now()-K2);if(Z2=0,!W())return;if(!s1.canDraw(C.getContext()))return;let Z=w.thematic,j=u2(),n=Q2&&!t&&Q8.tier!=="low"&&Z.envPhysical.value&&Z.water.value&&Z.envIce.value<0.5&&h()<850&&H1.eligible(M1)?1-F2.MathUtils.smoothstep(h(),600,850):0,F1=T1.capture(M1,(v2)=>{b1.set("waterMask",!0),z1.envHeightMask.value=1;try{C1(v2)}finally{b1.set("waterMask",!1),z1.envHeightMask.value=0}},1,j.msaa,n>0?H1.reach(M1):0,!t&&Q8.tier!=="low"),v1=performance.now();if(P2=v1,clearTimeout(f8),T1.scissored&&!t)f8=setTimeout(()=>{if(!j2&&!Z2&&W()&&T1.fill())p1()},400);if(H1.present(M1,F1,n),F1.drawn)b2.push();if(v.center=G1.target,x.render(M1,V,h(),p2,v),!j2&&v1-E1>280)E1=v1,t2();if(!D.dataset.ready)D.dataset.ready="true",B.textContent="",Q?.(!0),o5();if(v.coordinates){let{x:v2,z:x2}=G1.target,[C2,N8,X8,K8]=r.info.bounds,R8=v2>=C2&&v2<=X8&&x2>=N8&&x2<=K8;X("ground-readout").textContent=(116.304+v2/85403.82).toFixed(5)+"° E　"+(39.992-x2/111034.48).toFixed(5)+"° N"+(R8?"　地形约 "+(b1.height(v2,x2)+b1.info.datum).toFixed(1)+" m":"")}let u1=H(G1.getAzimuthalAngle()),y1=90-H(G1.getPolarAngle()),d2=H(Math.atan2(Math.sin(_(u1)),Math.sin(_(y1))*Math.cos(_(u1))));X("north").style.transform="rotate("+d2+"deg)";{let v2=X("angle"),x2=Math.round(y1)+"°";if(v2.value!==x2)v2.value=x2,v2.setAttribute("aria-label","俯角 "+x2),v2.title="俯角 "+x2+"（视线与地面的夹角）"}let l2=A?"":(0.12+0.88*F2.MathUtils.smoothstep(h(),220,1500)).toFixed(2);if(M&&M.style.opacity!==l2)M.style.opacity=l2;D.dataset.azimuth=u1.toFixed(2),D.dataset.pitch=y1.toFixed(2),D.dataset.span=h().toFixed(2)}let j2=!1,s2,Z8=0,f8=0;function J1(){if(!Q2||!d1||!W()||k2)return;k2=setTimeout(()=>{if(k2=0,!W())return;M1.updateMatrixWorld();let Z=h()/Math.max(1,G.clientHeight),j=(G.clientWidth+G.clientHeight)*Z;for(let n of[w,r])n.detail(Z,G1.target,j);_2?.detail(Z),Y2?.update(M1,G,h(),p2),k1?.update(M1,G,h(),p2),H2?.update(M1,G,h()),L.update(G1.target,h(),{azimuth:G1.getAzimuthalAngle(),pitch:Math.PI/2-G1.getPolarAngle(),aspect:M1.right/M1.top}),Y?.update(G1.target,h())},j2?150:85)}function U1(){if(!W())return;let Z=new URLSearchParams;if(R.write(Z),p2)Z.set("place",p2);if(Q8.source==="override")Z.set("quality",Q8.tier);Z.set("at",[G1.target.x,G1.target.y,G1.target.z].map((n)=>n.toFixed(1)).join(",")),Z.set("orbit",[H(G1.getAzimuthalAngle()),90-H(G1.getPolarAngle()),h()].map((n)=>n.toFixed(1)).join(",")),history.replaceState(null,"","#"+Z),J?.();let j=X("pixel-link");if(j.setAttribute("data-camera-link",""),j.href="index.html?pixel=1#"+Z,X("atlas-link").href="pixel.html#"+Z,A)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Z}function I(){if(t1)t1=null,L.cut(null)}function z(){if(t1&&(p2!==t1.id||h()>320||Math.hypot(G1.target.x-t1.tx,G1.target.z-t1.tz)>45))I();z5(M1,G1,r.info.bounds),p1(),J1(),clearTimeout(r2),r2=setTimeout(U1,220)}G1.addEventListener("change",z);function y(Z,j,n,F1,v1=20){G1.maxPolarAngle=_(90-v1);let u1=_(A?45:j),y1=_(A?30:K(n,v1,65)),d2=3600;G1.target.copy(Z),M1.position.set(Z.x+d2*Math.sin(u1)*Math.cos(y1),Z.y+d2*Math.sin(y1),Z.z+d2*Math.cos(u1)*Math.cos(y1)),M1.zoom=K(200/F1,G1.minZoom,G1.maxZoom),M1.updateProjectionMatrix(),G1.update(),z()}let o=new F2.Vector2;function O1(){if(!W())return;let{clientWidth:Z,clientHeight:j}=G,n=Z/j;M1.left=-100*n,M1.right=100*n,M1.top=100,M1.bottom=-100,G1.minZoom=200/Math.max(5700,6000/n),G1.maxZoom=50;let F1=u2(),v1=A?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,F1.maxDpr,Math.sqrt(F1.pixelBudget/(Z*j)));D.style.imageRendering=A?"pixelated":"auto";let u1=C.getSize(o);if(C.getPixelRatio()!==v1||u1.x!==Z||u1.y!==j)C.setPixelRatio(v1),C.setSize(Z,j,!1);T1.invalidate(),M1.updateProjectionMatrix(),z()}G1.addEventListener("start",()=>{if(clearTimeout(s2),j2)return;j2=!0,$.classList.add("manipulating"),H2?.motion(!0),R.motion(!0)}),G1.addEventListener("end",()=>{clearTimeout(s2),s2=setTimeout(()=>{if(j2=!1,$.classList.remove("manipulating"),H2?.motion(!1),R.motion(!1),!W())return;J1(),p1()},360)});let w1=null,h1=null,V2=null,e1=()=>{return w1??=[...w.info.trees,...r.info.trees,...K1.extraTrees||[],...K1.streetTrees||[],...K1.avenueTrees||[]].map(([,Z,j,n])=>{let F1=b1.height(Z,j);return[Z,j,F1+8.3*n,F1+2.6*n,3.4*n]}),h1??=X3.flatMap((Z)=>Z.replaces.map((j)=>W1.get(j)).filter(Boolean).map((j)=>({id:j.id,bounds:j.bounds}))),{boxes:h1,trees:w1}},G2=null,g2=null;function T2(Z){if(G2)return G2[Z]||null;g2??=o2("data/building-fronts.json").then((j)=>{if(G2=j,V2&&p2===V2.id&&V2.view?.equals(M1.position)&&M1.zoom===V2.zoom)m2(V2.id)},()=>{G2={}});return}function z2(Z,j,n){if(!j||V.clientWidth>=V.clientHeight)return{};if(Z)return Z.roof?{roof:Z.roof,over:0,...Z.near?{least:Z.near}:{}}:{};return n<=Z5+1?{roof:0.25,over:0.2}:{}}function m2(Z){if(Z==="thu/avenue"){h2("avenue");return}let j=U.get(Z),n=j?.bounds?j.members.map((W8)=>W1.get(W8)).filter(Boolean):null,F1=W1.get(Z)||(n?{bounds:j.bounds}:null);if(!j)return;c(Z),V2=null,I();let v1=X3.find((W8)=>W8.place===Z&&W8.at),u1,y1;if(F1)y1=F1.bounds,u1=n?new F2.Vector3((y1[0]+y1[3])/2,y1[1],(y1[2]+y1[5])/2):new F2.Vector3(...F1.origin);else if(v1){let[W8,y8]=v1.at,i8=b1.height(W8,y8),S8=v1.radius;u1=new F2.Vector3(W8,i8+1,y8),y1=[W8-S8*0.7,i8,y8-S8*0.7,W8+S8*0.7,i8+Math.max(3,Math.min(10,S8*0.6)),y8+S8*0.7]}else u1=x.anchor(j),y1=[u1.x-3,u1.y-0.5,u1.z-3,u1.x+3,u1.y+3,u1.z+3];let d2=Math.max(0.95,V.clientWidth/V.clientHeight),l2=Math.hypot(y1[3]-y1[0],y1[5]-y1[2]),v2=y1[4]-y1[1],x2=Math.max(22,1.24*l2/d2,1.2*(l2*0.48+v2*0.85));if(!F1&&!v1)x2=Z==="relation/21716245"?320:135;let C2=n0(Z)||(n?.length?n0(n[0].id):null);if(C2?.phone&&V.clientWidth<V.clientHeight)C2={...C2,...C2.phone};let N8=!C2&&F1&&!n?T2(Z):null,X8=C2?C2.azimuth:N8?N8[2]:F1||v1?0:H(G1.getAzimuthalAngle()),K8=C2?C2.tilt:F1||v1?Z5:Math.min(45,90-H(G1.getPolarAngle())),R8=C2?.look||C2?.front||(N8?N8.slice(0,2):null);if(C2)x2=Math.max(x2,30);if(C2?.extent)x2=C2.extent;let w8=u1;if((F1||v1)&&!A){let W8=[Y2?.surfaces(),k1?.surfaces()].filter(Boolean);V2=W8.length<2||N8===void 0?{id:Z}:null;let y8=Z7({meshes:W8,...e1()},(y1[0]+y1[3])/2,(y1[2]+y1[5])/2,Math.min(260,Math.max(90,x2*1.6)),new Set([Z,...(n||[]).map((s8)=>s8.id)])),i8=!!(C2||N8);if(!i8&&F1)X8=(y1[3]-y1[0]>=y1[5]-y1[2]?[0,180]:[-90,90]).map((m8)=>[m8,x3(y8,y1,m8,K8,!1)+(m8===0||m8===-90?0:0.04)]).sort((m8,C3)=>m8[1]-C3[1])[0][0];let S8=C2?.tilt<U0,$3=S8?{azimuth:X8,pitch:Math.max(J5,K8)}:X7(y8,y1,X8,K(K8,U0,M0),{turn:!0,maxPitch:M0,turnLimit:C2?30:i8?45:90,trees:!i8,entrance:R8});if(Math.abs($3.azimuth-X8)>20)R8=null;X8=$3.azimuth,K8=$3.pitch;let v8=l8(),_8=K7(y1,X8,K8,{entrance:R8,aspect:V.clientWidth/V.clientHeight,free:v8.free,shift:(v8.bottom-v8.top)/2/v8.height,extent:C2?.extent||0,least:C2?30:22,low:C2?.low,wall:C2?.wall,...z2(C2,F1&&!n,K8)});if(window.__orbit)window.__orbit.focus={id:Z,azimuth:X8,pitch:K8,..._8};x2=_8.extent,w8=new F2.Vector3(..._8.target);let A3=C2?.look?C2.front:_8.entrance;v.focusPin=C2?.front?{id:Z,pt:new F2.Vector3(A3[0],y1[4]+1.3,A3[1])}:null;let h3=x3(y8,y1,X8,K8,!0,_8.entrance),Y3=S8||h3-x3(y8,y1,X8,K8,!1,_8.entrance)>0.05;if(Y3||C2){let s8=_(X8);t1={id:Z,x:_8.entrance[0],z:_8.entrance[1],dx:Math.sin(s8),dz:Math.cos(s8),r:S8?K(0.45*_8.extent*V.clientWidth/V.clientHeight,4,40):K(0.3*_8.width,4,14),tx:_8.target[0],tz:_8.target[2],tan:Math.tan(_(K8)),...S8?{back:6}:Y3?{}:{back:-12},length:Y3?K((S8?20:16)/Math.tan(_(K8)),25,S8?80:60):0},L.cut(t1)}}if(y(w8,X8,K8,x2,Math.min(U0,K8)),V2)V2.view=M1.position.clone(),V2.zoom=M1.zoom}let E8=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],$8=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],L8=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],G8=()=>V.clientWidth<V.clientHeight||V.clientHeight<600;function l8(){let Z=V.getBoundingClientRect(),j=0,n=0;for(let F1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let v1=F1.getBoundingClientRect();if(!v1.height||v1.bottom<Z.top||v1.top>Z.bottom)continue;if((v1.top+v1.bottom)/2-Z.top<Z.height/2){if(!F1.matches(".location")||G8()&&v1.width>0.35*Z.width)j=Math.max(j,v1.bottom-Z.top)}else n=Math.max(n,Z.bottom-v1.top)}if(!f.hidden){let F1=f.getBoundingClientRect(),v1=parseFloat(getComputedStyle(f).translate.split(" ")[1])||0;if(F1.height&&F1.width>0.5*Z.width)n=Math.max(n,Z.bottom-(F1.top-v1)+10)}return{height:Z.height,top:j,bottom:n,free:K((Z.height-j-n)/Z.height,0.45,1)}}function b8(Z,{pitch:j,from:n,to:F1,prefer:v1,side:u1,cost:y1,depth:d2=1.06}){let l2=V.clientWidth/V.clientHeight,v2=_(j),x2=null,{height:C2,top:N8,bottom:X8,free:K8}=l8();for(let $3=n;$3<=F1;$3+=5){let v8=_($3),_8=[Math.sin(v8)*Math.cos(v2),Math.sin(v2),Math.cos(v8)*Math.cos(v2)],A3=[Math.cos(v8),-Math.sin(v8)],h3=[_8[1]*-Math.sin(v8),_8[2]*Math.cos(v8)-_8[0]*-Math.sin(v8),-_8[1]*Math.cos(v8)],Y3=1/0,s8=-1/0,m8=1/0,C3=-1/0;for(let[_5,O5]of Z){let F5=_5*A3[0]+O5*A3[1],E5=_5*h3[0]+O5*h3[2];Y3=Math.min(Y3,F5),s8=Math.max(s8,F5),m8=Math.min(m8,E5),C3=Math.max(C3,E5)}let D5=Math.max((C3-m8)*d2/K8,(s8-Y3)*u1/l2),I5=D5*(1+y1*Math.abs($3-v1));if(!x2||I5<x2.cost)x2={a:$3,cost:I5,extent:D5,cx:(Y3+s8)/2,cy:(m8+C3)/2,xs:A3,up:h3}}let{xs:R8,up:w8,cx:W8}=x2,y8=x2.cy+(N8-X8)/2/C2*x2.extent,i8=R8[0]*w8[2]-R8[1]*w8[0],S8=new F2.Vector3((W8*w8[2]-R8[1]*y8)/i8,0,(R8[0]*y8-W8*w8[0])/i8);y(S8,x2.a,j,x2.extent)}function c2(){if(c(""),G8()){b8([...$8,...L8],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Z=V.clientWidth/V.clientHeight;b8(E8,{pitch:59,from:-40,to:50,prefer:10,side:Z<1?1.1:1.04,cost:Z<1?0.001:0.003})}function $2(){let Z=new URLSearchParams(location.hash.slice(1)),j=X2[Z.get("place")]||Z.get("place"),n=N7(location.hash);if(n)o3(n,"override"),Q8.source="override";if(Z.get("detail")==="lean"||Z.get("detail")==="full")B7(Z.get("detail")==="lean");R.restore(Z);let F1=Z.get("at")?.split(",").map(Number),v1=Z.get("orbit")?.split(",").map(Number);if(F1?.length===3&&v1?.length===3&&[...F1,...v1].every(Number.isFinite)&&v1[2]>0){c(U.has(j)?j:""),y(new F2.Vector3(K(F1[0],r.info.bounds[0],r.info.bounds[2]),K(F1[1],-10,100),K(F1[2],r.info.bounds[1],r.info.bounds[3])),v1[0],v1[1],v1[2],K(v1[1],J5,20));return}if(Z.get("view")==="avenue"){h2("avenue");return}if(Z.get("view")==="thu"){h2("thu");return}if(Z.get("view")==="pku"){h2("pku");return}if(Z.get("view")==="all"){c2();return}if(U.has(j)){m2(j);return}c2()}function h2(Z){if(c(""),Z==="all"){c2();return}if(Z==="avenue"){y(new F2.Vector3(575,0,-950),0,64,Math.max(3470,850*V.clientHeight/V.clientWidth));return}if(G8()){let j=V.clientWidth<V.clientHeight;if(Z==="thu")b8(L8,{pitch:55,from:-25,to:25,prefer:10,side:j?0.92:1.06,cost:0.002});else b8($8,{pitch:j?60:55,from:-10,to:40,prefer:20,side:j?0.8:1.1,cost:0.002});return}if(Z==="thu")y(new F2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*V.clientHeight/V.clientWidth));else y(new F2.Vector3(-130,0,0),38,53,Math.max(1680,2540*V.clientHeight/V.clientWidth))}X("campus-view").onchange=(Z)=>{h2(Z.target.value),Z.target.value=""},w.onChange(q2),r.onChange(q2),L1.add(w.mesh,r.mesh);let C8=0;function K3(){if(C8++,N?.(C8===2?96:85,C8===2?"正在绘制首帧":"正在组装校园建筑"),C8===2){if(R.invalidate(),Q2=!0,V2&&p2===V2.id&&V2.view?.equals(M1.position)&&M1.zoom===V2.zoom)m2(V2.id)}J1(),q2()}Y2=e0(l1,m,q2,K3,d,w.thematic,"art/3d/",W,(Z)=>U.get(Z)?.name),k1=e0(l1,D1,q2,K3,d,r.thematic,"art/tsinghua/",W,(Z)=>U.get(Z)?.name);for(let[Z,j]of[[Y2,i],[k1,W2]])for(let n of j.models)if(n.outside)Z.replace(n.id,!0);if(H2=n6(l1,[{campus:"pku",models:i.models,architecture:Y2},{campus:"thu",models:W2.models,architecture:k1}],b1.height,q2,()=>R.recast()),N2.then((Z)=>Z&&H2.adopt?.(Z,()=>Boolean(D.dataset.ready)&&!document.documentElement.classList.contains("launching"))),Y=H7(L1,[{campus:"pku",architecture:Y2},{campus:"thu",architecture:k1}],b1.height,q2),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:Y2,thuArchitecture:k1,landmarks:H2,streetLife:Y,scene:L1,camera:M1,terrain:b1.height,catalogs:[i,W2]};_2=E6(L1,w,q2,b1.height,p,r.thematic);let B8=a5();O=t5(L1,r,B8,q2),J6(_2.roads,b1.height,r.info.bounds,r,$6(),q2,()=>R.recast()),Promise.allSettled([p.heavy,B8,L.loaded]).then(l5);let n8,_3=new Promise((Z)=>{n8=Z});Promise.all([t3,_3]).then(()=>{let Z=[Y2,k1].filter((j)=>j.inView(M1)).map((j)=>j.requestAppearance());return Promise.allSettled(Z)}).then(c5),N?.(74,"正在组装校园建筑");{let Z=new F2.WebGLRenderTarget(1,1);C.setRenderTarget(Z),C.compileAsync(L1,M1).catch(()=>{}).finally(()=>Z.dispose()),C.setRenderTarget(null)}let O3=X("zone-legend"),I0=X("zone-list"),P7=[[w,_2.data.districts],[r,r.info.districts]].flatMap(([Z,j])=>j.map((n,F1)=>{let v1=[1,3,5].map((y1)=>parseInt(n.color.slice(y1,y1+2),16)/255);Z.thematic.zoneColors.value[F1].set(...v1);let u1=document.createElement("button");return u1.type="button",u1.textContent=n.name,u1.style.setProperty("--zone",n.color),I0.append(u1),u1.setAttribute("aria-pressed","false"),u1.onclick=()=>{I0.querySelectorAll("button").forEach((C2)=>C2.setAttribute("aria-pressed",String(C2===u1))),w.set("activeZone",-1),r.set("activeZone",-1),Z.set("activeZone",F1+1),c("");let[y1,d2,l2,v2]=n.bounds,x2=new F2.Vector3((y1+l2)/2,b1.height(...n.center),(d2+v2)/2);y(x2,0,64,Math.max((l2-y1)*V.clientHeight/V.clientWidth,v2-d2)*1.28+35)},{name:n.name,pt:new F2.Vector3(n.center[0],b1.height(...n.center)+2,n.center[1])}}));function Q5(){b1.set("activeZone",0),I0.querySelectorAll("button").forEach((Z)=>Z.setAttribute("aria-pressed","false")),c2()}X("drive-arrows").onchange=(Z)=>{_2.guide.visible=Z.target.checked,O.guide.visible=Z.target.checked,q2()},X("zone-all").onclick=Q5,X("districts").onchange=(Z)=>{let j=Z.target.checked;if(O3.hidden=!j,b1.set("districtView",j),v.zones=j?P7:null,j)Q5();E3(),q2()};let Y5=new F2.BufferGeometry,V5=[];for(let[Z,j]of b.points)V5.push(Z,b1.height(Z,j)+0.15,j);Y5.setAttribute("position",new F2.Float32BufferAttribute(V5,3));let f3=new F2.Points(Y5,new F2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));f3.visible=!1,f3.renderOrder=3,L1.add(f3),new ResizeObserver(()=>{q(),O1()}).observe(V),D8(()=>{O1(),J1(),q2()});function N3(Z,j=0){y(G1.target.clone(),H(G1.getAzimuthalAngle())+Z,90-H(G1.getPolarAngle())+j,h(),90-H(G1.maxPolarAngle))}function i3(Z){M1.zoom=K(M1.zoom*Z,G1.minZoom,G1.maxZoom),M1.updateProjectionMatrix(),G1.update(),z()}E.onchange=()=>{let Z=E.value;if(X("find-place").value)X("find-place").value="",P3();Z?m2(Z):c2()},X("fit").onclick=c2,X("north").onclick=()=>N3(-H(G1.getAzimuthalAngle())),X("plus").onclick=()=>i3(1.35),X("minus").onclick=()=>i3(0.7407407407407407),X("turn-left").onclick=()=>N3(-45),X("turn-right").onclick=()=>N3(45);let o8=X("map-layers"),F3=X("layers-button"),_0;function b3(Z){if(J0(o8,F3,Z),!Z)return;let j=U.get(p2),n=X("place-evidence");if(n.replaceChildren(),!j?.source)return;_0??=fetch("data/appearance-references.json").then((F1)=>{if(!F1.ok)throw Error(F1.status);return F1.json()}).catch(()=>{return _0=null,{}}),_0.then((F1)=>{let v1=F1[j.id];if(!v1||p2!==j.id||o8.hidden||!n.isConnected)return;let u1=document.createElement("p");if(u1.textContent=v1.note+" ",v1.url){let y1=document.createElement("a");y1.href=v1.url,y1.target="_blank",y1.rel="noreferrer",y1.textContent="复核资料",u1.append(y1)}n.querySelector("[data-appearance]")?.remove(),u1.dataset.appearance="",n.append(u1)}),n.append(document.createTextNode(j.name+(j.heightNote?" · "+j.heightNote:"")+"。"+(j.formNote||"")+" "));for(let[F1,v1]of[[j.source,"位置来源"],[j.guide,j.heightNote?"标高依据":"校方导览"],[j.formSource,"立面资料"]]){if(!F1||!/^https?:/.test(F1))continue;let u1=document.createElement("a");u1.href=F1,u1.target="_blank",u1.rel="noreferrer",u1.textContent=v1,n.append(u1," ")}}F3.onclick=()=>b3(F3.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Z)=>{if(!o8.hidden&&!o8.contains(Z.target)&&!F3.contains(Z.target)&&!($0()&&Z.target.closest("#orbit-canvas,#pins"))&&!Z.target.closest(".zoom,.orientation"))b3(!1)}),F3.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")b3(!1)}),o8.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")b3(!1),F3.focus()});function E3(){let Z=Number(X("basemap").value),j=Z===0,n=j&&!v.contours;X("terrain-note").hidden=!v.contours,v.flat=!n,R.physical(n&&!X("districts").checked&&!o8.querySelector("[data-layer=canopyHeights]").checked&&!o8.querySelector("[data-layer=compareWater]").checked),b1.set("baseline",Z),l1.visible=n;let F1=o8.querySelector("[data-layer=roads]").checked;if(_2.roads.visible=j&&F1,O.roads.visible=n&&F1,_2.sports.visible=j,O.sports.visible=n,L.group.visible=n&&X("trees").checked,X("trees").disabled=!n,X("outline-control").hidden=j,X("baseline-credit").hidden=j,X("raster-credit").hidden=j,X("raster-credit").textContent=Z===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Z===3)X("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Z===1)X("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Z===2)X("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";q2()}X("source-photo").addEventListener("click",()=>{let{x:Z,z:j}=G1.target,n=Math.max(55,Math.min(650,h()*0.54)),F1=[116.304+(Z-n)/85403.82,39.992-(j+n)/111034.48,116.304+(Z+n)/85403.82,39.992-(j-n)/111034.48],v1=new URLSearchParams({bbox:F1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});X("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+v1}),X("imagery-link").addEventListener("click",()=>{let{x:Z,z:j}=G1.target,n=new URL("https://www.arcgis.com/apps/mapviewer/index.html");n.search=new URLSearchParams({basemap:"satellite",center:[116.304+Z/85403.82,39.992-j/111034.48].map((F1)=>F1.toFixed(6)).join(","),level:"18"}),X("imagery-link").href=n.href}),X("basemap").onchange=E3,X("outlines").onchange=(Z)=>{b1.set("outlines",Z.target.checked),q2()},X("trees").onchange=E3,X("name-density").onchange=(Z)=>{v.density=Z.target.value,q2()},X("history-trees").onchange=(Z)=>{f3.visible=Z.target.checked,X("history-legend").hidden=!f3.visible,q2()},X("coordinates").onchange=(Z)=>{v.coordinates=Z.target.checked,X("ground-readout").hidden=!Z.target.checked,X("map-centre").hidden=!Z.target.checked,q2()},X("laser-points").onchange=(Z)=>{v.laser=Z.target.checked,q2()};for(let Z of o8.querySelectorAll("[data-layer]"))Z.onchange=()=>{let j=Z.dataset.layer;if(b1.set(j,Z.checked),j==="roads")_2.roads.visible=Z.checked&&Number(X("basemap").value)===0,O.roads.visible=_2.roads.visible&&!v.contours;if(j==="contours")v.contours=Z.checked,X("height-legend").hidden=!Z.checked,E3();if(j==="canopyHeights"||j==="compareWater")E3();if(j==="canopyHeights")X("canopy-legend").hidden=!Z.checked;if(j==="compareWater")X("water-legend").hidden=!Z.checked;q2()};X("contour-step").onchange=(Z)=>{v.interval=Number(Z.target.value),b1.set("interval",v.interval),o8.querySelector("[data-layer=contours]").checked=!0,b1.set("contours",!0),v.contours=!0,X("height-legend").hidden=!1,E3(),q2()};let T8=X("find-place"),y3=[...E.options].filter((Z)=>Z.value),H5=new Map(y3.map((Z)=>[Z.value,Z])),A7=(Z)=>!!X3.find((j)=>j.place===Z||j.replaces.includes(Z)||j.clip?.model===Z)||!!U.get(Z)?.members?.some((j)=>X3.some((n)=>n.replaces.includes(j))),C7=E7(y3.map((Z)=>U.get(Z.value)||{id:Z.value,name:Z.textContent}),{landmark:A7,featured:(Z)=>A1.has(Z.id)||!!Z.major,locate:(Z)=>{let j=W1.get(Z.id),n=j?j.origin:x.anchor(Z);return j?[n[0],n[2]]:[n.x,n.z]}}),q7=(Z,j,n)=>{let F1=!1;for(let v1=0,u1=Z.length-1;v1<Z.length;u1=v1++){let[y1,d2]=Z[v1],[l2,v2]=Z[u1];if(d2>n!==v2>n&&j<(l2-y1)*(n-d2)/(v2-d2)+y1)F1=!F1}return F1},B5=(Z,j)=>{let n=new F2.Vector3(Z,0,j).project(M1);return Math.abs(n.x)<1&&Math.abs(n.y)<1},T7=()=>{let{x:Z,z:j}=G1.target;if(B5(-450,150)&&B5(2100,-1100))return{campus:null};return{campus:q7(L8,Z,j)?"thu":"pku",at:[Z,j]}},N5={thu:"清华",pku:"北大"},L3=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),Y8=X("place-matches"),O0=new Map(y3.map((Z)=>[Z,Z.parentElement])),s3=!1;function W5(Z){if(!Z)return;if(T8.value="",Y8.hidden=!0,P3(),m2(Z.value),T8.blur(),Y8.contains(document.activeElement))V.focus({preventScroll:!0})}function P3(){let Z=T8.value.trim().toLowerCase(),j=T7(),n=Z?C7(Z,j).map((v1)=>H5.get(v1.id)):y3,F1=Z?[]:f1().map((v1)=>H5.get(v1)).filter(Boolean);if(!Y8.hidden)Y8.hidden=!Z&&!F1.length;if((Z||F1.length)&&document.activeElement===T8){Y8.replaceChildren();let v1=new Map;if(!Z)v1.set("最近",F1);for(let u1 of Z?n.slice(0,8):[]){let y1=U.get(u1.value)?.campus==="thu"?"thu":"pku",d2=O0.get(u1).label,l2=y1===j.campus||d2.includes(N5[y1])?d2:d2+" · "+N5[y1];if(!v1.has(l2))v1.set(l2,[]);v1.get(l2).push(u1)}for(let[u1,y1]of v1){let d2=document.createElement("div");d2.className="match-section",d2.setAttribute("role","presentation"),d2.textContent=u1,Y8.append(d2);for(let l2 of y1){let v2=document.createElement("button");v2.type="button";let x2=document.createElement("i"),C2=document.createElement("span"),N8=document.createElement("b");x2.className="match-glyph",x2.setAttribute("aria-hidden","true"),x2.innerHTML=S5(l2.textContent,O0.get(l2).label);let X8=U.get(l2.value),K8=D7(X8||{name:""})?.name;N8.textContent=l2.textContent+(K8&&!X8.name.includes(K8)?" · "+K8:""),C2.append(N8),v2.append(x2,C2),v2.title=N8.textContent,v2.setAttribute("aria-label",N8.textContent+"，"+u1),v2.onclick=()=>W5(l2),Y8.append(v2)}}if(Z&&!n.length){let u1=document.createElement("p");u1.textContent="没有匹配的地点",Y8.append(u1)}if(!L3.matches){let u1=T8.closest(".location");Y8.style.top=u1.offsetTop+u1.offsetHeight+8+"px",Y8.style.left=u1.offsetLeft+"px",Y8.style.width=Math.max(u1.offsetWidth,340)+"px"}Y8.hidden=!1}if(!L3.matches||s3){if(Z||s3){for(let v1 of o1.values())v1.replaceChildren();for(let v1 of L3.matches?y3:n)O0.get(v1).append(v1)}s3=!!Z&&!L3.matches,E.options[0].textContent=Z&&!n.length?"没有匹配的地点":"浏览校园",l(s3?"":p2)}return n[0]}function M5(){if(L3.matches&&document.activeElement===T8)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",M5),T8.onfocus=()=>{M5(),P3()},T8.oninput=P3,T8.onkeydown=(Z)=>{if(Z.isComposing)return;if(Z.key==="Enter")W5(P3()),Z.preventDefault();if(Z.key==="ArrowDown"&&!Y8.hidden)Z.preventDefault(),Y8.querySelector("button")?.focus();if(Z.key==="Escape")Y8.hidden=!0,T8.blur()};let U5=(Z)=>{if(!Y8.contains(Z.relatedTarget)&&Z.relatedTarget!==T8)Y8.hidden=!0};T8.addEventListener("focusout",U5),Y8.addEventListener("focusout",U5),Y8.onkeydown=(Z)=>{if(Z.key==="Escape"){T8.focus(),Y8.hidden=!0;return}if(Z.key==="ArrowDown"||Z.key==="ArrowUp"){Z.preventDefault();let j=[...Y8.querySelectorAll("button")],n=j.indexOf(Z.target);(Z.key==="ArrowDown"?j[n+1]:j[n-1]||T8)?.focus()}},L3.addEventListener("change",()=>{Y8.hidden=!0,P3()});let Q3=null;D.addEventListener("pointerdown",(Z)=>{Q3=Z.isPrimary&&Z.button===0&&!Z.shiftKey?[Z.clientX,Z.clientY]:null}),D.addEventListener("pointercancel",()=>Q3=null),D.addEventListener("pointermove",(Z)=>{if(Q3&&Math.hypot(Q3[0]-Z.clientX,Q3[1]-Z.clientY)>4)Q3=null});function G5(Z,j){if(!Q2||!l1.visible)return;let n=D.getBoundingClientRect();T.set((Z-n.left)/n.width*2-1,1-(j-n.top)/n.height*2),F.setFromCamera(T,M1);let F1=[Y2.pick(F),k1.pick(F),H2.pick(F)].filter(Boolean).sort((v1,u1)=>v1.distance-u1.distance)[0];if(F1)m2(F1.id)}D.addEventListener("pointerup",(Z)=>{if(Q3)G5(Z.clientX,Z.clientY);Q3=null});let R7=C5(D,{read:()=>({x:G1.target.x,z:G1.target.z,heading:H(G1.getAzimuthalAngle()),pitch:90-H(G1.getPolarAngle()),span:h()}),apply:(Z)=>y(new F2.Vector3(Z.x,G1.target.y,Z.z),Z.heading,Z.pitch,Z.span),limits:()=>({min:200/G1.maxZoom,max:200/G1.minZoom}),fixed:()=>A,start:()=>G1.dispatchEvent({type:"start"}),end:()=>G1.dispatchEvent({type:"end"}),pick:G5});if(window.addEventListener("keydown",(Z)=>{if(!W()||Z.target.closest?.("select,input,a,button")||Z.ctrlKey||Z.metaKey)return;switch(Z.key){case"ArrowLeft":N3(-10);break;case"ArrowRight":N3(10);break;case"ArrowUp":N3(0,5);break;case"ArrowDown":N3(0,-5);break;case"+":case"=":i3(1.25);break;case"-":i3(0.8);break;case"Home":c2();break;default:return}Z.preventDefault()}),D.addEventListener("webglcontextlost",(Z)=>{Z.preventDefault(),s1.lose()}),D.addEventListener("webglcontextrestored",()=>s1.restore()),document.addEventListener("visibilitychange",()=>{if(document.hidden)s1.sleep();else s1.wake()}),I2)B1(I2.layers);return{resume(Z){s1.wake();let j=new URLSearchParams(location.search).get("pixel")==="1",n=j&&new URLSearchParams(location.search).get("panel")==="weather"&&(!d1||Z);A=j,G1.enableRotate=!A,$.classList.toggle("fixed-projection",A),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",A);for(let u1 of $.querySelectorAll("nav a"))if(u1.dataset.resume===(A?"pixel":"orbit"))u1.setAttribute("aria-current","page");else u1.removeAttribute("aria-current");if(A)Z1(!1);else Z1(X("rotate-mode").getAttribute("aria-pressed")==="true");if(X("north").disabled=A,A)document.title="云上校园 · 等距模式";clearTimeout(Z8),R.resume(),q(),O1();let v1=!d1;if(v1)y(new F2.Vector3,40,34,320),d1=!0,Z=!0;if(Z)$2();if(v1&&I2?.cut?.id===p2)t1=I2.cut,L.cut(t1);if(n8(),n&&X("env-panel").hidden)X("env-button").click();U1(),J1(),q2()},suspend(){if(R7.cancel(),R.suspend(),clearTimeout(Z8),Z8=setTimeout(()=>T1.release(),1e4),H1.release(),clearTimeout(s2),j2=!1,$.classList.remove("manipulating"),H2?.motion(!1),R.motion(!1),clearTimeout(r2),clearTimeout(k2),k2=0,cancelAnimationFrame(Z2),Z2=0,b3(!1),X("env-button").getAttribute("aria-expanded")==="true")X("env-button").click()},flush:U1}}export{pJ as mountOrbit};
