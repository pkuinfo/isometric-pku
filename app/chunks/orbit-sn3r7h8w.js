import{a as J3,b as B5,c as m6,d as c6,e as d6,f as l6,g as o6}from"./app-mnbkwz3q.js";import{la as t3,ma as R8,na as l2,oa as p6}from"./app-hfxnr8w7.js";import{pa as D0,qa as u5,ra as x3,sa as M3,ua as W3,va as I0}from"./app-3k7vrh9e.js";import{Ja as m3,Ka as P3,La as K8,Ma as h2,Na as y6,Oa as K0,Pa as W8,Qa as u6,Ra as h6,Ta as c3}from"./app-08rsww6v.js";import{oc as Q1}from"./app-0339bg10.js";function $5($,J){let X=J.info.offsets[$.id]??J.height($.origin[0],$.origin[2]),[N,_,Y,V,Q,W]=$.bounds;if((V-N)*(W-Y)<30&&Q-_<8){let G=[0,0.5,1].flatMap((K)=>[0,0.5,1].map((I)=>J.height(N+(V-N)*K,Y+(W-Y)*I))),O=_+X-Math.max(...G);if(O>0.15)X-=O}return X}function J5($,J,X,N,_){let Y=X.heading*Math.PI/180,V=X.span/_,Q=($-N/2)*V,W=(J-_/2)*V/Math.sin(X.pitch*Math.PI/180);return[Q*Math.cos(Y)+W*Math.sin(Y),W*Math.cos(Y)-Q*Math.sin(Y)]}function Z5([$,J]){let X=J.x-$.x,N=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(X,N)),angle:Math.atan2(N,X)}}function t6($,J,X){if(X)return"transform";let[N,_]=J.map((Q,W)=>({x:Q.x-$[W].x,y:Q.y-$[W].y})),Y=Math.hypot(N.x+_.x,N.y+_.y)/2,V=Math.hypot(N.x-_.x,N.y-_.y)/2;if(Y>=5&&Y>V*1.4&&N.x*_.x+N.y*_.y>0)return"orbit";if(V>=5)return"transform";return null}function e6($,J,X,N,_,Y,V,Q){let W={...$},G=J[0],O=X[0];if(X.length===2){if(G=Z5(J),O=Z5(X),N==="orbit")return W.heading-=(O.x-G.x)*0.3,W.pitch=Math.max(20,Math.min(65,$.pitch-(O.y-G.y)*0.22)),W;W.span=Math.min(Q.max,Math.max(Q.min,$.span*G.distance/O.distance));let B=O.angle-G.angle;if(!_)W.heading+=Math.atan2(Math.sin(B),Math.cos(B))*180/Math.PI}let K=J5(G.x,G.y,$,Y,V),I=J5(O.x,O.y,W,Y,V);return W.x+=K[0]-I[0],W.z+=K[1]-I[1],W}function K5($,{read:J,apply:X,limits:N,fixed:_,start:Y,end:V,pick:Q}){let W=new Map,G=[],O=[],K=null,I=null,B=0,M=()=>Array.from(W.values());function q(){if(cancelAnimationFrame(B),B=0,!W.size||W.size>2)return;let A=M();if(A.every((S,c)=>S.x===G[c].x&&S.y===G[c].y))return;if(A.length===2){let S=t6(O,A,_());if(S)K=S,O=A;if(!K)return}if(A.length===1&&I)return;X(e6(J(),G,A,K,_(),$.clientWidth,$.clientHeight,N())),G=A}function L(){G=M(),O=G,K=null}function j(A){let S=$.getBoundingClientRect();return{x:A.clientX-S.left,y:A.clientY-S.top}}function D(A){if(A.pointerType!=="touch")return;A.stopImmediatePropagation(),q();let S=j(A);if(I=W.size===0?S:null,!W.size)Y();W.set(A.pointerId,S),$.setPointerCapture(A.pointerId),L()}function F(A){if(!W.has(A.pointerId))return;A.stopImmediatePropagation();let S=j(A);if(I&&Math.hypot(I.x-S.x,I.y-S.y)>4)I=null;if(W.set(A.pointerId,S),!B)B=requestAnimationFrame(q)}function k(A){if(!W.has(A.pointerId))return;if(A.stopImmediatePropagation(),A.type==="pointerup")F(A);else I=null;if(q(),W.delete(A.pointerId),L(),!W.size){if(V(),I)Q(A.clientX,A.clientY)}I=null}function R(){cancelAnimationFrame(B),B=0,I=null;let A=[...W.keys()];W.clear(),L();for(let S of A)if($.hasPointerCapture(S))$.releasePointerCapture(S);if(A.length)V()}for(let[A,S]of Object.entries({pointerdown:D,pointermove:F,pointerup:k,pointercancel:k,lostpointercapture:k}))$.addEventListener(A,S,!0);return window.addEventListener("blur",R),{cancel:R}}import*as a2 from"three";var B3=[-2700,-4200,4400,2400];import*as m2 from"three";var x1={envSun:{value:new m2.Vector3(0,1,0)},envBeam:{value:new m2.Vector3(1,1,1)},envSky:{value:new m2.Vector3(0.7,0.7,0.7)},envGround:{value:new m2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new m2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLandMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new m2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new m2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new m2.Vector4},envPhenology:{value:new m2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new m2.Vector3},envGlow:{value:new m2.Vector3},envFocus:{value:new m2.Vector3},envEye:{value:new m2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new m2.Matrix4},envNearInfo:{value:new m2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new m2.Matrix4},envTopInfo:{value:new m2.Vector4(640,200,0,0)},envHeightMask:{value:0}},J7=[0.085,0.16,0.33],Z7=[0.05,0.06,0.07];function Y0($,J){let X=Math.max($,-3),N=1/(Math.sin(X*Math.PI/180)+0.15*Math.pow(X+3.885,-1.253));return J7.map((_,Y)=>Math.exp(-(_+Z7[Y]*(1+4*J))*N))}var X5=($,J,X)=>{return $=Math.min(1,Math.max(0,($-J)/(X-J))),$*$*(3-2*$)},Q0=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function V0({alt:$,cloud:J,rain:X,snow:N,haze:_,day:Y,twilight:V,daylight:Q}){let W=(h,v)=>Math.exp(-(((Y-h)/v)**2)),G=W(205,60),O=W(15,50)+W(365,50),K=0.08+0.1*G-0.03*O+0.6*_+0.15*X,I=Y0(60,K),B=Y0(Math.max($,-1),K).map((h,v)=>(h/I[v])**0.6),M=Y0(Math.max($,6),K).map((h,v)=>(h/I[v])**0.6),q=Q0(M),L=[1.42,0.88,0.47],j=1-X5($,-1,7),D=M.map((h,v)=>h/q*(1-j)+L[v]*j),F=X5($,-1,0.6),k=Math.max(Q0(B),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),R=0.92+0.06*Q,A=D.map((h)=>R*h*k*F*(1-J*0.94)),S=J*V*(0.3+0.08*Q-0.07*X+0.06*N),c=(0.72-0.14*Q*(1-J))*(1-J)+J,b=[(0.46+0.1*V+0.3*Q)*c+S,(0.55+0.09*V+0.255*Q)*c+S*0.97,(0.69+0.03*V+0.22*Q)*c+S*0.9],r=Q0(b),M1=Math.min(1,K*0.9+_*0.6);b=b.map((h,v)=>h*(1-M1)+r*[1.03,1,0.96][v]*M1);let o=b.map((h,v)=>h*[0.7,0.66,0.56][v]+A[v]*0.16*[1,0.96,0.88][v]);return{beam:A,sky:b,ground:o}}function Y5($,J,X){let N=null,_=0,Y=new m2.OrthographicCamera;Y.layers.set(2);let V=new m2.Color(16777215);return{render(Q,W,G,O){if(_!==G)N?.dispose(),N=new m2.WebGLRenderTarget(G,G,{minFilter:m2.NearestFilter,magFilter:m2.NearestFilter,generateMipmaps:!1}),_=G;let K=new m2.Box3().setFromPoints(W),I=K.getCenter(new m2.Vector3);Y.position.set(I.x,K.max.y+10,I.z),Y.up.set(0,0,-1),Y.lookAt(I.x,K.min.y,I.z),Y.updateMatrixWorld();let B=Math.max(K.max.x-K.min.x,K.max.z-K.min.z);Object.assign(Y,{left:-B/2,right:B/2,top:B/2,bottom:-B/2,near:1,far:K.max.y-K.min.y+20}),Y.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),J.envTopInfo.value.set(B,Y.far-Y.near,0,0);let{background:M,overrideMaterial:q}=Q,L=$.getRenderTarget();Q.background=V,Q.overrideMaterial=X;let j=(D)=>{$.setRenderTarget(D),$.render(Q,Y)};if(O)O(N,j);else j(N);$.setRenderTarget(L),Q.overrideMaterial=q,Q.background=M,J.envTop.value=N.texture},dispose(){N?.dispose(),J.envTop.value=null}}}var Z8=`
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
  vec2 span=vec2(${B3[2]-B3[0]}.0,${B3[3]-B3[1]}.0);
  vec2 uv=(p.xz-vec2(${B3[0]}.0,${B3[1]}.0))/span;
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
`;var K7=40;function Q5($,J,X){let N=new a2.Scene,_=new a2.Camera,Y=new a2.Frustum,V=new a2.Matrix4,Q=J.map(([F,k])=>new a2.Box3(new a2.Vector3(F,-12,k),new a2.Vector3(F+64,20,k+64))),W=matchMedia("(prefers-reduced-motion: reduce)"),G={...x1,frame:{value:null},crop:{value:new a2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new a2.Matrix4},upUV:{value:new a2.Vector2},ceiling:{value:1},texel:{value:new a2.Vector2(1,1)}},O=new a2.Vector4,K=new a2.ShaderMaterial({uniforms:G,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),I=new a2.Mesh(new a2.PlaneGeometry(2,2),K);I.frustumCulled=!1,N.add(I);let B,M;function q(){clearTimeout(B),cancelAnimationFrame(M)}function L(){if(document.hidden||!G.frame.value)return;if(G.seconds.value=performance.now()/1000,$.render(N,_),G.waves.value>0&&!W.matches)B=setTimeout(()=>{M=requestAnimationFrame(L)},40)}function j(F){return F.updateMatrixWorld(),Y.setFromProjectionMatrix(V.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse)),Q.some((k)=>Y.intersectsBox(k))}function D(){if(q(),!document.hidden)X()}return W.addEventListener("change",D),document.addEventListener("visibilitychange",D),{reach(F){return F.updateMatrixWorld(),O.set(0,1,0,0).applyMatrix4(F.matrixWorldInverse),2*K7*Math.abs(O.y)},eligible(F){return!W.matches&&!document.hidden&&j(F)},present(F,k,R){q(),G.frame.value=k.texture,G.crop.value.copy(k.crop),G.ceiling.value=k.ceiling??1;let A=k.texture.image;if(A?.width)G.texel.value.set(1/A.width,1/A.height);G.waves.value=R,G.toWorld.value.multiplyMatrices(F.matrixWorld,F.projectionMatrixInverse),O.set(0,1,0,0).applyMatrix4(F.matrixWorldInverse).applyMatrix4(F.projectionMatrix),G.upUV.value.set(O.x*0.5,O.y*0.5),L()},stop:q,release(){q(),G.frame.value=null}}}var v8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",X7={gate:v8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:v8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:v8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:v8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:v8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:v8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:v8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:v8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:v8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:v8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:v8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:v8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:v8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},Y7=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function Q7($="",J=""){for(let X of[$,J])for(let[N,_]of Y7)if(_.test(X))return N;return"pin"}function V5($,J){return X7[Q7($,J)]}function H5($,J,X){let[N,_,Y,V]=B5.bounds,Q=360,W=J.getAzimuthalAngle(),G=J.getPolarAngle(),O=Math.sin(W),K=Math.cos(W),I=Math.max(0.1,Math.cos(G)),B=Math.sin(G)/I,M=($.right-$.left)/($.top-$.bottom),q=M*Math.abs(K)+Math.abs(O)/I,L=M*Math.abs(O)+Math.abs(K)/I,j=Math.min((Y-N-720)/q,(V-_-720)/L),D=Math.min(($.top-$.bottom)/$.zoom,j),F=J.target,k=(h,v,C)=>Math.max(v,Math.min(C,h));F.y=k(F.y,-10,100);let R=D*q/2,A=D*L/2,S=F.y*B*O,c=F.y*B*K;F.x=k(F.x,Math.max(X[0],N+360+R+S),Math.min(X[2],Y-360-R+S)),F.z=k(F.z,Math.max(X[1],_+360+A+c),Math.min(X[3],V-360-A+c));let b=D*0.65*B+500,r=Math.max(3600,b+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(r).add(F);let M1=($.top-$.bottom)/D,o=r+b+400;if(Math.abs($.zoom-M1)>0.0000000001||Math.abs($.far-o)>0.001)$.zoom=M1,$.far=o,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as E8 from"three";function N5($){let J=new E8.OrthographicCamera,X=new E8.Matrix4,N=new E8.Matrix4,_=new E8.Vector2,Y=new E8.Vector4,V={texture:null,crop:Y,drawn:!1,ceiling:1},Q=new Map,W=null,G="",O=!1,K=!1,I=!1,B=[0,0,0,0],M=[],q=new E8.Vector3;function L(D,F){let k=1/0,R=1/0,A=-1/0,S=-1/0;for(let c of M)for(let b=0;b<8;b++){q.set(b&1?c.max.x:c.min.x,b&2?c.max.y:c.min.y,b&4?c.max.z:c.min.z).applyMatrix4(N);let r=(q.x+1)/2*D,M1=(q.y+1)/2*F;k=Math.min(k,r),R=Math.min(R,M1),A=Math.max(A,r),S=Math.max(S,M1)}return k=Math.max(B[0],Math.floor(k)-2),R=Math.max(B[1],Math.floor(R)-2),A=Math.min(B[2],Math.ceil(A)+2),S=Math.min(B[3],Math.ceil(S)+2),A>k&&S>R?[k,R,A-k,S-R]:null}function j(D){X.copy(N).multiply(D.matrixWorld).multiply(D.projectionMatrixInverse);let F=X.elements;Y.set(F[0],F[5],(1+F[12]-F[0])/2,(1+F[13]-F[5])/2)}return{get damageDraw(){return Boolean(V.damageDraw)},invalidate(){O=!1,M.length=0},damage(D){if(!O)return;for(let F of D)M.push(F.clone())},get scissored(){return O&&I},fill(){if(!O||!I)return!1;return O=!1,K=!1,!0},release(){for(let D of Q.values())D.dispose();Q.clear(),W=null,G="",V.texture=null,O=!1},capture(D,F,k=1,R=4,A=0,S=!1){if(D.updateMatrixWorld(),$.getDrawingBufferSize(_),k<1)_.set(Math.max(1,Math.round(_.x*k)),Math.max(1,Math.round(_.y*k)));R=Math.min(R,$.capabilities.maxSamples);let c=k+"/"+R;if(c!==G)G=c,O=!1,W=Q.get(G)||null;V.drawn=!1;let b=0.87,r=Math.ceil(_.y*(1/b-1)/2),M1=A||S?Math.ceil(_.y*0.75):0,o=(D.top-D.bottom)/D.zoom/_.y,h=A?Math.min(r+M1,Math.max(r,Math.ceil(A/o))):0,v=_.x+2*Math.ceil(_.x*(1/b-1)/2),C=_.y+2*r+M1;if(!W){W=new E8.WebGLRenderTarget(v,C,{minFilter:E8.LinearFilter,magFilter:E8.LinearFilter,generateMipmaps:!1,samples:R}),Q.set(G,W);for(let[u,V1]of Q)if(Q.size>2&&V1!==W)V1.dispose(),Q.delete(u)}else if(W.width!==v||W.height!==C)W.setSize(v,C),O=!1;if(O)j(D);if(O)Y.z=Math.round(Y.z*v)/v,Y.w=Math.round(Y.w*C)/C;let e=Y.z*v,K1=Y.w*C,U1=e+Y.x*v,I1=Math.min(C,K1+Y.y*C+h),H1=16,R1=!O||J.quaternion.angleTo(D.quaternion)>0.000001||Math.abs(Y.x*v/_.x-1)>0.00001||Math.abs(Y.y*C/_.y-1)>0.00001;if(R1||e<B[0]+(A&&B[0]>0?H1:0)-0.001||K1<B[1]-0.001||U1>B[2]-(A&&B[2]<v?H1:0)+0.001||I1>B[3]+0.001||K1+Y.y*C>B[3]+0.001){J.copy(D),J.left*=v/_.x,J.right*=v/_.x;let u=D.top+D.bottom+M1*(D.top-D.bottom)/_.y/D.zoom,V1=(D.top-D.bottom)*(_.y+2*r+M1)/_.y/2;J.top=u/2+V1,J.bottom=u/2-V1,J.updateProjectionMatrix(),J.updateMatrixWorld(),N.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let _1=(v-_.x)/2,w1=K&&R1;I=w1;let h1=A?Math.min(C,2*r+_.y+h):C-M1;if(w1)B.splice(0,4,Math.max(0,_1-(A?H1:0)),r,Math.min(v,_1+_.x+(A?H1:0)),A?h1:r+_.y);else B.splice(0,4,0,0,v,h1);let V2=$.getRenderTarget();W.scissor.set(B[0],B[1],B[2]-B[0],B[3]-B[1]),W.scissorTest=w1,$.setRenderTarget(W);try{F(J)}finally{W.scissorTest=!1,W.scissor.set(0,0,v,C),$.setRenderTarget(V2)}O=!0,V.drawn=!0,M.length=0,j(D),K=!0}else if(M.length){let u=L(v,C);if(M.length=0,u){let V1=$.getRenderTarget();W.scissor.set(...u),W.scissorTest=!0,$.setRenderTarget(W),V.damageDraw=!0;try{F(J)}finally{V.damageDraw=!1,W.scissorTest=!1,W.scissor.set(0,0,v,C),$.setRenderTarget(V1)}V.drawn=!0}K=!1}else K=!1;return V.texture=W.texture,V.ceiling=B[3]/C,V}}}function W5($,J=1){let X=[];return{push(){if(typeof $.fenceSync!=="function"||$.isContextLost())return;let N=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);if(N)X.push({sync:N,at:performance.now()}),$.flush()},full(){if($.isContextLost())X.length=0;while(X.length){let{sync:N,at:_}=X[0];if($.getSyncParameter(N,$.SYNC_STATUS)!==$.SIGNALED&&performance.now()-_<5000)break;$.deleteSync(N),X.shift()}return X.length>J}}}import*as f2 from"three";import*as O5 from"three";var M5={"art/3d/campus-first.bin.gz":{revision:"fda55b3ee654c899",scale:0.06,sha:"680fd2cfe185025e",source:"art/3d/catalog.json",triangles:29545},"art/3d/geography-first.webp":{revision:"07bd14759bd7e4b4",sha:"542c60bfadc7cb0a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"8612b568710a4b24",sha:"0dd21f9a2eaaec27",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"85965cd9deb3eecf",sha:"381e8d171cccb149",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"1902b1269a28cc15",sha:"c0f24019e30fd8e8",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"0e355544d0266bf1",sha:"3848968e363a1bb8",source:"art/tsinghua/terrain.dat"}};var N0=250,y3=0,U5=0,B0=0,G5=-1/0,k3=new Set;function D5(){G5=performance.now()}function I5(){let $=performance.now();for(let J of k3)if($-J.seen>2000)k3.delete(J);return k3.size>0}function W0($){if($>250)y3=3,U5=performance.now()+Math.min(30000,Math.max(2000,3*$));else y3=Math.max(0,y3-1)}function M0($){B0=Math.max(B0,performance.now()+$)}var H0=0;try{new PerformanceObserver(($)=>{for(let J of $.getEntries())if(J.duration>=500)H0=Math.max(H0,J.startTime+J.duration+Math.min(20000,4*J.duration))}).observe({type:"longtask"})}catch{}function H3(){let $=performance.now();return y3>0&&$<U5||$<B0||$<H0}function O3($,J,X){if(B7($,J,X)>=X)return k3.delete($),X;return $.seen=performance.now(),k3.add($),$.progress}function B7($,J,X){if($.last===void 0)return $.first=J,$.last=J,$.elapsed=0,$.progress=H3()?X:0;let N=J-$.last;if(N>250||$.first<=G5)return X;return $.elapsed=($.elapsed||0)+Math.min(50,Math.max(0,N)),$.last=J,$.progress=Math.max($.elapsed,Math.max(0,J-$.first)*X/Math.max(1000,X))}function _8($,J){let X=globalThis.campusEarly,N=X?.get($);if(N)return X.delete($),N;return fetch($,J)}function U0($){let J=M5[$]?.revision;return J?$+"?v="+J:$}function F3($){let J=U0($);return globalThis.campusEarly?.has(J)?J:null}function u3(){let $;return{promise:new Promise((X)=>{$=X}),open:$}}var F5=u3(),E5=u3(),L5=u3(),h3=F5.promise,x8=E5.promise,H7=L5.promise;function A5(){E5.open()}var N3=x8.then(()=>i8()),P5=u3(),E3=P5.promise.then(()=>i8());function C5(){P5.open()}function q5(){F5.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function T5(){L5.open()}var i8=()=>H7.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)})),_5=Promise.resolve();function Y3($){let J=_5.then(()=>new Promise((X)=>{if(!I5()||document.hidden){setTimeout(X,0);return}D5(),requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(X,0)))})).then($);return _5=J.catch(()=>{}),J}async function N7($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let X=URL.createObjectURL($);try{let N=new Image;return N.src=X,await N.decode(),N}finally{URL.revokeObjectURL(X)}}async function B8($,{priority:J,cache:X,flipY:N=!1}={}){let _={...J&&{priority:J},...X&&{cache:X}},Y=await(J||X?fetch($,_):_8($));if(!Y.ok)throw Error($+" "+Y.status);let V=await N7(await Y.blob(),N),Q=new O5.Texture(V);return Q.flipY=N&&!(globalThis.ImageBitmap&&V instanceof ImageBitmap),Q.needsUpdate=!0,Q}import*as A8 from"three";function w3($,J,X,N){let _=X.reduce((M,q)=>M+q.position.length/3,0),Y=Object.fromEntries(Object.entries(N).map(([M,q])=>[M,new Float32Array(_*q)])),V=Object.fromEntries(Object.entries(Y).map(([M,q])=>[M,new A8.BufferAttribute(q,N[M])])),Q=()=>{let M=new A8.BufferGeometry;for(let[q,L]of Object.entries(V))M.setAttribute(q,L);return M},W=[],G=Y.position,O=new A8.Vector3,K=0;for(let M of X){let q=M.position.length/3;for(let[F,k]of Object.entries(Y))k.set(M[F],K*N[F]);let L=Q();L.setDrawRange(K,q);let j=L.boundingBox=new A8.Box3;for(let F=K;F<K+q;F++)j.expandByPoint(O.fromArray(G,F*3));L.boundingSphere=j.getBoundingSphere(new A8.Sphere);let D=new A8.Mesh(L,J);$.add(D),W.push(D),K+=q}let I=Q();I.boundingBox=W.reduce((M,q)=>M.union(q.geometry.boundingBox),new A8.Box3),I.boundingSphere=I.boundingBox.getBoundingSphere(new A8.Sphere);let B=new A8.Mesh(I,J);return B.visible=!1,$.add(B),{setWide(M){if(B.visible===M)return;B.visible=M;for(let q of W)q.visible=!M}}}var G0=null;function R5($){G0=$}function s8($,J){if(!G0){J();return}let X=!1,N=()=>{if(!X)X=!0,J()};G0($).then(N,N)}var r8=-1,p3=-0.5,S5=2.5;var j5="art/tsinghua/";async function v3($){return l2(j5+$+".json",{options:{cache:"no-cache"},fetcher:_8})}async function z5(){await x8;let[$,J,X]=await Promise.all([l2(j5+"street-mesh.bin.gz",{read:"blob"}),v3("field-lines"),v3("oneway")]),N=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(N.length%7)throw Error("Incomplete regional pavement mesh");return{packed:N,lines:J,directions:X}}function k5($,J,X,N){let _=new f2.Group,Y=new Map,V=null,Q=!1,W=()=>new f2.BufferGeometry().setAttribute("position",new f2.Float32BufferAttribute([],3)),G=2,O={value:0},K=new f2.Vector2,I=new f2.MeshBasicMaterial({color:14737102,side:f2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,transparent:!0,depthWrite:!1,blending:f2.CustomBlending,blendEquation:f2.AddEquation,blendSrc:f2.SrcAlphaFactor,blendDst:f2.OneMinusSrcAlphaFactor,blendSrcAlpha:f2.ZeroFactor,blendDstAlpha:f2.OneFactor});I.onBeforeCompile=(L)=>{L.uniforms.linePixel=O,L.vertexShader=L.vertexShader.replace("void main() {",`attribute vec3 across;uniform float linePixel;varying float vCover;
void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float hw=length(across),need=.5*${G.toFixed(2)}*linePixel;vCover=1.;
        if(hw>0. && hw<need){transformed+=across*(need/hw-1.);vCover=hw/need;}`),L.fragmentShader=L.fragmentShader.replace("void main() {",`varying float vCover;
void main() {`).replace("vec4 diffuseColor = vec4( diffuse, opacity );","vec4 diffuseColor = vec4( diffuse, opacity*vCover );")};let B=new f2.Mesh(W(),I);B.onBeforeRender=(L,j,D)=>{if(!D.isOrthographicCamera){O.value=0;return}let F=L.getRenderTarget(),k=F?F.height:L.getDrawingBufferSize(K).y;O.value=(D.top-D.bottom)/D.zoom/Math.max(1,k)};let M=new f2.Mesh(W(),new f2.MeshBasicMaterial({color:16772013,side:f2.DoubleSide}));M.visible=!1,_.add(M),$.add(_,B),Promise.all([X,i8()]).then(([L])=>Y3(()=>q(L))).catch((L)=>console.error("Regional streets",L));function q({packed:L,lines:j,directions:D}){let F=new f2.ShaderMaterial({uniforms:J.thematic,side:f2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${Z8}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let S=0;S<L.length;S+=7){let c=L[S+6],b=Math.floor(L[S]/24000)+","+Math.floor(L[S+1]/24000);if(!Y.has(b))Y.set(b,{pos:[],kind:[]});let r=Y.get(b);for(let M1=0;M1<3;M1++){let o=L[S+M1*2]/100,h=L[S+M1*2+1]/100,v=c===1?0.19:c===2?0.11:c===3?0.13:0.23+(c-4)*0.035;r.pos.push(o,J.height(o,h)+v,h),r.kind.push(c)}}if(Y.size)V=w3(_,F,[...Y.values()].map((S)=>({position:S.pos,roadType:S.kind})),{position:3,roadType:1}),V.setWide(Q),_.traverse((S)=>{if(S.isMesh)S.renderOrder=p3});let k=[],R=[];for(let S of j)for(let c=1;c<S.length;c++){let C=function(e,K1){let U1=b[0]+(r[0]-b[0])*e+o*K1,I1=b[1]+(r[1]-b[1])*e+h*K1;return[U1,J.height(U1,I1)+0.06,I1]},b=S[c-1],r=S[c],M1=Math.hypot(r[0]-b[0],r[1]-b[1]);if(M1<0.01)continue;let o=(r[1]-b[1])*0.09/M1,h=(b[0]-r[0])*0.09/M1,v=Math.ceil(M1/3);for(let e=0;e<v;e++){let K1=e/v,U1=(e+1)/v;for(let I1 of[C(K1,-1),C(U1,-1),C(U1,1),C(K1,-1),C(U1,1),C(K1,1)])k.push(...I1);for(let I1 of[-1,-1,1,-1,1,1])R.push(o*I1,0,h*I1)}}B.geometry.dispose(),B.geometry=new f2.BufferGeometry,B.geometry.setAttribute("position",new f2.Float32BufferAttribute(k,3)),B.geometry.setAttribute("across",new f2.Float32BufferAttribute(R,3));let A=[];for(let[S,c,b,r]of D)for(let[M1,o]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let h=S+M1*b-o*r,v=c+M1*r+o*b;A.push(h,J.height(h,v)+0.53,v)}M.geometry.dispose(),M.geometry=new f2.BufferGeometry,M.geometry.setAttribute("position",new f2.Float32BufferAttribute(A,3)),N()}return{roads:_,sports:B,guide:M,setWide(L){Q=L,V?.setWide(L)}}}import*as $8 from"three";var w5=1.5,W7=0.55,f8=0.85,L3=1.5;function M7($){let J=new DataView($),X=J.getInt32(0,!0),N=[],_=4;for(let Y=0;Y<X;Y++){let V=J.getUint16(_,!0),Q=J.getUint8(_+2),W=J.getUint8(_+3),G=J.getUint8(_+4),O=J.getUint8(_+5)/8;_+=6;let K=J.getInt32(_,!0),I=J.getInt32(_+4,!0);_+=8;let B=[[K/4,I/4]];for(let q=1;q<V;q++)K+=J.getInt16(_,!0),I+=J.getInt16(_+2,!0),_+=4,B.push([K/4,I/4]);let M=new Uint8Array($,_,V-1).slice();_+=V-1,N.push({points:B,cls:Q,lanes:W,oneway:G&1,layer:G>>1&7,over:G>>4&1,inner:G>>5&1,link:G>>6&1,half:O,marks:M})}for(let Y=J.getInt32(_,!0),V=_+4;Y>0;Y--){let Q=N[J.getInt32(V,!0)],W=Q.points.length;V+=4,Q.lift=Array.from({length:W},(G,O)=>J.getUint16(V+2*O,!0)/100),V+=2*W,Q.edges=new Uint8Array($,V,W-1),V+=W-1}return N}async function v5(){await x8;let $=await l2("art/environment/city-streets.bin.gz",{read:"blob"});return M7(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function x5($,J,X,N,_,Y,V=Y){let Q={...N.thematic,viewport:{value:new $8.Vector2(1,1)},depthScale:{value:0.0001}},W=new $8.ShaderMaterial({uniforms:Q,side:$8.DoubleSide,vertexShader:`
    uniform vec2 viewport;
    attribute vec2 miter;attribute vec4 road;attribute vec3 meta;
    varying vec3 p;varying vec2 lateral;varying vec3 info;varying float along,mark;
    void main(){
      float hw=road.x,side=road.y;
      vec3 m=vec3(miter.x,0.,miter.y);
      vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(position+m,1.);
      // Pixels per metre across the road (the miter vector is ≥ 1 m long): the ribbon is the
      // carriageway plus a margin of ${w5} px for the fragment shader's box filter.
      float ppm=max(length((b.xy/b.w-a.xy/a.w)*viewport*.5),1e-4);
      float reach=hw+${w5}/ppm;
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
    ${Z8}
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
    }`}),G=new $8.Mesh(new $8.BufferGeometry,W);G.frustumCulled=!1,G.visible=!1;let O={position:[],normal:[]},K=new $8.Mesh(new $8.BufferGeometry,new $8.ShaderMaterial({uniforms:Q,side:$8.DoubleSide,vertexShader:`
    varying vec3 p,n;
    void main(){p=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
    ${Z8}
    uniform bool roads,waterMask;varying vec3 p,n;
    void main(){
      if(!roads)discard;
      // The 35 cm tops of the parapets, then the walls, fall under a pixel in wide views and broke
      // the ramps into pale dots: there they ease into the asphalt's tone, and a ramp reads as one road.
      float px=max(length(dFdx(p)),length(dFdy(p)));
      vec3 ink=mix(vec3(.56,.555,.54),vec3(.375,.38,.375),n.y>.5?smoothstep(.35,1.3,px):smoothstep(.8,2.,px));
      vec3 lit=surfaceLight(ink,p,normalize(n),.7,.7,.35,.92,.02);
      gl_FragColor=vec4(mix(envHaze,lit,citySample(p).b),waterMask?.97:1.);
    }`}));K.layers.enable(2),K.visible=!1,$.add(K),K.onBeforeRender=(L,j,D)=>{if(D.layers.mask===4&&D.matrixWorld.elements[9]>0.9999)K.geometry.setDrawRange(0,0)},K.onAfterRender=()=>K.geometry.setDrawRange(0,1/0);let I=new $8.Vector2;G.onBeforeRender=(L,j,D)=>{L.getDrawingBufferSize(I);let F=L.getRenderTarget();if(F)I.set(F.width,F.height);Q.viewport.value.copy(I),Q.depthScale.value=0.2/Math.max(1,D.far-D.near)},$.add(G),Promise.all([_,i8()]).then(([L])=>Y3(()=>B(L))).catch((L)=>console.error("City streets",L));function B(L){let[j,D,F,k]=X,R=[],A=[],S=[],c=[],b=[],r=new Map,M1=(v)=>v.join();for(let v of L)if(v.lift)for(let[C,e,K1]of[[v.points[0],v.points[1],1],[v.points.at(-1),v.points.at(-2),-1]]){let U1=Math.hypot(e[0]-C[0],e[1]-C[1]),I1=M1(C);if(!r.has(I1))r.set(I1,[]);r.get(I1).push({r:v,dir:[(e[0]-C[0])*K1/U1,(e[1]-C[1])*K1/U1]})}let o=(v,C,e)=>{let K1=v.lift&&(r.get(M1(C))||[]).filter((U1)=>U1.r!==v&&U1.r.half===v.half&&U1.dir[0]*e[0]+U1.dir[1]*e[1]>0.8);return K1?.length===1?K1[0].dir:null};for(let v of L){let C=[],e=[];for(let p=1;p<v.points.length;p++){let[g,m]=v.points[p-1],[S1,D1]=v.points[p],s1=Math.hypot(S1-g,D1-m),B2=Math.max(g,S1)>j-50&&Math.min(g,S1)<F+50&&Math.max(m,D1)>D-50&&Math.min(m,D1)<k+50,r1=v.lift?1:Math.max(1,Math.ceil(s1/(B2?12:400)));for(let X2=p===1?0:1;X2<=r1;X2++)if(C.push([g+(S1-g)*X2/r1,m+(D1-m)*X2/r1]),X2>0)e.push(v.marks[p-1])}if(C.length<2)continue;let K1=[0];for(let p=1;p<C.length;p++)K1.push(K1[p-1]+Math.hypot(C[p][0]-C[p-1][0],C[p][1]-C[p-1][1]));let U1=C.map(([p,g])=>J(p,g)),I1=new Float32Array(C.length);for(let p=1;p<C.length;p++){let[g,m]=C[p-1],[S1,D1]=C[p],s1=K1[p]-K1[p-1],B2=Math.ceil(s1/3),r1=0;if(s1<60)for(let X2=1;X2<B2;X2++){let $2=X2/B2;r1=Math.max(r1,J(g+(S1-g)*$2,m+(D1-m)*$2)-(U1[p-1]+(U1[p]-U1[p-1])*$2))}I1[p-1]=Math.max(I1[p-1],r1),I1[p]=Math.max(I1[p],r1)}if(v.lift)for(let p=0;p<C.length;p++)U1[p]+=v.lift[p],I1[p]*=Math.max(0,1-2*v.lift[p]);let H1=v.half,R1=(p,g)=>{let m=g[0]-p[0],S1=g[1]-p[1],D1=Math.hypot(m,S1)||1;return[m/D1,S1/D1]},u=R1(C[0],C[1]),V1=R1(C.at(-2),C.at(-1)),_1=[],w1=C.length-1,h1=o(v,C[0],u),V2=o(v,C[w1],V1),K2=(p,g)=>v.lift&&v.lift[p]>0.3?(U1[p]+I1[p]-U1[g]-I1[g])/Math.max(1,Math.abs(K1[p]-K1[g]))*H1-0.03:0;_1.push([C[0][0]-u[0]*H1,C[0][1]-u[1]*H1,U1[0]+I1[0]+K2(0,1),-u[1],u[0],-H1]);for(let p=0;p<=w1;p++){let g=p?R1(C[p-1],C[p]):h1||u,m=p<w1?R1(C[p],C[p+1]):V2||V1,S1=-(g[1]+m[1]),D1=g[0]+m[0],s1=Math.hypot(S1,D1);if(s1<0.001)S1=-g[1],D1=g[0];else S1/=s1,D1/=s1;let B2=Math.max(0.5,S1*-g[1]+D1*g[0]);_1.push([C[p][0],C[p][1],U1[p]+I1[p],S1/B2,D1/B2,K1[p]])}_1.push([C[w1][0]+V1[0]*H1,C[w1][1]+V1[1]*H1,U1[w1]+I1[w1]+K2(w1,w1-1),-V1[1],V1[0],K1[w1]+H1]);for(let p=1;p<_1.length;p++){if(p===1&&h1||p===_1.length-1&&V2)continue;let g=p===1||p===_1.length-1?0:e[p-2],m=R.length/3;for(let[S1,D1,s1,B2,r1,X2]of[_1[p-1],_1[p]])for(let $2 of[-1,1])R.push(S1,s1,D1),A.push(B2,r1),S.push(v.half,$2,X2,g),c.push(v.lanes,v.oneway,v.cls+4*v.layer+32*(v.over||v.inner)+64*v.link);b.push(m,m+1,m+2,m+1,m+3,m+2)}if(v.lift)q(v,_1)}let h=G.geometry;if(h.setAttribute("position",new $8.Float32BufferAttribute(R,3)),h.setAttribute("miter",new $8.Float32BufferAttribute(A,2)),h.setAttribute("road",new $8.Float32BufferAttribute(S,4)),h.setAttribute("meta",new $8.Float32BufferAttribute(c,3)),h.setIndex(b),O.position.length){let v=K.geometry;v.setAttribute("position",new $8.Float32BufferAttribute(O.position,3)),v.setAttribute("normal",new $8.Float32BufferAttribute(O.normal,3)),v.computeBoundingSphere(),K.visible=!0}G.visible=!0,V(),Y()}function M(L,j,D,F,k){for(let R of[L,j,D,j,F,D])O.position.push(...R),O.normal.push(...k)}function q(L,j){let D=(A,S,c)=>{let b=j[A+1];return[b[0]+b[3]*S,c,b[1]+b[4]*S]},F=(A)=>j[A+1][2],k=L.layer>0,R=L.half+W7;for(let A=0;A<L.edges.length;A++){let S=L.edges[A],c=F(A),b=F(A+1);if(Math.max(L.lift[A],L.lift[A+1])<0.3)continue;let r=S&1?-R:-L.half,M1=S&2?R:L.half;if(M(D(A,r,c-0.06),D(A,M1,c-0.06),D(A+1,r,b-0.06),D(A+1,M1,b-0.06),[0,1,0]),k)M(D(A,r,c-L3),D(A,M1,c-L3),D(A+1,r,b-L3),D(A+1,M1,b-L3),[0,-1,0]);for(let[o,h]of[[1,-1],[2,1]]){if(!(S&o))continue;let v=[j[A+1][3]*h,0,j[A+1][4]*h],C=Math.hypot(v[0],v[2]);v[0]/=C,v[2]/=C;let e=(R-0.35)*h,K1=R*h,U1=(R1,u)=>{if(k)return u-L3;let V1=D(R1,K1,0);return Math.min(u,J(V1[0],V1[2]))-0.5};M(D(A,e,c+f8),D(A,K1,c+f8),D(A+1,e,b+f8),D(A+1,K1,b+f8),[0,1,0]),M(D(A,K1,c+f8),D(A,K1,U1(A,c)),D(A+1,K1,b+f8),D(A+1,K1,U1(A+1,b)),v),M(D(A,e,c+f8),D(A,e,c-0.06),D(A+1,e,b+f8),D(A+1,e,b-0.06),[-v[0],0,-v[2]]);let I1=[j[A+2][0]-j[A+1][0],0,j[A+2][1]-j[A+1][1]],H1=Math.hypot(I1[0],I1[2]);if(!(A&&L.edges[A-1]&o))M(D(A,e,c+f8),D(A,K1,c+f8),D(A,e,c-0.06),D(A,K1,c-0.06),[-I1[0]/H1,0,-I1[2]/H1]);if(!(L.edges[A+1]&o))M(D(A+1,e,b+f8),D(A+1,K1,b+f8),D(A+1,e,b-0.06),D(A+1,K1,b-0.06),[I1[0]/H1,0,I1[2]/H1])}if(S&4){let o=c-L3,h=j[A+1],v=[h[3],h[4]],C=[v[1],-v[0]],e=(U1,I1,H1,R1)=>{let u=(V1,_1,w1)=>[h[0]+v[0]*(U1+V1*I1)+C[0]*_1*0.6,w1,h[1]+v[1]*(U1+V1*I1)+C[1]*_1*0.6];for(let[V1,_1]of[[1,0],[-1,0],[0,1],[0,-1]]){let w1=V1?[V1,-1]:[-1,_1],h1=V1?[V1,1]:[1,_1];M(u(...w1,H1),u(...h1,H1),u(...w1,R1),u(...h1,R1),[v[0]*V1+C[0]*_1,0,v[1]*V1+C[1]*_1])}},K1=J(h[0],h[1])-1;e(0,L.half*0.75,o-0.9,o);for(let U1 of L.half>4.5?[-L.half*0.5,L.half*0.5]:[0])e(U1,0.6,K1,o-0.9)}}}return{mesh:G,decks:K}}import*as o1 from"three";function U7($,J,X,N,_){let Y=document.createElement("canvas");Y.width=Y.height=$*2;let V=Y.getContext("2d");if(!V)return"none";V.scale(2,2),V.lineCap="round";let Q=X==="rain"||X==="mixed"||X==="hail",W=Q?J?14800:10500:J?22500:16500,G=Math.round($*$*N/W),O=Math.ceil(Math.sqrt(G)),K=Math.ceil(G/O);for(let I=0;I<G;I++){let B=(I%O+0.09+Math.random()*0.82)*$/O,M=(Math.floor(I/O)+0.12+Math.random()*0.7)*$/K,q=0.65+Math.random()*0.35;if(V.globalAlpha=q,V.beginPath(),X==="rain"||Q&&I%3!==0){let L=(J?10:6)*q;V.moveTo(B,M),V.lineTo(B+L*0.16,M+L),V.lineWidth=J?1.1:0.9,V.strokeStyle=J?"#eaf3f986":_?"#bdd6e85c":"#cbdce672",V.stroke()}else V.arc(B,M,(X==="grains"||X==="hail"?1.1:J?1.9:1.25)*q,0,2*Math.PI),V.fillStyle=J?"#fffef0ec":"#dfecf5bb",V.fill()}return"url("+Y.toDataURL()+")"}function g5($,J){let X=$.querySelector(".sky-wash"),N=matchMedia("(prefers-reduced-motion: reduce)"),_=new Map,Y="clear",V=!1,Q=!1,W=!0;function G(){let{particles:O,rain:K,snow:I}=W3[Y],B=W&&!V&&!document.hidden&&!N.matches&&O&&$.isConnected;if(B){let M=Y+(Q?"-night":"");if(J.dataset.tile!==M){if(!_.has(M))_.set(M,[331,463].map((j,D)=>U7(j,D===1,O,(O==="rain"?0.75:0.45)+3.6*Math.max(K*K,I*I),Q)));let[q,L]=_.get(M);J.style.setProperty("--far-particles",q),J.style.setProperty("--near-particles",L),J.dataset.tile=M,J.dataset.weather=["rain","hail"].includes(O)?"rain":"snow",J.dataset.heavy=String(I>0.8)}}J.hidden=!B}return document.addEventListener("visibilitychange",G),N.addEventListener("change",G),{update(O,K,I,B){Y=O,Q=K<0.35,W=B,X.hidden=!B;let M=W3[O],q=M.cloud>0.3||M.haze>0.7||M.snow>0.15||M.rain>0.25,L=(k,R,A)=>{return k=Math.min(1,Math.max(0,(k-R)/(A-R))),k*k*(3-2*k)},j=1-L(I,4,16),D=1-L(I,-4,0.5),F=1-L(I,-9,-4);X.dataset.tone=q&&!Q?M.snow>0.15?"snow":M.haze>0.7?"fog":M.rain>0.25?"rain":"cloud":"sky";for(let[k,R]of[["--golden",j],["--blue",D],["--night",q?1:F]])X.style.setProperty(k,R.toFixed(3));G()},suspend(){V=!0,G()},resume(){V=!1,G()}}}var c2=o1.MathUtils.smoothstep,G7=[0.96,0.97,1.04],D7=[0.9,0.9,0.92],I7={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},_7=new o1.Vector3;function f5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function b5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var U3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function O7($){let J=V0($),{alt:X}=$,N=1+0.6*(1-c2(X,2,12))*(1-c2(-X,1.5,7));if(N>1){for(let I of["sky","ground"])J[I]=J[I].map((B)=>B*N);J.beam=J.beam.map((I)=>I*(1+(N-1)*0.5))}let _=c2(X,3,14);if(_<=0)return y5(J,$);let Y=V0({...$,alt:Math.max(X,55),daylight:1}),V=U3(J.beam),Q=U3(Y.beam);if(V>0.0001&&Q>0.0001)J.beam=J.beam.map((I,B)=>I+(Y.beam[B]*V/Q-I)*0.85*_);let W=(I)=>U3(I.beam)*Math.max(0,Math.sin(X*Math.PI/180))+U3(I.sky),G=Math.max(0,Math.sin(55*Math.PI/180)),O=U3(Y.beam)*G+U3(Y.sky),K=1+(Math.min(1.25,Math.max(1,Math.sqrt(O/Math.max(0.05,W(J)))))-1)*_;for(let I of["beam","sky","ground"])J[I]=J[I].map((B)=>B*K);return y5(J,$)}var A3=($,J,X)=>$.map((N,_)=>N+(J[_]-N)*X);function y5($,{alt:J,cloud:X,rain:N,snow:_,haze:Y}){let V=Math.max(0,1-X*1.6)*Math.max(0,1-N*2)*Math.max(0,1-_*2)*(1-0.5*Y),Q=c2(J,-8,-3.5)*(1-c2(J,9,22))*V;if(Q<=0)return $;let W=Math.min(1,Math.max(0,(J-0.5)/14)),G=[1,0.56+0.35*W,0.27+0.5*W**1.3],O=U3(G),K=(1+0.32*c2(J,0,8))*c2(J,-1,3)*(1-X*0.94),I=G.map((q)=>q/O*K),B=A3(A3([0.38,0.46,0.64],[0.44,0.46,0.55],c2(J,-2.5,0.5)),[0.36,0.41,0.52],c2(J,1,6)),M=B.map((q,L)=>q*[0.66,0.63,0.55][L]+I[L]*0.2*[1,0.93,0.8][L]);return{beam:A3($.beam,I,Q),sky:A3($.sky,B,Q),ground:A3($.ground,M,Q)}}function F7({alt:$,cloud:J,rain:X,snow:N,haze:_}){let Y=Math.max(0,1-J*1.6)*Math.max(0,1-X*2)*Math.max(0,1-N*2),V=c2($,-3.5,0.5)*(1-c2($,7,18))*Y*(1+0.6*_);return A3([1,0.55,0.3],[1,0.78,0.52],c2($,-2,10)).map((Q)=>Q*V*(0.1+0.06*(1-c2($,2,9))))}function h5($,J,X,N,_,Y,V,Q,W){let G=g5(Q("view"),Q("precipitation")),O=x3(),K=O.date,I=O.minutes,B="clear",M=!0,q=!0,L=!0,j=null,D,F=null,k=0,R=!0,A=0,S=null,c=!1,b="campus-weather-beijing-v2";try{let Z1=JSON.parse(localStorage.getItem(b));if(Z1)S=I0(Z1)}catch{}let r=39.992,M1=116.304,o="",h,v,C="",e=-1,K1=new o1.Color,U1=new o1.Color(2898514),I1=new o1.Color(15197654),H1=new o1.Color(11197178),R1=new o1.Color(14411241),u=new o1.Color(13547952),V1=new o1.Color(14861988),_1=new o1.Color(4874902),w1=new o1.Color,h1=()=>Math.min(h2().shadowSize,J.capabilities.maxTextureSize),V2=h1(),K2=new o1.WebGLRenderTarget(V2,V2,{minFilter:o1.NearestFilter,magFilter:o1.NearestFilter,generateMipmaps:!1}),p=new o1.OrthographicCamera;p.layers.set(2);let g=new o1.MeshDepthMaterial({depthPacking:o1.RGBADepthPacking,side:o1.DoubleSide}),m=Y5(J,x1,g);W8(()=>{L=!0,Y()});let S1=new o1.Color(16777215),D1=new o1.Vector3(760,0,-900),s1=new o1.DataTexture(new Uint8Array([255,255,255,255]),1,1);s1.needsUpdate=!0;let B2=Q("view").querySelector(".sky-wash"),r1,X2=[],$2=[],a1=0,W2=1,Y1=!1,F1="",t,f1=new o1.Vector3;for(let Z1 of[N.bounds[0],N.bounds[2]])for(let P1 of[N.bounds[1],N.bounds[3]])for(let U of[-20,150])X2.push(new o1.Vector3(Z1,U,P1));x1.envShadow.value=K2.texture,x1.envMapSize.value=V2,x1.envShadowNear.value=s1;let Q2=new o1.OrthographicCamera;Q2.layers.set(2);let J2=()=>h2().shadowSize>=2048?Math.min(h2().shadowSize,J.capabilities.maxTextureSize):0,M2=null,F2="",U2=0,H=!1,P=[],a=200,J1=new o1.Matrix4,n=0,l=0,G1=250,A1=[],O1=!1,u1=!1,Y2=!1,X1=0,l1="",I2=new o1.Scene,v1=new o1.OrthographicCamera(-1,1,1,-1,0,1),T1=new o1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});I2.add(new o1.Mesh(new o1.PlaneGeometry(2,2),T1)),I2.children[0].frustumCulled=!1;let P2=[],E=!1,w=0,x=(Z1,P1)=>new o1.WebGLRenderTarget(Z1,P1,{minFilter:o1.NearestFilter,magFilter:o1.NearestFilter,generateMipmaps:!1});function f(Z1,P1){let U=P2.findIndex((T)=>T.width===Z1&&T.height===P1);return U>=0?P2.splice(U,1)[0]:x(Z1,P1)}function s(Z1){P2.push(Z1);while(P2.length>3)P2.shift().dispose()}function W1(){if(!E||J.getContext().isContextLost())return;let Z1=[K2.width,J2(),h2().ambientOcclusion?1024:0].filter(Boolean),P1=J.getRenderTarget();for(let U of Z1){if(P2.filter((y)=>y.width===U).length+A1.filter((y)=>y.staging.width===U).length>=Z1.filter((y)=>y===U).length)continue;let T=x(U,U);J.setRenderTarget(T),J.clear(),s(T)}J.setRenderTarget(P1),J.getContext().flush()}function E1(Z1,P1){if(!O1){for(let T=A1.length-1;T>=0;T--)if(A1[T].into===Z1)s(A1[T].staging),A1.splice(T,1);P1(Z1);return}let U=A1.find((T)=>T.into===Z1);if(!U)U={into:Z1,staging:f(Z1.width,Z1.height)},A1.push(U);U.elapsed=0,U.last=void 0,P1(U.staging)}function N1(){if(!A1.length)return;let Z1=performance.now(),P1=J.getRenderTarget(),U=J.autoClear;J.autoClear=!1;for(let T=A1.length-1;T>=0;T--){let y=A1[T],d=Math.min(1,O3(y,Z1,G1)/G1);if(T1.uniforms.source.value=y.staging.texture,T1.uniforms.level.value=d,J.setRenderTarget(y.into),J.render(I2,v1),d>=1)s(y.staging),A1.splice(T,1)}if(J.setRenderTarget(P1),J.autoClear=U,A1.length&&!X1)X1=requestAnimationFrame(()=>{X1=0,Y()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:A1.length,near:F2,region:F1,texel:x1.envShadowTexel.value,fade:x1.envNearInfo.value.w});let $1=new o1.Vector3,C1=new o1.Vector3,b1=new o1.Vector3,L1=new o1.Vector3;W8(()=>{let Z1=J2();if(M2&&M2.width!==Z1)M2.dispose(),M2=null,F2="",x1.envNearInfo.value.z=0,x1.envShadowNear.value=s1,Y();let P1=h1();if(E=!1,P1===K2.width)return;K2.setSize(P1,P1),x1.envMapSize.value=P1,L=!0,Y()});let d1=null,t1=null;function B1(){d1??=x8.then(()=>Promise.all([B8("art/environment/lamps.webp?v=2"),w2()])).then(([Z1])=>{Z1.format=o1.RedFormat,x1.envLampMap.value=Z1,Y()},(Z1)=>{d1=null,console.warn("Lamp map",Z1)})}let[L2,m1,N2,z2]=N.bounds;x1.envLampBounds.value.set(L2,m1,N2-L2,z2-m1);let C2=new o1.BufferGeometry;C2.setAttribute("position",new o1.Float32BufferAttribute(N.lamps.flatMap(([Z1,P1])=>[Z1,_(Z1,P1)+5.2,P1]),3));let H2=new o1.Points(C2,new o1.ShaderMaterial({uniforms:x1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.+projectionMatrix[1][1]*200.,2.,8.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.70,.42),vec3(1.,.88,.68),core),envDark*(.60-.545*smoothstep(300.,1500.,envSpan))*(.70*core+.26*glow));}"}));$.add(H2);function w2(){return l2("art/environment/city-lamps.json").then(({lamps:Z1})=>{let P1=new o1.BufferGeometry;P1.setAttribute("position",new o1.Float32BufferAttribute(Z1.flatMap(([T,y])=>[T,_(T,y)+5.2,y]),3));let U=H2.material.clone();U.uniforms=x1,U.vertexShader=U.vertexShader.replace("clamp(2.+projectionMatrix[1][1]*200.,2.,8.)","clamp(2.+projectionMatrix[1][1]*110.,2.,5.)"),U.fragmentShader=U.fragmentShader.replace("gl_FragColor=vec4(","gl_FragColor=vec4(1.,1.,1.,.6)*vec4("),t1=new o1.Points(P1,U),t1.visible=H2.visible,$.add(t1),Y()})}function e1(){v=D0(K,I,r,M1);let Z1=K+" "+r.toFixed(3)+" "+M1.toFixed(3);if(Z1!==o)o=Z1,h=u5(K,r,M1),Q("env-transit").textContent="太阳正午 "+M3(h[2])+"　高度 "+D0(K,h[2],r,M1).apparent.toFixed(1)+"°";let P1=v.apparent,U=c2(P1,-8,5),T=1-c2(P1,1,29),y=W3[B],d=F??y.cloud,q1=y.rain,z1=y.snow,p1=y.haze;if(j){let y2=c2(performance.now()-j.start,0,6000);if(d=o1.MathUtils.lerp(j.from.x,d,y2),q1=o1.MathUtils.lerp(j.from.y,q1,y2),z1=o1.MathUtils.lerp(j.from.z,z1,y2),p1=o1.MathUtils.lerp(j.from.w,p1,y2),clearTimeout(D),y2<1&&W()&&!document.hidden)D=setTimeout(e1,450);else j=null}if(R&&Number.isFinite(S?.bearing)&&Number.isFinite(S.wind)){let y2=S.bearing*Math.PI/180;x1.envWind.value.set(-Math.sin(y2),Math.cos(y2),S.wind)}else x1.envWind.value.set(0.86,0.51,2.5);let E2=c2(P1,4,35),n1=(Date.parse(K+"T12:00Z")-Date.parse(K.slice(0,4)+"-01-01T12:00Z"))/86400000+1,_2=n1>=355||n1<=46;x1.envIce.value=Number(_2||!R&&B==="heavySnow");let v2=O7({alt:P1,cloud:d,rain:q1,snow:z1,haze:p1,day:n1,twilight:U,daylight:E2});x1.envSun.value.fromArray(v.direction),x1.envBeam.value.fromArray(v2.beam),x1.envSky.value.fromArray(v2.sky),x1.envGround.value.fromArray(v2.ground),x1.envGlow.value.fromArray(F7({alt:P1,cloud:d,rain:q1,snow:z1,haze:p1}));let q2=c2(P1,-6,-1.5)*(1-c2(P1,2,9))*(1-d*0.82)*(1-p1*0.6);if(x1.envSky.value.x+=0.045*q2,x1.envSky.value.y+=0.012*q2,x1.envDark.value=1-c2(P1,-6,-0.5),x1.envDark.value>0.01)B1();let k2=1-c2(P1,-9,-2);if(k2>0)for(let[y2,i1]of[["envSky",G7],["envGround",D7]])x1[y2].value.set(...x1[y2].value.toArray().map((S2,G8)=>S2*(1-(1-i1[G8])*k2)));G.update(B,U,P1,q),Q("view").parentElement.classList.toggle("night-ui",q&&P1<-1.5),x1.envWeather.value.set(d,q1,z1,p1);let s2=(Date.parse(K+"T12:00Z")-Date.parse(K.slice(0,4)+"-01-01T12:00Z"))/86400000+1,N8=c2(s2,68,114)*(1-c2(s2,285,325)),r2=c2(s2,64,90)*(1-c2(s2,99,135)),L8=c2(s2,245,295)*(1-c2(s2,306,331));x1.envPhenology.value.set(N8,r2,L8,1-N8),X.season(N8,s2),K1.copy(U1).lerp(H1,U).lerp(u,q2*0.53).lerp(R1,d*0.8*U);let U8=Math.max(0,1-d*1.6)*Math.max(0,1-q1*2)*Math.max(0,1-z1*2)*(1-0.5*p1);if(U8>0)w1.copy(U1).lerp(_1,c2(P1,-9,-4)).lerp(V1,c2(P1,-4,0.5)).lerp(H1,c2(P1,8,22)).lerp(R1,d*0.8*U),K1.lerp(w1,U8);if($.background=q?K1:I1,x1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),H2.visible=q&&x1.envDark.value>0.04,t1)t1.visible=H2.visible;Q("env-date-value").textContent=K,Q("env-time-value").textContent=M3(I),Q("env-date").value=K,Q("env-time").value=M3(I),Q("env-slider").value=I,Q("env-weather").value=R?"auto":B;for(let y2 of document.querySelectorAll("#env-weather-chips button"))y2.setAttribute("aria-pressed",String(y2.dataset.value===(R?"auto":B)));Q("env-slider").style.setProperty("--progress",I/1439*100+"%"),Q("env-live").setAttribute("aria-pressed",String(M)),Q("env-sun").textContent="太阳高度 "+v.apparent.toFixed(1)+"°　方位 "+v.azimuth.toFixed(1)+"°",Q("env-events").textContent="日出 "+M3(h[0])+"　日落 "+M3(h[1]),Q("env-shadow-length").textContent=P1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(P1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let d8=q?Math.min(1,0.6+0.4*U):1;if(e!==d8)e=d8,$.traverse((y2)=>{if(y2.material?.isMeshBasicMaterial)y2.material.userData.dayColor??=y2.material.color.clone(),y2.material.color.copy(y2.material.userData.dayColor).multiplyScalar(d8**2)});let z8=[K,I,Math.round(M1*10),Math.round(r*10),N8,q].join("/");L=L||z8!==C,C=z8,Y()}function o2(Z1=!1){let P1=q&&v.apparent>0;if(Z1){if(L||H||u1||A1.length||P1&&X.version!==U2)Y();return}x1.envShadowOn.value=P1?1:0;let U=q&&h2().ambientOcclusion&&$2.length>0&&a1<=1280;x1.envAO.value=U&&Y1?W2:0,O1=!1;let T=!Y2||performance.now()-n>a&&!L;if(P1&&X.version!==U2)if(U2=X.version,O1=T,x1.envNearInfo.value.z>0)F2="";else H=!0;if(u1&&!L)u1=!1,O1=T,L=H=!0;else if(L)u1=!1;if((L||H)&&(P1||U)){let y=L;if(L=!1,H=!1,U&&y){let d=O1&&Y1;m.render($,$2,1024,d?E1:void 0),Y1=!0,x1.envAO.value=W2}if(P1)M8(),F2=""}if(P1)X8();else x1.envNearInfo.value.z=0;if(O1=!1,N1(),!E&&P1)E=!0,setTimeout(()=>(globalThis.requestIdleCallback||setTimeout)(W1,{timeout:3000}),4000)}function R2(Z1,P1){let{background:U,overrideMaterial:T}=$,y=J.getRenderTarget();$.background=S1,$.overrideMaterial=g;let d=X.group;if(d)d.visible=!1;if(J.setRenderTarget(Z1),J.render($,P1),d)d.visible=!0;$.overrideMaterial=T;let q1=x1.envShadow.value,z1=x1.envShadowNear.value;x1.envShadow.value=s1,x1.envShadowNear.value=s1,X.renderShadow?.(J,$,P1),x1.envShadow.value=q1,x1.envShadowNear.value=z1,J.setRenderTarget(y),$.background=U}function X8(){let Z1=J2(),P1=1/0,U=-1/0,T=1/0,y=-1/0;for(let _2 of P)$1.copy(_2).applyMatrix4(p.matrixWorldInverse),P1=Math.min(P1,$1.x),U=Math.max(U,$1.x),T=Math.min(T,$1.y),y=Math.max(y,$1.y);let d=P.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(U-P1,y-T)))):1/0,q1=Z1>0?d/Z1/x1.envShadowTexel.value:1;if(q1>=0.75){x1.envNearInfo.value.z=0;return}x1.envNearInfo.value.w=c2(Math.log(0.75/q1),0,Math.log(1.875));let z1=d/8,p1=Math.round((P1+U)/2/z1)*z1,E2=Math.round((T+y)/2/z1)*z1,n1=d+"/"+p1+"/"+E2;if(n1!==F2||!M2){let _2=n1===l1&&M2;if(!M2)M2=new o1.WebGLRenderTarget(Z1,Z1,{minFilter:o1.NearestFilter,magFilter:o1.NearestFilter,generateMipmaps:!1});F2=l1=n1,Q2.position.copy(p.position),Q2.quaternion.copy(p.quaternion),Q2.updateMatrixWorld(),Object.assign(Q2,{left:p1-d/2,right:p1+d/2,bottom:E2-d/2,top:E2+d/2,near:p.near,far:p.far}),Q2.updateProjectionMatrix(),x1.envNearMatrix.value.multiplyMatrices(Q2.projectionMatrix,Q2.matrixWorldInverse),x1.envShadowNear.value=s1,x1.envNearInfo.value.z=0;let v2=O1;O1=O1&&Boolean(_2),E1(M2,(q2)=>R2(q2,Q2)),O1=v2,x1.envShadowNear.value=M2.texture,x1.envNearInfo.value.x=Z1}x1.envNearInfo.value.z=1}function M8(){f1.copy(x1.envSun.value),p.position.copy(D1).addScaledVector(x1.envSun.value,6200),p.lookAt(D1),p.updateMatrixWorld();let Z1=new o1.Box3().setFromPoints(($2.length?$2:X2).map((y)=>y.clone().applyMatrix4(p.matrixWorldInverse))),P1=Math.max(Z1.max.x-Z1.min.x,Z1.max.y-Z1.min.y,1)*1.01/K2.width+4/K2.width,U=Math.floor((Z1.min.x-2)/P1)*P1,T=Math.floor((Z1.min.y-2)/P1)*P1;Object.assign(p,{left:U,right:U+P1*K2.width,bottom:T,top:T+P1*K2.height,near:Math.max(0.1,-Z1.max.z-5),far:-Z1.min.z+5}),p.updateProjectionMatrix(),x1.envShadowMatrix.value.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),x1.envShadowTexel.value=(p.right-p.left)/K2.width,E1(K2,(y)=>R2(y,p))}function b2(){clearTimeout(D),j=null,k++,c=!1,F=null,Q("env-report").replaceChildren(),Q("weather-details").hidden=!0}function d2(){M=!1,e1(),V()}Q("env-date").onchange=(Z1)=>{if(f5(Z1.target.value))K=Z1.target.value;d2()},Q("env-time").onchange=(Z1)=>{let P1=b5(Z1.target.value);if(P1!==null)I=P1;d2()},Q("env-slider").oninput=(Z1)=>{I=Number(Z1.target.value),d2()},Q("env-weather").onchange=(Z1)=>{if(b2(),R=Z1.target.value==="auto",R)A=0,u8();else B=Z1.target.value;e1(),V()},Q("env-presets").onchange=(Z1)=>{if(Z1.target.value)K=K.slice(0,4)+"-"+I7[Z1.target.value],Z1.target.value="",d2()},Q("env-live").onclick=()=>{if(M=!M,M)({date:K,minutes:I}=x3());e1(),V()},Q("env-noon").onclick=()=>{I=h[2],d2()},Q("env-night").onclick=()=>{I=1260,d2()};function g2(Z1=""){let P1=Q("env-report");if(!S){P1.textContent=Z1;return}B=S.key,F=S.cloud,Q("weather-readings").replaceChildren(...S.measurements.flatMap(([y,d,q1])=>{let z1=document.createElement("dt"),p1=document.createElement("dd");return z1.textContent=y,p1.textContent=d+q1,[z1,p1]})),Q("weather-details").hidden=!1;let T=document.createElement("a");T.href="https://open-meteo.com/en/docs",T.target="_blank",T.rel="noreferrer",T.textContent="Open-Meteo",P1.replaceChildren(T," · 校园网格 "+S.time.replace("T"," ")+" · "+S.label+" · "+S.temperature+" °C"+(Z1?" · "+Z1:""))}async function u8(){if(!R||!W()||document.hidden||c||Date.now()<A)return;c=!0;let Z1=++k;g2(S?"更新中":"正在读取校园网格天气…");try{let P1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),U=await fetch("https://api.open-meteo.com/v1/forecast?"+P1,{signal:AbortSignal.timeout(9000)});if(!U.ok)throw Error("weather");let{current:T}=await U.json();if(Z1!==k)return;let y=I0(T);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(y.key!==B||Math.abs(y.cloud-(F??W3[B].cloud))>0.03))j={from:x1.envWeather.value.clone(),start:performance.now()};S=y;try{localStorage.setItem(b,JSON.stringify(T))}catch{}A=Date.now()+900000,g2(),e1()}catch{if(Z1!==k)return;A=Date.now()+120000,g2(S?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(Z1===k)c=!1}}Q("env-grid").onclick=()=>{b2(),R=!0,A=0,u8(),e1(),V()};let P8=Q("env-button"),c8=Q("env-panel");function t8(Z1){c3(c8,P8,Z1)}P8.onclick=()=>t8(P8.getAttribute("aria-expanded")!=="true"),P8.addEventListener("keydown",(Z1)=>{if(Z1.key==="Escape")t8(!1)}),Q("view").parentElement.addEventListener("pointerdown",(Z1)=>{if(!c8.hidden&&!c8.contains(Z1.target)&&!P8.contains(Z1.target)&&!(m3()&&Z1.target.closest("#orbit-canvas,#pins"))&&!Z1.target.closest(".zoom,.orientation"))t8(!1)}),c8.addEventListener("keydown",(Z1)=>{if(Z1.key==="Escape")t8(!1),P8.focus()});let K3=()=>{if(!W()||document.hidden)return;if(u8(),!M)return;let Z1=x3();if(Z1.date!==K||Z1.minutes!==I)({date:K,minutes:I}=Z1),e1()};return setInterval(K3,1e4),document.addEventListener("visibilitychange",K3),e1(),{renderShadow:o2,suspend(){G.suspend(),clearTimeout(w),w=setTimeout(()=>{E=!1;for(let Z1 of P2.splice(0))Z1.dispose()},1e4),clearTimeout(D),j=null},resume(){clearTimeout(w),G.resume()},invalidate(){L=!0,e=-1,e1()},recast(){u1=!0,e=-1,e1()},motion(Z1){Y2=Z1},focus(Z1,P1){if(!J1.equals(P1.matrixWorld)||P1.zoom!==l)J1.copy(P1.matrixWorld),l=P1.zoom,n=performance.now();if(B2.dataset.tone==="sky"&&v.apparent<16&&v.apparent>-9){let q2=Math.atan2(P1.position.x-Z1.x,P1.position.z-Z1.z),k2=Math.cos(q2)*x1.envSun.value.x-Math.sin(q2)*x1.envSun.value.z,s2=Math.round(50+k2*64);if(s2!==r1)r1=s2,B2.style.setProperty("--sun-side",s2+"%")}let U=(P1.right-P1.left)/P1.zoom,T=(P1.top-P1.bottom)/P1.zoom;if(x1.envSpan.value=T,P.length=0,P1.matrixWorld.extractBasis(C1,b1,L1),L1.negate(),L1.y<-0.05)for(let q2 of[P1.left,P1.right])for(let k2 of[P1.top,P1.bottom])for(let s2 of[-4,30]){let N8=$1.copy(P1.position).addScaledVector(C1,q2/P1.zoom).addScaledVector(b1,k2/P1.zoom);P.push(N8.clone().addScaledVector(L1,(Z1.y+s2-N8.y)/L1.y))}let y=1/Math.max(0.33,(P1.position.y-Z1.y)/P1.position.distanceTo(Z1)),d=Math.max(U,T*y)+Math.min(1100,150/Math.max(0.07,x1.envSun.value.y)),q1=[320,640,1280,2560].find((q2)=>q2>=d),z1=Math.min(1,Math.max(0,Math.log(d/400)/Math.log(3.2)));W2=1-z1*z1*(3-2*z1);let p1=q1?Math.round(Z1.x/(q1*0.75))*q1*0.75:0,E2=q1?Math.round(Z1.z/(q1*0.75))*q1*0.75:0,n1=[q1,p1,E2].join("/");if(n1!==F1){if(F1=n1,L=!0,Y1=!1,$2.length=0,a1=q1||0,q1)for(let q2 of[-q1,q1])for(let k2 of[-q1,q1])for(let s2 of[-20,150])$2.push(new o1.Vector3(p1+q2,s2,E2+k2))}x1.envFocus.value.copy(Z1),x1.envEye.value.copy(_7.subVectors(Z1,P1.position).normalize());let _2=39.992-Z1.z/111034.48,v2=116.304+Z1.x/85403.82;if(Math.max(Math.abs(_2-r),Math.abs(v2-M1))>=0.0001)r=_2,M1=v2,e1(),clearTimeout(t),t=setTimeout(()=>{if(q&&v.apparent>0&&f1.angleTo(x1.envSun.value)>0.0004)L=!0,Y()},180)},physical(Z1){q=Z1,x1.envPhysical.value=Number(Z1),L=!0,e1()},write(Z1){if(!M)Z1.set("date",K),Z1.set("time",M3(I));if(!R)Z1.set("weather",B);if(!R&&F!==null)Z1.set("cloud",F)},restore(Z1){let P1=R;b2();let U=Number(Z1.get("cloud"));if(Z1.has("cloud")&&Number.isFinite(U)&&U>=0&&U<=1)F=U;let T=b5(Z1.get("time")),y=f5(Z1.get("date"))?Z1.get("date"):null;if(M=T===null&&!y,{date:K,minutes:I}=x3(),y)K=y;if(T!==null)I=T;if(R=!Object.hasOwn(W3,Z1.get("weather")),B=R?S?.key||"clear":Z1.get("weather"),R){if(F=S?.cloud??null,!P1)A=0;g2(S?"":Date.now()<A?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),u8()}e1()}}}import*as O2 from"three";function p5($,J){let X=new Int16Array(J);if(X.length!==$.cols*$.rows)throw Error("Terrain dimensions");for(let W=1;W<$.cols;W++)X[W]+=X[W-1];for(let W=1,G=$.cols;W<$.rows;W++)for(let O=0;O<$.cols;O++,G++)X[G]+=X[G-$.cols]+(O?X[G-1]-X[G-$.cols-1]:0);let[N,_]=$.bounds,Y=$.step,V=(W,G,O)=>Math.max(G,Math.min(O,W));function Q(W,G){let O=V((W-N)/Y,0,$.cols-1.00001),K=V((G-_)/Y,0,$.rows-1.00001),I=Math.floor(O),B=Math.floor(K),M=B*$.cols+I,q=O-I,L=K-B;if(q+L<=1)return(X[M]+(X[M+1]-X[M])*q+(X[M+$.cols]-X[M])*L)/100;let j=M+$.cols+1;return(X[j]+(X[j-1]-X[j])*(1-q)+(X[j-$.cols]-X[j])*(1-L))/100}return{h:X,height:Q}}import*as _0 from"three";var m5=new Map;function d3($){let J=m5.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=B8("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((X)=>{return X.anisotropy=8,X}).catch((X)=>{throw J.retryAt=Date.now()+30000,X}),m5.set($,J);return J.promise}var O0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function c5(){x1.envTier.value=h2().surfaceDetail?P3.indexOf(K8.tier):0}c5();W8(c5);function d5($=h2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var E7=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],L7=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],l5={materialInfo:{value:E7.map(($)=>new _0.Vector4(...$))},materialMean:{value:L7.map(($)=>new _0.Vector4(...$))}},o5=`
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
`;import*as G2 from"three";async function F0($="art/3d/"){let J=(g,m)=>l2($+g,{read:m,fetcher:_8}),X=new G2.TextureLoader,N=["geography","sinolc"].map((g)=>F3($+g+"-first.webp")||$+g+".webp"),_=(g)=>R8((m)=>B8(g,m?{cache:"reload"}:void 0)),Y=$==="art/tsinghua/",[V,Q,W,G,O,K,I,B]=await Promise.all([J("geography.json","json"),l2(U0($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:_8}),...N.map(_),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((g)=>_($+g)),Y?_($+"ground-extent.png"):null]),M=new G2.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(M.needsUpdate=!0,B)B.format=G2.RedFormat,B.flipY=!1,B.generateMipmaps=!1,B.minFilter=G2.LinearFilter,B.magFilter=G2.LinearFilter,B.needsUpdate=!0;let q=()=>{},L=new Set;function j(g,m,S1=!1){if(L.has(g))return;L.add(g),X.load($+m,(D1)=>{if(D1.flipY=!1,D1.generateMipmaps=!1,D1.minFilter=G2.NearestFilter,D1.magFilter=G2.NearestFilter,S1)D1.format=G2.RedFormat;D1.needsUpdate=!0,C[g].value=D1,q()},void 0,()=>L.delete(g))}let{h:D,height:F}=p5(V,Q),[k,R,A,S]=V.bounds,c=V.step,b=new Float32Array(D.length*3);for(let g=0;g<V.rows;g++)for(let m=0;m<V.cols;m++){let S1=g*V.cols+m;b[3*S1]=k+c*m,b[3*S1+1]=D[S1]/100,b[3*S1+2]=R+c*g}let r=new G2.BufferAttribute(b,3),M1=new Int16Array(D.length*3);for(let g=0;g<V.rows;g++)for(let m=0;m<V.cols;m++){let S1=g*V.cols+m,D1=m>0?S1-1:S1,s1=m<V.cols-1?S1+1:S1,B2=g>0?S1-V.cols:S1,r1=g<V.rows-1?S1+V.cols:S1,X2=(D[D1]-D[s1])/(100*c*(s1-D1||1)),$2=(D[B2]-D[r1])/(100*c*((r1-B2)/V.cols||1)),a1=Math.hypot(X2,1,$2);M1[3*S1]=Math.round(X2/a1*32767),M1[3*S1+1]=Math.round(32767/a1),M1[3*S1+2]=Math.round($2/a1*32767)}let o=new G2.BufferAttribute(M1,3,!0);for(let g of[G,O,K,I])g.format=G2.RedFormat;for(let g of[W,G,O,K,I])g.flipY=!1,g.generateMipmaps=!1,g.minFilter=G2.NearestFilter,g.magFilter=G2.NearestFilter,g.needsUpdate=!0;if(N.some((g)=>g.includes("-first.webp")))N3.then(()=>Promise.all(["geography","sinolc"].map((g)=>_($+g+".webp")))).then(([g,m])=>{m.format=G2.RedFormat;for(let S1 of[g,m])S1.flipY=!1,S1.generateMipmaps=!1,S1.minFilter=G2.NearestFilter,S1.magFilter=G2.NearestFilter,S1.needsUpdate=!0;C.cover.value.dispose(),C.sino.value.dispose(),C.cover.value=g,C.sino.value=m,q()},(g)=>console.warn("Full class rasters",$,g));let h=!1,v=!1,C={...x1,lawnField:{value:M},lawnReady:{value:0},sportCover:{value:I},sportGrain:{value:M},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:M},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new G2.Vector3(1,1,1))},sceneClass:{value:K},sino:{value:G},evidence:{value:O},compareWater:{value:!1},satellite:{value:M},baseline:{value:0},outlines:{value:!0},cover:{value:W},chm:{value:M},bounds:{value:new G2.Vector4(k,R,A-k,S-R)},base:{value:V.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:B||M}},e=$==="art/tsinghua/"?{REGIONAL:1}:{},K1=new G2.ShaderMaterial({uniforms:C,defines:e,vertexShader:`
    uniform vec4 bounds;varying vec3 ground,smoothNormal;varying vec2 mapUV;
    void main(){ground=position;smoothNormal=normal;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${Z8}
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
    }`}),U1=new G2.Group,I1=72,H1=[],R1=new Uint32Array((V.cols-1)*(V.rows-1)*6),u=0,V1=new G2.BufferAttribute(R1,1);for(let g=0;g<V.rows-1;g+=I1)for(let m=0;m<V.cols-1;m+=I1){let S1=Math.min(m+I1,V.cols-1),D1=Math.min(g+I1,V.rows-1),s1=u,B2=1/0,r1=-1/0;for(let a1=g;a1<=D1;a1++)for(let W2=m;W2<=S1;W2++){let Y1=a1*V.cols+W2;if(B2=Math.min(B2,D[Y1]),r1=Math.max(r1,D[Y1]),a1===D1||W2===S1)continue;R1[u++]=Y1,R1[u++]=Y1+V.cols,R1[u++]=Y1+1,R1[u++]=Y1+V.cols,R1[u++]=Y1+V.cols+1,R1[u++]=Y1+1}let X2=new G2.BufferGeometry;X2.setAttribute("position",r),X2.setAttribute("normal",o),X2.setIndex(V1),X2.setDrawRange(s1,u-s1),X2.boundingBox=new G2.Box3(new G2.Vector3(k+m*c,B2/100,R+g*c),new G2.Vector3(k+S1*c,r1/100,R+D1*c)),X2.boundingSphere=X2.boundingBox.getBoundingSphere(new G2.Sphere);let $2=new G2.Mesh(X2,K1);H1.push($2),U1.add($2)}let _1=new G2.ShaderMaterial({uniforms:C,defines:{...e,SOLID:1},vertexShader:K1.vertexShader,fragmentShader:K1.fragmentShader}),w1=[];for(let g=0;g<V.rows-1;g+=I1)for(let m=0;m<V.cols-1;m+=I1)w1.push([m,g,Math.min(m+I1,V.cols-1),Math.min(g+I1,V.rows-1)]);x8.then(()=>A7(W.image)).then((g)=>{if(!g)return;let m=w1.map(([D1,s1,B2,r1])=>{let X2=Math.max(0,Math.floor(D1/(V.cols-1)*g.width)-1),$2=Math.min(g.width-1,Math.ceil(B2/(V.cols-1)*g.width)+1),a1=Math.max(0,Math.floor(s1/(V.rows-1)*g.height)-1),W2=Math.min(g.height-1,Math.ceil(r1/(V.rows-1)*g.height)+1);for(let Y1=a1>>4;Y1<=W2>>4;Y1++)for(let F1=X2>>4;F1<=$2>>4;F1++)if(!g.full[Y1*g.cols+F1])return!1;return!0});if(!m.some(Boolean))return;let S1=new G2.Mesh(new G2.BufferGeometry,_1);S1.geometry.setAttribute("position",new G2.Float32BufferAttribute(new Float32Array(9),3)),S1.geometry.setAttribute("normal",new G2.Float32BufferAttribute(new Float32Array(9),3)),S1.frustumCulled=!1,s8(S1,()=>{S1.geometry.dispose(),H1.forEach((D1,s1)=>{if(m[s1])D1.material=_1}),q()})}).catch((g)=>console.warn("Ground coverage",g));let h1=new G2.BufferGeometry;h1.setAttribute("position",r),h1.setAttribute("normal",o),h1.setIndex(V1),h1.boundingBox=H1.reduce((g,m)=>g.union(m.geometry.boundingBox),new G2.Box3),h1.boundingSphere=h1.boundingBox.getBoundingSphere(new G2.Sphere);let V2=new G2.Mesh(h1,K1);V2.visible=!1,U1.add(V2);let K2=new Map;function p(g){if(K2.has(g))return K2.get(g);let m=Math.ceil((V.cols-1)/g),S1=Math.ceil((V.rows-1)/g),D1=new Uint32Array(m*S1*6),s1=0;for(let r1=0;r1<V.rows-1;r1+=g)for(let X2=0;X2<V.cols-1;X2+=g){let $2=Math.min(X2+g,V.cols-1),a1=Math.min(r1+g,V.rows-1),W2=r1*V.cols+X2,Y1=r1*V.cols+$2,F1=a1*V.cols+X2,t=a1*V.cols+$2;D1[s1++]=W2,D1[s1++]=F1,D1[s1++]=Y1,D1[s1++]=F1,D1[s1++]=t,D1[s1++]=Y1}let B2=new G2.BufferAttribute(D1.subarray(0,s1),1);return K2.set(g,B2),B2}return{mesh:U1,height:F,info:V,thematic:C,merge(g,m=1){let S1=m===!0?2:m||1,D1=S1>1?p(S1):V1;if(h1.index!==D1)h1.setIndex(D1);if(V2.visible===g)return;V2.visible=g;for(let s1 of H1)s1.visible=!g},detail(g,m,S1){if(g<0.6&&!v)v=!0,R8(()=>B8($+"lawn-field.webp",{priority:"low"})).then((D1)=>{D1.format=G2.RedFormat,D1.generateMipmaps=!1,D1.minFilter=G2.LinearFilter,D1.magFilter=G2.LinearFilter,D1.needsUpdate=!0,C.lawnField.value=D1,C.lawnReady.value=1,q()}).catch(()=>{v=!1});if(g>=0.16||C.sportReady.value||h)return;if(!V.sportsBounds?.some(([D1,s1,B2,r1])=>m.x+S1>=D1&&m.x-S1<=B2&&m.z+S1>=s1&&m.z-S1<=r1))return;h=!0,d3("athletics-grain").then((D1)=>{C.sportGrain.value=D1,C.sportReady.value=1,q()}).catch(()=>{}).finally(()=>{h=!1})},onChange(g){q=g},set(g,m){if(g==="baseline"&&m===1)j("satellite","sentinel-rgb.webp");if(g==="canopyHeights"&&m)j("chm","canopy.png",!0);if((g==="contours"||g==="districtView")&&m)j("districtTex","districts.png");C[g].value=m}}}async function A7($){let J=$?.width,X=$?.height;if(!J||!X||typeof OffscreenCanvas!=="function")return null;let N=Math.ceil(J/16),_=Math.ceil(X/16),Y=new Uint8Array(N*_).fill(1),V=128,Q=new OffscreenCanvas(J,V),W=Q.getContext("2d",{willReadFrequently:!0});if(!W)return null;for(let G=0;G<X;G+=V){let O=Math.min(V,X-G);W.clearRect(0,0,J,V),W.drawImage($,0,G,J,O,0,0,J,O);let K=W.getImageData(0,0,J,O).data;for(let I=0;I<O;I++){let B=(G+I>>4)*N,M=I*J*4;for(let q=0;q<J;q++)if(K[M+q*4+3]<1)Y[B+(q>>4)]=0}await new Promise((I)=>setTimeout(I,0))}return{width:J,height:X,cols:N,full:Y}}import*as T2 from"three";function n5($,J){let{band:X,stroke:N,crossing:_,polygon:Y,guideArrow:V}=J;for(let Q of $){let L=function(D,F,k){if(!q.has(D))q.set(D,{type:F,points:[]});q.get(D).points.push(k)},j=function(D=new Set){for(let[F,k]of q)if(!D.has(F)){if(k.points.length>=2)N(k.type,k.points);q.delete(F)}},W=Q.sections,G=Q.axis==="x",O=Q.name==="成府路",K=(D,F)=>G?[D,F]:[F,D],I=(D)=>Q.openings.some(([F,k])=>D>=F&&D<=k),B=(D,F,k)=>{let[R,A,S,c,b]=D;return K(R,F<0?A+(S-A)*k:c+(b-c)*k)};for(let D of Q.links){let F=D.kind==="footway",k=D.kind==="cycleway";J.link(D.points,F?2.2:k?3.3:D.kind==="service"?4.2:6,F?"#b9b2a2":k?"#93958d":"#777a76",F?2:1)}let M=(D,F)=>Q.shoulderOpenings[D].some(([k,R])=>F>=k&&F<=R),q=new Map;for(let D=0;D<W.length;D++){let b=function(r,M1,o){c.add(r),L(r,M1,o)},[F,k,R,A,S]=W[D];if(D){let[r,M1,o,h,v]=W[D-1],C=(F+r)/2,e=(K1,U1,I1,H1,R1,u,V1)=>X(K(r,K1),K(r,U1),K(F,I1),K(F,H1),R1,u,V1);e(M1,v,S,k,"#757775",0.09,1);{if(!I(C)&&(h-o>0.45||A-R>0.45)){if(e(o,h,A,R,O?"#b5b2a5":"#7b9055",0.115,O?2:5),!O&&h-o>1.2&&A-R>1.2)e(o,o+0.2,R+0.2,R,"#b7b2a3",0.125,0),e(h-0.2,h,A,A-0.2,"#b7b2a3",0.125,0)}if(!G&&!M(1,C)){let K1=(U1)=>U1<135?1.15+0.8*Math.max(0,(U1+460)/595):2.1;e(v,v+K1(r),S+K1(F),S,"#b8ad9c",0.074,2)}else if(O)for(let K1 of[-1,1]){if(M(K1<0?0:1,C))continue;let U1=K1<0?M1:v,I1=K1<0?k:S;e(U1,U1+K1*1.5,I1+K1*1.5,I1,"#a4a58a",0.092,1),e(U1+K1*1.5,U1+K1*4.7,I1+K1*4.7,I1+K1*1.5,"#999a93",0.087,1)}}}if(I(F)){j();continue}let c=new Set;if(A-R<0.45)b("center","opposing",K(F,(A+R)/2));for(let r of[-1,1]){let M1=r<0?k:S;if(!M(r<0?0:1,F))b("edge"+r,"edge",K(F,M1-r*0.28));if(Q.dividedRuns.some(([h,v,C])=>h===r&&F>=v&&F<=C)){let h=Q.dividedLanes;for(let v=1;v<h;v++)b(r+"lane"+v,"lane",B(W[D],r,v/h))}else if(G)b("cycle"+r,"edge",K(F,M1-r*2.65));if(D%22===12){let h=(G?1:-1)*r;V(B(W[D],r,0.5),G?[h,0]:[0,h])}}j(c)}j();for(let D of Q.crossingStations){let F=W.findIndex((b)=>b[0]>=D);if(F<=0)continue;let k=W[F-1],R=W[F],A=(D-k[0])/(R[0]-k[0]),S=(b)=>k[b]+A*(R[b]-k[b]),c=S(3)-S(2)>1?[[S(1),S(2)],[S(3),S(4)]]:[[S(1),S(4)]];for(let[b,r]of c)_([K(D,b+0.25),K(D,r-0.25)],4);for(let b of[-1,1]){let r=(G?1:-1)*b,M1=D-r*4.1,o=b<0?S(1):S(3),h=b<0?S(2):S(4);N("stop",[K(M1,o+0.25),K(M1,h-0.25)])}}if(!G){let D=W.find((S)=>S[0]>=144),F=W.find((S)=>S[0]>=168),k=(D[2]+D[3])/2,R=(F[2]+F[3])/2,A=(S)=>K(D[0]+(F[0]-D[0])*S,k+(R-k)*S);for(let S=1;S<11;S++){let c=S/11,[b,r]=A(c),M1=c*1.75;Y([[b-M1,r+0.85],[b+M1,r-0.85],[b+M1,r-0.55],[b-M1,r+1.15]],"#e2decd",0.158)}}}}function i5($,J){let{stroke:X,polygon:N,profile:_,atDistance:Y,flat:V,quad:Q,beam:W}=J;for(let G of $.edges)X("seam",G);for(let G of $.observedEdges)X("curbJoint",G);for(let G of $.parking)N(G.ring,"#96948b",0.074);for(let G of $.bikes)N(G.ring,"#b2aa9b",0.074);for(let G of $.parking)for(let O of G.rows)X("parking",O);for(let G of $.bikes)for(let[O,K]of G.rows){let I=V(...O,0.73),B=V(...K,0.73);W(V(...O,0.07),I,0.052,"#827e72"),W(I,B,0.052,"#a29e92"),W(B,V(...K,0.07),0.052,"#827e72")}for(let G of $.stairs){let O=_(G.points,1.25),K=O.at(-1).d,I=G.count||Math.max(2,Math.round(K/0.43)),B=(L,j)=>[-1,1].map((D)=>V(L.x+D*L.nx*G.width/2,L.z+D*L.nz*G.width/2,j)),M=B(O[0],0.085),q;for(let L=1;L<=I;L++){let j=B(Y(O,L*K/I),0.085),D=Math.max(...[...M,...j].map((k)=>k[1])),F=([k,,R],A)=>[k,A,R];if(Q(F(M[0],D),F(M[1],D),F(j[1],D),F(j[0],D),L%2?"#b1aa97":"#b9b19e"),q!==void 0)Q(F(M[0],q),F(M[1],q),F(M[1],D),F(M[0],D),"#948d7c");q=D,M=j}}for(let G of $.fixtures){let[O,K]=G.p;if(G.type==="bollard"){W(V(O,K,0.04),V(O,K,0.85),0.18,"#787971");continue}let[I,B]=G.dir,M=(q,L,j)=>V(O+q*I-L*B,K+q*B+L*I,j);if(W(M(-3.4,0,0),M(-3.4,0,2.9),0.12,"#6f777a"),Q(M(-3.4,-0.05,1.7),M(-3.4,0.55,1.7),M(-3.4,0.55,2.85),M(-3.4,-0.05,2.85),"#c9cfd2"),W(M(-3.4,0.25,2.86),M(-3.4,0.25,2.98),0.62,"#3f6f9a"),G.shelter){for(let F of[-2.8,0,2.8])W(M(F,0.95,0),M(F,0.95,2.55),0.1,"#737a7d"),W(M(F,-0.19999999999999998,0),M(F,-0.19999999999999998,2.55),0.08,"#737a7d");let D=(F,k,R)=>M(F,k,R);Q(D(-3.1,-0.6,2.75),D(3.1,-0.6,2.75),D(3.1,1.2,2.75),D(-3.1,1.2,2.75),"#c8cbca"),Q(D(-3.1,-0.6,2.55),D(3.1,-0.6,2.55),D(3.1,1.2,2.55),D(-3.1,1.2,2.55),"#8e9394");for(let[F,k,R,A]of[[-3.1,-0.6,3.1,-0.6],[-3.1,1.2,3.1,1.2],[-3.1,-0.6,-3.1,1.2],[3.1,-0.6,3.1,1.2]])Q(D(F,k,2.55),D(R,A,2.55),D(R,A,2.75),D(F,k,2.75),"#aeb2b2");Q(M(-2.8,0.95,0.25),M(2.8,0.95,0.25),M(2.8,0.95,2.2),M(-2.8,0.95,2.2),"#93a3a6");for(let F of[0.83,1.0699999999999998])Q(M(2.15,F,0.1),M(2.8,F,0.1),M(2.8,F,2.1),M(2.15,F,2.1),"#d9dcd4");Q(M(2.15,0.83,2.1),M(2.8,0.83,2.1),M(2.8,1.0699999999999998,2.1),M(2.15,1.0699999999999998,2.1),"#9ea3a3")}if(G.bench||G.shelter)W(M(-1.6,0.55,0.46),M(1.6,0.55,0.46),0.38,"#8a8f90")}}var l3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function E0($,J){if($.length<2)return $;let[X,N]=J||(([I,B])=>[B[1]-I[1],I[0]-B[0]])([$[0],$.at(-1)]),_=Math.hypot(X,N),Y=X/_,V=N/_,Q=-V,W=Y,G=0;for(let[I,B]of $)G+=I*Y+B*V;G/=$.length;let O=$.map(([I,B])=>I*Q+B*W),K=[Math.min(...O),Math.max(...O)];if($[0][0]*Q+$[0][1]*W>$.at(-1)[0]*Q+$.at(-1)[1]*W)K.reverse();return K.map((I)=>[G*Y+I*Q,G*V+I*W])}function s5($,J,X=l3.crosswalk.depth,N){let{bar:_,gap:Y}=l3.crosswalk,V=$.at(-1).d,Q=Math.floor((V+Y)/(_+Y)),W=(V-(Q-1)*(_+Y))/2,G=[];for(let O=0;O<Q;O++){let K=J($,W+O*(_+Y)),[I,B]=N||[K.nx,K.nz],M=X/(2*Math.hypot(I,B));G.push([[-1,1].map((q)=>[K.x+q*I*M,K.z+q*B*M]),_])}return G}var P7={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function L0({center:$,direction:J,length:X,movement:N}){let _=Math.hypot(...J),Y=J[0]/_,V=J[1]/_;return P7[N].map(([Q,W])=>[$[0]+X*(W*Y+Q*V),$[1]+X*(W*V-Q*Y)])}var Q3="#eee9d9",r5="#c7c6b6",A0=new Map;function O8($){if(!A0.has($))A0.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return A0.get($)}var a5="#6b6d6a",C7="#999791";async function t5(){let $=F3("art/environment/city-first.webp"),[J,X,N,_]=await Promise.all([l2("art/3d/surfaces.json",{fetcher:_8}),l2("data/zhongguancun-avenue.json",{fetcher:_8}),R8((Q)=>B8($||"art/environment/city-preview.webp?v=16200",Q?{cache:"reload"}:void 0)),R8((Q)=>B8("art/environment/city-land.webp?v=3",Q?{cache:"reload"}:void 0))]);N.anisotropy=4,x1.envCityMap.value=N,N.userData.standIn=Boolean($),x1.envLandMap.value=_;let Y=(Q)=>l2(Q,{read:"blob"}).then((W)=>new Response(W.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),V=x8.then(()=>Promise.all([Y("art/3d/paving.bin.gz"),Y("art/3d/bridge-decks.bin.gz"),l2("art/3d/footbridges.json")])).then(([Q,W,G])=>({packed:Q,deckBuffer:W,footbridges:G}));return{data:J,avenue:X,context:N,heavy:V}}function e5($,J,X,N,{data:_,avenue:Y,context:V,heavy:Q},W){let G=V,{height:O}=J,K=new T2.Group,I=new T2.Group,B=new T2.Group,M=new Map;$.add(K,I),B.visible=!1,K.add(B);let[q,L,j,D]=J3,F=new T2.PlaneGeometry(j-q,D-L,180,150);F.rotateX(-Math.PI/2),F.translate((j+q)/2,0,(L+D)/2);let k=F.attributes.position;for(let C=0;C<k.count;C++)k.setY(C,N(k.getX(C),k.getZ(C))-0.7);let R=new T2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${Z8}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),A=new T2.Mesh(F,R);A.renderOrder=S5,$.add(A);let S=!1,c=0;if(G.userData.standIn)N3.then(()=>R8(()=>B8("art/environment/city-preview.webp?v=16200"))).then((C)=>{if(C.anisotropy=4,x1.envCityMap.value===G)x1.envCityMap.value=C,X();G.dispose(),G=C},(C)=>console.warn("City map",C));function b(C){let e=h2().textureSize>=1024?6:3;if(S||C>e||Date.now()<c)return;S=!0,E3.then(()=>B8("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((K1)=>{K1.anisotropy=4,x1.envCityMap.value=K1,G.dispose(),X()},()=>{S=!1,c=Date.now()+30000})}let r=[],M1=!1,h={data:_,roads:K,sports:I,outer:A,guide:B,detail:b,setWide:(C)=>{M1=C;for(let e of r)e.setWide(C)}};Promise.all([Q,i8()]).then(([C])=>Y3(()=>v(C))).catch((C)=>console.error("Campus surfaces",C));function v({packed:C,deckBuffer:e,footbridges:K1}){function U1(E,w,x,f,s,W1=0,E1=null){let N1=E.id+":"+Math.floor(w[0]/175)+","+Math.floor(w[2]/175),$1=M.get(N1);if(!$1)$1={group:E,p:[],c:[],k:[],a:[]},M.set(N1,$1);if($1.p.push(...w,...x,...f),$1.c.push(...s,...s,...s),$1.k.push(W1,W1,W1),E===I)$1.a.push(...E1?E1.flat():[0,0,0,0,0,0,0,0,0])}function I1(E,w,x){return[E,O(E,w)+x,w]}function H1(E,w,x,f,s,W1,E1=0,N1=null){U1(E,w,x,f,W1,E1,N1&&[N1[0],N1[1],N1[2]]),U1(E,w,f,s,W1,E1,N1&&[N1[0],N1[2],N1[3]])}let R1={groundExtent:W?.groundExtent??{value:null},extentBounds:W?.bounds??{value:new T2.Vector4(0,0,1,1)}},u=2,V1={value:0},_1=new T2.Vector2,w1=(E)=>new T2.ShaderMaterial({side:T2.DoubleSide,uniforms:{...J.thematic,...R1,...E?{linePixel:V1}:{}},defines:{...W?.groundExtent?{GROUND_EXTENT:1}:{},...E?{LINES:1}:{}},...E?{transparent:!0,depthWrite:!1,blending:T2.CustomBlending,blendEquation:T2.AddEquation,blendSrc:T2.SrcAlphaFactor,blendDst:T2.OneMinusSrcAlphaFactor,blendSrcAlpha:T2.ZeroFactor,blendDstAlpha:T2.OneFactor}:{},vertexShader:`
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
    ${Z8}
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
    }`}),h1=w1(!1),V2=w1(!0);function K2(E,w,x){if(!x.isOrthographicCamera){V1.value=0;return}let f=E.getRenderTarget(),s=f?f.height:E.getDrawingBufferSize(_1).y;V1.value=(x.top-x.bottom)/x.zoom/Math.max(1,s)}function p(E,w=2.4){let x=[],f=0;for(let s=1;s<E.length;s++){let[W1,E1]=E[s-1],[N1,$1]=E[s],C1=N1-W1,b1=$1-E1,L1=Math.hypot(C1,b1);if(L1<0.003)continue;let d1=Math.ceil(L1/w);for(let t1=0;t1<d1;t1++)x.push([W1+C1*t1/d1,E1+b1*t1/d1,f+L1*t1/d1]);f+=L1}if(f)x.push([...E.at(-1),f]);return x.map(([s,W1,E1],N1)=>{let $1=x[Math.max(0,N1-1)],C1=x[Math.min(x.length-1,N1+1)],b1=C1[0]-$1[0],L1=C1[1]-$1[1],d1=Math.hypot(b1,L1)||1;return{x:s,z:W1,d:E1,nx:-L1/d1,nz:b1/d1}})}function g(E,w,x){let f=E.x+w*E.nx,s=E.z+w*E.nz;return[f,x===null?O(f,s):x,s]}function m(E,w,x){let f={};for(let s of["x","z","nx","nz","d"])f[s]=E[s]+(w[s]-E[s])*x;return f}function S1(E,w,x,f,s,W1,E1=0,N1=null){let $1=O8(s);for(let C1=1;C1<w.length;C1++){let b1=w[C1-1],L1=w[C1];if(L1.d<=b1.d)continue;for(let d1=b1.d;d1<L1.d-0.00001;){let t1=N1?N1[0]+N1[1]:1,B1=d1-Math.floor((d1+0.0000001)/t1)*t1,L2=!N1||B1<N1[0]-0.0000001,m1=N1?Math.min(L1.d,d1-B1+(L2?N1[0]:t1)):L1.d;if(L2){let N2=m(b1,L1,(d1-b1.d)/(L1.d-b1.d)),z2=m(b1,L1,(m1-b1.d)/(L1.d-b1.d)),C2=[[N2,-1],[N2,1],[z2,1],[z2,-1]],H2=C2.map(([w2,e1])=>{let o2=g(w2,x+e1*f/2,null);return o2[1]+=W1,o2});H1(E,...H2,$1,E1,E===I?C2.map(([w2,e1])=>[w2.nx*e1*f/2,0,w2.nz*e1*f/2]):null)}d1=m1}}}function D1(E,w,x,f,s){let W1=new T2.Vector3(...w),E1=new T2.Vector3(...x),N1=E1.clone().sub(W1).normalize(),$1=new T2.Vector3().crossVectors(N1,Math.abs(N1.y)>0.9?new T2.Vector3(1,0,0):new T2.Vector3(0,1,0)).normalize().multiplyScalar(f/2),C1=new T2.Vector3().crossVectors(N1,$1).normalize().multiplyScalar(f/2),b1=(B1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([L2,m1])=>B1.clone().addScaledVector($1,L2).addScaledVector(C1,m1).toArray()),L1=b1(W1),d1=b1(E1),t1=O8(s);for(let B1=0;B1<4;B1++)H1(E,L1[B1],L1[(B1+1)%4],d1[(B1+1)%4],d1[B1],t1);H1(E,...d1,t1)}let s1=new DataView(C);for(let E=0;E<s1.byteLength;E+=14){let w=s1.getUint16(E+12,!0),x=[0,4,8].map((f)=>I1(s1.getInt16(E+f,!0)/16,s1.getInt16(E+f+2,!0)/16,0.032));U1(K,...x,O8(w===1?a5:w===4?"#a09b90":C7),w)}let B2=new DataView(e);for(let E=0;E<B2.byteLength;E+=40){if(B2.getUint8(E+39))continue;let w=[0,12,24].map((x)=>[0,4,8].map((f)=>B2.getFloat32(E+x+f,!0)));U1(K,...w,[36,37,38].map((x)=>B2.getUint8(E+x)/255))}function r1(E,w){let x=1;while(x<E.length-1&&E[x].d<w)x++;let f=E[x-1],s=E[x];return m(f,s,T2.MathUtils.clamp((w-f.d)/(s.d-f.d),0,1))}function X2(E,w,x=0){let f=l3[E];S1(K,w,x,f.width,f.color||Q3,f.lift??0.158,0,f.pattern)}function $2(E,w,x){for(let[f,s]of s5(p(E0(E,x),1),r1,w,x))S1(K,p(f,1),0,s,"#dedbcc",0.162)}function a1(E,w,x){let f=T2.ShapeUtils.triangulateShape(E.map(([s,W1])=>new T2.Vector2(s,W1)),[]);for(let s of f)U1(K,...s.map((W1)=>I1(...E[W1],x)),O8(w))}let W2=Y.sections,Y1=(E)=>Y.openings.some(([w,x])=>E>=w&&E<=x);function F1(E,w,x){return I1(E,w,x)}function t(E,w){if(w<W2[0][0]||w>W2.at(-1)[0])return!1;let x=Math.min(W2.length-1,Math.round((w-W2[0][0])/2));return E>=W2[x][1]-0.45&&E<=W2[x][3]+0.45}function f1(E,w){let x=E.findIndex((E1)=>E1[0]>=w);if(x<=0)return x===0?E[0]:E.at(-1);let f=E[x-1],s=E[x],W1=(w-f[0])/(s[0]-f[0]);return f.map((E1,N1)=>E1+(s[N1]-E1)*W1)}let Q2=Y.junction.verges;for(let E=1;E<W2.length;E++){let[w,x,,f]=W2[E-1],[s,W1,,E1]=W2[E];if(w<Q2[0][0]||s>Q2.at(-1)[0]||Y1((w+s)/2))continue;let[,N1,$1]=f1(Q2,w),[,C1,b1]=f1(Q2,s);for(let[L1,d1,t1,B1]of[[N1,x,W1,C1],[f,$1,b1,E1]])H1(K,I1(L1,w,0.052),I1(d1,w,0.052),I1(t1,s,0.052),I1(B1,s,0.052),O8("#9a958b"),2)}let J2=(E)=>{let w=W2[0][0],x=W2.at(-1)[0],f=[];return E.forEach((s,W1)=>{let E1=E[W1-1];if(E1){for(let N1 of E1[1]<s[1]?[w,x]:[x,w])if((E1[1]-N1)*(s[1]-N1)<0)f.push([E1[0]+(s[0]-E1[0])*(N1-E1[1])/(s[1]-E1[1]),N1])}if(s[1]>=w&&s[1]<=x)f.push(s)}),f};for(let E of Y.sides){let w=J2(E.points);if(w.length<2)continue;let x=p(w,1.7),f=E.kind==="footway",s=E.kind==="cycleway";S1(K,x,0,f?2.45:s?3.1:4.4,f?"#9c968c":s?"#878883":a5,0.067,f?2:1)}for(let E=1;E<W2.length;E++){let[w,x,f,s]=W2[E-1],[W1,E1,N1,$1]=W2[E],C1=(b1,L1,d1,t1,B1,L2,m1)=>{let N2=Math.max(1,Math.ceil(Math.max(Math.abs(L1-b1),Math.abs(d1-t1))/2));for(let z2=0;z2<N2;z2++){let C2=z2/N2,H2=(z2+1)/N2;H1(K,F1(b1+(L1-b1)*C2,w,B1),F1(b1+(L1-b1)*H2,w,B1),F1(t1+(d1-t1)*H2,W1,B1),F1(t1+(d1-t1)*C2,W1,B1),O8(L2),m1)}};if(C1(x,f,N1,E1,0.09,"#767875",1),C1(f,s,$1,N1,0.09,"#777975",1),!Y1((w+W1)/2))C1(f-0.22,f+0.22,N1+0.22,N1-0.22,0.16,"#c2baa1",0),C1(x-0.16,x+0.1,E1+0.1,E1-0.16,0.12,"#a8a596",0),C1(s-0.1,s+0.16,$1+0.16,$1-0.1,0.12,"#a8a596",0);if(E%28===0&&!Y1(w))for(let[b1,L1]of[[(x+f)/2,1],[(f+s)/2,-1]]){let d1=(B1,L2)=>I1(b1+L2,w+L1*B1,0.18),t1=O8("#afd6d9");H1(B,d1(-1.9,-0.18),d1(-1.9,0.18),d1(0.3,0.18),d1(0.3,-0.18),t1),U1(B,d1(0.3,-0.72),d1(0.3,0.72),d1(2,0),t1)}}function M2(E){let w=Y.openings.find(([s,W1])=>E>=s&&E<=W1),[x,f]=w?[w[0]-20,w[1]+20]:[E-12,E+12];return[f1(W2,f)[2]-f1(W2,x)[2],f-x]}for(let E of Y.markings)if(E.type==="crosswalk"){let w=E.points.reduce((x,f)=>x+f[1],0)/E.points.length;$2(E.points,E.depth,M2(w))}else if(E.type==="arrow")a1(L0(E),Q3,0.16);else X2(E.type,p(E.points,1.4));let F2={profile:p,atDistance:r1,flat:I1,crossing:$2,polygon:a1,link:(E,w,x,f)=>S1(K,p(E,1.8),0,w,x,0.068,f),stroke:(E,w)=>X2(E,p(w,1.4)),beam:(E,w,x,f)=>D1(K,E,w,x,f),quad:(E,w,x,f,s)=>H1(K,E,w,x,f,O8(s)),band:(E,w,x,f,s,W1,E1)=>{let N1=Math.max(1,Math.ceil(Math.max(Math.hypot(w[0]-E[0],w[1]-E[1]),Math.hypot(x[0]-f[0],x[1]-f[1]))/2)),$1=(C1,b1,L1)=>I1(C1[0]+(b1[0]-C1[0])*L1/N1,C1[1]+(b1[1]-C1[1])*L1/N1,W1);for(let C1=0;C1<N1;C1++)H1(K,$1(E,w,C1),$1(E,w,C1+1),$1(f,x,C1+1),$1(f,x,C1),O8(s),E1)},guideArrow:(E,w)=>{let x=L0({center:E,direction:w,length:3.6,movement:"through"}),f=T2.ShapeUtils.triangulateShape(x.map(([s,W1])=>new T2.Vector2(s,W1)),[]);for(let s of f)U1(B,...s.map((W1)=>I1(...x[W1],0.18)),O8("#afd6d9"))}},U2=(E)=>E.reduce((w,x,f)=>f?w+Math.hypot(x[0]-E[f-1][0],x[1]-E[f-1][1]):0,0);n5(_.citySections.map((E)=>({...E,links:E.links.filter((w)=>w.kind!=="cycleway"||U2(w.points)>=12)})),F2),i5(_.campusStreets,F2);function H(E,w){return _.citySections.some((x)=>{let[f,s]=x.axis==="x"?[E,w]:[w,E];if(f<x.sections[0][0]||f>x.sections.at(-1)[0])return!1;let[,W1,,,E1]=f1(x.sections,f);return s>=W1-1&&s<=E1+1&&x.crossingStations.some((N1)=>Math.abs(N1-f)<9)})}function P(E,w){return _.citySections.some((x)=>{let[f,s]=x.axis==="x"?[E,w]:[w,E];if(f<x.sections[0][0]||f>x.sections.at(-1)[0])return!1;let[,W1,,,E1]=f1(x.sections,f);return s>=W1-6&&s<=E1+6})}let a=Y.markings.filter((E)=>E.type==="crosswalk").map((E)=>{let w=E.points.reduce((x,f)=>x+f[1],0)/E.points.length;return E0(E.points,M2(w))}),J1=(E,w)=>a.some(([x,f])=>{let s=f[0]-x[0],W1=f[1]-x[1],E1=Math.max(0,Math.min(1,((E-x[0])*s+(w-x[1])*W1)/(s*s+W1*W1)));return Math.hypot(x[0]+s*E1-E,x[1]+W1*E1-w)<5});for(let{p:E,axis:w,width:x,marked:f}of _.crossings){let[s,W1]=E,[E1,N1]=w,$1=-N1,C1=E1;if(t(s,W1)||J1(s,W1)||H(s,W1)||f==="location only"&&P(s,W1))continue;$2([[s-$1*x/2,W1-C1*x/2],[s+$1*x/2,W1+C1*x/2]],3.3)}for(let E of _.imagePaint.filter((w)=>!t(...w.points[0])))S1(K,p(E.points),0,E.width,E.color,0.121);for(let[,E]of _.curbs){let w=p(E,1);for(let x=1;x<w.length;x++){let f=w[x-1],s=w[x];D1(K,[f.x,O(f.x,f.z)+0.12,f.z],[s.x,O(s.x,s.z)+0.12,s.z],0.145,"#bab6a6")}}let n=[];for(let{p:E,axis:w,width:x}of _.signals){if(n.some((C1)=>Math.hypot(C1[0]-E[0],C1[1]-E[1])<9))continue;n.push(E);let[f,s]=w,W1=E[1]+f*(x/2+0.8),E1=E[0]-s*(x/2+0.8);if(t(...E)){let[,C1,,b1]=f1(W2,W1);E1=s>0?C1-0.7:b1+0.7}let N1=O(E1,W1);D1(K,[E1,N1,W1],[E1,N1+4.5,W1],0.14,r5);let $1=[E1+s*2.8,N1+4.35,W1-f*2.8];D1(K,[E1,N1+4.35,W1],$1,0.13,r5),D1(K,[$1[0],$1[1]-0.72,$1[2]],$1,0.3,"#404845");for(let C1=0;C1<3;C1++){let b1=[$1[0]-f*0.17,$1[1]-0.13-0.23*C1,$1[2]-s*0.17];D1(K,b1,[b1[0]-f*0.05,b1[1],b1[2]-s*0.05],0.13,["#ad7465","#a79764","#688b75"][C1])}}let l=N,G1={walk:O8("#8f928e"),fascia:O8("#bec1c0"),soffit:O8("#959a9a"),panel:O8("#c9cbc8"),inner:O8("#b3b5b2"),rail:"#7d878b",pier:"#c2bfb7",tread:O8("#aaa79e"),riser:O8("#8e8b83")},A1=0.9,O1=1.15,u1=(E,w,x)=>[E[0]+w[0]*x,E[1]+w[1]*x],Y2=(E,w)=>{let x=w[0]-E[0],f=w[1]-E[1],s=Math.hypot(x,f)||1;return[x/s,f/s]},X1=(E,w)=>[E[0],w,E[1]];function l1(E,w,x,f,s){let W1=[s[0]*0.08,s[1]*0.08],N1=[E[0]-W1[0],E[1]-W1[1]],$1=[w[0]-W1[0],w[1]-W1[1]],C1=[E[0]+W1[0],E[1]+W1[1]],b1=[w[0]+W1[0],w[1]+W1[1]];H1(K,X1(C1,x-A1*0.5),X1(b1,f-A1*0.5),X1(b1,f+0.3),X1(C1,x+0.3),G1.panel),H1(K,X1(N1,x),X1($1,f),X1($1,f+0.3),X1(N1,x+0.3),G1.inner),H1(K,X1(C1,x+0.3),X1(b1,f+0.3),X1($1,f+0.3),X1(N1,x+0.3),G1.panel);let L1=Math.hypot(w[0]-E[0],w[1]-E[1]),d1=Math.max(1,Math.round(L1/1.5));for(let t1=0;t1<=d1;t1++){let B1=t1/d1,L2=x+(f-x)*B1,m1=E[0]+(w[0]-E[0])*B1,N2=E[1]+(w[1]-E[1])*B1;D1(K,[m1,L2+0.3,N2],[m1,L2+O1,N2],0.06,G1.rail)}for(let t1 of[0.7,O1])D1(K,[E[0],x+t1,E[1]],[w[0],f+t1,w[1]],t1===O1?0.07:0.045,G1.rail)}function I2(E,w,x,f,s,W1=[!0,!0],E1=A1){let N1=Y2(E,w),$1=[-N1[1],N1[0]],C1=s/2,b1=[E[0]+$1[0]*C1,E[1]+$1[1]*C1],L1=[E[0]-$1[0]*C1,E[1]-$1[1]*C1],d1=[w[0]+$1[0]*C1,w[1]+$1[1]*C1],t1=[w[0]-$1[0]*C1,w[1]-$1[1]*C1];H1(K,X1(b1,x),X1(d1,f),X1(t1,f),X1(L1,x),G1.walk),H1(K,X1(b1,x-E1),X1(d1,f-E1),X1(t1,f-E1),X1(L1,x-E1),G1.soffit);for(let[B1,L2]of[[b1,d1],[L1,t1]])H1(K,X1(B1,x),X1(L2,f),X1(L2,f-E1),X1(B1,x-E1),G1.fascia);if(W1[0])l1(b1,d1,x,f,$1);if(W1[1])l1(L1,t1,x,f,[-$1[0],-$1[1]])}function v1(E,w,x,f,s=A1){let W1=[-w[1],w[0]],E1=f/2,N1=[E[0]+W1[0]*E1,E[1]+W1[1]*E1],$1=[E[0]-W1[0]*E1,E[1]-W1[1]*E1];return H1(K,X1(N1,x),X1($1,x),X1($1,x-s),X1(N1,x-s),G1.fascia),[N1,$1]}function T1(E,w,x=0.7){let f=l(E[0],E[1]);if(w-f<0.3)return;D1(K,[E[0],f,E[1]],[E[0],w,E[1]],x,G1.pier)}for(let E of K1?.bridges||[]){let w=E.width,x=-1/0;for(let N1 of E.decks)for(let $1=1;$1<N1.length;$1++)for(let C1=0;C1<=1;C1+=0.05){let b1=N1[$1-1][0]+(N1[$1][0]-N1[$1-1][0])*C1,L1=N1[$1-1][1]+(N1[$1][1]-N1[$1-1][1])*C1;x=Math.max(x,l(b1,L1))}let f=x+5+A1,s=(N1)=>N1[0].toFixed(1)+","+N1[1].toFixed(1),W1=new Map;for(let N1 of E.flights){if(!W1.has(s(N1.at)))W1.set(s(N1.at),[]);W1.get(s(N1.at)).push(N1)}let E1=new Map;for(let N1 of E.decks)for(let $1 of[N1[0],N1.at(-1)])E1.set(s($1),(E1.get(s($1))||0)+1);for(let N1 of E.decks)for(let $1=1;$1<N1.length;$1++){let C1=N1[$1-1],b1=N1[$1],L1=Y2(C1,b1),d1=[-L1[1],L1[0]],t1=[!1,!1];for(let[B1,L2,m1]of[[C1,-1,!0],[b1,1,!1]]){if(m1?$1!==1:$1!==N1.length-1)continue;let N2=W1.get(s(B1))||[],z2=E1.get(s(B1))>1,C2=N2.length?Math.max(...N2.map((e1)=>e1.width))+0.3:z2?w/2:0.4,H2=u1(B1,L1,L2*C2);if(I2(m1?H2:B1,m1?B1:H2,f,f,w,[!N2.some((e1)=>e1.dir[0]*d1[0]+e1.dir[1]*d1[1]>0.5),!N2.some((e1)=>e1.dir[0]*d1[0]+e1.dir[1]*d1[1]<-0.5)]),!z2){let[e1,o2]=v1(H2,L1,f,w);if(!N2.some((R2)=>R2.dir[0]*L1[0]*L2+R2.dir[1]*L1[1]*L2>0.5))l1(e1,o2,f,f,[L1[0]*L2,L1[1]*L2])}let w2=l(B1[0],B1[1]);D1(K,[B1[0]-d1[0]*w*0.25,w2,B1[1]-d1[1]*w*0.25],[B1[0]-d1[0]*w*0.25,f-A1,B1[1]-d1[1]*w*0.25],0.8,G1.pier),D1(K,[B1[0]+d1[0]*w*0.25,w2,B1[1]+d1[1]*w*0.25],[B1[0]+d1[0]*w*0.25,f-A1,B1[1]+d1[1]*w*0.25],0.8,G1.pier),D1(K,[B1[0]-d1[0]*w*0.42,f-A1-0.35,B1[1]-d1[1]*w*0.42],[B1[0]+d1[0]*w*0.42,f-A1-0.35,B1[1]+d1[1]*w*0.42],0.7,G1.pier)}if(I2(C1,b1,f,f,w),$1<N1.length-1){let B1=w/2,L2=b1,m1=[[-B1,-B1],[B1,-B1],[B1,B1],[-B1,B1]].map(([N2,z2])=>[L2[0]+L1[0]*N2+d1[0]*z2,L2[1]+L1[1]*N2+d1[1]*z2]);H1(K,...m1.map((N2)=>X1(N2,f+0.004)),G1.walk),H1(K,...m1.map((N2)=>X1(N2,f-A1)),G1.soffit)}}for(let N1 of E.flights){let{dir:$1,width:C1}=N1,b1=E.decks.find((b2)=>s(b2[0])===s(N1.at)||s(b2.at(-1))===s(N1.at)),L1=b1?s(b1[0])===s(N1.at)?Y2(b1[1],b1[0]):Y2(b1.at(-2),b1.at(-1)):$1,t1=Math.abs($1[0]*-L1[1]+$1[1]*L1[0])>0.5?u1(u1(N1.at,L1,C1/2+0.15),$1,w/2):u1(N1.at,$1,C1+0.3),B1=u1(t1,$1,14),L2=f-l(B1[0],B1[1]),m1=Math.max(4,Math.round(L2/0.155)),N2=L2/m1,z2=0.3,C2=Math.floor(m1/2),H2=1.6,w2=(b2)=>b2*z2+(b2>C2?H2-z2:0),e1=[-$1[1],$1[0]],o2=C1/2,R2=(b2,d2,g2)=>[t1[0]+$1[0]*b2+e1[0]*o2*g2,d2,t1[1]+$1[1]*b2+e1[1]*o2*g2];for(let b2=0;b2<m1;b2++){let d2=f-(b2+1)*N2,g2=w2(b2),u8=b2===C2-1?w2(b2)+H2:w2(b2)+z2;H1(K,R2(g2,d2+N2,-1),R2(g2,d2+N2,1),R2(g2,d2,1),R2(g2,d2,-1),G1.riser),H1(K,R2(g2,d2,-1),R2(g2,d2,1),R2(u8,d2,1),R2(u8,d2,-1),G1.tread)}let X8=w2(m1-1)+z2;for(let b2 of[-1,1]){let d2=[t1[0]+e1[0]*o2*b2,t1[1]+e1[1]*o2*b2],g2=[d2[0]+$1[0]*X8,d2[1]+$1[1]*X8];H1(K,X1(d2,f),X1(g2,f-L2+N2),X1(g2,f-L2-0.35),X1(d2,f-0.75),G1.fascia),l1(d2,g2,f,f-L2+N2,[e1[0]*b2,e1[1]*b2])}H1(K,R2(0,f-0.75,-1),R2(0,f-0.75,1),R2(X8,f-L2-0.35,1),R2(X8,f-L2-0.35,-1),G1.soffit);let M8=u1(t1,$1,w2(C2)+H2/2);T1(M8,f-L2/2-0.3,0.5)}for(let N1 of E.ramps){let{points:$1,width:C1}=N1,b1=[0];for(let B1=1;B1<$1.length;B1++)b1.push(b1[B1-1]+Math.hypot($1[B1][0]-$1[B1-1][0],$1[B1][1]-$1[B1-1][1]));let L1=l(...$1.at(-1))+0.05,d1=b1.at(-1),t1=(B1)=>f+(L1-f)*B1/d1;for(let B1=1;B1<$1.length;B1++){let L2=$1[B1-1],m1=$1[B1],N2=t1(b1[B1-1]),z2=t1(b1[B1]),C2=Math.max(0.45,Math.min(A1,Math.min(N2,z2)-l(...m1)));if(I2(L2,m1,N2,z2,C1,[!0,!0],Math.min(N2,z2)-Math.max(l(...L2),l(...m1))<1.6?Math.max(N2,z2)-Math.min(l(...L2),l(...m1)):C2),B1<$1.length-1){let H2=Y2(L2,m1),w2=m1,e1=C1/2,o2=[[w2[0]-H2[0]*e1-H2[1]*e1,w2[1]-H2[1]*e1+H2[0]*e1],[w2[0]+H2[0]*e1-H2[1]*e1,w2[1]+H2[1]*e1+H2[0]*e1],[w2[0]+H2[0]*e1+H2[1]*e1,w2[1]+H2[1]*e1-H2[0]*e1],[w2[0]-H2[0]*e1+H2[1]*e1,w2[1]-H2[1]*e1-H2[0]*e1]];H1(K,...o2.map((R2)=>X1(R2,z2+0.005)),G1.walk)}}for(let B1 of N1.columns||[]){let L2=0,m1=1/0;for(let C2=0;C2<$1.length;C2++){let H2=Math.hypot($1[C2][0]-B1[0],$1[C2][1]-B1[1]);if(H2<m1)m1=H2,L2=C2}let N2=0,z2=1/0;for(let C2=1;C2<$1.length;C2++){let H2=$1[C2-1],w2=$1[C2],e1=w2[0]-H2[0],o2=w2[1]-H2[1],R2=Math.hypot(e1,o2)||1,X8=Math.max(0,Math.min(1,((B1[0]-H2[0])*e1+(B1[1]-H2[1])*o2)/(R2*R2))),M8=Math.hypot(H2[0]+e1*X8-B1[0],H2[1]+o2*X8-B1[1]);if(M8<z2)z2=M8,N2=b1[C2-1]+R2*X8}if(t1(N2)-l(B1[0],B1[1])>1.8)T1(B1,t1(N2)-A1,0.55)}}}for(let[E,w]of _.sportsPaint)S1(I,p(w,1.65),0,E,Q3,0.082);for(let[E,w,x,f]of _.goals){let s=O((E[0]+w[0])/2,(E[1]+w[1])/2)+0.055,W1=(E1,N1,$1=0)=>[E1[0]-x[0]*$1,s+N1,E1[1]-x[1]*$1];for(let E1 of[E,w])D1(I,W1(E1,0),W1(E1,f),0.1,Q3),D1(I,W1(E1,f),W1(E1,f*0.77,1.1),0.07,Q3),D1(I,W1(E1,f*0.77,1.1),W1(E1,0,1.5),0.07,Q3);D1(I,W1(E,f),W1(w,f),0.1,Q3),D1(I,W1(E,f*0.77,1.1),W1(w,f*0.77,1.1),0.07,Q3)}let P2=new Map;for(let E of M.values()){if(!P2.has(E.group))P2.set(E.group,[]);P2.get(E.group).push({position:E.p,tint:E.c,surface:E.k,...E.group===I?{across:E.a}:{}})}for(let[E,w]of P2)r.push(E===I?w3(E,V2,w,{position:3,tint:3,surface:1,across:3}):w3(E,h1,w,{position:3,tint:3,surface:1}));I.traverse((E)=>{if(E.isMesh)E.onBeforeRender=K2});for(let E of r)E.setWide(M1);for(let E of[K,I])E.traverse((w)=>{if(w.isMesh)w.renderOrder=p3});M.clear(),X()}return h}import*as C3 from"three";function $6($,J,X,N,_,Y,V,Q=[]){let W=window.CAMPUS,G=[],O=new C3.Vector3,K=null;function I(u){if(!V||u.button>0)return;K={id:u.currentTarget.dataset.id,x:u.clientX,y:u.clientY,pointer:u.pointerId},V.dispatchEvent(new PointerEvent("pointerdown",u)),u.preventDefault()}addEventListener("pointerup",(u)=>{if(!K||u.pointerId!==K.pointer)return;let{id:V1,x:_1,y:w1}=K;if(K=null,V1&&Math.hypot(u.clientX-_1,u.clientY-w1)<6)setTimeout(()=>_(V1))},!0),addEventListener("pointercancel",()=>{K=null});let B=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function M(u){let V1=J.get(u.id);if(V1){let w1=u.campus==="thu"&&u.point;return new C3.Vector3(w1?w1[0]:V1.origin[0],V1.bounds[4]+1.3,w1?w1[1]:V1.origin[2])}let _1=u.point;if(!_1){let w1=(u.x-W.screenOrigin[0])/2.1213203436,h1=(u.y-W.screenOrigin[1])/1.0606601718;_1=[(w1+h1)/2,(h1-w1)/2]}return new C3.Vector3(_1[0],N.height(..._1)+0.5,_1[1])}let q={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},L=Object.fromEntries(Object.entries(q).filter(([,u])=>u)),j=new Map;for(let u of $.values()){let V1=M(u);if(!Number.isFinite(V1.x)||!Number.isFinite(V1.z))continue;let _1=B.indexOf(u.district);j.set(u.id,{id:u.id,name:u.name,short:L[u.id],district:u.district,pt:V1,rank:X.has(u.id)||u.major?-1:_1<0?6:_1,known:!["未命名","待核","未核名","地图单体"].some((w1)=>u.name.includes(w1)),source:u.source,title:[u.name,...u.aliases||[]].join(" · ")})}let D=new Map,F=new Map,k=(u,V1)=>Math.floor(u/30)+","+Math.floor(V1/30);for(let u of j.values()){let V1=k(u.pt.x,u.pt.z);if(!F.has(V1))F.set(V1,[]);F.get(V1).push(u)}for(let u of j.values()){let V1=Math.floor(u.pt.x/30),_1=Math.floor(u.pt.z/30);for(let w1=-1;w1<=1;w1++)for(let h1=-1;h1<=1;h1++)for(let V2 of F.get(V1+w1+","+(_1+h1))||[]){if(V2===u||u.name.length<2||V2.name.length<2||!(u.name.includes(V2.name)||V2.name.includes(u.name)))continue;if((u.pt.x-V2.pt.x)**2+(u.pt.z-V2.pt.z)**2>900)continue;if(!D.has(u.id))D.set(u.id,[]);D.get(u.id).push(V2.id)}}let R=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],A=[...j.values()].sort((u,V1)=>u.rank-V1.rank),S=R.map(([u,V1])=>j.has(u)?{...j.get(u),name:V1||j.get(u).name,priority:!0}:null).filter(Boolean),c=new Set(S.map((u)=>u.id)),b=A.filter((u)=>$.get(u.id)?.major&&!c.has(u.id)),r=420,M1={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},o=[...j.values()].filter((u)=>u.known&&((u.id in q)||(u.district in M1))&&!c.has(u.id)&&u.name.length>=2&&u.name.length<=12).map((u)=>({...u,weight:u.id in q?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(u.name)?0.8:M1[u.district]})),h=N.info.labels.map(([u,V1,_1])=>({pt:new C3.Vector3(u,_1-N.info.datum+0.12,V1),n:_1,name:_1+" m"})),v=N.info.laser.map(([u,V1,_1,w1,h1,V2,K2])=>({pt:new C3.Vector3(u,N.height(u,V1)+0.3,V1),name:_1.toFixed(2)+" m · "+w1,title:h1+" · "+V2+" · "+K2})),C=new Map,e=4,K1=[],U1=0;function I1(u){let V1=performance.now();if(V1-U1<300)return;U1=V1;let _1=u.getBoundingClientRect();K1=[];for(let w1 of Q){let h1=w1.getBoundingClientRect();if(h1.width&&h1.height&&!w1.closest("[hidden]"))K1.push([h1.left-_1.left,h1.top-_1.top,h1.right-_1.left,h1.bottom-_1.top])}}function H1(u,V1,_1,w1,h1,V2){let K2=u-_1/2-e,p=u+_1/2+e,g=V1-w1-2,m=V1+2;if(K2<0||p>h1||g<0)return!1;return!K1.some(([S1,D1,s1,B2])=>K2<s1&&p>S1&&g<B2&&m>D1)}function R1(u,V1,_1,w1,h1){I1(V1);let{clientWidth:V2,clientHeight:K2}=V1,p=h1.density==="major",g=[],m=new Set,S1=new Set,D1=0,s1=V2<600,B2=V2<600?12:28,r1=V2<600?42:55;function X2(t,f1,Q2=!1){if(!t)return;if(O.copy(t.pt),h1.flat&&f1==="name")O.y=N.height(O.x,O.z)+0.5;if(O.project(u),O.z<-1||O.z>1||Math.abs(O.x)>1||O.y<-1||!Q2&&O.y>1)return;let J2=f1==="minor";if(J2)f1="name";let M2=J2?s1?10:12:f1==="name"?s1?10.5:13:f1==="zone"?12:6.5,F2=f1==="name"?Q2?18:6:16,U2=(O.x+1)*V2/2,H=Q2?Math.max(40,(1-O.y)*K2/2):(1-O.y)*K2/2,P=(t.name.length*M2+F2)/2,a=f1==="name"?"marker"+(t.id===w1?" selected":J2?" minor":""):"height-label "+f1,J1=a+(innerWidth>730?"|w|":"|n|")+t.name,n=C.get(J1),l=n?n[0]/2+e:P;if(U2<l||U2>V2-l||H<(n?n[1]+2:23)||H<23||H>K2-8||n&&!H1(U2,H,n[0],n[1],V2,K2))return;if(!Q2&&p&&f1==="name"&&(H<Math.min(80,K2*0.16)||H>K2-Math.min(95,K2*0.12)))return;let G1=J2?6:p?B2:4,A1=J2?26:p?r1:25;if(!Q2&&(m.has(t.name)||D.get(t.id)?.some((l1)=>S1.has(l1))||g.some(([l1,I2,v1])=>Math.abs(l1-U2)<v1+P+G1&&Math.abs(I2-H)<A1)))return;let O1=G[D1];if(!O1)O1=document.createElement("button"),O1.type="button",O1.onpointerdown=I,O1.onclick=(l1)=>{if((!V||l1.detail===0)&&O1.dataset.id)_(O1.dataset.id)},G.push(O1),Y.append(O1);if(D1++,O1.hidden)O1.hidden=!1;if(O1.className!==a)O1.className=a;if(O1.textContent!==t.name)O1.textContent=t.name;if(!n){let l1=[O1.offsetWidth,O1.offsetHeight];if(l1[0]>0){if(C.set(J1,l1),!H1(U2,H,l1[0],l1[1],V2,K2)){O1.hidden=!0,D1--;return}}}let u1=t.title||t.name,Y2=t.id||"",X1=f1==="name"?0:-1;if(O1.title!==u1)O1.title=u1;if(O1.dataset.id!==Y2)O1.dataset.id=Y2;if(O1.tabIndex!==X1)O1.tabIndex=X1;if(O1.style.translate=Math.round(U2)+"px "+Math.round(H)+"px",g.push([U2,H,P]),f1==="name"){if(m.add(t.name),t.id)S1.add(t.id)}}let $2=h1.density!=="none";if($2&&h1.zones)for(let t of h1.zones)X2(t,"zone");if($2){let t=j.get(w1),f1=h1.focusPin?.id===w1?h1.focusPin.pt:null,Q2=t&&h1.top?.(w1);X2(t&&f1?{...t,pt:f1}:t&&Q2>t.pt.y-1.3?{...t,pt:t.pt.clone().setY(Q2+1.3)}:t,"name",!0)}if(h1.laser)for(let t of v)X2(t,"laser");if(h1.contours){for(let t of h)if(t.n%h1.interval===0)X2(t,"contour")}let a1=J.get(w1)?.bounds||$.get(w1)?.bounds,W2=a1?(t)=>t.x>a1[0]-4&&t.x<a1[3]+4&&t.z>a1[2]-4&&t.z<a1[5]+4:()=>!1,Y1=A;if(h1.density==="major"){for(let t of b)O.copy(t.pt).project(u),t.distance=O.x**2+O.y**2;Y1=[...S,...b.sort((t,f1)=>t.distance-f1.distance)]}let F1=Math.max(4,Math.min(10,Math.round(V2*K2/60000)+1));if($2)for(let t of Y1){if(h1.density==="major"&&m.size>=F1)break;if(!t.known||t.id===w1||W2(t.pt)||!t.priority&&(_1>680&&t.rank>4||_1>350&&t.rank>7))continue;X2(t,"name")}if($2&&h1.density==="major"&&_1<r){let t=_1*1.3,f1=h1.center?.x??0,Q2=h1.center?.z??0,J2=[];for(let U2 of o){if(_1>260&&U2.weight>0.3||Math.abs(U2.pt.x-f1)>t||Math.abs(U2.pt.z-Q2)>t||S1.has(U2.id)||U2.id===w1||W2(U2.pt))continue;if(O.copy(U2.pt).project(u),Math.abs(O.x)>0.92||Math.abs(O.y)>0.92)continue;J2.push([U2.weight+Math.hypot(O.x,O.y*0.8),U2])}J2.sort((U2,H)=>U2[0]-H[0]);let M2=V2<600?5:9,F2=0;for(let[,U2]of J2){if(F2>=M2)break;let H=D1;if(X2(U2.short?{...U2,name:U2.short}:U2,"minor"),D1>H)F2++}}for(let t=D1;t<G.length;t++)if(!G[t].hidden)G[t].hidden=!0}return{render:R1,anchor:M}}import{Controls as q7,MOUSE as T3,Quaternion as J6,Spherical as Z6,TOUCH as q3,Vector2 as p8,Vector3 as a8,Plane as T7,Ray as R7,MathUtils as S7}from"three";var K6={type:"change"},C0={type:"start"},Y6={type:"end"},o3=new R7,X6=new T7,j7=Math.cos(70*S7.DEG2RAD),H8=new a8,S8=2*Math.PI,i2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},P0=0.000001;class q0 extends q7{constructor($,J=null){super($,J);if(this.state=i2.NONE,this.enabled=!0,this.target=new a8,this.cursor=new a8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:T3.ROTATE,MIDDLE:T3.DOLLY,RIGHT:T3.PAN},this.touches={ONE:q3.ROTATE,TWO:q3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new a8,this._lastQuaternion=new J6,this._lastTargetPosition=new a8,this._quat=new J6().setFromUnitVectors($.up,new a8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Z6,this._sphericalDelta=new Z6,this._scale=1,this._panOffset=new a8,this._rotateStart=new p8,this._rotateEnd=new p8,this._rotateDelta=new p8,this._panStart=new p8,this._panEnd=new p8,this._panDelta=new p8,this._dollyStart=new p8,this._dollyEnd=new p8,this._dollyDelta=new p8,this._dollyDirection=new a8,this._mouse=new p8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=k7.bind(this),this._onPointerDown=z7.bind(this),this._onPointerUp=w7.bind(this),this._onContextMenu=u7.bind(this),this._onMouseWheel=g7.bind(this),this._onKeyDown=f7.bind(this),this._onTouchStart=b7.bind(this),this._onTouchMove=y7.bind(this),this._onMouseDown=v7.bind(this),this._onMouseMove=x7.bind(this),this._interceptControlDown=h7.bind(this),this._interceptControlUp=p7.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(K6),this.update(),this.state=i2.NONE}update($=null){let J=this.object.position;if(H8.copy(J).sub(this.target),H8.applyQuaternion(this._quat),this._spherical.setFromVector3(H8),this.autoRotate&&this.state===i2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let X=this.minAzimuthAngle,N=this.maxAzimuthAngle;if(isFinite(X)&&isFinite(N)){if(X<-Math.PI)X+=S8;else if(X>Math.PI)X-=S8;if(N<-Math.PI)N+=S8;else if(N>Math.PI)N-=S8;if(X<=N)this._spherical.theta=Math.max(X,Math.min(N,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(X+N)/2?Math.max(X,this._spherical.theta):Math.min(N,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let _=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Y=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),_=Y!=this._spherical.radius}if(H8.setFromSpherical(this._spherical),H8.applyQuaternion(this._quatInverse),J.copy(this.target).add(H8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Y=null;if(this.object.isPerspectiveCamera){let V=H8.length();Y=this._clampDistance(V*this._scale);let Q=V-Y;this.object.position.addScaledVector(this._dollyDirection,Q),this.object.updateMatrixWorld(),_=!!Q}else if(this.object.isOrthographicCamera){let V=new a8(this._mouse.x,this._mouse.y,0);V.unproject(this.object);let Q=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),_=Q!==this.object.zoom;let W=new a8(this._mouse.x,this._mouse.y,0);W.unproject(this.object),this.object.position.sub(W).add(V),this.object.updateMatrixWorld(),Y=H8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Y!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Y).add(this.object.position);else if(o3.origin.copy(this.object.position),o3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(o3.direction))<j7)this.object.lookAt(this.target);else X6.setFromNormalAndCoplanarPoint(this.object.up,this.target),o3.intersectPlane(X6,this.target)}else if(this.object.isOrthographicCamera){let Y=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Y!==this.object.zoom)this.object.updateProjectionMatrix(),_=!0}if(this._scale=1,this._performCursorZoom=!1,_||this._lastPosition.distanceToSquared(this.object.position)>P0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>P0||this._lastTargetPosition.distanceToSquared(this.target)>P0)return this.dispatchEvent(K6),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return S8/60*this.autoRotateSpeed*$;else return S8/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){H8.setFromMatrixColumn(J,0),H8.multiplyScalar(-$),this._panOffset.add(H8)}_panUp($,J){if(this.screenSpacePanning===!0)H8.setFromMatrixColumn(J,1);else H8.setFromMatrixColumn(J,0),H8.crossVectors(this.object.up,H8);H8.multiplyScalar($),this._panOffset.add(H8)}_pan($,J){let X=this.domElement;if(this.object.isPerspectiveCamera){let N=this.object.position;H8.copy(N).sub(this.target);let _=H8.length();_*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*_/X.clientHeight,this.object.matrix),this._panUp(2*J*_/X.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/X.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/X.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let X=this.domElement.getBoundingClientRect(),N=$-X.left,_=J-X.top,Y=X.width,V=X.height;this._mouse.x=N/Y*2-1,this._mouse.y=-(_/V)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(S8*this._rotateDelta.x/J.clientHeight),this._rotateUp(S8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(S8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-S8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(S8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-S8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),N=0.5*($.pageY+J.y);this._rotateStart.set(X,N)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),N=0.5*($.pageY+J.y);this._panStart.set(X,N)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,N=$.pageY-J.y,_=Math.sqrt(X*X+N*N);this._dollyStart.set(0,_)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),N=0.5*($.pageX+X.x),_=0.5*($.pageY+X.y);this._rotateEnd.set(N,_)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(S8*this._rotateDelta.x/J.clientHeight),this._rotateUp(S8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),N=0.5*($.pageY+J.y);this._panEnd.set(X,N)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,N=$.pageY-J.y,_=Math.sqrt(X*X+N*N);this._dollyEnd.set(0,_),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Y=($.pageX+J.x)*0.5,V=($.pageY+J.y)*0.5;this._updateZoomParameters(Y,V)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new p8,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,X={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:X.deltaY*=16;break;case 2:X.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)X.deltaY*=10;return X}}function z7($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function k7($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function w7($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Y6),this.state=i2.NONE;break;case 1:let J=this._pointers[0],X=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:X.x,pageY:X.y});break}}function v7($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case T3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=i2.DOLLY;break;case T3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=i2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=i2.ROTATE}break;case T3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=i2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=i2.PAN}break;default:this.state=i2.NONE}if(this.state!==i2.NONE)this.dispatchEvent(C0)}function x7($){switch(this.state){case i2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case i2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case i2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function g7($){if(this.enabled===!1||this.enableZoom===!1||this.state!==i2.NONE)return;$.preventDefault(),this.dispatchEvent(C0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(Y6)}function f7($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function b7($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case q3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=i2.TOUCH_ROTATE;break;case q3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=i2.TOUCH_PAN;break;default:this.state=i2.NONE}break;case 2:switch(this.touches.TWO){case q3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=i2.TOUCH_DOLLY_PAN;break;case q3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=i2.TOUCH_DOLLY_ROTATE;break;default:this.state=i2.NONE}break;default:this.state=i2.NONE}if(this.state!==i2.NONE)this.dispatchEvent(C0)}function y7($){switch(this._trackPointer($),this.state){case i2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case i2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case i2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case i2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=i2.NONE}}function u7($){if(this.enabled===!1)return;$.preventDefault()}function h7($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function p7($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as k1 from"three";import*as F8 from"three";function Q6($,J,X,N,_){let Y=!1,V=null,Q=0,W=new F8.Box3;for(let G of J.models)if(G.signs)W.expandByPoint(new F8.Vector3(...G.bounds.slice(0,3))),W.expandByPoint(new F8.Vector3(...G.bounds.slice(3)));return function(O){let K=J.signTexture;if(!K||V||Y||Date.now()<Q||!O.intersectsBox(W))return;Y=!0,B8(X+K.file+"?v="+J.geometryRevision,{priority:"low"}).then((I)=>{I.anisotropy=8;let B=[],M=[],q=[];for(let D of J.models){let F=D.signs;if(!F)continue;for(let k=0;k<F.length;k+=5){for(let R=0;R<3;R++)B.push(D.origin[R]+F[k+R]/64);M.push(F[k+3]/(16*K.size[0]),F[k+4]/(16*K.size[1]))}}for(let D=0;D<B.length/9;D++){let F=(H1)=>B.slice(D*9+H1*3,D*9+H1*3+3),k=(H1)=>M.slice(D*6+H1*2,D*6+H1*2+2),[R,A,S]=[F(0),F(1),F(2)],[c,b,r]=[k(0),k(1),k(2)],M1=[0,1,2].map((H1)=>A[H1]-R[H1]),o=[0,1,2].map((H1)=>S[H1]-R[H1]),h=[b[0]-c[0],b[1]-c[1]],v=[r[0]-c[0],r[1]-c[1]],C=h[0]*v[1]-h[1]*v[0]||0.000000000001,e=[0,1,2].map((H1)=>(M1[H1]*v[1]-o[H1]*h[1])/C),K1=[0,1,2].map((H1)=>(o[H1]*h[0]-M1[H1]*v[0])/C),U1=[-(e[1]*K1[2]-e[2]*K1[1]),-(e[2]*K1[0]-e[0]*K1[2]),-(e[0]*K1[1]-e[1]*K1[0])],I1=Math.hypot(...U1)||1;for(let H1=0;H1<3;H1++)q.push(U1[0]/I1,U1[1]/I1,U1[2]/I1)}let L=new F8.BufferGeometry;L.setAttribute("position",new F8.Float32BufferAttribute(B,3)),L.setAttribute("uv",new F8.Float32BufferAttribute(M,2)),L.setAttribute("facing",new F8.Float32BufferAttribute(q,3));let j=new F8.ShaderMaterial({uniforms:{...N,lettering:{value:I}},side:F8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          attribute vec3 facing;
          varying vec2 coord; varying vec3 world; varying vec3 side;
          void main(){coord=uv;world=position;side=facing;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${Z8}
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
        `});V=new F8.Mesh(L,j),s8(V,()=>{$.add(V),_()})},()=>{Y=!1,Q=Date.now()+5000})}}function V6($,J,X,N,_){let Y=null,V=null,Q=null,W,G=[],O=new Map;function K(M){for(let q of M)N(q)}function I(){clearTimeout(W),Q?.terminate(),Q=null,K(G),G=[]}function B(M){if(M!==null&&Date.now()<(O.get(M)||0))M=null;if(M===V)return;if(I(),V=M,Y)K(Y.meshes),Y=null;if(M===null)return;W=setTimeout(()=>{let q=$[M],L=q.parts,j=0;Q=new Worker("orbit-worker.js");let D=()=>{O.set(M,Date.now()+30000),I(),V=null,_()};function F(){let[k,R]=L[j];Q.postMessage({key:M,url:"art/3d/parts/"+q.file+"-"+k+".bin.gz"+J,roofs:!0,groups:[[{index:M,origin:q.origin,offset:0,count:R,retint:q.retint}]]})}Q.onerror=D,Q.onmessage=({data:k})=>{if(k.error){D();return}if(k.batch){let R=X(k.batch);R.visible=!1,G.push(R)}if(k.done&&++j===L.length){Y={index:M,meshes:G},G=[],Q.terminate(),Q=null;for(let R of Y.meshes)R.visible=!0;_()}else if(k.done)F()},F()},180)}return{update:B,showing:(M)=>Y?.index===M,requested:()=>V,meshes:()=>Y?.meshes||[]}}import*as b8 from"three";var B6={},T0=6,H6=14;function n3(){return 0}function R0($){let J=(X)=>{let N=n3(X)>0;if(N==="FACADES"in $.defines)return;if(N)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(K8.tier),W8(J)}function m7($,J){let X=B6[J.includes("tsinghua")?"thu":"pku"]||{},N=new Float32Array($.length*T0*4);for(let[Y,V]of $.entries()){let Q=X[V.id];if(!Q)continue;let W=Y*T0*4,G=Q.ent||[],O=G[0]||[0,0,-1,0],K=G[1]||[0,0,-1,0];N.set([V.bounds[1],Q.fh,Q.g,Q.st],W),N.set([Q.wall[0]/255,Q.wall[1]/255,Q.wall[2]/255,Q.sty+16*(Q.flat||0)],W+4),N.set([Q.w[0],Q.w[1],Q.w[2],Q.w[3]],W+8),N.set([Q.frame[0]/255,Q.frame[1]/255,Q.frame[2]/255,Q.px],W+12),N.set([Q.pz,O[0],O[1],O[2]*8+O[3]],W+16);let I=Q.base?(Q.base[0]>>3<<10|Q.base[1]>>3<<5|Q.base[2]>>3)*4+(Q.bs||1):0;N.set([K[0],K[1],K[2]*8+K[3],I],W+20)}let _=new b8.DataTexture(N,T0,$.length,b8.RGBAFormat,b8.FloatType);return _.needsUpdate=!0,_}function N6($,J){let X={facadeTex:{value:m7($,J)},facadeLevel:{value:n3(K8.tier)}};return W8((N)=>{X.facadeLevel.value=n3(N)}),X}var W6=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,M6=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${H6}.)return f;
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
}`;function U6($,J,X){let _=(B6[X.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!_||!_.ent||n3(K8.tier)===0)return null;let Y=[],V=[],Q=[0.8,0.79,0.76],W=[0.7,0.69,0.66];function G(K,I,B,M,q,L,j){let D=[[K,I,B],[M,I,B],[M,q,B],[K,q,B],[K,I,L],[M,I,L],[M,q,L],[K,q,L]],F=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[k,R,A,S]of F)for(let c of[k,R,A,k,A,S])Y.push(...D[c]),V.push(j[0]*255,j[1]*255,j[2]*255,H6)}for(let[K,I,B,M]of _.ent){let S=function(c,b,r,M1,o,h,v){let C=[K+j*c+q*r,K+j*b+q*r,K+j*b+q*M1,K+j*c+q*M1],e=[I+D*c+L*r,I+D*b+L*r,I+D*b+L*M1,I+D*c+L*M1];G(Math.min(...C),o,Math.min(...e),Math.max(...C),h,Math.max(...e),v)},q=B===0?1:B===1?-1:0,L=B===3?1:B===4?-1:0,j=L,D=-q,F=$.bounds[1],k=M/2+0.7,R=M>3?2.2:1.6,A=Math.min(_.g-0.25,3.05);if(S(-k,k,-0.4,R,F+A-0.22,F+A,Q),M>3)S(-k+0.15,-k+0.4,R-0.35,R-0.1,F,F+A-0.22,W),S(k-0.4,k-0.15,R-0.35,R-0.1,F,F+A-0.22,W);for(let c=0;c<3;c++)S(-k+0.2-c*0.12,k-0.2+c*0.12,-0.3,0.5+(c+1)*0.32,F-0.02,F+0.38-c*0.12,W)}let O=new b8.BufferGeometry;return O.setAttribute("position",new b8.BufferAttribute(new Float32Array(Y),3)),O.setAttribute("tint",new b8.BufferAttribute(new Uint8Array(V),4,!0)),O.setAttribute("owner",new b8.BufferAttribute(new Uint16Array(Y.length/3).fill(J),1)),O.computeBoundingSphere(),O.computeBoundingBox(),O}import*as y8 from"three";function G6($,J){let X=1/0,N=1/0,_=1/0,Y=-1/0,V=-1/0,Q=-1/0;for(let W=0;W<J.length;W+=3){let G=J[W],O=J[W+1],K=J[W+2];if(G<X)X=G;if(G>Y)Y=G;if(O<N)N=O;if(O>V)V=O;if(K<_)_=K;if(K>Q)Q=K}if(!(X<=Y)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new y8.Box3(new y8.Vector3(X,N,_),new y8.Vector3(Y,V,Q)),$.boundingSphere=new y8.Sphere(new y8.Vector3((X+Y)/2,(N+V)/2,(_+Q)/2),Math.hypot(Y-X,V-N,Q-_)/2)}function D6($){let J=1/0,X=1/0,N=1/0,_=-1/0,Y=-1/0,V=-1/0;for(let Q=0;Q<$.length;Q+=3){let W=$[Q],G=$[Q+1],O=$[Q+2];if(W<J)J=W;if(W>_)_=W;if(G<X)X=G;if(G>Y)Y=G;if(O<N)N=O;if(O>V)V=O}return J<=_?new y8.Box3(new y8.Vector3(J,X,N),new y8.Vector3(_,Y,V)):new y8.Box3}import*as Z2 from"three";var c7=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],d7=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],l7=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],o7=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class S0 extends Error{}var g3=null;function n7(){if(g3)return g3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};g3=class{constructor(X){this.real=X,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=g3.prototype;for(let X of l7)if(X in $)J[X]=function(...N){this.ops.push(1,X,N)};for(let X of c7)if(X in $)J[X]=function(...N){if(this.ops.push(1,X,N),this.mirror[X](...N),X==="save")this.stack.push({...this.state});else if(X==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let X of d7)if(X in $)J[X]=function(...N){return this.real[X](...N)};for(let X of o7)if(X in $)Object.defineProperty(J,X,{get(){return X in this.state?this.state[X]:this.real[X]},set(N){this.state[X]=N,this.ops.push(0,X,N)}});for(let X of Object.getOwnPropertyNames($))if(!(X in J)&&typeof Object.getOwnPropertyDescriptor($,X).value==="function")J[X]=()=>{throw new S0(X)};return g3}var i3=null;function I6($,J,X){let N=n7();if(!i3){let Y=document.createElement("canvas");Y.width=Y.height=1,i3=Y.getContext("2d")}i3.setTransform($.getTransform());let _=new N($);_.mirror=i3;try{J(_,...X)}catch(Y){if(Y instanceof S0)return null;throw Y}return _.ops}function _6($,J,X,N){let _=X;while(_<J.length){let Y=Math.min(J.length,_+1536);for(;_<Y;_+=3)if(J[_]===0)$[J[_+1]]=J[_+2];else $[J[_+1]](...J[_+2]);if(performance.now()>=N)break}return _}function O6($,J,X){$.updateMatrixWorld(!0);let N=new Map;$.traverse((Y)=>{if(Y.isMesh&&Y.geometry?.attributes.position)N.set(Y.geometry,(N.get(Y.geometry)||0)+1)});let _=0;return $.traverse((Y)=>{if(!Y.isMesh||Y.isInstancedMesh||!Y.geometry?.attributes.position)return;let V=Y.matrixWorld.elements,Q=Y.geometry.attributes.position;if(Math.abs(V[1])>0.000001||Math.abs(V[9])>0.000001||Math.abs(V[4])>0.000001||Math.abs(V[6])>0.000001||!(V[5]>0))return;let W=Q,G=!1;for(let O=0;O<Q.count;O++){let K=Q.getX(O),I=Q.getY(O),B=Q.getZ(O),M=V[1]*K+V[5]*I+V[9]*B+V[13];if(M>X+0.12)continue;let q=V[0]*K+V[4]*I+V[8]*B+V[12],L=V[2]*K+V[6]*I+V[10]*B+V[14],j=J(q,L);if(!(M-j>0.1))continue;if(!G){if(N.get(Y.geometry)>1)Y.geometry=Y.geometry.clone(),N.set(Y.geometry,1);W=Y.geometry.attributes.position,G=!0}W.setY(O,I+(j-0.05-M)/V[5]),_++}if(G)W.needsUpdate=!0,Y.geometry.computeBoundingBox(),Y.geometry.computeBoundingSphere()}),_}var Z3=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-5w99ta4d.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-sjvj8zqr.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-ap8tc0qn.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-0ne22syy.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-r2n32y2y.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-kar7eakf.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-esazc7g1.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-33p516fw.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-sw928b4q.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-nb5yfq1g.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-vcwaqy8n.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-j0ewexv4.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-4xe15d7y.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-xd71c4f7.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-mr6zybkt.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-x67q33s5.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-g4r7aeyq.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-q3nr3aag.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-rsj62e5v.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-21hwgsy9.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-4dbdk2yz.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-wsxj74d8.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-4g5x4d6q.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-4g5x4d6q.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-4g5x4d6q.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-4g5x4d6q.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-1v8ss1sw.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-1v8ss1sw.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-8n7xwh2g.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-742w9a92.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-akrbnr7d.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-zbmrae5k.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-4sa20pen.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-dxnfnex5.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-z8ttb16a.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-nzqdshvn.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-phakz6qr.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-7q55q433.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-w92bs36z.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-2fcw5v5g.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-mfmj52x6.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-vtbmvw89.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-p7qfp3k3.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-p7qfp3k3.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-p7qfp3k3.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-8rax4yzv.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-jvfh7qpv.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-jvfh7qpv.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-jvfh7qpv.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-jvfh7qpv.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-5tf33h6s.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-j6gxftr1.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-yefmrmg2.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-98qnxs6j.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-8n998qgh.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-w45c512e.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-n99tvc71.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-bym5z0kc.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-sdvd2nmx.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-svcmcwbt.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-hgak1dzc.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-6e0m8fam.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-henzffcr.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-s5eqsr5w.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-am09s0tp.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-sk4h9s71.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-k729rw1k.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-txrn2dy6.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-mmh4e8wr.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-1bdrhvv1.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-4pb5pgz8.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-ab953t2h.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-sfdeyx5e.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-mng4mwge.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-5vm8b36s.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-xb4tt61g.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-w53s8z8v.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-ayk55324.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-ayk55324.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-ayk55324.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-vd2412bx.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-1nztjr9d.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-nf5eqz7h.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-1xskm1jg.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-bwhqmrg9.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-b42dc99q.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-xe9xdtmf.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-xe9xdtmf.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-b3qsfga3.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-j7f38b05.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-5ypmp74j.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-8bberr6b.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-1m2ds7z8.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-z5r8cq24.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-aerknzxz.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-ebmh0y0d.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-kzpp457j.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-hrsvmgrr.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-x7zrema5.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-xf06twwk.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-f7a85pt1.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-ntsjmazy.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-3n96k9gf.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-p6cabagf.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-3jndq8kj.js")}],j0=[8000,20000,40000],E6=[[453.4,134.8,7]];function k0($){let J=Z3.find((X)=>X.view&&(X.replaces.includes($)||X.place===$||X.clip?.model===$));return J?{tilt:25,...J.view}:null}function F6($={}){let J={...x1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new Z2.Vector3(...A6($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new Z2.Vector2(0,1)},flood:{value:new Z2.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new Z2.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},X={};if($.fine)X.FINE=1;if($.flat)X.FLAT=1;if($.batch)X.BATCH=1;if($.vine)X.VINE=1;if($.lawn)X.LAWN=1;if($.roofTiles)X.ROOF_TILES=1;return new Z2.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??Z2.FrontSide,defines:X,vertexShader:`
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
      ${Z8}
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
      }`})}var z0=new WeakMap;function L6($){if(z0.has($))return z0.get($);let J=$.image,X=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),N=()=>[1,1,1,1];try{let _=document.createElement("canvas");_.width=_.height=X;let Y=_.getContext("2d",{willReadFrequently:!0});Y.drawImage(J,0,0,X,X);let V=Y.getImageData(0,0,X,X).data,Q=new Float64Array((X+1)*(X+1)*4);for(let O=0;O<X;O++)for(let K=0;K<X;K++)for(let I=0;I<4;I++){let B=((O+1)*(X+1)+K+1)*4+I;Q[B]=V[(O*X+K)*4+I]/255+Q[B-4]+Q[B-(X+1)*4]-Q[B-(X+1)*4-4]}let W=(O,K,I,B,M)=>{let q=(I-O)*(B-K);for(let L=0;L<4;L++)M[L]+=Q[(B*(X+1)+I)*4+L]-Q[(K*(X+1)+I)*4+L]-Q[(B*(X+1)+O)*4+L]+Q[(K*(X+1)+O)*4+L];return q},G=(O,K)=>{if(K-O>=1)return[[0,X]];let I=O-Math.floor(O),B=I+(K-O),M=Math.floor(I*X),q=Math.max(M+1,Math.ceil(B*X));return q<=X?[[M,q]]:[[M,X],[0,q-X]]};N=(O,K,I,B)=>{let M=[0,0,0,0],q=0;if($.flipY){let L=1-B;B=1-K,K=L}for(let[L,j]of G(O,I))for(let[D,F]of G(K,B))q+=W(L,D,j,F,M);return M.map((L)=>L/Math.max(1,q))}}catch{}return z0.set($,N),N}function i7($,J){let X=[],N=[],_=[],Y=[];$.updateMatrixWorld(!0);let V=new Z2.Vector3;return $.traverse((Q)=>{if(!Q.isMesh)return;let W=Q.geometry.index?Q.geometry.toNonIndexed():Q.geometry,G=Q.material.uniforms||{},O=W.attributes.position,K=W.attributes.color,I=W.attributes.uv,B=G.hasMap?.value>0.5?G.map.value:null,M=B?L6(B):null,q=G.tintColor?.value||{x:1,y:1,z:1},L=G.glow?.value||0,j=G.flood?.value;for(let D=0;D+2<O.count;D+=3){let F=[1,1,1,1];if(M&&I){let k=[I.getX(D),I.getX(D+1),I.getX(D+2)],R=[I.getY(D),I.getY(D+1),I.getY(D+2)];F=M(Math.min(...k),Math.min(...R),Math.max(...k)+0.0001,Math.max(...R)+0.0001)}for(let k=D;k<D+3;k++){V.fromBufferAttribute(O,k).applyMatrix4(Q.matrixWorld),X.push(V.x,V.y,V.z);let R=K?K.getX(k):1,A=K?K.getY(k):1,S=K?K.getZ(k):1;N.push(R*q.x*F[0],A*q.y*F[1],S*q.z*F[2]);let c=j?.x>0?j.x*Math.exp(-Math.max(0,V.y-j.y)/j.z)*(0.3*R*q.x*F[0]+0.59*A*q.y*F[1]+0.11*S*q.z*F[2])*1.1:0;_.push(L*(1-F[3])+c),Y.push(J)}}}),{pos:X,col:N,glow:_,slots:Y}}function A6($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function s7($,J){let X=[],N=0;for(let K of $){let I=K.geometry;if(I.index)I=I.toNonIndexed();if(K.matrix)I=I.clone().applyMatrix4(K.matrix);if(!I.attributes.normal)I.computeVertexNormals();let B=I.attributes.position.array,M=I.attributes.normal.array,q=I.attributes.uv?.array,L=B.length/3;if(K.uv){let[j,D,F,k]=K.uv,R=new Float32Array(L*2);for(let A=0;A<L;A++){let S=q?Math.min(1,Math.max(0,q[2*A])):0.5,c=q?Math.min(1,Math.max(0,q[2*A+1])):0.5;R[2*A]=j+S*F,R[2*A+1]=D+(1-c)*k}q=R}X.push({part:K,p:B,n:M,uv:q,count:L}),N+=L}let _=new Float32Array(N*3),Y=new Float32Array(N*3),V=new Float32Array(N*3),Q=new Float32Array(N*2),W=0;for(let{part:K,p:I,n:B,uv:M,count:q}of X){if(_.set(I,W*3),Y.set(B.length===I.length?B:B.subarray(0,I.length),W*3),K.colors)V.set(K.colors.length>q*3?K.colors.slice(0,q*3):K.colors,W*3);else{let[L,j,D]=A6(K.color??16777215);for(let F=W*3,k=(W+q)*3;F<k;F+=3)V[F]=L,V[F+1]=j,V[F+2]=D}if(M)Q.set(M.length>q*2?M.subarray(0,q*2):M,W*2);W+=q}let G=new Z2.BufferGeometry;G.setAttribute("position",new Z2.BufferAttribute(_,3)),G.setAttribute("normal",new Z2.BufferAttribute(Y,3)),G.setAttribute("color",new Z2.BufferAttribute(V,3)),G.setAttribute("uv",new Z2.BufferAttribute(Q,2)),G.computeBoundingSphere(),G.computeBoundingBox();let O=new Z2.Mesh(G,J);return O.layers.enable(2),O}function r7($){let J=0;return $.traverse((X)=>{if(X.isMesh){let N=X.geometry;J+=(N.index?N.index.count:N.attributes.position.count)/3}}),J}function m8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let X=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let N of X){for(let _ of Object.keys(N.uniforms||{}))if(_==="map"&&N.uniforms.map.value)N.uniforms.map.value.dispose();N.dispose()}})}function P6($,J,X,N,_=()=>{}){let Y=0,V=120,Q=()=>{if(!Y)Y=setTimeout(()=>{Y=0,_()},V)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let W=new Z2.Group;W.name="landmarks",$.add(W);let G=new Z2.Frustum,O=new Z2.Matrix4,K=[];for(let H of Z3){if(!H.load)continue;let P=J.find((A1)=>A1.campus===H.campus);if(!P)continue;let a=H.replaces.map((A1)=>P.models.find((O1)=>O1.id===A1)).filter(Boolean);if(H.replaces.length&&!a.length)continue;let J1=H.clip&&P.models.find((A1)=>A1.id===H.clip.model);if(H.clip&&!J1)continue;if(J1&&!a.length)a.push(J1);let n=new Z2.Box3;if(a.length&&!H.at)for(let A1 of a)n.expandByPoint(new Z2.Vector3(...A1.bounds.slice(0,3))),n.expandByPoint(new Z2.Vector3(...A1.bounds.slice(3)));else{let[A1,O1]=H.at,u1=X(A1,O1),Y2=H.radius;n.set(new Z2.Vector3(A1-Y2,u1-1,O1-Y2),new Z2.Vector3(A1+Y2,u1+Y2*1.5,O1+Y2))}let l=a[0],G1=l?{origin:l.origin,bounds:l.bounds,ground:l.bounds[1],center:{x:(l.bounds[0]+l.bounds[3])/2,z:(l.bounds[2]+l.bounds[5])/2},size:{x:l.bounds[3]-l.bounds[0],y:l.bounds[4]-l.bounds[1],z:l.bounds[5]-l.bounds[2]}}:{origin:[H.at[0],X(...H.at),H.at[1]],bounds:n.min.toArray().concat(n.max.toArray()),ground:X(...H.at),center:{x:H.at[0],z:H.at[1]},size:{x:H.radius*2,y:H.radius*1.5,z:H.radius*2}};K.push({spec:H,region:P,anchor:G1,box:n,size:n.getSize(new Z2.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:K.length,baked:null})}let I=Math.max(1,K.length),B=new Uint8Array(I).fill(255),M=new Z2.DataTexture(B,I,1,Z2.RedFormat,Z2.UnsignedByteType);M.needsUpdate=!0;let q=F6({batch:!0,flat:!0,side:Z2.DoubleSide,snow:0.8,wet:0.4,hidden:M,hiddenCount:I}),L=new Map,j=!1;function D(H,P){return F(H,P?1:0)}function F(H,P){return R(H,P>=1?255:Math.round(Math.max(0,P)*127))}function k(H,P){return R(H,P<=0?255:P>=1?0:128+Math.round(P*126))}function R(H,P){if(B[H.slot]===P)return!1;return B[H.slot]=P,M.needsUpdate=!0,!0}function A(){for(let H of K)if(H.target==="far"&&H.shown!=="far"&&(H.shown!==null||!H.hidden)&&r(H))C(H,"far")}let S=260,c=new Set,b=0,r=(H)=>{let P=L.get(H.spec.campus);return Boolean(H.baked&&P?.mesh&&!P.dirty&&P.mesh.parent)};function M1(H){let P=c.delete(H);H.fade=null;let a=H.built.get("prev");if(a&&H.shown!=="prev")H.built.delete("prev"),W.remove(a),m8(a),P=!0;for(let[J1,n]of H.built){let l=J1===H.shown,G1=n.userData.fade?.value;if(n.visible!==l||G1&&(G1.x!==0||G1.y!==1))P=!0;n.visible=l,G1?.set(0,1)}return D(H,H.shown!=="far")||P}function o(H){b=0;for(let P of c){let a=P.fade,J1=Math.min(1,O3(a,H,a.duration)/a.duration);if(J1>=1){h(P);continue}if(a.voxels){let l=a.voxels!=="near";for(let[G1,A1]of P.built)if(A1.visible=G1===a.to,G1===a.to)A1.userData.fade?.value.set(...l?[0,J1]:[1-J1,1]);if(a.to!=="far")D(P,!0);else if(l)k(P,J1);else F(P,1-J1);continue}let n=a.to==="far"?1-J1:J1;for(let[l,G1]of P.built){let A1=l===a.to?!0:l===a.from?!1:null;if(G1.visible=A1!==null,A1!==null)G1.userData.fade?.value.set(...A1===(a.to!=="far")?[0,n]:[n,1])}if(a.to==="far"||a.from==="far")F(P,n);else D(P,!0)}if(N(),c.size)b=requestAnimationFrame(o)}function h(H){let P=H.fade;if(M1(H),H.clipAfter)H.clipAfter=!1,K2(H);if(P.voxels||P.from!=="far"&&P.from!==null)Q()}function v(H,P){if(H.fade=P,H3()){h(H),N();return}if(c.add(H),!b)b=requestAnimationFrame(o)}function C(H,P){if(H.fade?.to===P)return;if(H.ahead===P)H.ahead=void 0,a1.delete(H);let a=H.fade?H.fade.to:H.shown;if(a===null&&H.hidden&&B[H.slot]===0&&r(H))a="far";let J1=H.fade?M1(H):!1,n=P==="far"?r(H):H.built.has(P),l=a!==null&&(a==="far"?r(H):H.built.has(a));if(P==="far"&&!n&&l){if(J1)N();return}if(P==="far"&&!n&&a===null&&!H.hidden){if(J1)N();return}if(a===null&&n&&e(H,P))return;if(H.shown=P,a===P||!n||!l){if(M1(H)||J1)N();return}if(v(H,{from:a,to:P,start:performance.now(),duration:S}),P!=="far")Q()}function e(H,P){if(H.hidden&&(H.spec.replaces.length||H.spec.clip))return!1;let a=H.region.architecture,J1=new Set(H.spec.replaces.map((G1)=>a.level(G1))),n=!H.spec.replaces.length||H.spec.clip?"none":J1.size===1?[...J1][0]:null;if(!n){if(H.voxelTries=(H.voxelTries||0)+1,H.voxelTries>4)return!1;for(let G1 of H.spec.replaces)if(a.level(G1)==="near")a.yieldTo(G1);return clearTimeout(H.voxelTimer),H.voxelTimer=setTimeout(()=>{if(H.shown===null&&H.target===P&&!H.fade)C(H,P)},S+80),!0}H.voxelTries=0;let l=S;if(H.spec.clip)H.clipAfter=!0;else{for(let G1 of H.spec.replaces)a.replace(G1,!0,l);H.hidden=!0}return H.shown=P,Q(),v(H,{from:null,to:P,start:performance.now(),duration:l,voxels:n}),!0}function K1(){j=!1;for(let[H,P]of L){if(!P.dirty)continue;P.dirty=!1;let a=K.filter((X1)=>X1.spec.campus===H&&X1.baked),J1=a.reduce((X1,l1)=>X1+l1.baked.slots.length,0),n=new Float32Array(J1*3),l=new Float32Array(J1*3),G1=new Float32Array(J1),A1=new Float32Array(J1),O1=0;for(let X1 of a)n.set(X1.baked.pos,O1*3),l.set(X1.baked.col,O1*3),G1.set(X1.baked.glow,O1),A1.set(X1.baked.slots,O1),O1+=X1.baked.slots.length;let u1=new Z2.BufferGeometry;u1.setAttribute("position",new Z2.BufferAttribute(n,3)),u1.setAttribute("color",new Z2.BufferAttribute(l,3)),u1.setAttribute("glowAmount",new Z2.BufferAttribute(G1,1)),u1.setAttribute("slot",new Z2.BufferAttribute(A1,1)),u1.setAttribute("normal",new Z2.BufferAttribute(new Float32Array(J1*3),3)),u1.setAttribute("uv",new Z2.BufferAttribute(new Float32Array(J1*2),2));let Y2=new Z2.Box3;for(let X1 of a)Y2.union(X1.baked.box);if(u1.boundingBox=Y2,u1.boundingSphere=Y2.isEmpty()?new Z2.Sphere:Y2.getBoundingSphere(new Z2.Sphere),P.mesh)P.mesh.geometry.dispose(),P.mesh.geometry=u1;else{P.mesh=new Z2.Mesh(u1,q),P.mesh.renderOrder=r8,P.mesh.layers.enable(2),P.mesh.userData.batch=H,P.mesh.frustumCulled=!0;let X1=P.mesh;s8(X1,()=>{W.add(X1),A(),Q(),N()})}}A(),Q(),N()}function U1(H,P){let a=i7(P,H.slot);return a.box=D6(a.pos),a.textureSize=h2().textureSize,m8(P),a}function I1(H,P){H.baked=P?U1(H,P):H.prebaked,H.prebaked=null;let a=L.get(H.spec.campus)||{mesh:null,dirty:!1};if(L.set(H.spec.campus,a),a.dirty=!0,!j)j=!0,setTimeout(K1,120)}function H1(H,P,a=!1){let n=h2().textureSize,l=[];return l.fade={value:new Z2.Vector2(0,1)},{THREE:Z2,detail:P,budget:j0[P],anchor:H.anchor,ground:X,textureSize:n,paints:l,material:(G1)=>F6({fade:l.fade,ground:H.anchor.ground,planSide:Math.min(H.anchor.size.x,H.anchor.size.z),...H.spec.floodlit?{flood:{strength:H.spec.floodlit,base:H.anchor.ground,reach:H.spec.floodReach}}:{},...G1}),merge:s7,dispose:m8,canvas(G1,A1,O1){let u1=Math.min(1,n/Math.max(G1,A1)),Y2=document.createElement("canvas");Y2.width=Math.max(1,Math.round(G1*u1)),Y2.height=Math.max(1,Math.round(A1*u1));let X1=Y2.getContext("2d",{willReadFrequently:!0});X1.scale(u1,u1);for(let I2 of[O1].flat())l.push({c:X1,draw:I2,args:[G1,A1]});let l1=new Z2.CanvasTexture(Y2);return l.textures=[...l.textures||[],l1],l1.flipY=!1,l1.anisotropy=4,l1.wrapS=l1.wrapT=Z2.RepeatWrapping,l1}}}let R1=null;function u(H,P,a=!1){let J1=a?"far":P,n=h2().textureSize,l=H.prebuilt.get(J1);if(l){if(H.prebuilt.delete(J1),l.textureSize===n)return l.object;m8(l.object)}if(R1)return null;try{let G1=H1(H,P,a),A1=H.module.build(G1);if(H.module.footing!==!1)O6(A1,X,H.anchor.ground);A1.userData.fade=G1.paints.fade;let O1=r7(A1);if(O1>j0[P])console.warn("Landmark",H.spec.id,"detail",P,"uses",O1,"triangles (budget",j0[P]+")");let u1=[...G1.paints];if(a)for(let Y2 of G1.paints.textures||[])u1.push(()=>L6(Y2));if(!u1.length)return A1;return R1={entry:H,key:J1,object:A1,steps:u1,textures:G1.paints.textures||[],textureSize:n,bake:a},null}catch(G1){return console.error("Landmark",H.spec.id,G1),H.failed=Date.now()+60000,null}}function V1(H=8){let P=R1,a=performance.now(),J1=a+H;try{do{if(P.ops){if(P.at=_6(P.ops.c,P.ops.list,P.at,J1),P.at<P.ops.list.length)break;P.ops=null;continue}if(performance.now()>Math.max(a+3,J1-5))break;let n=P.steps.shift();if(typeof n==="function"){n();continue}let l=I6(n.c,n.draw,n.args);if(l)P.ops={c:n.c,list:l},P.at=0;else n.draw(n.c,...n.args)}while((P.steps.length||P.ops)&&performance.now()<J1)}catch(n){return console.error("Landmark",P.entry.spec.id,n),P.entry.failed=Date.now()+60000,R1=null,m8(P.object),!0}if(P.steps.length||P.ops)return!1;for(let n of P.textures)n.needsUpdate=!0;return R1=null,P.entry.prebuilt.set(P.key,{object:P.object,textureSize:P.textureSize}),!0}let _1=(H)=>H.prebaked?.textureSize===h2().textureSize,w1=(H,P,a)=>{let J1=h2().textureSize;if(a)return H.baked?.textureSize===J1;return(H.pending.get(P)||H.built.get(P))?.userData.textureSize===J1};function h1(H,P,a){let J1=a?"far":P;if(H.target=J1,H.shown===J1&&w1(H,P,a))return;if(a){if(!w1(H,0,!0))if(_1(H))I1(H,null);else{let n=u(H,0,!0);if(!n)return;I1(H,n)}C(H,"far")}else if(!w1(H,P,!1)){let n=u(H,P);if(!n)return;if(V2(H,P,n),H.shown===null&&!H.baked)return;if(H.shown===null)C(H,"far")}else if(H.built.has(P))C(H,P);K2(H)}function V2(H,P,a,J1=!1){a.userData.textureSize=h2().textureSize,a.name=H.spec.id,a.traverse((n)=>{if(n.isMesh){if(!n.userData.noShadow)n.layers.enable(2);if(n.userData.landmark=H,!n.material.transparent)n.renderOrder=r8}}),H.pending.set(P,a),s8(a,()=>{if(H.pending.get(P)!==a){m8(a);return}H.pending.delete(P);let n=H.built.get(P);if(n&&H.target!==P&&(H.shown===P||H.fade?.from===P||H.fade?.to===P)){m8(a);return}if(n){if(H.fade)M1(H);if(H.shown===P&&H.target===P){let l=H.built.get("prev");if(l)W.remove(l),m8(l);H.built.set("prev",n),H.shown="prev"}else W.remove(n),m8(n)}if(H.built.set(P,a),a.visible=!1,W.add(a),J1&&H.target!==P){H.ahead=P,a1.add(H);return}if(H.target===P){if(n&&H.shown===P)H.shown=null;C(H,P),K2(H)}Q(),N()})}function K2(H){if(H.hidden||H.shown===null||H.clipAfter)return;H.hidden=!0;for(let P of H.spec.replaces)H.region.architecture.replace(P,!0);if(H.spec.clip){let P=H.anchor.ground;H.clipBoxes??=H.spec.clip.boxes.map(([a,J1,n,l,G1,A1])=>[a,J1+P,n,l,G1+P,A1]),H.region.architecture.clip(H.spec.clip.model,H.clipBoxes,!0)}Q()}let p=new Map,g=0,m=!1,S1=0,D1=250,s1=new Z2.Matrix4,B2=0,r1=()=>m&&performance.now()-S1<D1,X2=globalThis.requestIdleCallback?(H)=>requestIdleCallback(H,{timeout:250}):(H)=>setTimeout(H,30);function $2(H){if(g=0,R1){let a=!r1()&&H?.timeRemaining?Math.min(40,Math.max(8,H.timeRemaining())):8;if(V1(a)){if(M2)F2(...M2)}if(!g&&(R1||p.size||!W2))g=X2($2);return}let P=null;for(let[a,J1]of p)if(!P||J1.priority>P[1].priority)P=[a,J1];if(!P){if(r1()){g=setTimeout($2,Math.max(40,D1-(performance.now()-S1)));return}if(f1())g=X2($2);return}if(r1()&&!P[0].prebuilt.has(P[1].far?"far":P[1].detail)&&!w1(P[0],P[1].detail,P[1].far)&&!(P[1].far&&_1(P[0]))){g=setTimeout($2,Math.max(40,D1-(performance.now()-S1)));return}if(p.delete(P[0]),h1(P[0],P[1].detail,P[1].far),p.size||R1||!W2)g=X2($2)}let a1=new Set,W2=!1,Y1=!1,F1=new Z2.Ray,t=new Z2.Vector3;function f1(){if(W2||!M2||R1)return!1;let H=h2(),P=H.textureSize,a=H.landmarkAhead??0,J1=Math.min(H.landmarkDetail,1),n=M2[0];F1.origin.setFromMatrixPosition(n.matrixWorld),n.getWorldDirection(F1.direction);let l=K.filter((X1)=>!(Date.now()<X1.failed)&&!X1.loading).map((X1)=>[Math.sqrt(F1.distanceSqToPoint(X1.box.getCenter(t))),X1]),G1=l.sort((X1,l1)=>X1[0]-l1[0]).map((X1)=>X1[1]),A1=l.map(([X1,l1])=>[X1/Math.max(l1.size,1),l1]).sort((X1,l1)=>X1[0]-l1[0]).slice(0,a).map((X1)=>X1[1]);if(a1.size>a){let X1=null,l1=-1;for(let I2 of a1){let v1=I2.ahead;if(A1.includes(I2)||I2.target===v1||I2.shown===v1||I2.fade?.to===v1||I2.fade?.from===v1)continue;let T1=F1.distanceSqToPoint(I2.box.getCenter(t));if(T1>l1)l1=T1,X1=I2}if(X1){let I2=X1.built.get(X1.ahead);if(I2)W.remove(I2),m8(I2),X1.built.delete(X1.ahead);X1.ahead=void 0,a1.delete(X1)}}let O1=G1.find((X1)=>X1.baked?.textureSize!==P&&X1.prebaked?.textureSize!==P),u1=A1.find((X1)=>!X1.built.has(J1)&&!X1.pending.has(J1));Y1=!Y1;let Y2=u1&&(Y1||!O1)?u1:O1;if(Y2){if(!Y2.module)return Y2.loading=!0,Y2.spec.load().then((X1)=>{if(Y2.module=X1.default,Y2.loading=!1,!g)g=X2($2)}).catch((X1)=>{Y2.loading=!1,Y2.failed=Date.now()+30000,console.warn("Landmark module",Y2.spec.id,X1)}),!0;if(Y2===O1){let X1=u(Y2,0,!0);if(X1)Y2.prebaked=U1(Y2,X1)}else{let X1=u(Y2,J1);if(X1)V2(Y2,J1,X1,!0)}return!0}return W2=!0,!1}function Q2(H,P,a,J1){if(w1(H,P,a)||a&&_1(H)){p.delete(H),h1(H,P,a);return}if(H.shown===null&&H.hidden&&!H.fade){let n=[...H.built.keys()].filter((G1)=>G1!=="prev").sort((G1,A1)=>Math.abs(G1-P)-Math.abs(A1-P)),l=a&&r(H)?"far":n.length?n[0]:r(H)?"far":null;if(l!==null)H.target=l,C(H,l)}if(p.set(H,{detail:P,far:a,priority:J1}),!g)g=X2($2)}function J2(H){if(H.shown===null)return;H.target=null;let P=c.delete(H);H.fade=null;for(let a of H.built.values())P||=a.visible,a.visible=!1,a.userData.fade?.value.set(0,1);if(H.baked)P=D(H,!1)||P;if(H.shown=null,P)N()}let M2=null;function F2(H,P,a){if(M2=[H,P,a],!s1.equals(H.matrixWorld)||H.zoom!==B2)s1.copy(H.matrixWorld),B2=H.zoom,S1=performance.now(),W2=!1;O.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),G.setFromProjectionMatrix(O);let J1=h2();for(let n of K){if(!G.intersectsBox(n.box)){p.delete(n),J2(n);continue}let l=n.size*P.clientHeight/a,G1=n.target??n.shown,A1=G1!==null&&G1!=="far",O1=l<=(A1?138.5:140),u1=Math.min(J1.landmarkDetail,l>(G1===2?515:520)?2:l>(A1?138.5:140)?1:0);if(n.module){Q2(n,u1,O1,l);continue}if(n.loading||Date.now()<n.failed)continue;n.loading=!0,n.spec.load().then((Y2)=>{if(n.module=Y2.default,n.loading=!1,M2)F2(...M2)}).catch((Y2)=>{n.loading=!1,n.failed=Date.now()+30000,console.warn("Landmark module",n.spec.id,Y2)})}if(!g&&!W2)g=X2($2)}W8(()=>{let H=h2();W2=!1;for(let P of K){for(let[a,J1]of P.built)if(a>H.landmarkDetail){if(W.remove(J1),m8(J1),P.built.delete(a),P.shown===a)P.shown=null}for(let a of P.pending.keys())if(a>H.landmarkDetail)P.pending.delete(a)}if(M2)F2(...M2)});let U2=new WeakMap;return{update:F2,motion(H){if(m=H,!H&&!g&&(p.size||R1||!W2))g=X2($2)},bakes(){let H=0,P=new Set,a=[];for(let J1 of a1){let n=H;J1.built.get(J1.ahead)?.traverse((l)=>{if(!l.isMesh)return;if(!P.has(l.geometry)){P.add(l.geometry);for(let A1 of Object.values(l.geometry.attributes))H+=A1.array.byteLength;H+=l.geometry.index?.array.byteLength||0}let G1=l.material.uniforms?.map?.value;if(G1?.image&&!P.has(G1))P.add(G1),H+=G1.image.width*G1.image.height*4}),a.push(J1.spec.id+":"+((H-n)/1e6).toFixed(1))}return{done:W2,ahead:a1.size,aheadMB:+(H/1e6).toFixed(1),list:a.join(" "),prebaked:K.filter((J1)=>J1.prebaked).length,baked:K.filter((J1)=>J1.baked).length,total:K.length,queued:p.size,painting:Boolean(R1)}},state(){let H=M2;if(!H)return[];return K.filter((P)=>G.intersectsBox(P.box)).map((P)=>({id:P.spec.id,shown:P.shown,pixels:Math.round(P.size*H[1].clientHeight/H[2]),queued:p.has(P),built:[...P.built.keys()],painting:R1?.entry===P,hidden:P.hidden,batch:B[P.slot],fade:P.fade&&[P.fade.from,P.fade.to,P.fade.voxels||""].join(">"),levels:P.spec.replaces.map((a)=>P.region.architecture.level?.(a)).join(","),target:P.target,prebaked:Boolean(P.prebaked)}))},top(H){let P=K.find((J1)=>J1.spec.place===H||J1.spec.replaces.includes(H)||J1.spec.clip?.model===H),a=P&&[...P.built.values()].find((J1)=>J1.visible);if(!a)return null;if(!U2.has(a))U2.set(a,new Z2.Box3().setFromObject(a).max.y);return U2.get(a)},pick(H){let P=H.intersectObjects(W.children.filter((a)=>a.visible),!0);for(let a of P){let J1=a.object.userData.landmark;if(a.object.userData.batch){if(J1=K[a.object.geometry.attributes.slot.getX(a.face.a)],!J1||B[J1.slot])continue}if(!J1)continue;let n=J1.spec.place||J1.spec.replaces[0]||J1.spec.clip?.model;if(n)return{id:n,distance:a.distance}}},group:W}}import*as D2 from"three";var C6=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var w0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],R3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],q6=800,s3=r8+0.25,T6=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),j8={...x1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},r3=1.3,R6=Math.log(1.15),v0=`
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
    float cards=treeForce<0.?1.-smoothstep(c,c*${r3},span):treeForce;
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
}`,x0=`
${Z8}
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
}`;async function t7($){let J=await l2("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function e7($,J,X){let N=J.templates[X],Y=N.vertexCount,V=N.vertexOffset*16,Q=new DataView($),W=new Float32Array(Y*3),G=new Int8Array(Y*3),O=new Uint16Array(Y*2),K=new Uint8Array(Y),I=new Uint8Array(Y),B=new Uint8Array(Y);for(let q=0;q<Y;q++){let L=V+q*16;for(let j=0;j<3;j++)W[3*q+j]=Q.getInt16(L+2*j,!0)/64,G[3*q+j]=Q.getInt8(L+6+j);K[q]=Q.getUint8(L+9),O[2*q]=Q.getUint16(L+10,!0),O[2*q+1]=Q.getUint16(L+12,!0),I[q]=Q.getUint8(L+14),B[q]=Q.getUint8(L+15)}let M=new D2.BufferGeometry;return M.setAttribute("position",new D2.BufferAttribute(W,3)),M.setAttribute("normal",new D2.BufferAttribute(G,3,!0)),M.setAttribute("uv",new D2.BufferAttribute(O,2,!0)),M.setAttribute("kind",new D2.BufferAttribute(K,1)),M.setAttribute("drop",new D2.BufferAttribute(I,1)),M.setAttribute("ao",new D2.BufferAttribute(B,1)),M.setIndex(new D2.BufferAttribute(new Uint16Array($,J.vertexBytes+N.indexOffset*2,N.indexCount),1)),M}function $4($){let J=$.attributes.kind.array,X=$.attributes.position.array,N=$.index.array,_=[],Y=[];for(let B=0;B<J.length;B++)if(J[B]===2)Y.push(B);for(let B=0;B<N.length;B+=3)if(J[N[B]]===4)_.push(N[B],N[B+1],N[B+2]);if(Y.length<8)return null;let V=0,Q=0,W=Y[0],G=Y[0];for(let B of Y){if(V+=X[B*3],Q+=X[B*3+2],X[B*3+1]>X[W*3+1])W=B;if(X[B*3+1]<X[G*3+1])G=B}V/=Y.length,Q/=Y.length;let O=[,,,,,,].fill(-1),K=[,,,,,,].fill(-1);for(let B of Y){if(B===W||B===G)continue;let M=X[B*3]-V,q=X[B*3+2]-Q,L=M*M+q*q,j=Math.floor((Math.atan2(q,M)/Math.PI+1)*3)%6;if(L>K[j])K[j]=L,O[j]=B}let I=O.filter((B)=>B>=0);if(I.length<3)return null;for(let B=0;B<I.length;B++){let M=I[B],q=I[(B+1)%I.length];_.push(W,M,q,G,q,M)}return _}function J4($,J,X){let Y=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],V=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],Q=[150,170,230,230,170,150],W=[0.5,0.75,0.5,0.6666666666666666],G=[],O=[],K=[],I=[],B=[],M=[],q=[],L=[];for(let F of $){let k=0,R=Math.abs(Math.sin(F[0][0]*12.9898+F[0][1]*78.233)*43758.5453)%1;for(let A=0;A<F.length;A++){let[S,c]=F[A],[b,r]=F[Math.max(0,A-1)],[M1,o]=F[Math.min(F.length-1,A+1)],h=M1-b,v=o-r,C=Math.hypot(h,v)||1;if(h/=C,v/=C,A)k+=Math.hypot(S-b,c-r);let e=v,K1=-h,U1=J(S,c),I1=W[0]+(W[1]-W[0])*Math.abs(k/4%2-1),H1=G.length/3;if(Y.forEach(([R1,u],V1)=>{G.push(S+e*R1,U1+u,c+K1*R1),O.push(Math.round(e*V[V1][0]*127),Math.round(V[V1][1]*127),Math.round(K1*V[V1][0]*127)),K.push(Math.round(I1*65535),Math.round((W[2]+(W[3]-W[2])*V1/5)*65535)),I.push(2),B.push(0),M.push(Q[V1]),q.push(6,R,1)}),A)for(let R1=0;R1<5;R1++){let u=H1-6+R1,V1=H1+R1;L.push(u,V1,u+1,u+1,V1,V1+1)}}}let j=new D2.BufferGeometry;j.setAttribute("position",new D2.BufferAttribute(new Float32Array(G),3)),j.setAttribute("normal",new D2.BufferAttribute(new Int8Array(O),3,!0)),j.setAttribute("uv",new D2.BufferAttribute(new Uint16Array(K),2,!0)),j.setAttribute("kind",new D2.BufferAttribute(new Uint8Array(I),1)),j.setAttribute("drop",new D2.BufferAttribute(new Uint8Array(B),1)),j.setAttribute("ao",new D2.BufferAttribute(new Uint8Array(M),1)),j.setAttribute("treeInfo",new D2.BufferAttribute(new Float32Array(q),3)),j.setIndex(new D2.BufferAttribute(new Uint32Array(L),1)),j.computeBoundingSphere();let D=new D2.Mesh(j,X);return D.renderOrder=s3,D.layers.enable(3),D}function g0($,J,X,N,_,Y,V=new Set,Q=[]){let W=new D2.Group;$.add(W);let G=new Set(C6.map(([Y1,F1])=>Y1+","+F1)),O=(Y1)=>E6.some(([F1,t,f1])=>(Y1[1]-F1)**2+(Y1[2]-t)**2<f1*f1),K=[],I=[];J.forEach((Y1,F1)=>{if(!G.has(Y1[1]+","+Y1[2])&&!O(Y1)&&!V.has(Y1))K.push(Y1),I.push(Number(_[F1])||0)});let B=new Uint8Array(K.length),M=new Uint8Array(K.length),q=new D2.ShaderMaterial({uniforms:j8,vertexShader:v0,fragmentShader:x0,side:D2.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:D2.EqualDepth,depthWrite:!1}),L=new D2.ShaderMaterial({uniforms:j8,vertexShader:v0,fragmentShader:x0,side:D2.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),j=new D2.ShaderMaterial({uniforms:j8,vertexShader:v0,fragmentShader:x0,side:D2.DoubleSide}),D=new D2.Object3D,F=new Map,k=new Map,R=!1,A,S=R3[h2().treeDetail]||R3[2],c=[],b=!1,r=null,M1=0,o=null,h=!1,v=()=>!h2().treeDetail;j8.treeClumps.value=v()?0:1;let C=new Set,e=0,K1=0,U1=0,I1=0,H1=new Map,R1=new Float32Array(K.length),u=(Y1)=>Math.abs(Math.round(Y1[1]*7+Y1[2]*13))%2,V1=(Y1)=>Math.abs(Math.sin(Y1[1]*12.9898+Y1[2]*78.233)*43758.5453)%1,_1=(Y1)=>{let[,F1,t,f1]=Y1;return D.position.set(F1,N(F1,t),t),D.rotation.set(0,Math.abs(F1*19+t*37)%6.28,0),D.scale.setScalar(f1),D.updateMatrix(),D.matrix};function w1(Y1){let F1=I[Y1];return F1===1?5:F1===2?7:F1===3?4:F1===4?2:F1===5?9:0}let h1=x8.then(()=>Promise.all([t7("trees-species.bin.gz"),l2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((Y1)=>Y1.ok?Y1.json():null).catch(()=>null),R8(()=>B8("art/3d/tree-atlas.webp")),i8()])).then((Y1)=>Y3(()=>Y1)).then(([Y1,F1,t,f1])=>{f1.flipY=!1,f1.anisotropy=4,f1.generateMipmaps=!0,f1.minFilter=D2.LinearMipmapLinearFilter,j8.treeAtlas.value=f1,j8.treeBark.value=F1.barkCells.map((J1)=>new D2.Vector4(...J1));let Q2=new Map;J.forEach((J1,n)=>Q2.set(J1,n)),K.forEach((J1,n)=>{let l=t?.species?.[Q2.get(J1)];B[n]=l===void 0?w1(n):parseInt(l,36),M[n]=t?.paint?.[Q2.get(J1)]==="1"?16:0;let G1=t?.scale?.[Q2.get(J1)];if(G1)K[n]=[J1[0],J1[1],J1[2],G1]});let J2=K.map((J1)=>J1[3]).sort((J1,n)=>J1-n),M2=J2[J2.length>>1]||1;K.forEach((J1,n)=>{let l=Math.abs(Math.sin(J1[1]*39.3468+J1[2]*11.135)*24634.6345)%1;R1[n]=Math.min(1.1,Math.max(0.93,Math.sqrt(J1[3]/M2)))*(0.97+0.15*l)});let F2=new Map,U2=(J1)=>{if(!F2.has(J1))F2.set(J1,e7(Y1,F1,J1));return F2.get(J1)},H=(J1,n)=>{let l=0,G1=0,A1=0,O1=J1.map((N1)=>{let $1=U2(w0[B[N1]]+(n?"-farlow-":"-far-")+u(K[N1]));return l+=$1.attributes.position.count,G1+=$1.index.count,$1.userData.coarse??=$4($1)||Array.from($1.index.array),A1+=$1.userData.coarse.length,$1}),u1=new Float32Array(l*3),Y2=new Int8Array(l*3),X1=new Uint16Array(l*2),l1=new Uint8Array(l),I2=new Uint8Array(l),v1=new Uint8Array(l),T1=new Float32Array(l*3),P2=new Uint32Array(G1),E=new Uint32Array(A1),w=new Map,x=0,f=0,s=0;J1.forEach((N1,$1)=>{let C1=O1[$1],b1=C1.attributes.position.count,L1=_1(K[N1]).elements,d1=C1.attributes.position.array,t1=C1.attributes.normal.array,B1=B[N1],L2=V1(K[N1]);for(let m1=0,N2=3*x;m1<b1;m1++,N2+=3){let z2=d1[3*m1],C2=d1[3*m1+1],H2=d1[3*m1+2];u1[N2]=L1[0]*z2+L1[4]*C2+L1[8]*H2+L1[12],u1[N2+1]=L1[1]*z2+L1[5]*C2+L1[9]*H2+L1[13],u1[N2+2]=L1[2]*z2+L1[6]*C2+L1[10]*H2+L1[14];let w2=t1[3*m1],e1=t1[3*m1+1],o2=t1[3*m1+2],R2=L1[0]*w2+L1[4]*e1+L1[8]*o2,X8=L1[1]*w2+L1[5]*e1+L1[9]*o2,M8=L1[2]*w2+L1[6]*e1+L1[10]*o2,b2=127/(Math.hypot(R2,X8,M8)||1);Y2[N2]=Math.round(R2*b2),Y2[N2+1]=Math.round(X8*b2),Y2[N2+2]=Math.round(M8*b2),T1[N2]=B1,T1[N2+1]=L2,T1[N2+2]=1}X1.set(C1.attributes.uv.array,x*2),l1.set(C1.attributes.kind.array,x),I2.set(C1.attributes.drop.array,x),v1.set(C1.attributes.ao.array,x);for(let m1=0;m1<C1.index.count;m1++)P2[f+m1]=C1.index.array[m1]+x;for(let m1 of C1.userData.coarse)E[s++]=m1+x;w.set(N1,{start:x,count:b1,template:C1}),x+=b1,f+=C1.index.count});let W1=new D2.BufferGeometry;W1.setAttribute("position",new D2.BufferAttribute(u1,3)),W1.setAttribute("normal",new D2.BufferAttribute(Y2,3,!0)),W1.setAttribute("uv",new D2.BufferAttribute(X1,2,!0)),W1.setAttribute("kind",new D2.BufferAttribute(l1,1)),W1.setAttribute("drop",new D2.BufferAttribute(I2,1)),W1.setAttribute("ao",new D2.BufferAttribute(v1,1)),W1.setAttribute("treeInfo",new D2.BufferAttribute(T1,3)),W1.setIndex(new D2.BufferAttribute(P2,1));let E1=new D2.Mesh(W1,j);E1.renderOrder=s3,E1.layers.enable(3),E1.userData.full=W1.index,E1.userData.coarse=new D2.BufferAttribute(E,1),W1.computeBoundingSphere();for(let N1 of w.values())N1.mesh=E1;return{mesh:E1,refs:w}},P=()=>{let J1=new Map;return K.forEach((n,l)=>{let G1=[Math.floor(n[1]/q6),Math.floor(n[2]/q6)].join("/");if(!J1.has(G1))J1.set(G1,[]);J1.get(G1).push(l)}),[...J1.values()]},a=(J1,n)=>{for(let l of c)W.remove(l),l.geometry.dispose();c=[],F.clear(),b=n,r=null;for(let{mesh:l,refs:G1}of J1){if(h)l.geometry.setIndex(l.userData.coarse);W.add(l),c.push(l);for(let[A1,O1]of G1)F.set(A1,O1)}for(let l of p)V2(l,!1);for(let l of C)if(H1.has(l))s1(l,H1.get(l));else V2(l,!1)};if(o=(J1,n=!1)=>{let l=++M1,G1=P();if(!n){a(G1.map((u1)=>H(u1,J1)),J1);return}let A1=[];r=J1;let O1=()=>{if(l!==M1){for(let u1 of A1)u1.mesh.geometry.dispose();return}if(A1.push(H(G1[A1.length],J1)),A1.length<G1.length){T6(O1);return}a(A1,J1),X()};T6(O1)},o(v()),Q.length)W.add(J4(Q,N,j));for(let J1 of w0)for(let n of[0,1]){let l=J1+"-near-"+n,G1=U2(l).clone();G1.setAttribute("treeInfo",new D2.InstancedBufferAttribute(new Float32Array(Math.max(3*R3[2].count,S.count)*3),3));let A1=new D2.InstancedMesh(G1,q,Math.max(3*R3[2].count,S.count));A1.renderOrder=s3,A1.layers.enable(3),A1.count=0,A1.frustumCulled=!1;let O1=new D2.InstancedMesh(G1,L,A1.instanceMatrix.count);O1.instanceMatrix=A1.instanceMatrix,O1.renderOrder=s3-0.01,O1.layers.enable(3),O1.count=0,O1.visible=!1,O1.frustumCulled=!1,A1.userData.pre=O1,W.add(O1,A1),k.set(l,A1)}if(R=!0,X(),Y?.(),K2)m(K2);if(A)B2(...A)}).catch((Y1)=>console.warn("Trees",Y1));function V2(Y1,F1){let{mesh:t,start:f1,count:Q2}=F.get(Y1),J2=t.geometry.attributes.kind,M2=F.get(Y1).kinds??=J2.array.slice(f1,f1+Q2);if(F1)J2.array.set(M2,f1);else J2.array.fill(9,f1,f1+Q2);J2.addUpdateRange(f1,Q2),J2.needsUpdate=!0}let K2=null,p=new Set,g=(Y1)=>{let F1=Y1[1]-K2.x,t=Y1[2]-K2.z,f1=F1*K2.dx+t*K2.dz;return f1>-(K2.back??K2.r)&&f1<K2.length&&Math.abs(F1*K2.dz-t*K2.dx)<K2.r+3.4*Y1[3]};function m(Y1){if(K2=Y1,!R)return;for(let F1 of p)if(!C.has(F1))V2(F1,!0);if(p=new Set,K2)K.forEach((F1,t)=>{if(g(F1)){if(p.add(t),!C.has(t))V2(t,!1)}});if(e=0,A)B2(...A);X()}let S1=(Y1)=>Math.max(1,Math.round(S.span*R1[Y1])),D1=1.24;function s1(Y1,F1){let{mesh:t,start:f1,count:Q2}=F.get(Y1),J2=t.geometry.attributes.treeInfo,M2=F1?-F1:1;for(let F2=f1;F2<f1+Q2;F2++)J2.array[3*F2+2]=M2;J2.addUpdateRange(3*f1,3*Q2),J2.needsUpdate=!0}function B2(Y1,F1,t=A?.[2]){if(A=[Y1.clone(),F1,t],!R)return;let{flat:f1,radius:Q2}=S,J2=t?Math.sin(t.azimuth):0,M2=t?Math.cos(t.azimuth):0,F2=t?Math.sin(t.pitch):1,U2=t?Math.cos(t.pitch):0,H=t&&!f1?(v1)=>{let T1=v1[1]-Y1.x,P2=v1[2]-Y1.z;return Math.hypot(T1*M2-P2*J2,(T1*J2+P2*M2)*F2-5.5*v1[3]*U2)}:(v1)=>Math.hypot(v1[1]-Y1.x,v1[2]-Y1.z),P=12+0.2*F1,a=F1*(t?.aspect||1)/2,J1=F1/2,n=t&&!f1?(v1)=>{let T1=v1[1]-Y1.x,P2=v1[2]-Y1.z;return Math.max(0,Math.abs(T1*M2-P2*J2)-a,Math.abs((T1*J2+P2*M2)*F2-5.5*v1[3]*U2)-J1)}:()=>0,l=S.span*D1*r3,G1=f1?()=>F1<=S.span:(v1)=>F1<l*(C.has(v1)?1.5:1.25),A1=t?.aspect||1,O1=t&&!f1?(v1)=>{let T1=v1[1]-Y1.x,P2=v1[2]-Y1.z;return Math.max(Math.abs(T1*M2-P2*J2)/A1,Math.abs((T1*J2+P2*M2)*F2-5.5*v1[3]*U2))}:H,u1=K.map((v1,T1)=>[f1?H(v1):O1(v1),T1,n(v1)]).filter(([v1,T1,P2])=>!p.has(T1)&&G1(T1)&&(!f1||v1<Q2)&&P2<(C.has(T1)?2*P:P)).sort((v1,T1)=>C.has(T1[1])-C.has(v1[1])||v1[0]-T1[0]),Y2=u1.filter((v1)=>v1[2]===0);U1=Y2.length,u1.length=Math.min(u1.length,3*S.count);let X1=(v1)=>(v1[1]-Y1.x)*J2+(v1[2]-Y1.z)*M2;u1.sort(t&&!f1?(v1,T1)=>X1(K[T1[1]])-X1(K[v1[1]]):(v1,T1)=>v1[0]-T1[0]);let l1=new Set(u1.map(([,v1])=>v1));if(!f1){let v1=Math.exp(Math.round(Math.log(F1)/R6)*R6),T1=j8.treeShadowSpan.value;if(v1!==T1){let P2=(E)=>[...H1.values()].some((w)=>E>w&&E<w*r3);if(j8.treeShadowSpan.value=v1,P2(T1)||P2(v1))K1++,X()}}if(Math.abs(F1-e)<e*0.12&&l1.size===C.size&&[...l1].every((v1)=>C.has(v1)))return;for(let v1 of C)if(!l1.has(v1)){if(H1.has(v1))s1(v1,0),H1.delete(v1);V2(v1,!p.has(v1))}for(let v1 of k.values())v1.count=0,v1.visible=!1;let I2=new Set;for(let[v1,T1]of u1){let P2=K[T1],E=k.get(w0[B[T1]]+"-near-"+u(P2)),w=E.geometry.attributes.treeInfo;if(E.count>=E.instanceMatrix.count)continue;let x=S.detail;if(f1){if(!C.has(T1))V2(T1,!1)}else{let f=S1(T1),s=C.has(T1)?H1.get(T1):void 0,W1=Math.max(1,Math.floor(F1/r3)),E1=s??f;if(s===void 0&&W1<f&&e>0)E1=W1,r1.add(T1);if(H1.get(T1)!==E1)s1(T1,E1),H1.set(T1,E1);x+=2+E1,X2.set(T1,[E,E.count])}E.visible=!0,I2.add(T1),w.setXYZ(E.count,B[T1]+M[T1],V1(P2),x),w.needsUpdate=!0,E.setMatrixAt(E.count++,_1(P2)),E.instanceMatrix.needsUpdate=!0}for(let v1 of C)if(!I2.has(v1)&&l1.has(v1)){if(H1.has(v1))s1(v1,0),H1.delete(v1);V2(v1,!0)}for(let v1 of k.values())v1.userData.pre.count=v1.count,v1.userData.pre.visible=v1.visible;if(I1=Y2.filter((v1)=>!I2.has(v1[1])).length,C=I2,e=F1,K1++,X(),r1.size&&!a1)a1=setTimeout(W2,$2)}let r1=new Set,X2=new Map,$2=60,a1=0;function W2(){a1=0;let Y1=A?.[1];for(let F1 of r1){let t=X2.get(F1);if(!C.has(F1)||!t||!Y1){r1.delete(F1);continue}let f1=S1(F1),Q2=H1.get(F1)??f1,J2=Q2>=Y1?f1:Math.min(f1,Math.max(Q2+1,Math.round(Q2*1.04)));if(J2>=f1)J2=f1,r1.delete(F1);s1(F1,J2),H1.set(F1,J2);let[M2,F2]=t,U2=M2.geometry.attributes.treeInfo;U2.setZ(F2,S.detail+2+J2),U2.needsUpdate=!0}if(r1.size)a1=setTimeout(W2,$2);else K1++;X()}if(W8((Y1,F1)=>{S=R3[F1.treeDetail]||R3[2],e=0,j8.treeClumps.value=F1.treeDetail>0?1:0;let t=!F1.treeDetail;if(o){if(t===b)M1++,r=null;else if(t!==r)o(t,!0)}if(A)B2(...A)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:j8,stats:()=>({kept:K.length,shown:C.size,wanted:U1,hullIn:I1,rising:r1.size,fading:H1.size,shadowSpan:j8.treeShadowSpan.value,c:[...H1.values()].sort((Y1,F1)=>Y1-F1)})};return{group:W,update:B2,get version(){return K1},loaded:h1.then(()=>{},()=>{}),coarse(Y1){if(Y1===h)return;h=Y1;for(let F1 of c)F1.geometry.setIndex(Y1?F1.userData.coarse:F1.userData.full)},cut(Y1){if(Y1!==K2&&(Y1||K2))m(Y1)},season(Y1,F1){if(F1!==void 0)j8.treeDay.value=F1},renderShadow(Y1,F1,t){if(!R)return;let f1=t.layers.mask,Q2=F1.background,J2=Y1.autoClear;j8.treeDepth.value=1,t.layers.set(3),F1.background=null,Y1.autoClear=!1,Y1.render(F1,t),j8.treeDepth.value=0,t.layers.mask=f1,F1.background=Q2,Y1.autoClear=J2}}}var S6=()=>K8.tier!=="low",Z4="2",a3=new Map;function K4($,J){if(!a3.has($))a3.set($,l2($+"facade-layout.json"+j6(J),{tries:3}).catch((X)=>{throw a3.delete($),X}));return a3.get($)}var j6=($)=>($?$+"&":"?")+"atlas="+Z4;async function f0($,J,X,N){let _=["colour"+X,"mask"+X,...$.includes("tsinghua")?[]:["sky"]],[Y,...V]=await Promise.all([K4($,J),..._.map((Q)=>R8(()=>B8($+"facade-"+Q+".webp"+j6(J),{priority:N}),{tries:3}))]);for(let Q of V)Q.anisotropy=4;return{textures:V,layout:Y}}var z6="orbit-worker.js?v=overview11";async function b0($,J){let X=globalThis.campusWorkers?.pop()||null;if(!X&&typeof Worker==="function")X=new Worker(z6),X.onerror=(K)=>{K.preventDefault?.(),X.failed=!0};let N=await J,_=N.geometryRevision?"?v="+encodeURIComponent(N.geometryRevision):"",Y=$+"campus.bin.gz"+_,V=()=>l2(Y,{read:"blob",options:{cache:"reload"},tries:3}),Q=F3($+"campus-first.bin.gz"),W=l2(Q||Y,{read:"blob",fetcher:_8}).then((K)=>({blob:K}),(K)=>({error:K}));return{catalog:N,geometry:W,appearance:()=>f0($,_,"-preview").then((K)=>({atlas:K,full:!1}),()=>f0($,_,"").then((K)=>({atlas:K,full:!0}))).catch((K)=>{return console.warn("Building appearance",$,K),null}),revision:_,reload:V,full:Q?()=>l2(Y,{read:"blob",tries:3}):null,worker:X}}function X4($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function y0($,J,X,N,_,Y,V,Q,W=()=>""){let{catalog:G,revision:O}=J,K=G.models,I=Q6($,G,V,Y,X),B=new Uint8Array(K.length),M=new k1.DataTexture(B,K.length,1,k1.RedFormat,k1.UnsignedByteType);M.needsUpdate=!0;let q=new k1.TextureLoader,L=()=>K8.tier==="low"?1:4,j=q.load("art/3d/materials-preview.webp",X);j.anisotropy=L();let D=new k1.DataTexture(Uint8Array.from(K.flatMap((U)=>[O0[U.id]||0,Math.round(255*X4(W(U.id))),Math.round(255*(U.wallLum??0.5)),255])),K.length,1,k1.RGBAFormat);D.needsUpdate=!0;let F=(U)=>K.flatMap((T)=>T[U]?[...T[U].map((y)=>Math.min(255,Math.round(y*128))),255]:[0,0,0,0]),k=K.flatMap((U)=>U.roofSw!==void 0?[U.roofSw,0,0,255]:[0,0,0,0]),R=new k1.DataTexture(Uint8Array.from([...F("tone"),...F("roofTone"),...k]),K.length,3,k1.RGBAFormat);R.needsUpdate=!0;let A=!1,S=!1,c=K.some((U)=>O0[U.id]),b={...Y,...l5,...N6(K,V),finishes:{value:D},tones:{value:R},masonry:{value:j},masonryReady:{value:0},palette:{value:j},paletteNormal:{value:j},paletteDetail:{value:0},visibility:{value:M},count:{value:K.length},clipLo:{value:Array.from({length:8},()=>new k1.Vector3)},clipHi:{value:Array.from({length:8},()=>new k1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},r=new Float32Array(K.length*8),M1=new Set(Z3.flatMap((U)=>U.replaces||[]));for(let[U,T]of K.entries())r.set(T.bounds.slice(0,3),U*8),r[U*8+3]=M1.has(T.id)?1:0,r.set(T.bounds.slice(3).map((y,d)=>Math.max(0.01,y-T.bounds[d])),U*8+4);let o=new k1.DataTexture(r,2,K.length,k1.RGBAFormat,k1.FloatType);o.needsUpdate=!0,Object.assign(b,{boxTexture:{value:o},facadeCrisp:{value:S6()},faceColour:{value:j},faceMask:{value:j},faceSky:{value:j},faceColourPrev:{value:j},faceMaskPrev:{value:j},faceSwap:{value:1},faceSkyWeight:{value:new k1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:j},faceGutter:{value:2},faceAtlas:{value:new k1.Vector2(1,1)}});let h=new Map;W8(()=>{b.facadeCrisp.value=S6(),h.clear(),j.anisotropy=L(),j.needsUpdate=!0,X()});function v(U,T,y){if(Date.now()<(h.get(U)||0))return;h.set(U,1/0),B8(T,{priority:"low",flipY:!0}).then((d)=>{if(O1){d.dispose();return}d.anisotropy=L(),y(d),X()},()=>h.set(U,Date.now()+30000))}let C=!1,e=0;function K1(U){if(U.value>0)return;let T=performance.now();U.value=0.001;let y=(d)=>{if(O1)return;let q1=Math.min(1,Math.max(0,(d-T)/450));if(U.value=Math.max(0.001,1-(1-q1)*(1-q1)*(1-q1)),X(),q1<1)requestAnimationFrame(y)};requestAnimationFrame(y)}function U1({textures:[U,T,y],layout:d}){if(b.faceReady.value){if(b.faceColourPrev.value!==j)b.faceColourPrev.value.dispose(),b.faceMaskPrev.value.dispose();if(b.faceColourPrev.value=b.faceColour.value,b.faceMaskPrev.value=b.faceMask.value,b.faceSky.value!==j)b.faceSky.value.dispose();let q1=performance.now(),z1=[b.faceColour.value,b.faceMask.value];b.faceSwap.value=0;let p1=(E2)=>{if(O1)return;let n1=Math.min(1,Math.max(0,(E2-q1)/450));if(b.faceSwap.value=1-(1-n1)*(1-n1)*(1-n1),X(),n1<1)return requestAnimationFrame(p1);if(b.faceColourPrev.value===z1[0]){for(let _2 of z1)_2.dispose();b.faceColourPrev.value=b.faceMaskPrev.value=j}};requestAnimationFrame(p1)}if(b.faceRects.value===j){let q1=new Map(d.ids.map((E2,n1)=>[E2,n1])),z1=new Float32Array(K.length*20);for(let[E2,n1]of K.entries()){let _2=q1.get(n1.id);if(_2!==void 0)z1.set(d.rects.slice(_2*20,_2*20+20),E2*20)}let p1=new k1.DataTexture(z1,5,K.length,k1.RGBAFormat,k1.FloatType);p1.needsUpdate=!0,b.faceRects.value=p1,b.faceAtlas.value.set(...d.size),b.faceGutter.value=d.gutter}b.faceColour.value=U,b.faceMask.value=T,b.faceSky.value=y||j,K1(b.faceReady)}function I1(U,T=!1){let y=U?V.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(T)y.SOLID=1;return new k1.ShaderMaterial({side:k1.DoubleSide,uniforms:b,defines:y,vertexShader:`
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
        ${W6}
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
        ${Z8}
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;varying float roofSw,landmarked;
        uniform float facadeCrisp;
        #else
        varying vec4 vRoof;
        #endif
        ${o5}
        #ifdef FACADES
        ${M6}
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
        }`})}let H1=I1(!0),R1=I1(!1),u=I1(!0,!0),V1=I1(!1,!0);R0(R1),R0(V1);let _1=!1,w1=!1,h1=null;function V2(){if(w1||O1)return;w1=!0;let U=new k1.BufferGeometry;U.setAttribute("position",new k1.Float32BufferAttribute(new Float32Array(9),3)),U.setAttribute("tint",new k1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),U.setAttribute("owner",new k1.Float32BufferAttribute(new Float32Array(3),1)),U.setAttribute("roofNormal",new k1.Int8BufferAttribute(new Int8Array(12),4,!0));let T=new k1.Group;T.add(new k1.Mesh(U,V1),new k1.Mesh(U,u));for(let y of T.children)y.frustumCulled=!1;s8(T,()=>{if(U.dispose(),O1)return;_1=!0,p(),X()})}let K2=()=>new Set(l1.map((U)=>U.owner));function p(){if(!_1)return;let U=K2(),T=new Set;for(let z1 of L1.keys())T.add(z1);let y=(z1,p1)=>{let E2=!T.has(z1)&&B[z1]===255,n1=E2&&!U.has(z1)?V1:E2?S1(z1,p1):R1;if(!Array.isArray(n1)&&p1.geometry.groups.length)p1.geometry.clearGroups(),p1.geometry.userData.splitKey=null;if(p1.material!==n1){p1.material=n1;let _2=Array.isArray(n1)?R1:n1;for(let v2 of p1.children)if(v2.material===R1||v2.material===V1)v2.material=_2}};for(let[z1,p1]of a1)y(z1,p1);let d=m1?.requested();if(d!=null&&m1.showing(d))for(let z1 of m1.meshes())y(d,z1);let q1=(z1)=>T.has(z1)||U.has(z1);if(h1)for(let[z1,p1]of $2.entries())m(p1,h1[z1],q1);if(T1)m(T1,null,q1,T.size+U.size)}let g=[u,H1];function m(U,T,y,d){let q1=U.geometry,z1=u,p1=null,E2=T?T.some(y):d>0;if(E2&&!x.size)z1=H1;else if(E2){z1=g,p1=[];let n1=(_2,v2)=>{let q2=x.get(_2);if(!q2||!q2[1])return;let k2=p1.at(-1);if(k2&&k2[2]===v2&&k2[0]+k2[1]===q2[0])k2[1]+=q2[1];else p1.push([q2[0],q2[1],v2])};if(T)for(let _2 of T)n1(_2,y(_2)?1:0);else for(let _2 of x.keys())n1(_2,y(_2)?1:0)}if(!p1&&!q1.groups.length){U.material=z1;return}if(q1.clearGroups(),p1)for(let[n1,_2,v2]of p1)q1.addGroup(n1,_2,v2);U.material=z1}function S1(U,T){let y=l1.slice(0,8).filter((p1)=>p1.owner===U).map((p1)=>p1.box),d=y.map((p1)=>p1.join(",")).join(";"),q1=T.geometry,z1=T.userData.split;if(z1?.key!==d){let p1=q1.getAttribute("position").array,E2=q1.index?.array,n1=E2?E2.length:q1.getAttribute("position").count,v2=[],q2=-1,k2=0,s2=(r2)=>{if(q2>=0&&q2<2&&r2>k2)v2.push([k2,r2-k2,q2])};for(let r2=0;r2<n1/3;r2++){let L8=E2?E2[r2*3]*3:r2*9,U8=E2?E2[r2*3+1]*3:r2*9+3,d8=E2?E2[r2*3+2]*3:r2*9+6,z8=!0,y2=!1;for(let S2 of y){let G8=!1,e8=!0;for(let t2=0;t2<3;t2++){let C8=p1[L8+t2],Y8=p1[U8+t2],l8=p1[d8+t2];if(C8<S2[t2]-0.01&&Y8<S2[t2]-0.01&&l8<S2[t2]-0.01||C8>S2[t2+3]+0.01&&Y8>S2[t2+3]+0.01&&l8>S2[t2+3]+0.01)G8=!0;if(!(Math.min(C8,Y8,l8)>S2[t2]+0.01&&Math.max(C8,Y8,l8)<S2[t2+3]-0.01))e8=!1}if(e8){y2=!0;break}if(!G8)z8=!1}let i1=y2?q2===1?1:2:z8?0:1;if(i1!==q2)s2(r2*3),q2=i1,k2=r2*3}s2(n1);let N8=[];for(let r2 of v2){let L8=r2[2]===0&&r2[1]<3000?[r2[0],r2[1],1]:r2,U8=N8.at(-1);if(U8&&U8[2]===L8[2]&&L8[0]-U8[0]-U8[1]<=(L8[2]===1?3000:0))U8[1]=L8[0]+L8[1]-U8[0];else N8.push([...L8])}z1=T.userData.split={key:d,groups:N8,materials:z1?.materials||[V1,R1]}}if(q1.userData.splitKey!==d||!q1.groups.length){q1.clearGroups();for(let[p1,E2,n1]of z1.groups)q1.addGroup(p1,E2,n1);q1.userData.splitKey=d}return z1.materials}let D1=new k1.BufferGeometry;D1.setAttribute("position",new k1.Float32BufferAttribute(new Float32Array(9),3)),D1.setAttribute("tint",new k1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),D1.setAttribute("owner",new k1.Float32BufferAttribute(new Float32Array(3),1));let s1=new k1.Mesh(D1,H1);s1.frustumCulled=!1,$.add(s1);let B2,r1=null,X2=0,$2=[],a1=new Map,W2=new Map,Y1=new k1.Vector3,F1=new k1.Matrix4,t=new k1.Frustum,f1=new k1.Frustum,Q2=new k1.Frustum,J2=new k1.Matrix4,M2=new k1.Vector3,F2=new k1.Vector2,U2=K.map((U)=>new k1.Box3(new k1.Vector3(...U.bounds.slice(0,3)),new k1.Vector3(...U.bounds.slice(3)))),H=U2.map((U)=>U.getSize(new k1.Vector3).length()),P=new Map,a=3,J1=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),n=new Set,l=[],G1=[],A1=new Set,O1=!1,u1=!1,Y2=new Float64Array(K.length),X1=new Set,l1=[],I2=new Set;for(let U=0;U<K.length;U++){let T=K[U],y=Math.floor(T.origin[0]/180)+","+Math.floor(T.origin[2]/180);if(!W2.has(y))W2.set(y,[]);W2.get(y).push({index:U,origin:T.origin,count:T.count,offset:T.offset,retint:T.retint,bounds:T.bounds})}function v1(U,T){let y=new k1.BufferGeometry;if(y.setAttribute("position",new k1.BufferAttribute(U.position,3)),y.setAttribute("tint",new k1.BufferAttribute(U.tint,4,!0)),y.setAttribute("owner",new k1.BufferAttribute(U.owner,1)),U.roof)y.setAttribute("roofNormal",new k1.BufferAttribute(U.roof,4,!0));if(U.index)y.setIndex(new k1.BufferAttribute(U.index,1));if(U.box&&U.box[0]<=U.box[3]){let q1=U.box;y.boundingBox=new k1.Box3(new k1.Vector3(q1[0],q1[1],q1[2]),new k1.Vector3(q1[3],q1[4],q1[5])),y.boundingSphere=y.boundingBox.getBoundingSphere(new k1.Sphere)}else G6(y,U.position);let d=new k1.Mesh(y,T);if(d.renderOrder=r8,T===H1)d.layers.enable(2),$.add(d);else s8(d,()=>{if(!d.userData.gone)$.add(d),X()});return d}let T1=null,P2=!1;function E(U,T,y){let d=new k1.BufferGeometry;d.setAttribute("position",new k1.BufferAttribute(U.position,3)),d.setAttribute("tint",new k1.BufferAttribute(U.tint,4,!0)),d.setAttribute("owner",new k1.BufferAttribute(U.owner,1));let q1=U.position;for(let[p1,[E2,n1]]of T.entries()){let _2=new k1.BufferGeometry;for(let k2 of["position","tint","owner"])_2.setAttribute(k2,d.getAttribute(k2));_2.setDrawRange(E2,n1);let v2=_2.boundingBox=new k1.Box3;if(y&&n1)v2.min.fromArray(y,p1*6),v2.max.fromArray(y,p1*6+3);else for(let k2=E2;k2<E2+n1;k2++)v2.expandByPoint(Y1.set(q1[k2*3],q1[k2*3+1],q1[k2*3+2]));_2.boundingSphere=v2.getBoundingSphere(new k1.Sphere);let q2=new k1.Mesh(_2,H1);q2.renderOrder=r8,q2.layers.enable(2),$.add(q2),$2.push(q2)}let z1=[...W2.values()];if(z1.length===T.length)h1=z1.map((p1)=>p1.map((E2)=>E2.index));if(y){d.boundingBox=new k1.Box3;for(let p1 of $2)d.boundingBox.union(p1.geometry.boundingBox);d.boundingSphere=d.boundingBox.getBoundingSphere(new k1.Sphere)}else d.computeBoundingBox(),d.computeBoundingSphere();T1=new k1.Mesh(d,H1),T1.renderOrder=r8,T1.visible=!1,$.add(T1);for(let p1 of X1)W1(p1,!0);for(let p1 of new Set(l1.map((E2)=>E2.owner)))N1(p1)}let w=new Map,x=new Map;function f(U=(T)=>K[T].count){x.clear();let T=0;for(let y of W2.values())for(let d of y){let q1=U(d.index);x.set(d.index,[T,q1*3]),T+=q1*3}}f();function s(U,T){let[y,d]=x.get(T);U.addUpdateRange(y*3,d*3),U.needsUpdate=!0}function W1(U,T){if(!T1)return;let y=T1.geometry.getAttribute("position"),d=y.array,[q1,z1]=x.get(U);if(T&&!w.has(U)){if(!z1)return;w.set(U,d.slice(q1*3,(q1+z1)*3));for(let p1=q1+1;p1<q1+z1;p1++)d.copyWithin(p1*3,q1*3,q1*3+3);s(y,U)}else if(!T&&w.has(U))d.set(w.get(U),q1*3),w.delete(U),s(y,U)}let E1=new Map;function N1(U){if(!T1)return;let T=T1.geometry.getAttribute("position"),y=T.array,d=E1.get(U);if(d)d.idx.forEach((n1,_2)=>y.set(d.keep.subarray(_2*3,_2*3+3),n1*3)),E1.delete(U);let q1=l1.filter((n1)=>n1.owner===U).map((n1)=>n1.box),z1=[],[p1,E2]=x.get(U);if(q1.length)for(let n1=p1;n1<p1+E2;n1+=3){let _2=(y[n1*3]+y[n1*3+3]+y[n1*3+6])/3,v2=(y[n1*3+1]+y[n1*3+4]+y[n1*3+7])/3,q2=(y[n1*3+2]+y[n1*3+5]+y[n1*3+8])/3;if(q1.some((k2)=>_2>k2[0]&&_2<k2[3]&&v2>k2[1]&&v2<k2[4]&&q2>k2[2]&&q2<k2[5]))z1.push(n1,n1+1,n1+2)}if(z1.length){let n1=new Float32Array(z1.length*3);z1.forEach((_2,v2)=>n1.set(y.subarray(_2*3,_2*3+3),v2*3));for(let _2=0;_2<z1.length;_2+=3){let v2=z1[_2]*3;for(let q2 of[z1[_2+1],z1[_2+2]])y.set(y.subarray(v2,v2+3),q2*3)}E1.set(U,{idx:z1,keep:n1})}s(T,U)}let $1=new Set,C1=0,b1=null,L1=new Map,d1=[];function t1(U){C1=0,d1.length=0,$.updateMatrixWorld();for(let[T,y]of L1){d1.push(U2[T].clone().applyMatrix4($.matrixWorld));let d=Math.min(1,O3(y,U,y.duration||200)/(y.duration||200));if(B[T]=Math.round(y.from+(y.to-y.from)*d),d===1){if(L1.delete(T),!y.to&&a1.has(T))a1.get(T).visible=!1;y.done?.()}}if(M.needsUpdate=!0,p(),X.damage)X.damage(d1);else X();if(L1.size)C1=requestAnimationFrame(t1)}function B1(U,T,y=0){if(X1.has(U))return;let d=T?255:0;if(L1.get(U)?.to===d||!L1.has(U)&&B[U]===d)return;if(y&&!d){if(L1.delete(U),B[U]=0,M.needsUpdate=!0,p(),y>1)X();return}if(L1.set(U,{from:B[U],to:d,start:performance.now(),duration:200}),p(),!C1)C1=requestAnimationFrame(t1)}function L2(){p();for(let U of $1){let T=a1.get(U);if(T)T.visible=!m1.showing(U);let y=T||m1.showing(U)?255:0;B1(U,y!==0)}X()}let m1=V6(K,O,(U)=>v1(U,R1),(U)=>{U.userData.gone=!0,$.remove(U),U.geometry.dispose()},L2);function N2(U){let T=a1.get(U);if(!T)return;T.userData.gone=!0,$.remove(T),T.geometry.dispose();for(let y of T.children)y.geometry.dispose();a1.delete(U),B[U]=0,M.needsUpdate=!0}let z2=(U)=>h2().midModels&&K[U].mid||0,C2=(U)=>z2(U)||K[U].detail;function H2(){if(!Q()||!u1||O1)return;while(n.size<a){let U=(d)=>!a1.has(d)&&!A1.has(d)&&!n.has(d),T=l.find(U)??G1.find(U);if(T===void 0)return;n.add(T);let y=K[T];B2.postMessage({key:T,url:V+"models/"+y.file+(z2(T)?".mid.bin.gz?v="+G.midRevision:".bin.gz"+O),roofs:!0,glazing:!0,groups:[[{index:T,origin:y.origin,offset:0,count:C2(T),retint:y.retint}]]})}}function w2(U){if(O1||u1)return;if(++X2>=3){console.error(V+"campus.bin.gz",U),_();return}J.full=null,console.warn("Retrying overview",V,U),setTimeout(()=>{if(O1)return;J.reload().then((T)=>{r1={...r1,compressed:T},B2.postMessage(r1)},(T)=>{console.error(V+"campus.bin.gz",T),_()})},t3(X2))}function e1(){if(J.worker?.failed)J.worker.terminate();B2=J.worker&&!J.worker.failed?J.worker:new Worker(z6),J.worker=null,B2.onmessage=R2,B2.onerror=(U)=>{if(U.preventDefault?.(),B2.terminate(),O1)return;if(++o2>=3){console.error("Geometry worker",V,U.message),_();return}setTimeout(()=>{if(O1)return;if(e1(),n.clear(),!u1&&r1)B2.postMessage(r1);else H2();if(X8&&!M8)N3.then(d2)},t3(o2))}}let o2=0;function R2({data:U}){if(O1)return;if(U.error){if(U.key==="base"){w2(U.error);return}if(U.key==="full"){g2(U.error);return}let T=U.key,y=(P.get(T)||0)+1;if(P.set(T,y),A1.add(T),n.delete(T),y<3)setTimeout(()=>{A1.delete(T),H2()},y*1200);H2();return}if(U.batch){if(U.key==="base")$.remove(s1),D1.dispose();if(U.key==="full"){u8(U);return}if(U.key==="base"&&U.counts)f((T)=>U.counts[T]);if(U.key==="base"&&U.ranges)E(U.batch,U.ranges,U.boxes);else if(U.key==="base"){let T=v1(U.batch,H1);$2.push(T)}else if(l.includes(U.key)||G1.includes(U.key)){let T=l.includes(U.key),y=v1(U.batch,R1);if(a1.set(U.key,y),y.visible=T&&!m1.showing(U.key),T)B1(U.key,!0);let d=U6(K[U.key],U.key,V);if(d){let q1=new k1.Mesh(d,R1);q1.renderOrder=r8,y.add(q1)}p()}X()}if(U.done){if(U.key==="full")return;if(U.key==="base"){if(!u1)u1=!0,N(),V2();if(J.full&&!X8)X8=!0,N3.then(d2)}else n.delete(U.key);H2()}}let X8=!1,M8=!1,b2=0;function d2(){if(O1)return;J.full().then((U)=>{if(!O1)B2.postMessage({key:"full",compressed:U,groups:[...W2.values()],merged:!0})},g2)}function g2(U){if(O1)return;if(++b2<3)setTimeout(d2,t3(b2));else console.warn("Full overview",V,U?.message||U)}function u8({batch:U,ranges:T,boxes:y}){if(O1||!U||M8)return;M8=!0;for(let d of $2)$.remove(d),d.geometry.dispose();if($2.length=0,T1)$.remove(T1),T1.geometry.dispose(),T1=null;w.clear(),E1.clear(),f(),E(U,T,y),T1.visible=P2;for(let d of $2)d.visible=!P2;p(),X()}e1(),J.geometry.then(({blob:U,error:T})=>{if(T){console.error("Overview geometry",V,T),_();return}r1={key:"base",compressed:U,groups:[...W2.values()],merged:!0},B2.postMessage(r1)});let P8=U2.reduce((U,T)=>U.union(T),new k1.Box3),c8=null;function t8(){return c8??=J.appearance().then((U)=>{if(!U||O1)return;if(C){for(let T of U.atlas.textures)T.dispose();return}U1(U.atlas),C=U.full,X()}),c8}J.geometry=null;let K3=!1;function Z1(){if(K3||!b1||O1)return;K3=!0,queueMicrotask(()=>{if(K3=!1,!O1)P1.update(...b1)})}let P1={inView(U){return U.updateMatrixWorld(),t.setFromProjectionMatrix(F1.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse)),t.intersectsBox(P8)},requestAppearance:t8,surfaces(){return T1?{position:T1.geometry.getAttribute("position").array,owner:T1.geometry.getAttribute("owner").array,models:K}:null},setWide(U){if(P2=U,!T1||T1.visible===U)return;T1.visible=U;for(let T of $2)T.visible=!U},shadowPass(U){if(!T1)return;if(P2){if(U)T1.layers.enable(2);else T1.layers.disable(2);return}T1.visible=U;for(let T of $2)T.visible=!U;if(U)T1.layers.enable(2);else T1.layers.disable(2)},update(U,T,y,d){if(b1=[U,T,y,d],F1.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),t.setFromProjectionMatrix(F1),!c8&&t.intersectsBox(P8))h3.then(t8);let q1=y/Math.max(1,T.clientHeight);if(u1&&q1<1.5)I(t);if(Y1.copy(M2).project(U),M2.copy(U.position),Math.hypot(Y1.x,Y1.y)<2)F2.set(-Y1.x,-Y1.y);else F2.set(0,0);if(F2.lengthSq()>0.000001)F2.normalize();J2.makeScale(0.5555555555555556,0.5555555555555556,1),J2.elements[12]=-F2.x*0.35,J2.elements[13]=-F2.y*0.35,f1.setFromProjectionMatrix(J2.multiply(F1));let z1=[],p1=[];for(let i1=0;i1<K.length;i1++){let S2=K[i1];if(X1.has(i1)||I2.has(i1)||!f1.intersectsBox(U2[i1]))continue;let G8=H[i1]*T.clientHeight/y,e8=$1.has(i1),t2=S2.id===d;if(G8<(e8?58:62)&&!t2)continue;Y1.fromArray(S2.origin).project(U);let C8=Math.hypot(Y1.x,Y1.y);if(!t.intersectsBox(U2[i1])){p1.push([G8/(1+0.8*C8)*(1+0.6*Math.max(0,(Y1.x*F2.x+Y1.y*F2.y)/Math.max(C8,0.001))),i1]);continue}z1.push([t2?1/0:G8,i1,e8])}z1.sort((i1,S2)=>S2[0]-i1[0]),p1.sort((i1,S2)=>S2[0]-i1[0]);let{triangleBudget:E2,nearModels:n1,textureSize:_2}=h2(),v2=_2>=1024;l=[];let q2=0;if(J1)z1.length=p1.length=0;for(let[,i1]of z1){if(l.length&&(q2+C2(i1)>E2||l.length>=n1))continue;l.push(i1),q2+=C2(i1)}G1=[];let k2=0;for(let[,i1]of p1){if(G1.length>=n1/2||k2+C2(i1)>E2*0.5)break;G1.push(i1),k2+=C2(i1)}let s2=new Set(l);if($1=s2,v2&&u1&&!C&&Date.now()>=e)e=1/0,E3.then(()=>f0(V,O,"","low")).then((i1)=>{if(O1)return;U1(i1),C=!0,X()}).catch(()=>{e=Date.now()+30000});if(u1&&!S)S=!0,E3.then(()=>{if(O1)return;let i1=d5();if(i1.albedo!=="materials-preview")v(i1.albedo,"art/3d/"+i1.albedo+".webp",(S2)=>{b.palette.value=S2});if(i1.normal)v(i1.normal,"art/3d/"+i1.normal+".webp",(S2)=>{b.paletteNormal.value=S2,K1(b.paletteDetail)})});if(u1&&c&&!b.masonryReady.value&&!A)A=!0,E3.then(()=>d3("campus-masonry")).then((i1)=>{if(O1)return;b.masonry.value=i1,K1(b.masonryReady),X()}).catch(()=>{}).finally(()=>{A=!1});let N8=null,r2=1/0;if(q1<0.125)for(let i1 of l){if(!K[i1].parts)continue;Y1.fromArray(K[i1].origin).project(U);let S2=K[i1].id===d?0:Math.hypot(Y1.x,Y1.y)*(m1.showing(i1)?0.8:1);if(S2<0.9&&S2<r2)r2=S2,N8=i1}m1.update(N8);let L8=performance.now(),U8=new Set(G1);for(let i1 of l)Y2[i1]=L8;let d8=[...a1.keys()].filter((i1)=>!s2.has(i1)&&!L1.has(i1)).sort((i1,S2)=>U8.has(S2)-U8.has(i1)||Y2[S2]-Y2[i1]),z8=0,y2=E2*(K8.tier==="low"?0.6:1);for(let i1 of d8)if((z8+=C2(i1))>y2)N2(i1);J2.makeScale(0.7407407407407407,0.7407407407407407,1),Q2.setFromProjectionMatrix(J2.multiply(F1));for(let[i1,S2]of a1){let G8=s2.has(i1)||t.intersectsBox(U2[i1])?0:Q2.intersectsBox(U2[i1])?2:1;B1(i1,s2.has(i1),G8),S2.visible=(s2.has(i1)||B[i1]>0)&&!m1.showing(i1)}H2()},inspect(U){let T=K.findIndex((y)=>y.id===U);return{index:T,replaced:X1.has(T),mask:B[T],near:a1.has(T),nearVisible:a1.get(T)?.visible,parts:m1.showing(T),partMeshes:m1.meshes().length,desired:l.includes(T),ahead:G1.includes(T),pending:[...n]}},debugLevel(U){for(let[T,y]of a1)B[T]=U===null?$1.has(T)?255:0:U,y.visible=B[T]>0&&!m1.showing(T);L1.clear(),M.needsUpdate=!0,p(),X()},streaming(){let U=(T)=>[...T].map((y)=>K[y].id);return{atlas:C?"full":b.faceReady.value>0?"preview":"none",desired:U(l),ahead:U(G1),near:U(a1.keys()),pending:U(n),failed:U(A1),triangles:l.reduce((T,y)=>T+C2(y),0),inView:K.map((T,y)=>[T.id,f1.intersectsBox(U2[y]),t.intersectsBox(U2[y]),Math.round(H[y]*b1[1].clientHeight/b1[2]),C2(y),B[y],X1.has(y),T.file,T.bounds.map((d)=>Math.round(d))]).filter((T)=>T[2]).map((T)=>T.join("|"))}},level(U){let T=K.findIndex((y)=>y.id===U);if(T<0||X1.has(T)||L1.has(T)||m1.showing(T)||m1.requested()===T)return null;return B[T]===255&&a1.get(T)?.visible?"near":B[T]===0?"far":null},yieldTo(U){let T=K.findIndex((y)=>y.id===U);if(T<0||I2.has(T))return;I2.add(T),Z1()},replace(U,T,y=0){let d=K.findIndex((z1)=>z1.id===U);if(d<0)return!1;I2.delete(d);let q1=T&&y?P1.level(U):null;if(q1){if(X1.add(d),l=l.filter((z1)=>z1!==d),$1.delete(d),q1==="far")N2(d);if(q1==="near")W1(d,!0),L1.set(d,{from:255,to:0,start:performance.now(),duration:y,done:()=>{if(X1.has(d))N2(d),B[d]=255,M.needsUpdate=!0,p()}});else L1.set(d,{from:0,to:255,start:performance.now(),duration:y,done:()=>{if(X1.has(d))W1(d,!0),p()}});if(p(),!C1)C1=requestAnimationFrame(t1);return X(),Z1(),!0}if(T){if(X1.add(d),L1.delete(d),l=l.filter((z1)=>z1!==d),$1.delete(d),N2(d),B[d]=255,m1.showing(d)||m1.requested()===d)m1.update(null);W1(d,!0)}else X1.delete(d),L1.delete(d),B[d]=0,W1(d,!1);return M.needsUpdate=!0,p(),X(),Z1(),!0},clip(U,T,y){let d=K.findIndex((q1)=>q1.id===U);if(d<0)return!1;if(l1=l1.filter((q1)=>q1.owner!==d||!T.includes(q1.box)),y)for(let q1 of T)l1.push({owner:d,box:q1});if(l1.length>8)console.warn("Too many clip boxes",l1.length);return l1.slice(0,8).forEach((q1,z1)=>{b.clipLo.value[z1].fromArray(q1.box,0),b.clipHi.value[z1].fromArray(q1.box,3),b.clipOwner.value[z1]=q1.owner}),b.clipCount.value=Math.min(8,l1.length),N1(d),p(),X(),!0},pick(U){let T=U.intersectObjects([...a1.values()].filter((y)=>y.visible).concat(m1.meshes(),$2),!1);for(let y of T){let d=y.object.geometry.getAttribute("owner").getX(y.face.a);if((y.object===T1||$2.includes(y.object))&&B[d])continue;return{id:K[d].id,distance:y.distance}}}};return P1}function k6($,J,X,N,_){let Y=Math.ceil(2*N/1.5),V=J-N,Q=X-N,W=new Float32Array(Y*Y).fill(-1e4),G=new Float32Array(Y*Y).fill(-1e4),O=new Float32Array(Y*Y).fill(1e4),K=(B,M)=>[Math.floor((B-V)/1.5),Math.floor((M-Q)/1.5)],I=(B,M,q,L,j,D)=>{let[F,k]=K(B,M),[R,A]=K(q,L);for(let S=Math.max(0,k);S<=Math.min(Y-1,A);S++)for(let c=Math.max(0,F);c<=Math.min(Y-1,R);c++){if(D&&!D(V+(c+0.5)*1.5,Q+(S+0.5)*1.5))continue;let b=S*Y+c;if(j>W[b])W[b]=j}};for(let{position:B,owner:M,models:q}of $.meshes){let L=new Uint8Array(q.length);q.forEach((j,D)=>{if(_.has(j.id))L[D]=1});for(let j=0;j+8<B.length;j+=9){let D=B[j],F=B[j+2],k=B[j+3],R=B[j+5],A=B[j+6],S=B[j+8],c=Math.min(D,k,A),b=Math.max(D,k,A),r=Math.min(F,R,S),M1=Math.max(F,R,S);if(b<V||c>V+Y*1.5||M1<Q||r>Q+Y*1.5)continue;if(L[M[j/3]])continue;let o=(k-D)*(S-F)-(A-D)*(R-F);if(Math.abs(o)<0.0001)continue;let h=Math.max(B[j+1],B[j+4],B[j+7]);if(b-c<1.5&&M1-r<1.5){I(c,r,b,M1,h);continue}let v=Math.sign(o);I(c,r,b,M1,h,(C,e)=>v*((k-D)*(e-F)-(C-D)*(R-F))>=-0.6&&v*((A-k)*(e-R)-(C-k)*(S-R))>=-0.6&&v*((D-A)*(e-S)-(C-A)*(F-S))>=-0.6)}}for(let{id:B,bounds:M}of $.boxes||[]){if(_.has(B))continue;let q=(M[3]-M[0])*0.08,L=(M[5]-M[2])*0.08;I(M[0]+q,M[2]+L,M[3]-q,M[5]-L,M[4])}for(let[B,M,q,L,j]of $.trees||[]){if(Math.abs(B-J)>N+j||Math.abs(M-X)>N+j)continue;let[D,F]=K(B-j,M-j),[k,R]=K(B+j,M+j);for(let A=Math.max(0,F);A<=Math.min(Y-1,R);A++)for(let S=Math.max(0,D);S<=Math.min(Y-1,k);S++){let c=V+(S+0.5)*1.5-B,b=Q+(A+0.5)*1.5-M;if(c*c+b*b>j*j)continue;let r=A*Y+S;G[r]=Math.max(G[r],q),O[r]=Math.min(O[r],L)}}return{n:Y,x0:V,z0:Q,solid:W,crown:G,crownLow:O}}function S3($,J,X,N,_=!0,Y=null){let V=Math.PI/180,Q=Math.cos(N*V),W=[Math.sin(X*V)*Q,Math.sin(N*V),Math.cos(X*V)*Q],[G,O,K,I,B,M]=J,q=Math.max(1,B-O),L=[],j=(o,h,v,C,e,K1)=>{let U1=o*W[0]+h*W[2];if(U1<0.12)return;for(let I1=0;I1<5;I1++)for(let[H1,R1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let u=(I1+0.5)/5,V1=Math.min(1.5,q*0.3);L.push([v+(e-v)*u+o*0.6,O+V1+(q-V1)*H1*0.9,C+(K1-C)*u+h*0.6,U1*R1])}};j(0,1,G,M,I,M),j(0,-1,G,K,I,K),j(1,0,I,K,I,M),j(-1,0,G,K,G,M);for(let o=0;o<3;o++)for(let h=0;h<3;h++)L.push([G+(I-G)*(o+0.5)/3,B+0.3,K+(M-K)*(h+0.5)/3,0.35]);if(Y)for(let o of[-3,0,3])for(let h of[1.2,3.5,Math.min(q,8)]){let v=Y[0]+W[2]*o+W[0]*0.8,C=Y[1]-W[0]*o+W[2]*0.8;L.push([v,O+h,C,3])}let{n:D,x0:F,z0:k,solid:R,crown:A,crownLow:S}=$,c=-1e4;for(let o=0;o<R.length;o++){if(R[o]>c)c=R[o];if(A[o]>c)c=A[o]}let b=1.0499999999999998/Math.max(0.2,Math.hypot(W[0],W[2])),r=0,M1=0;for(let[o,h,v,C]of L){let e=0;for(let K1=b;;K1+=b){let U1=o+W[0]*K1,I1=h+W[1]*K1,H1=v+W[2]*K1;if(I1>c)break;let R1=Math.floor((U1-F)/1.5),u=Math.floor((H1-k)/1.5);if(R1<0||u<0||R1>=D||u>=D)break;let V1=u*D+R1;if(I1<R[V1]+2){e=1;break}if(_&&I1<A[V1]&&I1>S[V1]){if(e+=0.3,e>=1){e=1;break}}}r+=e*C,M1+=C}return M1?r/M1:0}var e3=35,$0=20,u0=14,h0=24;function w6($,J,X,N,{turn:_=!0,maxPitch:Y=e3,turnLimit:V=45,trees:Q=!0,entrance:W=null}={}){let G=_?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((I)=>Math.abs(I)<=V):[0],O=[N];for(let I=Math.ceil((N+1)/5)*5;I<=Y;I+=5)O.push(I);let K={azimuth:X,pitch:N,hidden:S3($,J,X,N,Q,W),cost:0};if(K.cost=K.hidden,K.hidden<0.08)return K;for(let I of G)for(let B of O){if(!I&&B===N)continue;let M=S3($,J,X+I,B,Q,W),q=M+0.0045*Math.abs(I)+0.006*(B-N);if(q<K.cost)K={azimuth:X+I,pitch:B,hidden:M,cost:q}}return K}function v6($,J,X,{entrance:N=null,aspect:_=1,free:Y=1,shift:V=0,low:Q=0.22,extent:W=0,least:G=22,wall:O=0,roof:K=1,over:I=K}={}){let B=J*Math.PI/180,M=X*Math.PI/180,q=Math.sin(B),L=Math.cos(B),j=Math.cos(B),D=-Math.sin(B),F=($[0]+$[3])/2,k=($[2]+$[5])/2,R=($[3]-$[0])/2,A=($[5]-$[2])/2,S=F,c=k;if(N)[S,c]=N;else if(Math.max(R,A)>10.5){let w1=0.92*Math.min(Math.abs(q)>0.001?R/Math.abs(q):1e9,Math.abs(L)>0.001?A/Math.abs(L):1e9);S=F+q*w1,c=k+L*w1}let b=0,r=0,M1=0;for(let w1 of[$[0],$[3]])for(let h1 of[$[2],$[5]])for(let V2 of[$[1],$[4]]){let K2=w1-S,p=h1-c,g=K2*j+p*D;b=Math.min(b,g),r=Math.max(r,g),M1=Math.max(M1,-(K2*q+p*L)*Math.sin(M)+(V2-$[1])*Math.cos(M))}let h=1.08*Math.min(r-b,N?90:1e9)/Math.max(_,0.8),v=M1/((0.47+Q)*Y),C=W||Math.max(G,h,Math.min(v,1.5*Math.max(h,40)*Math.max(1,0.75/Y))),e=(O||$[4]-$[1])*Math.cos(M),K1=Math.max(0,M1-e),U1=V-Q*Y,I1=(w1)=>Math.max(0,(0.5-U1)*w1-e)/w1,R1=[((w1)=>Math.min(K1/w1,I1(w1)))(C),I1(C)];if(R1[0]>I){if(C=Math.max(G,Math.min(C,e/Math.max(0.05,0.5-U1-K))),I1(C)>K)U1=Math.min(V+0.08,0.5-K-e/C)}let u=C*_,V1=Math.max(-u/6,Math.min(u/6,(b+r)/2)),_1=-U1*C/Math.max(0.2,Math.sin(M));return{target:[S-q*_1+j*V1,$[1],c-L*_1+D*V1],extent:C,entrance:[S,c],width:r-b,roof:[...R1,I1(C)]}}import*as n2 from"three";function x6([$,J,X,N,_,Y],V){let Q=-N,W=X,G=V($,J),O=_/2,K=Math.max(2,Math.round(_/3.6)),I=[];for(let B=0;B<=K;B++){let M=-O+0.15+(_-0.3)*B/K;for(let q of[-1,1]){let L=q*(Y/2-0.25),j=$+X*M+Q*L,D=J+N*M+W*L;I.push([j,Math.min(G,V(j,D)-0.03),D,M,L])}}return I}var g6={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},j3=48,V3=0.9,J0=1.12,Y4=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],f6=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],Q4=[0.25,0.2,0.06,0.24,0.28,0.1],p0={...x1,bikeExtras:{value:1},bikeScale:{value:0.05}},V4=`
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
}`,B4=`
${Z8}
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
}`;function H4(){let $=[],J=[],X=[],N=[];function _(B,M,q,L,j,D,F){let k=[B,M,q,L];for(let R of[0,1,2,0,2,3])$.push(...k[R]),J.push(...j),N.push(D),X.push(...F?F[R]:[0,0])}_([-V3,0,0],[V3,0,0],[V3,J0,0],[-V3,J0,0],[0,0,1],0,[[-V3,0],[V3,0],[V3,J0],[-V3,J0]]);let Y=0.31,V=1.01;_([Y-0.02,V,-0.28],[Y+0.02,V,-0.28],[Y+0.02,V,0.28],[Y-0.02,V,0.28],[0,1,0],1),_([Y+0.02,V-0.025,-0.28],[Y+0.02,V-0.025,0.28],[Y+0.02,V+0.005,0.28],[Y+0.02,V+0.005,-0.28],[1,0,0],1),_([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let Q=0.47,W=0.79,G=0.8,O=0.99,K=0.17;_([Q,G,-K],[W,G,-K],[W,O,-K],[Q,O,-K],[0,0,-1],3),_([W,G,K],[Q,G,K],[Q,O,K],[W,O,K],[0,0,1],3),_([W,G,-K],[W,G,K],[W,O,K],[W,O,-K],[1,0,0],3),_([Q,G,K],[Q,G,-K],[Q,O,-K],[Q,O,K],[-1,0,0],3),_([Q,G,-K],[Q,G,K],[W,G,K],[W,G,-K],[0,1,0],3);let I=new n2.InstancedBufferGeometry;return I.setAttribute("position",new n2.Float32BufferAttribute($,3)),I.setAttribute("normal",new n2.Float32BufferAttribute(J,3)),I.setAttribute("uv",new n2.Float32BufferAttribute(X,2)),I.setAttribute("part",new n2.Float32BufferAttribute(N,1)),I}function N4($,J){let X=[],N=[],_=[],Y=[0.3,0.72,0.74],V=[0.17,0.55,0.47];for(let[W,G,O,K,I,B]of $){let M=-K,q=O,L=J(W,G),F=(o,h,v)=>[W+O*o+M*h,L+v,G+K*o+q*h],k=(o)=>2.3+0.55*Math.cos(Math.PI*o/B),R=(o,h,v,C)=>{let e=[h[0]-o[0],h[1]-o[1],h[2]-o[2]],K1=[v[0]-o[0],v[1]-o[1],v[2]-o[2]],U1=[e[1]*K1[2]-e[2]*K1[1],e[2]*K1[0]-e[0]*K1[2],e[0]*K1[1]-e[1]*K1[0]],I1=Math.hypot(...U1)||1;if(U1[1]<0)U1.forEach((H1,R1)=>U1[R1]=-U1[R1]);for(let H1 of[o,h,v])X.push(...H1),N.push(...C),_.push(U1[0]/I1,U1[1]/I1,U1[2]/I1)},A=(o,h,v,C,e)=>{R(o,h,v,e),R(o,v,C,e)},S=I/2,c=6,b=[...Array(7)].map((o,h)=>-B/2+B*h/6);for(let o=0;o<6;o++){let[h,v]=[b[o],b[o+1]];A(F(-S,h,k(h)),F(S,h,k(h)),F(S,v,k(v)),F(-S,v,k(v)),Y)}let r=Math.max(2,Math.round(I/3.6)),M1=x6([W,G,O,K,I,B],J);for(let o=0;o<=r;o++){let h=-S+0.15+(I-0.3)*o/r;for(let v of[0,1]){let[,C,,,e]=M1[2*o+v],K1=C-L;A(F(h-0.045,e,K1),F(h+0.045,e,K1),F(h+0.045,e,k(e)),F(h-0.045,e,k(e)),V),A(F(h,e-0.045,K1),F(h,e+0.045,K1),F(h,e+0.045,k(e)),F(h,e-0.045,k(e)),V)}for(let v=0;v<6;v++){let[C,e]=[b[v],b[v+1]];A(F(h-0.04,C,k(C)-0.12),F(h+0.04,C,k(C)-0.12),F(h+0.04,e,k(e)-0.12),F(h-0.04,e,k(e)-0.12),V)}}for(let o of[-1,1]){let h=o*(B/2-0.25);A(F(-S,h,k(h)-0.2),F(S,h,k(h)-0.2),F(S,h,k(h)-0.02),F(-S,h,k(h)-0.02),V)}}let Q=new n2.BufferGeometry;return Q.setAttribute("position",new n2.Float32BufferAttribute(X,3)),Q.setAttribute("color",new n2.Float32BufferAttribute(N,3)),Q.setAttribute("normal",new n2.Float32BufferAttribute(_,3)),Q.computeBoundingSphere(),Q}var W4=()=>new n2.ShaderMaterial({uniforms:x1,vertexColors:!0,side:n2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${Z8}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function Z0($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function b6($,J,X,N){let _=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",Y=new n2.Group;Y.name="street-life",$.add(Y);let V=null,Q=!1,W=null,G=null,O=null,K=null,I=!1,B=null,M="",q=()=>_?null:g6[K8.tier];function L(){if(Q||V||!q())return;Q=!0,fetch("art/environment/street-life.json").then((R)=>{if(!R.ok)throw Error("street-life");return R.json()}).then((R)=>{if(V=R,j(),B)k(...B)}).catch((R)=>{Q=!1,console.warn("Street life",R)})}function j(){let R=[],A=[],S=[],c=[],b=[];for(let[v,C,e,K1,U1,I1,H1,R1,u]of V.rows){let V1=Q4[I1]??0.25;for(let _1=0;_1<U1;_1++){let w1=Z0(R1*31.7+_1*7.13+v*0.01);if(w1>H1)continue;let h1=Z0(w1*91.3+_1),V2=Z0(h1*57.1+R1),K2=v+e*_1*V.pitch+(V2-0.5)*0.08,p=C+K1*_1*V.pitch,g=u+(h1-0.5)*0.32+(V2<0.08?Math.PI:0),m=(h1-0.5)*0.24,S1=K2+Math.cos(u)*m,D1=p+Math.sin(u)*m;R.push(S1),A.push(D1),S.push(X(S1,D1)),c.push(g);let s1=Z0(R1*3.1+Math.floor(_1/6)*17.7),B2=s1<V1,r1=B2?Y4[Math.floor(s1/V1*3)%3]:f6[Math.floor(h1*f6.length*0.999)];b.push(Math.round(r1[0]*255),Math.round(r1[1]*255),Math.round(r1[2]*255),B2||h1>0.62?255:0)}}W={px:Float32Array.from(R),pz:Float32Array.from(A),py:Float32Array.from(S),yaw:Float32Array.from(c),colour:Uint8Array.from(b),count:R.length},G=new Map;for(let v=0;v<W.count;v++){let C=Math.floor(W.px[v]/j3)+","+Math.floor(W.pz[v]/j3);if(!G.has(C))G.set(C,[]);G.get(C).push(v)}let r=H4(),M1=g6.high.count,o=new n2.InstancedBufferAttribute(new Float32Array(M1*4),4),h=new n2.InstancedBufferAttribute(new Uint8Array(M1*4),4,!0);if(o.setUsage(n2.DynamicDrawUsage),h.setUsage(n2.DynamicDrawUsage),r.setAttribute("iPose",o),r.setAttribute("iColor",h),r.instanceCount=0,O=new n2.Mesh(r,new n2.ShaderMaterial({uniforms:p0,vertexShader:V4,fragmentShader:B4,side:n2.DoubleSide})),O.frustumCulled=!1,O.visible=!1,Y.add(O),V.sheds.length)K=new n2.Mesh(N4(V.sheds,X),W4()),K.layers.enable(2),Y.add(K);F()}function D(R){if(!V||I===R)return;I=R;for(let A of V.hide)for(let S of J)if(S.architecture?.replace(A,R))break}function F(){let R=q();if(K)K.visible=!!R;if(D(!!R),!R&&O)O.visible=!1;M="",N()}function k(R,A){B=[R.clone(),A];let S=q();if(!S){if(O?.visible)O.visible=!1,N();return}if(!V){L();return}let c=A/Math.max(320,innerHeight);if(p0.bikeScale.value=c,A>S.span||c>0.12){if(O.visible)O.visible=!1,N();return}p0.bikeExtras.value=S.extras&&A<260?1:0;let b=A*1.35+20,r=b*0.2,M1=[Math.round(R.x/r),Math.round(R.z/r),Math.round(Math.log2(A)*4),S.count].join("/");if(M1===M){if(!O.visible)O.visible=!0,N();return}M=M1;let o=[],h=Math.floor((R.x-b)/j3),v=Math.floor((R.x+b)/j3),C=Math.floor((R.z-b)/j3),e=Math.floor((R.z+b)/j3);for(let R1=h;R1<=v;R1++)for(let u=C;u<=e;u++){let V1=G.get(R1+","+u);if(!V1)continue;for(let _1 of V1){let w1=Math.hypot(W.px[_1]-R.x,W.pz[_1]-R.z);if(w1<b)o.push(w1,_1)}}let K1=[];for(let R1=0;R1<o.length;R1+=2)K1.push(R1);if(K1.length>S.count)K1=K1.sort((R1,u)=>o[R1]-o[u]).slice(0,S.count);let U1=O.geometry,I1=U1.attributes.iPose,H1=U1.attributes.iColor;K1.forEach((R1,u)=>{let V1=o[R1+1];I1.array.set([W.px[V1],W.py[V1],W.pz[V1],W.yaw[V1]],u*4),H1.array.set(W.colour.subarray(V1*4,V1*4+4),u*4)}),U1.instanceCount=K1.length,I1.clearUpdateRanges(),H1.clearUpdateRanges(),I1.addUpdateRange(0,K1.length*4),H1.addUpdateRange(0,K1.length*4),I1.needsUpdate=H1.needsUpdate=!0,O.visible=K1.length>0,N()}return W8(()=>{if(V)F();else L();if(B)k(...B)}),L(),{group:Y,update:k,stats:()=>({loaded:!!V,bikes:W?.count||0,shown:O?.visible?O.geometry.instanceCount:0,sheds:V?.sheds.length||0})}}async function r$($,J,X,N){let _=()=>$.isConnected,Y=(Z)=>$.querySelector("#"+Z),V=Y("orbit-status"),Q=Y("view"),W=Y("view")?.querySelector(".sky-wash"),G=Y("orbit-canvas"),O=Y("place"),K=O2.MathUtils.clamp,I=O2.MathUtils.degToRad,B=O2.MathUtils.radToDeg,M={clientWidth:0,clientHeight:0};function q(){M.clientWidth=Q.clientWidth,M.clientHeight=Q.clientHeight}q();let L=new URLSearchParams(location.search).get("pixel")==="1",j=window.CAMPUS,D=new Map([...window.PKU_BUILDINGS,...j.landscapes,...j.places].map((Z)=>[Z.id,Z])),F=new O2.Raycaster,k=new O2.Vector2,R;function A(Z){X?.(!1,Z)}let S=(Z)=>R8(Z,{tries:2,onRetry:(z,i)=>console.warn("Retrying map data",i,z?.message||z)}),c=l2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:_8}),b=[b0("art/3d/",c),S(()=>F0()),l2("data/heritage-trees.json",{fetcher:_8}),l2("data/map-names.json",{fetcher:_8}),S(()=>F0("art/tsinghua/")),b0("art/tsinghua/",v3("catalog")),v3("places"),l2("art/environment/scene.json?v=20261203s",{fetcher:_8}),l2("art/environment/water-tiles.json",{fetcher:_8}),S(()=>t5())],r=0,[M1,o,h,v,C,e,K1,U1,I1,H1]=await Promise.all(b.map((Z)=>Z.then((z)=>{return N?.(30+Math.round(36*++r/b.length),"正在载入地形与道路"),z})));Promise.all([M1.geometry,e.geometry]).then(q5);let R1=M1.catalog,u=e.catalog,V1=(Z,z)=>Z>=o.info.bounds[0]&&z>=o.info.bounds[1]&&Z<=o.info.bounds[2]&&z<=o.info.bounds[3],_1={...o,info:{...o.info,labels:[...o.info.labels,...C.info.labels]},height:(Z,z)=>V1(Z,z)?o.height(Z,z):C.height(Z,z),set:(Z,z)=>{o.set(Z,z),C.set(Z,z)}},w1=new Set(u.models.filter((Z)=>Z.outside).map((Z)=>Z.id));for(let Z of K1)if(!D.has(Z.id)&&!w1.has(Z.id))D.set(Z.id,{...Z,campus:"thu"});for(let Z of v){let z=D.get(Z.id);D.set(Z.id,{...z,...Z,name:Z.guide?Z.name:z?.name||Z.name,aliases:[...new Set([...Z.aliases||[],Z.name,z?.name].filter(Boolean))]})}d6(D),D.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let h1={...c6,...m6(R1)};R1.models=R1.models.filter((Z)=>!h1[Z.id]);for(let Z of Object.keys(h1))D.delete(Z);for(let[Z,z]of[[R1,o],[u,C]])for(let i of Z.models){let j1=$5(i,z);i.origin[1]+=j1,i.bounds[1]+=j1,i.bounds[4]+=j1}try{R=await R8(()=>new O2.WebGLRenderer({canvas:G,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Z){throw Object.assign(Error("WebGL initialization failed",{cause:Z}),{code:"graphics"})}h6(R.getContext());let V2=L&&new URLSearchParams(location.search).get("bake")==="1";if(V2)for(let Z of P3)Object.assign(h2(Z),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(V2)K0("high","override");R.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let K2=new O2.WebGLRenderTarget(1,1);R5((Z)=>{let z=R.getRenderTarget();R.setRenderTarget(K2);try{return R.compileAsync(Z,g,p)}finally{R.setRenderTarget(z)}});let p=new O2.Scene;p.background=new O2.Color(15197654);let g=new O2.OrthographicCamera(-100,100,100,-100,0.1,1e4),m=new q0(g,G);function S1(Z){m.mouseButtons.LEFT=Z?O2.MOUSE.ROTATE:O2.MOUSE.PAN,m.mouseButtons.RIGHT=O2.MOUSE.ROTATE,Y("pan-mode").setAttribute("aria-pressed",String(!Z)),Y("rotate-mode").setAttribute("aria-pressed",String(Z));let z=L?"拖动平移":Z?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",i=L?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";Q.setAttribute("aria-label",(L?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?i:z+"。滚轮缩放。")),$.querySelector(".hint").textContent=z+"　/　滚轮缩放　/　点击建筑定位"}Y("pan-mode").onclick=()=>S1(!1),Y("rotate-mode").onclick=()=>S1(!0),S1(!1),m.minPolarAngle=I(25),m.maxPolarAngle=I(70),m.screenSpacePanning=!1,m.enableDamping=!1,m.rotateSpeed=0.65,m.zoomSpeed=1.05,m.zoomToCursor=!0;let D1=new Map([...R1.models,...u.models].map((Z)=>[Z.id,Z]));for(let Z of D.values()){let z=Z.members?.map((i)=>D1.get(i)).filter(Boolean);if(z?.length)Z.bounds=[0,1,2].map((i)=>Math.min(...z.map((j1)=>j1.bounds[i]))).concat([3,4,5].map((i)=>Math.max(...z.map((j1)=>j1.bounds[i]))))}for(let Z of R1.models)if(!D.has(Z.id))D.set(Z.id,{id:Z.id,name:"未命名建筑 "+Z.id.split("/").pop(),district:"未命名建筑"});let s1=new Intl.Collator("zh-CN",{numeric:!0}),B2=new Set(j.places.map((Z)=>Z.id)),r1=new Map;for(let Z of[...D.values()].sort((z,i)=>s1.compare(z.name,i.name))){let z=B2.has(Z.id)?"校园地标":Z.district||"建筑";if(!r1.has(z)){let i=document.createElement("optgroup");i.label=z,r1.set(z,i)}r1.get(z).append(new Option(Z.name,Z.id))}if(r1.has("校园地标"))O.append(r1.get("校园地标"));for(let[Z,z]of r1)if(Z!=="校园地标")O.append(z);let X2=!1,$2=null,a1=0,W2=0,Y1,F1,t="",f1=!1,Q2,J2,M2,F2,U2,H,P=Y("place-card"),a=(Z,z)=>[39.992-z/111034.48,116.304+Z/85403.82];function J1(Z){let z=D.get(Z),i=D1.get(Z);if(i)return[i.origin[0],i.origin[2]];if(z?.bounds)return[(z.bounds[0]+z.bounds[3])/2,(z.bounds[2]+z.bounds[5])/2];if(z?.point)return z.point;let j1=v1.anchor(z);return[j1.x,j1.z]}function n(Z){let z=D.get(Z);if(!z){P.hidden=!0;return}let i=z.campus==="thu"||(z.district||"").startsWith("清华")?"清华大学":"北京大学",j1=B2.has(z.id)?"校园地标":z.district||"建筑";Y("place-kicker").textContent=j1.includes("清华")||j1.includes("北大")||j1==="校园地标"?j1+" · "+i:i+" · "+j1,Y("place-name").textContent=z.name;let g1=o6(z.name,z.aliases),c1=z.heightNote?"高度 "+z.heightNote:g1.length?"又称 "+g1.join(" · "):"",y1=Y("place-note");y1.textContent=c1,y1.hidden=!c1;let[u2,p2]=a(...J1(Z));P.dataset.coords=u2.toFixed(5)+", "+p2.toFixed(5);let j2=Y("place-copy");j2.lastChild.textContent="复制坐标",j2.title=P.dataset.coords,P.hidden=!1}function l(Z){if(Z===t&&P.hidden===!Z)return;if(t=Z,O.value=Z,n(Z),Z)A1(Z)}function G1(){try{let Z=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(Z)?Z.filter((z)=>typeof z==="string"):[]}catch{return[]}}function A1(Z){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([Z,...G1().filter((z)=>z!==Z)].slice(0,5)))}catch{}}Y("place-close").onclick=()=>{l(""),e1(),B1(),clearTimeout(F1),F1=setTimeout(w2,100)},Y("place-locate").onclick=()=>{if(t)Z1(t)},Y("place-sun").onclick=()=>{let Z=Y("env-button");if(Z.getAttribute("aria-expanded")!=="true")Z.click()},Y("place-copy").onclick=async()=>{let Z=Y("place-copy"),z=Z.lastChild;try{await navigator.clipboard.writeText(P.dataset.coords),z.textContent="已复制"}catch{z.textContent=P.dataset.coords}clearTimeout(Z._reset),Z._reset=setTimeout(()=>{z.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(P.hidden?0:P.offsetHeight)+"px")}).observe(P);let O1=new O2.Group;p.add(O1);let u1=N5(R),Y2=W5(R.getContext()),X1=g0(p,[...o.info.trees,...C.info.trees,...U1.extraTrees||[],...U1.streetTrees||[],...U1.avenueTrees||[]],B1,_1.height,U1.forms,()=>l1.invalidate(),K8.tier==="low"?new Set(U1.streetTrees||[]):new Set,U1.hedges||[]),l1=h5(p,R,X1,U1,_1.height,B1,()=>{clearTimeout(F1),F1=setTimeout(w2,180)},Y,_),I2={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Z)=>F2?.top(Z)},v1=$6(D,D1,B2,_1,Z1,Y("pins"),G,[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")]),T1=()=>200/g.zoom,P2=Q5(R,I1,B1),E=p6({onLost(){if(delete G.dataset.ready,cancelAnimationFrame(a1),a1=0,P2.stop(),K8.source!=="override"){let Z=P3.indexOf(K8.tier);if(Z>0)K0(P3[Z-1],"recovery")}A("context")},onRestored(){delete G.dataset.ready,u1.invalidate(),l1.invalidate(),B1()},onGiveUp:()=>A("graphics")});if(V2)window.__bake={look:(Z,z,i)=>R2(new O2.Vector3(Z,0,z),45,30,i),ready:()=>f1&&Boolean(G.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:R,scene:p,camera:g,controls:m,env:l1,frames:u1,drawScene:(Z)=>w(Z),render:()=>L2(),motion:(Z)=>{m1=Z}};for(let Z of["input","change"])$.addEventListener(Z,()=>u1.invalidate(),!0);function w(Z){let z=T1(),i=z>900,{farDetail:j1}=h2(),g1=i&&(j1===0||z>1500&&j1<2),c1=!g1?1:j1===0&&z>1500?4:2;o.merge(i,c1),C.merge(i,c1),X1.coarse(g1),M2?.setWide(i),H?.setWide(i),Q2?.setWide(i),J2?.setWide(i),l1.focus(m.target,g);let y1=z>=350;if(y1)Q2?.shadowPass(!0),J2?.shadowPass(!0);try{l1.renderShadow(u1.damageDraw)}finally{if(y1)Q2?.shadowPass(!1),J2?.shadowPass(!1)}R.render(p,Z)}function x(){if(f1&&X2&&_()&&!a1)W2=performance.now(),a1=requestAnimationFrame(L2)}let f=0,s=null,W1=null,E1=0,N1=0,$1=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],C1=new Uint8Array(4096),b1=new Map,L1=0;function d1(){let Z=R.getContext();if(!Z||R.getRenderTarget()||s||typeof Z.fenceSync!=="function"||Z.isContextLost())return;if(H3()){if(!L1)L1=setTimeout(function c1(){if(L1=H3()?setTimeout(c1,1000):0,!L1)x()},1000);return}if(W1!==Z)W1=Z,b1.clear();let z=G.getBoundingClientRect(),i=R.getPixelRatio(),j1=[];try{for(let c1 of $1){let y1=c1.getBoundingClientRect();if(!y1.width||y1.bottom<z.top||y1.top>z.bottom||y1.right<z.left||y1.left>z.right)continue;let u2=Math.min(32,Math.max(1,Math.round(y1.width*i))),p2=Math.min(32,Math.max(1,Math.round(y1.height*i))),j2=Math.round((y1.left-z.left+y1.width/2)*i-u2/2),x2=Math.round((z.bottom-y1.bottom+y1.height/2)*i-p2/2),A2=b1.get(c1);if(!A2)A2=Z.createBuffer(),b1.set(c1,A2),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,A2),Z.bufferData(Z.PIXEL_PACK_BUFFER,C1.byteLength,Z.STREAM_READ);else Z.bindBuffer(Z.PIXEL_PACK_BUFFER,A2);Z.readPixels(Math.max(0,j2),Math.max(0,x2),u2,p2,Z.RGBA,Z.UNSIGNED_BYTE,0),j1.push({surface:c1,buffer:A2,w:u2,h:p2})}}catch{return}finally{Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null)}if(!j1.length)return;let g1=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);Z.flush(),s={gl:Z,sync:g1,jobs:j1,at:performance.now()},setTimeout(t1,40)}function t1(){let{gl:Z,sync:z,jobs:i,at:j1}=s,g1=performance.now();if(Z.isContextLost()||Z!==R.getContext()){s=null;return}if(Z.getSyncParameter(z,Z.SYNC_STATUS)!==Z.SIGNALED){if(g1-j1>N0)E1=g1+8000,M0(8000);setTimeout(t1,100);return}if((g1<E1||H3())&&g1-N1<500){setTimeout(t1,250);return}Z.deleteSync(z),s=null;let c1=performance.now();try{for(let{surface:y1,buffer:u2,w:p2,h:j2}of i){Z.bindBuffer(Z.PIXEL_PACK_BUFFER,u2),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,C1,0,p2*j2*4);let x2=0,A2=0,D8=0;for(let k8=0;k8<p2*j2*4;k8+=16){let V8=(C1[k8]*0.299+C1[k8+1]*0.587+C1[k8+2]*0.114)/255;x2+=V8,A2+=V8*V8,D8++}let J8=x2/D8,Q8=Math.sqrt(Math.max(0,A2/D8-J8*J8)),q8=J8<0.64&&(J8>0.1||Q8>0.06);if(window.__orbit)(window.__orbit.chrome??={})[y1.className.split(" ")[0]]={mean:+J8.toFixed(3),sd:+Q8.toFixed(3),dense:q8};if(y1.dataset.backdrop==="dense"!==q8)if(q8)y1.dataset.backdrop="dense";else delete y1.dataset.backdrop}}catch{}finally{Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null)}if(performance.now()-c1>50)E1=performance.now()+8000,M0(8000)}function B1(){u1.invalidate(),x()}B1.damage=(Z)=>{u1.damage(Z),x()};function L2(){if(a1&&!V2&&_()&&Y2.full()){let j2=performance.now()-W2;if(j2>N0)W0(j2);a1=requestAnimationFrame(L2);return}if(a1)W0(performance.now()-W2);if(a1=0,!_())return;if(!E.canDraw(R.getContext()))return;let Z=o.thematic,z=h2(),i=f1&&!V2&&K8.tier!=="low"&&Z.envPhysical.value&&Z.water.value&&Z.envIce.value<0.5&&T1()<850&&P2.eligible(g)?1-O2.MathUtils.smoothstep(T1(),600,850):0,j1=u1.capture(g,(j2)=>{_1.set("waterMask",!0),x1.envHeightMask.value=1;try{w(j2)}finally{_1.set("waterMask",!1),x1.envHeightMask.value=0}},1,z.msaa,i>0?P2.reach(g):0,!V2&&K8.tier!=="low"),g1=performance.now();if(N1=g1,clearTimeout(C2),u1.scissored&&!V2)C2=setTimeout(()=>{if(!m1&&!a1&&_()&&u1.fill())x()},400);if(P2.present(g,j1,i),j1.drawn)Y2.push();if(I2.center=m.target,v1.render(g,Q,T1(),t,I2),!m1&&g1-f>280)f=g1,d1();if(!G.dataset.ready)G.dataset.ready="true",V.textContent="",X?.(!0),T5();if(I2.coordinates){let{x:j2,z:x2}=m.target,[A2,D8,J8,Q8]=C.info.bounds,q8=j2>=A2&&j2<=J8&&x2>=D8&&x2<=Q8;Y("ground-readout").textContent=(116.304+j2/85403.82).toFixed(5)+"° E　"+(39.992-x2/111034.48).toFixed(5)+"° N"+(q8?"　地形约 "+(_1.height(j2,x2)+_1.info.datum).toFixed(1)+" m":"")}let c1=B(m.getAzimuthalAngle()),y1=90-B(m.getPolarAngle()),u2=B(Math.atan2(Math.sin(I(c1)),Math.sin(I(y1))*Math.cos(I(c1))));Y("north").style.transform="rotate("+u2+"deg)";{let j2=Y("angle"),x2=Math.round(y1)+"°";if(j2.value!==x2)j2.value=x2,j2.setAttribute("aria-label","俯角 "+x2),j2.title="俯角 "+x2+"（视线与地面的夹角）"}let p2=L?"":(0.12+0.88*O2.MathUtils.smoothstep(T1(),220,1500)).toFixed(2);if(W&&W.style.opacity!==p2)W.style.opacity=p2;G.dataset.azimuth=c1.toFixed(2),G.dataset.pitch=y1.toFixed(2),G.dataset.span=T1().toFixed(2)}let m1=!1,N2,z2=0,C2=0;function H2(){if(!f1||!X2||!_()||Y1)return;Y1=setTimeout(()=>{if(Y1=0,!_())return;g.updateMatrixWorld();let Z=T1()/Math.max(1,M.clientHeight),z=(M.clientWidth+M.clientHeight)*Z;for(let i of[o,C])i.detail(Z,m.target,z);M2?.detail(Z),Q2?.update(g,M,T1(),t),J2?.update(g,M,T1(),t),F2?.update(g,M,T1()),X1.update(m.target,T1(),{azimuth:m.getAzimuthalAngle(),pitch:Math.PI/2-m.getPolarAngle(),aspect:g.right/g.top}),U2?.update(m.target,T1())},m1?150:85)}function w2(){if(!_())return;let Z=new URLSearchParams;if(l1.write(Z),t)Z.set("place",t);if(K8.source==="override")Z.set("quality",K8.tier);Z.set("at",[m.target.x,m.target.y,m.target.z].map((i)=>i.toFixed(1)).join(",")),Z.set("orbit",[B(m.getAzimuthalAngle()),90-B(m.getPolarAngle()),T1()].map((i)=>i.toFixed(1)).join(",")),history.replaceState(null,"","#"+Z),J?.();let z=Y("pixel-link");if(z.setAttribute("data-camera-link",""),z.href="index.html?pixel=1#"+Z,Y("atlas-link").href="pixel.html#"+Z,L)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Z}function e1(){if($2)$2=null,X1.cut(null)}function o2(){if($2&&(t!==$2.id||T1()>320||Math.hypot(m.target.x-$2.tx,m.target.z-$2.tz)>45))e1();H5(g,m,C.info.bounds),x(),H2(),clearTimeout(F1),F1=setTimeout(w2,220)}m.addEventListener("change",o2);function R2(Z,z,i,j1,g1=20){m.maxPolarAngle=I(90-g1);let c1=I(L?45:z),y1=I(L?30:K(i,g1,65)),u2=3600;m.target.copy(Z),g.position.set(Z.x+u2*Math.sin(c1)*Math.cos(y1),Z.y+u2*Math.sin(y1),Z.z+u2*Math.cos(c1)*Math.cos(y1)),g.zoom=K(200/j1,m.minZoom,m.maxZoom),g.updateProjectionMatrix(),m.update(),o2()}let X8=new O2.Vector2;function M8(){if(!_())return;let{clientWidth:Z,clientHeight:z}=M,i=Z/z;g.left=-100*i,g.right=100*i,g.top=100,g.bottom=-100,m.minZoom=200/Math.max(5700,6000/i),m.maxZoom=50;let j1=h2(),g1=L?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,j1.maxDpr,Math.sqrt(j1.pixelBudget/(Z*z)));G.style.imageRendering=L?"pixelated":"auto";let c1=R.getSize(X8);if(R.getPixelRatio()!==g1||c1.x!==Z||c1.y!==z)R.setPixelRatio(g1),R.setSize(Z,z,!1);u1.invalidate(),g.updateProjectionMatrix(),o2()}m.addEventListener("start",()=>{if(clearTimeout(N2),m1)return;m1=!0,$.classList.add("manipulating"),F2?.motion(!0),l1.motion(!0)}),m.addEventListener("end",()=>{clearTimeout(N2),N2=setTimeout(()=>{if(m1=!1,$.classList.remove("manipulating"),F2?.motion(!1),l1.motion(!1),!_())return;H2(),x()},360)});let b2=null,d2=null,g2=null,u8=()=>{return b2??=[...o.info.trees,...C.info.trees,...U1.extraTrees||[],...U1.streetTrees||[],...U1.avenueTrees||[]].map(([,Z,z,i])=>{let j1=_1.height(Z,z);return[Z,z,j1+8.3*i,j1+2.6*i,3.4*i]}),d2??=Z3.flatMap((Z)=>Z.replaces.map((z)=>D1.get(z)).filter(Boolean).map((z)=>({id:z.id,bounds:z.bounds}))),{boxes:d2,trees:b2}},P8=null,c8=null;function t8(Z){if(P8)return P8[Z]||null;c8??=l2("data/building-fronts.json").then((z)=>{if(P8=z,g2&&t===g2.id&&g2.view?.equals(g.position)&&g.zoom===g2.zoom)Z1(g2.id)},()=>{P8={}});return}function K3(Z,z,i){if(!z||Q.clientWidth>=Q.clientHeight)return{};if(Z)return Z.roof?{roof:Z.roof,over:0,...Z.near?{least:Z.near}:{}}:{};return i<=h0+1?{roof:0.25,over:0.2}:{}}function Z1(Z){if(Z==="thu/avenue"){E2("avenue");return}let z=D.get(Z),i=z?.bounds?z.members.map((V8)=>D1.get(V8)).filter(Boolean):null,j1=D1.get(Z)||(i?{bounds:z.bounds}:null);if(!z)return;l(Z),g2=null,e1();let g1=Z3.find((V8)=>V8.place===Z&&V8.at),c1,y1;if(j1)y1=j1.bounds,c1=i?new O2.Vector3((y1[0]+y1[3])/2,y1[1],(y1[2]+y1[5])/2):new O2.Vector3(...j1.origin);else if(g1){let[V8,g8]=g1.at,o8=_1.height(V8,g8),T8=g1.radius;c1=new O2.Vector3(V8,o8+1,g8),y1=[V8-T8*0.7,o8,g8-T8*0.7,V8+T8*0.7,o8+Math.max(3,Math.min(10,T8*0.6)),g8+T8*0.7]}else c1=v1.anchor(z),y1=[c1.x-3,c1.y-0.5,c1.z-3,c1.x+3,c1.y+3,c1.z+3];let u2=Math.max(0.95,Q.clientWidth/Q.clientHeight),p2=Math.hypot(y1[3]-y1[0],y1[5]-y1[2]),j2=y1[4]-y1[1],x2=Math.max(22,1.24*p2/u2,1.2*(p2*0.48+j2*0.85));if(!j1&&!g1)x2=Z==="relation/21716245"?320:135;let A2=k0(Z)||(i?.length?k0(i[0].id):null);if(A2?.phone&&Q.clientWidth<Q.clientHeight)A2={...A2,...A2.phone};let D8=!A2&&j1&&!i?t8(Z):null,J8=A2?A2.azimuth:D8?D8[2]:j1||g1?0:B(m.getAzimuthalAngle()),Q8=A2?A2.tilt:j1||g1?h0:Math.min(45,90-B(m.getPolarAngle())),q8=A2?.look||A2?.front||(D8?D8.slice(0,2):null);if(A2)x2=Math.max(x2,30);if(A2?.extent)x2=A2.extent;let k8=c1;if((j1||g1)&&!L){let V8=[Q2?.surfaces(),J2?.surfaces()].filter(Boolean);g2=V8.length<2||D8===void 0?{id:Z}:null;let g8=k6({meshes:V8,...u8()},(y1[0]+y1[3])/2,(y1[2]+y1[5])/2,Math.min(260,Math.max(90,x2*1.6)),new Set([Z,...(i||[]).map((n8)=>n8.id)])),o8=!!(A2||D8);if(!o8&&j1)J8=(y1[3]-y1[0]>=y1[5]-y1[2]?[0,180]:[-90,90]).map((h8)=>[h8,S3(g8,y1,h8,Q8,!1)+(h8===0||h8===-90?0:0.04)]).sort((h8,_3)=>h8[1]-_3[1])[0][0];let T8=A2?.tilt<$0,$3=T8?{azimuth:J8,pitch:Math.max(u0,Q8)}:w6(g8,y1,J8,K(Q8,$0,e3),{turn:!0,maxPitch:e3,turnLimit:A2?30:o8?45:90,trees:!o8,entrance:q8});if(Math.abs($3.azimuth-J8)>20)q8=null;J8=$3.azimuth,Q8=$3.pitch;let w8=d(),I8=v6(y1,J8,Q8,{entrance:q8,aspect:Q.clientWidth/Q.clientHeight,free:w8.free,shift:(w8.bottom-w8.top)/2/w8.height,extent:A2?.extent||0,least:A2?30:22,low:A2?.low,wall:A2?.wall,...K3(A2,j1&&!i,Q8)});if(window.__orbit)window.__orbit.focus={id:Z,azimuth:J8,pitch:Q8,...I8};x2=I8.extent,k8=new O2.Vector3(...I8.target);let I3=A2?.look?A2.front:I8.entrance;I2.focusPin=A2?.front?{id:Z,pt:new O2.Vector3(I3[0],y1[4]+1.3,I3[1])}:null;let z3=S3(g8,y1,J8,Q8,!0,I8.entrance);if(T8||z3-S3(g8,y1,J8,Q8,!1,I8.entrance)>0.05){let n8=I(J8);$2={id:Z,x:I8.entrance[0],z:I8.entrance[1],dx:Math.sin(n8),dz:Math.cos(n8),r:T8?K(0.45*I8.extent*Q.clientWidth/Q.clientHeight,4,40):K(0.3*I8.width,4,14),tx:I8.target[0],tz:I8.target[2],...T8?{back:6}:{},length:K((T8?20:16)/Math.tan(I(Q8)),25,T8?80:60)},X1.cut($2)}}if(R2(k8,J8,Q8,x2,Math.min($0,Q8)),g2)g2.view=g.position.clone(),g2.zoom=g.zoom}let P1=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],U=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],T=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],y=()=>Q.clientWidth<Q.clientHeight||Q.clientHeight<600;function d(){let Z=Q.getBoundingClientRect(),z=0,i=0;for(let j1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let g1=j1.getBoundingClientRect();if(!g1.height||g1.bottom<Z.top||g1.top>Z.bottom)continue;if((g1.top+g1.bottom)/2-Z.top<Z.height/2){if(!j1.matches(".location")||y()&&g1.width>0.35*Z.width)z=Math.max(z,g1.bottom-Z.top)}else i=Math.max(i,Z.bottom-g1.top)}if(!P.hidden){let j1=P.getBoundingClientRect(),g1=parseFloat(getComputedStyle(P).translate.split(" ")[1])||0;if(j1.height&&j1.width>0.5*Z.width)i=Math.max(i,Z.bottom-(j1.top-g1)+10)}return{height:Z.height,top:z,bottom:i,free:K((Z.height-z-i)/Z.height,0.45,1)}}function q1(Z,{pitch:z,from:i,to:j1,prefer:g1,side:c1,cost:y1,depth:u2=1.06}){let p2=Q.clientWidth/Q.clientHeight,j2=I(z),x2=null,{height:A2,top:D8,bottom:J8,free:Q8}=d();for(let $3=i;$3<=j1;$3+=5){let w8=I($3),I8=[Math.sin(w8)*Math.cos(j2),Math.sin(j2),Math.cos(w8)*Math.cos(j2)],I3=[Math.cos(w8),-Math.sin(w8)],z3=[I8[1]*-Math.sin(w8),I8[2]*Math.cos(w8)-I8[0]*-Math.sin(w8),-I8[1]*Math.cos(w8)],n8=1/0,h8=-1/0,_3=1/0,b3=-1/0;for(let[r0,a0]of Z){let t0=r0*I3[0]+a0*I3[1],e0=r0*z3[0]+a0*z3[2];n8=Math.min(n8,t0),h8=Math.max(h8,t0),_3=Math.min(_3,e0),b3=Math.max(b3,e0)}let i0=Math.max((b3-_3)*u2/Q8,(h8-n8)*c1/p2),s0=i0*(1+y1*Math.abs($3-g1));if(!x2||s0<x2.cost)x2={a:$3,cost:s0,extent:i0,cx:(n8+h8)/2,cy:(_3+b3)/2,xs:I3,up:z3}}let{xs:q8,up:k8,cx:V8}=x2,g8=x2.cy+(D8-J8)/2/A2*x2.extent,o8=q8[0]*k8[2]-q8[1]*k8[0],T8=new O2.Vector3((V8*k8[2]-q8[1]*g8)/o8,0,(q8[0]*g8-V8*k8[0])/o8);R2(T8,x2.a,z,x2.extent)}function z1(){if(l(""),y()){q1([...U,...T],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Z=Q.clientWidth/Q.clientHeight;q1(P1,{pitch:59,from:-40,to:50,prefer:10,side:Z<1?1.1:1.04,cost:Z<1?0.001:0.003})}function p1(){let Z=new URLSearchParams(location.hash.slice(1)),z=h1[Z.get("place")]||Z.get("place"),i=u6(location.hash);if(i)K0(i,"override"),K8.source="override";if(Z.get("detail")==="lean"||Z.get("detail")==="full")y6(Z.get("detail")==="lean");l1.restore(Z);let j1=Z.get("at")?.split(",").map(Number),g1=Z.get("orbit")?.split(",").map(Number);if(j1?.length===3&&g1?.length===3&&[...j1,...g1].every(Number.isFinite)&&g1[2]>0){l(D.has(z)?z:""),R2(new O2.Vector3(K(j1[0],C.info.bounds[0],C.info.bounds[2]),K(j1[1],-10,100),K(j1[2],C.info.bounds[1],C.info.bounds[3])),g1[0],g1[1],g1[2],K(g1[1],u0,20));return}if(Z.get("view")==="avenue"){E2("avenue");return}if(Z.get("view")==="thu"){E2("thu");return}if(Z.get("view")==="pku"){E2("pku");return}if(Z.get("view")==="all"){z1();return}if(D.has(z)){Z1(z);return}z1()}function E2(Z){if(l(""),Z==="all"){z1();return}if(Z==="avenue"){R2(new O2.Vector3(575,0,-950),0,64,Math.max(3470,850*Q.clientHeight/Q.clientWidth));return}if(y()){let z=Q.clientWidth<Q.clientHeight;if(Z==="thu")q1(T,{pitch:55,from:-25,to:25,prefer:10,side:z?0.92:1.06,cost:0.002});else q1(U,{pitch:z?60:55,from:-10,to:40,prefer:20,side:z?0.8:1.1,cost:0.002});return}if(Z==="thu")R2(new O2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*Q.clientHeight/Q.clientWidth));else R2(new O2.Vector3(-130,0,0),38,53,Math.max(1680,2540*Q.clientHeight/Q.clientWidth))}Y("campus-view").onchange=(Z)=>{E2(Z.target.value),Z.target.value=""},o.onChange(B1),C.onChange(B1),p.add(o.mesh,C.mesh);let n1=0;function _2(){if(n1++,N?.(n1===2?96:85,n1===2?"正在绘制首帧":"正在组装校园建筑"),n1===2){if(l1.invalidate(),f1=!0,g2&&t===g2.id&&g2.view?.equals(g.position)&&g.zoom===g2.zoom)Z1(g2.id)}H2(),B1()}Q2=y0(O1,M1,B1,_2,A,o.thematic,"art/3d/",_,(Z)=>D.get(Z)?.name),J2=y0(O1,e,B1,_2,A,C.thematic,"art/tsinghua/",_,(Z)=>D.get(Z)?.name);for(let[Z,z]of[[Q2,R1],[J2,u]])for(let i of z.models)if(i.outside)Z.replace(i.id,!0);if(F2=P6(O1,[{campus:"pku",models:R1.models,architecture:Q2},{campus:"thu",models:u.models,architecture:J2}],_1.height,B1,()=>l1.recast()),U2=b6(p,[{campus:"pku",architecture:Q2},{campus:"thu",architecture:J2}],_1.height,B1),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:Q2,thuArchitecture:J2,landmarks:F2,streetLife:U2,scene:p,camera:g,terrain:_1.height,catalogs:[R1,u]};M2=e5(p,o,B1,_1.height,H1,C.thematic);let v2=z5();H=k5(p,C,v2,B1),x5(M2.roads,_1.height,C.info.bounds,C,v5(),B1,()=>l1.recast()),Promise.allSettled([H1.heavy,v2,X1.loaded]).then(C5);let q2,k2=new Promise((Z)=>{q2=Z});Promise.all([h3,k2]).then(()=>{let Z=[Q2,J2].filter((z)=>z.inView(g)).map((z)=>z.requestAppearance());return Promise.allSettled(Z)}).then(A5),N?.(74,"正在组装校园建筑");{let Z=new O2.WebGLRenderTarget(1,1);R.setRenderTarget(Z),R.compileAsync(p,g).catch(()=>{}).finally(()=>Z.dispose()),R.setRenderTarget(null)}let s2=Y("zone-legend"),N8=Y("zone-list"),r2=[[o,M2.data.districts],[C,C.info.districts]].flatMap(([Z,z])=>z.map((i,j1)=>{let g1=[1,3,5].map((y1)=>parseInt(i.color.slice(y1,y1+2),16)/255);Z.thematic.zoneColors.value[j1].set(...g1);let c1=document.createElement("button");return c1.type="button",c1.textContent=i.name,c1.style.setProperty("--zone",i.color),N8.append(c1),c1.setAttribute("aria-pressed","false"),c1.onclick=()=>{N8.querySelectorAll("button").forEach((A2)=>A2.setAttribute("aria-pressed",String(A2===c1))),o.set("activeZone",-1),C.set("activeZone",-1),Z.set("activeZone",j1+1),l("");let[y1,u2,p2,j2]=i.bounds,x2=new O2.Vector3((y1+p2)/2,_1.height(...i.center),(u2+j2)/2);R2(x2,0,64,Math.max((p2-y1)*Q.clientHeight/Q.clientWidth,j2-u2)*1.28+35)},{name:i.name,pt:new O2.Vector3(i.center[0],_1.height(...i.center)+2,i.center[1])}}));function L8(){_1.set("activeZone",0),N8.querySelectorAll("button").forEach((Z)=>Z.setAttribute("aria-pressed","false")),z1()}Y("drive-arrows").onchange=(Z)=>{M2.guide.visible=Z.target.checked,H.guide.visible=Z.target.checked,B1()},Y("zone-all").onclick=L8,Y("districts").onchange=(Z)=>{let z=Z.target.checked;if(s2.hidden=!z,_1.set("districtView",z),I2.zones=z?r2:null,z)L8();C8(),B1()};let U8=new O2.BufferGeometry,d8=[];for(let[Z,z]of h.points)d8.push(Z,_1.height(Z,z)+0.15,z);U8.setAttribute("position",new O2.Float32BufferAttribute(d8,3));let z8=new O2.Points(U8,new O2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));z8.visible=!1,z8.renderOrder=3,p.add(z8),new ResizeObserver(()=>{q(),M8()}).observe(Q),W8(()=>{M8(),H2(),B1()});function y2(Z,z=0){R2(m.target.clone(),B(m.getAzimuthalAngle())+Z,90-B(m.getPolarAngle())+z,T1(),90-B(m.maxPolarAngle))}function i1(Z){g.zoom=K(g.zoom*Z,m.minZoom,m.maxZoom),g.updateProjectionMatrix(),m.update(),o2()}O.onchange=()=>{let Z=O.value;if(Y("find-place").value)Y("find-place").value="",D3();Z?Z1(Z):z1()},Y("fit").onclick=z1,Y("north").onclick=()=>y2(-B(m.getAzimuthalAngle())),Y("plus").onclick=()=>i1(1.35),Y("minus").onclick=()=>i1(0.7407407407407407),Y("turn-left").onclick=()=>y2(-45),Y("turn-right").onclick=()=>y2(45);let S2=Y("map-layers"),G8=Y("layers-button"),e8;function t2(Z){if(c3(S2,G8,Z),!Z)return;let z=D.get(t),i=Y("place-evidence");if(i.replaceChildren(),!z?.source)return;e8??=fetch("data/appearance-references.json").then((j1)=>{if(!j1.ok)throw Error(j1.status);return j1.json()}).catch(()=>{return e8=null,{}}),e8.then((j1)=>{let g1=j1[z.id];if(!g1||t!==z.id||S2.hidden||!i.isConnected)return;let c1=document.createElement("p");if(c1.textContent=g1.note+" ",g1.url){let y1=document.createElement("a");y1.href=g1.url,y1.target="_blank",y1.rel="noreferrer",y1.textContent="复核资料",c1.append(y1)}i.querySelector("[data-appearance]")?.remove(),c1.dataset.appearance="",i.append(c1)}),i.append(document.createTextNode(z.name+(z.heightNote?" · "+z.heightNote:"")+"。"+(z.formNote||"")+" "));for(let[j1,g1]of[[z.source,"位置来源"],[z.guide,z.heightNote?"标高依据":"校方导览"],[z.formSource,"立面资料"]]){if(!j1||!/^https?:/.test(j1))continue;let c1=document.createElement("a");c1.href=j1,c1.target="_blank",c1.rel="noreferrer",c1.textContent=g1,i.append(c1," ")}}G8.onclick=()=>t2(G8.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Z)=>{if(!S2.hidden&&!S2.contains(Z.target)&&!G8.contains(Z.target)&&!(m3()&&Z.target.closest("#orbit-canvas,#pins"))&&!Z.target.closest(".zoom,.orientation"))t2(!1)}),G8.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")t2(!1)}),S2.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")t2(!1),G8.focus()});function C8(){let Z=Number(Y("basemap").value),z=Z===0,i=z&&!I2.contours;Y("terrain-note").hidden=!I2.contours,I2.flat=!i,l1.physical(i&&!Y("districts").checked&&!S2.querySelector("[data-layer=canopyHeights]").checked&&!S2.querySelector("[data-layer=compareWater]").checked),_1.set("baseline",Z),O1.visible=i;let j1=S2.querySelector("[data-layer=roads]").checked;if(M2.roads.visible=z&&j1,H.roads.visible=i&&j1,M2.sports.visible=z,H.sports.visible=i,X1.group.visible=i&&Y("trees").checked,Y("trees").disabled=!i,Y("outline-control").hidden=z,Y("baseline-credit").hidden=z,Y("raster-credit").hidden=z,Y("raster-credit").textContent=Z===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Z===3)Y("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Z===1)Y("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Z===2)Y("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";B1()}Y("source-photo").addEventListener("click",()=>{let{x:Z,z}=m.target,i=Math.max(55,Math.min(650,T1()*0.54)),j1=[116.304+(Z-i)/85403.82,39.992-(z+i)/111034.48,116.304+(Z+i)/85403.82,39.992-(z-i)/111034.48],g1=new URLSearchParams({bbox:j1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});Y("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+g1}),Y("imagery-link").addEventListener("click",()=>{let{x:Z,z}=m.target,i=new URL("https://www.arcgis.com/apps/mapviewer/index.html");i.search=new URLSearchParams({basemap:"satellite",center:[116.304+Z/85403.82,39.992-z/111034.48].map((j1)=>j1.toFixed(6)).join(","),level:"18"}),Y("imagery-link").href=i.href}),Y("basemap").onchange=C8,Y("outlines").onchange=(Z)=>{_1.set("outlines",Z.target.checked),B1()},Y("trees").onchange=C8,Y("name-density").onchange=(Z)=>{I2.density=Z.target.value,B1()},Y("history-trees").onchange=(Z)=>{z8.visible=Z.target.checked,Y("history-legend").hidden=!z8.visible,B1()},Y("coordinates").onchange=(Z)=>{I2.coordinates=Z.target.checked,Y("ground-readout").hidden=!Z.target.checked,Y("map-centre").hidden=!Z.target.checked,B1()},Y("laser-points").onchange=(Z)=>{I2.laser=Z.target.checked,B1()};for(let Z of S2.querySelectorAll("[data-layer]"))Z.onchange=()=>{let z=Z.dataset.layer;if(_1.set(z,Z.checked),z==="roads")M2.roads.visible=Z.checked&&Number(Y("basemap").value)===0,H.roads.visible=M2.roads.visible&&!I2.contours;if(z==="contours")I2.contours=Z.checked,Y("height-legend").hidden=!Z.checked,C8();if(z==="canopyHeights"||z==="compareWater")C8();if(z==="canopyHeights")Y("canopy-legend").hidden=!Z.checked;if(z==="compareWater")Y("water-legend").hidden=!Z.checked;B1()};Y("contour-step").onchange=(Z)=>{I2.interval=Number(Z.target.value),_1.set("interval",I2.interval),S2.querySelector("[data-layer=contours]").checked=!0,_1.set("contours",!0),I2.contours=!0,Y("height-legend").hidden=!1,C8(),B1()};let Y8=Y("find-place"),l8=[...O.options].filter((Z)=>Z.value),m0=new Map(l8.map((Z)=>[Z.value,Z])),n6=(Z)=>!!Z3.find((z)=>z.place===Z||z.replaces.includes(Z)||z.clip?.model===Z)||!!D.get(Z)?.members?.some((z)=>Z3.some((i)=>i.replaces.includes(z))),i6=l6(l8.map((Z)=>D.get(Z.value)||{id:Z.value,name:Z.textContent}),{landmark:n6,featured:(Z)=>B2.has(Z.id)||!!Z.major,locate:(Z)=>{let z=D1.get(Z.id),i=z?z.origin:v1.anchor(Z);return z?[i[0],i[2]]:[i.x,i.z]}}),s6=(Z,z,i)=>{let j1=!1;for(let g1=0,c1=Z.length-1;g1<Z.length;c1=g1++){let[y1,u2]=Z[g1],[p2,j2]=Z[c1];if(u2>i!==j2>i&&z<(p2-y1)*(i-u2)/(j2-u2)+y1)j1=!j1}return j1},r6=()=>{let{x:Z,z}=m.target;return{campus:s6(T,Z,z)?"thu":"pku",at:[Z,z]}},c0={thu:"清华",pku:"北大"},G3=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),e2=Y("place-matches"),X0=new Map(l8.map((Z)=>[Z,Z.parentElement])),f3=!1;function d0(Z){if(!Z)return;if(Y8.value="",e2.hidden=!0,D3(),Z1(Z.value),Y8.blur(),e2.contains(document.activeElement))Q.focus({preventScroll:!0})}function D3(){let Z=Y8.value.trim().toLowerCase(),z=r6(),i=Z?i6(Z,z).map((g1)=>m0.get(g1.id)):l8,j1=Z?[]:G1().map((g1)=>m0.get(g1)).filter(Boolean);if(!e2.hidden)e2.hidden=!Z&&!j1.length;if((Z||j1.length)&&document.activeElement===Y8){e2.replaceChildren();let g1=new Map;if(!Z)g1.set("最近",j1);for(let c1 of Z?i.slice(0,8):[]){let y1=D.get(c1.value)?.campus==="thu"?"thu":"pku",u2=X0.get(c1).label,p2=y1===z.campus||u2.includes(c0[y1])?u2:u2+" · "+c0[y1];if(!g1.has(p2))g1.set(p2,[]);g1.get(p2).push(c1)}for(let[c1,y1]of g1){let u2=document.createElement("div");u2.className="match-section",u2.setAttribute("role","presentation"),u2.textContent=c1,e2.append(u2);for(let p2 of y1){let j2=document.createElement("button");j2.type="button",j2.title=p2.textContent,j2.setAttribute("aria-label",p2.textContent+"，"+c1);let x2=document.createElement("i"),A2=document.createElement("span"),D8=document.createElement("b");x2.className="match-glyph",x2.setAttribute("aria-hidden","true"),x2.innerHTML=V5(p2.textContent,X0.get(p2).label),D8.textContent=p2.textContent,A2.append(D8),j2.append(x2,A2),j2.onclick=()=>d0(p2),e2.append(j2)}}if(Z&&!i.length){let c1=document.createElement("p");c1.textContent="没有匹配的地点",e2.append(c1)}if(!G3.matches){let c1=Y8.closest(".location");e2.style.top=c1.offsetTop+c1.offsetHeight+8+"px",e2.style.left=c1.offsetLeft+"px",e2.style.width=Math.max(c1.offsetWidth,340)+"px"}e2.hidden=!1}if(!G3.matches||f3){if(Z||f3){for(let g1 of r1.values())g1.replaceChildren();for(let g1 of G3.matches?l8:i)X0.get(g1).append(g1)}f3=!!Z&&!G3.matches,O.options[0].textContent=Z&&!i.length?"没有匹配的地点":"浏览校园",O.value=f3?"":t}return i[0]}function l0(){if(G3.matches&&document.activeElement===Y8)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",l0),Y8.onfocus=()=>{l0(),D3()},Y8.oninput=D3,Y8.onkeydown=(Z)=>{if(Z.isComposing)return;if(Z.key==="Enter")d0(D3()),Z.preventDefault();if(Z.key==="ArrowDown"&&!e2.hidden)Z.preventDefault(),e2.querySelector("button")?.focus();if(Z.key==="Escape")e2.hidden=!0,Y8.blur()};let o0=(Z)=>{if(!e2.contains(Z.relatedTarget)&&Z.relatedTarget!==Y8)e2.hidden=!0};Y8.addEventListener("focusout",o0),e2.addEventListener("focusout",o0),e2.onkeydown=(Z)=>{if(Z.key==="Escape"){Y8.focus(),e2.hidden=!0;return}if(Z.key==="ArrowDown"||Z.key==="ArrowUp"){Z.preventDefault();let z=[...e2.querySelectorAll("button")],i=z.indexOf(Z.target);(Z.key==="ArrowDown"?z[i+1]:z[i-1]||Y8)?.focus()}},G3.addEventListener("change",()=>{e2.hidden=!0,D3()});let X3=null;G.addEventListener("pointerdown",(Z)=>{X3=Z.isPrimary&&Z.button===0&&!Z.shiftKey?[Z.clientX,Z.clientY]:null}),G.addEventListener("pointercancel",()=>X3=null),G.addEventListener("pointermove",(Z)=>{if(X3&&Math.hypot(X3[0]-Z.clientX,X3[1]-Z.clientY)>4)X3=null});function n0(Z,z){if(!f1||!O1.visible)return;let i=G.getBoundingClientRect();k.set((Z-i.left)/i.width*2-1,1-(z-i.top)/i.height*2),F.setFromCamera(k,g);let j1=[Q2.pick(F),J2.pick(F),F2.pick(F)].filter(Boolean).sort((g1,c1)=>g1.distance-c1.distance)[0];if(j1)Z1(j1.id)}G.addEventListener("pointerup",(Z)=>{if(X3)n0(Z.clientX,Z.clientY);X3=null});let a6=K5(G,{read:()=>({x:m.target.x,z:m.target.z,heading:B(m.getAzimuthalAngle()),pitch:90-B(m.getPolarAngle()),span:T1()}),apply:(Z)=>R2(new O2.Vector3(Z.x,m.target.y,Z.z),Z.heading,Z.pitch,Z.span),limits:()=>({min:200/m.maxZoom,max:200/m.minZoom}),fixed:()=>L,start:()=>m.dispatchEvent({type:"start"}),end:()=>m.dispatchEvent({type:"end"}),pick:n0});return window.addEventListener("keydown",(Z)=>{if(!_()||Z.target.closest?.("select,input,a,button")||Z.ctrlKey||Z.metaKey)return;switch(Z.key){case"ArrowLeft":y2(-10);break;case"ArrowRight":y2(10);break;case"ArrowUp":y2(0,5);break;case"ArrowDown":y2(0,-5);break;case"+":case"=":i1(1.25);break;case"-":i1(0.8);break;case"Home":z1();break;default:return}Z.preventDefault()}),G.addEventListener("webglcontextlost",(Z)=>{Z.preventDefault(),E.lose()}),G.addEventListener("webglcontextrestored",()=>E.restore()),{resume(Z){let z=new URLSearchParams(location.search).get("pixel")==="1",i=z&&new URLSearchParams(location.search).get("panel")==="weather"&&(!X2||Z);L=z,m.enableRotate=!L,$.classList.toggle("fixed-projection",L),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",L);for(let g1 of $.querySelectorAll("nav a"))if(g1.dataset.resume===(L?"pixel":"orbit"))g1.setAttribute("aria-current","page");else g1.removeAttribute("aria-current");if(L)S1(!1);else S1(Y("rotate-mode").getAttribute("aria-pressed")==="true");if(Y("north").disabled=L,L)document.title="云上校园 · 等距模式";if(clearTimeout(z2),l1.resume(),q(),M8(),!X2)R2(new O2.Vector3,40,34,320),X2=!0,Z=!0;if(Z)p1();if(q2(),i&&Y("env-panel").hidden)Y("env-button").click();w2(),H2(),B1()},suspend(){if(a6.cancel(),l1.suspend(),clearTimeout(z2),z2=setTimeout(()=>u1.release(),1e4),P2.release(),clearTimeout(N2),m1=!1,$.classList.remove("manipulating"),F2?.motion(!1),l1.motion(!1),clearTimeout(F1),clearTimeout(Y1),Y1=0,cancelAnimationFrame(a1),a1=0,t2(!1),Y("env-button").getAttribute("aria-expanded")==="true")Y("env-button").click()},flush:w2}}export{r$ as mountOrbit};
