import{a as J3,b as N5,c as d6,d as l6,e as o6,f as n6,g as i6,h as s6,i as r6,j as a6}from"./app-2qn521mt.js";import{oa as e3,pa as T8,qa as d2,ra as c6}from"./app-qyyk46cj.js";import{sa as I0,ta as p5,ua as g3,va as M3,xa as W3,ya as _0}from"./app-tjks3bcf.js";import{Ma as c3,Na as P3,Oa as Q8,Pa as y2,Qa as h6,Ra as X0,Sa as U8,Ta as p6,Ua as m6,Wa as d3}from"./app-rxwzj15j.js";import{rc as Y1}from"./app-ch9kdhag.js";function Z5($,J){let X=J.info.offsets[$.id]??J.height($.origin[0],$.origin[2]),[N,_,Y,V,Q,W]=$.bounds;if((V-N)*(W-Y)<30&&Q-_<8){let D=[0,0.5,1].flatMap((K)=>[0,0.5,1].map((I)=>J.height(N+(V-N)*K,Y+(W-Y)*I))),O=_+X-Math.max(...D);if(O>0.15)X-=O}return X}function K5($,J,X,N,_){let Y=X.heading*Math.PI/180,V=X.span/_,Q=($-N/2)*V,W=(J-_/2)*V/Math.sin(X.pitch*Math.PI/180);return[Q*Math.cos(Y)+W*Math.sin(Y),W*Math.cos(Y)-Q*Math.sin(Y)]}function X5([$,J]){let X=J.x-$.x,N=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(X,N)),angle:Math.atan2(N,X)}}function K7($,J,X){if(X)return"transform";let[N,_]=J.map((Q,W)=>({x:Q.x-$[W].x,y:Q.y-$[W].y})),Y=Math.hypot(N.x+_.x,N.y+_.y)/2,V=Math.hypot(N.x-_.x,N.y-_.y)/2;if(Y>=5&&Y>V*1.4&&N.x*_.x+N.y*_.y>0)return"orbit";if(V>=5)return"transform";return null}function X7($,J,X,N,_,Y,V,Q){let W={...$},D=J[0],O=X[0];if(X.length===2){if(D=X5(J),O=X5(X),N==="orbit")return W.heading-=(O.x-D.x)*0.3,W.pitch=Math.max(20,Math.min(65,$.pitch-(O.y-D.y)*0.22)),W;W.span=Math.min(Q.max,Math.max(Q.min,$.span*D.distance/O.distance));let B=O.angle-D.angle;if(!_)W.heading+=Math.atan2(Math.sin(B),Math.cos(B))*180/Math.PI}let K=K5(D.x,D.y,$,Y,V),I=K5(O.x,O.y,W,Y,V);return W.x+=K[0]-I[0],W.z+=K[1]-I[1],W}function Y5($,{read:J,apply:X,limits:N,fixed:_,start:Y,end:V,pick:Q}){let W=new Map,D=[],O=[],K=null,I=null,B=0,M=()=>Array.from(W.values());function q(){if(cancelAnimationFrame(B),B=0,!W.size||W.size>2)return;let A=M();if(A.every((S,c)=>S.x===D[c].x&&S.y===D[c].y))return;if(A.length===2){let S=K7(O,A,_());if(S)K=S,O=A;if(!K)return}if(A.length===1&&I)return;X(X7(J(),D,A,K,_(),$.clientWidth,$.clientHeight,N())),D=A}function L(){D=M(),O=D,K=null}function z(A){let S=$.getBoundingClientRect();return{x:A.clientX-S.left,y:A.clientY-S.top}}function G(A){if(A.pointerType!=="touch")return;A.stopImmediatePropagation(),q();let S=z(A);if(I=W.size===0?S:null,!W.size)Y();W.set(A.pointerId,S),$.setPointerCapture(A.pointerId),L()}function F(A){if(!W.has(A.pointerId))return;A.stopImmediatePropagation();let S=z(A);if(I&&Math.hypot(I.x-S.x,I.y-S.y)>4)I=null;if(W.set(A.pointerId,S),!B)B=requestAnimationFrame(q)}function k(A){if(!W.has(A.pointerId))return;if(A.stopImmediatePropagation(),A.type==="pointerup")F(A);else I=null;if(q(),W.delete(A.pointerId),L(),!W.size){if(V(),I)Q(A.clientX,A.clientY)}I=null}function R(){cancelAnimationFrame(B),B=0,I=null;let A=[...W.keys()];W.clear(),L();for(let S of A)if($.hasPointerCapture(S))$.releasePointerCapture(S);if(A.length)V()}for(let[A,S]of Object.entries({pointerdown:G,pointermove:F,pointerup:k,pointercancel:k,lostpointercapture:k}))$.addEventListener(A,S,!0);return window.addEventListener("blur",R),{cancel:R}}import*as a2 from"three";var B3=[-2700,-4200,4400,2400];import*as h2 from"three";var x1={envSun:{value:new h2.Vector3(0,1,0)},envBeam:{value:new h2.Vector3(1,1,1)},envSky:{value:new h2.Vector3(0.7,0.7,0.7)},envGround:{value:new h2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new h2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLandMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new h2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new h2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new h2.Vector4},envPhenology:{value:new h2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new h2.Vector3},envGlow:{value:new h2.Vector3},envFocus:{value:new h2.Vector3},envEye:{value:new h2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new h2.Matrix4},envNearInfo:{value:new h2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new h2.Matrix4},envTopInfo:{value:new h2.Vector4(640,200,0,0)},envHeightMask:{value:0}},Q7=[0.085,0.16,0.33],V7=[0.05,0.06,0.07];function Q0($,J){let X=Math.max($,-3),N=1/(Math.sin(X*Math.PI/180)+0.15*Math.pow(X+3.885,-1.253));return Q7.map((_,Y)=>Math.exp(-(_+V7[Y]*(1+4*J))*N))}var Q5=($,J,X)=>{return $=Math.min(1,Math.max(0,($-J)/(X-J))),$*$*(3-2*$)},V0=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function B0({alt:$,cloud:J,rain:X,snow:N,haze:_,day:Y,twilight:V,daylight:Q}){let W=(h,v)=>Math.exp(-(((Y-h)/v)**2)),D=W(205,60),O=W(15,50)+W(365,50),K=0.08+0.1*D-0.03*O+0.6*_+0.15*X,I=Q0(60,K),B=Q0(Math.max($,-1),K).map((h,v)=>(h/I[v])**0.6),M=Q0(Math.max($,6),K).map((h,v)=>(h/I[v])**0.6),q=V0(M),L=[1.42,0.88,0.47],z=1-Q5($,-1,7),G=M.map((h,v)=>h/q*(1-z)+L[v]*z),F=Q5($,-1,0.6),k=Math.max(V0(B),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),R=0.92+0.06*Q,A=G.map((h)=>R*h*k*F*(1-J*0.94)),S=J*V*(0.3+0.08*Q-0.07*X+0.06*N),c=(0.72-0.14*Q*(1-J))*(1-J)+J,b=[(0.46+0.1*V+0.3*Q)*c+S,(0.55+0.09*V+0.255*Q)*c+S*0.97,(0.69+0.03*V+0.22*Q)*c+S*0.9],s=V0(b),M1=Math.min(1,K*0.9+_*0.6);b=b.map((h,v)=>h*(1-M1)+s*[1.03,1,0.96][v]*M1);let n=b.map((h,v)=>h*[0.7,0.66,0.56][v]+A[v]*0.16*[1,0.96,0.88][v]);return{beam:A,sky:b,ground:n}}function V5($,J,X){let N=null,_=0,Y=new h2.OrthographicCamera;Y.layers.set(2);let V=new h2.Color(16777215);return{render(Q,W,D,O){if(_!==D)N?.dispose(),N=new h2.WebGLRenderTarget(D,D,{minFilter:h2.NearestFilter,magFilter:h2.NearestFilter,generateMipmaps:!1}),_=D;let K=new h2.Box3().setFromPoints(W),I=K.getCenter(new h2.Vector3);Y.position.set(I.x,K.max.y+10,I.z),Y.up.set(0,0,-1),Y.lookAt(I.x,K.min.y,I.z),Y.updateMatrixWorld();let B=Math.max(K.max.x-K.min.x,K.max.z-K.min.z);Object.assign(Y,{left:-B/2,right:B/2,top:B/2,bottom:-B/2,near:1,far:K.max.y-K.min.y+20}),Y.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),J.envTopInfo.value.set(B,Y.far-Y.near,0,0);let{background:M,overrideMaterial:q}=Q,L=$.getRenderTarget();Q.background=V,Q.overrideMaterial=X;let z=(G)=>{$.setRenderTarget(G),$.render(Q,Y)};if(O)O(N,z);else z(N);$.setRenderTarget(L),Q.overrideMaterial=q,Q.background=M,J.envTop.value=N.texture},dispose(){N?.dispose(),J.envTop.value=null}}}var Y8=`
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
`;var B7=40;function B5($,J,X){let N=new a2.Scene,_=new a2.Camera,Y=new a2.Frustum,V=new a2.Matrix4,Q=J.map(([F,k])=>new a2.Box3(new a2.Vector3(F,-12,k),new a2.Vector3(F+64,20,k+64))),W=matchMedia("(prefers-reduced-motion: reduce)"),D={...x1,frame:{value:null},crop:{value:new a2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new a2.Matrix4},upUV:{value:new a2.Vector2},ceiling:{value:1},texel:{value:new a2.Vector2(1,1)}},O=new a2.Vector4,K=new a2.ShaderMaterial({uniforms:D,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),I=new a2.Mesh(new a2.PlaneGeometry(2,2),K);I.frustumCulled=!1,N.add(I);let B,M;function q(){clearTimeout(B),cancelAnimationFrame(M)}function L(){if(document.hidden||!D.frame.value)return;if(D.seconds.value=performance.now()/1000,$.render(N,_),D.waves.value>0&&!W.matches)B=setTimeout(()=>{M=requestAnimationFrame(L)},40)}function z(F){return F.updateMatrixWorld(),Y.setFromProjectionMatrix(V.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse)),Q.some((k)=>Y.intersectsBox(k))}function G(){if(q(),!document.hidden)X()}return W.addEventListener("change",G),document.addEventListener("visibilitychange",G),{reach(F){return F.updateMatrixWorld(),O.set(0,1,0,0).applyMatrix4(F.matrixWorldInverse),2*B7*Math.abs(O.y)},eligible(F){return!W.matches&&!document.hidden&&z(F)},present(F,k,R){q(),D.frame.value=k.texture,D.crop.value.copy(k.crop),D.ceiling.value=k.ceiling??1;let A=k.texture.image;if(A?.width)D.texel.value.set(1/A.width,1/A.height);D.waves.value=R,D.toWorld.value.multiplyMatrices(F.matrixWorld,F.projectionMatrixInverse),O.set(0,1,0,0).applyMatrix4(F.matrixWorldInverse).applyMatrix4(F.projectionMatrix),D.upUV.value.set(O.x*0.5,O.y*0.5),L()},stop:q,release(){q(),D.frame.value=null}}}var v8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",H7={gate:v8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:v8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:v8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:v8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:v8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:v8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:v8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:v8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:v8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:v8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:v8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:v8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:v8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},N7=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function W7($="",J=""){for(let X of[$,J])for(let[N,_]of N7)if(_.test(X))return N;return"pin"}function H5($,J){return H7[W7($,J)]}function W5($,J,X){let[N,_,Y,V]=N5.bounds,Q=360,W=J.getAzimuthalAngle(),D=J.getPolarAngle(),O=Math.sin(W),K=Math.cos(W),I=Math.max(0.1,Math.cos(D)),B=Math.sin(D)/I,M=($.right-$.left)/($.top-$.bottom),q=M*Math.abs(K)+Math.abs(O)/I,L=M*Math.abs(O)+Math.abs(K)/I,z=Math.min((Y-N-720)/q,(V-_-720)/L),G=Math.min(($.top-$.bottom)/$.zoom,z),F=J.target,k=(h,v,C)=>Math.max(v,Math.min(C,h));F.y=k(F.y,-10,100);let R=G*q/2,A=G*L/2,S=F.y*B*O,c=F.y*B*K;F.x=k(F.x,Math.max(X[0],N+360+R+S),Math.min(X[2],Y-360-R+S)),F.z=k(F.z,Math.max(X[1],_+360+A+c),Math.min(X[3],V-360-A+c));let b=G*0.65*B+500,s=Math.max(3600,b+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(s).add(F);let M1=($.top-$.bottom)/G,n=s+b+400;if(Math.abs($.zoom-M1)>0.0000000001||Math.abs($.far-n)>0.001)$.zoom=M1,$.far=n,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as E8 from"three";function M5($){let J=new E8.OrthographicCamera,X=new E8.Matrix4,N=new E8.Matrix4,_=new E8.Vector2,Y=new E8.Vector4,V={texture:null,crop:Y,drawn:!1,ceiling:1},Q=new Map,W=null,D="",O=!1,K=!1,I=!1,B=[0,0,0,0],M=[],q=new E8.Vector3;function L(G,F){let k=1/0,R=1/0,A=-1/0,S=-1/0;for(let c of M)for(let b=0;b<8;b++){q.set(b&1?c.max.x:c.min.x,b&2?c.max.y:c.min.y,b&4?c.max.z:c.min.z).applyMatrix4(N);let s=(q.x+1)/2*G,M1=(q.y+1)/2*F;k=Math.min(k,s),R=Math.min(R,M1),A=Math.max(A,s),S=Math.max(S,M1)}return k=Math.max(B[0],Math.floor(k)-2),R=Math.max(B[1],Math.floor(R)-2),A=Math.min(B[2],Math.ceil(A)+2),S=Math.min(B[3],Math.ceil(S)+2),A>k&&S>R?[k,R,A-k,S-R]:null}function z(G){X.copy(N).multiply(G.matrixWorld).multiply(G.projectionMatrixInverse);let F=X.elements;Y.set(F[0],F[5],(1+F[12]-F[0])/2,(1+F[13]-F[5])/2)}return{get damageDraw(){return Boolean(V.damageDraw)},invalidate(){O=!1,M.length=0},damage(G){if(!O)return;for(let F of G)M.push(F.clone())},get scissored(){return O&&I},fill(){if(!O||!I)return!1;return O=!1,K=!1,!0},release(){for(let G of Q.values())G.dispose();Q.clear(),W=null,D="",V.texture=null,O=!1},capture(G,F,k=1,R=4,A=0,S=!1){if(G.updateMatrixWorld(),$.getDrawingBufferSize(_),k<1)_.set(Math.max(1,Math.round(_.x*k)),Math.max(1,Math.round(_.y*k)));R=Math.min(R,$.capabilities.maxSamples);let c=k+"/"+R;if(c!==D)D=c,O=!1,W=Q.get(D)||null;V.drawn=!1;let b=0.87,s=Math.ceil(_.y*(1/b-1)/2),M1=A||S?Math.ceil(_.y*0.75):0,n=(G.top-G.bottom)/G.zoom/_.y,h=A?Math.min(s+M1,Math.max(s,Math.ceil(A/n))):0,v=_.x+2*Math.ceil(_.x*(1/b-1)/2),C=_.y+2*s+M1;if(!W){W=new E8.WebGLRenderTarget(v,C,{minFilter:E8.LinearFilter,magFilter:E8.LinearFilter,generateMipmaps:!1,samples:R}),Q.set(D,W);for(let[u,Q1]of Q)if(Q.size>2&&Q1!==W)Q1.dispose(),Q.delete(u)}else if(W.width!==v||W.height!==C)W.setSize(v,C),O=!1;if(O)z(G);if(O)Y.z=Math.round(Y.z*v)/v,Y.w=Math.round(Y.w*C)/C;let $1=Y.z*v,K1=Y.w*C,U1=$1+Y.x*v,I1=Math.min(C,K1+Y.y*C+h),B1=16,q1=!O||J.quaternion.angleTo(G.quaternion)>0.000001||Math.abs(Y.x*v/_.x-1)>0.00001||Math.abs(Y.y*C/_.y-1)>0.00001;if(q1||$1<B[0]+(A&&B[0]>0?B1:0)-0.001||K1<B[1]-0.001||U1>B[2]-(A&&B[2]<v?B1:0)+0.001||I1>B[3]+0.001||K1+Y.y*C>B[3]+0.001){J.copy(G),J.left*=v/_.x,J.right*=v/_.x;let u=G.top+G.bottom+M1*(G.top-G.bottom)/_.y/G.zoom,Q1=(G.top-G.bottom)*(_.y+2*s+M1)/_.y/2;J.top=u/2+Q1,J.bottom=u/2-Q1,J.updateProjectionMatrix(),J.updateMatrixWorld(),N.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let _1=(v-_.x)/2,k1=K&&q1;I=k1;let h1=A?Math.min(C,2*s+_.y+h):C-M1;if(k1)B.splice(0,4,Math.max(0,_1-(A?B1:0)),s,Math.min(v,_1+_.x+(A?B1:0)),A?h1:s+_.y);else B.splice(0,4,0,0,v,h1);let H2=$.getRenderTarget();W.scissor.set(B[0],B[1],B[2]-B[0],B[3]-B[1]),W.scissorTest=k1,$.setRenderTarget(W);try{F(J)}finally{W.scissorTest=!1,W.scissor.set(0,0,v,C),$.setRenderTarget(H2)}O=!0,V.drawn=!0,M.length=0,z(G),K=!0}else if(M.length){let u=L(v,C);if(M.length=0,u){let Q1=$.getRenderTarget();W.scissor.set(...u),W.scissorTest=!0,$.setRenderTarget(W),V.damageDraw=!0;try{F(J)}finally{V.damageDraw=!1,W.scissorTest=!1,W.scissor.set(0,0,v,C),$.setRenderTarget(Q1)}V.drawn=!0}K=!1}else K=!1;return V.texture=W.texture,V.ceiling=B[3]/C,V}}}function U5($,J=1){let X=[];return{push(){if(typeof $.fenceSync!=="function"||$.isContextLost())return;let N=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);if(N)X.push({sync:N,at:performance.now()}),$.flush()},full(){if($.isContextLost())X.length=0;while(X.length){let{sync:N,at:_}=X[0];if($.getSyncParameter(N,$.SYNC_STATUS)!==$.SIGNALED&&performance.now()-_<5000)break;$.deleteSync(N),X.shift()}return X.length>J}}}import*as v2 from"three";import*as E5 from"three";var G5={"art/3d/campus-first.bin.gz":{revision:"fda55b3ee654c899",scale:0.06,sha:"680fd2cfe185025e",source:"art/3d/catalog.json",triangles:29545},"art/3d/geography-first.webp":{revision:"07bd14759bd7e4b4",sha:"542c60bfadc7cb0a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"8612b568710a4b24",sha:"0dd21f9a2eaaec27",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"85965cd9deb3eecf",sha:"381e8d171cccb149",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"1902b1269a28cc15",sha:"c0f24019e30fd8e8",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"0e355544d0266bf1",sha:"3848968e363a1bb8",source:"art/tsinghua/terrain.dat"}};var W0=250,u3=0,D5=0,H0=0,I5=-1/0,w3=new Set;function _5(){I5=performance.now()}function O5(){let $=performance.now();for(let J of w3)if($-J.seen>2000)w3.delete(J);return w3.size>0}function M0($){if($>250)u3=3,D5=performance.now()+Math.min(30000,Math.max(2000,3*$));else u3=Math.max(0,u3-1)}function U0($){H0=Math.max(H0,performance.now()+$)}var N0=0;try{new PerformanceObserver(($)=>{for(let J of $.getEntries())if(J.duration>=500)N0=Math.max(N0,J.startTime+J.duration+Math.min(20000,4*J.duration))}).observe({type:"longtask"})}catch{}function H3(){let $=performance.now();return u3>0&&$<D5||$<H0||$<N0}function O3($,J,X){if(U7($,J,X)>=X)return w3.delete($),X;return $.seen=performance.now(),w3.add($),$.progress}function U7($,J,X){if($.last===void 0)return $.first=J,$.last=J,$.elapsed=0,$.progress=H3()?X:0;let N=J-$.last;if(N>250||$.first<=I5)return X;return $.elapsed=($.elapsed||0)+Math.min(50,Math.max(0,N)),$.last=J,$.progress=Math.max($.elapsed,Math.max(0,J-$.first)*X/Math.max(1000,X))}function I8($,J){let X=globalThis.campusEarly,N=X?.get($);if(N)return X.delete($),N;return fetch($,J)}function G0($){let J=G5[$]?.revision;return J?$+"?v="+J:$}function F3($){let J=G0($);return globalThis.campusEarly?.has(J)?J:null}function h3(){let $;return{promise:new Promise((X)=>{$=X}),open:$}}var L5=h3(),A5=h3(),P5=h3(),p3=L5.promise,x8=A5.promise,G7=P5.promise;function C5(){A5.open()}var N3=x8.then(()=>s8()),q5=h3(),E3=q5.promise.then(()=>s8());function T5(){q5.open()}function R5(){L5.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function S5(){P5.open()}var s8=()=>G7.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)})),F5=Promise.resolve();function Y3($){let J=F5.then(()=>new Promise((X)=>{if(!O5()||document.hidden){setTimeout(X,0);return}_5(),requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(X,0)))})).then($);return F5=J.catch(()=>{}),J}async function D7($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let X=URL.createObjectURL($);try{let N=new Image;return N.src=X,await N.decode(),N}finally{URL.revokeObjectURL(X)}}async function W8($,{priority:J,cache:X,flipY:N=!1}={}){let _={...J&&{priority:J},...X&&{cache:X}},Y=await(J||X?fetch($,_):I8($));if(!Y.ok)throw Error($+" "+Y.status);let V=await D7(await Y.blob(),N),Q=new E5.Texture(V);return Q.flipY=N&&!(globalThis.ImageBitmap&&V instanceof ImageBitmap),Q.needsUpdate=!0,Q}import*as A8 from"three";function v3($,J,X,N){let _=X.reduce((M,q)=>M+q.position.length/3,0),Y=Object.fromEntries(Object.entries(N).map(([M,q])=>[M,new Float32Array(_*q)])),V=Object.fromEntries(Object.entries(Y).map(([M,q])=>[M,new A8.BufferAttribute(q,N[M])])),Q=()=>{let M=new A8.BufferGeometry;for(let[q,L]of Object.entries(V))M.setAttribute(q,L);return M},W=[],D=Y.position,O=new A8.Vector3,K=0;for(let M of X){let q=M.position.length/3;for(let[F,k]of Object.entries(Y))k.set(M[F],K*N[F]);let L=Q();L.setDrawRange(K,q);let z=L.boundingBox=new A8.Box3;for(let F=K;F<K+q;F++)z.expandByPoint(O.fromArray(D,F*3));L.boundingSphere=z.getBoundingSphere(new A8.Sphere);let G=new A8.Mesh(L,J);$.add(G),W.push(G),K+=q}let I=Q();I.boundingBox=W.reduce((M,q)=>M.union(q.geometry.boundingBox),new A8.Box3),I.boundingSphere=I.boundingBox.getBoundingSphere(new A8.Sphere);let B=new A8.Mesh(I,J);return B.visible=!1,$.add(B),{setWide(M){if(B.visible===M)return;B.visible=M;for(let q of W)q.visible=!M}}}var D0=null;function j5($){D0=$}function r8($,J){if(!D0){J();return}let X=!1,N=()=>{if(!X)X=!0,J()};D0($).then(N,N)}var a8=-1,m3=-0.5,z5=2.5;var k5="art/tsinghua/";async function x3($){return d2(k5+$+".json",{options:{cache:"no-cache"},fetcher:I8})}async function w5(){await x8;let[$,J,X]=await Promise.all([d2(k5+"street-mesh.bin.gz",{read:"blob"}),x3("field-lines"),x3("oneway")]),N=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(N.length%7)throw Error("Incomplete regional pavement mesh");return{packed:N,lines:J,directions:X}}function v5($,J,X,N){let _=new v2.Group,Y=new Map,V=null,Q=!1,W=()=>new v2.BufferGeometry().setAttribute("position",new v2.Float32BufferAttribute([],3)),D=2,O={value:0},K=new v2.Vector2,I=new v2.MeshBasicMaterial({color:14737102,side:v2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,transparent:!0,depthWrite:!1,blending:v2.CustomBlending,blendEquation:v2.AddEquation,blendSrc:v2.SrcAlphaFactor,blendDst:v2.OneMinusSrcAlphaFactor,blendSrcAlpha:v2.ZeroFactor,blendDstAlpha:v2.OneFactor});I.onBeforeCompile=(L)=>{L.uniforms.linePixel=O,L.vertexShader=L.vertexShader.replace("void main() {",`attribute vec3 across;uniform float linePixel;varying float vCover;
void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float hw=length(across),need=.5*${D.toFixed(2)}*linePixel;vCover=1.;
        if(hw>0. && hw<need){transformed+=across*(need/hw-1.);vCover=hw/need;}`),L.fragmentShader=L.fragmentShader.replace("void main() {",`varying float vCover;
void main() {`).replace("vec4 diffuseColor = vec4( diffuse, opacity );","vec4 diffuseColor = vec4( diffuse, opacity*vCover );")};let B=new v2.Mesh(W(),I);B.onBeforeRender=(L,z,G)=>{if(!G.isOrthographicCamera){O.value=0;return}let F=L.getRenderTarget(),k=F?F.height:L.getDrawingBufferSize(K).y;O.value=(G.top-G.bottom)/G.zoom/Math.max(1,k)};let M=new v2.Mesh(W(),new v2.MeshBasicMaterial({color:16772013,side:v2.DoubleSide}));M.visible=!1,_.add(M),$.add(_,B),Promise.all([X,s8()]).then(([L])=>Y3(()=>q(L))).catch((L)=>console.error("Regional streets",L));function q({packed:L,lines:z,directions:G}){let F=new v2.ShaderMaterial({uniforms:J.thematic,side:v2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${Y8}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let S=0;S<L.length;S+=7){let c=L[S+6],b=Math.floor(L[S]/24000)+","+Math.floor(L[S+1]/24000);if(!Y.has(b))Y.set(b,{pos:[],kind:[]});let s=Y.get(b);for(let M1=0;M1<3;M1++){let n=L[S+M1*2]/100,h=L[S+M1*2+1]/100,v=c===1?0.19:c===2?0.11:c===3?0.13:0.23+(c-4)*0.035;s.pos.push(n,J.height(n,h)+v,h),s.kind.push(c)}}if(Y.size)V=v3(_,F,[...Y.values()].map((S)=>({position:S.pos,roadType:S.kind})),{position:3,roadType:1}),V.setWide(Q),_.traverse((S)=>{if(S.isMesh)S.renderOrder=m3});let k=[],R=[];for(let S of z)for(let c=1;c<S.length;c++){let C=function($1,K1){let U1=b[0]+(s[0]-b[0])*$1+n*K1,I1=b[1]+(s[1]-b[1])*$1+h*K1;return[U1,J.height(U1,I1)+0.06,I1]},b=S[c-1],s=S[c],M1=Math.hypot(s[0]-b[0],s[1]-b[1]);if(M1<0.01)continue;let n=(s[1]-b[1])*0.09/M1,h=(b[0]-s[0])*0.09/M1,v=Math.ceil(M1/3);for(let $1=0;$1<v;$1++){let K1=$1/v,U1=($1+1)/v;for(let I1 of[C(K1,-1),C(U1,-1),C(U1,1),C(K1,-1),C(U1,1),C(K1,1)])k.push(...I1);for(let I1 of[-1,-1,1,-1,1,1])R.push(n*I1,0,h*I1)}}B.geometry.dispose(),B.geometry=new v2.BufferGeometry,B.geometry.setAttribute("position",new v2.Float32BufferAttribute(k,3)),B.geometry.setAttribute("across",new v2.Float32BufferAttribute(R,3));let A=[];for(let[S,c,b,s]of G)for(let[M1,n]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let h=S+M1*b-n*s,v=c+M1*s+n*b;A.push(h,J.height(h,v)+0.53,v)}M.geometry.dispose(),M.geometry=new v2.BufferGeometry,M.geometry.setAttribute("position",new v2.Float32BufferAttribute(A,3)),N()}return{roads:_,sports:B,guide:M,setWide(L){Q=L,V?.setWide(L)}}}import*as K8 from"three";var x5=1.5,I7=0.55,b8=0.85,L3=1.5;function _7($){let J=new DataView($),X=J.getInt32(0,!0),N=[],_=4;for(let Y=0;Y<X;Y++){let V=J.getUint16(_,!0),Q=J.getUint8(_+2),W=J.getUint8(_+3),D=J.getUint8(_+4),O=J.getUint8(_+5)/8;_+=6;let K=J.getInt32(_,!0),I=J.getInt32(_+4,!0);_+=8;let B=[[K/4,I/4]];for(let q=1;q<V;q++)K+=J.getInt16(_,!0),I+=J.getInt16(_+2,!0),_+=4,B.push([K/4,I/4]);let M=new Uint8Array($,_,V-1).slice();_+=V-1,N.push({points:B,cls:Q,lanes:W,oneway:D&1,layer:D>>1&7,over:D>>4&1,inner:D>>5&1,link:D>>6&1,half:O,marks:M})}for(let Y=J.getInt32(_,!0),V=_+4;Y>0;Y--){let Q=N[J.getInt32(V,!0)],W=Q.points.length;V+=4,Q.lift=Array.from({length:W},(D,O)=>J.getUint16(V+2*O,!0)/100),V+=2*W,Q.edges=new Uint8Array($,V,W-1),V+=W-1}return N}async function g5(){await x8;let $=await d2("art/environment/city-streets.bin.gz",{read:"blob"});return _7(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function f5($,J,X,N,_,Y,V=Y){let Q={...N.thematic,viewport:{value:new K8.Vector2(1,1)},depthScale:{value:0.0001}},W=new K8.ShaderMaterial({uniforms:Q,side:K8.DoubleSide,vertexShader:`
    uniform vec2 viewport;
    attribute vec2 miter;attribute vec4 road;attribute vec3 meta;
    varying vec3 p;varying vec2 lateral;varying vec3 info;varying float along,mark;
    void main(){
      float hw=road.x,side=road.y;
      vec3 m=vec3(miter.x,0.,miter.y);
      vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(position+m,1.);
      // Pixels per metre across the road (the miter vector is ≥ 1 m long): the ribbon is the
      // carriageway plus a margin of ${x5} px for the fragment shader's box filter.
      float ppm=max(length((b.xy/b.w-a.xy/a.w)*viewport*.5),1e-4);
      float reach=hw+${x5}/ppm;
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
    ${Y8}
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
    }`}),D=new K8.Mesh(new K8.BufferGeometry,W);D.frustumCulled=!1,D.visible=!1;let O={position:[],normal:[]},K=new K8.Mesh(new K8.BufferGeometry,new K8.ShaderMaterial({uniforms:Q,side:K8.DoubleSide,vertexShader:`
    varying vec3 p,n;
    void main(){p=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
    ${Y8}
    uniform bool roads,waterMask;varying vec3 p,n;
    void main(){
      if(!roads)discard;
      // The 35 cm tops of the parapets, then the walls, fall under a pixel in wide views and broke
      // the ramps into pale dots: there they ease into the asphalt's tone, and a ramp reads as one road.
      float px=max(length(dFdx(p)),length(dFdy(p)));
      vec3 ink=mix(vec3(.56,.555,.54),vec3(.375,.38,.375),n.y>.5?smoothstep(.35,1.3,px):smoothstep(.8,2.,px));
      vec3 lit=surfaceLight(ink,p,normalize(n),.7,.7,.35,.92,.02);
      gl_FragColor=vec4(mix(envHaze,lit,citySample(p).b),waterMask?.97:1.);
    }`}));K.layers.enable(2),K.visible=!1,$.add(K),K.onBeforeRender=(L,z,G)=>{if(G.layers.mask===4&&G.matrixWorld.elements[9]>0.9999)K.geometry.setDrawRange(0,0)},K.onAfterRender=()=>K.geometry.setDrawRange(0,1/0);let I=new K8.Vector2;D.onBeforeRender=(L,z,G)=>{L.getDrawingBufferSize(I);let F=L.getRenderTarget();if(F)I.set(F.width,F.height);Q.viewport.value.copy(I),Q.depthScale.value=0.2/Math.max(1,G.far-G.near)},$.add(D),Promise.all([_,s8()]).then(([L])=>Y3(()=>B(L))).catch((L)=>console.error("City streets",L));function B(L){let[z,G,F,k]=X,R=[],A=[],S=[],c=[],b=[],s=new Map,M1=(v)=>v.join();for(let v of L)if(v.lift)for(let[C,$1,K1]of[[v.points[0],v.points[1],1],[v.points.at(-1),v.points.at(-2),-1]]){let U1=Math.hypot($1[0]-C[0],$1[1]-C[1]),I1=M1(C);if(!s.has(I1))s.set(I1,[]);s.get(I1).push({r:v,dir:[($1[0]-C[0])*K1/U1,($1[1]-C[1])*K1/U1]})}let n=(v,C,$1)=>{let K1=v.lift&&(s.get(M1(C))||[]).filter((U1)=>U1.r!==v&&U1.r.half===v.half&&U1.dir[0]*$1[0]+U1.dir[1]*$1[1]>0.8);return K1?.length===1?K1[0].dir:null};for(let v of L){let C=[],$1=[];for(let p=1;p<v.points.length;p++){let[g,m]=v.points[p-1],[S1,G1]=v.points[p],a1=Math.hypot(S1-g,G1-m),N2=Math.max(g,S1)>z-50&&Math.min(g,S1)<F+50&&Math.max(m,G1)>G-50&&Math.min(m,G1)<k+50,t1=v.lift?1:Math.max(1,Math.ceil(a1/(N2?12:400)));for(let Q2=p===1?0:1;Q2<=t1;Q2++)if(C.push([g+(S1-g)*Q2/t1,m+(G1-m)*Q2/t1]),Q2>0)$1.push(v.marks[p-1])}if(C.length<2)continue;let K1=[0];for(let p=1;p<C.length;p++)K1.push(K1[p-1]+Math.hypot(C[p][0]-C[p-1][0],C[p][1]-C[p-1][1]));let U1=C.map(([p,g])=>J(p,g)),I1=new Float32Array(C.length);for(let p=1;p<C.length;p++){let[g,m]=C[p-1],[S1,G1]=C[p],a1=K1[p]-K1[p-1],N2=Math.ceil(a1/3),t1=0;if(a1<60)for(let Q2=1;Q2<N2;Q2++){let $2=Q2/N2;t1=Math.max(t1,J(g+(S1-g)*$2,m+(G1-m)*$2)-(U1[p-1]+(U1[p]-U1[p-1])*$2))}I1[p-1]=Math.max(I1[p-1],t1),I1[p]=Math.max(I1[p],t1)}if(v.lift)for(let p=0;p<C.length;p++)U1[p]+=v.lift[p],I1[p]*=Math.max(0,1-2*v.lift[p]);let B1=v.half,q1=(p,g)=>{let m=g[0]-p[0],S1=g[1]-p[1],G1=Math.hypot(m,S1)||1;return[m/G1,S1/G1]},u=q1(C[0],C[1]),Q1=q1(C.at(-2),C.at(-1)),_1=[],k1=C.length-1,h1=n(v,C[0],u),H2=n(v,C[k1],Q1),Y2=(p,g)=>v.lift&&v.lift[p]>0.3?(U1[p]+I1[p]-U1[g]-I1[g])/Math.max(1,Math.abs(K1[p]-K1[g]))*B1-0.03:0;_1.push([C[0][0]-u[0]*B1,C[0][1]-u[1]*B1,U1[0]+I1[0]+Y2(0,1),-u[1],u[0],-B1]);for(let p=0;p<=k1;p++){let g=p?q1(C[p-1],C[p]):h1||u,m=p<k1?q1(C[p],C[p+1]):H2||Q1,S1=-(g[1]+m[1]),G1=g[0]+m[0],a1=Math.hypot(S1,G1);if(a1<0.001)S1=-g[1],G1=g[0];else S1/=a1,G1/=a1;let N2=Math.max(0.5,S1*-g[1]+G1*g[0]);_1.push([C[p][0],C[p][1],U1[p]+I1[p],S1/N2,G1/N2,K1[p]])}_1.push([C[k1][0]+Q1[0]*B1,C[k1][1]+Q1[1]*B1,U1[k1]+I1[k1]+Y2(k1,k1-1),-Q1[1],Q1[0],K1[k1]+B1]);for(let p=1;p<_1.length;p++){if(p===1&&h1||p===_1.length-1&&H2)continue;let g=p===1||p===_1.length-1?0:$1[p-2],m=R.length/3;for(let[S1,G1,a1,N2,t1,Q2]of[_1[p-1],_1[p]])for(let $2 of[-1,1])R.push(S1,a1,G1),A.push(N2,t1),S.push(v.half,$2,Q2,g),c.push(v.lanes,v.oneway,v.cls+4*v.layer+32*(v.over||v.inner)+64*v.link);b.push(m,m+1,m+2,m+1,m+3,m+2)}if(v.lift)q(v,_1)}let h=D.geometry;if(h.setAttribute("position",new K8.Float32BufferAttribute(R,3)),h.setAttribute("miter",new K8.Float32BufferAttribute(A,2)),h.setAttribute("road",new K8.Float32BufferAttribute(S,4)),h.setAttribute("meta",new K8.Float32BufferAttribute(c,3)),h.setIndex(b),O.position.length){let v=K.geometry;v.setAttribute("position",new K8.Float32BufferAttribute(O.position,3)),v.setAttribute("normal",new K8.Float32BufferAttribute(O.normal,3)),v.computeBoundingSphere(),K.visible=!0}D.visible=!0,V(),Y()}function M(L,z,G,F,k){for(let R of[L,z,G,z,F,G])O.position.push(...R),O.normal.push(...k)}function q(L,z){let G=(A,S,c)=>{let b=z[A+1];return[b[0]+b[3]*S,c,b[1]+b[4]*S]},F=(A)=>z[A+1][2],k=L.layer>0,R=L.half+I7;for(let A=0;A<L.edges.length;A++){let S=L.edges[A],c=F(A),b=F(A+1);if(Math.max(L.lift[A],L.lift[A+1])<0.3)continue;let s=S&1?-R:-L.half,M1=S&2?R:L.half;if(M(G(A,s,c-0.06),G(A,M1,c-0.06),G(A+1,s,b-0.06),G(A+1,M1,b-0.06),[0,1,0]),k)M(G(A,s,c-L3),G(A,M1,c-L3),G(A+1,s,b-L3),G(A+1,M1,b-L3),[0,-1,0]);for(let[n,h]of[[1,-1],[2,1]]){if(!(S&n))continue;let v=[z[A+1][3]*h,0,z[A+1][4]*h],C=Math.hypot(v[0],v[2]);v[0]/=C,v[2]/=C;let $1=(R-0.35)*h,K1=R*h,U1=(q1,u)=>{if(k)return u-L3;let Q1=G(q1,K1,0);return Math.min(u,J(Q1[0],Q1[2]))-0.5};M(G(A,$1,c+b8),G(A,K1,c+b8),G(A+1,$1,b+b8),G(A+1,K1,b+b8),[0,1,0]),M(G(A,K1,c+b8),G(A,K1,U1(A,c)),G(A+1,K1,b+b8),G(A+1,K1,U1(A+1,b)),v),M(G(A,$1,c+b8),G(A,$1,c-0.06),G(A+1,$1,b+b8),G(A+1,$1,b-0.06),[-v[0],0,-v[2]]);let I1=[z[A+2][0]-z[A+1][0],0,z[A+2][1]-z[A+1][1]],B1=Math.hypot(I1[0],I1[2]);if(!(A&&L.edges[A-1]&n))M(G(A,$1,c+b8),G(A,K1,c+b8),G(A,$1,c-0.06),G(A,K1,c-0.06),[-I1[0]/B1,0,-I1[2]/B1]);if(!(L.edges[A+1]&n))M(G(A+1,$1,b+b8),G(A+1,K1,b+b8),G(A+1,$1,b-0.06),G(A+1,K1,b-0.06),[I1[0]/B1,0,I1[2]/B1])}if(S&4){let n=c-L3,h=z[A+1],v=[h[3],h[4]],C=[v[1],-v[0]],$1=(U1,I1,B1,q1)=>{let u=(Q1,_1,k1)=>[h[0]+v[0]*(U1+Q1*I1)+C[0]*_1*0.6,k1,h[1]+v[1]*(U1+Q1*I1)+C[1]*_1*0.6];for(let[Q1,_1]of[[1,0],[-1,0],[0,1],[0,-1]]){let k1=Q1?[Q1,-1]:[-1,_1],h1=Q1?[Q1,1]:[1,_1];M(u(...k1,B1),u(...h1,B1),u(...k1,q1),u(...h1,q1),[v[0]*Q1+C[0]*_1,0,v[1]*Q1+C[1]*_1])}},K1=J(h[0],h[1])-1;$1(0,L.half*0.75,n-0.9,n);for(let U1 of L.half>4.5?[-L.half*0.5,L.half*0.5]:[0])$1(U1,0.6,K1,n-0.9)}}}return{mesh:D,decks:K}}import*as l1 from"three";function O7($,J,X,N,_){let Y=document.createElement("canvas");Y.width=Y.height=$*2;let V=Y.getContext("2d");if(!V)return"none";V.scale(2,2),V.lineCap="round";let Q=X==="rain"||X==="mixed"||X==="hail",W=Q?J?14800:10500:J?22500:16500,D=Math.round($*$*N/W),O=Math.ceil(Math.sqrt(D)),K=Math.ceil(D/O);for(let I=0;I<D;I++){let B=(I%O+0.09+Math.random()*0.82)*$/O,M=(Math.floor(I/O)+0.12+Math.random()*0.7)*$/K,q=0.65+Math.random()*0.35;if(V.globalAlpha=q,V.beginPath(),X==="rain"||Q&&I%3!==0){let L=(J?10:6)*q;V.moveTo(B,M),V.lineTo(B+L*0.16,M+L),V.lineWidth=J?1.1:0.9,V.strokeStyle=J?"#eaf3f986":_?"#bdd6e85c":"#cbdce672",V.stroke()}else V.arc(B,M,(X==="grains"||X==="hail"?1.1:J?1.9:1.25)*q,0,2*Math.PI),V.fillStyle=J?"#fffef0ec":"#dfecf5bb",V.fill()}return"url("+Y.toDataURL()+")"}function b5($,J){let X=$.querySelector(".sky-wash"),N=matchMedia("(prefers-reduced-motion: reduce)"),_=new Map,Y="clear",V=!1,Q=!1,W=!0;function D(){let{particles:O,rain:K,snow:I}=W3[Y],B=W&&!V&&!document.hidden&&!N.matches&&O&&$.isConnected;if(B){let M=Y+(Q?"-night":"");if(J.dataset.tile!==M){if(!_.has(M))_.set(M,[331,463].map((z,G)=>O7(z,G===1,O,(O==="rain"?0.75:0.45)+3.6*Math.max(K*K,I*I),Q)));let[q,L]=_.get(M);J.style.setProperty("--far-particles",q),J.style.setProperty("--near-particles",L),J.dataset.tile=M,J.dataset.weather=["rain","hail"].includes(O)?"rain":"snow",J.dataset.heavy=String(I>0.8)}}J.hidden=!B}return document.addEventListener("visibilitychange",D),N.addEventListener("change",D),{update(O,K,I,B){Y=O,Q=K<0.35,W=B,X.hidden=!B;let M=W3[O],q=M.cloud>0.3||M.haze>0.7||M.snow>0.15||M.rain>0.25,L=(k,R,A)=>{return k=Math.min(1,Math.max(0,(k-R)/(A-R))),k*k*(3-2*k)},z=1-L(I,4,16),G=1-L(I,-4,0.5),F=1-L(I,-9,-4);X.dataset.tone=q&&!Q?M.snow>0.15?"snow":M.haze>0.7?"fog":M.rain>0.25?"rain":"cloud":"sky";for(let[k,R]of[["--golden",z],["--blue",G],["--night",q?1:F]])X.style.setProperty(k,R.toFixed(3));D()},suspend(){V=!0,D()},resume(){V=!1,D()}}}var m2=l1.MathUtils.smoothstep,F7=[0.96,0.97,1.04],E7=[0.9,0.9,0.92],L7={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},A7=new l1.Vector3;function y5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function u5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var U3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function P7($){let J=B0($),{alt:X}=$,N=1+0.6*(1-m2(X,2,12))*(1-m2(-X,1.5,7));if(N>1){for(let I of["sky","ground"])J[I]=J[I].map((B)=>B*N);J.beam=J.beam.map((I)=>I*(1+(N-1)*0.5))}let _=m2(X,3,14);if(_<=0)return h5(J,$);let Y=B0({...$,alt:Math.max(X,55),daylight:1}),V=U3(J.beam),Q=U3(Y.beam);if(V>0.0001&&Q>0.0001)J.beam=J.beam.map((I,B)=>I+(Y.beam[B]*V/Q-I)*0.85*_);let W=(I)=>U3(I.beam)*Math.max(0,Math.sin(X*Math.PI/180))+U3(I.sky),D=Math.max(0,Math.sin(55*Math.PI/180)),O=U3(Y.beam)*D+U3(Y.sky),K=1+(Math.min(1.25,Math.max(1,Math.sqrt(O/Math.max(0.05,W(J)))))-1)*_;for(let I of["beam","sky","ground"])J[I]=J[I].map((B)=>B*K);return h5(J,$)}var A3=($,J,X)=>$.map((N,_)=>N+(J[_]-N)*X);function h5($,{alt:J,cloud:X,rain:N,snow:_,haze:Y}){let V=Math.max(0,1-X*1.6)*Math.max(0,1-N*2)*Math.max(0,1-_*2)*(1-0.5*Y),Q=m2(J,-8,-3.5)*(1-m2(J,9,22))*V;if(Q<=0)return $;let W=Math.min(1,Math.max(0,(J-0.5)/14)),D=[1,0.56+0.35*W,0.27+0.5*W**1.3],O=U3(D),K=(1+0.32*m2(J,0,8))*m2(J,-1,3)*(1-X*0.94),I=D.map((q)=>q/O*K),B=A3(A3([0.38,0.46,0.64],[0.44,0.46,0.55],m2(J,-2.5,0.5)),[0.36,0.41,0.52],m2(J,1,6)),M=B.map((q,L)=>q*[0.66,0.63,0.55][L]+I[L]*0.2*[1,0.93,0.8][L]);return{beam:A3($.beam,I,Q),sky:A3($.sky,B,Q),ground:A3($.ground,M,Q)}}function C7({alt:$,cloud:J,rain:X,snow:N,haze:_}){let Y=Math.max(0,1-J*1.6)*Math.max(0,1-X*2)*Math.max(0,1-N*2),V=m2($,-3.5,0.5)*(1-m2($,7,18))*Y*(1+0.6*_);return A3([1,0.55,0.3],[1,0.78,0.52],m2($,-2,10)).map((Q)=>Q*V*(0.1+0.06*(1-m2($,2,9))))}function m5($,J,X,N,_,Y,V,Q,W){let D=b5(Q("view"),Q("precipitation")),O=g3(),K=O.date,I=O.minutes,B="clear",M=!0,q=!0,L=!0,z=null,G,F=null,k=0,R=!0,A=0,S=null,c=!1,b="campus-weather-beijing-v2";try{let Z1=JSON.parse(localStorage.getItem(b));if(Z1)S=_0(Z1)}catch{}let s=39.992,M1=116.304,n="",h,v,C="",$1=-1,K1=new l1.Color,U1=new l1.Color(2898514),I1=new l1.Color(15197654),B1=new l1.Color(11197178),q1=new l1.Color(14411241),u=new l1.Color(13547952),Q1=new l1.Color(14861988),_1=new l1.Color(4874902),k1=new l1.Color,h1=()=>Math.min(y2().shadowSize,J.capabilities.maxTextureSize),H2=h1(),Y2=new l1.WebGLRenderTarget(H2,H2,{minFilter:l1.NearestFilter,magFilter:l1.NearestFilter,generateMipmaps:!1}),p=new l1.OrthographicCamera;p.layers.set(2);let g=new l1.MeshDepthMaterial({depthPacking:l1.RGBADepthPacking,side:l1.DoubleSide}),m=V5(J,x1,g);U8(()=>{L=!0,Y()});let S1=new l1.Color(16777215),G1=new l1.Vector3(760,0,-900),a1=new l1.DataTexture(new Uint8Array([255,255,255,255]),1,1);a1.needsUpdate=!0;let N2=Q("view").querySelector(".sky-wash"),t1,Q2=[],$2=[],e1=0,W2=1,X1=!1,O1="",a,b1=new l1.Vector3;for(let Z1 of[N.bounds[0],N.bounds[2]])for(let D1 of[N.bounds[1],N.bounds[3]])for(let U of[-20,150])Q2.push(new l1.Vector3(Z1,U,D1));x1.envShadow.value=Y2.texture,x1.envMapSize.value=H2,x1.envShadowNear.value=a1;let B2=new l1.OrthographicCamera;B2.layers.set(2);let J2=()=>y2().shadowSize>=2048?Math.min(y2().shadowSize,J.capabilities.maxTextureSize):0,M2=null,L2="",U2=0,H=!1,P=[],r=200,J1=new l1.Matrix4,i=0,o=0,W1=250,F1=[],E1=!1,m1=!1,o1=!1,H1=0,Z2="",F2=new l1.Scene,P1=new l1.OrthographicCamera(-1,1,1,-1,0,1),v1=new l1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});F2.add(new l1.Mesh(new l1.PlaneGeometry(2,2),v1)),F2.children[0].frustumCulled=!1;let D2=[],E=!1,w=0,f=(Z1,D1)=>new l1.WebGLRenderTarget(Z1,D1,{minFilter:l1.NearestFilter,magFilter:l1.NearestFilter,generateMipmaps:!1});function x(Z1,D1){let U=D2.findIndex((T)=>T.width===Z1&&T.height===D1);return U>=0?D2.splice(U,1)[0]:f(Z1,D1)}function t(Z1){D2.push(Z1);while(D2.length>3)D2.shift().dispose()}function N1(){if(!E||J.getContext().isContextLost())return;let Z1=[Y2.width,J2(),y2().ambientOcclusion?1024:0].filter(Boolean),D1=J.getRenderTarget();for(let U of Z1){if(D2.filter((y)=>y.width===U).length+F1.filter((y)=>y.staging.width===U).length>=Z1.filter((y)=>y===U).length)continue;let T=f(U,U);J.setRenderTarget(T),J.clear(),t(T)}J.setRenderTarget(D1),J.getContext().flush()}function L1(Z1,D1){if(!E1){for(let T=F1.length-1;T>=0;T--)if(F1[T].into===Z1)t(F1[T].staging),F1.splice(T,1);D1(Z1);return}let U=F1.find((T)=>T.into===Z1);if(!U)U={into:Z1,staging:x(Z1.width,Z1.height)},F1.push(U);U.elapsed=0,U.last=void 0,D1(U.staging)}function V1(){if(!F1.length)return;let Z1=performance.now(),D1=J.getRenderTarget(),U=J.autoClear;J.autoClear=!1;for(let T=F1.length-1;T>=0;T--){let y=F1[T],d=Math.min(1,O3(y,Z1,W1)/W1);if(v1.uniforms.source.value=y.staging.texture,v1.uniforms.level.value=d,J.setRenderTarget(y.into),J.render(F2,P1),d>=1)t(y.staging),F1.splice(T,1)}if(J.setRenderTarget(D1),J.autoClear=U,F1.length&&!H1)H1=requestAnimationFrame(()=>{H1=0,Y()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:F1.length,near:L2,region:O1,texel:x1.envShadowTexel.value,fade:x1.envNearInfo.value.w});let e=new l1.Vector3,T1=new l1.Vector3,f1=new l1.Vector3,A1=new l1.Vector3;U8(()=>{let Z1=J2();if(M2&&M2.width!==Z1)M2.dispose(),M2=null,L2="",x1.envNearInfo.value.z=0,x1.envShadowNear.value=a1,Y();let D1=h1();if(E=!1,D1===Y2.width)return;Y2.setSize(D1,D1),x1.envMapSize.value=D1,L=!0,Y()});let p1=null,K2=null;function R1(){p1??=x8.then(()=>Promise.all([W8("art/environment/lamps.webp?v=2"),j2()])).then(([Z1])=>{Z1.format=l1.RedFormat,x1.envLampMap.value=Z1,Y()},(Z1)=>{p1=null,console.warn("Lamp map",Z1)})}let[d1,n1,V2,R2]=N.bounds;x1.envLampBounds.value.set(d1,n1,V2-d1,R2-n1);let P2=new l1.BufferGeometry;P2.setAttribute("position",new l1.Float32BufferAttribute(N.lamps.flatMap(([Z1,D1])=>[Z1,_(Z1,D1)+5.2,D1]),3));let G2=new l1.Points(P2,new l1.ShaderMaterial({uniforms:x1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.+projectionMatrix[1][1]*200.,2.,8.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.70,.42),vec3(1.,.88,.68),core),envDark*(.60-.545*smoothstep(300.,1500.,envSpan))*(.70*core+.26*glow));}"}));$.add(G2);function j2(){return d2("art/environment/city-lamps.json").then(({lamps:Z1})=>{let D1=new l1.BufferGeometry;D1.setAttribute("position",new l1.Float32BufferAttribute(Z1.flatMap(([T,y])=>[T,_(T,y)+5.2,y]),3));let U=G2.material.clone();U.uniforms=x1,U.vertexShader=U.vertexShader.replace("clamp(2.+projectionMatrix[1][1]*200.,2.,8.)","clamp(2.+projectionMatrix[1][1]*110.,2.,5.)"),U.fragmentShader=U.fragmentShader.replace("gl_FragColor=vec4(","gl_FragColor=vec4(1.,1.,1.,.6)*vec4("),K2=new l1.Points(D1,U),K2.visible=G2.visible,$.add(K2),Y()})}function r1(){v=I0(K,I,s,M1);let Z1=K+" "+s.toFixed(3)+" "+M1.toFixed(3);if(Z1!==n)n=Z1,h=p5(K,s,M1),Q("env-transit").textContent="太阳正午 "+M3(h[2])+"　高度 "+I0(K,h[2],s,M1).apparent.toFixed(1)+"°";let D1=v.apparent,U=m2(D1,-8,5),T=1-m2(D1,1,29),y=W3[B],d=F??y.cloud,C1=y.rain,w1=y.snow,y1=y.haze;if(z){let p2=m2(performance.now()-z.start,0,6000);if(d=l1.MathUtils.lerp(z.from.x,d,p2),C1=l1.MathUtils.lerp(z.from.y,C1,p2),w1=l1.MathUtils.lerp(z.from.z,w1,p2),y1=l1.MathUtils.lerp(z.from.w,y1,p2),clearTimeout(G),p2<1&&W()&&!document.hidden)G=setTimeout(r1,450);else z=null}if(R&&Number.isFinite(S?.bearing)&&Number.isFinite(S.wind)){let p2=S.bearing*Math.PI/180;x1.envWind.value.set(-Math.sin(p2),Math.cos(p2),S.wind)}else x1.envWind.value.set(0.86,0.51,2.5);let A2=m2(D1,4,35),s1=(Date.parse(K+"T12:00Z")-Date.parse(K.slice(0,4)+"-01-01T12:00Z"))/86400000+1,I2=s1>=355||s1<=46;x1.envIce.value=Number(I2||!R&&B==="heavySnow");let z2=P7({alt:D1,cloud:d,rain:C1,snow:w1,haze:y1,day:s1,twilight:U,daylight:A2});x1.envSun.value.fromArray(v.direction),x1.envBeam.value.fromArray(z2.beam),x1.envSky.value.fromArray(z2.sky),x1.envGround.value.fromArray(z2.ground),x1.envGlow.value.fromArray(C7({alt:D1,cloud:d,rain:C1,snow:w1,haze:y1}));let q2=m2(D1,-6,-1.5)*(1-m2(D1,2,9))*(1-d*0.82)*(1-y1*0.6);if(x1.envSky.value.x+=0.045*q2,x1.envSky.value.y+=0.012*q2,x1.envDark.value=1-m2(D1,-6,-0.5),x1.envDark.value>0.01)R1();let S2=1-m2(D1,-9,-2);if(S2>0)for(let[p2,i1]of[["envSky",F7],["envGround",E7]])x1[p2].value.set(...x1[p2].value.toArray().map((g2,X8)=>g2*(1-(1-i1[X8])*S2)));D.update(B,U,D1,q),Q("view").parentElement.classList.toggle("night-ui",q&&D1<-1.5),x1.envWeather.value.set(d,C1,w1,y1);let r2=(Date.parse(K+"T12:00Z")-Date.parse(K.slice(0,4)+"-01-01T12:00Z"))/86400000+1,F8=m2(r2,68,114)*(1-m2(r2,285,325)),i2=m2(r2,64,90)*(1-m2(r2,99,135)),P8=m2(r2,245,295)*(1-m2(r2,306,331));x1.envPhenology.value.set(F8,i2,P8,1-F8),X.season(F8,r2),K1.copy(U1).lerp(B1,U).lerp(u,q2*0.53).lerp(q1,d*0.8*U);let G8=Math.max(0,1-d*1.6)*Math.max(0,1-C1*2)*Math.max(0,1-w1*2)*(1-0.5*y1);if(G8>0)k1.copy(U1).lerp(_1,m2(D1,-9,-4)).lerp(Q1,m2(D1,-4,0.5)).lerp(B1,m2(D1,8,22)).lerp(q1,d*0.8*U),K1.lerp(k1,G8);if($.background=q?K1:I1,x1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),G2.visible=q&&x1.envDark.value>0.04,K2)K2.visible=G2.visible;Q("env-date-value").textContent=K,Q("env-time-value").textContent=M3(I),Q("env-date").value=K,Q("env-time").value=M3(I),Q("env-slider").value=I,Q("env-weather").value=R?"auto":B;for(let p2 of document.querySelectorAll("#env-weather-chips button"))p2.setAttribute("aria-pressed",String(p2.dataset.value===(R?"auto":B)));Q("env-slider").style.setProperty("--progress",I/1439*100+"%"),Q("env-live").setAttribute("aria-pressed",String(M)),Q("env-sun").textContent="太阳高度 "+v.apparent.toFixed(1)+"°　方位 "+v.azimuth.toFixed(1)+"°",Q("env-events").textContent="日出 "+M3(h[0])+"　日落 "+M3(h[1]),Q("env-shadow-length").textContent=D1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(D1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let l8=q?Math.min(1,0.6+0.4*U):1;if($1!==l8)$1=l8,$.traverse((p2)=>{if(p2.material?.isMeshBasicMaterial)p2.material.userData.dayColor??=p2.material.color.clone(),p2.material.color.copy(p2.material.userData.dayColor).multiplyScalar(l8**2)});let o8=[K,I,Math.round(M1*10),Math.round(s*10),F8,q].join("/");L=L||o8!==C,C=o8,Y()}function n2(Z1=!1){let D1=q&&v.apparent>0;if(Z1){if(L||H||m1||F1.length||D1&&X.version!==U2)Y();return}x1.envShadowOn.value=D1?1:0;let U=q&&y2().ambientOcclusion&&$2.length>0&&e1<=1280;x1.envAO.value=U&&X1?W2:0,E1=!1;let T=!o1||performance.now()-i>r&&!L;if(D1&&X.version!==U2)if(U2=X.version,E1=T,x1.envNearInfo.value.z>0)L2="";else H=!0;if(m1&&!L)m1=!1,E1=T,L=H=!0;else if(L)m1=!1;if((L||H)&&(D1||U)){let y=L;if(L=!1,H=!1,U&&y){let d=E1&&X1;m.render($,$2,1024,d?L1:void 0),X1=!0,x1.envAO.value=W2}if(D1)L8(),L2=""}if(D1)l2();else x1.envNearInfo.value.z=0;if(E1=!1,V1(),!E&&D1)E=!0,setTimeout(()=>(globalThis.requestIdleCallback||setTimeout)(N1,{timeout:3000}),4000)}function f2(Z1,D1){let{background:U,overrideMaterial:T}=$,y=J.getRenderTarget();$.background=S1,$.overrideMaterial=g;let d=X.group;if(d)d.visible=!1;if(J.setRenderTarget(Z1),J.render($,D1),d)d.visible=!0;$.overrideMaterial=T;let C1=x1.envShadow.value,w1=x1.envShadowNear.value;x1.envShadow.value=a1,x1.envShadowNear.value=a1,X.renderShadow?.(J,$,D1),x1.envShadow.value=C1,x1.envShadowNear.value=w1,J.setRenderTarget(y),$.background=U}function l2(){let Z1=J2(),D1=1/0,U=-1/0,T=1/0,y=-1/0;for(let I2 of P)e.copy(I2).applyMatrix4(p.matrixWorldInverse),D1=Math.min(D1,e.x),U=Math.max(U,e.x),T=Math.min(T,e.y),y=Math.max(y,e.y);let d=P.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(U-D1,y-T)))):1/0,C1=Z1>0?d/Z1/x1.envShadowTexel.value:1;if(C1>=0.75){x1.envNearInfo.value.z=0;return}x1.envNearInfo.value.w=m2(Math.log(0.75/C1),0,Math.log(1.875));let w1=d/8,y1=Math.round((D1+U)/2/w1)*w1,A2=Math.round((T+y)/2/w1)*w1,s1=d+"/"+y1+"/"+A2;if(s1!==L2||!M2){let I2=s1===Z2&&M2;if(!M2)M2=new l1.WebGLRenderTarget(Z1,Z1,{minFilter:l1.NearestFilter,magFilter:l1.NearestFilter,generateMipmaps:!1});L2=Z2=s1,B2.position.copy(p.position),B2.quaternion.copy(p.quaternion),B2.updateMatrixWorld(),Object.assign(B2,{left:y1-d/2,right:y1+d/2,bottom:A2-d/2,top:A2+d/2,near:p.near,far:p.far}),B2.updateProjectionMatrix(),x1.envNearMatrix.value.multiplyMatrices(B2.projectionMatrix,B2.matrixWorldInverse),x1.envShadowNear.value=a1,x1.envNearInfo.value.z=0;let z2=E1;E1=E1&&Boolean(I2),L1(M2,(q2)=>f2(q2,B2)),E1=z2,x1.envShadowNear.value=M2.texture,x1.envNearInfo.value.x=Z1}x1.envNearInfo.value.z=1}function L8(){b1.copy(x1.envSun.value),p.position.copy(G1).addScaledVector(x1.envSun.value,6200),p.lookAt(G1),p.updateMatrixWorld();let Z1=new l1.Box3().setFromPoints(($2.length?$2:Q2).map((y)=>y.clone().applyMatrix4(p.matrixWorldInverse))),D1=Math.max(Z1.max.x-Z1.min.x,Z1.max.y-Z1.min.y,1)*1.01/Y2.width+4/Y2.width,U=Math.floor((Z1.min.x-2)/D1)*D1,T=Math.floor((Z1.min.y-2)/D1)*D1;Object.assign(p,{left:U,right:U+D1*Y2.width,bottom:T,top:T+D1*Y2.height,near:Math.max(0.1,-Z1.max.z-5),far:-Z1.min.z+5}),p.updateProjectionMatrix(),x1.envShadowMatrix.value.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),x1.envShadowTexel.value=(p.right-p.left)/Y2.width,L1(Y2,(y)=>f2(y,p))}function x2(){clearTimeout(G),z=null,k++,c=!1,F=null,Q("env-report").replaceChildren(),Q("weather-details").hidden=!0}function c2(){M=!1,r1(),V()}Q("env-date").onchange=(Z1)=>{if(y5(Z1.target.value))K=Z1.target.value;c2()},Q("env-time").onchange=(Z1)=>{let D1=u5(Z1.target.value);if(D1!==null)I=D1;c2()},Q("env-slider").oninput=(Z1)=>{I=Number(Z1.target.value),c2()},Q("env-weather").onchange=(Z1)=>{if(x2(),R=Z1.target.value==="auto",R)A=0,t2();else B=Z1.target.value;r1(),V()},Q("env-presets").onchange=(Z1)=>{if(Z1.target.value)K=K.slice(0,4)+"-"+L7[Z1.target.value],Z1.target.value="",c2()},Q("env-live").onclick=()=>{if(M=!M,M)({date:K,minutes:I}=g3());r1(),V()},Q("env-noon").onclick=()=>{I=h[2],c2()},Q("env-night").onclick=()=>{I=1260,c2()};function e2(Z1=""){let D1=Q("env-report");if(!S){D1.textContent=Z1;return}B=S.key,F=S.cloud,Q("weather-readings").replaceChildren(...S.measurements.flatMap(([y,d,C1])=>{let w1=document.createElement("dt"),y1=document.createElement("dd");return w1.textContent=y,y1.textContent=d+C1,[w1,y1]})),Q("weather-details").hidden=!1;let T=document.createElement("a");T.href="https://open-meteo.com/en/docs",T.target="_blank",T.rel="noreferrer",T.textContent="Open-Meteo",D1.replaceChildren(T," · 校园网格 "+S.time.replace("T"," ")+" · "+S.label+" · "+S.temperature+" °C"+(Z1?" · "+Z1:""))}async function t2(){if(!R||!W()||document.hidden||c||Date.now()<A)return;c=!0;let Z1=++k;e2(S?"更新中":"正在读取校园网格天气…");try{let D1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),U=await fetch("https://api.open-meteo.com/v1/forecast?"+D1,{signal:AbortSignal.timeout(9000)});if(!U.ok)throw Error("weather");let{current:T}=await U.json();if(Z1!==k)return;let y=_0(T);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(y.key!==B||Math.abs(y.cloud-(F??W3[B].cloud))>0.03))z={from:x1.envWeather.value.clone(),start:performance.now()};S=y;try{localStorage.setItem(b,JSON.stringify(T))}catch{}A=Date.now()+900000,e2(),r1()}catch{if(Z1!==k)return;A=Date.now()+120000,e2(S?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(Z1===k)c=!1}}Q("env-grid").onclick=()=>{x2(),R=!0,A=0,t2(),r1(),V()};let h8=Q("env-button"),j8=Q("env-panel");function e8(Z1){d3(j8,h8,Z1)}h8.onclick=()=>e8(h8.getAttribute("aria-expanded")!=="true"),h8.addEventListener("keydown",(Z1)=>{if(Z1.key==="Escape")e8(!1)}),Q("view").parentElement.addEventListener("pointerdown",(Z1)=>{if(!j8.hidden&&!j8.contains(Z1.target)&&!h8.contains(Z1.target)&&!(c3()&&Z1.target.closest("#orbit-canvas,#pins"))&&!Z1.target.closest(".zoom,.orientation"))e8(!1)}),j8.addEventListener("keydown",(Z1)=>{if(Z1.key==="Escape")e8(!1),h8.focus()});let K3=()=>{if(!W()||document.hidden)return;if(t2(),!M)return;let Z1=g3();if(Z1.date!==K||Z1.minutes!==I)({date:K,minutes:I}=Z1),r1()};return setInterval(K3,1e4),document.addEventListener("visibilitychange",K3),r1(),{renderShadow:n2,suspend(){D.suspend(),clearTimeout(w),w=setTimeout(()=>{E=!1;for(let Z1 of D2.splice(0))Z1.dispose()},1e4),clearTimeout(G),z=null},resume(){clearTimeout(w),D.resume()},invalidate(){L=!0,$1=-1,r1()},recast(){m1=!0,$1=-1,r1()},motion(Z1){o1=Z1},focus(Z1,D1){if(!J1.equals(D1.matrixWorld)||D1.zoom!==o)J1.copy(D1.matrixWorld),o=D1.zoom,i=performance.now();if(N2.dataset.tone==="sky"&&v.apparent<16&&v.apparent>-9){let q2=Math.atan2(D1.position.x-Z1.x,D1.position.z-Z1.z),S2=Math.cos(q2)*x1.envSun.value.x-Math.sin(q2)*x1.envSun.value.z,r2=Math.round(50+S2*64);if(r2!==t1)t1=r2,N2.style.setProperty("--sun-side",r2+"%")}let U=(D1.right-D1.left)/D1.zoom,T=(D1.top-D1.bottom)/D1.zoom;if(x1.envSpan.value=T,P.length=0,D1.matrixWorld.extractBasis(T1,f1,A1),A1.negate(),A1.y<-0.05)for(let q2 of[D1.left,D1.right])for(let S2 of[D1.top,D1.bottom])for(let r2 of[-4,30]){let F8=e.copy(D1.position).addScaledVector(T1,q2/D1.zoom).addScaledVector(f1,S2/D1.zoom);P.push(F8.clone().addScaledVector(A1,(Z1.y+r2-F8.y)/A1.y))}let y=1/Math.max(0.33,(D1.position.y-Z1.y)/D1.position.distanceTo(Z1)),d=Math.max(U,T*y)+Math.min(1100,150/Math.max(0.07,x1.envSun.value.y)),C1=[320,640,1280,2560].find((q2)=>q2>=d),w1=Math.min(1,Math.max(0,Math.log(d/400)/Math.log(3.2)));W2=1-w1*w1*(3-2*w1);let y1=C1?Math.round(Z1.x/(C1*0.75))*C1*0.75:0,A2=C1?Math.round(Z1.z/(C1*0.75))*C1*0.75:0,s1=[C1,y1,A2].join("/");if(s1!==O1){if(O1=s1,L=!0,X1=!1,$2.length=0,e1=C1||0,C1)for(let q2 of[-C1,C1])for(let S2 of[-C1,C1])for(let r2 of[-20,150])$2.push(new l1.Vector3(y1+q2,r2,A2+S2))}x1.envFocus.value.copy(Z1),x1.envEye.value.copy(A7.subVectors(Z1,D1.position).normalize());let I2=39.992-Z1.z/111034.48,z2=116.304+Z1.x/85403.82;if(Math.max(Math.abs(I2-s),Math.abs(z2-M1))>=0.0001)s=I2,M1=z2,r1(),clearTimeout(a),a=setTimeout(()=>{if(q&&v.apparent>0&&b1.angleTo(x1.envSun.value)>0.0004)L=!0,Y()},180)},physical(Z1){q=Z1,x1.envPhysical.value=Number(Z1),L=!0,r1()},write(Z1){if(!M)Z1.set("date",K),Z1.set("time",M3(I));if(!R)Z1.set("weather",B);if(!R&&F!==null)Z1.set("cloud",F)},restore(Z1){let D1=R;x2();let U=Number(Z1.get("cloud"));if(Z1.has("cloud")&&Number.isFinite(U)&&U>=0&&U<=1)F=U;let T=u5(Z1.get("time")),y=y5(Z1.get("date"))?Z1.get("date"):null;if(M=T===null&&!y,{date:K,minutes:I}=g3(),y)K=y;if(T!==null)I=T;if(R=!Object.hasOwn(W3,Z1.get("weather")),B=R?S?.key||"clear":Z1.get("weather"),R){if(F=S?.cloud??null,!D1)A=0;e2(S?"":Date.now()<A?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),t2()}r1()}}}import*as E2 from"three";function c5($,J){let X=new Int16Array(J);if(X.length!==$.cols*$.rows)throw Error("Terrain dimensions");for(let W=1;W<$.cols;W++)X[W]+=X[W-1];for(let W=1,D=$.cols;W<$.rows;W++)for(let O=0;O<$.cols;O++,D++)X[D]+=X[D-$.cols]+(O?X[D-1]-X[D-$.cols-1]:0);let[N,_]=$.bounds,Y=$.step,V=(W,D,O)=>Math.max(D,Math.min(O,W));function Q(W,D){let O=V((W-N)/Y,0,$.cols-1.00001),K=V((D-_)/Y,0,$.rows-1.00001),I=Math.floor(O),B=Math.floor(K),M=B*$.cols+I,q=O-I,L=K-B;if(q+L<=1)return(X[M]+(X[M+1]-X[M])*q+(X[M+$.cols]-X[M])*L)/100;let z=M+$.cols+1;return(X[z]+(X[z-1]-X[z])*(1-q)+(X[z-$.cols]-X[z])*(1-L))/100}return{h:X,height:Q}}import*as O0 from"three";var d5=new Map;function l3($){let J=d5.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=W8("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((X)=>{return X.anisotropy=8,X}).catch((X)=>{throw J.retryAt=Date.now()+30000,X}),d5.set($,J);return J.promise}var F0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function l5(){x1.envTier.value=y2().surfaceDetail?P3.indexOf(Q8.tier):0}l5();U8(l5);function o5($=y2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var q7=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],T7=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],n5={materialInfo:{value:q7.map(($)=>new O0.Vector4(...$))},materialMean:{value:T7.map(($)=>new O0.Vector4(...$))}},i5=`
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
`;import*as _2 from"three";async function E0($="art/3d/"){let J=(g,m)=>d2($+g,{read:m,fetcher:I8}),X=new _2.TextureLoader,N=["geography","sinolc"].map((g)=>F3($+g+"-first.webp")||$+g+".webp"),_=(g)=>T8((m)=>W8(g,m?{cache:"reload"}:void 0)),Y=$==="art/tsinghua/",[V,Q,W,D,O,K,I,B]=await Promise.all([J("geography.json","json"),d2(G0($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:I8}),...N.map(_),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((g)=>_($+g)),Y?_($+"ground-extent.png"):null]),M=new _2.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(M.needsUpdate=!0,B)B.format=_2.RedFormat,B.flipY=!1,B.generateMipmaps=!1,B.minFilter=_2.LinearFilter,B.magFilter=_2.LinearFilter,B.needsUpdate=!0;let q=()=>{},L=new Set;function z(g,m,S1=!1){if(L.has(g))return;L.add(g),X.load($+m,(G1)=>{if(G1.flipY=!1,G1.generateMipmaps=!1,G1.minFilter=_2.NearestFilter,G1.magFilter=_2.NearestFilter,S1)G1.format=_2.RedFormat;G1.needsUpdate=!0,C[g].value=G1,q()},void 0,()=>L.delete(g))}let{h:G,height:F}=c5(V,Q),[k,R,A,S]=V.bounds,c=V.step,b=new Float32Array(G.length*3);for(let g=0;g<V.rows;g++)for(let m=0;m<V.cols;m++){let S1=g*V.cols+m;b[3*S1]=k+c*m,b[3*S1+1]=G[S1]/100,b[3*S1+2]=R+c*g}let s=new _2.BufferAttribute(b,3),M1=new Int16Array(G.length*3);for(let g=0;g<V.rows;g++)for(let m=0;m<V.cols;m++){let S1=g*V.cols+m,G1=m>0?S1-1:S1,a1=m<V.cols-1?S1+1:S1,N2=g>0?S1-V.cols:S1,t1=g<V.rows-1?S1+V.cols:S1,Q2=(G[G1]-G[a1])/(100*c*(a1-G1||1)),$2=(G[N2]-G[t1])/(100*c*((t1-N2)/V.cols||1)),e1=Math.hypot(Q2,1,$2);M1[3*S1]=Math.round(Q2/e1*32767),M1[3*S1+1]=Math.round(32767/e1),M1[3*S1+2]=Math.round($2/e1*32767)}let n=new _2.BufferAttribute(M1,3,!0);for(let g of[D,O,K,I])g.format=_2.RedFormat;for(let g of[W,D,O,K,I])g.flipY=!1,g.generateMipmaps=!1,g.minFilter=_2.NearestFilter,g.magFilter=_2.NearestFilter,g.needsUpdate=!0;if(N.some((g)=>g.includes("-first.webp")))N3.then(()=>Promise.all(["geography","sinolc"].map((g)=>_($+g+".webp")))).then(([g,m])=>{m.format=_2.RedFormat;for(let S1 of[g,m])S1.flipY=!1,S1.generateMipmaps=!1,S1.minFilter=_2.NearestFilter,S1.magFilter=_2.NearestFilter,S1.needsUpdate=!0;C.cover.value.dispose(),C.sino.value.dispose(),C.cover.value=g,C.sino.value=m,q()},(g)=>console.warn("Full class rasters",$,g));let h=!1,v=!1,C={...x1,lawnField:{value:M},lawnReady:{value:0},sportCover:{value:I},sportGrain:{value:M},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:M},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new _2.Vector3(1,1,1))},sceneClass:{value:K},sino:{value:D},evidence:{value:O},compareWater:{value:!1},satellite:{value:M},baseline:{value:0},outlines:{value:!0},cover:{value:W},chm:{value:M},bounds:{value:new _2.Vector4(k,R,A-k,S-R)},base:{value:V.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:B||M}},$1=$==="art/tsinghua/"?{REGIONAL:1}:{},K1=new _2.ShaderMaterial({uniforms:C,defines:$1,vertexShader:`
    uniform vec4 bounds;varying vec3 ground,smoothNormal;varying vec2 mapUV;
    void main(){ground=position;smoothNormal=normal;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${Y8}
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
    }`}),U1=new _2.Group,I1=72,B1=[],q1=new Uint32Array((V.cols-1)*(V.rows-1)*6),u=0,Q1=new _2.BufferAttribute(q1,1);for(let g=0;g<V.rows-1;g+=I1)for(let m=0;m<V.cols-1;m+=I1){let S1=Math.min(m+I1,V.cols-1),G1=Math.min(g+I1,V.rows-1),a1=u,N2=1/0,t1=-1/0;for(let e1=g;e1<=G1;e1++)for(let W2=m;W2<=S1;W2++){let X1=e1*V.cols+W2;if(N2=Math.min(N2,G[X1]),t1=Math.max(t1,G[X1]),e1===G1||W2===S1)continue;q1[u++]=X1,q1[u++]=X1+V.cols,q1[u++]=X1+1,q1[u++]=X1+V.cols,q1[u++]=X1+V.cols+1,q1[u++]=X1+1}let Q2=new _2.BufferGeometry;Q2.setAttribute("position",s),Q2.setAttribute("normal",n),Q2.setIndex(Q1),Q2.setDrawRange(a1,u-a1),Q2.boundingBox=new _2.Box3(new _2.Vector3(k+m*c,N2/100,R+g*c),new _2.Vector3(k+S1*c,t1/100,R+G1*c)),Q2.boundingSphere=Q2.boundingBox.getBoundingSphere(new _2.Sphere);let $2=new _2.Mesh(Q2,K1);B1.push($2),U1.add($2)}let _1=new _2.ShaderMaterial({uniforms:C,defines:{...$1,SOLID:1},vertexShader:K1.vertexShader,fragmentShader:K1.fragmentShader}),k1=[];for(let g=0;g<V.rows-1;g+=I1)for(let m=0;m<V.cols-1;m+=I1)k1.push([m,g,Math.min(m+I1,V.cols-1),Math.min(g+I1,V.rows-1)]);x8.then(()=>R7(W.image)).then((g)=>{if(!g)return;let m=k1.map(([G1,a1,N2,t1])=>{let Q2=Math.max(0,Math.floor(G1/(V.cols-1)*g.width)-1),$2=Math.min(g.width-1,Math.ceil(N2/(V.cols-1)*g.width)+1),e1=Math.max(0,Math.floor(a1/(V.rows-1)*g.height)-1),W2=Math.min(g.height-1,Math.ceil(t1/(V.rows-1)*g.height)+1);for(let X1=e1>>4;X1<=W2>>4;X1++)for(let O1=Q2>>4;O1<=$2>>4;O1++)if(!g.full[X1*g.cols+O1])return!1;return!0});if(!m.some(Boolean))return;let S1=new _2.Mesh(new _2.BufferGeometry,_1);S1.geometry.setAttribute("position",new _2.Float32BufferAttribute(new Float32Array(9),3)),S1.geometry.setAttribute("normal",new _2.Float32BufferAttribute(new Float32Array(9),3)),S1.frustumCulled=!1,r8(S1,()=>{S1.geometry.dispose(),B1.forEach((G1,a1)=>{if(m[a1])G1.material=_1}),q()})}).catch((g)=>console.warn("Ground coverage",g));let h1=new _2.BufferGeometry;h1.setAttribute("position",s),h1.setAttribute("normal",n),h1.setIndex(Q1),h1.boundingBox=B1.reduce((g,m)=>g.union(m.geometry.boundingBox),new _2.Box3),h1.boundingSphere=h1.boundingBox.getBoundingSphere(new _2.Sphere);let H2=new _2.Mesh(h1,K1);H2.visible=!1,U1.add(H2);let Y2=new Map;function p(g){if(Y2.has(g))return Y2.get(g);let m=Math.ceil((V.cols-1)/g),S1=Math.ceil((V.rows-1)/g),G1=new Uint32Array(m*S1*6),a1=0;for(let t1=0;t1<V.rows-1;t1+=g)for(let Q2=0;Q2<V.cols-1;Q2+=g){let $2=Math.min(Q2+g,V.cols-1),e1=Math.min(t1+g,V.rows-1),W2=t1*V.cols+Q2,X1=t1*V.cols+$2,O1=e1*V.cols+Q2,a=e1*V.cols+$2;G1[a1++]=W2,G1[a1++]=O1,G1[a1++]=X1,G1[a1++]=O1,G1[a1++]=a,G1[a1++]=X1}let N2=new _2.BufferAttribute(G1.subarray(0,a1),1);return Y2.set(g,N2),N2}return{mesh:U1,height:F,info:V,thematic:C,merge(g,m=1){let S1=m===!0?2:m||1,G1=S1>1?p(S1):Q1;if(h1.index!==G1)h1.setIndex(G1);if(H2.visible===g)return;H2.visible=g;for(let a1 of B1)a1.visible=!g},detail(g,m,S1){if(g<0.6&&!v)v=!0,T8(()=>W8($+"lawn-field.webp",{priority:"low"})).then((G1)=>{G1.format=_2.RedFormat,G1.generateMipmaps=!1,G1.minFilter=_2.LinearFilter,G1.magFilter=_2.LinearFilter,G1.needsUpdate=!0,C.lawnField.value=G1,C.lawnReady.value=1,q()}).catch(()=>{v=!1});if(g>=0.16||C.sportReady.value||h)return;if(!V.sportsBounds?.some(([G1,a1,N2,t1])=>m.x+S1>=G1&&m.x-S1<=N2&&m.z+S1>=a1&&m.z-S1<=t1))return;h=!0,l3("athletics-grain").then((G1)=>{C.sportGrain.value=G1,C.sportReady.value=1,q()}).catch(()=>{}).finally(()=>{h=!1})},onChange(g){q=g},set(g,m){if(g==="baseline"&&m===1)z("satellite","sentinel-rgb.webp");if(g==="canopyHeights"&&m)z("chm","canopy.png",!0);if((g==="contours"||g==="districtView")&&m)z("districtTex","districts.png");C[g].value=m}}}async function R7($){let J=$?.width,X=$?.height;if(!J||!X||typeof OffscreenCanvas!=="function")return null;let N=Math.ceil(J/16),_=Math.ceil(X/16),Y=new Uint8Array(N*_).fill(1),V=128,Q=new OffscreenCanvas(J,V),W=Q.getContext("2d",{willReadFrequently:!0});if(!W)return null;for(let D=0;D<X;D+=V){let O=Math.min(V,X-D);W.clearRect(0,0,J,V),W.drawImage($,0,D,J,O,0,0,J,O);let K=W.getImageData(0,0,J,O).data;for(let I=0;I<O;I++){let B=(D+I>>4)*N,M=I*J*4;for(let q=0;q<J;q++)if(K[M+q*4+3]<1)Y[B+(q>>4)]=0}await new Promise((I)=>setTimeout(I,0))}return{width:J,height:X,cols:N,full:Y}}import*as T2 from"three";function s5($,J){let{band:X,stroke:N,crossing:_,polygon:Y,guideArrow:V}=J;for(let Q of $){let L=function(G,F,k){if(!q.has(G))q.set(G,{type:F,points:[]});q.get(G).points.push(k)},z=function(G=new Set){for(let[F,k]of q)if(!G.has(F)){if(k.points.length>=2)N(k.type,k.points);q.delete(F)}},W=Q.sections,D=Q.axis==="x",O=Q.name==="成府路",K=(G,F)=>D?[G,F]:[F,G],I=(G)=>Q.openings.some(([F,k])=>G>=F&&G<=k),B=(G,F,k)=>{let[R,A,S,c,b]=G;return K(R,F<0?A+(S-A)*k:c+(b-c)*k)};for(let G of Q.links){let F=G.kind==="footway",k=G.kind==="cycleway";J.link(G.points,F?2.2:k?3.3:G.kind==="service"?4.2:6,F?"#b9b2a2":k?"#93958d":"#777a76",F?2:1)}let M=(G,F)=>Q.shoulderOpenings[G].some(([k,R])=>F>=k&&F<=R),q=new Map;for(let G=0;G<W.length;G++){let b=function(s,M1,n){c.add(s),L(s,M1,n)},[F,k,R,A,S]=W[G];if(G){let[s,M1,n,h,v]=W[G-1],C=(F+s)/2,$1=(K1,U1,I1,B1,q1,u,Q1)=>X(K(s,K1),K(s,U1),K(F,I1),K(F,B1),q1,u,Q1);$1(M1,v,S,k,"#757775",0.09,1);{if(!I(C)&&(h-n>0.45||A-R>0.45)){if($1(n,h,A,R,O?"#b5b2a5":"#7b9055",0.115,O?2:5),!O&&h-n>1.2&&A-R>1.2)$1(n,n+0.2,R+0.2,R,"#b7b2a3",0.125,0),$1(h-0.2,h,A,A-0.2,"#b7b2a3",0.125,0)}if(!D&&!M(1,C)){let K1=(U1)=>U1<135?1.15+0.8*Math.max(0,(U1+460)/595):2.1;$1(v,v+K1(s),S+K1(F),S,"#b8ad9c",0.074,2)}else if(O)for(let K1 of[-1,1]){if(M(K1<0?0:1,C))continue;let U1=K1<0?M1:v,I1=K1<0?k:S;$1(U1,U1+K1*1.5,I1+K1*1.5,I1,"#a4a58a",0.092,1),$1(U1+K1*1.5,U1+K1*4.7,I1+K1*4.7,I1+K1*1.5,"#999a93",0.087,1)}}}if(I(F)){z();continue}let c=new Set;if(A-R<0.45)b("center","opposing",K(F,(A+R)/2));for(let s of[-1,1]){let M1=s<0?k:S;if(!M(s<0?0:1,F))b("edge"+s,"edge",K(F,M1-s*0.28));if(Q.dividedRuns.some(([h,v,C])=>h===s&&F>=v&&F<=C)){let h=Q.dividedLanes;for(let v=1;v<h;v++)b(s+"lane"+v,"lane",B(W[G],s,v/h))}else if(D)b("cycle"+s,"edge",K(F,M1-s*2.65));if(G%22===12){let h=(D?1:-1)*s;V(B(W[G],s,0.5),D?[h,0]:[0,h])}}z(c)}z();for(let G of Q.crossingStations){let F=W.findIndex((b)=>b[0]>=G);if(F<=0)continue;let k=W[F-1],R=W[F],A=(G-k[0])/(R[0]-k[0]),S=(b)=>k[b]+A*(R[b]-k[b]),c=S(3)-S(2)>1?[[S(1),S(2)],[S(3),S(4)]]:[[S(1),S(4)]];for(let[b,s]of c)_([K(G,b+0.25),K(G,s-0.25)],4);for(let b of[-1,1]){let s=(D?1:-1)*b,M1=G-s*4.1,n=b<0?S(1):S(3),h=b<0?S(2):S(4);N("stop",[K(M1,n+0.25),K(M1,h-0.25)])}}if(!D){let G=W.find((S)=>S[0]>=144),F=W.find((S)=>S[0]>=168),k=(G[2]+G[3])/2,R=(F[2]+F[3])/2,A=(S)=>K(G[0]+(F[0]-G[0])*S,k+(R-k)*S);for(let S=1;S<11;S++){let c=S/11,[b,s]=A(c),M1=c*1.75;Y([[b-M1,s+0.85],[b+M1,s-0.85],[b+M1,s-0.55],[b-M1,s+1.15]],"#e2decd",0.158)}}}}function r5($,J){let{stroke:X,polygon:N,profile:_,atDistance:Y,flat:V,quad:Q,beam:W}=J;for(let D of $.edges)X("seam",D);for(let D of $.observedEdges)X("curbJoint",D);for(let D of $.parking)N(D.ring,"#96948b",0.074);for(let D of $.bikes)N(D.ring,"#b2aa9b",0.074);for(let D of $.parking)for(let O of D.rows)X("parking",O);for(let D of $.bikes)for(let[O,K]of D.rows){let I=V(...O,0.73),B=V(...K,0.73);W(V(...O,0.07),I,0.052,"#827e72"),W(I,B,0.052,"#a29e92"),W(B,V(...K,0.07),0.052,"#827e72")}for(let D of $.stairs){let O=_(D.points,1.25),K=O.at(-1).d,I=D.count||Math.max(2,Math.round(K/0.43)),B=(L,z)=>[-1,1].map((G)=>V(L.x+G*L.nx*D.width/2,L.z+G*L.nz*D.width/2,z)),M=B(O[0],0.085),q;for(let L=1;L<=I;L++){let z=B(Y(O,L*K/I),0.085),G=Math.max(...[...M,...z].map((k)=>k[1])),F=([k,,R],A)=>[k,A,R];if(Q(F(M[0],G),F(M[1],G),F(z[1],G),F(z[0],G),L%2?"#b1aa97":"#b9b19e"),q!==void 0)Q(F(M[0],q),F(M[1],q),F(M[1],G),F(M[0],G),"#948d7c");q=G,M=z}}for(let D of $.fixtures){let[O,K]=D.p;if(D.type==="bollard"){W(V(O,K,0.04),V(O,K,0.85),0.18,"#787971");continue}let[I,B]=D.dir,M=(q,L,z)=>V(O+q*I-L*B,K+q*B+L*I,z);if(W(M(-3.4,0,0),M(-3.4,0,2.9),0.12,"#6f777a"),Q(M(-3.4,-0.05,1.7),M(-3.4,0.55,1.7),M(-3.4,0.55,2.85),M(-3.4,-0.05,2.85),"#c9cfd2"),W(M(-3.4,0.25,2.86),M(-3.4,0.25,2.98),0.62,"#3f6f9a"),D.shelter){for(let F of[-2.8,0,2.8])W(M(F,0.95,0),M(F,0.95,2.55),0.1,"#737a7d"),W(M(F,-0.19999999999999998,0),M(F,-0.19999999999999998,2.55),0.08,"#737a7d");let G=(F,k,R)=>M(F,k,R);Q(G(-3.1,-0.6,2.75),G(3.1,-0.6,2.75),G(3.1,1.2,2.75),G(-3.1,1.2,2.75),"#c8cbca"),Q(G(-3.1,-0.6,2.55),G(3.1,-0.6,2.55),G(3.1,1.2,2.55),G(-3.1,1.2,2.55),"#8e9394");for(let[F,k,R,A]of[[-3.1,-0.6,3.1,-0.6],[-3.1,1.2,3.1,1.2],[-3.1,-0.6,-3.1,1.2],[3.1,-0.6,3.1,1.2]])Q(G(F,k,2.55),G(R,A,2.55),G(R,A,2.75),G(F,k,2.75),"#aeb2b2");Q(M(-2.8,0.95,0.25),M(2.8,0.95,0.25),M(2.8,0.95,2.2),M(-2.8,0.95,2.2),"#93a3a6");for(let F of[0.83,1.0699999999999998])Q(M(2.15,F,0.1),M(2.8,F,0.1),M(2.8,F,2.1),M(2.15,F,2.1),"#d9dcd4");Q(M(2.15,0.83,2.1),M(2.8,0.83,2.1),M(2.8,1.0699999999999998,2.1),M(2.15,1.0699999999999998,2.1),"#9ea3a3")}if(D.bench||D.shelter)W(M(-1.6,0.55,0.46),M(1.6,0.55,0.46),0.38,"#8a8f90")}}var o3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function L0($,J){if($.length<2)return $;let[X,N]=J||(([I,B])=>[B[1]-I[1],I[0]-B[0]])([$[0],$.at(-1)]),_=Math.hypot(X,N),Y=X/_,V=N/_,Q=-V,W=Y,D=0;for(let[I,B]of $)D+=I*Y+B*V;D/=$.length;let O=$.map(([I,B])=>I*Q+B*W),K=[Math.min(...O),Math.max(...O)];if($[0][0]*Q+$[0][1]*W>$.at(-1)[0]*Q+$.at(-1)[1]*W)K.reverse();return K.map((I)=>[D*Y+I*Q,D*V+I*W])}function a5($,J,X=o3.crosswalk.depth,N){let{bar:_,gap:Y}=o3.crosswalk,V=$.at(-1).d,Q=Math.floor((V+Y)/(_+Y)),W=(V-(Q-1)*(_+Y))/2,D=[];for(let O=0;O<Q;O++){let K=J($,W+O*(_+Y)),[I,B]=N||[K.nx,K.nz],M=X/(2*Math.hypot(I,B));D.push([[-1,1].map((q)=>[K.x+q*I*M,K.z+q*B*M]),_])}return D}var S7={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function A0({center:$,direction:J,length:X,movement:N}){let _=Math.hypot(...J),Y=J[0]/_,V=J[1]/_;return S7[N].map(([Q,W])=>[$[0]+X*(W*Y+Q*V),$[1]+X*(W*V-Q*Y)])}var Q3="#eee9d9",t5="#c7c6b6",P0=new Map;function _8($){if(!P0.has($))P0.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return P0.get($)}var e5="#6b6d6a",j7="#999791";async function $6(){let $=F3("art/environment/city-first.webp"),[J,X,N,_]=await Promise.all([d2("art/3d/surfaces.json",{fetcher:I8}),d2("data/zhongguancun-avenue.json",{fetcher:I8}),T8((Q)=>W8($||"art/environment/city-preview.webp?v=16200",Q?{cache:"reload"}:void 0)),T8((Q)=>W8("art/environment/city-land.webp?v=3",Q?{cache:"reload"}:void 0))]);N.anisotropy=4,x1.envCityMap.value=N,N.userData.standIn=Boolean($),x1.envLandMap.value=_;let Y=(Q)=>d2(Q,{read:"blob"}).then((W)=>new Response(W.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),V=x8.then(()=>Promise.all([Y("art/3d/paving.bin.gz"),Y("art/3d/bridge-decks.bin.gz"),d2("art/3d/footbridges.json")])).then(([Q,W,D])=>({packed:Q,deckBuffer:W,footbridges:D}));return{data:J,avenue:X,context:N,heavy:V}}function J6($,J,X,N,{data:_,avenue:Y,context:V,heavy:Q},W){let D=V,{height:O}=J,K=new T2.Group,I=new T2.Group,B=new T2.Group,M=new Map;$.add(K,I),B.visible=!1,K.add(B);let[q,L,z,G]=J3,F=new T2.PlaneGeometry(z-q,G-L,180,150);F.rotateX(-Math.PI/2),F.translate((z+q)/2,0,(L+G)/2);let k=F.attributes.position;for(let C=0;C<k.count;C++)k.setY(C,N(k.getX(C),k.getZ(C))-0.7);let R=new T2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${Y8}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),A=new T2.Mesh(F,R);A.renderOrder=z5,$.add(A);let S=!1,c=0;if(D.userData.standIn)N3.then(()=>T8(()=>W8("art/environment/city-preview.webp?v=16200"))).then((C)=>{if(C.anisotropy=4,x1.envCityMap.value===D)x1.envCityMap.value=C,X();D.dispose(),D=C},(C)=>console.warn("City map",C));function b(C){let $1=y2().textureSize>=1024?6:3;if(S||C>$1||Date.now()<c)return;S=!0,E3.then(()=>W8("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((K1)=>{K1.anisotropy=4,x1.envCityMap.value=K1,D.dispose(),X()},()=>{S=!1,c=Date.now()+30000})}let s=[],M1=!1,h={data:_,roads:K,sports:I,outer:A,guide:B,detail:b,setWide:(C)=>{M1=C;for(let $1 of s)$1.setWide(C)}};Promise.all([Q,s8()]).then(([C])=>Y3(()=>v(C))).catch((C)=>console.error("Campus surfaces",C));function v({packed:C,deckBuffer:$1,footbridges:K1}){function U1(E,w,f,x,t,N1=0,L1=null){let V1=E.id+":"+Math.floor(w[0]/175)+","+Math.floor(w[2]/175),e=M.get(V1);if(!e)e={group:E,p:[],c:[],k:[],a:[]},M.set(V1,e);if(e.p.push(...w,...f,...x),e.c.push(...t,...t,...t),e.k.push(N1,N1,N1),E===I)e.a.push(...L1?L1.flat():[0,0,0,0,0,0,0,0,0])}function I1(E,w,f){return[E,O(E,w)+f,w]}function B1(E,w,f,x,t,N1,L1=0,V1=null){U1(E,w,f,x,N1,L1,V1&&[V1[0],V1[1],V1[2]]),U1(E,w,x,t,N1,L1,V1&&[V1[0],V1[2],V1[3]])}let q1={groundExtent:W?.groundExtent??{value:null},extentBounds:W?.bounds??{value:new T2.Vector4(0,0,1,1)}},u=2,Q1={value:0},_1=new T2.Vector2,k1=(E)=>new T2.ShaderMaterial({side:T2.DoubleSide,uniforms:{...J.thematic,...q1,...E?{linePixel:Q1}:{}},defines:{...W?.groundExtent?{GROUND_EXTENT:1}:{},...E?{LINES:1}:{}},...E?{transparent:!0,depthWrite:!1,blending:T2.CustomBlending,blendEquation:T2.AddEquation,blendSrc:T2.SrcAlphaFactor,blendDst:T2.OneMinusSrcAlphaFactor,blendSrcAlpha:T2.ZeroFactor,blendDstAlpha:T2.OneFactor}:{},vertexShader:`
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
    ${Y8}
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
    }`}),h1=k1(!1),H2=k1(!0);function Y2(E,w,f){if(!f.isOrthographicCamera){Q1.value=0;return}let x=E.getRenderTarget(),t=x?x.height:E.getDrawingBufferSize(_1).y;Q1.value=(f.top-f.bottom)/f.zoom/Math.max(1,t)}function p(E,w=2.4){let f=[],x=0;for(let t=1;t<E.length;t++){let[N1,L1]=E[t-1],[V1,e]=E[t],T1=V1-N1,f1=e-L1,A1=Math.hypot(T1,f1);if(A1<0.003)continue;let p1=Math.ceil(A1/w);for(let K2=0;K2<p1;K2++)f.push([N1+T1*K2/p1,L1+f1*K2/p1,x+A1*K2/p1]);x+=A1}if(x)f.push([...E.at(-1),x]);return f.map(([t,N1,L1],V1)=>{let e=f[Math.max(0,V1-1)],T1=f[Math.min(f.length-1,V1+1)],f1=T1[0]-e[0],A1=T1[1]-e[1],p1=Math.hypot(f1,A1)||1;return{x:t,z:N1,d:L1,nx:-A1/p1,nz:f1/p1}})}function g(E,w,f){let x=E.x+w*E.nx,t=E.z+w*E.nz;return[x,f===null?O(x,t):f,t]}function m(E,w,f){let x={};for(let t of["x","z","nx","nz","d"])x[t]=E[t]+(w[t]-E[t])*f;return x}function S1(E,w,f,x,t,N1,L1=0,V1=null){let e=_8(t);for(let T1=1;T1<w.length;T1++){let f1=w[T1-1],A1=w[T1];if(A1.d<=f1.d)continue;for(let p1=f1.d;p1<A1.d-0.00001;){let K2=V1?V1[0]+V1[1]:1,R1=p1-Math.floor((p1+0.0000001)/K2)*K2,d1=!V1||R1<V1[0]-0.0000001,n1=V1?Math.min(A1.d,p1-R1+(d1?V1[0]:K2)):A1.d;if(d1){let V2=m(f1,A1,(p1-f1.d)/(A1.d-f1.d)),R2=m(f1,A1,(n1-f1.d)/(A1.d-f1.d)),P2=[[V2,-1],[V2,1],[R2,1],[R2,-1]],G2=P2.map(([j2,r1])=>{let n2=g(j2,f+r1*x/2,null);return n2[1]+=N1,n2});B1(E,...G2,e,L1,E===I?P2.map(([j2,r1])=>[j2.nx*r1*x/2,0,j2.nz*r1*x/2]):null)}p1=n1}}}function G1(E,w,f,x,t){let N1=new T2.Vector3(...w),L1=new T2.Vector3(...f),V1=L1.clone().sub(N1).normalize(),e=new T2.Vector3().crossVectors(V1,Math.abs(V1.y)>0.9?new T2.Vector3(1,0,0):new T2.Vector3(0,1,0)).normalize().multiplyScalar(x/2),T1=new T2.Vector3().crossVectors(V1,e).normalize().multiplyScalar(x/2),f1=(R1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([d1,n1])=>R1.clone().addScaledVector(e,d1).addScaledVector(T1,n1).toArray()),A1=f1(N1),p1=f1(L1),K2=_8(t);for(let R1=0;R1<4;R1++)B1(E,A1[R1],A1[(R1+1)%4],p1[(R1+1)%4],p1[R1],K2);B1(E,...p1,K2)}let a1=new DataView(C);for(let E=0;E<a1.byteLength;E+=14){let w=a1.getUint16(E+12,!0),f=[0,4,8].map((x)=>I1(a1.getInt16(E+x,!0)/16,a1.getInt16(E+x+2,!0)/16,0.032));U1(K,...f,_8(w===1?e5:w===4?"#a09b90":j7),w)}let N2=new DataView($1);for(let E=0;E<N2.byteLength;E+=40){if(N2.getUint8(E+39))continue;let w=[0,12,24].map((f)=>[0,4,8].map((x)=>N2.getFloat32(E+f+x,!0)));U1(K,...w,[36,37,38].map((f)=>N2.getUint8(E+f)/255))}function t1(E,w){let f=1;while(f<E.length-1&&E[f].d<w)f++;let x=E[f-1],t=E[f];return m(x,t,T2.MathUtils.clamp((w-x.d)/(t.d-x.d),0,1))}function Q2(E,w,f=0){let x=o3[E];S1(K,w,f,x.width,x.color||Q3,x.lift??0.158,0,x.pattern)}function $2(E,w,f){for(let[x,t]of a5(p(L0(E,f),1),t1,w,f))S1(K,p(x,1),0,t,"#dedbcc",0.162)}function e1(E,w,f){let x=T2.ShapeUtils.triangulateShape(E.map(([t,N1])=>new T2.Vector2(t,N1)),[]);for(let t of x)U1(K,...t.map((N1)=>I1(...E[N1],f)),_8(w))}let W2=Y.sections,X1=(E)=>Y.openings.some(([w,f])=>E>=w&&E<=f);function O1(E,w,f){return I1(E,w,f)}function a(E,w){if(w<W2[0][0]||w>W2.at(-1)[0])return!1;let f=Math.min(W2.length-1,Math.round((w-W2[0][0])/2));return E>=W2[f][1]-0.45&&E<=W2[f][3]+0.45}function b1(E,w){let f=E.findIndex((L1)=>L1[0]>=w);if(f<=0)return f===0?E[0]:E.at(-1);let x=E[f-1],t=E[f],N1=(w-x[0])/(t[0]-x[0]);return x.map((L1,V1)=>L1+(t[V1]-L1)*N1)}let B2=Y.junction.verges;for(let E=1;E<W2.length;E++){let[w,f,,x]=W2[E-1],[t,N1,,L1]=W2[E];if(w<B2[0][0]||t>B2.at(-1)[0]||X1((w+t)/2))continue;let[,V1,e]=b1(B2,w),[,T1,f1]=b1(B2,t);for(let[A1,p1,K2,R1]of[[V1,f,N1,T1],[x,e,f1,L1]])B1(K,I1(A1,w,0.052),I1(p1,w,0.052),I1(K2,t,0.052),I1(R1,t,0.052),_8("#9a958b"),2)}let J2=(E)=>{let w=W2[0][0],f=W2.at(-1)[0],x=[];return E.forEach((t,N1)=>{let L1=E[N1-1];if(L1){for(let V1 of L1[1]<t[1]?[w,f]:[f,w])if((L1[1]-V1)*(t[1]-V1)<0)x.push([L1[0]+(t[0]-L1[0])*(V1-L1[1])/(t[1]-L1[1]),V1])}if(t[1]>=w&&t[1]<=f)x.push(t)}),x};for(let E of Y.sides){let w=J2(E.points);if(w.length<2)continue;let f=p(w,1.7),x=E.kind==="footway",t=E.kind==="cycleway";S1(K,f,0,x?2.45:t?3.1:4.4,x?"#9c968c":t?"#878883":e5,0.067,x?2:1)}for(let E=1;E<W2.length;E++){let[w,f,x,t]=W2[E-1],[N1,L1,V1,e]=W2[E],T1=(f1,A1,p1,K2,R1,d1,n1)=>{let V2=Math.max(1,Math.ceil(Math.max(Math.abs(A1-f1),Math.abs(p1-K2))/2));for(let R2=0;R2<V2;R2++){let P2=R2/V2,G2=(R2+1)/V2;B1(K,O1(f1+(A1-f1)*P2,w,R1),O1(f1+(A1-f1)*G2,w,R1),O1(K2+(p1-K2)*G2,N1,R1),O1(K2+(p1-K2)*P2,N1,R1),_8(d1),n1)}};if(T1(f,x,V1,L1,0.09,"#767875",1),T1(x,t,e,V1,0.09,"#777975",1),!X1((w+N1)/2))T1(x-0.22,x+0.22,V1+0.22,V1-0.22,0.16,"#c2baa1",0),T1(f-0.16,f+0.1,L1+0.1,L1-0.16,0.12,"#a8a596",0),T1(t-0.1,t+0.16,e+0.16,e-0.1,0.12,"#a8a596",0);if(E%28===0&&!X1(w))for(let[f1,A1]of[[(f+x)/2,1],[(x+t)/2,-1]]){let p1=(R1,d1)=>I1(f1+d1,w+A1*R1,0.18),K2=_8("#afd6d9");B1(B,p1(-1.9,-0.18),p1(-1.9,0.18),p1(0.3,0.18),p1(0.3,-0.18),K2),U1(B,p1(0.3,-0.72),p1(0.3,0.72),p1(2,0),K2)}}function M2(E){let w=Y.openings.find(([t,N1])=>E>=t&&E<=N1),[f,x]=w?[w[0]-20,w[1]+20]:[E-12,E+12];return[b1(W2,x)[2]-b1(W2,f)[2],x-f]}for(let E of Y.markings)if(E.type==="crosswalk"){let w=E.points.reduce((f,x)=>f+x[1],0)/E.points.length;$2(E.points,E.depth,M2(w))}else if(E.type==="arrow")e1(A0(E),Q3,0.16);else Q2(E.type,p(E.points,1.4));let L2={profile:p,atDistance:t1,flat:I1,crossing:$2,polygon:e1,link:(E,w,f,x)=>S1(K,p(E,1.8),0,w,f,0.068,x),stroke:(E,w)=>Q2(E,p(w,1.4)),beam:(E,w,f,x)=>G1(K,E,w,f,x),quad:(E,w,f,x,t)=>B1(K,E,w,f,x,_8(t)),band:(E,w,f,x,t,N1,L1)=>{let V1=Math.max(1,Math.ceil(Math.max(Math.hypot(w[0]-E[0],w[1]-E[1]),Math.hypot(f[0]-x[0],f[1]-x[1]))/2)),e=(T1,f1,A1)=>I1(T1[0]+(f1[0]-T1[0])*A1/V1,T1[1]+(f1[1]-T1[1])*A1/V1,N1);for(let T1=0;T1<V1;T1++)B1(K,e(E,w,T1),e(E,w,T1+1),e(x,f,T1+1),e(x,f,T1),_8(t),L1)},guideArrow:(E,w)=>{let f=A0({center:E,direction:w,length:3.6,movement:"through"}),x=T2.ShapeUtils.triangulateShape(f.map(([t,N1])=>new T2.Vector2(t,N1)),[]);for(let t of x)U1(B,...t.map((N1)=>I1(...f[N1],0.18)),_8("#afd6d9"))}},U2=(E)=>E.reduce((w,f,x)=>x?w+Math.hypot(f[0]-E[x-1][0],f[1]-E[x-1][1]):0,0);s5(_.citySections.map((E)=>({...E,links:E.links.filter((w)=>w.kind!=="cycleway"||U2(w.points)>=12)})),L2),r5(_.campusStreets,L2);function H(E,w){return _.citySections.some((f)=>{let[x,t]=f.axis==="x"?[E,w]:[w,E];if(x<f.sections[0][0]||x>f.sections.at(-1)[0])return!1;let[,N1,,,L1]=b1(f.sections,x);return t>=N1-1&&t<=L1+1&&f.crossingStations.some((V1)=>Math.abs(V1-x)<9)})}function P(E,w){return _.citySections.some((f)=>{let[x,t]=f.axis==="x"?[E,w]:[w,E];if(x<f.sections[0][0]||x>f.sections.at(-1)[0])return!1;let[,N1,,,L1]=b1(f.sections,x);return t>=N1-6&&t<=L1+6})}let r=Y.markings.filter((E)=>E.type==="crosswalk").map((E)=>{let w=E.points.reduce((f,x)=>f+x[1],0)/E.points.length;return L0(E.points,M2(w))}),J1=(E,w)=>r.some(([f,x])=>{let t=x[0]-f[0],N1=x[1]-f[1],L1=Math.max(0,Math.min(1,((E-f[0])*t+(w-f[1])*N1)/(t*t+N1*N1)));return Math.hypot(f[0]+t*L1-E,f[1]+N1*L1-w)<5});for(let{p:E,axis:w,width:f,marked:x}of _.crossings){let[t,N1]=E,[L1,V1]=w,e=-V1,T1=L1;if(a(t,N1)||J1(t,N1)||H(t,N1)||x==="location only"&&P(t,N1))continue;$2([[t-e*f/2,N1-T1*f/2],[t+e*f/2,N1+T1*f/2]],3.3)}for(let E of _.imagePaint.filter((w)=>!a(...w.points[0])))S1(K,p(E.points),0,E.width,E.color,0.121);for(let[,E]of _.curbs){let w=p(E,1);for(let f=1;f<w.length;f++){let x=w[f-1],t=w[f];G1(K,[x.x,O(x.x,x.z)+0.12,x.z],[t.x,O(t.x,t.z)+0.12,t.z],0.145,"#bab6a6")}}let i=[];for(let{p:E,axis:w,width:f}of _.signals){if(i.some((T1)=>Math.hypot(T1[0]-E[0],T1[1]-E[1])<9))continue;i.push(E);let[x,t]=w,N1=E[1]+x*(f/2+0.8),L1=E[0]-t*(f/2+0.8);if(a(...E)){let[,T1,,f1]=b1(W2,N1);L1=t>0?T1-0.7:f1+0.7}let V1=O(L1,N1);G1(K,[L1,V1,N1],[L1,V1+4.5,N1],0.14,t5);let e=[L1+t*2.8,V1+4.35,N1-x*2.8];G1(K,[L1,V1+4.35,N1],e,0.13,t5),G1(K,[e[0],e[1]-0.72,e[2]],e,0.3,"#404845");for(let T1=0;T1<3;T1++){let f1=[e[0]-x*0.17,e[1]-0.13-0.23*T1,e[2]-t*0.17];G1(K,f1,[f1[0]-x*0.05,f1[1],f1[2]-t*0.05],0.13,["#ad7465","#a79764","#688b75"][T1])}}let o=N,W1={walk:_8("#8f928e"),fascia:_8("#bec1c0"),soffit:_8("#959a9a"),panel:_8("#c9cbc8"),inner:_8("#b3b5b2"),rail:"#7d878b",pier:"#c2bfb7",tread:_8("#aaa79e"),riser:_8("#8e8b83")},F1=0.9,E1=1.15,m1=(E,w,f)=>[E[0]+w[0]*f,E[1]+w[1]*f],o1=(E,w)=>{let f=w[0]-E[0],x=w[1]-E[1],t=Math.hypot(f,x)||1;return[f/t,x/t]},H1=(E,w)=>[E[0],w,E[1]];function Z2(E,w,f,x,t){let N1=[t[0]*0.08,t[1]*0.08],V1=[E[0]-N1[0],E[1]-N1[1]],e=[w[0]-N1[0],w[1]-N1[1]],T1=[E[0]+N1[0],E[1]+N1[1]],f1=[w[0]+N1[0],w[1]+N1[1]];B1(K,H1(T1,f-F1*0.5),H1(f1,x-F1*0.5),H1(f1,x+0.3),H1(T1,f+0.3),W1.panel),B1(K,H1(V1,f),H1(e,x),H1(e,x+0.3),H1(V1,f+0.3),W1.inner),B1(K,H1(T1,f+0.3),H1(f1,x+0.3),H1(e,x+0.3),H1(V1,f+0.3),W1.panel);let A1=Math.hypot(w[0]-E[0],w[1]-E[1]),p1=Math.max(1,Math.round(A1/1.5));for(let K2=0;K2<=p1;K2++){let R1=K2/p1,d1=f+(x-f)*R1,n1=E[0]+(w[0]-E[0])*R1,V2=E[1]+(w[1]-E[1])*R1;G1(K,[n1,d1+0.3,V2],[n1,d1+E1,V2],0.06,W1.rail)}for(let K2 of[0.7,E1])G1(K,[E[0],f+K2,E[1]],[w[0],x+K2,w[1]],K2===E1?0.07:0.045,W1.rail)}function F2(E,w,f,x,t,N1=[!0,!0],L1=F1){let V1=o1(E,w),e=[-V1[1],V1[0]],T1=t/2,f1=[E[0]+e[0]*T1,E[1]+e[1]*T1],A1=[E[0]-e[0]*T1,E[1]-e[1]*T1],p1=[w[0]+e[0]*T1,w[1]+e[1]*T1],K2=[w[0]-e[0]*T1,w[1]-e[1]*T1];B1(K,H1(f1,f),H1(p1,x),H1(K2,x),H1(A1,f),W1.walk),B1(K,H1(f1,f-L1),H1(p1,x-L1),H1(K2,x-L1),H1(A1,f-L1),W1.soffit);for(let[R1,d1]of[[f1,p1],[A1,K2]])B1(K,H1(R1,f),H1(d1,x),H1(d1,x-L1),H1(R1,f-L1),W1.fascia);if(N1[0])Z2(f1,p1,f,x,e);if(N1[1])Z2(A1,K2,f,x,[-e[0],-e[1]])}function P1(E,w,f,x,t=F1){let N1=[-w[1],w[0]],L1=x/2,V1=[E[0]+N1[0]*L1,E[1]+N1[1]*L1],e=[E[0]-N1[0]*L1,E[1]-N1[1]*L1];return B1(K,H1(V1,f),H1(e,f),H1(e,f-t),H1(V1,f-t),W1.fascia),[V1,e]}function v1(E,w,f=0.7){let x=o(E[0],E[1]);if(w-x<0.3)return;G1(K,[E[0],x,E[1]],[E[0],w,E[1]],f,W1.pier)}for(let E of K1?.bridges||[]){let w=E.width,f=-1/0;for(let V1 of E.decks)for(let e=1;e<V1.length;e++)for(let T1=0;T1<=1;T1+=0.05){let f1=V1[e-1][0]+(V1[e][0]-V1[e-1][0])*T1,A1=V1[e-1][1]+(V1[e][1]-V1[e-1][1])*T1;f=Math.max(f,o(f1,A1))}let x=f+5+F1,t=(V1)=>V1[0].toFixed(1)+","+V1[1].toFixed(1),N1=new Map;for(let V1 of E.flights){if(!N1.has(t(V1.at)))N1.set(t(V1.at),[]);N1.get(t(V1.at)).push(V1)}let L1=new Map;for(let V1 of E.decks)for(let e of[V1[0],V1.at(-1)])L1.set(t(e),(L1.get(t(e))||0)+1);for(let V1 of E.decks)for(let e=1;e<V1.length;e++){let T1=V1[e-1],f1=V1[e],A1=o1(T1,f1),p1=[-A1[1],A1[0]],K2=[!1,!1];for(let[R1,d1,n1]of[[T1,-1,!0],[f1,1,!1]]){if(n1?e!==1:e!==V1.length-1)continue;let V2=N1.get(t(R1))||[],R2=L1.get(t(R1))>1,P2=V2.length?Math.max(...V2.map((r1)=>r1.width))+0.3:R2?w/2:0.4,G2=m1(R1,A1,d1*P2);if(F2(n1?G2:R1,n1?R1:G2,x,x,w,[!V2.some((r1)=>r1.dir[0]*p1[0]+r1.dir[1]*p1[1]>0.5),!V2.some((r1)=>r1.dir[0]*p1[0]+r1.dir[1]*p1[1]<-0.5)]),!R2){let[r1,n2]=P1(G2,A1,x,w);if(!V2.some((f2)=>f2.dir[0]*A1[0]*d1+f2.dir[1]*A1[1]*d1>0.5))Z2(r1,n2,x,x,[A1[0]*d1,A1[1]*d1])}let j2=o(R1[0],R1[1]);G1(K,[R1[0]-p1[0]*w*0.25,j2,R1[1]-p1[1]*w*0.25],[R1[0]-p1[0]*w*0.25,x-F1,R1[1]-p1[1]*w*0.25],0.8,W1.pier),G1(K,[R1[0]+p1[0]*w*0.25,j2,R1[1]+p1[1]*w*0.25],[R1[0]+p1[0]*w*0.25,x-F1,R1[1]+p1[1]*w*0.25],0.8,W1.pier),G1(K,[R1[0]-p1[0]*w*0.42,x-F1-0.35,R1[1]-p1[1]*w*0.42],[R1[0]+p1[0]*w*0.42,x-F1-0.35,R1[1]+p1[1]*w*0.42],0.7,W1.pier)}if(F2(T1,f1,x,x,w),e<V1.length-1){let R1=w/2,d1=f1,n1=[[-R1,-R1],[R1,-R1],[R1,R1],[-R1,R1]].map(([V2,R2])=>[d1[0]+A1[0]*V2+p1[0]*R2,d1[1]+A1[1]*V2+p1[1]*R2]);B1(K,...n1.map((V2)=>H1(V2,x+0.004)),W1.walk),B1(K,...n1.map((V2)=>H1(V2,x-F1)),W1.soffit)}}for(let V1 of E.flights){let{dir:e,width:T1}=V1,f1=E.decks.find((x2)=>t(x2[0])===t(V1.at)||t(x2.at(-1))===t(V1.at)),A1=f1?t(f1[0])===t(V1.at)?o1(f1[1],f1[0]):o1(f1.at(-2),f1.at(-1)):e,K2=Math.abs(e[0]*-A1[1]+e[1]*A1[0])>0.5?m1(m1(V1.at,A1,T1/2+0.15),e,w/2):m1(V1.at,e,T1+0.3),R1=m1(K2,e,14),d1=x-o(R1[0],R1[1]),n1=Math.max(4,Math.round(d1/0.155)),V2=d1/n1,R2=0.3,P2=Math.floor(n1/2),G2=1.6,j2=(x2)=>x2*R2+(x2>P2?G2-R2:0),r1=[-e[1],e[0]],n2=T1/2,f2=(x2,c2,e2)=>[K2[0]+e[0]*x2+r1[0]*n2*e2,c2,K2[1]+e[1]*x2+r1[1]*n2*e2];for(let x2=0;x2<n1;x2++){let c2=x-(x2+1)*V2,e2=j2(x2),t2=x2===P2-1?j2(x2)+G2:j2(x2)+R2;B1(K,f2(e2,c2+V2,-1),f2(e2,c2+V2,1),f2(e2,c2,1),f2(e2,c2,-1),W1.riser),B1(K,f2(e2,c2,-1),f2(e2,c2,1),f2(t2,c2,1),f2(t2,c2,-1),W1.tread)}let l2=j2(n1-1)+R2;for(let x2 of[-1,1]){let c2=[K2[0]+r1[0]*n2*x2,K2[1]+r1[1]*n2*x2],e2=[c2[0]+e[0]*l2,c2[1]+e[1]*l2];B1(K,H1(c2,x),H1(e2,x-d1+V2),H1(e2,x-d1-0.35),H1(c2,x-0.75),W1.fascia),Z2(c2,e2,x,x-d1+V2,[r1[0]*x2,r1[1]*x2])}B1(K,f2(0,x-0.75,-1),f2(0,x-0.75,1),f2(l2,x-d1-0.35,1),f2(l2,x-d1-0.35,-1),W1.soffit);let L8=m1(K2,e,j2(P2)+G2/2);v1(L8,x-d1/2-0.3,0.5)}for(let V1 of E.ramps){let{points:e,width:T1}=V1,f1=[0];for(let R1=1;R1<e.length;R1++)f1.push(f1[R1-1]+Math.hypot(e[R1][0]-e[R1-1][0],e[R1][1]-e[R1-1][1]));let A1=o(...e.at(-1))+0.05,p1=f1.at(-1),K2=(R1)=>x+(A1-x)*R1/p1;for(let R1=1;R1<e.length;R1++){let d1=e[R1-1],n1=e[R1],V2=K2(f1[R1-1]),R2=K2(f1[R1]),P2=Math.max(0.45,Math.min(F1,Math.min(V2,R2)-o(...n1)));if(F2(d1,n1,V2,R2,T1,[!0,!0],Math.min(V2,R2)-Math.max(o(...d1),o(...n1))<1.6?Math.max(V2,R2)-Math.min(o(...d1),o(...n1)):P2),R1<e.length-1){let G2=o1(d1,n1),j2=n1,r1=T1/2,n2=[[j2[0]-G2[0]*r1-G2[1]*r1,j2[1]-G2[1]*r1+G2[0]*r1],[j2[0]+G2[0]*r1-G2[1]*r1,j2[1]+G2[1]*r1+G2[0]*r1],[j2[0]+G2[0]*r1+G2[1]*r1,j2[1]+G2[1]*r1-G2[0]*r1],[j2[0]-G2[0]*r1+G2[1]*r1,j2[1]-G2[1]*r1-G2[0]*r1]];B1(K,...n2.map((f2)=>H1(f2,R2+0.005)),W1.walk)}}for(let R1 of V1.columns||[]){let d1=0,n1=1/0;for(let P2=0;P2<e.length;P2++){let G2=Math.hypot(e[P2][0]-R1[0],e[P2][1]-R1[1]);if(G2<n1)n1=G2,d1=P2}let V2=0,R2=1/0;for(let P2=1;P2<e.length;P2++){let G2=e[P2-1],j2=e[P2],r1=j2[0]-G2[0],n2=j2[1]-G2[1],f2=Math.hypot(r1,n2)||1,l2=Math.max(0,Math.min(1,((R1[0]-G2[0])*r1+(R1[1]-G2[1])*n2)/(f2*f2))),L8=Math.hypot(G2[0]+r1*l2-R1[0],G2[1]+n2*l2-R1[1]);if(L8<R2)R2=L8,V2=f1[P2-1]+f2*l2}if(K2(V2)-o(R1[0],R1[1])>1.8)v1(R1,K2(V2)-F1,0.55)}}}for(let[E,w]of _.sportsPaint)S1(I,p(w,1.65),0,E,Q3,0.082);for(let[E,w,f,x]of _.goals){let t=O((E[0]+w[0])/2,(E[1]+w[1])/2)+0.055,N1=(L1,V1,e=0)=>[L1[0]-f[0]*e,t+V1,L1[1]-f[1]*e];for(let L1 of[E,w])G1(I,N1(L1,0),N1(L1,x),0.1,Q3),G1(I,N1(L1,x),N1(L1,x*0.77,1.1),0.07,Q3),G1(I,N1(L1,x*0.77,1.1),N1(L1,0,1.5),0.07,Q3);G1(I,N1(E,x),N1(w,x),0.1,Q3),G1(I,N1(E,x*0.77,1.1),N1(w,x*0.77,1.1),0.07,Q3)}let D2=new Map;for(let E of M.values()){if(!D2.has(E.group))D2.set(E.group,[]);D2.get(E.group).push({position:E.p,tint:E.c,surface:E.k,...E.group===I?{across:E.a}:{}})}for(let[E,w]of D2)s.push(E===I?v3(E,H2,w,{position:3,tint:3,surface:1,across:3}):v3(E,h1,w,{position:3,tint:3,surface:1}));I.traverse((E)=>{if(E.isMesh)E.onBeforeRender=Y2});for(let E of s)E.setWide(M1);for(let E of[K,I])E.traverse((w)=>{if(w.isMesh)w.renderOrder=m3});M.clear(),X()}return h}import*as C3 from"three";function Z6($,J,X,N,_,Y,V,Q=[]){let W=window.CAMPUS,D=[],O=new C3.Vector3,K=null;function I(u){if(!V||u.button>0)return;K={id:u.currentTarget.dataset.id,x:u.clientX,y:u.clientY,pointer:u.pointerId},V.dispatchEvent(new PointerEvent("pointerdown",u)),u.preventDefault()}addEventListener("pointerup",(u)=>{if(!K||u.pointerId!==K.pointer)return;let{id:Q1,x:_1,y:k1}=K;if(K=null,Q1&&Math.hypot(u.clientX-_1,u.clientY-k1)<6)setTimeout(()=>_(Q1))},!0),addEventListener("pointercancel",()=>{K=null});let B=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function M(u){let Q1=J.get(u.id);if(Q1){let k1=u.campus==="thu"&&u.point;return new C3.Vector3(k1?k1[0]:Q1.origin[0],Q1.bounds[4]+1.3,k1?k1[1]:Q1.origin[2])}let _1=u.point;if(!_1){let k1=(u.x-W.screenOrigin[0])/2.1213203436,h1=(u.y-W.screenOrigin[1])/1.0606601718;_1=[(k1+h1)/2,(h1-k1)/2]}return new C3.Vector3(_1[0],N.height(..._1)+0.5,_1[1])}let q={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},L=Object.fromEntries(Object.entries(q).filter(([,u])=>u)),z=new Map;for(let u of $.values()){let Q1=M(u);if(!Number.isFinite(Q1.x)||!Number.isFinite(Q1.z))continue;let _1=B.indexOf(u.district);z.set(u.id,{id:u.id,name:u.name,short:L[u.id],district:u.district,pt:Q1,rank:X.has(u.id)||u.major?-1:_1<0?6:_1,known:!u.unlisted&&!["未命名","待核","未核名","地图单体"].some((k1)=>u.name.includes(k1)),source:u.source,title:[u.name,...u.aliases||[]].join(" · ")})}let G=new Map,F=new Map,k=(u,Q1)=>Math.floor(u/30)+","+Math.floor(Q1/30);for(let u of z.values()){let Q1=k(u.pt.x,u.pt.z);if(!F.has(Q1))F.set(Q1,[]);F.get(Q1).push(u)}for(let u of z.values()){let Q1=Math.floor(u.pt.x/30),_1=Math.floor(u.pt.z/30);for(let k1=-1;k1<=1;k1++)for(let h1=-1;h1<=1;h1++)for(let H2 of F.get(Q1+k1+","+(_1+h1))||[]){if(H2===u||u.name.length<2||H2.name.length<2||!(u.name.includes(H2.name)||H2.name.includes(u.name)))continue;if((u.pt.x-H2.pt.x)**2+(u.pt.z-H2.pt.z)**2>900)continue;if(!G.has(u.id))G.set(u.id,[]);G.get(u.id).push(H2.id)}}let R=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],A=[...z.values()].sort((u,Q1)=>u.rank-Q1.rank),S=R.map(([u,Q1])=>z.has(u)?{...z.get(u),name:Q1||z.get(u).name,priority:!0}:null).filter(Boolean),c=new Set(S.map((u)=>u.id)),b=A.filter((u)=>$.get(u.id)?.major&&!c.has(u.id)),s=420,M1={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},n=[...z.values()].filter((u)=>u.known&&((u.id in q)||(u.district in M1))&&!c.has(u.id)&&u.name.length>=2&&u.name.length<=12).map((u)=>({...u,weight:u.id in q?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(u.name)?0.8:M1[u.district]})),h=N.info.labels.map(([u,Q1,_1])=>({pt:new C3.Vector3(u,_1-N.info.datum+0.12,Q1),n:_1,name:_1+" m"})),v=N.info.laser.map(([u,Q1,_1,k1,h1,H2,Y2])=>({pt:new C3.Vector3(u,N.height(u,Q1)+0.3,Q1),name:_1.toFixed(2)+" m · "+k1,title:h1+" · "+H2+" · "+Y2})),C=new Map,$1=4,K1=[],U1=0;function I1(u){let Q1=performance.now();if(Q1-U1<300)return;U1=Q1;let _1=u.getBoundingClientRect();K1=[];for(let k1 of Q){let h1=k1.getBoundingClientRect();if(h1.width&&h1.height&&!k1.closest("[hidden]"))K1.push([h1.left-_1.left,h1.top-_1.top,h1.right-_1.left,h1.bottom-_1.top])}}function B1(u,Q1,_1,k1,h1,H2){let Y2=u-_1/2-$1,p=u+_1/2+$1,g=Q1-k1-2,m=Q1+2;if(Y2<0||p>h1||g<0)return!1;return!K1.some(([S1,G1,a1,N2])=>Y2<a1&&p>S1&&g<N2&&m>G1)}function q1(u,Q1,_1,k1,h1){I1(Q1);let{clientWidth:H2,clientHeight:Y2}=Q1,p=h1.density==="major",g=[],m=new Set,S1=new Set,G1=0,a1=H2<600,N2=H2<600?12:28,t1=H2<600?42:55;function Q2(a,b1,B2=!1){if(!a)return;if(O.copy(a.pt),h1.flat&&b1==="name")O.y=N.height(O.x,O.z)+0.5;if(O.project(u),O.z<-1||O.z>1||Math.abs(O.x)>1||O.y<-1||!B2&&O.y>1)return;let J2=b1==="minor";if(J2)b1="name";let M2=J2?a1?10:12:b1==="name"?a1?10.5:13:b1==="zone"?12:6.5,L2=b1==="name"?B2?18:6:16,U2=(O.x+1)*H2/2,H=B2?Math.max(40,(1-O.y)*Y2/2):(1-O.y)*Y2/2,P=(a.name.length*M2+L2)/2,r=b1==="name"?"marker"+(a.id===k1?" selected":J2?" minor":""):"height-label "+b1,J1=r+(innerWidth>730?"|w|":"|n|")+a.name,i=C.get(J1),o=i?i[0]/2+$1:P;if(U2<o||U2>H2-o||H<(i?i[1]+2:23)||H<23||H>Y2-8||i&&!B1(U2,H,i[0],i[1],H2,Y2))return;if(!B2&&p&&b1==="name"&&(H<Math.min(80,Y2*0.16)||H>Y2-Math.min(95,Y2*0.12)))return;let W1=J2?6:p?N2:4,F1=J2?26:p?t1:25;if(!B2&&(m.has(a.name)||G.get(a.id)?.some((Z2)=>S1.has(Z2))||g.some(([Z2,F2,P1])=>Math.abs(Z2-U2)<P1+P+W1&&Math.abs(F2-H)<F1)))return;let E1=D[G1];if(!E1)E1=document.createElement("button"),E1.type="button",E1.onpointerdown=I,E1.onclick=(Z2)=>{if((!V||Z2.detail===0)&&E1.dataset.id)_(E1.dataset.id)},D.push(E1),Y.append(E1);if(G1++,E1.hidden)E1.hidden=!1;if(E1.className!==r)E1.className=r;if(E1.textContent!==a.name)E1.textContent=a.name;if(!i){let Z2=[E1.offsetWidth,E1.offsetHeight];if(Z2[0]>0){if(C.set(J1,Z2),!B1(U2,H,Z2[0],Z2[1],H2,Y2)){E1.hidden=!0,G1--;return}}}let m1=a.title||a.name,o1=a.id||"",H1=b1==="name"?0:-1;if(E1.title!==m1)E1.title=m1;if(E1.dataset.id!==o1)E1.dataset.id=o1;if(E1.tabIndex!==H1)E1.tabIndex=H1;if(E1.style.translate=Math.round(U2)+"px "+Math.round(H)+"px",g.push([U2,H,P]),b1==="name"){if(m.add(a.name),a.id)S1.add(a.id)}}let $2=h1.density!=="none";if($2&&h1.zones)for(let a of h1.zones)Q2(a,"zone");if($2){let a=z.get(k1),b1=h1.focusPin?.id===k1?h1.focusPin.pt:null,B2=a&&h1.top?.(k1);Q2(a&&b1?{...a,pt:b1}:a&&B2>a.pt.y-1.3?{...a,pt:a.pt.clone().setY(B2+1.3)}:a,"name",!0)}if(h1.laser)for(let a of v)Q2(a,"laser");if(h1.contours){for(let a of h)if(a.n%h1.interval===0)Q2(a,"contour")}let e1=J.get(k1)?.bounds||$.get(k1)?.bounds,W2=e1?(a)=>a.x>e1[0]-4&&a.x<e1[3]+4&&a.z>e1[2]-4&&a.z<e1[5]+4:()=>!1,X1=A;if(h1.density==="major"){for(let a of b)O.copy(a.pt).project(u),a.distance=O.x**2+O.y**2;X1=[...S,...b.sort((a,b1)=>a.distance-b1.distance)]}let O1=Math.max(4,Math.min(10,Math.round(H2*Y2/60000)+1));if($2)for(let a of X1){if(h1.density==="major"&&m.size>=O1)break;if(!a.known||a.id===k1||W2(a.pt)||!a.priority&&(_1>680&&a.rank>4||_1>350&&a.rank>7))continue;Q2(a,"name")}if($2&&h1.density==="major"&&_1<s){let a=_1*1.3,b1=h1.center?.x??0,B2=h1.center?.z??0,J2=[];for(let U2 of n){if(_1>260&&U2.weight>0.3||Math.abs(U2.pt.x-b1)>a||Math.abs(U2.pt.z-B2)>a||S1.has(U2.id)||U2.id===k1||W2(U2.pt))continue;if(O.copy(U2.pt).project(u),Math.abs(O.x)>0.92||Math.abs(O.y)>0.92)continue;J2.push([U2.weight+Math.hypot(O.x,O.y*0.8),U2])}J2.sort((U2,H)=>U2[0]-H[0]);let M2=H2<600?5:9,L2=0;for(let[,U2]of J2){if(L2>=M2)break;let H=G1;if(Q2(U2.short?{...U2,name:U2.short}:U2,"minor"),G1>H)L2++}}for(let a=G1;a<D.length;a++)if(!D[a].hidden)D[a].hidden=!0}return{render:q1,anchor:M}}import{Controls as z7,MOUSE as T3,Quaternion as K6,Spherical as X6,TOUCH as q3,Vector2 as c8,Vector3 as t8,Plane as k7,Ray as w7,MathUtils as v7}from"three";var Y6={type:"change"},q0={type:"start"},V6={type:"end"},n3=new w7,Q6=new k7,x7=Math.cos(70*v7.DEG2RAD),M8=new t8,R8=2*Math.PI,s2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},C0=0.000001;class T0 extends z7{constructor($,J=null){super($,J);if(this.state=s2.NONE,this.enabled=!0,this.target=new t8,this.cursor=new t8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:T3.ROTATE,MIDDLE:T3.DOLLY,RIGHT:T3.PAN},this.touches={ONE:q3.ROTATE,TWO:q3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new t8,this._lastQuaternion=new K6,this._lastTargetPosition=new t8,this._quat=new K6().setFromUnitVectors($.up,new t8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new X6,this._sphericalDelta=new X6,this._scale=1,this._panOffset=new t8,this._rotateStart=new c8,this._rotateEnd=new c8,this._rotateDelta=new c8,this._panStart=new c8,this._panEnd=new c8,this._panDelta=new c8,this._dollyStart=new c8,this._dollyEnd=new c8,this._dollyDelta=new c8,this._dollyDirection=new t8,this._mouse=new c8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=f7.bind(this),this._onPointerDown=g7.bind(this),this._onPointerUp=b7.bind(this),this._onContextMenu=d7.bind(this),this._onMouseWheel=h7.bind(this),this._onKeyDown=p7.bind(this),this._onTouchStart=m7.bind(this),this._onTouchMove=c7.bind(this),this._onMouseDown=y7.bind(this),this._onMouseMove=u7.bind(this),this._interceptControlDown=l7.bind(this),this._interceptControlUp=o7.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Y6),this.update(),this.state=s2.NONE}update($=null){let J=this.object.position;if(M8.copy(J).sub(this.target),M8.applyQuaternion(this._quat),this._spherical.setFromVector3(M8),this.autoRotate&&this.state===s2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let X=this.minAzimuthAngle,N=this.maxAzimuthAngle;if(isFinite(X)&&isFinite(N)){if(X<-Math.PI)X+=R8;else if(X>Math.PI)X-=R8;if(N<-Math.PI)N+=R8;else if(N>Math.PI)N-=R8;if(X<=N)this._spherical.theta=Math.max(X,Math.min(N,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(X+N)/2?Math.max(X,this._spherical.theta):Math.min(N,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let _=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Y=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),_=Y!=this._spherical.radius}if(M8.setFromSpherical(this._spherical),M8.applyQuaternion(this._quatInverse),J.copy(this.target).add(M8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Y=null;if(this.object.isPerspectiveCamera){let V=M8.length();Y=this._clampDistance(V*this._scale);let Q=V-Y;this.object.position.addScaledVector(this._dollyDirection,Q),this.object.updateMatrixWorld(),_=!!Q}else if(this.object.isOrthographicCamera){let V=new t8(this._mouse.x,this._mouse.y,0);V.unproject(this.object);let Q=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),_=Q!==this.object.zoom;let W=new t8(this._mouse.x,this._mouse.y,0);W.unproject(this.object),this.object.position.sub(W).add(V),this.object.updateMatrixWorld(),Y=M8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Y!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Y).add(this.object.position);else if(n3.origin.copy(this.object.position),n3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(n3.direction))<x7)this.object.lookAt(this.target);else Q6.setFromNormalAndCoplanarPoint(this.object.up,this.target),n3.intersectPlane(Q6,this.target)}else if(this.object.isOrthographicCamera){let Y=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Y!==this.object.zoom)this.object.updateProjectionMatrix(),_=!0}if(this._scale=1,this._performCursorZoom=!1,_||this._lastPosition.distanceToSquared(this.object.position)>C0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>C0||this._lastTargetPosition.distanceToSquared(this.target)>C0)return this.dispatchEvent(Y6),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return R8/60*this.autoRotateSpeed*$;else return R8/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){M8.setFromMatrixColumn(J,0),M8.multiplyScalar(-$),this._panOffset.add(M8)}_panUp($,J){if(this.screenSpacePanning===!0)M8.setFromMatrixColumn(J,1);else M8.setFromMatrixColumn(J,0),M8.crossVectors(this.object.up,M8);M8.multiplyScalar($),this._panOffset.add(M8)}_pan($,J){let X=this.domElement;if(this.object.isPerspectiveCamera){let N=this.object.position;M8.copy(N).sub(this.target);let _=M8.length();_*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*_/X.clientHeight,this.object.matrix),this._panUp(2*J*_/X.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/X.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/X.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let X=this.domElement.getBoundingClientRect(),N=$-X.left,_=J-X.top,Y=X.width,V=X.height;this._mouse.x=N/Y*2-1,this._mouse.y=-(_/V)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(R8*this._rotateDelta.x/J.clientHeight),this._rotateUp(R8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(R8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-R8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(R8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-R8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),N=0.5*($.pageY+J.y);this._rotateStart.set(X,N)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),N=0.5*($.pageY+J.y);this._panStart.set(X,N)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,N=$.pageY-J.y,_=Math.sqrt(X*X+N*N);this._dollyStart.set(0,_)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),N=0.5*($.pageX+X.x),_=0.5*($.pageY+X.y);this._rotateEnd.set(N,_)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(R8*this._rotateDelta.x/J.clientHeight),this._rotateUp(R8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),N=0.5*($.pageY+J.y);this._panEnd.set(X,N)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,N=$.pageY-J.y,_=Math.sqrt(X*X+N*N);this._dollyEnd.set(0,_),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Y=($.pageX+J.x)*0.5,V=($.pageY+J.y)*0.5;this._updateZoomParameters(Y,V)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new c8,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,X={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:X.deltaY*=16;break;case 2:X.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)X.deltaY*=10;return X}}function g7($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function f7($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function b7($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(V6),this.state=s2.NONE;break;case 1:let J=this._pointers[0],X=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:X.x,pageY:X.y});break}}function y7($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case T3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=s2.DOLLY;break;case T3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=s2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=s2.ROTATE}break;case T3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=s2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=s2.PAN}break;default:this.state=s2.NONE}if(this.state!==s2.NONE)this.dispatchEvent(q0)}function u7($){switch(this.state){case s2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case s2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case s2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function h7($){if(this.enabled===!1||this.enableZoom===!1||this.state!==s2.NONE)return;$.preventDefault(),this.dispatchEvent(q0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(V6)}function p7($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function m7($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case q3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=s2.TOUCH_ROTATE;break;case q3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=s2.TOUCH_PAN;break;default:this.state=s2.NONE}break;case 2:switch(this.touches.TWO){case q3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=s2.TOUCH_DOLLY_PAN;break;case q3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=s2.TOUCH_DOLLY_ROTATE;break;default:this.state=s2.NONE}break;default:this.state=s2.NONE}if(this.state!==s2.NONE)this.dispatchEvent(q0)}function c7($){switch(this._trackPointer($),this.state){case s2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case s2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case s2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case s2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=s2.NONE}}function d7($){if(this.enabled===!1)return;$.preventDefault()}function l7($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function o7($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as z1 from"three";import*as O8 from"three";function B6($,J,X,N,_){let Y=!1,V=null,Q=0,W=new O8.Box3;for(let D of J.models)if(D.signs)W.expandByPoint(new O8.Vector3(...D.bounds.slice(0,3))),W.expandByPoint(new O8.Vector3(...D.bounds.slice(3)));return function(O){let K=J.signTexture;if(!K||V||Y||Date.now()<Q||!O.intersectsBox(W))return;Y=!0,W8(X+K.file+"?v="+J.geometryRevision,{priority:"low"}).then((I)=>{I.anisotropy=8;let B=[],M=[],q=[];for(let G of J.models){let F=G.signs;if(!F)continue;for(let k=0;k<F.length;k+=5){for(let R=0;R<3;R++)B.push(G.origin[R]+F[k+R]/64);M.push(F[k+3]/(16*K.size[0]),F[k+4]/(16*K.size[1]))}}for(let G=0;G<B.length/9;G++){let F=(B1)=>B.slice(G*9+B1*3,G*9+B1*3+3),k=(B1)=>M.slice(G*6+B1*2,G*6+B1*2+2),[R,A,S]=[F(0),F(1),F(2)],[c,b,s]=[k(0),k(1),k(2)],M1=[0,1,2].map((B1)=>A[B1]-R[B1]),n=[0,1,2].map((B1)=>S[B1]-R[B1]),h=[b[0]-c[0],b[1]-c[1]],v=[s[0]-c[0],s[1]-c[1]],C=h[0]*v[1]-h[1]*v[0]||0.000000000001,$1=[0,1,2].map((B1)=>(M1[B1]*v[1]-n[B1]*h[1])/C),K1=[0,1,2].map((B1)=>(n[B1]*h[0]-M1[B1]*v[0])/C),U1=[-($1[1]*K1[2]-$1[2]*K1[1]),-($1[2]*K1[0]-$1[0]*K1[2]),-($1[0]*K1[1]-$1[1]*K1[0])],I1=Math.hypot(...U1)||1;for(let B1=0;B1<3;B1++)q.push(U1[0]/I1,U1[1]/I1,U1[2]/I1)}let L=new O8.BufferGeometry;L.setAttribute("position",new O8.Float32BufferAttribute(B,3)),L.setAttribute("uv",new O8.Float32BufferAttribute(M,2)),L.setAttribute("facing",new O8.Float32BufferAttribute(q,3));let z=new O8.ShaderMaterial({uniforms:{...N,lettering:{value:I}},side:O8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          attribute vec3 facing;
          varying vec2 coord; varying vec3 world; varying vec3 side;
          void main(){coord=uv;world=position;side=facing;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${Y8}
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
        `});V=new O8.Mesh(L,z),r8(V,()=>{$.add(V),_()})},()=>{Y=!1,Q=Date.now()+5000})}}function H6($,J,X,N,_){let Y=null,V=null,Q=null,W,D=[],O=new Map;function K(M){for(let q of M)N(q)}function I(){clearTimeout(W),Q?.terminate(),Q=null,K(D),D=[]}function B(M){if(M!==null&&Date.now()<(O.get(M)||0))M=null;if(M===V)return;if(I(),V=M,Y)K(Y.meshes),Y=null;if(M===null)return;W=setTimeout(()=>{let q=$[M],L=q.parts,z=0;Q=new Worker("orbit-worker.js");let G=()=>{O.set(M,Date.now()+30000),I(),V=null,_()};function F(){let[k,R]=L[z];Q.postMessage({key:M,url:"art/3d/parts/"+q.file+"-"+k+".bin.gz"+J,roofs:!0,groups:[[{index:M,origin:q.origin,offset:0,count:R,retint:q.retint}]]})}Q.onerror=G,Q.onmessage=({data:k})=>{if(k.error){G();return}if(k.batch){let R=X(k.batch);R.visible=!1,D.push(R)}if(k.done&&++z===L.length){Y={index:M,meshes:D},D=[],Q.terminate(),Q=null;for(let R of Y.meshes)R.visible=!0;_()}else if(k.done)F()},F()},180)}return{update:B,showing:(M)=>Y?.index===M,requested:()=>V,meshes:()=>Y?.meshes||[]}}import*as y8 from"three";var N6={},R0=6,W6=14;function i3(){return 0}function S0($){let J=(X)=>{let N=i3(X)>0;if(N==="FACADES"in $.defines)return;if(N)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(Q8.tier),U8(J)}function n7($,J){let X=N6[J.includes("tsinghua")?"thu":"pku"]||{},N=new Float32Array($.length*R0*4);for(let[Y,V]of $.entries()){let Q=X[V.id];if(!Q)continue;let W=Y*R0*4,D=Q.ent||[],O=D[0]||[0,0,-1,0],K=D[1]||[0,0,-1,0];N.set([V.bounds[1],Q.fh,Q.g,Q.st],W),N.set([Q.wall[0]/255,Q.wall[1]/255,Q.wall[2]/255,Q.sty+16*(Q.flat||0)],W+4),N.set([Q.w[0],Q.w[1],Q.w[2],Q.w[3]],W+8),N.set([Q.frame[0]/255,Q.frame[1]/255,Q.frame[2]/255,Q.px],W+12),N.set([Q.pz,O[0],O[1],O[2]*8+O[3]],W+16);let I=Q.base?(Q.base[0]>>3<<10|Q.base[1]>>3<<5|Q.base[2]>>3)*4+(Q.bs||1):0;N.set([K[0],K[1],K[2]*8+K[3],I],W+20)}let _=new y8.DataTexture(N,R0,$.length,y8.RGBAFormat,y8.FloatType);return _.needsUpdate=!0,_}function M6($,J){let X={facadeTex:{value:n7($,J)},facadeLevel:{value:i3(Q8.tier)}};return U8((N)=>{X.facadeLevel.value=i3(N)}),X}var U6=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,G6=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${W6}.)return f;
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
}`;function D6($,J,X){let _=(N6[X.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!_||!_.ent||i3(Q8.tier)===0)return null;let Y=[],V=[],Q=[0.8,0.79,0.76],W=[0.7,0.69,0.66];function D(K,I,B,M,q,L,z){let G=[[K,I,B],[M,I,B],[M,q,B],[K,q,B],[K,I,L],[M,I,L],[M,q,L],[K,q,L]],F=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[k,R,A,S]of F)for(let c of[k,R,A,k,A,S])Y.push(...G[c]),V.push(z[0]*255,z[1]*255,z[2]*255,W6)}for(let[K,I,B,M]of _.ent){let S=function(c,b,s,M1,n,h,v){let C=[K+z*c+q*s,K+z*b+q*s,K+z*b+q*M1,K+z*c+q*M1],$1=[I+G*c+L*s,I+G*b+L*s,I+G*b+L*M1,I+G*c+L*M1];D(Math.min(...C),n,Math.min(...$1),Math.max(...C),h,Math.max(...$1),v)},q=B===0?1:B===1?-1:0,L=B===3?1:B===4?-1:0,z=L,G=-q,F=$.bounds[1],k=M/2+0.7,R=M>3?2.2:1.6,A=Math.min(_.g-0.25,3.05);if(S(-k,k,-0.4,R,F+A-0.22,F+A,Q),M>3)S(-k+0.15,-k+0.4,R-0.35,R-0.1,F,F+A-0.22,W),S(k-0.4,k-0.15,R-0.35,R-0.1,F,F+A-0.22,W);for(let c=0;c<3;c++)S(-k+0.2-c*0.12,k-0.2+c*0.12,-0.3,0.5+(c+1)*0.32,F-0.02,F+0.38-c*0.12,W)}let O=new y8.BufferGeometry;return O.setAttribute("position",new y8.BufferAttribute(new Float32Array(Y),3)),O.setAttribute("tint",new y8.BufferAttribute(new Uint8Array(V),4,!0)),O.setAttribute("owner",new y8.BufferAttribute(new Uint16Array(Y.length/3).fill(J),1)),O.computeBoundingSphere(),O.computeBoundingBox(),O}import*as u8 from"three";function I6($,J){let X=1/0,N=1/0,_=1/0,Y=-1/0,V=-1/0,Q=-1/0;for(let W=0;W<J.length;W+=3){let D=J[W],O=J[W+1],K=J[W+2];if(D<X)X=D;if(D>Y)Y=D;if(O<N)N=O;if(O>V)V=O;if(K<_)_=K;if(K>Q)Q=K}if(!(X<=Y)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new u8.Box3(new u8.Vector3(X,N,_),new u8.Vector3(Y,V,Q)),$.boundingSphere=new u8.Sphere(new u8.Vector3((X+Y)/2,(N+V)/2,(_+Q)/2),Math.hypot(Y-X,V-N,Q-_)/2)}function _6($){let J=1/0,X=1/0,N=1/0,_=-1/0,Y=-1/0,V=-1/0;for(let Q=0;Q<$.length;Q+=3){let W=$[Q],D=$[Q+1],O=$[Q+2];if(W<J)J=W;if(W>_)_=W;if(D<X)X=D;if(D>Y)Y=D;if(O<N)N=O;if(O>V)V=O}return J<=_?new u8.Box3(new u8.Vector3(J,X,N),new u8.Vector3(_,Y,V)):new u8.Box3}import*as X2 from"three";var i7=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],s7=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],r7=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],a7=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class j0 extends Error{}var f3=null;function t7(){if(f3)return f3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};f3=class{constructor(X){this.real=X,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=f3.prototype;for(let X of r7)if(X in $)J[X]=function(...N){this.ops.push(1,X,N)};for(let X of i7)if(X in $)J[X]=function(...N){if(this.ops.push(1,X,N),this.mirror[X](...N),X==="save")this.stack.push({...this.state});else if(X==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let X of s7)if(X in $)J[X]=function(...N){return this.real[X](...N)};for(let X of a7)if(X in $)Object.defineProperty(J,X,{get(){return X in this.state?this.state[X]:this.real[X]},set(N){this.state[X]=N,this.ops.push(0,X,N)}});for(let X of Object.getOwnPropertyNames($))if(!(X in J)&&typeof Object.getOwnPropertyDescriptor($,X).value==="function")J[X]=()=>{throw new j0(X)};return f3}var s3=null;function O6($,J,X){let N=t7();if(!s3){let Y=document.createElement("canvas");Y.width=Y.height=1,s3=Y.getContext("2d")}s3.setTransform($.getTransform());let _=new N($);_.mirror=s3;try{J(_,...X)}catch(Y){if(Y instanceof j0)return null;throw Y}return _.ops}function F6($,J,X,N){let _=X;while(_<J.length){let Y=Math.min(J.length,_+1536);for(;_<Y;_+=3)if(J[_]===0)$[J[_+1]]=J[_+2];else $[J[_+1]](...J[_+2]);if(performance.now()>=N)break}return _}function E6($,J,X){$.updateMatrixWorld(!0);let N=new Map;$.traverse((Y)=>{if(Y.isMesh&&Y.geometry?.attributes.position)N.set(Y.geometry,(N.get(Y.geometry)||0)+1)});let _=0;return $.traverse((Y)=>{if(!Y.isMesh||Y.isInstancedMesh||!Y.geometry?.attributes.position)return;let V=Y.matrixWorld.elements,Q=Y.geometry.attributes.position;if(Math.abs(V[1])>0.000001||Math.abs(V[9])>0.000001||Math.abs(V[4])>0.000001||Math.abs(V[6])>0.000001||!(V[5]>0))return;let W=Q,D=!1;for(let O=0;O<Q.count;O++){let K=Q.getX(O),I=Q.getY(O),B=Q.getZ(O),M=V[1]*K+V[5]*I+V[9]*B+V[13];if(M>X+0.12)continue;let q=V[0]*K+V[4]*I+V[8]*B+V[12],L=V[2]*K+V[6]*I+V[10]*B+V[14],z=J(q,L);if(!(M-z>0.1))continue;if(!D){if(N.get(Y.geometry)>1)Y.geometry=Y.geometry.clone(),N.set(Y.geometry,1);W=Y.geometry.attributes.position,D=!0}W.setY(O,I+(z-0.05-M)/V[5]),_++}if(D)W.needsUpdate=!0,Y.geometry.computeBoundingBox(),Y.geometry.computeBoundingSphere()}),_}var Z3=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-4md5p69r.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-yvetaens.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-n3nmqw6z.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-tn3k17jd.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-58qvfh1b.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-899ny681.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-ta1tkps2.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-wmbs6ta9.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-e7bdcc5w.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-pxqg4yg2.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-3m49wq6f.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-shq02vnt.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-brrpcmp5.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-6zdewra6.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-9mjk9g41.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-jkj9aw1k.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-zgs7zpba.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-5jfbga5v.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-5jfbga5v.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-5jfbga5v.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-5jfbga5v.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-5jfbga5v.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-5jfbga5v.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-ehj0gjmf.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-10mmm10j.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-b4zz0zqk.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-cc4ar86z.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-03y67f44.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-nyyk44rs.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-nyyk44rs.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-nyyk44rs.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-nyyk44rs.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-awkmksp2.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-awkmksp2.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-d66ypqnb.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-b6hewgzn.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-fhw487qy.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-rjwh0mv0.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-8qzxvdd5.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-yj5j38nz.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-mnnvp28n.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-8swb6qpt.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-dhknp8w9.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-jhx0bxcr.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-42f7y8za.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-3da0r9g5.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-s6354hdb.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-mfvttj5t.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-jgfw1sgd.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-jgfw1sgd.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-jgfw1sgd.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-zqqewmxv.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-k803tcjn.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-k803tcjn.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-k803tcjn.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-k803tcjn.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-k803tcjn.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-k803tcjn.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-k803tcjn.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-k803tcjn.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-k803tcjn.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-k803tcjn.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-gc6bcvh0.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-gc6bcvh0.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-gc6bcvh0.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-gc6bcvh0.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-gc6bcvh0.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-gc6bcvh0.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-tmg05197.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-tmg05197.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-tmg05197.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-tmg05197.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-0cpsa89p.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-t6j4z6r8.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-vvxv7c3b.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-13dc5vw4.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-qthb2tth.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-00sfc1mb.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-m7t39nq3.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-v91zzg13.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-1jnzp3n7.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-nmm1ptvp.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-48jnp1jh.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-f8cemjnk.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-bq5zzew2.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-yhee8j40.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-j3tpbw3m.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-avy1wtm0.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-0ssha69y.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-s1wkv1dt.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-111zv3eq.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-znjacf6g.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-jya46zt0.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-4ca24r6g.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-esjmh9h4.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-3pd7t84c.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-x221225y.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-5rkam3rr.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-eepvvznk.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-5ak6fbgv.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-5ak6fbgv.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-5ak6fbgv.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-dp451gmx.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-0py3d3qq.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-68syjw68.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-4s4yx262.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-f3vxs13g.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-j5e9dvk7.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-ptweedbd.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-ptweedbd.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-m1s283yp.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-2gasf9kj.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-hhj9ac5n.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-fsd2xyz5.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-g62btzxx.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-91jarqvp.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-eh54bd7v.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-te4a1c7g.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-9jev7hgm.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-pc2270vg.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-fak2kq4w.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-08ga30dd.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-5ebpdcj8.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-51mpjyzm.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-t631pmq2.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-b6jmestj.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-6zjxpans.js")}],z0=[8000,20000,40000],A6=[[453.4,134.8,7]];function w0($){let J=Z3.find((X)=>X.view&&(X.replaces.includes($)||X.place===$||X.clip?.model===$));return J?{tilt:25,...J.view}:null}function L6($={}){let J={...x1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new X2.Vector3(...C6($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new X2.Vector2(0,1)},flood:{value:new X2.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new X2.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},X={};if($.fine)X.FINE=1;if($.flat)X.FLAT=1;if($.batch)X.BATCH=1;if($.vine)X.VINE=1;if($.lawn)X.LAWN=1;if($.roofTiles)X.ROOF_TILES=1;return new X2.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??X2.FrontSide,defines:X,vertexShader:`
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
      ${Y8}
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
      }`})}var k0=new WeakMap;function P6($){if(k0.has($))return k0.get($);let J=$.image,X=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),N=()=>[1,1,1,1];try{let _=document.createElement("canvas");_.width=_.height=X;let Y=_.getContext("2d",{willReadFrequently:!0});Y.drawImage(J,0,0,X,X);let V=Y.getImageData(0,0,X,X).data,Q=new Float64Array((X+1)*(X+1)*4);for(let O=0;O<X;O++)for(let K=0;K<X;K++)for(let I=0;I<4;I++){let B=((O+1)*(X+1)+K+1)*4+I;Q[B]=V[(O*X+K)*4+I]/255+Q[B-4]+Q[B-(X+1)*4]-Q[B-(X+1)*4-4]}let W=(O,K,I,B,M)=>{let q=(I-O)*(B-K);for(let L=0;L<4;L++)M[L]+=Q[(B*(X+1)+I)*4+L]-Q[(K*(X+1)+I)*4+L]-Q[(B*(X+1)+O)*4+L]+Q[(K*(X+1)+O)*4+L];return q},D=(O,K)=>{if(K-O>=1)return[[0,X]];let I=O-Math.floor(O),B=I+(K-O),M=Math.floor(I*X),q=Math.max(M+1,Math.ceil(B*X));return q<=X?[[M,q]]:[[M,X],[0,q-X]]};N=(O,K,I,B)=>{let M=[0,0,0,0],q=0;if($.flipY){let L=1-B;B=1-K,K=L}for(let[L,z]of D(O,I))for(let[G,F]of D(K,B))q+=W(L,G,z,F,M);return M.map((L)=>L/Math.max(1,q))}}catch{}return k0.set($,N),N}function e7($,J){let X=[],N=[],_=[],Y=[];$.updateMatrixWorld(!0);let V=new X2.Vector3;return $.traverse((Q)=>{if(!Q.isMesh)return;let W=Q.geometry.index?Q.geometry.toNonIndexed():Q.geometry,D=Q.material.uniforms||{},O=W.attributes.position,K=W.attributes.color,I=W.attributes.uv,B=D.hasMap?.value>0.5?D.map.value:null,M=B?P6(B):null,q=D.tintColor?.value||{x:1,y:1,z:1},L=D.glow?.value||0,z=D.flood?.value;for(let G=0;G+2<O.count;G+=3){let F=[1,1,1,1];if(M&&I){let k=[I.getX(G),I.getX(G+1),I.getX(G+2)],R=[I.getY(G),I.getY(G+1),I.getY(G+2)];F=M(Math.min(...k),Math.min(...R),Math.max(...k)+0.0001,Math.max(...R)+0.0001)}for(let k=G;k<G+3;k++){V.fromBufferAttribute(O,k).applyMatrix4(Q.matrixWorld),X.push(V.x,V.y,V.z);let R=K?K.getX(k):1,A=K?K.getY(k):1,S=K?K.getZ(k):1;N.push(R*q.x*F[0],A*q.y*F[1],S*q.z*F[2]);let c=z?.x>0?z.x*Math.exp(-Math.max(0,V.y-z.y)/z.z)*(0.3*R*q.x*F[0]+0.59*A*q.y*F[1]+0.11*S*q.z*F[2])*1.1:0;_.push(L*(1-F[3])+c),Y.push(J)}}}),{pos:X,col:N,glow:_,slots:Y}}function C6($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function $4($,J){let X=[],N=0;for(let K of $){let I=K.geometry;if(I.index)I=I.toNonIndexed();if(K.matrix)I=I.clone().applyMatrix4(K.matrix);if(!I.attributes.normal)I.computeVertexNormals();let B=I.attributes.position.array,M=I.attributes.normal.array,q=I.attributes.uv?.array,L=B.length/3;if(K.uv){let[z,G,F,k]=K.uv,R=new Float32Array(L*2);for(let A=0;A<L;A++){let S=q?Math.min(1,Math.max(0,q[2*A])):0.5,c=q?Math.min(1,Math.max(0,q[2*A+1])):0.5;R[2*A]=z+S*F,R[2*A+1]=G+(1-c)*k}q=R}X.push({part:K,p:B,n:M,uv:q,count:L}),N+=L}let _=new Float32Array(N*3),Y=new Float32Array(N*3),V=new Float32Array(N*3),Q=new Float32Array(N*2),W=0;for(let{part:K,p:I,n:B,uv:M,count:q}of X){if(_.set(I,W*3),Y.set(B.length===I.length?B:B.subarray(0,I.length),W*3),K.colors)V.set(K.colors.length>q*3?K.colors.slice(0,q*3):K.colors,W*3);else{let[L,z,G]=C6(K.color??16777215);for(let F=W*3,k=(W+q)*3;F<k;F+=3)V[F]=L,V[F+1]=z,V[F+2]=G}if(M)Q.set(M.length>q*2?M.subarray(0,q*2):M,W*2);W+=q}let D=new X2.BufferGeometry;D.setAttribute("position",new X2.BufferAttribute(_,3)),D.setAttribute("normal",new X2.BufferAttribute(Y,3)),D.setAttribute("color",new X2.BufferAttribute(V,3)),D.setAttribute("uv",new X2.BufferAttribute(Q,2)),D.computeBoundingSphere(),D.computeBoundingBox();let O=new X2.Mesh(D,J);return O.layers.enable(2),O}function J4($){let J=0;return $.traverse((X)=>{if(X.isMesh){let N=X.geometry;J+=(N.index?N.index.count:N.attributes.position.count)/3}}),J}function d8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let X=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let N of X){for(let _ of Object.keys(N.uniforms||{}))if(_==="map"&&N.uniforms.map.value)N.uniforms.map.value.dispose();N.dispose()}})}function q6($,J,X,N,_=()=>{}){let Y=0,V=120,Q=()=>{if(!Y)Y=setTimeout(()=>{Y=0,_()},V)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let W=new X2.Group;W.name="landmarks",$.add(W);let D=new X2.Frustum,O=new X2.Matrix4,K=[];for(let H of Z3){if(!H.load)continue;let P=J.find((F1)=>F1.campus===H.campus);if(!P)continue;let r=H.replaces.map((F1)=>P.models.find((E1)=>E1.id===F1)).filter(Boolean);if(H.replaces.length&&!r.length)continue;let J1=H.clip&&P.models.find((F1)=>F1.id===H.clip.model);if(H.clip&&!J1)continue;if(J1&&!r.length)r.push(J1);let i=new X2.Box3;if(r.length&&!H.at)for(let F1 of r)i.expandByPoint(new X2.Vector3(...F1.bounds.slice(0,3))),i.expandByPoint(new X2.Vector3(...F1.bounds.slice(3)));else{let[F1,E1]=H.at,m1=X(F1,E1),o1=H.radius;i.set(new X2.Vector3(F1-o1,m1-1,E1-o1),new X2.Vector3(F1+o1,m1+o1*1.5,E1+o1))}let o=r[0],W1=o?{origin:o.origin,bounds:o.bounds,ground:o.bounds[1],center:{x:(o.bounds[0]+o.bounds[3])/2,z:(o.bounds[2]+o.bounds[5])/2},size:{x:o.bounds[3]-o.bounds[0],y:o.bounds[4]-o.bounds[1],z:o.bounds[5]-o.bounds[2]}}:{origin:[H.at[0],X(...H.at),H.at[1]],bounds:i.min.toArray().concat(i.max.toArray()),ground:X(...H.at),center:{x:H.at[0],z:H.at[1]},size:{x:H.radius*2,y:H.radius*1.5,z:H.radius*2}};K.push({spec:H,region:P,anchor:W1,box:i,size:i.getSize(new X2.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:K.length,baked:null})}let I=Math.max(1,K.length),B=new Uint8Array(I).fill(255),M=new X2.DataTexture(B,I,1,X2.RedFormat,X2.UnsignedByteType);M.needsUpdate=!0;let q=L6({batch:!0,flat:!0,side:X2.DoubleSide,snow:0.8,wet:0.4,hidden:M,hiddenCount:I}),L=new Map,z=!1;function G(H,P){return F(H,P?1:0)}function F(H,P){return R(H,P>=1?255:Math.round(Math.max(0,P)*127))}function k(H,P){return R(H,P<=0?255:P>=1?0:128+Math.round(P*126))}function R(H,P){if(B[H.slot]===P)return!1;return B[H.slot]=P,M.needsUpdate=!0,!0}function A(){for(let H of K)if(H.target==="far"&&H.shown!=="far"&&(H.shown!==null||!H.hidden)&&s(H))C(H,"far")}let S=260,c=new Set,b=0,s=(H)=>{let P=L.get(H.spec.campus);return Boolean(H.baked&&P?.mesh&&!P.dirty&&P.mesh.parent)};function M1(H){let P=c.delete(H);H.fade=null;let r=H.built.get("prev");if(r&&H.shown!=="prev")H.built.delete("prev"),W.remove(r),d8(r),P=!0;for(let[J1,i]of H.built){let o=J1===H.shown,W1=i.userData.fade?.value;if(i.visible!==o||W1&&(W1.x!==0||W1.y!==1))P=!0;i.visible=o,W1?.set(0,1)}return G(H,H.shown!=="far")||P}function n(H){b=0;for(let P of c){let r=P.fade,J1=Math.min(1,O3(r,H,r.duration)/r.duration);if(J1>=1){h(P);continue}if(r.voxels){let o=r.voxels!=="near";for(let[W1,F1]of P.built)if(F1.visible=W1===r.to,W1===r.to)F1.userData.fade?.value.set(...o?[0,J1]:[1-J1,1]);if(r.to!=="far")G(P,!0);else if(o)k(P,J1);else F(P,1-J1);continue}let i=r.to==="far"?1-J1:J1;for(let[o,W1]of P.built){let F1=o===r.to?!0:o===r.from?!1:null;if(W1.visible=F1!==null,F1!==null)W1.userData.fade?.value.set(...F1===(r.to!=="far")?[0,i]:[i,1])}if(r.to==="far"||r.from==="far")F(P,i);else G(P,!0)}if(N(),c.size)b=requestAnimationFrame(n)}function h(H){let P=H.fade;if(M1(H),H.clipAfter)H.clipAfter=!1,Y2(H);if(P.voxels||P.from!=="far"&&P.from!==null)Q()}function v(H,P){if(H.fade=P,H3()){h(H),N();return}if(c.add(H),!b)b=requestAnimationFrame(n)}function C(H,P){if(H.fade?.to===P)return;if(H.ahead===P)H.ahead=void 0,e1.delete(H);let r=H.fade?H.fade.to:H.shown;if(r===null&&H.hidden&&B[H.slot]===0&&s(H))r="far";let J1=H.fade?M1(H):!1,i=P==="far"?s(H):H.built.has(P),o=r!==null&&(r==="far"?s(H):H.built.has(r));if(P==="far"&&!i&&o){if(J1)N();return}if(P==="far"&&!i&&r===null&&!H.hidden){if(J1)N();return}if(r===null&&i&&$1(H,P))return;if(H.shown=P,r===P||!i||!o){if(M1(H)||J1)N();return}if(v(H,{from:r,to:P,start:performance.now(),duration:S}),P!=="far")Q()}function $1(H,P){if(H.hidden&&(H.spec.replaces.length||H.spec.clip))return!1;let r=H.region.architecture,J1=new Set(H.spec.replaces.map((W1)=>r.level(W1))),i=!H.spec.replaces.length||H.spec.clip?"none":J1.size===1?[...J1][0]:null;if(!i){if(H.voxelTries=(H.voxelTries||0)+1,H.voxelTries>4)return!1;for(let W1 of H.spec.replaces)if(r.level(W1)==="near")r.yieldTo(W1);return clearTimeout(H.voxelTimer),H.voxelTimer=setTimeout(()=>{if(H.shown===null&&H.target===P&&!H.fade)C(H,P)},S+80),!0}H.voxelTries=0;let o=S;if(H.spec.clip)H.clipAfter=!0;else{for(let W1 of H.spec.replaces)r.replace(W1,!0,o);H.hidden=!0}return H.shown=P,Q(),v(H,{from:null,to:P,start:performance.now(),duration:o,voxels:i}),!0}function K1(){z=!1;for(let[H,P]of L){if(!P.dirty)continue;P.dirty=!1;let r=K.filter((H1)=>H1.spec.campus===H&&H1.baked),J1=r.reduce((H1,Z2)=>H1+Z2.baked.slots.length,0),i=new Float32Array(J1*3),o=new Float32Array(J1*3),W1=new Float32Array(J1),F1=new Float32Array(J1),E1=0;for(let H1 of r)i.set(H1.baked.pos,E1*3),o.set(H1.baked.col,E1*3),W1.set(H1.baked.glow,E1),F1.set(H1.baked.slots,E1),E1+=H1.baked.slots.length;let m1=new X2.BufferGeometry;m1.setAttribute("position",new X2.BufferAttribute(i,3)),m1.setAttribute("color",new X2.BufferAttribute(o,3)),m1.setAttribute("glowAmount",new X2.BufferAttribute(W1,1)),m1.setAttribute("slot",new X2.BufferAttribute(F1,1)),m1.setAttribute("normal",new X2.BufferAttribute(new Float32Array(J1*3),3)),m1.setAttribute("uv",new X2.BufferAttribute(new Float32Array(J1*2),2));let o1=new X2.Box3;for(let H1 of r)o1.union(H1.baked.box);if(m1.boundingBox=o1,m1.boundingSphere=o1.isEmpty()?new X2.Sphere:o1.getBoundingSphere(new X2.Sphere),P.mesh)P.mesh.geometry.dispose(),P.mesh.geometry=m1;else{P.mesh=new X2.Mesh(m1,q),P.mesh.renderOrder=a8,P.mesh.layers.enable(2),P.mesh.userData.batch=H,P.mesh.frustumCulled=!0;let H1=P.mesh;r8(H1,()=>{W.add(H1),A(),Q(),N()})}}A(),Q(),N()}function U1(H,P){let r=e7(P,H.slot);return r.box=_6(r.pos),r.textureSize=y2().textureSize,d8(P),r}function I1(H,P){H.baked=P?U1(H,P):H.prebaked,H.prebaked=null;let r=L.get(H.spec.campus)||{mesh:null,dirty:!1};if(L.set(H.spec.campus,r),r.dirty=!0,!z)z=!0,setTimeout(K1,120)}function B1(H,P,r=!1){let i=y2().textureSize,o=[];return o.fade={value:new X2.Vector2(0,1)},{THREE:X2,detail:P,budget:z0[P],anchor:H.anchor,ground:X,textureSize:i,paints:o,material:(W1)=>L6({fade:o.fade,ground:H.anchor.ground,planSide:Math.min(H.anchor.size.x,H.anchor.size.z),...H.spec.floodlit?{flood:{strength:H.spec.floodlit,base:H.anchor.ground,reach:H.spec.floodReach}}:{},...W1}),merge:$4,dispose:d8,canvas(W1,F1,E1){let m1=Math.min(1,i/Math.max(W1,F1)),o1=document.createElement("canvas");o1.width=Math.max(1,Math.round(W1*m1)),o1.height=Math.max(1,Math.round(F1*m1));let H1=o1.getContext("2d",{willReadFrequently:!0});H1.scale(m1,m1);for(let F2 of[E1].flat())o.push({c:H1,draw:F2,args:[W1,F1]});let Z2=new X2.CanvasTexture(o1);return o.textures=[...o.textures||[],Z2],Z2.flipY=!1,Z2.anisotropy=4,Z2.wrapS=Z2.wrapT=X2.RepeatWrapping,Z2}}}let q1=null;function u(H,P,r=!1){let J1=r?"far":P,i=y2().textureSize,o=H.prebuilt.get(J1);if(o){if(H.prebuilt.delete(J1),o.textureSize===i)return o.object;d8(o.object)}if(q1)return null;try{let W1=B1(H,P,r),F1=H.module.build(W1);if(H.module.footing!==!1)E6(F1,X,H.anchor.ground);F1.userData.fade=W1.paints.fade;let E1=J4(F1);if(E1>z0[P])console.warn("Landmark",H.spec.id,"detail",P,"uses",E1,"triangles (budget",z0[P]+")");let m1=[...W1.paints];if(r)for(let o1 of W1.paints.textures||[])m1.push(()=>P6(o1));if(!m1.length)return F1;return q1={entry:H,key:J1,object:F1,steps:m1,textures:W1.paints.textures||[],textureSize:i,bake:r},null}catch(W1){return console.error("Landmark",H.spec.id,W1),H.failed=Date.now()+60000,null}}function Q1(H=8){let P=q1,r=performance.now(),J1=r+H;try{do{if(P.ops){if(P.at=F6(P.ops.c,P.ops.list,P.at,J1),P.at<P.ops.list.length)break;P.ops=null;continue}if(performance.now()>Math.max(r+3,J1-5))break;let i=P.steps.shift();if(typeof i==="function"){i();continue}let o=O6(i.c,i.draw,i.args);if(o)P.ops={c:i.c,list:o},P.at=0;else i.draw(i.c,...i.args)}while((P.steps.length||P.ops)&&performance.now()<J1)}catch(i){return console.error("Landmark",P.entry.spec.id,i),P.entry.failed=Date.now()+60000,q1=null,d8(P.object),!0}if(P.steps.length||P.ops)return!1;for(let i of P.textures)i.needsUpdate=!0;return q1=null,P.entry.prebuilt.set(P.key,{object:P.object,textureSize:P.textureSize}),!0}let _1=(H)=>H.prebaked?.textureSize===y2().textureSize,k1=(H,P,r)=>{let J1=y2().textureSize;if(r)return H.baked?.textureSize===J1;return(H.pending.get(P)||H.built.get(P))?.userData.textureSize===J1};function h1(H,P,r){let J1=r?"far":P;if(H.target=J1,H.shown===J1&&k1(H,P,r))return;if(r){if(!k1(H,0,!0))if(_1(H))I1(H,null);else{let i=u(H,0,!0);if(!i)return;I1(H,i)}C(H,"far")}else if(!k1(H,P,!1)){let i=u(H,P);if(!i)return;if(H2(H,P,i),H.shown===null&&!H.baked)return;if(H.shown===null)C(H,"far")}else if(H.built.has(P))C(H,P);Y2(H)}function H2(H,P,r,J1=!1){r.userData.textureSize=y2().textureSize,r.name=H.spec.id,r.traverse((i)=>{if(i.isMesh){if(!i.userData.noShadow)i.layers.enable(2);if(i.userData.landmark=H,!i.material.transparent)i.renderOrder=a8}}),H.pending.set(P,r),r8(r,()=>{if(H.pending.get(P)!==r){d8(r);return}H.pending.delete(P);let i=H.built.get(P);if(i&&H.target!==P&&(H.shown===P||H.fade?.from===P||H.fade?.to===P)){d8(r);return}if(i){if(H.fade)M1(H);if(H.shown===P&&H.target===P){let o=H.built.get("prev");if(o)W.remove(o),d8(o);H.built.set("prev",i),H.shown="prev"}else W.remove(i),d8(i)}if(H.built.set(P,r),r.visible=!1,W.add(r),J1&&H.target!==P){H.ahead=P,e1.add(H);return}if(H.target===P){if(i&&H.shown===P)H.shown=null;C(H,P),Y2(H)}Q(),N()})}function Y2(H){if(H.hidden||H.shown===null||H.clipAfter)return;H.hidden=!0;for(let P of H.spec.replaces)H.region.architecture.replace(P,!0);if(H.spec.clip){let P=H.anchor.ground;H.clipBoxes??=H.spec.clip.boxes.map(([r,J1,i,o,W1,F1])=>[r,J1+P,i,o,W1+P,F1]),H.region.architecture.clip(H.spec.clip.model,H.clipBoxes,!0)}Q()}let p=new Map,g=0,m=!1,S1=0,G1=250,a1=new X2.Matrix4,N2=0,t1=()=>m&&performance.now()-S1<G1,Q2=globalThis.requestIdleCallback?(H)=>requestIdleCallback(H,{timeout:250}):(H)=>setTimeout(H,30);function $2(H){if(g=0,q1){let r=!t1()&&H?.timeRemaining?Math.min(40,Math.max(8,H.timeRemaining())):8;if(Q1(r)){if(M2)L2(...M2)}if(!g&&(q1||p.size||!W2))g=Q2($2);return}let P=null;for(let[r,J1]of p)if(!P||J1.priority>P[1].priority)P=[r,J1];if(!P){if(t1()){g=setTimeout($2,Math.max(40,G1-(performance.now()-S1)));return}if(b1())g=Q2($2);return}if(t1()&&!P[0].prebuilt.has(P[1].far?"far":P[1].detail)&&!k1(P[0],P[1].detail,P[1].far)&&!(P[1].far&&_1(P[0]))){g=setTimeout($2,Math.max(40,G1-(performance.now()-S1)));return}if(p.delete(P[0]),h1(P[0],P[1].detail,P[1].far),p.size||q1||!W2)g=Q2($2)}let e1=new Set,W2=!1,X1=!1,O1=new X2.Ray,a=new X2.Vector3;function b1(){if(W2||!M2||q1)return!1;let H=y2(),P=H.textureSize,r=H.landmarkAhead??0,J1=Math.min(H.landmarkDetail,1),i=M2[0];O1.origin.setFromMatrixPosition(i.matrixWorld),i.getWorldDirection(O1.direction);let o=K.filter((H1)=>!(Date.now()<H1.failed)&&!H1.loading).map((H1)=>[Math.sqrt(O1.distanceSqToPoint(H1.box.getCenter(a))),H1]),W1=o.sort((H1,Z2)=>H1[0]-Z2[0]).map((H1)=>H1[1]),F1=o.map(([H1,Z2])=>[H1/Math.max(Z2.size,1),Z2]).sort((H1,Z2)=>H1[0]-Z2[0]).slice(0,r).map((H1)=>H1[1]);if(e1.size>r){let H1=null,Z2=-1;for(let F2 of e1){let P1=F2.ahead;if(F1.includes(F2)||F2.target===P1||F2.shown===P1||F2.fade?.to===P1||F2.fade?.from===P1)continue;let v1=O1.distanceSqToPoint(F2.box.getCenter(a));if(v1>Z2)Z2=v1,H1=F2}if(H1){let F2=H1.built.get(H1.ahead);if(F2)W.remove(F2),d8(F2),H1.built.delete(H1.ahead);H1.ahead=void 0,e1.delete(H1)}}let E1=W1.find((H1)=>H1.baked?.textureSize!==P&&H1.prebaked?.textureSize!==P),m1=F1.find((H1)=>!H1.built.has(J1)&&!H1.pending.has(J1));X1=!X1;let o1=m1&&(X1||!E1)?m1:E1;if(o1){if(!o1.module)return o1.loading=!0,o1.spec.load().then((H1)=>{if(o1.module=H1.default,o1.loading=!1,!g)g=Q2($2)}).catch((H1)=>{o1.loading=!1,o1.failed=Date.now()+30000,console.warn("Landmark module",o1.spec.id,H1)}),!0;if(o1===E1){let H1=u(o1,0,!0);if(H1)o1.prebaked=U1(o1,H1)}else{let H1=u(o1,J1);if(H1)H2(o1,J1,H1,!0)}return!0}return W2=!0,!1}function B2(H,P,r,J1){if(k1(H,P,r)||r&&_1(H)){p.delete(H),h1(H,P,r);return}if(H.shown===null&&H.hidden&&!H.fade){let i=[...H.built.keys()].filter((W1)=>W1!=="prev").sort((W1,F1)=>Math.abs(W1-P)-Math.abs(F1-P)),o=r&&s(H)?"far":i.length?i[0]:s(H)?"far":null;if(o!==null)H.target=o,C(H,o)}if(p.set(H,{detail:P,far:r,priority:J1}),!g)g=Q2($2)}function J2(H){if(H.shown===null)return;H.target=null;let P=c.delete(H);H.fade=null;for(let r of H.built.values())P||=r.visible,r.visible=!1,r.userData.fade?.value.set(0,1);if(H.baked)P=G(H,!1)||P;if(H.shown=null,P)N()}let M2=null;function L2(H,P,r){if(M2=[H,P,r],!a1.equals(H.matrixWorld)||H.zoom!==N2)a1.copy(H.matrixWorld),N2=H.zoom,S1=performance.now(),W2=!1;O.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),D.setFromProjectionMatrix(O);let J1=y2();for(let i of K){if(!D.intersectsBox(i.box)){p.delete(i),J2(i);continue}let o=i.size*P.clientHeight/r,W1=i.target??i.shown,F1=W1!==null&&W1!=="far",E1=o<=(F1?138.5:140),m1=Math.min(J1.landmarkDetail,o>(W1===2?515:520)?2:o>(F1?138.5:140)?1:0);if(i.module){B2(i,m1,E1,o);continue}if(i.loading||Date.now()<i.failed)continue;i.loading=!0,i.spec.load().then((o1)=>{if(i.module=o1.default,i.loading=!1,M2)L2(...M2)}).catch((o1)=>{i.loading=!1,i.failed=Date.now()+30000,console.warn("Landmark module",i.spec.id,o1)})}if(!g&&!W2)g=Q2($2)}U8(()=>{let H=y2();W2=!1;for(let P of K){for(let[r,J1]of P.built)if(r>H.landmarkDetail){if(W.remove(J1),d8(J1),P.built.delete(r),P.shown===r)P.shown=null}for(let r of P.pending.keys())if(r>H.landmarkDetail)P.pending.delete(r)}if(M2)L2(...M2)});let U2=new WeakMap;return{update:L2,motion(H){if(m=H,!H&&!g&&(p.size||q1||!W2))g=Q2($2)},bakes(){let H=0,P=new Set,r=[];for(let J1 of e1){let i=H;J1.built.get(J1.ahead)?.traverse((o)=>{if(!o.isMesh)return;if(!P.has(o.geometry)){P.add(o.geometry);for(let F1 of Object.values(o.geometry.attributes))H+=F1.array.byteLength;H+=o.geometry.index?.array.byteLength||0}let W1=o.material.uniforms?.map?.value;if(W1?.image&&!P.has(W1))P.add(W1),H+=W1.image.width*W1.image.height*4}),r.push(J1.spec.id+":"+((H-i)/1e6).toFixed(1))}return{done:W2,ahead:e1.size,aheadMB:+(H/1e6).toFixed(1),list:r.join(" "),prebaked:K.filter((J1)=>J1.prebaked).length,baked:K.filter((J1)=>J1.baked).length,total:K.length,queued:p.size,painting:Boolean(q1)}},state(){let H=M2;if(!H)return[];return K.filter((P)=>D.intersectsBox(P.box)).map((P)=>({id:P.spec.id,shown:P.shown,pixels:Math.round(P.size*H[1].clientHeight/H[2]),queued:p.has(P),built:[...P.built.keys()],painting:q1?.entry===P,hidden:P.hidden,batch:B[P.slot],fade:P.fade&&[P.fade.from,P.fade.to,P.fade.voxels||""].join(">"),levels:P.spec.replaces.map((r)=>P.region.architecture.level?.(r)).join(","),target:P.target,prebaked:Boolean(P.prebaked)}))},top(H){let P=K.find((J1)=>J1.spec.place===H||J1.spec.replaces.includes(H)||J1.spec.clip?.model===H),r=P&&[...P.built.values()].find((J1)=>J1.visible);if(!r)return null;if(!U2.has(r))U2.set(r,new X2.Box3().setFromObject(r).max.y);return U2.get(r)},pick(H){let P=H.intersectObjects(W.children.filter((r)=>r.visible),!0);for(let r of P){let J1=r.object.userData.landmark;if(r.object.userData.batch){if(J1=K[r.object.geometry.attributes.slot.getX(r.face.a)],!J1||B[J1.slot])continue}if(!J1)continue;let i=J1.spec.place||J1.spec.replaces[0]||J1.spec.clip?.model;if(i)return{id:i,distance:r.distance}}},group:W}}import*as O2 from"three";var T6=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var v0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],R3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],R6=800,r3=a8+0.25,S6=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),S8={...x1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},a3=1.3,j6=Math.log(1.15),x0=`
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
    float cards=treeForce<0.?1.-smoothstep(c,c*${a3},span):treeForce;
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
}`,g0=`
${Y8}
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
}`;async function K4($){let J=await d2("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function X4($,J,X){let N=J.templates[X],Y=N.vertexCount,V=N.vertexOffset*16,Q=new DataView($),W=new Float32Array(Y*3),D=new Int8Array(Y*3),O=new Uint16Array(Y*2),K=new Uint8Array(Y),I=new Uint8Array(Y),B=new Uint8Array(Y);for(let q=0;q<Y;q++){let L=V+q*16;for(let z=0;z<3;z++)W[3*q+z]=Q.getInt16(L+2*z,!0)/64,D[3*q+z]=Q.getInt8(L+6+z);K[q]=Q.getUint8(L+9),O[2*q]=Q.getUint16(L+10,!0),O[2*q+1]=Q.getUint16(L+12,!0),I[q]=Q.getUint8(L+14),B[q]=Q.getUint8(L+15)}let M=new O2.BufferGeometry;return M.setAttribute("position",new O2.BufferAttribute(W,3)),M.setAttribute("normal",new O2.BufferAttribute(D,3,!0)),M.setAttribute("uv",new O2.BufferAttribute(O,2,!0)),M.setAttribute("kind",new O2.BufferAttribute(K,1)),M.setAttribute("drop",new O2.BufferAttribute(I,1)),M.setAttribute("ao",new O2.BufferAttribute(B,1)),M.setIndex(new O2.BufferAttribute(new Uint16Array($,J.vertexBytes+N.indexOffset*2,N.indexCount),1)),M}function Y4($){let J=$.attributes.kind.array,X=$.attributes.position.array,N=$.index.array,_=[],Y=[];for(let B=0;B<J.length;B++)if(J[B]===2)Y.push(B);for(let B=0;B<N.length;B+=3)if(J[N[B]]===4)_.push(N[B],N[B+1],N[B+2]);if(Y.length<8)return null;let V=0,Q=0,W=Y[0],D=Y[0];for(let B of Y){if(V+=X[B*3],Q+=X[B*3+2],X[B*3+1]>X[W*3+1])W=B;if(X[B*3+1]<X[D*3+1])D=B}V/=Y.length,Q/=Y.length;let O=[,,,,,,].fill(-1),K=[,,,,,,].fill(-1);for(let B of Y){if(B===W||B===D)continue;let M=X[B*3]-V,q=X[B*3+2]-Q,L=M*M+q*q,z=Math.floor((Math.atan2(q,M)/Math.PI+1)*3)%6;if(L>K[z])K[z]=L,O[z]=B}let I=O.filter((B)=>B>=0);if(I.length<3)return null;for(let B=0;B<I.length;B++){let M=I[B],q=I[(B+1)%I.length];_.push(W,M,q,D,q,M)}return _}function Q4($,J,X){let Y=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],V=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],Q=[150,170,230,230,170,150],W=[0.5,0.75,0.5,0.6666666666666666],D=[],O=[],K=[],I=[],B=[],M=[],q=[],L=[];for(let F of $){let k=0,R=Math.abs(Math.sin(F[0][0]*12.9898+F[0][1]*78.233)*43758.5453)%1;for(let A=0;A<F.length;A++){let[S,c]=F[A],[b,s]=F[Math.max(0,A-1)],[M1,n]=F[Math.min(F.length-1,A+1)],h=M1-b,v=n-s,C=Math.hypot(h,v)||1;if(h/=C,v/=C,A)k+=Math.hypot(S-b,c-s);let $1=v,K1=-h,U1=J(S,c),I1=W[0]+(W[1]-W[0])*Math.abs(k/4%2-1),B1=D.length/3;if(Y.forEach(([q1,u],Q1)=>{D.push(S+$1*q1,U1+u,c+K1*q1),O.push(Math.round($1*V[Q1][0]*127),Math.round(V[Q1][1]*127),Math.round(K1*V[Q1][0]*127)),K.push(Math.round(I1*65535),Math.round((W[2]+(W[3]-W[2])*Q1/5)*65535)),I.push(2),B.push(0),M.push(Q[Q1]),q.push(6,R,1)}),A)for(let q1=0;q1<5;q1++){let u=B1-6+q1,Q1=B1+q1;L.push(u,Q1,u+1,u+1,Q1,Q1+1)}}}let z=new O2.BufferGeometry;z.setAttribute("position",new O2.BufferAttribute(new Float32Array(D),3)),z.setAttribute("normal",new O2.BufferAttribute(new Int8Array(O),3,!0)),z.setAttribute("uv",new O2.BufferAttribute(new Uint16Array(K),2,!0)),z.setAttribute("kind",new O2.BufferAttribute(new Uint8Array(I),1)),z.setAttribute("drop",new O2.BufferAttribute(new Uint8Array(B),1)),z.setAttribute("ao",new O2.BufferAttribute(new Uint8Array(M),1)),z.setAttribute("treeInfo",new O2.BufferAttribute(new Float32Array(q),3)),z.setIndex(new O2.BufferAttribute(new Uint32Array(L),1)),z.computeBoundingSphere();let G=new O2.Mesh(z,X);return G.renderOrder=r3,G.layers.enable(3),G}function f0($,J,X,N,_,Y,V=new Set,Q=[]){let W=new O2.Group;$.add(W);let D=new Set(T6.map(([X1,O1])=>X1+","+O1)),O=(X1)=>A6.some(([O1,a,b1])=>(X1[1]-O1)**2+(X1[2]-a)**2<b1*b1),K=[],I=[];J.forEach((X1,O1)=>{if(!D.has(X1[1]+","+X1[2])&&!O(X1)&&!V.has(X1))K.push(X1),I.push(Number(_[O1])||0)});let B=new Uint8Array(K.length),M=new Uint8Array(K.length),q=new O2.ShaderMaterial({uniforms:S8,vertexShader:x0,fragmentShader:g0,side:O2.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:O2.EqualDepth,depthWrite:!1}),L=new O2.ShaderMaterial({uniforms:S8,vertexShader:x0,fragmentShader:g0,side:O2.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),z=new O2.ShaderMaterial({uniforms:S8,vertexShader:x0,fragmentShader:g0,side:O2.DoubleSide}),G=new O2.Object3D,F=new Map,k=new Map,R=!1,A,S=R3[y2().treeDetail]||R3[2],c=[],b=!1,s=null,M1=0,n=null,h=!1,v=()=>!y2().treeDetail;S8.treeClumps.value=v()?0:1;let C=new Set,$1=0,K1=0,U1=0,I1=0,B1=new Map,q1=new Float32Array(K.length),u=(X1)=>Math.abs(Math.round(X1[1]*7+X1[2]*13))%2,Q1=(X1)=>Math.abs(Math.sin(X1[1]*12.9898+X1[2]*78.233)*43758.5453)%1,_1=(X1)=>{let[,O1,a,b1]=X1;return G.position.set(O1,N(O1,a),a),G.rotation.set(0,Math.abs(O1*19+a*37)%6.28,0),G.scale.setScalar(b1),G.updateMatrix(),G.matrix};function k1(X1){let O1=I[X1];return O1===1?5:O1===2?7:O1===3?4:O1===4?2:O1===5?9:0}let h1=x8.then(()=>Promise.all([K4("trees-species.bin.gz"),d2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((X1)=>X1.ok?X1.json():null).catch(()=>null),T8(()=>W8("art/3d/tree-atlas.webp")),s8()])).then((X1)=>Y3(()=>X1)).then(([X1,O1,a,b1])=>{b1.flipY=!1,b1.anisotropy=4,b1.generateMipmaps=!0,b1.minFilter=O2.LinearMipmapLinearFilter,S8.treeAtlas.value=b1,S8.treeBark.value=O1.barkCells.map((J1)=>new O2.Vector4(...J1));let B2=new Map;J.forEach((J1,i)=>B2.set(J1,i)),K.forEach((J1,i)=>{let o=a?.species?.[B2.get(J1)];B[i]=o===void 0?k1(i):parseInt(o,36),M[i]=a?.paint?.[B2.get(J1)]==="1"?16:0;let W1=a?.scale?.[B2.get(J1)];if(W1)K[i]=[J1[0],J1[1],J1[2],W1]});let J2=K.map((J1)=>J1[3]).sort((J1,i)=>J1-i),M2=J2[J2.length>>1]||1;K.forEach((J1,i)=>{let o=Math.abs(Math.sin(J1[1]*39.3468+J1[2]*11.135)*24634.6345)%1;q1[i]=Math.min(1.1,Math.max(0.93,Math.sqrt(J1[3]/M2)))*(0.97+0.15*o)});let L2=new Map,U2=(J1)=>{if(!L2.has(J1))L2.set(J1,X4(X1,O1,J1));return L2.get(J1)},H=(J1,i)=>{let o=0,W1=0,F1=0,E1=J1.map((V1)=>{let e=U2(v0[B[V1]]+(i?"-farlow-":"-far-")+u(K[V1]));return o+=e.attributes.position.count,W1+=e.index.count,e.userData.coarse??=Y4(e)||Array.from(e.index.array),F1+=e.userData.coarse.length,e}),m1=new Float32Array(o*3),o1=new Int8Array(o*3),H1=new Uint16Array(o*2),Z2=new Uint8Array(o),F2=new Uint8Array(o),P1=new Uint8Array(o),v1=new Float32Array(o*3),D2=new Uint32Array(W1),E=new Uint32Array(F1),w=new Map,f=0,x=0,t=0;J1.forEach((V1,e)=>{let T1=E1[e],f1=T1.attributes.position.count,A1=_1(K[V1]).elements,p1=T1.attributes.position.array,K2=T1.attributes.normal.array,R1=B[V1],d1=Q1(K[V1]);for(let n1=0,V2=3*f;n1<f1;n1++,V2+=3){let R2=p1[3*n1],P2=p1[3*n1+1],G2=p1[3*n1+2];m1[V2]=A1[0]*R2+A1[4]*P2+A1[8]*G2+A1[12],m1[V2+1]=A1[1]*R2+A1[5]*P2+A1[9]*G2+A1[13],m1[V2+2]=A1[2]*R2+A1[6]*P2+A1[10]*G2+A1[14];let j2=K2[3*n1],r1=K2[3*n1+1],n2=K2[3*n1+2],f2=A1[0]*j2+A1[4]*r1+A1[8]*n2,l2=A1[1]*j2+A1[5]*r1+A1[9]*n2,L8=A1[2]*j2+A1[6]*r1+A1[10]*n2,x2=127/(Math.hypot(f2,l2,L8)||1);o1[V2]=Math.round(f2*x2),o1[V2+1]=Math.round(l2*x2),o1[V2+2]=Math.round(L8*x2),v1[V2]=R1,v1[V2+1]=d1,v1[V2+2]=1}H1.set(T1.attributes.uv.array,f*2),Z2.set(T1.attributes.kind.array,f),F2.set(T1.attributes.drop.array,f),P1.set(T1.attributes.ao.array,f);for(let n1=0;n1<T1.index.count;n1++)D2[x+n1]=T1.index.array[n1]+f;for(let n1 of T1.userData.coarse)E[t++]=n1+f;w.set(V1,{start:f,count:f1,template:T1}),f+=f1,x+=T1.index.count});let N1=new O2.BufferGeometry;N1.setAttribute("position",new O2.BufferAttribute(m1,3)),N1.setAttribute("normal",new O2.BufferAttribute(o1,3,!0)),N1.setAttribute("uv",new O2.BufferAttribute(H1,2,!0)),N1.setAttribute("kind",new O2.BufferAttribute(Z2,1)),N1.setAttribute("drop",new O2.BufferAttribute(F2,1)),N1.setAttribute("ao",new O2.BufferAttribute(P1,1)),N1.setAttribute("treeInfo",new O2.BufferAttribute(v1,3)),N1.setIndex(new O2.BufferAttribute(D2,1));let L1=new O2.Mesh(N1,z);L1.renderOrder=r3,L1.layers.enable(3),L1.userData.full=N1.index,L1.userData.coarse=new O2.BufferAttribute(E,1),N1.computeBoundingSphere();for(let V1 of w.values())V1.mesh=L1;return{mesh:L1,refs:w}},P=()=>{let J1=new Map;return K.forEach((i,o)=>{let W1=[Math.floor(i[1]/R6),Math.floor(i[2]/R6)].join("/");if(!J1.has(W1))J1.set(W1,[]);J1.get(W1).push(o)}),[...J1.values()]},r=(J1,i)=>{for(let o of c)W.remove(o),o.geometry.dispose();c=[],F.clear(),b=i,s=null;for(let{mesh:o,refs:W1}of J1){if(h)o.geometry.setIndex(o.userData.coarse);W.add(o),c.push(o);for(let[F1,E1]of W1)F.set(F1,E1)}for(let o of p)H2(o,!1);for(let o of C)if(B1.has(o))a1(o,B1.get(o));else H2(o,!1)};if(n=(J1,i=!1)=>{let o=++M1,W1=P();if(!i){r(W1.map((m1)=>H(m1,J1)),J1);return}let F1=[];s=J1;let E1=()=>{if(o!==M1){for(let m1 of F1)m1.mesh.geometry.dispose();return}if(F1.push(H(W1[F1.length],J1)),F1.length<W1.length){S6(E1);return}r(F1,J1),X()};S6(E1)},n(v()),Q.length)W.add(Q4(Q,N,z));for(let J1 of v0)for(let i of[0,1]){let o=J1+"-near-"+i,W1=U2(o).clone();W1.setAttribute("treeInfo",new O2.InstancedBufferAttribute(new Float32Array(Math.max(3*R3[2].count,S.count)*3),3));let F1=new O2.InstancedMesh(W1,q,Math.max(3*R3[2].count,S.count));F1.renderOrder=r3,F1.layers.enable(3),F1.count=0,F1.frustumCulled=!1;let E1=new O2.InstancedMesh(W1,L,F1.instanceMatrix.count);E1.instanceMatrix=F1.instanceMatrix,E1.renderOrder=r3-0.01,E1.layers.enable(3),E1.count=0,E1.visible=!1,E1.frustumCulled=!1,F1.userData.pre=E1,W.add(E1,F1),k.set(o,F1)}if(R=!0,X(),Y?.(),Y2)m(Y2);if(A)N2(...A)}).catch((X1)=>console.warn("Trees",X1));function H2(X1,O1){let{mesh:a,start:b1,count:B2}=F.get(X1),J2=a.geometry.attributes.kind,M2=F.get(X1).kinds??=J2.array.slice(b1,b1+B2);if(O1)J2.array.set(M2,b1);else J2.array.fill(9,b1,b1+B2);J2.addUpdateRange(b1,B2),J2.needsUpdate=!0}let Y2=null,p=new Set,g=(X1)=>{let O1=X1[1]-Y2.x,a=X1[2]-Y2.z,b1=O1*Y2.dx+a*Y2.dz;return b1>-(Y2.back??Y2.r)&&b1<Y2.length&&Math.abs(O1*Y2.dz-a*Y2.dx)<Y2.r+3.4*X1[3]};function m(X1){if(Y2=X1,!R)return;for(let O1 of p)if(!C.has(O1))H2(O1,!0);if(p=new Set,Y2)K.forEach((O1,a)=>{if(g(O1)){if(p.add(a),!C.has(a))H2(a,!1)}});if($1=0,A)N2(...A);X()}let S1=(X1)=>Math.max(1,Math.round(S.span*q1[X1])),G1=1.24;function a1(X1,O1){let{mesh:a,start:b1,count:B2}=F.get(X1),J2=a.geometry.attributes.treeInfo,M2=O1?-O1:1;for(let L2=b1;L2<b1+B2;L2++)J2.array[3*L2+2]=M2;J2.addUpdateRange(3*b1,3*B2),J2.needsUpdate=!0}function N2(X1,O1,a=A?.[2]){if(A=[X1.clone(),O1,a],!R)return;let{flat:b1,radius:B2}=S,J2=a?Math.sin(a.azimuth):0,M2=a?Math.cos(a.azimuth):0,L2=a?Math.sin(a.pitch):1,U2=a?Math.cos(a.pitch):0,H=a&&!b1?(P1)=>{let v1=P1[1]-X1.x,D2=P1[2]-X1.z;return Math.hypot(v1*M2-D2*J2,(v1*J2+D2*M2)*L2-5.5*P1[3]*U2)}:(P1)=>Math.hypot(P1[1]-X1.x,P1[2]-X1.z),P=12+0.2*O1,r=O1*(a?.aspect||1)/2,J1=O1/2,i=a&&!b1?(P1)=>{let v1=P1[1]-X1.x,D2=P1[2]-X1.z;return Math.max(0,Math.abs(v1*M2-D2*J2)-r,Math.abs((v1*J2+D2*M2)*L2-5.5*P1[3]*U2)-J1)}:()=>0,o=S.span*G1*a3,W1=b1?()=>O1<=S.span:(P1)=>O1<o*(C.has(P1)?1.5:1.25),F1=a?.aspect||1,E1=a&&!b1?(P1)=>{let v1=P1[1]-X1.x,D2=P1[2]-X1.z;return Math.max(Math.abs(v1*M2-D2*J2)/F1,Math.abs((v1*J2+D2*M2)*L2-5.5*P1[3]*U2))}:H,m1=K.map((P1,v1)=>[b1?H(P1):E1(P1),v1,i(P1)]).filter(([P1,v1,D2])=>!p.has(v1)&&W1(v1)&&(!b1||P1<B2)&&D2<(C.has(v1)?2*P:P)).sort((P1,v1)=>C.has(v1[1])-C.has(P1[1])||P1[0]-v1[0]),o1=m1.filter((P1)=>P1[2]===0);U1=o1.length,m1.length=Math.min(m1.length,3*S.count);let H1=(P1)=>(P1[1]-X1.x)*J2+(P1[2]-X1.z)*M2;m1.sort(a&&!b1?(P1,v1)=>H1(K[v1[1]])-H1(K[P1[1]]):(P1,v1)=>P1[0]-v1[0]);let Z2=new Set(m1.map(([,P1])=>P1));if(!b1){let P1=Math.exp(Math.round(Math.log(O1)/j6)*j6),v1=S8.treeShadowSpan.value;if(P1!==v1){let D2=(E)=>[...B1.values()].some((w)=>E>w&&E<w*a3);if(S8.treeShadowSpan.value=P1,D2(v1)||D2(P1))K1++,X()}}if(Math.abs(O1-$1)<$1*0.12&&Z2.size===C.size&&[...Z2].every((P1)=>C.has(P1)))return;for(let P1 of C)if(!Z2.has(P1)){if(B1.has(P1))a1(P1,0),B1.delete(P1);H2(P1,!p.has(P1))}for(let P1 of k.values())P1.count=0,P1.visible=!1;let F2=new Set;for(let[P1,v1]of m1){let D2=K[v1],E=k.get(v0[B[v1]]+"-near-"+u(D2)),w=E.geometry.attributes.treeInfo;if(E.count>=E.instanceMatrix.count)continue;let f=S.detail;if(b1){if(!C.has(v1))H2(v1,!1)}else{let x=S1(v1),t=C.has(v1)?B1.get(v1):void 0,N1=Math.max(1,Math.floor(O1/a3)),L1=t??x;if(t===void 0&&N1<x&&$1>0)L1=N1,t1.add(v1);if(B1.get(v1)!==L1)a1(v1,L1),B1.set(v1,L1);f+=2+L1,Q2.set(v1,[E,E.count])}E.visible=!0,F2.add(v1),w.setXYZ(E.count,B[v1]+M[v1],Q1(D2),f),w.needsUpdate=!0,E.setMatrixAt(E.count++,_1(D2)),E.instanceMatrix.needsUpdate=!0}for(let P1 of C)if(!F2.has(P1)&&Z2.has(P1)){if(B1.has(P1))a1(P1,0),B1.delete(P1);H2(P1,!0)}for(let P1 of k.values())P1.userData.pre.count=P1.count,P1.userData.pre.visible=P1.visible;if(I1=o1.filter((P1)=>!F2.has(P1[1])).length,C=F2,$1=O1,K1++,X(),t1.size&&!e1)e1=setTimeout(W2,$2)}let t1=new Set,Q2=new Map,$2=60,e1=0;function W2(){e1=0;let X1=A?.[1];for(let O1 of t1){let a=Q2.get(O1);if(!C.has(O1)||!a||!X1){t1.delete(O1);continue}let b1=S1(O1),B2=B1.get(O1)??b1,J2=B2>=X1?b1:Math.min(b1,Math.max(B2+1,Math.round(B2*1.04)));if(J2>=b1)J2=b1,t1.delete(O1);a1(O1,J2),B1.set(O1,J2);let[M2,L2]=a,U2=M2.geometry.attributes.treeInfo;U2.setZ(L2,S.detail+2+J2),U2.needsUpdate=!0}if(t1.size)e1=setTimeout(W2,$2);else K1++;X()}if(U8((X1,O1)=>{S=R3[O1.treeDetail]||R3[2],$1=0,S8.treeClumps.value=O1.treeDetail>0?1:0;let a=!O1.treeDetail;if(n){if(a===b)M1++,s=null;else if(a!==s)n(a,!0)}if(A)N2(...A)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:S8,stats:()=>({kept:K.length,shown:C.size,wanted:U1,hullIn:I1,rising:t1.size,fading:B1.size,shadowSpan:S8.treeShadowSpan.value,c:[...B1.values()].sort((X1,O1)=>X1-O1)})};return{group:W,update:N2,get version(){return K1},loaded:h1.then(()=>{},()=>{}),coarse(X1){if(X1===h)return;h=X1;for(let O1 of c)O1.geometry.setIndex(X1?O1.userData.coarse:O1.userData.full)},cut(X1){if(X1!==Y2&&(X1||Y2))m(X1)},season(X1,O1){if(O1!==void 0)S8.treeDay.value=O1},renderShadow(X1,O1,a){if(!R)return;let b1=a.layers.mask,B2=O1.background,J2=X1.autoClear;S8.treeDepth.value=1,a.layers.set(3),O1.background=null,X1.autoClear=!1,X1.render(O1,a),S8.treeDepth.value=0,a.layers.mask=b1,O1.background=B2,X1.autoClear=J2}}}var z6=()=>Q8.tier!=="low",V4="2",t3=new Map;function B4($,J){if(!t3.has($))t3.set($,d2($+"facade-layout.json"+k6(J),{tries:3}).catch((X)=>{throw t3.delete($),X}));return t3.get($)}var k6=($)=>($?$+"&":"?")+"atlas="+V4;async function b0($,J,X,N){let _=["colour"+X,"mask"+X,...$.includes("tsinghua")?[]:["sky"]],[Y,...V]=await Promise.all([B4($,J),..._.map((Q)=>T8(()=>W8($+"facade-"+Q+".webp"+k6(J),{priority:N}),{tries:3}))]);for(let Q of V)Q.anisotropy=4;return{textures:V,layout:Y}}var w6="orbit-worker.js?v=overview11";async function y0($,J){let X=globalThis.campusWorkers?.pop()||null;if(!X&&typeof Worker==="function")X=new Worker(w6),X.onerror=(K)=>{K.preventDefault?.(),X.failed=!0};let N=await J,_=N.geometryRevision?"?v="+encodeURIComponent(N.geometryRevision):"",Y=$+"campus.bin.gz"+_,V=()=>d2(Y,{read:"blob",options:{cache:"reload"},tries:3}),Q=F3($+"campus-first.bin.gz"),W=d2(Q||Y,{read:"blob",fetcher:I8}).then((K)=>({blob:K}),(K)=>({error:K}));return{catalog:N,geometry:W,appearance:()=>b0($,_,"-preview").then((K)=>({atlas:K,full:!1}),()=>b0($,_,"").then((K)=>({atlas:K,full:!0}))).catch((K)=>{return console.warn("Building appearance",$,K),null}),revision:_,reload:V,full:Q?()=>d2(Y,{read:"blob",tries:3}):null,worker:X}}function H4($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function u0($,J,X,N,_,Y,V,Q,W=()=>""){let{catalog:D,revision:O}=J,K=D.models,I=B6($,D,V,Y,X),B=new Uint8Array(K.length),M=new z1.DataTexture(B,K.length,1,z1.RedFormat,z1.UnsignedByteType);M.needsUpdate=!0;let q=new z1.TextureLoader,L=()=>Q8.tier==="low"?1:4,z=q.load("art/3d/materials-preview.webp",X);z.anisotropy=L();let G=new z1.DataTexture(Uint8Array.from(K.flatMap((U)=>[F0[U.id]||0,Math.round(255*H4(W(U.id))),Math.round(255*(U.wallLum??0.5)),255])),K.length,1,z1.RGBAFormat);G.needsUpdate=!0;let F=(U)=>K.flatMap((T)=>T[U]?[...T[U].map((y)=>Math.min(255,Math.round(y*128))),255]:[0,0,0,0]),k=K.flatMap((U)=>U.roofSw!==void 0?[U.roofSw,0,0,255]:[0,0,0,0]),R=new z1.DataTexture(Uint8Array.from([...F("tone"),...F("roofTone"),...k]),K.length,3,z1.RGBAFormat);R.needsUpdate=!0;let A=!1,S=!1,c=K.some((U)=>F0[U.id]),b={...Y,...n5,...M6(K,V),finishes:{value:G},tones:{value:R},masonry:{value:z},masonryReady:{value:0},palette:{value:z},paletteNormal:{value:z},paletteDetail:{value:0},visibility:{value:M},count:{value:K.length},clipLo:{value:Array.from({length:8},()=>new z1.Vector3)},clipHi:{value:Array.from({length:8},()=>new z1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},s=new Float32Array(K.length*8),M1=new Set(Z3.flatMap((U)=>U.replaces||[]));for(let[U,T]of K.entries())s.set(T.bounds.slice(0,3),U*8),s[U*8+3]=M1.has(T.id)?1:0,s.set(T.bounds.slice(3).map((y,d)=>Math.max(0.01,y-T.bounds[d])),U*8+4);let n=new z1.DataTexture(s,2,K.length,z1.RGBAFormat,z1.FloatType);n.needsUpdate=!0,Object.assign(b,{boxTexture:{value:n},facadeCrisp:{value:z6()},faceColour:{value:z},faceMask:{value:z},faceSky:{value:z},faceColourPrev:{value:z},faceMaskPrev:{value:z},faceSwap:{value:1},faceSkyWeight:{value:new z1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:z},faceGutter:{value:2},faceAtlas:{value:new z1.Vector2(1,1)}});let h=new Map;U8(()=>{b.facadeCrisp.value=z6(),h.clear(),z.anisotropy=L(),z.needsUpdate=!0,X()});function v(U,T,y){if(Date.now()<(h.get(U)||0))return;h.set(U,1/0),W8(T,{priority:"low",flipY:!0}).then((d)=>{if(E1){d.dispose();return}d.anisotropy=L(),y(d),X()},()=>h.set(U,Date.now()+30000))}let C=!1,$1=0;function K1(U){if(U.value>0)return;let T=performance.now();U.value=0.001;let y=(d)=>{if(E1)return;let C1=Math.min(1,Math.max(0,(d-T)/450));if(U.value=Math.max(0.001,1-(1-C1)*(1-C1)*(1-C1)),X(),C1<1)requestAnimationFrame(y)};requestAnimationFrame(y)}function U1({textures:[U,T,y],layout:d}){if(b.faceReady.value){if(b.faceColourPrev.value!==z)b.faceColourPrev.value.dispose(),b.faceMaskPrev.value.dispose();if(b.faceColourPrev.value=b.faceColour.value,b.faceMaskPrev.value=b.faceMask.value,b.faceSky.value!==z)b.faceSky.value.dispose();let C1=performance.now(),w1=[b.faceColour.value,b.faceMask.value];b.faceSwap.value=0;let y1=(A2)=>{if(E1)return;let s1=Math.min(1,Math.max(0,(A2-C1)/450));if(b.faceSwap.value=1-(1-s1)*(1-s1)*(1-s1),X(),s1<1)return requestAnimationFrame(y1);if(b.faceColourPrev.value===w1[0]){for(let I2 of w1)I2.dispose();b.faceColourPrev.value=b.faceMaskPrev.value=z}};requestAnimationFrame(y1)}if(b.faceRects.value===z){let C1=new Map(d.ids.map((A2,s1)=>[A2,s1])),w1=new Float32Array(K.length*20);for(let[A2,s1]of K.entries()){let I2=C1.get(s1.id);if(I2!==void 0)w1.set(d.rects.slice(I2*20,I2*20+20),A2*20)}let y1=new z1.DataTexture(w1,5,K.length,z1.RGBAFormat,z1.FloatType);y1.needsUpdate=!0,b.faceRects.value=y1,b.faceAtlas.value.set(...d.size),b.faceGutter.value=d.gutter}b.faceColour.value=U,b.faceMask.value=T,b.faceSky.value=y||z,K1(b.faceReady)}function I1(U,T=!1){let y=U?V.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(T)y.SOLID=1;return new z1.ShaderMaterial({side:z1.DoubleSide,uniforms:b,defines:y,vertexShader:`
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
        ${U6}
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
        ${Y8}
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;varying float roofSw,landmarked;
        uniform float facadeCrisp;
        #else
        varying vec4 vRoof;
        #endif
        ${i5}
        #ifdef FACADES
        ${G6}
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
        }`})}let B1=I1(!0),q1=I1(!1),u=I1(!0,!0),Q1=I1(!1,!0);S0(q1),S0(Q1);let _1=!1,k1=!1,h1=null;function H2(){if(k1||E1)return;k1=!0;let U=new z1.BufferGeometry;U.setAttribute("position",new z1.Float32BufferAttribute(new Float32Array(9),3)),U.setAttribute("tint",new z1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),U.setAttribute("owner",new z1.Float32BufferAttribute(new Float32Array(3),1)),U.setAttribute("roofNormal",new z1.Int8BufferAttribute(new Int8Array(12),4,!0));let T=new z1.Group;T.add(new z1.Mesh(U,Q1),new z1.Mesh(U,u));for(let y of T.children)y.frustumCulled=!1;r8(T,()=>{if(U.dispose(),E1)return;_1=!0,p(),X()})}let Y2=()=>new Set(Z2.map((U)=>U.owner));function p(){if(!_1)return;let U=Y2(),T=new Set;for(let w1 of A1.keys())T.add(w1);let y=(w1,y1)=>{let A2=!T.has(w1)&&B[w1]===255,s1=A2&&!U.has(w1)?Q1:A2?S1(w1,y1):q1;if(!Array.isArray(s1)&&y1.geometry.groups.length)y1.geometry.clearGroups(),y1.geometry.userData.splitKey=null;if(y1.material!==s1){y1.material=s1;let I2=Array.isArray(s1)?q1:s1;for(let z2 of y1.children)if(z2.material===q1||z2.material===Q1)z2.material=I2}};for(let[w1,y1]of e1)y(w1,y1);let d=n1?.requested();if(d!=null&&n1.showing(d))for(let w1 of n1.meshes())y(d,w1);let C1=(w1)=>T.has(w1)||U.has(w1);if(h1)for(let[w1,y1]of $2.entries())m(y1,h1[w1],C1);if(v1)m(v1,null,C1,T.size+U.size)}let g=[u,B1];function m(U,T,y,d){let C1=U.geometry,w1=u,y1=null,A2=T?T.some(y):d>0;if(A2&&!f.size)w1=B1;else if(A2){w1=g,y1=[];let s1=(I2,z2)=>{let q2=f.get(I2);if(!q2||!q2[1])return;let S2=y1.at(-1);if(S2&&S2[2]===z2&&S2[0]+S2[1]===q2[0])S2[1]+=q2[1];else y1.push([q2[0],q2[1],z2])};if(T)for(let I2 of T)s1(I2,y(I2)?1:0);else for(let I2 of f.keys())s1(I2,y(I2)?1:0)}if(!y1&&!C1.groups.length){U.material=w1;return}if(C1.clearGroups(),y1)for(let[s1,I2,z2]of y1)C1.addGroup(s1,I2,z2);U.material=w1}function S1(U,T){let y=Z2.slice(0,8).filter((y1)=>y1.owner===U).map((y1)=>y1.box),d=y.map((y1)=>y1.join(",")).join(";"),C1=T.geometry,w1=T.userData.split;if(w1?.key!==d){let y1=C1.getAttribute("position").array,A2=C1.index?.array,s1=A2?A2.length:C1.getAttribute("position").count,z2=[],q2=-1,S2=0,r2=(i2)=>{if(q2>=0&&q2<2&&i2>S2)z2.push([S2,i2-S2,q2])};for(let i2=0;i2<s1/3;i2++){let P8=A2?A2[i2*3]*3:i2*9,G8=A2?A2[i2*3+1]*3:i2*9+3,l8=A2?A2[i2*3+2]*3:i2*9+6,o8=!0,p2=!1;for(let g2 of y){let X8=!1,g8=!0;for(let V8=0;V8<3;V8++){let z8=y1[P8+V8],p8=y1[G8+V8],B8=y1[l8+V8];if(z8<g2[V8]-0.01&&p8<g2[V8]-0.01&&B8<g2[V8]-0.01||z8>g2[V8+3]+0.01&&p8>g2[V8+3]+0.01&&B8>g2[V8+3]+0.01)X8=!0;if(!(Math.min(z8,p8,B8)>g2[V8]+0.01&&Math.max(z8,p8,B8)<g2[V8+3]-0.01))g8=!1}if(g8){p2=!0;break}if(!X8)o8=!1}let i1=p2?q2===1?1:2:o8?0:1;if(i1!==q2)r2(i2*3),q2=i1,S2=i2*3}r2(s1);let F8=[];for(let i2 of z2){let P8=i2[2]===0&&i2[1]<3000?[i2[0],i2[1],1]:i2,G8=F8.at(-1);if(G8&&G8[2]===P8[2]&&P8[0]-G8[0]-G8[1]<=(P8[2]===1?3000:0))G8[1]=P8[0]+P8[1]-G8[0];else F8.push([...P8])}w1=T.userData.split={key:d,groups:F8,materials:w1?.materials||[Q1,q1]}}if(C1.userData.splitKey!==d||!C1.groups.length){C1.clearGroups();for(let[y1,A2,s1]of w1.groups)C1.addGroup(y1,A2,s1);C1.userData.splitKey=d}return w1.materials}let G1=new z1.BufferGeometry;G1.setAttribute("position",new z1.Float32BufferAttribute(new Float32Array(9),3)),G1.setAttribute("tint",new z1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),G1.setAttribute("owner",new z1.Float32BufferAttribute(new Float32Array(3),1));let a1=new z1.Mesh(G1,B1);a1.frustumCulled=!1,$.add(a1);let N2,t1=null,Q2=0,$2=[],e1=new Map,W2=new Map,X1=new z1.Vector3,O1=new z1.Matrix4,a=new z1.Frustum,b1=new z1.Frustum,B2=new z1.Frustum,J2=new z1.Matrix4,M2=new z1.Vector3,L2=new z1.Vector2,U2=K.map((U)=>new z1.Box3(new z1.Vector3(...U.bounds.slice(0,3)),new z1.Vector3(...U.bounds.slice(3)))),H=U2.map((U)=>U.getSize(new z1.Vector3).length()),P=new Map,r=3,J1=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),i=new Set,o=[],W1=[],F1=new Set,E1=!1,m1=!1,o1=new Float64Array(K.length),H1=new Set,Z2=[],F2=new Set;for(let U=0;U<K.length;U++){let T=K[U],y=Math.floor(T.origin[0]/180)+","+Math.floor(T.origin[2]/180);if(!W2.has(y))W2.set(y,[]);W2.get(y).push({index:U,origin:T.origin,count:T.count,offset:T.offset,retint:T.retint,bounds:T.bounds})}function P1(U,T){let y=new z1.BufferGeometry;if(y.setAttribute("position",new z1.BufferAttribute(U.position,3)),y.setAttribute("tint",new z1.BufferAttribute(U.tint,4,!0)),y.setAttribute("owner",new z1.BufferAttribute(U.owner,1)),U.roof)y.setAttribute("roofNormal",new z1.BufferAttribute(U.roof,4,!0));if(U.index)y.setIndex(new z1.BufferAttribute(U.index,1));if(U.box&&U.box[0]<=U.box[3]){let C1=U.box;y.boundingBox=new z1.Box3(new z1.Vector3(C1[0],C1[1],C1[2]),new z1.Vector3(C1[3],C1[4],C1[5])),y.boundingSphere=y.boundingBox.getBoundingSphere(new z1.Sphere)}else I6(y,U.position);let d=new z1.Mesh(y,T);if(d.renderOrder=a8,T===B1)d.layers.enable(2),$.add(d);else r8(d,()=>{if(!d.userData.gone)$.add(d),X()});return d}let v1=null,D2=!1;function E(U,T,y){let d=new z1.BufferGeometry;d.setAttribute("position",new z1.BufferAttribute(U.position,3)),d.setAttribute("tint",new z1.BufferAttribute(U.tint,4,!0)),d.setAttribute("owner",new z1.BufferAttribute(U.owner,1));let C1=U.position;for(let[y1,[A2,s1]]of T.entries()){let I2=new z1.BufferGeometry;for(let S2 of["position","tint","owner"])I2.setAttribute(S2,d.getAttribute(S2));I2.setDrawRange(A2,s1);let z2=I2.boundingBox=new z1.Box3;if(y&&s1)z2.min.fromArray(y,y1*6),z2.max.fromArray(y,y1*6+3);else for(let S2=A2;S2<A2+s1;S2++)z2.expandByPoint(X1.set(C1[S2*3],C1[S2*3+1],C1[S2*3+2]));I2.boundingSphere=z2.getBoundingSphere(new z1.Sphere);let q2=new z1.Mesh(I2,B1);q2.renderOrder=a8,q2.layers.enable(2),$.add(q2),$2.push(q2)}let w1=[...W2.values()];if(w1.length===T.length)h1=w1.map((y1)=>y1.map((A2)=>A2.index));if(y){d.boundingBox=new z1.Box3;for(let y1 of $2)d.boundingBox.union(y1.geometry.boundingBox);d.boundingSphere=d.boundingBox.getBoundingSphere(new z1.Sphere)}else d.computeBoundingBox(),d.computeBoundingSphere();v1=new z1.Mesh(d,B1),v1.renderOrder=a8,v1.visible=!1,$.add(v1);for(let y1 of H1)N1(y1,!0);for(let y1 of new Set(Z2.map((A2)=>A2.owner)))V1(y1)}let w=new Map,f=new Map;function x(U=(T)=>K[T].count){f.clear();let T=0;for(let y of W2.values())for(let d of y){let C1=U(d.index);f.set(d.index,[T,C1*3]),T+=C1*3}}x();function t(U,T){let[y,d]=f.get(T);U.addUpdateRange(y*3,d*3),U.needsUpdate=!0}function N1(U,T){if(!v1)return;let y=v1.geometry.getAttribute("position"),d=y.array,[C1,w1]=f.get(U);if(T&&!w.has(U)){if(!w1)return;w.set(U,d.slice(C1*3,(C1+w1)*3));for(let y1=C1+1;y1<C1+w1;y1++)d.copyWithin(y1*3,C1*3,C1*3+3);t(y,U)}else if(!T&&w.has(U))d.set(w.get(U),C1*3),w.delete(U),t(y,U)}let L1=new Map;function V1(U){if(!v1)return;let T=v1.geometry.getAttribute("position"),y=T.array,d=L1.get(U);if(d)d.idx.forEach((s1,I2)=>y.set(d.keep.subarray(I2*3,I2*3+3),s1*3)),L1.delete(U);let C1=Z2.filter((s1)=>s1.owner===U).map((s1)=>s1.box),w1=[],[y1,A2]=f.get(U);if(C1.length)for(let s1=y1;s1<y1+A2;s1+=3){let I2=(y[s1*3]+y[s1*3+3]+y[s1*3+6])/3,z2=(y[s1*3+1]+y[s1*3+4]+y[s1*3+7])/3,q2=(y[s1*3+2]+y[s1*3+5]+y[s1*3+8])/3;if(C1.some((S2)=>I2>S2[0]&&I2<S2[3]&&z2>S2[1]&&z2<S2[4]&&q2>S2[2]&&q2<S2[5]))w1.push(s1,s1+1,s1+2)}if(w1.length){let s1=new Float32Array(w1.length*3);w1.forEach((I2,z2)=>s1.set(y.subarray(I2*3,I2*3+3),z2*3));for(let I2=0;I2<w1.length;I2+=3){let z2=w1[I2]*3;for(let q2 of[w1[I2+1],w1[I2+2]])y.set(y.subarray(z2,z2+3),q2*3)}L1.set(U,{idx:w1,keep:s1})}t(T,U)}let e=new Set,T1=0,f1=null,A1=new Map,p1=[];function K2(U){T1=0,p1.length=0,$.updateMatrixWorld();for(let[T,y]of A1){p1.push(U2[T].clone().applyMatrix4($.matrixWorld));let d=Math.min(1,O3(y,U,y.duration||200)/(y.duration||200));if(B[T]=Math.round(y.from+(y.to-y.from)*d),d===1){if(A1.delete(T),!y.to&&e1.has(T))e1.get(T).visible=!1;y.done?.()}}if(M.needsUpdate=!0,p(),X.damage)X.damage(p1);else X();if(A1.size)T1=requestAnimationFrame(K2)}function R1(U,T,y=0){if(H1.has(U))return;let d=T?255:0;if(A1.get(U)?.to===d||!A1.has(U)&&B[U]===d)return;if(y&&!d){if(A1.delete(U),B[U]=0,M.needsUpdate=!0,p(),y>1)X();return}if(A1.set(U,{from:B[U],to:d,start:performance.now(),duration:200}),p(),!T1)T1=requestAnimationFrame(K2)}function d1(){p();for(let U of e){let T=e1.get(U);if(T)T.visible=!n1.showing(U);let y=T||n1.showing(U)?255:0;R1(U,y!==0)}X()}let n1=H6(K,O,(U)=>P1(U,q1),(U)=>{U.userData.gone=!0,$.remove(U),U.geometry.dispose()},d1);function V2(U){let T=e1.get(U);if(!T)return;T.userData.gone=!0,$.remove(T),T.geometry.dispose();for(let y of T.children)y.geometry.dispose();e1.delete(U),B[U]=0,M.needsUpdate=!0}let R2=(U)=>y2().midModels&&K[U].mid||0,P2=(U)=>R2(U)||K[U].detail;function G2(){if(!Q()||!m1||E1)return;while(i.size<r){let U=(d)=>!e1.has(d)&&!F1.has(d)&&!i.has(d),T=o.find(U)??W1.find(U);if(T===void 0)return;i.add(T);let y=K[T];N2.postMessage({key:T,url:V+"models/"+y.file+(R2(T)?".mid.bin.gz?v="+D.midRevision:".bin.gz"+O),roofs:!0,glazing:!0,groups:[[{index:T,origin:y.origin,offset:0,count:P2(T),retint:y.retint}]]})}}function j2(U){if(E1||m1)return;if(++Q2>=3){console.error(V+"campus.bin.gz",U),_();return}J.full=null,console.warn("Retrying overview",V,U),setTimeout(()=>{if(E1)return;J.reload().then((T)=>{t1={...t1,compressed:T},N2.postMessage(t1)},(T)=>{console.error(V+"campus.bin.gz",T),_()})},e3(Q2))}function r1(){if(J.worker?.failed)J.worker.terminate();N2=J.worker&&!J.worker.failed?J.worker:new Worker(w6),J.worker=null,N2.onmessage=f2,N2.onerror=(U)=>{if(U.preventDefault?.(),N2.terminate(),E1)return;if(++n2>=3){console.error("Geometry worker",V,U.message),_();return}setTimeout(()=>{if(E1)return;if(r1(),i.clear(),!m1&&t1)N2.postMessage(t1);else G2();if(l2&&!L8)N3.then(c2)},e3(n2))}}let n2=0;function f2({data:U}){if(E1)return;if(U.error){if(U.key==="base"){j2(U.error);return}if(U.key==="full"){e2(U.error);return}let T=U.key,y=(P.get(T)||0)+1;if(P.set(T,y),F1.add(T),i.delete(T),y<3)setTimeout(()=>{F1.delete(T),G2()},y*1200);G2();return}if(U.batch){if(U.key==="base")$.remove(a1),G1.dispose();if(U.key==="full"){t2(U);return}if(U.key==="base"&&U.counts)x((T)=>U.counts[T]);if(U.key==="base"&&U.ranges)E(U.batch,U.ranges,U.boxes);else if(U.key==="base"){let T=P1(U.batch,B1);$2.push(T)}else if(o.includes(U.key)||W1.includes(U.key)){let T=o.includes(U.key),y=P1(U.batch,q1);if(e1.set(U.key,y),y.visible=T&&!n1.showing(U.key),T)R1(U.key,!0);let d=D6(K[U.key],U.key,V);if(d){let C1=new z1.Mesh(d,q1);C1.renderOrder=a8,y.add(C1)}p()}X()}if(U.done){if(U.key==="full")return;if(U.key==="base"){if(!m1)m1=!0,N(),H2();if(J.full&&!l2)l2=!0,N3.then(c2)}else i.delete(U.key);G2()}}let l2=!1,L8=!1,x2=0;function c2(){if(E1)return;J.full().then((U)=>{if(!E1)N2.postMessage({key:"full",compressed:U,groups:[...W2.values()],merged:!0})},e2)}function e2(U){if(E1)return;if(++x2<3)setTimeout(c2,e3(x2));else console.warn("Full overview",V,U?.message||U)}function t2({batch:U,ranges:T,boxes:y}){if(E1||!U||L8)return;L8=!0;for(let d of $2)$.remove(d),d.geometry.dispose();if($2.length=0,v1)$.remove(v1),v1.geometry.dispose(),v1=null;w.clear(),L1.clear(),x(),E(U,T,y),v1.visible=D2;for(let d of $2)d.visible=!D2;p(),X()}r1(),J.geometry.then(({blob:U,error:T})=>{if(T){console.error("Overview geometry",V,T),_();return}t1={key:"base",compressed:U,groups:[...W2.values()],merged:!0},N2.postMessage(t1)});let h8=U2.reduce((U,T)=>U.union(T),new z1.Box3),j8=null;function e8(){return j8??=J.appearance().then((U)=>{if(!U||E1)return;if(C){for(let T of U.atlas.textures)T.dispose();return}U1(U.atlas),C=U.full,X()}),j8}J.geometry=null;let K3=!1;function Z1(){if(K3||!f1||E1)return;K3=!0,queueMicrotask(()=>{if(K3=!1,!E1)D1.update(...f1)})}let D1={inView(U){return U.updateMatrixWorld(),a.setFromProjectionMatrix(O1.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse)),a.intersectsBox(h8)},requestAppearance:e8,surfaces(){return v1?{position:v1.geometry.getAttribute("position").array,owner:v1.geometry.getAttribute("owner").array,models:K}:null},setWide(U){if(D2=U,!v1||v1.visible===U)return;v1.visible=U;for(let T of $2)T.visible=!U},shadowPass(U){if(!v1)return;if(D2){if(U)v1.layers.enable(2);else v1.layers.disable(2);return}v1.visible=U;for(let T of $2)T.visible=!U;if(U)v1.layers.enable(2);else v1.layers.disable(2)},update(U,T,y,d){if(f1=[U,T,y,d],O1.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),a.setFromProjectionMatrix(O1),!j8&&a.intersectsBox(h8))p3.then(e8);let C1=y/Math.max(1,T.clientHeight);if(m1&&C1<1.5)I(a);if(X1.copy(M2).project(U),M2.copy(U.position),Math.hypot(X1.x,X1.y)<2)L2.set(-X1.x,-X1.y);else L2.set(0,0);if(L2.lengthSq()>0.000001)L2.normalize();J2.makeScale(0.5555555555555556,0.5555555555555556,1),J2.elements[12]=-L2.x*0.35,J2.elements[13]=-L2.y*0.35,b1.setFromProjectionMatrix(J2.multiply(O1));let w1=[],y1=[];for(let i1=0;i1<K.length;i1++){let g2=K[i1];if(H1.has(i1)||F2.has(i1)||!b1.intersectsBox(U2[i1]))continue;let X8=H[i1]*T.clientHeight/y,g8=e.has(i1),V8=g2.id===d;if(X8<(g8?58:62)&&!V8)continue;X1.fromArray(g2.origin).project(U);let z8=Math.hypot(X1.x,X1.y);if(!a.intersectsBox(U2[i1])){y1.push([X8/(1+0.8*z8)*(1+0.6*Math.max(0,(X1.x*L2.x+X1.y*L2.y)/Math.max(z8,0.001))),i1]);continue}w1.push([V8?1/0:X8,i1,g8])}w1.sort((i1,g2)=>g2[0]-i1[0]),y1.sort((i1,g2)=>g2[0]-i1[0]);let{triangleBudget:A2,nearModels:s1,textureSize:I2}=y2(),z2=I2>=1024;o=[];let q2=0;if(J1)w1.length=y1.length=0;for(let[,i1]of w1){if(o.length&&(q2+P2(i1)>A2||o.length>=s1))continue;o.push(i1),q2+=P2(i1)}W1=[];let S2=0;for(let[,i1]of y1){if(W1.length>=s1/2||S2+P2(i1)>A2*0.5)break;W1.push(i1),S2+=P2(i1)}let r2=new Set(o);if(e=r2,z2&&m1&&!C&&Date.now()>=$1)$1=1/0,E3.then(()=>b0(V,O,"","low")).then((i1)=>{if(E1)return;U1(i1),C=!0,X()}).catch(()=>{$1=Date.now()+30000});if(m1&&!S)S=!0,E3.then(()=>{if(E1)return;let i1=o5();if(i1.albedo!=="materials-preview")v(i1.albedo,"art/3d/"+i1.albedo+".webp",(g2)=>{b.palette.value=g2});if(i1.normal)v(i1.normal,"art/3d/"+i1.normal+".webp",(g2)=>{b.paletteNormal.value=g2,K1(b.paletteDetail)})});if(m1&&c&&!b.masonryReady.value&&!A)A=!0,E3.then(()=>l3("campus-masonry")).then((i1)=>{if(E1)return;b.masonry.value=i1,K1(b.masonryReady),X()}).catch(()=>{}).finally(()=>{A=!1});let F8=null,i2=1/0;if(C1<0.125)for(let i1 of o){if(!K[i1].parts)continue;X1.fromArray(K[i1].origin).project(U);let g2=K[i1].id===d?0:Math.hypot(X1.x,X1.y)*(n1.showing(i1)?0.8:1);if(g2<0.9&&g2<i2)i2=g2,F8=i1}n1.update(F8);let P8=performance.now(),G8=new Set(W1);for(let i1 of o)o1[i1]=P8;let l8=[...e1.keys()].filter((i1)=>!r2.has(i1)&&!A1.has(i1)).sort((i1,g2)=>G8.has(g2)-G8.has(i1)||o1[g2]-o1[i1]),o8=0,p2=A2*(Q8.tier==="low"?0.6:1);for(let i1 of l8)if((o8+=P2(i1))>p2)V2(i1);J2.makeScale(0.7407407407407407,0.7407407407407407,1),B2.setFromProjectionMatrix(J2.multiply(O1));for(let[i1,g2]of e1){let X8=r2.has(i1)||a.intersectsBox(U2[i1])?0:B2.intersectsBox(U2[i1])?2:1;R1(i1,r2.has(i1),X8),g2.visible=(r2.has(i1)||B[i1]>0)&&!n1.showing(i1)}G2()},inspect(U){let T=K.findIndex((y)=>y.id===U);return{index:T,replaced:H1.has(T),mask:B[T],near:e1.has(T),nearVisible:e1.get(T)?.visible,parts:n1.showing(T),partMeshes:n1.meshes().length,desired:o.includes(T),ahead:W1.includes(T),pending:[...i]}},debugLevel(U){for(let[T,y]of e1)B[T]=U===null?e.has(T)?255:0:U,y.visible=B[T]>0&&!n1.showing(T);A1.clear(),M.needsUpdate=!0,p(),X()},streaming(){let U=(T)=>[...T].map((y)=>K[y].id);return{atlas:C?"full":b.faceReady.value>0?"preview":"none",desired:U(o),ahead:U(W1),near:U(e1.keys()),pending:U(i),failed:U(F1),triangles:o.reduce((T,y)=>T+P2(y),0),inView:K.map((T,y)=>[T.id,b1.intersectsBox(U2[y]),a.intersectsBox(U2[y]),Math.round(H[y]*f1[1].clientHeight/f1[2]),P2(y),B[y],H1.has(y),T.file,T.bounds.map((d)=>Math.round(d))]).filter((T)=>T[2]).map((T)=>T.join("|"))}},level(U){let T=K.findIndex((y)=>y.id===U);if(T<0||H1.has(T)||A1.has(T)||n1.showing(T)||n1.requested()===T)return null;return B[T]===255&&e1.get(T)?.visible?"near":B[T]===0?"far":null},yieldTo(U){let T=K.findIndex((y)=>y.id===U);if(T<0||F2.has(T))return;F2.add(T),Z1()},replace(U,T,y=0){let d=K.findIndex((w1)=>w1.id===U);if(d<0)return!1;F2.delete(d);let C1=T&&y?D1.level(U):null;if(C1){if(H1.add(d),o=o.filter((w1)=>w1!==d),e.delete(d),C1==="far")V2(d);if(C1==="near")N1(d,!0),A1.set(d,{from:255,to:0,start:performance.now(),duration:y,done:()=>{if(H1.has(d))V2(d),B[d]=255,M.needsUpdate=!0,p()}});else A1.set(d,{from:0,to:255,start:performance.now(),duration:y,done:()=>{if(H1.has(d))N1(d,!0),p()}});if(p(),!T1)T1=requestAnimationFrame(K2);return X(),Z1(),!0}if(T){if(H1.add(d),A1.delete(d),o=o.filter((w1)=>w1!==d),e.delete(d),V2(d),B[d]=255,n1.showing(d)||n1.requested()===d)n1.update(null);N1(d,!0)}else H1.delete(d),A1.delete(d),B[d]=0,N1(d,!1);return M.needsUpdate=!0,p(),X(),Z1(),!0},clip(U,T,y){let d=K.findIndex((C1)=>C1.id===U);if(d<0)return!1;if(Z2=Z2.filter((C1)=>C1.owner!==d||!T.includes(C1.box)),y)for(let C1 of T)Z2.push({owner:d,box:C1});if(Z2.length>8)console.warn("Too many clip boxes",Z2.length);return Z2.slice(0,8).forEach((C1,w1)=>{b.clipLo.value[w1].fromArray(C1.box,0),b.clipHi.value[w1].fromArray(C1.box,3),b.clipOwner.value[w1]=C1.owner}),b.clipCount.value=Math.min(8,Z2.length),V1(d),p(),X(),!0},pick(U){let T=U.intersectObjects([...e1.values()].filter((y)=>y.visible).concat(n1.meshes(),$2),!1);for(let y of T){let d=y.object.geometry.getAttribute("owner").getX(y.face.a);if((y.object===v1||$2.includes(y.object))&&B[d])continue;return{id:K[d].id,distance:y.distance}}}};return D1}function v6($,J,X,N,_){let Y=Math.ceil(2*N/1.5),V=J-N,Q=X-N,W=new Float32Array(Y*Y).fill(-1e4),D=new Float32Array(Y*Y).fill(-1e4),O=new Float32Array(Y*Y).fill(1e4),K=(B,M)=>[Math.floor((B-V)/1.5),Math.floor((M-Q)/1.5)],I=(B,M,q,L,z,G)=>{let[F,k]=K(B,M),[R,A]=K(q,L);for(let S=Math.max(0,k);S<=Math.min(Y-1,A);S++)for(let c=Math.max(0,F);c<=Math.min(Y-1,R);c++){if(G&&!G(V+(c+0.5)*1.5,Q+(S+0.5)*1.5))continue;let b=S*Y+c;if(z>W[b])W[b]=z}};for(let{position:B,owner:M,models:q}of $.meshes){let L=new Uint8Array(q.length);q.forEach((z,G)=>{if(_.has(z.id))L[G]=1});for(let z=0;z+8<B.length;z+=9){let G=B[z],F=B[z+2],k=B[z+3],R=B[z+5],A=B[z+6],S=B[z+8],c=Math.min(G,k,A),b=Math.max(G,k,A),s=Math.min(F,R,S),M1=Math.max(F,R,S);if(b<V||c>V+Y*1.5||M1<Q||s>Q+Y*1.5)continue;if(L[M[z/3]])continue;let n=(k-G)*(S-F)-(A-G)*(R-F);if(Math.abs(n)<0.0001)continue;let h=Math.max(B[z+1],B[z+4],B[z+7]);if(b-c<1.5&&M1-s<1.5){I(c,s,b,M1,h);continue}let v=Math.sign(n);I(c,s,b,M1,h,(C,$1)=>v*((k-G)*($1-F)-(C-G)*(R-F))>=-0.6&&v*((A-k)*($1-R)-(C-k)*(S-R))>=-0.6&&v*((G-A)*($1-S)-(C-A)*(F-S))>=-0.6)}}for(let{id:B,bounds:M}of $.boxes||[]){if(_.has(B))continue;let q=(M[3]-M[0])*0.08,L=(M[5]-M[2])*0.08;I(M[0]+q,M[2]+L,M[3]-q,M[5]-L,M[4])}for(let[B,M,q,L,z]of $.trees||[]){if(Math.abs(B-J)>N+z||Math.abs(M-X)>N+z)continue;let[G,F]=K(B-z,M-z),[k,R]=K(B+z,M+z);for(let A=Math.max(0,F);A<=Math.min(Y-1,R);A++)for(let S=Math.max(0,G);S<=Math.min(Y-1,k);S++){let c=V+(S+0.5)*1.5-B,b=Q+(A+0.5)*1.5-M;if(c*c+b*b>z*z)continue;let s=A*Y+S;D[s]=Math.max(D[s],q),O[s]=Math.min(O[s],L)}}return{n:Y,x0:V,z0:Q,solid:W,crown:D,crownLow:O}}function S3($,J,X,N,_=!0,Y=null){let V=Math.PI/180,Q=Math.cos(N*V),W=[Math.sin(X*V)*Q,Math.sin(N*V),Math.cos(X*V)*Q],[D,O,K,I,B,M]=J,q=Math.max(1,B-O),L=[],z=(n,h,v,C,$1,K1)=>{let U1=n*W[0]+h*W[2];if(U1<0.12)return;for(let I1=0;I1<5;I1++)for(let[B1,q1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let u=(I1+0.5)/5,Q1=Math.min(1.5,q*0.3);L.push([v+($1-v)*u+n*0.6,O+Q1+(q-Q1)*B1*0.9,C+(K1-C)*u+h*0.6,U1*q1])}};z(0,1,D,M,I,M),z(0,-1,D,K,I,K),z(1,0,I,K,I,M),z(-1,0,D,K,D,M);for(let n=0;n<3;n++)for(let h=0;h<3;h++)L.push([D+(I-D)*(n+0.5)/3,B+0.3,K+(M-K)*(h+0.5)/3,0.35]);if(Y)for(let n of[-3,0,3])for(let h of[1.2,3.5,Math.min(q,8)]){let v=Y[0]+W[2]*n+W[0]*0.8,C=Y[1]-W[0]*n+W[2]*0.8;L.push([v,O+h,C,3])}let{n:G,x0:F,z0:k,solid:R,crown:A,crownLow:S}=$,c=-1e4;for(let n=0;n<R.length;n++){if(R[n]>c)c=R[n];if(A[n]>c)c=A[n]}let b=1.0499999999999998/Math.max(0.2,Math.hypot(W[0],W[2])),s=0,M1=0;for(let[n,h,v,C]of L){let $1=0;for(let K1=b;;K1+=b){let U1=n+W[0]*K1,I1=h+W[1]*K1,B1=v+W[2]*K1;if(I1>c)break;let q1=Math.floor((U1-F)/1.5),u=Math.floor((B1-k)/1.5);if(q1<0||u<0||q1>=G||u>=G)break;let Q1=u*G+q1;if(I1<R[Q1]+2){$1=1;break}if(_&&I1<A[Q1]&&I1>S[Q1]){if($1+=0.3,$1>=1){$1=1;break}}}s+=$1*C,M1+=C}return M1?s/M1:0}var $0=35,J0=20,h0=14,p0=24;function x6($,J,X,N,{turn:_=!0,maxPitch:Y=$0,turnLimit:V=45,trees:Q=!0,entrance:W=null}={}){let D=_?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((I)=>Math.abs(I)<=V):[0],O=[N];for(let I=Math.ceil((N+1)/5)*5;I<=Y;I+=5)O.push(I);let K={azimuth:X,pitch:N,hidden:S3($,J,X,N,Q,W),cost:0};if(K.cost=K.hidden,K.hidden<0.08)return K;for(let I of D)for(let B of O){if(!I&&B===N)continue;let M=S3($,J,X+I,B,Q,W),q=M+0.0045*Math.abs(I)+0.006*(B-N);if(q<K.cost)K={azimuth:X+I,pitch:B,hidden:M,cost:q}}return K}function g6($,J,X,{entrance:N=null,aspect:_=1,free:Y=1,shift:V=0,low:Q=0.22,extent:W=0,least:D=22,wall:O=0,roof:K=1,over:I=K}={}){let B=J*Math.PI/180,M=X*Math.PI/180,q=Math.sin(B),L=Math.cos(B),z=Math.cos(B),G=-Math.sin(B),F=($[0]+$[3])/2,k=($[2]+$[5])/2,R=($[3]-$[0])/2,A=($[5]-$[2])/2,S=F,c=k;if(N)[S,c]=N;else if(Math.max(R,A)>10.5){let k1=0.92*Math.min(Math.abs(q)>0.001?R/Math.abs(q):1e9,Math.abs(L)>0.001?A/Math.abs(L):1e9);S=F+q*k1,c=k+L*k1}let b=0,s=0,M1=0;for(let k1 of[$[0],$[3]])for(let h1 of[$[2],$[5]])for(let H2 of[$[1],$[4]]){let Y2=k1-S,p=h1-c,g=Y2*z+p*G;b=Math.min(b,g),s=Math.max(s,g),M1=Math.max(M1,-(Y2*q+p*L)*Math.sin(M)+(H2-$[1])*Math.cos(M))}let h=1.08*Math.min(s-b,N?90:1e9)/Math.max(_,0.8),v=M1/((0.47+Q)*Y),C=W||Math.max(D,h,Math.min(v,1.5*Math.max(h,40)*Math.max(1,0.75/Y))),$1=(O||$[4]-$[1])*Math.cos(M),K1=Math.max(0,M1-$1),U1=V-Q*Y,I1=(k1)=>Math.max(0,(0.5-U1)*k1-$1)/k1,q1=[((k1)=>Math.min(K1/k1,I1(k1)))(C),I1(C)];if(q1[0]>I){if(C=Math.max(D,Math.min(C,$1/Math.max(0.05,0.5-U1-K))),I1(C)>K)U1=Math.min(V+0.08,0.5-K-$1/C)}let u=C*_,Q1=Math.max(-u/6,Math.min(u/6,(b+s)/2)),_1=-U1*C/Math.max(0.2,Math.sin(M));return{target:[S-q*_1+z*Q1,$[1],c-L*_1+G*Q1],extent:C,entrance:[S,c],width:s-b,roof:[...q1,I1(C)]}}import*as o2 from"three";function f6([$,J,X,N,_,Y],V){let Q=-N,W=X,D=V($,J),O=_/2,K=Math.max(2,Math.round(_/3.6)),I=[];for(let B=0;B<=K;B++){let M=-O+0.15+(_-0.3)*B/K;for(let q of[-1,1]){let L=q*(Y/2-0.25),z=$+X*M+Q*L,G=J+N*M+W*L;I.push([z,Math.min(D,V(z,G)-0.03),G,M,L])}}return I}var b6={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},j3=48,V3=0.9,Z0=1.12,N4=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],y6=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],W4=[0.25,0.2,0.06,0.24,0.28,0.1],m0={...x1,bikeExtras:{value:1},bikeScale:{value:0.05}},M4=`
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
}`,U4=`
${Y8}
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
}`;function G4(){let $=[],J=[],X=[],N=[];function _(B,M,q,L,z,G,F){let k=[B,M,q,L];for(let R of[0,1,2,0,2,3])$.push(...k[R]),J.push(...z),N.push(G),X.push(...F?F[R]:[0,0])}_([-V3,0,0],[V3,0,0],[V3,Z0,0],[-V3,Z0,0],[0,0,1],0,[[-V3,0],[V3,0],[V3,Z0],[-V3,Z0]]);let Y=0.31,V=1.01;_([Y-0.02,V,-0.28],[Y+0.02,V,-0.28],[Y+0.02,V,0.28],[Y-0.02,V,0.28],[0,1,0],1),_([Y+0.02,V-0.025,-0.28],[Y+0.02,V-0.025,0.28],[Y+0.02,V+0.005,0.28],[Y+0.02,V+0.005,-0.28],[1,0,0],1),_([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let Q=0.47,W=0.79,D=0.8,O=0.99,K=0.17;_([Q,D,-K],[W,D,-K],[W,O,-K],[Q,O,-K],[0,0,-1],3),_([W,D,K],[Q,D,K],[Q,O,K],[W,O,K],[0,0,1],3),_([W,D,-K],[W,D,K],[W,O,K],[W,O,-K],[1,0,0],3),_([Q,D,K],[Q,D,-K],[Q,O,-K],[Q,O,K],[-1,0,0],3),_([Q,D,-K],[Q,D,K],[W,D,K],[W,D,-K],[0,1,0],3);let I=new o2.InstancedBufferGeometry;return I.setAttribute("position",new o2.Float32BufferAttribute($,3)),I.setAttribute("normal",new o2.Float32BufferAttribute(J,3)),I.setAttribute("uv",new o2.Float32BufferAttribute(X,2)),I.setAttribute("part",new o2.Float32BufferAttribute(N,1)),I}function D4($,J){let X=[],N=[],_=[],Y=[0.3,0.72,0.74],V=[0.17,0.55,0.47];for(let[W,D,O,K,I,B]of $){let M=-K,q=O,L=J(W,D),F=(n,h,v)=>[W+O*n+M*h,L+v,D+K*n+q*h],k=(n)=>2.3+0.55*Math.cos(Math.PI*n/B),R=(n,h,v,C)=>{let $1=[h[0]-n[0],h[1]-n[1],h[2]-n[2]],K1=[v[0]-n[0],v[1]-n[1],v[2]-n[2]],U1=[$1[1]*K1[2]-$1[2]*K1[1],$1[2]*K1[0]-$1[0]*K1[2],$1[0]*K1[1]-$1[1]*K1[0]],I1=Math.hypot(...U1)||1;if(U1[1]<0)U1.forEach((B1,q1)=>U1[q1]=-U1[q1]);for(let B1 of[n,h,v])X.push(...B1),N.push(...C),_.push(U1[0]/I1,U1[1]/I1,U1[2]/I1)},A=(n,h,v,C,$1)=>{R(n,h,v,$1),R(n,v,C,$1)},S=I/2,c=6,b=[...Array(7)].map((n,h)=>-B/2+B*h/6);for(let n=0;n<6;n++){let[h,v]=[b[n],b[n+1]];A(F(-S,h,k(h)),F(S,h,k(h)),F(S,v,k(v)),F(-S,v,k(v)),Y)}let s=Math.max(2,Math.round(I/3.6)),M1=f6([W,D,O,K,I,B],J);for(let n=0;n<=s;n++){let h=-S+0.15+(I-0.3)*n/s;for(let v of[0,1]){let[,C,,,$1]=M1[2*n+v],K1=C-L;A(F(h-0.045,$1,K1),F(h+0.045,$1,K1),F(h+0.045,$1,k($1)),F(h-0.045,$1,k($1)),V),A(F(h,$1-0.045,K1),F(h,$1+0.045,K1),F(h,$1+0.045,k($1)),F(h,$1-0.045,k($1)),V)}for(let v=0;v<6;v++){let[C,$1]=[b[v],b[v+1]];A(F(h-0.04,C,k(C)-0.12),F(h+0.04,C,k(C)-0.12),F(h+0.04,$1,k($1)-0.12),F(h-0.04,$1,k($1)-0.12),V)}}for(let n of[-1,1]){let h=n*(B/2-0.25);A(F(-S,h,k(h)-0.2),F(S,h,k(h)-0.2),F(S,h,k(h)-0.02),F(-S,h,k(h)-0.02),V)}}let Q=new o2.BufferGeometry;return Q.setAttribute("position",new o2.Float32BufferAttribute(X,3)),Q.setAttribute("color",new o2.Float32BufferAttribute(N,3)),Q.setAttribute("normal",new o2.Float32BufferAttribute(_,3)),Q.computeBoundingSphere(),Q}var I4=()=>new o2.ShaderMaterial({uniforms:x1,vertexColors:!0,side:o2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${Y8}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function K0($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function u6($,J,X,N){let _=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",Y=new o2.Group;Y.name="street-life",$.add(Y);let V=null,Q=!1,W=null,D=null,O=null,K=null,I=!1,B=null,M="",q=()=>_?null:b6[Q8.tier];function L(){if(Q||V||!q())return;Q=!0,fetch("art/environment/street-life.json").then((R)=>{if(!R.ok)throw Error("street-life");return R.json()}).then((R)=>{if(V=R,z(),B)k(...B)}).catch((R)=>{Q=!1,console.warn("Street life",R)})}function z(){let R=[],A=[],S=[],c=[],b=[];for(let[v,C,$1,K1,U1,I1,B1,q1,u]of V.rows){let Q1=W4[I1]??0.25;for(let _1=0;_1<U1;_1++){let k1=K0(q1*31.7+_1*7.13+v*0.01);if(k1>B1)continue;let h1=K0(k1*91.3+_1),H2=K0(h1*57.1+q1),Y2=v+$1*_1*V.pitch+(H2-0.5)*0.08,p=C+K1*_1*V.pitch,g=u+(h1-0.5)*0.32+(H2<0.08?Math.PI:0),m=(h1-0.5)*0.24,S1=Y2+Math.cos(u)*m,G1=p+Math.sin(u)*m;R.push(S1),A.push(G1),S.push(X(S1,G1)),c.push(g);let a1=K0(q1*3.1+Math.floor(_1/6)*17.7),N2=a1<Q1,t1=N2?N4[Math.floor(a1/Q1*3)%3]:y6[Math.floor(h1*y6.length*0.999)];b.push(Math.round(t1[0]*255),Math.round(t1[1]*255),Math.round(t1[2]*255),N2||h1>0.62?255:0)}}W={px:Float32Array.from(R),pz:Float32Array.from(A),py:Float32Array.from(S),yaw:Float32Array.from(c),colour:Uint8Array.from(b),count:R.length},D=new Map;for(let v=0;v<W.count;v++){let C=Math.floor(W.px[v]/j3)+","+Math.floor(W.pz[v]/j3);if(!D.has(C))D.set(C,[]);D.get(C).push(v)}let s=G4(),M1=b6.high.count,n=new o2.InstancedBufferAttribute(new Float32Array(M1*4),4),h=new o2.InstancedBufferAttribute(new Uint8Array(M1*4),4,!0);if(n.setUsage(o2.DynamicDrawUsage),h.setUsage(o2.DynamicDrawUsage),s.setAttribute("iPose",n),s.setAttribute("iColor",h),s.instanceCount=0,O=new o2.Mesh(s,new o2.ShaderMaterial({uniforms:m0,vertexShader:M4,fragmentShader:U4,side:o2.DoubleSide})),O.frustumCulled=!1,O.visible=!1,Y.add(O),V.sheds.length)K=new o2.Mesh(D4(V.sheds,X),I4()),K.layers.enable(2),Y.add(K);F()}function G(R){if(!V||I===R)return;I=R;for(let A of V.hide)for(let S of J)if(S.architecture?.replace(A,R))break}function F(){let R=q();if(K)K.visible=!!R;if(G(!!R),!R&&O)O.visible=!1;M="",N()}function k(R,A){B=[R.clone(),A];let S=q();if(!S){if(O?.visible)O.visible=!1,N();return}if(!V){L();return}let c=A/Math.max(320,innerHeight);if(m0.bikeScale.value=c,A>S.span||c>0.12){if(O.visible)O.visible=!1,N();return}m0.bikeExtras.value=S.extras&&A<260?1:0;let b=A*1.35+20,s=b*0.2,M1=[Math.round(R.x/s),Math.round(R.z/s),Math.round(Math.log2(A)*4),S.count].join("/");if(M1===M){if(!O.visible)O.visible=!0,N();return}M=M1;let n=[],h=Math.floor((R.x-b)/j3),v=Math.floor((R.x+b)/j3),C=Math.floor((R.z-b)/j3),$1=Math.floor((R.z+b)/j3);for(let q1=h;q1<=v;q1++)for(let u=C;u<=$1;u++){let Q1=D.get(q1+","+u);if(!Q1)continue;for(let _1 of Q1){let k1=Math.hypot(W.px[_1]-R.x,W.pz[_1]-R.z);if(k1<b)n.push(k1,_1)}}let K1=[];for(let q1=0;q1<n.length;q1+=2)K1.push(q1);if(K1.length>S.count)K1=K1.sort((q1,u)=>n[q1]-n[u]).slice(0,S.count);let U1=O.geometry,I1=U1.attributes.iPose,B1=U1.attributes.iColor;K1.forEach((q1,u)=>{let Q1=n[q1+1];I1.array.set([W.px[Q1],W.py[Q1],W.pz[Q1],W.yaw[Q1]],u*4),B1.array.set(W.colour.subarray(Q1*4,Q1*4+4),u*4)}),U1.instanceCount=K1.length,I1.clearUpdateRanges(),B1.clearUpdateRanges(),I1.addUpdateRange(0,K1.length*4),B1.addUpdateRange(0,K1.length*4),I1.needsUpdate=B1.needsUpdate=!0,O.visible=K1.length>0,N()}return U8(()=>{if(V)F();else L();if(B)k(...B)}),L(),{group:Y,update:k,stats:()=>({loaded:!!V,bikes:W?.count||0,shown:O?.visible?O.geometry.instanceCount:0,sheds:V?.sheds.length||0})}}async function ZJ($,J,X,N){let _=()=>$.isConnected,Y=(Z)=>$.querySelector("#"+Z),V=Y("orbit-status"),Q=Y("view"),W=Y("view")?.querySelector(".sky-wash"),D=Y("orbit-canvas"),O=Y("place"),K=E2.MathUtils.clamp,I=E2.MathUtils.degToRad,B=E2.MathUtils.radToDeg,M={clientWidth:0,clientHeight:0};function q(){M.clientWidth=Q.clientWidth,M.clientHeight=Q.clientHeight}q();let L=new URLSearchParams(location.search).get("pixel")==="1",z=window.CAMPUS,G=new Map([...window.PKU_BUILDINGS,...z.landscapes,...z.places].map((Z)=>[Z.id,Z])),F=new E2.Raycaster,k=new E2.Vector2,R;function A(Z){X?.(!1,Z)}let S=(Z)=>T8(Z,{tries:2,onRetry:(j,l)=>console.warn("Retrying map data",l,j?.message||j)}),c=d2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:I8}),b=[y0("art/3d/",c),S(()=>E0()),d2("data/heritage-trees.json",{fetcher:I8}),d2("data/map-names.json",{fetcher:I8}),S(()=>E0("art/tsinghua/")),y0("art/tsinghua/",x3("catalog")),x3("places"),d2("art/environment/scene.json?v=20261203s",{fetcher:I8}),d2("art/environment/water-tiles.json",{fetcher:I8}),S(()=>$6())],s=0,[M1,n,h,v,C,$1,K1,U1,I1,B1]=await Promise.all(b.map((Z)=>Z.then((j)=>{return N?.(30+Math.round(36*++s/b.length),"正在载入地形与道路"),j})));Promise.all([M1.geometry,$1.geometry]).then(R5);let q1=M1.catalog,u=$1.catalog,Q1=(Z,j)=>Z>=n.info.bounds[0]&&j>=n.info.bounds[1]&&Z<=n.info.bounds[2]&&j<=n.info.bounds[3],_1={...n,info:{...n.info,labels:[...n.info.labels,...C.info.labels]},height:(Z,j)=>Q1(Z,j)?n.height(Z,j):C.height(Z,j),set:(Z,j)=>{n.set(Z,j),C.set(Z,j)}},k1=new Set(u.models.filter((Z)=>Z.outside).map((Z)=>Z.id));for(let Z of K1)if(!G.has(Z.id)&&!k1.has(Z.id))G.set(Z.id,{...Z,campus:"thu"});for(let Z of v){let j=G.get(Z.id);G.set(Z.id,{...j,...Z,name:Z.guide?Z.name:j?.name||Z.name,aliases:[...new Set([...Z.aliases||[],Z.name,j?.name].filter(Boolean))]})}s6(G),G.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let h1={...i6,...n6(q1)};q1.models=q1.models.filter((Z)=>!h1[Z.id]);for(let Z of Object.keys(h1))G.delete(Z);for(let[Z,j]of[[q1,n],[u,C]])for(let l of Z.models){let j1=Z5(l,j);l.origin[1]+=j1,l.bounds[1]+=j1,l.bounds[4]+=j1}try{R=await T8(()=>new E2.WebGLRenderer({canvas:D,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Z){throw Object.assign(Error("WebGL initialization failed",{cause:Z}),{code:"graphics"})}m6(R.getContext());let H2=L&&new URLSearchParams(location.search).get("bake")==="1";if(H2)for(let Z of P3)Object.assign(y2(Z),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(H2)X0("high","override");R.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let Y2=new E2.WebGLRenderTarget(1,1);j5((Z)=>{let j=R.getRenderTarget();R.setRenderTarget(Y2);try{return R.compileAsync(Z,g,p)}finally{R.setRenderTarget(j)}});let p=new E2.Scene;p.background=new E2.Color(15197654);let g=new E2.OrthographicCamera(-100,100,100,-100,0.1,1e4),m=new T0(g,D);function S1(Z){m.mouseButtons.LEFT=Z?E2.MOUSE.ROTATE:E2.MOUSE.PAN,m.mouseButtons.RIGHT=E2.MOUSE.ROTATE,Y("pan-mode").setAttribute("aria-pressed",String(!Z)),Y("rotate-mode").setAttribute("aria-pressed",String(Z));let j=L?"拖动平移":Z?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",l=L?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";Q.setAttribute("aria-label",(L?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?l:j+"。滚轮缩放。")),$.querySelector(".hint").textContent=j+"　/　滚轮缩放　/　点击建筑定位"}Y("pan-mode").onclick=()=>S1(!1),Y("rotate-mode").onclick=()=>S1(!0),S1(!1),m.minPolarAngle=I(25),m.maxPolarAngle=I(70),m.screenSpacePanning=!1,m.enableDamping=!1,m.rotateSpeed=0.65,m.zoomSpeed=1.05,m.zoomToCursor=!0;let G1=new Map([...q1.models,...u.models].map((Z)=>[Z.id,Z]));for(let Z of G.values()){let j=Z.members?.map((l)=>G1.get(l)).filter(Boolean);if(j?.length)Z.bounds=[0,1,2].map((l)=>Math.min(...j.map((j1)=>j1.bounds[l]))).concat([3,4,5].map((l)=>Math.max(...j.map((j1)=>j1.bounds[l]))))}for(let Z of q1.models)if(!G.has(Z.id))G.set(Z.id,{id:Z.id,name:d6,district:"建筑",unlisted:!0});let a1=new Intl.Collator("zh-CN",{numeric:!0}),N2=new Set(z.places.map((Z)=>Z.id)),t1=new Map;for(let Z of[...G.values()].filter((j)=>!j.unlisted).sort((j,l)=>a1.compare(j.name,l.name))){let j=N2.has(Z.id)?"校园地标":Z.district||"建筑";if(!t1.has(j)){let l=document.createElement("optgroup");l.label=j,t1.set(j,l)}t1.get(j).append(new Option(Z.name,Z.id))}if(t1.has("校园地标"))O.append(t1.get("校园地标"));for(let[Z,j]of t1)if(Z!=="校园地标")O.append(j);let Q2=!1,$2=null,e1=0,W2=0,X1,O1,a="",b1=!1,B2,J2,M2,L2,U2,H,P=Y("place-card"),r=(Z,j)=>[39.992-j/111034.48,116.304+Z/85403.82];function J1(Z){let j=G.get(Z),l=G1.get(Z);if(l)return[l.origin[0],l.origin[2]];if(j?.bounds)return[(j.bounds[0]+j.bounds[3])/2,(j.bounds[2]+j.bounds[5])/2];if(j?.point)return j.point;let j1=v1.anchor(j);return[j1.x,j1.z]}function i(Z){let j=G.get(Z);if(!j){P.hidden=!0;return}let l=j.campus==="thu"||(j.district||"").startsWith("清华")?"清华大学":"北京大学",j1=N2.has(j.id)?"校园地标":j.district||"建筑";Y("place-kicker").textContent=j1.includes("清华")||j1.includes("北大")||j1==="校园地标"?j1+" · "+l:l+" · "+j1,Y("place-name").textContent=j.name;let g1=o6(j,a6(j.name,j.aliases)),c1=Y("place-note");c1.textContent=g1,c1.hidden=!g1;let[u1,b2]=r(...J1(Z));P.dataset.coords=u1.toFixed(5)+", "+b2.toFixed(5);let u2=Y("place-copy");u2.lastChild.textContent="复制坐标",u2.title=P.dataset.coords,P.hidden=!1}function o(Z){if(O.value=Z,O.selectedIndex<0)O.value=""}function W1(Z){if(Z===a&&P.hidden===!Z)return;if(a=Z,o(Z),i(Z),Z&&!G.get(Z)?.unlisted)E1(Z)}function F1(){try{let Z=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(Z)?Z.filter((j)=>typeof j==="string"):[]}catch{return[]}}function E1(Z){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([Z,...F1().filter((j)=>j!==Z)].slice(0,5)))}catch{}}Y("place-close").onclick=()=>{W1(""),n2(),d1(),clearTimeout(O1),O1=setTimeout(r1,100)},Y("place-locate").onclick=()=>{if(a)D1(a)},Y("place-sun").onclick=()=>{let Z=Y("env-button");if(Z.getAttribute("aria-expanded")!=="true")Z.click()},Y("place-copy").onclick=async()=>{let Z=Y("place-copy"),j=Z.lastChild;try{await navigator.clipboard.writeText(P.dataset.coords),j.textContent="已复制"}catch{j.textContent=P.dataset.coords}clearTimeout(Z._reset),Z._reset=setTimeout(()=>{j.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(P.hidden?0:P.offsetHeight)+"px")}).observe(P);let m1=new E2.Group;p.add(m1);let o1=M5(R),H1=U5(R.getContext()),Z2=f0(p,[...n.info.trees,...C.info.trees,...U1.extraTrees||[],...U1.streetTrees||[],...U1.avenueTrees||[]],d1,_1.height,U1.forms,()=>F2.invalidate(),Q8.tier==="low"?new Set(U1.streetTrees||[]):new Set,U1.hedges||[]),F2=m5(p,R,Z2,U1,_1.height,d1,()=>{clearTimeout(O1),O1=setTimeout(r1,180)},Y,_),P1={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Z)=>L2?.top(Z)},v1=Z6(G,G1,N2,_1,D1,Y("pins"),D,[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")]),D2=()=>200/g.zoom,E=B5(R,I1,d1),w=c6({onLost(){if(delete D.dataset.ready,cancelAnimationFrame(e1),e1=0,E.stop(),Q8.source!=="override"){let Z=P3.indexOf(Q8.tier);if(Z>0)X0(P3[Z-1],"recovery")}A("context")},onRestored(){delete D.dataset.ready,o1.invalidate(),F2.invalidate(),d1()},onGiveUp:()=>A("graphics")});if(H2)window.__bake={look:(Z,j,l)=>l2(new E2.Vector3(Z,0,j),45,30,l),ready:()=>b1&&Boolean(D.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:R,scene:p,camera:g,controls:m,env:F2,frames:o1,drawScene:(Z)=>f(Z),render:()=>n1(),motion:(Z)=>{V2=Z}};for(let Z of["input","change"])$.addEventListener(Z,()=>o1.invalidate(),!0);function f(Z){let j=D2(),l=j>900,{farDetail:j1}=y2(),g1=l&&(j1===0||j>1500&&j1<2),c1=!g1?1:j1===0&&j>1500?4:2;n.merge(l,c1),C.merge(l,c1),Z2.coarse(g1),M2?.setWide(l),H?.setWide(l),B2?.setWide(l),J2?.setWide(l),F2.focus(m.target,g);let u1=j>=350;if(u1)B2?.shadowPass(!0),J2?.shadowPass(!0);try{F2.renderShadow(o1.damageDraw)}finally{if(u1)B2?.shadowPass(!1),J2?.shadowPass(!1)}R.render(p,Z)}function x(){if(b1&&Q2&&_()&&!e1)W2=performance.now(),e1=requestAnimationFrame(n1)}let t=0,N1=null,L1=null,V1=0,e=0,T1=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],f1=new Uint8Array(4096),A1=new Map,p1=0;function K2(){let Z=R.getContext();if(!Z||R.getRenderTarget()||N1||typeof Z.fenceSync!=="function"||Z.isContextLost())return;if(H3()){if(!p1)p1=setTimeout(function c1(){if(p1=H3()?setTimeout(c1,1000):0,!p1)x()},1000);return}if(L1!==Z)L1=Z,A1.clear();let j=D.getBoundingClientRect(),l=R.getPixelRatio(),j1=[];try{for(let c1 of T1){let u1=c1.getBoundingClientRect();if(!u1.width||u1.bottom<j.top||u1.top>j.bottom||u1.right<j.left||u1.left>j.right)continue;let b2=Math.min(32,Math.max(1,Math.round(u1.width*l))),u2=Math.min(32,Math.max(1,Math.round(u1.height*l))),k2=Math.round((u1.left-j.left+u1.width/2)*l-b2/2),w2=Math.round((j.bottom-u1.bottom+u1.height/2)*l-u2/2),C2=A1.get(c1);if(!C2)C2=Z.createBuffer(),A1.set(c1,C2),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,C2),Z.bufferData(Z.PIXEL_PACK_BUFFER,f1.byteLength,Z.STREAM_READ);else Z.bindBuffer(Z.PIXEL_PACK_BUFFER,C2);Z.readPixels(Math.max(0,k2),Math.max(0,w2),b2,u2,Z.RGBA,Z.UNSIGNED_BYTE,0),j1.push({surface:c1,buffer:C2,w:b2,h:u2})}}catch{return}finally{Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null)}if(!j1.length)return;let g1=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);Z.flush(),N1={gl:Z,sync:g1,jobs:j1,at:performance.now()},setTimeout(R1,40)}function R1(){let{gl:Z,sync:j,jobs:l,at:j1}=N1,g1=performance.now();if(Z.isContextLost()||Z!==R.getContext()){N1=null;return}if(Z.getSyncParameter(j,Z.SYNC_STATUS)!==Z.SIGNALED){if(g1-j1>W0)V1=g1+8000,U0(8000);setTimeout(R1,100);return}if((g1<V1||H3())&&g1-e<500){setTimeout(R1,250);return}Z.deleteSync(j),N1=null;let c1=performance.now();try{for(let{surface:u1,buffer:b2,w:u2,h:k2}of l){Z.bindBuffer(Z.PIXEL_PACK_BUFFER,b2),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,f1,0,u2*k2*4);let w2=0,C2=0,H8=0;for(let k8=0;k8<u2*k2*4;k8+=16){let N8=(f1[k8]*0.299+f1[k8+1]*0.587+f1[k8+2]*0.114)/255;w2+=N8,C2+=N8*N8,H8++}let $8=w2/H8,J8=Math.sqrt(Math.max(0,C2/H8-$8*$8)),C8=$8<0.64&&($8>0.1||J8>0.06);if(window.__orbit)(window.__orbit.chrome??={})[u1.className.split(" ")[0]]={mean:+$8.toFixed(3),sd:+J8.toFixed(3),dense:C8};if(u1.dataset.backdrop==="dense"!==C8)if(C8)u1.dataset.backdrop="dense";else delete u1.dataset.backdrop}}catch{}finally{Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null)}if(performance.now()-c1>50)V1=performance.now()+8000,U0(8000)}function d1(){o1.invalidate(),x()}d1.damage=(Z)=>{o1.damage(Z),x()};function n1(){if(e1&&!H2&&_()&&H1.full()){let k2=performance.now()-W2;if(k2>W0)M0(k2);e1=requestAnimationFrame(n1);return}if(e1)M0(performance.now()-W2);if(e1=0,!_())return;if(!w.canDraw(R.getContext()))return;let Z=n.thematic,j=y2(),l=b1&&!H2&&Q8.tier!=="low"&&Z.envPhysical.value&&Z.water.value&&Z.envIce.value<0.5&&D2()<850&&E.eligible(g)?1-E2.MathUtils.smoothstep(D2(),600,850):0,j1=o1.capture(g,(k2)=>{_1.set("waterMask",!0),x1.envHeightMask.value=1;try{f(k2)}finally{_1.set("waterMask",!1),x1.envHeightMask.value=0}},1,j.msaa,l>0?E.reach(g):0,!H2&&Q8.tier!=="low"),g1=performance.now();if(e=g1,clearTimeout(G2),o1.scissored&&!H2)G2=setTimeout(()=>{if(!V2&&!e1&&_()&&o1.fill())x()},400);if(E.present(g,j1,l),j1.drawn)H1.push();if(P1.center=m.target,v1.render(g,Q,D2(),a,P1),!V2&&g1-t>280)t=g1,K2();if(!D.dataset.ready)D.dataset.ready="true",V.textContent="",X?.(!0),S5();if(P1.coordinates){let{x:k2,z:w2}=m.target,[C2,H8,$8,J8]=C.info.bounds,C8=k2>=C2&&k2<=$8&&w2>=H8&&w2<=J8;Y("ground-readout").textContent=(116.304+k2/85403.82).toFixed(5)+"° E　"+(39.992-w2/111034.48).toFixed(5)+"° N"+(C8?"　地形约 "+(_1.height(k2,w2)+_1.info.datum).toFixed(1)+" m":"")}let c1=B(m.getAzimuthalAngle()),u1=90-B(m.getPolarAngle()),b2=B(Math.atan2(Math.sin(I(c1)),Math.sin(I(u1))*Math.cos(I(c1))));Y("north").style.transform="rotate("+b2+"deg)";{let k2=Y("angle"),w2=Math.round(u1)+"°";if(k2.value!==w2)k2.value=w2,k2.setAttribute("aria-label","俯角 "+w2),k2.title="俯角 "+w2+"（视线与地面的夹角）"}let u2=L?"":(0.12+0.88*E2.MathUtils.smoothstep(D2(),220,1500)).toFixed(2);if(W&&W.style.opacity!==u2)W.style.opacity=u2;D.dataset.azimuth=c1.toFixed(2),D.dataset.pitch=u1.toFixed(2),D.dataset.span=D2().toFixed(2)}let V2=!1,R2,P2=0,G2=0;function j2(){if(!b1||!Q2||!_()||X1)return;X1=setTimeout(()=>{if(X1=0,!_())return;g.updateMatrixWorld();let Z=D2()/Math.max(1,M.clientHeight),j=(M.clientWidth+M.clientHeight)*Z;for(let l of[n,C])l.detail(Z,m.target,j);M2?.detail(Z),B2?.update(g,M,D2(),a),J2?.update(g,M,D2(),a),L2?.update(g,M,D2()),Z2.update(m.target,D2(),{azimuth:m.getAzimuthalAngle(),pitch:Math.PI/2-m.getPolarAngle(),aspect:g.right/g.top}),U2?.update(m.target,D2())},V2?150:85)}function r1(){if(!_())return;let Z=new URLSearchParams;if(F2.write(Z),a)Z.set("place",a);if(Q8.source==="override")Z.set("quality",Q8.tier);Z.set("at",[m.target.x,m.target.y,m.target.z].map((l)=>l.toFixed(1)).join(",")),Z.set("orbit",[B(m.getAzimuthalAngle()),90-B(m.getPolarAngle()),D2()].map((l)=>l.toFixed(1)).join(",")),history.replaceState(null,"","#"+Z),J?.();let j=Y("pixel-link");if(j.setAttribute("data-camera-link",""),j.href="index.html?pixel=1#"+Z,Y("atlas-link").href="pixel.html#"+Z,L)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Z}function n2(){if($2)$2=null,Z2.cut(null)}function f2(){if($2&&(a!==$2.id||D2()>320||Math.hypot(m.target.x-$2.tx,m.target.z-$2.tz)>45))n2();W5(g,m,C.info.bounds),x(),j2(),clearTimeout(O1),O1=setTimeout(r1,220)}m.addEventListener("change",f2);function l2(Z,j,l,j1,g1=20){m.maxPolarAngle=I(90-g1);let c1=I(L?45:j),u1=I(L?30:K(l,g1,65)),b2=3600;m.target.copy(Z),g.position.set(Z.x+b2*Math.sin(c1)*Math.cos(u1),Z.y+b2*Math.sin(u1),Z.z+b2*Math.cos(c1)*Math.cos(u1)),g.zoom=K(200/j1,m.minZoom,m.maxZoom),g.updateProjectionMatrix(),m.update(),f2()}let L8=new E2.Vector2;function x2(){if(!_())return;let{clientWidth:Z,clientHeight:j}=M,l=Z/j;g.left=-100*l,g.right=100*l,g.top=100,g.bottom=-100,m.minZoom=200/Math.max(5700,6000/l),m.maxZoom=50;let j1=y2(),g1=L?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,j1.maxDpr,Math.sqrt(j1.pixelBudget/(Z*j)));D.style.imageRendering=L?"pixelated":"auto";let c1=R.getSize(L8);if(R.getPixelRatio()!==g1||c1.x!==Z||c1.y!==j)R.setPixelRatio(g1),R.setSize(Z,j,!1);o1.invalidate(),g.updateProjectionMatrix(),f2()}m.addEventListener("start",()=>{if(clearTimeout(R2),V2)return;V2=!0,$.classList.add("manipulating"),L2?.motion(!0),F2.motion(!0)}),m.addEventListener("end",()=>{clearTimeout(R2),R2=setTimeout(()=>{if(V2=!1,$.classList.remove("manipulating"),L2?.motion(!1),F2.motion(!1),!_())return;j2(),x()},360)});let c2=null,e2=null,t2=null,h8=()=>{return c2??=[...n.info.trees,...C.info.trees,...U1.extraTrees||[],...U1.streetTrees||[],...U1.avenueTrees||[]].map(([,Z,j,l])=>{let j1=_1.height(Z,j);return[Z,j,j1+8.3*l,j1+2.6*l,3.4*l]}),e2??=Z3.flatMap((Z)=>Z.replaces.map((j)=>G1.get(j)).filter(Boolean).map((j)=>({id:j.id,bounds:j.bounds}))),{boxes:e2,trees:c2}},j8=null,e8=null;function K3(Z){if(j8)return j8[Z]||null;e8??=d2("data/building-fronts.json").then((j)=>{if(j8=j,t2&&a===t2.id&&t2.view?.equals(g.position)&&g.zoom===t2.zoom)D1(t2.id)},()=>{j8={}});return}function Z1(Z,j,l){if(!j||Q.clientWidth>=Q.clientHeight)return{};if(Z)return Z.roof?{roof:Z.roof,over:0,...Z.near?{least:Z.near}:{}}:{};return l<=p0+1?{roof:0.25,over:0.2}:{}}function D1(Z){if(Z==="thu/avenue"){s1("avenue");return}let j=G.get(Z),l=j?.bounds?j.members.map((N8)=>G1.get(N8)).filter(Boolean):null,j1=G1.get(Z)||(l?{bounds:j.bounds}:null);if(!j)return;W1(Z),t2=null,n2();let g1=Z3.find((N8)=>N8.place===Z&&N8.at),c1,u1;if(j1)u1=j1.bounds,c1=l?new E2.Vector3((u1[0]+u1[3])/2,u1[1],(u1[2]+u1[5])/2):new E2.Vector3(...j1.origin);else if(g1){let[N8,f8]=g1.at,n8=_1.height(N8,f8),q8=g1.radius;c1=new E2.Vector3(N8,n8+1,f8),u1=[N8-q8*0.7,n8,f8-q8*0.7,N8+q8*0.7,n8+Math.max(3,Math.min(10,q8*0.6)),f8+q8*0.7]}else c1=v1.anchor(j),u1=[c1.x-3,c1.y-0.5,c1.z-3,c1.x+3,c1.y+3,c1.z+3];let b2=Math.max(0.95,Q.clientWidth/Q.clientHeight),u2=Math.hypot(u1[3]-u1[0],u1[5]-u1[2]),k2=u1[4]-u1[1],w2=Math.max(22,1.24*u2/b2,1.2*(u2*0.48+k2*0.85));if(!j1&&!g1)w2=Z==="relation/21716245"?320:135;let C2=w0(Z)||(l?.length?w0(l[0].id):null);if(C2?.phone&&Q.clientWidth<Q.clientHeight)C2={...C2,...C2.phone};let H8=!C2&&j1&&!l?K3(Z):null,$8=C2?C2.azimuth:H8?H8[2]:j1||g1?0:B(m.getAzimuthalAngle()),J8=C2?C2.tilt:j1||g1?p0:Math.min(45,90-B(m.getPolarAngle())),C8=C2?.look||C2?.front||(H8?H8.slice(0,2):null);if(C2)w2=Math.max(w2,30);if(C2?.extent)w2=C2.extent;let k8=c1;if((j1||g1)&&!L){let N8=[B2?.surfaces(),J2?.surfaces()].filter(Boolean);t2=N8.length<2||H8===void 0?{id:Z}:null;let f8=v6({meshes:N8,...h8()},(u1[0]+u1[3])/2,(u1[2]+u1[5])/2,Math.min(260,Math.max(90,w2*1.6)),new Set([Z,...(l||[]).map((i8)=>i8.id)])),n8=!!(C2||H8);if(!n8&&j1)$8=(u1[3]-u1[0]>=u1[5]-u1[2]?[0,180]:[-90,90]).map((m8)=>[m8,S3(f8,u1,m8,J8,!1)+(m8===0||m8===-90?0:0.04)]).sort((m8,_3)=>m8[1]-_3[1])[0][0];let q8=C2?.tilt<J0,$3=q8?{azimuth:$8,pitch:Math.max(h0,J8)}:x6(f8,u1,$8,K(J8,J0,$0),{turn:!0,maxPitch:$0,turnLimit:C2?30:n8?45:90,trees:!n8,entrance:C8});if(Math.abs($3.azimuth-$8)>20)C8=null;$8=$3.azimuth,J8=$3.pitch;let w8=C1(),D8=g6(u1,$8,J8,{entrance:C8,aspect:Q.clientWidth/Q.clientHeight,free:w8.free,shift:(w8.bottom-w8.top)/2/w8.height,extent:C2?.extent||0,least:C2?30:22,low:C2?.low,wall:C2?.wall,...Z1(C2,j1&&!l,J8)});if(window.__orbit)window.__orbit.focus={id:Z,azimuth:$8,pitch:J8,...D8};w2=D8.extent,k8=new E2.Vector3(...D8.target);let I3=C2?.look?C2.front:D8.entrance;P1.focusPin=C2?.front?{id:Z,pt:new E2.Vector3(I3[0],u1[4]+1.3,I3[1])}:null;let k3=S3(f8,u1,$8,J8,!0,D8.entrance);if(q8||k3-S3(f8,u1,$8,J8,!1,D8.entrance)>0.05){let i8=I($8);$2={id:Z,x:D8.entrance[0],z:D8.entrance[1],dx:Math.sin(i8),dz:Math.cos(i8),r:q8?K(0.45*D8.extent*Q.clientWidth/Q.clientHeight,4,40):K(0.3*D8.width,4,14),tx:D8.target[0],tz:D8.target[2],...q8?{back:6}:{},length:K((q8?20:16)/Math.tan(I(J8)),25,q8?80:60)},Z2.cut($2)}}if(l2(k8,$8,J8,w2,Math.min(J0,J8)),t2)t2.view=g.position.clone(),t2.zoom=g.zoom}let U=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],T=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],y=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],d=()=>Q.clientWidth<Q.clientHeight||Q.clientHeight<600;function C1(){let Z=Q.getBoundingClientRect(),j=0,l=0;for(let j1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let g1=j1.getBoundingClientRect();if(!g1.height||g1.bottom<Z.top||g1.top>Z.bottom)continue;if((g1.top+g1.bottom)/2-Z.top<Z.height/2){if(!j1.matches(".location")||d()&&g1.width>0.35*Z.width)j=Math.max(j,g1.bottom-Z.top)}else l=Math.max(l,Z.bottom-g1.top)}if(!P.hidden){let j1=P.getBoundingClientRect(),g1=parseFloat(getComputedStyle(P).translate.split(" ")[1])||0;if(j1.height&&j1.width>0.5*Z.width)l=Math.max(l,Z.bottom-(j1.top-g1)+10)}return{height:Z.height,top:j,bottom:l,free:K((Z.height-j-l)/Z.height,0.45,1)}}function w1(Z,{pitch:j,from:l,to:j1,prefer:g1,side:c1,cost:u1,depth:b2=1.06}){let u2=Q.clientWidth/Q.clientHeight,k2=I(j),w2=null,{height:C2,top:H8,bottom:$8,free:J8}=C1();for(let $3=l;$3<=j1;$3+=5){let w8=I($3),D8=[Math.sin(w8)*Math.cos(k2),Math.sin(k2),Math.cos(w8)*Math.cos(k2)],I3=[Math.cos(w8),-Math.sin(w8)],k3=[D8[1]*-Math.sin(w8),D8[2]*Math.cos(w8)-D8[0]*-Math.sin(w8),-D8[1]*Math.cos(w8)],i8=1/0,m8=-1/0,_3=1/0,y3=-1/0;for(let[t0,e0]of Z){let $5=t0*I3[0]+e0*I3[1],J5=t0*k3[0]+e0*k3[2];i8=Math.min(i8,$5),m8=Math.max(m8,$5),_3=Math.min(_3,J5),y3=Math.max(y3,J5)}let r0=Math.max((y3-_3)*b2/J8,(m8-i8)*c1/u2),a0=r0*(1+u1*Math.abs($3-g1));if(!w2||a0<w2.cost)w2={a:$3,cost:a0,extent:r0,cx:(i8+m8)/2,cy:(_3+y3)/2,xs:I3,up:k3}}let{xs:C8,up:k8,cx:N8}=w2,f8=w2.cy+(H8-$8)/2/C2*w2.extent,n8=C8[0]*k8[2]-C8[1]*k8[0],q8=new E2.Vector3((N8*k8[2]-C8[1]*f8)/n8,0,(C8[0]*f8-N8*k8[0])/n8);l2(q8,w2.a,j,w2.extent)}function y1(){if(W1(""),d()){w1([...T,...y],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Z=Q.clientWidth/Q.clientHeight;w1(U,{pitch:59,from:-40,to:50,prefer:10,side:Z<1?1.1:1.04,cost:Z<1?0.001:0.003})}function A2(){let Z=new URLSearchParams(location.hash.slice(1)),j=h1[Z.get("place")]||Z.get("place"),l=p6(location.hash);if(l)X0(l,"override"),Q8.source="override";if(Z.get("detail")==="lean"||Z.get("detail")==="full")h6(Z.get("detail")==="lean");F2.restore(Z);let j1=Z.get("at")?.split(",").map(Number),g1=Z.get("orbit")?.split(",").map(Number);if(j1?.length===3&&g1?.length===3&&[...j1,...g1].every(Number.isFinite)&&g1[2]>0){W1(G.has(j)?j:""),l2(new E2.Vector3(K(j1[0],C.info.bounds[0],C.info.bounds[2]),K(j1[1],-10,100),K(j1[2],C.info.bounds[1],C.info.bounds[3])),g1[0],g1[1],g1[2],K(g1[1],h0,20));return}if(Z.get("view")==="avenue"){s1("avenue");return}if(Z.get("view")==="thu"){s1("thu");return}if(Z.get("view")==="pku"){s1("pku");return}if(Z.get("view")==="all"){y1();return}if(G.has(j)){D1(j);return}y1()}function s1(Z){if(W1(""),Z==="all"){y1();return}if(Z==="avenue"){l2(new E2.Vector3(575,0,-950),0,64,Math.max(3470,850*Q.clientHeight/Q.clientWidth));return}if(d()){let j=Q.clientWidth<Q.clientHeight;if(Z==="thu")w1(y,{pitch:55,from:-25,to:25,prefer:10,side:j?0.92:1.06,cost:0.002});else w1(T,{pitch:j?60:55,from:-10,to:40,prefer:20,side:j?0.8:1.1,cost:0.002});return}if(Z==="thu")l2(new E2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*Q.clientHeight/Q.clientWidth));else l2(new E2.Vector3(-130,0,0),38,53,Math.max(1680,2540*Q.clientHeight/Q.clientWidth))}Y("campus-view").onchange=(Z)=>{s1(Z.target.value),Z.target.value=""},n.onChange(d1),C.onChange(d1),p.add(n.mesh,C.mesh);let I2=0;function z2(){if(I2++,N?.(I2===2?96:85,I2===2?"正在绘制首帧":"正在组装校园建筑"),I2===2){if(F2.invalidate(),b1=!0,t2&&a===t2.id&&t2.view?.equals(g.position)&&g.zoom===t2.zoom)D1(t2.id)}j2(),d1()}B2=u0(m1,M1,d1,z2,A,n.thematic,"art/3d/",_,(Z)=>G.get(Z)?.name),J2=u0(m1,$1,d1,z2,A,C.thematic,"art/tsinghua/",_,(Z)=>G.get(Z)?.name);for(let[Z,j]of[[B2,q1],[J2,u]])for(let l of j.models)if(l.outside)Z.replace(l.id,!0);if(L2=q6(m1,[{campus:"pku",models:q1.models,architecture:B2},{campus:"thu",models:u.models,architecture:J2}],_1.height,d1,()=>F2.recast()),U2=u6(p,[{campus:"pku",architecture:B2},{campus:"thu",architecture:J2}],_1.height,d1),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:B2,thuArchitecture:J2,landmarks:L2,streetLife:U2,scene:p,camera:g,terrain:_1.height,catalogs:[q1,u]};M2=J6(p,n,d1,_1.height,B1,C.thematic);let q2=w5();H=v5(p,C,q2,d1),f5(M2.roads,_1.height,C.info.bounds,C,g5(),d1,()=>F2.recast()),Promise.allSettled([B1.heavy,q2,Z2.loaded]).then(T5);let S2,r2=new Promise((Z)=>{S2=Z});Promise.all([p3,r2]).then(()=>{let Z=[B2,J2].filter((j)=>j.inView(g)).map((j)=>j.requestAppearance());return Promise.allSettled(Z)}).then(C5),N?.(74,"正在组装校园建筑");{let Z=new E2.WebGLRenderTarget(1,1);R.setRenderTarget(Z),R.compileAsync(p,g).catch(()=>{}).finally(()=>Z.dispose()),R.setRenderTarget(null)}let F8=Y("zone-legend"),i2=Y("zone-list"),P8=[[n,M2.data.districts],[C,C.info.districts]].flatMap(([Z,j])=>j.map((l,j1)=>{let g1=[1,3,5].map((u1)=>parseInt(l.color.slice(u1,u1+2),16)/255);Z.thematic.zoneColors.value[j1].set(...g1);let c1=document.createElement("button");return c1.type="button",c1.textContent=l.name,c1.style.setProperty("--zone",l.color),i2.append(c1),c1.setAttribute("aria-pressed","false"),c1.onclick=()=>{i2.querySelectorAll("button").forEach((C2)=>C2.setAttribute("aria-pressed",String(C2===c1))),n.set("activeZone",-1),C.set("activeZone",-1),Z.set("activeZone",j1+1),W1("");let[u1,b2,u2,k2]=l.bounds,w2=new E2.Vector3((u1+u2)/2,_1.height(...l.center),(b2+k2)/2);l2(w2,0,64,Math.max((u2-u1)*Q.clientHeight/Q.clientWidth,k2-b2)*1.28+35)},{name:l.name,pt:new E2.Vector3(l.center[0],_1.height(...l.center)+2,l.center[1])}}));function G8(){_1.set("activeZone",0),i2.querySelectorAll("button").forEach((Z)=>Z.setAttribute("aria-pressed","false")),y1()}Y("drive-arrows").onchange=(Z)=>{M2.guide.visible=Z.target.checked,H.guide.visible=Z.target.checked,d1()},Y("zone-all").onclick=G8,Y("districts").onchange=(Z)=>{let j=Z.target.checked;if(F8.hidden=!j,_1.set("districtView",j),P1.zones=j?P8:null,j)G8();p8(),d1()};let l8=new E2.BufferGeometry,o8=[];for(let[Z,j]of h.points)o8.push(Z,_1.height(Z,j)+0.15,j);l8.setAttribute("position",new E2.Float32BufferAttribute(o8,3));let p2=new E2.Points(l8,new E2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));p2.visible=!1,p2.renderOrder=3,p.add(p2),new ResizeObserver(()=>{q(),x2()}).observe(Q),U8(()=>{x2(),j2(),d1()});function i1(Z,j=0){l2(m.target.clone(),B(m.getAzimuthalAngle())+Z,90-B(m.getPolarAngle())+j,D2(),90-B(m.maxPolarAngle))}function g2(Z){g.zoom=K(g.zoom*Z,m.minZoom,m.maxZoom),g.updateProjectionMatrix(),m.update(),f2()}O.onchange=()=>{let Z=O.value;if(Y("find-place").value)Y("find-place").value="",D3();Z?D1(Z):y1()},Y("fit").onclick=y1,Y("north").onclick=()=>i1(-B(m.getAzimuthalAngle())),Y("plus").onclick=()=>g2(1.35),Y("minus").onclick=()=>g2(0.7407407407407407),Y("turn-left").onclick=()=>i1(-45),Y("turn-right").onclick=()=>i1(45);let X8=Y("map-layers"),g8=Y("layers-button"),V8;function z8(Z){if(d3(X8,g8,Z),!Z)return;let j=G.get(a),l=Y("place-evidence");if(l.replaceChildren(),!j?.source)return;V8??=fetch("data/appearance-references.json").then((j1)=>{if(!j1.ok)throw Error(j1.status);return j1.json()}).catch(()=>{return V8=null,{}}),V8.then((j1)=>{let g1=j1[j.id];if(!g1||a!==j.id||X8.hidden||!l.isConnected)return;let c1=document.createElement("p");if(c1.textContent=g1.note+" ",g1.url){let u1=document.createElement("a");u1.href=g1.url,u1.target="_blank",u1.rel="noreferrer",u1.textContent="复核资料",c1.append(u1)}l.querySelector("[data-appearance]")?.remove(),c1.dataset.appearance="",l.append(c1)}),l.append(document.createTextNode(j.name+(j.heightNote?" · "+j.heightNote:"")+"。"+(j.formNote||"")+" "));for(let[j1,g1]of[[j.source,"位置来源"],[j.guide,j.heightNote?"标高依据":"校方导览"],[j.formSource,"立面资料"]]){if(!j1||!/^https?:/.test(j1))continue;let c1=document.createElement("a");c1.href=j1,c1.target="_blank",c1.rel="noreferrer",c1.textContent=g1,l.append(c1," ")}}g8.onclick=()=>z8(g8.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Z)=>{if(!X8.hidden&&!X8.contains(Z.target)&&!g8.contains(Z.target)&&!(c3()&&Z.target.closest("#orbit-canvas,#pins"))&&!Z.target.closest(".zoom,.orientation"))z8(!1)}),g8.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")z8(!1)}),X8.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")z8(!1),g8.focus()});function p8(){let Z=Number(Y("basemap").value),j=Z===0,l=j&&!P1.contours;Y("terrain-note").hidden=!P1.contours,P1.flat=!l,F2.physical(l&&!Y("districts").checked&&!X8.querySelector("[data-layer=canopyHeights]").checked&&!X8.querySelector("[data-layer=compareWater]").checked),_1.set("baseline",Z),m1.visible=l;let j1=X8.querySelector("[data-layer=roads]").checked;if(M2.roads.visible=j&&j1,H.roads.visible=l&&j1,M2.sports.visible=j,H.sports.visible=l,Z2.group.visible=l&&Y("trees").checked,Y("trees").disabled=!l,Y("outline-control").hidden=j,Y("baseline-credit").hidden=j,Y("raster-credit").hidden=j,Y("raster-credit").textContent=Z===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Z===3)Y("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Z===1)Y("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Z===2)Y("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";d1()}Y("source-photo").addEventListener("click",()=>{let{x:Z,z:j}=m.target,l=Math.max(55,Math.min(650,D2()*0.54)),j1=[116.304+(Z-l)/85403.82,39.992-(j+l)/111034.48,116.304+(Z+l)/85403.82,39.992-(j-l)/111034.48],g1=new URLSearchParams({bbox:j1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});Y("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+g1}),Y("imagery-link").addEventListener("click",()=>{let{x:Z,z:j}=m.target,l=new URL("https://www.arcgis.com/apps/mapviewer/index.html");l.search=new URLSearchParams({basemap:"satellite",center:[116.304+Z/85403.82,39.992-j/111034.48].map((j1)=>j1.toFixed(6)).join(","),level:"18"}),Y("imagery-link").href=l.href}),Y("basemap").onchange=p8,Y("outlines").onchange=(Z)=>{_1.set("outlines",Z.target.checked),d1()},Y("trees").onchange=p8,Y("name-density").onchange=(Z)=>{P1.density=Z.target.value,d1()},Y("history-trees").onchange=(Z)=>{p2.visible=Z.target.checked,Y("history-legend").hidden=!p2.visible,d1()},Y("coordinates").onchange=(Z)=>{P1.coordinates=Z.target.checked,Y("ground-readout").hidden=!Z.target.checked,Y("map-centre").hidden=!Z.target.checked,d1()},Y("laser-points").onchange=(Z)=>{P1.laser=Z.target.checked,d1()};for(let Z of X8.querySelectorAll("[data-layer]"))Z.onchange=()=>{let j=Z.dataset.layer;if(_1.set(j,Z.checked),j==="roads")M2.roads.visible=Z.checked&&Number(Y("basemap").value)===0,H.roads.visible=M2.roads.visible&&!P1.contours;if(j==="contours")P1.contours=Z.checked,Y("height-legend").hidden=!Z.checked,p8();if(j==="canopyHeights"||j==="compareWater")p8();if(j==="canopyHeights")Y("canopy-legend").hidden=!Z.checked;if(j==="compareWater")Y("water-legend").hidden=!Z.checked;d1()};Y("contour-step").onchange=(Z)=>{P1.interval=Number(Z.target.value),_1.set("interval",P1.interval),X8.querySelector("[data-layer=contours]").checked=!0,_1.set("contours",!0),P1.contours=!0,Y("height-legend").hidden=!1,p8(),d1()};let B8=Y("find-place"),z3=[...O.options].filter((Z)=>Z.value),c0=new Map(z3.map((Z)=>[Z.value,Z])),t6=(Z)=>!!Z3.find((j)=>j.place===Z||j.replaces.includes(Z)||j.clip?.model===Z)||!!G.get(Z)?.members?.some((j)=>Z3.some((l)=>l.replaces.includes(j))),e6=r6(z3.map((Z)=>G.get(Z.value)||{id:Z.value,name:Z.textContent}),{landmark:t6,featured:(Z)=>N2.has(Z.id)||!!Z.major,locate:(Z)=>{let j=G1.get(Z.id),l=j?j.origin:v1.anchor(Z);return j?[l[0],l[2]]:[l.x,l.z]}}),$7=(Z,j,l)=>{let j1=!1;for(let g1=0,c1=Z.length-1;g1<Z.length;c1=g1++){let[u1,b2]=Z[g1],[u2,k2]=Z[c1];if(b2>l!==k2>l&&j<(u2-u1)*(l-b2)/(k2-b2)+u1)j1=!j1}return j1},d0=(Z,j)=>{let l=new E2.Vector3(Z,0,j).project(g);return Math.abs(l.x)<1&&Math.abs(l.y)<1},J7=()=>{let{x:Z,z:j}=m.target;if(d0(-450,150)&&d0(2100,-1100))return{campus:null};return{campus:$7(y,Z,j)?"thu":"pku",at:[Z,j]}},l0={thu:"清华",pku:"北大"},G3=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),Z8=Y("place-matches"),Y0=new Map(z3.map((Z)=>[Z,Z.parentElement])),b3=!1;function o0(Z){if(!Z)return;if(B8.value="",Z8.hidden=!0,D3(),D1(Z.value),B8.blur(),Z8.contains(document.activeElement))Q.focus({preventScroll:!0})}function D3(){let Z=B8.value.trim().toLowerCase(),j=J7(),l=Z?e6(Z,j).map((g1)=>c0.get(g1.id)):z3,j1=Z?[]:F1().map((g1)=>c0.get(g1)).filter(Boolean);if(!Z8.hidden)Z8.hidden=!Z&&!j1.length;if((Z||j1.length)&&document.activeElement===B8){Z8.replaceChildren();let g1=new Map;if(!Z)g1.set("最近",j1);for(let c1 of Z?l.slice(0,8):[]){let u1=G.get(c1.value)?.campus==="thu"?"thu":"pku",b2=Y0.get(c1).label,u2=u1===j.campus||b2.includes(l0[u1])?b2:b2+" · "+l0[u1];if(!g1.has(u2))g1.set(u2,[]);g1.get(u2).push(c1)}for(let[c1,u1]of g1){let b2=document.createElement("div");b2.className="match-section",b2.setAttribute("role","presentation"),b2.textContent=c1,Z8.append(b2);for(let u2 of u1){let k2=document.createElement("button");k2.type="button";let w2=document.createElement("i"),C2=document.createElement("span"),H8=document.createElement("b");w2.className="match-glyph",w2.setAttribute("aria-hidden","true"),w2.innerHTML=H5(u2.textContent,Y0.get(u2).label);let $8=G.get(u2.value),J8=l6($8||{name:""})?.name;H8.textContent=u2.textContent+(J8&&!$8.name.includes(J8)?" · "+J8:""),C2.append(H8),k2.append(w2,C2),k2.title=H8.textContent,k2.setAttribute("aria-label",H8.textContent+"，"+c1),k2.onclick=()=>o0(u2),Z8.append(k2)}}if(Z&&!l.length){let c1=document.createElement("p");c1.textContent="没有匹配的地点",Z8.append(c1)}if(!G3.matches){let c1=B8.closest(".location");Z8.style.top=c1.offsetTop+c1.offsetHeight+8+"px",Z8.style.left=c1.offsetLeft+"px",Z8.style.width=Math.max(c1.offsetWidth,340)+"px"}Z8.hidden=!1}if(!G3.matches||b3){if(Z||b3){for(let g1 of t1.values())g1.replaceChildren();for(let g1 of G3.matches?z3:l)Y0.get(g1).append(g1)}b3=!!Z&&!G3.matches,O.options[0].textContent=Z&&!l.length?"没有匹配的地点":"浏览校园",o(b3?"":a)}return l[0]}function n0(){if(G3.matches&&document.activeElement===B8)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",n0),B8.onfocus=()=>{n0(),D3()},B8.oninput=D3,B8.onkeydown=(Z)=>{if(Z.isComposing)return;if(Z.key==="Enter")o0(D3()),Z.preventDefault();if(Z.key==="ArrowDown"&&!Z8.hidden)Z.preventDefault(),Z8.querySelector("button")?.focus();if(Z.key==="Escape")Z8.hidden=!0,B8.blur()};let i0=(Z)=>{if(!Z8.contains(Z.relatedTarget)&&Z.relatedTarget!==B8)Z8.hidden=!0};B8.addEventListener("focusout",i0),Z8.addEventListener("focusout",i0),Z8.onkeydown=(Z)=>{if(Z.key==="Escape"){B8.focus(),Z8.hidden=!0;return}if(Z.key==="ArrowDown"||Z.key==="ArrowUp"){Z.preventDefault();let j=[...Z8.querySelectorAll("button")],l=j.indexOf(Z.target);(Z.key==="ArrowDown"?j[l+1]:j[l-1]||B8)?.focus()}},G3.addEventListener("change",()=>{Z8.hidden=!0,D3()});let X3=null;D.addEventListener("pointerdown",(Z)=>{X3=Z.isPrimary&&Z.button===0&&!Z.shiftKey?[Z.clientX,Z.clientY]:null}),D.addEventListener("pointercancel",()=>X3=null),D.addEventListener("pointermove",(Z)=>{if(X3&&Math.hypot(X3[0]-Z.clientX,X3[1]-Z.clientY)>4)X3=null});function s0(Z,j){if(!b1||!m1.visible)return;let l=D.getBoundingClientRect();k.set((Z-l.left)/l.width*2-1,1-(j-l.top)/l.height*2),F.setFromCamera(k,g);let j1=[B2.pick(F),J2.pick(F),L2.pick(F)].filter(Boolean).sort((g1,c1)=>g1.distance-c1.distance)[0];if(j1)D1(j1.id)}D.addEventListener("pointerup",(Z)=>{if(X3)s0(Z.clientX,Z.clientY);X3=null});let Z7=Y5(D,{read:()=>({x:m.target.x,z:m.target.z,heading:B(m.getAzimuthalAngle()),pitch:90-B(m.getPolarAngle()),span:D2()}),apply:(Z)=>l2(new E2.Vector3(Z.x,m.target.y,Z.z),Z.heading,Z.pitch,Z.span),limits:()=>({min:200/m.maxZoom,max:200/m.minZoom}),fixed:()=>L,start:()=>m.dispatchEvent({type:"start"}),end:()=>m.dispatchEvent({type:"end"}),pick:s0});return window.addEventListener("keydown",(Z)=>{if(!_()||Z.target.closest?.("select,input,a,button")||Z.ctrlKey||Z.metaKey)return;switch(Z.key){case"ArrowLeft":i1(-10);break;case"ArrowRight":i1(10);break;case"ArrowUp":i1(0,5);break;case"ArrowDown":i1(0,-5);break;case"+":case"=":g2(1.25);break;case"-":g2(0.8);break;case"Home":y1();break;default:return}Z.preventDefault()}),D.addEventListener("webglcontextlost",(Z)=>{Z.preventDefault(),w.lose()}),D.addEventListener("webglcontextrestored",()=>w.restore()),{resume(Z){let j=new URLSearchParams(location.search).get("pixel")==="1",l=j&&new URLSearchParams(location.search).get("panel")==="weather"&&(!Q2||Z);L=j,m.enableRotate=!L,$.classList.toggle("fixed-projection",L),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",L);for(let g1 of $.querySelectorAll("nav a"))if(g1.dataset.resume===(L?"pixel":"orbit"))g1.setAttribute("aria-current","page");else g1.removeAttribute("aria-current");if(L)S1(!1);else S1(Y("rotate-mode").getAttribute("aria-pressed")==="true");if(Y("north").disabled=L,L)document.title="云上校园 · 等距模式";if(clearTimeout(P2),F2.resume(),q(),x2(),!Q2)l2(new E2.Vector3,40,34,320),Q2=!0,Z=!0;if(Z)A2();if(S2(),l&&Y("env-panel").hidden)Y("env-button").click();r1(),j2(),d1()},suspend(){if(Z7.cancel(),F2.suspend(),clearTimeout(P2),P2=setTimeout(()=>o1.release(),1e4),E.release(),clearTimeout(R2),V2=!1,$.classList.remove("manipulating"),L2?.motion(!1),F2.motion(!1),clearTimeout(O1),clearTimeout(X1),X1=0,cancelAnimationFrame(e1),e1=0,z8(!1),Y("env-button").getAttribute("aria-expanded")==="true")Y("env-button").click()},flush:r1}}export{ZJ as mountOrbit};
