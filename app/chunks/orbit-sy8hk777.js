import{a as Z3,b as U5,c as r6,d as a6,e as t6,f as e6,g as $7}from"./app-mnbkwz3q.js";import{la as K0,ma as C8,na as m2,oa as i6,pa as s6,qa as o0}from"./app-30d1np1q.js";import{ra as O0,sa as l5,ta as y3,ua as G3,wa as U3,xa as A0}from"./app-fr2tmrv7.js";import{La as n3,Ma as K3,Na as a2,Oa as x2,Pa as l6,Qa as h3,Ra as N8,Sa as o6,Ta as n6,Va as i3}from"./app-m0x54942.js";import{qc as Q1}from"./app-8vzr3mbb.js";function Y5($,J){let X=J.info.offsets[$.id]??J.height($.origin[0],$.origin[2]),[W,D,Y,V,Q,B]=$.bounds;if((V-W)*(B-Y)<30&&Q-D<8){let _=[0,0.5,1].flatMap((K)=>[0,0.5,1].map((I)=>J.height(W+(V-W)*K,Y+(B-Y)*I))),A=D+X-Math.max(..._);if(A>0.15)X-=A}return X}function Q5($,J,X,W,D){let Y=X.heading*Math.PI/180,V=X.span/D,Q=($-W/2)*V,B=(J-D/2)*V/Math.sin(X.pitch*Math.PI/180);return[Q*Math.cos(Y)+B*Math.sin(Y),B*Math.cos(Y)-Q*Math.sin(Y)]}function H5([$,J]){let X=J.x-$.x,W=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(X,W)),angle:Math.atan2(W,X)}}function Q7($,J,X){if(X)return"transform";let[W,D]=J.map((Q,B)=>({x:Q.x-$[B].x,y:Q.y-$[B].y})),Y=Math.hypot(W.x+D.x,W.y+D.y)/2,V=Math.hypot(W.x-D.x,W.y-D.y)/2;if(Y>=5&&Y>V*1.4&&W.x*D.x+W.y*D.y>0)return"orbit";if(V>=5)return"transform";return null}function H7($,J,X,W,D,Y,V,Q){let B={...$},_=J[0],A=X[0];if(X.length===2){if(_=H5(J),A=H5(X),W==="orbit")return B.heading-=(A.x-_.x)*0.3,B.pitch=Math.max(20,Math.min(65,$.pitch-(A.y-_.y)*0.22)),B;B.span=Math.min(Q.max,Math.max(Q.min,$.span*_.distance/A.distance));let N=A.angle-_.angle;if(!D)B.heading+=Math.atan2(Math.sin(N),Math.cos(N))*180/Math.PI}let K=Q5(_.x,_.y,$,Y,V),I=Q5(A.x,A.y,B,Y,V);return B.x+=K[0]-I[0],B.z+=K[1]-I[1],B}function V5($,{read:J,apply:X,limits:W,fixed:D,start:Y,end:V,pick:Q}){let B=new Map,_=[],A=[],K=null,I=null,N=0,U=()=>Array.from(B.values());function C(){if(cancelAnimationFrame(N),N=0,!B.size||B.size>2)return;let k=U();if(k.every((F,l)=>F.x===_[l].x&&F.y===_[l].y))return;if(k.length===2){let F=Q7(A,k,D());if(F)K=F,A=k;if(!K)return}if(k.length===1&&I)return;X(H7(J(),_,k,K,D(),$.clientWidth,$.clientHeight,W())),_=k}function L(){_=U(),A=_,K=null}function v(k){let F=$.getBoundingClientRect();return{x:k.clientX-F.left,y:k.clientY-F.top}}function P(k){if(k.pointerType!=="touch")return;k.stopImmediatePropagation(),C();let F=v(k);if(I=B.size===0?F:null,!B.size)Y();B.set(k.pointerId,F),$.setPointerCapture(k.pointerId),L()}function E(k){if(!B.has(k.pointerId))return;k.stopImmediatePropagation();let F=v(k);if(I&&Math.hypot(I.x-F.x,I.y-F.y)>4)I=null;if(B.set(k.pointerId,F),!N)N=requestAnimationFrame(C)}function w(k){if(!B.has(k.pointerId))return;if(k.stopImmediatePropagation(),k.type==="pointerup")E(k);else I=null;if(C(),B.delete(k.pointerId),L(),!B.size){if(V(),I)Q(k.clientX,k.clientY)}I=null}function S(){cancelAnimationFrame(N),N=0,I=null;let k=[...B.keys()];B.clear(),L();for(let F of k)if($.hasPointerCapture(F))$.releasePointerCapture(F);if(k.length)V()}for(let[k,F]of Object.entries({pointerdown:P,pointermove:E,pointerup:w,pointercancel:w,lostpointercapture:w}))$.addEventListener(k,F,!0);return window.addEventListener("blur",S),{cancel:S}}import*as r2 from"three";var W3=[-2700,-4200,4400,2400];import*as y2 from"three";var z1={envSun:{value:new y2.Vector3(0,1,0)},envBeam:{value:new y2.Vector3(1,1,1)},envSky:{value:new y2.Vector3(0.7,0.7,0.7)},envGround:{value:new y2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new y2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLandMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new y2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new y2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new y2.Vector4},envPhenology:{value:new y2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new y2.Vector3},envGlow:{value:new y2.Vector3},envFocus:{value:new y2.Vector3},envEye:{value:new y2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new y2.Matrix4},envNearInfo:{value:new y2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new y2.Matrix4},envTopInfo:{value:new y2.Vector4(640,200,0,0)},envHeightMask:{value:0}},N7=[0.085,0.16,0.33],W7=[0.05,0.06,0.07];function W0($,J){let X=Math.max($,-3),W=1/(Math.sin(X*Math.PI/180)+0.15*Math.pow(X+3.885,-1.253));return N7.map((D,Y)=>Math.exp(-(D+W7[Y]*(1+4*J))*W))}var N5=($,J,X)=>{return $=Math.min(1,Math.max(0,($-J)/(X-J))),$*$*(3-2*$)},B0=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function M0({alt:$,cloud:J,rain:X,snow:W,haze:D,day:Y,twilight:V,daylight:Q}){let B=(c,y)=>Math.exp(-(((Y-c)/y)**2)),_=B(205,60),A=B(15,50)+B(365,50),K=0.08+0.1*_-0.03*A+0.6*D+0.15*X,I=W0(60,K),N=W0(Math.max($,-1),K).map((c,y)=>(c/I[y])**0.6),U=W0(Math.max($,6),K).map((c,y)=>(c/I[y])**0.6),C=B0(U),L=[1.42,0.88,0.47],v=1-N5($,-1,7),P=U.map((c,y)=>c/C*(1-v)+L[y]*v),E=N5($,-1,0.6),w=Math.max(B0(N),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),S=0.92+0.06*Q,k=P.map((c)=>S*c*w*E*(1-J*0.94)),F=J*V*(0.3+0.08*Q-0.07*X+0.06*W),l=(0.72-0.14*Q*(1-J))*(1-J)+J,f=[(0.46+0.1*V+0.3*Q)*l+F,(0.55+0.09*V+0.255*Q)*l+F*0.97,(0.69+0.03*V+0.22*Q)*l+F*0.9],o=B0(f),U1=Math.min(1,K*0.9+D*0.6);f=f.map((c,y)=>c*(1-U1)+o*[1.03,1,0.96][y]*U1);let N1=f.map((c,y)=>c*[0.7,0.66,0.56][y]+k[y]*0.16*[1,0.96,0.88][y]);return{beam:k,sky:f,ground:N1}}function W5($,J,X){let W=null,D=0,Y=new y2.OrthographicCamera;Y.layers.set(2);let V=new y2.Color(16777215);return{render(Q,B,_,A){if(D!==_)W?.dispose(),W=new y2.WebGLRenderTarget(_,_,{minFilter:y2.NearestFilter,magFilter:y2.NearestFilter,generateMipmaps:!1}),D=_;let K=new y2.Box3().setFromPoints(B),I=K.getCenter(new y2.Vector3);Y.position.set(I.x,K.max.y+10,I.z),Y.up.set(0,0,-1),Y.lookAt(I.x,K.min.y,I.z),Y.updateMatrixWorld();let N=Math.max(K.max.x-K.min.x,K.max.z-K.min.z);Object.assign(Y,{left:-N/2,right:N/2,top:N/2,bottom:-N/2,near:1,far:K.max.y-K.min.y+20}),Y.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),J.envTopInfo.value.set(N,Y.far-Y.near,0,0);let{background:U,overrideMaterial:C}=Q,L=$.getRenderTarget();Q.background=V,Q.overrideMaterial=X;let v=(P)=>{$.setRenderTarget(P),$.render(Q,Y)};if(A)A(W,v);else v(W);$.setRenderTarget(L),Q.overrideMaterial=C,Q.background=U,J.envTop.value=W.texture},dispose(){W?.dispose(),J.envTop.value=null}}}var K8=`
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
const vec3 CITY_PALE=vec3(.53,.53,.522),CITY_GROUND=vec3(.484,.479,.466),CITY_PARK=vec3(.47,.52,.43);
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
`;var B7=40;function B5($,J,X){let W=new r2.Scene,D=new r2.Camera,Y=new r2.Frustum,V=new r2.Matrix4,Q=J.map(([E,w])=>new r2.Box3(new r2.Vector3(E,-12,w),new r2.Vector3(E+64,20,w+64))),B=matchMedia("(prefers-reduced-motion: reduce)"),_={...z1,frame:{value:null},crop:{value:new r2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new r2.Matrix4},upUV:{value:new r2.Vector2},ceiling:{value:1},texel:{value:new r2.Vector2(1,1)}},A=new r2.Vector4,K=new r2.ShaderMaterial({uniforms:_,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),I=new r2.Mesh(new r2.PlaneGeometry(2,2),K);I.frustumCulled=!1,W.add(I);let N,U;function C(){clearTimeout(N),cancelAnimationFrame(U)}function L(){if(document.hidden||!_.frame.value)return;if(_.seconds.value=performance.now()/1000,$.render(W,D),_.waves.value>0&&!B.matches)N=setTimeout(()=>{U=requestAnimationFrame(L)},40)}function v(E){return E.updateMatrixWorld(),Y.setFromProjectionMatrix(V.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse)),Q.some((w)=>Y.intersectsBox(w))}function P(){if(C(),!document.hidden)X()}return B.addEventListener("change",P),document.addEventListener("visibilitychange",P),{reach(E){return E.updateMatrixWorld(),A.set(0,1,0,0).applyMatrix4(E.matrixWorldInverse),2*B7*Math.abs(A.y)},eligible(E){return!B.matches&&!document.hidden&&v(E)},present(E,w,S){C(),_.frame.value=w.texture,_.crop.value.copy(w.crop),_.ceiling.value=w.ceiling??1;let k=w.texture.image;if(k?.width)_.texel.value.set(1/k.width,1/k.height);_.waves.value=S,_.toWorld.value.multiplyMatrices(E.matrixWorld,E.projectionMatrixInverse),A.set(0,1,0,0).applyMatrix4(E.matrixWorldInverse).applyMatrix4(E.projectionMatrix),_.upUV.value.set(A.x*0.5,A.y*0.5),L()},stop:C,release(){C(),_.frame.value=null}}}var k8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",M7={gate:k8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:k8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:k8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:k8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:k8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:k8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:k8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:k8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:k8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:k8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:k8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:k8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:k8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},U7=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function G7($="",J=""){for(let X of[$,J])for(let[W,D]of U7)if(D.test(X))return W;return"pin"}function M5($,J){return M7[G7($,J)]}function G5($,J,X){let[W,D,Y,V]=U5.bounds,Q=360,B=J.getAzimuthalAngle(),_=J.getPolarAngle(),A=Math.sin(B),K=Math.cos(B),I=Math.max(0.1,Math.cos(_)),N=Math.sin(_)/I,U=($.right-$.left)/($.top-$.bottom),C=U*Math.abs(K)+Math.abs(A)/I,L=U*Math.abs(A)+Math.abs(K)/I,v=Math.min((Y-W-720)/C,(V-D-720)/L),P=Math.min(($.top-$.bottom)/$.zoom,v),E=J.target,w=(c,y,u)=>Math.max(y,Math.min(u,c));E.y=w(E.y,-10,100);let S=P*C/2,k=P*L/2,F=E.y*N*A,l=E.y*N*K;E.x=w(E.x,Math.max(X[0],W+360+S+F),Math.min(X[2],Y-360-S+F)),E.z=w(E.z,Math.max(X[1],D+360+k+l),Math.min(X[3],V-360-k+l));let f=P*0.65*N+500,o=Math.max(3600,f+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(o).add(E);let U1=($.top-$.bottom)/P,N1=o+f+400;if(Math.abs($.zoom-U1)>0.0000000001||Math.abs($.far-N1)>0.001)$.zoom=U1,$.far=N1,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as _8 from"three";function D5($){let J=new _8.OrthographicCamera,X=new _8.Matrix4,W=new _8.Matrix4,D=new _8.Vector2,Y=new _8.Vector4,V={texture:null,crop:Y,drawn:!1,ceiling:1},Q=new Map,B=null,_="",A=!1,K=!1,I=!1,N=[0,0,0,0],U=[],C=new _8.Vector3;function L(P,E){let w=1/0,S=1/0,k=-1/0,F=-1/0;for(let l of U)for(let f=0;f<8;f++){C.set(f&1?l.max.x:l.min.x,f&2?l.max.y:l.min.y,f&4?l.max.z:l.min.z).applyMatrix4(W);let o=(C.x+1)/2*P,U1=(C.y+1)/2*E;w=Math.min(w,o),S=Math.min(S,U1),k=Math.max(k,o),F=Math.max(F,U1)}return w=Math.max(N[0],Math.floor(w)-2),S=Math.max(N[1],Math.floor(S)-2),k=Math.min(N[2],Math.ceil(k)+2),F=Math.min(N[3],Math.ceil(F)+2),k>w&&F>S?[w,S,k-w,F-S]:null}function v(P){X.copy(W).multiply(P.matrixWorld).multiply(P.projectionMatrixInverse);let E=X.elements;Y.set(E[0],E[5],(1+E[12]-E[0])/2,(1+E[13]-E[5])/2)}return{get damageDraw(){return Boolean(V.damageDraw)},invalidate(){A=!1,U.length=0},damage(P){if(!A)return;for(let E of P)U.push(E.clone())},get scissored(){return A&&I},fill(){if(!A||!I)return!1;return A=!1,K=!1,!0},release(){for(let P of Q.values())P.dispose();Q.clear(),B=null,_="",V.texture=null,A=!1},capture(P,E,w=1,S=4,k=0,F=!1){if(P.updateMatrixWorld(),$.getDrawingBufferSize(D),w<1)D.set(Math.max(1,Math.round(D.x*w)),Math.max(1,Math.round(D.y*w)));S=Math.min(S,$.capabilities.maxSamples);let l=w+"/"+S;if(l!==_)_=l,A=!1,B=Q.get(_)||null;V.drawn=!1;let f=0.87,o=Math.ceil(D.y*(1/f-1)/2),U1=k||F?Math.ceil(D.y*0.75):0,N1=(P.top-P.bottom)/P.zoom/D.y,c=k?Math.min(o+U1,Math.max(o,Math.ceil(k/N1))):0,y=D.x+2*Math.ceil(D.x*(1/f-1)/2),u=D.y+2*o+U1;if(!B){B=new _8.WebGLRenderTarget(y,u,{minFilter:_8.LinearFilter,magFilter:_8.LinearFilter,generateMipmaps:!1,samples:S}),Q.set(_,B);for(let[b,H1]of Q)if(Q.size>2&&H1!==B)H1.dispose(),Q.delete(b)}else if(B.width!==y||B.height!==u)B.setSize(y,u),A=!1;if(A)v(P);if(A)Y.z=Math.round(Y.z*y)/y,Y.w=Math.round(Y.w*u)/u;let W1=Y.z*y,Z1=Y.w*u,s=W1+Y.x*y,D1=Math.min(u,Z1+Y.y*u+c),a=16,L1=!A||J.quaternion.angleTo(P.quaternion)>0.000001||Math.abs(Y.x*y/D.x-1)>0.00001||Math.abs(Y.y*u/D.y-1)>0.00001;if(L1||W1<N[0]+(k&&N[0]>0?a:0)-0.001||Z1<N[1]-0.001||s>N[2]-(k&&N[2]<y?a:0)+0.001||D1>N[3]+0.001||Z1+Y.y*u>N[3]+0.001){J.copy(P),J.left*=y/D.x,J.right*=y/D.x;let b=P.top+P.bottom+U1*(P.top-P.bottom)/D.y/P.zoom,H1=(P.top-P.bottom)*(D.y+2*o+U1)/D.y/2;J.top=b/2+H1,J.bottom=b/2-H1,J.updateProjectionMatrix(),J.updateMatrixWorld(),W.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let x1=(y-D.x)/2,f1=K&&L1;I=f1;let _1=k?Math.min(u,2*o+D.y+c):u-U1;if(f1)N.splice(0,4,Math.max(0,x1-(k?a:0)),o,Math.min(y,x1+D.x+(k?a:0)),k?_1:o+D.y);else N.splice(0,4,0,0,y,_1);let J2=$.getRenderTarget();B.scissor.set(N[0],N[1],N[2]-N[0],N[3]-N[1]),B.scissorTest=f1,$.setRenderTarget(B);try{E(J)}finally{B.scissorTest=!1,B.scissor.set(0,0,y,u),$.setRenderTarget(J2)}A=!0,V.drawn=!0,U.length=0,v(P),K=!0}else if(U.length){let b=L(y,u);if(U.length=0,b){let H1=$.getRenderTarget();B.scissor.set(...b),B.scissorTest=!0,$.setRenderTarget(B),V.damageDraw=!0;try{E(J)}finally{V.damageDraw=!1,B.scissorTest=!1,B.scissor.set(0,0,y,u),$.setRenderTarget(H1)}V.drawn=!0}K=!1}else K=!1;return V.texture=B.texture,V.ceiling=N[3]/u,V}}}import*as w2 from"three";import*as C5 from"three";var I5={"art/3d/campus-first.bin.gz":{revision:"fda55b3ee654c899",scale:0.06,sha:"680fd2cfe185025e",source:"art/3d/catalog.json",triangles:29545},"art/3d/geography-first.webp":{revision:"07bd14759bd7e4b4",sha:"542c60bfadc7cb0a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"85965cd9deb3eecf",sha:"381e8d171cccb149",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"1902b1269a28cc15",sha:"c0f24019e30fd8e8",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"0e355544d0266bf1",sha:"3848968e363a1bb8",source:"art/tsinghua/terrain.dat"}};var _5=250,c3=0,O5=0,U0=0,A5=-1/0,x3=new Set;function E5(){A5=performance.now()}function P5(){let $=performance.now();for(let J of x3)if($-J.seen>2000)x3.delete(J);return x3.size>0}function L5($){if($>250)c3=3,O5=performance.now()+Math.min(30000,Math.max(2000,3*$));else c3=Math.max(0,c3-1)}function D0($){U0=Math.max(U0,performance.now()+$)}var G0=0;try{new PerformanceObserver(($)=>{for(let J of $.getEntries())if(J.duration>=500)G0=Math.max(G0,J.startTime+J.duration+Math.min(20000,4*J.duration))}).observe({type:"longtask"})}catch{}function B3(){let $=performance.now();return c3>0&&$<O5||$<U0||$<G0}function L3($,J,X){if(I7($,J,X)>=X)return x3.delete($),X;return $.seen=performance.now(),x3.add($),$.progress}function I7($,J,X){if($.last===void 0)return $.first=J,$.last=J,$.elapsed=0,$.progress=B3()?X:0;let W=J-$.last;if(W>250||$.first<=A5)return X;return $.elapsed=($.elapsed||0)+Math.min(50,Math.max(0,W)),$.last=J,$.progress=Math.max($.elapsed,Math.max(0,J-$.first)*X/Math.max(1000,X))}function G8($,J){let X=globalThis.campusEarly,W=X?.get($);if(W)return X.delete($),W;return fetch($,J)}function I0($){let J=I5[$]?.revision;return J?$+"?v="+J:$}function F3($){let J=I0($);return globalThis.campusEarly?.has(J)?J:null}function d3(){let $;return{promise:new Promise((X)=>{$=X}),open:$}}var q5=d3(),T5=d3(),R5=d3(),l3=q5.promise,w8=T5.promise,_7=R5.promise;function S5(){T5.open()}var M3=w8.then(()=>i8()),j5=d3(),C3=j5.promise.then(()=>i8());function z5(){j5.open()}function k5(){q5.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function w5(){R5.open()}var i8=()=>_7.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)})),F5=Promise.resolve();function H3($){let J=F5.then(()=>new Promise((X)=>{if(!P5()||document.hidden){setTimeout(X,0);return}E5(),requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(X,0)))})).then($);return F5=J.catch(()=>{}),J}async function O7($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let X=URL.createObjectURL($);try{let W=new Image;return W.src=X,await W.decode(),W}finally{URL.revokeObjectURL(X)}}async function H8($,{priority:J,cache:X,flipY:W=!1}={}){let D={...J&&{priority:J},...X&&{cache:X}},Y=await(J||X?fetch($,D):G8($));if(!Y.ok)throw Error($+" "+Y.status);let V=await O7(await Y.blob(),W),Q=new C5.Texture(V);return Q.flipY=W&&!(globalThis.ImageBitmap&&V instanceof ImageBitmap),Q.needsUpdate=!0,Q}import*as E8 from"three";function f3($,J,X,W){let D=X.reduce((U,C)=>U+C.position.length/3,0),Y=Object.fromEntries(Object.entries(W).map(([U,C])=>[U,new Float32Array(D*C)])),V=Object.fromEntries(Object.entries(Y).map(([U,C])=>[U,new E8.BufferAttribute(C,W[U])])),Q=()=>{let U=new E8.BufferGeometry;for(let[C,L]of Object.entries(V))U.setAttribute(C,L);return U},B=[],_=Y.position,A=new E8.Vector3,K=0;for(let U of X){let C=U.position.length/3;for(let[E,w]of Object.entries(Y))w.set(U[E],K*W[E]);let L=Q();L.setDrawRange(K,C);let v=L.boundingBox=new E8.Box3;for(let E=K;E<K+C;E++)v.expandByPoint(A.fromArray(_,E*3));L.boundingSphere=v.getBoundingSphere(new E8.Sphere);let P=new E8.Mesh(L,J);$.add(P),B.push(P),K+=C}let I=Q();I.boundingBox=B.reduce((U,C)=>U.union(C.geometry.boundingBox),new E8.Box3),I.boundingSphere=I.boundingBox.getBoundingSphere(new E8.Sphere);let N=new E8.Mesh(I,J);return N.visible=!1,$.add(N),{setWide(U){if(N.visible===U)return;N.visible=U;for(let C of B)C.visible=!U}}}var _0=null;function v5($){_0=$}function s8($,J){if(!_0){J();return}let X=!1,W=()=>{if(!X)X=!0,J()};_0($).then(W,W)}var r8=-1,o3=-0.5,g5=2.5;var x5="art/tsinghua/";async function b3($){return m2(x5+$+".json",{options:{cache:"no-cache"},fetcher:G8})}async function f5(){await w8;let[$,J,X]=await Promise.all([m2(x5+"street-mesh.bin.gz",{read:"blob"}),b3("field-lines"),b3("oneway")]),W=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(W.length%7)throw Error("Incomplete regional pavement mesh");return{packed:W,lines:J,directions:X}}function b5($,J,X,W){let D=new w2.Group,Y=new Map,V=null,Q=!1,B=()=>new w2.BufferGeometry().setAttribute("position",new w2.Float32BufferAttribute([],3)),_=2,A={value:0},K=new w2.Vector2,I=new w2.MeshBasicMaterial({color:14737102,side:w2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,transparent:!0,depthWrite:!1,blending:w2.CustomBlending,blendEquation:w2.AddEquation,blendSrc:w2.SrcAlphaFactor,blendDst:w2.OneMinusSrcAlphaFactor,blendSrcAlpha:w2.ZeroFactor,blendDstAlpha:w2.OneFactor});I.onBeforeCompile=(L)=>{L.uniforms.linePixel=A,L.vertexShader=L.vertexShader.replace("void main() {",`attribute vec3 across;uniform float linePixel;varying float vCover;
void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float hw=length(across),need=.5*${_.toFixed(2)}*linePixel;vCover=1.;
        if(hw>0. && hw<need){transformed+=across*(need/hw-1.);vCover=hw/need;}`),L.fragmentShader=L.fragmentShader.replace("void main() {",`varying float vCover;
void main() {`).replace("vec4 diffuseColor = vec4( diffuse, opacity );","vec4 diffuseColor = vec4( diffuse, opacity*vCover );")};let N=new w2.Mesh(B(),I);N.onBeforeRender=(L,v,P)=>{if(!P.isOrthographicCamera){A.value=0;return}let E=L.getRenderTarget(),w=E?E.height:L.getDrawingBufferSize(K).y;A.value=(P.top-P.bottom)/P.zoom/Math.max(1,w)};let U=new w2.Mesh(B(),new w2.MeshBasicMaterial({color:16772013,side:w2.DoubleSide}));U.visible=!1,D.add(U),$.add(D,N),Promise.all([X,i8()]).then(([L])=>H3(()=>C(L))).catch((L)=>console.error("Regional streets",L));function C({packed:L,lines:v,directions:P}){let E=new w2.ShaderMaterial({uniforms:J.thematic,side:w2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${K8}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let F=0;F<L.length;F+=7){let l=L[F+6],f=Math.floor(L[F]/24000)+","+Math.floor(L[F+1]/24000);if(!Y.has(f))Y.set(f,{pos:[],kind:[]});let o=Y.get(f);for(let U1=0;U1<3;U1++){let N1=L[F+U1*2]/100,c=L[F+U1*2+1]/100,y=l===1?0.19:l===2?0.11:l===3?0.13:0.23+(l-4)*0.035;o.pos.push(N1,J.height(N1,c)+y,c),o.kind.push(l)}}if(Y.size)V=f3(D,E,[...Y.values()].map((F)=>({position:F.pos,roadType:F.kind})),{position:3,roadType:1}),V.setWide(Q),D.traverse((F)=>{if(F.isMesh)F.renderOrder=o3});let w=[],S=[];for(let F of v)for(let l=1;l<F.length;l++){let u=function(W1,Z1){let s=f[0]+(o[0]-f[0])*W1+N1*Z1,D1=f[1]+(o[1]-f[1])*W1+c*Z1;return[s,J.height(s,D1)+0.06,D1]},f=F[l-1],o=F[l],U1=Math.hypot(o[0]-f[0],o[1]-f[1]);if(U1<0.01)continue;let N1=(o[1]-f[1])*0.09/U1,c=(f[0]-o[0])*0.09/U1,y=Math.ceil(U1/3);for(let W1=0;W1<y;W1++){let Z1=W1/y,s=(W1+1)/y;for(let D1 of[u(Z1,-1),u(s,-1),u(s,1),u(Z1,-1),u(s,1),u(Z1,1)])w.push(...D1);for(let D1 of[-1,-1,1,-1,1,1])S.push(N1*D1,0,c*D1)}}N.geometry.dispose(),N.geometry=new w2.BufferGeometry,N.geometry.setAttribute("position",new w2.Float32BufferAttribute(w,3)),N.geometry.setAttribute("across",new w2.Float32BufferAttribute(S,3));let k=[];for(let[F,l,f,o]of P)for(let[U1,N1]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let c=F+U1*f-N1*o,y=l+U1*o+N1*f;k.push(c,J.height(c,y)+0.53,y)}U.geometry.dispose(),U.geometry=new w2.BufferGeometry,U.geometry.setAttribute("position",new w2.Float32BufferAttribute(k,3)),W()}return{roads:D,sports:N,guide:U,setWide(L){Q=L,V?.setWide(L)}}}import*as O8 from"three";var y5=1.5;function A7($){let J=new DataView($),X=J.getInt32(0,!0),W=[],D=4;for(let Y=0;Y<X;Y++){let V=J.getUint16(D,!0),Q=J.getUint8(D+2),B=J.getUint8(D+3),_=J.getUint8(D+4),A=J.getUint8(D+5)/8;D+=6;let K=J.getInt32(D,!0),I=J.getInt32(D+4,!0);D+=8;let N=[[K/4,I/4]];for(let C=1;C<V;C++)K+=J.getInt16(D,!0),I+=J.getInt16(D+2,!0),D+=4,N.push([K/4,I/4]);let U=new Uint8Array($,D,V-1).slice();D+=V-1,W.push({points:N,cls:Q,lanes:B,oneway:_&1,layer:_>>1&7,over:_>>4&1,inner:_>>5&1,link:_>>6&1,half:A,marks:U})}return W}async function u5(){await w8;let $=await m2("art/environment/city-streets.bin.gz",{read:"blob"});return A7(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function h5($,J,X,W,D,Y){let V={...W.thematic,viewport:{value:new O8.Vector2(1,1)},depthScale:{value:0.0001}},Q=new O8.ShaderMaterial({uniforms:V,side:O8.DoubleSide,vertexShader:`
    uniform vec2 viewport;
    attribute vec2 miter;attribute vec4 road;attribute vec3 meta;
    varying vec3 p;varying vec2 lateral;varying vec3 info;varying float along,mark;
    void main(){
      float hw=road.x,side=road.y;
      vec3 m=vec3(miter.x,0.,miter.y);
      vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(position+m,1.);
      // Pixels per metre across the road (the miter vector is ≥ 1 m long): the ribbon is the
      // carriageway plus a margin of ${y5} px for the fragment shader's box filter.
      float ppm=max(length((b.xy/b.w-a.xy/a.w)*viewport*.5),1e-4);
      float reach=hw+${y5}/ppm;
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
    }`}),B=new O8.Mesh(new O8.BufferGeometry,Q);B.frustumCulled=!1,B.visible=!1;let _=new O8.Vector2;B.onBeforeRender=(K,I,N)=>{K.getDrawingBufferSize(_);let U=K.getRenderTarget();if(U)_.set(U.width,U.height);V.viewport.value.copy(_),V.depthScale.value=0.2/Math.max(1,N.far-N.near)},$.add(B),Promise.all([D,i8()]).then(([K])=>H3(()=>A(K))).catch((K)=>console.error("City streets",K));function A(K){let[I,N,U,C]=X,L=[],v=[],P=[],E=[],w=[];for(let k of K){let F=[],l=[];for(let s=1;s<k.points.length;s++){let[D1,a]=k.points[s-1],[L1,b]=k.points[s],H1=Math.hypot(L1-D1,b-a),x1=Math.max(D1,L1)>I-50&&Math.min(D1,L1)<U+50&&Math.max(a,b)>N-50&&Math.min(a,b)<C+50,f1=Math.max(1,Math.ceil(H1/(x1?12:400)));for(let _1=s===1?0:1;_1<=f1;_1++)if(F.push([D1+(L1-D1)*_1/f1,a+(b-a)*_1/f1]),_1>0)l.push(k.marks[s-1])}if(F.length<2)continue;let f=[0];for(let s=1;s<F.length;s++)f.push(f[s-1]+Math.hypot(F[s][0]-F[s-1][0],F[s][1]-F[s-1][1]));let o=F.map(([s,D1])=>J(s,D1)),U1=new Float32Array(F.length);for(let s=1;s<F.length;s++){let[D1,a]=F[s-1],[L1,b]=F[s],H1=f[s]-f[s-1],x1=Math.ceil(H1/3),f1=0;if(H1<60)for(let _1=1;_1<x1;_1++){let J2=_1/x1;f1=Math.max(f1,J(D1+(L1-D1)*J2,a+(b-a)*J2)-(o[s-1]+(o[s]-o[s-1])*J2))}U1[s-1]=Math.max(U1[s-1],f1),U1[s]=Math.max(U1[s],f1)}let N1=k.half,c=(s,D1)=>{let a=D1[0]-s[0],L1=D1[1]-s[1],b=Math.hypot(a,L1)||1;return[a/b,L1/b]},y=c(F[0],F[1]),u=c(F.at(-2),F.at(-1)),W1=[],Z1=F.length-1;W1.push([F[0][0]-y[0]*N1,F[0][1]-y[1]*N1,o[0]+U1[0],-y[1],y[0],-N1]);for(let s=0;s<=Z1;s++){let D1=c(F[Math.max(0,s-1)],F[s===0?1:s]),a=c(F[s===Z1?s-1:s],F[Math.min(Z1,s+1)]),L1=-(D1[1]+a[1]),b=D1[0]+a[0],H1=Math.hypot(L1,b);if(H1<0.001)L1=-D1[1],b=D1[0];else L1/=H1,b/=H1;let x1=Math.max(0.5,L1*-D1[1]+b*D1[0]);W1.push([F[s][0],F[s][1],o[s]+U1[s],L1/x1,b/x1,f[s]])}W1.push([F[Z1][0]+u[0]*N1,F[Z1][1]+u[1]*N1,o[Z1]+U1[Z1],-u[1],u[0],f[Z1]+N1]);for(let s=1;s<W1.length;s++){let D1=s===1||s===W1.length-1?0:l[s-2],a=L.length/3;for(let[L1,b,H1,x1,f1,_1]of[W1[s-1],W1[s]])for(let J2 of[-1,1])L.push(L1,H1,b),v.push(x1,f1),P.push(k.half,J2,_1,D1),E.push(k.lanes,k.oneway,k.cls+4*k.layer+32*(k.over||k.inner)+64*k.link);w.push(a,a+1,a+2,a+1,a+3,a+2)}}let S=B.geometry;S.setAttribute("position",new O8.Float32BufferAttribute(L,3)),S.setAttribute("miter",new O8.Float32BufferAttribute(v,2)),S.setAttribute("road",new O8.Float32BufferAttribute(P,4)),S.setAttribute("meta",new O8.Float32BufferAttribute(E,3)),S.setIndex(w),B.visible=!0,Y()}return{mesh:B}}import*as o1 from"three";function E7($,J,X,W,D){let Y=document.createElement("canvas");Y.width=Y.height=$*2;let V=Y.getContext("2d");if(!V)return"none";V.scale(2,2),V.lineCap="round";let Q=X==="rain"||X==="mixed"||X==="hail",B=Q?J?14800:10500:J?22500:16500,_=Math.round($*$*W/B),A=Math.ceil(Math.sqrt(_)),K=Math.ceil(_/A);for(let I=0;I<_;I++){let N=(I%A+0.09+Math.random()*0.82)*$/A,U=(Math.floor(I/A)+0.12+Math.random()*0.7)*$/K,C=0.65+Math.random()*0.35;if(V.globalAlpha=C,V.beginPath(),X==="rain"||Q&&I%3!==0){let L=(J?10:6)*C;V.moveTo(N,U),V.lineTo(N+L*0.16,U+L),V.lineWidth=J?1.1:0.9,V.strokeStyle=J?"#eaf3f986":D?"#bdd6e85c":"#cbdce672",V.stroke()}else V.arc(N,U,(X==="grains"||X==="hail"?1.1:J?1.9:1.25)*C,0,2*Math.PI),V.fillStyle=J?"#fffef0ec":"#dfecf5bb",V.fill()}return"url("+Y.toDataURL()+")"}function p5($,J){let X=$.querySelector(".sky-wash"),W=matchMedia("(prefers-reduced-motion: reduce)"),D=new Map,Y="clear",V=!1,Q=!1,B=!0;function _(){let{particles:A,rain:K,snow:I}=U3[Y],N=B&&!V&&!document.hidden&&!W.matches&&A&&$.isConnected;if(N){let U=Y+(Q?"-night":"");if(J.dataset.tile!==U){if(!D.has(U))D.set(U,[331,463].map((v,P)=>E7(v,P===1,A,(A==="rain"?0.75:0.45)+3.6*Math.max(K*K,I*I),Q)));let[C,L]=D.get(U);J.style.setProperty("--far-particles",C),J.style.setProperty("--near-particles",L),J.dataset.tile=U,J.dataset.weather=["rain","hail"].includes(A)?"rain":"snow",J.dataset.heavy=String(I>0.8)}}J.hidden=!N}return document.addEventListener("visibilitychange",_),W.addEventListener("change",_),{update(A,K,I,N){Y=A,Q=K<0.35,B=N,X.hidden=!N;let U=U3[A],C=U.cloud>0.3||U.haze>0.7||U.snow>0.15||U.rain>0.25,L=(w,S,k)=>{return w=Math.min(1,Math.max(0,(w-S)/(k-S))),w*w*(3-2*w)},v=1-L(I,4,16),P=1-L(I,-4,0.5),E=1-L(I,-9,-4);X.dataset.tone=C&&!Q?U.snow>0.15?"snow":U.haze>0.7?"fog":U.rain>0.25?"rain":"cloud":"sky";for(let[w,S]of[["--golden",v],["--blue",P],["--night",C?1:E]])X.style.setProperty(w,S.toFixed(3));_()},suspend(){V=!0,_()},resume(){V=!1,_()}}}var h2=o1.MathUtils.smoothstep,P7=[0.96,0.97,1.04],L7=[0.9,0.9,0.92],F7={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},C7=new o1.Vector3;function m5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function c5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var D3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function q7($){let J=M0($),{alt:X}=$,W=1+0.6*(1-h2(X,2,12))*(1-h2(-X,1.5,7));if(W>1){for(let I of["sky","ground"])J[I]=J[I].map((N)=>N*W);J.beam=J.beam.map((I)=>I*(1+(W-1)*0.5))}let D=h2(X,3,14);if(D<=0)return d5(J,$);let Y=M0({...$,alt:Math.max(X,55),daylight:1}),V=D3(J.beam),Q=D3(Y.beam);if(V>0.0001&&Q>0.0001)J.beam=J.beam.map((I,N)=>I+(Y.beam[N]*V/Q-I)*0.85*D);let B=(I)=>D3(I.beam)*Math.max(0,Math.sin(X*Math.PI/180))+D3(I.sky),_=Math.max(0,Math.sin(55*Math.PI/180)),A=D3(Y.beam)*_+D3(Y.sky),K=1+(Math.min(1.25,Math.max(1,Math.sqrt(A/Math.max(0.05,B(J)))))-1)*D;for(let I of["beam","sky","ground"])J[I]=J[I].map((N)=>N*K);return d5(J,$)}var q3=($,J,X)=>$.map((W,D)=>W+(J[D]-W)*X);function d5($,{alt:J,cloud:X,rain:W,snow:D,haze:Y}){let V=Math.max(0,1-X*1.6)*Math.max(0,1-W*2)*Math.max(0,1-D*2)*(1-0.5*Y),Q=h2(J,-8,-3.5)*(1-h2(J,9,22))*V;if(Q<=0)return $;let B=Math.min(1,Math.max(0,(J-0.5)/14)),_=[1,0.56+0.35*B,0.27+0.5*B**1.3],A=D3(_),K=(1+0.32*h2(J,0,8))*h2(J,-1,3)*(1-X*0.94),I=_.map((C)=>C/A*K),N=q3(q3([0.38,0.46,0.64],[0.44,0.46,0.55],h2(J,-2.5,0.5)),[0.36,0.41,0.52],h2(J,1,6)),U=N.map((C,L)=>C*[0.66,0.63,0.55][L]+I[L]*0.2*[1,0.93,0.8][L]);return{beam:q3($.beam,I,Q),sky:q3($.sky,N,Q),ground:q3($.ground,U,Q)}}function T7({alt:$,cloud:J,rain:X,snow:W,haze:D}){let Y=Math.max(0,1-J*1.6)*Math.max(0,1-X*2)*Math.max(0,1-W*2),V=h2($,-3.5,0.5)*(1-h2($,7,18))*Y*(1+0.6*D);return q3([1,0.55,0.3],[1,0.78,0.52],h2($,-2,10)).map((Q)=>Q*V*(0.1+0.06*(1-h2($,2,9))))}function o5($,J,X,W,D,Y,V,Q,B){let _=p5(Q("view"),Q("precipitation")),A=y3(),K=A.date,I=A.minutes,N="clear",U=!0,C=!0,L=!0,v=null,P,E=null,w=0,S=!0,k=0,F=null,l=!1,f="campus-weather-beijing-v2";try{let J1=JSON.parse(localStorage.getItem(f));if(J1)F=A0(J1)}catch{}let o=39.992,U1=116.304,N1="",c,y,u="",W1=-1,Z1=new o1.Color,s=new o1.Color(2898514),D1=new o1.Color(15197654),a=new o1.Color(11197178),L1=new o1.Color(14411241),b=new o1.Color(13547952),H1=new o1.Color(14861988),x1=new o1.Color(4874902),f1=new o1.Color,_1=()=>Math.min(x2().shadowSize,J.capabilities.maxTextureSize),J2=_1(),t1=new o1.WebGLRenderTarget(J2,J2,{minFilter:o1.NearestFilter,magFilter:o1.NearestFilter,generateMipmaps:!1}),y1=new o1.OrthographicCamera;y1.layers.set(2);let t=new o1.MeshDepthMaterial({depthPacking:o1.RGBADepthPacking,side:o1.DoubleSide}),c1=W5(J,z1,t);N8(()=>{L=!0,Y()});let w1=new o1.Color(16777215),V1=new o1.Vector3(760,0,-900),G1=new o1.DataTexture(new Uint8Array([255,255,255,255]),1,1);G1.needsUpdate=!0;let M2=Q("view").querySelector(".sky-wash"),Q2,I2=[],X2=[],e1=0,Z2=1,e=!1,I1="",K1,b1=new o1.Vector3;for(let J1 of[W.bounds[0],W.bounds[2]])for(let M1 of[W.bounds[1],W.bounds[3]])for(let G of[-20,150])I2.push(new o1.Vector3(J1,G,M1));z1.envShadow.value=t1.texture,z1.envMapSize.value=J2,z1.envShadowNear.value=G1;let K2=new o1.OrthographicCamera;K2.layers.set(2);let n1=()=>x2().shadowSize>=2048?Math.min(x2().shadowSize,J.capabilities.maxTextureSize):0,F2=null,D2="",l1=0,A2=!1,u2=[],M=200,O=new o1.Matrix4,j=0,h=0,n=250,$1=[],p=!1,X1=!1,H2=!1,d1=0,j1="",q1=new o1.Scene,B1=new o1.OrthographicCamera(-1,1,1,-1,0,1),H=new o1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});q1.add(new o1.Mesh(new o1.PlaneGeometry(2,2),H)),q1.children[0].frustumCulled=!1;let R=[],z=!1,g=0,i=(J1,M1)=>new o1.WebGLRenderTarget(J1,M1,{minFilter:o1.NearestFilter,magFilter:o1.NearestFilter,generateMipmaps:!1});function O1(J1,M1){let G=R.findIndex((q)=>q.width===J1&&q.height===M1);return G>=0?R.splice(G,1)[0]:i(J1,M1)}function v1(J1){R.push(J1);while(R.length>3)R.shift().dispose()}function Y1(){if(!z||J.getContext().isContextLost())return;let J1=[t1.width,n1(),x2().ambientOcclusion?1024:0].filter(Boolean),M1=J.getRenderTarget();for(let G of J1){if(R.filter((x)=>x.width===G).length+$1.filter((x)=>x.staging.width===G).length>=J1.filter((x)=>x===G).length)continue;let q=i(G,G);J.setRenderTarget(q),J.clear(),v1(q)}J.setRenderTarget(M1),J.getContext().flush()}function r(J1,M1){if(!p){for(let q=$1.length-1;q>=0;q--)if($1[q].into===J1)v1($1[q].staging),$1.splice(q,1);M1(J1);return}let G=$1.find((q)=>q.into===J1);if(!G)G={into:J1,staging:O1(J1.width,J1.height)},$1.push(G);G.elapsed=0,G.last=void 0,M1(G.staging)}function C1(){if(!$1.length)return;let J1=performance.now(),M1=J.getRenderTarget(),G=J.autoClear;J.autoClear=!1;for(let q=$1.length-1;q>=0;q--){let x=$1[q],m=Math.min(1,L3(x,J1,n)/n);if(H.uniforms.source.value=x.staging.texture,H.uniforms.level.value=m,J.setRenderTarget(x.into),J.render(q1,B1),m>=1)v1(x.staging),$1.splice(q,1)}if(J.setRenderTarget(M1),J.autoClear=G,$1.length&&!d1)d1=requestAnimationFrame(()=>{d1=0,Y()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:$1.length,near:D2,region:I1,texel:z1.envShadowTexel.value,fade:z1.envNearInfo.value.w});let T1=new o1.Vector3,g1=new o1.Vector3,m1=new o1.Vector3,A1=new o1.Vector3;N8(()=>{let J1=n1();if(F2&&F2.width!==J1)F2.dispose(),F2=null,D2="",z1.envNearInfo.value.z=0,z1.envShadowNear.value=G1,Y();let M1=_1();if(z=!1,M1===t1.width)return;t1.setSize(M1,M1),z1.envMapSize.value=M1,L=!0,Y()});let E1=null,Y2=null;function S2(){E1??=w8.then(()=>Promise.all([H8("art/environment/lamps.webp?v=2"),U2()])).then(([J1])=>{J1.format=o1.RedFormat,z1.envLampMap.value=J1,Y()},(J1)=>{E1=null,console.warn("Lamp map",J1)})}let[E2,i1,_2,B2]=W.bounds;z1.envLampBounds.value.set(E2,i1,_2-E2,B2-i1);let T2=new o1.BufferGeometry;T2.setAttribute("position",new o1.Float32BufferAttribute(W.lamps.flatMap(([J1,M1])=>[J1,D(J1,M1)+5.2,M1]),3));let $2=new o1.Points(T2,new o1.ShaderMaterial({uniforms:z1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.+projectionMatrix[1][1]*200.,2.,8.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.70,.42),vec3(1.,.88,.68),core),envDark*(.60-.545*smoothstep(300.,1500.,envSpan))*(.70*core+.26*glow));}"}));$.add($2);function U2(){return m2("art/environment/city-lamps.json").then(({lamps:J1})=>{let M1=new o1.BufferGeometry;M1.setAttribute("position",new o1.Float32BufferAttribute(J1.flatMap(([q,x])=>[q,D(q,x)+5.2,x]),3));let G=$2.material.clone();G.uniforms=z1,G.vertexShader=G.vertexShader.replace("clamp(2.+projectionMatrix[1][1]*200.,2.,8.)","clamp(2.+projectionMatrix[1][1]*110.,2.,5.)"),G.fragmentShader=G.fragmentShader.replace("gl_FragColor=vec4(","gl_FragColor=vec4(1.,1.,1.,.6)*vec4("),Y2=new o1.Points(M1,G),Y2.visible=$2.visible,$.add(Y2),Y()})}function C2(){y=O0(K,I,o,U1);let J1=K+" "+o.toFixed(3)+" "+U1.toFixed(3);if(J1!==N1)N1=J1,c=l5(K,o,U1),Q("env-transit").textContent="太阳正午 "+G3(c[2])+"　高度 "+O0(K,c[2],o,U1).apparent.toFixed(1)+"°";let M1=y.apparent,G=h2(M1,-8,5),q=1-h2(M1,1,29),x=U3[N],m=E??x.cloud,F1=x.rain,R1=x.snow,p1=x.haze;if(v){let n2=h2(performance.now()-v.start,0,6000);if(m=o1.MathUtils.lerp(v.from.x,m,n2),F1=o1.MathUtils.lerp(v.from.y,F1,n2),R1=o1.MathUtils.lerp(v.from.z,R1,n2),p1=o1.MathUtils.lerp(v.from.w,p1,n2),clearTimeout(P),n2<1&&B()&&!document.hidden)P=setTimeout(C2,450);else v=null}if(S&&Number.isFinite(F?.bearing)&&Number.isFinite(F.wind)){let n2=F.bearing*Math.PI/180;z1.envWind.value.set(-Math.sin(n2),Math.cos(n2),F.wind)}else z1.envWind.value.set(0.86,0.51,2.5);let O2=h2(M1,4,35),s1=(Date.parse(K+"T12:00Z")-Date.parse(K.slice(0,4)+"-01-01T12:00Z"))/86400000+1,W2=s1>=355||s1<=46;z1.envIce.value=Number(W2||!S&&N==="heavySnow");let j2=q7({alt:M1,cloud:m,rain:F1,snow:R1,haze:p1,day:s1,twilight:G,daylight:O2});z1.envSun.value.fromArray(y.direction),z1.envBeam.value.fromArray(j2.beam),z1.envSky.value.fromArray(j2.sky),z1.envGround.value.fromArray(j2.ground),z1.envGlow.value.fromArray(T7({alt:M1,cloud:m,rain:F1,snow:R1,haze:p1}));let P2=h2(M1,-6,-1.5)*(1-h2(M1,2,9))*(1-m*0.82)*(1-p1*0.6);if(z1.envSky.value.x+=0.045*P2,z1.envSky.value.y+=0.012*P2,z1.envDark.value=1-h2(M1,-6,-0.5),z1.envDark.value>0.01)S2();let L2=1-h2(M1,-9,-2);if(L2>0)for(let[n2,r1]of[["envSky",P7],["envGround",L7]])z1[n2].value.set(...z1[n2].value.toArray().map((f2,R8)=>f2*(1-(1-r1[R8])*L2)));_.update(N,G,M1,C),Q("view").parentElement.classList.toggle("night-ui",C&&M1<-1.5),z1.envWeather.value.set(m,F1,R1,p1);let s2=(Date.parse(K+"T12:00Z")-Date.parse(K.slice(0,4)+"-01-01T12:00Z"))/86400000+1,Z8=h2(s2,68,114)*(1-h2(s2,285,325)),c2=h2(s2,64,90)*(1-h2(s2,99,135)),A8=h2(s2,245,295)*(1-h2(s2,306,331));z1.envPhenology.value.set(Z8,c2,A8,1-Z8),X.season(Z8,s2),Z1.copy(s).lerp(a,G).lerp(b,P2*0.53).lerp(L1,m*0.8*G);let B8=Math.max(0,1-m*1.6)*Math.max(0,1-F1*2)*Math.max(0,1-R1*2)*(1-0.5*p1);if(B8>0)f1.copy(s).lerp(x1,h2(M1,-9,-4)).lerp(H1,h2(M1,-4,0.5)).lerp(a,h2(M1,8,22)).lerp(L1,m*0.8*G),Z1.lerp(f1,B8);if($.background=C?Z1:D1,z1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),$2.visible=C&&z1.envDark.value>0.04,Y2)Y2.visible=$2.visible;Q("env-date-value").textContent=K,Q("env-time-value").textContent=G3(I),Q("env-date").value=K,Q("env-time").value=G3(I),Q("env-slider").value=I,Q("env-weather").value=S?"auto":N;for(let n2 of document.querySelectorAll("#env-weather-chips button"))n2.setAttribute("aria-pressed",String(n2.dataset.value===(S?"auto":N)));Q("env-slider").style.setProperty("--progress",I/1439*100+"%"),Q("env-live").setAttribute("aria-pressed",String(U)),Q("env-sun").textContent="太阳高度 "+y.apparent.toFixed(1)+"°　方位 "+y.azimuth.toFixed(1)+"°",Q("env-events").textContent="日出 "+G3(c[0])+"　日落 "+G3(c[1]),Q("env-shadow-length").textContent=M1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(M1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let d8=C?Math.min(1,0.6+0.4*G):1;if(W1!==d8)W1=d8,$.traverse((n2)=>{if(n2.material?.isMeshBasicMaterial)n2.material.userData.dayColor??=n2.material.color.clone(),n2.material.color.copy(n2.material.userData.dayColor).multiplyScalar(d8**2)});let e8=[K,I,Math.round(U1*10),Math.round(o*10),Z8,C].join("/");L=L||e8!==u,u=e8,Y()}function i2(J1=!1){let M1=C&&y.apparent>0;if(J1){if(L||A2||X1||$1.length||M1&&X.version!==l1)Y();return}z1.envShadowOn.value=M1?1:0;let G=C&&x2().ambientOcclusion&&X2.length>0&&e1<=1280;z1.envAO.value=G&&e?Z2:0,p=!1;let q=!H2||performance.now()-j>M&&!L;if(M1&&X.version!==l1)if(l1=X.version,p=q,z1.envNearInfo.value.z>0)D2="";else A2=!0;if(X1&&!L)X1=!1,p=q,L=A2=!0;else if(L)X1=!1;if((L||A2)&&(M1||G)){let x=L;if(L=!1,A2=!1,G&&x){let m=p&&e;c1.render($,X2,1024,m?r:void 0),e=!0,z1.envAO.value=Z2}if(M1)l2(),D2=""}if(M1)v2();else z1.envNearInfo.value.z=0;if(p=!1,C1(),!z&&M1)z=!0,setTimeout(()=>(globalThis.requestIdleCallback||setTimeout)(Y1,{timeout:3000}),4000)}function W8(J1,M1){let{background:G,overrideMaterial:q}=$,x=J.getRenderTarget();$.background=w1,$.overrideMaterial=t;let m=X.group;if(m)m.visible=!1;if(J.setRenderTarget(J1),J.render($,M1),m)m.visible=!0;$.overrideMaterial=q;let F1=z1.envShadow.value,R1=z1.envShadowNear.value;z1.envShadow.value=G1,z1.envShadowNear.value=G1,X.renderShadow?.(J,$,M1),z1.envShadow.value=F1,z1.envShadowNear.value=R1,J.setRenderTarget(x),$.background=G}function v2(){let J1=n1(),M1=1/0,G=-1/0,q=1/0,x=-1/0;for(let W2 of u2)T1.copy(W2).applyMatrix4(y1.matrixWorldInverse),M1=Math.min(M1,T1.x),G=Math.max(G,T1.x),q=Math.min(q,T1.y),x=Math.max(x,T1.y);let m=u2.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(G-M1,x-q)))):1/0,F1=J1>0?m/J1/z1.envShadowTexel.value:1;if(F1>=0.75){z1.envNearInfo.value.z=0;return}z1.envNearInfo.value.w=h2(Math.log(0.75/F1),0,Math.log(1.875));let R1=m/8,p1=Math.round((M1+G)/2/R1)*R1,O2=Math.round((q+x)/2/R1)*R1,s1=m+"/"+p1+"/"+O2;if(s1!==D2||!F2){let W2=s1===j1&&F2;if(!F2)F2=new o1.WebGLRenderTarget(J1,J1,{minFilter:o1.NearestFilter,magFilter:o1.NearestFilter,generateMipmaps:!1});D2=j1=s1,K2.position.copy(y1.position),K2.quaternion.copy(y1.quaternion),K2.updateMatrixWorld(),Object.assign(K2,{left:p1-m/2,right:p1+m/2,bottom:O2-m/2,top:O2+m/2,near:y1.near,far:y1.far}),K2.updateProjectionMatrix(),z1.envNearMatrix.value.multiplyMatrices(K2.projectionMatrix,K2.matrixWorldInverse),z1.envShadowNear.value=G1,z1.envNearInfo.value.z=0;let j2=p;p=p&&Boolean(W2),r(F2,(P2)=>W8(P2,K2)),p=j2,z1.envShadowNear.value=F2.texture,z1.envNearInfo.value.x=J1}z1.envNearInfo.value.z=1}function l2(){b1.copy(z1.envSun.value),y1.position.copy(V1).addScaledVector(z1.envSun.value,6200),y1.lookAt(V1),y1.updateMatrixWorld();let J1=new o1.Box3().setFromPoints((X2.length?X2:I2).map((x)=>x.clone().applyMatrix4(y1.matrixWorldInverse))),M1=Math.max(J1.max.x-J1.min.x,J1.max.y-J1.min.y,1)*1.01/t1.width+4/t1.width,G=Math.floor((J1.min.x-2)/M1)*M1,q=Math.floor((J1.min.y-2)/M1)*M1;Object.assign(y1,{left:G,right:G+M1*t1.width,bottom:q,top:q+M1*t1.height,near:Math.max(0.1,-J1.max.z-5),far:-J1.min.z+5}),y1.updateProjectionMatrix(),z1.envShadowMatrix.value.multiplyMatrices(y1.projectionMatrix,y1.matrixWorldInverse),z1.envShadowTexel.value=(y1.right-y1.left)/t1.width,r(t1,(x)=>W8(x,y1))}function p2(){clearTimeout(P),v=null,w++,l=!1,E=null,Q("env-report").replaceChildren(),Q("weather-details").hidden=!0}function J8(){U=!1,C2(),V()}Q("env-date").onchange=(J1)=>{if(m5(J1.target.value))K=J1.target.value;J8()},Q("env-time").onchange=(J1)=>{let M1=c5(J1.target.value);if(M1!==null)I=M1;J8()},Q("env-slider").oninput=(J1)=>{I=Number(J1.target.value),J8()},Q("env-weather").onchange=(J1)=>{if(p2(),S=J1.target.value==="auto",S)k=0,u8();else N=J1.target.value;C2(),V()},Q("env-presets").onchange=(J1)=>{if(J1.target.value)K=K.slice(0,4)+"-"+F7[J1.target.value],J1.target.value="",J8()},Q("env-live").onclick=()=>{if(U=!U,U)({date:K,minutes:I}=y3());C2(),V()},Q("env-noon").onclick=()=>{I=c[2],J8()},Q("env-night").onclick=()=>{I=1260,J8()};function y8(J1=""){let M1=Q("env-report");if(!F){M1.textContent=J1;return}N=F.key,E=F.cloud,Q("weather-readings").replaceChildren(...F.measurements.flatMap(([x,m,F1])=>{let R1=document.createElement("dt"),p1=document.createElement("dd");return R1.textContent=x,p1.textContent=m+F1,[R1,p1]})),Q("weather-details").hidden=!1;let q=document.createElement("a");q.href="https://open-meteo.com/en/docs",q.target="_blank",q.rel="noreferrer",q.textContent="Open-Meteo",M1.replaceChildren(q," · 校园网格 "+F.time.replace("T"," ")+" · "+F.label+" · "+F.temperature+" °C"+(J1?" · "+J1:""))}async function u8(){if(!S||!B()||document.hidden||l||Date.now()<k)return;l=!0;let J1=++w;y8(F?"更新中":"正在读取校园网格天气…");try{let M1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),G=await fetch("https://api.open-meteo.com/v1/forecast?"+M1,{signal:AbortSignal.timeout(9000)});if(!G.ok)throw Error("weather");let{current:q}=await G.json();if(J1!==w)return;let x=A0(q);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(x.key!==N||Math.abs(x.cloud-(E??U3[N].cloud))>0.03))v={from:z1.envWeather.value.clone(),start:performance.now()};F=x;try{localStorage.setItem(f,JSON.stringify(q))}catch{}k=Date.now()+900000,y8(),C2()}catch{if(J1!==w)return;k=Date.now()+120000,y8(F?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(J1===w)l=!1}}Q("env-grid").onclick=()=>{p2(),S=!0,k=0,u8(),C2(),V()};let e2=Q("env-button"),c8=Q("env-panel");function h8(J1){i3(c8,e2,J1)}e2.onclick=()=>h8(e2.getAttribute("aria-expanded")!=="true"),e2.addEventListener("keydown",(J1)=>{if(J1.key==="Escape")h8(!1)}),Q("view").parentElement.addEventListener("pointerdown",(J1)=>{if(!c8.hidden&&!c8.contains(J1.target)&&!e2.contains(J1.target)&&!(n3()&&J1.target.closest("#orbit-canvas,#pins"))&&!J1.target.closest(".zoom,.orientation"))h8(!1)}),c8.addEventListener("keydown",(J1)=>{if(J1.key==="Escape")h8(!1),e2.focus()});let t8=()=>{if(!B()||document.hidden)return;if(u8(),!U)return;let J1=y3();if(J1.date!==K||J1.minutes!==I)({date:K,minutes:I}=J1),C2()};return setInterval(t8,1e4),document.addEventListener("visibilitychange",t8),C2(),{renderShadow:i2,suspend(){_.suspend(),clearTimeout(g),g=setTimeout(()=>{z=!1;for(let J1 of R.splice(0))J1.dispose()},1e4),clearTimeout(P),v=null},resume(){clearTimeout(g),_.resume()},invalidate(){L=!0,W1=-1,C2()},recast(){X1=!0,W1=-1,C2()},motion(J1){H2=J1},focus(J1,M1){if(!O.equals(M1.matrixWorld)||M1.zoom!==h)O.copy(M1.matrixWorld),h=M1.zoom,j=performance.now();if(M2.dataset.tone==="sky"&&y.apparent<16&&y.apparent>-9){let P2=Math.atan2(M1.position.x-J1.x,M1.position.z-J1.z),L2=Math.cos(P2)*z1.envSun.value.x-Math.sin(P2)*z1.envSun.value.z,s2=Math.round(50+L2*64);if(s2!==Q2)Q2=s2,M2.style.setProperty("--sun-side",s2+"%")}let G=(M1.right-M1.left)/M1.zoom,q=(M1.top-M1.bottom)/M1.zoom;if(z1.envSpan.value=q,u2.length=0,M1.matrixWorld.extractBasis(g1,m1,A1),A1.negate(),A1.y<-0.05)for(let P2 of[M1.left,M1.right])for(let L2 of[M1.top,M1.bottom])for(let s2 of[-4,30]){let Z8=T1.copy(M1.position).addScaledVector(g1,P2/M1.zoom).addScaledVector(m1,L2/M1.zoom);u2.push(Z8.clone().addScaledVector(A1,(J1.y+s2-Z8.y)/A1.y))}let x=1/Math.max(0.33,(M1.position.y-J1.y)/M1.position.distanceTo(J1)),m=Math.max(G,q*x)+Math.min(1100,150/Math.max(0.07,z1.envSun.value.y)),F1=[320,640,1280,2560].find((P2)=>P2>=m),R1=Math.min(1,Math.max(0,Math.log(m/400)/Math.log(3.2)));Z2=1-R1*R1*(3-2*R1);let p1=F1?Math.round(J1.x/(F1*0.75))*F1*0.75:0,O2=F1?Math.round(J1.z/(F1*0.75))*F1*0.75:0,s1=[F1,p1,O2].join("/");if(s1!==I1){if(I1=s1,L=!0,e=!1,X2.length=0,e1=F1||0,F1)for(let P2 of[-F1,F1])for(let L2 of[-F1,F1])for(let s2 of[-20,150])X2.push(new o1.Vector3(p1+P2,s2,O2+L2))}z1.envFocus.value.copy(J1),z1.envEye.value.copy(C7.subVectors(J1,M1.position).normalize());let W2=39.992-J1.z/111034.48,j2=116.304+J1.x/85403.82;if(Math.max(Math.abs(W2-o),Math.abs(j2-U1))>=0.0001)o=W2,U1=j2,C2(),clearTimeout(K1),K1=setTimeout(()=>{if(C&&y.apparent>0&&b1.angleTo(z1.envSun.value)>0.0004)L=!0,Y()},180)},physical(J1){C=J1,z1.envPhysical.value=Number(J1),L=!0,C2()},write(J1){if(!U)J1.set("date",K),J1.set("time",G3(I));if(!S)J1.set("weather",N);if(!S&&E!==null)J1.set("cloud",E)},restore(J1){let M1=S;p2();let G=Number(J1.get("cloud"));if(J1.has("cloud")&&Number.isFinite(G)&&G>=0&&G<=1)E=G;let q=c5(J1.get("time")),x=m5(J1.get("date"))?J1.get("date"):null;if(U=q===null&&!x,{date:K,minutes:I}=y3(),x)K=x;if(q!==null)I=q;if(S=!Object.hasOwn(U3,J1.get("weather")),N=S?F?.key||"clear":J1.get("weather"),S){if(E=F?.cloud??null,!M1)k=0;y8(F?"":Date.now()<k?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),u8()}C2()}}}import*as G2 from"three";function n5($,J){let X=new Int16Array(J);if(X.length!==$.cols*$.rows)throw Error("Terrain dimensions");for(let B=1;B<$.cols;B++)X[B]+=X[B-1];for(let B=1,_=$.cols;B<$.rows;B++)for(let A=0;A<$.cols;A++,_++)X[_]+=X[_-$.cols]+(A?X[_-1]-X[_-$.cols-1]:0);let[W,D]=$.bounds,Y=$.step,V=(B,_,A)=>Math.max(_,Math.min(A,B));function Q(B,_){let A=V((B-W)/Y,0,$.cols-1.00001),K=V((_-D)/Y,0,$.rows-1.00001),I=Math.floor(A),N=Math.floor(K),U=N*$.cols+I,C=A-I,L=K-N;if(C+L<=1)return(X[U]+(X[U+1]-X[U])*C+(X[U+$.cols]-X[U])*L)/100;let v=U+$.cols+1;return(X[v]+(X[v-1]-X[v])*(1-C)+(X[v-$.cols]-X[v])*(1-L))/100}return{h:X,height:Q}}import*as E0 from"three";var i5=new Map;function s3($){let J=i5.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=H8("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((X)=>{return X.anisotropy=8,X}).catch((X)=>{throw J.retryAt=Date.now()+30000,X}),i5.set($,J);return J.promise}var P0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function s5(){z1.envTier.value=x2().surfaceDetail?K3.indexOf(a2.tier):0}s5();N8(s5);function r5($=x2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var R7=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],S7=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],a5={materialInfo:{value:R7.map(($)=>new E0.Vector4(...$))},materialMean:{value:S7.map(($)=>new E0.Vector4(...$))}},t5=`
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
`;import*as V2 from"three";async function L0($="art/3d/"){let J=(t,c1)=>m2($+t,{read:c1,fetcher:G8}),X=new V2.TextureLoader,W=["geography","sinolc"].map((t)=>F3($+t+"-first.webp")||$+t+".webp"),D=(t)=>C8((c1)=>H8(t,c1?{cache:"reload"}:void 0)),Y=$==="art/tsinghua/",[V,Q,B,_,A,K,I,N]=await Promise.all([J("geography.json","json"),m2(I0($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:G8}),...W.map(D),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((t)=>D($+t)),Y?D($+"ground-extent.png"):null]),U=new V2.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(U.needsUpdate=!0,N)N.format=V2.RedFormat,N.flipY=!1,N.generateMipmaps=!1,N.minFilter=V2.LinearFilter,N.magFilter=V2.LinearFilter,N.needsUpdate=!0;let C=()=>{},L=new Set;function v(t,c1,w1=!1){if(L.has(t))return;L.add(t),X.load($+c1,(V1)=>{if(V1.flipY=!1,V1.generateMipmaps=!1,V1.minFilter=V2.NearestFilter,V1.magFilter=V2.NearestFilter,w1)V1.format=V2.RedFormat;V1.needsUpdate=!0,u[t].value=V1,C()},void 0,()=>L.delete(t))}let{h:P,height:E}=n5(V,Q),[w,S,k,F]=V.bounds,l=V.step,f=new Float32Array(P.length*3);for(let t=0;t<V.rows;t++)for(let c1=0;c1<V.cols;c1++){let w1=t*V.cols+c1;f[3*w1]=w+l*c1,f[3*w1+1]=P[w1]/100,f[3*w1+2]=S+l*t}let o=new V2.BufferAttribute(f,3),U1=new Int16Array(P.length*3);for(let t=0;t<V.rows;t++)for(let c1=0;c1<V.cols;c1++){let w1=t*V.cols+c1,V1=c1>0?w1-1:w1,G1=c1<V.cols-1?w1+1:w1,M2=t>0?w1-V.cols:w1,Q2=t<V.rows-1?w1+V.cols:w1,I2=(P[V1]-P[G1])/(100*l*(G1-V1||1)),X2=(P[M2]-P[Q2])/(100*l*((Q2-M2)/V.cols||1)),e1=Math.hypot(I2,1,X2);U1[3*w1]=Math.round(I2/e1*32767),U1[3*w1+1]=Math.round(32767/e1),U1[3*w1+2]=Math.round(X2/e1*32767)}let N1=new V2.BufferAttribute(U1,3,!0);for(let t of[_,A,K,I])t.format=V2.RedFormat;for(let t of[B,_,A,K,I])t.flipY=!1,t.generateMipmaps=!1,t.minFilter=V2.NearestFilter,t.magFilter=V2.NearestFilter,t.needsUpdate=!0;if(W.some((t)=>t.includes("-first.webp")))M3.then(()=>Promise.all(["geography","sinolc"].map((t)=>D($+t+".webp")))).then(([t,c1])=>{c1.format=V2.RedFormat;for(let w1 of[t,c1])w1.flipY=!1,w1.generateMipmaps=!1,w1.minFilter=V2.NearestFilter,w1.magFilter=V2.NearestFilter,w1.needsUpdate=!0;u.cover.value.dispose(),u.sino.value.dispose(),u.cover.value=t,u.sino.value=c1,C()},(t)=>console.warn("Full class rasters",$,t));let c=!1,y=!1,u={...z1,lawnField:{value:U},lawnReady:{value:0},sportCover:{value:I},sportGrain:{value:U},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:U},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new V2.Vector3(1,1,1))},sceneClass:{value:K},sino:{value:_},evidence:{value:A},compareWater:{value:!1},satellite:{value:U},baseline:{value:0},outlines:{value:!0},cover:{value:B},chm:{value:U},bounds:{value:new V2.Vector4(w,S,k-w,F-S)},base:{value:V.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:N||U}},W1=$==="art/tsinghua/"?{REGIONAL:1}:{},Z1=new V2.ShaderMaterial({uniforms:u,defines:W1,vertexShader:`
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
    }`}),s=new V2.Group,D1=72,a=[],L1=new Uint32Array((V.cols-1)*(V.rows-1)*6),b=0,H1=new V2.BufferAttribute(L1,1);for(let t=0;t<V.rows-1;t+=D1)for(let c1=0;c1<V.cols-1;c1+=D1){let w1=Math.min(c1+D1,V.cols-1),V1=Math.min(t+D1,V.rows-1),G1=b,M2=1/0,Q2=-1/0;for(let e1=t;e1<=V1;e1++)for(let Z2=c1;Z2<=w1;Z2++){let e=e1*V.cols+Z2;if(M2=Math.min(M2,P[e]),Q2=Math.max(Q2,P[e]),e1===V1||Z2===w1)continue;L1[b++]=e,L1[b++]=e+V.cols,L1[b++]=e+1,L1[b++]=e+V.cols,L1[b++]=e+V.cols+1,L1[b++]=e+1}let I2=new V2.BufferGeometry;I2.setAttribute("position",o),I2.setAttribute("normal",N1),I2.setIndex(H1),I2.setDrawRange(G1,b-G1),I2.boundingBox=new V2.Box3(new V2.Vector3(w+c1*l,M2/100,S+t*l),new V2.Vector3(w+w1*l,Q2/100,S+V1*l)),I2.boundingSphere=I2.boundingBox.getBoundingSphere(new V2.Sphere);let X2=new V2.Mesh(I2,Z1);a.push(X2),s.add(X2)}let x1=new V2.ShaderMaterial({uniforms:u,defines:{...W1,SOLID:1},vertexShader:Z1.vertexShader,fragmentShader:Z1.fragmentShader}),f1=[];for(let t=0;t<V.rows-1;t+=D1)for(let c1=0;c1<V.cols-1;c1+=D1)f1.push([c1,t,Math.min(c1+D1,V.cols-1),Math.min(t+D1,V.rows-1)]);w8.then(()=>j7(B.image)).then((t)=>{if(!t)return;let c1=f1.map(([V1,G1,M2,Q2])=>{let I2=Math.max(0,Math.floor(V1/(V.cols-1)*t.width)-1),X2=Math.min(t.width-1,Math.ceil(M2/(V.cols-1)*t.width)+1),e1=Math.max(0,Math.floor(G1/(V.rows-1)*t.height)-1),Z2=Math.min(t.height-1,Math.ceil(Q2/(V.rows-1)*t.height)+1);for(let e=e1>>4;e<=Z2>>4;e++)for(let I1=I2>>4;I1<=X2>>4;I1++)if(!t.full[e*t.cols+I1])return!1;return!0});if(!c1.some(Boolean))return;let w1=new V2.Mesh(new V2.BufferGeometry,x1);w1.geometry.setAttribute("position",new V2.Float32BufferAttribute(new Float32Array(9),3)),w1.geometry.setAttribute("normal",new V2.Float32BufferAttribute(new Float32Array(9),3)),w1.frustumCulled=!1,s8(w1,()=>{w1.geometry.dispose(),a.forEach((V1,G1)=>{if(c1[G1])V1.material=x1}),C()})}).catch((t)=>console.warn("Ground coverage",t));let _1=new V2.BufferGeometry;_1.setAttribute("position",o),_1.setAttribute("normal",N1),_1.setIndex(H1),_1.boundingBox=a.reduce((t,c1)=>t.union(c1.geometry.boundingBox),new V2.Box3),_1.boundingSphere=_1.boundingBox.getBoundingSphere(new V2.Sphere);let J2=new V2.Mesh(_1,Z1);J2.visible=!1,s.add(J2);let t1=new Map;function y1(t){if(t1.has(t))return t1.get(t);let c1=Math.ceil((V.cols-1)/t),w1=Math.ceil((V.rows-1)/t),V1=new Uint32Array(c1*w1*6),G1=0;for(let Q2=0;Q2<V.rows-1;Q2+=t)for(let I2=0;I2<V.cols-1;I2+=t){let X2=Math.min(I2+t,V.cols-1),e1=Math.min(Q2+t,V.rows-1),Z2=Q2*V.cols+I2,e=Q2*V.cols+X2,I1=e1*V.cols+I2,K1=e1*V.cols+X2;V1[G1++]=Z2,V1[G1++]=I1,V1[G1++]=e,V1[G1++]=I1,V1[G1++]=K1,V1[G1++]=e}let M2=new V2.BufferAttribute(V1.subarray(0,G1),1);return t1.set(t,M2),M2}return{mesh:s,height:E,info:V,thematic:u,merge(t,c1=1){let w1=c1===!0?2:c1||1,V1=w1>1?y1(w1):H1;if(_1.index!==V1)_1.setIndex(V1);if(J2.visible===t)return;J2.visible=t;for(let G1 of a)G1.visible=!t},detail(t,c1,w1){if(t<0.6&&!y)y=!0,C8(()=>H8($+"lawn-field.webp",{priority:"low"})).then((V1)=>{V1.format=V2.RedFormat,V1.generateMipmaps=!1,V1.minFilter=V2.LinearFilter,V1.magFilter=V2.LinearFilter,V1.needsUpdate=!0,u.lawnField.value=V1,u.lawnReady.value=1,C()}).catch(()=>{y=!1});if(t>=0.16||u.sportReady.value||c)return;if(!V.sportsBounds?.some(([V1,G1,M2,Q2])=>c1.x+w1>=V1&&c1.x-w1<=M2&&c1.z+w1>=G1&&c1.z-w1<=Q2))return;c=!0,s3("athletics-grain").then((V1)=>{u.sportGrain.value=V1,u.sportReady.value=1,C()}).catch(()=>{}).finally(()=>{c=!1})},onChange(t){C=t},set(t,c1){if(t==="baseline"&&c1===1)v("satellite","sentinel-rgb.webp");if(t==="canopyHeights"&&c1)v("chm","canopy.png",!0);if((t==="contours"||t==="districtView")&&c1)v("districtTex","districts.png");u[t].value=c1}}}async function j7($){let J=$?.width,X=$?.height;if(!J||!X||typeof OffscreenCanvas!=="function")return null;let W=Math.ceil(J/16),D=Math.ceil(X/16),Y=new Uint8Array(W*D).fill(1),V=128,Q=new OffscreenCanvas(J,V),B=Q.getContext("2d",{willReadFrequently:!0});if(!B)return null;for(let _=0;_<X;_+=V){let A=Math.min(V,X-_);B.clearRect(0,0,J,V),B.drawImage($,0,_,J,A,0,0,J,A);let K=B.getImageData(0,0,J,A).data;for(let I=0;I<A;I++){let N=(_+I>>4)*W,U=I*J*4;for(let C=0;C<J;C++)if(K[U+C*4+3]<1)Y[N+(C>>4)]=0}await new Promise((I)=>setTimeout(I,0))}return{width:J,height:X,cols:W,full:Y}}import*as R2 from"three";function e5($,J){let{band:X,stroke:W,crossing:D,polygon:Y,guideArrow:V}=J;for(let Q of $){let L=function(P,E,w){if(!C.has(P))C.set(P,{type:E,points:[]});C.get(P).points.push(w)},v=function(P=new Set){for(let[E,w]of C)if(!P.has(E)){if(w.points.length>=2)W(w.type,w.points);C.delete(E)}},B=Q.sections,_=Q.axis==="x",A=Q.name==="成府路",K=(P,E)=>_?[P,E]:[E,P],I=(P)=>Q.openings.some(([E,w])=>P>=E&&P<=w),N=(P,E,w)=>{let[S,k,F,l,f]=P;return K(S,E<0?k+(F-k)*w:l+(f-l)*w)};for(let P of Q.links){let E=P.kind==="footway",w=P.kind==="cycleway";J.link(P.points,E?2.2:w?3.3:P.kind==="service"?4.2:6,E?"#b9b2a2":w?"#93958d":"#777a76",E?2:1)}let U=(P,E)=>Q.shoulderOpenings[P].some(([w,S])=>E>=w&&E<=S),C=new Map;for(let P=0;P<B.length;P++){let f=function(o,U1,N1){l.add(o),L(o,U1,N1)},[E,w,S,k,F]=B[P];if(P){let[o,U1,N1,c,y]=B[P-1],u=(E+o)/2,W1=(Z1,s,D1,a,L1,b,H1)=>X(K(o,Z1),K(o,s),K(E,D1),K(E,a),L1,b,H1);W1(U1,y,F,w,"#757775",0.09,1);{if(!I(u)&&(c-N1>0.45||k-S>0.45)){if(W1(N1,c,k,S,A?"#b5b2a5":"#7b9055",0.115,A?2:5),!A&&c-N1>1.2&&k-S>1.2)W1(N1,N1+0.2,S+0.2,S,"#b7b2a3",0.125,0),W1(c-0.2,c,k,k-0.2,"#b7b2a3",0.125,0)}if(!_&&!U(1,u)){let Z1=(s)=>s<135?1.15+0.8*Math.max(0,(s+460)/595):2.1;W1(y,y+Z1(o),F+Z1(E),F,"#b8ad9c",0.074,2)}else if(A)for(let Z1 of[-1,1]){if(U(Z1<0?0:1,u))continue;let s=Z1<0?U1:y,D1=Z1<0?w:F;W1(s,s+Z1*1.5,D1+Z1*1.5,D1,"#a4a58a",0.092,1),W1(s+Z1*1.5,s+Z1*4.7,D1+Z1*4.7,D1+Z1*1.5,"#999a93",0.087,1)}}}if(I(E)){v();continue}let l=new Set;if(k-S<0.45)f("center","opposing",K(E,(k+S)/2));for(let o of[-1,1]){let U1=o<0?w:F;if(!U(o<0?0:1,E))f("edge"+o,"edge",K(E,U1-o*0.28));if(Q.dividedRuns.some(([c,y,u])=>c===o&&E>=y&&E<=u)){let c=Q.dividedLanes;for(let y=1;y<c;y++)f(o+"lane"+y,"lane",N(B[P],o,y/c))}else if(_)f("cycle"+o,"edge",K(E,U1-o*2.65));if(P%22===12){let c=(_?1:-1)*o;V(N(B[P],o,0.5),_?[c,0]:[0,c])}}v(l)}v();for(let P of Q.crossingStations){let E=B.findIndex((f)=>f[0]>=P);if(E<=0)continue;let w=B[E-1],S=B[E],k=(P-w[0])/(S[0]-w[0]),F=(f)=>w[f]+k*(S[f]-w[f]),l=F(3)-F(2)>1?[[F(1),F(2)],[F(3),F(4)]]:[[F(1),F(4)]];for(let[f,o]of l)D([K(P,f+0.25),K(P,o-0.25)],4);for(let f of[-1,1]){let o=(_?1:-1)*f,U1=P-o*4.1,N1=f<0?F(1):F(3),c=f<0?F(2):F(4);W("stop",[K(U1,N1+0.25),K(U1,c-0.25)])}}if(!_){let P=B.find((F)=>F[0]>=144),E=B.find((F)=>F[0]>=168),w=(P[2]+P[3])/2,S=(E[2]+E[3])/2,k=(F)=>K(P[0]+(E[0]-P[0])*F,w+(S-w)*F);for(let F=1;F<11;F++){let l=F/11,[f,o]=k(l),U1=l*1.75;Y([[f-U1,o+0.85],[f+U1,o-0.85],[f+U1,o-0.55],[f-U1,o+1.15]],"#e2decd",0.158)}}}}function $6($,J){let{stroke:X,polygon:W,profile:D,atDistance:Y,flat:V,quad:Q,beam:B}=J;for(let _ of $.edges)X("seam",_);for(let _ of $.observedEdges)X("curbJoint",_);for(let _ of $.parking)W(_.ring,"#96948b",0.074);for(let _ of $.bikes)W(_.ring,"#b2aa9b",0.074);for(let _ of $.parking)for(let A of _.rows)X("parking",A);for(let _ of $.bikes)for(let[A,K]of _.rows){let I=V(...A,0.73),N=V(...K,0.73);B(V(...A,0.07),I,0.052,"#827e72"),B(I,N,0.052,"#a29e92"),B(N,V(...K,0.07),0.052,"#827e72")}for(let _ of $.stairs){let A=D(_.points,1.25),K=A.at(-1).d,I=_.count||Math.max(2,Math.round(K/0.43)),N=(L,v)=>[-1,1].map((P)=>V(L.x+P*L.nx*_.width/2,L.z+P*L.nz*_.width/2,v)),U=N(A[0],0.085),C;for(let L=1;L<=I;L++){let v=N(Y(A,L*K/I),0.085),P=Math.max(...[...U,...v].map((w)=>w[1])),E=([w,,S],k)=>[w,k,S];if(Q(E(U[0],P),E(U[1],P),E(v[1],P),E(v[0],P),L%2?"#b1aa97":"#b9b19e"),C!==void 0)Q(E(U[0],C),E(U[1],C),E(U[1],P),E(U[0],P),"#948d7c");C=P,U=v}}for(let _ of $.fixtures){let[A,K]=_.p;if(_.type==="bollard"){B(V(A,K,0.04),V(A,K,0.85),0.18,"#787971");continue}let[I,N]=_.dir,U=(C,L,v)=>V(A+C*I-L*N,K+C*N+L*I,v);if(B(U(-3.4,0,0),U(-3.4,0,2.9),0.12,"#6f777a"),Q(U(-3.4,-0.05,1.7),U(-3.4,0.55,1.7),U(-3.4,0.55,2.85),U(-3.4,-0.05,2.85),"#c9cfd2"),B(U(-3.4,0.25,2.86),U(-3.4,0.25,2.98),0.62,"#3f6f9a"),_.shelter){for(let E of[-2.8,0,2.8])B(U(E,0.95,0),U(E,0.95,2.55),0.1,"#737a7d"),B(U(E,-0.19999999999999998,0),U(E,-0.19999999999999998,2.55),0.08,"#737a7d");let P=(E,w,S)=>U(E,w,S);Q(P(-3.1,-0.6,2.75),P(3.1,-0.6,2.75),P(3.1,1.2,2.75),P(-3.1,1.2,2.75),"#c8cbca"),Q(P(-3.1,-0.6,2.55),P(3.1,-0.6,2.55),P(3.1,1.2,2.55),P(-3.1,1.2,2.55),"#8e9394");for(let[E,w,S,k]of[[-3.1,-0.6,3.1,-0.6],[-3.1,1.2,3.1,1.2],[-3.1,-0.6,-3.1,1.2],[3.1,-0.6,3.1,1.2]])Q(P(E,w,2.55),P(S,k,2.55),P(S,k,2.75),P(E,w,2.75),"#aeb2b2");Q(U(-2.8,0.95,0.25),U(2.8,0.95,0.25),U(2.8,0.95,2.2),U(-2.8,0.95,2.2),"#93a3a6");for(let E of[0.83,1.0699999999999998])Q(U(2.15,E,0.1),U(2.8,E,0.1),U(2.8,E,2.1),U(2.15,E,2.1),"#d9dcd4");Q(U(2.15,0.83,2.1),U(2.8,0.83,2.1),U(2.8,1.0699999999999998,2.1),U(2.15,1.0699999999999998,2.1),"#9ea3a3")}if(_.bench||_.shelter)B(U(-1.6,0.55,0.46),U(1.6,0.55,0.46),0.38,"#8a8f90")}}var r3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function F0($,J){if($.length<2)return $;let[X,W]=J||(([I,N])=>[N[1]-I[1],I[0]-N[0]])([$[0],$.at(-1)]),D=Math.hypot(X,W),Y=X/D,V=W/D,Q=-V,B=Y,_=0;for(let[I,N]of $)_+=I*Y+N*V;_/=$.length;let A=$.map(([I,N])=>I*Q+N*B),K=[Math.min(...A),Math.max(...A)];if($[0][0]*Q+$[0][1]*B>$.at(-1)[0]*Q+$.at(-1)[1]*B)K.reverse();return K.map((I)=>[_*Y+I*Q,_*V+I*B])}function J6($,J,X=r3.crosswalk.depth,W){let{bar:D,gap:Y}=r3.crosswalk,V=$.at(-1).d,Q=Math.floor((V+Y)/(D+Y)),B=(V-(Q-1)*(D+Y))/2,_=[];for(let A=0;A<Q;A++){let K=J($,B+A*(D+Y)),[I,N]=W||[K.nx,K.nz],U=X/(2*Math.hypot(I,N));_.push([[-1,1].map((C)=>[K.x+C*I*U,K.z+C*N*U]),D])}return _}var z7={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function C0({center:$,direction:J,length:X,movement:W}){let D=Math.hypot(...J),Y=J[0]/D,V=J[1]/D;return z7[W].map(([Q,B])=>[$[0]+X*(B*Y+Q*V),$[1]+X*(B*V-Q*Y)])}var V3="#eee9d9",Z6="#c7c6b6",q0=new Map;function D8($){if(!q0.has($))q0.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return q0.get($)}var K6="#6b6d6a",k7="#999791";async function X6(){let $=F3("art/environment/city-first.webp"),[J,X,W,D]=await Promise.all([m2("art/3d/surfaces.json",{fetcher:G8}),m2("data/zhongguancun-avenue.json",{fetcher:G8}),C8((Q)=>H8($||"art/environment/city-preview.webp?v=16200",Q?{cache:"reload"}:void 0)),C8((Q)=>H8("art/environment/city-land.webp?v=3",Q?{cache:"reload"}:void 0))]);W.anisotropy=4,z1.envCityMap.value=W,W.userData.standIn=Boolean($),z1.envLandMap.value=D;let Y=(Q)=>m2(Q,{read:"blob"}).then((B)=>new Response(B.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),V=w8.then(()=>Promise.all([Y("art/3d/paving.bin.gz"),Y("art/3d/bridge-decks.bin.gz"),m2("art/3d/footbridges.json")])).then(([Q,B,_])=>({packed:Q,deckBuffer:B,footbridges:_}));return{data:J,avenue:X,context:W,heavy:V}}function Y6($,J,X,W,{data:D,avenue:Y,context:V,heavy:Q},B){let _=V,{height:A}=J,K=new R2.Group,I=new R2.Group,N=new R2.Group,U=new Map;$.add(K,I),N.visible=!1,K.add(N);let[C,L,v,P]=Z3,E=new R2.PlaneGeometry(v-C,P-L,180,150);E.rotateX(-Math.PI/2),E.translate((v+C)/2,0,(L+P)/2);let w=E.attributes.position;for(let u=0;u<w.count;u++)w.setY(u,W(w.getX(u),w.getZ(u))-0.7);let S=new R2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${K8}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),k=new R2.Mesh(E,S);k.renderOrder=g5,$.add(k);let F=!1,l=0;if(_.userData.standIn)M3.then(()=>C8(()=>H8("art/environment/city-preview.webp?v=16200"))).then((u)=>{if(u.anisotropy=4,z1.envCityMap.value===_)z1.envCityMap.value=u,X();_.dispose(),_=u},(u)=>console.warn("City map",u));function f(u){let W1=x2().textureSize>=1024?6:3;if(F||u>W1||Date.now()<l)return;F=!0,C3.then(()=>H8("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((Z1)=>{Z1.anisotropy=4,z1.envCityMap.value=Z1,_.dispose(),X()},()=>{F=!1,l=Date.now()+30000})}let o=[],U1=!1,c={data:D,roads:K,sports:I,outer:k,guide:N,detail:f,setWide:(u)=>{U1=u;for(let W1 of o)W1.setWide(u)}};Promise.all([Q,i8()]).then(([u])=>H3(()=>y(u))).catch((u)=>console.error("Campus surfaces",u));function y({packed:u,deckBuffer:W1,footbridges:Z1}){function s(H,R,z,g,i,O1=0,v1=null){let Y1=H.id+":"+Math.floor(R[0]/175)+","+Math.floor(R[2]/175),r=U.get(Y1);if(!r)r={group:H,p:[],c:[],k:[],a:[]},U.set(Y1,r);if(r.p.push(...R,...z,...g),r.c.push(...i,...i,...i),r.k.push(O1,O1,O1),H===I)r.a.push(...v1?v1.flat():[0,0,0,0,0,0,0,0,0])}function D1(H,R,z){return[H,A(H,R)+z,R]}function a(H,R,z,g,i,O1,v1=0,Y1=null){s(H,R,z,g,O1,v1,Y1&&[Y1[0],Y1[1],Y1[2]]),s(H,R,g,i,O1,v1,Y1&&[Y1[0],Y1[2],Y1[3]])}let L1={groundExtent:B?.groundExtent??{value:null},extentBounds:B?.bounds??{value:new R2.Vector4(0,0,1,1)}},b=2,H1={value:0},x1=new R2.Vector2,f1=(H)=>new R2.ShaderMaterial({side:R2.DoubleSide,uniforms:{...J.thematic,...L1,...H?{linePixel:H1}:{}},defines:{...B?.groundExtent?{GROUND_EXTENT:1}:{},...H?{LINES:1}:{}},...H?{transparent:!0,depthWrite:!1,blending:R2.CustomBlending,blendEquation:R2.AddEquation,blendSrc:R2.SrcAlphaFactor,blendDst:R2.OneMinusSrcAlphaFactor,blendSrcAlpha:R2.ZeroFactor,blendDstAlpha:R2.OneFactor}:{},vertexShader:`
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
    }`}),_1=f1(!1),J2=f1(!0);function t1(H,R,z){if(!z.isOrthographicCamera){H1.value=0;return}let g=H.getRenderTarget(),i=g?g.height:H.getDrawingBufferSize(x1).y;H1.value=(z.top-z.bottom)/z.zoom/Math.max(1,i)}function y1(H,R=2.4){let z=[],g=0;for(let i=1;i<H.length;i++){let[O1,v1]=H[i-1],[Y1,r]=H[i],C1=Y1-O1,T1=r-v1,g1=Math.hypot(C1,T1);if(g1<0.003)continue;let m1=Math.ceil(g1/R);for(let A1=0;A1<m1;A1++)z.push([O1+C1*A1/m1,v1+T1*A1/m1,g+g1*A1/m1]);g+=g1}if(g)z.push([...H.at(-1),g]);return z.map(([i,O1,v1],Y1)=>{let r=z[Math.max(0,Y1-1)],C1=z[Math.min(z.length-1,Y1+1)],T1=C1[0]-r[0],g1=C1[1]-r[1],m1=Math.hypot(T1,g1)||1;return{x:i,z:O1,d:v1,nx:-g1/m1,nz:T1/m1}})}function t(H,R,z){let g=H.x+R*H.nx,i=H.z+R*H.nz;return[g,z===null?A(g,i):z,i]}function c1(H,R,z){let g={};for(let i of["x","z","nx","nz","d"])g[i]=H[i]+(R[i]-H[i])*z;return g}function w1(H,R,z,g,i,O1,v1=0,Y1=null){let r=D8(i);for(let C1=1;C1<R.length;C1++){let T1=R[C1-1],g1=R[C1];if(g1.d<=T1.d)continue;for(let m1=T1.d;m1<g1.d-0.00001;){let A1=Y1?Y1[0]+Y1[1]:1,E1=m1-Math.floor((m1+0.0000001)/A1)*A1,Y2=!Y1||E1<Y1[0]-0.0000001,S2=Y1?Math.min(g1.d,m1-E1+(Y2?Y1[0]:A1)):g1.d;if(Y2){let E2=c1(T1,g1,(m1-T1.d)/(g1.d-T1.d)),i1=c1(T1,g1,(S2-T1.d)/(g1.d-T1.d)),_2=[[E2,-1],[E2,1],[i1,1],[i1,-1]],B2=_2.map(([T2,$2])=>{let U2=t(T2,z+$2*g/2,null);return U2[1]+=O1,U2});a(H,...B2,r,v1,H===I?_2.map(([T2,$2])=>[T2.nx*$2*g/2,0,T2.nz*$2*g/2]):null)}m1=S2}}}function V1(H,R,z,g,i){let O1=new R2.Vector3(...R),v1=new R2.Vector3(...z),Y1=v1.clone().sub(O1).normalize(),r=new R2.Vector3().crossVectors(Y1,Math.abs(Y1.y)>0.9?new R2.Vector3(1,0,0):new R2.Vector3(0,1,0)).normalize().multiplyScalar(g/2),C1=new R2.Vector3().crossVectors(Y1,r).normalize().multiplyScalar(g/2),T1=(E1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([Y2,S2])=>E1.clone().addScaledVector(r,Y2).addScaledVector(C1,S2).toArray()),g1=T1(O1),m1=T1(v1),A1=D8(i);for(let E1=0;E1<4;E1++)a(H,g1[E1],g1[(E1+1)%4],m1[(E1+1)%4],m1[E1],A1);a(H,...m1,A1)}let G1=new DataView(u);for(let H=0;H<G1.byteLength;H+=14){let R=G1.getUint16(H+12,!0),z=[0,4,8].map((g)=>D1(G1.getInt16(H+g,!0)/16,G1.getInt16(H+g+2,!0)/16,0.032));s(K,...z,D8(R===1?K6:R===4?"#a09b90":k7),R)}let M2=new DataView(W1);for(let H=0;H<M2.byteLength;H+=40){if(M2.getUint8(H+39))continue;let R=[0,12,24].map((z)=>[0,4,8].map((g)=>M2.getFloat32(H+z+g,!0)));s(K,...R,[36,37,38].map((z)=>M2.getUint8(H+z)/255))}function Q2(H,R){let z=1;while(z<H.length-1&&H[z].d<R)z++;let g=H[z-1],i=H[z];return c1(g,i,R2.MathUtils.clamp((R-g.d)/(i.d-g.d),0,1))}function I2(H,R,z=0){let g=r3[H];w1(K,R,z,g.width,g.color||V3,g.lift??0.158,0,g.pattern)}function X2(H,R,z){for(let[g,i]of J6(y1(F0(H,z),1),Q2,R,z))w1(K,y1(g,1),0,i,"#dedbcc",0.162)}function e1(H,R,z){let g=R2.ShapeUtils.triangulateShape(H.map(([i,O1])=>new R2.Vector2(i,O1)),[]);for(let i of g)s(K,...i.map((O1)=>D1(...H[O1],z)),D8(R))}let Z2=Y.sections,e=(H)=>Y.openings.some(([R,z])=>H>=R&&H<=z);function I1(H,R,z){return D1(H,R,z)}function K1(H,R){if(R<Z2[0][0]||R>Z2.at(-1)[0])return!1;let z=Math.min(Z2.length-1,Math.round((R-Z2[0][0])/2));return H>=Z2[z][1]-0.45&&H<=Z2[z][3]+0.45}function b1(H,R){let z=H.findIndex((v1)=>v1[0]>=R);if(z<=0)return z===0?H[0]:H.at(-1);let g=H[z-1],i=H[z],O1=(R-g[0])/(i[0]-g[0]);return g.map((v1,Y1)=>v1+(i[Y1]-v1)*O1)}let K2=Y.junction.verges;for(let H=1;H<Z2.length;H++){let[R,z,,g]=Z2[H-1],[i,O1,,v1]=Z2[H];if(R<K2[0][0]||i>K2.at(-1)[0]||e((R+i)/2))continue;let[,Y1,r]=b1(K2,R),[,C1,T1]=b1(K2,i);for(let[g1,m1,A1,E1]of[[Y1,z,O1,C1],[g,r,T1,v1]])a(K,D1(g1,R,0.052),D1(m1,R,0.052),D1(A1,i,0.052),D1(E1,i,0.052),D8("#9a958b"),2)}for(let H of Y.sides){let R=y1(H.points,1.7),z=H.kind==="footway",g=H.kind==="cycleway";w1(K,R,0,z?2.45:g?3.1:4.4,z?"#9c968c":g?"#878883":K6,0.067,z?2:1)}for(let H=1;H<Z2.length;H++){let[R,z,g,i]=Z2[H-1],[O1,v1,Y1,r]=Z2[H],C1=(T1,g1,m1,A1,E1,Y2,S2)=>{let E2=Math.max(1,Math.ceil(Math.max(Math.abs(g1-T1),Math.abs(m1-A1))/2));for(let i1=0;i1<E2;i1++){let _2=i1/E2,B2=(i1+1)/E2;a(K,I1(T1+(g1-T1)*_2,R,E1),I1(T1+(g1-T1)*B2,R,E1),I1(A1+(m1-A1)*B2,O1,E1),I1(A1+(m1-A1)*_2,O1,E1),D8(Y2),S2)}};if(C1(z,g,Y1,v1,0.09,"#767875",1),C1(g,i,r,Y1,0.09,"#777975",1),!e((R+O1)/2))C1(g-0.22,g+0.22,Y1+0.22,Y1-0.22,0.16,"#c2baa1",0),C1(z-0.16,z+0.1,v1+0.1,v1-0.16,0.12,"#a8a596",0),C1(i-0.1,i+0.16,r+0.16,r-0.1,0.12,"#a8a596",0);if(H%28===0&&!e(R))for(let[T1,g1]of[[(z+g)/2,1],[(g+i)/2,-1]]){let m1=(E1,Y2)=>D1(T1+Y2,R+g1*E1,0.18),A1=D8("#afd6d9");a(N,m1(-1.9,-0.18),m1(-1.9,0.18),m1(0.3,0.18),m1(0.3,-0.18),A1),s(N,m1(0.3,-0.72),m1(0.3,0.72),m1(2,0),A1)}}function n1(H){let R=Y.openings.find(([i,O1])=>H>=i&&H<=O1),[z,g]=R?[R[0]-20,R[1]+20]:[H-12,H+12];return[b1(Z2,g)[2]-b1(Z2,z)[2],g-z]}for(let H of Y.markings)if(H.type==="crosswalk"){let R=H.points.reduce((z,g)=>z+g[1],0)/H.points.length;X2(H.points,H.depth,n1(R))}else if(H.type==="arrow")e1(C0(H),V3,0.16);else I2(H.type,y1(H.points,1.4));let F2={profile:y1,atDistance:Q2,flat:D1,crossing:X2,polygon:e1,link:(H,R,z,g)=>w1(K,y1(H,1.8),0,R,z,0.068,g),stroke:(H,R)=>I2(H,y1(R,1.4)),beam:(H,R,z,g)=>V1(K,H,R,z,g),quad:(H,R,z,g,i)=>a(K,H,R,z,g,D8(i)),band:(H,R,z,g,i,O1,v1)=>{let Y1=Math.max(1,Math.ceil(Math.max(Math.hypot(R[0]-H[0],R[1]-H[1]),Math.hypot(z[0]-g[0],z[1]-g[1]))/2)),r=(C1,T1,g1)=>D1(C1[0]+(T1[0]-C1[0])*g1/Y1,C1[1]+(T1[1]-C1[1])*g1/Y1,O1);for(let C1=0;C1<Y1;C1++)a(K,r(H,R,C1),r(H,R,C1+1),r(g,z,C1+1),r(g,z,C1),D8(i),v1)},guideArrow:(H,R)=>{let z=C0({center:H,direction:R,length:3.6,movement:"through"}),g=R2.ShapeUtils.triangulateShape(z.map(([i,O1])=>new R2.Vector2(i,O1)),[]);for(let i of g)s(N,...i.map((O1)=>D1(...z[O1],0.18)),D8("#afd6d9"))}};e5(D.citySections,F2),$6(D.campusStreets,F2);function D2(H,R){return D.citySections.some((z)=>{let[g,i]=z.axis==="x"?[H,R]:[R,H];if(g<z.sections[0][0]||g>z.sections.at(-1)[0])return!1;let[,O1,,,v1]=b1(z.sections,g);return i>=O1-1&&i<=v1+1&&z.crossingStations.some((Y1)=>Math.abs(Y1-g)<9)})}function l1(H,R){return D.citySections.some((z)=>{let[g,i]=z.axis==="x"?[H,R]:[R,H];if(g<z.sections[0][0]||g>z.sections.at(-1)[0])return!1;let[,O1,,,v1]=b1(z.sections,g);return i>=O1-6&&i<=v1+6})}let A2=Y.markings.filter((H)=>H.type==="crosswalk").map((H)=>{let R=H.points.reduce((z,g)=>z+g[1],0)/H.points.length;return F0(H.points,n1(R))}),u2=(H,R)=>A2.some(([z,g])=>{let i=g[0]-z[0],O1=g[1]-z[1],v1=Math.max(0,Math.min(1,((H-z[0])*i+(R-z[1])*O1)/(i*i+O1*O1)));return Math.hypot(z[0]+i*v1-H,z[1]+O1*v1-R)<5});for(let{p:H,axis:R,width:z,marked:g}of D.crossings){let[i,O1]=H,[v1,Y1]=R,r=-Y1,C1=v1;if(K1(i,O1)||u2(i,O1)||D2(i,O1)||g==="location only"&&l1(i,O1))continue;X2([[i-r*z/2,O1-C1*z/2],[i+r*z/2,O1+C1*z/2]],3.3)}for(let H of D.imagePaint.filter((R)=>!K1(...R.points[0])))w1(K,y1(H.points),0,H.width,H.color,0.121);for(let[,H]of D.curbs){let R=y1(H,1);for(let z=1;z<R.length;z++){let g=R[z-1],i=R[z];V1(K,[g.x,A(g.x,g.z)+0.12,g.z],[i.x,A(i.x,i.z)+0.12,i.z],0.145,"#bab6a6")}}let M=[];for(let{p:H,axis:R,width:z}of D.signals){if(M.some((C1)=>Math.hypot(C1[0]-H[0],C1[1]-H[1])<9))continue;M.push(H);let[g,i]=R,O1=H[1]+g*(z/2+0.8),v1=H[0]-i*(z/2+0.8);if(K1(...H)){let[,C1,,T1]=b1(Z2,O1);v1=i>0?C1-0.7:T1+0.7}let Y1=A(v1,O1);V1(K,[v1,Y1,O1],[v1,Y1+4.5,O1],0.14,Z6);let r=[v1+i*2.8,Y1+4.35,O1-g*2.8];V1(K,[v1,Y1+4.35,O1],r,0.13,Z6),V1(K,[r[0],r[1]-0.72,r[2]],r,0.3,"#404845");for(let C1=0;C1<3;C1++){let T1=[r[0]-g*0.17,r[1]-0.13-0.23*C1,r[2]-i*0.17];V1(K,T1,[T1[0]-g*0.05,T1[1],T1[2]-i*0.05],0.13,["#ad7465","#a79764","#688b75"][C1])}}let O=W,j={walk:D8("#8f928e"),fascia:D8("#bec1c0"),soffit:D8("#959a9a"),panel:D8("#c9cbc8"),inner:D8("#b3b5b2"),rail:"#7d878b",pier:"#c2bfb7",tread:D8("#aaa79e"),riser:D8("#8e8b83")},h=0.9,n=1.15,$1=(H,R,z)=>[H[0]+R[0]*z,H[1]+R[1]*z],p=(H,R)=>{let z=R[0]-H[0],g=R[1]-H[1],i=Math.hypot(z,g)||1;return[z/i,g/i]},X1=(H,R)=>[H[0],R,H[1]];function H2(H,R,z,g,i){let O1=[i[0]*0.08,i[1]*0.08],Y1=[H[0]-O1[0],H[1]-O1[1]],r=[R[0]-O1[0],R[1]-O1[1]],C1=[H[0]+O1[0],H[1]+O1[1]],T1=[R[0]+O1[0],R[1]+O1[1]];a(K,X1(C1,z-h*0.5),X1(T1,g-h*0.5),X1(T1,g+0.3),X1(C1,z+0.3),j.panel),a(K,X1(Y1,z),X1(r,g),X1(r,g+0.3),X1(Y1,z+0.3),j.inner),a(K,X1(C1,z+0.3),X1(T1,g+0.3),X1(r,g+0.3),X1(Y1,z+0.3),j.panel);let g1=Math.hypot(R[0]-H[0],R[1]-H[1]),m1=Math.max(1,Math.round(g1/1.5));for(let A1=0;A1<=m1;A1++){let E1=A1/m1,Y2=z+(g-z)*E1,S2=H[0]+(R[0]-H[0])*E1,E2=H[1]+(R[1]-H[1])*E1;V1(K,[S2,Y2+0.3,E2],[S2,Y2+n,E2],0.06,j.rail)}for(let A1 of[0.7,n])V1(K,[H[0],z+A1,H[1]],[R[0],g+A1,R[1]],A1===n?0.07:0.045,j.rail)}function d1(H,R,z,g,i,O1=[!0,!0],v1=h){let Y1=p(H,R),r=[-Y1[1],Y1[0]],C1=i/2,T1=[H[0]+r[0]*C1,H[1]+r[1]*C1],g1=[H[0]-r[0]*C1,H[1]-r[1]*C1],m1=[R[0]+r[0]*C1,R[1]+r[1]*C1],A1=[R[0]-r[0]*C1,R[1]-r[1]*C1];a(K,X1(T1,z),X1(m1,g),X1(A1,g),X1(g1,z),j.walk),a(K,X1(T1,z-v1),X1(m1,g-v1),X1(A1,g-v1),X1(g1,z-v1),j.soffit);for(let[E1,Y2]of[[T1,m1],[g1,A1]])a(K,X1(E1,z),X1(Y2,g),X1(Y2,g-v1),X1(E1,z-v1),j.fascia);if(O1[0])H2(T1,m1,z,g,r);if(O1[1])H2(g1,A1,z,g,[-r[0],-r[1]])}function j1(H,R,z,g,i=h){let O1=[-R[1],R[0]],v1=g/2,Y1=[H[0]+O1[0]*v1,H[1]+O1[1]*v1],r=[H[0]-O1[0]*v1,H[1]-O1[1]*v1];return a(K,X1(Y1,z),X1(r,z),X1(r,z-i),X1(Y1,z-i),j.fascia),[Y1,r]}function q1(H,R,z=0.7){let g=O(H[0],H[1]);if(R-g<0.3)return;V1(K,[H[0],g,H[1]],[H[0],R,H[1]],z,j.pier)}for(let H of Z1?.bridges||[]){let R=H.width,z=-1/0;for(let Y1 of H.decks)for(let r=1;r<Y1.length;r++)for(let C1=0;C1<=1;C1+=0.05){let T1=Y1[r-1][0]+(Y1[r][0]-Y1[r-1][0])*C1,g1=Y1[r-1][1]+(Y1[r][1]-Y1[r-1][1])*C1;z=Math.max(z,O(T1,g1))}let g=z+5+h,i=(Y1)=>Y1[0].toFixed(1)+","+Y1[1].toFixed(1),O1=new Map;for(let Y1 of H.flights){if(!O1.has(i(Y1.at)))O1.set(i(Y1.at),[]);O1.get(i(Y1.at)).push(Y1)}let v1=new Map;for(let Y1 of H.decks)for(let r of[Y1[0],Y1.at(-1)])v1.set(i(r),(v1.get(i(r))||0)+1);for(let Y1 of H.decks)for(let r=1;r<Y1.length;r++){let C1=Y1[r-1],T1=Y1[r],g1=p(C1,T1),m1=[-g1[1],g1[0]],A1=[!1,!1];for(let[E1,Y2,S2]of[[C1,-1,!0],[T1,1,!1]]){if(S2?r!==1:r!==Y1.length-1)continue;let E2=O1.get(i(E1))||[],i1=v1.get(i(E1))>1,_2=E2.length?Math.max(...E2.map(($2)=>$2.width))+0.3:i1?R/2:0.4,B2=$1(E1,g1,Y2*_2);if(d1(S2?B2:E1,S2?E1:B2,g,g,R,[!E2.some(($2)=>$2.dir[0]*m1[0]+$2.dir[1]*m1[1]>0.5),!E2.some(($2)=>$2.dir[0]*m1[0]+$2.dir[1]*m1[1]<-0.5)]),!i1){let[$2,U2]=j1(B2,g1,g,R);if(!E2.some((C2)=>C2.dir[0]*g1[0]*Y2+C2.dir[1]*g1[1]*Y2>0.5))H2($2,U2,g,g,[g1[0]*Y2,g1[1]*Y2])}let T2=O(E1[0],E1[1]);V1(K,[E1[0]-m1[0]*R*0.25,T2,E1[1]-m1[1]*R*0.25],[E1[0]-m1[0]*R*0.25,g-h,E1[1]-m1[1]*R*0.25],0.8,j.pier),V1(K,[E1[0]+m1[0]*R*0.25,T2,E1[1]+m1[1]*R*0.25],[E1[0]+m1[0]*R*0.25,g-h,E1[1]+m1[1]*R*0.25],0.8,j.pier),V1(K,[E1[0]-m1[0]*R*0.42,g-h-0.35,E1[1]-m1[1]*R*0.42],[E1[0]+m1[0]*R*0.42,g-h-0.35,E1[1]+m1[1]*R*0.42],0.7,j.pier)}if(d1(C1,T1,g,g,R),r<Y1.length-1){let E1=R/2,Y2=T1,S2=[[-E1,-E1],[E1,-E1],[E1,E1],[-E1,E1]].map(([E2,i1])=>[Y2[0]+g1[0]*E2+m1[0]*i1,Y2[1]+g1[1]*E2+m1[1]*i1]);a(K,...S2.map((E2)=>X1(E2,g+0.004)),j.walk),a(K,...S2.map((E2)=>X1(E2,g-h)),j.soffit)}}for(let Y1 of H.flights){let{dir:r,width:C1}=Y1,T1=H.decks.find((v2)=>i(v2[0])===i(Y1.at)||i(v2.at(-1))===i(Y1.at)),g1=T1?i(T1[0])===i(Y1.at)?p(T1[1],T1[0]):p(T1.at(-2),T1.at(-1)):r,A1=Math.abs(r[0]*-g1[1]+r[1]*g1[0])>0.5?$1($1(Y1.at,g1,C1/2+0.15),r,R/2):$1(Y1.at,r,C1+0.3),E1=$1(A1,r,14),Y2=g-O(E1[0],E1[1]),S2=Math.max(4,Math.round(Y2/0.155)),E2=Y2/S2,i1=0.3,_2=Math.floor(S2/2),B2=1.6,T2=(v2)=>v2*i1+(v2>_2?B2-i1:0),$2=[-r[1],r[0]],U2=C1/2,C2=(v2,l2,p2)=>[A1[0]+r[0]*v2+$2[0]*U2*p2,l2,A1[1]+r[1]*v2+$2[1]*U2*p2];for(let v2=0;v2<S2;v2++){let l2=g-(v2+1)*E2,p2=T2(v2),J8=v2===_2-1?T2(v2)+B2:T2(v2)+i1;a(K,C2(p2,l2+E2,-1),C2(p2,l2+E2,1),C2(p2,l2,1),C2(p2,l2,-1),j.riser),a(K,C2(p2,l2,-1),C2(p2,l2,1),C2(J8,l2,1),C2(J8,l2,-1),j.tread)}let i2=T2(S2-1)+i1;for(let v2 of[-1,1]){let l2=[A1[0]+$2[0]*U2*v2,A1[1]+$2[1]*U2*v2],p2=[l2[0]+r[0]*i2,l2[1]+r[1]*i2];a(K,X1(l2,g),X1(p2,g-Y2+E2),X1(p2,g-Y2-0.35),X1(l2,g-0.75),j.fascia),H2(l2,p2,g,g-Y2+E2,[$2[0]*v2,$2[1]*v2])}a(K,C2(0,g-0.75,-1),C2(0,g-0.75,1),C2(i2,g-Y2-0.35,1),C2(i2,g-Y2-0.35,-1),j.soffit);let W8=$1(A1,r,T2(_2)+B2/2);q1(W8,g-Y2/2-0.3,0.5)}for(let Y1 of H.ramps){let{points:r,width:C1}=Y1,T1=[0];for(let E1=1;E1<r.length;E1++)T1.push(T1[E1-1]+Math.hypot(r[E1][0]-r[E1-1][0],r[E1][1]-r[E1-1][1]));let g1=O(...r.at(-1))+0.05,m1=T1.at(-1),A1=(E1)=>g+(g1-g)*E1/m1;for(let E1=1;E1<r.length;E1++){let Y2=r[E1-1],S2=r[E1],E2=A1(T1[E1-1]),i1=A1(T1[E1]),_2=Math.max(0.45,Math.min(h,Math.min(E2,i1)-O(...S2)));if(d1(Y2,S2,E2,i1,C1,[!0,!0],Math.min(E2,i1)-Math.max(O(...Y2),O(...S2))<1.6?Math.max(E2,i1)-Math.min(O(...Y2),O(...S2)):_2),E1<r.length-1){let B2=p(Y2,S2),T2=S2,$2=C1/2,U2=[[T2[0]-B2[0]*$2-B2[1]*$2,T2[1]-B2[1]*$2+B2[0]*$2],[T2[0]+B2[0]*$2-B2[1]*$2,T2[1]+B2[1]*$2+B2[0]*$2],[T2[0]+B2[0]*$2+B2[1]*$2,T2[1]+B2[1]*$2-B2[0]*$2],[T2[0]-B2[0]*$2+B2[1]*$2,T2[1]-B2[1]*$2-B2[0]*$2]];a(K,...U2.map((C2)=>X1(C2,i1+0.005)),j.walk)}}for(let E1 of Y1.columns||[]){let Y2=0,S2=1/0;for(let _2=0;_2<r.length;_2++){let B2=Math.hypot(r[_2][0]-E1[0],r[_2][1]-E1[1]);if(B2<S2)S2=B2,Y2=_2}let E2=0,i1=1/0;for(let _2=1;_2<r.length;_2++){let B2=r[_2-1],T2=r[_2],$2=T2[0]-B2[0],U2=T2[1]-B2[1],C2=Math.hypot($2,U2)||1,i2=Math.max(0,Math.min(1,((E1[0]-B2[0])*$2+(E1[1]-B2[1])*U2)/(C2*C2))),W8=Math.hypot(B2[0]+$2*i2-E1[0],B2[1]+U2*i2-E1[1]);if(W8<i1)i1=W8,E2=T1[_2-1]+C2*i2}if(A1(E2)-O(E1[0],E1[1])>1.8)q1(E1,A1(E2)-h,0.55)}}}for(let[H,R]of D.sportsPaint)w1(I,y1(R,1.65),0,H,V3,0.082);for(let[H,R,z,g]of D.goals){let i=A((H[0]+R[0])/2,(H[1]+R[1])/2)+0.055,O1=(v1,Y1,r=0)=>[v1[0]-z[0]*r,i+Y1,v1[1]-z[1]*r];for(let v1 of[H,R])V1(I,O1(v1,0),O1(v1,g),0.1,V3),V1(I,O1(v1,g),O1(v1,g*0.77,1.1),0.07,V3),V1(I,O1(v1,g*0.77,1.1),O1(v1,0,1.5),0.07,V3);V1(I,O1(H,g),O1(R,g),0.1,V3),V1(I,O1(H,g*0.77,1.1),O1(R,g*0.77,1.1),0.07,V3)}let B1=new Map;for(let H of U.values()){if(!B1.has(H.group))B1.set(H.group,[]);B1.get(H.group).push({position:H.p,tint:H.c,surface:H.k,...H.group===I?{across:H.a}:{}})}for(let[H,R]of B1)o.push(H===I?f3(H,J2,R,{position:3,tint:3,surface:1,across:3}):f3(H,_1,R,{position:3,tint:3,surface:1}));I.traverse((H)=>{if(H.isMesh)H.onBeforeRender=t1});for(let H of o)H.setWide(U1);for(let H of[K,I])H.traverse((R)=>{if(R.isMesh)R.renderOrder=o3});U.clear(),X()}return c}import*as T3 from"three";function Q6($,J,X,W,D,Y,V,Q=[]){let B=window.CAMPUS,_=[],A=new T3.Vector3,K=null;function I(b){if(!V||b.button>0)return;K={id:b.currentTarget.dataset.id,x:b.clientX,y:b.clientY,pointer:b.pointerId},V.dispatchEvent(new PointerEvent("pointerdown",b)),b.preventDefault()}addEventListener("pointerup",(b)=>{if(!K||b.pointerId!==K.pointer)return;let{id:H1,x:x1,y:f1}=K;if(K=null,H1&&Math.hypot(b.clientX-x1,b.clientY-f1)<6)setTimeout(()=>D(H1))},!0),addEventListener("pointercancel",()=>{K=null});let N=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function U(b){let H1=J.get(b.id);if(H1){let f1=b.campus==="thu"&&b.point;return new T3.Vector3(f1?f1[0]:H1.origin[0],H1.bounds[4]+1.3,f1?f1[1]:H1.origin[2])}let x1=b.point;if(!x1){let f1=(b.x-B.screenOrigin[0])/2.1213203436,_1=(b.y-B.screenOrigin[1])/1.0606601718;x1=[(f1+_1)/2,(_1-f1)/2]}return new T3.Vector3(x1[0],W.height(...x1)+0.5,x1[1])}let C={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},L=Object.fromEntries(Object.entries(C).filter(([,b])=>b)),v=new Map;for(let b of $.values()){let H1=U(b);if(!Number.isFinite(H1.x)||!Number.isFinite(H1.z))continue;let x1=N.indexOf(b.district);v.set(b.id,{id:b.id,name:b.name,short:L[b.id],district:b.district,pt:H1,rank:X.has(b.id)||b.major?-1:x1<0?6:x1,known:!["未命名","待核","未核名","地图单体"].some((f1)=>b.name.includes(f1)),source:b.source,title:[b.name,...b.aliases||[]].join(" · ")})}let P=new Map,E=new Map,w=(b,H1)=>Math.floor(b/30)+","+Math.floor(H1/30);for(let b of v.values()){let H1=w(b.pt.x,b.pt.z);if(!E.has(H1))E.set(H1,[]);E.get(H1).push(b)}for(let b of v.values()){let H1=Math.floor(b.pt.x/30),x1=Math.floor(b.pt.z/30);for(let f1=-1;f1<=1;f1++)for(let _1=-1;_1<=1;_1++)for(let J2 of E.get(H1+f1+","+(x1+_1))||[]){if(J2===b||b.name.length<2||J2.name.length<2||!(b.name.includes(J2.name)||J2.name.includes(b.name)))continue;if((b.pt.x-J2.pt.x)**2+(b.pt.z-J2.pt.z)**2>900)continue;if(!P.has(b.id))P.set(b.id,[]);P.get(b.id).push(J2.id)}}let S=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],k=[...v.values()].sort((b,H1)=>b.rank-H1.rank),F=S.map(([b,H1])=>v.has(b)?{...v.get(b),name:H1||v.get(b).name,priority:!0}:null).filter(Boolean),l=new Set(F.map((b)=>b.id)),f=k.filter((b)=>$.get(b.id)?.major&&!l.has(b.id)),o=420,U1={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},N1=[...v.values()].filter((b)=>b.known&&((b.id in C)||(b.district in U1))&&!l.has(b.id)&&b.name.length>=2&&b.name.length<=12).map((b)=>({...b,weight:b.id in C?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(b.name)?0.8:U1[b.district]})),c=W.info.labels.map(([b,H1,x1])=>({pt:new T3.Vector3(b,x1-W.info.datum+0.12,H1),n:x1,name:x1+" m"})),y=W.info.laser.map(([b,H1,x1,f1,_1,J2,t1])=>({pt:new T3.Vector3(b,W.height(b,H1)+0.3,H1),name:x1.toFixed(2)+" m · "+f1,title:_1+" · "+J2+" · "+t1})),u=new Map,W1=4,Z1=[],s=0;function D1(b){let H1=performance.now();if(H1-s<300)return;s=H1;let x1=b.getBoundingClientRect();Z1=[];for(let f1 of Q){let _1=f1.getBoundingClientRect();if(_1.width&&_1.height&&!f1.closest("[hidden]"))Z1.push([_1.left-x1.left,_1.top-x1.top,_1.right-x1.left,_1.bottom-x1.top])}}function a(b,H1,x1,f1,_1,J2){let t1=b-x1/2-W1,y1=b+x1/2+W1,t=H1-f1-2,c1=H1+2;if(t1<0||y1>_1||t<0)return!1;return!Z1.some(([w1,V1,G1,M2])=>t1<G1&&y1>w1&&t<M2&&c1>V1)}function L1(b,H1,x1,f1,_1){D1(H1);let{clientWidth:J2,clientHeight:t1}=H1,y1=_1.density==="major",t=[],c1=new Set,w1=new Set,V1=0,G1=J2<600,M2=J2<600?12:28,Q2=J2<600?42:55;function I2(K1,b1,K2=!1){if(!K1)return;if(A.copy(K1.pt),_1.flat&&b1==="name")A.y=W.height(A.x,A.z)+0.5;if(A.project(b),A.z<-1||A.z>1||Math.abs(A.x)>1||A.y<-1||!K2&&A.y>1)return;let n1=b1==="minor";if(n1)b1="name";let F2=n1?G1?10:12:b1==="name"?G1?10.5:13:b1==="zone"?12:6.5,D2=b1==="name"?K2?18:6:16,l1=(A.x+1)*J2/2,A2=K2?Math.max(40,(1-A.y)*t1/2):(1-A.y)*t1/2,u2=(K1.name.length*F2+D2)/2,M=b1==="name"?"marker"+(K1.id===f1?" selected":n1?" minor":""):"height-label "+b1,O=M+(innerWidth>730?"|w|":"|n|")+K1.name,j=u.get(O),h=j?j[0]/2+W1:u2;if(l1<h||l1>J2-h||A2<(j?j[1]+2:23)||A2<23||A2>t1-8||j&&!a(l1,A2,j[0],j[1],J2,t1))return;if(!K2&&y1&&b1==="name"&&(A2<Math.min(80,t1*0.16)||A2>t1-Math.min(95,t1*0.12)))return;let n=n1?6:y1?M2:4,$1=n1?26:y1?Q2:25;if(!K2&&(c1.has(K1.name)||P.get(K1.id)?.some((j1)=>w1.has(j1))||t.some(([j1,q1,B1])=>Math.abs(j1-l1)<B1+u2+n&&Math.abs(q1-A2)<$1)))return;let p=_[V1];if(!p)p=document.createElement("button"),p.type="button",p.onpointerdown=I,p.onclick=(j1)=>{if((!V||j1.detail===0)&&p.dataset.id)D(p.dataset.id)},_.push(p),Y.append(p);if(V1++,p.hidden)p.hidden=!1;if(p.className!==M)p.className=M;if(p.textContent!==K1.name)p.textContent=K1.name;if(!j){let j1=[p.offsetWidth,p.offsetHeight];if(j1[0]>0){if(u.set(O,j1),!a(l1,A2,j1[0],j1[1],J2,t1)){p.hidden=!0,V1--;return}}}let X1=K1.title||K1.name,H2=K1.id||"",d1=b1==="name"?0:-1;if(p.title!==X1)p.title=X1;if(p.dataset.id!==H2)p.dataset.id=H2;if(p.tabIndex!==d1)p.tabIndex=d1;if(p.style.translate=Math.round(l1)+"px "+Math.round(A2)+"px",t.push([l1,A2,u2]),b1==="name"){if(c1.add(K1.name),K1.id)w1.add(K1.id)}}let X2=_1.density!=="none";if(X2&&_1.zones)for(let K1 of _1.zones)I2(K1,"zone");if(X2){let K1=v.get(f1),b1=_1.focusPin?.id===f1?_1.focusPin.pt:null,K2=K1&&_1.top?.(f1);I2(K1&&b1?{...K1,pt:b1}:K1&&K2>K1.pt.y-1.3?{...K1,pt:K1.pt.clone().setY(K2+1.3)}:K1,"name",!0)}if(_1.laser)for(let K1 of y)I2(K1,"laser");if(_1.contours){for(let K1 of c)if(K1.n%_1.interval===0)I2(K1,"contour")}let e1=J.get(f1)?.bounds||$.get(f1)?.bounds,Z2=e1?(K1)=>K1.x>e1[0]-4&&K1.x<e1[3]+4&&K1.z>e1[2]-4&&K1.z<e1[5]+4:()=>!1,e=k;if(_1.density==="major"){for(let K1 of f)A.copy(K1.pt).project(b),K1.distance=A.x**2+A.y**2;e=[...F,...f.sort((K1,b1)=>K1.distance-b1.distance)]}let I1=Math.max(4,Math.min(10,Math.round(J2*t1/60000)+1));if(X2)for(let K1 of e){if(_1.density==="major"&&c1.size>=I1)break;if(!K1.known||K1.id===f1||Z2(K1.pt)||!K1.priority&&(x1>680&&K1.rank>4||x1>350&&K1.rank>7))continue;I2(K1,"name")}if(X2&&_1.density==="major"&&x1<o){let K1=x1*1.3,b1=_1.center?.x??0,K2=_1.center?.z??0,n1=[];for(let l1 of N1){if(x1>260&&l1.weight>0.3||Math.abs(l1.pt.x-b1)>K1||Math.abs(l1.pt.z-K2)>K1||w1.has(l1.id)||l1.id===f1||Z2(l1.pt))continue;if(A.copy(l1.pt).project(b),Math.abs(A.x)>0.92||Math.abs(A.y)>0.92)continue;n1.push([l1.weight+Math.hypot(A.x,A.y*0.8),l1])}n1.sort((l1,A2)=>l1[0]-A2[0]);let F2=J2<600?5:9,D2=0;for(let[,l1]of n1){if(D2>=F2)break;let A2=V1;if(I2(l1.short?{...l1,name:l1.short}:l1,"minor"),V1>A2)D2++}}for(let K1=V1;K1<_.length;K1++)if(!_[K1].hidden)_[K1].hidden=!0}return{render:L1,anchor:U}}import{Controls as w7,MOUSE as S3,Quaternion as H6,Spherical as V6,TOUCH as R3,Vector2 as m8,Vector3 as a8,Plane as v7,Ray as g7,MathUtils as x7}from"three";var N6={type:"change"},R0={type:"start"},B6={type:"end"},a3=new g7,W6=new v7,f7=Math.cos(70*x7.DEG2RAD),V8=new a8,q8=2*Math.PI,o2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},T0=0.000001;class S0 extends w7{constructor($,J=null){super($,J);if(this.state=o2.NONE,this.enabled=!0,this.target=new a8,this.cursor=new a8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:S3.ROTATE,MIDDLE:S3.DOLLY,RIGHT:S3.PAN},this.touches={ONE:R3.ROTATE,TWO:R3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new a8,this._lastQuaternion=new H6,this._lastTargetPosition=new a8,this._quat=new H6().setFromUnitVectors($.up,new a8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new V6,this._sphericalDelta=new V6,this._scale=1,this._panOffset=new a8,this._rotateStart=new m8,this._rotateEnd=new m8,this._rotateDelta=new m8,this._panStart=new m8,this._panEnd=new m8,this._panDelta=new m8,this._dollyStart=new m8,this._dollyEnd=new m8,this._dollyDelta=new m8,this._dollyDirection=new a8,this._mouse=new m8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=y7.bind(this),this._onPointerDown=b7.bind(this),this._onPointerUp=u7.bind(this),this._onContextMenu=o7.bind(this),this._onMouseWheel=m7.bind(this),this._onKeyDown=c7.bind(this),this._onTouchStart=d7.bind(this),this._onTouchMove=l7.bind(this),this._onMouseDown=h7.bind(this),this._onMouseMove=p7.bind(this),this._interceptControlDown=n7.bind(this),this._interceptControlUp=i7.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(N6),this.update(),this.state=o2.NONE}update($=null){let J=this.object.position;if(V8.copy(J).sub(this.target),V8.applyQuaternion(this._quat),this._spherical.setFromVector3(V8),this.autoRotate&&this.state===o2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let X=this.minAzimuthAngle,W=this.maxAzimuthAngle;if(isFinite(X)&&isFinite(W)){if(X<-Math.PI)X+=q8;else if(X>Math.PI)X-=q8;if(W<-Math.PI)W+=q8;else if(W>Math.PI)W-=q8;if(X<=W)this._spherical.theta=Math.max(X,Math.min(W,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(X+W)/2?Math.max(X,this._spherical.theta):Math.min(W,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let D=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Y=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),D=Y!=this._spherical.radius}if(V8.setFromSpherical(this._spherical),V8.applyQuaternion(this._quatInverse),J.copy(this.target).add(V8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Y=null;if(this.object.isPerspectiveCamera){let V=V8.length();Y=this._clampDistance(V*this._scale);let Q=V-Y;this.object.position.addScaledVector(this._dollyDirection,Q),this.object.updateMatrixWorld(),D=!!Q}else if(this.object.isOrthographicCamera){let V=new a8(this._mouse.x,this._mouse.y,0);V.unproject(this.object);let Q=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),D=Q!==this.object.zoom;let B=new a8(this._mouse.x,this._mouse.y,0);B.unproject(this.object),this.object.position.sub(B).add(V),this.object.updateMatrixWorld(),Y=V8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Y!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Y).add(this.object.position);else if(a3.origin.copy(this.object.position),a3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(a3.direction))<f7)this.object.lookAt(this.target);else W6.setFromNormalAndCoplanarPoint(this.object.up,this.target),a3.intersectPlane(W6,this.target)}else if(this.object.isOrthographicCamera){let Y=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Y!==this.object.zoom)this.object.updateProjectionMatrix(),D=!0}if(this._scale=1,this._performCursorZoom=!1,D||this._lastPosition.distanceToSquared(this.object.position)>T0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>T0||this._lastTargetPosition.distanceToSquared(this.target)>T0)return this.dispatchEvent(N6),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return q8/60*this.autoRotateSpeed*$;else return q8/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){V8.setFromMatrixColumn(J,0),V8.multiplyScalar(-$),this._panOffset.add(V8)}_panUp($,J){if(this.screenSpacePanning===!0)V8.setFromMatrixColumn(J,1);else V8.setFromMatrixColumn(J,0),V8.crossVectors(this.object.up,V8);V8.multiplyScalar($),this._panOffset.add(V8)}_pan($,J){let X=this.domElement;if(this.object.isPerspectiveCamera){let W=this.object.position;V8.copy(W).sub(this.target);let D=V8.length();D*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*D/X.clientHeight,this.object.matrix),this._panUp(2*J*D/X.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/X.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/X.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let X=this.domElement.getBoundingClientRect(),W=$-X.left,D=J-X.top,Y=X.width,V=X.height;this._mouse.x=W/Y*2-1,this._mouse.y=-(D/V)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(q8*this._rotateDelta.x/J.clientHeight),this._rotateUp(q8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(q8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-q8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(q8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-q8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),W=0.5*($.pageY+J.y);this._rotateStart.set(X,W)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),W=0.5*($.pageY+J.y);this._panStart.set(X,W)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,W=$.pageY-J.y,D=Math.sqrt(X*X+W*W);this._dollyStart.set(0,D)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),W=0.5*($.pageX+X.x),D=0.5*($.pageY+X.y);this._rotateEnd.set(W,D)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(q8*this._rotateDelta.x/J.clientHeight),this._rotateUp(q8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),W=0.5*($.pageY+J.y);this._panEnd.set(X,W)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,W=$.pageY-J.y,D=Math.sqrt(X*X+W*W);this._dollyEnd.set(0,D),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Y=($.pageX+J.x)*0.5,V=($.pageY+J.y)*0.5;this._updateZoomParameters(Y,V)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new m8,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,X={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:X.deltaY*=16;break;case 2:X.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)X.deltaY*=10;return X}}function b7($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function y7($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function u7($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(B6),this.state=o2.NONE;break;case 1:let J=this._pointers[0],X=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:X.x,pageY:X.y});break}}function h7($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case S3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=o2.DOLLY;break;case S3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=o2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=o2.ROTATE}break;case S3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=o2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=o2.PAN}break;default:this.state=o2.NONE}if(this.state!==o2.NONE)this.dispatchEvent(R0)}function p7($){switch(this.state){case o2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case o2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case o2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function m7($){if(this.enabled===!1||this.enableZoom===!1||this.state!==o2.NONE)return;$.preventDefault(),this.dispatchEvent(R0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(B6)}function c7($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function d7($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case R3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=o2.TOUCH_ROTATE;break;case R3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=o2.TOUCH_PAN;break;default:this.state=o2.NONE}break;case 2:switch(this.touches.TWO){case R3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=o2.TOUCH_DOLLY_PAN;break;case R3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=o2.TOUCH_DOLLY_ROTATE;break;default:this.state=o2.NONE}break;default:this.state=o2.NONE}if(this.state!==o2.NONE)this.dispatchEvent(R0)}function l7($){switch(this._trackPointer($),this.state){case o2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case o2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case o2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case o2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=o2.NONE}}function o7($){if(this.enabled===!1)return;$.preventDefault()}function n7($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function i7($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as S1 from"three";import*as I8 from"three";function M6($,J,X,W,D){let Y=!1,V=null,Q=0,B=new I8.Box3;for(let _ of J.models)if(_.signs)B.expandByPoint(new I8.Vector3(..._.bounds.slice(0,3))),B.expandByPoint(new I8.Vector3(..._.bounds.slice(3)));return function(A){let K=J.signTexture;if(!K||V||Y||Date.now()<Q||!A.intersectsBox(B))return;Y=!0,H8(X+K.file+"?v="+J.geometryRevision,{priority:"low"}).then((I)=>{I.anisotropy=8;let N=[],U=[],C=[];for(let P of J.models){let E=P.signs;if(!E)continue;for(let w=0;w<E.length;w+=5){for(let S=0;S<3;S++)N.push(P.origin[S]+E[w+S]/64);U.push(E[w+3]/(16*K.size[0]),E[w+4]/(16*K.size[1]))}}for(let P=0;P<N.length/9;P++){let E=(a)=>N.slice(P*9+a*3,P*9+a*3+3),w=(a)=>U.slice(P*6+a*2,P*6+a*2+2),[S,k,F]=[E(0),E(1),E(2)],[l,f,o]=[w(0),w(1),w(2)],U1=[0,1,2].map((a)=>k[a]-S[a]),N1=[0,1,2].map((a)=>F[a]-S[a]),c=[f[0]-l[0],f[1]-l[1]],y=[o[0]-l[0],o[1]-l[1]],u=c[0]*y[1]-c[1]*y[0]||0.000000000001,W1=[0,1,2].map((a)=>(U1[a]*y[1]-N1[a]*c[1])/u),Z1=[0,1,2].map((a)=>(N1[a]*c[0]-U1[a]*y[0])/u),s=[-(W1[1]*Z1[2]-W1[2]*Z1[1]),-(W1[2]*Z1[0]-W1[0]*Z1[2]),-(W1[0]*Z1[1]-W1[1]*Z1[0])],D1=Math.hypot(...s)||1;for(let a=0;a<3;a++)C.push(s[0]/D1,s[1]/D1,s[2]/D1)}let L=new I8.BufferGeometry;L.setAttribute("position",new I8.Float32BufferAttribute(N,3)),L.setAttribute("uv",new I8.Float32BufferAttribute(U,2)),L.setAttribute("facing",new I8.Float32BufferAttribute(C,3));let v=new I8.ShaderMaterial({uniforms:{...W,lettering:{value:I}},side:I8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
        `});V=new I8.Mesh(L,v),s8(V,()=>{$.add(V),D()})},()=>{Y=!1,Q=Date.now()+5000})}}function U6($,J,X,W,D){let Y=null,V=null,Q=null,B,_=[],A=new Map;function K(U){for(let C of U)W(C)}function I(){clearTimeout(B),Q?.terminate(),Q=null,K(_),_=[]}function N(U){if(U!==null&&Date.now()<(A.get(U)||0))U=null;if(U===V)return;if(I(),V=U,Y)K(Y.meshes),Y=null;if(U===null)return;B=setTimeout(()=>{let C=$[U],L=C.parts,v=0;Q=new Worker("orbit-worker.js");let P=()=>{A.set(U,Date.now()+30000),I(),V=null,D()};function E(){let[w,S]=L[v];Q.postMessage({key:U,url:"art/3d/parts/"+C.file+"-"+w+".bin.gz"+J,roofs:!0,groups:[[{index:U,origin:C.origin,offset:0,count:S,retint:C.retint}]]})}Q.onerror=P,Q.onmessage=({data:w})=>{if(w.error){P();return}if(w.batch){let S=X(w.batch);S.visible=!1,_.push(S)}if(w.done&&++v===L.length){Y={index:U,meshes:_},_=[],Q.terminate(),Q=null;for(let S of Y.meshes)S.visible=!0;D()}else if(w.done)E()},E()},180)}return{update:N,showing:(U)=>Y?.index===U,requested:()=>V,meshes:()=>Y?.meshes||[]}}import*as x8 from"three";var G6={},j0=6,D6=14;function t3(){return 0}function z0($){let J=(X)=>{let W=t3(X)>0;if(W==="FACADES"in $.defines)return;if(W)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(a2.tier),N8(J)}function s7($,J){let X=G6[J.includes("tsinghua")?"thu":"pku"]||{},W=new Float32Array($.length*j0*4);for(let[Y,V]of $.entries()){let Q=X[V.id];if(!Q)continue;let B=Y*j0*4,_=Q.ent||[],A=_[0]||[0,0,-1,0],K=_[1]||[0,0,-1,0];W.set([V.bounds[1],Q.fh,Q.g,Q.st],B),W.set([Q.wall[0]/255,Q.wall[1]/255,Q.wall[2]/255,Q.sty+16*(Q.flat||0)],B+4),W.set([Q.w[0],Q.w[1],Q.w[2],Q.w[3]],B+8),W.set([Q.frame[0]/255,Q.frame[1]/255,Q.frame[2]/255,Q.px],B+12),W.set([Q.pz,A[0],A[1],A[2]*8+A[3]],B+16);let I=Q.base?(Q.base[0]>>3<<10|Q.base[1]>>3<<5|Q.base[2]>>3)*4+(Q.bs||1):0;W.set([K[0],K[1],K[2]*8+K[3],I],B+20)}let D=new x8.DataTexture(W,j0,$.length,x8.RGBAFormat,x8.FloatType);return D.needsUpdate=!0,D}function I6($,J){let X={facadeTex:{value:s7($,J)},facadeLevel:{value:t3(a2.tier)}};return N8((W)=>{X.facadeLevel.value=t3(W)}),X}var _6=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,O6=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${D6}.)return f;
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
}`;function A6($,J,X){let D=(G6[X.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!D||!D.ent||t3(a2.tier)===0)return null;let Y=[],V=[],Q=[0.8,0.79,0.76],B=[0.7,0.69,0.66];function _(K,I,N,U,C,L,v){let P=[[K,I,N],[U,I,N],[U,C,N],[K,C,N],[K,I,L],[U,I,L],[U,C,L],[K,C,L]],E=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[w,S,k,F]of E)for(let l of[w,S,k,w,k,F])Y.push(...P[l]),V.push(v[0]*255,v[1]*255,v[2]*255,D6)}for(let[K,I,N,U]of D.ent){let F=function(l,f,o,U1,N1,c,y){let u=[K+v*l+C*o,K+v*f+C*o,K+v*f+C*U1,K+v*l+C*U1],W1=[I+P*l+L*o,I+P*f+L*o,I+P*f+L*U1,I+P*l+L*U1];_(Math.min(...u),N1,Math.min(...W1),Math.max(...u),c,Math.max(...W1),y)},C=N===0?1:N===1?-1:0,L=N===3?1:N===4?-1:0,v=L,P=-C,E=$.bounds[1],w=U/2+0.7,S=U>3?2.2:1.6,k=Math.min(D.g-0.25,3.05);if(F(-w,w,-0.4,S,E+k-0.22,E+k,Q),U>3)F(-w+0.15,-w+0.4,S-0.35,S-0.1,E,E+k-0.22,B),F(w-0.4,w-0.15,S-0.35,S-0.1,E,E+k-0.22,B);for(let l=0;l<3;l++)F(-w+0.2-l*0.12,w-0.2+l*0.12,-0.3,0.5+(l+1)*0.32,E-0.02,E+0.38-l*0.12,B)}let A=new x8.BufferGeometry;return A.setAttribute("position",new x8.BufferAttribute(new Float32Array(Y),3)),A.setAttribute("tint",new x8.BufferAttribute(new Uint8Array(V),4,!0)),A.setAttribute("owner",new x8.BufferAttribute(new Uint16Array(Y.length/3).fill(J),1)),A.computeBoundingSphere(),A.computeBoundingBox(),A}import*as f8 from"three";function E6($,J){let X=1/0,W=1/0,D=1/0,Y=-1/0,V=-1/0,Q=-1/0;for(let B=0;B<J.length;B+=3){let _=J[B],A=J[B+1],K=J[B+2];if(_<X)X=_;if(_>Y)Y=_;if(A<W)W=A;if(A>V)V=A;if(K<D)D=K;if(K>Q)Q=K}if(!(X<=Y)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new f8.Box3(new f8.Vector3(X,W,D),new f8.Vector3(Y,V,Q)),$.boundingSphere=new f8.Sphere(new f8.Vector3((X+Y)/2,(W+V)/2,(D+Q)/2),Math.hypot(Y-X,V-W,Q-D)/2)}function P6($){let J=1/0,X=1/0,W=1/0,D=-1/0,Y=-1/0,V=-1/0;for(let Q=0;Q<$.length;Q+=3){let B=$[Q],_=$[Q+1],A=$[Q+2];if(B<J)J=B;if(B>D)D=B;if(_<X)X=_;if(_>Y)Y=_;if(A<W)W=A;if(A>V)V=A}return J<=D?new f8.Box3(new f8.Vector3(J,X,W),new f8.Vector3(D,Y,V)):new f8.Box3}import*as a1 from"three";var r7=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],a7=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],t7=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],e7=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class k0 extends Error{}var u3=null;function $4(){if(u3)return u3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};u3=class{constructor(X){this.real=X,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=u3.prototype;for(let X of t7)if(X in $)J[X]=function(...W){this.ops.push(1,X,W)};for(let X of r7)if(X in $)J[X]=function(...W){if(this.ops.push(1,X,W),this.mirror[X](...W),X==="save")this.stack.push({...this.state});else if(X==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let X of a7)if(X in $)J[X]=function(...W){return this.real[X](...W)};for(let X of e7)if(X in $)Object.defineProperty(J,X,{get(){return X in this.state?this.state[X]:this.real[X]},set(W){this.state[X]=W,this.ops.push(0,X,W)}});for(let X of Object.getOwnPropertyNames($))if(!(X in J)&&typeof Object.getOwnPropertyDescriptor($,X).value==="function")J[X]=()=>{throw new k0(X)};return u3}var e3=null;function L6($,J,X){let W=$4();if(!e3){let Y=document.createElement("canvas");Y.width=Y.height=1,e3=Y.getContext("2d")}e3.setTransform($.getTransform());let D=new W($);D.mirror=e3;try{J(D,...X)}catch(Y){if(Y instanceof k0)return null;throw Y}return D.ops}function F6($,J,X,W){let D=X;while(D<J.length){let Y=Math.min(J.length,D+1536);for(;D<Y;D+=3)if(J[D]===0)$[J[D+1]]=J[D+2];else $[J[D+1]](...J[D+2]);if(performance.now()>=W)break}return D}function w0($){let J=0,X=new Set;return $.traverse((W)=>{if(!W.isMesh)return;let D=W.geometry,Y=W.material.uniforms?.map?.value,V=Y?.image;if(!X.has(D)){X.add(D);for(let Q of[...Object.values(D.attributes),D.index])J+=Q?.array.byteLength||0}if(V&&!X.has(Y))X.add(Y),J+=V.width*V.height*4*4/3}),Math.round(J)}function C6($,J,X,W=20000){let D=0,Y=null;for(let V of $)if(D+=V.bytes,!V.keep&&X-V.used>=W&&(!Y||V.used<Y.used))Y=V;return D>J?Y:null}function q6($,J,X){$.updateMatrixWorld(!0);let W=new Map;$.traverse((Y)=>{if(Y.isMesh&&Y.geometry?.attributes.position)W.set(Y.geometry,(W.get(Y.geometry)||0)+1)});let D=0;return $.traverse((Y)=>{if(!Y.isMesh||Y.isInstancedMesh||!Y.geometry?.attributes.position)return;let V=Y.matrixWorld.elements,Q=Y.geometry.attributes.position;if(Math.abs(V[1])>0.000001||Math.abs(V[9])>0.000001||Math.abs(V[4])>0.000001||Math.abs(V[6])>0.000001||!(V[5]>0))return;let B=Q,_=!1;for(let A=0;A<Q.count;A++){let K=Q.getX(A),I=Q.getY(A),N=Q.getZ(A),U=V[1]*K+V[5]*I+V[9]*N+V[13];if(U>X+0.12)continue;let C=V[0]*K+V[4]*I+V[8]*N+V[12],L=V[2]*K+V[6]*I+V[10]*N+V[14],v=J(C,L);if(!(U-v>0.1))continue;if(!_){if(W.get(Y.geometry)>1)Y.geometry=Y.geometry.clone(),W.set(Y.geometry,1);B=Y.geometry.attributes.position,_=!0}B.setY(A,I+(v-0.05-U)/V[5]),D++}if(_)B.needsUpdate=!0,Y.geometry.computeBoundingBox(),Y.geometry.computeBoundingSphere()}),D}var X3=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-k4g02kym.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-fhfj77e9.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-2dqfm2ct.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-ww7e4e3v.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-th3fgbgr.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-3d1rpygc.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-8asbepgc.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-a973ag2b.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-eks0va9k.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-hx0p85yp.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-a06an6p8.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-f6szd8df.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-f5n3ctfg.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-jf0ew6c7.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-bj8btesk.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-jd64j8nz.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-rsszn85q.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-6b674ebr.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-6b674ebr.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-6b674ebr.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-6b674ebr.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-6b674ebr.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-6b674ebr.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-cv639w8s.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-xg3ppgda.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-26e1y5hv.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-ew0e3rr1.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-6eygnn35.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-0wch8vag.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-0wch8vag.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-0wch8vag.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-0wch8vag.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-0psgz3b4.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-0psgz3b4.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-g8531cpw.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-ca3bjrqc.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-ecm6k8ky.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-87mrdx32.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-49bjvf0d.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-v3n93ebr.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-v0fsgdnq.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-jtjf3j1y.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-vwy0bdst.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-wteyxyq1.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-7frd818b.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-mzd04qn7.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-gnq0x79s.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-ba7yb1da.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-penp1yky.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-penp1yky.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-penp1yky.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-a5x3nwyh.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-5mwzfpkm.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-5mwzfpkm.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-5mwzfpkm.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-5mwzfpkm.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-5mwzfpkm.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-5mwzfpkm.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-5mwzfpkm.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-5mwzfpkm.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-5mwzfpkm.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-5mwzfpkm.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-638wx6jz.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-638wx6jz.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-638wx6jz.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-638wx6jz.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-638wx6jz.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-638wx6jz.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-zz3h91w9.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-zz3h91w9.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-zz3h91w9.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-zz3h91w9.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-rekwqmeg.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-m0vytg1z.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-ab9fm7d9.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-gfdff81t.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-hwzrc162.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-qt8p5amh.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-907gyhr4.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-zsmp279k.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-mcghesj6.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-y3rdyb5w.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-42e9597t.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-ff9400sj.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-33sa27n5.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-4pw1gs7x.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-4pxgtw0k.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-n0twxvee.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-ckxsw1mp.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-4jq8cj9q.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-nt5f6jb3.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-bt8kjjhf.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-570f9cer.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-e76t3g7v.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-gtjeg3vh.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-1ay4hnqn.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-xh3jeq80.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-5t6bznrz.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-bmt29j3w.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-h8rvsxhr.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-h8rvsxhr.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-h8rvsxhr.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-0tds7tzj.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-2q8bp5fs.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-g3rxx4qp.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-a3wkyc1m.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-t3wnha8b.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-5zpgzh81.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-c9jk8rye.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-c9jk8rye.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-nvrpjfwd.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-cjvgsca1.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-d4qxyen6.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-086p83ce.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-2dv22fdd.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-7wsgp9fw.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-v5vd28qw.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-bn5vjrhv.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-nf01v5y6.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-mx7mct7d.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-fpw3ck9h.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-djqyjjay.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-peq9rt36.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-grmh9d5d.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-8sd6n4d2.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-vh02x9fb.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-n56jyxzw.js")}],v0=[8000,20000,40000],R6=[[453.4,134.8,7]];function x0($){let J=X3.find((X)=>X.view&&(X.replaces.includes($)||X.place===$||X.clip?.model===$));return J?{tilt:25,...J.view}:null}function T6($={}){let J={...z1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new a1.Vector3(...j6($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new a1.Vector2(0,1)},flood:{value:new a1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new a1.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},X={};if($.fine)X.FINE=1;if($.flat)X.FLAT=1;if($.batch)X.BATCH=1;if($.vine)X.VINE=1;if($.lawn)X.LAWN=1;if($.roofTiles)X.ROOF_TILES=1;return new a1.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??a1.FrontSide,defines:X,vertexShader:`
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
      }`})}var g0=new WeakMap;function S6($){if(g0.has($))return g0.get($);let J=$.image,X=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),W=()=>[1,1,1,1];try{let D=document.createElement("canvas");D.width=D.height=X;let Y=D.getContext("2d",{willReadFrequently:!0});Y.drawImage(J,0,0,X,X);let V=Y.getImageData(0,0,X,X).data,Q=new Float64Array((X+1)*(X+1)*4);for(let A=0;A<X;A++)for(let K=0;K<X;K++)for(let I=0;I<4;I++){let N=((A+1)*(X+1)+K+1)*4+I;Q[N]=V[(A*X+K)*4+I]/255+Q[N-4]+Q[N-(X+1)*4]-Q[N-(X+1)*4-4]}let B=(A,K,I,N,U)=>{let C=(I-A)*(N-K);for(let L=0;L<4;L++)U[L]+=Q[(N*(X+1)+I)*4+L]-Q[(K*(X+1)+I)*4+L]-Q[(N*(X+1)+A)*4+L]+Q[(K*(X+1)+A)*4+L];return C},_=(A,K)=>{if(K-A>=1)return[[0,X]];let I=A-Math.floor(A),N=I+(K-A),U=Math.floor(I*X),C=Math.max(U+1,Math.ceil(N*X));return C<=X?[[U,C]]:[[U,X],[0,C-X]]};W=(A,K,I,N)=>{let U=[0,0,0,0],C=0;if($.flipY){let L=1-N;N=1-K,K=L}for(let[L,v]of _(A,I))for(let[P,E]of _(K,N))C+=B(L,P,v,E,U);return U.map((L)=>L/Math.max(1,C))}}catch{}return g0.set($,W),W}function J4($,J){let X=[],W=[],D=[],Y=[];$.updateMatrixWorld(!0);let V=new a1.Vector3;return $.traverse((Q)=>{if(!Q.isMesh)return;let B=Q.geometry.index?Q.geometry.toNonIndexed():Q.geometry,_=Q.material.uniforms||{},A=B.attributes.position,K=B.attributes.color,I=B.attributes.uv,N=_.hasMap?.value>0.5?_.map.value:null,U=N?S6(N):null,C=_.tintColor?.value||{x:1,y:1,z:1},L=_.glow?.value||0,v=_.flood?.value;for(let P=0;P+2<A.count;P+=3){let E=[1,1,1,1];if(U&&I){let w=[I.getX(P),I.getX(P+1),I.getX(P+2)],S=[I.getY(P),I.getY(P+1),I.getY(P+2)];E=U(Math.min(...w),Math.min(...S),Math.max(...w)+0.0001,Math.max(...S)+0.0001)}for(let w=P;w<P+3;w++){V.fromBufferAttribute(A,w).applyMatrix4(Q.matrixWorld),X.push(V.x,V.y,V.z);let S=K?K.getX(w):1,k=K?K.getY(w):1,F=K?K.getZ(w):1;W.push(S*C.x*E[0],k*C.y*E[1],F*C.z*E[2]);let l=v?.x>0?v.x*Math.exp(-Math.max(0,V.y-v.y)/v.z)*(0.3*S*C.x*E[0]+0.59*k*C.y*E[1]+0.11*F*C.z*E[2])*1.1:0;D.push(L*(1-E[3])+l),Y.push(J)}}}),{pos:X,col:W,glow:D,slots:Y}}function j6($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function Z4($,J){let X=[],W=0;for(let K of $){let I=K.geometry;if(I.index)I=I.toNonIndexed();if(K.matrix)I=I.clone().applyMatrix4(K.matrix);if(!I.attributes.normal)I.computeVertexNormals();let N=I.attributes.position.array,U=I.attributes.normal.array,C=I.attributes.uv?.array,L=N.length/3;if(K.uv){let[v,P,E,w]=K.uv,S=new Float32Array(L*2);for(let k=0;k<L;k++){let F=C?Math.min(1,Math.max(0,C[2*k])):0.5,l=C?Math.min(1,Math.max(0,C[2*k+1])):0.5;S[2*k]=v+F*E,S[2*k+1]=P+(1-l)*w}C=S}X.push({part:K,p:N,n:U,uv:C,count:L}),W+=L}let D=new Float32Array(W*3),Y=new Float32Array(W*3),V=new Float32Array(W*3),Q=new Float32Array(W*2),B=0;for(let{part:K,p:I,n:N,uv:U,count:C}of X){if(D.set(I,B*3),Y.set(N.length===I.length?N:N.subarray(0,I.length),B*3),K.colors)V.set(K.colors.length>C*3?K.colors.slice(0,C*3):K.colors,B*3);else{let[L,v,P]=j6(K.color??16777215);for(let E=B*3,w=(B+C)*3;E<w;E+=3)V[E]=L,V[E+1]=v,V[E+2]=P}if(U)Q.set(U.length>C*2?U.subarray(0,C*2):U,B*2);B+=C}let _=new a1.BufferGeometry;_.setAttribute("position",new a1.BufferAttribute(D,3)),_.setAttribute("normal",new a1.BufferAttribute(Y,3)),_.setAttribute("color",new a1.BufferAttribute(V,3)),_.setAttribute("uv",new a1.BufferAttribute(Q,2)),_.computeBoundingSphere(),_.computeBoundingBox();let A=new a1.Mesh(_,J);return A.layers.enable(2),A}function K4($){let J=0;return $.traverse((X)=>{if(X.isMesh){let W=X.geometry;J+=(W.index?W.index.count:W.attributes.position.count)/3}}),J}function b8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let X=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let W of X){for(let D of Object.keys(W.uniforms||{}))if(D==="map"&&W.uniforms.map.value)W.uniforms.map.value.dispose();W.dispose()}})}function z6($,J,X,W,D=()=>{}){let Y=0,V=120,Q=()=>{if(!Y)Y=setTimeout(()=>{Y=0,D()},V)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let B=new a1.Group;B.name="landmarks",$.add(B);let _=new a1.Frustum,A=new a1.Matrix4,K=[];for(let M of X3){if(!M.load)continue;let O=J.find((X1)=>X1.campus===M.campus);if(!O)continue;let j=M.replaces.map((X1)=>O.models.find((H2)=>H2.id===X1)).filter(Boolean);if(M.replaces.length&&!j.length)continue;let h=M.clip&&O.models.find((X1)=>X1.id===M.clip.model);if(M.clip&&!h)continue;if(h&&!j.length)j.push(h);let n=new a1.Box3;if(j.length&&!M.at)for(let X1 of j)n.expandByPoint(new a1.Vector3(...X1.bounds.slice(0,3))),n.expandByPoint(new a1.Vector3(...X1.bounds.slice(3)));else{let[X1,H2]=M.at,d1=X(X1,H2),j1=M.radius;n.set(new a1.Vector3(X1-j1,d1-1,H2-j1),new a1.Vector3(X1+j1,d1+j1*1.5,H2+j1))}let $1=j[0],p=$1?{origin:$1.origin,bounds:$1.bounds,ground:$1.bounds[1],center:{x:($1.bounds[0]+$1.bounds[3])/2,z:($1.bounds[2]+$1.bounds[5])/2},size:{x:$1.bounds[3]-$1.bounds[0],y:$1.bounds[4]-$1.bounds[1],z:$1.bounds[5]-$1.bounds[2]}}:{origin:[M.at[0],X(...M.at),M.at[1]],bounds:n.min.toArray().concat(n.max.toArray()),ground:X(...M.at),center:{x:M.at[0],z:M.at[1]},size:{x:M.radius*2,y:M.radius*1.5,z:M.radius*2}};K.push({spec:M,region:O,anchor:p,box:n,size:n.getSize(new a1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:K.length,baked:null})}let I=Math.max(1,K.length),N=new Uint8Array(I).fill(255),U=new a1.DataTexture(N,I,1,a1.RedFormat,a1.UnsignedByteType);U.needsUpdate=!0;let C=T6({batch:!0,flat:!0,side:a1.DoubleSide,snow:0.8,wet:0.4,hidden:U,hiddenCount:I}),L=new Map,v=!1;function P(M,O){return E(M,O?1:0)}function E(M,O){return S(M,O>=1?255:Math.round(Math.max(0,O)*127))}function w(M,O){return S(M,O<=0?255:O>=1?0:128+Math.round(O*126))}function S(M,O){if(N[M.slot]===O)return!1;return N[M.slot]=O,U.needsUpdate=!0,!0}function k(){for(let M of K)if(M.target==="far"&&M.shown!=="far"&&(M.shown!==null||!M.hidden)&&o(M))u(M,"far")}let F=260,l=new Set,f=0,o=(M)=>{let O=L.get(M.spec.campus);return Boolean(M.baked&&O?.mesh&&!O.dirty&&O.mesh.parent)};function U1(M){let O=l.delete(M);M.fade=null;let j=M.built.get("prev");if(j&&M.shown!=="prev")M.built.delete("prev"),B.remove(j),b8(j),O=!0;for(let[h,n]of M.built){let $1=h===M.shown,p=n.userData.fade?.value;if(n.visible!==$1||p&&(p.x!==0||p.y!==1))O=!0;n.visible=$1,p?.set(0,1)}return P(M,M.shown!=="far")||O}function N1(M){f=0;for(let O of l){let j=O.fade,h=Math.min(1,L3(j,M,j.duration)/j.duration);if(h>=1){c(O);continue}if(j.voxels){let $1=j.voxels!=="near";for(let[p,X1]of O.built)if(X1.visible=p===j.to,p===j.to)X1.userData.fade?.value.set(...$1?[0,h]:[1-h,1]);if(j.to!=="far")P(O,!0);else if($1)w(O,h);else E(O,1-h);continue}let n=j.to==="far"?1-h:h;for(let[$1,p]of O.built){let X1=$1===j.to?!0:$1===j.from?!1:null;if(p.visible=X1!==null,X1!==null)p.userData.fade?.value.set(...X1===(j.to!=="far")?[0,n]:[n,1])}if(j.to==="far"||j.from==="far")E(O,n);else P(O,!0)}if(W(),l.size)f=requestAnimationFrame(N1)}function c(M){let O=M.fade;if(U1(M),M.clipAfter)M.clipAfter=!1,t1(M);if(O.voxels||O.from!=="far"&&O.from!==null)Q()}function y(M,O){if(M.fade=O,B3()){c(M),W();return}if(l.add(M),!f)f=requestAnimationFrame(N1)}function u(M,O){if(M.fade?.to===O)return;if(M.ahead===O)M.ahead=void 0,e1.delete(M);let j=M.fade?M.fade.to:M.shown;if(j===null&&M.hidden&&N[M.slot]===0&&o(M))j="far";let h=M.fade?U1(M):!1,n=O==="far"?o(M):M.built.has(O),$1=j!==null&&(j==="far"?o(M):M.built.has(j));if(O==="far"&&!n&&$1){if(h)W();return}if(O==="far"&&!n&&j===null&&!M.hidden){if(h)W();return}if(j===null&&n&&W1(M,O))return;let p=M.built.get(M.shown);if(p)p.userData.used=performance.now();if(M.shown=O,j===O||!n||!$1){if(U1(M)||h)W();return}if(y(M,{from:j,to:O,start:performance.now(),duration:F}),O!=="far")Q()}function W1(M,O){if(M.hidden&&(M.spec.replaces.length||M.spec.clip))return!1;let j=M.region.architecture,h=new Set(M.spec.replaces.map((p)=>j.level(p))),n=!M.spec.replaces.length||M.spec.clip?"none":h.size===1?[...h][0]:null;if(!n){if(M.voxelTries=(M.voxelTries||0)+1,M.voxelTries>4)return!1;for(let p of M.spec.replaces)if(j.level(p)==="near")j.yieldTo(p);return clearTimeout(M.voxelTimer),M.voxelTimer=setTimeout(()=>{if(M.shown===null&&M.target===O&&!M.fade)u(M,O)},F+80),!0}M.voxelTries=0;let $1=F;if(M.spec.clip)M.clipAfter=!0;else{for(let p of M.spec.replaces)j.replace(p,!0,$1);M.hidden=!0}return M.shown=O,Q(),y(M,{from:null,to:O,start:performance.now(),duration:$1,voxels:n}),!0}function Z1(){v=!1;for(let[M,O]of L){if(!O.dirty)continue;O.dirty=!1;let j=K.filter((q1)=>q1.spec.campus===M&&q1.baked),h=j.reduce((q1,B1)=>q1+B1.baked.slots.length,0),n=new Float32Array(h*3),$1=new Float32Array(h*3),p=new Float32Array(h),X1=new Float32Array(h),H2=0;for(let q1 of j)n.set(q1.baked.pos,H2*3),$1.set(q1.baked.col,H2*3),p.set(q1.baked.glow,H2),X1.set(q1.baked.slots,H2),H2+=q1.baked.slots.length;let d1=new a1.BufferGeometry;d1.setAttribute("position",new a1.BufferAttribute(n,3)),d1.setAttribute("color",new a1.BufferAttribute($1,3)),d1.setAttribute("glowAmount",new a1.BufferAttribute(p,1)),d1.setAttribute("slot",new a1.BufferAttribute(X1,1)),d1.setAttribute("normal",new a1.BufferAttribute(new Float32Array(h*3),3)),d1.setAttribute("uv",new a1.BufferAttribute(new Float32Array(h*2),2));let j1=new a1.Box3;for(let q1 of j)j1.union(q1.baked.box);if(d1.boundingBox=j1,d1.boundingSphere=j1.isEmpty()?new a1.Sphere:j1.getBoundingSphere(new a1.Sphere),O.mesh)O.mesh.geometry.dispose(),O.mesh.geometry=d1;else{O.mesh=new a1.Mesh(d1,C),O.mesh.renderOrder=r8,O.mesh.layers.enable(2),O.mesh.userData.batch=M,O.mesh.frustumCulled=!0;let q1=O.mesh;s8(q1,()=>{B.add(q1),k(),Q(),W()})}}k(),Q(),W()}function s(M,O){let j=J4(O,M.slot);return j.box=P6(j.pos),j.textureSize=x2().textureSize,b8(O),j}function D1(M,O){M.baked=O?s(M,O):M.prebaked,M.prebaked=null;let j=L.get(M.spec.campus)||{mesh:null,dirty:!1};if(L.set(M.spec.campus,j),j.dirty=!0,!v)v=!0,setTimeout(Z1,120)}function a(M,O,j=!1){let n=x2().textureSize,$1=[];return $1.fade={value:new a1.Vector2(0,1)},{THREE:a1,detail:O,budget:v0[O],anchor:M.anchor,ground:X,textureSize:n,paints:$1,material:(p)=>T6({fade:$1.fade,ground:M.anchor.ground,planSide:Math.min(M.anchor.size.x,M.anchor.size.z),...M.spec.floodlit?{flood:{strength:M.spec.floodlit,base:M.anchor.ground,reach:M.spec.floodReach}}:{},...p}),merge:Z4,dispose:b8,canvas(p,X1,H2){let d1=Math.min(1,n/Math.max(p,X1)),j1=document.createElement("canvas");j1.width=Math.max(1,Math.round(p*d1)),j1.height=Math.max(1,Math.round(X1*d1));let q1=j1.getContext("2d",{willReadFrequently:!0});q1.scale(d1,d1);for(let H of[H2].flat())$1.push({c:q1,draw:H,args:[p,X1]});let B1=new a1.CanvasTexture(j1);return $1.textures=[...$1.textures||[],B1],B1.flipY=!1,B1.anisotropy=4,B1.wrapS=B1.wrapT=a1.RepeatWrapping,B1}}}let L1=null;function b(M,O,j=!1){let h=j?"far":O,n=x2().textureSize,$1=M.prebuilt.get(h);if($1){if(M.prebuilt.delete(h),$1.textureSize===n)return $1.object;b8($1.object)}if(L1)return null;try{let p=a(M,O,j),X1=M.module.build(p);if(M.module.footing!==!1)q6(X1,X,M.anchor.ground);X1.userData.fade=p.paints.fade;let H2=K4(X1);if(H2>v0[O])console.warn("Landmark",M.spec.id,"detail",O,"uses",H2,"triangles (budget",v0[O]+")");let d1=[...p.paints];if(j)for(let j1 of p.paints.textures||[])d1.push(()=>S6(j1));if(!d1.length)return X1;return L1={entry:M,key:h,object:X1,steps:d1,textures:p.paints.textures||[],textureSize:n,bake:j},null}catch(p){return console.error("Landmark",M.spec.id,p),M.failed=Date.now()+60000,null}}function H1(M=8){let O=L1,j=performance.now(),h=j+M;try{do{if(O.ops){if(O.at=F6(O.ops.c,O.ops.list,O.at,h),O.at<O.ops.list.length)break;O.ops=null;continue}if(performance.now()>Math.max(j+3,h-5))break;let n=O.steps.shift();if(typeof n==="function"){n();continue}let $1=L6(n.c,n.draw,n.args);if($1)O.ops={c:n.c,list:$1},O.at=0;else n.draw(n.c,...n.args)}while((O.steps.length||O.ops)&&performance.now()<h)}catch(n){return console.error("Landmark",O.entry.spec.id,n),O.entry.failed=Date.now()+60000,L1=null,b8(O.object),!0}if(O.steps.length||O.ops)return!1;for(let n of O.textures)n.needsUpdate=!0;return L1=null,O.entry.prebuilt.set(O.key,{object:O.object,textureSize:O.textureSize}),!0}let x1=(M)=>M.prebaked?.textureSize===x2().textureSize,f1=(M,O,j)=>{let h=x2().textureSize;if(j)return M.baked?.textureSize===h;return(M.pending.get(O)||M.built.get(O))?.userData.textureSize===h};function _1(M,O,j){let h=j?"far":O;if(M.target=h,M.shown===h&&f1(M,O,j))return;if(j){if(!f1(M,0,!0))if(x1(M))D1(M,null);else{let n=b(M,0,!0);if(!n)return;D1(M,n)}u(M,"far")}else if(!f1(M,O,!1)){let n=b(M,O);if(!n)return;if(J2(M,O,n),M.shown===null&&!M.baked)return;if(M.shown===null)u(M,"far")}else if(M.built.has(O))u(M,O);t1(M)}function J2(M,O,j,h=!1){j.userData.textureSize=x2().textureSize,j.name=M.spec.id,j.traverse((n)=>{if(n.isMesh){if(!n.userData.noShadow)n.layers.enable(2);if(n.userData.landmark=M,!n.material.transparent)n.renderOrder=r8}}),M.pending.set(O,j),s8(j,()=>{if(M.pending.get(O)!==j){b8(j);return}M.pending.delete(O);let n=M.built.get(O);if(n&&M.target!==O&&(M.shown===O||M.fade?.from===O||M.fade?.to===O)){b8(j);return}if(n){if(M.fade)U1(M);if(M.shown===O&&M.target===O){let $1=M.built.get("prev");if($1)B.remove($1),b8($1);M.built.set("prev",n),M.shown="prev"}else B.remove(n),b8(n)}if(M.built.set(O,j),j.visible=!1,B.add(j),h&&M.target!==O){M.ahead=O,e1.add(M);return}if(M.target===O){if(n&&M.shown===O)M.shown=null;u(M,O),t1(M)}Q(),W()})}function t1(M){if(M.hidden||M.shown===null||M.clipAfter)return;M.hidden=!0;for(let O of M.spec.replaces)M.region.architecture.replace(O,!0);if(M.spec.clip){let O=M.anchor.ground;M.clipBoxes??=M.spec.clip.boxes.map(([j,h,n,$1,p,X1])=>[j,h+O,n,$1,p+O,X1]),M.region.architecture.clip(M.spec.clip.model,M.clipBoxes,!0)}Q()}let y1=new Map,t=0,c1=!1,w1=0,V1=250,G1=new a1.Matrix4,M2=0,Q2=()=>c1&&performance.now()-w1<V1,I2=globalThis.requestIdleCallback?(M)=>requestIdleCallback(M,{timeout:250}):(M)=>setTimeout(M,30);function X2(M){if(t=0,L1){let j=!Q2()&&M?.timeRemaining?Math.min(40,Math.max(8,M.timeRemaining())):8;if(H1(j)){if(l1)A2(...l1)}if(!t&&(L1||y1.size||!Z2))t=I2(X2);return}let O=null;for(let[j,h]of y1)if(!O||h.priority>O[1].priority)O=[j,h];if(!O){if(Q2()){t=setTimeout(X2,Math.max(40,V1-(performance.now()-w1)));return}if(n1())t=I2(X2);return}if(Q2()&&!O[0].prebuilt.has(O[1].far?"far":O[1].detail)&&!f1(O[0],O[1].detail,O[1].far)&&!(O[1].far&&x1(O[0]))){t=setTimeout(X2,Math.max(40,V1-(performance.now()-w1)));return}if(y1.delete(O[0]),_1(O[0],O[1].detail,O[1].far),y1.size||L1||!Z2)t=I2(X2)}let e1=new Set,Z2=!1,e=!1,I1=new a1.Ray,K1=new a1.Vector3,b1=0;function K2(M,O,j){let h=performance.now(),n=[];for(let d1 of K)for(let[j1,q1]of d1.built){if(j1===d1.ahead)continue;n.push({entry:d1,key:j1,object:q1,bytes:q1.userData.bytes??=w0(q1),used:q1.userData.used??=h,keep:j1==="prev"||d1.shown===j1||d1.target===j1||Boolean(d1.fade)||j1===O&&M.includes(d1)||d1.shown===null&&!o(d1)&&!x1(d1)})}let $1=C6(n,j,h);if(!$1)return!1;let{entry:p,key:X1,object:H2}=$1;if(p.shown===null&&!o(p)){if(!p.baked){if(D1(p,null),p.hidden)P(p,!1)}return b1||=setTimeout(()=>{if(b1=0,Z2=!1,!t)t=I2(X2)},300),!1}return B.remove(H2),b8(H2),p.built.delete(X1),!0}function n1(){if(Z2||!l1||L1)return!1;let M=x2(),O=M.textureSize,j=M.landmarkAhead??0,h=Math.min(M.landmarkDetail,1),n=l1[0];I1.origin.setFromMatrixPosition(n.matrixWorld),n.getWorldDirection(I1.direction);let $1=K.filter((q1)=>!(Date.now()<q1.failed)&&!q1.loading).map((q1)=>[Math.sqrt(I1.distanceSqToPoint(q1.box.getCenter(K1))),q1]),p=$1.sort((q1,B1)=>q1[0]-B1[0]).map((q1)=>q1[1]),X1=$1.map(([q1,B1])=>[q1/Math.max(B1.size,1),B1]).sort((q1,B1)=>q1[0]-B1[0]).slice(0,j).map((q1)=>q1[1]);if(e1.size>j){let q1=null,B1=-1;for(let H of e1){let R=H.ahead;if(X1.includes(H)||H.target===R||H.shown===R||H.fade?.to===R||H.fade?.from===R)continue;let z=I1.distanceSqToPoint(H.box.getCenter(K1));if(z>B1)B1=z,q1=H}if(q1){let H=q1.built.get(q1.ahead);if(H)B.remove(H),b8(H),q1.built.delete(q1.ahead);q1.ahead=void 0,e1.delete(q1)}}if(K2(X1,h,M.landmarkMemory*1e6))return!0;let H2=p.find((q1)=>q1.baked?.textureSize!==O&&q1.prebaked?.textureSize!==O),d1=X1.find((q1)=>!q1.built.has(h)&&!q1.pending.has(h));e=!e;let j1=d1&&(e||!H2)?d1:H2;if(j1){if(!j1.module)return j1.loading=!0,j1.spec.load().then((q1)=>{if(j1.module=q1.default,j1.loading=!1,!t)t=I2(X2)}).catch((q1)=>{j1.loading=!1,j1.failed=Date.now()+30000,console.warn("Landmark module",j1.spec.id,q1)}),!0;if(j1===H2){let q1=b(j1,0,!0);if(q1)j1.prebaked=s(j1,q1)}else{let q1=b(j1,h);if(q1)J2(j1,h,q1,!0)}return!0}return Z2=!0,!1}function F2(M,O,j,h){if(f1(M,O,j)||j&&x1(M)){y1.delete(M),_1(M,O,j);return}if(M.shown===null&&M.hidden&&!M.fade){let n=[...M.built.keys()].filter((p)=>p!=="prev").sort((p,X1)=>Math.abs(p-O)-Math.abs(X1-O)),$1=j&&o(M)?"far":n.length?n[0]:o(M)?"far":null;if($1!==null)M.target=$1,u(M,$1)}if(y1.set(M,{detail:O,far:j,priority:h}),!t)t=I2(X2)}function D2(M){if(M.shown===null)return;let O=M.built.get(M.shown);if(O)O.userData.used=performance.now();M.target=null;let j=l.delete(M);M.fade=null;for(let h of M.built.values())j||=h.visible,h.visible=!1,h.userData.fade?.value.set(0,1);if(M.baked)j=P(M,!1)||j;if(M.shown=null,j)W()}let l1=null;function A2(M,O,j){if(l1=[M,O,j],!G1.equals(M.matrixWorld)||M.zoom!==M2)G1.copy(M.matrixWorld),M2=M.zoom,w1=performance.now(),Z2=!1;A.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),_.setFromProjectionMatrix(A);let h=x2();for(let n of K){if(!_.intersectsBox(n.box)){y1.delete(n),D2(n);continue}let $1=n.size*O.clientHeight/j,p=n.target??n.shown,X1=p!==null&&p!=="far",H2=$1<=(X1?138.5:140),d1=Math.min(h.landmarkDetail,$1>(p===2?515:520)?2:$1>(X1?138.5:140)?1:0);if(n.module){F2(n,d1,H2,$1);continue}if(n.loading||Date.now()<n.failed)continue;n.loading=!0,n.spec.load().then((j1)=>{if(n.module=j1.default,n.loading=!1,l1)A2(...l1)}).catch((j1)=>{n.loading=!1,n.failed=Date.now()+30000,console.warn("Landmark module",n.spec.id,j1)})}if(!t&&!Z2)t=I2(X2)}N8(()=>{let M=x2();Z2=!1;for(let O of K){for(let[j,h]of O.built)if(j>M.landmarkDetail){if(B.remove(h),b8(h),O.built.delete(j),O.shown===j)O.shown=null}for(let j of O.pending.keys())if(j>M.landmarkDetail)O.pending.delete(j)}if(l1)A2(...l1)});let u2=new WeakMap;return{update:A2,motion(M){if(c1=M,!M&&!t&&(y1.size||L1||!Z2))t=I2(X2)},bakes(){let M=0,O=new Set,j=[];for(let $1 of e1){let p=M;$1.built.get($1.ahead)?.traverse((X1)=>{if(!X1.isMesh)return;if(!O.has(X1.geometry)){O.add(X1.geometry);for(let d1 of Object.values(X1.geometry.attributes))M+=d1.array.byteLength;M+=X1.geometry.index?.array.byteLength||0}let H2=X1.material.uniforms?.map?.value;if(H2?.image&&!O.has(H2))O.add(H2),M+=H2.image.width*H2.image.height*4}),j.push($1.spec.id+":"+((M-p)/1e6).toFixed(1))}let h=0,n=0;for(let $1 of K)for(let[p,X1]of $1.built)if(p!==$1.ahead)h++,n+=(X1.userData.bytes??=w0(X1))/1e6;return{done:Z2,kept:h,keptMB:Math.round(n),ahead:e1.size,aheadMB:+(M/1e6).toFixed(1),list:j.join(" "),prebaked:K.filter(($1)=>$1.prebaked).length,baked:K.filter(($1)=>$1.baked).length,total:K.length,queued:y1.size,painting:Boolean(L1)}},state(){let M=l1;if(!M)return[];return K.filter((O)=>_.intersectsBox(O.box)).map((O)=>({id:O.spec.id,shown:O.shown,pixels:Math.round(O.size*M[1].clientHeight/M[2]),queued:y1.has(O),built:[...O.built.keys()],painting:L1?.entry===O,hidden:O.hidden,batch:N[O.slot],fade:O.fade&&[O.fade.from,O.fade.to,O.fade.voxels||""].join(">"),levels:O.spec.replaces.map((j)=>O.region.architecture.level?.(j)).join(","),target:O.target,prebaked:Boolean(O.prebaked)}))},top(M){let O=K.find((h)=>h.spec.place===M||h.spec.replaces.includes(M)||h.spec.clip?.model===M),j=O&&[...O.built.values()].find((h)=>h.visible);if(!j)return null;if(!u2.has(j))u2.set(j,new a1.Box3().setFromObject(j).max.y);return u2.get(j)},pick(M){let O=M.intersectObjects(B.children.filter((j)=>j.visible),!0);for(let j of O){let h=j.object.userData.landmark;if(j.object.userData.batch){if(h=K[j.object.geometry.attributes.slot.getX(j.face.a)],!h||N[h.slot])continue}if(!h)continue;let n=h.spec.place||h.spec.replaces[0]||h.spec.clip?.model;if(n)return{id:n,distance:j.distance}}},group:B}}import*as N2 from"three";var k6=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var f0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],j3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],w6=800,$0=r8+0.25,v6=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),T8={...z1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},J0=1.3,g6=Math.log(1.15),b0=`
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
    float cards=treeForce<0.?1.-smoothstep(c,c*${J0},span):treeForce;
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
}`,y0=`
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
}`;async function Y4($){let J=await m2("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function Q4($,J,X){let W=J.templates[X],Y=W.vertexCount,V=W.vertexOffset*16,Q=new DataView($),B=new Float32Array(Y*3),_=new Int8Array(Y*3),A=new Uint16Array(Y*2),K=new Uint8Array(Y),I=new Uint8Array(Y),N=new Uint8Array(Y);for(let C=0;C<Y;C++){let L=V+C*16;for(let v=0;v<3;v++)B[3*C+v]=Q.getInt16(L+2*v,!0)/64,_[3*C+v]=Q.getInt8(L+6+v);K[C]=Q.getUint8(L+9),A[2*C]=Q.getUint16(L+10,!0),A[2*C+1]=Q.getUint16(L+12,!0),I[C]=Q.getUint8(L+14),N[C]=Q.getUint8(L+15)}let U=new N2.BufferGeometry;return U.setAttribute("position",new N2.BufferAttribute(B,3)),U.setAttribute("normal",new N2.BufferAttribute(_,3,!0)),U.setAttribute("uv",new N2.BufferAttribute(A,2,!0)),U.setAttribute("kind",new N2.BufferAttribute(K,1)),U.setAttribute("drop",new N2.BufferAttribute(I,1)),U.setAttribute("ao",new N2.BufferAttribute(N,1)),U.setIndex(new N2.BufferAttribute(new Uint16Array($,J.vertexBytes+W.indexOffset*2,W.indexCount),1)),U}function H4($){let J=$.attributes.kind.array,X=$.attributes.position.array,W=$.index.array,D=[],Y=[];for(let N=0;N<J.length;N++)if(J[N]===2)Y.push(N);for(let N=0;N<W.length;N+=3)if(J[W[N]]===4)D.push(W[N],W[N+1],W[N+2]);if(Y.length<8)return null;let V=0,Q=0,B=Y[0],_=Y[0];for(let N of Y){if(V+=X[N*3],Q+=X[N*3+2],X[N*3+1]>X[B*3+1])B=N;if(X[N*3+1]<X[_*3+1])_=N}V/=Y.length,Q/=Y.length;let A=[,,,,,,].fill(-1),K=[,,,,,,].fill(-1);for(let N of Y){if(N===B||N===_)continue;let U=X[N*3]-V,C=X[N*3+2]-Q,L=U*U+C*C,v=Math.floor((Math.atan2(C,U)/Math.PI+1)*3)%6;if(L>K[v])K[v]=L,A[v]=N}let I=A.filter((N)=>N>=0);if(I.length<3)return null;for(let N=0;N<I.length;N++){let U=I[N],C=I[(N+1)%I.length];D.push(B,U,C,_,C,U)}return D}function V4($,J,X){let Y=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],V=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],Q=[150,170,230,230,170,150],B=[0.5,0.75,0.5,0.6666666666666666],_=[],A=[],K=[],I=[],N=[],U=[],C=[],L=[];for(let E of $){let w=0,S=Math.abs(Math.sin(E[0][0]*12.9898+E[0][1]*78.233)*43758.5453)%1;for(let k=0;k<E.length;k++){let[F,l]=E[k],[f,o]=E[Math.max(0,k-1)],[U1,N1]=E[Math.min(E.length-1,k+1)],c=U1-f,y=N1-o,u=Math.hypot(c,y)||1;if(c/=u,y/=u,k)w+=Math.hypot(F-f,l-o);let W1=y,Z1=-c,s=J(F,l),D1=B[0]+(B[1]-B[0])*Math.abs(w/4%2-1),a=_.length/3;if(Y.forEach(([L1,b],H1)=>{_.push(F+W1*L1,s+b,l+Z1*L1),A.push(Math.round(W1*V[H1][0]*127),Math.round(V[H1][1]*127),Math.round(Z1*V[H1][0]*127)),K.push(Math.round(D1*65535),Math.round((B[2]+(B[3]-B[2])*H1/5)*65535)),I.push(2),N.push(0),U.push(Q[H1]),C.push(6,S,1)}),k)for(let L1=0;L1<5;L1++){let b=a-6+L1,H1=a+L1;L.push(b,H1,b+1,b+1,H1,H1+1)}}}let v=new N2.BufferGeometry;v.setAttribute("position",new N2.BufferAttribute(new Float32Array(_),3)),v.setAttribute("normal",new N2.BufferAttribute(new Int8Array(A),3,!0)),v.setAttribute("uv",new N2.BufferAttribute(new Uint16Array(K),2,!0)),v.setAttribute("kind",new N2.BufferAttribute(new Uint8Array(I),1)),v.setAttribute("drop",new N2.BufferAttribute(new Uint8Array(N),1)),v.setAttribute("ao",new N2.BufferAttribute(new Uint8Array(U),1)),v.setAttribute("treeInfo",new N2.BufferAttribute(new Float32Array(C),3)),v.setIndex(new N2.BufferAttribute(new Uint32Array(L),1)),v.computeBoundingSphere();let P=new N2.Mesh(v,X);return P.renderOrder=$0,P.layers.enable(3),P}function u0($,J,X,W,D,Y,V=new Set,Q=[]){let B=new N2.Group;$.add(B);let _=new Set(k6.map(([e,I1])=>e+","+I1)),A=(e)=>R6.some(([I1,K1,b1])=>(e[1]-I1)**2+(e[2]-K1)**2<b1*b1),K=[],I=[];J.forEach((e,I1)=>{if(!_.has(e[1]+","+e[2])&&!A(e)&&!V.has(e))K.push(e),I.push(Number(D[I1])||0)});let N=new Uint8Array(K.length),U=new Uint8Array(K.length),C=new N2.ShaderMaterial({uniforms:T8,vertexShader:b0,fragmentShader:y0,side:N2.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:N2.EqualDepth,depthWrite:!1}),L=new N2.ShaderMaterial({uniforms:T8,vertexShader:b0,fragmentShader:y0,side:N2.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),v=new N2.ShaderMaterial({uniforms:T8,vertexShader:b0,fragmentShader:y0,side:N2.DoubleSide}),P=new N2.Object3D,E=new Map,w=new Map,S=!1,k,F=j3[x2().treeDetail]||j3[2],l=[],f=!1,o=null,U1=0,N1=null,c=!1,y=()=>!x2().treeDetail;T8.treeClumps.value=y()?0:1;let u=new Set,W1=0,Z1=0,s=0,D1=0,a=new Map,L1=new Float32Array(K.length),b=(e)=>Math.abs(Math.round(e[1]*7+e[2]*13))%2,H1=(e)=>Math.abs(Math.sin(e[1]*12.9898+e[2]*78.233)*43758.5453)%1,x1=(e)=>{let[,I1,K1,b1]=e;return P.position.set(I1,W(I1,K1),K1),P.rotation.set(0,Math.abs(I1*19+K1*37)%6.28,0),P.scale.setScalar(b1),P.updateMatrix(),P.matrix};function f1(e){let I1=I[e];return I1===1?5:I1===2?7:I1===3?4:I1===4?2:I1===5?9:0}let _1=w8.then(()=>Promise.all([Y4("trees-species.bin.gz"),m2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((e)=>e.ok?e.json():null).catch(()=>null),C8(()=>H8("art/3d/tree-atlas.webp")),i8()])).then((e)=>H3(()=>e)).then(([e,I1,K1,b1])=>{b1.flipY=!1,b1.anisotropy=4,b1.generateMipmaps=!0,b1.minFilter=N2.LinearMipmapLinearFilter,T8.treeAtlas.value=b1,T8.treeBark.value=I1.barkCells.map((O)=>new N2.Vector4(...O));let K2=new Map;J.forEach((O,j)=>K2.set(O,j)),K.forEach((O,j)=>{let h=K1?.species?.[K2.get(O)];N[j]=h===void 0?f1(j):parseInt(h,36),U[j]=K1?.paint?.[K2.get(O)]==="1"?16:0;let n=K1?.scale?.[K2.get(O)];if(n)K[j]=[O[0],O[1],O[2],n]});let n1=K.map((O)=>O[3]).sort((O,j)=>O-j),F2=n1[n1.length>>1]||1;K.forEach((O,j)=>{let h=Math.abs(Math.sin(O[1]*39.3468+O[2]*11.135)*24634.6345)%1;L1[j]=Math.min(1.1,Math.max(0.93,Math.sqrt(O[3]/F2)))*(0.97+0.15*h)});let D2=new Map,l1=(O)=>{if(!D2.has(O))D2.set(O,Q4(e,I1,O));return D2.get(O)},A2=(O,j)=>{let h=0,n=0,$1=0,p=O.map((C1)=>{let T1=l1(f0[N[C1]]+(j?"-farlow-":"-far-")+b(K[C1]));return h+=T1.attributes.position.count,n+=T1.index.count,T1.userData.coarse??=H4(T1)||Array.from(T1.index.array),$1+=T1.userData.coarse.length,T1}),X1=new Float32Array(h*3),H2=new Int8Array(h*3),d1=new Uint16Array(h*2),j1=new Uint8Array(h),q1=new Uint8Array(h),B1=new Uint8Array(h),H=new Float32Array(h*3),R=new Uint32Array(n),z=new Uint32Array($1),g=new Map,i=0,O1=0,v1=0;O.forEach((C1,T1)=>{let g1=p[T1],m1=g1.attributes.position.count,A1=x1(K[C1]).elements,E1=g1.attributes.position.array,Y2=g1.attributes.normal.array,S2=N[C1],E2=H1(K[C1]);for(let i1=0,_2=3*i;i1<m1;i1++,_2+=3){let B2=E1[3*i1],T2=E1[3*i1+1],$2=E1[3*i1+2];X1[_2]=A1[0]*B2+A1[4]*T2+A1[8]*$2+A1[12],X1[_2+1]=A1[1]*B2+A1[5]*T2+A1[9]*$2+A1[13],X1[_2+2]=A1[2]*B2+A1[6]*T2+A1[10]*$2+A1[14];let U2=Y2[3*i1],C2=Y2[3*i1+1],i2=Y2[3*i1+2],W8=A1[0]*U2+A1[4]*C2+A1[8]*i2,v2=A1[1]*U2+A1[5]*C2+A1[9]*i2,l2=A1[2]*U2+A1[6]*C2+A1[10]*i2,p2=127/(Math.hypot(W8,v2,l2)||1);H2[_2]=Math.round(W8*p2),H2[_2+1]=Math.round(v2*p2),H2[_2+2]=Math.round(l2*p2),H[_2]=S2,H[_2+1]=E2,H[_2+2]=1}d1.set(g1.attributes.uv.array,i*2),j1.set(g1.attributes.kind.array,i),q1.set(g1.attributes.drop.array,i),B1.set(g1.attributes.ao.array,i);for(let i1=0;i1<g1.index.count;i1++)R[O1+i1]=g1.index.array[i1]+i;for(let i1 of g1.userData.coarse)z[v1++]=i1+i;g.set(C1,{start:i,count:m1,template:g1}),i+=m1,O1+=g1.index.count});let Y1=new N2.BufferGeometry;Y1.setAttribute("position",new N2.BufferAttribute(X1,3)),Y1.setAttribute("normal",new N2.BufferAttribute(H2,3,!0)),Y1.setAttribute("uv",new N2.BufferAttribute(d1,2,!0)),Y1.setAttribute("kind",new N2.BufferAttribute(j1,1)),Y1.setAttribute("drop",new N2.BufferAttribute(q1,1)),Y1.setAttribute("ao",new N2.BufferAttribute(B1,1)),Y1.setAttribute("treeInfo",new N2.BufferAttribute(H,3)),Y1.setIndex(new N2.BufferAttribute(R,1));let r=new N2.Mesh(Y1,v);r.renderOrder=$0,r.layers.enable(3),r.userData.full=Y1.index,r.userData.coarse=new N2.BufferAttribute(z,1),Y1.computeBoundingSphere();for(let C1 of g.values())C1.mesh=r;return{mesh:r,refs:g}},u2=()=>{let O=new Map;return K.forEach((j,h)=>{let n=[Math.floor(j[1]/w6),Math.floor(j[2]/w6)].join("/");if(!O.has(n))O.set(n,[]);O.get(n).push(h)}),[...O.values()]},M=(O,j)=>{for(let h of l)B.remove(h),h.geometry.dispose();l=[],E.clear(),f=j,o=null;for(let{mesh:h,refs:n}of O){if(c)h.geometry.setIndex(h.userData.coarse);B.add(h),l.push(h);for(let[$1,p]of n)E.set($1,p)}for(let h of y1)J2(h,!1);for(let h of u)if(a.has(h))G1(h,a.get(h));else J2(h,!1)};if(N1=(O,j=!1)=>{let h=++U1,n=u2();if(!j){M(n.map((X1)=>A2(X1,O)),O);return}let $1=[];o=O;let p=()=>{if(h!==U1){for(let X1 of $1)X1.mesh.geometry.dispose();return}if($1.push(A2(n[$1.length],O)),$1.length<n.length){v6(p);return}M($1,O),X()};v6(p)},N1(y()),Q.length)B.add(V4(Q,W,v));for(let O of f0)for(let j of[0,1]){let h=O+"-near-"+j,n=l1(h).clone();n.setAttribute("treeInfo",new N2.InstancedBufferAttribute(new Float32Array(Math.max(3*j3[2].count,F.count)*3),3));let $1=new N2.InstancedMesh(n,C,Math.max(3*j3[2].count,F.count));$1.renderOrder=$0,$1.layers.enable(3),$1.count=0,$1.frustumCulled=!1;let p=new N2.InstancedMesh(n,L,$1.instanceMatrix.count);p.instanceMatrix=$1.instanceMatrix,p.renderOrder=$0-0.01,p.layers.enable(3),p.count=0,p.visible=!1,p.frustumCulled=!1,$1.userData.pre=p,B.add(p,$1),w.set(h,$1)}if(S=!0,X(),Y?.(),t1)c1(t1);if(k)M2(...k)}).catch((e)=>console.warn("Trees",e));function J2(e,I1){let{mesh:K1,start:b1,count:K2}=E.get(e),n1=K1.geometry.attributes.kind,F2=E.get(e).kinds??=n1.array.slice(b1,b1+K2);if(I1)n1.array.set(F2,b1);else n1.array.fill(9,b1,b1+K2);n1.addUpdateRange(b1,K2),n1.needsUpdate=!0}let t1=null,y1=new Set,t=(e)=>{let I1=e[1]-t1.x,K1=e[2]-t1.z,b1=I1*t1.dx+K1*t1.dz;return b1>-(t1.back??t1.r)&&b1<t1.length&&Math.abs(I1*t1.dz-K1*t1.dx)<t1.r+3.4*e[3]};function c1(e){if(t1=e,!S)return;for(let I1 of y1)if(!u.has(I1))J2(I1,!0);if(y1=new Set,t1)K.forEach((I1,K1)=>{if(t(I1)){if(y1.add(K1),!u.has(K1))J2(K1,!1)}});if(W1=0,k)M2(...k);X()}let w1=(e)=>Math.max(1,Math.round(F.span*L1[e])),V1=1.24;function G1(e,I1){let{mesh:K1,start:b1,count:K2}=E.get(e),n1=K1.geometry.attributes.treeInfo,F2=I1?-I1:1;for(let D2=b1;D2<b1+K2;D2++)n1.array[3*D2+2]=F2;n1.addUpdateRange(3*b1,3*K2),n1.needsUpdate=!0}function M2(e,I1,K1=k?.[2]){if(k=[e.clone(),I1,K1],!S)return;let{flat:b1,radius:K2}=F,n1=K1?Math.sin(K1.azimuth):0,F2=K1?Math.cos(K1.azimuth):0,D2=K1?Math.sin(K1.pitch):1,l1=K1?Math.cos(K1.pitch):0,A2=K1&&!b1?(B1)=>{let H=B1[1]-e.x,R=B1[2]-e.z;return Math.hypot(H*F2-R*n1,(H*n1+R*F2)*D2-5.5*B1[3]*l1)}:(B1)=>Math.hypot(B1[1]-e.x,B1[2]-e.z),u2=12+0.2*I1,M=I1*(K1?.aspect||1)/2,O=I1/2,j=K1&&!b1?(B1)=>{let H=B1[1]-e.x,R=B1[2]-e.z;return Math.max(0,Math.abs(H*F2-R*n1)-M,Math.abs((H*n1+R*F2)*D2-5.5*B1[3]*l1)-O)}:()=>0,h=F.span*V1*J0,n=b1?()=>I1<=F.span:(B1)=>I1<h*(u.has(B1)?1.5:1.25),$1=K1?.aspect||1,p=K1&&!b1?(B1)=>{let H=B1[1]-e.x,R=B1[2]-e.z;return Math.max(Math.abs(H*F2-R*n1)/$1,Math.abs((H*n1+R*F2)*D2-5.5*B1[3]*l1))}:A2,X1=K.map((B1,H)=>[b1?A2(B1):p(B1),H,j(B1)]).filter(([B1,H,R])=>!y1.has(H)&&n(H)&&(!b1||B1<K2)&&R<(u.has(H)?2*u2:u2)).sort((B1,H)=>u.has(H[1])-u.has(B1[1])||B1[0]-H[0]),H2=X1.filter((B1)=>B1[2]===0);s=H2.length,X1.length=Math.min(X1.length,3*F.count);let d1=(B1)=>(B1[1]-e.x)*n1+(B1[2]-e.z)*F2;X1.sort(K1&&!b1?(B1,H)=>d1(K[H[1]])-d1(K[B1[1]]):(B1,H)=>B1[0]-H[0]);let j1=new Set(X1.map(([,B1])=>B1));if(!b1){let B1=Math.exp(Math.round(Math.log(I1)/g6)*g6),H=T8.treeShadowSpan.value;if(B1!==H){let R=(z)=>[...a.values()].some((g)=>z>g&&z<g*J0);if(T8.treeShadowSpan.value=B1,R(H)||R(B1))Z1++,X()}}if(Math.abs(I1-W1)<W1*0.12&&j1.size===u.size&&[...j1].every((B1)=>u.has(B1)))return;for(let B1 of u)if(!j1.has(B1)){if(a.has(B1))G1(B1,0),a.delete(B1);J2(B1,!y1.has(B1))}for(let B1 of w.values())B1.count=0,B1.visible=!1;let q1=new Set;for(let[B1,H]of X1){let R=K[H],z=w.get(f0[N[H]]+"-near-"+b(R)),g=z.geometry.attributes.treeInfo;if(z.count>=z.instanceMatrix.count)continue;let i=F.detail;if(b1){if(!u.has(H))J2(H,!1)}else{let O1=w1(H),v1=u.has(H)?a.get(H):void 0,Y1=Math.max(1,Math.floor(I1/J0)),r=v1??O1;if(v1===void 0&&Y1<O1&&W1>0)r=Y1,Q2.add(H);if(a.get(H)!==r)G1(H,r),a.set(H,r);i+=2+r,I2.set(H,[z,z.count])}z.visible=!0,q1.add(H),g.setXYZ(z.count,N[H]+U[H],H1(R),i),g.needsUpdate=!0,z.setMatrixAt(z.count++,x1(R)),z.instanceMatrix.needsUpdate=!0}for(let B1 of u)if(!q1.has(B1)&&j1.has(B1)){if(a.has(B1))G1(B1,0),a.delete(B1);J2(B1,!0)}for(let B1 of w.values())B1.userData.pre.count=B1.count,B1.userData.pre.visible=B1.visible;if(D1=H2.filter((B1)=>!q1.has(B1[1])).length,u=q1,W1=I1,Z1++,X(),Q2.size&&!e1)e1=setTimeout(Z2,X2)}let Q2=new Set,I2=new Map,X2=60,e1=0;function Z2(){e1=0;let e=k?.[1];for(let I1 of Q2){let K1=I2.get(I1);if(!u.has(I1)||!K1||!e){Q2.delete(I1);continue}let b1=w1(I1),K2=a.get(I1)??b1,n1=K2>=e?b1:Math.min(b1,Math.max(K2+1,Math.round(K2*1.04)));if(n1>=b1)n1=b1,Q2.delete(I1);G1(I1,n1),a.set(I1,n1);let[F2,D2]=K1,l1=F2.geometry.attributes.treeInfo;l1.setZ(D2,F.detail+2+n1),l1.needsUpdate=!0}if(Q2.size)e1=setTimeout(Z2,X2);else Z1++;X()}if(N8((e,I1)=>{F=j3[I1.treeDetail]||j3[2],W1=0,T8.treeClumps.value=I1.treeDetail>0?1:0;let K1=!I1.treeDetail;if(N1){if(K1===f)U1++,o=null;else if(K1!==o)N1(K1,!0)}if(k)M2(...k)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:T8,stats:()=>({kept:K.length,shown:u.size,wanted:s,hullIn:D1,rising:Q2.size,fading:a.size,shadowSpan:T8.treeShadowSpan.value,c:[...a.values()].sort((e,I1)=>e-I1)})};return{group:B,update:M2,get version(){return Z1},loaded:_1.then(()=>{},()=>{}),coarse(e){if(e===c)return;c=e;for(let I1 of l)I1.geometry.setIndex(e?I1.userData.coarse:I1.userData.full)},cut(e){if(e!==t1&&(e||t1))c1(e)},season(e,I1){if(I1!==void 0)T8.treeDay.value=I1},renderShadow(e,I1,K1){if(!S)return;let b1=K1.layers.mask,K2=I1.background,n1=e.autoClear;T8.treeDepth.value=1,K1.layers.set(3),I1.background=null,e.autoClear=!1,e.render(I1,K1),T8.treeDepth.value=0,K1.layers.mask=b1,I1.background=K2,e.autoClear=n1}}}var x6=()=>a2.tier!=="low",N4="2",Z0=new Map;function W4($,J){if(!Z0.has($))Z0.set($,m2($+"facade-layout.json"+f6(J),{tries:3}).catch((X)=>{throw Z0.delete($),X}));return Z0.get($)}var f6=($)=>($?$+"&":"?")+"atlas="+N4;async function h0($,J,X,W){let D=["colour"+X,"mask"+X,...$.includes("tsinghua")?[]:["sky"]],[Y,...V]=await Promise.all([W4($,J),...D.map((Q)=>C8(()=>H8($+"facade-"+Q+".webp"+f6(J),{priority:W}),{tries:3}))]);for(let Q of V)Q.anisotropy=4;return{textures:V,layout:Y}}var b6="orbit-worker.js?v=overview11";async function p0($,J){let X=globalThis.campusWorkers?.pop()||null;if(!X&&typeof Worker==="function")X=new Worker(b6),X.onerror=(K)=>{K.preventDefault?.(),X.failed=!0};let W=await J,D=W.geometryRevision?"?v="+encodeURIComponent(W.geometryRevision):"",Y=$+"campus.bin.gz"+D,V=()=>m2(Y,{read:"blob",options:{cache:"reload"},tries:3}),Q=F3($+"campus-first.bin.gz"),B=m2(Q||Y,{read:"blob",fetcher:G8}).then((K)=>({blob:K}),(K)=>({error:K}));return{catalog:W,geometry:B,appearance:()=>h0($,D,"-preview").then((K)=>({atlas:K,full:!1}),()=>h0($,D,"").then((K)=>({atlas:K,full:!0}))).catch((K)=>{return console.warn("Building appearance",$,K),null}),revision:D,reload:V,full:Q?()=>m2(Y,{read:"blob",tries:3}):null,worker:X}}function B4($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function m0($,J,X,W,D,Y,V,Q,B=()=>""){let{catalog:_,revision:A}=J,K=_.models,I=M6($,_,V,Y,X),N=new Uint8Array(K.length),U=new S1.DataTexture(N,K.length,1,S1.RedFormat,S1.UnsignedByteType);U.needsUpdate=!0;let C=new S1.TextureLoader,L=()=>a2.tier==="low"?1:4,v=C.load("art/3d/materials-preview.webp",X);v.anisotropy=L();let P=new S1.DataTexture(Uint8Array.from(K.flatMap((G)=>[P0[G.id]||0,Math.round(255*B4(B(G.id))),Math.round(255*(G.wallLum??0.5)),255])),K.length,1,S1.RGBAFormat);P.needsUpdate=!0;let E=(G)=>K.flatMap((q)=>q[G]?[...q[G].map((x)=>Math.min(255,Math.round(x*128))),255]:[0,0,0,0]),w=K.flatMap((G)=>G.roofSw!==void 0?[G.roofSw,0,0,255]:[0,0,0,0]),S=new S1.DataTexture(Uint8Array.from([...E("tone"),...E("roofTone"),...w]),K.length,3,S1.RGBAFormat);S.needsUpdate=!0;let k=!1,F=!1,l=K.some((G)=>P0[G.id]),f={...Y,...a5,...I6(K,V),finishes:{value:P},tones:{value:S},masonry:{value:v},masonryReady:{value:0},palette:{value:v},paletteNormal:{value:v},paletteDetail:{value:0},visibility:{value:U},count:{value:K.length},clipLo:{value:Array.from({length:8},()=>new S1.Vector3)},clipHi:{value:Array.from({length:8},()=>new S1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},o=new Float32Array(K.length*8),U1=new Set(X3.flatMap((G)=>G.replaces||[]));for(let[G,q]of K.entries())o.set(q.bounds.slice(0,3),G*8),o[G*8+3]=U1.has(q.id)?1:0,o.set(q.bounds.slice(3).map((x,m)=>Math.max(0.01,x-q.bounds[m])),G*8+4);let N1=new S1.DataTexture(o,2,K.length,S1.RGBAFormat,S1.FloatType);N1.needsUpdate=!0,Object.assign(f,{boxTexture:{value:N1},facadeCrisp:{value:x6()},faceColour:{value:v},faceMask:{value:v},faceSky:{value:v},faceColourPrev:{value:v},faceMaskPrev:{value:v},faceSwap:{value:1},faceSkyWeight:{value:new S1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:v},faceGutter:{value:2},faceAtlas:{value:new S1.Vector2(1,1)}});let c=new Map;N8(()=>{f.facadeCrisp.value=x6(),c.clear(),v.anisotropy=L(),v.needsUpdate=!0,X()});function y(G,q,x){if(Date.now()<(c.get(G)||0))return;c.set(G,1/0),H8(q,{priority:"low",flipY:!0}).then((m)=>{if(p){m.dispose();return}m.anisotropy=L(),x(m),X()},()=>c.set(G,Date.now()+30000))}let u=!1,W1=0;function Z1(G){if(G.value>0)return;let q=performance.now();G.value=0.001;let x=(m)=>{if(p)return;let F1=Math.min(1,Math.max(0,(m-q)/450));if(G.value=Math.max(0.001,1-(1-F1)*(1-F1)*(1-F1)),X(),F1<1)requestAnimationFrame(x)};requestAnimationFrame(x)}function s({textures:[G,q,x],layout:m}){if(f.faceReady.value){if(f.faceColourPrev.value!==v)f.faceColourPrev.value.dispose(),f.faceMaskPrev.value.dispose();if(f.faceColourPrev.value=f.faceColour.value,f.faceMaskPrev.value=f.faceMask.value,f.faceSky.value!==v)f.faceSky.value.dispose();let F1=performance.now(),R1=[f.faceColour.value,f.faceMask.value];f.faceSwap.value=0;let p1=(O2)=>{if(p)return;let s1=Math.min(1,Math.max(0,(O2-F1)/450));if(f.faceSwap.value=1-(1-s1)*(1-s1)*(1-s1),X(),s1<1)return requestAnimationFrame(p1);if(f.faceColourPrev.value===R1[0]){for(let W2 of R1)W2.dispose();f.faceColourPrev.value=f.faceMaskPrev.value=v}};requestAnimationFrame(p1)}if(f.faceRects.value===v){let F1=new Map(m.ids.map((O2,s1)=>[O2,s1])),R1=new Float32Array(K.length*20);for(let[O2,s1]of K.entries()){let W2=F1.get(s1.id);if(W2!==void 0)R1.set(m.rects.slice(W2*20,W2*20+20),O2*20)}let p1=new S1.DataTexture(R1,5,K.length,S1.RGBAFormat,S1.FloatType);p1.needsUpdate=!0,f.faceRects.value=p1,f.faceAtlas.value.set(...m.size),f.faceGutter.value=m.gutter}f.faceColour.value=G,f.faceMask.value=q,f.faceSky.value=x||v,Z1(f.faceReady)}function D1(G,q=!1){let x=G?V.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(q)x.SOLID=1;return new S1.ShaderMaterial({side:S1.DoubleSide,uniforms:f,defines:x,vertexShader:`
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
        ${_6}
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
        ${t5}
        #ifdef FACADES
        ${O6}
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
        }`})}let a=D1(!0),L1=D1(!1),b=D1(!0,!0),H1=D1(!1,!0);z0(L1),z0(H1);let x1=!1,f1=!1,_1=null;function J2(){if(f1||p)return;f1=!0;let G=new S1.BufferGeometry;G.setAttribute("position",new S1.Float32BufferAttribute(new Float32Array(9),3)),G.setAttribute("tint",new S1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),G.setAttribute("owner",new S1.Float32BufferAttribute(new Float32Array(3),1)),G.setAttribute("roofNormal",new S1.Int8BufferAttribute(new Int8Array(12),4,!0));let q=new S1.Group;q.add(new S1.Mesh(G,H1),new S1.Mesh(G,b));for(let x of q.children)x.frustumCulled=!1;s8(q,()=>{if(G.dispose(),p)return;x1=!0,y1(),X()})}let t1=()=>new Set(j1.map((G)=>G.owner));function y1(){if(!x1)return;let G=t1(),q=new Set;for(let R1 of A1.keys())q.add(R1);let x=(R1,p1)=>{let O2=!q.has(R1)&&N[R1]===255,s1=O2&&!G.has(R1)?H1:O2?w1(R1,p1):L1;if(!Array.isArray(s1)&&p1.geometry.groups.length)p1.geometry.clearGroups(),p1.geometry.userData.splitKey=null;if(p1.material!==s1){p1.material=s1;let W2=Array.isArray(s1)?L1:s1;for(let j2 of p1.children)if(j2.material===L1||j2.material===H1)j2.material=W2}};for(let[R1,p1]of e1)x(R1,p1);let m=i1?.requested();if(m!=null&&i1.showing(m))for(let R1 of i1.meshes())x(m,R1);let F1=(R1)=>q.has(R1)||G.has(R1);if(_1)for(let[R1,p1]of X2.entries())c1(p1,_1[R1],F1);if(H)c1(H,null,F1,q.size+G.size)}let t=[b,a];function c1(G,q,x,m){let F1=G.geometry,R1=b,p1=null,O2=q?q.some(x):m>0;if(O2&&!i.size)R1=a;else if(O2){R1=t,p1=[];let s1=(W2,j2)=>{let P2=i.get(W2);if(!P2||!P2[1])return;let L2=p1.at(-1);if(L2&&L2[2]===j2&&L2[0]+L2[1]===P2[0])L2[1]+=P2[1];else p1.push([P2[0],P2[1],j2])};if(q)for(let W2 of q)s1(W2,x(W2)?1:0);else for(let W2 of i.keys())s1(W2,x(W2)?1:0)}if(!p1&&!F1.groups.length){G.material=R1;return}if(F1.clearGroups(),p1)for(let[s1,W2,j2]of p1)F1.addGroup(s1,W2,j2);G.material=R1}function w1(G,q){let x=j1.slice(0,8).filter((p1)=>p1.owner===G).map((p1)=>p1.box),m=x.map((p1)=>p1.join(",")).join(";"),F1=q.geometry,R1=q.userData.split;if(R1?.key!==m){let p1=F1.getAttribute("position").array,O2=F1.index?.array,s1=O2?O2.length:F1.getAttribute("position").count,j2=[],P2=-1,L2=0,s2=(c2)=>{if(P2>=0&&P2<2&&c2>L2)j2.push([L2,c2-L2,P2])};for(let c2=0;c2<s1/3;c2++){let A8=O2?O2[c2*3]*3:c2*9,B8=O2?O2[c2*3+1]*3:c2*9+3,d8=O2?O2[c2*3+2]*3:c2*9+6,e8=!0,n2=!1;for(let f2 of x){let R8=!1,Y3=!0;for(let X8=0;X8<3;X8++){let S8=p1[A8+X8],v8=p1[B8+X8],$3=p1[d8+X8];if(S8<f2[X8]-0.01&&v8<f2[X8]-0.01&&$3<f2[X8]-0.01||S8>f2[X8+3]+0.01&&v8>f2[X8+3]+0.01&&$3>f2[X8+3]+0.01)R8=!0;if(!(Math.min(S8,v8,$3)>f2[X8]+0.01&&Math.max(S8,v8,$3)<f2[X8+3]-0.01))Y3=!1}if(Y3){n2=!0;break}if(!R8)e8=!1}let r1=n2?P2===1?1:2:e8?0:1;if(r1!==P2)s2(c2*3),P2=r1,L2=c2*3}s2(s1);let Z8=[];for(let c2 of j2){let A8=c2[2]===0&&c2[1]<3000?[c2[0],c2[1],1]:c2,B8=Z8.at(-1);if(B8&&B8[2]===A8[2]&&A8[0]-B8[0]-B8[1]<=(A8[2]===1?3000:0))B8[1]=A8[0]+A8[1]-B8[0];else Z8.push([...A8])}R1=q.userData.split={key:m,groups:Z8,materials:R1?.materials||[H1,L1]}}if(F1.userData.splitKey!==m||!F1.groups.length){F1.clearGroups();for(let[p1,O2,s1]of R1.groups)F1.addGroup(p1,O2,s1);F1.userData.splitKey=m}return R1.materials}let V1=new S1.BufferGeometry;V1.setAttribute("position",new S1.Float32BufferAttribute(new Float32Array(9),3)),V1.setAttribute("tint",new S1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),V1.setAttribute("owner",new S1.Float32BufferAttribute(new Float32Array(3),1));let G1=new S1.Mesh(V1,a);G1.frustumCulled=!1,$.add(G1);let M2,Q2=null,I2=0,X2=[],e1=new Map,Z2=new Map,e=new S1.Vector3,I1=new S1.Matrix4,K1=new S1.Frustum,b1=new S1.Frustum,K2=new S1.Frustum,n1=new S1.Matrix4,F2=new S1.Vector3,D2=new S1.Vector2,l1=K.map((G)=>new S1.Box3(new S1.Vector3(...G.bounds.slice(0,3)),new S1.Vector3(...G.bounds.slice(3)))),A2=l1.map((G)=>G.getSize(new S1.Vector3).length()),u2=new Map,M=3,O=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),j=new Set,h=[],n=[],$1=new Set,p=!1,X1=!1,H2=new Float64Array(K.length),d1=new Set,j1=[],q1=new Set;for(let G=0;G<K.length;G++){let q=K[G],x=Math.floor(q.origin[0]/180)+","+Math.floor(q.origin[2]/180);if(!Z2.has(x))Z2.set(x,[]);Z2.get(x).push({index:G,origin:q.origin,count:q.count,offset:q.offset,retint:q.retint,bounds:q.bounds})}function B1(G,q){let x=new S1.BufferGeometry;if(x.setAttribute("position",new S1.BufferAttribute(G.position,3)),x.setAttribute("tint",new S1.BufferAttribute(G.tint,4,!0)),x.setAttribute("owner",new S1.BufferAttribute(G.owner,1)),G.roof)x.setAttribute("roofNormal",new S1.BufferAttribute(G.roof,4,!0));if(G.index)x.setIndex(new S1.BufferAttribute(G.index,1));if(G.box&&G.box[0]<=G.box[3]){let F1=G.box;x.boundingBox=new S1.Box3(new S1.Vector3(F1[0],F1[1],F1[2]),new S1.Vector3(F1[3],F1[4],F1[5])),x.boundingSphere=x.boundingBox.getBoundingSphere(new S1.Sphere)}else E6(x,G.position);let m=new S1.Mesh(x,q);if(m.renderOrder=r8,q===a)m.layers.enable(2),$.add(m);else s8(m,()=>{if(!m.userData.gone)$.add(m),X()});return m}let H=null,R=!1;function z(G,q,x){let m=new S1.BufferGeometry;m.setAttribute("position",new S1.BufferAttribute(G.position,3)),m.setAttribute("tint",new S1.BufferAttribute(G.tint,4,!0)),m.setAttribute("owner",new S1.BufferAttribute(G.owner,1));let F1=G.position;for(let[p1,[O2,s1]]of q.entries()){let W2=new S1.BufferGeometry;for(let L2 of["position","tint","owner"])W2.setAttribute(L2,m.getAttribute(L2));W2.setDrawRange(O2,s1);let j2=W2.boundingBox=new S1.Box3;if(x&&s1)j2.min.fromArray(x,p1*6),j2.max.fromArray(x,p1*6+3);else for(let L2=O2;L2<O2+s1;L2++)j2.expandByPoint(e.set(F1[L2*3],F1[L2*3+1],F1[L2*3+2]));W2.boundingSphere=j2.getBoundingSphere(new S1.Sphere);let P2=new S1.Mesh(W2,a);P2.renderOrder=r8,P2.layers.enable(2),$.add(P2),X2.push(P2)}let R1=[...Z2.values()];if(R1.length===q.length)_1=R1.map((p1)=>p1.map((O2)=>O2.index));if(x){m.boundingBox=new S1.Box3;for(let p1 of X2)m.boundingBox.union(p1.geometry.boundingBox);m.boundingSphere=m.boundingBox.getBoundingSphere(new S1.Sphere)}else m.computeBoundingBox(),m.computeBoundingSphere();H=new S1.Mesh(m,a),H.renderOrder=r8,H.visible=!1,$.add(H);for(let p1 of d1)Y1(p1,!0);for(let p1 of new Set(j1.map((O2)=>O2.owner)))C1(p1)}let g=new Map,i=new Map;function O1(G=(q)=>K[q].count){i.clear();let q=0;for(let x of Z2.values())for(let m of x){let F1=G(m.index);i.set(m.index,[q,F1*3]),q+=F1*3}}O1();function v1(G,q){let[x,m]=i.get(q);G.addUpdateRange(x*3,m*3),G.needsUpdate=!0}function Y1(G,q){if(!H)return;let x=H.geometry.getAttribute("position"),m=x.array,[F1,R1]=i.get(G);if(q&&!g.has(G)){if(!R1)return;g.set(G,m.slice(F1*3,(F1+R1)*3));for(let p1=F1+1;p1<F1+R1;p1++)m.copyWithin(p1*3,F1*3,F1*3+3);v1(x,G)}else if(!q&&g.has(G))m.set(g.get(G),F1*3),g.delete(G),v1(x,G)}let r=new Map;function C1(G){if(!H)return;let q=H.geometry.getAttribute("position"),x=q.array,m=r.get(G);if(m)m.idx.forEach((s1,W2)=>x.set(m.keep.subarray(W2*3,W2*3+3),s1*3)),r.delete(G);let F1=j1.filter((s1)=>s1.owner===G).map((s1)=>s1.box),R1=[],[p1,O2]=i.get(G);if(F1.length)for(let s1=p1;s1<p1+O2;s1+=3){let W2=(x[s1*3]+x[s1*3+3]+x[s1*3+6])/3,j2=(x[s1*3+1]+x[s1*3+4]+x[s1*3+7])/3,P2=(x[s1*3+2]+x[s1*3+5]+x[s1*3+8])/3;if(F1.some((L2)=>W2>L2[0]&&W2<L2[3]&&j2>L2[1]&&j2<L2[4]&&P2>L2[2]&&P2<L2[5]))R1.push(s1,s1+1,s1+2)}if(R1.length){let s1=new Float32Array(R1.length*3);R1.forEach((W2,j2)=>s1.set(x.subarray(W2*3,W2*3+3),j2*3));for(let W2=0;W2<R1.length;W2+=3){let j2=R1[W2]*3;for(let P2 of[R1[W2+1],R1[W2+2]])x.set(x.subarray(j2,j2+3),P2*3)}r.set(G,{idx:R1,keep:s1})}v1(q,G)}let T1=new Set,g1=0,m1=null,A1=new Map,E1=[];function Y2(G){g1=0,E1.length=0,$.updateMatrixWorld();for(let[q,x]of A1){E1.push(l1[q].clone().applyMatrix4($.matrixWorld));let m=Math.min(1,L3(x,G,x.duration||200)/(x.duration||200));if(N[q]=Math.round(x.from+(x.to-x.from)*m),m===1){if(A1.delete(q),!x.to&&e1.has(q))e1.get(q).visible=!1;x.done?.()}}if(U.needsUpdate=!0,y1(),X.damage)X.damage(E1);else X();if(A1.size)g1=requestAnimationFrame(Y2)}function S2(G,q,x=0){if(d1.has(G))return;let m=q?255:0;if(A1.get(G)?.to===m||!A1.has(G)&&N[G]===m)return;if(x&&!m){if(A1.delete(G),N[G]=0,U.needsUpdate=!0,y1(),x>1)X();return}if(A1.set(G,{from:N[G],to:m,start:performance.now(),duration:200}),y1(),!g1)g1=requestAnimationFrame(Y2)}function E2(){y1();for(let G of T1){let q=e1.get(G);if(q)q.visible=!i1.showing(G);let x=q||i1.showing(G)?255:0;S2(G,x!==0)}X()}let i1=U6(K,A,(G)=>B1(G,L1),(G)=>{G.userData.gone=!0,$.remove(G),G.geometry.dispose()},E2);function _2(G){let q=e1.get(G);if(!q)return;q.userData.gone=!0,$.remove(q),q.geometry.dispose();for(let x of q.children)x.geometry.dispose();e1.delete(G),N[G]=0,U.needsUpdate=!0}let B2=(G)=>x2().midModels&&K[G].mid||0,T2=(G)=>B2(G)||K[G].detail;function $2(){if(!Q()||!X1||p)return;while(j.size<M){let G=(m)=>!e1.has(m)&&!$1.has(m)&&!j.has(m),q=h.find(G)??n.find(G);if(q===void 0)return;j.add(q);let x=K[q];M2.postMessage({key:q,url:V+"models/"+x.file+(B2(q)?".mid.bin.gz?v="+_.midRevision:".bin.gz"+A),roofs:!0,glazing:!0,groups:[[{index:q,origin:x.origin,offset:0,count:T2(q),retint:x.retint}]]})}}function U2(G){if(p||X1)return;if(++I2>=3){console.error(V+"campus.bin.gz",G),D();return}J.full=null,console.warn("Retrying overview",V,G),setTimeout(()=>{if(p)return;J.reload().then((q)=>{Q2={...Q2,compressed:q},M2.postMessage(Q2)},(q)=>{console.error(V+"campus.bin.gz",q),D()})},K0(I2))}function C2(){if(J.worker?.failed)J.worker.terminate();M2=J.worker&&!J.worker.failed?J.worker:new Worker(b6),J.worker=null,M2.onmessage=W8,M2.onerror=(G)=>{if(G.preventDefault?.(),M2.terminate(),p)return;if(++i2>=3){console.error("Geometry worker",V,G.message),D();return}setTimeout(()=>{if(p)return;if(C2(),j.clear(),!X1&&Q2)M2.postMessage(Q2);else $2();if(v2&&!l2)M3.then(J8)},K0(i2))}}let i2=0;function W8({data:G}){if(p)return;if(G.error){if(G.key==="base"){U2(G.error);return}if(G.key==="full"){y8(G.error);return}let q=G.key,x=(u2.get(q)||0)+1;if(u2.set(q,x),$1.add(q),j.delete(q),x<3)setTimeout(()=>{$1.delete(q),$2()},x*1200);$2();return}if(G.batch){if(G.key==="base")$.remove(G1),V1.dispose();if(G.key==="full"){u8(G);return}if(G.key==="base"&&G.counts)O1((q)=>G.counts[q]);if(G.key==="base"&&G.ranges)z(G.batch,G.ranges,G.boxes);else if(G.key==="base"){let q=B1(G.batch,a);X2.push(q)}else if(h.includes(G.key)||n.includes(G.key)){let q=h.includes(G.key),x=B1(G.batch,L1);if(e1.set(G.key,x),x.visible=q&&!i1.showing(G.key),q)S2(G.key,!0);let m=A6(K[G.key],G.key,V);if(m){let F1=new S1.Mesh(m,L1);F1.renderOrder=r8,x.add(F1)}y1()}X()}if(G.done){if(G.key==="full")return;if(G.key==="base"){if(!X1)X1=!0,W(),J2();if(J.full&&!v2)v2=!0,M3.then(J8)}else j.delete(G.key);$2()}}let v2=!1,l2=!1,p2=0;function J8(){if(p)return;J.full().then((G)=>{if(!p)M2.postMessage({key:"full",compressed:G,groups:[...Z2.values()],merged:!0})},y8)}function y8(G){if(p)return;if(++p2<3)setTimeout(J8,K0(p2));else console.warn("Full overview",V,G?.message||G)}function u8({batch:G,ranges:q,boxes:x}){if(p||!G||l2)return;l2=!0;for(let m of X2)$.remove(m),m.geometry.dispose();if(X2.length=0,H)$.remove(H),H.geometry.dispose(),H=null;g.clear(),r.clear(),O1(),z(G,q,x),H.visible=R;for(let m of X2)m.visible=!R;y1(),X()}C2(),J.geometry.then(({blob:G,error:q})=>{if(q){console.error("Overview geometry",V,q),D();return}Q2={key:"base",compressed:G,groups:[...Z2.values()],merged:!0},M2.postMessage(Q2)});let e2=l1.reduce((G,q)=>G.union(q),new S1.Box3),c8=null;function h8(){return c8??=J.appearance().then((G)=>{if(!G||p)return;if(u){for(let q of G.atlas.textures)q.dispose();return}s(G.atlas),u=G.full,X()}),c8}J.geometry=null;let t8=!1;function J1(){if(t8||!m1||p)return;t8=!0,queueMicrotask(()=>{if(t8=!1,!p)M1.update(...m1)})}let M1={inView(G){return G.updateMatrixWorld(),K1.setFromProjectionMatrix(I1.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse)),K1.intersectsBox(e2)},requestAppearance:h8,surfaces(){return H?{position:H.geometry.getAttribute("position").array,owner:H.geometry.getAttribute("owner").array,models:K}:null},setWide(G){if(R=G,!H||H.visible===G)return;H.visible=G;for(let q of X2)q.visible=!G},shadowPass(G){if(!H)return;if(R){if(G)H.layers.enable(2);else H.layers.disable(2);return}H.visible=G;for(let q of X2)q.visible=!G;if(G)H.layers.enable(2);else H.layers.disable(2)},update(G,q,x,m){if(m1=[G,q,x,m],I1.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),K1.setFromProjectionMatrix(I1),!c8&&K1.intersectsBox(e2))l3.then(h8);let F1=x/Math.max(1,q.clientHeight);if(X1&&F1<1.5)I(K1);if(e.copy(F2).project(G),F2.copy(G.position),Math.hypot(e.x,e.y)<2)D2.set(-e.x,-e.y);else D2.set(0,0);if(D2.lengthSq()>0.000001)D2.normalize();n1.makeScale(0.5555555555555556,0.5555555555555556,1),n1.elements[12]=-D2.x*0.35,n1.elements[13]=-D2.y*0.35,b1.setFromProjectionMatrix(n1.multiply(I1));let R1=[],p1=[];for(let r1=0;r1<K.length;r1++){let f2=K[r1];if(d1.has(r1)||q1.has(r1)||!b1.intersectsBox(l1[r1]))continue;let R8=A2[r1]*q.clientHeight/x,Y3=T1.has(r1),X8=f2.id===m;if(R8<(Y3?58:62)&&!X8)continue;e.fromArray(f2.origin).project(G);let S8=Math.hypot(e.x,e.y);if(!K1.intersectsBox(l1[r1])){p1.push([R8/(1+0.8*S8)*(1+0.6*Math.max(0,(e.x*D2.x+e.y*D2.y)/Math.max(S8,0.001))),r1]);continue}R1.push([X8?1/0:R8,r1,Y3])}R1.sort((r1,f2)=>f2[0]-r1[0]),p1.sort((r1,f2)=>f2[0]-r1[0]);let{triangleBudget:O2,nearModels:s1,textureSize:W2}=x2(),j2=W2>=1024;h=[];let P2=0;if(O)R1.length=p1.length=0;for(let[,r1]of R1){if(h.length&&(P2+T2(r1)>O2||h.length>=s1))continue;h.push(r1),P2+=T2(r1)}n=[];let L2=0;for(let[,r1]of p1){if(n.length>=s1/2||L2+T2(r1)>O2*0.5)break;n.push(r1),L2+=T2(r1)}let s2=new Set(h);if(T1=s2,j2&&X1&&!u&&Date.now()>=W1)W1=1/0,C3.then(()=>h0(V,A,"","low")).then((r1)=>{if(p)return;s(r1),u=!0,X()}).catch(()=>{W1=Date.now()+30000});if(X1&&!F)F=!0,C3.then(()=>{if(p)return;let r1=r5();if(r1.albedo!=="materials-preview")y(r1.albedo,"art/3d/"+r1.albedo+".webp",(f2)=>{f.palette.value=f2});if(r1.normal)y(r1.normal,"art/3d/"+r1.normal+".webp",(f2)=>{f.paletteNormal.value=f2,Z1(f.paletteDetail)})});if(X1&&l&&!f.masonryReady.value&&!k)k=!0,C3.then(()=>s3("campus-masonry")).then((r1)=>{if(p)return;f.masonry.value=r1,Z1(f.masonryReady),X()}).catch(()=>{}).finally(()=>{k=!1});let Z8=null,c2=1/0;if(F1<0.125)for(let r1 of h){if(!K[r1].parts)continue;e.fromArray(K[r1].origin).project(G);let f2=K[r1].id===m?0:Math.hypot(e.x,e.y)*(i1.showing(r1)?0.8:1);if(f2<0.9&&f2<c2)c2=f2,Z8=r1}i1.update(Z8);let A8=performance.now(),B8=new Set(n);for(let r1 of h)H2[r1]=A8;let d8=[...e1.keys()].filter((r1)=>!s2.has(r1)&&!A1.has(r1)).sort((r1,f2)=>B8.has(f2)-B8.has(r1)||H2[f2]-H2[r1]),e8=0,n2=O2*(a2.tier==="low"?0.6:1);for(let r1 of d8)if((e8+=T2(r1))>n2)_2(r1);n1.makeScale(0.7407407407407407,0.7407407407407407,1),K2.setFromProjectionMatrix(n1.multiply(I1));for(let[r1,f2]of e1){let R8=s2.has(r1)||K1.intersectsBox(l1[r1])?0:K2.intersectsBox(l1[r1])?2:1;S2(r1,s2.has(r1),R8),f2.visible=(s2.has(r1)||N[r1]>0)&&!i1.showing(r1)}$2()},inspect(G){let q=K.findIndex((x)=>x.id===G);return{index:q,replaced:d1.has(q),mask:N[q],near:e1.has(q),nearVisible:e1.get(q)?.visible,parts:i1.showing(q),partMeshes:i1.meshes().length,desired:h.includes(q),ahead:n.includes(q),pending:[...j]}},debugLevel(G){for(let[q,x]of e1)N[q]=G===null?T1.has(q)?255:0:G,x.visible=N[q]>0&&!i1.showing(q);A1.clear(),U.needsUpdate=!0,y1(),X()},streaming(){let G=(q)=>[...q].map((x)=>K[x].id);return{atlas:u?"full":f.faceReady.value>0?"preview":"none",desired:G(h),ahead:G(n),near:G(e1.keys()),pending:G(j),failed:G($1),triangles:h.reduce((q,x)=>q+T2(x),0),inView:K.map((q,x)=>[q.id,b1.intersectsBox(l1[x]),K1.intersectsBox(l1[x]),Math.round(A2[x]*m1[1].clientHeight/m1[2]),T2(x),N[x],d1.has(x),q.file,q.bounds.map((m)=>Math.round(m))]).filter((q)=>q[2]).map((q)=>q.join("|"))}},level(G){let q=K.findIndex((x)=>x.id===G);if(q<0||d1.has(q)||A1.has(q)||i1.showing(q)||i1.requested()===q)return null;return N[q]===255&&e1.get(q)?.visible?"near":N[q]===0?"far":null},yieldTo(G){let q=K.findIndex((x)=>x.id===G);if(q<0||q1.has(q))return;q1.add(q),J1()},replace(G,q,x=0){let m=K.findIndex((R1)=>R1.id===G);if(m<0)return!1;q1.delete(m);let F1=q&&x?M1.level(G):null;if(F1){if(d1.add(m),h=h.filter((R1)=>R1!==m),T1.delete(m),F1==="far")_2(m);if(F1==="near")Y1(m,!0),A1.set(m,{from:255,to:0,start:performance.now(),duration:x,done:()=>{if(d1.has(m))_2(m),N[m]=255,U.needsUpdate=!0,y1()}});else A1.set(m,{from:0,to:255,start:performance.now(),duration:x,done:()=>{if(d1.has(m))Y1(m,!0),y1()}});if(y1(),!g1)g1=requestAnimationFrame(Y2);return X(),J1(),!0}if(q){if(d1.add(m),A1.delete(m),h=h.filter((R1)=>R1!==m),T1.delete(m),_2(m),N[m]=255,i1.showing(m)||i1.requested()===m)i1.update(null);Y1(m,!0)}else d1.delete(m),A1.delete(m),N[m]=0,Y1(m,!1);return U.needsUpdate=!0,y1(),X(),J1(),!0},clip(G,q,x){let m=K.findIndex((F1)=>F1.id===G);if(m<0)return!1;if(j1=j1.filter((F1)=>F1.owner!==m||!q.includes(F1.box)),x)for(let F1 of q)j1.push({owner:m,box:F1});if(j1.length>8)console.warn("Too many clip boxes",j1.length);return j1.slice(0,8).forEach((F1,R1)=>{f.clipLo.value[R1].fromArray(F1.box,0),f.clipHi.value[R1].fromArray(F1.box,3),f.clipOwner.value[R1]=F1.owner}),f.clipCount.value=Math.min(8,j1.length),C1(m),y1(),X(),!0},pick(G){let q=G.intersectObjects([...e1.values()].filter((x)=>x.visible).concat(i1.meshes(),X2),!1);for(let x of q){let m=x.object.geometry.getAttribute("owner").getX(x.face.a);if((x.object===H||X2.includes(x.object))&&N[m])continue;return{id:K[m].id,distance:x.distance}}}};return M1}function y6($,J,X,W,D){let Y=Math.ceil(2*W/1.5),V=J-W,Q=X-W,B=new Float32Array(Y*Y).fill(-1e4),_=new Float32Array(Y*Y).fill(-1e4),A=new Float32Array(Y*Y).fill(1e4),K=(N,U)=>[Math.floor((N-V)/1.5),Math.floor((U-Q)/1.5)],I=(N,U,C,L,v,P)=>{let[E,w]=K(N,U),[S,k]=K(C,L);for(let F=Math.max(0,w);F<=Math.min(Y-1,k);F++)for(let l=Math.max(0,E);l<=Math.min(Y-1,S);l++){if(P&&!P(V+(l+0.5)*1.5,Q+(F+0.5)*1.5))continue;let f=F*Y+l;if(v>B[f])B[f]=v}};for(let{position:N,owner:U,models:C}of $.meshes){let L=new Uint8Array(C.length);C.forEach((v,P)=>{if(D.has(v.id))L[P]=1});for(let v=0;v+8<N.length;v+=9){let P=N[v],E=N[v+2],w=N[v+3],S=N[v+5],k=N[v+6],F=N[v+8],l=Math.min(P,w,k),f=Math.max(P,w,k),o=Math.min(E,S,F),U1=Math.max(E,S,F);if(f<V||l>V+Y*1.5||U1<Q||o>Q+Y*1.5)continue;if(L[U[v/3]])continue;let N1=(w-P)*(F-E)-(k-P)*(S-E);if(Math.abs(N1)<0.0001)continue;let c=Math.max(N[v+1],N[v+4],N[v+7]);if(f-l<1.5&&U1-o<1.5){I(l,o,f,U1,c);continue}let y=Math.sign(N1);I(l,o,f,U1,c,(u,W1)=>y*((w-P)*(W1-E)-(u-P)*(S-E))>=-0.6&&y*((k-w)*(W1-S)-(u-w)*(F-S))>=-0.6&&y*((P-k)*(W1-F)-(u-k)*(E-F))>=-0.6)}}for(let{id:N,bounds:U}of $.boxes||[]){if(D.has(N))continue;let C=(U[3]-U[0])*0.08,L=(U[5]-U[2])*0.08;I(U[0]+C,U[2]+L,U[3]-C,U[5]-L,U[4])}for(let[N,U,C,L,v]of $.trees||[]){if(Math.abs(N-J)>W+v||Math.abs(U-X)>W+v)continue;let[P,E]=K(N-v,U-v),[w,S]=K(N+v,U+v);for(let k=Math.max(0,E);k<=Math.min(Y-1,S);k++)for(let F=Math.max(0,P);F<=Math.min(Y-1,w);F++){let l=V+(F+0.5)*1.5-N,f=Q+(k+0.5)*1.5-U;if(l*l+f*f>v*v)continue;let o=k*Y+F;_[o]=Math.max(_[o],C),A[o]=Math.min(A[o],L)}}return{n:Y,x0:V,z0:Q,solid:B,crown:_,crownLow:A}}function z3($,J,X,W,D=!0,Y=null){let V=Math.PI/180,Q=Math.cos(W*V),B=[Math.sin(X*V)*Q,Math.sin(W*V),Math.cos(X*V)*Q],[_,A,K,I,N,U]=J,C=Math.max(1,N-A),L=[],v=(N1,c,y,u,W1,Z1)=>{let s=N1*B[0]+c*B[2];if(s<0.12)return;for(let D1=0;D1<5;D1++)for(let[a,L1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let b=(D1+0.5)/5,H1=Math.min(1.5,C*0.3);L.push([y+(W1-y)*b+N1*0.6,A+H1+(C-H1)*a*0.9,u+(Z1-u)*b+c*0.6,s*L1])}};v(0,1,_,U,I,U),v(0,-1,_,K,I,K),v(1,0,I,K,I,U),v(-1,0,_,K,_,U);for(let N1=0;N1<3;N1++)for(let c=0;c<3;c++)L.push([_+(I-_)*(N1+0.5)/3,N+0.3,K+(U-K)*(c+0.5)/3,0.35]);if(Y)for(let N1 of[-3,0,3])for(let c of[1.2,3.5,Math.min(C,8)]){let y=Y[0]+B[2]*N1+B[0]*0.8,u=Y[1]-B[0]*N1+B[2]*0.8;L.push([y,A+c,u,3])}let{n:P,x0:E,z0:w,solid:S,crown:k,crownLow:F}=$,l=-1e4;for(let N1=0;N1<S.length;N1++){if(S[N1]>l)l=S[N1];if(k[N1]>l)l=k[N1]}let f=1.0499999999999998/Math.max(0.2,Math.hypot(B[0],B[2])),o=0,U1=0;for(let[N1,c,y,u]of L){let W1=0;for(let Z1=f;;Z1+=f){let s=N1+B[0]*Z1,D1=c+B[1]*Z1,a=y+B[2]*Z1;if(D1>l)break;let L1=Math.floor((s-E)/1.5),b=Math.floor((a-w)/1.5);if(L1<0||b<0||L1>=P||b>=P)break;let H1=b*P+L1;if(D1<S[H1]+2){W1=1;break}if(D&&D1<k[H1]&&D1>F[H1]){if(W1+=0.3,W1>=1){W1=1;break}}}o+=W1*u,U1+=u}return U1?o/U1:0}var X0=35,Y0=20,c0=14,d0=24;function u6($,J,X,W,{turn:D=!0,maxPitch:Y=X0,turnLimit:V=45,trees:Q=!0,entrance:B=null}={}){let _=D?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((I)=>Math.abs(I)<=V):[0],A=[W];for(let I=Math.ceil((W+1)/5)*5;I<=Y;I+=5)A.push(I);let K={azimuth:X,pitch:W,hidden:z3($,J,X,W,Q,B),cost:0};if(K.cost=K.hidden,K.hidden<0.08)return K;for(let I of _)for(let N of A){if(!I&&N===W)continue;let U=z3($,J,X+I,N,Q,B),C=U+0.0045*Math.abs(I)+0.006*(N-W);if(C<K.cost)K={azimuth:X+I,pitch:N,hidden:U,cost:C}}return K}function h6($,J,X,{entrance:W=null,aspect:D=1,free:Y=1,shift:V=0,low:Q=0.22,extent:B=0,least:_=22,wall:A=0,roof:K=1,over:I=K}={}){let N=J*Math.PI/180,U=X*Math.PI/180,C=Math.sin(N),L=Math.cos(N),v=Math.cos(N),P=-Math.sin(N),E=($[0]+$[3])/2,w=($[2]+$[5])/2,S=($[3]-$[0])/2,k=($[5]-$[2])/2,F=E,l=w;if(W)[F,l]=W;else if(Math.max(S,k)>10.5){let f1=0.92*Math.min(Math.abs(C)>0.001?S/Math.abs(C):1e9,Math.abs(L)>0.001?k/Math.abs(L):1e9);F=E+C*f1,l=w+L*f1}let f=0,o=0,U1=0;for(let f1 of[$[0],$[3]])for(let _1 of[$[2],$[5]])for(let J2 of[$[1],$[4]]){let t1=f1-F,y1=_1-l,t=t1*v+y1*P;f=Math.min(f,t),o=Math.max(o,t),U1=Math.max(U1,-(t1*C+y1*L)*Math.sin(U)+(J2-$[1])*Math.cos(U))}let c=1.08*Math.min(o-f,W?90:1e9)/Math.max(D,0.8),y=U1/((0.47+Q)*Y),u=B||Math.max(_,c,Math.min(y,1.5*Math.max(c,40)*Math.max(1,0.75/Y))),W1=(A||$[4]-$[1])*Math.cos(U),Z1=Math.max(0,U1-W1),s=V-Q*Y,D1=(f1)=>Math.max(0,(0.5-s)*f1-W1)/f1,L1=[((f1)=>Math.min(Z1/f1,D1(f1)))(u),D1(u)];if(L1[0]>I){if(u=Math.max(_,Math.min(u,W1/Math.max(0.05,0.5-s-K))),D1(u)>K)s=Math.min(V+0.08,0.5-K-W1/u)}let b=u*D,H1=Math.max(-b/6,Math.min(b/6,(f+o)/2)),x1=-s*u/Math.max(0.2,Math.sin(U));return{target:[F-C*x1+v*H1,$[1],l-L*x1+P*H1],extent:u,entrance:[F,l],width:o-f,roof:[...L1,D1(u)]}}import*as d2 from"three";function p6([$,J,X,W,D,Y],V){let Q=-W,B=X,_=V($,J),A=D/2,K=Math.max(2,Math.round(D/3.6)),I=[];for(let N=0;N<=K;N++){let U=-A+0.15+(D-0.3)*N/K;for(let C of[-1,1]){let L=C*(Y/2-0.25),v=$+X*U+Q*L,P=J+W*U+B*L;I.push([v,Math.min(_,V(v,P)-0.03),P,U,L])}}return I}var m6={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},k3=48,N3=0.9,Q0=1.12,M4=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],c6=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],U4=[0.25,0.2,0.06,0.24,0.28,0.1],l0={...z1,bikeExtras:{value:1},bikeScale:{value:0.05}},G4=`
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
}`,D4=`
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
}`;function I4(){let $=[],J=[],X=[],W=[];function D(N,U,C,L,v,P,E){let w=[N,U,C,L];for(let S of[0,1,2,0,2,3])$.push(...w[S]),J.push(...v),W.push(P),X.push(...E?E[S]:[0,0])}D([-N3,0,0],[N3,0,0],[N3,Q0,0],[-N3,Q0,0],[0,0,1],0,[[-N3,0],[N3,0],[N3,Q0],[-N3,Q0]]);let Y=0.31,V=1.01;D([Y-0.02,V,-0.28],[Y+0.02,V,-0.28],[Y+0.02,V,0.28],[Y-0.02,V,0.28],[0,1,0],1),D([Y+0.02,V-0.025,-0.28],[Y+0.02,V-0.025,0.28],[Y+0.02,V+0.005,0.28],[Y+0.02,V+0.005,-0.28],[1,0,0],1),D([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let Q=0.47,B=0.79,_=0.8,A=0.99,K=0.17;D([Q,_,-K],[B,_,-K],[B,A,-K],[Q,A,-K],[0,0,-1],3),D([B,_,K],[Q,_,K],[Q,A,K],[B,A,K],[0,0,1],3),D([B,_,-K],[B,_,K],[B,A,K],[B,A,-K],[1,0,0],3),D([Q,_,K],[Q,_,-K],[Q,A,-K],[Q,A,K],[-1,0,0],3),D([Q,_,-K],[Q,_,K],[B,_,K],[B,_,-K],[0,1,0],3);let I=new d2.InstancedBufferGeometry;return I.setAttribute("position",new d2.Float32BufferAttribute($,3)),I.setAttribute("normal",new d2.Float32BufferAttribute(J,3)),I.setAttribute("uv",new d2.Float32BufferAttribute(X,2)),I.setAttribute("part",new d2.Float32BufferAttribute(W,1)),I}function _4($,J){let X=[],W=[],D=[],Y=[0.3,0.72,0.74],V=[0.17,0.55,0.47];for(let[B,_,A,K,I,N]of $){let U=-K,C=A,L=J(B,_),E=(N1,c,y)=>[B+A*N1+U*c,L+y,_+K*N1+C*c],w=(N1)=>2.3+0.55*Math.cos(Math.PI*N1/N),S=(N1,c,y,u)=>{let W1=[c[0]-N1[0],c[1]-N1[1],c[2]-N1[2]],Z1=[y[0]-N1[0],y[1]-N1[1],y[2]-N1[2]],s=[W1[1]*Z1[2]-W1[2]*Z1[1],W1[2]*Z1[0]-W1[0]*Z1[2],W1[0]*Z1[1]-W1[1]*Z1[0]],D1=Math.hypot(...s)||1;if(s[1]<0)s.forEach((a,L1)=>s[L1]=-s[L1]);for(let a of[N1,c,y])X.push(...a),W.push(...u),D.push(s[0]/D1,s[1]/D1,s[2]/D1)},k=(N1,c,y,u,W1)=>{S(N1,c,y,W1),S(N1,y,u,W1)},F=I/2,l=6,f=[...Array(7)].map((N1,c)=>-N/2+N*c/6);for(let N1=0;N1<6;N1++){let[c,y]=[f[N1],f[N1+1]];k(E(-F,c,w(c)),E(F,c,w(c)),E(F,y,w(y)),E(-F,y,w(y)),Y)}let o=Math.max(2,Math.round(I/3.6)),U1=p6([B,_,A,K,I,N],J);for(let N1=0;N1<=o;N1++){let c=-F+0.15+(I-0.3)*N1/o;for(let y of[0,1]){let[,u,,,W1]=U1[2*N1+y],Z1=u-L;k(E(c-0.045,W1,Z1),E(c+0.045,W1,Z1),E(c+0.045,W1,w(W1)),E(c-0.045,W1,w(W1)),V),k(E(c,W1-0.045,Z1),E(c,W1+0.045,Z1),E(c,W1+0.045,w(W1)),E(c,W1-0.045,w(W1)),V)}for(let y=0;y<6;y++){let[u,W1]=[f[y],f[y+1]];k(E(c-0.04,u,w(u)-0.12),E(c+0.04,u,w(u)-0.12),E(c+0.04,W1,w(W1)-0.12),E(c-0.04,W1,w(W1)-0.12),V)}}for(let N1 of[-1,1]){let c=N1*(N/2-0.25);k(E(-F,c,w(c)-0.2),E(F,c,w(c)-0.2),E(F,c,w(c)-0.02),E(-F,c,w(c)-0.02),V)}}let Q=new d2.BufferGeometry;return Q.setAttribute("position",new d2.Float32BufferAttribute(X,3)),Q.setAttribute("color",new d2.Float32BufferAttribute(W,3)),Q.setAttribute("normal",new d2.Float32BufferAttribute(D,3)),Q.computeBoundingSphere(),Q}var O4=()=>new d2.ShaderMaterial({uniforms:z1,vertexColors:!0,side:d2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${K8}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function H0($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function d6($,J,X,W){let D=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",Y=new d2.Group;Y.name="street-life",$.add(Y);let V=null,Q=!1,B=null,_=null,A=null,K=null,I=!1,N=null,U="",C=()=>D?null:m6[a2.tier];function L(){if(Q||V||!C())return;Q=!0,fetch("art/environment/street-life.json").then((S)=>{if(!S.ok)throw Error("street-life");return S.json()}).then((S)=>{if(V=S,v(),N)w(...N)}).catch((S)=>{Q=!1,console.warn("Street life",S)})}function v(){let S=[],k=[],F=[],l=[],f=[];for(let[y,u,W1,Z1,s,D1,a,L1,b]of V.rows){let H1=U4[D1]??0.25;for(let x1=0;x1<s;x1++){let f1=H0(L1*31.7+x1*7.13+y*0.01);if(f1>a)continue;let _1=H0(f1*91.3+x1),J2=H0(_1*57.1+L1),t1=y+W1*x1*V.pitch+(J2-0.5)*0.08,y1=u+Z1*x1*V.pitch,t=b+(_1-0.5)*0.32+(J2<0.08?Math.PI:0),c1=(_1-0.5)*0.24,w1=t1+Math.cos(b)*c1,V1=y1+Math.sin(b)*c1;S.push(w1),k.push(V1),F.push(X(w1,V1)),l.push(t);let G1=H0(L1*3.1+Math.floor(x1/6)*17.7),M2=G1<H1,Q2=M2?M4[Math.floor(G1/H1*3)%3]:c6[Math.floor(_1*c6.length*0.999)];f.push(Math.round(Q2[0]*255),Math.round(Q2[1]*255),Math.round(Q2[2]*255),M2||_1>0.62?255:0)}}B={px:Float32Array.from(S),pz:Float32Array.from(k),py:Float32Array.from(F),yaw:Float32Array.from(l),colour:Uint8Array.from(f),count:S.length},_=new Map;for(let y=0;y<B.count;y++){let u=Math.floor(B.px[y]/k3)+","+Math.floor(B.pz[y]/k3);if(!_.has(u))_.set(u,[]);_.get(u).push(y)}let o=I4(),U1=m6.high.count,N1=new d2.InstancedBufferAttribute(new Float32Array(U1*4),4),c=new d2.InstancedBufferAttribute(new Uint8Array(U1*4),4,!0);if(N1.setUsage(d2.DynamicDrawUsage),c.setUsage(d2.DynamicDrawUsage),o.setAttribute("iPose",N1),o.setAttribute("iColor",c),o.instanceCount=0,A=new d2.Mesh(o,new d2.ShaderMaterial({uniforms:l0,vertexShader:G4,fragmentShader:D4,side:d2.DoubleSide})),A.frustumCulled=!1,A.visible=!1,Y.add(A),V.sheds.length)K=new d2.Mesh(_4(V.sheds,X),O4()),K.layers.enable(2),Y.add(K);E()}function P(S){if(!V||I===S)return;I=S;for(let k of V.hide)for(let F of J)if(F.architecture?.replace(k,S))break}function E(){let S=C();if(K)K.visible=!!S;if(P(!!S),!S&&A)A.visible=!1;U="",W()}function w(S,k){N=[S.clone(),k];let F=C();if(!F){if(A?.visible)A.visible=!1,W();return}if(!V){L();return}let l=k/Math.max(320,innerHeight);if(l0.bikeScale.value=l,k>F.span||l>0.12){if(A.visible)A.visible=!1,W();return}l0.bikeExtras.value=F.extras&&k<260?1:0;let f=k*1.35+20,o=f*0.2,U1=[Math.round(S.x/o),Math.round(S.z/o),Math.round(Math.log2(k)*4),F.count].join("/");if(U1===U){if(!A.visible)A.visible=!0,W();return}U=U1;let N1=[],c=Math.floor((S.x-f)/k3),y=Math.floor((S.x+f)/k3),u=Math.floor((S.z-f)/k3),W1=Math.floor((S.z+f)/k3);for(let L1=c;L1<=y;L1++)for(let b=u;b<=W1;b++){let H1=_.get(L1+","+b);if(!H1)continue;for(let x1 of H1){let f1=Math.hypot(B.px[x1]-S.x,B.pz[x1]-S.z);if(f1<f)N1.push(f1,x1)}}let Z1=[];for(let L1=0;L1<N1.length;L1+=2)Z1.push(L1);if(Z1.length>F.count)Z1=Z1.sort((L1,b)=>N1[L1]-N1[b]).slice(0,F.count);let s=A.geometry,D1=s.attributes.iPose,a=s.attributes.iColor;Z1.forEach((L1,b)=>{let H1=N1[L1+1];D1.array.set([B.px[H1],B.py[H1],B.pz[H1],B.yaw[H1]],b*4),a.array.set(B.colour.subarray(H1*4,H1*4+4),b*4)}),s.instanceCount=Z1.length,D1.clearUpdateRanges(),a.clearUpdateRanges(),D1.addUpdateRange(0,Z1.length*4),a.addUpdateRange(0,Z1.length*4),D1.needsUpdate=a.needsUpdate=!0,A.visible=Z1.length>0,W()}return N8(()=>{if(V)E();else L();if(N)w(...N)}),L(),{group:Y,update:w,stats:()=>({loaded:!!V,bikes:B?.count||0,shown:A?.visible?A.geometry.instanceCount:0,sheds:V?.sheds.length||0})}}async function KJ($,J,X,W){let D=()=>$.isConnected,Y=(Z)=>$.querySelector("#"+Z),V=Y("orbit-status"),Q=Y("view"),B=Y("view")?.querySelector(".sky-wash"),_=Y("orbit-canvas"),A=Y("place"),K=G2.MathUtils.clamp,I=G2.MathUtils.degToRad,N=G2.MathUtils.radToDeg,U={clientWidth:0,clientHeight:0};function C(){U.clientWidth=Q.clientWidth,U.clientHeight=Q.clientHeight}C();let L=new URLSearchParams(location.search).get("pixel")==="1",v=window.CAMPUS,P=new Map([...window.PKU_BUILDINGS,...v.landscapes,...v.places].map((Z)=>[Z.id,Z])),E=new G2.Raycaster,w=new G2.Vector2,S,k=()=>sessionStorage;function F(){let Z=document.createElement("canvas").getContext("webgl2");return Z?.getExtension("WEBGL_lose_context")?.loseContext(),Boolean(Z)}function l(Z){X?.(!1,Z)}let f=(Z)=>C8(Z,{tries:2,onRetry:(T,d)=>console.warn("Retrying map data",d,T?.message||T)}),o=m2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:G8}),U1=[p0("art/3d/",o),f(()=>L0()),m2("data/heritage-trees.json",{fetcher:G8}),m2("data/map-names.json",{fetcher:G8}),f(()=>L0("art/tsinghua/")),p0("art/tsinghua/",b3("catalog")),b3("places"),m2("art/environment/scene.json?v=20261203s",{fetcher:G8}),m2("art/environment/water-tiles.json",{fetcher:G8}),f(()=>X6())],N1=0,[c,y,u,W1,Z1,s,D1,a,L1,b]=await Promise.all(U1.map((Z)=>Z.then((T)=>{return W?.(30+Math.round(36*++N1/U1.length),"正在载入地形与道路"),T})));Promise.all([c.geometry,s.geometry]).then(k5);let H1=c.catalog,x1=s.catalog,f1=(Z,T)=>Z>=y.info.bounds[0]&&T>=y.info.bounds[1]&&Z<=y.info.bounds[2]&&T<=y.info.bounds[3],_1={...y,info:{...y.info,labels:[...y.info.labels,...Z1.info.labels]},height:(Z,T)=>f1(Z,T)?y.height(Z,T):Z1.height(Z,T),set:(Z,T)=>{y.set(Z,T),Z1.set(Z,T)}},J2=new Set(x1.models.filter((Z)=>Z.outside).map((Z)=>Z.id));for(let Z of D1)if(!P.has(Z.id)&&!J2.has(Z.id))P.set(Z.id,{...Z,campus:"thu"});for(let Z of W1){let T=P.get(Z.id);P.set(Z.id,{...T,...Z,name:Z.guide?Z.name:T?.name||Z.name,aliases:[...new Set([...Z.aliases||[],Z.name,T?.name].filter(Boolean))]})}t6(P),P.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let t1={...a6,...r6(H1)};H1.models=H1.models.filter((Z)=>!t1[Z.id]);for(let Z of Object.keys(t1))P.delete(Z);for(let[Z,T]of[[H1,y],[x1,Z1]])for(let d of Z.models){let P1=Y5(d,T);d.origin[1]+=P1,d.bounds[1]+=P1,d.bounds[4]+=P1}try{S=await C8(()=>new G2.WebGLRenderer({canvas:_,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Z){throw o0({store:k,probe:F,reload:()=>location.reload(),card(){},stopped:()=>!D()}),Object.assign(Error("WebGL initialization failed",{cause:Z}),{code:"graphics"})}n6(S.getContext());let y1=s6(k);if(a2.source!=="override"&&K3.indexOf(y1?.tier)>=0&&K3.indexOf(y1.tier)<K3.indexOf(a2.tier))h3(y1.tier,"recovery");let t=L&&new URLSearchParams(location.search).get("bake")==="1";if(t)for(let Z of K3)Object.assign(x2(Z),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(t)h3("high","override");S.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let c1=new G2.WebGLRenderTarget(1,1);v5((Z)=>{let T=S.getRenderTarget();S.setRenderTarget(c1);try{return S.compileAsync(Z,V1,w1)}finally{S.setRenderTarget(T)}});let w1=new G2.Scene;w1.background=new G2.Color(15197654);let V1=new G2.OrthographicCamera(-100,100,100,-100,0.1,1e4),G1=new S0(V1,_);function M2(Z){G1.mouseButtons.LEFT=Z?G2.MOUSE.ROTATE:G2.MOUSE.PAN,G1.mouseButtons.RIGHT=G2.MOUSE.ROTATE,Y("pan-mode").setAttribute("aria-pressed",String(!Z)),Y("rotate-mode").setAttribute("aria-pressed",String(Z));let T=L?"拖动平移":Z?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",d=L?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";Q.setAttribute("aria-label",(L?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?d:T+"。滚轮缩放。")),$.querySelector(".hint").textContent=T+"　/　滚轮缩放　/　点击建筑定位"}Y("pan-mode").onclick=()=>M2(!1),Y("rotate-mode").onclick=()=>M2(!0),M2(!1),G1.minPolarAngle=I(25),G1.maxPolarAngle=I(70),G1.screenSpacePanning=!1,G1.enableDamping=!1,G1.rotateSpeed=0.65,G1.zoomSpeed=1.05,G1.zoomToCursor=!0;let Q2=new Map([...H1.models,...x1.models].map((Z)=>[Z.id,Z]));for(let Z of P.values()){let T=Z.members?.map((d)=>Q2.get(d)).filter(Boolean);if(T?.length)Z.bounds=[0,1,2].map((d)=>Math.min(...T.map((P1)=>P1.bounds[d]))).concat([3,4,5].map((d)=>Math.max(...T.map((P1)=>P1.bounds[d]))))}for(let Z of H1.models)if(!P.has(Z.id))P.set(Z.id,{id:Z.id,name:"未命名建筑 "+Z.id.split("/").pop(),district:"未命名建筑"});let I2=new Intl.Collator("zh-CN",{numeric:!0}),X2=new Set(v.places.map((Z)=>Z.id)),e1=new Map;for(let Z of[...P.values()].sort((T,d)=>I2.compare(T.name,d.name))){let T=X2.has(Z.id)?"校园地标":Z.district||"建筑";if(!e1.has(T)){let d=document.createElement("optgroup");d.label=T,e1.set(T,d)}e1.get(T).append(new Option(Z.name,Z.id))}if(e1.has("校园地标"))A.append(e1.get("校园地标"));for(let[Z,T]of e1)if(Z!=="校园地标")A.append(T);let Z2=!1,e=null,I1=0,K1=0,b1,K2,n1="",F2=!1,D2,l1,A2,u2,M,O,j=Y("place-card"),h=(Z,T)=>[39.992-T/111034.48,116.304+Z/85403.82];function n(Z){let T=P.get(Z),d=Q2.get(Z);if(d)return[d.origin[0],d.origin[2]];if(T?.bounds)return[(T.bounds[0]+T.bounds[3])/2,(T.bounds[2]+T.bounds[5])/2];if(T?.point)return T.point;let P1=R.anchor(T);return[P1.x,P1.z]}function $1(Z){let T=P.get(Z);if(!T){j.hidden=!0;return}let d=T.campus==="thu"||(T.district||"").startsWith("清华")?"清华大学":"北京大学",P1=X2.has(T.id)?"校园地标":T.district||"建筑";Y("place-kicker").textContent=P1.includes("清华")||P1.includes("北大")||P1==="校园地标"?P1+" · "+d:d+" · "+P1,Y("place-name").textContent=T.name;let k1=$7(T.name,T.aliases),h1=T.heightNote?"高度 "+T.heightNote:k1.length?"又称 "+k1.join(" · "):"",u1=Y("place-note");u1.textContent=h1,u1.hidden=!h1;let[g2,b2]=h(...n(Z));j.dataset.coords=g2.toFixed(5)+", "+b2.toFixed(5);let z2=Y("place-copy");z2.lastChild.textContent="复制坐标",z2.title=j.dataset.coords,j.hidden=!1}function p(Z){if(Z===n1&&j.hidden===!Z)return;if(n1=Z,A.value=Z,$1(Z),Z)H2(Z)}function X1(){try{let Z=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(Z)?Z.filter((T)=>typeof T==="string"):[]}catch{return[]}}function H2(Z){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([Z,...X1().filter((T)=>T!==Z)].slice(0,5)))}catch{}}Y("place-close").onclick=()=>{p(""),y8(),U2(),clearTimeout(K2),K2=setTimeout(J8,100)},Y("place-locate").onclick=()=>{if(n1)R1(n1)},Y("place-sun").onclick=()=>{let Z=Y("env-button");if(Z.getAttribute("aria-expanded")!=="true")Z.click()},Y("place-copy").onclick=async()=>{let Z=Y("place-copy"),T=Z.lastChild;try{await navigator.clipboard.writeText(j.dataset.coords),T.textContent="已复制"}catch{T.textContent=j.dataset.coords}clearTimeout(Z._reset),Z._reset=setTimeout(()=>{T.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(j.hidden?0:j.offsetHeight)+"px")}).observe(j);let d1=new G2.Group;w1.add(d1);let j1=D5(S),q1=u0(w1,[...y.info.trees,...Z1.info.trees,...a.extraTrees||[],...a.streetTrees||[],...a.avenueTrees||[]],U2,_1.height,a.forms,()=>B1.invalidate(),a2.tier==="low"?new Set(a.streetTrees||[]):new Set,a.hedges||[]),B1=o5(w1,S,q1,a,_1.height,U2,()=>{clearTimeout(K2),K2=setTimeout(J8,180)},Y,D),H={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Z)=>u2?.top(Z)},R=Q6(P,Q2,X2,_1,R1,Y("pins"),_,[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")]),z=()=>200/V1.zoom,g=B5(S,L1,U2),i=()=>[...Y("map-layers").querySelectorAll("select,input[type=checkbox]")].sort((Z,T)=>(Z.type==="checkbox")-(T.type==="checkbox")),O1=()=>i().map((Z)=>Z.type==="checkbox"?Z.checked:Z.value);function v1(Z){i().forEach((T,d)=>{let P1=Z?.[d];if(T.type==="checkbox"){if(typeof P1==="boolean"&&T.checked!==P1)T.checked=P1,T.dispatchEvent(new Event("change",{bubbles:!0}))}else if(typeof P1==="string"&&T.value!==P1)[...T.parentElement.querySelectorAll("[data-value]")].find((k1)=>k1.dataset.value===P1)?.click()})}let Y1=!1;async function r(){if(Y1)return;Y1=!0,J8(),await o0({store:k,state:{tier:a2.tier,layers:O1(),cut:e},probe:F,reload:()=>location.reload(),card:()=>l("graphics"),stopped:()=>!C1.lost||!D()||document.hidden}),Y1=!1}let C1=i6({watching:()=>D()&&!document.hidden,onLost(){if(delete _.dataset.ready,cancelAnimationFrame(I1),I1=0,g.stop(),a2.source!=="override"){let Z=K3.indexOf(a2.tier);if(Z>0)h3(K3[Z-1],"recovery")}l("context")},onRestored(){delete _.dataset.ready,_2.clear(),A1=null,j1.invalidate(),B1.invalidate(),U2()},onGiveUp:r});if(t)window.__bake={look:(Z,T,d)=>e2(new G2.Vector3(Z,0,T),45,30,d),ready:()=>F2&&Boolean(_.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:S,scene:w1,camera:V1,controls:G1,env:B1,frames:j1,drawScene:(Z)=>T1(Z),render:()=>C2(),motion:(Z)=>{i2=Z}};for(let Z of["input","change"])$.addEventListener(Z,()=>j1.invalidate(),!0);function T1(Z){let T=z(),d=T>900,{farDetail:P1}=x2(),k1=d&&(P1===0||T>1500&&P1<2),h1=!k1?1:P1===0&&T>1500?4:2;y.merge(d,h1),Z1.merge(d,h1),q1.coarse(k1),A2?.setWide(d),O?.setWide(d),D2?.setWide(d),l1?.setWide(d),B1.focus(G1.target,V1);let u1=T>=350;if(u1)D2?.shadowPass(!0),l1?.shadowPass(!0);try{B1.renderShadow(j1.damageDraw)}finally{if(u1)D2?.shadowPass(!1),l1?.shadowPass(!1)}S.render(w1,Z)}function g1(){if(F2&&Z2&&D()&&!I1)K1=performance.now(),I1=requestAnimationFrame(C2)}let m1=0,A1=null,E1=null,Y2=0,S2=0,E2=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],i1=new Uint8Array(4096),_2=new Map,B2=0;function T2(){let Z=S.getContext();if(!Z||S.getRenderTarget()||A1||typeof Z.fenceSync!=="function"||Z.isContextLost())return;if(B3()){if(!B2)B2=setTimeout(function h1(){if(B2=B3()?setTimeout(h1,1000):0,!B2)g1()},1000);return}if(E1!==Z)E1=Z,_2.clear();let T=_.getBoundingClientRect(),d=S.getPixelRatio(),P1=[];try{for(let h1 of E2){let u1=h1.getBoundingClientRect();if(!u1.width||u1.bottom<T.top||u1.top>T.bottom||u1.right<T.left||u1.left>T.right)continue;let g2=Math.min(32,Math.max(1,Math.round(u1.width*d))),b2=Math.min(32,Math.max(1,Math.round(u1.height*d))),z2=Math.round((u1.left-T.left+u1.width/2)*d-g2/2),k2=Math.round((T.bottom-u1.bottom+u1.height/2)*d-b2/2),q2=_2.get(h1);if(!q2)q2=Z.createBuffer(),_2.set(h1,q2),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,q2),Z.bufferData(Z.PIXEL_PACK_BUFFER,i1.byteLength,Z.STREAM_READ);else Z.bindBuffer(Z.PIXEL_PACK_BUFFER,q2);Z.readPixels(Math.max(0,z2),Math.max(0,k2),g2,b2,Z.RGBA,Z.UNSIGNED_BYTE,0),P1.push({surface:h1,buffer:q2,w:g2,h:b2})}}catch{return}finally{Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null)}if(!P1.length)return;let k1=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);Z.flush(),A1={gl:Z,sync:k1,jobs:P1,at:performance.now()},setTimeout($2,40)}function $2(){if(!A1)return;let{gl:Z,sync:T,jobs:d,at:P1}=A1,k1=performance.now();if(Z.isContextLost()||Z!==S.getContext()){A1=null;return}if(Z.getSyncParameter(T,Z.SYNC_STATUS)!==Z.SIGNALED){if(k1-P1>_5)Y2=k1+8000,D0(8000);setTimeout($2,100);return}if((k1<Y2||B3())&&k1-S2<500){setTimeout($2,250);return}Z.deleteSync(T),A1=null;let h1=performance.now();try{for(let{surface:u1,buffer:g2,w:b2,h:z2}of d){Z.bindBuffer(Z.PIXEL_PACK_BUFFER,g2),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,i1,0,b2*z2*4);let k2=0,q2=0,M8=0;for(let j8=0;j8<b2*z2*4;j8+=16){let Q8=(i1[j8]*0.299+i1[j8+1]*0.587+i1[j8+2]*0.114)/255;k2+=Q8,q2+=Q8*Q8,M8++}let $8=k2/M8,Y8=Math.sqrt(Math.max(0,q2/M8-$8*$8)),L8=$8<0.64&&($8>0.1||Y8>0.06);if(window.__orbit)(window.__orbit.chrome??={})[u1.className.split(" ")[0]]={mean:+$8.toFixed(3),sd:+Y8.toFixed(3),dense:L8};if(u1.dataset.backdrop==="dense"!==L8)if(L8)u1.dataset.backdrop="dense";else delete u1.dataset.backdrop}}catch{}finally{Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null)}if(performance.now()-h1>50)Y2=performance.now()+8000,D0(8000)}function U2(){j1.invalidate(),g1()}U2.damage=(Z)=>{j1.damage(Z),g1()};function C2(){if(I1)L5(performance.now()-K1);if(I1=0,!D())return;if(!C1.canDraw(S.getContext()))return;let Z=y.thematic,T=x2(),d=F2&&!t&&a2.tier!=="low"&&Z.envPhysical.value&&Z.water.value&&Z.envIce.value<0.5&&z()<850&&g.eligible(V1)?1-G2.MathUtils.smoothstep(z(),600,850):0,P1=j1.capture(V1,(z2)=>{_1.set("waterMask",!0),z1.envHeightMask.value=1;try{T1(z2)}finally{_1.set("waterMask",!1),z1.envHeightMask.value=0}},1,T.msaa,d>0?g.reach(V1):0,!t&&a2.tier!=="low"),k1=performance.now();if(S2=k1,clearTimeout(l2),j1.scissored&&!t)l2=setTimeout(()=>{if(!i2&&!I1&&D()&&j1.fill())g1()},400);if(g.present(V1,P1,d),H.center=G1.target,R.render(V1,Q,z(),n1,H),!i2&&k1-m1>280)m1=k1,T2();if(!_.dataset.ready)_.dataset.ready="true",V.textContent="",X?.(!0),w5();if(H.coordinates){let{x:z2,z:k2}=G1.target,[q2,M8,$8,Y8]=Z1.info.bounds,L8=z2>=q2&&z2<=$8&&k2>=M8&&k2<=Y8;Y("ground-readout").textContent=(116.304+z2/85403.82).toFixed(5)+"° E　"+(39.992-k2/111034.48).toFixed(5)+"° N"+(L8?"　地形约 "+(_1.height(z2,k2)+_1.info.datum).toFixed(1)+" m":"")}let h1=N(G1.getAzimuthalAngle()),u1=90-N(G1.getPolarAngle()),g2=N(Math.atan2(Math.sin(I(h1)),Math.sin(I(u1))*Math.cos(I(h1))));Y("north").style.transform="rotate("+g2+"deg)";{let z2=Y("angle"),k2=Math.round(u1)+"°";if(z2.value!==k2)z2.value=k2,z2.setAttribute("aria-label","俯角 "+k2),z2.title="俯角 "+k2+"（视线与地面的夹角）"}let b2=L?"":(0.12+0.88*G2.MathUtils.smoothstep(z(),220,1500)).toFixed(2);if(B&&B.style.opacity!==b2)B.style.opacity=b2;_.dataset.azimuth=h1.toFixed(2),_.dataset.pitch=u1.toFixed(2),_.dataset.span=z().toFixed(2)}let i2=!1,W8,v2=0,l2=0;function p2(){if(!F2||!Z2||!D()||b1)return;b1=setTimeout(()=>{if(b1=0,!D())return;V1.updateMatrixWorld();let Z=z()/Math.max(1,U.clientHeight),T=(U.clientWidth+U.clientHeight)*Z;for(let d of[y,Z1])d.detail(Z,G1.target,T);A2?.detail(Z),D2?.update(V1,U,z(),n1),l1?.update(V1,U,z(),n1),u2?.update(V1,U,z()),q1.update(G1.target,z(),{azimuth:G1.getAzimuthalAngle(),pitch:Math.PI/2-G1.getPolarAngle(),aspect:V1.right/V1.top}),M?.update(G1.target,z())},i2?150:85)}function J8(){if(!D())return;let Z=new URLSearchParams;if(B1.write(Z),n1)Z.set("place",n1);if(a2.source==="override")Z.set("quality",a2.tier);Z.set("at",[G1.target.x,G1.target.y,G1.target.z].map((d)=>d.toFixed(1)).join(",")),Z.set("orbit",[N(G1.getAzimuthalAngle()),90-N(G1.getPolarAngle()),z()].map((d)=>d.toFixed(1)).join(",")),history.replaceState(null,"","#"+Z),J?.();let T=Y("pixel-link");if(T.setAttribute("data-camera-link",""),T.href="index.html?pixel=1#"+Z,Y("atlas-link").href="pixel.html#"+Z,L)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Z}function y8(){if(e)e=null,q1.cut(null)}function u8(){if(e&&(n1!==e.id||z()>320||Math.hypot(G1.target.x-e.tx,G1.target.z-e.tz)>45))y8();G5(V1,G1,Z1.info.bounds),g1(),p2(),clearTimeout(K2),K2=setTimeout(J8,220)}G1.addEventListener("change",u8);function e2(Z,T,d,P1,k1=20){G1.maxPolarAngle=I(90-k1);let h1=I(L?45:T),u1=I(L?30:K(d,k1,65)),g2=3600;G1.target.copy(Z),V1.position.set(Z.x+g2*Math.sin(h1)*Math.cos(u1),Z.y+g2*Math.sin(u1),Z.z+g2*Math.cos(h1)*Math.cos(u1)),V1.zoom=K(200/P1,G1.minZoom,G1.maxZoom),V1.updateProjectionMatrix(),G1.update(),u8()}let c8=new G2.Vector2;function h8(){if(!D())return;let{clientWidth:Z,clientHeight:T}=U,d=Z/T;V1.left=-100*d,V1.right=100*d,V1.top=100,V1.bottom=-100,G1.minZoom=200/Math.max(5700,6000/d),G1.maxZoom=50;let P1=x2(),k1=L?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,P1.maxDpr,Math.sqrt(P1.pixelBudget/(Z*T)));_.style.imageRendering=L?"pixelated":"auto";let h1=S.getSize(c8);if(S.getPixelRatio()!==k1||h1.x!==Z||h1.y!==T)S.setPixelRatio(k1),S.setSize(Z,T,!1);j1.invalidate(),V1.updateProjectionMatrix(),u8()}G1.addEventListener("start",()=>{if(clearTimeout(W8),i2)return;i2=!0,$.classList.add("manipulating"),u2?.motion(!0),B1.motion(!0)}),G1.addEventListener("end",()=>{clearTimeout(W8),W8=setTimeout(()=>{if(i2=!1,$.classList.remove("manipulating"),u2?.motion(!1),B1.motion(!1),!D())return;p2(),g1()},360)});let t8=null,J1=null,M1=null,G=()=>{return t8??=[...y.info.trees,...Z1.info.trees,...a.extraTrees||[],...a.streetTrees||[],...a.avenueTrees||[]].map(([,Z,T,d])=>{let P1=_1.height(Z,T);return[Z,T,P1+8.3*d,P1+2.6*d,3.4*d]}),J1??=X3.flatMap((Z)=>Z.replaces.map((T)=>Q2.get(T)).filter(Boolean).map((T)=>({id:T.id,bounds:T.bounds}))),{boxes:J1,trees:t8}},q=null,x=null;function m(Z){if(q)return q[Z]||null;x??=m2("data/building-fronts.json").then((T)=>{if(q=T,M1&&n1===M1.id&&M1.view?.equals(V1.position)&&V1.zoom===M1.zoom)R1(M1.id)},()=>{q={}});return}function F1(Z,T,d){if(!T||Q.clientWidth>=Q.clientHeight)return{};if(Z)return Z.roof?{roof:Z.roof,over:0,...Z.near?{least:Z.near}:{}}:{};return d<=d0+1?{roof:0.25,over:0.2}:{}}function R1(Z){if(Z==="thu/avenue"){Z8("avenue");return}let T=P.get(Z),d=T?.bounds?T.members.map((Q8)=>Q2.get(Q8)).filter(Boolean):null,P1=Q2.get(Z)||(d?{bounds:T.bounds}:null);if(!T)return;p(Z),M1=null,y8();let k1=X3.find((Q8)=>Q8.place===Z&&Q8.at),h1,u1;if(P1)u1=P1.bounds,h1=d?new G2.Vector3((u1[0]+u1[3])/2,u1[1],(u1[2]+u1[5])/2):new G2.Vector3(...P1.origin);else if(k1){let[Q8,g8]=k1.at,o8=_1.height(Q8,g8),F8=k1.radius;h1=new G2.Vector3(Q8,o8+1,g8),u1=[Q8-F8*0.7,o8,g8-F8*0.7,Q8+F8*0.7,o8+Math.max(3,Math.min(10,F8*0.6)),g8+F8*0.7]}else h1=R.anchor(T),u1=[h1.x-3,h1.y-0.5,h1.z-3,h1.x+3,h1.y+3,h1.z+3];let g2=Math.max(0.95,Q.clientWidth/Q.clientHeight),b2=Math.hypot(u1[3]-u1[0],u1[5]-u1[2]),z2=u1[4]-u1[1],k2=Math.max(22,1.24*b2/g2,1.2*(b2*0.48+z2*0.85));if(!P1&&!k1)k2=Z==="relation/21716245"?320:135;let q2=x0(Z)||(d?.length?x0(d[0].id):null);if(q2?.phone&&Q.clientWidth<Q.clientHeight)q2={...q2,...q2.phone};let M8=!q2&&P1&&!d?m(Z):null,$8=q2?q2.azimuth:M8?M8[2]:P1||k1?0:N(G1.getAzimuthalAngle()),Y8=q2?q2.tilt:P1||k1?d0:Math.min(45,90-N(G1.getPolarAngle())),L8=q2?.look||q2?.front||(M8?M8.slice(0,2):null);if(q2)k2=Math.max(k2,30);if(q2?.extent)k2=q2.extent;let j8=h1;if((P1||k1)&&!L){let Q8=[D2?.surfaces(),l1?.surfaces()].filter(Boolean);M1=Q8.length<2||M8===void 0?{id:Z}:null;let g8=y6({meshes:Q8,...G()},(u1[0]+u1[3])/2,(u1[2]+u1[5])/2,Math.min(260,Math.max(90,k2*1.6)),new Set([Z,...(d||[]).map((n8)=>n8.id)])),o8=!!(q2||M8);if(!o8&&P1)$8=(u1[3]-u1[0]>=u1[5]-u1[2]?[0,180]:[-90,90]).map((p8)=>[p8,z3(g8,u1,p8,Y8,!1)+(p8===0||p8===-90?0:0.04)]).sort((p8,P3)=>p8[1]-P3[1])[0][0];let F8=q2?.tilt<Y0,J3=F8?{azimuth:$8,pitch:Math.max(c0,Y8)}:u6(g8,u1,$8,K(Y8,Y0,X0),{turn:!0,maxPitch:X0,turnLimit:q2?30:o8?45:90,trees:!o8,entrance:L8});if(Math.abs(J3.azimuth-$8)>20)L8=null;$8=J3.azimuth,Y8=J3.pitch;let z8=j2(),U8=h6(u1,$8,Y8,{entrance:L8,aspect:Q.clientWidth/Q.clientHeight,free:z8.free,shift:(z8.bottom-z8.top)/2/z8.height,extent:q2?.extent||0,least:q2?30:22,low:q2?.low,wall:q2?.wall,...F1(q2,P1&&!d,Y8)});if(window.__orbit)window.__orbit.focus={id:Z,azimuth:$8,pitch:Y8,...U8};k2=U8.extent,j8=new G2.Vector3(...U8.target);let E3=q2?.look?q2.front:U8.entrance;H.focusPin=q2?.front?{id:Z,pt:new G2.Vector3(E3[0],u1[4]+1.3,E3[1])}:null;let g3=z3(g8,u1,$8,Y8,!0,U8.entrance);if(F8||g3-z3(g8,u1,$8,Y8,!1,U8.entrance)>0.05){let n8=I($8);e={id:Z,x:U8.entrance[0],z:U8.entrance[1],dx:Math.sin(n8),dz:Math.cos(n8),r:F8?K(0.45*U8.extent*Q.clientWidth/Q.clientHeight,4,40):K(0.3*U8.width,4,14),tx:U8.target[0],tz:U8.target[2],...F8?{back:6}:{},length:K((F8?20:16)/Math.tan(I(Y8)),25,F8?80:60)},q1.cut(e)}}if(e2(j8,$8,Y8,k2,Math.min(Y0,Y8)),M1)M1.view=V1.position.clone(),M1.zoom=V1.zoom}let p1=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],O2=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],s1=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],W2=()=>Q.clientWidth<Q.clientHeight||Q.clientHeight<600;function j2(){let Z=Q.getBoundingClientRect(),T=0,d=0;for(let P1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let k1=P1.getBoundingClientRect();if(!k1.height||k1.bottom<Z.top||k1.top>Z.bottom)continue;if((k1.top+k1.bottom)/2-Z.top<Z.height/2){if(!P1.matches(".location")||W2()&&k1.width>0.35*Z.width)T=Math.max(T,k1.bottom-Z.top)}else d=Math.max(d,Z.bottom-k1.top)}if(!j.hidden){let P1=j.getBoundingClientRect(),k1=parseFloat(getComputedStyle(j).translate.split(" ")[1])||0;if(P1.height&&P1.width>0.5*Z.width)d=Math.max(d,Z.bottom-(P1.top-k1)+10)}return{height:Z.height,top:T,bottom:d,free:K((Z.height-T-d)/Z.height,0.45,1)}}function P2(Z,{pitch:T,from:d,to:P1,prefer:k1,side:h1,cost:u1,depth:g2=1.06}){let b2=Q.clientWidth/Q.clientHeight,z2=I(T),k2=null,{height:q2,top:M8,bottom:$8,free:Y8}=j2();for(let J3=d;J3<=P1;J3+=5){let z8=I(J3),U8=[Math.sin(z8)*Math.cos(z2),Math.sin(z2),Math.cos(z8)*Math.cos(z2)],E3=[Math.cos(z8),-Math.sin(z8)],g3=[U8[1]*-Math.sin(z8),U8[2]*Math.cos(z8)-U8[0]*-Math.sin(z8),-U8[1]*Math.cos(z8)],n8=1/0,p8=-1/0,P3=1/0,m3=-1/0;for(let[J5,Z5]of Z){let K5=J5*E3[0]+Z5*E3[1],X5=J5*g3[0]+Z5*g3[2];n8=Math.min(n8,K5),p8=Math.max(p8,K5),P3=Math.min(P3,X5),m3=Math.max(m3,X5)}let e0=Math.max((m3-P3)*g2/Y8,(p8-n8)*h1/b2),$5=e0*(1+u1*Math.abs(J3-k1));if(!k2||$5<k2.cost)k2={a:J3,cost:$5,extent:e0,cx:(n8+p8)/2,cy:(P3+m3)/2,xs:E3,up:g3}}let{xs:L8,up:j8,cx:Q8}=k2,g8=k2.cy+(M8-$8)/2/q2*k2.extent,o8=L8[0]*j8[2]-L8[1]*j8[0],F8=new G2.Vector3((Q8*j8[2]-L8[1]*g8)/o8,0,(L8[0]*g8-Q8*j8[0])/o8);e2(F8,k2.a,T,k2.extent)}function L2(){if(p(""),W2()){P2([...O2,...s1],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Z=Q.clientWidth/Q.clientHeight;P2(p1,{pitch:59,from:-40,to:50,prefer:10,side:Z<1?1.1:1.04,cost:Z<1?0.001:0.003})}function s2(){let Z=new URLSearchParams(location.hash.slice(1)),T=t1[Z.get("place")]||Z.get("place"),d=o6(location.hash);if(d)h3(d,"override"),a2.source="override";if(Z.get("detail")==="lean"||Z.get("detail")==="full")l6(Z.get("detail")==="lean");B1.restore(Z);let P1=Z.get("at")?.split(",").map(Number),k1=Z.get("orbit")?.split(",").map(Number);if(P1?.length===3&&k1?.length===3&&[...P1,...k1].every(Number.isFinite)&&k1[2]>0){p(P.has(T)?T:""),e2(new G2.Vector3(K(P1[0],Z1.info.bounds[0],Z1.info.bounds[2]),K(P1[1],-10,100),K(P1[2],Z1.info.bounds[1],Z1.info.bounds[3])),k1[0],k1[1],k1[2],K(k1[1],c0,20));return}if(Z.get("view")==="avenue"){Z8("avenue");return}if(Z.get("view")==="thu"){Z8("thu");return}if(Z.get("view")==="pku"){Z8("pku");return}if(Z.get("view")==="all"){L2();return}if(P.has(T)){R1(T);return}L2()}function Z8(Z){if(p(""),Z==="all"){L2();return}if(Z==="avenue"){e2(new G2.Vector3(575,0,-950),0,64,Math.max(3470,850*Q.clientHeight/Q.clientWidth));return}if(W2()){let T=Q.clientWidth<Q.clientHeight;if(Z==="thu")P2(s1,{pitch:55,from:-25,to:25,prefer:10,side:T?0.92:1.06,cost:0.002});else P2(O2,{pitch:T?60:55,from:-10,to:40,prefer:20,side:T?0.8:1.1,cost:0.002});return}if(Z==="thu")e2(new G2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*Q.clientHeight/Q.clientWidth));else e2(new G2.Vector3(-130,0,0),38,53,Math.max(1680,2540*Q.clientHeight/Q.clientWidth))}Y("campus-view").onchange=(Z)=>{Z8(Z.target.value),Z.target.value=""},y.onChange(U2),Z1.onChange(U2),w1.add(y.mesh,Z1.mesh);let c2=0;function A8(){if(c2++,W?.(c2===2?96:85,c2===2?"正在绘制首帧":"正在组装校园建筑"),c2===2){if(B1.invalidate(),F2=!0,M1&&n1===M1.id&&M1.view?.equals(V1.position)&&V1.zoom===M1.zoom)R1(M1.id)}p2(),U2()}D2=m0(d1,c,U2,A8,l,y.thematic,"art/3d/",D,(Z)=>P.get(Z)?.name),l1=m0(d1,s,U2,A8,l,Z1.thematic,"art/tsinghua/",D,(Z)=>P.get(Z)?.name);for(let[Z,T]of[[D2,H1],[l1,x1]])for(let d of T.models)if(d.outside)Z.replace(d.id,!0);if(u2=z6(d1,[{campus:"pku",models:H1.models,architecture:D2},{campus:"thu",models:x1.models,architecture:l1}],_1.height,U2,()=>B1.recast()),M=d6(w1,[{campus:"pku",architecture:D2},{campus:"thu",architecture:l1}],_1.height,U2),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:D2,thuArchitecture:l1,landmarks:u2,streetLife:M,scene:w1,camera:V1,terrain:_1.height,catalogs:[H1,x1]};A2=Y6(w1,y,U2,_1.height,b,Z1.thematic);let B8=f5();O=b5(w1,Z1,B8,U2),h5(A2.roads,_1.height,Z1.info.bounds,Z1,u5(),U2),Promise.allSettled([b.heavy,B8,q1.loaded]).then(z5);let d8,e8=new Promise((Z)=>{d8=Z});Promise.all([l3,e8]).then(()=>{let Z=[D2,l1].filter((T)=>T.inView(V1)).map((T)=>T.requestAppearance());return Promise.allSettled(Z)}).then(S5),W?.(74,"正在组装校园建筑");{let Z=new G2.WebGLRenderTarget(1,1);S.setRenderTarget(Z),S.compileAsync(w1,V1).catch(()=>{}).finally(()=>Z.dispose()),S.setRenderTarget(null)}let n2=Y("zone-legend"),r1=Y("zone-list"),f2=[[y,A2.data.districts],[Z1,Z1.info.districts]].flatMap(([Z,T])=>T.map((d,P1)=>{let k1=[1,3,5].map((u1)=>parseInt(d.color.slice(u1,u1+2),16)/255);Z.thematic.zoneColors.value[P1].set(...k1);let h1=document.createElement("button");return h1.type="button",h1.textContent=d.name,h1.style.setProperty("--zone",d.color),r1.append(h1),h1.setAttribute("aria-pressed","false"),h1.onclick=()=>{r1.querySelectorAll("button").forEach((q2)=>q2.setAttribute("aria-pressed",String(q2===h1))),y.set("activeZone",-1),Z1.set("activeZone",-1),Z.set("activeZone",P1+1),p("");let[u1,g2,b2,z2]=d.bounds,k2=new G2.Vector3((u1+b2)/2,_1.height(...d.center),(g2+z2)/2);e2(k2,0,64,Math.max((b2-u1)*Q.clientHeight/Q.clientWidth,z2-g2)*1.28+35)},{name:d.name,pt:new G2.Vector3(d.center[0],_1.height(...d.center)+2,d.center[1])}}));function R8(){_1.set("activeZone",0),r1.querySelectorAll("button").forEach((Z)=>Z.setAttribute("aria-pressed","false")),L2()}Y("drive-arrows").onchange=(Z)=>{A2.guide.visible=Z.target.checked,O.guide.visible=Z.target.checked,U2()},Y("zone-all").onclick=R8,Y("districts").onchange=(Z)=>{let T=Z.target.checked;if(n2.hidden=!T,_1.set("districtView",T),H.zones=T?f2:null,T)R8();_3(),U2()};let Y3=new G2.BufferGeometry,X8=[];for(let[Z,T]of u.points)X8.push(Z,_1.height(Z,T)+0.15,T);Y3.setAttribute("position",new G2.Float32BufferAttribute(X8,3));let S8=new G2.Points(Y3,new G2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));S8.visible=!1,S8.renderOrder=3,w1.add(S8),new ResizeObserver(()=>{C(),h8()}).observe(Q),N8(()=>{h8(),p2(),U2()});function v8(Z,T=0){e2(G1.target.clone(),N(G1.getAzimuthalAngle())+Z,90-N(G1.getPolarAngle())+T,z(),90-N(G1.maxPolarAngle))}function $3(Z){V1.zoom=K(V1.zoom*Z,G1.minZoom,G1.maxZoom),V1.updateProjectionMatrix(),G1.update(),u8()}A.onchange=()=>{let Z=A.value;if(Y("find-place").value)Y("find-place").value="",A3();Z?R1(Z):L2()},Y("fit").onclick=L2,Y("north").onclick=()=>v8(-N(G1.getAzimuthalAngle())),Y("plus").onclick=()=>$3(1.35),Y("minus").onclick=()=>$3(0.7407407407407407),Y("turn-left").onclick=()=>v8(-45),Y("turn-right").onclick=()=>v8(45);let l8=Y("map-layers"),I3=Y("layers-button"),V0;function w3(Z){if(i3(l8,I3,Z),!Z)return;let T=P.get(n1),d=Y("place-evidence");if(d.replaceChildren(),!T?.source)return;V0??=fetch("data/appearance-references.json").then((P1)=>{if(!P1.ok)throw Error(P1.status);return P1.json()}).catch(()=>{return V0=null,{}}),V0.then((P1)=>{let k1=P1[T.id];if(!k1||n1!==T.id||l8.hidden||!d.isConnected)return;let h1=document.createElement("p");if(h1.textContent=k1.note+" ",k1.url){let u1=document.createElement("a");u1.href=k1.url,u1.target="_blank",u1.rel="noreferrer",u1.textContent="复核资料",h1.append(u1)}d.querySelector("[data-appearance]")?.remove(),h1.dataset.appearance="",d.append(h1)}),d.append(document.createTextNode(T.name+(T.heightNote?" · "+T.heightNote:"")+"。"+(T.formNote||"")+" "));for(let[P1,k1]of[[T.source,"位置来源"],[T.guide,T.heightNote?"标高依据":"校方导览"],[T.formSource,"立面资料"]]){if(!P1||!/^https?:/.test(P1))continue;let h1=document.createElement("a");h1.href=P1,h1.target="_blank",h1.rel="noreferrer",h1.textContent=k1,d.append(h1," ")}}I3.onclick=()=>w3(I3.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Z)=>{if(!l8.hidden&&!l8.contains(Z.target)&&!I3.contains(Z.target)&&!(n3()&&Z.target.closest("#orbit-canvas,#pins"))&&!Z.target.closest(".zoom,.orientation"))w3(!1)}),I3.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")w3(!1)}),l8.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")w3(!1),I3.focus()});function _3(){let Z=Number(Y("basemap").value),T=Z===0,d=T&&!H.contours;Y("terrain-note").hidden=!H.contours,H.flat=!d,B1.physical(d&&!Y("districts").checked&&!l8.querySelector("[data-layer=canopyHeights]").checked&&!l8.querySelector("[data-layer=compareWater]").checked),_1.set("baseline",Z),d1.visible=d;let P1=l8.querySelector("[data-layer=roads]").checked;if(A2.roads.visible=T&&P1,O.roads.visible=d&&P1,A2.sports.visible=T,O.sports.visible=d,q1.group.visible=d&&Y("trees").checked,Y("trees").disabled=!d,Y("outline-control").hidden=T,Y("baseline-credit").hidden=T,Y("raster-credit").hidden=T,Y("raster-credit").textContent=Z===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Z===3)Y("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Z===1)Y("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Z===2)Y("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";U2()}Y("source-photo").addEventListener("click",()=>{let{x:Z,z:T}=G1.target,d=Math.max(55,Math.min(650,z()*0.54)),P1=[116.304+(Z-d)/85403.82,39.992-(T+d)/111034.48,116.304+(Z+d)/85403.82,39.992-(T-d)/111034.48],k1=new URLSearchParams({bbox:P1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});Y("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+k1}),Y("imagery-link").addEventListener("click",()=>{let{x:Z,z:T}=G1.target,d=new URL("https://www.arcgis.com/apps/mapviewer/index.html");d.search=new URLSearchParams({basemap:"satellite",center:[116.304+Z/85403.82,39.992-T/111034.48].map((P1)=>P1.toFixed(6)).join(","),level:"18"}),Y("imagery-link").href=d.href}),Y("basemap").onchange=_3,Y("outlines").onchange=(Z)=>{_1.set("outlines",Z.target.checked),U2()},Y("trees").onchange=_3,Y("name-density").onchange=(Z)=>{H.density=Z.target.value,U2()},Y("history-trees").onchange=(Z)=>{S8.visible=Z.target.checked,Y("history-legend").hidden=!S8.visible,U2()},Y("coordinates").onchange=(Z)=>{H.coordinates=Z.target.checked,Y("ground-readout").hidden=!Z.target.checked,Y("map-centre").hidden=!Z.target.checked,U2()},Y("laser-points").onchange=(Z)=>{H.laser=Z.target.checked,U2()};for(let Z of l8.querySelectorAll("[data-layer]"))Z.onchange=()=>{let T=Z.dataset.layer;if(_1.set(T,Z.checked),T==="roads")A2.roads.visible=Z.checked&&Number(Y("basemap").value)===0,O.roads.visible=A2.roads.visible&&!H.contours;if(T==="contours")H.contours=Z.checked,Y("height-legend").hidden=!Z.checked,_3();if(T==="canopyHeights"||T==="compareWater")_3();if(T==="canopyHeights")Y("canopy-legend").hidden=!Z.checked;if(T==="compareWater")Y("water-legend").hidden=!Z.checked;U2()};Y("contour-step").onchange=(Z)=>{H.interval=Number(Z.target.value),_1.set("interval",H.interval),l8.querySelector("[data-layer=contours]").checked=!0,_1.set("contours",!0),H.contours=!0,Y("height-legend").hidden=!1,_3(),U2()};let P8=Y("find-place"),v3=[...A.options].filter((Z)=>Z.value),n0=new Map(v3.map((Z)=>[Z.value,Z])),J7=(Z)=>!!X3.find((T)=>T.place===Z||T.replaces.includes(Z)||T.clip?.model===Z)||!!P.get(Z)?.members?.some((T)=>X3.some((d)=>d.replaces.includes(T))),Z7=e6(v3.map((Z)=>P.get(Z.value)||{id:Z.value,name:Z.textContent}),{landmark:J7,featured:(Z)=>X2.has(Z.id)||!!Z.major,locate:(Z)=>{let T=Q2.get(Z.id),d=T?T.origin:R.anchor(Z);return T?[d[0],d[2]]:[d.x,d.z]}}),K7=(Z,T,d)=>{let P1=!1;for(let k1=0,h1=Z.length-1;k1<Z.length;h1=k1++){let[u1,g2]=Z[k1],[b2,z2]=Z[h1];if(g2>d!==z2>d&&T<(b2-u1)*(d-g2)/(z2-g2)+u1)P1=!P1}return P1},X7=()=>{let{x:Z,z:T}=G1.target;return{campus:K7(s1,Z,T)?"thu":"pku",at:[Z,T]}},i0={thu:"清华",pku:"北大"},O3=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),t2=Y("place-matches"),N0=new Map(v3.map((Z)=>[Z,Z.parentElement])),p3=!1;function s0(Z){if(!Z)return;if(P8.value="",t2.hidden=!0,A3(),R1(Z.value),P8.blur(),t2.contains(document.activeElement))Q.focus({preventScroll:!0})}function A3(){let Z=P8.value.trim().toLowerCase(),T=X7(),d=Z?Z7(Z,T).map((k1)=>n0.get(k1.id)):v3,P1=Z?[]:X1().map((k1)=>n0.get(k1)).filter(Boolean);if(!t2.hidden)t2.hidden=!Z&&!P1.length;if((Z||P1.length)&&document.activeElement===P8){t2.replaceChildren();let k1=new Map;if(!Z)k1.set("最近",P1);for(let h1 of Z?d.slice(0,8):[]){let u1=P.get(h1.value)?.campus==="thu"?"thu":"pku",g2=N0.get(h1).label,b2=u1===T.campus||g2.includes(i0[u1])?g2:g2+" · "+i0[u1];if(!k1.has(b2))k1.set(b2,[]);k1.get(b2).push(h1)}for(let[h1,u1]of k1){let g2=document.createElement("div");g2.className="match-section",g2.setAttribute("role","presentation"),g2.textContent=h1,t2.append(g2);for(let b2 of u1){let z2=document.createElement("button");z2.type="button",z2.title=b2.textContent,z2.setAttribute("aria-label",b2.textContent+"，"+h1);let k2=document.createElement("i"),q2=document.createElement("span"),M8=document.createElement("b");k2.className="match-glyph",k2.setAttribute("aria-hidden","true"),k2.innerHTML=M5(b2.textContent,N0.get(b2).label),M8.textContent=b2.textContent,q2.append(M8),z2.append(k2,q2),z2.onclick=()=>s0(b2),t2.append(z2)}}if(Z&&!d.length){let h1=document.createElement("p");h1.textContent="没有匹配的地点",t2.append(h1)}if(!O3.matches){let h1=P8.closest(".location");t2.style.top=h1.offsetTop+h1.offsetHeight+8+"px",t2.style.left=h1.offsetLeft+"px",t2.style.width=Math.max(h1.offsetWidth,340)+"px"}t2.hidden=!1}if(!O3.matches||p3){if(Z||p3){for(let k1 of e1.values())k1.replaceChildren();for(let k1 of O3.matches?v3:d)N0.get(k1).append(k1)}p3=!!Z&&!O3.matches,A.options[0].textContent=Z&&!d.length?"没有匹配的地点":"浏览校园",A.value=p3?"":n1}return d[0]}function r0(){if(O3.matches&&document.activeElement===P8)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",r0),P8.onfocus=()=>{r0(),A3()},P8.oninput=A3,P8.onkeydown=(Z)=>{if(Z.isComposing)return;if(Z.key==="Enter")s0(A3()),Z.preventDefault();if(Z.key==="ArrowDown"&&!t2.hidden)Z.preventDefault(),t2.querySelector("button")?.focus();if(Z.key==="Escape")t2.hidden=!0,P8.blur()};let a0=(Z)=>{if(!t2.contains(Z.relatedTarget)&&Z.relatedTarget!==P8)t2.hidden=!0};P8.addEventListener("focusout",a0),t2.addEventListener("focusout",a0),t2.onkeydown=(Z)=>{if(Z.key==="Escape"){P8.focus(),t2.hidden=!0;return}if(Z.key==="ArrowDown"||Z.key==="ArrowUp"){Z.preventDefault();let T=[...t2.querySelectorAll("button")],d=T.indexOf(Z.target);(Z.key==="ArrowDown"?T[d+1]:T[d-1]||P8)?.focus()}},O3.addEventListener("change",()=>{t2.hidden=!0,A3()});let Q3=null;_.addEventListener("pointerdown",(Z)=>{Q3=Z.isPrimary&&Z.button===0&&!Z.shiftKey?[Z.clientX,Z.clientY]:null}),_.addEventListener("pointercancel",()=>Q3=null),_.addEventListener("pointermove",(Z)=>{if(Q3&&Math.hypot(Q3[0]-Z.clientX,Q3[1]-Z.clientY)>4)Q3=null});function t0(Z,T){if(!F2||!d1.visible)return;let d=_.getBoundingClientRect();w.set((Z-d.left)/d.width*2-1,1-(T-d.top)/d.height*2),E.setFromCamera(w,V1);let P1=[D2.pick(E),l1.pick(E),u2.pick(E)].filter(Boolean).sort((k1,h1)=>k1.distance-h1.distance)[0];if(P1)R1(P1.id)}_.addEventListener("pointerup",(Z)=>{if(Q3)t0(Z.clientX,Z.clientY);Q3=null});let Y7=V5(_,{read:()=>({x:G1.target.x,z:G1.target.z,heading:N(G1.getAzimuthalAngle()),pitch:90-N(G1.getPolarAngle()),span:z()}),apply:(Z)=>e2(new G2.Vector3(Z.x,G1.target.y,Z.z),Z.heading,Z.pitch,Z.span),limits:()=>({min:200/G1.maxZoom,max:200/G1.minZoom}),fixed:()=>L,start:()=>G1.dispatchEvent({type:"start"}),end:()=>G1.dispatchEvent({type:"end"}),pick:t0});if(window.addEventListener("keydown",(Z)=>{if(!D()||Z.target.closest?.("select,input,a,button")||Z.ctrlKey||Z.metaKey)return;switch(Z.key){case"ArrowLeft":v8(-10);break;case"ArrowRight":v8(10);break;case"ArrowUp":v8(0,5);break;case"ArrowDown":v8(0,-5);break;case"+":case"=":$3(1.25);break;case"-":$3(0.8);break;case"Home":L2();break;default:return}Z.preventDefault()}),_.addEventListener("webglcontextlost",(Z)=>{Z.preventDefault(),C1.lose()}),_.addEventListener("webglcontextrestored",()=>C1.restore()),document.addEventListener("visibilitychange",()=>{if(document.hidden)C1.sleep();else C1.wake()}),y1)v1(y1.layers);return{resume(Z){C1.wake();let T=new URLSearchParams(location.search).get("pixel")==="1",d=T&&new URLSearchParams(location.search).get("panel")==="weather"&&(!Z2||Z);L=T,G1.enableRotate=!L,$.classList.toggle("fixed-projection",L),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",L);for(let h1 of $.querySelectorAll("nav a"))if(h1.dataset.resume===(L?"pixel":"orbit"))h1.setAttribute("aria-current","page");else h1.removeAttribute("aria-current");if(L)M2(!1);else M2(Y("rotate-mode").getAttribute("aria-pressed")==="true");if(Y("north").disabled=L,L)document.title="云上校园 · 等距模式";clearTimeout(v2),B1.resume(),C(),h8();let k1=!Z2;if(k1)e2(new G2.Vector3,40,34,320),Z2=!0,Z=!0;if(Z)s2();if(k1&&y1?.cut?.id===n1)e=y1.cut,q1.cut(e);if(d8(),d&&Y("env-panel").hidden)Y("env-button").click();J8(),p2(),U2()},suspend(){if(Y7.cancel(),B1.suspend(),clearTimeout(v2),v2=setTimeout(()=>j1.release(),1e4),g.release(),clearTimeout(W8),i2=!1,$.classList.remove("manipulating"),u2?.motion(!1),B1.motion(!1),clearTimeout(K2),clearTimeout(b1),b1=0,cancelAnimationFrame(I1),I1=0,w3(!1),Y("env-button").getAttribute("aria-expanded")==="true")Y("env-button").click()},flush:J8}}export{KJ as mountOrbit};
