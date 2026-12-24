import{a as J3,b as Y5,c as h6,d as p6,e as m6,f as c6,g as d6}from"./app-mnbkwz3q.js";import{la as t3,ma as T8,na as p2,oa as u6}from"./app-hfxnr8w7.js";import{pa as U0,qa as f5,ra as v3,sa as M3,ua as W3,va as G0}from"./app-3k7vrh9e.js";import{Ja as m3,Ka as P3,La as X8,Ma as b2,Na as b6,Oa as K0,Pa as H8,Qa as f6,Ra as y6,Ta as c3}from"./app-va9ma73r.js";import{oc as Q1}from"./app-0339bg10.js";function a0($,J){let X=J.info.offsets[$.id]??J.height($.origin[0],$.origin[2]),[W,F,Y,V,Q,M]=$.bounds;if((V-W)*(M-Y)<30&&Q-F<8){let D=[0,0.5,1].flatMap((K)=>[0,0.5,1].map((_)=>J.height(W+(V-W)*K,Y+(M-Y)*_))),O=F+X-Math.max(...D);if(O>0.15)X-=O}return X}function t0($,J,X,W,F){let Y=X.heading*Math.PI/180,V=X.span/F,Q=($-W/2)*V,M=(J-F/2)*V/Math.sin(X.pitch*Math.PI/180);return[Q*Math.cos(Y)+M*Math.sin(Y),M*Math.cos(Y)-Q*Math.sin(Y)]}function e0([$,J]){let X=J.x-$.x,W=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(X,W)),angle:Math.atan2(W,X)}}function r6($,J,X){if(X)return"transform";let[W,F]=J.map((Q,M)=>({x:Q.x-$[M].x,y:Q.y-$[M].y})),Y=Math.hypot(W.x+F.x,W.y+F.y)/2,V=Math.hypot(W.x-F.x,W.y-F.y)/2;if(Y>=5&&Y>V*1.4&&W.x*F.x+W.y*F.y>0)return"orbit";if(V>=5)return"transform";return null}function a6($,J,X,W,F,Y,V,Q){let M={...$},D=J[0],O=X[0];if(X.length===2){if(D=e0(J),O=e0(X),W==="orbit")return M.heading-=(O.x-D.x)*0.3,M.pitch=Math.max(20,Math.min(65,$.pitch-(O.y-D.y)*0.22)),M;M.span=Math.min(Q.max,Math.max(Q.min,$.span*D.distance/O.distance));let B=O.angle-D.angle;if(!F)M.heading+=Math.atan2(Math.sin(B),Math.cos(B))*180/Math.PI}let K=t0(D.x,D.y,$,Y,V),_=t0(O.x,O.y,M,Y,V);return M.x+=K[0]-_[0],M.z+=K[1]-_[1],M}function $5($,{read:J,apply:X,limits:W,fixed:F,start:Y,end:V,pick:Q}){let M=new Map,D=[],O=[],K=null,_=null,B=0,U=()=>Array.from(M.values());function q(){if(cancelAnimationFrame(B),B=0,!M.size||M.size>2)return;let A=U();if(A.every((S,d)=>S.x===D[d].x&&S.y===D[d].y))return;if(A.length===2){let S=r6(O,A,F());if(S)K=S,O=A;if(!K)return}if(A.length===1&&_)return;X(a6(J(),D,A,K,F(),$.clientWidth,$.clientHeight,W())),D=A}function L(){D=U(),O=D,K=null}function j(A){let S=$.getBoundingClientRect();return{x:A.clientX-S.left,y:A.clientY-S.top}}function I(A){if(A.pointerType!=="touch")return;A.stopImmediatePropagation(),q();let S=j(A);if(_=M.size===0?S:null,!M.size)Y();M.set(A.pointerId,S),$.setPointerCapture(A.pointerId),L()}function E(A){if(!M.has(A.pointerId))return;A.stopImmediatePropagation();let S=j(A);if(_&&Math.hypot(_.x-S.x,_.y-S.y)>4)_=null;if(M.set(A.pointerId,S),!B)B=requestAnimationFrame(q)}function k(A){if(!M.has(A.pointerId))return;if(A.stopImmediatePropagation(),A.type==="pointerup")E(A);else _=null;if(q(),M.delete(A.pointerId),L(),!M.size){if(V(),_)Q(A.clientX,A.clientY)}_=null}function R(){cancelAnimationFrame(B),B=0,_=null;let A=[...M.keys()];M.clear(),L();for(let S of A)if($.hasPointerCapture(S))$.releasePointerCapture(S);if(A.length)V()}for(let[A,S]of Object.entries({pointerdown:I,pointermove:E,pointerup:k,pointercancel:k,lostpointercapture:k}))$.addEventListener(A,S,!0);return window.addEventListener("blur",R),{cancel:R}}import*as a2 from"three";var B3=[-2700,-4200,4400,2400];import*as y2 from"three";var g1={envSun:{value:new y2.Vector3(0,1,0)},envBeam:{value:new y2.Vector3(1,1,1)},envSky:{value:new y2.Vector3(0.7,0.7,0.7)},envGround:{value:new y2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new y2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLandMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new y2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new y2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new y2.Vector4},envPhenology:{value:new y2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new y2.Vector3},envGlow:{value:new y2.Vector3},envFocus:{value:new y2.Vector3},envEye:{value:new y2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new y2.Matrix4},envNearInfo:{value:new y2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new y2.Matrix4},envTopInfo:{value:new y2.Vector4(640,200,0,0)},envHeightMask:{value:0}},e6=[0.085,0.16,0.33],$7=[0.05,0.06,0.07];function Y0($,J){let X=Math.max($,-3),W=1/(Math.sin(X*Math.PI/180)+0.15*Math.pow(X+3.885,-1.253));return e6.map((F,Y)=>Math.exp(-(F+$7[Y]*(1+4*J))*W))}var J5=($,J,X)=>{return $=Math.min(1,Math.max(0,($-J)/(X-J))),$*$*(3-2*$)},Q0=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function V0({alt:$,cloud:J,rain:X,snow:W,haze:F,day:Y,twilight:V,daylight:Q}){let M=(p,g)=>Math.exp(-(((Y-p)/g)**2)),D=M(205,60),O=M(15,50)+M(365,50),K=0.08+0.1*D-0.03*O+0.6*F+0.15*X,_=Y0(60,K),B=Y0(Math.max($,-1),K).map((p,g)=>(p/_[g])**0.6),U=Y0(Math.max($,6),K).map((p,g)=>(p/_[g])**0.6),q=Q0(U),L=[1.42,0.88,0.47],j=1-J5($,-1,7),I=U.map((p,g)=>p/q*(1-j)+L[g]*j),E=J5($,-1,0.6),k=Math.max(Q0(B),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),R=0.92+0.06*Q,A=I.map((p)=>R*p*k*E*(1-J*0.94)),S=J*V*(0.3+0.08*Q-0.07*X+0.06*W),d=(0.72-0.14*Q*(1-J))*(1-J)+J,b=[(0.46+0.1*V+0.3*Q)*d+S,(0.55+0.09*V+0.255*Q)*d+S*0.97,(0.69+0.03*V+0.22*Q)*d+S*0.9],a=Q0(b),H1=Math.min(1,K*0.9+F*0.6);b=b.map((p,g)=>p*(1-H1)+a*[1.03,1,0.96][g]*H1);let i=b.map((p,g)=>p*[0.7,0.66,0.56][g]+A[g]*0.16*[1,0.96,0.88][g]);return{beam:A,sky:b,ground:i}}function Z5($,J,X){let W=null,F=0,Y=new y2.OrthographicCamera;Y.layers.set(2);let V=new y2.Color(16777215);return{render(Q,M,D,O){if(F!==D)W?.dispose(),W=new y2.WebGLRenderTarget(D,D,{minFilter:y2.NearestFilter,magFilter:y2.NearestFilter,generateMipmaps:!1}),F=D;let K=new y2.Box3().setFromPoints(M),_=K.getCenter(new y2.Vector3);Y.position.set(_.x,K.max.y+10,_.z),Y.up.set(0,0,-1),Y.lookAt(_.x,K.min.y,_.z),Y.updateMatrixWorld();let B=Math.max(K.max.x-K.min.x,K.max.z-K.min.z);Object.assign(Y,{left:-B/2,right:B/2,top:B/2,bottom:-B/2,near:1,far:K.max.y-K.min.y+20}),Y.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),J.envTopInfo.value.set(B,Y.far-Y.near,0,0);let{background:U,overrideMaterial:q}=Q,L=$.getRenderTarget();Q.background=V,Q.overrideMaterial=X;let j=(I)=>{$.setRenderTarget(I),$.render(Q,Y)};if(O)O(W,j);else j(W);$.setRenderTarget(L),Q.overrideMaterial=q,Q.background=U,J.envTop.value=W.texture},dispose(){W?.dispose(),J.envTop.value=null}}}var K8=`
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
`;var J7=40;function K5($,J,X){let W=new a2.Scene,F=new a2.Camera,Y=new a2.Frustum,V=new a2.Matrix4,Q=J.map(([E,k])=>new a2.Box3(new a2.Vector3(E,-12,k),new a2.Vector3(E+64,20,k+64))),M=matchMedia("(prefers-reduced-motion: reduce)"),D={...g1,frame:{value:null},crop:{value:new a2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new a2.Matrix4},upUV:{value:new a2.Vector2},ceiling:{value:1},texel:{value:new a2.Vector2(1,1)}},O=new a2.Vector4,K=new a2.ShaderMaterial({uniforms:D,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),_=new a2.Mesh(new a2.PlaneGeometry(2,2),K);_.frustumCulled=!1,W.add(_);let B,U;function q(){clearTimeout(B),cancelAnimationFrame(U)}function L(){if(document.hidden||!D.frame.value)return;if(D.seconds.value=performance.now()/1000,$.render(W,F),D.waves.value>0&&!M.matches)B=setTimeout(()=>{U=requestAnimationFrame(L)},40)}function j(E){return E.updateMatrixWorld(),Y.setFromProjectionMatrix(V.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse)),Q.some((k)=>Y.intersectsBox(k))}function I(){if(q(),!document.hidden)X()}return M.addEventListener("change",I),document.addEventListener("visibilitychange",I),{reach(E){return E.updateMatrixWorld(),O.set(0,1,0,0).applyMatrix4(E.matrixWorldInverse),2*J7*Math.abs(O.y)},eligible(E){return!M.matches&&!document.hidden&&j(E)},present(E,k,R){q(),D.frame.value=k.texture,D.crop.value.copy(k.crop),D.ceiling.value=k.ceiling??1;let A=k.texture.image;if(A?.width)D.texel.value.set(1/A.width,1/A.height);D.waves.value=R,D.toWorld.value.multiplyMatrices(E.matrixWorld,E.projectionMatrixInverse),O.set(0,1,0,0).applyMatrix4(E.matrixWorldInverse).applyMatrix4(E.projectionMatrix),D.upUV.value.set(O.x*0.5,O.y*0.5),L()},stop:q,release(){q(),D.frame.value=null}}}var w8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",Z7={gate:w8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:w8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:w8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:w8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:w8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:w8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:w8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:w8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:w8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:w8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:w8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:w8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:w8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},K7=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function X7($="",J=""){for(let X of[$,J])for(let[W,F]of K7)if(F.test(X))return W;return"pin"}function X5($,J){return Z7[X7($,J)]}function Q5($,J,X){let[W,F,Y,V]=Y5.bounds,Q=360,M=J.getAzimuthalAngle(),D=J.getPolarAngle(),O=Math.sin(M),K=Math.cos(M),_=Math.max(0.1,Math.cos(D)),B=Math.sin(D)/_,U=($.right-$.left)/($.top-$.bottom),q=U*Math.abs(K)+Math.abs(O)/_,L=U*Math.abs(O)+Math.abs(K)/_,j=Math.min((Y-W-720)/q,(V-F-720)/L),I=Math.min(($.top-$.bottom)/$.zoom,j),E=J.target,k=(p,g,C)=>Math.max(g,Math.min(C,p));E.y=k(E.y,-10,100);let R=I*q/2,A=I*L/2,S=E.y*B*O,d=E.y*B*K;E.x=k(E.x,Math.max(X[0],W+360+R+S),Math.min(X[2],Y-360-R+S)),E.z=k(E.z,Math.max(X[1],F+360+A+d),Math.min(X[3],V-360-A+d));let b=I*0.65*B+500,a=Math.max(3600,b+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(a).add(E);let H1=($.top-$.bottom)/I,i=a+b+400;if(Math.abs($.zoom-H1)>0.0000000001||Math.abs($.far-i)>0.001)$.zoom=H1,$.far=i,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as _8 from"three";function V5($){let J=new _8.OrthographicCamera,X=new _8.Matrix4,W=new _8.Matrix4,F=new _8.Vector2,Y=new _8.Vector4,V={texture:null,crop:Y,drawn:!1,ceiling:1},Q=new Map,M=null,D="",O=!1,K=!1,_=!1,B=[0,0,0,0],U=[],q=new _8.Vector3;function L(I,E){let k=1/0,R=1/0,A=-1/0,S=-1/0;for(let d of U)for(let b=0;b<8;b++){q.set(b&1?d.max.x:d.min.x,b&2?d.max.y:d.min.y,b&4?d.max.z:d.min.z).applyMatrix4(W);let a=(q.x+1)/2*I,H1=(q.y+1)/2*E;k=Math.min(k,a),R=Math.min(R,H1),A=Math.max(A,a),S=Math.max(S,H1)}return k=Math.max(B[0],Math.floor(k)-2),R=Math.max(B[1],Math.floor(R)-2),A=Math.min(B[2],Math.ceil(A)+2),S=Math.min(B[3],Math.ceil(S)+2),A>k&&S>R?[k,R,A-k,S-R]:null}function j(I){X.copy(W).multiply(I.matrixWorld).multiply(I.projectionMatrixInverse);let E=X.elements;Y.set(E[0],E[5],(1+E[12]-E[0])/2,(1+E[13]-E[5])/2)}return{get damageDraw(){return Boolean(V.damageDraw)},invalidate(){O=!1,U.length=0},damage(I){if(!O)return;for(let E of I)U.push(E.clone())},get scissored(){return O&&_},fill(){if(!O||!_)return!1;return O=!1,K=!1,!0},release(){for(let I of Q.values())I.dispose();Q.clear(),M=null,D="",V.texture=null,O=!1},capture(I,E,k=1,R=4,A=0,S=!1){if(I.updateMatrixWorld(),$.getDrawingBufferSize(F),k<1)F.set(Math.max(1,Math.round(F.x*k)),Math.max(1,Math.round(F.y*k)));R=Math.min(R,$.capabilities.maxSamples);let d=k+"/"+R;if(d!==D)D=d,O=!1,M=Q.get(D)||null;V.drawn=!1;let b=0.87,a=Math.ceil(F.y*(1/b-1)/2),H1=A||S?Math.ceil(F.y*0.75):0,i=(I.top-I.bottom)/I.zoom/F.y,p=A?Math.min(a+H1,Math.max(a,Math.ceil(A/i))):0,g=F.x+2*Math.ceil(F.x*(1/b-1)/2),C=F.y+2*a+H1;if(!M){M=new _8.WebGLRenderTarget(g,C,{minFilter:_8.LinearFilter,magFilter:_8.LinearFilter,generateMipmaps:!1,samples:R}),Q.set(D,M);for(let[u,V1]of Q)if(Q.size>2&&V1!==M)V1.dispose(),Q.delete(u)}else if(M.width!==g||M.height!==C)M.setSize(g,C),O=!1;if(O)j(I);if(O)Y.z=Math.round(Y.z*g)/g,Y.w=Math.round(Y.w*C)/C;let $1=Y.z*g,K1=Y.w*C,N1=$1+Y.x*g,U1=Math.min(C,K1+Y.y*C+p),B1=16,P1=!O||J.quaternion.angleTo(I.quaternion)>0.000001||Math.abs(Y.x*g/F.x-1)>0.00001||Math.abs(Y.y*C/F.y-1)>0.00001;if(P1||$1<B[0]+(A&&B[0]>0?B1:0)-0.001||K1<B[1]-0.001||N1>B[2]-(A&&B[2]<g?B1:0)+0.001||U1>B[3]+0.001||K1+Y.y*C>B[3]+0.001){J.copy(I),J.left*=g/F.x,J.right*=g/F.x;let u=I.top+I.bottom+H1*(I.top-I.bottom)/F.y/I.zoom,V1=(I.top-I.bottom)*(F.y+2*a+H1)/F.y/2;J.top=u/2+V1,J.bottom=u/2-V1,J.updateProjectionMatrix(),J.updateMatrixWorld(),W.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let G1=(g-F.x)/2,w1=K&&P1;_=w1;let c1=A?Math.min(C,2*a+F.y+p):C-H1;if(w1)B.splice(0,4,Math.max(0,G1-(A?B1:0)),a,Math.min(g,G1+F.x+(A?B1:0)),A?c1:a+F.y);else B.splice(0,4,0,0,g,c1);let V2=$.getRenderTarget();M.scissor.set(B[0],B[1],B[2]-B[0],B[3]-B[1]),M.scissorTest=w1,$.setRenderTarget(M);try{E(J)}finally{M.scissorTest=!1,M.scissor.set(0,0,g,C),$.setRenderTarget(V2)}O=!0,V.drawn=!0,U.length=0,j(I),K=!0}else if(U.length){let u=L(g,C);if(U.length=0,u){let V1=$.getRenderTarget();M.scissor.set(...u),M.scissorTest=!0,$.setRenderTarget(M),V.damageDraw=!0;try{E(J)}finally{V.damageDraw=!1,M.scissorTest=!1,M.scissor.set(0,0,g,C),$.setRenderTarget(V1)}V.drawn=!0}K=!1}else K=!1;return V.texture=M.texture,V.ceiling=B[3]/C,V}}}import*as g2 from"three";import*as I5 from"three";var B5={"art/3d/campus-first.bin.gz":{revision:"fda55b3ee654c899",scale:0.06,sha:"680fd2cfe185025e",source:"art/3d/catalog.json",triangles:29545},"art/3d/geography-first.webp":{revision:"07bd14759bd7e4b4",sha:"542c60bfadc7cb0a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"85965cd9deb3eecf",sha:"381e8d171cccb149",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"1902b1269a28cc15",sha:"c0f24019e30fd8e8",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"0e355544d0266bf1",sha:"3848968e363a1bb8",source:"art/tsinghua/terrain.dat"}};var H5=250,y3=0,N5=0,B0=0,W5=-1/0,k3=new Set;function M5(){W5=performance.now()}function U5(){let $=performance.now();for(let J of k3)if($-J.seen>2000)k3.delete(J);return k3.size>0}function G5($){if($>250)y3=3,N5=performance.now()+Math.min(30000,Math.max(2000,3*$));else y3=Math.max(0,y3-1)}function N0($){B0=Math.max(B0,performance.now()+$)}var H0=0;try{new PerformanceObserver(($)=>{for(let J of $.getEntries())if(J.duration>=500)H0=Math.max(H0,J.startTime+J.duration+Math.min(20000,4*J.duration))}).observe({type:"longtask"})}catch{}function H3(){let $=performance.now();return y3>0&&$<N5||$<B0||$<H0}function O3($,J,X){if(Q7($,J,X)>=X)return k3.delete($),X;return $.seen=performance.now(),k3.add($),$.progress}function Q7($,J,X){if($.last===void 0)return $.first=J,$.last=J,$.elapsed=0,$.progress=H3()?X:0;let W=J-$.last;if(W>250||$.first<=W5)return X;return $.elapsed=($.elapsed||0)+Math.min(50,Math.max(0,W)),$.last=J,$.progress=Math.max($.elapsed,Math.max(0,J-$.first)*X/Math.max(1000,X))}function U8($,J){let X=globalThis.campusEarly,W=X?.get($);if(W)return X.delete($),W;return fetch($,J)}function W0($){let J=B5[$]?.revision;return J?$+"?v="+J:$}function F3($){let J=W0($);return globalThis.campusEarly?.has(J)?J:null}function u3(){let $;return{promise:new Promise((X)=>{$=X}),open:$}}var _5=u3(),O5=u3(),F5=u3(),h3=_5.promise,g8=O5.promise,V7=F5.promise;function E5(){O5.open()}var N3=g8.then(()=>i8()),L5=u3(),E3=L5.promise.then(()=>i8());function A5(){L5.open()}function P5(){_5.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function C5(){F5.open()}var i8=()=>V7.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)})),D5=Promise.resolve();function X3($){let J=D5.then(()=>new Promise((X)=>{if(!U5()||document.hidden){setTimeout(X,0);return}M5(),requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(X,0)))})).then($);return D5=J.catch(()=>{}),J}async function B7($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let X=URL.createObjectURL($);try{let W=new Image;return W.src=X,await W.decode(),W}finally{URL.revokeObjectURL(X)}}async function V8($,{priority:J,cache:X,flipY:W=!1}={}){let F={...J&&{priority:J},...X&&{cache:X}},Y=await(J||X?fetch($,F):U8($));if(!Y.ok)throw Error($+" "+Y.status);let V=await B7(await Y.blob(),W),Q=new I5.Texture(V);return Q.flipY=W&&!(globalThis.ImageBitmap&&V instanceof ImageBitmap),Q.needsUpdate=!0,Q}import*as L8 from"three";function w3($,J,X,W){let F=X.reduce((U,q)=>U+q.position.length/3,0),Y=Object.fromEntries(Object.entries(W).map(([U,q])=>[U,new Float32Array(F*q)])),V=Object.fromEntries(Object.entries(Y).map(([U,q])=>[U,new L8.BufferAttribute(q,W[U])])),Q=()=>{let U=new L8.BufferGeometry;for(let[q,L]of Object.entries(V))U.setAttribute(q,L);return U},M=[],D=Y.position,O=new L8.Vector3,K=0;for(let U of X){let q=U.position.length/3;for(let[E,k]of Object.entries(Y))k.set(U[E],K*W[E]);let L=Q();L.setDrawRange(K,q);let j=L.boundingBox=new L8.Box3;for(let E=K;E<K+q;E++)j.expandByPoint(O.fromArray(D,E*3));L.boundingSphere=j.getBoundingSphere(new L8.Sphere);let I=new L8.Mesh(L,J);$.add(I),M.push(I),K+=q}let _=Q();_.boundingBox=M.reduce((U,q)=>U.union(q.geometry.boundingBox),new L8.Box3),_.boundingSphere=_.boundingBox.getBoundingSphere(new L8.Sphere);let B=new L8.Mesh(_,J);return B.visible=!1,$.add(B),{setWide(U){if(B.visible===U)return;B.visible=U;for(let q of M)q.visible=!U}}}var M0=null;function q5($){M0=$}function s8($,J){if(!M0){J();return}let X=!1,W=()=>{if(!X)X=!0,J()};M0($).then(W,W)}var r8=-1,p3=-0.5,T5=2.5;var R5="art/tsinghua/";async function g3($){return p2(R5+$+".json",{options:{cache:"no-cache"},fetcher:U8})}async function S5(){await g8;let[$,J,X]=await Promise.all([p2(R5+"street-mesh.bin.gz",{read:"blob"}),g3("field-lines"),g3("oneway")]),W=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(W.length%7)throw Error("Incomplete regional pavement mesh");return{packed:W,lines:J,directions:X}}function j5($,J,X,W){let F=new g2.Group,Y=new Map,V=null,Q=!1,M=()=>new g2.BufferGeometry().setAttribute("position",new g2.Float32BufferAttribute([],3)),D=2,O={value:0},K=new g2.Vector2,_=new g2.MeshBasicMaterial({color:14737102,side:g2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,transparent:!0,depthWrite:!1,blending:g2.CustomBlending,blendEquation:g2.AddEquation,blendSrc:g2.SrcAlphaFactor,blendDst:g2.OneMinusSrcAlphaFactor,blendSrcAlpha:g2.ZeroFactor,blendDstAlpha:g2.OneFactor});_.onBeforeCompile=(L)=>{L.uniforms.linePixel=O,L.vertexShader=L.vertexShader.replace("void main() {",`attribute vec3 across;uniform float linePixel;varying float vCover;
void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float hw=length(across),need=.5*${D.toFixed(2)}*linePixel;vCover=1.;
        if(hw>0. && hw<need){transformed+=across*(need/hw-1.);vCover=hw/need;}`),L.fragmentShader=L.fragmentShader.replace("void main() {",`varying float vCover;
void main() {`).replace("vec4 diffuseColor = vec4( diffuse, opacity );","vec4 diffuseColor = vec4( diffuse, opacity*vCover );")};let B=new g2.Mesh(M(),_);B.onBeforeRender=(L,j,I)=>{if(!I.isOrthographicCamera){O.value=0;return}let E=L.getRenderTarget(),k=E?E.height:L.getDrawingBufferSize(K).y;O.value=(I.top-I.bottom)/I.zoom/Math.max(1,k)};let U=new g2.Mesh(M(),new g2.MeshBasicMaterial({color:16772013,side:g2.DoubleSide}));U.visible=!1,F.add(U),$.add(F,B),Promise.all([X,i8()]).then(([L])=>X3(()=>q(L))).catch((L)=>console.error("Regional streets",L));function q({packed:L,lines:j,directions:I}){let E=new g2.ShaderMaterial({uniforms:J.thematic,side:g2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${K8}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let S=0;S<L.length;S+=7){let d=L[S+6],b=Math.floor(L[S]/24000)+","+Math.floor(L[S+1]/24000);if(!Y.has(b))Y.set(b,{pos:[],kind:[]});let a=Y.get(b);for(let H1=0;H1<3;H1++){let i=L[S+H1*2]/100,p=L[S+H1*2+1]/100,g=d===1?0.19:d===2?0.11:d===3?0.13:0.23+(d-4)*0.035;a.pos.push(i,J.height(i,p)+g,p),a.kind.push(d)}}if(Y.size)V=w3(F,E,[...Y.values()].map((S)=>({position:S.pos,roadType:S.kind})),{position:3,roadType:1}),V.setWide(Q),F.traverse((S)=>{if(S.isMesh)S.renderOrder=p3});let k=[],R=[];for(let S of j)for(let d=1;d<S.length;d++){let C=function($1,K1){let N1=b[0]+(a[0]-b[0])*$1+i*K1,U1=b[1]+(a[1]-b[1])*$1+p*K1;return[N1,J.height(N1,U1)+0.06,U1]},b=S[d-1],a=S[d],H1=Math.hypot(a[0]-b[0],a[1]-b[1]);if(H1<0.01)continue;let i=(a[1]-b[1])*0.09/H1,p=(b[0]-a[0])*0.09/H1,g=Math.ceil(H1/3);for(let $1=0;$1<g;$1++){let K1=$1/g,N1=($1+1)/g;for(let U1 of[C(K1,-1),C(N1,-1),C(N1,1),C(K1,-1),C(N1,1),C(K1,1)])k.push(...U1);for(let U1 of[-1,-1,1,-1,1,1])R.push(i*U1,0,p*U1)}}B.geometry.dispose(),B.geometry=new g2.BufferGeometry,B.geometry.setAttribute("position",new g2.Float32BufferAttribute(k,3)),B.geometry.setAttribute("across",new g2.Float32BufferAttribute(R,3));let A=[];for(let[S,d,b,a]of I)for(let[H1,i]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let p=S+H1*b-i*a,g=d+H1*a+i*b;A.push(p,J.height(p,g)+0.53,g)}U.geometry.dispose(),U.geometry=new g2.BufferGeometry,U.geometry.setAttribute("position",new g2.Float32BufferAttribute(A,3)),W()}return{roads:F,sports:B,guide:U,setWide(L){Q=L,V?.setWide(L)}}}import*as J8 from"three";var z5=1.5,H7=0.55,x8=0.85,L3=1.5;function N7($){let J=new DataView($),X=J.getInt32(0,!0),W=[],F=4;for(let Y=0;Y<X;Y++){let V=J.getUint16(F,!0),Q=J.getUint8(F+2),M=J.getUint8(F+3),D=J.getUint8(F+4),O=J.getUint8(F+5)/8;F+=6;let K=J.getInt32(F,!0),_=J.getInt32(F+4,!0);F+=8;let B=[[K/4,_/4]];for(let q=1;q<V;q++)K+=J.getInt16(F,!0),_+=J.getInt16(F+2,!0),F+=4,B.push([K/4,_/4]);let U=new Uint8Array($,F,V-1).slice();F+=V-1,W.push({points:B,cls:Q,lanes:M,oneway:D&1,layer:D>>1&7,over:D>>4&1,inner:D>>5&1,link:D>>6&1,half:O,marks:U})}for(let Y=J.getInt32(F,!0),V=F+4;Y>0;Y--){let Q=W[J.getInt32(V,!0)],M=Q.points.length;V+=4,Q.lift=Array.from({length:M},(D,O)=>J.getUint16(V+2*O,!0)/100),V+=2*M,Q.edges=new Uint8Array($,V,M-1),V+=M-1}return W}async function k5(){await g8;let $=await p2("art/environment/city-streets.bin.gz",{read:"blob"});return N7(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function w5($,J,X,W,F,Y,V=Y){let Q={...W.thematic,viewport:{value:new J8.Vector2(1,1)},depthScale:{value:0.0001}},M=new J8.ShaderMaterial({uniforms:Q,side:J8.DoubleSide,vertexShader:`
    uniform vec2 viewport;
    attribute vec2 miter;attribute vec4 road;attribute vec3 meta;
    varying vec3 p;varying vec2 lateral;varying vec3 info;varying float along,mark;
    void main(){
      float hw=road.x,side=road.y;
      vec3 m=vec3(miter.x,0.,miter.y);
      vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(position+m,1.);
      // Pixels per metre across the road (the miter vector is ≥ 1 m long): the ribbon is the
      // carriageway plus a margin of ${z5} px for the fragment shader's box filter.
      float ppm=max(length((b.xy/b.w-a.xy/a.w)*viewport*.5),1e-4);
      float reach=hw+${z5}/ppm;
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
    }`}),D=new J8.Mesh(new J8.BufferGeometry,M);D.frustumCulled=!1,D.visible=!1;let O={position:[],normal:[]},K=new J8.Mesh(new J8.BufferGeometry,new J8.ShaderMaterial({uniforms:Q,side:J8.DoubleSide,vertexShader:`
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
    }`}));K.layers.enable(2),K.visible=!1,$.add(K),K.onBeforeRender=(L,j,I)=>{if(I.layers.mask===4&&I.matrixWorld.elements[9]>0.9999)K.geometry.setDrawRange(0,0)},K.onAfterRender=()=>K.geometry.setDrawRange(0,1/0);let _=new J8.Vector2;D.onBeforeRender=(L,j,I)=>{L.getDrawingBufferSize(_);let E=L.getRenderTarget();if(E)_.set(E.width,E.height);Q.viewport.value.copy(_),Q.depthScale.value=0.2/Math.max(1,I.far-I.near)},$.add(D),Promise.all([F,i8()]).then(([L])=>X3(()=>B(L))).catch((L)=>console.error("City streets",L));function B(L){let[j,I,E,k]=X,R=[],A=[],S=[],d=[],b=[],a=new Map,H1=(g)=>g.join();for(let g of L)if(g.lift)for(let[C,$1,K1]of[[g.points[0],g.points[1],1],[g.points.at(-1),g.points.at(-2),-1]]){let N1=Math.hypot($1[0]-C[0],$1[1]-C[1]),U1=H1(C);if(!a.has(U1))a.set(U1,[]);a.get(U1).push({r:g,dir:[($1[0]-C[0])*K1/N1,($1[1]-C[1])*K1/N1]})}let i=(g,C,$1)=>{let K1=g.lift&&(a.get(H1(C))||[]).filter((N1)=>N1.r!==g&&N1.r.half===g.half&&N1.dir[0]*$1[0]+N1.dir[1]*$1[1]>0.8);return K1?.length===1?K1[0].dir:null};for(let g of L){let C=[],$1=[];for(let m=1;m<g.points.length;m++){let[x,c]=g.points[m-1],[R1,M1]=g.points[m],a1=Math.hypot(R1-x,M1-c),B2=Math.max(x,R1)>j-50&&Math.min(x,R1)<E+50&&Math.max(c,M1)>I-50&&Math.min(c,M1)<k+50,t1=g.lift?1:Math.max(1,Math.ceil(a1/(B2?12:400)));for(let X2=m===1?0:1;X2<=t1;X2++)if(C.push([x+(R1-x)*X2/t1,c+(M1-c)*X2/t1]),X2>0)$1.push(g.marks[m-1])}if(C.length<2)continue;let K1=[0];for(let m=1;m<C.length;m++)K1.push(K1[m-1]+Math.hypot(C[m][0]-C[m-1][0],C[m][1]-C[m-1][1]));let N1=C.map(([m,x])=>J(m,x)),U1=new Float32Array(C.length);for(let m=1;m<C.length;m++){let[x,c]=C[m-1],[R1,M1]=C[m],a1=K1[m]-K1[m-1],B2=Math.ceil(a1/3),t1=0;if(a1<60)for(let X2=1;X2<B2;X2++){let $2=X2/B2;t1=Math.max(t1,J(x+(R1-x)*$2,c+(M1-c)*$2)-(N1[m-1]+(N1[m]-N1[m-1])*$2))}U1[m-1]=Math.max(U1[m-1],t1),U1[m]=Math.max(U1[m],t1)}if(g.lift)for(let m=0;m<C.length;m++)N1[m]+=g.lift[m],U1[m]*=Math.max(0,1-2*g.lift[m]);let B1=g.half,P1=(m,x)=>{let c=x[0]-m[0],R1=x[1]-m[1],M1=Math.hypot(c,R1)||1;return[c/M1,R1/M1]},u=P1(C[0],C[1]),V1=P1(C.at(-2),C.at(-1)),G1=[],w1=C.length-1,c1=i(g,C[0],u),V2=i(g,C[w1],V1),K2=(m,x)=>g.lift&&g.lift[m]>0.3?(N1[m]+U1[m]-N1[x]-U1[x])/Math.max(1,Math.abs(K1[m]-K1[x]))*B1-0.03:0;G1.push([C[0][0]-u[0]*B1,C[0][1]-u[1]*B1,N1[0]+U1[0]+K2(0,1),-u[1],u[0],-B1]);for(let m=0;m<=w1;m++){let x=m?P1(C[m-1],C[m]):c1||u,c=m<w1?P1(C[m],C[m+1]):V2||V1,R1=-(x[1]+c[1]),M1=x[0]+c[0],a1=Math.hypot(R1,M1);if(a1<0.001)R1=-x[1],M1=x[0];else R1/=a1,M1/=a1;let B2=Math.max(0.5,R1*-x[1]+M1*x[0]);G1.push([C[m][0],C[m][1],N1[m]+U1[m],R1/B2,M1/B2,K1[m]])}G1.push([C[w1][0]+V1[0]*B1,C[w1][1]+V1[1]*B1,N1[w1]+U1[w1]+K2(w1,w1-1),-V1[1],V1[0],K1[w1]+B1]);for(let m=1;m<G1.length;m++){if(m===1&&c1||m===G1.length-1&&V2)continue;let x=m===1||m===G1.length-1?0:$1[m-2],c=R.length/3;for(let[R1,M1,a1,B2,t1,X2]of[G1[m-1],G1[m]])for(let $2 of[-1,1])R.push(R1,a1,M1),A.push(B2,t1),S.push(g.half,$2,X2,x),d.push(g.lanes,g.oneway,g.cls+4*g.layer+32*(g.over||g.inner)+64*g.link);b.push(c,c+1,c+2,c+1,c+3,c+2)}if(g.lift)q(g,G1)}let p=D.geometry;if(p.setAttribute("position",new J8.Float32BufferAttribute(R,3)),p.setAttribute("miter",new J8.Float32BufferAttribute(A,2)),p.setAttribute("road",new J8.Float32BufferAttribute(S,4)),p.setAttribute("meta",new J8.Float32BufferAttribute(d,3)),p.setIndex(b),O.position.length){let g=K.geometry;g.setAttribute("position",new J8.Float32BufferAttribute(O.position,3)),g.setAttribute("normal",new J8.Float32BufferAttribute(O.normal,3)),g.computeBoundingSphere(),K.visible=!0}D.visible=!0,V(),Y()}function U(L,j,I,E,k){for(let R of[L,j,I,j,E,I])O.position.push(...R),O.normal.push(...k)}function q(L,j){let I=(A,S,d)=>{let b=j[A+1];return[b[0]+b[3]*S,d,b[1]+b[4]*S]},E=(A)=>j[A+1][2],k=L.layer>0,R=L.half+H7;for(let A=0;A<L.edges.length;A++){let S=L.edges[A],d=E(A),b=E(A+1);if(Math.max(L.lift[A],L.lift[A+1])<0.3)continue;let a=S&1?-R:-L.half,H1=S&2?R:L.half;if(U(I(A,a,d-0.06),I(A,H1,d-0.06),I(A+1,a,b-0.06),I(A+1,H1,b-0.06),[0,1,0]),k)U(I(A,a,d-L3),I(A,H1,d-L3),I(A+1,a,b-L3),I(A+1,H1,b-L3),[0,-1,0]);for(let[i,p]of[[1,-1],[2,1]]){if(!(S&i))continue;let g=[j[A+1][3]*p,0,j[A+1][4]*p],C=Math.hypot(g[0],g[2]);g[0]/=C,g[2]/=C;let $1=(R-0.35)*p,K1=R*p,N1=(P1,u)=>{if(k)return u-L3;let V1=I(P1,K1,0);return Math.min(u,J(V1[0],V1[2]))-0.5};U(I(A,$1,d+x8),I(A,K1,d+x8),I(A+1,$1,b+x8),I(A+1,K1,b+x8),[0,1,0]),U(I(A,K1,d+x8),I(A,K1,N1(A,d)),I(A+1,K1,b+x8),I(A+1,K1,N1(A+1,b)),g),U(I(A,$1,d+x8),I(A,$1,d-0.06),I(A+1,$1,b+x8),I(A+1,$1,b-0.06),[-g[0],0,-g[2]]);let U1=[j[A+2][0]-j[A+1][0],0,j[A+2][1]-j[A+1][1]],B1=Math.hypot(U1[0],U1[2]);if(!(A&&L.edges[A-1]&i))U(I(A,$1,d+x8),I(A,K1,d+x8),I(A,$1,d-0.06),I(A,K1,d-0.06),[-U1[0]/B1,0,-U1[2]/B1]);if(!(L.edges[A+1]&i))U(I(A+1,$1,b+x8),I(A+1,K1,b+x8),I(A+1,$1,b-0.06),I(A+1,K1,b-0.06),[U1[0]/B1,0,U1[2]/B1])}if(S&4){let i=d-L3,p=j[A+1],g=[p[3],p[4]],C=[g[1],-g[0]],$1=(N1,U1,B1,P1)=>{let u=(V1,G1,w1)=>[p[0]+g[0]*(N1+V1*U1)+C[0]*G1*0.6,w1,p[1]+g[1]*(N1+V1*U1)+C[1]*G1*0.6];for(let[V1,G1]of[[1,0],[-1,0],[0,1],[0,-1]]){let w1=V1?[V1,-1]:[-1,G1],c1=V1?[V1,1]:[1,G1];U(u(...w1,B1),u(...c1,B1),u(...w1,P1),u(...c1,P1),[g[0]*V1+C[0]*G1,0,g[1]*V1+C[1]*G1])}},K1=J(p[0],p[1])-1;$1(0,L.half*0.75,i-0.9,i);for(let N1 of L.half>4.5?[-L.half*0.5,L.half*0.5]:[0])$1(N1,0.6,K1,i-0.9)}}}return{mesh:D,decks:K}}import*as n1 from"three";function W7($,J,X,W,F){let Y=document.createElement("canvas");Y.width=Y.height=$*2;let V=Y.getContext("2d");if(!V)return"none";V.scale(2,2),V.lineCap="round";let Q=X==="rain"||X==="mixed"||X==="hail",M=Q?J?14800:10500:J?22500:16500,D=Math.round($*$*W/M),O=Math.ceil(Math.sqrt(D)),K=Math.ceil(D/O);for(let _=0;_<D;_++){let B=(_%O+0.09+Math.random()*0.82)*$/O,U=(Math.floor(_/O)+0.12+Math.random()*0.7)*$/K,q=0.65+Math.random()*0.35;if(V.globalAlpha=q,V.beginPath(),X==="rain"||Q&&_%3!==0){let L=(J?10:6)*q;V.moveTo(B,U),V.lineTo(B+L*0.16,U+L),V.lineWidth=J?1.1:0.9,V.strokeStyle=J?"#eaf3f986":F?"#bdd6e85c":"#cbdce672",V.stroke()}else V.arc(B,U,(X==="grains"||X==="hail"?1.1:J?1.9:1.25)*q,0,2*Math.PI),V.fillStyle=J?"#fffef0ec":"#dfecf5bb",V.fill()}return"url("+Y.toDataURL()+")"}function g5($,J){let X=$.querySelector(".sky-wash"),W=matchMedia("(prefers-reduced-motion: reduce)"),F=new Map,Y="clear",V=!1,Q=!1,M=!0;function D(){let{particles:O,rain:K,snow:_}=W3[Y],B=M&&!V&&!document.hidden&&!W.matches&&O&&$.isConnected;if(B){let U=Y+(Q?"-night":"");if(J.dataset.tile!==U){if(!F.has(U))F.set(U,[331,463].map((j,I)=>W7(j,I===1,O,(O==="rain"?0.75:0.45)+3.6*Math.max(K*K,_*_),Q)));let[q,L]=F.get(U);J.style.setProperty("--far-particles",q),J.style.setProperty("--near-particles",L),J.dataset.tile=U,J.dataset.weather=["rain","hail"].includes(O)?"rain":"snow",J.dataset.heavy=String(_>0.8)}}J.hidden=!B}return document.addEventListener("visibilitychange",D),W.addEventListener("change",D),{update(O,K,_,B){Y=O,Q=K<0.35,M=B,X.hidden=!B;let U=W3[O],q=U.cloud>0.3||U.haze>0.7||U.snow>0.15||U.rain>0.25,L=(k,R,A)=>{return k=Math.min(1,Math.max(0,(k-R)/(A-R))),k*k*(3-2*k)},j=1-L(_,4,16),I=1-L(_,-4,0.5),E=1-L(_,-9,-4);X.dataset.tone=q&&!Q?U.snow>0.15?"snow":U.haze>0.7?"fog":U.rain>0.25?"rain":"cloud":"sky";for(let[k,R]of[["--golden",j],["--blue",I],["--night",q?1:E]])X.style.setProperty(k,R.toFixed(3));D()},suspend(){V=!0,D()},resume(){V=!1,D()}}}var u2=n1.MathUtils.smoothstep,M7=[0.96,0.97,1.04],U7=[0.9,0.9,0.92],G7={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},D7=new n1.Vector3;function v5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function x5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var U3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function I7($){let J=V0($),{alt:X}=$,W=1+0.6*(1-u2(X,2,12))*(1-u2(-X,1.5,7));if(W>1){for(let _ of["sky","ground"])J[_]=J[_].map((B)=>B*W);J.beam=J.beam.map((_)=>_*(1+(W-1)*0.5))}let F=u2(X,3,14);if(F<=0)return b5(J,$);let Y=V0({...$,alt:Math.max(X,55),daylight:1}),V=U3(J.beam),Q=U3(Y.beam);if(V>0.0001&&Q>0.0001)J.beam=J.beam.map((_,B)=>_+(Y.beam[B]*V/Q-_)*0.85*F);let M=(_)=>U3(_.beam)*Math.max(0,Math.sin(X*Math.PI/180))+U3(_.sky),D=Math.max(0,Math.sin(55*Math.PI/180)),O=U3(Y.beam)*D+U3(Y.sky),K=1+(Math.min(1.25,Math.max(1,Math.sqrt(O/Math.max(0.05,M(J)))))-1)*F;for(let _ of["beam","sky","ground"])J[_]=J[_].map((B)=>B*K);return b5(J,$)}var A3=($,J,X)=>$.map((W,F)=>W+(J[F]-W)*X);function b5($,{alt:J,cloud:X,rain:W,snow:F,haze:Y}){let V=Math.max(0,1-X*1.6)*Math.max(0,1-W*2)*Math.max(0,1-F*2)*(1-0.5*Y),Q=u2(J,-8,-3.5)*(1-u2(J,9,22))*V;if(Q<=0)return $;let M=Math.min(1,Math.max(0,(J-0.5)/14)),D=[1,0.56+0.35*M,0.27+0.5*M**1.3],O=U3(D),K=(1+0.32*u2(J,0,8))*u2(J,-1,3)*(1-X*0.94),_=D.map((q)=>q/O*K),B=A3(A3([0.38,0.46,0.64],[0.44,0.46,0.55],u2(J,-2.5,0.5)),[0.36,0.41,0.52],u2(J,1,6)),U=B.map((q,L)=>q*[0.66,0.63,0.55][L]+_[L]*0.2*[1,0.93,0.8][L]);return{beam:A3($.beam,_,Q),sky:A3($.sky,B,Q),ground:A3($.ground,U,Q)}}function _7({alt:$,cloud:J,rain:X,snow:W,haze:F}){let Y=Math.max(0,1-J*1.6)*Math.max(0,1-X*2)*Math.max(0,1-W*2),V=u2($,-3.5,0.5)*(1-u2($,7,18))*Y*(1+0.6*F);return A3([1,0.55,0.3],[1,0.78,0.52],u2($,-2,10)).map((Q)=>Q*V*(0.1+0.06*(1-u2($,2,9))))}function y5($,J,X,W,F,Y,V,Q,M){let D=g5(Q("view"),Q("precipitation")),O=v3(),K=O.date,_=O.minutes,B="clear",U=!0,q=!0,L=!0,j=null,I,E=null,k=0,R=!0,A=0,S=null,d=!1,b="campus-weather-beijing-v2";try{let Z1=JSON.parse(localStorage.getItem(b));if(Z1)S=G0(Z1)}catch{}let a=39.992,H1=116.304,i="",p,g,C="",$1=-1,K1=new n1.Color,N1=new n1.Color(2898514),U1=new n1.Color(15197654),B1=new n1.Color(11197178),P1=new n1.Color(14411241),u=new n1.Color(13547952),V1=new n1.Color(14861988),G1=new n1.Color(4874902),w1=new n1.Color,c1=()=>Math.min(b2().shadowSize,J.capabilities.maxTextureSize),V2=c1(),K2=new n1.WebGLRenderTarget(V2,V2,{minFilter:n1.NearestFilter,magFilter:n1.NearestFilter,generateMipmaps:!1}),m=new n1.OrthographicCamera;m.layers.set(2);let x=new n1.MeshDepthMaterial({depthPacking:n1.RGBADepthPacking,side:n1.DoubleSide}),c=Z5(J,g1,x);H8(()=>{L=!0,Y()});let R1=new n1.Color(16777215),M1=new n1.Vector3(760,0,-900),a1=new n1.DataTexture(new Uint8Array([255,255,255,255]),1,1);a1.needsUpdate=!0;let B2=Q("view").querySelector(".sky-wash"),t1,X2=[],$2=[],J2=0,W2=1,X1=!1,_1="",t,f1=new n1.Vector3;for(let Z1 of[W.bounds[0],W.bounds[2]])for(let L1 of[W.bounds[1],W.bounds[3]])for(let G of[-20,150])X2.push(new n1.Vector3(Z1,G,L1));g1.envShadow.value=K2.texture,g1.envMapSize.value=V2,g1.envShadowNear.value=a1;let Q2=new n1.OrthographicCamera;Q2.layers.set(2);let e1=()=>b2().shadowSize>=2048?Math.min(b2().shadowSize,J.capabilities.maxTextureSize):0,H2=null,O2="",N2=0,H=!1,P=[],r=200,o=new n1.Matrix4,h=0,n=0,q1=250,C1=[],W1=!1,D1=!1,r1=!1,E1=0,o1="",R2=new n1.Scene,O1=new n1.OrthographicCamera(-1,1,1,-1,0,1),N=new n1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});R2.add(new n1.Mesh(new n1.PlaneGeometry(2,2),N)),R2.children[0].frustumCulled=!1;let w=[],f=!1,v=0,e=(Z1,L1)=>new n1.WebGLRenderTarget(Z1,L1,{minFilter:n1.NearestFilter,magFilter:n1.NearestFilter,generateMipmaps:!1});function I1(Z1,L1){let G=w.findIndex((T)=>T.width===Z1&&T.height===L1);return G>=0?w.splice(G,1)[0]:e(Z1,L1)}function v1(Z1){w.push(Z1);while(w.length>3)w.shift().dispose()}function Y1(){if(!f||J.getContext().isContextLost())return;let Z1=[K2.width,e1(),b2().ambientOcclusion?1024:0].filter(Boolean),L1=J.getRenderTarget();for(let G of Z1){if(w.filter((y)=>y.width===G).length+C1.filter((y)=>y.staging.width===G).length>=Z1.filter((y)=>y===G).length)continue;let T=e(G,G);J.setRenderTarget(T),J.clear(),v1(T)}J.setRenderTarget(L1),J.getContext().flush()}function J1(Z1,L1){if(!W1){for(let T=C1.length-1;T>=0;T--)if(C1[T].into===Z1)v1(C1[T].staging),C1.splice(T,1);L1(Z1);return}let G=C1.find((T)=>T.into===Z1);if(!G)G={into:Z1,staging:I1(Z1.width,Z1.height)},C1.push(G);G.elapsed=0,G.last=void 0,L1(G.staging)}function k1(){if(!C1.length)return;let Z1=performance.now(),L1=J.getRenderTarget(),G=J.autoClear;J.autoClear=!1;for(let T=C1.length-1;T>=0;T--){let y=C1[T],l=Math.min(1,O3(y,Z1,q1)/q1);if(N.uniforms.source.value=y.staging.texture,N.uniforms.level.value=l,J.setRenderTarget(y.into),J.render(R2,O1),l>=1)v1(y.staging),C1.splice(T,1)}if(J.setRenderTarget(L1),J.autoClear=G,C1.length&&!E1)E1=requestAnimationFrame(()=>{E1=0,Y()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:C1.length,near:O2,region:_1,texel:g1.envShadowTexel.value,fade:g1.envNearInfo.value.w});let T1=new n1.Vector3,y1=new n1.Vector3,m1=new n1.Vector3,S1=new n1.Vector3;H8(()=>{let Z1=e1();if(H2&&H2.width!==Z1)H2.dispose(),H2=null,O2="",g1.envNearInfo.value.z=0,g1.envShadowNear.value=a1,Y();let L1=c1();if(f=!1,L1===K2.width)return;K2.setSize(L1,L1),g1.envMapSize.value=L1,L=!0,Y()});let A1=null,h1=null;function T2(){A1??=g8.then(()=>Promise.all([V8("art/environment/lamps.webp?v=2"),i2()])).then(([Z1])=>{Z1.format=n1.RedFormat,g1.envLampMap.value=Z1,Y()},(Z1)=>{A1=null,console.warn("Lamp map",Z1)})}let[G2,i1,E2,_2]=W.bounds;g1.envLampBounds.value.set(G2,i1,E2-G2,_2-i1);let L2=new n1.BufferGeometry;L2.setAttribute("position",new n1.Float32BufferAttribute(W.lamps.flatMap(([Z1,L1])=>[Z1,F(Z1,L1)+5.2,L1]),3));let Y2=new n1.Points(L2,new n1.ShaderMaterial({uniforms:g1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.+projectionMatrix[1][1]*200.,2.,8.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.70,.42),vec3(1.,.88,.68),core),envDark*(.60-.545*smoothstep(300.,1500.,envSpan))*(.70*core+.26*glow));}"}));$.add(Y2);function i2(){return p2("art/environment/city-lamps.json").then(({lamps:Z1})=>{let L1=new n1.BufferGeometry;L1.setAttribute("position",new n1.Float32BufferAttribute(Z1.flatMap(([T,y])=>[T,F(T,y)+5.2,y]),3));let G=Y2.material.clone();G.uniforms=g1,G.vertexShader=G.vertexShader.replace("clamp(2.+projectionMatrix[1][1]*200.,2.,8.)","clamp(2.+projectionMatrix[1][1]*110.,2.,5.)"),G.fragmentShader=G.fragmentShader.replace("gl_FragColor=vec4(","gl_FragColor=vec4(1.,1.,1.,.6)*vec4("),h1=new n1.Points(L1,G),h1.visible=Y2.visible,$.add(h1),Y()})}function A2(){g=U0(K,_,a,H1);let Z1=K+" "+a.toFixed(3)+" "+H1.toFixed(3);if(Z1!==i)i=Z1,p=f5(K,a,H1),Q("env-transit").textContent="太阳正午 "+M3(p[2])+"　高度 "+U0(K,p[2],a,H1).apparent.toFixed(1)+"°";let L1=g.apparent,G=u2(L1,-8,5),T=1-u2(L1,1,29),y=W3[B],l=E??y.cloud,F1=y.rain,x1=y.snow,u1=y.haze;if(j){let h2=u2(performance.now()-j.start,0,6000);if(l=n1.MathUtils.lerp(j.from.x,l,h2),F1=n1.MathUtils.lerp(j.from.y,F1,h2),x1=n1.MathUtils.lerp(j.from.z,x1,h2),u1=n1.MathUtils.lerp(j.from.w,u1,h2),clearTimeout(I),h2<1&&M()&&!document.hidden)I=setTimeout(A2,450);else j=null}if(R&&Number.isFinite(S?.bearing)&&Number.isFinite(S.wind)){let h2=S.bearing*Math.PI/180;g1.envWind.value.set(-Math.sin(h2),Math.cos(h2),S.wind)}else g1.envWind.value.set(0.86,0.51,2.5);let F2=u2(L1,4,35),s1=(Date.parse(K+"T12:00Z")-Date.parse(K.slice(0,4)+"-01-01T12:00Z"))/86400000+1,D2=s1>=355||s1<=46;g1.envIce.value=Number(D2||!R&&B==="heavySnow");let j2=I7({alt:L1,cloud:l,rain:F1,snow:x1,haze:u1,day:s1,twilight:G,daylight:F2});g1.envSun.value.fromArray(g.direction),g1.envBeam.value.fromArray(j2.beam),g1.envSky.value.fromArray(j2.sky),g1.envGround.value.fromArray(j2.ground),g1.envGlow.value.fromArray(_7({alt:L1,cloud:l,rain:F1,snow:x1,haze:u1}));let C2=u2(L1,-6,-1.5)*(1-u2(L1,2,9))*(1-l*0.82)*(1-u1*0.6);if(g1.envSky.value.x+=0.045*C2,g1.envSky.value.y+=0.012*C2,g1.envDark.value=1-u2(L1,-6,-0.5),g1.envDark.value>0.01)T2();let S2=1-u2(L1,-9,-2);if(S2>0)for(let[h2,d1]of[["envSky",M7],["envGround",U7]])g1[h2].value.set(...g1[h2].value.toArray().map((w2,P8)=>w2*(1-(1-d1[P8])*S2)));D.update(B,G,L1,q),Q("view").parentElement.classList.toggle("night-ui",q&&L1<-1.5),g1.envWeather.value.set(l,F1,x1,u1);let n2=(Date.parse(K+"T12:00Z")-Date.parse(K.slice(0,4)+"-01-01T12:00Z"))/86400000+1,I8=u2(n2,68,114)*(1-u2(n2,285,325)),r2=u2(n2,64,90)*(1-u2(n2,99,135)),F8=u2(n2,245,295)*(1-u2(n2,306,331));g1.envPhenology.value.set(I8,r2,F8,1-I8),X.season(I8,n2),K1.copy(N1).lerp(B1,G).lerp(u,C2*0.53).lerp(P1,l*0.8*G);let N8=Math.max(0,1-l*1.6)*Math.max(0,1-F1*2)*Math.max(0,1-x1*2)*(1-0.5*u1);if(N8>0)w1.copy(N1).lerp(G1,u2(L1,-9,-4)).lerp(V1,u2(L1,-4,0.5)).lerp(B1,u2(L1,8,22)).lerp(P1,l*0.8*G),K1.lerp(w1,N8);if($.background=q?K1:U1,g1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),Y2.visible=q&&g1.envDark.value>0.04,h1)h1.visible=Y2.visible;Q("env-date-value").textContent=K,Q("env-time-value").textContent=M3(_),Q("env-date").value=K,Q("env-time").value=M3(_),Q("env-slider").value=_,Q("env-weather").value=R?"auto":B;for(let h2 of document.querySelectorAll("#env-weather-chips button"))h2.setAttribute("aria-pressed",String(h2.dataset.value===(R?"auto":B)));Q("env-slider").style.setProperty("--progress",_/1439*100+"%"),Q("env-live").setAttribute("aria-pressed",String(U)),Q("env-sun").textContent="太阳高度 "+g.apparent.toFixed(1)+"°　方位 "+g.azimuth.toFixed(1)+"°",Q("env-events").textContent="日出 "+M3(p[0])+"　日落 "+M3(p[1]),Q("env-shadow-length").textContent=L1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(L1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let j8=q?Math.min(1,0.6+0.4*G):1;if($1!==j8)$1=j8,$.traverse((h2)=>{if(h2.material?.isMeshBasicMaterial)h2.material.userData.dayColor??=h2.material.color.clone(),h2.material.color.copy(h2.material.userData.dayColor).multiplyScalar(j8**2)});let E8=[K,_,Math.round(H1*10),Math.round(a*10),I8,q].join("/");L=L||E8!==C,C=E8,Y()}function m2(Z1=!1){let L1=q&&g.apparent>0;if(Z1){if(L||H||D1||C1.length||L1&&X.version!==N2)Y();return}g1.envShadowOn.value=L1?1:0;let G=q&&b2().ambientOcclusion&&$2.length>0&&J2<=1280;g1.envAO.value=G&&X1?W2:0,W1=!1;let T=!r1||performance.now()-h>r&&!L;if(L1&&X.version!==N2)if(N2=X.version,W1=T,g1.envNearInfo.value.z>0)O2="";else H=!0;if(D1&&!L)D1=!1,W1=T,L=H=!0;else if(L)D1=!1;if((L||H)&&(L1||G)){let y=L;if(L=!1,H=!1,G&&y){let l=W1&&X1;c.render($,$2,1024,l?J1:void 0),X1=!0,g1.envAO.value=W2}if(L1)l2(),O2=""}if(L1)v2();else g1.envNearInfo.value.z=0;if(W1=!1,k1(),!f&&L1)f=!0,setTimeout(()=>(globalThis.requestIdleCallback||setTimeout)(Y1,{timeout:3000}),4000)}function A8(Z1,L1){let{background:G,overrideMaterial:T}=$,y=J.getRenderTarget();$.background=R1,$.overrideMaterial=x;let l=X.group;if(l)l.visible=!1;if(J.setRenderTarget(Z1),J.render($,L1),l)l.visible=!0;$.overrideMaterial=T;let F1=g1.envShadow.value,x1=g1.envShadowNear.value;g1.envShadow.value=a1,g1.envShadowNear.value=a1,X.renderShadow?.(J,$,L1),g1.envShadow.value=F1,g1.envShadowNear.value=x1,J.setRenderTarget(y),$.background=G}function v2(){let Z1=e1(),L1=1/0,G=-1/0,T=1/0,y=-1/0;for(let D2 of P)T1.copy(D2).applyMatrix4(m.matrixWorldInverse),L1=Math.min(L1,T1.x),G=Math.max(G,T1.x),T=Math.min(T,T1.y),y=Math.max(y,T1.y);let l=P.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(G-L1,y-T)))):1/0,F1=Z1>0?l/Z1/g1.envShadowTexel.value:1;if(F1>=0.75){g1.envNearInfo.value.z=0;return}g1.envNearInfo.value.w=u2(Math.log(0.75/F1),0,Math.log(1.875));let x1=l/8,u1=Math.round((L1+G)/2/x1)*x1,F2=Math.round((T+y)/2/x1)*x1,s1=l+"/"+u1+"/"+F2;if(s1!==O2||!H2){let D2=s1===o1&&H2;if(!H2)H2=new n1.WebGLRenderTarget(Z1,Z1,{minFilter:n1.NearestFilter,magFilter:n1.NearestFilter,generateMipmaps:!1});O2=o1=s1,Q2.position.copy(m.position),Q2.quaternion.copy(m.quaternion),Q2.updateMatrixWorld(),Object.assign(Q2,{left:u1-l/2,right:u1+l/2,bottom:F2-l/2,top:F2+l/2,near:m.near,far:m.far}),Q2.updateProjectionMatrix(),g1.envNearMatrix.value.multiplyMatrices(Q2.projectionMatrix,Q2.matrixWorldInverse),g1.envShadowNear.value=a1,g1.envNearInfo.value.z=0;let j2=W1;W1=W1&&Boolean(D2),J1(H2,(C2)=>A8(C2,Q2)),W1=j2,g1.envShadowNear.value=H2.texture,g1.envNearInfo.value.x=Z1}g1.envNearInfo.value.z=1}function l2(){f1.copy(g1.envSun.value),m.position.copy(M1).addScaledVector(g1.envSun.value,6200),m.lookAt(M1),m.updateMatrixWorld();let Z1=new n1.Box3().setFromPoints(($2.length?$2:X2).map((y)=>y.clone().applyMatrix4(m.matrixWorldInverse))),L1=Math.max(Z1.max.x-Z1.min.x,Z1.max.y-Z1.min.y,1)*1.01/K2.width+4/K2.width,G=Math.floor((Z1.min.x-2)/L1)*L1,T=Math.floor((Z1.min.y-2)/L1)*L1;Object.assign(m,{left:G,right:G+L1*K2.width,bottom:T,top:T+L1*K2.height,near:Math.max(0.1,-Z1.max.z-5),far:-Z1.min.z+5}),m.updateProjectionMatrix(),g1.envShadowMatrix.value.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),g1.envShadowTexel.value=(m.right-m.left)/K2.width,J1(K2,(y)=>A8(y,m))}function s2(){clearTimeout(I),j=null,k++,d=!1,E=null,Q("env-report").replaceChildren(),Q("weather-details").hidden=!0}function c2(){U=!1,A2(),V()}Q("env-date").onchange=(Z1)=>{if(v5(Z1.target.value))K=Z1.target.value;c2()},Q("env-time").onchange=(Z1)=>{let L1=x5(Z1.target.value);if(L1!==null)_=L1;c2()},Q("env-slider").oninput=(Z1)=>{_=Number(Z1.target.value),c2()},Q("env-weather").onchange=(Z1)=>{if(s2(),R=Z1.target.value==="auto",R)A=0,y8();else B=Z1.target.value;A2(),V()},Q("env-presets").onchange=(Z1)=>{if(Z1.target.value)K=K.slice(0,4)+"-"+G7[Z1.target.value],Z1.target.value="",c2()},Q("env-live").onclick=()=>{if(U=!U,U)({date:K,minutes:_}=v3());A2(),V()},Q("env-noon").onclick=()=>{_=p[2],c2()},Q("env-night").onclick=()=>{_=1260,c2()};function t8(Z1=""){let L1=Q("env-report");if(!S){L1.textContent=Z1;return}B=S.key,E=S.cloud,Q("weather-readings").replaceChildren(...S.measurements.flatMap(([y,l,F1])=>{let x1=document.createElement("dt"),u1=document.createElement("dd");return x1.textContent=y,u1.textContent=l+F1,[x1,u1]})),Q("weather-details").hidden=!1;let T=document.createElement("a");T.href="https://open-meteo.com/en/docs",T.target="_blank",T.rel="noreferrer",T.textContent="Open-Meteo",L1.replaceChildren(T," · 校园网格 "+S.time.replace("T"," ")+" · "+S.label+" · "+S.temperature+" °C"+(Z1?" · "+Z1:""))}async function y8(){if(!R||!M()||document.hidden||d||Date.now()<A)return;d=!0;let Z1=++k;t8(S?"更新中":"正在读取校园网格天气…");try{let L1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),G=await fetch("https://api.open-meteo.com/v1/forecast?"+L1,{signal:AbortSignal.timeout(9000)});if(!G.ok)throw Error("weather");let{current:T}=await G.json();if(Z1!==k)return;let y=G0(T);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(y.key!==B||Math.abs(y.cloud-(E??W3[B].cloud))>0.03))j={from:g1.envWeather.value.clone(),start:performance.now()};S=y;try{localStorage.setItem(b,JSON.stringify(T))}catch{}A=Date.now()+900000,t8(),A2()}catch{if(Z1!==k)return;A=Date.now()+120000,t8(S?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(Z1===k)d=!1}}Q("env-grid").onclick=()=>{s2(),R=!0,A=0,y8(),A2(),V()};let u8=Q("env-button"),d8=Q("env-panel");function e8(Z1){c3(d8,u8,Z1)}u8.onclick=()=>e8(u8.getAttribute("aria-expanded")!=="true"),u8.addEventListener("keydown",(Z1)=>{if(Z1.key==="Escape")e8(!1)}),Q("view").parentElement.addEventListener("pointerdown",(Z1)=>{if(!d8.hidden&&!d8.contains(Z1.target)&&!u8.contains(Z1.target)&&!(m3()&&Z1.target.closest("#orbit-canvas,#pins"))&&!Z1.target.closest(".zoom,.orientation"))e8(!1)}),d8.addEventListener("keydown",(Z1)=>{if(Z1.key==="Escape")e8(!1),u8.focus()});let O8=()=>{if(!M()||document.hidden)return;if(y8(),!U)return;let Z1=v3();if(Z1.date!==K||Z1.minutes!==_)({date:K,minutes:_}=Z1),A2()};return setInterval(O8,1e4),document.addEventListener("visibilitychange",O8),A2(),{renderShadow:m2,suspend(){D.suspend(),clearTimeout(v),v=setTimeout(()=>{f=!1;for(let Z1 of w.splice(0))Z1.dispose()},1e4),clearTimeout(I),j=null},resume(){clearTimeout(v),D.resume()},invalidate(){L=!0,$1=-1,A2()},recast(){D1=!0,$1=-1,A2()},motion(Z1){r1=Z1},focus(Z1,L1){if(!o.equals(L1.matrixWorld)||L1.zoom!==n)o.copy(L1.matrixWorld),n=L1.zoom,h=performance.now();if(B2.dataset.tone==="sky"&&g.apparent<16&&g.apparent>-9){let C2=Math.atan2(L1.position.x-Z1.x,L1.position.z-Z1.z),S2=Math.cos(C2)*g1.envSun.value.x-Math.sin(C2)*g1.envSun.value.z,n2=Math.round(50+S2*64);if(n2!==t1)t1=n2,B2.style.setProperty("--sun-side",n2+"%")}let G=(L1.right-L1.left)/L1.zoom,T=(L1.top-L1.bottom)/L1.zoom;if(g1.envSpan.value=T,P.length=0,L1.matrixWorld.extractBasis(y1,m1,S1),S1.negate(),S1.y<-0.05)for(let C2 of[L1.left,L1.right])for(let S2 of[L1.top,L1.bottom])for(let n2 of[-4,30]){let I8=T1.copy(L1.position).addScaledVector(y1,C2/L1.zoom).addScaledVector(m1,S2/L1.zoom);P.push(I8.clone().addScaledVector(S1,(Z1.y+n2-I8.y)/S1.y))}let y=1/Math.max(0.33,(L1.position.y-Z1.y)/L1.position.distanceTo(Z1)),l=Math.max(G,T*y)+Math.min(1100,150/Math.max(0.07,g1.envSun.value.y)),F1=[320,640,1280,2560].find((C2)=>C2>=l),x1=Math.min(1,Math.max(0,Math.log(l/400)/Math.log(3.2)));W2=1-x1*x1*(3-2*x1);let u1=F1?Math.round(Z1.x/(F1*0.75))*F1*0.75:0,F2=F1?Math.round(Z1.z/(F1*0.75))*F1*0.75:0,s1=[F1,u1,F2].join("/");if(s1!==_1){if(_1=s1,L=!0,X1=!1,$2.length=0,J2=F1||0,F1)for(let C2 of[-F1,F1])for(let S2 of[-F1,F1])for(let n2 of[-20,150])$2.push(new n1.Vector3(u1+C2,n2,F2+S2))}g1.envFocus.value.copy(Z1),g1.envEye.value.copy(D7.subVectors(Z1,L1.position).normalize());let D2=39.992-Z1.z/111034.48,j2=116.304+Z1.x/85403.82;if(Math.max(Math.abs(D2-a),Math.abs(j2-H1))>=0.0001)a=D2,H1=j2,A2(),clearTimeout(t),t=setTimeout(()=>{if(q&&g.apparent>0&&f1.angleTo(g1.envSun.value)>0.0004)L=!0,Y()},180)},physical(Z1){q=Z1,g1.envPhysical.value=Number(Z1),L=!0,A2()},write(Z1){if(!U)Z1.set("date",K),Z1.set("time",M3(_));if(!R)Z1.set("weather",B);if(!R&&E!==null)Z1.set("cloud",E)},restore(Z1){let L1=R;s2();let G=Number(Z1.get("cloud"));if(Z1.has("cloud")&&Number.isFinite(G)&&G>=0&&G<=1)E=G;let T=x5(Z1.get("time")),y=v5(Z1.get("date"))?Z1.get("date"):null;if(U=T===null&&!y,{date:K,minutes:_}=v3(),y)K=y;if(T!==null)_=T;if(R=!Object.hasOwn(W3,Z1.get("weather")),B=R?S?.key||"clear":Z1.get("weather"),R){if(E=S?.cloud??null,!L1)A=0;t8(S?"":Date.now()<A?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),y8()}A2()}}}import*as I2 from"three";function u5($,J){let X=new Int16Array(J);if(X.length!==$.cols*$.rows)throw Error("Terrain dimensions");for(let M=1;M<$.cols;M++)X[M]+=X[M-1];for(let M=1,D=$.cols;M<$.rows;M++)for(let O=0;O<$.cols;O++,D++)X[D]+=X[D-$.cols]+(O?X[D-1]-X[D-$.cols-1]:0);let[W,F]=$.bounds,Y=$.step,V=(M,D,O)=>Math.max(D,Math.min(O,M));function Q(M,D){let O=V((M-W)/Y,0,$.cols-1.00001),K=V((D-F)/Y,0,$.rows-1.00001),_=Math.floor(O),B=Math.floor(K),U=B*$.cols+_,q=O-_,L=K-B;if(q+L<=1)return(X[U]+(X[U+1]-X[U])*q+(X[U+$.cols]-X[U])*L)/100;let j=U+$.cols+1;return(X[j]+(X[j-1]-X[j])*(1-q)+(X[j-$.cols]-X[j])*(1-L))/100}return{h:X,height:Q}}import*as D0 from"three";var h5=new Map;function d3($){let J=h5.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=V8("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((X)=>{return X.anisotropy=8,X}).catch((X)=>{throw J.retryAt=Date.now()+30000,X}),h5.set($,J);return J.promise}var I0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function p5(){g1.envTier.value=b2().surfaceDetail?P3.indexOf(X8.tier):0}p5();H8(p5);function m5($=b2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var O7=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],F7=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],c5={materialInfo:{value:O7.map(($)=>new D0.Vector4(...$))},materialMean:{value:F7.map(($)=>new D0.Vector4(...$))}},d5=`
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
`;import*as M2 from"three";async function _0($="art/3d/"){let J=(x,c)=>p2($+x,{read:c,fetcher:U8}),X=new M2.TextureLoader,W=["geography","sinolc"].map((x)=>F3($+x+"-first.webp")||$+x+".webp"),F=(x)=>T8((c)=>V8(x,c?{cache:"reload"}:void 0)),Y=$==="art/tsinghua/",[V,Q,M,D,O,K,_,B]=await Promise.all([J("geography.json","json"),p2(W0($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:U8}),...W.map(F),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((x)=>F($+x)),Y?F($+"ground-extent.png"):null]),U=new M2.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(U.needsUpdate=!0,B)B.format=M2.RedFormat,B.flipY=!1,B.generateMipmaps=!1,B.minFilter=M2.LinearFilter,B.magFilter=M2.LinearFilter,B.needsUpdate=!0;let q=()=>{},L=new Set;function j(x,c,R1=!1){if(L.has(x))return;L.add(x),X.load($+c,(M1)=>{if(M1.flipY=!1,M1.generateMipmaps=!1,M1.minFilter=M2.NearestFilter,M1.magFilter=M2.NearestFilter,R1)M1.format=M2.RedFormat;M1.needsUpdate=!0,C[x].value=M1,q()},void 0,()=>L.delete(x))}let{h:I,height:E}=u5(V,Q),[k,R,A,S]=V.bounds,d=V.step,b=new Float32Array(I.length*3);for(let x=0;x<V.rows;x++)for(let c=0;c<V.cols;c++){let R1=x*V.cols+c;b[3*R1]=k+d*c,b[3*R1+1]=I[R1]/100,b[3*R1+2]=R+d*x}let a=new M2.BufferAttribute(b,3),H1=new Int16Array(I.length*3);for(let x=0;x<V.rows;x++)for(let c=0;c<V.cols;c++){let R1=x*V.cols+c,M1=c>0?R1-1:R1,a1=c<V.cols-1?R1+1:R1,B2=x>0?R1-V.cols:R1,t1=x<V.rows-1?R1+V.cols:R1,X2=(I[M1]-I[a1])/(100*d*(a1-M1||1)),$2=(I[B2]-I[t1])/(100*d*((t1-B2)/V.cols||1)),J2=Math.hypot(X2,1,$2);H1[3*R1]=Math.round(X2/J2*32767),H1[3*R1+1]=Math.round(32767/J2),H1[3*R1+2]=Math.round($2/J2*32767)}let i=new M2.BufferAttribute(H1,3,!0);for(let x of[D,O,K,_])x.format=M2.RedFormat;for(let x of[M,D,O,K,_])x.flipY=!1,x.generateMipmaps=!1,x.minFilter=M2.NearestFilter,x.magFilter=M2.NearestFilter,x.needsUpdate=!0;if(W.some((x)=>x.includes("-first.webp")))N3.then(()=>Promise.all(["geography","sinolc"].map((x)=>F($+x+".webp")))).then(([x,c])=>{c.format=M2.RedFormat;for(let R1 of[x,c])R1.flipY=!1,R1.generateMipmaps=!1,R1.minFilter=M2.NearestFilter,R1.magFilter=M2.NearestFilter,R1.needsUpdate=!0;C.cover.value.dispose(),C.sino.value.dispose(),C.cover.value=x,C.sino.value=c,q()},(x)=>console.warn("Full class rasters",$,x));let p=!1,g=!1,C={...g1,lawnField:{value:U},lawnReady:{value:0},sportCover:{value:_},sportGrain:{value:U},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:U},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new M2.Vector3(1,1,1))},sceneClass:{value:K},sino:{value:D},evidence:{value:O},compareWater:{value:!1},satellite:{value:U},baseline:{value:0},outlines:{value:!0},cover:{value:M},chm:{value:U},bounds:{value:new M2.Vector4(k,R,A-k,S-R)},base:{value:V.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:B||U}},$1=$==="art/tsinghua/"?{REGIONAL:1}:{},K1=new M2.ShaderMaterial({uniforms:C,defines:$1,vertexShader:`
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
    }`}),N1=new M2.Group,U1=72,B1=[],P1=new Uint32Array((V.cols-1)*(V.rows-1)*6),u=0,V1=new M2.BufferAttribute(P1,1);for(let x=0;x<V.rows-1;x+=U1)for(let c=0;c<V.cols-1;c+=U1){let R1=Math.min(c+U1,V.cols-1),M1=Math.min(x+U1,V.rows-1),a1=u,B2=1/0,t1=-1/0;for(let J2=x;J2<=M1;J2++)for(let W2=c;W2<=R1;W2++){let X1=J2*V.cols+W2;if(B2=Math.min(B2,I[X1]),t1=Math.max(t1,I[X1]),J2===M1||W2===R1)continue;P1[u++]=X1,P1[u++]=X1+V.cols,P1[u++]=X1+1,P1[u++]=X1+V.cols,P1[u++]=X1+V.cols+1,P1[u++]=X1+1}let X2=new M2.BufferGeometry;X2.setAttribute("position",a),X2.setAttribute("normal",i),X2.setIndex(V1),X2.setDrawRange(a1,u-a1),X2.boundingBox=new M2.Box3(new M2.Vector3(k+c*d,B2/100,R+x*d),new M2.Vector3(k+R1*d,t1/100,R+M1*d)),X2.boundingSphere=X2.boundingBox.getBoundingSphere(new M2.Sphere);let $2=new M2.Mesh(X2,K1);B1.push($2),N1.add($2)}let G1=new M2.ShaderMaterial({uniforms:C,defines:{...$1,SOLID:1},vertexShader:K1.vertexShader,fragmentShader:K1.fragmentShader}),w1=[];for(let x=0;x<V.rows-1;x+=U1)for(let c=0;c<V.cols-1;c+=U1)w1.push([c,x,Math.min(c+U1,V.cols-1),Math.min(x+U1,V.rows-1)]);g8.then(()=>E7(M.image)).then((x)=>{if(!x)return;let c=w1.map(([M1,a1,B2,t1])=>{let X2=Math.max(0,Math.floor(M1/(V.cols-1)*x.width)-1),$2=Math.min(x.width-1,Math.ceil(B2/(V.cols-1)*x.width)+1),J2=Math.max(0,Math.floor(a1/(V.rows-1)*x.height)-1),W2=Math.min(x.height-1,Math.ceil(t1/(V.rows-1)*x.height)+1);for(let X1=J2>>4;X1<=W2>>4;X1++)for(let _1=X2>>4;_1<=$2>>4;_1++)if(!x.full[X1*x.cols+_1])return!1;return!0});if(!c.some(Boolean))return;let R1=new M2.Mesh(new M2.BufferGeometry,G1);R1.geometry.setAttribute("position",new M2.Float32BufferAttribute(new Float32Array(9),3)),R1.geometry.setAttribute("normal",new M2.Float32BufferAttribute(new Float32Array(9),3)),R1.frustumCulled=!1,s8(R1,()=>{R1.geometry.dispose(),B1.forEach((M1,a1)=>{if(c[a1])M1.material=G1}),q()})}).catch((x)=>console.warn("Ground coverage",x));let c1=new M2.BufferGeometry;c1.setAttribute("position",a),c1.setAttribute("normal",i),c1.setIndex(V1),c1.boundingBox=B1.reduce((x,c)=>x.union(c.geometry.boundingBox),new M2.Box3),c1.boundingSphere=c1.boundingBox.getBoundingSphere(new M2.Sphere);let V2=new M2.Mesh(c1,K1);V2.visible=!1,N1.add(V2);let K2=new Map;function m(x){if(K2.has(x))return K2.get(x);let c=Math.ceil((V.cols-1)/x),R1=Math.ceil((V.rows-1)/x),M1=new Uint32Array(c*R1*6),a1=0;for(let t1=0;t1<V.rows-1;t1+=x)for(let X2=0;X2<V.cols-1;X2+=x){let $2=Math.min(X2+x,V.cols-1),J2=Math.min(t1+x,V.rows-1),W2=t1*V.cols+X2,X1=t1*V.cols+$2,_1=J2*V.cols+X2,t=J2*V.cols+$2;M1[a1++]=W2,M1[a1++]=_1,M1[a1++]=X1,M1[a1++]=_1,M1[a1++]=t,M1[a1++]=X1}let B2=new M2.BufferAttribute(M1.subarray(0,a1),1);return K2.set(x,B2),B2}return{mesh:N1,height:E,info:V,thematic:C,merge(x,c=1){let R1=c===!0?2:c||1,M1=R1>1?m(R1):V1;if(c1.index!==M1)c1.setIndex(M1);if(V2.visible===x)return;V2.visible=x;for(let a1 of B1)a1.visible=!x},detail(x,c,R1){if(x<0.6&&!g)g=!0,T8(()=>V8($+"lawn-field.webp",{priority:"low"})).then((M1)=>{M1.format=M2.RedFormat,M1.generateMipmaps=!1,M1.minFilter=M2.LinearFilter,M1.magFilter=M2.LinearFilter,M1.needsUpdate=!0,C.lawnField.value=M1,C.lawnReady.value=1,q()}).catch(()=>{g=!1});if(x>=0.16||C.sportReady.value||p)return;if(!V.sportsBounds?.some(([M1,a1,B2,t1])=>c.x+R1>=M1&&c.x-R1<=B2&&c.z+R1>=a1&&c.z-R1<=t1))return;p=!0,d3("athletics-grain").then((M1)=>{C.sportGrain.value=M1,C.sportReady.value=1,q()}).catch(()=>{}).finally(()=>{p=!1})},onChange(x){q=x},set(x,c){if(x==="baseline"&&c===1)j("satellite","sentinel-rgb.webp");if(x==="canopyHeights"&&c)j("chm","canopy.png",!0);if((x==="contours"||x==="districtView")&&c)j("districtTex","districts.png");C[x].value=c}}}async function E7($){let J=$?.width,X=$?.height;if(!J||!X||typeof OffscreenCanvas!=="function")return null;let W=Math.ceil(J/16),F=Math.ceil(X/16),Y=new Uint8Array(W*F).fill(1),V=128,Q=new OffscreenCanvas(J,V),M=Q.getContext("2d",{willReadFrequently:!0});if(!M)return null;for(let D=0;D<X;D+=V){let O=Math.min(V,X-D);M.clearRect(0,0,J,V),M.drawImage($,0,D,J,O,0,0,J,O);let K=M.getImageData(0,0,J,O).data;for(let _=0;_<O;_++){let B=(D+_>>4)*W,U=_*J*4;for(let q=0;q<J;q++)if(K[U+q*4+3]<1)Y[B+(q>>4)]=0}await new Promise((_)=>setTimeout(_,0))}return{width:J,height:X,cols:W,full:Y}}import*as q2 from"three";function l5($,J){let{band:X,stroke:W,crossing:F,polygon:Y,guideArrow:V}=J;for(let Q of $){let L=function(I,E,k){if(!q.has(I))q.set(I,{type:E,points:[]});q.get(I).points.push(k)},j=function(I=new Set){for(let[E,k]of q)if(!I.has(E)){if(k.points.length>=2)W(k.type,k.points);q.delete(E)}},M=Q.sections,D=Q.axis==="x",O=Q.name==="成府路",K=(I,E)=>D?[I,E]:[E,I],_=(I)=>Q.openings.some(([E,k])=>I>=E&&I<=k),B=(I,E,k)=>{let[R,A,S,d,b]=I;return K(R,E<0?A+(S-A)*k:d+(b-d)*k)};for(let I of Q.links){let E=I.kind==="footway",k=I.kind==="cycleway";J.link(I.points,E?2.2:k?3.3:I.kind==="service"?4.2:6,E?"#b9b2a2":k?"#93958d":"#777a76",E?2:1)}let U=(I,E)=>Q.shoulderOpenings[I].some(([k,R])=>E>=k&&E<=R),q=new Map;for(let I=0;I<M.length;I++){let b=function(a,H1,i){d.add(a),L(a,H1,i)},[E,k,R,A,S]=M[I];if(I){let[a,H1,i,p,g]=M[I-1],C=(E+a)/2,$1=(K1,N1,U1,B1,P1,u,V1)=>X(K(a,K1),K(a,N1),K(E,U1),K(E,B1),P1,u,V1);$1(H1,g,S,k,"#757775",0.09,1);{if(!_(C)&&(p-i>0.45||A-R>0.45)){if($1(i,p,A,R,O?"#b5b2a5":"#7b9055",0.115,O?2:5),!O&&p-i>1.2&&A-R>1.2)$1(i,i+0.2,R+0.2,R,"#b7b2a3",0.125,0),$1(p-0.2,p,A,A-0.2,"#b7b2a3",0.125,0)}if(!D&&!U(1,C)){let K1=(N1)=>N1<135?1.15+0.8*Math.max(0,(N1+460)/595):2.1;$1(g,g+K1(a),S+K1(E),S,"#b8ad9c",0.074,2)}else if(O)for(let K1 of[-1,1]){if(U(K1<0?0:1,C))continue;let N1=K1<0?H1:g,U1=K1<0?k:S;$1(N1,N1+K1*1.5,U1+K1*1.5,U1,"#a4a58a",0.092,1),$1(N1+K1*1.5,N1+K1*4.7,U1+K1*4.7,U1+K1*1.5,"#999a93",0.087,1)}}}if(_(E)){j();continue}let d=new Set;if(A-R<0.45)b("center","opposing",K(E,(A+R)/2));for(let a of[-1,1]){let H1=a<0?k:S;if(!U(a<0?0:1,E))b("edge"+a,"edge",K(E,H1-a*0.28));if(Q.dividedRuns.some(([p,g,C])=>p===a&&E>=g&&E<=C)){let p=Q.dividedLanes;for(let g=1;g<p;g++)b(a+"lane"+g,"lane",B(M[I],a,g/p))}else if(D)b("cycle"+a,"edge",K(E,H1-a*2.65));if(I%22===12){let p=(D?1:-1)*a;V(B(M[I],a,0.5),D?[p,0]:[0,p])}}j(d)}j();for(let I of Q.crossingStations){let E=M.findIndex((b)=>b[0]>=I);if(E<=0)continue;let k=M[E-1],R=M[E],A=(I-k[0])/(R[0]-k[0]),S=(b)=>k[b]+A*(R[b]-k[b]),d=S(3)-S(2)>1?[[S(1),S(2)],[S(3),S(4)]]:[[S(1),S(4)]];for(let[b,a]of d)F([K(I,b+0.25),K(I,a-0.25)],4);for(let b of[-1,1]){let a=(D?1:-1)*b,H1=I-a*4.1,i=b<0?S(1):S(3),p=b<0?S(2):S(4);W("stop",[K(H1,i+0.25),K(H1,p-0.25)])}}if(!D){let I=M.find((S)=>S[0]>=144),E=M.find((S)=>S[0]>=168),k=(I[2]+I[3])/2,R=(E[2]+E[3])/2,A=(S)=>K(I[0]+(E[0]-I[0])*S,k+(R-k)*S);for(let S=1;S<11;S++){let d=S/11,[b,a]=A(d),H1=d*1.75;Y([[b-H1,a+0.85],[b+H1,a-0.85],[b+H1,a-0.55],[b-H1,a+1.15]],"#e2decd",0.158)}}}}function n5($,J){let{stroke:X,polygon:W,profile:F,atDistance:Y,flat:V,quad:Q,beam:M}=J;for(let D of $.edges)X("seam",D);for(let D of $.observedEdges)X("curbJoint",D);for(let D of $.parking)W(D.ring,"#96948b",0.074);for(let D of $.bikes)W(D.ring,"#b2aa9b",0.074);for(let D of $.parking)for(let O of D.rows)X("parking",O);for(let D of $.bikes)for(let[O,K]of D.rows){let _=V(...O,0.73),B=V(...K,0.73);M(V(...O,0.07),_,0.052,"#827e72"),M(_,B,0.052,"#a29e92"),M(B,V(...K,0.07),0.052,"#827e72")}for(let D of $.stairs){let O=F(D.points,1.25),K=O.at(-1).d,_=D.count||Math.max(2,Math.round(K/0.43)),B=(L,j)=>[-1,1].map((I)=>V(L.x+I*L.nx*D.width/2,L.z+I*L.nz*D.width/2,j)),U=B(O[0],0.085),q;for(let L=1;L<=_;L++){let j=B(Y(O,L*K/_),0.085),I=Math.max(...[...U,...j].map((k)=>k[1])),E=([k,,R],A)=>[k,A,R];if(Q(E(U[0],I),E(U[1],I),E(j[1],I),E(j[0],I),L%2?"#b1aa97":"#b9b19e"),q!==void 0)Q(E(U[0],q),E(U[1],q),E(U[1],I),E(U[0],I),"#948d7c");q=I,U=j}}for(let D of $.fixtures){let[O,K]=D.p;if(D.type==="bollard"){M(V(O,K,0.04),V(O,K,0.85),0.18,"#787971");continue}let[_,B]=D.dir,U=(q,L,j)=>V(O+q*_-L*B,K+q*B+L*_,j);if(M(U(-3.4,0,0),U(-3.4,0,2.9),0.12,"#6f777a"),Q(U(-3.4,-0.05,1.7),U(-3.4,0.55,1.7),U(-3.4,0.55,2.85),U(-3.4,-0.05,2.85),"#c9cfd2"),M(U(-3.4,0.25,2.86),U(-3.4,0.25,2.98),0.62,"#3f6f9a"),D.shelter){for(let E of[-2.8,0,2.8])M(U(E,0.95,0),U(E,0.95,2.55),0.1,"#737a7d"),M(U(E,-0.19999999999999998,0),U(E,-0.19999999999999998,2.55),0.08,"#737a7d");let I=(E,k,R)=>U(E,k,R);Q(I(-3.1,-0.6,2.75),I(3.1,-0.6,2.75),I(3.1,1.2,2.75),I(-3.1,1.2,2.75),"#c8cbca"),Q(I(-3.1,-0.6,2.55),I(3.1,-0.6,2.55),I(3.1,1.2,2.55),I(-3.1,1.2,2.55),"#8e9394");for(let[E,k,R,A]of[[-3.1,-0.6,3.1,-0.6],[-3.1,1.2,3.1,1.2],[-3.1,-0.6,-3.1,1.2],[3.1,-0.6,3.1,1.2]])Q(I(E,k,2.55),I(R,A,2.55),I(R,A,2.75),I(E,k,2.75),"#aeb2b2");Q(U(-2.8,0.95,0.25),U(2.8,0.95,0.25),U(2.8,0.95,2.2),U(-2.8,0.95,2.2),"#93a3a6");for(let E of[0.83,1.0699999999999998])Q(U(2.15,E,0.1),U(2.8,E,0.1),U(2.8,E,2.1),U(2.15,E,2.1),"#d9dcd4");Q(U(2.15,0.83,2.1),U(2.8,0.83,2.1),U(2.8,1.0699999999999998,2.1),U(2.15,1.0699999999999998,2.1),"#9ea3a3")}if(D.bench||D.shelter)M(U(-1.6,0.55,0.46),U(1.6,0.55,0.46),0.38,"#8a8f90")}}var l3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function O0($,J){if($.length<2)return $;let[X,W]=J||(([_,B])=>[B[1]-_[1],_[0]-B[0]])([$[0],$.at(-1)]),F=Math.hypot(X,W),Y=X/F,V=W/F,Q=-V,M=Y,D=0;for(let[_,B]of $)D+=_*Y+B*V;D/=$.length;let O=$.map(([_,B])=>_*Q+B*M),K=[Math.min(...O),Math.max(...O)];if($[0][0]*Q+$[0][1]*M>$.at(-1)[0]*Q+$.at(-1)[1]*M)K.reverse();return K.map((_)=>[D*Y+_*Q,D*V+_*M])}function o5($,J,X=l3.crosswalk.depth,W){let{bar:F,gap:Y}=l3.crosswalk,V=$.at(-1).d,Q=Math.floor((V+Y)/(F+Y)),M=(V-(Q-1)*(F+Y))/2,D=[];for(let O=0;O<Q;O++){let K=J($,M+O*(F+Y)),[_,B]=W||[K.nx,K.nz],U=X/(2*Math.hypot(_,B));D.push([[-1,1].map((q)=>[K.x+q*_*U,K.z+q*B*U]),F])}return D}var L7={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function F0({center:$,direction:J,length:X,movement:W}){let F=Math.hypot(...J),Y=J[0]/F,V=J[1]/F;return L7[W].map(([Q,M])=>[$[0]+X*(M*Y+Q*V),$[1]+X*(M*V-Q*Y)])}var Y3="#eee9d9",i5="#c7c6b6",E0=new Map;function G8($){if(!E0.has($))E0.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return E0.get($)}var s5="#6b6d6a",A7="#999791";async function r5(){let $=F3("art/environment/city-first.webp"),[J,X,W,F]=await Promise.all([p2("art/3d/surfaces.json",{fetcher:U8}),p2("data/zhongguancun-avenue.json",{fetcher:U8}),T8((Q)=>V8($||"art/environment/city-preview.webp?v=16200",Q?{cache:"reload"}:void 0)),T8((Q)=>V8("art/environment/city-land.webp?v=3",Q?{cache:"reload"}:void 0))]);W.anisotropy=4,g1.envCityMap.value=W,W.userData.standIn=Boolean($),g1.envLandMap.value=F;let Y=(Q)=>p2(Q,{read:"blob"}).then((M)=>new Response(M.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),V=g8.then(()=>Promise.all([Y("art/3d/paving.bin.gz"),Y("art/3d/bridge-decks.bin.gz"),p2("art/3d/footbridges.json")])).then(([Q,M,D])=>({packed:Q,deckBuffer:M,footbridges:D}));return{data:J,avenue:X,context:W,heavy:V}}function a5($,J,X,W,{data:F,avenue:Y,context:V,heavy:Q},M){let D=V,{height:O}=J,K=new q2.Group,_=new q2.Group,B=new q2.Group,U=new Map;$.add(K,_),B.visible=!1,K.add(B);let[q,L,j,I]=J3,E=new q2.PlaneGeometry(j-q,I-L,180,150);E.rotateX(-Math.PI/2),E.translate((j+q)/2,0,(L+I)/2);let k=E.attributes.position;for(let C=0;C<k.count;C++)k.setY(C,W(k.getX(C),k.getZ(C))-0.7);let R=new q2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${K8}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),A=new q2.Mesh(E,R);A.renderOrder=T5,$.add(A);let S=!1,d=0;if(D.userData.standIn)N3.then(()=>T8(()=>V8("art/environment/city-preview.webp?v=16200"))).then((C)=>{if(C.anisotropy=4,g1.envCityMap.value===D)g1.envCityMap.value=C,X();D.dispose(),D=C},(C)=>console.warn("City map",C));function b(C){let $1=b2().textureSize>=1024?6:3;if(S||C>$1||Date.now()<d)return;S=!0,E3.then(()=>V8("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((K1)=>{K1.anisotropy=4,g1.envCityMap.value=K1,D.dispose(),X()},()=>{S=!1,d=Date.now()+30000})}let a=[],H1=!1,p={data:F,roads:K,sports:_,outer:A,guide:B,detail:b,setWide:(C)=>{H1=C;for(let $1 of a)$1.setWide(C)}};Promise.all([Q,i8()]).then(([C])=>X3(()=>g(C))).catch((C)=>console.error("Campus surfaces",C));function g({packed:C,deckBuffer:$1,footbridges:K1}){function N1(N,w,f,v,e,I1=0,v1=null){let Y1=N.id+":"+Math.floor(w[0]/175)+","+Math.floor(w[2]/175),J1=U.get(Y1);if(!J1)J1={group:N,p:[],c:[],k:[],a:[]},U.set(Y1,J1);if(J1.p.push(...w,...f,...v),J1.c.push(...e,...e,...e),J1.k.push(I1,I1,I1),N===_)J1.a.push(...v1?v1.flat():[0,0,0,0,0,0,0,0,0])}function U1(N,w,f){return[N,O(N,w)+f,w]}function B1(N,w,f,v,e,I1,v1=0,Y1=null){N1(N,w,f,v,I1,v1,Y1&&[Y1[0],Y1[1],Y1[2]]),N1(N,w,v,e,I1,v1,Y1&&[Y1[0],Y1[2],Y1[3]])}let P1={groundExtent:M?.groundExtent??{value:null},extentBounds:M?.bounds??{value:new q2.Vector4(0,0,1,1)}},u=2,V1={value:0},G1=new q2.Vector2,w1=(N)=>new q2.ShaderMaterial({side:q2.DoubleSide,uniforms:{...J.thematic,...P1,...N?{linePixel:V1}:{}},defines:{...M?.groundExtent?{GROUND_EXTENT:1}:{},...N?{LINES:1}:{}},...N?{transparent:!0,depthWrite:!1,blending:q2.CustomBlending,blendEquation:q2.AddEquation,blendSrc:q2.SrcAlphaFactor,blendDst:q2.OneMinusSrcAlphaFactor,blendSrcAlpha:q2.ZeroFactor,blendDstAlpha:q2.OneFactor}:{},vertexShader:`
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
    }`}),c1=w1(!1),V2=w1(!0);function K2(N,w,f){if(!f.isOrthographicCamera){V1.value=0;return}let v=N.getRenderTarget(),e=v?v.height:N.getDrawingBufferSize(G1).y;V1.value=(f.top-f.bottom)/f.zoom/Math.max(1,e)}function m(N,w=2.4){let f=[],v=0;for(let e=1;e<N.length;e++){let[I1,v1]=N[e-1],[Y1,J1]=N[e],k1=Y1-I1,T1=J1-v1,y1=Math.hypot(k1,T1);if(y1<0.003)continue;let m1=Math.ceil(y1/w);for(let S1=0;S1<m1;S1++)f.push([I1+k1*S1/m1,v1+T1*S1/m1,v+y1*S1/m1]);v+=y1}if(v)f.push([...N.at(-1),v]);return f.map(([e,I1,v1],Y1)=>{let J1=f[Math.max(0,Y1-1)],k1=f[Math.min(f.length-1,Y1+1)],T1=k1[0]-J1[0],y1=k1[1]-J1[1],m1=Math.hypot(T1,y1)||1;return{x:e,z:I1,d:v1,nx:-y1/m1,nz:T1/m1}})}function x(N,w,f){let v=N.x+w*N.nx,e=N.z+w*N.nz;return[v,f===null?O(v,e):f,e]}function c(N,w,f){let v={};for(let e of["x","z","nx","nz","d"])v[e]=N[e]+(w[e]-N[e])*f;return v}function R1(N,w,f,v,e,I1,v1=0,Y1=null){let J1=G8(e);for(let k1=1;k1<w.length;k1++){let T1=w[k1-1],y1=w[k1];if(y1.d<=T1.d)continue;for(let m1=T1.d;m1<y1.d-0.00001;){let S1=Y1?Y1[0]+Y1[1]:1,A1=m1-Math.floor((m1+0.0000001)/S1)*S1,h1=!Y1||A1<Y1[0]-0.0000001,T2=Y1?Math.min(y1.d,m1-A1+(h1?Y1[0]:S1)):y1.d;if(h1){let G2=c(T1,y1,(m1-T1.d)/(y1.d-T1.d)),i1=c(T1,y1,(T2-T1.d)/(y1.d-T1.d)),E2=[[G2,-1],[G2,1],[i1,1],[i1,-1]],_2=E2.map(([L2,Y2])=>{let i2=x(L2,f+Y2*v/2,null);return i2[1]+=I1,i2});B1(N,..._2,J1,v1,N===_?E2.map(([L2,Y2])=>[L2.nx*Y2*v/2,0,L2.nz*Y2*v/2]):null)}m1=T2}}}function M1(N,w,f,v,e){let I1=new q2.Vector3(...w),v1=new q2.Vector3(...f),Y1=v1.clone().sub(I1).normalize(),J1=new q2.Vector3().crossVectors(Y1,Math.abs(Y1.y)>0.9?new q2.Vector3(1,0,0):new q2.Vector3(0,1,0)).normalize().multiplyScalar(v/2),k1=new q2.Vector3().crossVectors(Y1,J1).normalize().multiplyScalar(v/2),T1=(A1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([h1,T2])=>A1.clone().addScaledVector(J1,h1).addScaledVector(k1,T2).toArray()),y1=T1(I1),m1=T1(v1),S1=G8(e);for(let A1=0;A1<4;A1++)B1(N,y1[A1],y1[(A1+1)%4],m1[(A1+1)%4],m1[A1],S1);B1(N,...m1,S1)}let a1=new DataView(C);for(let N=0;N<a1.byteLength;N+=14){let w=a1.getUint16(N+12,!0),f=[0,4,8].map((v)=>U1(a1.getInt16(N+v,!0)/16,a1.getInt16(N+v+2,!0)/16,0.032));N1(K,...f,G8(w===1?s5:w===4?"#a09b90":A7),w)}let B2=new DataView($1);for(let N=0;N<B2.byteLength;N+=40){if(B2.getUint8(N+39))continue;let w=[0,12,24].map((f)=>[0,4,8].map((v)=>B2.getFloat32(N+f+v,!0)));N1(K,...w,[36,37,38].map((f)=>B2.getUint8(N+f)/255))}function t1(N,w){let f=1;while(f<N.length-1&&N[f].d<w)f++;let v=N[f-1],e=N[f];return c(v,e,q2.MathUtils.clamp((w-v.d)/(e.d-v.d),0,1))}function X2(N,w,f=0){let v=l3[N];R1(K,w,f,v.width,v.color||Y3,v.lift??0.158,0,v.pattern)}function $2(N,w,f){for(let[v,e]of o5(m(O0(N,f),1),t1,w,f))R1(K,m(v,1),0,e,"#dedbcc",0.162)}function J2(N,w,f){let v=q2.ShapeUtils.triangulateShape(N.map(([e,I1])=>new q2.Vector2(e,I1)),[]);for(let e of v)N1(K,...e.map((I1)=>U1(...N[I1],f)),G8(w))}let W2=Y.sections,X1=(N)=>Y.openings.some(([w,f])=>N>=w&&N<=f);function _1(N,w,f){return U1(N,w,f)}function t(N,w){if(w<W2[0][0]||w>W2.at(-1)[0])return!1;let f=Math.min(W2.length-1,Math.round((w-W2[0][0])/2));return N>=W2[f][1]-0.45&&N<=W2[f][3]+0.45}function f1(N,w){let f=N.findIndex((v1)=>v1[0]>=w);if(f<=0)return f===0?N[0]:N.at(-1);let v=N[f-1],e=N[f],I1=(w-v[0])/(e[0]-v[0]);return v.map((v1,Y1)=>v1+(e[Y1]-v1)*I1)}let Q2=Y.junction.verges;for(let N=1;N<W2.length;N++){let[w,f,,v]=W2[N-1],[e,I1,,v1]=W2[N];if(w<Q2[0][0]||e>Q2.at(-1)[0]||X1((w+e)/2))continue;let[,Y1,J1]=f1(Q2,w),[,k1,T1]=f1(Q2,e);for(let[y1,m1,S1,A1]of[[Y1,f,I1,k1],[v,J1,T1,v1]])B1(K,U1(y1,w,0.052),U1(m1,w,0.052),U1(S1,e,0.052),U1(A1,e,0.052),G8("#9a958b"),2)}for(let N of Y.sides){let w=m(N.points,1.7),f=N.kind==="footway",v=N.kind==="cycleway";R1(K,w,0,f?2.45:v?3.1:4.4,f?"#9c968c":v?"#878883":s5,0.067,f?2:1)}for(let N=1;N<W2.length;N++){let[w,f,v,e]=W2[N-1],[I1,v1,Y1,J1]=W2[N],k1=(T1,y1,m1,S1,A1,h1,T2)=>{let G2=Math.max(1,Math.ceil(Math.max(Math.abs(y1-T1),Math.abs(m1-S1))/2));for(let i1=0;i1<G2;i1++){let E2=i1/G2,_2=(i1+1)/G2;B1(K,_1(T1+(y1-T1)*E2,w,A1),_1(T1+(y1-T1)*_2,w,A1),_1(S1+(m1-S1)*_2,I1,A1),_1(S1+(m1-S1)*E2,I1,A1),G8(h1),T2)}};if(k1(f,v,Y1,v1,0.09,"#767875",1),k1(v,e,J1,Y1,0.09,"#777975",1),!X1((w+I1)/2))k1(v-0.22,v+0.22,Y1+0.22,Y1-0.22,0.16,"#c2baa1",0),k1(f-0.16,f+0.1,v1+0.1,v1-0.16,0.12,"#a8a596",0),k1(e-0.1,e+0.16,J1+0.16,J1-0.1,0.12,"#a8a596",0);if(N%28===0&&!X1(w))for(let[T1,y1]of[[(f+v)/2,1],[(v+e)/2,-1]]){let m1=(A1,h1)=>U1(T1+h1,w+y1*A1,0.18),S1=G8("#afd6d9");B1(B,m1(-1.9,-0.18),m1(-1.9,0.18),m1(0.3,0.18),m1(0.3,-0.18),S1),N1(B,m1(0.3,-0.72),m1(0.3,0.72),m1(2,0),S1)}}function e1(N){let w=Y.openings.find(([e,I1])=>N>=e&&N<=I1),[f,v]=w?[w[0]-20,w[1]+20]:[N-12,N+12];return[f1(W2,v)[2]-f1(W2,f)[2],v-f]}for(let N of Y.markings)if(N.type==="crosswalk"){let w=N.points.reduce((f,v)=>f+v[1],0)/N.points.length;$2(N.points,N.depth,e1(w))}else if(N.type==="arrow")J2(F0(N),Y3,0.16);else X2(N.type,m(N.points,1.4));let H2={profile:m,atDistance:t1,flat:U1,crossing:$2,polygon:J2,link:(N,w,f,v)=>R1(K,m(N,1.8),0,w,f,0.068,v),stroke:(N,w)=>X2(N,m(w,1.4)),beam:(N,w,f,v)=>M1(K,N,w,f,v),quad:(N,w,f,v,e)=>B1(K,N,w,f,v,G8(e)),band:(N,w,f,v,e,I1,v1)=>{let Y1=Math.max(1,Math.ceil(Math.max(Math.hypot(w[0]-N[0],w[1]-N[1]),Math.hypot(f[0]-v[0],f[1]-v[1]))/2)),J1=(k1,T1,y1)=>U1(k1[0]+(T1[0]-k1[0])*y1/Y1,k1[1]+(T1[1]-k1[1])*y1/Y1,I1);for(let k1=0;k1<Y1;k1++)B1(K,J1(N,w,k1),J1(N,w,k1+1),J1(v,f,k1+1),J1(v,f,k1),G8(e),v1)},guideArrow:(N,w)=>{let f=F0({center:N,direction:w,length:3.6,movement:"through"}),v=q2.ShapeUtils.triangulateShape(f.map(([e,I1])=>new q2.Vector2(e,I1)),[]);for(let e of v)N1(B,...e.map((I1)=>U1(...f[I1],0.18)),G8("#afd6d9"))}};l5(F.citySections,H2),n5(F.campusStreets,H2);function O2(N,w){return F.citySections.some((f)=>{let[v,e]=f.axis==="x"?[N,w]:[w,N];if(v<f.sections[0][0]||v>f.sections.at(-1)[0])return!1;let[,I1,,,v1]=f1(f.sections,v);return e>=I1-1&&e<=v1+1&&f.crossingStations.some((Y1)=>Math.abs(Y1-v)<9)})}function N2(N,w){return F.citySections.some((f)=>{let[v,e]=f.axis==="x"?[N,w]:[w,N];if(v<f.sections[0][0]||v>f.sections.at(-1)[0])return!1;let[,I1,,,v1]=f1(f.sections,v);return e>=I1-6&&e<=v1+6})}let H=Y.markings.filter((N)=>N.type==="crosswalk").map((N)=>{let w=N.points.reduce((f,v)=>f+v[1],0)/N.points.length;return O0(N.points,e1(w))}),P=(N,w)=>H.some(([f,v])=>{let e=v[0]-f[0],I1=v[1]-f[1],v1=Math.max(0,Math.min(1,((N-f[0])*e+(w-f[1])*I1)/(e*e+I1*I1)));return Math.hypot(f[0]+e*v1-N,f[1]+I1*v1-w)<5});for(let{p:N,axis:w,width:f,marked:v}of F.crossings){let[e,I1]=N,[v1,Y1]=w,J1=-Y1,k1=v1;if(t(e,I1)||P(e,I1)||O2(e,I1)||v==="location only"&&N2(e,I1))continue;$2([[e-J1*f/2,I1-k1*f/2],[e+J1*f/2,I1+k1*f/2]],3.3)}for(let N of F.imagePaint.filter((w)=>!t(...w.points[0])))R1(K,m(N.points),0,N.width,N.color,0.121);for(let[,N]of F.curbs){let w=m(N,1);for(let f=1;f<w.length;f++){let v=w[f-1],e=w[f];M1(K,[v.x,O(v.x,v.z)+0.12,v.z],[e.x,O(e.x,e.z)+0.12,e.z],0.145,"#bab6a6")}}let r=[];for(let{p:N,axis:w,width:f}of F.signals){if(r.some((k1)=>Math.hypot(k1[0]-N[0],k1[1]-N[1])<9))continue;r.push(N);let[v,e]=w,I1=N[1]+v*(f/2+0.8),v1=N[0]-e*(f/2+0.8);if(t(...N)){let[,k1,,T1]=f1(W2,I1);v1=e>0?k1-0.7:T1+0.7}let Y1=O(v1,I1);M1(K,[v1,Y1,I1],[v1,Y1+4.5,I1],0.14,i5);let J1=[v1+e*2.8,Y1+4.35,I1-v*2.8];M1(K,[v1,Y1+4.35,I1],J1,0.13,i5),M1(K,[J1[0],J1[1]-0.72,J1[2]],J1,0.3,"#404845");for(let k1=0;k1<3;k1++){let T1=[J1[0]-v*0.17,J1[1]-0.13-0.23*k1,J1[2]-e*0.17];M1(K,T1,[T1[0]-v*0.05,T1[1],T1[2]-e*0.05],0.13,["#ad7465","#a79764","#688b75"][k1])}}let o=W,h={walk:G8("#8f928e"),fascia:G8("#bec1c0"),soffit:G8("#959a9a"),panel:G8("#c9cbc8"),inner:G8("#b3b5b2"),rail:"#7d878b",pier:"#c2bfb7",tread:G8("#aaa79e"),riser:G8("#8e8b83")},n=0.9,q1=1.15,C1=(N,w,f)=>[N[0]+w[0]*f,N[1]+w[1]*f],W1=(N,w)=>{let f=w[0]-N[0],v=w[1]-N[1],e=Math.hypot(f,v)||1;return[f/e,v/e]},D1=(N,w)=>[N[0],w,N[1]];function r1(N,w,f,v,e){let I1=[e[0]*0.08,e[1]*0.08],Y1=[N[0]-I1[0],N[1]-I1[1]],J1=[w[0]-I1[0],w[1]-I1[1]],k1=[N[0]+I1[0],N[1]+I1[1]],T1=[w[0]+I1[0],w[1]+I1[1]];B1(K,D1(k1,f-n*0.5),D1(T1,v-n*0.5),D1(T1,v+0.3),D1(k1,f+0.3),h.panel),B1(K,D1(Y1,f),D1(J1,v),D1(J1,v+0.3),D1(Y1,f+0.3),h.inner),B1(K,D1(k1,f+0.3),D1(T1,v+0.3),D1(J1,v+0.3),D1(Y1,f+0.3),h.panel);let y1=Math.hypot(w[0]-N[0],w[1]-N[1]),m1=Math.max(1,Math.round(y1/1.5));for(let S1=0;S1<=m1;S1++){let A1=S1/m1,h1=f+(v-f)*A1,T2=N[0]+(w[0]-N[0])*A1,G2=N[1]+(w[1]-N[1])*A1;M1(K,[T2,h1+0.3,G2],[T2,h1+q1,G2],0.06,h.rail)}for(let S1 of[0.7,q1])M1(K,[N[0],f+S1,N[1]],[w[0],v+S1,w[1]],S1===q1?0.07:0.045,h.rail)}function E1(N,w,f,v,e,I1=[!0,!0],v1=n){let Y1=W1(N,w),J1=[-Y1[1],Y1[0]],k1=e/2,T1=[N[0]+J1[0]*k1,N[1]+J1[1]*k1],y1=[N[0]-J1[0]*k1,N[1]-J1[1]*k1],m1=[w[0]+J1[0]*k1,w[1]+J1[1]*k1],S1=[w[0]-J1[0]*k1,w[1]-J1[1]*k1];B1(K,D1(T1,f),D1(m1,v),D1(S1,v),D1(y1,f),h.walk),B1(K,D1(T1,f-v1),D1(m1,v-v1),D1(S1,v-v1),D1(y1,f-v1),h.soffit);for(let[A1,h1]of[[T1,m1],[y1,S1]])B1(K,D1(A1,f),D1(h1,v),D1(h1,v-v1),D1(A1,f-v1),h.fascia);if(I1[0])r1(T1,m1,f,v,J1);if(I1[1])r1(y1,S1,f,v,[-J1[0],-J1[1]])}function o1(N,w,f,v,e=n){let I1=[-w[1],w[0]],v1=v/2,Y1=[N[0]+I1[0]*v1,N[1]+I1[1]*v1],J1=[N[0]-I1[0]*v1,N[1]-I1[1]*v1];return B1(K,D1(Y1,f),D1(J1,f),D1(J1,f-e),D1(Y1,f-e),h.fascia),[Y1,J1]}function R2(N,w,f=0.7){let v=o(N[0],N[1]);if(w-v<0.3)return;M1(K,[N[0],v,N[1]],[N[0],w,N[1]],f,h.pier)}for(let N of K1?.bridges||[]){let w=N.width,f=-1/0;for(let Y1 of N.decks)for(let J1=1;J1<Y1.length;J1++)for(let k1=0;k1<=1;k1+=0.05){let T1=Y1[J1-1][0]+(Y1[J1][0]-Y1[J1-1][0])*k1,y1=Y1[J1-1][1]+(Y1[J1][1]-Y1[J1-1][1])*k1;f=Math.max(f,o(T1,y1))}let v=f+5+n,e=(Y1)=>Y1[0].toFixed(1)+","+Y1[1].toFixed(1),I1=new Map;for(let Y1 of N.flights){if(!I1.has(e(Y1.at)))I1.set(e(Y1.at),[]);I1.get(e(Y1.at)).push(Y1)}let v1=new Map;for(let Y1 of N.decks)for(let J1 of[Y1[0],Y1.at(-1)])v1.set(e(J1),(v1.get(e(J1))||0)+1);for(let Y1 of N.decks)for(let J1=1;J1<Y1.length;J1++){let k1=Y1[J1-1],T1=Y1[J1],y1=W1(k1,T1),m1=[-y1[1],y1[0]],S1=[!1,!1];for(let[A1,h1,T2]of[[k1,-1,!0],[T1,1,!1]]){if(T2?J1!==1:J1!==Y1.length-1)continue;let G2=I1.get(e(A1))||[],i1=v1.get(e(A1))>1,E2=G2.length?Math.max(...G2.map((Y2)=>Y2.width))+0.3:i1?w/2:0.4,_2=C1(A1,y1,h1*E2);if(E1(T2?_2:A1,T2?A1:_2,v,v,w,[!G2.some((Y2)=>Y2.dir[0]*m1[0]+Y2.dir[1]*m1[1]>0.5),!G2.some((Y2)=>Y2.dir[0]*m1[0]+Y2.dir[1]*m1[1]<-0.5)]),!i1){let[Y2,i2]=o1(_2,y1,v,w);if(!G2.some((A2)=>A2.dir[0]*y1[0]*h1+A2.dir[1]*y1[1]*h1>0.5))r1(Y2,i2,v,v,[y1[0]*h1,y1[1]*h1])}let L2=o(A1[0],A1[1]);M1(K,[A1[0]-m1[0]*w*0.25,L2,A1[1]-m1[1]*w*0.25],[A1[0]-m1[0]*w*0.25,v-n,A1[1]-m1[1]*w*0.25],0.8,h.pier),M1(K,[A1[0]+m1[0]*w*0.25,L2,A1[1]+m1[1]*w*0.25],[A1[0]+m1[0]*w*0.25,v-n,A1[1]+m1[1]*w*0.25],0.8,h.pier),M1(K,[A1[0]-m1[0]*w*0.42,v-n-0.35,A1[1]-m1[1]*w*0.42],[A1[0]+m1[0]*w*0.42,v-n-0.35,A1[1]+m1[1]*w*0.42],0.7,h.pier)}if(E1(k1,T1,v,v,w),J1<Y1.length-1){let A1=w/2,h1=T1,T2=[[-A1,-A1],[A1,-A1],[A1,A1],[-A1,A1]].map(([G2,i1])=>[h1[0]+y1[0]*G2+m1[0]*i1,h1[1]+y1[1]*G2+m1[1]*i1]);B1(K,...T2.map((G2)=>D1(G2,v+0.004)),h.walk),B1(K,...T2.map((G2)=>D1(G2,v-n)),h.soffit)}}for(let Y1 of N.flights){let{dir:J1,width:k1}=Y1,T1=N.decks.find((v2)=>e(v2[0])===e(Y1.at)||e(v2.at(-1))===e(Y1.at)),y1=T1?e(T1[0])===e(Y1.at)?W1(T1[1],T1[0]):W1(T1.at(-2),T1.at(-1)):J1,S1=Math.abs(J1[0]*-y1[1]+J1[1]*y1[0])>0.5?C1(C1(Y1.at,y1,k1/2+0.15),J1,w/2):C1(Y1.at,J1,k1+0.3),A1=C1(S1,J1,14),h1=v-o(A1[0],A1[1]),T2=Math.max(4,Math.round(h1/0.155)),G2=h1/T2,i1=0.3,E2=Math.floor(T2/2),_2=1.6,L2=(v2)=>v2*i1+(v2>E2?_2-i1:0),Y2=[-J1[1],J1[0]],i2=k1/2,A2=(v2,l2,s2)=>[S1[0]+J1[0]*v2+Y2[0]*i2*s2,l2,S1[1]+J1[1]*v2+Y2[1]*i2*s2];for(let v2=0;v2<T2;v2++){let l2=v-(v2+1)*G2,s2=L2(v2),c2=v2===E2-1?L2(v2)+_2:L2(v2)+i1;B1(K,A2(s2,l2+G2,-1),A2(s2,l2+G2,1),A2(s2,l2,1),A2(s2,l2,-1),h.riser),B1(K,A2(s2,l2,-1),A2(s2,l2,1),A2(c2,l2,1),A2(c2,l2,-1),h.tread)}let m2=L2(T2-1)+i1;for(let v2 of[-1,1]){let l2=[S1[0]+Y2[0]*i2*v2,S1[1]+Y2[1]*i2*v2],s2=[l2[0]+J1[0]*m2,l2[1]+J1[1]*m2];B1(K,D1(l2,v),D1(s2,v-h1+G2),D1(s2,v-h1-0.35),D1(l2,v-0.75),h.fascia),r1(l2,s2,v,v-h1+G2,[Y2[0]*v2,Y2[1]*v2])}B1(K,A2(0,v-0.75,-1),A2(0,v-0.75,1),A2(m2,v-h1-0.35,1),A2(m2,v-h1-0.35,-1),h.soffit);let A8=C1(S1,J1,L2(E2)+_2/2);R2(A8,v-h1/2-0.3,0.5)}for(let Y1 of N.ramps){let{points:J1,width:k1}=Y1,T1=[0];for(let A1=1;A1<J1.length;A1++)T1.push(T1[A1-1]+Math.hypot(J1[A1][0]-J1[A1-1][0],J1[A1][1]-J1[A1-1][1]));let y1=o(...J1.at(-1))+0.05,m1=T1.at(-1),S1=(A1)=>v+(y1-v)*A1/m1;for(let A1=1;A1<J1.length;A1++){let h1=J1[A1-1],T2=J1[A1],G2=S1(T1[A1-1]),i1=S1(T1[A1]),E2=Math.max(0.45,Math.min(n,Math.min(G2,i1)-o(...T2)));if(E1(h1,T2,G2,i1,k1,[!0,!0],Math.min(G2,i1)-Math.max(o(...h1),o(...T2))<1.6?Math.max(G2,i1)-Math.min(o(...h1),o(...T2)):E2),A1<J1.length-1){let _2=W1(h1,T2),L2=T2,Y2=k1/2,i2=[[L2[0]-_2[0]*Y2-_2[1]*Y2,L2[1]-_2[1]*Y2+_2[0]*Y2],[L2[0]+_2[0]*Y2-_2[1]*Y2,L2[1]+_2[1]*Y2+_2[0]*Y2],[L2[0]+_2[0]*Y2+_2[1]*Y2,L2[1]+_2[1]*Y2-_2[0]*Y2],[L2[0]-_2[0]*Y2+_2[1]*Y2,L2[1]-_2[1]*Y2-_2[0]*Y2]];B1(K,...i2.map((A2)=>D1(A2,i1+0.005)),h.walk)}}for(let A1 of Y1.columns||[]){let h1=0,T2=1/0;for(let E2=0;E2<J1.length;E2++){let _2=Math.hypot(J1[E2][0]-A1[0],J1[E2][1]-A1[1]);if(_2<T2)T2=_2,h1=E2}let G2=0,i1=1/0;for(let E2=1;E2<J1.length;E2++){let _2=J1[E2-1],L2=J1[E2],Y2=L2[0]-_2[0],i2=L2[1]-_2[1],A2=Math.hypot(Y2,i2)||1,m2=Math.max(0,Math.min(1,((A1[0]-_2[0])*Y2+(A1[1]-_2[1])*i2)/(A2*A2))),A8=Math.hypot(_2[0]+Y2*m2-A1[0],_2[1]+i2*m2-A1[1]);if(A8<i1)i1=A8,G2=T1[E2-1]+A2*m2}if(S1(G2)-o(A1[0],A1[1])>1.8)R2(A1,S1(G2)-n,0.55)}}}for(let[N,w]of F.sportsPaint)R1(_,m(w,1.65),0,N,Y3,0.082);for(let[N,w,f,v]of F.goals){let e=O((N[0]+w[0])/2,(N[1]+w[1])/2)+0.055,I1=(v1,Y1,J1=0)=>[v1[0]-f[0]*J1,e+Y1,v1[1]-f[1]*J1];for(let v1 of[N,w])M1(_,I1(v1,0),I1(v1,v),0.1,Y3),M1(_,I1(v1,v),I1(v1,v*0.77,1.1),0.07,Y3),M1(_,I1(v1,v*0.77,1.1),I1(v1,0,1.5),0.07,Y3);M1(_,I1(N,v),I1(w,v),0.1,Y3),M1(_,I1(N,v*0.77,1.1),I1(w,v*0.77,1.1),0.07,Y3)}let O1=new Map;for(let N of U.values()){if(!O1.has(N.group))O1.set(N.group,[]);O1.get(N.group).push({position:N.p,tint:N.c,surface:N.k,...N.group===_?{across:N.a}:{}})}for(let[N,w]of O1)a.push(N===_?w3(N,V2,w,{position:3,tint:3,surface:1,across:3}):w3(N,c1,w,{position:3,tint:3,surface:1}));_.traverse((N)=>{if(N.isMesh)N.onBeforeRender=K2});for(let N of a)N.setWide(H1);for(let N of[K,_])N.traverse((w)=>{if(w.isMesh)w.renderOrder=p3});U.clear(),X()}return p}import*as C3 from"three";function t5($,J,X,W,F,Y,V,Q=[]){let M=window.CAMPUS,D=[],O=new C3.Vector3,K=null;function _(u){if(!V||u.button>0)return;K={id:u.currentTarget.dataset.id,x:u.clientX,y:u.clientY,pointer:u.pointerId},V.dispatchEvent(new PointerEvent("pointerdown",u)),u.preventDefault()}addEventListener("pointerup",(u)=>{if(!K||u.pointerId!==K.pointer)return;let{id:V1,x:G1,y:w1}=K;if(K=null,V1&&Math.hypot(u.clientX-G1,u.clientY-w1)<6)setTimeout(()=>F(V1))},!0),addEventListener("pointercancel",()=>{K=null});let B=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function U(u){let V1=J.get(u.id);if(V1){let w1=u.campus==="thu"&&u.point;return new C3.Vector3(w1?w1[0]:V1.origin[0],V1.bounds[4]+1.3,w1?w1[1]:V1.origin[2])}let G1=u.point;if(!G1){let w1=(u.x-M.screenOrigin[0])/2.1213203436,c1=(u.y-M.screenOrigin[1])/1.0606601718;G1=[(w1+c1)/2,(c1-w1)/2]}return new C3.Vector3(G1[0],W.height(...G1)+0.5,G1[1])}let q={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},L=Object.fromEntries(Object.entries(q).filter(([,u])=>u)),j=new Map;for(let u of $.values()){let V1=U(u);if(!Number.isFinite(V1.x)||!Number.isFinite(V1.z))continue;let G1=B.indexOf(u.district);j.set(u.id,{id:u.id,name:u.name,short:L[u.id],district:u.district,pt:V1,rank:X.has(u.id)||u.major?-1:G1<0?6:G1,known:!["未命名","待核","未核名","地图单体"].some((w1)=>u.name.includes(w1)),source:u.source,title:[u.name,...u.aliases||[]].join(" · ")})}let I=new Map,E=new Map,k=(u,V1)=>Math.floor(u/30)+","+Math.floor(V1/30);for(let u of j.values()){let V1=k(u.pt.x,u.pt.z);if(!E.has(V1))E.set(V1,[]);E.get(V1).push(u)}for(let u of j.values()){let V1=Math.floor(u.pt.x/30),G1=Math.floor(u.pt.z/30);for(let w1=-1;w1<=1;w1++)for(let c1=-1;c1<=1;c1++)for(let V2 of E.get(V1+w1+","+(G1+c1))||[]){if(V2===u||u.name.length<2||V2.name.length<2||!(u.name.includes(V2.name)||V2.name.includes(u.name)))continue;if((u.pt.x-V2.pt.x)**2+(u.pt.z-V2.pt.z)**2>900)continue;if(!I.has(u.id))I.set(u.id,[]);I.get(u.id).push(V2.id)}}let R=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],A=[...j.values()].sort((u,V1)=>u.rank-V1.rank),S=R.map(([u,V1])=>j.has(u)?{...j.get(u),name:V1||j.get(u).name,priority:!0}:null).filter(Boolean),d=new Set(S.map((u)=>u.id)),b=A.filter((u)=>$.get(u.id)?.major&&!d.has(u.id)),a=420,H1={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},i=[...j.values()].filter((u)=>u.known&&((u.id in q)||(u.district in H1))&&!d.has(u.id)&&u.name.length>=2&&u.name.length<=12).map((u)=>({...u,weight:u.id in q?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(u.name)?0.8:H1[u.district]})),p=W.info.labels.map(([u,V1,G1])=>({pt:new C3.Vector3(u,G1-W.info.datum+0.12,V1),n:G1,name:G1+" m"})),g=W.info.laser.map(([u,V1,G1,w1,c1,V2,K2])=>({pt:new C3.Vector3(u,W.height(u,V1)+0.3,V1),name:G1.toFixed(2)+" m · "+w1,title:c1+" · "+V2+" · "+K2})),C=new Map,$1=4,K1=[],N1=0;function U1(u){let V1=performance.now();if(V1-N1<300)return;N1=V1;let G1=u.getBoundingClientRect();K1=[];for(let w1 of Q){let c1=w1.getBoundingClientRect();if(c1.width&&c1.height&&!w1.closest("[hidden]"))K1.push([c1.left-G1.left,c1.top-G1.top,c1.right-G1.left,c1.bottom-G1.top])}}function B1(u,V1,G1,w1,c1,V2){let K2=u-G1/2-$1,m=u+G1/2+$1,x=V1-w1-2,c=V1+2;if(K2<0||m>c1||x<0)return!1;return!K1.some(([R1,M1,a1,B2])=>K2<a1&&m>R1&&x<B2&&c>M1)}function P1(u,V1,G1,w1,c1){U1(V1);let{clientWidth:V2,clientHeight:K2}=V1,m=c1.density==="major",x=[],c=new Set,R1=new Set,M1=0,a1=V2<600,B2=V2<600?12:28,t1=V2<600?42:55;function X2(t,f1,Q2=!1){if(!t)return;if(O.copy(t.pt),c1.flat&&f1==="name")O.y=W.height(O.x,O.z)+0.5;if(O.project(u),O.z<-1||O.z>1||Math.abs(O.x)>1||O.y<-1||!Q2&&O.y>1)return;let e1=f1==="minor";if(e1)f1="name";let H2=e1?a1?10:12:f1==="name"?a1?10.5:13:f1==="zone"?12:6.5,O2=f1==="name"?Q2?18:6:16,N2=(O.x+1)*V2/2,H=Q2?Math.max(40,(1-O.y)*K2/2):(1-O.y)*K2/2,P=(t.name.length*H2+O2)/2,r=f1==="name"?"marker"+(t.id===w1?" selected":e1?" minor":""):"height-label "+f1,o=r+(innerWidth>730?"|w|":"|n|")+t.name,h=C.get(o),n=h?h[0]/2+$1:P;if(N2<n||N2>V2-n||H<(h?h[1]+2:23)||H<23||H>K2-8||h&&!B1(N2,H,h[0],h[1],V2,K2))return;if(!Q2&&m&&f1==="name"&&(H<Math.min(80,K2*0.16)||H>K2-Math.min(95,K2*0.12)))return;let q1=e1?6:m?B2:4,C1=e1?26:m?t1:25;if(!Q2&&(c.has(t.name)||I.get(t.id)?.some((o1)=>R1.has(o1))||x.some(([o1,R2,O1])=>Math.abs(o1-N2)<O1+P+q1&&Math.abs(R2-H)<C1)))return;let W1=D[M1];if(!W1)W1=document.createElement("button"),W1.type="button",W1.onpointerdown=_,W1.onclick=(o1)=>{if((!V||o1.detail===0)&&W1.dataset.id)F(W1.dataset.id)},D.push(W1),Y.append(W1);if(M1++,W1.hidden)W1.hidden=!1;if(W1.className!==r)W1.className=r;if(W1.textContent!==t.name)W1.textContent=t.name;if(!h){let o1=[W1.offsetWidth,W1.offsetHeight];if(o1[0]>0){if(C.set(o,o1),!B1(N2,H,o1[0],o1[1],V2,K2)){W1.hidden=!0,M1--;return}}}let D1=t.title||t.name,r1=t.id||"",E1=f1==="name"?0:-1;if(W1.title!==D1)W1.title=D1;if(W1.dataset.id!==r1)W1.dataset.id=r1;if(W1.tabIndex!==E1)W1.tabIndex=E1;if(W1.style.translate=Math.round(N2)+"px "+Math.round(H)+"px",x.push([N2,H,P]),f1==="name"){if(c.add(t.name),t.id)R1.add(t.id)}}let $2=c1.density!=="none";if($2&&c1.zones)for(let t of c1.zones)X2(t,"zone");if($2){let t=j.get(w1),f1=c1.focusPin?.id===w1?c1.focusPin.pt:null,Q2=t&&c1.top?.(w1);X2(t&&f1?{...t,pt:f1}:t&&Q2>t.pt.y-1.3?{...t,pt:t.pt.clone().setY(Q2+1.3)}:t,"name",!0)}if(c1.laser)for(let t of g)X2(t,"laser");if(c1.contours){for(let t of p)if(t.n%c1.interval===0)X2(t,"contour")}let J2=J.get(w1)?.bounds||$.get(w1)?.bounds,W2=J2?(t)=>t.x>J2[0]-4&&t.x<J2[3]+4&&t.z>J2[2]-4&&t.z<J2[5]+4:()=>!1,X1=A;if(c1.density==="major"){for(let t of b)O.copy(t.pt).project(u),t.distance=O.x**2+O.y**2;X1=[...S,...b.sort((t,f1)=>t.distance-f1.distance)]}let _1=Math.max(4,Math.min(10,Math.round(V2*K2/60000)+1));if($2)for(let t of X1){if(c1.density==="major"&&c.size>=_1)break;if(!t.known||t.id===w1||W2(t.pt)||!t.priority&&(G1>680&&t.rank>4||G1>350&&t.rank>7))continue;X2(t,"name")}if($2&&c1.density==="major"&&G1<a){let t=G1*1.3,f1=c1.center?.x??0,Q2=c1.center?.z??0,e1=[];for(let N2 of i){if(G1>260&&N2.weight>0.3||Math.abs(N2.pt.x-f1)>t||Math.abs(N2.pt.z-Q2)>t||R1.has(N2.id)||N2.id===w1||W2(N2.pt))continue;if(O.copy(N2.pt).project(u),Math.abs(O.x)>0.92||Math.abs(O.y)>0.92)continue;e1.push([N2.weight+Math.hypot(O.x,O.y*0.8),N2])}e1.sort((N2,H)=>N2[0]-H[0]);let H2=V2<600?5:9,O2=0;for(let[,N2]of e1){if(O2>=H2)break;let H=M1;if(X2(N2.short?{...N2,name:N2.short}:N2,"minor"),M1>H)O2++}}for(let t=M1;t<D.length;t++)if(!D[t].hidden)D[t].hidden=!0}return{render:P1,anchor:U}}import{Controls as P7,MOUSE as T3,Quaternion as e5,Spherical as $6,TOUCH as q3,Vector2 as m8,Vector3 as a8,Plane as C7,Ray as q7,MathUtils as T7}from"three";var J6={type:"change"},A0={type:"start"},K6={type:"end"},n3=new q7,Z6=new C7,R7=Math.cos(70*T7.DEG2RAD),B8=new a8,R8=2*Math.PI,o2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},L0=0.000001;class P0 extends P7{constructor($,J=null){super($,J);if(this.state=o2.NONE,this.enabled=!0,this.target=new a8,this.cursor=new a8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:T3.ROTATE,MIDDLE:T3.DOLLY,RIGHT:T3.PAN},this.touches={ONE:q3.ROTATE,TWO:q3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new a8,this._lastQuaternion=new e5,this._lastTargetPosition=new a8,this._quat=new e5().setFromUnitVectors($.up,new a8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $6,this._sphericalDelta=new $6,this._scale=1,this._panOffset=new a8,this._rotateStart=new m8,this._rotateEnd=new m8,this._rotateDelta=new m8,this._panStart=new m8,this._panEnd=new m8,this._panDelta=new m8,this._dollyStart=new m8,this._dollyEnd=new m8,this._dollyDelta=new m8,this._dollyDirection=new a8,this._mouse=new m8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=j7.bind(this),this._onPointerDown=S7.bind(this),this._onPointerUp=z7.bind(this),this._onContextMenu=f7.bind(this),this._onMouseWheel=g7.bind(this),this._onKeyDown=v7.bind(this),this._onTouchStart=x7.bind(this),this._onTouchMove=b7.bind(this),this._onMouseDown=k7.bind(this),this._onMouseMove=w7.bind(this),this._interceptControlDown=y7.bind(this),this._interceptControlUp=u7.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(J6),this.update(),this.state=o2.NONE}update($=null){let J=this.object.position;if(B8.copy(J).sub(this.target),B8.applyQuaternion(this._quat),this._spherical.setFromVector3(B8),this.autoRotate&&this.state===o2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let X=this.minAzimuthAngle,W=this.maxAzimuthAngle;if(isFinite(X)&&isFinite(W)){if(X<-Math.PI)X+=R8;else if(X>Math.PI)X-=R8;if(W<-Math.PI)W+=R8;else if(W>Math.PI)W-=R8;if(X<=W)this._spherical.theta=Math.max(X,Math.min(W,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(X+W)/2?Math.max(X,this._spherical.theta):Math.min(W,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let F=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Y=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),F=Y!=this._spherical.radius}if(B8.setFromSpherical(this._spherical),B8.applyQuaternion(this._quatInverse),J.copy(this.target).add(B8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Y=null;if(this.object.isPerspectiveCamera){let V=B8.length();Y=this._clampDistance(V*this._scale);let Q=V-Y;this.object.position.addScaledVector(this._dollyDirection,Q),this.object.updateMatrixWorld(),F=!!Q}else if(this.object.isOrthographicCamera){let V=new a8(this._mouse.x,this._mouse.y,0);V.unproject(this.object);let Q=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),F=Q!==this.object.zoom;let M=new a8(this._mouse.x,this._mouse.y,0);M.unproject(this.object),this.object.position.sub(M).add(V),this.object.updateMatrixWorld(),Y=B8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Y!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Y).add(this.object.position);else if(n3.origin.copy(this.object.position),n3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(n3.direction))<R7)this.object.lookAt(this.target);else Z6.setFromNormalAndCoplanarPoint(this.object.up,this.target),n3.intersectPlane(Z6,this.target)}else if(this.object.isOrthographicCamera){let Y=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Y!==this.object.zoom)this.object.updateProjectionMatrix(),F=!0}if(this._scale=1,this._performCursorZoom=!1,F||this._lastPosition.distanceToSquared(this.object.position)>L0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>L0||this._lastTargetPosition.distanceToSquared(this.target)>L0)return this.dispatchEvent(J6),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return R8/60*this.autoRotateSpeed*$;else return R8/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){B8.setFromMatrixColumn(J,0),B8.multiplyScalar(-$),this._panOffset.add(B8)}_panUp($,J){if(this.screenSpacePanning===!0)B8.setFromMatrixColumn(J,1);else B8.setFromMatrixColumn(J,0),B8.crossVectors(this.object.up,B8);B8.multiplyScalar($),this._panOffset.add(B8)}_pan($,J){let X=this.domElement;if(this.object.isPerspectiveCamera){let W=this.object.position;B8.copy(W).sub(this.target);let F=B8.length();F*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*F/X.clientHeight,this.object.matrix),this._panUp(2*J*F/X.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/X.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/X.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let X=this.domElement.getBoundingClientRect(),W=$-X.left,F=J-X.top,Y=X.width,V=X.height;this._mouse.x=W/Y*2-1,this._mouse.y=-(F/V)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(R8*this._rotateDelta.x/J.clientHeight),this._rotateUp(R8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(R8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-R8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(R8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-R8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),W=0.5*($.pageY+J.y);this._rotateStart.set(X,W)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),W=0.5*($.pageY+J.y);this._panStart.set(X,W)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,W=$.pageY-J.y,F=Math.sqrt(X*X+W*W);this._dollyStart.set(0,F)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),W=0.5*($.pageX+X.x),F=0.5*($.pageY+X.y);this._rotateEnd.set(W,F)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(R8*this._rotateDelta.x/J.clientHeight),this._rotateUp(R8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),W=0.5*($.pageY+J.y);this._panEnd.set(X,W)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,W=$.pageY-J.y,F=Math.sqrt(X*X+W*W);this._dollyEnd.set(0,F),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Y=($.pageX+J.x)*0.5,V=($.pageY+J.y)*0.5;this._updateZoomParameters(Y,V)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new m8,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,X={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:X.deltaY*=16;break;case 2:X.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)X.deltaY*=10;return X}}function S7($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function j7($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function z7($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(K6),this.state=o2.NONE;break;case 1:let J=this._pointers[0],X=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:X.x,pageY:X.y});break}}function k7($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case T3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=o2.DOLLY;break;case T3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=o2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=o2.ROTATE}break;case T3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=o2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=o2.PAN}break;default:this.state=o2.NONE}if(this.state!==o2.NONE)this.dispatchEvent(A0)}function w7($){switch(this.state){case o2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case o2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case o2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function g7($){if(this.enabled===!1||this.enableZoom===!1||this.state!==o2.NONE)return;$.preventDefault(),this.dispatchEvent(A0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(K6)}function v7($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function x7($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case q3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=o2.TOUCH_ROTATE;break;case q3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=o2.TOUCH_PAN;break;default:this.state=o2.NONE}break;case 2:switch(this.touches.TWO){case q3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=o2.TOUCH_DOLLY_PAN;break;case q3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=o2.TOUCH_DOLLY_ROTATE;break;default:this.state=o2.NONE}break;default:this.state=o2.NONE}if(this.state!==o2.NONE)this.dispatchEvent(A0)}function b7($){switch(this._trackPointer($),this.state){case o2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case o2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case o2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case o2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=o2.NONE}}function f7($){if(this.enabled===!1)return;$.preventDefault()}function y7($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function u7($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as z1 from"three";import*as D8 from"three";function X6($,J,X,W,F){let Y=!1,V=null,Q=0,M=new D8.Box3;for(let D of J.models)if(D.signs)M.expandByPoint(new D8.Vector3(...D.bounds.slice(0,3))),M.expandByPoint(new D8.Vector3(...D.bounds.slice(3)));return function(O){let K=J.signTexture;if(!K||V||Y||Date.now()<Q||!O.intersectsBox(M))return;Y=!0,V8(X+K.file+"?v="+J.geometryRevision,{priority:"low"}).then((_)=>{_.anisotropy=8;let B=[],U=[],q=[];for(let I of J.models){let E=I.signs;if(!E)continue;for(let k=0;k<E.length;k+=5){for(let R=0;R<3;R++)B.push(I.origin[R]+E[k+R]/64);U.push(E[k+3]/(16*K.size[0]),E[k+4]/(16*K.size[1]))}}for(let I=0;I<B.length/9;I++){let E=(B1)=>B.slice(I*9+B1*3,I*9+B1*3+3),k=(B1)=>U.slice(I*6+B1*2,I*6+B1*2+2),[R,A,S]=[E(0),E(1),E(2)],[d,b,a]=[k(0),k(1),k(2)],H1=[0,1,2].map((B1)=>A[B1]-R[B1]),i=[0,1,2].map((B1)=>S[B1]-R[B1]),p=[b[0]-d[0],b[1]-d[1]],g=[a[0]-d[0],a[1]-d[1]],C=p[0]*g[1]-p[1]*g[0]||0.000000000001,$1=[0,1,2].map((B1)=>(H1[B1]*g[1]-i[B1]*p[1])/C),K1=[0,1,2].map((B1)=>(i[B1]*p[0]-H1[B1]*g[0])/C),N1=[-($1[1]*K1[2]-$1[2]*K1[1]),-($1[2]*K1[0]-$1[0]*K1[2]),-($1[0]*K1[1]-$1[1]*K1[0])],U1=Math.hypot(...N1)||1;for(let B1=0;B1<3;B1++)q.push(N1[0]/U1,N1[1]/U1,N1[2]/U1)}let L=new D8.BufferGeometry;L.setAttribute("position",new D8.Float32BufferAttribute(B,3)),L.setAttribute("uv",new D8.Float32BufferAttribute(U,2)),L.setAttribute("facing",new D8.Float32BufferAttribute(q,3));let j=new D8.ShaderMaterial({uniforms:{...W,lettering:{value:_}},side:D8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
        `});V=new D8.Mesh(L,j),s8(V,()=>{$.add(V),F()})},()=>{Y=!1,Q=Date.now()+5000})}}function Y6($,J,X,W,F){let Y=null,V=null,Q=null,M,D=[],O=new Map;function K(U){for(let q of U)W(q)}function _(){clearTimeout(M),Q?.terminate(),Q=null,K(D),D=[]}function B(U){if(U!==null&&Date.now()<(O.get(U)||0))U=null;if(U===V)return;if(_(),V=U,Y)K(Y.meshes),Y=null;if(U===null)return;M=setTimeout(()=>{let q=$[U],L=q.parts,j=0;Q=new Worker("orbit-worker.js");let I=()=>{O.set(U,Date.now()+30000),_(),V=null,F()};function E(){let[k,R]=L[j];Q.postMessage({key:U,url:"art/3d/parts/"+q.file+"-"+k+".bin.gz"+J,roofs:!0,groups:[[{index:U,origin:q.origin,offset:0,count:R,retint:q.retint}]]})}Q.onerror=I,Q.onmessage=({data:k})=>{if(k.error){I();return}if(k.batch){let R=X(k.batch);R.visible=!1,D.push(R)}if(k.done&&++j===L.length){Y={index:U,meshes:D},D=[],Q.terminate(),Q=null;for(let R of Y.meshes)R.visible=!0;F()}else if(k.done)E()},E()},180)}return{update:B,showing:(U)=>Y?.index===U,requested:()=>V,meshes:()=>Y?.meshes||[]}}import*as b8 from"three";var Q6={},C0=6,V6=14;function o3(){return 0}function q0($){let J=(X)=>{let W=o3(X)>0;if(W==="FACADES"in $.defines)return;if(W)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(X8.tier),H8(J)}function h7($,J){let X=Q6[J.includes("tsinghua")?"thu":"pku"]||{},W=new Float32Array($.length*C0*4);for(let[Y,V]of $.entries()){let Q=X[V.id];if(!Q)continue;let M=Y*C0*4,D=Q.ent||[],O=D[0]||[0,0,-1,0],K=D[1]||[0,0,-1,0];W.set([V.bounds[1],Q.fh,Q.g,Q.st],M),W.set([Q.wall[0]/255,Q.wall[1]/255,Q.wall[2]/255,Q.sty+16*(Q.flat||0)],M+4),W.set([Q.w[0],Q.w[1],Q.w[2],Q.w[3]],M+8),W.set([Q.frame[0]/255,Q.frame[1]/255,Q.frame[2]/255,Q.px],M+12),W.set([Q.pz,O[0],O[1],O[2]*8+O[3]],M+16);let _=Q.base?(Q.base[0]>>3<<10|Q.base[1]>>3<<5|Q.base[2]>>3)*4+(Q.bs||1):0;W.set([K[0],K[1],K[2]*8+K[3],_],M+20)}let F=new b8.DataTexture(W,C0,$.length,b8.RGBAFormat,b8.FloatType);return F.needsUpdate=!0,F}function B6($,J){let X={facadeTex:{value:h7($,J)},facadeLevel:{value:o3(X8.tier)}};return H8((W)=>{X.facadeLevel.value=o3(W)}),X}var H6=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,N6=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${V6}.)return f;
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
}`;function W6($,J,X){let F=(Q6[X.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!F||!F.ent||o3(X8.tier)===0)return null;let Y=[],V=[],Q=[0.8,0.79,0.76],M=[0.7,0.69,0.66];function D(K,_,B,U,q,L,j){let I=[[K,_,B],[U,_,B],[U,q,B],[K,q,B],[K,_,L],[U,_,L],[U,q,L],[K,q,L]],E=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[k,R,A,S]of E)for(let d of[k,R,A,k,A,S])Y.push(...I[d]),V.push(j[0]*255,j[1]*255,j[2]*255,V6)}for(let[K,_,B,U]of F.ent){let S=function(d,b,a,H1,i,p,g){let C=[K+j*d+q*a,K+j*b+q*a,K+j*b+q*H1,K+j*d+q*H1],$1=[_+I*d+L*a,_+I*b+L*a,_+I*b+L*H1,_+I*d+L*H1];D(Math.min(...C),i,Math.min(...$1),Math.max(...C),p,Math.max(...$1),g)},q=B===0?1:B===1?-1:0,L=B===3?1:B===4?-1:0,j=L,I=-q,E=$.bounds[1],k=U/2+0.7,R=U>3?2.2:1.6,A=Math.min(F.g-0.25,3.05);if(S(-k,k,-0.4,R,E+A-0.22,E+A,Q),U>3)S(-k+0.15,-k+0.4,R-0.35,R-0.1,E,E+A-0.22,M),S(k-0.4,k-0.15,R-0.35,R-0.1,E,E+A-0.22,M);for(let d=0;d<3;d++)S(-k+0.2-d*0.12,k-0.2+d*0.12,-0.3,0.5+(d+1)*0.32,E-0.02,E+0.38-d*0.12,M)}let O=new b8.BufferGeometry;return O.setAttribute("position",new b8.BufferAttribute(new Float32Array(Y),3)),O.setAttribute("tint",new b8.BufferAttribute(new Uint8Array(V),4,!0)),O.setAttribute("owner",new b8.BufferAttribute(new Uint16Array(Y.length/3).fill(J),1)),O.computeBoundingSphere(),O.computeBoundingBox(),O}import*as f8 from"three";function M6($,J){let X=1/0,W=1/0,F=1/0,Y=-1/0,V=-1/0,Q=-1/0;for(let M=0;M<J.length;M+=3){let D=J[M],O=J[M+1],K=J[M+2];if(D<X)X=D;if(D>Y)Y=D;if(O<W)W=O;if(O>V)V=O;if(K<F)F=K;if(K>Q)Q=K}if(!(X<=Y)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new f8.Box3(new f8.Vector3(X,W,F),new f8.Vector3(Y,V,Q)),$.boundingSphere=new f8.Sphere(new f8.Vector3((X+Y)/2,(W+V)/2,(F+Q)/2),Math.hypot(Y-X,V-W,Q-F)/2)}function U6($){let J=1/0,X=1/0,W=1/0,F=-1/0,Y=-1/0,V=-1/0;for(let Q=0;Q<$.length;Q+=3){let M=$[Q],D=$[Q+1],O=$[Q+2];if(M<J)J=M;if(M>F)F=M;if(D<X)X=D;if(D>Y)Y=D;if(O<W)W=O;if(O>V)V=O}return J<=F?new f8.Box3(new f8.Vector3(J,X,W),new f8.Vector3(F,Y,V)):new f8.Box3}import*as Z2 from"three";var p7=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],m7=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],c7=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],d7=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class T0 extends Error{}var x3=null;function l7(){if(x3)return x3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};x3=class{constructor(X){this.real=X,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=x3.prototype;for(let X of c7)if(X in $)J[X]=function(...W){this.ops.push(1,X,W)};for(let X of p7)if(X in $)J[X]=function(...W){if(this.ops.push(1,X,W),this.mirror[X](...W),X==="save")this.stack.push({...this.state});else if(X==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let X of m7)if(X in $)J[X]=function(...W){return this.real[X](...W)};for(let X of d7)if(X in $)Object.defineProperty(J,X,{get(){return X in this.state?this.state[X]:this.real[X]},set(W){this.state[X]=W,this.ops.push(0,X,W)}});for(let X of Object.getOwnPropertyNames($))if(!(X in J)&&typeof Object.getOwnPropertyDescriptor($,X).value==="function")J[X]=()=>{throw new T0(X)};return x3}var i3=null;function G6($,J,X){let W=l7();if(!i3){let Y=document.createElement("canvas");Y.width=Y.height=1,i3=Y.getContext("2d")}i3.setTransform($.getTransform());let F=new W($);F.mirror=i3;try{J(F,...X)}catch(Y){if(Y instanceof T0)return null;throw Y}return F.ops}function D6($,J,X,W){let F=X;while(F<J.length){let Y=Math.min(J.length,F+1536);for(;F<Y;F+=3)if(J[F]===0)$[J[F+1]]=J[F+2];else $[J[F+1]](...J[F+2]);if(performance.now()>=W)break}return F}function I6($,J,X){$.updateMatrixWorld(!0);let W=new Map;$.traverse((Y)=>{if(Y.isMesh&&Y.geometry?.attributes.position)W.set(Y.geometry,(W.get(Y.geometry)||0)+1)});let F=0;return $.traverse((Y)=>{if(!Y.isMesh||Y.isInstancedMesh||!Y.geometry?.attributes.position)return;let V=Y.matrixWorld.elements,Q=Y.geometry.attributes.position;if(Math.abs(V[1])>0.000001||Math.abs(V[9])>0.000001||Math.abs(V[4])>0.000001||Math.abs(V[6])>0.000001||!(V[5]>0))return;let M=Q,D=!1;for(let O=0;O<Q.count;O++){let K=Q.getX(O),_=Q.getY(O),B=Q.getZ(O),U=V[1]*K+V[5]*_+V[9]*B+V[13];if(U>X+0.12)continue;let q=V[0]*K+V[4]*_+V[8]*B+V[12],L=V[2]*K+V[6]*_+V[10]*B+V[14],j=J(q,L);if(!(U-j>0.1))continue;if(!D){if(W.get(Y.geometry)>1)Y.geometry=Y.geometry.clone(),W.set(Y.geometry,1);M=Y.geometry.attributes.position,D=!0}M.setY(O,_+(j-0.05-U)/V[5]),F++}if(D)M.needsUpdate=!0,Y.geometry.computeBoundingBox(),Y.geometry.computeBoundingSphere()}),F}var Z3=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-5w99ta4d.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-sjvj8zqr.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-ap8tc0qn.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-0ne22syy.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-r2n32y2y.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-kar7eakf.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-esazc7g1.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-33p516fw.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-sw928b4q.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-nb5yfq1g.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-vcwaqy8n.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-j0ewexv4.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-4xe15d7y.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-xd71c4f7.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-mr6zybkt.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-x67q33s5.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-g4r7aeyq.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-q3nr3aag.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-rsj62e5v.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-21hwgsy9.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-4dbdk2yz.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-wsxj74d8.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-4g5x4d6q.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-4g5x4d6q.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-4g5x4d6q.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-4g5x4d6q.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-1v8ss1sw.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-1v8ss1sw.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-8n7xwh2g.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-742w9a92.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-akrbnr7d.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-zbmrae5k.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-4sa20pen.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-dxnfnex5.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-z8ttb16a.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-nzqdshvn.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-phakz6qr.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-7q55q433.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-w92bs36z.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-2fcw5v5g.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-mfmj52x6.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-vtbmvw89.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-p7qfp3k3.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-p7qfp3k3.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-p7qfp3k3.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-8rax4yzv.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-jvfh7qpv.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-jvfh7qpv.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-jvfh7qpv.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-jvfh7qpv.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-5tf33h6s.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-j6gxftr1.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-yefmrmg2.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-98qnxs6j.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-8n998qgh.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-w45c512e.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-n99tvc71.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-bym5z0kc.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-sdvd2nmx.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-svcmcwbt.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-hgak1dzc.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-6e0m8fam.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-henzffcr.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-s5eqsr5w.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-am09s0tp.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-sk4h9s71.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-k729rw1k.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-txrn2dy6.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-mmh4e8wr.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-1bdrhvv1.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-4pb5pgz8.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-ab953t2h.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-sfdeyx5e.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-mng4mwge.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-5vm8b36s.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-xb4tt61g.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-w53s8z8v.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-ayk55324.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-ayk55324.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-ayk55324.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-vd2412bx.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-1nztjr9d.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-nf5eqz7h.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-1xskm1jg.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-bwhqmrg9.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-b42dc99q.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-xe9xdtmf.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-xe9xdtmf.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-b3qsfga3.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-j7f38b05.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-5ypmp74j.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-8bberr6b.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-1m2ds7z8.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-z5r8cq24.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-aerknzxz.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-ebmh0y0d.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-kzpp457j.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-hrsvmgrr.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-x7zrema5.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-xf06twwk.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-f7a85pt1.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-ntsjmazy.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-3n96k9gf.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-p6cabagf.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-3jndq8kj.js")}],R0=[8000,20000,40000],O6=[[453.4,134.8,7]];function j0($){let J=Z3.find((X)=>X.view&&(X.replaces.includes($)||X.place===$||X.clip?.model===$));return J?{tilt:25,...J.view}:null}function _6($={}){let J={...g1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new Z2.Vector3(...E6($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new Z2.Vector2(0,1)},flood:{value:new Z2.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new Z2.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},X={};if($.fine)X.FINE=1;if($.flat)X.FLAT=1;if($.batch)X.BATCH=1;if($.vine)X.VINE=1;if($.lawn)X.LAWN=1;if($.roofTiles)X.ROOF_TILES=1;return new Z2.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??Z2.FrontSide,defines:X,vertexShader:`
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
      }`})}var S0=new WeakMap;function F6($){if(S0.has($))return S0.get($);let J=$.image,X=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),W=()=>[1,1,1,1];try{let F=document.createElement("canvas");F.width=F.height=X;let Y=F.getContext("2d",{willReadFrequently:!0});Y.drawImage(J,0,0,X,X);let V=Y.getImageData(0,0,X,X).data,Q=new Float64Array((X+1)*(X+1)*4);for(let O=0;O<X;O++)for(let K=0;K<X;K++)for(let _=0;_<4;_++){let B=((O+1)*(X+1)+K+1)*4+_;Q[B]=V[(O*X+K)*4+_]/255+Q[B-4]+Q[B-(X+1)*4]-Q[B-(X+1)*4-4]}let M=(O,K,_,B,U)=>{let q=(_-O)*(B-K);for(let L=0;L<4;L++)U[L]+=Q[(B*(X+1)+_)*4+L]-Q[(K*(X+1)+_)*4+L]-Q[(B*(X+1)+O)*4+L]+Q[(K*(X+1)+O)*4+L];return q},D=(O,K)=>{if(K-O>=1)return[[0,X]];let _=O-Math.floor(O),B=_+(K-O),U=Math.floor(_*X),q=Math.max(U+1,Math.ceil(B*X));return q<=X?[[U,q]]:[[U,X],[0,q-X]]};W=(O,K,_,B)=>{let U=[0,0,0,0],q=0;if($.flipY){let L=1-B;B=1-K,K=L}for(let[L,j]of D(O,_))for(let[I,E]of D(K,B))q+=M(L,I,j,E,U);return U.map((L)=>L/Math.max(1,q))}}catch{}return S0.set($,W),W}function n7($,J){let X=[],W=[],F=[],Y=[];$.updateMatrixWorld(!0);let V=new Z2.Vector3;return $.traverse((Q)=>{if(!Q.isMesh)return;let M=Q.geometry.index?Q.geometry.toNonIndexed():Q.geometry,D=Q.material.uniforms||{},O=M.attributes.position,K=M.attributes.color,_=M.attributes.uv,B=D.hasMap?.value>0.5?D.map.value:null,U=B?F6(B):null,q=D.tintColor?.value||{x:1,y:1,z:1},L=D.glow?.value||0,j=D.flood?.value;for(let I=0;I+2<O.count;I+=3){let E=[1,1,1,1];if(U&&_){let k=[_.getX(I),_.getX(I+1),_.getX(I+2)],R=[_.getY(I),_.getY(I+1),_.getY(I+2)];E=U(Math.min(...k),Math.min(...R),Math.max(...k)+0.0001,Math.max(...R)+0.0001)}for(let k=I;k<I+3;k++){V.fromBufferAttribute(O,k).applyMatrix4(Q.matrixWorld),X.push(V.x,V.y,V.z);let R=K?K.getX(k):1,A=K?K.getY(k):1,S=K?K.getZ(k):1;W.push(R*q.x*E[0],A*q.y*E[1],S*q.z*E[2]);let d=j?.x>0?j.x*Math.exp(-Math.max(0,V.y-j.y)/j.z)*(0.3*R*q.x*E[0]+0.59*A*q.y*E[1]+0.11*S*q.z*E[2])*1.1:0;F.push(L*(1-E[3])+d),Y.push(J)}}}),{pos:X,col:W,glow:F,slots:Y}}function E6($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function o7($,J){let X=[],W=0;for(let K of $){let _=K.geometry;if(_.index)_=_.toNonIndexed();if(K.matrix)_=_.clone().applyMatrix4(K.matrix);if(!_.attributes.normal)_.computeVertexNormals();let B=_.attributes.position.array,U=_.attributes.normal.array,q=_.attributes.uv?.array,L=B.length/3;if(K.uv){let[j,I,E,k]=K.uv,R=new Float32Array(L*2);for(let A=0;A<L;A++){let S=q?Math.min(1,Math.max(0,q[2*A])):0.5,d=q?Math.min(1,Math.max(0,q[2*A+1])):0.5;R[2*A]=j+S*E,R[2*A+1]=I+(1-d)*k}q=R}X.push({part:K,p:B,n:U,uv:q,count:L}),W+=L}let F=new Float32Array(W*3),Y=new Float32Array(W*3),V=new Float32Array(W*3),Q=new Float32Array(W*2),M=0;for(let{part:K,p:_,n:B,uv:U,count:q}of X){if(F.set(_,M*3),Y.set(B.length===_.length?B:B.subarray(0,_.length),M*3),K.colors)V.set(K.colors.length>q*3?K.colors.slice(0,q*3):K.colors,M*3);else{let[L,j,I]=E6(K.color??16777215);for(let E=M*3,k=(M+q)*3;E<k;E+=3)V[E]=L,V[E+1]=j,V[E+2]=I}if(U)Q.set(U.length>q*2?U.subarray(0,q*2):U,M*2);M+=q}let D=new Z2.BufferGeometry;D.setAttribute("position",new Z2.BufferAttribute(F,3)),D.setAttribute("normal",new Z2.BufferAttribute(Y,3)),D.setAttribute("color",new Z2.BufferAttribute(V,3)),D.setAttribute("uv",new Z2.BufferAttribute(Q,2)),D.computeBoundingSphere(),D.computeBoundingBox();let O=new Z2.Mesh(D,J);return O.layers.enable(2),O}function i7($){let J=0;return $.traverse((X)=>{if(X.isMesh){let W=X.geometry;J+=(W.index?W.index.count:W.attributes.position.count)/3}}),J}function c8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let X=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let W of X){for(let F of Object.keys(W.uniforms||{}))if(F==="map"&&W.uniforms.map.value)W.uniforms.map.value.dispose();W.dispose()}})}function L6($,J,X,W,F=()=>{}){let Y=0,V=120,Q=()=>{if(!Y)Y=setTimeout(()=>{Y=0,F()},V)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let M=new Z2.Group;M.name="landmarks",$.add(M);let D=new Z2.Frustum,O=new Z2.Matrix4,K=[];for(let H of Z3){if(!H.load)continue;let P=J.find((C1)=>C1.campus===H.campus);if(!P)continue;let r=H.replaces.map((C1)=>P.models.find((W1)=>W1.id===C1)).filter(Boolean);if(H.replaces.length&&!r.length)continue;let o=H.clip&&P.models.find((C1)=>C1.id===H.clip.model);if(H.clip&&!o)continue;if(o&&!r.length)r.push(o);let h=new Z2.Box3;if(r.length&&!H.at)for(let C1 of r)h.expandByPoint(new Z2.Vector3(...C1.bounds.slice(0,3))),h.expandByPoint(new Z2.Vector3(...C1.bounds.slice(3)));else{let[C1,W1]=H.at,D1=X(C1,W1),r1=H.radius;h.set(new Z2.Vector3(C1-r1,D1-1,W1-r1),new Z2.Vector3(C1+r1,D1+r1*1.5,W1+r1))}let n=r[0],q1=n?{origin:n.origin,bounds:n.bounds,ground:n.bounds[1],center:{x:(n.bounds[0]+n.bounds[3])/2,z:(n.bounds[2]+n.bounds[5])/2},size:{x:n.bounds[3]-n.bounds[0],y:n.bounds[4]-n.bounds[1],z:n.bounds[5]-n.bounds[2]}}:{origin:[H.at[0],X(...H.at),H.at[1]],bounds:h.min.toArray().concat(h.max.toArray()),ground:X(...H.at),center:{x:H.at[0],z:H.at[1]},size:{x:H.radius*2,y:H.radius*1.5,z:H.radius*2}};K.push({spec:H,region:P,anchor:q1,box:h,size:h.getSize(new Z2.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:K.length,baked:null})}let _=Math.max(1,K.length),B=new Uint8Array(_).fill(255),U=new Z2.DataTexture(B,_,1,Z2.RedFormat,Z2.UnsignedByteType);U.needsUpdate=!0;let q=_6({batch:!0,flat:!0,side:Z2.DoubleSide,snow:0.8,wet:0.4,hidden:U,hiddenCount:_}),L=new Map,j=!1;function I(H,P){return E(H,P?1:0)}function E(H,P){return R(H,P>=1?255:Math.round(Math.max(0,P)*127))}function k(H,P){return R(H,P<=0?255:P>=1?0:128+Math.round(P*126))}function R(H,P){if(B[H.slot]===P)return!1;return B[H.slot]=P,U.needsUpdate=!0,!0}function A(){for(let H of K)if(H.target==="far"&&H.shown!=="far"&&(H.shown!==null||!H.hidden)&&a(H))C(H,"far")}let S=260,d=new Set,b=0,a=(H)=>{let P=L.get(H.spec.campus);return Boolean(H.baked&&P?.mesh&&!P.dirty&&P.mesh.parent)};function H1(H){let P=d.delete(H);H.fade=null;let r=H.built.get("prev");if(r&&H.shown!=="prev")H.built.delete("prev"),M.remove(r),c8(r),P=!0;for(let[o,h]of H.built){let n=o===H.shown,q1=h.userData.fade?.value;if(h.visible!==n||q1&&(q1.x!==0||q1.y!==1))P=!0;h.visible=n,q1?.set(0,1)}return I(H,H.shown!=="far")||P}function i(H){b=0;for(let P of d){let r=P.fade,o=Math.min(1,O3(r,H,r.duration)/r.duration);if(o>=1){p(P);continue}if(r.voxels){let n=r.voxels!=="near";for(let[q1,C1]of P.built)if(C1.visible=q1===r.to,q1===r.to)C1.userData.fade?.value.set(...n?[0,o]:[1-o,1]);if(r.to!=="far")I(P,!0);else if(n)k(P,o);else E(P,1-o);continue}let h=r.to==="far"?1-o:o;for(let[n,q1]of P.built){let C1=n===r.to?!0:n===r.from?!1:null;if(q1.visible=C1!==null,C1!==null)q1.userData.fade?.value.set(...C1===(r.to!=="far")?[0,h]:[h,1])}if(r.to==="far"||r.from==="far")E(P,h);else I(P,!0)}if(W(),d.size)b=requestAnimationFrame(i)}function p(H){let P=H.fade;if(H1(H),H.clipAfter)H.clipAfter=!1,K2(H);if(P.voxels||P.from!=="far"&&P.from!==null)Q()}function g(H,P){if(H.fade=P,H3()){p(H),W();return}if(d.add(H),!b)b=requestAnimationFrame(i)}function C(H,P){if(H.fade?.to===P)return;if(H.ahead===P)H.ahead=void 0,J2.delete(H);let r=H.fade?H.fade.to:H.shown;if(r===null&&H.hidden&&B[H.slot]===0&&a(H))r="far";let o=H.fade?H1(H):!1,h=P==="far"?a(H):H.built.has(P),n=r!==null&&(r==="far"?a(H):H.built.has(r));if(P==="far"&&!h&&n){if(o)W();return}if(P==="far"&&!h&&r===null&&!H.hidden){if(o)W();return}if(r===null&&h&&$1(H,P))return;if(H.shown=P,r===P||!h||!n){if(H1(H)||o)W();return}if(g(H,{from:r,to:P,start:performance.now(),duration:S}),P!=="far")Q()}function $1(H,P){if(H.hidden&&(H.spec.replaces.length||H.spec.clip))return!1;let r=H.region.architecture,o=new Set(H.spec.replaces.map((q1)=>r.level(q1))),h=!H.spec.replaces.length||H.spec.clip?"none":o.size===1?[...o][0]:null;if(!h){if(H.voxelTries=(H.voxelTries||0)+1,H.voxelTries>4)return!1;for(let q1 of H.spec.replaces)if(r.level(q1)==="near")r.yieldTo(q1);return clearTimeout(H.voxelTimer),H.voxelTimer=setTimeout(()=>{if(H.shown===null&&H.target===P&&!H.fade)C(H,P)},S+80),!0}H.voxelTries=0;let n=S;if(H.spec.clip)H.clipAfter=!0;else{for(let q1 of H.spec.replaces)r.replace(q1,!0,n);H.hidden=!0}return H.shown=P,Q(),g(H,{from:null,to:P,start:performance.now(),duration:n,voxels:h}),!0}function K1(){j=!1;for(let[H,P]of L){if(!P.dirty)continue;P.dirty=!1;let r=K.filter((E1)=>E1.spec.campus===H&&E1.baked),o=r.reduce((E1,o1)=>E1+o1.baked.slots.length,0),h=new Float32Array(o*3),n=new Float32Array(o*3),q1=new Float32Array(o),C1=new Float32Array(o),W1=0;for(let E1 of r)h.set(E1.baked.pos,W1*3),n.set(E1.baked.col,W1*3),q1.set(E1.baked.glow,W1),C1.set(E1.baked.slots,W1),W1+=E1.baked.slots.length;let D1=new Z2.BufferGeometry;D1.setAttribute("position",new Z2.BufferAttribute(h,3)),D1.setAttribute("color",new Z2.BufferAttribute(n,3)),D1.setAttribute("glowAmount",new Z2.BufferAttribute(q1,1)),D1.setAttribute("slot",new Z2.BufferAttribute(C1,1)),D1.setAttribute("normal",new Z2.BufferAttribute(new Float32Array(o*3),3)),D1.setAttribute("uv",new Z2.BufferAttribute(new Float32Array(o*2),2));let r1=new Z2.Box3;for(let E1 of r)r1.union(E1.baked.box);if(D1.boundingBox=r1,D1.boundingSphere=r1.isEmpty()?new Z2.Sphere:r1.getBoundingSphere(new Z2.Sphere),P.mesh)P.mesh.geometry.dispose(),P.mesh.geometry=D1;else{P.mesh=new Z2.Mesh(D1,q),P.mesh.renderOrder=r8,P.mesh.layers.enable(2),P.mesh.userData.batch=H,P.mesh.frustumCulled=!0;let E1=P.mesh;s8(E1,()=>{M.add(E1),A(),Q(),W()})}}A(),Q(),W()}function N1(H,P){let r=n7(P,H.slot);return r.box=U6(r.pos),r.textureSize=b2().textureSize,c8(P),r}function U1(H,P){H.baked=P?N1(H,P):H.prebaked,H.prebaked=null;let r=L.get(H.spec.campus)||{mesh:null,dirty:!1};if(L.set(H.spec.campus,r),r.dirty=!0,!j)j=!0,setTimeout(K1,120)}function B1(H,P,r=!1){let h=b2().textureSize,n=[];return n.fade={value:new Z2.Vector2(0,1)},{THREE:Z2,detail:P,budget:R0[P],anchor:H.anchor,ground:X,textureSize:h,paints:n,material:(q1)=>_6({fade:n.fade,ground:H.anchor.ground,planSide:Math.min(H.anchor.size.x,H.anchor.size.z),...H.spec.floodlit?{flood:{strength:H.spec.floodlit,base:H.anchor.ground,reach:H.spec.floodReach}}:{},...q1}),merge:o7,dispose:c8,canvas(q1,C1,W1){let D1=Math.min(1,h/Math.max(q1,C1)),r1=document.createElement("canvas");r1.width=Math.max(1,Math.round(q1*D1)),r1.height=Math.max(1,Math.round(C1*D1));let E1=r1.getContext("2d",{willReadFrequently:!0});E1.scale(D1,D1);for(let R2 of[W1].flat())n.push({c:E1,draw:R2,args:[q1,C1]});let o1=new Z2.CanvasTexture(r1);return n.textures=[...n.textures||[],o1],o1.flipY=!1,o1.anisotropy=4,o1.wrapS=o1.wrapT=Z2.RepeatWrapping,o1}}}let P1=null;function u(H,P,r=!1){let o=r?"far":P,h=b2().textureSize,n=H.prebuilt.get(o);if(n){if(H.prebuilt.delete(o),n.textureSize===h)return n.object;c8(n.object)}if(P1)return null;try{let q1=B1(H,P,r),C1=H.module.build(q1);if(H.module.footing!==!1)I6(C1,X,H.anchor.ground);C1.userData.fade=q1.paints.fade;let W1=i7(C1);if(W1>R0[P])console.warn("Landmark",H.spec.id,"detail",P,"uses",W1,"triangles (budget",R0[P]+")");let D1=[...q1.paints];if(r)for(let r1 of q1.paints.textures||[])D1.push(()=>F6(r1));if(!D1.length)return C1;return P1={entry:H,key:o,object:C1,steps:D1,textures:q1.paints.textures||[],textureSize:h,bake:r},null}catch(q1){return console.error("Landmark",H.spec.id,q1),H.failed=Date.now()+60000,null}}function V1(H=8){let P=P1,r=performance.now(),o=r+H;try{do{if(P.ops){if(P.at=D6(P.ops.c,P.ops.list,P.at,o),P.at<P.ops.list.length)break;P.ops=null;continue}if(performance.now()>Math.max(r+3,o-5))break;let h=P.steps.shift();if(typeof h==="function"){h();continue}let n=G6(h.c,h.draw,h.args);if(n)P.ops={c:h.c,list:n},P.at=0;else h.draw(h.c,...h.args)}while((P.steps.length||P.ops)&&performance.now()<o)}catch(h){return console.error("Landmark",P.entry.spec.id,h),P.entry.failed=Date.now()+60000,P1=null,c8(P.object),!0}if(P.steps.length||P.ops)return!1;for(let h of P.textures)h.needsUpdate=!0;return P1=null,P.entry.prebuilt.set(P.key,{object:P.object,textureSize:P.textureSize}),!0}let G1=(H)=>H.prebaked?.textureSize===b2().textureSize,w1=(H,P,r)=>{let o=b2().textureSize;if(r)return H.baked?.textureSize===o;return(H.pending.get(P)||H.built.get(P))?.userData.textureSize===o};function c1(H,P,r){let o=r?"far":P;if(H.target=o,H.shown===o&&w1(H,P,r))return;if(r){if(!w1(H,0,!0))if(G1(H))U1(H,null);else{let h=u(H,0,!0);if(!h)return;U1(H,h)}C(H,"far")}else if(!w1(H,P,!1)){let h=u(H,P);if(!h)return;if(V2(H,P,h),H.shown===null&&!H.baked)return;if(H.shown===null)C(H,"far")}else if(H.built.has(P))C(H,P);K2(H)}function V2(H,P,r,o=!1){r.userData.textureSize=b2().textureSize,r.name=H.spec.id,r.traverse((h)=>{if(h.isMesh){if(!h.userData.noShadow)h.layers.enable(2);if(h.userData.landmark=H,!h.material.transparent)h.renderOrder=r8}}),H.pending.set(P,r),s8(r,()=>{if(H.pending.get(P)!==r){c8(r);return}H.pending.delete(P);let h=H.built.get(P);if(h&&H.target!==P&&(H.shown===P||H.fade?.from===P||H.fade?.to===P)){c8(r);return}if(h){if(H.fade)H1(H);if(H.shown===P&&H.target===P){let n=H.built.get("prev");if(n)M.remove(n),c8(n);H.built.set("prev",h),H.shown="prev"}else M.remove(h),c8(h)}if(H.built.set(P,r),r.visible=!1,M.add(r),o&&H.target!==P){H.ahead=P,J2.add(H);return}if(H.target===P){if(h&&H.shown===P)H.shown=null;C(H,P),K2(H)}Q(),W()})}function K2(H){if(H.hidden||H.shown===null||H.clipAfter)return;H.hidden=!0;for(let P of H.spec.replaces)H.region.architecture.replace(P,!0);if(H.spec.clip){let P=H.anchor.ground;H.clipBoxes??=H.spec.clip.boxes.map(([r,o,h,n,q1,C1])=>[r,o+P,h,n,q1+P,C1]),H.region.architecture.clip(H.spec.clip.model,H.clipBoxes,!0)}Q()}let m=new Map,x=0,c=!1,R1=0,M1=250,a1=new Z2.Matrix4,B2=0,t1=()=>c&&performance.now()-R1<M1,X2=globalThis.requestIdleCallback?(H)=>requestIdleCallback(H,{timeout:250}):(H)=>setTimeout(H,30);function $2(H){if(x=0,P1){let r=!t1()&&H?.timeRemaining?Math.min(40,Math.max(8,H.timeRemaining())):8;if(V1(r)){if(H2)O2(...H2)}if(!x&&(P1||m.size||!W2))x=X2($2);return}let P=null;for(let[r,o]of m)if(!P||o.priority>P[1].priority)P=[r,o];if(!P){if(t1()){x=setTimeout($2,Math.max(40,M1-(performance.now()-R1)));return}if(f1())x=X2($2);return}if(t1()&&!P[0].prebuilt.has(P[1].far?"far":P[1].detail)&&!w1(P[0],P[1].detail,P[1].far)&&!(P[1].far&&G1(P[0]))){x=setTimeout($2,Math.max(40,M1-(performance.now()-R1)));return}if(m.delete(P[0]),c1(P[0],P[1].detail,P[1].far),m.size||P1||!W2)x=X2($2)}let J2=new Set,W2=!1,X1=!1,_1=new Z2.Ray,t=new Z2.Vector3;function f1(){if(W2||!H2||P1)return!1;let H=b2(),P=H.textureSize,r=H.landmarkAhead??0,o=Math.min(H.landmarkDetail,1),h=H2[0];_1.origin.setFromMatrixPosition(h.matrixWorld),h.getWorldDirection(_1.direction);let n=K.filter((E1)=>!(Date.now()<E1.failed)&&!E1.loading).map((E1)=>[Math.sqrt(_1.distanceSqToPoint(E1.box.getCenter(t))),E1]),q1=n.sort((E1,o1)=>E1[0]-o1[0]).map((E1)=>E1[1]),C1=n.map(([E1,o1])=>[E1/Math.max(o1.size,1),o1]).sort((E1,o1)=>E1[0]-o1[0]).slice(0,r).map((E1)=>E1[1]);if(J2.size>r){let E1=null,o1=-1;for(let R2 of J2){let O1=R2.ahead;if(C1.includes(R2)||R2.target===O1||R2.shown===O1||R2.fade?.to===O1||R2.fade?.from===O1)continue;let N=_1.distanceSqToPoint(R2.box.getCenter(t));if(N>o1)o1=N,E1=R2}if(E1){let R2=E1.built.get(E1.ahead);if(R2)M.remove(R2),c8(R2),E1.built.delete(E1.ahead);E1.ahead=void 0,J2.delete(E1)}}let W1=q1.find((E1)=>E1.baked?.textureSize!==P&&E1.prebaked?.textureSize!==P),D1=C1.find((E1)=>!E1.built.has(o)&&!E1.pending.has(o));X1=!X1;let r1=D1&&(X1||!W1)?D1:W1;if(r1){if(!r1.module)return r1.loading=!0,r1.spec.load().then((E1)=>{if(r1.module=E1.default,r1.loading=!1,!x)x=X2($2)}).catch((E1)=>{r1.loading=!1,r1.failed=Date.now()+30000,console.warn("Landmark module",r1.spec.id,E1)}),!0;if(r1===W1){let E1=u(r1,0,!0);if(E1)r1.prebaked=N1(r1,E1)}else{let E1=u(r1,o);if(E1)V2(r1,o,E1,!0)}return!0}return W2=!0,!1}function Q2(H,P,r,o){if(w1(H,P,r)||r&&G1(H)){m.delete(H),c1(H,P,r);return}if(H.shown===null&&H.hidden&&!H.fade){let h=[...H.built.keys()].filter((q1)=>q1!=="prev").sort((q1,C1)=>Math.abs(q1-P)-Math.abs(C1-P)),n=r&&a(H)?"far":h.length?h[0]:a(H)?"far":null;if(n!==null)H.target=n,C(H,n)}if(m.set(H,{detail:P,far:r,priority:o}),!x)x=X2($2)}function e1(H){if(H.shown===null)return;H.target=null;let P=d.delete(H);H.fade=null;for(let r of H.built.values())P||=r.visible,r.visible=!1,r.userData.fade?.value.set(0,1);if(H.baked)P=I(H,!1)||P;if(H.shown=null,P)W()}let H2=null;function O2(H,P,r){if(H2=[H,P,r],!a1.equals(H.matrixWorld)||H.zoom!==B2)a1.copy(H.matrixWorld),B2=H.zoom,R1=performance.now(),W2=!1;O.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),D.setFromProjectionMatrix(O);let o=b2();for(let h of K){if(!D.intersectsBox(h.box)){m.delete(h),e1(h);continue}let n=h.size*P.clientHeight/r,q1=h.target??h.shown,C1=q1!==null&&q1!=="far",W1=n<=(C1?138.5:140),D1=Math.min(o.landmarkDetail,n>(q1===2?515:520)?2:n>(C1?138.5:140)?1:0);if(h.module){Q2(h,D1,W1,n);continue}if(h.loading||Date.now()<h.failed)continue;h.loading=!0,h.spec.load().then((r1)=>{if(h.module=r1.default,h.loading=!1,H2)O2(...H2)}).catch((r1)=>{h.loading=!1,h.failed=Date.now()+30000,console.warn("Landmark module",h.spec.id,r1)})}if(!x&&!W2)x=X2($2)}H8(()=>{let H=b2();W2=!1;for(let P of K){for(let[r,o]of P.built)if(r>H.landmarkDetail){if(M.remove(o),c8(o),P.built.delete(r),P.shown===r)P.shown=null}for(let r of P.pending.keys())if(r>H.landmarkDetail)P.pending.delete(r)}if(H2)O2(...H2)});let N2=new WeakMap;return{update:O2,motion(H){if(c=H,!H&&!x&&(m.size||P1||!W2))x=X2($2)},bakes(){let H=0,P=new Set,r=[];for(let o of J2){let h=H;o.built.get(o.ahead)?.traverse((n)=>{if(!n.isMesh)return;if(!P.has(n.geometry)){P.add(n.geometry);for(let C1 of Object.values(n.geometry.attributes))H+=C1.array.byteLength;H+=n.geometry.index?.array.byteLength||0}let q1=n.material.uniforms?.map?.value;if(q1?.image&&!P.has(q1))P.add(q1),H+=q1.image.width*q1.image.height*4}),r.push(o.spec.id+":"+((H-h)/1e6).toFixed(1))}return{done:W2,ahead:J2.size,aheadMB:+(H/1e6).toFixed(1),list:r.join(" "),prebaked:K.filter((o)=>o.prebaked).length,baked:K.filter((o)=>o.baked).length,total:K.length,queued:m.size,painting:Boolean(P1)}},state(){let H=H2;if(!H)return[];return K.filter((P)=>D.intersectsBox(P.box)).map((P)=>({id:P.spec.id,shown:P.shown,pixels:Math.round(P.size*H[1].clientHeight/H[2]),queued:m.has(P),built:[...P.built.keys()],painting:P1?.entry===P,hidden:P.hidden,batch:B[P.slot],fade:P.fade&&[P.fade.from,P.fade.to,P.fade.voxels||""].join(">"),levels:P.spec.replaces.map((r)=>P.region.architecture.level?.(r)).join(","),target:P.target,prebaked:Boolean(P.prebaked)}))},top(H){let P=K.find((o)=>o.spec.place===H||o.spec.replaces.includes(H)||o.spec.clip?.model===H),r=P&&[...P.built.values()].find((o)=>o.visible);if(!r)return null;if(!N2.has(r))N2.set(r,new Z2.Box3().setFromObject(r).max.y);return N2.get(r)},pick(H){let P=H.intersectObjects(M.children.filter((r)=>r.visible),!0);for(let r of P){let o=r.object.userData.landmark;if(r.object.userData.batch){if(o=K[r.object.geometry.attributes.slot.getX(r.face.a)],!o||B[o.slot])continue}if(!o)continue;let h=o.spec.place||o.spec.replaces[0]||o.spec.clip?.model;if(h)return{id:h,distance:r.distance}}},group:M}}import*as U2 from"three";var A6=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var z0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],R3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],P6=800,s3=r8+0.25,C6=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),S8={...g1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},r3=1.3,q6=Math.log(1.15),k0=`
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
}`,w0=`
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
}`;async function r7($){let J=await p2("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function a7($,J,X){let W=J.templates[X],Y=W.vertexCount,V=W.vertexOffset*16,Q=new DataView($),M=new Float32Array(Y*3),D=new Int8Array(Y*3),O=new Uint16Array(Y*2),K=new Uint8Array(Y),_=new Uint8Array(Y),B=new Uint8Array(Y);for(let q=0;q<Y;q++){let L=V+q*16;for(let j=0;j<3;j++)M[3*q+j]=Q.getInt16(L+2*j,!0)/64,D[3*q+j]=Q.getInt8(L+6+j);K[q]=Q.getUint8(L+9),O[2*q]=Q.getUint16(L+10,!0),O[2*q+1]=Q.getUint16(L+12,!0),_[q]=Q.getUint8(L+14),B[q]=Q.getUint8(L+15)}let U=new U2.BufferGeometry;return U.setAttribute("position",new U2.BufferAttribute(M,3)),U.setAttribute("normal",new U2.BufferAttribute(D,3,!0)),U.setAttribute("uv",new U2.BufferAttribute(O,2,!0)),U.setAttribute("kind",new U2.BufferAttribute(K,1)),U.setAttribute("drop",new U2.BufferAttribute(_,1)),U.setAttribute("ao",new U2.BufferAttribute(B,1)),U.setIndex(new U2.BufferAttribute(new Uint16Array($,J.vertexBytes+W.indexOffset*2,W.indexCount),1)),U}function t7($){let J=$.attributes.kind.array,X=$.attributes.position.array,W=$.index.array,F=[],Y=[];for(let B=0;B<J.length;B++)if(J[B]===2)Y.push(B);for(let B=0;B<W.length;B+=3)if(J[W[B]]===4)F.push(W[B],W[B+1],W[B+2]);if(Y.length<8)return null;let V=0,Q=0,M=Y[0],D=Y[0];for(let B of Y){if(V+=X[B*3],Q+=X[B*3+2],X[B*3+1]>X[M*3+1])M=B;if(X[B*3+1]<X[D*3+1])D=B}V/=Y.length,Q/=Y.length;let O=[,,,,,,].fill(-1),K=[,,,,,,].fill(-1);for(let B of Y){if(B===M||B===D)continue;let U=X[B*3]-V,q=X[B*3+2]-Q,L=U*U+q*q,j=Math.floor((Math.atan2(q,U)/Math.PI+1)*3)%6;if(L>K[j])K[j]=L,O[j]=B}let _=O.filter((B)=>B>=0);if(_.length<3)return null;for(let B=0;B<_.length;B++){let U=_[B],q=_[(B+1)%_.length];F.push(M,U,q,D,q,U)}return F}function e7($,J,X){let Y=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],V=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],Q=[150,170,230,230,170,150],M=[0.5,0.75,0.5,0.6666666666666666],D=[],O=[],K=[],_=[],B=[],U=[],q=[],L=[];for(let E of $){let k=0,R=Math.abs(Math.sin(E[0][0]*12.9898+E[0][1]*78.233)*43758.5453)%1;for(let A=0;A<E.length;A++){let[S,d]=E[A],[b,a]=E[Math.max(0,A-1)],[H1,i]=E[Math.min(E.length-1,A+1)],p=H1-b,g=i-a,C=Math.hypot(p,g)||1;if(p/=C,g/=C,A)k+=Math.hypot(S-b,d-a);let $1=g,K1=-p,N1=J(S,d),U1=M[0]+(M[1]-M[0])*Math.abs(k/4%2-1),B1=D.length/3;if(Y.forEach(([P1,u],V1)=>{D.push(S+$1*P1,N1+u,d+K1*P1),O.push(Math.round($1*V[V1][0]*127),Math.round(V[V1][1]*127),Math.round(K1*V[V1][0]*127)),K.push(Math.round(U1*65535),Math.round((M[2]+(M[3]-M[2])*V1/5)*65535)),_.push(2),B.push(0),U.push(Q[V1]),q.push(6,R,1)}),A)for(let P1=0;P1<5;P1++){let u=B1-6+P1,V1=B1+P1;L.push(u,V1,u+1,u+1,V1,V1+1)}}}let j=new U2.BufferGeometry;j.setAttribute("position",new U2.BufferAttribute(new Float32Array(D),3)),j.setAttribute("normal",new U2.BufferAttribute(new Int8Array(O),3,!0)),j.setAttribute("uv",new U2.BufferAttribute(new Uint16Array(K),2,!0)),j.setAttribute("kind",new U2.BufferAttribute(new Uint8Array(_),1)),j.setAttribute("drop",new U2.BufferAttribute(new Uint8Array(B),1)),j.setAttribute("ao",new U2.BufferAttribute(new Uint8Array(U),1)),j.setAttribute("treeInfo",new U2.BufferAttribute(new Float32Array(q),3)),j.setIndex(new U2.BufferAttribute(new Uint32Array(L),1)),j.computeBoundingSphere();let I=new U2.Mesh(j,X);return I.renderOrder=s3,I.layers.enable(3),I}function g0($,J,X,W,F,Y,V=new Set,Q=[]){let M=new U2.Group;$.add(M);let D=new Set(A6.map(([X1,_1])=>X1+","+_1)),O=(X1)=>O6.some(([_1,t,f1])=>(X1[1]-_1)**2+(X1[2]-t)**2<f1*f1),K=[],_=[];J.forEach((X1,_1)=>{if(!D.has(X1[1]+","+X1[2])&&!O(X1)&&!V.has(X1))K.push(X1),_.push(Number(F[_1])||0)});let B=new Uint8Array(K.length),U=new Uint8Array(K.length),q=new U2.ShaderMaterial({uniforms:S8,vertexShader:k0,fragmentShader:w0,side:U2.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:U2.EqualDepth,depthWrite:!1}),L=new U2.ShaderMaterial({uniforms:S8,vertexShader:k0,fragmentShader:w0,side:U2.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),j=new U2.ShaderMaterial({uniforms:S8,vertexShader:k0,fragmentShader:w0,side:U2.DoubleSide}),I=new U2.Object3D,E=new Map,k=new Map,R=!1,A,S=R3[b2().treeDetail]||R3[2],d=[],b=!1,a=null,H1=0,i=null,p=!1,g=()=>!b2().treeDetail;S8.treeClumps.value=g()?0:1;let C=new Set,$1=0,K1=0,N1=0,U1=0,B1=new Map,P1=new Float32Array(K.length),u=(X1)=>Math.abs(Math.round(X1[1]*7+X1[2]*13))%2,V1=(X1)=>Math.abs(Math.sin(X1[1]*12.9898+X1[2]*78.233)*43758.5453)%1,G1=(X1)=>{let[,_1,t,f1]=X1;return I.position.set(_1,W(_1,t),t),I.rotation.set(0,Math.abs(_1*19+t*37)%6.28,0),I.scale.setScalar(f1),I.updateMatrix(),I.matrix};function w1(X1){let _1=_[X1];return _1===1?5:_1===2?7:_1===3?4:_1===4?2:_1===5?9:0}let c1=g8.then(()=>Promise.all([r7("trees-species.bin.gz"),p2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((X1)=>X1.ok?X1.json():null).catch(()=>null),T8(()=>V8("art/3d/tree-atlas.webp")),i8()])).then((X1)=>X3(()=>X1)).then(([X1,_1,t,f1])=>{f1.flipY=!1,f1.anisotropy=4,f1.generateMipmaps=!0,f1.minFilter=U2.LinearMipmapLinearFilter,S8.treeAtlas.value=f1,S8.treeBark.value=_1.barkCells.map((o)=>new U2.Vector4(...o));let Q2=new Map;J.forEach((o,h)=>Q2.set(o,h)),K.forEach((o,h)=>{let n=t?.species?.[Q2.get(o)];B[h]=n===void 0?w1(h):parseInt(n,36),U[h]=t?.paint?.[Q2.get(o)]==="1"?16:0;let q1=t?.scale?.[Q2.get(o)];if(q1)K[h]=[o[0],o[1],o[2],q1]});let e1=K.map((o)=>o[3]).sort((o,h)=>o-h),H2=e1[e1.length>>1]||1;K.forEach((o,h)=>{let n=Math.abs(Math.sin(o[1]*39.3468+o[2]*11.135)*24634.6345)%1;P1[h]=Math.min(1.1,Math.max(0.93,Math.sqrt(o[3]/H2)))*(0.97+0.15*n)});let O2=new Map,N2=(o)=>{if(!O2.has(o))O2.set(o,a7(X1,_1,o));return O2.get(o)},H=(o,h)=>{let n=0,q1=0,C1=0,W1=o.map((k1)=>{let T1=N2(z0[B[k1]]+(h?"-farlow-":"-far-")+u(K[k1]));return n+=T1.attributes.position.count,q1+=T1.index.count,T1.userData.coarse??=t7(T1)||Array.from(T1.index.array),C1+=T1.userData.coarse.length,T1}),D1=new Float32Array(n*3),r1=new Int8Array(n*3),E1=new Uint16Array(n*2),o1=new Uint8Array(n),R2=new Uint8Array(n),O1=new Uint8Array(n),N=new Float32Array(n*3),w=new Uint32Array(q1),f=new Uint32Array(C1),v=new Map,e=0,I1=0,v1=0;o.forEach((k1,T1)=>{let y1=W1[T1],m1=y1.attributes.position.count,S1=G1(K[k1]).elements,A1=y1.attributes.position.array,h1=y1.attributes.normal.array,T2=B[k1],G2=V1(K[k1]);for(let i1=0,E2=3*e;i1<m1;i1++,E2+=3){let _2=A1[3*i1],L2=A1[3*i1+1],Y2=A1[3*i1+2];D1[E2]=S1[0]*_2+S1[4]*L2+S1[8]*Y2+S1[12],D1[E2+1]=S1[1]*_2+S1[5]*L2+S1[9]*Y2+S1[13],D1[E2+2]=S1[2]*_2+S1[6]*L2+S1[10]*Y2+S1[14];let i2=h1[3*i1],A2=h1[3*i1+1],m2=h1[3*i1+2],A8=S1[0]*i2+S1[4]*A2+S1[8]*m2,v2=S1[1]*i2+S1[5]*A2+S1[9]*m2,l2=S1[2]*i2+S1[6]*A2+S1[10]*m2,s2=127/(Math.hypot(A8,v2,l2)||1);r1[E2]=Math.round(A8*s2),r1[E2+1]=Math.round(v2*s2),r1[E2+2]=Math.round(l2*s2),N[E2]=T2,N[E2+1]=G2,N[E2+2]=1}E1.set(y1.attributes.uv.array,e*2),o1.set(y1.attributes.kind.array,e),R2.set(y1.attributes.drop.array,e),O1.set(y1.attributes.ao.array,e);for(let i1=0;i1<y1.index.count;i1++)w[I1+i1]=y1.index.array[i1]+e;for(let i1 of y1.userData.coarse)f[v1++]=i1+e;v.set(k1,{start:e,count:m1,template:y1}),e+=m1,I1+=y1.index.count});let Y1=new U2.BufferGeometry;Y1.setAttribute("position",new U2.BufferAttribute(D1,3)),Y1.setAttribute("normal",new U2.BufferAttribute(r1,3,!0)),Y1.setAttribute("uv",new U2.BufferAttribute(E1,2,!0)),Y1.setAttribute("kind",new U2.BufferAttribute(o1,1)),Y1.setAttribute("drop",new U2.BufferAttribute(R2,1)),Y1.setAttribute("ao",new U2.BufferAttribute(O1,1)),Y1.setAttribute("treeInfo",new U2.BufferAttribute(N,3)),Y1.setIndex(new U2.BufferAttribute(w,1));let J1=new U2.Mesh(Y1,j);J1.renderOrder=s3,J1.layers.enable(3),J1.userData.full=Y1.index,J1.userData.coarse=new U2.BufferAttribute(f,1),Y1.computeBoundingSphere();for(let k1 of v.values())k1.mesh=J1;return{mesh:J1,refs:v}},P=()=>{let o=new Map;return K.forEach((h,n)=>{let q1=[Math.floor(h[1]/P6),Math.floor(h[2]/P6)].join("/");if(!o.has(q1))o.set(q1,[]);o.get(q1).push(n)}),[...o.values()]},r=(o,h)=>{for(let n of d)M.remove(n),n.geometry.dispose();d=[],E.clear(),b=h,a=null;for(let{mesh:n,refs:q1}of o){if(p)n.geometry.setIndex(n.userData.coarse);M.add(n),d.push(n);for(let[C1,W1]of q1)E.set(C1,W1)}for(let n of m)V2(n,!1);for(let n of C)if(B1.has(n))a1(n,B1.get(n));else V2(n,!1)};if(i=(o,h=!1)=>{let n=++H1,q1=P();if(!h){r(q1.map((D1)=>H(D1,o)),o);return}let C1=[];a=o;let W1=()=>{if(n!==H1){for(let D1 of C1)D1.mesh.geometry.dispose();return}if(C1.push(H(q1[C1.length],o)),C1.length<q1.length){C6(W1);return}r(C1,o),X()};C6(W1)},i(g()),Q.length)M.add(e7(Q,W,j));for(let o of z0)for(let h of[0,1]){let n=o+"-near-"+h,q1=N2(n).clone();q1.setAttribute("treeInfo",new U2.InstancedBufferAttribute(new Float32Array(Math.max(3*R3[2].count,S.count)*3),3));let C1=new U2.InstancedMesh(q1,q,Math.max(3*R3[2].count,S.count));C1.renderOrder=s3,C1.layers.enable(3),C1.count=0,C1.frustumCulled=!1;let W1=new U2.InstancedMesh(q1,L,C1.instanceMatrix.count);W1.instanceMatrix=C1.instanceMatrix,W1.renderOrder=s3-0.01,W1.layers.enable(3),W1.count=0,W1.visible=!1,W1.frustumCulled=!1,C1.userData.pre=W1,M.add(W1,C1),k.set(n,C1)}if(R=!0,X(),Y?.(),K2)c(K2);if(A)B2(...A)}).catch((X1)=>console.warn("Trees",X1));function V2(X1,_1){let{mesh:t,start:f1,count:Q2}=E.get(X1),e1=t.geometry.attributes.kind,H2=E.get(X1).kinds??=e1.array.slice(f1,f1+Q2);if(_1)e1.array.set(H2,f1);else e1.array.fill(9,f1,f1+Q2);e1.addUpdateRange(f1,Q2),e1.needsUpdate=!0}let K2=null,m=new Set,x=(X1)=>{let _1=X1[1]-K2.x,t=X1[2]-K2.z,f1=_1*K2.dx+t*K2.dz;return f1>-(K2.back??K2.r)&&f1<K2.length&&Math.abs(_1*K2.dz-t*K2.dx)<K2.r+3.4*X1[3]};function c(X1){if(K2=X1,!R)return;for(let _1 of m)if(!C.has(_1))V2(_1,!0);if(m=new Set,K2)K.forEach((_1,t)=>{if(x(_1)){if(m.add(t),!C.has(t))V2(t,!1)}});if($1=0,A)B2(...A);X()}let R1=(X1)=>Math.max(1,Math.round(S.span*P1[X1])),M1=1.24;function a1(X1,_1){let{mesh:t,start:f1,count:Q2}=E.get(X1),e1=t.geometry.attributes.treeInfo,H2=_1?-_1:1;for(let O2=f1;O2<f1+Q2;O2++)e1.array[3*O2+2]=H2;e1.addUpdateRange(3*f1,3*Q2),e1.needsUpdate=!0}function B2(X1,_1,t=A?.[2]){if(A=[X1.clone(),_1,t],!R)return;let{flat:f1,radius:Q2}=S,e1=t?Math.sin(t.azimuth):0,H2=t?Math.cos(t.azimuth):0,O2=t?Math.sin(t.pitch):1,N2=t?Math.cos(t.pitch):0,H=t&&!f1?(O1)=>{let N=O1[1]-X1.x,w=O1[2]-X1.z;return Math.hypot(N*H2-w*e1,(N*e1+w*H2)*O2-5.5*O1[3]*N2)}:(O1)=>Math.hypot(O1[1]-X1.x,O1[2]-X1.z),P=12+0.2*_1,r=_1*(t?.aspect||1)/2,o=_1/2,h=t&&!f1?(O1)=>{let N=O1[1]-X1.x,w=O1[2]-X1.z;return Math.max(0,Math.abs(N*H2-w*e1)-r,Math.abs((N*e1+w*H2)*O2-5.5*O1[3]*N2)-o)}:()=>0,n=S.span*M1*r3,q1=f1?()=>_1<=S.span:(O1)=>_1<n*(C.has(O1)?1.5:1.25),C1=t?.aspect||1,W1=t&&!f1?(O1)=>{let N=O1[1]-X1.x,w=O1[2]-X1.z;return Math.max(Math.abs(N*H2-w*e1)/C1,Math.abs((N*e1+w*H2)*O2-5.5*O1[3]*N2))}:H,D1=K.map((O1,N)=>[f1?H(O1):W1(O1),N,h(O1)]).filter(([O1,N,w])=>!m.has(N)&&q1(N)&&(!f1||O1<Q2)&&w<(C.has(N)?2*P:P)).sort((O1,N)=>C.has(N[1])-C.has(O1[1])||O1[0]-N[0]),r1=D1.filter((O1)=>O1[2]===0);N1=r1.length,D1.length=Math.min(D1.length,3*S.count);let E1=(O1)=>(O1[1]-X1.x)*e1+(O1[2]-X1.z)*H2;D1.sort(t&&!f1?(O1,N)=>E1(K[N[1]])-E1(K[O1[1]]):(O1,N)=>O1[0]-N[0]);let o1=new Set(D1.map(([,O1])=>O1));if(!f1){let O1=Math.exp(Math.round(Math.log(_1)/q6)*q6),N=S8.treeShadowSpan.value;if(O1!==N){let w=(f)=>[...B1.values()].some((v)=>f>v&&f<v*r3);if(S8.treeShadowSpan.value=O1,w(N)||w(O1))K1++,X()}}if(Math.abs(_1-$1)<$1*0.12&&o1.size===C.size&&[...o1].every((O1)=>C.has(O1)))return;for(let O1 of C)if(!o1.has(O1)){if(B1.has(O1))a1(O1,0),B1.delete(O1);V2(O1,!m.has(O1))}for(let O1 of k.values())O1.count=0,O1.visible=!1;let R2=new Set;for(let[O1,N]of D1){let w=K[N],f=k.get(z0[B[N]]+"-near-"+u(w)),v=f.geometry.attributes.treeInfo;if(f.count>=f.instanceMatrix.count)continue;let e=S.detail;if(f1){if(!C.has(N))V2(N,!1)}else{let I1=R1(N),v1=C.has(N)?B1.get(N):void 0,Y1=Math.max(1,Math.floor(_1/r3)),J1=v1??I1;if(v1===void 0&&Y1<I1&&$1>0)J1=Y1,t1.add(N);if(B1.get(N)!==J1)a1(N,J1),B1.set(N,J1);e+=2+J1,X2.set(N,[f,f.count])}f.visible=!0,R2.add(N),v.setXYZ(f.count,B[N]+U[N],V1(w),e),v.needsUpdate=!0,f.setMatrixAt(f.count++,G1(w)),f.instanceMatrix.needsUpdate=!0}for(let O1 of C)if(!R2.has(O1)&&o1.has(O1)){if(B1.has(O1))a1(O1,0),B1.delete(O1);V2(O1,!0)}for(let O1 of k.values())O1.userData.pre.count=O1.count,O1.userData.pre.visible=O1.visible;if(U1=r1.filter((O1)=>!R2.has(O1[1])).length,C=R2,$1=_1,K1++,X(),t1.size&&!J2)J2=setTimeout(W2,$2)}let t1=new Set,X2=new Map,$2=60,J2=0;function W2(){J2=0;let X1=A?.[1];for(let _1 of t1){let t=X2.get(_1);if(!C.has(_1)||!t||!X1){t1.delete(_1);continue}let f1=R1(_1),Q2=B1.get(_1)??f1,e1=Q2>=X1?f1:Math.min(f1,Math.max(Q2+1,Math.round(Q2*1.04)));if(e1>=f1)e1=f1,t1.delete(_1);a1(_1,e1),B1.set(_1,e1);let[H2,O2]=t,N2=H2.geometry.attributes.treeInfo;N2.setZ(O2,S.detail+2+e1),N2.needsUpdate=!0}if(t1.size)J2=setTimeout(W2,$2);else K1++;X()}if(H8((X1,_1)=>{S=R3[_1.treeDetail]||R3[2],$1=0,S8.treeClumps.value=_1.treeDetail>0?1:0;let t=!_1.treeDetail;if(i){if(t===b)H1++,a=null;else if(t!==a)i(t,!0)}if(A)B2(...A)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:S8,stats:()=>({kept:K.length,shown:C.size,wanted:N1,hullIn:U1,rising:t1.size,fading:B1.size,shadowSpan:S8.treeShadowSpan.value,c:[...B1.values()].sort((X1,_1)=>X1-_1)})};return{group:M,update:B2,get version(){return K1},loaded:c1.then(()=>{},()=>{}),coarse(X1){if(X1===p)return;p=X1;for(let _1 of d)_1.geometry.setIndex(X1?_1.userData.coarse:_1.userData.full)},cut(X1){if(X1!==K2&&(X1||K2))c(X1)},season(X1,_1){if(_1!==void 0)S8.treeDay.value=_1},renderShadow(X1,_1,t){if(!R)return;let f1=t.layers.mask,Q2=_1.background,e1=X1.autoClear;S8.treeDepth.value=1,t.layers.set(3),_1.background=null,X1.autoClear=!1,X1.render(_1,t),S8.treeDepth.value=0,t.layers.mask=f1,_1.background=Q2,X1.autoClear=e1}}}var T6=()=>X8.tier!=="low",$4="2",a3=new Map;function J4($,J){if(!a3.has($))a3.set($,p2($+"facade-layout.json"+R6(J),{tries:3}).catch((X)=>{throw a3.delete($),X}));return a3.get($)}var R6=($)=>($?$+"&":"?")+"atlas="+$4;async function v0($,J,X,W){let F=["colour"+X,"mask"+X,...$.includes("tsinghua")?[]:["sky"]],[Y,...V]=await Promise.all([J4($,J),...F.map((Q)=>T8(()=>V8($+"facade-"+Q+".webp"+R6(J),{priority:W}),{tries:3}))]);for(let Q of V)Q.anisotropy=4;return{textures:V,layout:Y}}var S6="orbit-worker.js?v=overview11";async function x0($,J){let X=globalThis.campusWorkers?.pop()||null;if(!X&&typeof Worker==="function")X=new Worker(S6),X.onerror=(K)=>{K.preventDefault?.(),X.failed=!0};let W=await J,F=W.geometryRevision?"?v="+encodeURIComponent(W.geometryRevision):"",Y=$+"campus.bin.gz"+F,V=()=>p2(Y,{read:"blob",options:{cache:"reload"},tries:3}),Q=F3($+"campus-first.bin.gz"),M=p2(Q||Y,{read:"blob",fetcher:U8}).then((K)=>({blob:K}),(K)=>({error:K}));return{catalog:W,geometry:M,appearance:()=>v0($,F,"-preview").then((K)=>({atlas:K,full:!1}),()=>v0($,F,"").then((K)=>({atlas:K,full:!0}))).catch((K)=>{return console.warn("Building appearance",$,K),null}),revision:F,reload:V,full:Q?()=>p2(Y,{read:"blob",tries:3}):null,worker:X}}function Z4($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function b0($,J,X,W,F,Y,V,Q,M=()=>""){let{catalog:D,revision:O}=J,K=D.models,_=X6($,D,V,Y,X),B=new Uint8Array(K.length),U=new z1.DataTexture(B,K.length,1,z1.RedFormat,z1.UnsignedByteType);U.needsUpdate=!0;let q=new z1.TextureLoader,L=()=>X8.tier==="low"?1:4,j=q.load("art/3d/materials-preview.webp",X);j.anisotropy=L();let I=new z1.DataTexture(Uint8Array.from(K.flatMap((G)=>[I0[G.id]||0,Math.round(255*Z4(M(G.id))),Math.round(255*(G.wallLum??0.5)),255])),K.length,1,z1.RGBAFormat);I.needsUpdate=!0;let E=(G)=>K.flatMap((T)=>T[G]?[...T[G].map((y)=>Math.min(255,Math.round(y*128))),255]:[0,0,0,0]),k=K.flatMap((G)=>G.roofSw!==void 0?[G.roofSw,0,0,255]:[0,0,0,0]),R=new z1.DataTexture(Uint8Array.from([...E("tone"),...E("roofTone"),...k]),K.length,3,z1.RGBAFormat);R.needsUpdate=!0;let A=!1,S=!1,d=K.some((G)=>I0[G.id]),b={...Y,...c5,...B6(K,V),finishes:{value:I},tones:{value:R},masonry:{value:j},masonryReady:{value:0},palette:{value:j},paletteNormal:{value:j},paletteDetail:{value:0},visibility:{value:U},count:{value:K.length},clipLo:{value:Array.from({length:8},()=>new z1.Vector3)},clipHi:{value:Array.from({length:8},()=>new z1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},a=new Float32Array(K.length*8),H1=new Set(Z3.flatMap((G)=>G.replaces||[]));for(let[G,T]of K.entries())a.set(T.bounds.slice(0,3),G*8),a[G*8+3]=H1.has(T.id)?1:0,a.set(T.bounds.slice(3).map((y,l)=>Math.max(0.01,y-T.bounds[l])),G*8+4);let i=new z1.DataTexture(a,2,K.length,z1.RGBAFormat,z1.FloatType);i.needsUpdate=!0,Object.assign(b,{boxTexture:{value:i},facadeCrisp:{value:T6()},faceColour:{value:j},faceMask:{value:j},faceSky:{value:j},faceColourPrev:{value:j},faceMaskPrev:{value:j},faceSwap:{value:1},faceSkyWeight:{value:new z1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:j},faceGutter:{value:2},faceAtlas:{value:new z1.Vector2(1,1)}});let p=new Map;H8(()=>{b.facadeCrisp.value=T6(),p.clear(),j.anisotropy=L(),j.needsUpdate=!0,X()});function g(G,T,y){if(Date.now()<(p.get(G)||0))return;p.set(G,1/0),V8(T,{priority:"low",flipY:!0}).then((l)=>{if(W1){l.dispose();return}l.anisotropy=L(),y(l),X()},()=>p.set(G,Date.now()+30000))}let C=!1,$1=0;function K1(G){if(G.value>0)return;let T=performance.now();G.value=0.001;let y=(l)=>{if(W1)return;let F1=Math.min(1,Math.max(0,(l-T)/450));if(G.value=Math.max(0.001,1-(1-F1)*(1-F1)*(1-F1)),X(),F1<1)requestAnimationFrame(y)};requestAnimationFrame(y)}function N1({textures:[G,T,y],layout:l}){if(b.faceReady.value){if(b.faceColourPrev.value!==j)b.faceColourPrev.value.dispose(),b.faceMaskPrev.value.dispose();if(b.faceColourPrev.value=b.faceColour.value,b.faceMaskPrev.value=b.faceMask.value,b.faceSky.value!==j)b.faceSky.value.dispose();let F1=performance.now(),x1=[b.faceColour.value,b.faceMask.value];b.faceSwap.value=0;let u1=(F2)=>{if(W1)return;let s1=Math.min(1,Math.max(0,(F2-F1)/450));if(b.faceSwap.value=1-(1-s1)*(1-s1)*(1-s1),X(),s1<1)return requestAnimationFrame(u1);if(b.faceColourPrev.value===x1[0]){for(let D2 of x1)D2.dispose();b.faceColourPrev.value=b.faceMaskPrev.value=j}};requestAnimationFrame(u1)}if(b.faceRects.value===j){let F1=new Map(l.ids.map((F2,s1)=>[F2,s1])),x1=new Float32Array(K.length*20);for(let[F2,s1]of K.entries()){let D2=F1.get(s1.id);if(D2!==void 0)x1.set(l.rects.slice(D2*20,D2*20+20),F2*20)}let u1=new z1.DataTexture(x1,5,K.length,z1.RGBAFormat,z1.FloatType);u1.needsUpdate=!0,b.faceRects.value=u1,b.faceAtlas.value.set(...l.size),b.faceGutter.value=l.gutter}b.faceColour.value=G,b.faceMask.value=T,b.faceSky.value=y||j,K1(b.faceReady)}function U1(G,T=!1){let y=G?V.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(T)y.SOLID=1;return new z1.ShaderMaterial({side:z1.DoubleSide,uniforms:b,defines:y,vertexShader:`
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
        ${d5}
        #ifdef FACADES
        ${N6}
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
        }`})}let B1=U1(!0),P1=U1(!1),u=U1(!0,!0),V1=U1(!1,!0);q0(P1),q0(V1);let G1=!1,w1=!1,c1=null;function V2(){if(w1||W1)return;w1=!0;let G=new z1.BufferGeometry;G.setAttribute("position",new z1.Float32BufferAttribute(new Float32Array(9),3)),G.setAttribute("tint",new z1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),G.setAttribute("owner",new z1.Float32BufferAttribute(new Float32Array(3),1)),G.setAttribute("roofNormal",new z1.Int8BufferAttribute(new Int8Array(12),4,!0));let T=new z1.Group;T.add(new z1.Mesh(G,V1),new z1.Mesh(G,u));for(let y of T.children)y.frustumCulled=!1;s8(T,()=>{if(G.dispose(),W1)return;G1=!0,m(),X()})}let K2=()=>new Set(o1.map((G)=>G.owner));function m(){if(!G1)return;let G=K2(),T=new Set;for(let x1 of S1.keys())T.add(x1);let y=(x1,u1)=>{let F2=!T.has(x1)&&B[x1]===255,s1=F2&&!G.has(x1)?V1:F2?R1(x1,u1):P1;if(!Array.isArray(s1)&&u1.geometry.groups.length)u1.geometry.clearGroups(),u1.geometry.userData.splitKey=null;if(u1.material!==s1){u1.material=s1;let D2=Array.isArray(s1)?P1:s1;for(let j2 of u1.children)if(j2.material===P1||j2.material===V1)j2.material=D2}};for(let[x1,u1]of J2)y(x1,u1);let l=i1?.requested();if(l!=null&&i1.showing(l))for(let x1 of i1.meshes())y(l,x1);let F1=(x1)=>T.has(x1)||G.has(x1);if(c1)for(let[x1,u1]of $2.entries())c(u1,c1[x1],F1);if(N)c(N,null,F1,T.size+G.size)}let x=[u,B1];function c(G,T,y,l){let F1=G.geometry,x1=u,u1=null,F2=T?T.some(y):l>0;if(F2&&!e.size)x1=B1;else if(F2){x1=x,u1=[];let s1=(D2,j2)=>{let C2=e.get(D2);if(!C2||!C2[1])return;let S2=u1.at(-1);if(S2&&S2[2]===j2&&S2[0]+S2[1]===C2[0])S2[1]+=C2[1];else u1.push([C2[0],C2[1],j2])};if(T)for(let D2 of T)s1(D2,y(D2)?1:0);else for(let D2 of e.keys())s1(D2,y(D2)?1:0)}if(!u1&&!F1.groups.length){G.material=x1;return}if(F1.clearGroups(),u1)for(let[s1,D2,j2]of u1)F1.addGroup(s1,D2,j2);G.material=x1}function R1(G,T){let y=o1.slice(0,8).filter((u1)=>u1.owner===G).map((u1)=>u1.box),l=y.map((u1)=>u1.join(",")).join(";"),F1=T.geometry,x1=T.userData.split;if(x1?.key!==l){let u1=F1.getAttribute("position").array,F2=F1.index?.array,s1=F2?F2.length:F1.getAttribute("position").count,j2=[],C2=-1,S2=0,n2=(r2)=>{if(C2>=0&&C2<2&&r2>S2)j2.push([S2,r2-S2,C2])};for(let r2=0;r2<s1/3;r2++){let F8=F2?F2[r2*3]*3:r2*9,N8=F2?F2[r2*3+1]*3:r2*9+3,j8=F2?F2[r2*3+2]*3:r2*9+6,E8=!0,h2=!1;for(let w2 of y){let P8=!1,h8=!0;for(let t2=0;t2<3;t2++){let e2=u1[F8+t2],l8=u1[N8+t2],V3=u1[j8+t2];if(e2<w2[t2]-0.01&&l8<w2[t2]-0.01&&V3<w2[t2]-0.01||e2>w2[t2+3]+0.01&&l8>w2[t2+3]+0.01&&V3>w2[t2+3]+0.01)P8=!0;if(!(Math.min(e2,l8,V3)>w2[t2]+0.01&&Math.max(e2,l8,V3)<w2[t2+3]-0.01))h8=!1}if(h8){h2=!0;break}if(!P8)E8=!1}let d1=h2?C2===1?1:2:E8?0:1;if(d1!==C2)n2(r2*3),C2=d1,S2=r2*3}n2(s1);let I8=[];for(let r2 of j2){let F8=r2[2]===0&&r2[1]<3000?[r2[0],r2[1],1]:r2,N8=I8.at(-1);if(N8&&N8[2]===F8[2]&&F8[0]-N8[0]-N8[1]<=(F8[2]===1?3000:0))N8[1]=F8[0]+F8[1]-N8[0];else I8.push([...F8])}x1=T.userData.split={key:l,groups:I8,materials:x1?.materials||[V1,P1]}}if(F1.userData.splitKey!==l||!F1.groups.length){F1.clearGroups();for(let[u1,F2,s1]of x1.groups)F1.addGroup(u1,F2,s1);F1.userData.splitKey=l}return x1.materials}let M1=new z1.BufferGeometry;M1.setAttribute("position",new z1.Float32BufferAttribute(new Float32Array(9),3)),M1.setAttribute("tint",new z1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),M1.setAttribute("owner",new z1.Float32BufferAttribute(new Float32Array(3),1));let a1=new z1.Mesh(M1,B1);a1.frustumCulled=!1,$.add(a1);let B2,t1=null,X2=0,$2=[],J2=new Map,W2=new Map,X1=new z1.Vector3,_1=new z1.Matrix4,t=new z1.Frustum,f1=new z1.Frustum,Q2=new z1.Frustum,e1=new z1.Matrix4,H2=new z1.Vector3,O2=new z1.Vector2,N2=K.map((G)=>new z1.Box3(new z1.Vector3(...G.bounds.slice(0,3)),new z1.Vector3(...G.bounds.slice(3)))),H=N2.map((G)=>G.getSize(new z1.Vector3).length()),P=new Map,r=3,o=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),h=new Set,n=[],q1=[],C1=new Set,W1=!1,D1=!1,r1=new Float64Array(K.length),E1=new Set,o1=[],R2=new Set;for(let G=0;G<K.length;G++){let T=K[G],y=Math.floor(T.origin[0]/180)+","+Math.floor(T.origin[2]/180);if(!W2.has(y))W2.set(y,[]);W2.get(y).push({index:G,origin:T.origin,count:T.count,offset:T.offset,retint:T.retint,bounds:T.bounds})}function O1(G,T){let y=new z1.BufferGeometry;if(y.setAttribute("position",new z1.BufferAttribute(G.position,3)),y.setAttribute("tint",new z1.BufferAttribute(G.tint,4,!0)),y.setAttribute("owner",new z1.BufferAttribute(G.owner,1)),G.roof)y.setAttribute("roofNormal",new z1.BufferAttribute(G.roof,4,!0));if(G.index)y.setIndex(new z1.BufferAttribute(G.index,1));if(G.box&&G.box[0]<=G.box[3]){let F1=G.box;y.boundingBox=new z1.Box3(new z1.Vector3(F1[0],F1[1],F1[2]),new z1.Vector3(F1[3],F1[4],F1[5])),y.boundingSphere=y.boundingBox.getBoundingSphere(new z1.Sphere)}else M6(y,G.position);let l=new z1.Mesh(y,T);if(l.renderOrder=r8,T===B1)l.layers.enable(2),$.add(l);else s8(l,()=>{if(!l.userData.gone)$.add(l),X()});return l}let N=null,w=!1;function f(G,T,y){let l=new z1.BufferGeometry;l.setAttribute("position",new z1.BufferAttribute(G.position,3)),l.setAttribute("tint",new z1.BufferAttribute(G.tint,4,!0)),l.setAttribute("owner",new z1.BufferAttribute(G.owner,1));let F1=G.position;for(let[u1,[F2,s1]]of T.entries()){let D2=new z1.BufferGeometry;for(let S2 of["position","tint","owner"])D2.setAttribute(S2,l.getAttribute(S2));D2.setDrawRange(F2,s1);let j2=D2.boundingBox=new z1.Box3;if(y&&s1)j2.min.fromArray(y,u1*6),j2.max.fromArray(y,u1*6+3);else for(let S2=F2;S2<F2+s1;S2++)j2.expandByPoint(X1.set(F1[S2*3],F1[S2*3+1],F1[S2*3+2]));D2.boundingSphere=j2.getBoundingSphere(new z1.Sphere);let C2=new z1.Mesh(D2,B1);C2.renderOrder=r8,C2.layers.enable(2),$.add(C2),$2.push(C2)}let x1=[...W2.values()];if(x1.length===T.length)c1=x1.map((u1)=>u1.map((F2)=>F2.index));if(y){l.boundingBox=new z1.Box3;for(let u1 of $2)l.boundingBox.union(u1.geometry.boundingBox);l.boundingSphere=l.boundingBox.getBoundingSphere(new z1.Sphere)}else l.computeBoundingBox(),l.computeBoundingSphere();N=new z1.Mesh(l,B1),N.renderOrder=r8,N.visible=!1,$.add(N);for(let u1 of E1)Y1(u1,!0);for(let u1 of new Set(o1.map((F2)=>F2.owner)))k1(u1)}let v=new Map,e=new Map;function I1(G=(T)=>K[T].count){e.clear();let T=0;for(let y of W2.values())for(let l of y){let F1=G(l.index);e.set(l.index,[T,F1*3]),T+=F1*3}}I1();function v1(G,T){let[y,l]=e.get(T);G.addUpdateRange(y*3,l*3),G.needsUpdate=!0}function Y1(G,T){if(!N)return;let y=N.geometry.getAttribute("position"),l=y.array,[F1,x1]=e.get(G);if(T&&!v.has(G)){if(!x1)return;v.set(G,l.slice(F1*3,(F1+x1)*3));for(let u1=F1+1;u1<F1+x1;u1++)l.copyWithin(u1*3,F1*3,F1*3+3);v1(y,G)}else if(!T&&v.has(G))l.set(v.get(G),F1*3),v.delete(G),v1(y,G)}let J1=new Map;function k1(G){if(!N)return;let T=N.geometry.getAttribute("position"),y=T.array,l=J1.get(G);if(l)l.idx.forEach((s1,D2)=>y.set(l.keep.subarray(D2*3,D2*3+3),s1*3)),J1.delete(G);let F1=o1.filter((s1)=>s1.owner===G).map((s1)=>s1.box),x1=[],[u1,F2]=e.get(G);if(F1.length)for(let s1=u1;s1<u1+F2;s1+=3){let D2=(y[s1*3]+y[s1*3+3]+y[s1*3+6])/3,j2=(y[s1*3+1]+y[s1*3+4]+y[s1*3+7])/3,C2=(y[s1*3+2]+y[s1*3+5]+y[s1*3+8])/3;if(F1.some((S2)=>D2>S2[0]&&D2<S2[3]&&j2>S2[1]&&j2<S2[4]&&C2>S2[2]&&C2<S2[5]))x1.push(s1,s1+1,s1+2)}if(x1.length){let s1=new Float32Array(x1.length*3);x1.forEach((D2,j2)=>s1.set(y.subarray(D2*3,D2*3+3),j2*3));for(let D2=0;D2<x1.length;D2+=3){let j2=x1[D2]*3;for(let C2 of[x1[D2+1],x1[D2+2]])y.set(y.subarray(j2,j2+3),C2*3)}J1.set(G,{idx:x1,keep:s1})}v1(T,G)}let T1=new Set,y1=0,m1=null,S1=new Map,A1=[];function h1(G){y1=0,A1.length=0,$.updateMatrixWorld();for(let[T,y]of S1){A1.push(N2[T].clone().applyMatrix4($.matrixWorld));let l=Math.min(1,O3(y,G,y.duration||200)/(y.duration||200));if(B[T]=Math.round(y.from+(y.to-y.from)*l),l===1){if(S1.delete(T),!y.to&&J2.has(T))J2.get(T).visible=!1;y.done?.()}}if(U.needsUpdate=!0,m(),X.damage)X.damage(A1);else X();if(S1.size)y1=requestAnimationFrame(h1)}function T2(G,T,y=0){if(E1.has(G))return;let l=T?255:0;if(S1.get(G)?.to===l||!S1.has(G)&&B[G]===l)return;if(y&&!l){if(S1.delete(G),B[G]=0,U.needsUpdate=!0,m(),y>1)X();return}if(S1.set(G,{from:B[G],to:l,start:performance.now(),duration:200}),m(),!y1)y1=requestAnimationFrame(h1)}function G2(){m();for(let G of T1){let T=J2.get(G);if(T)T.visible=!i1.showing(G);let y=T||i1.showing(G)?255:0;T2(G,y!==0)}X()}let i1=Y6(K,O,(G)=>O1(G,P1),(G)=>{G.userData.gone=!0,$.remove(G),G.geometry.dispose()},G2);function E2(G){let T=J2.get(G);if(!T)return;T.userData.gone=!0,$.remove(T),T.geometry.dispose();for(let y of T.children)y.geometry.dispose();J2.delete(G),B[G]=0,U.needsUpdate=!0}let _2=(G)=>b2().midModels&&K[G].mid||0,L2=(G)=>_2(G)||K[G].detail;function Y2(){if(!Q()||!D1||W1)return;while(h.size<r){let G=(l)=>!J2.has(l)&&!C1.has(l)&&!h.has(l),T=n.find(G)??q1.find(G);if(T===void 0)return;h.add(T);let y=K[T];B2.postMessage({key:T,url:V+"models/"+y.file+(_2(T)?".mid.bin.gz?v="+D.midRevision:".bin.gz"+O),roofs:!0,glazing:!0,groups:[[{index:T,origin:y.origin,offset:0,count:L2(T),retint:y.retint}]]})}}function i2(G){if(W1||D1)return;if(++X2>=3){console.error(V+"campus.bin.gz",G),F();return}J.full=null,console.warn("Retrying overview",V,G),setTimeout(()=>{if(W1)return;J.reload().then((T)=>{t1={...t1,compressed:T},B2.postMessage(t1)},(T)=>{console.error(V+"campus.bin.gz",T),F()})},t3(X2))}function A2(){if(J.worker?.failed)J.worker.terminate();B2=J.worker&&!J.worker.failed?J.worker:new Worker(S6),J.worker=null,B2.onmessage=A8,B2.onerror=(G)=>{if(G.preventDefault?.(),B2.terminate(),W1)return;if(++m2>=3){console.error("Geometry worker",V,G.message),F();return}setTimeout(()=>{if(W1)return;if(A2(),h.clear(),!D1&&t1)B2.postMessage(t1);else Y2();if(v2&&!l2)N3.then(c2)},t3(m2))}}let m2=0;function A8({data:G}){if(W1)return;if(G.error){if(G.key==="base"){i2(G.error);return}if(G.key==="full"){t8(G.error);return}let T=G.key,y=(P.get(T)||0)+1;if(P.set(T,y),C1.add(T),h.delete(T),y<3)setTimeout(()=>{C1.delete(T),Y2()},y*1200);Y2();return}if(G.batch){if(G.key==="base")$.remove(a1),M1.dispose();if(G.key==="full"){y8(G);return}if(G.key==="base"&&G.counts)I1((T)=>G.counts[T]);if(G.key==="base"&&G.ranges)f(G.batch,G.ranges,G.boxes);else if(G.key==="base"){let T=O1(G.batch,B1);$2.push(T)}else if(n.includes(G.key)||q1.includes(G.key)){let T=n.includes(G.key),y=O1(G.batch,P1);if(J2.set(G.key,y),y.visible=T&&!i1.showing(G.key),T)T2(G.key,!0);let l=W6(K[G.key],G.key,V);if(l){let F1=new z1.Mesh(l,P1);F1.renderOrder=r8,y.add(F1)}m()}X()}if(G.done){if(G.key==="full")return;if(G.key==="base"){if(!D1)D1=!0,W(),V2();if(J.full&&!v2)v2=!0,N3.then(c2)}else h.delete(G.key);Y2()}}let v2=!1,l2=!1,s2=0;function c2(){if(W1)return;J.full().then((G)=>{if(!W1)B2.postMessage({key:"full",compressed:G,groups:[...W2.values()],merged:!0})},t8)}function t8(G){if(W1)return;if(++s2<3)setTimeout(c2,t3(s2));else console.warn("Full overview",V,G?.message||G)}function y8({batch:G,ranges:T,boxes:y}){if(W1||!G||l2)return;l2=!0;for(let l of $2)$.remove(l),l.geometry.dispose();if($2.length=0,N)$.remove(N),N.geometry.dispose(),N=null;v.clear(),J1.clear(),I1(),f(G,T,y),N.visible=w;for(let l of $2)l.visible=!w;m(),X()}A2(),J.geometry.then(({blob:G,error:T})=>{if(T){console.error("Overview geometry",V,T),F();return}t1={key:"base",compressed:G,groups:[...W2.values()],merged:!0},B2.postMessage(t1)});let u8=N2.reduce((G,T)=>G.union(T),new z1.Box3),d8=null;function e8(){return d8??=J.appearance().then((G)=>{if(!G||W1)return;if(C){for(let T of G.atlas.textures)T.dispose();return}N1(G.atlas),C=G.full,X()}),d8}J.geometry=null;let O8=!1;function Z1(){if(O8||!m1||W1)return;O8=!0,queueMicrotask(()=>{if(O8=!1,!W1)L1.update(...m1)})}let L1={inView(G){return G.updateMatrixWorld(),t.setFromProjectionMatrix(_1.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse)),t.intersectsBox(u8)},requestAppearance:e8,surfaces(){return N?{position:N.geometry.getAttribute("position").array,owner:N.geometry.getAttribute("owner").array,models:K}:null},setWide(G){if(w=G,!N||N.visible===G)return;N.visible=G;for(let T of $2)T.visible=!G},shadowPass(G){if(!N)return;if(w){if(G)N.layers.enable(2);else N.layers.disable(2);return}N.visible=G;for(let T of $2)T.visible=!G;if(G)N.layers.enable(2);else N.layers.disable(2)},update(G,T,y,l){if(m1=[G,T,y,l],_1.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),t.setFromProjectionMatrix(_1),!d8&&t.intersectsBox(u8))h3.then(e8);let F1=y/Math.max(1,T.clientHeight);if(D1&&F1<1.5)_(t);if(X1.copy(H2).project(G),H2.copy(G.position),Math.hypot(X1.x,X1.y)<2)O2.set(-X1.x,-X1.y);else O2.set(0,0);if(O2.lengthSq()>0.000001)O2.normalize();e1.makeScale(0.5555555555555556,0.5555555555555556,1),e1.elements[12]=-O2.x*0.35,e1.elements[13]=-O2.y*0.35,f1.setFromProjectionMatrix(e1.multiply(_1));let x1=[],u1=[];for(let d1=0;d1<K.length;d1++){let w2=K[d1];if(E1.has(d1)||R2.has(d1)||!f1.intersectsBox(N2[d1]))continue;let P8=H[d1]*T.clientHeight/y,h8=T1.has(d1),t2=w2.id===l;if(P8<(h8?58:62)&&!t2)continue;X1.fromArray(w2.origin).project(G);let e2=Math.hypot(X1.x,X1.y);if(!t.intersectsBox(N2[d1])){u1.push([P8/(1+0.8*e2)*(1+0.6*Math.max(0,(X1.x*O2.x+X1.y*O2.y)/Math.max(e2,0.001))),d1]);continue}x1.push([t2?1/0:P8,d1,h8])}x1.sort((d1,w2)=>w2[0]-d1[0]),u1.sort((d1,w2)=>w2[0]-d1[0]);let{triangleBudget:F2,nearModels:s1,textureSize:D2}=b2(),j2=D2>=1024;n=[];let C2=0;if(o)x1.length=u1.length=0;for(let[,d1]of x1){if(n.length&&(C2+L2(d1)>F2||n.length>=s1))continue;n.push(d1),C2+=L2(d1)}q1=[];let S2=0;for(let[,d1]of u1){if(q1.length>=s1/2||S2+L2(d1)>F2*0.5)break;q1.push(d1),S2+=L2(d1)}let n2=new Set(n);if(T1=n2,j2&&D1&&!C&&Date.now()>=$1)$1=1/0,E3.then(()=>v0(V,O,"","low")).then((d1)=>{if(W1)return;N1(d1),C=!0,X()}).catch(()=>{$1=Date.now()+30000});if(D1&&!S)S=!0,E3.then(()=>{if(W1)return;let d1=m5();if(d1.albedo!=="materials-preview")g(d1.albedo,"art/3d/"+d1.albedo+".webp",(w2)=>{b.palette.value=w2});if(d1.normal)g(d1.normal,"art/3d/"+d1.normal+".webp",(w2)=>{b.paletteNormal.value=w2,K1(b.paletteDetail)})});if(D1&&d&&!b.masonryReady.value&&!A)A=!0,E3.then(()=>d3("campus-masonry")).then((d1)=>{if(W1)return;b.masonry.value=d1,K1(b.masonryReady),X()}).catch(()=>{}).finally(()=>{A=!1});let I8=null,r2=1/0;if(F1<0.125)for(let d1 of n){if(!K[d1].parts)continue;X1.fromArray(K[d1].origin).project(G);let w2=K[d1].id===l?0:Math.hypot(X1.x,X1.y)*(i1.showing(d1)?0.8:1);if(w2<0.9&&w2<r2)r2=w2,I8=d1}i1.update(I8);let F8=performance.now(),N8=new Set(q1);for(let d1 of n)r1[d1]=F8;let j8=[...J2.keys()].filter((d1)=>!n2.has(d1)&&!S1.has(d1)).sort((d1,w2)=>N8.has(w2)-N8.has(d1)||r1[w2]-r1[d1]),E8=0,h2=F2*(X8.tier==="low"?0.6:1);for(let d1 of j8)if((E8+=L2(d1))>h2)E2(d1);e1.makeScale(0.7407407407407407,0.7407407407407407,1),Q2.setFromProjectionMatrix(e1.multiply(_1));for(let[d1,w2]of J2){let P8=n2.has(d1)||t.intersectsBox(N2[d1])?0:Q2.intersectsBox(N2[d1])?2:1;T2(d1,n2.has(d1),P8),w2.visible=(n2.has(d1)||B[d1]>0)&&!i1.showing(d1)}Y2()},inspect(G){let T=K.findIndex((y)=>y.id===G);return{index:T,replaced:E1.has(T),mask:B[T],near:J2.has(T),nearVisible:J2.get(T)?.visible,parts:i1.showing(T),partMeshes:i1.meshes().length,desired:n.includes(T),ahead:q1.includes(T),pending:[...h]}},debugLevel(G){for(let[T,y]of J2)B[T]=G===null?T1.has(T)?255:0:G,y.visible=B[T]>0&&!i1.showing(T);S1.clear(),U.needsUpdate=!0,m(),X()},streaming(){let G=(T)=>[...T].map((y)=>K[y].id);return{atlas:C?"full":b.faceReady.value>0?"preview":"none",desired:G(n),ahead:G(q1),near:G(J2.keys()),pending:G(h),failed:G(C1),triangles:n.reduce((T,y)=>T+L2(y),0),inView:K.map((T,y)=>[T.id,f1.intersectsBox(N2[y]),t.intersectsBox(N2[y]),Math.round(H[y]*m1[1].clientHeight/m1[2]),L2(y),B[y],E1.has(y),T.file,T.bounds.map((l)=>Math.round(l))]).filter((T)=>T[2]).map((T)=>T.join("|"))}},level(G){let T=K.findIndex((y)=>y.id===G);if(T<0||E1.has(T)||S1.has(T)||i1.showing(T)||i1.requested()===T)return null;return B[T]===255&&J2.get(T)?.visible?"near":B[T]===0?"far":null},yieldTo(G){let T=K.findIndex((y)=>y.id===G);if(T<0||R2.has(T))return;R2.add(T),Z1()},replace(G,T,y=0){let l=K.findIndex((x1)=>x1.id===G);if(l<0)return!1;R2.delete(l);let F1=T&&y?L1.level(G):null;if(F1){if(E1.add(l),n=n.filter((x1)=>x1!==l),T1.delete(l),F1==="far")E2(l);if(F1==="near")Y1(l,!0),S1.set(l,{from:255,to:0,start:performance.now(),duration:y,done:()=>{if(E1.has(l))E2(l),B[l]=255,U.needsUpdate=!0,m()}});else S1.set(l,{from:0,to:255,start:performance.now(),duration:y,done:()=>{if(E1.has(l))Y1(l,!0),m()}});if(m(),!y1)y1=requestAnimationFrame(h1);return X(),Z1(),!0}if(T){if(E1.add(l),S1.delete(l),n=n.filter((x1)=>x1!==l),T1.delete(l),E2(l),B[l]=255,i1.showing(l)||i1.requested()===l)i1.update(null);Y1(l,!0)}else E1.delete(l),S1.delete(l),B[l]=0,Y1(l,!1);return U.needsUpdate=!0,m(),X(),Z1(),!0},clip(G,T,y){let l=K.findIndex((F1)=>F1.id===G);if(l<0)return!1;if(o1=o1.filter((F1)=>F1.owner!==l||!T.includes(F1.box)),y)for(let F1 of T)o1.push({owner:l,box:F1});if(o1.length>8)console.warn("Too many clip boxes",o1.length);return o1.slice(0,8).forEach((F1,x1)=>{b.clipLo.value[x1].fromArray(F1.box,0),b.clipHi.value[x1].fromArray(F1.box,3),b.clipOwner.value[x1]=F1.owner}),b.clipCount.value=Math.min(8,o1.length),k1(l),m(),X(),!0},pick(G){let T=G.intersectObjects([...J2.values()].filter((y)=>y.visible).concat(i1.meshes(),$2),!1);for(let y of T){let l=y.object.geometry.getAttribute("owner").getX(y.face.a);if((y.object===N||$2.includes(y.object))&&B[l])continue;return{id:K[l].id,distance:y.distance}}}};return L1}function j6($,J,X,W,F){let Y=Math.ceil(2*W/1.5),V=J-W,Q=X-W,M=new Float32Array(Y*Y).fill(-1e4),D=new Float32Array(Y*Y).fill(-1e4),O=new Float32Array(Y*Y).fill(1e4),K=(B,U)=>[Math.floor((B-V)/1.5),Math.floor((U-Q)/1.5)],_=(B,U,q,L,j,I)=>{let[E,k]=K(B,U),[R,A]=K(q,L);for(let S=Math.max(0,k);S<=Math.min(Y-1,A);S++)for(let d=Math.max(0,E);d<=Math.min(Y-1,R);d++){if(I&&!I(V+(d+0.5)*1.5,Q+(S+0.5)*1.5))continue;let b=S*Y+d;if(j>M[b])M[b]=j}};for(let{position:B,owner:U,models:q}of $.meshes){let L=new Uint8Array(q.length);q.forEach((j,I)=>{if(F.has(j.id))L[I]=1});for(let j=0;j+8<B.length;j+=9){let I=B[j],E=B[j+2],k=B[j+3],R=B[j+5],A=B[j+6],S=B[j+8],d=Math.min(I,k,A),b=Math.max(I,k,A),a=Math.min(E,R,S),H1=Math.max(E,R,S);if(b<V||d>V+Y*1.5||H1<Q||a>Q+Y*1.5)continue;if(L[U[j/3]])continue;let i=(k-I)*(S-E)-(A-I)*(R-E);if(Math.abs(i)<0.0001)continue;let p=Math.max(B[j+1],B[j+4],B[j+7]);if(b-d<1.5&&H1-a<1.5){_(d,a,b,H1,p);continue}let g=Math.sign(i);_(d,a,b,H1,p,(C,$1)=>g*((k-I)*($1-E)-(C-I)*(R-E))>=-0.6&&g*((A-k)*($1-R)-(C-k)*(S-R))>=-0.6&&g*((I-A)*($1-S)-(C-A)*(E-S))>=-0.6)}}for(let{id:B,bounds:U}of $.boxes||[]){if(F.has(B))continue;let q=(U[3]-U[0])*0.08,L=(U[5]-U[2])*0.08;_(U[0]+q,U[2]+L,U[3]-q,U[5]-L,U[4])}for(let[B,U,q,L,j]of $.trees||[]){if(Math.abs(B-J)>W+j||Math.abs(U-X)>W+j)continue;let[I,E]=K(B-j,U-j),[k,R]=K(B+j,U+j);for(let A=Math.max(0,E);A<=Math.min(Y-1,R);A++)for(let S=Math.max(0,I);S<=Math.min(Y-1,k);S++){let d=V+(S+0.5)*1.5-B,b=Q+(A+0.5)*1.5-U;if(d*d+b*b>j*j)continue;let a=A*Y+S;D[a]=Math.max(D[a],q),O[a]=Math.min(O[a],L)}}return{n:Y,x0:V,z0:Q,solid:M,crown:D,crownLow:O}}function S3($,J,X,W,F=!0,Y=null){let V=Math.PI/180,Q=Math.cos(W*V),M=[Math.sin(X*V)*Q,Math.sin(W*V),Math.cos(X*V)*Q],[D,O,K,_,B,U]=J,q=Math.max(1,B-O),L=[],j=(i,p,g,C,$1,K1)=>{let N1=i*M[0]+p*M[2];if(N1<0.12)return;for(let U1=0;U1<5;U1++)for(let[B1,P1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let u=(U1+0.5)/5,V1=Math.min(1.5,q*0.3);L.push([g+($1-g)*u+i*0.6,O+V1+(q-V1)*B1*0.9,C+(K1-C)*u+p*0.6,N1*P1])}};j(0,1,D,U,_,U),j(0,-1,D,K,_,K),j(1,0,_,K,_,U),j(-1,0,D,K,D,U);for(let i=0;i<3;i++)for(let p=0;p<3;p++)L.push([D+(_-D)*(i+0.5)/3,B+0.3,K+(U-K)*(p+0.5)/3,0.35]);if(Y)for(let i of[-3,0,3])for(let p of[1.2,3.5,Math.min(q,8)]){let g=Y[0]+M[2]*i+M[0]*0.8,C=Y[1]-M[0]*i+M[2]*0.8;L.push([g,O+p,C,3])}let{n:I,x0:E,z0:k,solid:R,crown:A,crownLow:S}=$,d=-1e4;for(let i=0;i<R.length;i++){if(R[i]>d)d=R[i];if(A[i]>d)d=A[i]}let b=1.0499999999999998/Math.max(0.2,Math.hypot(M[0],M[2])),a=0,H1=0;for(let[i,p,g,C]of L){let $1=0;for(let K1=b;;K1+=b){let N1=i+M[0]*K1,U1=p+M[1]*K1,B1=g+M[2]*K1;if(U1>d)break;let P1=Math.floor((N1-E)/1.5),u=Math.floor((B1-k)/1.5);if(P1<0||u<0||P1>=I||u>=I)break;let V1=u*I+P1;if(U1<R[V1]+2){$1=1;break}if(F&&U1<A[V1]&&U1>S[V1]){if($1+=0.3,$1>=1){$1=1;break}}}a+=$1*C,H1+=C}return H1?a/H1:0}var e3=35,$0=20,f0=14,y0=24;function z6($,J,X,W,{turn:F=!0,maxPitch:Y=e3,turnLimit:V=45,trees:Q=!0,entrance:M=null}={}){let D=F?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((_)=>Math.abs(_)<=V):[0],O=[W];for(let _=Math.ceil((W+1)/5)*5;_<=Y;_+=5)O.push(_);let K={azimuth:X,pitch:W,hidden:S3($,J,X,W,Q,M),cost:0};if(K.cost=K.hidden,K.hidden<0.08)return K;for(let _ of D)for(let B of O){if(!_&&B===W)continue;let U=S3($,J,X+_,B,Q,M),q=U+0.0045*Math.abs(_)+0.006*(B-W);if(q<K.cost)K={azimuth:X+_,pitch:B,hidden:U,cost:q}}return K}function k6($,J,X,{entrance:W=null,aspect:F=1,free:Y=1,shift:V=0,low:Q=0.22,extent:M=0,least:D=22,wall:O=0,roof:K=1,over:_=K}={}){let B=J*Math.PI/180,U=X*Math.PI/180,q=Math.sin(B),L=Math.cos(B),j=Math.cos(B),I=-Math.sin(B),E=($[0]+$[3])/2,k=($[2]+$[5])/2,R=($[3]-$[0])/2,A=($[5]-$[2])/2,S=E,d=k;if(W)[S,d]=W;else if(Math.max(R,A)>10.5){let w1=0.92*Math.min(Math.abs(q)>0.001?R/Math.abs(q):1e9,Math.abs(L)>0.001?A/Math.abs(L):1e9);S=E+q*w1,d=k+L*w1}let b=0,a=0,H1=0;for(let w1 of[$[0],$[3]])for(let c1 of[$[2],$[5]])for(let V2 of[$[1],$[4]]){let K2=w1-S,m=c1-d,x=K2*j+m*I;b=Math.min(b,x),a=Math.max(a,x),H1=Math.max(H1,-(K2*q+m*L)*Math.sin(U)+(V2-$[1])*Math.cos(U))}let p=1.08*Math.min(a-b,W?90:1e9)/Math.max(F,0.8),g=H1/((0.47+Q)*Y),C=M||Math.max(D,p,Math.min(g,1.5*Math.max(p,40)*Math.max(1,0.75/Y))),$1=(O||$[4]-$[1])*Math.cos(U),K1=Math.max(0,H1-$1),N1=V-Q*Y,U1=(w1)=>Math.max(0,(0.5-N1)*w1-$1)/w1,P1=[((w1)=>Math.min(K1/w1,U1(w1)))(C),U1(C)];if(P1[0]>_){if(C=Math.max(D,Math.min(C,$1/Math.max(0.05,0.5-N1-K))),U1(C)>K)N1=Math.min(V+0.08,0.5-K-$1/C)}let u=C*F,V1=Math.max(-u/6,Math.min(u/6,(b+a)/2)),G1=-N1*C/Math.max(0.2,Math.sin(U));return{target:[S-q*G1+j*V1,$[1],d-L*G1+I*V1],extent:C,entrance:[S,d],width:a-b,roof:[...P1,U1(C)]}}import*as d2 from"three";function w6([$,J,X,W,F,Y],V){let Q=-W,M=X,D=V($,J),O=F/2,K=Math.max(2,Math.round(F/3.6)),_=[];for(let B=0;B<=K;B++){let U=-O+0.15+(F-0.3)*B/K;for(let q of[-1,1]){let L=q*(Y/2-0.25),j=$+X*U+Q*L,I=J+W*U+M*L;_.push([j,Math.min(D,V(j,I)-0.03),I,U,L])}}return _}var g6={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},j3=48,Q3=0.9,J0=1.12,K4=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],v6=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],X4=[0.25,0.2,0.06,0.24,0.28,0.1],u0={...g1,bikeExtras:{value:1},bikeScale:{value:0.05}},Y4=`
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
}`,Q4=`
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
}`;function V4(){let $=[],J=[],X=[],W=[];function F(B,U,q,L,j,I,E){let k=[B,U,q,L];for(let R of[0,1,2,0,2,3])$.push(...k[R]),J.push(...j),W.push(I),X.push(...E?E[R]:[0,0])}F([-Q3,0,0],[Q3,0,0],[Q3,J0,0],[-Q3,J0,0],[0,0,1],0,[[-Q3,0],[Q3,0],[Q3,J0],[-Q3,J0]]);let Y=0.31,V=1.01;F([Y-0.02,V,-0.28],[Y+0.02,V,-0.28],[Y+0.02,V,0.28],[Y-0.02,V,0.28],[0,1,0],1),F([Y+0.02,V-0.025,-0.28],[Y+0.02,V-0.025,0.28],[Y+0.02,V+0.005,0.28],[Y+0.02,V+0.005,-0.28],[1,0,0],1),F([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let Q=0.47,M=0.79,D=0.8,O=0.99,K=0.17;F([Q,D,-K],[M,D,-K],[M,O,-K],[Q,O,-K],[0,0,-1],3),F([M,D,K],[Q,D,K],[Q,O,K],[M,O,K],[0,0,1],3),F([M,D,-K],[M,D,K],[M,O,K],[M,O,-K],[1,0,0],3),F([Q,D,K],[Q,D,-K],[Q,O,-K],[Q,O,K],[-1,0,0],3),F([Q,D,-K],[Q,D,K],[M,D,K],[M,D,-K],[0,1,0],3);let _=new d2.InstancedBufferGeometry;return _.setAttribute("position",new d2.Float32BufferAttribute($,3)),_.setAttribute("normal",new d2.Float32BufferAttribute(J,3)),_.setAttribute("uv",new d2.Float32BufferAttribute(X,2)),_.setAttribute("part",new d2.Float32BufferAttribute(W,1)),_}function B4($,J){let X=[],W=[],F=[],Y=[0.3,0.72,0.74],V=[0.17,0.55,0.47];for(let[M,D,O,K,_,B]of $){let U=-K,q=O,L=J(M,D),E=(i,p,g)=>[M+O*i+U*p,L+g,D+K*i+q*p],k=(i)=>2.3+0.55*Math.cos(Math.PI*i/B),R=(i,p,g,C)=>{let $1=[p[0]-i[0],p[1]-i[1],p[2]-i[2]],K1=[g[0]-i[0],g[1]-i[1],g[2]-i[2]],N1=[$1[1]*K1[2]-$1[2]*K1[1],$1[2]*K1[0]-$1[0]*K1[2],$1[0]*K1[1]-$1[1]*K1[0]],U1=Math.hypot(...N1)||1;if(N1[1]<0)N1.forEach((B1,P1)=>N1[P1]=-N1[P1]);for(let B1 of[i,p,g])X.push(...B1),W.push(...C),F.push(N1[0]/U1,N1[1]/U1,N1[2]/U1)},A=(i,p,g,C,$1)=>{R(i,p,g,$1),R(i,g,C,$1)},S=_/2,d=6,b=[...Array(7)].map((i,p)=>-B/2+B*p/6);for(let i=0;i<6;i++){let[p,g]=[b[i],b[i+1]];A(E(-S,p,k(p)),E(S,p,k(p)),E(S,g,k(g)),E(-S,g,k(g)),Y)}let a=Math.max(2,Math.round(_/3.6)),H1=w6([M,D,O,K,_,B],J);for(let i=0;i<=a;i++){let p=-S+0.15+(_-0.3)*i/a;for(let g of[0,1]){let[,C,,,$1]=H1[2*i+g],K1=C-L;A(E(p-0.045,$1,K1),E(p+0.045,$1,K1),E(p+0.045,$1,k($1)),E(p-0.045,$1,k($1)),V),A(E(p,$1-0.045,K1),E(p,$1+0.045,K1),E(p,$1+0.045,k($1)),E(p,$1-0.045,k($1)),V)}for(let g=0;g<6;g++){let[C,$1]=[b[g],b[g+1]];A(E(p-0.04,C,k(C)-0.12),E(p+0.04,C,k(C)-0.12),E(p+0.04,$1,k($1)-0.12),E(p-0.04,$1,k($1)-0.12),V)}}for(let i of[-1,1]){let p=i*(B/2-0.25);A(E(-S,p,k(p)-0.2),E(S,p,k(p)-0.2),E(S,p,k(p)-0.02),E(-S,p,k(p)-0.02),V)}}let Q=new d2.BufferGeometry;return Q.setAttribute("position",new d2.Float32BufferAttribute(X,3)),Q.setAttribute("color",new d2.Float32BufferAttribute(W,3)),Q.setAttribute("normal",new d2.Float32BufferAttribute(F,3)),Q.computeBoundingSphere(),Q}var H4=()=>new d2.ShaderMaterial({uniforms:g1,vertexColors:!0,side:d2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${K8}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function Z0($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function x6($,J,X,W){let F=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",Y=new d2.Group;Y.name="street-life",$.add(Y);let V=null,Q=!1,M=null,D=null,O=null,K=null,_=!1,B=null,U="",q=()=>F?null:g6[X8.tier];function L(){if(Q||V||!q())return;Q=!0,fetch("art/environment/street-life.json").then((R)=>{if(!R.ok)throw Error("street-life");return R.json()}).then((R)=>{if(V=R,j(),B)k(...B)}).catch((R)=>{Q=!1,console.warn("Street life",R)})}function j(){let R=[],A=[],S=[],d=[],b=[];for(let[g,C,$1,K1,N1,U1,B1,P1,u]of V.rows){let V1=X4[U1]??0.25;for(let G1=0;G1<N1;G1++){let w1=Z0(P1*31.7+G1*7.13+g*0.01);if(w1>B1)continue;let c1=Z0(w1*91.3+G1),V2=Z0(c1*57.1+P1),K2=g+$1*G1*V.pitch+(V2-0.5)*0.08,m=C+K1*G1*V.pitch,x=u+(c1-0.5)*0.32+(V2<0.08?Math.PI:0),c=(c1-0.5)*0.24,R1=K2+Math.cos(u)*c,M1=m+Math.sin(u)*c;R.push(R1),A.push(M1),S.push(X(R1,M1)),d.push(x);let a1=Z0(P1*3.1+Math.floor(G1/6)*17.7),B2=a1<V1,t1=B2?K4[Math.floor(a1/V1*3)%3]:v6[Math.floor(c1*v6.length*0.999)];b.push(Math.round(t1[0]*255),Math.round(t1[1]*255),Math.round(t1[2]*255),B2||c1>0.62?255:0)}}M={px:Float32Array.from(R),pz:Float32Array.from(A),py:Float32Array.from(S),yaw:Float32Array.from(d),colour:Uint8Array.from(b),count:R.length},D=new Map;for(let g=0;g<M.count;g++){let C=Math.floor(M.px[g]/j3)+","+Math.floor(M.pz[g]/j3);if(!D.has(C))D.set(C,[]);D.get(C).push(g)}let a=V4(),H1=g6.high.count,i=new d2.InstancedBufferAttribute(new Float32Array(H1*4),4),p=new d2.InstancedBufferAttribute(new Uint8Array(H1*4),4,!0);if(i.setUsage(d2.DynamicDrawUsage),p.setUsage(d2.DynamicDrawUsage),a.setAttribute("iPose",i),a.setAttribute("iColor",p),a.instanceCount=0,O=new d2.Mesh(a,new d2.ShaderMaterial({uniforms:u0,vertexShader:Y4,fragmentShader:Q4,side:d2.DoubleSide})),O.frustumCulled=!1,O.visible=!1,Y.add(O),V.sheds.length)K=new d2.Mesh(B4(V.sheds,X),H4()),K.layers.enable(2),Y.add(K);E()}function I(R){if(!V||_===R)return;_=R;for(let A of V.hide)for(let S of J)if(S.architecture?.replace(A,R))break}function E(){let R=q();if(K)K.visible=!!R;if(I(!!R),!R&&O)O.visible=!1;U="",W()}function k(R,A){B=[R.clone(),A];let S=q();if(!S){if(O?.visible)O.visible=!1,W();return}if(!V){L();return}let d=A/Math.max(320,innerHeight);if(u0.bikeScale.value=d,A>S.span||d>0.12){if(O.visible)O.visible=!1,W();return}u0.bikeExtras.value=S.extras&&A<260?1:0;let b=A*1.35+20,a=b*0.2,H1=[Math.round(R.x/a),Math.round(R.z/a),Math.round(Math.log2(A)*4),S.count].join("/");if(H1===U){if(!O.visible)O.visible=!0,W();return}U=H1;let i=[],p=Math.floor((R.x-b)/j3),g=Math.floor((R.x+b)/j3),C=Math.floor((R.z-b)/j3),$1=Math.floor((R.z+b)/j3);for(let P1=p;P1<=g;P1++)for(let u=C;u<=$1;u++){let V1=D.get(P1+","+u);if(!V1)continue;for(let G1 of V1){let w1=Math.hypot(M.px[G1]-R.x,M.pz[G1]-R.z);if(w1<b)i.push(w1,G1)}}let K1=[];for(let P1=0;P1<i.length;P1+=2)K1.push(P1);if(K1.length>S.count)K1=K1.sort((P1,u)=>i[P1]-i[u]).slice(0,S.count);let N1=O.geometry,U1=N1.attributes.iPose,B1=N1.attributes.iColor;K1.forEach((P1,u)=>{let V1=i[P1+1];U1.array.set([M.px[V1],M.py[V1],M.pz[V1],M.yaw[V1]],u*4),B1.array.set(M.colour.subarray(V1*4,V1*4+4),u*4)}),N1.instanceCount=K1.length,U1.clearUpdateRanges(),B1.clearUpdateRanges(),U1.addUpdateRange(0,K1.length*4),B1.addUpdateRange(0,K1.length*4),U1.needsUpdate=B1.needsUpdate=!0,O.visible=K1.length>0,W()}return H8(()=>{if(V)E();else L();if(B)k(...B)}),L(),{group:Y,update:k,stats:()=>({loaded:!!V,bikes:M?.count||0,shown:O?.visible?O.geometry.instanceCount:0,sheds:V?.sheds.length||0})}}async function n$($,J,X,W){let F=()=>$.isConnected,Y=(Z)=>$.querySelector("#"+Z),V=Y("orbit-status"),Q=Y("view"),M=Y("view")?.querySelector(".sky-wash"),D=Y("orbit-canvas"),O=Y("place"),K=I2.MathUtils.clamp,_=I2.MathUtils.degToRad,B=I2.MathUtils.radToDeg,U={clientWidth:0,clientHeight:0};function q(){U.clientWidth=Q.clientWidth,U.clientHeight=Q.clientHeight}q();let L=new URLSearchParams(location.search).get("pixel")==="1",j=window.CAMPUS,I=new Map([...window.PKU_BUILDINGS,...j.landscapes,...j.places].map((Z)=>[Z.id,Z])),E=new I2.Raycaster,k=new I2.Vector2,R;function A(Z){X?.(!1,Z)}let S=(Z)=>T8(Z,{tries:2,onRetry:(z,s)=>console.warn("Retrying map data",s,z?.message||z)}),d=p2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:U8}),b=[x0("art/3d/",d),S(()=>_0()),p2("data/heritage-trees.json",{fetcher:U8}),p2("data/map-names.json",{fetcher:U8}),S(()=>_0("art/tsinghua/")),x0("art/tsinghua/",g3("catalog")),g3("places"),p2("art/environment/scene.json?v=20261203s",{fetcher:U8}),p2("art/environment/water-tiles.json",{fetcher:U8}),S(()=>r5())],a=0,[H1,i,p,g,C,$1,K1,N1,U1,B1]=await Promise.all(b.map((Z)=>Z.then((z)=>{return W?.(30+Math.round(36*++a/b.length),"正在载入地形与道路"),z})));Promise.all([H1.geometry,$1.geometry]).then(P5);let P1=H1.catalog,u=$1.catalog,V1=(Z,z)=>Z>=i.info.bounds[0]&&z>=i.info.bounds[1]&&Z<=i.info.bounds[2]&&z<=i.info.bounds[3],G1={...i,info:{...i.info,labels:[...i.info.labels,...C.info.labels]},height:(Z,z)=>V1(Z,z)?i.height(Z,z):C.height(Z,z),set:(Z,z)=>{i.set(Z,z),C.set(Z,z)}},w1=new Set(u.models.filter((Z)=>Z.outside).map((Z)=>Z.id));for(let Z of K1)if(!I.has(Z.id)&&!w1.has(Z.id))I.set(Z.id,{...Z,campus:"thu"});for(let Z of g){let z=I.get(Z.id);I.set(Z.id,{...z,...Z,name:Z.guide?Z.name:z?.name||Z.name,aliases:[...new Set([...Z.aliases||[],Z.name,z?.name].filter(Boolean))]})}m6(I),I.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let c1={...p6,...h6(P1)};P1.models=P1.models.filter((Z)=>!c1[Z.id]);for(let Z of Object.keys(c1))I.delete(Z);for(let[Z,z]of[[P1,i],[u,C]])for(let s of Z.models){let j1=a0(s,z);s.origin[1]+=j1,s.bounds[1]+=j1,s.bounds[4]+=j1}try{R=await T8(()=>new I2.WebGLRenderer({canvas:D,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Z){throw Object.assign(Error("WebGL initialization failed",{cause:Z}),{code:"graphics"})}y6(R.getContext());let V2=L&&new URLSearchParams(location.search).get("bake")==="1";if(V2)for(let Z of P3)Object.assign(b2(Z),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(V2)K0("high","override");R.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let K2=new I2.WebGLRenderTarget(1,1);q5((Z)=>{let z=R.getRenderTarget();R.setRenderTarget(K2);try{return R.compileAsync(Z,x,m)}finally{R.setRenderTarget(z)}});let m=new I2.Scene;m.background=new I2.Color(15197654);let x=new I2.OrthographicCamera(-100,100,100,-100,0.1,1e4),c=new P0(x,D);function R1(Z){c.mouseButtons.LEFT=Z?I2.MOUSE.ROTATE:I2.MOUSE.PAN,c.mouseButtons.RIGHT=I2.MOUSE.ROTATE,Y("pan-mode").setAttribute("aria-pressed",String(!Z)),Y("rotate-mode").setAttribute("aria-pressed",String(Z));let z=L?"拖动平移":Z?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",s=L?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";Q.setAttribute("aria-label",(L?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?s:z+"。滚轮缩放。")),$.querySelector(".hint").textContent=z+"　/　滚轮缩放　/　点击建筑定位"}Y("pan-mode").onclick=()=>R1(!1),Y("rotate-mode").onclick=()=>R1(!0),R1(!1),c.minPolarAngle=_(25),c.maxPolarAngle=_(70),c.screenSpacePanning=!1,c.enableDamping=!1,c.rotateSpeed=0.65,c.zoomSpeed=1.05,c.zoomToCursor=!0;let M1=new Map([...P1.models,...u.models].map((Z)=>[Z.id,Z]));for(let Z of I.values()){let z=Z.members?.map((s)=>M1.get(s)).filter(Boolean);if(z?.length)Z.bounds=[0,1,2].map((s)=>Math.min(...z.map((j1)=>j1.bounds[s]))).concat([3,4,5].map((s)=>Math.max(...z.map((j1)=>j1.bounds[s]))))}for(let Z of P1.models)if(!I.has(Z.id))I.set(Z.id,{id:Z.id,name:"未命名建筑 "+Z.id.split("/").pop(),district:"未命名建筑"});let a1=new Intl.Collator("zh-CN",{numeric:!0}),B2=new Set(j.places.map((Z)=>Z.id)),t1=new Map;for(let Z of[...I.values()].sort((z,s)=>a1.compare(z.name,s.name))){let z=B2.has(Z.id)?"校园地标":Z.district||"建筑";if(!t1.has(z)){let s=document.createElement("optgroup");s.label=z,t1.set(z,s)}t1.get(z).append(new Option(Z.name,Z.id))}if(t1.has("校园地标"))O.append(t1.get("校园地标"));for(let[Z,z]of t1)if(Z!=="校园地标")O.append(z);let X2=!1,$2=null,J2=0,W2=0,X1,_1,t="",f1=!1,Q2,e1,H2,O2,N2,H,P=Y("place-card"),r=(Z,z)=>[39.992-z/111034.48,116.304+Z/85403.82];function o(Z){let z=I.get(Z),s=M1.get(Z);if(s)return[s.origin[0],s.origin[2]];if(z?.bounds)return[(z.bounds[0]+z.bounds[3])/2,(z.bounds[2]+z.bounds[5])/2];if(z?.point)return z.point;let j1=R2.anchor(z);return[j1.x,j1.z]}function h(Z){let z=I.get(Z);if(!z){P.hidden=!0;return}let s=z.campus==="thu"||(z.district||"").startsWith("清华")?"清华大学":"北京大学",j1=B2.has(z.id)?"校园地标":z.district||"建筑";Y("place-kicker").textContent=j1.includes("清华")||j1.includes("北大")||j1==="校园地标"?j1+" · "+s:s+" · "+j1,Y("place-name").textContent=z.name;let b1=d6(z.name,z.aliases),l1=z.heightNote?"高度 "+z.heightNote:b1.length?"又称 "+b1.join(" · "):"",p1=Y("place-note");p1.textContent=l1,p1.hidden=!l1;let[x2,f2]=r(...o(Z));P.dataset.coords=x2.toFixed(5)+", "+f2.toFixed(5);let z2=Y("place-copy");z2.lastChild.textContent="复制坐标",z2.title=P.dataset.coords,P.hidden=!1}function n(Z){if(Z===t&&P.hidden===!Z)return;if(t=Z,O.value=Z,h(Z),Z)C1(Z)}function q1(){try{let Z=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(Z)?Z.filter((z)=>typeof z==="string"):[]}catch{return[]}}function C1(Z){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([Z,...q1().filter((z)=>z!==Z)].slice(0,5)))}catch{}}Y("place-close").onclick=()=>{n(""),i2(),h1(),clearTimeout(_1),_1=setTimeout(Y2,100)},Y("place-locate").onclick=()=>{if(t)O8(t)},Y("place-sun").onclick=()=>{let Z=Y("env-button");if(Z.getAttribute("aria-expanded")!=="true")Z.click()},Y("place-copy").onclick=async()=>{let Z=Y("place-copy"),z=Z.lastChild;try{await navigator.clipboard.writeText(P.dataset.coords),z.textContent="已复制"}catch{z.textContent=P.dataset.coords}clearTimeout(Z._reset),Z._reset=setTimeout(()=>{z.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(P.hidden?0:P.offsetHeight)+"px")}).observe(P);let W1=new I2.Group;m.add(W1);let D1=V5(R),r1=g0(m,[...i.info.trees,...C.info.trees,...N1.extraTrees||[],...N1.streetTrees||[],...N1.avenueTrees||[]],h1,G1.height,N1.forms,()=>E1.invalidate(),X8.tier==="low"?new Set(N1.streetTrees||[]):new Set,N1.hedges||[]),E1=y5(m,R,r1,N1,G1.height,h1,()=>{clearTimeout(_1),_1=setTimeout(Y2,180)},Y,F),o1={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Z)=>O2?.top(Z)},R2=t5(I,M1,B2,G1,O8,Y("pins"),D,[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")]),O1=()=>200/x.zoom,N=K5(R,U1,h1),w=u6({onLost(){if(delete D.dataset.ready,cancelAnimationFrame(J2),J2=0,N.stop(),X8.source!=="override"){let Z=P3.indexOf(X8.tier);if(Z>0)K0(P3[Z-1],"recovery")}A("context")},onRestored(){delete D.dataset.ready,D1.invalidate(),E1.invalidate(),h1()},onGiveUp:()=>A("graphics")});if(V2)window.__bake={look:(Z,z,s)=>m2(new I2.Vector3(Z,0,z),45,30,s),ready:()=>f1&&Boolean(D.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:R,scene:m,camera:x,controls:c,env:E1,frames:D1,drawScene:(Z)=>f(Z),render:()=>T2(),motion:(Z)=>{G2=Z}};for(let Z of["input","change"])$.addEventListener(Z,()=>D1.invalidate(),!0);function f(Z){let z=O1(),s=z>900,{farDetail:j1}=b2(),b1=s&&(j1===0||z>1500&&j1<2),l1=!b1?1:j1===0&&z>1500?4:2;i.merge(s,l1),C.merge(s,l1),r1.coarse(b1),H2?.setWide(s),H?.setWide(s),Q2?.setWide(s),e1?.setWide(s),E1.focus(c.target,x);let p1=z>=350;if(p1)Q2?.shadowPass(!0),e1?.shadowPass(!0);try{E1.renderShadow(D1.damageDraw)}finally{if(p1)Q2?.shadowPass(!1),e1?.shadowPass(!1)}R.render(m,Z)}function v(){if(f1&&X2&&F()&&!J2)W2=performance.now(),J2=requestAnimationFrame(T2)}let e=0,I1=null,v1=null,Y1=0,J1=0,k1=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],T1=new Uint8Array(4096),y1=new Map,m1=0;function S1(){let Z=R.getContext();if(!Z||R.getRenderTarget()||I1||typeof Z.fenceSync!=="function"||Z.isContextLost())return;if(H3()){if(!m1)m1=setTimeout(function l1(){if(m1=H3()?setTimeout(l1,1000):0,!m1)v()},1000);return}if(v1!==Z)v1=Z,y1.clear();let z=D.getBoundingClientRect(),s=R.getPixelRatio(),j1=[];try{for(let l1 of k1){let p1=l1.getBoundingClientRect();if(!p1.width||p1.bottom<z.top||p1.top>z.bottom||p1.right<z.left||p1.left>z.right)continue;let x2=Math.min(32,Math.max(1,Math.round(p1.width*s))),f2=Math.min(32,Math.max(1,Math.round(p1.height*s))),z2=Math.round((p1.left-z.left+p1.width/2)*s-x2/2),k2=Math.round((z.bottom-p1.bottom+p1.height/2)*s-f2/2),P2=y1.get(l1);if(!P2)P2=Z.createBuffer(),y1.set(l1,P2),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,P2),Z.bufferData(Z.PIXEL_PACK_BUFFER,T1.byteLength,Z.STREAM_READ);else Z.bindBuffer(Z.PIXEL_PACK_BUFFER,P2);Z.readPixels(Math.max(0,z2),Math.max(0,k2),x2,f2,Z.RGBA,Z.UNSIGNED_BYTE,0),j1.push({surface:l1,buffer:P2,w:x2,h:f2})}}catch{return}finally{Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null)}if(!j1.length)return;let b1=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);Z.flush(),I1={gl:Z,sync:b1,jobs:j1,at:performance.now()},setTimeout(A1,40)}function A1(){let{gl:Z,sync:z,jobs:s,at:j1}=I1,b1=performance.now();if(Z.isContextLost()||Z!==R.getContext()){I1=null;return}if(Z.getSyncParameter(z,Z.SYNC_STATUS)!==Z.SIGNALED){if(b1-j1>H5)Y1=b1+8000,N0(8000);setTimeout(A1,100);return}if((b1<Y1||H3())&&b1-J1<500){setTimeout(A1,250);return}Z.deleteSync(z),I1=null;let l1=performance.now();try{for(let{surface:p1,buffer:x2,w:f2,h:z2}of s){Z.bindBuffer(Z.PIXEL_PACK_BUFFER,x2),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,T1,0,f2*z2*4);let k2=0,P2=0,W8=0;for(let z8=0;z8<f2*z2*4;z8+=16){let Q8=(T1[z8]*0.299+T1[z8+1]*0.587+T1[z8+2]*0.114)/255;k2+=Q8,P2+=Q8*Q8,W8++}let Z8=k2/W8,Y8=Math.sqrt(Math.max(0,P2/W8-Z8*Z8)),C8=Z8<0.64&&(Z8>0.1||Y8>0.06);if(window.__orbit)(window.__orbit.chrome??={})[p1.className.split(" ")[0]]={mean:+Z8.toFixed(3),sd:+Y8.toFixed(3),dense:C8};if(p1.dataset.backdrop==="dense"!==C8)if(C8)p1.dataset.backdrop="dense";else delete p1.dataset.backdrop}}catch{}finally{Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null)}if(performance.now()-l1>50)Y1=performance.now()+8000,N0(8000)}function h1(){D1.invalidate(),v()}h1.damage=(Z)=>{D1.damage(Z),v()};function T2(){if(J2)G5(performance.now()-W2);if(J2=0,!F())return;if(!w.canDraw(R.getContext()))return;let Z=i.thematic,z=b2(),s=f1&&!V2&&X8.tier!=="low"&&Z.envPhysical.value&&Z.water.value&&Z.envIce.value<0.5&&O1()<850&&N.eligible(x)?1-I2.MathUtils.smoothstep(O1(),600,850):0,j1=D1.capture(x,(z2)=>{G1.set("waterMask",!0),g1.envHeightMask.value=1;try{f(z2)}finally{G1.set("waterMask",!1),g1.envHeightMask.value=0}},1,z.msaa,s>0?N.reach(x):0,!V2&&X8.tier!=="low"),b1=performance.now();if(J1=b1,clearTimeout(_2),D1.scissored&&!V2)_2=setTimeout(()=>{if(!G2&&!J2&&F()&&D1.fill())v()},400);if(N.present(x,j1,s),o1.center=c.target,R2.render(x,Q,O1(),t,o1),!G2&&b1-e>280)e=b1,S1();if(!D.dataset.ready)D.dataset.ready="true",V.textContent="",X?.(!0),C5();if(o1.coordinates){let{x:z2,z:k2}=c.target,[P2,W8,Z8,Y8]=C.info.bounds,C8=z2>=P2&&z2<=Z8&&k2>=W8&&k2<=Y8;Y("ground-readout").textContent=(116.304+z2/85403.82).toFixed(5)+"° E　"+(39.992-k2/111034.48).toFixed(5)+"° N"+(C8?"　地形约 "+(G1.height(z2,k2)+G1.info.datum).toFixed(1)+" m":"")}let l1=B(c.getAzimuthalAngle()),p1=90-B(c.getPolarAngle()),x2=B(Math.atan2(Math.sin(_(l1)),Math.sin(_(p1))*Math.cos(_(l1))));Y("north").style.transform="rotate("+x2+"deg)";{let z2=Y("angle"),k2=Math.round(p1)+"°";if(z2.value!==k2)z2.value=k2,z2.setAttribute("aria-label","俯角 "+k2),z2.title="俯角 "+k2+"（视线与地面的夹角）"}let f2=L?"":(0.12+0.88*I2.MathUtils.smoothstep(O1(),220,1500)).toFixed(2);if(M&&M.style.opacity!==f2)M.style.opacity=f2;D.dataset.azimuth=l1.toFixed(2),D.dataset.pitch=p1.toFixed(2),D.dataset.span=O1().toFixed(2)}let G2=!1,i1,E2=0,_2=0;function L2(){if(!f1||!X2||!F()||X1)return;X1=setTimeout(()=>{if(X1=0,!F())return;x.updateMatrixWorld();let Z=O1()/Math.max(1,U.clientHeight),z=(U.clientWidth+U.clientHeight)*Z;for(let s of[i,C])s.detail(Z,c.target,z);H2?.detail(Z),Q2?.update(x,U,O1(),t),e1?.update(x,U,O1(),t),O2?.update(x,U,O1()),r1.update(c.target,O1(),{azimuth:c.getAzimuthalAngle(),pitch:Math.PI/2-c.getPolarAngle(),aspect:x.right/x.top}),N2?.update(c.target,O1())},G2?150:85)}function Y2(){if(!F())return;let Z=new URLSearchParams;if(E1.write(Z),t)Z.set("place",t);if(X8.source==="override")Z.set("quality",X8.tier);Z.set("at",[c.target.x,c.target.y,c.target.z].map((s)=>s.toFixed(1)).join(",")),Z.set("orbit",[B(c.getAzimuthalAngle()),90-B(c.getPolarAngle()),O1()].map((s)=>s.toFixed(1)).join(",")),history.replaceState(null,"","#"+Z),J?.();let z=Y("pixel-link");if(z.setAttribute("data-camera-link",""),z.href="index.html?pixel=1#"+Z,Y("atlas-link").href="pixel.html#"+Z,L)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Z}function i2(){if($2)$2=null,r1.cut(null)}function A2(){if($2&&(t!==$2.id||O1()>320||Math.hypot(c.target.x-$2.tx,c.target.z-$2.tz)>45))i2();Q5(x,c,C.info.bounds),v(),L2(),clearTimeout(_1),_1=setTimeout(Y2,220)}c.addEventListener("change",A2);function m2(Z,z,s,j1,b1=20){c.maxPolarAngle=_(90-b1);let l1=_(L?45:z),p1=_(L?30:K(s,b1,65)),x2=3600;c.target.copy(Z),x.position.set(Z.x+x2*Math.sin(l1)*Math.cos(p1),Z.y+x2*Math.sin(p1),Z.z+x2*Math.cos(l1)*Math.cos(p1)),x.zoom=K(200/j1,c.minZoom,c.maxZoom),x.updateProjectionMatrix(),c.update(),A2()}let A8=new I2.Vector2;function v2(){if(!F())return;let{clientWidth:Z,clientHeight:z}=U,s=Z/z;x.left=-100*s,x.right=100*s,x.top=100,x.bottom=-100,c.minZoom=200/Math.max(5700,6000/s),c.maxZoom=50;let j1=b2(),b1=L?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,j1.maxDpr,Math.sqrt(j1.pixelBudget/(Z*z)));D.style.imageRendering=L?"pixelated":"auto";let l1=R.getSize(A8);if(R.getPixelRatio()!==b1||l1.x!==Z||l1.y!==z)R.setPixelRatio(b1),R.setSize(Z,z,!1);D1.invalidate(),x.updateProjectionMatrix(),A2()}c.addEventListener("start",()=>{if(clearTimeout(i1),G2)return;G2=!0,$.classList.add("manipulating"),O2?.motion(!0),E1.motion(!0)}),c.addEventListener("end",()=>{clearTimeout(i1),i1=setTimeout(()=>{if(G2=!1,$.classList.remove("manipulating"),O2?.motion(!1),E1.motion(!1),!F())return;L2(),v()},360)});let l2=null,s2=null,c2=null,t8=()=>{return l2??=[...i.info.trees,...C.info.trees,...N1.extraTrees||[],...N1.streetTrees||[],...N1.avenueTrees||[]].map(([,Z,z,s])=>{let j1=G1.height(Z,z);return[Z,z,j1+8.3*s,j1+2.6*s,3.4*s]}),s2??=Z3.flatMap((Z)=>Z.replaces.map((z)=>M1.get(z)).filter(Boolean).map((z)=>({id:z.id,bounds:z.bounds}))),{boxes:s2,trees:l2}},y8=null,u8=null;function d8(Z){if(y8)return y8[Z]||null;u8??=p2("data/building-fronts.json").then((z)=>{if(y8=z,c2&&t===c2.id&&c2.view?.equals(x.position)&&x.zoom===c2.zoom)O8(c2.id)},()=>{y8={}});return}function e8(Z,z,s){if(!z||Q.clientWidth>=Q.clientHeight)return{};if(Z)return Z.roof?{roof:Z.roof,over:0,...Z.near?{least:Z.near}:{}}:{};return s<=y0+1?{roof:0.25,over:0.2}:{}}function O8(Z){if(Z==="thu/avenue"){u1("avenue");return}let z=I.get(Z),s=z?.bounds?z.members.map((Q8)=>M1.get(Q8)).filter(Boolean):null,j1=M1.get(Z)||(s?{bounds:z.bounds}:null);if(!z)return;n(Z),c2=null,i2();let b1=Z3.find((Q8)=>Q8.place===Z&&Q8.at),l1,p1;if(j1)p1=j1.bounds,l1=s?new I2.Vector3((p1[0]+p1[3])/2,p1[1],(p1[2]+p1[5])/2):new I2.Vector3(...j1.origin);else if(b1){let[Q8,v8]=b1.at,n8=G1.height(Q8,v8),q8=b1.radius;l1=new I2.Vector3(Q8,n8+1,v8),p1=[Q8-q8*0.7,n8,v8-q8*0.7,Q8+q8*0.7,n8+Math.max(3,Math.min(10,q8*0.6)),v8+q8*0.7]}else l1=R2.anchor(z),p1=[l1.x-3,l1.y-0.5,l1.z-3,l1.x+3,l1.y+3,l1.z+3];let x2=Math.max(0.95,Q.clientWidth/Q.clientHeight),f2=Math.hypot(p1[3]-p1[0],p1[5]-p1[2]),z2=p1[4]-p1[1],k2=Math.max(22,1.24*f2/x2,1.2*(f2*0.48+z2*0.85));if(!j1&&!b1)k2=Z==="relation/21716245"?320:135;let P2=j0(Z)||(s?.length?j0(s[0].id):null);if(P2?.phone&&Q.clientWidth<Q.clientHeight)P2={...P2,...P2.phone};let W8=!P2&&j1&&!s?d8(Z):null,Z8=P2?P2.azimuth:W8?W8[2]:j1||b1?0:B(c.getAzimuthalAngle()),Y8=P2?P2.tilt:j1||b1?y0:Math.min(45,90-B(c.getPolarAngle())),C8=P2?.look||P2?.front||(W8?W8.slice(0,2):null);if(P2)k2=Math.max(k2,30);if(P2?.extent)k2=P2.extent;let z8=l1;if((j1||b1)&&!L){let Q8=[Q2?.surfaces(),e1?.surfaces()].filter(Boolean);c2=Q8.length<2||W8===void 0?{id:Z}:null;let v8=j6({meshes:Q8,...t8()},(p1[0]+p1[3])/2,(p1[2]+p1[5])/2,Math.min(260,Math.max(90,k2*1.6)),new Set([Z,...(s||[]).map((o8)=>o8.id)])),n8=!!(P2||W8);if(!n8&&j1)Z8=(p1[3]-p1[0]>=p1[5]-p1[2]?[0,180]:[-90,90]).map((p8)=>[p8,S3(v8,p1,p8,Y8,!1)+(p8===0||p8===-90?0:0.04)]).sort((p8,_3)=>p8[1]-_3[1])[0][0];let q8=P2?.tilt<$0,$3=q8?{azimuth:Z8,pitch:Math.max(f0,Y8)}:z6(v8,p1,Z8,K(Y8,$0,e3),{turn:!0,maxPitch:e3,turnLimit:P2?30:n8?45:90,trees:!n8,entrance:C8});if(Math.abs($3.azimuth-Z8)>20)C8=null;Z8=$3.azimuth,Y8=$3.pitch;let k8=y(),M8=k6(p1,Z8,Y8,{entrance:C8,aspect:Q.clientWidth/Q.clientHeight,free:k8.free,shift:(k8.bottom-k8.top)/2/k8.height,extent:P2?.extent||0,least:P2?30:22,low:P2?.low,wall:P2?.wall,...e8(P2,j1&&!s,Y8)});if(window.__orbit)window.__orbit.focus={id:Z,azimuth:Z8,pitch:Y8,...M8};k2=M8.extent,z8=new I2.Vector3(...M8.target);let I3=P2?.look?P2.front:M8.entrance;o1.focusPin=P2?.front?{id:Z,pt:new I2.Vector3(I3[0],p1[4]+1.3,I3[1])}:null;let z3=S3(v8,p1,Z8,Y8,!0,M8.entrance);if(q8||z3-S3(v8,p1,Z8,Y8,!1,M8.entrance)>0.05){let o8=_(Z8);$2={id:Z,x:M8.entrance[0],z:M8.entrance[1],dx:Math.sin(o8),dz:Math.cos(o8),r:q8?K(0.45*M8.extent*Q.clientWidth/Q.clientHeight,4,40):K(0.3*M8.width,4,14),tx:M8.target[0],tz:M8.target[2],...q8?{back:6}:{},length:K((q8?20:16)/Math.tan(_(Y8)),25,q8?80:60)},r1.cut($2)}}if(m2(z8,Z8,Y8,k2,Math.min($0,Y8)),c2)c2.view=x.position.clone(),c2.zoom=x.zoom}let Z1=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],L1=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],G=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],T=()=>Q.clientWidth<Q.clientHeight||Q.clientHeight<600;function y(){let Z=Q.getBoundingClientRect(),z=0,s=0;for(let j1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let b1=j1.getBoundingClientRect();if(!b1.height||b1.bottom<Z.top||b1.top>Z.bottom)continue;if((b1.top+b1.bottom)/2-Z.top<Z.height/2){if(!j1.matches(".location")||T()&&b1.width>0.35*Z.width)z=Math.max(z,b1.bottom-Z.top)}else s=Math.max(s,Z.bottom-b1.top)}if(!P.hidden){let j1=P.getBoundingClientRect(),b1=parseFloat(getComputedStyle(P).translate.split(" ")[1])||0;if(j1.height&&j1.width>0.5*Z.width)s=Math.max(s,Z.bottom-(j1.top-b1)+10)}return{height:Z.height,top:z,bottom:s,free:K((Z.height-z-s)/Z.height,0.45,1)}}function l(Z,{pitch:z,from:s,to:j1,prefer:b1,side:l1,cost:p1,depth:x2=1.06}){let f2=Q.clientWidth/Q.clientHeight,z2=_(z),k2=null,{height:P2,top:W8,bottom:Z8,free:Y8}=y();for(let $3=s;$3<=j1;$3+=5){let k8=_($3),M8=[Math.sin(k8)*Math.cos(z2),Math.sin(z2),Math.cos(k8)*Math.cos(z2)],I3=[Math.cos(k8),-Math.sin(k8)],z3=[M8[1]*-Math.sin(k8),M8[2]*Math.cos(k8)-M8[0]*-Math.sin(k8),-M8[1]*Math.cos(k8)],o8=1/0,p8=-1/0,_3=1/0,f3=-1/0;for(let[o0,i0]of Z){let s0=o0*I3[0]+i0*I3[1],r0=o0*z3[0]+i0*z3[2];o8=Math.min(o8,s0),p8=Math.max(p8,s0),_3=Math.min(_3,r0),f3=Math.max(f3,r0)}let l0=Math.max((f3-_3)*x2/Y8,(p8-o8)*l1/f2),n0=l0*(1+p1*Math.abs($3-b1));if(!k2||n0<k2.cost)k2={a:$3,cost:n0,extent:l0,cx:(o8+p8)/2,cy:(_3+f3)/2,xs:I3,up:z3}}let{xs:C8,up:z8,cx:Q8}=k2,v8=k2.cy+(W8-Z8)/2/P2*k2.extent,n8=C8[0]*z8[2]-C8[1]*z8[0],q8=new I2.Vector3((Q8*z8[2]-C8[1]*v8)/n8,0,(C8[0]*v8-Q8*z8[0])/n8);m2(q8,k2.a,z,k2.extent)}function F1(){if(n(""),T()){l([...L1,...G],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Z=Q.clientWidth/Q.clientHeight;l(Z1,{pitch:59,from:-40,to:50,prefer:10,side:Z<1?1.1:1.04,cost:Z<1?0.001:0.003})}function x1(){let Z=new URLSearchParams(location.hash.slice(1)),z=c1[Z.get("place")]||Z.get("place"),s=f6(location.hash);if(s)K0(s,"override"),X8.source="override";if(Z.get("detail")==="lean"||Z.get("detail")==="full")b6(Z.get("detail")==="lean");E1.restore(Z);let j1=Z.get("at")?.split(",").map(Number),b1=Z.get("orbit")?.split(",").map(Number);if(j1?.length===3&&b1?.length===3&&[...j1,...b1].every(Number.isFinite)&&b1[2]>0){n(I.has(z)?z:""),m2(new I2.Vector3(K(j1[0],C.info.bounds[0],C.info.bounds[2]),K(j1[1],-10,100),K(j1[2],C.info.bounds[1],C.info.bounds[3])),b1[0],b1[1],b1[2],K(b1[1],f0,20));return}if(Z.get("view")==="avenue"){u1("avenue");return}if(Z.get("view")==="thu"){u1("thu");return}if(Z.get("view")==="pku"){u1("pku");return}if(Z.get("view")==="all"){F1();return}if(I.has(z)){O8(z);return}F1()}function u1(Z){if(n(""),Z==="all"){F1();return}if(Z==="avenue"){m2(new I2.Vector3(575,0,-950),0,64,Math.max(3470,850*Q.clientHeight/Q.clientWidth));return}if(T()){let z=Q.clientWidth<Q.clientHeight;if(Z==="thu")l(G,{pitch:55,from:-25,to:25,prefer:10,side:z?0.92:1.06,cost:0.002});else l(L1,{pitch:z?60:55,from:-10,to:40,prefer:20,side:z?0.8:1.1,cost:0.002});return}if(Z==="thu")m2(new I2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*Q.clientHeight/Q.clientWidth));else m2(new I2.Vector3(-130,0,0),38,53,Math.max(1680,2540*Q.clientHeight/Q.clientWidth))}Y("campus-view").onchange=(Z)=>{u1(Z.target.value),Z.target.value=""},i.onChange(h1),C.onChange(h1),m.add(i.mesh,C.mesh);let F2=0;function s1(){if(F2++,W?.(F2===2?96:85,F2===2?"正在绘制首帧":"正在组装校园建筑"),F2===2){if(E1.invalidate(),f1=!0,c2&&t===c2.id&&c2.view?.equals(x.position)&&x.zoom===c2.zoom)O8(c2.id)}L2(),h1()}Q2=b0(W1,H1,h1,s1,A,i.thematic,"art/3d/",F,(Z)=>I.get(Z)?.name),e1=b0(W1,$1,h1,s1,A,C.thematic,"art/tsinghua/",F,(Z)=>I.get(Z)?.name);for(let[Z,z]of[[Q2,P1],[e1,u]])for(let s of z.models)if(s.outside)Z.replace(s.id,!0);if(O2=L6(W1,[{campus:"pku",models:P1.models,architecture:Q2},{campus:"thu",models:u.models,architecture:e1}],G1.height,h1,()=>E1.recast()),N2=x6(m,[{campus:"pku",architecture:Q2},{campus:"thu",architecture:e1}],G1.height,h1),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:Q2,thuArchitecture:e1,landmarks:O2,streetLife:N2,scene:m,camera:x,terrain:G1.height,catalogs:[P1,u]};H2=a5(m,i,h1,G1.height,B1,C.thematic);let D2=S5();H=j5(m,C,D2,h1),w5(H2.roads,G1.height,C.info.bounds,C,k5(),h1,()=>E1.recast()),Promise.allSettled([B1.heavy,D2,r1.loaded]).then(A5);let j2,C2=new Promise((Z)=>{j2=Z});Promise.all([h3,C2]).then(()=>{let Z=[Q2,e1].filter((z)=>z.inView(x)).map((z)=>z.requestAppearance());return Promise.allSettled(Z)}).then(E5),W?.(74,"正在组装校园建筑");{let Z=new I2.WebGLRenderTarget(1,1);R.setRenderTarget(Z),R.compileAsync(m,x).catch(()=>{}).finally(()=>Z.dispose()),R.setRenderTarget(null)}let S2=Y("zone-legend"),n2=Y("zone-list"),I8=[[i,H2.data.districts],[C,C.info.districts]].flatMap(([Z,z])=>z.map((s,j1)=>{let b1=[1,3,5].map((p1)=>parseInt(s.color.slice(p1,p1+2),16)/255);Z.thematic.zoneColors.value[j1].set(...b1);let l1=document.createElement("button");return l1.type="button",l1.textContent=s.name,l1.style.setProperty("--zone",s.color),n2.append(l1),l1.setAttribute("aria-pressed","false"),l1.onclick=()=>{n2.querySelectorAll("button").forEach((P2)=>P2.setAttribute("aria-pressed",String(P2===l1))),i.set("activeZone",-1),C.set("activeZone",-1),Z.set("activeZone",j1+1),n("");let[p1,x2,f2,z2]=s.bounds,k2=new I2.Vector3((p1+f2)/2,G1.height(...s.center),(x2+z2)/2);m2(k2,0,64,Math.max((f2-p1)*Q.clientHeight/Q.clientWidth,z2-x2)*1.28+35)},{name:s.name,pt:new I2.Vector3(s.center[0],G1.height(...s.center)+2,s.center[1])}}));function r2(){G1.set("activeZone",0),n2.querySelectorAll("button").forEach((Z)=>Z.setAttribute("aria-pressed","false")),F1()}Y("drive-arrows").onchange=(Z)=>{H2.guide.visible=Z.target.checked,H.guide.visible=Z.target.checked,h1()},Y("zone-all").onclick=r2,Y("districts").onchange=(Z)=>{let z=Z.target.checked;if(S2.hidden=!z,G1.set("districtView",z),o1.zones=z?I8:null,z)r2();t2(),h1()};let F8=new I2.BufferGeometry,N8=[];for(let[Z,z]of p.points)N8.push(Z,G1.height(Z,z)+0.15,z);F8.setAttribute("position",new I2.Float32BufferAttribute(N8,3));let j8=new I2.Points(F8,new I2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));j8.visible=!1,j8.renderOrder=3,m.add(j8),new ResizeObserver(()=>{q(),v2()}).observe(Q),H8(()=>{v2(),L2(),h1()});function E8(Z,z=0){m2(c.target.clone(),B(c.getAzimuthalAngle())+Z,90-B(c.getPolarAngle())+z,O1(),90-B(c.maxPolarAngle))}function h2(Z){x.zoom=K(x.zoom*Z,c.minZoom,c.maxZoom),x.updateProjectionMatrix(),c.update(),A2()}O.onchange=()=>{let Z=O.value;if(Y("find-place").value)Y("find-place").value="",D3();Z?O8(Z):F1()},Y("fit").onclick=F1,Y("north").onclick=()=>E8(-B(c.getAzimuthalAngle())),Y("plus").onclick=()=>h2(1.35),Y("minus").onclick=()=>h2(0.7407407407407407),Y("turn-left").onclick=()=>E8(-45),Y("turn-right").onclick=()=>E8(45);let d1=Y("map-layers"),w2=Y("layers-button"),P8;function h8(Z){if(c3(d1,w2,Z),!Z)return;let z=I.get(t),s=Y("place-evidence");if(s.replaceChildren(),!z?.source)return;P8??=fetch("data/appearance-references.json").then((j1)=>{if(!j1.ok)throw Error(j1.status);return j1.json()}).catch(()=>{return P8=null,{}}),P8.then((j1)=>{let b1=j1[z.id];if(!b1||t!==z.id||d1.hidden||!s.isConnected)return;let l1=document.createElement("p");if(l1.textContent=b1.note+" ",b1.url){let p1=document.createElement("a");p1.href=b1.url,p1.target="_blank",p1.rel="noreferrer",p1.textContent="复核资料",l1.append(p1)}s.querySelector("[data-appearance]")?.remove(),l1.dataset.appearance="",s.append(l1)}),s.append(document.createTextNode(z.name+(z.heightNote?" · "+z.heightNote:"")+"。"+(z.formNote||"")+" "));for(let[j1,b1]of[[z.source,"位置来源"],[z.guide,z.heightNote?"标高依据":"校方导览"],[z.formSource,"立面资料"]]){if(!j1||!/^https?:/.test(j1))continue;let l1=document.createElement("a");l1.href=j1,l1.target="_blank",l1.rel="noreferrer",l1.textContent=b1,s.append(l1," ")}}w2.onclick=()=>h8(w2.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Z)=>{if(!d1.hidden&&!d1.contains(Z.target)&&!w2.contains(Z.target)&&!(m3()&&Z.target.closest("#orbit-canvas,#pins"))&&!Z.target.closest(".zoom,.orientation"))h8(!1)}),w2.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")h8(!1)}),d1.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")h8(!1),w2.focus()});function t2(){let Z=Number(Y("basemap").value),z=Z===0,s=z&&!o1.contours;Y("terrain-note").hidden=!o1.contours,o1.flat=!s,E1.physical(s&&!Y("districts").checked&&!d1.querySelector("[data-layer=canopyHeights]").checked&&!d1.querySelector("[data-layer=compareWater]").checked),G1.set("baseline",Z),W1.visible=s;let j1=d1.querySelector("[data-layer=roads]").checked;if(H2.roads.visible=z&&j1,H.roads.visible=s&&j1,H2.sports.visible=z,H.sports.visible=s,r1.group.visible=s&&Y("trees").checked,Y("trees").disabled=!s,Y("outline-control").hidden=z,Y("baseline-credit").hidden=z,Y("raster-credit").hidden=z,Y("raster-credit").textContent=Z===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Z===3)Y("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Z===1)Y("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Z===2)Y("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";h1()}Y("source-photo").addEventListener("click",()=>{let{x:Z,z}=c.target,s=Math.max(55,Math.min(650,O1()*0.54)),j1=[116.304+(Z-s)/85403.82,39.992-(z+s)/111034.48,116.304+(Z+s)/85403.82,39.992-(z-s)/111034.48],b1=new URLSearchParams({bbox:j1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});Y("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+b1}),Y("imagery-link").addEventListener("click",()=>{let{x:Z,z}=c.target,s=new URL("https://www.arcgis.com/apps/mapviewer/index.html");s.search=new URLSearchParams({basemap:"satellite",center:[116.304+Z/85403.82,39.992-z/111034.48].map((j1)=>j1.toFixed(6)).join(","),level:"18"}),Y("imagery-link").href=s.href}),Y("basemap").onchange=t2,Y("outlines").onchange=(Z)=>{G1.set("outlines",Z.target.checked),h1()},Y("trees").onchange=t2,Y("name-density").onchange=(Z)=>{o1.density=Z.target.value,h1()},Y("history-trees").onchange=(Z)=>{j8.visible=Z.target.checked,Y("history-legend").hidden=!j8.visible,h1()},Y("coordinates").onchange=(Z)=>{o1.coordinates=Z.target.checked,Y("ground-readout").hidden=!Z.target.checked,Y("map-centre").hidden=!Z.target.checked,h1()},Y("laser-points").onchange=(Z)=>{o1.laser=Z.target.checked,h1()};for(let Z of d1.querySelectorAll("[data-layer]"))Z.onchange=()=>{let z=Z.dataset.layer;if(G1.set(z,Z.checked),z==="roads")H2.roads.visible=Z.checked&&Number(Y("basemap").value)===0,H.roads.visible=H2.roads.visible&&!o1.contours;if(z==="contours")o1.contours=Z.checked,Y("height-legend").hidden=!Z.checked,t2();if(z==="canopyHeights"||z==="compareWater")t2();if(z==="canopyHeights")Y("canopy-legend").hidden=!Z.checked;if(z==="compareWater")Y("water-legend").hidden=!Z.checked;h1()};Y("contour-step").onchange=(Z)=>{o1.interval=Number(Z.target.value),G1.set("interval",o1.interval),d1.querySelector("[data-layer=contours]").checked=!0,G1.set("contours",!0),o1.contours=!0,Y("height-legend").hidden=!1,t2(),h1()};let e2=Y("find-place"),l8=[...O.options].filter((Z)=>Z.value),V3=new Map(l8.map((Z)=>[Z.value,Z])),l6=(Z)=>!!Z3.find((z)=>z.place===Z||z.replaces.includes(Z)||z.clip?.model===Z)||!!I.get(Z)?.members?.some((z)=>Z3.some((s)=>s.replaces.includes(z))),n6=c6(l8.map((Z)=>I.get(Z.value)||{id:Z.value,name:Z.textContent}),{landmark:l6,featured:(Z)=>B2.has(Z.id)||!!Z.major,locate:(Z)=>{let z=M1.get(Z.id),s=z?z.origin:R2.anchor(Z);return z?[s[0],s[2]]:[s.x,s.z]}}),o6=(Z,z,s)=>{let j1=!1;for(let b1=0,l1=Z.length-1;b1<Z.length;l1=b1++){let[p1,x2]=Z[b1],[f2,z2]=Z[l1];if(x2>s!==z2>s&&z<(f2-p1)*(s-x2)/(z2-x2)+p1)j1=!j1}return j1},i6=()=>{let{x:Z,z}=c.target;return{campus:o6(G,Z,z)?"thu":"pku",at:[Z,z]}},h0={thu:"清华",pku:"北大"},G3=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),$8=Y("place-matches"),X0=new Map(l8.map((Z)=>[Z,Z.parentElement])),b3=!1;function p0(Z){if(!Z)return;if(e2.value="",$8.hidden=!0,D3(),O8(Z.value),e2.blur(),$8.contains(document.activeElement))Q.focus({preventScroll:!0})}function D3(){let Z=e2.value.trim().toLowerCase(),z=i6(),s=Z?n6(Z,z).map((b1)=>V3.get(b1.id)):l8,j1=Z?[]:q1().map((b1)=>V3.get(b1)).filter(Boolean);if(!$8.hidden)$8.hidden=!Z&&!j1.length;if((Z||j1.length)&&document.activeElement===e2){$8.replaceChildren();let b1=new Map;if(!Z)b1.set("最近",j1);for(let l1 of Z?s.slice(0,8):[]){let p1=I.get(l1.value)?.campus==="thu"?"thu":"pku",x2=X0.get(l1).label,f2=p1===z.campus||x2.includes(h0[p1])?x2:x2+" · "+h0[p1];if(!b1.has(f2))b1.set(f2,[]);b1.get(f2).push(l1)}for(let[l1,p1]of b1){let x2=document.createElement("div");x2.className="match-section",x2.setAttribute("role","presentation"),x2.textContent=l1,$8.append(x2);for(let f2 of p1){let z2=document.createElement("button");z2.type="button",z2.title=f2.textContent,z2.setAttribute("aria-label",f2.textContent+"，"+l1);let k2=document.createElement("i"),P2=document.createElement("span"),W8=document.createElement("b");k2.className="match-glyph",k2.setAttribute("aria-hidden","true"),k2.innerHTML=X5(f2.textContent,X0.get(f2).label),W8.textContent=f2.textContent,P2.append(W8),z2.append(k2,P2),z2.onclick=()=>p0(f2),$8.append(z2)}}if(Z&&!s.length){let l1=document.createElement("p");l1.textContent="没有匹配的地点",$8.append(l1)}if(!G3.matches){let l1=e2.closest(".location");$8.style.top=l1.offsetTop+l1.offsetHeight+8+"px",$8.style.left=l1.offsetLeft+"px",$8.style.width=Math.max(l1.offsetWidth,340)+"px"}$8.hidden=!1}if(!G3.matches||b3){if(Z||b3){for(let b1 of t1.values())b1.replaceChildren();for(let b1 of G3.matches?l8:s)X0.get(b1).append(b1)}b3=!!Z&&!G3.matches,O.options[0].textContent=Z&&!s.length?"没有匹配的地点":"浏览校园",O.value=b3?"":t}return s[0]}function m0(){if(G3.matches&&document.activeElement===e2)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",m0),e2.onfocus=()=>{m0(),D3()},e2.oninput=D3,e2.onkeydown=(Z)=>{if(Z.isComposing)return;if(Z.key==="Enter")p0(D3()),Z.preventDefault();if(Z.key==="ArrowDown"&&!$8.hidden)Z.preventDefault(),$8.querySelector("button")?.focus();if(Z.key==="Escape")$8.hidden=!0,e2.blur()};let c0=(Z)=>{if(!$8.contains(Z.relatedTarget)&&Z.relatedTarget!==e2)$8.hidden=!0};e2.addEventListener("focusout",c0),$8.addEventListener("focusout",c0),$8.onkeydown=(Z)=>{if(Z.key==="Escape"){e2.focus(),$8.hidden=!0;return}if(Z.key==="ArrowDown"||Z.key==="ArrowUp"){Z.preventDefault();let z=[...$8.querySelectorAll("button")],s=z.indexOf(Z.target);(Z.key==="ArrowDown"?z[s+1]:z[s-1]||e2)?.focus()}},G3.addEventListener("change",()=>{$8.hidden=!0,D3()});let K3=null;D.addEventListener("pointerdown",(Z)=>{K3=Z.isPrimary&&Z.button===0&&!Z.shiftKey?[Z.clientX,Z.clientY]:null}),D.addEventListener("pointercancel",()=>K3=null),D.addEventListener("pointermove",(Z)=>{if(K3&&Math.hypot(K3[0]-Z.clientX,K3[1]-Z.clientY)>4)K3=null});function d0(Z,z){if(!f1||!W1.visible)return;let s=D.getBoundingClientRect();k.set((Z-s.left)/s.width*2-1,1-(z-s.top)/s.height*2),E.setFromCamera(k,x);let j1=[Q2.pick(E),e1.pick(E),O2.pick(E)].filter(Boolean).sort((b1,l1)=>b1.distance-l1.distance)[0];if(j1)O8(j1.id)}D.addEventListener("pointerup",(Z)=>{if(K3)d0(Z.clientX,Z.clientY);K3=null});let s6=$5(D,{read:()=>({x:c.target.x,z:c.target.z,heading:B(c.getAzimuthalAngle()),pitch:90-B(c.getPolarAngle()),span:O1()}),apply:(Z)=>m2(new I2.Vector3(Z.x,c.target.y,Z.z),Z.heading,Z.pitch,Z.span),limits:()=>({min:200/c.maxZoom,max:200/c.minZoom}),fixed:()=>L,start:()=>c.dispatchEvent({type:"start"}),end:()=>c.dispatchEvent({type:"end"}),pick:d0});return window.addEventListener("keydown",(Z)=>{if(!F()||Z.target.closest?.("select,input,a,button")||Z.ctrlKey||Z.metaKey)return;switch(Z.key){case"ArrowLeft":E8(-10);break;case"ArrowRight":E8(10);break;case"ArrowUp":E8(0,5);break;case"ArrowDown":E8(0,-5);break;case"+":case"=":h2(1.25);break;case"-":h2(0.8);break;case"Home":F1();break;default:return}Z.preventDefault()}),D.addEventListener("webglcontextlost",(Z)=>{Z.preventDefault(),w.lose()}),D.addEventListener("webglcontextrestored",()=>w.restore()),{resume(Z){let z=new URLSearchParams(location.search).get("pixel")==="1",s=z&&new URLSearchParams(location.search).get("panel")==="weather"&&(!X2||Z);L=z,c.enableRotate=!L,$.classList.toggle("fixed-projection",L),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",L);for(let b1 of $.querySelectorAll("nav a"))if(b1.dataset.resume===(L?"pixel":"orbit"))b1.setAttribute("aria-current","page");else b1.removeAttribute("aria-current");if(L)R1(!1);else R1(Y("rotate-mode").getAttribute("aria-pressed")==="true");if(Y("north").disabled=L,L)document.title="云上校园 · 等距模式";if(clearTimeout(E2),E1.resume(),q(),v2(),!X2)m2(new I2.Vector3,40,34,320),X2=!0,Z=!0;if(Z)x1();if(j2(),s&&Y("env-panel").hidden)Y("env-button").click();Y2(),L2(),h1()},suspend(){if(s6.cancel(),E1.suspend(),clearTimeout(E2),E2=setTimeout(()=>D1.release(),1e4),N.release(),clearTimeout(i1),G2=!1,$.classList.remove("manipulating"),O2?.motion(!1),E1.motion(!1),clearTimeout(_1),clearTimeout(X1),X1=0,cancelAnimationFrame(J2),J2=0,h8(!1),Y("env-button").getAttribute("aria-expanded")==="true")Y("env-button").click()},flush:Y2}}export{n$ as mountOrbit};
