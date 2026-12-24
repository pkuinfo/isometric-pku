import{a as X3,b as g5,c as L6,d as P6,e as E6,f as A6,g as C6,h as T6,i as q6,j as R6}from"./app-2qn521mt.js";import{oa as G0,pa as j8,qa as n2,ra as O6,sa as F6,ta as W5}from"./app-tf6e3xkm.js";import{Aa as g0,ua as x0,va as U7,wa as l3,xa as _3,za as I3}from"./app-z8pzm6j6.js";import{Oa as Q0,Pa as Q3,Qa as Y8,Ra as u2,Sa as D6,Ta as s3,Ua as D8,Va as I6,Wa as _6,Ya as Y0}from"./app-8j0tbs56.js";import{tc as Y1}from"./app-7sfhqjbv.js";function R5($,J){let Q=J.info.offsets[$.id]??J.height($.origin[0],$.origin[2]),[M,D,Y,W,H,G]=$.bounds;if((W-M)*(G-Y)<30&&H-D<8){let I=[0,0.5,1].flatMap((Z)=>[0,0.5,1].map((_)=>J.height(M+(W-M)*Z,Y+(G-Y)*_))),F=D+Q-Math.max(...I);if(F>0.15)Q-=F}return Q}function S5($,J,Q,M,D){let Y=Q.heading*Math.PI/180,W=Q.span/D,H=($-M/2)*W,G=(J-D/2)*W/Math.sin(Q.pitch*Math.PI/180);return[H*Math.cos(Y)+G*Math.sin(Y),G*Math.cos(Y)-H*Math.sin(Y)]}function j5([$,J]){let Q=J.x-$.x,M=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(Q,M)),angle:Math.atan2(M,Q)}}function x6($,J,Q){if(Q)return"transform";let[M,D]=J.map((H,G)=>({x:H.x-$[G].x,y:H.y-$[G].y})),Y=Math.hypot(M.x+D.x,M.y+D.y)/2,W=Math.hypot(M.x-D.x,M.y-D.y)/2;if(Y>=5&&Y>W*1.4&&M.x*D.x+M.y*D.y>0)return"orbit";if(W>=5)return"transform";return null}function g6($,J,Q,M,D,Y,W,H){let G={...$},I=J[0],F=Q[0];if(Q.length===2){if(I=j5(J),F=j5(Q),M==="orbit")return G.heading-=(F.x-I.x)*0.3,G.pitch=Math.max(20,Math.min(65,$.pitch-(F.y-I.y)*0.22)),G;G.span=Math.min(H.max,Math.max(H.min,$.span*I.distance/F.distance));let V=F.angle-I.angle;if(!D)G.heading+=Math.atan2(Math.sin(V),Math.cos(V))*180/Math.PI}let Z=S5(I.x,I.y,$,Y,W),_=S5(F.x,F.y,G,Y,W);return G.x+=Z[0]-_[0],G.z+=Z[1]-_[1],G}function z5($,{read:J,apply:Q,limits:M,fixed:D,start:Y,end:W,pick:H}){let G=new Map,I=[],F=[],Z=null,_=null,V=0,B=()=>Array.from(G.values());function S(){if(cancelAnimationFrame(V),V=0,!G.size||G.size>2)return;let P=B();if(P.every((k,h)=>k.x===I[h].x&&k.y===I[h].y))return;if(P.length===2){let k=x6(F,P,D());if(k)Z=k,F=P;if(!Z)return}if(P.length===1&&_)return;Q(g6(J(),I,P,Z,D(),$.clientWidth,$.clientHeight,M())),I=P}function C(){I=B(),F=I,Z=null}function E(P){let k=$.getBoundingClientRect();return{x:P.clientX-k.left,y:P.clientY-k.top}}function N(P){if(P.pointerType!=="touch")return;P.stopImmediatePropagation(),S();let k=E(P);if(_=G.size===0?k:null,!G.size)Y();G.set(P.pointerId,k),$.setPointerCapture(P.pointerId),C()}function U(P){if(!G.has(P.pointerId))return;P.stopImmediatePropagation();let k=E(P);if(_&&Math.hypot(_.x-k.x,_.y-k.y)>4)_=null;if(G.set(P.pointerId,k),!V)V=requestAnimationFrame(S)}function q(P){if(!G.has(P.pointerId))return;if(P.stopImmediatePropagation(),P.type==="pointerup")U(P);else _=null;if(S(),G.delete(P.pointerId),C(),!G.size){if(W(),_)H(P.clientX,P.clientY)}_=null}function T(){cancelAnimationFrame(V),V=0,_=null;let P=[...G.keys()];G.clear(),C();for(let k of P)if($.hasPointerCapture(k))$.releasePointerCapture(k);if(P.length)W()}for(let[P,k]of Object.entries({pointerdown:N,pointermove:U,pointerup:q,pointercancel:q,lostpointercapture:q}))$.addEventListener(P,k,!0);return window.addEventListener("blur",T),{cancel:T}}import*as J8 from"three";var U3=[-2700,-4200,4400,2400];import*as o2 from"three";var z1={envSun:{value:new o2.Vector3(0,1,0)},envBeam:{value:new o2.Vector3(1,1,1)},envSky:{value:new o2.Vector3(0.7,0.7,0.7)},envGround:{value:new o2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new o2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLandMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new o2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new o2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new o2.Vector4},envPhenology:{value:new o2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new o2.Vector3},envGlow:{value:new o2.Vector3},envFocus:{value:new o2.Vector3},envEye:{value:new o2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new o2.Matrix4},envNearInfo:{value:new o2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new o2.Matrix4},envTopInfo:{value:new o2.Vector4(640,200,0,0)},envHeightMask:{value:0}},b6=[0.085,0.16,0.33],y6=[0.05,0.06,0.07];function A0($,J){let Q=Math.max($,-3),M=1/(Math.sin(Q*Math.PI/180)+0.15*Math.pow(Q+3.885,-1.253));return b6.map((D,Y)=>Math.exp(-(D+y6[Y]*(1+4*J))*M))}var k5=($,J,Q)=>{return $=Math.min(1,Math.max(0,($-J)/(Q-J))),$*$*(3-2*$)},C0=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function T0({alt:$,cloud:J,rain:Q,snow:M,haze:D,day:Y,twilight:W,daylight:H}){let G=(m,w)=>Math.exp(-(((Y-m)/w)**2)),I=G(205,60),F=G(15,50)+G(365,50),Z=0.08+0.1*I-0.03*F+0.6*D+0.15*Q,_=A0(60,Z),V=A0(Math.max($,-1),Z).map((m,w)=>(m/_[w])**0.6),B=A0(Math.max($,6),Z).map((m,w)=>(m/_[w])**0.6),S=C0(B),C=[1.42,0.88,0.47],E=1-k5($,-1,7),N=B.map((m,w)=>m/S*(1-E)+C[w]*E),U=k5($,-1,0.6),q=Math.max(C0(V),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),T=0.92+0.06*H,P=N.map((m)=>T*m*q*U*(1-J*0.94)),k=J*W*(0.19+0.08*H-0.03*Q+0.1*M),h=(0.72-0.14*H*(1-J))*(1-J)+J,x=[(0.46+0.1*W+0.3*H)*h+k,(0.55+0.09*W+0.255*H)*h+k*0.97,(0.69+0.03*W+0.22*H)*h+k*0.9],o=C0(x),W1=Math.min(1,Z*0.9+D*0.6);x=x.map((m,w)=>m*(1-W1)+o*[1.03,1,0.96][w]*W1);let X1=x.map((m,w)=>m*[0.7,0.66,0.56][w]+P[w]*0.16*[1,0.96,0.88][w]);return{beam:P,sky:x,ground:X1}}function w5($,J,Q){let M=null,D=0,Y=new o2.OrthographicCamera;Y.layers.set(2);let W=new o2.Color(16777215);return{render(H,G,I,F){if(D!==I)M?.dispose(),M=new o2.WebGLRenderTarget(I,I,{minFilter:o2.NearestFilter,magFilter:o2.NearestFilter,generateMipmaps:!1}),D=I;let Z=new o2.Box3().setFromPoints(G),_=Z.getCenter(new o2.Vector3);Y.position.set(_.x,Z.max.y+10,_.z),Y.up.set(0,0,-1),Y.lookAt(_.x,Z.min.y,_.z),Y.updateMatrixWorld();let V=Math.max(Z.max.x-Z.min.x,Z.max.z-Z.min.z);Object.assign(Y,{left:-V/2,right:V/2,top:V/2,bottom:-V/2,near:1,far:Z.max.y-Z.min.y+20}),Y.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),J.envTopInfo.value.set(V,Y.far-Y.near,0,0);let{background:B,overrideMaterial:S}=H,C=$.getRenderTarget();H.background=W,H.overrideMaterial=Q;let E=(N)=>{$.setRenderTarget(N),$.render(H,Y)};if(F)F(M,E);else E(M);$.setRenderTarget(C),H.overrideMaterial=S,H.background=B,J.envTop.value=M.texture},dispose(){M?.dispose(),J.envTop.value=null}}}var K8=`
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
`;var h6=40;function v5($,J,Q){let M=new J8.Scene,D=new J8.Camera,Y=new J8.Frustum,W=new J8.Matrix4,H=J.map(([U,q])=>new J8.Box3(new J8.Vector3(U,-12,q),new J8.Vector3(U+64,20,q+64))),G=matchMedia("(prefers-reduced-motion: reduce)"),I={...z1,frame:{value:null},crop:{value:new J8.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new J8.Matrix4},upUV:{value:new J8.Vector2},ceiling:{value:1},texel:{value:new J8.Vector2(1,1)}},F=new J8.Vector4,Z=new J8.ShaderMaterial({uniforms:I,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),_=new J8.Mesh(new J8.PlaneGeometry(2,2),Z);_.frustumCulled=!1,M.add(_);let V,B;function S(){clearTimeout(V),cancelAnimationFrame(B)}function C(){if(document.hidden||!I.frame.value)return;if(I.seconds.value=performance.now()/1000,$.render(M,D),I.waves.value>0&&!G.matches)V=setTimeout(()=>{B=requestAnimationFrame(C)},40)}function E(U){return U.updateMatrixWorld(),Y.setFromProjectionMatrix(W.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse)),H.some((q)=>Y.intersectsBox(q))}function N(){if(S(),!document.hidden)Q()}return G.addEventListener("change",N),document.addEventListener("visibilitychange",N),{reach(U){return U.updateMatrixWorld(),F.set(0,1,0,0).applyMatrix4(U.matrixWorldInverse),2*h6*Math.abs(F.y)},eligible(U){return!G.matches&&!document.hidden&&E(U)},present(U,q,T){S(),I.frame.value=q.texture,I.crop.value.copy(q.crop),I.ceiling.value=q.ceiling??1;let P=q.texture.image;if(P?.width)I.texel.value.set(1/P.width,1/P.height);I.waves.value=T,I.toWorld.value.multiplyMatrices(U.matrixWorld,U.projectionMatrixInverse),F.set(0,1,0,0).applyMatrix4(U.matrixWorldInverse).applyMatrix4(U.projectionMatrix),I.upUV.value.set(F.x*0.5,F.y*0.5),C()},stop:S,release(){S(),I.frame.value=null}}}var x8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",u6={gate:x8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:x8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:x8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:x8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:x8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:x8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:x8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:x8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:x8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:x8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:x8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:x8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:x8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},p6=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function m6($="",J=""){for(let Q of[$,J])for(let[M,D]of p6)if(D.test(Q))return M;return"pin"}function x5($,J){return u6[m6($,J)]}function f5($,J,Q){let[M,D,Y,W]=g5.bounds,H=360,G=J.getAzimuthalAngle(),I=J.getPolarAngle(),F=Math.sin(G),Z=Math.cos(G),_=Math.max(0.1,Math.cos(I)),V=Math.sin(I)/_,B=($.right-$.left)/($.top-$.bottom),S=B*Math.abs(Z)+Math.abs(F)/_,C=B*Math.abs(F)+Math.abs(Z)/_,E=Math.min((Y-M-720)/S,(W-D-720)/C),N=Math.min(($.top-$.bottom)/$.zoom,E),U=J.target,q=(m,w,g)=>Math.max(w,Math.min(g,m));U.y=q(U.y,-10,100);let T=N*S/2,P=N*C/2,k=U.y*V*F,h=U.y*V*Z;U.x=q(U.x,Math.max(Q[0],M+360+T+k),Math.min(Q[2],Y-360-T+k)),U.z=q(U.z,Math.max(Q[1],D+360+P+h),Math.min(Q[3],W-360-P+h));let x=N*0.65*V+500,o=Math.max(3600,x+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(o).add(U);let W1=($.top-$.bottom)/N,X1=o+x+400;if(Math.abs($.zoom-W1)>0.0000000001||Math.abs($.far-X1)>0.001)$.zoom=W1,$.far=X1,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as P8 from"three";function b5($){let J=new P8.OrthographicCamera,Q=new P8.Matrix4,M=new P8.Matrix4,D=new P8.Vector2,Y=new P8.Vector4,W={texture:null,crop:Y,drawn:!1,ceiling:1},H=new Map,G=null,I="",F=!1,Z=!1,_=!1,V=[0,0,0,0],B=[],S=new P8.Vector3;function C(N,U){let q=1/0,T=1/0,P=-1/0,k=-1/0;for(let h of B)for(let x=0;x<8;x++){S.set(x&1?h.max.x:h.min.x,x&2?h.max.y:h.min.y,x&4?h.max.z:h.min.z).applyMatrix4(M);let o=(S.x+1)/2*N,W1=(S.y+1)/2*U;q=Math.min(q,o),T=Math.min(T,W1),P=Math.max(P,o),k=Math.max(k,W1)}return q=Math.max(V[0],Math.floor(q)-2),T=Math.max(V[1],Math.floor(T)-2),P=Math.min(V[2],Math.ceil(P)+2),k=Math.min(V[3],Math.ceil(k)+2),P>q&&k>T?[q,T,P-q,k-T]:null}function E(N){Q.copy(M).multiply(N.matrixWorld).multiply(N.projectionMatrixInverse);let U=Q.elements;Y.set(U[0],U[5],(1+U[12]-U[0])/2,(1+U[13]-U[5])/2)}return{get damageDraw(){return Boolean(W.damageDraw)},invalidate(){F=!1,B.length=0},damage(N){if(!F)return;for(let U of N)B.push(U.clone())},get scissored(){return F&&_},fill(){if(!F||!_)return!1;return F=!1,Z=!1,!0},release(){for(let N of H.values())N.dispose();H.clear(),G=null,I="",W.texture=null,F=!1},capture(N,U,q=1,T=4,P=0,k=!1){if(N.updateMatrixWorld(),$.getDrawingBufferSize(D),q<1)D.set(Math.max(1,Math.round(D.x*q)),Math.max(1,Math.round(D.y*q)));T=Math.min(T,$.capabilities.maxSamples);let h=q+"/"+T;if(h!==I)I=h,F=!1,G=H.get(I)||null;W.drawn=!1;let x=0.87,o=Math.ceil(D.y*(1/x-1)/2),W1=P||k?Math.ceil(D.y*0.75):0,X1=(N.top-N.bottom)/N.zoom/D.y,m=P?Math.min(o+W1,Math.max(o,Math.ceil(P/X1))):0,w=D.x+2*Math.ceil(D.x*(1/x-1)/2),g=D.y+2*o+W1;if(!G){G=new P8.WebGLRenderTarget(w,g,{minFilter:P8.LinearFilter,magFilter:P8.LinearFilter,generateMipmaps:!1,samples:T}),H.set(I,G);for(let[p,H1]of H)if(H.size>2&&H1!==G)H1.dispose(),H.delete(p)}else if(G.width!==w||G.height!==g)G.setSize(w,g),F=!1;if(F)E(N);if(F)Y.z=Math.round(Y.z*w)/w,Y.w=Math.round(Y.w*g)/g;let e=Y.z*w,i=Y.w*g,I1=e+Y.x*w,U1=Math.min(g,i+Y.y*g+m),J1=16,b1=!F||J.quaternion.angleTo(N.quaternion)>0.000001||Math.abs(Y.x*w/D.x-1)>0.00001||Math.abs(Y.y*g/D.y-1)>0.00001;if(b1||e<V[0]+(P&&V[0]>0?J1:0)-0.001||i<V[1]-0.001||I1>V[2]-(P&&V[2]<w?J1:0)+0.001||U1>V[3]+0.001||i+Y.y*g>V[3]+0.001){J.copy(N),J.left*=w/D.x,J.right*=w/D.x;let p=N.top+N.bottom+W1*(N.top-N.bottom)/D.y/N.zoom,H1=(N.top-N.bottom)*(D.y+2*o+W1)/D.y/2;J.top=p/2+H1,J.bottom=p/2-H1,J.updateProjectionMatrix(),J.updateMatrixWorld(),M.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let x1=(w-D.x)/2,E1=Z&&b1;_=E1;let m1=P?Math.min(g,2*o+D.y+m):g-W1;if(E1)V.splice(0,4,Math.max(0,x1-(P?J1:0)),o,Math.min(w,x1+D.x+(P?J1:0)),P?m1:o+D.y);else V.splice(0,4,0,0,w,m1);let M2=$.getRenderTarget();G.scissor.set(V[0],V[1],V[2]-V[0],V[3]-V[1]),G.scissorTest=E1,$.setRenderTarget(G);try{U(J)}finally{G.scissorTest=!1,G.scissor.set(0,0,w,g),$.setRenderTarget(M2)}F=!0,W.drawn=!0,B.length=0,E(N),Z=!0}else if(B.length){let p=C(w,g);if(B.length=0,p){let H1=$.getRenderTarget();G.scissor.set(...p),G.scissorTest=!0,$.setRenderTarget(G),W.damageDraw=!0;try{U(J)}finally{W.damageDraw=!1,G.scissorTest=!1,G.scissor.set(0,0,w,g),$.setRenderTarget(H1)}W.drawn=!0}Z=!1}else Z=!1;return W.texture=G.texture,W.ceiling=V[3]/g,W}}}function y5($,J=1){let Q=[];return{push(){if(typeof $.fenceSync!=="function"||$.isContextLost())return;let M=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);if(M)Q.push({sync:M,at:performance.now()}),$.flush()},full(){if($.isContextLost())Q.length=0;while(Q.length){let{sync:M,at:D}=Q[0];if($.getSyncParameter(M,$.SYNC_STATUS)!==$.SIGNALED&&performance.now()-D<5000)break;$.deleteSync(M),Q.shift()}return Q.length>J}}}import*as f2 from"three";import*as l5 from"three";var h5={"art/3d/campus-first.bin.gz":{revision:"fda55b3ee654c899",scale:0.06,sha:"db1303053fd512be",source:"art/3d/catalog.json",triangles:29545},"art/3d/geography-first.webp":{revision:"07bd14759bd7e4b4",sha:"542c60bfadc7cb0a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"8612b568710a4b24",sha:"0dd21f9a2eaaec27",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"85965cd9deb3eecf",sha:"381e8d171cccb149",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"edfa7e68cc0e92b7",sha:"d9a711e10e07da7f",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"0e355544d0266bf1",sha:"3848968e363a1bb8",source:"art/tsinghua/terrain.dat"}};var S0=250,t3=0,u5=0,q0=0,p5=-1/0,c3=new Set;function m5(){p5=performance.now()}function c5(){let $=performance.now();for(let J of c3)if($-J.seen>2000)c3.delete(J);return c3.size>0}function j0($){if($>250)t3=3,u5=performance.now()+Math.min(30000,Math.max(2000,3*$));else t3=Math.max(0,t3-1)}function z0($){q0=Math.max(q0,performance.now()+$)}var R0=0;try{new PerformanceObserver(($)=>{for(let J of $.getEntries())if(J.duration>=500)R0=Math.max(R0,J.startTime+J.duration+Math.min(20000,4*J.duration))}).observe({type:"longtask"})}catch{}function G3(){let $=performance.now();return t3>0&&$<u5||$<q0||$<R0}function R3($,J,Q){if(d6($,J,Q)>=Q)return c3.delete($),Q;return $.seen=performance.now(),c3.add($),$.progress}function d6($,J,Q){if($.last===void 0)return $.first=J,$.last=J,$.elapsed=0,$.progress=G3()?Q:0;let M=J-$.last;if(M>250||$.first<=p5)return Q;return $.elapsed=($.elapsed||0)+Math.min(50,Math.max(0,M)),$.last=J,$.progress=Math.max($.elapsed,Math.max(0,J-$.first)*Q/Math.max(1000,Q))}function F8($,J){let Q=globalThis.campusEarly,M=Q?.get($);if(M)return Q.delete($),M;return fetch($,J)}function k0($){let J=h5[$]?.revision;return J?$+"?v="+J:$}function S3($){let J=k0($);return globalThis.campusEarly?.has(J)?J:null}function e3(){let $;return{promise:new Promise((Q)=>{$=Q}),open:$}}var o5=e3(),n5=e3(),i5=e3(),$0=o5.promise,g8=n5.promise,l6=i5.promise;function s5(){n5.open()}var D3=g8.then(()=>a8()),r5=e3(),j3=r5.promise.then(()=>a8());function a5(){r5.open()}function t5(){o5.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function e5(){i5.open()}var a8=()=>l6.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)})),d5=Promise.resolve();function N3($){let J=d5.then(()=>new Promise((Q)=>{if(!c5()||document.hidden){setTimeout(Q,0);return}m5(),requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(Q,0)))})).then($);return d5=J.catch(()=>{}),J}async function o6($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let Q=URL.createObjectURL($);try{let M=new Image;return M.src=Q,await M.decode(),M}finally{URL.revokeObjectURL(Q)}}async function B8($,{priority:J,cache:Q,flipY:M=!1}={}){let D={...J&&{priority:J},...Q&&{cache:Q}},Y=await(J||Q?fetch($,D):F8($));if(!Y.ok)throw Error($+" "+Y.status);let W=await o6(await Y.blob(),M),H=new l5.Texture(W);return H.flipY=M&&!(globalThis.ImageBitmap&&W instanceof ImageBitmap),H.needsUpdate=!0,H}import*as T8 from"three";function d3($,J,Q,M){let D=Q.reduce((B,S)=>B+S.position.length/3,0),Y=Object.fromEntries(Object.entries(M).map(([B,S])=>[B,new Float32Array(D*S)])),W=Object.fromEntries(Object.entries(Y).map(([B,S])=>[B,new T8.BufferAttribute(S,M[B])])),H=()=>{let B=new T8.BufferGeometry;for(let[S,C]of Object.entries(W))B.setAttribute(S,C);return B},G=[],I=Y.position,F=new T8.Vector3,Z=0;for(let B of Q){let S=B.position.length/3;for(let[U,q]of Object.entries(Y))q.set(B[U],Z*M[U]);let C=H();C.setDrawRange(Z,S);let E=C.boundingBox=new T8.Box3;for(let U=Z;U<Z+S;U++)E.expandByPoint(F.fromArray(I,U*3));C.boundingSphere=E.getBoundingSphere(new T8.Sphere);let N=new T8.Mesh(C,J);$.add(N),G.push(N),Z+=S}let _=H();_.boundingBox=G.reduce((B,S)=>B.union(S.geometry.boundingBox),new T8.Box3),_.boundingSphere=_.boundingBox.getBoundingSphere(new T8.Sphere);let V=new T8.Mesh(_,J);return V.visible=!1,$.add(V),{setWide(B){if(V.visible===B)return;V.visible=B;for(let S of G)S.visible=!B}}}var w0=null;function $7($){w0=$}function t8($,J){if(!w0){J();return}let Q=!1,M=()=>{if(!Q)Q=!0,J()};w0($).then(M,M)}var e8=-1,J0=-0.5,J7=2.5;import*as f8 from"three";var Z0=0.215,X0=0.27,$3=0.4,v0=0.28,n6={concrete:0,asphalt:1};function Z7({roads:$,kerbs:J,beds:Q,frames:M,aprons:D},Y,W){let H=[],G=[],I=[],F=[],Z=([E,N],U)=>[E,Y(E,N)+U,N];function _(E,N,U,q,T,P=[0,1,0],k=[[0,0],[0,0],[0,0],[0,0]]){let h=[E,N,U,q];for(let x of[0,1,2,0,2,3])H.push(...h[x]),G.push(...P),I.push(...k[x],k.half||0),F.push(T)}function V(E,N){let U=E[Math.max(0,N-1)],q=E[Math.min(E.length-1,N+1)],T=Math.hypot(q[0]-U[0],q[1]-U[1])||1;return[-(q[1]-U[1])/T,(q[0]-U[0])/T]}let B=(E,N,U)=>[E[0]+N[0]*U,E[1]+N[1]*U];for(let E of $){let N=E.from;for(let U=1;U<E.line.length;U++){let q=E.line[U-1],T=E.line[U],P=V(E.line,U-1),k=V(E.line,U),h=N+Math.hypot(T[0]-q[0],T[1]-q[1]);for(let[x,o]of[[-E.half,0],[0,E.half]]){let W1=[[N,x],[h,x],[h,o],[N,o]];W1.half=E.half,_(Z(B(q,P,x),Z0),Z(B(T,k,x),Z0),Z(B(T,k,o),Z0),Z(B(q,P,o),Z0),n6[E.surface],[0,1,0],W1)}N=h}}for(let E of Q)for(let N=1;N<E.length;N++)_(Z(E[N-1][0],X0),Z(E[N][0],X0),Z(E[N][1],X0),Z(E[N-1][1],X0),2);function S(E,N){for(let U=1;U<E.length;U++){let q=E[U-1],T=E[U],P=V(E,U-1),k=V(E,U),h=B(q,P,N*v0),x=B(T,k,N*v0);_(Z(q,0.1),Z(T,0.1),Z(T,$3),Z(q,$3),3,[-N*P[0],0,-N*P[1]]),_(Z(q,$3),Z(T,$3),Z(x,$3),Z(h,$3),3),_(Z(h,0.1),Z(x,0.1),Z(x,$3),Z(h,$3),3,[N*P[0],0,N*P[1]])}for(let[U,q]of[[0,1],[E.length-1,-1]]){let T=V(E,U),P=E[U],k=B(P,T,N*v0);_(Z(P,0.1),Z(k,0.1),Z(k,$3),Z(P,$3),3,[-T[1]*q,0,T[0]*q])}}for(let E of J){let N=E[E.length>>1],U=V(E,E.length>>1),q=1/0,T=null;for(let P of $)for(let k of P.line){let h=(k[0]-N[0])**2+(k[1]-N[1])**2;if(h<q)q=h,T=k}S(E,(N[0]-T[0])*U[0]+(N[1]-T[1])*U[1]>0?1:-1)}for(let E of Q)for(let[N,U]of[[0,1],[E.length-1,E.length-2]]){let[q,T]=E[N],[P]=E[U],k=Math.hypot(T[0]-q[0],T[1]-q[1])||1,h=[-(T[1]-q[1])/k,(T[0]-q[0])/k];S([q,T],(P[0]-q[0])*h[0]+(P[1]-q[1])*h[1]>0?1:-1)}for(let E of D)_(...E.map((N)=>Z(N,0.205)),1);for(let E of M)for(let N=0;N<4;N++){let U=E[N],q=E[(N+1)%4],T=V([U,q],0),k=Math.ceil(Math.hypot(q[0]-U[0],q[1]-U[1])/4),h=(x)=>[U[0]+(q[0]-U[0])*x,U[1]+(q[1]-U[1])*x];for(let x=0;x<k;x++){let o=h(x/k),W1=h((x+1)/k);_(Z(B(o,T,-0.06),0.14),Z(B(W1,T,-0.06),0.14),Z(B(W1,T,0.06),0.14),Z(B(o,T,0.06),0.14),4)}}let C=new f8.BufferGeometry;return C.setAttribute("position",new f8.Float32BufferAttribute(H,3)),C.setAttribute("normal",new f8.Float32BufferAttribute(G,3)),C.setAttribute("lane",new f8.Float32BufferAttribute(I,3)),C.setAttribute("kind",new f8.Float32BufferAttribute(F,1)),new f8.Mesh(C,new f8.ShaderMaterial({uniforms:W,side:f8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-2,vertexShader:`attribute vec3 lane;attribute float kind;varying vec3 p,vNormal,vLane;varying float vKind;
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`}))}var X7="art/tsinghua/";async function z3($){return n2(X7+$+".json",{options:{cache:"no-cache"},fetcher:F8})}async function Q7(){await g8;let[$,J,Q,M]=await Promise.all([n2(X7+"street-mesh.bin.gz",{read:"blob"}),z3("field-lines"),z3("oneway"),z3("road-sections")]),D=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(D.length%7)throw Error("Incomplete regional pavement mesh");return{packed:D,lines:J,directions:Q,sections:M}}function Y7($,J,Q,M){let D=new f2.Group,Y=new Map,W=null,H=!1,G=()=>new f2.BufferGeometry().setAttribute("position",new f2.Float32BufferAttribute([],3)),I=2,F={value:0},Z=new f2.Vector2,_=new f2.MeshBasicMaterial({color:14737102,side:f2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,transparent:!0,depthWrite:!1,blending:f2.CustomBlending,blendEquation:f2.AddEquation,blendSrc:f2.SrcAlphaFactor,blendDst:f2.OneMinusSrcAlphaFactor,blendSrcAlpha:f2.ZeroFactor,blendDstAlpha:f2.OneFactor});_.onBeforeCompile=(C)=>{C.uniforms.linePixel=F,C.vertexShader=C.vertexShader.replace("void main() {",`attribute vec3 across;uniform float linePixel;varying float vCover;
void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float hw=length(across),need=.5*${I.toFixed(2)}*linePixel;vCover=1.;
        if(hw>0. && hw<need){transformed+=across*(need/hw-1.);vCover=hw/need;}`),C.fragmentShader=C.fragmentShader.replace("void main() {",`varying float vCover;
void main() {`).replace("vec4 diffuseColor = vec4( diffuse, opacity );","vec4 diffuseColor = vec4( diffuse, opacity*vCover );")};let V=new f2.Mesh(G(),_);V.onBeforeRender=(C,E,N)=>{if(!N.isOrthographicCamera){F.value=0;return}let U=C.getRenderTarget(),q=U?U.height:C.getDrawingBufferSize(Z).y;F.value=(N.top-N.bottom)/N.zoom/Math.max(1,q)};let B=new f2.Mesh(G(),new f2.MeshBasicMaterial({color:16772013,side:f2.DoubleSide}));B.visible=!1,D.add(B),$.add(D,V),Promise.all([Q,a8()]).then(([C])=>N3(()=>S(C))).catch((C)=>console.error("Regional streets",C));function S({packed:C,lines:E,directions:N,sections:U}){let q=new f2.ShaderMaterial({uniforms:J.thematic,side:f2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${K8}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let h=0;h<C.length;h+=7){let x=C[h+6],o=Math.floor(C[h]/24000)+","+Math.floor(C[h+1]/24000);if(!Y.has(o))Y.set(o,{pos:[],kind:[]});let W1=Y.get(o);for(let X1=0;X1<3;X1++){let m=C[h+X1*2]/100,w=C[h+X1*2+1]/100,g=x===1?0.19:x===2?0.11:x===3?0.13:0.23+(x-4)*0.035;W1.pos.push(m,J.height(m,w)+g,w),W1.kind.push(x)}}if(Y.size)W=d3(D,q,[...Y.values()].map((h)=>({position:h.pos,roadType:h.kind})),{position:3,roadType:1}),W.setWide(H),D.add(Z7(U,J.height,J.thematic)),D.traverse((h)=>{if(h.isMesh)h.renderOrder=J0});let T=[],P=[];for(let h of E)for(let x=1;x<h.length;x++){let e=function(i,I1){let U1=o[0]+(W1[0]-o[0])*i+m*I1,J1=o[1]+(W1[1]-o[1])*i+w*I1;return[U1,J.height(U1,J1)+0.06,J1]},o=h[x-1],W1=h[x],X1=Math.hypot(W1[0]-o[0],W1[1]-o[1]);if(X1<0.01)continue;let m=(W1[1]-o[1])*0.09/X1,w=(o[0]-W1[0])*0.09/X1,g=Math.ceil(X1/3);for(let i=0;i<g;i++){let I1=i/g,U1=(i+1)/g;for(let J1 of[e(I1,-1),e(U1,-1),e(U1,1),e(I1,-1),e(U1,1),e(I1,1)])T.push(...J1);for(let J1 of[-1,-1,1,-1,1,1])P.push(m*J1,0,w*J1)}}V.geometry.dispose(),V.geometry=new f2.BufferGeometry,V.geometry.setAttribute("position",new f2.Float32BufferAttribute(T,3)),V.geometry.setAttribute("across",new f2.Float32BufferAttribute(P,3));let k=[];for(let[h,x,o,W1]of N)for(let[X1,m]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let w=h+X1*o-m*W1,g=x+X1*W1+m*o;k.push(w,J.height(w,g)+0.53,g)}B.geometry.dispose(),B.geometry=new f2.BufferGeometry,B.geometry.setAttribute("position",new f2.Float32BufferAttribute(k,3)),M()}return{roads:D,sports:V,guide:B,setWide(C){H=C,W?.setWide(C)}}}import*as V8 from"three";var K7=1.5,i6=0.55,u8=0.85,k3=1.5;function s6($){let J=new DataView($),Q=J.getInt32(0,!0),M=[],D=4;for(let Y=0;Y<Q;Y++){let W=J.getUint16(D,!0),H=J.getUint8(D+2),G=J.getUint8(D+3),I=J.getUint8(D+4),F=J.getUint8(D+5)/8;D+=6;let Z=J.getInt32(D,!0),_=J.getInt32(D+4,!0);D+=8;let V=[[Z/4,_/4]];for(let S=1;S<W;S++)Z+=J.getInt16(D,!0),_+=J.getInt16(D+2,!0),D+=4,V.push([Z/4,_/4]);let B=new Uint8Array($,D,W-1).slice();D+=W-1,M.push({points:V,cls:H,lanes:G,oneway:I&1,layer:I>>1&7,over:I>>4&1,inner:I>>5&1,link:I>>6&1,half:F,marks:B})}for(let Y=J.getInt32(D,!0),W=D+4;Y>0;Y--){let H=M[J.getInt32(W,!0)],G=H.points.length;W+=4,H.lift=Array.from({length:G},(I,F)=>J.getUint16(W+2*F,!0)/100),W+=2*G,H.edges=new Uint8Array($,W,G-1),W+=G-1}return M}async function H7(){await g8;let $=await n2("art/environment/city-streets.bin.gz",{read:"blob"});return s6(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function V7($,J,Q,M,D,Y,W=Y){let H={...M.thematic,viewport:{value:new V8.Vector2(1,1)},depthScale:{value:0.0001}},G=new V8.ShaderMaterial({uniforms:H,side:V8.DoubleSide,vertexShader:`
    uniform vec2 viewport;
    attribute vec2 miter;attribute vec4 road;attribute vec3 meta;
    varying vec3 p;varying vec2 lateral;varying vec3 info;varying float along,mark;
    void main(){
      float hw=road.x,side=road.y;
      vec3 m=vec3(miter.x,0.,miter.y);
      vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(position+m,1.);
      // Pixels per metre across the road (the miter vector is ≥ 1 m long): the ribbon is the
      // carriageway plus a margin of ${K7} px for the fragment shader's box filter.
      float ppm=max(length((b.xy/b.w-a.xy/a.w)*viewport*.5),1e-4);
      float reach=hw+${K7}/ppm;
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
    }`}),I=new V8.Mesh(new V8.BufferGeometry,G);I.frustumCulled=!1,I.visible=!1;let F={position:[],normal:[]},Z=new V8.Mesh(new V8.BufferGeometry,new V8.ShaderMaterial({uniforms:H,side:V8.DoubleSide,vertexShader:`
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
    }`}));Z.layers.enable(2),Z.visible=!1,$.add(Z),Z.onBeforeRender=(C,E,N)=>{if(N.layers.mask===4&&N.matrixWorld.elements[9]>0.9999)Z.geometry.setDrawRange(0,0)},Z.onAfterRender=()=>Z.geometry.setDrawRange(0,1/0);let _=new V8.Vector2;I.onBeforeRender=(C,E,N)=>{C.getDrawingBufferSize(_);let U=C.getRenderTarget();if(U)_.set(U.width,U.height);H.viewport.value.copy(_),H.depthScale.value=0.2/Math.max(1,N.far-N.near)},$.add(I),Promise.all([D,a8()]).then(([C])=>N3(()=>V(C))).catch((C)=>console.error("City streets",C));function V(C){let[E,N,U,q]=Q,T=[],P=[],k=[],h=[],x=[],o=new Map,W1=(w)=>w.join();for(let w of C)if(w.lift)for(let[g,e,i]of[[w.points[0],w.points[1],1],[w.points.at(-1),w.points.at(-2),-1]]){let I1=Math.hypot(e[0]-g[0],e[1]-g[1]),U1=W1(g);if(!o.has(U1))o.set(U1,[]);o.get(U1).push({r:w,dir:[(e[0]-g[0])*i/I1,(e[1]-g[1])*i/I1]})}let X1=(w,g,e)=>{let i=w.lift&&(o.get(W1(g))||[]).filter((I1)=>I1.r!==w&&I1.r.half===w.half&&I1.dir[0]*e[0]+I1.dir[1]*e[1]>0.8);return i?.length===1?i[0].dir:null};for(let w of C){let g=[],e=[];for(let r=1;r<w.points.length;r++){let[a,L1]=w.points[r-1],[M1,B1]=w.points[r],y1=Math.hypot(M1-a,B1-L1),J2=Math.max(a,M1)>E-50&&Math.min(a,M1)<U+50&&Math.max(L1,B1)>N-50&&Math.min(L1,B1)<q+50,s1=w.lift?1:Math.max(1,Math.ceil(y1/(J2?12:400)));for(let U2=r===1?0:1;U2<=s1;U2++)if(g.push([a+(M1-a)*U2/s1,L1+(B1-L1)*U2/s1]),U2>0)e.push(w.marks[r-1])}if(g.length<2)continue;let i=[0];for(let r=1;r<g.length;r++)i.push(i[r-1]+Math.hypot(g[r][0]-g[r-1][0],g[r][1]-g[r-1][1]));let I1=g.map(([r,a])=>J(r,a)),U1=new Float32Array(g.length);for(let r=1;r<g.length;r++){let[a,L1]=g[r-1],[M1,B1]=g[r],y1=i[r]-i[r-1],J2=Math.ceil(y1/3),s1=0;if(y1<60)for(let U2=1;U2<J2;U2++){let e1=U2/J2;s1=Math.max(s1,J(a+(M1-a)*e1,L1+(B1-L1)*e1)-(I1[r-1]+(I1[r]-I1[r-1])*e1))}U1[r-1]=Math.max(U1[r-1],s1),U1[r]=Math.max(U1[r],s1)}if(w.lift)for(let r=0;r<g.length;r++)I1[r]+=w.lift[r],U1[r]*=Math.max(0,1-2*w.lift[r]);let J1=w.half,b1=(r,a)=>{let L1=a[0]-r[0],M1=a[1]-r[1],B1=Math.hypot(L1,M1)||1;return[L1/B1,M1/B1]},p=b1(g[0],g[1]),H1=b1(g.at(-2),g.at(-1)),x1=[],E1=g.length-1,m1=X1(w,g[0],p),M2=X1(w,g[E1],H1),t1=(r,a)=>w.lift&&w.lift[r]>0.3?(I1[r]+U1[r]-I1[a]-U1[a])/Math.max(1,Math.abs(i[r]-i[a]))*J1-0.03:0;x1.push([g[0][0]-p[0]*J1,g[0][1]-p[1]*J1,I1[0]+U1[0]+t1(0,1),-p[1],p[0],-J1]);for(let r=0;r<=E1;r++){let a=r?b1(g[r-1],g[r]):m1||p,L1=r<E1?b1(g[r],g[r+1]):M2||H1,M1=-(a[1]+L1[1]),B1=a[0]+L1[0],y1=Math.hypot(M1,B1);if(y1<0.001)M1=-a[1],B1=a[0];else M1/=y1,B1/=y1;let J2=Math.max(0.5,M1*-a[1]+B1*a[0]);x1.push([g[r][0],g[r][1],I1[r]+U1[r],M1/J2,B1/J2,i[r]])}x1.push([g[E1][0]+H1[0]*J1,g[E1][1]+H1[1]*J1,I1[E1]+U1[E1]+t1(E1,E1-1),-H1[1],H1[0],i[E1]+J1]);for(let r=1;r<x1.length;r++){if(r===1&&m1||r===x1.length-1&&M2)continue;let a=r===1||r===x1.length-1?0:e[r-2],L1=T.length/3;for(let[M1,B1,y1,J2,s1,U2]of[x1[r-1],x1[r]])for(let e1 of[-1,1])T.push(M1,y1,B1),P.push(J2,s1),k.push(w.half,e1,U2,a),h.push(w.lanes,w.oneway,w.cls+4*w.layer+32*(w.over||w.inner)+64*w.link);x.push(L1,L1+1,L1+2,L1+1,L1+3,L1+2)}if(w.lift)S(w,x1)}let m=I.geometry;if(m.setAttribute("position",new V8.Float32BufferAttribute(T,3)),m.setAttribute("miter",new V8.Float32BufferAttribute(P,2)),m.setAttribute("road",new V8.Float32BufferAttribute(k,4)),m.setAttribute("meta",new V8.Float32BufferAttribute(h,3)),m.setIndex(x),F.position.length){let w=Z.geometry;w.setAttribute("position",new V8.Float32BufferAttribute(F.position,3)),w.setAttribute("normal",new V8.Float32BufferAttribute(F.normal,3)),w.computeBoundingSphere(),Z.visible=!0}I.visible=!0,W(),Y()}function B(C,E,N,U,q){for(let T of[C,E,N,E,U,N])F.position.push(...T),F.normal.push(...q)}function S(C,E){let N=(P,k,h)=>{let x=E[P+1];return[x[0]+x[3]*k,h,x[1]+x[4]*k]},U=(P)=>E[P+1][2],q=C.layer>0,T=C.half+i6;for(let P=0;P<C.edges.length;P++){let k=C.edges[P],h=U(P),x=U(P+1);if(Math.max(C.lift[P],C.lift[P+1])<0.3)continue;let o=k&1?-T:-C.half,W1=k&2?T:C.half;if(B(N(P,o,h-0.06),N(P,W1,h-0.06),N(P+1,o,x-0.06),N(P+1,W1,x-0.06),[0,1,0]),q)B(N(P,o,h-k3),N(P,W1,h-k3),N(P+1,o,x-k3),N(P+1,W1,x-k3),[0,-1,0]);for(let[X1,m]of[[1,-1],[2,1]]){if(!(k&X1))continue;let w=[E[P+1][3]*m,0,E[P+1][4]*m],g=Math.hypot(w[0],w[2]);w[0]/=g,w[2]/=g;let e=(T-0.35)*m,i=T*m,I1=(b1,p)=>{if(q)return p-k3;let H1=N(b1,i,0);return Math.min(p,J(H1[0],H1[2]))-0.5};B(N(P,e,h+u8),N(P,i,h+u8),N(P+1,e,x+u8),N(P+1,i,x+u8),[0,1,0]),B(N(P,i,h+u8),N(P,i,I1(P,h)),N(P+1,i,x+u8),N(P+1,i,I1(P+1,x)),w),B(N(P,e,h+u8),N(P,e,h-0.06),N(P+1,e,x+u8),N(P+1,e,x-0.06),[-w[0],0,-w[2]]);let U1=[E[P+2][0]-E[P+1][0],0,E[P+2][1]-E[P+1][1]],J1=Math.hypot(U1[0],U1[2]);if(!(P&&C.edges[P-1]&X1))B(N(P,e,h+u8),N(P,i,h+u8),N(P,e,h-0.06),N(P,i,h-0.06),[-U1[0]/J1,0,-U1[2]/J1]);if(!(C.edges[P+1]&X1))B(N(P+1,e,x+u8),N(P+1,i,x+u8),N(P+1,e,x-0.06),N(P+1,i,x-0.06),[U1[0]/J1,0,U1[2]/J1])}if(k&4){let X1=h-k3,m=E[P+1],w=[m[3],m[4]],g=[w[1],-w[0]],e=(I1,U1,J1,b1)=>{let p=(H1,x1,E1)=>[m[0]+w[0]*(I1+H1*U1)+g[0]*x1*0.6,E1,m[1]+w[1]*(I1+H1*U1)+g[1]*x1*0.6];for(let[H1,x1]of[[1,0],[-1,0],[0,1],[0,-1]]){let E1=H1?[H1,-1]:[-1,x1],m1=H1?[H1,1]:[1,x1];B(p(...E1,J1),p(...m1,J1),p(...E1,b1),p(...m1,b1),[w[0]*H1+g[0]*x1,0,w[1]*H1+g[1]*x1])}},i=J(m[0],m[1])-1;e(0,C.half*0.75,X1-0.9,X1);for(let I1 of C.half>4.5?[-C.half*0.5,C.half*0.5]:[0])e(I1,0.6,i,X1-0.9)}}}return{mesh:I,decks:Z}}import*as l1 from"three";function r6($,J,Q,M,D){let Y=document.createElement("canvas");Y.width=Y.height=$*2;let W=Y.getContext("2d");if(!W)return"none";W.scale(2,2),W.lineCap="round";let H=Q==="rain"||Q==="mixed"||Q==="hail",G=H?J?14800:10500:J?22500:16500,I=Math.round($*$*M/G),F=Math.ceil(Math.sqrt(I)),Z=Math.ceil(I/F);for(let _=0;_<I;_++){let V=(_%F+0.09+Math.random()*0.82)*$/F,B=(Math.floor(_/F)+0.12+Math.random()*0.7)*$/Z,S=0.65+Math.random()*0.35;if(W.globalAlpha=S,W.beginPath(),Q==="rain"||H&&_%3!==0){let C=(J?10:6)*S;W.moveTo(V,B),W.lineTo(V+C*0.16,B+C),W.lineWidth=J?1.1:0.9,W.strokeStyle=J?"#eaf3f986":D?"#bdd6e85c":"#cbdce672",W.stroke()}else W.arc(V,B,(Q==="grains"||Q==="hail"?1.1:J?1.9:1.25)*S,0,2*Math.PI),W.fillStyle=J?"#fffef0ec":"#dfecf5bb",W.fill()}return"url("+Y.toDataURL()+")"}function N7($,J){let Q=$.querySelector(".sky-wash"),M=matchMedia("(prefers-reduced-motion: reduce)"),D=new Map,Y="clear",W=!1,H=!1,G=!0;function I(){let{particles:F,rain:Z,snow:_}=I3[Y],V=G&&!W&&!document.hidden&&!M.matches&&F&&$.isConnected;if(V){let B=Y+(H?"-night":"");if(J.dataset.tile!==B){if(!D.has(B))D.set(B,[331,463].map((E,N)=>r6(E,N===1,F,(F==="rain"?0.75:0.45)+3.6*Math.max(Z*Z,_*_),H)));let[S,C]=D.get(B);J.style.setProperty("--far-particles",S),J.style.setProperty("--near-particles",C),J.dataset.tile=B,J.dataset.weather=["rain","hail"].includes(F)?"rain":"snow",J.dataset.heavy=String(_>0.8)}}J.hidden=!V}return document.addEventListener("visibilitychange",I),M.addEventListener("change",I),{update(F,Z,_,V){Y=F,H=Z<0.35,G=V,Q.hidden=!V;let B=I3[F],S=B.cloud>0.3||B.haze>0.7||B.snow>0.15||B.rain>0.25,C=(q,T,P)=>{return q=Math.min(1,Math.max(0,(q-T)/(P-T))),q*q*(3-2*q)},E=1-C(_,4,16),N=1-C(_,-4,0.5),U=1-C(_,-9,-4);Q.dataset.tone=S&&!H?B.snow>0.15?"snow":B.haze>0.7?"fog":B.rain>0.25?"rain":"cloud":"sky";for(let[q,T]of[["--golden",E],["--blue",N],["--night",S?1:U]])Q.style.setProperty(q,T.toFixed(3));I()},suspend(){W=!0,I()},resume(){W=!1,I()}}}var i2=l1.MathUtils.smoothstep,a6=[0.96,0.97,1.04],t6=[0.9,0.9,0.92],e6={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},$4=new l1.Vector3;function W7($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function M7($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var O3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function J4($){let J=T0($),{alt:Q}=$,M=1+0.6*(1-i2(Q,2,12))*(1-i2(-Q,1.5,7));if(M>1){for(let _ of["sky","ground"])J[_]=J[_].map((V)=>V*M);J.beam=J.beam.map((_)=>_*(1+(M-1)*0.5))}let D=i2(Q,3,14);if(D<=0)return B7(J,$);let Y=T0({...$,alt:Math.max(Q,55),daylight:1}),W=O3(J.beam),H=O3(Y.beam);if(W>0.0001&&H>0.0001)J.beam=J.beam.map((_,V)=>_+(Y.beam[V]*W/H-_)*0.85*D);let G=(_)=>O3(_.beam)*Math.max(0,Math.sin(Q*Math.PI/180))+O3(_.sky),I=Math.max(0,Math.sin(55*Math.PI/180)),F=O3(Y.beam)*I+O3(Y.sky),Z=1+(Math.min(1.25,Math.max(1,Math.sqrt(F/Math.max(0.05,G(J)))))-1)*D;for(let _ of["beam","sky","ground"])J[_]=J[_].map((V)=>V*Z);return B7(J,$)}var w3=($,J,Q)=>$.map((M,D)=>M+(J[D]-M)*Q);function B7($,{alt:J,cloud:Q,rain:M,snow:D,haze:Y}){let W=Math.max(0,1-Q*1.6)*Math.max(0,1-M*2)*Math.max(0,1-D*2)*(1-0.5*Y),H=i2(J,-8,-3.5)*(1-i2(J,9,22))*W;if(H<=0)return $;let G=Math.min(1,Math.max(0,(J-0.5)/14)),I=[1,0.56+0.35*G,0.27+0.5*G**1.3],F=O3(I),Z=(1+0.32*i2(J,0,8))*i2(J,-1,3)*(1-Q*0.94),_=I.map((S)=>S/F*Z),V=w3(w3([0.38,0.46,0.64],[0.44,0.46,0.55],i2(J,-2.5,0.5)),[0.36,0.41,0.52],i2(J,1,6)),B=V.map((S,C)=>S*[0.66,0.63,0.55][C]+_[C]*0.2*[1,0.93,0.8][C]);return{beam:w3($.beam,_,H),sky:w3($.sky,V,H),ground:w3($.ground,B,H)}}function Z4({alt:$,cloud:J,rain:Q,snow:M,haze:D}){let Y=Math.max(0,1-J*1.6)*Math.max(0,1-Q*2)*Math.max(0,1-M*2),W=i2($,-3.5,0.5)*(1-i2($,7,18))*Y*(1+0.6*D);return w3([1,0.55,0.3],[1,0.78,0.52],i2($,-2,10)).map((H)=>H*W*(0.1+0.06*(1-i2($,2,9))))}function G7($,J,Q,M,D,Y,W,H,G){let I=N7(H("view"),H("precipitation")),F=l3(),Z=F.date,_=F.minutes,V="clear",B=!0,S=!0,C=!0,E=null,N,U=null,q=0,T=!0,P=0,k=null,h=!1,x="campus-weather-beijing-v2";try{let Z1=JSON.parse(localStorage.getItem(x));if(Z1)k=g0(Z1)}catch{}let o=39.992,W1=116.304,X1="",m,w,g="",e=-1,i=new l1.Color,I1=new l1.Color(2898514),U1=new l1.Color(15197654),J1=new l1.Color(11197178),b1=new l1.Color(14411241),p=new l1.Color(13547952),H1=new l1.Color(14861988),x1=new l1.Color(4874902),E1=new l1.Color,m1=()=>Math.min(u2().shadowSize,J.capabilities.maxTextureSize),M2=m1(),t1=new l1.WebGLRenderTarget(M2,M2,{minFilter:l1.NearestFilter,magFilter:l1.NearestFilter,generateMipmaps:!1}),r=new l1.OrthographicCamera;r.layers.set(2);let a=new l1.MeshDepthMaterial({depthPacking:l1.RGBADepthPacking,side:l1.DoubleSide}),L1=w5(J,z1,a);D8(()=>{C=!0,Y()});let M1=new l1.Color(16777215),B1=new l1.Vector3(760,0,-900),y1=new l1.DataTexture(new Uint8Array([255,255,255,255]),1,1);y1.needsUpdate=!0;let J2=H("view").querySelector(".sky-wash"),s1,U2=[],e1=[],j1=0,C1=1,Q1=!1,G1="",t,g1=new l1.Vector3;for(let Z1 of[M.bounds[0],M.bounds[2]])for(let D1 of[M.bounds[1],M.bounds[3]])for(let O of[-20,150])U2.push(new l1.Vector3(Z1,O,D1));z1.envShadow.value=t1.texture,z1.envMapSize.value=M2,z1.envShadowNear.value=y1;let N2=new l1.OrthographicCamera;N2.layers.set(2);let Z2=()=>u2().shadowSize>=2048?Math.min(u2().shadowSize,J.capabilities.maxTextureSize):0,L2=null,W2="",X2=0,k2=!1,r2=[],p2=200,Q2=new l1.Matrix4,Y2=0,k1=0,O2=250,H2=[],K=!1,L=!1,b=!1,K1=0,$1="",P1=new l1.Scene,d=new l1.OrthographicCamera(-1,1,1,-1,0,1),c=new l1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});P1.add(new l1.Mesh(new l1.PlaneGeometry(2,2),c)),P1.children[0].frustumCulled=!1;let f1=[],V2=!1,d1=0,q1=(Z1,D1)=>new l1.WebGLRenderTarget(Z1,D1,{minFilter:l1.NearestFilter,magFilter:l1.NearestFilter,generateMipmaps:!1});function b2(Z1,D1){let O=f1.findIndex((z)=>z.width===Z1&&z.height===D1);return O>=0?f1.splice(O,1)[0]:q1(Z1,D1)}function A(Z1){f1.push(Z1);while(f1.length>3)f1.shift().dispose()}function R(){if(!V2||J.getContext().isContextLost())return;let Z1=[t1.width,Z2(),u2().ambientOcclusion?1024:0].filter(Boolean),D1=J.getRenderTarget();for(let O of Z1){if(f1.filter((y)=>y.width===O).length+H2.filter((y)=>y.staging.width===O).length>=Z1.filter((y)=>y===O).length)continue;let z=q1(O,O);J.setRenderTarget(z),J.clear(),A(z)}J.setRenderTarget(D1),J.getContext().flush()}function v(Z1,D1){if(!K){for(let z=H2.length-1;z>=0;z--)if(H2[z].into===Z1)A(H2[z].staging),H2.splice(z,1);D1(Z1);return}let O=H2.find((z)=>z.into===Z1);if(!O)O={into:Z1,staging:b2(Z1.width,Z1.height)},H2.push(O);O.elapsed=0,O.last=void 0,D1(O.staging)}function f(){if(!H2.length)return;let Z1=performance.now(),D1=J.getRenderTarget(),O=J.autoClear;J.autoClear=!1;for(let z=H2.length-1;z>=0;z--){let y=H2[z],n=Math.min(1,R3(y,Z1,O2)/O2);if(c.uniforms.source.value=y.staging.texture,c.uniforms.level.value=n,J.setRenderTarget(y.into),J.render(P1,d),n>=1)A(y.staging),H2.splice(z,1)}if(J.setRenderTarget(D1),J.autoClear=O,H2.length&&!K1)K1=requestAnimationFrame(()=>{K1=0,Y()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:H2.length,near:W2,region:G1,texel:z1.envShadowTexel.value,fade:z1.envNearInfo.value.w});let u=new l1.Vector3,V1=new l1.Vector3,T1=new l1.Vector3,s=new l1.Vector3;D8(()=>{let Z1=Z2();if(L2&&L2.width!==Z1)L2.dispose(),L2=null,W2="",z1.envNearInfo.value.z=0,z1.envShadowNear.value=y1,Y();let D1=m1();if(V2=!1,D1===t1.width)return;t1.setSize(D1,D1),z1.envMapSize.value=D1,C=!0,Y()});let N1=null,S1=null;function o1(){N1??=g8.then(()=>Promise.all([B8("art/environment/lamps.webp?v=2"),A2()])).then(([Z1])=>{Z1.format=l1.RedFormat,z1.envLampMap.value=Z1,Y()},(Z1)=>{N1=null,console.warn("Lamp map",Z1)})}let[n1,A1,c1,F1]=M.bounds;z1.envLampBounds.value.set(n1,A1,c1-n1,F1-A1);let $2=new l1.BufferGeometry;$2.setAttribute("position",new l1.Float32BufferAttribute(M.lamps.flatMap(([Z1,D1])=>[Z1,D(Z1,D1)+5.2,D1]),3));let P2=new l1.Points($2,new l1.ShaderMaterial({uniforms:z1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.+projectionMatrix[1][1]*200.,2.,8.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.70,.42),vec3(1.,.88,.68),core),envDark*(.60-.545*smoothstep(300.,1500.,envSpan))*(.70*core+.26*glow));}"}));$.add(P2);function A2(){return n2("art/environment/city-lamps.json").then(({lamps:Z1})=>{let D1=new l1.BufferGeometry;D1.setAttribute("position",new l1.Float32BufferAttribute(Z1.flatMap(([z,y])=>[z,D(z,y)+5.2,y]),3));let O=P2.material.clone();O.uniforms=z1,O.vertexShader=O.vertexShader.replace("clamp(2.+projectionMatrix[1][1]*200.,2.,8.)","clamp(2.+projectionMatrix[1][1]*110.,2.,5.)"),O.fragmentShader=O.fragmentShader.replace("gl_FragColor=vec4(","gl_FragColor=vec4(1.,1.,1.,.6)*vec4("),S1=new l1.Points(D1,O),S1.visible=P2.visible,$.add(S1),Y()})}function E2(){w=x0(Z,_,o,W1);let Z1=Z+" "+o.toFixed(3)+" "+W1.toFixed(3);if(Z1!==X1)X1=Z1,m=U7(Z,o,W1),H("env-transit").textContent="太阳正午 "+_3(m[2])+"　高度 "+x0(Z,m[2],o,W1).apparent.toFixed(1)+"°";let D1=w.apparent,O=i2(D1,-8,5),z=1-i2(D1,1,29),y=I3[V],n=U??y.cloud,_1=y.rain,w1=y.snow,u1=y.haze;if(E){let c2=i2(performance.now()-E.start,0,6000);if(n=l1.MathUtils.lerp(E.from.x,n,c2),_1=l1.MathUtils.lerp(E.from.y,_1,c2),w1=l1.MathUtils.lerp(E.from.z,w1,c2),u1=l1.MathUtils.lerp(E.from.w,u1,c2),clearTimeout(N),c2<1&&G()&&!document.hidden)N=setTimeout(E2,450);else E=null}if(T&&Number.isFinite(k?.bearing)&&Number.isFinite(k.wind)){let c2=k.bearing*Math.PI/180;z1.envWind.value.set(-Math.sin(c2),Math.cos(c2),k.wind)}else z1.envWind.value.set(0.86,0.51,2.5);let K2=i2(D1,4,35),r1=(Date.parse(Z+"T12:00Z")-Date.parse(Z.slice(0,4)+"-01-01T12:00Z"))/86400000+1,G2=r1>=355||r1<=46;z1.envIce.value=Number(G2||!T&&V==="heavySnow");let g2=J4({alt:D1,cloud:n,rain:_1,snow:w1,haze:u1,day:r1,twilight:O,daylight:K2});z1.envSun.value.fromArray(w.direction),z1.envBeam.value.fromArray(g2.beam),z1.envSky.value.fromArray(g2.sky),z1.envGround.value.fromArray(g2.ground),z1.envGlow.value.fromArray(Z4({alt:D1,cloud:n,rain:_1,snow:w1,haze:u1}));let q2=i2(D1,-6,-1.5)*(1-i2(D1,2,9))*(1-n*0.82)*(1-u1*0.6);if(z1.envSky.value.x+=0.045*q2,z1.envSky.value.y+=0.012*q2,z1.envDark.value=1-i2(D1,-6,-0.5),z1.envDark.value>0.01)o1();let z2=1-i2(D1,-9,-2);if(z2>0)for(let[c2,a1]of[["envSky",a6],["envGround",t6]])z1[c2].value.set(...z1[c2].value.toArray().map((h2,C8)=>h2*(1-(1-a1[C8])*z2)));I.update(V,O,D1,S),H("view").parentElement.classList.toggle("night-ui",S&&D1<-1.5),z1.envWeather.value.set(n,_1,w1,u1);let m2=(Date.parse(Z+"T12:00Z")-Date.parse(Z.slice(0,4)+"-01-01T12:00Z"))/86400000+1,_8=i2(m2,68,114)*(1-i2(m2,285,325)),$8=i2(m2,64,90)*(1-i2(m2,99,135)),A8=i2(m2,245,295)*(1-i2(m2,306,331));z1.envPhenology.value.set(_8,$8,A8,1-_8),Q.season(_8,m2),i.copy(I1).lerp(J1,O).lerp(p,q2*0.53).lerp(b1,n*0.8*O);let G8=Math.max(0,1-n*1.6)*Math.max(0,1-_1*2)*Math.max(0,1-w1*2)*(1-0.5*u1);if(G8>0)E1.copy(I1).lerp(x1,i2(D1,-9,-4)).lerp(H1,i2(D1,-4,0.5)).lerp(J1,i2(D1,8,22)).lerp(b1,n*0.8*O),i.lerp(E1,G8);if($.background=S?i:U1,z1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),P2.visible=S&&z1.envDark.value>0.04,S1)S1.visible=P2.visible;H("env-date-value").textContent=Z,H("env-time-value").textContent=_3(_),H("env-date").value=Z,H("env-time").value=_3(_),H("env-slider").value=_,H("env-weather").value=T?"auto":V;for(let c2 of document.querySelectorAll("#env-weather-chips button"))c2.setAttribute("aria-pressed",String(c2.dataset.value===(T?"auto":V)));H("env-slider").style.setProperty("--progress",_/1439*100+"%"),H("env-live").setAttribute("aria-pressed",String(B)),H("env-sun").textContent="太阳高度 "+w.apparent.toFixed(1)+"°　方位 "+w.azimuth.toFixed(1)+"°",H("env-events").textContent="日出 "+_3(m[0])+"　日落 "+_3(m[1]),H("env-shadow-length").textContent=D1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(D1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let o8=S?Math.min(1,0.6+0.4*O):1;if(e!==o8)e=o8,$.traverse((c2)=>{if(c2.material?.isMeshBasicMaterial)c2.material.userData.dayColor??=c2.material.color.clone(),c2.material.color.copy(c2.material.userData.dayColor).multiplyScalar(o8**2)});let y8=[Z,_,Math.round(W1*10),Math.round(o*10),_8,S].join("/");C=C||y8!==g,g=y8,Y()}function w2(Z1=!1){let D1=S&&w.apparent>0;if(Z1){if(C||k2||L||H2.length||D1&&Q.version!==X2)Y();return}z1.envShadowOn.value=D1?1:0;let O=S&&u2().ambientOcclusion&&e1.length>0&&j1<=1280;z1.envAO.value=O&&Q1?C1:0,K=!1;let z=!b||performance.now()-Y2>p2&&!C;if(D1&&Q.version!==X2)if(X2=Q.version,K=z,z1.envNearInfo.value.z>0)W2="";else k2=!0;if(L&&!C)L=!1,K=z,C=k2=!0;else if(C)L=!1;if((C||k2)&&(D1||O)){let y=C;if(C=!1,k2=!1,O&&y){let n=K&&Q1;L1.render($,e1,1024,n?v:void 0),Q1=!0,z1.envAO.value=C1}if(D1)B2(),W2=""}if(D1)S2();else z1.envNearInfo.value.z=0;if(K=!1,f(),!V2&&D1)V2=!0,setTimeout(()=>(globalThis.requestIdleCallback||setTimeout)(R,{timeout:3000}),4000)}function F2(Z1,D1){let{background:O,overrideMaterial:z}=$,y=J.getRenderTarget();$.background=M1,$.overrideMaterial=a;let n=Q.group;if(n)n.visible=!1;if(J.setRenderTarget(Z1),J.render($,D1),n)n.visible=!0;$.overrideMaterial=z;let _1=z1.envShadow.value,w1=z1.envShadowNear.value;z1.envShadow.value=y1,z1.envShadowNear.value=y1,Q.renderShadow?.(J,$,D1),z1.envShadow.value=_1,z1.envShadowNear.value=w1,J.setRenderTarget(y),$.background=O}function S2(){let Z1=Z2(),D1=1/0,O=-1/0,z=1/0,y=-1/0;for(let G2 of r2)u.copy(G2).applyMatrix4(r.matrixWorldInverse),D1=Math.min(D1,u.x),O=Math.max(O,u.x),z=Math.min(z,u.y),y=Math.max(y,u.y);let n=r2.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(O-D1,y-z)))):1/0,_1=Z1>0?n/Z1/z1.envShadowTexel.value:1;if(_1>=0.75){z1.envNearInfo.value.z=0;return}z1.envNearInfo.value.w=i2(Math.log(0.75/_1),0,Math.log(1.875));let w1=n/8,u1=Math.round((D1+O)/2/w1)*w1,K2=Math.round((z+y)/2/w1)*w1,r1=n+"/"+u1+"/"+K2;if(r1!==W2||!L2){let G2=r1===$1&&L2;if(!L2)L2=new l1.WebGLRenderTarget(Z1,Z1,{minFilter:l1.NearestFilter,magFilter:l1.NearestFilter,generateMipmaps:!1});W2=$1=r1,N2.position.copy(r.position),N2.quaternion.copy(r.quaternion),N2.updateMatrixWorld(),Object.assign(N2,{left:u1-n/2,right:u1+n/2,bottom:K2-n/2,top:K2+n/2,near:r.near,far:r.far}),N2.updateProjectionMatrix(),z1.envNearMatrix.value.multiplyMatrices(N2.projectionMatrix,N2.matrixWorldInverse),z1.envShadowNear.value=y1,z1.envNearInfo.value.z=0;let g2=K;K=K&&Boolean(G2),v(L2,(q2)=>F2(q2,N2)),K=g2,z1.envShadowNear.value=L2.texture,z1.envNearInfo.value.x=Z1}z1.envNearInfo.value.z=1}function B2(){g1.copy(z1.envSun.value),r.position.copy(B1).addScaledVector(z1.envSun.value,6200),r.lookAt(B1),r.updateMatrixWorld();let Z1=new l1.Box3().setFromPoints((e1.length?e1:U2).map((y)=>y.clone().applyMatrix4(r.matrixWorldInverse))),D1=Math.max(Z1.max.x-Z1.min.x,Z1.max.y-Z1.min.y,1)*1.01/t1.width+4/t1.width,O=Math.floor((Z1.min.x-2)/D1)*D1,z=Math.floor((Z1.min.y-2)/D1)*D1;Object.assign(r,{left:O,right:O+D1*t1.width,bottom:z,top:z+D1*t1.height,near:Math.max(0.1,-Z1.max.z-5),far:-Z1.min.z+5}),r.updateProjectionMatrix(),z1.envShadowMatrix.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),z1.envShadowTexel.value=(r.right-r.left)/t1.width,v(t1,(y)=>F2(y,r))}function t2(){clearTimeout(N),E=null,q++,h=!1,U=null,H("env-report").replaceChildren(),H("weather-details").hidden=!0}function y2(){B=!1,E2(),W()}H("env-date").onchange=(Z1)=>{if(W7(Z1.target.value))Z=Z1.target.value;y2()},H("env-time").onchange=(Z1)=>{let D1=M7(Z1.target.value);if(D1!==null)_=D1;y2()},H("env-slider").oninput=(Z1)=>{_=Number(Z1.target.value),y2()},H("env-weather").onchange=(Z1)=>{if(t2(),T=Z1.target.value==="auto",T)P=0,E8();else V=Z1.target.value;E2(),W()},H("env-presets").onchange=(Z1)=>{if(Z1.target.value)Z=Z.slice(0,4)+"-"+e6[Z1.target.value],Z1.target.value="",y2()},H("env-live").onclick=()=>{if(B=!B,B)({date:Z,minutes:_}=l3());E2(),W()},H("env-noon").onclick=()=>{_=m[2],y2()},H("env-night").onclick=()=>{_=1260,y2()};function T2(Z1=""){let D1=H("env-report");if(!k){D1.textContent=Z1;return}V=k.key,U=k.cloud,H("weather-readings").replaceChildren(...k.measurements.flatMap(([y,n,_1])=>{let w1=document.createElement("dt"),u1=document.createElement("dd");return w1.textContent=y,u1.textContent=n+_1,[w1,u1]})),H("weather-details").hidden=!1;let z=document.createElement("a");z.href="https://open-meteo.com/en/docs",z.target="_blank",z.rel="noreferrer",z.textContent="Open-Meteo",D1.replaceChildren(z," · 校园网格 "+k.time.replace("T"," ")+" · "+k.label+" · "+k.temperature+" °C"+(Z1?" · "+Z1:""))}async function E8(){if(!T||!G()||document.hidden||h||Date.now()<P)return;h=!0;let Z1=++q;T2(k?"更新中":"正在读取校园网格天气…");try{let D1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),O=await fetch("https://api.open-meteo.com/v1/forecast?"+D1,{signal:AbortSignal.timeout(9000)});if(!O.ok)throw Error("weather");let{current:z}=await O.json();if(Z1!==q)return;let y=g0(z);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(y.key!==V||Math.abs(y.cloud-(U??I3[V].cloud))>0.03))E={from:z1.envWeather.value.clone(),start:performance.now()};k=y;try{localStorage.setItem(x,JSON.stringify(z))}catch{}P=Date.now()+900000,T2(),E2()}catch{if(Z1!==q)return;P=Date.now()+120000,T2(k?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(Z1===q)h=!1}}H("env-grid").onclick=()=>{t2(),T=!0,P=0,E8(),E2(),W()};let j2=H("env-button"),s2=H("env-panel");function Z8(Z1){Y0(s2,j2,Z1)}j2.onclick=()=>Z8(j2.getAttribute("aria-expanded")!=="true"),j2.addEventListener("keydown",(Z1)=>{if(Z1.key==="Escape")Z8(!1)}),H("view").parentElement.addEventListener("pointerdown",(Z1)=>{if(!s2.hidden&&!s2.contains(Z1.target)&&!j2.contains(Z1.target)&&!(Q0()&&Z1.target.closest("#orbit-canvas,#pins"))&&!Z1.target.closest(".zoom,.orientation"))Z8(!1)}),s2.addEventListener("keydown",(Z1)=>{if(Z1.key==="Escape")Z8(!1),j2.focus()});let b8=()=>{if(!G()||document.hidden)return;if(E8(),!B)return;let Z1=l3();if(Z1.date!==Z||Z1.minutes!==_)({date:Z,minutes:_}=Z1),E2()};return setInterval(b8,1e4),document.addEventListener("visibilitychange",b8),E2(),{renderShadow:w2,suspend(){I.suspend(),clearTimeout(d1),d1=setTimeout(()=>{V2=!1;for(let Z1 of f1.splice(0))Z1.dispose()},1e4),clearTimeout(N),E=null},resume(){clearTimeout(d1),I.resume()},invalidate(){C=!0,e=-1,E2()},recast(){L=!0,e=-1,E2()},motion(Z1){b=Z1},focus(Z1,D1){if(!Q2.equals(D1.matrixWorld)||D1.zoom!==k1)Q2.copy(D1.matrixWorld),k1=D1.zoom,Y2=performance.now();if(J2.dataset.tone==="sky"&&w.apparent<16&&w.apparent>-9){let q2=Math.atan2(D1.position.x-Z1.x,D1.position.z-Z1.z),z2=Math.cos(q2)*z1.envSun.value.x-Math.sin(q2)*z1.envSun.value.z,m2=Math.round(50+z2*64);if(m2!==s1)s1=m2,J2.style.setProperty("--sun-side",m2+"%")}let O=(D1.right-D1.left)/D1.zoom,z=(D1.top-D1.bottom)/D1.zoom;if(z1.envSpan.value=z,r2.length=0,D1.matrixWorld.extractBasis(V1,T1,s),s.negate(),s.y<-0.05)for(let q2 of[D1.left,D1.right])for(let z2 of[D1.top,D1.bottom])for(let m2 of[-4,30]){let _8=u.copy(D1.position).addScaledVector(V1,q2/D1.zoom).addScaledVector(T1,z2/D1.zoom);r2.push(_8.clone().addScaledVector(s,(Z1.y+m2-_8.y)/s.y))}let y=1/Math.max(0.33,(D1.position.y-Z1.y)/D1.position.distanceTo(Z1)),n=Math.max(O,z*y)+Math.min(1100,150/Math.max(0.07,z1.envSun.value.y)),_1=[320,640,1280,2560].find((q2)=>q2>=n),w1=Math.min(1,Math.max(0,Math.log(n/400)/Math.log(3.2)));C1=1-w1*w1*(3-2*w1);let u1=_1?Math.round(Z1.x/(_1*0.75))*_1*0.75:0,K2=_1?Math.round(Z1.z/(_1*0.75))*_1*0.75:0,r1=[_1,u1,K2].join("/");if(r1!==G1){if(G1=r1,C=!0,Q1=!1,e1.length=0,j1=_1||0,_1)for(let q2 of[-_1,_1])for(let z2 of[-_1,_1])for(let m2 of[-20,150])e1.push(new l1.Vector3(u1+q2,m2,K2+z2))}z1.envFocus.value.copy(Z1),z1.envEye.value.copy($4.subVectors(Z1,D1.position).normalize());let G2=39.992-Z1.z/111034.48,g2=116.304+Z1.x/85403.82;if(Math.max(Math.abs(G2-o),Math.abs(g2-W1))>=0.0001)o=G2,W1=g2,E2(),clearTimeout(t),t=setTimeout(()=>{if(S&&w.apparent>0&&g1.angleTo(z1.envSun.value)>0.0004)C=!0,Y()},180)},physical(Z1){S=Z1,z1.envPhysical.value=Number(Z1),C=!0,E2()},write(Z1){if(!B)Z1.set("date",Z),Z1.set("time",_3(_));if(!T)Z1.set("weather",V);if(!T&&U!==null)Z1.set("cloud",U)},restore(Z1){let D1=T;t2();let O=Number(Z1.get("cloud"));if(Z1.has("cloud")&&Number.isFinite(O)&&O>=0&&O<=1)U=O;let z=M7(Z1.get("time")),y=W7(Z1.get("date"))?Z1.get("date"):null;if(B=z===null&&!y,{date:Z,minutes:_}=l3(),y)Z=y;if(z!==null)_=z;if(T=!Object.hasOwn(I3,Z1.get("weather")),V=T?k?.key||"clear":Z1.get("weather"),T){if(U=k?.cloud??null,!D1)P=0;T2(k?"":Date.now()<P?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),E8()}E2()}}}import*as _2 from"three";function D7($,J){let Q=new Int16Array(J);if(Q.length!==$.cols*$.rows)throw Error("Terrain dimensions");for(let G=1;G<$.cols;G++)Q[G]+=Q[G-1];for(let G=1,I=$.cols;G<$.rows;G++)for(let F=0;F<$.cols;F++,I++)Q[I]+=Q[I-$.cols]+(F?Q[I-1]-Q[I-$.cols-1]:0);let[M,D]=$.bounds,Y=$.step,W=(G,I,F)=>Math.max(I,Math.min(F,G));function H(G,I){let F=W((G-M)/Y,0,$.cols-1.00001),Z=W((I-D)/Y,0,$.rows-1.00001),_=Math.floor(F),V=Math.floor(Z),B=V*$.cols+_,S=F-_,C=Z-V;if(S+C<=1)return(Q[B]+(Q[B+1]-Q[B])*S+(Q[B+$.cols]-Q[B])*C)/100;let E=B+$.cols+1;return(Q[E]+(Q[E-1]-Q[E])*(1-S)+(Q[E-$.cols]-Q[E])*(1-C))/100}return{h:Q,height:H}}import*as f0 from"three";var I7=new Map;function K0($){let J=I7.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=B8("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((Q)=>{return Q.anisotropy=8,Q}).catch((Q)=>{throw J.retryAt=Date.now()+30000,Q}),I7.set($,J);return J.promise}var b0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function _7(){z1.envTier.value=u2().surfaceDetail?Q3.indexOf(Y8.tier):0}_7();D8(_7);function O7($=u2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var X4=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],Q4=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],F7={materialInfo:{value:X4.map(($)=>new f0.Vector4(...$))},materialMean:{value:Q4.map(($)=>new f0.Vector4(...$))}},L7=`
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
`;import*as D2 from"three";async function y0($="art/3d/"){let J=(a,L1)=>n2($+a,{read:L1,fetcher:F8}),Q=new D2.TextureLoader,M=["geography","sinolc"].map((a)=>S3($+a+"-first.webp")||$+a+".webp"),D=(a)=>j8((L1)=>B8(a,L1?{cache:"reload"}:void 0)),Y=$==="art/tsinghua/",[W,H,G,I,F,Z,_,V]=await Promise.all([J("geography.json","json"),n2(k0($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:F8}),...M.map(D),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((a)=>D($+a)),Y?D($+"ground-extent.png"):null]),B=new D2.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(B.needsUpdate=!0,V)V.format=D2.RedFormat,V.flipY=!1,V.generateMipmaps=!1,V.minFilter=D2.LinearFilter,V.magFilter=D2.LinearFilter,V.needsUpdate=!0;let S=()=>{},C=new Set;function E(a,L1,M1=!1){if(C.has(a))return;C.add(a),Q.load($+L1,(B1)=>{if(B1.flipY=!1,B1.generateMipmaps=!1,B1.minFilter=D2.NearestFilter,B1.magFilter=D2.NearestFilter,M1)B1.format=D2.RedFormat;B1.needsUpdate=!0,g[a].value=B1,S()},void 0,()=>C.delete(a))}let{h:N,height:U}=D7(W,H),[q,T,P,k]=W.bounds,h=W.step,x=new Float32Array(N.length*3);for(let a=0;a<W.rows;a++)for(let L1=0;L1<W.cols;L1++){let M1=a*W.cols+L1;x[3*M1]=q+h*L1,x[3*M1+1]=N[M1]/100,x[3*M1+2]=T+h*a}let o=new D2.BufferAttribute(x,3),W1=new Int16Array(N.length*3);for(let a=0;a<W.rows;a++)for(let L1=0;L1<W.cols;L1++){let M1=a*W.cols+L1,B1=L1>0?M1-1:M1,y1=L1<W.cols-1?M1+1:M1,J2=a>0?M1-W.cols:M1,s1=a<W.rows-1?M1+W.cols:M1,U2=(N[B1]-N[y1])/(100*h*(y1-B1||1)),e1=(N[J2]-N[s1])/(100*h*((s1-J2)/W.cols||1)),j1=Math.hypot(U2,1,e1);W1[3*M1]=Math.round(U2/j1*32767),W1[3*M1+1]=Math.round(32767/j1),W1[3*M1+2]=Math.round(e1/j1*32767)}let X1=new D2.BufferAttribute(W1,3,!0);for(let a of[I,F,Z,_])a.format=D2.RedFormat;for(let a of[G,I,F,Z,_])a.flipY=!1,a.generateMipmaps=!1,a.minFilter=D2.NearestFilter,a.magFilter=D2.NearestFilter,a.needsUpdate=!0;if(M.some((a)=>a.includes("-first.webp")))D3.then(()=>Promise.all(["geography","sinolc"].map((a)=>D($+a+".webp")))).then(([a,L1])=>{L1.format=D2.RedFormat;for(let M1 of[a,L1])M1.flipY=!1,M1.generateMipmaps=!1,M1.minFilter=D2.NearestFilter,M1.magFilter=D2.NearestFilter,M1.needsUpdate=!0;g.cover.value.dispose(),g.sino.value.dispose(),g.cover.value=a,g.sino.value=L1,S()},(a)=>console.warn("Full class rasters",$,a));let m=!1,w=!1,g={...z1,lawnField:{value:B},lawnReady:{value:0},sportCover:{value:_},sportGrain:{value:B},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:B},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new D2.Vector3(1,1,1))},sceneClass:{value:Z},sino:{value:I},evidence:{value:F},compareWater:{value:!1},satellite:{value:B},baseline:{value:0},outlines:{value:!0},cover:{value:G},chm:{value:B},bounds:{value:new D2.Vector4(q,T,P-q,k-T)},base:{value:W.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:V||B}},e=$==="art/tsinghua/"?{REGIONAL:1}:{},i=new D2.ShaderMaterial({uniforms:g,defines:e,vertexShader:`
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
    }`}),I1=new D2.Group,U1=72,J1=[],b1=new Uint32Array((W.cols-1)*(W.rows-1)*6),p=0,H1=new D2.BufferAttribute(b1,1);for(let a=0;a<W.rows-1;a+=U1)for(let L1=0;L1<W.cols-1;L1+=U1){let M1=Math.min(L1+U1,W.cols-1),B1=Math.min(a+U1,W.rows-1),y1=p,J2=1/0,s1=-1/0;for(let j1=a;j1<=B1;j1++)for(let C1=L1;C1<=M1;C1++){let Q1=j1*W.cols+C1;if(J2=Math.min(J2,N[Q1]),s1=Math.max(s1,N[Q1]),j1===B1||C1===M1)continue;b1[p++]=Q1,b1[p++]=Q1+W.cols,b1[p++]=Q1+1,b1[p++]=Q1+W.cols,b1[p++]=Q1+W.cols+1,b1[p++]=Q1+1}let U2=new D2.BufferGeometry;U2.setAttribute("position",o),U2.setAttribute("normal",X1),U2.setIndex(H1),U2.setDrawRange(y1,p-y1),U2.boundingBox=new D2.Box3(new D2.Vector3(q+L1*h,J2/100,T+a*h),new D2.Vector3(q+M1*h,s1/100,T+B1*h)),U2.boundingSphere=U2.boundingBox.getBoundingSphere(new D2.Sphere);let e1=new D2.Mesh(U2,i);J1.push(e1),I1.add(e1)}let x1=new D2.ShaderMaterial({uniforms:g,defines:{...e,SOLID:1},vertexShader:i.vertexShader,fragmentShader:i.fragmentShader}),E1=[];for(let a=0;a<W.rows-1;a+=U1)for(let L1=0;L1<W.cols-1;L1+=U1)E1.push([L1,a,Math.min(L1+U1,W.cols-1),Math.min(a+U1,W.rows-1)]);g8.then(()=>Y4(G.image)).then((a)=>{if(!a)return;let L1=E1.map(([B1,y1,J2,s1])=>{let U2=Math.max(0,Math.floor(B1/(W.cols-1)*a.width)-1),e1=Math.min(a.width-1,Math.ceil(J2/(W.cols-1)*a.width)+1),j1=Math.max(0,Math.floor(y1/(W.rows-1)*a.height)-1),C1=Math.min(a.height-1,Math.ceil(s1/(W.rows-1)*a.height)+1);for(let Q1=j1>>4;Q1<=C1>>4;Q1++)for(let G1=U2>>4;G1<=e1>>4;G1++)if(!a.full[Q1*a.cols+G1])return!1;return!0});if(!L1.some(Boolean))return;let M1=new D2.Mesh(new D2.BufferGeometry,x1);M1.geometry.setAttribute("position",new D2.Float32BufferAttribute(new Float32Array(9),3)),M1.geometry.setAttribute("normal",new D2.Float32BufferAttribute(new Float32Array(9),3)),M1.frustumCulled=!1,t8(M1,()=>{M1.geometry.dispose(),J1.forEach((B1,y1)=>{if(L1[y1])B1.material=x1}),S()})}).catch((a)=>console.warn("Ground coverage",a));let m1=new D2.BufferGeometry;m1.setAttribute("position",o),m1.setAttribute("normal",X1),m1.setIndex(H1),m1.boundingBox=J1.reduce((a,L1)=>a.union(L1.geometry.boundingBox),new D2.Box3),m1.boundingSphere=m1.boundingBox.getBoundingSphere(new D2.Sphere);let M2=new D2.Mesh(m1,i);M2.visible=!1,I1.add(M2);let t1=new Map;function r(a){if(t1.has(a))return t1.get(a);let L1=Math.ceil((W.cols-1)/a),M1=Math.ceil((W.rows-1)/a),B1=new Uint32Array(L1*M1*6),y1=0;for(let s1=0;s1<W.rows-1;s1+=a)for(let U2=0;U2<W.cols-1;U2+=a){let e1=Math.min(U2+a,W.cols-1),j1=Math.min(s1+a,W.rows-1),C1=s1*W.cols+U2,Q1=s1*W.cols+e1,G1=j1*W.cols+U2,t=j1*W.cols+e1;B1[y1++]=C1,B1[y1++]=G1,B1[y1++]=Q1,B1[y1++]=G1,B1[y1++]=t,B1[y1++]=Q1}let J2=new D2.BufferAttribute(B1.subarray(0,y1),1);return t1.set(a,J2),J2}return{mesh:I1,height:U,info:W,thematic:g,merge(a,L1=1){let M1=L1===!0?2:L1||1,B1=M1>1?r(M1):H1;if(m1.index!==B1)m1.setIndex(B1);if(M2.visible===a)return;M2.visible=a;for(let y1 of J1)y1.visible=!a},detail(a,L1,M1){if(a<0.6&&!w)w=!0,j8(()=>B8($+"lawn-field.webp",{priority:"low"})).then((B1)=>{B1.format=D2.RedFormat,B1.generateMipmaps=!1,B1.minFilter=D2.LinearFilter,B1.magFilter=D2.LinearFilter,B1.needsUpdate=!0,g.lawnField.value=B1,g.lawnReady.value=1,S()}).catch(()=>{w=!1});if(a>=0.16||g.sportReady.value||m)return;if(!W.sportsBounds?.some(([B1,y1,J2,s1])=>L1.x+M1>=B1&&L1.x-M1<=J2&&L1.z+M1>=y1&&L1.z-M1<=s1))return;m=!0,K0("athletics-grain").then((B1)=>{g.sportGrain.value=B1,g.sportReady.value=1,S()}).catch(()=>{}).finally(()=>{m=!1})},onChange(a){S=a},set(a,L1){if(a==="baseline"&&L1===1)E("satellite","sentinel-rgb.webp");if(a==="canopyHeights"&&L1)E("chm","canopy.png",!0);if((a==="contours"||a==="districtView")&&L1)E("districtTex","districts.png");g[a].value=L1}}}async function Y4($){let J=$?.width,Q=$?.height;if(!J||!Q||typeof OffscreenCanvas!=="function")return null;let M=Math.ceil(J/16),D=Math.ceil(Q/16),Y=new Uint8Array(M*D).fill(1),W=128,H=new OffscreenCanvas(J,W),G=H.getContext("2d",{willReadFrequently:!0});if(!G)return null;for(let I=0;I<Q;I+=W){let F=Math.min(W,Q-I);G.clearRect(0,0,J,W),G.drawImage($,0,I,J,F,0,0,J,F);let Z=G.getImageData(0,0,J,F).data;for(let _=0;_<F;_++){let V=(I+_>>4)*M,B=_*J*4;for(let S=0;S<J;S++)if(Z[B+S*4+3]<1)Y[V+(S>>4)]=0}await new Promise((_)=>setTimeout(_,0))}return{width:J,height:Q,cols:M,full:Y}}import*as R2 from"three";var o3="#606160",n3="#6b6d6a",H0={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function h0($,J){if($.length<2)return $;let[Q,M]=J||(([_,V])=>[V[1]-_[1],_[0]-V[0]])([$[0],$.at(-1)]),D=Math.hypot(Q,M),Y=Q/D,W=M/D,H=-W,G=Y,I=0;for(let[_,V]of $)I+=_*Y+V*W;I/=$.length;let F=$.map(([_,V])=>_*H+V*G),Z=[Math.min(...F),Math.max(...F)];if($[0][0]*H+$[0][1]*G>$.at(-1)[0]*H+$.at(-1)[1]*G)Z.reverse();return Z.map((_)=>[I*Y+_*H,I*W+_*G])}function P7($,J,Q=H0.crosswalk.depth,M){let{bar:D,gap:Y}=H0.crosswalk,W=$.at(-1).d,H=Math.floor((W+Y)/(D+Y)),G=(W-(H-1)*(D+Y))/2,I=[];for(let F=0;F<H;F++){let Z=J($,G+F*(D+Y)),[_,V]=M||[Z.nx,Z.nz],B=Q/(2*Math.hypot(_,V));I.push([[-1,1].map((S)=>[Z.x+S*_*B,Z.z+S*V*B]),D])}return I}var K4={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function u0({center:$,direction:J,length:Q,movement:M}){let D=Math.hypot(...J),Y=J[0]/D,W=J[1]/D;return K4[M].map(([H,G])=>[$[0]+Q*(G*Y+H*W),$[1]+Q*(G*W-H*Y)])}function E7($,J){let{band:Q,stroke:M,crossing:D,polygon:Y,guideArrow:W}=J;for(let H of $){let C=function(N,U,q){if(!S.has(N))S.set(N,{type:U,points:[]});S.get(N).points.push(q)},E=function(N=new Set){for(let[U,q]of S)if(!N.has(U)){if(q.points.length>=2)M(q.type,q.points);S.delete(U)}},G=H.sections,I=H.axis==="x",F=H.name==="成府路",Z=(N,U)=>I?[N,U]:[U,N],_=(N)=>H.openings.some(([U,q])=>N>=U&&N<=q),V=(N,U,q)=>{let[T,P,k,h,x]=N;return Z(T,U<0?P+(k-P)*q:h+(x-h)*q)};for(let N of H.links){let U=N.kind==="footway",q=N.kind==="cycleway";J.link(N.points,U?2.2:q?3.3:N.kind==="service"?4.2:6,U?"#b9b2a2":n3,U?2:1)}let B=(N,U)=>H.shoulderOpenings[N].some(([q,T])=>U>=q&&U<=T),S=new Map;for(let N=0;N<G.length;N++){let x=function(o,W1,X1){h.add(o),C(o,W1,X1)},[U,q,T,P,k]=G[N];if(N){let[o,W1,X1,m,w]=G[N-1],g=(U+o)/2,e=(i,I1,U1,J1,b1,p,H1)=>Q(Z(o,i),Z(o,I1),Z(U,U1),Z(U,J1),b1,p,H1);e(W1,w,k,q,o3,0.09,1);{if(!_(g)&&(m-X1>0.45||P-T>0.45)){if(e(X1,m,P,T,F?"#b5b2a5":"#7b9055",0.115,F?2:5),!F&&m-X1>1.2&&P-T>1.2)e(X1,X1+0.2,T+0.2,T,"#b7b2a3",0.125,0),e(m-0.2,m,P,P-0.2,"#b7b2a3",0.125,0)}if(!I&&!B(1,g)){let i=(I1)=>I1<135?1.15+0.8*Math.max(0,(I1+460)/595):2.1;e(w,w+i(o),k+i(U),k,"#b8ad9c",0.074,2)}else if(F)for(let i of[-1,1]){if(B(i<0?0:1,g))continue;let I1=i<0?W1:w,U1=i<0?q:k;e(I1,I1+i*1.5,U1+i*1.5,U1,"#a4a58a",0.092,1),e(I1+i*1.5,I1+i*4.7,U1+i*4.7,U1+i*1.5,"#999a93",0.087,1)}}}if(_(U)){E();continue}let h=new Set;if(P-T<0.45)x("center","opposing",Z(U,(P+T)/2));for(let o of[-1,1]){let W1=o<0?q:k;if(!B(o<0?0:1,U))x("edge"+o,"edge",Z(U,W1-o*0.28));if(H.dividedRuns.some(([m,w,g])=>m===o&&U>=w&&U<=g)){let m=H.dividedLanes;for(let w=1;w<m;w++)x(o+"lane"+w,"lane",V(G[N],o,w/m))}else if(I)x("cycle"+o,"edge",Z(U,W1-o*2.65));if(N%22===12){let m=(I?1:-1)*o;W(V(G[N],o,0.5),I?[m,0]:[0,m])}}E(h)}E();for(let N of H.crossingStations){let U=G.findIndex((x)=>x[0]>=N);if(U<=0)continue;let q=G[U-1],T=G[U],P=(N-q[0])/(T[0]-q[0]),k=(x)=>q[x]+P*(T[x]-q[x]),h=k(3)-k(2)>1?[[k(1),k(2)],[k(3),k(4)]]:[[k(1),k(4)]];for(let[x,o]of h)D([Z(N,x+0.25),Z(N,o-0.25)],4);for(let x of[-1,1]){let o=(I?1:-1)*x,W1=N-o*4.1,X1=x<0?k(1):k(3),m=x<0?k(2):k(4);M("stop",[Z(W1,X1+0.25),Z(W1,m-0.25)])}}if(!I){let N=G.find((k)=>k[0]>=144),U=G.find((k)=>k[0]>=168),q=(N[2]+N[3])/2,T=(U[2]+U[3])/2,P=(k)=>Z(N[0]+(U[0]-N[0])*k,q+(T-q)*k);for(let k=1;k<11;k++){let h=k/11,[x,o]=P(h),W1=h*1.75;Y([[x-W1,o+0.85],[x+W1,o-0.85],[x+W1,o-0.55],[x-W1,o+1.15]],"#e2decd",0.158)}}}}function A7($,J){let{stroke:Q,polygon:M,profile:D,atDistance:Y,flat:W,quad:H,beam:G}=J;for(let I of $.edges)Q("seam",I);for(let I of $.observedEdges)Q("curbJoint",I);for(let I of $.parking)M(I.ring,"#96948b",0.074);for(let I of $.bikes)M(I.ring,"#b2aa9b",0.074);for(let I of $.parking)for(let F of I.rows)Q("parking",F);for(let I of $.bikes)for(let[F,Z]of I.rows){let _=W(...F,0.73),V=W(...Z,0.73);G(W(...F,0.07),_,0.052,"#827e72"),G(_,V,0.052,"#a29e92"),G(V,W(...Z,0.07),0.052,"#827e72")}for(let I of $.stairs){let F=D(I.points,1.25),Z=F.at(-1).d,_=I.count||Math.max(2,Math.round(Z/0.43)),V=(C,E)=>[-1,1].map((N)=>W(C.x+N*C.nx*I.width/2,C.z+N*C.nz*I.width/2,E)),B=V(F[0],0.085),S;for(let C=1;C<=_;C++){let E=V(Y(F,C*Z/_),0.085),N=Math.max(...[...B,...E].map((q)=>q[1])),U=([q,,T],P)=>[q,P,T];if(H(U(B[0],N),U(B[1],N),U(E[1],N),U(E[0],N),C%2?"#b1aa97":"#b9b19e"),S!==void 0)H(U(B[0],S),U(B[1],S),U(B[1],N),U(B[0],N),"#948d7c");S=N,B=E}}for(let I of $.fixtures){let[F,Z]=I.p;if(I.type==="bollard"){G(W(F,Z,0.04),W(F,Z,0.85),0.18,"#787971");continue}let[_,V]=I.dir,B=(S,C,E)=>W(F+S*_-C*V,Z+S*V+C*_,E);if(G(B(-3.4,0,0),B(-3.4,0,2.9),0.12,"#6f777a"),H(B(-3.4,-0.05,1.7),B(-3.4,0.55,1.7),B(-3.4,0.55,2.85),B(-3.4,-0.05,2.85),"#c9cfd2"),G(B(-3.4,0.25,2.86),B(-3.4,0.25,2.98),0.62,"#3f6f9a"),I.shelter){for(let U of[-2.8,0,2.8])G(B(U,0.95,0),B(U,0.95,2.55),0.1,"#737a7d"),G(B(U,-0.19999999999999998,0),B(U,-0.19999999999999998,2.55),0.08,"#737a7d");let N=(U,q,T)=>B(U,q,T);H(N(-3.1,-0.6,2.75),N(3.1,-0.6,2.75),N(3.1,1.2,2.75),N(-3.1,1.2,2.75),"#c8cbca"),H(N(-3.1,-0.6,2.55),N(3.1,-0.6,2.55),N(3.1,1.2,2.55),N(-3.1,1.2,2.55),"#8e9394");for(let[U,q,T,P]of[[-3.1,-0.6,3.1,-0.6],[-3.1,1.2,3.1,1.2],[-3.1,-0.6,-3.1,1.2],[3.1,-0.6,3.1,1.2]])H(N(U,q,2.55),N(T,P,2.55),N(T,P,2.75),N(U,q,2.75),"#aeb2b2");H(B(-2.8,0.95,0.25),B(2.8,0.95,0.25),B(2.8,0.95,2.2),B(-2.8,0.95,2.2),"#93a3a6");for(let U of[0.83,1.0699999999999998])H(B(2.15,U,0.1),B(2.8,U,0.1),B(2.8,U,2.1),B(2.15,U,2.1),"#d9dcd4");H(B(2.15,0.83,2.1),B(2.8,0.83,2.1),B(2.8,1.0699999999999998,2.1),B(2.15,1.0699999999999998,2.1),"#9ea3a3")}if(I.bench||I.shelter)G(B(-1.6,0.55,0.46),B(1.6,0.55,0.46),0.38,"#8a8f90")}}var W3="#eee9d9",C7="#c7c6b6",p0=new Map;function I8($){if(!p0.has($))p0.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return p0.get($)}var m0=o3,H4="#999791";async function T7(){let $=S3("art/environment/city-first.webp"),[J,Q,M,D]=await Promise.all([n2("art/3d/surfaces.json",{fetcher:F8}),n2("data/zhongguancun-avenue.json",{fetcher:F8}),j8((H)=>B8($||"art/environment/city-preview.webp?v=16200",H?{cache:"reload"}:void 0)),j8((H)=>B8("art/environment/city-land.webp?v=3",H?{cache:"reload"}:void 0))]);M.anisotropy=4,z1.envCityMap.value=M,M.userData.standIn=Boolean($),z1.envLandMap.value=D;let Y=(H)=>n2(H,{read:"blob"}).then((G)=>new Response(G.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),W=g8.then(()=>Promise.all([Y("art/3d/paving.bin.gz"),Y("art/3d/bridge-decks.bin.gz"),n2("art/3d/footbridges.json")])).then(([H,G,I])=>({packed:H,deckBuffer:G,footbridges:I}));return{data:J,avenue:Q,context:M,heavy:W}}function q7($,J,Q,M,{data:D,avenue:Y,context:W,heavy:H},G){let I=W,F=M,Z=new R2.Group,_=new R2.Group,V=new R2.Group,B=new Map;$.add(Z,_),V.visible=!1,Z.add(V);let[S,C,E,N]=X3,U=new R2.PlaneGeometry(E-S,N-C,180,150);U.rotateX(-Math.PI/2),U.translate((E+S)/2,0,(C+N)/2);let q=U.attributes.position;for(let g=0;g<q.count;g++)q.setY(g,M(q.getX(g),q.getZ(g))-0.7);let T=new R2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${K8}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),P=new R2.Mesh(U,T);P.renderOrder=J7,$.add(P);let k=!1,h=0;if(I.userData.standIn)D3.then(()=>j8(()=>B8("art/environment/city-preview.webp?v=16200"))).then((g)=>{if(g.anisotropy=4,z1.envCityMap.value===I)z1.envCityMap.value=g,Q();I.dispose(),I=g},(g)=>console.warn("City map",g));function x(g){let e=u2().textureSize>=1024?6:3;if(k||g>e||Date.now()<h)return;k=!0,j3.then(()=>B8("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((i)=>{i.anisotropy=4,z1.envCityMap.value=i,I.dispose(),Q()},()=>{k=!1,h=Date.now()+30000})}let o=[],W1=!1,m={data:D,roads:Z,sports:_,outer:P,guide:V,detail:x,setWide:(g)=>{W1=g;for(let e of o)e.setWide(g)}};Promise.all([H,a8()]).then(([g])=>N3(()=>w(g))).catch((g)=>console.error("Campus surfaces",g));function w({packed:g,deckBuffer:e,footbridges:i}){function I1(A,R,v,f,u,V1=0,T1=null){let s=A.id+":"+Math.floor(R[0]/175)+","+Math.floor(R[2]/175),N1=B.get(s);if(!N1)N1={group:A,p:[],c:[],k:[],a:[]},B.set(s,N1);if(N1.p.push(...R,...v,...f),N1.c.push(...u,...u,...u),N1.k.push(V1,V1,V1),A===_)N1.a.push(...T1?T1.flat():[0,0,0,0,0,0,0,0,0])}function U1(A,R,v){return[A,F(A,R)+v,R]}function J1(A,R,v,f,u,V1,T1=0,s=null){I1(A,R,v,f,V1,T1,s&&[s[0],s[1],s[2]]),I1(A,R,f,u,V1,T1,s&&[s[0],s[2],s[3]])}let b1={groundExtent:G?.groundExtent??{value:null},extentBounds:G?.bounds??{value:new R2.Vector4(0,0,1,1)}},p=2,H1={value:0},x1=new R2.Vector2,E1=(A)=>new R2.ShaderMaterial({side:R2.DoubleSide,uniforms:{...J.thematic,...b1,...A?{linePixel:H1}:{}},defines:{...G?.groundExtent?{GROUND_EXTENT:1}:{},...A?{LINES:1}:{}},...A?{transparent:!0,depthWrite:!1,blending:R2.CustomBlending,blendEquation:R2.AddEquation,blendSrc:R2.SrcAlphaFactor,blendDst:R2.OneMinusSrcAlphaFactor,blendSrcAlpha:R2.ZeroFactor,blendDstAlpha:R2.OneFactor}:{},vertexShader:`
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
    }`}),m1=E1(!1),M2=E1(!0);function t1(A,R,v){if(!v.isOrthographicCamera){H1.value=0;return}let f=A.getRenderTarget(),u=f?f.height:A.getDrawingBufferSize(x1).y;H1.value=(v.top-v.bottom)/v.zoom/Math.max(1,u)}function r(A,R=2.4){let v=[],f=0;for(let u=1;u<A.length;u++){let[V1,T1]=A[u-1],[s,N1]=A[u],S1=s-V1,o1=N1-T1,n1=Math.hypot(S1,o1);if(n1<0.003)continue;let A1=Math.ceil(n1/R);for(let c1=0;c1<A1;c1++)v.push([V1+S1*c1/A1,T1+o1*c1/A1,f+n1*c1/A1]);f+=n1}if(f)v.push([...A.at(-1),f]);return v.map(([u,V1,T1],s)=>{let N1=v[Math.max(0,s-1)],S1=v[Math.min(v.length-1,s+1)],o1=S1[0]-N1[0],n1=S1[1]-N1[1],A1=Math.hypot(o1,n1)||1;return{x:u,z:V1,d:T1,nx:-n1/A1,nz:o1/A1}})}function a(A,R,v){let f=A.x+R*A.nx,u=A.z+R*A.nz;return[f,v===null?F(f,u):v,u]}function L1(A,R,v){let f={};for(let u of["x","z","nx","nz","d"])f[u]=A[u]+(R[u]-A[u])*v;return f}function M1(A,R,v,f,u,V1,T1=0,s=null){let N1=I8(u);for(let S1=1;S1<R.length;S1++){let o1=R[S1-1],n1=R[S1];if(n1.d<=o1.d)continue;for(let A1=o1.d;A1<n1.d-0.00001;){let c1=s?s[0]+s[1]:1,F1=A1-Math.floor((A1+0.0000001)/c1)*c1,$2=!s||F1<s[0]-0.0000001,P2=s?Math.min(n1.d,A1-F1+($2?s[0]:c1)):n1.d;if($2){let A2=L1(o1,n1,(A1-o1.d)/(n1.d-o1.d)),E2=L1(o1,n1,(P2-o1.d)/(n1.d-o1.d)),w2=[[A2,-1],[A2,1],[E2,1],[E2,-1]],F2=w2.map(([S2,B2])=>{let t2=a(S2,v+B2*f/2,null);return t2[1]+=V1,t2});J1(A,...F2,N1,T1,A===_?w2.map(([S2,B2])=>[S2.nx*B2*f/2,0,S2.nz*B2*f/2]):null)}A1=P2}}}function B1(A,R,v,f,u){let V1=new R2.Vector3(...R),T1=new R2.Vector3(...v),s=T1.clone().sub(V1).normalize(),N1=new R2.Vector3().crossVectors(s,Math.abs(s.y)>0.9?new R2.Vector3(1,0,0):new R2.Vector3(0,1,0)).normalize().multiplyScalar(f/2),S1=new R2.Vector3().crossVectors(s,N1).normalize().multiplyScalar(f/2),o1=(F1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([$2,P2])=>F1.clone().addScaledVector(N1,$2).addScaledVector(S1,P2).toArray()),n1=o1(V1),A1=o1(T1),c1=I8(u);for(let F1=0;F1<4;F1++)J1(A,n1[F1],n1[(F1+1)%4],A1[(F1+1)%4],A1[F1],c1);J1(A,...A1,c1)}let y1=new DataView(g);for(let A=0;A<y1.byteLength;A+=14){let R=y1.getUint16(A+12,!0),v=[0,4,8].map((f)=>U1(y1.getInt16(A+f,!0)/16,y1.getInt16(A+f+2,!0)/16,0.032));I1(Z,...v,I8(R===1?n3:R===4?"#a09b90":H4),R)}let J2=Y.sections,s1=[J2[0][0]-4,J2.at(-1)[0]+4],U2=(A,R)=>{if(R<s1[0]||R>s1[1])return!1;let v=J2[Math.max(0,Math.min(J2.length-1,Math.round((R-J2[0][0])/2)))];return A>v[1]+0.6&&A<v[3]-0.6},e1=new DataView(e);for(let A=0;A<e1.byteLength;A+=40){if(e1.getUint8(A+39))continue;let R=[0,12,24].map((u)=>[0,4,8].map((V1)=>e1.getFloat32(A+u+V1,!0))),v=[36,37,38].map((u)=>e1.getUint8(A+u)),f=v[0]===119&&v[1]===122&&v[2]===118;if(!f&&R.every(([u,,V1])=>U2(u,V1)))continue;I1(Z,...R,f?I8(R[0][0]>380?o3:n3):v.map((u)=>u/255),f?1:0)}function j1(A,R){let v=1;while(v<A.length-1&&A[v].d<R)v++;let f=A[v-1],u=A[v];return L1(f,u,R2.MathUtils.clamp((R-f.d)/(u.d-f.d),0,1))}function C1(A,R,v=0){let f=H0[A];M1(Z,R,v,f.width,f.color||W3,f.lift??0.158,0,f.pattern)}function Q1(A,R,v){for(let[f,u]of P7(r(h0(A,v),1),j1,R,v))M1(Z,r(f,1),0,u,"#dedbcc",0.162)}function G1(A,R,v){let f=R2.ShapeUtils.triangulateShape(A.map(([u,V1])=>new R2.Vector2(u,V1)),[]);for(let u of f)I1(Z,...u.map((V1)=>U1(...A[V1],v)),I8(R))}let t=Y.sections,g1=(A)=>Y.openings.some(([R,v])=>A>=R&&A<=v),N2=(A,R)=>(A??Y.openings).some(([v,f])=>R>=v&&R<=f);function Z2(A,R,v){return U1(A,R,v)}function L2(A,R){if(R<t[0][0]||R>t.at(-1)[0])return!1;let v=Math.min(t.length-1,Math.round((R-t[0][0])/2));return A>=t[v][1]-0.45&&A<=t[v][3]+0.45}function W2(A,R){let v=A.findIndex((T1)=>T1[0]>=R);if(v<=0)return v===0?A[0]:A.at(-1);let f=A[v-1],u=A[v],V1=(R-f[0])/(u[0]-f[0]);return f.map((T1,s)=>T1+(u[s]-T1)*V1)}let X2=Y.junction.verges;for(let A=1;A<t.length;A++){let[R,v,,f]=t[A-1],[u,V1,,T1]=t[A];if(R<X2[0][0]||u>X2.at(-1)[0]||g1((R+u)/2))continue;let[,s,N1]=W2(X2,R),[,S1,o1]=W2(X2,u);for(let[n1,A1,c1,F1]of[[s,v,V1,S1],[f,N1,o1,T1]])J1(Z,U1(n1,R,0.052),U1(A1,R,0.052),U1(c1,u,0.052),U1(F1,u,0.052),I8("#9a958b"),2)}let k2=(A)=>{let R=t[0][0],v=t.at(-1)[0],f=[];return A.forEach((u,V1)=>{let T1=A[V1-1];if(T1){for(let s of T1[1]<u[1]?[R,v]:[v,R])if((T1[1]-s)*(u[1]-s)<0)f.push([T1[0]+(u[0]-T1[0])*(s-T1[1])/(u[1]-T1[1]),s])}if(u[1]>=R&&u[1]<=v)f.push(u)}),f};for(let A of Y.sides){let R=k2(A.points);if(R.length<2)continue;let v=r(R,1.7),f=A.kind==="footway",u=A.kind==="cycleway";M1(Z,v,0,f?2.45:u?3.1:4.4,f?"#9c968c":m0,0.067,f?2:1)}for(let A=1;A<t.length;A++){let[R,v,f,u]=t[A-1],[V1,T1,s,N1]=t[A],S1=(n1,A1,c1,F1,$2,P2,A2)=>{let E2=Math.max(1,Math.ceil(Math.max(Math.abs(A1-n1),Math.abs(c1-F1))/2));for(let w2=0;w2<E2;w2++){let F2=w2/E2,S2=(w2+1)/E2;J1(Z,Z2(n1+(A1-n1)*F2,R,$2),Z2(n1+(A1-n1)*S2,R,$2),Z2(F1+(c1-F1)*S2,V1,$2),Z2(F1+(c1-F1)*F2,V1,$2),I8(P2),A2)}};S1(v,f,s,T1,0.09,m0,1),S1(f,u,N1,s,0.09,m0,1);let o1=(R+V1)/2;if(!N2(Y.medianGaps,o1))S1(f-0.22,f+0.22,s+0.22,s-0.22,0.16,"#c2baa1",0);if(!N2(Y.kerbOpenings?.west,o1))S1(v-0.16,v+0.1,T1+0.1,T1-0.16,0.12,"#a8a596",0);if(!N2(Y.kerbOpenings?.east,o1))S1(u-0.1,u+0.16,N1+0.16,N1-0.1,0.12,"#a8a596",0);if(A%28===0&&!g1(R))for(let[n1,A1]of[[(v+f)/2,1],[(f+u)/2,-1]]){let c1=($2,P2)=>U1(n1+P2,R+A1*$2,0.18),F1=I8("#afd6d9");J1(V,c1(-1.9,-0.18),c1(-1.9,0.18),c1(0.3,0.18),c1(0.3,-0.18),F1),I1(V,c1(0.3,-0.72),c1(0.3,0.72),c1(2,0),F1)}}function r2(A){let R=Y.openings.find(([u,V1])=>A>=u&&A<=V1),[v,f]=R?[R[0]-20,R[1]+20]:[A-12,A+12];return[W2(t,f)[2]-W2(t,v)[2],f-v]}for(let A of Y.markings)if(A.type==="crosswalk"){let R=A.points.reduce((v,f)=>v+f[1],0)/A.points.length;Q1(A.points,A.depth,r2(R))}else if(A.type==="arrow")G1(u0(A),W3,0.16);else C1(A.type,r(A.points,1.4));let p2={profile:r,atDistance:j1,flat:U1,crossing:Q1,polygon:G1,link:(A,R,v,f)=>M1(Z,r(A,1.8),0,R,v,0.068,f),stroke:(A,R)=>C1(A,r(R,1.4)),beam:(A,R,v,f)=>B1(Z,A,R,v,f),quad:(A,R,v,f,u)=>J1(Z,A,R,v,f,I8(u)),band:(A,R,v,f,u,V1,T1)=>{let s=Math.max(1,Math.ceil(Math.max(Math.hypot(R[0]-A[0],R[1]-A[1]),Math.hypot(v[0]-f[0],v[1]-f[1]))/2)),N1=(S1,o1,n1)=>U1(S1[0]+(o1[0]-S1[0])*n1/s,S1[1]+(o1[1]-S1[1])*n1/s,V1);for(let S1=0;S1<s;S1++)J1(Z,N1(A,R,S1),N1(A,R,S1+1),N1(f,v,S1+1),N1(f,v,S1),I8(u),T1)},guideArrow:(A,R)=>{let v=u0({center:A,direction:R,length:3.6,movement:"through"}),f=R2.ShapeUtils.triangulateShape(v.map(([u,V1])=>new R2.Vector2(u,V1)),[]);for(let u of f)I1(V,...u.map((V1)=>U1(...v[V1],0.18)),I8("#afd6d9"))}},Q2=(A)=>A.reduce((R,v,f)=>f?R+Math.hypot(v[0]-A[f-1][0],v[1]-A[f-1][1]):0,0);E7(D.citySections.map((A)=>({...A,links:A.links.filter((R)=>R.kind!=="cycleway"||Q2(R.points)>=12)})),p2),A7(D.campusStreets,p2);function Y2(A,R){return D.citySections.some((v)=>{let[f,u]=v.axis==="x"?[A,R]:[R,A];if(f<v.sections[0][0]||f>v.sections.at(-1)[0])return!1;let[,V1,,,T1]=W2(v.sections,f);return u>=V1-1&&u<=T1+1&&v.crossingStations.some((s)=>Math.abs(s-f)<9)})}function k1(A,R){return D.citySections.some((v)=>{let[f,u]=v.axis==="x"?[A,R]:[R,A];if(f<v.sections[0][0]||f>v.sections.at(-1)[0])return!1;let[,V1,,,T1]=W2(v.sections,f);return u>=V1-6&&u<=T1+6})}let O2=Y.markings.filter((A)=>A.type==="crosswalk").map((A)=>{let R=A.points.reduce((v,f)=>v+f[1],0)/A.points.length;return h0(A.points,r2(R))}),H2=(A,R)=>O2.some(([v,f])=>{let u=f[0]-v[0],V1=f[1]-v[1],T1=Math.max(0,Math.min(1,((A-v[0])*u+(R-v[1])*V1)/(u*u+V1*V1)));return Math.hypot(v[0]+u*T1-A,v[1]+V1*T1-R)<5});for(let{p:A,axis:R,width:v,marked:f}of D.crossings){let[u,V1]=A,[T1,s]=R,N1=-s,S1=T1;if(L2(u,V1)||H2(u,V1)||Y2(u,V1)||f==="location only"&&k1(u,V1))continue;Q1([[u-N1*v/2,V1-S1*v/2],[u+N1*v/2,V1+S1*v/2]],3.3)}for(let A of D.imagePaint.filter((R)=>!L2(...R.points[0])))M1(Z,r(A.points),0,A.width,A.color,0.121);for(let[,A]of D.curbs){let R=r(A,1);for(let v=1;v<R.length;v++){let f=R[v-1],u=R[v];B1(Z,[f.x,F(f.x,f.z)+0.12,f.z],[u.x,F(u.x,u.z)+0.12,u.z],0.145,"#bab6a6")}}let K=[];for(let{p:A,axis:R,width:v}of D.signals){if(K.some((S1)=>Math.hypot(S1[0]-A[0],S1[1]-A[1])<9))continue;K.push(A);let[f,u]=R,V1=A[1]+f*(v/2+0.8),T1=A[0]-u*(v/2+0.8);if(L2(...A)){let[,S1,,o1]=W2(t,V1);T1=u>0?S1-0.7:o1+0.7}let s=F(T1,V1);B1(Z,[T1,s,V1],[T1,s+4.5,V1],0.14,C7);let N1=[T1+u*2.8,s+4.35,V1-f*2.8];B1(Z,[T1,s+4.35,V1],N1,0.13,C7),B1(Z,[N1[0],N1[1]-0.72,N1[2]],N1,0.3,"#404845");for(let S1=0;S1<3;S1++){let o1=[N1[0]-f*0.17,N1[1]-0.13-0.23*S1,N1[2]-u*0.17];B1(Z,o1,[o1[0]-f*0.05,o1[1],o1[2]-u*0.05],0.13,["#ad7465","#a79764","#688b75"][S1])}}let L=M,b={walk:I8("#8f928e"),fascia:I8("#bec1c0"),soffit:I8("#959a9a"),panel:I8("#c9cbc8"),inner:I8("#b3b5b2"),rail:"#7d878b",pier:"#c2bfb7",tread:I8("#aaa79e"),riser:I8("#8e8b83")},K1=0.9,$1=1.15,P1=(A,R,v)=>[A[0]+R[0]*v,A[1]+R[1]*v],d=(A,R)=>{let v=R[0]-A[0],f=R[1]-A[1],u=Math.hypot(v,f)||1;return[v/u,f/u]},c=(A,R)=>[A[0],R,A[1]];function f1(A,R,v,f,u){let V1=[u[0]*0.08,u[1]*0.08],s=[A[0]-V1[0],A[1]-V1[1]],N1=[R[0]-V1[0],R[1]-V1[1]],S1=[A[0]+V1[0],A[1]+V1[1]],o1=[R[0]+V1[0],R[1]+V1[1]];J1(Z,c(S1,v-K1*0.5),c(o1,f-K1*0.5),c(o1,f+0.3),c(S1,v+0.3),b.panel),J1(Z,c(s,v),c(N1,f),c(N1,f+0.3),c(s,v+0.3),b.inner),J1(Z,c(S1,v+0.3),c(o1,f+0.3),c(N1,f+0.3),c(s,v+0.3),b.panel);let n1=Math.hypot(R[0]-A[0],R[1]-A[1]),A1=Math.max(1,Math.round(n1/1.5));for(let c1=0;c1<=A1;c1++){let F1=c1/A1,$2=v+(f-v)*F1,P2=A[0]+(R[0]-A[0])*F1,A2=A[1]+(R[1]-A[1])*F1;B1(Z,[P2,$2+0.3,A2],[P2,$2+$1,A2],0.06,b.rail)}for(let c1 of[0.7,$1])B1(Z,[A[0],v+c1,A[1]],[R[0],f+c1,R[1]],c1===$1?0.07:0.045,b.rail)}function V2(A,R,v,f,u,V1=[!0,!0],T1=K1){let s=d(A,R),N1=[-s[1],s[0]],S1=u/2,o1=[A[0]+N1[0]*S1,A[1]+N1[1]*S1],n1=[A[0]-N1[0]*S1,A[1]-N1[1]*S1],A1=[R[0]+N1[0]*S1,R[1]+N1[1]*S1],c1=[R[0]-N1[0]*S1,R[1]-N1[1]*S1];J1(Z,c(o1,v),c(A1,f),c(c1,f),c(n1,v),b.walk),J1(Z,c(o1,v-T1),c(A1,f-T1),c(c1,f-T1),c(n1,v-T1),b.soffit);for(let[F1,$2]of[[o1,A1],[n1,c1]])J1(Z,c(F1,v),c($2,f),c($2,f-T1),c(F1,v-T1),b.fascia);if(V1[0])f1(o1,A1,v,f,N1);if(V1[1])f1(n1,c1,v,f,[-N1[0],-N1[1]])}function d1(A,R,v,f,u=K1){let V1=[-R[1],R[0]],T1=f/2,s=[A[0]+V1[0]*T1,A[1]+V1[1]*T1],N1=[A[0]-V1[0]*T1,A[1]-V1[1]*T1];return J1(Z,c(s,v),c(N1,v),c(N1,v-u),c(s,v-u),b.fascia),[s,N1]}function q1(A,R,v=0.7){let f=L(A[0],A[1]);if(R-f<0.3)return;B1(Z,[A[0],f,A[1]],[A[0],R,A[1]],v,b.pier)}for(let A of i?.bridges||[]){let R=A.width,v=-1/0;for(let s of A.decks)for(let N1=1;N1<s.length;N1++)for(let S1=0;S1<=1;S1+=0.05){let o1=s[N1-1][0]+(s[N1][0]-s[N1-1][0])*S1,n1=s[N1-1][1]+(s[N1][1]-s[N1-1][1])*S1;v=Math.max(v,L(o1,n1))}let f=v+5+K1,u=(s)=>s[0].toFixed(1)+","+s[1].toFixed(1),V1=new Map;for(let s of A.flights){if(!V1.has(u(s.at)))V1.set(u(s.at),[]);V1.get(u(s.at)).push(s)}let T1=new Map;for(let s of A.decks)for(let N1 of[s[0],s.at(-1)])T1.set(u(N1),(T1.get(u(N1))||0)+1);for(let s of A.decks)for(let N1=1;N1<s.length;N1++){let S1=s[N1-1],o1=s[N1],n1=d(S1,o1),A1=[-n1[1],n1[0]],c1=[!1,!1];for(let[F1,$2,P2]of[[S1,-1,!0],[o1,1,!1]]){if(P2?N1!==1:N1!==s.length-1)continue;let A2=V1.get(u(F1))||[],E2=T1.get(u(F1))>1,w2=A2.length?Math.max(...A2.map((B2)=>B2.width))+0.3:E2?R/2:0.4,F2=P1(F1,n1,$2*w2);if(V2(P2?F2:F1,P2?F1:F2,f,f,R,[!A2.some((B2)=>B2.dir[0]*A1[0]+B2.dir[1]*A1[1]>0.5),!A2.some((B2)=>B2.dir[0]*A1[0]+B2.dir[1]*A1[1]<-0.5)]),!E2){let[B2,t2]=d1(F2,n1,f,R);if(!A2.some((y2)=>y2.dir[0]*n1[0]*$2+y2.dir[1]*n1[1]*$2>0.5))f1(B2,t2,f,f,[n1[0]*$2,n1[1]*$2])}let S2=L(F1[0],F1[1]);B1(Z,[F1[0]-A1[0]*R*0.25,S2,F1[1]-A1[1]*R*0.25],[F1[0]-A1[0]*R*0.25,f-K1,F1[1]-A1[1]*R*0.25],0.8,b.pier),B1(Z,[F1[0]+A1[0]*R*0.25,S2,F1[1]+A1[1]*R*0.25],[F1[0]+A1[0]*R*0.25,f-K1,F1[1]+A1[1]*R*0.25],0.8,b.pier),B1(Z,[F1[0]-A1[0]*R*0.42,f-K1-0.35,F1[1]-A1[1]*R*0.42],[F1[0]+A1[0]*R*0.42,f-K1-0.35,F1[1]+A1[1]*R*0.42],0.7,b.pier)}if(V2(S1,o1,f,f,R),N1<s.length-1){let F1=R/2,$2=o1,P2=[[-F1,-F1],[F1,-F1],[F1,F1],[-F1,F1]].map(([A2,E2])=>[$2[0]+n1[0]*A2+A1[0]*E2,$2[1]+n1[1]*A2+A1[1]*E2]);J1(Z,...P2.map((A2)=>c(A2,f+0.004)),b.walk),J1(Z,...P2.map((A2)=>c(A2,f-K1)),b.soffit)}}for(let s of A.flights){let{dir:N1,width:S1}=s,o1=A.decks.find((j2)=>u(j2[0])===u(s.at)||u(j2.at(-1))===u(s.at)),n1=o1?u(o1[0])===u(s.at)?d(o1[1],o1[0]):d(o1.at(-2),o1.at(-1)):N1,c1=Math.abs(N1[0]*-n1[1]+N1[1]*n1[0])>0.5?P1(P1(s.at,n1,S1/2+0.15),N1,R/2):P1(s.at,N1,S1+0.3),F1=P1(c1,N1,14),$2=f-L(F1[0],F1[1]),P2=Math.max(4,Math.round($2/0.155)),A2=$2/P2,E2=0.3,w2=Math.floor(P2/2),F2=1.6,S2=(j2)=>j2*E2+(j2>w2?F2-E2:0),B2=[-N1[1],N1[0]],t2=S1/2,y2=(j2,s2,Z8)=>[c1[0]+N1[0]*j2+B2[0]*t2*Z8,s2,c1[1]+N1[1]*j2+B2[1]*t2*Z8];for(let j2=0;j2<P2;j2++){let s2=f-(j2+1)*A2,Z8=S2(j2),b8=j2===w2-1?S2(j2)+F2:S2(j2)+E2;J1(Z,y2(Z8,s2+A2,-1),y2(Z8,s2+A2,1),y2(Z8,s2,1),y2(Z8,s2,-1),b.riser),J1(Z,y2(Z8,s2,-1),y2(Z8,s2,1),y2(b8,s2,1),y2(b8,s2,-1),b.tread)}let T2=S2(P2-1)+E2;for(let j2 of[-1,1]){let s2=[c1[0]+B2[0]*t2*j2,c1[1]+B2[1]*t2*j2],Z8=[s2[0]+N1[0]*T2,s2[1]+N1[1]*T2];J1(Z,c(s2,f),c(Z8,f-$2+A2),c(Z8,f-$2-0.35),c(s2,f-0.75),b.fascia),f1(s2,Z8,f,f-$2+A2,[B2[0]*j2,B2[1]*j2])}J1(Z,y2(0,f-0.75,-1),y2(0,f-0.75,1),y2(T2,f-$2-0.35,1),y2(T2,f-$2-0.35,-1),b.soffit);let E8=P1(c1,N1,S2(w2)+F2/2);q1(E8,f-$2/2-0.3,0.5)}for(let s of A.ramps){let{points:N1,width:S1}=s,o1=[0];for(let F1=1;F1<N1.length;F1++)o1.push(o1[F1-1]+Math.hypot(N1[F1][0]-N1[F1-1][0],N1[F1][1]-N1[F1-1][1]));let n1=L(...N1.at(-1))+0.05,A1=o1.at(-1),c1=(F1)=>f+(n1-f)*F1/A1;for(let F1=1;F1<N1.length;F1++){let $2=N1[F1-1],P2=N1[F1],A2=c1(o1[F1-1]),E2=c1(o1[F1]),w2=Math.max(0.45,Math.min(K1,Math.min(A2,E2)-L(...P2)));if(V2($2,P2,A2,E2,S1,[!0,!0],Math.min(A2,E2)-Math.max(L(...$2),L(...P2))<1.6?Math.max(A2,E2)-Math.min(L(...$2),L(...P2)):w2),F1<N1.length-1){let F2=d($2,P2),S2=P2,B2=S1/2,t2=[[S2[0]-F2[0]*B2-F2[1]*B2,S2[1]-F2[1]*B2+F2[0]*B2],[S2[0]+F2[0]*B2-F2[1]*B2,S2[1]+F2[1]*B2+F2[0]*B2],[S2[0]+F2[0]*B2+F2[1]*B2,S2[1]+F2[1]*B2-F2[0]*B2],[S2[0]-F2[0]*B2+F2[1]*B2,S2[1]-F2[1]*B2-F2[0]*B2]];J1(Z,...t2.map((y2)=>c(y2,E2+0.005)),b.walk)}}for(let F1 of s.columns||[]){let $2=0,P2=1/0;for(let w2=0;w2<N1.length;w2++){let F2=Math.hypot(N1[w2][0]-F1[0],N1[w2][1]-F1[1]);if(F2<P2)P2=F2,$2=w2}let A2=0,E2=1/0;for(let w2=1;w2<N1.length;w2++){let F2=N1[w2-1],S2=N1[w2],B2=S2[0]-F2[0],t2=S2[1]-F2[1],y2=Math.hypot(B2,t2)||1,T2=Math.max(0,Math.min(1,((F1[0]-F2[0])*B2+(F1[1]-F2[1])*t2)/(y2*y2))),E8=Math.hypot(F2[0]+B2*T2-F1[0],F2[1]+t2*T2-F1[1]);if(E8<E2)E2=E8,A2=o1[w2-1]+y2*T2}if(c1(A2)-L(F1[0],F1[1])>1.8)q1(F1,c1(A2)-K1,0.55)}}}for(let[A,R]of D.sportsPaint)M1(_,r(R,1.65),0,A,W3,0.082);for(let[A,R,v,f]of D.goals){let u=F((A[0]+R[0])/2,(A[1]+R[1])/2)+0.055,V1=(T1,s,N1=0)=>[T1[0]-v[0]*N1,u+s,T1[1]-v[1]*N1];for(let T1 of[A,R])B1(_,V1(T1,0),V1(T1,f),0.1,W3),B1(_,V1(T1,f),V1(T1,f*0.77,1.1),0.07,W3),B1(_,V1(T1,f*0.77,1.1),V1(T1,0,1.5),0.07,W3);B1(_,V1(A,f),V1(R,f),0.1,W3),B1(_,V1(A,f*0.77,1.1),V1(R,f*0.77,1.1),0.07,W3)}let b2=new Map;for(let A of B.values()){if(!b2.has(A.group))b2.set(A.group,[]);b2.get(A.group).push({position:A.p,tint:A.c,surface:A.k,...A.group===_?{across:A.a}:{}})}for(let[A,R]of b2)o.push(A===_?d3(A,M2,R,{position:3,tint:3,surface:1,across:3}):d3(A,m1,R,{position:3,tint:3,surface:1}));_.traverse((A)=>{if(A.isMesh)A.onBeforeRender=t1});for(let A of o)A.setWide(W1);for(let A of[Z,_])A.traverse((R)=>{if(R.isMesh)R.renderOrder=J0});B.clear(),Q()}return m}import*as v3 from"three";function R7($,J,Q,M,D,Y,W,H=[]){let G=window.CAMPUS,I=[],F=new v3.Vector3,Z=null;function _(p){if(!W||p.button>0)return;Z={id:p.currentTarget.dataset.id,x:p.clientX,y:p.clientY,pointer:p.pointerId},W.dispatchEvent(new PointerEvent("pointerdown",p)),p.preventDefault()}addEventListener("pointerup",(p)=>{if(!Z||p.pointerId!==Z.pointer)return;let{id:H1,x:x1,y:E1}=Z;if(Z=null,H1&&Math.hypot(p.clientX-x1,p.clientY-E1)<6)setTimeout(()=>D(H1))},!0),addEventListener("pointercancel",()=>{Z=null});let V=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function B(p){let H1=J.get(p.id);if(H1){let E1=p.campus==="thu"&&p.point;return new v3.Vector3(E1?E1[0]:H1.origin[0],H1.bounds[4]+1.3,E1?E1[1]:H1.origin[2])}let x1=p.point;if(!x1){let E1=(p.x-G.screenOrigin[0])/2.1213203436,m1=(p.y-G.screenOrigin[1])/1.0606601718;x1=[(E1+m1)/2,(m1-E1)/2]}return new v3.Vector3(x1[0],M.height(...x1)+0.5,x1[1])}let S={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},C=Object.fromEntries(Object.entries(S).filter(([,p])=>p)),E=new Map;for(let p of $.values()){let H1=B(p);if(!Number.isFinite(H1.x)||!Number.isFinite(H1.z))continue;let x1=V.indexOf(p.district);E.set(p.id,{id:p.id,name:p.name,short:C[p.id],district:p.district,pt:H1,rank:Q.has(p.id)||p.major?-1:x1<0?6:x1,known:!p.unlisted&&!["未命名","待核","未核名","地图单体"].some((E1)=>p.name.includes(E1)),source:p.source,title:[p.name,...p.aliases||[]].join(" · ")})}let N=new Map,U=new Map,q=(p,H1)=>Math.floor(p/30)+","+Math.floor(H1/30);for(let p of E.values()){let H1=q(p.pt.x,p.pt.z);if(!U.has(H1))U.set(H1,[]);U.get(H1).push(p)}for(let p of E.values()){let H1=Math.floor(p.pt.x/30),x1=Math.floor(p.pt.z/30);for(let E1=-1;E1<=1;E1++)for(let m1=-1;m1<=1;m1++)for(let M2 of U.get(H1+E1+","+(x1+m1))||[]){if(M2===p||p.name.length<2||M2.name.length<2||!(p.name.includes(M2.name)||M2.name.includes(p.name)))continue;if((p.pt.x-M2.pt.x)**2+(p.pt.z-M2.pt.z)**2>900)continue;if(!N.has(p.id))N.set(p.id,[]);N.get(p.id).push(M2.id)}}let T=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],P=[...E.values()].sort((p,H1)=>p.rank-H1.rank),k=T.map(([p,H1])=>E.has(p)?{...E.get(p),name:H1||E.get(p).name,priority:!0}:null).filter(Boolean),h=new Set(k.map((p)=>p.id)),x=P.filter((p)=>$.get(p.id)?.major&&!h.has(p.id)),o=420,W1={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},X1=[...E.values()].filter((p)=>p.known&&((p.id in S)||(p.district in W1))&&!h.has(p.id)&&p.name.length>=2&&p.name.length<=12).map((p)=>({...p,weight:p.id in S?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(p.name)?0.8:W1[p.district]})),m=M.info.labels.map(([p,H1,x1])=>({pt:new v3.Vector3(p,x1-M.info.datum+0.12,H1),n:x1,name:x1+" m"})),w=M.info.laser.map(([p,H1,x1,E1,m1,M2,t1])=>({pt:new v3.Vector3(p,M.height(p,H1)+0.3,H1),name:x1.toFixed(2)+" m · "+E1,title:m1+" · "+M2+" · "+t1})),g=new Map,e=4,i=[],I1=0;function U1(p){let H1=performance.now();if(H1-I1<300)return;I1=H1;let x1=p.getBoundingClientRect();i=[];for(let E1 of H){let m1=E1.getBoundingClientRect();if(m1.width&&m1.height&&!E1.closest("[hidden]"))i.push([m1.left-x1.left,m1.top-x1.top,m1.right-x1.left,m1.bottom-x1.top])}}function J1(p,H1,x1,E1,m1,M2){let t1=p-x1/2-e,r=p+x1/2+e,a=H1-E1-2,L1=H1+2;if(t1<0||r>m1||a<0)return!1;return!i.some(([M1,B1,y1,J2])=>t1<y1&&r>M1&&a<J2&&L1>B1)}function b1(p,H1,x1,E1,m1){U1(H1);let{clientWidth:M2,clientHeight:t1}=H1,r=m1.density==="major",a=[],L1=new Set,M1=new Set,B1=0,y1=M2<600,J2=M2<600?12:28,s1=M2<600?42:55;function U2(t,g1,N2=!1){if(!t)return;if(F.copy(t.pt),m1.flat&&g1==="name")F.y=M.height(F.x,F.z)+0.5;if(F.project(p),F.z<-1||F.z>1||Math.abs(F.x)>1||F.y<-1||!N2&&F.y>1)return;let Z2=g1==="minor";if(Z2)g1="name";let L2=Z2?y1?10:12:g1==="name"?y1?10.5:13:g1==="zone"?12:6.5,W2=g1==="name"?N2?18:6:16,X2=(F.x+1)*M2/2,k2=N2?Math.max(40,(1-F.y)*t1/2):(1-F.y)*t1/2,r2=(t.name.length*L2+W2)/2,p2=g1==="name"?"marker"+(t.id===E1?" selected":Z2?" minor":""):"height-label "+g1,Q2=p2+(innerWidth>730?"|w|":"|n|")+t.name,Y2=g.get(Q2),k1=Y2?Y2[0]/2+e:r2;if(X2<k1||X2>M2-k1||k2<(Y2?Y2[1]+2:23)||k2<23||k2>t1-8||Y2&&!J1(X2,k2,Y2[0],Y2[1],M2,t1))return;if(!N2&&r&&g1==="name"&&(k2<Math.min(80,t1*0.16)||k2>t1-Math.min(95,t1*0.12)))return;let O2=Z2?6:r?J2:4,H2=Z2?26:r?s1:25;if(!N2&&(L1.has(t.name)||N.get(t.id)?.some(($1)=>M1.has($1))||a.some(([$1,P1,d])=>Math.abs($1-X2)<d+r2+O2&&Math.abs(P1-k2)<H2)))return;let K=I[B1];if(!K)K=document.createElement("button"),K.type="button",K.onpointerdown=_,K.onclick=($1)=>{if((!W||$1.detail===0)&&K.dataset.id)D(K.dataset.id)},I.push(K),Y.append(K);if(B1++,K.hidden)K.hidden=!1;if(K.className!==p2)K.className=p2;if(K.textContent!==t.name)K.textContent=t.name;if(!Y2){let $1=[K.offsetWidth,K.offsetHeight];if($1[0]>0){if(g.set(Q2,$1),!J1(X2,k2,$1[0],$1[1],M2,t1)){K.hidden=!0,B1--;return}}}let L=t.title||t.name,b=t.id||"",K1=g1==="name"?0:-1;if(K.title!==L)K.title=L;if(K.dataset.id!==b)K.dataset.id=b;if(K.tabIndex!==K1)K.tabIndex=K1;if(K.style.translate=Math.round(X2)+"px "+Math.round(k2)+"px",a.push([X2,k2,r2]),g1==="name"){if(L1.add(t.name),t.id)M1.add(t.id)}}let e1=m1.density!=="none";if(e1&&m1.zones)for(let t of m1.zones)U2(t,"zone");if(e1){let t=E.get(E1),g1=m1.focusPin?.id===E1?m1.focusPin.pt:null,N2=t&&m1.top?.(E1);U2(t&&g1?{...t,pt:g1}:t&&N2>t.pt.y-1.3?{...t,pt:t.pt.clone().setY(N2+1.3)}:t,"name",!0)}if(m1.laser)for(let t of w)U2(t,"laser");if(m1.contours){for(let t of m)if(t.n%m1.interval===0)U2(t,"contour")}let j1=J.get(E1)?.bounds||$.get(E1)?.bounds,C1=j1?(t)=>t.x>j1[0]-4&&t.x<j1[3]+4&&t.z>j1[2]-4&&t.z<j1[5]+4:()=>!1,Q1=P;if(m1.density==="major"){for(let t of x)F.copy(t.pt).project(p),t.distance=F.x**2+F.y**2;Q1=[...k,...x.sort((t,g1)=>t.distance-g1.distance)]}let G1=Math.max(4,Math.min(10,Math.round(M2*t1/60000)+1));if(e1)for(let t of Q1){if(m1.density==="major"&&L1.size>=G1)break;if(!t.known||t.id===E1||C1(t.pt)||!t.priority&&(x1>680&&t.rank>4||x1>350&&t.rank>7))continue;U2(t,"name")}if(e1&&m1.density==="major"&&x1<o){let t=x1*1.3,g1=m1.center?.x??0,N2=m1.center?.z??0,Z2=[];for(let X2 of X1){if(x1>260&&X2.weight>0.3||Math.abs(X2.pt.x-g1)>t||Math.abs(X2.pt.z-N2)>t||M1.has(X2.id)||X2.id===E1||C1(X2.pt))continue;if(F.copy(X2.pt).project(p),Math.abs(F.x)>0.92||Math.abs(F.y)>0.92)continue;Z2.push([X2.weight+Math.hypot(F.x,F.y*0.8),X2])}Z2.sort((X2,k2)=>X2[0]-k2[0]);let L2=M2<600?5:9,W2=0;for(let[,X2]of Z2){if(W2>=L2)break;let k2=B1;if(U2(X2.short?{...X2,name:X2.short}:X2,"minor"),B1>k2)W2++}}for(let t=B1;t<I.length;t++)if(!I[t].hidden)I[t].hidden=!0}return{render:b1,anchor:B}}import{Controls as V4,MOUSE as g3,Quaternion as S7,Spherical as j7,TOUCH as x3,Vector2 as d8,Vector3 as J3,Plane as N4,Ray as W4,MathUtils as M4}from"three";var z7={type:"change"},d0={type:"start"},w7={type:"end"},V0=new W4,k7=new N4,B4=Math.cos(70*M4.DEG2RAD),U8=new J3,z8=2*Math.PI,e2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},c0=0.000001;class l0 extends V4{constructor($,J=null){super($,J);if(this.state=e2.NONE,this.enabled=!0,this.target=new J3,this.cursor=new J3,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:g3.ROTATE,MIDDLE:g3.DOLLY,RIGHT:g3.PAN},this.touches={ONE:x3.ROTATE,TWO:x3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new J3,this._lastQuaternion=new S7,this._lastTargetPosition=new J3,this._quat=new S7().setFromUnitVectors($.up,new J3(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new j7,this._sphericalDelta=new j7,this._scale=1,this._panOffset=new J3,this._rotateStart=new d8,this._rotateEnd=new d8,this._rotateDelta=new d8,this._panStart=new d8,this._panEnd=new d8,this._panDelta=new d8,this._dollyStart=new d8,this._dollyEnd=new d8,this._dollyDelta=new d8,this._dollyDirection=new J3,this._mouse=new d8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=G4.bind(this),this._onPointerDown=U4.bind(this),this._onPointerUp=D4.bind(this),this._onContextMenu=E4.bind(this),this._onMouseWheel=O4.bind(this),this._onKeyDown=F4.bind(this),this._onTouchStart=L4.bind(this),this._onTouchMove=P4.bind(this),this._onMouseDown=I4.bind(this),this._onMouseMove=_4.bind(this),this._interceptControlDown=A4.bind(this),this._interceptControlUp=C4.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(z7),this.update(),this.state=e2.NONE}update($=null){let J=this.object.position;if(U8.copy(J).sub(this.target),U8.applyQuaternion(this._quat),this._spherical.setFromVector3(U8),this.autoRotate&&this.state===e2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let Q=this.minAzimuthAngle,M=this.maxAzimuthAngle;if(isFinite(Q)&&isFinite(M)){if(Q<-Math.PI)Q+=z8;else if(Q>Math.PI)Q-=z8;if(M<-Math.PI)M+=z8;else if(M>Math.PI)M-=z8;if(Q<=M)this._spherical.theta=Math.max(Q,Math.min(M,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(Q+M)/2?Math.max(Q,this._spherical.theta):Math.min(M,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let D=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Y=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),D=Y!=this._spherical.radius}if(U8.setFromSpherical(this._spherical),U8.applyQuaternion(this._quatInverse),J.copy(this.target).add(U8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Y=null;if(this.object.isPerspectiveCamera){let W=U8.length();Y=this._clampDistance(W*this._scale);let H=W-Y;this.object.position.addScaledVector(this._dollyDirection,H),this.object.updateMatrixWorld(),D=!!H}else if(this.object.isOrthographicCamera){let W=new J3(this._mouse.x,this._mouse.y,0);W.unproject(this.object);let H=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),D=H!==this.object.zoom;let G=new J3(this._mouse.x,this._mouse.y,0);G.unproject(this.object),this.object.position.sub(G).add(W),this.object.updateMatrixWorld(),Y=U8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Y!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Y).add(this.object.position);else if(V0.origin.copy(this.object.position),V0.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(V0.direction))<B4)this.object.lookAt(this.target);else k7.setFromNormalAndCoplanarPoint(this.object.up,this.target),V0.intersectPlane(k7,this.target)}else if(this.object.isOrthographicCamera){let Y=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Y!==this.object.zoom)this.object.updateProjectionMatrix(),D=!0}if(this._scale=1,this._performCursorZoom=!1,D||this._lastPosition.distanceToSquared(this.object.position)>c0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>c0||this._lastTargetPosition.distanceToSquared(this.target)>c0)return this.dispatchEvent(z7),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return z8/60*this.autoRotateSpeed*$;else return z8/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){U8.setFromMatrixColumn(J,0),U8.multiplyScalar(-$),this._panOffset.add(U8)}_panUp($,J){if(this.screenSpacePanning===!0)U8.setFromMatrixColumn(J,1);else U8.setFromMatrixColumn(J,0),U8.crossVectors(this.object.up,U8);U8.multiplyScalar($),this._panOffset.add(U8)}_pan($,J){let Q=this.domElement;if(this.object.isPerspectiveCamera){let M=this.object.position;U8.copy(M).sub(this.target);let D=U8.length();D*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*D/Q.clientHeight,this.object.matrix),this._panUp(2*J*D/Q.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/Q.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/Q.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let Q=this.domElement.getBoundingClientRect(),M=$-Q.left,D=J-Q.top,Y=Q.width,W=Q.height;this._mouse.x=M/Y*2-1,this._mouse.y=-(D/W)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(z8*this._rotateDelta.x/J.clientHeight),this._rotateUp(z8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Q=0.5*($.pageX+J.x),M=0.5*($.pageY+J.y);this._rotateStart.set(Q,M)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Q=0.5*($.pageX+J.x),M=0.5*($.pageY+J.y);this._panStart.set(Q,M)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),Q=$.pageX-J.x,M=$.pageY-J.y,D=Math.sqrt(Q*Q+M*M);this._dollyStart.set(0,D)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let Q=this._getSecondPointerPosition($),M=0.5*($.pageX+Q.x),D=0.5*($.pageY+Q.y);this._rotateEnd.set(M,D)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(z8*this._rotateDelta.x/J.clientHeight),this._rotateUp(z8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Q=0.5*($.pageX+J.x),M=0.5*($.pageY+J.y);this._panEnd.set(Q,M)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),Q=$.pageX-J.x,M=$.pageY-J.y,D=Math.sqrt(Q*Q+M*M);this._dollyEnd.set(0,D),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Y=($.pageX+J.x)*0.5,W=($.pageY+J.y)*0.5;this._updateZoomParameters(Y,W)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new d8,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,Q={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:Q.deltaY*=16;break;case 2:Q.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)Q.deltaY*=10;return Q}}function U4($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function G4($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function D4($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(w7),this.state=e2.NONE;break;case 1:let J=this._pointers[0],Q=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:Q.x,pageY:Q.y});break}}function I4($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case g3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=e2.DOLLY;break;case g3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=e2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=e2.ROTATE}break;case g3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=e2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=e2.PAN}break;default:this.state=e2.NONE}if(this.state!==e2.NONE)this.dispatchEvent(d0)}function _4($){switch(this.state){case e2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case e2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case e2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function O4($){if(this.enabled===!1||this.enableZoom===!1||this.state!==e2.NONE)return;$.preventDefault(),this.dispatchEvent(d0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(w7)}function F4($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function L4($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case x3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=e2.TOUCH_ROTATE;break;case x3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=e2.TOUCH_PAN;break;default:this.state=e2.NONE}break;case 2:switch(this.touches.TWO){case x3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=e2.TOUCH_DOLLY_PAN;break;case x3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=e2.TOUCH_DOLLY_ROTATE;break;default:this.state=e2.NONE}break;default:this.state=e2.NONE}if(this.state!==e2.NONE)this.dispatchEvent(d0)}function P4($){switch(this._trackPointer($),this.state){case e2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case e2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case e2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case e2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=e2.NONE}}function E4($){if(this.enabled===!1)return;$.preventDefault()}function A4($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function C4($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as R1 from"three";import*as L8 from"three";function v7($,J,Q,M,D){let Y=!1,W=null,H=0,G=new L8.Box3;for(let I of J.models)if(I.signs)G.expandByPoint(new L8.Vector3(...I.bounds.slice(0,3))),G.expandByPoint(new L8.Vector3(...I.bounds.slice(3)));return function(F){let Z=J.signTexture;if(!Z||W||Y||Date.now()<H||!F.intersectsBox(G))return;Y=!0,B8(Q+Z.file+"?v="+J.geometryRevision,{priority:"low"}).then((_)=>{_.anisotropy=8;let V=[],B=[],S=[];for(let N of J.models){let U=N.signs;if(!U)continue;for(let q=0;q<U.length;q+=5){for(let T=0;T<3;T++)V.push(N.origin[T]+U[q+T]/64);B.push(U[q+3]/(16*Z.size[0]),U[q+4]/(16*Z.size[1]))}}for(let N=0;N<V.length/9;N++){let U=(J1)=>V.slice(N*9+J1*3,N*9+J1*3+3),q=(J1)=>B.slice(N*6+J1*2,N*6+J1*2+2),[T,P,k]=[U(0),U(1),U(2)],[h,x,o]=[q(0),q(1),q(2)],W1=[0,1,2].map((J1)=>P[J1]-T[J1]),X1=[0,1,2].map((J1)=>k[J1]-T[J1]),m=[x[0]-h[0],x[1]-h[1]],w=[o[0]-h[0],o[1]-h[1]],g=m[0]*w[1]-m[1]*w[0]||0.000000000001,e=[0,1,2].map((J1)=>(W1[J1]*w[1]-X1[J1]*m[1])/g),i=[0,1,2].map((J1)=>(X1[J1]*m[0]-W1[J1]*w[0])/g),I1=[-(e[1]*i[2]-e[2]*i[1]),-(e[2]*i[0]-e[0]*i[2]),-(e[0]*i[1]-e[1]*i[0])],U1=Math.hypot(...I1)||1;for(let J1=0;J1<3;J1++)S.push(I1[0]/U1,I1[1]/U1,I1[2]/U1)}let C=new L8.BufferGeometry;C.setAttribute("position",new L8.Float32BufferAttribute(V,3)),C.setAttribute("uv",new L8.Float32BufferAttribute(B,2)),C.setAttribute("facing",new L8.Float32BufferAttribute(S,3));let E=new L8.ShaderMaterial({uniforms:{...M,lettering:{value:_}},side:L8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
        `});W=new L8.Mesh(C,E),t8(W,()=>{$.add(W),D()})},()=>{Y=!1,H=Date.now()+5000})}}function x7($,J,Q,M,D){let Y=null,W=null,H=null,G,I=[],F=new Map;function Z(B){for(let S of B)M(S)}function _(){clearTimeout(G),H?.terminate(),H=null,Z(I),I=[]}function V(B){if(B!==null&&Date.now()<(F.get(B)||0))B=null;if(B===W)return;if(_(),W=B,Y)Z(Y.meshes),Y=null;if(B===null)return;G=setTimeout(()=>{let S=$[B],C=S.parts,E=0;H=new Worker("orbit-worker.js");let N=()=>{F.set(B,Date.now()+30000),_(),W=null,D()};function U(){let[q,T]=C[E];H.postMessage({key:B,url:"art/3d/parts/"+S.file+"-"+q+".bin.gz"+J,roofs:!0,groups:[[{index:B,origin:S.origin,offset:0,count:T,retint:S.retint}]]})}H.onerror=N,H.onmessage=({data:q})=>{if(q.error){N();return}if(q.batch){let T=Q(q.batch);T.visible=!1,I.push(T)}if(q.done&&++E===C.length){Y={index:B,meshes:I},I=[],H.terminate(),H=null;for(let T of Y.meshes)T.visible=!0;D()}else if(q.done)U()},U()},180)}return{update:V,showing:(B)=>Y?.index===B,requested:()=>W,meshes:()=>Y?.meshes||[]}}import*as p8 from"three";var g7={},o0=6,f7=14;function N0(){return 0}function n0($){let J=(Q)=>{let M=N0(Q)>0;if(M==="FACADES"in $.defines)return;if(M)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(Y8.tier),D8(J)}function T4($,J){let Q=g7[J.includes("tsinghua")?"thu":"pku"]||{},M=new Float32Array($.length*o0*4);for(let[Y,W]of $.entries()){let H=Q[W.id];if(!H)continue;let G=Y*o0*4,I=H.ent||[],F=I[0]||[0,0,-1,0],Z=I[1]||[0,0,-1,0];M.set([W.bounds[1],H.fh,H.g,H.st],G),M.set([H.wall[0]/255,H.wall[1]/255,H.wall[2]/255,H.sty+16*(H.flat||0)],G+4),M.set([H.w[0],H.w[1],H.w[2],H.w[3]],G+8),M.set([H.frame[0]/255,H.frame[1]/255,H.frame[2]/255,H.px],G+12),M.set([H.pz,F[0],F[1],F[2]*8+F[3]],G+16);let _=H.base?(H.base[0]>>3<<10|H.base[1]>>3<<5|H.base[2]>>3)*4+(H.bs||1):0;M.set([Z[0],Z[1],Z[2]*8+Z[3],_],G+20)}let D=new p8.DataTexture(M,o0,$.length,p8.RGBAFormat,p8.FloatType);return D.needsUpdate=!0,D}function b7($,J){let Q={facadeTex:{value:T4($,J)},facadeLevel:{value:N0(Y8.tier)}};return D8((M)=>{Q.facadeLevel.value=N0(M)}),Q}var y7=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,h7=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${f7}.)return f;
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
}`;function u7($,J,Q){let D=(g7[Q.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!D||!D.ent||N0(Y8.tier)===0)return null;let Y=[],W=[],H=[0.8,0.79,0.76],G=[0.7,0.69,0.66];function I(Z,_,V,B,S,C,E){let N=[[Z,_,V],[B,_,V],[B,S,V],[Z,S,V],[Z,_,C],[B,_,C],[B,S,C],[Z,S,C]],U=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[q,T,P,k]of U)for(let h of[q,T,P,q,P,k])Y.push(...N[h]),W.push(E[0]*255,E[1]*255,E[2]*255,f7)}for(let[Z,_,V,B]of D.ent){let k=function(h,x,o,W1,X1,m,w){let g=[Z+E*h+S*o,Z+E*x+S*o,Z+E*x+S*W1,Z+E*h+S*W1],e=[_+N*h+C*o,_+N*x+C*o,_+N*x+C*W1,_+N*h+C*W1];I(Math.min(...g),X1,Math.min(...e),Math.max(...g),m,Math.max(...e),w)},S=V===0?1:V===1?-1:0,C=V===3?1:V===4?-1:0,E=C,N=-S,U=$.bounds[1],q=B/2+0.7,T=B>3?2.2:1.6,P=Math.min(D.g-0.25,3.05);if(k(-q,q,-0.4,T,U+P-0.22,U+P,H),B>3)k(-q+0.15,-q+0.4,T-0.35,T-0.1,U,U+P-0.22,G),k(q-0.4,q-0.15,T-0.35,T-0.1,U,U+P-0.22,G);for(let h=0;h<3;h++)k(-q+0.2-h*0.12,q-0.2+h*0.12,-0.3,0.5+(h+1)*0.32,U-0.02,U+0.38-h*0.12,G)}let F=new p8.BufferGeometry;return F.setAttribute("position",new p8.BufferAttribute(new Float32Array(Y),3)),F.setAttribute("tint",new p8.BufferAttribute(new Uint8Array(W),4,!0)),F.setAttribute("owner",new p8.BufferAttribute(new Uint16Array(Y.length/3).fill(J),1)),F.computeBoundingSphere(),F.computeBoundingBox(),F}import*as m8 from"three";function p7($,J){let Q=1/0,M=1/0,D=1/0,Y=-1/0,W=-1/0,H=-1/0;for(let G=0;G<J.length;G+=3){let I=J[G],F=J[G+1],Z=J[G+2];if(I<Q)Q=I;if(I>Y)Y=I;if(F<M)M=F;if(F>W)W=F;if(Z<D)D=Z;if(Z>H)H=Z}if(!(Q<=Y)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new m8.Box3(new m8.Vector3(Q,M,D),new m8.Vector3(Y,W,H)),$.boundingSphere=new m8.Sphere(new m8.Vector3((Q+Y)/2,(M+W)/2,(D+H)/2),Math.hypot(Y-Q,W-M,H-D)/2)}function m7($){let J=1/0,Q=1/0,M=1/0,D=-1/0,Y=-1/0,W=-1/0;for(let H=0;H<$.length;H+=3){let G=$[H],I=$[H+1],F=$[H+2];if(G<J)J=G;if(G>D)D=G;if(I<Q)Q=I;if(I>Y)Y=I;if(F<M)M=F;if(F>W)W=F}return J<=D?new m8.Box3(new m8.Vector3(J,Q,M),new m8.Vector3(D,Y,W)):new m8.Box3}import*as i1 from"three";var q4=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],R4=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],S4=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],j4=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class i0 extends Error{}var i3=null;function z4(){if(i3)return i3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};i3=class{constructor(Q){this.real=Q,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=i3.prototype;for(let Q of S4)if(Q in $)J[Q]=function(...M){this.ops.push(1,Q,M)};for(let Q of q4)if(Q in $)J[Q]=function(...M){if(this.ops.push(1,Q,M),this.mirror[Q](...M),Q==="save")this.stack.push({...this.state});else if(Q==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let Q of R4)if(Q in $)J[Q]=function(...M){return this.real[Q](...M)};for(let Q of j4)if(Q in $)Object.defineProperty(J,Q,{get(){return Q in this.state?this.state[Q]:this.real[Q]},set(M){this.state[Q]=M,this.ops.push(0,Q,M)}});for(let Q of Object.getOwnPropertyNames($))if(!(Q in J)&&typeof Object.getOwnPropertyDescriptor($,Q).value==="function")J[Q]=()=>{throw new i0(Q)};return i3}var W0=null;function c7($,J,Q){let M=z4();if(!W0){let Y=document.createElement("canvas");Y.width=Y.height=1,W0=Y.getContext("2d")}W0.setTransform($.getTransform());let D=new M($);D.mirror=W0;try{J(D,...Q)}catch(Y){if(Y instanceof i0)return null;throw Y}return D.ops}function d7($,J,Q,M){let D=Q;while(D<J.length){let Y=Math.min(J.length,D+1536);for(;D<Y;D+=3)if(J[D]===0)$[J[D+1]]=J[D+2];else $[J[D+1]](...J[D+2]);if(performance.now()>=M)break}return D}function s0($){let J=0,Q=new Set;return $.traverse((M)=>{if(!M.isMesh)return;let D=M.geometry,Y=M.material.uniforms?.map?.value,W=Y?.image;if(!Q.has(D)){Q.add(D);for(let H of[...Object.values(D.attributes),D.index])J+=H?.array.byteLength||0}if(W&&!Q.has(Y))Q.add(Y),J+=W.width*W.height*4*4/3}),Math.round(J)}function l7($){$.traverse((J)=>{if(J.isMesh)J.geometry.dispose(),J.material.uniforms?.map?.value?.dispose()})}function o7($,J){let Q=$.reduce((D,Y)=>D+Y.bytes,0),M=[];for(let D of $.filter((Y)=>!Y.keep).sort((Y,W)=>Y.used-W.used)){if(Q<=J)break;M.push(D),Q-=D.bytes}return M}function n7($,J,Q){$.updateMatrixWorld(!0);let M=new Map;$.traverse((Y)=>{if(Y.isMesh&&Y.geometry?.attributes.position)M.set(Y.geometry,(M.get(Y.geometry)||0)+1)});let D=0;return $.traverse((Y)=>{if(!Y.isMesh||Y.isInstancedMesh||!Y.geometry?.attributes.position)return;let W=Y.matrixWorld.elements,H=Y.geometry.attributes.position;if(Math.abs(W[1])>0.000001||Math.abs(W[9])>0.000001||Math.abs(W[4])>0.000001||Math.abs(W[6])>0.000001||!(W[5]>0))return;let G=H,I=!1;for(let F=0;F<H.count;F++){let Z=H.getX(F),_=H.getY(F),V=H.getZ(F),B=W[1]*Z+W[5]*_+W[9]*V+W[13];if(B>Q+0.12)continue;let S=W[0]*Z+W[4]*_+W[8]*V+W[12],C=W[2]*Z+W[6]*_+W[10]*V+W[14],E=J(S,C);if(!(B-E>0.1))continue;if(!I){if(M.get(Y.geometry)>1)Y.geometry=Y.geometry.clone(),M.set(Y.geometry,1);G=Y.geometry.attributes.position,I=!0}G.setY(F,_+(E-0.05-B)/W[5]),D++}if(I)G.needsUpdate=!0,Y.geometry.computeBoundingBox(),Y.geometry.computeBoundingSphere()}),D}var Y3=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-b9ze85wa.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-n6bx4pvm.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-yk3y4tav.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-d4qdjepy.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-72hp8nh0.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-e6fnk0vb.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-yjwk0fda.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-e129c0sp.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-033053y3.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-bcgw8ccx.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-c83xjvbf.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-6arvmgkn.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-gpqzx8c4.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-2ef83hg8.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-4v95tf25.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-qyn8a9fb.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-m6vyyp08.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-dyxm48at.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-dyxm48at.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-dyxm48at.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-dyxm48at.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-dyxm48at.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-dyxm48at.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-kh4etvhq.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-43tb9fqk.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-2mqgaza1.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-1dg3hcfx.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-rqx6wnjd.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-rehzs2mz.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-rehzs2mz.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-rehzs2mz.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-rehzs2mz.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-zb849hea.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-zb849hea.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-6tmj2c9e.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-hfttdcdf.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-je7p9fda.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-1bj5rg9s.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-2szgnjng.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-mkzb6yea.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-5txzj4tb.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-ybzgfhyw.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-d3kr1jxa.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-kpy02q27.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-0ah9y4x4.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-1wkhmcj4.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-k9p2g74z.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-z7dwag3s.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-skb50ra8.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-skb50ra8.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-skb50ra8.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-bwneecs1.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-r9dhv1aa.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-r9dhv1aa.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-r9dhv1aa.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-r9dhv1aa.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-r9dhv1aa.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-r9dhv1aa.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-nv549nkv.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-nv549nkv.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-nv549nkv.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-nv549nkv.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-nw2ez8cj.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-6rd0e8hm.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-72069149.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-5w5zn2yn.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-n2a2c5wk.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-013c90xz.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-kqyza7g5.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-3cgxa8h2.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-5p6t9epk.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-d47h6gj1.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-ffgwpc32.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-yr9cpwhm.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-sedcp30r.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-yr2af57f.js")},{id:"thu-xuetang-plaza",campus:"thu",replaces:[],at:[1598.1,-917.5],radius:48,base:"way/158112141",load:()=>import("./xuetang-plaza-z1wy20ym.js")},{id:"thu-music-hall",view:{azimuth:0,front:[1572,-938.5],wall:15.4},campus:"thu",replaces:["way/226671400"],load:()=>import("./xuetang-wing-046jh9md.js").then(($)=>({default:$.MUSIC}))},{id:"thu-history-museum",view:{azimuth:0,front:[1597.2,-960.4]},campus:"thu",replaces:["way/226671389"],load:()=>import("./xuetang-wing-046jh9md.js").then(($)=>({default:$.MUSEUM}))},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-7rytxf37.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-jxf3te45.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-cdpcy0c7.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-7sv8kqtg.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-60ccs2xr.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-pq630g3d.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-1sq39h6a.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-cf5zm1kh.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-kknshmac.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-7czp3w2j.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-1ryg6bza.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-b47tzmy7.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-w4vp3e0r.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-r0hrfd3a.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-r0hrfd3a.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-r0hrfd3a.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-6zghjkgy.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-qm257mmw.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-3h811gxg.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-rd532sp7.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-w6856tyj.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-m7dn0b72.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-dbdydzt4.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-dbdydzt4.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-392qcmah.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-bts0fcxy.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-tnxgk9zn.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-40e90cmw.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-vmzztsty.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-aar77f2e.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-kj2d2qng.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-zs1mxn3m.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-7rx4v0sr.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-jbm59p5j.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-pkhh6kr7.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-er1rcwm2.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-qt9g1d3v.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-evrskedt.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-74t4ntmh.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-pvtdeg9a.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830","relation/18997426"],load:()=>import("./zhaolan-jv2sfp7y.js")},{id:"thu-art-museum",view:{azimuth:40,tilt:24},campus:"thu",replaces:["way/451335313"],load:()=>import("./art-museum-27q4f3g6.js")}],r0=[8000,20000,40000],s7=[[453.4,134.8,7]];function t0($){let J=Y3.find((Q)=>Q.view&&(Q.replaces.includes($)||Q.place===$||Q.clip?.model===$));return J?{tilt:25,...J.view}:null}function i7($={}){let J={...z1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new i1.Vector3(...a7($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new i1.Vector2(0,1)},flood:{value:new i1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new i1.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},Q={};if($.fine)Q.FINE=1;if($.flat)Q.FLAT=1;if($.batch)Q.BATCH=1;if($.vine)Q.VINE=1;if($.lawn)Q.LAWN=1;if($.roofTiles)Q.ROOF_TILES=1;return new i1.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??i1.FrontSide,defines:Q,vertexShader:`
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
      }`})}var a0=new WeakMap;function r7($){if(a0.has($))return a0.get($);let J=$.image,Q=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),M=()=>[1,1,1,1];try{let D=document.createElement("canvas");D.width=D.height=Q;let Y=D.getContext("2d",{willReadFrequently:!0});Y.drawImage(J,0,0,Q,Q);let W=Y.getImageData(0,0,Q,Q).data,H=new Float64Array((Q+1)*(Q+1)*4);for(let F=0;F<Q;F++)for(let Z=0;Z<Q;Z++)for(let _=0;_<4;_++){let V=((F+1)*(Q+1)+Z+1)*4+_;H[V]=W[(F*Q+Z)*4+_]/255+H[V-4]+H[V-(Q+1)*4]-H[V-(Q+1)*4-4]}let G=(F,Z,_,V,B)=>{let S=(_-F)*(V-Z);for(let C=0;C<4;C++)B[C]+=H[(V*(Q+1)+_)*4+C]-H[(Z*(Q+1)+_)*4+C]-H[(V*(Q+1)+F)*4+C]+H[(Z*(Q+1)+F)*4+C];return S},I=(F,Z)=>{if(Z-F>=1)return[[0,Q]];let _=F-Math.floor(F),V=_+(Z-F),B=Math.floor(_*Q),S=Math.max(B+1,Math.ceil(V*Q));return S<=Q?[[B,S]]:[[B,Q],[0,S-Q]]};M=(F,Z,_,V)=>{let B=[0,0,0,0],S=0;if($.flipY){let C=1-V;V=1-Z,Z=C}for(let[C,E]of I(F,_))for(let[N,U]of I(Z,V))S+=G(C,N,E,U,B);return B.map((C)=>C/Math.max(1,S))}}catch{}return a0.set($,M),M}function k4($){let J=[],Q=[],M=(Y)=>Math.max(0,Math.min(255,Math.round(Y*255)));$.updateMatrixWorld(!0);let D=new i1.Vector3;return $.traverse((Y)=>{if(!Y.isMesh)return;let W=Y.geometry.index?Y.geometry.toNonIndexed():Y.geometry,H=Y.material.uniforms||{},G=W.attributes.position,I=W.attributes.color,F=W.attributes.uv,Z=H.hasMap?.value>0.5?H.map.value:null,_=Z?r7(Z):null,V=Y.material.defines?.LAWN?1:Y.material.defines?.VINE?2:0,B=H.tintColor?.value||{x:1,y:1,z:1},S=H.glow?.value||0,C=H.flood?.value;for(let E=0;E+2<G.count;E+=3){let N=[1,1,1,1];if(_&&F){let U=[F.getX(E),F.getX(E+1),F.getX(E+2)],q=[F.getY(E),F.getY(E+1),F.getY(E+2)];N=_(Math.min(...U),Math.min(...q),Math.max(...U)+0.0001,Math.max(...q)+0.0001)}for(let U=E;U<E+3;U++){D.fromBufferAttribute(G,U).applyMatrix4(Y.matrixWorld),J.push(D.x,D.y,D.z);let q=I?I.getX(U):1,T=I?I.getY(U):1,P=I?I.getZ(U):1,k=C?.x>0?C.x*Math.exp(-Math.max(0,D.y-C.y)/C.z)*(0.3*q*B.x*N[0]+0.59*T*B.y*N[1]+0.11*P*B.z*N[2])*1.1:0;Q.push(M(q*B.x*N[0]),M(T*B.y*N[1]),M(P*B.z*N[2]),Math.round(Math.min(1,S*(1-N[3])+k)*63)*4+V)}}}),{pos:Float32Array.from(J),paint:Uint8Array.from(Q)}}function a7($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function w4($,J){let Q=[],M=0;for(let Z of $){let _=Z.geometry;if(_.index)_=_.toNonIndexed();if(Z.matrix)_=_.clone().applyMatrix4(Z.matrix);if(!_.attributes.normal)_.computeVertexNormals();let V=_.attributes.position.array,B=_.attributes.normal.array,S=_.attributes.uv?.array,C=V.length/3;if(Z.uv){let[E,N,U,q]=Z.uv,T=new Float32Array(C*2);for(let P=0;P<C;P++){let k=S?Math.min(1,Math.max(0,S[2*P])):0.5,h=S?Math.min(1,Math.max(0,S[2*P+1])):0.5;T[2*P]=E+k*U,T[2*P+1]=N+(1-h)*q}S=T}Q.push({part:Z,p:V,n:B,uv:S,count:C}),M+=C}let D=new Float32Array(M*3),Y=new Float32Array(M*3),W=new Float32Array(M*3),H=new Float32Array(M*2),G=0;for(let{part:Z,p:_,n:V,uv:B,count:S}of Q){if(D.set(_,G*3),Y.set(V.length===_.length?V:V.subarray(0,_.length),G*3),Z.colors)W.set(Z.colors.length>S*3?Z.colors.slice(0,S*3):Z.colors,G*3);else{let[C,E,N]=a7(Z.color??16777215);for(let U=G*3,q=(G+S)*3;U<q;U+=3)W[U]=C,W[U+1]=E,W[U+2]=N}if(B)H.set(B.length>S*2?B.subarray(0,S*2):B,G*2);G+=S}let I=new i1.BufferGeometry;I.setAttribute("position",new i1.BufferAttribute(D,3)),I.setAttribute("normal",new i1.BufferAttribute(Y,3)),I.setAttribute("color",new i1.BufferAttribute(W,3)),I.setAttribute("uv",new i1.BufferAttribute(H,2)),I.computeBoundingSphere(),I.computeBoundingBox();let F=new i1.Mesh(I,J);return F.layers.enable(2),F}function v4($){let J=0;return $.traverse((Q)=>{if(Q.isMesh){let M=Q.geometry;J+=(M.index?M.index.count:M.attributes.position.count)/3}}),J}function l8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let Q=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let M of Q){for(let D of Object.keys(M.uniforms||{}))if(D==="map"&&M.uniforms.map.value)M.uniforms.map.value.dispose();M.dispose()}})}function t7($,J,Q,M,D=()=>{}){let Y=0,W=120,H=()=>{if(!Y)Y=setTimeout(()=>{Y=0,D()},W)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let G=new i1.Group;G.name="landmarks",$.add(G);let I=new i1.Frustum,F=new i1.Matrix4,Z=[];for(let K of Y3){if(!K.load)continue;let L=J.find((f1)=>f1.campus===K.campus);if(!L)continue;let b=K.replaces.map((f1)=>L.models.find((V2)=>V2.id===f1)).filter(Boolean);if(K.replaces.length&&!b.length)continue;let K1=K.clip&&L.models.find((f1)=>f1.id===K.clip.model);if(K.clip&&!K1)continue;if(K1&&!b.length)b.push(K1);let $1=(f1)=>L.models.find((V2)=>V2.id===f1.base)?.bounds[1]??Q(...f1.at),P1=new i1.Box3;if(b.length&&!K.at)for(let f1 of b)P1.expandByPoint(new i1.Vector3(...f1.bounds.slice(0,3))),P1.expandByPoint(new i1.Vector3(...f1.bounds.slice(3)));else{let[f1,V2]=K.at,d1=Q(f1,V2),q1=K.radius;P1.set(new i1.Vector3(f1-q1,d1-1,V2-q1),new i1.Vector3(f1+q1,d1+q1*1.5,V2+q1))}let d=b[0],c=d?{origin:d.origin,bounds:d.bounds,ground:d.bounds[1],center:{x:(d.bounds[0]+d.bounds[3])/2,z:(d.bounds[2]+d.bounds[5])/2},size:{x:d.bounds[3]-d.bounds[0],y:d.bounds[4]-d.bounds[1],z:d.bounds[5]-d.bounds[2]}}:{origin:[K.at[0],$1(K),K.at[1]],bounds:P1.min.toArray().concat(P1.max.toArray()),ground:$1(K),center:{x:K.at[0],z:K.at[1]},size:{x:K.radius*2,y:K.radius*1.5,z:K.radius*2}};Z.push({spec:K,region:L,anchor:c,box:P1,size:P1.getSize(new i1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:Z.length,baked:null})}let _=Math.max(1,Z.length),V=new Uint8Array(_).fill(255),B=new i1.DataTexture(V,_,1,i1.RedFormat,i1.UnsignedByteType);B.needsUpdate=!0;let S=i7({batch:!0,flat:!0,side:i1.DoubleSide,snow:0.8,wet:0.4,hidden:B,hiddenCount:_}),C=new Map,E=new i1.Mesh(new i1.BufferGeometry().setAttribute("position",new i1.Float32BufferAttribute(new Float32Array(9),3)),S);G.add(E);let N=!1;function U(K,L){return q(K,L?1:0)}function q(K,L){return P(K,L>=1?255:Math.round(Math.max(0,L)*127))}function T(K,L){return P(K,L<=0?255:L>=1?0:128+Math.round(L*126))}function P(K,L){if(V[K.slot]===L)return!1;return V[K.slot]=L,B.needsUpdate=!0,!0}function k(){for(let K of Z)if(K.target==="far"&&K.shown!=="far"&&(K.shown!==null||!K.hidden)&&W1(K))e(K,"far")}let h=260,x=new Set,o=0,W1=(K)=>{let L=C.get(K.spec.campus);return Boolean(K.baked&&L?.mesh&&!L.dirty&&L.mesh.parent)};function X1(K){let L=x.delete(K);K.fade=null;let b=K.built.get("prev");if(b&&K.shown!=="prev")K.built.delete("prev"),G.remove(b),l8(b),L=!0;for(let[K1,$1]of K.built){let P1=K1===K.shown,d=$1.userData.fade?.value;if($1.visible!==P1||d&&(d.x!==0||d.y!==1))L=!0;$1.visible=P1,d?.set(0,1)}return U(K,K.shown!=="far")||L}function m(K){o=0;for(let L of x){let b=L.fade,K1=Math.min(1,R3(b,K,b.duration)/b.duration);if(K1>=1){w(L);continue}if(b.voxels){let P1=b.voxels!=="near";for(let[d,c]of L.built)if(c.visible=d===b.to,d===b.to)c.userData.fade?.value.set(...P1?[0,K1]:[1-K1,1]);if(b.to!=="far")U(L,!0);else if(P1)T(L,K1);else q(L,1-K1);continue}let $1=b.to==="far"?1-K1:K1;for(let[P1,d]of L.built){let c=P1===b.to?!0:P1===b.from?!1:null;if(d.visible=c!==null,c!==null)d.userData.fade?.value.set(...c===(b.to!=="far")?[0,$1]:[$1,1])}if(b.to==="far"||b.from==="far")q(L,$1);else U(L,!0)}if(M(),x.size)o=requestAnimationFrame(m)}function w(K){let L=K.fade;if(X1(K),K.clipAfter)K.clipAfter=!1,M1(K);if(L.voxels||L.from!=="far"&&L.from!==null)H()}function g(K,L){if(K.fade=L,G3()){w(K),M();return}if(x.add(K),!o)o=requestAnimationFrame(m)}function e(K,L){if(K.fade?.to===L)return;if(K.ahead===L)K.ahead=void 0,t.delete(K);let b=K.fade?K.fade.to:K.shown;if(b===null&&K.hidden&&V[K.slot]===0&&W1(K))b="far";let K1=K.fade?X1(K):!1,$1=L==="far"?W1(K):K.built.has(L),P1=b!==null&&(b==="far"?W1(K):K.built.has(b));if(L==="far"&&!$1&&P1){if(K1)M();return}if(L==="far"&&!$1&&b===null&&!K.hidden){if(K1)M();return}if(b===null&&$1&&i(K,L))return;if(X2(K),K.shown=L,X2(K),$1)M1(K);if(b===L||!$1||!P1){if(X1(K)||K1)M();return}if(g(K,{from:b,to:L,start:performance.now(),duration:h}),L!=="far")H()}function i(K,L){if(K.hidden&&(K.spec.replaces.length||K.spec.clip))return!1;let b=K.region.architecture,K1=new Set(K.spec.replaces.map((d)=>b.level(d))),$1=!K.spec.replaces.length||K.spec.clip?"none":K1.size===1?[...K1][0]:null;if(!$1){if(K.voxelTries=(K.voxelTries||0)+1,K.voxelTries>4)return!1;for(let d of K.spec.replaces)if(b.level(d)==="near")b.yieldTo(d);return clearTimeout(K.voxelTimer),K.voxelTimer=setTimeout(()=>{if(K.shown===null&&K.target===L&&!K.fade)e(K,L)},h+80),!0}K.voxelTries=0;let P1=h;if(K.spec.clip)K.clipAfter=!0;else{for(let d of K.spec.replaces)b.replace(d,!0,P1);K.hidden=!0}return K.shown=L,X2(K),H(),g(K,{from:null,to:L,start:performance.now(),duration:P1,voxels:$1}),!0}function I1(){N=!1;for(let[K,L]of C){if(!L.dirty)continue;L.dirty=!1;let b=Z.filter((d1)=>d1.spec.campus===K&&d1.baked),K1=b.reduce((d1,q1)=>d1+q1.baked.pos.length/3,0),$1=new Float32Array(K1*3),P1=new Uint8Array(K1*4),d=new Float32Array(K1),c=0;for(let d1 of b){let q1=d1.baked.pos.length/3;$1.set(d1.baked.pos,c*3),P1.set(d1.baked.paint,c*4),d.fill(d1.slot,c,c+q1),c+=q1}let f1=new i1.BufferGeometry;f1.setAttribute("position",new i1.BufferAttribute($1,3)),f1.setAttribute("paint",new i1.BufferAttribute(P1,4,!0)),f1.setAttribute("slot",new i1.BufferAttribute(d,1));let V2=new i1.Box3;for(let d1 of b)V2.union(d1.baked.box);if(f1.boundingBox=V2,f1.boundingSphere=V2.isEmpty()?new i1.Sphere:V2.getBoundingSphere(new i1.Sphere),L.mesh)L.mesh.geometry.dispose(),L.mesh.geometry=f1;else{L.mesh=new i1.Mesh(f1,S),L.mesh.renderOrder=e8,L.mesh.layers.enable(2),L.mesh.userData.batch=K,L.mesh.frustumCulled=!0;let d1=L.mesh;t8(d1,()=>{if(E.parent)G.remove(E),E.geometry.dispose();G.add(d1),b1(),k(),H(),M()})}}b1(),k(),H(),M()}let U1=()=>!0;function J1(K,L=()=>!1){U1=L;for(let b of Z){let K1=K.get(b.spec.id);if(!K1||b.baked)continue;let{box:$1}=K1;b.baked={pos:K1.pos,paint:K1.paint,box:K1.pos.length?new i1.Box3(new i1.Vector3(...$1.slice(0,3)),new i1.Vector3(...$1.slice(3))):new i1.Box3,get textureSize(){return u2().textureSize}},b.adopted=!0;let P1=C.get(b.spec.campus)||{mesh:null,dirty:!1};P1.dirty=!0,C.set(b.spec.campus,P1)}I1()}function b1(){for(let K of Z){if(!K.adopted||!W1(K))continue;if(K.adopted=!1,K.shown!==null||K.fade)continue;if(k1&&U1()&&I.intersectsBox(K.box)){K.target="far",e(K,"far");continue}K.shown=K.target="far",X1(K),M1(K)}}function p(K,L){let b=k4(L);return b.box=m7(b.pos),b.textureSize=u2().textureSize,l8(L),b}function H1(K,L){K.baked=L?p(K,L):K.prebaked,K.prebaked=null;let b=C.get(K.spec.campus)||{mesh:null,dirty:!1};if(C.set(K.spec.campus,b),b.dirty=!0,!N)N=!0,setTimeout(I1,120)}function x1(K,L,b=!1){let $1=u2().textureSize,P1=[];return P1.fade={value:new i1.Vector2(0,1)},{THREE:i1,detail:L,budget:r0[L],anchor:K.anchor,ground:Q,textureSize:$1,paints:P1,material:(d)=>i7({fade:P1.fade,ground:K.anchor.ground,planSide:Math.min(K.anchor.size.x,K.anchor.size.z),...K.spec.floodlit?{flood:{strength:K.spec.floodlit,base:K.anchor.ground,reach:K.spec.floodReach}}:{},...d}),merge:w4,dispose:l8,canvas(d,c,f1){let V2=Math.min(1,$1/Math.max(d,c)),d1=document.createElement("canvas");d1.width=Math.max(1,Math.round(d*V2)),d1.height=Math.max(1,Math.round(c*V2));let q1=d1.getContext("2d",{willReadFrequently:!0});q1.scale(V2,V2);for(let A of[f1].flat())P1.push({c:q1,draw:A,args:[d,c]});let b2=new i1.CanvasTexture(d1);return P1.textures=[...P1.textures||[],b2],b2.flipY=!1,b2.anisotropy=4,b2.wrapS=b2.wrapT=i1.RepeatWrapping,b2}}}let E1=null;function m1(K,L,b=!1){let K1=b?"far":L,$1=u2().textureSize,P1=K.prebuilt.get(K1);if(P1){if(K.prebuilt.delete(K1),P1.textureSize===$1)return P1.object;l8(P1.object)}if(E1)return null;try{let d=x1(K,L,b),c=K.module.build(d);if(K.module.footing!==!1)n7(c,Q,K.anchor.ground);c.userData.fade=d.paints.fade;let f1=v4(c);if(f1>r0[L])console.warn("Landmark",K.spec.id,"detail",L,"uses",f1,"triangles (budget",r0[L]+")");let V2=[...d.paints];if(b)for(let d1 of d.paints.textures||[])V2.push(()=>r7(d1));if(!V2.length)return c;return E1={entry:K,key:K1,object:c,steps:V2,textures:d.paints.textures||[],textureSize:$1,bake:b},null}catch(d){return console.error("Landmark",K.spec.id,d),K.failed=Date.now()+60000,null}}function M2(K=8){let L=E1,b=performance.now(),K1=b+K;try{do{if(L.ops){if(L.at=d7(L.ops.c,L.ops.list,L.at,K1),L.at<L.ops.list.length)break;L.ops=null;continue}if(performance.now()>Math.max(b+3,K1-5))break;let $1=L.steps.shift();if(typeof $1==="function"){$1();continue}let P1=c7($1.c,$1.draw,$1.args);if(P1)L.ops={c:$1.c,list:P1},L.at=0;else $1.draw($1.c,...$1.args)}while((L.steps.length||L.ops)&&performance.now()<K1)}catch($1){return console.error("Landmark",L.entry.spec.id,$1),L.entry.failed=Date.now()+60000,E1=null,l8(L.object),!0}if(L.steps.length||L.ops)return!1;for(let $1 of L.textures)$1.needsUpdate=!0;return E1=null,L.entry.prebuilt.set(L.key,{object:L.object,textureSize:L.textureSize}),!0}let t1=(K)=>K.prebaked?.textureSize===u2().textureSize,r=(K,L,b)=>{let K1=u2().textureSize;if(b)return K.baked?.textureSize===K1;return(K.pending.get(L)||K.built.get(L))?.userData.textureSize===K1};function a(K,L,b){let K1=b?"far":L;if(K.target=K1,K.shown===K1&&r(K,L,b))return;if(b){if(!r(K,0,!0))if(t1(K))H1(K,null);else{let $1=m1(K,0,!0);if(!$1)return;H1(K,$1)}e(K,"far")}else if(!r(K,L,!1)){let $1=m1(K,L);if(!$1)return;if(L1(K,L,$1),K.shown===null&&!K.baked)return;if(K.shown===null)e(K,"far")}else if(K.built.has(L))e(K,L);M1(K)}function L1(K,L,b,K1=!1){b.userData.textureSize=u2().textureSize,b.name=K.spec.id,b.traverse(($1)=>{if($1.isMesh){if(!$1.userData.noShadow)$1.layers.enable(2);if($1.userData.landmark=K,!$1.material.transparent)$1.renderOrder=e8}}),K.pending.set(L,b),t8(b,()=>{if(K.pending.get(L)!==b){l8(b);return}K.pending.delete(L);let $1=K.built.get(L);if($1&&K.target!==L&&(K.shown===L||K.fade?.from===L||K.fade?.to===L)){l8(b);return}if($1){if(K.fade)X1(K);if(K.shown===L&&K.target===L){let P1=K.built.get("prev");if(P1)G.remove(P1),l8(P1);K.built.set("prev",$1),K.shown="prev"}else G.remove($1),l8($1)}if(K.built.set(L,b),b.visible=!1,G.add(b),K1&&K.target!==L){K.ahead=L,t.add(K);return}if(K.target===L){if($1&&K.shown===L)K.shown=null;e(K,L),M1(K)}H(),M()})}function M1(K){if(K.hidden||K.shown===null||K.clipAfter)return;K.hidden=!0;for(let L of K.spec.replaces)K.region.architecture.replace(L,!0);if(K.spec.clip){let L=K.anchor.ground;K.clipBoxes??=K.spec.clip.boxes.map(([b,K1,$1,P1,d,c])=>[b,K1+L,$1,P1,d+L,c]),K.region.architecture.clip(K.spec.clip.model,K.clipBoxes,!0)}H()}let B1=new Map,y1=0,J2=!1,s1=0,U2=250,e1=new i1.Matrix4,j1=0,C1=()=>J2&&performance.now()-s1<U2,Q1=globalThis.requestIdleCallback?(K)=>requestIdleCallback(K,{timeout:250}):(K)=>setTimeout(K,30);function G1(K){if(y1=0,E1){let b=!C1()&&K?.timeRemaining?Math.min(40,Math.max(8,K.timeRemaining())):8;if(M2(b)){if(k1)O2(...k1)}if(!y1&&(E1||B1.size||!g1))y1=Q1(G1);return}let L=null;for(let[b,K1]of B1)if(!L||K1.priority>L[1].priority)L=[b,K1];if(!L){if(C1()){y1=setTimeout(G1,Math.max(40,U2-(performance.now()-s1)));return}if(r2())y1=Q1(G1);return}if(C1()&&!L[0].prebuilt.has(L[1].far?"far":L[1].detail)&&!r(L[0],L[1].detail,L[1].far)&&!(L[1].far&&t1(L[0]))){y1=setTimeout(G1,Math.max(40,U2-(performance.now()-s1)));return}if(B1.delete(L[0]),a(L[0],L[1].detail,L[1].far),B1.size||E1||!g1)y1=Q1(G1)}let t=new Set,g1=!1,N2=!1,Z2=new i1.Ray,L2=new i1.Vector3,W2=!1;function X2(K){let L=K.built.get(K.shown)?.userData;if(!L)return;if(L.used=performance.now(),L.gpu)return;if(L.gpu=!0,!W2)W2=!0,queueMicrotask(k2)}function k2(){W2=!1;let K=[];for(let L of Z)for(let[b,K1]of L.built){let $1=K1.userData;if($1.gpu)K.push({object:K1,bytes:$1.bytes??=s0(K1),used:$1.used,keep:K1.visible||L.shown===b||Boolean(L.fade)})}for(let{object:L}of o7(K,u2().landmarkMemory*1e6))l7(L),L.userData.gpu=!1}function r2(){if(g1||!k1||E1)return!1;let K=u2(),L=K.textureSize,b=K.landmarkAhead??0,K1=Math.min(K.landmarkDetail,1),$1=k1[0];Z2.origin.setFromMatrixPosition($1.matrixWorld),$1.getWorldDirection(Z2.direction);let P1=Z.filter((q1)=>!(Date.now()<q1.failed)&&!q1.loading).map((q1)=>[Math.sqrt(Z2.distanceSqToPoint(q1.box.getCenter(L2))),q1]),d=P1.sort((q1,b2)=>q1[0]-b2[0]).map((q1)=>q1[1]),c=P1.map(([q1,b2])=>[q1/Math.max(b2.size,1),b2]).sort((q1,b2)=>q1[0]-b2[0]).slice(0,b).map((q1)=>q1[1]);if(t.size>b){let q1=null,b2=-1;for(let A of t){let R=A.ahead;if(c.includes(A)||A.target===R||A.shown===R||A.fade?.to===R||A.fade?.from===R)continue;let v=Z2.distanceSqToPoint(A.box.getCenter(L2));if(v>b2)b2=v,q1=A}if(q1){let A=q1.built.get(q1.ahead);if(A)G.remove(A),l8(A),q1.built.delete(q1.ahead);q1.ahead=void 0,t.delete(q1)}}let f1=d.find((q1)=>q1.baked?.textureSize!==L&&q1.prebaked?.textureSize!==L),V2=c.find((q1)=>!q1.built.has(K1)&&!q1.pending.has(K1));N2=!N2;let d1=V2&&(N2||!f1)?V2:f1;if(d1){if(!d1.module)return d1.loading=!0,d1.spec.load().then((q1)=>{if(d1.module=q1.default,d1.loading=!1,!y1)y1=Q1(G1)}).catch((q1)=>{d1.loading=!1,d1.failed=Date.now()+30000,console.warn("Landmark module",d1.spec.id,q1)}),!0;if(d1===f1){let q1=m1(d1,0,!0);if(q1)d1.prebaked=p(d1,q1)}else{let q1=m1(d1,K1);if(q1)L1(d1,K1,q1,!0)}return!0}return g1=!0,!1}function p2(K,L,b,K1){if(r(K,L,b)||b&&t1(K)){B1.delete(K),a(K,L,b);return}if(K.shown===null&&K.hidden&&!K.fade){let $1=[...K.built.keys()].filter((d)=>d!=="prev").sort((d,c)=>Math.abs(d-L)-Math.abs(c-L)),P1=b&&W1(K)?"far":$1.length?$1[0]:W1(K)?"far":null;if(P1!==null)K.target=P1,e(K,P1)}if(B1.set(K,{detail:L,far:b,priority:K1}),!y1)y1=Q1(G1)}function Q2(K){if(K.shown===null)return;X2(K),K.target=null;let L=x.delete(K);K.fade=null;for(let b of K.built.values())L||=b.visible,b.visible=!1,b.userData.fade?.value.set(0,1);if(K.baked)L=U(K,!1)||L;if(K.shown=null,L)M()}let Y2=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),k1=null;function O2(K,L,b){if(k1=[K,L,b],!e1.equals(K.matrixWorld)||K.zoom!==j1)e1.copy(K.matrixWorld),j1=K.zoom,s1=performance.now(),g1=!1;F.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),I.setFromProjectionMatrix(F);let K1=u2();for(let $1 of Z){if(!I.intersectsBox($1.box)){B1.delete($1),Q2($1);continue}let P1=$1.size*L.clientHeight/b,d=$1.target??$1.shown,c=d!==null&&d!=="far",f1=Y2||P1<=(c?138.5:140),V2=Math.min(K1.landmarkDetail,P1>(d===2?515:520)?2:P1>(c?138.5:140)?1:0);if($1.module||f1&&$1.baked){p2($1,V2,f1,P1);continue}if($1.loading||Date.now()<$1.failed)continue;$1.loading=!0,$1.spec.load().then((d1)=>{if($1.module=d1.default,$1.loading=!1,k1)O2(...k1)}).catch((d1)=>{$1.loading=!1,$1.failed=Date.now()+30000,console.warn("Landmark module",$1.spec.id,d1)})}if(!y1&&!g1)y1=Q1(G1)}D8(()=>{let K=u2();g1=!1;for(let L of Z){for(let[b,K1]of L.built)if(b>K.landmarkDetail){if(G.remove(K1),l8(K1),L.built.delete(b),L.shown===b)L.shown=null}for(let b of L.pending.keys())if(b>K.landmarkDetail)L.pending.delete(b)}if(k1)O2(...k1)});let H2=new WeakMap;return{update:O2,adopt:J1,looks(){let K=Z.map((L)=>[L.spec.id,L.baked||L.prebaked]);return K.every((L)=>L[1])?K.map(([L,{pos:b,paint:K1}])=>({id:L,pos:b,paint:K1})):null},motion(K){if(J2=K,!K&&!y1&&(B1.size||E1||!g1))y1=Q1(G1)},bakes(){let K=0,L=new Set,b=[];for(let P1 of t){let d=K;P1.built.get(P1.ahead)?.traverse((c)=>{if(!c.isMesh)return;if(!L.has(c.geometry)){L.add(c.geometry);for(let V2 of Object.values(c.geometry.attributes))K+=V2.array.byteLength;K+=c.geometry.index?.array.byteLength||0}let f1=c.material.uniforms?.map?.value;if(f1?.image&&!L.has(f1))L.add(f1),K+=f1.image.width*f1.image.height*4}),b.push(P1.spec.id+":"+((K-d)/1e6).toFixed(1))}let K1=0,$1=0;for(let P1 of Z)for(let d of P1.built.values())if(d.userData.gpu)K1++,$1+=(d.userData.bytes??=s0(d))/1e6;return{done:g1,kept:K1,keptMB:Math.round($1),ahead:t.size,aheadMB:+(K/1e6).toFixed(1),list:b.join(" "),prebaked:Z.filter((P1)=>P1.prebaked).length,baked:Z.filter((P1)=>P1.baked).length,total:Z.length,queued:B1.size,painting:Boolean(E1)}},state(){let K=k1;if(!K)return[];return Z.filter((L)=>I.intersectsBox(L.box)).map((L)=>({id:L.spec.id,shown:L.shown,pixels:Math.round(L.size*K[1].clientHeight/K[2]),queued:B1.has(L),built:[...L.built.keys()],painting:E1?.entry===L,hidden:L.hidden,batch:V[L.slot],fade:L.fade&&[L.fade.from,L.fade.to,L.fade.voxels||""].join(">"),levels:L.spec.replaces.map((b)=>L.region.architecture.level?.(b)).join(","),target:L.target,prebaked:Boolean(L.prebaked)}))},top(K){let L=Z.find((K1)=>K1.spec.place===K||K1.spec.replaces.includes(K)||K1.spec.clip?.model===K),b=L&&[...L.built.values()].find((K1)=>K1.visible);if(!b)return null;if(!H2.has(b))H2.set(b,new i1.Box3().setFromObject(b).max.y);return H2.get(b)},pick(K){let L=K.intersectObjects(G.children.filter((b)=>b.visible),!0);for(let b of L){let K1=b.object.userData.landmark;if(b.object.userData.batch){if(K1=Z[b.object.geometry.attributes.slot.getX(b.face.a)],!K1||V[K1.slot])continue}if(!K1)continue;let $1=K1.spec.place||K1.spec.replaces[0]||K1.spec.clip?.model;if($1)return{id:$1,distance:b.distance}}},group:G}}import*as I2 from"three";var e7=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1204.5,-844],[1208.2,-705.8],[1209.8,-488.2],[1210,-850],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1237.5,-845],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var e0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],f3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],$6=800,M0=e8+0.25,J6=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),k8={...z1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},B0=1.3,Z6=Math.log(1.15),$5=`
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
    float cards=treeForce<0.?1.-smoothstep(c,c*${B0},span):treeForce;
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
}`,J5=`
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
}`;async function g4($){let J=await n2("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function f4($,J,Q){let M=J.templates[Q],Y=M.vertexCount,W=M.vertexOffset*16,H=new DataView($),G=new Float32Array(Y*3),I=new Int8Array(Y*3),F=new Uint16Array(Y*2),Z=new Uint8Array(Y),_=new Uint8Array(Y),V=new Uint8Array(Y);for(let S=0;S<Y;S++){let C=W+S*16;for(let E=0;E<3;E++)G[3*S+E]=H.getInt16(C+2*E,!0)/64,I[3*S+E]=H.getInt8(C+6+E);Z[S]=H.getUint8(C+9),F[2*S]=H.getUint16(C+10,!0),F[2*S+1]=H.getUint16(C+12,!0),_[S]=H.getUint8(C+14),V[S]=H.getUint8(C+15)}let B=new I2.BufferGeometry;return B.setAttribute("position",new I2.BufferAttribute(G,3)),B.setAttribute("normal",new I2.BufferAttribute(I,3,!0)),B.setAttribute("uv",new I2.BufferAttribute(F,2,!0)),B.setAttribute("kind",new I2.BufferAttribute(Z,1)),B.setAttribute("drop",new I2.BufferAttribute(_,1)),B.setAttribute("ao",new I2.BufferAttribute(V,1)),B.setIndex(new I2.BufferAttribute(new Uint16Array($,J.vertexBytes+M.indexOffset*2,M.indexCount),1)),B}function b4($){let J=$.attributes.kind.array,Q=$.attributes.position.array,M=$.index.array,D=[],Y=[];for(let V=0;V<J.length;V++)if(J[V]===2)Y.push(V);for(let V=0;V<M.length;V+=3)if(J[M[V]]===4)D.push(M[V],M[V+1],M[V+2]);if(Y.length<8)return null;let W=0,H=0,G=Y[0],I=Y[0];for(let V of Y){if(W+=Q[V*3],H+=Q[V*3+2],Q[V*3+1]>Q[G*3+1])G=V;if(Q[V*3+1]<Q[I*3+1])I=V}W/=Y.length,H/=Y.length;let F=[,,,,,,].fill(-1),Z=[,,,,,,].fill(-1);for(let V of Y){if(V===G||V===I)continue;let B=Q[V*3]-W,S=Q[V*3+2]-H,C=B*B+S*S,E=Math.floor((Math.atan2(S,B)/Math.PI+1)*3)%6;if(C>Z[E])Z[E]=C,F[E]=V}let _=F.filter((V)=>V>=0);if(_.length<3)return null;for(let V=0;V<_.length;V++){let B=_[V],S=_[(V+1)%_.length];D.push(G,B,S,I,S,B)}return D}function y4($,J,Q){let Y=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],W=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],H=[150,170,230,230,170,150],G=[0.5,0.75,0.5,0.6666666666666666],I=[],F=[],Z=[],_=[],V=[],B=[],S=[],C=[];for(let U of $){let q=0,T=Math.abs(Math.sin(U[0][0]*12.9898+U[0][1]*78.233)*43758.5453)%1;for(let P=0;P<U.length;P++){let[k,h]=U[P],[x,o]=U[Math.max(0,P-1)],[W1,X1]=U[Math.min(U.length-1,P+1)],m=W1-x,w=X1-o,g=Math.hypot(m,w)||1;if(m/=g,w/=g,P)q+=Math.hypot(k-x,h-o);let e=w,i=-m,I1=J(k,h),U1=G[0]+(G[1]-G[0])*Math.abs(q/4%2-1),J1=I.length/3;if(Y.forEach(([b1,p],H1)=>{I.push(k+e*b1,I1+p,h+i*b1),F.push(Math.round(e*W[H1][0]*127),Math.round(W[H1][1]*127),Math.round(i*W[H1][0]*127)),Z.push(Math.round(U1*65535),Math.round((G[2]+(G[3]-G[2])*H1/5)*65535)),_.push(2),V.push(0),B.push(H[H1]),S.push(6,T,1)}),P)for(let b1=0;b1<5;b1++){let p=J1-6+b1,H1=J1+b1;C.push(p,H1,p+1,p+1,H1,H1+1)}}}let E=new I2.BufferGeometry;E.setAttribute("position",new I2.BufferAttribute(new Float32Array(I),3)),E.setAttribute("normal",new I2.BufferAttribute(new Int8Array(F),3,!0)),E.setAttribute("uv",new I2.BufferAttribute(new Uint16Array(Z),2,!0)),E.setAttribute("kind",new I2.BufferAttribute(new Uint8Array(_),1)),E.setAttribute("drop",new I2.BufferAttribute(new Uint8Array(V),1)),E.setAttribute("ao",new I2.BufferAttribute(new Uint8Array(B),1)),E.setAttribute("treeInfo",new I2.BufferAttribute(new Float32Array(S),3)),E.setIndex(new I2.BufferAttribute(new Uint32Array(C),1)),E.computeBoundingSphere();let N=new I2.Mesh(E,Q);return N.renderOrder=M0,N.layers.enable(3),N}function Z5($,J,Q,M,D,Y,W=new Set,H=[]){let G=new I2.Group;$.add(G);let I=new Set(e7.map(([Q1,G1])=>Q1+","+G1)),F=(Q1)=>s7.some(([G1,t,g1])=>(Q1[1]-G1)**2+(Q1[2]-t)**2<g1*g1),Z=[],_=[];J.forEach((Q1,G1)=>{if(!I.has(Q1[1]+","+Q1[2])&&!F(Q1)&&!W.has(Q1))Z.push(Q1),_.push(Number(D[G1])||0)});let V=new Uint8Array(Z.length),B=new Uint8Array(Z.length),S=new I2.ShaderMaterial({uniforms:k8,vertexShader:$5,fragmentShader:J5,side:I2.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:I2.EqualDepth,depthWrite:!1}),C=new I2.ShaderMaterial({uniforms:k8,vertexShader:$5,fragmentShader:J5,side:I2.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),E=new I2.ShaderMaterial({uniforms:k8,vertexShader:$5,fragmentShader:J5,side:I2.DoubleSide}),N=new I2.Object3D,U=new Map,q=new Map,T=!1,P,k=f3[u2().treeDetail]||f3[2],h=[],x=!1,o=null,W1=0,X1=null,m=!1,w=()=>!u2().treeDetail;k8.treeClumps.value=w()?0:1;let g=new Set,e=0,i=0,I1=0,U1=0,J1=new Map,b1=new Float32Array(Z.length),p=(Q1)=>Math.abs(Math.round(Q1[1]*7+Q1[2]*13))%2,H1=(Q1)=>Math.abs(Math.sin(Q1[1]*12.9898+Q1[2]*78.233)*43758.5453)%1,x1=(Q1)=>{let[,G1,t,g1]=Q1;return N.position.set(G1,M(G1,t),t),N.rotation.set(0,Math.abs(G1*19+t*37)%6.28,0),N.scale.setScalar(g1),N.updateMatrix(),N.matrix};function E1(Q1){let G1=_[Q1];return G1===1?5:G1===2?7:G1===3?4:G1===4?2:G1===5?9:0}let m1=g8.then(()=>Promise.all([g4("trees-species.bin.gz"),n2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((Q1)=>Q1.ok?Q1.json():null).catch(()=>null),j8(()=>B8("art/3d/tree-atlas.webp")),a8()])).then((Q1)=>N3(()=>Q1)).then(([Q1,G1,t,g1])=>{g1.flipY=!1,g1.anisotropy=4,g1.generateMipmaps=!0,g1.minFilter=I2.LinearMipmapLinearFilter,k8.treeAtlas.value=g1,k8.treeBark.value=G1.barkCells.map((Q2)=>new I2.Vector4(...Q2));let N2=new Map;J.forEach((Q2,Y2)=>N2.set(Q2,Y2)),Z.forEach((Q2,Y2)=>{let k1=t?.species?.[N2.get(Q2)];V[Y2]=k1===void 0?E1(Y2):parseInt(k1,36),B[Y2]=t?.paint?.[N2.get(Q2)]==="1"?16:0;let O2=t?.scale?.[N2.get(Q2)];if(O2)Z[Y2]=[Q2[0],Q2[1],Q2[2],O2]});let Z2=Z.map((Q2)=>Q2[3]).sort((Q2,Y2)=>Q2-Y2),L2=Z2[Z2.length>>1]||1;Z.forEach((Q2,Y2)=>{let k1=Math.abs(Math.sin(Q2[1]*39.3468+Q2[2]*11.135)*24634.6345)%1;b1[Y2]=Math.min(1.1,Math.max(0.93,Math.sqrt(Q2[3]/L2)))*(0.97+0.15*k1)});let W2=new Map,X2=(Q2)=>{if(!W2.has(Q2))W2.set(Q2,f4(Q1,G1,Q2));return W2.get(Q2)},k2=(Q2,Y2)=>{let k1=0,O2=0,H2=0,K=Q2.map((f)=>{let u=X2(e0[V[f]]+(Y2?"-farlow-":"-far-")+p(Z[f]));return k1+=u.attributes.position.count,O2+=u.index.count,u.userData.coarse??=b4(u)||Array.from(u.index.array),H2+=u.userData.coarse.length,u}),L=new Float32Array(k1*3),b=new Int8Array(k1*3),K1=new Uint16Array(k1*2),$1=new Uint8Array(k1),P1=new Uint8Array(k1),d=new Uint8Array(k1),c=new Float32Array(k1*3),f1=new Uint32Array(O2),V2=new Uint32Array(H2),d1=new Map,q1=0,b2=0,A=0;Q2.forEach((f,u)=>{let V1=K[u],T1=V1.attributes.position.count,s=x1(Z[f]).elements,N1=V1.attributes.position.array,S1=V1.attributes.normal.array,o1=V[f],n1=H1(Z[f]);for(let A1=0,c1=3*q1;A1<T1;A1++,c1+=3){let F1=N1[3*A1],$2=N1[3*A1+1],P2=N1[3*A1+2];L[c1]=s[0]*F1+s[4]*$2+s[8]*P2+s[12],L[c1+1]=s[1]*F1+s[5]*$2+s[9]*P2+s[13],L[c1+2]=s[2]*F1+s[6]*$2+s[10]*P2+s[14];let A2=S1[3*A1],E2=S1[3*A1+1],w2=S1[3*A1+2],F2=s[0]*A2+s[4]*E2+s[8]*w2,S2=s[1]*A2+s[5]*E2+s[9]*w2,B2=s[2]*A2+s[6]*E2+s[10]*w2,t2=127/(Math.hypot(F2,S2,B2)||1);b[c1]=Math.round(F2*t2),b[c1+1]=Math.round(S2*t2),b[c1+2]=Math.round(B2*t2),c[c1]=o1,c[c1+1]=n1,c[c1+2]=1}K1.set(V1.attributes.uv.array,q1*2),$1.set(V1.attributes.kind.array,q1),P1.set(V1.attributes.drop.array,q1),d.set(V1.attributes.ao.array,q1);for(let A1=0;A1<V1.index.count;A1++)f1[b2+A1]=V1.index.array[A1]+q1;for(let A1 of V1.userData.coarse)V2[A++]=A1+q1;d1.set(f,{start:q1,count:T1,template:V1}),q1+=T1,b2+=V1.index.count});let R=new I2.BufferGeometry;R.setAttribute("position",new I2.BufferAttribute(L,3)),R.setAttribute("normal",new I2.BufferAttribute(b,3,!0)),R.setAttribute("uv",new I2.BufferAttribute(K1,2,!0)),R.setAttribute("kind",new I2.BufferAttribute($1,1)),R.setAttribute("drop",new I2.BufferAttribute(P1,1)),R.setAttribute("ao",new I2.BufferAttribute(d,1)),R.setAttribute("treeInfo",new I2.BufferAttribute(c,3)),R.setIndex(new I2.BufferAttribute(f1,1));let v=new I2.Mesh(R,E);v.renderOrder=M0,v.layers.enable(3),v.userData.full=R.index,v.userData.coarse=new I2.BufferAttribute(V2,1),R.computeBoundingSphere();for(let f of d1.values())f.mesh=v;return{mesh:v,refs:d1}},r2=()=>{let Q2=new Map;return Z.forEach((Y2,k1)=>{let O2=[Math.floor(Y2[1]/$6),Math.floor(Y2[2]/$6)].join("/");if(!Q2.has(O2))Q2.set(O2,[]);Q2.get(O2).push(k1)}),[...Q2.values()]},p2=(Q2,Y2)=>{for(let k1 of h)G.remove(k1),k1.geometry.dispose();h=[],U.clear(),x=Y2,o=null;for(let{mesh:k1,refs:O2}of Q2){if(m)k1.geometry.setIndex(k1.userData.coarse);G.add(k1),h.push(k1);for(let[H2,K]of O2)U.set(H2,K)}for(let k1 of r)M2(k1,!1);for(let k1 of g)if(J1.has(k1))y1(k1,J1.get(k1));else M2(k1,!1)};if(X1=(Q2,Y2=!1)=>{let k1=++W1,O2=r2();if(!Y2){p2(O2.map((L)=>k2(L,Q2)),Q2);return}let H2=[];o=Q2;let K=()=>{if(k1!==W1){for(let L of H2)L.mesh.geometry.dispose();return}if(H2.push(k2(O2[H2.length],Q2)),H2.length<O2.length){J6(K);return}p2(H2,Q2),Q()};J6(K)},X1(w()),H.length)G.add(y4(H,M,E));for(let Q2 of e0)for(let Y2 of[0,1]){let k1=Q2+"-near-"+Y2,O2=X2(k1).clone();O2.setAttribute("treeInfo",new I2.InstancedBufferAttribute(new Float32Array(Math.max(3*f3[2].count,k.count)*3),3));let H2=new I2.InstancedMesh(O2,S,Math.max(3*f3[2].count,k.count));H2.renderOrder=M0,H2.layers.enable(3),H2.count=0,H2.frustumCulled=!1;let K=new I2.InstancedMesh(O2,C,H2.instanceMatrix.count);K.instanceMatrix=H2.instanceMatrix,K.renderOrder=M0-0.01,K.layers.enable(3),K.count=0,K.visible=!1,K.frustumCulled=!1,H2.userData.pre=K,G.add(K,H2),q.set(k1,H2)}if(T=!0,Q(),Y?.(),t1)L1(t1);if(P)J2(...P)}).catch((Q1)=>console.warn("Trees",Q1));function M2(Q1,G1){let{mesh:t,start:g1,count:N2}=U.get(Q1),Z2=t.geometry.attributes.kind,L2=U.get(Q1).kinds??=Z2.array.slice(g1,g1+N2);if(G1)Z2.array.set(L2,g1);else Z2.array.fill(9,g1,g1+N2);Z2.addUpdateRange(g1,N2),Z2.needsUpdate=!0}let t1=null,r=new Set,a=(Q1)=>{let G1=Q1[1]-t1.x,t=Q1[2]-t1.z,g1=G1*t1.dx+t*t1.dz;return g1>-(t1.back??t1.r)&&g1<Math.max(t1.length,t1.tan?10*Q1[3]/t1.tan+3.4*Q1[3]:0)&&Math.abs(G1*t1.dz-t*t1.dx)<t1.r+3.4*Q1[3]};function L1(Q1){if(t1=Q1,!T)return;for(let G1 of r)if(!g.has(G1))M2(G1,!0);if(r=new Set,t1)Z.forEach((G1,t)=>{if(a(G1)){if(r.add(t),!g.has(t))M2(t,!1)}});if(e=0,P)J2(...P);Q()}let M1=(Q1)=>Math.max(1,Math.round(k.span*b1[Q1])),B1=1.24;function y1(Q1,G1){let{mesh:t,start:g1,count:N2}=U.get(Q1),Z2=t.geometry.attributes.treeInfo,L2=G1?-G1:1;for(let W2=g1;W2<g1+N2;W2++)Z2.array[3*W2+2]=L2;Z2.addUpdateRange(3*g1,3*N2),Z2.needsUpdate=!0}function J2(Q1,G1,t=P?.[2]){if(P=[Q1.clone(),G1,t],!T)return;let{flat:g1,radius:N2}=k,Z2=t?Math.sin(t.azimuth):0,L2=t?Math.cos(t.azimuth):0,W2=t?Math.sin(t.pitch):1,X2=t?Math.cos(t.pitch):0,k2=t&&!g1?(d)=>{let c=d[1]-Q1.x,f1=d[2]-Q1.z;return Math.hypot(c*L2-f1*Z2,(c*Z2+f1*L2)*W2-5.5*d[3]*X2)}:(d)=>Math.hypot(d[1]-Q1.x,d[2]-Q1.z),r2=12+0.2*G1,p2=G1*(t?.aspect||1)/2,Q2=G1/2,Y2=t&&!g1?(d)=>{let c=d[1]-Q1.x,f1=d[2]-Q1.z;return Math.max(0,Math.abs(c*L2-f1*Z2)-p2,Math.abs((c*Z2+f1*L2)*W2-5.5*d[3]*X2)-Q2)}:()=>0,k1=k.span*B1*B0,O2=g1?()=>G1<=k.span:(d)=>G1<k1*(g.has(d)?1.5:1.25),H2=t?.aspect||1,K=t&&!g1?(d)=>{let c=d[1]-Q1.x,f1=d[2]-Q1.z;return Math.max(Math.abs(c*L2-f1*Z2)/H2,Math.abs((c*Z2+f1*L2)*W2-5.5*d[3]*X2))}:k2,L=Z.map((d,c)=>[g1?k2(d):K(d),c,Y2(d)]).filter(([d,c,f1])=>!r.has(c)&&O2(c)&&(!g1||d<N2)&&f1<(g.has(c)?2*r2:r2)).sort((d,c)=>g.has(c[1])-g.has(d[1])||d[0]-c[0]),b=L.filter((d)=>d[2]===0);I1=b.length,L.length=Math.min(L.length,3*k.count);let K1=(d)=>(d[1]-Q1.x)*Z2+(d[2]-Q1.z)*L2;L.sort(t&&!g1?(d,c)=>K1(Z[c[1]])-K1(Z[d[1]]):(d,c)=>d[0]-c[0]);let $1=new Set(L.map(([,d])=>d));if(!g1){let d=Math.exp(Math.round(Math.log(G1)/Z6)*Z6),c=k8.treeShadowSpan.value;if(d!==c){let f1=(V2)=>[...J1.values()].some((d1)=>V2>d1&&V2<d1*B0);if(k8.treeShadowSpan.value=d,f1(c)||f1(d))i++,Q()}}if(Math.abs(G1-e)<e*0.12&&$1.size===g.size&&[...$1].every((d)=>g.has(d)))return;for(let d of g)if(!$1.has(d)){if(J1.has(d))y1(d,0),J1.delete(d);M2(d,!r.has(d))}for(let d of q.values())d.count=0,d.visible=!1;let P1=new Set;for(let[d,c]of L){let f1=Z[c],V2=q.get(e0[V[c]]+"-near-"+p(f1)),d1=V2.geometry.attributes.treeInfo;if(V2.count>=V2.instanceMatrix.count)continue;let q1=k.detail;if(g1){if(!g.has(c))M2(c,!1)}else{let b2=M1(c),A=g.has(c)?J1.get(c):void 0,R=Math.max(1,Math.floor(G1/B0)),v=A??b2;if(A===void 0&&R<b2&&e>0)v=R,s1.add(c);if(J1.get(c)!==v)y1(c,v),J1.set(c,v);q1+=2+v,U2.set(c,[V2,V2.count])}V2.visible=!0,P1.add(c),d1.setXYZ(V2.count,V[c]+B[c],H1(f1),q1),d1.needsUpdate=!0,V2.setMatrixAt(V2.count++,x1(f1)),V2.instanceMatrix.needsUpdate=!0}for(let d of g)if(!P1.has(d)&&$1.has(d)){if(J1.has(d))y1(d,0),J1.delete(d);M2(d,!0)}for(let d of q.values())d.userData.pre.count=d.count,d.userData.pre.visible=d.visible;if(U1=b.filter((d)=>!P1.has(d[1])).length,g=P1,e=G1,i++,Q(),s1.size&&!j1)j1=setTimeout(C1,e1)}let s1=new Set,U2=new Map,e1=60,j1=0;function C1(){j1=0;let Q1=P?.[1];for(let G1 of s1){let t=U2.get(G1);if(!g.has(G1)||!t||!Q1){s1.delete(G1);continue}let g1=M1(G1),N2=J1.get(G1)??g1,Z2=N2>=Q1?g1:Math.min(g1,Math.max(N2+1,Math.round(N2*1.04)));if(Z2>=g1)Z2=g1,s1.delete(G1);y1(G1,Z2),J1.set(G1,Z2);let[L2,W2]=t,X2=L2.geometry.attributes.treeInfo;X2.setZ(W2,k.detail+2+Z2),X2.needsUpdate=!0}if(s1.size)j1=setTimeout(C1,e1);else i++;Q()}if(D8((Q1,G1)=>{k=f3[G1.treeDetail]||f3[2],e=0,k8.treeClumps.value=G1.treeDetail>0?1:0;let t=!G1.treeDetail;if(X1){if(t===x)W1++,o=null;else if(t!==o)X1(t,!0)}if(P)J2(...P)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:k8,stats:()=>({kept:Z.length,shown:g.size,wanted:I1,hullIn:U1,rising:s1.size,fading:J1.size,shadowSpan:k8.treeShadowSpan.value,c:[...J1.values()].sort((Q1,G1)=>Q1-G1)})};return{group:G,update:J2,get version(){return i},loaded:m1.then(()=>{},()=>{}),coarse(Q1){if(Q1===m)return;m=Q1;for(let G1 of h)G1.geometry.setIndex(Q1?G1.userData.coarse:G1.userData.full)},cut(Q1){if(Q1!==t1&&(Q1||t1))L1(Q1)},season(Q1,G1){if(G1!==void 0)k8.treeDay.value=G1},renderShadow(Q1,G1,t){if(!T)return;let g1=t.layers.mask,N2=G1.background,Z2=Q1.autoClear;k8.treeDepth.value=1,t.layers.set(3),G1.background=null,Q1.autoClear=!1,Q1.render(G1,t),k8.treeDepth.value=0,t.layers.mask=g1,G1.background=N2,Q1.autoClear=Z2}}}var X6=()=>Y8.tier!=="low",h4="2",U0=new Map;function u4($,J){if(!U0.has($))U0.set($,n2($+"facade-layout.json"+Q6(J),{tries:3}).catch((Q)=>{throw U0.delete($),Q}));return U0.get($)}var Q6=($)=>($?$+"&":"?")+"atlas="+h4;async function X5($,J,Q,M){let D=["colour"+Q,"mask"+Q,...$.includes("tsinghua")?[]:["sky"]],[Y,...W]=await Promise.all([u4($,J),...D.map((H)=>j8(()=>B8($+"facade-"+H+".webp"+Q6(J),{priority:M}),{tries:3}))]);for(let H of W)H.anisotropy=4;return{textures:W,layout:Y}}var Y6="orbit-worker.js?v=overview11";async function Q5($,J){let Q=globalThis.campusWorkers?.pop()||null;if(!Q&&typeof Worker==="function")Q=new Worker(Y6),Q.onerror=(Z)=>{Z.preventDefault?.(),Q.failed=!0};let M=await J,D=M.geometryRevision?"?v="+encodeURIComponent(M.geometryRevision):"",Y=$+"campus.bin.gz"+D,W=()=>n2(Y,{read:"blob",options:{cache:"reload"},tries:3}),H=S3($+"campus-first.bin.gz"),G=n2(H||Y,{read:"blob",fetcher:F8}).then((Z)=>({blob:Z}),(Z)=>({error:Z}));return{catalog:M,geometry:G,appearance:()=>X5($,D,"-preview").then((Z)=>({atlas:Z,full:!1}),()=>X5($,D,"").then((Z)=>({atlas:Z,full:!0}))).catch((Z)=>{return console.warn("Building appearance",$,Z),null}),revision:D,reload:W,full:H?()=>n2(Y,{read:"blob",tries:3}):null,worker:Q}}function p4($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function Y5($,J,Q,M,D,Y,W,H,G=()=>""){let{catalog:I,revision:F}=J,Z=I.models,_=v7($,I,W,Y,Q),V=new Uint8Array(Z.length),B=new R1.DataTexture(V,Z.length,1,R1.RedFormat,R1.UnsignedByteType);B.needsUpdate=!0;let S=new R1.TextureLoader,C=()=>Y8.tier==="low"?1:4,E=S.load("art/3d/materials-preview.webp",Q);E.anisotropy=C();let N=new R1.DataTexture(Uint8Array.from(Z.flatMap((O)=>[b0[O.id]||0,Math.round(255*p4(G(O.id))),Math.round(255*(O.wallLum??0.5)),255])),Z.length,1,R1.RGBAFormat);N.needsUpdate=!0;let U=(O)=>Z.flatMap((z)=>z[O]?[...z[O].map((y)=>Math.min(255,Math.round(y*128))),255]:[0,0,0,0]),q=Z.flatMap((O)=>O.roofSw!==void 0?[O.roofSw,0,0,255]:[0,0,0,0]),T=new R1.DataTexture(Uint8Array.from([...U("tone"),...U("roofTone"),...q]),Z.length,3,R1.RGBAFormat);T.needsUpdate=!0;let P=!1,k=!1,h=Z.some((O)=>b0[O.id]),x={...Y,...F7,...b7(Z,W),finishes:{value:N},tones:{value:T},masonry:{value:E},masonryReady:{value:0},palette:{value:E},paletteNormal:{value:E},paletteDetail:{value:0},visibility:{value:B},count:{value:Z.length},clipLo:{value:Array.from({length:8},()=>new R1.Vector3)},clipHi:{value:Array.from({length:8},()=>new R1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},o=new Float32Array(Z.length*8),W1=new Set(Y3.flatMap((O)=>O.replaces||[]));for(let[O,z]of Z.entries())o.set(z.bounds.slice(0,3),O*8),o[O*8+3]=W1.has(z.id)?1:0,o.set(z.bounds.slice(3).map((y,n)=>Math.max(0.01,y-z.bounds[n])),O*8+4);let X1=new R1.DataTexture(o,2,Z.length,R1.RGBAFormat,R1.FloatType);X1.needsUpdate=!0,Object.assign(x,{boxTexture:{value:X1},facadeCrisp:{value:X6()},faceColour:{value:E},faceMask:{value:E},faceSky:{value:E},faceColourPrev:{value:E},faceMaskPrev:{value:E},faceSwap:{value:1},faceSkyWeight:{value:new R1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:E},faceGutter:{value:2},faceAtlas:{value:new R1.Vector2(1,1)}});let m=new Map;D8(()=>{x.facadeCrisp.value=X6(),m.clear(),E.anisotropy=C(),E.needsUpdate=!0,Q()});function w(O,z,y){if(Date.now()<(m.get(O)||0))return;m.set(O,1/0),B8(z,{priority:"low",flipY:!0}).then((n)=>{if(K){n.dispose();return}n.anisotropy=C(),y(n),Q()},()=>m.set(O,Date.now()+30000))}let g=!1,e=0;function i(O){if(O.value>0)return;let z=performance.now();O.value=0.001;let y=(n)=>{if(K)return;let _1=Math.min(1,Math.max(0,(n-z)/450));if(O.value=Math.max(0.001,1-(1-_1)*(1-_1)*(1-_1)),Q(),_1<1)requestAnimationFrame(y)};requestAnimationFrame(y)}function I1({textures:[O,z,y],layout:n}){if(x.faceReady.value){if(x.faceColourPrev.value!==E)x.faceColourPrev.value.dispose(),x.faceMaskPrev.value.dispose();if(x.faceColourPrev.value=x.faceColour.value,x.faceMaskPrev.value=x.faceMask.value,x.faceSky.value!==E)x.faceSky.value.dispose();let _1=performance.now(),w1=[x.faceColour.value,x.faceMask.value];x.faceSwap.value=0;let u1=(K2)=>{if(K)return;let r1=Math.min(1,Math.max(0,(K2-_1)/450));if(x.faceSwap.value=1-(1-r1)*(1-r1)*(1-r1),Q(),r1<1)return requestAnimationFrame(u1);if(x.faceColourPrev.value===w1[0]){for(let G2 of w1)G2.dispose();x.faceColourPrev.value=x.faceMaskPrev.value=E}};requestAnimationFrame(u1)}if(x.faceRects.value===E){let _1=new Map(n.ids.map((K2,r1)=>[K2,r1])),w1=new Float32Array(Z.length*20);for(let[K2,r1]of Z.entries()){let G2=_1.get(r1.id);if(G2!==void 0)w1.set(n.rects.slice(G2*20,G2*20+20),K2*20)}let u1=new R1.DataTexture(w1,5,Z.length,R1.RGBAFormat,R1.FloatType);u1.needsUpdate=!0,x.faceRects.value=u1,x.faceAtlas.value.set(...n.size),x.faceGutter.value=n.gutter}x.faceColour.value=O,x.faceMask.value=z,x.faceSky.value=y||E,i(x.faceReady)}function U1(O,z=!1){let y=O?W.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(z)y.SOLID=1;return new R1.ShaderMaterial({side:R1.DoubleSide,uniforms:x,defines:y,vertexShader:`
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
        ${y7}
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
        ${L7}
        #ifdef FACADES
        ${h7}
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
        }`})}let J1=U1(!0),b1=U1(!1),p=U1(!0,!0),H1=U1(!1,!0);n0(b1),n0(H1);let x1=!1,E1=!1,m1=null;function M2(){if(E1||K)return;E1=!0;let O=new R1.BufferGeometry;O.setAttribute("position",new R1.Float32BufferAttribute(new Float32Array(9),3)),O.setAttribute("tint",new R1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),O.setAttribute("owner",new R1.Float32BufferAttribute(new Float32Array(3),1)),O.setAttribute("roofNormal",new R1.Int8BufferAttribute(new Int8Array(12),4,!0));let z=new R1.Group;z.add(new R1.Mesh(O,H1),new R1.Mesh(O,p));for(let y of z.children)y.frustumCulled=!1;t8(z,()=>{if(O.dispose(),K)return;x1=!0,r(),Q()})}let t1=()=>new Set($1.map((O)=>O.owner));function r(){if(!x1)return;let O=t1(),z=new Set;for(let w1 of s.keys())z.add(w1);let y=(w1,u1)=>{let K2=!z.has(w1)&&V[w1]===255,r1=K2&&!O.has(w1)?H1:K2?M1(w1,u1):b1;if(!Array.isArray(r1)&&u1.geometry.groups.length)u1.geometry.clearGroups(),u1.geometry.userData.splitKey=null;if(u1.material!==r1){u1.material=r1;let G2=Array.isArray(r1)?b1:r1;for(let g2 of u1.children)if(g2.material===b1||g2.material===H1)g2.material=G2}};for(let[w1,u1]of j1)y(w1,u1);let n=A1?.requested();if(n!=null&&A1.showing(n))for(let w1 of A1.meshes())y(n,w1);let _1=(w1)=>z.has(w1)||O.has(w1);if(m1)for(let[w1,u1]of e1.entries())L1(u1,m1[w1],_1);if(c)L1(c,null,_1,z.size+O.size)}let a=[p,J1];function L1(O,z,y,n){let _1=O.geometry,w1=p,u1=null,K2=z?z.some(y):n>0;if(K2&&!q1.size)w1=J1;else if(K2){w1=a,u1=[];let r1=(G2,g2)=>{let q2=q1.get(G2);if(!q2||!q2[1])return;let z2=u1.at(-1);if(z2&&z2[2]===g2&&z2[0]+z2[1]===q2[0])z2[1]+=q2[1];else u1.push([q2[0],q2[1],g2])};if(z)for(let G2 of z)r1(G2,y(G2)?1:0);else for(let G2 of q1.keys())r1(G2,y(G2)?1:0)}if(!u1&&!_1.groups.length){O.material=w1;return}if(_1.clearGroups(),u1)for(let[r1,G2,g2]of u1)_1.addGroup(r1,G2,g2);O.material=w1}function M1(O,z){let y=$1.slice(0,8).filter((u1)=>u1.owner===O).map((u1)=>u1.box),n=y.map((u1)=>u1.join(",")).join(";"),_1=z.geometry,w1=z.userData.split;if(w1?.key!==n){let u1=_1.getAttribute("position").array,K2=_1.index?.array,r1=K2?K2.length:_1.getAttribute("position").count,g2=[],q2=-1,z2=0,m2=($8)=>{if(q2>=0&&q2<2&&$8>z2)g2.push([z2,$8-z2,q2])};for(let $8=0;$8<r1/3;$8++){let A8=K2?K2[$8*3]*3:$8*9,G8=K2?K2[$8*3+1]*3:$8*9+3,o8=K2?K2[$8*3+2]*3:$8*9+6,y8=!0,c2=!1;for(let h2 of y){let C8=!1,K3=!0;for(let N8=0;N8<3;N8++){let n8=u1[A8+N8],F3=u1[G8+N8],L3=u1[o8+N8];if(n8<h2[N8]-0.01&&F3<h2[N8]-0.01&&L3<h2[N8]-0.01||n8>h2[N8+3]+0.01&&F3>h2[N8+3]+0.01&&L3>h2[N8+3]+0.01)C8=!0;if(!(Math.min(n8,F3,L3)>h2[N8]+0.01&&Math.max(n8,F3,L3)<h2[N8+3]-0.01))K3=!1}if(K3){c2=!0;break}if(!C8)y8=!1}let a1=c2?q2===1?1:2:y8?0:1;if(a1!==q2)m2($8*3),q2=a1,z2=$8*3}m2(r1);let _8=[];for(let $8 of g2){let A8=$8[2]===0&&$8[1]<3000?[$8[0],$8[1],1]:$8,G8=_8.at(-1);if(G8&&G8[2]===A8[2]&&A8[0]-G8[0]-G8[1]<=(A8[2]===1?3000:0))G8[1]=A8[0]+A8[1]-G8[0];else _8.push([...A8])}w1=z.userData.split={key:n,groups:_8,materials:w1?.materials||[H1,b1]}}if(_1.userData.splitKey!==n||!_1.groups.length){_1.clearGroups();for(let[u1,K2,r1]of w1.groups)_1.addGroup(u1,K2,r1);_1.userData.splitKey=n}return w1.materials}let B1=new R1.BufferGeometry;B1.setAttribute("position",new R1.Float32BufferAttribute(new Float32Array(9),3)),B1.setAttribute("tint",new R1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),B1.setAttribute("owner",new R1.Float32BufferAttribute(new Float32Array(3),1));let y1=new R1.Mesh(B1,J1);y1.frustumCulled=!1,$.add(y1);let J2,s1=null,U2=0,e1=[],j1=new Map,C1=new Map,Q1=new R1.Vector3,G1=new R1.Matrix4,t=new R1.Frustum,g1=new R1.Frustum,N2=new R1.Frustum,Z2=new R1.Matrix4,L2=new R1.Vector3,W2=new R1.Vector2,X2=Z.map((O)=>new R1.Box3(new R1.Vector3(...O.bounds.slice(0,3)),new R1.Vector3(...O.bounds.slice(3)))),k2=X2.map((O)=>O.getSize(new R1.Vector3).length()),r2=new Map,p2=3,Q2=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),Y2=new Set,k1=[],O2=[],H2=new Set,K=!1,L=!1,b=new Float64Array(Z.length),K1=new Set,$1=[],P1=new Set;for(let O=0;O<Z.length;O++){let z=Z[O],y=Math.floor(z.origin[0]/180)+","+Math.floor(z.origin[2]/180);if(!C1.has(y))C1.set(y,[]);C1.get(y).push({index:O,origin:z.origin,count:z.count,offset:z.offset,retint:z.retint,bounds:z.bounds})}function d(O,z){let y=new R1.BufferGeometry;if(y.setAttribute("position",new R1.BufferAttribute(O.position,3)),y.setAttribute("tint",new R1.BufferAttribute(O.tint,4,!0)),y.setAttribute("owner",new R1.BufferAttribute(O.owner,1)),O.roof)y.setAttribute("roofNormal",new R1.BufferAttribute(O.roof,4,!0));if(O.index)y.setIndex(new R1.BufferAttribute(O.index,1));if(O.box&&O.box[0]<=O.box[3]){let _1=O.box;y.boundingBox=new R1.Box3(new R1.Vector3(_1[0],_1[1],_1[2]),new R1.Vector3(_1[3],_1[4],_1[5])),y.boundingSphere=y.boundingBox.getBoundingSphere(new R1.Sphere)}else p7(y,O.position);let n=new R1.Mesh(y,z);if(n.renderOrder=e8,z===J1)n.layers.enable(2),$.add(n);else t8(n,()=>{if(!n.userData.gone)$.add(n),Q()});return n}let c=null,f1=!1;function V2(O,z,y){let n=new R1.BufferGeometry;n.setAttribute("position",new R1.BufferAttribute(O.position,3)),n.setAttribute("tint",new R1.BufferAttribute(O.tint,4,!0)),n.setAttribute("owner",new R1.BufferAttribute(O.owner,1));let _1=O.position;for(let[u1,[K2,r1]]of z.entries()){let G2=new R1.BufferGeometry;for(let z2 of["position","tint","owner"])G2.setAttribute(z2,n.getAttribute(z2));G2.setDrawRange(K2,r1);let g2=G2.boundingBox=new R1.Box3;if(y&&r1)g2.min.fromArray(y,u1*6),g2.max.fromArray(y,u1*6+3);else for(let z2=K2;z2<K2+r1;z2++)g2.expandByPoint(Q1.set(_1[z2*3],_1[z2*3+1],_1[z2*3+2]));G2.boundingSphere=g2.getBoundingSphere(new R1.Sphere);let q2=new R1.Mesh(G2,J1);q2.renderOrder=e8,q2.layers.enable(2),$.add(q2),e1.push(q2)}let w1=[...C1.values()];if(w1.length===z.length)m1=w1.map((u1)=>u1.map((K2)=>K2.index));if(y){n.boundingBox=new R1.Box3;for(let u1 of e1)n.boundingBox.union(u1.geometry.boundingBox);n.boundingSphere=n.boundingBox.getBoundingSphere(new R1.Sphere)}else n.computeBoundingBox(),n.computeBoundingSphere();c=new R1.Mesh(n,J1),c.renderOrder=e8,c.visible=!1,$.add(c);for(let u1 of K1)R(u1,!0);for(let u1 of new Set($1.map((K2)=>K2.owner)))f(u1)}let d1=new Map,q1=new Map;function b2(O=(z)=>Z[z].count){q1.clear();let z=0;for(let y of C1.values())for(let n of y){let _1=O(n.index);q1.set(n.index,[z,_1*3]),z+=_1*3}}b2();function A(O,z){let[y,n]=q1.get(z);O.addUpdateRange(y*3,n*3),O.needsUpdate=!0}function R(O,z){if(!c)return;let y=c.geometry.getAttribute("position"),n=y.array,[_1,w1]=q1.get(O);if(z&&!d1.has(O)){if(!w1)return;d1.set(O,n.slice(_1*3,(_1+w1)*3));for(let u1=_1+1;u1<_1+w1;u1++)n.copyWithin(u1*3,_1*3,_1*3+3);A(y,O)}else if(!z&&d1.has(O))n.set(d1.get(O),_1*3),d1.delete(O),A(y,O)}let v=new Map;function f(O){if(!c)return;let z=c.geometry.getAttribute("position"),y=z.array,n=v.get(O);if(n)n.idx.forEach((r1,G2)=>y.set(n.keep.subarray(G2*3,G2*3+3),r1*3)),v.delete(O);let _1=$1.filter((r1)=>r1.owner===O).map((r1)=>r1.box),w1=[],[u1,K2]=q1.get(O);if(_1.length)for(let r1=u1;r1<u1+K2;r1+=3){let G2=(y[r1*3]+y[r1*3+3]+y[r1*3+6])/3,g2=(y[r1*3+1]+y[r1*3+4]+y[r1*3+7])/3,q2=(y[r1*3+2]+y[r1*3+5]+y[r1*3+8])/3;if(_1.some((z2)=>G2>z2[0]&&G2<z2[3]&&g2>z2[1]&&g2<z2[4]&&q2>z2[2]&&q2<z2[5]))w1.push(r1,r1+1,r1+2)}if(w1.length){let r1=new Float32Array(w1.length*3);w1.forEach((G2,g2)=>r1.set(y.subarray(G2*3,G2*3+3),g2*3));for(let G2=0;G2<w1.length;G2+=3){let g2=w1[G2]*3;for(let q2 of[w1[G2+1],w1[G2+2]])y.set(y.subarray(g2,g2+3),q2*3)}v.set(O,{idx:w1,keep:r1})}A(z,O)}let u=new Set,V1=0,T1=null,s=new Map,N1=[];function S1(O){V1=0,N1.length=0,$.updateMatrixWorld();for(let[z,y]of s){N1.push(X2[z].clone().applyMatrix4($.matrixWorld));let n=Math.min(1,R3(y,O,y.duration||200)/(y.duration||200));if(V[z]=Math.round(y.from+(y.to-y.from)*n),n===1){if(s.delete(z),!y.to&&j1.has(z))j1.get(z).visible=!1;y.done?.()}}if(B.needsUpdate=!0,r(),Q.damage)Q.damage(N1);else Q();if(s.size)V1=requestAnimationFrame(S1)}function o1(O,z,y=0){if(K1.has(O))return;let n=z?255:0;if(s.get(O)?.to===n||!s.has(O)&&V[O]===n)return;if(y&&!n){if(s.delete(O),V[O]=0,B.needsUpdate=!0,r(),y>1)Q();return}if(s.set(O,{from:V[O],to:n,start:performance.now(),duration:200}),r(),!V1)V1=requestAnimationFrame(S1)}function n1(){r();for(let O of u){let z=j1.get(O);if(z)z.visible=!A1.showing(O);let y=z||A1.showing(O)?255:0;o1(O,y!==0)}Q()}let A1=x7(Z,F,(O)=>d(O,b1),(O)=>{O.userData.gone=!0,$.remove(O),O.geometry.dispose()},n1);function c1(O){let z=j1.get(O);if(!z)return;z.userData.gone=!0,$.remove(z),z.geometry.dispose();for(let y of z.children)y.geometry.dispose();j1.delete(O),V[O]=0,B.needsUpdate=!0}let F1=(O)=>u2().midModels&&Z[O].mid||0,$2=(O)=>F1(O)||Z[O].detail;function P2(){if(!H()||!L||K)return;while(Y2.size<p2){let O=(n)=>!j1.has(n)&&!H2.has(n)&&!Y2.has(n),z=k1.find(O)??O2.find(O);if(z===void 0)return;Y2.add(z);let y=Z[z];J2.postMessage({key:z,url:W+"models/"+y.file+(F1(z)?".mid.bin.gz?v="+I.midRevision:".bin.gz"+F),roofs:!0,glazing:!0,groups:[[{index:z,origin:y.origin,offset:0,count:$2(z),retint:y.retint}]]})}}function A2(O){if(K||L)return;if(++U2>=3){console.error(W+"campus.bin.gz",O),D();return}J.full=null,console.warn("Retrying overview",W,O),setTimeout(()=>{if(K)return;J.reload().then((z)=>{s1={...s1,compressed:z},J2.postMessage(s1)},(z)=>{console.error(W+"campus.bin.gz",z),D()})},G0(U2))}function E2(){if(J.worker?.failed)J.worker.terminate();J2=J.worker&&!J.worker.failed?J.worker:new Worker(Y6),J.worker=null,J2.onmessage=F2,J2.onerror=(O)=>{if(O.preventDefault?.(),J2.terminate(),K)return;if(++w2>=3){console.error("Geometry worker",W,O.message),D();return}setTimeout(()=>{if(K)return;if(E2(),Y2.clear(),!L&&s1)J2.postMessage(s1);else P2();if(S2&&!B2)D3.then(y2)},G0(w2))}}let w2=0;function F2({data:O}){if(K)return;if(O.error){if(O.key==="base"){A2(O.error);return}if(O.key==="full"){T2(O.error);return}let z=O.key,y=(r2.get(z)||0)+1;if(r2.set(z,y),H2.add(z),Y2.delete(z),y<3)setTimeout(()=>{H2.delete(z),P2()},y*1200);P2();return}if(O.batch){if(O.key==="base")$.remove(y1),B1.dispose();if(O.key==="full"){E8(O);return}if(O.key==="base"&&O.counts)b2((z)=>O.counts[z]);if(O.key==="base"&&O.ranges)V2(O.batch,O.ranges,O.boxes);else if(O.key==="base"){let z=d(O.batch,J1);e1.push(z)}else if(k1.includes(O.key)||O2.includes(O.key)){let z=k1.includes(O.key),y=d(O.batch,b1);if(j1.set(O.key,y),y.visible=z&&!A1.showing(O.key),z)o1(O.key,!0);let n=u7(Z[O.key],O.key,W);if(n){let _1=new R1.Mesh(n,b1);_1.renderOrder=e8,y.add(_1)}r()}Q()}if(O.done){if(O.key==="full")return;if(O.key==="base"){if(!L)L=!0,M(),M2();if(J.full&&!S2)S2=!0,D3.then(y2)}else Y2.delete(O.key);P2()}}let S2=!1,B2=!1,t2=0;function y2(){if(K)return;J.full().then((O)=>{if(!K)J2.postMessage({key:"full",compressed:O,groups:[...C1.values()],merged:!0})},T2)}function T2(O){if(K)return;if(++t2<3)setTimeout(y2,G0(t2));else console.warn("Full overview",W,O?.message||O)}function E8({batch:O,ranges:z,boxes:y}){if(K||!O||B2)return;B2=!0;for(let n of e1)$.remove(n),n.geometry.dispose();if(e1.length=0,c)$.remove(c),c.geometry.dispose(),c=null;d1.clear(),v.clear(),b2(),V2(O,z,y),c.visible=f1;for(let n of e1)n.visible=!f1;r(),Q()}E2(),J.geometry.then(({blob:O,error:z})=>{if(z){console.error("Overview geometry",W,z),D();return}s1={key:"base",compressed:O,groups:[...C1.values()],merged:!0},J2.postMessage(s1)});let j2=X2.reduce((O,z)=>O.union(z),new R1.Box3),s2=null;function Z8(){return s2??=J.appearance().then((O)=>{if(!O||K)return;if(g){for(let z of O.atlas.textures)z.dispose();return}I1(O.atlas),g=O.full,Q()}),s2}J.geometry=null;let b8=!1;function Z1(){if(b8||!T1||K)return;b8=!0,queueMicrotask(()=>{if(b8=!1,!K)D1.update(...T1)})}let D1={inView(O){return O.updateMatrixWorld(),t.setFromProjectionMatrix(G1.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse)),t.intersectsBox(j2)},requestAppearance:Z8,surfaces(){return c?{position:c.geometry.getAttribute("position").array,owner:c.geometry.getAttribute("owner").array,models:Z}:null},setWide(O){if(f1=O,!c||c.visible===O)return;c.visible=O;for(let z of e1)z.visible=!O},shadowPass(O){if(!c)return;if(f1){if(O)c.layers.enable(2);else c.layers.disable(2);return}c.visible=O;for(let z of e1)z.visible=!O;if(O)c.layers.enable(2);else c.layers.disable(2)},update(O,z,y,n){if(T1=[O,z,y,n],G1.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),t.setFromProjectionMatrix(G1),!s2&&t.intersectsBox(j2))$0.then(Z8);let _1=y/Math.max(1,z.clientHeight);if(L&&_1<1.5)_(t);if(Q1.copy(L2).project(O),L2.copy(O.position),Math.hypot(Q1.x,Q1.y)<2)W2.set(-Q1.x,-Q1.y);else W2.set(0,0);if(W2.lengthSq()>0.000001)W2.normalize();Z2.makeScale(0.5555555555555556,0.5555555555555556,1),Z2.elements[12]=-W2.x*0.35,Z2.elements[13]=-W2.y*0.35,g1.setFromProjectionMatrix(Z2.multiply(G1));let w1=[],u1=[];for(let a1=0;a1<Z.length;a1++){let h2=Z[a1];if(K1.has(a1)||P1.has(a1)||!g1.intersectsBox(X2[a1]))continue;let C8=k2[a1]*z.clientHeight/y,K3=u.has(a1),N8=h2.id===n;if(C8<(K3?58:62)&&!N8)continue;Q1.fromArray(h2.origin).project(O);let n8=Math.hypot(Q1.x,Q1.y);if(!t.intersectsBox(X2[a1])){u1.push([C8/(1+0.8*n8)*(1+0.6*Math.max(0,(Q1.x*W2.x+Q1.y*W2.y)/Math.max(n8,0.001))),a1]);continue}w1.push([N8?1/0:C8,a1,K3])}w1.sort((a1,h2)=>h2[0]-a1[0]),u1.sort((a1,h2)=>h2[0]-a1[0]);let{triangleBudget:K2,nearModels:r1,textureSize:G2}=u2(),g2=G2>=1024;k1=[];let q2=0;if(Q2)w1.length=u1.length=0;for(let[,a1]of w1){if(k1.length&&(q2+$2(a1)>K2||k1.length>=r1))continue;k1.push(a1),q2+=$2(a1)}O2=[];let z2=0;for(let[,a1]of u1){if(O2.length>=r1/2||z2+$2(a1)>K2*0.5)break;O2.push(a1),z2+=$2(a1)}let m2=new Set(k1);if(u=m2,g2&&L&&!g&&Date.now()>=e)e=1/0,j3.then(()=>X5(W,F,"","low")).then((a1)=>{if(K)return;I1(a1),g=!0,Q()}).catch(()=>{e=Date.now()+30000});if(L&&!k)k=!0,j3.then(()=>{if(K)return;let a1=O7();if(a1.albedo!=="materials-preview")w(a1.albedo,"art/3d/"+a1.albedo+".webp",(h2)=>{x.palette.value=h2});if(a1.normal)w(a1.normal,"art/3d/"+a1.normal+".webp",(h2)=>{x.paletteNormal.value=h2,i(x.paletteDetail)})});if(L&&h&&!x.masonryReady.value&&!P)P=!0,j3.then(()=>K0("campus-masonry")).then((a1)=>{if(K)return;x.masonry.value=a1,i(x.masonryReady),Q()}).catch(()=>{}).finally(()=>{P=!1});let _8=null,$8=1/0;if(_1<0.125)for(let a1 of k1){if(!Z[a1].parts)continue;Q1.fromArray(Z[a1].origin).project(O);let h2=Z[a1].id===n?0:Math.hypot(Q1.x,Q1.y)*(A1.showing(a1)?0.8:1);if(h2<0.9&&h2<$8)$8=h2,_8=a1}A1.update(_8);let A8=performance.now(),G8=new Set(O2);for(let a1 of k1)b[a1]=A8;let o8=[...j1.keys()].filter((a1)=>!m2.has(a1)&&!s.has(a1)).sort((a1,h2)=>G8.has(h2)-G8.has(a1)||b[h2]-b[a1]),y8=0,c2=K2*(Y8.tier==="low"?0.6:1);for(let a1 of o8)if((y8+=$2(a1))>c2)c1(a1);Z2.makeScale(0.7407407407407407,0.7407407407407407,1),N2.setFromProjectionMatrix(Z2.multiply(G1));for(let[a1,h2]of j1){let C8=m2.has(a1)||t.intersectsBox(X2[a1])?0:N2.intersectsBox(X2[a1])?2:1;o1(a1,m2.has(a1),C8),h2.visible=(m2.has(a1)||V[a1]>0)&&!A1.showing(a1)}P2()},inspect(O){let z=Z.findIndex((y)=>y.id===O);return{index:z,replaced:K1.has(z),mask:V[z],near:j1.has(z),nearVisible:j1.get(z)?.visible,parts:A1.showing(z),partMeshes:A1.meshes().length,desired:k1.includes(z),ahead:O2.includes(z),pending:[...Y2]}},debugLevel(O){for(let[z,y]of j1)V[z]=O===null?u.has(z)?255:0:O,y.visible=V[z]>0&&!A1.showing(z);s.clear(),B.needsUpdate=!0,r(),Q()},streaming(){let O=(z)=>[...z].map((y)=>Z[y].id);return{atlas:g?"full":x.faceReady.value>0?"preview":"none",desired:O(k1),ahead:O(O2),near:O(j1.keys()),pending:O(Y2),failed:O(H2),triangles:k1.reduce((z,y)=>z+$2(y),0),inView:Z.map((z,y)=>[z.id,g1.intersectsBox(X2[y]),t.intersectsBox(X2[y]),Math.round(k2[y]*T1[1].clientHeight/T1[2]),$2(y),V[y],K1.has(y),z.file,z.bounds.map((n)=>Math.round(n))]).filter((z)=>z[2]).map((z)=>z.join("|"))}},level(O){let z=Z.findIndex((y)=>y.id===O);if(z<0||K1.has(z)||s.has(z)||A1.showing(z)||A1.requested()===z)return null;return V[z]===255&&j1.get(z)?.visible?"near":V[z]===0?"far":null},yieldTo(O){let z=Z.findIndex((y)=>y.id===O);if(z<0||P1.has(z))return;P1.add(z),Z1()},replace(O,z,y=0){let n=Z.findIndex((w1)=>w1.id===O);if(n<0)return!1;P1.delete(n);let _1=z&&y?D1.level(O):null;if(_1){if(K1.add(n),k1=k1.filter((w1)=>w1!==n),u.delete(n),_1==="far")c1(n);if(_1==="near")R(n,!0),s.set(n,{from:255,to:0,start:performance.now(),duration:y,done:()=>{if(K1.has(n))c1(n),V[n]=255,B.needsUpdate=!0,r()}});else s.set(n,{from:0,to:255,start:performance.now(),duration:y,done:()=>{if(K1.has(n))R(n,!0),r()}});if(r(),!V1)V1=requestAnimationFrame(S1);return Q(),Z1(),!0}if(z){if(K1.add(n),s.delete(n),k1=k1.filter((w1)=>w1!==n),u.delete(n),c1(n),V[n]=255,A1.showing(n)||A1.requested()===n)A1.update(null);R(n,!0)}else K1.delete(n),s.delete(n),V[n]=0,R(n,!1);return B.needsUpdate=!0,r(),Q(),Z1(),!0},clip(O,z,y){let n=Z.findIndex((_1)=>_1.id===O);if(n<0)return!1;if($1=$1.filter((_1)=>_1.owner!==n||!z.includes(_1.box)),y)for(let _1 of z)$1.push({owner:n,box:_1});if($1.length>8)console.warn("Too many clip boxes",$1.length);return $1.slice(0,8).forEach((_1,w1)=>{x.clipLo.value[w1].fromArray(_1.box,0),x.clipHi.value[w1].fromArray(_1.box,3),x.clipOwner.value[w1]=_1.owner}),x.clipCount.value=Math.min(8,$1.length),f(n),r(),Q(),!0},pick(O){let z=O.intersectObjects([...j1.values()].filter((y)=>y.visible).concat(A1.meshes(),e1),!1);for(let y of z){let n=y.object.geometry.getAttribute("owner").getX(y.face.a);if((y.object===c||e1.includes(y.object))&&V[n])continue;return{id:Z[n].id,distance:y.distance}}}};return D1}var H6="art/3d/landmarks-far.bin.gz",K6=($)=>$+3&-4;function m4($){let J=new Uint8Array($),Q=new DataView($);if(J.length<12||String.fromCharCode(...J.subarray(0,8))!=="PKULMK01")throw Error("Not a landmark file");let M=Q.getUint32(8,!0),{landmarks:D}=JSON.parse(new TextDecoder().decode(J.subarray(12,12+M))),Y=12+K6(M),W=(G,I)=>{let F=new G($,Y,I);return Y+=K6(F.byteLength),F},H=new Map;for(let{id:G,key:I,box:F,step:Z,vertices:_,triangles:V}of D){let B=W(Uint16Array,3*_),S=W(Uint32Array,3*V),C=W(Uint8Array,12*V),E=new Float32Array(3*_);for(let q=0;q<3;q++)for(let T=0,P=0;T<_;T++)P=P+B[q*_+T]&65535,E[T*3+q]=F[q]+P*Z;let N=new Float32Array(9*V),U=new Uint8Array(12*V);for(let q=0,T=0;q<3*V;q++){let P=T-S[q];if(P>=T)T=P+1;N[q*3]=E[P*3],N[q*3+1]=E[P*3+1],N[q*3+2]=E[P*3+2]}for(let q=0;q<4;q++)for(let T=0;T<V;T++){let P=C[q*V+T],k=T*12+q;U[k]=P,U[k+4]=P+C[(4+q)*V+T],U[k+8]=P+C[(8+q)*V+T]}H.set(G,{key:I,pos:N,paint:U,box:F})}return H}async function K5($){return m4(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}var D0={revision:"0d3e3c7bdd981d24"};function V6($,J,Q,M,D){let Y=Math.ceil(2*M/1.5),W=J-M,H=Q-M,G=new Float32Array(Y*Y).fill(-1e4),I=new Float32Array(Y*Y).fill(-1e4),F=new Float32Array(Y*Y).fill(1e4),Z=(V,B)=>[Math.floor((V-W)/1.5),Math.floor((B-H)/1.5)],_=(V,B,S,C,E,N)=>{let[U,q]=Z(V,B),[T,P]=Z(S,C);for(let k=Math.max(0,q);k<=Math.min(Y-1,P);k++)for(let h=Math.max(0,U);h<=Math.min(Y-1,T);h++){if(N&&!N(W+(h+0.5)*1.5,H+(k+0.5)*1.5))continue;let x=k*Y+h;if(E>G[x])G[x]=E}};for(let{position:V,owner:B,models:S}of $.meshes){let C=new Uint8Array(S.length);S.forEach((E,N)=>{if(D.has(E.id))C[N]=1});for(let E=0;E+8<V.length;E+=9){let N=V[E],U=V[E+2],q=V[E+3],T=V[E+5],P=V[E+6],k=V[E+8],h=Math.min(N,q,P),x=Math.max(N,q,P),o=Math.min(U,T,k),W1=Math.max(U,T,k);if(x<W||h>W+Y*1.5||W1<H||o>H+Y*1.5)continue;if(C[B[E/3]])continue;let X1=(q-N)*(k-U)-(P-N)*(T-U);if(Math.abs(X1)<0.0001)continue;let m=Math.max(V[E+1],V[E+4],V[E+7]);if(x-h<1.5&&W1-o<1.5){_(h,o,x,W1,m);continue}let w=Math.sign(X1);_(h,o,x,W1,m,(g,e)=>w*((q-N)*(e-U)-(g-N)*(T-U))>=-0.6&&w*((P-q)*(e-T)-(g-q)*(k-T))>=-0.6&&w*((N-P)*(e-k)-(g-P)*(U-k))>=-0.6)}}for(let{id:V,bounds:B}of $.boxes||[]){if(D.has(V))continue;let S=(B[3]-B[0])*0.08,C=(B[5]-B[2])*0.08;_(B[0]+S,B[2]+C,B[3]-S,B[5]-C,B[4])}for(let[V,B,S,C,E]of $.trees||[]){if(Math.abs(V-J)>M+E||Math.abs(B-Q)>M+E)continue;let[N,U]=Z(V-E,B-E),[q,T]=Z(V+E,B+E);for(let P=Math.max(0,U);P<=Math.min(Y-1,T);P++)for(let k=Math.max(0,N);k<=Math.min(Y-1,q);k++){let h=W+(k+0.5)*1.5-V,x=H+(P+0.5)*1.5-B;if(h*h+x*x>E*E)continue;let o=P*Y+k;I[o]=Math.max(I[o],S),F[o]=Math.min(F[o],C)}}return{n:Y,x0:W,z0:H,solid:G,crown:I,crownLow:F}}function b3($,J,Q,M,D=!0,Y=null){let W=Math.PI/180,H=Math.cos(M*W),G=[Math.sin(Q*W)*H,Math.sin(M*W),Math.cos(Q*W)*H],[I,F,Z,_,V,B]=J,S=Math.max(1,V-F),C=[],E=(X1,m,w,g,e,i)=>{let I1=X1*G[0]+m*G[2];if(I1<0.12)return;for(let U1=0;U1<5;U1++)for(let[J1,b1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let p=(U1+0.5)/5,H1=Math.min(1.5,S*0.3);C.push([w+(e-w)*p+X1*0.6,F+H1+(S-H1)*J1*0.9,g+(i-g)*p+m*0.6,I1*b1])}};E(0,1,I,B,_,B),E(0,-1,I,Z,_,Z),E(1,0,_,Z,_,B),E(-1,0,I,Z,I,B);for(let X1=0;X1<3;X1++)for(let m=0;m<3;m++)C.push([I+(_-I)*(X1+0.5)/3,V+0.3,Z+(B-Z)*(m+0.5)/3,0.35]);if(Y)for(let X1 of[-3,0,3])for(let m of[1.2,3.5,Math.min(S,8)]){let w=Y[0]+G[2]*X1+G[0]*0.8,g=Y[1]-G[0]*X1+G[2]*0.8;C.push([w,F+m,g,3])}let{n:N,x0:U,z0:q,solid:T,crown:P,crownLow:k}=$,h=-1e4;for(let X1=0;X1<T.length;X1++){if(T[X1]>h)h=T[X1];if(P[X1]>h)h=P[X1]}let x=1.0499999999999998/Math.max(0.2,Math.hypot(G[0],G[2])),o=0,W1=0;for(let[X1,m,w,g]of C){let e=0;for(let i=x;;i+=x){let I1=X1+G[0]*i,U1=m+G[1]*i,J1=w+G[2]*i;if(U1>h)break;let b1=Math.floor((I1-U)/1.5),p=Math.floor((J1-q)/1.5);if(b1<0||p<0||b1>=N||p>=N)break;let H1=p*N+b1;if(U1<T[H1]+2){e=1;break}if(D&&U1<P[H1]&&U1>k[H1]){if(e+=0.3,e>=1){e=1;break}}}o+=e*g,W1+=g}return W1?o/W1:0}var I0=35,_0=20,H5=14,V5=24;function N6($,J,Q,M,{turn:D=!0,maxPitch:Y=I0,turnLimit:W=45,trees:H=!0,entrance:G=null}={}){let I=D?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((_)=>Math.abs(_)<=W):[0],F=[M];for(let _=Math.ceil((M+1)/5)*5;_<=Y;_+=5)F.push(_);let Z={azimuth:Q,pitch:M,hidden:b3($,J,Q,M,H,G),cost:0};if(Z.cost=Z.hidden,Z.hidden<0.08)return Z;for(let _ of I)for(let V of F){if(!_&&V===M)continue;let B=b3($,J,Q+_,V,H,G),S=B+0.0045*Math.abs(_)+0.006*(V-M);if(S<Z.cost)Z={azimuth:Q+_,pitch:V,hidden:B,cost:S}}return Z}function W6($,J,Q,{entrance:M=null,aspect:D=1,free:Y=1,shift:W=0,low:H=0.22,extent:G=0,least:I=22,wall:F=0,roof:Z=1,over:_=Z}={}){let V=J*Math.PI/180,B=Q*Math.PI/180,S=Math.sin(V),C=Math.cos(V),E=Math.cos(V),N=-Math.sin(V),U=($[0]+$[3])/2,q=($[2]+$[5])/2,T=($[3]-$[0])/2,P=($[5]-$[2])/2,k=U,h=q;if(M)[k,h]=M;else if(Math.max(T,P)>10.5){let E1=0.92*Math.min(Math.abs(S)>0.001?T/Math.abs(S):1e9,Math.abs(C)>0.001?P/Math.abs(C):1e9);k=U+S*E1,h=q+C*E1}let x=0,o=0,W1=0;for(let E1 of[$[0],$[3]])for(let m1 of[$[2],$[5]])for(let M2 of[$[1],$[4]]){let t1=E1-k,r=m1-h,a=t1*E+r*N;x=Math.min(x,a),o=Math.max(o,a),W1=Math.max(W1,-(t1*S+r*C)*Math.sin(B)+(M2-$[1])*Math.cos(B))}let m=1.08*Math.min(o-x,M?90:1e9)/Math.max(D,0.8),w=W1/((0.47+H)*Y),g=G||Math.max(I,m,Math.min(w,1.5*Math.max(m,40)*Math.max(1,0.75/Y))),e=(F||$[4]-$[1])*Math.cos(B),i=Math.max(0,W1-e),I1=W-H*Y,U1=(E1)=>Math.max(0,(0.5-I1)*E1-e)/E1,b1=[((E1)=>Math.min(i/E1,U1(E1)))(g),U1(g)];if(b1[0]>_){if(g=Math.max(I,Math.min(g,e/Math.max(0.05,0.5-I1-Z))),U1(g)>Z)I1=Math.min(W+0.08,0.5-Z-e/g)}let p=g*D,H1=Math.max(-p/6,Math.min(p/6,(x+o)/2)),x1=-I1*g/Math.max(0.2,Math.sin(B));return{target:[k-S*x1+E*H1,$[1],h-C*x1+N*H1],extent:g,entrance:[k,h],width:o-x,roof:[...b1,U1(g)]}}import*as a2 from"three";function M6([$,J,Q,M,D,Y],W){let H=-M,G=Q,I=W($,J),F=D/2,Z=Math.max(2,Math.round(D/3.6)),_=[];for(let V=0;V<=Z;V++){let B=-F+0.15+(D-0.3)*V/Z;for(let S of[-1,1]){let C=S*(Y/2-0.25),E=$+Q*B+H*C,N=J+M*B+G*C;_.push([E,Math.min(I,W(E,N)-0.03),N,B,C])}}return _}var B6={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},y3=48,M3=0.9,O0=1.12,d4=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],U6=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],l4=[0.25,0.2,0.06,0.24,0.28,0.1],N5={...z1,bikeExtras:{value:1},bikeScale:{value:0.05}},o4=`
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
}`,n4=`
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
}`;function i4(){let $=[],J=[],Q=[],M=[];function D(V,B,S,C,E,N,U){let q=[V,B,S,C];for(let T of[0,1,2,0,2,3])$.push(...q[T]),J.push(...E),M.push(N),Q.push(...U?U[T]:[0,0])}D([-M3,0,0],[M3,0,0],[M3,O0,0],[-M3,O0,0],[0,0,1],0,[[-M3,0],[M3,0],[M3,O0],[-M3,O0]]);let Y=0.31,W=1.01;D([Y-0.02,W,-0.28],[Y+0.02,W,-0.28],[Y+0.02,W,0.28],[Y-0.02,W,0.28],[0,1,0],1),D([Y+0.02,W-0.025,-0.28],[Y+0.02,W-0.025,0.28],[Y+0.02,W+0.005,0.28],[Y+0.02,W+0.005,-0.28],[1,0,0],1),D([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let H=0.47,G=0.79,I=0.8,F=0.99,Z=0.17;D([H,I,-Z],[G,I,-Z],[G,F,-Z],[H,F,-Z],[0,0,-1],3),D([G,I,Z],[H,I,Z],[H,F,Z],[G,F,Z],[0,0,1],3),D([G,I,-Z],[G,I,Z],[G,F,Z],[G,F,-Z],[1,0,0],3),D([H,I,Z],[H,I,-Z],[H,F,-Z],[H,F,Z],[-1,0,0],3),D([H,I,-Z],[H,I,Z],[G,I,Z],[G,I,-Z],[0,1,0],3);let _=new a2.InstancedBufferGeometry;return _.setAttribute("position",new a2.Float32BufferAttribute($,3)),_.setAttribute("normal",new a2.Float32BufferAttribute(J,3)),_.setAttribute("uv",new a2.Float32BufferAttribute(Q,2)),_.setAttribute("part",new a2.Float32BufferAttribute(M,1)),_}function s4($,J){let Q=[],M=[],D=[],Y=[0.3,0.72,0.74],W=[0.17,0.55,0.47];for(let[G,I,F,Z,_,V]of $){let B=-Z,S=F,C=J(G,I),U=(X1,m,w)=>[G+F*X1+B*m,C+w,I+Z*X1+S*m],q=(X1)=>2.3+0.55*Math.cos(Math.PI*X1/V),T=(X1,m,w,g)=>{let e=[m[0]-X1[0],m[1]-X1[1],m[2]-X1[2]],i=[w[0]-X1[0],w[1]-X1[1],w[2]-X1[2]],I1=[e[1]*i[2]-e[2]*i[1],e[2]*i[0]-e[0]*i[2],e[0]*i[1]-e[1]*i[0]],U1=Math.hypot(...I1)||1;if(I1[1]<0)I1.forEach((J1,b1)=>I1[b1]=-I1[b1]);for(let J1 of[X1,m,w])Q.push(...J1),M.push(...g),D.push(I1[0]/U1,I1[1]/U1,I1[2]/U1)},P=(X1,m,w,g,e)=>{T(X1,m,w,e),T(X1,w,g,e)},k=_/2,h=6,x=[...Array(7)].map((X1,m)=>-V/2+V*m/6);for(let X1=0;X1<6;X1++){let[m,w]=[x[X1],x[X1+1]];P(U(-k,m,q(m)),U(k,m,q(m)),U(k,w,q(w)),U(-k,w,q(w)),Y)}let o=Math.max(2,Math.round(_/3.6)),W1=M6([G,I,F,Z,_,V],J);for(let X1=0;X1<=o;X1++){let m=-k+0.15+(_-0.3)*X1/o;for(let w of[0,1]){let[,g,,,e]=W1[2*X1+w],i=g-C;P(U(m-0.045,e,i),U(m+0.045,e,i),U(m+0.045,e,q(e)),U(m-0.045,e,q(e)),W),P(U(m,e-0.045,i),U(m,e+0.045,i),U(m,e+0.045,q(e)),U(m,e-0.045,q(e)),W)}for(let w=0;w<6;w++){let[g,e]=[x[w],x[w+1]];P(U(m-0.04,g,q(g)-0.12),U(m+0.04,g,q(g)-0.12),U(m+0.04,e,q(e)-0.12),U(m-0.04,e,q(e)-0.12),W)}}for(let X1 of[-1,1]){let m=X1*(V/2-0.25);P(U(-k,m,q(m)-0.2),U(k,m,q(m)-0.2),U(k,m,q(m)-0.02),U(-k,m,q(m)-0.02),W)}}let H=new a2.BufferGeometry;return H.setAttribute("position",new a2.Float32BufferAttribute(Q,3)),H.setAttribute("color",new a2.Float32BufferAttribute(M,3)),H.setAttribute("normal",new a2.Float32BufferAttribute(D,3)),H.computeBoundingSphere(),H}var r4=()=>new a2.ShaderMaterial({uniforms:z1,vertexColors:!0,side:a2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${K8}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function F0($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function G6($,J,Q,M){let D=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",Y=new a2.Group;Y.name="street-life",$.add(Y);let W=null,H=!1,G=null,I=null,F=null,Z=null,_=!1,V=null,B="",S=()=>D?null:B6[Y8.tier];function C(){if(H||W||!S())return;H=!0,fetch("art/environment/street-life.json").then((T)=>{if(!T.ok)throw Error("street-life");return T.json()}).then((T)=>{if(W=T,E(),V)q(...V)}).catch((T)=>{H=!1,console.warn("Street life",T)})}function E(){let T=[],P=[],k=[],h=[],x=[];for(let[w,g,e,i,I1,U1,J1,b1,p]of W.rows){let H1=l4[U1]??0.25;for(let x1=0;x1<I1;x1++){let E1=F0(b1*31.7+x1*7.13+w*0.01);if(E1>J1)continue;let m1=F0(E1*91.3+x1),M2=F0(m1*57.1+b1),t1=w+e*x1*W.pitch+(M2-0.5)*0.08,r=g+i*x1*W.pitch,a=p+(m1-0.5)*0.32+(M2<0.08?Math.PI:0),L1=(m1-0.5)*0.24,M1=t1+Math.cos(p)*L1,B1=r+Math.sin(p)*L1;T.push(M1),P.push(B1),k.push(Q(M1,B1)),h.push(a);let y1=F0(b1*3.1+Math.floor(x1/6)*17.7),J2=y1<H1,s1=J2?d4[Math.floor(y1/H1*3)%3]:U6[Math.floor(m1*U6.length*0.999)];x.push(Math.round(s1[0]*255),Math.round(s1[1]*255),Math.round(s1[2]*255),J2||m1>0.62?255:0)}}G={px:Float32Array.from(T),pz:Float32Array.from(P),py:Float32Array.from(k),yaw:Float32Array.from(h),colour:Uint8Array.from(x),count:T.length},I=new Map;for(let w=0;w<G.count;w++){let g=Math.floor(G.px[w]/y3)+","+Math.floor(G.pz[w]/y3);if(!I.has(g))I.set(g,[]);I.get(g).push(w)}let o=i4(),W1=B6.high.count,X1=new a2.InstancedBufferAttribute(new Float32Array(W1*4),4),m=new a2.InstancedBufferAttribute(new Uint8Array(W1*4),4,!0);if(X1.setUsage(a2.DynamicDrawUsage),m.setUsage(a2.DynamicDrawUsage),o.setAttribute("iPose",X1),o.setAttribute("iColor",m),o.instanceCount=0,F=new a2.Mesh(o,new a2.ShaderMaterial({uniforms:N5,vertexShader:o4,fragmentShader:n4,side:a2.DoubleSide})),F.frustumCulled=!1,F.visible=!1,Y.add(F),W.sheds.length)Z=new a2.Mesh(s4(W.sheds,Q),r4()),Z.layers.enable(2),Y.add(Z);U()}function N(T){if(!W||_===T)return;_=T;for(let P of W.hide)for(let k of J)if(k.architecture?.replace(P,T))break}function U(){let T=S();if(Z)Z.visible=!!T;if(N(!!T),!T&&F)F.visible=!1;B="",M()}function q(T,P){V=[T.clone(),P];let k=S();if(!k){if(F?.visible)F.visible=!1,M();return}if(!W){C();return}let h=P/Math.max(320,innerHeight);if(N5.bikeScale.value=h,P>k.span||h>0.12){if(F.visible)F.visible=!1,M();return}N5.bikeExtras.value=k.extras&&P<260?1:0;let x=P*1.35+20,o=x*0.2,W1=[Math.round(T.x/o),Math.round(T.z/o),Math.round(Math.log2(P)*4),k.count].join("/");if(W1===B){if(!F.visible)F.visible=!0,M();return}B=W1;let X1=[],m=Math.floor((T.x-x)/y3),w=Math.floor((T.x+x)/y3),g=Math.floor((T.z-x)/y3),e=Math.floor((T.z+x)/y3);for(let b1=m;b1<=w;b1++)for(let p=g;p<=e;p++){let H1=I.get(b1+","+p);if(!H1)continue;for(let x1 of H1){let E1=Math.hypot(G.px[x1]-T.x,G.pz[x1]-T.z);if(E1<x)X1.push(E1,x1)}}let i=[];for(let b1=0;b1<X1.length;b1+=2)i.push(b1);if(i.length>k.count)i=i.sort((b1,p)=>X1[b1]-X1[p]).slice(0,k.count);let I1=F.geometry,U1=I1.attributes.iPose,J1=I1.attributes.iColor;i.forEach((b1,p)=>{let H1=X1[b1+1];U1.array.set([G.px[H1],G.py[H1],G.pz[H1],G.yaw[H1]],p*4),J1.array.set(G.colour.subarray(H1*4,H1*4+4),p*4)}),I1.instanceCount=i.length,U1.clearUpdateRanges(),J1.clearUpdateRanges(),U1.addUpdateRange(0,i.length*4),J1.addUpdateRange(0,i.length*4),U1.needsUpdate=J1.needsUpdate=!0,F.visible=i.length>0,M()}return D8(()=>{if(W)U();else C();if(V)q(...V)}),C(),{group:Y,update:q,stats:()=>({loaded:!!W,bikes:G?.count||0,shown:F?.visible?F.geometry.instanceCount:0,sheds:W?.sheds.length||0})}}async function oJ($,J,Q,M){let D=()=>$.isConnected,Y=(X)=>$.querySelector("#"+X),W=Y("orbit-status"),H=Y("view"),G=Y("view")?.querySelector(".sky-wash"),I=Y("orbit-canvas"),F=Y("place"),Z=_2.MathUtils.clamp,_=_2.MathUtils.degToRad,V=_2.MathUtils.radToDeg,B={clientWidth:0,clientHeight:0};function S(){B.clientWidth=H.clientWidth,B.clientHeight=H.clientHeight}S();let C=new URLSearchParams(location.search).get("pixel")==="1",E=window.CAMPUS,N=new Map([...window.PKU_BUILDINGS,...E.landscapes,...E.places].map((X)=>[X.id,X])),U=new _2.Raycaster,q=new _2.Vector2,T,P=()=>sessionStorage;function k(){let X=document.createElement("canvas").getContext("webgl2");return X?.getExtension("WEBGL_lose_context")?.loseContext(),Boolean(X)}function h(X){Q?.(!1,X)}let x=(X)=>j8(X,{tries:2,onRetry:(j,l)=>console.warn("Retrying map data",l,j?.message||j)}),o=n2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:F8}),W1=[Q5("art/3d/",o),x(()=>y0()),n2("data/heritage-trees.json",{fetcher:F8}),n2("data/map-names.json",{fetcher:F8}),x(()=>y0("art/tsinghua/")),Q5("art/tsinghua/",z3("catalog")),z3("places"),n2("art/environment/scene.json?v=20261224r",{fetcher:F8}),n2("art/environment/water-tiles.json",{fetcher:F8}),x(()=>T7())],X1=0,[m,w,g,e,i,I1,U1,J1,b1,p]=await Promise.all(W1.map((X)=>X.then((j)=>{return M?.(30+Math.round(36*++X1/W1.length),"正在载入地形与道路"),j}))),H1=Promise.all([m.geometry,I1.geometry]),x1="cloud-campus:landmark-looks",E1=H6+"?v="+D0.revision;async function m1(){if(/(?:^|[#&?])looks=live\b/.test(location.hash))return null;let X=!1;try{X=localStorage.getItem(x1)===D0.revision}catch{}if(X)try{let l=await fetch(E1,{cache:"only-if-cached",mode:"same-origin"});if(l.ok)return await K5(await l.blob())}catch{}await H1;let j=await K5(await n2(E1,{read:"blob",tries:3}));try{localStorage.setItem(x1,D0.revision)}catch{}return j}let M2=m1().catch((X)=>{return console.warn("Landmark looks",X),null}),t1=1200;H1.then(()=>Promise.race([M2,new Promise((X)=>setTimeout(X,t1))])).then(t5);let r=m.catalog,a=I1.catalog,L1=(X,j)=>X>=w.info.bounds[0]&&j>=w.info.bounds[1]&&X<=w.info.bounds[2]&&j<=w.info.bounds[3],M1={...w,info:{...w.info,labels:[...w.info.labels,...i.info.labels]},height:(X,j)=>L1(X,j)?w.height(X,j):i.height(X,j),set:(X,j)=>{w.set(X,j),i.set(X,j)}},B1=new Set(a.models.filter((X)=>X.outside).map((X)=>X.id));for(let X of U1)if(!N.has(X.id)&&!B1.has(X.id))N.set(X.id,{...X,campus:"thu"});for(let X of e){let j=N.get(X.id);N.set(X.id,{...j,...X,name:X.guide?X.name:j?.name||X.name,aliases:[...new Set([...X.aliases||[],X.name,j?.name].filter(Boolean))]})}T6(N),N.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let y1={...C6,...A6(r)};r.models=r.models.filter((X)=>!y1[X.id]);for(let X of Object.keys(y1))N.delete(X);for(let[X,j]of[[r,w],[a,i]])for(let l of X.models){let O1=R5(l,j);l.origin[1]+=O1,l.bounds[1]+=O1,l.bounds[4]+=O1}try{T=await j8(()=>new _2.WebGLRenderer({canvas:I,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(X){throw W5({store:P,probe:k,reload:()=>location.reload(),card(){},stopped:()=>!D()}),Object.assign(Error("WebGL initialization failed",{cause:X}),{code:"graphics"})}_6(T.getContext());let J2=F6(P);if(Y8.source!=="override"&&Q3.indexOf(J2?.tier)>=0&&Q3.indexOf(J2.tier)<Q3.indexOf(Y8.tier))s3(J2.tier,"recovery");let s1=C&&new URLSearchParams(location.search).get("bake")==="1";if(s1)for(let X of Q3)Object.assign(u2(X),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(s1)s3("high","override");T.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let U2=new _2.WebGLRenderTarget(1,1);$7((X)=>{let j=T.getRenderTarget();T.setRenderTarget(U2);try{return T.compileAsync(X,j1,e1)}finally{T.setRenderTarget(j)}});let e1=new _2.Scene;e1.background=new _2.Color(15197654);let j1=new _2.OrthographicCamera(-100,100,100,-100,0.1,1e4),C1=new l0(j1,I);function Q1(X){C1.mouseButtons.LEFT=X?_2.MOUSE.ROTATE:_2.MOUSE.PAN,C1.mouseButtons.RIGHT=_2.MOUSE.ROTATE,Y("pan-mode").setAttribute("aria-pressed",String(!X)),Y("rotate-mode").setAttribute("aria-pressed",String(X));let j=C?"拖动平移":X?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",l=C?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";H.setAttribute("aria-label",(C?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?l:j+"。滚轮缩放。")),$.querySelector(".hint").textContent=j+"　/　滚轮缩放　/　点击建筑定位"}Y("pan-mode").onclick=()=>Q1(!1),Y("rotate-mode").onclick=()=>Q1(!0),Q1(!1),C1.minPolarAngle=_(25),C1.maxPolarAngle=_(70),C1.screenSpacePanning=!1,C1.enableDamping=!1,C1.rotateSpeed=0.65,C1.zoomSpeed=1.05,C1.zoomToCursor=!0;let G1=new Map([...r.models,...a.models].map((X)=>[X.id,X]));for(let X of N.values()){let j=X.members?.map((l)=>G1.get(l)).filter(Boolean);if(j?.length)X.bounds=[0,1,2].map((l)=>Math.min(...j.map((O1)=>O1.bounds[l]))).concat([3,4,5].map((l)=>Math.max(...j.map((O1)=>O1.bounds[l]))))}for(let X of r.models)if(!N.has(X.id))N.set(X.id,{id:X.id,name:L6,district:"建筑",unlisted:!0});let t=new Intl.Collator("zh-CN",{numeric:!0}),g1=new Set(E.places.map((X)=>X.id)),N2=new Map;for(let X of[...N.values()].filter((j)=>!j.unlisted).sort((j,l)=>t.compare(j.name,l.name))){let j=g1.has(X.id)?"校园地标":X.district||"建筑";if(!N2.has(j)){let l=document.createElement("optgroup");l.label=j,N2.set(j,l)}N2.get(j).append(new Option(X.name,X.id))}if(N2.has("校园地标"))F.append(N2.get("校园地标"));for(let[X,j]of N2)if(X!=="校园地标")F.append(j);let Z2=!1,L2=null,W2=0,X2=0,k2,r2,p2="",Q2=!1,Y2,k1,O2,H2,K,L,b=Y("place-card"),K1=(X,j)=>[39.992-j/111034.48,116.304+X/85403.82];function $1(X){let j=N.get(X),l=G1.get(X);if(l)return[l.origin[0],l.origin[2]];if(j?.bounds)return[(j.bounds[0]+j.bounds[3])/2,(j.bounds[2]+j.bounds[5])/2];if(j?.point)return j.point;let O1=f.anchor(j);return[O1.x,O1.z]}function P1(X){let j=N.get(X);if(!j){b.hidden=!0;return}let l=j.campus==="thu"||(j.district||"").startsWith("清华")?"清华大学":"北京大学",O1=g1.has(j.id)?"校园地标":j.district||"建筑";Y("place-kicker").textContent=O1.includes("清华")||O1.includes("北大")||O1==="校园地标"?O1+" · "+l:l+" · "+O1,Y("place-name").textContent=j.name;let v1=E6(j,R6(j.name,j.aliases)),p1=Y("place-note");p1.textContent=v1,p1.hidden=!v1;let[h1,d2]=K1(...$1(X));b.dataset.coords=h1.toFixed(5)+", "+d2.toFixed(5);let l2=Y("place-copy");l2.lastChild.textContent="复制坐标",l2.title=b.dataset.coords,b.hidden=!1}function d(X){if(F.value=X,F.selectedIndex<0)F.value=""}function c(X){if(X===p2&&b.hidden===!X)return;if(p2=X,d(X),P1(X),X&&!N.get(X)?.unlisted)V2(X)}function f1(){try{let X=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(X)?X.filter((j)=>typeof j==="string"):[]}catch{return[]}}function V2(X){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([X,...f1().filter((j)=>j!==X)].slice(0,5)))}catch{}}Y("place-close").onclick=()=>{c(""),O(),T2(),clearTimeout(r2),r2=setTimeout(D1,100)},Y("place-locate").onclick=()=>{if(p2)m2(p2)},Y("place-sun").onclick=()=>{let X=Y("env-button");if(X.getAttribute("aria-expanded")!=="true")X.click()},Y("place-copy").onclick=async()=>{let X=Y("place-copy"),j=X.lastChild;try{await navigator.clipboard.writeText(b.dataset.coords),j.textContent="已复制"}catch{j.textContent=b.dataset.coords}clearTimeout(X._reset),X._reset=setTimeout(()=>{j.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(b.hidden?0:b.offsetHeight)+"px")}).observe(b);let d1=new _2.Group;e1.add(d1);let q1=b5(T),b2=y5(T.getContext()),A=Z5(e1,[...w.info.trees,...i.info.trees,...J1.extraTrees||[],...J1.streetTrees||[],...J1.avenueTrees||[]],T2,M1.height,J1.forms,()=>R.invalidate(),Y8.tier==="low"?new Set(J1.streetTrees||[]):new Set,J1.hedges||[]),R=G7(e1,T,A,J1,M1.height,T2,()=>{clearTimeout(r2),r2=setTimeout(D1,180)},Y,D),v={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(X)=>H2?.top(X)},f=R7(N,G1,g1,M1,m2,Y("pins"),I,[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")]),u=()=>200/j1.zoom,V1=v5(T,b1,T2),T1=()=>[...Y("map-layers").querySelectorAll("select,input[type=checkbox]")].sort((X,j)=>(X.type==="checkbox")-(j.type==="checkbox")),s=()=>T1().map((X)=>X.type==="checkbox"?X.checked:X.value);function N1(X){T1().forEach((j,l)=>{let O1=X?.[l];if(j.type==="checkbox"){if(typeof O1==="boolean"&&j.checked!==O1)j.checked=O1,j.dispatchEvent(new Event("change",{bubbles:!0}))}else if(typeof O1==="string"&&j.value!==O1)[...j.parentElement.querySelectorAll("[data-value]")].find((v1)=>v1.dataset.value===O1)?.click()})}let S1=!1;async function o1(){if(S1)return;S1=!0,D1(),await W5({store:P,state:{tier:Y8.tier,layers:s(),cut:L2},probe:k,reload:()=>location.reload(),card:()=>h("graphics"),stopped:()=>!n1.lost||!D()||document.hidden}),S1=!1}let n1=O6({watching:()=>D()&&!document.hidden,onLost(){if(delete I.dataset.ready,cancelAnimationFrame(W2),W2=0,V1.stop(),Y8.source!=="override"){let X=Q3.indexOf(Y8.tier);if(X>0)s3(Q3[X-1],"recovery")}h("context")},onRestored(){delete I.dataset.ready,S2.clear(),$2=null,q1.invalidate(),R.invalidate(),T2()},onGiveUp:o1});if(s1)window.__bake={look:(X,j,l)=>y(new _2.Vector3(X,0,j),45,30,l),ready:()=>Q2&&Boolean(I.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:T,scene:e1,camera:j1,controls:C1,env:R,frames:q1,drawScene:(X)=>A1(X),render:()=>E8(),motion:(X)=>{j2=X}};for(let X of["input","change"])$.addEventListener(X,()=>q1.invalidate(),!0);function A1(X){let j=u(),l=j>900,{farDetail:O1}=u2(),v1=l&&(O1===0||j>1500&&O1<2),p1=!v1?1:O1===0&&j>1500?4:2;w.merge(l,p1),i.merge(l,p1),A.coarse(v1),O2?.setWide(l),L?.setWide(l),Y2?.setWide(l),k1?.setWide(l),R.focus(C1.target,j1);let h1=j>=350;if(h1)Y2?.shadowPass(!0),k1?.shadowPass(!0);try{R.renderShadow(q1.damageDraw)}finally{if(h1)Y2?.shadowPass(!1),k1?.shadowPass(!1)}T.render(e1,X)}function c1(){if(Q2&&Z2&&D()&&!W2)X2=performance.now(),W2=requestAnimationFrame(E8)}let F1=0,$2=null,P2=null,A2=0,E2=0,w2=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],F2=new Uint8Array(4096),S2=new Map,B2=0;function t2(){let X=T.getContext();if(!X||T.getRenderTarget()||$2||typeof X.fenceSync!=="function"||X.isContextLost())return;if(G3()){if(!B2)B2=setTimeout(function p1(){if(B2=G3()?setTimeout(p1,1000):0,!B2)c1()},1000);return}if(P2!==X)P2=X,S2.clear();let j=I.getBoundingClientRect(),l=T.getPixelRatio(),O1=[];try{for(let p1 of w2){let h1=p1.getBoundingClientRect();if(!h1.width||h1.bottom<j.top||h1.top>j.bottom||h1.right<j.left||h1.left>j.right)continue;let d2=Math.min(32,Math.max(1,Math.round(h1.width*l))),l2=Math.min(32,Math.max(1,Math.round(h1.height*l))),v2=Math.round((h1.left-j.left+h1.width/2)*l-d2/2),x2=Math.round((j.bottom-h1.bottom+h1.height/2)*l-l2/2),C2=S2.get(p1);if(!C2)C2=X.createBuffer(),S2.set(p1,C2),X.bindBuffer(X.PIXEL_PACK_BUFFER,C2),X.bufferData(X.PIXEL_PACK_BUFFER,F2.byteLength,X.STREAM_READ);else X.bindBuffer(X.PIXEL_PACK_BUFFER,C2);X.readPixels(Math.max(0,v2),Math.max(0,x2),d2,l2,X.RGBA,X.UNSIGNED_BYTE,0),O1.push({surface:p1,buffer:C2,w:d2,h:l2})}}catch{return}finally{X.bindBuffer(X.PIXEL_PACK_BUFFER,null)}if(!O1.length)return;let v1=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);X.flush(),$2={gl:X,sync:v1,jobs:O1,at:performance.now()},setTimeout(y2,40)}function y2(){if(!$2)return;let{gl:X,sync:j,jobs:l,at:O1}=$2,v1=performance.now();if(X.isContextLost()||X!==T.getContext()){$2=null;return}if(X.getSyncParameter(j,X.SYNC_STATUS)!==X.SIGNALED){if(v1-O1>S0)A2=v1+8000,z0(8000);setTimeout(y2,100);return}if((v1<A2||G3())&&v1-E2<500){setTimeout(y2,250);return}X.deleteSync(j),$2=null;let p1=performance.now();try{for(let{surface:h1,buffer:d2,w:l2,h:v2}of l){X.bindBuffer(X.PIXEL_PACK_BUFFER,d2),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,F2,0,l2*v2*4);let x2=0,C2=0,W8=0;for(let w8=0;w8<l2*v2*4;w8+=16){let M8=(F2[w8]*0.299+F2[w8+1]*0.587+F2[w8+2]*0.114)/255;x2+=M8,C2+=M8*M8,W8++}let X8=x2/W8,Q8=Math.sqrt(Math.max(0,C2/W8-X8*X8)),R8=X8<0.64&&(X8>0.1||Q8>0.06);if(window.__orbit)(window.__orbit.chrome??={})[h1.className.split(" ")[0]]={mean:+X8.toFixed(3),sd:+Q8.toFixed(3),dense:R8};if(h1.dataset.backdrop==="dense"!==R8)if(R8)h1.dataset.backdrop="dense";else delete h1.dataset.backdrop}}catch{}finally{X.bindBuffer(X.PIXEL_PACK_BUFFER,null)}if(performance.now()-p1>50)A2=performance.now()+8000,z0(8000)}function T2(){q1.invalidate(),c1()}T2.damage=(X)=>{q1.damage(X),c1()};function E8(){if(W2&&!s1&&D()&&b2.full()){let v2=performance.now()-X2;if(v2>S0)j0(v2);W2=requestAnimationFrame(E8);return}if(W2)j0(performance.now()-X2);if(W2=0,!D())return;if(!n1.canDraw(T.getContext()))return;let X=w.thematic,j=u2(),l=Q2&&!s1&&Y8.tier!=="low"&&X.envPhysical.value&&X.water.value&&X.envIce.value<0.5&&u()<850&&V1.eligible(j1)?1-_2.MathUtils.smoothstep(u(),600,850):0,O1=q1.capture(j1,(v2)=>{M1.set("waterMask",!0),z1.envHeightMask.value=1;try{A1(v2)}finally{M1.set("waterMask",!1),z1.envHeightMask.value=0}},1,j.msaa,l>0?V1.reach(j1):0,!s1&&Y8.tier!=="low"),v1=performance.now();if(E2=v1,clearTimeout(b8),q1.scissored&&!s1)b8=setTimeout(()=>{if(!j2&&!W2&&D()&&q1.fill())c1()},400);if(V1.present(j1,O1,l),O1.drawn)b2.push();if(v.center=C1.target,f.render(j1,H,u(),p2,v),!j2&&v1-F1>280)F1=v1,t2();if(!I.dataset.ready)I.dataset.ready="true",W.textContent="",Q?.(!0),e5();if(v.coordinates){let{x:v2,z:x2}=C1.target,[C2,W8,X8,Q8]=i.info.bounds,R8=v2>=C2&&v2<=X8&&x2>=W8&&x2<=Q8;Y("ground-readout").textContent=(116.304+v2/85403.82).toFixed(5)+"° E　"+(39.992-x2/111034.48).toFixed(5)+"° N"+(R8?"　地形约 "+(M1.height(v2,x2)+M1.info.datum).toFixed(1)+" m":"")}let p1=V(C1.getAzimuthalAngle()),h1=90-V(C1.getPolarAngle()),d2=V(Math.atan2(Math.sin(_(p1)),Math.sin(_(h1))*Math.cos(_(p1))));Y("north").style.transform="rotate("+d2+"deg)";{let v2=Y("angle"),x2=Math.round(h1)+"°";if(v2.value!==x2)v2.value=x2,v2.setAttribute("aria-label","俯角 "+x2),v2.title="俯角 "+x2+"（视线与地面的夹角）"}let l2=C?"":((0.12+0.88*_2.MathUtils.smoothstep(u(),220,1500))*(1-0.67*_2.MathUtils.smoothstep(h1,35,50))).toFixed(2);if(G&&G.style.opacity!==l2)G.style.opacity=l2;I.dataset.azimuth=p1.toFixed(2),I.dataset.pitch=h1.toFixed(2),I.dataset.span=u().toFixed(2)}let j2=!1,s2,Z8=0,b8=0;function Z1(){if(!Q2||!Z2||!D()||k2)return;k2=setTimeout(()=>{if(k2=0,!D())return;j1.updateMatrixWorld();let X=u()/Math.max(1,B.clientHeight),j=(B.clientWidth+B.clientHeight)*X;for(let l of[w,i])l.detail(X,C1.target,j);O2?.detail(X),Y2?.update(j1,B,u(),p2),k1?.update(j1,B,u(),p2),H2?.update(j1,B,u()),A.update(C1.target,u(),{azimuth:C1.getAzimuthalAngle(),pitch:Math.PI/2-C1.getPolarAngle(),aspect:j1.right/j1.top}),K?.update(C1.target,u())},j2?150:85)}function D1(){if(!D())return;let X=new URLSearchParams;if(R.write(X),p2)X.set("place",p2);if(Y8.source==="override")X.set("quality",Y8.tier);X.set("at",[C1.target.x,C1.target.y,C1.target.z].map((l)=>l.toFixed(1)).join(",")),X.set("orbit",[V(C1.getAzimuthalAngle()),90-V(C1.getPolarAngle()),u()].map((l)=>l.toFixed(1)).join(",")),history.replaceState(null,"","#"+X),J?.();let j=Y("pixel-link");if(j.setAttribute("data-camera-link",""),j.href="index.html?pixel=1#"+X,Y("atlas-link").href="pixel.html#"+X,C)$.querySelector("nav [data-resume=orbit]").href="index.html#"+X}function O(){if(L2)L2=null,A.cut(null)}function z(){if(L2&&(p2!==L2.id||u()>320||Math.hypot(C1.target.x-L2.tx,C1.target.z-L2.tz)>45))O();f5(j1,C1,i.info.bounds),c1(),Z1(),clearTimeout(r2),r2=setTimeout(D1,220)}C1.addEventListener("change",z);function y(X,j,l,O1,v1=20){C1.maxPolarAngle=_(90-v1);let p1=_(C?45:j),h1=_(C?30:Z(l,v1,65)),d2=3600;C1.target.copy(X),j1.position.set(X.x+d2*Math.sin(p1)*Math.cos(h1),X.y+d2*Math.sin(h1),X.z+d2*Math.cos(p1)*Math.cos(h1)),j1.zoom=Z(200/O1,C1.minZoom,C1.maxZoom),j1.updateProjectionMatrix(),C1.update(),z()}let n=new _2.Vector2;function _1(){if(!D())return;let{clientWidth:X,clientHeight:j}=B,l=X/j;j1.left=-100*l,j1.right=100*l,j1.top=100,j1.bottom=-100,C1.minZoom=200/Math.max(5700,6000/l),C1.maxZoom=50;let O1=u2(),v1=C?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,O1.maxDpr,Math.sqrt(O1.pixelBudget/(X*j)));I.style.imageRendering=C?"pixelated":"auto";let p1=T.getSize(n);if(T.getPixelRatio()!==v1||p1.x!==X||p1.y!==j)T.setPixelRatio(v1),T.setSize(X,j,!1);q1.invalidate(),j1.updateProjectionMatrix(),z()}C1.addEventListener("start",()=>{if(clearTimeout(s2),j2)return;j2=!0,$.classList.add("manipulating"),H2?.motion(!0),R.motion(!0)}),C1.addEventListener("end",()=>{clearTimeout(s2),s2=setTimeout(()=>{if(j2=!1,$.classList.remove("manipulating"),H2?.motion(!1),R.motion(!1),!D())return;Z1(),c1()},360)});let w1=null,u1=null,K2=null,r1=()=>{return w1??=[...w.info.trees,...i.info.trees,...J1.extraTrees||[],...J1.streetTrees||[],...J1.avenueTrees||[]].map(([,X,j,l])=>{let O1=M1.height(X,j);return[X,j,O1+8.3*l,O1+2.6*l,3.4*l]}),u1??=Y3.flatMap((X)=>X.replaces.map((j)=>G1.get(j)).filter(Boolean).map((j)=>({id:j.id,bounds:j.bounds}))),{boxes:u1,trees:w1}},G2=null,g2=null;function q2(X){if(G2)return G2[X]||null;g2??=n2("data/building-fronts.json").then((j)=>{if(G2=j,K2&&p2===K2.id&&K2.view?.equals(j1.position)&&j1.zoom===K2.zoom)m2(K2.id)},()=>{G2={}});return}function z2(X,j,l){if(!j||H.clientWidth>=H.clientHeight)return{};if(X)return X.roof?{roof:X.roof,over:0,...X.near?{least:X.near}:{}}:{};return l<=V5+1?{roof:0.25,over:0.2}:{}}function m2(X){if(X==="thu/avenue"){h2("avenue");return}let j=N.get(X),l=j?.bounds?j.members.map((M8)=>G1.get(M8)).filter(Boolean):null,O1=G1.get(X)||(l?{bounds:j.bounds}:null);if(!j)return;c(X),K2=null,O();let v1=Y3.find((M8)=>M8.place===X&&M8.at),p1,h1;if(O1)h1=O1.bounds,p1=l?new _2.Vector3((h1[0]+h1[3])/2,h1[1],(h1[2]+h1[5])/2):new _2.Vector3(...O1.origin);else if(v1){let[M8,h8]=v1.at,s8=M1.height(M8,h8),S8=v1.radius;p1=new _2.Vector3(M8,s8+1,h8),h1=[M8-S8*0.7,s8,h8-S8*0.7,M8+S8*0.7,s8+Math.max(3,Math.min(10,S8*0.6)),h8+S8*0.7]}else p1=f.anchor(j),h1=[p1.x-3,p1.y-0.5,p1.z-3,p1.x+3,p1.y+3,p1.z+3];let d2=Math.max(0.95,H.clientWidth/H.clientHeight),l2=Math.hypot(h1[3]-h1[0],h1[5]-h1[2]),v2=h1[4]-h1[1],x2=Math.max(22,1.24*l2/d2,1.2*(l2*0.48+v2*0.85));if(!O1&&!v1)x2=X==="relation/21716245"?320:135;let C2=t0(X)||(l?.length?t0(l[0].id):null);if(C2?.phone&&H.clientWidth<H.clientHeight)C2={...C2,...C2.phone};let W8=!C2&&O1&&!l?q2(X):null,X8=C2?C2.azimuth:W8?W8[2]:O1||v1?0:V(C1.getAzimuthalAngle()),Q8=C2?C2.tilt:O1||v1?V5:Math.min(45,90-V(C1.getPolarAngle())),R8=C2?.look||C2?.front||(W8?W8.slice(0,2):null);if(C2)x2=Math.max(x2,30);if(C2?.extent)x2=C2.extent;let w8=p1;if((O1||v1)&&!C){let M8=[Y2?.surfaces(),k1?.surfaces()].filter(Boolean);K2=M8.length<2||W8===void 0?{id:X}:null;let h8=V6({meshes:M8,...r1()},(h1[0]+h1[3])/2,(h1[2]+h1[5])/2,Math.min(260,Math.max(90,x2*1.6)),new Set([X,...(l||[]).map((r8)=>r8.id)])),s8=!!(C2||W8);if(!s8&&O1)X8=(h1[3]-h1[0]>=h1[5]-h1[2]?[0,180]:[-90,90]).map((c8)=>[c8,b3(h8,h1,c8,Q8,!1)+(c8===0||c8===-90?0:0.04)]).sort((c8,q3)=>c8[1]-q3[1])[0][0];let S8=C2?.tilt<_0,Z3=S8?{azimuth:X8,pitch:Math.max(H5,Q8)}:N6(h8,h1,X8,Z(Q8,_0,I0),{turn:!0,maxPitch:I0,turnLimit:C2?30:s8?45:90,trees:!s8,entrance:R8});if(Math.abs(Z3.azimuth-X8)>20)R8=null;X8=Z3.azimuth,Q8=Z3.pitch;let v8=o8(),O8=W6(h1,X8,Q8,{entrance:R8,aspect:H.clientWidth/H.clientHeight,free:v8.free,shift:(v8.bottom-v8.top)/2/v8.height,extent:C2?.extent||0,least:C2?30:22,low:C2?.low,wall:C2?.wall,...z2(C2,O1&&!l,Q8)});if(window.__orbit)window.__orbit.focus={id:X,azimuth:X8,pitch:Q8,...O8};x2=O8.extent,w8=new _2.Vector3(...O8.target);let T3=C2?.look?C2.front:O8.entrance;v.focusPin=C2?.front?{id:X,pt:new _2.Vector3(T3[0],h1[4]+1.3,T3[1])}:null;let m3=b3(h8,h1,X8,Q8,!0,O8.entrance),V3=S8||m3-b3(h8,h1,X8,Q8,!1,O8.entrance)>0.05;if(V3||C2){let r8=_(X8);L2={id:X,x:O8.entrance[0],z:O8.entrance[1],dx:Math.sin(r8),dz:Math.cos(r8),r:S8?Z(0.45*O8.extent*H.clientWidth/H.clientHeight,4,40):Z(0.3*O8.width,4,14),tx:O8.target[0],tz:O8.target[2],tan:Math.tan(_(Q8)),...S8?{back:6}:V3?{}:{back:-12},length:V3?Z((S8?20:16)/Math.tan(_(Q8)),25,S8?80:60):0},A.cut(L2)}}if(y(w8,X8,Q8,x2,Math.min(_0,Q8)),K2)K2.view=j1.position.clone(),K2.zoom=j1.zoom}let _8=[[50,-700],[-620,-420],[-700,40],[-380,745],[390,745],[640,600],[640,-470],[260,-690],[1496,-2444],[763,-2118],[466,-1361],[466,-656],[900,-60],[2223,37],[2330,-1000],[2250,-2300]],$8=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],A8=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],G8=()=>H.clientWidth<H.clientHeight||H.clientHeight<600;function o8(){let X=H.getBoundingClientRect(),j=0,l=0;for(let O1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let v1=O1.getBoundingClientRect();if(!v1.height||v1.bottom<X.top||v1.top>X.bottom)continue;if((v1.top+v1.bottom)/2-X.top<X.height/2){if(!O1.matches(".location")||G8()&&v1.width>0.35*X.width)j=Math.max(j,v1.bottom-X.top)}else l=Math.max(l,X.bottom-v1.top)}if(!b.hidden){let O1=b.getBoundingClientRect(),v1=parseFloat(getComputedStyle(b).translate.split(" ")[1])||0;if(O1.height&&O1.width>0.5*X.width)l=Math.max(l,X.bottom-(O1.top-v1)+10)}return{height:X.height,top:j,bottom:l,free:Z((X.height-j-l)/X.height,0.45,1)}}function y8(X,{pitch:j,from:l,to:O1,prefer:v1,side:p1,cost:h1,depth:d2=1.06}){let l2=H.clientWidth/H.clientHeight,v2=_(j),x2=null,{height:C2,top:W8,bottom:X8,free:Q8}=o8();for(let Z3=l;Z3<=O1;Z3+=5){let v8=_(Z3),O8=[Math.sin(v8)*Math.cos(v2),Math.sin(v2),Math.cos(v8)*Math.cos(v2)],T3=[Math.cos(v8),-Math.sin(v8)],m3=[O8[1]*-Math.sin(v8),O8[2]*Math.cos(v8)-O8[0]*-Math.sin(v8),-O8[1]*Math.cos(v8)],V3=1/0,r8=-1/0,c8=1/0,q3=-1/0;for(let[A5,C5]of X){let T5=A5*T3[0]+C5*T3[1],q5=A5*m3[0]+C5*m3[2];V3=Math.min(V3,T5),r8=Math.max(r8,T5),c8=Math.min(c8,q5),q3=Math.max(q3,q5)}let P5=Math.max((q3-c8)*d2/Q8,(r8-V3)*p1/l2),E5=P5*(1+h1*Math.abs(Z3-v1));if(!x2||E5<x2.cost)x2={a:Z3,cost:E5,extent:P5,cx:(V3+r8)/2,cy:(c8+q3)/2,xs:T3,up:m3}}let{xs:R8,up:w8,cx:M8}=x2,h8=x2.cy+(W8-X8)/2/C2*x2.extent,s8=R8[0]*w8[2]-R8[1]*w8[0],S8=new _2.Vector3((M8*w8[2]-R8[1]*h8)/s8,0,(R8[0]*h8-M8*w8[0])/s8);y(S8,x2.a,j,x2.extent)}function c2(){if(c(""),G8()){y8(_8,{pitch:59,from:-60,to:50,prefer:0,side:0.96,cost:0.001,depth:1.03});return}y8(_8,{pitch:50,from:-40,to:50,prefer:0,side:1.04,cost:0.002,depth:1.03})}function a1(){let X=new URLSearchParams(location.hash.slice(1)),j=y1[X.get("place")]||X.get("place"),l=I6(location.hash);if(l)s3(l,"override"),Y8.source="override";if(X.get("detail")==="lean"||X.get("detail")==="full")D6(X.get("detail")==="lean");R.restore(X);let O1=X.get("at")?.split(",").map(Number),v1=X.get("orbit")?.split(",").map(Number);if(O1?.length===3&&v1?.length===3&&[...O1,...v1].every(Number.isFinite)&&v1[2]>0){c(N.has(j)?j:""),y(new _2.Vector3(Z(O1[0],i.info.bounds[0],i.info.bounds[2]),Z(O1[1],-10,100),Z(O1[2],i.info.bounds[1],i.info.bounds[3])),v1[0],v1[1],v1[2],Z(v1[1],H5,20));return}if(X.get("view")==="avenue"){h2("avenue");return}if(X.get("view")==="thu"){h2("thu");return}if(X.get("view")==="pku"){h2("pku");return}if(X.get("view")==="all"){c2();return}if(N.has(j)){m2(j);return}c2()}function h2(X){if(c(""),X==="all"){c2();return}if(X==="avenue"){y(new _2.Vector3(575,0,-950),0,64,Math.max(3470,850*H.clientHeight/H.clientWidth));return}if(G8()){let j=H.clientWidth<H.clientHeight;if(X==="thu")y8(A8,{pitch:55,from:-25,to:25,prefer:10,side:j?0.92:1.06,cost:0.002});else y8($8,{pitch:j?60:55,from:-10,to:40,prefer:20,side:j?0.8:1.1,cost:0.002});return}if(X==="thu")y(new _2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*H.clientHeight/H.clientWidth));else y(new _2.Vector3(-130,0,0),38,53,Math.max(1680,2540*H.clientHeight/H.clientWidth))}Y("campus-view").onchange=(X)=>{h2(X.target.value),X.target.value=""},w.onChange(T2),i.onChange(T2),e1.add(w.mesh,i.mesh);let C8=0;function K3(){if(C8++,M?.(C8===2?96:85,C8===2?"正在绘制首帧":"正在组装校园建筑"),C8===2){if(R.invalidate(),Q2=!0,K2&&p2===K2.id&&K2.view?.equals(j1.position)&&j1.zoom===K2.zoom)m2(K2.id)}Z1(),T2()}Y2=Y5(d1,m,T2,K3,h,w.thematic,"art/3d/",D,(X)=>N.get(X)?.name),k1=Y5(d1,I1,T2,K3,h,i.thematic,"art/tsinghua/",D,(X)=>N.get(X)?.name);for(let[X,j]of[[Y2,r],[k1,a]])for(let l of j.models)if(l.outside)X.replace(l.id,!0);if(H2=t7(d1,[{campus:"pku",models:r.models,architecture:Y2},{campus:"thu",models:a.models,architecture:k1}],M1.height,T2,()=>R.recast()),M2.then((X)=>X&&H2.adopt?.(X,()=>Boolean(I.dataset.ready)&&!document.documentElement.classList.contains("launching"))),K=G6(e1,[{campus:"pku",architecture:Y2},{campus:"thu",architecture:k1}],M1.height,T2),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:Y2,thuArchitecture:k1,landmarks:H2,streetLife:K,scene:e1,camera:j1,terrain:M1.height,catalogs:[r,a]};O2=q7(e1,w,T2,M1.height,p,i.thematic);let N8=Q7();L=Y7(e1,i,N8,T2),V7(O2.roads,M1.height,i.info.bounds,i,H7(),T2,()=>R.recast()),Promise.allSettled([p.heavy,N8,A.loaded]).then(a5);let n8,F3=new Promise((X)=>{n8=X});Promise.all([$0,F3]).then(()=>{let X=[Y2,k1].filter((j)=>j.inView(j1)).map((j)=>j.requestAppearance());return Promise.allSettled(X)}).then(s5),M?.(74,"正在组装校园建筑");{let X=new _2.WebGLRenderTarget(1,1);T.setRenderTarget(X),T.compileAsync(e1,j1).catch(()=>{}).finally(()=>X.dispose()),T.setRenderTarget(null)}let L3=Y("zone-legend"),L0=Y("zone-list"),S6=[[w,O2.data.districts],[i,i.info.districts]].flatMap(([X,j])=>j.map((l,O1)=>{let v1=[1,3,5].map((h1)=>parseInt(l.color.slice(h1,h1+2),16)/255);X.thematic.zoneColors.value[O1].set(...v1);let p1=document.createElement("button");return p1.type="button",p1.textContent=l.name,p1.style.setProperty("--zone",l.color),L0.append(p1),p1.setAttribute("aria-pressed","false"),p1.onclick=()=>{L0.querySelectorAll("button").forEach((C2)=>C2.setAttribute("aria-pressed",String(C2===p1))),w.set("activeZone",-1),i.set("activeZone",-1),X.set("activeZone",O1+1),c("");let[h1,d2,l2,v2]=l.bounds,x2=new _2.Vector3((h1+l2)/2,M1.height(...l.center),(d2+v2)/2);y(x2,0,64,Math.max((l2-h1)*H.clientHeight/H.clientWidth,v2-d2)*1.28+35)},{name:l.name,pt:new _2.Vector3(l.center[0],M1.height(...l.center)+2,l.center[1])}}));function M5(){M1.set("activeZone",0),L0.querySelectorAll("button").forEach((X)=>X.setAttribute("aria-pressed","false")),c2()}Y("drive-arrows").onchange=(X)=>{O2.guide.visible=X.target.checked,L.guide.visible=X.target.checked,T2()},Y("zone-all").onclick=M5,Y("districts").onchange=(X)=>{let j=X.target.checked;if(L3.hidden=!j,M1.set("districtView",j),v.zones=j?S6:null,j)M5();E3(),T2()};let B5=new _2.BufferGeometry,U5=[];for(let[X,j]of g.points)U5.push(X,M1.height(X,j)+0.15,j);B5.setAttribute("position",new _2.Float32BufferAttribute(U5,3));let h3=new _2.Points(B5,new _2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));h3.visible=!1,h3.renderOrder=3,e1.add(h3),new ResizeObserver(()=>{S(),_1()}).observe(H),D8(()=>{_1(),Z1(),T2()});function B3(X,j=0){y(C1.target.clone(),V(C1.getAzimuthalAngle())+X,90-V(C1.getPolarAngle())+j,u(),90-V(C1.maxPolarAngle))}function r3(X){j1.zoom=Z(j1.zoom*X,C1.minZoom,C1.maxZoom),j1.updateProjectionMatrix(),C1.update(),z()}F.onchange=()=>{let X=F.value;if(Y("find-place").value)Y("find-place").value="",C3();X?m2(X):c2()},Y("fit").onclick=c2,Y("north").onclick=()=>B3(-V(C1.getAzimuthalAngle())),Y("plus").onclick=()=>r3(1.35),Y("minus").onclick=()=>r3(0.7407407407407407),Y("turn-left").onclick=()=>B3(-45),Y("turn-right").onclick=()=>B3(45);let i8=Y("map-layers"),P3=Y("layers-button"),P0;function u3(X){if(Y0(i8,P3,X),!X)return;let j=N.get(p2),l=Y("place-evidence");if(l.replaceChildren(),!j?.source)return;P0??=fetch("data/appearance-references.json").then((O1)=>{if(!O1.ok)throw Error(O1.status);return O1.json()}).catch(()=>{return P0=null,{}}),P0.then((O1)=>{let v1=O1[j.id];if(!v1||p2!==j.id||i8.hidden||!l.isConnected)return;let p1=document.createElement("p");if(p1.textContent=v1.note+" ",v1.url){let h1=document.createElement("a");h1.href=v1.url,h1.target="_blank",h1.rel="noreferrer",h1.textContent="复核资料",p1.append(h1)}l.querySelector("[data-appearance]")?.remove(),p1.dataset.appearance="",l.append(p1)}),l.append(document.createTextNode(j.name+(j.heightNote?" · "+j.heightNote:"")+"。"+(j.formNote||"")+" "));for(let[O1,v1]of[[j.source,"位置来源"],[j.guide,j.heightNote?"标高依据":"校方导览"],[j.formSource,"立面资料"]]){if(!O1||!/^https?:/.test(O1))continue;let p1=document.createElement("a");p1.href=O1,p1.target="_blank",p1.rel="noreferrer",p1.textContent=v1,l.append(p1," ")}}P3.onclick=()=>u3(P3.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(X)=>{if(!i8.hidden&&!i8.contains(X.target)&&!P3.contains(X.target)&&!(Q0()&&X.target.closest("#orbit-canvas,#pins"))&&!X.target.closest(".zoom,.orientation"))u3(!1)}),P3.addEventListener("keydown",(X)=>{if(X.key==="Escape")u3(!1)}),i8.addEventListener("keydown",(X)=>{if(X.key==="Escape")u3(!1),P3.focus()});function E3(){let X=Number(Y("basemap").value),j=X===0,l=j&&!v.contours;Y("terrain-note").hidden=!v.contours,v.flat=!l,R.physical(l&&!Y("districts").checked&&!i8.querySelector("[data-layer=canopyHeights]").checked&&!i8.querySelector("[data-layer=compareWater]").checked),M1.set("baseline",X),d1.visible=l;let O1=i8.querySelector("[data-layer=roads]").checked;if(O2.roads.visible=j&&O1,L.roads.visible=l&&O1,O2.sports.visible=j,L.sports.visible=l,A.group.visible=l&&Y("trees").checked,Y("trees").disabled=!l,Y("outline-control").hidden=j,Y("baseline-credit").hidden=j,Y("raster-credit").hidden=j,Y("raster-credit").textContent=X===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",X===3)Y("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(X===1)Y("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(X===2)Y("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";T2()}Y("source-photo").addEventListener("click",()=>{let{x:X,z:j}=C1.target,l=Math.max(55,Math.min(650,u()*0.54)),O1=[116.304+(X-l)/85403.82,39.992-(j+l)/111034.48,116.304+(X+l)/85403.82,39.992-(j-l)/111034.48],v1=new URLSearchParams({bbox:O1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});Y("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+v1}),Y("imagery-link").addEventListener("click",()=>{let{x:X,z:j}=C1.target,l=new URL("https://www.arcgis.com/apps/mapviewer/index.html");l.search=new URLSearchParams({basemap:"satellite",center:[116.304+X/85403.82,39.992-j/111034.48].map((O1)=>O1.toFixed(6)).join(","),level:"18"}),Y("imagery-link").href=l.href}),Y("basemap").onchange=E3,Y("outlines").onchange=(X)=>{M1.set("outlines",X.target.checked),T2()},Y("trees").onchange=E3,Y("name-density").onchange=(X)=>{v.density=X.target.value,T2()},Y("history-trees").onchange=(X)=>{h3.visible=X.target.checked,Y("history-legend").hidden=!h3.visible,T2()},Y("coordinates").onchange=(X)=>{v.coordinates=X.target.checked,Y("ground-readout").hidden=!X.target.checked,Y("map-centre").hidden=!X.target.checked,T2()},Y("laser-points").onchange=(X)=>{v.laser=X.target.checked,T2()};for(let X of i8.querySelectorAll("[data-layer]"))X.onchange=()=>{let j=X.dataset.layer;if(M1.set(j,X.checked),j==="roads")O2.roads.visible=X.checked&&Number(Y("basemap").value)===0,L.roads.visible=O2.roads.visible&&!v.contours;if(j==="contours")v.contours=X.checked,Y("height-legend").hidden=!X.checked,E3();if(j==="canopyHeights"||j==="compareWater")E3();if(j==="canopyHeights")Y("canopy-legend").hidden=!X.checked;if(j==="compareWater")Y("water-legend").hidden=!X.checked;T2()};Y("contour-step").onchange=(X)=>{v.interval=Number(X.target.value),M1.set("interval",v.interval),i8.querySelector("[data-layer=contours]").checked=!0,M1.set("contours",!0),v.contours=!0,Y("height-legend").hidden=!1,E3(),T2()};let q8=Y("find-place"),p3=[...F.options].filter((X)=>X.value),G5=new Map(p3.map((X)=>[X.value,X])),j6=(X)=>!!Y3.find((j)=>j.place===X||j.replaces.includes(X)||j.clip?.model===X)||!!N.get(X)?.members?.some((j)=>Y3.some((l)=>l.replaces.includes(j))),z6=q6(p3.map((X)=>N.get(X.value)||{id:X.value,name:X.textContent}),{landmark:j6,featured:(X)=>g1.has(X.id)||!!X.major,locate:(X)=>{let j=G1.get(X.id),l=j?j.origin:f.anchor(X);return j?[l[0],l[2]]:[l.x,l.z]}}),k6=(X,j,l)=>{let O1=!1;for(let v1=0,p1=X.length-1;v1<X.length;p1=v1++){let[h1,d2]=X[v1],[l2,v2]=X[p1];if(d2>l!==v2>l&&j<(l2-h1)*(l-d2)/(v2-d2)+h1)O1=!O1}return O1},D5=(X,j)=>{let l=new _2.Vector3(X,0,j).project(j1);return Math.abs(l.x)<1&&Math.abs(l.y)<1},w6=()=>{let{x:X,z:j}=C1.target;if(D5(-450,150)&&D5(2100,-1100))return{campus:null};return{campus:k6(A8,X,j)?"thu":"pku",at:[X,j]}},I5={thu:"清华",pku:"北大"},A3=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),H8=Y("place-matches"),E0=new Map(p3.map((X)=>[X,X.parentElement])),a3=!1;function _5(X){if(!X)return;if(q8.value="",H8.hidden=!0,C3(),m2(X.value),q8.blur(),H8.contains(document.activeElement))H.focus({preventScroll:!0})}function C3(){let X=q8.value.trim().toLowerCase(),j=w6(),l=X?z6(X,j).map((v1)=>G5.get(v1.id)):p3,O1=X?[]:f1().map((v1)=>G5.get(v1)).filter(Boolean);if(!H8.hidden)H8.hidden=!X&&!O1.length;if((X||O1.length)&&document.activeElement===q8){H8.replaceChildren();let v1=new Map;if(!X)v1.set("最近",O1);for(let p1 of X?l.slice(0,8):[]){let h1=N.get(p1.value)?.campus==="thu"?"thu":"pku",d2=E0.get(p1).label,l2=h1===j.campus||d2.includes(I5[h1])?d2:d2+" · "+I5[h1];if(!v1.has(l2))v1.set(l2,[]);v1.get(l2).push(p1)}for(let[p1,h1]of v1){let d2=document.createElement("div");d2.className="match-section",d2.setAttribute("role","presentation"),d2.textContent=p1,H8.append(d2);for(let l2 of h1){let v2=document.createElement("button");v2.type="button";let x2=document.createElement("i"),C2=document.createElement("span"),W8=document.createElement("b");x2.className="match-glyph",x2.setAttribute("aria-hidden","true"),x2.innerHTML=x5(l2.textContent,E0.get(l2).label);let X8=N.get(l2.value),Q8=P6(X8||{name:""})?.name;W8.textContent=l2.textContent+(Q8&&!X8.name.includes(Q8)?" · "+Q8:""),C2.append(W8),v2.append(x2,C2),v2.title=W8.textContent,v2.setAttribute("aria-label",W8.textContent+"，"+p1),v2.onclick=()=>_5(l2),H8.append(v2)}}if(X&&!l.length){let p1=document.createElement("p");p1.textContent="没有匹配的地点",H8.append(p1)}if(!A3.matches){let p1=q8.closest(".location");H8.style.top=p1.offsetTop+p1.offsetHeight+8+"px",H8.style.left=p1.offsetLeft+"px",H8.style.width=Math.max(p1.offsetWidth,340)+"px"}H8.hidden=!1}if(!A3.matches||a3){if(X||a3){for(let v1 of N2.values())v1.replaceChildren();for(let v1 of A3.matches?p3:l)E0.get(v1).append(v1)}a3=!!X&&!A3.matches,F.options[0].textContent=X&&!l.length?"没有匹配的地点":"浏览校园",d(a3?"":p2)}return l[0]}function O5(){if(A3.matches&&document.activeElement===q8)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",O5),q8.onfocus=()=>{O5(),C3()},q8.oninput=C3,q8.onkeydown=(X)=>{if(X.isComposing)return;if(X.key==="Enter")_5(C3()),X.preventDefault();if(X.key==="ArrowDown"&&!H8.hidden)X.preventDefault(),H8.querySelector("button")?.focus();if(X.key==="Escape")H8.hidden=!0,q8.blur()};let F5=(X)=>{if(!H8.contains(X.relatedTarget)&&X.relatedTarget!==q8)H8.hidden=!0};q8.addEventListener("focusout",F5),H8.addEventListener("focusout",F5),H8.onkeydown=(X)=>{if(X.key==="Escape"){q8.focus(),H8.hidden=!0;return}if(X.key==="ArrowDown"||X.key==="ArrowUp"){X.preventDefault();let j=[...H8.querySelectorAll("button")],l=j.indexOf(X.target);(X.key==="ArrowDown"?j[l+1]:j[l-1]||q8)?.focus()}},A3.addEventListener("change",()=>{H8.hidden=!0,C3()});let H3=null;I.addEventListener("pointerdown",(X)=>{H3=X.isPrimary&&X.button===0&&!X.shiftKey?[X.clientX,X.clientY]:null}),I.addEventListener("pointercancel",()=>H3=null),I.addEventListener("pointermove",(X)=>{if(H3&&Math.hypot(H3[0]-X.clientX,H3[1]-X.clientY)>4)H3=null});function L5(X,j){if(!Q2||!d1.visible)return;let l=I.getBoundingClientRect();q.set((X-l.left)/l.width*2-1,1-(j-l.top)/l.height*2),U.setFromCamera(q,j1);let O1=[Y2.pick(U),k1.pick(U),H2.pick(U)].filter(Boolean).sort((v1,p1)=>v1.distance-p1.distance)[0];if(O1)m2(O1.id)}I.addEventListener("pointerup",(X)=>{if(H3)L5(X.clientX,X.clientY);H3=null});let v6=z5(I,{read:()=>({x:C1.target.x,z:C1.target.z,heading:V(C1.getAzimuthalAngle()),pitch:90-V(C1.getPolarAngle()),span:u()}),apply:(X)=>y(new _2.Vector3(X.x,C1.target.y,X.z),X.heading,X.pitch,X.span),limits:()=>({min:200/C1.maxZoom,max:200/C1.minZoom}),fixed:()=>C,start:()=>C1.dispatchEvent({type:"start"}),end:()=>C1.dispatchEvent({type:"end"}),pick:L5});if(window.addEventListener("keydown",(X)=>{if(!D()||X.target.closest?.("select,input,a,button")||X.ctrlKey||X.metaKey)return;switch(X.key){case"ArrowLeft":B3(-10);break;case"ArrowRight":B3(10);break;case"ArrowUp":B3(0,5);break;case"ArrowDown":B3(0,-5);break;case"+":case"=":r3(1.25);break;case"-":r3(0.8);break;case"Home":c2();break;default:return}X.preventDefault()}),I.addEventListener("webglcontextlost",(X)=>{X.preventDefault(),n1.lose()}),I.addEventListener("webglcontextrestored",()=>n1.restore()),document.addEventListener("visibilitychange",()=>{if(document.hidden)n1.sleep();else n1.wake()}),J2)N1(J2.layers);return{resume(X){n1.wake();let j=new URLSearchParams(location.search).get("pixel")==="1",l=j&&new URLSearchParams(location.search).get("panel")==="weather"&&(!Z2||X);C=j,C1.enableRotate=!C,$.classList.toggle("fixed-projection",C),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",C);for(let p1 of $.querySelectorAll("nav a"))if(p1.dataset.resume===(C?"pixel":"orbit"))p1.setAttribute("aria-current","page");else p1.removeAttribute("aria-current");if(C)Q1(!1);else Q1(Y("rotate-mode").getAttribute("aria-pressed")==="true");if(Y("north").disabled=C,C)document.title="云上校园 · 等距模式";clearTimeout(Z8),R.resume(),S(),_1();let v1=!Z2;if(v1)y(new _2.Vector3,40,34,320),Z2=!0,X=!0;if(X)a1();if(v1&&J2?.cut?.id===p2)L2=J2.cut,A.cut(L2);if(n8(),l&&Y("env-panel").hidden)Y("env-button").click();D1(),Z1(),T2()},suspend(){if(v6.cancel(),R.suspend(),clearTimeout(Z8),Z8=setTimeout(()=>q1.release(),1e4),V1.release(),clearTimeout(s2),j2=!1,$.classList.remove("manipulating"),H2?.motion(!1),R.motion(!1),clearTimeout(r2),clearTimeout(k2),k2=0,cancelAnimationFrame(W2),W2=0,u3(!1),Y("env-button").getAttribute("aria-expanded")==="true")Y("env-button").click()},flush:D1}}export{oJ as mountOrbit};
