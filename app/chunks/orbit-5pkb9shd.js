import{a as X3,b as x5,c as P7,d as E7,e as A7,f as C7,g as T7,h as q7,i as R7,j as S7}from"./app-2qn521mt.js";import{oa as D0,pa as j8,qa as n2,ra as O7,sa as F7,ta as N5,ua as L7}from"./app-8aqk7bvz.js";import{Aa as I3,Ba as f0,va as g0,wa as B6,xa as l3,ya as _3}from"./app-ppmaqxpd.js";import{Pa as Q0,Qa as Q3,Ra as Y8,Sa as u2,Ta as D7,Ua as s3,Va as I8,Wa as I7,Xa as _7,Za as Y0}from"./app-kv2ryv9n.js";import{uc as Y1}from"./app-9dshmjx3.js";function q5($,J){let Y=J.info.offsets[$.id]??J.height($.origin[0],$.origin[2]),[U,M,Q,W,V,D]=$.bounds;if((W-U)*(D-Q)<30&&V-M<8){let I=[0,0.5,1].flatMap((X)=>[0,0.5,1].map((_)=>J.height(U+(W-U)*X,Q+(D-Q)*_))),E=M+Y-Math.max(...I);if(E>0.15)Y-=E}return Y}function R5($,J,Y,U,M){let Q=Y.heading*Math.PI/180,W=Y.span/M,V=($-U/2)*W,D=(J-M/2)*W/Math.sin(Y.pitch*Math.PI/180);return[V*Math.cos(Q)+D*Math.sin(Q),D*Math.cos(Q)-V*Math.sin(Q)]}function S5([$,J]){let Y=J.x-$.x,U=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(Y,U)),angle:Math.atan2(U,Y)}}function g7($,J,Y){if(Y)return"transform";let[U,M]=J.map((V,D)=>({x:V.x-$[D].x,y:V.y-$[D].y})),Q=Math.hypot(U.x+M.x,U.y+M.y)/2,W=Math.hypot(U.x-M.x,U.y-M.y)/2;if(Q>=5&&Q>W*1.4&&U.x*M.x+U.y*M.y>0)return"orbit";if(W>=5)return"transform";return null}function f7($,J,Y,U,M,Q,W,V){let D={...$},I=J[0],E=Y[0];if(Y.length===2){if(I=S5(J),E=S5(Y),U==="orbit")return D.heading-=(E.x-I.x)*0.3,D.pitch=Math.max(20,Math.min(65,$.pitch-(E.y-I.y)*0.22)),D;D.span=Math.min(V.max,Math.max(V.min,$.span*I.distance/E.distance));let N=E.angle-I.angle;if(!M)D.heading+=Math.atan2(Math.sin(N),Math.cos(N))*180/Math.PI}let X=R5(I.x,I.y,$,Q,W),_=R5(E.x,E.y,D,Q,W);return D.x+=X[0]-_[0],D.z+=X[1]-_[1],D}function j5($,{read:J,apply:Y,limits:U,fixed:M,start:Q,end:W,pick:V}){let D=new Map,I=[],E=[],X=null,_=null,N=0,G=()=>Array.from(D.values());function S(){if(cancelAnimationFrame(N),N=0,!D.size||D.size>2)return;let P=G();if(P.every((k,h)=>k.x===I[h].x&&k.y===I[h].y))return;if(P.length===2){let k=g7(E,P,M());if(k)X=k,E=P;if(!X)return}if(P.length===1&&_)return;Y(f7(J(),I,P,X,M(),$.clientWidth,$.clientHeight,U())),I=P}function q(){I=G(),E=I,X=null}function A(P){let k=$.getBoundingClientRect();return{x:P.clientX-k.left,y:P.clientY-k.top}}function H(P){if(P.pointerType!=="touch")return;P.stopImmediatePropagation(),S();let k=A(P);if(_=D.size===0?k:null,!D.size)Q();D.set(P.pointerId,k),$.setPointerCapture(P.pointerId),q()}function B(P){if(!D.has(P.pointerId))return;P.stopImmediatePropagation();let k=A(P);if(_&&Math.hypot(_.x-k.x,_.y-k.y)>4)_=null;if(D.set(P.pointerId,k),!N)N=requestAnimationFrame(S)}function C(P){if(!D.has(P.pointerId))return;if(P.stopImmediatePropagation(),P.type==="pointerup")B(P);else _=null;if(S(),D.delete(P.pointerId),q(),!D.size){if(W(),_)V(P.clientX,P.clientY)}_=null}function T(){cancelAnimationFrame(N),N=0,_=null;let P=[...D.keys()];D.clear(),q();for(let k of P)if($.hasPointerCapture(k))$.releasePointerCapture(k);if(P.length)W()}for(let[P,k]of Object.entries({pointerdown:H,pointermove:B,pointerup:C,pointercancel:C,lostpointercapture:C}))$.addEventListener(P,k,!0);return window.addEventListener("blur",T),{cancel:T}}import*as J8 from"three";var U3=[-2700,-4200,4400,2400];import*as o2 from"three";var j1={envSun:{value:new o2.Vector3(0,1,0)},envBeam:{value:new o2.Vector3(1,1,1)},envSky:{value:new o2.Vector3(0.7,0.7,0.7)},envGround:{value:new o2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new o2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLandMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new o2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new o2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new o2.Vector4},envPhenology:{value:new o2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new o2.Vector3},envGlow:{value:new o2.Vector3},envFocus:{value:new o2.Vector3},envEye:{value:new o2.Vector3(0,0,1)},envAlong:{value:1},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new o2.Matrix4},envNearInfo:{value:new o2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new o2.Matrix4},envTopInfo:{value:new o2.Vector4(640,200,0,0)},envHeightMask:{value:0}},y7=[0.085,0.16,0.33],h7=[0.05,0.06,0.07];function C0($,J){let Y=Math.max($,-3),U=1/(Math.sin(Y*Math.PI/180)+0.15*Math.pow(Y+3.885,-1.253));return y7.map((M,Q)=>Math.exp(-(M+h7[Q]*(1+4*J))*U))}var z5=($,J,Y)=>{return $=Math.min(1,Math.max(0,($-J)/(Y-J))),$*$*(3-2*$)},T0=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function q0({alt:$,cloud:J,rain:Y,snow:U,haze:M,day:Q,twilight:W,daylight:V}){let D=(c,w)=>Math.exp(-(((Q-c)/w)**2)),I=D(205,60),E=D(15,50)+D(365,50),X=0.08+0.1*I-0.03*E+0.6*M+0.15*Y,_=C0(60,X),N=C0(Math.max($,-1),X).map((c,w)=>(c/_[w])**0.6),G=C0(Math.max($,6),X).map((c,w)=>(c/_[w])**0.6),S=T0(G),q=[1.42,0.88,0.47],A=1-z5($,-1,7),H=G.map((c,w)=>c/S*(1-A)+q[w]*A),B=z5($,-1,0.6),C=Math.max(T0(N),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),T=0.92+0.06*V,P=H.map((c)=>T*c*C*B*(1-J*0.94)),k=J*W*(0.19+0.08*V-0.03*Y+0.1*U),h=(0.72-0.14*V*(1-J))*(1-J)+J,g=[(0.46+0.1*W+0.3*V)*h+k,(0.55+0.09*W+0.255*V)*h+k*0.97,(0.69+0.03*W+0.22*V)*h+k*0.9],n=T0(g),W1=Math.min(1,X*0.9+M*0.6);g=g.map((c,w)=>c*(1-W1)+n*[1.03,1,0.96][w]*W1);let X1=g.map((c,w)=>c*[0.7,0.66,0.56][w]+P[w]*0.16*[1,0.96,0.88][w]);return{beam:P,sky:g,ground:X1}}function k5($,J,Y){let U=null,M=0,Q=new o2.OrthographicCamera;Q.layers.set(2);let W=new o2.Color(16777215);return{render(V,D,I,E){if(M!==I)U?.dispose(),U=new o2.WebGLRenderTarget(I,I,{minFilter:o2.NearestFilter,magFilter:o2.NearestFilter,generateMipmaps:!1}),M=I;let X=new o2.Box3().setFromPoints(D),_=X.getCenter(new o2.Vector3);Q.position.set(_.x,X.max.y+10,_.z),Q.up.set(0,0,-1),Q.lookAt(_.x,X.min.y,_.z),Q.updateMatrixWorld();let N=Math.max(X.max.x-X.min.x,X.max.z-X.min.z);Object.assign(Q,{left:-N/2,right:N/2,top:N/2,bottom:-N/2,near:1,far:X.max.y-X.min.y+20}),Q.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),J.envTopInfo.value.set(N,Q.far-Q.near,0,0);let{background:G,overrideMaterial:S}=V,q=$.getRenderTarget();V.background=W,V.overrideMaterial=Y;let A=(H)=>{$.setRenderTarget(H),$.render(V,Q)};if(E)E(U,A);else A(U);$.setRenderTarget(q),V.overrideMaterial=S,V.background=G,J.envTop.value=U.texture},dispose(){U?.dispose(),J.envTop.value=null}}}var K8=`
#include <packing>
uniform sampler2D envShadow,envLampMap,envCityMap,envLandMap,envTop;
// City map (4 m texels close up): cubic B-spline in four bilinear taps. Read bilinearly, its road,
// campus and land masks drew 45° chamfered stair steps one texel wide wherever a mask edge runs
// across the grid (燕东园 at 60 m and 315 m, r60); the B-spline gives smooth, round contours.
// Mip selection keeps the plain derivatives of uv, so far views read the same.
vec3 citySample(vec3 p){
  vec2 uv=(p.xz-vec2(${X3[0]}.0,${X3[1]}.0))/vec2(${X3[2]-X3[0]}.0,${X3[3]-X3[1]}.0);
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
uniform vec3 envSun,envBeam,envSky,envGround,envHaze,envGlow,envFocus,envEye;uniform float envAlong;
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
  float away=clamp(.30+envAlong*dot(p-envFocus,envEye)/max(170.,envSpan*1.35),0.,1.);
  // No span-driven aerial haze: it whitened the overview (up to 23 % toward envHaze) and made
  // every colour shift with zoom. Weather haze below remains.
  float aerial=0.;
  // Fog and haze thicken with depth even in a close view (the far bank of the moat whitens
  // behind 西门), not only with the map extent.
  float depth=clamp(.40+envAlong*dot(p-envFocus,envEye)/max(120.,envSpan*.9),0.,1.);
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
  // Without a sun the colours carry the picture: photos on an overcast day keep them as deep as in shade.
  color=mix(vec3(dot(color,vec3(.3,.59,.11))),color,1.10+.14*envWeather.x*(1.-envDark));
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
`;var u7=40;function w5($,J,Y){let U=new J8.Scene,M=new J8.Camera,Q=new J8.Frustum,W=new J8.Matrix4,V=J.map(([B,C])=>new J8.Box3(new J8.Vector3(B,-12,C),new J8.Vector3(B+64,20,C+64))),D=matchMedia("(prefers-reduced-motion: reduce)"),I={...j1,frame:{value:null},crop:{value:new J8.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new J8.Matrix4},upUV:{value:new J8.Vector2},ceiling:{value:1},texel:{value:new J8.Vector2(1,1)}},E=new J8.Vector4,X=new J8.ShaderMaterial({uniforms:I,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),_=new J8.Mesh(new J8.PlaneGeometry(2,2),X);_.frustumCulled=!1,U.add(_);let N,G;function S(){clearTimeout(N),cancelAnimationFrame(G)}function q(){if(document.hidden||!I.frame.value)return;if(I.seconds.value=performance.now()/1000,$.render(U,M),I.waves.value>0&&!D.matches)N=setTimeout(()=>{G=requestAnimationFrame(q)},40)}function A(B){return B.updateMatrixWorld(),Q.setFromProjectionMatrix(W.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse)),V.some((C)=>Q.intersectsBox(C))}function H(){if(S(),!document.hidden)Y()}return D.addEventListener("change",H),document.addEventListener("visibilitychange",H),{reach(B){return B.updateMatrixWorld(),E.set(0,1,0,0).applyMatrix4(B.matrixWorldInverse),2*u7*Math.abs(E.y)},eligible(B){return!D.matches&&!document.hidden&&A(B)},present(B,C,T){S(),I.frame.value=C.texture,I.crop.value.copy(C.crop),I.ceiling.value=C.ceiling??1;let P=C.texture.image;if(P?.width)I.texel.value.set(1/P.width,1/P.height);I.waves.value=T,I.toWorld.value.multiplyMatrices(B.matrixWorld,B.projectionMatrixInverse),E.set(0,1,0,0).applyMatrix4(B.matrixWorldInverse).applyMatrix4(B.projectionMatrix),I.upUV.value.set(E.x*0.5,E.y*0.5),q()},stop:S,release(){S(),I.frame.value=null}}}var x8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",p7={gate:x8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:x8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:x8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:x8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:x8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:x8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:x8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:x8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:x8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:x8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:x8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:x8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:x8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},m7=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function c7($="",J=""){for(let Y of[$,J])for(let[U,M]of m7)if(M.test(Y))return U;return"pin"}function v5($,J){return p7[c7($,J)]}function g5($,J,Y){let[U,M,Q,W]=x5.bounds,V=360,D=J.getAzimuthalAngle(),I=J.getPolarAngle(),E=Math.sin(D),X=Math.cos(D),_=Math.max(0.1,Math.cos(I)),N=Math.sin(I)/_,G=($.right-$.left)/($.top-$.bottom),S=G*Math.abs(X)+Math.abs(E)/_,q=G*Math.abs(E)+Math.abs(X)/_,A=Math.min((Q-U-720)/S,(W-M-720)/q),H=Math.min(($.top-$.bottom)/$.zoom,A),B=J.target,C=(c,w,f)=>Math.max(w,Math.min(f,c));B.y=C(B.y,-10,100);let T=H*S/2,P=H*q/2,k=B.y*N*E,h=B.y*N*X;B.x=C(B.x,Math.max(Y[0],U+360+T+k),Math.min(Y[2],Q-360-T+k)),B.z=C(B.z,Math.max(Y[1],M+360+P+h),Math.min(Y[3],W-360-P+h));let g=H*0.65*N+500,n=Math.max(3600,g+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(n).add(B);let W1=($.top-$.bottom)/H,X1=n+g+400;if(Math.abs($.zoom-W1)>0.0000000001||Math.abs($.far-X1)>0.001)$.zoom=W1,$.far=X1,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as P8 from"three";function f5($){let J=new P8.OrthographicCamera,Y=new P8.Matrix4,U=new P8.Matrix4,M=new P8.Vector2,Q=new P8.Vector4,W={texture:null,crop:Q,drawn:!1,ceiling:1},V=new Map,D=null,I="",E=!1,X=!1,_=!1,N=[0,0,0,0],G=[],S=new P8.Vector3;function q(H,B){let C=1/0,T=1/0,P=-1/0,k=-1/0;for(let h of G)for(let g=0;g<8;g++){S.set(g&1?h.max.x:h.min.x,g&2?h.max.y:h.min.y,g&4?h.max.z:h.min.z).applyMatrix4(U);let n=(S.x+1)/2*H,W1=(S.y+1)/2*B;C=Math.min(C,n),T=Math.min(T,W1),P=Math.max(P,n),k=Math.max(k,W1)}return C=Math.max(N[0],Math.floor(C)-2),T=Math.max(N[1],Math.floor(T)-2),P=Math.min(N[2],Math.ceil(P)+2),k=Math.min(N[3],Math.ceil(k)+2),P>C&&k>T?[C,T,P-C,k-T]:null}function A(H){Y.copy(U).multiply(H.matrixWorld).multiply(H.projectionMatrixInverse);let B=Y.elements;Q.set(B[0],B[5],(1+B[12]-B[0])/2,(1+B[13]-B[5])/2)}return{get damageDraw(){return Boolean(W.damageDraw)},invalidate(){E=!1,G.length=0},damage(H){if(!E)return;for(let B of H)G.push(B.clone())},get scissored(){return E&&_},fill(){if(!E||!_)return!1;return E=!1,X=!1,!0},release(){for(let H of V.values())H.dispose();V.clear(),D=null,I="",W.texture=null,E=!1},capture(H,B,C=1,T=4,P=0,k=!1){if(H.updateMatrixWorld(),$.getDrawingBufferSize(M),C<1)M.set(Math.max(1,Math.round(M.x*C)),Math.max(1,Math.round(M.y*C)));T=Math.min(T,$.capabilities.maxSamples);let h=C+"/"+T;if(h!==I)I=h,E=!1,D=V.get(I)||null;W.drawn=!1;let g=0.87,n=Math.ceil(M.y*(1/g-1)/2),W1=P||k?Math.ceil(M.y*0.75):0,X1=(H.top-H.bottom)/H.zoom/M.y,c=P?Math.min(n+W1,Math.max(n,Math.ceil(P/X1))):0,w=M.x+2*Math.ceil(M.x*(1/g-1)/2),f=M.y+2*n+W1;if(!D){D=new P8.WebGLRenderTarget(w,f,{minFilter:P8.LinearFilter,magFilter:P8.LinearFilter,generateMipmaps:!1,samples:T}),V.set(I,D);for(let[m,K1]of V)if(V.size>2&&K1!==D)K1.dispose(),V.delete(m)}else if(D.width!==w||D.height!==f)D.setSize(w,f),E=!1;if(E)A(H);if(E)Q.z=Math.round(Q.z*w)/w,Q.w=Math.round(Q.w*f)/f;let t=Q.z*w,a=Q.w*f,I1=t+Q.x*w,U1=Math.min(f,a+Q.y*f+c),J1=16,z1=!E||J.quaternion.angleTo(H.quaternion)>0.000001||Math.abs(Q.x*w/M.x-1)>0.00001||Math.abs(Q.y*f/M.y-1)>0.00001;if(z1||t<N[0]+(P&&N[0]>0?J1:0)-0.001||a<N[1]-0.001||I1>N[2]-(P&&N[2]<w?J1:0)+0.001||U1>N[3]+0.001||a+Q.y*f>N[3]+0.001){J.copy(H),J.left*=w/M.x,J.right*=w/M.x;let m=H.top+H.bottom+W1*(H.top-H.bottom)/M.y/H.zoom,K1=(H.top-H.bottom)*(M.y+2*n+W1)/M.y/2;J.top=m/2+K1,J.bottom=m/2-K1,J.updateProjectionMatrix(),J.updateMatrixWorld(),U.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let x1=(w-M.x)/2,_1=X&&z1;_=_1;let c1=P?Math.min(f,2*n+M.y+c):f-W1;if(_1)N.splice(0,4,Math.max(0,x1-(P?J1:0)),n,Math.min(w,x1+M.x+(P?J1:0)),P?c1:n+M.y);else N.splice(0,4,0,0,w,c1);let W2=$.getRenderTarget();D.scissor.set(N[0],N[1],N[2]-N[0],N[3]-N[1]),D.scissorTest=_1,$.setRenderTarget(D);try{B(J)}finally{D.scissorTest=!1,D.scissor.set(0,0,w,f),$.setRenderTarget(W2)}E=!0,W.drawn=!0,G.length=0,A(H),X=!0}else if(G.length){let m=q(w,f);if(G.length=0,m){let K1=$.getRenderTarget();D.scissor.set(...m),D.scissorTest=!0,$.setRenderTarget(D),W.damageDraw=!0;try{B(J)}finally{W.damageDraw=!1,D.scissorTest=!1,D.scissor.set(0,0,w,f),$.setRenderTarget(K1)}W.drawn=!0}X=!1}else X=!1;return W.texture=D.texture,W.ceiling=N[3]/f,W}}}function b5($,J=1){let Y=[];return{push(){if(typeof $.fenceSync!=="function"||$.isContextLost())return;let U=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);if(U)Y.push({sync:U,at:performance.now()}),$.flush()},full(){if($.isContextLost())Y.length=0;while(Y.length){let{sync:U,at:M}=Y[0];if($.getSyncParameter(U,$.SYNC_STATUS)!==$.SIGNALED&&performance.now()-M<5000)break;$.deleteSync(U),Y.shift()}return Y.length>J}}}import*as f2 from"three";import*as d5 from"three";var y5={"art/3d/campus-first.bin.gz":{revision:"fda55b3ee654c899",scale:0.06,sha:"db1303053fd512be",source:"art/3d/catalog.json",triangles:29545},"art/3d/geography-first.webp":{revision:"1b94a17f9c8bd08a",sha:"44e3151bb5a63ef3",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"8612b568710a4b24",sha:"0dd21f9a2eaaec27",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"85965cd9deb3eecf",sha:"381e8d171cccb149",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"f563ee4405538834",sha:"6ce0f7f88e5196db",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"0e355544d0266bf1",sha:"3848968e363a1bb8",source:"art/tsinghua/terrain.dat"}};var j0=250,t3=0,h5=0,R0=0,u5=-1/0,c3=new Set;function p5(){u5=performance.now()}function m5(){let $=performance.now();for(let J of c3)if($-J.seen>2000)c3.delete(J);return c3.size>0}function z0($){if($>250)t3=3,h5=performance.now()+Math.min(30000,Math.max(2000,3*$));else t3=Math.max(0,t3-1)}function k0($){R0=Math.max(R0,performance.now()+$)}var S0=0;try{new PerformanceObserver(($)=>{for(let J of $.getEntries())if(J.duration>=500)S0=Math.max(S0,J.startTime+J.duration+Math.min(20000,4*J.duration))}).observe({type:"longtask"})}catch{}function G3(){let $=performance.now();return t3>0&&$<h5||$<R0||$<S0}function R3($,J,Y){if(l7($,J,Y)>=Y)return c3.delete($),Y;return $.seen=performance.now(),c3.add($),$.progress}function l7($,J,Y){if($.last===void 0)return $.first=J,$.last=J,$.elapsed=0,$.progress=G3()?Y:0;let U=J-$.last;if(U>250||$.first<=u5)return Y;return $.elapsed=($.elapsed||0)+Math.min(50,Math.max(0,U)),$.last=J,$.progress=Math.max($.elapsed,Math.max(0,J-$.first)*Y/Math.max(1000,Y))}function F8($,J){let Y=globalThis.campusEarly,U=Y?.get($);if(U)return Y.delete($),U;return fetch($,J)}function w0($){let J=y5[$]?.revision;return J?$+"?v="+J:$}function S3($){let J=w0($);return globalThis.campusEarly?.has(J)?J:null}function e3(){let $;return{promise:new Promise((Y)=>{$=Y}),open:$}}var l5=e3(),o5=e3(),n5=e3(),$0=l5.promise,g8=o5.promise,o7=n5.promise;function i5(){o5.open()}var D3=g8.then(()=>a8()),s5=e3(),j3=s5.promise.then(()=>a8());function r5(){s5.open()}function a5(){l5.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function t5(){n5.open()}var a8=()=>o7.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)})),c5=Promise.resolve();function N3($){let J=c5.then(()=>new Promise((Y)=>{if(!m5()||document.hidden){setTimeout(Y,0);return}p5(),requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(Y,0)))})).then($);return c5=J.catch(()=>{}),J}async function n7($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let Y=URL.createObjectURL($);try{let U=new Image;return U.src=Y,await U.decode(),U}finally{URL.revokeObjectURL(Y)}}async function B8($,{priority:J,cache:Y,flipY:U=!1}={}){let M={...J&&{priority:J},...Y&&{cache:Y}},Q=await(J||Y?fetch($,M):F8($));if(!Q.ok)throw Error($+" "+Q.status);let W=await n7(await Q.blob(),U),V=new d5.Texture(W);return V.flipY=U&&!(globalThis.ImageBitmap&&W instanceof ImageBitmap),V.needsUpdate=!0,V}import*as T8 from"three";function d3($,J,Y,U){let M=Y.reduce((G,S)=>G+S.position.length/3,0),Q=Object.fromEntries(Object.entries(U).map(([G,S])=>[G,new Float32Array(M*S)])),W=Object.fromEntries(Object.entries(Q).map(([G,S])=>[G,new T8.BufferAttribute(S,U[G])])),V=()=>{let G=new T8.BufferGeometry;for(let[S,q]of Object.entries(W))G.setAttribute(S,q);return G},D=[],I=Q.position,E=new T8.Vector3,X=0;for(let G of Y){let S=G.position.length/3;for(let[B,C]of Object.entries(Q))C.set(G[B],X*U[B]);let q=V();q.setDrawRange(X,S);let A=q.boundingBox=new T8.Box3;for(let B=X;B<X+S;B++)A.expandByPoint(E.fromArray(I,B*3));q.boundingSphere=A.getBoundingSphere(new T8.Sphere);let H=new T8.Mesh(q,J);$.add(H),D.push(H),X+=S}let _=V();_.boundingBox=D.reduce((G,S)=>G.union(S.geometry.boundingBox),new T8.Box3),_.boundingSphere=_.boundingBox.getBoundingSphere(new T8.Sphere);let N=new T8.Mesh(_,J);return N.visible=!1,$.add(N),{setWide(G){if(N.visible===G)return;N.visible=G;for(let S of D)S.visible=!G}}}var v0=null;function e5($){v0=$}function t8($,J){if(!v0){J();return}let Y=!1,U=()=>{if(!Y)Y=!0,J()};v0($).then(U,U)}var e8=-1,J0=-0.5,$6=2.5;import*as f8 from"three";var Z0=0.215,X0=0.27,$3=0.4,x0=0.28,i7={concrete:0,asphalt:1};function J6({roads:$,kerbs:J,beds:Y,frames:U,aprons:M},Q,W){let V=[],D=[],I=[],E=[],X=([A,H],B)=>[A,Q(A,H)+B,H];function _(A,H,B,C,T,P=[0,1,0],k=[[0,0],[0,0],[0,0],[0,0]]){let h=[A,H,B,C];for(let g of[0,1,2,0,2,3])V.push(...h[g]),D.push(...P),I.push(...k[g],k.half||0),E.push(T)}function N(A,H){let B=A[Math.max(0,H-1)],C=A[Math.min(A.length-1,H+1)],T=Math.hypot(C[0]-B[0],C[1]-B[1])||1;return[-(C[1]-B[1])/T,(C[0]-B[0])/T]}let G=(A,H,B)=>[A[0]+H[0]*B,A[1]+H[1]*B];for(let A of $){let H=A.from;for(let B=1;B<A.line.length;B++){let C=A.line[B-1],T=A.line[B],P=N(A.line,B-1),k=N(A.line,B),h=H+Math.hypot(T[0]-C[0],T[1]-C[1]);for(let[g,n]of[[-A.half,0],[0,A.half]]){let W1=[[H,g],[h,g],[h,n],[H,n]];W1.half=A.half,_(X(G(C,P,g),Z0),X(G(T,k,g),Z0),X(G(T,k,n),Z0),X(G(C,P,n),Z0),i7[A.surface],[0,1,0],W1)}H=h}}for(let A of Y)for(let H=1;H<A.length;H++)_(X(A[H-1][0],X0),X(A[H][0],X0),X(A[H][1],X0),X(A[H-1][1],X0),2);function S(A,H){for(let B=1;B<A.length;B++){let C=A[B-1],T=A[B],P=N(A,B-1),k=N(A,B),h=G(C,P,H*x0),g=G(T,k,H*x0);_(X(C,0.1),X(T,0.1),X(T,$3),X(C,$3),3,[-H*P[0],0,-H*P[1]]),_(X(C,$3),X(T,$3),X(g,$3),X(h,$3),3),_(X(h,0.1),X(g,0.1),X(g,$3),X(h,$3),3,[H*P[0],0,H*P[1]])}for(let[B,C]of[[0,1],[A.length-1,-1]]){let T=N(A,B),P=A[B],k=G(P,T,H*x0);_(X(P,0.1),X(k,0.1),X(k,$3),X(P,$3),3,[-T[1]*C,0,T[0]*C])}}for(let A of J){let H=A[A.length>>1],B=N(A,A.length>>1),C=1/0,T=null;for(let P of $)for(let k of P.line){let h=(k[0]-H[0])**2+(k[1]-H[1])**2;if(h<C)C=h,T=k}S(A,(H[0]-T[0])*B[0]+(H[1]-T[1])*B[1]>0?1:-1)}for(let A of Y)for(let[H,B]of[[0,1],[A.length-1,A.length-2]]){let[C,T]=A[H],[P]=A[B],k=Math.hypot(T[0]-C[0],T[1]-C[1])||1,h=[-(T[1]-C[1])/k,(T[0]-C[0])/k];S([C,T],(P[0]-C[0])*h[0]+(P[1]-C[1])*h[1]>0?1:-1)}for(let A of M)_(...A.map((H)=>X(H,0.205)),1);for(let A of U)for(let H=0;H<4;H++){let B=A[H],C=A[(H+1)%4],T=N([B,C],0),k=Math.ceil(Math.hypot(C[0]-B[0],C[1]-B[1])/4),h=(g)=>[B[0]+(C[0]-B[0])*g,B[1]+(C[1]-B[1])*g];for(let g=0;g<k;g++){let n=h(g/k),W1=h((g+1)/k);_(X(G(n,T,-0.06),0.14),X(G(W1,T,-0.06),0.14),X(G(W1,T,0.06),0.14),X(G(n,T,0.06),0.14),4)}}let q=new f8.BufferGeometry;return q.setAttribute("position",new f8.Float32BufferAttribute(V,3)),q.setAttribute("normal",new f8.Float32BufferAttribute(D,3)),q.setAttribute("lane",new f8.Float32BufferAttribute(I,3)),q.setAttribute("kind",new f8.Float32BufferAttribute(E,1)),new f8.Mesh(q,new f8.ShaderMaterial({uniforms:W,side:f8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-2,vertexShader:`attribute vec3 lane;attribute float kind;varying vec3 p,vNormal,vLane;varying float vKind;
      void main(){p=position;vNormal=normal;vLane=lane;vKind=kind;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`${K8}
      varying vec3 p,vNormal,vLane;varying float vKind;uniform bool waterMask;
      // Share of a pixel footprint f centred at offset d covered by a joint of width w.
      float joint(float d,float w,float f){f=max(f,1e-4);return clamp((min(d+f*.5,w*.5)-max(d-f*.5,-w*.5))/f,0.,1.);}
      void main(){
        float px=max(length(dFdx(p.xz)),length(dFdy(p.xz)));
        vec3 c;float rough=.9;
        if(vKind<.5){
          // Cast concrete (the 2024 photo on this road): warm grey slabs in two lanes, 5 m long, dark
          // tarred joints down the middle and between slabs, and a gutter strip .5 m from each kerb.
          vec2 f=fwidth(vLane.xy);
          float slab=grainNoise(vec2(floor(vLane.x/5.),step(0.,vLane.y)))-.5;
          c=asphaltDetail(vec3(.535,.52,.49),p.xz,px)*(1.+.05*slab);
          float line=max(joint(vLane.y,.05,f.y),joint(vLane.z-.5-abs(vLane.y),.03,f.y));
          line=max(line,joint(abs(fract(vLane.x/5.+.5)-.5)*5.,.04,f.x));
          c*=1.-.45*line;
        }else if(vKind<1.5)c=asphaltDetail(vec3(.375,.38,.375),p.xz,px);
        else if(vKind<2.5){
          // Earth and low planting under the trees: bare and brown in winter, green when in leaf.
          float cover=softNoise(p.xz*.9)*.6+softNoise(p.xz*3.1)*.4;
          c=mix(vec3(.33,.29,.23),mix(vec3(.40,.38,.25),vec3(.30,.40,.19),envPhenology.x),.25+.5*mix(cover,.5,smoothstep(.15,1.,px)));
          rough=1.;
        }else if(vKind<3.5)c=vec3(.53,.525,.505);
        else c=vec3(.80,.79,.75);
        vec3 lit=surfaceLight(c,p,normalize(vNormal),.42,vKind>1.5 && vKind<2.5?.4:.82,1.,rough,.02);
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`}))}var Z6="art/tsinghua/";async function z3($){return n2(Z6+$+".json",{options:{cache:"no-cache"},fetcher:F8})}async function X6(){await g8;let[$,J,Y,U]=await Promise.all([n2(Z6+"street-mesh.bin.gz",{read:"blob"}),z3("field-lines"),z3("oneway"),z3("road-sections")]),M=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(M.length%7)throw Error("Incomplete regional pavement mesh");return{packed:M,lines:J,directions:Y,sections:U}}function Q6($,J,Y,U){let M=new f2.Group,Q=new Map,W=null,V=!1,D=()=>new f2.BufferGeometry().setAttribute("position",new f2.Float32BufferAttribute([],3)),I=2,E={value:0},X=new f2.Vector2,_=new f2.MeshBasicMaterial({color:14737102,side:f2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,transparent:!0,depthWrite:!1,blending:f2.CustomBlending,blendEquation:f2.AddEquation,blendSrc:f2.SrcAlphaFactor,blendDst:f2.OneMinusSrcAlphaFactor,blendSrcAlpha:f2.ZeroFactor,blendDstAlpha:f2.OneFactor});_.onBeforeCompile=(q)=>{q.uniforms.linePixel=E,q.vertexShader=q.vertexShader.replace("void main() {",`attribute vec3 across;uniform float linePixel;varying float vCover;
void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float hw=length(across),need=.5*${I.toFixed(2)}*linePixel;vCover=1.;
        if(hw>0. && hw<need){transformed+=across*(need/hw-1.);vCover=hw/need;}`),q.fragmentShader=q.fragmentShader.replace("void main() {",`varying float vCover;
void main() {`).replace("vec4 diffuseColor = vec4( diffuse, opacity );","vec4 diffuseColor = vec4( diffuse, opacity*vCover );")};let N=new f2.Mesh(D(),_);N.onBeforeRender=(q,A,H)=>{if(!H.isOrthographicCamera){E.value=0;return}let B=q.getRenderTarget(),C=B?B.height:q.getDrawingBufferSize(X).y;E.value=(H.top-H.bottom)/H.zoom/Math.max(1,C)};let G=new f2.Mesh(D(),new f2.MeshBasicMaterial({color:16772013,side:f2.DoubleSide}));G.visible=!1,M.add(G),$.add(M,N),Promise.all([Y,a8()]).then(([q])=>N3(()=>S(q))).catch((q)=>console.error("Regional streets",q));function S({packed:q,lines:A,directions:H,sections:B}){let C=new f2.ShaderMaterial({uniforms:J.thematic,side:f2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${K8}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let h=0;h<q.length;h+=7){let g=q[h+6],n=Math.floor(q[h]/24000)+","+Math.floor(q[h+1]/24000);if(!Q.has(n))Q.set(n,{pos:[],kind:[]});let W1=Q.get(n);for(let X1=0;X1<3;X1++){let c=q[h+X1*2]/100,w=q[h+X1*2+1]/100,f=g===1?0.19:g===2?0.11:g===3?0.13:0.23+(g-4)*0.035;W1.pos.push(c,J.height(c,w)+f,w),W1.kind.push(g)}}if(Q.size)W=d3(M,C,[...Q.values()].map((h)=>({position:h.pos,roadType:h.kind})),{position:3,roadType:1}),W.setWide(V),M.add(J6(B,J.height,J.thematic)),M.traverse((h)=>{if(h.isMesh)h.renderOrder=J0});let T=[],P=[];for(let h of A)for(let g=1;g<h.length;g++){let t=function(a,I1){let U1=n[0]+(W1[0]-n[0])*a+c*I1,J1=n[1]+(W1[1]-n[1])*a+w*I1;return[U1,J.height(U1,J1)+0.06,J1]},n=h[g-1],W1=h[g],X1=Math.hypot(W1[0]-n[0],W1[1]-n[1]);if(X1<0.01)continue;let c=(W1[1]-n[1])*0.09/X1,w=(n[0]-W1[0])*0.09/X1,f=Math.ceil(X1/3);for(let a=0;a<f;a++){let I1=a/f,U1=(a+1)/f;for(let J1 of[t(I1,-1),t(U1,-1),t(U1,1),t(I1,-1),t(U1,1),t(I1,1)])T.push(...J1);for(let J1 of[-1,-1,1,-1,1,1])P.push(c*J1,0,w*J1)}}N.geometry.dispose(),N.geometry=new f2.BufferGeometry,N.geometry.setAttribute("position",new f2.Float32BufferAttribute(T,3)),N.geometry.setAttribute("across",new f2.Float32BufferAttribute(P,3));let k=[];for(let[h,g,n,W1]of H)for(let[X1,c]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let w=h+X1*n-c*W1,f=g+X1*W1+c*n;k.push(w,J.height(w,f)+0.53,f)}G.geometry.dispose(),G.geometry=new f2.BufferGeometry,G.geometry.setAttribute("position",new f2.Float32BufferAttribute(k,3)),U()}return{roads:M,sports:N,guide:G,setWide(q){V=q,W?.setWide(q)}}}import*as V8 from"three";var Y6=1.5,s7=0.55,u8=0.85,k3=1.5;function r7($){let J=new DataView($),Y=J.getInt32(0,!0),U=[],M=4;for(let Q=0;Q<Y;Q++){let W=J.getUint16(M,!0),V=J.getUint8(M+2),D=J.getUint8(M+3),I=J.getUint8(M+4),E=J.getUint8(M+5)/8;M+=6;let X=J.getInt32(M,!0),_=J.getInt32(M+4,!0);M+=8;let N=[[X/4,_/4]];for(let S=1;S<W;S++)X+=J.getInt16(M,!0),_+=J.getInt16(M+2,!0),M+=4,N.push([X/4,_/4]);let G=new Uint8Array($,M,W-1).slice();M+=W-1,U.push({points:N,cls:V,lanes:D,oneway:I&1,layer:I>>1&7,over:I>>4&1,inner:I>>5&1,link:I>>6&1,half:E,marks:G})}for(let Q=J.getInt32(M,!0),W=M+4;Q>0;Q--){let V=U[J.getInt32(W,!0)],D=V.points.length;W+=4,V.lift=Array.from({length:D},(I,E)=>J.getUint16(W+2*E,!0)/100),W+=2*D,V.edges=new Uint8Array($,W,D-1),W+=D-1}return U}async function K6(){await g8;let $=await n2("art/environment/city-streets.bin.gz",{read:"blob"});return r7(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function H6($,J,Y,U,M,Q,W=Q){let V={...U.thematic,viewport:{value:new V8.Vector2(1,1)},depthScale:{value:0.0001}},D=new V8.ShaderMaterial({uniforms:V,side:V8.DoubleSide,vertexShader:`
    uniform vec2 viewport;
    attribute vec2 miter;attribute vec4 road;attribute vec3 meta;
    varying vec3 p;varying vec2 lateral;varying vec3 info;varying float along,mark;
    void main(){
      float hw=road.x,side=road.y;
      vec3 m=vec3(miter.x,0.,miter.y);
      vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(position+m,1.);
      // Pixels per metre across the road (the miter vector is ≥ 1 m long): the ribbon is the
      // carriageway plus a margin of ${Y6} px for the fragment shader's box filter.
      float ppm=max(length((b.xy/b.w-a.xy/a.w)*viewport*.5),1e-4);
      float reach=hw+${Y6}/ppm;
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
    }`}),I=new V8.Mesh(new V8.BufferGeometry,D);I.frustumCulled=!1,I.visible=!1;let E={position:[],normal:[]},X=new V8.Mesh(new V8.BufferGeometry,new V8.ShaderMaterial({uniforms:V,side:V8.DoubleSide,vertexShader:`
    varying vec3 p,n;
    void main(){p=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
    ${K8}
    uniform bool roads,waterMask;varying vec3 p,n;
    void main(){
      if(!roads)discard;
      // The 35 cm tops of the parapets, then the walls, fall under a pixel in wide views and broke
      // the ramps into pale dots: there they ease into the asphalt's tone, and a ramp reads as one road.
      float px=max(length(dFdx(p)),length(dFdy(p)));
      vec3 ink=mix(vec3(.56,.555,.54),vec3(.375,.38,.375),n.y>.5?smoothstep(.35,1.3,px):smoothstep(.8,2.,px));
      vec3 lit=surfaceLight(ink,p,normalize(n),.7,.7,.35,.92,.02);
      gl_FragColor=vec4(mix(envHaze,lit,citySample(p).b),waterMask?.97:1.);
    }`}));X.layers.enable(2),X.visible=!1,$.add(X),X.onBeforeRender=(q,A,H)=>{if(H.layers.mask===4&&H.matrixWorld.elements[9]>0.9999)X.geometry.setDrawRange(0,0)},X.onAfterRender=()=>X.geometry.setDrawRange(0,1/0);let _=new V8.Vector2;I.onBeforeRender=(q,A,H)=>{q.getDrawingBufferSize(_);let B=q.getRenderTarget();if(B)_.set(B.width,B.height);V.viewport.value.copy(_),V.depthScale.value=0.2/Math.max(1,H.far-H.near)},$.add(I),Promise.all([M,a8()]).then(([q])=>N3(()=>N(q))).catch((q)=>console.error("City streets",q));function N(q){let[A,H,B,C]=Y,T=[],P=[],k=[],h=[],g=[],n=new Map,W1=(w)=>w.join();for(let w of q)if(w.lift)for(let[f,t,a]of[[w.points[0],w.points[1],1],[w.points.at(-1),w.points.at(-2),-1]]){let I1=Math.hypot(t[0]-f[0],t[1]-f[1]),U1=W1(f);if(!n.has(U1))n.set(U1,[]);n.get(U1).push({r:w,dir:[(t[0]-f[0])*a/I1,(t[1]-f[1])*a/I1]})}let X1=(w,f,t)=>{let a=w.lift&&(n.get(W1(f))||[]).filter((I1)=>I1.r!==w&&I1.r.half===w.half&&I1.dir[0]*t[0]+I1.dir[1]*t[1]>0.8);return a?.length===1?a[0].dir:null};for(let w of q){let f=[],t=[];for(let s=1;s<w.points.length;s++){let[M2,P2]=w.points[s-1],[y1,m1]=w.points[s],X2=Math.hypot(y1-M2,m1-P2),_2=Math.max(M2,y1)>A-50&&Math.min(M2,y1)<B+50&&Math.max(P2,m1)>H-50&&Math.min(P2,m1)<C+50,e=w.lift?1:Math.max(1,Math.ceil(X2/(_2?12:400)));for(let g1=s===1?0:1;g1<=e;g1++)if(f.push([M2+(y1-M2)*g1/e,P2+(m1-P2)*g1/e]),g1>0)t.push(w.marks[s-1])}if(f.length<2)continue;let a=[0];for(let s=1;s<f.length;s++)a.push(a[s-1]+Math.hypot(f[s][0]-f[s-1][0],f[s][1]-f[s-1][1]));let I1=f.map(([s,M2])=>J(s,M2)),U1=new Float32Array(f.length);for(let s=1;s<f.length;s++){let[M2,P2]=f[s-1],[y1,m1]=f[s],X2=a[s]-a[s-1],_2=Math.ceil(X2/3),e=0;if(X2<60)for(let g1=1;g1<_2;g1++){let P1=g1/_2;e=Math.max(e,J(M2+(y1-M2)*P1,P2+(m1-P2)*P1)-(I1[s-1]+(I1[s]-I1[s-1])*P1))}U1[s-1]=Math.max(U1[s-1],e),U1[s]=Math.max(U1[s],e)}if(w.lift)for(let s=0;s<f.length;s++)I1[s]+=w.lift[s],U1[s]*=Math.max(0,1-2*w.lift[s]);let J1=w.half,z1=(s,M2)=>{let P2=M2[0]-s[0],y1=M2[1]-s[1],m1=Math.hypot(P2,y1)||1;return[P2/m1,y1/m1]},m=z1(f[0],f[1]),K1=z1(f.at(-2),f.at(-1)),x1=[],_1=f.length-1,c1=X1(w,f[0],m),W2=X1(w,f[_1],K1),r1=(s,M2)=>w.lift&&w.lift[s]>0.3?(I1[s]+U1[s]-I1[M2]-U1[M2])/Math.max(1,Math.abs(a[s]-a[M2]))*J1-0.03:0;x1.push([f[0][0]-m[0]*J1,f[0][1]-m[1]*J1,I1[0]+U1[0]+r1(0,1),-m[1],m[0],-J1]);for(let s=0;s<=_1;s++){let M2=s?z1(f[s-1],f[s]):c1||m,P2=s<_1?z1(f[s],f[s+1]):W2||K1,y1=-(M2[1]+P2[1]),m1=M2[0]+P2[0],X2=Math.hypot(y1,m1);if(X2<0.001)y1=-M2[1],m1=M2[0];else y1/=X2,m1/=X2;let _2=Math.max(0.5,y1*-M2[1]+m1*M2[0]);x1.push([f[s][0],f[s][1],I1[s]+U1[s],y1/_2,m1/_2,a[s]])}x1.push([f[_1][0]+K1[0]*J1,f[_1][1]+K1[1]*J1,I1[_1]+U1[_1]+r1(_1,_1-1),-K1[1],K1[0],a[_1]+J1]);for(let s=1;s<x1.length;s++){if(s===1&&c1||s===x1.length-1&&W2)continue;let M2=s===1||s===x1.length-1?0:t[s-2],P2=T.length/3;for(let[y1,m1,X2,_2,e,g1]of[x1[s-1],x1[s]])for(let P1 of[-1,1])T.push(y1,X2,m1),P.push(_2,e),k.push(w.half,P1,g1,M2),h.push(w.lanes,w.oneway,w.cls+4*w.layer+32*(w.over||w.inner)+64*w.link);g.push(P2,P2+1,P2+2,P2+1,P2+3,P2+2)}if(w.lift)S(w,x1)}let c=I.geometry;if(c.setAttribute("position",new V8.Float32BufferAttribute(T,3)),c.setAttribute("miter",new V8.Float32BufferAttribute(P,2)),c.setAttribute("road",new V8.Float32BufferAttribute(k,4)),c.setAttribute("meta",new V8.Float32BufferAttribute(h,3)),c.setIndex(g),E.position.length){let w=X.geometry;w.setAttribute("position",new V8.Float32BufferAttribute(E.position,3)),w.setAttribute("normal",new V8.Float32BufferAttribute(E.normal,3)),w.computeBoundingSphere(),X.visible=!0}I.visible=!0,W(),Q()}function G(q,A,H,B,C){for(let T of[q,A,H,A,B,H])E.position.push(...T),E.normal.push(...C)}function S(q,A){let H=(P,k,h)=>{let g=A[P+1];return[g[0]+g[3]*k,h,g[1]+g[4]*k]},B=(P)=>A[P+1][2],C=q.layer>0,T=q.half+s7;for(let P=0;P<q.edges.length;P++){let k=q.edges[P],h=B(P),g=B(P+1);if(Math.max(q.lift[P],q.lift[P+1])<0.3)continue;let n=k&1?-T:-q.half,W1=k&2?T:q.half;if(G(H(P,n,h-0.06),H(P,W1,h-0.06),H(P+1,n,g-0.06),H(P+1,W1,g-0.06),[0,1,0]),C)G(H(P,n,h-k3),H(P,W1,h-k3),H(P+1,n,g-k3),H(P+1,W1,g-k3),[0,-1,0]);for(let[X1,c]of[[1,-1],[2,1]]){if(!(k&X1))continue;let w=[A[P+1][3]*c,0,A[P+1][4]*c],f=Math.hypot(w[0],w[2]);w[0]/=f,w[2]/=f;let t=(T-0.35)*c,a=T*c,I1=(z1,m)=>{if(C)return m-k3;let K1=H(z1,a,0);return Math.min(m,J(K1[0],K1[2]))-0.5};G(H(P,t,h+u8),H(P,a,h+u8),H(P+1,t,g+u8),H(P+1,a,g+u8),[0,1,0]),G(H(P,a,h+u8),H(P,a,I1(P,h)),H(P+1,a,g+u8),H(P+1,a,I1(P+1,g)),w),G(H(P,t,h+u8),H(P,t,h-0.06),H(P+1,t,g+u8),H(P+1,t,g-0.06),[-w[0],0,-w[2]]);let U1=[A[P+2][0]-A[P+1][0],0,A[P+2][1]-A[P+1][1]],J1=Math.hypot(U1[0],U1[2]);if(!(P&&q.edges[P-1]&X1))G(H(P,t,h+u8),H(P,a,h+u8),H(P,t,h-0.06),H(P,a,h-0.06),[-U1[0]/J1,0,-U1[2]/J1]);if(!(q.edges[P+1]&X1))G(H(P+1,t,g+u8),H(P+1,a,g+u8),H(P+1,t,g-0.06),H(P+1,a,g-0.06),[U1[0]/J1,0,U1[2]/J1])}if(k&4){let X1=h-k3,c=A[P+1],w=[c[3],c[4]],f=[w[1],-w[0]],t=(I1,U1,J1,z1)=>{let m=(K1,x1,_1)=>[c[0]+w[0]*(I1+K1*U1)+f[0]*x1*0.6,_1,c[1]+w[1]*(I1+K1*U1)+f[1]*x1*0.6];for(let[K1,x1]of[[1,0],[-1,0],[0,1],[0,-1]]){let _1=K1?[K1,-1]:[-1,x1],c1=K1?[K1,1]:[1,x1];G(m(..._1,J1),m(...c1,J1),m(..._1,z1),m(...c1,z1),[w[0]*K1+f[0]*x1,0,w[1]*K1+f[1]*x1])}},a=J(c[0],c[1])-1;t(0,q.half*0.75,X1-0.9,X1);for(let I1 of q.half>4.5?[-q.half*0.5,q.half*0.5]:[0])t(I1,0.6,a,X1-0.9)}}}return{mesh:I,decks:X}}import*as o1 from"three";function a7($,J,Y,U,M){let Q=document.createElement("canvas");Q.width=Q.height=$*2;let W=Q.getContext("2d");if(!W)return"none";W.scale(2,2),W.lineCap="round";let V=Y==="rain"||Y==="mixed"||Y==="hail",D=V?J?14800:10500:J?22500:16500,I=Math.round($*$*U/D),E=Math.ceil(Math.sqrt(I)),X=Math.ceil(I/E);for(let _=0;_<I;_++){let N=(_%E+0.09+Math.random()*0.82)*$/E,G=(Math.floor(_/E)+0.12+Math.random()*0.7)*$/X,S=0.65+Math.random()*0.35;if(W.globalAlpha=S,W.beginPath(),Y==="rain"||V&&_%3!==0){let q=(J?10:6)*S;W.moveTo(N,G),W.lineTo(N+q*0.16,G+q),W.lineWidth=J?1.1:0.9,W.strokeStyle=J?"#eaf3f986":M?"#bdd6e85c":"#cbdce672",W.stroke()}else W.arc(N,G,(Y==="grains"||Y==="hail"?1.1:J?1.9:1.25)*S,0,2*Math.PI),W.fillStyle=J?"#fffef0ec":"#dfecf5bb",W.fill()}return"url("+Q.toDataURL()+")"}function V6($,J){let Y=$.querySelector(".sky-wash"),U=matchMedia("(prefers-reduced-motion: reduce)"),M=new Map,Q="clear",W=!1,V=!1,D=!0;function I(){let{particles:E,rain:X,snow:_}=I3[Q],N=D&&!W&&!document.hidden&&!U.matches&&E&&$.isConnected;if(N){let G=Q+(V?"-night":"");if(J.dataset.tile!==G){if(!M.has(G))M.set(G,[331,463].map((A,H)=>a7(A,H===1,E,(E==="rain"?0.75:0.45)+3.6*Math.max(X*X,_*_),V)));let[S,q]=M.get(G);J.style.setProperty("--far-particles",S),J.style.setProperty("--near-particles",q),J.dataset.tile=G,J.dataset.weather=["rain","hail"].includes(E)?"rain":"snow",J.dataset.heavy=String(_>0.8)}}J.hidden=!N}return document.addEventListener("visibilitychange",I),U.addEventListener("change",I),{update(E,X,_,N){Q=E,V=X<0.35,D=N,Y.hidden=!N;let G=I3[E],S=G.cloud>0.3||G.haze>0.7||G.snow>0.15||G.rain>0.25,q=(C,T,P)=>{return C=Math.min(1,Math.max(0,(C-T)/(P-T))),C*C*(3-2*C)},A=1-q(_,4,16),H=1-q(_,-4,0.5),B=1-q(_,-9,-4);Y.dataset.tone=S&&!V?G.snow>0.15?"snow":G.haze>0.7?"fog":G.rain>0.25?"rain":"cloud":"sky";for(let[C,T]of[["--golden",A],["--blue",H],["--night",S?1:B]])Y.style.setProperty(C,T.toFixed(3));I()},suspend(){W=!0,I()},resume(){W=!1,I()}}}var i2=o1.MathUtils.smoothstep,t7=[0.96,0.97,1.04],e7=[0.9,0.9,0.92],$4={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},J4=new o1.Vector3;function N6($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function W6($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var O3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function Z4($){let J=q0($),{alt:Y}=$,U=1+0.6*(1-i2(Y,2,12))*(1-i2(-Y,1.5,7));if(U>1){for(let _ of["sky","ground"])J[_]=J[_].map((N)=>N*U);J.beam=J.beam.map((_)=>_*(1+(U-1)*0.5))}let M=i2(Y,3,14);if(M<=0)return M6(J,$);let Q=q0({...$,alt:Math.max(Y,55),daylight:1}),W=O3(J.beam),V=O3(Q.beam);if(W>0.0001&&V>0.0001)J.beam=J.beam.map((_,N)=>_+(Q.beam[N]*W/V-_)*0.85*M);let D=(_)=>O3(_.beam)*Math.max(0,Math.sin(Y*Math.PI/180))+O3(_.sky),I=Math.max(0,Math.sin(55*Math.PI/180)),E=O3(Q.beam)*I+O3(Q.sky),X=1+(Math.min(1.25,Math.max(1,Math.sqrt(E/Math.max(0.05,D(J)))))-1)*M;for(let _ of["beam","sky","ground"])J[_]=J[_].map((N)=>N*X);return M6(J,$)}var w3=($,J,Y)=>$.map((U,M)=>U+(J[M]-U)*Y);function M6($,{alt:J,cloud:Y,rain:U,snow:M,haze:Q}){let W=Math.max(0,1-Y*1.6)*Math.max(0,1-U*2)*Math.max(0,1-M*2)*(1-0.5*Q),V=i2(J,-8,-3.5)*(1-i2(J,9,22))*W;if(V<=0)return $;let D=Math.min(1,Math.max(0,(J-0.5)/14)),I=[1,0.56+0.35*D,0.27+0.5*D**1.3],E=O3(I),X=(1+0.32*i2(J,0,8))*i2(J,-1,3)*(1-Y*0.94),_=I.map((S)=>S/E*X),N=w3(w3([0.38,0.46,0.64],[0.44,0.46,0.55],i2(J,-2.5,0.5)),[0.36,0.41,0.52],i2(J,1,6)),G=N.map((S,q)=>S*[0.66,0.63,0.55][q]+_[q]*0.2*[1,0.93,0.8][q]);return{beam:w3($.beam,_,V),sky:w3($.sky,N,V),ground:w3($.ground,G,V)}}function X4({alt:$,cloud:J,rain:Y,snow:U,haze:M}){let Q=Math.max(0,1-J*1.6)*Math.max(0,1-Y*2)*Math.max(0,1-U*2),W=i2($,-3.5,0.5)*(1-i2($,7,18))*Q*(1+0.6*M);return w3([1,0.55,0.3],[1,0.78,0.52],i2($,-2,10)).map((V)=>V*W*(0.1+0.06*(1-i2($,2,9))))}function U6($,J,Y,U,M,Q,W,V,D){let I=V6(V("view"),V("precipitation")),E=l3(),X=E.date,_=E.minutes,N="clear",G=!0,S=!0,q=!0,A=null,H,B=null,C=0,T=!0,P=0,k=null,h=!1,g="campus-weather-beijing-v2";try{let Z1=JSON.parse(localStorage.getItem(g));if(Z1)k=f0(Z1)}catch{}let n=39.992,W1=116.304,X1="",c,w,f="",t=-1,a=new o1.Color,I1=new o1.Color(2898514),U1=new o1.Color(15197654),J1=new o1.Color(11197178),z1=new o1.Color(14411241),m=new o1.Color(13547952),K1=new o1.Color(14861988),x1=new o1.Color(4874902),_1=new o1.Color,c1=()=>Math.min(u2().shadowSize,J.capabilities.maxTextureSize),W2=c1(),r1=new o1.WebGLRenderTarget(W2,W2,{minFilter:o1.NearestFilter,magFilter:o1.NearestFilter,generateMipmaps:!1}),s=new o1.OrthographicCamera;s.layers.set(2);let M2=new o1.MeshDepthMaterial({depthPacking:o1.RGBADepthPacking,side:o1.DoubleSide}),P2=k5(J,j1,M2);I8(()=>{q=!0,Q()});let y1=new o1.Color(16777215),m1=new o1.Vector3(760,0,-900),X2=new o1.DataTexture(new Uint8Array([255,255,255,255]),1,1);X2.needsUpdate=!0;let _2=V("view").querySelector(".sky-wash"),e,g1=[],P1=[],B1=0,D1=1,Q1=!1,M1="",p,A1=new o1.Vector3;for(let Z1 of[U.bounds[0],U.bounds[2]])for(let G1 of[U.bounds[1],U.bounds[3]])for(let O of[-20,150])g1.push(new o1.Vector3(Z1,O,G1));j1.envShadow.value=r1.texture,j1.envMapSize.value=W2,j1.envShadowNear.value=X2;let n1=new o1.OrthographicCamera;n1.layers.set(2);let d1=()=>u2().shadowSize>=2048?Math.min(u2().shadowSize,J.capabilities.maxTextureSize):0,t1=null,Z2="",Q2=0,k2=!1,r2=[],p2=200,Y2=new o1.Matrix4,K2=0,k1=0,O2=250,V2=[],K=!1,F=!1,b=!1,H1=0,$1="",E1=new o1.Scene,l=new o1.OrthographicCamera(-1,1,1,-1,0,1),d=new o1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});E1.add(new o1.Mesh(new o1.PlaneGeometry(2,2),d)),E1.children[0].frustumCulled=!1;let f1=[],N2=!1,l1=0,q1=(Z1,G1)=>new o1.WebGLRenderTarget(Z1,G1,{minFilter:o1.NearestFilter,magFilter:o1.NearestFilter,generateMipmaps:!1});function b2(Z1,G1){let O=f1.findIndex((z)=>z.width===Z1&&z.height===G1);return O>=0?f1.splice(O,1)[0]:q1(Z1,G1)}function L(Z1){f1.push(Z1);while(f1.length>3)f1.shift().dispose()}function R(){if(!N2||J.getContext().isContextLost())return;let Z1=[r1.width,d1(),u2().ambientOcclusion?1024:0].filter(Boolean),G1=J.getRenderTarget();for(let O of Z1){if(f1.filter((y)=>y.width===O).length+V2.filter((y)=>y.staging.width===O).length>=Z1.filter((y)=>y===O).length)continue;let z=q1(O,O);J.setRenderTarget(z),J.clear(),L(z)}J.setRenderTarget(G1),J.getContext().flush()}function v(Z1,G1){if(!K){for(let z=V2.length-1;z>=0;z--)if(V2[z].into===Z1)L(V2[z].staging),V2.splice(z,1);G1(Z1);return}let O=V2.find((z)=>z.into===Z1);if(!O)O={into:Z1,staging:b2(Z1.width,Z1.height)},V2.push(O);O.elapsed=0,O.last=void 0,G1(O.staging)}function x(){if(!V2.length)return;let Z1=performance.now(),G1=J.getRenderTarget(),O=J.autoClear;J.autoClear=!1;for(let z=V2.length-1;z>=0;z--){let y=V2[z],i=Math.min(1,R3(y,Z1,O2)/O2);if(d.uniforms.source.value=y.staging.texture,d.uniforms.level.value=i,J.setRenderTarget(y.into),J.render(E1,l),i>=1)L(y.staging),V2.splice(z,1)}if(J.setRenderTarget(G1),J.autoClear=O,V2.length&&!H1)H1=requestAnimationFrame(()=>{H1=0,Q()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:V2.length,near:Z2,region:M1,texel:j1.envShadowTexel.value,fade:j1.envNearInfo.value.w});let u=new o1.Vector3,V1=new o1.Vector3,T1=new o1.Vector3,r=new o1.Vector3;I8(()=>{let Z1=d1();if(t1&&t1.width!==Z1)t1.dispose(),t1=null,Z2="",j1.envNearInfo.value.z=0,j1.envShadowNear.value=X2,Q();let G1=c1();if(N2=!1,G1===r1.width)return;r1.setSize(G1,G1),j1.envMapSize.value=G1,q=!0,Q()});let N1=null,S1=null;function i1(){N1??=g8.then(()=>Promise.all([B8("art/environment/lamps.webp?v=2"),A2()])).then(([Z1])=>{Z1.format=o1.RedFormat,j1.envLampMap.value=Z1,Q()},(Z1)=>{N1=null,console.warn("Lamp map",Z1)})}let[s1,C1,p1,L1]=U.bounds;j1.envLampBounds.value.set(s1,C1,p1-s1,L1-C1);let J2=new o1.BufferGeometry;J2.setAttribute("position",new o1.Float32BufferAttribute(U.lamps.flatMap(([Z1,G1])=>[Z1,M(Z1,G1)+5.2,G1]),3));let L2=new o1.Points(J2,new o1.ShaderMaterial({uniforms:j1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.+projectionMatrix[1][1]*200.,2.,8.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.70,.42),vec3(1.,.88,.68),core),envDark*(.60-.545*smoothstep(300.,1500.,envSpan))*(.70*core+.26*glow));}"}));$.add(L2);function A2(){return n2("art/environment/city-lamps.json").then(({lamps:Z1})=>{let G1=new o1.BufferGeometry;G1.setAttribute("position",new o1.Float32BufferAttribute(Z1.flatMap(([z,y])=>[z,M(z,y)+5.2,y]),3));let O=L2.material.clone();O.uniforms=j1,O.vertexShader=O.vertexShader.replace("clamp(2.+projectionMatrix[1][1]*200.,2.,8.)","clamp(2.+projectionMatrix[1][1]*110.,2.,5.)"),O.fragmentShader=O.fragmentShader.replace("gl_FragColor=vec4(","gl_FragColor=vec4(1.,1.,1.,.6)*vec4("),S1=new o1.Points(G1,O),S1.visible=L2.visible,$.add(S1),Q()})}function E2(){w=g0(X,_,n,W1);let Z1=X+" "+n.toFixed(3)+" "+W1.toFixed(3);if(Z1!==X1)X1=Z1,c=B6(X,n,W1),V("env-transit").textContent="太阳正午 "+_3(c[2])+"　高度 "+g0(X,c[2],n,W1).apparent.toFixed(1)+"°";let G1=w.apparent,O=i2(G1,-8,5),z=1-i2(G1,1,29),y=I3[N],i=B??y.cloud,O1=y.rain,w1=y.snow,h1=y.haze;if(A){let c2=i2(performance.now()-A.start,0,6000);if(i=o1.MathUtils.lerp(A.from.x,i,c2),O1=o1.MathUtils.lerp(A.from.y,O1,c2),w1=o1.MathUtils.lerp(A.from.z,w1,c2),h1=o1.MathUtils.lerp(A.from.w,h1,c2),clearTimeout(H),c2<1&&D()&&!document.hidden)H=setTimeout(E2,450);else A=null}if(T&&Number.isFinite(k?.bearing)&&Number.isFinite(k.wind)){let c2=k.bearing*Math.PI/180;j1.envWind.value.set(-Math.sin(c2),Math.cos(c2),k.wind)}else j1.envWind.value.set(0.86,0.51,2.5);let H2=i2(G1,4,35),e1=(Date.parse(X+"T12:00Z")-Date.parse(X.slice(0,4)+"-01-01T12:00Z"))/86400000+1,G2=e1>=355||e1<=46;j1.envIce.value=Number(G2||!T&&N==="heavySnow");let g2=Z4({alt:G1,cloud:i,rain:O1,snow:w1,haze:h1,day:e1,twilight:O,daylight:H2});j1.envSun.value.fromArray(w.direction),j1.envBeam.value.fromArray(g2.beam),j1.envSky.value.fromArray(g2.sky),j1.envGround.value.fromArray(g2.ground),j1.envGlow.value.fromArray(X4({alt:G1,cloud:i,rain:O1,snow:w1,haze:h1}));let q2=i2(G1,-6,-1.5)*(1-i2(G1,2,9))*(1-i*0.82)*(1-h1*0.6);if(j1.envSky.value.x+=0.045*q2,j1.envSky.value.y+=0.012*q2,j1.envDark.value=1-i2(G1,-6,-0.5),j1.envDark.value>0.01)i1();let z2=1-i2(G1,-9,-2);if(z2>0)for(let[c2,$2]of[["envSky",t7],["envGround",e7]])j1[c2].value.set(...j1[c2].value.toArray().map((h2,C8)=>h2*(1-(1-$2[C8])*z2)));I.update(N,O,G1,S),V("view").parentElement.classList.toggle("night-ui",S&&G1<-1.5),j1.envWeather.value.set(i,O1,w1,h1);let m2=(Date.parse(X+"T12:00Z")-Date.parse(X.slice(0,4)+"-01-01T12:00Z"))/86400000+1,_8=i2(m2,68,114)*(1-i2(m2,285,325)),$8=i2(m2,64,90)*(1-i2(m2,99,135)),A8=i2(m2,245,295)*(1-i2(m2,306,331));j1.envPhenology.value.set(_8,$8,A8,1-_8),Y.season(_8,m2),a.copy(I1).lerp(J1,O).lerp(m,q2*0.53).lerp(z1,i*0.8*O);let D8=Math.max(0,1-i*1.6)*Math.max(0,1-O1*2)*Math.max(0,1-w1*2)*(1-0.5*h1);if(D8>0)_1.copy(I1).lerp(x1,i2(G1,-9,-4)).lerp(K1,i2(G1,-4,0.5)).lerp(J1,i2(G1,8,22)).lerp(z1,i*0.8*O),a.lerp(_1,D8);if($.background=S?a:U1,j1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),L2.visible=S&&j1.envDark.value>0.04,S1)S1.visible=L2.visible;V("env-date-value").textContent=X,V("env-time-value").textContent=_3(_),V("env-date").value=X,V("env-time").value=_3(_),V("env-slider").value=_,V("env-weather").value=T?"auto":N;for(let c2 of document.querySelectorAll("#env-weather-chips button"))c2.setAttribute("aria-pressed",String(c2.dataset.value===(T?"auto":N)));V("env-slider").style.setProperty("--progress",_/1439*100+"%"),V("env-live").setAttribute("aria-pressed",String(G)),V("env-sun").textContent="太阳高度 "+w.apparent.toFixed(1)+"°　方位 "+w.azimuth.toFixed(1)+"°",V("env-events").textContent="日出 "+_3(c[0])+"　日落 "+_3(c[1]),V("env-shadow-length").textContent=G1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(G1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let o8=S?Math.min(1,0.6+0.4*O):1;if(t!==o8)t=o8,$.traverse((c2)=>{if(c2.material?.isMeshBasicMaterial)c2.material.userData.dayColor??=c2.material.color.clone(),c2.material.color.copy(c2.material.userData.dayColor).multiplyScalar(o8**2)});let y8=[X,_,Math.round(W1*10),Math.round(n*10),_8,S].join("/");q=q||y8!==f,f=y8,Q()}function w2(Z1=!1){let G1=S&&w.apparent>0;if(Z1){if(q||k2||F||V2.length||G1&&Y.version!==Q2)Q();return}j1.envShadowOn.value=G1?1:0;let O=S&&u2().ambientOcclusion&&P1.length>0&&B1<=1280;j1.envAO.value=O&&Q1?D1:0,K=!1;let z=!b||performance.now()-K2>p2&&!q;if(G1&&Y.version!==Q2)if(Q2=Y.version,K=z,j1.envNearInfo.value.z>0)Z2="";else k2=!0;if(F&&!q)F=!1,K=z,q=k2=!0;else if(q)F=!1;if((q||k2)&&(G1||O)){let y=q;if(q=!1,k2=!1,O&&y){let i=K&&Q1;P2.render($,P1,1024,i?v:void 0),Q1=!0,j1.envAO.value=D1}if(G1)U2(),Z2=""}if(G1)S2();else j1.envNearInfo.value.z=0;if(K=!1,x(),!N2&&G1)N2=!0,setTimeout(()=>(globalThis.requestIdleCallback||setTimeout)(R,{timeout:3000}),4000)}function F2(Z1,G1){let{background:O,overrideMaterial:z}=$,y=J.getRenderTarget();$.background=y1,$.overrideMaterial=M2;let i=Y.group;if(i)i.visible=!1;if(J.setRenderTarget(Z1),J.render($,G1),i)i.visible=!0;$.overrideMaterial=z;let O1=j1.envShadow.value,w1=j1.envShadowNear.value;j1.envShadow.value=X2,j1.envShadowNear.value=X2,Y.renderShadow?.(J,$,G1),j1.envShadow.value=O1,j1.envShadowNear.value=w1,J.setRenderTarget(y),$.background=O}function S2(){let Z1=d1(),G1=1/0,O=-1/0,z=1/0,y=-1/0;for(let G2 of r2)u.copy(G2).applyMatrix4(s.matrixWorldInverse),G1=Math.min(G1,u.x),O=Math.max(O,u.x),z=Math.min(z,u.y),y=Math.max(y,u.y);let i=r2.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(O-G1,y-z)))):1/0,O1=Z1>0?i/Z1/j1.envShadowTexel.value:1;if(O1>=0.75){j1.envNearInfo.value.z=0;return}j1.envNearInfo.value.w=i2(Math.log(0.75/O1),0,Math.log(1.875));let w1=i/8,h1=Math.round((G1+O)/2/w1)*w1,H2=Math.round((z+y)/2/w1)*w1,e1=i+"/"+h1+"/"+H2;if(e1!==Z2||!t1){let G2=e1===$1&&t1;if(!t1)t1=new o1.WebGLRenderTarget(Z1,Z1,{minFilter:o1.NearestFilter,magFilter:o1.NearestFilter,generateMipmaps:!1});Z2=$1=e1,n1.position.copy(s.position),n1.quaternion.copy(s.quaternion),n1.updateMatrixWorld(),Object.assign(n1,{left:h1-i/2,right:h1+i/2,bottom:H2-i/2,top:H2+i/2,near:s.near,far:s.far}),n1.updateProjectionMatrix(),j1.envNearMatrix.value.multiplyMatrices(n1.projectionMatrix,n1.matrixWorldInverse),j1.envShadowNear.value=X2,j1.envNearInfo.value.z=0;let g2=K;K=K&&Boolean(G2),v(t1,(q2)=>F2(q2,n1)),K=g2,j1.envShadowNear.value=t1.texture,j1.envNearInfo.value.x=Z1}j1.envNearInfo.value.z=1}function U2(){A1.copy(j1.envSun.value),s.position.copy(m1).addScaledVector(j1.envSun.value,6200),s.lookAt(m1),s.updateMatrixWorld();let Z1=new o1.Box3().setFromPoints((P1.length?P1:g1).map((y)=>y.clone().applyMatrix4(s.matrixWorldInverse))),G1=Math.max(Z1.max.x-Z1.min.x,Z1.max.y-Z1.min.y,1)*1.01/r1.width+4/r1.width,O=Math.floor((Z1.min.x-2)/G1)*G1,z=Math.floor((Z1.min.y-2)/G1)*G1;Object.assign(s,{left:O,right:O+G1*r1.width,bottom:z,top:z+G1*r1.height,near:Math.max(0.1,-Z1.max.z-5),far:-Z1.min.z+5}),s.updateProjectionMatrix(),j1.envShadowMatrix.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),j1.envShadowTexel.value=(s.right-s.left)/r1.width,v(r1,(y)=>F2(y,s))}function t2(){clearTimeout(H),A=null,C++,h=!1,B=null,V("env-report").replaceChildren(),V("weather-details").hidden=!0}function y2(){G=!1,E2(),W()}V("env-date").onchange=(Z1)=>{if(N6(Z1.target.value))X=Z1.target.value;y2()},V("env-time").onchange=(Z1)=>{let G1=W6(Z1.target.value);if(G1!==null)_=G1;y2()},V("env-slider").oninput=(Z1)=>{_=Number(Z1.target.value),y2()},V("env-weather").onchange=(Z1)=>{if(t2(),T=Z1.target.value==="auto",T)P=0,E8();else N=Z1.target.value;E2(),W()},V("env-presets").onchange=(Z1)=>{if(Z1.target.value)X=X.slice(0,4)+"-"+$4[Z1.target.value],Z1.target.value="",y2()},V("env-live").onclick=()=>{if(G=!G,G)({date:X,minutes:_}=l3());E2(),W()},V("env-noon").onclick=()=>{_=c[2],y2()},V("env-night").onclick=()=>{_=1260,y2()};function T2(Z1=""){let G1=V("env-report");if(!k){G1.textContent=Z1;return}N=k.key,B=k.cloud,V("weather-readings").replaceChildren(...k.measurements.flatMap(([y,i,O1])=>{let w1=document.createElement("dt"),h1=document.createElement("dd");return w1.textContent=y,h1.textContent=i+O1,[w1,h1]})),V("weather-details").hidden=!1;let z=document.createElement("a");z.href="https://open-meteo.com/en/docs",z.target="_blank",z.rel="noreferrer",z.textContent="Open-Meteo",G1.replaceChildren(z," · 校园网格 "+k.time.replace("T"," ")+" · "+k.label+" · "+k.temperature+" °C"+(Z1?" · "+Z1:""))}async function E8(){if(!T||!D()||document.hidden||h||Date.now()<P)return;h=!0;let Z1=++C;T2(k?"更新中":"正在读取校园网格天气…");try{let G1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),O=await fetch("https://api.open-meteo.com/v1/forecast?"+G1,{signal:AbortSignal.timeout(9000)});if(!O.ok)throw Error("weather");let{current:z}=await O.json();if(Z1!==C)return;let y=f0(z);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(y.key!==N||Math.abs(y.cloud-(B??I3[N].cloud))>0.03))A={from:j1.envWeather.value.clone(),start:performance.now()};k=y;try{localStorage.setItem(g,JSON.stringify(z))}catch{}P=Date.now()+900000,T2(),E2()}catch{if(Z1!==C)return;P=Date.now()+120000,T2(k?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(Z1===C)h=!1}}V("env-grid").onclick=()=>{t2(),T=!0,P=0,E8(),E2(),W()};let j2=V("env-button"),s2=V("env-panel");function Z8(Z1){Y0(s2,j2,Z1)}j2.onclick=()=>Z8(j2.getAttribute("aria-expanded")!=="true"),j2.addEventListener("keydown",(Z1)=>{if(Z1.key==="Escape")Z8(!1)}),V("view").parentElement.addEventListener("pointerdown",(Z1)=>{if(!s2.hidden&&!s2.contains(Z1.target)&&!j2.contains(Z1.target)&&!(Q0()&&Z1.target.closest("#orbit-canvas,#pins"))&&!Z1.target.closest(".zoom,.orientation"))Z8(!1)}),s2.addEventListener("keydown",(Z1)=>{if(Z1.key==="Escape")Z8(!1),j2.focus()});let b8=()=>{if(!D()||document.hidden)return;if(E8(),!G)return;let Z1=l3();if(Z1.date!==X||Z1.minutes!==_)({date:X,minutes:_}=Z1),E2()};return setInterval(b8,1e4),document.addEventListener("visibilitychange",b8),E2(),{renderShadow:w2,suspend(){I.suspend(),clearTimeout(l1),l1=setTimeout(()=>{N2=!1;for(let Z1 of f1.splice(0))Z1.dispose()},1e4),clearTimeout(H),A=null},resume(){clearTimeout(l1),I.resume()},invalidate(){q=!0,t=-1,E2()},recast(){F=!0,t=-1,E2()},motion(Z1){b=Z1},focus(Z1,G1){if(!Y2.equals(G1.matrixWorld)||G1.zoom!==k1)Y2.copy(G1.matrixWorld),k1=G1.zoom,K2=performance.now();if(_2.dataset.tone==="sky"&&w.apparent<16&&w.apparent>-9){let q2=Math.atan2(G1.position.x-Z1.x,G1.position.z-Z1.z),z2=Math.cos(q2)*j1.envSun.value.x-Math.sin(q2)*j1.envSun.value.z,m2=Math.round(50+z2*64);if(m2!==e)e=m2,_2.style.setProperty("--sun-side",m2+"%")}let O=(G1.right-G1.left)/G1.zoom,z=(G1.top-G1.bottom)/G1.zoom;if(j1.envSpan.value=z,r2.length=0,G1.matrixWorld.extractBasis(V1,T1,r),r.negate(),r.y<-0.05)for(let q2 of[G1.left,G1.right])for(let z2 of[G1.top,G1.bottom])for(let m2 of[-4,30]){let _8=u.copy(G1.position).addScaledVector(V1,q2/G1.zoom).addScaledVector(T1,z2/G1.zoom);r2.push(_8.clone().addScaledVector(r,(Z1.y+m2-_8.y)/r.y))}let y=1/Math.max(0.33,(G1.position.y-Z1.y)/G1.position.distanceTo(Z1)),i=Math.max(O,z*y)+Math.min(1100,150/Math.max(0.07,j1.envSun.value.y)),O1=[320,640,1280,2560].find((q2)=>q2>=i),w1=Math.min(1,Math.max(0,Math.log(i/400)/Math.log(3.2)));D1=1-w1*w1*(3-2*w1);let h1=O1?Math.round(Z1.x/(O1*0.75))*O1*0.75:0,H2=O1?Math.round(Z1.z/(O1*0.75))*O1*0.75:0,e1=[O1,h1,H2].join("/");if(e1!==M1){if(M1=e1,q=!0,Q1=!1,P1.length=0,B1=O1||0,O1)for(let q2 of[-O1,O1])for(let z2 of[-O1,O1])for(let m2 of[-20,150])P1.push(new o1.Vector3(h1+q2,m2,H2+z2))}j1.envFocus.value.copy(Z1),j1.envEye.value.copy(J4.subVectors(Z1,G1.position).normalize());let G2=39.992-Z1.z/111034.48,g2=116.304+Z1.x/85403.82;if(Math.max(Math.abs(G2-n),Math.abs(g2-W1))>=0.0001)n=G2,W1=g2,E2(),clearTimeout(p),p=setTimeout(()=>{if(S&&w.apparent>0&&A1.angleTo(j1.envSun.value)>0.0004)q=!0,Q()},180)},physical(Z1){S=Z1,j1.envPhysical.value=Number(Z1),q=!0,E2()},write(Z1){if(!G)Z1.set("date",X),Z1.set("time",_3(_));if(!T)Z1.set("weather",N);if(!T&&B!==null)Z1.set("cloud",B)},restore(Z1){let G1=T;t2();let O=Number(Z1.get("cloud"));if(Z1.has("cloud")&&Number.isFinite(O)&&O>=0&&O<=1)B=O;let z=W6(Z1.get("time")),y=N6(Z1.get("date"))?Z1.get("date"):null;if(G=z===null&&!y,{date:X,minutes:_}=l3(),y)X=y;if(z!==null)_=z;if(T=!Object.hasOwn(I3,Z1.get("weather")),N=T?k?.key||"clear":Z1.get("weather"),T){if(B=k?.cloud??null,!G1)P=0;T2(k?"":Date.now()<P?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),E8()}E2()}}}import*as I2 from"three";var G6={"art/3d":{box:[-1222.6667,-712,969.3333,765.3333],revision:"74cf5132318a7f58"},"art/tsinghua":{box:[-919.5,-2673,2898,111],revision:"36e8e2e30a1c9c7f"}};function D6($,J){let Y=new Int16Array(J);if(Y.length!==$.cols*$.rows)throw Error("Terrain dimensions");for(let D=1;D<$.cols;D++)Y[D]+=Y[D-1];for(let D=1,I=$.cols;D<$.rows;D++)for(let E=0;E<$.cols;E++,I++)Y[I]+=Y[I-$.cols]+(E?Y[I-1]-Y[I-$.cols-1]:0);let[U,M]=$.bounds,Q=$.step,W=(D,I,E)=>Math.max(I,Math.min(E,D));function V(D,I){let E=W((D-U)/Q,0,$.cols-1.00001),X=W((I-M)/Q,0,$.rows-1.00001),_=Math.floor(E),N=Math.floor(X),G=N*$.cols+_,S=E-_,q=X-N;if(S+q<=1)return(Y[G]+(Y[G+1]-Y[G])*S+(Y[G+$.cols]-Y[G])*q)/100;let A=G+$.cols+1;return(Y[A]+(Y[A-1]-Y[A])*(1-S)+(Y[A-$.cols]-Y[A])*(1-q))/100}return{h:Y,height:V}}import*as b0 from"three";var I6=new Map;function K0($){let J=I6.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=B8("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((Y)=>{return Y.anisotropy=8,Y}).catch((Y)=>{throw J.retryAt=Date.now()+30000,Y}),I6.set($,J);return J.promise}var y0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function _6(){j1.envTier.value=u2().surfaceDetail?Q3.indexOf(Y8.tier):0}_6();I8(_6);function O6($=u2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var Y4=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],K4=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],F6={materialInfo:{value:Y4.map(($)=>new b0.Vector4(...$))},materialMean:{value:K4.map(($)=>new b0.Vector4(...$))}},L6=`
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
`;import*as B2 from"three";async function h0($="art/3d/"){let J=(e,g1)=>n2($+e,{read:g1,fetcher:F8}),Y=new B2.TextureLoader,U=["geography","sinolc"].map((e)=>S3($+e+"-first.webp")||$+e+".webp"),M=(e)=>j8((g1)=>B8(e,g1?{cache:"reload"}:void 0)),Q=$==="art/tsinghua/",[W,V,D,I,E,X,_,N]=await Promise.all([J("geography.json","json"),n2(w0($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:F8}),...U.map(M),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((e)=>M($+e)),Q?M($+"ground-extent.png"):null]),G=new B2.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(G.needsUpdate=!0,N)N.format=B2.RedFormat,N.flipY=!1,N.generateMipmaps=!1,N.minFilter=B2.LinearFilter,N.magFilter=B2.LinearFilter,N.needsUpdate=!0;let S=()=>{},q=new Set;function A(e,g1,P1=!1){if(q.has(e))return;q.add(e),Y.load($+g1,(B1)=>{if(B1.flipY=!1,B1.generateMipmaps=!1,B1.minFilter=B2.NearestFilter,B1.magFilter=B2.NearestFilter,P1)B1.format=B2.RedFormat;B1.needsUpdate=!0,z1[e].value=B1,S()},void 0,()=>q.delete(e))}let{h:H,height:B}=D6(W,V),[C,T,P,k]=W.bounds,h=W.step,g=new Float32Array(H.length*3);for(let e=0;e<W.rows;e++)for(let g1=0;g1<W.cols;g1++){let P1=e*W.cols+g1;g[3*P1]=C+h*g1,g[3*P1+1]=H[P1]/100,g[3*P1+2]=T+h*e}let n=new B2.BufferAttribute(g,3),W1=new Int16Array(H.length*3);for(let e=0;e<W.rows;e++)for(let g1=0;g1<W.cols;g1++){let P1=e*W.cols+g1,B1=g1>0?P1-1:P1,D1=g1<W.cols-1?P1+1:P1,Q1=e>0?P1-W.cols:P1,M1=e<W.rows-1?P1+W.cols:P1,p=(H[B1]-H[D1])/(100*h*(D1-B1||1)),A1=(H[Q1]-H[M1])/(100*h*((M1-Q1)/W.cols||1)),n1=Math.hypot(p,1,A1);W1[3*P1]=Math.round(p/n1*32767),W1[3*P1+1]=Math.round(32767/n1),W1[3*P1+2]=Math.round(A1/n1*32767)}let X1=new B2.BufferAttribute(W1,3,!0);for(let e of[I,E,X,_])e.format=B2.RedFormat;for(let e of[D,I,E,X,_])e.flipY=!1,e.generateMipmaps=!1,e.minFilter=B2.NearestFilter,e.magFilter=B2.NearestFilter,e.needsUpdate=!0;if(U.some((e)=>e.includes("-first.webp")))D3.then(()=>Promise.all(["geography","sinolc"].map((e)=>M($+e+".webp")))).then(([e,g1])=>{g1.format=B2.RedFormat;for(let P1 of[e,g1])P1.flipY=!1,P1.generateMipmaps=!1,P1.minFilter=B2.NearestFilter,P1.magFilter=B2.NearestFilter,P1.needsUpdate=!0;z1.cover.value.dispose(),z1.sino.value.dispose(),z1.cover.value=e,z1.sino.value=g1,S()},(e)=>console.warn("Full class rasters",$,e));let c=G6[$.slice(0,-1)],[w,f,t,a]=c.box,I1=new B2.Vector4((C-w)/(t-w),(T-f)/(a-f),(P-C)/(t-w),(k-T)/(a-f)),U1=!1,J1=!1,z1={...j1,groundField:{value:G},fieldReady:{value:0},fieldFrame:{value:I1},sportCover:{value:_},sportGrain:{value:G},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:G},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new B2.Vector3(1,1,1))},sceneClass:{value:X},sino:{value:I},evidence:{value:E},compareWater:{value:!1},satellite:{value:G},baseline:{value:0},outlines:{value:!0},cover:{value:D},chm:{value:G},bounds:{value:new B2.Vector4(C,T,P-C,k-T)},base:{value:W.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:N||G}},m=$==="art/tsinghua/"?{REGIONAL:1}:{},K1=new B2.ShaderMaterial({uniforms:z1,defines:m,vertexShader:`
    uniform vec4 bounds;varying vec3 ground,smoothNormal;varying vec2 mapUV;
    void main(){ground=position;smoothNormal=normal;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${K8}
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
        float away=clamp(.45+envAlong*dot(ground-envFocus,envEye)/max(90.,envSpan*.8),0.,1.);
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
    }`}),x1=new B2.Group,_1=72,c1=[],W2=new Uint32Array((W.cols-1)*(W.rows-1)*6),r1=0,s=new B2.BufferAttribute(W2,1);for(let e=0;e<W.rows-1;e+=_1)for(let g1=0;g1<W.cols-1;g1+=_1){let P1=Math.min(g1+_1,W.cols-1),B1=Math.min(e+_1,W.rows-1),D1=r1,Q1=1/0,M1=-1/0;for(let n1=e;n1<=B1;n1++)for(let d1=g1;d1<=P1;d1++){let t1=n1*W.cols+d1;if(Q1=Math.min(Q1,H[t1]),M1=Math.max(M1,H[t1]),n1===B1||d1===P1)continue;W2[r1++]=t1,W2[r1++]=t1+W.cols,W2[r1++]=t1+1,W2[r1++]=t1+W.cols,W2[r1++]=t1+W.cols+1,W2[r1++]=t1+1}let p=new B2.BufferGeometry;p.setAttribute("position",n),p.setAttribute("normal",X1),p.setIndex(s),p.setDrawRange(D1,r1-D1),p.boundingBox=new B2.Box3(new B2.Vector3(C+g1*h,Q1/100,T+e*h),new B2.Vector3(C+P1*h,M1/100,T+B1*h)),p.boundingSphere=p.boundingBox.getBoundingSphere(new B2.Sphere);let A1=new B2.Mesh(p,K1);c1.push(A1),x1.add(A1)}let M2=new B2.ShaderMaterial({uniforms:z1,defines:{...m,SOLID:1},vertexShader:K1.vertexShader,fragmentShader:K1.fragmentShader}),P2=[];for(let e=0;e<W.rows-1;e+=_1)for(let g1=0;g1<W.cols-1;g1+=_1)P2.push([g1,e,Math.min(g1+_1,W.cols-1),Math.min(e+_1,W.rows-1)]);g8.then(()=>H4(D.image)).then((e)=>{if(!e)return;let g1=P2.map(([B1,D1,Q1,M1])=>{let p=Math.max(0,Math.floor(B1/(W.cols-1)*e.width)-1),A1=Math.min(e.width-1,Math.ceil(Q1/(W.cols-1)*e.width)+1),n1=Math.max(0,Math.floor(D1/(W.rows-1)*e.height)-1),d1=Math.min(e.height-1,Math.ceil(M1/(W.rows-1)*e.height)+1);for(let t1=n1>>4;t1<=d1>>4;t1++)for(let Z2=p>>4;Z2<=A1>>4;Z2++)if(!e.full[t1*e.cols+Z2])return!1;return!0});if(!g1.some(Boolean))return;let P1=new B2.Mesh(new B2.BufferGeometry,M2);P1.geometry.setAttribute("position",new B2.Float32BufferAttribute(new Float32Array(9),3)),P1.geometry.setAttribute("normal",new B2.Float32BufferAttribute(new Float32Array(9),3)),P1.frustumCulled=!1,t8(P1,()=>{P1.geometry.dispose(),c1.forEach((B1,D1)=>{if(g1[D1])B1.material=M2}),S()})}).catch((e)=>console.warn("Ground coverage",e));let y1=new B2.BufferGeometry;y1.setAttribute("position",n),y1.setAttribute("normal",X1),y1.setIndex(s),y1.boundingBox=c1.reduce((e,g1)=>e.union(g1.geometry.boundingBox),new B2.Box3),y1.boundingSphere=y1.boundingBox.getBoundingSphere(new B2.Sphere);let m1=new B2.Mesh(y1,K1);m1.visible=!1,x1.add(m1);let X2=new Map;function _2(e){if(X2.has(e))return X2.get(e);let g1=Math.ceil((W.cols-1)/e),P1=Math.ceil((W.rows-1)/e),B1=new Uint32Array(g1*P1*6),D1=0;for(let M1=0;M1<W.rows-1;M1+=e)for(let p=0;p<W.cols-1;p+=e){let A1=Math.min(p+e,W.cols-1),n1=Math.min(M1+e,W.rows-1),d1=M1*W.cols+p,t1=M1*W.cols+A1,Z2=n1*W.cols+p,Q2=n1*W.cols+A1;B1[D1++]=d1,B1[D1++]=Z2,B1[D1++]=t1,B1[D1++]=Z2,B1[D1++]=Q2,B1[D1++]=t1}let Q1=new B2.BufferAttribute(B1.subarray(0,D1),1);return X2.set(e,Q1),Q1}return{mesh:x1,height:B,info:W,thematic:z1,merge(e,g1=1){let P1=g1===!0?2:g1||1,B1=P1>1?_2(P1):s;if(y1.index!==B1)y1.setIndex(B1);if(m1.visible===e)return;m1.visible=e;for(let D1 of c1)D1.visible=!e},detail(e,g1,P1){if(e<0.6&&!J1)J1=!0,j8(()=>B8($+"ground-field.webp?v="+c.revision,{priority:"low"})).then((B1)=>{B1.format=B2.RGFormat,B1.generateMipmaps=!1,B1.minFilter=B2.LinearFilter,B1.magFilter=B2.LinearFilter,B1.needsUpdate=!0,z1.groundField.value=B1,z1.fieldReady.value=1,S()}).catch(()=>{J1=!1});if(e>=0.16||z1.sportReady.value||U1)return;if(!W.sportsBounds?.some(([B1,D1,Q1,M1])=>g1.x+P1>=B1&&g1.x-P1<=Q1&&g1.z+P1>=D1&&g1.z-P1<=M1))return;U1=!0,K0("athletics-grain").then((B1)=>{z1.sportGrain.value=B1,z1.sportReady.value=1,S()}).catch(()=>{}).finally(()=>{U1=!1})},onChange(e){S=e},set(e,g1){if(e==="baseline"&&g1===1)A("satellite","sentinel-rgb.webp");if(e==="canopyHeights"&&g1)A("chm","canopy.png",!0);if((e==="contours"||e==="districtView")&&g1)A("districtTex","districts.png");z1[e].value=g1}}}async function H4($){let J=$?.width,Y=$?.height;if(!J||!Y||typeof OffscreenCanvas!=="function")return null;let U=Math.ceil(J/16),M=Math.ceil(Y/16),Q=new Uint8Array(U*M).fill(1),W=128,V=new OffscreenCanvas(J,W),D=V.getContext("2d",{willReadFrequently:!0});if(!D)return null;for(let I=0;I<Y;I+=W){let E=Math.min(W,Y-I);D.clearRect(0,0,J,W),D.drawImage($,0,I,J,E,0,0,J,E);let X=D.getImageData(0,0,J,E).data;for(let _=0;_<E;_++){let N=(I+_>>4)*U,G=_*J*4;for(let S=0;S<J;S++)if(X[G+S*4+3]<1)Q[N+(S>>4)]=0}await new Promise((_)=>setTimeout(_,0))}return{width:J,height:Y,cols:U,full:Q}}import*as R2 from"three";var o3="#606160",n3="#6b6d6a",H0={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function u0($,J){if($.length<2)return $;let[Y,U]=J||(([_,N])=>[N[1]-_[1],_[0]-N[0]])([$[0],$.at(-1)]),M=Math.hypot(Y,U),Q=Y/M,W=U/M,V=-W,D=Q,I=0;for(let[_,N]of $)I+=_*Q+N*W;I/=$.length;let E=$.map(([_,N])=>_*V+N*D),X=[Math.min(...E),Math.max(...E)];if($[0][0]*V+$[0][1]*D>$.at(-1)[0]*V+$.at(-1)[1]*D)X.reverse();return X.map((_)=>[I*Q+_*V,I*W+_*D])}function P6($,J,Y=H0.crosswalk.depth,U){let{bar:M,gap:Q}=H0.crosswalk,W=$.at(-1).d,V=Math.floor((W+Q)/(M+Q)),D=(W-(V-1)*(M+Q))/2,I=[];for(let E=0;E<V;E++){let X=J($,D+E*(M+Q)),[_,N]=U||[X.nx,X.nz],G=Y/(2*Math.hypot(_,N));I.push([[-1,1].map((S)=>[X.x+S*_*G,X.z+S*N*G]),M])}return I}var V4={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function p0({center:$,direction:J,length:Y,movement:U}){let M=Math.hypot(...J),Q=J[0]/M,W=J[1]/M;return V4[U].map(([V,D])=>[$[0]+Y*(D*Q+V*W),$[1]+Y*(D*W-V*Q)])}function E6($,J){let{band:Y,stroke:U,crossing:M,polygon:Q,guideArrow:W}=J;for(let V of $){let q=function(H,B,C){if(!S.has(H))S.set(H,{type:B,points:[]});S.get(H).points.push(C)},A=function(H=new Set){for(let[B,C]of S)if(!H.has(B)){if(C.points.length>=2)U(C.type,C.points);S.delete(B)}},D=V.sections,I=V.axis==="x",E=V.name==="成府路",X=(H,B)=>I?[H,B]:[B,H],_=(H)=>V.openings.some(([B,C])=>H>=B&&H<=C),N=(H,B,C)=>{let[T,P,k,h,g]=H;return X(T,B<0?P+(k-P)*C:h+(g-h)*C)};for(let H of V.links){let B=H.kind==="footway",C=H.kind==="cycleway";J.link(H.points,B?2.2:C?3.3:H.kind==="service"?4.2:6,B?"#b9b2a2":n3,B?2:1)}let G=(H,B)=>V.shoulderOpenings[H].some(([C,T])=>B>=C&&B<=T),S=new Map;for(let H=0;H<D.length;H++){let g=function(n,W1,X1){h.add(n),q(n,W1,X1)},[B,C,T,P,k]=D[H];if(H){let[n,W1,X1,c,w]=D[H-1],f=(B+n)/2,t=(a,I1,U1,J1,z1,m,K1)=>Y(X(n,a),X(n,I1),X(B,U1),X(B,J1),z1,m,K1);t(W1,w,k,C,o3,0.09,1);{if(!_(f)&&(c-X1>0.45||P-T>0.45)){if(t(X1,c,P,T,E?"#b5b2a5":"#7b9055",0.115,E?2:5),!E&&c-X1>1.2&&P-T>1.2)t(X1,X1+0.2,T+0.2,T,"#b7b2a3",0.125,0),t(c-0.2,c,P,P-0.2,"#b7b2a3",0.125,0)}if(!I&&!G(1,f)){let a=(I1)=>I1<135?1.15+0.8*Math.max(0,(I1+460)/595):2.1;t(w,w+a(n),k+a(B),k,"#b8ad9c",0.074,2)}else if(E)for(let a of[-1,1]){if(G(a<0?0:1,f))continue;let I1=a<0?W1:w,U1=a<0?C:k;t(I1,I1+a*1.5,U1+a*1.5,U1,"#a4a58a",0.092,1),t(I1+a*1.5,I1+a*4.7,U1+a*4.7,U1+a*1.5,"#999a93",0.087,1)}}}if(_(B)){A();continue}let h=new Set;if(P-T<0.45)g("center","opposing",X(B,(P+T)/2));for(let n of[-1,1]){let W1=n<0?C:k;if(!G(n<0?0:1,B))g("edge"+n,"edge",X(B,W1-n*0.28));if(V.dividedRuns.some(([c,w,f])=>c===n&&B>=w&&B<=f)){let c=V.dividedLanes;for(let w=1;w<c;w++)g(n+"lane"+w,"lane",N(D[H],n,w/c))}else if(I)g("cycle"+n,"edge",X(B,W1-n*2.65));if(H%22===12){let c=(I?1:-1)*n;W(N(D[H],n,0.5),I?[c,0]:[0,c])}}A(h)}A();for(let H of V.crossingStations){let B=D.findIndex((g)=>g[0]>=H);if(B<=0)continue;let C=D[B-1],T=D[B],P=(H-C[0])/(T[0]-C[0]),k=(g)=>C[g]+P*(T[g]-C[g]),h=k(3)-k(2)>1?[[k(1),k(2)],[k(3),k(4)]]:[[k(1),k(4)]];for(let[g,n]of h)M([X(H,g+0.25),X(H,n-0.25)],4);for(let g of[-1,1]){let n=(I?1:-1)*g,W1=H-n*4.1,X1=g<0?k(1):k(3),c=g<0?k(2):k(4);U("stop",[X(W1,X1+0.25),X(W1,c-0.25)])}}if(!I){let H=D.find((k)=>k[0]>=144),B=D.find((k)=>k[0]>=168),C=(H[2]+H[3])/2,T=(B[2]+B[3])/2,P=(k)=>X(H[0]+(B[0]-H[0])*k,C+(T-C)*k);for(let k=1;k<11;k++){let h=k/11,[g,n]=P(h),W1=h*1.75;Q([[g-W1,n+0.85],[g+W1,n-0.85],[g+W1,n-0.55],[g-W1,n+1.15]],"#e2decd",0.158)}}}}function A6($,J){let{stroke:Y,polygon:U,profile:M,atDistance:Q,flat:W,quad:V,beam:D}=J;for(let I of $.edges)Y("seam",I);for(let I of $.observedEdges)Y("curbJoint",I);for(let I of $.parking)U(I.ring,"#96948b",0.074);for(let I of $.bikes)U(I.ring,"#b2aa9b",0.074);for(let I of $.parking)for(let E of I.rows)Y("parking",E);for(let I of $.bikes)for(let[E,X]of I.rows){let _=W(...E,0.73),N=W(...X,0.73);D(W(...E,0.07),_,0.052,"#827e72"),D(_,N,0.052,"#a29e92"),D(N,W(...X,0.07),0.052,"#827e72")}for(let I of $.stairs){let E=M(I.points,1.25),X=E.at(-1).d,_=I.count||Math.max(2,Math.round(X/0.43)),N=(q,A)=>[-1,1].map((H)=>W(q.x+H*q.nx*I.width/2,q.z+H*q.nz*I.width/2,A)),G=N(E[0],0.085),S;for(let q=1;q<=_;q++){let A=N(Q(E,q*X/_),0.085),H=Math.max(...[...G,...A].map((C)=>C[1])),B=([C,,T],P)=>[C,P,T];if(V(B(G[0],H),B(G[1],H),B(A[1],H),B(A[0],H),q%2?"#b1aa97":"#b9b19e"),S!==void 0)V(B(G[0],S),B(G[1],S),B(G[1],H),B(G[0],H),"#948d7c");S=H,G=A}}for(let I of $.fixtures){let[E,X]=I.p;if(I.type==="bollard"){D(W(E,X,0.04),W(E,X,0.85),0.18,"#787971");continue}let[_,N]=I.dir,G=(S,q,A)=>W(E+S*_-q*N,X+S*N+q*_,A);if(D(G(-3.4,0,0),G(-3.4,0,2.9),0.12,"#6f777a"),V(G(-3.4,-0.05,1.7),G(-3.4,0.55,1.7),G(-3.4,0.55,2.85),G(-3.4,-0.05,2.85),"#c9cfd2"),D(G(-3.4,0.25,2.86),G(-3.4,0.25,2.98),0.62,"#3f6f9a"),I.shelter){for(let B of[-2.8,0,2.8])D(G(B,0.95,0),G(B,0.95,2.55),0.1,"#737a7d"),D(G(B,-0.19999999999999998,0),G(B,-0.19999999999999998,2.55),0.08,"#737a7d");let H=(B,C,T)=>G(B,C,T);V(H(-3.1,-0.6,2.75),H(3.1,-0.6,2.75),H(3.1,1.2,2.75),H(-3.1,1.2,2.75),"#c8cbca"),V(H(-3.1,-0.6,2.55),H(3.1,-0.6,2.55),H(3.1,1.2,2.55),H(-3.1,1.2,2.55),"#8e9394");for(let[B,C,T,P]of[[-3.1,-0.6,3.1,-0.6],[-3.1,1.2,3.1,1.2],[-3.1,-0.6,-3.1,1.2],[3.1,-0.6,3.1,1.2]])V(H(B,C,2.55),H(T,P,2.55),H(T,P,2.75),H(B,C,2.75),"#aeb2b2");V(G(-2.8,0.95,0.25),G(2.8,0.95,0.25),G(2.8,0.95,2.2),G(-2.8,0.95,2.2),"#93a3a6");for(let B of[0.83,1.0699999999999998])V(G(2.15,B,0.1),G(2.8,B,0.1),G(2.8,B,2.1),G(2.15,B,2.1),"#d9dcd4");V(G(2.15,0.83,2.1),G(2.8,0.83,2.1),G(2.8,1.0699999999999998,2.1),G(2.15,1.0699999999999998,2.1),"#9ea3a3")}if(I.bench||I.shelter)D(G(-1.6,0.55,0.46),G(1.6,0.55,0.46),0.38,"#8a8f90")}}var W3="#eee9d9",C6="#c7c6b6",m0=new Map;function U8($){if(!m0.has($))m0.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return m0.get($)}var V0=o3,N4="#999791";async function T6(){let $=S3("art/environment/city-first.webp"),[J,Y,U,M]=await Promise.all([n2("art/3d/surfaces.json",{fetcher:F8}),n2("data/zhongguancun-avenue.json",{fetcher:F8}),j8((V)=>B8($||"art/environment/city-preview.webp?v=16200",V?{cache:"reload"}:void 0)),j8((V)=>B8("art/environment/city-land.webp?v=3",V?{cache:"reload"}:void 0))]);U.anisotropy=4,j1.envCityMap.value=U,U.userData.standIn=Boolean($),j1.envLandMap.value=M;let Q=(V)=>n2(V,{read:"blob"}).then((D)=>new Response(D.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),W=g8.then(()=>Promise.all([Q("art/3d/paving.bin.gz"),Q("art/3d/bridge-decks.bin.gz"),n2("art/3d/footbridges.json")])).then(([V,D,I])=>({packed:V,deckBuffer:D,footbridges:I}));return{data:J,avenue:Y,context:U,heavy:W}}function q6($,J,Y,U,{data:M,avenue:Q,context:W,heavy:V},D){let I=W,E=U,X=new R2.Group,_=new R2.Group,N=new R2.Group,G=new Map;$.add(X,_),N.visible=!1,X.add(N);let[S,q,A,H]=X3,B=new R2.PlaneGeometry(A-S,H-q,180,150);B.rotateX(-Math.PI/2),B.translate((A+S)/2,0,(q+H)/2);let C=B.attributes.position;for(let f=0;f<C.count;f++)C.setY(f,U(C.getX(f),C.getZ(f))-0.7);let T=new R2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${K8}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),P=new R2.Mesh(B,T);P.renderOrder=$6,$.add(P);let k=!1,h=0;if(I.userData.standIn)D3.then(()=>j8(()=>B8("art/environment/city-preview.webp?v=16200"))).then((f)=>{if(f.anisotropy=4,j1.envCityMap.value===I)j1.envCityMap.value=f,Y();I.dispose(),I=f},(f)=>console.warn("City map",f));function g(f){let t=u2().textureSize>=1024?6:3;if(k||f>t||Date.now()<h)return;k=!0,j3.then(()=>B8("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((a)=>{a.anisotropy=4,j1.envCityMap.value=a,I.dispose(),Y()},()=>{k=!1,h=Date.now()+30000})}let n=[],W1=!1,c={data:M,roads:X,sports:_,outer:P,guide:N,detail:g,setWide:(f)=>{W1=f;for(let t of n)t.setWide(f)}};Promise.all([V,a8()]).then(([f])=>N3(()=>w(f))).catch((f)=>console.error("Campus surfaces",f));function w({packed:f,deckBuffer:t,footbridges:a}){function I1(L,R,v,x,u,V1=0,T1=null){let r=L.id+":"+Math.floor(R[0]/175)+","+Math.floor(R[2]/175),N1=G.get(r);if(!N1)N1={group:L,p:[],c:[],k:[],a:[]},G.set(r,N1);if(N1.p.push(...R,...v,...x),N1.c.push(...u,...u,...u),N1.k.push(V1,V1,V1),L===_)N1.a.push(...T1?T1.flat():[0,0,0,0,0,0,0,0,0])}function U1(L,R,v){return[L,E(L,R)+v,R]}function J1(L,R,v,x,u,V1,T1=0,r=null){I1(L,R,v,x,V1,T1,r&&[r[0],r[1],r[2]]),I1(L,R,x,u,V1,T1,r&&[r[0],r[2],r[3]])}let z1={groundExtent:D?.groundExtent??{value:null},extentBounds:D?.bounds??{value:new R2.Vector4(0,0,1,1)}},m=2,K1={value:0},x1=new R2.Vector2,_1=(L)=>new R2.ShaderMaterial({side:R2.DoubleSide,uniforms:{...J.thematic,...z1,...L?{linePixel:K1}:{}},defines:{...D?.groundExtent?{GROUND_EXTENT:1}:{},...L?{LINES:1}:{}},...L?{transparent:!0,depthWrite:!1,blending:R2.CustomBlending,blendEquation:R2.AddEquation,blendSrc:R2.SrcAlphaFactor,blendDst:R2.OneMinusSrcAlphaFactor,blendSrcAlpha:R2.ZeroFactor,blendDstAlpha:R2.OneFactor}:{},vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    #ifdef LINES
    attribute vec3 across;uniform float linePixel;varying float cover;
    #endif
    void main(){
      p=position;ink=tint;k=surface;
      #ifdef LINES
      // Half width in metres against the half width LINE_PX pixels need here (linePixel: metres
      // per pixel of the orthographic view, 0 when unknown).
      float hw=length(across),need=.5*${m.toFixed(2)}*linePixel;cover=1.;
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
    }`}),c1=_1(!1),W2=_1(!0);function r1(L,R,v){if(!v.isOrthographicCamera){K1.value=0;return}let x=L.getRenderTarget(),u=x?x.height:L.getDrawingBufferSize(x1).y;K1.value=(v.top-v.bottom)/v.zoom/Math.max(1,u)}function s(L,R=2.4){let v=[],x=0;for(let u=1;u<L.length;u++){let[V1,T1]=L[u-1],[r,N1]=L[u],S1=r-V1,i1=N1-T1,s1=Math.hypot(S1,i1);if(s1<0.003)continue;let C1=Math.ceil(s1/R);for(let p1=0;p1<C1;p1++)v.push([V1+S1*p1/C1,T1+i1*p1/C1,x+s1*p1/C1]);x+=s1}if(x)v.push([...L.at(-1),x]);return v.map(([u,V1,T1],r)=>{let N1=v[Math.max(0,r-1)],S1=v[Math.min(v.length-1,r+1)],i1=S1[0]-N1[0],s1=S1[1]-N1[1],C1=Math.hypot(i1,s1)||1;return{x:u,z:V1,d:T1,nx:-s1/C1,nz:i1/C1}})}function M2(L,R,v){let x=L.x+R*L.nx,u=L.z+R*L.nz;return[x,v===null?E(x,u):v,u]}function P2(L,R,v){let x={};for(let u of["x","z","nx","nz","d"])x[u]=L[u]+(R[u]-L[u])*v;return x}function y1(L,R,v,x,u,V1,T1=0,r=null){let N1=U8(u);for(let S1=1;S1<R.length;S1++){let i1=R[S1-1],s1=R[S1];if(s1.d<=i1.d)continue;for(let C1=i1.d;C1<s1.d-0.00001;){let p1=r?r[0]+r[1]:1,L1=C1-Math.floor((C1+0.0000001)/p1)*p1,J2=!r||L1<r[0]-0.0000001,L2=r?Math.min(s1.d,C1-L1+(J2?r[0]:p1)):s1.d;if(J2){let A2=P2(i1,s1,(C1-i1.d)/(s1.d-i1.d)),E2=P2(i1,s1,(L2-i1.d)/(s1.d-i1.d)),w2=[[A2,-1],[A2,1],[E2,1],[E2,-1]],F2=w2.map(([S2,U2])=>{let t2=M2(S2,v+U2*x/2,null);return t2[1]+=V1,t2});J1(L,...F2,N1,T1,L===_?w2.map(([S2,U2])=>[S2.nx*U2*x/2,0,S2.nz*U2*x/2]):null)}C1=L2}}}function m1(L,R,v,x,u){let V1=new R2.Vector3(...R),T1=new R2.Vector3(...v),r=T1.clone().sub(V1).normalize(),N1=new R2.Vector3().crossVectors(r,Math.abs(r.y)>0.9?new R2.Vector3(1,0,0):new R2.Vector3(0,1,0)).normalize().multiplyScalar(x/2),S1=new R2.Vector3().crossVectors(r,N1).normalize().multiplyScalar(x/2),i1=(L1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([J2,L2])=>L1.clone().addScaledVector(N1,J2).addScaledVector(S1,L2).toArray()),s1=i1(V1),C1=i1(T1),p1=U8(u);for(let L1=0;L1<4;L1++)J1(L,s1[L1],s1[(L1+1)%4],C1[(L1+1)%4],C1[L1],p1);J1(L,...C1,p1)}let X2=new DataView(f);for(let L=0;L<X2.byteLength;L+=14){let R=X2.getUint16(L+12,!0),v=[0,4,8].map((x)=>U1(X2.getInt16(L+x,!0)/16,X2.getInt16(L+x+2,!0)/16,0.032));I1(X,...v,U8(R===1?n3:R===4?"#a09b90":N4),R)}let _2=Q.sections,e=[_2[0][0]-4,_2.at(-1)[0]+4],g1=(L,R)=>{if(R<e[0]||R>e[1])return!1;let v=_2[Math.max(0,Math.min(_2.length-1,Math.round((R-_2[0][0])/2)))];return L>v[1]+0.6&&L<v[3]-0.6},P1=new DataView(t);for(let L=0;L<P1.byteLength;L+=40){if(P1.getUint8(L+39))continue;let R=[0,12,24].map((u)=>[0,4,8].map((V1)=>P1.getFloat32(L+u+V1,!0))),v=[36,37,38].map((u)=>P1.getUint8(L+u)),x=v[0]===119&&v[1]===122&&v[2]===118;if(!x&&R.every(([u,,V1])=>g1(u,V1)))continue;I1(X,...R,x?U8(R[0][0]>380?o3:n3):v.map((u)=>u/255),x?1:0)}function B1(L,R){let v=1;while(v<L.length-1&&L[v].d<R)v++;let x=L[v-1],u=L[v];return P2(x,u,R2.MathUtils.clamp((R-x.d)/(u.d-x.d),0,1))}function D1(L,R,v=0){let x=H0[L];y1(X,R,v,x.width,x.color||W3,x.lift??0.158,0,x.pattern)}function Q1(L,R,v){for(let[x,u]of P6(s(u0(L,v),1),B1,R,v))y1(X,s(x,1),0,u,"#dedbcc",0.162)}function M1(L,R,v){let x=R2.ShapeUtils.triangulateShape(L.map(([u,V1])=>new R2.Vector2(u,V1)),[]);for(let u of x)I1(X,...u.map((V1)=>U1(...L[V1],v)),U8(R))}let p=Q.sections,A1=(L)=>Q.openings.some(([R,v])=>L>=R&&L<=v),n1=(L,R)=>(L??Q.openings).some(([v,x])=>R>=v&&R<=x);function d1(L,R,v){let x=U1(L,R,v);if(R>p.at(-1)[0]-12)for(let u of[-1.5,1.5])x[1]=Math.max(x[1],U1(L,R+u,v)[1]);return x}function t1(L,R){if(R<p[0][0]||R>p.at(-1)[0])return!1;let v=Math.min(p.length-1,Math.round((R-p[0][0])/2));return L>=p[v][1]-0.45&&L<=p[v][3]+0.45}function Z2(L,R){let v=L.findIndex((T1)=>T1[0]>=R);if(v<=0)return v===0?L[0]:L.at(-1);let x=L[v-1],u=L[v],V1=(R-x[0])/(u[0]-x[0]);return x.map((T1,r)=>T1+(u[r]-T1)*V1)}let Q2=Q.junction.verges;for(let L=1;L<p.length;L++){let[R,v,,x]=p[L-1],[u,V1,,T1]=p[L];if(R<Q2[0][0]||u>Q2.at(-1)[0]||A1((R+u)/2))continue;let[,r,N1]=Z2(Q2,R),[,S1,i1]=Z2(Q2,u);for(let[s1,C1,p1,L1]of[[r,v,V1,S1],[x,N1,i1,T1]])J1(X,U1(s1,R,0.052),U1(C1,R,0.052),U1(p1,u,0.052),U1(L1,u,0.052),U8("#9a958b"),2)}let k2=(L)=>{let R=p[0][0],v=p.at(-1)[0],x=[];return L.forEach((u,V1)=>{let T1=L[V1-1];if(T1){for(let r of T1[1]<u[1]?[R,v]:[v,R])if((T1[1]-r)*(u[1]-r)<0)x.push([T1[0]+(u[0]-T1[0])*(r-T1[1])/(u[1]-T1[1]),r])}if(u[1]>=R&&u[1]<=v)x.push(u)}),x};for(let L of Q.sides){let R=k2(L.points);if(R.length<2)continue;let v=s(R,1.7),x=L.kind==="footway",u=L.kind==="cycleway";y1(X,v,0,x?2.45:u?3.1:4.4,x?"#9c968c":V0,0.067,x?2:1)}{let[L,R,,v]=p[0];for(let x=R;x<v;x+=2){let u=Math.min(v,x+2);J1(X,U1(x,L-4.5,0.09),U1(u,L-4.5,0.09),U1(u,L+0.6,0.06),U1(x,L+0.6,0.06),U8(V0),1)}}for(let L=1;L<p.length;L++){let[R,v,x,u]=p[L-1],[V1,T1,r,N1]=p[L],S1=(s1,C1,p1,L1,J2,L2,A2)=>{let E2=Math.max(1,Math.ceil(Math.max(Math.abs(C1-s1),Math.abs(p1-L1))/2));for(let w2=0;w2<E2;w2++){let F2=w2/E2,S2=(w2+1)/E2;J1(X,d1(s1+(C1-s1)*F2,R,J2),d1(s1+(C1-s1)*S2,R,J2),d1(L1+(p1-L1)*S2,V1,J2),d1(L1+(p1-L1)*F2,V1,J2),U8(L2),A2)}};S1(v,x,r,T1,0.09,V0,1),S1(x,u,N1,r,0.09,V0,1);let i1=(R+V1)/2;if(!n1(Q.medianGaps,i1))S1(x-0.22,x+0.22,r+0.22,r-0.22,0.16,"#c2baa1",0);if(!n1(Q.kerbOpenings?.west,i1))S1(v-0.16,v+0.1,T1+0.1,T1-0.16,0.12,"#a8a596",0);if(!n1(Q.kerbOpenings?.east,i1))S1(u-0.1,u+0.16,N1+0.16,N1-0.1,0.12,"#a8a596",0);if(L%28===0&&!A1(R))for(let[s1,C1]of[[(v+x)/2,1],[(x+u)/2,-1]]){let p1=(J2,L2)=>U1(s1+L2,R+C1*J2,0.18),L1=U8("#afd6d9");J1(N,p1(-1.9,-0.18),p1(-1.9,0.18),p1(0.3,0.18),p1(0.3,-0.18),L1),I1(N,p1(0.3,-0.72),p1(0.3,0.72),p1(2,0),L1)}}function r2(L){let R=Q.openings.find(([u,V1])=>L>=u&&L<=V1),[v,x]=R?[R[0]-20,R[1]+20]:[L-12,L+12];return[Z2(p,x)[2]-Z2(p,v)[2],x-v]}for(let L of Q.markings)if(L.type==="crosswalk"){let R=L.points.reduce((v,x)=>v+x[1],0)/L.points.length;Q1(L.points,L.depth,r2(R))}else if(L.type==="arrow")M1(p0(L),W3,0.16);else D1(L.type,s(L.points,1.4));let p2={profile:s,atDistance:B1,flat:U1,crossing:Q1,polygon:M1,link:(L,R,v,x)=>y1(X,s(L,1.8),0,R,v,0.068,x),stroke:(L,R)=>D1(L,s(R,1.4)),beam:(L,R,v,x)=>m1(X,L,R,v,x),quad:(L,R,v,x,u)=>J1(X,L,R,v,x,U8(u)),band:(L,R,v,x,u,V1,T1)=>{let r=Math.max(1,Math.ceil(Math.max(Math.hypot(R[0]-L[0],R[1]-L[1]),Math.hypot(v[0]-x[0],v[1]-x[1]))/2)),N1=(S1,i1,s1)=>U1(S1[0]+(i1[0]-S1[0])*s1/r,S1[1]+(i1[1]-S1[1])*s1/r,V1);for(let S1=0;S1<r;S1++)J1(X,N1(L,R,S1),N1(L,R,S1+1),N1(x,v,S1+1),N1(x,v,S1),U8(u),T1)},guideArrow:(L,R)=>{let v=p0({center:L,direction:R,length:3.6,movement:"through"}),x=R2.ShapeUtils.triangulateShape(v.map(([u,V1])=>new R2.Vector2(u,V1)),[]);for(let u of x)I1(N,...u.map((V1)=>U1(...v[V1],0.18)),U8("#afd6d9"))}},Y2=(L)=>L.reduce((R,v,x)=>x?R+Math.hypot(v[0]-L[x-1][0],v[1]-L[x-1][1]):0,0);E6(M.citySections.map((L)=>({...L,links:L.links.filter((R)=>R.kind!=="cycleway"||Y2(R.points)>=12)})),p2),A6(M.campusStreets,p2);function K2(L,R){return M.citySections.some((v)=>{let[x,u]=v.axis==="x"?[L,R]:[R,L];if(x<v.sections[0][0]||x>v.sections.at(-1)[0])return!1;let[,V1,,,T1]=Z2(v.sections,x);return u>=V1-1&&u<=T1+1&&v.crossingStations.some((r)=>Math.abs(r-x)<9)})}function k1(L,R){return M.citySections.some((v)=>{let[x,u]=v.axis==="x"?[L,R]:[R,L];if(x<v.sections[0][0]||x>v.sections.at(-1)[0])return!1;let[,V1,,,T1]=Z2(v.sections,x);return u>=V1-6&&u<=T1+6})}let O2=Q.markings.filter((L)=>L.type==="crosswalk").map((L)=>{let R=L.points.reduce((v,x)=>v+x[1],0)/L.points.length;return u0(L.points,r2(R))}),V2=(L,R)=>O2.some(([v,x])=>{let u=x[0]-v[0],V1=x[1]-v[1],T1=Math.max(0,Math.min(1,((L-v[0])*u+(R-v[1])*V1)/(u*u+V1*V1)));return Math.hypot(v[0]+u*T1-L,v[1]+V1*T1-R)<5});for(let{p:L,axis:R,width:v,marked:x}of M.crossings){let[u,V1]=L,[T1,r]=R,N1=-r,S1=T1;if(t1(u,V1)||V2(u,V1)||K2(u,V1)||x==="location only"&&k1(u,V1))continue;Q1([[u-N1*v/2,V1-S1*v/2],[u+N1*v/2,V1+S1*v/2]],3.3)}for(let L of M.imagePaint.filter((R)=>!t1(...R.points[0])))y1(X,s(L.points),0,L.width,L.color,0.121);for(let[,L]of M.curbs){let R=s(L,1);for(let v=1;v<R.length;v++){let x=R[v-1],u=R[v];m1(X,[x.x,E(x.x,x.z)+0.12,x.z],[u.x,E(u.x,u.z)+0.12,u.z],0.145,"#bab6a6")}}let K=[];for(let{p:L,axis:R,width:v}of M.signals){if(K.some((S1)=>Math.hypot(S1[0]-L[0],S1[1]-L[1])<9))continue;K.push(L);let[x,u]=R,V1=L[1]+x*(v/2+0.8),T1=L[0]-u*(v/2+0.8);if(t1(...L)){let[,S1,,i1]=Z2(p,V1);T1=u>0?S1-0.7:i1+0.7}let r=E(T1,V1);m1(X,[T1,r,V1],[T1,r+4.5,V1],0.14,C6);let N1=[T1+u*2.8,r+4.35,V1-x*2.8];m1(X,[T1,r+4.35,V1],N1,0.13,C6),m1(X,[N1[0],N1[1]-0.72,N1[2]],N1,0.3,"#404845");for(let S1=0;S1<3;S1++){let i1=[N1[0]-x*0.17,N1[1]-0.13-0.23*S1,N1[2]-u*0.17];m1(X,i1,[i1[0]-x*0.05,i1[1],i1[2]-u*0.05],0.13,["#ad7465","#a79764","#688b75"][S1])}}let F=U,b={walk:U8("#8f928e"),fascia:U8("#bec1c0"),soffit:U8("#959a9a"),panel:U8("#c9cbc8"),inner:U8("#b3b5b2"),rail:"#7d878b",pier:"#c2bfb7",tread:U8("#aaa79e"),riser:U8("#8e8b83")},H1=0.9,$1=1.15,E1=(L,R,v)=>[L[0]+R[0]*v,L[1]+R[1]*v],l=(L,R)=>{let v=R[0]-L[0],x=R[1]-L[1],u=Math.hypot(v,x)||1;return[v/u,x/u]},d=(L,R)=>[L[0],R,L[1]];function f1(L,R,v,x,u){let V1=[u[0]*0.08,u[1]*0.08],r=[L[0]-V1[0],L[1]-V1[1]],N1=[R[0]-V1[0],R[1]-V1[1]],S1=[L[0]+V1[0],L[1]+V1[1]],i1=[R[0]+V1[0],R[1]+V1[1]];J1(X,d(S1,v-H1*0.5),d(i1,x-H1*0.5),d(i1,x+0.3),d(S1,v+0.3),b.panel),J1(X,d(r,v),d(N1,x),d(N1,x+0.3),d(r,v+0.3),b.inner),J1(X,d(S1,v+0.3),d(i1,x+0.3),d(N1,x+0.3),d(r,v+0.3),b.panel);let s1=Math.hypot(R[0]-L[0],R[1]-L[1]),C1=Math.max(1,Math.round(s1/1.5));for(let p1=0;p1<=C1;p1++){let L1=p1/C1,J2=v+(x-v)*L1,L2=L[0]+(R[0]-L[0])*L1,A2=L[1]+(R[1]-L[1])*L1;m1(X,[L2,J2+0.3,A2],[L2,J2+$1,A2],0.06,b.rail)}for(let p1 of[0.7,$1])m1(X,[L[0],v+p1,L[1]],[R[0],x+p1,R[1]],p1===$1?0.07:0.045,b.rail)}function N2(L,R,v,x,u,V1=[!0,!0],T1=H1){let r=l(L,R),N1=[-r[1],r[0]],S1=u/2,i1=[L[0]+N1[0]*S1,L[1]+N1[1]*S1],s1=[L[0]-N1[0]*S1,L[1]-N1[1]*S1],C1=[R[0]+N1[0]*S1,R[1]+N1[1]*S1],p1=[R[0]-N1[0]*S1,R[1]-N1[1]*S1];J1(X,d(i1,v),d(C1,x),d(p1,x),d(s1,v),b.walk),J1(X,d(i1,v-T1),d(C1,x-T1),d(p1,x-T1),d(s1,v-T1),b.soffit);for(let[L1,J2]of[[i1,C1],[s1,p1]])J1(X,d(L1,v),d(J2,x),d(J2,x-T1),d(L1,v-T1),b.fascia);if(V1[0])f1(i1,C1,v,x,N1);if(V1[1])f1(s1,p1,v,x,[-N1[0],-N1[1]])}function l1(L,R,v,x,u=H1){let V1=[-R[1],R[0]],T1=x/2,r=[L[0]+V1[0]*T1,L[1]+V1[1]*T1],N1=[L[0]-V1[0]*T1,L[1]-V1[1]*T1];return J1(X,d(r,v),d(N1,v),d(N1,v-u),d(r,v-u),b.fascia),[r,N1]}function q1(L,R,v=0.7){let x=F(L[0],L[1]);if(R-x<0.3)return;m1(X,[L[0],x,L[1]],[L[0],R,L[1]],v,b.pier)}for(let L of a?.bridges||[]){let R=L.width,v=-1/0;for(let r of L.decks)for(let N1=1;N1<r.length;N1++)for(let S1=0;S1<=1;S1+=0.05){let i1=r[N1-1][0]+(r[N1][0]-r[N1-1][0])*S1,s1=r[N1-1][1]+(r[N1][1]-r[N1-1][1])*S1;v=Math.max(v,F(i1,s1))}let x=v+5+H1,u=(r)=>r[0].toFixed(1)+","+r[1].toFixed(1),V1=new Map;for(let r of L.flights){if(!V1.has(u(r.at)))V1.set(u(r.at),[]);V1.get(u(r.at)).push(r)}let T1=new Map;for(let r of L.decks)for(let N1 of[r[0],r.at(-1)])T1.set(u(N1),(T1.get(u(N1))||0)+1);for(let r of L.decks)for(let N1=1;N1<r.length;N1++){let S1=r[N1-1],i1=r[N1],s1=l(S1,i1),C1=[-s1[1],s1[0]],p1=[!1,!1];for(let[L1,J2,L2]of[[S1,-1,!0],[i1,1,!1]]){if(L2?N1!==1:N1!==r.length-1)continue;let A2=V1.get(u(L1))||[],E2=T1.get(u(L1))>1,w2=A2.length?Math.max(...A2.map((U2)=>U2.width))+0.3:E2?R/2:0.4,F2=E1(L1,s1,J2*w2);if(N2(L2?F2:L1,L2?L1:F2,x,x,R,[!A2.some((U2)=>U2.dir[0]*C1[0]+U2.dir[1]*C1[1]>0.5),!A2.some((U2)=>U2.dir[0]*C1[0]+U2.dir[1]*C1[1]<-0.5)]),!E2){let[U2,t2]=l1(F2,s1,x,R);if(!A2.some((y2)=>y2.dir[0]*s1[0]*J2+y2.dir[1]*s1[1]*J2>0.5))f1(U2,t2,x,x,[s1[0]*J2,s1[1]*J2])}let S2=F(L1[0],L1[1]);m1(X,[L1[0]-C1[0]*R*0.25,S2,L1[1]-C1[1]*R*0.25],[L1[0]-C1[0]*R*0.25,x-H1,L1[1]-C1[1]*R*0.25],0.8,b.pier),m1(X,[L1[0]+C1[0]*R*0.25,S2,L1[1]+C1[1]*R*0.25],[L1[0]+C1[0]*R*0.25,x-H1,L1[1]+C1[1]*R*0.25],0.8,b.pier),m1(X,[L1[0]-C1[0]*R*0.42,x-H1-0.35,L1[1]-C1[1]*R*0.42],[L1[0]+C1[0]*R*0.42,x-H1-0.35,L1[1]+C1[1]*R*0.42],0.7,b.pier)}if(N2(S1,i1,x,x,R),N1<r.length-1){let L1=R/2,J2=i1,L2=[[-L1,-L1],[L1,-L1],[L1,L1],[-L1,L1]].map(([A2,E2])=>[J2[0]+s1[0]*A2+C1[0]*E2,J2[1]+s1[1]*A2+C1[1]*E2]);J1(X,...L2.map((A2)=>d(A2,x+0.004)),b.walk),J1(X,...L2.map((A2)=>d(A2,x-H1)),b.soffit)}}for(let r of L.flights){let{dir:N1,width:S1}=r,i1=L.decks.find((j2)=>u(j2[0])===u(r.at)||u(j2.at(-1))===u(r.at)),s1=i1?u(i1[0])===u(r.at)?l(i1[1],i1[0]):l(i1.at(-2),i1.at(-1)):N1,p1=Math.abs(N1[0]*-s1[1]+N1[1]*s1[0])>0.5?E1(E1(r.at,s1,S1/2+0.15),N1,R/2):E1(r.at,N1,S1+0.3),L1=E1(p1,N1,14),J2=x-F(L1[0],L1[1]),L2=Math.max(4,Math.round(J2/0.155)),A2=J2/L2,E2=0.3,w2=Math.floor(L2/2),F2=1.6,S2=(j2)=>j2*E2+(j2>w2?F2-E2:0),U2=[-N1[1],N1[0]],t2=S1/2,y2=(j2,s2,Z8)=>[p1[0]+N1[0]*j2+U2[0]*t2*Z8,s2,p1[1]+N1[1]*j2+U2[1]*t2*Z8];for(let j2=0;j2<L2;j2++){let s2=x-(j2+1)*A2,Z8=S2(j2),b8=j2===w2-1?S2(j2)+F2:S2(j2)+E2;J1(X,y2(Z8,s2+A2,-1),y2(Z8,s2+A2,1),y2(Z8,s2,1),y2(Z8,s2,-1),b.riser),J1(X,y2(Z8,s2,-1),y2(Z8,s2,1),y2(b8,s2,1),y2(b8,s2,-1),b.tread)}let T2=S2(L2-1)+E2;for(let j2 of[-1,1]){let s2=[p1[0]+U2[0]*t2*j2,p1[1]+U2[1]*t2*j2],Z8=[s2[0]+N1[0]*T2,s2[1]+N1[1]*T2];J1(X,d(s2,x),d(Z8,x-J2+A2),d(Z8,x-J2-0.35),d(s2,x-0.75),b.fascia),f1(s2,Z8,x,x-J2+A2,[U2[0]*j2,U2[1]*j2])}J1(X,y2(0,x-0.75,-1),y2(0,x-0.75,1),y2(T2,x-J2-0.35,1),y2(T2,x-J2-0.35,-1),b.soffit);let E8=E1(p1,N1,S2(w2)+F2/2);q1(E8,x-J2/2-0.3,0.5)}for(let r of L.ramps){let{points:N1,width:S1}=r,i1=[0];for(let L1=1;L1<N1.length;L1++)i1.push(i1[L1-1]+Math.hypot(N1[L1][0]-N1[L1-1][0],N1[L1][1]-N1[L1-1][1]));let s1=F(...N1.at(-1))+0.05,C1=i1.at(-1),p1=(L1)=>x+(s1-x)*L1/C1;for(let L1=1;L1<N1.length;L1++){let J2=N1[L1-1],L2=N1[L1],A2=p1(i1[L1-1]),E2=p1(i1[L1]),w2=Math.max(0.45,Math.min(H1,Math.min(A2,E2)-F(...L2)));if(N2(J2,L2,A2,E2,S1,[!0,!0],Math.min(A2,E2)-Math.max(F(...J2),F(...L2))<1.6?Math.max(A2,E2)-Math.min(F(...J2),F(...L2)):w2),L1<N1.length-1){let F2=l(J2,L2),S2=L2,U2=S1/2,t2=[[S2[0]-F2[0]*U2-F2[1]*U2,S2[1]-F2[1]*U2+F2[0]*U2],[S2[0]+F2[0]*U2-F2[1]*U2,S2[1]+F2[1]*U2+F2[0]*U2],[S2[0]+F2[0]*U2+F2[1]*U2,S2[1]+F2[1]*U2-F2[0]*U2],[S2[0]-F2[0]*U2+F2[1]*U2,S2[1]-F2[1]*U2-F2[0]*U2]];J1(X,...t2.map((y2)=>d(y2,E2+0.005)),b.walk)}}for(let L1 of r.columns||[]){let J2=0,L2=1/0;for(let w2=0;w2<N1.length;w2++){let F2=Math.hypot(N1[w2][0]-L1[0],N1[w2][1]-L1[1]);if(F2<L2)L2=F2,J2=w2}let A2=0,E2=1/0;for(let w2=1;w2<N1.length;w2++){let F2=N1[w2-1],S2=N1[w2],U2=S2[0]-F2[0],t2=S2[1]-F2[1],y2=Math.hypot(U2,t2)||1,T2=Math.max(0,Math.min(1,((L1[0]-F2[0])*U2+(L1[1]-F2[1])*t2)/(y2*y2))),E8=Math.hypot(F2[0]+U2*T2-L1[0],F2[1]+t2*T2-L1[1]);if(E8<E2)E2=E8,A2=i1[w2-1]+y2*T2}if(p1(A2)-F(L1[0],L1[1])>1.8)q1(L1,p1(A2)-H1,0.55)}}}for(let[L,R]of M.sportsPaint)y1(_,s(R,1.65),0,L,W3,0.082);for(let[L,R,v,x]of M.goals){let u=E((L[0]+R[0])/2,(L[1]+R[1])/2)+0.055,V1=(T1,r,N1=0)=>[T1[0]-v[0]*N1,u+r,T1[1]-v[1]*N1];for(let T1 of[L,R])m1(_,V1(T1,0),V1(T1,x),0.1,W3),m1(_,V1(T1,x),V1(T1,x*0.77,1.1),0.07,W3),m1(_,V1(T1,x*0.77,1.1),V1(T1,0,1.5),0.07,W3);m1(_,V1(L,x),V1(R,x),0.1,W3),m1(_,V1(L,x*0.77,1.1),V1(R,x*0.77,1.1),0.07,W3)}let b2=new Map;for(let L of G.values()){if(!b2.has(L.group))b2.set(L.group,[]);b2.get(L.group).push({position:L.p,tint:L.c,surface:L.k,...L.group===_?{across:L.a}:{}})}for(let[L,R]of b2)n.push(L===_?d3(L,W2,R,{position:3,tint:3,surface:1,across:3}):d3(L,c1,R,{position:3,tint:3,surface:1}));_.traverse((L)=>{if(L.isMesh)L.onBeforeRender=r1});for(let L of n)L.setWide(W1);for(let L of[X,_])L.traverse((R)=>{if(R.isMesh)R.renderOrder=J0});G.clear(),Y()}return c}import*as v3 from"three";function R6($,J,Y,U,M,Q,W,V=[]){let D=window.CAMPUS,I=[],E=new v3.Vector3,X=null;function _(m){if(!W||m.button>0)return;X={id:m.currentTarget.dataset.id,x:m.clientX,y:m.clientY,pointer:m.pointerId},W.dispatchEvent(new PointerEvent("pointerdown",m)),m.preventDefault()}addEventListener("pointerup",(m)=>{if(!X||m.pointerId!==X.pointer)return;let{id:K1,x:x1,y:_1}=X;if(X=null,K1&&Math.hypot(m.clientX-x1,m.clientY-_1)<6)setTimeout(()=>M(K1))},!0),addEventListener("pointercancel",()=>{X=null});let N=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function G(m){let K1=J.get(m.id);if(K1){let _1=m.campus==="thu"&&m.point;return new v3.Vector3(_1?_1[0]:K1.origin[0],K1.bounds[4]+1.3,_1?_1[1]:K1.origin[2])}let x1=m.point;if(!x1){let _1=(m.x-D.screenOrigin[0])/2.1213203436,c1=(m.y-D.screenOrigin[1])/1.0606601718;x1=[(_1+c1)/2,(c1-_1)/2]}return new v3.Vector3(x1[0],U.height(...x1)+0.5,x1[1])}let S={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},q=Object.fromEntries(Object.entries(S).filter(([,m])=>m)),A=new Map;for(let m of $.values()){let K1=G(m);if(!Number.isFinite(K1.x)||!Number.isFinite(K1.z))continue;let x1=N.indexOf(m.district);A.set(m.id,{id:m.id,name:m.name,short:q[m.id],district:m.district,pt:K1,rank:Y.has(m.id)||m.major?-1:x1<0?6:x1,known:!m.unlisted&&!["未命名","待核","未核名","地图单体"].some((_1)=>m.name.includes(_1)),source:m.source,title:[m.name,...m.aliases||[]].join(" · ")})}let H=new Map,B=new Map,C=(m,K1)=>Math.floor(m/30)+","+Math.floor(K1/30);for(let m of A.values()){let K1=C(m.pt.x,m.pt.z);if(!B.has(K1))B.set(K1,[]);B.get(K1).push(m)}for(let m of A.values()){let K1=Math.floor(m.pt.x/30),x1=Math.floor(m.pt.z/30);for(let _1=-1;_1<=1;_1++)for(let c1=-1;c1<=1;c1++)for(let W2 of B.get(K1+_1+","+(x1+c1))||[]){if(W2===m||m.name.length<2||W2.name.length<2||!(m.name.includes(W2.name)||W2.name.includes(m.name)))continue;if((m.pt.x-W2.pt.x)**2+(m.pt.z-W2.pt.z)**2>900)continue;if(!H.has(m.id))H.set(m.id,[]);H.get(m.id).push(W2.id)}}let T=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],P=[...A.values()].sort((m,K1)=>m.rank-K1.rank),k=T.map(([m,K1])=>A.has(m)?{...A.get(m),name:K1||A.get(m).name,priority:!0}:null).filter(Boolean),h=new Set(k.map((m)=>m.id)),g=P.filter((m)=>$.get(m.id)?.major&&!h.has(m.id)),n=420,W1={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},X1=[...A.values()].filter((m)=>m.known&&((m.id in S)||(m.district in W1))&&!h.has(m.id)&&m.name.length>=2&&m.name.length<=12).map((m)=>({...m,weight:m.id in S?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(m.name)?0.8:W1[m.district]})),c=U.info.labels.map(([m,K1,x1])=>({pt:new v3.Vector3(m,x1-U.info.datum+0.12,K1),n:x1,name:x1+" m"})),w=U.info.laser.map(([m,K1,x1,_1,c1,W2,r1])=>({pt:new v3.Vector3(m,U.height(m,K1)+0.3,K1),name:x1.toFixed(2)+" m · "+_1,title:c1+" · "+W2+" · "+r1})),f=new Map,t=4,a=[],I1=0;function U1(m){let K1=performance.now();if(K1-I1<300)return;I1=K1;let x1=m.getBoundingClientRect();a=[];for(let _1 of V){let c1=_1.getBoundingClientRect();if(c1.width&&c1.height&&!_1.closest("[hidden]"))a.push([c1.left-x1.left,c1.top-x1.top,c1.right-x1.left,c1.bottom-x1.top])}}function J1(m,K1,x1,_1,c1,W2){let r1=m-x1/2-t,s=m+x1/2+t,M2=K1-_1-2,P2=K1+2;if(r1<0||s>c1||M2<0)return!1;return!a.some(([y1,m1,X2,_2])=>r1<X2&&s>y1&&M2<_2&&P2>m1)}function z1(m,K1,x1,_1,c1){U1(K1);let{clientWidth:W2,clientHeight:r1}=K1,s=c1.density==="major",M2=[],P2=new Set,y1=new Set,m1=0,X2=W2<600,_2=W2<600?12:28,e=W2<600?42:55;function g1(p,A1,n1=!1){if(!p)return;if(E.copy(p.pt),c1.flat&&A1==="name")E.y=U.height(E.x,E.z)+0.5;if(E.project(m),E.z<-1||E.z>1||Math.abs(E.x)>1||E.y<-1||!n1&&E.y>1)return;let d1=A1==="minor";if(d1)A1="name";let t1=d1?X2?10:12:A1==="name"?X2?10.5:13:A1==="zone"?12:6.5,Z2=A1==="name"?n1?18:6:16,Q2=(E.x+1)*W2/2,k2=n1?Math.max(40,(1-E.y)*r1/2):(1-E.y)*r1/2,r2=(p.name.length*t1+Z2)/2,p2=A1==="name"?"marker"+(p.id===_1?" selected":d1?" minor":""):"height-label "+A1,Y2=p2+(innerWidth>730?"|w|":"|n|")+p.name,K2=f.get(Y2),k1=K2?K2[0]/2+t:r2;if(Q2<k1||Q2>W2-k1||k2<(K2?K2[1]+2:23)||k2<23||k2>r1-8||K2&&!J1(Q2,k2,K2[0],K2[1],W2,r1))return;if(!n1&&s&&A1==="name"&&(k2<Math.min(80,r1*0.16)||k2>r1-Math.min(95,r1*0.12)))return;let O2=d1?6:s?_2:4,V2=d1?26:s?e:25;if(!n1&&(P2.has(p.name)||H.get(p.id)?.some(($1)=>y1.has($1))||M2.some(([$1,E1,l])=>Math.abs($1-Q2)<l+r2+O2&&Math.abs(E1-k2)<V2)))return;let K=I[m1];if(!K)K=document.createElement("button"),K.type="button",K.onpointerdown=_,K.onclick=($1)=>{if((!W||$1.detail===0)&&K.dataset.id)M(K.dataset.id)},I.push(K),Q.append(K);if(m1++,K.hidden)K.hidden=!1;if(K.className!==p2)K.className=p2;if(K.textContent!==p.name)K.textContent=p.name;if(!K2){let $1=[K.offsetWidth,K.offsetHeight];if($1[0]>0){if(f.set(Y2,$1),!J1(Q2,k2,$1[0],$1[1],W2,r1)){K.hidden=!0,m1--;return}}}let F=p.title||p.name,b=p.id||"",H1=A1==="name"?0:-1;if(K.title!==F)K.title=F;if(K.dataset.id!==b)K.dataset.id=b;if(K.tabIndex!==H1)K.tabIndex=H1;if(K.style.translate=Math.round(Q2)+"px "+Math.round(k2)+"px",M2.push([Q2,k2,r2]),A1==="name"){if(P2.add(p.name),p.id)y1.add(p.id)}}let P1=c1.density!=="none";if(P1&&c1.zones)for(let p of c1.zones)g1(p,"zone");if(P1){let p=A.get(_1),A1=c1.focusPin?.id===_1?c1.focusPin.pt:null,n1=p&&c1.top?.(_1);g1(p&&A1?{...p,pt:A1}:p&&n1>p.pt.y-1.3?{...p,pt:p.pt.clone().setY(n1+1.3)}:p,"name",!0)}if(c1.laser)for(let p of w)g1(p,"laser");if(c1.contours){for(let p of c)if(p.n%c1.interval===0)g1(p,"contour")}let B1=J.get(_1)?.bounds||$.get(_1)?.bounds,D1=B1?(p)=>p.x>B1[0]-4&&p.x<B1[3]+4&&p.z>B1[2]-4&&p.z<B1[5]+4:()=>!1,Q1=P;if(c1.density==="major"){for(let p of g)E.copy(p.pt).project(m),p.distance=E.x**2+E.y**2;Q1=[...k,...g.sort((p,A1)=>p.distance-A1.distance)]}let M1=Math.max(4,Math.min(10,Math.round(W2*r1/60000)+1));if(P1)for(let p of Q1){if(c1.density==="major"&&P2.size>=M1)break;if(!p.known||p.id===_1||D1(p.pt)||!p.priority&&(x1>680&&p.rank>4||x1>350&&p.rank>7))continue;g1(p,"name")}if(P1&&c1.density==="major"&&x1<n){let p=x1*1.3,A1=c1.center?.x??0,n1=c1.center?.z??0,d1=[];for(let Q2 of X1){if(x1>260&&Q2.weight>0.3||Math.abs(Q2.pt.x-A1)>p||Math.abs(Q2.pt.z-n1)>p||y1.has(Q2.id)||Q2.id===_1||D1(Q2.pt))continue;if(E.copy(Q2.pt).project(m),Math.abs(E.x)>0.92||Math.abs(E.y)>0.92)continue;d1.push([Q2.weight+Math.hypot(E.x,E.y*0.8),Q2])}d1.sort((Q2,k2)=>Q2[0]-k2[0]);let t1=W2<600?5:9,Z2=0;for(let[,Q2]of d1){if(Z2>=t1)break;let k2=m1;if(g1(Q2.short?{...Q2,name:Q2.short}:Q2,"minor"),m1>k2)Z2++}}for(let p=m1;p<I.length;p++)if(!I[p].hidden)I[p].hidden=!0}return{render:z1,anchor:G}}import{Controls as W4,MOUSE as g3,Quaternion as S6,Spherical as j6,TOUCH as x3,Vector2 as d8,Vector3 as J3,Plane as M4,Ray as B4,MathUtils as U4}from"three";var z6={type:"change"},d0={type:"start"},w6={type:"end"},N0=new B4,k6=new M4,G4=Math.cos(70*U4.DEG2RAD),G8=new J3,z8=2*Math.PI,e2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},c0=0.000001;class l0 extends W4{constructor($,J=null){super($,J);if(this.state=e2.NONE,this.enabled=!0,this.target=new J3,this.cursor=new J3,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:g3.ROTATE,MIDDLE:g3.DOLLY,RIGHT:g3.PAN},this.touches={ONE:x3.ROTATE,TWO:x3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new J3,this._lastQuaternion=new S6,this._lastTargetPosition=new J3,this._quat=new S6().setFromUnitVectors($.up,new J3(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new j6,this._sphericalDelta=new j6,this._scale=1,this._panOffset=new J3,this._rotateStart=new d8,this._rotateEnd=new d8,this._rotateDelta=new d8,this._panStart=new d8,this._panEnd=new d8,this._panDelta=new d8,this._dollyStart=new d8,this._dollyEnd=new d8,this._dollyDelta=new d8,this._dollyDirection=new J3,this._mouse=new d8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=I4.bind(this),this._onPointerDown=D4.bind(this),this._onPointerUp=_4.bind(this),this._onContextMenu=C4.bind(this),this._onMouseWheel=L4.bind(this),this._onKeyDown=P4.bind(this),this._onTouchStart=E4.bind(this),this._onTouchMove=A4.bind(this),this._onMouseDown=O4.bind(this),this._onMouseMove=F4.bind(this),this._interceptControlDown=T4.bind(this),this._interceptControlUp=q4.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(z6),this.update(),this.state=e2.NONE}update($=null){let J=this.object.position;if(G8.copy(J).sub(this.target),G8.applyQuaternion(this._quat),this._spherical.setFromVector3(G8),this.autoRotate&&this.state===e2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let Y=this.minAzimuthAngle,U=this.maxAzimuthAngle;if(isFinite(Y)&&isFinite(U)){if(Y<-Math.PI)Y+=z8;else if(Y>Math.PI)Y-=z8;if(U<-Math.PI)U+=z8;else if(U>Math.PI)U-=z8;if(Y<=U)this._spherical.theta=Math.max(Y,Math.min(U,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(Y+U)/2?Math.max(Y,this._spherical.theta):Math.min(U,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let M=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Q=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),M=Q!=this._spherical.radius}if(G8.setFromSpherical(this._spherical),G8.applyQuaternion(this._quatInverse),J.copy(this.target).add(G8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Q=null;if(this.object.isPerspectiveCamera){let W=G8.length();Q=this._clampDistance(W*this._scale);let V=W-Q;this.object.position.addScaledVector(this._dollyDirection,V),this.object.updateMatrixWorld(),M=!!V}else if(this.object.isOrthographicCamera){let W=new J3(this._mouse.x,this._mouse.y,0);W.unproject(this.object);let V=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),M=V!==this.object.zoom;let D=new J3(this._mouse.x,this._mouse.y,0);D.unproject(this.object),this.object.position.sub(D).add(W),this.object.updateMatrixWorld(),Q=G8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Q!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Q).add(this.object.position);else if(N0.origin.copy(this.object.position),N0.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(N0.direction))<G4)this.object.lookAt(this.target);else k6.setFromNormalAndCoplanarPoint(this.object.up,this.target),N0.intersectPlane(k6,this.target)}else if(this.object.isOrthographicCamera){let Q=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Q!==this.object.zoom)this.object.updateProjectionMatrix(),M=!0}if(this._scale=1,this._performCursorZoom=!1,M||this._lastPosition.distanceToSquared(this.object.position)>c0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>c0||this._lastTargetPosition.distanceToSquared(this.target)>c0)return this.dispatchEvent(z6),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return z8/60*this.autoRotateSpeed*$;else return z8/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){G8.setFromMatrixColumn(J,0),G8.multiplyScalar(-$),this._panOffset.add(G8)}_panUp($,J){if(this.screenSpacePanning===!0)G8.setFromMatrixColumn(J,1);else G8.setFromMatrixColumn(J,0),G8.crossVectors(this.object.up,G8);G8.multiplyScalar($),this._panOffset.add(G8)}_pan($,J){let Y=this.domElement;if(this.object.isPerspectiveCamera){let U=this.object.position;G8.copy(U).sub(this.target);let M=G8.length();M*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*M/Y.clientHeight,this.object.matrix),this._panUp(2*J*M/Y.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/Y.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/Y.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let Y=this.domElement.getBoundingClientRect(),U=$-Y.left,M=J-Y.top,Q=Y.width,W=Y.height;this._mouse.x=U/Q*2-1,this._mouse.y=-(M/W)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(z8*this._rotateDelta.x/J.clientHeight),this._rotateUp(z8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Y=0.5*($.pageX+J.x),U=0.5*($.pageY+J.y);this._rotateStart.set(Y,U)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Y=0.5*($.pageX+J.x),U=0.5*($.pageY+J.y);this._panStart.set(Y,U)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),Y=$.pageX-J.x,U=$.pageY-J.y,M=Math.sqrt(Y*Y+U*U);this._dollyStart.set(0,M)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let Y=this._getSecondPointerPosition($),U=0.5*($.pageX+Y.x),M=0.5*($.pageY+Y.y);this._rotateEnd.set(U,M)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(z8*this._rotateDelta.x/J.clientHeight),this._rotateUp(z8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Y=0.5*($.pageX+J.x),U=0.5*($.pageY+J.y);this._panEnd.set(Y,U)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),Y=$.pageX-J.x,U=$.pageY-J.y,M=Math.sqrt(Y*Y+U*U);this._dollyEnd.set(0,M),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Q=($.pageX+J.x)*0.5,W=($.pageY+J.y)*0.5;this._updateZoomParameters(Q,W)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new d8,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,Y={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:Y.deltaY*=16;break;case 2:Y.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)Y.deltaY*=10;return Y}}function D4($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function I4($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function _4($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(w6),this.state=e2.NONE;break;case 1:let J=this._pointers[0],Y=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:Y.x,pageY:Y.y});break}}function O4($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case g3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=e2.DOLLY;break;case g3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=e2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=e2.ROTATE}break;case g3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=e2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=e2.PAN}break;default:this.state=e2.NONE}if(this.state!==e2.NONE)this.dispatchEvent(d0)}function F4($){switch(this.state){case e2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case e2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case e2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function L4($){if(this.enabled===!1||this.enableZoom===!1||this.state!==e2.NONE)return;$.preventDefault(),this.dispatchEvent(d0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(w6)}function P4($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function E4($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case x3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=e2.TOUCH_ROTATE;break;case x3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=e2.TOUCH_PAN;break;default:this.state=e2.NONE}break;case 2:switch(this.touches.TWO){case x3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=e2.TOUCH_DOLLY_PAN;break;case x3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=e2.TOUCH_DOLLY_ROTATE;break;default:this.state=e2.NONE}break;default:this.state=e2.NONE}if(this.state!==e2.NONE)this.dispatchEvent(d0)}function A4($){switch(this._trackPointer($),this.state){case e2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case e2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case e2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case e2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=e2.NONE}}function C4($){if(this.enabled===!1)return;$.preventDefault()}function T4($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function q4($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as R1 from"three";import*as L8 from"three";function v6($,J,Y,U,M){let Q=!1,W=null,V=0,D=new L8.Box3;for(let I of J.models)if(I.signs)D.expandByPoint(new L8.Vector3(...I.bounds.slice(0,3))),D.expandByPoint(new L8.Vector3(...I.bounds.slice(3)));return function(E){let X=J.signTexture;if(!X||W||Q||Date.now()<V||!E.intersectsBox(D))return;Q=!0,B8(Y+X.file+"?v="+J.geometryRevision,{priority:"low"}).then((_)=>{_.anisotropy=8;let N=[],G=[],S=[];for(let H of J.models){let B=H.signs;if(!B)continue;for(let C=0;C<B.length;C+=5){for(let T=0;T<3;T++)N.push(H.origin[T]+B[C+T]/64);G.push(B[C+3]/(16*X.size[0]),B[C+4]/(16*X.size[1]))}}for(let H=0;H<N.length/9;H++){let B=(J1)=>N.slice(H*9+J1*3,H*9+J1*3+3),C=(J1)=>G.slice(H*6+J1*2,H*6+J1*2+2),[T,P,k]=[B(0),B(1),B(2)],[h,g,n]=[C(0),C(1),C(2)],W1=[0,1,2].map((J1)=>P[J1]-T[J1]),X1=[0,1,2].map((J1)=>k[J1]-T[J1]),c=[g[0]-h[0],g[1]-h[1]],w=[n[0]-h[0],n[1]-h[1]],f=c[0]*w[1]-c[1]*w[0]||0.000000000001,t=[0,1,2].map((J1)=>(W1[J1]*w[1]-X1[J1]*c[1])/f),a=[0,1,2].map((J1)=>(X1[J1]*c[0]-W1[J1]*w[0])/f),I1=[-(t[1]*a[2]-t[2]*a[1]),-(t[2]*a[0]-t[0]*a[2]),-(t[0]*a[1]-t[1]*a[0])],U1=Math.hypot(...I1)||1;for(let J1=0;J1<3;J1++)S.push(I1[0]/U1,I1[1]/U1,I1[2]/U1)}let q=new L8.BufferGeometry;q.setAttribute("position",new L8.Float32BufferAttribute(N,3)),q.setAttribute("uv",new L8.Float32BufferAttribute(G,2)),q.setAttribute("facing",new L8.Float32BufferAttribute(S,3));let A=new L8.ShaderMaterial({uniforms:{...U,lettering:{value:_}},side:L8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          attribute vec3 facing;
          varying vec2 coord; varying vec3 world; varying vec3 side;
          void main(){coord=uv;world=position;side=facing;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${K8}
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
        `});W=new L8.Mesh(q,A),t8(W,()=>{$.add(W),M()})},()=>{Q=!1,V=Date.now()+5000})}}function x6($,J,Y,U,M){let Q=null,W=null,V=null,D,I=[],E=new Map;function X(G){for(let S of G)U(S)}function _(){clearTimeout(D),V?.terminate(),V=null,X(I),I=[]}function N(G){if(G!==null&&Date.now()<(E.get(G)||0))G=null;if(G===W)return;if(_(),W=G,Q)X(Q.meshes),Q=null;if(G===null)return;D=setTimeout(()=>{let S=$[G],q=S.parts,A=0;V=new Worker("orbit-worker.js");let H=()=>{E.set(G,Date.now()+30000),_(),W=null,M()};function B(){let[C,T]=q[A];V.postMessage({key:G,url:"art/3d/parts/"+S.file+"-"+C+".bin.gz"+J,roofs:!0,groups:[[{index:G,origin:S.origin,offset:0,count:T,retint:S.retint}]]})}V.onerror=H,V.onmessage=({data:C})=>{if(C.error){H();return}if(C.batch){let T=Y(C.batch);T.visible=!1,I.push(T)}if(C.done&&++A===q.length){Q={index:G,meshes:I},I=[],V.terminate(),V=null;for(let T of Q.meshes)T.visible=!0;M()}else if(C.done)B()},B()},180)}return{update:N,showing:(G)=>Q?.index===G,requested:()=>W,meshes:()=>Q?.meshes||[]}}import*as p8 from"three";var g6={},o0=6,f6=14;function W0(){return 0}function n0($){let J=(Y)=>{let U=W0(Y)>0;if(U==="FACADES"in $.defines)return;if(U)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(Y8.tier),I8(J)}function R4($,J){let Y=g6[J.includes("tsinghua")?"thu":"pku"]||{},U=new Float32Array($.length*o0*4);for(let[Q,W]of $.entries()){let V=Y[W.id];if(!V)continue;let D=Q*o0*4,I=V.ent||[],E=I[0]||[0,0,-1,0],X=I[1]||[0,0,-1,0];U.set([W.bounds[1],V.fh,V.g,V.st],D),U.set([V.wall[0]/255,V.wall[1]/255,V.wall[2]/255,V.sty+16*(V.flat||0)],D+4),U.set([V.w[0],V.w[1],V.w[2],V.w[3]],D+8),U.set([V.frame[0]/255,V.frame[1]/255,V.frame[2]/255,V.px],D+12),U.set([V.pz,E[0],E[1],E[2]*8+E[3]],D+16);let _=V.base?(V.base[0]>>3<<10|V.base[1]>>3<<5|V.base[2]>>3)*4+(V.bs||1):0;U.set([X[0],X[1],X[2]*8+X[3],_],D+20)}let M=new p8.DataTexture(U,o0,$.length,p8.RGBAFormat,p8.FloatType);return M.needsUpdate=!0,M}function b6($,J){let Y={facadeTex:{value:R4($,J)},facadeLevel:{value:W0(Y8.tier)}};return I8((U)=>{Y.facadeLevel.value=W0(U)}),Y}var y6=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,h6=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${f6}.)return f;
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
}`;function u6($,J,Y){let M=(g6[Y.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!M||!M.ent||W0(Y8.tier)===0)return null;let Q=[],W=[],V=[0.8,0.79,0.76],D=[0.7,0.69,0.66];function I(X,_,N,G,S,q,A){let H=[[X,_,N],[G,_,N],[G,S,N],[X,S,N],[X,_,q],[G,_,q],[G,S,q],[X,S,q]],B=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[C,T,P,k]of B)for(let h of[C,T,P,C,P,k])Q.push(...H[h]),W.push(A[0]*255,A[1]*255,A[2]*255,f6)}for(let[X,_,N,G]of M.ent){let k=function(h,g,n,W1,X1,c,w){let f=[X+A*h+S*n,X+A*g+S*n,X+A*g+S*W1,X+A*h+S*W1],t=[_+H*h+q*n,_+H*g+q*n,_+H*g+q*W1,_+H*h+q*W1];I(Math.min(...f),X1,Math.min(...t),Math.max(...f),c,Math.max(...t),w)},S=N===0?1:N===1?-1:0,q=N===3?1:N===4?-1:0,A=q,H=-S,B=$.bounds[1],C=G/2+0.7,T=G>3?2.2:1.6,P=Math.min(M.g-0.25,3.05);if(k(-C,C,-0.4,T,B+P-0.22,B+P,V),G>3)k(-C+0.15,-C+0.4,T-0.35,T-0.1,B,B+P-0.22,D),k(C-0.4,C-0.15,T-0.35,T-0.1,B,B+P-0.22,D);for(let h=0;h<3;h++)k(-C+0.2-h*0.12,C-0.2+h*0.12,-0.3,0.5+(h+1)*0.32,B-0.02,B+0.38-h*0.12,D)}let E=new p8.BufferGeometry;return E.setAttribute("position",new p8.BufferAttribute(new Float32Array(Q),3)),E.setAttribute("tint",new p8.BufferAttribute(new Uint8Array(W),4,!0)),E.setAttribute("owner",new p8.BufferAttribute(new Uint16Array(Q.length/3).fill(J),1)),E.computeBoundingSphere(),E.computeBoundingBox(),E}import*as m8 from"three";function p6($,J){let Y=1/0,U=1/0,M=1/0,Q=-1/0,W=-1/0,V=-1/0;for(let D=0;D<J.length;D+=3){let I=J[D],E=J[D+1],X=J[D+2];if(I<Y)Y=I;if(I>Q)Q=I;if(E<U)U=E;if(E>W)W=E;if(X<M)M=X;if(X>V)V=X}if(!(Y<=Q)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new m8.Box3(new m8.Vector3(Y,U,M),new m8.Vector3(Q,W,V)),$.boundingSphere=new m8.Sphere(new m8.Vector3((Y+Q)/2,(U+W)/2,(M+V)/2),Math.hypot(Q-Y,W-U,V-M)/2)}function m6($){let J=1/0,Y=1/0,U=1/0,M=-1/0,Q=-1/0,W=-1/0;for(let V=0;V<$.length;V+=3){let D=$[V],I=$[V+1],E=$[V+2];if(D<J)J=D;if(D>M)M=D;if(I<Y)Y=I;if(I>Q)Q=I;if(E<U)U=E;if(E>W)W=E}return J<=M?new m8.Box3(new m8.Vector3(J,Y,U),new m8.Vector3(M,Q,W)):new m8.Box3}import*as a1 from"three";var S4=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],j4=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],z4=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],k4=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class i0 extends Error{}var i3=null;function w4(){if(i3)return i3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};i3=class{constructor(Y){this.real=Y,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=i3.prototype;for(let Y of z4)if(Y in $)J[Y]=function(...U){this.ops.push(1,Y,U)};for(let Y of S4)if(Y in $)J[Y]=function(...U){if(this.ops.push(1,Y,U),this.mirror[Y](...U),Y==="save")this.stack.push({...this.state});else if(Y==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let Y of j4)if(Y in $)J[Y]=function(...U){return this.real[Y](...U)};for(let Y of k4)if(Y in $)Object.defineProperty(J,Y,{get(){return Y in this.state?this.state[Y]:this.real[Y]},set(U){this.state[Y]=U,this.ops.push(0,Y,U)}});for(let Y of Object.getOwnPropertyNames($))if(!(Y in J)&&typeof Object.getOwnPropertyDescriptor($,Y).value==="function")J[Y]=()=>{throw new i0(Y)};return i3}var M0=null;function c6($,J,Y){let U=w4();if(!M0){let Q=document.createElement("canvas");Q.width=Q.height=1,M0=Q.getContext("2d")}M0.setTransform($.getTransform());let M=new U($);M.mirror=M0;try{J(M,...Y)}catch(Q){if(Q instanceof i0)return null;throw Q}return M.ops}function d6($,J,Y,U){let M=Y;while(M<J.length){let Q=Math.min(J.length,M+1536);for(;M<Q;M+=3)if(J[M]===0)$[J[M+1]]=J[M+2];else $[J[M+1]](...J[M+2]);if(performance.now()>=U)break}return M}function s0($){let J=0,Y=new Set;return $.traverse((U)=>{if(!U.isMesh)return;let M=U.geometry,Q=U.material.uniforms?.map?.value,W=Q?.image;if(!Y.has(M)){Y.add(M);for(let V of[...Object.values(M.attributes),M.index])J+=V?.array.byteLength||0}if(W&&!Y.has(Q))Y.add(Q),J+=W.width*W.height*4*4/3}),Math.round(J)}function l6($){$.traverse((J)=>{if(J.isMesh)J.geometry.dispose(),J.material.uniforms?.map?.value?.dispose()})}function o6($,J){let Y=$.reduce((M,Q)=>M+Q.bytes,0),U=[];for(let M of $.filter((Q)=>!Q.keep).sort((Q,W)=>Q.used-W.used)){if(Y<=J)break;U.push(M),Y-=M.bytes}return U}function n6($,J,Y){$.updateMatrixWorld(!0);let U=new Map;$.traverse((Q)=>{if(Q.isMesh&&Q.geometry?.attributes.position)U.set(Q.geometry,(U.get(Q.geometry)||0)+1)});let M=0;return $.traverse((Q)=>{if(!Q.isMesh||Q.isInstancedMesh||!Q.geometry?.attributes.position)return;let W=Q.matrixWorld.elements,V=Q.geometry.attributes.position;if(Math.abs(W[1])>0.000001||Math.abs(W[9])>0.000001||Math.abs(W[4])>0.000001||Math.abs(W[6])>0.000001||!(W[5]>0))return;let D=V,I=!1;for(let E=0;E<V.count;E++){let X=V.getX(E),_=V.getY(E),N=V.getZ(E),G=W[1]*X+W[5]*_+W[9]*N+W[13];if(G>Y+0.12)continue;let S=W[0]*X+W[4]*_+W[8]*N+W[12],q=W[2]*X+W[6]*_+W[10]*N+W[14],A=J(S,q);if(!(G-A>0.1))continue;if(!I){if(U.get(Q.geometry)>1)Q.geometry=Q.geometry.clone(),U.set(Q.geometry,1);D=Q.geometry.attributes.position,I=!0}D.setY(E,_+(A-0.05-G)/W[5]),M++}if(I)D.needsUpdate=!0,Q.geometry.computeBoundingBox(),Q.geometry.computeBoundingSphere()}),M}var Y3=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-ca6mkqbn.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-jpwjm17r.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-0k8jv7tp.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-4t8gm1pm.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-e6zrhb0j.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-gvhmfg5d.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-8r4xe7cn.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-4bhpdegz.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-cmbrfwj5.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-h7c1ebgk.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-c7pnkmfw.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-ss8wz4dx.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-sbzapdt9.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-844nmrkr.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-8q3arx55.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-3nyevdwg.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-1zna1yqb.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-5ywv3fbr.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-5ywv3fbr.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-5ywv3fbr.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-5ywv3fbr.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-5ywv3fbr.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-5ywv3fbr.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-5r9c3pdz.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-n8mdhh09.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-0ypg2kpq.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-a2hcnjzf.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-kmjxne6x.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-ttctgbpn.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-ttctgbpn.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-ttctgbpn.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-ttctgbpn.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-vd4wcpk7.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-vd4wcpk7.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-at7bsqkk.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-6pk8etff.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-avfj8yk4.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-tg8sxs3z.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-qtrh0gpq.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-23a6zt2n.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-r8qsqv04.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-64eqe7vt.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-0emxjtjc.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-wka8bdbf.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-djvypzy6.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-rf1hyt4x.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-058zzg4q.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-q3zmzpgy.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-mrm746r0.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-mrm746r0.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-mrm746r0.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-6rfsnax6.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-7ax40ppy.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-7ax40ppy.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-7ax40ppy.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-7ax40ppy.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-7ax40ppy.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-7ax40ppy.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-7ax40ppy.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-7ax40ppy.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-7ax40ppy.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-7ax40ppy.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-9g5rj9yw.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-9g5rj9yw.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-9g5rj9yw.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-9g5rj9yw.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-9g5rj9yw.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-9g5rj9yw.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-7k88p706.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-7k88p706.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-7k88p706.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-7k88p706.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-benpv7g9.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-3v3882ya.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-8rc5392a.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-cda8ybnr.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-h4pdrpvh.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-8wn6zqvz.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-g07wds9c.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-hxkggdqm.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-kw11q6dq.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-87rs2fyk.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-r3bsyg2x.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-nrmdmq37.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-kdra7hvk.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-4ycdf8ap.js")},{id:"thu-xuetang-plaza",campus:"thu",replaces:[],at:[1598.1,-917.5],radius:48,base:"way/158112141",load:()=>import("./xuetang-plaza-tpd7mmpn.js")},{id:"thu-music-hall",view:{azimuth:0,front:[1572,-938.5],wall:15.4},campus:"thu",replaces:["way/226671400"],load:()=>import("./xuetang-wing-ap42419h.js").then(($)=>({default:$.MUSIC}))},{id:"thu-history-museum",view:{azimuth:0,front:[1597.2,-960.4]},campus:"thu",replaces:["way/226671389"],load:()=>import("./xuetang-wing-ap42419h.js").then(($)=>({default:$.MUSEUM}))},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-320tvxss.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-p56zns63.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-xdcqqz51.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-fv9mkgz3.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-hq45vdn5.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-nb2r65b3.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-pygfd0r5.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-hyj1n4z0.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-7vvwjtr9.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-27311mh4.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-nh1q8a8g.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-47rnv380.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-kv61hnb3.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-76rv7a03.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-76rv7a03.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-76rv7a03.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-e4axw9nz.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-9p0q1rfm.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-6f676d5z.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-99t2brsw.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-qde1yhht.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-3s8hscnj.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-87agxxdz.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-87agxxdz.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-rdjqxk74.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-1xc48brt.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-3yey7zv8.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-25zz4d04.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-6xtzm2gd.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-2gr490dw.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-ndbp1mea.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-y6z7hw00.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-gny0v344.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-n83f6x26.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-xed4r410.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-rx4kh313.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-v6ev5ew1.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-ftqzeh7m.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-eqe9ayne.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-mm9bvv11.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830","relation/18997426"],load:()=>import("./zhaolan-e33ejg2k.js")},{id:"thu-art-museum",view:{azimuth:40,tilt:24},campus:"thu",replaces:["way/451335313"],load:()=>import("./art-museum-nbfm2whj.js")}],r0=[8000,20000,40000],s6=[[453.4,134.8,7]];function a0($){let J=Y3.find((Y)=>Y.view&&(Y.replaces.includes($)||Y.place===$||Y.clip?.model===$));return J?{tilt:25,...J.view}:null}function i6($={}){let J={...j1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new a1.Vector3(...a6($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new a1.Vector2(0,1)},flood:{value:new a1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new a1.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},Y={};if($.fine)Y.FINE=1;if($.flat)Y.FLAT=1;if($.batch)Y.BATCH=1;if($.vine)Y.VINE=1;if($.lawn)Y.LAWN=1;if($.roofTiles)Y.ROOF_TILES=1;return new a1.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??a1.FrontSide,defines:Y,vertexShader:`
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
      ${K8}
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
      }`})}var v4=new WeakMap,x4=new WeakMap;function r6($,J=!1){let Y=J?x4:v4;if(Y.has($))return Y.get($);let U=$.image,M=Math.max(8,Math.min(256,U?.width||0,U?.height||0)),Q=()=>[1,1,1,1];try{let W=document.createElement("canvas");W.width=W.height=M;let V=W.getContext("2d",{willReadFrequently:!0});V.drawImage(U,0,0,M,M);let D=V.getImageData(0,0,M,M).data,I=new Float64Array((M+1)*(M+1)*4);for(let _=0;_<M;_++)for(let N=0;N<M;N++)for(let G=0;G<4;G++){let S=((_+1)*(M+1)+N+1)*4+G;I[S]=D[(_*M+N)*4+G]/255*(J&&G<3?D[(_*M+N)*4+3]/255:1)+I[S-4]+I[S-(M+1)*4]-I[S-(M+1)*4-4]}let E=(_,N,G,S,q)=>{let A=(G-_)*(S-N);for(let H=0;H<4;H++)q[H]+=I[(S*(M+1)+G)*4+H]-I[(N*(M+1)+G)*4+H]-I[(S*(M+1)+_)*4+H]+I[(N*(M+1)+_)*4+H];return A},X=(_,N)=>{if(N-_>=1)return[[0,M]];let G=_-Math.floor(_),S=G+(N-_),q=Math.floor(G*M),A=Math.max(q+1,Math.ceil(S*M));return A<=M?[[q,A]]:[[q,M],[0,A-M]]};Q=(_,N,G,S)=>{let q=[0,0,0,0],A=0;if($.flipY){let H=1-S;S=1-N,N=H}for(let[H,B]of X(_,G))for(let[C,T]of X(N,S))A+=E(H,C,B,T,q);return q.map((H)=>H/Math.max(1,A))}}catch{}return Y.set($,Q),Q}function g4($){let J=[],Y=[],U=(Q)=>Math.max(0,Math.min(255,Math.round(Q*255)));$.updateMatrixWorld(!0);let M=new a1.Vector3;return $.traverse((Q)=>{if(!Q.isMesh)return;let W=Q.geometry.index?Q.geometry.toNonIndexed():Q.geometry,V=Q.material.uniforms||{},D=W.attributes.position,I=W.attributes.color,E=W.attributes.uv,X=V.hasMap?.value>0.5?V.map.value:null,_=V.alphaCut?.value||0,N=X?r6(X,_>0):null,G=Q.material.defines?.LAWN?1:Q.material.defines?.VINE?2:0,S=V.tintColor?.value||{x:1,y:1,z:1},q=V.glow?.value||0,A=V.flood?.value;for(let H=0;H+2<D.count;H+=3){let B=[1,1,1,1];if(N&&E){let C=[E.getX(H),E.getX(H+1),E.getX(H+2)],T=[E.getY(H),E.getY(H+1),E.getY(H+2)];if(B=N(Math.min(...C),Math.min(...T),Math.max(...C)+0.0001,Math.max(...T)+0.0001),_>0){if(B[3]<_)continue;B=[B[0]/B[3],B[1]/B[3],B[2]/B[3],1]}}for(let C=H;C<H+3;C++){M.fromBufferAttribute(D,C).applyMatrix4(Q.matrixWorld),J.push(M.x,M.y,M.z);let T=I?I.getX(C):1,P=I?I.getY(C):1,k=I?I.getZ(C):1,h=A?.x>0?A.x*Math.exp(-Math.max(0,M.y-A.y)/A.z)*(0.3*T*S.x*B[0]+0.59*P*S.y*B[1]+0.11*k*S.z*B[2])*1.1:0;Y.push(U(T*S.x*B[0]),U(P*S.y*B[1]),U(k*S.z*B[2]),Math.round(Math.min(1,q*(1-B[3])+h)*63)*4+G)}}}),{pos:Float32Array.from(J),paint:Uint8Array.from(Y)}}function a6($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function f4($,J){let Y=[],U=0;for(let X of $){let _=X.geometry;if(_.index)_=_.toNonIndexed();if(X.matrix)_=_.clone().applyMatrix4(X.matrix);if(!_.attributes.normal)_.computeVertexNormals();let N=_.attributes.position.array,G=_.attributes.normal.array,S=_.attributes.uv?.array,q=N.length/3;if(X.uv){let[A,H,B,C]=X.uv,T=new Float32Array(q*2);for(let P=0;P<q;P++){let k=S?Math.min(1,Math.max(0,S[2*P])):0.5,h=S?Math.min(1,Math.max(0,S[2*P+1])):0.5;T[2*P]=A+k*B,T[2*P+1]=H+(1-h)*C}S=T}Y.push({part:X,p:N,n:G,uv:S,count:q}),U+=q}let M=new Float32Array(U*3),Q=new Float32Array(U*3),W=new Float32Array(U*3),V=new Float32Array(U*2),D=0;for(let{part:X,p:_,n:N,uv:G,count:S}of Y){if(M.set(_,D*3),Q.set(N.length===_.length?N:N.subarray(0,_.length),D*3),X.colors)W.set(X.colors.length>S*3?X.colors.slice(0,S*3):X.colors,D*3);else{let[q,A,H]=a6(X.color??16777215);for(let B=D*3,C=(D+S)*3;B<C;B+=3)W[B]=q,W[B+1]=A,W[B+2]=H}if(G)V.set(G.length>S*2?G.subarray(0,S*2):G,D*2);D+=S}let I=new a1.BufferGeometry;I.setAttribute("position",new a1.BufferAttribute(M,3)),I.setAttribute("normal",new a1.BufferAttribute(Q,3)),I.setAttribute("color",new a1.BufferAttribute(W,3)),I.setAttribute("uv",new a1.BufferAttribute(V,2)),I.computeBoundingSphere(),I.computeBoundingBox();let E=new a1.Mesh(I,J);return E.layers.enable(2),E}function b4($){let J=0;return $.traverse((Y)=>{if(Y.isMesh){let U=Y.geometry;J+=(U.index?U.index.count:U.attributes.position.count)/3}}),J}function l8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let Y=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let U of Y){for(let M of Object.keys(U.uniforms||{}))if(M==="map"&&U.uniforms.map.value)U.uniforms.map.value.dispose();U.dispose()}})}function t6($,J,Y,U,M=()=>{}){let Q=0,W=120,V=()=>{if(!Q)Q=setTimeout(()=>{Q=0,M()},W)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let D=new a1.Group;D.name="landmarks",$.add(D);let I=new a1.Frustum,E=new a1.Matrix4,X=[];for(let K of Y3){if(!K.load)continue;let F=J.find((f1)=>f1.campus===K.campus);if(!F)continue;let b=K.replaces.map((f1)=>F.models.find((N2)=>N2.id===f1)).filter(Boolean);if(K.replaces.length&&!b.length)continue;let H1=K.clip&&F.models.find((f1)=>f1.id===K.clip.model);if(K.clip&&!H1)continue;if(H1&&!b.length)b.push(H1);let $1=(f1)=>F.models.find((N2)=>N2.id===f1.base)?.bounds[1]??Y(...f1.at),E1=new a1.Box3;if(b.length&&!K.at)for(let f1 of b)E1.expandByPoint(new a1.Vector3(...f1.bounds.slice(0,3))),E1.expandByPoint(new a1.Vector3(...f1.bounds.slice(3)));else{let[f1,N2]=K.at,l1=Y(f1,N2),q1=K.radius;E1.set(new a1.Vector3(f1-q1,l1-1,N2-q1),new a1.Vector3(f1+q1,l1+q1*1.5,N2+q1))}let l=b[0],d=l?{origin:l.origin,bounds:l.bounds,ground:l.bounds[1],center:{x:(l.bounds[0]+l.bounds[3])/2,z:(l.bounds[2]+l.bounds[5])/2},size:{x:l.bounds[3]-l.bounds[0],y:l.bounds[4]-l.bounds[1],z:l.bounds[5]-l.bounds[2]}}:{origin:[K.at[0],$1(K),K.at[1]],bounds:E1.min.toArray().concat(E1.max.toArray()),ground:$1(K),center:{x:K.at[0],z:K.at[1]},size:{x:K.radius*2,y:K.radius*1.5,z:K.radius*2}};X.push({spec:K,region:F,anchor:d,box:E1,size:E1.getSize(new a1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:X.length,baked:null})}let _=Math.max(1,X.length),N=new Uint8Array(_).fill(255),G=new a1.DataTexture(N,_,1,a1.RedFormat,a1.UnsignedByteType);G.needsUpdate=!0;let S=i6({batch:!0,flat:!0,side:a1.DoubleSide,snow:0.8,wet:0.4,hidden:G,hiddenCount:_}),q=new Map,A=new a1.Mesh(new a1.BufferGeometry().setAttribute("position",new a1.Float32BufferAttribute(new Float32Array(9),3)),S);D.add(A);let H=!1;function B(K,F){return C(K,F?1:0)}function C(K,F){return P(K,F>=1?255:Math.round(Math.max(0,F)*127))}function T(K,F){return P(K,F<=0?255:F>=1?0:128+Math.round(F*126))}function P(K,F){if(N[K.slot]===F)return!1;return N[K.slot]=F,G.needsUpdate=!0,!0}function k(){for(let K of X)if(K.target==="far"&&K.shown!=="far"&&(K.shown!==null||!K.hidden)&&W1(K))t(K,"far")}let h=260,g=new Set,n=0,W1=(K)=>{let F=q.get(K.spec.campus);return Boolean(K.baked&&F?.mesh&&!F.dirty&&F.mesh.parent)};function X1(K){let F=g.delete(K);K.fade=null;let b=K.built.get("prev");if(b&&K.shown!=="prev")K.built.delete("prev"),D.remove(b),l8(b),F=!0;for(let[H1,$1]of K.built){let E1=H1===K.shown,l=$1.userData.fade?.value;if($1.visible!==E1||l&&(l.x!==0||l.y!==1))F=!0;$1.visible=E1,l?.set(0,1)}return B(K,K.shown!=="far")||F}function c(K){n=0;for(let F of g){let b=F.fade,H1=Math.min(1,R3(b,K,b.duration)/b.duration);if(H1>=1){w(F);continue}if(b.voxels){let E1=b.voxels!=="near";for(let[l,d]of F.built)if(d.visible=l===b.to,l===b.to)d.userData.fade?.value.set(...E1?[0,H1]:[1-H1,1]);if(b.to!=="far")B(F,!0);else if(E1)T(F,H1);else C(F,1-H1);continue}let $1=b.to==="far"?1-H1:H1;for(let[E1,l]of F.built){let d=E1===b.to?!0:E1===b.from?!1:null;if(l.visible=d!==null,d!==null)l.userData.fade?.value.set(...d===(b.to!=="far")?[0,$1]:[$1,1])}if(b.to==="far"||b.from==="far")C(F,$1);else B(F,!0)}if(U(),g.size)n=requestAnimationFrame(c)}function w(K){let F=K.fade;if(X1(K),K.clipAfter)K.clipAfter=!1,y1(K);if(F.voxels||F.from!=="far"&&F.from!==null)V()}function f(K,F){if(K.fade=F,G3()){w(K),U();return}if(g.add(K),!n)n=requestAnimationFrame(c)}function t(K,F){if(K.fade?.to===F)return;if(K.ahead===F)K.ahead=void 0,p.delete(K);let b=K.fade?K.fade.to:K.shown;if(b===null&&K.hidden&&N[K.slot]===0&&W1(K))b="far";let H1=K.fade?X1(K):!1,$1=F==="far"?W1(K):K.built.has(F),E1=b!==null&&(b==="far"?W1(K):K.built.has(b));if(F==="far"&&!$1&&E1){if(H1)U();return}if(F==="far"&&!$1&&b===null&&!K.hidden){if(H1)U();return}if(b===null&&$1&&a(K,F))return;if(Q2(K),K.shown=F,Q2(K),$1)y1(K);if(b===F||!$1||!E1){if(X1(K)||H1)U();return}if(f(K,{from:b,to:F,start:performance.now(),duration:h}),F!=="far")V()}function a(K,F){if(K.hidden&&(K.spec.replaces.length||K.spec.clip))return!1;let b=K.region.architecture,H1=new Set(K.spec.replaces.map((l)=>b.level(l))),$1=!K.spec.replaces.length||K.spec.clip?"none":H1.size===1?[...H1][0]:null;if(!$1){if(K.voxelTries=(K.voxelTries||0)+1,K.voxelTries>4)return!1;for(let l of K.spec.replaces)if(b.level(l)==="near")b.yieldTo(l);return clearTimeout(K.voxelTimer),K.voxelTimer=setTimeout(()=>{if(K.shown===null&&K.target===F&&!K.fade)t(K,F)},h+80),!0}K.voxelTries=0;let E1=h;if(K.spec.clip)K.clipAfter=!0;else{for(let l of K.spec.replaces)b.replace(l,!0,E1);K.hidden=!0}return K.shown=F,Q2(K),V(),f(K,{from:null,to:F,start:performance.now(),duration:E1,voxels:$1}),!0}function I1(){H=!1;for(let[K,F]of q){if(!F.dirty)continue;F.dirty=!1;let b=X.filter((l1)=>l1.spec.campus===K&&l1.baked),H1=b.reduce((l1,q1)=>l1+q1.baked.pos.length/3,0),$1=new Float32Array(H1*3),E1=new Uint8Array(H1*4),l=new Float32Array(H1),d=0;for(let l1 of b){let q1=l1.baked.pos.length/3;$1.set(l1.baked.pos,d*3),E1.set(l1.baked.paint,d*4),l.fill(l1.slot,d,d+q1),d+=q1}let f1=new a1.BufferGeometry;f1.setAttribute("position",new a1.BufferAttribute($1,3)),f1.setAttribute("paint",new a1.BufferAttribute(E1,4,!0)),f1.setAttribute("slot",new a1.BufferAttribute(l,1));let N2=new a1.Box3;for(let l1 of b)N2.union(l1.baked.box);if(f1.boundingBox=N2,f1.boundingSphere=N2.isEmpty()?new a1.Sphere:N2.getBoundingSphere(new a1.Sphere),F.mesh)F.mesh.geometry.dispose(),F.mesh.geometry=f1;else{F.mesh=new a1.Mesh(f1,S),F.mesh.renderOrder=e8,F.mesh.layers.enable(2),F.mesh.userData.batch=K,F.mesh.frustumCulled=!0;let l1=F.mesh;t8(l1,()=>{if(A.parent)D.remove(A),A.geometry.dispose();D.add(l1),z1(),k(),V(),U()})}}z1(),k(),V(),U()}let U1=()=>!0;function J1(K,F=()=>!1){U1=F;for(let b of X){let H1=K.get(b.spec.id);if(!H1||b.baked)continue;let{box:$1}=H1;b.baked={pos:H1.pos,paint:H1.paint,box:H1.pos.length?new a1.Box3(new a1.Vector3(...$1.slice(0,3)),new a1.Vector3(...$1.slice(3))):new a1.Box3,get textureSize(){return u2().textureSize}},b.adopted=!0;let E1=q.get(b.spec.campus)||{mesh:null,dirty:!1};E1.dirty=!0,q.set(b.spec.campus,E1)}I1()}function z1(){for(let K of X){if(!K.adopted||!W1(K))continue;if(K.adopted=!1,K.shown!==null||K.fade)continue;if(k1&&U1()&&I.intersectsBox(K.box)){K.target="far",t(K,"far");continue}K.shown=K.target="far",X1(K),y1(K)}}function m(K,F){let b=g4(F);return b.box=m6(b.pos),b.textureSize=u2().textureSize,l8(F),b}function K1(K,F){K.baked=F?m(K,F):K.prebaked,K.prebaked=null;let b=q.get(K.spec.campus)||{mesh:null,dirty:!1};if(q.set(K.spec.campus,b),b.dirty=!0,!H)H=!0,setTimeout(I1,120)}function x1(K,F,b=!1){let $1=u2().textureSize,E1=[];return E1.fade={value:new a1.Vector2(0,1)},{THREE:a1,detail:F,budget:r0[F],anchor:K.anchor,ground:Y,textureSize:$1,paints:E1,material:(l)=>i6({fade:E1.fade,ground:K.anchor.ground,planSide:Math.min(K.anchor.size.x,K.anchor.size.z),...K.spec.floodlit?{flood:{strength:K.spec.floodlit,base:K.anchor.ground,reach:K.spec.floodReach}}:{},...l}),merge:f4,dispose:l8,canvas(l,d,f1){let N2=Math.min(1,$1/Math.max(l,d)),l1=document.createElement("canvas");l1.width=Math.max(1,Math.round(l*N2)),l1.height=Math.max(1,Math.round(d*N2));let q1=l1.getContext("2d",{willReadFrequently:!0});q1.scale(N2,N2);for(let L of[f1].flat())E1.push({c:q1,draw:L,args:[l,d]});let b2=new a1.CanvasTexture(l1);return E1.textures=[...E1.textures||[],b2],b2.flipY=!1,b2.anisotropy=4,b2.wrapS=b2.wrapT=a1.RepeatWrapping,b2}}}let _1=null;function c1(K,F,b=!1){let H1=b?"far":F,$1=u2().textureSize,E1=K.prebuilt.get(H1);if(E1){if(K.prebuilt.delete(H1),E1.textureSize===$1)return E1.object;l8(E1.object)}if(_1)return null;try{let l=x1(K,F,b),d=K.module.build(l);if(K.module.footing!==!1)n6(d,Y,K.anchor.ground);d.userData.fade=l.paints.fade;let f1=b4(d);if(f1>r0[F])console.warn("Landmark",K.spec.id,"detail",F,"uses",f1,"triangles (budget",r0[F]+")");let N2=[...l.paints];if(b)for(let l1 of l.paints.textures||[])N2.push(()=>r6(l1));if(!N2.length)return d;return _1={entry:K,key:H1,object:d,steps:N2,textures:l.paints.textures||[],textureSize:$1,bake:b},null}catch(l){return console.error("Landmark",K.spec.id,l),K.failed=Date.now()+60000,null}}function W2(K=8){let F=_1,b=performance.now(),H1=b+K;try{do{if(F.ops){if(F.at=d6(F.ops.c,F.ops.list,F.at,H1),F.at<F.ops.list.length)break;F.ops=null;continue}if(performance.now()>Math.max(b+3,H1-5))break;let $1=F.steps.shift();if(typeof $1==="function"){$1();continue}let E1=c6($1.c,$1.draw,$1.args);if(E1)F.ops={c:$1.c,list:E1},F.at=0;else $1.draw($1.c,...$1.args)}while((F.steps.length||F.ops)&&performance.now()<H1)}catch($1){return console.error("Landmark",F.entry.spec.id,$1),F.entry.failed=Date.now()+60000,_1=null,l8(F.object),!0}if(F.steps.length||F.ops)return!1;for(let $1 of F.textures)$1.needsUpdate=!0;return _1=null,F.entry.prebuilt.set(F.key,{object:F.object,textureSize:F.textureSize}),!0}let r1=(K)=>K.prebaked?.textureSize===u2().textureSize,s=(K,F,b)=>{let H1=u2().textureSize;if(b)return K.baked?.textureSize===H1;return(K.pending.get(F)||K.built.get(F))?.userData.textureSize===H1};function M2(K,F,b){let H1=b?"far":F;if(K.target=H1,K.shown===H1&&s(K,F,b))return;if(b){if(!s(K,0,!0))if(r1(K))K1(K,null);else{let $1=c1(K,0,!0);if(!$1)return;K1(K,$1)}t(K,"far")}else if(!s(K,F,!1)){let $1=c1(K,F);if(!$1)return;if(P2(K,F,$1),K.shown===null&&!K.baked)return;if(K.shown===null)t(K,"far")}else if(K.built.has(F))t(K,F);y1(K)}function P2(K,F,b,H1=!1){b.userData.textureSize=u2().textureSize,b.name=K.spec.id,b.traverse(($1)=>{if($1.isMesh){if(!$1.userData.noShadow)$1.layers.enable(2);if($1.userData.landmark=K,!$1.material.transparent)$1.renderOrder=e8}}),K.pending.set(F,b),t8(b,()=>{if(K.pending.get(F)!==b){l8(b);return}K.pending.delete(F);let $1=K.built.get(F);if($1&&K.target!==F&&(K.shown===F||K.fade?.from===F||K.fade?.to===F)){l8(b);return}if($1){if(K.fade)X1(K);if(K.shown===F&&K.target===F){let E1=K.built.get("prev");if(E1)D.remove(E1),l8(E1);K.built.set("prev",$1),K.shown="prev"}else D.remove($1),l8($1)}if(K.built.set(F,b),b.visible=!1,D.add(b),H1&&K.target!==F){K.ahead=F,p.add(K);return}if(K.target===F){if($1&&K.shown===F)K.shown=null;t(K,F),y1(K)}V(),U()})}function y1(K){if(K.hidden||K.shown===null||K.clipAfter)return;K.hidden=!0;for(let F of K.spec.replaces)K.region.architecture.replace(F,!0);if(K.spec.clip){let F=K.anchor.ground;K.clipBoxes??=K.spec.clip.boxes.map(([b,H1,$1,E1,l,d])=>[b,H1+F,$1,E1,l+F,d]),K.region.architecture.clip(K.spec.clip.model,K.clipBoxes,!0)}V()}let m1=new Map,X2=0,_2=!1,e=0,g1=250,P1=new a1.Matrix4,B1=0,D1=()=>_2&&performance.now()-e<g1,Q1=globalThis.requestIdleCallback?(K)=>requestIdleCallback(K,{timeout:250}):(K)=>setTimeout(K,30);function M1(K){if(X2=0,_1){let b=!D1()&&K?.timeRemaining?Math.min(40,Math.max(8,K.timeRemaining())):8;if(W2(b)){if(k1)O2(...k1)}if(!X2&&(_1||m1.size||!A1))X2=Q1(M1);return}let F=null;for(let[b,H1]of m1)if(!F||H1.priority>F[1].priority)F=[b,H1];if(!F){if(D1()){X2=setTimeout(M1,Math.max(40,g1-(performance.now()-e)));return}if(r2())X2=Q1(M1);return}if(D1()&&!F[0].prebuilt.has(F[1].far?"far":F[1].detail)&&!s(F[0],F[1].detail,F[1].far)&&!(F[1].far&&r1(F[0]))){X2=setTimeout(M1,Math.max(40,g1-(performance.now()-e)));return}if(m1.delete(F[0]),M2(F[0],F[1].detail,F[1].far),m1.size||_1||!A1)X2=Q1(M1)}let p=new Set,A1=!1,n1=!1,d1=new a1.Ray,t1=new a1.Vector3,Z2=!1;function Q2(K){let F=K.built.get(K.shown)?.userData;if(!F)return;if(F.used=performance.now(),F.gpu)return;if(F.gpu=!0,!Z2)Z2=!0,queueMicrotask(k2)}function k2(){Z2=!1;let K=[];for(let F of X)for(let[b,H1]of F.built){let $1=H1.userData;if($1.gpu)K.push({object:H1,bytes:$1.bytes??=s0(H1),used:$1.used,keep:H1.visible||F.shown===b||Boolean(F.fade)})}for(let{object:F}of o6(K,u2().landmarkMemory*1e6))l6(F),F.userData.gpu=!1}function r2(){if(A1||!k1||_1)return!1;let K=u2(),F=K.textureSize,b=K.landmarkAhead??0,H1=Math.min(K.landmarkDetail,1),$1=k1[0];d1.origin.setFromMatrixPosition($1.matrixWorld),$1.getWorldDirection(d1.direction);let E1=X.filter((q1)=>!(Date.now()<q1.failed)&&!q1.loading).map((q1)=>[Math.sqrt(d1.distanceSqToPoint(q1.box.getCenter(t1))),q1]),l=E1.sort((q1,b2)=>q1[0]-b2[0]).map((q1)=>q1[1]),d=E1.map(([q1,b2])=>[q1/Math.max(b2.size,1),b2]).sort((q1,b2)=>q1[0]-b2[0]).slice(0,b).map((q1)=>q1[1]);if(p.size>b){let q1=null,b2=-1;for(let L of p){let R=L.ahead;if(d.includes(L)||L.target===R||L.shown===R||L.fade?.to===R||L.fade?.from===R)continue;let v=d1.distanceSqToPoint(L.box.getCenter(t1));if(v>b2)b2=v,q1=L}if(q1){let L=q1.built.get(q1.ahead);if(L)D.remove(L),l8(L),q1.built.delete(q1.ahead);q1.ahead=void 0,p.delete(q1)}}let f1=l.find((q1)=>q1.baked?.textureSize!==F&&q1.prebaked?.textureSize!==F),N2=d.find((q1)=>!q1.built.has(H1)&&!q1.pending.has(H1));n1=!n1;let l1=N2&&(n1||!f1)?N2:f1;if(l1){if(!l1.module)return l1.loading=!0,l1.spec.load().then((q1)=>{if(l1.module=q1.default,l1.loading=!1,!X2)X2=Q1(M1)}).catch((q1)=>{l1.loading=!1,l1.failed=Date.now()+30000,console.warn("Landmark module",l1.spec.id,q1)}),!0;if(l1===f1){let q1=c1(l1,0,!0);if(q1)l1.prebaked=m(l1,q1)}else{let q1=c1(l1,H1);if(q1)P2(l1,H1,q1,!0)}return!0}return A1=!0,!1}function p2(K,F,b,H1){if(s(K,F,b)||b&&r1(K)){m1.delete(K),M2(K,F,b);return}if(K.shown===null&&K.hidden&&!K.fade){let $1=[...K.built.keys()].filter((l)=>l!=="prev").sort((l,d)=>Math.abs(l-F)-Math.abs(d-F)),E1=b&&W1(K)?"far":$1.length?$1[0]:W1(K)?"far":null;if(E1!==null)K.target=E1,t(K,E1)}if(m1.set(K,{detail:F,far:b,priority:H1}),!X2)X2=Q1(M1)}function Y2(K){if(K.shown===null)return;Q2(K),K.target=null;let F=g.delete(K);K.fade=null;for(let b of K.built.values())F||=b.visible,b.visible=!1,b.userData.fade?.value.set(0,1);if(K.baked)F=B(K,!1)||F;if(K.shown=null,F)U()}let K2=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),k1=null;function O2(K,F,b){if(k1=[K,F,b],!P1.equals(K.matrixWorld)||K.zoom!==B1)P1.copy(K.matrixWorld),B1=K.zoom,e=performance.now(),A1=!1;E.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),I.setFromProjectionMatrix(E);let H1=u2();for(let $1 of X){if(!I.intersectsBox($1.box)){m1.delete($1),Y2($1);continue}let E1=$1.size*F.clientHeight/b,l=$1.target??$1.shown,d=l!==null&&l!=="far",f1=K2||E1<=(d?138.5:140),N2=Math.min(H1.landmarkDetail,E1>(l===2?515:520)?2:E1>(d?138.5:140)?1:0);if($1.module||f1&&$1.baked){p2($1,N2,f1,E1);continue}if($1.loading||Date.now()<$1.failed)continue;$1.loading=!0,$1.spec.load().then((l1)=>{if($1.module=l1.default,$1.loading=!1,k1)O2(...k1)}).catch((l1)=>{$1.loading=!1,$1.failed=Date.now()+30000,console.warn("Landmark module",$1.spec.id,l1)})}if(!X2&&!A1)X2=Q1(M1)}I8(()=>{let K=u2();A1=!1;for(let F of X){for(let[b,H1]of F.built)if(b>K.landmarkDetail){if(D.remove(H1),l8(H1),F.built.delete(b),F.shown===b)F.shown=null}for(let b of F.pending.keys())if(b>K.landmarkDetail)F.pending.delete(b)}if(k1)O2(...k1)});let V2=new WeakMap;return{update:O2,adopt:J1,looks(){let K=X.map((F)=>[F.spec.id,F.baked||F.prebaked]);return K.every((F)=>F[1])?K.map(([F,{pos:b,paint:H1}])=>({id:F,pos:b,paint:H1})):null},motion(K){if(_2=K,!K&&!X2&&(m1.size||_1||!A1))X2=Q1(M1)},bakes(){let K=0,F=new Set,b=[];for(let E1 of p){let l=K;E1.built.get(E1.ahead)?.traverse((d)=>{if(!d.isMesh)return;if(!F.has(d.geometry)){F.add(d.geometry);for(let N2 of Object.values(d.geometry.attributes))K+=N2.array.byteLength;K+=d.geometry.index?.array.byteLength||0}let f1=d.material.uniforms?.map?.value;if(f1?.image&&!F.has(f1))F.add(f1),K+=f1.image.width*f1.image.height*4}),b.push(E1.spec.id+":"+((K-l)/1e6).toFixed(1))}let H1=0,$1=0;for(let E1 of X)for(let l of E1.built.values())if(l.userData.gpu)H1++,$1+=(l.userData.bytes??=s0(l))/1e6;return{done:A1,kept:H1,keptMB:Math.round($1),ahead:p.size,aheadMB:+(K/1e6).toFixed(1),list:b.join(" "),prebaked:X.filter((E1)=>E1.prebaked).length,baked:X.filter((E1)=>E1.baked).length,total:X.length,queued:m1.size,painting:Boolean(_1)}},state(){let K=k1;if(!K)return[];return X.filter((F)=>I.intersectsBox(F.box)).map((F)=>({id:F.spec.id,shown:F.shown,pixels:Math.round(F.size*K[1].clientHeight/K[2]),queued:m1.has(F),built:[...F.built.keys()],painting:_1?.entry===F,hidden:F.hidden,batch:N[F.slot],fade:F.fade&&[F.fade.from,F.fade.to,F.fade.voxels||""].join(">"),levels:F.spec.replaces.map((b)=>F.region.architecture.level?.(b)).join(","),target:F.target,prebaked:Boolean(F.prebaked)}))},top(K){let F=X.find((H1)=>H1.spec.place===K||H1.spec.replaces.includes(K)||H1.spec.clip?.model===K),b=F&&[...F.built.values()].find((H1)=>H1.visible);if(!b)return null;if(!V2.has(b))V2.set(b,new a1.Box3().setFromObject(b).max.y);return V2.get(b)},pick(K){let F=K.intersectObjects(D.children.filter((b)=>b.visible),!0);for(let b of F){let H1=b.object.userData.landmark;if(b.object.userData.batch){if(H1=X[b.object.geometry.attributes.slot.getX(b.face.a)],!H1||N[H1.slot])continue}if(!H1)continue;let $1=H1.spec.place||H1.spec.replaces[0]||H1.spec.clip?.model;if($1)return{id:$1,distance:b.distance}}},group:D}}import*as D2 from"three";var e6=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1204.5,-844],[1208.2,-705.8],[1209.8,-488.2],[1210,-850],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1237.5,-845],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var t0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],f3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],$7=800,B0=e8+0.25,J7=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),k8={...j1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},U0=1.3,Z7=Math.log(1.15),e0=`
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
    float cards=treeForce<0.?1.-smoothstep(c,c*${U0},span):treeForce;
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
}`,$5=`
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
}`;async function h4($){let J=await n2("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function u4($,J,Y){let U=J.templates[Y],Q=U.vertexCount,W=U.vertexOffset*16,V=new DataView($),D=new Float32Array(Q*3),I=new Int8Array(Q*3),E=new Uint16Array(Q*2),X=new Uint8Array(Q),_=new Uint8Array(Q),N=new Uint8Array(Q);for(let S=0;S<Q;S++){let q=W+S*16;for(let A=0;A<3;A++)D[3*S+A]=V.getInt16(q+2*A,!0)/64,I[3*S+A]=V.getInt8(q+6+A);X[S]=V.getUint8(q+9),E[2*S]=V.getUint16(q+10,!0),E[2*S+1]=V.getUint16(q+12,!0),_[S]=V.getUint8(q+14),N[S]=V.getUint8(q+15)}let G=new D2.BufferGeometry;return G.setAttribute("position",new D2.BufferAttribute(D,3)),G.setAttribute("normal",new D2.BufferAttribute(I,3,!0)),G.setAttribute("uv",new D2.BufferAttribute(E,2,!0)),G.setAttribute("kind",new D2.BufferAttribute(X,1)),G.setAttribute("drop",new D2.BufferAttribute(_,1)),G.setAttribute("ao",new D2.BufferAttribute(N,1)),G.setIndex(new D2.BufferAttribute(new Uint16Array($,J.vertexBytes+U.indexOffset*2,U.indexCount),1)),G}function p4($){let J=$.attributes.kind.array,Y=$.attributes.position.array,U=$.index.array,M=[],Q=[];for(let N=0;N<J.length;N++)if(J[N]===2)Q.push(N);for(let N=0;N<U.length;N+=3)if(J[U[N]]===4)M.push(U[N],U[N+1],U[N+2]);if(Q.length<8)return null;let W=0,V=0,D=Q[0],I=Q[0];for(let N of Q){if(W+=Y[N*3],V+=Y[N*3+2],Y[N*3+1]>Y[D*3+1])D=N;if(Y[N*3+1]<Y[I*3+1])I=N}W/=Q.length,V/=Q.length;let E=[,,,,,,].fill(-1),X=[,,,,,,].fill(-1);for(let N of Q){if(N===D||N===I)continue;let G=Y[N*3]-W,S=Y[N*3+2]-V,q=G*G+S*S,A=Math.floor((Math.atan2(S,G)/Math.PI+1)*3)%6;if(q>X[A])X[A]=q,E[A]=N}let _=E.filter((N)=>N>=0);if(_.length<3)return null;for(let N=0;N<_.length;N++){let G=_[N],S=_[(N+1)%_.length];M.push(D,G,S,I,S,G)}return M}function m4($,J,Y){let Q=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],W=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],V=[150,170,230,230,170,150],D=[0.5,0.75,0.5,0.6666666666666666],I=[],E=[],X=[],_=[],N=[],G=[],S=[],q=[];for(let B of $){let C=0,T=Math.abs(Math.sin(B[0][0]*12.9898+B[0][1]*78.233)*43758.5453)%1;for(let P=0;P<B.length;P++){let[k,h]=B[P],[g,n]=B[Math.max(0,P-1)],[W1,X1]=B[Math.min(B.length-1,P+1)],c=W1-g,w=X1-n,f=Math.hypot(c,w)||1;if(c/=f,w/=f,P)C+=Math.hypot(k-g,h-n);let t=w,a=-c,I1=J(k,h),U1=D[0]+(D[1]-D[0])*Math.abs(C/4%2-1),J1=I.length/3;if(Q.forEach(([z1,m],K1)=>{I.push(k+t*z1,I1+m,h+a*z1),E.push(Math.round(t*W[K1][0]*127),Math.round(W[K1][1]*127),Math.round(a*W[K1][0]*127)),X.push(Math.round(U1*65535),Math.round((D[2]+(D[3]-D[2])*K1/5)*65535)),_.push(2),N.push(0),G.push(V[K1]),S.push(6,T,1)}),P)for(let z1=0;z1<5;z1++){let m=J1-6+z1,K1=J1+z1;q.push(m,K1,m+1,m+1,K1,K1+1)}}}let A=new D2.BufferGeometry;A.setAttribute("position",new D2.BufferAttribute(new Float32Array(I),3)),A.setAttribute("normal",new D2.BufferAttribute(new Int8Array(E),3,!0)),A.setAttribute("uv",new D2.BufferAttribute(new Uint16Array(X),2,!0)),A.setAttribute("kind",new D2.BufferAttribute(new Uint8Array(_),1)),A.setAttribute("drop",new D2.BufferAttribute(new Uint8Array(N),1)),A.setAttribute("ao",new D2.BufferAttribute(new Uint8Array(G),1)),A.setAttribute("treeInfo",new D2.BufferAttribute(new Float32Array(S),3)),A.setIndex(new D2.BufferAttribute(new Uint32Array(q),1)),A.computeBoundingSphere();let H=new D2.Mesh(A,Y);return H.renderOrder=B0,H.layers.enable(3),H}function J5($,J,Y,U,M,Q,W=new Set,V=[]){let D=new D2.Group;$.add(D);let I=new Set(e6.map(([Q1,M1])=>Q1+","+M1)),E=(Q1)=>s6.some(([M1,p,A1])=>(Q1[1]-M1)**2+(Q1[2]-p)**2<A1*A1),X=[],_=[];J.forEach((Q1,M1)=>{if(!I.has(Q1[1]+","+Q1[2])&&!E(Q1)&&!W.has(Q1))X.push(Q1),_.push(Number(M[M1])||0)});let N=new Uint8Array(X.length),G=new Uint8Array(X.length),S=new D2.ShaderMaterial({uniforms:k8,vertexShader:e0,fragmentShader:$5,side:D2.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:D2.EqualDepth,depthWrite:!1}),q=new D2.ShaderMaterial({uniforms:k8,vertexShader:e0,fragmentShader:$5,side:D2.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),A=new D2.ShaderMaterial({uniforms:k8,vertexShader:e0,fragmentShader:$5,side:D2.DoubleSide}),H=new D2.Object3D,B=new Map,C=new Map,T=!1,P,k=f3[u2().treeDetail]||f3[2],h=[],g=!1,n=null,W1=0,X1=null,c=!1,w=()=>!u2().treeDetail;k8.treeClumps.value=w()?0:1;let f=new Set,t=0,a=0,I1=0,U1=0,J1=new Map,z1=new Float32Array(X.length),m=(Q1)=>Math.abs(Math.round(Q1[1]*7+Q1[2]*13))%2,K1=(Q1)=>Math.abs(Math.sin(Q1[1]*12.9898+Q1[2]*78.233)*43758.5453)%1,x1=(Q1)=>{let[,M1,p,A1]=Q1;return H.position.set(M1,U(M1,p),p),H.rotation.set(0,Math.abs(M1*19+p*37)%6.28,0),H.scale.setScalar(A1),H.updateMatrix(),H.matrix};function _1(Q1){let M1=_[Q1];return M1===1?5:M1===2?7:M1===3?4:M1===4?2:M1===5?9:0}let c1=g8.then(()=>Promise.all([h4("trees-species.bin.gz"),n2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((Q1)=>Q1.ok?Q1.json():null).catch(()=>null),j8(()=>B8("art/3d/tree-atlas.webp")),a8()])).then((Q1)=>N3(()=>Q1)).then(([Q1,M1,p,A1])=>{A1.flipY=!1,A1.anisotropy=4,A1.generateMipmaps=!0,A1.minFilter=D2.LinearMipmapLinearFilter,k8.treeAtlas.value=A1,k8.treeBark.value=M1.barkCells.map((Y2)=>new D2.Vector4(...Y2));let n1=new Map;J.forEach((Y2,K2)=>n1.set(Y2,K2)),X.forEach((Y2,K2)=>{let k1=p?.species?.[n1.get(Y2)];N[K2]=k1===void 0?_1(K2):parseInt(k1,36),G[K2]=p?.paint?.[n1.get(Y2)]==="1"?16:0;let O2=p?.scale?.[n1.get(Y2)];if(O2)X[K2]=[Y2[0],Y2[1],Y2[2],O2]});let d1=X.map((Y2)=>Y2[3]).sort((Y2,K2)=>Y2-K2),t1=d1[d1.length>>1]||1;X.forEach((Y2,K2)=>{let k1=Math.abs(Math.sin(Y2[1]*39.3468+Y2[2]*11.135)*24634.6345)%1;z1[K2]=Math.min(1.1,Math.max(0.93,Math.sqrt(Y2[3]/t1)))*(0.97+0.15*k1)});let Z2=new Map,Q2=(Y2)=>{if(!Z2.has(Y2))Z2.set(Y2,u4(Q1,M1,Y2));return Z2.get(Y2)},k2=(Y2,K2)=>{let k1=0,O2=0,V2=0,K=Y2.map((x)=>{let u=Q2(t0[N[x]]+(K2?"-farlow-":"-far-")+m(X[x]));return k1+=u.attributes.position.count,O2+=u.index.count,u.userData.coarse??=p4(u)||Array.from(u.index.array),V2+=u.userData.coarse.length,u}),F=new Float32Array(k1*3),b=new Int8Array(k1*3),H1=new Uint16Array(k1*2),$1=new Uint8Array(k1),E1=new Uint8Array(k1),l=new Uint8Array(k1),d=new Float32Array(k1*3),f1=new Uint32Array(O2),N2=new Uint32Array(V2),l1=new Map,q1=0,b2=0,L=0;Y2.forEach((x,u)=>{let V1=K[u],T1=V1.attributes.position.count,r=x1(X[x]).elements,N1=V1.attributes.position.array,S1=V1.attributes.normal.array,i1=N[x],s1=K1(X[x]);for(let C1=0,p1=3*q1;C1<T1;C1++,p1+=3){let L1=N1[3*C1],J2=N1[3*C1+1],L2=N1[3*C1+2];F[p1]=r[0]*L1+r[4]*J2+r[8]*L2+r[12],F[p1+1]=r[1]*L1+r[5]*J2+r[9]*L2+r[13],F[p1+2]=r[2]*L1+r[6]*J2+r[10]*L2+r[14];let A2=S1[3*C1],E2=S1[3*C1+1],w2=S1[3*C1+2],F2=r[0]*A2+r[4]*E2+r[8]*w2,S2=r[1]*A2+r[5]*E2+r[9]*w2,U2=r[2]*A2+r[6]*E2+r[10]*w2,t2=127/(Math.hypot(F2,S2,U2)||1);b[p1]=Math.round(F2*t2),b[p1+1]=Math.round(S2*t2),b[p1+2]=Math.round(U2*t2),d[p1]=i1,d[p1+1]=s1,d[p1+2]=1}H1.set(V1.attributes.uv.array,q1*2),$1.set(V1.attributes.kind.array,q1),E1.set(V1.attributes.drop.array,q1),l.set(V1.attributes.ao.array,q1);for(let C1=0;C1<V1.index.count;C1++)f1[b2+C1]=V1.index.array[C1]+q1;for(let C1 of V1.userData.coarse)N2[L++]=C1+q1;l1.set(x,{start:q1,count:T1,template:V1}),q1+=T1,b2+=V1.index.count});let R=new D2.BufferGeometry;R.setAttribute("position",new D2.BufferAttribute(F,3)),R.setAttribute("normal",new D2.BufferAttribute(b,3,!0)),R.setAttribute("uv",new D2.BufferAttribute(H1,2,!0)),R.setAttribute("kind",new D2.BufferAttribute($1,1)),R.setAttribute("drop",new D2.BufferAttribute(E1,1)),R.setAttribute("ao",new D2.BufferAttribute(l,1)),R.setAttribute("treeInfo",new D2.BufferAttribute(d,3)),R.setIndex(new D2.BufferAttribute(f1,1));let v=new D2.Mesh(R,A);v.renderOrder=B0,v.layers.enable(3),v.userData.full=R.index,v.userData.coarse=new D2.BufferAttribute(N2,1),R.computeBoundingSphere();for(let x of l1.values())x.mesh=v;return{mesh:v,refs:l1}},r2=()=>{let Y2=new Map;return X.forEach((K2,k1)=>{let O2=[Math.floor(K2[1]/$7),Math.floor(K2[2]/$7)].join("/");if(!Y2.has(O2))Y2.set(O2,[]);Y2.get(O2).push(k1)}),[...Y2.values()]},p2=(Y2,K2)=>{for(let k1 of h)D.remove(k1),k1.geometry.dispose();h=[],B.clear(),g=K2,n=null;for(let{mesh:k1,refs:O2}of Y2){if(c)k1.geometry.setIndex(k1.userData.coarse);D.add(k1),h.push(k1);for(let[V2,K]of O2)B.set(V2,K)}for(let k1 of s)W2(k1,!1);for(let k1 of f)if(J1.has(k1))X2(k1,J1.get(k1));else W2(k1,!1)};if(X1=(Y2,K2=!1)=>{let k1=++W1,O2=r2();if(!K2){p2(O2.map((F)=>k2(F,Y2)),Y2);return}let V2=[];n=Y2;let K=()=>{if(k1!==W1){for(let F of V2)F.mesh.geometry.dispose();return}if(V2.push(k2(O2[V2.length],Y2)),V2.length<O2.length){J7(K);return}p2(V2,Y2),Y()};J7(K)},X1(w()),V.length)D.add(m4(V,U,A));for(let Y2 of t0)for(let K2 of[0,1]){let k1=Y2+"-near-"+K2,O2=Q2(k1).clone();O2.setAttribute("treeInfo",new D2.InstancedBufferAttribute(new Float32Array(Math.max(3*f3[2].count,k.count)*3),3));let V2=new D2.InstancedMesh(O2,S,Math.max(3*f3[2].count,k.count));V2.renderOrder=B0,V2.layers.enable(3),V2.count=0,V2.frustumCulled=!1;let K=new D2.InstancedMesh(O2,q,V2.instanceMatrix.count);K.instanceMatrix=V2.instanceMatrix,K.renderOrder=B0-0.01,K.layers.enable(3),K.count=0,K.visible=!1,K.frustumCulled=!1,V2.userData.pre=K,D.add(K,V2),C.set(k1,V2)}if(T=!0,Y(),Q?.(),r1)P2(r1);if(P)_2(...P)}).catch((Q1)=>console.warn("Trees",Q1));function W2(Q1,M1){let{mesh:p,start:A1,count:n1}=B.get(Q1),d1=p.geometry.attributes.kind,t1=B.get(Q1).kinds??=d1.array.slice(A1,A1+n1);if(M1)d1.array.set(t1,A1);else d1.array.fill(9,A1,A1+n1);d1.addUpdateRange(A1,n1),d1.needsUpdate=!0}let r1=null,s=new Set,M2=(Q1)=>{let M1=Q1[1]-r1.x,p=Q1[2]-r1.z,A1=M1*r1.dx+p*r1.dz;return A1>-(r1.back??r1.r)&&A1<Math.max(r1.length,r1.tan?10*Q1[3]/r1.tan+3.4*Q1[3]:0)&&Math.abs(M1*r1.dz-p*r1.dx)<r1.r+3.4*Q1[3]};function P2(Q1){if(r1=Q1,!T)return;for(let M1 of s)if(!f.has(M1))W2(M1,!0);if(s=new Set,r1)X.forEach((M1,p)=>{if(M2(M1)){if(s.add(p),!f.has(p))W2(p,!1)}});if(t=0,P)_2(...P);Y()}let y1=(Q1)=>Math.max(1,Math.round(k.span*z1[Q1])),m1=1.24;function X2(Q1,M1){let{mesh:p,start:A1,count:n1}=B.get(Q1),d1=p.geometry.attributes.treeInfo,t1=M1?-M1:1;for(let Z2=A1;Z2<A1+n1;Z2++)d1.array[3*Z2+2]=t1;d1.addUpdateRange(3*A1,3*n1),d1.needsUpdate=!0}function _2(Q1,M1,p=P?.[2]){if(P=[Q1.clone(),M1,p],!T)return;let{flat:A1,radius:n1}=k,d1=p?Math.sin(p.azimuth):0,t1=p?Math.cos(p.azimuth):0,Z2=p?Math.sin(p.pitch):1,Q2=p?Math.cos(p.pitch):0,k2=p&&!A1?(l)=>{let d=l[1]-Q1.x,f1=l[2]-Q1.z;return Math.hypot(d*t1-f1*d1,(d*d1+f1*t1)*Z2-5.5*l[3]*Q2)}:(l)=>Math.hypot(l[1]-Q1.x,l[2]-Q1.z),r2=12+0.2*M1,p2=M1*(p?.aspect||1)/2,Y2=M1/2,K2=p&&!A1?(l)=>{let d=l[1]-Q1.x,f1=l[2]-Q1.z;return Math.max(0,Math.abs(d*t1-f1*d1)-p2,Math.abs((d*d1+f1*t1)*Z2-5.5*l[3]*Q2)-Y2)}:()=>0,k1=k.span*m1*U0,O2=A1?()=>M1<=k.span:(l)=>M1<k1*(f.has(l)?1.5:1.25),V2=p?.aspect||1,K=p&&!A1?(l)=>{let d=l[1]-Q1.x,f1=l[2]-Q1.z;return Math.max(Math.abs(d*t1-f1*d1)/V2,Math.abs((d*d1+f1*t1)*Z2-5.5*l[3]*Q2))}:k2,F=X.map((l,d)=>[A1?k2(l):K(l),d,K2(l)]).filter(([l,d,f1])=>!s.has(d)&&O2(d)&&(!A1||l<n1)&&f1<(f.has(d)?2*r2:r2)).sort((l,d)=>f.has(d[1])-f.has(l[1])||l[0]-d[0]),b=F.filter((l)=>l[2]===0);I1=b.length,F.length=Math.min(F.length,3*k.count);let H1=(l)=>(l[1]-Q1.x)*d1+(l[2]-Q1.z)*t1;F.sort(p&&!A1?(l,d)=>H1(X[d[1]])-H1(X[l[1]]):(l,d)=>l[0]-d[0]);let $1=new Set(F.map(([,l])=>l));if(!A1){let l=Math.exp(Math.round(Math.log(M1)/Z7)*Z7),d=k8.treeShadowSpan.value;if(l!==d){let f1=(N2)=>[...J1.values()].some((l1)=>N2>l1&&N2<l1*U0);if(k8.treeShadowSpan.value=l,f1(d)||f1(l))a++,Y()}}if(Math.abs(M1-t)<t*0.12&&$1.size===f.size&&[...$1].every((l)=>f.has(l)))return;for(let l of f)if(!$1.has(l)){if(J1.has(l))X2(l,0),J1.delete(l);W2(l,!s.has(l))}for(let l of C.values())l.count=0,l.visible=!1;let E1=new Set;for(let[l,d]of F){let f1=X[d],N2=C.get(t0[N[d]]+"-near-"+m(f1)),l1=N2.geometry.attributes.treeInfo;if(N2.count>=N2.instanceMatrix.count)continue;let q1=k.detail;if(A1){if(!f.has(d))W2(d,!1)}else{let b2=y1(d),L=f.has(d)?J1.get(d):void 0,R=Math.max(1,Math.floor(M1/U0)),v=L??b2;if(L===void 0&&R<b2&&t>0)v=R,e.add(d);if(J1.get(d)!==v)X2(d,v),J1.set(d,v);q1+=2+v,g1.set(d,[N2,N2.count])}N2.visible=!0,E1.add(d),l1.setXYZ(N2.count,N[d]+G[d],K1(f1),q1),l1.needsUpdate=!0,N2.setMatrixAt(N2.count++,x1(f1)),N2.instanceMatrix.needsUpdate=!0}for(let l of f)if(!E1.has(l)&&$1.has(l)){if(J1.has(l))X2(l,0),J1.delete(l);W2(l,!0)}for(let l of C.values())l.userData.pre.count=l.count,l.userData.pre.visible=l.visible;if(U1=b.filter((l)=>!E1.has(l[1])).length,f=E1,t=M1,a++,Y(),e.size&&!B1)B1=setTimeout(D1,P1)}let e=new Set,g1=new Map,P1=60,B1=0;function D1(){B1=0;let Q1=P?.[1];for(let M1 of e){let p=g1.get(M1);if(!f.has(M1)||!p||!Q1){e.delete(M1);continue}let A1=y1(M1),n1=J1.get(M1)??A1,d1=n1>=Q1?A1:Math.min(A1,Math.max(n1+1,Math.round(n1*1.04)));if(d1>=A1)d1=A1,e.delete(M1);X2(M1,d1),J1.set(M1,d1);let[t1,Z2]=p,Q2=t1.geometry.attributes.treeInfo;Q2.setZ(Z2,k.detail+2+d1),Q2.needsUpdate=!0}if(e.size)B1=setTimeout(D1,P1);else a++;Y()}if(I8((Q1,M1)=>{k=f3[M1.treeDetail]||f3[2],t=0,k8.treeClumps.value=M1.treeDetail>0?1:0;let p=!M1.treeDetail;if(X1){if(p===g)W1++,n=null;else if(p!==n)X1(p,!0)}if(P)_2(...P)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:k8,stats:()=>({kept:X.length,shown:f.size,wanted:I1,hullIn:U1,rising:e.size,fading:J1.size,shadowSpan:k8.treeShadowSpan.value,c:[...J1.values()].sort((Q1,M1)=>Q1-M1)})};return{group:D,update:_2,get version(){return a},loaded:c1.then(()=>{},()=>{}),coarse(Q1){if(Q1===c)return;c=Q1;for(let M1 of h)M1.geometry.setIndex(Q1?M1.userData.coarse:M1.userData.full)},cut(Q1){if(Q1!==r1&&(Q1||r1))P2(Q1)},season(Q1,M1){if(M1!==void 0)k8.treeDay.value=M1},renderShadow(Q1,M1,p){if(!T)return;let A1=p.layers.mask,n1=M1.background,d1=Q1.autoClear;k8.treeDepth.value=1,p.layers.set(3),M1.background=null,Q1.autoClear=!1,Q1.render(M1,p),k8.treeDepth.value=0,p.layers.mask=A1,M1.background=n1,Q1.autoClear=d1}}}var X7=()=>Y8.tier!=="low",c4="2",G0=new Map;function d4($,J){if(!G0.has($))G0.set($,n2($+"facade-layout.json"+Q7(J),{tries:3}).catch((Y)=>{throw G0.delete($),Y}));return G0.get($)}var Q7=($)=>($?$+"&":"?")+"atlas="+c4;async function Z5($,J,Y,U){let M=["colour"+Y,"mask"+Y,...$.includes("tsinghua")?[]:["sky"]],[Q,...W]=await Promise.all([d4($,J),...M.map((V)=>j8(()=>B8($+"facade-"+V+".webp"+Q7(J),{priority:U}),{tries:3}))]);for(let V of W)V.anisotropy=4;return{textures:W,layout:Q}}var Y7="orbit-worker.js?v=overview11";async function X5($,J){let Y=globalThis.campusWorkers?.pop()||null;if(!Y&&typeof Worker==="function")Y=new Worker(Y7),Y.onerror=(X)=>{X.preventDefault?.(),Y.failed=!0};let U=await J,M=U.geometryRevision?"?v="+encodeURIComponent(U.geometryRevision):"",Q=$+"campus.bin.gz"+M,W=()=>n2(Q,{read:"blob",options:{cache:"reload"},tries:3}),V=S3($+"campus-first.bin.gz"),D=n2(V||Q,{read:"blob",fetcher:F8}).then((X)=>({blob:X}),(X)=>({error:X}));return{catalog:U,geometry:D,appearance:()=>Z5($,M,"-preview").then((X)=>({atlas:X,full:!1}),()=>Z5($,M,"").then((X)=>({atlas:X,full:!0}))).catch((X)=>{return console.warn("Building appearance",$,X),null}),revision:M,reload:W,full:V?()=>n2(Q,{read:"blob",tries:3}):null,worker:Y}}function l4($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function Q5($,J,Y,U,M,Q,W,V,D=()=>""){let{catalog:I,revision:E}=J,X=I.models,_=v6($,I,W,Q,Y),N=new Uint8Array(X.length),G=new R1.DataTexture(N,X.length,1,R1.RedFormat,R1.UnsignedByteType);G.needsUpdate=!0;let S=new R1.TextureLoader,q=()=>Y8.tier==="low"?1:4,A=S.load("art/3d/materials-preview.webp",Y);A.anisotropy=q();let H=new R1.DataTexture(Uint8Array.from(X.flatMap((O)=>[y0[O.id]||0,Math.round(255*l4(D(O.id))),Math.round(255*(O.wallLum??0.5)),255])),X.length,1,R1.RGBAFormat);H.needsUpdate=!0;let B=(O)=>X.flatMap((z)=>z[O]?[...z[O].map((y)=>Math.min(255,Math.round(y*128))),255]:[0,0,0,0]),C=X.flatMap((O)=>O.roofSw!==void 0?[O.roofSw,0,0,255]:[0,0,0,0]),T=new R1.DataTexture(Uint8Array.from([...B("tone"),...B("roofTone"),...C]),X.length,3,R1.RGBAFormat);T.needsUpdate=!0;let P=!1,k=!1,h=X.some((O)=>y0[O.id]),g={...Q,...F6,...b6(X,W),finishes:{value:H},tones:{value:T},masonry:{value:A},masonryReady:{value:0},palette:{value:A},paletteNormal:{value:A},paletteDetail:{value:0},visibility:{value:G},count:{value:X.length},clipLo:{value:Array.from({length:8},()=>new R1.Vector3)},clipHi:{value:Array.from({length:8},()=>new R1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},n=new Float32Array(X.length*8),W1=new Set(Y3.flatMap((O)=>O.replaces||[]));for(let[O,z]of X.entries())n.set(z.bounds.slice(0,3),O*8),n[O*8+3]=W1.has(z.id)?1:0,n.set(z.bounds.slice(3).map((y,i)=>Math.max(0.01,y-z.bounds[i])),O*8+4);let X1=new R1.DataTexture(n,2,X.length,R1.RGBAFormat,R1.FloatType);X1.needsUpdate=!0,Object.assign(g,{boxTexture:{value:X1},facadeCrisp:{value:X7()},faceColour:{value:A},faceMask:{value:A},faceSky:{value:A},faceColourPrev:{value:A},faceMaskPrev:{value:A},faceSwap:{value:1},faceSkyWeight:{value:new R1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:A},faceGutter:{value:2},faceAtlas:{value:new R1.Vector2(1,1)}});let c=new Map;I8(()=>{g.facadeCrisp.value=X7(),c.clear(),A.anisotropy=q(),A.needsUpdate=!0,Y()});function w(O,z,y){if(Date.now()<(c.get(O)||0))return;c.set(O,1/0),B8(z,{priority:"low",flipY:!0}).then((i)=>{if(K){i.dispose();return}i.anisotropy=q(),y(i),Y()},()=>c.set(O,Date.now()+30000))}let f=!1,t=0;function a(O){if(O.value>0)return;let z=performance.now();O.value=0.001;let y=(i)=>{if(K)return;let O1=Math.min(1,Math.max(0,(i-z)/450));if(O.value=Math.max(0.001,1-(1-O1)*(1-O1)*(1-O1)),Y(),O1<1)requestAnimationFrame(y)};requestAnimationFrame(y)}function I1({textures:[O,z,y],layout:i}){if(g.faceReady.value){if(g.faceColourPrev.value!==A)g.faceColourPrev.value.dispose(),g.faceMaskPrev.value.dispose();if(g.faceColourPrev.value=g.faceColour.value,g.faceMaskPrev.value=g.faceMask.value,g.faceSky.value!==A)g.faceSky.value.dispose();let O1=performance.now(),w1=[g.faceColour.value,g.faceMask.value];g.faceSwap.value=0;let h1=(H2)=>{if(K)return;let e1=Math.min(1,Math.max(0,(H2-O1)/450));if(g.faceSwap.value=1-(1-e1)*(1-e1)*(1-e1),Y(),e1<1)return requestAnimationFrame(h1);if(g.faceColourPrev.value===w1[0]){for(let G2 of w1)G2.dispose();g.faceColourPrev.value=g.faceMaskPrev.value=A}};requestAnimationFrame(h1)}if(g.faceRects.value===A){let O1=new Map(i.ids.map((H2,e1)=>[H2,e1])),w1=new Float32Array(X.length*20);for(let[H2,e1]of X.entries()){let G2=O1.get(e1.id);if(G2!==void 0)w1.set(i.rects.slice(G2*20,G2*20+20),H2*20)}let h1=new R1.DataTexture(w1,5,X.length,R1.RGBAFormat,R1.FloatType);h1.needsUpdate=!0,g.faceRects.value=h1,g.faceAtlas.value.set(...i.size),g.faceGutter.value=i.gutter}g.faceColour.value=O,g.faceMask.value=z,g.faceSky.value=y||A,a(g.faceReady)}function U1(O,z=!1){let y=O?W.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(z)y.SOLID=1;return new R1.ShaderMaterial({side:R1.DoubleSide,uniforms:g,defines:y,vertexShader:`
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
        ${y6}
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
        ${K8}
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;varying float roofSw,landmarked;
        uniform float facadeCrisp;
        #else
        varying vec4 vRoof;
        #endif
        ${L6}
        #ifdef FACADES
        ${h6}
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
        }`})}let J1=U1(!0),z1=U1(!1),m=U1(!0,!0),K1=U1(!1,!0);n0(z1),n0(K1);let x1=!1,_1=!1,c1=null;function W2(){if(_1||K)return;_1=!0;let O=new R1.BufferGeometry;O.setAttribute("position",new R1.Float32BufferAttribute(new Float32Array(9),3)),O.setAttribute("tint",new R1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),O.setAttribute("owner",new R1.Float32BufferAttribute(new Float32Array(3),1)),O.setAttribute("roofNormal",new R1.Int8BufferAttribute(new Int8Array(12),4,!0));let z=new R1.Group;z.add(new R1.Mesh(O,K1),new R1.Mesh(O,m));for(let y of z.children)y.frustumCulled=!1;t8(z,()=>{if(O.dispose(),K)return;x1=!0,s(),Y()})}let r1=()=>new Set($1.map((O)=>O.owner));function s(){if(!x1)return;let O=r1(),z=new Set;for(let w1 of r.keys())z.add(w1);let y=(w1,h1)=>{let H2=!z.has(w1)&&N[w1]===255,e1=H2&&!O.has(w1)?K1:H2?y1(w1,h1):z1;if(!Array.isArray(e1)&&h1.geometry.groups.length)h1.geometry.clearGroups(),h1.geometry.userData.splitKey=null;if(h1.material!==e1){h1.material=e1;let G2=Array.isArray(e1)?z1:e1;for(let g2 of h1.children)if(g2.material===z1||g2.material===K1)g2.material=G2}};for(let[w1,h1]of B1)y(w1,h1);let i=C1?.requested();if(i!=null&&C1.showing(i))for(let w1 of C1.meshes())y(i,w1);let O1=(w1)=>z.has(w1)||O.has(w1);if(c1)for(let[w1,h1]of P1.entries())P2(h1,c1[w1],O1);if(d)P2(d,null,O1,z.size+O.size)}let M2=[m,J1];function P2(O,z,y,i){let O1=O.geometry,w1=m,h1=null,H2=z?z.some(y):i>0;if(H2&&!q1.size)w1=J1;else if(H2){w1=M2,h1=[];let e1=(G2,g2)=>{let q2=q1.get(G2);if(!q2||!q2[1])return;let z2=h1.at(-1);if(z2&&z2[2]===g2&&z2[0]+z2[1]===q2[0])z2[1]+=q2[1];else h1.push([q2[0],q2[1],g2])};if(z)for(let G2 of z)e1(G2,y(G2)?1:0);else for(let G2 of q1.keys())e1(G2,y(G2)?1:0)}if(!h1&&!O1.groups.length){O.material=w1;return}if(O1.clearGroups(),h1)for(let[e1,G2,g2]of h1)O1.addGroup(e1,G2,g2);O.material=w1}function y1(O,z){let y=$1.slice(0,8).filter((h1)=>h1.owner===O).map((h1)=>h1.box),i=y.map((h1)=>h1.join(",")).join(";"),O1=z.geometry,w1=z.userData.split;if(w1?.key!==i){let h1=O1.getAttribute("position").array,H2=O1.index?.array,e1=H2?H2.length:O1.getAttribute("position").count,g2=[],q2=-1,z2=0,m2=($8)=>{if(q2>=0&&q2<2&&$8>z2)g2.push([z2,$8-z2,q2])};for(let $8=0;$8<e1/3;$8++){let A8=H2?H2[$8*3]*3:$8*9,D8=H2?H2[$8*3+1]*3:$8*9+3,o8=H2?H2[$8*3+2]*3:$8*9+6,y8=!0,c2=!1;for(let h2 of y){let C8=!1,K3=!0;for(let N8=0;N8<3;N8++){let n8=h1[A8+N8],F3=h1[D8+N8],L3=h1[o8+N8];if(n8<h2[N8]-0.01&&F3<h2[N8]-0.01&&L3<h2[N8]-0.01||n8>h2[N8+3]+0.01&&F3>h2[N8+3]+0.01&&L3>h2[N8+3]+0.01)C8=!0;if(!(Math.min(n8,F3,L3)>h2[N8]+0.01&&Math.max(n8,F3,L3)<h2[N8+3]-0.01))K3=!1}if(K3){c2=!0;break}if(!C8)y8=!1}let $2=c2?q2===1?1:2:y8?0:1;if($2!==q2)m2($8*3),q2=$2,z2=$8*3}m2(e1);let _8=[];for(let $8 of g2){let A8=$8[2]===0&&$8[1]<3000?[$8[0],$8[1],1]:$8,D8=_8.at(-1);if(D8&&D8[2]===A8[2]&&A8[0]-D8[0]-D8[1]<=(A8[2]===1?3000:0))D8[1]=A8[0]+A8[1]-D8[0];else _8.push([...A8])}w1=z.userData.split={key:i,groups:_8,materials:w1?.materials||[K1,z1]}}if(O1.userData.splitKey!==i||!O1.groups.length){O1.clearGroups();for(let[h1,H2,e1]of w1.groups)O1.addGroup(h1,H2,e1);O1.userData.splitKey=i}return w1.materials}let m1=new R1.BufferGeometry;m1.setAttribute("position",new R1.Float32BufferAttribute(new Float32Array(9),3)),m1.setAttribute("tint",new R1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),m1.setAttribute("owner",new R1.Float32BufferAttribute(new Float32Array(3),1));let X2=new R1.Mesh(m1,J1);X2.frustumCulled=!1,$.add(X2);let _2,e=null,g1=0,P1=[],B1=new Map,D1=new Map,Q1=new R1.Vector3,M1=new R1.Matrix4,p=new R1.Frustum,A1=new R1.Frustum,n1=new R1.Frustum,d1=new R1.Matrix4,t1=new R1.Vector3,Z2=new R1.Vector2,Q2=X.map((O)=>new R1.Box3(new R1.Vector3(...O.bounds.slice(0,3)),new R1.Vector3(...O.bounds.slice(3)))),k2=Q2.map((O)=>O.getSize(new R1.Vector3).length()),r2=new Map,p2=3,Y2=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),K2=new Set,k1=[],O2=[],V2=new Set,K=!1,F=!1,b=new Float64Array(X.length),H1=new Set,$1=[],E1=new Set;for(let O=0;O<X.length;O++){let z=X[O],y=Math.floor(z.origin[0]/180)+","+Math.floor(z.origin[2]/180);if(!D1.has(y))D1.set(y,[]);D1.get(y).push({index:O,origin:z.origin,count:z.count,offset:z.offset,retint:z.retint,bounds:z.bounds})}function l(O,z){let y=new R1.BufferGeometry;if(y.setAttribute("position",new R1.BufferAttribute(O.position,3)),y.setAttribute("tint",new R1.BufferAttribute(O.tint,4,!0)),y.setAttribute("owner",new R1.BufferAttribute(O.owner,1)),O.roof)y.setAttribute("roofNormal",new R1.BufferAttribute(O.roof,4,!0));if(O.index)y.setIndex(new R1.BufferAttribute(O.index,1));if(O.box&&O.box[0]<=O.box[3]){let O1=O.box;y.boundingBox=new R1.Box3(new R1.Vector3(O1[0],O1[1],O1[2]),new R1.Vector3(O1[3],O1[4],O1[5])),y.boundingSphere=y.boundingBox.getBoundingSphere(new R1.Sphere)}else p6(y,O.position);let i=new R1.Mesh(y,z);if(i.renderOrder=e8,z===J1)i.layers.enable(2),$.add(i);else t8(i,()=>{if(!i.userData.gone)$.add(i),Y()});return i}let d=null,f1=!1;function N2(O,z,y){let i=new R1.BufferGeometry;i.setAttribute("position",new R1.BufferAttribute(O.position,3)),i.setAttribute("tint",new R1.BufferAttribute(O.tint,4,!0)),i.setAttribute("owner",new R1.BufferAttribute(O.owner,1));let O1=O.position;for(let[h1,[H2,e1]]of z.entries()){let G2=new R1.BufferGeometry;for(let z2 of["position","tint","owner"])G2.setAttribute(z2,i.getAttribute(z2));G2.setDrawRange(H2,e1);let g2=G2.boundingBox=new R1.Box3;if(y&&e1)g2.min.fromArray(y,h1*6),g2.max.fromArray(y,h1*6+3);else for(let z2=H2;z2<H2+e1;z2++)g2.expandByPoint(Q1.set(O1[z2*3],O1[z2*3+1],O1[z2*3+2]));G2.boundingSphere=g2.getBoundingSphere(new R1.Sphere);let q2=new R1.Mesh(G2,J1);q2.renderOrder=e8,q2.layers.enable(2),$.add(q2),P1.push(q2)}let w1=[...D1.values()];if(w1.length===z.length)c1=w1.map((h1)=>h1.map((H2)=>H2.index));if(y){i.boundingBox=new R1.Box3;for(let h1 of P1)i.boundingBox.union(h1.geometry.boundingBox);i.boundingSphere=i.boundingBox.getBoundingSphere(new R1.Sphere)}else i.computeBoundingBox(),i.computeBoundingSphere();d=new R1.Mesh(i,J1),d.renderOrder=e8,d.visible=!1,$.add(d);for(let h1 of H1)R(h1,!0);for(let h1 of new Set($1.map((H2)=>H2.owner)))x(h1)}let l1=new Map,q1=new Map;function b2(O=(z)=>X[z].count){q1.clear();let z=0;for(let y of D1.values())for(let i of y){let O1=O(i.index);q1.set(i.index,[z,O1*3]),z+=O1*3}}b2();function L(O,z){let[y,i]=q1.get(z);O.addUpdateRange(y*3,i*3),O.needsUpdate=!0}function R(O,z){if(!d)return;let y=d.geometry.getAttribute("position"),i=y.array,[O1,w1]=q1.get(O);if(z&&!l1.has(O)){if(!w1)return;l1.set(O,i.slice(O1*3,(O1+w1)*3));for(let h1=O1+1;h1<O1+w1;h1++)i.copyWithin(h1*3,O1*3,O1*3+3);L(y,O)}else if(!z&&l1.has(O))i.set(l1.get(O),O1*3),l1.delete(O),L(y,O)}let v=new Map;function x(O){if(!d)return;let z=d.geometry.getAttribute("position"),y=z.array,i=v.get(O);if(i)i.idx.forEach((e1,G2)=>y.set(i.keep.subarray(G2*3,G2*3+3),e1*3)),v.delete(O);let O1=$1.filter((e1)=>e1.owner===O).map((e1)=>e1.box),w1=[],[h1,H2]=q1.get(O);if(O1.length)for(let e1=h1;e1<h1+H2;e1+=3){let G2=(y[e1*3]+y[e1*3+3]+y[e1*3+6])/3,g2=(y[e1*3+1]+y[e1*3+4]+y[e1*3+7])/3,q2=(y[e1*3+2]+y[e1*3+5]+y[e1*3+8])/3;if(O1.some((z2)=>G2>z2[0]&&G2<z2[3]&&g2>z2[1]&&g2<z2[4]&&q2>z2[2]&&q2<z2[5]))w1.push(e1,e1+1,e1+2)}if(w1.length){let e1=new Float32Array(w1.length*3);w1.forEach((G2,g2)=>e1.set(y.subarray(G2*3,G2*3+3),g2*3));for(let G2=0;G2<w1.length;G2+=3){let g2=w1[G2]*3;for(let q2 of[w1[G2+1],w1[G2+2]])y.set(y.subarray(g2,g2+3),q2*3)}v.set(O,{idx:w1,keep:e1})}L(z,O)}let u=new Set,V1=0,T1=null,r=new Map,N1=[];function S1(O){V1=0,N1.length=0,$.updateMatrixWorld();for(let[z,y]of r){N1.push(Q2[z].clone().applyMatrix4($.matrixWorld));let i=Math.min(1,R3(y,O,y.duration||200)/(y.duration||200));if(N[z]=Math.round(y.from+(y.to-y.from)*i),i===1){if(r.delete(z),!y.to&&B1.has(z))B1.get(z).visible=!1;y.done?.()}}if(G.needsUpdate=!0,s(),Y.damage)Y.damage(N1);else Y();if(r.size)V1=requestAnimationFrame(S1)}function i1(O,z,y=0){if(H1.has(O))return;let i=z?255:0;if(r.get(O)?.to===i||!r.has(O)&&N[O]===i)return;if(y&&!i){if(r.delete(O),N[O]=0,G.needsUpdate=!0,s(),y>1)Y();return}if(r.set(O,{from:N[O],to:i,start:performance.now(),duration:200}),s(),!V1)V1=requestAnimationFrame(S1)}function s1(){s();for(let O of u){let z=B1.get(O);if(z)z.visible=!C1.showing(O);let y=z||C1.showing(O)?255:0;i1(O,y!==0)}Y()}let C1=x6(X,E,(O)=>l(O,z1),(O)=>{O.userData.gone=!0,$.remove(O),O.geometry.dispose()},s1);function p1(O){let z=B1.get(O);if(!z)return;z.userData.gone=!0,$.remove(z),z.geometry.dispose();for(let y of z.children)y.geometry.dispose();B1.delete(O),N[O]=0,G.needsUpdate=!0}let L1=(O)=>u2().midModels&&X[O].mid||0,J2=(O)=>L1(O)||X[O].detail;function L2(){if(!V()||!F||K)return;while(K2.size<p2){let O=(i)=>!B1.has(i)&&!V2.has(i)&&!K2.has(i),z=k1.find(O)??O2.find(O);if(z===void 0)return;K2.add(z);let y=X[z];_2.postMessage({key:z,url:W+"models/"+y.file+(L1(z)?".mid.bin.gz?v="+I.midRevision:".bin.gz"+E),roofs:!0,glazing:!0,groups:[[{index:z,origin:y.origin,offset:0,count:J2(z),retint:y.retint}]]})}}function A2(O){if(K||F)return;if(++g1>=3){console.error(W+"campus.bin.gz",O),M();return}J.full=null,console.warn("Retrying overview",W,O),setTimeout(()=>{if(K)return;J.reload().then((z)=>{e={...e,compressed:z},_2.postMessage(e)},(z)=>{console.error(W+"campus.bin.gz",z),M()})},D0(g1))}function E2(){if(J.worker?.failed)J.worker.terminate();_2=J.worker&&!J.worker.failed?J.worker:new Worker(Y7),J.worker=null,_2.onmessage=F2,_2.onerror=(O)=>{if(O.preventDefault?.(),_2.terminate(),K)return;if(++w2>=3){console.error("Geometry worker",W,O.message),M();return}setTimeout(()=>{if(K)return;if(E2(),K2.clear(),!F&&e)_2.postMessage(e);else L2();if(S2&&!U2)D3.then(y2)},D0(w2))}}let w2=0;function F2({data:O}){if(K)return;if(O.error){if(O.key==="base"){A2(O.error);return}if(O.key==="full"){T2(O.error);return}let z=O.key,y=(r2.get(z)||0)+1;if(r2.set(z,y),V2.add(z),K2.delete(z),y<3)setTimeout(()=>{V2.delete(z),L2()},y*1200);L2();return}if(O.batch){if(O.key==="base")$.remove(X2),m1.dispose();if(O.key==="full"){E8(O);return}if(O.key==="base"&&O.counts)b2((z)=>O.counts[z]);if(O.key==="base"&&O.ranges)N2(O.batch,O.ranges,O.boxes);else if(O.key==="base"){let z=l(O.batch,J1);P1.push(z)}else if(k1.includes(O.key)||O2.includes(O.key)){let z=k1.includes(O.key),y=l(O.batch,z1);if(B1.set(O.key,y),y.visible=z&&!C1.showing(O.key),z)i1(O.key,!0);let i=u6(X[O.key],O.key,W);if(i){let O1=new R1.Mesh(i,z1);O1.renderOrder=e8,y.add(O1)}s()}Y()}if(O.done){if(O.key==="full")return;if(O.key==="base"){if(!F)F=!0,U(),W2();if(J.full&&!S2)S2=!0,D3.then(y2)}else K2.delete(O.key);L2()}}let S2=!1,U2=!1,t2=0;function y2(){if(K)return;J.full().then((O)=>{if(!K)_2.postMessage({key:"full",compressed:O,groups:[...D1.values()],merged:!0})},T2)}function T2(O){if(K)return;if(++t2<3)setTimeout(y2,D0(t2));else console.warn("Full overview",W,O?.message||O)}function E8({batch:O,ranges:z,boxes:y}){if(K||!O||U2)return;U2=!0;for(let i of P1)$.remove(i),i.geometry.dispose();if(P1.length=0,d)$.remove(d),d.geometry.dispose(),d=null;l1.clear(),v.clear(),b2(),N2(O,z,y),d.visible=f1;for(let i of P1)i.visible=!f1;s(),Y()}E2(),J.geometry.then(({blob:O,error:z})=>{if(z){console.error("Overview geometry",W,z),M();return}e={key:"base",compressed:O,groups:[...D1.values()],merged:!0},_2.postMessage(e)});let j2=Q2.reduce((O,z)=>O.union(z),new R1.Box3),s2=null;function Z8(){return s2??=J.appearance().then((O)=>{if(!O||K)return;if(f){for(let z of O.atlas.textures)z.dispose();return}I1(O.atlas),f=O.full,Y()}),s2}J.geometry=null;let b8=!1;function Z1(){if(b8||!T1||K)return;b8=!0,queueMicrotask(()=>{if(b8=!1,!K)G1.update(...T1)})}let G1={inView(O){return O.updateMatrixWorld(),p.setFromProjectionMatrix(M1.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse)),p.intersectsBox(j2)},requestAppearance:Z8,surfaces(){return d?{position:d.geometry.getAttribute("position").array,owner:d.geometry.getAttribute("owner").array,models:X}:null},setWide(O){if(f1=O,!d||d.visible===O)return;d.visible=O;for(let z of P1)z.visible=!O},shadowPass(O){if(!d)return;if(f1){if(O)d.layers.enable(2);else d.layers.disable(2);return}d.visible=O;for(let z of P1)z.visible=!O;if(O)d.layers.enable(2);else d.layers.disable(2)},update(O,z,y,i){if(T1=[O,z,y,i],M1.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),p.setFromProjectionMatrix(M1),!s2&&p.intersectsBox(j2))$0.then(Z8);let O1=y/Math.max(1,z.clientHeight);if(F&&O1<1.5)_(p);if(Q1.copy(t1).project(O),t1.copy(O.position),Math.hypot(Q1.x,Q1.y)<2)Z2.set(-Q1.x,-Q1.y);else Z2.set(0,0);if(Z2.lengthSq()>0.000001)Z2.normalize();d1.makeScale(0.5555555555555556,0.5555555555555556,1),d1.elements[12]=-Z2.x*0.35,d1.elements[13]=-Z2.y*0.35,A1.setFromProjectionMatrix(d1.multiply(M1));let w1=[],h1=[];for(let $2=0;$2<X.length;$2++){let h2=X[$2];if(H1.has($2)||E1.has($2)||!A1.intersectsBox(Q2[$2]))continue;let C8=k2[$2]*z.clientHeight/y,K3=u.has($2),N8=h2.id===i;if(C8<(K3?58:62)&&!N8)continue;Q1.fromArray(h2.origin).project(O);let n8=Math.hypot(Q1.x,Q1.y);if(!p.intersectsBox(Q2[$2])){h1.push([C8/(1+0.8*n8)*(1+0.6*Math.max(0,(Q1.x*Z2.x+Q1.y*Z2.y)/Math.max(n8,0.001))),$2]);continue}w1.push([N8?1/0:C8,$2,K3])}w1.sort(($2,h2)=>h2[0]-$2[0]),h1.sort(($2,h2)=>h2[0]-$2[0]);let{triangleBudget:H2,nearModels:e1,textureSize:G2}=u2(),g2=G2>=1024;k1=[];let q2=0;if(Y2)w1.length=h1.length=0;for(let[,$2]of w1){if(k1.length&&(q2+J2($2)>H2||k1.length>=e1))continue;k1.push($2),q2+=J2($2)}O2=[];let z2=0;for(let[,$2]of h1){if(O2.length>=e1/2||z2+J2($2)>H2*0.5)break;O2.push($2),z2+=J2($2)}let m2=new Set(k1);if(u=m2,g2&&F&&!f&&Date.now()>=t)t=1/0,j3.then(()=>Z5(W,E,"","low")).then(($2)=>{if(K)return;I1($2),f=!0,Y()}).catch(()=>{t=Date.now()+30000});if(F&&!k)k=!0,j3.then(()=>{if(K)return;let $2=O6();if($2.albedo!=="materials-preview")w($2.albedo,"art/3d/"+$2.albedo+".webp",(h2)=>{g.palette.value=h2});if($2.normal)w($2.normal,"art/3d/"+$2.normal+".webp",(h2)=>{g.paletteNormal.value=h2,a(g.paletteDetail)})});if(F&&h&&!g.masonryReady.value&&!P)P=!0,j3.then(()=>K0("campus-masonry")).then(($2)=>{if(K)return;g.masonry.value=$2,a(g.masonryReady),Y()}).catch(()=>{}).finally(()=>{P=!1});let _8=null,$8=1/0;if(O1<0.125)for(let $2 of k1){if(!X[$2].parts)continue;Q1.fromArray(X[$2].origin).project(O);let h2=X[$2].id===i?0:Math.hypot(Q1.x,Q1.y)*(C1.showing($2)?0.8:1);if(h2<0.9&&h2<$8)$8=h2,_8=$2}C1.update(_8);let A8=performance.now(),D8=new Set(O2);for(let $2 of k1)b[$2]=A8;let o8=[...B1.keys()].filter(($2)=>!m2.has($2)&&!r.has($2)).sort(($2,h2)=>D8.has(h2)-D8.has($2)||b[h2]-b[$2]),y8=0,c2=H2*(Y8.tier==="low"?0.6:1);for(let $2 of o8)if((y8+=J2($2))>c2)p1($2);d1.makeScale(0.7407407407407407,0.7407407407407407,1),n1.setFromProjectionMatrix(d1.multiply(M1));for(let[$2,h2]of B1){let C8=m2.has($2)||p.intersectsBox(Q2[$2])?0:n1.intersectsBox(Q2[$2])?2:1;i1($2,m2.has($2),C8),h2.visible=(m2.has($2)||N[$2]>0)&&!C1.showing($2)}L2()},inspect(O){let z=X.findIndex((y)=>y.id===O);return{index:z,replaced:H1.has(z),mask:N[z],near:B1.has(z),nearVisible:B1.get(z)?.visible,parts:C1.showing(z),partMeshes:C1.meshes().length,desired:k1.includes(z),ahead:O2.includes(z),pending:[...K2]}},debugLevel(O){for(let[z,y]of B1)N[z]=O===null?u.has(z)?255:0:O,y.visible=N[z]>0&&!C1.showing(z);r.clear(),G.needsUpdate=!0,s(),Y()},streaming(){let O=(z)=>[...z].map((y)=>X[y].id);return{atlas:f?"full":g.faceReady.value>0?"preview":"none",desired:O(k1),ahead:O(O2),near:O(B1.keys()),pending:O(K2),failed:O(V2),triangles:k1.reduce((z,y)=>z+J2(y),0),inView:X.map((z,y)=>[z.id,A1.intersectsBox(Q2[y]),p.intersectsBox(Q2[y]),Math.round(k2[y]*T1[1].clientHeight/T1[2]),J2(y),N[y],H1.has(y),z.file,z.bounds.map((i)=>Math.round(i))]).filter((z)=>z[2]).map((z)=>z.join("|"))}},level(O){let z=X.findIndex((y)=>y.id===O);if(z<0||H1.has(z)||r.has(z)||C1.showing(z)||C1.requested()===z)return null;return N[z]===255&&B1.get(z)?.visible?"near":N[z]===0?"far":null},yieldTo(O){let z=X.findIndex((y)=>y.id===O);if(z<0||E1.has(z))return;E1.add(z),Z1()},replace(O,z,y=0){let i=X.findIndex((w1)=>w1.id===O);if(i<0)return!1;E1.delete(i);let O1=z&&y?G1.level(O):null;if(O1){if(H1.add(i),k1=k1.filter((w1)=>w1!==i),u.delete(i),O1==="far")p1(i);if(O1==="near")R(i,!0),r.set(i,{from:255,to:0,start:performance.now(),duration:y,done:()=>{if(H1.has(i))p1(i),N[i]=255,G.needsUpdate=!0,s()}});else r.set(i,{from:0,to:255,start:performance.now(),duration:y,done:()=>{if(H1.has(i))R(i,!0),s()}});if(s(),!V1)V1=requestAnimationFrame(S1);return Y(),Z1(),!0}if(z){if(H1.add(i),r.delete(i),k1=k1.filter((w1)=>w1!==i),u.delete(i),p1(i),N[i]=255,C1.showing(i)||C1.requested()===i)C1.update(null);R(i,!0)}else H1.delete(i),r.delete(i),N[i]=0,R(i,!1);return G.needsUpdate=!0,s(),Y(),Z1(),!0},clip(O,z,y){let i=X.findIndex((O1)=>O1.id===O);if(i<0)return!1;if($1=$1.filter((O1)=>O1.owner!==i||!z.includes(O1.box)),y)for(let O1 of z)$1.push({owner:i,box:O1});if($1.length>8)console.warn("Too many clip boxes",$1.length);return $1.slice(0,8).forEach((O1,w1)=>{g.clipLo.value[w1].fromArray(O1.box,0),g.clipHi.value[w1].fromArray(O1.box,3),g.clipOwner.value[w1]=O1.owner}),g.clipCount.value=Math.min(8,$1.length),x(i),s(),Y(),!0},pick(O){let z=O.intersectObjects([...B1.values()].filter((y)=>y.visible).concat(C1.meshes(),P1),!1);for(let y of z){let i=y.object.geometry.getAttribute("owner").getX(y.face.a);if((y.object===d||P1.includes(y.object))&&N[i])continue;return{id:X[i].id,distance:y.distance}}}};return G1}var H7="art/3d/landmarks-far.bin.gz",K7=($)=>$+3&-4;function o4($){let J=new Uint8Array($),Y=new DataView($);if(J.length<12||String.fromCharCode(...J.subarray(0,8))!=="PKULMK01")throw Error("Not a landmark file");let U=Y.getUint32(8,!0),{landmarks:M}=JSON.parse(new TextDecoder().decode(J.subarray(12,12+U))),Q=12+K7(U),W=(D,I)=>{let E=new D($,Q,I);return Q+=K7(E.byteLength),E},V=new Map;for(let{id:D,key:I,box:E,step:X,vertices:_,triangles:N}of M){let G=W(Uint16Array,3*_),S=W(Uint32Array,3*N),q=W(Uint8Array,12*N),A=new Float32Array(3*_);for(let C=0;C<3;C++)for(let T=0,P=0;T<_;T++)P=P+G[C*_+T]&65535,A[T*3+C]=E[C]+P*X;let H=new Float32Array(9*N),B=new Uint8Array(12*N);for(let C=0,T=0;C<3*N;C++){let P=T-S[C];if(P>=T)T=P+1;H[C*3]=A[P*3],H[C*3+1]=A[P*3+1],H[C*3+2]=A[P*3+2]}for(let C=0;C<4;C++)for(let T=0;T<N;T++){let P=q[C*N+T],k=T*12+C;B[k]=P,B[k+4]=P+q[(4+C)*N+T],B[k+8]=P+q[(8+C)*N+T]}V.set(D,{key:I,pos:H,paint:B,box:E})}return V}async function Y5($){return o4(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}var I0={revision:"e0428e6077321f54"};function V7($,J,Y,U,M){let Q=Math.ceil(2*U/1.5),W=J-U,V=Y-U,D=new Float32Array(Q*Q).fill(-1e4),I=new Float32Array(Q*Q).fill(-1e4),E=new Float32Array(Q*Q).fill(1e4),X=(N,G)=>[Math.floor((N-W)/1.5),Math.floor((G-V)/1.5)],_=(N,G,S,q,A,H)=>{let[B,C]=X(N,G),[T,P]=X(S,q);for(let k=Math.max(0,C);k<=Math.min(Q-1,P);k++)for(let h=Math.max(0,B);h<=Math.min(Q-1,T);h++){if(H&&!H(W+(h+0.5)*1.5,V+(k+0.5)*1.5))continue;let g=k*Q+h;if(A>D[g])D[g]=A}};for(let{position:N,owner:G,models:S}of $.meshes){let q=new Uint8Array(S.length);S.forEach((A,H)=>{if(M.has(A.id))q[H]=1});for(let A=0;A+8<N.length;A+=9){let H=N[A],B=N[A+2],C=N[A+3],T=N[A+5],P=N[A+6],k=N[A+8],h=Math.min(H,C,P),g=Math.max(H,C,P),n=Math.min(B,T,k),W1=Math.max(B,T,k);if(g<W||h>W+Q*1.5||W1<V||n>V+Q*1.5)continue;if(q[G[A/3]])continue;let X1=(C-H)*(k-B)-(P-H)*(T-B);if(Math.abs(X1)<0.0001)continue;let c=Math.max(N[A+1],N[A+4],N[A+7]);if(g-h<1.5&&W1-n<1.5){_(h,n,g,W1,c);continue}let w=Math.sign(X1);_(h,n,g,W1,c,(f,t)=>w*((C-H)*(t-B)-(f-H)*(T-B))>=-0.6&&w*((P-C)*(t-T)-(f-C)*(k-T))>=-0.6&&w*((H-P)*(t-k)-(f-P)*(B-k))>=-0.6)}}for(let{id:N,bounds:G}of $.boxes||[]){if(M.has(N))continue;let S=(G[3]-G[0])*0.08,q=(G[5]-G[2])*0.08;_(G[0]+S,G[2]+q,G[3]-S,G[5]-q,G[4])}for(let[N,G,S,q,A]of $.trees||[]){if(Math.abs(N-J)>U+A||Math.abs(G-Y)>U+A)continue;let[H,B]=X(N-A,G-A),[C,T]=X(N+A,G+A);for(let P=Math.max(0,B);P<=Math.min(Q-1,T);P++)for(let k=Math.max(0,H);k<=Math.min(Q-1,C);k++){let h=W+(k+0.5)*1.5-N,g=V+(P+0.5)*1.5-G;if(h*h+g*g>A*A)continue;let n=P*Q+k;I[n]=Math.max(I[n],S),E[n]=Math.min(E[n],q)}}return{n:Q,x0:W,z0:V,solid:D,crown:I,crownLow:E}}function b3($,J,Y,U,M=!0,Q=null){let W=Math.PI/180,V=Math.cos(U*W),D=[Math.sin(Y*W)*V,Math.sin(U*W),Math.cos(Y*W)*V],[I,E,X,_,N,G]=J,S=Math.max(1,N-E),q=[],A=(X1,c,w,f,t,a)=>{let I1=X1*D[0]+c*D[2];if(I1<0.12)return;for(let U1=0;U1<5;U1++)for(let[J1,z1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let m=(U1+0.5)/5,K1=Math.min(1.5,S*0.3);q.push([w+(t-w)*m+X1*0.6,E+K1+(S-K1)*J1*0.9,f+(a-f)*m+c*0.6,I1*z1])}};A(0,1,I,G,_,G),A(0,-1,I,X,_,X),A(1,0,_,X,_,G),A(-1,0,I,X,I,G);for(let X1=0;X1<3;X1++)for(let c=0;c<3;c++)q.push([I+(_-I)*(X1+0.5)/3,N+0.3,X+(G-X)*(c+0.5)/3,0.35]);if(Q)for(let X1 of[-3,0,3])for(let c of[1.2,3.5,Math.min(S,8)]){let w=Q[0]+D[2]*X1+D[0]*0.8,f=Q[1]-D[0]*X1+D[2]*0.8;q.push([w,E+c,f,3])}let{n:H,x0:B,z0:C,solid:T,crown:P,crownLow:k}=$,h=-1e4;for(let X1=0;X1<T.length;X1++){if(T[X1]>h)h=T[X1];if(P[X1]>h)h=P[X1]}let g=1.0499999999999998/Math.max(0.2,Math.hypot(D[0],D[2])),n=0,W1=0;for(let[X1,c,w,f]of q){let t=0;for(let a=g;;a+=g){let I1=X1+D[0]*a,U1=c+D[1]*a,J1=w+D[2]*a;if(U1>h)break;let z1=Math.floor((I1-B)/1.5),m=Math.floor((J1-C)/1.5);if(z1<0||m<0||z1>=H||m>=H)break;let K1=m*H+z1;if(U1<T[K1]+2){t=1;break}if(M&&U1<P[K1]&&U1>k[K1]){if(t+=0.3,t>=1){t=1;break}}}n+=t*f,W1+=f}return W1?n/W1:0}var _0=35,O0=20,K5=14,H5=24;function N7($,J,Y,U,{turn:M=!0,maxPitch:Q=_0,turnLimit:W=45,trees:V=!0,entrance:D=null}={}){let I=M?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((_)=>Math.abs(_)<=W):[0],E=[U];for(let _=Math.ceil((U+1)/5)*5;_<=Q;_+=5)E.push(_);let X={azimuth:Y,pitch:U,hidden:b3($,J,Y,U,V,D),cost:0};if(X.cost=X.hidden,X.hidden<0.08)return X;for(let _ of I)for(let N of E){if(!_&&N===U)continue;let G=b3($,J,Y+_,N,V,D),S=G+0.0045*Math.abs(_)+0.006*(N-U);if(S<X.cost)X={azimuth:Y+_,pitch:N,hidden:G,cost:S}}return X}function W7($,J,Y,{entrance:U=null,aspect:M=1,free:Q=1,shift:W=0,low:V=0.22,extent:D=0,least:I=22,wall:E=0,roof:X=1,over:_=X}={}){let N=J*Math.PI/180,G=Y*Math.PI/180,S=Math.sin(N),q=Math.cos(N),A=Math.cos(N),H=-Math.sin(N),B=($[0]+$[3])/2,C=($[2]+$[5])/2,T=($[3]-$[0])/2,P=($[5]-$[2])/2,k=B,h=C;if(U)[k,h]=U;else if(Math.max(T,P)>10.5){let _1=0.92*Math.min(Math.abs(S)>0.001?T/Math.abs(S):1e9,Math.abs(q)>0.001?P/Math.abs(q):1e9);k=B+S*_1,h=C+q*_1}let g=0,n=0,W1=0;for(let _1 of[$[0],$[3]])for(let c1 of[$[2],$[5]])for(let W2 of[$[1],$[4]]){let r1=_1-k,s=c1-h,M2=r1*A+s*H;g=Math.min(g,M2),n=Math.max(n,M2),W1=Math.max(W1,-(r1*S+s*q)*Math.sin(G)+(W2-$[1])*Math.cos(G))}let c=1.08*Math.min(n-g,U?90:1e9)/Math.max(M,0.8),w=W1/((0.47+V)*Q),f=D||Math.max(I,c,Math.min(w,1.5*Math.max(c,40)*Math.max(1,0.75/Q))),t=(E||$[4]-$[1])*Math.cos(G),a=Math.max(0,W1-t),I1=W-V*Q,U1=(_1)=>Math.max(0,(0.5-I1)*_1-t)/_1,z1=[((_1)=>Math.min(a/_1,U1(_1)))(f),U1(f)];if(z1[0]>_){if(f=Math.max(I,Math.min(f,t/Math.max(0.05,0.5-I1-X))),U1(f)>X)I1=Math.min(W+0.08,0.5-X-t/f)}let m=f*M,K1=Math.max(-m/6,Math.min(m/6,(g+n)/2)),x1=-I1*f/Math.max(0.2,Math.sin(G));return{target:[k-S*x1+A*K1,$[1],h-q*x1+H*K1],extent:f,entrance:[k,h],width:n-g,roof:[...z1,U1(f)]}}import*as a2 from"three";function M7([$,J,Y,U,M,Q],W){let V=-U,D=Y,I=W($,J),E=M/2,X=Math.max(2,Math.round(M/3.6)),_=[];for(let N=0;N<=X;N++){let G=-E+0.15+(M-0.3)*N/X;for(let S of[-1,1]){let q=S*(Q/2-0.25),A=$+Y*G+V*q,H=J+U*G+D*q;_.push([A,Math.min(I,W(A,H)-0.03),H,G,q])}}return _}var B7={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},y3=48,M3=0.9,F0=1.12,i4=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],U7=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],s4=[0.25,0.2,0.06,0.24,0.28,0.1],V5={...j1,bikeExtras:{value:1},bikeScale:{value:0.05}},r4=`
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
}`,a4=`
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
}`;function t4(){let $=[],J=[],Y=[],U=[];function M(N,G,S,q,A,H,B){let C=[N,G,S,q];for(let T of[0,1,2,0,2,3])$.push(...C[T]),J.push(...A),U.push(H),Y.push(...B?B[T]:[0,0])}M([-M3,0,0],[M3,0,0],[M3,F0,0],[-M3,F0,0],[0,0,1],0,[[-M3,0],[M3,0],[M3,F0],[-M3,F0]]);let Q=0.31,W=1.01;M([Q-0.02,W,-0.28],[Q+0.02,W,-0.28],[Q+0.02,W,0.28],[Q-0.02,W,0.28],[0,1,0],1),M([Q+0.02,W-0.025,-0.28],[Q+0.02,W-0.025,0.28],[Q+0.02,W+0.005,0.28],[Q+0.02,W+0.005,-0.28],[1,0,0],1),M([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let V=0.47,D=0.79,I=0.8,E=0.99,X=0.17;M([V,I,-X],[D,I,-X],[D,E,-X],[V,E,-X],[0,0,-1],3),M([D,I,X],[V,I,X],[V,E,X],[D,E,X],[0,0,1],3),M([D,I,-X],[D,I,X],[D,E,X],[D,E,-X],[1,0,0],3),M([V,I,X],[V,I,-X],[V,E,-X],[V,E,X],[-1,0,0],3),M([V,I,-X],[V,I,X],[D,I,X],[D,I,-X],[0,1,0],3);let _=new a2.InstancedBufferGeometry;return _.setAttribute("position",new a2.Float32BufferAttribute($,3)),_.setAttribute("normal",new a2.Float32BufferAttribute(J,3)),_.setAttribute("uv",new a2.Float32BufferAttribute(Y,2)),_.setAttribute("part",new a2.Float32BufferAttribute(U,1)),_}function e4($,J){let Y=[],U=[],M=[],Q=[0.3,0.72,0.74],W=[0.17,0.55,0.47];for(let[D,I,E,X,_,N]of $){let G=-X,S=E,q=J(D,I),B=(X1,c,w)=>[D+E*X1+G*c,q+w,I+X*X1+S*c],C=(X1)=>2.3+0.55*Math.cos(Math.PI*X1/N),T=(X1,c,w,f)=>{let t=[c[0]-X1[0],c[1]-X1[1],c[2]-X1[2]],a=[w[0]-X1[0],w[1]-X1[1],w[2]-X1[2]],I1=[t[1]*a[2]-t[2]*a[1],t[2]*a[0]-t[0]*a[2],t[0]*a[1]-t[1]*a[0]],U1=Math.hypot(...I1)||1;if(I1[1]<0)I1.forEach((J1,z1)=>I1[z1]=-I1[z1]);for(let J1 of[X1,c,w])Y.push(...J1),U.push(...f),M.push(I1[0]/U1,I1[1]/U1,I1[2]/U1)},P=(X1,c,w,f,t)=>{T(X1,c,w,t),T(X1,w,f,t)},k=_/2,h=6,g=[...Array(7)].map((X1,c)=>-N/2+N*c/6);for(let X1=0;X1<6;X1++){let[c,w]=[g[X1],g[X1+1]];P(B(-k,c,C(c)),B(k,c,C(c)),B(k,w,C(w)),B(-k,w,C(w)),Q)}let n=Math.max(2,Math.round(_/3.6)),W1=M7([D,I,E,X,_,N],J);for(let X1=0;X1<=n;X1++){let c=-k+0.15+(_-0.3)*X1/n;for(let w of[0,1]){let[,f,,,t]=W1[2*X1+w],a=f-q;P(B(c-0.045,t,a),B(c+0.045,t,a),B(c+0.045,t,C(t)),B(c-0.045,t,C(t)),W),P(B(c,t-0.045,a),B(c,t+0.045,a),B(c,t+0.045,C(t)),B(c,t-0.045,C(t)),W)}for(let w=0;w<6;w++){let[f,t]=[g[w],g[w+1]];P(B(c-0.04,f,C(f)-0.12),B(c+0.04,f,C(f)-0.12),B(c+0.04,t,C(t)-0.12),B(c-0.04,t,C(t)-0.12),W)}}for(let X1 of[-1,1]){let c=X1*(N/2-0.25);P(B(-k,c,C(c)-0.2),B(k,c,C(c)-0.2),B(k,c,C(c)-0.02),B(-k,c,C(c)-0.02),W)}}let V=new a2.BufferGeometry;return V.setAttribute("position",new a2.Float32BufferAttribute(Y,3)),V.setAttribute("color",new a2.Float32BufferAttribute(U,3)),V.setAttribute("normal",new a2.Float32BufferAttribute(M,3)),V.computeBoundingSphere(),V}var $9=()=>new a2.ShaderMaterial({uniforms:j1,vertexColors:!0,side:a2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${K8}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function L0($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function G7($,J,Y,U){let M=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",Q=new a2.Group;Q.name="street-life",$.add(Q);let W=null,V=!1,D=null,I=null,E=null,X=null,_=!1,N=null,G="",S=()=>M?null:B7[Y8.tier];function q(){if(V||W||!S())return;V=!0,fetch("art/environment/street-life.json").then((T)=>{if(!T.ok)throw Error("street-life");return T.json()}).then((T)=>{if(W=T,A(),N)C(...N)}).catch((T)=>{V=!1,console.warn("Street life",T)})}function A(){let T=[],P=[],k=[],h=[],g=[];for(let[w,f,t,a,I1,U1,J1,z1,m]of W.rows){let K1=s4[U1]??0.25;for(let x1=0;x1<I1;x1++){let _1=L0(z1*31.7+x1*7.13+w*0.01);if(_1>J1)continue;let c1=L0(_1*91.3+x1),W2=L0(c1*57.1+z1),r1=w+t*x1*W.pitch+(W2-0.5)*0.08,s=f+a*x1*W.pitch,M2=m+(c1-0.5)*0.32+(W2<0.08?Math.PI:0),P2=(c1-0.5)*0.24,y1=r1+Math.cos(m)*P2,m1=s+Math.sin(m)*P2;T.push(y1),P.push(m1),k.push(Y(y1,m1)),h.push(M2);let X2=L0(z1*3.1+Math.floor(x1/6)*17.7),_2=X2<K1,e=_2?i4[Math.floor(X2/K1*3)%3]:U7[Math.floor(c1*U7.length*0.999)];g.push(Math.round(e[0]*255),Math.round(e[1]*255),Math.round(e[2]*255),_2||c1>0.62?255:0)}}D={px:Float32Array.from(T),pz:Float32Array.from(P),py:Float32Array.from(k),yaw:Float32Array.from(h),colour:Uint8Array.from(g),count:T.length},I=new Map;for(let w=0;w<D.count;w++){let f=Math.floor(D.px[w]/y3)+","+Math.floor(D.pz[w]/y3);if(!I.has(f))I.set(f,[]);I.get(f).push(w)}let n=t4(),W1=B7.high.count,X1=new a2.InstancedBufferAttribute(new Float32Array(W1*4),4),c=new a2.InstancedBufferAttribute(new Uint8Array(W1*4),4,!0);if(X1.setUsage(a2.DynamicDrawUsage),c.setUsage(a2.DynamicDrawUsage),n.setAttribute("iPose",X1),n.setAttribute("iColor",c),n.instanceCount=0,E=new a2.Mesh(n,new a2.ShaderMaterial({uniforms:V5,vertexShader:r4,fragmentShader:a4,side:a2.DoubleSide})),E.frustumCulled=!1,E.visible=!1,Q.add(E),W.sheds.length)X=new a2.Mesh(e4(W.sheds,Y),$9()),X.layers.enable(2),Q.add(X);B()}function H(T){if(!W||_===T)return;_=T;for(let P of W.hide)for(let k of J)if(k.architecture?.replace(P,T))break}function B(){let T=S();if(X)X.visible=!!T;if(H(!!T),!T&&E)E.visible=!1;G="",U()}function C(T,P){N=[T.clone(),P];let k=S();if(!k){if(E?.visible)E.visible=!1,U();return}if(!W){q();return}let h=P/Math.max(320,innerHeight);if(V5.bikeScale.value=h,P>k.span||h>0.12){if(E.visible)E.visible=!1,U();return}V5.bikeExtras.value=k.extras&&P<260?1:0;let g=P*1.35+20,n=g*0.2,W1=[Math.round(T.x/n),Math.round(T.z/n),Math.round(Math.log2(P)*4),k.count].join("/");if(W1===G){if(!E.visible)E.visible=!0,U();return}G=W1;let X1=[],c=Math.floor((T.x-g)/y3),w=Math.floor((T.x+g)/y3),f=Math.floor((T.z-g)/y3),t=Math.floor((T.z+g)/y3);for(let z1=c;z1<=w;z1++)for(let m=f;m<=t;m++){let K1=I.get(z1+","+m);if(!K1)continue;for(let x1 of K1){let _1=Math.hypot(D.px[x1]-T.x,D.pz[x1]-T.z);if(_1<g)X1.push(_1,x1)}}let a=[];for(let z1=0;z1<X1.length;z1+=2)a.push(z1);if(a.length>k.count)a=a.sort((z1,m)=>X1[z1]-X1[m]).slice(0,k.count);let I1=E.geometry,U1=I1.attributes.iPose,J1=I1.attributes.iColor;a.forEach((z1,m)=>{let K1=X1[z1+1];U1.array.set([D.px[K1],D.py[K1],D.pz[K1],D.yaw[K1]],m*4),J1.array.set(D.colour.subarray(K1*4,K1*4+4),m*4)}),I1.instanceCount=a.length,U1.clearUpdateRanges(),J1.clearUpdateRanges(),U1.addUpdateRange(0,a.length*4),J1.addUpdateRange(0,a.length*4),U1.needsUpdate=J1.needsUpdate=!0,E.visible=a.length>0,U()}return I8(()=>{if(W)B();else q();if(N)C(...N)}),q(),{group:Q,update:C,stats:()=>({loaded:!!W,bikes:D?.count||0,shown:E?.visible?E.geometry.instanceCount:0,sheds:W?.sheds.length||0})}}var tJ=L7();async function eJ($,J,Y,U){let M=()=>$.isConnected,Q=(Z)=>$.querySelector("#"+Z),W=Q("orbit-status"),V=Q("view"),D=Q("view")?.querySelector(".sky-wash"),I=Q("orbit-canvas"),E=Q("place"),X=I2.MathUtils.clamp,_=I2.MathUtils.degToRad,N=I2.MathUtils.radToDeg,G={clientWidth:0,clientHeight:0};function S(){G.clientWidth=V.clientWidth,G.clientHeight=V.clientHeight}S();let q=new URLSearchParams(location.search).get("pixel")==="1",A=window.CAMPUS,H=new Map([...window.PKU_BUILDINGS,...A.landscapes,...A.places].map((Z)=>[Z.id,Z])),B=new I2.Raycaster,C=new I2.Vector2,T,P=()=>sessionStorage;function k(){let Z=document.createElement("canvas").getContext("webgl2");return Z?.getExtension("WEBGL_lose_context")?.loseContext(),Boolean(Z)}function h(Z){Y?.(!1,Z)}let g=(Z)=>j8(Z,{tries:2,onRetry:(j,o)=>console.warn("Retrying map data",o,j?.message||j)}),n=n2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:F8}),W1=[X5("art/3d/",n),g(()=>h0()),n2("data/heritage-trees.json",{fetcher:F8}),n2("data/map-names.json",{fetcher:F8}),g(()=>h0("art/tsinghua/")),X5("art/tsinghua/",z3("catalog")),z3("places"),n2("art/environment/scene.json?v=20261224r",{fetcher:F8}),n2("art/environment/water-tiles.json",{fetcher:F8}),g(()=>T6())],X1=0,[c,w,f,t,a,I1,U1,J1,z1,m]=await Promise.all(W1.map((Z)=>Z.then((j)=>{return U?.(30+Math.round(36*++X1/W1.length),"正在载入地形与道路"),j}))),K1=Promise.all([c.geometry,I1.geometry]),x1="cloud-campus:landmark-looks",_1=H7+"?v="+I0.revision;async function c1(){if(/(?:^|[#&?])looks=live\b/.test(location.hash))return null;let Z=!1;try{Z=localStorage.getItem(x1)===I0.revision}catch{}if(Z)try{let o=await fetch(_1,{cache:"only-if-cached",mode:"same-origin"});if(o.ok)return await Y5(await o.blob())}catch{}await K1;let j=await Y5(await n2(_1,{read:"blob",tries:3}));try{localStorage.setItem(x1,I0.revision)}catch{}return j}let W2=c1().catch((Z)=>{return console.warn("Landmark looks",Z),null}),r1=1200;K1.then(()=>Promise.race([W2,new Promise((Z)=>setTimeout(Z,r1))])).then(a5);let s=c.catalog,M2=I1.catalog,P2=(Z,j)=>Z>=w.info.bounds[0]&&j>=w.info.bounds[1]&&Z<=w.info.bounds[2]&&j<=w.info.bounds[3],y1={...w,info:{...w.info,labels:[...w.info.labels,...a.info.labels]},height:(Z,j)=>P2(Z,j)?w.height(Z,j):a.height(Z,j),set:(Z,j)=>{w.set(Z,j),a.set(Z,j)}},m1=new Set(M2.models.filter((Z)=>Z.outside).map((Z)=>Z.id));for(let Z of U1)if(!H.has(Z.id)&&!m1.has(Z.id))H.set(Z.id,{...Z,campus:"thu"});for(let Z of t){let j=H.get(Z.id);H.set(Z.id,{...j,...Z,name:Z.guide?Z.name:j?.name||Z.name,aliases:[...new Set([...Z.aliases||[],Z.name,j?.name].filter(Boolean))]})}q7(H),H.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let X2={...T7,...C7(s)};s.models=s.models.filter((Z)=>!X2[Z.id]);for(let Z of Object.keys(X2))H.delete(Z);for(let[Z,j]of[[s,w],[M2,a]])for(let o of Z.models){let F1=q5(o,j);o.origin[1]+=F1,o.bounds[1]+=F1,o.bounds[4]+=F1}try{T=await j8(()=>new I2.WebGLRenderer({canvas:I,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Z){throw N5({store:P,probe:k,reload:()=>location.reload(),card(){},stopped:()=>!M()}),Object.assign(Error("WebGL initialization failed",{cause:Z}),{code:"graphics"})}_7(T.getContext());let _2=F7(P);if(Y8.source!=="override"&&Q3.indexOf(_2?.tier)>=0&&Q3.indexOf(_2.tier)<Q3.indexOf(Y8.tier))s3(_2.tier,"recovery");let e=q&&new URLSearchParams(location.search).get("bake")==="1";if(e)for(let Z of Q3)Object.assign(u2(Z),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(e)s3("high","override");if(e)j1.envAlong.value=0;T.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let g1=new I2.WebGLRenderTarget(1,1);e5((Z)=>{let j=T.getRenderTarget();T.setRenderTarget(g1);try{return T.compileAsync(Z,B1,P1)}finally{T.setRenderTarget(j)}});let P1=new I2.Scene;P1.background=new I2.Color(15197654);let B1=new I2.OrthographicCamera(-100,100,100,-100,0.1,1e4),D1=new l0(B1,I);function Q1(Z){D1.mouseButtons.LEFT=Z?I2.MOUSE.ROTATE:I2.MOUSE.PAN,D1.mouseButtons.RIGHT=I2.MOUSE.ROTATE,Q("pan-mode").setAttribute("aria-pressed",String(!Z)),Q("rotate-mode").setAttribute("aria-pressed",String(Z));let j=q?"拖动平移":Z?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",o=q?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";V.setAttribute("aria-label",(q?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?o:j+"。滚轮缩放。")),$.querySelector(".hint").textContent=j+"　/　滚轮缩放　/　点击建筑定位"}Q("pan-mode").onclick=()=>Q1(!1),Q("rotate-mode").onclick=()=>Q1(!0),Q1(!1),D1.minPolarAngle=_(25),D1.maxPolarAngle=_(70),D1.screenSpacePanning=!1,D1.enableDamping=!1,D1.rotateSpeed=0.65,D1.zoomSpeed=1.05,D1.zoomToCursor=!0;let M1=new Map([...s.models,...M2.models].map((Z)=>[Z.id,Z]));for(let Z of H.values()){let j=Z.members?.map((o)=>M1.get(o)).filter(Boolean);if(j?.length)Z.bounds=[0,1,2].map((o)=>Math.min(...j.map((F1)=>F1.bounds[o]))).concat([3,4,5].map((o)=>Math.max(...j.map((F1)=>F1.bounds[o]))))}for(let Z of s.models)if(!H.has(Z.id))H.set(Z.id,{id:Z.id,name:P7,district:"建筑",unlisted:!0});let p=new Intl.Collator("zh-CN",{numeric:!0}),A1=new Set(A.places.map((Z)=>Z.id)),n1=new Map;for(let Z of[...H.values()].filter((j)=>!j.unlisted).sort((j,o)=>p.compare(j.name,o.name))){let j=A1.has(Z.id)?"校园地标":Z.district||"建筑";if(!n1.has(j)){let o=document.createElement("optgroup");o.label=j,n1.set(j,o)}n1.get(j).append(new Option(Z.name,Z.id))}if(n1.has("校园地标"))E.append(n1.get("校园地标"));for(let[Z,j]of n1)if(Z!=="校园地标")E.append(j);let d1=!1,t1=null,Z2=0,Q2=0,k2,r2,p2="",Y2=!1,K2,k1,O2,V2,K,F,b=Q("place-card"),H1=(Z,j)=>[39.992-j/111034.48,116.304+Z/85403.82];function $1(Z){let j=H.get(Z),o=M1.get(Z);if(o)return[o.origin[0],o.origin[2]];if(j?.bounds)return[(j.bounds[0]+j.bounds[3])/2,(j.bounds[2]+j.bounds[5])/2];if(j?.point)return j.point;let F1=x.anchor(j);return[F1.x,F1.z]}function E1(Z){let j=H.get(Z);if(!j){b.hidden=!0;return}let o=j.campus==="thu"||(j.district||"").startsWith("清华")?"清华大学":"北京大学",F1=A1.has(j.id)?"校园地标":j.district||"建筑";Q("place-kicker").textContent=F1.includes("清华")||F1.includes("北大")||F1==="校园地标"?F1+" · "+o:o+" · "+F1,Q("place-name").textContent=j.name;let v1=A7(j,S7(j.name,j.aliases)),u1=Q("place-note");u1.textContent=v1,u1.hidden=!v1;let[b1,d2]=H1(...$1(Z));b.dataset.coords=b1.toFixed(5)+", "+d2.toFixed(5);let l2=Q("place-copy");l2.lastChild.textContent="复制坐标",l2.title=b.dataset.coords,b.hidden=!1}function l(Z){if(E.value=Z,E.selectedIndex<0)E.value=""}function d(Z){if(Z===p2&&b.hidden===!Z)return;if(p2=Z,l(Z),E1(Z),Z&&!H.get(Z)?.unlisted)N2(Z)}function f1(){try{let Z=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(Z)?Z.filter((j)=>typeof j==="string"):[]}catch{return[]}}function N2(Z){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([Z,...f1().filter((j)=>j!==Z)].slice(0,5)))}catch{}}Q("place-close").onclick=()=>{d(""),O(),T2(),clearTimeout(r2),r2=setTimeout(G1,100)},Q("place-locate").onclick=()=>{if(p2)m2(p2)},Q("place-sun").onclick=()=>{let Z=Q("env-button");if(Z.getAttribute("aria-expanded")!=="true")Z.click()},Q("place-copy").onclick=async()=>{let Z=Q("place-copy"),j=Z.lastChild;try{await navigator.clipboard.writeText(b.dataset.coords),j.textContent="已复制"}catch{j.textContent=b.dataset.coords}clearTimeout(Z._reset),Z._reset=setTimeout(()=>{j.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(b.hidden?0:b.offsetHeight)+"px")}).observe(b);let l1=new I2.Group;P1.add(l1);let q1=f5(T),b2=b5(T.getContext()),L=J5(P1,[...w.info.trees,...a.info.trees,...J1.extraTrees||[],...J1.streetTrees||[],...J1.avenueTrees||[]],T2,y1.height,J1.forms,()=>R.invalidate(),Y8.tier==="low"?new Set(J1.streetTrees||[]):new Set,J1.hedges||[]),R=U6(P1,T,L,J1,y1.height,T2,()=>{clearTimeout(r2),r2=setTimeout(G1,180)},Q,M),v={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Z)=>V2?.top(Z)},x=R6(H,M1,A1,y1,m2,Q("pins"),I,[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")]),u=()=>200/B1.zoom,V1=w5(T,z1,T2),T1=()=>[...Q("map-layers").querySelectorAll("select,input[type=checkbox]")].sort((Z,j)=>(Z.type==="checkbox")-(j.type==="checkbox")),r=()=>T1().map((Z)=>Z.type==="checkbox"?Z.checked:Z.value);function N1(Z){T1().forEach((j,o)=>{let F1=Z?.[o];if(j.type==="checkbox"){if(typeof F1==="boolean"&&j.checked!==F1)j.checked=F1,j.dispatchEvent(new Event("change",{bubbles:!0}))}else if(typeof F1==="string"&&j.value!==F1)[...j.parentElement.querySelectorAll("[data-value]")].find((v1)=>v1.dataset.value===F1)?.click()})}let S1=!1;async function i1(){if(S1)return;S1=!0,G1(),await N5({store:P,state:{tier:Y8.tier,layers:r(),cut:t1},probe:k,reload:()=>location.reload(),card:()=>h("graphics"),stopped:()=>!s1.lost||!M()||document.hidden}),S1=!1}let s1=O7({watching:()=>M()&&!document.hidden,onLost(){if(delete I.dataset.ready,cancelAnimationFrame(Z2),Z2=0,V1.stop(),Y8.source!=="override"){let Z=Q3.indexOf(Y8.tier);if(Z>0)s3(Q3[Z-1],"recovery")}h("context")},onRestored(){delete I.dataset.ready,S2.clear(),J2=null,q1.invalidate(),R.invalidate(),T2()},onGiveUp:i1});if(e)window.__bake={look:(Z,j,o)=>y(new I2.Vector3(Z,0,j),45,30,o),ready:()=>Y2&&Boolean(I.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:T,scene:P1,camera:B1,controls:D1,env:R,frames:q1,drawScene:(Z)=>C1(Z),render:()=>E8(),motion:(Z)=>{j2=Z}};for(let Z of["input","change"])$.addEventListener(Z,()=>q1.invalidate(),!0);function C1(Z){let j=u(),o=j>900,{farDetail:F1}=u2(),v1=o&&(F1===0||j>1500&&F1<2),u1=!v1?1:F1===0&&j>1500?4:2;w.merge(o,u1),a.merge(o,u1),L.coarse(v1),O2?.setWide(o),F?.setWide(o),K2?.setWide(o),k1?.setWide(o),R.focus(D1.target,B1);let b1=j>=350;if(b1)K2?.shadowPass(!0),k1?.shadowPass(!0);try{R.renderShadow(q1.damageDraw)}finally{if(b1)K2?.shadowPass(!1),k1?.shadowPass(!1)}T.render(P1,Z)}function p1(){if(Y2&&d1&&M()&&!Z2)Q2=performance.now(),Z2=requestAnimationFrame(E8)}let L1=0,J2=null,L2=null,A2=0,E2=0,w2=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],F2=new Uint8Array(4096),S2=new Map,U2=0;function t2(){let Z=T.getContext();if(!Z||T.getRenderTarget()||J2||typeof Z.fenceSync!=="function"||Z.isContextLost())return;if(G3()){if(!U2)U2=setTimeout(function u1(){if(U2=G3()?setTimeout(u1,1000):0,!U2)p1()},1000);return}if(L2!==Z)L2=Z,S2.clear();let j=I.getBoundingClientRect(),o=T.getPixelRatio(),F1=[];try{for(let u1 of w2){let b1=u1.getBoundingClientRect();if(!b1.width||b1.bottom<j.top||b1.top>j.bottom||b1.right<j.left||b1.left>j.right)continue;let d2=Math.min(32,Math.max(1,Math.round(b1.width*o))),l2=Math.min(32,Math.max(1,Math.round(b1.height*o))),v2=Math.round((b1.left-j.left+b1.width/2)*o-d2/2),x2=Math.round((j.bottom-b1.bottom+b1.height/2)*o-l2/2),C2=S2.get(u1);if(!C2)C2=Z.createBuffer(),S2.set(u1,C2),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,C2),Z.bufferData(Z.PIXEL_PACK_BUFFER,F2.byteLength,Z.STREAM_READ);else Z.bindBuffer(Z.PIXEL_PACK_BUFFER,C2);Z.readPixels(Math.max(0,v2),Math.max(0,x2),d2,l2,Z.RGBA,Z.UNSIGNED_BYTE,0),F1.push({surface:u1,buffer:C2,w:d2,h:l2})}}catch{return}finally{Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null)}if(!F1.length)return;let v1=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);Z.flush(),J2={gl:Z,sync:v1,jobs:F1,at:performance.now()},setTimeout(y2,40)}function y2(){if(!J2)return;let{gl:Z,sync:j,jobs:o,at:F1}=J2,v1=performance.now();if(Z.isContextLost()||Z!==T.getContext()){J2=null;return}if(Z.getSyncParameter(j,Z.SYNC_STATUS)!==Z.SIGNALED){if(v1-F1>j0)A2=v1+8000,k0(8000);setTimeout(y2,100);return}if((v1<A2||G3())&&v1-E2<500){setTimeout(y2,250);return}Z.deleteSync(j),J2=null;let u1=performance.now();try{for(let{surface:b1,buffer:d2,w:l2,h:v2}of o){Z.bindBuffer(Z.PIXEL_PACK_BUFFER,d2),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,F2,0,l2*v2*4);let x2=0,C2=0,W8=0;for(let w8=0;w8<l2*v2*4;w8+=16){let M8=(F2[w8]*0.299+F2[w8+1]*0.587+F2[w8+2]*0.114)/255;x2+=M8,C2+=M8*M8,W8++}let X8=x2/W8,Q8=Math.sqrt(Math.max(0,C2/W8-X8*X8)),R8=X8<0.64&&(X8>0.1||Q8>0.06);if(window.__orbit)(window.__orbit.chrome??={})[b1.className.split(" ")[0]]={mean:+X8.toFixed(3),sd:+Q8.toFixed(3),dense:R8};if(b1.dataset.backdrop==="dense"!==R8)if(R8)b1.dataset.backdrop="dense";else delete b1.dataset.backdrop}}catch{}finally{Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null)}if(performance.now()-u1>50)A2=performance.now()+8000,k0(8000)}function T2(){q1.invalidate(),p1()}T2.damage=(Z)=>{q1.damage(Z),p1()};function E8(){if(Z2&&!e&&M()&&b2.full()){let v2=performance.now()-Q2;if(v2>j0)z0(v2);Z2=requestAnimationFrame(E8);return}if(Z2)z0(performance.now()-Q2);if(Z2=0,!M())return;if(!s1.canDraw(T.getContext()))return;let Z=w.thematic,j=u2(),o=Y2&&!e&&Y8.tier!=="low"&&Z.envPhysical.value&&Z.water.value&&Z.envIce.value<0.5&&u()<850&&V1.eligible(B1)?1-I2.MathUtils.smoothstep(u(),600,850):0,F1=q1.capture(B1,(v2)=>{y1.set("waterMask",!0),j1.envHeightMask.value=1;try{C1(v2)}finally{y1.set("waterMask",!1),j1.envHeightMask.value=0}},1,j.msaa,o>0?V1.reach(B1):0,!e&&Y8.tier!=="low"),v1=performance.now();if(E2=v1,clearTimeout(b8),q1.scissored&&!e)b8=setTimeout(()=>{if(!j2&&!Z2&&M()&&q1.fill())p1()},400);if(V1.present(B1,F1,o),F1.drawn)b2.push();if(v.center=D1.target,x.render(B1,V,u(),p2,v),!j2&&v1-L1>280)L1=v1,t2();if(!I.dataset.ready)I.dataset.ready="true",W.textContent="",Y?.(!0),t5();if(v.coordinates){let{x:v2,z:x2}=D1.target,[C2,W8,X8,Q8]=a.info.bounds,R8=v2>=C2&&v2<=X8&&x2>=W8&&x2<=Q8;Q("ground-readout").textContent=(116.304+v2/85403.82).toFixed(5)+"° E　"+(39.992-x2/111034.48).toFixed(5)+"° N"+(R8?"　地形约 "+(y1.height(v2,x2)+y1.info.datum).toFixed(1)+" m":"")}let u1=N(D1.getAzimuthalAngle()),b1=90-N(D1.getPolarAngle()),d2=N(Math.atan2(Math.sin(_(u1)),Math.sin(_(b1))*Math.cos(_(u1))));Q("north").style.transform="rotate("+d2+"deg)";{let v2=Q("angle"),x2=Math.round(b1)+"°";if(v2.value!==x2)v2.value=x2,v2.setAttribute("aria-label","俯角 "+x2),v2.title="俯角 "+x2+"（视线与地面的夹角）"}let l2=q?"":((0.12+0.88*I2.MathUtils.smoothstep(u(),220,1500))*(1-0.67*I2.MathUtils.smoothstep(b1,35,50))).toFixed(2);if(D&&D.style.opacity!==l2)D.style.opacity=l2;I.dataset.azimuth=u1.toFixed(2),I.dataset.pitch=b1.toFixed(2),I.dataset.span=u().toFixed(2)}let j2=!1,s2,Z8=0,b8=0;function Z1(){if(!Y2||!d1||!M()||k2)return;k2=setTimeout(()=>{if(k2=0,!M())return;B1.updateMatrixWorld();let Z=u()/Math.max(1,G.clientHeight),j=(G.clientWidth+G.clientHeight)*Z;for(let o of[w,a])o.detail(Z,D1.target,j);O2?.detail(Z),K2?.update(B1,G,u(),p2),k1?.update(B1,G,u(),p2),V2?.update(B1,G,u()),L.update(D1.target,u(),{azimuth:D1.getAzimuthalAngle(),pitch:Math.PI/2-D1.getPolarAngle(),aspect:B1.right/B1.top}),K?.update(D1.target,u())},j2?150:85)}function G1(){if(!M())return;let Z=new URLSearchParams;if(R.write(Z),p2)Z.set("place",p2);if(Y8.source==="override")Z.set("quality",Y8.tier);Z.set("at",[D1.target.x,D1.target.y,D1.target.z].map((o)=>o.toFixed(1)).join(",")),Z.set("orbit",[N(D1.getAzimuthalAngle()),90-N(D1.getPolarAngle()),u()].map((o)=>o.toFixed(1)).join(",")),history.replaceState(null,"","#"+Z),J?.();let j=Q("pixel-link");if(j.setAttribute("data-camera-link",""),j.href="index.html?pixel=1#"+Z,Q("atlas-link").href="pixel.html#"+Z,q)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Z}function O(){if(t1)t1=null,L.cut(null)}function z(){if(t1&&(p2!==t1.id||u()>320||Math.hypot(D1.target.x-t1.tx,D1.target.z-t1.tz)>45))O();g5(B1,D1,a.info.bounds),p1(),Z1(),clearTimeout(r2),r2=setTimeout(G1,220)}D1.addEventListener("change",z);function y(Z,j,o,F1,v1=20){D1.maxPolarAngle=_(90-v1);let u1=_(q?45:j),b1=_(q?30:X(o,v1,65)),d2=3600;D1.target.copy(Z),B1.position.set(Z.x+d2*Math.sin(u1)*Math.cos(b1),Z.y+d2*Math.sin(b1),Z.z+d2*Math.cos(u1)*Math.cos(b1)),B1.zoom=X(200/F1,D1.minZoom,D1.maxZoom),B1.updateProjectionMatrix(),D1.update(),z()}let i=new I2.Vector2;function O1(){if(!M())return;let{clientWidth:Z,clientHeight:j}=G,o=Z/j;B1.left=-100*o,B1.right=100*o,B1.top=100,B1.bottom=-100,D1.minZoom=200/Math.max(5700,6000/o),D1.maxZoom=50;let F1=u2(),v1=q?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,F1.maxDpr,Math.sqrt(F1.pixelBudget/(Z*j)));I.style.imageRendering=q?"pixelated":"auto";let u1=T.getSize(i);if(T.getPixelRatio()!==v1||u1.x!==Z||u1.y!==j)T.setPixelRatio(v1),T.setSize(Z,j,!1);q1.invalidate(),B1.updateProjectionMatrix(),z()}D1.addEventListener("start",()=>{if(clearTimeout(s2),j2)return;j2=!0,$.classList.add("manipulating"),V2?.motion(!0),R.motion(!0)}),D1.addEventListener("end",()=>{clearTimeout(s2),s2=setTimeout(()=>{if(j2=!1,$.classList.remove("manipulating"),V2?.motion(!1),R.motion(!1),!M())return;Z1(),p1()},360)});let w1=null,h1=null,H2=null,e1=()=>{return w1??=[...w.info.trees,...a.info.trees,...J1.extraTrees||[],...J1.streetTrees||[],...J1.avenueTrees||[]].map(([,Z,j,o])=>{let F1=y1.height(Z,j);return[Z,j,F1+8.3*o,F1+2.6*o,3.4*o]}),h1??=Y3.flatMap((Z)=>Z.replaces.map((j)=>M1.get(j)).filter(Boolean).map((j)=>({id:j.id,bounds:j.bounds}))),{boxes:h1,trees:w1}},G2=null,g2=null;function q2(Z){if(G2)return G2[Z]||null;g2??=n2("data/building-fronts.json").then((j)=>{if(G2=j,H2&&p2===H2.id&&H2.view?.equals(B1.position)&&B1.zoom===H2.zoom)m2(H2.id)},()=>{G2={}});return}function z2(Z,j,o){if(!j||V.clientWidth>=V.clientHeight)return{};if(Z)return Z.roof?{roof:Z.roof,over:0,...Z.near?{least:Z.near}:{}}:{};return o<=H5+1?{roof:0.25,over:0.2}:{}}function m2(Z){if(Z==="thu/avenue"){h2("avenue");return}let j=H.get(Z),o=j?.bounds?j.members.map((M8)=>M1.get(M8)).filter(Boolean):null,F1=M1.get(Z)||(o?{bounds:j.bounds}:null);if(!j)return;d(Z),H2=null,O();let v1=Y3.find((M8)=>M8.place===Z&&M8.at),u1,b1;if(F1)b1=F1.bounds,u1=o?new I2.Vector3((b1[0]+b1[3])/2,b1[1],(b1[2]+b1[5])/2):new I2.Vector3(...F1.origin);else if(v1){let[M8,h8]=v1.at,s8=y1.height(M8,h8),S8=v1.radius;u1=new I2.Vector3(M8,s8+1,h8),b1=[M8-S8*0.7,s8,h8-S8*0.7,M8+S8*0.7,s8+Math.max(3,Math.min(10,S8*0.6)),h8+S8*0.7]}else u1=x.anchor(j),b1=[u1.x-3,u1.y-0.5,u1.z-3,u1.x+3,u1.y+3,u1.z+3];let d2=Math.max(0.95,V.clientWidth/V.clientHeight),l2=Math.hypot(b1[3]-b1[0],b1[5]-b1[2]),v2=b1[4]-b1[1],x2=Math.max(22,1.24*l2/d2,1.2*(l2*0.48+v2*0.85));if(!F1&&!v1)x2=Z==="relation/21716245"?320:135;let C2=a0(Z)||(o?.length?a0(o[0].id):null);if(C2?.phone&&V.clientWidth<V.clientHeight)C2={...C2,...C2.phone};let W8=!C2&&F1&&!o?q2(Z):null,X8=C2?C2.azimuth:W8?W8[2]:F1||v1?0:N(D1.getAzimuthalAngle()),Q8=C2?C2.tilt:F1||v1?H5:Math.min(45,90-N(D1.getPolarAngle())),R8=C2?.look||C2?.front||(W8?W8.slice(0,2):null);if(C2)x2=Math.max(x2,30);if(C2?.extent)x2=C2.extent;let w8=u1;if((F1||v1)&&!q){let M8=[K2?.surfaces(),k1?.surfaces()].filter(Boolean);H2=M8.length<2||W8===void 0?{id:Z}:null;let h8=V7({meshes:M8,...e1()},(b1[0]+b1[3])/2,(b1[2]+b1[5])/2,Math.min(260,Math.max(90,x2*1.6)),new Set([Z,...(o||[]).map((r8)=>r8.id)])),s8=!!(C2||W8);if(!s8&&F1)X8=(b1[3]-b1[0]>=b1[5]-b1[2]?[0,180]:[-90,90]).map((c8)=>[c8,b3(h8,b1,c8,Q8,!1)+(c8===0||c8===-90?0:0.04)]).sort((c8,q3)=>c8[1]-q3[1])[0][0];let S8=C2?.tilt<O0,Z3=S8?{azimuth:X8,pitch:Math.max(K5,Q8)}:N7(h8,b1,X8,X(Q8,O0,_0),{turn:!0,maxPitch:_0,turnLimit:C2?30:s8?45:90,trees:!s8,entrance:R8});if(Math.abs(Z3.azimuth-X8)>20)R8=null;X8=Z3.azimuth,Q8=Z3.pitch;let v8=o8(),O8=W7(b1,X8,Q8,{entrance:R8,aspect:V.clientWidth/V.clientHeight,free:v8.free,shift:(v8.bottom-v8.top)/2/v8.height,extent:C2?.extent||0,least:C2?30:22,low:C2?.low,wall:C2?.wall,...z2(C2,F1&&!o,Q8)});if(window.__orbit)window.__orbit.focus={id:Z,azimuth:X8,pitch:Q8,...O8};x2=O8.extent,w8=new I2.Vector3(...O8.target);let T3=C2?.look?C2.front:O8.entrance;v.focusPin=C2?.front?{id:Z,pt:new I2.Vector3(T3[0],b1[4]+1.3,T3[1])}:null;let m3=b3(h8,b1,X8,Q8,!0,O8.entrance),V3=S8||m3-b3(h8,b1,X8,Q8,!1,O8.entrance)>0.05;if(V3||C2){let r8=_(X8);t1={id:Z,x:O8.entrance[0],z:O8.entrance[1],dx:Math.sin(r8),dz:Math.cos(r8),r:S8?X(0.45*O8.extent*V.clientWidth/V.clientHeight,4,40):X(0.3*O8.width,4,14),tx:O8.target[0],tz:O8.target[2],tan:Math.tan(_(Q8)),...S8?{back:6}:V3?{}:{back:-12},length:V3?X((S8?20:16)/Math.tan(_(Q8)),25,S8?80:60):0},L.cut(t1)}}if(y(w8,X8,Q8,x2,Math.min(O0,Q8)),H2)H2.view=B1.position.clone(),H2.zoom=B1.zoom}let _8=[[50,-700],[-620,-420],[-700,40],[-380,745],[390,745],[640,600],[640,-470],[260,-690],[1496,-2444],[763,-2118],[466,-1361],[466,-656],[900,-60],[2223,37],[2330,-1000],[2250,-2300]],$8=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],A8=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],D8=()=>V.clientWidth<V.clientHeight||V.clientHeight<600;function o8(){let Z=V.getBoundingClientRect(),j=0,o=0;for(let F1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let v1=F1.getBoundingClientRect();if(!v1.height||v1.bottom<Z.top||v1.top>Z.bottom)continue;if((v1.top+v1.bottom)/2-Z.top<Z.height/2){if(!F1.matches(".location")||D8()&&v1.width>0.35*Z.width)j=Math.max(j,v1.bottom-Z.top)}else o=Math.max(o,Z.bottom-v1.top)}if(!b.hidden){let F1=b.getBoundingClientRect(),v1=parseFloat(getComputedStyle(b).translate.split(" ")[1])||0;if(F1.height&&F1.width>0.5*Z.width)o=Math.max(o,Z.bottom-(F1.top-v1)+10)}return{height:Z.height,top:j,bottom:o,free:X((Z.height-j-o)/Z.height,0.45,1)}}function y8(Z,{pitch:j,from:o,to:F1,prefer:v1,side:u1,cost:b1,depth:d2=1.06}){let l2=V.clientWidth/V.clientHeight,v2=_(j),x2=null,{height:C2,top:W8,bottom:X8,free:Q8}=o8();for(let Z3=o;Z3<=F1;Z3+=5){let v8=_(Z3),O8=[Math.sin(v8)*Math.cos(v2),Math.sin(v2),Math.cos(v8)*Math.cos(v2)],T3=[Math.cos(v8),-Math.sin(v8)],m3=[O8[1]*-Math.sin(v8),O8[2]*Math.cos(v8)-O8[0]*-Math.sin(v8),-O8[1]*Math.cos(v8)],V3=1/0,r8=-1/0,c8=1/0,q3=-1/0;for(let[E5,A5]of Z){let C5=E5*T3[0]+A5*T3[1],T5=E5*m3[0]+A5*m3[2];V3=Math.min(V3,C5),r8=Math.max(r8,C5),c8=Math.min(c8,T5),q3=Math.max(q3,T5)}let L5=Math.max((q3-c8)*d2/Q8,(r8-V3)*u1/l2),P5=L5*(1+b1*Math.abs(Z3-v1));if(!x2||P5<x2.cost)x2={a:Z3,cost:P5,extent:L5,cx:(V3+r8)/2,cy:(c8+q3)/2,xs:T3,up:m3}}let{xs:R8,up:w8,cx:M8}=x2,h8=x2.cy+(W8-X8)/2/C2*x2.extent,s8=R8[0]*w8[2]-R8[1]*w8[0],S8=new I2.Vector3((M8*w8[2]-R8[1]*h8)/s8,0,(R8[0]*h8-M8*w8[0])/s8);y(S8,x2.a,j,x2.extent)}function c2(){if(d(""),D8()){y8(_8,{pitch:59,from:-60,to:50,prefer:0,side:0.96,cost:0.001,depth:1.03});return}y8(_8,{pitch:50,from:-40,to:50,prefer:0,side:1.04,cost:0.002,depth:1.03})}function $2(){let Z=new URLSearchParams(location.hash.slice(1)),j=X2[Z.get("place")]||Z.get("place"),o=I7(location.hash);if(o)s3(o,"override"),Y8.source="override";if(Z.get("detail")==="lean"||Z.get("detail")==="full")D7(Z.get("detail")==="lean");R.restore(Z);let F1=Z.get("at")?.split(",").map(Number),v1=Z.get("orbit")?.split(",").map(Number);if(F1?.length===3&&v1?.length===3&&[...F1,...v1].every(Number.isFinite)&&v1[2]>0){d(H.has(j)?j:""),y(new I2.Vector3(X(F1[0],a.info.bounds[0],a.info.bounds[2]),X(F1[1],-10,100),X(F1[2],a.info.bounds[1],a.info.bounds[3])),v1[0],v1[1],v1[2],X(v1[1],K5,20));return}if(Z.get("view")==="avenue"){h2("avenue");return}if(Z.get("view")==="thu"){h2("thu");return}if(Z.get("view")==="pku"){h2("pku");return}if(Z.get("view")==="all"){c2();return}if(H.has(j)){m2(j);return}c2()}function h2(Z){if(d(""),Z==="all"){c2();return}if(Z==="avenue"){y(new I2.Vector3(575,0,-950),0,64,Math.max(3470,850*V.clientHeight/V.clientWidth));return}if(D8()){let j=V.clientWidth<V.clientHeight;if(Z==="thu")y8(A8,{pitch:55,from:-25,to:25,prefer:10,side:j?0.92:1.06,cost:0.002});else y8($8,{pitch:j?60:55,from:-10,to:40,prefer:20,side:j?0.8:1.1,cost:0.002});return}if(Z==="thu")y(new I2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*V.clientHeight/V.clientWidth));else y(new I2.Vector3(-130,0,0),38,53,Math.max(1680,2540*V.clientHeight/V.clientWidth))}Q("campus-view").onchange=(Z)=>{h2(Z.target.value),Z.target.value=""},w.onChange(T2),a.onChange(T2),P1.add(w.mesh,a.mesh);let C8=0;function K3(){if(C8++,U?.(C8===2?96:85,C8===2?"正在绘制首帧":"正在组装校园建筑"),C8===2){if(R.invalidate(),Y2=!0,H2&&p2===H2.id&&H2.view?.equals(B1.position)&&B1.zoom===H2.zoom)m2(H2.id)}Z1(),T2()}K2=Q5(l1,c,T2,K3,h,w.thematic,"art/3d/",M,(Z)=>H.get(Z)?.name),k1=Q5(l1,I1,T2,K3,h,a.thematic,"art/tsinghua/",M,(Z)=>H.get(Z)?.name);for(let[Z,j]of[[K2,s],[k1,M2]])for(let o of j.models)if(o.outside)Z.replace(o.id,!0);if(V2=t6(l1,[{campus:"pku",models:s.models,architecture:K2},{campus:"thu",models:M2.models,architecture:k1}],y1.height,T2,()=>R.recast()),W2.then((Z)=>Z&&V2.adopt?.(Z,()=>Boolean(I.dataset.ready)&&!document.documentElement.classList.contains("launching"))),K=G7(P1,[{campus:"pku",architecture:K2},{campus:"thu",architecture:k1}],y1.height,T2),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:K2,thuArchitecture:k1,landmarks:V2,streetLife:K,scene:P1,camera:B1,terrain:y1.height,catalogs:[s,M2]};O2=q6(P1,w,T2,y1.height,m,a.thematic);let N8=X6();F=Q6(P1,a,N8,T2),H6(O2.roads,y1.height,a.info.bounds,a,K6(),T2,()=>R.recast()),Promise.allSettled([m.heavy,N8,L.loaded]).then(r5);let n8,F3=new Promise((Z)=>{n8=Z});Promise.all([$0,F3]).then(()=>{let Z=[K2,k1].filter((j)=>j.inView(B1)).map((j)=>j.requestAppearance());return Promise.allSettled(Z)}).then(i5),U?.(74,"正在组装校园建筑");{let Z=new I2.WebGLRenderTarget(1,1);T.setRenderTarget(Z),T.compileAsync(P1,B1).catch(()=>{}).finally(()=>Z.dispose()),T.setRenderTarget(null)}let L3=Q("zone-legend"),P0=Q("zone-list"),j7=[[w,O2.data.districts],[a,a.info.districts]].flatMap(([Z,j])=>j.map((o,F1)=>{let v1=[1,3,5].map((b1)=>parseInt(o.color.slice(b1,b1+2),16)/255);Z.thematic.zoneColors.value[F1].set(...v1);let u1=document.createElement("button");return u1.type="button",u1.textContent=o.name,u1.style.setProperty("--zone",o.color),P0.append(u1),u1.setAttribute("aria-pressed","false"),u1.onclick=()=>{P0.querySelectorAll("button").forEach((C2)=>C2.setAttribute("aria-pressed",String(C2===u1))),w.set("activeZone",-1),a.set("activeZone",-1),Z.set("activeZone",F1+1),d("");let[b1,d2,l2,v2]=o.bounds,x2=new I2.Vector3((b1+l2)/2,y1.height(...o.center),(d2+v2)/2);y(x2,0,64,Math.max((l2-b1)*V.clientHeight/V.clientWidth,v2-d2)*1.28+35)},{name:o.name,pt:new I2.Vector3(o.center[0],y1.height(...o.center)+2,o.center[1])}}));function W5(){y1.set("activeZone",0),P0.querySelectorAll("button").forEach((Z)=>Z.setAttribute("aria-pressed","false")),c2()}Q("drive-arrows").onchange=(Z)=>{O2.guide.visible=Z.target.checked,F.guide.visible=Z.target.checked,T2()},Q("zone-all").onclick=W5,Q("districts").onchange=(Z)=>{let j=Z.target.checked;if(L3.hidden=!j,y1.set("districtView",j),v.zones=j?j7:null,j)W5();E3(),T2()};let M5=new I2.BufferGeometry,B5=[];for(let[Z,j]of f.points)B5.push(Z,y1.height(Z,j)+0.15,j);M5.setAttribute("position",new I2.Float32BufferAttribute(B5,3));let h3=new I2.Points(M5,new I2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));h3.visible=!1,h3.renderOrder=3,P1.add(h3),new ResizeObserver(()=>{S(),O1()}).observe(V),I8(()=>{O1(),Z1(),T2()});function B3(Z,j=0){y(D1.target.clone(),N(D1.getAzimuthalAngle())+Z,90-N(D1.getPolarAngle())+j,u(),90-N(D1.maxPolarAngle))}function r3(Z){B1.zoom=X(B1.zoom*Z,D1.minZoom,D1.maxZoom),B1.updateProjectionMatrix(),D1.update(),z()}E.onchange=()=>{let Z=E.value;if(Q("find-place").value)Q("find-place").value="",C3();Z?m2(Z):c2()},Q("fit").onclick=c2,Q("north").onclick=()=>B3(-N(D1.getAzimuthalAngle())),Q("plus").onclick=()=>r3(1.35),Q("minus").onclick=()=>r3(0.7407407407407407),Q("turn-left").onclick=()=>B3(-45),Q("turn-right").onclick=()=>B3(45);let i8=Q("map-layers"),P3=Q("layers-button"),E0;function u3(Z){if(Y0(i8,P3,Z),!Z)return;let j=H.get(p2),o=Q("place-evidence");if(o.replaceChildren(),!j?.source)return;E0??=fetch("data/appearance-references.json").then((F1)=>{if(!F1.ok)throw Error(F1.status);return F1.json()}).catch(()=>{return E0=null,{}}),E0.then((F1)=>{let v1=F1[j.id];if(!v1||p2!==j.id||i8.hidden||!o.isConnected)return;let u1=document.createElement("p");if(u1.textContent=v1.note+" ",v1.url){let b1=document.createElement("a");b1.href=v1.url,b1.target="_blank",b1.rel="noreferrer",b1.textContent="复核资料",u1.append(b1)}o.querySelector("[data-appearance]")?.remove(),u1.dataset.appearance="",o.append(u1)}),o.append(document.createTextNode(j.name+(j.heightNote?" · "+j.heightNote:"")+"。"+(j.formNote||"")+" "));for(let[F1,v1]of[[j.source,"位置来源"],[j.guide,j.heightNote?"标高依据":"校方导览"],[j.formSource,"立面资料"]]){if(!F1||!/^https?:/.test(F1))continue;let u1=document.createElement("a");u1.href=F1,u1.target="_blank",u1.rel="noreferrer",u1.textContent=v1,o.append(u1," ")}}P3.onclick=()=>u3(P3.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Z)=>{if(!i8.hidden&&!i8.contains(Z.target)&&!P3.contains(Z.target)&&!(Q0()&&Z.target.closest("#orbit-canvas,#pins"))&&!Z.target.closest(".zoom,.orientation"))u3(!1)}),P3.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")u3(!1)}),i8.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")u3(!1),P3.focus()});function E3(){let Z=Number(Q("basemap").value),j=Z===0,o=j&&!v.contours;Q("terrain-note").hidden=!v.contours,v.flat=!o,R.physical(o&&!Q("districts").checked&&!i8.querySelector("[data-layer=canopyHeights]").checked&&!i8.querySelector("[data-layer=compareWater]").checked),y1.set("baseline",Z),l1.visible=o;let F1=i8.querySelector("[data-layer=roads]").checked;if(O2.roads.visible=j&&F1,F.roads.visible=o&&F1,O2.sports.visible=j,F.sports.visible=o,L.group.visible=o&&Q("trees").checked,Q("trees").disabled=!o,Q("outline-control").hidden=j,Q("baseline-credit").hidden=j,Q("raster-credit").hidden=j,Q("raster-credit").textContent=Z===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Z===3)Q("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Z===1)Q("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Z===2)Q("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";T2()}Q("source-photo").addEventListener("click",()=>{let{x:Z,z:j}=D1.target,o=Math.max(55,Math.min(650,u()*0.54)),F1=[116.304+(Z-o)/85403.82,39.992-(j+o)/111034.48,116.304+(Z+o)/85403.82,39.992-(j-o)/111034.48],v1=new URLSearchParams({bbox:F1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});Q("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+v1}),Q("imagery-link").addEventListener("click",()=>{let{x:Z,z:j}=D1.target,o=new URL("https://www.arcgis.com/apps/mapviewer/index.html");o.search=new URLSearchParams({basemap:"satellite",center:[116.304+Z/85403.82,39.992-j/111034.48].map((F1)=>F1.toFixed(6)).join(","),level:"18"}),Q("imagery-link").href=o.href}),Q("basemap").onchange=E3,Q("outlines").onchange=(Z)=>{y1.set("outlines",Z.target.checked),T2()},Q("trees").onchange=E3,Q("name-density").onchange=(Z)=>{v.density=Z.target.value,T2()},Q("history-trees").onchange=(Z)=>{h3.visible=Z.target.checked,Q("history-legend").hidden=!h3.visible,T2()},Q("coordinates").onchange=(Z)=>{v.coordinates=Z.target.checked,Q("ground-readout").hidden=!Z.target.checked,Q("map-centre").hidden=!Z.target.checked,T2()},Q("laser-points").onchange=(Z)=>{v.laser=Z.target.checked,T2()};for(let Z of i8.querySelectorAll("[data-layer]"))Z.onchange=()=>{let j=Z.dataset.layer;if(y1.set(j,Z.checked),j==="roads")O2.roads.visible=Z.checked&&Number(Q("basemap").value)===0,F.roads.visible=O2.roads.visible&&!v.contours;if(j==="contours")v.contours=Z.checked,Q("height-legend").hidden=!Z.checked,E3();if(j==="canopyHeights"||j==="compareWater")E3();if(j==="canopyHeights")Q("canopy-legend").hidden=!Z.checked;if(j==="compareWater")Q("water-legend").hidden=!Z.checked;T2()};Q("contour-step").onchange=(Z)=>{v.interval=Number(Z.target.value),y1.set("interval",v.interval),i8.querySelector("[data-layer=contours]").checked=!0,y1.set("contours",!0),v.contours=!0,Q("height-legend").hidden=!1,E3(),T2()};let q8=Q("find-place"),p3=[...E.options].filter((Z)=>Z.value),U5=new Map(p3.map((Z)=>[Z.value,Z])),z7=(Z)=>!!Y3.find((j)=>j.place===Z||j.replaces.includes(Z)||j.clip?.model===Z)||!!H.get(Z)?.members?.some((j)=>Y3.some((o)=>o.replaces.includes(j))),k7=R7(p3.map((Z)=>H.get(Z.value)||{id:Z.value,name:Z.textContent}),{landmark:z7,featured:(Z)=>A1.has(Z.id)||!!Z.major,locate:(Z)=>{let j=M1.get(Z.id),o=j?j.origin:x.anchor(Z);return j?[o[0],o[2]]:[o.x,o.z]}}),w7=(Z,j,o)=>{let F1=!1;for(let v1=0,u1=Z.length-1;v1<Z.length;u1=v1++){let[b1,d2]=Z[v1],[l2,v2]=Z[u1];if(d2>o!==v2>o&&j<(l2-b1)*(o-d2)/(v2-d2)+b1)F1=!F1}return F1},G5=(Z,j)=>{let o=new I2.Vector3(Z,0,j).project(B1);return Math.abs(o.x)<1&&Math.abs(o.y)<1},v7=()=>{let{x:Z,z:j}=D1.target;if(G5(-450,150)&&G5(2100,-1100))return{campus:null};return{campus:w7(A8,Z,j)?"thu":"pku",at:[Z,j]}},D5={thu:"清华",pku:"北大"},A3=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),H8=Q("place-matches"),A0=new Map(p3.map((Z)=>[Z,Z.parentElement])),a3=!1;function I5(Z){if(!Z)return;if(q8.value="",H8.hidden=!0,C3(),m2(Z.value),q8.blur(),H8.contains(document.activeElement))V.focus({preventScroll:!0})}function C3(){let Z=q8.value.trim().toLowerCase(),j=v7(),o=Z?k7(Z,j).map((v1)=>U5.get(v1.id)):p3,F1=Z?[]:f1().map((v1)=>U5.get(v1)).filter(Boolean);if(!H8.hidden)H8.hidden=!Z&&!F1.length;if((Z||F1.length)&&document.activeElement===q8){H8.replaceChildren();let v1=new Map;if(!Z)v1.set("最近",F1);for(let u1 of Z?o.slice(0,8):[]){let b1=H.get(u1.value)?.campus==="thu"?"thu":"pku",d2=A0.get(u1).label,l2=b1===j.campus||d2.includes(D5[b1])?d2:d2+" · "+D5[b1];if(!v1.has(l2))v1.set(l2,[]);v1.get(l2).push(u1)}for(let[u1,b1]of v1){let d2=document.createElement("div");d2.className="match-section",d2.setAttribute("role","presentation"),d2.textContent=u1,H8.append(d2);for(let l2 of b1){let v2=document.createElement("button");v2.type="button";let x2=document.createElement("i"),C2=document.createElement("span"),W8=document.createElement("b");x2.className="match-glyph",x2.setAttribute("aria-hidden","true"),x2.innerHTML=v5(l2.textContent,A0.get(l2).label);let X8=H.get(l2.value),Q8=E7(X8||{name:""})?.name;W8.textContent=l2.textContent+(Q8&&!X8.name.includes(Q8)?" · "+Q8:""),C2.append(W8),v2.append(x2,C2),v2.title=W8.textContent,v2.setAttribute("aria-label",W8.textContent+"，"+u1),v2.onclick=()=>I5(l2),H8.append(v2)}}if(Z&&!o.length){let u1=document.createElement("p");u1.textContent="没有匹配的地点",H8.append(u1)}if(!A3.matches){let u1=q8.closest(".location");H8.style.top=u1.offsetTop+u1.offsetHeight+8+"px",H8.style.left=u1.offsetLeft+"px",H8.style.width=Math.max(u1.offsetWidth,340)+"px"}H8.hidden=!1}if(!A3.matches||a3){if(Z||a3){for(let v1 of n1.values())v1.replaceChildren();for(let v1 of A3.matches?p3:o)A0.get(v1).append(v1)}a3=!!Z&&!A3.matches,E.options[0].textContent=Z&&!o.length?"没有匹配的地点":"浏览校园",l(a3?"":p2)}return o[0]}function _5(){if(A3.matches&&document.activeElement===q8)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",_5),q8.onfocus=()=>{_5(),C3()},q8.oninput=C3,q8.onkeydown=(Z)=>{if(Z.isComposing)return;if(Z.key==="Enter")I5(C3()),Z.preventDefault();if(Z.key==="ArrowDown"&&!H8.hidden)Z.preventDefault(),H8.querySelector("button")?.focus();if(Z.key==="Escape")H8.hidden=!0,q8.blur()};let O5=(Z)=>{if(!H8.contains(Z.relatedTarget)&&Z.relatedTarget!==q8)H8.hidden=!0};q8.addEventListener("focusout",O5),H8.addEventListener("focusout",O5),H8.onkeydown=(Z)=>{if(Z.key==="Escape"){q8.focus(),H8.hidden=!0;return}if(Z.key==="ArrowDown"||Z.key==="ArrowUp"){Z.preventDefault();let j=[...H8.querySelectorAll("button")],o=j.indexOf(Z.target);(Z.key==="ArrowDown"?j[o+1]:j[o-1]||q8)?.focus()}},A3.addEventListener("change",()=>{H8.hidden=!0,C3()});let H3=null;I.addEventListener("pointerdown",(Z)=>{H3=Z.isPrimary&&Z.button===0&&!Z.shiftKey?[Z.clientX,Z.clientY]:null}),I.addEventListener("pointercancel",()=>H3=null),I.addEventListener("pointermove",(Z)=>{if(H3&&Math.hypot(H3[0]-Z.clientX,H3[1]-Z.clientY)>4)H3=null});function F5(Z,j){if(!Y2||!l1.visible)return;let o=I.getBoundingClientRect();C.set((Z-o.left)/o.width*2-1,1-(j-o.top)/o.height*2),B.setFromCamera(C,B1);let F1=[K2.pick(B),k1.pick(B),V2.pick(B)].filter(Boolean).sort((v1,u1)=>v1.distance-u1.distance)[0];if(F1)m2(F1.id)}I.addEventListener("pointerup",(Z)=>{if(H3)F5(Z.clientX,Z.clientY);H3=null});let x7=j5(I,{read:()=>({x:D1.target.x,z:D1.target.z,heading:N(D1.getAzimuthalAngle()),pitch:90-N(D1.getPolarAngle()),span:u()}),apply:(Z)=>y(new I2.Vector3(Z.x,D1.target.y,Z.z),Z.heading,Z.pitch,Z.span),limits:()=>({min:200/D1.maxZoom,max:200/D1.minZoom}),fixed:()=>q,start:()=>D1.dispatchEvent({type:"start"}),end:()=>D1.dispatchEvent({type:"end"}),pick:F5});if(window.addEventListener("keydown",(Z)=>{if(!M()||Z.target.closest?.("select,input,a,button")||Z.ctrlKey||Z.metaKey)return;switch(Z.key){case"ArrowLeft":B3(-10);break;case"ArrowRight":B3(10);break;case"ArrowUp":B3(0,5);break;case"ArrowDown":B3(0,-5);break;case"+":case"=":r3(1.25);break;case"-":r3(0.8);break;case"Home":c2();break;default:return}Z.preventDefault()}),I.addEventListener("webglcontextlost",(Z)=>{Z.preventDefault(),s1.lose()}),I.addEventListener("webglcontextrestored",()=>s1.restore()),document.addEventListener("visibilitychange",()=>{if(document.hidden)s1.sleep();else s1.wake()}),_2)N1(_2.layers);return{resume(Z){s1.wake();let j=new URLSearchParams(location.search).get("pixel")==="1",o=j&&new URLSearchParams(location.search).get("panel")==="weather"&&(!d1||Z);q=j,D1.enableRotate=!q,$.classList.toggle("fixed-projection",q),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",q);for(let u1 of $.querySelectorAll("nav a"))if(u1.dataset.resume===(q?"pixel":"orbit"))u1.setAttribute("aria-current","page");else u1.removeAttribute("aria-current");if(q)Q1(!1);else Q1(Q("rotate-mode").getAttribute("aria-pressed")==="true");if(Q("north").disabled=q,q)document.title="云上校园 · 等距模式";clearTimeout(Z8),R.resume(),S(),O1();let v1=!d1;if(v1)y(new I2.Vector3,40,34,320),d1=!0,Z=!0;if(Z)$2();if(v1&&_2?.cut?.id===p2)t1=_2.cut,L.cut(t1);if(n8(),o&&Q("env-panel").hidden)Q("env-button").click();G1(),Z1(),T2()},suspend(){if(x7.cancel(),R.suspend(),clearTimeout(Z8),Z8=setTimeout(()=>q1.release(),1e4),V1.release(),clearTimeout(s2),j2=!1,$.classList.remove("manipulating"),V2?.motion(!1),R.motion(!1),clearTimeout(r2),clearTimeout(k2),k2=0,cancelAnimationFrame(Z2),Z2=0,u3(!1),Q("env-button").getAttribute("aria-expanded")==="true")Q("env-button").click()},flush:G1}}export{tJ as openMaps,eJ as mountOrbit};
