import{a as Z3,b as W5,c as d6,d as l6,e as o6,f as n6,g as i6}from"./app-mnbkwz3q.js";import{ma as $0,na as j8,oa as o2,pa as c6}from"./app-qgeyf02f.js";import{qa as _0,ra as m5,sa as x3,ta as M3,va as W3,wa as O0}from"./app-45sd6bfj.js";import{Ka as d3,La as A3,Ma as V8,Na as p2,Oa as h6,Pa as Q0,Qa as D8,Ra as p6,Sa as m6,Ua as l3}from"./app-hdvk1zpr.js";import{pc as B1}from"./app-rm4gx6y2.js";function K5($,J){let X=J.info.offsets[$.id]??J.height($.origin[0],$.origin[2]),[N,_,Q,V,Y,W]=$.bounds;if((V-N)*(W-Q)<30&&Y-_<8){let G=[0,0.5,1].flatMap((K)=>[0,0.5,1].map((I)=>J.height(N+(V-N)*K,Q+(W-Q)*I))),O=_+X-Math.max(...G);if(O>0.15)X-=O}return X}function X5($,J,X,N,_){let Q=X.heading*Math.PI/180,V=X.span/_,Y=($-N/2)*V,W=(J-_/2)*V/Math.sin(X.pitch*Math.PI/180);return[Y*Math.cos(Q)+W*Math.sin(Q),W*Math.cos(Q)-Y*Math.sin(Q)]}function Q5([$,J]){let X=J.x-$.x,N=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(X,N)),angle:Math.atan2(N,X)}}function $7($,J,X){if(X)return"transform";let[N,_]=J.map((Y,W)=>({x:Y.x-$[W].x,y:Y.y-$[W].y})),Q=Math.hypot(N.x+_.x,N.y+_.y)/2,V=Math.hypot(N.x-_.x,N.y-_.y)/2;if(Q>=5&&Q>V*1.4&&N.x*_.x+N.y*_.y>0)return"orbit";if(V>=5)return"transform";return null}function J7($,J,X,N,_,Q,V,Y){let W={...$},G=J[0],O=X[0];if(X.length===2){if(G=Q5(J),O=Q5(X),N==="orbit")return W.heading-=(O.x-G.x)*0.3,W.pitch=Math.max(20,Math.min(65,$.pitch-(O.y-G.y)*0.22)),W;W.span=Math.min(Y.max,Math.max(Y.min,$.span*G.distance/O.distance));let B=O.angle-G.angle;if(!_)W.heading+=Math.atan2(Math.sin(B),Math.cos(B))*180/Math.PI}let K=X5(G.x,G.y,$,Q,V),I=X5(O.x,O.y,W,Q,V);return W.x+=K[0]-I[0],W.z+=K[1]-I[1],W}function Y5($,{read:J,apply:X,limits:N,fixed:_,start:Q,end:V,pick:Y}){let W=new Map,G=[],O=[],K=null,I=null,B=0,M=()=>Array.from(W.values());function q(){if(cancelAnimationFrame(B),B=0,!W.size||W.size>2)return;let P=M();if(P.every((S,d)=>S.x===G[d].x&&S.y===G[d].y))return;if(P.length===2){let S=$7(O,P,_());if(S)K=S,O=P;if(!K)return}if(P.length===1&&I)return;X(J7(J(),G,P,K,_(),$.clientWidth,$.clientHeight,N())),G=P}function L(){G=M(),O=G,K=null}function z(P){let S=$.getBoundingClientRect();return{x:P.clientX-S.left,y:P.clientY-S.top}}function D(P){if(P.pointerType!=="touch")return;P.stopImmediatePropagation(),q();let S=z(P);if(I=W.size===0?S:null,!W.size)Q();W.set(P.pointerId,S),$.setPointerCapture(P.pointerId),L()}function F(P){if(!W.has(P.pointerId))return;P.stopImmediatePropagation();let S=z(P);if(I&&Math.hypot(I.x-S.x,I.y-S.y)>4)I=null;if(W.set(P.pointerId,S),!B)B=requestAnimationFrame(q)}function w(P){if(!W.has(P.pointerId))return;if(P.stopImmediatePropagation(),P.type==="pointerup")F(P);else I=null;if(q(),W.delete(P.pointerId),L(),!W.size){if(V(),I)Y(P.clientX,P.clientY)}I=null}function R(){cancelAnimationFrame(B),B=0,I=null;let P=[...W.keys()];W.clear(),L();for(let S of P)if($.hasPointerCapture(S))$.releasePointerCapture(S);if(P.length)V()}for(let[P,S]of Object.entries({pointerdown:D,pointermove:F,pointerup:w,pointercancel:w,lostpointercapture:w}))$.addEventListener(P,S,!0);return window.addEventListener("blur",R),{cancel:R}}import*as e2 from"three";var B3=[-2700,-4200,4400,2400];import*as d2 from"three";var g1={envSun:{value:new d2.Vector3(0,1,0)},envBeam:{value:new d2.Vector3(1,1,1)},envSky:{value:new d2.Vector3(0.7,0.7,0.7)},envGround:{value:new d2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new d2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLandMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new d2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new d2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new d2.Vector4},envPhenology:{value:new d2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new d2.Vector3},envGlow:{value:new d2.Vector3},envFocus:{value:new d2.Vector3},envEye:{value:new d2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new d2.Matrix4},envNearInfo:{value:new d2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new d2.Matrix4},envTopInfo:{value:new d2.Vector4(640,200,0,0)},envHeightMask:{value:0}},K7=[0.085,0.16,0.33],X7=[0.05,0.06,0.07];function V0($,J){let X=Math.max($,-3),N=1/(Math.sin(X*Math.PI/180)+0.15*Math.pow(X+3.885,-1.253));return K7.map((_,Q)=>Math.exp(-(_+X7[Q]*(1+4*J))*N))}var V5=($,J,X)=>{return $=Math.min(1,Math.max(0,($-J)/(X-J))),$*$*(3-2*$)},B0=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function H0({alt:$,cloud:J,rain:X,snow:N,haze:_,day:Q,twilight:V,daylight:Y}){let W=(h,x)=>Math.exp(-(((Q-h)/x)**2)),G=W(205,60),O=W(15,50)+W(365,50),K=0.08+0.1*G-0.03*O+0.6*_+0.15*X,I=V0(60,K),B=V0(Math.max($,-1),K).map((h,x)=>(h/I[x])**0.6),M=V0(Math.max($,6),K).map((h,x)=>(h/I[x])**0.6),q=B0(M),L=[1.42,0.88,0.47],z=1-V5($,-1,7),D=M.map((h,x)=>h/q*(1-z)+L[x]*z),F=V5($,-1,0.6),w=Math.max(B0(B),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),R=0.92+0.06*Y,P=D.map((h)=>R*h*w*F*(1-J*0.94)),S=J*V*(0.3+0.08*Y-0.07*X+0.06*N),d=(0.72-0.14*Y*(1-J))*(1-J)+J,b=[(0.46+0.1*V+0.3*Y)*d+S,(0.55+0.09*V+0.255*Y)*d+S*0.97,(0.69+0.03*V+0.22*Y)*d+S*0.9],t=B0(b),W1=Math.min(1,K*0.9+_*0.6);b=b.map((h,x)=>h*(1-W1)+t*[1.03,1,0.96][x]*W1);let i=b.map((h,x)=>h*[0.7,0.66,0.56][x]+P[x]*0.16*[1,0.96,0.88][x]);return{beam:P,sky:b,ground:i}}function B5($,J,X){let N=null,_=0,Q=new d2.OrthographicCamera;Q.layers.set(2);let V=new d2.Color(16777215);return{render(Y,W,G,O){if(_!==G)N?.dispose(),N=new d2.WebGLRenderTarget(G,G,{minFilter:d2.NearestFilter,magFilter:d2.NearestFilter,generateMipmaps:!1}),_=G;let K=new d2.Box3().setFromPoints(W),I=K.getCenter(new d2.Vector3);Q.position.set(I.x,K.max.y+10,I.z),Q.up.set(0,0,-1),Q.lookAt(I.x,K.min.y,I.z),Q.updateMatrixWorld();let B=Math.max(K.max.x-K.min.x,K.max.z-K.min.z);Object.assign(Q,{left:-B/2,right:B/2,top:B/2,bottom:-B/2,near:1,far:K.max.y-K.min.y+20}),Q.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),J.envTopInfo.value.set(B,Q.far-Q.near,0,0);let{background:M,overrideMaterial:q}=Y,L=$.getRenderTarget();Y.background=V,Y.overrideMaterial=X;let z=(D)=>{$.setRenderTarget(D),$.render(Y,Q)};if(O)O(N,z);else z(N);$.setRenderTarget(L),Y.overrideMaterial=q,Y.background=M,J.envTop.value=N.texture},dispose(){N?.dispose(),J.envTop.value=null}}}var Y8=`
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
`;var Q7=40;function H5($,J,X){let N=new e2.Scene,_=new e2.Camera,Q=new e2.Frustum,V=new e2.Matrix4,Y=J.map(([F,w])=>new e2.Box3(new e2.Vector3(F,-12,w),new e2.Vector3(F+64,20,w+64))),W=matchMedia("(prefers-reduced-motion: reduce)"),G={...g1,frame:{value:null},crop:{value:new e2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new e2.Matrix4},upUV:{value:new e2.Vector2},ceiling:{value:1},texel:{value:new e2.Vector2(1,1)}},O=new e2.Vector4,K=new e2.ShaderMaterial({uniforms:G,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),I=new e2.Mesh(new e2.PlaneGeometry(2,2),K);I.frustumCulled=!1,N.add(I);let B,M;function q(){clearTimeout(B),cancelAnimationFrame(M)}function L(){if(document.hidden||!G.frame.value)return;if(G.seconds.value=performance.now()/1000,$.render(N,_),G.waves.value>0&&!W.matches)B=setTimeout(()=>{M=requestAnimationFrame(L)},40)}function z(F){return F.updateMatrixWorld(),Q.setFromProjectionMatrix(V.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse)),Y.some((w)=>Q.intersectsBox(w))}function D(){if(q(),!document.hidden)X()}return W.addEventListener("change",D),document.addEventListener("visibilitychange",D),{reach(F){return F.updateMatrixWorld(),O.set(0,1,0,0).applyMatrix4(F.matrixWorldInverse),2*Q7*Math.abs(O.y)},eligible(F){return!W.matches&&!document.hidden&&z(F)},present(F,w,R){q(),G.frame.value=w.texture,G.crop.value.copy(w.crop),G.ceiling.value=w.ceiling??1;let P=w.texture.image;if(P?.width)G.texel.value.set(1/P.width,1/P.height);G.waves.value=R,G.toWorld.value.multiplyMatrices(F.matrixWorld,F.projectionMatrixInverse),O.set(0,1,0,0).applyMatrix4(F.matrixWorldInverse).applyMatrix4(F.projectionMatrix),G.upUV.value.set(O.x*0.5,O.y*0.5),L()},stop:q,release(){q(),G.frame.value=null}}}var f8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",Y7={gate:f8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:f8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:f8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:f8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:f8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:f8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:f8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:f8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:f8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:f8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:f8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:f8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:f8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},V7=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function B7($="",J=""){for(let X of[$,J])for(let[N,_]of V7)if(_.test(X))return N;return"pin"}function N5($,J){return Y7[B7($,J)]}function M5($,J,X){let[N,_,Q,V]=W5.bounds,Y=360,W=J.getAzimuthalAngle(),G=J.getPolarAngle(),O=Math.sin(W),K=Math.cos(W),I=Math.max(0.1,Math.cos(G)),B=Math.sin(G)/I,M=($.right-$.left)/($.top-$.bottom),q=M*Math.abs(K)+Math.abs(O)/I,L=M*Math.abs(O)+Math.abs(K)/I,z=Math.min((Q-N-720)/q,(V-_-720)/L),D=Math.min(($.top-$.bottom)/$.zoom,z),F=J.target,w=(h,x,C)=>Math.max(x,Math.min(C,h));F.y=w(F.y,-10,100);let R=D*q/2,P=D*L/2,S=F.y*B*O,d=F.y*B*K;F.x=w(F.x,Math.max(X[0],N+360+R+S),Math.min(X[2],Q-360-R+S)),F.z=w(F.z,Math.max(X[1],_+360+P+d),Math.min(X[3],V-360-P+d));let b=D*0.65*B+500,t=Math.max(3600,b+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(t).add(F);let W1=($.top-$.bottom)/D,i=t+b+400;if(Math.abs($.zoom-W1)>0.0000000001||Math.abs($.far-i)>0.001)$.zoom=W1,$.far=i,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as A8 from"three";function U5($){let J=new A8.OrthographicCamera,X=new A8.Matrix4,N=new A8.Matrix4,_=new A8.Vector2,Q=new A8.Vector4,V={texture:null,crop:Q,drawn:!1,ceiling:1},Y=new Map,W=null,G="",O=!1,K=!1,I=!1,B=[0,0,0,0],M=[],q=new A8.Vector3;function L(D,F){let w=1/0,R=1/0,P=-1/0,S=-1/0;for(let d of M)for(let b=0;b<8;b++){q.set(b&1?d.max.x:d.min.x,b&2?d.max.y:d.min.y,b&4?d.max.z:d.min.z).applyMatrix4(N);let t=(q.x+1)/2*D,W1=(q.y+1)/2*F;w=Math.min(w,t),R=Math.min(R,W1),P=Math.max(P,t),S=Math.max(S,W1)}return w=Math.max(B[0],Math.floor(w)-2),R=Math.max(B[1],Math.floor(R)-2),P=Math.min(B[2],Math.ceil(P)+2),S=Math.min(B[3],Math.ceil(S)+2),P>w&&S>R?[w,R,P-w,S-R]:null}function z(D){X.copy(N).multiply(D.matrixWorld).multiply(D.projectionMatrixInverse);let F=X.elements;Q.set(F[0],F[5],(1+F[12]-F[0])/2,(1+F[13]-F[5])/2)}return{get damageDraw(){return Boolean(V.damageDraw)},invalidate(){O=!1,M.length=0},damage(D){if(!O)return;for(let F of D)M.push(F.clone())},get scissored(){return O&&I},fill(){if(!O||!I)return!1;return O=!1,K=!1,!0},release(){for(let D of Y.values())D.dispose();Y.clear(),W=null,G="",V.texture=null,O=!1},capture(D,F,w=1,R=4,P=0,S=!1){if(D.updateMatrixWorld(),$.getDrawingBufferSize(_),w<1)_.set(Math.max(1,Math.round(_.x*w)),Math.max(1,Math.round(_.y*w)));R=Math.min(R,$.capabilities.maxSamples);let d=w+"/"+R;if(d!==G)G=d,O=!1,W=Y.get(G)||null;V.drawn=!1;let b=0.87,t=Math.ceil(_.y*(1/b-1)/2),W1=P||S?Math.ceil(_.y*0.75):0,i=(D.top-D.bottom)/D.zoom/_.y,h=P?Math.min(t+W1,Math.max(t,Math.ceil(P/i))):0,x=_.x+2*Math.ceil(_.x*(1/b-1)/2),C=_.y+2*t+W1;if(!W){W=new A8.WebGLRenderTarget(x,C,{minFilter:A8.LinearFilter,magFilter:A8.LinearFilter,generateMipmaps:!1,samples:R}),Y.set(G,W);for(let[u,H1]of Y)if(Y.size>2&&H1!==W)H1.dispose(),Y.delete(u)}else if(W.width!==x||W.height!==C)W.setSize(x,C),O=!1;if(O)z(D);if(O)Q.z=Math.round(Q.z*x)/x,Q.w=Math.round(Q.w*C)/C;let $1=Q.z*x,X1=Q.w*C,M1=$1+Q.x*x,G1=Math.min(C,X1+Q.y*C+h),N1=16,A1=!O||J.quaternion.angleTo(D.quaternion)>0.000001||Math.abs(Q.x*x/_.x-1)>0.00001||Math.abs(Q.y*C/_.y-1)>0.00001;if(A1||$1<B[0]+(P&&B[0]>0?N1:0)-0.001||X1<B[1]-0.001||M1>B[2]-(P&&B[2]<x?N1:0)+0.001||G1>B[3]+0.001||X1+Q.y*C>B[3]+0.001){J.copy(D),J.left*=x/_.x,J.right*=x/_.x;let u=D.top+D.bottom+W1*(D.top-D.bottom)/_.y/D.zoom,H1=(D.top-D.bottom)*(_.y+2*t+W1)/_.y/2;J.top=u/2+H1,J.bottom=u/2-H1,J.updateProjectionMatrix(),J.updateMatrixWorld(),N.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let D1=(x-_.x)/2,x1=K&&A1;I=x1;let h1=P?Math.min(C,2*t+_.y+h):C-W1;if(x1)B.splice(0,4,Math.max(0,D1-(P?N1:0)),t,Math.min(x,D1+_.x+(P?N1:0)),P?h1:t+_.y);else B.splice(0,4,0,0,x,h1);let X2=$.getRenderTarget();W.scissor.set(B[0],B[1],B[2]-B[0],B[3]-B[1]),W.scissorTest=x1,$.setRenderTarget(W);try{F(J)}finally{W.scissorTest=!1,W.scissor.set(0,0,x,C),$.setRenderTarget(X2)}O=!0,V.drawn=!0,M.length=0,z(D),K=!0}else if(M.length){let u=L(x,C);if(M.length=0,u){let H1=$.getRenderTarget();W.scissor.set(...u),W.scissorTest=!0,$.setRenderTarget(W),V.damageDraw=!0;try{F(J)}finally{V.damageDraw=!1,W.scissorTest=!1,W.scissor.set(0,0,x,C),$.setRenderTarget(H1)}V.drawn=!0}K=!1}else K=!1;return V.texture=W.texture,V.ceiling=B[3]/C,V}}}var H7=5000;function G5($,J=1){let X=[];return{push(){if(typeof $.fenceSync!=="function"||$.isContextLost())return;let N=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);if(N)X.push({sync:N,at:performance.now()}),$.flush()},full(){if($.isContextLost())X.length=0;while(X.length){let{sync:N,at:_}=X[0];if($.getSyncParameter(N,$.SYNC_STATUS)!==$.SIGNALED&&performance.now()-_<H7)break;$.deleteSync(N),X.shift()}return X.length>J}}}import*as x2 from"three";import*as L5 from"three";var D5={"art/3d/campus-first.bin.gz":{revision:"fda55b3ee654c899",scale:0.06,sha:"680fd2cfe185025e",source:"art/3d/catalog.json",triangles:29545},"art/3d/geography-first.webp":{revision:"07bd14759bd7e4b4",sha:"542c60bfadc7cb0a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"8612b568710a4b24",sha:"0dd21f9a2eaaec27",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"85965cd9deb3eecf",sha:"381e8d171cccb149",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"1902b1269a28cc15",sha:"c0f24019e30fd8e8",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"0e355544d0266bf1",sha:"3848968e363a1bb8",source:"art/tsinghua/terrain.dat"}};var M0=250,h3=0,I5=0,N0=0,_5=-1/0,k3=new Set;function O5(){_5=performance.now()}function F5(){let $=performance.now();for(let J of k3)if($-J.seen>2000)k3.delete(J);return k3.size>0}function U0($){if($>250)h3=3,I5=performance.now()+Math.min(30000,Math.max(2000,3*$));else h3=Math.max(0,h3-1)}function G0($){N0=Math.max(N0,performance.now()+$)}var W0=0;try{new PerformanceObserver(($)=>{for(let J of $.getEntries())if(J.duration>=500)W0=Math.max(W0,J.startTime+J.duration+Math.min(20000,4*J.duration))}).observe({type:"longtask"})}catch{}function H3(){let $=performance.now();return h3>0&&$<I5||$<N0||$<W0}function O3($,J,X){if(W7($,J,X)>=X)return k3.delete($),X;return $.seen=performance.now(),k3.add($),$.progress}function W7($,J,X){if($.last===void 0)return $.first=J,$.last=J,$.elapsed=0,$.progress=H3()?X:0;let N=J-$.last;if(N>250||$.first<=_5)return X;return $.elapsed=($.elapsed||0)+Math.min(50,Math.max(0,N)),$.last=J,$.progress=Math.max($.elapsed,Math.max(0,J-$.first)*X/Math.max(1000,X))}function L8($,J){let X=globalThis.campusEarly,N=X?.get($);if(N)return X.delete($),N;return fetch($,J)}function D0($){let J=D5[$]?.revision;return J?$+"?v="+J:$}function F3($){let J=D0($);return globalThis.campusEarly?.has(J)?J:null}function p3(){let $;return{promise:new Promise((X)=>{$=X}),open:$}}var P5=p3(),A5=p3(),C5=p3(),m3=P5.promise,b8=A5.promise,M7=C5.promise;function q5(){A5.open()}var N3=b8.then(()=>r8()),T5=p3(),E3=T5.promise.then(()=>r8());function R5(){T5.open()}function S5(){P5.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function j5(){C5.open()}var r8=()=>M7.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)})),E5=Promise.resolve();function Q3($){let J=E5.then(()=>new Promise((X)=>{if(!F5()||document.hidden){setTimeout(X,0);return}O5(),requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(X,0)))})).then($);return E5=J.catch(()=>{}),J}async function U7($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let X=URL.createObjectURL($);try{let N=new Image;return N.src=X,await N.decode(),N}finally{URL.revokeObjectURL(X)}}async function M8($,{priority:J,cache:X,flipY:N=!1}={}){let _={...J&&{priority:J},...X&&{cache:X}},Q=await(J||X?fetch($,_):L8($));if(!Q.ok)throw Error($+" "+Q.status);let V=await U7(await Q.blob(),N),Y=new L5.Texture(V);return Y.flipY=N&&!(globalThis.ImageBitmap&&V instanceof ImageBitmap),Y.needsUpdate=!0,Y}import*as q8 from"three";function w3($,J,X,N){let _=X.reduce((M,q)=>M+q.position.length/3,0),Q=Object.fromEntries(Object.entries(N).map(([M,q])=>[M,new Float32Array(_*q)])),V=Object.fromEntries(Object.entries(Q).map(([M,q])=>[M,new q8.BufferAttribute(q,N[M])])),Y=()=>{let M=new q8.BufferGeometry;for(let[q,L]of Object.entries(V))M.setAttribute(q,L);return M},W=[],G=Q.position,O=new q8.Vector3,K=0;for(let M of X){let q=M.position.length/3;for(let[F,w]of Object.entries(Q))w.set(M[F],K*N[F]);let L=Y();L.setDrawRange(K,q);let z=L.boundingBox=new q8.Box3;for(let F=K;F<K+q;F++)z.expandByPoint(O.fromArray(G,F*3));L.boundingSphere=z.getBoundingSphere(new q8.Sphere);let D=new q8.Mesh(L,J);$.add(D),W.push(D),K+=q}let I=Y();I.boundingBox=W.reduce((M,q)=>M.union(q.geometry.boundingBox),new q8.Box3),I.boundingSphere=I.boundingBox.getBoundingSphere(new q8.Sphere);let B=new q8.Mesh(I,J);return B.visible=!1,$.add(B),{setWide(M){if(B.visible===M)return;B.visible=M;for(let q of W)q.visible=!M}}}var I0=null;function z5($){I0=$}function a8($,J){if(!I0){J();return}let X=!1,N=()=>{if(!X)X=!0,J()};I0($).then(N,N)}var t8=-1,c3=-0.5,k5=2.5;var w5="art/tsinghua/";async function v3($){return o2(w5+$+".json",{options:{cache:"no-cache"},fetcher:L8})}async function v5(){await b8;let[$,J,X]=await Promise.all([o2(w5+"street-mesh.bin.gz",{read:"blob"}),v3("field-lines"),v3("oneway")]),N=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(N.length%7)throw Error("Incomplete regional pavement mesh");return{packed:N,lines:J,directions:X}}function x5($,J,X,N){let _=new x2.Group,Q=new Map,V=null,Y=!1,W=()=>new x2.BufferGeometry().setAttribute("position",new x2.Float32BufferAttribute([],3)),G=2,O={value:0},K=new x2.Vector2,I=new x2.MeshBasicMaterial({color:14737102,side:x2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,transparent:!0,depthWrite:!1,blending:x2.CustomBlending,blendEquation:x2.AddEquation,blendSrc:x2.SrcAlphaFactor,blendDst:x2.OneMinusSrcAlphaFactor,blendSrcAlpha:x2.ZeroFactor,blendDstAlpha:x2.OneFactor});I.onBeforeCompile=(L)=>{L.uniforms.linePixel=O,L.vertexShader=L.vertexShader.replace("void main() {",`attribute vec3 across;uniform float linePixel;varying float vCover;
void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float hw=length(across),need=.5*${G.toFixed(2)}*linePixel;vCover=1.;
        if(hw>0. && hw<need){transformed+=across*(need/hw-1.);vCover=hw/need;}`),L.fragmentShader=L.fragmentShader.replace("void main() {",`varying float vCover;
void main() {`).replace("vec4 diffuseColor = vec4( diffuse, opacity );","vec4 diffuseColor = vec4( diffuse, opacity*vCover );")};let B=new x2.Mesh(W(),I);B.onBeforeRender=(L,z,D)=>{if(!D.isOrthographicCamera){O.value=0;return}let F=L.getRenderTarget(),w=F?F.height:L.getDrawingBufferSize(K).y;O.value=(D.top-D.bottom)/D.zoom/Math.max(1,w)};let M=new x2.Mesh(W(),new x2.MeshBasicMaterial({color:16772013,side:x2.DoubleSide}));M.visible=!1,_.add(M),$.add(_,B),Promise.all([X,r8()]).then(([L])=>Q3(()=>q(L))).catch((L)=>console.error("Regional streets",L));function q({packed:L,lines:z,directions:D}){let F=new x2.ShaderMaterial({uniforms:J.thematic,side:x2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${Y8}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let S=0;S<L.length;S+=7){let d=L[S+6],b=Math.floor(L[S]/24000)+","+Math.floor(L[S+1]/24000);if(!Q.has(b))Q.set(b,{pos:[],kind:[]});let t=Q.get(b);for(let W1=0;W1<3;W1++){let i=L[S+W1*2]/100,h=L[S+W1*2+1]/100,x=d===1?0.19:d===2?0.11:d===3?0.13:0.23+(d-4)*0.035;t.pos.push(i,J.height(i,h)+x,h),t.kind.push(d)}}if(Q.size)V=w3(_,F,[...Q.values()].map((S)=>({position:S.pos,roadType:S.kind})),{position:3,roadType:1}),V.setWide(Y),_.traverse((S)=>{if(S.isMesh)S.renderOrder=c3});let w=[],R=[];for(let S of z)for(let d=1;d<S.length;d++){let C=function($1,X1){let M1=b[0]+(t[0]-b[0])*$1+i*X1,G1=b[1]+(t[1]-b[1])*$1+h*X1;return[M1,J.height(M1,G1)+0.06,G1]},b=S[d-1],t=S[d],W1=Math.hypot(t[0]-b[0],t[1]-b[1]);if(W1<0.01)continue;let i=(t[1]-b[1])*0.09/W1,h=(b[0]-t[0])*0.09/W1,x=Math.ceil(W1/3);for(let $1=0;$1<x;$1++){let X1=$1/x,M1=($1+1)/x;for(let G1 of[C(X1,-1),C(M1,-1),C(M1,1),C(X1,-1),C(M1,1),C(X1,1)])w.push(...G1);for(let G1 of[-1,-1,1,-1,1,1])R.push(i*G1,0,h*G1)}}B.geometry.dispose(),B.geometry=new x2.BufferGeometry,B.geometry.setAttribute("position",new x2.Float32BufferAttribute(w,3)),B.geometry.setAttribute("across",new x2.Float32BufferAttribute(R,3));let P=[];for(let[S,d,b,t]of D)for(let[W1,i]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let h=S+W1*b-i*t,x=d+W1*t+i*b;P.push(h,J.height(h,x)+0.53,x)}M.geometry.dispose(),M.geometry=new x2.BufferGeometry,M.geometry.setAttribute("position",new x2.Float32BufferAttribute(P,3)),N()}return{roads:_,sports:B,guide:M,setWide(L){Y=L,V?.setWide(L)}}}import*as X8 from"three";var g5=1.5,G7=0.55,u8=0.85,L3=1.5;function D7($){let J=new DataView($),X=J.getInt32(0,!0),N=[],_=4;for(let Q=0;Q<X;Q++){let V=J.getUint16(_,!0),Y=J.getUint8(_+2),W=J.getUint8(_+3),G=J.getUint8(_+4),O=J.getUint8(_+5)/8;_+=6;let K=J.getInt32(_,!0),I=J.getInt32(_+4,!0);_+=8;let B=[[K/4,I/4]];for(let q=1;q<V;q++)K+=J.getInt16(_,!0),I+=J.getInt16(_+2,!0),_+=4,B.push([K/4,I/4]);let M=new Uint8Array($,_,V-1).slice();_+=V-1,N.push({points:B,cls:Y,lanes:W,oneway:G&1,layer:G>>1&7,over:G>>4&1,inner:G>>5&1,link:G>>6&1,half:O,marks:M})}for(let Q=J.getInt32(_,!0),V=_+4;Q>0;Q--){let Y=N[J.getInt32(V,!0)],W=Y.points.length;V+=4,Y.lift=Array.from({length:W},(G,O)=>J.getUint16(V+2*O,!0)/100),V+=2*W,Y.edges=new Uint8Array($,V,W-1),V+=W-1}return N}async function f5(){await b8;let $=await o2("art/environment/city-streets.bin.gz",{read:"blob"});return D7(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function b5($,J,X,N,_,Q,V=Q){let Y={...N.thematic,viewport:{value:new X8.Vector2(1,1)},depthScale:{value:0.0001}},W=new X8.ShaderMaterial({uniforms:Y,side:X8.DoubleSide,vertexShader:`
    uniform vec2 viewport;
    attribute vec2 miter;attribute vec4 road;attribute vec3 meta;
    varying vec3 p;varying vec2 lateral;varying vec3 info;varying float along,mark;
    void main(){
      float hw=road.x,side=road.y;
      vec3 m=vec3(miter.x,0.,miter.y);
      vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(position+m,1.);
      // Pixels per metre across the road (the miter vector is ≥ 1 m long): the ribbon is the
      // carriageway plus a margin of ${g5} px for the fragment shader's box filter.
      float ppm=max(length((b.xy/b.w-a.xy/a.w)*viewport*.5),1e-4);
      float reach=hw+${g5}/ppm;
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
    }`}),G=new X8.Mesh(new X8.BufferGeometry,W);G.frustumCulled=!1,G.visible=!1;let O={position:[],normal:[]},K=new X8.Mesh(new X8.BufferGeometry,new X8.ShaderMaterial({uniforms:Y,side:X8.DoubleSide,vertexShader:`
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
    }`}));K.layers.enable(2),K.visible=!1,$.add(K),K.onBeforeRender=(L,z,D)=>{if(D.layers.mask===4&&D.matrixWorld.elements[9]>0.9999)K.geometry.setDrawRange(0,0)},K.onAfterRender=()=>K.geometry.setDrawRange(0,1/0);let I=new X8.Vector2;G.onBeforeRender=(L,z,D)=>{L.getDrawingBufferSize(I);let F=L.getRenderTarget();if(F)I.set(F.width,F.height);Y.viewport.value.copy(I),Y.depthScale.value=0.2/Math.max(1,D.far-D.near)},$.add(G),Promise.all([_,r8()]).then(([L])=>Q3(()=>B(L))).catch((L)=>console.error("City streets",L));function B(L){let[z,D,F,w]=X,R=[],P=[],S=[],d=[],b=[],t=new Map,W1=(x)=>x.join();for(let x of L)if(x.lift)for(let[C,$1,X1]of[[x.points[0],x.points[1],1],[x.points.at(-1),x.points.at(-2),-1]]){let M1=Math.hypot($1[0]-C[0],$1[1]-C[1]),G1=W1(C);if(!t.has(G1))t.set(G1,[]);t.get(G1).push({r:x,dir:[($1[0]-C[0])*X1/M1,($1[1]-C[1])*X1/M1]})}let i=(x,C,$1)=>{let X1=x.lift&&(t.get(W1(C))||[]).filter((M1)=>M1.r!==x&&M1.r.half===x.half&&M1.dir[0]*$1[0]+M1.dir[1]*$1[1]>0.8);return X1?.length===1?X1[0].dir:null};for(let x of L){let C=[],$1=[];for(let p=1;p<x.points.length;p++){let[f,m]=x.points[p-1],[q1,U1]=x.points[p],a1=Math.hypot(q1-f,U1-m),Q2=Math.max(f,q1)>z-50&&Math.min(f,q1)<F+50&&Math.max(m,U1)>D-50&&Math.min(m,U1)<w+50,t1=x.lift?1:Math.max(1,Math.ceil(a1/(Q2?12:400)));for(let K2=p===1?0:1;K2<=t1;K2++)if(C.push([f+(q1-f)*K2/t1,m+(U1-m)*K2/t1]),K2>0)$1.push(x.marks[p-1])}if(C.length<2)continue;let X1=[0];for(let p=1;p<C.length;p++)X1.push(X1[p-1]+Math.hypot(C[p][0]-C[p-1][0],C[p][1]-C[p-1][1]));let M1=C.map(([p,f])=>J(p,f)),G1=new Float32Array(C.length);for(let p=1;p<C.length;p++){let[f,m]=C[p-1],[q1,U1]=C[p],a1=X1[p]-X1[p-1],Q2=Math.ceil(a1/3),t1=0;if(a1<60)for(let K2=1;K2<Q2;K2++){let e1=K2/Q2;t1=Math.max(t1,J(f+(q1-f)*e1,m+(U1-m)*e1)-(M1[p-1]+(M1[p]-M1[p-1])*e1))}G1[p-1]=Math.max(G1[p-1],t1),G1[p]=Math.max(G1[p],t1)}if(x.lift)for(let p=0;p<C.length;p++)M1[p]+=x.lift[p],G1[p]*=Math.max(0,1-2*x.lift[p]);let N1=x.half,A1=(p,f)=>{let m=f[0]-p[0],q1=f[1]-p[1],U1=Math.hypot(m,q1)||1;return[m/U1,q1/U1]},u=A1(C[0],C[1]),H1=A1(C.at(-2),C.at(-1)),D1=[],x1=C.length-1,h1=i(x,C[0],u),X2=i(x,C[x1],H1),Z2=(p,f)=>x.lift&&x.lift[p]>0.3?(M1[p]+G1[p]-M1[f]-G1[f])/Math.max(1,Math.abs(X1[p]-X1[f]))*N1-0.03:0;D1.push([C[0][0]-u[0]*N1,C[0][1]-u[1]*N1,M1[0]+G1[0]+Z2(0,1),-u[1],u[0],-N1]);for(let p=0;p<=x1;p++){let f=p?A1(C[p-1],C[p]):h1||u,m=p<x1?A1(C[p],C[p+1]):X2||H1,q1=-(f[1]+m[1]),U1=f[0]+m[0],a1=Math.hypot(q1,U1);if(a1<0.001)q1=-f[1],U1=f[0];else q1/=a1,U1/=a1;let Q2=Math.max(0.5,q1*-f[1]+U1*f[0]);D1.push([C[p][0],C[p][1],M1[p]+G1[p],q1/Q2,U1/Q2,X1[p]])}D1.push([C[x1][0]+H1[0]*N1,C[x1][1]+H1[1]*N1,M1[x1]+G1[x1]+Z2(x1,x1-1),-H1[1],H1[0],X1[x1]+N1]);for(let p=1;p<D1.length;p++){if(p===1&&h1||p===D1.length-1&&X2)continue;let f=p===1||p===D1.length-1?0:$1[p-2],m=R.length/3;for(let[q1,U1,a1,Q2,t1,K2]of[D1[p-1],D1[p]])for(let e1 of[-1,1])R.push(q1,a1,U1),P.push(Q2,t1),S.push(x.half,e1,K2,f),d.push(x.lanes,x.oneway,x.cls+4*x.layer+32*(x.over||x.inner)+64*x.link);b.push(m,m+1,m+2,m+1,m+3,m+2)}if(x.lift)q(x,D1)}let h=G.geometry;if(h.setAttribute("position",new X8.Float32BufferAttribute(R,3)),h.setAttribute("miter",new X8.Float32BufferAttribute(P,2)),h.setAttribute("road",new X8.Float32BufferAttribute(S,4)),h.setAttribute("meta",new X8.Float32BufferAttribute(d,3)),h.setIndex(b),O.position.length){let x=K.geometry;x.setAttribute("position",new X8.Float32BufferAttribute(O.position,3)),x.setAttribute("normal",new X8.Float32BufferAttribute(O.normal,3)),x.computeBoundingSphere(),K.visible=!0}G.visible=!0,V(),Q()}function M(L,z,D,F,w){for(let R of[L,z,D,z,F,D])O.position.push(...R),O.normal.push(...w)}function q(L,z){let D=(P,S,d)=>{let b=z[P+1];return[b[0]+b[3]*S,d,b[1]+b[4]*S]},F=(P)=>z[P+1][2],w=L.layer>0,R=L.half+G7;for(let P=0;P<L.edges.length;P++){let S=L.edges[P],d=F(P),b=F(P+1);if(Math.max(L.lift[P],L.lift[P+1])<0.3)continue;let t=S&1?-R:-L.half,W1=S&2?R:L.half;if(M(D(P,t,d-0.06),D(P,W1,d-0.06),D(P+1,t,b-0.06),D(P+1,W1,b-0.06),[0,1,0]),w)M(D(P,t,d-L3),D(P,W1,d-L3),D(P+1,t,b-L3),D(P+1,W1,b-L3),[0,-1,0]);for(let[i,h]of[[1,-1],[2,1]]){if(!(S&i))continue;let x=[z[P+1][3]*h,0,z[P+1][4]*h],C=Math.hypot(x[0],x[2]);x[0]/=C,x[2]/=C;let $1=(R-0.35)*h,X1=R*h,M1=(A1,u)=>{if(w)return u-L3;let H1=D(A1,X1,0);return Math.min(u,J(H1[0],H1[2]))-0.5};M(D(P,$1,d+u8),D(P,X1,d+u8),D(P+1,$1,b+u8),D(P+1,X1,b+u8),[0,1,0]),M(D(P,X1,d+u8),D(P,X1,M1(P,d)),D(P+1,X1,b+u8),D(P+1,X1,M1(P+1,b)),x),M(D(P,$1,d+u8),D(P,$1,d-0.06),D(P+1,$1,b+u8),D(P+1,$1,b-0.06),[-x[0],0,-x[2]]);let G1=[z[P+2][0]-z[P+1][0],0,z[P+2][1]-z[P+1][1]],N1=Math.hypot(G1[0],G1[2]);if(!(P&&L.edges[P-1]&i))M(D(P,$1,d+u8),D(P,X1,d+u8),D(P,$1,d-0.06),D(P,X1,d-0.06),[-G1[0]/N1,0,-G1[2]/N1]);if(!(L.edges[P+1]&i))M(D(P+1,$1,b+u8),D(P+1,X1,b+u8),D(P+1,$1,b-0.06),D(P+1,X1,b-0.06),[G1[0]/N1,0,G1[2]/N1])}if(S&4){let i=d-L3,h=z[P+1],x=[h[3],h[4]],C=[x[1],-x[0]],$1=(M1,G1,N1,A1)=>{let u=(H1,D1,x1)=>[h[0]+x[0]*(M1+H1*G1)+C[0]*D1*0.6,x1,h[1]+x[1]*(M1+H1*G1)+C[1]*D1*0.6];for(let[H1,D1]of[[1,0],[-1,0],[0,1],[0,-1]]){let x1=H1?[H1,-1]:[-1,D1],h1=H1?[H1,1]:[1,D1];M(u(...x1,N1),u(...h1,N1),u(...x1,A1),u(...h1,A1),[x[0]*H1+C[0]*D1,0,x[1]*H1+C[1]*D1])}},X1=J(h[0],h[1])-1;$1(0,L.half*0.75,i-0.9,i);for(let M1 of L.half>4.5?[-L.half*0.5,L.half*0.5]:[0])$1(M1,0.6,X1,i-0.9)}}}return{mesh:G,decks:K}}import*as l1 from"three";function I7($,J,X,N,_){let Q=document.createElement("canvas");Q.width=Q.height=$*2;let V=Q.getContext("2d");if(!V)return"none";V.scale(2,2),V.lineCap="round";let Y=X==="rain"||X==="mixed"||X==="hail",W=Y?J?14800:10500:J?22500:16500,G=Math.round($*$*N/W),O=Math.ceil(Math.sqrt(G)),K=Math.ceil(G/O);for(let I=0;I<G;I++){let B=(I%O+0.09+Math.random()*0.82)*$/O,M=(Math.floor(I/O)+0.12+Math.random()*0.7)*$/K,q=0.65+Math.random()*0.35;if(V.globalAlpha=q,V.beginPath(),X==="rain"||Y&&I%3!==0){let L=(J?10:6)*q;V.moveTo(B,M),V.lineTo(B+L*0.16,M+L),V.lineWidth=J?1.1:0.9,V.strokeStyle=J?"#eaf3f986":_?"#bdd6e85c":"#cbdce672",V.stroke()}else V.arc(B,M,(X==="grains"||X==="hail"?1.1:J?1.9:1.25)*q,0,2*Math.PI),V.fillStyle=J?"#fffef0ec":"#dfecf5bb",V.fill()}return"url("+Q.toDataURL()+")"}function y5($,J){let X=$.querySelector(".sky-wash"),N=matchMedia("(prefers-reduced-motion: reduce)"),_=new Map,Q="clear",V=!1,Y=!1,W=!0;function G(){let{particles:O,rain:K,snow:I}=W3[Q],B=W&&!V&&!document.hidden&&!N.matches&&O&&$.isConnected;if(B){let M=Q+(Y?"-night":"");if(J.dataset.tile!==M){if(!_.has(M))_.set(M,[331,463].map((z,D)=>I7(z,D===1,O,(O==="rain"?0.75:0.45)+3.6*Math.max(K*K,I*I),Y)));let[q,L]=_.get(M);J.style.setProperty("--far-particles",q),J.style.setProperty("--near-particles",L),J.dataset.tile=M,J.dataset.weather=["rain","hail"].includes(O)?"rain":"snow",J.dataset.heavy=String(I>0.8)}}J.hidden=!B}return document.addEventListener("visibilitychange",G),N.addEventListener("change",G),{update(O,K,I,B){Q=O,Y=K<0.35,W=B,X.hidden=!B;let M=W3[O],q=M.cloud>0.3||M.haze>0.7||M.snow>0.15||M.rain>0.25,L=(w,R,P)=>{return w=Math.min(1,Math.max(0,(w-R)/(P-R))),w*w*(3-2*w)},z=1-L(I,4,16),D=1-L(I,-4,0.5),F=1-L(I,-9,-4);X.dataset.tone=q&&!Y?M.snow>0.15?"snow":M.haze>0.7?"fog":M.rain>0.25?"rain":"cloud":"sky";for(let[w,R]of[["--golden",z],["--blue",D],["--night",q?1:F]])X.style.setProperty(w,R.toFixed(3));G()},suspend(){V=!0,G()},resume(){V=!1,G()}}}var l2=l1.MathUtils.smoothstep,_7=[0.96,0.97,1.04],O7=[0.9,0.9,0.92],F7={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},E7=new l1.Vector3;function u5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function h5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var U3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function L7($){let J=H0($),{alt:X}=$,N=1+0.6*(1-l2(X,2,12))*(1-l2(-X,1.5,7));if(N>1){for(let I of["sky","ground"])J[I]=J[I].map((B)=>B*N);J.beam=J.beam.map((I)=>I*(1+(N-1)*0.5))}let _=l2(X,3,14);if(_<=0)return p5(J,$);let Q=H0({...$,alt:Math.max(X,55),daylight:1}),V=U3(J.beam),Y=U3(Q.beam);if(V>0.0001&&Y>0.0001)J.beam=J.beam.map((I,B)=>I+(Q.beam[B]*V/Y-I)*0.85*_);let W=(I)=>U3(I.beam)*Math.max(0,Math.sin(X*Math.PI/180))+U3(I.sky),G=Math.max(0,Math.sin(55*Math.PI/180)),O=U3(Q.beam)*G+U3(Q.sky),K=1+(Math.min(1.25,Math.max(1,Math.sqrt(O/Math.max(0.05,W(J)))))-1)*_;for(let I of["beam","sky","ground"])J[I]=J[I].map((B)=>B*K);return p5(J,$)}var P3=($,J,X)=>$.map((N,_)=>N+(J[_]-N)*X);function p5($,{alt:J,cloud:X,rain:N,snow:_,haze:Q}){let V=Math.max(0,1-X*1.6)*Math.max(0,1-N*2)*Math.max(0,1-_*2)*(1-0.5*Q),Y=l2(J,-8,-3.5)*(1-l2(J,9,22))*V;if(Y<=0)return $;let W=Math.min(1,Math.max(0,(J-0.5)/14)),G=[1,0.56+0.35*W,0.27+0.5*W**1.3],O=U3(G),K=(1+0.32*l2(J,0,8))*l2(J,-1,3)*(1-X*0.94),I=G.map((q)=>q/O*K),B=P3(P3([0.38,0.46,0.64],[0.44,0.46,0.55],l2(J,-2.5,0.5)),[0.36,0.41,0.52],l2(J,1,6)),M=B.map((q,L)=>q*[0.66,0.63,0.55][L]+I[L]*0.2*[1,0.93,0.8][L]);return{beam:P3($.beam,I,Y),sky:P3($.sky,B,Y),ground:P3($.ground,M,Y)}}function P7({alt:$,cloud:J,rain:X,snow:N,haze:_}){let Q=Math.max(0,1-J*1.6)*Math.max(0,1-X*2)*Math.max(0,1-N*2),V=l2($,-3.5,0.5)*(1-l2($,7,18))*Q*(1+0.6*_);return P3([1,0.55,0.3],[1,0.78,0.52],l2($,-2,10)).map((Y)=>Y*V*(0.1+0.06*(1-l2($,2,9))))}function c5($,J,X,N,_,Q,V,Y,W){let G=y5(Y("view"),Y("precipitation")),O=x3(),K=O.date,I=O.minutes,B="clear",M=!0,q=!0,L=!0,z=null,D,F=null,w=0,R=!0,P=0,S=null,d=!1,b="campus-weather-beijing-v2";try{let Z1=JSON.parse(localStorage.getItem(b));if(Z1)S=O0(Z1)}catch{}let t=39.992,W1=116.304,i="",h,x,C="",$1=-1,X1=new l1.Color,M1=new l1.Color(2898514),G1=new l1.Color(15197654),N1=new l1.Color(11197178),A1=new l1.Color(14411241),u=new l1.Color(13547952),H1=new l1.Color(14861988),D1=new l1.Color(4874902),x1=new l1.Color,h1=()=>Math.min(p2().shadowSize,J.capabilities.maxTextureSize),X2=h1(),Z2=new l1.WebGLRenderTarget(X2,X2,{minFilter:l1.NearestFilter,magFilter:l1.NearestFilter,generateMipmaps:!1}),p=new l1.OrthographicCamera;p.layers.set(2);let f=new l1.MeshDepthMaterial({depthPacking:l1.RGBADepthPacking,side:l1.DoubleSide}),m=B5(J,g1,f);D8(()=>{L=!0,Q()});let q1=new l1.Color(16777215),U1=new l1.Vector3(760,0,-900),a1=new l1.DataTexture(new Uint8Array([255,255,255,255]),1,1);a1.needsUpdate=!0;let Q2=Y("view").querySelector(".sky-wash"),t1,K2=[],e1=[],$2=0,q2=1,Q1=!1,O1="",l,u1=new l1.Vector3;for(let Z1 of[N.bounds[0],N.bounds[2]])for(let F1 of[N.bounds[1],N.bounds[3]])for(let U of[-20,150])K2.push(new l1.Vector3(Z1,U,F1));g1.envShadow.value=Z2.texture,g1.envMapSize.value=X2,g1.envShadowNear.value=a1;let Y2=new l1.OrthographicCamera;Y2.layers.set(2);let s1=()=>p2().shadowSize>=2048?Math.min(p2().shadowSize,J.capabilities.maxTextureSize):0,H2=null,M2="",V2=0,H=!1,A=[],a=200,J1=new l1.Matrix4,r=0,e=0,R1=250,z1=[],I1=!1,b1=!1,p1=!1,_1=0,o1="",W2=new l1.Scene,j1=new l1.OrthographicCamera(-1,1,1,-1,0,1),K1=new l1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});W2.add(new l1.Mesh(new l1.PlaneGeometry(2,2),K1)),W2.children[0].frustumCulled=!1;let A2=[],y2=!1,$8=0,b2=(Z1,F1)=>new l1.WebGLRenderTarget(Z1,F1,{minFilter:l1.NearestFilter,magFilter:l1.NearestFilter,generateMipmaps:!1});function B8(Z1,F1){let U=A2.findIndex((T)=>T.width===Z1&&T.height===F1);return U>=0?A2.splice(U,1)[0]:b2(Z1,F1)}function E(Z1){A2.push(Z1);while(A2.length>3)A2.shift().dispose()}function j(){if(!y2||J.getContext().isContextLost())return;let Z1=[Z2.width,s1(),p2().ambientOcclusion?1024:0].filter(Boolean),F1=J.getRenderTarget();for(let U of Z1){if(A2.filter((y)=>y.width===U).length+z1.filter((y)=>y.staging.width===U).length>=Z1.filter((y)=>y===U).length)continue;let T=b2(U,U);J.setRenderTarget(T),J.clear(),E(T)}J.setRenderTarget(F1),J.getContext().flush()}function g(Z1,F1){if(!I1){for(let T=z1.length-1;T>=0;T--)if(z1[T].into===Z1)E(z1[T].staging),z1.splice(T,1);F1(Z1);return}let U=z1.find((T)=>T.into===Z1);if(!U)U={into:Z1,staging:B8(Z1.width,Z1.height)},z1.push(U);U.elapsed=0,U.last=void 0,F1(U.staging)}function v(){if(!z1.length)return;let Z1=performance.now(),F1=J.getRenderTarget(),U=J.autoClear;J.autoClear=!1;for(let T=z1.length-1;T>=0;T--){let y=z1[T],n=Math.min(1,O3(y,Z1,R1)/R1);if(K1.uniforms.source.value=y.staging.texture,K1.uniforms.level.value=n,J.setRenderTarget(y.into),J.render(W2,j1),n>=1)E(y.staging),z1.splice(T,1)}if(J.setRenderTarget(F1),J.autoClear=U,z1.length&&!_1)_1=requestAnimationFrame(()=>{_1=0,Q()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:z1.length,near:M2,region:O1,texel:g1.envShadowTexel.value,fade:g1.envNearInfo.value.w});let c=new l1.Vector3,Y1=new l1.Vector3,T1=new l1.Vector3,o=new l1.Vector3;D8(()=>{let Z1=s1();if(H2&&H2.width!==Z1)H2.dispose(),H2=null,M2="",g1.envNearInfo.value.z=0,g1.envShadowNear.value=a1,Q();let F1=h1();if(y2=!1,F1===Z2.width)return;Z2.setSize(F1,F1),g1.envMapSize.value=F1,L=!0,Q()});let V1=null,v1=null;function C1(){V1??=b8.then(()=>Promise.all([M8("art/environment/lamps.webp?v=2"),L2()])).then(([Z1])=>{Z1.format=l1.RedFormat,g1.envLampMap.value=Z1,Q()},(Z1)=>{V1=null,console.warn("Lamp map",Z1)})}let[r1,E1,d1,P1]=N.bounds;g1.envLampBounds.value.set(r1,E1,d1-r1,P1-E1);let B2=new l1.BufferGeometry;B2.setAttribute("position",new l1.Float32BufferAttribute(N.lamps.flatMap(([Z1,F1])=>[Z1,_(Z1,F1)+5.2,F1]),3));let U2=new l1.Points(B2,new l1.ShaderMaterial({uniforms:g1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.+projectionMatrix[1][1]*200.,2.,8.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.70,.42),vec3(1.,.88,.68),core),envDark*(.60-.545*smoothstep(300.,1500.,envSpan))*(.70*core+.26*glow));}"}));$.add(U2);function L2(){return o2("art/environment/city-lamps.json").then(({lamps:Z1})=>{let F1=new l1.BufferGeometry;F1.setAttribute("position",new l1.Float32BufferAttribute(Z1.flatMap(([T,y])=>[T,_(T,y)+5.2,y]),3));let U=U2.material.clone();U.uniforms=g1,U.vertexShader=U.vertexShader.replace("clamp(2.+projectionMatrix[1][1]*200.,2.,8.)","clamp(2.+projectionMatrix[1][1]*110.,2.,5.)"),U.fragmentShader=U.fragmentShader.replace("gl_FragColor=vec4(","gl_FragColor=vec4(1.,1.,1.,.6)*vec4("),v1=new l1.Points(F1,U),v1.visible=U2.visible,$.add(v1),Q()})}function F2(){x=_0(K,I,t,W1);let Z1=K+" "+t.toFixed(3)+" "+W1.toFixed(3);if(Z1!==i)i=Z1,h=m5(K,t,W1),Y("env-transit").textContent="太阳正午 "+M3(h[2])+"　高度 "+_0(K,h[2],t,W1).apparent.toFixed(1)+"°";let F1=x.apparent,U=l2(F1,-8,5),T=1-l2(F1,1,29),y=W3[B],n=F??y.cloud,L1=y.rain,k1=y.snow,m1=y.haze;if(z){let u2=l2(performance.now()-z.start,0,6000);if(n=l1.MathUtils.lerp(z.from.x,n,u2),L1=l1.MathUtils.lerp(z.from.y,L1,u2),k1=l1.MathUtils.lerp(z.from.z,k1,u2),m1=l1.MathUtils.lerp(z.from.w,m1,u2),clearTimeout(D),u2<1&&W()&&!document.hidden)D=setTimeout(F2,450);else z=null}if(R&&Number.isFinite(S?.bearing)&&Number.isFinite(S.wind)){let u2=S.bearing*Math.PI/180;g1.envWind.value.set(-Math.sin(u2),Math.cos(u2),S.wind)}else g1.envWind.value.set(0.86,0.51,2.5);let E2=l2(F1,4,35),n1=(Date.parse(K+"T12:00Z")-Date.parse(K.slice(0,4)+"-01-01T12:00Z"))/86400000+1,_2=n1>=355||n1<=46;g1.envIce.value=Number(_2||!R&&B==="heavySnow");let w2=L7({alt:F1,cloud:n,rain:L1,snow:k1,haze:m1,day:n1,twilight:U,daylight:E2});g1.envSun.value.fromArray(x.direction),g1.envBeam.value.fromArray(w2.beam),g1.envSky.value.fromArray(w2.sky),g1.envGround.value.fromArray(w2.ground),g1.envGlow.value.fromArray(P7({alt:F1,cloud:n,rain:L1,snow:k1,haze:m1}));let C2=l2(F1,-6,-1.5)*(1-l2(F1,2,9))*(1-n*0.82)*(1-m1*0.6);if(g1.envSky.value.x+=0.045*C2,g1.envSky.value.y+=0.012*C2,g1.envDark.value=1-l2(F1,-6,-0.5),g1.envDark.value>0.01)C1();let z2=1-l2(F1,-9,-2);if(z2>0)for(let[u2,i1]of[["envSky",_7],["envGround",O7]])g1[u2].value.set(...g1[u2].value.toArray().map((S2,O8)=>S2*(1-(1-i1[O8])*z2)));G.update(B,U,F1,q),Y("view").parentElement.classList.toggle("night-ui",q&&F1<-1.5),g1.envWeather.value.set(n,L1,k1,m1);let a2=(Date.parse(K+"T12:00Z")-Date.parse(K.slice(0,4)+"-01-01T12:00Z"))/86400000+1,G8=l2(a2,68,114)*(1-l2(a2,285,325)),t2=l2(a2,64,90)*(1-l2(a2,99,135)),C8=l2(a2,245,295)*(1-l2(a2,306,331));g1.envPhenology.value.set(G8,t2,C8,1-G8),X.season(G8,a2),X1.copy(M1).lerp(N1,U).lerp(u,C2*0.53).lerp(A1,n*0.8*U);let _8=Math.max(0,1-n*1.6)*Math.max(0,1-L1*2)*Math.max(0,1-k1*2)*(1-0.5*m1);if(_8>0)x1.copy(M1).lerp(D1,l2(F1,-9,-4)).lerp(H1,l2(F1,-4,0.5)).lerp(N1,l2(F1,8,22)).lerp(A1,n*0.8*U),X1.lerp(x1,_8);if($.background=q?X1:G1,g1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),U2.visible=q&&g1.envDark.value>0.04,v1)v1.visible=U2.visible;Y("env-date-value").textContent=K,Y("env-time-value").textContent=M3(I),Y("env-date").value=K,Y("env-time").value=M3(I),Y("env-slider").value=I,Y("env-weather").value=R?"auto":B;for(let u2 of document.querySelectorAll("#env-weather-chips button"))u2.setAttribute("aria-pressed",String(u2.dataset.value===(R?"auto":B)));Y("env-slider").style.setProperty("--progress",I/1439*100+"%"),Y("env-live").setAttribute("aria-pressed",String(M)),Y("env-sun").textContent="太阳高度 "+x.apparent.toFixed(1)+"°　方位 "+x.azimuth.toFixed(1)+"°",Y("env-events").textContent="日出 "+M3(h[0])+"　日落 "+M3(h[1]),Y("env-shadow-length").textContent=F1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(F1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let o8=q?Math.min(1,0.6+0.4*U):1;if($1!==o8)$1=o8,$.traverse((u2)=>{if(u2.material?.isMeshBasicMaterial)u2.material.userData.dayColor??=u2.material.color.clone(),u2.material.color.copy(u2.material.userData.dayColor).multiplyScalar(o8**2)});let v8=[K,I,Math.round(W1*10),Math.round(t*10),G8,q].join("/");L=L||v8!==C,C=v8,Q()}function R2(Z1=!1){let F1=q&&x.apparent>0;if(Z1){if(L||H||b1||z1.length||F1&&X.version!==V2)Q();return}g1.envShadowOn.value=F1?1:0;let U=q&&p2().ambientOcclusion&&e1.length>0&&$2<=1280;g1.envAO.value=U&&Q1?q2:0,I1=!1;let T=!p1||performance.now()-r>a&&!L;if(F1&&X.version!==V2)if(V2=X.version,I1=T,g1.envNearInfo.value.z>0)M2="";else H=!0;if(b1&&!L)b1=!1,I1=T,L=H=!0;else if(L)b1=!1;if((L||H)&&(F1||U)){let y=L;if(L=!1,H=!1,U&&y){let n=I1&&Q1;m.render($,e1,1024,n?g:void 0),Q1=!0,g1.envAO.value=q2}if(F1)G2(),M2=""}if(F1)k2();else g1.envNearInfo.value.z=0;if(I1=!1,v(),!y2&&F1)y2=!0,setTimeout(()=>(globalThis.requestIdleCallback||setTimeout)(j,{timeout:3000}),4000)}function N2(Z1,F1){let{background:U,overrideMaterial:T}=$,y=J.getRenderTarget();$.background=q1,$.overrideMaterial=f;let n=X.group;if(n)n.visible=!1;if(J.setRenderTarget(Z1),J.render($,F1),n)n.visible=!0;$.overrideMaterial=T;let L1=g1.envShadow.value,k1=g1.envShadowNear.value;g1.envShadow.value=a1,g1.envShadowNear.value=a1,X.renderShadow?.(J,$,F1),g1.envShadow.value=L1,g1.envShadowNear.value=k1,J.setRenderTarget(y),$.background=U}function k2(){let Z1=s1(),F1=1/0,U=-1/0,T=1/0,y=-1/0;for(let _2 of A)c.copy(_2).applyMatrix4(p.matrixWorldInverse),F1=Math.min(F1,c.x),U=Math.max(U,c.x),T=Math.min(T,c.y),y=Math.max(y,c.y);let n=A.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(U-F1,y-T)))):1/0,L1=Z1>0?n/Z1/g1.envShadowTexel.value:1;if(L1>=0.75){g1.envNearInfo.value.z=0;return}g1.envNearInfo.value.w=l2(Math.log(0.75/L1),0,Math.log(1.875));let k1=n/8,m1=Math.round((F1+U)/2/k1)*k1,E2=Math.round((T+y)/2/k1)*k1,n1=n+"/"+m1+"/"+E2;if(n1!==M2||!H2){let _2=n1===o1&&H2;if(!H2)H2=new l1.WebGLRenderTarget(Z1,Z1,{minFilter:l1.NearestFilter,magFilter:l1.NearestFilter,generateMipmaps:!1});M2=o1=n1,Y2.position.copy(p.position),Y2.quaternion.copy(p.quaternion),Y2.updateMatrixWorld(),Object.assign(Y2,{left:m1-n/2,right:m1+n/2,bottom:E2-n/2,top:E2+n/2,near:p.near,far:p.far}),Y2.updateProjectionMatrix(),g1.envNearMatrix.value.multiplyMatrices(Y2.projectionMatrix,Y2.matrixWorldInverse),g1.envShadowNear.value=a1,g1.envNearInfo.value.z=0;let w2=I1;I1=I1&&Boolean(_2),g(H2,(C2)=>N2(C2,Y2)),I1=w2,g1.envShadowNear.value=H2.texture,g1.envNearInfo.value.x=Z1}g1.envNearInfo.value.z=1}function G2(){u1.copy(g1.envSun.value),p.position.copy(U1).addScaledVector(g1.envSun.value,6200),p.lookAt(U1),p.updateMatrixWorld();let Z1=new l1.Box3().setFromPoints((e1.length?e1:K2).map((y)=>y.clone().applyMatrix4(p.matrixWorldInverse))),F1=Math.max(Z1.max.x-Z1.min.x,Z1.max.y-Z1.min.y,1)*1.01/Z2.width+4/Z2.width,U=Math.floor((Z1.min.x-2)/F1)*F1,T=Math.floor((Z1.min.y-2)/F1)*F1;Object.assign(p,{left:U,right:U+F1*Z2.width,bottom:T,top:T+F1*Z2.height,near:Math.max(0.1,-Z1.max.z-5),far:-Z1.min.z+5}),p.updateProjectionMatrix(),g1.envShadowMatrix.value.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),g1.envShadowTexel.value=(p.right-p.left)/Z2.width,g(Z2,(y)=>N2(y,p))}function n2(){clearTimeout(D),z=null,w++,d=!1,F=null,Y("env-report").replaceChildren(),Y("weather-details").hidden=!0}function f2(){M=!1,F2(),V()}Y("env-date").onchange=(Z1)=>{if(u5(Z1.target.value))K=Z1.target.value;f2()},Y("env-time").onchange=(Z1)=>{let F1=h5(Z1.target.value);if(F1!==null)I=F1;f2()},Y("env-slider").oninput=(Z1)=>{I=Number(Z1.target.value),f2()},Y("env-weather").onchange=(Z1)=>{if(n2(),R=Z1.target.value==="auto",R)P=0,w8();else B=Z1.target.value;F2(),V()},Y("env-presets").onchange=(Z1)=>{if(Z1.target.value)K=K.slice(0,4)+"-"+F7[Z1.target.value],Z1.target.value="",f2()},Y("env-live").onclick=()=>{if(M=!M,M)({date:K,minutes:I}=x3());F2(),V()},Y("env-noon").onclick=()=>{I=h[2],f2()},Y("env-night").onclick=()=>{I=1260,f2()};function m2(Z1=""){let F1=Y("env-report");if(!S){F1.textContent=Z1;return}B=S.key,F=S.cloud,Y("weather-readings").replaceChildren(...S.measurements.flatMap(([y,n,L1])=>{let k1=document.createElement("dt"),m1=document.createElement("dd");return k1.textContent=y,m1.textContent=n+L1,[k1,m1]})),Y("weather-details").hidden=!1;let T=document.createElement("a");T.href="https://open-meteo.com/en/docs",T.target="_blank",T.rel="noreferrer",T.textContent="Open-Meteo",F1.replaceChildren(T," · 校园网格 "+S.time.replace("T"," ")+" · "+S.label+" · "+S.temperature+" °C"+(Z1?" · "+Z1:""))}async function w8(){if(!R||!W()||document.hidden||d||Date.now()<P)return;d=!0;let Z1=++w;m2(S?"更新中":"正在读取校园网格天气…");try{let F1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),U=await fetch("https://api.open-meteo.com/v1/forecast?"+F1,{signal:AbortSignal.timeout(9000)});if(!U.ok)throw Error("weather");let{current:T}=await U.json();if(Z1!==w)return;let y=O0(T);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(y.key!==B||Math.abs(y.cloud-(F??W3[B].cloud))>0.03))z={from:g1.envWeather.value.clone(),start:performance.now()};S=y;try{localStorage.setItem(b,JSON.stringify(T))}catch{}P=Date.now()+900000,m2(),F2()}catch{if(Z1!==w)return;P=Date.now()+120000,m2(S?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(Z1===w)d=!1}}Y("env-grid").onclick=()=>{n2(),R=!0,P=0,w8(),F2(),V()};let g2=Y("env-button"),r2=Y("env-panel");function J8(Z1){l3(r2,g2,Z1)}g2.onclick=()=>J8(g2.getAttribute("aria-expanded")!=="true"),g2.addEventListener("keydown",(Z1)=>{if(Z1.key==="Escape")J8(!1)}),Y("view").parentElement.addEventListener("pointerdown",(Z1)=>{if(!r2.hidden&&!r2.contains(Z1.target)&&!g2.contains(Z1.target)&&!(d3()&&Z1.target.closest("#orbit-canvas,#pins"))&&!Z1.target.closest(".zoom,.orientation"))J8(!1)}),r2.addEventListener("keydown",(Z1)=>{if(Z1.key==="Escape")J8(!1),g2.focus()});let m8=()=>{if(!W()||document.hidden)return;if(w8(),!M)return;let Z1=x3();if(Z1.date!==K||Z1.minutes!==I)({date:K,minutes:I}=Z1),F2()};return setInterval(m8,1e4),document.addEventListener("visibilitychange",m8),F2(),{renderShadow:R2,suspend(){G.suspend(),clearTimeout($8),$8=setTimeout(()=>{y2=!1;for(let Z1 of A2.splice(0))Z1.dispose()},1e4),clearTimeout(D),z=null},resume(){clearTimeout($8),G.resume()},invalidate(){L=!0,$1=-1,F2()},recast(){b1=!0,$1=-1,F2()},motion(Z1){p1=Z1},focus(Z1,F1){if(!J1.equals(F1.matrixWorld)||F1.zoom!==e)J1.copy(F1.matrixWorld),e=F1.zoom,r=performance.now();if(Q2.dataset.tone==="sky"&&x.apparent<16&&x.apparent>-9){let C2=Math.atan2(F1.position.x-Z1.x,F1.position.z-Z1.z),z2=Math.cos(C2)*g1.envSun.value.x-Math.sin(C2)*g1.envSun.value.z,a2=Math.round(50+z2*64);if(a2!==t1)t1=a2,Q2.style.setProperty("--sun-side",a2+"%")}let U=(F1.right-F1.left)/F1.zoom,T=(F1.top-F1.bottom)/F1.zoom;if(g1.envSpan.value=T,A.length=0,F1.matrixWorld.extractBasis(Y1,T1,o),o.negate(),o.y<-0.05)for(let C2 of[F1.left,F1.right])for(let z2 of[F1.top,F1.bottom])for(let a2 of[-4,30]){let G8=c.copy(F1.position).addScaledVector(Y1,C2/F1.zoom).addScaledVector(T1,z2/F1.zoom);A.push(G8.clone().addScaledVector(o,(Z1.y+a2-G8.y)/o.y))}let y=1/Math.max(0.33,(F1.position.y-Z1.y)/F1.position.distanceTo(Z1)),n=Math.max(U,T*y)+Math.min(1100,150/Math.max(0.07,g1.envSun.value.y)),L1=[320,640,1280,2560].find((C2)=>C2>=n),k1=Math.min(1,Math.max(0,Math.log(n/400)/Math.log(3.2)));q2=1-k1*k1*(3-2*k1);let m1=L1?Math.round(Z1.x/(L1*0.75))*L1*0.75:0,E2=L1?Math.round(Z1.z/(L1*0.75))*L1*0.75:0,n1=[L1,m1,E2].join("/");if(n1!==O1){if(O1=n1,L=!0,Q1=!1,e1.length=0,$2=L1||0,L1)for(let C2 of[-L1,L1])for(let z2 of[-L1,L1])for(let a2 of[-20,150])e1.push(new l1.Vector3(m1+C2,a2,E2+z2))}g1.envFocus.value.copy(Z1),g1.envEye.value.copy(E7.subVectors(Z1,F1.position).normalize());let _2=39.992-Z1.z/111034.48,w2=116.304+Z1.x/85403.82;if(Math.max(Math.abs(_2-t),Math.abs(w2-W1))>=0.0001)t=_2,W1=w2,F2(),clearTimeout(l),l=setTimeout(()=>{if(q&&x.apparent>0&&u1.angleTo(g1.envSun.value)>0.0004)L=!0,Q()},180)},physical(Z1){q=Z1,g1.envPhysical.value=Number(Z1),L=!0,F2()},write(Z1){if(!M)Z1.set("date",K),Z1.set("time",M3(I));if(!R)Z1.set("weather",B);if(!R&&F!==null)Z1.set("cloud",F)},restore(Z1){let F1=R;n2();let U=Number(Z1.get("cloud"));if(Z1.has("cloud")&&Number.isFinite(U)&&U>=0&&U<=1)F=U;let T=h5(Z1.get("time")),y=u5(Z1.get("date"))?Z1.get("date"):null;if(M=T===null&&!y,{date:K,minutes:I}=x3(),y)K=y;if(T!==null)I=T;if(R=!Object.hasOwn(W3,Z1.get("weather")),B=R?S?.key||"clear":Z1.get("weather"),R){if(F=S?.cloud??null,!F1)P=0;m2(S?"":Date.now()<P?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),w8()}F2()}}}import*as O2 from"three";function d5($,J){let X=new Int16Array(J);if(X.length!==$.cols*$.rows)throw Error("Terrain dimensions");for(let W=1;W<$.cols;W++)X[W]+=X[W-1];for(let W=1,G=$.cols;W<$.rows;W++)for(let O=0;O<$.cols;O++,G++)X[G]+=X[G-$.cols]+(O?X[G-1]-X[G-$.cols-1]:0);let[N,_]=$.bounds,Q=$.step,V=(W,G,O)=>Math.max(G,Math.min(O,W));function Y(W,G){let O=V((W-N)/Q,0,$.cols-1.00001),K=V((G-_)/Q,0,$.rows-1.00001),I=Math.floor(O),B=Math.floor(K),M=B*$.cols+I,q=O-I,L=K-B;if(q+L<=1)return(X[M]+(X[M+1]-X[M])*q+(X[M+$.cols]-X[M])*L)/100;let z=M+$.cols+1;return(X[z]+(X[z-1]-X[z])*(1-q)+(X[z-$.cols]-X[z])*(1-L))/100}return{h:X,height:Y}}import*as F0 from"three";var l5=new Map;function o3($){let J=l5.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=M8("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((X)=>{return X.anisotropy=8,X}).catch((X)=>{throw J.retryAt=Date.now()+30000,X}),l5.set($,J);return J.promise}var E0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function o5(){g1.envTier.value=p2().surfaceDetail?A3.indexOf(V8.tier):0}o5();D8(o5);function n5($=p2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var A7=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],C7=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],i5={materialInfo:{value:A7.map(($)=>new F0.Vector4(...$))},materialMean:{value:C7.map(($)=>new F0.Vector4(...$))}},s5=`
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
`;import*as D2 from"three";async function L0($="art/3d/"){let J=(f,m)=>o2($+f,{read:m,fetcher:L8}),X=new D2.TextureLoader,N=["geography","sinolc"].map((f)=>F3($+f+"-first.webp")||$+f+".webp"),_=(f)=>j8((m)=>M8(f,m?{cache:"reload"}:void 0)),Q=$==="art/tsinghua/",[V,Y,W,G,O,K,I,B]=await Promise.all([J("geography.json","json"),o2(D0($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:L8}),...N.map(_),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((f)=>_($+f)),Q?_($+"ground-extent.png"):null]),M=new D2.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(M.needsUpdate=!0,B)B.format=D2.RedFormat,B.flipY=!1,B.generateMipmaps=!1,B.minFilter=D2.LinearFilter,B.magFilter=D2.LinearFilter,B.needsUpdate=!0;let q=()=>{},L=new Set;function z(f,m,q1=!1){if(L.has(f))return;L.add(f),X.load($+m,(U1)=>{if(U1.flipY=!1,U1.generateMipmaps=!1,U1.minFilter=D2.NearestFilter,U1.magFilter=D2.NearestFilter,q1)U1.format=D2.RedFormat;U1.needsUpdate=!0,C[f].value=U1,q()},void 0,()=>L.delete(f))}let{h:D,height:F}=d5(V,Y),[w,R,P,S]=V.bounds,d=V.step,b=new Float32Array(D.length*3);for(let f=0;f<V.rows;f++)for(let m=0;m<V.cols;m++){let q1=f*V.cols+m;b[3*q1]=w+d*m,b[3*q1+1]=D[q1]/100,b[3*q1+2]=R+d*f}let t=new D2.BufferAttribute(b,3),W1=new Int16Array(D.length*3);for(let f=0;f<V.rows;f++)for(let m=0;m<V.cols;m++){let q1=f*V.cols+m,U1=m>0?q1-1:q1,a1=m<V.cols-1?q1+1:q1,Q2=f>0?q1-V.cols:q1,t1=f<V.rows-1?q1+V.cols:q1,K2=(D[U1]-D[a1])/(100*d*(a1-U1||1)),e1=(D[Q2]-D[t1])/(100*d*((t1-Q2)/V.cols||1)),$2=Math.hypot(K2,1,e1);W1[3*q1]=Math.round(K2/$2*32767),W1[3*q1+1]=Math.round(32767/$2),W1[3*q1+2]=Math.round(e1/$2*32767)}let i=new D2.BufferAttribute(W1,3,!0);for(let f of[G,O,K,I])f.format=D2.RedFormat;for(let f of[W,G,O,K,I])f.flipY=!1,f.generateMipmaps=!1,f.minFilter=D2.NearestFilter,f.magFilter=D2.NearestFilter,f.needsUpdate=!0;if(N.some((f)=>f.includes("-first.webp")))N3.then(()=>Promise.all(["geography","sinolc"].map((f)=>_($+f+".webp")))).then(([f,m])=>{m.format=D2.RedFormat;for(let q1 of[f,m])q1.flipY=!1,q1.generateMipmaps=!1,q1.minFilter=D2.NearestFilter,q1.magFilter=D2.NearestFilter,q1.needsUpdate=!0;C.cover.value.dispose(),C.sino.value.dispose(),C.cover.value=f,C.sino.value=m,q()},(f)=>console.warn("Full class rasters",$,f));let h=!1,x=!1,C={...g1,lawnField:{value:M},lawnReady:{value:0},sportCover:{value:I},sportGrain:{value:M},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:M},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new D2.Vector3(1,1,1))},sceneClass:{value:K},sino:{value:G},evidence:{value:O},compareWater:{value:!1},satellite:{value:M},baseline:{value:0},outlines:{value:!0},cover:{value:W},chm:{value:M},bounds:{value:new D2.Vector4(w,R,P-w,S-R)},base:{value:V.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:B||M}},$1=$==="art/tsinghua/"?{REGIONAL:1}:{},X1=new D2.ShaderMaterial({uniforms:C,defines:$1,vertexShader:`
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
    }`}),M1=new D2.Group,G1=72,N1=[],A1=new Uint32Array((V.cols-1)*(V.rows-1)*6),u=0,H1=new D2.BufferAttribute(A1,1);for(let f=0;f<V.rows-1;f+=G1)for(let m=0;m<V.cols-1;m+=G1){let q1=Math.min(m+G1,V.cols-1),U1=Math.min(f+G1,V.rows-1),a1=u,Q2=1/0,t1=-1/0;for(let $2=f;$2<=U1;$2++)for(let q2=m;q2<=q1;q2++){let Q1=$2*V.cols+q2;if(Q2=Math.min(Q2,D[Q1]),t1=Math.max(t1,D[Q1]),$2===U1||q2===q1)continue;A1[u++]=Q1,A1[u++]=Q1+V.cols,A1[u++]=Q1+1,A1[u++]=Q1+V.cols,A1[u++]=Q1+V.cols+1,A1[u++]=Q1+1}let K2=new D2.BufferGeometry;K2.setAttribute("position",t),K2.setAttribute("normal",i),K2.setIndex(H1),K2.setDrawRange(a1,u-a1),K2.boundingBox=new D2.Box3(new D2.Vector3(w+m*d,Q2/100,R+f*d),new D2.Vector3(w+q1*d,t1/100,R+U1*d)),K2.boundingSphere=K2.boundingBox.getBoundingSphere(new D2.Sphere);let e1=new D2.Mesh(K2,X1);N1.push(e1),M1.add(e1)}let D1=new D2.ShaderMaterial({uniforms:C,defines:{...$1,SOLID:1},vertexShader:X1.vertexShader,fragmentShader:X1.fragmentShader}),x1=[];for(let f=0;f<V.rows-1;f+=G1)for(let m=0;m<V.cols-1;m+=G1)x1.push([m,f,Math.min(m+G1,V.cols-1),Math.min(f+G1,V.rows-1)]);b8.then(()=>q7(W.image)).then((f)=>{if(!f)return;let m=x1.map(([U1,a1,Q2,t1])=>{let K2=Math.max(0,Math.floor(U1/(V.cols-1)*f.width)-1),e1=Math.min(f.width-1,Math.ceil(Q2/(V.cols-1)*f.width)+1),$2=Math.max(0,Math.floor(a1/(V.rows-1)*f.height)-1),q2=Math.min(f.height-1,Math.ceil(t1/(V.rows-1)*f.height)+1);for(let Q1=$2>>4;Q1<=q2>>4;Q1++)for(let O1=K2>>4;O1<=e1>>4;O1++)if(!f.full[Q1*f.cols+O1])return!1;return!0});if(!m.some(Boolean))return;let q1=new D2.Mesh(new D2.BufferGeometry,D1);q1.geometry.setAttribute("position",new D2.Float32BufferAttribute(new Float32Array(9),3)),q1.geometry.setAttribute("normal",new D2.Float32BufferAttribute(new Float32Array(9),3)),q1.frustumCulled=!1,a8(q1,()=>{q1.geometry.dispose(),N1.forEach((U1,a1)=>{if(m[a1])U1.material=D1}),q()})}).catch((f)=>console.warn("Ground coverage",f));let h1=new D2.BufferGeometry;h1.setAttribute("position",t),h1.setAttribute("normal",i),h1.setIndex(H1),h1.boundingBox=N1.reduce((f,m)=>f.union(m.geometry.boundingBox),new D2.Box3),h1.boundingSphere=h1.boundingBox.getBoundingSphere(new D2.Sphere);let X2=new D2.Mesh(h1,X1);X2.visible=!1,M1.add(X2);let Z2=new Map;function p(f){if(Z2.has(f))return Z2.get(f);let m=Math.ceil((V.cols-1)/f),q1=Math.ceil((V.rows-1)/f),U1=new Uint32Array(m*q1*6),a1=0;for(let t1=0;t1<V.rows-1;t1+=f)for(let K2=0;K2<V.cols-1;K2+=f){let e1=Math.min(K2+f,V.cols-1),$2=Math.min(t1+f,V.rows-1),q2=t1*V.cols+K2,Q1=t1*V.cols+e1,O1=$2*V.cols+K2,l=$2*V.cols+e1;U1[a1++]=q2,U1[a1++]=O1,U1[a1++]=Q1,U1[a1++]=O1,U1[a1++]=l,U1[a1++]=Q1}let Q2=new D2.BufferAttribute(U1.subarray(0,a1),1);return Z2.set(f,Q2),Q2}return{mesh:M1,height:F,info:V,thematic:C,merge(f,m=1){let q1=m===!0?2:m||1,U1=q1>1?p(q1):H1;if(h1.index!==U1)h1.setIndex(U1);if(X2.visible===f)return;X2.visible=f;for(let a1 of N1)a1.visible=!f},detail(f,m,q1){if(f<0.6&&!x)x=!0,j8(()=>M8($+"lawn-field.webp",{priority:"low"})).then((U1)=>{U1.format=D2.RedFormat,U1.generateMipmaps=!1,U1.minFilter=D2.LinearFilter,U1.magFilter=D2.LinearFilter,U1.needsUpdate=!0,C.lawnField.value=U1,C.lawnReady.value=1,q()}).catch(()=>{x=!1});if(f>=0.16||C.sportReady.value||h)return;if(!V.sportsBounds?.some(([U1,a1,Q2,t1])=>m.x+q1>=U1&&m.x-q1<=Q2&&m.z+q1>=a1&&m.z-q1<=t1))return;h=!0,o3("athletics-grain").then((U1)=>{C.sportGrain.value=U1,C.sportReady.value=1,q()}).catch(()=>{}).finally(()=>{h=!1})},onChange(f){q=f},set(f,m){if(f==="baseline"&&m===1)z("satellite","sentinel-rgb.webp");if(f==="canopyHeights"&&m)z("chm","canopy.png",!0);if((f==="contours"||f==="districtView")&&m)z("districtTex","districts.png");C[f].value=m}}}async function q7($){let J=$?.width,X=$?.height;if(!J||!X||typeof OffscreenCanvas!=="function")return null;let N=Math.ceil(J/16),_=Math.ceil(X/16),Q=new Uint8Array(N*_).fill(1),V=128,Y=new OffscreenCanvas(J,V),W=Y.getContext("2d",{willReadFrequently:!0});if(!W)return null;for(let G=0;G<X;G+=V){let O=Math.min(V,X-G);W.clearRect(0,0,J,V),W.drawImage($,0,G,J,O,0,0,J,O);let K=W.getImageData(0,0,J,O).data;for(let I=0;I<O;I++){let B=(G+I>>4)*N,M=I*J*4;for(let q=0;q<J;q++)if(K[M+q*4+3]<1)Q[B+(q>>4)]=0}await new Promise((I)=>setTimeout(I,0))}return{width:J,height:X,cols:N,full:Q}}import*as T2 from"three";var g3="#606160",f3="#6b6d6a",n3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function P0($,J){if($.length<2)return $;let[X,N]=J||(([I,B])=>[B[1]-I[1],I[0]-B[0]])([$[0],$.at(-1)]),_=Math.hypot(X,N),Q=X/_,V=N/_,Y=-V,W=Q,G=0;for(let[I,B]of $)G+=I*Q+B*V;G/=$.length;let O=$.map(([I,B])=>I*Y+B*W),K=[Math.min(...O),Math.max(...O)];if($[0][0]*Y+$[0][1]*W>$.at(-1)[0]*Y+$.at(-1)[1]*W)K.reverse();return K.map((I)=>[G*Q+I*Y,G*V+I*W])}function r5($,J,X=n3.crosswalk.depth,N){let{bar:_,gap:Q}=n3.crosswalk,V=$.at(-1).d,Y=Math.floor((V+Q)/(_+Q)),W=(V-(Y-1)*(_+Q))/2,G=[];for(let O=0;O<Y;O++){let K=J($,W+O*(_+Q)),[I,B]=N||[K.nx,K.nz],M=X/(2*Math.hypot(I,B));G.push([[-1,1].map((q)=>[K.x+q*I*M,K.z+q*B*M]),_])}return G}var T7={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function A0({center:$,direction:J,length:X,movement:N}){let _=Math.hypot(...J),Q=J[0]/_,V=J[1]/_;return T7[N].map(([Y,W])=>[$[0]+X*(W*Q+Y*V),$[1]+X*(W*V-Y*Q)])}function a5($,J){let{band:X,stroke:N,crossing:_,polygon:Q,guideArrow:V}=J;for(let Y of $){let L=function(D,F,w){if(!q.has(D))q.set(D,{type:F,points:[]});q.get(D).points.push(w)},z=function(D=new Set){for(let[F,w]of q)if(!D.has(F)){if(w.points.length>=2)N(w.type,w.points);q.delete(F)}},W=Y.sections,G=Y.axis==="x",O=Y.name==="成府路",K=(D,F)=>G?[D,F]:[F,D],I=(D)=>Y.openings.some(([F,w])=>D>=F&&D<=w),B=(D,F,w)=>{let[R,P,S,d,b]=D;return K(R,F<0?P+(S-P)*w:d+(b-d)*w)};for(let D of Y.links){let F=D.kind==="footway",w=D.kind==="cycleway";J.link(D.points,F?2.2:w?3.3:D.kind==="service"?4.2:6,F?"#b9b2a2":f3,F?2:1)}let M=(D,F)=>Y.shoulderOpenings[D].some(([w,R])=>F>=w&&F<=R),q=new Map;for(let D=0;D<W.length;D++){let b=function(t,W1,i){d.add(t),L(t,W1,i)},[F,w,R,P,S]=W[D];if(D){let[t,W1,i,h,x]=W[D-1],C=(F+t)/2,$1=(X1,M1,G1,N1,A1,u,H1)=>X(K(t,X1),K(t,M1),K(F,G1),K(F,N1),A1,u,H1);$1(W1,x,S,w,g3,0.09,1);{if(!I(C)&&(h-i>0.45||P-R>0.45)){if($1(i,h,P,R,O?"#b5b2a5":"#7b9055",0.115,O?2:5),!O&&h-i>1.2&&P-R>1.2)$1(i,i+0.2,R+0.2,R,"#b7b2a3",0.125,0),$1(h-0.2,h,P,P-0.2,"#b7b2a3",0.125,0)}if(!G&&!M(1,C)){let X1=(M1)=>M1<135?1.15+0.8*Math.max(0,(M1+460)/595):2.1;$1(x,x+X1(t),S+X1(F),S,"#b8ad9c",0.074,2)}else if(O)for(let X1 of[-1,1]){if(M(X1<0?0:1,C))continue;let M1=X1<0?W1:x,G1=X1<0?w:S;$1(M1,M1+X1*1.5,G1+X1*1.5,G1,"#a4a58a",0.092,1),$1(M1+X1*1.5,M1+X1*4.7,G1+X1*4.7,G1+X1*1.5,"#999a93",0.087,1)}}}if(I(F)){z();continue}let d=new Set;if(P-R<0.45)b("center","opposing",K(F,(P+R)/2));for(let t of[-1,1]){let W1=t<0?w:S;if(!M(t<0?0:1,F))b("edge"+t,"edge",K(F,W1-t*0.28));if(Y.dividedRuns.some(([h,x,C])=>h===t&&F>=x&&F<=C)){let h=Y.dividedLanes;for(let x=1;x<h;x++)b(t+"lane"+x,"lane",B(W[D],t,x/h))}else if(G)b("cycle"+t,"edge",K(F,W1-t*2.65));if(D%22===12){let h=(G?1:-1)*t;V(B(W[D],t,0.5),G?[h,0]:[0,h])}}z(d)}z();for(let D of Y.crossingStations){let F=W.findIndex((b)=>b[0]>=D);if(F<=0)continue;let w=W[F-1],R=W[F],P=(D-w[0])/(R[0]-w[0]),S=(b)=>w[b]+P*(R[b]-w[b]),d=S(3)-S(2)>1?[[S(1),S(2)],[S(3),S(4)]]:[[S(1),S(4)]];for(let[b,t]of d)_([K(D,b+0.25),K(D,t-0.25)],4);for(let b of[-1,1]){let t=(G?1:-1)*b,W1=D-t*4.1,i=b<0?S(1):S(3),h=b<0?S(2):S(4);N("stop",[K(W1,i+0.25),K(W1,h-0.25)])}}if(!G){let D=W.find((S)=>S[0]>=144),F=W.find((S)=>S[0]>=168),w=(D[2]+D[3])/2,R=(F[2]+F[3])/2,P=(S)=>K(D[0]+(F[0]-D[0])*S,w+(R-w)*S);for(let S=1;S<11;S++){let d=S/11,[b,t]=P(d),W1=d*1.75;Q([[b-W1,t+0.85],[b+W1,t-0.85],[b+W1,t-0.55],[b-W1,t+1.15]],"#e2decd",0.158)}}}}function t5($,J){let{stroke:X,polygon:N,profile:_,atDistance:Q,flat:V,quad:Y,beam:W}=J;for(let G of $.edges)X("seam",G);for(let G of $.observedEdges)X("curbJoint",G);for(let G of $.parking)N(G.ring,"#96948b",0.074);for(let G of $.bikes)N(G.ring,"#b2aa9b",0.074);for(let G of $.parking)for(let O of G.rows)X("parking",O);for(let G of $.bikes)for(let[O,K]of G.rows){let I=V(...O,0.73),B=V(...K,0.73);W(V(...O,0.07),I,0.052,"#827e72"),W(I,B,0.052,"#a29e92"),W(B,V(...K,0.07),0.052,"#827e72")}for(let G of $.stairs){let O=_(G.points,1.25),K=O.at(-1).d,I=G.count||Math.max(2,Math.round(K/0.43)),B=(L,z)=>[-1,1].map((D)=>V(L.x+D*L.nx*G.width/2,L.z+D*L.nz*G.width/2,z)),M=B(O[0],0.085),q;for(let L=1;L<=I;L++){let z=B(Q(O,L*K/I),0.085),D=Math.max(...[...M,...z].map((w)=>w[1])),F=([w,,R],P)=>[w,P,R];if(Y(F(M[0],D),F(M[1],D),F(z[1],D),F(z[0],D),L%2?"#b1aa97":"#b9b19e"),q!==void 0)Y(F(M[0],q),F(M[1],q),F(M[1],D),F(M[0],D),"#948d7c");q=D,M=z}}for(let G of $.fixtures){let[O,K]=G.p;if(G.type==="bollard"){W(V(O,K,0.04),V(O,K,0.85),0.18,"#787971");continue}let[I,B]=G.dir,M=(q,L,z)=>V(O+q*I-L*B,K+q*B+L*I,z);if(W(M(-3.4,0,0),M(-3.4,0,2.9),0.12,"#6f777a"),Y(M(-3.4,-0.05,1.7),M(-3.4,0.55,1.7),M(-3.4,0.55,2.85),M(-3.4,-0.05,2.85),"#c9cfd2"),W(M(-3.4,0.25,2.86),M(-3.4,0.25,2.98),0.62,"#3f6f9a"),G.shelter){for(let F of[-2.8,0,2.8])W(M(F,0.95,0),M(F,0.95,2.55),0.1,"#737a7d"),W(M(F,-0.19999999999999998,0),M(F,-0.19999999999999998,2.55),0.08,"#737a7d");let D=(F,w,R)=>M(F,w,R);Y(D(-3.1,-0.6,2.75),D(3.1,-0.6,2.75),D(3.1,1.2,2.75),D(-3.1,1.2,2.75),"#c8cbca"),Y(D(-3.1,-0.6,2.55),D(3.1,-0.6,2.55),D(3.1,1.2,2.55),D(-3.1,1.2,2.55),"#8e9394");for(let[F,w,R,P]of[[-3.1,-0.6,3.1,-0.6],[-3.1,1.2,3.1,1.2],[-3.1,-0.6,-3.1,1.2],[3.1,-0.6,3.1,1.2]])Y(D(F,w,2.55),D(R,P,2.55),D(R,P,2.75),D(F,w,2.75),"#aeb2b2");Y(M(-2.8,0.95,0.25),M(2.8,0.95,0.25),M(2.8,0.95,2.2),M(-2.8,0.95,2.2),"#93a3a6");for(let F of[0.83,1.0699999999999998])Y(M(2.15,F,0.1),M(2.8,F,0.1),M(2.8,F,2.1),M(2.15,F,2.1),"#d9dcd4");Y(M(2.15,0.83,2.1),M(2.8,0.83,2.1),M(2.8,1.0699999999999998,2.1),M(2.15,1.0699999999999998,2.1),"#9ea3a3")}if(G.bench||G.shelter)W(M(-1.6,0.55,0.46),M(1.6,0.55,0.46),0.38,"#8a8f90")}}var Y3="#eee9d9",e5="#c7c6b6",C0=new Map;function I8($){if(!C0.has($))C0.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return C0.get($)}var q0=g3,R7="#999791";async function $6(){let $=F3("art/environment/city-first.webp"),[J,X,N,_]=await Promise.all([o2("art/3d/surfaces.json",{fetcher:L8}),o2("data/zhongguancun-avenue.json",{fetcher:L8}),j8((Y)=>M8($||"art/environment/city-preview.webp?v=16200",Y?{cache:"reload"}:void 0)),j8((Y)=>M8("art/environment/city-land.webp?v=3",Y?{cache:"reload"}:void 0))]);N.anisotropy=4,g1.envCityMap.value=N,N.userData.standIn=Boolean($),g1.envLandMap.value=_;let Q=(Y)=>o2(Y,{read:"blob"}).then((W)=>new Response(W.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),V=b8.then(()=>Promise.all([Q("art/3d/paving.bin.gz"),Q("art/3d/bridge-decks.bin.gz"),o2("art/3d/footbridges.json")])).then(([Y,W,G])=>({packed:Y,deckBuffer:W,footbridges:G}));return{data:J,avenue:X,context:N,heavy:V}}function J6($,J,X,N,{data:_,avenue:Q,context:V,heavy:Y},W){let G=V,O=N,K=new T2.Group,I=new T2.Group,B=new T2.Group,M=new Map;$.add(K,I),B.visible=!1,K.add(B);let[q,L,z,D]=Z3,F=new T2.PlaneGeometry(z-q,D-L,180,150);F.rotateX(-Math.PI/2),F.translate((z+q)/2,0,(L+D)/2);let w=F.attributes.position;for(let C=0;C<w.count;C++)w.setY(C,N(w.getX(C),w.getZ(C))-0.7);let R=new T2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${Y8}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),P=new T2.Mesh(F,R);P.renderOrder=k5,$.add(P);let S=!1,d=0;if(G.userData.standIn)N3.then(()=>j8(()=>M8("art/environment/city-preview.webp?v=16200"))).then((C)=>{if(C.anisotropy=4,g1.envCityMap.value===G)g1.envCityMap.value=C,X();G.dispose(),G=C},(C)=>console.warn("City map",C));function b(C){let $1=p2().textureSize>=1024?6:3;if(S||C>$1||Date.now()<d)return;S=!0,E3.then(()=>M8("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((X1)=>{X1.anisotropy=4,g1.envCityMap.value=X1,G.dispose(),X()},()=>{S=!1,d=Date.now()+30000})}let t=[],W1=!1,h={data:_,roads:K,sports:I,outer:P,guide:B,detail:b,setWide:(C)=>{W1=C;for(let $1 of t)$1.setWide(C)}};Promise.all([Y,r8()]).then(([C])=>Q3(()=>x(C))).catch((C)=>console.error("Campus surfaces",C));function x({packed:C,deckBuffer:$1,footbridges:X1}){function M1(E,j,g,v,c,Y1=0,T1=null){let o=E.id+":"+Math.floor(j[0]/175)+","+Math.floor(j[2]/175),V1=M.get(o);if(!V1)V1={group:E,p:[],c:[],k:[],a:[]},M.set(o,V1);if(V1.p.push(...j,...g,...v),V1.c.push(...c,...c,...c),V1.k.push(Y1,Y1,Y1),E===I)V1.a.push(...T1?T1.flat():[0,0,0,0,0,0,0,0,0])}function G1(E,j,g){return[E,O(E,j)+g,j]}function N1(E,j,g,v,c,Y1,T1=0,o=null){M1(E,j,g,v,Y1,T1,o&&[o[0],o[1],o[2]]),M1(E,j,v,c,Y1,T1,o&&[o[0],o[2],o[3]])}let A1={groundExtent:W?.groundExtent??{value:null},extentBounds:W?.bounds??{value:new T2.Vector4(0,0,1,1)}},u=2,H1={value:0},D1=new T2.Vector2,x1=(E)=>new T2.ShaderMaterial({side:T2.DoubleSide,uniforms:{...J.thematic,...A1,...E?{linePixel:H1}:{}},defines:{...W?.groundExtent?{GROUND_EXTENT:1}:{},...E?{LINES:1}:{}},...E?{transparent:!0,depthWrite:!1,blending:T2.CustomBlending,blendEquation:T2.AddEquation,blendSrc:T2.SrcAlphaFactor,blendDst:T2.OneMinusSrcAlphaFactor,blendSrcAlpha:T2.ZeroFactor,blendDstAlpha:T2.OneFactor}:{},vertexShader:`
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
    }`}),h1=x1(!1),X2=x1(!0);function Z2(E,j,g){if(!g.isOrthographicCamera){H1.value=0;return}let v=E.getRenderTarget(),c=v?v.height:E.getDrawingBufferSize(D1).y;H1.value=(g.top-g.bottom)/g.zoom/Math.max(1,c)}function p(E,j=2.4){let g=[],v=0;for(let c=1;c<E.length;c++){let[Y1,T1]=E[c-1],[o,V1]=E[c],v1=o-Y1,C1=V1-T1,r1=Math.hypot(v1,C1);if(r1<0.003)continue;let E1=Math.ceil(r1/j);for(let d1=0;d1<E1;d1++)g.push([Y1+v1*d1/E1,T1+C1*d1/E1,v+r1*d1/E1]);v+=r1}if(v)g.push([...E.at(-1),v]);return g.map(([c,Y1,T1],o)=>{let V1=g[Math.max(0,o-1)],v1=g[Math.min(g.length-1,o+1)],C1=v1[0]-V1[0],r1=v1[1]-V1[1],E1=Math.hypot(C1,r1)||1;return{x:c,z:Y1,d:T1,nx:-r1/E1,nz:C1/E1}})}function f(E,j,g){let v=E.x+j*E.nx,c=E.z+j*E.nz;return[v,g===null?O(v,c):g,c]}function m(E,j,g){let v={};for(let c of["x","z","nx","nz","d"])v[c]=E[c]+(j[c]-E[c])*g;return v}function q1(E,j,g,v,c,Y1,T1=0,o=null){let V1=I8(c);for(let v1=1;v1<j.length;v1++){let C1=j[v1-1],r1=j[v1];if(r1.d<=C1.d)continue;for(let E1=C1.d;E1<r1.d-0.00001;){let d1=o?o[0]+o[1]:1,P1=E1-Math.floor((E1+0.0000001)/d1)*d1,B2=!o||P1<o[0]-0.0000001,U2=o?Math.min(r1.d,E1-P1+(B2?o[0]:d1)):r1.d;if(B2){let L2=m(C1,r1,(E1-C1.d)/(r1.d-C1.d)),F2=m(C1,r1,(U2-C1.d)/(r1.d-C1.d)),R2=[[L2,-1],[L2,1],[F2,1],[F2,-1]],N2=R2.map(([k2,G2])=>{let n2=f(k2,g+G2*v/2,null);return n2[1]+=Y1,n2});N1(E,...N2,V1,T1,E===I?R2.map(([k2,G2])=>[k2.nx*G2*v/2,0,k2.nz*G2*v/2]):null)}E1=U2}}}function U1(E,j,g,v,c){let Y1=new T2.Vector3(...j),T1=new T2.Vector3(...g),o=T1.clone().sub(Y1).normalize(),V1=new T2.Vector3().crossVectors(o,Math.abs(o.y)>0.9?new T2.Vector3(1,0,0):new T2.Vector3(0,1,0)).normalize().multiplyScalar(v/2),v1=new T2.Vector3().crossVectors(o,V1).normalize().multiplyScalar(v/2),C1=(P1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([B2,U2])=>P1.clone().addScaledVector(V1,B2).addScaledVector(v1,U2).toArray()),r1=C1(Y1),E1=C1(T1),d1=I8(c);for(let P1=0;P1<4;P1++)N1(E,r1[P1],r1[(P1+1)%4],E1[(P1+1)%4],E1[P1],d1);N1(E,...E1,d1)}let a1=new DataView(C);for(let E=0;E<a1.byteLength;E+=14){let j=a1.getUint16(E+12,!0),g=[0,4,8].map((v)=>G1(a1.getInt16(E+v,!0)/16,a1.getInt16(E+v+2,!0)/16,0.032));M1(K,...g,I8(j===1?f3:j===4?"#a09b90":R7),j)}let Q2=Q.sections,t1=[Q2[0][0]-4,Q2.at(-1)[0]+4],K2=(E,j)=>{if(j<t1[0]||j>t1[1])return!1;let g=Q2[Math.max(0,Math.min(Q2.length-1,Math.round((j-Q2[0][0])/2)))];return E>g[1]+0.6&&E<g[3]-0.6},e1=new DataView($1);for(let E=0;E<e1.byteLength;E+=40){if(e1.getUint8(E+39))continue;let j=[0,12,24].map((c)=>[0,4,8].map((Y1)=>e1.getFloat32(E+c+Y1,!0))),g=[36,37,38].map((c)=>e1.getUint8(E+c)),v=g[0]===119&&g[1]===122&&g[2]===118;if(!v&&j.every(([c,,Y1])=>K2(c,Y1)))continue;M1(K,...j,v?I8(j[0][0]>380?g3:f3):g.map((c)=>c/255),v?1:0)}function $2(E,j){let g=1;while(g<E.length-1&&E[g].d<j)g++;let v=E[g-1],c=E[g];return m(v,c,T2.MathUtils.clamp((j-v.d)/(c.d-v.d),0,1))}function q2(E,j,g=0){let v=n3[E];q1(K,j,g,v.width,v.color||Y3,v.lift??0.158,0,v.pattern)}function Q1(E,j,g){for(let[v,c]of r5(p(P0(E,g),1),$2,j,g))q1(K,p(v,1),0,c,"#dedbcc",0.162)}function O1(E,j,g){let v=T2.ShapeUtils.triangulateShape(E.map(([c,Y1])=>new T2.Vector2(c,Y1)),[]);for(let c of v)M1(K,...c.map((Y1)=>G1(...E[Y1],g)),I8(j))}let l=Q.sections,u1=(E)=>Q.openings.some(([j,g])=>E>=j&&E<=g),Y2=(E,j)=>(E??Q.openings).some(([g,v])=>j>=g&&j<=v);function s1(E,j,g){return G1(E,j,g)}function H2(E,j){if(j<l[0][0]||j>l.at(-1)[0])return!1;let g=Math.min(l.length-1,Math.round((j-l[0][0])/2));return E>=l[g][1]-0.45&&E<=l[g][3]+0.45}function M2(E,j){let g=E.findIndex((T1)=>T1[0]>=j);if(g<=0)return g===0?E[0]:E.at(-1);let v=E[g-1],c=E[g],Y1=(j-v[0])/(c[0]-v[0]);return v.map((T1,o)=>T1+(c[o]-T1)*Y1)}let V2=Q.junction.verges;for(let E=1;E<l.length;E++){let[j,g,,v]=l[E-1],[c,Y1,,T1]=l[E];if(j<V2[0][0]||c>V2.at(-1)[0]||u1((j+c)/2))continue;let[,o,V1]=M2(V2,j),[,v1,C1]=M2(V2,c);for(let[r1,E1,d1,P1]of[[o,g,Y1,v1],[v,V1,C1,T1]])N1(K,G1(r1,j,0.052),G1(E1,j,0.052),G1(d1,c,0.052),G1(P1,c,0.052),I8("#9a958b"),2)}let H=(E)=>{let j=l[0][0],g=l.at(-1)[0],v=[];return E.forEach((c,Y1)=>{let T1=E[Y1-1];if(T1){for(let o of T1[1]<c[1]?[j,g]:[g,j])if((T1[1]-o)*(c[1]-o)<0)v.push([T1[0]+(c[0]-T1[0])*(o-T1[1])/(c[1]-T1[1]),o])}if(c[1]>=j&&c[1]<=g)v.push(c)}),v};for(let E of Q.sides){let j=H(E.points);if(j.length<2)continue;let g=p(j,1.7),v=E.kind==="footway",c=E.kind==="cycleway";q1(K,g,0,v?2.45:c?3.1:4.4,v?"#9c968c":q0,0.067,v?2:1)}for(let E=1;E<l.length;E++){let[j,g,v,c]=l[E-1],[Y1,T1,o,V1]=l[E],v1=(r1,E1,d1,P1,B2,U2,L2)=>{let F2=Math.max(1,Math.ceil(Math.max(Math.abs(E1-r1),Math.abs(d1-P1))/2));for(let R2=0;R2<F2;R2++){let N2=R2/F2,k2=(R2+1)/F2;N1(K,s1(r1+(E1-r1)*N2,j,B2),s1(r1+(E1-r1)*k2,j,B2),s1(P1+(d1-P1)*k2,Y1,B2),s1(P1+(d1-P1)*N2,Y1,B2),I8(U2),L2)}};v1(g,v,o,T1,0.09,q0,1),v1(v,c,V1,o,0.09,q0,1);let C1=(j+Y1)/2;if(!Y2(Q.medianGaps,C1))v1(v-0.22,v+0.22,o+0.22,o-0.22,0.16,"#c2baa1",0);if(!Y2(Q.kerbOpenings?.west,C1))v1(g-0.16,g+0.1,T1+0.1,T1-0.16,0.12,"#a8a596",0);if(!Y2(Q.kerbOpenings?.east,C1))v1(c-0.1,c+0.16,V1+0.16,V1-0.1,0.12,"#a8a596",0);if(E%28===0&&!u1(j))for(let[r1,E1]of[[(g+v)/2,1],[(v+c)/2,-1]]){let d1=(B2,U2)=>G1(r1+U2,j+E1*B2,0.18),P1=I8("#afd6d9");N1(B,d1(-1.9,-0.18),d1(-1.9,0.18),d1(0.3,0.18),d1(0.3,-0.18),P1),M1(B,d1(0.3,-0.72),d1(0.3,0.72),d1(2,0),P1)}}function A(E){let j=Q.openings.find(([c,Y1])=>E>=c&&E<=Y1),[g,v]=j?[j[0]-20,j[1]+20]:[E-12,E+12];return[M2(l,v)[2]-M2(l,g)[2],v-g]}for(let E of Q.markings)if(E.type==="crosswalk"){let j=E.points.reduce((g,v)=>g+v[1],0)/E.points.length;Q1(E.points,E.depth,A(j))}else if(E.type==="arrow")O1(A0(E),Y3,0.16);else q2(E.type,p(E.points,1.4));let a={profile:p,atDistance:$2,flat:G1,crossing:Q1,polygon:O1,link:(E,j,g,v)=>q1(K,p(E,1.8),0,j,g,0.068,v),stroke:(E,j)=>q2(E,p(j,1.4)),beam:(E,j,g,v)=>U1(K,E,j,g,v),quad:(E,j,g,v,c)=>N1(K,E,j,g,v,I8(c)),band:(E,j,g,v,c,Y1,T1)=>{let o=Math.max(1,Math.ceil(Math.max(Math.hypot(j[0]-E[0],j[1]-E[1]),Math.hypot(g[0]-v[0],g[1]-v[1]))/2)),V1=(v1,C1,r1)=>G1(v1[0]+(C1[0]-v1[0])*r1/o,v1[1]+(C1[1]-v1[1])*r1/o,Y1);for(let v1=0;v1<o;v1++)N1(K,V1(E,j,v1),V1(E,j,v1+1),V1(v,g,v1+1),V1(v,g,v1),I8(c),T1)},guideArrow:(E,j)=>{let g=A0({center:E,direction:j,length:3.6,movement:"through"}),v=T2.ShapeUtils.triangulateShape(g.map(([c,Y1])=>new T2.Vector2(c,Y1)),[]);for(let c of v)M1(B,...c.map((Y1)=>G1(...g[Y1],0.18)),I8("#afd6d9"))}},J1=(E)=>E.reduce((j,g,v)=>v?j+Math.hypot(g[0]-E[v-1][0],g[1]-E[v-1][1]):0,0);a5(_.citySections.map((E)=>({...E,links:E.links.filter((j)=>j.kind!=="cycleway"||J1(j.points)>=12)})),a),t5(_.campusStreets,a);function r(E,j){return _.citySections.some((g)=>{let[v,c]=g.axis==="x"?[E,j]:[j,E];if(v<g.sections[0][0]||v>g.sections.at(-1)[0])return!1;let[,Y1,,,T1]=M2(g.sections,v);return c>=Y1-1&&c<=T1+1&&g.crossingStations.some((o)=>Math.abs(o-v)<9)})}function e(E,j){return _.citySections.some((g)=>{let[v,c]=g.axis==="x"?[E,j]:[j,E];if(v<g.sections[0][0]||v>g.sections.at(-1)[0])return!1;let[,Y1,,,T1]=M2(g.sections,v);return c>=Y1-6&&c<=T1+6})}let R1=Q.markings.filter((E)=>E.type==="crosswalk").map((E)=>{let j=E.points.reduce((g,v)=>g+v[1],0)/E.points.length;return P0(E.points,A(j))}),z1=(E,j)=>R1.some(([g,v])=>{let c=v[0]-g[0],Y1=v[1]-g[1],T1=Math.max(0,Math.min(1,((E-g[0])*c+(j-g[1])*Y1)/(c*c+Y1*Y1)));return Math.hypot(g[0]+c*T1-E,g[1]+Y1*T1-j)<5});for(let{p:E,axis:j,width:g,marked:v}of _.crossings){let[c,Y1]=E,[T1,o]=j,V1=-o,v1=T1;if(H2(c,Y1)||z1(c,Y1)||r(c,Y1)||v==="location only"&&e(c,Y1))continue;Q1([[c-V1*g/2,Y1-v1*g/2],[c+V1*g/2,Y1+v1*g/2]],3.3)}for(let E of _.imagePaint.filter((j)=>!H2(...j.points[0])))q1(K,p(E.points),0,E.width,E.color,0.121);for(let[,E]of _.curbs){let j=p(E,1);for(let g=1;g<j.length;g++){let v=j[g-1],c=j[g];U1(K,[v.x,O(v.x,v.z)+0.12,v.z],[c.x,O(c.x,c.z)+0.12,c.z],0.145,"#bab6a6")}}let I1=[];for(let{p:E,axis:j,width:g}of _.signals){if(I1.some((v1)=>Math.hypot(v1[0]-E[0],v1[1]-E[1])<9))continue;I1.push(E);let[v,c]=j,Y1=E[1]+v*(g/2+0.8),T1=E[0]-c*(g/2+0.8);if(H2(...E)){let[,v1,,C1]=M2(l,Y1);T1=c>0?v1-0.7:C1+0.7}let o=O(T1,Y1);U1(K,[T1,o,Y1],[T1,o+4.5,Y1],0.14,e5);let V1=[T1+c*2.8,o+4.35,Y1-v*2.8];U1(K,[T1,o+4.35,Y1],V1,0.13,e5),U1(K,[V1[0],V1[1]-0.72,V1[2]],V1,0.3,"#404845");for(let v1=0;v1<3;v1++){let C1=[V1[0]-v*0.17,V1[1]-0.13-0.23*v1,V1[2]-c*0.17];U1(K,C1,[C1[0]-v*0.05,C1[1],C1[2]-c*0.05],0.13,["#ad7465","#a79764","#688b75"][v1])}}let b1=N,p1={walk:I8("#8f928e"),fascia:I8("#bec1c0"),soffit:I8("#959a9a"),panel:I8("#c9cbc8"),inner:I8("#b3b5b2"),rail:"#7d878b",pier:"#c2bfb7",tread:I8("#aaa79e"),riser:I8("#8e8b83")},_1=0.9,o1=1.15,W2=(E,j,g)=>[E[0]+j[0]*g,E[1]+j[1]*g],j1=(E,j)=>{let g=j[0]-E[0],v=j[1]-E[1],c=Math.hypot(g,v)||1;return[g/c,v/c]},K1=(E,j)=>[E[0],j,E[1]];function A2(E,j,g,v,c){let Y1=[c[0]*0.08,c[1]*0.08],o=[E[0]-Y1[0],E[1]-Y1[1]],V1=[j[0]-Y1[0],j[1]-Y1[1]],v1=[E[0]+Y1[0],E[1]+Y1[1]],C1=[j[0]+Y1[0],j[1]+Y1[1]];N1(K,K1(v1,g-_1*0.5),K1(C1,v-_1*0.5),K1(C1,v+0.3),K1(v1,g+0.3),p1.panel),N1(K,K1(o,g),K1(V1,v),K1(V1,v+0.3),K1(o,g+0.3),p1.inner),N1(K,K1(v1,g+0.3),K1(C1,v+0.3),K1(V1,v+0.3),K1(o,g+0.3),p1.panel);let r1=Math.hypot(j[0]-E[0],j[1]-E[1]),E1=Math.max(1,Math.round(r1/1.5));for(let d1=0;d1<=E1;d1++){let P1=d1/E1,B2=g+(v-g)*P1,U2=E[0]+(j[0]-E[0])*P1,L2=E[1]+(j[1]-E[1])*P1;U1(K,[U2,B2+0.3,L2],[U2,B2+o1,L2],0.06,p1.rail)}for(let d1 of[0.7,o1])U1(K,[E[0],g+d1,E[1]],[j[0],v+d1,j[1]],d1===o1?0.07:0.045,p1.rail)}function y2(E,j,g,v,c,Y1=[!0,!0],T1=_1){let o=j1(E,j),V1=[-o[1],o[0]],v1=c/2,C1=[E[0]+V1[0]*v1,E[1]+V1[1]*v1],r1=[E[0]-V1[0]*v1,E[1]-V1[1]*v1],E1=[j[0]+V1[0]*v1,j[1]+V1[1]*v1],d1=[j[0]-V1[0]*v1,j[1]-V1[1]*v1];N1(K,K1(C1,g),K1(E1,v),K1(d1,v),K1(r1,g),p1.walk),N1(K,K1(C1,g-T1),K1(E1,v-T1),K1(d1,v-T1),K1(r1,g-T1),p1.soffit);for(let[P1,B2]of[[C1,E1],[r1,d1]])N1(K,K1(P1,g),K1(B2,v),K1(B2,v-T1),K1(P1,g-T1),p1.fascia);if(Y1[0])A2(C1,E1,g,v,V1);if(Y1[1])A2(r1,d1,g,v,[-V1[0],-V1[1]])}function $8(E,j,g,v,c=_1){let Y1=[-j[1],j[0]],T1=v/2,o=[E[0]+Y1[0]*T1,E[1]+Y1[1]*T1],V1=[E[0]-Y1[0]*T1,E[1]-Y1[1]*T1];return N1(K,K1(o,g),K1(V1,g),K1(V1,g-c),K1(o,g-c),p1.fascia),[o,V1]}function b2(E,j,g=0.7){let v=b1(E[0],E[1]);if(j-v<0.3)return;U1(K,[E[0],v,E[1]],[E[0],j,E[1]],g,p1.pier)}for(let E of X1?.bridges||[]){let j=E.width,g=-1/0;for(let o of E.decks)for(let V1=1;V1<o.length;V1++)for(let v1=0;v1<=1;v1+=0.05){let C1=o[V1-1][0]+(o[V1][0]-o[V1-1][0])*v1,r1=o[V1-1][1]+(o[V1][1]-o[V1-1][1])*v1;g=Math.max(g,b1(C1,r1))}let v=g+5+_1,c=(o)=>o[0].toFixed(1)+","+o[1].toFixed(1),Y1=new Map;for(let o of E.flights){if(!Y1.has(c(o.at)))Y1.set(c(o.at),[]);Y1.get(c(o.at)).push(o)}let T1=new Map;for(let o of E.decks)for(let V1 of[o[0],o.at(-1)])T1.set(c(V1),(T1.get(c(V1))||0)+1);for(let o of E.decks)for(let V1=1;V1<o.length;V1++){let v1=o[V1-1],C1=o[V1],r1=j1(v1,C1),E1=[-r1[1],r1[0]],d1=[!1,!1];for(let[P1,B2,U2]of[[v1,-1,!0],[C1,1,!1]]){if(U2?V1!==1:V1!==o.length-1)continue;let L2=Y1.get(c(P1))||[],F2=T1.get(c(P1))>1,R2=L2.length?Math.max(...L2.map((G2)=>G2.width))+0.3:F2?j/2:0.4,N2=W2(P1,r1,B2*R2);if(y2(U2?N2:P1,U2?P1:N2,v,v,j,[!L2.some((G2)=>G2.dir[0]*E1[0]+G2.dir[1]*E1[1]>0.5),!L2.some((G2)=>G2.dir[0]*E1[0]+G2.dir[1]*E1[1]<-0.5)]),!F2){let[G2,n2]=$8(N2,r1,v,j);if(!L2.some((f2)=>f2.dir[0]*r1[0]*B2+f2.dir[1]*r1[1]*B2>0.5))A2(G2,n2,v,v,[r1[0]*B2,r1[1]*B2])}let k2=b1(P1[0],P1[1]);U1(K,[P1[0]-E1[0]*j*0.25,k2,P1[1]-E1[1]*j*0.25],[P1[0]-E1[0]*j*0.25,v-_1,P1[1]-E1[1]*j*0.25],0.8,p1.pier),U1(K,[P1[0]+E1[0]*j*0.25,k2,P1[1]+E1[1]*j*0.25],[P1[0]+E1[0]*j*0.25,v-_1,P1[1]+E1[1]*j*0.25],0.8,p1.pier),U1(K,[P1[0]-E1[0]*j*0.42,v-_1-0.35,P1[1]-E1[1]*j*0.42],[P1[0]+E1[0]*j*0.42,v-_1-0.35,P1[1]+E1[1]*j*0.42],0.7,p1.pier)}if(y2(v1,C1,v,v,j),V1<o.length-1){let P1=j/2,B2=C1,U2=[[-P1,-P1],[P1,-P1],[P1,P1],[-P1,P1]].map(([L2,F2])=>[B2[0]+r1[0]*L2+E1[0]*F2,B2[1]+r1[1]*L2+E1[1]*F2]);N1(K,...U2.map((L2)=>K1(L2,v+0.004)),p1.walk),N1(K,...U2.map((L2)=>K1(L2,v-_1)),p1.soffit)}}for(let o of E.flights){let{dir:V1,width:v1}=o,C1=E.decks.find((g2)=>c(g2[0])===c(o.at)||c(g2.at(-1))===c(o.at)),r1=C1?c(C1[0])===c(o.at)?j1(C1[1],C1[0]):j1(C1.at(-2),C1.at(-1)):V1,d1=Math.abs(V1[0]*-r1[1]+V1[1]*r1[0])>0.5?W2(W2(o.at,r1,v1/2+0.15),V1,j/2):W2(o.at,V1,v1+0.3),P1=W2(d1,V1,14),B2=v-b1(P1[0],P1[1]),U2=Math.max(4,Math.round(B2/0.155)),L2=B2/U2,F2=0.3,R2=Math.floor(U2/2),N2=1.6,k2=(g2)=>g2*F2+(g2>R2?N2-F2:0),G2=[-V1[1],V1[0]],n2=v1/2,f2=(g2,r2,J8)=>[d1[0]+V1[0]*g2+G2[0]*n2*J8,r2,d1[1]+V1[1]*g2+G2[1]*n2*J8];for(let g2=0;g2<U2;g2++){let r2=v-(g2+1)*L2,J8=k2(g2),m8=g2===R2-1?k2(g2)+N2:k2(g2)+F2;N1(K,f2(J8,r2+L2,-1),f2(J8,r2+L2,1),f2(J8,r2,1),f2(J8,r2,-1),p1.riser),N1(K,f2(J8,r2,-1),f2(J8,r2,1),f2(m8,r2,1),f2(m8,r2,-1),p1.tread)}let m2=k2(U2-1)+F2;for(let g2 of[-1,1]){let r2=[d1[0]+G2[0]*n2*g2,d1[1]+G2[1]*n2*g2],J8=[r2[0]+V1[0]*m2,r2[1]+V1[1]*m2];N1(K,K1(r2,v),K1(J8,v-B2+L2),K1(J8,v-B2-0.35),K1(r2,v-0.75),p1.fascia),A2(r2,J8,v,v-B2+L2,[G2[0]*g2,G2[1]*g2])}N1(K,f2(0,v-0.75,-1),f2(0,v-0.75,1),f2(m2,v-B2-0.35,1),f2(m2,v-B2-0.35,-1),p1.soffit);let w8=W2(d1,V1,k2(R2)+N2/2);b2(w8,v-B2/2-0.3,0.5)}for(let o of E.ramps){let{points:V1,width:v1}=o,C1=[0];for(let P1=1;P1<V1.length;P1++)C1.push(C1[P1-1]+Math.hypot(V1[P1][0]-V1[P1-1][0],V1[P1][1]-V1[P1-1][1]));let r1=b1(...V1.at(-1))+0.05,E1=C1.at(-1),d1=(P1)=>v+(r1-v)*P1/E1;for(let P1=1;P1<V1.length;P1++){let B2=V1[P1-1],U2=V1[P1],L2=d1(C1[P1-1]),F2=d1(C1[P1]),R2=Math.max(0.45,Math.min(_1,Math.min(L2,F2)-b1(...U2)));if(y2(B2,U2,L2,F2,v1,[!0,!0],Math.min(L2,F2)-Math.max(b1(...B2),b1(...U2))<1.6?Math.max(L2,F2)-Math.min(b1(...B2),b1(...U2)):R2),P1<V1.length-1){let N2=j1(B2,U2),k2=U2,G2=v1/2,n2=[[k2[0]-N2[0]*G2-N2[1]*G2,k2[1]-N2[1]*G2+N2[0]*G2],[k2[0]+N2[0]*G2-N2[1]*G2,k2[1]+N2[1]*G2+N2[0]*G2],[k2[0]+N2[0]*G2+N2[1]*G2,k2[1]+N2[1]*G2-N2[0]*G2],[k2[0]-N2[0]*G2+N2[1]*G2,k2[1]-N2[1]*G2-N2[0]*G2]];N1(K,...n2.map((f2)=>K1(f2,F2+0.005)),p1.walk)}}for(let P1 of o.columns||[]){let B2=0,U2=1/0;for(let R2=0;R2<V1.length;R2++){let N2=Math.hypot(V1[R2][0]-P1[0],V1[R2][1]-P1[1]);if(N2<U2)U2=N2,B2=R2}let L2=0,F2=1/0;for(let R2=1;R2<V1.length;R2++){let N2=V1[R2-1],k2=V1[R2],G2=k2[0]-N2[0],n2=k2[1]-N2[1],f2=Math.hypot(G2,n2)||1,m2=Math.max(0,Math.min(1,((P1[0]-N2[0])*G2+(P1[1]-N2[1])*n2)/(f2*f2))),w8=Math.hypot(N2[0]+G2*m2-P1[0],N2[1]+n2*m2-P1[1]);if(w8<F2)F2=w8,L2=C1[R2-1]+f2*m2}if(d1(L2)-b1(P1[0],P1[1])>1.8)b2(P1,d1(L2)-_1,0.55)}}}for(let[E,j]of _.sportsPaint)q1(I,p(j,1.65),0,E,Y3,0.082);for(let[E,j,g,v]of _.goals){let c=O((E[0]+j[0])/2,(E[1]+j[1])/2)+0.055,Y1=(T1,o,V1=0)=>[T1[0]-g[0]*V1,c+o,T1[1]-g[1]*V1];for(let T1 of[E,j])U1(I,Y1(T1,0),Y1(T1,v),0.1,Y3),U1(I,Y1(T1,v),Y1(T1,v*0.77,1.1),0.07,Y3),U1(I,Y1(T1,v*0.77,1.1),Y1(T1,0,1.5),0.07,Y3);U1(I,Y1(E,v),Y1(j,v),0.1,Y3),U1(I,Y1(E,v*0.77,1.1),Y1(j,v*0.77,1.1),0.07,Y3)}let B8=new Map;for(let E of M.values()){if(!B8.has(E.group))B8.set(E.group,[]);B8.get(E.group).push({position:E.p,tint:E.c,surface:E.k,...E.group===I?{across:E.a}:{}})}for(let[E,j]of B8)t.push(E===I?w3(E,X2,j,{position:3,tint:3,surface:1,across:3}):w3(E,h1,j,{position:3,tint:3,surface:1}));I.traverse((E)=>{if(E.isMesh)E.onBeforeRender=Z2});for(let E of t)E.setWide(W1);for(let E of[K,I])E.traverse((j)=>{if(j.isMesh)j.renderOrder=c3});M.clear(),X()}return h}import*as C3 from"three";function Z6($,J,X,N,_,Q,V,Y=[]){let W=window.CAMPUS,G=[],O=new C3.Vector3,K=null;function I(u){if(!V||u.button>0)return;K={id:u.currentTarget.dataset.id,x:u.clientX,y:u.clientY,pointer:u.pointerId},V.dispatchEvent(new PointerEvent("pointerdown",u)),u.preventDefault()}addEventListener("pointerup",(u)=>{if(!K||u.pointerId!==K.pointer)return;let{id:H1,x:D1,y:x1}=K;if(K=null,H1&&Math.hypot(u.clientX-D1,u.clientY-x1)<6)setTimeout(()=>_(H1))},!0),addEventListener("pointercancel",()=>{K=null});let B=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function M(u){let H1=J.get(u.id);if(H1){let x1=u.campus==="thu"&&u.point;return new C3.Vector3(x1?x1[0]:H1.origin[0],H1.bounds[4]+1.3,x1?x1[1]:H1.origin[2])}let D1=u.point;if(!D1){let x1=(u.x-W.screenOrigin[0])/2.1213203436,h1=(u.y-W.screenOrigin[1])/1.0606601718;D1=[(x1+h1)/2,(h1-x1)/2]}return new C3.Vector3(D1[0],N.height(...D1)+0.5,D1[1])}let q={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},L=Object.fromEntries(Object.entries(q).filter(([,u])=>u)),z=new Map;for(let u of $.values()){let H1=M(u);if(!Number.isFinite(H1.x)||!Number.isFinite(H1.z))continue;let D1=B.indexOf(u.district);z.set(u.id,{id:u.id,name:u.name,short:L[u.id],district:u.district,pt:H1,rank:X.has(u.id)||u.major?-1:D1<0?6:D1,known:!["未命名","待核","未核名","地图单体"].some((x1)=>u.name.includes(x1)),source:u.source,title:[u.name,...u.aliases||[]].join(" · ")})}let D=new Map,F=new Map,w=(u,H1)=>Math.floor(u/30)+","+Math.floor(H1/30);for(let u of z.values()){let H1=w(u.pt.x,u.pt.z);if(!F.has(H1))F.set(H1,[]);F.get(H1).push(u)}for(let u of z.values()){let H1=Math.floor(u.pt.x/30),D1=Math.floor(u.pt.z/30);for(let x1=-1;x1<=1;x1++)for(let h1=-1;h1<=1;h1++)for(let X2 of F.get(H1+x1+","+(D1+h1))||[]){if(X2===u||u.name.length<2||X2.name.length<2||!(u.name.includes(X2.name)||X2.name.includes(u.name)))continue;if((u.pt.x-X2.pt.x)**2+(u.pt.z-X2.pt.z)**2>900)continue;if(!D.has(u.id))D.set(u.id,[]);D.get(u.id).push(X2.id)}}let R=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],P=[...z.values()].sort((u,H1)=>u.rank-H1.rank),S=R.map(([u,H1])=>z.has(u)?{...z.get(u),name:H1||z.get(u).name,priority:!0}:null).filter(Boolean),d=new Set(S.map((u)=>u.id)),b=P.filter((u)=>$.get(u.id)?.major&&!d.has(u.id)),t=420,W1={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},i=[...z.values()].filter((u)=>u.known&&((u.id in q)||(u.district in W1))&&!d.has(u.id)&&u.name.length>=2&&u.name.length<=12).map((u)=>({...u,weight:u.id in q?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(u.name)?0.8:W1[u.district]})),h=N.info.labels.map(([u,H1,D1])=>({pt:new C3.Vector3(u,D1-N.info.datum+0.12,H1),n:D1,name:D1+" m"})),x=N.info.laser.map(([u,H1,D1,x1,h1,X2,Z2])=>({pt:new C3.Vector3(u,N.height(u,H1)+0.3,H1),name:D1.toFixed(2)+" m · "+x1,title:h1+" · "+X2+" · "+Z2})),C=new Map,$1=4,X1=[],M1=0;function G1(u){let H1=performance.now();if(H1-M1<300)return;M1=H1;let D1=u.getBoundingClientRect();X1=[];for(let x1 of Y){let h1=x1.getBoundingClientRect();if(h1.width&&h1.height&&!x1.closest("[hidden]"))X1.push([h1.left-D1.left,h1.top-D1.top,h1.right-D1.left,h1.bottom-D1.top])}}function N1(u,H1,D1,x1,h1,X2){let Z2=u-D1/2-$1,p=u+D1/2+$1,f=H1-x1-2,m=H1+2;if(Z2<0||p>h1||f<0)return!1;return!X1.some(([q1,U1,a1,Q2])=>Z2<a1&&p>q1&&f<Q2&&m>U1)}function A1(u,H1,D1,x1,h1){G1(H1);let{clientWidth:X2,clientHeight:Z2}=H1,p=h1.density==="major",f=[],m=new Set,q1=new Set,U1=0,a1=X2<600,Q2=X2<600?12:28,t1=X2<600?42:55;function K2(l,u1,Y2=!1){if(!l)return;if(O.copy(l.pt),h1.flat&&u1==="name")O.y=N.height(O.x,O.z)+0.5;if(O.project(u),O.z<-1||O.z>1||Math.abs(O.x)>1||O.y<-1||!Y2&&O.y>1)return;let s1=u1==="minor";if(s1)u1="name";let H2=s1?a1?10:12:u1==="name"?a1?10.5:13:u1==="zone"?12:6.5,M2=u1==="name"?Y2?18:6:16,V2=(O.x+1)*X2/2,H=Y2?Math.max(40,(1-O.y)*Z2/2):(1-O.y)*Z2/2,A=(l.name.length*H2+M2)/2,a=u1==="name"?"marker"+(l.id===x1?" selected":s1?" minor":""):"height-label "+u1,J1=a+(innerWidth>730?"|w|":"|n|")+l.name,r=C.get(J1),e=r?r[0]/2+$1:A;if(V2<e||V2>X2-e||H<(r?r[1]+2:23)||H<23||H>Z2-8||r&&!N1(V2,H,r[0],r[1],X2,Z2))return;if(!Y2&&p&&u1==="name"&&(H<Math.min(80,Z2*0.16)||H>Z2-Math.min(95,Z2*0.12)))return;let R1=s1?6:p?Q2:4,z1=s1?26:p?t1:25;if(!Y2&&(m.has(l.name)||D.get(l.id)?.some((o1)=>q1.has(o1))||f.some(([o1,W2,j1])=>Math.abs(o1-V2)<j1+A+R1&&Math.abs(W2-H)<z1)))return;let I1=G[U1];if(!I1)I1=document.createElement("button"),I1.type="button",I1.onpointerdown=I,I1.onclick=(o1)=>{if((!V||o1.detail===0)&&I1.dataset.id)_(I1.dataset.id)},G.push(I1),Q.append(I1);if(U1++,I1.hidden)I1.hidden=!1;if(I1.className!==a)I1.className=a;if(I1.textContent!==l.name)I1.textContent=l.name;if(!r){let o1=[I1.offsetWidth,I1.offsetHeight];if(o1[0]>0){if(C.set(J1,o1),!N1(V2,H,o1[0],o1[1],X2,Z2)){I1.hidden=!0,U1--;return}}}let b1=l.title||l.name,p1=l.id||"",_1=u1==="name"?0:-1;if(I1.title!==b1)I1.title=b1;if(I1.dataset.id!==p1)I1.dataset.id=p1;if(I1.tabIndex!==_1)I1.tabIndex=_1;if(I1.style.translate=Math.round(V2)+"px "+Math.round(H)+"px",f.push([V2,H,A]),u1==="name"){if(m.add(l.name),l.id)q1.add(l.id)}}let e1=h1.density!=="none";if(e1&&h1.zones)for(let l of h1.zones)K2(l,"zone");if(e1){let l=z.get(x1),u1=h1.focusPin?.id===x1?h1.focusPin.pt:null,Y2=l&&h1.top?.(x1);K2(l&&u1?{...l,pt:u1}:l&&Y2>l.pt.y-1.3?{...l,pt:l.pt.clone().setY(Y2+1.3)}:l,"name",!0)}if(h1.laser)for(let l of x)K2(l,"laser");if(h1.contours){for(let l of h)if(l.n%h1.interval===0)K2(l,"contour")}let $2=J.get(x1)?.bounds||$.get(x1)?.bounds,q2=$2?(l)=>l.x>$2[0]-4&&l.x<$2[3]+4&&l.z>$2[2]-4&&l.z<$2[5]+4:()=>!1,Q1=P;if(h1.density==="major"){for(let l of b)O.copy(l.pt).project(u),l.distance=O.x**2+O.y**2;Q1=[...S,...b.sort((l,u1)=>l.distance-u1.distance)]}let O1=Math.max(4,Math.min(10,Math.round(X2*Z2/60000)+1));if(e1)for(let l of Q1){if(h1.density==="major"&&m.size>=O1)break;if(!l.known||l.id===x1||q2(l.pt)||!l.priority&&(D1>680&&l.rank>4||D1>350&&l.rank>7))continue;K2(l,"name")}if(e1&&h1.density==="major"&&D1<t){let l=D1*1.3,u1=h1.center?.x??0,Y2=h1.center?.z??0,s1=[];for(let V2 of i){if(D1>260&&V2.weight>0.3||Math.abs(V2.pt.x-u1)>l||Math.abs(V2.pt.z-Y2)>l||q1.has(V2.id)||V2.id===x1||q2(V2.pt))continue;if(O.copy(V2.pt).project(u),Math.abs(O.x)>0.92||Math.abs(O.y)>0.92)continue;s1.push([V2.weight+Math.hypot(O.x,O.y*0.8),V2])}s1.sort((V2,H)=>V2[0]-H[0]);let H2=X2<600?5:9,M2=0;for(let[,V2]of s1){if(M2>=H2)break;let H=U1;if(K2(V2.short?{...V2,name:V2.short}:V2,"minor"),U1>H)M2++}}for(let l=U1;l<G.length;l++)if(!G[l].hidden)G[l].hidden=!0}return{render:A1,anchor:M}}import{Controls as S7,MOUSE as T3,Quaternion as K6,Spherical as X6,TOUCH as q3,Vector2 as d8,Vector3 as e8,Plane as j7,Ray as z7,MathUtils as k7}from"three";var Q6={type:"change"},R0={type:"start"},V6={type:"end"},i3=new z7,Y6=new j7,w7=Math.cos(70*k7.DEG2RAD),U8=new e8,z8=2*Math.PI,s2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},T0=0.000001;class S0 extends S7{constructor($,J=null){super($,J);if(this.state=s2.NONE,this.enabled=!0,this.target=new e8,this.cursor=new e8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:T3.ROTATE,MIDDLE:T3.DOLLY,RIGHT:T3.PAN},this.touches={ONE:q3.ROTATE,TWO:q3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new e8,this._lastQuaternion=new K6,this._lastTargetPosition=new e8,this._quat=new K6().setFromUnitVectors($.up,new e8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new X6,this._sphericalDelta=new X6,this._scale=1,this._panOffset=new e8,this._rotateStart=new d8,this._rotateEnd=new d8,this._rotateDelta=new d8,this._panStart=new d8,this._panEnd=new d8,this._panDelta=new d8,this._dollyStart=new d8,this._dollyEnd=new d8,this._dollyDelta=new d8,this._dollyDirection=new e8,this._mouse=new d8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=x7.bind(this),this._onPointerDown=v7.bind(this),this._onPointerUp=g7.bind(this),this._onContextMenu=m7.bind(this),this._onMouseWheel=y7.bind(this),this._onKeyDown=u7.bind(this),this._onTouchStart=h7.bind(this),this._onTouchMove=p7.bind(this),this._onMouseDown=f7.bind(this),this._onMouseMove=b7.bind(this),this._interceptControlDown=c7.bind(this),this._interceptControlUp=d7.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Q6),this.update(),this.state=s2.NONE}update($=null){let J=this.object.position;if(U8.copy(J).sub(this.target),U8.applyQuaternion(this._quat),this._spherical.setFromVector3(U8),this.autoRotate&&this.state===s2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let X=this.minAzimuthAngle,N=this.maxAzimuthAngle;if(isFinite(X)&&isFinite(N)){if(X<-Math.PI)X+=z8;else if(X>Math.PI)X-=z8;if(N<-Math.PI)N+=z8;else if(N>Math.PI)N-=z8;if(X<=N)this._spherical.theta=Math.max(X,Math.min(N,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(X+N)/2?Math.max(X,this._spherical.theta):Math.min(N,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let _=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Q=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),_=Q!=this._spherical.radius}if(U8.setFromSpherical(this._spherical),U8.applyQuaternion(this._quatInverse),J.copy(this.target).add(U8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Q=null;if(this.object.isPerspectiveCamera){let V=U8.length();Q=this._clampDistance(V*this._scale);let Y=V-Q;this.object.position.addScaledVector(this._dollyDirection,Y),this.object.updateMatrixWorld(),_=!!Y}else if(this.object.isOrthographicCamera){let V=new e8(this._mouse.x,this._mouse.y,0);V.unproject(this.object);let Y=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),_=Y!==this.object.zoom;let W=new e8(this._mouse.x,this._mouse.y,0);W.unproject(this.object),this.object.position.sub(W).add(V),this.object.updateMatrixWorld(),Q=U8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Q!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Q).add(this.object.position);else if(i3.origin.copy(this.object.position),i3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(i3.direction))<w7)this.object.lookAt(this.target);else Y6.setFromNormalAndCoplanarPoint(this.object.up,this.target),i3.intersectPlane(Y6,this.target)}else if(this.object.isOrthographicCamera){let Q=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Q!==this.object.zoom)this.object.updateProjectionMatrix(),_=!0}if(this._scale=1,this._performCursorZoom=!1,_||this._lastPosition.distanceToSquared(this.object.position)>T0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>T0||this._lastTargetPosition.distanceToSquared(this.target)>T0)return this.dispatchEvent(Q6),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return z8/60*this.autoRotateSpeed*$;else return z8/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){U8.setFromMatrixColumn(J,0),U8.multiplyScalar(-$),this._panOffset.add(U8)}_panUp($,J){if(this.screenSpacePanning===!0)U8.setFromMatrixColumn(J,1);else U8.setFromMatrixColumn(J,0),U8.crossVectors(this.object.up,U8);U8.multiplyScalar($),this._panOffset.add(U8)}_pan($,J){let X=this.domElement;if(this.object.isPerspectiveCamera){let N=this.object.position;U8.copy(N).sub(this.target);let _=U8.length();_*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*_/X.clientHeight,this.object.matrix),this._panUp(2*J*_/X.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/X.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/X.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let X=this.domElement.getBoundingClientRect(),N=$-X.left,_=J-X.top,Q=X.width,V=X.height;this._mouse.x=N/Q*2-1,this._mouse.y=-(_/V)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(z8*this._rotateDelta.x/J.clientHeight),this._rotateUp(z8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),N=0.5*($.pageY+J.y);this._rotateStart.set(X,N)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),N=0.5*($.pageY+J.y);this._panStart.set(X,N)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,N=$.pageY-J.y,_=Math.sqrt(X*X+N*N);this._dollyStart.set(0,_)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),N=0.5*($.pageX+X.x),_=0.5*($.pageY+X.y);this._rotateEnd.set(N,_)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(z8*this._rotateDelta.x/J.clientHeight),this._rotateUp(z8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),N=0.5*($.pageY+J.y);this._panEnd.set(X,N)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,N=$.pageY-J.y,_=Math.sqrt(X*X+N*N);this._dollyEnd.set(0,_),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Q=($.pageX+J.x)*0.5,V=($.pageY+J.y)*0.5;this._updateZoomParameters(Q,V)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new d8,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,X={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:X.deltaY*=16;break;case 2:X.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)X.deltaY*=10;return X}}function v7($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function x7($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function g7($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(V6),this.state=s2.NONE;break;case 1:let J=this._pointers[0],X=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:X.x,pageY:X.y});break}}function f7($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case T3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=s2.DOLLY;break;case T3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=s2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=s2.ROTATE}break;case T3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=s2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=s2.PAN}break;default:this.state=s2.NONE}if(this.state!==s2.NONE)this.dispatchEvent(R0)}function b7($){switch(this.state){case s2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case s2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case s2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function y7($){if(this.enabled===!1||this.enableZoom===!1||this.state!==s2.NONE)return;$.preventDefault(),this.dispatchEvent(R0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(V6)}function u7($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function h7($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case q3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=s2.TOUCH_ROTATE;break;case q3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=s2.TOUCH_PAN;break;default:this.state=s2.NONE}break;case 2:switch(this.touches.TWO){case q3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=s2.TOUCH_DOLLY_PAN;break;case q3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=s2.TOUCH_DOLLY_ROTATE;break;default:this.state=s2.NONE}break;default:this.state=s2.NONE}if(this.state!==s2.NONE)this.dispatchEvent(R0)}function p7($){switch(this._trackPointer($),this.state){case s2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case s2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case s2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case s2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=s2.NONE}}function m7($){if(this.enabled===!1)return;$.preventDefault()}function c7($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function d7($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as w1 from"three";import*as P8 from"three";function B6($,J,X,N,_){let Q=!1,V=null,Y=0,W=new P8.Box3;for(let G of J.models)if(G.signs)W.expandByPoint(new P8.Vector3(...G.bounds.slice(0,3))),W.expandByPoint(new P8.Vector3(...G.bounds.slice(3)));return function(O){let K=J.signTexture;if(!K||V||Q||Date.now()<Y||!O.intersectsBox(W))return;Q=!0,M8(X+K.file+"?v="+J.geometryRevision,{priority:"low"}).then((I)=>{I.anisotropy=8;let B=[],M=[],q=[];for(let D of J.models){let F=D.signs;if(!F)continue;for(let w=0;w<F.length;w+=5){for(let R=0;R<3;R++)B.push(D.origin[R]+F[w+R]/64);M.push(F[w+3]/(16*K.size[0]),F[w+4]/(16*K.size[1]))}}for(let D=0;D<B.length/9;D++){let F=(N1)=>B.slice(D*9+N1*3,D*9+N1*3+3),w=(N1)=>M.slice(D*6+N1*2,D*6+N1*2+2),[R,P,S]=[F(0),F(1),F(2)],[d,b,t]=[w(0),w(1),w(2)],W1=[0,1,2].map((N1)=>P[N1]-R[N1]),i=[0,1,2].map((N1)=>S[N1]-R[N1]),h=[b[0]-d[0],b[1]-d[1]],x=[t[0]-d[0],t[1]-d[1]],C=h[0]*x[1]-h[1]*x[0]||0.000000000001,$1=[0,1,2].map((N1)=>(W1[N1]*x[1]-i[N1]*h[1])/C),X1=[0,1,2].map((N1)=>(i[N1]*h[0]-W1[N1]*x[0])/C),M1=[-($1[1]*X1[2]-$1[2]*X1[1]),-($1[2]*X1[0]-$1[0]*X1[2]),-($1[0]*X1[1]-$1[1]*X1[0])],G1=Math.hypot(...M1)||1;for(let N1=0;N1<3;N1++)q.push(M1[0]/G1,M1[1]/G1,M1[2]/G1)}let L=new P8.BufferGeometry;L.setAttribute("position",new P8.Float32BufferAttribute(B,3)),L.setAttribute("uv",new P8.Float32BufferAttribute(M,2)),L.setAttribute("facing",new P8.Float32BufferAttribute(q,3));let z=new P8.ShaderMaterial({uniforms:{...N,lettering:{value:I}},side:P8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
        `});V=new P8.Mesh(L,z),a8(V,()=>{$.add(V),_()})},()=>{Q=!1,Y=Date.now()+5000})}}function H6($,J,X,N,_){let Q=null,V=null,Y=null,W,G=[],O=new Map;function K(M){for(let q of M)N(q)}function I(){clearTimeout(W),Y?.terminate(),Y=null,K(G),G=[]}function B(M){if(M!==null&&Date.now()<(O.get(M)||0))M=null;if(M===V)return;if(I(),V=M,Q)K(Q.meshes),Q=null;if(M===null)return;W=setTimeout(()=>{let q=$[M],L=q.parts,z=0;Y=new Worker("orbit-worker.js");let D=()=>{O.set(M,Date.now()+30000),I(),V=null,_()};function F(){let[w,R]=L[z];Y.postMessage({key:M,url:"art/3d/parts/"+q.file+"-"+w+".bin.gz"+J,roofs:!0,groups:[[{index:M,origin:q.origin,offset:0,count:R,retint:q.retint}]]})}Y.onerror=D,Y.onmessage=({data:w})=>{if(w.error){D();return}if(w.batch){let R=X(w.batch);R.visible=!1,G.push(R)}if(w.done&&++z===L.length){Q={index:M,meshes:G},G=[],Y.terminate(),Y=null;for(let R of Q.meshes)R.visible=!0;_()}else if(w.done)F()},F()},180)}return{update:B,showing:(M)=>Q?.index===M,requested:()=>V,meshes:()=>Q?.meshes||[]}}import*as h8 from"three";var N6={},j0=6,W6=14;function s3(){return 0}function z0($){let J=(X)=>{let N=s3(X)>0;if(N==="FACADES"in $.defines)return;if(N)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(V8.tier),D8(J)}function l7($,J){let X=N6[J.includes("tsinghua")?"thu":"pku"]||{},N=new Float32Array($.length*j0*4);for(let[Q,V]of $.entries()){let Y=X[V.id];if(!Y)continue;let W=Q*j0*4,G=Y.ent||[],O=G[0]||[0,0,-1,0],K=G[1]||[0,0,-1,0];N.set([V.bounds[1],Y.fh,Y.g,Y.st],W),N.set([Y.wall[0]/255,Y.wall[1]/255,Y.wall[2]/255,Y.sty+16*(Y.flat||0)],W+4),N.set([Y.w[0],Y.w[1],Y.w[2],Y.w[3]],W+8),N.set([Y.frame[0]/255,Y.frame[1]/255,Y.frame[2]/255,Y.px],W+12),N.set([Y.pz,O[0],O[1],O[2]*8+O[3]],W+16);let I=Y.base?(Y.base[0]>>3<<10|Y.base[1]>>3<<5|Y.base[2]>>3)*4+(Y.bs||1):0;N.set([K[0],K[1],K[2]*8+K[3],I],W+20)}let _=new h8.DataTexture(N,j0,$.length,h8.RGBAFormat,h8.FloatType);return _.needsUpdate=!0,_}function M6($,J){let X={facadeTex:{value:l7($,J)},facadeLevel:{value:s3(V8.tier)}};return D8((N)=>{X.facadeLevel.value=s3(N)}),X}var U6=`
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
}`;function D6($,J,X){let _=(N6[X.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!_||!_.ent||s3(V8.tier)===0)return null;let Q=[],V=[],Y=[0.8,0.79,0.76],W=[0.7,0.69,0.66];function G(K,I,B,M,q,L,z){let D=[[K,I,B],[M,I,B],[M,q,B],[K,q,B],[K,I,L],[M,I,L],[M,q,L],[K,q,L]],F=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[w,R,P,S]of F)for(let d of[w,R,P,w,P,S])Q.push(...D[d]),V.push(z[0]*255,z[1]*255,z[2]*255,W6)}for(let[K,I,B,M]of _.ent){let S=function(d,b,t,W1,i,h,x){let C=[K+z*d+q*t,K+z*b+q*t,K+z*b+q*W1,K+z*d+q*W1],$1=[I+D*d+L*t,I+D*b+L*t,I+D*b+L*W1,I+D*d+L*W1];G(Math.min(...C),i,Math.min(...$1),Math.max(...C),h,Math.max(...$1),x)},q=B===0?1:B===1?-1:0,L=B===3?1:B===4?-1:0,z=L,D=-q,F=$.bounds[1],w=M/2+0.7,R=M>3?2.2:1.6,P=Math.min(_.g-0.25,3.05);if(S(-w,w,-0.4,R,F+P-0.22,F+P,Y),M>3)S(-w+0.15,-w+0.4,R-0.35,R-0.1,F,F+P-0.22,W),S(w-0.4,w-0.15,R-0.35,R-0.1,F,F+P-0.22,W);for(let d=0;d<3;d++)S(-w+0.2-d*0.12,w-0.2+d*0.12,-0.3,0.5+(d+1)*0.32,F-0.02,F+0.38-d*0.12,W)}let O=new h8.BufferGeometry;return O.setAttribute("position",new h8.BufferAttribute(new Float32Array(Q),3)),O.setAttribute("tint",new h8.BufferAttribute(new Uint8Array(V),4,!0)),O.setAttribute("owner",new h8.BufferAttribute(new Uint16Array(Q.length/3).fill(J),1)),O.computeBoundingSphere(),O.computeBoundingBox(),O}import*as p8 from"three";function I6($,J){let X=1/0,N=1/0,_=1/0,Q=-1/0,V=-1/0,Y=-1/0;for(let W=0;W<J.length;W+=3){let G=J[W],O=J[W+1],K=J[W+2];if(G<X)X=G;if(G>Q)Q=G;if(O<N)N=O;if(O>V)V=O;if(K<_)_=K;if(K>Y)Y=K}if(!(X<=Q)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new p8.Box3(new p8.Vector3(X,N,_),new p8.Vector3(Q,V,Y)),$.boundingSphere=new p8.Sphere(new p8.Vector3((X+Q)/2,(N+V)/2,(_+Y)/2),Math.hypot(Q-X,V-N,Y-_)/2)}function _6($){let J=1/0,X=1/0,N=1/0,_=-1/0,Q=-1/0,V=-1/0;for(let Y=0;Y<$.length;Y+=3){let W=$[Y],G=$[Y+1],O=$[Y+2];if(W<J)J=W;if(W>_)_=W;if(G<X)X=G;if(G>Q)Q=G;if(O<N)N=O;if(O>V)V=O}return J<=_?new p8.Box3(new p8.Vector3(J,X,N),new p8.Vector3(_,Q,V)):new p8.Box3}import*as J2 from"three";var o7=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],n7=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],i7=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],s7=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class k0 extends Error{}var b3=null;function r7(){if(b3)return b3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};b3=class{constructor(X){this.real=X,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=b3.prototype;for(let X of i7)if(X in $)J[X]=function(...N){this.ops.push(1,X,N)};for(let X of o7)if(X in $)J[X]=function(...N){if(this.ops.push(1,X,N),this.mirror[X](...N),X==="save")this.stack.push({...this.state});else if(X==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let X of n7)if(X in $)J[X]=function(...N){return this.real[X](...N)};for(let X of s7)if(X in $)Object.defineProperty(J,X,{get(){return X in this.state?this.state[X]:this.real[X]},set(N){this.state[X]=N,this.ops.push(0,X,N)}});for(let X of Object.getOwnPropertyNames($))if(!(X in J)&&typeof Object.getOwnPropertyDescriptor($,X).value==="function")J[X]=()=>{throw new k0(X)};return b3}var r3=null;function O6($,J,X){let N=r7();if(!r3){let Q=document.createElement("canvas");Q.width=Q.height=1,r3=Q.getContext("2d")}r3.setTransform($.getTransform());let _=new N($);_.mirror=r3;try{J(_,...X)}catch(Q){if(Q instanceof k0)return null;throw Q}return _.ops}function F6($,J,X,N){let _=X;while(_<J.length){let Q=Math.min(J.length,_+1536);for(;_<Q;_+=3)if(J[_]===0)$[J[_+1]]=J[_+2];else $[J[_+1]](...J[_+2]);if(performance.now()>=N)break}return _}function E6($,J,X){$.updateMatrixWorld(!0);let N=new Map;$.traverse((Q)=>{if(Q.isMesh&&Q.geometry?.attributes.position)N.set(Q.geometry,(N.get(Q.geometry)||0)+1)});let _=0;return $.traverse((Q)=>{if(!Q.isMesh||Q.isInstancedMesh||!Q.geometry?.attributes.position)return;let V=Q.matrixWorld.elements,Y=Q.geometry.attributes.position;if(Math.abs(V[1])>0.000001||Math.abs(V[9])>0.000001||Math.abs(V[4])>0.000001||Math.abs(V[6])>0.000001||!(V[5]>0))return;let W=Y,G=!1;for(let O=0;O<Y.count;O++){let K=Y.getX(O),I=Y.getY(O),B=Y.getZ(O),M=V[1]*K+V[5]*I+V[9]*B+V[13];if(M>X+0.12)continue;let q=V[0]*K+V[4]*I+V[8]*B+V[12],L=V[2]*K+V[6]*I+V[10]*B+V[14],z=J(q,L);if(!(M-z>0.1))continue;if(!G){if(N.get(Q.geometry)>1)Q.geometry=Q.geometry.clone(),N.set(Q.geometry,1);W=Q.geometry.attributes.position,G=!0}W.setY(O,I+(z-0.05-M)/V[5]),_++}if(G)W.needsUpdate=!0,Q.geometry.computeBoundingBox(),Q.geometry.computeBoundingSphere()}),_}var K3=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-x2gkwgqv.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-m393hk0j.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-5ymxe2f6.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-27bvsjfm.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-ebq56k55.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-qzsmf98k.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-439q8rr1.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-evdc107r.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-ydqpgp8w.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-6fk0v9vv.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-t6k66sne.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-4jxmmpfq.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-234ddpad.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-thq8hwa6.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-gjez116p.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-pr3yh49z.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-tadh2aw5.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-hdfq3sfw.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-hdfq3sfw.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-hdfq3sfw.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-hdfq3sfw.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-hdfq3sfw.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-hdfq3sfw.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-spqx1b0k.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-93t60qgs.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-k8yypcn7.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-hd87dsmb.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-mvc0a1jk.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-3rca4cy9.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-3rca4cy9.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-3rca4cy9.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-3rca4cy9.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-dwmg752t.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-dwmg752t.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-24f279c6.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-01gyk7eq.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-hbmspvfg.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-s8jte1vr.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-1ztzy1vf.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-e1mads7e.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-9kekkeq9.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-axyddjnq.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-p6sxxtqa.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-xb87g5eg.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-jngpzv85.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-e3qxg235.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-2dyezenq.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-a5gwz7p8.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-7zdpbaq2.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-7zdpbaq2.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-7zdpbaq2.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-kkwsmenk.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-8f8pe0yx.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-8f8pe0yx.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-8f8pe0yx.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-8f8pe0yx.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-8f8pe0yx.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-8f8pe0yx.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-8f8pe0yx.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-8f8pe0yx.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-8f8pe0yx.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-8f8pe0yx.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-6yy9njws.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-6yy9njws.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-6yy9njws.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-6yy9njws.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-6yy9njws.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-6yy9njws.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-14y1ctr7.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-14y1ctr7.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-14y1ctr7.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-14y1ctr7.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-ee6xreky.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-fxs3ey5h.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-hn17erx0.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-7rqyk7xz.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-xz9kecya.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-47f83z82.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-zxevewjb.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-qkfmr0xt.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-9nhk03bn.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-k9g15gf2.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-8jrcqpb1.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-wsvs78j3.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-yrehc344.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-ytth1wv6.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-pjxnfjd5.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-8wpce6sv.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-zf0jz2bn.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-7rtx9m5t.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-ped77eex.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-xeckxhbe.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-tfetkn4e.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-d4cjs3v0.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-mqba4jdt.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-727hqv39.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-t6gq8hsj.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-7wmrj6se.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-nfrcb5nq.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-y715dc3a.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-y715dc3a.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-y715dc3a.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-r7xy3hgf.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-ktvk0g90.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-y7jdtj32.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-a7xn39es.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-k86k0g86.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-xc8rk8g1.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-c0h93q20.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-c0h93q20.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-whmzsjrq.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-kpmp61eg.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-n1yrykhk.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-k2vq3fba.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-3fgvznvx.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-v1z06xjh.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-3d3b275m.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-hhdtz2x2.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-r39vkbpv.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-rk7x1pre.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-52ek3v21.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-30tjh9wv.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-708yxxca.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-v0pm3z96.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-ay1ys1yb.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-4v45xf1s.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-j03z1kwy.js")}],w0=[8000,20000,40000],P6=[[453.4,134.8,7]];function x0($){let J=K3.find((X)=>X.view&&(X.replaces.includes($)||X.place===$||X.clip?.model===$));return J?{tilt:25,...J.view}:null}function L6($={}){let J={...g1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new J2.Vector3(...C6($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new J2.Vector2(0,1)},flood:{value:new J2.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new J2.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},X={};if($.fine)X.FINE=1;if($.flat)X.FLAT=1;if($.batch)X.BATCH=1;if($.vine)X.VINE=1;if($.lawn)X.LAWN=1;if($.roofTiles)X.ROOF_TILES=1;return new J2.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??J2.FrontSide,defines:X,vertexShader:`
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
      }`})}var v0=new WeakMap;function A6($){if(v0.has($))return v0.get($);let J=$.image,X=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),N=()=>[1,1,1,1];try{let _=document.createElement("canvas");_.width=_.height=X;let Q=_.getContext("2d",{willReadFrequently:!0});Q.drawImage(J,0,0,X,X);let V=Q.getImageData(0,0,X,X).data,Y=new Float64Array((X+1)*(X+1)*4);for(let O=0;O<X;O++)for(let K=0;K<X;K++)for(let I=0;I<4;I++){let B=((O+1)*(X+1)+K+1)*4+I;Y[B]=V[(O*X+K)*4+I]/255+Y[B-4]+Y[B-(X+1)*4]-Y[B-(X+1)*4-4]}let W=(O,K,I,B,M)=>{let q=(I-O)*(B-K);for(let L=0;L<4;L++)M[L]+=Y[(B*(X+1)+I)*4+L]-Y[(K*(X+1)+I)*4+L]-Y[(B*(X+1)+O)*4+L]+Y[(K*(X+1)+O)*4+L];return q},G=(O,K)=>{if(K-O>=1)return[[0,X]];let I=O-Math.floor(O),B=I+(K-O),M=Math.floor(I*X),q=Math.max(M+1,Math.ceil(B*X));return q<=X?[[M,q]]:[[M,X],[0,q-X]]};N=(O,K,I,B)=>{let M=[0,0,0,0],q=0;if($.flipY){let L=1-B;B=1-K,K=L}for(let[L,z]of G(O,I))for(let[D,F]of G(K,B))q+=W(L,D,z,F,M);return M.map((L)=>L/Math.max(1,q))}}catch{}return v0.set($,N),N}function a7($,J){let X=[],N=[],_=[],Q=[];$.updateMatrixWorld(!0);let V=new J2.Vector3;return $.traverse((Y)=>{if(!Y.isMesh)return;let W=Y.geometry.index?Y.geometry.toNonIndexed():Y.geometry,G=Y.material.uniforms||{},O=W.attributes.position,K=W.attributes.color,I=W.attributes.uv,B=G.hasMap?.value>0.5?G.map.value:null,M=B?A6(B):null,q=G.tintColor?.value||{x:1,y:1,z:1},L=G.glow?.value||0,z=G.flood?.value;for(let D=0;D+2<O.count;D+=3){let F=[1,1,1,1];if(M&&I){let w=[I.getX(D),I.getX(D+1),I.getX(D+2)],R=[I.getY(D),I.getY(D+1),I.getY(D+2)];F=M(Math.min(...w),Math.min(...R),Math.max(...w)+0.0001,Math.max(...R)+0.0001)}for(let w=D;w<D+3;w++){V.fromBufferAttribute(O,w).applyMatrix4(Y.matrixWorld),X.push(V.x,V.y,V.z);let R=K?K.getX(w):1,P=K?K.getY(w):1,S=K?K.getZ(w):1;N.push(R*q.x*F[0],P*q.y*F[1],S*q.z*F[2]);let d=z?.x>0?z.x*Math.exp(-Math.max(0,V.y-z.y)/z.z)*(0.3*R*q.x*F[0]+0.59*P*q.y*F[1]+0.11*S*q.z*F[2])*1.1:0;_.push(L*(1-F[3])+d),Q.push(J)}}}),{pos:X,col:N,glow:_,slots:Q}}function C6($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function t7($,J){let X=[],N=0;for(let K of $){let I=K.geometry;if(I.index)I=I.toNonIndexed();if(K.matrix)I=I.clone().applyMatrix4(K.matrix);if(!I.attributes.normal)I.computeVertexNormals();let B=I.attributes.position.array,M=I.attributes.normal.array,q=I.attributes.uv?.array,L=B.length/3;if(K.uv){let[z,D,F,w]=K.uv,R=new Float32Array(L*2);for(let P=0;P<L;P++){let S=q?Math.min(1,Math.max(0,q[2*P])):0.5,d=q?Math.min(1,Math.max(0,q[2*P+1])):0.5;R[2*P]=z+S*F,R[2*P+1]=D+(1-d)*w}q=R}X.push({part:K,p:B,n:M,uv:q,count:L}),N+=L}let _=new Float32Array(N*3),Q=new Float32Array(N*3),V=new Float32Array(N*3),Y=new Float32Array(N*2),W=0;for(let{part:K,p:I,n:B,uv:M,count:q}of X){if(_.set(I,W*3),Q.set(B.length===I.length?B:B.subarray(0,I.length),W*3),K.colors)V.set(K.colors.length>q*3?K.colors.slice(0,q*3):K.colors,W*3);else{let[L,z,D]=C6(K.color??16777215);for(let F=W*3,w=(W+q)*3;F<w;F+=3)V[F]=L,V[F+1]=z,V[F+2]=D}if(M)Y.set(M.length>q*2?M.subarray(0,q*2):M,W*2);W+=q}let G=new J2.BufferGeometry;G.setAttribute("position",new J2.BufferAttribute(_,3)),G.setAttribute("normal",new J2.BufferAttribute(Q,3)),G.setAttribute("color",new J2.BufferAttribute(V,3)),G.setAttribute("uv",new J2.BufferAttribute(Y,2)),G.computeBoundingSphere(),G.computeBoundingBox();let O=new J2.Mesh(G,J);return O.layers.enable(2),O}function e7($){let J=0;return $.traverse((X)=>{if(X.isMesh){let N=X.geometry;J+=(N.index?N.index.count:N.attributes.position.count)/3}}),J}function l8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let X=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let N of X){for(let _ of Object.keys(N.uniforms||{}))if(_==="map"&&N.uniforms.map.value)N.uniforms.map.value.dispose();N.dispose()}})}function q6($,J,X,N,_=()=>{}){let Q=0,V=120,Y=()=>{if(!Q)Q=setTimeout(()=>{Q=0,_()},V)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let W=new J2.Group;W.name="landmarks",$.add(W);let G=new J2.Frustum,O=new J2.Matrix4,K=[];for(let H of K3){if(!H.load)continue;let A=J.find((z1)=>z1.campus===H.campus);if(!A)continue;let a=H.replaces.map((z1)=>A.models.find((I1)=>I1.id===z1)).filter(Boolean);if(H.replaces.length&&!a.length)continue;let J1=H.clip&&A.models.find((z1)=>z1.id===H.clip.model);if(H.clip&&!J1)continue;if(J1&&!a.length)a.push(J1);let r=new J2.Box3;if(a.length&&!H.at)for(let z1 of a)r.expandByPoint(new J2.Vector3(...z1.bounds.slice(0,3))),r.expandByPoint(new J2.Vector3(...z1.bounds.slice(3)));else{let[z1,I1]=H.at,b1=X(z1,I1),p1=H.radius;r.set(new J2.Vector3(z1-p1,b1-1,I1-p1),new J2.Vector3(z1+p1,b1+p1*1.5,I1+p1))}let e=a[0],R1=e?{origin:e.origin,bounds:e.bounds,ground:e.bounds[1],center:{x:(e.bounds[0]+e.bounds[3])/2,z:(e.bounds[2]+e.bounds[5])/2},size:{x:e.bounds[3]-e.bounds[0],y:e.bounds[4]-e.bounds[1],z:e.bounds[5]-e.bounds[2]}}:{origin:[H.at[0],X(...H.at),H.at[1]],bounds:r.min.toArray().concat(r.max.toArray()),ground:X(...H.at),center:{x:H.at[0],z:H.at[1]},size:{x:H.radius*2,y:H.radius*1.5,z:H.radius*2}};K.push({spec:H,region:A,anchor:R1,box:r,size:r.getSize(new J2.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:K.length,baked:null})}let I=Math.max(1,K.length),B=new Uint8Array(I).fill(255),M=new J2.DataTexture(B,I,1,J2.RedFormat,J2.UnsignedByteType);M.needsUpdate=!0;let q=L6({batch:!0,flat:!0,side:J2.DoubleSide,snow:0.8,wet:0.4,hidden:M,hiddenCount:I}),L=new Map,z=!1;function D(H,A){return F(H,A?1:0)}function F(H,A){return R(H,A>=1?255:Math.round(Math.max(0,A)*127))}function w(H,A){return R(H,A<=0?255:A>=1?0:128+Math.round(A*126))}function R(H,A){if(B[H.slot]===A)return!1;return B[H.slot]=A,M.needsUpdate=!0,!0}function P(){for(let H of K)if(H.target==="far"&&H.shown!=="far"&&(H.shown!==null||!H.hidden)&&t(H))C(H,"far")}let S=260,d=new Set,b=0,t=(H)=>{let A=L.get(H.spec.campus);return Boolean(H.baked&&A?.mesh&&!A.dirty&&A.mesh.parent)};function W1(H){let A=d.delete(H);H.fade=null;let a=H.built.get("prev");if(a&&H.shown!=="prev")H.built.delete("prev"),W.remove(a),l8(a),A=!0;for(let[J1,r]of H.built){let e=J1===H.shown,R1=r.userData.fade?.value;if(r.visible!==e||R1&&(R1.x!==0||R1.y!==1))A=!0;r.visible=e,R1?.set(0,1)}return D(H,H.shown!=="far")||A}function i(H){b=0;for(let A of d){let a=A.fade,J1=Math.min(1,O3(a,H,a.duration)/a.duration);if(J1>=1){h(A);continue}if(a.voxels){let e=a.voxels!=="near";for(let[R1,z1]of A.built)if(z1.visible=R1===a.to,R1===a.to)z1.userData.fade?.value.set(...e?[0,J1]:[1-J1,1]);if(a.to!=="far")D(A,!0);else if(e)w(A,J1);else F(A,1-J1);continue}let r=a.to==="far"?1-J1:J1;for(let[e,R1]of A.built){let z1=e===a.to?!0:e===a.from?!1:null;if(R1.visible=z1!==null,z1!==null)R1.userData.fade?.value.set(...z1===(a.to!=="far")?[0,r]:[r,1])}if(a.to==="far"||a.from==="far")F(A,r);else D(A,!0)}if(N(),d.size)b=requestAnimationFrame(i)}function h(H){let A=H.fade;if(W1(H),H.clipAfter)H.clipAfter=!1,Z2(H);if(A.voxels||A.from!=="far"&&A.from!==null)Y()}function x(H,A){if(H.fade=A,H3()){h(H),N();return}if(d.add(H),!b)b=requestAnimationFrame(i)}function C(H,A){if(H.fade?.to===A)return;if(H.ahead===A)H.ahead=void 0,$2.delete(H);let a=H.fade?H.fade.to:H.shown;if(a===null&&H.hidden&&B[H.slot]===0&&t(H))a="far";let J1=H.fade?W1(H):!1,r=A==="far"?t(H):H.built.has(A),e=a!==null&&(a==="far"?t(H):H.built.has(a));if(A==="far"&&!r&&e){if(J1)N();return}if(A==="far"&&!r&&a===null&&!H.hidden){if(J1)N();return}if(a===null&&r&&$1(H,A))return;if(H.shown=A,a===A||!r||!e){if(W1(H)||J1)N();return}if(x(H,{from:a,to:A,start:performance.now(),duration:S}),A!=="far")Y()}function $1(H,A){if(H.hidden&&(H.spec.replaces.length||H.spec.clip))return!1;let a=H.region.architecture,J1=new Set(H.spec.replaces.map((R1)=>a.level(R1))),r=!H.spec.replaces.length||H.spec.clip?"none":J1.size===1?[...J1][0]:null;if(!r){if(H.voxelTries=(H.voxelTries||0)+1,H.voxelTries>4)return!1;for(let R1 of H.spec.replaces)if(a.level(R1)==="near")a.yieldTo(R1);return clearTimeout(H.voxelTimer),H.voxelTimer=setTimeout(()=>{if(H.shown===null&&H.target===A&&!H.fade)C(H,A)},S+80),!0}H.voxelTries=0;let e=S;if(H.spec.clip)H.clipAfter=!0;else{for(let R1 of H.spec.replaces)a.replace(R1,!0,e);H.hidden=!0}return H.shown=A,Y(),x(H,{from:null,to:A,start:performance.now(),duration:e,voxels:r}),!0}function X1(){z=!1;for(let[H,A]of L){if(!A.dirty)continue;A.dirty=!1;let a=K.filter((_1)=>_1.spec.campus===H&&_1.baked),J1=a.reduce((_1,o1)=>_1+o1.baked.slots.length,0),r=new Float32Array(J1*3),e=new Float32Array(J1*3),R1=new Float32Array(J1),z1=new Float32Array(J1),I1=0;for(let _1 of a)r.set(_1.baked.pos,I1*3),e.set(_1.baked.col,I1*3),R1.set(_1.baked.glow,I1),z1.set(_1.baked.slots,I1),I1+=_1.baked.slots.length;let b1=new J2.BufferGeometry;b1.setAttribute("position",new J2.BufferAttribute(r,3)),b1.setAttribute("color",new J2.BufferAttribute(e,3)),b1.setAttribute("glowAmount",new J2.BufferAttribute(R1,1)),b1.setAttribute("slot",new J2.BufferAttribute(z1,1)),b1.setAttribute("normal",new J2.BufferAttribute(new Float32Array(J1*3),3)),b1.setAttribute("uv",new J2.BufferAttribute(new Float32Array(J1*2),2));let p1=new J2.Box3;for(let _1 of a)p1.union(_1.baked.box);if(b1.boundingBox=p1,b1.boundingSphere=p1.isEmpty()?new J2.Sphere:p1.getBoundingSphere(new J2.Sphere),A.mesh)A.mesh.geometry.dispose(),A.mesh.geometry=b1;else{A.mesh=new J2.Mesh(b1,q),A.mesh.renderOrder=t8,A.mesh.layers.enable(2),A.mesh.userData.batch=H,A.mesh.frustumCulled=!0;let _1=A.mesh;a8(_1,()=>{W.add(_1),P(),Y(),N()})}}P(),Y(),N()}function M1(H,A){let a=a7(A,H.slot);return a.box=_6(a.pos),a.textureSize=p2().textureSize,l8(A),a}function G1(H,A){H.baked=A?M1(H,A):H.prebaked,H.prebaked=null;let a=L.get(H.spec.campus)||{mesh:null,dirty:!1};if(L.set(H.spec.campus,a),a.dirty=!0,!z)z=!0,setTimeout(X1,120)}function N1(H,A,a=!1){let r=p2().textureSize,e=[];return e.fade={value:new J2.Vector2(0,1)},{THREE:J2,detail:A,budget:w0[A],anchor:H.anchor,ground:X,textureSize:r,paints:e,material:(R1)=>L6({fade:e.fade,ground:H.anchor.ground,planSide:Math.min(H.anchor.size.x,H.anchor.size.z),...H.spec.floodlit?{flood:{strength:H.spec.floodlit,base:H.anchor.ground,reach:H.spec.floodReach}}:{},...R1}),merge:t7,dispose:l8,canvas(R1,z1,I1){let b1=Math.min(1,r/Math.max(R1,z1)),p1=document.createElement("canvas");p1.width=Math.max(1,Math.round(R1*b1)),p1.height=Math.max(1,Math.round(z1*b1));let _1=p1.getContext("2d",{willReadFrequently:!0});_1.scale(b1,b1);for(let W2 of[I1].flat())e.push({c:_1,draw:W2,args:[R1,z1]});let o1=new J2.CanvasTexture(p1);return e.textures=[...e.textures||[],o1],o1.flipY=!1,o1.anisotropy=4,o1.wrapS=o1.wrapT=J2.RepeatWrapping,o1}}}let A1=null;function u(H,A,a=!1){let J1=a?"far":A,r=p2().textureSize,e=H.prebuilt.get(J1);if(e){if(H.prebuilt.delete(J1),e.textureSize===r)return e.object;l8(e.object)}if(A1)return null;try{let R1=N1(H,A,a),z1=H.module.build(R1);if(H.module.footing!==!1)E6(z1,X,H.anchor.ground);z1.userData.fade=R1.paints.fade;let I1=e7(z1);if(I1>w0[A])console.warn("Landmark",H.spec.id,"detail",A,"uses",I1,"triangles (budget",w0[A]+")");let b1=[...R1.paints];if(a)for(let p1 of R1.paints.textures||[])b1.push(()=>A6(p1));if(!b1.length)return z1;return A1={entry:H,key:J1,object:z1,steps:b1,textures:R1.paints.textures||[],textureSize:r,bake:a},null}catch(R1){return console.error("Landmark",H.spec.id,R1),H.failed=Date.now()+60000,null}}function H1(H=8){let A=A1,a=performance.now(),J1=a+H;try{do{if(A.ops){if(A.at=F6(A.ops.c,A.ops.list,A.at,J1),A.at<A.ops.list.length)break;A.ops=null;continue}if(performance.now()>Math.max(a+3,J1-5))break;let r=A.steps.shift();if(typeof r==="function"){r();continue}let e=O6(r.c,r.draw,r.args);if(e)A.ops={c:r.c,list:e},A.at=0;else r.draw(r.c,...r.args)}while((A.steps.length||A.ops)&&performance.now()<J1)}catch(r){return console.error("Landmark",A.entry.spec.id,r),A.entry.failed=Date.now()+60000,A1=null,l8(A.object),!0}if(A.steps.length||A.ops)return!1;for(let r of A.textures)r.needsUpdate=!0;return A1=null,A.entry.prebuilt.set(A.key,{object:A.object,textureSize:A.textureSize}),!0}let D1=(H)=>H.prebaked?.textureSize===p2().textureSize,x1=(H,A,a)=>{let J1=p2().textureSize;if(a)return H.baked?.textureSize===J1;return(H.pending.get(A)||H.built.get(A))?.userData.textureSize===J1};function h1(H,A,a){let J1=a?"far":A;if(H.target=J1,H.shown===J1&&x1(H,A,a))return;if(a){if(!x1(H,0,!0))if(D1(H))G1(H,null);else{let r=u(H,0,!0);if(!r)return;G1(H,r)}C(H,"far")}else if(!x1(H,A,!1)){let r=u(H,A);if(!r)return;if(X2(H,A,r),H.shown===null&&!H.baked)return;if(H.shown===null)C(H,"far")}else if(H.built.has(A))C(H,A);Z2(H)}function X2(H,A,a,J1=!1){a.userData.textureSize=p2().textureSize,a.name=H.spec.id,a.traverse((r)=>{if(r.isMesh){if(!r.userData.noShadow)r.layers.enable(2);if(r.userData.landmark=H,!r.material.transparent)r.renderOrder=t8}}),H.pending.set(A,a),a8(a,()=>{if(H.pending.get(A)!==a){l8(a);return}H.pending.delete(A);let r=H.built.get(A);if(r&&H.target!==A&&(H.shown===A||H.fade?.from===A||H.fade?.to===A)){l8(a);return}if(r){if(H.fade)W1(H);if(H.shown===A&&H.target===A){let e=H.built.get("prev");if(e)W.remove(e),l8(e);H.built.set("prev",r),H.shown="prev"}else W.remove(r),l8(r)}if(H.built.set(A,a),a.visible=!1,W.add(a),J1&&H.target!==A){H.ahead=A,$2.add(H);return}if(H.target===A){if(r&&H.shown===A)H.shown=null;C(H,A),Z2(H)}Y(),N()})}function Z2(H){if(H.hidden||H.shown===null||H.clipAfter)return;H.hidden=!0;for(let A of H.spec.replaces)H.region.architecture.replace(A,!0);if(H.spec.clip){let A=H.anchor.ground;H.clipBoxes??=H.spec.clip.boxes.map(([a,J1,r,e,R1,z1])=>[a,J1+A,r,e,R1+A,z1]),H.region.architecture.clip(H.spec.clip.model,H.clipBoxes,!0)}Y()}let p=new Map,f=0,m=!1,q1=0,U1=250,a1=new J2.Matrix4,Q2=0,t1=()=>m&&performance.now()-q1<U1,K2=globalThis.requestIdleCallback?(H)=>requestIdleCallback(H,{timeout:250}):(H)=>setTimeout(H,30);function e1(H){if(f=0,A1){let a=!t1()&&H?.timeRemaining?Math.min(40,Math.max(8,H.timeRemaining())):8;if(H1(a)){if(H2)M2(...H2)}if(!f&&(A1||p.size||!q2))f=K2(e1);return}let A=null;for(let[a,J1]of p)if(!A||J1.priority>A[1].priority)A=[a,J1];if(!A){if(t1()){f=setTimeout(e1,Math.max(40,U1-(performance.now()-q1)));return}if(u1())f=K2(e1);return}if(t1()&&!A[0].prebuilt.has(A[1].far?"far":A[1].detail)&&!x1(A[0],A[1].detail,A[1].far)&&!(A[1].far&&D1(A[0]))){f=setTimeout(e1,Math.max(40,U1-(performance.now()-q1)));return}if(p.delete(A[0]),h1(A[0],A[1].detail,A[1].far),p.size||A1||!q2)f=K2(e1)}let $2=new Set,q2=!1,Q1=!1,O1=new J2.Ray,l=new J2.Vector3;function u1(){if(q2||!H2||A1)return!1;let H=p2(),A=H.textureSize,a=H.landmarkAhead??0,J1=Math.min(H.landmarkDetail,1),r=H2[0];O1.origin.setFromMatrixPosition(r.matrixWorld),r.getWorldDirection(O1.direction);let e=K.filter((_1)=>!(Date.now()<_1.failed)&&!_1.loading).map((_1)=>[Math.sqrt(O1.distanceSqToPoint(_1.box.getCenter(l))),_1]),R1=e.sort((_1,o1)=>_1[0]-o1[0]).map((_1)=>_1[1]),z1=e.map(([_1,o1])=>[_1/Math.max(o1.size,1),o1]).sort((_1,o1)=>_1[0]-o1[0]).slice(0,a).map((_1)=>_1[1]);if($2.size>a){let _1=null,o1=-1;for(let W2 of $2){let j1=W2.ahead;if(z1.includes(W2)||W2.target===j1||W2.shown===j1||W2.fade?.to===j1||W2.fade?.from===j1)continue;let K1=O1.distanceSqToPoint(W2.box.getCenter(l));if(K1>o1)o1=K1,_1=W2}if(_1){let W2=_1.built.get(_1.ahead);if(W2)W.remove(W2),l8(W2),_1.built.delete(_1.ahead);_1.ahead=void 0,$2.delete(_1)}}let I1=R1.find((_1)=>_1.baked?.textureSize!==A&&_1.prebaked?.textureSize!==A),b1=z1.find((_1)=>!_1.built.has(J1)&&!_1.pending.has(J1));Q1=!Q1;let p1=b1&&(Q1||!I1)?b1:I1;if(p1){if(!p1.module)return p1.loading=!0,p1.spec.load().then((_1)=>{if(p1.module=_1.default,p1.loading=!1,!f)f=K2(e1)}).catch((_1)=>{p1.loading=!1,p1.failed=Date.now()+30000,console.warn("Landmark module",p1.spec.id,_1)}),!0;if(p1===I1){let _1=u(p1,0,!0);if(_1)p1.prebaked=M1(p1,_1)}else{let _1=u(p1,J1);if(_1)X2(p1,J1,_1,!0)}return!0}return q2=!0,!1}function Y2(H,A,a,J1){if(x1(H,A,a)||a&&D1(H)){p.delete(H),h1(H,A,a);return}if(H.shown===null&&H.hidden&&!H.fade){let r=[...H.built.keys()].filter((R1)=>R1!=="prev").sort((R1,z1)=>Math.abs(R1-A)-Math.abs(z1-A)),e=a&&t(H)?"far":r.length?r[0]:t(H)?"far":null;if(e!==null)H.target=e,C(H,e)}if(p.set(H,{detail:A,far:a,priority:J1}),!f)f=K2(e1)}function s1(H){if(H.shown===null)return;H.target=null;let A=d.delete(H);H.fade=null;for(let a of H.built.values())A||=a.visible,a.visible=!1,a.userData.fade?.value.set(0,1);if(H.baked)A=D(H,!1)||A;if(H.shown=null,A)N()}let H2=null;function M2(H,A,a){if(H2=[H,A,a],!a1.equals(H.matrixWorld)||H.zoom!==Q2)a1.copy(H.matrixWorld),Q2=H.zoom,q1=performance.now(),q2=!1;O.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),G.setFromProjectionMatrix(O);let J1=p2();for(let r of K){if(!G.intersectsBox(r.box)){p.delete(r),s1(r);continue}let e=r.size*A.clientHeight/a,R1=r.target??r.shown,z1=R1!==null&&R1!=="far",I1=e<=(z1?138.5:140),b1=Math.min(J1.landmarkDetail,e>(R1===2?515:520)?2:e>(z1?138.5:140)?1:0);if(r.module){Y2(r,b1,I1,e);continue}if(r.loading||Date.now()<r.failed)continue;r.loading=!0,r.spec.load().then((p1)=>{if(r.module=p1.default,r.loading=!1,H2)M2(...H2)}).catch((p1)=>{r.loading=!1,r.failed=Date.now()+30000,console.warn("Landmark module",r.spec.id,p1)})}if(!f&&!q2)f=K2(e1)}D8(()=>{let H=p2();q2=!1;for(let A of K){for(let[a,J1]of A.built)if(a>H.landmarkDetail){if(W.remove(J1),l8(J1),A.built.delete(a),A.shown===a)A.shown=null}for(let a of A.pending.keys())if(a>H.landmarkDetail)A.pending.delete(a)}if(H2)M2(...H2)});let V2=new WeakMap;return{update:M2,motion(H){if(m=H,!H&&!f&&(p.size||A1||!q2))f=K2(e1)},bakes(){let H=0,A=new Set,a=[];for(let J1 of $2){let r=H;J1.built.get(J1.ahead)?.traverse((e)=>{if(!e.isMesh)return;if(!A.has(e.geometry)){A.add(e.geometry);for(let z1 of Object.values(e.geometry.attributes))H+=z1.array.byteLength;H+=e.geometry.index?.array.byteLength||0}let R1=e.material.uniforms?.map?.value;if(R1?.image&&!A.has(R1))A.add(R1),H+=R1.image.width*R1.image.height*4}),a.push(J1.spec.id+":"+((H-r)/1e6).toFixed(1))}return{done:q2,ahead:$2.size,aheadMB:+(H/1e6).toFixed(1),list:a.join(" "),prebaked:K.filter((J1)=>J1.prebaked).length,baked:K.filter((J1)=>J1.baked).length,total:K.length,queued:p.size,painting:Boolean(A1)}},state(){let H=H2;if(!H)return[];return K.filter((A)=>G.intersectsBox(A.box)).map((A)=>({id:A.spec.id,shown:A.shown,pixels:Math.round(A.size*H[1].clientHeight/H[2]),queued:p.has(A),built:[...A.built.keys()],painting:A1?.entry===A,hidden:A.hidden,batch:B[A.slot],fade:A.fade&&[A.fade.from,A.fade.to,A.fade.voxels||""].join(">"),levels:A.spec.replaces.map((a)=>A.region.architecture.level?.(a)).join(","),target:A.target,prebaked:Boolean(A.prebaked)}))},top(H){let A=K.find((J1)=>J1.spec.place===H||J1.spec.replaces.includes(H)||J1.spec.clip?.model===H),a=A&&[...A.built.values()].find((J1)=>J1.visible);if(!a)return null;if(!V2.has(a))V2.set(a,new J2.Box3().setFromObject(a).max.y);return V2.get(a)},pick(H){let A=H.intersectObjects(W.children.filter((a)=>a.visible),!0);for(let a of A){let J1=a.object.userData.landmark;if(a.object.userData.batch){if(J1=K[a.object.geometry.attributes.slot.getX(a.face.a)],!J1||B[J1.slot])continue}if(!J1)continue;let r=J1.spec.place||J1.spec.replaces[0]||J1.spec.clip?.model;if(r)return{id:r,distance:a.distance}}},group:W}}import*as I2 from"three";var T6=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var g0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],R3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],R6=800,a3=t8+0.25,S6=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),k8={...g1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},t3=1.3,j6=Math.log(1.15),f0=`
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
    float cards=treeForce<0.?1.-smoothstep(c,c*${t3},span):treeForce;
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
}`,b0=`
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
}`;async function J4($){let J=await o2("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function Z4($,J,X){let N=J.templates[X],Q=N.vertexCount,V=N.vertexOffset*16,Y=new DataView($),W=new Float32Array(Q*3),G=new Int8Array(Q*3),O=new Uint16Array(Q*2),K=new Uint8Array(Q),I=new Uint8Array(Q),B=new Uint8Array(Q);for(let q=0;q<Q;q++){let L=V+q*16;for(let z=0;z<3;z++)W[3*q+z]=Y.getInt16(L+2*z,!0)/64,G[3*q+z]=Y.getInt8(L+6+z);K[q]=Y.getUint8(L+9),O[2*q]=Y.getUint16(L+10,!0),O[2*q+1]=Y.getUint16(L+12,!0),I[q]=Y.getUint8(L+14),B[q]=Y.getUint8(L+15)}let M=new I2.BufferGeometry;return M.setAttribute("position",new I2.BufferAttribute(W,3)),M.setAttribute("normal",new I2.BufferAttribute(G,3,!0)),M.setAttribute("uv",new I2.BufferAttribute(O,2,!0)),M.setAttribute("kind",new I2.BufferAttribute(K,1)),M.setAttribute("drop",new I2.BufferAttribute(I,1)),M.setAttribute("ao",new I2.BufferAttribute(B,1)),M.setIndex(new I2.BufferAttribute(new Uint16Array($,J.vertexBytes+N.indexOffset*2,N.indexCount),1)),M}function K4($){let J=$.attributes.kind.array,X=$.attributes.position.array,N=$.index.array,_=[],Q=[];for(let B=0;B<J.length;B++)if(J[B]===2)Q.push(B);for(let B=0;B<N.length;B+=3)if(J[N[B]]===4)_.push(N[B],N[B+1],N[B+2]);if(Q.length<8)return null;let V=0,Y=0,W=Q[0],G=Q[0];for(let B of Q){if(V+=X[B*3],Y+=X[B*3+2],X[B*3+1]>X[W*3+1])W=B;if(X[B*3+1]<X[G*3+1])G=B}V/=Q.length,Y/=Q.length;let O=[,,,,,,].fill(-1),K=[,,,,,,].fill(-1);for(let B of Q){if(B===W||B===G)continue;let M=X[B*3]-V,q=X[B*3+2]-Y,L=M*M+q*q,z=Math.floor((Math.atan2(q,M)/Math.PI+1)*3)%6;if(L>K[z])K[z]=L,O[z]=B}let I=O.filter((B)=>B>=0);if(I.length<3)return null;for(let B=0;B<I.length;B++){let M=I[B],q=I[(B+1)%I.length];_.push(W,M,q,G,q,M)}return _}function X4($,J,X){let Q=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],V=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],Y=[150,170,230,230,170,150],W=[0.5,0.75,0.5,0.6666666666666666],G=[],O=[],K=[],I=[],B=[],M=[],q=[],L=[];for(let F of $){let w=0,R=Math.abs(Math.sin(F[0][0]*12.9898+F[0][1]*78.233)*43758.5453)%1;for(let P=0;P<F.length;P++){let[S,d]=F[P],[b,t]=F[Math.max(0,P-1)],[W1,i]=F[Math.min(F.length-1,P+1)],h=W1-b,x=i-t,C=Math.hypot(h,x)||1;if(h/=C,x/=C,P)w+=Math.hypot(S-b,d-t);let $1=x,X1=-h,M1=J(S,d),G1=W[0]+(W[1]-W[0])*Math.abs(w/4%2-1),N1=G.length/3;if(Q.forEach(([A1,u],H1)=>{G.push(S+$1*A1,M1+u,d+X1*A1),O.push(Math.round($1*V[H1][0]*127),Math.round(V[H1][1]*127),Math.round(X1*V[H1][0]*127)),K.push(Math.round(G1*65535),Math.round((W[2]+(W[3]-W[2])*H1/5)*65535)),I.push(2),B.push(0),M.push(Y[H1]),q.push(6,R,1)}),P)for(let A1=0;A1<5;A1++){let u=N1-6+A1,H1=N1+A1;L.push(u,H1,u+1,u+1,H1,H1+1)}}}let z=new I2.BufferGeometry;z.setAttribute("position",new I2.BufferAttribute(new Float32Array(G),3)),z.setAttribute("normal",new I2.BufferAttribute(new Int8Array(O),3,!0)),z.setAttribute("uv",new I2.BufferAttribute(new Uint16Array(K),2,!0)),z.setAttribute("kind",new I2.BufferAttribute(new Uint8Array(I),1)),z.setAttribute("drop",new I2.BufferAttribute(new Uint8Array(B),1)),z.setAttribute("ao",new I2.BufferAttribute(new Uint8Array(M),1)),z.setAttribute("treeInfo",new I2.BufferAttribute(new Float32Array(q),3)),z.setIndex(new I2.BufferAttribute(new Uint32Array(L),1)),z.computeBoundingSphere();let D=new I2.Mesh(z,X);return D.renderOrder=a3,D.layers.enable(3),D}function y0($,J,X,N,_,Q,V=new Set,Y=[]){let W=new I2.Group;$.add(W);let G=new Set(T6.map(([Q1,O1])=>Q1+","+O1)),O=(Q1)=>P6.some(([O1,l,u1])=>(Q1[1]-O1)**2+(Q1[2]-l)**2<u1*u1),K=[],I=[];J.forEach((Q1,O1)=>{if(!G.has(Q1[1]+","+Q1[2])&&!O(Q1)&&!V.has(Q1))K.push(Q1),I.push(Number(_[O1])||0)});let B=new Uint8Array(K.length),M=new Uint8Array(K.length),q=new I2.ShaderMaterial({uniforms:k8,vertexShader:f0,fragmentShader:b0,side:I2.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:I2.EqualDepth,depthWrite:!1}),L=new I2.ShaderMaterial({uniforms:k8,vertexShader:f0,fragmentShader:b0,side:I2.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),z=new I2.ShaderMaterial({uniforms:k8,vertexShader:f0,fragmentShader:b0,side:I2.DoubleSide}),D=new I2.Object3D,F=new Map,w=new Map,R=!1,P,S=R3[p2().treeDetail]||R3[2],d=[],b=!1,t=null,W1=0,i=null,h=!1,x=()=>!p2().treeDetail;k8.treeClumps.value=x()?0:1;let C=new Set,$1=0,X1=0,M1=0,G1=0,N1=new Map,A1=new Float32Array(K.length),u=(Q1)=>Math.abs(Math.round(Q1[1]*7+Q1[2]*13))%2,H1=(Q1)=>Math.abs(Math.sin(Q1[1]*12.9898+Q1[2]*78.233)*43758.5453)%1,D1=(Q1)=>{let[,O1,l,u1]=Q1;return D.position.set(O1,N(O1,l),l),D.rotation.set(0,Math.abs(O1*19+l*37)%6.28,0),D.scale.setScalar(u1),D.updateMatrix(),D.matrix};function x1(Q1){let O1=I[Q1];return O1===1?5:O1===2?7:O1===3?4:O1===4?2:O1===5?9:0}let h1=b8.then(()=>Promise.all([J4("trees-species.bin.gz"),o2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((Q1)=>Q1.ok?Q1.json():null).catch(()=>null),j8(()=>M8("art/3d/tree-atlas.webp")),r8()])).then((Q1)=>Q3(()=>Q1)).then(([Q1,O1,l,u1])=>{u1.flipY=!1,u1.anisotropy=4,u1.generateMipmaps=!0,u1.minFilter=I2.LinearMipmapLinearFilter,k8.treeAtlas.value=u1,k8.treeBark.value=O1.barkCells.map((J1)=>new I2.Vector4(...J1));let Y2=new Map;J.forEach((J1,r)=>Y2.set(J1,r)),K.forEach((J1,r)=>{let e=l?.species?.[Y2.get(J1)];B[r]=e===void 0?x1(r):parseInt(e,36),M[r]=l?.paint?.[Y2.get(J1)]==="1"?16:0;let R1=l?.scale?.[Y2.get(J1)];if(R1)K[r]=[J1[0],J1[1],J1[2],R1]});let s1=K.map((J1)=>J1[3]).sort((J1,r)=>J1-r),H2=s1[s1.length>>1]||1;K.forEach((J1,r)=>{let e=Math.abs(Math.sin(J1[1]*39.3468+J1[2]*11.135)*24634.6345)%1;A1[r]=Math.min(1.1,Math.max(0.93,Math.sqrt(J1[3]/H2)))*(0.97+0.15*e)});let M2=new Map,V2=(J1)=>{if(!M2.has(J1))M2.set(J1,Z4(Q1,O1,J1));return M2.get(J1)},H=(J1,r)=>{let e=0,R1=0,z1=0,I1=J1.map((v)=>{let c=V2(g0[B[v]]+(r?"-farlow-":"-far-")+u(K[v]));return e+=c.attributes.position.count,R1+=c.index.count,c.userData.coarse??=K4(c)||Array.from(c.index.array),z1+=c.userData.coarse.length,c}),b1=new Float32Array(e*3),p1=new Int8Array(e*3),_1=new Uint16Array(e*2),o1=new Uint8Array(e),W2=new Uint8Array(e),j1=new Uint8Array(e),K1=new Float32Array(e*3),A2=new Uint32Array(R1),y2=new Uint32Array(z1),$8=new Map,b2=0,B8=0,E=0;J1.forEach((v,c)=>{let Y1=I1[c],T1=Y1.attributes.position.count,o=D1(K[v]).elements,V1=Y1.attributes.position.array,v1=Y1.attributes.normal.array,C1=B[v],r1=H1(K[v]);for(let E1=0,d1=3*b2;E1<T1;E1++,d1+=3){let P1=V1[3*E1],B2=V1[3*E1+1],U2=V1[3*E1+2];b1[d1]=o[0]*P1+o[4]*B2+o[8]*U2+o[12],b1[d1+1]=o[1]*P1+o[5]*B2+o[9]*U2+o[13],b1[d1+2]=o[2]*P1+o[6]*B2+o[10]*U2+o[14];let L2=v1[3*E1],F2=v1[3*E1+1],R2=v1[3*E1+2],N2=o[0]*L2+o[4]*F2+o[8]*R2,k2=o[1]*L2+o[5]*F2+o[9]*R2,G2=o[2]*L2+o[6]*F2+o[10]*R2,n2=127/(Math.hypot(N2,k2,G2)||1);p1[d1]=Math.round(N2*n2),p1[d1+1]=Math.round(k2*n2),p1[d1+2]=Math.round(G2*n2),K1[d1]=C1,K1[d1+1]=r1,K1[d1+2]=1}_1.set(Y1.attributes.uv.array,b2*2),o1.set(Y1.attributes.kind.array,b2),W2.set(Y1.attributes.drop.array,b2),j1.set(Y1.attributes.ao.array,b2);for(let E1=0;E1<Y1.index.count;E1++)A2[B8+E1]=Y1.index.array[E1]+b2;for(let E1 of Y1.userData.coarse)y2[E++]=E1+b2;$8.set(v,{start:b2,count:T1,template:Y1}),b2+=T1,B8+=Y1.index.count});let j=new I2.BufferGeometry;j.setAttribute("position",new I2.BufferAttribute(b1,3)),j.setAttribute("normal",new I2.BufferAttribute(p1,3,!0)),j.setAttribute("uv",new I2.BufferAttribute(_1,2,!0)),j.setAttribute("kind",new I2.BufferAttribute(o1,1)),j.setAttribute("drop",new I2.BufferAttribute(W2,1)),j.setAttribute("ao",new I2.BufferAttribute(j1,1)),j.setAttribute("treeInfo",new I2.BufferAttribute(K1,3)),j.setIndex(new I2.BufferAttribute(A2,1));let g=new I2.Mesh(j,z);g.renderOrder=a3,g.layers.enable(3),g.userData.full=j.index,g.userData.coarse=new I2.BufferAttribute(y2,1),j.computeBoundingSphere();for(let v of $8.values())v.mesh=g;return{mesh:g,refs:$8}},A=()=>{let J1=new Map;return K.forEach((r,e)=>{let R1=[Math.floor(r[1]/R6),Math.floor(r[2]/R6)].join("/");if(!J1.has(R1))J1.set(R1,[]);J1.get(R1).push(e)}),[...J1.values()]},a=(J1,r)=>{for(let e of d)W.remove(e),e.geometry.dispose();d=[],F.clear(),b=r,t=null;for(let{mesh:e,refs:R1}of J1){if(h)e.geometry.setIndex(e.userData.coarse);W.add(e),d.push(e);for(let[z1,I1]of R1)F.set(z1,I1)}for(let e of p)X2(e,!1);for(let e of C)if(N1.has(e))a1(e,N1.get(e));else X2(e,!1)};if(i=(J1,r=!1)=>{let e=++W1,R1=A();if(!r){a(R1.map((b1)=>H(b1,J1)),J1);return}let z1=[];t=J1;let I1=()=>{if(e!==W1){for(let b1 of z1)b1.mesh.geometry.dispose();return}if(z1.push(H(R1[z1.length],J1)),z1.length<R1.length){S6(I1);return}a(z1,J1),X()};S6(I1)},i(x()),Y.length)W.add(X4(Y,N,z));for(let J1 of g0)for(let r of[0,1]){let e=J1+"-near-"+r,R1=V2(e).clone();R1.setAttribute("treeInfo",new I2.InstancedBufferAttribute(new Float32Array(Math.max(3*R3[2].count,S.count)*3),3));let z1=new I2.InstancedMesh(R1,q,Math.max(3*R3[2].count,S.count));z1.renderOrder=a3,z1.layers.enable(3),z1.count=0,z1.frustumCulled=!1;let I1=new I2.InstancedMesh(R1,L,z1.instanceMatrix.count);I1.instanceMatrix=z1.instanceMatrix,I1.renderOrder=a3-0.01,I1.layers.enable(3),I1.count=0,I1.visible=!1,I1.frustumCulled=!1,z1.userData.pre=I1,W.add(I1,z1),w.set(e,z1)}if(R=!0,X(),Q?.(),Z2)m(Z2);if(P)Q2(...P)}).catch((Q1)=>console.warn("Trees",Q1));function X2(Q1,O1){let{mesh:l,start:u1,count:Y2}=F.get(Q1),s1=l.geometry.attributes.kind,H2=F.get(Q1).kinds??=s1.array.slice(u1,u1+Y2);if(O1)s1.array.set(H2,u1);else s1.array.fill(9,u1,u1+Y2);s1.addUpdateRange(u1,Y2),s1.needsUpdate=!0}let Z2=null,p=new Set,f=(Q1)=>{let O1=Q1[1]-Z2.x,l=Q1[2]-Z2.z,u1=O1*Z2.dx+l*Z2.dz;return u1>-(Z2.back??Z2.r)&&u1<Z2.length&&Math.abs(O1*Z2.dz-l*Z2.dx)<Z2.r+3.4*Q1[3]};function m(Q1){if(Z2=Q1,!R)return;for(let O1 of p)if(!C.has(O1))X2(O1,!0);if(p=new Set,Z2)K.forEach((O1,l)=>{if(f(O1)){if(p.add(l),!C.has(l))X2(l,!1)}});if($1=0,P)Q2(...P);X()}let q1=(Q1)=>Math.max(1,Math.round(S.span*A1[Q1])),U1=1.24;function a1(Q1,O1){let{mesh:l,start:u1,count:Y2}=F.get(Q1),s1=l.geometry.attributes.treeInfo,H2=O1?-O1:1;for(let M2=u1;M2<u1+Y2;M2++)s1.array[3*M2+2]=H2;s1.addUpdateRange(3*u1,3*Y2),s1.needsUpdate=!0}function Q2(Q1,O1,l=P?.[2]){if(P=[Q1.clone(),O1,l],!R)return;let{flat:u1,radius:Y2}=S,s1=l?Math.sin(l.azimuth):0,H2=l?Math.cos(l.azimuth):0,M2=l?Math.sin(l.pitch):1,V2=l?Math.cos(l.pitch):0,H=l&&!u1?(j1)=>{let K1=j1[1]-Q1.x,A2=j1[2]-Q1.z;return Math.hypot(K1*H2-A2*s1,(K1*s1+A2*H2)*M2-5.5*j1[3]*V2)}:(j1)=>Math.hypot(j1[1]-Q1.x,j1[2]-Q1.z),A=12+0.2*O1,a=O1*(l?.aspect||1)/2,J1=O1/2,r=l&&!u1?(j1)=>{let K1=j1[1]-Q1.x,A2=j1[2]-Q1.z;return Math.max(0,Math.abs(K1*H2-A2*s1)-a,Math.abs((K1*s1+A2*H2)*M2-5.5*j1[3]*V2)-J1)}:()=>0,e=S.span*U1*t3,R1=u1?()=>O1<=S.span:(j1)=>O1<e*(C.has(j1)?1.5:1.25),z1=l?.aspect||1,I1=l&&!u1?(j1)=>{let K1=j1[1]-Q1.x,A2=j1[2]-Q1.z;return Math.max(Math.abs(K1*H2-A2*s1)/z1,Math.abs((K1*s1+A2*H2)*M2-5.5*j1[3]*V2))}:H,b1=K.map((j1,K1)=>[u1?H(j1):I1(j1),K1,r(j1)]).filter(([j1,K1,A2])=>!p.has(K1)&&R1(K1)&&(!u1||j1<Y2)&&A2<(C.has(K1)?2*A:A)).sort((j1,K1)=>C.has(K1[1])-C.has(j1[1])||j1[0]-K1[0]),p1=b1.filter((j1)=>j1[2]===0);M1=p1.length,b1.length=Math.min(b1.length,3*S.count);let _1=(j1)=>(j1[1]-Q1.x)*s1+(j1[2]-Q1.z)*H2;b1.sort(l&&!u1?(j1,K1)=>_1(K[K1[1]])-_1(K[j1[1]]):(j1,K1)=>j1[0]-K1[0]);let o1=new Set(b1.map(([,j1])=>j1));if(!u1){let j1=Math.exp(Math.round(Math.log(O1)/j6)*j6),K1=k8.treeShadowSpan.value;if(j1!==K1){let A2=(y2)=>[...N1.values()].some(($8)=>y2>$8&&y2<$8*t3);if(k8.treeShadowSpan.value=j1,A2(K1)||A2(j1))X1++,X()}}if(Math.abs(O1-$1)<$1*0.12&&o1.size===C.size&&[...o1].every((j1)=>C.has(j1)))return;for(let j1 of C)if(!o1.has(j1)){if(N1.has(j1))a1(j1,0),N1.delete(j1);X2(j1,!p.has(j1))}for(let j1 of w.values())j1.count=0,j1.visible=!1;let W2=new Set;for(let[j1,K1]of b1){let A2=K[K1],y2=w.get(g0[B[K1]]+"-near-"+u(A2)),$8=y2.geometry.attributes.treeInfo;if(y2.count>=y2.instanceMatrix.count)continue;let b2=S.detail;if(u1){if(!C.has(K1))X2(K1,!1)}else{let B8=q1(K1),E=C.has(K1)?N1.get(K1):void 0,j=Math.max(1,Math.floor(O1/t3)),g=E??B8;if(E===void 0&&j<B8&&$1>0)g=j,t1.add(K1);if(N1.get(K1)!==g)a1(K1,g),N1.set(K1,g);b2+=2+g,K2.set(K1,[y2,y2.count])}y2.visible=!0,W2.add(K1),$8.setXYZ(y2.count,B[K1]+M[K1],H1(A2),b2),$8.needsUpdate=!0,y2.setMatrixAt(y2.count++,D1(A2)),y2.instanceMatrix.needsUpdate=!0}for(let j1 of C)if(!W2.has(j1)&&o1.has(j1)){if(N1.has(j1))a1(j1,0),N1.delete(j1);X2(j1,!0)}for(let j1 of w.values())j1.userData.pre.count=j1.count,j1.userData.pre.visible=j1.visible;if(G1=p1.filter((j1)=>!W2.has(j1[1])).length,C=W2,$1=O1,X1++,X(),t1.size&&!$2)$2=setTimeout(q2,e1)}let t1=new Set,K2=new Map,e1=60,$2=0;function q2(){$2=0;let Q1=P?.[1];for(let O1 of t1){let l=K2.get(O1);if(!C.has(O1)||!l||!Q1){t1.delete(O1);continue}let u1=q1(O1),Y2=N1.get(O1)??u1,s1=Y2>=Q1?u1:Math.min(u1,Math.max(Y2+1,Math.round(Y2*1.04)));if(s1>=u1)s1=u1,t1.delete(O1);a1(O1,s1),N1.set(O1,s1);let[H2,M2]=l,V2=H2.geometry.attributes.treeInfo;V2.setZ(M2,S.detail+2+s1),V2.needsUpdate=!0}if(t1.size)$2=setTimeout(q2,e1);else X1++;X()}if(D8((Q1,O1)=>{S=R3[O1.treeDetail]||R3[2],$1=0,k8.treeClumps.value=O1.treeDetail>0?1:0;let l=!O1.treeDetail;if(i){if(l===b)W1++,t=null;else if(l!==t)i(l,!0)}if(P)Q2(...P)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:k8,stats:()=>({kept:K.length,shown:C.size,wanted:M1,hullIn:G1,rising:t1.size,fading:N1.size,shadowSpan:k8.treeShadowSpan.value,c:[...N1.values()].sort((Q1,O1)=>Q1-O1)})};return{group:W,update:Q2,get version(){return X1},loaded:h1.then(()=>{},()=>{}),coarse(Q1){if(Q1===h)return;h=Q1;for(let O1 of d)O1.geometry.setIndex(Q1?O1.userData.coarse:O1.userData.full)},cut(Q1){if(Q1!==Z2&&(Q1||Z2))m(Q1)},season(Q1,O1){if(O1!==void 0)k8.treeDay.value=O1},renderShadow(Q1,O1,l){if(!R)return;let u1=l.layers.mask,Y2=O1.background,s1=Q1.autoClear;k8.treeDepth.value=1,l.layers.set(3),O1.background=null,Q1.autoClear=!1,Q1.render(O1,l),k8.treeDepth.value=0,l.layers.mask=u1,O1.background=Y2,Q1.autoClear=s1}}}var z6=()=>V8.tier!=="low",Q4="2",e3=new Map;function Y4($,J){if(!e3.has($))e3.set($,o2($+"facade-layout.json"+k6(J),{tries:3}).catch((X)=>{throw e3.delete($),X}));return e3.get($)}var k6=($)=>($?$+"&":"?")+"atlas="+Q4;async function u0($,J,X,N){let _=["colour"+X,"mask"+X,...$.includes("tsinghua")?[]:["sky"]],[Q,...V]=await Promise.all([Y4($,J),..._.map((Y)=>j8(()=>M8($+"facade-"+Y+".webp"+k6(J),{priority:N}),{tries:3}))]);for(let Y of V)Y.anisotropy=4;return{textures:V,layout:Q}}var w6="orbit-worker.js?v=overview11";async function h0($,J){let X=globalThis.campusWorkers?.pop()||null;if(!X&&typeof Worker==="function")X=new Worker(w6),X.onerror=(K)=>{K.preventDefault?.(),X.failed=!0};let N=await J,_=N.geometryRevision?"?v="+encodeURIComponent(N.geometryRevision):"",Q=$+"campus.bin.gz"+_,V=()=>o2(Q,{read:"blob",options:{cache:"reload"},tries:3}),Y=F3($+"campus-first.bin.gz"),W=o2(Y||Q,{read:"blob",fetcher:L8}).then((K)=>({blob:K}),(K)=>({error:K}));return{catalog:N,geometry:W,appearance:()=>u0($,_,"-preview").then((K)=>({atlas:K,full:!1}),()=>u0($,_,"").then((K)=>({atlas:K,full:!0}))).catch((K)=>{return console.warn("Building appearance",$,K),null}),revision:_,reload:V,full:Y?()=>o2(Q,{read:"blob",tries:3}):null,worker:X}}function V4($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function p0($,J,X,N,_,Q,V,Y,W=()=>""){let{catalog:G,revision:O}=J,K=G.models,I=B6($,G,V,Q,X),B=new Uint8Array(K.length),M=new w1.DataTexture(B,K.length,1,w1.RedFormat,w1.UnsignedByteType);M.needsUpdate=!0;let q=new w1.TextureLoader,L=()=>V8.tier==="low"?1:4,z=q.load("art/3d/materials-preview.webp",X);z.anisotropy=L();let D=new w1.DataTexture(Uint8Array.from(K.flatMap((U)=>[E0[U.id]||0,Math.round(255*V4(W(U.id))),Math.round(255*(U.wallLum??0.5)),255])),K.length,1,w1.RGBAFormat);D.needsUpdate=!0;let F=(U)=>K.flatMap((T)=>T[U]?[...T[U].map((y)=>Math.min(255,Math.round(y*128))),255]:[0,0,0,0]),w=K.flatMap((U)=>U.roofSw!==void 0?[U.roofSw,0,0,255]:[0,0,0,0]),R=new w1.DataTexture(Uint8Array.from([...F("tone"),...F("roofTone"),...w]),K.length,3,w1.RGBAFormat);R.needsUpdate=!0;let P=!1,S=!1,d=K.some((U)=>E0[U.id]),b={...Q,...i5,...M6(K,V),finishes:{value:D},tones:{value:R},masonry:{value:z},masonryReady:{value:0},palette:{value:z},paletteNormal:{value:z},paletteDetail:{value:0},visibility:{value:M},count:{value:K.length},clipLo:{value:Array.from({length:8},()=>new w1.Vector3)},clipHi:{value:Array.from({length:8},()=>new w1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},t=new Float32Array(K.length*8),W1=new Set(K3.flatMap((U)=>U.replaces||[]));for(let[U,T]of K.entries())t.set(T.bounds.slice(0,3),U*8),t[U*8+3]=W1.has(T.id)?1:0,t.set(T.bounds.slice(3).map((y,n)=>Math.max(0.01,y-T.bounds[n])),U*8+4);let i=new w1.DataTexture(t,2,K.length,w1.RGBAFormat,w1.FloatType);i.needsUpdate=!0,Object.assign(b,{boxTexture:{value:i},facadeCrisp:{value:z6()},faceColour:{value:z},faceMask:{value:z},faceSky:{value:z},faceColourPrev:{value:z},faceMaskPrev:{value:z},faceSwap:{value:1},faceSkyWeight:{value:new w1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:z},faceGutter:{value:2},faceAtlas:{value:new w1.Vector2(1,1)}});let h=new Map;D8(()=>{b.facadeCrisp.value=z6(),h.clear(),z.anisotropy=L(),z.needsUpdate=!0,X()});function x(U,T,y){if(Date.now()<(h.get(U)||0))return;h.set(U,1/0),M8(T,{priority:"low",flipY:!0}).then((n)=>{if(I1){n.dispose();return}n.anisotropy=L(),y(n),X()},()=>h.set(U,Date.now()+30000))}let C=!1,$1=0;function X1(U){if(U.value>0)return;let T=performance.now();U.value=0.001;let y=(n)=>{if(I1)return;let L1=Math.min(1,Math.max(0,(n-T)/450));if(U.value=Math.max(0.001,1-(1-L1)*(1-L1)*(1-L1)),X(),L1<1)requestAnimationFrame(y)};requestAnimationFrame(y)}function M1({textures:[U,T,y],layout:n}){if(b.faceReady.value){if(b.faceColourPrev.value!==z)b.faceColourPrev.value.dispose(),b.faceMaskPrev.value.dispose();if(b.faceColourPrev.value=b.faceColour.value,b.faceMaskPrev.value=b.faceMask.value,b.faceSky.value!==z)b.faceSky.value.dispose();let L1=performance.now(),k1=[b.faceColour.value,b.faceMask.value];b.faceSwap.value=0;let m1=(E2)=>{if(I1)return;let n1=Math.min(1,Math.max(0,(E2-L1)/450));if(b.faceSwap.value=1-(1-n1)*(1-n1)*(1-n1),X(),n1<1)return requestAnimationFrame(m1);if(b.faceColourPrev.value===k1[0]){for(let _2 of k1)_2.dispose();b.faceColourPrev.value=b.faceMaskPrev.value=z}};requestAnimationFrame(m1)}if(b.faceRects.value===z){let L1=new Map(n.ids.map((E2,n1)=>[E2,n1])),k1=new Float32Array(K.length*20);for(let[E2,n1]of K.entries()){let _2=L1.get(n1.id);if(_2!==void 0)k1.set(n.rects.slice(_2*20,_2*20+20),E2*20)}let m1=new w1.DataTexture(k1,5,K.length,w1.RGBAFormat,w1.FloatType);m1.needsUpdate=!0,b.faceRects.value=m1,b.faceAtlas.value.set(...n.size),b.faceGutter.value=n.gutter}b.faceColour.value=U,b.faceMask.value=T,b.faceSky.value=y||z,X1(b.faceReady)}function G1(U,T=!1){let y=U?V.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(T)y.SOLID=1;return new w1.ShaderMaterial({side:w1.DoubleSide,uniforms:b,defines:y,vertexShader:`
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
        ${s5}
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
        }`})}let N1=G1(!0),A1=G1(!1),u=G1(!0,!0),H1=G1(!1,!0);z0(A1),z0(H1);let D1=!1,x1=!1,h1=null;function X2(){if(x1||I1)return;x1=!0;let U=new w1.BufferGeometry;U.setAttribute("position",new w1.Float32BufferAttribute(new Float32Array(9),3)),U.setAttribute("tint",new w1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),U.setAttribute("owner",new w1.Float32BufferAttribute(new Float32Array(3),1)),U.setAttribute("roofNormal",new w1.Int8BufferAttribute(new Int8Array(12),4,!0));let T=new w1.Group;T.add(new w1.Mesh(U,H1),new w1.Mesh(U,u));for(let y of T.children)y.frustumCulled=!1;a8(T,()=>{if(U.dispose(),I1)return;D1=!0,p(),X()})}let Z2=()=>new Set(o1.map((U)=>U.owner));function p(){if(!D1)return;let U=Z2(),T=new Set;for(let k1 of o.keys())T.add(k1);let y=(k1,m1)=>{let E2=!T.has(k1)&&B[k1]===255,n1=E2&&!U.has(k1)?H1:E2?q1(k1,m1):A1;if(!Array.isArray(n1)&&m1.geometry.groups.length)m1.geometry.clearGroups(),m1.geometry.userData.splitKey=null;if(m1.material!==n1){m1.material=n1;let _2=Array.isArray(n1)?A1:n1;for(let w2 of m1.children)if(w2.material===A1||w2.material===H1)w2.material=_2}};for(let[k1,m1]of $2)y(k1,m1);let n=E1?.requested();if(n!=null&&E1.showing(n))for(let k1 of E1.meshes())y(n,k1);let L1=(k1)=>T.has(k1)||U.has(k1);if(h1)for(let[k1,m1]of e1.entries())m(m1,h1[k1],L1);if(K1)m(K1,null,L1,T.size+U.size)}let f=[u,N1];function m(U,T,y,n){let L1=U.geometry,k1=u,m1=null,E2=T?T.some(y):n>0;if(E2&&!b2.size)k1=N1;else if(E2){k1=f,m1=[];let n1=(_2,w2)=>{let C2=b2.get(_2);if(!C2||!C2[1])return;let z2=m1.at(-1);if(z2&&z2[2]===w2&&z2[0]+z2[1]===C2[0])z2[1]+=C2[1];else m1.push([C2[0],C2[1],w2])};if(T)for(let _2 of T)n1(_2,y(_2)?1:0);else for(let _2 of b2.keys())n1(_2,y(_2)?1:0)}if(!m1&&!L1.groups.length){U.material=k1;return}if(L1.clearGroups(),m1)for(let[n1,_2,w2]of m1)L1.addGroup(n1,_2,w2);U.material=k1}function q1(U,T){let y=o1.slice(0,8).filter((m1)=>m1.owner===U).map((m1)=>m1.box),n=y.map((m1)=>m1.join(",")).join(";"),L1=T.geometry,k1=T.userData.split;if(k1?.key!==n){let m1=L1.getAttribute("position").array,E2=L1.index?.array,n1=E2?E2.length:L1.getAttribute("position").count,w2=[],C2=-1,z2=0,a2=(t2)=>{if(C2>=0&&C2<2&&t2>z2)w2.push([z2,t2-z2,C2])};for(let t2=0;t2<n1/3;t2++){let C8=E2?E2[t2*3]*3:t2*9,_8=E2?E2[t2*3+1]*3:t2*9+3,o8=E2?E2[t2*3+2]*3:t2*9+6,v8=!0,u2=!1;for(let S2 of y){let O8=!1,$3=!0;for(let Z8=0;Z8<3;Z8++){let T8=m1[C8+Z8],H8=m1[_8+Z8],n8=m1[o8+Z8];if(T8<S2[Z8]-0.01&&H8<S2[Z8]-0.01&&n8<S2[Z8]-0.01||T8>S2[Z8+3]+0.01&&H8>S2[Z8+3]+0.01&&n8>S2[Z8+3]+0.01)O8=!0;if(!(Math.min(T8,H8,n8)>S2[Z8]+0.01&&Math.max(T8,H8,n8)<S2[Z8+3]-0.01))$3=!1}if($3){u2=!0;break}if(!O8)v8=!1}let i1=u2?C2===1?1:2:v8?0:1;if(i1!==C2)a2(t2*3),C2=i1,z2=t2*3}a2(n1);let G8=[];for(let t2 of w2){let C8=t2[2]===0&&t2[1]<3000?[t2[0],t2[1],1]:t2,_8=G8.at(-1);if(_8&&_8[2]===C8[2]&&C8[0]-_8[0]-_8[1]<=(C8[2]===1?3000:0))_8[1]=C8[0]+C8[1]-_8[0];else G8.push([...C8])}k1=T.userData.split={key:n,groups:G8,materials:k1?.materials||[H1,A1]}}if(L1.userData.splitKey!==n||!L1.groups.length){L1.clearGroups();for(let[m1,E2,n1]of k1.groups)L1.addGroup(m1,E2,n1);L1.userData.splitKey=n}return k1.materials}let U1=new w1.BufferGeometry;U1.setAttribute("position",new w1.Float32BufferAttribute(new Float32Array(9),3)),U1.setAttribute("tint",new w1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),U1.setAttribute("owner",new w1.Float32BufferAttribute(new Float32Array(3),1));let a1=new w1.Mesh(U1,N1);a1.frustumCulled=!1,$.add(a1);let Q2,t1=null,K2=0,e1=[],$2=new Map,q2=new Map,Q1=new w1.Vector3,O1=new w1.Matrix4,l=new w1.Frustum,u1=new w1.Frustum,Y2=new w1.Frustum,s1=new w1.Matrix4,H2=new w1.Vector3,M2=new w1.Vector2,V2=K.map((U)=>new w1.Box3(new w1.Vector3(...U.bounds.slice(0,3)),new w1.Vector3(...U.bounds.slice(3)))),H=V2.map((U)=>U.getSize(new w1.Vector3).length()),A=new Map,a=3,J1=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),r=new Set,e=[],R1=[],z1=new Set,I1=!1,b1=!1,p1=new Float64Array(K.length),_1=new Set,o1=[],W2=new Set;for(let U=0;U<K.length;U++){let T=K[U],y=Math.floor(T.origin[0]/180)+","+Math.floor(T.origin[2]/180);if(!q2.has(y))q2.set(y,[]);q2.get(y).push({index:U,origin:T.origin,count:T.count,offset:T.offset,retint:T.retint,bounds:T.bounds})}function j1(U,T){let y=new w1.BufferGeometry;if(y.setAttribute("position",new w1.BufferAttribute(U.position,3)),y.setAttribute("tint",new w1.BufferAttribute(U.tint,4,!0)),y.setAttribute("owner",new w1.BufferAttribute(U.owner,1)),U.roof)y.setAttribute("roofNormal",new w1.BufferAttribute(U.roof,4,!0));if(U.index)y.setIndex(new w1.BufferAttribute(U.index,1));if(U.box&&U.box[0]<=U.box[3]){let L1=U.box;y.boundingBox=new w1.Box3(new w1.Vector3(L1[0],L1[1],L1[2]),new w1.Vector3(L1[3],L1[4],L1[5])),y.boundingSphere=y.boundingBox.getBoundingSphere(new w1.Sphere)}else I6(y,U.position);let n=new w1.Mesh(y,T);if(n.renderOrder=t8,T===N1)n.layers.enable(2),$.add(n);else a8(n,()=>{if(!n.userData.gone)$.add(n),X()});return n}let K1=null,A2=!1;function y2(U,T,y){let n=new w1.BufferGeometry;n.setAttribute("position",new w1.BufferAttribute(U.position,3)),n.setAttribute("tint",new w1.BufferAttribute(U.tint,4,!0)),n.setAttribute("owner",new w1.BufferAttribute(U.owner,1));let L1=U.position;for(let[m1,[E2,n1]]of T.entries()){let _2=new w1.BufferGeometry;for(let z2 of["position","tint","owner"])_2.setAttribute(z2,n.getAttribute(z2));_2.setDrawRange(E2,n1);let w2=_2.boundingBox=new w1.Box3;if(y&&n1)w2.min.fromArray(y,m1*6),w2.max.fromArray(y,m1*6+3);else for(let z2=E2;z2<E2+n1;z2++)w2.expandByPoint(Q1.set(L1[z2*3],L1[z2*3+1],L1[z2*3+2]));_2.boundingSphere=w2.getBoundingSphere(new w1.Sphere);let C2=new w1.Mesh(_2,N1);C2.renderOrder=t8,C2.layers.enable(2),$.add(C2),e1.push(C2)}let k1=[...q2.values()];if(k1.length===T.length)h1=k1.map((m1)=>m1.map((E2)=>E2.index));if(y){n.boundingBox=new w1.Box3;for(let m1 of e1)n.boundingBox.union(m1.geometry.boundingBox);n.boundingSphere=n.boundingBox.getBoundingSphere(new w1.Sphere)}else n.computeBoundingBox(),n.computeBoundingSphere();K1=new w1.Mesh(n,N1),K1.renderOrder=t8,K1.visible=!1,$.add(K1);for(let m1 of _1)j(m1,!0);for(let m1 of new Set(o1.map((E2)=>E2.owner)))v(m1)}let $8=new Map,b2=new Map;function B8(U=(T)=>K[T].count){b2.clear();let T=0;for(let y of q2.values())for(let n of y){let L1=U(n.index);b2.set(n.index,[T,L1*3]),T+=L1*3}}B8();function E(U,T){let[y,n]=b2.get(T);U.addUpdateRange(y*3,n*3),U.needsUpdate=!0}function j(U,T){if(!K1)return;let y=K1.geometry.getAttribute("position"),n=y.array,[L1,k1]=b2.get(U);if(T&&!$8.has(U)){if(!k1)return;$8.set(U,n.slice(L1*3,(L1+k1)*3));for(let m1=L1+1;m1<L1+k1;m1++)n.copyWithin(m1*3,L1*3,L1*3+3);E(y,U)}else if(!T&&$8.has(U))n.set($8.get(U),L1*3),$8.delete(U),E(y,U)}let g=new Map;function v(U){if(!K1)return;let T=K1.geometry.getAttribute("position"),y=T.array,n=g.get(U);if(n)n.idx.forEach((n1,_2)=>y.set(n.keep.subarray(_2*3,_2*3+3),n1*3)),g.delete(U);let L1=o1.filter((n1)=>n1.owner===U).map((n1)=>n1.box),k1=[],[m1,E2]=b2.get(U);if(L1.length)for(let n1=m1;n1<m1+E2;n1+=3){let _2=(y[n1*3]+y[n1*3+3]+y[n1*3+6])/3,w2=(y[n1*3+1]+y[n1*3+4]+y[n1*3+7])/3,C2=(y[n1*3+2]+y[n1*3+5]+y[n1*3+8])/3;if(L1.some((z2)=>_2>z2[0]&&_2<z2[3]&&w2>z2[1]&&w2<z2[4]&&C2>z2[2]&&C2<z2[5]))k1.push(n1,n1+1,n1+2)}if(k1.length){let n1=new Float32Array(k1.length*3);k1.forEach((_2,w2)=>n1.set(y.subarray(_2*3,_2*3+3),w2*3));for(let _2=0;_2<k1.length;_2+=3){let w2=k1[_2]*3;for(let C2 of[k1[_2+1],k1[_2+2]])y.set(y.subarray(w2,w2+3),C2*3)}g.set(U,{idx:k1,keep:n1})}E(T,U)}let c=new Set,Y1=0,T1=null,o=new Map,V1=[];function v1(U){Y1=0,V1.length=0,$.updateMatrixWorld();for(let[T,y]of o){V1.push(V2[T].clone().applyMatrix4($.matrixWorld));let n=Math.min(1,O3(y,U,y.duration||200)/(y.duration||200));if(B[T]=Math.round(y.from+(y.to-y.from)*n),n===1){if(o.delete(T),!y.to&&$2.has(T))$2.get(T).visible=!1;y.done?.()}}if(M.needsUpdate=!0,p(),X.damage)X.damage(V1);else X();if(o.size)Y1=requestAnimationFrame(v1)}function C1(U,T,y=0){if(_1.has(U))return;let n=T?255:0;if(o.get(U)?.to===n||!o.has(U)&&B[U]===n)return;if(y&&!n){if(o.delete(U),B[U]=0,M.needsUpdate=!0,p(),y>1)X();return}if(o.set(U,{from:B[U],to:n,start:performance.now(),duration:200}),p(),!Y1)Y1=requestAnimationFrame(v1)}function r1(){p();for(let U of c){let T=$2.get(U);if(T)T.visible=!E1.showing(U);let y=T||E1.showing(U)?255:0;C1(U,y!==0)}X()}let E1=H6(K,O,(U)=>j1(U,A1),(U)=>{U.userData.gone=!0,$.remove(U),U.geometry.dispose()},r1);function d1(U){let T=$2.get(U);if(!T)return;T.userData.gone=!0,$.remove(T),T.geometry.dispose();for(let y of T.children)y.geometry.dispose();$2.delete(U),B[U]=0,M.needsUpdate=!0}let P1=(U)=>p2().midModels&&K[U].mid||0,B2=(U)=>P1(U)||K[U].detail;function U2(){if(!Y()||!b1||I1)return;while(r.size<a){let U=(n)=>!$2.has(n)&&!z1.has(n)&&!r.has(n),T=e.find(U)??R1.find(U);if(T===void 0)return;r.add(T);let y=K[T];Q2.postMessage({key:T,url:V+"models/"+y.file+(P1(T)?".mid.bin.gz?v="+G.midRevision:".bin.gz"+O),roofs:!0,glazing:!0,groups:[[{index:T,origin:y.origin,offset:0,count:B2(T),retint:y.retint}]]})}}function L2(U){if(I1||b1)return;if(++K2>=3){console.error(V+"campus.bin.gz",U),_();return}J.full=null,console.warn("Retrying overview",V,U),setTimeout(()=>{if(I1)return;J.reload().then((T)=>{t1={...t1,compressed:T},Q2.postMessage(t1)},(T)=>{console.error(V+"campus.bin.gz",T),_()})},$0(K2))}function F2(){if(J.worker?.failed)J.worker.terminate();Q2=J.worker&&!J.worker.failed?J.worker:new Worker(w6),J.worker=null,Q2.onmessage=N2,Q2.onerror=(U)=>{if(U.preventDefault?.(),Q2.terminate(),I1)return;if(++R2>=3){console.error("Geometry worker",V,U.message),_();return}setTimeout(()=>{if(I1)return;if(F2(),r.clear(),!b1&&t1)Q2.postMessage(t1);else U2();if(k2&&!G2)N3.then(f2)},$0(R2))}}let R2=0;function N2({data:U}){if(I1)return;if(U.error){if(U.key==="base"){L2(U.error);return}if(U.key==="full"){m2(U.error);return}let T=U.key,y=(A.get(T)||0)+1;if(A.set(T,y),z1.add(T),r.delete(T),y<3)setTimeout(()=>{z1.delete(T),U2()},y*1200);U2();return}if(U.batch){if(U.key==="base")$.remove(a1),U1.dispose();if(U.key==="full"){w8(U);return}if(U.key==="base"&&U.counts)B8((T)=>U.counts[T]);if(U.key==="base"&&U.ranges)y2(U.batch,U.ranges,U.boxes);else if(U.key==="base"){let T=j1(U.batch,N1);e1.push(T)}else if(e.includes(U.key)||R1.includes(U.key)){let T=e.includes(U.key),y=j1(U.batch,A1);if($2.set(U.key,y),y.visible=T&&!E1.showing(U.key),T)C1(U.key,!0);let n=D6(K[U.key],U.key,V);if(n){let L1=new w1.Mesh(n,A1);L1.renderOrder=t8,y.add(L1)}p()}X()}if(U.done){if(U.key==="full")return;if(U.key==="base"){if(!b1)b1=!0,N(),X2();if(J.full&&!k2)k2=!0,N3.then(f2)}else r.delete(U.key);U2()}}let k2=!1,G2=!1,n2=0;function f2(){if(I1)return;J.full().then((U)=>{if(!I1)Q2.postMessage({key:"full",compressed:U,groups:[...q2.values()],merged:!0})},m2)}function m2(U){if(I1)return;if(++n2<3)setTimeout(f2,$0(n2));else console.warn("Full overview",V,U?.message||U)}function w8({batch:U,ranges:T,boxes:y}){if(I1||!U||G2)return;G2=!0;for(let n of e1)$.remove(n),n.geometry.dispose();if(e1.length=0,K1)$.remove(K1),K1.geometry.dispose(),K1=null;$8.clear(),g.clear(),B8(),y2(U,T,y),K1.visible=A2;for(let n of e1)n.visible=!A2;p(),X()}F2(),J.geometry.then(({blob:U,error:T})=>{if(T){console.error("Overview geometry",V,T),_();return}t1={key:"base",compressed:U,groups:[...q2.values()],merged:!0},Q2.postMessage(t1)});let g2=V2.reduce((U,T)=>U.union(T),new w1.Box3),r2=null;function J8(){return r2??=J.appearance().then((U)=>{if(!U||I1)return;if(C){for(let T of U.atlas.textures)T.dispose();return}M1(U.atlas),C=U.full,X()}),r2}J.geometry=null;let m8=!1;function Z1(){if(m8||!T1||I1)return;m8=!0,queueMicrotask(()=>{if(m8=!1,!I1)F1.update(...T1)})}let F1={inView(U){return U.updateMatrixWorld(),l.setFromProjectionMatrix(O1.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse)),l.intersectsBox(g2)},requestAppearance:J8,surfaces(){return K1?{position:K1.geometry.getAttribute("position").array,owner:K1.geometry.getAttribute("owner").array,models:K}:null},setWide(U){if(A2=U,!K1||K1.visible===U)return;K1.visible=U;for(let T of e1)T.visible=!U},shadowPass(U){if(!K1)return;if(A2){if(U)K1.layers.enable(2);else K1.layers.disable(2);return}K1.visible=U;for(let T of e1)T.visible=!U;if(U)K1.layers.enable(2);else K1.layers.disable(2)},update(U,T,y,n){if(T1=[U,T,y,n],O1.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),l.setFromProjectionMatrix(O1),!r2&&l.intersectsBox(g2))m3.then(J8);let L1=y/Math.max(1,T.clientHeight);if(b1&&L1<1.5)I(l);if(Q1.copy(H2).project(U),H2.copy(U.position),Math.hypot(Q1.x,Q1.y)<2)M2.set(-Q1.x,-Q1.y);else M2.set(0,0);if(M2.lengthSq()>0.000001)M2.normalize();s1.makeScale(0.5555555555555556,0.5555555555555556,1),s1.elements[12]=-M2.x*0.35,s1.elements[13]=-M2.y*0.35,u1.setFromProjectionMatrix(s1.multiply(O1));let k1=[],m1=[];for(let i1=0;i1<K.length;i1++){let S2=K[i1];if(_1.has(i1)||W2.has(i1)||!u1.intersectsBox(V2[i1]))continue;let O8=H[i1]*T.clientHeight/y,$3=c.has(i1),Z8=S2.id===n;if(O8<($3?58:62)&&!Z8)continue;Q1.fromArray(S2.origin).project(U);let T8=Math.hypot(Q1.x,Q1.y);if(!l.intersectsBox(V2[i1])){m1.push([O8/(1+0.8*T8)*(1+0.6*Math.max(0,(Q1.x*M2.x+Q1.y*M2.y)/Math.max(T8,0.001))),i1]);continue}k1.push([Z8?1/0:O8,i1,$3])}k1.sort((i1,S2)=>S2[0]-i1[0]),m1.sort((i1,S2)=>S2[0]-i1[0]);let{triangleBudget:E2,nearModels:n1,textureSize:_2}=p2(),w2=_2>=1024;e=[];let C2=0;if(J1)k1.length=m1.length=0;for(let[,i1]of k1){if(e.length&&(C2+B2(i1)>E2||e.length>=n1))continue;e.push(i1),C2+=B2(i1)}R1=[];let z2=0;for(let[,i1]of m1){if(R1.length>=n1/2||z2+B2(i1)>E2*0.5)break;R1.push(i1),z2+=B2(i1)}let a2=new Set(e);if(c=a2,w2&&b1&&!C&&Date.now()>=$1)$1=1/0,E3.then(()=>u0(V,O,"","low")).then((i1)=>{if(I1)return;M1(i1),C=!0,X()}).catch(()=>{$1=Date.now()+30000});if(b1&&!S)S=!0,E3.then(()=>{if(I1)return;let i1=n5();if(i1.albedo!=="materials-preview")x(i1.albedo,"art/3d/"+i1.albedo+".webp",(S2)=>{b.palette.value=S2});if(i1.normal)x(i1.normal,"art/3d/"+i1.normal+".webp",(S2)=>{b.paletteNormal.value=S2,X1(b.paletteDetail)})});if(b1&&d&&!b.masonryReady.value&&!P)P=!0,E3.then(()=>o3("campus-masonry")).then((i1)=>{if(I1)return;b.masonry.value=i1,X1(b.masonryReady),X()}).catch(()=>{}).finally(()=>{P=!1});let G8=null,t2=1/0;if(L1<0.125)for(let i1 of e){if(!K[i1].parts)continue;Q1.fromArray(K[i1].origin).project(U);let S2=K[i1].id===n?0:Math.hypot(Q1.x,Q1.y)*(E1.showing(i1)?0.8:1);if(S2<0.9&&S2<t2)t2=S2,G8=i1}E1.update(G8);let C8=performance.now(),_8=new Set(R1);for(let i1 of e)p1[i1]=C8;let o8=[...$2.keys()].filter((i1)=>!a2.has(i1)&&!o.has(i1)).sort((i1,S2)=>_8.has(S2)-_8.has(i1)||p1[S2]-p1[i1]),v8=0,u2=E2*(V8.tier==="low"?0.6:1);for(let i1 of o8)if((v8+=B2(i1))>u2)d1(i1);s1.makeScale(0.7407407407407407,0.7407407407407407,1),Y2.setFromProjectionMatrix(s1.multiply(O1));for(let[i1,S2]of $2){let O8=a2.has(i1)||l.intersectsBox(V2[i1])?0:Y2.intersectsBox(V2[i1])?2:1;C1(i1,a2.has(i1),O8),S2.visible=(a2.has(i1)||B[i1]>0)&&!E1.showing(i1)}U2()},inspect(U){let T=K.findIndex((y)=>y.id===U);return{index:T,replaced:_1.has(T),mask:B[T],near:$2.has(T),nearVisible:$2.get(T)?.visible,parts:E1.showing(T),partMeshes:E1.meshes().length,desired:e.includes(T),ahead:R1.includes(T),pending:[...r]}},debugLevel(U){for(let[T,y]of $2)B[T]=U===null?c.has(T)?255:0:U,y.visible=B[T]>0&&!E1.showing(T);o.clear(),M.needsUpdate=!0,p(),X()},streaming(){let U=(T)=>[...T].map((y)=>K[y].id);return{atlas:C?"full":b.faceReady.value>0?"preview":"none",desired:U(e),ahead:U(R1),near:U($2.keys()),pending:U(r),failed:U(z1),triangles:e.reduce((T,y)=>T+B2(y),0),inView:K.map((T,y)=>[T.id,u1.intersectsBox(V2[y]),l.intersectsBox(V2[y]),Math.round(H[y]*T1[1].clientHeight/T1[2]),B2(y),B[y],_1.has(y),T.file,T.bounds.map((n)=>Math.round(n))]).filter((T)=>T[2]).map((T)=>T.join("|"))}},level(U){let T=K.findIndex((y)=>y.id===U);if(T<0||_1.has(T)||o.has(T)||E1.showing(T)||E1.requested()===T)return null;return B[T]===255&&$2.get(T)?.visible?"near":B[T]===0?"far":null},yieldTo(U){let T=K.findIndex((y)=>y.id===U);if(T<0||W2.has(T))return;W2.add(T),Z1()},replace(U,T,y=0){let n=K.findIndex((k1)=>k1.id===U);if(n<0)return!1;W2.delete(n);let L1=T&&y?F1.level(U):null;if(L1){if(_1.add(n),e=e.filter((k1)=>k1!==n),c.delete(n),L1==="far")d1(n);if(L1==="near")j(n,!0),o.set(n,{from:255,to:0,start:performance.now(),duration:y,done:()=>{if(_1.has(n))d1(n),B[n]=255,M.needsUpdate=!0,p()}});else o.set(n,{from:0,to:255,start:performance.now(),duration:y,done:()=>{if(_1.has(n))j(n,!0),p()}});if(p(),!Y1)Y1=requestAnimationFrame(v1);return X(),Z1(),!0}if(T){if(_1.add(n),o.delete(n),e=e.filter((k1)=>k1!==n),c.delete(n),d1(n),B[n]=255,E1.showing(n)||E1.requested()===n)E1.update(null);j(n,!0)}else _1.delete(n),o.delete(n),B[n]=0,j(n,!1);return M.needsUpdate=!0,p(),X(),Z1(),!0},clip(U,T,y){let n=K.findIndex((L1)=>L1.id===U);if(n<0)return!1;if(o1=o1.filter((L1)=>L1.owner!==n||!T.includes(L1.box)),y)for(let L1 of T)o1.push({owner:n,box:L1});if(o1.length>8)console.warn("Too many clip boxes",o1.length);return o1.slice(0,8).forEach((L1,k1)=>{b.clipLo.value[k1].fromArray(L1.box,0),b.clipHi.value[k1].fromArray(L1.box,3),b.clipOwner.value[k1]=L1.owner}),b.clipCount.value=Math.min(8,o1.length),v(n),p(),X(),!0},pick(U){let T=U.intersectObjects([...$2.values()].filter((y)=>y.visible).concat(E1.meshes(),e1),!1);for(let y of T){let n=y.object.geometry.getAttribute("owner").getX(y.face.a);if((y.object===K1||e1.includes(y.object))&&B[n])continue;return{id:K[n].id,distance:y.distance}}}};return F1}function v6($,J,X,N,_){let Q=Math.ceil(2*N/1.5),V=J-N,Y=X-N,W=new Float32Array(Q*Q).fill(-1e4),G=new Float32Array(Q*Q).fill(-1e4),O=new Float32Array(Q*Q).fill(1e4),K=(B,M)=>[Math.floor((B-V)/1.5),Math.floor((M-Y)/1.5)],I=(B,M,q,L,z,D)=>{let[F,w]=K(B,M),[R,P]=K(q,L);for(let S=Math.max(0,w);S<=Math.min(Q-1,P);S++)for(let d=Math.max(0,F);d<=Math.min(Q-1,R);d++){if(D&&!D(V+(d+0.5)*1.5,Y+(S+0.5)*1.5))continue;let b=S*Q+d;if(z>W[b])W[b]=z}};for(let{position:B,owner:M,models:q}of $.meshes){let L=new Uint8Array(q.length);q.forEach((z,D)=>{if(_.has(z.id))L[D]=1});for(let z=0;z+8<B.length;z+=9){let D=B[z],F=B[z+2],w=B[z+3],R=B[z+5],P=B[z+6],S=B[z+8],d=Math.min(D,w,P),b=Math.max(D,w,P),t=Math.min(F,R,S),W1=Math.max(F,R,S);if(b<V||d>V+Q*1.5||W1<Y||t>Y+Q*1.5)continue;if(L[M[z/3]])continue;let i=(w-D)*(S-F)-(P-D)*(R-F);if(Math.abs(i)<0.0001)continue;let h=Math.max(B[z+1],B[z+4],B[z+7]);if(b-d<1.5&&W1-t<1.5){I(d,t,b,W1,h);continue}let x=Math.sign(i);I(d,t,b,W1,h,(C,$1)=>x*((w-D)*($1-F)-(C-D)*(R-F))>=-0.6&&x*((P-w)*($1-R)-(C-w)*(S-R))>=-0.6&&x*((D-P)*($1-S)-(C-P)*(F-S))>=-0.6)}}for(let{id:B,bounds:M}of $.boxes||[]){if(_.has(B))continue;let q=(M[3]-M[0])*0.08,L=(M[5]-M[2])*0.08;I(M[0]+q,M[2]+L,M[3]-q,M[5]-L,M[4])}for(let[B,M,q,L,z]of $.trees||[]){if(Math.abs(B-J)>N+z||Math.abs(M-X)>N+z)continue;let[D,F]=K(B-z,M-z),[w,R]=K(B+z,M+z);for(let P=Math.max(0,F);P<=Math.min(Q-1,R);P++)for(let S=Math.max(0,D);S<=Math.min(Q-1,w);S++){let d=V+(S+0.5)*1.5-B,b=Y+(P+0.5)*1.5-M;if(d*d+b*b>z*z)continue;let t=P*Q+S;G[t]=Math.max(G[t],q),O[t]=Math.min(O[t],L)}}return{n:Q,x0:V,z0:Y,solid:W,crown:G,crownLow:O}}function S3($,J,X,N,_=!0,Q=null){let V=Math.PI/180,Y=Math.cos(N*V),W=[Math.sin(X*V)*Y,Math.sin(N*V),Math.cos(X*V)*Y],[G,O,K,I,B,M]=J,q=Math.max(1,B-O),L=[],z=(i,h,x,C,$1,X1)=>{let M1=i*W[0]+h*W[2];if(M1<0.12)return;for(let G1=0;G1<5;G1++)for(let[N1,A1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let u=(G1+0.5)/5,H1=Math.min(1.5,q*0.3);L.push([x+($1-x)*u+i*0.6,O+H1+(q-H1)*N1*0.9,C+(X1-C)*u+h*0.6,M1*A1])}};z(0,1,G,M,I,M),z(0,-1,G,K,I,K),z(1,0,I,K,I,M),z(-1,0,G,K,G,M);for(let i=0;i<3;i++)for(let h=0;h<3;h++)L.push([G+(I-G)*(i+0.5)/3,B+0.3,K+(M-K)*(h+0.5)/3,0.35]);if(Q)for(let i of[-3,0,3])for(let h of[1.2,3.5,Math.min(q,8)]){let x=Q[0]+W[2]*i+W[0]*0.8,C=Q[1]-W[0]*i+W[2]*0.8;L.push([x,O+h,C,3])}let{n:D,x0:F,z0:w,solid:R,crown:P,crownLow:S}=$,d=-1e4;for(let i=0;i<R.length;i++){if(R[i]>d)d=R[i];if(P[i]>d)d=P[i]}let b=1.0499999999999998/Math.max(0.2,Math.hypot(W[0],W[2])),t=0,W1=0;for(let[i,h,x,C]of L){let $1=0;for(let X1=b;;X1+=b){let M1=i+W[0]*X1,G1=h+W[1]*X1,N1=x+W[2]*X1;if(G1>d)break;let A1=Math.floor((M1-F)/1.5),u=Math.floor((N1-w)/1.5);if(A1<0||u<0||A1>=D||u>=D)break;let H1=u*D+A1;if(G1<R[H1]+2){$1=1;break}if(_&&G1<P[H1]&&G1>S[H1]){if($1+=0.3,$1>=1){$1=1;break}}}t+=$1*C,W1+=C}return W1?t/W1:0}var J0=35,Z0=20,m0=14,c0=24;function x6($,J,X,N,{turn:_=!0,maxPitch:Q=J0,turnLimit:V=45,trees:Y=!0,entrance:W=null}={}){let G=_?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((I)=>Math.abs(I)<=V):[0],O=[N];for(let I=Math.ceil((N+1)/5)*5;I<=Q;I+=5)O.push(I);let K={azimuth:X,pitch:N,hidden:S3($,J,X,N,Y,W),cost:0};if(K.cost=K.hidden,K.hidden<0.08)return K;for(let I of G)for(let B of O){if(!I&&B===N)continue;let M=S3($,J,X+I,B,Y,W),q=M+0.0045*Math.abs(I)+0.006*(B-N);if(q<K.cost)K={azimuth:X+I,pitch:B,hidden:M,cost:q}}return K}function g6($,J,X,{entrance:N=null,aspect:_=1,free:Q=1,shift:V=0,low:Y=0.22,extent:W=0,least:G=22,wall:O=0,roof:K=1,over:I=K}={}){let B=J*Math.PI/180,M=X*Math.PI/180,q=Math.sin(B),L=Math.cos(B),z=Math.cos(B),D=-Math.sin(B),F=($[0]+$[3])/2,w=($[2]+$[5])/2,R=($[3]-$[0])/2,P=($[5]-$[2])/2,S=F,d=w;if(N)[S,d]=N;else if(Math.max(R,P)>10.5){let x1=0.92*Math.min(Math.abs(q)>0.001?R/Math.abs(q):1e9,Math.abs(L)>0.001?P/Math.abs(L):1e9);S=F+q*x1,d=w+L*x1}let b=0,t=0,W1=0;for(let x1 of[$[0],$[3]])for(let h1 of[$[2],$[5]])for(let X2 of[$[1],$[4]]){let Z2=x1-S,p=h1-d,f=Z2*z+p*D;b=Math.min(b,f),t=Math.max(t,f),W1=Math.max(W1,-(Z2*q+p*L)*Math.sin(M)+(X2-$[1])*Math.cos(M))}let h=1.08*Math.min(t-b,N?90:1e9)/Math.max(_,0.8),x=W1/((0.47+Y)*Q),C=W||Math.max(G,h,Math.min(x,1.5*Math.max(h,40)*Math.max(1,0.75/Q))),$1=(O||$[4]-$[1])*Math.cos(M),X1=Math.max(0,W1-$1),M1=V-Y*Q,G1=(x1)=>Math.max(0,(0.5-M1)*x1-$1)/x1,A1=[((x1)=>Math.min(X1/x1,G1(x1)))(C),G1(C)];if(A1[0]>I){if(C=Math.max(G,Math.min(C,$1/Math.max(0.05,0.5-M1-K))),G1(C)>K)M1=Math.min(V+0.08,0.5-K-$1/C)}let u=C*_,H1=Math.max(-u/6,Math.min(u/6,(b+t)/2)),D1=-M1*C/Math.max(0.2,Math.sin(M));return{target:[S-q*D1+z*H1,$[1],d-L*D1+D*H1],extent:C,entrance:[S,d],width:t-b,roof:[...A1,G1(C)]}}import*as i2 from"three";function f6([$,J,X,N,_,Q],V){let Y=-N,W=X,G=V($,J),O=_/2,K=Math.max(2,Math.round(_/3.6)),I=[];for(let B=0;B<=K;B++){let M=-O+0.15+(_-0.3)*B/K;for(let q of[-1,1]){let L=q*(Q/2-0.25),z=$+X*M+Y*L,D=J+N*M+W*L;I.push([z,Math.min(G,V(z,D)-0.03),D,M,L])}}return I}var b6={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},j3=48,V3=0.9,K0=1.12,B4=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],y6=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],H4=[0.25,0.2,0.06,0.24,0.28,0.1],d0={...g1,bikeExtras:{value:1},bikeScale:{value:0.05}},N4=`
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
}`,W4=`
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
}`;function M4(){let $=[],J=[],X=[],N=[];function _(B,M,q,L,z,D,F){let w=[B,M,q,L];for(let R of[0,1,2,0,2,3])$.push(...w[R]),J.push(...z),N.push(D),X.push(...F?F[R]:[0,0])}_([-V3,0,0],[V3,0,0],[V3,K0,0],[-V3,K0,0],[0,0,1],0,[[-V3,0],[V3,0],[V3,K0],[-V3,K0]]);let Q=0.31,V=1.01;_([Q-0.02,V,-0.28],[Q+0.02,V,-0.28],[Q+0.02,V,0.28],[Q-0.02,V,0.28],[0,1,0],1),_([Q+0.02,V-0.025,-0.28],[Q+0.02,V-0.025,0.28],[Q+0.02,V+0.005,0.28],[Q+0.02,V+0.005,-0.28],[1,0,0],1),_([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let Y=0.47,W=0.79,G=0.8,O=0.99,K=0.17;_([Y,G,-K],[W,G,-K],[W,O,-K],[Y,O,-K],[0,0,-1],3),_([W,G,K],[Y,G,K],[Y,O,K],[W,O,K],[0,0,1],3),_([W,G,-K],[W,G,K],[W,O,K],[W,O,-K],[1,0,0],3),_([Y,G,K],[Y,G,-K],[Y,O,-K],[Y,O,K],[-1,0,0],3),_([Y,G,-K],[Y,G,K],[W,G,K],[W,G,-K],[0,1,0],3);let I=new i2.InstancedBufferGeometry;return I.setAttribute("position",new i2.Float32BufferAttribute($,3)),I.setAttribute("normal",new i2.Float32BufferAttribute(J,3)),I.setAttribute("uv",new i2.Float32BufferAttribute(X,2)),I.setAttribute("part",new i2.Float32BufferAttribute(N,1)),I}function U4($,J){let X=[],N=[],_=[],Q=[0.3,0.72,0.74],V=[0.17,0.55,0.47];for(let[W,G,O,K,I,B]of $){let M=-K,q=O,L=J(W,G),F=(i,h,x)=>[W+O*i+M*h,L+x,G+K*i+q*h],w=(i)=>2.3+0.55*Math.cos(Math.PI*i/B),R=(i,h,x,C)=>{let $1=[h[0]-i[0],h[1]-i[1],h[2]-i[2]],X1=[x[0]-i[0],x[1]-i[1],x[2]-i[2]],M1=[$1[1]*X1[2]-$1[2]*X1[1],$1[2]*X1[0]-$1[0]*X1[2],$1[0]*X1[1]-$1[1]*X1[0]],G1=Math.hypot(...M1)||1;if(M1[1]<0)M1.forEach((N1,A1)=>M1[A1]=-M1[A1]);for(let N1 of[i,h,x])X.push(...N1),N.push(...C),_.push(M1[0]/G1,M1[1]/G1,M1[2]/G1)},P=(i,h,x,C,$1)=>{R(i,h,x,$1),R(i,x,C,$1)},S=I/2,d=6,b=[...Array(7)].map((i,h)=>-B/2+B*h/6);for(let i=0;i<6;i++){let[h,x]=[b[i],b[i+1]];P(F(-S,h,w(h)),F(S,h,w(h)),F(S,x,w(x)),F(-S,x,w(x)),Q)}let t=Math.max(2,Math.round(I/3.6)),W1=f6([W,G,O,K,I,B],J);for(let i=0;i<=t;i++){let h=-S+0.15+(I-0.3)*i/t;for(let x of[0,1]){let[,C,,,$1]=W1[2*i+x],X1=C-L;P(F(h-0.045,$1,X1),F(h+0.045,$1,X1),F(h+0.045,$1,w($1)),F(h-0.045,$1,w($1)),V),P(F(h,$1-0.045,X1),F(h,$1+0.045,X1),F(h,$1+0.045,w($1)),F(h,$1-0.045,w($1)),V)}for(let x=0;x<6;x++){let[C,$1]=[b[x],b[x+1]];P(F(h-0.04,C,w(C)-0.12),F(h+0.04,C,w(C)-0.12),F(h+0.04,$1,w($1)-0.12),F(h-0.04,$1,w($1)-0.12),V)}}for(let i of[-1,1]){let h=i*(B/2-0.25);P(F(-S,h,w(h)-0.2),F(S,h,w(h)-0.2),F(S,h,w(h)-0.02),F(-S,h,w(h)-0.02),V)}}let Y=new i2.BufferGeometry;return Y.setAttribute("position",new i2.Float32BufferAttribute(X,3)),Y.setAttribute("color",new i2.Float32BufferAttribute(N,3)),Y.setAttribute("normal",new i2.Float32BufferAttribute(_,3)),Y.computeBoundingSphere(),Y}var G4=()=>new i2.ShaderMaterial({uniforms:g1,vertexColors:!0,side:i2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${Y8}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function X0($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function u6($,J,X,N){let _=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",Q=new i2.Group;Q.name="street-life",$.add(Q);let V=null,Y=!1,W=null,G=null,O=null,K=null,I=!1,B=null,M="",q=()=>_?null:b6[V8.tier];function L(){if(Y||V||!q())return;Y=!0,fetch("art/environment/street-life.json").then((R)=>{if(!R.ok)throw Error("street-life");return R.json()}).then((R)=>{if(V=R,z(),B)w(...B)}).catch((R)=>{Y=!1,console.warn("Street life",R)})}function z(){let R=[],P=[],S=[],d=[],b=[];for(let[x,C,$1,X1,M1,G1,N1,A1,u]of V.rows){let H1=H4[G1]??0.25;for(let D1=0;D1<M1;D1++){let x1=X0(A1*31.7+D1*7.13+x*0.01);if(x1>N1)continue;let h1=X0(x1*91.3+D1),X2=X0(h1*57.1+A1),Z2=x+$1*D1*V.pitch+(X2-0.5)*0.08,p=C+X1*D1*V.pitch,f=u+(h1-0.5)*0.32+(X2<0.08?Math.PI:0),m=(h1-0.5)*0.24,q1=Z2+Math.cos(u)*m,U1=p+Math.sin(u)*m;R.push(q1),P.push(U1),S.push(X(q1,U1)),d.push(f);let a1=X0(A1*3.1+Math.floor(D1/6)*17.7),Q2=a1<H1,t1=Q2?B4[Math.floor(a1/H1*3)%3]:y6[Math.floor(h1*y6.length*0.999)];b.push(Math.round(t1[0]*255),Math.round(t1[1]*255),Math.round(t1[2]*255),Q2||h1>0.62?255:0)}}W={px:Float32Array.from(R),pz:Float32Array.from(P),py:Float32Array.from(S),yaw:Float32Array.from(d),colour:Uint8Array.from(b),count:R.length},G=new Map;for(let x=0;x<W.count;x++){let C=Math.floor(W.px[x]/j3)+","+Math.floor(W.pz[x]/j3);if(!G.has(C))G.set(C,[]);G.get(C).push(x)}let t=M4(),W1=b6.high.count,i=new i2.InstancedBufferAttribute(new Float32Array(W1*4),4),h=new i2.InstancedBufferAttribute(new Uint8Array(W1*4),4,!0);if(i.setUsage(i2.DynamicDrawUsage),h.setUsage(i2.DynamicDrawUsage),t.setAttribute("iPose",i),t.setAttribute("iColor",h),t.instanceCount=0,O=new i2.Mesh(t,new i2.ShaderMaterial({uniforms:d0,vertexShader:N4,fragmentShader:W4,side:i2.DoubleSide})),O.frustumCulled=!1,O.visible=!1,Q.add(O),V.sheds.length)K=new i2.Mesh(U4(V.sheds,X),G4()),K.layers.enable(2),Q.add(K);F()}function D(R){if(!V||I===R)return;I=R;for(let P of V.hide)for(let S of J)if(S.architecture?.replace(P,R))break}function F(){let R=q();if(K)K.visible=!!R;if(D(!!R),!R&&O)O.visible=!1;M="",N()}function w(R,P){B=[R.clone(),P];let S=q();if(!S){if(O?.visible)O.visible=!1,N();return}if(!V){L();return}let d=P/Math.max(320,innerHeight);if(d0.bikeScale.value=d,P>S.span||d>0.12){if(O.visible)O.visible=!1,N();return}d0.bikeExtras.value=S.extras&&P<260?1:0;let b=P*1.35+20,t=b*0.2,W1=[Math.round(R.x/t),Math.round(R.z/t),Math.round(Math.log2(P)*4),S.count].join("/");if(W1===M){if(!O.visible)O.visible=!0,N();return}M=W1;let i=[],h=Math.floor((R.x-b)/j3),x=Math.floor((R.x+b)/j3),C=Math.floor((R.z-b)/j3),$1=Math.floor((R.z+b)/j3);for(let A1=h;A1<=x;A1++)for(let u=C;u<=$1;u++){let H1=G.get(A1+","+u);if(!H1)continue;for(let D1 of H1){let x1=Math.hypot(W.px[D1]-R.x,W.pz[D1]-R.z);if(x1<b)i.push(x1,D1)}}let X1=[];for(let A1=0;A1<i.length;A1+=2)X1.push(A1);if(X1.length>S.count)X1=X1.sort((A1,u)=>i[A1]-i[u]).slice(0,S.count);let M1=O.geometry,G1=M1.attributes.iPose,N1=M1.attributes.iColor;X1.forEach((A1,u)=>{let H1=i[A1+1];G1.array.set([W.px[H1],W.py[H1],W.pz[H1],W.yaw[H1]],u*4),N1.array.set(W.colour.subarray(H1*4,H1*4+4),u*4)}),M1.instanceCount=X1.length,G1.clearUpdateRanges(),N1.clearUpdateRanges(),G1.addUpdateRange(0,X1.length*4),N1.addUpdateRange(0,X1.length*4),G1.needsUpdate=N1.needsUpdate=!0,O.visible=X1.length>0,N()}return D8(()=>{if(V)F();else L();if(B)w(...B)}),L(),{group:Q,update:w,stats:()=>({loaded:!!V,bikes:W?.count||0,shown:O?.visible?O.geometry.instanceCount:0,sheds:V?.sheds.length||0})}}async function t$($,J,X,N){let _=()=>$.isConnected,Q=(Z)=>$.querySelector("#"+Z),V=Q("orbit-status"),Y=Q("view"),W=Q("view")?.querySelector(".sky-wash"),G=Q("orbit-canvas"),O=Q("place"),K=O2.MathUtils.clamp,I=O2.MathUtils.degToRad,B=O2.MathUtils.radToDeg,M={clientWidth:0,clientHeight:0};function q(){M.clientWidth=Y.clientWidth,M.clientHeight=Y.clientHeight}q();let L=new URLSearchParams(location.search).get("pixel")==="1",z=window.CAMPUS,D=new Map([...window.PKU_BUILDINGS,...z.landscapes,...z.places].map((Z)=>[Z.id,Z])),F=new O2.Raycaster,w=new O2.Vector2,R;function P(Z){X?.(!1,Z)}let S=(Z)=>j8(Z,{tries:2,onRetry:(k,s)=>console.warn("Retrying map data",s,k?.message||k)}),d=o2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:L8}),b=[h0("art/3d/",d),S(()=>L0()),o2("data/heritage-trees.json",{fetcher:L8}),o2("data/map-names.json",{fetcher:L8}),S(()=>L0("art/tsinghua/")),h0("art/tsinghua/",v3("catalog")),v3("places"),o2("art/environment/scene.json?v=20261203s",{fetcher:L8}),o2("art/environment/water-tiles.json",{fetcher:L8}),S(()=>$6())],t=0,[W1,i,h,x,C,$1,X1,M1,G1,N1]=await Promise.all(b.map((Z)=>Z.then((k)=>{return N?.(30+Math.round(36*++t/b.length),"正在载入地形与道路"),k})));Promise.all([W1.geometry,$1.geometry]).then(S5);let A1=W1.catalog,u=$1.catalog,H1=(Z,k)=>Z>=i.info.bounds[0]&&k>=i.info.bounds[1]&&Z<=i.info.bounds[2]&&k<=i.info.bounds[3],D1={...i,info:{...i.info,labels:[...i.info.labels,...C.info.labels]},height:(Z,k)=>H1(Z,k)?i.height(Z,k):C.height(Z,k),set:(Z,k)=>{i.set(Z,k),C.set(Z,k)}},x1=new Set(u.models.filter((Z)=>Z.outside).map((Z)=>Z.id));for(let Z of X1)if(!D.has(Z.id)&&!x1.has(Z.id))D.set(Z.id,{...Z,campus:"thu"});for(let Z of x){let k=D.get(Z.id);D.set(Z.id,{...k,...Z,name:Z.guide?Z.name:k?.name||Z.name,aliases:[...new Set([...Z.aliases||[],Z.name,k?.name].filter(Boolean))]})}o6(D),D.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let h1={...l6,...d6(A1)};A1.models=A1.models.filter((Z)=>!h1[Z.id]);for(let Z of Object.keys(h1))D.delete(Z);for(let[Z,k]of[[A1,i],[u,C]])for(let s of Z.models){let S1=K5(s,k);s.origin[1]+=S1,s.bounds[1]+=S1,s.bounds[4]+=S1}try{R=await j8(()=>new O2.WebGLRenderer({canvas:G,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Z){throw Object.assign(Error("WebGL initialization failed",{cause:Z}),{code:"graphics"})}m6(R.getContext());let X2=L&&new URLSearchParams(location.search).get("bake")==="1";if(X2)for(let Z of A3)Object.assign(p2(Z),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(X2)Q0("high","override");R.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let Z2=new O2.WebGLRenderTarget(1,1);z5((Z)=>{let k=R.getRenderTarget();R.setRenderTarget(Z2);try{return R.compileAsync(Z,f,p)}finally{R.setRenderTarget(k)}});let p=new O2.Scene;p.background=new O2.Color(15197654);let f=new O2.OrthographicCamera(-100,100,100,-100,0.1,1e4),m=new S0(f,G);function q1(Z){m.mouseButtons.LEFT=Z?O2.MOUSE.ROTATE:O2.MOUSE.PAN,m.mouseButtons.RIGHT=O2.MOUSE.ROTATE,Q("pan-mode").setAttribute("aria-pressed",String(!Z)),Q("rotate-mode").setAttribute("aria-pressed",String(Z));let k=L?"拖动平移":Z?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",s=L?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";Y.setAttribute("aria-label",(L?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?s:k+"。滚轮缩放。")),$.querySelector(".hint").textContent=k+"　/　滚轮缩放　/　点击建筑定位"}Q("pan-mode").onclick=()=>q1(!1),Q("rotate-mode").onclick=()=>q1(!0),q1(!1),m.minPolarAngle=I(25),m.maxPolarAngle=I(70),m.screenSpacePanning=!1,m.enableDamping=!1,m.rotateSpeed=0.65,m.zoomSpeed=1.05,m.zoomToCursor=!0;let U1=new Map([...A1.models,...u.models].map((Z)=>[Z.id,Z]));for(let Z of D.values()){let k=Z.members?.map((s)=>U1.get(s)).filter(Boolean);if(k?.length)Z.bounds=[0,1,2].map((s)=>Math.min(...k.map((S1)=>S1.bounds[s]))).concat([3,4,5].map((s)=>Math.max(...k.map((S1)=>S1.bounds[s]))))}for(let Z of A1.models)if(!D.has(Z.id))D.set(Z.id,{id:Z.id,name:"未命名建筑 "+Z.id.split("/").pop(),district:"未命名建筑"});let a1=new Intl.Collator("zh-CN",{numeric:!0}),Q2=new Set(z.places.map((Z)=>Z.id)),t1=new Map;for(let Z of[...D.values()].sort((k,s)=>a1.compare(k.name,s.name))){let k=Q2.has(Z.id)?"校园地标":Z.district||"建筑";if(!t1.has(k)){let s=document.createElement("optgroup");s.label=k,t1.set(k,s)}t1.get(k).append(new Option(Z.name,Z.id))}if(t1.has("校园地标"))O.append(t1.get("校园地标"));for(let[Z,k]of t1)if(Z!=="校园地标")O.append(k);let K2=!1,e1=null,$2=0,q2=0,Q1,O1,l="",u1=!1,Y2,s1,H2,M2,V2,H,A=Q("place-card"),a=(Z,k)=>[39.992-k/111034.48,116.304+Z/85403.82];function J1(Z){let k=D.get(Z),s=U1.get(Z);if(s)return[s.origin[0],s.origin[2]];if(k?.bounds)return[(k.bounds[0]+k.bounds[3])/2,(k.bounds[2]+k.bounds[5])/2];if(k?.point)return k.point;let S1=j1.anchor(k);return[S1.x,S1.z]}function r(Z){let k=D.get(Z);if(!k){A.hidden=!0;return}let s=k.campus==="thu"||(k.district||"").startsWith("清华")?"清华大学":"北京大学",S1=Q2.has(k.id)?"校园地标":k.district||"建筑";Q("place-kicker").textContent=S1.includes("清华")||S1.includes("北大")||S1==="校园地标"?S1+" · "+s:s+" · "+S1,Q("place-name").textContent=k.name;let f1=i6(k.name,k.aliases),c1=k.heightNote?"高度 "+k.heightNote:f1.length?"又称 "+f1.join(" · "):"",y1=Q("place-note");y1.textContent=c1,y1.hidden=!c1;let[h2,c2]=a(...J1(Z));A.dataset.coords=h2.toFixed(5)+", "+c2.toFixed(5);let j2=Q("place-copy");j2.lastChild.textContent="复制坐标",j2.title=A.dataset.coords,A.hidden=!1}function e(Z){if(Z===l&&A.hidden===!Z)return;if(l=Z,O.value=Z,r(Z),Z)z1(Z)}function R1(){try{let Z=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(Z)?Z.filter((k)=>typeof k==="string"):[]}catch{return[]}}function z1(Z){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([Z,...R1().filter((k)=>k!==Z)].slice(0,5)))}catch{}}Q("place-close").onclick=()=>{e(""),F2(),C1(),clearTimeout(O1),O1=setTimeout(L2,100)},Q("place-locate").onclick=()=>{if(l)Z1(l)},Q("place-sun").onclick=()=>{let Z=Q("env-button");if(Z.getAttribute("aria-expanded")!=="true")Z.click()},Q("place-copy").onclick=async()=>{let Z=Q("place-copy"),k=Z.lastChild;try{await navigator.clipboard.writeText(A.dataset.coords),k.textContent="已复制"}catch{k.textContent=A.dataset.coords}clearTimeout(Z._reset),Z._reset=setTimeout(()=>{k.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(A.hidden?0:A.offsetHeight)+"px")}).observe(A);let I1=new O2.Group;p.add(I1);let b1=U5(R),p1=G5(R.getContext()),_1=y0(p,[...i.info.trees,...C.info.trees,...M1.extraTrees||[],...M1.streetTrees||[],...M1.avenueTrees||[]],C1,D1.height,M1.forms,()=>o1.invalidate(),V8.tier==="low"?new Set(M1.streetTrees||[]):new Set,M1.hedges||[]),o1=c5(p,R,_1,M1,D1.height,C1,()=>{clearTimeout(O1),O1=setTimeout(L2,180)},Q,_),W2={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Z)=>M2?.top(Z)},j1=Z6(D,U1,Q2,D1,Z1,Q("pins"),G,[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")]),K1=()=>200/f.zoom,A2=H5(R,G1,C1),y2=c6({onLost(){if(delete G.dataset.ready,cancelAnimationFrame($2),$2=0,A2.stop(),V8.source!=="override"){let Z=A3.indexOf(V8.tier);if(Z>0)Q0(A3[Z-1],"recovery")}P("context")},onRestored(){delete G.dataset.ready,b1.invalidate(),o1.invalidate(),C1()},onGiveUp:()=>P("graphics")});if(X2)window.__bake={look:(Z,k,s)=>N2(new O2.Vector3(Z,0,k),45,30,s),ready:()=>u1&&Boolean(G.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:R,scene:p,camera:f,controls:m,env:o1,frames:b1,drawScene:(Z)=>$8(Z),render:()=>r1(),motion:(Z)=>{E1=Z}};for(let Z of["input","change"])$.addEventListener(Z,()=>b1.invalidate(),!0);function $8(Z){let k=K1(),s=k>900,{farDetail:S1}=p2(),f1=s&&(S1===0||k>1500&&S1<2),c1=!f1?1:S1===0&&k>1500?4:2;i.merge(s,c1),C.merge(s,c1),_1.coarse(f1),H2?.setWide(s),H?.setWide(s),Y2?.setWide(s),s1?.setWide(s),o1.focus(m.target,f);let y1=k>=350;if(y1)Y2?.shadowPass(!0),s1?.shadowPass(!0);try{o1.renderShadow(b1.damageDraw)}finally{if(y1)Y2?.shadowPass(!1),s1?.shadowPass(!1)}R.render(p,Z)}function b2(){if(u1&&K2&&_()&&!$2)q2=performance.now(),$2=requestAnimationFrame(r1)}let B8=0,E=null,j=null,g=0,v=0,c=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],Y1=new Uint8Array(4096),T1=new Map,o=0;function V1(){let Z=R.getContext();if(!Z||R.getRenderTarget()||E||typeof Z.fenceSync!=="function"||Z.isContextLost())return;if(H3()){if(!o)o=setTimeout(function c1(){if(o=H3()?setTimeout(c1,1000):0,!o)b2()},1000);return}if(j!==Z)j=Z,T1.clear();let k=G.getBoundingClientRect(),s=R.getPixelRatio(),S1=[];try{for(let c1 of c){let y1=c1.getBoundingClientRect();if(!y1.width||y1.bottom<k.top||y1.top>k.bottom||y1.right<k.left||y1.left>k.right)continue;let h2=Math.min(32,Math.max(1,Math.round(y1.width*s))),c2=Math.min(32,Math.max(1,Math.round(y1.height*s))),j2=Math.round((y1.left-k.left+y1.width/2)*s-h2/2),v2=Math.round((k.bottom-y1.bottom+y1.height/2)*s-c2/2),P2=T1.get(c1);if(!P2)P2=Z.createBuffer(),T1.set(c1,P2),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,P2),Z.bufferData(Z.PIXEL_PACK_BUFFER,Y1.byteLength,Z.STREAM_READ);else Z.bindBuffer(Z.PIXEL_PACK_BUFFER,P2);Z.readPixels(Math.max(0,j2),Math.max(0,v2),h2,c2,Z.RGBA,Z.UNSIGNED_BYTE,0),S1.push({surface:c1,buffer:P2,w:h2,h:c2})}}catch{return}finally{Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null)}if(!S1.length)return;let f1=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);Z.flush(),E={gl:Z,sync:f1,jobs:S1,at:performance.now()},setTimeout(v1,40)}function v1(){let{gl:Z,sync:k,jobs:s,at:S1}=E,f1=performance.now();if(Z.isContextLost()||Z!==R.getContext()){E=null;return}if(Z.getSyncParameter(k,Z.SYNC_STATUS)!==Z.SIGNALED){if(f1-S1>M0)g=f1+8000,G0(8000);setTimeout(v1,100);return}if((f1<g||H3())&&f1-v<500){setTimeout(v1,250);return}Z.deleteSync(k),E=null;let c1=performance.now();try{for(let{surface:y1,buffer:h2,w:c2,h:j2}of s){Z.bindBuffer(Z.PIXEL_PACK_BUFFER,h2),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Y1,0,c2*j2*4);let v2=0,P2=0,F8=0;for(let x8=0;x8<c2*j2*4;x8+=16){let W8=(Y1[x8]*0.299+Y1[x8+1]*0.587+Y1[x8+2]*0.114)/255;v2+=W8,P2+=W8*W8,F8++}let Q8=v2/F8,N8=Math.sqrt(Math.max(0,P2/F8-Q8*Q8)),R8=Q8<0.64&&(Q8>0.1||N8>0.06);if(window.__orbit)(window.__orbit.chrome??={})[y1.className.split(" ")[0]]={mean:+Q8.toFixed(3),sd:+N8.toFixed(3),dense:R8};if(y1.dataset.backdrop==="dense"!==R8)if(R8)y1.dataset.backdrop="dense";else delete y1.dataset.backdrop}}catch{}finally{Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null)}if(performance.now()-c1>50)g=performance.now()+8000,G0(8000)}function C1(){b1.invalidate(),b2()}C1.damage=(Z)=>{b1.damage(Z),b2()};function r1(){if($2&&!X2&&_()&&p1.full()){let j2=performance.now()-q2;if(j2>M0)U0(j2);$2=requestAnimationFrame(r1);return}if($2)U0(performance.now()-q2);if($2=0,!_())return;if(!y2.canDraw(R.getContext()))return;let Z=i.thematic,k=p2(),s=u1&&!X2&&V8.tier!=="low"&&Z.envPhysical.value&&Z.water.value&&Z.envIce.value<0.5&&K1()<850&&A2.eligible(f)?1-O2.MathUtils.smoothstep(K1(),600,850):0,S1=b1.capture(f,(j2)=>{D1.set("waterMask",!0),g1.envHeightMask.value=1;try{$8(j2)}finally{D1.set("waterMask",!1),g1.envHeightMask.value=0}},1,k.msaa,s>0?A2.reach(f):0,!X2&&V8.tier!=="low"),f1=performance.now();if(v=f1,clearTimeout(B2),b1.scissored&&!X2)B2=setTimeout(()=>{if(!E1&&!$2&&_()&&b1.fill())b2()},400);if(A2.present(f,S1,s),S1.drawn)p1.push();if(W2.center=m.target,j1.render(f,Y,K1(),l,W2),!E1&&f1-B8>280)B8=f1,V1();if(!G.dataset.ready)G.dataset.ready="true",V.textContent="",X?.(!0),j5();if(W2.coordinates){let{x:j2,z:v2}=m.target,[P2,F8,Q8,N8]=C.info.bounds,R8=j2>=P2&&j2<=Q8&&v2>=F8&&v2<=N8;Q("ground-readout").textContent=(116.304+j2/85403.82).toFixed(5)+"° E　"+(39.992-v2/111034.48).toFixed(5)+"° N"+(R8?"　地形约 "+(D1.height(j2,v2)+D1.info.datum).toFixed(1)+" m":"")}let c1=B(m.getAzimuthalAngle()),y1=90-B(m.getPolarAngle()),h2=B(Math.atan2(Math.sin(I(c1)),Math.sin(I(y1))*Math.cos(I(c1))));Q("north").style.transform="rotate("+h2+"deg)";{let j2=Q("angle"),v2=Math.round(y1)+"°";if(j2.value!==v2)j2.value=v2,j2.setAttribute("aria-label","俯角 "+v2),j2.title="俯角 "+v2+"（视线与地面的夹角）"}let c2=L?"":(0.12+0.88*O2.MathUtils.smoothstep(K1(),220,1500)).toFixed(2);if(W&&W.style.opacity!==c2)W.style.opacity=c2;G.dataset.azimuth=c1.toFixed(2),G.dataset.pitch=y1.toFixed(2),G.dataset.span=K1().toFixed(2)}let E1=!1,d1,P1=0,B2=0;function U2(){if(!u1||!K2||!_()||Q1)return;Q1=setTimeout(()=>{if(Q1=0,!_())return;f.updateMatrixWorld();let Z=K1()/Math.max(1,M.clientHeight),k=(M.clientWidth+M.clientHeight)*Z;for(let s of[i,C])s.detail(Z,m.target,k);H2?.detail(Z),Y2?.update(f,M,K1(),l),s1?.update(f,M,K1(),l),M2?.update(f,M,K1()),_1.update(m.target,K1(),{azimuth:m.getAzimuthalAngle(),pitch:Math.PI/2-m.getPolarAngle(),aspect:f.right/f.top}),V2?.update(m.target,K1())},E1?150:85)}function L2(){if(!_())return;let Z=new URLSearchParams;if(o1.write(Z),l)Z.set("place",l);if(V8.source==="override")Z.set("quality",V8.tier);Z.set("at",[m.target.x,m.target.y,m.target.z].map((s)=>s.toFixed(1)).join(",")),Z.set("orbit",[B(m.getAzimuthalAngle()),90-B(m.getPolarAngle()),K1()].map((s)=>s.toFixed(1)).join(",")),history.replaceState(null,"","#"+Z),J?.();let k=Q("pixel-link");if(k.setAttribute("data-camera-link",""),k.href="index.html?pixel=1#"+Z,Q("atlas-link").href="pixel.html#"+Z,L)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Z}function F2(){if(e1)e1=null,_1.cut(null)}function R2(){if(e1&&(l!==e1.id||K1()>320||Math.hypot(m.target.x-e1.tx,m.target.z-e1.tz)>45))F2();M5(f,m,C.info.bounds),b2(),U2(),clearTimeout(O1),O1=setTimeout(L2,220)}m.addEventListener("change",R2);function N2(Z,k,s,S1,f1=20){m.maxPolarAngle=I(90-f1);let c1=I(L?45:k),y1=I(L?30:K(s,f1,65)),h2=3600;m.target.copy(Z),f.position.set(Z.x+h2*Math.sin(c1)*Math.cos(y1),Z.y+h2*Math.sin(y1),Z.z+h2*Math.cos(c1)*Math.cos(y1)),f.zoom=K(200/S1,m.minZoom,m.maxZoom),f.updateProjectionMatrix(),m.update(),R2()}let k2=new O2.Vector2;function G2(){if(!_())return;let{clientWidth:Z,clientHeight:k}=M,s=Z/k;f.left=-100*s,f.right=100*s,f.top=100,f.bottom=-100,m.minZoom=200/Math.max(5700,6000/s),m.maxZoom=50;let S1=p2(),f1=L?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,S1.maxDpr,Math.sqrt(S1.pixelBudget/(Z*k)));G.style.imageRendering=L?"pixelated":"auto";let c1=R.getSize(k2);if(R.getPixelRatio()!==f1||c1.x!==Z||c1.y!==k)R.setPixelRatio(f1),R.setSize(Z,k,!1);b1.invalidate(),f.updateProjectionMatrix(),R2()}m.addEventListener("start",()=>{if(clearTimeout(d1),E1)return;E1=!0,$.classList.add("manipulating"),M2?.motion(!0),o1.motion(!0)}),m.addEventListener("end",()=>{clearTimeout(d1),d1=setTimeout(()=>{if(E1=!1,$.classList.remove("manipulating"),M2?.motion(!1),o1.motion(!1),!_())return;U2(),b2()},360)});let n2=null,f2=null,m2=null,w8=()=>{return n2??=[...i.info.trees,...C.info.trees,...M1.extraTrees||[],...M1.streetTrees||[],...M1.avenueTrees||[]].map(([,Z,k,s])=>{let S1=D1.height(Z,k);return[Z,k,S1+8.3*s,S1+2.6*s,3.4*s]}),f2??=K3.flatMap((Z)=>Z.replaces.map((k)=>U1.get(k)).filter(Boolean).map((k)=>({id:k.id,bounds:k.bounds}))),{boxes:f2,trees:n2}},g2=null,r2=null;function J8(Z){if(g2)return g2[Z]||null;r2??=o2("data/building-fronts.json").then((k)=>{if(g2=k,m2&&l===m2.id&&m2.view?.equals(f.position)&&f.zoom===m2.zoom)Z1(m2.id)},()=>{g2={}});return}function m8(Z,k,s){if(!k||Y.clientWidth>=Y.clientHeight)return{};if(Z)return Z.roof?{roof:Z.roof,over:0,...Z.near?{least:Z.near}:{}}:{};return s<=c0+1?{roof:0.25,over:0.2}:{}}function Z1(Z){if(Z==="thu/avenue"){E2("avenue");return}let k=D.get(Z),s=k?.bounds?k.members.map((W8)=>U1.get(W8)).filter(Boolean):null,S1=U1.get(Z)||(s?{bounds:k.bounds}:null);if(!k)return;e(Z),m2=null,F2();let f1=K3.find((W8)=>W8.place===Z&&W8.at),c1,y1;if(S1)y1=S1.bounds,c1=s?new O2.Vector3((y1[0]+y1[3])/2,y1[1],(y1[2]+y1[5])/2):new O2.Vector3(...S1.origin);else if(f1){let[W8,y8]=f1.at,i8=D1.height(W8,y8),S8=f1.radius;c1=new O2.Vector3(W8,i8+1,y8),y1=[W8-S8*0.7,i8,y8-S8*0.7,W8+S8*0.7,i8+Math.max(3,Math.min(10,S8*0.6)),y8+S8*0.7]}else c1=j1.anchor(k),y1=[c1.x-3,c1.y-0.5,c1.z-3,c1.x+3,c1.y+3,c1.z+3];let h2=Math.max(0.95,Y.clientWidth/Y.clientHeight),c2=Math.hypot(y1[3]-y1[0],y1[5]-y1[2]),j2=y1[4]-y1[1],v2=Math.max(22,1.24*c2/h2,1.2*(c2*0.48+j2*0.85));if(!S1&&!f1)v2=Z==="relation/21716245"?320:135;let P2=x0(Z)||(s?.length?x0(s[0].id):null);if(P2?.phone&&Y.clientWidth<Y.clientHeight)P2={...P2,...P2.phone};let F8=!P2&&S1&&!s?J8(Z):null,Q8=P2?P2.azimuth:F8?F8[2]:S1||f1?0:B(m.getAzimuthalAngle()),N8=P2?P2.tilt:S1||f1?c0:Math.min(45,90-B(m.getPolarAngle())),R8=P2?.look||P2?.front||(F8?F8.slice(0,2):null);if(P2)v2=Math.max(v2,30);if(P2?.extent)v2=P2.extent;let x8=c1;if((S1||f1)&&!L){let W8=[Y2?.surfaces(),s1?.surfaces()].filter(Boolean);m2=W8.length<2||F8===void 0?{id:Z}:null;let y8=v6({meshes:W8,...w8()},(y1[0]+y1[3])/2,(y1[2]+y1[5])/2,Math.min(260,Math.max(90,v2*1.6)),new Set([Z,...(s||[]).map((s8)=>s8.id)])),i8=!!(P2||F8);if(!i8&&S1)Q8=(y1[3]-y1[0]>=y1[5]-y1[2]?[0,180]:[-90,90]).map((c8)=>[c8,S3(y8,y1,c8,N8,!1)+(c8===0||c8===-90?0:0.04)]).sort((c8,_3)=>c8[1]-_3[1])[0][0];let S8=P2?.tilt<Z0,J3=S8?{azimuth:Q8,pitch:Math.max(m0,N8)}:x6(y8,y1,Q8,K(N8,Z0,J0),{turn:!0,maxPitch:J0,turnLimit:P2?30:i8?45:90,trees:!i8,entrance:R8});if(Math.abs(J3.azimuth-Q8)>20)R8=null;Q8=J3.azimuth,N8=J3.pitch;let g8=n(),E8=g6(y1,Q8,N8,{entrance:R8,aspect:Y.clientWidth/Y.clientHeight,free:g8.free,shift:(g8.bottom-g8.top)/2/g8.height,extent:P2?.extent||0,least:P2?30:22,low:P2?.low,wall:P2?.wall,...m8(P2,S1&&!s,N8)});if(window.__orbit)window.__orbit.focus={id:Z,azimuth:Q8,pitch:N8,...E8};v2=E8.extent,x8=new O2.Vector3(...E8.target);let I3=P2?.look?P2.front:E8.entrance;W2.focusPin=P2?.front?{id:Z,pt:new O2.Vector3(I3[0],y1[4]+1.3,I3[1])}:null;let z3=S3(y8,y1,Q8,N8,!0,E8.entrance);if(S8||z3-S3(y8,y1,Q8,N8,!1,E8.entrance)>0.05){let s8=I(Q8);e1={id:Z,x:E8.entrance[0],z:E8.entrance[1],dx:Math.sin(s8),dz:Math.cos(s8),r:S8?K(0.45*E8.extent*Y.clientWidth/Y.clientHeight,4,40):K(0.3*E8.width,4,14),tx:E8.target[0],tz:E8.target[2],...S8?{back:6}:{},length:K((S8?20:16)/Math.tan(I(N8)),25,S8?80:60)},_1.cut(e1)}}if(N2(x8,Q8,N8,v2,Math.min(Z0,N8)),m2)m2.view=f.position.clone(),m2.zoom=f.zoom}let F1=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],U=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],T=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],y=()=>Y.clientWidth<Y.clientHeight||Y.clientHeight<600;function n(){let Z=Y.getBoundingClientRect(),k=0,s=0;for(let S1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let f1=S1.getBoundingClientRect();if(!f1.height||f1.bottom<Z.top||f1.top>Z.bottom)continue;if((f1.top+f1.bottom)/2-Z.top<Z.height/2){if(!S1.matches(".location")||y()&&f1.width>0.35*Z.width)k=Math.max(k,f1.bottom-Z.top)}else s=Math.max(s,Z.bottom-f1.top)}if(!A.hidden){let S1=A.getBoundingClientRect(),f1=parseFloat(getComputedStyle(A).translate.split(" ")[1])||0;if(S1.height&&S1.width>0.5*Z.width)s=Math.max(s,Z.bottom-(S1.top-f1)+10)}return{height:Z.height,top:k,bottom:s,free:K((Z.height-k-s)/Z.height,0.45,1)}}function L1(Z,{pitch:k,from:s,to:S1,prefer:f1,side:c1,cost:y1,depth:h2=1.06}){let c2=Y.clientWidth/Y.clientHeight,j2=I(k),v2=null,{height:P2,top:F8,bottom:Q8,free:N8}=n();for(let J3=s;J3<=S1;J3+=5){let g8=I(J3),E8=[Math.sin(g8)*Math.cos(j2),Math.sin(j2),Math.cos(g8)*Math.cos(j2)],I3=[Math.cos(g8),-Math.sin(g8)],z3=[E8[1]*-Math.sin(g8),E8[2]*Math.cos(g8)-E8[0]*-Math.sin(g8),-E8[1]*Math.cos(g8)],s8=1/0,c8=-1/0,_3=1/0,u3=-1/0;for(let[e0,$5]of Z){let J5=e0*I3[0]+$5*I3[1],Z5=e0*z3[0]+$5*z3[2];s8=Math.min(s8,J5),c8=Math.max(c8,J5),_3=Math.min(_3,Z5),u3=Math.max(u3,Z5)}let a0=Math.max((u3-_3)*h2/N8,(c8-s8)*c1/c2),t0=a0*(1+y1*Math.abs(J3-f1));if(!v2||t0<v2.cost)v2={a:J3,cost:t0,extent:a0,cx:(s8+c8)/2,cy:(_3+u3)/2,xs:I3,up:z3}}let{xs:R8,up:x8,cx:W8}=v2,y8=v2.cy+(F8-Q8)/2/P2*v2.extent,i8=R8[0]*x8[2]-R8[1]*x8[0],S8=new O2.Vector3((W8*x8[2]-R8[1]*y8)/i8,0,(R8[0]*y8-W8*x8[0])/i8);N2(S8,v2.a,k,v2.extent)}function k1(){if(e(""),y()){L1([...U,...T],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Z=Y.clientWidth/Y.clientHeight;L1(F1,{pitch:59,from:-40,to:50,prefer:10,side:Z<1?1.1:1.04,cost:Z<1?0.001:0.003})}function m1(){let Z=new URLSearchParams(location.hash.slice(1)),k=h1[Z.get("place")]||Z.get("place"),s=p6(location.hash);if(s)Q0(s,"override"),V8.source="override";if(Z.get("detail")==="lean"||Z.get("detail")==="full")h6(Z.get("detail")==="lean");o1.restore(Z);let S1=Z.get("at")?.split(",").map(Number),f1=Z.get("orbit")?.split(",").map(Number);if(S1?.length===3&&f1?.length===3&&[...S1,...f1].every(Number.isFinite)&&f1[2]>0){e(D.has(k)?k:""),N2(new O2.Vector3(K(S1[0],C.info.bounds[0],C.info.bounds[2]),K(S1[1],-10,100),K(S1[2],C.info.bounds[1],C.info.bounds[3])),f1[0],f1[1],f1[2],K(f1[1],m0,20));return}if(Z.get("view")==="avenue"){E2("avenue");return}if(Z.get("view")==="thu"){E2("thu");return}if(Z.get("view")==="pku"){E2("pku");return}if(Z.get("view")==="all"){k1();return}if(D.has(k)){Z1(k);return}k1()}function E2(Z){if(e(""),Z==="all"){k1();return}if(Z==="avenue"){N2(new O2.Vector3(575,0,-950),0,64,Math.max(3470,850*Y.clientHeight/Y.clientWidth));return}if(y()){let k=Y.clientWidth<Y.clientHeight;if(Z==="thu")L1(T,{pitch:55,from:-25,to:25,prefer:10,side:k?0.92:1.06,cost:0.002});else L1(U,{pitch:k?60:55,from:-10,to:40,prefer:20,side:k?0.8:1.1,cost:0.002});return}if(Z==="thu")N2(new O2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*Y.clientHeight/Y.clientWidth));else N2(new O2.Vector3(-130,0,0),38,53,Math.max(1680,2540*Y.clientHeight/Y.clientWidth))}Q("campus-view").onchange=(Z)=>{E2(Z.target.value),Z.target.value=""},i.onChange(C1),C.onChange(C1),p.add(i.mesh,C.mesh);let n1=0;function _2(){if(n1++,N?.(n1===2?96:85,n1===2?"正在绘制首帧":"正在组装校园建筑"),n1===2){if(o1.invalidate(),u1=!0,m2&&l===m2.id&&m2.view?.equals(f.position)&&f.zoom===m2.zoom)Z1(m2.id)}U2(),C1()}Y2=p0(I1,W1,C1,_2,P,i.thematic,"art/3d/",_,(Z)=>D.get(Z)?.name),s1=p0(I1,$1,C1,_2,P,C.thematic,"art/tsinghua/",_,(Z)=>D.get(Z)?.name);for(let[Z,k]of[[Y2,A1],[s1,u]])for(let s of k.models)if(s.outside)Z.replace(s.id,!0);if(M2=q6(I1,[{campus:"pku",models:A1.models,architecture:Y2},{campus:"thu",models:u.models,architecture:s1}],D1.height,C1,()=>o1.recast()),V2=u6(p,[{campus:"pku",architecture:Y2},{campus:"thu",architecture:s1}],D1.height,C1),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:Y2,thuArchitecture:s1,landmarks:M2,streetLife:V2,scene:p,camera:f,terrain:D1.height,catalogs:[A1,u]};H2=J6(p,i,C1,D1.height,N1,C.thematic);let w2=v5();H=x5(p,C,w2,C1),b5(H2.roads,D1.height,C.info.bounds,C,f5(),C1,()=>o1.recast()),Promise.allSettled([N1.heavy,w2,_1.loaded]).then(R5);let C2,z2=new Promise((Z)=>{C2=Z});Promise.all([m3,z2]).then(()=>{let Z=[Y2,s1].filter((k)=>k.inView(f)).map((k)=>k.requestAppearance());return Promise.allSettled(Z)}).then(q5),N?.(74,"正在组装校园建筑");{let Z=new O2.WebGLRenderTarget(1,1);R.setRenderTarget(Z),R.compileAsync(p,f).catch(()=>{}).finally(()=>Z.dispose()),R.setRenderTarget(null)}let a2=Q("zone-legend"),G8=Q("zone-list"),t2=[[i,H2.data.districts],[C,C.info.districts]].flatMap(([Z,k])=>k.map((s,S1)=>{let f1=[1,3,5].map((y1)=>parseInt(s.color.slice(y1,y1+2),16)/255);Z.thematic.zoneColors.value[S1].set(...f1);let c1=document.createElement("button");return c1.type="button",c1.textContent=s.name,c1.style.setProperty("--zone",s.color),G8.append(c1),c1.setAttribute("aria-pressed","false"),c1.onclick=()=>{G8.querySelectorAll("button").forEach((P2)=>P2.setAttribute("aria-pressed",String(P2===c1))),i.set("activeZone",-1),C.set("activeZone",-1),Z.set("activeZone",S1+1),e("");let[y1,h2,c2,j2]=s.bounds,v2=new O2.Vector3((y1+c2)/2,D1.height(...s.center),(h2+j2)/2);N2(v2,0,64,Math.max((c2-y1)*Y.clientHeight/Y.clientWidth,j2-h2)*1.28+35)},{name:s.name,pt:new O2.Vector3(s.center[0],D1.height(...s.center)+2,s.center[1])}}));function C8(){D1.set("activeZone",0),G8.querySelectorAll("button").forEach((Z)=>Z.setAttribute("aria-pressed","false")),k1()}Q("drive-arrows").onchange=(Z)=>{H2.guide.visible=Z.target.checked,H.guide.visible=Z.target.checked,C1()},Q("zone-all").onclick=C8,Q("districts").onchange=(Z)=>{let k=Z.target.checked;if(a2.hidden=!k,D1.set("districtView",k),W2.zones=k?t2:null,k)C8();T8(),C1()};let _8=new O2.BufferGeometry,o8=[];for(let[Z,k]of h.points)o8.push(Z,D1.height(Z,k)+0.15,k);_8.setAttribute("position",new O2.Float32BufferAttribute(o8,3));let v8=new O2.Points(_8,new O2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));v8.visible=!1,v8.renderOrder=3,p.add(v8),new ResizeObserver(()=>{q(),G2()}).observe(Y),D8(()=>{G2(),U2(),C1()});function u2(Z,k=0){N2(m.target.clone(),B(m.getAzimuthalAngle())+Z,90-B(m.getPolarAngle())+k,K1(),90-B(m.maxPolarAngle))}function i1(Z){f.zoom=K(f.zoom*Z,m.minZoom,m.maxZoom),f.updateProjectionMatrix(),m.update(),R2()}O.onchange=()=>{let Z=O.value;if(Q("find-place").value)Q("find-place").value="",D3();Z?Z1(Z):k1()},Q("fit").onclick=k1,Q("north").onclick=()=>u2(-B(m.getAzimuthalAngle())),Q("plus").onclick=()=>i1(1.35),Q("minus").onclick=()=>i1(0.7407407407407407),Q("turn-left").onclick=()=>u2(-45),Q("turn-right").onclick=()=>u2(45);let S2=Q("map-layers"),O8=Q("layers-button"),$3;function Z8(Z){if(l3(S2,O8,Z),!Z)return;let k=D.get(l),s=Q("place-evidence");if(s.replaceChildren(),!k?.source)return;$3??=fetch("data/appearance-references.json").then((S1)=>{if(!S1.ok)throw Error(S1.status);return S1.json()}).catch(()=>{return $3=null,{}}),$3.then((S1)=>{let f1=S1[k.id];if(!f1||l!==k.id||S2.hidden||!s.isConnected)return;let c1=document.createElement("p");if(c1.textContent=f1.note+" ",f1.url){let y1=document.createElement("a");y1.href=f1.url,y1.target="_blank",y1.rel="noreferrer",y1.textContent="复核资料",c1.append(y1)}s.querySelector("[data-appearance]")?.remove(),c1.dataset.appearance="",s.append(c1)}),s.append(document.createTextNode(k.name+(k.heightNote?" · "+k.heightNote:"")+"。"+(k.formNote||"")+" "));for(let[S1,f1]of[[k.source,"位置来源"],[k.guide,k.heightNote?"标高依据":"校方导览"],[k.formSource,"立面资料"]]){if(!S1||!/^https?:/.test(S1))continue;let c1=document.createElement("a");c1.href=S1,c1.target="_blank",c1.rel="noreferrer",c1.textContent=f1,s.append(c1," ")}}O8.onclick=()=>Z8(O8.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Z)=>{if(!S2.hidden&&!S2.contains(Z.target)&&!O8.contains(Z.target)&&!(d3()&&Z.target.closest("#orbit-canvas,#pins"))&&!Z.target.closest(".zoom,.orientation"))Z8(!1)}),O8.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")Z8(!1)}),S2.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")Z8(!1),O8.focus()});function T8(){let Z=Number(Q("basemap").value),k=Z===0,s=k&&!W2.contours;Q("terrain-note").hidden=!W2.contours,W2.flat=!s,o1.physical(s&&!Q("districts").checked&&!S2.querySelector("[data-layer=canopyHeights]").checked&&!S2.querySelector("[data-layer=compareWater]").checked),D1.set("baseline",Z),I1.visible=s;let S1=S2.querySelector("[data-layer=roads]").checked;if(H2.roads.visible=k&&S1,H.roads.visible=s&&S1,H2.sports.visible=k,H.sports.visible=s,_1.group.visible=s&&Q("trees").checked,Q("trees").disabled=!s,Q("outline-control").hidden=k,Q("baseline-credit").hidden=k,Q("raster-credit").hidden=k,Q("raster-credit").textContent=Z===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Z===3)Q("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Z===1)Q("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Z===2)Q("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";C1()}Q("source-photo").addEventListener("click",()=>{let{x:Z,z:k}=m.target,s=Math.max(55,Math.min(650,K1()*0.54)),S1=[116.304+(Z-s)/85403.82,39.992-(k+s)/111034.48,116.304+(Z+s)/85403.82,39.992-(k-s)/111034.48],f1=new URLSearchParams({bbox:S1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});Q("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+f1}),Q("imagery-link").addEventListener("click",()=>{let{x:Z,z:k}=m.target,s=new URL("https://www.arcgis.com/apps/mapviewer/index.html");s.search=new URLSearchParams({basemap:"satellite",center:[116.304+Z/85403.82,39.992-k/111034.48].map((S1)=>S1.toFixed(6)).join(","),level:"18"}),Q("imagery-link").href=s.href}),Q("basemap").onchange=T8,Q("outlines").onchange=(Z)=>{D1.set("outlines",Z.target.checked),C1()},Q("trees").onchange=T8,Q("name-density").onchange=(Z)=>{W2.density=Z.target.value,C1()},Q("history-trees").onchange=(Z)=>{v8.visible=Z.target.checked,Q("history-legend").hidden=!v8.visible,C1()},Q("coordinates").onchange=(Z)=>{W2.coordinates=Z.target.checked,Q("ground-readout").hidden=!Z.target.checked,Q("map-centre").hidden=!Z.target.checked,C1()},Q("laser-points").onchange=(Z)=>{W2.laser=Z.target.checked,C1()};for(let Z of S2.querySelectorAll("[data-layer]"))Z.onchange=()=>{let k=Z.dataset.layer;if(D1.set(k,Z.checked),k==="roads")H2.roads.visible=Z.checked&&Number(Q("basemap").value)===0,H.roads.visible=H2.roads.visible&&!W2.contours;if(k==="contours")W2.contours=Z.checked,Q("height-legend").hidden=!Z.checked,T8();if(k==="canopyHeights"||k==="compareWater")T8();if(k==="canopyHeights")Q("canopy-legend").hidden=!Z.checked;if(k==="compareWater")Q("water-legend").hidden=!Z.checked;C1()};Q("contour-step").onchange=(Z)=>{W2.interval=Number(Z.target.value),D1.set("interval",W2.interval),S2.querySelector("[data-layer=contours]").checked=!0,D1.set("contours",!0),W2.contours=!0,Q("height-legend").hidden=!1,T8(),C1()};let H8=Q("find-place"),n8=[...O.options].filter((Z)=>Z.value),l0=new Map(n8.map((Z)=>[Z.value,Z])),s6=(Z)=>!!K3.find((k)=>k.place===Z||k.replaces.includes(Z)||k.clip?.model===Z)||!!D.get(Z)?.members?.some((k)=>K3.some((s)=>s.replaces.includes(k))),r6=n6(n8.map((Z)=>D.get(Z.value)||{id:Z.value,name:Z.textContent}),{landmark:s6,featured:(Z)=>Q2.has(Z.id)||!!Z.major,locate:(Z)=>{let k=U1.get(Z.id),s=k?k.origin:j1.anchor(Z);return k?[s[0],s[2]]:[s.x,s.z]}}),a6=(Z,k,s)=>{let S1=!1;for(let f1=0,c1=Z.length-1;f1<Z.length;c1=f1++){let[y1,h2]=Z[f1],[c2,j2]=Z[c1];if(h2>s!==j2>s&&k<(c2-y1)*(s-h2)/(j2-h2)+y1)S1=!S1}return S1},t6=()=>{let{x:Z,z:k}=m.target;return{campus:a6(T,Z,k)?"thu":"pku",at:[Z,k]}},o0={thu:"清华",pku:"北大"},G3=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),K8=Q("place-matches"),Y0=new Map(n8.map((Z)=>[Z,Z.parentElement])),y3=!1;function n0(Z){if(!Z)return;if(H8.value="",K8.hidden=!0,D3(),Z1(Z.value),H8.blur(),K8.contains(document.activeElement))Y.focus({preventScroll:!0})}function D3(){let Z=H8.value.trim().toLowerCase(),k=t6(),s=Z?r6(Z,k).map((f1)=>l0.get(f1.id)):n8,S1=Z?[]:R1().map((f1)=>l0.get(f1)).filter(Boolean);if(!K8.hidden)K8.hidden=!Z&&!S1.length;if((Z||S1.length)&&document.activeElement===H8){K8.replaceChildren();let f1=new Map;if(!Z)f1.set("最近",S1);for(let c1 of Z?s.slice(0,8):[]){let y1=D.get(c1.value)?.campus==="thu"?"thu":"pku",h2=Y0.get(c1).label,c2=y1===k.campus||h2.includes(o0[y1])?h2:h2+" · "+o0[y1];if(!f1.has(c2))f1.set(c2,[]);f1.get(c2).push(c1)}for(let[c1,y1]of f1){let h2=document.createElement("div");h2.className="match-section",h2.setAttribute("role","presentation"),h2.textContent=c1,K8.append(h2);for(let c2 of y1){let j2=document.createElement("button");j2.type="button",j2.title=c2.textContent,j2.setAttribute("aria-label",c2.textContent+"，"+c1);let v2=document.createElement("i"),P2=document.createElement("span"),F8=document.createElement("b");v2.className="match-glyph",v2.setAttribute("aria-hidden","true"),v2.innerHTML=N5(c2.textContent,Y0.get(c2).label),F8.textContent=c2.textContent,P2.append(F8),j2.append(v2,P2),j2.onclick=()=>n0(c2),K8.append(j2)}}if(Z&&!s.length){let c1=document.createElement("p");c1.textContent="没有匹配的地点",K8.append(c1)}if(!G3.matches){let c1=H8.closest(".location");K8.style.top=c1.offsetTop+c1.offsetHeight+8+"px",K8.style.left=c1.offsetLeft+"px",K8.style.width=Math.max(c1.offsetWidth,340)+"px"}K8.hidden=!1}if(!G3.matches||y3){if(Z||y3){for(let f1 of t1.values())f1.replaceChildren();for(let f1 of G3.matches?n8:s)Y0.get(f1).append(f1)}y3=!!Z&&!G3.matches,O.options[0].textContent=Z&&!s.length?"没有匹配的地点":"浏览校园",O.value=y3?"":l}return s[0]}function i0(){if(G3.matches&&document.activeElement===H8)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",i0),H8.onfocus=()=>{i0(),D3()},H8.oninput=D3,H8.onkeydown=(Z)=>{if(Z.isComposing)return;if(Z.key==="Enter")n0(D3()),Z.preventDefault();if(Z.key==="ArrowDown"&&!K8.hidden)Z.preventDefault(),K8.querySelector("button")?.focus();if(Z.key==="Escape")K8.hidden=!0,H8.blur()};let s0=(Z)=>{if(!K8.contains(Z.relatedTarget)&&Z.relatedTarget!==H8)K8.hidden=!0};H8.addEventListener("focusout",s0),K8.addEventListener("focusout",s0),K8.onkeydown=(Z)=>{if(Z.key==="Escape"){H8.focus(),K8.hidden=!0;return}if(Z.key==="ArrowDown"||Z.key==="ArrowUp"){Z.preventDefault();let k=[...K8.querySelectorAll("button")],s=k.indexOf(Z.target);(Z.key==="ArrowDown"?k[s+1]:k[s-1]||H8)?.focus()}},G3.addEventListener("change",()=>{K8.hidden=!0,D3()});let X3=null;G.addEventListener("pointerdown",(Z)=>{X3=Z.isPrimary&&Z.button===0&&!Z.shiftKey?[Z.clientX,Z.clientY]:null}),G.addEventListener("pointercancel",()=>X3=null),G.addEventListener("pointermove",(Z)=>{if(X3&&Math.hypot(X3[0]-Z.clientX,X3[1]-Z.clientY)>4)X3=null});function r0(Z,k){if(!u1||!I1.visible)return;let s=G.getBoundingClientRect();w.set((Z-s.left)/s.width*2-1,1-(k-s.top)/s.height*2),F.setFromCamera(w,f);let S1=[Y2.pick(F),s1.pick(F),M2.pick(F)].filter(Boolean).sort((f1,c1)=>f1.distance-c1.distance)[0];if(S1)Z1(S1.id)}G.addEventListener("pointerup",(Z)=>{if(X3)r0(Z.clientX,Z.clientY);X3=null});let e6=Y5(G,{read:()=>({x:m.target.x,z:m.target.z,heading:B(m.getAzimuthalAngle()),pitch:90-B(m.getPolarAngle()),span:K1()}),apply:(Z)=>N2(new O2.Vector3(Z.x,m.target.y,Z.z),Z.heading,Z.pitch,Z.span),limits:()=>({min:200/m.maxZoom,max:200/m.minZoom}),fixed:()=>L,start:()=>m.dispatchEvent({type:"start"}),end:()=>m.dispatchEvent({type:"end"}),pick:r0});return window.addEventListener("keydown",(Z)=>{if(!_()||Z.target.closest?.("select,input,a,button")||Z.ctrlKey||Z.metaKey)return;switch(Z.key){case"ArrowLeft":u2(-10);break;case"ArrowRight":u2(10);break;case"ArrowUp":u2(0,5);break;case"ArrowDown":u2(0,-5);break;case"+":case"=":i1(1.25);break;case"-":i1(0.8);break;case"Home":k1();break;default:return}Z.preventDefault()}),G.addEventListener("webglcontextlost",(Z)=>{Z.preventDefault(),y2.lose()}),G.addEventListener("webglcontextrestored",()=>y2.restore()),{resume(Z){let k=new URLSearchParams(location.search).get("pixel")==="1",s=k&&new URLSearchParams(location.search).get("panel")==="weather"&&(!K2||Z);L=k,m.enableRotate=!L,$.classList.toggle("fixed-projection",L),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",L);for(let f1 of $.querySelectorAll("nav a"))if(f1.dataset.resume===(L?"pixel":"orbit"))f1.setAttribute("aria-current","page");else f1.removeAttribute("aria-current");if(L)q1(!1);else q1(Q("rotate-mode").getAttribute("aria-pressed")==="true");if(Q("north").disabled=L,L)document.title="云上校园 · 等距模式";if(clearTimeout(P1),o1.resume(),q(),G2(),!K2)N2(new O2.Vector3,40,34,320),K2=!0,Z=!0;if(Z)m1();if(C2(),s&&Q("env-panel").hidden)Q("env-button").click();L2(),U2(),C1()},suspend(){if(e6.cancel(),o1.suspend(),clearTimeout(P1),P1=setTimeout(()=>b1.release(),1e4),A2.release(),clearTimeout(d1),E1=!1,$.classList.remove("manipulating"),M2?.motion(!1),o1.motion(!1),clearTimeout(O1),clearTimeout(Q1),Q1=0,cancelAnimationFrame($2),$2=0,Z8(!1),Q("env-button").getAttribute("aria-expanded")==="true")Q("env-button").click()},flush:L2}}export{t$ as mountOrbit};
