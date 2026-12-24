import{a as $3,b as K5,c as y6,d as u6,e as h6,f as p6,g as m6}from"./app-mnbkwz3q.js";import{la as r3,ma as T8,na as p2,oa as f6}from"./app-hfxnr8w7.js";import{pa as W0,qa as x5,ra as w3,sa as W3,ua as N3,va as M0}from"./app-3k7vrh9e.js";import{Ja as h3,Ka as P3,La as Z8,Ma as b2,Na as g6,Oa as J0,Pa as V8,Qa as x6,Ra as b6,Ta as p3}from"./app-va9ma73r.js";import{oc as Z1}from"./app-0339bg10.js";function s0($,J){let X=J.info.offsets[$.id]??J.height($.origin[0],$.origin[2]),[M,_,Y,V,Q,W]=$.bounds;if((V-M)*(W-Y)<30&&Q-_<8){let I=[0,0.5,1].flatMap((K)=>[0,0.5,1].map((D)=>J.height(M+(V-M)*K,Y+(W-Y)*D))),O=_+X-Math.max(...I);if(O>0.15)X-=O}return X}function r0($,J,X,M,_){let Y=X.heading*Math.PI/180,V=X.span/_,Q=($-M/2)*V,W=(J-_/2)*V/Math.sin(X.pitch*Math.PI/180);return[Q*Math.cos(Y)+W*Math.sin(Y),W*Math.cos(Y)-Q*Math.sin(Y)]}function a0([$,J]){let X=J.x-$.x,M=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(X,M)),angle:Math.atan2(M,X)}}function i6($,J,X){if(X)return"transform";let[M,_]=J.map((Q,W)=>({x:Q.x-$[W].x,y:Q.y-$[W].y})),Y=Math.hypot(M.x+_.x,M.y+_.y)/2,V=Math.hypot(M.x-_.x,M.y-_.y)/2;if(Y>=5&&Y>V*1.4&&M.x*_.x+M.y*_.y>0)return"orbit";if(V>=5)return"transform";return null}function s6($,J,X,M,_,Y,V,Q){let W={...$},I=J[0],O=X[0];if(X.length===2){if(I=a0(J),O=a0(X),M==="orbit")return W.heading-=(O.x-I.x)*0.3,W.pitch=Math.max(20,Math.min(65,$.pitch-(O.y-I.y)*0.22)),W;W.span=Math.min(Q.max,Math.max(Q.min,$.span*I.distance/O.distance));let H=O.angle-I.angle;if(!_)W.heading+=Math.atan2(Math.sin(H),Math.cos(H))*180/Math.PI}let K=r0(I.x,I.y,$,Y,V),D=r0(O.x,O.y,W,Y,V);return W.x+=K[0]-D[0],W.z+=K[1]-D[1],W}function t0($,{read:J,apply:X,limits:M,fixed:_,start:Y,end:V,pick:Q}){let W=new Map,I=[],O=[],K=null,D=null,H=0,U=()=>Array.from(W.values());function C(){if(cancelAnimationFrame(H),H=0,!W.size||W.size>2)return;let j=U();if(j.every((L,t)=>L.x===I[t].x&&L.y===I[t].y))return;if(j.length===2){let L=i6(O,j,_());if(L)K=L,O=j;if(!K)return}if(j.length===1&&D)return;X(s6(J(),I,j,K,_(),$.clientWidth,$.clientHeight,M())),I=j}function F(){I=U(),O=I,K=null}function k(j){let L=$.getBoundingClientRect();return{x:j.clientX-L.left,y:j.clientY-L.top}}function E(j){if(j.pointerType!=="touch")return;j.stopImmediatePropagation(),C();let L=k(j);if(D=W.size===0?L:null,!W.size)Y();W.set(j.pointerId,L),$.setPointerCapture(j.pointerId),F()}function A(j){if(!W.has(j.pointerId))return;j.stopImmediatePropagation();let L=k(j);if(D&&Math.hypot(D.x-L.x,D.y-L.y)>4)D=null;if(W.set(j.pointerId,L),!H)H=requestAnimationFrame(C)}function z(j){if(!W.has(j.pointerId))return;if(j.stopImmediatePropagation(),j.type==="pointerup")A(j);else D=null;if(C(),W.delete(j.pointerId),F(),!W.size){if(V(),D)Q(j.clientX,j.clientY)}D=null}function R(){cancelAnimationFrame(H),H=0,D=null;let j=[...W.keys()];W.clear(),F();for(let L of j)if($.hasPointerCapture(L))$.releasePointerCapture(L);if(j.length)V()}for(let[j,L]of Object.entries({pointerdown:E,pointermove:A,pointerup:z,pointercancel:z,lostpointercapture:z}))$.addEventListener(j,L,!0);return window.addEventListener("blur",R),{cancel:R}}import*as a2 from"three";var H3=[-2700,-4200,4400,2400];import*as y2 from"three";var z1={envSun:{value:new y2.Vector3(0,1,0)},envBeam:{value:new y2.Vector3(1,1,1)},envSky:{value:new y2.Vector3(0.7,0.7,0.7)},envGround:{value:new y2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new y2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLandMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new y2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new y2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new y2.Vector4},envPhenology:{value:new y2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new y2.Vector3},envGlow:{value:new y2.Vector3},envFocus:{value:new y2.Vector3},envEye:{value:new y2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new y2.Matrix4},envNearInfo:{value:new y2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new y2.Matrix4},envTopInfo:{value:new y2.Vector4(640,200,0,0)},envHeightMask:{value:0}},a6=[0.085,0.16,0.33],t6=[0.05,0.06,0.07];function K0($,J){let X=Math.max($,-3),M=1/(Math.sin(X*Math.PI/180)+0.15*Math.pow(X+3.885,-1.253));return a6.map((_,Y)=>Math.exp(-(_+t6[Y]*(1+4*J))*M))}var e0=($,J,X)=>{return $=Math.min(1,Math.max(0,($-J)/(X-J))),$*$*(3-2*$)},X0=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function Y0({alt:$,cloud:J,rain:X,snow:M,haze:_,day:Y,twilight:V,daylight:Q}){let W=(p,l)=>Math.exp(-(((Y-p)/l)**2)),I=W(205,60),O=W(15,50)+W(365,50),K=0.08+0.1*I-0.03*O+0.6*_+0.15*X,D=K0(60,K),H=K0(Math.max($,-1),K).map((p,l)=>(p/D[l])**0.6),U=K0(Math.max($,6),K).map((p,l)=>(p/D[l])**0.6),C=X0(U),F=[1.42,0.88,0.47],k=1-e0($,-1,7),E=U.map((p,l)=>p/C*(1-k)+F[l]*k),A=e0($,-1,0.6),z=Math.max(X0(H),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),R=0.92+0.06*Q,j=E.map((p)=>R*p*z*A*(1-J*0.94)),L=J*V*(0.3+0.08*Q-0.07*X+0.06*M),t=(0.72-0.14*Q*(1-J))*(1-J)+J,f=[(0.46+0.1*V+0.3*Q)*t+L,(0.55+0.09*V+0.255*Q)*t+L*0.97,(0.69+0.03*V+0.22*Q)*t+L*0.9],a=X0(f),V1=Math.min(1,K*0.9+_*0.6);f=f.map((p,l)=>p*(1-V1)+a*[1.03,1,0.96][l]*V1);let i=f.map((p,l)=>p*[0.7,0.66,0.56][l]+j[l]*0.16*[1,0.96,0.88][l]);return{beam:j,sky:f,ground:i}}function $5($,J,X){let M=null,_=0,Y=new y2.OrthographicCamera;Y.layers.set(2);let V=new y2.Color(16777215);return{render(Q,W,I,O){if(_!==I)M?.dispose(),M=new y2.WebGLRenderTarget(I,I,{minFilter:y2.NearestFilter,magFilter:y2.NearestFilter,generateMipmaps:!1}),_=I;let K=new y2.Box3().setFromPoints(W),D=K.getCenter(new y2.Vector3);Y.position.set(D.x,K.max.y+10,D.z),Y.up.set(0,0,-1),Y.lookAt(D.x,K.min.y,D.z),Y.updateMatrixWorld();let H=Math.max(K.max.x-K.min.x,K.max.z-K.min.z);Object.assign(Y,{left:-H/2,right:H/2,top:H/2,bottom:-H/2,near:1,far:K.max.y-K.min.y+20}),Y.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),J.envTopInfo.value.set(H,Y.far-Y.near,0,0);let{background:U,overrideMaterial:C}=Q,F=$.getRenderTarget();Q.background=V,Q.overrideMaterial=X;let k=(E)=>{$.setRenderTarget(E),$.render(Q,Y)};if(O)O(M,k);else k(M);$.setRenderTarget(F),Q.overrideMaterial=C,Q.background=U,J.envTop.value=M.texture},dispose(){M?.dispose(),J.envTop.value=null}}}var K8=`
#include <packing>
uniform sampler2D envShadow,envLampMap,envCityMap,envLandMap,envTop;
// City map (4 m texels close up): cubic B-spline in four bilinear taps. Read bilinearly, its road,
// campus and land masks drew 45° chamfered stair steps one texel wide wherever a mask edge runs
// across the grid (燕东园 at 60 m and 315 m, r60); the B-spline gives smooth, round contours.
// Mip selection keeps the plain derivatives of uv, so far views read the same.
vec3 citySample(vec3 p){
  vec2 uv=(p.xz-vec2(${$3[0]}.0,${$3[1]}.0))/vec2(${$3[2]-$3[0]}.0,${$3[3]-$3[1]}.0);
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
const vec3 CITY_PALE=vec3(.53,.53,.522),CITY_GROUND=vec3(.484,.479,.466),CITY_PARK=vec3(.47,.52,.43);
const vec3 CITY_LAKE=vec3(.45,.55,.60),CITY_LAKE_FAR=vec3(.50,.59,.63);
// After dark the far plane is not pale but a shade under the campus ground's tone: under the night
// skylight the pale ink came out the brightest field of the frame, a lit fog around a dark campus.
const vec3 CITY_NIGHT=vec3(.40,.40,.395),CITY_LAKE_NIGHT=vec3(.36,.43,.47);
// How much of a park's green shows beside the campus (it was .92 while the city was drawn in full).
#define CITY_PARK_SHARE .62
vec3 landSample(vec3 p){
  vec2 span=vec2(${H3[2]-H3[0]}.0,${H3[3]-H3[1]}.0);
  vec2 uv=(p.xz-vec2(${H3[0]}.0,${H3[1]}.0))/span;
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
  vec3 lit=sceneLight(ink,p,vec3(0.,1.,0.),.35,.65,land.b*land.b);
  // The plane stands in for blocks it does not model. Under a low sun the street canyons fall
  // into shade (less open sky) and the walls turned to the sun catch the warm beam: a flat
  // plane under that light came out a neutral mauve-grey at 17:16 where photos of the city
  // read warm. Zero from ~33° up (noon unchanged) and once the disc is down (blue hour, night).
  float low=(1.-smoothstep(.15,.55,envSun.y))*smoothstep(-.02,.04,envSun.y)*(1.-envDark);
  if(low>0.)lit+=ink*low*(envBeam*.15-envSky*.17*(1.-envWeather.x));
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
`;var e6=40;function J5($,J,X){let M=new a2.Scene,_=new a2.Camera,Y=new a2.Frustum,V=new a2.Matrix4,Q=J.map(([A,z])=>new a2.Box3(new a2.Vector3(A,-12,z),new a2.Vector3(A+64,20,z+64))),W=matchMedia("(prefers-reduced-motion: reduce)"),I={...z1,frame:{value:null},crop:{value:new a2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new a2.Matrix4},upUV:{value:new a2.Vector2},ceiling:{value:1},texel:{value:new a2.Vector2(1,1)}},O=new a2.Vector4,K=new a2.ShaderMaterial({uniforms:I,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),D=new a2.Mesh(new a2.PlaneGeometry(2,2),K);D.frustumCulled=!1,M.add(D);let H,U;function C(){clearTimeout(H),cancelAnimationFrame(U)}function F(){if(document.hidden||!I.frame.value)return;if(I.seconds.value=performance.now()/1000,$.render(M,_),I.waves.value>0&&!W.matches)H=setTimeout(()=>{U=requestAnimationFrame(F)},40)}function k(A){return A.updateMatrixWorld(),Y.setFromProjectionMatrix(V.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse)),Q.some((z)=>Y.intersectsBox(z))}function E(){if(C(),!document.hidden)X()}return W.addEventListener("change",E),document.addEventListener("visibilitychange",E),{reach(A){return A.updateMatrixWorld(),O.set(0,1,0,0).applyMatrix4(A.matrixWorldInverse),2*e6*Math.abs(O.y)},eligible(A){return!W.matches&&!document.hidden&&k(A)},present(A,z,R){C(),I.frame.value=z.texture,I.crop.value.copy(z.crop),I.ceiling.value=z.ceiling??1;let j=z.texture.image;if(j?.width)I.texel.value.set(1/j.width,1/j.height);I.waves.value=R,I.toWorld.value.multiplyMatrices(A.matrixWorld,A.projectionMatrixInverse),O.set(0,1,0,0).applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix),I.upUV.value.set(O.x*0.5,O.y*0.5),F()},stop:C,release(){C(),I.frame.value=null}}}var w8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",$7={gate:w8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:w8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:w8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:w8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:w8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:w8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:w8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:w8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:w8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:w8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:w8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:w8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:w8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},J7=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function Z7($="",J=""){for(let X of[$,J])for(let[M,_]of J7)if(_.test(X))return M;return"pin"}function Z5($,J){return $7[Z7($,J)]}function X5($,J,X){let[M,_,Y,V]=K5.bounds,Q=360,W=J.getAzimuthalAngle(),I=J.getPolarAngle(),O=Math.sin(W),K=Math.cos(W),D=Math.max(0.1,Math.cos(I)),H=Math.sin(I)/D,U=($.right-$.left)/($.top-$.bottom),C=U*Math.abs(K)+Math.abs(O)/D,F=U*Math.abs(O)+Math.abs(K)/D,k=Math.min((Y-M-720)/C,(V-_-720)/F),E=Math.min(($.top-$.bottom)/$.zoom,k),A=J.target,z=(p,l,g)=>Math.max(l,Math.min(g,p));A.y=z(A.y,-10,100);let R=E*C/2,j=E*F/2,L=A.y*H*O,t=A.y*H*K;A.x=z(A.x,Math.max(X[0],M+360+R+L),Math.min(X[2],Y-360-R+L)),A.z=z(A.z,Math.max(X[1],_+360+j+t),Math.min(X[3],V-360-j+t));let f=E*0.65*H+500,a=Math.max(3600,f+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(a).add(A);let V1=($.top-$.bottom)/E,i=a+f+400;if(Math.abs($.zoom-V1)>0.0000000001||Math.abs($.far-i)>0.001)$.zoom=V1,$.far=i,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as I8 from"three";function Y5($){let J=new I8.OrthographicCamera,X=new I8.Matrix4,M=new I8.Matrix4,_=new I8.Vector2,Y=new I8.Vector4,V={texture:null,crop:Y,drawn:!1,ceiling:1},Q=new Map,W=null,I="",O=!1,K=!1,D=!1,H=[0,0,0,0],U=[],C=new I8.Vector3;function F(E,A){let z=1/0,R=1/0,j=-1/0,L=-1/0;for(let t of U)for(let f=0;f<8;f++){C.set(f&1?t.max.x:t.min.x,f&2?t.max.y:t.min.y,f&4?t.max.z:t.min.z).applyMatrix4(M);let a=(C.x+1)/2*E,V1=(C.y+1)/2*A;z=Math.min(z,a),R=Math.min(R,V1),j=Math.max(j,a),L=Math.max(L,V1)}return z=Math.max(H[0],Math.floor(z)-2),R=Math.max(H[1],Math.floor(R)-2),j=Math.min(H[2],Math.ceil(j)+2),L=Math.min(H[3],Math.ceil(L)+2),j>z&&L>R?[z,R,j-z,L-R]:null}function k(E){X.copy(M).multiply(E.matrixWorld).multiply(E.projectionMatrixInverse);let A=X.elements;Y.set(A[0],A[5],(1+A[12]-A[0])/2,(1+A[13]-A[5])/2)}return{get damageDraw(){return Boolean(V.damageDraw)},invalidate(){O=!1,U.length=0},damage(E){if(!O)return;for(let A of E)U.push(A.clone())},get scissored(){return O&&D},fill(){if(!O||!D)return!1;return O=!1,K=!1,!0},release(){for(let E of Q.values())E.dispose();Q.clear(),W=null,I="",V.texture=null,O=!1},capture(E,A,z=1,R=4,j=0,L=!1){if(E.updateMatrixWorld(),$.getDrawingBufferSize(_),z<1)_.set(Math.max(1,Math.round(_.x*z)),Math.max(1,Math.round(_.y*z)));R=Math.min(R,$.capabilities.maxSamples);let t=z+"/"+R;if(t!==I)I=t,O=!1,W=Q.get(I)||null;V.drawn=!1;let f=0.87,a=Math.ceil(_.y*(1/f-1)/2),V1=j||L?Math.ceil(_.y*0.75):0,i=(E.top-E.bottom)/E.zoom/_.y,p=j?Math.min(a+V1,Math.max(a,Math.ceil(j/i))):0,l=_.x+2*Math.ceil(_.x*(1/f-1)/2),g=_.y+2*a+V1;if(!W){W=new I8.WebGLRenderTarget(l,g,{minFilter:I8.LinearFilter,magFilter:I8.LinearFilter,generateMipmaps:!1,samples:R}),Q.set(I,W);for(let[b,B1]of Q)if(Q.size>2&&B1!==W)B1.dispose(),Q.delete(b)}else if(W.width!==l||W.height!==g)W.setSize(l,g),O=!1;if(O)k(E);if(O)Y.z=Math.round(Y.z*l)/l,Y.w=Math.round(Y.w*g)/g;let Q1=Y.z*l,G1=Y.w*g,o=Q1+Y.x*l,D1=Math.min(g,G1+Y.y*g+p),K1=16,I1=!O||J.quaternion.angleTo(E.quaternion)>0.000001||Math.abs(Y.x*l/_.x-1)>0.00001||Math.abs(Y.y*g/_.y-1)>0.00001;if(I1||Q1<H[0]+(j&&H[0]>0?K1:0)-0.001||G1<H[1]-0.001||o>H[2]-(j&&H[2]<l?K1:0)+0.001||D1>H[3]+0.001||G1+Y.y*g>H[3]+0.001){J.copy(E),J.left*=l/_.x,J.right*=l/_.x;let b=E.top+E.bottom+V1*(E.top-E.bottom)/_.y/E.zoom,B1=(E.top-E.bottom)*(_.y+2*a+V1)/_.y/2;J.top=b/2+B1,J.bottom=b/2-B1,J.updateProjectionMatrix(),J.updateMatrixWorld(),M.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let P1=(l-_.x)/2,x1=K&&I1;D=x1;let b1=j?Math.min(g,2*a+_.y+p):g-V1;if(x1)H.splice(0,4,Math.max(0,P1-(j?K1:0)),a,Math.min(l,P1+_.x+(j?K1:0)),j?b1:a+_.y);else H.splice(0,4,0,0,l,b1);let $2=$.getRenderTarget();W.scissor.set(H[0],H[1],H[2]-H[0],H[3]-H[1]),W.scissorTest=x1,$.setRenderTarget(W);try{A(J)}finally{W.scissorTest=!1,W.scissor.set(0,0,l,g),$.setRenderTarget($2)}O=!0,V.drawn=!0,U.length=0,k(E),K=!0}else if(U.length){let b=F(l,g);if(U.length=0,b){let B1=$.getRenderTarget();W.scissor.set(...b),W.scissorTest=!0,$.setRenderTarget(W),V.damageDraw=!0;try{A(J)}finally{V.damageDraw=!1,W.scissorTest=!1,W.scissor.set(0,0,l,g),$.setRenderTarget(B1)}V.drawn=!0}K=!1}else K=!1;return V.texture=W.texture,V.ceiling=H[3]/g,V}}}import*as v2 from"three";import*as G5 from"three";var Q5={"art/3d/campus-first.bin.gz":{revision:"fda55b3ee654c899",scale:0.06,sha:"680fd2cfe185025e",source:"art/3d/catalog.json",triangles:29545},"art/3d/geography-first.webp":{revision:"07bd14759bd7e4b4",sha:"542c60bfadc7cb0a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"85965cd9deb3eecf",sha:"381e8d171cccb149",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"1902b1269a28cc15",sha:"c0f24019e30fd8e8",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"0e355544d0266bf1",sha:"3848968e363a1bb8",source:"art/tsinghua/terrain.dat"}};var H5=250,b3=0,V5=0,Q0=0,B5=-1/0,j3=new Set;function N5(){B5=performance.now()}function W5(){let $=performance.now();for(let J of j3)if($-J.seen>2000)j3.delete(J);return j3.size>0}function M5($){if($>250)b3=3,V5=performance.now()+Math.min(30000,Math.max(2000,3*$));else b3=Math.max(0,b3-1)}function V0($){Q0=Math.max(Q0,performance.now()+$)}var H0=0;try{new PerformanceObserver(($)=>{for(let J of $.getEntries())if(J.duration>=500)H0=Math.max(H0,J.startTime+J.duration+Math.min(20000,4*J.duration))}).observe({type:"longtask"})}catch{}function V3(){let $=performance.now();return b3>0&&$<V5||$<Q0||$<H0}function _3($,J,X){if(X7($,J,X)>=X)return j3.delete($),X;return $.seen=performance.now(),j3.add($),$.progress}function X7($,J,X){if($.last===void 0)return $.first=J,$.last=J,$.elapsed=0,$.progress=V3()?X:0;let M=J-$.last;if(M>250||$.first<=B5)return X;return $.elapsed=($.elapsed||0)+Math.min(50,Math.max(0,M)),$.last=J,$.progress=Math.max($.elapsed,Math.max(0,J-$.first)*X/Math.max(1000,X))}function M8($,J){let X=globalThis.campusEarly,M=X?.get($);if(M)return X.delete($),M;return fetch($,J)}function B0($){let J=Q5[$]?.revision;return J?$+"?v="+J:$}function O3($){let J=B0($);return globalThis.campusEarly?.has(J)?J:null}function f3(){let $;return{promise:new Promise((X)=>{$=X}),open:$}}var D5=f3(),I5=f3(),_5=f3(),y3=D5.promise,v8=I5.promise,Y7=_5.promise;function O5(){I5.open()}var B3=v8.then(()=>n8()),A5=f3(),A3=A5.promise.then(()=>n8());function E5(){A5.open()}function P5(){D5.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function F5(){_5.open()}var n8=()=>Y7.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)})),U5=Promise.resolve();function K3($){let J=U5.then(()=>new Promise((X)=>{if(!W5()||document.hidden){setTimeout(X,0);return}N5(),requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(X,0)))})).then($);return U5=J.catch(()=>{}),J}async function Q7($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let X=URL.createObjectURL($);try{let M=new Image;return M.src=X,await M.decode(),M}finally{URL.revokeObjectURL(X)}}async function Q8($,{priority:J,cache:X,flipY:M=!1}={}){let _={...J&&{priority:J},...X&&{cache:X}},Y=await(J||X?fetch($,_):M8($));if(!Y.ok)throw Error($+" "+Y.status);let V=await Q7(await Y.blob(),M),Q=new G5.Texture(V);return Q.flipY=M&&!(globalThis.ImageBitmap&&V instanceof ImageBitmap),Q.needsUpdate=!0,Q}import*as P8 from"three";function z3($,J,X,M){let _=X.reduce((U,C)=>U+C.position.length/3,0),Y=Object.fromEntries(Object.entries(M).map(([U,C])=>[U,new Float32Array(_*C)])),V=Object.fromEntries(Object.entries(Y).map(([U,C])=>[U,new P8.BufferAttribute(C,M[U])])),Q=()=>{let U=new P8.BufferGeometry;for(let[C,F]of Object.entries(V))U.setAttribute(C,F);return U},W=[],I=Y.position,O=new P8.Vector3,K=0;for(let U of X){let C=U.position.length/3;for(let[A,z]of Object.entries(Y))z.set(U[A],K*M[A]);let F=Q();F.setDrawRange(K,C);let k=F.boundingBox=new P8.Box3;for(let A=K;A<K+C;A++)k.expandByPoint(O.fromArray(I,A*3));F.boundingSphere=k.getBoundingSphere(new P8.Sphere);let E=new P8.Mesh(F,J);$.add(E),W.push(E),K+=C}let D=Q();D.boundingBox=W.reduce((U,C)=>U.union(C.geometry.boundingBox),new P8.Box3),D.boundingSphere=D.boundingBox.getBoundingSphere(new P8.Sphere);let H=new P8.Mesh(D,J);return H.visible=!1,$.add(H),{setWide(U){if(H.visible===U)return;H.visible=U;for(let C of W)C.visible=!U}}}var N0=null;function L5($){N0=$}function i8($,J){if(!N0){J();return}let X=!1,M=()=>{if(!X)X=!0,J()};N0($).then(M,M)}var s8=-1,u3=-0.5,C5=2.5;var q5="art/tsinghua/";async function k3($){return p2(q5+$+".json",{options:{cache:"no-cache"},fetcher:M8})}async function T5(){await v8;let[$,J,X]=await Promise.all([p2(q5+"street-mesh.bin.gz",{read:"blob"}),k3("field-lines"),k3("oneway")]),M=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(M.length%7)throw Error("Incomplete regional pavement mesh");return{packed:M,lines:J,directions:X}}function R5($,J,X,M){let _=new v2.Group,Y=new Map,V=null,Q=!1,W=()=>new v2.BufferGeometry().setAttribute("position",new v2.Float32BufferAttribute([],3)),I=2,O={value:0},K=new v2.Vector2,D=new v2.MeshBasicMaterial({color:14737102,side:v2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,transparent:!0,depthWrite:!1,blending:v2.CustomBlending,blendEquation:v2.AddEquation,blendSrc:v2.SrcAlphaFactor,blendDst:v2.OneMinusSrcAlphaFactor,blendSrcAlpha:v2.ZeroFactor,blendDstAlpha:v2.OneFactor});D.onBeforeCompile=(F)=>{F.uniforms.linePixel=O,F.vertexShader=F.vertexShader.replace("void main() {",`attribute vec3 across;uniform float linePixel;varying float vCover;
void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float hw=length(across),need=.5*${I.toFixed(2)}*linePixel;vCover=1.;
        if(hw>0. && hw<need){transformed+=across*(need/hw-1.);vCover=hw/need;}`),F.fragmentShader=F.fragmentShader.replace("void main() {",`varying float vCover;
void main() {`).replace("vec4 diffuseColor = vec4( diffuse, opacity );","vec4 diffuseColor = vec4( diffuse, opacity*vCover );")};let H=new v2.Mesh(W(),D);H.onBeforeRender=(F,k,E)=>{if(!E.isOrthographicCamera){O.value=0;return}let A=F.getRenderTarget(),z=A?A.height:F.getDrawingBufferSize(K).y;O.value=(E.top-E.bottom)/E.zoom/Math.max(1,z)};let U=new v2.Mesh(W(),new v2.MeshBasicMaterial({color:16772013,side:v2.DoubleSide}));U.visible=!1,_.add(U),$.add(_,H),Promise.all([X,n8()]).then(([F])=>K3(()=>C(F))).catch((F)=>console.error("Regional streets",F));function C({packed:F,lines:k,directions:E}){let A=new v2.ShaderMaterial({uniforms:J.thematic,side:v2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${K8}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let L=0;L<F.length;L+=7){let t=F[L+6],f=Math.floor(F[L]/24000)+","+Math.floor(F[L+1]/24000);if(!Y.has(f))Y.set(f,{pos:[],kind:[]});let a=Y.get(f);for(let V1=0;V1<3;V1++){let i=F[L+V1*2]/100,p=F[L+V1*2+1]/100,l=t===1?0.19:t===2?0.11:t===3?0.13:0.23+(t-4)*0.035;a.pos.push(i,J.height(i,p)+l,p),a.kind.push(t)}}if(Y.size)V=z3(_,A,[...Y.values()].map((L)=>({position:L.pos,roadType:L.kind})),{position:3,roadType:1}),V.setWide(Q),_.traverse((L)=>{if(L.isMesh)L.renderOrder=u3});let z=[],R=[];for(let L of k)for(let t=1;t<L.length;t++){let g=function(Q1,G1){let o=f[0]+(a[0]-f[0])*Q1+i*G1,D1=f[1]+(a[1]-f[1])*Q1+p*G1;return[o,J.height(o,D1)+0.06,D1]},f=L[t-1],a=L[t],V1=Math.hypot(a[0]-f[0],a[1]-f[1]);if(V1<0.01)continue;let i=(a[1]-f[1])*0.09/V1,p=(f[0]-a[0])*0.09/V1,l=Math.ceil(V1/3);for(let Q1=0;Q1<l;Q1++){let G1=Q1/l,o=(Q1+1)/l;for(let D1 of[g(G1,-1),g(o,-1),g(o,1),g(G1,-1),g(o,1),g(G1,1)])z.push(...D1);for(let D1 of[-1,-1,1,-1,1,1])R.push(i*D1,0,p*D1)}}H.geometry.dispose(),H.geometry=new v2.BufferGeometry,H.geometry.setAttribute("position",new v2.Float32BufferAttribute(z,3)),H.geometry.setAttribute("across",new v2.Float32BufferAttribute(R,3));let j=[];for(let[L,t,f,a]of E)for(let[V1,i]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let p=L+V1*f-i*a,l=t+V1*a+i*f;j.push(p,J.height(p,l)+0.53,l)}U.geometry.dispose(),U.geometry=new v2.BufferGeometry,U.geometry.setAttribute("position",new v2.Float32BufferAttribute(j,3)),M()}return{roads:_,sports:H,guide:U,setWide(F){Q=F,V?.setWide(F)}}}import*as _8 from"three";var S5=1.5;function H7($){let J=new DataView($),X=J.getInt32(0,!0),M=[],_=4;for(let Y=0;Y<X;Y++){let V=J.getUint16(_,!0),Q=J.getUint8(_+2),W=J.getUint8(_+3),I=J.getUint8(_+4),O=J.getUint8(_+5)/8;_+=6;let K=J.getInt32(_,!0),D=J.getInt32(_+4,!0);_+=8;let H=[[K/4,D/4]];for(let C=1;C<V;C++)K+=J.getInt16(_,!0),D+=J.getInt16(_+2,!0),_+=4,H.push([K/4,D/4]);let U=new Uint8Array($,_,V-1).slice();_+=V-1,M.push({points:H,cls:Q,lanes:W,oneway:I&1,layer:I>>1&7,over:I>>4&1,inner:I>>5&1,link:I>>6&1,half:O,marks:U})}return M}async function j5(){await v8;let $=await p2("art/environment/city-streets.bin.gz",{read:"blob"});return H7(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function z5($,J,X,M,_,Y){let V={...M.thematic,viewport:{value:new _8.Vector2(1,1)},depthScale:{value:0.0001}},Q=new _8.ShaderMaterial({uniforms:V,side:_8.DoubleSide,vertexShader:`
    uniform vec2 viewport;
    attribute vec2 miter;attribute vec4 road;attribute vec3 meta;
    varying vec3 p;varying vec2 lateral;varying vec3 info;varying float along,mark;
    void main(){
      float hw=road.x,side=road.y;
      vec3 m=vec3(miter.x,0.,miter.y);
      vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(position+m,1.);
      // Pixels per metre across the road (the miter vector is ≥ 1 m long): the ribbon is the
      // carriageway plus a margin of ${S5} px for the fragment shader's box filter.
      float ppm=max(length((b.xy/b.w-a.xy/a.w)*viewport*.5),1e-4);
      float reach=hw+${S5}/ppm;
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
    }`}),W=new _8.Mesh(new _8.BufferGeometry,Q);W.frustumCulled=!1,W.visible=!1;let I=new _8.Vector2;W.onBeforeRender=(K,D,H)=>{K.getDrawingBufferSize(I);let U=K.getRenderTarget();if(U)I.set(U.width,U.height);V.viewport.value.copy(I),V.depthScale.value=0.2/Math.max(1,H.far-H.near)},$.add(W),Promise.all([_,n8()]).then(([K])=>K3(()=>O(K))).catch((K)=>console.error("City streets",K));function O(K){let[D,H,U,C]=X,F=[],k=[],E=[],A=[],z=[];for(let j of K){let L=[],t=[];for(let o=1;o<j.points.length;o++){let[D1,K1]=j.points[o-1],[I1,b]=j.points[o],B1=Math.hypot(I1-D1,b-K1),P1=Math.max(D1,I1)>D-50&&Math.min(D1,I1)<U+50&&Math.max(K1,b)>H-50&&Math.min(K1,b)<C+50,x1=Math.max(1,Math.ceil(B1/(P1?12:400)));for(let b1=o===1?0:1;b1<=x1;b1++)if(L.push([D1+(I1-D1)*b1/x1,K1+(b-K1)*b1/x1]),b1>0)t.push(j.marks[o-1])}if(L.length<2)continue;let f=[0];for(let o=1;o<L.length;o++)f.push(f[o-1]+Math.hypot(L[o][0]-L[o-1][0],L[o][1]-L[o-1][1]));let a=L.map(([o,D1])=>J(o,D1)),V1=new Float32Array(L.length);for(let o=1;o<L.length;o++){let[D1,K1]=L[o-1],[I1,b]=L[o],B1=f[o]-f[o-1],P1=Math.ceil(B1/3),x1=0;if(B1<60)for(let b1=1;b1<P1;b1++){let $2=b1/P1;x1=Math.max(x1,J(D1+(I1-D1)*$2,K1+(b-K1)*$2)-(a[o-1]+(a[o]-a[o-1])*$2))}V1[o-1]=Math.max(V1[o-1],x1),V1[o]=Math.max(V1[o],x1)}let i=j.half,p=(o,D1)=>{let K1=D1[0]-o[0],I1=D1[1]-o[1],b=Math.hypot(K1,I1)||1;return[K1/b,I1/b]},l=p(L[0],L[1]),g=p(L.at(-2),L.at(-1)),Q1=[],G1=L.length-1;Q1.push([L[0][0]-l[0]*i,L[0][1]-l[1]*i,a[0]+V1[0],-l[1],l[0],-i]);for(let o=0;o<=G1;o++){let D1=p(L[Math.max(0,o-1)],L[o===0?1:o]),K1=p(L[o===G1?o-1:o],L[Math.min(G1,o+1)]),I1=-(D1[1]+K1[1]),b=D1[0]+K1[0],B1=Math.hypot(I1,b);if(B1<0.001)I1=-D1[1],b=D1[0];else I1/=B1,b/=B1;let P1=Math.max(0.5,I1*-D1[1]+b*D1[0]);Q1.push([L[o][0],L[o][1],a[o]+V1[o],I1/P1,b/P1,f[o]])}Q1.push([L[G1][0]+g[0]*i,L[G1][1]+g[1]*i,a[G1]+V1[G1],-g[1],g[0],f[G1]+i]);for(let o=1;o<Q1.length;o++){let D1=o===1||o===Q1.length-1?0:t[o-2],K1=F.length/3;for(let[I1,b,B1,P1,x1,b1]of[Q1[o-1],Q1[o]])for(let $2 of[-1,1])F.push(I1,B1,b),k.push(P1,x1),E.push(j.half,$2,b1,D1),A.push(j.lanes,j.oneway,j.cls+4*j.layer+32*(j.over||j.inner)+64*j.link);z.push(K1,K1+1,K1+2,K1+1,K1+3,K1+2)}}let R=W.geometry;R.setAttribute("position",new _8.Float32BufferAttribute(F,3)),R.setAttribute("miter",new _8.Float32BufferAttribute(k,2)),R.setAttribute("road",new _8.Float32BufferAttribute(E,4)),R.setAttribute("meta",new _8.Float32BufferAttribute(A,3)),R.setIndex(z),W.visible=!0,Y()}return{mesh:W}}import*as o1 from"three";function V7($,J,X,M,_){let Y=document.createElement("canvas");Y.width=Y.height=$*2;let V=Y.getContext("2d");if(!V)return"none";V.scale(2,2),V.lineCap="round";let Q=X==="rain"||X==="mixed"||X==="hail",W=Q?J?14800:10500:J?22500:16500,I=Math.round($*$*M/W),O=Math.ceil(Math.sqrt(I)),K=Math.ceil(I/O);for(let D=0;D<I;D++){let H=(D%O+0.09+Math.random()*0.82)*$/O,U=(Math.floor(D/O)+0.12+Math.random()*0.7)*$/K,C=0.65+Math.random()*0.35;if(V.globalAlpha=C,V.beginPath(),X==="rain"||Q&&D%3!==0){let F=(J?10:6)*C;V.moveTo(H,U),V.lineTo(H+F*0.16,U+F),V.lineWidth=J?1.1:0.9,V.strokeStyle=J?"#eaf3f986":_?"#bdd6e85c":"#cbdce672",V.stroke()}else V.arc(H,U,(X==="grains"||X==="hail"?1.1:J?1.9:1.25)*C,0,2*Math.PI),V.fillStyle=J?"#fffef0ec":"#dfecf5bb",V.fill()}return"url("+Y.toDataURL()+")"}function k5($,J){let X=$.querySelector(".sky-wash"),M=matchMedia("(prefers-reduced-motion: reduce)"),_=new Map,Y="clear",V=!1,Q=!1,W=!0;function I(){let{particles:O,rain:K,snow:D}=N3[Y],H=W&&!V&&!document.hidden&&!M.matches&&O&&$.isConnected;if(H){let U=Y+(Q?"-night":"");if(J.dataset.tile!==U){if(!_.has(U))_.set(U,[331,463].map((k,E)=>V7(k,E===1,O,(O==="rain"?0.75:0.45)+3.6*Math.max(K*K,D*D),Q)));let[C,F]=_.get(U);J.style.setProperty("--far-particles",C),J.style.setProperty("--near-particles",F),J.dataset.tile=U,J.dataset.weather=["rain","hail"].includes(O)?"rain":"snow",J.dataset.heavy=String(D>0.8)}}J.hidden=!H}return document.addEventListener("visibilitychange",I),M.addEventListener("change",I),{update(O,K,D,H){Y=O,Q=K<0.35,W=H,X.hidden=!H;let U=N3[O],C=U.cloud>0.3||U.haze>0.7||U.snow>0.15||U.rain>0.25,F=(z,R,j)=>{return z=Math.min(1,Math.max(0,(z-R)/(j-R))),z*z*(3-2*z)},k=1-F(D,4,16),E=1-F(D,-4,0.5),A=1-F(D,-9,-4);X.dataset.tone=C&&!Q?U.snow>0.15?"snow":U.haze>0.7?"fog":U.rain>0.25?"rain":"cloud":"sky";for(let[z,R]of[["--golden",k],["--blue",E],["--night",C?1:A]])X.style.setProperty(z,R.toFixed(3));I()},suspend(){V=!0,I()},resume(){V=!1,I()}}}var u2=o1.MathUtils.smoothstep,B7=[0.96,0.97,1.04],N7=[0.9,0.9,0.92],W7={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},M7=new o1.Vector3;function w5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function v5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var M3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function U7($){let J=Y0($),{alt:X}=$,M=1+0.6*(1-u2(X,2,12))*(1-u2(-X,1.5,7));if(M>1){for(let D of["sky","ground"])J[D]=J[D].map((H)=>H*M);J.beam=J.beam.map((D)=>D*(1+(M-1)*0.5))}let _=u2(X,3,14);if(_<=0)return g5(J,$);let Y=Y0({...$,alt:Math.max(X,55),daylight:1}),V=M3(J.beam),Q=M3(Y.beam);if(V>0.0001&&Q>0.0001)J.beam=J.beam.map((D,H)=>D+(Y.beam[H]*V/Q-D)*0.85*_);let W=(D)=>M3(D.beam)*Math.max(0,Math.sin(X*Math.PI/180))+M3(D.sky),I=Math.max(0,Math.sin(55*Math.PI/180)),O=M3(Y.beam)*I+M3(Y.sky),K=1+(Math.min(1.25,Math.max(1,Math.sqrt(O/Math.max(0.05,W(J)))))-1)*_;for(let D of["beam","sky","ground"])J[D]=J[D].map((H)=>H*K);return g5(J,$)}var E3=($,J,X)=>$.map((M,_)=>M+(J[_]-M)*X);function g5($,{alt:J,cloud:X,rain:M,snow:_,haze:Y}){let V=Math.max(0,1-X*1.6)*Math.max(0,1-M*2)*Math.max(0,1-_*2)*(1-0.5*Y),Q=u2(J,-8,-3.5)*(1-u2(J,9,22))*V;if(Q<=0)return $;let W=Math.min(1,Math.max(0,(J-0.5)/14)),I=[1,0.56+0.35*W,0.27+0.5*W**1.3],O=M3(I),K=(1+0.32*u2(J,0,8))*u2(J,-1,3)*(1-X*0.94),D=I.map((C)=>C/O*K),H=E3(E3([0.38,0.46,0.64],[0.44,0.46,0.55],u2(J,-2.5,0.5)),[0.36,0.41,0.52],u2(J,1,6)),U=H.map((C,F)=>C*[0.66,0.63,0.55][F]+D[F]*0.2*[1,0.93,0.8][F]);return{beam:E3($.beam,D,Q),sky:E3($.sky,H,Q),ground:E3($.ground,U,Q)}}function G7({alt:$,cloud:J,rain:X,snow:M,haze:_}){let Y=Math.max(0,1-J*1.6)*Math.max(0,1-X*2)*Math.max(0,1-M*2),V=u2($,-3.5,0.5)*(1-u2($,7,18))*Y*(1+0.6*_);return E3([1,0.55,0.3],[1,0.78,0.52],u2($,-2,10)).map((Q)=>Q*V*(0.1+0.06*(1-u2($,2,9))))}function b5($,J,X,M,_,Y,V,Q,W){let I=k5(Q("view"),Q("precipitation")),O=w3(),K=O.date,D=O.minutes,H="clear",U=!0,C=!0,F=!0,k=null,E,A=null,z=0,R=!0,j=0,L=null,t=!1,f="campus-weather-beijing-v2";try{let J1=JSON.parse(localStorage.getItem(f));if(J1)L=M0(J1)}catch{}let a=39.992,V1=116.304,i="",p,l,g="",Q1=-1,G1=new o1.Color,o=new o1.Color(2898514),D1=new o1.Color(15197654),K1=new o1.Color(11197178),I1=new o1.Color(14411241),b=new o1.Color(13547952),B1=new o1.Color(14861988),P1=new o1.Color(4874902),x1=new o1.Color,b1=()=>Math.min(b2().shadowSize,J.capabilities.maxTextureSize),$2=b1(),K2=new o1.WebGLRenderTarget($2,$2,{minFilter:o1.NearestFilter,magFilter:o1.NearestFilter,generateMipmaps:!1}),j1=new o1.OrthographicCamera;j1.layers.set(2);let y=new o1.MeshDepthMaterial({depthPacking:o1.RGBADepthPacking,side:o1.DoubleSide}),$1=$5(J,z1,y);V8(()=>{F=!0,Y()});let c1=new o1.Color(16777215),T1=new o1.Vector3(760,0,-900),H2=new o1.DataTexture(new Uint8Array([255,255,255,255]),1,1);H2.needsUpdate=!0;let I2=Q("view").querySelector(".sky-wash"),V2,G2=[],X2=[],a1=0,B2=1,X1=!1,_1="",s,f1=new o1.Vector3;for(let J1 of[M.bounds[0],M.bounds[2]])for(let E1 of[M.bounds[1],M.bounds[3]])for(let G of[-20,150])G2.push(new o1.Vector3(J1,G,E1));z1.envShadow.value=K2.texture,z1.envMapSize.value=$2,z1.envShadowNear.value=H2;let Z2=new o1.OrthographicCamera;Z2.layers.set(2);let r1=()=>b2().shadowSize>=2048?Math.min(b2().shadowSize,J.capabilities.maxTextureSize):0,Y2=null,O2="",Q2=0,B=!1,P=[],n=200,m=new o1.Matrix4,u=0,c=0,W1=250,k1=[],H1=!1,N1=!1,t1=!1,M1=0,n1="",R2=new o1.Scene,O1=new o1.OrthographicCamera(-1,1,1,-1,0,1),N=new o1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});R2.add(new o1.Mesh(new o1.PlaneGeometry(2,2),N)),R2.children[0].frustumCulled=!1;let S=[],v=!1,w=0,r=(J1,E1)=>new o1.WebGLRenderTarget(J1,E1,{minFilter:o1.NearestFilter,magFilter:o1.NearestFilter,generateMipmaps:!1});function U1(J1,E1){let G=S.findIndex((q)=>q.width===J1&&q.height===E1);return G>=0?S.splice(G,1)[0]:r(J1,E1)}function w1(J1){S.push(J1);while(S.length>3)S.shift().dispose()}function Y1(){if(!v||J.getContext().isContextLost())return;let J1=[K2.width,r1(),b2().ambientOcclusion?1024:0].filter(Boolean),E1=J.getRenderTarget();for(let G of J1){if(S.filter((x)=>x.width===G).length+k1.filter((x)=>x.staging.width===G).length>=J1.filter((x)=>x===G).length)continue;let q=r(G,G);J.setRenderTarget(q),J.clear(),w1(q)}J.setRenderTarget(E1),J.getContext().flush()}function e(J1,E1){if(!H1){for(let q=k1.length-1;q>=0;q--)if(k1[q].into===J1)w1(k1[q].staging),k1.splice(q,1);E1(J1);return}let G=k1.find((q)=>q.into===J1);if(!G)G={into:J1,staging:U1(J1.width,J1.height)},k1.push(G);G.elapsed=0,G.last=void 0,E1(G.staging)}function S1(){if(!k1.length)return;let J1=performance.now(),E1=J.getRenderTarget(),G=J.autoClear;J.autoClear=!1;for(let q=k1.length-1;q>=0;q--){let x=k1[q],h=Math.min(1,_3(x,J1,W1)/W1);if(N.uniforms.source.value=x.staging.texture,N.uniforms.level.value=h,J.setRenderTarget(x.into),J.render(R2,O1),h>=1)w1(x.staging),k1.splice(q,1)}if(J.setRenderTarget(E1),J.autoClear=G,k1.length&&!M1)M1=requestAnimationFrame(()=>{M1=0,Y()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:k1.length,near:O2,region:_1,texel:z1.envShadowTexel.value,fade:z1.envNearInfo.value.w});let L1=new o1.Vector3,y1=new o1.Vector3,m1=new o1.Vector3,C1=new o1.Vector3;V8(()=>{let J1=r1();if(Y2&&Y2.width!==J1)Y2.dispose(),Y2=null,O2="",z1.envNearInfo.value.z=0,z1.envShadowNear.value=H2,Y();let E1=b1();if(v=!1,E1===K2.width)return;K2.setSize(E1,E1),z1.envMapSize.value=E1,F=!0,Y()});let F1=null,h1=null;function T2(){F1??=v8.then(()=>Promise.all([Q8("art/environment/lamps.webp?v=2"),i2()])).then(([J1])=>{J1.format=o1.RedFormat,z1.envLampMap.value=J1,Y()},(J1)=>{F1=null,console.warn("Lamp map",J1)})}let[M2,i1,E2,_2]=M.bounds;z1.envLampBounds.value.set(M2,i1,E2-M2,_2-i1);let P2=new o1.BufferGeometry;P2.setAttribute("position",new o1.Float32BufferAttribute(M.lamps.flatMap(([J1,E1])=>[J1,_(J1,E1)+5.2,E1]),3));let J2=new o1.Points(P2,new o1.ShaderMaterial({uniforms:z1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.+projectionMatrix[1][1]*200.,2.,8.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.70,.42),vec3(1.,.88,.68),core),envDark*(.60-.545*smoothstep(300.,1500.,envSpan))*(.70*core+.26*glow));}"}));$.add(J2);function i2(){return p2("art/environment/city-lamps.json").then(({lamps:J1})=>{let E1=new o1.BufferGeometry;E1.setAttribute("position",new o1.Float32BufferAttribute(J1.flatMap(([q,x])=>[q,_(q,x)+5.2,x]),3));let G=J2.material.clone();G.uniforms=z1,G.vertexShader=G.vertexShader.replace("clamp(2.+projectionMatrix[1][1]*200.,2.,8.)","clamp(2.+projectionMatrix[1][1]*110.,2.,5.)"),G.fragmentShader=G.fragmentShader.replace("gl_FragColor=vec4(","gl_FragColor=vec4(1.,1.,1.,.6)*vec4("),h1=new o1.Points(E1,G),h1.visible=J2.visible,$.add(h1),Y()})}function F2(){l=W0(K,D,a,V1);let J1=K+" "+a.toFixed(3)+" "+V1.toFixed(3);if(J1!==i)i=J1,p=x5(K,a,V1),Q("env-transit").textContent="太阳正午 "+W3(p[2])+"　高度 "+W0(K,p[2],a,V1).apparent.toFixed(1)+"°";let E1=l.apparent,G=u2(E1,-8,5),q=1-u2(E1,1,29),x=N3[H],h=A??x.cloud,A1=x.rain,v1=x.snow,u1=x.haze;if(k){let h2=u2(performance.now()-k.start,0,6000);if(h=o1.MathUtils.lerp(k.from.x,h,h2),A1=o1.MathUtils.lerp(k.from.y,A1,h2),v1=o1.MathUtils.lerp(k.from.z,v1,h2),u1=o1.MathUtils.lerp(k.from.w,u1,h2),clearTimeout(E),h2<1&&W()&&!document.hidden)E=setTimeout(F2,450);else k=null}if(R&&Number.isFinite(L?.bearing)&&Number.isFinite(L.wind)){let h2=L.bearing*Math.PI/180;z1.envWind.value.set(-Math.sin(h2),Math.cos(h2),L.wind)}else z1.envWind.value.set(0.86,0.51,2.5);let A2=u2(E1,4,35),s1=(Date.parse(K+"T12:00Z")-Date.parse(K.slice(0,4)+"-01-01T12:00Z"))/86400000+1,U2=s1>=355||s1<=46;z1.envIce.value=Number(U2||!R&&H==="heavySnow");let j2=U7({alt:E1,cloud:h,rain:A1,snow:v1,haze:u1,day:s1,twilight:G,daylight:A2});z1.envSun.value.fromArray(l.direction),z1.envBeam.value.fromArray(j2.beam),z1.envSky.value.fromArray(j2.sky),z1.envGround.value.fromArray(j2.ground),z1.envGlow.value.fromArray(G7({alt:E1,cloud:h,rain:A1,snow:v1,haze:u1}));let C2=u2(E1,-6,-1.5)*(1-u2(E1,2,9))*(1-h*0.82)*(1-u1*0.6);if(z1.envSky.value.x+=0.045*C2,z1.envSky.value.y+=0.012*C2,z1.envDark.value=1-u2(E1,-6,-0.5),z1.envDark.value>0.01)T2();let S2=1-u2(E1,-9,-2);if(S2>0)for(let[h2,d1]of[["envSky",B7],["envGround",N7]])z1[h2].value.set(...z1[h2].value.toArray().map((w2,L8)=>w2*(1-(1-d1[L8])*S2)));I.update(H,G,E1,C),Q("view").parentElement.classList.toggle("night-ui",C&&E1<-1.5),z1.envWeather.value.set(h,A1,v1,u1);let o2=(Date.parse(K+"T12:00Z")-Date.parse(K.slice(0,4)+"-01-01T12:00Z"))/86400000+1,D8=u2(o2,68,114)*(1-u2(o2,285,325)),r2=u2(o2,64,90)*(1-u2(o2,99,135)),A8=u2(o2,245,295)*(1-u2(o2,306,331));z1.envPhenology.value.set(D8,r2,A8,1-D8),X.season(D8,o2),G1.copy(o).lerp(K1,G).lerp(b,C2*0.53).lerp(I1,h*0.8*G);let B8=Math.max(0,1-h*1.6)*Math.max(0,1-A1*2)*Math.max(0,1-v1*2)*(1-0.5*u1);if(B8>0)x1.copy(o).lerp(P1,u2(E1,-9,-4)).lerp(B1,u2(E1,-4,0.5)).lerp(K1,u2(E1,8,22)).lerp(I1,h*0.8*G),G1.lerp(x1,B8);if($.background=C?G1:D1,z1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),J2.visible=C&&z1.envDark.value>0.04,h1)h1.visible=J2.visible;Q("env-date-value").textContent=K,Q("env-time-value").textContent=W3(D),Q("env-date").value=K,Q("env-time").value=W3(D),Q("env-slider").value=D,Q("env-weather").value=R?"auto":H;for(let h2 of document.querySelectorAll("#env-weather-chips button"))h2.setAttribute("aria-pressed",String(h2.dataset.value===(R?"auto":H)));Q("env-slider").style.setProperty("--progress",D/1439*100+"%"),Q("env-live").setAttribute("aria-pressed",String(U)),Q("env-sun").textContent="太阳高度 "+l.apparent.toFixed(1)+"°　方位 "+l.azimuth.toFixed(1)+"°",Q("env-events").textContent="日出 "+W3(p[0])+"　日落 "+W3(p[1]),Q("env-shadow-length").textContent=E1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(E1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let j8=C?Math.min(1,0.6+0.4*G):1;if(Q1!==j8)Q1=j8,$.traverse((h2)=>{if(h2.material?.isMeshBasicMaterial)h2.material.userData.dayColor??=h2.material.color.clone(),h2.material.color.copy(h2.material.userData.dayColor).multiplyScalar(j8**2)});let E8=[K,D,Math.round(V1*10),Math.round(a*10),D8,C].join("/");F=F||E8!==g,g=E8,Y()}function m2(J1=!1){let E1=C&&l.apparent>0;if(J1){if(F||B||N1||k1.length||E1&&X.version!==Q2)Y();return}z1.envShadowOn.value=E1?1:0;let G=C&&b2().ambientOcclusion&&X2.length>0&&a1<=1280;z1.envAO.value=G&&X1?B2:0,H1=!1;let q=!t1||performance.now()-u>n&&!F;if(E1&&X.version!==Q2)if(Q2=X.version,H1=q,z1.envNearInfo.value.z>0)O2="";else B=!0;if(N1&&!F)N1=!1,H1=q,F=B=!0;else if(F)N1=!1;if((F||B)&&(E1||G)){let x=F;if(F=!1,B=!1,G&&x){let h=H1&&X1;$1.render($,X2,1024,h?e:void 0),X1=!0,z1.envAO.value=B2}if(E1)l2(),O2=""}if(E1)g2();else z1.envNearInfo.value.z=0;if(H1=!1,S1(),!v&&E1)v=!0,setTimeout(()=>(globalThis.requestIdleCallback||setTimeout)(Y1,{timeout:3000}),4000)}function F8(J1,E1){let{background:G,overrideMaterial:q}=$,x=J.getRenderTarget();$.background=c1,$.overrideMaterial=y;let h=X.group;if(h)h.visible=!1;if(J.setRenderTarget(J1),J.render($,E1),h)h.visible=!0;$.overrideMaterial=q;let A1=z1.envShadow.value,v1=z1.envShadowNear.value;z1.envShadow.value=H2,z1.envShadowNear.value=H2,X.renderShadow?.(J,$,E1),z1.envShadow.value=A1,z1.envShadowNear.value=v1,J.setRenderTarget(x),$.background=G}function g2(){let J1=r1(),E1=1/0,G=-1/0,q=1/0,x=-1/0;for(let U2 of P)L1.copy(U2).applyMatrix4(j1.matrixWorldInverse),E1=Math.min(E1,L1.x),G=Math.max(G,L1.x),q=Math.min(q,L1.y),x=Math.max(x,L1.y);let h=P.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(G-E1,x-q)))):1/0,A1=J1>0?h/J1/z1.envShadowTexel.value:1;if(A1>=0.75){z1.envNearInfo.value.z=0;return}z1.envNearInfo.value.w=u2(Math.log(0.75/A1),0,Math.log(1.875));let v1=h/8,u1=Math.round((E1+G)/2/v1)*v1,A2=Math.round((q+x)/2/v1)*v1,s1=h+"/"+u1+"/"+A2;if(s1!==O2||!Y2){let U2=s1===n1&&Y2;if(!Y2)Y2=new o1.WebGLRenderTarget(J1,J1,{minFilter:o1.NearestFilter,magFilter:o1.NearestFilter,generateMipmaps:!1});O2=n1=s1,Z2.position.copy(j1.position),Z2.quaternion.copy(j1.quaternion),Z2.updateMatrixWorld(),Object.assign(Z2,{left:u1-h/2,right:u1+h/2,bottom:A2-h/2,top:A2+h/2,near:j1.near,far:j1.far}),Z2.updateProjectionMatrix(),z1.envNearMatrix.value.multiplyMatrices(Z2.projectionMatrix,Z2.matrixWorldInverse),z1.envShadowNear.value=H2,z1.envNearInfo.value.z=0;let j2=H1;H1=H1&&Boolean(U2),e(Y2,(C2)=>F8(C2,Z2)),H1=j2,z1.envShadowNear.value=Y2.texture,z1.envNearInfo.value.x=J1}z1.envNearInfo.value.z=1}function l2(){f1.copy(z1.envSun.value),j1.position.copy(T1).addScaledVector(z1.envSun.value,6200),j1.lookAt(T1),j1.updateMatrixWorld();let J1=new o1.Box3().setFromPoints((X2.length?X2:G2).map((x)=>x.clone().applyMatrix4(j1.matrixWorldInverse))),E1=Math.max(J1.max.x-J1.min.x,J1.max.y-J1.min.y,1)*1.01/K2.width+4/K2.width,G=Math.floor((J1.min.x-2)/E1)*E1,q=Math.floor((J1.min.y-2)/E1)*E1;Object.assign(j1,{left:G,right:G+E1*K2.width,bottom:q,top:q+E1*K2.height,near:Math.max(0.1,-J1.max.z-5),far:-J1.min.z+5}),j1.updateProjectionMatrix(),z1.envShadowMatrix.value.multiplyMatrices(j1.projectionMatrix,j1.matrixWorldInverse),z1.envShadowTexel.value=(j1.right-j1.left)/K2.width,e(K2,(x)=>F8(x,j1))}function s2(){clearTimeout(E),k=null,z++,t=!1,A=null,Q("env-report").replaceChildren(),Q("weather-details").hidden=!0}function c2(){U=!1,F2(),V()}Q("env-date").onchange=(J1)=>{if(w5(J1.target.value))K=J1.target.value;c2()},Q("env-time").onchange=(J1)=>{let E1=v5(J1.target.value);if(E1!==null)D=E1;c2()},Q("env-slider").oninput=(J1)=>{D=Number(J1.target.value),c2()},Q("env-weather").onchange=(J1)=>{if(s2(),R=J1.target.value==="auto",R)j=0,f8();else H=J1.target.value;F2(),V()},Q("env-presets").onchange=(J1)=>{if(J1.target.value)K=K.slice(0,4)+"-"+W7[J1.target.value],J1.target.value="",c2()},Q("env-live").onclick=()=>{if(U=!U,U)({date:K,minutes:D}=w3());F2(),V()},Q("env-noon").onclick=()=>{D=p[2],c2()},Q("env-night").onclick=()=>{D=1260,c2()};function a8(J1=""){let E1=Q("env-report");if(!L){E1.textContent=J1;return}H=L.key,A=L.cloud,Q("weather-readings").replaceChildren(...L.measurements.flatMap(([x,h,A1])=>{let v1=document.createElement("dt"),u1=document.createElement("dd");return v1.textContent=x,u1.textContent=h+A1,[v1,u1]})),Q("weather-details").hidden=!1;let q=document.createElement("a");q.href="https://open-meteo.com/en/docs",q.target="_blank",q.rel="noreferrer",q.textContent="Open-Meteo",E1.replaceChildren(q," · 校园网格 "+L.time.replace("T"," ")+" · "+L.label+" · "+L.temperature+" °C"+(J1?" · "+J1:""))}async function f8(){if(!R||!W()||document.hidden||t||Date.now()<j)return;t=!0;let J1=++z;a8(L?"更新中":"正在读取校园网格天气…");try{let E1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),G=await fetch("https://api.open-meteo.com/v1/forecast?"+E1,{signal:AbortSignal.timeout(9000)});if(!G.ok)throw Error("weather");let{current:q}=await G.json();if(J1!==z)return;let x=M0(q);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(x.key!==H||Math.abs(x.cloud-(A??N3[H].cloud))>0.03))k={from:z1.envWeather.value.clone(),start:performance.now()};L=x;try{localStorage.setItem(f,JSON.stringify(q))}catch{}j=Date.now()+900000,a8(),F2()}catch{if(J1!==z)return;j=Date.now()+120000,a8(L?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(J1===z)t=!1}}Q("env-grid").onclick=()=>{s2(),R=!0,j=0,f8(),F2(),V()};let y8=Q("env-button"),c8=Q("env-panel");function t8(J1){p3(c8,y8,J1)}y8.onclick=()=>t8(y8.getAttribute("aria-expanded")!=="true"),y8.addEventListener("keydown",(J1)=>{if(J1.key==="Escape")t8(!1)}),Q("view").parentElement.addEventListener("pointerdown",(J1)=>{if(!c8.hidden&&!c8.contains(J1.target)&&!y8.contains(J1.target)&&!(h3()&&J1.target.closest("#orbit-canvas,#pins"))&&!J1.target.closest(".zoom,.orientation"))t8(!1)}),c8.addEventListener("keydown",(J1)=>{if(J1.key==="Escape")t8(!1),y8.focus()});let O8=()=>{if(!W()||document.hidden)return;if(f8(),!U)return;let J1=w3();if(J1.date!==K||J1.minutes!==D)({date:K,minutes:D}=J1),F2()};return setInterval(O8,1e4),document.addEventListener("visibilitychange",O8),F2(),{renderShadow:m2,suspend(){I.suspend(),clearTimeout(w),w=setTimeout(()=>{v=!1;for(let J1 of S.splice(0))J1.dispose()},1e4),clearTimeout(E),k=null},resume(){clearTimeout(w),I.resume()},invalidate(){F=!0,Q1=-1,F2()},recast(){N1=!0,Q1=-1,F2()},motion(J1){t1=J1},focus(J1,E1){if(!m.equals(E1.matrixWorld)||E1.zoom!==c)m.copy(E1.matrixWorld),c=E1.zoom,u=performance.now();if(I2.dataset.tone==="sky"&&l.apparent<16&&l.apparent>-9){let C2=Math.atan2(E1.position.x-J1.x,E1.position.z-J1.z),S2=Math.cos(C2)*z1.envSun.value.x-Math.sin(C2)*z1.envSun.value.z,o2=Math.round(50+S2*64);if(o2!==V2)V2=o2,I2.style.setProperty("--sun-side",o2+"%")}let G=(E1.right-E1.left)/E1.zoom,q=(E1.top-E1.bottom)/E1.zoom;if(z1.envSpan.value=q,P.length=0,E1.matrixWorld.extractBasis(y1,m1,C1),C1.negate(),C1.y<-0.05)for(let C2 of[E1.left,E1.right])for(let S2 of[E1.top,E1.bottom])for(let o2 of[-4,30]){let D8=L1.copy(E1.position).addScaledVector(y1,C2/E1.zoom).addScaledVector(m1,S2/E1.zoom);P.push(D8.clone().addScaledVector(C1,(J1.y+o2-D8.y)/C1.y))}let x=1/Math.max(0.33,(E1.position.y-J1.y)/E1.position.distanceTo(J1)),h=Math.max(G,q*x)+Math.min(1100,150/Math.max(0.07,z1.envSun.value.y)),A1=[320,640,1280,2560].find((C2)=>C2>=h),v1=Math.min(1,Math.max(0,Math.log(h/400)/Math.log(3.2)));B2=1-v1*v1*(3-2*v1);let u1=A1?Math.round(J1.x/(A1*0.75))*A1*0.75:0,A2=A1?Math.round(J1.z/(A1*0.75))*A1*0.75:0,s1=[A1,u1,A2].join("/");if(s1!==_1){if(_1=s1,F=!0,X1=!1,X2.length=0,a1=A1||0,A1)for(let C2 of[-A1,A1])for(let S2 of[-A1,A1])for(let o2 of[-20,150])X2.push(new o1.Vector3(u1+C2,o2,A2+S2))}z1.envFocus.value.copy(J1),z1.envEye.value.copy(M7.subVectors(J1,E1.position).normalize());let U2=39.992-J1.z/111034.48,j2=116.304+J1.x/85403.82;if(Math.max(Math.abs(U2-a),Math.abs(j2-V1))>=0.0001)a=U2,V1=j2,F2(),clearTimeout(s),s=setTimeout(()=>{if(C&&l.apparent>0&&f1.angleTo(z1.envSun.value)>0.0004)F=!0,Y()},180)},physical(J1){C=J1,z1.envPhysical.value=Number(J1),F=!0,F2()},write(J1){if(!U)J1.set("date",K),J1.set("time",W3(D));if(!R)J1.set("weather",H);if(!R&&A!==null)J1.set("cloud",A)},restore(J1){let E1=R;s2();let G=Number(J1.get("cloud"));if(J1.has("cloud")&&Number.isFinite(G)&&G>=0&&G<=1)A=G;let q=v5(J1.get("time")),x=w5(J1.get("date"))?J1.get("date"):null;if(U=q===null&&!x,{date:K,minutes:D}=w3(),x)K=x;if(q!==null)D=q;if(R=!Object.hasOwn(N3,J1.get("weather")),H=R?L?.key||"clear":J1.get("weather"),R){if(A=L?.cloud??null,!E1)j=0;a8(L?"":Date.now()<j?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),f8()}F2()}}}import*as D2 from"three";function f5($,J){let X=new Int16Array(J);if(X.length!==$.cols*$.rows)throw Error("Terrain dimensions");for(let W=1;W<$.cols;W++)X[W]+=X[W-1];for(let W=1,I=$.cols;W<$.rows;W++)for(let O=0;O<$.cols;O++,I++)X[I]+=X[I-$.cols]+(O?X[I-1]-X[I-$.cols-1]:0);let[M,_]=$.bounds,Y=$.step,V=(W,I,O)=>Math.max(I,Math.min(O,W));function Q(W,I){let O=V((W-M)/Y,0,$.cols-1.00001),K=V((I-_)/Y,0,$.rows-1.00001),D=Math.floor(O),H=Math.floor(K),U=H*$.cols+D,C=O-D,F=K-H;if(C+F<=1)return(X[U]+(X[U+1]-X[U])*C+(X[U+$.cols]-X[U])*F)/100;let k=U+$.cols+1;return(X[k]+(X[k-1]-X[k])*(1-C)+(X[k-$.cols]-X[k])*(1-F))/100}return{h:X,height:Q}}import*as U0 from"three";var y5=new Map;function m3($){let J=y5.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=Q8("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((X)=>{return X.anisotropy=8,X}).catch((X)=>{throw J.retryAt=Date.now()+30000,X}),y5.set($,J);return J.promise}var G0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function u5(){z1.envTier.value=b2().surfaceDetail?P3.indexOf(Z8.tier):0}u5();V8(u5);function h5($=b2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var D7=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],I7=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],p5={materialInfo:{value:D7.map(($)=>new U0.Vector4(...$))},materialMean:{value:I7.map(($)=>new U0.Vector4(...$))}},m5=`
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
`;import*as N2 from"three";async function D0($="art/3d/"){let J=(y,$1)=>p2($+y,{read:$1,fetcher:M8}),X=new N2.TextureLoader,M=["geography","sinolc"].map((y)=>O3($+y+"-first.webp")||$+y+".webp"),_=(y)=>T8(($1)=>Q8(y,$1?{cache:"reload"}:void 0)),Y=$==="art/tsinghua/",[V,Q,W,I,O,K,D,H]=await Promise.all([J("geography.json","json"),p2(B0($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:M8}),...M.map(_),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((y)=>_($+y)),Y?_($+"ground-extent.png"):null]),U=new N2.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(U.needsUpdate=!0,H)H.format=N2.RedFormat,H.flipY=!1,H.generateMipmaps=!1,H.minFilter=N2.LinearFilter,H.magFilter=N2.LinearFilter,H.needsUpdate=!0;let C=()=>{},F=new Set;function k(y,$1,c1=!1){if(F.has(y))return;F.add(y),X.load($+$1,(T1)=>{if(T1.flipY=!1,T1.generateMipmaps=!1,T1.minFilter=N2.NearestFilter,T1.magFilter=N2.NearestFilter,c1)T1.format=N2.RedFormat;T1.needsUpdate=!0,g[y].value=T1,C()},void 0,()=>F.delete(y))}let{h:E,height:A}=f5(V,Q),[z,R,j,L]=V.bounds,t=V.step,f=new Float32Array(E.length*3);for(let y=0;y<V.rows;y++)for(let $1=0;$1<V.cols;$1++){let c1=y*V.cols+$1;f[3*c1]=z+t*$1,f[3*c1+1]=E[c1]/100,f[3*c1+2]=R+t*y}let a=new N2.BufferAttribute(f,3),V1=new Int16Array(E.length*3);for(let y=0;y<V.rows;y++)for(let $1=0;$1<V.cols;$1++){let c1=y*V.cols+$1,T1=$1>0?c1-1:c1,H2=$1<V.cols-1?c1+1:c1,I2=y>0?c1-V.cols:c1,V2=y<V.rows-1?c1+V.cols:c1,G2=(E[T1]-E[H2])/(100*t*(H2-T1||1)),X2=(E[I2]-E[V2])/(100*t*((V2-I2)/V.cols||1)),a1=Math.hypot(G2,1,X2);V1[3*c1]=Math.round(G2/a1*32767),V1[3*c1+1]=Math.round(32767/a1),V1[3*c1+2]=Math.round(X2/a1*32767)}let i=new N2.BufferAttribute(V1,3,!0);for(let y of[I,O,K,D])y.format=N2.RedFormat;for(let y of[W,I,O,K,D])y.flipY=!1,y.generateMipmaps=!1,y.minFilter=N2.NearestFilter,y.magFilter=N2.NearestFilter,y.needsUpdate=!0;if(M.some((y)=>y.includes("-first.webp")))B3.then(()=>Promise.all(["geography","sinolc"].map((y)=>_($+y+".webp")))).then(([y,$1])=>{$1.format=N2.RedFormat;for(let c1 of[y,$1])c1.flipY=!1,c1.generateMipmaps=!1,c1.minFilter=N2.NearestFilter,c1.magFilter=N2.NearestFilter,c1.needsUpdate=!0;g.cover.value.dispose(),g.sino.value.dispose(),g.cover.value=y,g.sino.value=$1,C()},(y)=>console.warn("Full class rasters",$,y));let p=!1,l=!1,g={...z1,lawnField:{value:U},lawnReady:{value:0},sportCover:{value:D},sportGrain:{value:U},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:U},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new N2.Vector3(1,1,1))},sceneClass:{value:K},sino:{value:I},evidence:{value:O},compareWater:{value:!1},satellite:{value:U},baseline:{value:0},outlines:{value:!0},cover:{value:W},chm:{value:U},bounds:{value:new N2.Vector4(z,R,j-z,L-R)},base:{value:V.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:H||U}},Q1=$==="art/tsinghua/"?{REGIONAL:1}:{},G1=new N2.ShaderMaterial({uniforms:g,defines:Q1,vertexShader:`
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
        // The edge is crisp, at the outer end of those 10 m (anti-aliased over a pixel): blended over
        // the whole 10 m, the city ink and the campus granite met in a soft light-and-dark band along
        // every edge street (reviewer W8 成府路, U8 四通桥's north approach).
        float extentSD=(texture2D(groundExtent,mapUV).r*255.-128.)*.25;
        float built=clamp((extentSD+10.)/max(pixel,.02)+.5,0.,1.);
        survey=max(survey,built);detail=max(detail,built);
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
    }`}),o=new N2.Group,D1=72,K1=[],I1=new Uint32Array((V.cols-1)*(V.rows-1)*6),b=0,B1=new N2.BufferAttribute(I1,1);for(let y=0;y<V.rows-1;y+=D1)for(let $1=0;$1<V.cols-1;$1+=D1){let c1=Math.min($1+D1,V.cols-1),T1=Math.min(y+D1,V.rows-1),H2=b,I2=1/0,V2=-1/0;for(let a1=y;a1<=T1;a1++)for(let B2=$1;B2<=c1;B2++){let X1=a1*V.cols+B2;if(I2=Math.min(I2,E[X1]),V2=Math.max(V2,E[X1]),a1===T1||B2===c1)continue;I1[b++]=X1,I1[b++]=X1+V.cols,I1[b++]=X1+1,I1[b++]=X1+V.cols,I1[b++]=X1+V.cols+1,I1[b++]=X1+1}let G2=new N2.BufferGeometry;G2.setAttribute("position",a),G2.setAttribute("normal",i),G2.setIndex(B1),G2.setDrawRange(H2,b-H2),G2.boundingBox=new N2.Box3(new N2.Vector3(z+$1*t,I2/100,R+y*t),new N2.Vector3(z+c1*t,V2/100,R+T1*t)),G2.boundingSphere=G2.boundingBox.getBoundingSphere(new N2.Sphere);let X2=new N2.Mesh(G2,G1);K1.push(X2),o.add(X2)}let P1=new N2.ShaderMaterial({uniforms:g,defines:{...Q1,SOLID:1},vertexShader:G1.vertexShader,fragmentShader:G1.fragmentShader}),x1=[];for(let y=0;y<V.rows-1;y+=D1)for(let $1=0;$1<V.cols-1;$1+=D1)x1.push([$1,y,Math.min($1+D1,V.cols-1),Math.min(y+D1,V.rows-1)]);v8.then(()=>_7(W.image)).then((y)=>{if(!y)return;let $1=x1.map(([T1,H2,I2,V2])=>{let G2=Math.max(0,Math.floor(T1/(V.cols-1)*y.width)-1),X2=Math.min(y.width-1,Math.ceil(I2/(V.cols-1)*y.width)+1),a1=Math.max(0,Math.floor(H2/(V.rows-1)*y.height)-1),B2=Math.min(y.height-1,Math.ceil(V2/(V.rows-1)*y.height)+1);for(let X1=a1>>4;X1<=B2>>4;X1++)for(let _1=G2>>4;_1<=X2>>4;_1++)if(!y.full[X1*y.cols+_1])return!1;return!0});if(!$1.some(Boolean))return;let c1=new N2.Mesh(new N2.BufferGeometry,P1);c1.geometry.setAttribute("position",new N2.Float32BufferAttribute(new Float32Array(9),3)),c1.geometry.setAttribute("normal",new N2.Float32BufferAttribute(new Float32Array(9),3)),c1.frustumCulled=!1,i8(c1,()=>{c1.geometry.dispose(),K1.forEach((T1,H2)=>{if($1[H2])T1.material=P1}),C()})}).catch((y)=>console.warn("Ground coverage",y));let b1=new N2.BufferGeometry;b1.setAttribute("position",a),b1.setAttribute("normal",i),b1.setIndex(B1),b1.boundingBox=K1.reduce((y,$1)=>y.union($1.geometry.boundingBox),new N2.Box3),b1.boundingSphere=b1.boundingBox.getBoundingSphere(new N2.Sphere);let $2=new N2.Mesh(b1,G1);$2.visible=!1,o.add($2);let K2=new Map;function j1(y){if(K2.has(y))return K2.get(y);let $1=Math.ceil((V.cols-1)/y),c1=Math.ceil((V.rows-1)/y),T1=new Uint32Array($1*c1*6),H2=0;for(let V2=0;V2<V.rows-1;V2+=y)for(let G2=0;G2<V.cols-1;G2+=y){let X2=Math.min(G2+y,V.cols-1),a1=Math.min(V2+y,V.rows-1),B2=V2*V.cols+G2,X1=V2*V.cols+X2,_1=a1*V.cols+G2,s=a1*V.cols+X2;T1[H2++]=B2,T1[H2++]=_1,T1[H2++]=X1,T1[H2++]=_1,T1[H2++]=s,T1[H2++]=X1}let I2=new N2.BufferAttribute(T1.subarray(0,H2),1);return K2.set(y,I2),I2}return{mesh:o,height:A,info:V,thematic:g,merge(y,$1=1){let c1=$1===!0?2:$1||1,T1=c1>1?j1(c1):B1;if(b1.index!==T1)b1.setIndex(T1);if($2.visible===y)return;$2.visible=y;for(let H2 of K1)H2.visible=!y},detail(y,$1,c1){if(y<0.6&&!l)l=!0,T8(()=>Q8($+"lawn-field.webp",{priority:"low"})).then((T1)=>{T1.format=N2.RedFormat,T1.generateMipmaps=!1,T1.minFilter=N2.LinearFilter,T1.magFilter=N2.LinearFilter,T1.needsUpdate=!0,g.lawnField.value=T1,g.lawnReady.value=1,C()}).catch(()=>{l=!1});if(y>=0.16||g.sportReady.value||p)return;if(!V.sportsBounds?.some(([T1,H2,I2,V2])=>$1.x+c1>=T1&&$1.x-c1<=I2&&$1.z+c1>=H2&&$1.z-c1<=V2))return;p=!0,m3("athletics-grain").then((T1)=>{g.sportGrain.value=T1,g.sportReady.value=1,C()}).catch(()=>{}).finally(()=>{p=!1})},onChange(y){C=y},set(y,$1){if(y==="baseline"&&$1===1)k("satellite","sentinel-rgb.webp");if(y==="canopyHeights"&&$1)k("chm","canopy.png",!0);if((y==="contours"||y==="districtView")&&$1)k("districtTex","districts.png");g[y].value=$1}}}async function _7($){let J=$?.width,X=$?.height;if(!J||!X||typeof OffscreenCanvas!=="function")return null;let M=Math.ceil(J/16),_=Math.ceil(X/16),Y=new Uint8Array(M*_).fill(1),V=128,Q=new OffscreenCanvas(J,V),W=Q.getContext("2d",{willReadFrequently:!0});if(!W)return null;for(let I=0;I<X;I+=V){let O=Math.min(V,X-I);W.clearRect(0,0,J,V),W.drawImage($,0,I,J,O,0,0,J,O);let K=W.getImageData(0,0,J,O).data;for(let D=0;D<O;D++){let H=(I+D>>4)*M,U=D*J*4;for(let C=0;C<J;C++)if(K[U+C*4+3]<1)Y[H+(C>>4)]=0}await new Promise((D)=>setTimeout(D,0))}return{width:J,height:X,cols:M,full:Y}}import*as q2 from"three";function c5($,J){let{band:X,stroke:M,crossing:_,polygon:Y,guideArrow:V}=J;for(let Q of $){let F=function(E,A,z){if(!C.has(E))C.set(E,{type:A,points:[]});C.get(E).points.push(z)},k=function(E=new Set){for(let[A,z]of C)if(!E.has(A)){if(z.points.length>=2)M(z.type,z.points);C.delete(A)}},W=Q.sections,I=Q.axis==="x",O=Q.name==="成府路",K=(E,A)=>I?[E,A]:[A,E],D=(E)=>Q.openings.some(([A,z])=>E>=A&&E<=z),H=(E,A,z)=>{let[R,j,L,t,f]=E;return K(R,A<0?j+(L-j)*z:t+(f-t)*z)};for(let E of Q.links){let A=E.kind==="footway",z=E.kind==="cycleway";J.link(E.points,A?2.2:z?3.3:E.kind==="service"?4.2:6,A?"#b9b2a2":z?"#93958d":"#777a76",A?2:1)}let U=(E,A)=>Q.shoulderOpenings[E].some(([z,R])=>A>=z&&A<=R),C=new Map;for(let E=0;E<W.length;E++){let f=function(a,V1,i){t.add(a),F(a,V1,i)},[A,z,R,j,L]=W[E];if(E){let[a,V1,i,p,l]=W[E-1],g=(A+a)/2,Q1=(G1,o,D1,K1,I1,b,B1)=>X(K(a,G1),K(a,o),K(A,D1),K(A,K1),I1,b,B1);Q1(V1,l,L,z,"#757775",0.09,1);{if(!D(g)&&(p-i>0.45||j-R>0.45)){if(Q1(i,p,j,R,O?"#b5b2a5":"#7b9055",0.115,O?2:5),!O&&p-i>1.2&&j-R>1.2)Q1(i,i+0.2,R+0.2,R,"#b7b2a3",0.125,0),Q1(p-0.2,p,j,j-0.2,"#b7b2a3",0.125,0)}if(!I&&!U(1,g)){let G1=(o)=>o<135?1.15+0.8*Math.max(0,(o+460)/595):2.1;Q1(l,l+G1(a),L+G1(A),L,"#b8ad9c",0.074,2)}else if(O)for(let G1 of[-1,1]){if(U(G1<0?0:1,g))continue;let o=G1<0?V1:l,D1=G1<0?z:L;Q1(o,o+G1*1.5,D1+G1*1.5,D1,"#a4a58a",0.092,1),Q1(o+G1*1.5,o+G1*4.7,D1+G1*4.7,D1+G1*1.5,"#999a93",0.087,1)}}}if(D(A)){k();continue}let t=new Set;if(j-R<0.45)f("center","opposing",K(A,(j+R)/2));for(let a of[-1,1]){let V1=a<0?z:L;if(!U(a<0?0:1,A))f("edge"+a,"edge",K(A,V1-a*0.28));if(Q.dividedRuns.some(([p,l,g])=>p===a&&A>=l&&A<=g)){let p=Q.dividedLanes;for(let l=1;l<p;l++)f(a+"lane"+l,"lane",H(W[E],a,l/p))}else if(I)f("cycle"+a,"edge",K(A,V1-a*2.65));if(E%22===12){let p=(I?1:-1)*a;V(H(W[E],a,0.5),I?[p,0]:[0,p])}}k(t)}k();for(let E of Q.crossingStations){let A=W.findIndex((f)=>f[0]>=E);if(A<=0)continue;let z=W[A-1],R=W[A],j=(E-z[0])/(R[0]-z[0]),L=(f)=>z[f]+j*(R[f]-z[f]),t=L(3)-L(2)>1?[[L(1),L(2)],[L(3),L(4)]]:[[L(1),L(4)]];for(let[f,a]of t)_([K(E,f+0.25),K(E,a-0.25)],4);for(let f of[-1,1]){let a=(I?1:-1)*f,V1=E-a*4.1,i=f<0?L(1):L(3),p=f<0?L(2):L(4);M("stop",[K(V1,i+0.25),K(V1,p-0.25)])}}if(!I){let E=W.find((L)=>L[0]>=144),A=W.find((L)=>L[0]>=168),z=(E[2]+E[3])/2,R=(A[2]+A[3])/2,j=(L)=>K(E[0]+(A[0]-E[0])*L,z+(R-z)*L);for(let L=1;L<11;L++){let t=L/11,[f,a]=j(t),V1=t*1.75;Y([[f-V1,a+0.85],[f+V1,a-0.85],[f+V1,a-0.55],[f-V1,a+1.15]],"#e2decd",0.158)}}}}function d5($,J){let{stroke:X,polygon:M,profile:_,atDistance:Y,flat:V,quad:Q,beam:W}=J;for(let I of $.edges)X("seam",I);for(let I of $.observedEdges)X("curbJoint",I);for(let I of $.parking)M(I.ring,"#96948b",0.074);for(let I of $.bikes)M(I.ring,"#b2aa9b",0.074);for(let I of $.parking)for(let O of I.rows)X("parking",O);for(let I of $.bikes)for(let[O,K]of I.rows){let D=V(...O,0.73),H=V(...K,0.73);W(V(...O,0.07),D,0.052,"#827e72"),W(D,H,0.052,"#a29e92"),W(H,V(...K,0.07),0.052,"#827e72")}for(let I of $.stairs){let O=_(I.points,1.25),K=O.at(-1).d,D=I.count||Math.max(2,Math.round(K/0.43)),H=(F,k)=>[-1,1].map((E)=>V(F.x+E*F.nx*I.width/2,F.z+E*F.nz*I.width/2,k)),U=H(O[0],0.085),C;for(let F=1;F<=D;F++){let k=H(Y(O,F*K/D),0.085),E=Math.max(...[...U,...k].map((z)=>z[1])),A=([z,,R],j)=>[z,j,R];if(Q(A(U[0],E),A(U[1],E),A(k[1],E),A(k[0],E),F%2?"#b1aa97":"#b9b19e"),C!==void 0)Q(A(U[0],C),A(U[1],C),A(U[1],E),A(U[0],E),"#948d7c");C=E,U=k}}for(let I of $.fixtures){let[O,K]=I.p;if(I.type==="bollard"){W(V(O,K,0.04),V(O,K,0.85),0.18,"#787971");continue}let[D,H]=I.dir,U=(C,F,k)=>V(O+C*D-F*H,K+C*H+F*D,k);if(W(U(-3.4,0,0),U(-3.4,0,2.9),0.12,"#6f777a"),Q(U(-3.4,-0.05,1.7),U(-3.4,0.55,1.7),U(-3.4,0.55,2.85),U(-3.4,-0.05,2.85),"#c9cfd2"),W(U(-3.4,0.25,2.86),U(-3.4,0.25,2.98),0.62,"#3f6f9a"),I.shelter){for(let A of[-2.8,0,2.8])W(U(A,0.95,0),U(A,0.95,2.55),0.1,"#737a7d"),W(U(A,-0.19999999999999998,0),U(A,-0.19999999999999998,2.55),0.08,"#737a7d");let E=(A,z,R)=>U(A,z,R);Q(E(-3.1,-0.6,2.75),E(3.1,-0.6,2.75),E(3.1,1.2,2.75),E(-3.1,1.2,2.75),"#c8cbca"),Q(E(-3.1,-0.6,2.55),E(3.1,-0.6,2.55),E(3.1,1.2,2.55),E(-3.1,1.2,2.55),"#8e9394");for(let[A,z,R,j]of[[-3.1,-0.6,3.1,-0.6],[-3.1,1.2,3.1,1.2],[-3.1,-0.6,-3.1,1.2],[3.1,-0.6,3.1,1.2]])Q(E(A,z,2.55),E(R,j,2.55),E(R,j,2.75),E(A,z,2.75),"#aeb2b2");Q(U(-2.8,0.95,0.25),U(2.8,0.95,0.25),U(2.8,0.95,2.2),U(-2.8,0.95,2.2),"#93a3a6");for(let A of[0.83,1.0699999999999998])Q(U(2.15,A,0.1),U(2.8,A,0.1),U(2.8,A,2.1),U(2.15,A,2.1),"#d9dcd4");Q(U(2.15,0.83,2.1),U(2.8,0.83,2.1),U(2.8,1.0699999999999998,2.1),U(2.15,1.0699999999999998,2.1),"#9ea3a3")}if(I.bench||I.shelter)W(U(-1.6,0.55,0.46),U(1.6,0.55,0.46),0.38,"#8a8f90")}}var c3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function I0($,J){if($.length<2)return $;let[X,M]=J||(([D,H])=>[H[1]-D[1],D[0]-H[0]])([$[0],$.at(-1)]),_=Math.hypot(X,M),Y=X/_,V=M/_,Q=-V,W=Y,I=0;for(let[D,H]of $)I+=D*Y+H*V;I/=$.length;let O=$.map(([D,H])=>D*Q+H*W),K=[Math.min(...O),Math.max(...O)];if($[0][0]*Q+$[0][1]*W>$.at(-1)[0]*Q+$.at(-1)[1]*W)K.reverse();return K.map((D)=>[I*Y+D*Q,I*V+D*W])}function l5($,J,X=c3.crosswalk.depth,M){let{bar:_,gap:Y}=c3.crosswalk,V=$.at(-1).d,Q=Math.floor((V+Y)/(_+Y)),W=(V-(Q-1)*(_+Y))/2,I=[];for(let O=0;O<Q;O++){let K=J($,W+O*(_+Y)),[D,H]=M||[K.nx,K.nz],U=X/(2*Math.hypot(D,H));I.push([[-1,1].map((C)=>[K.x+C*D*U,K.z+C*H*U]),_])}return I}var O7={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function _0({center:$,direction:J,length:X,movement:M}){let _=Math.hypot(...J),Y=J[0]/_,V=J[1]/_;return O7[M].map(([Q,W])=>[$[0]+X*(W*Y+Q*V),$[1]+X*(W*V-Q*Y)])}var X3="#eee9d9",o5="#c7c6b6",O0=new Map;function U8($){if(!O0.has($))O0.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return O0.get($)}var n5="#6b6d6a",A7="#999791";async function i5(){let $=O3("art/environment/city-first.webp"),[J,X,M,_]=await Promise.all([p2("art/3d/surfaces.json",{fetcher:M8}),p2("data/zhongguancun-avenue.json",{fetcher:M8}),T8((Q)=>Q8($||"art/environment/city-preview.webp?v=16200",Q?{cache:"reload"}:void 0)),T8((Q)=>Q8("art/environment/city-land.webp?v=3",Q?{cache:"reload"}:void 0))]);M.anisotropy=4,z1.envCityMap.value=M,M.userData.standIn=Boolean($),z1.envLandMap.value=_;let Y=(Q)=>p2(Q,{read:"blob"}).then((W)=>new Response(W.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),V=v8.then(()=>Promise.all([Y("art/3d/paving.bin.gz"),Y("art/3d/bridge-decks.bin.gz"),p2("art/3d/footbridges.json")])).then(([Q,W,I])=>({packed:Q,deckBuffer:W,footbridges:I}));return{data:J,avenue:X,context:M,heavy:V}}function s5($,J,X,M,{data:_,avenue:Y,context:V,heavy:Q},W){let I=V,{height:O}=J,K=new q2.Group,D=new q2.Group,H=new q2.Group,U=new Map;$.add(K,D),H.visible=!1,K.add(H);let[C,F,k,E]=$3,A=new q2.PlaneGeometry(k-C,E-F,180,150);A.rotateX(-Math.PI/2),A.translate((k+C)/2,0,(F+E)/2);let z=A.attributes.position;for(let g=0;g<z.count;g++)z.setY(g,M(z.getX(g),z.getZ(g))-0.7);let R=new q2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${K8}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),j=new q2.Mesh(A,R);j.renderOrder=C5,$.add(j);let L=!1,t=0;if(I.userData.standIn)B3.then(()=>T8(()=>Q8("art/environment/city-preview.webp?v=16200"))).then((g)=>{if(g.anisotropy=4,z1.envCityMap.value===I)z1.envCityMap.value=g,X();I.dispose(),I=g},(g)=>console.warn("City map",g));function f(g){let Q1=b2().textureSize>=1024?6:3;if(L||g>Q1||Date.now()<t)return;L=!0,A3.then(()=>Q8("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((G1)=>{G1.anisotropy=4,z1.envCityMap.value=G1,I.dispose(),X()},()=>{L=!1,t=Date.now()+30000})}let a=[],V1=!1,p={data:_,roads:K,sports:D,outer:j,guide:H,detail:f,setWide:(g)=>{V1=g;for(let Q1 of a)Q1.setWide(g)}};Promise.all([Q,n8()]).then(([g])=>K3(()=>l(g))).catch((g)=>console.error("Campus surfaces",g));function l({packed:g,deckBuffer:Q1,footbridges:G1}){function o(N,S,v,w,r,U1=0,w1=null){let Y1=N.id+":"+Math.floor(S[0]/175)+","+Math.floor(S[2]/175),e=U.get(Y1);if(!e)e={group:N,p:[],c:[],k:[],a:[]},U.set(Y1,e);if(e.p.push(...S,...v,...w),e.c.push(...r,...r,...r),e.k.push(U1,U1,U1),N===D)e.a.push(...w1?w1.flat():[0,0,0,0,0,0,0,0,0])}function D1(N,S,v){return[N,O(N,S)+v,S]}function K1(N,S,v,w,r,U1,w1=0,Y1=null){o(N,S,v,w,U1,w1,Y1&&[Y1[0],Y1[1],Y1[2]]),o(N,S,w,r,U1,w1,Y1&&[Y1[0],Y1[2],Y1[3]])}let I1={groundExtent:W?.groundExtent??{value:null},extentBounds:W?.bounds??{value:new q2.Vector4(0,0,1,1)}},b=2,B1={value:0},P1=new q2.Vector2,x1=(N)=>new q2.ShaderMaterial({side:q2.DoubleSide,uniforms:{...J.thematic,...I1,...N?{linePixel:B1}:{}},defines:{...W?.groundExtent?{GROUND_EXTENT:1}:{},...N?{LINES:1}:{}},...N?{transparent:!0,depthWrite:!1,blending:q2.CustomBlending,blendEquation:q2.AddEquation,blendSrc:q2.SrcAlphaFactor,blendDst:q2.OneMinusSrcAlphaFactor,blendSrcAlpha:q2.ZeroFactor,blendDstAlpha:q2.OneFactor}:{},vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    #ifdef LINES
    attribute vec3 across;uniform float linePixel;varying float cover;
    #endif
    void main(){
      p=position;ink=tint;k=surface;
      #ifdef LINES
      // Half width in metres against the half width LINE_PX pixels need here (linePixel: metres
      // per pixel of the orthographic view, 0 when unknown).
      float hw=length(across),need=.5*${b.toFixed(2)}*linePixel;cover=1.;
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
    }`}),b1=x1(!1),$2=x1(!0);function K2(N,S,v){if(!v.isOrthographicCamera){B1.value=0;return}let w=N.getRenderTarget(),r=w?w.height:N.getDrawingBufferSize(P1).y;B1.value=(v.top-v.bottom)/v.zoom/Math.max(1,r)}function j1(N,S=2.4){let v=[],w=0;for(let r=1;r<N.length;r++){let[U1,w1]=N[r-1],[Y1,e]=N[r],S1=Y1-U1,L1=e-w1,y1=Math.hypot(S1,L1);if(y1<0.003)continue;let m1=Math.ceil(y1/S);for(let C1=0;C1<m1;C1++)v.push([U1+S1*C1/m1,w1+L1*C1/m1,w+y1*C1/m1]);w+=y1}if(w)v.push([...N.at(-1),w]);return v.map(([r,U1,w1],Y1)=>{let e=v[Math.max(0,Y1-1)],S1=v[Math.min(v.length-1,Y1+1)],L1=S1[0]-e[0],y1=S1[1]-e[1],m1=Math.hypot(L1,y1)||1;return{x:r,z:U1,d:w1,nx:-y1/m1,nz:L1/m1}})}function y(N,S,v){let w=N.x+S*N.nx,r=N.z+S*N.nz;return[w,v===null?O(w,r):v,r]}function $1(N,S,v){let w={};for(let r of["x","z","nx","nz","d"])w[r]=N[r]+(S[r]-N[r])*v;return w}function c1(N,S,v,w,r,U1,w1=0,Y1=null){let e=U8(r);for(let S1=1;S1<S.length;S1++){let L1=S[S1-1],y1=S[S1];if(y1.d<=L1.d)continue;for(let m1=L1.d;m1<y1.d-0.00001;){let C1=Y1?Y1[0]+Y1[1]:1,F1=m1-Math.floor((m1+0.0000001)/C1)*C1,h1=!Y1||F1<Y1[0]-0.0000001,T2=Y1?Math.min(y1.d,m1-F1+(h1?Y1[0]:C1)):y1.d;if(h1){let M2=$1(L1,y1,(m1-L1.d)/(y1.d-L1.d)),i1=$1(L1,y1,(T2-L1.d)/(y1.d-L1.d)),E2=[[M2,-1],[M2,1],[i1,1],[i1,-1]],_2=E2.map(([P2,J2])=>{let i2=y(P2,v+J2*w/2,null);return i2[1]+=U1,i2});K1(N,..._2,e,w1,N===D?E2.map(([P2,J2])=>[P2.nx*J2*w/2,0,P2.nz*J2*w/2]):null)}m1=T2}}}function T1(N,S,v,w,r){let U1=new q2.Vector3(...S),w1=new q2.Vector3(...v),Y1=w1.clone().sub(U1).normalize(),e=new q2.Vector3().crossVectors(Y1,Math.abs(Y1.y)>0.9?new q2.Vector3(1,0,0):new q2.Vector3(0,1,0)).normalize().multiplyScalar(w/2),S1=new q2.Vector3().crossVectors(Y1,e).normalize().multiplyScalar(w/2),L1=(F1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([h1,T2])=>F1.clone().addScaledVector(e,h1).addScaledVector(S1,T2).toArray()),y1=L1(U1),m1=L1(w1),C1=U8(r);for(let F1=0;F1<4;F1++)K1(N,y1[F1],y1[(F1+1)%4],m1[(F1+1)%4],m1[F1],C1);K1(N,...m1,C1)}let H2=new DataView(g);for(let N=0;N<H2.byteLength;N+=14){let S=H2.getUint16(N+12,!0),v=[0,4,8].map((w)=>D1(H2.getInt16(N+w,!0)/16,H2.getInt16(N+w+2,!0)/16,0.032));o(K,...v,U8(S===1?n5:S===4?"#a09b90":A7),S)}let I2=new DataView(Q1);for(let N=0;N<I2.byteLength;N+=40){if(I2.getUint8(N+39))continue;let S=[0,12,24].map((v)=>[0,4,8].map((w)=>I2.getFloat32(N+v+w,!0)));o(K,...S,[36,37,38].map((v)=>I2.getUint8(N+v)/255))}function V2(N,S){let v=1;while(v<N.length-1&&N[v].d<S)v++;let w=N[v-1],r=N[v];return $1(w,r,q2.MathUtils.clamp((S-w.d)/(r.d-w.d),0,1))}function G2(N,S,v=0){let w=c3[N];c1(K,S,v,w.width,w.color||X3,w.lift??0.158,0,w.pattern)}function X2(N,S,v){for(let[w,r]of l5(j1(I0(N,v),1),V2,S,v))c1(K,j1(w,1),0,r,"#dedbcc",0.162)}function a1(N,S,v){let w=q2.ShapeUtils.triangulateShape(N.map(([r,U1])=>new q2.Vector2(r,U1)),[]);for(let r of w)o(K,...r.map((U1)=>D1(...N[U1],v)),U8(S))}let B2=Y.sections,X1=(N)=>Y.openings.some(([S,v])=>N>=S&&N<=v);function _1(N,S,v){return D1(N,S,v)}function s(N,S){if(S<B2[0][0]||S>B2.at(-1)[0])return!1;let v=Math.min(B2.length-1,Math.round((S-B2[0][0])/2));return N>=B2[v][1]-0.45&&N<=B2[v][3]+0.45}function f1(N,S){let v=N.findIndex((w1)=>w1[0]>=S);if(v<=0)return v===0?N[0]:N.at(-1);let w=N[v-1],r=N[v],U1=(S-w[0])/(r[0]-w[0]);return w.map((w1,Y1)=>w1+(r[Y1]-w1)*U1)}let Z2=Y.junction.verges;for(let N=1;N<B2.length;N++){let[S,v,,w]=B2[N-1],[r,U1,,w1]=B2[N];if(S<Z2[0][0]||r>Z2.at(-1)[0]||X1((S+r)/2))continue;let[,Y1,e]=f1(Z2,S),[,S1,L1]=f1(Z2,r);for(let[y1,m1,C1,F1]of[[Y1,v,U1,S1],[w,e,L1,w1]])K1(K,D1(y1,S,0.052),D1(m1,S,0.052),D1(C1,r,0.052),D1(F1,r,0.052),U8("#9a958b"),2)}for(let N of Y.sides){let S=j1(N.points,1.7),v=N.kind==="footway",w=N.kind==="cycleway";c1(K,S,0,v?2.45:w?3.1:4.4,v?"#9c968c":w?"#878883":n5,0.067,v?2:1)}for(let N=1;N<B2.length;N++){let[S,v,w,r]=B2[N-1],[U1,w1,Y1,e]=B2[N],S1=(L1,y1,m1,C1,F1,h1,T2)=>{let M2=Math.max(1,Math.ceil(Math.max(Math.abs(y1-L1),Math.abs(m1-C1))/2));for(let i1=0;i1<M2;i1++){let E2=i1/M2,_2=(i1+1)/M2;K1(K,_1(L1+(y1-L1)*E2,S,F1),_1(L1+(y1-L1)*_2,S,F1),_1(C1+(m1-C1)*_2,U1,F1),_1(C1+(m1-C1)*E2,U1,F1),U8(h1),T2)}};if(S1(v,w,Y1,w1,0.09,"#767875",1),S1(w,r,e,Y1,0.09,"#777975",1),!X1((S+U1)/2))S1(w-0.22,w+0.22,Y1+0.22,Y1-0.22,0.16,"#c2baa1",0),S1(v-0.16,v+0.1,w1+0.1,w1-0.16,0.12,"#a8a596",0),S1(r-0.1,r+0.16,e+0.16,e-0.1,0.12,"#a8a596",0);if(N%28===0&&!X1(S))for(let[L1,y1]of[[(v+w)/2,1],[(w+r)/2,-1]]){let m1=(F1,h1)=>D1(L1+h1,S+y1*F1,0.18),C1=U8("#afd6d9");K1(H,m1(-1.9,-0.18),m1(-1.9,0.18),m1(0.3,0.18),m1(0.3,-0.18),C1),o(H,m1(0.3,-0.72),m1(0.3,0.72),m1(2,0),C1)}}function r1(N){let S=Y.openings.find(([r,U1])=>N>=r&&N<=U1),[v,w]=S?[S[0]-20,S[1]+20]:[N-12,N+12];return[f1(B2,w)[2]-f1(B2,v)[2],w-v]}for(let N of Y.markings)if(N.type==="crosswalk"){let S=N.points.reduce((v,w)=>v+w[1],0)/N.points.length;X2(N.points,N.depth,r1(S))}else if(N.type==="arrow")a1(_0(N),X3,0.16);else G2(N.type,j1(N.points,1.4));let Y2={profile:j1,atDistance:V2,flat:D1,crossing:X2,polygon:a1,link:(N,S,v,w)=>c1(K,j1(N,1.8),0,S,v,0.068,w),stroke:(N,S)=>G2(N,j1(S,1.4)),beam:(N,S,v,w)=>T1(K,N,S,v,w),quad:(N,S,v,w,r)=>K1(K,N,S,v,w,U8(r)),band:(N,S,v,w,r,U1,w1)=>{let Y1=Math.max(1,Math.ceil(Math.max(Math.hypot(S[0]-N[0],S[1]-N[1]),Math.hypot(v[0]-w[0],v[1]-w[1]))/2)),e=(S1,L1,y1)=>D1(S1[0]+(L1[0]-S1[0])*y1/Y1,S1[1]+(L1[1]-S1[1])*y1/Y1,U1);for(let S1=0;S1<Y1;S1++)K1(K,e(N,S,S1),e(N,S,S1+1),e(w,v,S1+1),e(w,v,S1),U8(r),w1)},guideArrow:(N,S)=>{let v=_0({center:N,direction:S,length:3.6,movement:"through"}),w=q2.ShapeUtils.triangulateShape(v.map(([r,U1])=>new q2.Vector2(r,U1)),[]);for(let r of w)o(H,...r.map((U1)=>D1(...v[U1],0.18)),U8("#afd6d9"))}};c5(_.citySections,Y2),d5(_.campusStreets,Y2);function O2(N,S){return _.citySections.some((v)=>{let[w,r]=v.axis==="x"?[N,S]:[S,N];if(w<v.sections[0][0]||w>v.sections.at(-1)[0])return!1;let[,U1,,,w1]=f1(v.sections,w);return r>=U1-1&&r<=w1+1&&v.crossingStations.some((Y1)=>Math.abs(Y1-w)<9)})}function Q2(N,S){return _.citySections.some((v)=>{let[w,r]=v.axis==="x"?[N,S]:[S,N];if(w<v.sections[0][0]||w>v.sections.at(-1)[0])return!1;let[,U1,,,w1]=f1(v.sections,w);return r>=U1-6&&r<=w1+6})}let B=Y.markings.filter((N)=>N.type==="crosswalk").map((N)=>{let S=N.points.reduce((v,w)=>v+w[1],0)/N.points.length;return I0(N.points,r1(S))}),P=(N,S)=>B.some(([v,w])=>{let r=w[0]-v[0],U1=w[1]-v[1],w1=Math.max(0,Math.min(1,((N-v[0])*r+(S-v[1])*U1)/(r*r+U1*U1)));return Math.hypot(v[0]+r*w1-N,v[1]+U1*w1-S)<5});for(let{p:N,axis:S,width:v,marked:w}of _.crossings){let[r,U1]=N,[w1,Y1]=S,e=-Y1,S1=w1;if(s(r,U1)||P(r,U1)||O2(r,U1)||w==="location only"&&Q2(r,U1))continue;X2([[r-e*v/2,U1-S1*v/2],[r+e*v/2,U1+S1*v/2]],3.3)}for(let N of _.imagePaint.filter((S)=>!s(...S.points[0])))c1(K,j1(N.points),0,N.width,N.color,0.121);for(let[,N]of _.curbs){let S=j1(N,1);for(let v=1;v<S.length;v++){let w=S[v-1],r=S[v];T1(K,[w.x,O(w.x,w.z)+0.12,w.z],[r.x,O(r.x,r.z)+0.12,r.z],0.145,"#bab6a6")}}let n=[];for(let{p:N,axis:S,width:v}of _.signals){if(n.some((S1)=>Math.hypot(S1[0]-N[0],S1[1]-N[1])<9))continue;n.push(N);let[w,r]=S,U1=N[1]+w*(v/2+0.8),w1=N[0]-r*(v/2+0.8);if(s(...N)){let[,S1,,L1]=f1(B2,U1);w1=r>0?S1-0.7:L1+0.7}let Y1=O(w1,U1);T1(K,[w1,Y1,U1],[w1,Y1+4.5,U1],0.14,o5);let e=[w1+r*2.8,Y1+4.35,U1-w*2.8];T1(K,[w1,Y1+4.35,U1],e,0.13,o5),T1(K,[e[0],e[1]-0.72,e[2]],e,0.3,"#404845");for(let S1=0;S1<3;S1++){let L1=[e[0]-w*0.17,e[1]-0.13-0.23*S1,e[2]-r*0.17];T1(K,L1,[L1[0]-w*0.05,L1[1],L1[2]-r*0.05],0.13,["#ad7465","#a79764","#688b75"][S1])}}let m=M,u={walk:U8("#8f928e"),fascia:U8("#bec1c0"),soffit:U8("#959a9a"),panel:U8("#c9cbc8"),inner:U8("#b3b5b2"),rail:"#7d878b",pier:"#c2bfb7",tread:U8("#aaa79e"),riser:U8("#8e8b83")},c=0.9,W1=1.15,k1=(N,S,v)=>[N[0]+S[0]*v,N[1]+S[1]*v],H1=(N,S)=>{let v=S[0]-N[0],w=S[1]-N[1],r=Math.hypot(v,w)||1;return[v/r,w/r]},N1=(N,S)=>[N[0],S,N[1]];function t1(N,S,v,w,r){let U1=[r[0]*0.08,r[1]*0.08],Y1=[N[0]-U1[0],N[1]-U1[1]],e=[S[0]-U1[0],S[1]-U1[1]],S1=[N[0]+U1[0],N[1]+U1[1]],L1=[S[0]+U1[0],S[1]+U1[1]];K1(K,N1(S1,v-c*0.5),N1(L1,w-c*0.5),N1(L1,w+0.3),N1(S1,v+0.3),u.panel),K1(K,N1(Y1,v),N1(e,w),N1(e,w+0.3),N1(Y1,v+0.3),u.inner),K1(K,N1(S1,v+0.3),N1(L1,w+0.3),N1(e,w+0.3),N1(Y1,v+0.3),u.panel);let y1=Math.hypot(S[0]-N[0],S[1]-N[1]),m1=Math.max(1,Math.round(y1/1.5));for(let C1=0;C1<=m1;C1++){let F1=C1/m1,h1=v+(w-v)*F1,T2=N[0]+(S[0]-N[0])*F1,M2=N[1]+(S[1]-N[1])*F1;T1(K,[T2,h1+0.3,M2],[T2,h1+W1,M2],0.06,u.rail)}for(let C1 of[0.7,W1])T1(K,[N[0],v+C1,N[1]],[S[0],w+C1,S[1]],C1===W1?0.07:0.045,u.rail)}function M1(N,S,v,w,r,U1=[!0,!0],w1=c){let Y1=H1(N,S),e=[-Y1[1],Y1[0]],S1=r/2,L1=[N[0]+e[0]*S1,N[1]+e[1]*S1],y1=[N[0]-e[0]*S1,N[1]-e[1]*S1],m1=[S[0]+e[0]*S1,S[1]+e[1]*S1],C1=[S[0]-e[0]*S1,S[1]-e[1]*S1];K1(K,N1(L1,v),N1(m1,w),N1(C1,w),N1(y1,v),u.walk),K1(K,N1(L1,v-w1),N1(m1,w-w1),N1(C1,w-w1),N1(y1,v-w1),u.soffit);for(let[F1,h1]of[[L1,m1],[y1,C1]])K1(K,N1(F1,v),N1(h1,w),N1(h1,w-w1),N1(F1,v-w1),u.fascia);if(U1[0])t1(L1,m1,v,w,e);if(U1[1])t1(y1,C1,v,w,[-e[0],-e[1]])}function n1(N,S,v,w,r=c){let U1=[-S[1],S[0]],w1=w/2,Y1=[N[0]+U1[0]*w1,N[1]+U1[1]*w1],e=[N[0]-U1[0]*w1,N[1]-U1[1]*w1];return K1(K,N1(Y1,v),N1(e,v),N1(e,v-r),N1(Y1,v-r),u.fascia),[Y1,e]}function R2(N,S,v=0.7){let w=m(N[0],N[1]);if(S-w<0.3)return;T1(K,[N[0],w,N[1]],[N[0],S,N[1]],v,u.pier)}for(let N of G1?.bridges||[]){let S=N.width,v=-1/0;for(let Y1 of N.decks)for(let e=1;e<Y1.length;e++)for(let S1=0;S1<=1;S1+=0.05){let L1=Y1[e-1][0]+(Y1[e][0]-Y1[e-1][0])*S1,y1=Y1[e-1][1]+(Y1[e][1]-Y1[e-1][1])*S1;v=Math.max(v,m(L1,y1))}let w=v+5+c,r=(Y1)=>Y1[0].toFixed(1)+","+Y1[1].toFixed(1),U1=new Map;for(let Y1 of N.flights){if(!U1.has(r(Y1.at)))U1.set(r(Y1.at),[]);U1.get(r(Y1.at)).push(Y1)}let w1=new Map;for(let Y1 of N.decks)for(let e of[Y1[0],Y1.at(-1)])w1.set(r(e),(w1.get(r(e))||0)+1);for(let Y1 of N.decks)for(let e=1;e<Y1.length;e++){let S1=Y1[e-1],L1=Y1[e],y1=H1(S1,L1),m1=[-y1[1],y1[0]],C1=[!1,!1];for(let[F1,h1,T2]of[[S1,-1,!0],[L1,1,!1]]){if(T2?e!==1:e!==Y1.length-1)continue;let M2=U1.get(r(F1))||[],i1=w1.get(r(F1))>1,E2=M2.length?Math.max(...M2.map((J2)=>J2.width))+0.3:i1?S/2:0.4,_2=k1(F1,y1,h1*E2);if(M1(T2?_2:F1,T2?F1:_2,w,w,S,[!M2.some((J2)=>J2.dir[0]*m1[0]+J2.dir[1]*m1[1]>0.5),!M2.some((J2)=>J2.dir[0]*m1[0]+J2.dir[1]*m1[1]<-0.5)]),!i1){let[J2,i2]=n1(_2,y1,w,S);if(!M2.some((F2)=>F2.dir[0]*y1[0]*h1+F2.dir[1]*y1[1]*h1>0.5))t1(J2,i2,w,w,[y1[0]*h1,y1[1]*h1])}let P2=m(F1[0],F1[1]);T1(K,[F1[0]-m1[0]*S*0.25,P2,F1[1]-m1[1]*S*0.25],[F1[0]-m1[0]*S*0.25,w-c,F1[1]-m1[1]*S*0.25],0.8,u.pier),T1(K,[F1[0]+m1[0]*S*0.25,P2,F1[1]+m1[1]*S*0.25],[F1[0]+m1[0]*S*0.25,w-c,F1[1]+m1[1]*S*0.25],0.8,u.pier),T1(K,[F1[0]-m1[0]*S*0.42,w-c-0.35,F1[1]-m1[1]*S*0.42],[F1[0]+m1[0]*S*0.42,w-c-0.35,F1[1]+m1[1]*S*0.42],0.7,u.pier)}if(M1(S1,L1,w,w,S),e<Y1.length-1){let F1=S/2,h1=L1,T2=[[-F1,-F1],[F1,-F1],[F1,F1],[-F1,F1]].map(([M2,i1])=>[h1[0]+y1[0]*M2+m1[0]*i1,h1[1]+y1[1]*M2+m1[1]*i1]);K1(K,...T2.map((M2)=>N1(M2,w+0.004)),u.walk),K1(K,...T2.map((M2)=>N1(M2,w-c)),u.soffit)}}for(let Y1 of N.flights){let{dir:e,width:S1}=Y1,L1=N.decks.find((g2)=>r(g2[0])===r(Y1.at)||r(g2.at(-1))===r(Y1.at)),y1=L1?r(L1[0])===r(Y1.at)?H1(L1[1],L1[0]):H1(L1.at(-2),L1.at(-1)):e,C1=Math.abs(e[0]*-y1[1]+e[1]*y1[0])>0.5?k1(k1(Y1.at,y1,S1/2+0.15),e,S/2):k1(Y1.at,e,S1+0.3),F1=k1(C1,e,14),h1=w-m(F1[0],F1[1]),T2=Math.max(4,Math.round(h1/0.155)),M2=h1/T2,i1=0.3,E2=Math.floor(T2/2),_2=1.6,P2=(g2)=>g2*i1+(g2>E2?_2-i1:0),J2=[-e[1],e[0]],i2=S1/2,F2=(g2,l2,s2)=>[C1[0]+e[0]*g2+J2[0]*i2*s2,l2,C1[1]+e[1]*g2+J2[1]*i2*s2];for(let g2=0;g2<T2;g2++){let l2=w-(g2+1)*M2,s2=P2(g2),c2=g2===E2-1?P2(g2)+_2:P2(g2)+i1;K1(K,F2(s2,l2+M2,-1),F2(s2,l2+M2,1),F2(s2,l2,1),F2(s2,l2,-1),u.riser),K1(K,F2(s2,l2,-1),F2(s2,l2,1),F2(c2,l2,1),F2(c2,l2,-1),u.tread)}let m2=P2(T2-1)+i1;for(let g2 of[-1,1]){let l2=[C1[0]+J2[0]*i2*g2,C1[1]+J2[1]*i2*g2],s2=[l2[0]+e[0]*m2,l2[1]+e[1]*m2];K1(K,N1(l2,w),N1(s2,w-h1+M2),N1(s2,w-h1-0.35),N1(l2,w-0.75),u.fascia),t1(l2,s2,w,w-h1+M2,[J2[0]*g2,J2[1]*g2])}K1(K,F2(0,w-0.75,-1),F2(0,w-0.75,1),F2(m2,w-h1-0.35,1),F2(m2,w-h1-0.35,-1),u.soffit);let F8=k1(C1,e,P2(E2)+_2/2);R2(F8,w-h1/2-0.3,0.5)}for(let Y1 of N.ramps){let{points:e,width:S1}=Y1,L1=[0];for(let F1=1;F1<e.length;F1++)L1.push(L1[F1-1]+Math.hypot(e[F1][0]-e[F1-1][0],e[F1][1]-e[F1-1][1]));let y1=m(...e.at(-1))+0.05,m1=L1.at(-1),C1=(F1)=>w+(y1-w)*F1/m1;for(let F1=1;F1<e.length;F1++){let h1=e[F1-1],T2=e[F1],M2=C1(L1[F1-1]),i1=C1(L1[F1]),E2=Math.max(0.45,Math.min(c,Math.min(M2,i1)-m(...T2)));if(M1(h1,T2,M2,i1,S1,[!0,!0],Math.min(M2,i1)-Math.max(m(...h1),m(...T2))<1.6?Math.max(M2,i1)-Math.min(m(...h1),m(...T2)):E2),F1<e.length-1){let _2=H1(h1,T2),P2=T2,J2=S1/2,i2=[[P2[0]-_2[0]*J2-_2[1]*J2,P2[1]-_2[1]*J2+_2[0]*J2],[P2[0]+_2[0]*J2-_2[1]*J2,P2[1]+_2[1]*J2+_2[0]*J2],[P2[0]+_2[0]*J2+_2[1]*J2,P2[1]+_2[1]*J2-_2[0]*J2],[P2[0]-_2[0]*J2+_2[1]*J2,P2[1]-_2[1]*J2-_2[0]*J2]];K1(K,...i2.map((F2)=>N1(F2,i1+0.005)),u.walk)}}for(let F1 of Y1.columns||[]){let h1=0,T2=1/0;for(let E2=0;E2<e.length;E2++){let _2=Math.hypot(e[E2][0]-F1[0],e[E2][1]-F1[1]);if(_2<T2)T2=_2,h1=E2}let M2=0,i1=1/0;for(let E2=1;E2<e.length;E2++){let _2=e[E2-1],P2=e[E2],J2=P2[0]-_2[0],i2=P2[1]-_2[1],F2=Math.hypot(J2,i2)||1,m2=Math.max(0,Math.min(1,((F1[0]-_2[0])*J2+(F1[1]-_2[1])*i2)/(F2*F2))),F8=Math.hypot(_2[0]+J2*m2-F1[0],_2[1]+i2*m2-F1[1]);if(F8<i1)i1=F8,M2=L1[E2-1]+F2*m2}if(C1(M2)-m(F1[0],F1[1])>1.8)R2(F1,C1(M2)-c,0.55)}}}for(let[N,S]of _.sportsPaint)c1(D,j1(S,1.65),0,N,X3,0.082);for(let[N,S,v,w]of _.goals){let r=O((N[0]+S[0])/2,(N[1]+S[1])/2)+0.055,U1=(w1,Y1,e=0)=>[w1[0]-v[0]*e,r+Y1,w1[1]-v[1]*e];for(let w1 of[N,S])T1(D,U1(w1,0),U1(w1,w),0.1,X3),T1(D,U1(w1,w),U1(w1,w*0.77,1.1),0.07,X3),T1(D,U1(w1,w*0.77,1.1),U1(w1,0,1.5),0.07,X3);T1(D,U1(N,w),U1(S,w),0.1,X3),T1(D,U1(N,w*0.77,1.1),U1(S,w*0.77,1.1),0.07,X3)}let O1=new Map;for(let N of U.values()){if(!O1.has(N.group))O1.set(N.group,[]);O1.get(N.group).push({position:N.p,tint:N.c,surface:N.k,...N.group===D?{across:N.a}:{}})}for(let[N,S]of O1)a.push(N===D?z3(N,$2,S,{position:3,tint:3,surface:1,across:3}):z3(N,b1,S,{position:3,tint:3,surface:1}));D.traverse((N)=>{if(N.isMesh)N.onBeforeRender=K2});for(let N of a)N.setWide(V1);for(let N of[K,D])N.traverse((S)=>{if(S.isMesh)S.renderOrder=u3});U.clear(),X()}return p}import*as F3 from"three";function r5($,J,X,M,_,Y,V,Q=[]){let W=window.CAMPUS,I=[],O=new F3.Vector3,K=null;function D(b){if(!V||b.button>0)return;K={id:b.currentTarget.dataset.id,x:b.clientX,y:b.clientY,pointer:b.pointerId},V.dispatchEvent(new PointerEvent("pointerdown",b)),b.preventDefault()}addEventListener("pointerup",(b)=>{if(!K||b.pointerId!==K.pointer)return;let{id:B1,x:P1,y:x1}=K;if(K=null,B1&&Math.hypot(b.clientX-P1,b.clientY-x1)<6)setTimeout(()=>_(B1))},!0),addEventListener("pointercancel",()=>{K=null});let H=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function U(b){let B1=J.get(b.id);if(B1){let x1=b.campus==="thu"&&b.point;return new F3.Vector3(x1?x1[0]:B1.origin[0],B1.bounds[4]+1.3,x1?x1[1]:B1.origin[2])}let P1=b.point;if(!P1){let x1=(b.x-W.screenOrigin[0])/2.1213203436,b1=(b.y-W.screenOrigin[1])/1.0606601718;P1=[(x1+b1)/2,(b1-x1)/2]}return new F3.Vector3(P1[0],M.height(...P1)+0.5,P1[1])}let C={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},F=Object.fromEntries(Object.entries(C).filter(([,b])=>b)),k=new Map;for(let b of $.values()){let B1=U(b);if(!Number.isFinite(B1.x)||!Number.isFinite(B1.z))continue;let P1=H.indexOf(b.district);k.set(b.id,{id:b.id,name:b.name,short:F[b.id],district:b.district,pt:B1,rank:X.has(b.id)||b.major?-1:P1<0?6:P1,known:!["未命名","待核","未核名","地图单体"].some((x1)=>b.name.includes(x1)),source:b.source,title:[b.name,...b.aliases||[]].join(" · ")})}let E=new Map,A=new Map,z=(b,B1)=>Math.floor(b/30)+","+Math.floor(B1/30);for(let b of k.values()){let B1=z(b.pt.x,b.pt.z);if(!A.has(B1))A.set(B1,[]);A.get(B1).push(b)}for(let b of k.values()){let B1=Math.floor(b.pt.x/30),P1=Math.floor(b.pt.z/30);for(let x1=-1;x1<=1;x1++)for(let b1=-1;b1<=1;b1++)for(let $2 of A.get(B1+x1+","+(P1+b1))||[]){if($2===b||b.name.length<2||$2.name.length<2||!(b.name.includes($2.name)||$2.name.includes(b.name)))continue;if((b.pt.x-$2.pt.x)**2+(b.pt.z-$2.pt.z)**2>900)continue;if(!E.has(b.id))E.set(b.id,[]);E.get(b.id).push($2.id)}}let R=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],j=[...k.values()].sort((b,B1)=>b.rank-B1.rank),L=R.map(([b,B1])=>k.has(b)?{...k.get(b),name:B1||k.get(b).name,priority:!0}:null).filter(Boolean),t=new Set(L.map((b)=>b.id)),f=j.filter((b)=>$.get(b.id)?.major&&!t.has(b.id)),a=420,V1={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},i=[...k.values()].filter((b)=>b.known&&((b.id in C)||(b.district in V1))&&!t.has(b.id)&&b.name.length>=2&&b.name.length<=12).map((b)=>({...b,weight:b.id in C?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(b.name)?0.8:V1[b.district]})),p=M.info.labels.map(([b,B1,P1])=>({pt:new F3.Vector3(b,P1-M.info.datum+0.12,B1),n:P1,name:P1+" m"})),l=M.info.laser.map(([b,B1,P1,x1,b1,$2,K2])=>({pt:new F3.Vector3(b,M.height(b,B1)+0.3,B1),name:P1.toFixed(2)+" m · "+x1,title:b1+" · "+$2+" · "+K2})),g=new Map,Q1=4,G1=[],o=0;function D1(b){let B1=performance.now();if(B1-o<300)return;o=B1;let P1=b.getBoundingClientRect();G1=[];for(let x1 of Q){let b1=x1.getBoundingClientRect();if(b1.width&&b1.height&&!x1.closest("[hidden]"))G1.push([b1.left-P1.left,b1.top-P1.top,b1.right-P1.left,b1.bottom-P1.top])}}function K1(b,B1,P1,x1,b1,$2){let K2=b-P1/2-Q1,j1=b+P1/2+Q1,y=B1-x1-2,$1=B1+2;if(K2<0||j1>b1||y<0)return!1;return!G1.some(([c1,T1,H2,I2])=>K2<H2&&j1>c1&&y<I2&&$1>T1)}function I1(b,B1,P1,x1,b1){D1(B1);let{clientWidth:$2,clientHeight:K2}=B1,j1=b1.density==="major",y=[],$1=new Set,c1=new Set,T1=0,H2=$2<600,I2=$2<600?12:28,V2=$2<600?42:55;function G2(s,f1,Z2=!1){if(!s)return;if(O.copy(s.pt),b1.flat&&f1==="name")O.y=M.height(O.x,O.z)+0.5;if(O.project(b),O.z<-1||O.z>1||Math.abs(O.x)>1||O.y<-1||!Z2&&O.y>1)return;let r1=f1==="minor";if(r1)f1="name";let Y2=r1?H2?10:12:f1==="name"?H2?10.5:13:f1==="zone"?12:6.5,O2=f1==="name"?Z2?18:6:16,Q2=(O.x+1)*$2/2,B=Z2?Math.max(40,(1-O.y)*K2/2):(1-O.y)*K2/2,P=(s.name.length*Y2+O2)/2,n=f1==="name"?"marker"+(s.id===x1?" selected":r1?" minor":""):"height-label "+f1,m=n+(innerWidth>730?"|w|":"|n|")+s.name,u=g.get(m),c=u?u[0]/2+Q1:P;if(Q2<c||Q2>$2-c||B<(u?u[1]+2:23)||B<23||B>K2-8||u&&!K1(Q2,B,u[0],u[1],$2,K2))return;if(!Z2&&j1&&f1==="name"&&(B<Math.min(80,K2*0.16)||B>K2-Math.min(95,K2*0.12)))return;let W1=r1?6:j1?I2:4,k1=r1?26:j1?V2:25;if(!Z2&&($1.has(s.name)||E.get(s.id)?.some((n1)=>c1.has(n1))||y.some(([n1,R2,O1])=>Math.abs(n1-Q2)<O1+P+W1&&Math.abs(R2-B)<k1)))return;let H1=I[T1];if(!H1)H1=document.createElement("button"),H1.type="button",H1.onpointerdown=D,H1.onclick=(n1)=>{if((!V||n1.detail===0)&&H1.dataset.id)_(H1.dataset.id)},I.push(H1),Y.append(H1);if(T1++,H1.hidden)H1.hidden=!1;if(H1.className!==n)H1.className=n;if(H1.textContent!==s.name)H1.textContent=s.name;if(!u){let n1=[H1.offsetWidth,H1.offsetHeight];if(n1[0]>0){if(g.set(m,n1),!K1(Q2,B,n1[0],n1[1],$2,K2)){H1.hidden=!0,T1--;return}}}let N1=s.title||s.name,t1=s.id||"",M1=f1==="name"?0:-1;if(H1.title!==N1)H1.title=N1;if(H1.dataset.id!==t1)H1.dataset.id=t1;if(H1.tabIndex!==M1)H1.tabIndex=M1;if(H1.style.translate=Math.round(Q2)+"px "+Math.round(B)+"px",y.push([Q2,B,P]),f1==="name"){if($1.add(s.name),s.id)c1.add(s.id)}}let X2=b1.density!=="none";if(X2&&b1.zones)for(let s of b1.zones)G2(s,"zone");if(X2){let s=k.get(x1),f1=b1.focusPin?.id===x1?b1.focusPin.pt:null,Z2=s&&b1.top?.(x1);G2(s&&f1?{...s,pt:f1}:s&&Z2>s.pt.y-1.3?{...s,pt:s.pt.clone().setY(Z2+1.3)}:s,"name",!0)}if(b1.laser)for(let s of l)G2(s,"laser");if(b1.contours){for(let s of p)if(s.n%b1.interval===0)G2(s,"contour")}let a1=J.get(x1)?.bounds||$.get(x1)?.bounds,B2=a1?(s)=>s.x>a1[0]-4&&s.x<a1[3]+4&&s.z>a1[2]-4&&s.z<a1[5]+4:()=>!1,X1=j;if(b1.density==="major"){for(let s of f)O.copy(s.pt).project(b),s.distance=O.x**2+O.y**2;X1=[...L,...f.sort((s,f1)=>s.distance-f1.distance)]}let _1=Math.max(4,Math.min(10,Math.round($2*K2/60000)+1));if(X2)for(let s of X1){if(b1.density==="major"&&$1.size>=_1)break;if(!s.known||s.id===x1||B2(s.pt)||!s.priority&&(P1>680&&s.rank>4||P1>350&&s.rank>7))continue;G2(s,"name")}if(X2&&b1.density==="major"&&P1<a){let s=P1*1.3,f1=b1.center?.x??0,Z2=b1.center?.z??0,r1=[];for(let Q2 of i){if(P1>260&&Q2.weight>0.3||Math.abs(Q2.pt.x-f1)>s||Math.abs(Q2.pt.z-Z2)>s||c1.has(Q2.id)||Q2.id===x1||B2(Q2.pt))continue;if(O.copy(Q2.pt).project(b),Math.abs(O.x)>0.92||Math.abs(O.y)>0.92)continue;r1.push([Q2.weight+Math.hypot(O.x,O.y*0.8),Q2])}r1.sort((Q2,B)=>Q2[0]-B[0]);let Y2=$2<600?5:9,O2=0;for(let[,Q2]of r1){if(O2>=Y2)break;let B=T1;if(G2(Q2.short?{...Q2,name:Q2.short}:Q2,"minor"),T1>B)O2++}}for(let s=T1;s<I.length;s++)if(!I[s].hidden)I[s].hidden=!0}return{render:I1,anchor:U}}import{Controls as E7,MOUSE as C3,Quaternion as a5,Spherical as t5,TOUCH as L3,Vector2 as p8,Vector3 as r8,Plane as P7,Ray as F7,MathUtils as L7}from"three";var e5={type:"change"},E0={type:"start"},J6={type:"end"},d3=new F7,$6=new P7,C7=Math.cos(70*L7.DEG2RAD),H8=new r8,R8=2*Math.PI,n2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},A0=0.000001;class P0 extends E7{constructor($,J=null){super($,J);if(this.state=n2.NONE,this.enabled=!0,this.target=new r8,this.cursor=new r8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:C3.ROTATE,MIDDLE:C3.DOLLY,RIGHT:C3.PAN},this.touches={ONE:L3.ROTATE,TWO:L3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new r8,this._lastQuaternion=new a5,this._lastTargetPosition=new r8,this._quat=new a5().setFromUnitVectors($.up,new r8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new t5,this._sphericalDelta=new t5,this._scale=1,this._panOffset=new r8,this._rotateStart=new p8,this._rotateEnd=new p8,this._rotateDelta=new p8,this._panStart=new p8,this._panEnd=new p8,this._panDelta=new p8,this._dollyStart=new p8,this._dollyEnd=new p8,this._dollyDelta=new p8,this._dollyDirection=new r8,this._mouse=new p8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=T7.bind(this),this._onPointerDown=q7.bind(this),this._onPointerUp=R7.bind(this),this._onContextMenu=g7.bind(this),this._onMouseWheel=z7.bind(this),this._onKeyDown=k7.bind(this),this._onTouchStart=w7.bind(this),this._onTouchMove=v7.bind(this),this._onMouseDown=S7.bind(this),this._onMouseMove=j7.bind(this),this._interceptControlDown=x7.bind(this),this._interceptControlUp=b7.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(e5),this.update(),this.state=n2.NONE}update($=null){let J=this.object.position;if(H8.copy(J).sub(this.target),H8.applyQuaternion(this._quat),this._spherical.setFromVector3(H8),this.autoRotate&&this.state===n2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let X=this.minAzimuthAngle,M=this.maxAzimuthAngle;if(isFinite(X)&&isFinite(M)){if(X<-Math.PI)X+=R8;else if(X>Math.PI)X-=R8;if(M<-Math.PI)M+=R8;else if(M>Math.PI)M-=R8;if(X<=M)this._spherical.theta=Math.max(X,Math.min(M,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(X+M)/2?Math.max(X,this._spherical.theta):Math.min(M,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let _=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Y=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),_=Y!=this._spherical.radius}if(H8.setFromSpherical(this._spherical),H8.applyQuaternion(this._quatInverse),J.copy(this.target).add(H8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Y=null;if(this.object.isPerspectiveCamera){let V=H8.length();Y=this._clampDistance(V*this._scale);let Q=V-Y;this.object.position.addScaledVector(this._dollyDirection,Q),this.object.updateMatrixWorld(),_=!!Q}else if(this.object.isOrthographicCamera){let V=new r8(this._mouse.x,this._mouse.y,0);V.unproject(this.object);let Q=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),_=Q!==this.object.zoom;let W=new r8(this._mouse.x,this._mouse.y,0);W.unproject(this.object),this.object.position.sub(W).add(V),this.object.updateMatrixWorld(),Y=H8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Y!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Y).add(this.object.position);else if(d3.origin.copy(this.object.position),d3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(d3.direction))<C7)this.object.lookAt(this.target);else $6.setFromNormalAndCoplanarPoint(this.object.up,this.target),d3.intersectPlane($6,this.target)}else if(this.object.isOrthographicCamera){let Y=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Y!==this.object.zoom)this.object.updateProjectionMatrix(),_=!0}if(this._scale=1,this._performCursorZoom=!1,_||this._lastPosition.distanceToSquared(this.object.position)>A0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>A0||this._lastTargetPosition.distanceToSquared(this.target)>A0)return this.dispatchEvent(e5),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return R8/60*this.autoRotateSpeed*$;else return R8/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){H8.setFromMatrixColumn(J,0),H8.multiplyScalar(-$),this._panOffset.add(H8)}_panUp($,J){if(this.screenSpacePanning===!0)H8.setFromMatrixColumn(J,1);else H8.setFromMatrixColumn(J,0),H8.crossVectors(this.object.up,H8);H8.multiplyScalar($),this._panOffset.add(H8)}_pan($,J){let X=this.domElement;if(this.object.isPerspectiveCamera){let M=this.object.position;H8.copy(M).sub(this.target);let _=H8.length();_*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*_/X.clientHeight,this.object.matrix),this._panUp(2*J*_/X.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/X.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/X.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let X=this.domElement.getBoundingClientRect(),M=$-X.left,_=J-X.top,Y=X.width,V=X.height;this._mouse.x=M/Y*2-1,this._mouse.y=-(_/V)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(R8*this._rotateDelta.x/J.clientHeight),this._rotateUp(R8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(R8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-R8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(R8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-R8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),M=0.5*($.pageY+J.y);this._rotateStart.set(X,M)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),M=0.5*($.pageY+J.y);this._panStart.set(X,M)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,M=$.pageY-J.y,_=Math.sqrt(X*X+M*M);this._dollyStart.set(0,_)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),M=0.5*($.pageX+X.x),_=0.5*($.pageY+X.y);this._rotateEnd.set(M,_)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(R8*this._rotateDelta.x/J.clientHeight),this._rotateUp(R8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),M=0.5*($.pageY+J.y);this._panEnd.set(X,M)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,M=$.pageY-J.y,_=Math.sqrt(X*X+M*M);this._dollyEnd.set(0,_),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Y=($.pageX+J.x)*0.5,V=($.pageY+J.y)*0.5;this._updateZoomParameters(Y,V)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new p8,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,X={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:X.deltaY*=16;break;case 2:X.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)X.deltaY*=10;return X}}function q7($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function T7($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function R7($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(J6),this.state=n2.NONE;break;case 1:let J=this._pointers[0],X=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:X.x,pageY:X.y});break}}function S7($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case C3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=n2.DOLLY;break;case C3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=n2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=n2.ROTATE}break;case C3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=n2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=n2.PAN}break;default:this.state=n2.NONE}if(this.state!==n2.NONE)this.dispatchEvent(E0)}function j7($){switch(this.state){case n2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case n2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case n2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function z7($){if(this.enabled===!1||this.enableZoom===!1||this.state!==n2.NONE)return;$.preventDefault(),this.dispatchEvent(E0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(J6)}function k7($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function w7($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case L3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=n2.TOUCH_ROTATE;break;case L3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=n2.TOUCH_PAN;break;default:this.state=n2.NONE}break;case 2:switch(this.touches.TWO){case L3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=n2.TOUCH_DOLLY_PAN;break;case L3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=n2.TOUCH_DOLLY_ROTATE;break;default:this.state=n2.NONE}break;default:this.state=n2.NONE}if(this.state!==n2.NONE)this.dispatchEvent(E0)}function v7($){switch(this._trackPointer($),this.state){case n2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case n2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case n2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case n2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=n2.NONE}}function g7($){if(this.enabled===!1)return;$.preventDefault()}function x7($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function b7($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as R1 from"three";import*as G8 from"three";function Z6($,J,X,M,_){let Y=!1,V=null,Q=0,W=new G8.Box3;for(let I of J.models)if(I.signs)W.expandByPoint(new G8.Vector3(...I.bounds.slice(0,3))),W.expandByPoint(new G8.Vector3(...I.bounds.slice(3)));return function(O){let K=J.signTexture;if(!K||V||Y||Date.now()<Q||!O.intersectsBox(W))return;Y=!0,Q8(X+K.file+"?v="+J.geometryRevision,{priority:"low"}).then((D)=>{D.anisotropy=8;let H=[],U=[],C=[];for(let E of J.models){let A=E.signs;if(!A)continue;for(let z=0;z<A.length;z+=5){for(let R=0;R<3;R++)H.push(E.origin[R]+A[z+R]/64);U.push(A[z+3]/(16*K.size[0]),A[z+4]/(16*K.size[1]))}}for(let E=0;E<H.length/9;E++){let A=(K1)=>H.slice(E*9+K1*3,E*9+K1*3+3),z=(K1)=>U.slice(E*6+K1*2,E*6+K1*2+2),[R,j,L]=[A(0),A(1),A(2)],[t,f,a]=[z(0),z(1),z(2)],V1=[0,1,2].map((K1)=>j[K1]-R[K1]),i=[0,1,2].map((K1)=>L[K1]-R[K1]),p=[f[0]-t[0],f[1]-t[1]],l=[a[0]-t[0],a[1]-t[1]],g=p[0]*l[1]-p[1]*l[0]||0.000000000001,Q1=[0,1,2].map((K1)=>(V1[K1]*l[1]-i[K1]*p[1])/g),G1=[0,1,2].map((K1)=>(i[K1]*p[0]-V1[K1]*l[0])/g),o=[-(Q1[1]*G1[2]-Q1[2]*G1[1]),-(Q1[2]*G1[0]-Q1[0]*G1[2]),-(Q1[0]*G1[1]-Q1[1]*G1[0])],D1=Math.hypot(...o)||1;for(let K1=0;K1<3;K1++)C.push(o[0]/D1,o[1]/D1,o[2]/D1)}let F=new G8.BufferGeometry;F.setAttribute("position",new G8.Float32BufferAttribute(H,3)),F.setAttribute("uv",new G8.Float32BufferAttribute(U,2)),F.setAttribute("facing",new G8.Float32BufferAttribute(C,3));let k=new G8.ShaderMaterial({uniforms:{...M,lettering:{value:D}},side:G8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
        `});V=new G8.Mesh(F,k),i8(V,()=>{$.add(V),_()})},()=>{Y=!1,Q=Date.now()+5000})}}function K6($,J,X,M,_){let Y=null,V=null,Q=null,W,I=[],O=new Map;function K(U){for(let C of U)M(C)}function D(){clearTimeout(W),Q?.terminate(),Q=null,K(I),I=[]}function H(U){if(U!==null&&Date.now()<(O.get(U)||0))U=null;if(U===V)return;if(D(),V=U,Y)K(Y.meshes),Y=null;if(U===null)return;W=setTimeout(()=>{let C=$[U],F=C.parts,k=0;Q=new Worker("orbit-worker.js");let E=()=>{O.set(U,Date.now()+30000),D(),V=null,_()};function A(){let[z,R]=F[k];Q.postMessage({key:U,url:"art/3d/parts/"+C.file+"-"+z+".bin.gz"+J,roofs:!0,groups:[[{index:U,origin:C.origin,offset:0,count:R,retint:C.retint}]]})}Q.onerror=E,Q.onmessage=({data:z})=>{if(z.error){E();return}if(z.batch){let R=X(z.batch);R.visible=!1,I.push(R)}if(z.done&&++k===F.length){Y={index:U,meshes:I},I=[],Q.terminate(),Q=null;for(let R of Y.meshes)R.visible=!0;_()}else if(z.done)A()},A()},180)}return{update:H,showing:(U)=>Y?.index===U,requested:()=>V,meshes:()=>Y?.meshes||[]}}import*as x8 from"three";var X6={},F0=6,Y6=14;function l3(){return 0}function L0($){let J=(X)=>{let M=l3(X)>0;if(M==="FACADES"in $.defines)return;if(M)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(Z8.tier),V8(J)}function f7($,J){let X=X6[J.includes("tsinghua")?"thu":"pku"]||{},M=new Float32Array($.length*F0*4);for(let[Y,V]of $.entries()){let Q=X[V.id];if(!Q)continue;let W=Y*F0*4,I=Q.ent||[],O=I[0]||[0,0,-1,0],K=I[1]||[0,0,-1,0];M.set([V.bounds[1],Q.fh,Q.g,Q.st],W),M.set([Q.wall[0]/255,Q.wall[1]/255,Q.wall[2]/255,Q.sty+16*(Q.flat||0)],W+4),M.set([Q.w[0],Q.w[1],Q.w[2],Q.w[3]],W+8),M.set([Q.frame[0]/255,Q.frame[1]/255,Q.frame[2]/255,Q.px],W+12),M.set([Q.pz,O[0],O[1],O[2]*8+O[3]],W+16);let D=Q.base?(Q.base[0]>>3<<10|Q.base[1]>>3<<5|Q.base[2]>>3)*4+(Q.bs||1):0;M.set([K[0],K[1],K[2]*8+K[3],D],W+20)}let _=new x8.DataTexture(M,F0,$.length,x8.RGBAFormat,x8.FloatType);return _.needsUpdate=!0,_}function Q6($,J){let X={facadeTex:{value:f7($,J)},facadeLevel:{value:l3(Z8.tier)}};return V8((M)=>{X.facadeLevel.value=l3(M)}),X}var H6=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,V6=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${Y6}.)return f;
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
}`;function B6($,J,X){let _=(X6[X.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!_||!_.ent||l3(Z8.tier)===0)return null;let Y=[],V=[],Q=[0.8,0.79,0.76],W=[0.7,0.69,0.66];function I(K,D,H,U,C,F,k){let E=[[K,D,H],[U,D,H],[U,C,H],[K,C,H],[K,D,F],[U,D,F],[U,C,F],[K,C,F]],A=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[z,R,j,L]of A)for(let t of[z,R,j,z,j,L])Y.push(...E[t]),V.push(k[0]*255,k[1]*255,k[2]*255,Y6)}for(let[K,D,H,U]of _.ent){let L=function(t,f,a,V1,i,p,l){let g=[K+k*t+C*a,K+k*f+C*a,K+k*f+C*V1,K+k*t+C*V1],Q1=[D+E*t+F*a,D+E*f+F*a,D+E*f+F*V1,D+E*t+F*V1];I(Math.min(...g),i,Math.min(...Q1),Math.max(...g),p,Math.max(...Q1),l)},C=H===0?1:H===1?-1:0,F=H===3?1:H===4?-1:0,k=F,E=-C,A=$.bounds[1],z=U/2+0.7,R=U>3?2.2:1.6,j=Math.min(_.g-0.25,3.05);if(L(-z,z,-0.4,R,A+j-0.22,A+j,Q),U>3)L(-z+0.15,-z+0.4,R-0.35,R-0.1,A,A+j-0.22,W),L(z-0.4,z-0.15,R-0.35,R-0.1,A,A+j-0.22,W);for(let t=0;t<3;t++)L(-z+0.2-t*0.12,z-0.2+t*0.12,-0.3,0.5+(t+1)*0.32,A-0.02,A+0.38-t*0.12,W)}let O=new x8.BufferGeometry;return O.setAttribute("position",new x8.BufferAttribute(new Float32Array(Y),3)),O.setAttribute("tint",new x8.BufferAttribute(new Uint8Array(V),4,!0)),O.setAttribute("owner",new x8.BufferAttribute(new Uint16Array(Y.length/3).fill(J),1)),O.computeBoundingSphere(),O.computeBoundingBox(),O}import*as b8 from"three";function N6($,J){let X=1/0,M=1/0,_=1/0,Y=-1/0,V=-1/0,Q=-1/0;for(let W=0;W<J.length;W+=3){let I=J[W],O=J[W+1],K=J[W+2];if(I<X)X=I;if(I>Y)Y=I;if(O<M)M=O;if(O>V)V=O;if(K<_)_=K;if(K>Q)Q=K}if(!(X<=Y)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new b8.Box3(new b8.Vector3(X,M,_),new b8.Vector3(Y,V,Q)),$.boundingSphere=new b8.Sphere(new b8.Vector3((X+Y)/2,(M+V)/2,(_+Q)/2),Math.hypot(Y-X,V-M,Q-_)/2)}function W6($){let J=1/0,X=1/0,M=1/0,_=-1/0,Y=-1/0,V=-1/0;for(let Q=0;Q<$.length;Q+=3){let W=$[Q],I=$[Q+1],O=$[Q+2];if(W<J)J=W;if(W>_)_=W;if(I<X)X=I;if(I>Y)Y=I;if(O<M)M=O;if(O>V)V=O}return J<=_?new b8.Box3(new b8.Vector3(J,X,M),new b8.Vector3(_,Y,V)):new b8.Box3}import*as e1 from"three";var y7=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],u7=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],h7=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],p7=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class C0 extends Error{}var v3=null;function m7(){if(v3)return v3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};v3=class{constructor(X){this.real=X,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=v3.prototype;for(let X of h7)if(X in $)J[X]=function(...M){this.ops.push(1,X,M)};for(let X of y7)if(X in $)J[X]=function(...M){if(this.ops.push(1,X,M),this.mirror[X](...M),X==="save")this.stack.push({...this.state});else if(X==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let X of u7)if(X in $)J[X]=function(...M){return this.real[X](...M)};for(let X of p7)if(X in $)Object.defineProperty(J,X,{get(){return X in this.state?this.state[X]:this.real[X]},set(M){this.state[X]=M,this.ops.push(0,X,M)}});for(let X of Object.getOwnPropertyNames($))if(!(X in J)&&typeof Object.getOwnPropertyDescriptor($,X).value==="function")J[X]=()=>{throw new C0(X)};return v3}var o3=null;function M6($,J,X){let M=m7();if(!o3){let Y=document.createElement("canvas");Y.width=Y.height=1,o3=Y.getContext("2d")}o3.setTransform($.getTransform());let _=new M($);_.mirror=o3;try{J(_,...X)}catch(Y){if(Y instanceof C0)return null;throw Y}return _.ops}function U6($,J,X,M){let _=X;while(_<J.length){let Y=Math.min(J.length,_+1536);for(;_<Y;_+=3)if(J[_]===0)$[J[_+1]]=J[_+2];else $[J[_+1]](...J[_+2]);if(performance.now()>=M)break}return _}function G6($,J,X){$.updateMatrixWorld(!0);let M=new Map;$.traverse((Y)=>{if(Y.isMesh&&Y.geometry?.attributes.position)M.set(Y.geometry,(M.get(Y.geometry)||0)+1)});let _=0;return $.traverse((Y)=>{if(!Y.isMesh||Y.isInstancedMesh||!Y.geometry?.attributes.position)return;let V=Y.matrixWorld.elements,Q=Y.geometry.attributes.position;if(Math.abs(V[1])>0.000001||Math.abs(V[9])>0.000001||Math.abs(V[4])>0.000001||Math.abs(V[6])>0.000001||!(V[5]>0))return;let W=Q,I=!1;for(let O=0;O<Q.count;O++){let K=Q.getX(O),D=Q.getY(O),H=Q.getZ(O),U=V[1]*K+V[5]*D+V[9]*H+V[13];if(U>X+0.12)continue;let C=V[0]*K+V[4]*D+V[8]*H+V[12],F=V[2]*K+V[6]*D+V[10]*H+V[14],k=J(C,F);if(!(U-k>0.1))continue;if(!I){if(M.get(Y.geometry)>1)Y.geometry=Y.geometry.clone(),M.set(Y.geometry,1);W=Y.geometry.attributes.position,I=!0}W.setY(O,D+(k-0.05-U)/V[5]),_++}if(I)W.needsUpdate=!0,Y.geometry.computeBoundingBox(),Y.geometry.computeBoundingSphere()}),_}var J3=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-5w99ta4d.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-sjvj8zqr.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-ap8tc0qn.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-0ne22syy.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-r2n32y2y.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-kar7eakf.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-esazc7g1.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-33p516fw.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-sw928b4q.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-nb5yfq1g.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-vcwaqy8n.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-j0ewexv4.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-4xe15d7y.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-xd71c4f7.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-mr6zybkt.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-x67q33s5.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-g4r7aeyq.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-q3nr3aag.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-rsj62e5v.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-21hwgsy9.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-4dbdk2yz.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-wsxj74d8.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-4g5x4d6q.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-4g5x4d6q.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-4g5x4d6q.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-4g5x4d6q.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-1v8ss1sw.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-1v8ss1sw.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-8n7xwh2g.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-742w9a92.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-akrbnr7d.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-zbmrae5k.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-4sa20pen.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-dxnfnex5.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-z8ttb16a.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-nzqdshvn.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-phakz6qr.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-7q55q433.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-w92bs36z.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-2fcw5v5g.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-mfmj52x6.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-vtbmvw89.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-p7qfp3k3.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-p7qfp3k3.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-p7qfp3k3.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-8rax4yzv.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-jvfh7qpv.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-jvfh7qpv.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-jvfh7qpv.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-jvfh7qpv.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-5tf33h6s.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-j6gxftr1.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-yefmrmg2.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-98qnxs6j.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-8n998qgh.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-w45c512e.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-n99tvc71.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-bym5z0kc.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-sdvd2nmx.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-svcmcwbt.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-hgak1dzc.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-hyjkjm2r.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-henzffcr.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-7fsaq6wn.js")},{id:"thu-xuetang-plaza",campus:"thu",replaces:[],at:[1598.1,-917.5],radius:48,base:"way/158112141",load:()=>import("./xuetang-plaza-6mh6rxmw.js")},{id:"thu-music-hall",view:{azimuth:0,front:[1572,-938.5],wall:15.4},campus:"thu",replaces:["way/226671400"],load:()=>import("./xuetang-wing-3pwt4zqf.js").then(($)=>({default:$.MUSIC}))},{id:"thu-history-museum",view:{azimuth:0,front:[1597.2,-960.4]},campus:"thu",replaces:["way/226671389"],load:()=>import("./xuetang-wing-3pwt4zqf.js").then(($)=>({default:$.MUSEUM}))},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-ybsdesfr.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-k3nfm5ck.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-k729rw1k.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-txrn2dy6.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-7fhffj4m.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-r56dysta.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-3s4rfm6n.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-ab953t2h.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-fae5m2mm.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-gtgs8wna.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-5vw6ha2v.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-25vfmevp.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-3z8hx7vd.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-ayk55324.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-ayk55324.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-ayk55324.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-vd2412bx.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-1nztjr9d.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-nf5eqz7h.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-1xskm1jg.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-jk493k3w.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-b42dc99q.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-xe9xdtmf.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-xe9xdtmf.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-b3qsfga3.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-j7f38b05.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-5ypmp74j.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-8bberr6b.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-1m2ds7z8.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-z5r8cq24.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-2nk4ym7h.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-tgmpcv8j.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-kzpp457j.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-hrsvmgrr.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-x7zrema5.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-xf06twwk.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-sqrpz0nm.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-ntsjmazy.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-3n96k9gf.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-p6cabagf.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-8fm8pj8v.js")}],q0=[8000,20000,40000],I6=[[453.4,134.8,7]];function R0($){let J=J3.find((X)=>X.view&&(X.replaces.includes($)||X.place===$||X.clip?.model===$));return J?{tilt:25,...J.view}:null}function D6($={}){let J={...z1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new e1.Vector3(...O6($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new e1.Vector2(0,1)},flood:{value:new e1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new e1.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},X={};if($.fine)X.FINE=1;if($.flat)X.FLAT=1;if($.batch)X.BATCH=1;if($.vine)X.VINE=1;if($.lawn)X.LAWN=1;if($.roofTiles)X.ROOF_TILES=1;return new e1.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??e1.FrontSide,defines:X,vertexShader:`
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
      }`})}var T0=new WeakMap;function _6($){if(T0.has($))return T0.get($);let J=$.image,X=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),M=()=>[1,1,1,1];try{let _=document.createElement("canvas");_.width=_.height=X;let Y=_.getContext("2d",{willReadFrequently:!0});Y.drawImage(J,0,0,X,X);let V=Y.getImageData(0,0,X,X).data,Q=new Float64Array((X+1)*(X+1)*4);for(let O=0;O<X;O++)for(let K=0;K<X;K++)for(let D=0;D<4;D++){let H=((O+1)*(X+1)+K+1)*4+D;Q[H]=V[(O*X+K)*4+D]/255+Q[H-4]+Q[H-(X+1)*4]-Q[H-(X+1)*4-4]}let W=(O,K,D,H,U)=>{let C=(D-O)*(H-K);for(let F=0;F<4;F++)U[F]+=Q[(H*(X+1)+D)*4+F]-Q[(K*(X+1)+D)*4+F]-Q[(H*(X+1)+O)*4+F]+Q[(K*(X+1)+O)*4+F];return C},I=(O,K)=>{if(K-O>=1)return[[0,X]];let D=O-Math.floor(O),H=D+(K-O),U=Math.floor(D*X),C=Math.max(U+1,Math.ceil(H*X));return C<=X?[[U,C]]:[[U,X],[0,C-X]]};M=(O,K,D,H)=>{let U=[0,0,0,0],C=0;if($.flipY){let F=1-H;H=1-K,K=F}for(let[F,k]of I(O,D))for(let[E,A]of I(K,H))C+=W(F,E,k,A,U);return U.map((F)=>F/Math.max(1,C))}}catch{}return T0.set($,M),M}function c7($,J){let X=[],M=[],_=[],Y=[];$.updateMatrixWorld(!0);let V=new e1.Vector3;return $.traverse((Q)=>{if(!Q.isMesh)return;let W=Q.geometry.index?Q.geometry.toNonIndexed():Q.geometry,I=Q.material.uniforms||{},O=W.attributes.position,K=W.attributes.color,D=W.attributes.uv,H=I.hasMap?.value>0.5?I.map.value:null,U=H?_6(H):null,C=I.tintColor?.value||{x:1,y:1,z:1},F=I.glow?.value||0,k=I.flood?.value;for(let E=0;E+2<O.count;E+=3){let A=[1,1,1,1];if(U&&D){let z=[D.getX(E),D.getX(E+1),D.getX(E+2)],R=[D.getY(E),D.getY(E+1),D.getY(E+2)];A=U(Math.min(...z),Math.min(...R),Math.max(...z)+0.0001,Math.max(...R)+0.0001)}for(let z=E;z<E+3;z++){V.fromBufferAttribute(O,z).applyMatrix4(Q.matrixWorld),X.push(V.x,V.y,V.z);let R=K?K.getX(z):1,j=K?K.getY(z):1,L=K?K.getZ(z):1;M.push(R*C.x*A[0],j*C.y*A[1],L*C.z*A[2]);let t=k?.x>0?k.x*Math.exp(-Math.max(0,V.y-k.y)/k.z)*(0.3*R*C.x*A[0]+0.59*j*C.y*A[1]+0.11*L*C.z*A[2])*1.1:0;_.push(F*(1-A[3])+t),Y.push(J)}}}),{pos:X,col:M,glow:_,slots:Y}}function O6($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function d7($,J){let X=[],M=0;for(let K of $){let D=K.geometry;if(D.index)D=D.toNonIndexed();if(K.matrix)D=D.clone().applyMatrix4(K.matrix);if(!D.attributes.normal)D.computeVertexNormals();let H=D.attributes.position.array,U=D.attributes.normal.array,C=D.attributes.uv?.array,F=H.length/3;if(K.uv){let[k,E,A,z]=K.uv,R=new Float32Array(F*2);for(let j=0;j<F;j++){let L=C?Math.min(1,Math.max(0,C[2*j])):0.5,t=C?Math.min(1,Math.max(0,C[2*j+1])):0.5;R[2*j]=k+L*A,R[2*j+1]=E+(1-t)*z}C=R}X.push({part:K,p:H,n:U,uv:C,count:F}),M+=F}let _=new Float32Array(M*3),Y=new Float32Array(M*3),V=new Float32Array(M*3),Q=new Float32Array(M*2),W=0;for(let{part:K,p:D,n:H,uv:U,count:C}of X){if(_.set(D,W*3),Y.set(H.length===D.length?H:H.subarray(0,D.length),W*3),K.colors)V.set(K.colors.length>C*3?K.colors.slice(0,C*3):K.colors,W*3);else{let[F,k,E]=O6(K.color??16777215);for(let A=W*3,z=(W+C)*3;A<z;A+=3)V[A]=F,V[A+1]=k,V[A+2]=E}if(U)Q.set(U.length>C*2?U.subarray(0,C*2):U,W*2);W+=C}let I=new e1.BufferGeometry;I.setAttribute("position",new e1.BufferAttribute(_,3)),I.setAttribute("normal",new e1.BufferAttribute(Y,3)),I.setAttribute("color",new e1.BufferAttribute(V,3)),I.setAttribute("uv",new e1.BufferAttribute(Q,2)),I.computeBoundingSphere(),I.computeBoundingBox();let O=new e1.Mesh(I,J);return O.layers.enable(2),O}function l7($){let J=0;return $.traverse((X)=>{if(X.isMesh){let M=X.geometry;J+=(M.index?M.index.count:M.attributes.position.count)/3}}),J}function m8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let X=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let M of X){for(let _ of Object.keys(M.uniforms||{}))if(_==="map"&&M.uniforms.map.value)M.uniforms.map.value.dispose();M.dispose()}})}function A6($,J,X,M,_=()=>{}){let Y=0,V=120,Q=()=>{if(!Y)Y=setTimeout(()=>{Y=0,_()},V)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let W=new e1.Group;W.name="landmarks",$.add(W);let I=new e1.Frustum,O=new e1.Matrix4,K=[];for(let B of J3){if(!B.load)continue;let P=J.find((H1)=>H1.campus===B.campus);if(!P)continue;let n=B.replaces.map((H1)=>P.models.find((N1)=>N1.id===H1)).filter(Boolean);if(B.replaces.length&&!n.length)continue;let m=B.clip&&P.models.find((H1)=>H1.id===B.clip.model);if(B.clip&&!m)continue;if(m&&!n.length)n.push(m);let u=(H1)=>P.models.find((N1)=>N1.id===H1.base)?.bounds[1]??X(...H1.at),c=new e1.Box3;if(n.length&&!B.at)for(let H1 of n)c.expandByPoint(new e1.Vector3(...H1.bounds.slice(0,3))),c.expandByPoint(new e1.Vector3(...H1.bounds.slice(3)));else{let[H1,N1]=B.at,t1=X(H1,N1),M1=B.radius;c.set(new e1.Vector3(H1-M1,t1-1,N1-M1),new e1.Vector3(H1+M1,t1+M1*1.5,N1+M1))}let W1=n[0],k1=W1?{origin:W1.origin,bounds:W1.bounds,ground:W1.bounds[1],center:{x:(W1.bounds[0]+W1.bounds[3])/2,z:(W1.bounds[2]+W1.bounds[5])/2},size:{x:W1.bounds[3]-W1.bounds[0],y:W1.bounds[4]-W1.bounds[1],z:W1.bounds[5]-W1.bounds[2]}}:{origin:[B.at[0],u(B),B.at[1]],bounds:c.min.toArray().concat(c.max.toArray()),ground:u(B),center:{x:B.at[0],z:B.at[1]},size:{x:B.radius*2,y:B.radius*1.5,z:B.radius*2}};K.push({spec:B,region:P,anchor:k1,box:c,size:c.getSize(new e1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:K.length,baked:null})}let D=Math.max(1,K.length),H=new Uint8Array(D).fill(255),U=new e1.DataTexture(H,D,1,e1.RedFormat,e1.UnsignedByteType);U.needsUpdate=!0;let C=D6({batch:!0,flat:!0,side:e1.DoubleSide,snow:0.8,wet:0.4,hidden:U,hiddenCount:D}),F=new Map,k=!1;function E(B,P){return A(B,P?1:0)}function A(B,P){return R(B,P>=1?255:Math.round(Math.max(0,P)*127))}function z(B,P){return R(B,P<=0?255:P>=1?0:128+Math.round(P*126))}function R(B,P){if(H[B.slot]===P)return!1;return H[B.slot]=P,U.needsUpdate=!0,!0}function j(){for(let B of K)if(B.target==="far"&&B.shown!=="far"&&(B.shown!==null||!B.hidden)&&a(B))g(B,"far")}let L=260,t=new Set,f=0,a=(B)=>{let P=F.get(B.spec.campus);return Boolean(B.baked&&P?.mesh&&!P.dirty&&P.mesh.parent)};function V1(B){let P=t.delete(B);B.fade=null;let n=B.built.get("prev");if(n&&B.shown!=="prev")B.built.delete("prev"),W.remove(n),m8(n),P=!0;for(let[m,u]of B.built){let c=m===B.shown,W1=u.userData.fade?.value;if(u.visible!==c||W1&&(W1.x!==0||W1.y!==1))P=!0;u.visible=c,W1?.set(0,1)}return E(B,B.shown!=="far")||P}function i(B){f=0;for(let P of t){let n=P.fade,m=Math.min(1,_3(n,B,n.duration)/n.duration);if(m>=1){p(P);continue}if(n.voxels){let c=n.voxels!=="near";for(let[W1,k1]of P.built)if(k1.visible=W1===n.to,W1===n.to)k1.userData.fade?.value.set(...c?[0,m]:[1-m,1]);if(n.to!=="far")E(P,!0);else if(c)z(P,m);else A(P,1-m);continue}let u=n.to==="far"?1-m:m;for(let[c,W1]of P.built){let k1=c===n.to?!0:c===n.from?!1:null;if(W1.visible=k1!==null,k1!==null)W1.userData.fade?.value.set(...k1===(n.to!=="far")?[0,u]:[u,1])}if(n.to==="far"||n.from==="far")A(P,u);else E(P,!0)}if(M(),t.size)f=requestAnimationFrame(i)}function p(B){let P=B.fade;if(V1(B),B.clipAfter)B.clipAfter=!1,K2(B);if(P.voxels||P.from!=="far"&&P.from!==null)Q()}function l(B,P){if(B.fade=P,V3()){p(B),M();return}if(t.add(B),!f)f=requestAnimationFrame(i)}function g(B,P){if(B.fade?.to===P)return;if(B.ahead===P)B.ahead=void 0,a1.delete(B);let n=B.fade?B.fade.to:B.shown;if(n===null&&B.hidden&&H[B.slot]===0&&a(B))n="far";let m=B.fade?V1(B):!1,u=P==="far"?a(B):B.built.has(P),c=n!==null&&(n==="far"?a(B):B.built.has(n));if(P==="far"&&!u&&c){if(m)M();return}if(P==="far"&&!u&&n===null&&!B.hidden){if(m)M();return}if(n===null&&u&&Q1(B,P))return;if(B.shown=P,n===P||!u||!c){if(V1(B)||m)M();return}if(l(B,{from:n,to:P,start:performance.now(),duration:L}),P!=="far")Q()}function Q1(B,P){if(B.hidden&&(B.spec.replaces.length||B.spec.clip))return!1;let n=B.region.architecture,m=new Set(B.spec.replaces.map((W1)=>n.level(W1))),u=!B.spec.replaces.length||B.spec.clip?"none":m.size===1?[...m][0]:null;if(!u){if(B.voxelTries=(B.voxelTries||0)+1,B.voxelTries>4)return!1;for(let W1 of B.spec.replaces)if(n.level(W1)==="near")n.yieldTo(W1);return clearTimeout(B.voxelTimer),B.voxelTimer=setTimeout(()=>{if(B.shown===null&&B.target===P&&!B.fade)g(B,P)},L+80),!0}B.voxelTries=0;let c=L;if(B.spec.clip)B.clipAfter=!0;else{for(let W1 of B.spec.replaces)n.replace(W1,!0,c);B.hidden=!0}return B.shown=P,Q(),l(B,{from:null,to:P,start:performance.now(),duration:c,voxels:u}),!0}function G1(){k=!1;for(let[B,P]of F){if(!P.dirty)continue;P.dirty=!1;let n=K.filter((M1)=>M1.spec.campus===B&&M1.baked),m=n.reduce((M1,n1)=>M1+n1.baked.slots.length,0),u=new Float32Array(m*3),c=new Float32Array(m*3),W1=new Float32Array(m),k1=new Float32Array(m),H1=0;for(let M1 of n)u.set(M1.baked.pos,H1*3),c.set(M1.baked.col,H1*3),W1.set(M1.baked.glow,H1),k1.set(M1.baked.slots,H1),H1+=M1.baked.slots.length;let N1=new e1.BufferGeometry;N1.setAttribute("position",new e1.BufferAttribute(u,3)),N1.setAttribute("color",new e1.BufferAttribute(c,3)),N1.setAttribute("glowAmount",new e1.BufferAttribute(W1,1)),N1.setAttribute("slot",new e1.BufferAttribute(k1,1)),N1.setAttribute("normal",new e1.BufferAttribute(new Float32Array(m*3),3)),N1.setAttribute("uv",new e1.BufferAttribute(new Float32Array(m*2),2));let t1=new e1.Box3;for(let M1 of n)t1.union(M1.baked.box);if(N1.boundingBox=t1,N1.boundingSphere=t1.isEmpty()?new e1.Sphere:t1.getBoundingSphere(new e1.Sphere),P.mesh)P.mesh.geometry.dispose(),P.mesh.geometry=N1;else{P.mesh=new e1.Mesh(N1,C),P.mesh.renderOrder=s8,P.mesh.layers.enable(2),P.mesh.userData.batch=B,P.mesh.frustumCulled=!0;let M1=P.mesh;i8(M1,()=>{W.add(M1),j(),Q(),M()})}}j(),Q(),M()}function o(B,P){let n=c7(P,B.slot);return n.box=W6(n.pos),n.textureSize=b2().textureSize,m8(P),n}function D1(B,P){B.baked=P?o(B,P):B.prebaked,B.prebaked=null;let n=F.get(B.spec.campus)||{mesh:null,dirty:!1};if(F.set(B.spec.campus,n),n.dirty=!0,!k)k=!0,setTimeout(G1,120)}function K1(B,P,n=!1){let u=b2().textureSize,c=[];return c.fade={value:new e1.Vector2(0,1)},{THREE:e1,detail:P,budget:q0[P],anchor:B.anchor,ground:X,textureSize:u,paints:c,material:(W1)=>D6({fade:c.fade,ground:B.anchor.ground,planSide:Math.min(B.anchor.size.x,B.anchor.size.z),...B.spec.floodlit?{flood:{strength:B.spec.floodlit,base:B.anchor.ground,reach:B.spec.floodReach}}:{},...W1}),merge:d7,dispose:m8,canvas(W1,k1,H1){let N1=Math.min(1,u/Math.max(W1,k1)),t1=document.createElement("canvas");t1.width=Math.max(1,Math.round(W1*N1)),t1.height=Math.max(1,Math.round(k1*N1));let M1=t1.getContext("2d",{willReadFrequently:!0});M1.scale(N1,N1);for(let R2 of[H1].flat())c.push({c:M1,draw:R2,args:[W1,k1]});let n1=new e1.CanvasTexture(t1);return c.textures=[...c.textures||[],n1],n1.flipY=!1,n1.anisotropy=4,n1.wrapS=n1.wrapT=e1.RepeatWrapping,n1}}}let I1=null;function b(B,P,n=!1){let m=n?"far":P,u=b2().textureSize,c=B.prebuilt.get(m);if(c){if(B.prebuilt.delete(m),c.textureSize===u)return c.object;m8(c.object)}if(I1)return null;try{let W1=K1(B,P,n),k1=B.module.build(W1);if(B.module.footing!==!1)G6(k1,X,B.anchor.ground);k1.userData.fade=W1.paints.fade;let H1=l7(k1);if(H1>q0[P])console.warn("Landmark",B.spec.id,"detail",P,"uses",H1,"triangles (budget",q0[P]+")");let N1=[...W1.paints];if(n)for(let t1 of W1.paints.textures||[])N1.push(()=>_6(t1));if(!N1.length)return k1;return I1={entry:B,key:m,object:k1,steps:N1,textures:W1.paints.textures||[],textureSize:u,bake:n},null}catch(W1){return console.error("Landmark",B.spec.id,W1),B.failed=Date.now()+60000,null}}function B1(B=8){let P=I1,n=performance.now(),m=n+B;try{do{if(P.ops){if(P.at=U6(P.ops.c,P.ops.list,P.at,m),P.at<P.ops.list.length)break;P.ops=null;continue}if(performance.now()>Math.max(n+3,m-5))break;let u=P.steps.shift();if(typeof u==="function"){u();continue}let c=M6(u.c,u.draw,u.args);if(c)P.ops={c:u.c,list:c},P.at=0;else u.draw(u.c,...u.args)}while((P.steps.length||P.ops)&&performance.now()<m)}catch(u){return console.error("Landmark",P.entry.spec.id,u),P.entry.failed=Date.now()+60000,I1=null,m8(P.object),!0}if(P.steps.length||P.ops)return!1;for(let u of P.textures)u.needsUpdate=!0;return I1=null,P.entry.prebuilt.set(P.key,{object:P.object,textureSize:P.textureSize}),!0}let P1=(B)=>B.prebaked?.textureSize===b2().textureSize,x1=(B,P,n)=>{let m=b2().textureSize;if(n)return B.baked?.textureSize===m;return(B.pending.get(P)||B.built.get(P))?.userData.textureSize===m};function b1(B,P,n){let m=n?"far":P;if(B.target=m,B.shown===m&&x1(B,P,n))return;if(n){if(!x1(B,0,!0))if(P1(B))D1(B,null);else{let u=b(B,0,!0);if(!u)return;D1(B,u)}g(B,"far")}else if(!x1(B,P,!1)){let u=b(B,P);if(!u)return;if($2(B,P,u),B.shown===null&&!B.baked)return;if(B.shown===null)g(B,"far")}else if(B.built.has(P))g(B,P);K2(B)}function $2(B,P,n,m=!1){n.userData.textureSize=b2().textureSize,n.name=B.spec.id,n.traverse((u)=>{if(u.isMesh){if(!u.userData.noShadow)u.layers.enable(2);if(u.userData.landmark=B,!u.material.transparent)u.renderOrder=s8}}),B.pending.set(P,n),i8(n,()=>{if(B.pending.get(P)!==n){m8(n);return}B.pending.delete(P);let u=B.built.get(P);if(u&&B.target!==P&&(B.shown===P||B.fade?.from===P||B.fade?.to===P)){m8(n);return}if(u){if(B.fade)V1(B);if(B.shown===P&&B.target===P){let c=B.built.get("prev");if(c)W.remove(c),m8(c);B.built.set("prev",u),B.shown="prev"}else W.remove(u),m8(u)}if(B.built.set(P,n),n.visible=!1,W.add(n),m&&B.target!==P){B.ahead=P,a1.add(B);return}if(B.target===P){if(u&&B.shown===P)B.shown=null;g(B,P),K2(B)}Q(),M()})}function K2(B){if(B.hidden||B.shown===null||B.clipAfter)return;B.hidden=!0;for(let P of B.spec.replaces)B.region.architecture.replace(P,!0);if(B.spec.clip){let P=B.anchor.ground;B.clipBoxes??=B.spec.clip.boxes.map(([n,m,u,c,W1,k1])=>[n,m+P,u,c,W1+P,k1]),B.region.architecture.clip(B.spec.clip.model,B.clipBoxes,!0)}Q()}let j1=new Map,y=0,$1=!1,c1=0,T1=250,H2=new e1.Matrix4,I2=0,V2=()=>$1&&performance.now()-c1<T1,G2=globalThis.requestIdleCallback?(B)=>requestIdleCallback(B,{timeout:250}):(B)=>setTimeout(B,30);function X2(B){if(y=0,I1){let n=!V2()&&B?.timeRemaining?Math.min(40,Math.max(8,B.timeRemaining())):8;if(B1(n)){if(Y2)O2(...Y2)}if(!y&&(I1||j1.size||!B2))y=G2(X2);return}let P=null;for(let[n,m]of j1)if(!P||m.priority>P[1].priority)P=[n,m];if(!P){if(V2()){y=setTimeout(X2,Math.max(40,T1-(performance.now()-c1)));return}if(f1())y=G2(X2);return}if(V2()&&!P[0].prebuilt.has(P[1].far?"far":P[1].detail)&&!x1(P[0],P[1].detail,P[1].far)&&!(P[1].far&&P1(P[0]))){y=setTimeout(X2,Math.max(40,T1-(performance.now()-c1)));return}if(j1.delete(P[0]),b1(P[0],P[1].detail,P[1].far),j1.size||I1||!B2)y=G2(X2)}let a1=new Set,B2=!1,X1=!1,_1=new e1.Ray,s=new e1.Vector3;function f1(){if(B2||!Y2||I1)return!1;let B=b2(),P=B.textureSize,n=B.landmarkAhead??0,m=Math.min(B.landmarkDetail,1),u=Y2[0];_1.origin.setFromMatrixPosition(u.matrixWorld),u.getWorldDirection(_1.direction);let c=K.filter((M1)=>!(Date.now()<M1.failed)&&!M1.loading).map((M1)=>[Math.sqrt(_1.distanceSqToPoint(M1.box.getCenter(s))),M1]),W1=c.sort((M1,n1)=>M1[0]-n1[0]).map((M1)=>M1[1]),k1=c.map(([M1,n1])=>[M1/Math.max(n1.size,1),n1]).sort((M1,n1)=>M1[0]-n1[0]).slice(0,n).map((M1)=>M1[1]);if(a1.size>n){let M1=null,n1=-1;for(let R2 of a1){let O1=R2.ahead;if(k1.includes(R2)||R2.target===O1||R2.shown===O1||R2.fade?.to===O1||R2.fade?.from===O1)continue;let N=_1.distanceSqToPoint(R2.box.getCenter(s));if(N>n1)n1=N,M1=R2}if(M1){let R2=M1.built.get(M1.ahead);if(R2)W.remove(R2),m8(R2),M1.built.delete(M1.ahead);M1.ahead=void 0,a1.delete(M1)}}let H1=W1.find((M1)=>M1.baked?.textureSize!==P&&M1.prebaked?.textureSize!==P),N1=k1.find((M1)=>!M1.built.has(m)&&!M1.pending.has(m));X1=!X1;let t1=N1&&(X1||!H1)?N1:H1;if(t1){if(!t1.module)return t1.loading=!0,t1.spec.load().then((M1)=>{if(t1.module=M1.default,t1.loading=!1,!y)y=G2(X2)}).catch((M1)=>{t1.loading=!1,t1.failed=Date.now()+30000,console.warn("Landmark module",t1.spec.id,M1)}),!0;if(t1===H1){let M1=b(t1,0,!0);if(M1)t1.prebaked=o(t1,M1)}else{let M1=b(t1,m);if(M1)$2(t1,m,M1,!0)}return!0}return B2=!0,!1}function Z2(B,P,n,m){if(x1(B,P,n)||n&&P1(B)){j1.delete(B),b1(B,P,n);return}if(B.shown===null&&B.hidden&&!B.fade){let u=[...B.built.keys()].filter((W1)=>W1!=="prev").sort((W1,k1)=>Math.abs(W1-P)-Math.abs(k1-P)),c=n&&a(B)?"far":u.length?u[0]:a(B)?"far":null;if(c!==null)B.target=c,g(B,c)}if(j1.set(B,{detail:P,far:n,priority:m}),!y)y=G2(X2)}function r1(B){if(B.shown===null)return;B.target=null;let P=t.delete(B);B.fade=null;for(let n of B.built.values())P||=n.visible,n.visible=!1,n.userData.fade?.value.set(0,1);if(B.baked)P=E(B,!1)||P;if(B.shown=null,P)M()}let Y2=null;function O2(B,P,n){if(Y2=[B,P,n],!H2.equals(B.matrixWorld)||B.zoom!==I2)H2.copy(B.matrixWorld),I2=B.zoom,c1=performance.now(),B2=!1;O.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),I.setFromProjectionMatrix(O);let m=b2();for(let u of K){if(!I.intersectsBox(u.box)){j1.delete(u),r1(u);continue}let c=u.size*P.clientHeight/n,W1=u.target??u.shown,k1=W1!==null&&W1!=="far",H1=c<=(k1?138.5:140),N1=Math.min(m.landmarkDetail,c>(W1===2?515:520)?2:c>(k1?138.5:140)?1:0);if(u.module){Z2(u,N1,H1,c);continue}if(u.loading||Date.now()<u.failed)continue;u.loading=!0,u.spec.load().then((t1)=>{if(u.module=t1.default,u.loading=!1,Y2)O2(...Y2)}).catch((t1)=>{u.loading=!1,u.failed=Date.now()+30000,console.warn("Landmark module",u.spec.id,t1)})}if(!y&&!B2)y=G2(X2)}V8(()=>{let B=b2();B2=!1;for(let P of K){for(let[n,m]of P.built)if(n>B.landmarkDetail){if(W.remove(m),m8(m),P.built.delete(n),P.shown===n)P.shown=null}for(let n of P.pending.keys())if(n>B.landmarkDetail)P.pending.delete(n)}if(Y2)O2(...Y2)});let Q2=new WeakMap;return{update:O2,motion(B){if($1=B,!B&&!y&&(j1.size||I1||!B2))y=G2(X2)},bakes(){let B=0,P=new Set,n=[];for(let m of a1){let u=B;m.built.get(m.ahead)?.traverse((c)=>{if(!c.isMesh)return;if(!P.has(c.geometry)){P.add(c.geometry);for(let k1 of Object.values(c.geometry.attributes))B+=k1.array.byteLength;B+=c.geometry.index?.array.byteLength||0}let W1=c.material.uniforms?.map?.value;if(W1?.image&&!P.has(W1))P.add(W1),B+=W1.image.width*W1.image.height*4}),n.push(m.spec.id+":"+((B-u)/1e6).toFixed(1))}return{done:B2,ahead:a1.size,aheadMB:+(B/1e6).toFixed(1),list:n.join(" "),prebaked:K.filter((m)=>m.prebaked).length,baked:K.filter((m)=>m.baked).length,total:K.length,queued:j1.size,painting:Boolean(I1)}},state(){let B=Y2;if(!B)return[];return K.filter((P)=>I.intersectsBox(P.box)).map((P)=>({id:P.spec.id,shown:P.shown,pixels:Math.round(P.size*B[1].clientHeight/B[2]),queued:j1.has(P),built:[...P.built.keys()],painting:I1?.entry===P,hidden:P.hidden,batch:H[P.slot],fade:P.fade&&[P.fade.from,P.fade.to,P.fade.voxels||""].join(">"),levels:P.spec.replaces.map((n)=>P.region.architecture.level?.(n)).join(","),target:P.target,prebaked:Boolean(P.prebaked)}))},top(B){let P=K.find((m)=>m.spec.place===B||m.spec.replaces.includes(B)||m.spec.clip?.model===B),n=P&&[...P.built.values()].find((m)=>m.visible);if(!n)return null;if(!Q2.has(n))Q2.set(n,new e1.Box3().setFromObject(n).max.y);return Q2.get(n)},pick(B){let P=B.intersectObjects(W.children.filter((n)=>n.visible),!0);for(let n of P){let m=n.object.userData.landmark;if(n.object.userData.batch){if(m=K[n.object.geometry.attributes.slot.getX(n.face.a)],!m||H[m.slot])continue}if(!m)continue;let u=m.spec.place||m.spec.replaces[0]||m.spec.clip?.model;if(u)return{id:u,distance:n.distance}}},group:W}}import*as W2 from"three";var E6=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var S0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],q3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],P6=800,n3=s8+0.25,F6=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),S8={...z1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},i3=1.3,L6=Math.log(1.15),j0=`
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
    float cards=treeForce<0.?1.-smoothstep(c,c*${i3},span):treeForce;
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
}`,z0=`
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
}`;async function n7($){let J=await p2("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function i7($,J,X){let M=J.templates[X],Y=M.vertexCount,V=M.vertexOffset*16,Q=new DataView($),W=new Float32Array(Y*3),I=new Int8Array(Y*3),O=new Uint16Array(Y*2),K=new Uint8Array(Y),D=new Uint8Array(Y),H=new Uint8Array(Y);for(let C=0;C<Y;C++){let F=V+C*16;for(let k=0;k<3;k++)W[3*C+k]=Q.getInt16(F+2*k,!0)/64,I[3*C+k]=Q.getInt8(F+6+k);K[C]=Q.getUint8(F+9),O[2*C]=Q.getUint16(F+10,!0),O[2*C+1]=Q.getUint16(F+12,!0),D[C]=Q.getUint8(F+14),H[C]=Q.getUint8(F+15)}let U=new W2.BufferGeometry;return U.setAttribute("position",new W2.BufferAttribute(W,3)),U.setAttribute("normal",new W2.BufferAttribute(I,3,!0)),U.setAttribute("uv",new W2.BufferAttribute(O,2,!0)),U.setAttribute("kind",new W2.BufferAttribute(K,1)),U.setAttribute("drop",new W2.BufferAttribute(D,1)),U.setAttribute("ao",new W2.BufferAttribute(H,1)),U.setIndex(new W2.BufferAttribute(new Uint16Array($,J.vertexBytes+M.indexOffset*2,M.indexCount),1)),U}function s7($){let J=$.attributes.kind.array,X=$.attributes.position.array,M=$.index.array,_=[],Y=[];for(let H=0;H<J.length;H++)if(J[H]===2)Y.push(H);for(let H=0;H<M.length;H+=3)if(J[M[H]]===4)_.push(M[H],M[H+1],M[H+2]);if(Y.length<8)return null;let V=0,Q=0,W=Y[0],I=Y[0];for(let H of Y){if(V+=X[H*3],Q+=X[H*3+2],X[H*3+1]>X[W*3+1])W=H;if(X[H*3+1]<X[I*3+1])I=H}V/=Y.length,Q/=Y.length;let O=[,,,,,,].fill(-1),K=[,,,,,,].fill(-1);for(let H of Y){if(H===W||H===I)continue;let U=X[H*3]-V,C=X[H*3+2]-Q,F=U*U+C*C,k=Math.floor((Math.atan2(C,U)/Math.PI+1)*3)%6;if(F>K[k])K[k]=F,O[k]=H}let D=O.filter((H)=>H>=0);if(D.length<3)return null;for(let H=0;H<D.length;H++){let U=D[H],C=D[(H+1)%D.length];_.push(W,U,C,I,C,U)}return _}function r7($,J,X){let Y=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],V=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],Q=[150,170,230,230,170,150],W=[0.5,0.75,0.5,0.6666666666666666],I=[],O=[],K=[],D=[],H=[],U=[],C=[],F=[];for(let A of $){let z=0,R=Math.abs(Math.sin(A[0][0]*12.9898+A[0][1]*78.233)*43758.5453)%1;for(let j=0;j<A.length;j++){let[L,t]=A[j],[f,a]=A[Math.max(0,j-1)],[V1,i]=A[Math.min(A.length-1,j+1)],p=V1-f,l=i-a,g=Math.hypot(p,l)||1;if(p/=g,l/=g,j)z+=Math.hypot(L-f,t-a);let Q1=l,G1=-p,o=J(L,t),D1=W[0]+(W[1]-W[0])*Math.abs(z/4%2-1),K1=I.length/3;if(Y.forEach(([I1,b],B1)=>{I.push(L+Q1*I1,o+b,t+G1*I1),O.push(Math.round(Q1*V[B1][0]*127),Math.round(V[B1][1]*127),Math.round(G1*V[B1][0]*127)),K.push(Math.round(D1*65535),Math.round((W[2]+(W[3]-W[2])*B1/5)*65535)),D.push(2),H.push(0),U.push(Q[B1]),C.push(6,R,1)}),j)for(let I1=0;I1<5;I1++){let b=K1-6+I1,B1=K1+I1;F.push(b,B1,b+1,b+1,B1,B1+1)}}}let k=new W2.BufferGeometry;k.setAttribute("position",new W2.BufferAttribute(new Float32Array(I),3)),k.setAttribute("normal",new W2.BufferAttribute(new Int8Array(O),3,!0)),k.setAttribute("uv",new W2.BufferAttribute(new Uint16Array(K),2,!0)),k.setAttribute("kind",new W2.BufferAttribute(new Uint8Array(D),1)),k.setAttribute("drop",new W2.BufferAttribute(new Uint8Array(H),1)),k.setAttribute("ao",new W2.BufferAttribute(new Uint8Array(U),1)),k.setAttribute("treeInfo",new W2.BufferAttribute(new Float32Array(C),3)),k.setIndex(new W2.BufferAttribute(new Uint32Array(F),1)),k.computeBoundingSphere();let E=new W2.Mesh(k,X);return E.renderOrder=n3,E.layers.enable(3),E}function k0($,J,X,M,_,Y,V=new Set,Q=[]){let W=new W2.Group;$.add(W);let I=new Set(E6.map(([X1,_1])=>X1+","+_1)),O=(X1)=>I6.some(([_1,s,f1])=>(X1[1]-_1)**2+(X1[2]-s)**2<f1*f1),K=[],D=[];J.forEach((X1,_1)=>{if(!I.has(X1[1]+","+X1[2])&&!O(X1)&&!V.has(X1))K.push(X1),D.push(Number(_[_1])||0)});let H=new Uint8Array(K.length),U=new Uint8Array(K.length),C=new W2.ShaderMaterial({uniforms:S8,vertexShader:j0,fragmentShader:z0,side:W2.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:W2.EqualDepth,depthWrite:!1}),F=new W2.ShaderMaterial({uniforms:S8,vertexShader:j0,fragmentShader:z0,side:W2.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),k=new W2.ShaderMaterial({uniforms:S8,vertexShader:j0,fragmentShader:z0,side:W2.DoubleSide}),E=new W2.Object3D,A=new Map,z=new Map,R=!1,j,L=q3[b2().treeDetail]||q3[2],t=[],f=!1,a=null,V1=0,i=null,p=!1,l=()=>!b2().treeDetail;S8.treeClumps.value=l()?0:1;let g=new Set,Q1=0,G1=0,o=0,D1=0,K1=new Map,I1=new Float32Array(K.length),b=(X1)=>Math.abs(Math.round(X1[1]*7+X1[2]*13))%2,B1=(X1)=>Math.abs(Math.sin(X1[1]*12.9898+X1[2]*78.233)*43758.5453)%1,P1=(X1)=>{let[,_1,s,f1]=X1;return E.position.set(_1,M(_1,s),s),E.rotation.set(0,Math.abs(_1*19+s*37)%6.28,0),E.scale.setScalar(f1),E.updateMatrix(),E.matrix};function x1(X1){let _1=D[X1];return _1===1?5:_1===2?7:_1===3?4:_1===4?2:_1===5?9:0}let b1=v8.then(()=>Promise.all([n7("trees-species.bin.gz"),p2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((X1)=>X1.ok?X1.json():null).catch(()=>null),T8(()=>Q8("art/3d/tree-atlas.webp")),n8()])).then((X1)=>K3(()=>X1)).then(([X1,_1,s,f1])=>{f1.flipY=!1,f1.anisotropy=4,f1.generateMipmaps=!0,f1.minFilter=W2.LinearMipmapLinearFilter,S8.treeAtlas.value=f1,S8.treeBark.value=_1.barkCells.map((m)=>new W2.Vector4(...m));let Z2=new Map;J.forEach((m,u)=>Z2.set(m,u)),K.forEach((m,u)=>{let c=s?.species?.[Z2.get(m)];H[u]=c===void 0?x1(u):parseInt(c,36),U[u]=s?.paint?.[Z2.get(m)]==="1"?16:0;let W1=s?.scale?.[Z2.get(m)];if(W1)K[u]=[m[0],m[1],m[2],W1]});let r1=K.map((m)=>m[3]).sort((m,u)=>m-u),Y2=r1[r1.length>>1]||1;K.forEach((m,u)=>{let c=Math.abs(Math.sin(m[1]*39.3468+m[2]*11.135)*24634.6345)%1;I1[u]=Math.min(1.1,Math.max(0.93,Math.sqrt(m[3]/Y2)))*(0.97+0.15*c)});let O2=new Map,Q2=(m)=>{if(!O2.has(m))O2.set(m,i7(X1,_1,m));return O2.get(m)},B=(m,u)=>{let c=0,W1=0,k1=0,H1=m.map((S1)=>{let L1=Q2(S0[H[S1]]+(u?"-farlow-":"-far-")+b(K[S1]));return c+=L1.attributes.position.count,W1+=L1.index.count,L1.userData.coarse??=s7(L1)||Array.from(L1.index.array),k1+=L1.userData.coarse.length,L1}),N1=new Float32Array(c*3),t1=new Int8Array(c*3),M1=new Uint16Array(c*2),n1=new Uint8Array(c),R2=new Uint8Array(c),O1=new Uint8Array(c),N=new Float32Array(c*3),S=new Uint32Array(W1),v=new Uint32Array(k1),w=new Map,r=0,U1=0,w1=0;m.forEach((S1,L1)=>{let y1=H1[L1],m1=y1.attributes.position.count,C1=P1(K[S1]).elements,F1=y1.attributes.position.array,h1=y1.attributes.normal.array,T2=H[S1],M2=B1(K[S1]);for(let i1=0,E2=3*r;i1<m1;i1++,E2+=3){let _2=F1[3*i1],P2=F1[3*i1+1],J2=F1[3*i1+2];N1[E2]=C1[0]*_2+C1[4]*P2+C1[8]*J2+C1[12],N1[E2+1]=C1[1]*_2+C1[5]*P2+C1[9]*J2+C1[13],N1[E2+2]=C1[2]*_2+C1[6]*P2+C1[10]*J2+C1[14];let i2=h1[3*i1],F2=h1[3*i1+1],m2=h1[3*i1+2],F8=C1[0]*i2+C1[4]*F2+C1[8]*m2,g2=C1[1]*i2+C1[5]*F2+C1[9]*m2,l2=C1[2]*i2+C1[6]*F2+C1[10]*m2,s2=127/(Math.hypot(F8,g2,l2)||1);t1[E2]=Math.round(F8*s2),t1[E2+1]=Math.round(g2*s2),t1[E2+2]=Math.round(l2*s2),N[E2]=T2,N[E2+1]=M2,N[E2+2]=1}M1.set(y1.attributes.uv.array,r*2),n1.set(y1.attributes.kind.array,r),R2.set(y1.attributes.drop.array,r),O1.set(y1.attributes.ao.array,r);for(let i1=0;i1<y1.index.count;i1++)S[U1+i1]=y1.index.array[i1]+r;for(let i1 of y1.userData.coarse)v[w1++]=i1+r;w.set(S1,{start:r,count:m1,template:y1}),r+=m1,U1+=y1.index.count});let Y1=new W2.BufferGeometry;Y1.setAttribute("position",new W2.BufferAttribute(N1,3)),Y1.setAttribute("normal",new W2.BufferAttribute(t1,3,!0)),Y1.setAttribute("uv",new W2.BufferAttribute(M1,2,!0)),Y1.setAttribute("kind",new W2.BufferAttribute(n1,1)),Y1.setAttribute("drop",new W2.BufferAttribute(R2,1)),Y1.setAttribute("ao",new W2.BufferAttribute(O1,1)),Y1.setAttribute("treeInfo",new W2.BufferAttribute(N,3)),Y1.setIndex(new W2.BufferAttribute(S,1));let e=new W2.Mesh(Y1,k);e.renderOrder=n3,e.layers.enable(3),e.userData.full=Y1.index,e.userData.coarse=new W2.BufferAttribute(v,1),Y1.computeBoundingSphere();for(let S1 of w.values())S1.mesh=e;return{mesh:e,refs:w}},P=()=>{let m=new Map;return K.forEach((u,c)=>{let W1=[Math.floor(u[1]/P6),Math.floor(u[2]/P6)].join("/");if(!m.has(W1))m.set(W1,[]);m.get(W1).push(c)}),[...m.values()]},n=(m,u)=>{for(let c of t)W.remove(c),c.geometry.dispose();t=[],A.clear(),f=u,a=null;for(let{mesh:c,refs:W1}of m){if(p)c.geometry.setIndex(c.userData.coarse);W.add(c),t.push(c);for(let[k1,H1]of W1)A.set(k1,H1)}for(let c of j1)$2(c,!1);for(let c of g)if(K1.has(c))H2(c,K1.get(c));else $2(c,!1)};if(i=(m,u=!1)=>{let c=++V1,W1=P();if(!u){n(W1.map((N1)=>B(N1,m)),m);return}let k1=[];a=m;let H1=()=>{if(c!==V1){for(let N1 of k1)N1.mesh.geometry.dispose();return}if(k1.push(B(W1[k1.length],m)),k1.length<W1.length){F6(H1);return}n(k1,m),X()};F6(H1)},i(l()),Q.length)W.add(r7(Q,M,k));for(let m of S0)for(let u of[0,1]){let c=m+"-near-"+u,W1=Q2(c).clone();W1.setAttribute("treeInfo",new W2.InstancedBufferAttribute(new Float32Array(Math.max(3*q3[2].count,L.count)*3),3));let k1=new W2.InstancedMesh(W1,C,Math.max(3*q3[2].count,L.count));k1.renderOrder=n3,k1.layers.enable(3),k1.count=0,k1.frustumCulled=!1;let H1=new W2.InstancedMesh(W1,F,k1.instanceMatrix.count);H1.instanceMatrix=k1.instanceMatrix,H1.renderOrder=n3-0.01,H1.layers.enable(3),H1.count=0,H1.visible=!1,H1.frustumCulled=!1,k1.userData.pre=H1,W.add(H1,k1),z.set(c,k1)}if(R=!0,X(),Y?.(),K2)$1(K2);if(j)I2(...j)}).catch((X1)=>console.warn("Trees",X1));function $2(X1,_1){let{mesh:s,start:f1,count:Z2}=A.get(X1),r1=s.geometry.attributes.kind,Y2=A.get(X1).kinds??=r1.array.slice(f1,f1+Z2);if(_1)r1.array.set(Y2,f1);else r1.array.fill(9,f1,f1+Z2);r1.addUpdateRange(f1,Z2),r1.needsUpdate=!0}let K2=null,j1=new Set,y=(X1)=>{let _1=X1[1]-K2.x,s=X1[2]-K2.z,f1=_1*K2.dx+s*K2.dz;return f1>-(K2.back??K2.r)&&f1<K2.length&&Math.abs(_1*K2.dz-s*K2.dx)<K2.r+3.4*X1[3]};function $1(X1){if(K2=X1,!R)return;for(let _1 of j1)if(!g.has(_1))$2(_1,!0);if(j1=new Set,K2)K.forEach((_1,s)=>{if(y(_1)){if(j1.add(s),!g.has(s))$2(s,!1)}});if(Q1=0,j)I2(...j);X()}let c1=(X1)=>Math.max(1,Math.round(L.span*I1[X1])),T1=1.24;function H2(X1,_1){let{mesh:s,start:f1,count:Z2}=A.get(X1),r1=s.geometry.attributes.treeInfo,Y2=_1?-_1:1;for(let O2=f1;O2<f1+Z2;O2++)r1.array[3*O2+2]=Y2;r1.addUpdateRange(3*f1,3*Z2),r1.needsUpdate=!0}function I2(X1,_1,s=j?.[2]){if(j=[X1.clone(),_1,s],!R)return;let{flat:f1,radius:Z2}=L,r1=s?Math.sin(s.azimuth):0,Y2=s?Math.cos(s.azimuth):0,O2=s?Math.sin(s.pitch):1,Q2=s?Math.cos(s.pitch):0,B=s&&!f1?(O1)=>{let N=O1[1]-X1.x,S=O1[2]-X1.z;return Math.hypot(N*Y2-S*r1,(N*r1+S*Y2)*O2-5.5*O1[3]*Q2)}:(O1)=>Math.hypot(O1[1]-X1.x,O1[2]-X1.z),P=12+0.2*_1,n=_1*(s?.aspect||1)/2,m=_1/2,u=s&&!f1?(O1)=>{let N=O1[1]-X1.x,S=O1[2]-X1.z;return Math.max(0,Math.abs(N*Y2-S*r1)-n,Math.abs((N*r1+S*Y2)*O2-5.5*O1[3]*Q2)-m)}:()=>0,c=L.span*T1*i3,W1=f1?()=>_1<=L.span:(O1)=>_1<c*(g.has(O1)?1.5:1.25),k1=s?.aspect||1,H1=s&&!f1?(O1)=>{let N=O1[1]-X1.x,S=O1[2]-X1.z;return Math.max(Math.abs(N*Y2-S*r1)/k1,Math.abs((N*r1+S*Y2)*O2-5.5*O1[3]*Q2))}:B,N1=K.map((O1,N)=>[f1?B(O1):H1(O1),N,u(O1)]).filter(([O1,N,S])=>!j1.has(N)&&W1(N)&&(!f1||O1<Z2)&&S<(g.has(N)?2*P:P)).sort((O1,N)=>g.has(N[1])-g.has(O1[1])||O1[0]-N[0]),t1=N1.filter((O1)=>O1[2]===0);o=t1.length,N1.length=Math.min(N1.length,3*L.count);let M1=(O1)=>(O1[1]-X1.x)*r1+(O1[2]-X1.z)*Y2;N1.sort(s&&!f1?(O1,N)=>M1(K[N[1]])-M1(K[O1[1]]):(O1,N)=>O1[0]-N[0]);let n1=new Set(N1.map(([,O1])=>O1));if(!f1){let O1=Math.exp(Math.round(Math.log(_1)/L6)*L6),N=S8.treeShadowSpan.value;if(O1!==N){let S=(v)=>[...K1.values()].some((w)=>v>w&&v<w*i3);if(S8.treeShadowSpan.value=O1,S(N)||S(O1))G1++,X()}}if(Math.abs(_1-Q1)<Q1*0.12&&n1.size===g.size&&[...n1].every((O1)=>g.has(O1)))return;for(let O1 of g)if(!n1.has(O1)){if(K1.has(O1))H2(O1,0),K1.delete(O1);$2(O1,!j1.has(O1))}for(let O1 of z.values())O1.count=0,O1.visible=!1;let R2=new Set;for(let[O1,N]of N1){let S=K[N],v=z.get(S0[H[N]]+"-near-"+b(S)),w=v.geometry.attributes.treeInfo;if(v.count>=v.instanceMatrix.count)continue;let r=L.detail;if(f1){if(!g.has(N))$2(N,!1)}else{let U1=c1(N),w1=g.has(N)?K1.get(N):void 0,Y1=Math.max(1,Math.floor(_1/i3)),e=w1??U1;if(w1===void 0&&Y1<U1&&Q1>0)e=Y1,V2.add(N);if(K1.get(N)!==e)H2(N,e),K1.set(N,e);r+=2+e,G2.set(N,[v,v.count])}v.visible=!0,R2.add(N),w.setXYZ(v.count,H[N]+U[N],B1(S),r),w.needsUpdate=!0,v.setMatrixAt(v.count++,P1(S)),v.instanceMatrix.needsUpdate=!0}for(let O1 of g)if(!R2.has(O1)&&n1.has(O1)){if(K1.has(O1))H2(O1,0),K1.delete(O1);$2(O1,!0)}for(let O1 of z.values())O1.userData.pre.count=O1.count,O1.userData.pre.visible=O1.visible;if(D1=t1.filter((O1)=>!R2.has(O1[1])).length,g=R2,Q1=_1,G1++,X(),V2.size&&!a1)a1=setTimeout(B2,X2)}let V2=new Set,G2=new Map,X2=60,a1=0;function B2(){a1=0;let X1=j?.[1];for(let _1 of V2){let s=G2.get(_1);if(!g.has(_1)||!s||!X1){V2.delete(_1);continue}let f1=c1(_1),Z2=K1.get(_1)??f1,r1=Z2>=X1?f1:Math.min(f1,Math.max(Z2+1,Math.round(Z2*1.04)));if(r1>=f1)r1=f1,V2.delete(_1);H2(_1,r1),K1.set(_1,r1);let[Y2,O2]=s,Q2=Y2.geometry.attributes.treeInfo;Q2.setZ(O2,L.detail+2+r1),Q2.needsUpdate=!0}if(V2.size)a1=setTimeout(B2,X2);else G1++;X()}if(V8((X1,_1)=>{L=q3[_1.treeDetail]||q3[2],Q1=0,S8.treeClumps.value=_1.treeDetail>0?1:0;let s=!_1.treeDetail;if(i){if(s===f)V1++,a=null;else if(s!==a)i(s,!0)}if(j)I2(...j)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:S8,stats:()=>({kept:K.length,shown:g.size,wanted:o,hullIn:D1,rising:V2.size,fading:K1.size,shadowSpan:S8.treeShadowSpan.value,c:[...K1.values()].sort((X1,_1)=>X1-_1)})};return{group:W,update:I2,get version(){return G1},loaded:b1.then(()=>{},()=>{}),coarse(X1){if(X1===p)return;p=X1;for(let _1 of t)_1.geometry.setIndex(X1?_1.userData.coarse:_1.userData.full)},cut(X1){if(X1!==K2&&(X1||K2))$1(X1)},season(X1,_1){if(_1!==void 0)S8.treeDay.value=_1},renderShadow(X1,_1,s){if(!R)return;let f1=s.layers.mask,Z2=_1.background,r1=X1.autoClear;S8.treeDepth.value=1,s.layers.set(3),_1.background=null,X1.autoClear=!1,X1.render(_1,s),S8.treeDepth.value=0,s.layers.mask=f1,_1.background=Z2,X1.autoClear=r1}}}var C6=()=>Z8.tier!=="low",a7="2",s3=new Map;function t7($,J){if(!s3.has($))s3.set($,p2($+"facade-layout.json"+q6(J),{tries:3}).catch((X)=>{throw s3.delete($),X}));return s3.get($)}var q6=($)=>($?$+"&":"?")+"atlas="+a7;async function w0($,J,X,M){let _=["colour"+X,"mask"+X,...$.includes("tsinghua")?[]:["sky"]],[Y,...V]=await Promise.all([t7($,J),..._.map((Q)=>T8(()=>Q8($+"facade-"+Q+".webp"+q6(J),{priority:M}),{tries:3}))]);for(let Q of V)Q.anisotropy=4;return{textures:V,layout:Y}}var T6="orbit-worker.js?v=overview11";async function v0($,J){let X=globalThis.campusWorkers?.pop()||null;if(!X&&typeof Worker==="function")X=new Worker(T6),X.onerror=(K)=>{K.preventDefault?.(),X.failed=!0};let M=await J,_=M.geometryRevision?"?v="+encodeURIComponent(M.geometryRevision):"",Y=$+"campus.bin.gz"+_,V=()=>p2(Y,{read:"blob",options:{cache:"reload"},tries:3}),Q=O3($+"campus-first.bin.gz"),W=p2(Q||Y,{read:"blob",fetcher:M8}).then((K)=>({blob:K}),(K)=>({error:K}));return{catalog:M,geometry:W,appearance:()=>w0($,_,"-preview").then((K)=>({atlas:K,full:!1}),()=>w0($,_,"").then((K)=>({atlas:K,full:!0}))).catch((K)=>{return console.warn("Building appearance",$,K),null}),revision:_,reload:V,full:Q?()=>p2(Y,{read:"blob",tries:3}):null,worker:X}}function e7($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function g0($,J,X,M,_,Y,V,Q,W=()=>""){let{catalog:I,revision:O}=J,K=I.models,D=Z6($,I,V,Y,X),H=new Uint8Array(K.length),U=new R1.DataTexture(H,K.length,1,R1.RedFormat,R1.UnsignedByteType);U.needsUpdate=!0;let C=new R1.TextureLoader,F=()=>Z8.tier==="low"?1:4,k=C.load("art/3d/materials-preview.webp",X);k.anisotropy=F();let E=new R1.DataTexture(Uint8Array.from(K.flatMap((G)=>[G0[G.id]||0,Math.round(255*e7(W(G.id))),Math.round(255*(G.wallLum??0.5)),255])),K.length,1,R1.RGBAFormat);E.needsUpdate=!0;let A=(G)=>K.flatMap((q)=>q[G]?[...q[G].map((x)=>Math.min(255,Math.round(x*128))),255]:[0,0,0,0]),z=K.flatMap((G)=>G.roofSw!==void 0?[G.roofSw,0,0,255]:[0,0,0,0]),R=new R1.DataTexture(Uint8Array.from([...A("tone"),...A("roofTone"),...z]),K.length,3,R1.RGBAFormat);R.needsUpdate=!0;let j=!1,L=!1,t=K.some((G)=>G0[G.id]),f={...Y,...p5,...Q6(K,V),finishes:{value:E},tones:{value:R},masonry:{value:k},masonryReady:{value:0},palette:{value:k},paletteNormal:{value:k},paletteDetail:{value:0},visibility:{value:U},count:{value:K.length},clipLo:{value:Array.from({length:8},()=>new R1.Vector3)},clipHi:{value:Array.from({length:8},()=>new R1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},a=new Float32Array(K.length*8),V1=new Set(J3.flatMap((G)=>G.replaces||[]));for(let[G,q]of K.entries())a.set(q.bounds.slice(0,3),G*8),a[G*8+3]=V1.has(q.id)?1:0,a.set(q.bounds.slice(3).map((x,h)=>Math.max(0.01,x-q.bounds[h])),G*8+4);let i=new R1.DataTexture(a,2,K.length,R1.RGBAFormat,R1.FloatType);i.needsUpdate=!0,Object.assign(f,{boxTexture:{value:i},facadeCrisp:{value:C6()},faceColour:{value:k},faceMask:{value:k},faceSky:{value:k},faceColourPrev:{value:k},faceMaskPrev:{value:k},faceSwap:{value:1},faceSkyWeight:{value:new R1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:k},faceGutter:{value:2},faceAtlas:{value:new R1.Vector2(1,1)}});let p=new Map;V8(()=>{f.facadeCrisp.value=C6(),p.clear(),k.anisotropy=F(),k.needsUpdate=!0,X()});function l(G,q,x){if(Date.now()<(p.get(G)||0))return;p.set(G,1/0),Q8(q,{priority:"low",flipY:!0}).then((h)=>{if(H1){h.dispose();return}h.anisotropy=F(),x(h),X()},()=>p.set(G,Date.now()+30000))}let g=!1,Q1=0;function G1(G){if(G.value>0)return;let q=performance.now();G.value=0.001;let x=(h)=>{if(H1)return;let A1=Math.min(1,Math.max(0,(h-q)/450));if(G.value=Math.max(0.001,1-(1-A1)*(1-A1)*(1-A1)),X(),A1<1)requestAnimationFrame(x)};requestAnimationFrame(x)}function o({textures:[G,q,x],layout:h}){if(f.faceReady.value){if(f.faceColourPrev.value!==k)f.faceColourPrev.value.dispose(),f.faceMaskPrev.value.dispose();if(f.faceColourPrev.value=f.faceColour.value,f.faceMaskPrev.value=f.faceMask.value,f.faceSky.value!==k)f.faceSky.value.dispose();let A1=performance.now(),v1=[f.faceColour.value,f.faceMask.value];f.faceSwap.value=0;let u1=(A2)=>{if(H1)return;let s1=Math.min(1,Math.max(0,(A2-A1)/450));if(f.faceSwap.value=1-(1-s1)*(1-s1)*(1-s1),X(),s1<1)return requestAnimationFrame(u1);if(f.faceColourPrev.value===v1[0]){for(let U2 of v1)U2.dispose();f.faceColourPrev.value=f.faceMaskPrev.value=k}};requestAnimationFrame(u1)}if(f.faceRects.value===k){let A1=new Map(h.ids.map((A2,s1)=>[A2,s1])),v1=new Float32Array(K.length*20);for(let[A2,s1]of K.entries()){let U2=A1.get(s1.id);if(U2!==void 0)v1.set(h.rects.slice(U2*20,U2*20+20),A2*20)}let u1=new R1.DataTexture(v1,5,K.length,R1.RGBAFormat,R1.FloatType);u1.needsUpdate=!0,f.faceRects.value=u1,f.faceAtlas.value.set(...h.size),f.faceGutter.value=h.gutter}f.faceColour.value=G,f.faceMask.value=q,f.faceSky.value=x||k,G1(f.faceReady)}function D1(G,q=!1){let x=G?V.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(q)x.SOLID=1;return new R1.ShaderMaterial({side:R1.DoubleSide,uniforms:f,defines:x,vertexShader:`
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
        ${H6}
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
        ${m5}
        #ifdef FACADES
        ${V6}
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
          // wall luminance), the face's sun angle and the span (ramping in from 40 m), never on
          // which model draws it, so the near/far swap shows no jump. Sunlit and dark walls keep
          // their windows as they were.
          if(abs(n.y)<.5 && glass>0.){
            float paneDim=.5*smoothstep(.38,.55,wallLum)*(1.-smoothstep(-.05,.3,dot(n,envSun)))*smoothstep(40.,220.,envSpan)*(1.-envDark);
            outColor*=1.-paneDim*glass;
          }
          // Night windows: rooms lit on a hash at the building's evening occupancy (dorms bright,
          // offices sparse). Farther out a pane is under a pixel and the atlas mask averages to
          // little or nothing, so walls take the mean pane share above the ground floor and the
          // occupancy, a touch brighter: the warm speckle of a campus at night from the air.
          // Calm in the overview (2026-12-18): the walls' mean window light there was .34 of the wall
          // × 2.2, which lit whole campuses as tan slabs brighter than their roofs and hid the
          // building forms; it is .30 × 1.35 now (≈ 54 % of it), a warm tint on a wall that stays a wall.
          float distant=smoothstep(180.,850.,envSpan);
          float paneShare=max(glass,distant*.30*smoothstep(1.,3.,aboveBase));
          if(envPhysical>.5 && envDark>.0 && paneShare>.001 && abs(n.y)<.4){
            vec2 room=floor(vec2(dot(world.xz,vec2(.73,.68))/3.5,world.y/3.2));
            float occupied=step(1.-occupancy,fract(sin(dot(room,vec2(17.13,87.31)))*17319.7));
            float warmth=fract(sin(dot(room,vec2(4.31,29.73)))*1457.);
            vec3 windowLight=mix(vec3(.63,.39,.19),vec3(.52,.46,.33),warmth);
            // Rooms stay a speckle while one spans ≥ 3 px (well into the overview), then blur to the mean.
            float blur=1.-smoothstep(1.5,3.,3.2/max(footprint,1e-3));
            outColor+=paneShare*envDark*mix(occupied,occupancy,blur)*(1.+.35*distant)*windowLight;
          }
          if(fadeCut || clipCut)discard;
          gl_FragColor=vec4(outColor,frameAlpha(world.y));
        }`})}let K1=D1(!0),I1=D1(!1),b=D1(!0,!0),B1=D1(!1,!0);L0(I1),L0(B1);let P1=!1,x1=!1,b1=null;function $2(){if(x1||H1)return;x1=!0;let G=new R1.BufferGeometry;G.setAttribute("position",new R1.Float32BufferAttribute(new Float32Array(9),3)),G.setAttribute("tint",new R1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),G.setAttribute("owner",new R1.Float32BufferAttribute(new Float32Array(3),1)),G.setAttribute("roofNormal",new R1.Int8BufferAttribute(new Int8Array(12),4,!0));let q=new R1.Group;q.add(new R1.Mesh(G,B1),new R1.Mesh(G,b));for(let x of q.children)x.frustumCulled=!1;i8(q,()=>{if(G.dispose(),H1)return;P1=!0,j1(),X()})}let K2=()=>new Set(n1.map((G)=>G.owner));function j1(){if(!P1)return;let G=K2(),q=new Set;for(let v1 of C1.keys())q.add(v1);let x=(v1,u1)=>{let A2=!q.has(v1)&&H[v1]===255,s1=A2&&!G.has(v1)?B1:A2?c1(v1,u1):I1;if(!Array.isArray(s1)&&u1.geometry.groups.length)u1.geometry.clearGroups(),u1.geometry.userData.splitKey=null;if(u1.material!==s1){u1.material=s1;let U2=Array.isArray(s1)?I1:s1;for(let j2 of u1.children)if(j2.material===I1||j2.material===B1)j2.material=U2}};for(let[v1,u1]of a1)x(v1,u1);let h=i1?.requested();if(h!=null&&i1.showing(h))for(let v1 of i1.meshes())x(h,v1);let A1=(v1)=>q.has(v1)||G.has(v1);if(b1)for(let[v1,u1]of X2.entries())$1(u1,b1[v1],A1);if(N)$1(N,null,A1,q.size+G.size)}let y=[b,K1];function $1(G,q,x,h){let A1=G.geometry,v1=b,u1=null,A2=q?q.some(x):h>0;if(A2&&!r.size)v1=K1;else if(A2){v1=y,u1=[];let s1=(U2,j2)=>{let C2=r.get(U2);if(!C2||!C2[1])return;let S2=u1.at(-1);if(S2&&S2[2]===j2&&S2[0]+S2[1]===C2[0])S2[1]+=C2[1];else u1.push([C2[0],C2[1],j2])};if(q)for(let U2 of q)s1(U2,x(U2)?1:0);else for(let U2 of r.keys())s1(U2,x(U2)?1:0)}if(!u1&&!A1.groups.length){G.material=v1;return}if(A1.clearGroups(),u1)for(let[s1,U2,j2]of u1)A1.addGroup(s1,U2,j2);G.material=v1}function c1(G,q){let x=n1.slice(0,8).filter((u1)=>u1.owner===G).map((u1)=>u1.box),h=x.map((u1)=>u1.join(",")).join(";"),A1=q.geometry,v1=q.userData.split;if(v1?.key!==h){let u1=A1.getAttribute("position").array,A2=A1.index?.array,s1=A2?A2.length:A1.getAttribute("position").count,j2=[],C2=-1,S2=0,o2=(r2)=>{if(C2>=0&&C2<2&&r2>S2)j2.push([S2,r2-S2,C2])};for(let r2=0;r2<s1/3;r2++){let A8=A2?A2[r2*3]*3:r2*9,B8=A2?A2[r2*3+1]*3:r2*9+3,j8=A2?A2[r2*3+2]*3:r2*9+6,E8=!0,h2=!1;for(let w2 of x){let L8=!1,u8=!0;for(let t2=0;t2<3;t2++){let e2=u1[A8+t2],d8=u1[B8+t2],Q3=u1[j8+t2];if(e2<w2[t2]-0.01&&d8<w2[t2]-0.01&&Q3<w2[t2]-0.01||e2>w2[t2+3]+0.01&&d8>w2[t2+3]+0.01&&Q3>w2[t2+3]+0.01)L8=!0;if(!(Math.min(e2,d8,Q3)>w2[t2]+0.01&&Math.max(e2,d8,Q3)<w2[t2+3]-0.01))u8=!1}if(u8){h2=!0;break}if(!L8)E8=!1}let d1=h2?C2===1?1:2:E8?0:1;if(d1!==C2)o2(r2*3),C2=d1,S2=r2*3}o2(s1);let D8=[];for(let r2 of j2){let A8=r2[2]===0&&r2[1]<3000?[r2[0],r2[1],1]:r2,B8=D8.at(-1);if(B8&&B8[2]===A8[2]&&A8[0]-B8[0]-B8[1]<=(A8[2]===1?3000:0))B8[1]=A8[0]+A8[1]-B8[0];else D8.push([...A8])}v1=q.userData.split={key:h,groups:D8,materials:v1?.materials||[B1,I1]}}if(A1.userData.splitKey!==h||!A1.groups.length){A1.clearGroups();for(let[u1,A2,s1]of v1.groups)A1.addGroup(u1,A2,s1);A1.userData.splitKey=h}return v1.materials}let T1=new R1.BufferGeometry;T1.setAttribute("position",new R1.Float32BufferAttribute(new Float32Array(9),3)),T1.setAttribute("tint",new R1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),T1.setAttribute("owner",new R1.Float32BufferAttribute(new Float32Array(3),1));let H2=new R1.Mesh(T1,K1);H2.frustumCulled=!1,$.add(H2);let I2,V2=null,G2=0,X2=[],a1=new Map,B2=new Map,X1=new R1.Vector3,_1=new R1.Matrix4,s=new R1.Frustum,f1=new R1.Frustum,Z2=new R1.Frustum,r1=new R1.Matrix4,Y2=new R1.Vector3,O2=new R1.Vector2,Q2=K.map((G)=>new R1.Box3(new R1.Vector3(...G.bounds.slice(0,3)),new R1.Vector3(...G.bounds.slice(3)))),B=Q2.map((G)=>G.getSize(new R1.Vector3).length()),P=new Map,n=3,m=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),u=new Set,c=[],W1=[],k1=new Set,H1=!1,N1=!1,t1=new Float64Array(K.length),M1=new Set,n1=[],R2=new Set;for(let G=0;G<K.length;G++){let q=K[G],x=Math.floor(q.origin[0]/180)+","+Math.floor(q.origin[2]/180);if(!B2.has(x))B2.set(x,[]);B2.get(x).push({index:G,origin:q.origin,count:q.count,offset:q.offset,retint:q.retint,bounds:q.bounds})}function O1(G,q){let x=new R1.BufferGeometry;if(x.setAttribute("position",new R1.BufferAttribute(G.position,3)),x.setAttribute("tint",new R1.BufferAttribute(G.tint,4,!0)),x.setAttribute("owner",new R1.BufferAttribute(G.owner,1)),G.roof)x.setAttribute("roofNormal",new R1.BufferAttribute(G.roof,4,!0));if(G.index)x.setIndex(new R1.BufferAttribute(G.index,1));if(G.box&&G.box[0]<=G.box[3]){let A1=G.box;x.boundingBox=new R1.Box3(new R1.Vector3(A1[0],A1[1],A1[2]),new R1.Vector3(A1[3],A1[4],A1[5])),x.boundingSphere=x.boundingBox.getBoundingSphere(new R1.Sphere)}else N6(x,G.position);let h=new R1.Mesh(x,q);if(h.renderOrder=s8,q===K1)h.layers.enable(2),$.add(h);else i8(h,()=>{if(!h.userData.gone)$.add(h),X()});return h}let N=null,S=!1;function v(G,q,x){let h=new R1.BufferGeometry;h.setAttribute("position",new R1.BufferAttribute(G.position,3)),h.setAttribute("tint",new R1.BufferAttribute(G.tint,4,!0)),h.setAttribute("owner",new R1.BufferAttribute(G.owner,1));let A1=G.position;for(let[u1,[A2,s1]]of q.entries()){let U2=new R1.BufferGeometry;for(let S2 of["position","tint","owner"])U2.setAttribute(S2,h.getAttribute(S2));U2.setDrawRange(A2,s1);let j2=U2.boundingBox=new R1.Box3;if(x&&s1)j2.min.fromArray(x,u1*6),j2.max.fromArray(x,u1*6+3);else for(let S2=A2;S2<A2+s1;S2++)j2.expandByPoint(X1.set(A1[S2*3],A1[S2*3+1],A1[S2*3+2]));U2.boundingSphere=j2.getBoundingSphere(new R1.Sphere);let C2=new R1.Mesh(U2,K1);C2.renderOrder=s8,C2.layers.enable(2),$.add(C2),X2.push(C2)}let v1=[...B2.values()];if(v1.length===q.length)b1=v1.map((u1)=>u1.map((A2)=>A2.index));if(x){h.boundingBox=new R1.Box3;for(let u1 of X2)h.boundingBox.union(u1.geometry.boundingBox);h.boundingSphere=h.boundingBox.getBoundingSphere(new R1.Sphere)}else h.computeBoundingBox(),h.computeBoundingSphere();N=new R1.Mesh(h,K1),N.renderOrder=s8,N.visible=!1,$.add(N);for(let u1 of M1)Y1(u1,!0);for(let u1 of new Set(n1.map((A2)=>A2.owner)))S1(u1)}let w=new Map,r=new Map;function U1(G=(q)=>K[q].count){r.clear();let q=0;for(let x of B2.values())for(let h of x){let A1=G(h.index);r.set(h.index,[q,A1*3]),q+=A1*3}}U1();function w1(G,q){let[x,h]=r.get(q);G.addUpdateRange(x*3,h*3),G.needsUpdate=!0}function Y1(G,q){if(!N)return;let x=N.geometry.getAttribute("position"),h=x.array,[A1,v1]=r.get(G);if(q&&!w.has(G)){if(!v1)return;w.set(G,h.slice(A1*3,(A1+v1)*3));for(let u1=A1+1;u1<A1+v1;u1++)h.copyWithin(u1*3,A1*3,A1*3+3);w1(x,G)}else if(!q&&w.has(G))h.set(w.get(G),A1*3),w.delete(G),w1(x,G)}let e=new Map;function S1(G){if(!N)return;let q=N.geometry.getAttribute("position"),x=q.array,h=e.get(G);if(h)h.idx.forEach((s1,U2)=>x.set(h.keep.subarray(U2*3,U2*3+3),s1*3)),e.delete(G);let A1=n1.filter((s1)=>s1.owner===G).map((s1)=>s1.box),v1=[],[u1,A2]=r.get(G);if(A1.length)for(let s1=u1;s1<u1+A2;s1+=3){let U2=(x[s1*3]+x[s1*3+3]+x[s1*3+6])/3,j2=(x[s1*3+1]+x[s1*3+4]+x[s1*3+7])/3,C2=(x[s1*3+2]+x[s1*3+5]+x[s1*3+8])/3;if(A1.some((S2)=>U2>S2[0]&&U2<S2[3]&&j2>S2[1]&&j2<S2[4]&&C2>S2[2]&&C2<S2[5]))v1.push(s1,s1+1,s1+2)}if(v1.length){let s1=new Float32Array(v1.length*3);v1.forEach((U2,j2)=>s1.set(x.subarray(U2*3,U2*3+3),j2*3));for(let U2=0;U2<v1.length;U2+=3){let j2=v1[U2]*3;for(let C2 of[v1[U2+1],v1[U2+2]])x.set(x.subarray(j2,j2+3),C2*3)}e.set(G,{idx:v1,keep:s1})}w1(q,G)}let L1=new Set,y1=0,m1=null,C1=new Map,F1=[];function h1(G){y1=0,F1.length=0,$.updateMatrixWorld();for(let[q,x]of C1){F1.push(Q2[q].clone().applyMatrix4($.matrixWorld));let h=Math.min(1,_3(x,G,x.duration||200)/(x.duration||200));if(H[q]=Math.round(x.from+(x.to-x.from)*h),h===1){if(C1.delete(q),!x.to&&a1.has(q))a1.get(q).visible=!1;x.done?.()}}if(U.needsUpdate=!0,j1(),X.damage)X.damage(F1);else X();if(C1.size)y1=requestAnimationFrame(h1)}function T2(G,q,x=0){if(M1.has(G))return;let h=q?255:0;if(C1.get(G)?.to===h||!C1.has(G)&&H[G]===h)return;if(x&&!h){if(C1.delete(G),H[G]=0,U.needsUpdate=!0,j1(),x>1)X();return}if(C1.set(G,{from:H[G],to:h,start:performance.now(),duration:200}),j1(),!y1)y1=requestAnimationFrame(h1)}function M2(){j1();for(let G of L1){let q=a1.get(G);if(q)q.visible=!i1.showing(G);let x=q||i1.showing(G)?255:0;T2(G,x!==0)}X()}let i1=K6(K,O,(G)=>O1(G,I1),(G)=>{G.userData.gone=!0,$.remove(G),G.geometry.dispose()},M2);function E2(G){let q=a1.get(G);if(!q)return;q.userData.gone=!0,$.remove(q),q.geometry.dispose();for(let x of q.children)x.geometry.dispose();a1.delete(G),H[G]=0,U.needsUpdate=!0}let _2=(G)=>b2().midModels&&K[G].mid||0,P2=(G)=>_2(G)||K[G].detail;function J2(){if(!Q()||!N1||H1)return;while(u.size<n){let G=(h)=>!a1.has(h)&&!k1.has(h)&&!u.has(h),q=c.find(G)??W1.find(G);if(q===void 0)return;u.add(q);let x=K[q];I2.postMessage({key:q,url:V+"models/"+x.file+(_2(q)?".mid.bin.gz?v="+I.midRevision:".bin.gz"+O),roofs:!0,glazing:!0,groups:[[{index:q,origin:x.origin,offset:0,count:P2(q),retint:x.retint}]]})}}function i2(G){if(H1||N1)return;if(++G2>=3){console.error(V+"campus.bin.gz",G),_();return}J.full=null,console.warn("Retrying overview",V,G),setTimeout(()=>{if(H1)return;J.reload().then((q)=>{V2={...V2,compressed:q},I2.postMessage(V2)},(q)=>{console.error(V+"campus.bin.gz",q),_()})},r3(G2))}function F2(){if(J.worker?.failed)J.worker.terminate();I2=J.worker&&!J.worker.failed?J.worker:new Worker(T6),J.worker=null,I2.onmessage=F8,I2.onerror=(G)=>{if(G.preventDefault?.(),I2.terminate(),H1)return;if(++m2>=3){console.error("Geometry worker",V,G.message),_();return}setTimeout(()=>{if(H1)return;if(F2(),u.clear(),!N1&&V2)I2.postMessage(V2);else J2();if(g2&&!l2)B3.then(c2)},r3(m2))}}let m2=0;function F8({data:G}){if(H1)return;if(G.error){if(G.key==="base"){i2(G.error);return}if(G.key==="full"){a8(G.error);return}let q=G.key,x=(P.get(q)||0)+1;if(P.set(q,x),k1.add(q),u.delete(q),x<3)setTimeout(()=>{k1.delete(q),J2()},x*1200);J2();return}if(G.batch){if(G.key==="base")$.remove(H2),T1.dispose();if(G.key==="full"){f8(G);return}if(G.key==="base"&&G.counts)U1((q)=>G.counts[q]);if(G.key==="base"&&G.ranges)v(G.batch,G.ranges,G.boxes);else if(G.key==="base"){let q=O1(G.batch,K1);X2.push(q)}else if(c.includes(G.key)||W1.includes(G.key)){let q=c.includes(G.key),x=O1(G.batch,I1);if(a1.set(G.key,x),x.visible=q&&!i1.showing(G.key),q)T2(G.key,!0);let h=B6(K[G.key],G.key,V);if(h){let A1=new R1.Mesh(h,I1);A1.renderOrder=s8,x.add(A1)}j1()}X()}if(G.done){if(G.key==="full")return;if(G.key==="base"){if(!N1)N1=!0,M(),$2();if(J.full&&!g2)g2=!0,B3.then(c2)}else u.delete(G.key);J2()}}let g2=!1,l2=!1,s2=0;function c2(){if(H1)return;J.full().then((G)=>{if(!H1)I2.postMessage({key:"full",compressed:G,groups:[...B2.values()],merged:!0})},a8)}function a8(G){if(H1)return;if(++s2<3)setTimeout(c2,r3(s2));else console.warn("Full overview",V,G?.message||G)}function f8({batch:G,ranges:q,boxes:x}){if(H1||!G||l2)return;l2=!0;for(let h of X2)$.remove(h),h.geometry.dispose();if(X2.length=0,N)$.remove(N),N.geometry.dispose(),N=null;w.clear(),e.clear(),U1(),v(G,q,x),N.visible=S;for(let h of X2)h.visible=!S;j1(),X()}F2(),J.geometry.then(({blob:G,error:q})=>{if(q){console.error("Overview geometry",V,q),_();return}V2={key:"base",compressed:G,groups:[...B2.values()],merged:!0},I2.postMessage(V2)});let y8=Q2.reduce((G,q)=>G.union(q),new R1.Box3),c8=null;function t8(){return c8??=J.appearance().then((G)=>{if(!G||H1)return;if(g){for(let q of G.atlas.textures)q.dispose();return}o(G.atlas),g=G.full,X()}),c8}J.geometry=null;let O8=!1;function J1(){if(O8||!m1||H1)return;O8=!0,queueMicrotask(()=>{if(O8=!1,!H1)E1.update(...m1)})}let E1={inView(G){return G.updateMatrixWorld(),s.setFromProjectionMatrix(_1.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse)),s.intersectsBox(y8)},requestAppearance:t8,surfaces(){return N?{position:N.geometry.getAttribute("position").array,owner:N.geometry.getAttribute("owner").array,models:K}:null},setWide(G){if(S=G,!N||N.visible===G)return;N.visible=G;for(let q of X2)q.visible=!G},shadowPass(G){if(!N)return;if(S){if(G)N.layers.enable(2);else N.layers.disable(2);return}N.visible=G;for(let q of X2)q.visible=!G;if(G)N.layers.enable(2);else N.layers.disable(2)},update(G,q,x,h){if(m1=[G,q,x,h],_1.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),s.setFromProjectionMatrix(_1),!c8&&s.intersectsBox(y8))y3.then(t8);let A1=x/Math.max(1,q.clientHeight);if(N1&&A1<1.5)D(s);if(X1.copy(Y2).project(G),Y2.copy(G.position),Math.hypot(X1.x,X1.y)<2)O2.set(-X1.x,-X1.y);else O2.set(0,0);if(O2.lengthSq()>0.000001)O2.normalize();r1.makeScale(0.5555555555555556,0.5555555555555556,1),r1.elements[12]=-O2.x*0.35,r1.elements[13]=-O2.y*0.35,f1.setFromProjectionMatrix(r1.multiply(_1));let v1=[],u1=[];for(let d1=0;d1<K.length;d1++){let w2=K[d1];if(M1.has(d1)||R2.has(d1)||!f1.intersectsBox(Q2[d1]))continue;let L8=B[d1]*q.clientHeight/x,u8=L1.has(d1),t2=w2.id===h;if(L8<(u8?58:62)&&!t2)continue;X1.fromArray(w2.origin).project(G);let e2=Math.hypot(X1.x,X1.y);if(!s.intersectsBox(Q2[d1])){u1.push([L8/(1+0.8*e2)*(1+0.6*Math.max(0,(X1.x*O2.x+X1.y*O2.y)/Math.max(e2,0.001))),d1]);continue}v1.push([t2?1/0:L8,d1,u8])}v1.sort((d1,w2)=>w2[0]-d1[0]),u1.sort((d1,w2)=>w2[0]-d1[0]);let{triangleBudget:A2,nearModels:s1,textureSize:U2}=b2(),j2=U2>=1024;c=[];let C2=0;if(m)v1.length=u1.length=0;for(let[,d1]of v1){if(c.length&&(C2+P2(d1)>A2||c.length>=s1))continue;c.push(d1),C2+=P2(d1)}W1=[];let S2=0;for(let[,d1]of u1){if(W1.length>=s1/2||S2+P2(d1)>A2*0.5)break;W1.push(d1),S2+=P2(d1)}let o2=new Set(c);if(L1=o2,j2&&N1&&!g&&Date.now()>=Q1)Q1=1/0,A3.then(()=>w0(V,O,"","low")).then((d1)=>{if(H1)return;o(d1),g=!0,X()}).catch(()=>{Q1=Date.now()+30000});if(N1&&!L)L=!0,A3.then(()=>{if(H1)return;let d1=h5();if(d1.albedo!=="materials-preview")l(d1.albedo,"art/3d/"+d1.albedo+".webp",(w2)=>{f.palette.value=w2});if(d1.normal)l(d1.normal,"art/3d/"+d1.normal+".webp",(w2)=>{f.paletteNormal.value=w2,G1(f.paletteDetail)})});if(N1&&t&&!f.masonryReady.value&&!j)j=!0,A3.then(()=>m3("campus-masonry")).then((d1)=>{if(H1)return;f.masonry.value=d1,G1(f.masonryReady),X()}).catch(()=>{}).finally(()=>{j=!1});let D8=null,r2=1/0;if(A1<0.125)for(let d1 of c){if(!K[d1].parts)continue;X1.fromArray(K[d1].origin).project(G);let w2=K[d1].id===h?0:Math.hypot(X1.x,X1.y)*(i1.showing(d1)?0.8:1);if(w2<0.9&&w2<r2)r2=w2,D8=d1}i1.update(D8);let A8=performance.now(),B8=new Set(W1);for(let d1 of c)t1[d1]=A8;let j8=[...a1.keys()].filter((d1)=>!o2.has(d1)&&!C1.has(d1)).sort((d1,w2)=>B8.has(w2)-B8.has(d1)||t1[w2]-t1[d1]),E8=0,h2=A2*(Z8.tier==="low"?0.6:1);for(let d1 of j8)if((E8+=P2(d1))>h2)E2(d1);r1.makeScale(0.7407407407407407,0.7407407407407407,1),Z2.setFromProjectionMatrix(r1.multiply(_1));for(let[d1,w2]of a1){let L8=o2.has(d1)||s.intersectsBox(Q2[d1])?0:Z2.intersectsBox(Q2[d1])?2:1;T2(d1,o2.has(d1),L8),w2.visible=(o2.has(d1)||H[d1]>0)&&!i1.showing(d1)}J2()},inspect(G){let q=K.findIndex((x)=>x.id===G);return{index:q,replaced:M1.has(q),mask:H[q],near:a1.has(q),nearVisible:a1.get(q)?.visible,parts:i1.showing(q),partMeshes:i1.meshes().length,desired:c.includes(q),ahead:W1.includes(q),pending:[...u]}},debugLevel(G){for(let[q,x]of a1)H[q]=G===null?L1.has(q)?255:0:G,x.visible=H[q]>0&&!i1.showing(q);C1.clear(),U.needsUpdate=!0,j1(),X()},streaming(){let G=(q)=>[...q].map((x)=>K[x].id);return{atlas:g?"full":f.faceReady.value>0?"preview":"none",desired:G(c),ahead:G(W1),near:G(a1.keys()),pending:G(u),failed:G(k1),triangles:c.reduce((q,x)=>q+P2(x),0),inView:K.map((q,x)=>[q.id,f1.intersectsBox(Q2[x]),s.intersectsBox(Q2[x]),Math.round(B[x]*m1[1].clientHeight/m1[2]),P2(x),H[x],M1.has(x),q.file,q.bounds.map((h)=>Math.round(h))]).filter((q)=>q[2]).map((q)=>q.join("|"))}},level(G){let q=K.findIndex((x)=>x.id===G);if(q<0||M1.has(q)||C1.has(q)||i1.showing(q)||i1.requested()===q)return null;return H[q]===255&&a1.get(q)?.visible?"near":H[q]===0?"far":null},yieldTo(G){let q=K.findIndex((x)=>x.id===G);if(q<0||R2.has(q))return;R2.add(q),J1()},replace(G,q,x=0){let h=K.findIndex((v1)=>v1.id===G);if(h<0)return!1;R2.delete(h);let A1=q&&x?E1.level(G):null;if(A1){if(M1.add(h),c=c.filter((v1)=>v1!==h),L1.delete(h),A1==="far")E2(h);if(A1==="near")Y1(h,!0),C1.set(h,{from:255,to:0,start:performance.now(),duration:x,done:()=>{if(M1.has(h))E2(h),H[h]=255,U.needsUpdate=!0,j1()}});else C1.set(h,{from:0,to:255,start:performance.now(),duration:x,done:()=>{if(M1.has(h))Y1(h,!0),j1()}});if(j1(),!y1)y1=requestAnimationFrame(h1);return X(),J1(),!0}if(q){if(M1.add(h),C1.delete(h),c=c.filter((v1)=>v1!==h),L1.delete(h),E2(h),H[h]=255,i1.showing(h)||i1.requested()===h)i1.update(null);Y1(h,!0)}else M1.delete(h),C1.delete(h),H[h]=0,Y1(h,!1);return U.needsUpdate=!0,j1(),X(),J1(),!0},clip(G,q,x){let h=K.findIndex((A1)=>A1.id===G);if(h<0)return!1;if(n1=n1.filter((A1)=>A1.owner!==h||!q.includes(A1.box)),x)for(let A1 of q)n1.push({owner:h,box:A1});if(n1.length>8)console.warn("Too many clip boxes",n1.length);return n1.slice(0,8).forEach((A1,v1)=>{f.clipLo.value[v1].fromArray(A1.box,0),f.clipHi.value[v1].fromArray(A1.box,3),f.clipOwner.value[v1]=A1.owner}),f.clipCount.value=Math.min(8,n1.length),S1(h),j1(),X(),!0},pick(G){let q=G.intersectObjects([...a1.values()].filter((x)=>x.visible).concat(i1.meshes(),X2),!1);for(let x of q){let h=x.object.geometry.getAttribute("owner").getX(x.face.a);if((x.object===N||X2.includes(x.object))&&H[h])continue;return{id:K[h].id,distance:x.distance}}}};return E1}function R6($,J,X,M,_){let Y=Math.ceil(2*M/1.5),V=J-M,Q=X-M,W=new Float32Array(Y*Y).fill(-1e4),I=new Float32Array(Y*Y).fill(-1e4),O=new Float32Array(Y*Y).fill(1e4),K=(H,U)=>[Math.floor((H-V)/1.5),Math.floor((U-Q)/1.5)],D=(H,U,C,F,k,E)=>{let[A,z]=K(H,U),[R,j]=K(C,F);for(let L=Math.max(0,z);L<=Math.min(Y-1,j);L++)for(let t=Math.max(0,A);t<=Math.min(Y-1,R);t++){if(E&&!E(V+(t+0.5)*1.5,Q+(L+0.5)*1.5))continue;let f=L*Y+t;if(k>W[f])W[f]=k}};for(let{position:H,owner:U,models:C}of $.meshes){let F=new Uint8Array(C.length);C.forEach((k,E)=>{if(_.has(k.id))F[E]=1});for(let k=0;k+8<H.length;k+=9){let E=H[k],A=H[k+2],z=H[k+3],R=H[k+5],j=H[k+6],L=H[k+8],t=Math.min(E,z,j),f=Math.max(E,z,j),a=Math.min(A,R,L),V1=Math.max(A,R,L);if(f<V||t>V+Y*1.5||V1<Q||a>Q+Y*1.5)continue;if(F[U[k/3]])continue;let i=(z-E)*(L-A)-(j-E)*(R-A);if(Math.abs(i)<0.0001)continue;let p=Math.max(H[k+1],H[k+4],H[k+7]);if(f-t<1.5&&V1-a<1.5){D(t,a,f,V1,p);continue}let l=Math.sign(i);D(t,a,f,V1,p,(g,Q1)=>l*((z-E)*(Q1-A)-(g-E)*(R-A))>=-0.6&&l*((j-z)*(Q1-R)-(g-z)*(L-R))>=-0.6&&l*((E-j)*(Q1-L)-(g-j)*(A-L))>=-0.6)}}for(let{id:H,bounds:U}of $.boxes||[]){if(_.has(H))continue;let C=(U[3]-U[0])*0.08,F=(U[5]-U[2])*0.08;D(U[0]+C,U[2]+F,U[3]-C,U[5]-F,U[4])}for(let[H,U,C,F,k]of $.trees||[]){if(Math.abs(H-J)>M+k||Math.abs(U-X)>M+k)continue;let[E,A]=K(H-k,U-k),[z,R]=K(H+k,U+k);for(let j=Math.max(0,A);j<=Math.min(Y-1,R);j++)for(let L=Math.max(0,E);L<=Math.min(Y-1,z);L++){let t=V+(L+0.5)*1.5-H,f=Q+(j+0.5)*1.5-U;if(t*t+f*f>k*k)continue;let a=j*Y+L;I[a]=Math.max(I[a],C),O[a]=Math.min(O[a],F)}}return{n:Y,x0:V,z0:Q,solid:W,crown:I,crownLow:O}}function T3($,J,X,M,_=!0,Y=null){let V=Math.PI/180,Q=Math.cos(M*V),W=[Math.sin(X*V)*Q,Math.sin(M*V),Math.cos(X*V)*Q],[I,O,K,D,H,U]=J,C=Math.max(1,H-O),F=[],k=(i,p,l,g,Q1,G1)=>{let o=i*W[0]+p*W[2];if(o<0.12)return;for(let D1=0;D1<5;D1++)for(let[K1,I1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let b=(D1+0.5)/5,B1=Math.min(1.5,C*0.3);F.push([l+(Q1-l)*b+i*0.6,O+B1+(C-B1)*K1*0.9,g+(G1-g)*b+p*0.6,o*I1])}};k(0,1,I,U,D,U),k(0,-1,I,K,D,K),k(1,0,D,K,D,U),k(-1,0,I,K,I,U);for(let i=0;i<3;i++)for(let p=0;p<3;p++)F.push([I+(D-I)*(i+0.5)/3,H+0.3,K+(U-K)*(p+0.5)/3,0.35]);if(Y)for(let i of[-3,0,3])for(let p of[1.2,3.5,Math.min(C,8)]){let l=Y[0]+W[2]*i+W[0]*0.8,g=Y[1]-W[0]*i+W[2]*0.8;F.push([l,O+p,g,3])}let{n:E,x0:A,z0:z,solid:R,crown:j,crownLow:L}=$,t=-1e4;for(let i=0;i<R.length;i++){if(R[i]>t)t=R[i];if(j[i]>t)t=j[i]}let f=1.0499999999999998/Math.max(0.2,Math.hypot(W[0],W[2])),a=0,V1=0;for(let[i,p,l,g]of F){let Q1=0;for(let G1=f;;G1+=f){let o=i+W[0]*G1,D1=p+W[1]*G1,K1=l+W[2]*G1;if(D1>t)break;let I1=Math.floor((o-A)/1.5),b=Math.floor((K1-z)/1.5);if(I1<0||b<0||I1>=E||b>=E)break;let B1=b*E+I1;if(D1<R[B1]+2){Q1=1;break}if(_&&D1<j[B1]&&D1>L[B1]){if(Q1+=0.3,Q1>=1){Q1=1;break}}}a+=Q1*g,V1+=g}return V1?a/V1:0}var a3=35,t3=20,x0=14,b0=24;function S6($,J,X,M,{turn:_=!0,maxPitch:Y=a3,turnLimit:V=45,trees:Q=!0,entrance:W=null}={}){let I=_?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((D)=>Math.abs(D)<=V):[0],O=[M];for(let D=Math.ceil((M+1)/5)*5;D<=Y;D+=5)O.push(D);let K={azimuth:X,pitch:M,hidden:T3($,J,X,M,Q,W),cost:0};if(K.cost=K.hidden,K.hidden<0.08)return K;for(let D of I)for(let H of O){if(!D&&H===M)continue;let U=T3($,J,X+D,H,Q,W),C=U+0.0045*Math.abs(D)+0.006*(H-M);if(C<K.cost)K={azimuth:X+D,pitch:H,hidden:U,cost:C}}return K}function j6($,J,X,{entrance:M=null,aspect:_=1,free:Y=1,shift:V=0,low:Q=0.22,extent:W=0,least:I=22,wall:O=0,roof:K=1,over:D=K}={}){let H=J*Math.PI/180,U=X*Math.PI/180,C=Math.sin(H),F=Math.cos(H),k=Math.cos(H),E=-Math.sin(H),A=($[0]+$[3])/2,z=($[2]+$[5])/2,R=($[3]-$[0])/2,j=($[5]-$[2])/2,L=A,t=z;if(M)[L,t]=M;else if(Math.max(R,j)>10.5){let x1=0.92*Math.min(Math.abs(C)>0.001?R/Math.abs(C):1e9,Math.abs(F)>0.001?j/Math.abs(F):1e9);L=A+C*x1,t=z+F*x1}let f=0,a=0,V1=0;for(let x1 of[$[0],$[3]])for(let b1 of[$[2],$[5]])for(let $2 of[$[1],$[4]]){let K2=x1-L,j1=b1-t,y=K2*k+j1*E;f=Math.min(f,y),a=Math.max(a,y),V1=Math.max(V1,-(K2*C+j1*F)*Math.sin(U)+($2-$[1])*Math.cos(U))}let p=1.08*Math.min(a-f,M?90:1e9)/Math.max(_,0.8),l=V1/((0.47+Q)*Y),g=W||Math.max(I,p,Math.min(l,1.5*Math.max(p,40)*Math.max(1,0.75/Y))),Q1=(O||$[4]-$[1])*Math.cos(U),G1=Math.max(0,V1-Q1),o=V-Q*Y,D1=(x1)=>Math.max(0,(0.5-o)*x1-Q1)/x1,I1=[((x1)=>Math.min(G1/x1,D1(x1)))(g),D1(g)];if(I1[0]>D){if(g=Math.max(I,Math.min(g,Q1/Math.max(0.05,0.5-o-K))),D1(g)>K)o=Math.min(V+0.08,0.5-K-Q1/g)}let b=g*_,B1=Math.max(-b/6,Math.min(b/6,(f+a)/2)),P1=-o*g/Math.max(0.2,Math.sin(U));return{target:[L-C*P1+k*B1,$[1],t-F*P1+E*B1],extent:g,entrance:[L,t],width:a-f,roof:[...I1,D1(g)]}}import*as d2 from"three";function z6([$,J,X,M,_,Y],V){let Q=-M,W=X,I=V($,J),O=_/2,K=Math.max(2,Math.round(_/3.6)),D=[];for(let H=0;H<=K;H++){let U=-O+0.15+(_-0.3)*H/K;for(let C of[-1,1]){let F=C*(Y/2-0.25),k=$+X*U+Q*F,E=J+M*U+W*F;D.push([k,Math.min(I,V(k,E)-0.03),E,U,F])}}return D}var k6={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},R3=48,Y3=0.9,e3=1.12,$4=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],w6=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],J4=[0.25,0.2,0.06,0.24,0.28,0.1],f0={...z1,bikeExtras:{value:1},bikeScale:{value:0.05}},Z4=`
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
}`,K4=`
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
}`;function X4(){let $=[],J=[],X=[],M=[];function _(H,U,C,F,k,E,A){let z=[H,U,C,F];for(let R of[0,1,2,0,2,3])$.push(...z[R]),J.push(...k),M.push(E),X.push(...A?A[R]:[0,0])}_([-Y3,0,0],[Y3,0,0],[Y3,e3,0],[-Y3,e3,0],[0,0,1],0,[[-Y3,0],[Y3,0],[Y3,e3],[-Y3,e3]]);let Y=0.31,V=1.01;_([Y-0.02,V,-0.28],[Y+0.02,V,-0.28],[Y+0.02,V,0.28],[Y-0.02,V,0.28],[0,1,0],1),_([Y+0.02,V-0.025,-0.28],[Y+0.02,V-0.025,0.28],[Y+0.02,V+0.005,0.28],[Y+0.02,V+0.005,-0.28],[1,0,0],1),_([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let Q=0.47,W=0.79,I=0.8,O=0.99,K=0.17;_([Q,I,-K],[W,I,-K],[W,O,-K],[Q,O,-K],[0,0,-1],3),_([W,I,K],[Q,I,K],[Q,O,K],[W,O,K],[0,0,1],3),_([W,I,-K],[W,I,K],[W,O,K],[W,O,-K],[1,0,0],3),_([Q,I,K],[Q,I,-K],[Q,O,-K],[Q,O,K],[-1,0,0],3),_([Q,I,-K],[Q,I,K],[W,I,K],[W,I,-K],[0,1,0],3);let D=new d2.InstancedBufferGeometry;return D.setAttribute("position",new d2.Float32BufferAttribute($,3)),D.setAttribute("normal",new d2.Float32BufferAttribute(J,3)),D.setAttribute("uv",new d2.Float32BufferAttribute(X,2)),D.setAttribute("part",new d2.Float32BufferAttribute(M,1)),D}function Y4($,J){let X=[],M=[],_=[],Y=[0.3,0.72,0.74],V=[0.17,0.55,0.47];for(let[W,I,O,K,D,H]of $){let U=-K,C=O,F=J(W,I),A=(i,p,l)=>[W+O*i+U*p,F+l,I+K*i+C*p],z=(i)=>2.3+0.55*Math.cos(Math.PI*i/H),R=(i,p,l,g)=>{let Q1=[p[0]-i[0],p[1]-i[1],p[2]-i[2]],G1=[l[0]-i[0],l[1]-i[1],l[2]-i[2]],o=[Q1[1]*G1[2]-Q1[2]*G1[1],Q1[2]*G1[0]-Q1[0]*G1[2],Q1[0]*G1[1]-Q1[1]*G1[0]],D1=Math.hypot(...o)||1;if(o[1]<0)o.forEach((K1,I1)=>o[I1]=-o[I1]);for(let K1 of[i,p,l])X.push(...K1),M.push(...g),_.push(o[0]/D1,o[1]/D1,o[2]/D1)},j=(i,p,l,g,Q1)=>{R(i,p,l,Q1),R(i,l,g,Q1)},L=D/2,t=6,f=[...Array(7)].map((i,p)=>-H/2+H*p/6);for(let i=0;i<6;i++){let[p,l]=[f[i],f[i+1]];j(A(-L,p,z(p)),A(L,p,z(p)),A(L,l,z(l)),A(-L,l,z(l)),Y)}let a=Math.max(2,Math.round(D/3.6)),V1=z6([W,I,O,K,D,H],J);for(let i=0;i<=a;i++){let p=-L+0.15+(D-0.3)*i/a;for(let l of[0,1]){let[,g,,,Q1]=V1[2*i+l],G1=g-F;j(A(p-0.045,Q1,G1),A(p+0.045,Q1,G1),A(p+0.045,Q1,z(Q1)),A(p-0.045,Q1,z(Q1)),V),j(A(p,Q1-0.045,G1),A(p,Q1+0.045,G1),A(p,Q1+0.045,z(Q1)),A(p,Q1-0.045,z(Q1)),V)}for(let l=0;l<6;l++){let[g,Q1]=[f[l],f[l+1]];j(A(p-0.04,g,z(g)-0.12),A(p+0.04,g,z(g)-0.12),A(p+0.04,Q1,z(Q1)-0.12),A(p-0.04,Q1,z(Q1)-0.12),V)}}for(let i of[-1,1]){let p=i*(H/2-0.25);j(A(-L,p,z(p)-0.2),A(L,p,z(p)-0.2),A(L,p,z(p)-0.02),A(-L,p,z(p)-0.02),V)}}let Q=new d2.BufferGeometry;return Q.setAttribute("position",new d2.Float32BufferAttribute(X,3)),Q.setAttribute("color",new d2.Float32BufferAttribute(M,3)),Q.setAttribute("normal",new d2.Float32BufferAttribute(_,3)),Q.computeBoundingSphere(),Q}var Q4=()=>new d2.ShaderMaterial({uniforms:z1,vertexColors:!0,side:d2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${K8}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function $0($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function v6($,J,X,M){let _=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",Y=new d2.Group;Y.name="street-life",$.add(Y);let V=null,Q=!1,W=null,I=null,O=null,K=null,D=!1,H=null,U="",C=()=>_?null:k6[Z8.tier];function F(){if(Q||V||!C())return;Q=!0,fetch("art/environment/street-life.json").then((R)=>{if(!R.ok)throw Error("street-life");return R.json()}).then((R)=>{if(V=R,k(),H)z(...H)}).catch((R)=>{Q=!1,console.warn("Street life",R)})}function k(){let R=[],j=[],L=[],t=[],f=[];for(let[l,g,Q1,G1,o,D1,K1,I1,b]of V.rows){let B1=J4[D1]??0.25;for(let P1=0;P1<o;P1++){let x1=$0(I1*31.7+P1*7.13+l*0.01);if(x1>K1)continue;let b1=$0(x1*91.3+P1),$2=$0(b1*57.1+I1),K2=l+Q1*P1*V.pitch+($2-0.5)*0.08,j1=g+G1*P1*V.pitch,y=b+(b1-0.5)*0.32+($2<0.08?Math.PI:0),$1=(b1-0.5)*0.24,c1=K2+Math.cos(b)*$1,T1=j1+Math.sin(b)*$1;R.push(c1),j.push(T1),L.push(X(c1,T1)),t.push(y);let H2=$0(I1*3.1+Math.floor(P1/6)*17.7),I2=H2<B1,V2=I2?$4[Math.floor(H2/B1*3)%3]:w6[Math.floor(b1*w6.length*0.999)];f.push(Math.round(V2[0]*255),Math.round(V2[1]*255),Math.round(V2[2]*255),I2||b1>0.62?255:0)}}W={px:Float32Array.from(R),pz:Float32Array.from(j),py:Float32Array.from(L),yaw:Float32Array.from(t),colour:Uint8Array.from(f),count:R.length},I=new Map;for(let l=0;l<W.count;l++){let g=Math.floor(W.px[l]/R3)+","+Math.floor(W.pz[l]/R3);if(!I.has(g))I.set(g,[]);I.get(g).push(l)}let a=X4(),V1=k6.high.count,i=new d2.InstancedBufferAttribute(new Float32Array(V1*4),4),p=new d2.InstancedBufferAttribute(new Uint8Array(V1*4),4,!0);if(i.setUsage(d2.DynamicDrawUsage),p.setUsage(d2.DynamicDrawUsage),a.setAttribute("iPose",i),a.setAttribute("iColor",p),a.instanceCount=0,O=new d2.Mesh(a,new d2.ShaderMaterial({uniforms:f0,vertexShader:Z4,fragmentShader:K4,side:d2.DoubleSide})),O.frustumCulled=!1,O.visible=!1,Y.add(O),V.sheds.length)K=new d2.Mesh(Y4(V.sheds,X),Q4()),K.layers.enable(2),Y.add(K);A()}function E(R){if(!V||D===R)return;D=R;for(let j of V.hide)for(let L of J)if(L.architecture?.replace(j,R))break}function A(){let R=C();if(K)K.visible=!!R;if(E(!!R),!R&&O)O.visible=!1;U="",M()}function z(R,j){H=[R.clone(),j];let L=C();if(!L){if(O?.visible)O.visible=!1,M();return}if(!V){F();return}let t=j/Math.max(320,innerHeight);if(f0.bikeScale.value=t,j>L.span||t>0.12){if(O.visible)O.visible=!1,M();return}f0.bikeExtras.value=L.extras&&j<260?1:0;let f=j*1.35+20,a=f*0.2,V1=[Math.round(R.x/a),Math.round(R.z/a),Math.round(Math.log2(j)*4),L.count].join("/");if(V1===U){if(!O.visible)O.visible=!0,M();return}U=V1;let i=[],p=Math.floor((R.x-f)/R3),l=Math.floor((R.x+f)/R3),g=Math.floor((R.z-f)/R3),Q1=Math.floor((R.z+f)/R3);for(let I1=p;I1<=l;I1++)for(let b=g;b<=Q1;b++){let B1=I.get(I1+","+b);if(!B1)continue;for(let P1 of B1){let x1=Math.hypot(W.px[P1]-R.x,W.pz[P1]-R.z);if(x1<f)i.push(x1,P1)}}let G1=[];for(let I1=0;I1<i.length;I1+=2)G1.push(I1);if(G1.length>L.count)G1=G1.sort((I1,b)=>i[I1]-i[b]).slice(0,L.count);let o=O.geometry,D1=o.attributes.iPose,K1=o.attributes.iColor;G1.forEach((I1,b)=>{let B1=i[I1+1];D1.array.set([W.px[B1],W.py[B1],W.pz[B1],W.yaw[B1]],b*4),K1.array.set(W.colour.subarray(B1*4,B1*4+4),b*4)}),o.instanceCount=G1.length,D1.clearUpdateRanges(),K1.clearUpdateRanges(),D1.addUpdateRange(0,G1.length*4),K1.addUpdateRange(0,G1.length*4),D1.needsUpdate=K1.needsUpdate=!0,O.visible=G1.length>0,M()}return V8(()=>{if(V)A();else F();if(H)z(...H)}),F(),{group:Y,update:z,stats:()=>({loaded:!!V,bikes:W?.count||0,shown:O?.visible?O.geometry.instanceCount:0,sheds:V?.sheds.length||0})}}async function c$($,J,X,M){let _=()=>$.isConnected,Y=(Z)=>$.querySelector("#"+Z),V=Y("orbit-status"),Q=Y("view"),W=Y("view")?.querySelector(".sky-wash"),I=Y("orbit-canvas"),O=Y("place"),K=D2.MathUtils.clamp,D=D2.MathUtils.degToRad,H=D2.MathUtils.radToDeg,U={clientWidth:0,clientHeight:0};function C(){U.clientWidth=Q.clientWidth,U.clientHeight=Q.clientHeight}C();let F=new URLSearchParams(location.search).get("pixel")==="1",k=window.CAMPUS,E=new Map([...window.PKU_BUILDINGS,...k.landscapes,...k.places].map((Z)=>[Z.id,Z])),A=new D2.Raycaster,z=new D2.Vector2,R;function j(Z){X?.(!1,Z)}let L=(Z)=>T8(Z,{tries:2,onRetry:(T,d)=>console.warn("Retrying map data",d,T?.message||T)}),t=p2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:M8}),f=[v0("art/3d/",t),L(()=>D0()),p2("data/heritage-trees.json",{fetcher:M8}),p2("data/map-names.json",{fetcher:M8}),L(()=>D0("art/tsinghua/")),v0("art/tsinghua/",k3("catalog")),k3("places"),p2("art/environment/scene.json?v=20261203s",{fetcher:M8}),p2("art/environment/water-tiles.json",{fetcher:M8}),L(()=>i5())],a=0,[V1,i,p,l,g,Q1,G1,o,D1,K1]=await Promise.all(f.map((Z)=>Z.then((T)=>{return M?.(30+Math.round(36*++a/f.length),"正在载入地形与道路"),T})));Promise.all([V1.geometry,Q1.geometry]).then(P5);let I1=V1.catalog,b=Q1.catalog,B1=(Z,T)=>Z>=i.info.bounds[0]&&T>=i.info.bounds[1]&&Z<=i.info.bounds[2]&&T<=i.info.bounds[3],P1={...i,info:{...i.info,labels:[...i.info.labels,...g.info.labels]},height:(Z,T)=>B1(Z,T)?i.height(Z,T):g.height(Z,T),set:(Z,T)=>{i.set(Z,T),g.set(Z,T)}},x1=new Set(b.models.filter((Z)=>Z.outside).map((Z)=>Z.id));for(let Z of G1)if(!E.has(Z.id)&&!x1.has(Z.id))E.set(Z.id,{...Z,campus:"thu"});for(let Z of l){let T=E.get(Z.id);E.set(Z.id,{...T,...Z,name:Z.guide?Z.name:T?.name||Z.name,aliases:[...new Set([...Z.aliases||[],Z.name,T?.name].filter(Boolean))]})}h6(E),E.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let b1={...u6,...y6(I1)};I1.models=I1.models.filter((Z)=>!b1[Z.id]);for(let Z of Object.keys(b1))E.delete(Z);for(let[Z,T]of[[I1,i],[b,g]])for(let d of Z.models){let q1=s0(d,T);d.origin[1]+=q1,d.bounds[1]+=q1,d.bounds[4]+=q1}try{R=await T8(()=>new D2.WebGLRenderer({canvas:I,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Z){throw Object.assign(Error("WebGL initialization failed",{cause:Z}),{code:"graphics"})}b6(R.getContext());let $2=F&&new URLSearchParams(location.search).get("bake")==="1";if($2)for(let Z of P3)Object.assign(b2(Z),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if($2)J0("high","override");R.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let K2=new D2.WebGLRenderTarget(1,1);L5((Z)=>{let T=R.getRenderTarget();R.setRenderTarget(K2);try{return R.compileAsync(Z,y,j1)}finally{R.setRenderTarget(T)}});let j1=new D2.Scene;j1.background=new D2.Color(15197654);let y=new D2.OrthographicCamera(-100,100,100,-100,0.1,1e4),$1=new P0(y,I);function c1(Z){$1.mouseButtons.LEFT=Z?D2.MOUSE.ROTATE:D2.MOUSE.PAN,$1.mouseButtons.RIGHT=D2.MOUSE.ROTATE,Y("pan-mode").setAttribute("aria-pressed",String(!Z)),Y("rotate-mode").setAttribute("aria-pressed",String(Z));let T=F?"拖动平移":Z?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",d=F?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";Q.setAttribute("aria-label",(F?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?d:T+"。滚轮缩放。")),$.querySelector(".hint").textContent=T+"　/　滚轮缩放　/　点击建筑定位"}Y("pan-mode").onclick=()=>c1(!1),Y("rotate-mode").onclick=()=>c1(!0),c1(!1),$1.minPolarAngle=D(25),$1.maxPolarAngle=D(70),$1.screenSpacePanning=!1,$1.enableDamping=!1,$1.rotateSpeed=0.65,$1.zoomSpeed=1.05,$1.zoomToCursor=!0;let T1=new Map([...I1.models,...b.models].map((Z)=>[Z.id,Z]));for(let Z of E.values()){let T=Z.members?.map((d)=>T1.get(d)).filter(Boolean);if(T?.length)Z.bounds=[0,1,2].map((d)=>Math.min(...T.map((q1)=>q1.bounds[d]))).concat([3,4,5].map((d)=>Math.max(...T.map((q1)=>q1.bounds[d]))))}for(let Z of I1.models)if(!E.has(Z.id))E.set(Z.id,{id:Z.id,name:"未命名建筑 "+Z.id.split("/").pop(),district:"未命名建筑"});let H2=new Intl.Collator("zh-CN",{numeric:!0}),I2=new Set(k.places.map((Z)=>Z.id)),V2=new Map;for(let Z of[...E.values()].sort((T,d)=>H2.compare(T.name,d.name))){let T=I2.has(Z.id)?"校园地标":Z.district||"建筑";if(!V2.has(T)){let d=document.createElement("optgroup");d.label=T,V2.set(T,d)}V2.get(T).append(new Option(Z.name,Z.id))}if(V2.has("校园地标"))O.append(V2.get("校园地标"));for(let[Z,T]of V2)if(Z!=="校园地标")O.append(T);let G2=!1,X2=null,a1=0,B2=0,X1,_1,s="",f1=!1,Z2,r1,Y2,O2,Q2,B,P=Y("place-card"),n=(Z,T)=>[39.992-T/111034.48,116.304+Z/85403.82];function m(Z){let T=E.get(Z),d=T1.get(Z);if(d)return[d.origin[0],d.origin[2]];if(T?.bounds)return[(T.bounds[0]+T.bounds[3])/2,(T.bounds[2]+T.bounds[5])/2];if(T?.point)return T.point;let q1=R2.anchor(T);return[q1.x,q1.z]}function u(Z){let T=E.get(Z);if(!T){P.hidden=!0;return}let d=T.campus==="thu"||(T.district||"").startsWith("清华")?"清华大学":"北京大学",q1=I2.has(T.id)?"校园地标":T.district||"建筑";Y("place-kicker").textContent=q1.includes("清华")||q1.includes("北大")||q1==="校园地标"?q1+" · "+d:d+" · "+q1,Y("place-name").textContent=T.name;let g1=m6(T.name,T.aliases),l1=T.heightNote?"高度 "+T.heightNote:g1.length?"又称 "+g1.join(" · "):"",p1=Y("place-note");p1.textContent=l1,p1.hidden=!l1;let[x2,f2]=n(...m(Z));P.dataset.coords=x2.toFixed(5)+", "+f2.toFixed(5);let z2=Y("place-copy");z2.lastChild.textContent="复制坐标",z2.title=P.dataset.coords,P.hidden=!1}function c(Z){if(Z===s&&P.hidden===!Z)return;if(s=Z,O.value=Z,u(Z),Z)k1(Z)}function W1(){try{let Z=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(Z)?Z.filter((T)=>typeof T==="string"):[]}catch{return[]}}function k1(Z){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([Z,...W1().filter((T)=>T!==Z)].slice(0,5)))}catch{}}Y("place-close").onclick=()=>{c(""),i2(),h1(),clearTimeout(_1),_1=setTimeout(J2,100)},Y("place-locate").onclick=()=>{if(s)O8(s)},Y("place-sun").onclick=()=>{let Z=Y("env-button");if(Z.getAttribute("aria-expanded")!=="true")Z.click()},Y("place-copy").onclick=async()=>{let Z=Y("place-copy"),T=Z.lastChild;try{await navigator.clipboard.writeText(P.dataset.coords),T.textContent="已复制"}catch{T.textContent=P.dataset.coords}clearTimeout(Z._reset),Z._reset=setTimeout(()=>{T.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(P.hidden?0:P.offsetHeight)+"px")}).observe(P);let H1=new D2.Group;j1.add(H1);let N1=Y5(R),t1=k0(j1,[...i.info.trees,...g.info.trees,...o.extraTrees||[],...o.streetTrees||[],...o.avenueTrees||[]],h1,P1.height,o.forms,()=>M1.invalidate(),Z8.tier==="low"?new Set(o.streetTrees||[]):new Set,o.hedges||[]),M1=b5(j1,R,t1,o,P1.height,h1,()=>{clearTimeout(_1),_1=setTimeout(J2,180)},Y,_),n1={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Z)=>O2?.top(Z)},R2=r5(E,T1,I2,P1,O8,Y("pins"),I,[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")]),O1=()=>200/y.zoom,N=J5(R,D1,h1),S=f6({onLost(){if(delete I.dataset.ready,cancelAnimationFrame(a1),a1=0,N.stop(),Z8.source!=="override"){let Z=P3.indexOf(Z8.tier);if(Z>0)J0(P3[Z-1],"recovery")}j("context")},onRestored(){delete I.dataset.ready,N1.invalidate(),M1.invalidate(),h1()},onGiveUp:()=>j("graphics")});if($2)window.__bake={look:(Z,T,d)=>m2(new D2.Vector3(Z,0,T),45,30,d),ready:()=>f1&&Boolean(I.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:R,scene:j1,camera:y,controls:$1,env:M1,frames:N1,drawScene:(Z)=>v(Z),render:()=>T2(),motion:(Z)=>{M2=Z}};for(let Z of["input","change"])$.addEventListener(Z,()=>N1.invalidate(),!0);function v(Z){let T=O1(),d=T>900,{farDetail:q1}=b2(),g1=d&&(q1===0||T>1500&&q1<2),l1=!g1?1:q1===0&&T>1500?4:2;i.merge(d,l1),g.merge(d,l1),t1.coarse(g1),Y2?.setWide(d),B?.setWide(d),Z2?.setWide(d),r1?.setWide(d),M1.focus($1.target,y);let p1=T>=350;if(p1)Z2?.shadowPass(!0),r1?.shadowPass(!0);try{M1.renderShadow(N1.damageDraw)}finally{if(p1)Z2?.shadowPass(!1),r1?.shadowPass(!1)}R.render(j1,Z)}function w(){if(f1&&G2&&_()&&!a1)B2=performance.now(),a1=requestAnimationFrame(T2)}let r=0,U1=null,w1=null,Y1=0,e=0,S1=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],L1=new Uint8Array(4096),y1=new Map,m1=0;function C1(){let Z=R.getContext();if(!Z||R.getRenderTarget()||U1||typeof Z.fenceSync!=="function"||Z.isContextLost())return;if(V3()){if(!m1)m1=setTimeout(function l1(){if(m1=V3()?setTimeout(l1,1000):0,!m1)w()},1000);return}if(w1!==Z)w1=Z,y1.clear();let T=I.getBoundingClientRect(),d=R.getPixelRatio(),q1=[];try{for(let l1 of S1){let p1=l1.getBoundingClientRect();if(!p1.width||p1.bottom<T.top||p1.top>T.bottom||p1.right<T.left||p1.left>T.right)continue;let x2=Math.min(32,Math.max(1,Math.round(p1.width*d))),f2=Math.min(32,Math.max(1,Math.round(p1.height*d))),z2=Math.round((p1.left-T.left+p1.width/2)*d-x2/2),k2=Math.round((T.bottom-p1.bottom+p1.height/2)*d-f2/2),L2=y1.get(l1);if(!L2)L2=Z.createBuffer(),y1.set(l1,L2),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,L2),Z.bufferData(Z.PIXEL_PACK_BUFFER,L1.byteLength,Z.STREAM_READ);else Z.bindBuffer(Z.PIXEL_PACK_BUFFER,L2);Z.readPixels(Math.max(0,z2),Math.max(0,k2),x2,f2,Z.RGBA,Z.UNSIGNED_BYTE,0),q1.push({surface:l1,buffer:L2,w:x2,h:f2})}}catch{return}finally{Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null)}if(!q1.length)return;let g1=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);Z.flush(),U1={gl:Z,sync:g1,jobs:q1,at:performance.now()},setTimeout(F1,40)}function F1(){let{gl:Z,sync:T,jobs:d,at:q1}=U1,g1=performance.now();if(Z.isContextLost()||Z!==R.getContext()){U1=null;return}if(Z.getSyncParameter(T,Z.SYNC_STATUS)!==Z.SIGNALED){if(g1-q1>H5)Y1=g1+8000,V0(8000);setTimeout(F1,100);return}if((g1<Y1||V3())&&g1-e<500){setTimeout(F1,250);return}Z.deleteSync(T),U1=null;let l1=performance.now();try{for(let{surface:p1,buffer:x2,w:f2,h:z2}of d){Z.bindBuffer(Z.PIXEL_PACK_BUFFER,x2),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,L1,0,f2*z2*4);let k2=0,L2=0,N8=0;for(let z8=0;z8<f2*z2*4;z8+=16){let Y8=(L1[z8]*0.299+L1[z8+1]*0.587+L1[z8+2]*0.114)/255;k2+=Y8,L2+=Y8*Y8,N8++}let J8=k2/N8,X8=Math.sqrt(Math.max(0,L2/N8-J8*J8)),C8=J8<0.64&&(J8>0.1||X8>0.06);if(window.__orbit)(window.__orbit.chrome??={})[p1.className.split(" ")[0]]={mean:+J8.toFixed(3),sd:+X8.toFixed(3),dense:C8};if(p1.dataset.backdrop==="dense"!==C8)if(C8)p1.dataset.backdrop="dense";else delete p1.dataset.backdrop}}catch{}finally{Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null)}if(performance.now()-l1>50)Y1=performance.now()+8000,V0(8000)}function h1(){N1.invalidate(),w()}h1.damage=(Z)=>{N1.damage(Z),w()};function T2(){if(a1)M5(performance.now()-B2);if(a1=0,!_())return;if(!S.canDraw(R.getContext()))return;let Z=i.thematic,T=b2(),d=f1&&!$2&&Z8.tier!=="low"&&Z.envPhysical.value&&Z.water.value&&Z.envIce.value<0.5&&O1()<850&&N.eligible(y)?1-D2.MathUtils.smoothstep(O1(),600,850):0,q1=N1.capture(y,(z2)=>{P1.set("waterMask",!0),z1.envHeightMask.value=1;try{v(z2)}finally{P1.set("waterMask",!1),z1.envHeightMask.value=0}},1,T.msaa,d>0?N.reach(y):0,!$2&&Z8.tier!=="low"),g1=performance.now();if(e=g1,clearTimeout(_2),N1.scissored&&!$2)_2=setTimeout(()=>{if(!M2&&!a1&&_()&&N1.fill())w()},400);if(N.present(y,q1,d),n1.center=$1.target,R2.render(y,Q,O1(),s,n1),!M2&&g1-r>280)r=g1,C1();if(!I.dataset.ready)I.dataset.ready="true",V.textContent="",X?.(!0),F5();if(n1.coordinates){let{x:z2,z:k2}=$1.target,[L2,N8,J8,X8]=g.info.bounds,C8=z2>=L2&&z2<=J8&&k2>=N8&&k2<=X8;Y("ground-readout").textContent=(116.304+z2/85403.82).toFixed(5)+"° E　"+(39.992-k2/111034.48).toFixed(5)+"° N"+(C8?"　地形约 "+(P1.height(z2,k2)+P1.info.datum).toFixed(1)+" m":"")}let l1=H($1.getAzimuthalAngle()),p1=90-H($1.getPolarAngle()),x2=H(Math.atan2(Math.sin(D(l1)),Math.sin(D(p1))*Math.cos(D(l1))));Y("north").style.transform="rotate("+x2+"deg)";{let z2=Y("angle"),k2=Math.round(p1)+"°";if(z2.value!==k2)z2.value=k2,z2.setAttribute("aria-label","俯角 "+k2),z2.title="俯角 "+k2+"（视线与地面的夹角）"}let f2=F?"":(0.12+0.88*D2.MathUtils.smoothstep(O1(),220,1500)).toFixed(2);if(W&&W.style.opacity!==f2)W.style.opacity=f2;I.dataset.azimuth=l1.toFixed(2),I.dataset.pitch=p1.toFixed(2),I.dataset.span=O1().toFixed(2)}let M2=!1,i1,E2=0,_2=0;function P2(){if(!f1||!G2||!_()||X1)return;X1=setTimeout(()=>{if(X1=0,!_())return;y.updateMatrixWorld();let Z=O1()/Math.max(1,U.clientHeight),T=(U.clientWidth+U.clientHeight)*Z;for(let d of[i,g])d.detail(Z,$1.target,T);Y2?.detail(Z),Z2?.update(y,U,O1(),s),r1?.update(y,U,O1(),s),O2?.update(y,U,O1()),t1.update($1.target,O1(),{azimuth:$1.getAzimuthalAngle(),pitch:Math.PI/2-$1.getPolarAngle(),aspect:y.right/y.top}),Q2?.update($1.target,O1())},M2?150:85)}function J2(){if(!_())return;let Z=new URLSearchParams;if(M1.write(Z),s)Z.set("place",s);if(Z8.source==="override")Z.set("quality",Z8.tier);Z.set("at",[$1.target.x,$1.target.y,$1.target.z].map((d)=>d.toFixed(1)).join(",")),Z.set("orbit",[H($1.getAzimuthalAngle()),90-H($1.getPolarAngle()),O1()].map((d)=>d.toFixed(1)).join(",")),history.replaceState(null,"","#"+Z),J?.();let T=Y("pixel-link");if(T.setAttribute("data-camera-link",""),T.href="index.html?pixel=1#"+Z,Y("atlas-link").href="pixel.html#"+Z,F)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Z}function i2(){if(X2)X2=null,t1.cut(null)}function F2(){if(X2&&(s!==X2.id||O1()>320||Math.hypot($1.target.x-X2.tx,$1.target.z-X2.tz)>45))i2();X5(y,$1,g.info.bounds),w(),P2(),clearTimeout(_1),_1=setTimeout(J2,220)}$1.addEventListener("change",F2);function m2(Z,T,d,q1,g1=20){$1.maxPolarAngle=D(90-g1);let l1=D(F?45:T),p1=D(F?30:K(d,g1,65)),x2=3600;$1.target.copy(Z),y.position.set(Z.x+x2*Math.sin(l1)*Math.cos(p1),Z.y+x2*Math.sin(p1),Z.z+x2*Math.cos(l1)*Math.cos(p1)),y.zoom=K(200/q1,$1.minZoom,$1.maxZoom),y.updateProjectionMatrix(),$1.update(),F2()}let F8=new D2.Vector2;function g2(){if(!_())return;let{clientWidth:Z,clientHeight:T}=U,d=Z/T;y.left=-100*d,y.right=100*d,y.top=100,y.bottom=-100,$1.minZoom=200/Math.max(5700,6000/d),$1.maxZoom=50;let q1=b2(),g1=F?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,q1.maxDpr,Math.sqrt(q1.pixelBudget/(Z*T)));I.style.imageRendering=F?"pixelated":"auto";let l1=R.getSize(F8);if(R.getPixelRatio()!==g1||l1.x!==Z||l1.y!==T)R.setPixelRatio(g1),R.setSize(Z,T,!1);N1.invalidate(),y.updateProjectionMatrix(),F2()}$1.addEventListener("start",()=>{if(clearTimeout(i1),M2)return;M2=!0,$.classList.add("manipulating"),O2?.motion(!0),M1.motion(!0)}),$1.addEventListener("end",()=>{clearTimeout(i1),i1=setTimeout(()=>{if(M2=!1,$.classList.remove("manipulating"),O2?.motion(!1),M1.motion(!1),!_())return;P2(),w()},360)});let l2=null,s2=null,c2=null,a8=()=>{return l2??=[...i.info.trees,...g.info.trees,...o.extraTrees||[],...o.streetTrees||[],...o.avenueTrees||[]].map(([,Z,T,d])=>{let q1=P1.height(Z,T);return[Z,T,q1+8.3*d,q1+2.6*d,3.4*d]}),s2??=J3.flatMap((Z)=>Z.replaces.map((T)=>T1.get(T)).filter(Boolean).map((T)=>({id:T.id,bounds:T.bounds}))),{boxes:s2,trees:l2}},f8=null,y8=null;function c8(Z){if(f8)return f8[Z]||null;y8??=p2("data/building-fronts.json").then((T)=>{if(f8=T,c2&&s===c2.id&&c2.view?.equals(y.position)&&y.zoom===c2.zoom)O8(c2.id)},()=>{f8={}});return}function t8(Z,T,d){if(!T||Q.clientWidth>=Q.clientHeight)return{};if(Z)return Z.roof?{roof:Z.roof,over:0,...Z.near?{least:Z.near}:{}}:{};return d<=b0+1?{roof:0.25,over:0.2}:{}}function O8(Z){if(Z==="thu/avenue"){u1("avenue");return}let T=E.get(Z),d=T?.bounds?T.members.map((Y8)=>T1.get(Y8)).filter(Boolean):null,q1=T1.get(Z)||(d?{bounds:T.bounds}:null);if(!T)return;c(Z),c2=null,i2();let g1=J3.find((Y8)=>Y8.place===Z&&Y8.at),l1,p1;if(q1)p1=q1.bounds,l1=d?new D2.Vector3((p1[0]+p1[3])/2,p1[1],(p1[2]+p1[5])/2):new D2.Vector3(...q1.origin);else if(g1){let[Y8,g8]=g1.at,l8=P1.height(Y8,g8),q8=g1.radius;l1=new D2.Vector3(Y8,l8+1,g8),p1=[Y8-q8*0.7,l8,g8-q8*0.7,Y8+q8*0.7,l8+Math.max(3,Math.min(10,q8*0.6)),g8+q8*0.7]}else l1=R2.anchor(T),p1=[l1.x-3,l1.y-0.5,l1.z-3,l1.x+3,l1.y+3,l1.z+3];let x2=Math.max(0.95,Q.clientWidth/Q.clientHeight),f2=Math.hypot(p1[3]-p1[0],p1[5]-p1[2]),z2=p1[4]-p1[1],k2=Math.max(22,1.24*f2/x2,1.2*(f2*0.48+z2*0.85));if(!q1&&!g1)k2=Z==="relation/21716245"?320:135;let L2=R0(Z)||(d?.length?R0(d[0].id):null);if(L2?.phone&&Q.clientWidth<Q.clientHeight)L2={...L2,...L2.phone};let N8=!L2&&q1&&!d?c8(Z):null,J8=L2?L2.azimuth:N8?N8[2]:q1||g1?0:H($1.getAzimuthalAngle()),X8=L2?L2.tilt:q1||g1?b0:Math.min(45,90-H($1.getPolarAngle())),C8=L2?.look||L2?.front||(N8?N8.slice(0,2):null);if(L2)k2=Math.max(k2,30);if(L2?.extent)k2=L2.extent;let z8=l1;if((q1||g1)&&!F){let Y8=[Z2?.surfaces(),r1?.surfaces()].filter(Boolean);c2=Y8.length<2||N8===void 0?{id:Z}:null;let g8=R6({meshes:Y8,...a8()},(p1[0]+p1[3])/2,(p1[2]+p1[5])/2,Math.min(260,Math.max(90,k2*1.6)),new Set([Z,...(d||[]).map((o8)=>o8.id)])),l8=!!(L2||N8);if(!l8&&q1)J8=(p1[3]-p1[0]>=p1[5]-p1[2]?[0,180]:[-90,90]).map((h8)=>[h8,T3(g8,p1,h8,X8,!1)+(h8===0||h8===-90?0:0.04)]).sort((h8,I3)=>h8[1]-I3[1])[0][0];let q8=L2?.tilt<t3,e8=q8?{azimuth:J8,pitch:Math.max(x0,X8)}:S6(g8,p1,J8,K(X8,t3,a3),{turn:!0,maxPitch:a3,turnLimit:L2?30:l8?45:90,trees:!l8,entrance:C8});if(Math.abs(e8.azimuth-J8)>20)C8=null;J8=e8.azimuth,X8=e8.pitch;let k8=x(),W8=j6(p1,J8,X8,{entrance:C8,aspect:Q.clientWidth/Q.clientHeight,free:k8.free,shift:(k8.bottom-k8.top)/2/k8.height,extent:L2?.extent||0,least:L2?30:22,low:L2?.low,wall:L2?.wall,...t8(L2,q1&&!d,X8)});if(window.__orbit)window.__orbit.focus={id:Z,azimuth:J8,pitch:X8,...W8};k2=W8.extent,z8=new D2.Vector3(...W8.target);let D3=L2?.look?L2.front:W8.entrance;n1.focusPin=L2?.front?{id:Z,pt:new D2.Vector3(D3[0],p1[4]+1.3,D3[1])}:null;let S3=T3(g8,p1,J8,X8,!0,W8.entrance);if(q8||S3-T3(g8,p1,J8,X8,!1,W8.entrance)>0.05){let o8=D(J8);X2={id:Z,x:W8.entrance[0],z:W8.entrance[1],dx:Math.sin(o8),dz:Math.cos(o8),r:q8?K(0.45*W8.extent*Q.clientWidth/Q.clientHeight,4,40):K(0.3*W8.width,4,14),tx:W8.target[0],tz:W8.target[2],...q8?{back:6}:{},length:K((q8?20:16)/Math.tan(D(X8)),25,q8?80:60)},t1.cut(X2)}}if(m2(z8,J8,X8,k2,Math.min(t3,X8)),c2)c2.view=y.position.clone(),c2.zoom=y.zoom}let J1=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],E1=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],G=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],q=()=>Q.clientWidth<Q.clientHeight||Q.clientHeight<600;function x(){let Z=Q.getBoundingClientRect(),T=0,d=0;for(let q1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let g1=q1.getBoundingClientRect();if(!g1.height||g1.bottom<Z.top||g1.top>Z.bottom)continue;if((g1.top+g1.bottom)/2-Z.top<Z.height/2){if(!q1.matches(".location")||q()&&g1.width>0.35*Z.width)T=Math.max(T,g1.bottom-Z.top)}else d=Math.max(d,Z.bottom-g1.top)}if(!P.hidden){let q1=P.getBoundingClientRect(),g1=parseFloat(getComputedStyle(P).translate.split(" ")[1])||0;if(q1.height&&q1.width>0.5*Z.width)d=Math.max(d,Z.bottom-(q1.top-g1)+10)}return{height:Z.height,top:T,bottom:d,free:K((Z.height-T-d)/Z.height,0.45,1)}}function h(Z,{pitch:T,from:d,to:q1,prefer:g1,side:l1,cost:p1,depth:x2=1.06}){let f2=Q.clientWidth/Q.clientHeight,z2=D(T),k2=null,{height:L2,top:N8,bottom:J8,free:X8}=x();for(let e8=d;e8<=q1;e8+=5){let k8=D(e8),W8=[Math.sin(k8)*Math.cos(z2),Math.sin(z2),Math.cos(k8)*Math.cos(z2)],D3=[Math.cos(k8),-Math.sin(k8)],S3=[W8[1]*-Math.sin(k8),W8[2]*Math.cos(k8)-W8[0]*-Math.sin(k8),-W8[1]*Math.cos(k8)],o8=1/0,h8=-1/0,I3=1/0,x3=-1/0;for(let[l0,o0]of Z){let n0=l0*D3[0]+o0*D3[1],i0=l0*S3[0]+o0*S3[2];o8=Math.min(o8,n0),h8=Math.max(h8,n0),I3=Math.min(I3,i0),x3=Math.max(x3,i0)}let c0=Math.max((x3-I3)*x2/X8,(h8-o8)*l1/f2),d0=c0*(1+p1*Math.abs(e8-g1));if(!k2||d0<k2.cost)k2={a:e8,cost:d0,extent:c0,cx:(o8+h8)/2,cy:(I3+x3)/2,xs:D3,up:S3}}let{xs:C8,up:z8,cx:Y8}=k2,g8=k2.cy+(N8-J8)/2/L2*k2.extent,l8=C8[0]*z8[2]-C8[1]*z8[0],q8=new D2.Vector3((Y8*z8[2]-C8[1]*g8)/l8,0,(C8[0]*g8-Y8*z8[0])/l8);m2(q8,k2.a,T,k2.extent)}function A1(){if(c(""),q()){h([...E1,...G],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Z=Q.clientWidth/Q.clientHeight;h(J1,{pitch:59,from:-40,to:50,prefer:10,side:Z<1?1.1:1.04,cost:Z<1?0.001:0.003})}function v1(){let Z=new URLSearchParams(location.hash.slice(1)),T=b1[Z.get("place")]||Z.get("place"),d=x6(location.hash);if(d)J0(d,"override"),Z8.source="override";if(Z.get("detail")==="lean"||Z.get("detail")==="full")g6(Z.get("detail")==="lean");M1.restore(Z);let q1=Z.get("at")?.split(",").map(Number),g1=Z.get("orbit")?.split(",").map(Number);if(q1?.length===3&&g1?.length===3&&[...q1,...g1].every(Number.isFinite)&&g1[2]>0){c(E.has(T)?T:""),m2(new D2.Vector3(K(q1[0],g.info.bounds[0],g.info.bounds[2]),K(q1[1],-10,100),K(q1[2],g.info.bounds[1],g.info.bounds[3])),g1[0],g1[1],g1[2],K(g1[1],x0,20));return}if(Z.get("view")==="avenue"){u1("avenue");return}if(Z.get("view")==="thu"){u1("thu");return}if(Z.get("view")==="pku"){u1("pku");return}if(Z.get("view")==="all"){A1();return}if(E.has(T)){O8(T);return}A1()}function u1(Z){if(c(""),Z==="all"){A1();return}if(Z==="avenue"){m2(new D2.Vector3(575,0,-950),0,64,Math.max(3470,850*Q.clientHeight/Q.clientWidth));return}if(q()){let T=Q.clientWidth<Q.clientHeight;if(Z==="thu")h(G,{pitch:55,from:-25,to:25,prefer:10,side:T?0.92:1.06,cost:0.002});else h(E1,{pitch:T?60:55,from:-10,to:40,prefer:20,side:T?0.8:1.1,cost:0.002});return}if(Z==="thu")m2(new D2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*Q.clientHeight/Q.clientWidth));else m2(new D2.Vector3(-130,0,0),38,53,Math.max(1680,2540*Q.clientHeight/Q.clientWidth))}Y("campus-view").onchange=(Z)=>{u1(Z.target.value),Z.target.value=""},i.onChange(h1),g.onChange(h1),j1.add(i.mesh,g.mesh);let A2=0;function s1(){if(A2++,M?.(A2===2?96:85,A2===2?"正在绘制首帧":"正在组装校园建筑"),A2===2){if(M1.invalidate(),f1=!0,c2&&s===c2.id&&c2.view?.equals(y.position)&&y.zoom===c2.zoom)O8(c2.id)}P2(),h1()}Z2=g0(H1,V1,h1,s1,j,i.thematic,"art/3d/",_,(Z)=>E.get(Z)?.name),r1=g0(H1,Q1,h1,s1,j,g.thematic,"art/tsinghua/",_,(Z)=>E.get(Z)?.name);for(let[Z,T]of[[Z2,I1],[r1,b]])for(let d of T.models)if(d.outside)Z.replace(d.id,!0);if(O2=A6(H1,[{campus:"pku",models:I1.models,architecture:Z2},{campus:"thu",models:b.models,architecture:r1}],P1.height,h1,()=>M1.recast()),Q2=v6(j1,[{campus:"pku",architecture:Z2},{campus:"thu",architecture:r1}],P1.height,h1),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:Z2,thuArchitecture:r1,landmarks:O2,streetLife:Q2,scene:j1,camera:y,terrain:P1.height,catalogs:[I1,b]};Y2=s5(j1,i,h1,P1.height,K1,g.thematic);let U2=T5();B=R5(j1,g,U2,h1),z5(Y2.roads,P1.height,g.info.bounds,g,j5(),h1),Promise.allSettled([K1.heavy,U2,t1.loaded]).then(E5);let j2,C2=new Promise((Z)=>{j2=Z});Promise.all([y3,C2]).then(()=>{let Z=[Z2,r1].filter((T)=>T.inView(y)).map((T)=>T.requestAppearance());return Promise.allSettled(Z)}).then(O5),M?.(74,"正在组装校园建筑");{let Z=new D2.WebGLRenderTarget(1,1);R.setRenderTarget(Z),R.compileAsync(j1,y).catch(()=>{}).finally(()=>Z.dispose()),R.setRenderTarget(null)}let S2=Y("zone-legend"),o2=Y("zone-list"),D8=[[i,Y2.data.districts],[g,g.info.districts]].flatMap(([Z,T])=>T.map((d,q1)=>{let g1=[1,3,5].map((p1)=>parseInt(d.color.slice(p1,p1+2),16)/255);Z.thematic.zoneColors.value[q1].set(...g1);let l1=document.createElement("button");return l1.type="button",l1.textContent=d.name,l1.style.setProperty("--zone",d.color),o2.append(l1),l1.setAttribute("aria-pressed","false"),l1.onclick=()=>{o2.querySelectorAll("button").forEach((L2)=>L2.setAttribute("aria-pressed",String(L2===l1))),i.set("activeZone",-1),g.set("activeZone",-1),Z.set("activeZone",q1+1),c("");let[p1,x2,f2,z2]=d.bounds,k2=new D2.Vector3((p1+f2)/2,P1.height(...d.center),(x2+z2)/2);m2(k2,0,64,Math.max((f2-p1)*Q.clientHeight/Q.clientWidth,z2-x2)*1.28+35)},{name:d.name,pt:new D2.Vector3(d.center[0],P1.height(...d.center)+2,d.center[1])}}));function r2(){P1.set("activeZone",0),o2.querySelectorAll("button").forEach((Z)=>Z.setAttribute("aria-pressed","false")),A1()}Y("drive-arrows").onchange=(Z)=>{Y2.guide.visible=Z.target.checked,B.guide.visible=Z.target.checked,h1()},Y("zone-all").onclick=r2,Y("districts").onchange=(Z)=>{let T=Z.target.checked;if(S2.hidden=!T,P1.set("districtView",T),n1.zones=T?D8:null,T)r2();t2(),h1()};let A8=new D2.BufferGeometry,B8=[];for(let[Z,T]of p.points)B8.push(Z,P1.height(Z,T)+0.15,T);A8.setAttribute("position",new D2.Float32BufferAttribute(B8,3));let j8=new D2.Points(A8,new D2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));j8.visible=!1,j8.renderOrder=3,j1.add(j8),new ResizeObserver(()=>{C(),g2()}).observe(Q),V8(()=>{g2(),P2(),h1()});function E8(Z,T=0){m2($1.target.clone(),H($1.getAzimuthalAngle())+Z,90-H($1.getPolarAngle())+T,O1(),90-H($1.maxPolarAngle))}function h2(Z){y.zoom=K(y.zoom*Z,$1.minZoom,$1.maxZoom),y.updateProjectionMatrix(),$1.update(),F2()}O.onchange=()=>{let Z=O.value;if(Y("find-place").value)Y("find-place").value="",G3();Z?O8(Z):A1()},Y("fit").onclick=A1,Y("north").onclick=()=>E8(-H($1.getAzimuthalAngle())),Y("plus").onclick=()=>h2(1.35),Y("minus").onclick=()=>h2(0.7407407407407407),Y("turn-left").onclick=()=>E8(-45),Y("turn-right").onclick=()=>E8(45);let d1=Y("map-layers"),w2=Y("layers-button"),L8;function u8(Z){if(p3(d1,w2,Z),!Z)return;let T=E.get(s),d=Y("place-evidence");if(d.replaceChildren(),!T?.source)return;L8??=fetch("data/appearance-references.json").then((q1)=>{if(!q1.ok)throw Error(q1.status);return q1.json()}).catch(()=>{return L8=null,{}}),L8.then((q1)=>{let g1=q1[T.id];if(!g1||s!==T.id||d1.hidden||!d.isConnected)return;let l1=document.createElement("p");if(l1.textContent=g1.note+" ",g1.url){let p1=document.createElement("a");p1.href=g1.url,p1.target="_blank",p1.rel="noreferrer",p1.textContent="复核资料",l1.append(p1)}d.querySelector("[data-appearance]")?.remove(),l1.dataset.appearance="",d.append(l1)}),d.append(document.createTextNode(T.name+(T.heightNote?" · "+T.heightNote:"")+"。"+(T.formNote||"")+" "));for(let[q1,g1]of[[T.source,"位置来源"],[T.guide,T.heightNote?"标高依据":"校方导览"],[T.formSource,"立面资料"]]){if(!q1||!/^https?:/.test(q1))continue;let l1=document.createElement("a");l1.href=q1,l1.target="_blank",l1.rel="noreferrer",l1.textContent=g1,d.append(l1," ")}}w2.onclick=()=>u8(w2.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Z)=>{if(!d1.hidden&&!d1.contains(Z.target)&&!w2.contains(Z.target)&&!(h3()&&Z.target.closest("#orbit-canvas,#pins"))&&!Z.target.closest(".zoom,.orientation"))u8(!1)}),w2.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")u8(!1)}),d1.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")u8(!1),w2.focus()});function t2(){let Z=Number(Y("basemap").value),T=Z===0,d=T&&!n1.contours;Y("terrain-note").hidden=!n1.contours,n1.flat=!d,M1.physical(d&&!Y("districts").checked&&!d1.querySelector("[data-layer=canopyHeights]").checked&&!d1.querySelector("[data-layer=compareWater]").checked),P1.set("baseline",Z),H1.visible=d;let q1=d1.querySelector("[data-layer=roads]").checked;if(Y2.roads.visible=T&&q1,B.roads.visible=d&&q1,Y2.sports.visible=T,B.sports.visible=d,t1.group.visible=d&&Y("trees").checked,Y("trees").disabled=!d,Y("outline-control").hidden=T,Y("baseline-credit").hidden=T,Y("raster-credit").hidden=T,Y("raster-credit").textContent=Z===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Z===3)Y("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Z===1)Y("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Z===2)Y("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";h1()}Y("source-photo").addEventListener("click",()=>{let{x:Z,z:T}=$1.target,d=Math.max(55,Math.min(650,O1()*0.54)),q1=[116.304+(Z-d)/85403.82,39.992-(T+d)/111034.48,116.304+(Z+d)/85403.82,39.992-(T-d)/111034.48],g1=new URLSearchParams({bbox:q1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});Y("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+g1}),Y("imagery-link").addEventListener("click",()=>{let{x:Z,z:T}=$1.target,d=new URL("https://www.arcgis.com/apps/mapviewer/index.html");d.search=new URLSearchParams({basemap:"satellite",center:[116.304+Z/85403.82,39.992-T/111034.48].map((q1)=>q1.toFixed(6)).join(","),level:"18"}),Y("imagery-link").href=d.href}),Y("basemap").onchange=t2,Y("outlines").onchange=(Z)=>{P1.set("outlines",Z.target.checked),h1()},Y("trees").onchange=t2,Y("name-density").onchange=(Z)=>{n1.density=Z.target.value,h1()},Y("history-trees").onchange=(Z)=>{j8.visible=Z.target.checked,Y("history-legend").hidden=!j8.visible,h1()},Y("coordinates").onchange=(Z)=>{n1.coordinates=Z.target.checked,Y("ground-readout").hidden=!Z.target.checked,Y("map-centre").hidden=!Z.target.checked,h1()},Y("laser-points").onchange=(Z)=>{n1.laser=Z.target.checked,h1()};for(let Z of d1.querySelectorAll("[data-layer]"))Z.onchange=()=>{let T=Z.dataset.layer;if(P1.set(T,Z.checked),T==="roads")Y2.roads.visible=Z.checked&&Number(Y("basemap").value)===0,B.roads.visible=Y2.roads.visible&&!n1.contours;if(T==="contours")n1.contours=Z.checked,Y("height-legend").hidden=!Z.checked,t2();if(T==="canopyHeights"||T==="compareWater")t2();if(T==="canopyHeights")Y("canopy-legend").hidden=!Z.checked;if(T==="compareWater")Y("water-legend").hidden=!Z.checked;h1()};Y("contour-step").onchange=(Z)=>{n1.interval=Number(Z.target.value),P1.set("interval",n1.interval),d1.querySelector("[data-layer=contours]").checked=!0,P1.set("contours",!0),n1.contours=!0,Y("height-legend").hidden=!1,t2(),h1()};let e2=Y("find-place"),d8=[...O.options].filter((Z)=>Z.value),Q3=new Map(d8.map((Z)=>[Z.value,Z])),c6=(Z)=>!!J3.find((T)=>T.place===Z||T.replaces.includes(Z)||T.clip?.model===Z)||!!E.get(Z)?.members?.some((T)=>J3.some((d)=>d.replaces.includes(T))),d6=p6(d8.map((Z)=>E.get(Z.value)||{id:Z.value,name:Z.textContent}),{landmark:c6,featured:(Z)=>I2.has(Z.id)||!!Z.major,locate:(Z)=>{let T=T1.get(Z.id),d=T?T.origin:R2.anchor(Z);return T?[d[0],d[2]]:[d.x,d.z]}}),l6=(Z,T,d)=>{let q1=!1;for(let g1=0,l1=Z.length-1;g1<Z.length;l1=g1++){let[p1,x2]=Z[g1],[f2,z2]=Z[l1];if(x2>d!==z2>d&&T<(f2-p1)*(d-x2)/(z2-x2)+p1)q1=!q1}return q1},o6=()=>{let{x:Z,z:T}=$1.target;return{campus:l6(G,Z,T)?"thu":"pku",at:[Z,T]}},y0={thu:"清华",pku:"北大"},U3=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),$8=Y("place-matches"),Z0=new Map(d8.map((Z)=>[Z,Z.parentElement])),g3=!1;function u0(Z){if(!Z)return;if(e2.value="",$8.hidden=!0,G3(),O8(Z.value),e2.blur(),$8.contains(document.activeElement))Q.focus({preventScroll:!0})}function G3(){let Z=e2.value.trim().toLowerCase(),T=o6(),d=Z?d6(Z,T).map((g1)=>Q3.get(g1.id)):d8,q1=Z?[]:W1().map((g1)=>Q3.get(g1)).filter(Boolean);if(!$8.hidden)$8.hidden=!Z&&!q1.length;if((Z||q1.length)&&document.activeElement===e2){$8.replaceChildren();let g1=new Map;if(!Z)g1.set("最近",q1);for(let l1 of Z?d.slice(0,8):[]){let p1=E.get(l1.value)?.campus==="thu"?"thu":"pku",x2=Z0.get(l1).label,f2=p1===T.campus||x2.includes(y0[p1])?x2:x2+" · "+y0[p1];if(!g1.has(f2))g1.set(f2,[]);g1.get(f2).push(l1)}for(let[l1,p1]of g1){let x2=document.createElement("div");x2.className="match-section",x2.setAttribute("role","presentation"),x2.textContent=l1,$8.append(x2);for(let f2 of p1){let z2=document.createElement("button");z2.type="button",z2.title=f2.textContent,z2.setAttribute("aria-label",f2.textContent+"，"+l1);let k2=document.createElement("i"),L2=document.createElement("span"),N8=document.createElement("b");k2.className="match-glyph",k2.setAttribute("aria-hidden","true"),k2.innerHTML=Z5(f2.textContent,Z0.get(f2).label),N8.textContent=f2.textContent,L2.append(N8),z2.append(k2,L2),z2.onclick=()=>u0(f2),$8.append(z2)}}if(Z&&!d.length){let l1=document.createElement("p");l1.textContent="没有匹配的地点",$8.append(l1)}if(!U3.matches){let l1=e2.closest(".location");$8.style.top=l1.offsetTop+l1.offsetHeight+8+"px",$8.style.left=l1.offsetLeft+"px",$8.style.width=Math.max(l1.offsetWidth,340)+"px"}$8.hidden=!1}if(!U3.matches||g3){if(Z||g3){for(let g1 of V2.values())g1.replaceChildren();for(let g1 of U3.matches?d8:d)Z0.get(g1).append(g1)}g3=!!Z&&!U3.matches,O.options[0].textContent=Z&&!d.length?"没有匹配的地点":"浏览校园",O.value=g3?"":s}return d[0]}function h0(){if(U3.matches&&document.activeElement===e2)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",h0),e2.onfocus=()=>{h0(),G3()},e2.oninput=G3,e2.onkeydown=(Z)=>{if(Z.isComposing)return;if(Z.key==="Enter")u0(G3()),Z.preventDefault();if(Z.key==="ArrowDown"&&!$8.hidden)Z.preventDefault(),$8.querySelector("button")?.focus();if(Z.key==="Escape")$8.hidden=!0,e2.blur()};let p0=(Z)=>{if(!$8.contains(Z.relatedTarget)&&Z.relatedTarget!==e2)$8.hidden=!0};e2.addEventListener("focusout",p0),$8.addEventListener("focusout",p0),$8.onkeydown=(Z)=>{if(Z.key==="Escape"){e2.focus(),$8.hidden=!0;return}if(Z.key==="ArrowDown"||Z.key==="ArrowUp"){Z.preventDefault();let T=[...$8.querySelectorAll("button")],d=T.indexOf(Z.target);(Z.key==="ArrowDown"?T[d+1]:T[d-1]||e2)?.focus()}},U3.addEventListener("change",()=>{$8.hidden=!0,G3()});let Z3=null;I.addEventListener("pointerdown",(Z)=>{Z3=Z.isPrimary&&Z.button===0&&!Z.shiftKey?[Z.clientX,Z.clientY]:null}),I.addEventListener("pointercancel",()=>Z3=null),I.addEventListener("pointermove",(Z)=>{if(Z3&&Math.hypot(Z3[0]-Z.clientX,Z3[1]-Z.clientY)>4)Z3=null});function m0(Z,T){if(!f1||!H1.visible)return;let d=I.getBoundingClientRect();z.set((Z-d.left)/d.width*2-1,1-(T-d.top)/d.height*2),A.setFromCamera(z,y);let q1=[Z2.pick(A),r1.pick(A),O2.pick(A)].filter(Boolean).sort((g1,l1)=>g1.distance-l1.distance)[0];if(q1)O8(q1.id)}I.addEventListener("pointerup",(Z)=>{if(Z3)m0(Z.clientX,Z.clientY);Z3=null});let n6=t0(I,{read:()=>({x:$1.target.x,z:$1.target.z,heading:H($1.getAzimuthalAngle()),pitch:90-H($1.getPolarAngle()),span:O1()}),apply:(Z)=>m2(new D2.Vector3(Z.x,$1.target.y,Z.z),Z.heading,Z.pitch,Z.span),limits:()=>({min:200/$1.maxZoom,max:200/$1.minZoom}),fixed:()=>F,start:()=>$1.dispatchEvent({type:"start"}),end:()=>$1.dispatchEvent({type:"end"}),pick:m0});return window.addEventListener("keydown",(Z)=>{if(!_()||Z.target.closest?.("select,input,a,button")||Z.ctrlKey||Z.metaKey)return;switch(Z.key){case"ArrowLeft":E8(-10);break;case"ArrowRight":E8(10);break;case"ArrowUp":E8(0,5);break;case"ArrowDown":E8(0,-5);break;case"+":case"=":h2(1.25);break;case"-":h2(0.8);break;case"Home":A1();break;default:return}Z.preventDefault()}),I.addEventListener("webglcontextlost",(Z)=>{Z.preventDefault(),S.lose()}),I.addEventListener("webglcontextrestored",()=>S.restore()),{resume(Z){let T=new URLSearchParams(location.search).get("pixel")==="1",d=T&&new URLSearchParams(location.search).get("panel")==="weather"&&(!G2||Z);F=T,$1.enableRotate=!F,$.classList.toggle("fixed-projection",F),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",F);for(let g1 of $.querySelectorAll("nav a"))if(g1.dataset.resume===(F?"pixel":"orbit"))g1.setAttribute("aria-current","page");else g1.removeAttribute("aria-current");if(F)c1(!1);else c1(Y("rotate-mode").getAttribute("aria-pressed")==="true");if(Y("north").disabled=F,F)document.title="云上校园 · 等距模式";if(clearTimeout(E2),M1.resume(),C(),g2(),!G2)m2(new D2.Vector3,40,34,320),G2=!0,Z=!0;if(Z)v1();if(j2(),d&&Y("env-panel").hidden)Y("env-button").click();J2(),P2(),h1()},suspend(){if(n6.cancel(),M1.suspend(),clearTimeout(E2),E2=setTimeout(()=>N1.release(),1e4),N.release(),clearTimeout(i1),M2=!1,$.classList.remove("manipulating"),O2?.motion(!1),M1.motion(!1),clearTimeout(_1),clearTimeout(X1),X1=0,cancelAnimationFrame(a1),a1=0,u8(!1),Y("env-button").getAttribute("aria-expanded")==="true")Y("env-button").click()},flush:J2}}export{c$ as mountOrbit};
