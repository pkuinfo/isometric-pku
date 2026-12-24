import{a as Q3,b as S5,c as M6,d as B6,e as U6,f as G6,g as D6,h as I6,i as _6,j as O6}from"./app-2qn521mt.js";import{oa as U0,pa as j8,qa as n2,ra as N6,sa as W6,ta as K5}from"./app-tf6e3xkm.js";import{Aa as w0,ua as k0,va as K7,wa as d3,xa as F3,za as O3}from"./app-z8pzm6j6.js";import{Oa as X0,Pa as Y3,Qa as Z8,Ra as f2,Sa as K6,Ta as i3,Ua as O8,Va as H6,Wa as V6,Ya as Q0}from"./app-8j0tbs56.js";import{tc as V1}from"./app-7sfhqjbv.js";function L5($,J){let Q=J.info.offsets[$.id]??J.height($.origin[0],$.origin[2]),[M,D,Y,N,K,G]=$.bounds;if((N-M)*(G-Y)<30&&K-D<8){let O=[0,0.5,1].flatMap((Z)=>[0,0.5,1].map((I)=>J.height(M+(N-M)*Z,Y+(G-Y)*I))),L=D+Q-Math.max(...O);if(L>0.15)Q-=L}return Q}function P5($,J,Q,M,D){let Y=Q.heading*Math.PI/180,N=Q.span/D,K=($-M/2)*N,G=(J-D/2)*N/Math.sin(Q.pitch*Math.PI/180);return[K*Math.cos(Y)+G*Math.sin(Y),G*Math.cos(Y)-K*Math.sin(Y)]}function E5([$,J]){let Q=J.x-$.x,M=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(Q,M)),angle:Math.atan2(M,Q)}}function C6($,J,Q){if(Q)return"transform";let[M,D]=J.map((K,G)=>({x:K.x-$[G].x,y:K.y-$[G].y})),Y=Math.hypot(M.x+D.x,M.y+D.y)/2,N=Math.hypot(M.x-D.x,M.y-D.y)/2;if(Y>=5&&Y>N*1.4&&M.x*D.x+M.y*D.y>0)return"orbit";if(N>=5)return"transform";return null}function T6($,J,Q,M,D,Y,N,K){let G={...$},O=J[0],L=Q[0];if(Q.length===2){if(O=E5(J),L=E5(Q),M==="orbit")return G.heading-=(L.x-O.x)*0.3,G.pitch=Math.max(20,Math.min(65,$.pitch-(L.y-O.y)*0.22)),G;G.span=Math.min(K.max,Math.max(K.min,$.span*O.distance/L.distance));let W=L.angle-O.angle;if(!D)G.heading+=Math.atan2(Math.sin(W),Math.cos(W))*180/Math.PI}let Z=P5(O.x,O.y,$,Y,N),I=P5(L.x,L.y,G,Y,N);return G.x+=Z[0]-I[0],G.z+=Z[1]-I[1],G}function A5($,{read:J,apply:Q,limits:M,fixed:D,start:Y,end:N,pick:K}){let G=new Map,O=[],L=[],Z=null,I=null,W=0,B=()=>Array.from(G.values());function S(){if(cancelAnimationFrame(W),W=0,!G.size||G.size>2)return;let P=B();if(P.every((z,y)=>z.x===O[y].x&&z.y===O[y].y))return;if(P.length===2){let z=C6(L,P,D());if(z)Z=z,L=P;if(!Z)return}if(P.length===1&&I)return;Q(T6(J(),O,P,Z,D(),$.clientWidth,$.clientHeight,M())),O=P}function A(){O=B(),L=O,Z=null}function E(P){let z=$.getBoundingClientRect();return{x:P.clientX-z.left,y:P.clientY-z.top}}function V(P){if(P.pointerType!=="touch")return;P.stopImmediatePropagation(),S();let z=E(P);if(I=G.size===0?z:null,!G.size)Y();G.set(P.pointerId,z),$.setPointerCapture(P.pointerId),A()}function U(P){if(!G.has(P.pointerId))return;P.stopImmediatePropagation();let z=E(P);if(I&&Math.hypot(I.x-z.x,I.y-z.y)>4)I=null;if(G.set(P.pointerId,z),!W)W=requestAnimationFrame(S)}function q(P){if(!G.has(P.pointerId))return;if(P.stopImmediatePropagation(),P.type==="pointerup")U(P);else I=null;if(S(),G.delete(P.pointerId),A(),!G.size){if(N(),I)K(P.clientX,P.clientY)}I=null}function T(){cancelAnimationFrame(W),W=0,I=null;let P=[...G.keys()];G.clear(),A();for(let z of P)if($.hasPointerCapture(z))$.releasePointerCapture(z);if(P.length)N()}for(let[P,z]of Object.entries({pointerdown:V,pointermove:U,pointerup:q,pointercancel:q,lostpointercapture:q}))$.addEventListener(P,z,!0);return window.addEventListener("blur",T),{cancel:T}}import*as e2 from"three";var D3=[-2700,-4200,4400,2400];import*as m2 from"three";var w1={envSun:{value:new m2.Vector3(0,1,0)},envBeam:{value:new m2.Vector3(1,1,1)},envSky:{value:new m2.Vector3(0.7,0.7,0.7)},envGround:{value:new m2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new m2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLandMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new m2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new m2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new m2.Vector4},envPhenology:{value:new m2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new m2.Vector3},envGlow:{value:new m2.Vector3},envFocus:{value:new m2.Vector3},envEye:{value:new m2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new m2.Matrix4},envNearInfo:{value:new m2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new m2.Matrix4},envTopInfo:{value:new m2.Vector4(640,200,0,0)},envHeightMask:{value:0}},R6=[0.085,0.16,0.33],S6=[0.05,0.06,0.07];function L0($,J){let Q=Math.max($,-3),M=1/(Math.sin(Q*Math.PI/180)+0.15*Math.pow(Q+3.885,-1.253));return R6.map((D,Y)=>Math.exp(-(D+S6[Y]*(1+4*J))*M))}var C5=($,J,Q)=>{return $=Math.min(1,Math.max(0,($-J)/(Q-J))),$*$*(3-2*$)},P0=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function E0({alt:$,cloud:J,rain:Q,snow:M,haze:D,day:Y,twilight:N,daylight:K}){let G=(p,k)=>Math.exp(-(((Y-p)/k)**2)),O=G(205,60),L=G(15,50)+G(365,50),Z=0.08+0.1*O-0.03*L+0.6*D+0.15*Q,I=L0(60,Z),W=L0(Math.max($,-1),Z).map((p,k)=>(p/I[k])**0.6),B=L0(Math.max($,6),Z).map((p,k)=>(p/I[k])**0.6),S=P0(B),A=[1.42,0.88,0.47],E=1-C5($,-1,7),V=B.map((p,k)=>p/S*(1-E)+A[k]*E),U=C5($,-1,0.6),q=Math.max(P0(W),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),T=0.92+0.06*K,P=V.map((p)=>T*p*q*U*(1-J*0.94)),z=J*N*(0.19+0.08*K-0.03*Q+0.1*M),y=(0.72-0.14*K*(1-J))*(1-J)+J,x=[(0.46+0.1*N+0.3*K)*y+z,(0.55+0.09*N+0.255*K)*y+z*0.97,(0.69+0.03*N+0.22*K)*y+z*0.9],o=P0(x),U1=Math.min(1,Z*0.9+D*0.6);x=x.map((p,k)=>p*(1-U1)+o*[1.03,1,0.96][k]*U1);let H1=x.map((p,k)=>p*[0.7,0.66,0.56][k]+P[k]*0.16*[1,0.96,0.88][k]);return{beam:P,sky:x,ground:H1}}function T5($,J,Q){let M=null,D=0,Y=new m2.OrthographicCamera;Y.layers.set(2);let N=new m2.Color(16777215);return{render(K,G,O,L){if(D!==O)M?.dispose(),M=new m2.WebGLRenderTarget(O,O,{minFilter:m2.NearestFilter,magFilter:m2.NearestFilter,generateMipmaps:!1}),D=O;let Z=new m2.Box3().setFromPoints(G),I=Z.getCenter(new m2.Vector3);Y.position.set(I.x,Z.max.y+10,I.z),Y.up.set(0,0,-1),Y.lookAt(I.x,Z.min.y,I.z),Y.updateMatrixWorld();let W=Math.max(Z.max.x-Z.min.x,Z.max.z-Z.min.z);Object.assign(Y,{left:-W/2,right:W/2,top:W/2,bottom:-W/2,near:1,far:Z.max.y-Z.min.y+20}),Y.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),J.envTopInfo.value.set(W,Y.far-Y.near,0,0);let{background:B,overrideMaterial:S}=K,A=$.getRenderTarget();K.background=N,K.overrideMaterial=Q;let E=(V)=>{$.setRenderTarget(V),$.render(K,Y)};if(L)L(M,E);else E(M);$.setRenderTarget(A),K.overrideMaterial=S,K.background=B,J.envTop.value=M.texture},dispose(){M?.dispose(),J.envTop.value=null}}}var Q8=`
#include <packing>
uniform sampler2D envShadow,envLampMap,envCityMap,envLandMap,envTop;
// City map (4 m texels close up): cubic B-spline in four bilinear taps. Read bilinearly, its road,
// campus and land masks drew 45° chamfered stair steps one texel wide wherever a mask edge runs
// across the grid (燕东园 at 60 m and 315 m, r60); the B-spline gives smooth, round contours.
// Mip selection keeps the plain derivatives of uv, so far views read the same.
vec3 citySample(vec3 p){
  vec2 uv=(p.xz-vec2(${Q3[0]}.0,${Q3[1]}.0))/vec2(${Q3[2]-Q3[0]}.0,${Q3[3]-Q3[1]}.0);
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
  vec2 span=vec2(${D3[2]-D3[0]}.0,${D3[3]-D3[1]}.0);
  vec2 uv=(p.xz-vec2(${D3[0]}.0,${D3[1]}.0))/span;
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
`;var j6=40;function q5($,J,Q){let M=new e2.Scene,D=new e2.Camera,Y=new e2.Frustum,N=new e2.Matrix4,K=J.map(([U,q])=>new e2.Box3(new e2.Vector3(U,-12,q),new e2.Vector3(U+64,20,q+64))),G=matchMedia("(prefers-reduced-motion: reduce)"),O={...w1,frame:{value:null},crop:{value:new e2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new e2.Matrix4},upUV:{value:new e2.Vector2},ceiling:{value:1},texel:{value:new e2.Vector2(1,1)}},L=new e2.Vector4,Z=new e2.ShaderMaterial({uniforms:O,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),I=new e2.Mesh(new e2.PlaneGeometry(2,2),Z);I.frustumCulled=!1,M.add(I);let W,B;function S(){clearTimeout(W),cancelAnimationFrame(B)}function A(){if(document.hidden||!O.frame.value)return;if(O.seconds.value=performance.now()/1000,$.render(M,D),O.waves.value>0&&!G.matches)W=setTimeout(()=>{B=requestAnimationFrame(A)},40)}function E(U){return U.updateMatrixWorld(),Y.setFromProjectionMatrix(N.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse)),K.some((q)=>Y.intersectsBox(q))}function V(){if(S(),!document.hidden)Q()}return G.addEventListener("change",V),document.addEventListener("visibilitychange",V),{reach(U){return U.updateMatrixWorld(),L.set(0,1,0,0).applyMatrix4(U.matrixWorldInverse),2*j6*Math.abs(L.y)},eligible(U){return!G.matches&&!document.hidden&&E(U)},present(U,q,T){S(),O.frame.value=q.texture,O.crop.value.copy(q.crop),O.ceiling.value=q.ceiling??1;let P=q.texture.image;if(P?.width)O.texel.value.set(1/P.width,1/P.height);O.waves.value=T,O.toWorld.value.multiplyMatrices(U.matrixWorld,U.projectionMatrixInverse),L.set(0,1,0,0).applyMatrix4(U.matrixWorldInverse).applyMatrix4(U.projectionMatrix),O.upUV.value.set(L.x*0.5,L.y*0.5),A()},stop:S,release(){S(),O.frame.value=null}}}var v8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",z6={gate:v8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:v8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:v8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:v8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:v8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:v8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:v8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:v8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:v8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:v8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:v8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:v8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:v8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},k6=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function w6($="",J=""){for(let Q of[$,J])for(let[M,D]of k6)if(D.test(Q))return M;return"pin"}function R5($,J){return z6[w6($,J)]}function j5($,J,Q){let[M,D,Y,N]=S5.bounds,K=360,G=J.getAzimuthalAngle(),O=J.getPolarAngle(),L=Math.sin(G),Z=Math.cos(G),I=Math.max(0.1,Math.cos(O)),W=Math.sin(O)/I,B=($.right-$.left)/($.top-$.bottom),S=B*Math.abs(Z)+Math.abs(L)/I,A=B*Math.abs(L)+Math.abs(Z)/I,E=Math.min((Y-M-720)/S,(N-D-720)/A),V=Math.min(($.top-$.bottom)/$.zoom,E),U=J.target,q=(p,k,v)=>Math.max(k,Math.min(v,p));U.y=q(U.y,-10,100);let T=V*S/2,P=V*A/2,z=U.y*W*L,y=U.y*W*Z;U.x=q(U.x,Math.max(Q[0],M+360+T+z),Math.min(Q[2],Y-360-T+z)),U.z=q(U.z,Math.max(Q[1],D+360+P+y),Math.min(Q[3],N-360-P+y));let x=V*0.65*W+500,o=Math.max(3600,x+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(o).add(U);let U1=($.top-$.bottom)/V,H1=o+x+400;if(Math.abs($.zoom-U1)>0.0000000001||Math.abs($.far-H1)>0.001)$.zoom=U1,$.far=H1,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as A8 from"three";function z5($){let J=new A8.OrthographicCamera,Q=new A8.Matrix4,M=new A8.Matrix4,D=new A8.Vector2,Y=new A8.Vector4,N={texture:null,crop:Y,drawn:!1,ceiling:1},K=new Map,G=null,O="",L=!1,Z=!1,I=!1,W=[0,0,0,0],B=[],S=new A8.Vector3;function A(V,U){let q=1/0,T=1/0,P=-1/0,z=-1/0;for(let y of B)for(let x=0;x<8;x++){S.set(x&1?y.max.x:y.min.x,x&2?y.max.y:y.min.y,x&4?y.max.z:y.min.z).applyMatrix4(M);let o=(S.x+1)/2*V,U1=(S.y+1)/2*U;q=Math.min(q,o),T=Math.min(T,U1),P=Math.max(P,o),z=Math.max(z,U1)}return q=Math.max(W[0],Math.floor(q)-2),T=Math.max(W[1],Math.floor(T)-2),P=Math.min(W[2],Math.ceil(P)+2),z=Math.min(W[3],Math.ceil(z)+2),P>q&&z>T?[q,T,P-q,z-T]:null}function E(V){Q.copy(M).multiply(V.matrixWorld).multiply(V.projectionMatrixInverse);let U=Q.elements;Y.set(U[0],U[5],(1+U[12]-U[0])/2,(1+U[13]-U[5])/2)}return{get damageDraw(){return Boolean(N.damageDraw)},invalidate(){L=!1,B.length=0},damage(V){if(!L)return;for(let U of V)B.push(U.clone())},get scissored(){return L&&I},fill(){if(!L||!I)return!1;return L=!1,Z=!1,!0},release(){for(let V of K.values())V.dispose();K.clear(),G=null,O="",N.texture=null,L=!1},capture(V,U,q=1,T=4,P=0,z=!1){if(V.updateMatrixWorld(),$.getDrawingBufferSize(D),q<1)D.set(Math.max(1,Math.round(D.x*q)),Math.max(1,Math.round(D.y*q)));T=Math.min(T,$.capabilities.maxSamples);let y=q+"/"+T;if(y!==O)O=y,L=!1,G=K.get(O)||null;N.drawn=!1;let x=0.87,o=Math.ceil(D.y*(1/x-1)/2),U1=P||z?Math.ceil(D.y*0.75):0,H1=(V.top-V.bottom)/V.zoom/D.y,p=P?Math.min(o+U1,Math.max(o,Math.ceil(P/H1))):0,k=D.x+2*Math.ceil(D.x*(1/x-1)/2),v=D.y+2*o+U1;if(!G){G=new A8.WebGLRenderTarget(k,v,{minFilter:A8.LinearFilter,magFilter:A8.LinearFilter,generateMipmaps:!1,samples:T}),K.set(O,G);for(let[u,K1]of K)if(K.size>2&&K1!==G)K1.dispose(),K.delete(u)}else if(G.width!==k||G.height!==v)G.setSize(k,v),L=!1;if(L)E(V);if(L)Y.z=Math.round(Y.z*k)/k,Y.w=Math.round(Y.w*v)/v;let X1=Y.z*k,i=Y.w*v,_1=X1+Y.x*k,D1=Math.min(v,i+Y.y*v+p),Z1=16,j1=!L||J.quaternion.angleTo(V.quaternion)>0.000001||Math.abs(Y.x*k/D.x-1)>0.00001||Math.abs(Y.y*v/D.y-1)>0.00001;if(j1||X1<W[0]+(P&&W[0]>0?Z1:0)-0.001||i<W[1]-0.001||_1>W[2]-(P&&W[2]<k?Z1:0)+0.001||D1>W[3]+0.001||i+Y.y*v>W[3]+0.001){J.copy(V),J.left*=k/D.x,J.right*=k/D.x;let u=V.top+V.bottom+U1*(V.top-V.bottom)/D.y/V.zoom,K1=(V.top-V.bottom)*(D.y+2*o+U1)/D.y/2;J.top=u/2+K1,J.bottom=u/2-K1,J.updateProjectionMatrix(),J.updateMatrixWorld(),M.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let z1=(k-D.x)/2,k1=Z&&j1;I=k1;let E1=P?Math.min(v,2*o+D.y+p):v-U1;if(k1)W.splice(0,4,Math.max(0,z1-(P?Z1:0)),o,Math.min(k,z1+D.x+(P?Z1:0)),P?E1:o+D.y);else W.splice(0,4,0,0,k,E1);let N2=$.getRenderTarget();G.scissor.set(W[0],W[1],W[2]-W[0],W[3]-W[1]),G.scissorTest=k1,$.setRenderTarget(G);try{U(J)}finally{G.scissorTest=!1,G.scissor.set(0,0,k,v),$.setRenderTarget(N2)}L=!0,N.drawn=!0,B.length=0,E(V),Z=!0}else if(B.length){let u=A(k,v);if(B.length=0,u){let K1=$.getRenderTarget();G.scissor.set(...u),G.scissorTest=!0,$.setRenderTarget(G),N.damageDraw=!0;try{U(J)}finally{N.damageDraw=!1,G.scissorTest=!1,G.scissor.set(0,0,k,v),$.setRenderTarget(K1)}N.drawn=!0}Z=!1}else Z=!1;return N.texture=G.texture,N.ceiling=W[3]/v,N}}}function k5($,J=1){let Q=[];return{push(){if(typeof $.fenceSync!=="function"||$.isContextLost())return;let M=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);if(M)Q.push({sync:M,at:performance.now()}),$.flush()},full(){if($.isContextLost())Q.length=0;while(Q.length){let{sync:M,at:D}=Q[0];if($.getSyncParameter(M,$.SYNC_STATUS)!==$.SIGNALED&&performance.now()-D<5000)break;$.deleteSync(M),Q.shift()}return Q.length>J}}}import*as x2 from"three";import*as y5 from"three";var w5={"art/3d/campus-first.bin.gz":{revision:"fda55b3ee654c899",scale:0.06,sha:"db1303053fd512be",source:"art/3d/catalog.json",triangles:29545},"art/3d/geography-first.webp":{revision:"07bd14759bd7e4b4",sha:"542c60bfadc7cb0a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"8612b568710a4b24",sha:"0dd21f9a2eaaec27",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"85965cd9deb3eecf",sha:"381e8d171cccb149",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"edfa7e68cc0e92b7",sha:"d9a711e10e07da7f",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"0e355544d0266bf1",sha:"3848968e363a1bb8",source:"art/tsinghua/terrain.dat"}};var T0=250,a3=0,x5=0,A0=0,v5=-1/0,m3=new Set;function g5(){v5=performance.now()}function f5(){let $=performance.now();for(let J of m3)if($-J.seen>2000)m3.delete(J);return m3.size>0}function q0($){if($>250)a3=3,x5=performance.now()+Math.min(30000,Math.max(2000,3*$));else a3=Math.max(0,a3-1)}function R0($){A0=Math.max(A0,performance.now()+$)}var C0=0;try{new PerformanceObserver(($)=>{for(let J of $.getEntries())if(J.duration>=500)C0=Math.max(C0,J.startTime+J.duration+Math.min(20000,4*J.duration))}).observe({type:"longtask"})}catch{}function I3(){let $=performance.now();return a3>0&&$<x5||$<A0||$<C0}function R3($,J,Q){if(v6($,J,Q)>=Q)return m3.delete($),Q;return $.seen=performance.now(),m3.add($),$.progress}function v6($,J,Q){if($.last===void 0)return $.first=J,$.last=J,$.elapsed=0,$.progress=I3()?Q:0;let M=J-$.last;if(M>250||$.first<=v5)return Q;return $.elapsed=($.elapsed||0)+Math.min(50,Math.max(0,M)),$.last=J,$.progress=Math.max($.elapsed,Math.max(0,J-$.first)*Q/Math.max(1000,Q))}function P8($,J){let Q=globalThis.campusEarly,M=Q?.get($);if(M)return Q.delete($),M;return fetch($,J)}function S0($){let J=w5[$]?.revision;return J?$+"?v="+J:$}function S3($){let J=S0($);return globalThis.campusEarly?.has(J)?J:null}function t3(){let $;return{promise:new Promise((Q)=>{$=Q}),open:$}}var h5=t3(),u5=t3(),p5=t3(),e3=h5.promise,g8=u5.promise,g6=p5.promise;function m5(){u5.open()}var _3=g8.then(()=>t8()),c5=t3(),j3=c5.promise.then(()=>t8());function d5(){c5.open()}function l5(){h5.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function o5(){p5.open()}var t8=()=>g6.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)})),b5=Promise.resolve();function N3($){let J=b5.then(()=>new Promise((Q)=>{if(!f5()||document.hidden){setTimeout(Q,0);return}g5(),requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(Q,0)))})).then($);return b5=J.catch(()=>{}),J}async function f6($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let Q=URL.createObjectURL($);try{let M=new Image;return M.src=Q,await M.decode(),M}finally{URL.revokeObjectURL(Q)}}async function G8($,{priority:J,cache:Q,flipY:M=!1}={}){let D={...J&&{priority:J},...Q&&{cache:Q}},Y=await(J||Q?fetch($,D):P8($));if(!Y.ok)throw Error($+" "+Y.status);let N=await f6(await Y.blob(),M),K=new y5.Texture(N);return K.flipY=M&&!(globalThis.ImageBitmap&&N instanceof ImageBitmap),K.needsUpdate=!0,K}import*as C8 from"three";function c3($,J,Q,M){let D=Q.reduce((B,S)=>B+S.position.length/3,0),Y=Object.fromEntries(Object.entries(M).map(([B,S])=>[B,new Float32Array(D*S)])),N=Object.fromEntries(Object.entries(Y).map(([B,S])=>[B,new C8.BufferAttribute(S,M[B])])),K=()=>{let B=new C8.BufferGeometry;for(let[S,A]of Object.entries(N))B.setAttribute(S,A);return B},G=[],O=Y.position,L=new C8.Vector3,Z=0;for(let B of Q){let S=B.position.length/3;for(let[U,q]of Object.entries(Y))q.set(B[U],Z*M[U]);let A=K();A.setDrawRange(Z,S);let E=A.boundingBox=new C8.Box3;for(let U=Z;U<Z+S;U++)E.expandByPoint(L.fromArray(O,U*3));A.boundingSphere=E.getBoundingSphere(new C8.Sphere);let V=new C8.Mesh(A,J);$.add(V),G.push(V),Z+=S}let I=K();I.boundingBox=G.reduce((B,S)=>B.union(S.geometry.boundingBox),new C8.Box3),I.boundingSphere=I.boundingBox.getBoundingSphere(new C8.Sphere);let W=new C8.Mesh(I,J);return W.visible=!1,$.add(W),{setWide(B){if(W.visible===B)return;W.visible=B;for(let S of G)S.visible=!B}}}var j0=null;function n5($){j0=$}function e8($,J){if(!j0){J();return}let Q=!1,M=()=>{if(!Q)Q=!0,J()};j0($).then(M,M)}var $3=-1,$0=-0.5,i5=2.5;import*as f8 from"three";var J0=0.215,Z0=0.27,J3=0.4,z0=0.28,b6={concrete:0,asphalt:1};function s5({roads:$,kerbs:J,beds:Q,frames:M,aprons:D},Y,N){let K=[],G=[],O=[],L=[],Z=([E,V],U)=>[E,Y(E,V)+U,V];function I(E,V,U,q,T,P=[0,1,0],z=[[0,0],[0,0],[0,0],[0,0]]){let y=[E,V,U,q];for(let x of[0,1,2,0,2,3])K.push(...y[x]),G.push(...P),O.push(...z[x],z.half||0),L.push(T)}function W(E,V){let U=E[Math.max(0,V-1)],q=E[Math.min(E.length-1,V+1)],T=Math.hypot(q[0]-U[0],q[1]-U[1])||1;return[-(q[1]-U[1])/T,(q[0]-U[0])/T]}let B=(E,V,U)=>[E[0]+V[0]*U,E[1]+V[1]*U];for(let E of $){let V=E.from;for(let U=1;U<E.line.length;U++){let q=E.line[U-1],T=E.line[U],P=W(E.line,U-1),z=W(E.line,U),y=V+Math.hypot(T[0]-q[0],T[1]-q[1]);for(let[x,o]of[[-E.half,0],[0,E.half]]){let U1=[[V,x],[y,x],[y,o],[V,o]];U1.half=E.half,I(Z(B(q,P,x),J0),Z(B(T,z,x),J0),Z(B(T,z,o),J0),Z(B(q,P,o),J0),b6[E.surface],[0,1,0],U1)}V=y}}for(let E of Q)for(let V=1;V<E.length;V++)I(Z(E[V-1][0],Z0),Z(E[V][0],Z0),Z(E[V][1],Z0),Z(E[V-1][1],Z0),2);function S(E,V){for(let U=1;U<E.length;U++){let q=E[U-1],T=E[U],P=W(E,U-1),z=W(E,U),y=B(q,P,V*z0),x=B(T,z,V*z0);I(Z(q,0.1),Z(T,0.1),Z(T,J3),Z(q,J3),3,[-V*P[0],0,-V*P[1]]),I(Z(q,J3),Z(T,J3),Z(x,J3),Z(y,J3),3),I(Z(y,0.1),Z(x,0.1),Z(x,J3),Z(y,J3),3,[V*P[0],0,V*P[1]])}for(let[U,q]of[[0,1],[E.length-1,-1]]){let T=W(E,U),P=E[U],z=B(P,T,V*z0);I(Z(P,0.1),Z(z,0.1),Z(z,J3),Z(P,J3),3,[-T[1]*q,0,T[0]*q])}}for(let E of J){let V=E[E.length>>1],U=W(E,E.length>>1),q=1/0,T=null;for(let P of $)for(let z of P.line){let y=(z[0]-V[0])**2+(z[1]-V[1])**2;if(y<q)q=y,T=z}S(E,(V[0]-T[0])*U[0]+(V[1]-T[1])*U[1]>0?1:-1)}for(let E of Q)for(let[V,U]of[[0,1],[E.length-1,E.length-2]]){let[q,T]=E[V],[P]=E[U],z=Math.hypot(T[0]-q[0],T[1]-q[1])||1,y=[-(T[1]-q[1])/z,(T[0]-q[0])/z];S([q,T],(P[0]-q[0])*y[0]+(P[1]-q[1])*y[1]>0?1:-1)}for(let E of D)I(...E.map((V)=>Z(V,0.205)),1);for(let E of M)for(let V=0;V<4;V++){let U=E[V],q=E[(V+1)%4],T=W([U,q],0),z=Math.ceil(Math.hypot(q[0]-U[0],q[1]-U[1])/4),y=(x)=>[U[0]+(q[0]-U[0])*x,U[1]+(q[1]-U[1])*x];for(let x=0;x<z;x++){let o=y(x/z),U1=y((x+1)/z);I(Z(B(o,T,-0.06),0.14),Z(B(U1,T,-0.06),0.14),Z(B(U1,T,0.06),0.14),Z(B(o,T,0.06),0.14),4)}}let A=new f8.BufferGeometry;return A.setAttribute("position",new f8.Float32BufferAttribute(K,3)),A.setAttribute("normal",new f8.Float32BufferAttribute(G,3)),A.setAttribute("lane",new f8.Float32BufferAttribute(O,3)),A.setAttribute("kind",new f8.Float32BufferAttribute(L,1)),new f8.Mesh(A,new f8.ShaderMaterial({uniforms:N,side:f8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-2,vertexShader:`attribute vec3 lane;attribute float kind;varying vec3 p,vNormal,vLane;varying float vKind;
      void main(){p=position;vNormal=normal;vLane=lane;vKind=kind;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`${Q8}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`}))}var r5="art/tsinghua/";async function z3($){return n2(r5+$+".json",{options:{cache:"no-cache"},fetcher:P8})}async function a5(){await g8;let[$,J,Q,M]=await Promise.all([n2(r5+"street-mesh.bin.gz",{read:"blob"}),z3("field-lines"),z3("oneway"),z3("road-sections")]),D=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(D.length%7)throw Error("Incomplete regional pavement mesh");return{packed:D,lines:J,directions:Q,sections:M}}function t5($,J,Q,M){let D=new x2.Group,Y=new Map,N=null,K=!1,G=()=>new x2.BufferGeometry().setAttribute("position",new x2.Float32BufferAttribute([],3)),O=2,L={value:0},Z=new x2.Vector2,I=new x2.MeshBasicMaterial({color:14737102,side:x2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,transparent:!0,depthWrite:!1,blending:x2.CustomBlending,blendEquation:x2.AddEquation,blendSrc:x2.SrcAlphaFactor,blendDst:x2.OneMinusSrcAlphaFactor,blendSrcAlpha:x2.ZeroFactor,blendDstAlpha:x2.OneFactor});I.onBeforeCompile=(A)=>{A.uniforms.linePixel=L,A.vertexShader=A.vertexShader.replace("void main() {",`attribute vec3 across;uniform float linePixel;varying float vCover;
void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float hw=length(across),need=.5*${O.toFixed(2)}*linePixel;vCover=1.;
        if(hw>0. && hw<need){transformed+=across*(need/hw-1.);vCover=hw/need;}`),A.fragmentShader=A.fragmentShader.replace("void main() {",`varying float vCover;
void main() {`).replace("vec4 diffuseColor = vec4( diffuse, opacity );","vec4 diffuseColor = vec4( diffuse, opacity*vCover );")};let W=new x2.Mesh(G(),I);W.onBeforeRender=(A,E,V)=>{if(!V.isOrthographicCamera){L.value=0;return}let U=A.getRenderTarget(),q=U?U.height:A.getDrawingBufferSize(Z).y;L.value=(V.top-V.bottom)/V.zoom/Math.max(1,q)};let B=new x2.Mesh(G(),new x2.MeshBasicMaterial({color:16772013,side:x2.DoubleSide}));B.visible=!1,D.add(B),$.add(D,W),Promise.all([Q,t8()]).then(([A])=>N3(()=>S(A))).catch((A)=>console.error("Regional streets",A));function S({packed:A,lines:E,directions:V,sections:U}){let q=new x2.ShaderMaterial({uniforms:J.thematic,side:x2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${Q8}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let y=0;y<A.length;y+=7){let x=A[y+6],o=Math.floor(A[y]/24000)+","+Math.floor(A[y+1]/24000);if(!Y.has(o))Y.set(o,{pos:[],kind:[]});let U1=Y.get(o);for(let H1=0;H1<3;H1++){let p=A[y+H1*2]/100,k=A[y+H1*2+1]/100,v=x===1?0.19:x===2?0.11:x===3?0.13:0.23+(x-4)*0.035;U1.pos.push(p,J.height(p,k)+v,k),U1.kind.push(x)}}if(Y.size)N=c3(D,q,[...Y.values()].map((y)=>({position:y.pos,roadType:y.kind})),{position:3,roadType:1}),N.setWide(K),D.add(s5(U,J.height,J.thematic)),D.traverse((y)=>{if(y.isMesh)y.renderOrder=$0});let T=[],P=[];for(let y of E)for(let x=1;x<y.length;x++){let X1=function(i,_1){let D1=o[0]+(U1[0]-o[0])*i+p*_1,Z1=o[1]+(U1[1]-o[1])*i+k*_1;return[D1,J.height(D1,Z1)+0.06,Z1]},o=y[x-1],U1=y[x],H1=Math.hypot(U1[0]-o[0],U1[1]-o[1]);if(H1<0.01)continue;let p=(U1[1]-o[1])*0.09/H1,k=(o[0]-U1[0])*0.09/H1,v=Math.ceil(H1/3);for(let i=0;i<v;i++){let _1=i/v,D1=(i+1)/v;for(let Z1 of[X1(_1,-1),X1(D1,-1),X1(D1,1),X1(_1,-1),X1(D1,1),X1(_1,1)])T.push(...Z1);for(let Z1 of[-1,-1,1,-1,1,1])P.push(p*Z1,0,k*Z1)}}W.geometry.dispose(),W.geometry=new x2.BufferGeometry,W.geometry.setAttribute("position",new x2.Float32BufferAttribute(T,3)),W.geometry.setAttribute("across",new x2.Float32BufferAttribute(P,3));let z=[];for(let[y,x,o,U1]of V)for(let[H1,p]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let k=y+H1*o-p*U1,v=x+H1*U1+p*o;z.push(k,J.height(k,v)+0.53,v)}B.geometry.dispose(),B.geometry=new x2.BufferGeometry,B.geometry.setAttribute("position",new x2.Float32BufferAttribute(z,3)),M()}return{roads:D,sports:W,guide:B,setWide(A){K=A,N?.setWide(A)}}}import*as N8 from"three";var e5=1.5,y6=0.55,y8=0.85,k3=1.5;function h6($){let J=new DataView($),Q=J.getInt32(0,!0),M=[],D=4;for(let Y=0;Y<Q;Y++){let N=J.getUint16(D,!0),K=J.getUint8(D+2),G=J.getUint8(D+3),O=J.getUint8(D+4),L=J.getUint8(D+5)/8;D+=6;let Z=J.getInt32(D,!0),I=J.getInt32(D+4,!0);D+=8;let W=[[Z/4,I/4]];for(let S=1;S<N;S++)Z+=J.getInt16(D,!0),I+=J.getInt16(D+2,!0),D+=4,W.push([Z/4,I/4]);let B=new Uint8Array($,D,N-1).slice();D+=N-1,M.push({points:W,cls:K,lanes:G,oneway:O&1,layer:O>>1&7,over:O>>4&1,inner:O>>5&1,link:O>>6&1,half:L,marks:B})}for(let Y=J.getInt32(D,!0),N=D+4;Y>0;Y--){let K=M[J.getInt32(N,!0)],G=K.points.length;N+=4,K.lift=Array.from({length:G},(O,L)=>J.getUint16(N+2*L,!0)/100),N+=2*G,K.edges=new Uint8Array($,N,G-1),N+=G-1}return M}async function $7(){await g8;let $=await n2("art/environment/city-streets.bin.gz",{read:"blob"});return h6(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function J7($,J,Q,M,D,Y,N=Y){let K={...M.thematic,viewport:{value:new N8.Vector2(1,1)},depthScale:{value:0.0001}},G=new N8.ShaderMaterial({uniforms:K,side:N8.DoubleSide,vertexShader:`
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
    ${Q8}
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
    }`}),O=new N8.Mesh(new N8.BufferGeometry,G);O.frustumCulled=!1,O.visible=!1;let L={position:[],normal:[]},Z=new N8.Mesh(new N8.BufferGeometry,new N8.ShaderMaterial({uniforms:K,side:N8.DoubleSide,vertexShader:`
    varying vec3 p,n;
    void main(){p=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
    ${Q8}
    uniform bool roads,waterMask;varying vec3 p,n;
    void main(){
      if(!roads)discard;
      // The 35 cm tops of the parapets, then the walls, fall under a pixel in wide views and broke
      // the ramps into pale dots: there they ease into the asphalt's tone, and a ramp reads as one road.
      float px=max(length(dFdx(p)),length(dFdy(p)));
      vec3 ink=mix(vec3(.56,.555,.54),vec3(.375,.38,.375),n.y>.5?smoothstep(.35,1.3,px):smoothstep(.8,2.,px));
      vec3 lit=surfaceLight(ink,p,normalize(n),.7,.7,.35,.92,.02);
      gl_FragColor=vec4(mix(envHaze,lit,citySample(p).b),waterMask?.97:1.);
    }`}));Z.layers.enable(2),Z.visible=!1,$.add(Z),Z.onBeforeRender=(A,E,V)=>{if(V.layers.mask===4&&V.matrixWorld.elements[9]>0.9999)Z.geometry.setDrawRange(0,0)},Z.onAfterRender=()=>Z.geometry.setDrawRange(0,1/0);let I=new N8.Vector2;O.onBeforeRender=(A,E,V)=>{A.getDrawingBufferSize(I);let U=A.getRenderTarget();if(U)I.set(U.width,U.height);K.viewport.value.copy(I),K.depthScale.value=0.2/Math.max(1,V.far-V.near)},$.add(O),Promise.all([D,t8()]).then(([A])=>N3(()=>W(A))).catch((A)=>console.error("City streets",A));function W(A){let[E,V,U,q]=Q,T=[],P=[],z=[],y=[],x=[],o=new Map,U1=(k)=>k.join();for(let k of A)if(k.lift)for(let[v,X1,i]of[[k.points[0],k.points[1],1],[k.points.at(-1),k.points.at(-2),-1]]){let _1=Math.hypot(X1[0]-v[0],X1[1]-v[1]),D1=U1(v);if(!o.has(D1))o.set(D1,[]);o.get(D1).push({r:k,dir:[(X1[0]-v[0])*i/_1,(X1[1]-v[1])*i/_1]})}let H1=(k,v,X1)=>{let i=k.lift&&(o.get(U1(v))||[]).filter((_1)=>_1.r!==k&&_1.r.half===k.half&&_1.dir[0]*X1[0]+_1.dir[1]*X1[1]>0.8);return i?.length===1?i[0].dir:null};for(let k of A){let v=[],X1=[];for(let s=1;s<k.points.length;s++){let[m,C1]=k.points[s-1],[O1,$1]=k.points[s],M1=Math.hypot(O1-m,$1-C1),Z2=Math.max(m,O1)>E-50&&Math.min(m,O1)<U+50&&Math.max(C1,$1)>V-50&&Math.min(C1,$1)<q+50,t1=k.lift?1:Math.max(1,Math.ceil(M1/(Z2?12:400)));for(let H2=s===1?0:1;H2<=t1;H2++)if(v.push([m+(O1-m)*H2/t1,C1+($1-C1)*H2/t1]),H2>0)X1.push(k.marks[s-1])}if(v.length<2)continue;let i=[0];for(let s=1;s<v.length;s++)i.push(i[s-1]+Math.hypot(v[s][0]-v[s-1][0],v[s][1]-v[s-1][1]));let _1=v.map(([s,m])=>J(s,m)),D1=new Float32Array(v.length);for(let s=1;s<v.length;s++){let[m,C1]=v[s-1],[O1,$1]=v[s],M1=i[s]-i[s-1],Z2=Math.ceil(M1/3),t1=0;if(M1<60)for(let H2=1;H2<Z2;H2++){let X2=H2/Z2;t1=Math.max(t1,J(m+(O1-m)*X2,C1+($1-C1)*X2)-(_1[s-1]+(_1[s]-_1[s-1])*X2))}D1[s-1]=Math.max(D1[s-1],t1),D1[s]=Math.max(D1[s],t1)}if(k.lift)for(let s=0;s<v.length;s++)_1[s]+=k.lift[s],D1[s]*=Math.max(0,1-2*k.lift[s]);let Z1=k.half,j1=(s,m)=>{let C1=m[0]-s[0],O1=m[1]-s[1],$1=Math.hypot(C1,O1)||1;return[C1/$1,O1/$1]},u=j1(v[0],v[1]),K1=j1(v.at(-2),v.at(-1)),z1=[],k1=v.length-1,E1=H1(k,v[0],u),N2=H1(k,v[k1],K1),i1=(s,m)=>k.lift&&k.lift[s]>0.3?(_1[s]+D1[s]-_1[m]-D1[m])/Math.max(1,Math.abs(i[s]-i[m]))*Z1-0.03:0;z1.push([v[0][0]-u[0]*Z1,v[0][1]-u[1]*Z1,_1[0]+D1[0]+i1(0,1),-u[1],u[0],-Z1]);for(let s=0;s<=k1;s++){let m=s?j1(v[s-1],v[s]):E1||u,C1=s<k1?j1(v[s],v[s+1]):N2||K1,O1=-(m[1]+C1[1]),$1=m[0]+C1[0],M1=Math.hypot(O1,$1);if(M1<0.001)O1=-m[1],$1=m[0];else O1/=M1,$1/=M1;let Z2=Math.max(0.5,O1*-m[1]+$1*m[0]);z1.push([v[s][0],v[s][1],_1[s]+D1[s],O1/Z2,$1/Z2,i[s]])}z1.push([v[k1][0]+K1[0]*Z1,v[k1][1]+K1[1]*Z1,_1[k1]+D1[k1]+i1(k1,k1-1),-K1[1],K1[0],i[k1]+Z1]);for(let s=1;s<z1.length;s++){if(s===1&&E1||s===z1.length-1&&N2)continue;let m=s===1||s===z1.length-1?0:X1[s-2],C1=T.length/3;for(let[O1,$1,M1,Z2,t1,H2]of[z1[s-1],z1[s]])for(let X2 of[-1,1])T.push(O1,M1,$1),P.push(Z2,t1),z.push(k.half,X2,H2,m),y.push(k.lanes,k.oneway,k.cls+4*k.layer+32*(k.over||k.inner)+64*k.link);x.push(C1,C1+1,C1+2,C1+1,C1+3,C1+2)}if(k.lift)S(k,z1)}let p=O.geometry;if(p.setAttribute("position",new N8.Float32BufferAttribute(T,3)),p.setAttribute("miter",new N8.Float32BufferAttribute(P,2)),p.setAttribute("road",new N8.Float32BufferAttribute(z,4)),p.setAttribute("meta",new N8.Float32BufferAttribute(y,3)),p.setIndex(x),L.position.length){let k=Z.geometry;k.setAttribute("position",new N8.Float32BufferAttribute(L.position,3)),k.setAttribute("normal",new N8.Float32BufferAttribute(L.normal,3)),k.computeBoundingSphere(),Z.visible=!0}O.visible=!0,N(),Y()}function B(A,E,V,U,q){for(let T of[A,E,V,E,U,V])L.position.push(...T),L.normal.push(...q)}function S(A,E){let V=(P,z,y)=>{let x=E[P+1];return[x[0]+x[3]*z,y,x[1]+x[4]*z]},U=(P)=>E[P+1][2],q=A.layer>0,T=A.half+y6;for(let P=0;P<A.edges.length;P++){let z=A.edges[P],y=U(P),x=U(P+1);if(Math.max(A.lift[P],A.lift[P+1])<0.3)continue;let o=z&1?-T:-A.half,U1=z&2?T:A.half;if(B(V(P,o,y-0.06),V(P,U1,y-0.06),V(P+1,o,x-0.06),V(P+1,U1,x-0.06),[0,1,0]),q)B(V(P,o,y-k3),V(P,U1,y-k3),V(P+1,o,x-k3),V(P+1,U1,x-k3),[0,-1,0]);for(let[H1,p]of[[1,-1],[2,1]]){if(!(z&H1))continue;let k=[E[P+1][3]*p,0,E[P+1][4]*p],v=Math.hypot(k[0],k[2]);k[0]/=v,k[2]/=v;let X1=(T-0.35)*p,i=T*p,_1=(j1,u)=>{if(q)return u-k3;let K1=V(j1,i,0);return Math.min(u,J(K1[0],K1[2]))-0.5};B(V(P,X1,y+y8),V(P,i,y+y8),V(P+1,X1,x+y8),V(P+1,i,x+y8),[0,1,0]),B(V(P,i,y+y8),V(P,i,_1(P,y)),V(P+1,i,x+y8),V(P+1,i,_1(P+1,x)),k),B(V(P,X1,y+y8),V(P,X1,y-0.06),V(P+1,X1,x+y8),V(P+1,X1,x-0.06),[-k[0],0,-k[2]]);let D1=[E[P+2][0]-E[P+1][0],0,E[P+2][1]-E[P+1][1]],Z1=Math.hypot(D1[0],D1[2]);if(!(P&&A.edges[P-1]&H1))B(V(P,X1,y+y8),V(P,i,y+y8),V(P,X1,y-0.06),V(P,i,y-0.06),[-D1[0]/Z1,0,-D1[2]/Z1]);if(!(A.edges[P+1]&H1))B(V(P+1,X1,x+y8),V(P+1,i,x+y8),V(P+1,X1,x-0.06),V(P+1,i,x-0.06),[D1[0]/Z1,0,D1[2]/Z1])}if(z&4){let H1=y-k3,p=E[P+1],k=[p[3],p[4]],v=[k[1],-k[0]],X1=(_1,D1,Z1,j1)=>{let u=(K1,z1,k1)=>[p[0]+k[0]*(_1+K1*D1)+v[0]*z1*0.6,k1,p[1]+k[1]*(_1+K1*D1)+v[1]*z1*0.6];for(let[K1,z1]of[[1,0],[-1,0],[0,1],[0,-1]]){let k1=K1?[K1,-1]:[-1,z1],E1=K1?[K1,1]:[1,z1];B(u(...k1,Z1),u(...E1,Z1),u(...k1,j1),u(...E1,j1),[k[0]*K1+v[0]*z1,0,k[1]*K1+v[1]*z1])}},i=J(p[0],p[1])-1;X1(0,A.half*0.75,H1-0.9,H1);for(let _1 of A.half>4.5?[-A.half*0.5,A.half*0.5]:[0])X1(_1,0.6,i,H1-0.9)}}}return{mesh:O,decks:Z}}import*as c1 from"three";function u6($,J,Q,M,D){let Y=document.createElement("canvas");Y.width=Y.height=$*2;let N=Y.getContext("2d");if(!N)return"none";N.scale(2,2),N.lineCap="round";let K=Q==="rain"||Q==="mixed"||Q==="hail",G=K?J?14800:10500:J?22500:16500,O=Math.round($*$*M/G),L=Math.ceil(Math.sqrt(O)),Z=Math.ceil(O/L);for(let I=0;I<O;I++){let W=(I%L+0.09+Math.random()*0.82)*$/L,B=(Math.floor(I/L)+0.12+Math.random()*0.7)*$/Z,S=0.65+Math.random()*0.35;if(N.globalAlpha=S,N.beginPath(),Q==="rain"||K&&I%3!==0){let A=(J?10:6)*S;N.moveTo(W,B),N.lineTo(W+A*0.16,B+A),N.lineWidth=J?1.1:0.9,N.strokeStyle=J?"#eaf3f986":D?"#bdd6e85c":"#cbdce672",N.stroke()}else N.arc(W,B,(Q==="grains"||Q==="hail"?1.1:J?1.9:1.25)*S,0,2*Math.PI),N.fillStyle=J?"#fffef0ec":"#dfecf5bb",N.fill()}return"url("+Y.toDataURL()+")"}function Z7($,J){let Q=$.querySelector(".sky-wash"),M=matchMedia("(prefers-reduced-motion: reduce)"),D=new Map,Y="clear",N=!1,K=!1,G=!0;function O(){let{particles:L,rain:Z,snow:I}=O3[Y],W=G&&!N&&!document.hidden&&!M.matches&&L&&$.isConnected;if(W){let B=Y+(K?"-night":"");if(J.dataset.tile!==B){if(!D.has(B))D.set(B,[331,463].map((E,V)=>u6(E,V===1,L,(L==="rain"?0.75:0.45)+3.6*Math.max(Z*Z,I*I),K)));let[S,A]=D.get(B);J.style.setProperty("--far-particles",S),J.style.setProperty("--near-particles",A),J.dataset.tile=B,J.dataset.weather=["rain","hail"].includes(L)?"rain":"snow",J.dataset.heavy=String(I>0.8)}}J.hidden=!W}return document.addEventListener("visibilitychange",O),M.addEventListener("change",O),{update(L,Z,I,W){Y=L,K=Z<0.35,G=W,Q.hidden=!W;let B=O3[L],S=B.cloud>0.3||B.haze>0.7||B.snow>0.15||B.rain>0.25,A=(q,T,P)=>{return q=Math.min(1,Math.max(0,(q-T)/(P-T))),q*q*(3-2*q)},E=1-A(I,4,16),V=1-A(I,-4,0.5),U=1-A(I,-9,-4);Q.dataset.tone=S&&!K?B.snow>0.15?"snow":B.haze>0.7?"fog":B.rain>0.25?"rain":"cloud":"sky";for(let[q,T]of[["--golden",E],["--blue",V],["--night",S?1:U]])Q.style.setProperty(q,T.toFixed(3));O()},suspend(){N=!0,O()},resume(){N=!1,O()}}}var c2=c1.MathUtils.smoothstep,p6=[0.96,0.97,1.04],m6=[0.9,0.9,0.92],c6={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},d6=new c1.Vector3;function X7($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function Q7($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var L3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function l6($){let J=E0($),{alt:Q}=$,M=1+0.6*(1-c2(Q,2,12))*(1-c2(-Q,1.5,7));if(M>1){for(let I of["sky","ground"])J[I]=J[I].map((W)=>W*M);J.beam=J.beam.map((I)=>I*(1+(M-1)*0.5))}let D=c2(Q,3,14);if(D<=0)return Y7(J,$);let Y=E0({...$,alt:Math.max(Q,55),daylight:1}),N=L3(J.beam),K=L3(Y.beam);if(N>0.0001&&K>0.0001)J.beam=J.beam.map((I,W)=>I+(Y.beam[W]*N/K-I)*0.85*D);let G=(I)=>L3(I.beam)*Math.max(0,Math.sin(Q*Math.PI/180))+L3(I.sky),O=Math.max(0,Math.sin(55*Math.PI/180)),L=L3(Y.beam)*O+L3(Y.sky),Z=1+(Math.min(1.25,Math.max(1,Math.sqrt(L/Math.max(0.05,G(J)))))-1)*D;for(let I of["beam","sky","ground"])J[I]=J[I].map((W)=>W*Z);return Y7(J,$)}var w3=($,J,Q)=>$.map((M,D)=>M+(J[D]-M)*Q);function Y7($,{alt:J,cloud:Q,rain:M,snow:D,haze:Y}){let N=Math.max(0,1-Q*1.6)*Math.max(0,1-M*2)*Math.max(0,1-D*2)*(1-0.5*Y),K=c2(J,-8,-3.5)*(1-c2(J,9,22))*N;if(K<=0)return $;let G=Math.min(1,Math.max(0,(J-0.5)/14)),O=[1,0.56+0.35*G,0.27+0.5*G**1.3],L=L3(O),Z=(1+0.32*c2(J,0,8))*c2(J,-1,3)*(1-Q*0.94),I=O.map((S)=>S/L*Z),W=w3(w3([0.38,0.46,0.64],[0.44,0.46,0.55],c2(J,-2.5,0.5)),[0.36,0.41,0.52],c2(J,1,6)),B=W.map((S,A)=>S*[0.66,0.63,0.55][A]+I[A]*0.2*[1,0.93,0.8][A]);return{beam:w3($.beam,I,K),sky:w3($.sky,W,K),ground:w3($.ground,B,K)}}function o6({alt:$,cloud:J,rain:Q,snow:M,haze:D}){let Y=Math.max(0,1-J*1.6)*Math.max(0,1-Q*2)*Math.max(0,1-M*2),N=c2($,-3.5,0.5)*(1-c2($,7,18))*Y*(1+0.6*D);return w3([1,0.55,0.3],[1,0.78,0.52],c2($,-2,10)).map((K)=>K*N*(0.1+0.06*(1-c2($,2,9))))}function H7($,J,Q,M,D,Y,N,K,G){let O=Z7(K("view"),K("precipitation")),L=d3(),Z=L.date,I=L.minutes,W="clear",B=!0,S=!0,A=!0,E=null,V,U=null,q=0,T=!0,P=0,z=null,y=!1,x="campus-weather-beijing-v2";try{let Y1=JSON.parse(localStorage.getItem(x));if(Y1)z=w0(Y1)}catch{}let o=39.992,U1=116.304,H1="",p,k,v="",X1=-1,i=new c1.Color,_1=new c1.Color(2898514),D1=new c1.Color(15197654),Z1=new c1.Color(11197178),j1=new c1.Color(14411241),u=new c1.Color(13547952),K1=new c1.Color(14861988),z1=new c1.Color(4874902),k1=new c1.Color,E1=()=>Math.min(f2().shadowSize,J.capabilities.maxTextureSize),N2=E1(),i1=new c1.WebGLRenderTarget(N2,N2,{minFilter:c1.NearestFilter,magFilter:c1.NearestFilter,generateMipmaps:!1}),s=new c1.OrthographicCamera;s.layers.set(2);let m=new c1.MeshDepthMaterial({depthPacking:c1.RGBADepthPacking,side:c1.DoubleSide}),C1=T5(J,w1,m);O8(()=>{A=!0,Y()});let O1=new c1.Color(16777215),$1=new c1.Vector3(760,0,-900),M1=new c1.DataTexture(new Uint8Array([255,255,255,255]),1,1);M1.needsUpdate=!0;let Z2=K("view").querySelector(".sky-wash"),t1,H2=[],X2=[],Q2=0,C2=1,Q1=!1,I1="",e,f1=new c1.Vector3;for(let Y1 of[M.bounds[0],M.bounds[2]])for(let F1 of[M.bounds[1],M.bounds[3]])for(let _ of[-20,150])H2.push(new c1.Vector3(Y1,_,F1));w1.envShadow.value=i1.texture,w1.envMapSize.value=N2,w1.envShadowNear.value=M1;let K2=new c1.OrthographicCamera;K2.layers.set(2);let d1=()=>f2().shadowSize>=2048?Math.min(f2().shadowSize,J.capabilities.maxTextureSize):0,P2=null,V2="",a1=0,I2=!1,b2=[],X8=200,H=new c1.Matrix4,F=0,f=0,B1=250,t=[],a=!1,G1=!1,b1=!1,p1=0,h1="",l1=new c1.Scene,n=new c1.OrthographicCamera(-1,1,1,-1,0,1),J1=new c1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});l1.add(new c1.Mesh(new c1.PlaneGeometry(2,2),J1)),l1.children[0].frustumCulled=!1;let n1=[],O2=!1,d2=0,T2=(Y1,F1)=>new c1.WebGLRenderTarget(Y1,F1,{minFilter:c1.NearestFilter,magFilter:c1.NearestFilter,generateMipmaps:!1});function Y8(Y1,F1){let _=n1.findIndex((R)=>R.width===Y1&&R.height===F1);return _>=0?n1.splice(_,1)[0]:T2(Y1,F1)}function C(Y1){n1.push(Y1);while(n1.length>3)n1.shift().dispose()}function w(){if(!O2||J.getContext().isContextLost())return;let Y1=[i1.width,d1(),f2().ambientOcclusion?1024:0].filter(Boolean),F1=J.getRenderTarget();for(let _ of Y1){if(n1.filter((h)=>h.width===_).length+t.filter((h)=>h.staging.width===_).length>=Y1.filter((h)=>h===_).length)continue;let R=T2(_,_);J.setRenderTarget(R),J.clear(),C(R)}J.setRenderTarget(F1),J.getContext().flush()}function b(Y1,F1){if(!a){for(let R=t.length-1;R>=0;R--)if(t[R].into===Y1)C(t[R].staging),t.splice(R,1);F1(Y1);return}let _=t.find((R)=>R.into===Y1);if(!_)_={into:Y1,staging:Y8(Y1.width,Y1.height)},t.push(_);_.elapsed=0,_.last=void 0,F1(_.staging)}function g(){if(!t.length)return;let Y1=performance.now(),F1=J.getRenderTarget(),_=J.autoClear;J.autoClear=!1;for(let R=t.length-1;R>=0;R--){let h=t[R],l=Math.min(1,R3(h,Y1,B1)/B1);if(J1.uniforms.source.value=h.staging.texture,J1.uniforms.level.value=l,J.setRenderTarget(h.into),J.render(l1,n),l>=1)C(h.staging),t.splice(R,1)}if(J.setRenderTarget(F1),J.autoClear=_,t.length&&!p1)p1=requestAnimationFrame(()=>{p1=0,Y()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:t.length,near:V2,region:I1,texel:w1.envShadowTexel.value,fade:w1.envNearInfo.value.w});let c=new c1.Vector3,N1=new c1.Vector3,R1=new c1.Vector3,d=new c1.Vector3;O8(()=>{let Y1=d1();if(P2&&P2.width!==Y1)P2.dispose(),P2=null,V2="",w1.envNearInfo.value.z=0,w1.envShadowNear.value=M1,Y();let F1=E1();if(O2=!1,F1===i1.width)return;i1.setSize(F1,F1),w1.envMapSize.value=F1,A=!0,Y()});let W1=null,q1=null;function m1(){W1??=g8.then(()=>Promise.all([G8("art/environment/lamps.webp?v=2"),q2()])).then(([Y1])=>{Y1.format=c1.RedFormat,w1.envLampMap.value=Y1,Y()},(Y1)=>{W1=null,console.warn("Lamp map",Y1)})}let[s1,T1,o1,L1]=M.bounds;w1.envLampBounds.value.set(s1,T1,o1-s1,L1-T1);let Y2=new c1.BufferGeometry;Y2.setAttribute("position",new c1.Float32BufferAttribute(M.lamps.flatMap(([Y1,F1])=>[Y1,D(Y1,F1)+5.2,F1]),3));let U2=new c1.Points(Y2,new c1.ShaderMaterial({uniforms:w1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.+projectionMatrix[1][1]*200.,2.,8.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.70,.42),vec3(1.,.88,.68),core),envDark*(.60-.545*smoothstep(300.,1500.,envSpan))*(.70*core+.26*glow));}"}));$.add(U2);function q2(){return n2("art/environment/city-lamps.json").then(({lamps:Y1})=>{let F1=new c1.BufferGeometry;F1.setAttribute("position",new c1.Float32BufferAttribute(Y1.flatMap(([R,h])=>[R,D(R,h)+5.2,h]),3));let _=U2.material.clone();_.uniforms=w1,_.vertexShader=_.vertexShader.replace("clamp(2.+projectionMatrix[1][1]*200.,2.,8.)","clamp(2.+projectionMatrix[1][1]*110.,2.,5.)"),_.fragmentShader=_.fragmentShader.replace("gl_FragColor=vec4(","gl_FragColor=vec4(1.,1.,1.,.6)*vec4("),q1=new c1.Points(F1,_),q1.visible=U2.visible,$.add(q1),Y()})}function F2(){k=k0(Z,I,o,U1);let Y1=Z+" "+o.toFixed(3)+" "+U1.toFixed(3);if(Y1!==H1)H1=Y1,p=K7(Z,o,U1),K("env-transit").textContent="太阳正午 "+F3(p[2])+"　高度 "+k0(Z,p[2],o,U1).apparent.toFixed(1)+"°";let F1=k.apparent,_=c2(F1,-8,5),R=1-c2(F1,1,29),h=O3[W],l=U??h.cloud,A1=h.rain,v1=h.snow,u1=h.haze;if(E){let r2=c2(performance.now()-E.start,0,6000);if(l=c1.MathUtils.lerp(E.from.x,l,r2),A1=c1.MathUtils.lerp(E.from.y,A1,r2),v1=c1.MathUtils.lerp(E.from.z,v1,r2),u1=c1.MathUtils.lerp(E.from.w,u1,r2),clearTimeout(V),r2<1&&G()&&!document.hidden)V=setTimeout(F2,450);else E=null}if(T&&Number.isFinite(z?.bearing)&&Number.isFinite(z.wind)){let r2=z.bearing*Math.PI/180;w1.envWind.value.set(-Math.sin(r2),Math.cos(r2),z.wind)}else w1.envWind.value.set(0.86,0.51,2.5);let G2=c2(F1,4,35),r1=(Date.parse(Z+"T12:00Z")-Date.parse(Z.slice(0,4)+"-01-01T12:00Z"))/86400000+1,_2=r1>=355||r1<=46;w1.envIce.value=Number(_2||!T&&W==="heavySnow");let z2=l6({alt:F1,cloud:l,rain:A1,snow:v1,haze:u1,day:r1,twilight:_,daylight:G2});w1.envSun.value.fromArray(k.direction),w1.envBeam.value.fromArray(z2.beam),w1.envSky.value.fromArray(z2.sky),w1.envGround.value.fromArray(z2.ground),w1.envGlow.value.fromArray(o6({alt:F1,cloud:l,rain:A1,snow:v1,haze:u1}));let R2=c2(F1,-6,-1.5)*(1-c2(F1,2,9))*(1-l*0.82)*(1-u1*0.6);if(w1.envSky.value.x+=0.045*R2,w1.envSky.value.y+=0.012*R2,w1.envDark.value=1-c2(F1,-6,-0.5),w1.envDark.value>0.01)m1();let j2=1-c2(F1,-9,-2);if(j2>0)for(let[r2,e1]of[["envSky",p6],["envGround",m6]])w1[r2].value.set(...w1[r2].value.toArray().map((u2,T8)=>u2*(1-(1-e1[T8])*j2)));O.update(W,_,F1,S),K("view").parentElement.classList.toggle("night-ui",S&&F1<-1.5),w1.envWeather.value.set(l,A1,v1,u1);let i2=(Date.parse(Z+"T12:00Z")-Date.parse(Z.slice(0,4)+"-01-01T12:00Z"))/86400000+1,H8=c2(i2,68,114)*(1-c2(i2,285,325)),t2=c2(i2,64,90)*(1-c2(i2,99,135)),_8=c2(i2,245,295)*(1-c2(i2,306,331));w1.envPhenology.value.set(H8,t2,_8,1-H8),Q.season(H8,i2),i.copy(_1).lerp(Z1,_).lerp(u,R2*0.53).lerp(j1,l*0.8*_);let W8=Math.max(0,1-l*1.6)*Math.max(0,1-A1*2)*Math.max(0,1-v1*2)*(1-0.5*u1);if(W8>0)k1.copy(_1).lerp(z1,c2(F1,-9,-4)).lerp(K1,c2(F1,-4,0.5)).lerp(Z1,c2(F1,8,22)).lerp(j1,l*0.8*_),i.lerp(k1,W8);if($.background=S?i:D1,w1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),U2.visible=S&&w1.envDark.value>0.04,q1)q1.visible=U2.visible;K("env-date-value").textContent=Z,K("env-time-value").textContent=F3(I),K("env-date").value=Z,K("env-time").value=F3(I),K("env-slider").value=I,K("env-weather").value=T?"auto":W;for(let r2 of document.querySelectorAll("#env-weather-chips button"))r2.setAttribute("aria-pressed",String(r2.dataset.value===(T?"auto":W)));K("env-slider").style.setProperty("--progress",I/1439*100+"%"),K("env-live").setAttribute("aria-pressed",String(B)),K("env-sun").textContent="太阳高度 "+k.apparent.toFixed(1)+"°　方位 "+k.azimuth.toFixed(1)+"°",K("env-events").textContent="日出 "+F3(p[0])+"　日落 "+F3(p[1]),K("env-shadow-length").textContent=F1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(F1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let l8=S?Math.min(1,0.6+0.4*_):1;if(X1!==l8)X1=l8,$.traverse((r2)=>{if(r2.material?.isMeshBasicMaterial)r2.material.userData.dayColor??=r2.material.color.clone(),r2.material.color.copy(r2.material.userData.dayColor).multiplyScalar(l8**2)});let o8=[Z,I,Math.round(U1*10),Math.round(o*10),H8,S].join("/");A=A||o8!==v,v=o8,Y()}function $2(Y1=!1){let F1=S&&k.apparent>0;if(Y1){if(A||I2||G1||t.length||F1&&Q.version!==a1)Y();return}w1.envShadowOn.value=F1?1:0;let _=S&&f2().ambientOcclusion&&X2.length>0&&Q2<=1280;w1.envAO.value=_&&Q1?C2:0,a=!1;let R=!b1||performance.now()-F>X8&&!A;if(F1&&Q.version!==a1)if(a1=Q.version,a=R,w1.envNearInfo.value.z>0)V2="";else I2=!0;if(G1&&!A)G1=!1,a=R,A=I2=!0;else if(A)G1=!1;if((A||I2)&&(F1||_)){let h=A;if(A=!1,I2=!1,_&&h){let l=a&&Q1;C1.render($,X2,1024,l?b:void 0),Q1=!0,w1.envAO.value=C2}if(F1)W2(),V2=""}if(F1)E2();else w1.envNearInfo.value.z=0;if(a=!1,g(),!O2&&F1)O2=!0,setTimeout(()=>(globalThis.requestIdleCallback||setTimeout)(w,{timeout:3000}),4000)}function L2(Y1,F1){let{background:_,overrideMaterial:R}=$,h=J.getRenderTarget();$.background=O1,$.overrideMaterial=m;let l=Q.group;if(l)l.visible=!1;if(J.setRenderTarget(Y1),J.render($,F1),l)l.visible=!0;$.overrideMaterial=R;let A1=w1.envShadow.value,v1=w1.envShadowNear.value;w1.envShadow.value=M1,w1.envShadowNear.value=M1,Q.renderShadow?.(J,$,F1),w1.envShadow.value=A1,w1.envShadowNear.value=v1,J.setRenderTarget(h),$.background=_}function E2(){let Y1=d1(),F1=1/0,_=-1/0,R=1/0,h=-1/0;for(let _2 of b2)c.copy(_2).applyMatrix4(s.matrixWorldInverse),F1=Math.min(F1,c.x),_=Math.max(_,c.x),R=Math.min(R,c.y),h=Math.max(h,c.y);let l=b2.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(_-F1,h-R)))):1/0,A1=Y1>0?l/Y1/w1.envShadowTexel.value:1;if(A1>=0.75){w1.envNearInfo.value.z=0;return}w1.envNearInfo.value.w=c2(Math.log(0.75/A1),0,Math.log(1.875));let v1=l/8,u1=Math.round((F1+_)/2/v1)*v1,G2=Math.round((R+h)/2/v1)*v1,r1=l+"/"+u1+"/"+G2;if(r1!==V2||!P2){let _2=r1===h1&&P2;if(!P2)P2=new c1.WebGLRenderTarget(Y1,Y1,{minFilter:c1.NearestFilter,magFilter:c1.NearestFilter,generateMipmaps:!1});V2=h1=r1,K2.position.copy(s.position),K2.quaternion.copy(s.quaternion),K2.updateMatrixWorld(),Object.assign(K2,{left:u1-l/2,right:u1+l/2,bottom:G2-l/2,top:G2+l/2,near:s.near,far:s.far}),K2.updateProjectionMatrix(),w1.envNearMatrix.value.multiplyMatrices(K2.projectionMatrix,K2.matrixWorldInverse),w1.envShadowNear.value=M1,w1.envNearInfo.value.z=0;let z2=a;a=a&&Boolean(_2),b(P2,(R2)=>L2(R2,K2)),a=z2,w1.envShadowNear.value=P2.texture,w1.envNearInfo.value.x=Y1}w1.envNearInfo.value.z=1}function W2(){f1.copy(w1.envSun.value),s.position.copy($1).addScaledVector(w1.envSun.value,6200),s.lookAt($1),s.updateMatrixWorld();let Y1=new c1.Box3().setFromPoints((X2.length?X2:H2).map((h)=>h.clone().applyMatrix4(s.matrixWorldInverse))),F1=Math.max(Y1.max.x-Y1.min.x,Y1.max.y-Y1.min.y,1)*1.01/i1.width+4/i1.width,_=Math.floor((Y1.min.x-2)/F1)*F1,R=Math.floor((Y1.min.y-2)/F1)*F1;Object.assign(s,{left:_,right:_+F1*i1.width,bottom:R,top:R+F1*i1.height,near:Math.max(0.1,-Y1.max.z-5),far:-Y1.min.z+5}),s.updateProjectionMatrix(),w1.envShadowMatrix.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),w1.envShadowTexel.value=(s.right-s.left)/i1.width,b(i1,(h)=>L2(h,s))}function l2(){clearTimeout(V),E=null,q++,y=!1,U=null,K("env-report").replaceChildren(),K("weather-details").hidden=!0}function v2(){B=!1,F2(),N()}K("env-date").onchange=(Y1)=>{if(X7(Y1.target.value))Z=Y1.target.value;v2()},K("env-time").onchange=(Y1)=>{let F1=Q7(Y1.target.value);if(F1!==null)I=F1;v2()},K("env-slider").oninput=(Y1)=>{I=Number(Y1.target.value),v2()},K("env-weather").onchange=(Y1)=>{if(l2(),T=Y1.target.value==="auto",T)P=0,I8();else W=Y1.target.value;F2(),N()},K("env-presets").onchange=(Y1)=>{if(Y1.target.value)Z=Z.slice(0,4)+"-"+c6[Y1.target.value],Y1.target.value="",v2()},K("env-live").onclick=()=>{if(B=!B,B)({date:Z,minutes:I}=d3());F2(),N()},K("env-noon").onclick=()=>{I=p[2],v2()},K("env-night").onclick=()=>{I=1260,v2()};function K8(Y1=""){let F1=K("env-report");if(!z){F1.textContent=Y1;return}W=z.key,U=z.cloud,K("weather-readings").replaceChildren(...z.measurements.flatMap(([h,l,A1])=>{let v1=document.createElement("dt"),u1=document.createElement("dd");return v1.textContent=h,u1.textContent=l+A1,[v1,u1]})),K("weather-details").hidden=!1;let R=document.createElement("a");R.href="https://open-meteo.com/en/docs",R.target="_blank",R.rel="noreferrer",R.textContent="Open-Meteo",F1.replaceChildren(R," · 校园网格 "+z.time.replace("T"," ")+" · "+z.label+" · "+z.temperature+" °C"+(Y1?" · "+Y1:""))}async function I8(){if(!T||!G()||document.hidden||y||Date.now()<P)return;y=!0;let Y1=++q;K8(z?"更新中":"正在读取校园网格天气…");try{let F1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),_=await fetch("https://api.open-meteo.com/v1/forecast?"+F1,{signal:AbortSignal.timeout(9000)});if(!_.ok)throw Error("weather");let{current:R}=await _.json();if(Y1!==q)return;let h=w0(R);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(h.key!==W||Math.abs(h.cloud-(U??O3[W].cloud))>0.03))E={from:w1.envWeather.value.clone(),start:performance.now()};z=h;try{localStorage.setItem(x,JSON.stringify(R))}catch{}P=Date.now()+900000,K8(),F2()}catch{if(Y1!==q)return;P=Date.now()+120000,K8(z?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(Y1===q)y=!1}}K("env-grid").onclick=()=>{l2(),T=!0,P=0,I8(),F2(),N()};let g2=K("env-button"),o2=K("env-panel");function y2(Y1){Q0(o2,g2,Y1)}g2.onclick=()=>y2(g2.getAttribute("aria-expanded")!=="true"),g2.addEventListener("keydown",(Y1)=>{if(Y1.key==="Escape")y2(!1)}),K("view").parentElement.addEventListener("pointerdown",(Y1)=>{if(!o2.hidden&&!o2.contains(Y1.target)&&!g2.contains(Y1.target)&&!(X0()&&Y1.target.closest("#orbit-canvas,#pins"))&&!Y1.target.closest(".zoom,.orientation"))y2(!1)}),o2.addEventListener("keydown",(Y1)=>{if(Y1.key==="Escape")y2(!1),g2.focus()});let p8=()=>{if(!G()||document.hidden)return;if(I8(),!B)return;let Y1=d3();if(Y1.date!==Z||Y1.minutes!==I)({date:Z,minutes:I}=Y1),F2()};return setInterval(p8,1e4),document.addEventListener("visibilitychange",p8),F2(),{renderShadow:$2,suspend(){O.suspend(),clearTimeout(d2),d2=setTimeout(()=>{O2=!1;for(let Y1 of n1.splice(0))Y1.dispose()},1e4),clearTimeout(V),E=null},resume(){clearTimeout(d2),O.resume()},invalidate(){A=!0,X1=-1,F2()},recast(){G1=!0,X1=-1,F2()},motion(Y1){b1=Y1},focus(Y1,F1){if(!H.equals(F1.matrixWorld)||F1.zoom!==f)H.copy(F1.matrixWorld),f=F1.zoom,F=performance.now();if(Z2.dataset.tone==="sky"&&k.apparent<16&&k.apparent>-9){let R2=Math.atan2(F1.position.x-Y1.x,F1.position.z-Y1.z),j2=Math.cos(R2)*w1.envSun.value.x-Math.sin(R2)*w1.envSun.value.z,i2=Math.round(50+j2*64);if(i2!==t1)t1=i2,Z2.style.setProperty("--sun-side",i2+"%")}let _=(F1.right-F1.left)/F1.zoom,R=(F1.top-F1.bottom)/F1.zoom;if(w1.envSpan.value=R,b2.length=0,F1.matrixWorld.extractBasis(N1,R1,d),d.negate(),d.y<-0.05)for(let R2 of[F1.left,F1.right])for(let j2 of[F1.top,F1.bottom])for(let i2 of[-4,30]){let H8=c.copy(F1.position).addScaledVector(N1,R2/F1.zoom).addScaledVector(R1,j2/F1.zoom);b2.push(H8.clone().addScaledVector(d,(Y1.y+i2-H8.y)/d.y))}let h=1/Math.max(0.33,(F1.position.y-Y1.y)/F1.position.distanceTo(Y1)),l=Math.max(_,R*h)+Math.min(1100,150/Math.max(0.07,w1.envSun.value.y)),A1=[320,640,1280,2560].find((R2)=>R2>=l),v1=Math.min(1,Math.max(0,Math.log(l/400)/Math.log(3.2)));C2=1-v1*v1*(3-2*v1);let u1=A1?Math.round(Y1.x/(A1*0.75))*A1*0.75:0,G2=A1?Math.round(Y1.z/(A1*0.75))*A1*0.75:0,r1=[A1,u1,G2].join("/");if(r1!==I1){if(I1=r1,A=!0,Q1=!1,X2.length=0,Q2=A1||0,A1)for(let R2 of[-A1,A1])for(let j2 of[-A1,A1])for(let i2 of[-20,150])X2.push(new c1.Vector3(u1+R2,i2,G2+j2))}w1.envFocus.value.copy(Y1),w1.envEye.value.copy(d6.subVectors(Y1,F1.position).normalize());let _2=39.992-Y1.z/111034.48,z2=116.304+Y1.x/85403.82;if(Math.max(Math.abs(_2-o),Math.abs(z2-U1))>=0.0001)o=_2,U1=z2,F2(),clearTimeout(e),e=setTimeout(()=>{if(S&&k.apparent>0&&f1.angleTo(w1.envSun.value)>0.0004)A=!0,Y()},180)},physical(Y1){S=Y1,w1.envPhysical.value=Number(Y1),A=!0,F2()},write(Y1){if(!B)Y1.set("date",Z),Y1.set("time",F3(I));if(!T)Y1.set("weather",W);if(!T&&U!==null)Y1.set("cloud",U)},restore(Y1){let F1=T;l2();let _=Number(Y1.get("cloud"));if(Y1.has("cloud")&&Number.isFinite(_)&&_>=0&&_<=1)U=_;let R=Q7(Y1.get("time")),h=X7(Y1.get("date"))?Y1.get("date"):null;if(B=R===null&&!h,{date:Z,minutes:I}=d3(),h)Z=h;if(R!==null)I=R;if(T=!Object.hasOwn(O3,Y1.get("weather")),W=T?z?.key||"clear":Y1.get("weather"),T){if(U=z?.cloud??null,!F1)P=0;K8(z?"":Date.now()<P?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),I8()}F2()}}}import*as D2 from"three";function V7($,J){let Q=new Int16Array(J);if(Q.length!==$.cols*$.rows)throw Error("Terrain dimensions");for(let G=1;G<$.cols;G++)Q[G]+=Q[G-1];for(let G=1,O=$.cols;G<$.rows;G++)for(let L=0;L<$.cols;L++,O++)Q[O]+=Q[O-$.cols]+(L?Q[O-1]-Q[O-$.cols-1]:0);let[M,D]=$.bounds,Y=$.step,N=(G,O,L)=>Math.max(O,Math.min(L,G));function K(G,O){let L=N((G-M)/Y,0,$.cols-1.00001),Z=N((O-D)/Y,0,$.rows-1.00001),I=Math.floor(L),W=Math.floor(Z),B=W*$.cols+I,S=L-I,A=Z-W;if(S+A<=1)return(Q[B]+(Q[B+1]-Q[B])*S+(Q[B+$.cols]-Q[B])*A)/100;let E=B+$.cols+1;return(Q[E]+(Q[E-1]-Q[E])*(1-S)+(Q[E-$.cols]-Q[E])*(1-A))/100}return{h:Q,height:K}}import*as x0 from"three";var N7=new Map;function Y0($){let J=N7.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=G8("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((Q)=>{return Q.anisotropy=8,Q}).catch((Q)=>{throw J.retryAt=Date.now()+30000,Q}),N7.set($,J);return J.promise}var v0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function W7(){w1.envTier.value=f2().surfaceDetail?Y3.indexOf(Z8.tier):0}W7();O8(W7);function M7($=f2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var n6=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],i6=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],B7={materialInfo:{value:n6.map(($)=>new x0.Vector4(...$))},materialMean:{value:i6.map(($)=>new x0.Vector4(...$))}},U7=`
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
`;import*as M2 from"three";async function g0($="art/3d/"){let J=(m,C1)=>n2($+m,{read:C1,fetcher:P8}),Q=new M2.TextureLoader,M=["geography","sinolc"].map((m)=>S3($+m+"-first.webp")||$+m+".webp"),D=(m)=>j8((C1)=>G8(m,C1?{cache:"reload"}:void 0)),Y=$==="art/tsinghua/",[N,K,G,O,L,Z,I,W]=await Promise.all([J("geography.json","json"),n2(S0($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:P8}),...M.map(D),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((m)=>D($+m)),Y?D($+"ground-extent.png"):null]),B=new M2.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(B.needsUpdate=!0,W)W.format=M2.RedFormat,W.flipY=!1,W.generateMipmaps=!1,W.minFilter=M2.LinearFilter,W.magFilter=M2.LinearFilter,W.needsUpdate=!0;let S=()=>{},A=new Set;function E(m,C1,O1=!1){if(A.has(m))return;A.add(m),Q.load($+C1,($1)=>{if($1.flipY=!1,$1.generateMipmaps=!1,$1.minFilter=M2.NearestFilter,$1.magFilter=M2.NearestFilter,O1)$1.format=M2.RedFormat;$1.needsUpdate=!0,v[m].value=$1,S()},void 0,()=>A.delete(m))}let{h:V,height:U}=V7(N,K),[q,T,P,z]=N.bounds,y=N.step,x=new Float32Array(V.length*3);for(let m=0;m<N.rows;m++)for(let C1=0;C1<N.cols;C1++){let O1=m*N.cols+C1;x[3*O1]=q+y*C1,x[3*O1+1]=V[O1]/100,x[3*O1+2]=T+y*m}let o=new M2.BufferAttribute(x,3),U1=new Int16Array(V.length*3);for(let m=0;m<N.rows;m++)for(let C1=0;C1<N.cols;C1++){let O1=m*N.cols+C1,$1=C1>0?O1-1:O1,M1=C1<N.cols-1?O1+1:O1,Z2=m>0?O1-N.cols:O1,t1=m<N.rows-1?O1+N.cols:O1,H2=(V[$1]-V[M1])/(100*y*(M1-$1||1)),X2=(V[Z2]-V[t1])/(100*y*((t1-Z2)/N.cols||1)),Q2=Math.hypot(H2,1,X2);U1[3*O1]=Math.round(H2/Q2*32767),U1[3*O1+1]=Math.round(32767/Q2),U1[3*O1+2]=Math.round(X2/Q2*32767)}let H1=new M2.BufferAttribute(U1,3,!0);for(let m of[O,L,Z,I])m.format=M2.RedFormat;for(let m of[G,O,L,Z,I])m.flipY=!1,m.generateMipmaps=!1,m.minFilter=M2.NearestFilter,m.magFilter=M2.NearestFilter,m.needsUpdate=!0;if(M.some((m)=>m.includes("-first.webp")))_3.then(()=>Promise.all(["geography","sinolc"].map((m)=>D($+m+".webp")))).then(([m,C1])=>{C1.format=M2.RedFormat;for(let O1 of[m,C1])O1.flipY=!1,O1.generateMipmaps=!1,O1.minFilter=M2.NearestFilter,O1.magFilter=M2.NearestFilter,O1.needsUpdate=!0;v.cover.value.dispose(),v.sino.value.dispose(),v.cover.value=m,v.sino.value=C1,S()},(m)=>console.warn("Full class rasters",$,m));let p=!1,k=!1,v={...w1,lawnField:{value:B},lawnReady:{value:0},sportCover:{value:I},sportGrain:{value:B},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:B},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new M2.Vector3(1,1,1))},sceneClass:{value:Z},sino:{value:O},evidence:{value:L},compareWater:{value:!1},satellite:{value:B},baseline:{value:0},outlines:{value:!0},cover:{value:G},chm:{value:B},bounds:{value:new M2.Vector4(q,T,P-q,z-T)},base:{value:N.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:W||B}},X1=$==="art/tsinghua/"?{REGIONAL:1}:{},i=new M2.ShaderMaterial({uniforms:v,defines:X1,vertexShader:`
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
    }`}),_1=new M2.Group,D1=72,Z1=[],j1=new Uint32Array((N.cols-1)*(N.rows-1)*6),u=0,K1=new M2.BufferAttribute(j1,1);for(let m=0;m<N.rows-1;m+=D1)for(let C1=0;C1<N.cols-1;C1+=D1){let O1=Math.min(C1+D1,N.cols-1),$1=Math.min(m+D1,N.rows-1),M1=u,Z2=1/0,t1=-1/0;for(let Q2=m;Q2<=$1;Q2++)for(let C2=C1;C2<=O1;C2++){let Q1=Q2*N.cols+C2;if(Z2=Math.min(Z2,V[Q1]),t1=Math.max(t1,V[Q1]),Q2===$1||C2===O1)continue;j1[u++]=Q1,j1[u++]=Q1+N.cols,j1[u++]=Q1+1,j1[u++]=Q1+N.cols,j1[u++]=Q1+N.cols+1,j1[u++]=Q1+1}let H2=new M2.BufferGeometry;H2.setAttribute("position",o),H2.setAttribute("normal",H1),H2.setIndex(K1),H2.setDrawRange(M1,u-M1),H2.boundingBox=new M2.Box3(new M2.Vector3(q+C1*y,Z2/100,T+m*y),new M2.Vector3(q+O1*y,t1/100,T+$1*y)),H2.boundingSphere=H2.boundingBox.getBoundingSphere(new M2.Sphere);let X2=new M2.Mesh(H2,i);Z1.push(X2),_1.add(X2)}let z1=new M2.ShaderMaterial({uniforms:v,defines:{...X1,SOLID:1},vertexShader:i.vertexShader,fragmentShader:i.fragmentShader}),k1=[];for(let m=0;m<N.rows-1;m+=D1)for(let C1=0;C1<N.cols-1;C1+=D1)k1.push([C1,m,Math.min(C1+D1,N.cols-1),Math.min(m+D1,N.rows-1)]);g8.then(()=>s6(G.image)).then((m)=>{if(!m)return;let C1=k1.map(([$1,M1,Z2,t1])=>{let H2=Math.max(0,Math.floor($1/(N.cols-1)*m.width)-1),X2=Math.min(m.width-1,Math.ceil(Z2/(N.cols-1)*m.width)+1),Q2=Math.max(0,Math.floor(M1/(N.rows-1)*m.height)-1),C2=Math.min(m.height-1,Math.ceil(t1/(N.rows-1)*m.height)+1);for(let Q1=Q2>>4;Q1<=C2>>4;Q1++)for(let I1=H2>>4;I1<=X2>>4;I1++)if(!m.full[Q1*m.cols+I1])return!1;return!0});if(!C1.some(Boolean))return;let O1=new M2.Mesh(new M2.BufferGeometry,z1);O1.geometry.setAttribute("position",new M2.Float32BufferAttribute(new Float32Array(9),3)),O1.geometry.setAttribute("normal",new M2.Float32BufferAttribute(new Float32Array(9),3)),O1.frustumCulled=!1,e8(O1,()=>{O1.geometry.dispose(),Z1.forEach(($1,M1)=>{if(C1[M1])$1.material=z1}),S()})}).catch((m)=>console.warn("Ground coverage",m));let E1=new M2.BufferGeometry;E1.setAttribute("position",o),E1.setAttribute("normal",H1),E1.setIndex(K1),E1.boundingBox=Z1.reduce((m,C1)=>m.union(C1.geometry.boundingBox),new M2.Box3),E1.boundingSphere=E1.boundingBox.getBoundingSphere(new M2.Sphere);let N2=new M2.Mesh(E1,i);N2.visible=!1,_1.add(N2);let i1=new Map;function s(m){if(i1.has(m))return i1.get(m);let C1=Math.ceil((N.cols-1)/m),O1=Math.ceil((N.rows-1)/m),$1=new Uint32Array(C1*O1*6),M1=0;for(let t1=0;t1<N.rows-1;t1+=m)for(let H2=0;H2<N.cols-1;H2+=m){let X2=Math.min(H2+m,N.cols-1),Q2=Math.min(t1+m,N.rows-1),C2=t1*N.cols+H2,Q1=t1*N.cols+X2,I1=Q2*N.cols+H2,e=Q2*N.cols+X2;$1[M1++]=C2,$1[M1++]=I1,$1[M1++]=Q1,$1[M1++]=I1,$1[M1++]=e,$1[M1++]=Q1}let Z2=new M2.BufferAttribute($1.subarray(0,M1),1);return i1.set(m,Z2),Z2}return{mesh:_1,height:U,info:N,thematic:v,merge(m,C1=1){let O1=C1===!0?2:C1||1,$1=O1>1?s(O1):K1;if(E1.index!==$1)E1.setIndex($1);if(N2.visible===m)return;N2.visible=m;for(let M1 of Z1)M1.visible=!m},detail(m,C1,O1){if(m<0.6&&!k)k=!0,j8(()=>G8($+"lawn-field.webp",{priority:"low"})).then(($1)=>{$1.format=M2.RedFormat,$1.generateMipmaps=!1,$1.minFilter=M2.LinearFilter,$1.magFilter=M2.LinearFilter,$1.needsUpdate=!0,v.lawnField.value=$1,v.lawnReady.value=1,S()}).catch(()=>{k=!1});if(m>=0.16||v.sportReady.value||p)return;if(!N.sportsBounds?.some(([$1,M1,Z2,t1])=>C1.x+O1>=$1&&C1.x-O1<=Z2&&C1.z+O1>=M1&&C1.z-O1<=t1))return;p=!0,Y0("athletics-grain").then(($1)=>{v.sportGrain.value=$1,v.sportReady.value=1,S()}).catch(()=>{}).finally(()=>{p=!1})},onChange(m){S=m},set(m,C1){if(m==="baseline"&&C1===1)E("satellite","sentinel-rgb.webp");if(m==="canopyHeights"&&C1)E("chm","canopy.png",!0);if((m==="contours"||m==="districtView")&&C1)E("districtTex","districts.png");v[m].value=C1}}}async function s6($){let J=$?.width,Q=$?.height;if(!J||!Q||typeof OffscreenCanvas!=="function")return null;let M=Math.ceil(J/16),D=Math.ceil(Q/16),Y=new Uint8Array(M*D).fill(1),N=128,K=new OffscreenCanvas(J,N),G=K.getContext("2d",{willReadFrequently:!0});if(!G)return null;for(let O=0;O<Q;O+=N){let L=Math.min(N,Q-O);G.clearRect(0,0,J,N),G.drawImage($,0,O,J,L,0,0,J,L);let Z=G.getImageData(0,0,J,L).data;for(let I=0;I<L;I++){let W=(O+I>>4)*M,B=I*J*4;for(let S=0;S<J;S++)if(Z[B+S*4+3]<1)Y[W+(S>>4)]=0}await new Promise((I)=>setTimeout(I,0))}return{width:J,height:Q,cols:M,full:Y}}import*as S2 from"three";var l3="#606160",o3="#6b6d6a",K0={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function f0($,J){if($.length<2)return $;let[Q,M]=J||(([I,W])=>[W[1]-I[1],I[0]-W[0]])([$[0],$.at(-1)]),D=Math.hypot(Q,M),Y=Q/D,N=M/D,K=-N,G=Y,O=0;for(let[I,W]of $)O+=I*Y+W*N;O/=$.length;let L=$.map(([I,W])=>I*K+W*G),Z=[Math.min(...L),Math.max(...L)];if($[0][0]*K+$[0][1]*G>$.at(-1)[0]*K+$.at(-1)[1]*G)Z.reverse();return Z.map((I)=>[O*Y+I*K,O*N+I*G])}function G7($,J,Q=K0.crosswalk.depth,M){let{bar:D,gap:Y}=K0.crosswalk,N=$.at(-1).d,K=Math.floor((N+Y)/(D+Y)),G=(N-(K-1)*(D+Y))/2,O=[];for(let L=0;L<K;L++){let Z=J($,G+L*(D+Y)),[I,W]=M||[Z.nx,Z.nz],B=Q/(2*Math.hypot(I,W));O.push([[-1,1].map((S)=>[Z.x+S*I*B,Z.z+S*W*B]),D])}return O}var r6={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function b0({center:$,direction:J,length:Q,movement:M}){let D=Math.hypot(...J),Y=J[0]/D,N=J[1]/D;return r6[M].map(([K,G])=>[$[0]+Q*(G*Y+K*N),$[1]+Q*(G*N-K*Y)])}function D7($,J){let{band:Q,stroke:M,crossing:D,polygon:Y,guideArrow:N}=J;for(let K of $){let A=function(V,U,q){if(!S.has(V))S.set(V,{type:U,points:[]});S.get(V).points.push(q)},E=function(V=new Set){for(let[U,q]of S)if(!V.has(U)){if(q.points.length>=2)M(q.type,q.points);S.delete(U)}},G=K.sections,O=K.axis==="x",L=K.name==="成府路",Z=(V,U)=>O?[V,U]:[U,V],I=(V)=>K.openings.some(([U,q])=>V>=U&&V<=q),W=(V,U,q)=>{let[T,P,z,y,x]=V;return Z(T,U<0?P+(z-P)*q:y+(x-y)*q)};for(let V of K.links){let U=V.kind==="footway",q=V.kind==="cycleway";J.link(V.points,U?2.2:q?3.3:V.kind==="service"?4.2:6,U?"#b9b2a2":o3,U?2:1)}let B=(V,U)=>K.shoulderOpenings[V].some(([q,T])=>U>=q&&U<=T),S=new Map;for(let V=0;V<G.length;V++){let x=function(o,U1,H1){y.add(o),A(o,U1,H1)},[U,q,T,P,z]=G[V];if(V){let[o,U1,H1,p,k]=G[V-1],v=(U+o)/2,X1=(i,_1,D1,Z1,j1,u,K1)=>Q(Z(o,i),Z(o,_1),Z(U,D1),Z(U,Z1),j1,u,K1);X1(U1,k,z,q,l3,0.09,1);{if(!I(v)&&(p-H1>0.45||P-T>0.45)){if(X1(H1,p,P,T,L?"#b5b2a5":"#7b9055",0.115,L?2:5),!L&&p-H1>1.2&&P-T>1.2)X1(H1,H1+0.2,T+0.2,T,"#b7b2a3",0.125,0),X1(p-0.2,p,P,P-0.2,"#b7b2a3",0.125,0)}if(!O&&!B(1,v)){let i=(_1)=>_1<135?1.15+0.8*Math.max(0,(_1+460)/595):2.1;X1(k,k+i(o),z+i(U),z,"#b8ad9c",0.074,2)}else if(L)for(let i of[-1,1]){if(B(i<0?0:1,v))continue;let _1=i<0?U1:k,D1=i<0?q:z;X1(_1,_1+i*1.5,D1+i*1.5,D1,"#a4a58a",0.092,1),X1(_1+i*1.5,_1+i*4.7,D1+i*4.7,D1+i*1.5,"#999a93",0.087,1)}}}if(I(U)){E();continue}let y=new Set;if(P-T<0.45)x("center","opposing",Z(U,(P+T)/2));for(let o of[-1,1]){let U1=o<0?q:z;if(!B(o<0?0:1,U))x("edge"+o,"edge",Z(U,U1-o*0.28));if(K.dividedRuns.some(([p,k,v])=>p===o&&U>=k&&U<=v)){let p=K.dividedLanes;for(let k=1;k<p;k++)x(o+"lane"+k,"lane",W(G[V],o,k/p))}else if(O)x("cycle"+o,"edge",Z(U,U1-o*2.65));if(V%22===12){let p=(O?1:-1)*o;N(W(G[V],o,0.5),O?[p,0]:[0,p])}}E(y)}E();for(let V of K.crossingStations){let U=G.findIndex((x)=>x[0]>=V);if(U<=0)continue;let q=G[U-1],T=G[U],P=(V-q[0])/(T[0]-q[0]),z=(x)=>q[x]+P*(T[x]-q[x]),y=z(3)-z(2)>1?[[z(1),z(2)],[z(3),z(4)]]:[[z(1),z(4)]];for(let[x,o]of y)D([Z(V,x+0.25),Z(V,o-0.25)],4);for(let x of[-1,1]){let o=(O?1:-1)*x,U1=V-o*4.1,H1=x<0?z(1):z(3),p=x<0?z(2):z(4);M("stop",[Z(U1,H1+0.25),Z(U1,p-0.25)])}}if(!O){let V=G.find((z)=>z[0]>=144),U=G.find((z)=>z[0]>=168),q=(V[2]+V[3])/2,T=(U[2]+U[3])/2,P=(z)=>Z(V[0]+(U[0]-V[0])*z,q+(T-q)*z);for(let z=1;z<11;z++){let y=z/11,[x,o]=P(y),U1=y*1.75;Y([[x-U1,o+0.85],[x+U1,o-0.85],[x+U1,o-0.55],[x-U1,o+1.15]],"#e2decd",0.158)}}}}function I7($,J){let{stroke:Q,polygon:M,profile:D,atDistance:Y,flat:N,quad:K,beam:G}=J;for(let O of $.edges)Q("seam",O);for(let O of $.observedEdges)Q("curbJoint",O);for(let O of $.parking)M(O.ring,"#96948b",0.074);for(let O of $.bikes)M(O.ring,"#b2aa9b",0.074);for(let O of $.parking)for(let L of O.rows)Q("parking",L);for(let O of $.bikes)for(let[L,Z]of O.rows){let I=N(...L,0.73),W=N(...Z,0.73);G(N(...L,0.07),I,0.052,"#827e72"),G(I,W,0.052,"#a29e92"),G(W,N(...Z,0.07),0.052,"#827e72")}for(let O of $.stairs){let L=D(O.points,1.25),Z=L.at(-1).d,I=O.count||Math.max(2,Math.round(Z/0.43)),W=(A,E)=>[-1,1].map((V)=>N(A.x+V*A.nx*O.width/2,A.z+V*A.nz*O.width/2,E)),B=W(L[0],0.085),S;for(let A=1;A<=I;A++){let E=W(Y(L,A*Z/I),0.085),V=Math.max(...[...B,...E].map((q)=>q[1])),U=([q,,T],P)=>[q,P,T];if(K(U(B[0],V),U(B[1],V),U(E[1],V),U(E[0],V),A%2?"#b1aa97":"#b9b19e"),S!==void 0)K(U(B[0],S),U(B[1],S),U(B[1],V),U(B[0],V),"#948d7c");S=V,B=E}}for(let O of $.fixtures){let[L,Z]=O.p;if(O.type==="bollard"){G(N(L,Z,0.04),N(L,Z,0.85),0.18,"#787971");continue}let[I,W]=O.dir,B=(S,A,E)=>N(L+S*I-A*W,Z+S*W+A*I,E);if(G(B(-3.4,0,0),B(-3.4,0,2.9),0.12,"#6f777a"),K(B(-3.4,-0.05,1.7),B(-3.4,0.55,1.7),B(-3.4,0.55,2.85),B(-3.4,-0.05,2.85),"#c9cfd2"),G(B(-3.4,0.25,2.86),B(-3.4,0.25,2.98),0.62,"#3f6f9a"),O.shelter){for(let U of[-2.8,0,2.8])G(B(U,0.95,0),B(U,0.95,2.55),0.1,"#737a7d"),G(B(U,-0.19999999999999998,0),B(U,-0.19999999999999998,2.55),0.08,"#737a7d");let V=(U,q,T)=>B(U,q,T);K(V(-3.1,-0.6,2.75),V(3.1,-0.6,2.75),V(3.1,1.2,2.75),V(-3.1,1.2,2.75),"#c8cbca"),K(V(-3.1,-0.6,2.55),V(3.1,-0.6,2.55),V(3.1,1.2,2.55),V(-3.1,1.2,2.55),"#8e9394");for(let[U,q,T,P]of[[-3.1,-0.6,3.1,-0.6],[-3.1,1.2,3.1,1.2],[-3.1,-0.6,-3.1,1.2],[3.1,-0.6,3.1,1.2]])K(V(U,q,2.55),V(T,P,2.55),V(T,P,2.75),V(U,q,2.75),"#aeb2b2");K(B(-2.8,0.95,0.25),B(2.8,0.95,0.25),B(2.8,0.95,2.2),B(-2.8,0.95,2.2),"#93a3a6");for(let U of[0.83,1.0699999999999998])K(B(2.15,U,0.1),B(2.8,U,0.1),B(2.8,U,2.1),B(2.15,U,2.1),"#d9dcd4");K(B(2.15,0.83,2.1),B(2.8,0.83,2.1),B(2.8,1.0699999999999998,2.1),B(2.15,1.0699999999999998,2.1),"#9ea3a3")}if(O.bench||O.shelter)G(B(-1.6,0.55,0.46),B(1.6,0.55,0.46),0.38,"#8a8f90")}}var W3="#eee9d9",_7="#c7c6b6",y0=new Map;function F8($){if(!y0.has($))y0.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return y0.get($)}var h0=l3,a6="#999791";async function O7(){let $=S3("art/environment/city-first.webp"),[J,Q,M,D]=await Promise.all([n2("art/3d/surfaces.json",{fetcher:P8}),n2("data/zhongguancun-avenue.json",{fetcher:P8}),j8((K)=>G8($||"art/environment/city-preview.webp?v=16200",K?{cache:"reload"}:void 0)),j8((K)=>G8("art/environment/city-land.webp?v=3",K?{cache:"reload"}:void 0))]);M.anisotropy=4,w1.envCityMap.value=M,M.userData.standIn=Boolean($),w1.envLandMap.value=D;let Y=(K)=>n2(K,{read:"blob"}).then((G)=>new Response(G.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),N=g8.then(()=>Promise.all([Y("art/3d/paving.bin.gz"),Y("art/3d/bridge-decks.bin.gz"),n2("art/3d/footbridges.json")])).then(([K,G,O])=>({packed:K,deckBuffer:G,footbridges:O}));return{data:J,avenue:Q,context:M,heavy:N}}function F7($,J,Q,M,{data:D,avenue:Y,context:N,heavy:K},G){let O=N,L=M,Z=new S2.Group,I=new S2.Group,W=new S2.Group,B=new Map;$.add(Z,I),W.visible=!1,Z.add(W);let[S,A,E,V]=Q3,U=new S2.PlaneGeometry(E-S,V-A,180,150);U.rotateX(-Math.PI/2),U.translate((E+S)/2,0,(A+V)/2);let q=U.attributes.position;for(let v=0;v<q.count;v++)q.setY(v,M(q.getX(v),q.getZ(v))-0.7);let T=new S2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${Q8}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),P=new S2.Mesh(U,T);P.renderOrder=i5,$.add(P);let z=!1,y=0;if(O.userData.standIn)_3.then(()=>j8(()=>G8("art/environment/city-preview.webp?v=16200"))).then((v)=>{if(v.anisotropy=4,w1.envCityMap.value===O)w1.envCityMap.value=v,Q();O.dispose(),O=v},(v)=>console.warn("City map",v));function x(v){let X1=f2().textureSize>=1024?6:3;if(z||v>X1||Date.now()<y)return;z=!0,j3.then(()=>G8("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((i)=>{i.anisotropy=4,w1.envCityMap.value=i,O.dispose(),Q()},()=>{z=!1,y=Date.now()+30000})}let o=[],U1=!1,p={data:D,roads:Z,sports:I,outer:P,guide:W,detail:x,setWide:(v)=>{U1=v;for(let X1 of o)X1.setWide(v)}};Promise.all([K,t8()]).then(([v])=>N3(()=>k(v))).catch((v)=>console.error("Campus surfaces",v));function k({packed:v,deckBuffer:X1,footbridges:i}){function _1(C,w,b,g,c,N1=0,R1=null){let d=C.id+":"+Math.floor(w[0]/175)+","+Math.floor(w[2]/175),W1=B.get(d);if(!W1)W1={group:C,p:[],c:[],k:[],a:[]},B.set(d,W1);if(W1.p.push(...w,...b,...g),W1.c.push(...c,...c,...c),W1.k.push(N1,N1,N1),C===I)W1.a.push(...R1?R1.flat():[0,0,0,0,0,0,0,0,0])}function D1(C,w,b){return[C,L(C,w)+b,w]}function Z1(C,w,b,g,c,N1,R1=0,d=null){_1(C,w,b,g,N1,R1,d&&[d[0],d[1],d[2]]),_1(C,w,g,c,N1,R1,d&&[d[0],d[2],d[3]])}let j1={groundExtent:G?.groundExtent??{value:null},extentBounds:G?.bounds??{value:new S2.Vector4(0,0,1,1)}},u=2,K1={value:0},z1=new S2.Vector2,k1=(C)=>new S2.ShaderMaterial({side:S2.DoubleSide,uniforms:{...J.thematic,...j1,...C?{linePixel:K1}:{}},defines:{...G?.groundExtent?{GROUND_EXTENT:1}:{},...C?{LINES:1}:{}},...C?{transparent:!0,depthWrite:!1,blending:S2.CustomBlending,blendEquation:S2.AddEquation,blendSrc:S2.SrcAlphaFactor,blendDst:S2.OneMinusSrcAlphaFactor,blendSrcAlpha:S2.ZeroFactor,blendDstAlpha:S2.OneFactor}:{},vertexShader:`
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
    ${Q8}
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
    }`}),E1=k1(!1),N2=k1(!0);function i1(C,w,b){if(!b.isOrthographicCamera){K1.value=0;return}let g=C.getRenderTarget(),c=g?g.height:C.getDrawingBufferSize(z1).y;K1.value=(b.top-b.bottom)/b.zoom/Math.max(1,c)}function s(C,w=2.4){let b=[],g=0;for(let c=1;c<C.length;c++){let[N1,R1]=C[c-1],[d,W1]=C[c],q1=d-N1,m1=W1-R1,s1=Math.hypot(q1,m1);if(s1<0.003)continue;let T1=Math.ceil(s1/w);for(let o1=0;o1<T1;o1++)b.push([N1+q1*o1/T1,R1+m1*o1/T1,g+s1*o1/T1]);g+=s1}if(g)b.push([...C.at(-1),g]);return b.map(([c,N1,R1],d)=>{let W1=b[Math.max(0,d-1)],q1=b[Math.min(b.length-1,d+1)],m1=q1[0]-W1[0],s1=q1[1]-W1[1],T1=Math.hypot(m1,s1)||1;return{x:c,z:N1,d:R1,nx:-s1/T1,nz:m1/T1}})}function m(C,w,b){let g=C.x+w*C.nx,c=C.z+w*C.nz;return[g,b===null?L(g,c):b,c]}function C1(C,w,b){let g={};for(let c of["x","z","nx","nz","d"])g[c]=C[c]+(w[c]-C[c])*b;return g}function O1(C,w,b,g,c,N1,R1=0,d=null){let W1=F8(c);for(let q1=1;q1<w.length;q1++){let m1=w[q1-1],s1=w[q1];if(s1.d<=m1.d)continue;for(let T1=m1.d;T1<s1.d-0.00001;){let o1=d?d[0]+d[1]:1,L1=T1-Math.floor((T1+0.0000001)/o1)*o1,Y2=!d||L1<d[0]-0.0000001,U2=d?Math.min(s1.d,T1-L1+(Y2?d[0]:o1)):s1.d;if(Y2){let q2=C1(m1,s1,(T1-m1.d)/(s1.d-m1.d)),F2=C1(m1,s1,(U2-m1.d)/(s1.d-m1.d)),$2=[[q2,-1],[q2,1],[F2,1],[F2,-1]],L2=$2.map(([E2,W2])=>{let l2=m(E2,b+W2*g/2,null);return l2[1]+=N1,l2});Z1(C,...L2,W1,R1,C===I?$2.map(([E2,W2])=>[E2.nx*W2*g/2,0,E2.nz*W2*g/2]):null)}T1=U2}}}function $1(C,w,b,g,c){let N1=new S2.Vector3(...w),R1=new S2.Vector3(...b),d=R1.clone().sub(N1).normalize(),W1=new S2.Vector3().crossVectors(d,Math.abs(d.y)>0.9?new S2.Vector3(1,0,0):new S2.Vector3(0,1,0)).normalize().multiplyScalar(g/2),q1=new S2.Vector3().crossVectors(d,W1).normalize().multiplyScalar(g/2),m1=(L1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([Y2,U2])=>L1.clone().addScaledVector(W1,Y2).addScaledVector(q1,U2).toArray()),s1=m1(N1),T1=m1(R1),o1=F8(c);for(let L1=0;L1<4;L1++)Z1(C,s1[L1],s1[(L1+1)%4],T1[(L1+1)%4],T1[L1],o1);Z1(C,...T1,o1)}let M1=new DataView(v);for(let C=0;C<M1.byteLength;C+=14){let w=M1.getUint16(C+12,!0),b=[0,4,8].map((g)=>D1(M1.getInt16(C+g,!0)/16,M1.getInt16(C+g+2,!0)/16,0.032));_1(Z,...b,F8(w===1?o3:w===4?"#a09b90":a6),w)}let Z2=Y.sections,t1=[Z2[0][0]-4,Z2.at(-1)[0]+4],H2=(C,w)=>{if(w<t1[0]||w>t1[1])return!1;let b=Z2[Math.max(0,Math.min(Z2.length-1,Math.round((w-Z2[0][0])/2)))];return C>b[1]+0.6&&C<b[3]-0.6},X2=new DataView(X1);for(let C=0;C<X2.byteLength;C+=40){if(X2.getUint8(C+39))continue;let w=[0,12,24].map((c)=>[0,4,8].map((N1)=>X2.getFloat32(C+c+N1,!0))),b=[36,37,38].map((c)=>X2.getUint8(C+c)),g=b[0]===119&&b[1]===122&&b[2]===118;if(!g&&w.every(([c,,N1])=>H2(c,N1)))continue;_1(Z,...w,g?F8(w[0][0]>380?l3:o3):b.map((c)=>c/255),g?1:0)}function Q2(C,w){let b=1;while(b<C.length-1&&C[b].d<w)b++;let g=C[b-1],c=C[b];return C1(g,c,S2.MathUtils.clamp((w-g.d)/(c.d-g.d),0,1))}function C2(C,w,b=0){let g=K0[C];O1(Z,w,b,g.width,g.color||W3,g.lift??0.158,0,g.pattern)}function Q1(C,w,b){for(let[g,c]of G7(s(f0(C,b),1),Q2,w,b))O1(Z,s(g,1),0,c,"#dedbcc",0.162)}function I1(C,w,b){let g=S2.ShapeUtils.triangulateShape(C.map(([c,N1])=>new S2.Vector2(c,N1)),[]);for(let c of g)_1(Z,...c.map((N1)=>D1(...C[N1],b)),F8(w))}let e=Y.sections,f1=(C)=>Y.openings.some(([w,b])=>C>=w&&C<=b),K2=(C,w)=>(C??Y.openings).some(([b,g])=>w>=b&&w<=g);function d1(C,w,b){return D1(C,w,b)}function P2(C,w){if(w<e[0][0]||w>e.at(-1)[0])return!1;let b=Math.min(e.length-1,Math.round((w-e[0][0])/2));return C>=e[b][1]-0.45&&C<=e[b][3]+0.45}function V2(C,w){let b=C.findIndex((R1)=>R1[0]>=w);if(b<=0)return b===0?C[0]:C.at(-1);let g=C[b-1],c=C[b],N1=(w-g[0])/(c[0]-g[0]);return g.map((R1,d)=>R1+(c[d]-R1)*N1)}let a1=Y.junction.verges;for(let C=1;C<e.length;C++){let[w,b,,g]=e[C-1],[c,N1,,R1]=e[C];if(w<a1[0][0]||c>a1.at(-1)[0]||f1((w+c)/2))continue;let[,d,W1]=V2(a1,w),[,q1,m1]=V2(a1,c);for(let[s1,T1,o1,L1]of[[d,b,N1,q1],[g,W1,m1,R1]])Z1(Z,D1(s1,w,0.052),D1(T1,w,0.052),D1(o1,c,0.052),D1(L1,c,0.052),F8("#9a958b"),2)}let I2=(C)=>{let w=e[0][0],b=e.at(-1)[0],g=[];return C.forEach((c,N1)=>{let R1=C[N1-1];if(R1){for(let d of R1[1]<c[1]?[w,b]:[b,w])if((R1[1]-d)*(c[1]-d)<0)g.push([R1[0]+(c[0]-R1[0])*(d-R1[1])/(c[1]-R1[1]),d])}if(c[1]>=w&&c[1]<=b)g.push(c)}),g};for(let C of Y.sides){let w=I2(C.points);if(w.length<2)continue;let b=s(w,1.7),g=C.kind==="footway",c=C.kind==="cycleway";O1(Z,b,0,g?2.45:c?3.1:4.4,g?"#9c968c":h0,0.067,g?2:1)}for(let C=1;C<e.length;C++){let[w,b,g,c]=e[C-1],[N1,R1,d,W1]=e[C],q1=(s1,T1,o1,L1,Y2,U2,q2)=>{let F2=Math.max(1,Math.ceil(Math.max(Math.abs(T1-s1),Math.abs(o1-L1))/2));for(let $2=0;$2<F2;$2++){let L2=$2/F2,E2=($2+1)/F2;Z1(Z,d1(s1+(T1-s1)*L2,w,Y2),d1(s1+(T1-s1)*E2,w,Y2),d1(L1+(o1-L1)*E2,N1,Y2),d1(L1+(o1-L1)*L2,N1,Y2),F8(U2),q2)}};q1(b,g,d,R1,0.09,h0,1),q1(g,c,W1,d,0.09,h0,1);let m1=(w+N1)/2;if(!K2(Y.medianGaps,m1))q1(g-0.22,g+0.22,d+0.22,d-0.22,0.16,"#c2baa1",0);if(!K2(Y.kerbOpenings?.west,m1))q1(b-0.16,b+0.1,R1+0.1,R1-0.16,0.12,"#a8a596",0);if(!K2(Y.kerbOpenings?.east,m1))q1(c-0.1,c+0.16,W1+0.16,W1-0.1,0.12,"#a8a596",0);if(C%28===0&&!f1(w))for(let[s1,T1]of[[(b+g)/2,1],[(g+c)/2,-1]]){let o1=(Y2,U2)=>D1(s1+U2,w+T1*Y2,0.18),L1=F8("#afd6d9");Z1(W,o1(-1.9,-0.18),o1(-1.9,0.18),o1(0.3,0.18),o1(0.3,-0.18),L1),_1(W,o1(0.3,-0.72),o1(0.3,0.72),o1(2,0),L1)}}function b2(C){let w=Y.openings.find(([c,N1])=>C>=c&&C<=N1),[b,g]=w?[w[0]-20,w[1]+20]:[C-12,C+12];return[V2(e,g)[2]-V2(e,b)[2],g-b]}for(let C of Y.markings)if(C.type==="crosswalk"){let w=C.points.reduce((b,g)=>b+g[1],0)/C.points.length;Q1(C.points,C.depth,b2(w))}else if(C.type==="arrow")I1(b0(C),W3,0.16);else C2(C.type,s(C.points,1.4));let X8={profile:s,atDistance:Q2,flat:D1,crossing:Q1,polygon:I1,link:(C,w,b,g)=>O1(Z,s(C,1.8),0,w,b,0.068,g),stroke:(C,w)=>C2(C,s(w,1.4)),beam:(C,w,b,g)=>$1(Z,C,w,b,g),quad:(C,w,b,g,c)=>Z1(Z,C,w,b,g,F8(c)),band:(C,w,b,g,c,N1,R1)=>{let d=Math.max(1,Math.ceil(Math.max(Math.hypot(w[0]-C[0],w[1]-C[1]),Math.hypot(b[0]-g[0],b[1]-g[1]))/2)),W1=(q1,m1,s1)=>D1(q1[0]+(m1[0]-q1[0])*s1/d,q1[1]+(m1[1]-q1[1])*s1/d,N1);for(let q1=0;q1<d;q1++)Z1(Z,W1(C,w,q1),W1(C,w,q1+1),W1(g,b,q1+1),W1(g,b,q1),F8(c),R1)},guideArrow:(C,w)=>{let b=b0({center:C,direction:w,length:3.6,movement:"through"}),g=S2.ShapeUtils.triangulateShape(b.map(([c,N1])=>new S2.Vector2(c,N1)),[]);for(let c of g)_1(W,...c.map((N1)=>D1(...b[N1],0.18)),F8("#afd6d9"))}},H=(C)=>C.reduce((w,b,g)=>g?w+Math.hypot(b[0]-C[g-1][0],b[1]-C[g-1][1]):0,0);D7(D.citySections.map((C)=>({...C,links:C.links.filter((w)=>w.kind!=="cycleway"||H(w.points)>=12)})),X8),I7(D.campusStreets,X8);function F(C,w){return D.citySections.some((b)=>{let[g,c]=b.axis==="x"?[C,w]:[w,C];if(g<b.sections[0][0]||g>b.sections.at(-1)[0])return!1;let[,N1,,,R1]=V2(b.sections,g);return c>=N1-1&&c<=R1+1&&b.crossingStations.some((d)=>Math.abs(d-g)<9)})}function f(C,w){return D.citySections.some((b)=>{let[g,c]=b.axis==="x"?[C,w]:[w,C];if(g<b.sections[0][0]||g>b.sections.at(-1)[0])return!1;let[,N1,,,R1]=V2(b.sections,g);return c>=N1-6&&c<=R1+6})}let B1=Y.markings.filter((C)=>C.type==="crosswalk").map((C)=>{let w=C.points.reduce((b,g)=>b+g[1],0)/C.points.length;return f0(C.points,b2(w))}),t=(C,w)=>B1.some(([b,g])=>{let c=g[0]-b[0],N1=g[1]-b[1],R1=Math.max(0,Math.min(1,((C-b[0])*c+(w-b[1])*N1)/(c*c+N1*N1)));return Math.hypot(b[0]+c*R1-C,b[1]+N1*R1-w)<5});for(let{p:C,axis:w,width:b,marked:g}of D.crossings){let[c,N1]=C,[R1,d]=w,W1=-d,q1=R1;if(P2(c,N1)||t(c,N1)||F(c,N1)||g==="location only"&&f(c,N1))continue;Q1([[c-W1*b/2,N1-q1*b/2],[c+W1*b/2,N1+q1*b/2]],3.3)}for(let C of D.imagePaint.filter((w)=>!P2(...w.points[0])))O1(Z,s(C.points),0,C.width,C.color,0.121);for(let[,C]of D.curbs){let w=s(C,1);for(let b=1;b<w.length;b++){let g=w[b-1],c=w[b];$1(Z,[g.x,L(g.x,g.z)+0.12,g.z],[c.x,L(c.x,c.z)+0.12,c.z],0.145,"#bab6a6")}}let a=[];for(let{p:C,axis:w,width:b}of D.signals){if(a.some((q1)=>Math.hypot(q1[0]-C[0],q1[1]-C[1])<9))continue;a.push(C);let[g,c]=w,N1=C[1]+g*(b/2+0.8),R1=C[0]-c*(b/2+0.8);if(P2(...C)){let[,q1,,m1]=V2(e,N1);R1=c>0?q1-0.7:m1+0.7}let d=L(R1,N1);$1(Z,[R1,d,N1],[R1,d+4.5,N1],0.14,_7);let W1=[R1+c*2.8,d+4.35,N1-g*2.8];$1(Z,[R1,d+4.35,N1],W1,0.13,_7),$1(Z,[W1[0],W1[1]-0.72,W1[2]],W1,0.3,"#404845");for(let q1=0;q1<3;q1++){let m1=[W1[0]-g*0.17,W1[1]-0.13-0.23*q1,W1[2]-c*0.17];$1(Z,m1,[m1[0]-g*0.05,m1[1],m1[2]-c*0.05],0.13,["#ad7465","#a79764","#688b75"][q1])}}let G1=M,b1={walk:F8("#8f928e"),fascia:F8("#bec1c0"),soffit:F8("#959a9a"),panel:F8("#c9cbc8"),inner:F8("#b3b5b2"),rail:"#7d878b",pier:"#c2bfb7",tread:F8("#aaa79e"),riser:F8("#8e8b83")},p1=0.9,h1=1.15,l1=(C,w,b)=>[C[0]+w[0]*b,C[1]+w[1]*b],n=(C,w)=>{let b=w[0]-C[0],g=w[1]-C[1],c=Math.hypot(b,g)||1;return[b/c,g/c]},J1=(C,w)=>[C[0],w,C[1]];function n1(C,w,b,g,c){let N1=[c[0]*0.08,c[1]*0.08],d=[C[0]-N1[0],C[1]-N1[1]],W1=[w[0]-N1[0],w[1]-N1[1]],q1=[C[0]+N1[0],C[1]+N1[1]],m1=[w[0]+N1[0],w[1]+N1[1]];Z1(Z,J1(q1,b-p1*0.5),J1(m1,g-p1*0.5),J1(m1,g+0.3),J1(q1,b+0.3),b1.panel),Z1(Z,J1(d,b),J1(W1,g),J1(W1,g+0.3),J1(d,b+0.3),b1.inner),Z1(Z,J1(q1,b+0.3),J1(m1,g+0.3),J1(W1,g+0.3),J1(d,b+0.3),b1.panel);let s1=Math.hypot(w[0]-C[0],w[1]-C[1]),T1=Math.max(1,Math.round(s1/1.5));for(let o1=0;o1<=T1;o1++){let L1=o1/T1,Y2=b+(g-b)*L1,U2=C[0]+(w[0]-C[0])*L1,q2=C[1]+(w[1]-C[1])*L1;$1(Z,[U2,Y2+0.3,q2],[U2,Y2+h1,q2],0.06,b1.rail)}for(let o1 of[0.7,h1])$1(Z,[C[0],b+o1,C[1]],[w[0],g+o1,w[1]],o1===h1?0.07:0.045,b1.rail)}function O2(C,w,b,g,c,N1=[!0,!0],R1=p1){let d=n(C,w),W1=[-d[1],d[0]],q1=c/2,m1=[C[0]+W1[0]*q1,C[1]+W1[1]*q1],s1=[C[0]-W1[0]*q1,C[1]-W1[1]*q1],T1=[w[0]+W1[0]*q1,w[1]+W1[1]*q1],o1=[w[0]-W1[0]*q1,w[1]-W1[1]*q1];Z1(Z,J1(m1,b),J1(T1,g),J1(o1,g),J1(s1,b),b1.walk),Z1(Z,J1(m1,b-R1),J1(T1,g-R1),J1(o1,g-R1),J1(s1,b-R1),b1.soffit);for(let[L1,Y2]of[[m1,T1],[s1,o1]])Z1(Z,J1(L1,b),J1(Y2,g),J1(Y2,g-R1),J1(L1,b-R1),b1.fascia);if(N1[0])n1(m1,T1,b,g,W1);if(N1[1])n1(s1,o1,b,g,[-W1[0],-W1[1]])}function d2(C,w,b,g,c=p1){let N1=[-w[1],w[0]],R1=g/2,d=[C[0]+N1[0]*R1,C[1]+N1[1]*R1],W1=[C[0]-N1[0]*R1,C[1]-N1[1]*R1];return Z1(Z,J1(d,b),J1(W1,b),J1(W1,b-c),J1(d,b-c),b1.fascia),[d,W1]}function T2(C,w,b=0.7){let g=G1(C[0],C[1]);if(w-g<0.3)return;$1(Z,[C[0],g,C[1]],[C[0],w,C[1]],b,b1.pier)}for(let C of i?.bridges||[]){let w=C.width,b=-1/0;for(let d of C.decks)for(let W1=1;W1<d.length;W1++)for(let q1=0;q1<=1;q1+=0.05){let m1=d[W1-1][0]+(d[W1][0]-d[W1-1][0])*q1,s1=d[W1-1][1]+(d[W1][1]-d[W1-1][1])*q1;b=Math.max(b,G1(m1,s1))}let g=b+5+p1,c=(d)=>d[0].toFixed(1)+","+d[1].toFixed(1),N1=new Map;for(let d of C.flights){if(!N1.has(c(d.at)))N1.set(c(d.at),[]);N1.get(c(d.at)).push(d)}let R1=new Map;for(let d of C.decks)for(let W1 of[d[0],d.at(-1)])R1.set(c(W1),(R1.get(c(W1))||0)+1);for(let d of C.decks)for(let W1=1;W1<d.length;W1++){let q1=d[W1-1],m1=d[W1],s1=n(q1,m1),T1=[-s1[1],s1[0]],o1=[!1,!1];for(let[L1,Y2,U2]of[[q1,-1,!0],[m1,1,!1]]){if(U2?W1!==1:W1!==d.length-1)continue;let q2=N1.get(c(L1))||[],F2=R1.get(c(L1))>1,$2=q2.length?Math.max(...q2.map((W2)=>W2.width))+0.3:F2?w/2:0.4,L2=l1(L1,s1,Y2*$2);if(O2(U2?L2:L1,U2?L1:L2,g,g,w,[!q2.some((W2)=>W2.dir[0]*T1[0]+W2.dir[1]*T1[1]>0.5),!q2.some((W2)=>W2.dir[0]*T1[0]+W2.dir[1]*T1[1]<-0.5)]),!F2){let[W2,l2]=d2(L2,s1,g,w);if(!q2.some((v2)=>v2.dir[0]*s1[0]*Y2+v2.dir[1]*s1[1]*Y2>0.5))n1(W2,l2,g,g,[s1[0]*Y2,s1[1]*Y2])}let E2=G1(L1[0],L1[1]);$1(Z,[L1[0]-T1[0]*w*0.25,E2,L1[1]-T1[1]*w*0.25],[L1[0]-T1[0]*w*0.25,g-p1,L1[1]-T1[1]*w*0.25],0.8,b1.pier),$1(Z,[L1[0]+T1[0]*w*0.25,E2,L1[1]+T1[1]*w*0.25],[L1[0]+T1[0]*w*0.25,g-p1,L1[1]+T1[1]*w*0.25],0.8,b1.pier),$1(Z,[L1[0]-T1[0]*w*0.42,g-p1-0.35,L1[1]-T1[1]*w*0.42],[L1[0]+T1[0]*w*0.42,g-p1-0.35,L1[1]+T1[1]*w*0.42],0.7,b1.pier)}if(O2(q1,m1,g,g,w),W1<d.length-1){let L1=w/2,Y2=m1,U2=[[-L1,-L1],[L1,-L1],[L1,L1],[-L1,L1]].map(([q2,F2])=>[Y2[0]+s1[0]*q2+T1[0]*F2,Y2[1]+s1[1]*q2+T1[1]*F2]);Z1(Z,...U2.map((q2)=>J1(q2,g+0.004)),b1.walk),Z1(Z,...U2.map((q2)=>J1(q2,g-p1)),b1.soffit)}}for(let d of C.flights){let{dir:W1,width:q1}=d,m1=C.decks.find((g2)=>c(g2[0])===c(d.at)||c(g2.at(-1))===c(d.at)),s1=m1?c(m1[0])===c(d.at)?n(m1[1],m1[0]):n(m1.at(-2),m1.at(-1)):W1,o1=Math.abs(W1[0]*-s1[1]+W1[1]*s1[0])>0.5?l1(l1(d.at,s1,q1/2+0.15),W1,w/2):l1(d.at,W1,q1+0.3),L1=l1(o1,W1,14),Y2=g-G1(L1[0],L1[1]),U2=Math.max(4,Math.round(Y2/0.155)),q2=Y2/U2,F2=0.3,$2=Math.floor(U2/2),L2=1.6,E2=(g2)=>g2*F2+(g2>$2?L2-F2:0),W2=[-W1[1],W1[0]],l2=q1/2,v2=(g2,o2,y2)=>[o1[0]+W1[0]*g2+W2[0]*l2*y2,o2,o1[1]+W1[1]*g2+W2[1]*l2*y2];for(let g2=0;g2<U2;g2++){let o2=g-(g2+1)*q2,y2=E2(g2),p8=g2===$2-1?E2(g2)+L2:E2(g2)+F2;Z1(Z,v2(y2,o2+q2,-1),v2(y2,o2+q2,1),v2(y2,o2,1),v2(y2,o2,-1),b1.riser),Z1(Z,v2(y2,o2,-1),v2(y2,o2,1),v2(p8,o2,1),v2(p8,o2,-1),b1.tread)}let K8=E2(U2-1)+F2;for(let g2 of[-1,1]){let o2=[o1[0]+W2[0]*l2*g2,o1[1]+W2[1]*l2*g2],y2=[o2[0]+W1[0]*K8,o2[1]+W1[1]*K8];Z1(Z,J1(o2,g),J1(y2,g-Y2+q2),J1(y2,g-Y2-0.35),J1(o2,g-0.75),b1.fascia),n1(o2,y2,g,g-Y2+q2,[W2[0]*g2,W2[1]*g2])}Z1(Z,v2(0,g-0.75,-1),v2(0,g-0.75,1),v2(K8,g-Y2-0.35,1),v2(K8,g-Y2-0.35,-1),b1.soffit);let I8=l1(o1,W1,E2($2)+L2/2);T2(I8,g-Y2/2-0.3,0.5)}for(let d of C.ramps){let{points:W1,width:q1}=d,m1=[0];for(let L1=1;L1<W1.length;L1++)m1.push(m1[L1-1]+Math.hypot(W1[L1][0]-W1[L1-1][0],W1[L1][1]-W1[L1-1][1]));let s1=G1(...W1.at(-1))+0.05,T1=m1.at(-1),o1=(L1)=>g+(s1-g)*L1/T1;for(let L1=1;L1<W1.length;L1++){let Y2=W1[L1-1],U2=W1[L1],q2=o1(m1[L1-1]),F2=o1(m1[L1]),$2=Math.max(0.45,Math.min(p1,Math.min(q2,F2)-G1(...U2)));if(O2(Y2,U2,q2,F2,q1,[!0,!0],Math.min(q2,F2)-Math.max(G1(...Y2),G1(...U2))<1.6?Math.max(q2,F2)-Math.min(G1(...Y2),G1(...U2)):$2),L1<W1.length-1){let L2=n(Y2,U2),E2=U2,W2=q1/2,l2=[[E2[0]-L2[0]*W2-L2[1]*W2,E2[1]-L2[1]*W2+L2[0]*W2],[E2[0]+L2[0]*W2-L2[1]*W2,E2[1]+L2[1]*W2+L2[0]*W2],[E2[0]+L2[0]*W2+L2[1]*W2,E2[1]+L2[1]*W2-L2[0]*W2],[E2[0]-L2[0]*W2+L2[1]*W2,E2[1]-L2[1]*W2-L2[0]*W2]];Z1(Z,...l2.map((v2)=>J1(v2,F2+0.005)),b1.walk)}}for(let L1 of d.columns||[]){let Y2=0,U2=1/0;for(let $2=0;$2<W1.length;$2++){let L2=Math.hypot(W1[$2][0]-L1[0],W1[$2][1]-L1[1]);if(L2<U2)U2=L2,Y2=$2}let q2=0,F2=1/0;for(let $2=1;$2<W1.length;$2++){let L2=W1[$2-1],E2=W1[$2],W2=E2[0]-L2[0],l2=E2[1]-L2[1],v2=Math.hypot(W2,l2)||1,K8=Math.max(0,Math.min(1,((L1[0]-L2[0])*W2+(L1[1]-L2[1])*l2)/(v2*v2))),I8=Math.hypot(L2[0]+W2*K8-L1[0],L2[1]+l2*K8-L1[1]);if(I8<F2)F2=I8,q2=m1[$2-1]+v2*K8}if(o1(q2)-G1(L1[0],L1[1])>1.8)T2(L1,o1(q2)-p1,0.55)}}}for(let[C,w]of D.sportsPaint)O1(I,s(w,1.65),0,C,W3,0.082);for(let[C,w,b,g]of D.goals){let c=L((C[0]+w[0])/2,(C[1]+w[1])/2)+0.055,N1=(R1,d,W1=0)=>[R1[0]-b[0]*W1,c+d,R1[1]-b[1]*W1];for(let R1 of[C,w])$1(I,N1(R1,0),N1(R1,g),0.1,W3),$1(I,N1(R1,g),N1(R1,g*0.77,1.1),0.07,W3),$1(I,N1(R1,g*0.77,1.1),N1(R1,0,1.5),0.07,W3);$1(I,N1(C,g),N1(w,g),0.1,W3),$1(I,N1(C,g*0.77,1.1),N1(w,g*0.77,1.1),0.07,W3)}let Y8=new Map;for(let C of B.values()){if(!Y8.has(C.group))Y8.set(C.group,[]);Y8.get(C.group).push({position:C.p,tint:C.c,surface:C.k,...C.group===I?{across:C.a}:{}})}for(let[C,w]of Y8)o.push(C===I?c3(C,N2,w,{position:3,tint:3,surface:1,across:3}):c3(C,E1,w,{position:3,tint:3,surface:1}));I.traverse((C)=>{if(C.isMesh)C.onBeforeRender=i1});for(let C of o)C.setWide(U1);for(let C of[Z,I])C.traverse((w)=>{if(w.isMesh)w.renderOrder=$0});B.clear(),Q()}return p}import*as x3 from"three";function L7($,J,Q,M,D,Y,N,K=[]){let G=window.CAMPUS,O=[],L=new x3.Vector3,Z=null;function I(u){if(!N||u.button>0)return;Z={id:u.currentTarget.dataset.id,x:u.clientX,y:u.clientY,pointer:u.pointerId},N.dispatchEvent(new PointerEvent("pointerdown",u)),u.preventDefault()}addEventListener("pointerup",(u)=>{if(!Z||u.pointerId!==Z.pointer)return;let{id:K1,x:z1,y:k1}=Z;if(Z=null,K1&&Math.hypot(u.clientX-z1,u.clientY-k1)<6)setTimeout(()=>D(K1))},!0),addEventListener("pointercancel",()=>{Z=null});let W=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function B(u){let K1=J.get(u.id);if(K1){let k1=u.campus==="thu"&&u.point;return new x3.Vector3(k1?k1[0]:K1.origin[0],K1.bounds[4]+1.3,k1?k1[1]:K1.origin[2])}let z1=u.point;if(!z1){let k1=(u.x-G.screenOrigin[0])/2.1213203436,E1=(u.y-G.screenOrigin[1])/1.0606601718;z1=[(k1+E1)/2,(E1-k1)/2]}return new x3.Vector3(z1[0],M.height(...z1)+0.5,z1[1])}let S={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},A=Object.fromEntries(Object.entries(S).filter(([,u])=>u)),E=new Map;for(let u of $.values()){let K1=B(u);if(!Number.isFinite(K1.x)||!Number.isFinite(K1.z))continue;let z1=W.indexOf(u.district);E.set(u.id,{id:u.id,name:u.name,short:A[u.id],district:u.district,pt:K1,rank:Q.has(u.id)||u.major?-1:z1<0?6:z1,known:!u.unlisted&&!["未命名","待核","未核名","地图单体"].some((k1)=>u.name.includes(k1)),source:u.source,title:[u.name,...u.aliases||[]].join(" · ")})}let V=new Map,U=new Map,q=(u,K1)=>Math.floor(u/30)+","+Math.floor(K1/30);for(let u of E.values()){let K1=q(u.pt.x,u.pt.z);if(!U.has(K1))U.set(K1,[]);U.get(K1).push(u)}for(let u of E.values()){let K1=Math.floor(u.pt.x/30),z1=Math.floor(u.pt.z/30);for(let k1=-1;k1<=1;k1++)for(let E1=-1;E1<=1;E1++)for(let N2 of U.get(K1+k1+","+(z1+E1))||[]){if(N2===u||u.name.length<2||N2.name.length<2||!(u.name.includes(N2.name)||N2.name.includes(u.name)))continue;if((u.pt.x-N2.pt.x)**2+(u.pt.z-N2.pt.z)**2>900)continue;if(!V.has(u.id))V.set(u.id,[]);V.get(u.id).push(N2.id)}}let T=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],P=[...E.values()].sort((u,K1)=>u.rank-K1.rank),z=T.map(([u,K1])=>E.has(u)?{...E.get(u),name:K1||E.get(u).name,priority:!0}:null).filter(Boolean),y=new Set(z.map((u)=>u.id)),x=P.filter((u)=>$.get(u.id)?.major&&!y.has(u.id)),o=420,U1={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},H1=[...E.values()].filter((u)=>u.known&&((u.id in S)||(u.district in U1))&&!y.has(u.id)&&u.name.length>=2&&u.name.length<=12).map((u)=>({...u,weight:u.id in S?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(u.name)?0.8:U1[u.district]})),p=M.info.labels.map(([u,K1,z1])=>({pt:new x3.Vector3(u,z1-M.info.datum+0.12,K1),n:z1,name:z1+" m"})),k=M.info.laser.map(([u,K1,z1,k1,E1,N2,i1])=>({pt:new x3.Vector3(u,M.height(u,K1)+0.3,K1),name:z1.toFixed(2)+" m · "+k1,title:E1+" · "+N2+" · "+i1})),v=new Map,X1=4,i=[],_1=0;function D1(u){let K1=performance.now();if(K1-_1<300)return;_1=K1;let z1=u.getBoundingClientRect();i=[];for(let k1 of K){let E1=k1.getBoundingClientRect();if(E1.width&&E1.height&&!k1.closest("[hidden]"))i.push([E1.left-z1.left,E1.top-z1.top,E1.right-z1.left,E1.bottom-z1.top])}}function Z1(u,K1,z1,k1,E1,N2){let i1=u-z1/2-X1,s=u+z1/2+X1,m=K1-k1-2,C1=K1+2;if(i1<0||s>E1||m<0)return!1;return!i.some(([O1,$1,M1,Z2])=>i1<M1&&s>O1&&m<Z2&&C1>$1)}function j1(u,K1,z1,k1,E1){D1(K1);let{clientWidth:N2,clientHeight:i1}=K1,s=E1.density==="major",m=[],C1=new Set,O1=new Set,$1=0,M1=N2<600,Z2=N2<600?12:28,t1=N2<600?42:55;function H2(e,f1,K2=!1){if(!e)return;if(L.copy(e.pt),E1.flat&&f1==="name")L.y=M.height(L.x,L.z)+0.5;if(L.project(u),L.z<-1||L.z>1||Math.abs(L.x)>1||L.y<-1||!K2&&L.y>1)return;let d1=f1==="minor";if(d1)f1="name";let P2=d1?M1?10:12:f1==="name"?M1?10.5:13:f1==="zone"?12:6.5,V2=f1==="name"?K2?18:6:16,a1=(L.x+1)*N2/2,I2=K2?Math.max(40,(1-L.y)*i1/2):(1-L.y)*i1/2,b2=(e.name.length*P2+V2)/2,X8=f1==="name"?"marker"+(e.id===k1?" selected":d1?" minor":""):"height-label "+f1,H=X8+(innerWidth>730?"|w|":"|n|")+e.name,F=v.get(H),f=F?F[0]/2+X1:b2;if(a1<f||a1>N2-f||I2<(F?F[1]+2:23)||I2<23||I2>i1-8||F&&!Z1(a1,I2,F[0],F[1],N2,i1))return;if(!K2&&s&&f1==="name"&&(I2<Math.min(80,i1*0.16)||I2>i1-Math.min(95,i1*0.12)))return;let B1=d1?6:s?Z2:4,t=d1?26:s?t1:25;if(!K2&&(C1.has(e.name)||V.get(e.id)?.some((h1)=>O1.has(h1))||m.some(([h1,l1,n])=>Math.abs(h1-a1)<n+b2+B1&&Math.abs(l1-I2)<t)))return;let a=O[$1];if(!a)a=document.createElement("button"),a.type="button",a.onpointerdown=I,a.onclick=(h1)=>{if((!N||h1.detail===0)&&a.dataset.id)D(a.dataset.id)},O.push(a),Y.append(a);if($1++,a.hidden)a.hidden=!1;if(a.className!==X8)a.className=X8;if(a.textContent!==e.name)a.textContent=e.name;if(!F){let h1=[a.offsetWidth,a.offsetHeight];if(h1[0]>0){if(v.set(H,h1),!Z1(a1,I2,h1[0],h1[1],N2,i1)){a.hidden=!0,$1--;return}}}let G1=e.title||e.name,b1=e.id||"",p1=f1==="name"?0:-1;if(a.title!==G1)a.title=G1;if(a.dataset.id!==b1)a.dataset.id=b1;if(a.tabIndex!==p1)a.tabIndex=p1;if(a.style.translate=Math.round(a1)+"px "+Math.round(I2)+"px",m.push([a1,I2,b2]),f1==="name"){if(C1.add(e.name),e.id)O1.add(e.id)}}let X2=E1.density!=="none";if(X2&&E1.zones)for(let e of E1.zones)H2(e,"zone");if(X2){let e=E.get(k1),f1=E1.focusPin?.id===k1?E1.focusPin.pt:null,K2=e&&E1.top?.(k1);H2(e&&f1?{...e,pt:f1}:e&&K2>e.pt.y-1.3?{...e,pt:e.pt.clone().setY(K2+1.3)}:e,"name",!0)}if(E1.laser)for(let e of k)H2(e,"laser");if(E1.contours){for(let e of p)if(e.n%E1.interval===0)H2(e,"contour")}let Q2=J.get(k1)?.bounds||$.get(k1)?.bounds,C2=Q2?(e)=>e.x>Q2[0]-4&&e.x<Q2[3]+4&&e.z>Q2[2]-4&&e.z<Q2[5]+4:()=>!1,Q1=P;if(E1.density==="major"){for(let e of x)L.copy(e.pt).project(u),e.distance=L.x**2+L.y**2;Q1=[...z,...x.sort((e,f1)=>e.distance-f1.distance)]}let I1=Math.max(4,Math.min(10,Math.round(N2*i1/60000)+1));if(X2)for(let e of Q1){if(E1.density==="major"&&C1.size>=I1)break;if(!e.known||e.id===k1||C2(e.pt)||!e.priority&&(z1>680&&e.rank>4||z1>350&&e.rank>7))continue;H2(e,"name")}if(X2&&E1.density==="major"&&z1<o){let e=z1*1.3,f1=E1.center?.x??0,K2=E1.center?.z??0,d1=[];for(let a1 of H1){if(z1>260&&a1.weight>0.3||Math.abs(a1.pt.x-f1)>e||Math.abs(a1.pt.z-K2)>e||O1.has(a1.id)||a1.id===k1||C2(a1.pt))continue;if(L.copy(a1.pt).project(u),Math.abs(L.x)>0.92||Math.abs(L.y)>0.92)continue;d1.push([a1.weight+Math.hypot(L.x,L.y*0.8),a1])}d1.sort((a1,I2)=>a1[0]-I2[0]);let P2=N2<600?5:9,V2=0;for(let[,a1]of d1){if(V2>=P2)break;let I2=$1;if(H2(a1.short?{...a1,name:a1.short}:a1,"minor"),$1>I2)V2++}}for(let e=$1;e<O.length;e++)if(!O[e].hidden)O[e].hidden=!0}return{render:j1,anchor:B}}import{Controls as t6,MOUSE as g3,Quaternion as P7,Spherical as E7,TOUCH as v3,Vector2 as c8,Vector3 as Z3,Plane as e6,Ray as $4,MathUtils as J4}from"three";var A7={type:"change"},p0={type:"start"},T7={type:"end"},H0=new $4,C7=new e6,Z4=Math.cos(70*J4.DEG2RAD),D8=new Z3,z8=2*Math.PI,a2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},u0=0.000001;class m0 extends t6{constructor($,J=null){super($,J);if(this.state=a2.NONE,this.enabled=!0,this.target=new Z3,this.cursor=new Z3,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:g3.ROTATE,MIDDLE:g3.DOLLY,RIGHT:g3.PAN},this.touches={ONE:v3.ROTATE,TWO:v3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new Z3,this._lastQuaternion=new P7,this._lastTargetPosition=new Z3,this._quat=new P7().setFromUnitVectors($.up,new Z3(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new E7,this._sphericalDelta=new E7,this._scale=1,this._panOffset=new Z3,this._rotateStart=new c8,this._rotateEnd=new c8,this._rotateDelta=new c8,this._panStart=new c8,this._panEnd=new c8,this._panDelta=new c8,this._dollyStart=new c8,this._dollyEnd=new c8,this._dollyDelta=new c8,this._dollyDirection=new Z3,this._mouse=new c8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Q4.bind(this),this._onPointerDown=X4.bind(this),this._onPointerUp=Y4.bind(this),this._onContextMenu=B4.bind(this),this._onMouseWheel=V4.bind(this),this._onKeyDown=N4.bind(this),this._onTouchStart=W4.bind(this),this._onTouchMove=M4.bind(this),this._onMouseDown=K4.bind(this),this._onMouseMove=H4.bind(this),this._interceptControlDown=U4.bind(this),this._interceptControlUp=G4.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(A7),this.update(),this.state=a2.NONE}update($=null){let J=this.object.position;if(D8.copy(J).sub(this.target),D8.applyQuaternion(this._quat),this._spherical.setFromVector3(D8),this.autoRotate&&this.state===a2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let Q=this.minAzimuthAngle,M=this.maxAzimuthAngle;if(isFinite(Q)&&isFinite(M)){if(Q<-Math.PI)Q+=z8;else if(Q>Math.PI)Q-=z8;if(M<-Math.PI)M+=z8;else if(M>Math.PI)M-=z8;if(Q<=M)this._spherical.theta=Math.max(Q,Math.min(M,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(Q+M)/2?Math.max(Q,this._spherical.theta):Math.min(M,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let D=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Y=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),D=Y!=this._spherical.radius}if(D8.setFromSpherical(this._spherical),D8.applyQuaternion(this._quatInverse),J.copy(this.target).add(D8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Y=null;if(this.object.isPerspectiveCamera){let N=D8.length();Y=this._clampDistance(N*this._scale);let K=N-Y;this.object.position.addScaledVector(this._dollyDirection,K),this.object.updateMatrixWorld(),D=!!K}else if(this.object.isOrthographicCamera){let N=new Z3(this._mouse.x,this._mouse.y,0);N.unproject(this.object);let K=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),D=K!==this.object.zoom;let G=new Z3(this._mouse.x,this._mouse.y,0);G.unproject(this.object),this.object.position.sub(G).add(N),this.object.updateMatrixWorld(),Y=D8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Y!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Y).add(this.object.position);else if(H0.origin.copy(this.object.position),H0.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(H0.direction))<Z4)this.object.lookAt(this.target);else C7.setFromNormalAndCoplanarPoint(this.object.up,this.target),H0.intersectPlane(C7,this.target)}else if(this.object.isOrthographicCamera){let Y=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Y!==this.object.zoom)this.object.updateProjectionMatrix(),D=!0}if(this._scale=1,this._performCursorZoom=!1,D||this._lastPosition.distanceToSquared(this.object.position)>u0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>u0||this._lastTargetPosition.distanceToSquared(this.target)>u0)return this.dispatchEvent(A7),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return z8/60*this.autoRotateSpeed*$;else return z8/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){D8.setFromMatrixColumn(J,0),D8.multiplyScalar(-$),this._panOffset.add(D8)}_panUp($,J){if(this.screenSpacePanning===!0)D8.setFromMatrixColumn(J,1);else D8.setFromMatrixColumn(J,0),D8.crossVectors(this.object.up,D8);D8.multiplyScalar($),this._panOffset.add(D8)}_pan($,J){let Q=this.domElement;if(this.object.isPerspectiveCamera){let M=this.object.position;D8.copy(M).sub(this.target);let D=D8.length();D*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*D/Q.clientHeight,this.object.matrix),this._panUp(2*J*D/Q.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/Q.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/Q.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let Q=this.domElement.getBoundingClientRect(),M=$-Q.left,D=J-Q.top,Y=Q.width,N=Q.height;this._mouse.x=M/Y*2-1,this._mouse.y=-(D/N)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(z8*this._rotateDelta.x/J.clientHeight),this._rotateUp(z8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Q=0.5*($.pageX+J.x),M=0.5*($.pageY+J.y);this._rotateStart.set(Q,M)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Q=0.5*($.pageX+J.x),M=0.5*($.pageY+J.y);this._panStart.set(Q,M)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),Q=$.pageX-J.x,M=$.pageY-J.y,D=Math.sqrt(Q*Q+M*M);this._dollyStart.set(0,D)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let Q=this._getSecondPointerPosition($),M=0.5*($.pageX+Q.x),D=0.5*($.pageY+Q.y);this._rotateEnd.set(M,D)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(z8*this._rotateDelta.x/J.clientHeight),this._rotateUp(z8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Q=0.5*($.pageX+J.x),M=0.5*($.pageY+J.y);this._panEnd.set(Q,M)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),Q=$.pageX-J.x,M=$.pageY-J.y,D=Math.sqrt(Q*Q+M*M);this._dollyEnd.set(0,D),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Y=($.pageX+J.x)*0.5,N=($.pageY+J.y)*0.5;this._updateZoomParameters(Y,N)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new c8,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,Q={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:Q.deltaY*=16;break;case 2:Q.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)Q.deltaY*=10;return Q}}function X4($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function Q4($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function Y4($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(T7),this.state=a2.NONE;break;case 1:let J=this._pointers[0],Q=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:Q.x,pageY:Q.y});break}}function K4($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case g3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=a2.DOLLY;break;case g3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=a2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=a2.ROTATE}break;case g3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=a2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=a2.PAN}break;default:this.state=a2.NONE}if(this.state!==a2.NONE)this.dispatchEvent(p0)}function H4($){switch(this.state){case a2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case a2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case a2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function V4($){if(this.enabled===!1||this.enableZoom===!1||this.state!==a2.NONE)return;$.preventDefault(),this.dispatchEvent(p0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(T7)}function N4($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function W4($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case v3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=a2.TOUCH_ROTATE;break;case v3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=a2.TOUCH_PAN;break;default:this.state=a2.NONE}break;case 2:switch(this.touches.TWO){case v3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=a2.TOUCH_DOLLY_PAN;break;case v3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=a2.TOUCH_DOLLY_ROTATE;break;default:this.state=a2.NONE}break;default:this.state=a2.NONE}if(this.state!==a2.NONE)this.dispatchEvent(p0)}function M4($){switch(this._trackPointer($),this.state){case a2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case a2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case a2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case a2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=a2.NONE}}function B4($){if(this.enabled===!1)return;$.preventDefault()}function U4($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function G4($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as S1 from"three";import*as E8 from"three";function q7($,J,Q,M,D){let Y=!1,N=null,K=0,G=new E8.Box3;for(let O of J.models)if(O.signs)G.expandByPoint(new E8.Vector3(...O.bounds.slice(0,3))),G.expandByPoint(new E8.Vector3(...O.bounds.slice(3)));return function(L){let Z=J.signTexture;if(!Z||N||Y||Date.now()<K||!L.intersectsBox(G))return;Y=!0,G8(Q+Z.file+"?v="+J.geometryRevision,{priority:"low"}).then((I)=>{I.anisotropy=8;let W=[],B=[],S=[];for(let V of J.models){let U=V.signs;if(!U)continue;for(let q=0;q<U.length;q+=5){for(let T=0;T<3;T++)W.push(V.origin[T]+U[q+T]/64);B.push(U[q+3]/(16*Z.size[0]),U[q+4]/(16*Z.size[1]))}}for(let V=0;V<W.length/9;V++){let U=(Z1)=>W.slice(V*9+Z1*3,V*9+Z1*3+3),q=(Z1)=>B.slice(V*6+Z1*2,V*6+Z1*2+2),[T,P,z]=[U(0),U(1),U(2)],[y,x,o]=[q(0),q(1),q(2)],U1=[0,1,2].map((Z1)=>P[Z1]-T[Z1]),H1=[0,1,2].map((Z1)=>z[Z1]-T[Z1]),p=[x[0]-y[0],x[1]-y[1]],k=[o[0]-y[0],o[1]-y[1]],v=p[0]*k[1]-p[1]*k[0]||0.000000000001,X1=[0,1,2].map((Z1)=>(U1[Z1]*k[1]-H1[Z1]*p[1])/v),i=[0,1,2].map((Z1)=>(H1[Z1]*p[0]-U1[Z1]*k[0])/v),_1=[-(X1[1]*i[2]-X1[2]*i[1]),-(X1[2]*i[0]-X1[0]*i[2]),-(X1[0]*i[1]-X1[1]*i[0])],D1=Math.hypot(..._1)||1;for(let Z1=0;Z1<3;Z1++)S.push(_1[0]/D1,_1[1]/D1,_1[2]/D1)}let A=new E8.BufferGeometry;A.setAttribute("position",new E8.Float32BufferAttribute(W,3)),A.setAttribute("uv",new E8.Float32BufferAttribute(B,2)),A.setAttribute("facing",new E8.Float32BufferAttribute(S,3));let E=new E8.ShaderMaterial({uniforms:{...M,lettering:{value:I}},side:E8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          attribute vec3 facing;
          varying vec2 coord; varying vec3 world; varying vec3 side;
          void main(){coord=uv;world=position;side=facing;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${Q8}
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
        `});N=new E8.Mesh(A,E),e8(N,()=>{$.add(N),D()})},()=>{Y=!1,K=Date.now()+5000})}}function R7($,J,Q,M,D){let Y=null,N=null,K=null,G,O=[],L=new Map;function Z(B){for(let S of B)M(S)}function I(){clearTimeout(G),K?.terminate(),K=null,Z(O),O=[]}function W(B){if(B!==null&&Date.now()<(L.get(B)||0))B=null;if(B===N)return;if(I(),N=B,Y)Z(Y.meshes),Y=null;if(B===null)return;G=setTimeout(()=>{let S=$[B],A=S.parts,E=0;K=new Worker("orbit-worker.js");let V=()=>{L.set(B,Date.now()+30000),I(),N=null,D()};function U(){let[q,T]=A[E];K.postMessage({key:B,url:"art/3d/parts/"+S.file+"-"+q+".bin.gz"+J,roofs:!0,groups:[[{index:B,origin:S.origin,offset:0,count:T,retint:S.retint}]]})}K.onerror=V,K.onmessage=({data:q})=>{if(q.error){V();return}if(q.batch){let T=Q(q.batch);T.visible=!1,O.push(T)}if(q.done&&++E===A.length){Y={index:B,meshes:O},O=[],K.terminate(),K=null;for(let T of Y.meshes)T.visible=!0;D()}else if(q.done)U()},U()},180)}return{update:W,showing:(B)=>Y?.index===B,requested:()=>N,meshes:()=>Y?.meshes||[]}}import*as h8 from"three";var S7={},c0=6,j7=14;function V0(){return 0}function d0($){let J=(Q)=>{let M=V0(Q)>0;if(M==="FACADES"in $.defines)return;if(M)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(Z8.tier),O8(J)}function D4($,J){let Q=S7[J.includes("tsinghua")?"thu":"pku"]||{},M=new Float32Array($.length*c0*4);for(let[Y,N]of $.entries()){let K=Q[N.id];if(!K)continue;let G=Y*c0*4,O=K.ent||[],L=O[0]||[0,0,-1,0],Z=O[1]||[0,0,-1,0];M.set([N.bounds[1],K.fh,K.g,K.st],G),M.set([K.wall[0]/255,K.wall[1]/255,K.wall[2]/255,K.sty+16*(K.flat||0)],G+4),M.set([K.w[0],K.w[1],K.w[2],K.w[3]],G+8),M.set([K.frame[0]/255,K.frame[1]/255,K.frame[2]/255,K.px],G+12),M.set([K.pz,L[0],L[1],L[2]*8+L[3]],G+16);let I=K.base?(K.base[0]>>3<<10|K.base[1]>>3<<5|K.base[2]>>3)*4+(K.bs||1):0;M.set([Z[0],Z[1],Z[2]*8+Z[3],I],G+20)}let D=new h8.DataTexture(M,c0,$.length,h8.RGBAFormat,h8.FloatType);return D.needsUpdate=!0,D}function z7($,J){let Q={facadeTex:{value:D4($,J)},facadeLevel:{value:V0(Z8.tier)}};return O8((M)=>{Q.facadeLevel.value=V0(M)}),Q}var k7=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,w7=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${j7}.)return f;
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
}`;function x7($,J,Q){let D=(S7[Q.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!D||!D.ent||V0(Z8.tier)===0)return null;let Y=[],N=[],K=[0.8,0.79,0.76],G=[0.7,0.69,0.66];function O(Z,I,W,B,S,A,E){let V=[[Z,I,W],[B,I,W],[B,S,W],[Z,S,W],[Z,I,A],[B,I,A],[B,S,A],[Z,S,A]],U=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[q,T,P,z]of U)for(let y of[q,T,P,q,P,z])Y.push(...V[y]),N.push(E[0]*255,E[1]*255,E[2]*255,j7)}for(let[Z,I,W,B]of D.ent){let z=function(y,x,o,U1,H1,p,k){let v=[Z+E*y+S*o,Z+E*x+S*o,Z+E*x+S*U1,Z+E*y+S*U1],X1=[I+V*y+A*o,I+V*x+A*o,I+V*x+A*U1,I+V*y+A*U1];O(Math.min(...v),H1,Math.min(...X1),Math.max(...v),p,Math.max(...X1),k)},S=W===0?1:W===1?-1:0,A=W===3?1:W===4?-1:0,E=A,V=-S,U=$.bounds[1],q=B/2+0.7,T=B>3?2.2:1.6,P=Math.min(D.g-0.25,3.05);if(z(-q,q,-0.4,T,U+P-0.22,U+P,K),B>3)z(-q+0.15,-q+0.4,T-0.35,T-0.1,U,U+P-0.22,G),z(q-0.4,q-0.15,T-0.35,T-0.1,U,U+P-0.22,G);for(let y=0;y<3;y++)z(-q+0.2-y*0.12,q-0.2+y*0.12,-0.3,0.5+(y+1)*0.32,U-0.02,U+0.38-y*0.12,G)}let L=new h8.BufferGeometry;return L.setAttribute("position",new h8.BufferAttribute(new Float32Array(Y),3)),L.setAttribute("tint",new h8.BufferAttribute(new Uint8Array(N),4,!0)),L.setAttribute("owner",new h8.BufferAttribute(new Uint16Array(Y.length/3).fill(J),1)),L.computeBoundingSphere(),L.computeBoundingBox(),L}import*as u8 from"three";function v7($,J){let Q=1/0,M=1/0,D=1/0,Y=-1/0,N=-1/0,K=-1/0;for(let G=0;G<J.length;G+=3){let O=J[G],L=J[G+1],Z=J[G+2];if(O<Q)Q=O;if(O>Y)Y=O;if(L<M)M=L;if(L>N)N=L;if(Z<D)D=Z;if(Z>K)K=Z}if(!(Q<=Y)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new u8.Box3(new u8.Vector3(Q,M,D),new u8.Vector3(Y,N,K)),$.boundingSphere=new u8.Sphere(new u8.Vector3((Q+Y)/2,(M+N)/2,(D+K)/2),Math.hypot(Y-Q,N-M,K-D)/2)}function g7($){let J=1/0,Q=1/0,M=1/0,D=-1/0,Y=-1/0,N=-1/0;for(let K=0;K<$.length;K+=3){let G=$[K],O=$[K+1],L=$[K+2];if(G<J)J=G;if(G>D)D=G;if(O<Q)Q=O;if(O>Y)Y=O;if(L<M)M=L;if(L>N)N=L}return J<=D?new u8.Box3(new u8.Vector3(J,Q,M),new u8.Vector3(D,Y,N)):new u8.Box3}import*as J2 from"three";var I4=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],_4=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],O4=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],F4=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class l0 extends Error{}var n3=null;function L4(){if(n3)return n3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};n3=class{constructor(Q){this.real=Q,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=n3.prototype;for(let Q of O4)if(Q in $)J[Q]=function(...M){this.ops.push(1,Q,M)};for(let Q of I4)if(Q in $)J[Q]=function(...M){if(this.ops.push(1,Q,M),this.mirror[Q](...M),Q==="save")this.stack.push({...this.state});else if(Q==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let Q of _4)if(Q in $)J[Q]=function(...M){return this.real[Q](...M)};for(let Q of F4)if(Q in $)Object.defineProperty(J,Q,{get(){return Q in this.state?this.state[Q]:this.real[Q]},set(M){this.state[Q]=M,this.ops.push(0,Q,M)}});for(let Q of Object.getOwnPropertyNames($))if(!(Q in J)&&typeof Object.getOwnPropertyDescriptor($,Q).value==="function")J[Q]=()=>{throw new l0(Q)};return n3}var N0=null;function f7($,J,Q){let M=L4();if(!N0){let Y=document.createElement("canvas");Y.width=Y.height=1,N0=Y.getContext("2d")}N0.setTransform($.getTransform());let D=new M($);D.mirror=N0;try{J(D,...Q)}catch(Y){if(Y instanceof l0)return null;throw Y}return D.ops}function b7($,J,Q,M){let D=Q;while(D<J.length){let Y=Math.min(J.length,D+1536);for(;D<Y;D+=3)if(J[D]===0)$[J[D+1]]=J[D+2];else $[J[D+1]](...J[D+2]);if(performance.now()>=M)break}return D}function o0($){let J=0,Q=new Set;return $.traverse((M)=>{if(!M.isMesh)return;let D=M.geometry,Y=M.material.uniforms?.map?.value,N=Y?.image;if(!Q.has(D)){Q.add(D);for(let K of[...Object.values(D.attributes),D.index])J+=K?.array.byteLength||0}if(N&&!Q.has(Y))Q.add(Y),J+=N.width*N.height*4*4/3}),Math.round(J)}function y7($){$.traverse((J)=>{if(J.isMesh)J.geometry.dispose(),J.material.uniforms?.map?.value?.dispose()})}function h7($,J){let Q=$.reduce((D,Y)=>D+Y.bytes,0),M=[];for(let D of $.filter((Y)=>!Y.keep).sort((Y,N)=>Y.used-N.used)){if(Q<=J)break;M.push(D),Q-=D.bytes}return M}function u7($,J,Q){$.updateMatrixWorld(!0);let M=new Map;$.traverse((Y)=>{if(Y.isMesh&&Y.geometry?.attributes.position)M.set(Y.geometry,(M.get(Y.geometry)||0)+1)});let D=0;return $.traverse((Y)=>{if(!Y.isMesh||Y.isInstancedMesh||!Y.geometry?.attributes.position)return;let N=Y.matrixWorld.elements,K=Y.geometry.attributes.position;if(Math.abs(N[1])>0.000001||Math.abs(N[9])>0.000001||Math.abs(N[4])>0.000001||Math.abs(N[6])>0.000001||!(N[5]>0))return;let G=K,O=!1;for(let L=0;L<K.count;L++){let Z=K.getX(L),I=K.getY(L),W=K.getZ(L),B=N[1]*Z+N[5]*I+N[9]*W+N[13];if(B>Q+0.12)continue;let S=N[0]*Z+N[4]*I+N[8]*W+N[12],A=N[2]*Z+N[6]*I+N[10]*W+N[14],E=J(S,A);if(!(B-E>0.1))continue;if(!O){if(M.get(Y.geometry)>1)Y.geometry=Y.geometry.clone(),M.set(Y.geometry,1);G=Y.geometry.attributes.position,O=!0}G.setY(L,I+(E-0.05-B)/N[5]),D++}if(O)G.needsUpdate=!0,Y.geometry.computeBoundingBox(),Y.geometry.computeBoundingSphere()}),D}var K3=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-b9ze85wa.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-n6bx4pvm.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-yk3y4tav.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-d4qdjepy.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-72hp8nh0.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-e6fnk0vb.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-yjwk0fda.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-e129c0sp.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-033053y3.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-bcgw8ccx.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-c83xjvbf.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-6arvmgkn.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-gpqzx8c4.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-2ef83hg8.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-4v95tf25.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-qyn8a9fb.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-m6vyyp08.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-dyxm48at.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-dyxm48at.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-dyxm48at.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-dyxm48at.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-dyxm48at.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-dyxm48at.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-kh4etvhq.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-43tb9fqk.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-2mqgaza1.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-1dg3hcfx.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-rqx6wnjd.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-rehzs2mz.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-rehzs2mz.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-rehzs2mz.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-rehzs2mz.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-zb849hea.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-zb849hea.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-6tmj2c9e.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-hfttdcdf.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-je7p9fda.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-1bj5rg9s.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-2szgnjng.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-mkzb6yea.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-5txzj4tb.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-ybzgfhyw.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-d3kr1jxa.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-kpy02q27.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-0ah9y4x4.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-1wkhmcj4.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-k9p2g74z.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-z7dwag3s.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-skb50ra8.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-skb50ra8.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-skb50ra8.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-bwneecs1.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-6rs47yjx.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-r9dhv1aa.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-r9dhv1aa.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-r9dhv1aa.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-r9dhv1aa.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-r9dhv1aa.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-r9dhv1aa.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-nv549nkv.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-nv549nkv.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-nv549nkv.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-nv549nkv.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-nw2ez8cj.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-6rd0e8hm.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-72069149.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-g5n9sq2h.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-n2a2c5wk.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-013c90xz.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-kqyza7g5.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-3cgxa8h2.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-5p6t9epk.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-d47h6gj1.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-ffgwpc32.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-yr9cpwhm.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-sedcp30r.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-yr2af57f.js")},{id:"thu-xuetang-plaza",campus:"thu",replaces:[],at:[1598.1,-917.5],radius:48,base:"way/158112141",load:()=>import("./xuetang-plaza-z1wy20ym.js")},{id:"thu-music-hall",view:{azimuth:0,front:[1572,-938.5],wall:15.4},campus:"thu",replaces:["way/226671400"],load:()=>import("./xuetang-wing-046jh9md.js").then(($)=>({default:$.MUSIC}))},{id:"thu-history-museum",view:{azimuth:0,front:[1597.2,-960.4]},campus:"thu",replaces:["way/226671389"],load:()=>import("./xuetang-wing-046jh9md.js").then(($)=>({default:$.MUSEUM}))},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-rz5hsp5r.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-jxf3te45.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-cdpcy0c7.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-7sv8kqtg.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-60ccs2xr.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-pq630g3d.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-1sq39h6a.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-cf5zm1kh.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-kknshmac.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-7czp3w2j.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-1ryg6bza.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-b47tzmy7.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-w4vp3e0r.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-r0hrfd3a.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-r0hrfd3a.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-r0hrfd3a.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-6zghjkgy.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-qm257mmw.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-3h811gxg.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-rd532sp7.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-01v8ztj0.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-m7dn0b72.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-dbdydzt4.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-dbdydzt4.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-392qcmah.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-bts0fcxy.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-tnxgk9zn.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-40e90cmw.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-vmzztsty.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-aar77f2e.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-kj2d2qng.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-zs1mxn3m.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-7rx4v0sr.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-jbm59p5j.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-pkhh6kr7.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-er1rcwm2.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-qt9g1d3v.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-evrskedt.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-74t4ntmh.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-pvtdeg9a.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-estqdt9b.js")}],n0=[8000,20000,40000],m7=[[453.4,134.8,7]];function s0($){let J=K3.find((Q)=>Q.view&&(Q.replaces.includes($)||Q.place===$||Q.clip?.model===$));return J?{tilt:25,...J.view}:null}function p7($={}){let J={...w1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new J2.Vector3(...d7($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new J2.Vector2(0,1)},flood:{value:new J2.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new J2.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},Q={};if($.fine)Q.FINE=1;if($.flat)Q.FLAT=1;if($.batch)Q.BATCH=1;if($.vine)Q.VINE=1;if($.lawn)Q.LAWN=1;if($.roofTiles)Q.ROOF_TILES=1;return new J2.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??J2.FrontSide,defines:Q,vertexShader:`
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
      }`})}var i0=new WeakMap;function c7($){if(i0.has($))return i0.get($);let J=$.image,Q=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),M=()=>[1,1,1,1];try{let D=document.createElement("canvas");D.width=D.height=Q;let Y=D.getContext("2d",{willReadFrequently:!0});Y.drawImage(J,0,0,Q,Q);let N=Y.getImageData(0,0,Q,Q).data,K=new Float64Array((Q+1)*(Q+1)*4);for(let L=0;L<Q;L++)for(let Z=0;Z<Q;Z++)for(let I=0;I<4;I++){let W=((L+1)*(Q+1)+Z+1)*4+I;K[W]=N[(L*Q+Z)*4+I]/255+K[W-4]+K[W-(Q+1)*4]-K[W-(Q+1)*4-4]}let G=(L,Z,I,W,B)=>{let S=(I-L)*(W-Z);for(let A=0;A<4;A++)B[A]+=K[(W*(Q+1)+I)*4+A]-K[(Z*(Q+1)+I)*4+A]-K[(W*(Q+1)+L)*4+A]+K[(Z*(Q+1)+L)*4+A];return S},O=(L,Z)=>{if(Z-L>=1)return[[0,Q]];let I=L-Math.floor(L),W=I+(Z-L),B=Math.floor(I*Q),S=Math.max(B+1,Math.ceil(W*Q));return S<=Q?[[B,S]]:[[B,Q],[0,S-Q]]};M=(L,Z,I,W)=>{let B=[0,0,0,0],S=0;if($.flipY){let A=1-W;W=1-Z,Z=A}for(let[A,E]of O(L,I))for(let[V,U]of O(Z,W))S+=G(A,V,E,U,B);return B.map((A)=>A/Math.max(1,S))}}catch{}return i0.set($,M),M}function P4($,J){let Q=[],M=[],D=[],Y=[];$.updateMatrixWorld(!0);let N=new J2.Vector3;return $.traverse((K)=>{if(!K.isMesh)return;let G=K.geometry.index?K.geometry.toNonIndexed():K.geometry,O=K.material.uniforms||{},L=G.attributes.position,Z=G.attributes.color,I=G.attributes.uv,W=O.hasMap?.value>0.5?O.map.value:null,B=W?c7(W):null,S=O.tintColor?.value||{x:1,y:1,z:1},A=O.glow?.value||0,E=O.flood?.value;for(let V=0;V+2<L.count;V+=3){let U=[1,1,1,1];if(B&&I){let q=[I.getX(V),I.getX(V+1),I.getX(V+2)],T=[I.getY(V),I.getY(V+1),I.getY(V+2)];U=B(Math.min(...q),Math.min(...T),Math.max(...q)+0.0001,Math.max(...T)+0.0001)}for(let q=V;q<V+3;q++){N.fromBufferAttribute(L,q).applyMatrix4(K.matrixWorld),Q.push(N.x,N.y,N.z);let T=Z?Z.getX(q):1,P=Z?Z.getY(q):1,z=Z?Z.getZ(q):1;M.push(T*S.x*U[0],P*S.y*U[1],z*S.z*U[2]);let y=E?.x>0?E.x*Math.exp(-Math.max(0,N.y-E.y)/E.z)*(0.3*T*S.x*U[0]+0.59*P*S.y*U[1]+0.11*z*S.z*U[2])*1.1:0;D.push(A*(1-U[3])+y),Y.push(J)}}}),{pos:Q,col:M,glow:D,slots:Y}}function d7($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function E4($,J){let Q=[],M=0;for(let Z of $){let I=Z.geometry;if(I.index)I=I.toNonIndexed();if(Z.matrix)I=I.clone().applyMatrix4(Z.matrix);if(!I.attributes.normal)I.computeVertexNormals();let W=I.attributes.position.array,B=I.attributes.normal.array,S=I.attributes.uv?.array,A=W.length/3;if(Z.uv){let[E,V,U,q]=Z.uv,T=new Float32Array(A*2);for(let P=0;P<A;P++){let z=S?Math.min(1,Math.max(0,S[2*P])):0.5,y=S?Math.min(1,Math.max(0,S[2*P+1])):0.5;T[2*P]=E+z*U,T[2*P+1]=V+(1-y)*q}S=T}Q.push({part:Z,p:W,n:B,uv:S,count:A}),M+=A}let D=new Float32Array(M*3),Y=new Float32Array(M*3),N=new Float32Array(M*3),K=new Float32Array(M*2),G=0;for(let{part:Z,p:I,n:W,uv:B,count:S}of Q){if(D.set(I,G*3),Y.set(W.length===I.length?W:W.subarray(0,I.length),G*3),Z.colors)N.set(Z.colors.length>S*3?Z.colors.slice(0,S*3):Z.colors,G*3);else{let[A,E,V]=d7(Z.color??16777215);for(let U=G*3,q=(G+S)*3;U<q;U+=3)N[U]=A,N[U+1]=E,N[U+2]=V}if(B)K.set(B.length>S*2?B.subarray(0,S*2):B,G*2);G+=S}let O=new J2.BufferGeometry;O.setAttribute("position",new J2.BufferAttribute(D,3)),O.setAttribute("normal",new J2.BufferAttribute(Y,3)),O.setAttribute("color",new J2.BufferAttribute(N,3)),O.setAttribute("uv",new J2.BufferAttribute(K,2)),O.computeBoundingSphere(),O.computeBoundingBox();let L=new J2.Mesh(O,J);return L.layers.enable(2),L}function A4($){let J=0;return $.traverse((Q)=>{if(Q.isMesh){let M=Q.geometry;J+=(M.index?M.index.count:M.attributes.position.count)/3}}),J}function d8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let Q=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let M of Q){for(let D of Object.keys(M.uniforms||{}))if(D==="map"&&M.uniforms.map.value)M.uniforms.map.value.dispose();M.dispose()}})}function l7($,J,Q,M,D=()=>{}){let Y=0,N=120,K=()=>{if(!Y)Y=setTimeout(()=>{Y=0,D()},N)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let G=new J2.Group;G.name="landmarks",$.add(G);let O=new J2.Frustum,L=new J2.Matrix4,Z=[];for(let H of K3){if(!H.load)continue;let F=J.find((p1)=>p1.campus===H.campus);if(!F)continue;let f=H.replaces.map((p1)=>F.models.find((h1)=>h1.id===p1)).filter(Boolean);if(H.replaces.length&&!f.length)continue;let B1=H.clip&&F.models.find((p1)=>p1.id===H.clip.model);if(H.clip&&!B1)continue;if(B1&&!f.length)f.push(B1);let t=(p1)=>F.models.find((h1)=>h1.id===p1.base)?.bounds[1]??Q(...p1.at),a=new J2.Box3;if(f.length&&!H.at)for(let p1 of f)a.expandByPoint(new J2.Vector3(...p1.bounds.slice(0,3))),a.expandByPoint(new J2.Vector3(...p1.bounds.slice(3)));else{let[p1,h1]=H.at,l1=Q(p1,h1),n=H.radius;a.set(new J2.Vector3(p1-n,l1-1,h1-n),new J2.Vector3(p1+n,l1+n*1.5,h1+n))}let G1=f[0],b1=G1?{origin:G1.origin,bounds:G1.bounds,ground:G1.bounds[1],center:{x:(G1.bounds[0]+G1.bounds[3])/2,z:(G1.bounds[2]+G1.bounds[5])/2},size:{x:G1.bounds[3]-G1.bounds[0],y:G1.bounds[4]-G1.bounds[1],z:G1.bounds[5]-G1.bounds[2]}}:{origin:[H.at[0],t(H),H.at[1]],bounds:a.min.toArray().concat(a.max.toArray()),ground:t(H),center:{x:H.at[0],z:H.at[1]},size:{x:H.radius*2,y:H.radius*1.5,z:H.radius*2}};Z.push({spec:H,region:F,anchor:b1,box:a,size:a.getSize(new J2.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:Z.length,baked:null})}let I=Math.max(1,Z.length),W=new Uint8Array(I).fill(255),B=new J2.DataTexture(W,I,1,J2.RedFormat,J2.UnsignedByteType);B.needsUpdate=!0;let S=p7({batch:!0,flat:!0,side:J2.DoubleSide,snow:0.8,wet:0.4,hidden:B,hiddenCount:I}),A=new Map,E=!1;function V(H,F){return U(H,F?1:0)}function U(H,F){return T(H,F>=1?255:Math.round(Math.max(0,F)*127))}function q(H,F){return T(H,F<=0?255:F>=1?0:128+Math.round(F*126))}function T(H,F){if(W[H.slot]===F)return!1;return W[H.slot]=F,B.needsUpdate=!0,!0}function P(){for(let H of Z)if(H.target==="far"&&H.shown!=="far"&&(H.shown!==null||!H.hidden)&&o(H))v(H,"far")}let z=260,y=new Set,x=0,o=(H)=>{let F=A.get(H.spec.campus);return Boolean(H.baked&&F?.mesh&&!F.dirty&&F.mesh.parent)};function U1(H){let F=y.delete(H);H.fade=null;let f=H.built.get("prev");if(f&&H.shown!=="prev")H.built.delete("prev"),G.remove(f),d8(f),F=!0;for(let[B1,t]of H.built){let a=B1===H.shown,G1=t.userData.fade?.value;if(t.visible!==a||G1&&(G1.x!==0||G1.y!==1))F=!0;t.visible=a,G1?.set(0,1)}return V(H,H.shown!=="far")||F}function H1(H){x=0;for(let F of y){let f=F.fade,B1=Math.min(1,R3(f,H,f.duration)/f.duration);if(B1>=1){p(F);continue}if(f.voxels){let a=f.voxels!=="near";for(let[G1,b1]of F.built)if(b1.visible=G1===f.to,G1===f.to)b1.userData.fade?.value.set(...a?[0,B1]:[1-B1,1]);if(f.to!=="far")V(F,!0);else if(a)q(F,B1);else U(F,1-B1);continue}let t=f.to==="far"?1-B1:B1;for(let[a,G1]of F.built){let b1=a===f.to?!0:a===f.from?!1:null;if(G1.visible=b1!==null,b1!==null)G1.userData.fade?.value.set(...b1===(f.to!=="far")?[0,t]:[t,1])}if(f.to==="far"||f.from==="far")U(F,t);else V(F,!0)}if(M(),y.size)x=requestAnimationFrame(H1)}function p(H){let F=H.fade;if(U1(H),H.clipAfter)H.clipAfter=!1,i1(H);if(F.voxels||F.from!=="far"&&F.from!==null)K()}function k(H,F){if(H.fade=F,I3()){p(H),M();return}if(y.add(H),!x)x=requestAnimationFrame(H1)}function v(H,F){if(H.fade?.to===F)return;if(H.ahead===F)H.ahead=void 0,Q2.delete(H);let f=H.fade?H.fade.to:H.shown;if(f===null&&H.hidden&&W[H.slot]===0&&o(H))f="far";let B1=H.fade?U1(H):!1,t=F==="far"?o(H):H.built.has(F),a=f!==null&&(f==="far"?o(H):H.built.has(f));if(F==="far"&&!t&&a){if(B1)M();return}if(F==="far"&&!t&&f===null&&!H.hidden){if(B1)M();return}if(f===null&&t&&X1(H,F))return;if(K2(H),H.shown=F,K2(H),t)i1(H);if(f===F||!t||!a){if(U1(H)||B1)M();return}if(k(H,{from:f,to:F,start:performance.now(),duration:z}),F!=="far")K()}function X1(H,F){if(H.hidden&&(H.spec.replaces.length||H.spec.clip))return!1;let f=H.region.architecture,B1=new Set(H.spec.replaces.map((G1)=>f.level(G1))),t=!H.spec.replaces.length||H.spec.clip?"none":B1.size===1?[...B1][0]:null;if(!t){if(H.voxelTries=(H.voxelTries||0)+1,H.voxelTries>4)return!1;for(let G1 of H.spec.replaces)if(f.level(G1)==="near")f.yieldTo(G1);return clearTimeout(H.voxelTimer),H.voxelTimer=setTimeout(()=>{if(H.shown===null&&H.target===F&&!H.fade)v(H,F)},z+80),!0}H.voxelTries=0;let a=z;if(H.spec.clip)H.clipAfter=!0;else{for(let G1 of H.spec.replaces)f.replace(G1,!0,a);H.hidden=!0}return H.shown=F,K2(H),K(),k(H,{from:null,to:F,start:performance.now(),duration:a,voxels:t}),!0}function i(){E=!1;for(let[H,F]of A){if(!F.dirty)continue;F.dirty=!1;let f=Z.filter((n)=>n.spec.campus===H&&n.baked),B1=f.reduce((n,J1)=>n+J1.baked.slots.length,0),t=new Float32Array(B1*3),a=new Float32Array(B1*3),G1=new Float32Array(B1),b1=new Float32Array(B1),p1=0;for(let n of f)t.set(n.baked.pos,p1*3),a.set(n.baked.col,p1*3),G1.set(n.baked.glow,p1),b1.set(n.baked.slots,p1),p1+=n.baked.slots.length;let h1=new J2.BufferGeometry;h1.setAttribute("position",new J2.BufferAttribute(t,3)),h1.setAttribute("color",new J2.BufferAttribute(a,3)),h1.setAttribute("glowAmount",new J2.BufferAttribute(G1,1)),h1.setAttribute("slot",new J2.BufferAttribute(b1,1)),h1.setAttribute("normal",new J2.BufferAttribute(new Float32Array(B1*3),3)),h1.setAttribute("uv",new J2.BufferAttribute(new Float32Array(B1*2),2));let l1=new J2.Box3;for(let n of f)l1.union(n.baked.box);if(h1.boundingBox=l1,h1.boundingSphere=l1.isEmpty()?new J2.Sphere:l1.getBoundingSphere(new J2.Sphere),F.mesh)F.mesh.geometry.dispose(),F.mesh.geometry=h1;else{F.mesh=new J2.Mesh(h1,S),F.mesh.renderOrder=$3,F.mesh.layers.enable(2),F.mesh.userData.batch=H,F.mesh.frustumCulled=!0;let n=F.mesh;e8(n,()=>{G.add(n),P(),K(),M()})}}P(),K(),M()}function _1(H,F){let f=P4(F,H.slot);return f.box=g7(f.pos),f.textureSize=f2().textureSize,d8(F),f}function D1(H,F){H.baked=F?_1(H,F):H.prebaked,H.prebaked=null;let f=A.get(H.spec.campus)||{mesh:null,dirty:!1};if(A.set(H.spec.campus,f),f.dirty=!0,!E)E=!0,setTimeout(i,120)}function Z1(H,F,f=!1){let t=f2().textureSize,a=[];return a.fade={value:new J2.Vector2(0,1)},{THREE:J2,detail:F,budget:n0[F],anchor:H.anchor,ground:Q,textureSize:t,paints:a,material:(G1)=>p7({fade:a.fade,ground:H.anchor.ground,planSide:Math.min(H.anchor.size.x,H.anchor.size.z),...H.spec.floodlit?{flood:{strength:H.spec.floodlit,base:H.anchor.ground,reach:H.spec.floodReach}}:{},...G1}),merge:E4,dispose:d8,canvas(G1,b1,p1){let h1=Math.min(1,t/Math.max(G1,b1)),l1=document.createElement("canvas");l1.width=Math.max(1,Math.round(G1*h1)),l1.height=Math.max(1,Math.round(b1*h1));let n=l1.getContext("2d",{willReadFrequently:!0});n.scale(h1,h1);for(let n1 of[p1].flat())a.push({c:n,draw:n1,args:[G1,b1]});let J1=new J2.CanvasTexture(l1);return a.textures=[...a.textures||[],J1],J1.flipY=!1,J1.anisotropy=4,J1.wrapS=J1.wrapT=J2.RepeatWrapping,J1}}}let j1=null;function u(H,F,f=!1){let B1=f?"far":F,t=f2().textureSize,a=H.prebuilt.get(B1);if(a){if(H.prebuilt.delete(B1),a.textureSize===t)return a.object;d8(a.object)}if(j1)return null;try{let G1=Z1(H,F,f),b1=H.module.build(G1);if(H.module.footing!==!1)u7(b1,Q,H.anchor.ground);b1.userData.fade=G1.paints.fade;let p1=A4(b1);if(p1>n0[F])console.warn("Landmark",H.spec.id,"detail",F,"uses",p1,"triangles (budget",n0[F]+")");let h1=[...G1.paints];if(f)for(let l1 of G1.paints.textures||[])h1.push(()=>c7(l1));if(!h1.length)return b1;return j1={entry:H,key:B1,object:b1,steps:h1,textures:G1.paints.textures||[],textureSize:t,bake:f},null}catch(G1){return console.error("Landmark",H.spec.id,G1),H.failed=Date.now()+60000,null}}function K1(H=8){let F=j1,f=performance.now(),B1=f+H;try{do{if(F.ops){if(F.at=b7(F.ops.c,F.ops.list,F.at,B1),F.at<F.ops.list.length)break;F.ops=null;continue}if(performance.now()>Math.max(f+3,B1-5))break;let t=F.steps.shift();if(typeof t==="function"){t();continue}let a=f7(t.c,t.draw,t.args);if(a)F.ops={c:t.c,list:a},F.at=0;else t.draw(t.c,...t.args)}while((F.steps.length||F.ops)&&performance.now()<B1)}catch(t){return console.error("Landmark",F.entry.spec.id,t),F.entry.failed=Date.now()+60000,j1=null,d8(F.object),!0}if(F.steps.length||F.ops)return!1;for(let t of F.textures)t.needsUpdate=!0;return j1=null,F.entry.prebuilt.set(F.key,{object:F.object,textureSize:F.textureSize}),!0}let z1=(H)=>H.prebaked?.textureSize===f2().textureSize,k1=(H,F,f)=>{let B1=f2().textureSize;if(f)return H.baked?.textureSize===B1;return(H.pending.get(F)||H.built.get(F))?.userData.textureSize===B1};function E1(H,F,f){let B1=f?"far":F;if(H.target=B1,H.shown===B1&&k1(H,F,f))return;if(f){if(!k1(H,0,!0))if(z1(H))D1(H,null);else{let t=u(H,0,!0);if(!t)return;D1(H,t)}v(H,"far")}else if(!k1(H,F,!1)){let t=u(H,F);if(!t)return;if(N2(H,F,t),H.shown===null&&!H.baked)return;if(H.shown===null)v(H,"far")}else if(H.built.has(F))v(H,F);i1(H)}function N2(H,F,f,B1=!1){f.userData.textureSize=f2().textureSize,f.name=H.spec.id,f.traverse((t)=>{if(t.isMesh){if(!t.userData.noShadow)t.layers.enable(2);if(t.userData.landmark=H,!t.material.transparent)t.renderOrder=$3}}),H.pending.set(F,f),e8(f,()=>{if(H.pending.get(F)!==f){d8(f);return}H.pending.delete(F);let t=H.built.get(F);if(t&&H.target!==F&&(H.shown===F||H.fade?.from===F||H.fade?.to===F)){d8(f);return}if(t){if(H.fade)U1(H);if(H.shown===F&&H.target===F){let a=H.built.get("prev");if(a)G.remove(a),d8(a);H.built.set("prev",t),H.shown="prev"}else G.remove(t),d8(t)}if(H.built.set(F,f),f.visible=!1,G.add(f),B1&&H.target!==F){H.ahead=F,Q2.add(H);return}if(H.target===F){if(t&&H.shown===F)H.shown=null;v(H,F),i1(H)}K(),M()})}function i1(H){if(H.hidden||H.shown===null||H.clipAfter)return;H.hidden=!0;for(let F of H.spec.replaces)H.region.architecture.replace(F,!0);if(H.spec.clip){let F=H.anchor.ground;H.clipBoxes??=H.spec.clip.boxes.map(([f,B1,t,a,G1,b1])=>[f,B1+F,t,a,G1+F,b1]),H.region.architecture.clip(H.spec.clip.model,H.clipBoxes,!0)}K()}let s=new Map,m=0,C1=!1,O1=0,$1=250,M1=new J2.Matrix4,Z2=0,t1=()=>C1&&performance.now()-O1<$1,H2=globalThis.requestIdleCallback?(H)=>requestIdleCallback(H,{timeout:250}):(H)=>setTimeout(H,30);function X2(H){if(m=0,j1){let f=!t1()&&H?.timeRemaining?Math.min(40,Math.max(8,H.timeRemaining())):8;if(K1(f)){if(I2)b2(...I2)}if(!m&&(j1||s.size||!C2))m=H2(X2);return}let F=null;for(let[f,B1]of s)if(!F||B1.priority>F[1].priority)F=[f,B1];if(!F){if(t1()){m=setTimeout(X2,Math.max(40,$1-(performance.now()-O1)));return}if(P2())m=H2(X2);return}if(t1()&&!F[0].prebuilt.has(F[1].far?"far":F[1].detail)&&!k1(F[0],F[1].detail,F[1].far)&&!(F[1].far&&z1(F[0]))){m=setTimeout(X2,Math.max(40,$1-(performance.now()-O1)));return}if(s.delete(F[0]),E1(F[0],F[1].detail,F[1].far),s.size||j1||!C2)m=H2(X2)}let Q2=new Set,C2=!1,Q1=!1,I1=new J2.Ray,e=new J2.Vector3,f1=!1;function K2(H){let F=H.built.get(H.shown)?.userData;if(!F)return;if(F.used=performance.now(),F.gpu)return;if(F.gpu=!0,!f1)f1=!0,queueMicrotask(d1)}function d1(){f1=!1;let H=[];for(let F of Z)for(let[f,B1]of F.built){let t=B1.userData;if(t.gpu)H.push({object:B1,bytes:t.bytes??=o0(B1),used:t.used,keep:B1.visible||F.shown===f||Boolean(F.fade)})}for(let{object:F}of h7(H,f2().landmarkMemory*1e6))y7(F),F.userData.gpu=!1}function P2(){if(C2||!I2||j1)return!1;let H=f2(),F=H.textureSize,f=H.landmarkAhead??0,B1=Math.min(H.landmarkDetail,1),t=I2[0];I1.origin.setFromMatrixPosition(t.matrixWorld),t.getWorldDirection(I1.direction);let a=Z.filter((n)=>!(Date.now()<n.failed)&&!n.loading).map((n)=>[Math.sqrt(I1.distanceSqToPoint(n.box.getCenter(e))),n]),G1=a.sort((n,J1)=>n[0]-J1[0]).map((n)=>n[1]),b1=a.map(([n,J1])=>[n/Math.max(J1.size,1),J1]).sort((n,J1)=>n[0]-J1[0]).slice(0,f).map((n)=>n[1]);if(Q2.size>f){let n=null,J1=-1;for(let n1 of Q2){let O2=n1.ahead;if(b1.includes(n1)||n1.target===O2||n1.shown===O2||n1.fade?.to===O2||n1.fade?.from===O2)continue;let d2=I1.distanceSqToPoint(n1.box.getCenter(e));if(d2>J1)J1=d2,n=n1}if(n){let n1=n.built.get(n.ahead);if(n1)G.remove(n1),d8(n1),n.built.delete(n.ahead);n.ahead=void 0,Q2.delete(n)}}let p1=G1.find((n)=>n.baked?.textureSize!==F&&n.prebaked?.textureSize!==F),h1=b1.find((n)=>!n.built.has(B1)&&!n.pending.has(B1));Q1=!Q1;let l1=h1&&(Q1||!p1)?h1:p1;if(l1){if(!l1.module)return l1.loading=!0,l1.spec.load().then((n)=>{if(l1.module=n.default,l1.loading=!1,!m)m=H2(X2)}).catch((n)=>{l1.loading=!1,l1.failed=Date.now()+30000,console.warn("Landmark module",l1.spec.id,n)}),!0;if(l1===p1){let n=u(l1,0,!0);if(n)l1.prebaked=_1(l1,n)}else{let n=u(l1,B1);if(n)N2(l1,B1,n,!0)}return!0}return C2=!0,!1}function V2(H,F,f,B1){if(k1(H,F,f)||f&&z1(H)){s.delete(H),E1(H,F,f);return}if(H.shown===null&&H.hidden&&!H.fade){let t=[...H.built.keys()].filter((G1)=>G1!=="prev").sort((G1,b1)=>Math.abs(G1-F)-Math.abs(b1-F)),a=f&&o(H)?"far":t.length?t[0]:o(H)?"far":null;if(a!==null)H.target=a,v(H,a)}if(s.set(H,{detail:F,far:f,priority:B1}),!m)m=H2(X2)}function a1(H){if(H.shown===null)return;K2(H),H.target=null;let F=y.delete(H);H.fade=null;for(let f of H.built.values())F||=f.visible,f.visible=!1,f.userData.fade?.value.set(0,1);if(H.baked)F=V(H,!1)||F;if(H.shown=null,F)M()}let I2=null;function b2(H,F,f){if(I2=[H,F,f],!M1.equals(H.matrixWorld)||H.zoom!==Z2)M1.copy(H.matrixWorld),Z2=H.zoom,O1=performance.now(),C2=!1;L.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),O.setFromProjectionMatrix(L);let B1=f2();for(let t of Z){if(!O.intersectsBox(t.box)){s.delete(t),a1(t);continue}let a=t.size*F.clientHeight/f,G1=t.target??t.shown,b1=G1!==null&&G1!=="far",p1=a<=(b1?138.5:140),h1=Math.min(B1.landmarkDetail,a>(G1===2?515:520)?2:a>(b1?138.5:140)?1:0);if(t.module){V2(t,h1,p1,a);continue}if(t.loading||Date.now()<t.failed)continue;t.loading=!0,t.spec.load().then((l1)=>{if(t.module=l1.default,t.loading=!1,I2)b2(...I2)}).catch((l1)=>{t.loading=!1,t.failed=Date.now()+30000,console.warn("Landmark module",t.spec.id,l1)})}if(!m&&!C2)m=H2(X2)}O8(()=>{let H=f2();C2=!1;for(let F of Z){for(let[f,B1]of F.built)if(f>H.landmarkDetail){if(G.remove(B1),d8(B1),F.built.delete(f),F.shown===f)F.shown=null}for(let f of F.pending.keys())if(f>H.landmarkDetail)F.pending.delete(f)}if(I2)b2(...I2)});let X8=new WeakMap;return{update:b2,motion(H){if(C1=H,!H&&!m&&(s.size||j1||!C2))m=H2(X2)},bakes(){let H=0,F=new Set,f=[];for(let a of Q2){let G1=H;a.built.get(a.ahead)?.traverse((b1)=>{if(!b1.isMesh)return;if(!F.has(b1.geometry)){F.add(b1.geometry);for(let h1 of Object.values(b1.geometry.attributes))H+=h1.array.byteLength;H+=b1.geometry.index?.array.byteLength||0}let p1=b1.material.uniforms?.map?.value;if(p1?.image&&!F.has(p1))F.add(p1),H+=p1.image.width*p1.image.height*4}),f.push(a.spec.id+":"+((H-G1)/1e6).toFixed(1))}let B1=0,t=0;for(let a of Z)for(let G1 of a.built.values())if(G1.userData.gpu)B1++,t+=(G1.userData.bytes??=o0(G1))/1e6;return{done:C2,kept:B1,keptMB:Math.round(t),ahead:Q2.size,aheadMB:+(H/1e6).toFixed(1),list:f.join(" "),prebaked:Z.filter((a)=>a.prebaked).length,baked:Z.filter((a)=>a.baked).length,total:Z.length,queued:s.size,painting:Boolean(j1)}},state(){let H=I2;if(!H)return[];return Z.filter((F)=>O.intersectsBox(F.box)).map((F)=>({id:F.spec.id,shown:F.shown,pixels:Math.round(F.size*H[1].clientHeight/H[2]),queued:s.has(F),built:[...F.built.keys()],painting:j1?.entry===F,hidden:F.hidden,batch:W[F.slot],fade:F.fade&&[F.fade.from,F.fade.to,F.fade.voxels||""].join(">"),levels:F.spec.replaces.map((f)=>F.region.architecture.level?.(f)).join(","),target:F.target,prebaked:Boolean(F.prebaked)}))},top(H){let F=Z.find((B1)=>B1.spec.place===H||B1.spec.replaces.includes(H)||B1.spec.clip?.model===H),f=F&&[...F.built.values()].find((B1)=>B1.visible);if(!f)return null;if(!X8.has(f))X8.set(f,new J2.Box3().setFromObject(f).max.y);return X8.get(f)},pick(H){let F=H.intersectObjects(G.children.filter((f)=>f.visible),!0);for(let f of F){let B1=f.object.userData.landmark;if(f.object.userData.batch){if(B1=Z[f.object.geometry.attributes.slot.getX(f.face.a)],!B1||W[B1.slot])continue}if(!B1)continue;let t=B1.spec.place||B1.spec.replaces[0]||B1.spec.clip?.model;if(t)return{id:t,distance:f.distance}}},group:G}}import*as B2 from"three";var o7=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1204.5,-844],[1208.2,-705.8],[1209.8,-488.2],[1210,-850],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1237.5,-845],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var r0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],f3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],n7=800,W0=$3+0.25,i7=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),k8={...w1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},M0=1.3,s7=Math.log(1.15),a0=`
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
    float cards=treeForce<0.?1.-smoothstep(c,c*${M0},span):treeForce;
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
}`,t0=`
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
}`;async function T4($){let J=await n2("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function q4($,J,Q){let M=J.templates[Q],Y=M.vertexCount,N=M.vertexOffset*16,K=new DataView($),G=new Float32Array(Y*3),O=new Int8Array(Y*3),L=new Uint16Array(Y*2),Z=new Uint8Array(Y),I=new Uint8Array(Y),W=new Uint8Array(Y);for(let S=0;S<Y;S++){let A=N+S*16;for(let E=0;E<3;E++)G[3*S+E]=K.getInt16(A+2*E,!0)/64,O[3*S+E]=K.getInt8(A+6+E);Z[S]=K.getUint8(A+9),L[2*S]=K.getUint16(A+10,!0),L[2*S+1]=K.getUint16(A+12,!0),I[S]=K.getUint8(A+14),W[S]=K.getUint8(A+15)}let B=new B2.BufferGeometry;return B.setAttribute("position",new B2.BufferAttribute(G,3)),B.setAttribute("normal",new B2.BufferAttribute(O,3,!0)),B.setAttribute("uv",new B2.BufferAttribute(L,2,!0)),B.setAttribute("kind",new B2.BufferAttribute(Z,1)),B.setAttribute("drop",new B2.BufferAttribute(I,1)),B.setAttribute("ao",new B2.BufferAttribute(W,1)),B.setIndex(new B2.BufferAttribute(new Uint16Array($,J.vertexBytes+M.indexOffset*2,M.indexCount),1)),B}function R4($){let J=$.attributes.kind.array,Q=$.attributes.position.array,M=$.index.array,D=[],Y=[];for(let W=0;W<J.length;W++)if(J[W]===2)Y.push(W);for(let W=0;W<M.length;W+=3)if(J[M[W]]===4)D.push(M[W],M[W+1],M[W+2]);if(Y.length<8)return null;let N=0,K=0,G=Y[0],O=Y[0];for(let W of Y){if(N+=Q[W*3],K+=Q[W*3+2],Q[W*3+1]>Q[G*3+1])G=W;if(Q[W*3+1]<Q[O*3+1])O=W}N/=Y.length,K/=Y.length;let L=[,,,,,,].fill(-1),Z=[,,,,,,].fill(-1);for(let W of Y){if(W===G||W===O)continue;let B=Q[W*3]-N,S=Q[W*3+2]-K,A=B*B+S*S,E=Math.floor((Math.atan2(S,B)/Math.PI+1)*3)%6;if(A>Z[E])Z[E]=A,L[E]=W}let I=L.filter((W)=>W>=0);if(I.length<3)return null;for(let W=0;W<I.length;W++){let B=I[W],S=I[(W+1)%I.length];D.push(G,B,S,O,S,B)}return D}function S4($,J,Q){let Y=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],N=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],K=[150,170,230,230,170,150],G=[0.5,0.75,0.5,0.6666666666666666],O=[],L=[],Z=[],I=[],W=[],B=[],S=[],A=[];for(let U of $){let q=0,T=Math.abs(Math.sin(U[0][0]*12.9898+U[0][1]*78.233)*43758.5453)%1;for(let P=0;P<U.length;P++){let[z,y]=U[P],[x,o]=U[Math.max(0,P-1)],[U1,H1]=U[Math.min(U.length-1,P+1)],p=U1-x,k=H1-o,v=Math.hypot(p,k)||1;if(p/=v,k/=v,P)q+=Math.hypot(z-x,y-o);let X1=k,i=-p,_1=J(z,y),D1=G[0]+(G[1]-G[0])*Math.abs(q/4%2-1),Z1=O.length/3;if(Y.forEach(([j1,u],K1)=>{O.push(z+X1*j1,_1+u,y+i*j1),L.push(Math.round(X1*N[K1][0]*127),Math.round(N[K1][1]*127),Math.round(i*N[K1][0]*127)),Z.push(Math.round(D1*65535),Math.round((G[2]+(G[3]-G[2])*K1/5)*65535)),I.push(2),W.push(0),B.push(K[K1]),S.push(6,T,1)}),P)for(let j1=0;j1<5;j1++){let u=Z1-6+j1,K1=Z1+j1;A.push(u,K1,u+1,u+1,K1,K1+1)}}}let E=new B2.BufferGeometry;E.setAttribute("position",new B2.BufferAttribute(new Float32Array(O),3)),E.setAttribute("normal",new B2.BufferAttribute(new Int8Array(L),3,!0)),E.setAttribute("uv",new B2.BufferAttribute(new Uint16Array(Z),2,!0)),E.setAttribute("kind",new B2.BufferAttribute(new Uint8Array(I),1)),E.setAttribute("drop",new B2.BufferAttribute(new Uint8Array(W),1)),E.setAttribute("ao",new B2.BufferAttribute(new Uint8Array(B),1)),E.setAttribute("treeInfo",new B2.BufferAttribute(new Float32Array(S),3)),E.setIndex(new B2.BufferAttribute(new Uint32Array(A),1)),E.computeBoundingSphere();let V=new B2.Mesh(E,Q);return V.renderOrder=W0,V.layers.enable(3),V}function e0($,J,Q,M,D,Y,N=new Set,K=[]){let G=new B2.Group;$.add(G);let O=new Set(o7.map(([Q1,I1])=>Q1+","+I1)),L=(Q1)=>m7.some(([I1,e,f1])=>(Q1[1]-I1)**2+(Q1[2]-e)**2<f1*f1),Z=[],I=[];J.forEach((Q1,I1)=>{if(!O.has(Q1[1]+","+Q1[2])&&!L(Q1)&&!N.has(Q1))Z.push(Q1),I.push(Number(D[I1])||0)});let W=new Uint8Array(Z.length),B=new Uint8Array(Z.length),S=new B2.ShaderMaterial({uniforms:k8,vertexShader:a0,fragmentShader:t0,side:B2.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:B2.EqualDepth,depthWrite:!1}),A=new B2.ShaderMaterial({uniforms:k8,vertexShader:a0,fragmentShader:t0,side:B2.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),E=new B2.ShaderMaterial({uniforms:k8,vertexShader:a0,fragmentShader:t0,side:B2.DoubleSide}),V=new B2.Object3D,U=new Map,q=new Map,T=!1,P,z=f3[f2().treeDetail]||f3[2],y=[],x=!1,o=null,U1=0,H1=null,p=!1,k=()=>!f2().treeDetail;k8.treeClumps.value=k()?0:1;let v=new Set,X1=0,i=0,_1=0,D1=0,Z1=new Map,j1=new Float32Array(Z.length),u=(Q1)=>Math.abs(Math.round(Q1[1]*7+Q1[2]*13))%2,K1=(Q1)=>Math.abs(Math.sin(Q1[1]*12.9898+Q1[2]*78.233)*43758.5453)%1,z1=(Q1)=>{let[,I1,e,f1]=Q1;return V.position.set(I1,M(I1,e),e),V.rotation.set(0,Math.abs(I1*19+e*37)%6.28,0),V.scale.setScalar(f1),V.updateMatrix(),V.matrix};function k1(Q1){let I1=I[Q1];return I1===1?5:I1===2?7:I1===3?4:I1===4?2:I1===5?9:0}let E1=g8.then(()=>Promise.all([T4("trees-species.bin.gz"),n2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((Q1)=>Q1.ok?Q1.json():null).catch(()=>null),j8(()=>G8("art/3d/tree-atlas.webp")),t8()])).then((Q1)=>N3(()=>Q1)).then(([Q1,I1,e,f1])=>{f1.flipY=!1,f1.anisotropy=4,f1.generateMipmaps=!0,f1.minFilter=B2.LinearMipmapLinearFilter,k8.treeAtlas.value=f1,k8.treeBark.value=I1.barkCells.map((H)=>new B2.Vector4(...H));let K2=new Map;J.forEach((H,F)=>K2.set(H,F)),Z.forEach((H,F)=>{let f=e?.species?.[K2.get(H)];W[F]=f===void 0?k1(F):parseInt(f,36),B[F]=e?.paint?.[K2.get(H)]==="1"?16:0;let B1=e?.scale?.[K2.get(H)];if(B1)Z[F]=[H[0],H[1],H[2],B1]});let d1=Z.map((H)=>H[3]).sort((H,F)=>H-F),P2=d1[d1.length>>1]||1;Z.forEach((H,F)=>{let f=Math.abs(Math.sin(H[1]*39.3468+H[2]*11.135)*24634.6345)%1;j1[F]=Math.min(1.1,Math.max(0.93,Math.sqrt(H[3]/P2)))*(0.97+0.15*f)});let V2=new Map,a1=(H)=>{if(!V2.has(H))V2.set(H,q4(Q1,I1,H));return V2.get(H)},I2=(H,F)=>{let f=0,B1=0,t=0,a=H.map((g)=>{let c=a1(r0[W[g]]+(F?"-farlow-":"-far-")+u(Z[g]));return f+=c.attributes.position.count,B1+=c.index.count,c.userData.coarse??=R4(c)||Array.from(c.index.array),t+=c.userData.coarse.length,c}),G1=new Float32Array(f*3),b1=new Int8Array(f*3),p1=new Uint16Array(f*2),h1=new Uint8Array(f),l1=new Uint8Array(f),n=new Uint8Array(f),J1=new Float32Array(f*3),n1=new Uint32Array(B1),O2=new Uint32Array(t),d2=new Map,T2=0,Y8=0,C=0;H.forEach((g,c)=>{let N1=a[c],R1=N1.attributes.position.count,d=z1(Z[g]).elements,W1=N1.attributes.position.array,q1=N1.attributes.normal.array,m1=W[g],s1=K1(Z[g]);for(let T1=0,o1=3*T2;T1<R1;T1++,o1+=3){let L1=W1[3*T1],Y2=W1[3*T1+1],U2=W1[3*T1+2];G1[o1]=d[0]*L1+d[4]*Y2+d[8]*U2+d[12],G1[o1+1]=d[1]*L1+d[5]*Y2+d[9]*U2+d[13],G1[o1+2]=d[2]*L1+d[6]*Y2+d[10]*U2+d[14];let q2=q1[3*T1],F2=q1[3*T1+1],$2=q1[3*T1+2],L2=d[0]*q2+d[4]*F2+d[8]*$2,E2=d[1]*q2+d[5]*F2+d[9]*$2,W2=d[2]*q2+d[6]*F2+d[10]*$2,l2=127/(Math.hypot(L2,E2,W2)||1);b1[o1]=Math.round(L2*l2),b1[o1+1]=Math.round(E2*l2),b1[o1+2]=Math.round(W2*l2),J1[o1]=m1,J1[o1+1]=s1,J1[o1+2]=1}p1.set(N1.attributes.uv.array,T2*2),h1.set(N1.attributes.kind.array,T2),l1.set(N1.attributes.drop.array,T2),n.set(N1.attributes.ao.array,T2);for(let T1=0;T1<N1.index.count;T1++)n1[Y8+T1]=N1.index.array[T1]+T2;for(let T1 of N1.userData.coarse)O2[C++]=T1+T2;d2.set(g,{start:T2,count:R1,template:N1}),T2+=R1,Y8+=N1.index.count});let w=new B2.BufferGeometry;w.setAttribute("position",new B2.BufferAttribute(G1,3)),w.setAttribute("normal",new B2.BufferAttribute(b1,3,!0)),w.setAttribute("uv",new B2.BufferAttribute(p1,2,!0)),w.setAttribute("kind",new B2.BufferAttribute(h1,1)),w.setAttribute("drop",new B2.BufferAttribute(l1,1)),w.setAttribute("ao",new B2.BufferAttribute(n,1)),w.setAttribute("treeInfo",new B2.BufferAttribute(J1,3)),w.setIndex(new B2.BufferAttribute(n1,1));let b=new B2.Mesh(w,E);b.renderOrder=W0,b.layers.enable(3),b.userData.full=w.index,b.userData.coarse=new B2.BufferAttribute(O2,1),w.computeBoundingSphere();for(let g of d2.values())g.mesh=b;return{mesh:b,refs:d2}},b2=()=>{let H=new Map;return Z.forEach((F,f)=>{let B1=[Math.floor(F[1]/n7),Math.floor(F[2]/n7)].join("/");if(!H.has(B1))H.set(B1,[]);H.get(B1).push(f)}),[...H.values()]},X8=(H,F)=>{for(let f of y)G.remove(f),f.geometry.dispose();y=[],U.clear(),x=F,o=null;for(let{mesh:f,refs:B1}of H){if(p)f.geometry.setIndex(f.userData.coarse);G.add(f),y.push(f);for(let[t,a]of B1)U.set(t,a)}for(let f of s)N2(f,!1);for(let f of v)if(Z1.has(f))M1(f,Z1.get(f));else N2(f,!1)};if(H1=(H,F=!1)=>{let f=++U1,B1=b2();if(!F){X8(B1.map((G1)=>I2(G1,H)),H);return}let t=[];o=H;let a=()=>{if(f!==U1){for(let G1 of t)G1.mesh.geometry.dispose();return}if(t.push(I2(B1[t.length],H)),t.length<B1.length){i7(a);return}X8(t,H),Q()};i7(a)},H1(k()),K.length)G.add(S4(K,M,E));for(let H of r0)for(let F of[0,1]){let f=H+"-near-"+F,B1=a1(f).clone();B1.setAttribute("treeInfo",new B2.InstancedBufferAttribute(new Float32Array(Math.max(3*f3[2].count,z.count)*3),3));let t=new B2.InstancedMesh(B1,S,Math.max(3*f3[2].count,z.count));t.renderOrder=W0,t.layers.enable(3),t.count=0,t.frustumCulled=!1;let a=new B2.InstancedMesh(B1,A,t.instanceMatrix.count);a.instanceMatrix=t.instanceMatrix,a.renderOrder=W0-0.01,a.layers.enable(3),a.count=0,a.visible=!1,a.frustumCulled=!1,t.userData.pre=a,G.add(a,t),q.set(f,t)}if(T=!0,Q(),Y?.(),i1)C1(i1);if(P)Z2(...P)}).catch((Q1)=>console.warn("Trees",Q1));function N2(Q1,I1){let{mesh:e,start:f1,count:K2}=U.get(Q1),d1=e.geometry.attributes.kind,P2=U.get(Q1).kinds??=d1.array.slice(f1,f1+K2);if(I1)d1.array.set(P2,f1);else d1.array.fill(9,f1,f1+K2);d1.addUpdateRange(f1,K2),d1.needsUpdate=!0}let i1=null,s=new Set,m=(Q1)=>{let I1=Q1[1]-i1.x,e=Q1[2]-i1.z,f1=I1*i1.dx+e*i1.dz;return f1>-(i1.back??i1.r)&&f1<Math.max(i1.length,i1.tan?10*Q1[3]/i1.tan+3.4*Q1[3]:0)&&Math.abs(I1*i1.dz-e*i1.dx)<i1.r+3.4*Q1[3]};function C1(Q1){if(i1=Q1,!T)return;for(let I1 of s)if(!v.has(I1))N2(I1,!0);if(s=new Set,i1)Z.forEach((I1,e)=>{if(m(I1)){if(s.add(e),!v.has(e))N2(e,!1)}});if(X1=0,P)Z2(...P);Q()}let O1=(Q1)=>Math.max(1,Math.round(z.span*j1[Q1])),$1=1.24;function M1(Q1,I1){let{mesh:e,start:f1,count:K2}=U.get(Q1),d1=e.geometry.attributes.treeInfo,P2=I1?-I1:1;for(let V2=f1;V2<f1+K2;V2++)d1.array[3*V2+2]=P2;d1.addUpdateRange(3*f1,3*K2),d1.needsUpdate=!0}function Z2(Q1,I1,e=P?.[2]){if(P=[Q1.clone(),I1,e],!T)return;let{flat:f1,radius:K2}=z,d1=e?Math.sin(e.azimuth):0,P2=e?Math.cos(e.azimuth):0,V2=e?Math.sin(e.pitch):1,a1=e?Math.cos(e.pitch):0,I2=e&&!f1?(n)=>{let J1=n[1]-Q1.x,n1=n[2]-Q1.z;return Math.hypot(J1*P2-n1*d1,(J1*d1+n1*P2)*V2-5.5*n[3]*a1)}:(n)=>Math.hypot(n[1]-Q1.x,n[2]-Q1.z),b2=12+0.2*I1,X8=I1*(e?.aspect||1)/2,H=I1/2,F=e&&!f1?(n)=>{let J1=n[1]-Q1.x,n1=n[2]-Q1.z;return Math.max(0,Math.abs(J1*P2-n1*d1)-X8,Math.abs((J1*d1+n1*P2)*V2-5.5*n[3]*a1)-H)}:()=>0,f=z.span*$1*M0,B1=f1?()=>I1<=z.span:(n)=>I1<f*(v.has(n)?1.5:1.25),t=e?.aspect||1,a=e&&!f1?(n)=>{let J1=n[1]-Q1.x,n1=n[2]-Q1.z;return Math.max(Math.abs(J1*P2-n1*d1)/t,Math.abs((J1*d1+n1*P2)*V2-5.5*n[3]*a1))}:I2,G1=Z.map((n,J1)=>[f1?I2(n):a(n),J1,F(n)]).filter(([n,J1,n1])=>!s.has(J1)&&B1(J1)&&(!f1||n<K2)&&n1<(v.has(J1)?2*b2:b2)).sort((n,J1)=>v.has(J1[1])-v.has(n[1])||n[0]-J1[0]),b1=G1.filter((n)=>n[2]===0);_1=b1.length,G1.length=Math.min(G1.length,3*z.count);let p1=(n)=>(n[1]-Q1.x)*d1+(n[2]-Q1.z)*P2;G1.sort(e&&!f1?(n,J1)=>p1(Z[J1[1]])-p1(Z[n[1]]):(n,J1)=>n[0]-J1[0]);let h1=new Set(G1.map(([,n])=>n));if(!f1){let n=Math.exp(Math.round(Math.log(I1)/s7)*s7),J1=k8.treeShadowSpan.value;if(n!==J1){let n1=(O2)=>[...Z1.values()].some((d2)=>O2>d2&&O2<d2*M0);if(k8.treeShadowSpan.value=n,n1(J1)||n1(n))i++,Q()}}if(Math.abs(I1-X1)<X1*0.12&&h1.size===v.size&&[...h1].every((n)=>v.has(n)))return;for(let n of v)if(!h1.has(n)){if(Z1.has(n))M1(n,0),Z1.delete(n);N2(n,!s.has(n))}for(let n of q.values())n.count=0,n.visible=!1;let l1=new Set;for(let[n,J1]of G1){let n1=Z[J1],O2=q.get(r0[W[J1]]+"-near-"+u(n1)),d2=O2.geometry.attributes.treeInfo;if(O2.count>=O2.instanceMatrix.count)continue;let T2=z.detail;if(f1){if(!v.has(J1))N2(J1,!1)}else{let Y8=O1(J1),C=v.has(J1)?Z1.get(J1):void 0,w=Math.max(1,Math.floor(I1/M0)),b=C??Y8;if(C===void 0&&w<Y8&&X1>0)b=w,t1.add(J1);if(Z1.get(J1)!==b)M1(J1,b),Z1.set(J1,b);T2+=2+b,H2.set(J1,[O2,O2.count])}O2.visible=!0,l1.add(J1),d2.setXYZ(O2.count,W[J1]+B[J1],K1(n1),T2),d2.needsUpdate=!0,O2.setMatrixAt(O2.count++,z1(n1)),O2.instanceMatrix.needsUpdate=!0}for(let n of v)if(!l1.has(n)&&h1.has(n)){if(Z1.has(n))M1(n,0),Z1.delete(n);N2(n,!0)}for(let n of q.values())n.userData.pre.count=n.count,n.userData.pre.visible=n.visible;if(D1=b1.filter((n)=>!l1.has(n[1])).length,v=l1,X1=I1,i++,Q(),t1.size&&!Q2)Q2=setTimeout(C2,X2)}let t1=new Set,H2=new Map,X2=60,Q2=0;function C2(){Q2=0;let Q1=P?.[1];for(let I1 of t1){let e=H2.get(I1);if(!v.has(I1)||!e||!Q1){t1.delete(I1);continue}let f1=O1(I1),K2=Z1.get(I1)??f1,d1=K2>=Q1?f1:Math.min(f1,Math.max(K2+1,Math.round(K2*1.04)));if(d1>=f1)d1=f1,t1.delete(I1);M1(I1,d1),Z1.set(I1,d1);let[P2,V2]=e,a1=P2.geometry.attributes.treeInfo;a1.setZ(V2,z.detail+2+d1),a1.needsUpdate=!0}if(t1.size)Q2=setTimeout(C2,X2);else i++;Q()}if(O8((Q1,I1)=>{z=f3[I1.treeDetail]||f3[2],X1=0,k8.treeClumps.value=I1.treeDetail>0?1:0;let e=!I1.treeDetail;if(H1){if(e===x)U1++,o=null;else if(e!==o)H1(e,!0)}if(P)Z2(...P)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:k8,stats:()=>({kept:Z.length,shown:v.size,wanted:_1,hullIn:D1,rising:t1.size,fading:Z1.size,shadowSpan:k8.treeShadowSpan.value,c:[...Z1.values()].sort((Q1,I1)=>Q1-I1)})};return{group:G,update:Z2,get version(){return i},loaded:E1.then(()=>{},()=>{}),coarse(Q1){if(Q1===p)return;p=Q1;for(let I1 of y)I1.geometry.setIndex(Q1?I1.userData.coarse:I1.userData.full)},cut(Q1){if(Q1!==i1&&(Q1||i1))C1(Q1)},season(Q1,I1){if(I1!==void 0)k8.treeDay.value=I1},renderShadow(Q1,I1,e){if(!T)return;let f1=e.layers.mask,K2=I1.background,d1=Q1.autoClear;k8.treeDepth.value=1,e.layers.set(3),I1.background=null,Q1.autoClear=!1,Q1.render(I1,e),k8.treeDepth.value=0,e.layers.mask=f1,I1.background=K2,Q1.autoClear=d1}}}var r7=()=>Z8.tier!=="low",j4="2",B0=new Map;function z4($,J){if(!B0.has($))B0.set($,n2($+"facade-layout.json"+a7(J),{tries:3}).catch((Q)=>{throw B0.delete($),Q}));return B0.get($)}var a7=($)=>($?$+"&":"?")+"atlas="+j4;async function $5($,J,Q,M){let D=["colour"+Q,"mask"+Q,...$.includes("tsinghua")?[]:["sky"]],[Y,...N]=await Promise.all([z4($,J),...D.map((K)=>j8(()=>G8($+"facade-"+K+".webp"+a7(J),{priority:M}),{tries:3}))]);for(let K of N)K.anisotropy=4;return{textures:N,layout:Y}}var t7="orbit-worker.js?v=overview11";async function J5($,J){let Q=globalThis.campusWorkers?.pop()||null;if(!Q&&typeof Worker==="function")Q=new Worker(t7),Q.onerror=(Z)=>{Z.preventDefault?.(),Q.failed=!0};let M=await J,D=M.geometryRevision?"?v="+encodeURIComponent(M.geometryRevision):"",Y=$+"campus.bin.gz"+D,N=()=>n2(Y,{read:"blob",options:{cache:"reload"},tries:3}),K=S3($+"campus-first.bin.gz"),G=n2(K||Y,{read:"blob",fetcher:P8}).then((Z)=>({blob:Z}),(Z)=>({error:Z}));return{catalog:M,geometry:G,appearance:()=>$5($,D,"-preview").then((Z)=>({atlas:Z,full:!1}),()=>$5($,D,"").then((Z)=>({atlas:Z,full:!0}))).catch((Z)=>{return console.warn("Building appearance",$,Z),null}),revision:D,reload:N,full:K?()=>n2(Y,{read:"blob",tries:3}):null,worker:Q}}function k4($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function Z5($,J,Q,M,D,Y,N,K,G=()=>""){let{catalog:O,revision:L}=J,Z=O.models,I=q7($,O,N,Y,Q),W=new Uint8Array(Z.length),B=new S1.DataTexture(W,Z.length,1,S1.RedFormat,S1.UnsignedByteType);B.needsUpdate=!0;let S=new S1.TextureLoader,A=()=>Z8.tier==="low"?1:4,E=S.load("art/3d/materials-preview.webp",Q);E.anisotropy=A();let V=new S1.DataTexture(Uint8Array.from(Z.flatMap((_)=>[v0[_.id]||0,Math.round(255*k4(G(_.id))),Math.round(255*(_.wallLum??0.5)),255])),Z.length,1,S1.RGBAFormat);V.needsUpdate=!0;let U=(_)=>Z.flatMap((R)=>R[_]?[...R[_].map((h)=>Math.min(255,Math.round(h*128))),255]:[0,0,0,0]),q=Z.flatMap((_)=>_.roofSw!==void 0?[_.roofSw,0,0,255]:[0,0,0,0]),T=new S1.DataTexture(Uint8Array.from([...U("tone"),...U("roofTone"),...q]),Z.length,3,S1.RGBAFormat);T.needsUpdate=!0;let P=!1,z=!1,y=Z.some((_)=>v0[_.id]),x={...Y,...B7,...z7(Z,N),finishes:{value:V},tones:{value:T},masonry:{value:E},masonryReady:{value:0},palette:{value:E},paletteNormal:{value:E},paletteDetail:{value:0},visibility:{value:B},count:{value:Z.length},clipLo:{value:Array.from({length:8},()=>new S1.Vector3)},clipHi:{value:Array.from({length:8},()=>new S1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},o=new Float32Array(Z.length*8),U1=new Set(K3.flatMap((_)=>_.replaces||[]));for(let[_,R]of Z.entries())o.set(R.bounds.slice(0,3),_*8),o[_*8+3]=U1.has(R.id)?1:0,o.set(R.bounds.slice(3).map((h,l)=>Math.max(0.01,h-R.bounds[l])),_*8+4);let H1=new S1.DataTexture(o,2,Z.length,S1.RGBAFormat,S1.FloatType);H1.needsUpdate=!0,Object.assign(x,{boxTexture:{value:H1},facadeCrisp:{value:r7()},faceColour:{value:E},faceMask:{value:E},faceSky:{value:E},faceColourPrev:{value:E},faceMaskPrev:{value:E},faceSwap:{value:1},faceSkyWeight:{value:new S1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:E},faceGutter:{value:2},faceAtlas:{value:new S1.Vector2(1,1)}});let p=new Map;O8(()=>{x.facadeCrisp.value=r7(),p.clear(),E.anisotropy=A(),E.needsUpdate=!0,Q()});function k(_,R,h){if(Date.now()<(p.get(_)||0))return;p.set(_,1/0),G8(R,{priority:"low",flipY:!0}).then((l)=>{if(a){l.dispose();return}l.anisotropy=A(),h(l),Q()},()=>p.set(_,Date.now()+30000))}let v=!1,X1=0;function i(_){if(_.value>0)return;let R=performance.now();_.value=0.001;let h=(l)=>{if(a)return;let A1=Math.min(1,Math.max(0,(l-R)/450));if(_.value=Math.max(0.001,1-(1-A1)*(1-A1)*(1-A1)),Q(),A1<1)requestAnimationFrame(h)};requestAnimationFrame(h)}function _1({textures:[_,R,h],layout:l}){if(x.faceReady.value){if(x.faceColourPrev.value!==E)x.faceColourPrev.value.dispose(),x.faceMaskPrev.value.dispose();if(x.faceColourPrev.value=x.faceColour.value,x.faceMaskPrev.value=x.faceMask.value,x.faceSky.value!==E)x.faceSky.value.dispose();let A1=performance.now(),v1=[x.faceColour.value,x.faceMask.value];x.faceSwap.value=0;let u1=(G2)=>{if(a)return;let r1=Math.min(1,Math.max(0,(G2-A1)/450));if(x.faceSwap.value=1-(1-r1)*(1-r1)*(1-r1),Q(),r1<1)return requestAnimationFrame(u1);if(x.faceColourPrev.value===v1[0]){for(let _2 of v1)_2.dispose();x.faceColourPrev.value=x.faceMaskPrev.value=E}};requestAnimationFrame(u1)}if(x.faceRects.value===E){let A1=new Map(l.ids.map((G2,r1)=>[G2,r1])),v1=new Float32Array(Z.length*20);for(let[G2,r1]of Z.entries()){let _2=A1.get(r1.id);if(_2!==void 0)v1.set(l.rects.slice(_2*20,_2*20+20),G2*20)}let u1=new S1.DataTexture(v1,5,Z.length,S1.RGBAFormat,S1.FloatType);u1.needsUpdate=!0,x.faceRects.value=u1,x.faceAtlas.value.set(...l.size),x.faceGutter.value=l.gutter}x.faceColour.value=_,x.faceMask.value=R,x.faceSky.value=h||E,i(x.faceReady)}function D1(_,R=!1){let h=_?N.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(R)h.SOLID=1;return new S1.ShaderMaterial({side:S1.DoubleSide,uniforms:x,defines:h,vertexShader:`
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
        ${k7}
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
        ${Q8}
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;varying float roofSw,landmarked;
        uniform float facadeCrisp;
        #else
        varying vec4 vRoof;
        #endif
        ${U7}
        #ifdef FACADES
        ${w7}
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
        }`})}let Z1=D1(!0),j1=D1(!1),u=D1(!0,!0),K1=D1(!1,!0);d0(j1),d0(K1);let z1=!1,k1=!1,E1=null;function N2(){if(k1||a)return;k1=!0;let _=new S1.BufferGeometry;_.setAttribute("position",new S1.Float32BufferAttribute(new Float32Array(9),3)),_.setAttribute("tint",new S1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),_.setAttribute("owner",new S1.Float32BufferAttribute(new Float32Array(3),1)),_.setAttribute("roofNormal",new S1.Int8BufferAttribute(new Int8Array(12),4,!0));let R=new S1.Group;R.add(new S1.Mesh(_,K1),new S1.Mesh(_,u));for(let h of R.children)h.frustumCulled=!1;e8(R,()=>{if(_.dispose(),a)return;z1=!0,s(),Q()})}let i1=()=>new Set(h1.map((_)=>_.owner));function s(){if(!z1)return;let _=i1(),R=new Set;for(let v1 of d.keys())R.add(v1);let h=(v1,u1)=>{let G2=!R.has(v1)&&W[v1]===255,r1=G2&&!_.has(v1)?K1:G2?O1(v1,u1):j1;if(!Array.isArray(r1)&&u1.geometry.groups.length)u1.geometry.clearGroups(),u1.geometry.userData.splitKey=null;if(u1.material!==r1){u1.material=r1;let _2=Array.isArray(r1)?j1:r1;for(let z2 of u1.children)if(z2.material===j1||z2.material===K1)z2.material=_2}};for(let[v1,u1]of Q2)h(v1,u1);let l=T1?.requested();if(l!=null&&T1.showing(l))for(let v1 of T1.meshes())h(l,v1);let A1=(v1)=>R.has(v1)||_.has(v1);if(E1)for(let[v1,u1]of X2.entries())C1(u1,E1[v1],A1);if(J1)C1(J1,null,A1,R.size+_.size)}let m=[u,Z1];function C1(_,R,h,l){let A1=_.geometry,v1=u,u1=null,G2=R?R.some(h):l>0;if(G2&&!T2.size)v1=Z1;else if(G2){v1=m,u1=[];let r1=(_2,z2)=>{let R2=T2.get(_2);if(!R2||!R2[1])return;let j2=u1.at(-1);if(j2&&j2[2]===z2&&j2[0]+j2[1]===R2[0])j2[1]+=R2[1];else u1.push([R2[0],R2[1],z2])};if(R)for(let _2 of R)r1(_2,h(_2)?1:0);else for(let _2 of T2.keys())r1(_2,h(_2)?1:0)}if(!u1&&!A1.groups.length){_.material=v1;return}if(A1.clearGroups(),u1)for(let[r1,_2,z2]of u1)A1.addGroup(r1,_2,z2);_.material=v1}function O1(_,R){let h=h1.slice(0,8).filter((u1)=>u1.owner===_).map((u1)=>u1.box),l=h.map((u1)=>u1.join(",")).join(";"),A1=R.geometry,v1=R.userData.split;if(v1?.key!==l){let u1=A1.getAttribute("position").array,G2=A1.index?.array,r1=G2?G2.length:A1.getAttribute("position").count,z2=[],R2=-1,j2=0,i2=(t2)=>{if(R2>=0&&R2<2&&t2>j2)z2.push([j2,t2-j2,R2])};for(let t2=0;t2<r1/3;t2++){let _8=G2?G2[t2*3]*3:t2*9,W8=G2?G2[t2*3+1]*3:t2*9+3,l8=G2?G2[t2*3+2]*3:t2*9+6,o8=!0,r2=!1;for(let u2 of h){let T8=!1,B3=!0;for(let M8=0;M8<3;M8++){let n8=u1[_8+M8],U3=u1[W8+M8],i8=u1[l8+M8];if(n8<u2[M8]-0.01&&U3<u2[M8]-0.01&&i8<u2[M8]-0.01||n8>u2[M8+3]+0.01&&U3>u2[M8+3]+0.01&&i8>u2[M8+3]+0.01)T8=!0;if(!(Math.min(n8,U3,i8)>u2[M8]+0.01&&Math.max(n8,U3,i8)<u2[M8+3]-0.01))B3=!1}if(B3){r2=!0;break}if(!T8)o8=!1}let e1=r2?R2===1?1:2:o8?0:1;if(e1!==R2)i2(t2*3),R2=e1,j2=t2*3}i2(r1);let H8=[];for(let t2 of z2){let _8=t2[2]===0&&t2[1]<3000?[t2[0],t2[1],1]:t2,W8=H8.at(-1);if(W8&&W8[2]===_8[2]&&_8[0]-W8[0]-W8[1]<=(_8[2]===1?3000:0))W8[1]=_8[0]+_8[1]-W8[0];else H8.push([..._8])}v1=R.userData.split={key:l,groups:H8,materials:v1?.materials||[K1,j1]}}if(A1.userData.splitKey!==l||!A1.groups.length){A1.clearGroups();for(let[u1,G2,r1]of v1.groups)A1.addGroup(u1,G2,r1);A1.userData.splitKey=l}return v1.materials}let $1=new S1.BufferGeometry;$1.setAttribute("position",new S1.Float32BufferAttribute(new Float32Array(9),3)),$1.setAttribute("tint",new S1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),$1.setAttribute("owner",new S1.Float32BufferAttribute(new Float32Array(3),1));let M1=new S1.Mesh($1,Z1);M1.frustumCulled=!1,$.add(M1);let Z2,t1=null,H2=0,X2=[],Q2=new Map,C2=new Map,Q1=new S1.Vector3,I1=new S1.Matrix4,e=new S1.Frustum,f1=new S1.Frustum,K2=new S1.Frustum,d1=new S1.Matrix4,P2=new S1.Vector3,V2=new S1.Vector2,a1=Z.map((_)=>new S1.Box3(new S1.Vector3(..._.bounds.slice(0,3)),new S1.Vector3(..._.bounds.slice(3)))),I2=a1.map((_)=>_.getSize(new S1.Vector3).length()),b2=new Map,X8=3,H=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),F=new Set,f=[],B1=[],t=new Set,a=!1,G1=!1,b1=new Float64Array(Z.length),p1=new Set,h1=[],l1=new Set;for(let _=0;_<Z.length;_++){let R=Z[_],h=Math.floor(R.origin[0]/180)+","+Math.floor(R.origin[2]/180);if(!C2.has(h))C2.set(h,[]);C2.get(h).push({index:_,origin:R.origin,count:R.count,offset:R.offset,retint:R.retint,bounds:R.bounds})}function n(_,R){let h=new S1.BufferGeometry;if(h.setAttribute("position",new S1.BufferAttribute(_.position,3)),h.setAttribute("tint",new S1.BufferAttribute(_.tint,4,!0)),h.setAttribute("owner",new S1.BufferAttribute(_.owner,1)),_.roof)h.setAttribute("roofNormal",new S1.BufferAttribute(_.roof,4,!0));if(_.index)h.setIndex(new S1.BufferAttribute(_.index,1));if(_.box&&_.box[0]<=_.box[3]){let A1=_.box;h.boundingBox=new S1.Box3(new S1.Vector3(A1[0],A1[1],A1[2]),new S1.Vector3(A1[3],A1[4],A1[5])),h.boundingSphere=h.boundingBox.getBoundingSphere(new S1.Sphere)}else v7(h,_.position);let l=new S1.Mesh(h,R);if(l.renderOrder=$3,R===Z1)l.layers.enable(2),$.add(l);else e8(l,()=>{if(!l.userData.gone)$.add(l),Q()});return l}let J1=null,n1=!1;function O2(_,R,h){let l=new S1.BufferGeometry;l.setAttribute("position",new S1.BufferAttribute(_.position,3)),l.setAttribute("tint",new S1.BufferAttribute(_.tint,4,!0)),l.setAttribute("owner",new S1.BufferAttribute(_.owner,1));let A1=_.position;for(let[u1,[G2,r1]]of R.entries()){let _2=new S1.BufferGeometry;for(let j2 of["position","tint","owner"])_2.setAttribute(j2,l.getAttribute(j2));_2.setDrawRange(G2,r1);let z2=_2.boundingBox=new S1.Box3;if(h&&r1)z2.min.fromArray(h,u1*6),z2.max.fromArray(h,u1*6+3);else for(let j2=G2;j2<G2+r1;j2++)z2.expandByPoint(Q1.set(A1[j2*3],A1[j2*3+1],A1[j2*3+2]));_2.boundingSphere=z2.getBoundingSphere(new S1.Sphere);let R2=new S1.Mesh(_2,Z1);R2.renderOrder=$3,R2.layers.enable(2),$.add(R2),X2.push(R2)}let v1=[...C2.values()];if(v1.length===R.length)E1=v1.map((u1)=>u1.map((G2)=>G2.index));if(h){l.boundingBox=new S1.Box3;for(let u1 of X2)l.boundingBox.union(u1.geometry.boundingBox);l.boundingSphere=l.boundingBox.getBoundingSphere(new S1.Sphere)}else l.computeBoundingBox(),l.computeBoundingSphere();J1=new S1.Mesh(l,Z1),J1.renderOrder=$3,J1.visible=!1,$.add(J1);for(let u1 of p1)w(u1,!0);for(let u1 of new Set(h1.map((G2)=>G2.owner)))g(u1)}let d2=new Map,T2=new Map;function Y8(_=(R)=>Z[R].count){T2.clear();let R=0;for(let h of C2.values())for(let l of h){let A1=_(l.index);T2.set(l.index,[R,A1*3]),R+=A1*3}}Y8();function C(_,R){let[h,l]=T2.get(R);_.addUpdateRange(h*3,l*3),_.needsUpdate=!0}function w(_,R){if(!J1)return;let h=J1.geometry.getAttribute("position"),l=h.array,[A1,v1]=T2.get(_);if(R&&!d2.has(_)){if(!v1)return;d2.set(_,l.slice(A1*3,(A1+v1)*3));for(let u1=A1+1;u1<A1+v1;u1++)l.copyWithin(u1*3,A1*3,A1*3+3);C(h,_)}else if(!R&&d2.has(_))l.set(d2.get(_),A1*3),d2.delete(_),C(h,_)}let b=new Map;function g(_){if(!J1)return;let R=J1.geometry.getAttribute("position"),h=R.array,l=b.get(_);if(l)l.idx.forEach((r1,_2)=>h.set(l.keep.subarray(_2*3,_2*3+3),r1*3)),b.delete(_);let A1=h1.filter((r1)=>r1.owner===_).map((r1)=>r1.box),v1=[],[u1,G2]=T2.get(_);if(A1.length)for(let r1=u1;r1<u1+G2;r1+=3){let _2=(h[r1*3]+h[r1*3+3]+h[r1*3+6])/3,z2=(h[r1*3+1]+h[r1*3+4]+h[r1*3+7])/3,R2=(h[r1*3+2]+h[r1*3+5]+h[r1*3+8])/3;if(A1.some((j2)=>_2>j2[0]&&_2<j2[3]&&z2>j2[1]&&z2<j2[4]&&R2>j2[2]&&R2<j2[5]))v1.push(r1,r1+1,r1+2)}if(v1.length){let r1=new Float32Array(v1.length*3);v1.forEach((_2,z2)=>r1.set(h.subarray(_2*3,_2*3+3),z2*3));for(let _2=0;_2<v1.length;_2+=3){let z2=v1[_2]*3;for(let R2 of[v1[_2+1],v1[_2+2]])h.set(h.subarray(z2,z2+3),R2*3)}b.set(_,{idx:v1,keep:r1})}C(R,_)}let c=new Set,N1=0,R1=null,d=new Map,W1=[];function q1(_){N1=0,W1.length=0,$.updateMatrixWorld();for(let[R,h]of d){W1.push(a1[R].clone().applyMatrix4($.matrixWorld));let l=Math.min(1,R3(h,_,h.duration||200)/(h.duration||200));if(W[R]=Math.round(h.from+(h.to-h.from)*l),l===1){if(d.delete(R),!h.to&&Q2.has(R))Q2.get(R).visible=!1;h.done?.()}}if(B.needsUpdate=!0,s(),Q.damage)Q.damage(W1);else Q();if(d.size)N1=requestAnimationFrame(q1)}function m1(_,R,h=0){if(p1.has(_))return;let l=R?255:0;if(d.get(_)?.to===l||!d.has(_)&&W[_]===l)return;if(h&&!l){if(d.delete(_),W[_]=0,B.needsUpdate=!0,s(),h>1)Q();return}if(d.set(_,{from:W[_],to:l,start:performance.now(),duration:200}),s(),!N1)N1=requestAnimationFrame(q1)}function s1(){s();for(let _ of c){let R=Q2.get(_);if(R)R.visible=!T1.showing(_);let h=R||T1.showing(_)?255:0;m1(_,h!==0)}Q()}let T1=R7(Z,L,(_)=>n(_,j1),(_)=>{_.userData.gone=!0,$.remove(_),_.geometry.dispose()},s1);function o1(_){let R=Q2.get(_);if(!R)return;R.userData.gone=!0,$.remove(R),R.geometry.dispose();for(let h of R.children)h.geometry.dispose();Q2.delete(_),W[_]=0,B.needsUpdate=!0}let L1=(_)=>f2().midModels&&Z[_].mid||0,Y2=(_)=>L1(_)||Z[_].detail;function U2(){if(!K()||!G1||a)return;while(F.size<X8){let _=(l)=>!Q2.has(l)&&!t.has(l)&&!F.has(l),R=f.find(_)??B1.find(_);if(R===void 0)return;F.add(R);let h=Z[R];Z2.postMessage({key:R,url:N+"models/"+h.file+(L1(R)?".mid.bin.gz?v="+O.midRevision:".bin.gz"+L),roofs:!0,glazing:!0,groups:[[{index:R,origin:h.origin,offset:0,count:Y2(R),retint:h.retint}]]})}}function q2(_){if(a||G1)return;if(++H2>=3){console.error(N+"campus.bin.gz",_),D();return}J.full=null,console.warn("Retrying overview",N,_),setTimeout(()=>{if(a)return;J.reload().then((R)=>{t1={...t1,compressed:R},Z2.postMessage(t1)},(R)=>{console.error(N+"campus.bin.gz",R),D()})},U0(H2))}function F2(){if(J.worker?.failed)J.worker.terminate();Z2=J.worker&&!J.worker.failed?J.worker:new Worker(t7),J.worker=null,Z2.onmessage=L2,Z2.onerror=(_)=>{if(_.preventDefault?.(),Z2.terminate(),a)return;if(++$2>=3){console.error("Geometry worker",N,_.message),D();return}setTimeout(()=>{if(a)return;if(F2(),F.clear(),!G1&&t1)Z2.postMessage(t1);else U2();if(E2&&!W2)_3.then(v2)},U0($2))}}let $2=0;function L2({data:_}){if(a)return;if(_.error){if(_.key==="base"){q2(_.error);return}if(_.key==="full"){K8(_.error);return}let R=_.key,h=(b2.get(R)||0)+1;if(b2.set(R,h),t.add(R),F.delete(R),h<3)setTimeout(()=>{t.delete(R),U2()},h*1200);U2();return}if(_.batch){if(_.key==="base")$.remove(M1),$1.dispose();if(_.key==="full"){I8(_);return}if(_.key==="base"&&_.counts)Y8((R)=>_.counts[R]);if(_.key==="base"&&_.ranges)O2(_.batch,_.ranges,_.boxes);else if(_.key==="base"){let R=n(_.batch,Z1);X2.push(R)}else if(f.includes(_.key)||B1.includes(_.key)){let R=f.includes(_.key),h=n(_.batch,j1);if(Q2.set(_.key,h),h.visible=R&&!T1.showing(_.key),R)m1(_.key,!0);let l=x7(Z[_.key],_.key,N);if(l){let A1=new S1.Mesh(l,j1);A1.renderOrder=$3,h.add(A1)}s()}Q()}if(_.done){if(_.key==="full")return;if(_.key==="base"){if(!G1)G1=!0,M(),N2();if(J.full&&!E2)E2=!0,_3.then(v2)}else F.delete(_.key);U2()}}let E2=!1,W2=!1,l2=0;function v2(){if(a)return;J.full().then((_)=>{if(!a)Z2.postMessage({key:"full",compressed:_,groups:[...C2.values()],merged:!0})},K8)}function K8(_){if(a)return;if(++l2<3)setTimeout(v2,U0(l2));else console.warn("Full overview",N,_?.message||_)}function I8({batch:_,ranges:R,boxes:h}){if(a||!_||W2)return;W2=!0;for(let l of X2)$.remove(l),l.geometry.dispose();if(X2.length=0,J1)$.remove(J1),J1.geometry.dispose(),J1=null;d2.clear(),b.clear(),Y8(),O2(_,R,h),J1.visible=n1;for(let l of X2)l.visible=!n1;s(),Q()}F2(),J.geometry.then(({blob:_,error:R})=>{if(R){console.error("Overview geometry",N,R),D();return}t1={key:"base",compressed:_,groups:[...C2.values()],merged:!0},Z2.postMessage(t1)});let g2=a1.reduce((_,R)=>_.union(R),new S1.Box3),o2=null;function y2(){return o2??=J.appearance().then((_)=>{if(!_||a)return;if(v){for(let R of _.atlas.textures)R.dispose();return}_1(_.atlas),v=_.full,Q()}),o2}J.geometry=null;let p8=!1;function Y1(){if(p8||!R1||a)return;p8=!0,queueMicrotask(()=>{if(p8=!1,!a)F1.update(...R1)})}let F1={inView(_){return _.updateMatrixWorld(),e.setFromProjectionMatrix(I1.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse)),e.intersectsBox(g2)},requestAppearance:y2,surfaces(){return J1?{position:J1.geometry.getAttribute("position").array,owner:J1.geometry.getAttribute("owner").array,models:Z}:null},setWide(_){if(n1=_,!J1||J1.visible===_)return;J1.visible=_;for(let R of X2)R.visible=!_},shadowPass(_){if(!J1)return;if(n1){if(_)J1.layers.enable(2);else J1.layers.disable(2);return}J1.visible=_;for(let R of X2)R.visible=!_;if(_)J1.layers.enable(2);else J1.layers.disable(2)},update(_,R,h,l){if(R1=[_,R,h,l],I1.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),e.setFromProjectionMatrix(I1),!o2&&e.intersectsBox(g2))e3.then(y2);let A1=h/Math.max(1,R.clientHeight);if(G1&&A1<1.5)I(e);if(Q1.copy(P2).project(_),P2.copy(_.position),Math.hypot(Q1.x,Q1.y)<2)V2.set(-Q1.x,-Q1.y);else V2.set(0,0);if(V2.lengthSq()>0.000001)V2.normalize();d1.makeScale(0.5555555555555556,0.5555555555555556,1),d1.elements[12]=-V2.x*0.35,d1.elements[13]=-V2.y*0.35,f1.setFromProjectionMatrix(d1.multiply(I1));let v1=[],u1=[];for(let e1=0;e1<Z.length;e1++){let u2=Z[e1];if(p1.has(e1)||l1.has(e1)||!f1.intersectsBox(a1[e1]))continue;let T8=I2[e1]*R.clientHeight/h,B3=c.has(e1),M8=u2.id===l;if(T8<(B3?58:62)&&!M8)continue;Q1.fromArray(u2.origin).project(_);let n8=Math.hypot(Q1.x,Q1.y);if(!e.intersectsBox(a1[e1])){u1.push([T8/(1+0.8*n8)*(1+0.6*Math.max(0,(Q1.x*V2.x+Q1.y*V2.y)/Math.max(n8,0.001))),e1]);continue}v1.push([M8?1/0:T8,e1,B3])}v1.sort((e1,u2)=>u2[0]-e1[0]),u1.sort((e1,u2)=>u2[0]-e1[0]);let{triangleBudget:G2,nearModels:r1,textureSize:_2}=f2(),z2=_2>=1024;f=[];let R2=0;if(H)v1.length=u1.length=0;for(let[,e1]of v1){if(f.length&&(R2+Y2(e1)>G2||f.length>=r1))continue;f.push(e1),R2+=Y2(e1)}B1=[];let j2=0;for(let[,e1]of u1){if(B1.length>=r1/2||j2+Y2(e1)>G2*0.5)break;B1.push(e1),j2+=Y2(e1)}let i2=new Set(f);if(c=i2,z2&&G1&&!v&&Date.now()>=X1)X1=1/0,j3.then(()=>$5(N,L,"","low")).then((e1)=>{if(a)return;_1(e1),v=!0,Q()}).catch(()=>{X1=Date.now()+30000});if(G1&&!z)z=!0,j3.then(()=>{if(a)return;let e1=M7();if(e1.albedo!=="materials-preview")k(e1.albedo,"art/3d/"+e1.albedo+".webp",(u2)=>{x.palette.value=u2});if(e1.normal)k(e1.normal,"art/3d/"+e1.normal+".webp",(u2)=>{x.paletteNormal.value=u2,i(x.paletteDetail)})});if(G1&&y&&!x.masonryReady.value&&!P)P=!0,j3.then(()=>Y0("campus-masonry")).then((e1)=>{if(a)return;x.masonry.value=e1,i(x.masonryReady),Q()}).catch(()=>{}).finally(()=>{P=!1});let H8=null,t2=1/0;if(A1<0.125)for(let e1 of f){if(!Z[e1].parts)continue;Q1.fromArray(Z[e1].origin).project(_);let u2=Z[e1].id===l?0:Math.hypot(Q1.x,Q1.y)*(T1.showing(e1)?0.8:1);if(u2<0.9&&u2<t2)t2=u2,H8=e1}T1.update(H8);let _8=performance.now(),W8=new Set(B1);for(let e1 of f)b1[e1]=_8;let l8=[...Q2.keys()].filter((e1)=>!i2.has(e1)&&!d.has(e1)).sort((e1,u2)=>W8.has(u2)-W8.has(e1)||b1[u2]-b1[e1]),o8=0,r2=G2*(Z8.tier==="low"?0.6:1);for(let e1 of l8)if((o8+=Y2(e1))>r2)o1(e1);d1.makeScale(0.7407407407407407,0.7407407407407407,1),K2.setFromProjectionMatrix(d1.multiply(I1));for(let[e1,u2]of Q2){let T8=i2.has(e1)||e.intersectsBox(a1[e1])?0:K2.intersectsBox(a1[e1])?2:1;m1(e1,i2.has(e1),T8),u2.visible=(i2.has(e1)||W[e1]>0)&&!T1.showing(e1)}U2()},inspect(_){let R=Z.findIndex((h)=>h.id===_);return{index:R,replaced:p1.has(R),mask:W[R],near:Q2.has(R),nearVisible:Q2.get(R)?.visible,parts:T1.showing(R),partMeshes:T1.meshes().length,desired:f.includes(R),ahead:B1.includes(R),pending:[...F]}},debugLevel(_){for(let[R,h]of Q2)W[R]=_===null?c.has(R)?255:0:_,h.visible=W[R]>0&&!T1.showing(R);d.clear(),B.needsUpdate=!0,s(),Q()},streaming(){let _=(R)=>[...R].map((h)=>Z[h].id);return{atlas:v?"full":x.faceReady.value>0?"preview":"none",desired:_(f),ahead:_(B1),near:_(Q2.keys()),pending:_(F),failed:_(t),triangles:f.reduce((R,h)=>R+Y2(h),0),inView:Z.map((R,h)=>[R.id,f1.intersectsBox(a1[h]),e.intersectsBox(a1[h]),Math.round(I2[h]*R1[1].clientHeight/R1[2]),Y2(h),W[h],p1.has(h),R.file,R.bounds.map((l)=>Math.round(l))]).filter((R)=>R[2]).map((R)=>R.join("|"))}},level(_){let R=Z.findIndex((h)=>h.id===_);if(R<0||p1.has(R)||d.has(R)||T1.showing(R)||T1.requested()===R)return null;return W[R]===255&&Q2.get(R)?.visible?"near":W[R]===0?"far":null},yieldTo(_){let R=Z.findIndex((h)=>h.id===_);if(R<0||l1.has(R))return;l1.add(R),Y1()},replace(_,R,h=0){let l=Z.findIndex((v1)=>v1.id===_);if(l<0)return!1;l1.delete(l);let A1=R&&h?F1.level(_):null;if(A1){if(p1.add(l),f=f.filter((v1)=>v1!==l),c.delete(l),A1==="far")o1(l);if(A1==="near")w(l,!0),d.set(l,{from:255,to:0,start:performance.now(),duration:h,done:()=>{if(p1.has(l))o1(l),W[l]=255,B.needsUpdate=!0,s()}});else d.set(l,{from:0,to:255,start:performance.now(),duration:h,done:()=>{if(p1.has(l))w(l,!0),s()}});if(s(),!N1)N1=requestAnimationFrame(q1);return Q(),Y1(),!0}if(R){if(p1.add(l),d.delete(l),f=f.filter((v1)=>v1!==l),c.delete(l),o1(l),W[l]=255,T1.showing(l)||T1.requested()===l)T1.update(null);w(l,!0)}else p1.delete(l),d.delete(l),W[l]=0,w(l,!1);return B.needsUpdate=!0,s(),Q(),Y1(),!0},clip(_,R,h){let l=Z.findIndex((A1)=>A1.id===_);if(l<0)return!1;if(h1=h1.filter((A1)=>A1.owner!==l||!R.includes(A1.box)),h)for(let A1 of R)h1.push({owner:l,box:A1});if(h1.length>8)console.warn("Too many clip boxes",h1.length);return h1.slice(0,8).forEach((A1,v1)=>{x.clipLo.value[v1].fromArray(A1.box,0),x.clipHi.value[v1].fromArray(A1.box,3),x.clipOwner.value[v1]=A1.owner}),x.clipCount.value=Math.min(8,h1.length),g(l),s(),Q(),!0},pick(_){let R=_.intersectObjects([...Q2.values()].filter((h)=>h.visible).concat(T1.meshes(),X2),!1);for(let h of R){let l=h.object.geometry.getAttribute("owner").getX(h.face.a);if((h.object===J1||X2.includes(h.object))&&W[l])continue;return{id:Z[l].id,distance:h.distance}}}};return F1}function e7($,J,Q,M,D){let Y=Math.ceil(2*M/1.5),N=J-M,K=Q-M,G=new Float32Array(Y*Y).fill(-1e4),O=new Float32Array(Y*Y).fill(-1e4),L=new Float32Array(Y*Y).fill(1e4),Z=(W,B)=>[Math.floor((W-N)/1.5),Math.floor((B-K)/1.5)],I=(W,B,S,A,E,V)=>{let[U,q]=Z(W,B),[T,P]=Z(S,A);for(let z=Math.max(0,q);z<=Math.min(Y-1,P);z++)for(let y=Math.max(0,U);y<=Math.min(Y-1,T);y++){if(V&&!V(N+(y+0.5)*1.5,K+(z+0.5)*1.5))continue;let x=z*Y+y;if(E>G[x])G[x]=E}};for(let{position:W,owner:B,models:S}of $.meshes){let A=new Uint8Array(S.length);S.forEach((E,V)=>{if(D.has(E.id))A[V]=1});for(let E=0;E+8<W.length;E+=9){let V=W[E],U=W[E+2],q=W[E+3],T=W[E+5],P=W[E+6],z=W[E+8],y=Math.min(V,q,P),x=Math.max(V,q,P),o=Math.min(U,T,z),U1=Math.max(U,T,z);if(x<N||y>N+Y*1.5||U1<K||o>K+Y*1.5)continue;if(A[B[E/3]])continue;let H1=(q-V)*(z-U)-(P-V)*(T-U);if(Math.abs(H1)<0.0001)continue;let p=Math.max(W[E+1],W[E+4],W[E+7]);if(x-y<1.5&&U1-o<1.5){I(y,o,x,U1,p);continue}let k=Math.sign(H1);I(y,o,x,U1,p,(v,X1)=>k*((q-V)*(X1-U)-(v-V)*(T-U))>=-0.6&&k*((P-q)*(X1-T)-(v-q)*(z-T))>=-0.6&&k*((V-P)*(X1-z)-(v-P)*(U-z))>=-0.6)}}for(let{id:W,bounds:B}of $.boxes||[]){if(D.has(W))continue;let S=(B[3]-B[0])*0.08,A=(B[5]-B[2])*0.08;I(B[0]+S,B[2]+A,B[3]-S,B[5]-A,B[4])}for(let[W,B,S,A,E]of $.trees||[]){if(Math.abs(W-J)>M+E||Math.abs(B-Q)>M+E)continue;let[V,U]=Z(W-E,B-E),[q,T]=Z(W+E,B+E);for(let P=Math.max(0,U);P<=Math.min(Y-1,T);P++)for(let z=Math.max(0,V);z<=Math.min(Y-1,q);z++){let y=N+(z+0.5)*1.5-W,x=K+(P+0.5)*1.5-B;if(y*y+x*x>E*E)continue;let o=P*Y+z;O[o]=Math.max(O[o],S),L[o]=Math.min(L[o],A)}}return{n:Y,x0:N,z0:K,solid:G,crown:O,crownLow:L}}function b3($,J,Q,M,D=!0,Y=null){let N=Math.PI/180,K=Math.cos(M*N),G=[Math.sin(Q*N)*K,Math.sin(M*N),Math.cos(Q*N)*K],[O,L,Z,I,W,B]=J,S=Math.max(1,W-L),A=[],E=(H1,p,k,v,X1,i)=>{let _1=H1*G[0]+p*G[2];if(_1<0.12)return;for(let D1=0;D1<5;D1++)for(let[Z1,j1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let u=(D1+0.5)/5,K1=Math.min(1.5,S*0.3);A.push([k+(X1-k)*u+H1*0.6,L+K1+(S-K1)*Z1*0.9,v+(i-v)*u+p*0.6,_1*j1])}};E(0,1,O,B,I,B),E(0,-1,O,Z,I,Z),E(1,0,I,Z,I,B),E(-1,0,O,Z,O,B);for(let H1=0;H1<3;H1++)for(let p=0;p<3;p++)A.push([O+(I-O)*(H1+0.5)/3,W+0.3,Z+(B-Z)*(p+0.5)/3,0.35]);if(Y)for(let H1 of[-3,0,3])for(let p of[1.2,3.5,Math.min(S,8)]){let k=Y[0]+G[2]*H1+G[0]*0.8,v=Y[1]-G[0]*H1+G[2]*0.8;A.push([k,L+p,v,3])}let{n:V,x0:U,z0:q,solid:T,crown:P,crownLow:z}=$,y=-1e4;for(let H1=0;H1<T.length;H1++){if(T[H1]>y)y=T[H1];if(P[H1]>y)y=P[H1]}let x=1.0499999999999998/Math.max(0.2,Math.hypot(G[0],G[2])),o=0,U1=0;for(let[H1,p,k,v]of A){let X1=0;for(let i=x;;i+=x){let _1=H1+G[0]*i,D1=p+G[1]*i,Z1=k+G[2]*i;if(D1>y)break;let j1=Math.floor((_1-U)/1.5),u=Math.floor((Z1-q)/1.5);if(j1<0||u<0||j1>=V||u>=V)break;let K1=u*V+j1;if(D1<T[K1]+2){X1=1;break}if(D&&D1<P[K1]&&D1>z[K1]){if(X1+=0.3,X1>=1){X1=1;break}}}o+=X1*v,U1+=v}return U1?o/U1:0}var G0=35,D0=20,X5=14,Q5=24;function $6($,J,Q,M,{turn:D=!0,maxPitch:Y=G0,turnLimit:N=45,trees:K=!0,entrance:G=null}={}){let O=D?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((I)=>Math.abs(I)<=N):[0],L=[M];for(let I=Math.ceil((M+1)/5)*5;I<=Y;I+=5)L.push(I);let Z={azimuth:Q,pitch:M,hidden:b3($,J,Q,M,K,G),cost:0};if(Z.cost=Z.hidden,Z.hidden<0.08)return Z;for(let I of O)for(let W of L){if(!I&&W===M)continue;let B=b3($,J,Q+I,W,K,G),S=B+0.0045*Math.abs(I)+0.006*(W-M);if(S<Z.cost)Z={azimuth:Q+I,pitch:W,hidden:B,cost:S}}return Z}function J6($,J,Q,{entrance:M=null,aspect:D=1,free:Y=1,shift:N=0,low:K=0.22,extent:G=0,least:O=22,wall:L=0,roof:Z=1,over:I=Z}={}){let W=J*Math.PI/180,B=Q*Math.PI/180,S=Math.sin(W),A=Math.cos(W),E=Math.cos(W),V=-Math.sin(W),U=($[0]+$[3])/2,q=($[2]+$[5])/2,T=($[3]-$[0])/2,P=($[5]-$[2])/2,z=U,y=q;if(M)[z,y]=M;else if(Math.max(T,P)>10.5){let k1=0.92*Math.min(Math.abs(S)>0.001?T/Math.abs(S):1e9,Math.abs(A)>0.001?P/Math.abs(A):1e9);z=U+S*k1,y=q+A*k1}let x=0,o=0,U1=0;for(let k1 of[$[0],$[3]])for(let E1 of[$[2],$[5]])for(let N2 of[$[1],$[4]]){let i1=k1-z,s=E1-y,m=i1*E+s*V;x=Math.min(x,m),o=Math.max(o,m),U1=Math.max(U1,-(i1*S+s*A)*Math.sin(B)+(N2-$[1])*Math.cos(B))}let p=1.08*Math.min(o-x,M?90:1e9)/Math.max(D,0.8),k=U1/((0.47+K)*Y),v=G||Math.max(O,p,Math.min(k,1.5*Math.max(p,40)*Math.max(1,0.75/Y))),X1=(L||$[4]-$[1])*Math.cos(B),i=Math.max(0,U1-X1),_1=N-K*Y,D1=(k1)=>Math.max(0,(0.5-_1)*k1-X1)/k1,j1=[((k1)=>Math.min(i/k1,D1(k1)))(v),D1(v)];if(j1[0]>I){if(v=Math.max(O,Math.min(v,X1/Math.max(0.05,0.5-_1-Z))),D1(v)>Z)_1=Math.min(N+0.08,0.5-Z-X1/v)}let u=v*D,K1=Math.max(-u/6,Math.min(u/6,(x+o)/2)),z1=-_1*v/Math.max(0.2,Math.sin(B));return{target:[z-S*z1+E*K1,$[1],y-A*z1+V*K1],extent:v,entrance:[z,y],width:o-x,roof:[...j1,D1(v)]}}import*as s2 from"three";function Z6([$,J,Q,M,D,Y],N){let K=-M,G=Q,O=N($,J),L=D/2,Z=Math.max(2,Math.round(D/3.6)),I=[];for(let W=0;W<=Z;W++){let B=-L+0.15+(D-0.3)*W/Z;for(let S of[-1,1]){let A=S*(Y/2-0.25),E=$+Q*B+K*A,V=J+M*B+G*A;I.push([E,Math.min(O,N(E,V)-0.03),V,B,A])}}return I}var X6={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},y3=48,M3=0.9,I0=1.12,w4=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],Q6=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],x4=[0.25,0.2,0.06,0.24,0.28,0.1],Y5={...w1,bikeExtras:{value:1},bikeScale:{value:0.05}},v4=`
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
}`,g4=`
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
}`;function f4(){let $=[],J=[],Q=[],M=[];function D(W,B,S,A,E,V,U){let q=[W,B,S,A];for(let T of[0,1,2,0,2,3])$.push(...q[T]),J.push(...E),M.push(V),Q.push(...U?U[T]:[0,0])}D([-M3,0,0],[M3,0,0],[M3,I0,0],[-M3,I0,0],[0,0,1],0,[[-M3,0],[M3,0],[M3,I0],[-M3,I0]]);let Y=0.31,N=1.01;D([Y-0.02,N,-0.28],[Y+0.02,N,-0.28],[Y+0.02,N,0.28],[Y-0.02,N,0.28],[0,1,0],1),D([Y+0.02,N-0.025,-0.28],[Y+0.02,N-0.025,0.28],[Y+0.02,N+0.005,0.28],[Y+0.02,N+0.005,-0.28],[1,0,0],1),D([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let K=0.47,G=0.79,O=0.8,L=0.99,Z=0.17;D([K,O,-Z],[G,O,-Z],[G,L,-Z],[K,L,-Z],[0,0,-1],3),D([G,O,Z],[K,O,Z],[K,L,Z],[G,L,Z],[0,0,1],3),D([G,O,-Z],[G,O,Z],[G,L,Z],[G,L,-Z],[1,0,0],3),D([K,O,Z],[K,O,-Z],[K,L,-Z],[K,L,Z],[-1,0,0],3),D([K,O,-Z],[K,O,Z],[G,O,Z],[G,O,-Z],[0,1,0],3);let I=new s2.InstancedBufferGeometry;return I.setAttribute("position",new s2.Float32BufferAttribute($,3)),I.setAttribute("normal",new s2.Float32BufferAttribute(J,3)),I.setAttribute("uv",new s2.Float32BufferAttribute(Q,2)),I.setAttribute("part",new s2.Float32BufferAttribute(M,1)),I}function b4($,J){let Q=[],M=[],D=[],Y=[0.3,0.72,0.74],N=[0.17,0.55,0.47];for(let[G,O,L,Z,I,W]of $){let B=-Z,S=L,A=J(G,O),U=(H1,p,k)=>[G+L*H1+B*p,A+k,O+Z*H1+S*p],q=(H1)=>2.3+0.55*Math.cos(Math.PI*H1/W),T=(H1,p,k,v)=>{let X1=[p[0]-H1[0],p[1]-H1[1],p[2]-H1[2]],i=[k[0]-H1[0],k[1]-H1[1],k[2]-H1[2]],_1=[X1[1]*i[2]-X1[2]*i[1],X1[2]*i[0]-X1[0]*i[2],X1[0]*i[1]-X1[1]*i[0]],D1=Math.hypot(..._1)||1;if(_1[1]<0)_1.forEach((Z1,j1)=>_1[j1]=-_1[j1]);for(let Z1 of[H1,p,k])Q.push(...Z1),M.push(...v),D.push(_1[0]/D1,_1[1]/D1,_1[2]/D1)},P=(H1,p,k,v,X1)=>{T(H1,p,k,X1),T(H1,k,v,X1)},z=I/2,y=6,x=[...Array(7)].map((H1,p)=>-W/2+W*p/6);for(let H1=0;H1<6;H1++){let[p,k]=[x[H1],x[H1+1]];P(U(-z,p,q(p)),U(z,p,q(p)),U(z,k,q(k)),U(-z,k,q(k)),Y)}let o=Math.max(2,Math.round(I/3.6)),U1=Z6([G,O,L,Z,I,W],J);for(let H1=0;H1<=o;H1++){let p=-z+0.15+(I-0.3)*H1/o;for(let k of[0,1]){let[,v,,,X1]=U1[2*H1+k],i=v-A;P(U(p-0.045,X1,i),U(p+0.045,X1,i),U(p+0.045,X1,q(X1)),U(p-0.045,X1,q(X1)),N),P(U(p,X1-0.045,i),U(p,X1+0.045,i),U(p,X1+0.045,q(X1)),U(p,X1-0.045,q(X1)),N)}for(let k=0;k<6;k++){let[v,X1]=[x[k],x[k+1]];P(U(p-0.04,v,q(v)-0.12),U(p+0.04,v,q(v)-0.12),U(p+0.04,X1,q(X1)-0.12),U(p-0.04,X1,q(X1)-0.12),N)}}for(let H1 of[-1,1]){let p=H1*(W/2-0.25);P(U(-z,p,q(p)-0.2),U(z,p,q(p)-0.2),U(z,p,q(p)-0.02),U(-z,p,q(p)-0.02),N)}}let K=new s2.BufferGeometry;return K.setAttribute("position",new s2.Float32BufferAttribute(Q,3)),K.setAttribute("color",new s2.Float32BufferAttribute(M,3)),K.setAttribute("normal",new s2.Float32BufferAttribute(D,3)),K.computeBoundingSphere(),K}var y4=()=>new s2.ShaderMaterial({uniforms:w1,vertexColors:!0,side:s2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${Q8}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function _0($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function Y6($,J,Q,M){let D=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",Y=new s2.Group;Y.name="street-life",$.add(Y);let N=null,K=!1,G=null,O=null,L=null,Z=null,I=!1,W=null,B="",S=()=>D?null:X6[Z8.tier];function A(){if(K||N||!S())return;K=!0,fetch("art/environment/street-life.json").then((T)=>{if(!T.ok)throw Error("street-life");return T.json()}).then((T)=>{if(N=T,E(),W)q(...W)}).catch((T)=>{K=!1,console.warn("Street life",T)})}function E(){let T=[],P=[],z=[],y=[],x=[];for(let[k,v,X1,i,_1,D1,Z1,j1,u]of N.rows){let K1=x4[D1]??0.25;for(let z1=0;z1<_1;z1++){let k1=_0(j1*31.7+z1*7.13+k*0.01);if(k1>Z1)continue;let E1=_0(k1*91.3+z1),N2=_0(E1*57.1+j1),i1=k+X1*z1*N.pitch+(N2-0.5)*0.08,s=v+i*z1*N.pitch,m=u+(E1-0.5)*0.32+(N2<0.08?Math.PI:0),C1=(E1-0.5)*0.24,O1=i1+Math.cos(u)*C1,$1=s+Math.sin(u)*C1;T.push(O1),P.push($1),z.push(Q(O1,$1)),y.push(m);let M1=_0(j1*3.1+Math.floor(z1/6)*17.7),Z2=M1<K1,t1=Z2?w4[Math.floor(M1/K1*3)%3]:Q6[Math.floor(E1*Q6.length*0.999)];x.push(Math.round(t1[0]*255),Math.round(t1[1]*255),Math.round(t1[2]*255),Z2||E1>0.62?255:0)}}G={px:Float32Array.from(T),pz:Float32Array.from(P),py:Float32Array.from(z),yaw:Float32Array.from(y),colour:Uint8Array.from(x),count:T.length},O=new Map;for(let k=0;k<G.count;k++){let v=Math.floor(G.px[k]/y3)+","+Math.floor(G.pz[k]/y3);if(!O.has(v))O.set(v,[]);O.get(v).push(k)}let o=f4(),U1=X6.high.count,H1=new s2.InstancedBufferAttribute(new Float32Array(U1*4),4),p=new s2.InstancedBufferAttribute(new Uint8Array(U1*4),4,!0);if(H1.setUsage(s2.DynamicDrawUsage),p.setUsage(s2.DynamicDrawUsage),o.setAttribute("iPose",H1),o.setAttribute("iColor",p),o.instanceCount=0,L=new s2.Mesh(o,new s2.ShaderMaterial({uniforms:Y5,vertexShader:v4,fragmentShader:g4,side:s2.DoubleSide})),L.frustumCulled=!1,L.visible=!1,Y.add(L),N.sheds.length)Z=new s2.Mesh(b4(N.sheds,Q),y4()),Z.layers.enable(2),Y.add(Z);U()}function V(T){if(!N||I===T)return;I=T;for(let P of N.hide)for(let z of J)if(z.architecture?.replace(P,T))break}function U(){let T=S();if(Z)Z.visible=!!T;if(V(!!T),!T&&L)L.visible=!1;B="",M()}function q(T,P){W=[T.clone(),P];let z=S();if(!z){if(L?.visible)L.visible=!1,M();return}if(!N){A();return}let y=P/Math.max(320,innerHeight);if(Y5.bikeScale.value=y,P>z.span||y>0.12){if(L.visible)L.visible=!1,M();return}Y5.bikeExtras.value=z.extras&&P<260?1:0;let x=P*1.35+20,o=x*0.2,U1=[Math.round(T.x/o),Math.round(T.z/o),Math.round(Math.log2(P)*4),z.count].join("/");if(U1===B){if(!L.visible)L.visible=!0,M();return}B=U1;let H1=[],p=Math.floor((T.x-x)/y3),k=Math.floor((T.x+x)/y3),v=Math.floor((T.z-x)/y3),X1=Math.floor((T.z+x)/y3);for(let j1=p;j1<=k;j1++)for(let u=v;u<=X1;u++){let K1=O.get(j1+","+u);if(!K1)continue;for(let z1 of K1){let k1=Math.hypot(G.px[z1]-T.x,G.pz[z1]-T.z);if(k1<x)H1.push(k1,z1)}}let i=[];for(let j1=0;j1<H1.length;j1+=2)i.push(j1);if(i.length>z.count)i=i.sort((j1,u)=>H1[j1]-H1[u]).slice(0,z.count);let _1=L.geometry,D1=_1.attributes.iPose,Z1=_1.attributes.iColor;i.forEach((j1,u)=>{let K1=H1[j1+1];D1.array.set([G.px[K1],G.py[K1],G.pz[K1],G.yaw[K1]],u*4),Z1.array.set(G.colour.subarray(K1*4,K1*4+4),u*4)}),_1.instanceCount=i.length,D1.clearUpdateRanges(),Z1.clearUpdateRanges(),D1.addUpdateRange(0,i.length*4),Z1.addUpdateRange(0,i.length*4),D1.needsUpdate=Z1.needsUpdate=!0,L.visible=i.length>0,M()}return O8(()=>{if(N)U();else A();if(W)q(...W)}),A(),{group:Y,update:q,stats:()=>({loaded:!!N,bikes:G?.count||0,shown:L?.visible?L.geometry.instanceCount:0,sheds:N?.sheds.length||0})}}async function zJ($,J,Q,M){let D=()=>$.isConnected,Y=(X)=>$.querySelector("#"+X),N=Y("orbit-status"),K=Y("view"),G=Y("view")?.querySelector(".sky-wash"),O=Y("orbit-canvas"),L=Y("place"),Z=D2.MathUtils.clamp,I=D2.MathUtils.degToRad,W=D2.MathUtils.radToDeg,B={clientWidth:0,clientHeight:0};function S(){B.clientWidth=K.clientWidth,B.clientHeight=K.clientHeight}S();let A=new URLSearchParams(location.search).get("pixel")==="1",E=window.CAMPUS,V=new Map([...window.PKU_BUILDINGS,...E.landscapes,...E.places].map((X)=>[X.id,X])),U=new D2.Raycaster,q=new D2.Vector2,T,P=()=>sessionStorage;function z(){let X=document.createElement("canvas").getContext("webgl2");return X?.getExtension("WEBGL_lose_context")?.loseContext(),Boolean(X)}function y(X){Q?.(!1,X)}let x=(X)=>j8(X,{tries:2,onRetry:(j,r)=>console.warn("Retrying map data",r,j?.message||j)}),o=n2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:P8}),U1=[J5("art/3d/",o),x(()=>g0()),n2("data/heritage-trees.json",{fetcher:P8}),n2("data/map-names.json",{fetcher:P8}),x(()=>g0("art/tsinghua/")),J5("art/tsinghua/",z3("catalog")),z3("places"),n2("art/environment/scene.json?v=20261224r",{fetcher:P8}),n2("art/environment/water-tiles.json",{fetcher:P8}),x(()=>O7())],H1=0,[p,k,v,X1,i,_1,D1,Z1,j1,u]=await Promise.all(U1.map((X)=>X.then((j)=>{return M?.(30+Math.round(36*++H1/U1.length),"正在载入地形与道路"),j})));Promise.all([p.geometry,_1.geometry]).then(l5);let K1=p.catalog,z1=_1.catalog,k1=(X,j)=>X>=k.info.bounds[0]&&j>=k.info.bounds[1]&&X<=k.info.bounds[2]&&j<=k.info.bounds[3],E1={...k,info:{...k.info,labels:[...k.info.labels,...i.info.labels]},height:(X,j)=>k1(X,j)?k.height(X,j):i.height(X,j),set:(X,j)=>{k.set(X,j),i.set(X,j)}},N2=new Set(z1.models.filter((X)=>X.outside).map((X)=>X.id));for(let X of D1)if(!V.has(X.id)&&!N2.has(X.id))V.set(X.id,{...X,campus:"thu"});for(let X of X1){let j=V.get(X.id);V.set(X.id,{...j,...X,name:X.guide?X.name:j?.name||X.name,aliases:[...new Set([...X.aliases||[],X.name,j?.name].filter(Boolean))]})}I6(V),V.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let i1={...D6,...G6(K1)};K1.models=K1.models.filter((X)=>!i1[X.id]);for(let X of Object.keys(i1))V.delete(X);for(let[X,j]of[[K1,k],[z1,i]])for(let r of X.models){let P1=L5(r,j);r.origin[1]+=P1,r.bounds[1]+=P1,r.bounds[4]+=P1}try{T=await j8(()=>new D2.WebGLRenderer({canvas:O,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(X){throw K5({store:P,probe:z,reload:()=>location.reload(),card(){},stopped:()=>!D()}),Object.assign(Error("WebGL initialization failed",{cause:X}),{code:"graphics"})}V6(T.getContext());let s=W6(P);if(Z8.source!=="override"&&Y3.indexOf(s?.tier)>=0&&Y3.indexOf(s.tier)<Y3.indexOf(Z8.tier))i3(s.tier,"recovery");let m=A&&new URLSearchParams(location.search).get("bake")==="1";if(m)for(let X of Y3)Object.assign(f2(X),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(m)i3("high","override");T.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let C1=new D2.WebGLRenderTarget(1,1);n5((X)=>{let j=T.getRenderTarget();T.setRenderTarget(C1);try{return T.compileAsync(X,$1,O1)}finally{T.setRenderTarget(j)}});let O1=new D2.Scene;O1.background=new D2.Color(15197654);let $1=new D2.OrthographicCamera(-100,100,100,-100,0.1,1e4),M1=new m0($1,O);function Z2(X){M1.mouseButtons.LEFT=X?D2.MOUSE.ROTATE:D2.MOUSE.PAN,M1.mouseButtons.RIGHT=D2.MOUSE.ROTATE,Y("pan-mode").setAttribute("aria-pressed",String(!X)),Y("rotate-mode").setAttribute("aria-pressed",String(X));let j=A?"拖动平移":X?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",r=A?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";K.setAttribute("aria-label",(A?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?r:j+"。滚轮缩放。")),$.querySelector(".hint").textContent=j+"　/　滚轮缩放　/　点击建筑定位"}Y("pan-mode").onclick=()=>Z2(!1),Y("rotate-mode").onclick=()=>Z2(!0),Z2(!1),M1.minPolarAngle=I(25),M1.maxPolarAngle=I(70),M1.screenSpacePanning=!1,M1.enableDamping=!1,M1.rotateSpeed=0.65,M1.zoomSpeed=1.05,M1.zoomToCursor=!0;let t1=new Map([...K1.models,...z1.models].map((X)=>[X.id,X]));for(let X of V.values()){let j=X.members?.map((r)=>t1.get(r)).filter(Boolean);if(j?.length)X.bounds=[0,1,2].map((r)=>Math.min(...j.map((P1)=>P1.bounds[r]))).concat([3,4,5].map((r)=>Math.max(...j.map((P1)=>P1.bounds[r]))))}for(let X of K1.models)if(!V.has(X.id))V.set(X.id,{id:X.id,name:M6,district:"建筑",unlisted:!0});let H2=new Intl.Collator("zh-CN",{numeric:!0}),X2=new Set(E.places.map((X)=>X.id)),Q2=new Map;for(let X of[...V.values()].filter((j)=>!j.unlisted).sort((j,r)=>H2.compare(j.name,r.name))){let j=X2.has(X.id)?"校园地标":X.district||"建筑";if(!Q2.has(j)){let r=document.createElement("optgroup");r.label=j,Q2.set(j,r)}Q2.get(j).append(new Option(X.name,X.id))}if(Q2.has("校园地标"))L.append(Q2.get("校园地标"));for(let[X,j]of Q2)if(X!=="校园地标")L.append(j);let C2=!1,Q1=null,I1=0,e=0,f1,K2,d1="",P2=!1,V2,a1,I2,b2,X8,H,F=Y("place-card"),f=(X,j)=>[39.992-j/111034.48,116.304+X/85403.82];function B1(X){let j=V.get(X),r=t1.get(X);if(r)return[r.origin[0],r.origin[2]];if(j?.bounds)return[(j.bounds[0]+j.bounds[3])/2,(j.bounds[2]+j.bounds[5])/2];if(j?.point)return j.point;let P1=d2.anchor(j);return[P1.x,P1.z]}function t(X){let j=V.get(X);if(!j){F.hidden=!0;return}let r=j.campus==="thu"||(j.district||"").startsWith("清华")?"清华大学":"北京大学",P1=X2.has(j.id)?"校园地标":j.district||"建筑";Y("place-kicker").textContent=P1.includes("清华")||P1.includes("北大")||P1==="校园地标"?P1+" · "+r:r+" · "+P1,Y("place-name").textContent=j.name;let x1=U6(j,O6(j.name,j.aliases)),y1=Y("place-note");y1.textContent=x1,y1.hidden=!x1;let[g1,h2]=f(...B1(X));F.dataset.coords=g1.toFixed(5)+", "+h2.toFixed(5);let p2=Y("place-copy");p2.lastChild.textContent="复制坐标",p2.title=F.dataset.coords,F.hidden=!1}function a(X){if(L.value=X,L.selectedIndex<0)L.value=""}function G1(X){if(X===d1&&F.hidden===!X)return;if(d1=X,a(X),t(X),X&&!V.get(X)?.unlisted)p1(X)}function b1(){try{let X=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(X)?X.filter((j)=>typeof j==="string"):[]}catch{return[]}}function p1(X){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([X,...b1().filter((j)=>j!==X)].slice(0,5)))}catch{}}Y("place-close").onclick=()=>{G1(""),g2(),$2(),clearTimeout(K2),K2=setTimeout(I8,100)},Y("place-locate").onclick=()=>{if(d1)G2(d1)},Y("place-sun").onclick=()=>{let X=Y("env-button");if(X.getAttribute("aria-expanded")!=="true")X.click()},Y("place-copy").onclick=async()=>{let X=Y("place-copy"),j=X.lastChild;try{await navigator.clipboard.writeText(F.dataset.coords),j.textContent="已复制"}catch{j.textContent=F.dataset.coords}clearTimeout(X._reset),X._reset=setTimeout(()=>{j.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(F.hidden?0:F.offsetHeight)+"px")}).observe(F);let h1=new D2.Group;O1.add(h1);let l1=z5(T),n=k5(T.getContext()),J1=e0(O1,[...k.info.trees,...i.info.trees,...Z1.extraTrees||[],...Z1.streetTrees||[],...Z1.avenueTrees||[]],$2,E1.height,Z1.forms,()=>n1.invalidate(),Z8.tier==="low"?new Set(Z1.streetTrees||[]):new Set,Z1.hedges||[]),n1=H7(O1,T,J1,Z1,E1.height,$2,()=>{clearTimeout(K2),K2=setTimeout(I8,180)},Y,D),O2={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(X)=>b2?.top(X)},d2=L7(V,t1,X2,E1,G2,Y("pins"),O,[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")]),T2=()=>200/$1.zoom,Y8=q5(T,j1,$2),C=()=>[...Y("map-layers").querySelectorAll("select,input[type=checkbox]")].sort((X,j)=>(X.type==="checkbox")-(j.type==="checkbox")),w=()=>C().map((X)=>X.type==="checkbox"?X.checked:X.value);function b(X){C().forEach((j,r)=>{let P1=X?.[r];if(j.type==="checkbox"){if(typeof P1==="boolean"&&j.checked!==P1)j.checked=P1,j.dispatchEvent(new Event("change",{bubbles:!0}))}else if(typeof P1==="string"&&j.value!==P1)[...j.parentElement.querySelectorAll("[data-value]")].find((x1)=>x1.dataset.value===P1)?.click()})}let g=!1;async function c(){if(g)return;g=!0,I8(),await K5({store:P,state:{tier:Z8.tier,layers:w(),cut:Q1},probe:z,reload:()=>location.reload(),card:()=>y("graphics"),stopped:()=>!N1.lost||!D()||document.hidden}),g=!1}let N1=N6({watching:()=>D()&&!document.hidden,onLost(){if(delete O.dataset.ready,cancelAnimationFrame(I1),I1=0,Y8.stop(),Z8.source!=="override"){let X=Y3.indexOf(Z8.tier);if(X>0)i3(Y3[X-1],"recovery")}y("context")},onRestored(){delete O.dataset.ready,Y2.clear(),q1=null,l1.invalidate(),n1.invalidate(),$2()},onGiveUp:c});if(m)window.__bake={look:(X,j,r)=>y2(new D2.Vector3(X,0,j),45,30,r),ready:()=>P2&&Boolean(O.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:T,scene:O1,camera:$1,controls:M1,env:n1,frames:l1,drawScene:(X)=>R1(X),render:()=>L2(),motion:(X)=>{E2=X}};for(let X of["input","change"])$.addEventListener(X,()=>l1.invalidate(),!0);function R1(X){let j=T2(),r=j>900,{farDetail:P1}=f2(),x1=r&&(P1===0||j>1500&&P1<2),y1=!x1?1:P1===0&&j>1500?4:2;k.merge(r,y1),i.merge(r,y1),J1.coarse(x1),I2?.setWide(r),H?.setWide(r),V2?.setWide(r),a1?.setWide(r),n1.focus(M1.target,$1);let g1=j>=350;if(g1)V2?.shadowPass(!0),a1?.shadowPass(!0);try{n1.renderShadow(l1.damageDraw)}finally{if(g1)V2?.shadowPass(!1),a1?.shadowPass(!1)}T.render(O1,X)}function d(){if(P2&&C2&&D()&&!I1)e=performance.now(),I1=requestAnimationFrame(L2)}let W1=0,q1=null,m1=null,s1=0,T1=0,o1=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],L1=new Uint8Array(4096),Y2=new Map,U2=0;function q2(){let X=T.getContext();if(!X||T.getRenderTarget()||q1||typeof X.fenceSync!=="function"||X.isContextLost())return;if(I3()){if(!U2)U2=setTimeout(function y1(){if(U2=I3()?setTimeout(y1,1000):0,!U2)d()},1000);return}if(m1!==X)m1=X,Y2.clear();let j=O.getBoundingClientRect(),r=T.getPixelRatio(),P1=[];try{for(let y1 of o1){let g1=y1.getBoundingClientRect();if(!g1.width||g1.bottom<j.top||g1.top>j.bottom||g1.right<j.left||g1.left>j.right)continue;let h2=Math.min(32,Math.max(1,Math.round(g1.width*r))),p2=Math.min(32,Math.max(1,Math.round(g1.height*r))),k2=Math.round((g1.left-j.left+g1.width/2)*r-h2/2),w2=Math.round((j.bottom-g1.bottom+g1.height/2)*r-p2/2),A2=Y2.get(y1);if(!A2)A2=X.createBuffer(),Y2.set(y1,A2),X.bindBuffer(X.PIXEL_PACK_BUFFER,A2),X.bufferData(X.PIXEL_PACK_BUFFER,L1.byteLength,X.STREAM_READ);else X.bindBuffer(X.PIXEL_PACK_BUFFER,A2);X.readPixels(Math.max(0,k2),Math.max(0,w2),h2,p2,X.RGBA,X.UNSIGNED_BYTE,0),P1.push({surface:y1,buffer:A2,w:h2,h:p2})}}catch{return}finally{X.bindBuffer(X.PIXEL_PACK_BUFFER,null)}if(!P1.length)return;let x1=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);X.flush(),q1={gl:X,sync:x1,jobs:P1,at:performance.now()},setTimeout(F2,40)}function F2(){if(!q1)return;let{gl:X,sync:j,jobs:r,at:P1}=q1,x1=performance.now();if(X.isContextLost()||X!==T.getContext()){q1=null;return}if(X.getSyncParameter(j,X.SYNC_STATUS)!==X.SIGNALED){if(x1-P1>T0)s1=x1+8000,R0(8000);setTimeout(F2,100);return}if((x1<s1||I3())&&x1-T1<500){setTimeout(F2,250);return}X.deleteSync(j),q1=null;let y1=performance.now();try{for(let{surface:g1,buffer:h2,w:p2,h:k2}of r){X.bindBuffer(X.PIXEL_PACK_BUFFER,h2),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,L1,0,p2*k2*4);let w2=0,A2=0,B8=0;for(let w8=0;w8<p2*k2*4;w8+=16){let U8=(L1[w8]*0.299+L1[w8+1]*0.587+L1[w8+2]*0.114)/255;w2+=U8,A2+=U8*U8,B8++}let $8=w2/B8,J8=Math.sqrt(Math.max(0,A2/B8-$8*$8)),R8=$8<0.64&&($8>0.1||J8>0.06);if(window.__orbit)(window.__orbit.chrome??={})[g1.className.split(" ")[0]]={mean:+$8.toFixed(3),sd:+J8.toFixed(3),dense:R8};if(g1.dataset.backdrop==="dense"!==R8)if(R8)g1.dataset.backdrop="dense";else delete g1.dataset.backdrop}}catch{}finally{X.bindBuffer(X.PIXEL_PACK_BUFFER,null)}if(performance.now()-y1>50)s1=performance.now()+8000,R0(8000)}function $2(){l1.invalidate(),d()}$2.damage=(X)=>{l1.damage(X),d()};function L2(){if(I1&&!m&&D()&&n.full()){let k2=performance.now()-e;if(k2>T0)q0(k2);I1=requestAnimationFrame(L2);return}if(I1)q0(performance.now()-e);if(I1=0,!D())return;if(!N1.canDraw(T.getContext()))return;let X=k.thematic,j=f2(),r=P2&&!m&&Z8.tier!=="low"&&X.envPhysical.value&&X.water.value&&X.envIce.value<0.5&&T2()<850&&Y8.eligible($1)?1-D2.MathUtils.smoothstep(T2(),600,850):0,P1=l1.capture($1,(k2)=>{E1.set("waterMask",!0),w1.envHeightMask.value=1;try{R1(k2)}finally{E1.set("waterMask",!1),w1.envHeightMask.value=0}},1,j.msaa,r>0?Y8.reach($1):0,!m&&Z8.tier!=="low"),x1=performance.now();if(T1=x1,clearTimeout(v2),l1.scissored&&!m)v2=setTimeout(()=>{if(!E2&&!I1&&D()&&l1.fill())d()},400);if(Y8.present($1,P1,r),P1.drawn)n.push();if(O2.center=M1.target,d2.render($1,K,T2(),d1,O2),!E2&&x1-W1>280)W1=x1,q2();if(!O.dataset.ready)O.dataset.ready="true",N.textContent="",Q?.(!0),o5();if(O2.coordinates){let{x:k2,z:w2}=M1.target,[A2,B8,$8,J8]=i.info.bounds,R8=k2>=A2&&k2<=$8&&w2>=B8&&w2<=J8;Y("ground-readout").textContent=(116.304+k2/85403.82).toFixed(5)+"° E　"+(39.992-w2/111034.48).toFixed(5)+"° N"+(R8?"　地形约 "+(E1.height(k2,w2)+E1.info.datum).toFixed(1)+" m":"")}let y1=W(M1.getAzimuthalAngle()),g1=90-W(M1.getPolarAngle()),h2=W(Math.atan2(Math.sin(I(y1)),Math.sin(I(g1))*Math.cos(I(y1))));Y("north").style.transform="rotate("+h2+"deg)";{let k2=Y("angle"),w2=Math.round(g1)+"°";if(k2.value!==w2)k2.value=w2,k2.setAttribute("aria-label","俯角 "+w2),k2.title="俯角 "+w2+"（视线与地面的夹角）"}let p2=A?"":((0.12+0.88*D2.MathUtils.smoothstep(T2(),220,1500))*(1-0.67*D2.MathUtils.smoothstep(g1,35,50))).toFixed(2);if(G&&G.style.opacity!==p2)G.style.opacity=p2;O.dataset.azimuth=y1.toFixed(2),O.dataset.pitch=g1.toFixed(2),O.dataset.span=T2().toFixed(2)}let E2=!1,W2,l2=0,v2=0;function K8(){if(!P2||!C2||!D()||f1)return;f1=setTimeout(()=>{if(f1=0,!D())return;$1.updateMatrixWorld();let X=T2()/Math.max(1,B.clientHeight),j=(B.clientWidth+B.clientHeight)*X;for(let r of[k,i])r.detail(X,M1.target,j);I2?.detail(X),V2?.update($1,B,T2(),d1),a1?.update($1,B,T2(),d1),b2?.update($1,B,T2()),J1.update(M1.target,T2(),{azimuth:M1.getAzimuthalAngle(),pitch:Math.PI/2-M1.getPolarAngle(),aspect:$1.right/$1.top}),X8?.update(M1.target,T2())},E2?150:85)}function I8(){if(!D())return;let X=new URLSearchParams;if(n1.write(X),d1)X.set("place",d1);if(Z8.source==="override")X.set("quality",Z8.tier);X.set("at",[M1.target.x,M1.target.y,M1.target.z].map((r)=>r.toFixed(1)).join(",")),X.set("orbit",[W(M1.getAzimuthalAngle()),90-W(M1.getPolarAngle()),T2()].map((r)=>r.toFixed(1)).join(",")),history.replaceState(null,"","#"+X),J?.();let j=Y("pixel-link");if(j.setAttribute("data-camera-link",""),j.href="index.html?pixel=1#"+X,Y("atlas-link").href="pixel.html#"+X,A)$.querySelector("nav [data-resume=orbit]").href="index.html#"+X}function g2(){if(Q1)Q1=null,J1.cut(null)}function o2(){if(Q1&&(d1!==Q1.id||T2()>320||Math.hypot(M1.target.x-Q1.tx,M1.target.z-Q1.tz)>45))g2();j5($1,M1,i.info.bounds),d(),K8(),clearTimeout(K2),K2=setTimeout(I8,220)}M1.addEventListener("change",o2);function y2(X,j,r,P1,x1=20){M1.maxPolarAngle=I(90-x1);let y1=I(A?45:j),g1=I(A?30:Z(r,x1,65)),h2=3600;M1.target.copy(X),$1.position.set(X.x+h2*Math.sin(y1)*Math.cos(g1),X.y+h2*Math.sin(g1),X.z+h2*Math.cos(y1)*Math.cos(g1)),$1.zoom=Z(200/P1,M1.minZoom,M1.maxZoom),$1.updateProjectionMatrix(),M1.update(),o2()}let p8=new D2.Vector2;function Y1(){if(!D())return;let{clientWidth:X,clientHeight:j}=B,r=X/j;$1.left=-100*r,$1.right=100*r,$1.top=100,$1.bottom=-100,M1.minZoom=200/Math.max(5700,6000/r),M1.maxZoom=50;let P1=f2(),x1=A?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,P1.maxDpr,Math.sqrt(P1.pixelBudget/(X*j)));O.style.imageRendering=A?"pixelated":"auto";let y1=T.getSize(p8);if(T.getPixelRatio()!==x1||y1.x!==X||y1.y!==j)T.setPixelRatio(x1),T.setSize(X,j,!1);l1.invalidate(),$1.updateProjectionMatrix(),o2()}M1.addEventListener("start",()=>{if(clearTimeout(W2),E2)return;E2=!0,$.classList.add("manipulating"),b2?.motion(!0),n1.motion(!0)}),M1.addEventListener("end",()=>{clearTimeout(W2),W2=setTimeout(()=>{if(E2=!1,$.classList.remove("manipulating"),b2?.motion(!1),n1.motion(!1),!D())return;K8(),d()},360)});let F1=null,_=null,R=null,h=()=>{return F1??=[...k.info.trees,...i.info.trees,...Z1.extraTrees||[],...Z1.streetTrees||[],...Z1.avenueTrees||[]].map(([,X,j,r])=>{let P1=E1.height(X,j);return[X,j,P1+8.3*r,P1+2.6*r,3.4*r]}),_??=K3.flatMap((X)=>X.replaces.map((j)=>t1.get(j)).filter(Boolean).map((j)=>({id:j.id,bounds:j.bounds}))),{boxes:_,trees:F1}},l=null,A1=null;function v1(X){if(l)return l[X]||null;A1??=n2("data/building-fronts.json").then((j)=>{if(l=j,R&&d1===R.id&&R.view?.equals($1.position)&&$1.zoom===R.zoom)G2(R.id)},()=>{l={}});return}function u1(X,j,r){if(!j||K.clientWidth>=K.clientHeight)return{};if(X)return X.roof?{roof:X.roof,over:0,...X.near?{least:X.near}:{}}:{};return r<=Q5+1?{roof:0.25,over:0.2}:{}}function G2(X){if(X==="thu/avenue"){_8("avenue");return}let j=V.get(X),r=j?.bounds?j.members.map((U8)=>t1.get(U8)).filter(Boolean):null,P1=t1.get(X)||(r?{bounds:j.bounds}:null);if(!j)return;G1(X),R=null,g2();let x1=K3.find((U8)=>U8.place===X&&U8.at),y1,g1;if(P1)g1=P1.bounds,y1=r?new D2.Vector3((g1[0]+g1[3])/2,g1[1],(g1[2]+g1[5])/2):new D2.Vector3(...P1.origin);else if(x1){let[U8,b8]=x1.at,r8=E1.height(U8,b8),S8=x1.radius;y1=new D2.Vector3(U8,r8+1,b8),g1=[U8-S8*0.7,r8,b8-S8*0.7,U8+S8*0.7,r8+Math.max(3,Math.min(10,S8*0.6)),b8+S8*0.7]}else y1=d2.anchor(j),g1=[y1.x-3,y1.y-0.5,y1.z-3,y1.x+3,y1.y+3,y1.z+3];let h2=Math.max(0.95,K.clientWidth/K.clientHeight),p2=Math.hypot(g1[3]-g1[0],g1[5]-g1[2]),k2=g1[4]-g1[1],w2=Math.max(22,1.24*p2/h2,1.2*(p2*0.48+k2*0.85));if(!P1&&!x1)w2=X==="relation/21716245"?320:135;let A2=s0(X)||(r?.length?s0(r[0].id):null);if(A2?.phone&&K.clientWidth<K.clientHeight)A2={...A2,...A2.phone};let B8=!A2&&P1&&!r?v1(X):null,$8=A2?A2.azimuth:B8?B8[2]:P1||x1?0:W(M1.getAzimuthalAngle()),J8=A2?A2.tilt:P1||x1?Q5:Math.min(45,90-W(M1.getPolarAngle())),R8=A2?.look||A2?.front||(B8?B8.slice(0,2):null);if(A2)w2=Math.max(w2,30);if(A2?.extent)w2=A2.extent;let w8=y1;if((P1||x1)&&!A){let U8=[V2?.surfaces(),a1?.surfaces()].filter(Boolean);R=U8.length<2||B8===void 0?{id:X}:null;let b8=e7({meshes:U8,...h()},(g1[0]+g1[3])/2,(g1[2]+g1[5])/2,Math.min(260,Math.max(90,w2*1.6)),new Set([X,...(r||[]).map((a8)=>a8.id)])),r8=!!(A2||B8);if(!r8&&P1)$8=(g1[3]-g1[0]>=g1[5]-g1[2]?[0,180]:[-90,90]).map((m8)=>[m8,b3(b8,g1,m8,J8,!1)+(m8===0||m8===-90?0:0.04)]).sort((m8,q3)=>m8[1]-q3[1])[0][0];let S8=A2?.tilt<D0,X3=S8?{azimuth:$8,pitch:Math.max(X5,J8)}:$6(b8,g1,$8,Z(J8,D0,G0),{turn:!0,maxPitch:G0,turnLimit:A2?30:r8?45:90,trees:!r8,entrance:R8});if(Math.abs(X3.azimuth-$8)>20)R8=null;$8=X3.azimuth,J8=X3.pitch;let x8=j2(),L8=J6(g1,$8,J8,{entrance:R8,aspect:K.clientWidth/K.clientHeight,free:x8.free,shift:(x8.bottom-x8.top)/2/x8.height,extent:A2?.extent||0,least:A2?30:22,low:A2?.low,wall:A2?.wall,...u1(A2,P1&&!r,J8)});if(window.__orbit)window.__orbit.focus={id:X,azimuth:$8,pitch:J8,...L8};w2=L8.extent,w8=new D2.Vector3(...L8.target);let T3=A2?.look?A2.front:L8.entrance;O2.focusPin=A2?.front?{id:X,pt:new D2.Vector3(T3[0],g1[4]+1.3,T3[1])}:null;let p3=b3(b8,g1,$8,J8,!0,L8.entrance),V3=S8||p3-b3(b8,g1,$8,J8,!1,L8.entrance)>0.05;if(V3||A2){let a8=I($8);Q1={id:X,x:L8.entrance[0],z:L8.entrance[1],dx:Math.sin(a8),dz:Math.cos(a8),r:S8?Z(0.45*L8.extent*K.clientWidth/K.clientHeight,4,40):Z(0.3*L8.width,4,14),tx:L8.target[0],tz:L8.target[2],tan:Math.tan(I(J8)),...S8?{back:6}:V3?{}:{back:-12},length:V3?Z((S8?20:16)/Math.tan(I(J8)),25,S8?80:60):0},J1.cut(Q1)}}if(y2(w8,$8,J8,w2,Math.min(D0,J8)),R)R.view=$1.position.clone(),R.zoom=$1.zoom}let r1=[[50,-700],[-620,-420],[-700,40],[-380,745],[390,745],[640,600],[640,-470],[260,-690],[1496,-2444],[763,-2118],[466,-1361],[466,-656],[900,-60],[2223,37],[2330,-1000],[2250,-2300]],_2=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],z2=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],R2=()=>K.clientWidth<K.clientHeight||K.clientHeight<600;function j2(){let X=K.getBoundingClientRect(),j=0,r=0;for(let P1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let x1=P1.getBoundingClientRect();if(!x1.height||x1.bottom<X.top||x1.top>X.bottom)continue;if((x1.top+x1.bottom)/2-X.top<X.height/2){if(!P1.matches(".location")||R2()&&x1.width>0.35*X.width)j=Math.max(j,x1.bottom-X.top)}else r=Math.max(r,X.bottom-x1.top)}if(!F.hidden){let P1=F.getBoundingClientRect(),x1=parseFloat(getComputedStyle(F).translate.split(" ")[1])||0;if(P1.height&&P1.width>0.5*X.width)r=Math.max(r,X.bottom-(P1.top-x1)+10)}return{height:X.height,top:j,bottom:r,free:Z((X.height-j-r)/X.height,0.45,1)}}function i2(X,{pitch:j,from:r,to:P1,prefer:x1,side:y1,cost:g1,depth:h2=1.06}){let p2=K.clientWidth/K.clientHeight,k2=I(j),w2=null,{height:A2,top:B8,bottom:$8,free:J8}=j2();for(let X3=r;X3<=P1;X3+=5){let x8=I(X3),L8=[Math.sin(x8)*Math.cos(k2),Math.sin(k2),Math.cos(x8)*Math.cos(k2)],T3=[Math.cos(x8),-Math.sin(x8)],p3=[L8[1]*-Math.sin(x8),L8[2]*Math.cos(x8)-L8[0]*-Math.sin(x8),-L8[1]*Math.cos(x8)],V3=1/0,a8=-1/0,m8=1/0,q3=-1/0;for(let[I5,_5]of X){let O5=I5*T3[0]+_5*T3[1],F5=I5*p3[0]+_5*p3[2];V3=Math.min(V3,O5),a8=Math.max(a8,O5),m8=Math.min(m8,F5),q3=Math.max(q3,F5)}let G5=Math.max((q3-m8)*h2/J8,(a8-V3)*y1/p2),D5=G5*(1+g1*Math.abs(X3-x1));if(!w2||D5<w2.cost)w2={a:X3,cost:D5,extent:G5,cx:(V3+a8)/2,cy:(m8+q3)/2,xs:T3,up:p3}}let{xs:R8,up:w8,cx:U8}=w2,b8=w2.cy+(B8-$8)/2/A2*w2.extent,r8=R8[0]*w8[2]-R8[1]*w8[0],S8=new D2.Vector3((U8*w8[2]-R8[1]*b8)/r8,0,(R8[0]*b8-U8*w8[0])/r8);y2(S8,w2.a,j,w2.extent)}function H8(){if(G1(""),R2()){i2(r1,{pitch:59,from:-60,to:50,prefer:0,side:0.96,cost:0.001,depth:1.03});return}i2(r1,{pitch:50,from:-40,to:50,prefer:0,side:1.04,cost:0.002,depth:1.03})}function t2(){let X=new URLSearchParams(location.hash.slice(1)),j=i1[X.get("place")]||X.get("place"),r=H6(location.hash);if(r)i3(r,"override"),Z8.source="override";if(X.get("detail")==="lean"||X.get("detail")==="full")K6(X.get("detail")==="lean");n1.restore(X);let P1=X.get("at")?.split(",").map(Number),x1=X.get("orbit")?.split(",").map(Number);if(P1?.length===3&&x1?.length===3&&[...P1,...x1].every(Number.isFinite)&&x1[2]>0){G1(V.has(j)?j:""),y2(new D2.Vector3(Z(P1[0],i.info.bounds[0],i.info.bounds[2]),Z(P1[1],-10,100),Z(P1[2],i.info.bounds[1],i.info.bounds[3])),x1[0],x1[1],x1[2],Z(x1[1],X5,20));return}if(X.get("view")==="avenue"){_8("avenue");return}if(X.get("view")==="thu"){_8("thu");return}if(X.get("view")==="pku"){_8("pku");return}if(X.get("view")==="all"){H8();return}if(V.has(j)){G2(j);return}H8()}function _8(X){if(G1(""),X==="all"){H8();return}if(X==="avenue"){y2(new D2.Vector3(575,0,-950),0,64,Math.max(3470,850*K.clientHeight/K.clientWidth));return}if(R2()){let j=K.clientWidth<K.clientHeight;if(X==="thu")i2(z2,{pitch:55,from:-25,to:25,prefer:10,side:j?0.92:1.06,cost:0.002});else i2(_2,{pitch:j?60:55,from:-10,to:40,prefer:20,side:j?0.8:1.1,cost:0.002});return}if(X==="thu")y2(new D2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*K.clientHeight/K.clientWidth));else y2(new D2.Vector3(-130,0,0),38,53,Math.max(1680,2540*K.clientHeight/K.clientWidth))}Y("campus-view").onchange=(X)=>{_8(X.target.value),X.target.value=""},k.onChange($2),i.onChange($2),O1.add(k.mesh,i.mesh);let W8=0;function l8(){if(W8++,M?.(W8===2?96:85,W8===2?"正在绘制首帧":"正在组装校园建筑"),W8===2){if(n1.invalidate(),P2=!0,R&&d1===R.id&&R.view?.equals($1.position)&&$1.zoom===R.zoom)G2(R.id)}K8(),$2()}V2=Z5(h1,p,$2,l8,y,k.thematic,"art/3d/",D,(X)=>V.get(X)?.name),a1=Z5(h1,_1,$2,l8,y,i.thematic,"art/tsinghua/",D,(X)=>V.get(X)?.name);for(let[X,j]of[[V2,K1],[a1,z1]])for(let r of j.models)if(r.outside)X.replace(r.id,!0);if(b2=l7(h1,[{campus:"pku",models:K1.models,architecture:V2},{campus:"thu",models:z1.models,architecture:a1}],E1.height,$2,()=>n1.recast()),X8=Y6(O1,[{campus:"pku",architecture:V2},{campus:"thu",architecture:a1}],E1.height,$2),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:V2,thuArchitecture:a1,landmarks:b2,streetLife:X8,scene:O1,camera:$1,terrain:E1.height,catalogs:[K1,z1]};I2=F7(O1,k,$2,E1.height,u,i.thematic);let o8=a5();H=t5(O1,i,o8,$2),J7(I2.roads,E1.height,i.info.bounds,i,$7(),$2,()=>n1.recast()),Promise.allSettled([u.heavy,o8,J1.loaded]).then(d5);let r2,e1=new Promise((X)=>{r2=X});Promise.all([e3,e1]).then(()=>{let X=[V2,a1].filter((j)=>j.inView($1)).map((j)=>j.requestAppearance());return Promise.allSettled(X)}).then(m5),M?.(74,"正在组装校园建筑");{let X=new D2.WebGLRenderTarget(1,1);T.setRenderTarget(X),T.compileAsync(O1,$1).catch(()=>{}).finally(()=>X.dispose()),T.setRenderTarget(null)}let u2=Y("zone-legend"),T8=Y("zone-list"),B3=[[k,I2.data.districts],[i,i.info.districts]].flatMap(([X,j])=>j.map((r,P1)=>{let x1=[1,3,5].map((g1)=>parseInt(r.color.slice(g1,g1+2),16)/255);X.thematic.zoneColors.value[P1].set(...x1);let y1=document.createElement("button");return y1.type="button",y1.textContent=r.name,y1.style.setProperty("--zone",r.color),T8.append(y1),y1.setAttribute("aria-pressed","false"),y1.onclick=()=>{T8.querySelectorAll("button").forEach((A2)=>A2.setAttribute("aria-pressed",String(A2===y1))),k.set("activeZone",-1),i.set("activeZone",-1),X.set("activeZone",P1+1),G1("");let[g1,h2,p2,k2]=r.bounds,w2=new D2.Vector3((g1+p2)/2,E1.height(...r.center),(h2+k2)/2);y2(w2,0,64,Math.max((p2-g1)*K.clientHeight/K.clientWidth,k2-h2)*1.28+35)},{name:r.name,pt:new D2.Vector3(r.center[0],E1.height(...r.center)+2,r.center[1])}}));function M8(){E1.set("activeZone",0),T8.querySelectorAll("button").forEach((X)=>X.setAttribute("aria-pressed","false")),H8()}Y("drive-arrows").onchange=(X)=>{I2.guide.visible=X.target.checked,H.guide.visible=X.target.checked,$2()},Y("zone-all").onclick=M8,Y("districts").onchange=(X)=>{let j=X.target.checked;if(u2.hidden=!j,E1.set("districtView",j),O2.zones=j?B3:null,j)M8();E3(),$2()};let n8=new D2.BufferGeometry,U3=[];for(let[X,j]of v.points)U3.push(X,E1.height(X,j)+0.15,j);n8.setAttribute("position",new D2.Float32BufferAttribute(U3,3));let i8=new D2.Points(n8,new D2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));i8.visible=!1,i8.renderOrder=3,O1.add(i8),new ResizeObserver(()=>{S(),Y1()}).observe(K),O8(()=>{Y1(),K8(),$2()});function G3(X,j=0){y2(M1.target.clone(),W(M1.getAzimuthalAngle())+X,90-W(M1.getPolarAngle())+j,T2(),90-W(M1.maxPolarAngle))}function s3(X){$1.zoom=Z($1.zoom*X,M1.minZoom,M1.maxZoom),$1.updateProjectionMatrix(),M1.update(),o2()}L.onchange=()=>{let X=L.value;if(Y("find-place").value)Y("find-place").value="",C3();X?G2(X):H8()},Y("fit").onclick=H8,Y("north").onclick=()=>G3(-W(M1.getAzimuthalAngle())),Y("plus").onclick=()=>s3(1.35),Y("minus").onclick=()=>s3(0.7407407407407407),Y("turn-left").onclick=()=>G3(-45),Y("turn-right").onclick=()=>G3(45);let s8=Y("map-layers"),P3=Y("layers-button"),O0;function h3(X){if(Q0(s8,P3,X),!X)return;let j=V.get(d1),r=Y("place-evidence");if(r.replaceChildren(),!j?.source)return;O0??=fetch("data/appearance-references.json").then((P1)=>{if(!P1.ok)throw Error(P1.status);return P1.json()}).catch(()=>{return O0=null,{}}),O0.then((P1)=>{let x1=P1[j.id];if(!x1||d1!==j.id||s8.hidden||!r.isConnected)return;let y1=document.createElement("p");if(y1.textContent=x1.note+" ",x1.url){let g1=document.createElement("a");g1.href=x1.url,g1.target="_blank",g1.rel="noreferrer",g1.textContent="复核资料",y1.append(g1)}r.querySelector("[data-appearance]")?.remove(),y1.dataset.appearance="",r.append(y1)}),r.append(document.createTextNode(j.name+(j.heightNote?" · "+j.heightNote:"")+"。"+(j.formNote||"")+" "));for(let[P1,x1]of[[j.source,"位置来源"],[j.guide,j.heightNote?"标高依据":"校方导览"],[j.formSource,"立面资料"]]){if(!P1||!/^https?:/.test(P1))continue;let y1=document.createElement("a");y1.href=P1,y1.target="_blank",y1.rel="noreferrer",y1.textContent=x1,r.append(y1," ")}}P3.onclick=()=>h3(P3.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(X)=>{if(!s8.hidden&&!s8.contains(X.target)&&!P3.contains(X.target)&&!(X0()&&X.target.closest("#orbit-canvas,#pins"))&&!X.target.closest(".zoom,.orientation"))h3(!1)}),P3.addEventListener("keydown",(X)=>{if(X.key==="Escape")h3(!1)}),s8.addEventListener("keydown",(X)=>{if(X.key==="Escape")h3(!1),P3.focus()});function E3(){let X=Number(Y("basemap").value),j=X===0,r=j&&!O2.contours;Y("terrain-note").hidden=!O2.contours,O2.flat=!r,n1.physical(r&&!Y("districts").checked&&!s8.querySelector("[data-layer=canopyHeights]").checked&&!s8.querySelector("[data-layer=compareWater]").checked),E1.set("baseline",X),h1.visible=r;let P1=s8.querySelector("[data-layer=roads]").checked;if(I2.roads.visible=j&&P1,H.roads.visible=r&&P1,I2.sports.visible=j,H.sports.visible=r,J1.group.visible=r&&Y("trees").checked,Y("trees").disabled=!r,Y("outline-control").hidden=j,Y("baseline-credit").hidden=j,Y("raster-credit").hidden=j,Y("raster-credit").textContent=X===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",X===3)Y("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(X===1)Y("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(X===2)Y("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";$2()}Y("source-photo").addEventListener("click",()=>{let{x:X,z:j}=M1.target,r=Math.max(55,Math.min(650,T2()*0.54)),P1=[116.304+(X-r)/85403.82,39.992-(j+r)/111034.48,116.304+(X+r)/85403.82,39.992-(j-r)/111034.48],x1=new URLSearchParams({bbox:P1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});Y("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+x1}),Y("imagery-link").addEventListener("click",()=>{let{x:X,z:j}=M1.target,r=new URL("https://www.arcgis.com/apps/mapviewer/index.html");r.search=new URLSearchParams({basemap:"satellite",center:[116.304+X/85403.82,39.992-j/111034.48].map((P1)=>P1.toFixed(6)).join(","),level:"18"}),Y("imagery-link").href=r.href}),Y("basemap").onchange=E3,Y("outlines").onchange=(X)=>{E1.set("outlines",X.target.checked),$2()},Y("trees").onchange=E3,Y("name-density").onchange=(X)=>{O2.density=X.target.value,$2()},Y("history-trees").onchange=(X)=>{i8.visible=X.target.checked,Y("history-legend").hidden=!i8.visible,$2()},Y("coordinates").onchange=(X)=>{O2.coordinates=X.target.checked,Y("ground-readout").hidden=!X.target.checked,Y("map-centre").hidden=!X.target.checked,$2()},Y("laser-points").onchange=(X)=>{O2.laser=X.target.checked,$2()};for(let X of s8.querySelectorAll("[data-layer]"))X.onchange=()=>{let j=X.dataset.layer;if(E1.set(j,X.checked),j==="roads")I2.roads.visible=X.checked&&Number(Y("basemap").value)===0,H.roads.visible=I2.roads.visible&&!O2.contours;if(j==="contours")O2.contours=X.checked,Y("height-legend").hidden=!X.checked,E3();if(j==="canopyHeights"||j==="compareWater")E3();if(j==="canopyHeights")Y("canopy-legend").hidden=!X.checked;if(j==="compareWater")Y("water-legend").hidden=!X.checked;$2()};Y("contour-step").onchange=(X)=>{O2.interval=Number(X.target.value),E1.set("interval",O2.interval),s8.querySelector("[data-layer=contours]").checked=!0,E1.set("contours",!0),O2.contours=!0,Y("height-legend").hidden=!1,E3(),$2()};let q8=Y("find-place"),u3=[...L.options].filter((X)=>X.value),H5=new Map(u3.map((X)=>[X.value,X])),F6=(X)=>!!K3.find((j)=>j.place===X||j.replaces.includes(X)||j.clip?.model===X)||!!V.get(X)?.members?.some((j)=>K3.some((r)=>r.replaces.includes(j))),L6=_6(u3.map((X)=>V.get(X.value)||{id:X.value,name:X.textContent}),{landmark:F6,featured:(X)=>X2.has(X.id)||!!X.major,locate:(X)=>{let j=t1.get(X.id),r=j?j.origin:d2.anchor(X);return j?[r[0],r[2]]:[r.x,r.z]}}),P6=(X,j,r)=>{let P1=!1;for(let x1=0,y1=X.length-1;x1<X.length;y1=x1++){let[g1,h2]=X[x1],[p2,k2]=X[y1];if(h2>r!==k2>r&&j<(p2-g1)*(r-h2)/(k2-h2)+g1)P1=!P1}return P1},V5=(X,j)=>{let r=new D2.Vector3(X,0,j).project($1);return Math.abs(r.x)<1&&Math.abs(r.y)<1},E6=()=>{let{x:X,z:j}=M1.target;if(V5(-450,150)&&V5(2100,-1100))return{campus:null};return{campus:P6(z2,X,j)?"thu":"pku",at:[X,j]}},N5={thu:"清华",pku:"北大"},A3=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),V8=Y("place-matches"),F0=new Map(u3.map((X)=>[X,X.parentElement])),r3=!1;function W5(X){if(!X)return;if(q8.value="",V8.hidden=!0,C3(),G2(X.value),q8.blur(),V8.contains(document.activeElement))K.focus({preventScroll:!0})}function C3(){let X=q8.value.trim().toLowerCase(),j=E6(),r=X?L6(X,j).map((x1)=>H5.get(x1.id)):u3,P1=X?[]:b1().map((x1)=>H5.get(x1)).filter(Boolean);if(!V8.hidden)V8.hidden=!X&&!P1.length;if((X||P1.length)&&document.activeElement===q8){V8.replaceChildren();let x1=new Map;if(!X)x1.set("最近",P1);for(let y1 of X?r.slice(0,8):[]){let g1=V.get(y1.value)?.campus==="thu"?"thu":"pku",h2=F0.get(y1).label,p2=g1===j.campus||h2.includes(N5[g1])?h2:h2+" · "+N5[g1];if(!x1.has(p2))x1.set(p2,[]);x1.get(p2).push(y1)}for(let[y1,g1]of x1){let h2=document.createElement("div");h2.className="match-section",h2.setAttribute("role","presentation"),h2.textContent=y1,V8.append(h2);for(let p2 of g1){let k2=document.createElement("button");k2.type="button";let w2=document.createElement("i"),A2=document.createElement("span"),B8=document.createElement("b");w2.className="match-glyph",w2.setAttribute("aria-hidden","true"),w2.innerHTML=R5(p2.textContent,F0.get(p2).label);let $8=V.get(p2.value),J8=B6($8||{name:""})?.name;B8.textContent=p2.textContent+(J8&&!$8.name.includes(J8)?" · "+J8:""),A2.append(B8),k2.append(w2,A2),k2.title=B8.textContent,k2.setAttribute("aria-label",B8.textContent+"，"+y1),k2.onclick=()=>W5(p2),V8.append(k2)}}if(X&&!r.length){let y1=document.createElement("p");y1.textContent="没有匹配的地点",V8.append(y1)}if(!A3.matches){let y1=q8.closest(".location");V8.style.top=y1.offsetTop+y1.offsetHeight+8+"px",V8.style.left=y1.offsetLeft+"px",V8.style.width=Math.max(y1.offsetWidth,340)+"px"}V8.hidden=!1}if(!A3.matches||r3){if(X||r3){for(let x1 of Q2.values())x1.replaceChildren();for(let x1 of A3.matches?u3:r)F0.get(x1).append(x1)}r3=!!X&&!A3.matches,L.options[0].textContent=X&&!r.length?"没有匹配的地点":"浏览校园",a(r3?"":d1)}return r[0]}function M5(){if(A3.matches&&document.activeElement===q8)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",M5),q8.onfocus=()=>{M5(),C3()},q8.oninput=C3,q8.onkeydown=(X)=>{if(X.isComposing)return;if(X.key==="Enter")W5(C3()),X.preventDefault();if(X.key==="ArrowDown"&&!V8.hidden)X.preventDefault(),V8.querySelector("button")?.focus();if(X.key==="Escape")V8.hidden=!0,q8.blur()};let B5=(X)=>{if(!V8.contains(X.relatedTarget)&&X.relatedTarget!==q8)V8.hidden=!0};q8.addEventListener("focusout",B5),V8.addEventListener("focusout",B5),V8.onkeydown=(X)=>{if(X.key==="Escape"){q8.focus(),V8.hidden=!0;return}if(X.key==="ArrowDown"||X.key==="ArrowUp"){X.preventDefault();let j=[...V8.querySelectorAll("button")],r=j.indexOf(X.target);(X.key==="ArrowDown"?j[r+1]:j[r-1]||q8)?.focus()}},A3.addEventListener("change",()=>{V8.hidden=!0,C3()});let H3=null;O.addEventListener("pointerdown",(X)=>{H3=X.isPrimary&&X.button===0&&!X.shiftKey?[X.clientX,X.clientY]:null}),O.addEventListener("pointercancel",()=>H3=null),O.addEventListener("pointermove",(X)=>{if(H3&&Math.hypot(H3[0]-X.clientX,H3[1]-X.clientY)>4)H3=null});function U5(X,j){if(!P2||!h1.visible)return;let r=O.getBoundingClientRect();q.set((X-r.left)/r.width*2-1,1-(j-r.top)/r.height*2),U.setFromCamera(q,$1);let P1=[V2.pick(U),a1.pick(U),b2.pick(U)].filter(Boolean).sort((x1,y1)=>x1.distance-y1.distance)[0];if(P1)G2(P1.id)}O.addEventListener("pointerup",(X)=>{if(H3)U5(X.clientX,X.clientY);H3=null});let A6=A5(O,{read:()=>({x:M1.target.x,z:M1.target.z,heading:W(M1.getAzimuthalAngle()),pitch:90-W(M1.getPolarAngle()),span:T2()}),apply:(X)=>y2(new D2.Vector3(X.x,M1.target.y,X.z),X.heading,X.pitch,X.span),limits:()=>({min:200/M1.maxZoom,max:200/M1.minZoom}),fixed:()=>A,start:()=>M1.dispatchEvent({type:"start"}),end:()=>M1.dispatchEvent({type:"end"}),pick:U5});if(window.addEventListener("keydown",(X)=>{if(!D()||X.target.closest?.("select,input,a,button")||X.ctrlKey||X.metaKey)return;switch(X.key){case"ArrowLeft":G3(-10);break;case"ArrowRight":G3(10);break;case"ArrowUp":G3(0,5);break;case"ArrowDown":G3(0,-5);break;case"+":case"=":s3(1.25);break;case"-":s3(0.8);break;case"Home":H8();break;default:return}X.preventDefault()}),O.addEventListener("webglcontextlost",(X)=>{X.preventDefault(),N1.lose()}),O.addEventListener("webglcontextrestored",()=>N1.restore()),document.addEventListener("visibilitychange",()=>{if(document.hidden)N1.sleep();else N1.wake()}),s)b(s.layers);return{resume(X){N1.wake();let j=new URLSearchParams(location.search).get("pixel")==="1",r=j&&new URLSearchParams(location.search).get("panel")==="weather"&&(!C2||X);A=j,M1.enableRotate=!A,$.classList.toggle("fixed-projection",A),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",A);for(let y1 of $.querySelectorAll("nav a"))if(y1.dataset.resume===(A?"pixel":"orbit"))y1.setAttribute("aria-current","page");else y1.removeAttribute("aria-current");if(A)Z2(!1);else Z2(Y("rotate-mode").getAttribute("aria-pressed")==="true");if(Y("north").disabled=A,A)document.title="云上校园 · 等距模式";clearTimeout(l2),n1.resume(),S(),Y1();let x1=!C2;if(x1)y2(new D2.Vector3,40,34,320),C2=!0,X=!0;if(X)t2();if(x1&&s?.cut?.id===d1)Q1=s.cut,J1.cut(Q1);if(r2(),r&&Y("env-panel").hidden)Y("env-button").click();I8(),K8(),$2()},suspend(){if(A6.cancel(),n1.suspend(),clearTimeout(l2),l2=setTimeout(()=>l1.release(),1e4),Y8.release(),clearTimeout(W2),E2=!1,$.classList.remove("manipulating"),b2?.motion(!1),n1.motion(!1),clearTimeout(K2),clearTimeout(f1),f1=0,cancelAnimationFrame(I1),I1=0,h3(!1),Y("env-button").getAttribute("aria-expanded")==="true")Y("env-button").click()},flush:I8}}export{zJ as mountOrbit};
